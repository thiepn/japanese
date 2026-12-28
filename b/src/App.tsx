import { updateListeningProgress, normalizeListeningProgress } from './utils/listeningProgress';
import { updateGrammarTargetProgress } from './utils/grammarTargetProgress';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { GRAMMAR_ACADEMY_LESSONS } from './data/grammarCatalog';
import { ReadingPassage } from './data/readings';
import { AppScreen, TopNav } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { LearnSectionId, LearnView } from './components/LearnView';
import { UnitWorkspaceView } from './components/UnitWorkspaceView';
import { PracticeHubTab, PracticeView } from './components/PracticeView';
import { StudyLaunchConfig, StudyView } from './components/StudyView';
import { ReviewHubView } from './components/ReviewHubView';
import { AssessTab } from './components/AssessmentsView';
import { LibraryTabId, LibraryView } from './components/LibraryView';
import { ProgressView } from './components/ProgressView';
import { ReadingAttemptMeta } from './components/ReadingAcademyView';
import { SettingsView } from './components/SettingsView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { OfflineIndicator } from './components/PWAInstallPrompt';
import { GuidedWorkoutView } from './components/GuidedWorkoutView';
import { WorkoutDurationMinutes } from './utils/dailyWorkout';
import { getDueReviewQueueWithMined } from './utils/minedSrs';
import {
  AcademyFocusState,
  AssessmentAttemptRecord,
  CurriculumSubTab,
  DialogueTurnHistoryEntry,
  FuriganaMode,
  LearnerSettings,
  LevelId,
  MinedSentenceItem,
  MistakeEntry,
  PersistedAppState,
  PersonalImportedText,
  PersonalStudyNote,
  PracticeActivityRecord,
  ReadingFluencyRecord,
  ReadingWritingDraftRecord,
  ReviewGrade,
  UiLanguage,
} from './types/curriculum';
import { LocalePackStatusBanner, LocaleProvider } from './contexts/LocaleContext';
import { RomajiInputProvider } from './contexts/RomajiInputContext';
import { ShowToastOptions, ToastContextValue, ToastProvider } from './contexts/ToastContext';
import { t3 } from './utils/i18n';
import { cancelSpeech } from './utils/audio';
import {
  AppHistorySnapshot,
  hasRecordWithId,
  historySnapshotsEqual,
  isValidAppHistorySnapshot,
  mapPracticeTabToSubView,
  popStackItem,
  resolvePracticeTabFromHistory,
  shouldIgnoreGlobalShortcut,
} from './utils/interactionSafety';
import {
  ContextualReturnTarget,
  ResumableSessionCheckpoint,
  isFocusedActivityScreen,
} from './utils/navigation';
import {
  getDueGrammarIds,
  getLocalDateString,
  scheduleGrammarReview,
  scheduleSentenceReview,
} from './utils/srs';
import {
  STORAGE_KEY,
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
  saveRollbackSnapshot,
  validateAndNormalizeStateObject,
} from './utils/storage';
import { applyRootSeasonalTheme, normalizeSeasonalTheme } from './utils/seasonalTheme';

export default function App() {
  const [appState, setAppState] = useState<PersistedAppState>(() => loadPersistedState());
  const [undoStack, setUndoStack] = useState<PersistedAppState[]>([]);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [returnStack, setReturnStack] = useState<ContextualReturnTarget[]>([]);

  const [activeScreen, setActiveScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'study';
      }
    }
    return 'today';
  });

  const [learnSection, setLearnSection] = useState<LearnSectionId>('courses');
  const [activeUnitId, setActiveUnitId] = useState<string>('a11-u01');
  const [practiceTab, setPracticeTab] = useState<PracticeHubTab>('sentences');
  const [assessmentInitTab, setAssessmentInitTab] = useState<AssessTab | undefined>(undefined);
  const [assessmentInitUnitId, setAssessmentInitUnitId] = useState<string | undefined>(undefined);
  const [practiceInitLevel, setPracticeInitLevel] = useState<LevelId | undefined>(undefined);

  const [studyLaunchConfig, setStudyLaunchConfig] = useState<StudyLaunchConfig>({
    mode: 'learn_new',
    level: appState.settings.selectedLevel,
  });
  const [workoutDuration, setWorkoutDuration] = useState<WorkoutDurationMinutes>(10);

  const [grammarInitialUnitId, setGrammarInitialUnitId] = useState<string | undefined>(undefined);
  const [readingInitialId, setReadingInitialId] = useState<string | undefined>(undefined);
  const [readingInitialBlockIndex, setReadingInitialBlockIndex] = useState<number | undefined>(
    undefined
  );

  const [libraryInitialFilter, setLibraryInitialFilter] = useState<{
    unitId?: string;
    level?: LevelId;
    favoritesOnly?: boolean;
    initialTab?: LibraryTabId;
    highlightedSentenceId?: string;
    personalTextId?: string;
  }>({});

  const lastHistorySnapRef = useRef<AppHistorySnapshot | null>(null);
  const isPoppingHistoryRef = useRef<boolean>(false);
  const appStateRef = useRef<PersistedAppState>(appState);
  appStateRef.current = appState;
  const undoStackRef = useRef<PersistedAppState[]>(undoStack);
  undoStackRef.current = undoStack;
  const returnStackRef = useRef<ContextualReturnTarget[]>(returnStack);
  returnStackRef.current = returnStack;
  const toastRef = useRef<ToastContextValue | null>(null);

  const lang: UiLanguage = appState.settings.uiLanguage || 'en';

  const notify = useCallback((options: ShowToastOptions) => {
    toastRef.current?.showToast(options);
  }, []);

  // Persist state changes safely with visible quota error handling
  useEffect(() => {
    const res = savePersistedState(appState);
    if (!res.ok && res.error) {
      setStorageWarning(
        t3(
          appState.settings.uiLanguage || 'en',
          `Local browser storage save warning: ${res.error}`,
          `로컬 브라우저 저장소 경고: ${res.error}`,
          `Warnung zum lokalen Browserspeicher: ${res.error}`
        )
      );
    } else if (storageWarning) {
      setStorageWarning(null);
    }
  }, [appState]);

  // Concurrent-tab synchronization guard
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        const validated = validateAndNormalizeStateObject(parsed);
        if (validated.valid && validated.state) {
          setAppState(validated.state);
        }
      } catch {
        // ignore malformed external event
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Stop lingering speech synthesis whenever switching screens
  useEffect(() => {
    cancelSpeech();
  }, [activeScreen, learnSection]);

  // Coherent browser Back/Forward history (pushState / popstate)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history) return;
    const snap: AppHistorySnapshot = {
      screen: activeScreen,
      learnSection,
      practiceSubView: mapPracticeTabToSubView(practiceTab),
      practiceTab,
      activeUnitId,
      activeReadingId: readingInitialId,
      activePersonalTextId: libraryInitialFilter.personalTextId,
      highlightedSentenceId: libraryInitialFilter.highlightedSentenceId,
    };

    if (isPoppingHistoryRef.current) {
      isPoppingHistoryRef.current = false;
      lastHistorySnapRef.current = snap;
      return;
    }

    if (!lastHistorySnapRef.current) {
      lastHistorySnapRef.current = snap;
      try {
        window.history.replaceState(snap, '');
      } catch {
        // ignore sandboxed iframe history restrictions
      }
      return;
    }

    if (!historySnapshotsEqual(lastHistorySnapRef.current, snap)) {
      lastHistorySnapRef.current = snap;
      try {
        window.history.pushState(snap, '');
      } catch {
        // ignore sandboxed iframe history restrictions
      }
    }
  }, [
    activeScreen,
    learnSection,
    practiceTab,
    activeUnitId,
    readingInitialId,
    libraryInitialFilter.personalTextId,
    libraryInitialFilter.highlightedSentenceId,
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = (e: PopStateEvent) => {
      if (!isValidAppHistorySnapshot(e.state)) return;
      isPoppingHistoryRef.current = true;
      cancelSpeech();
      const s = e.state;
      if (s.learnSection === 'courses' || s.learnSection === 'sentences' || s.learnSection === 'grammar' || s.learnSection === 'reading') {
        setLearnSection(s.learnSection);
      }
      setPracticeTab(resolvePracticeTabFromHistory(s));
      if (s.activeUnitId) setActiveUnitId(s.activeUnitId);
      setReadingInitialId(s.activeReadingId);
      setLibraryInitialFilter((prev) => ({
        ...prev,
        highlightedSentenceId: s.highlightedSentenceId,
        personalTextId: s.activePersonalTextId,
      }));
      setActiveScreen(s.screen as AppScreen);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global keyboard shortcut for Cross-Academy Search (Cmd/Ctrl+K or unshifted '/' outside inputs)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.key === 'Process' || e.keyCode === 229) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (
        e.key === '/' &&
        !searchOpen &&
        !shouldIgnoreGlobalShortcut({
          event: e,
          hasOpenOverlay: Boolean(document.querySelector('[role="dialog"][aria-modal="true"]')),
        })
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  // Sync light/dark theme class, seasonal atmosphere, and document language on <html>
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (appState.settings.theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      const activeLang: UiLanguage = appState.settings.uiLanguage || 'en';
      root.lang = activeLang;
      document.title = t3(
        activeLang,
        'Bunshō 文章 — Complete Japanese Sentence, Grammar & Reading Academy',
        'Bunshō 文章 — 일본어 문장·문법·독해 종합 아카데미',
        'Bunshō 文章 — Japanisch-Akademie für Sätze, Grammatik & Lesen'
      );
      applyRootSeasonalTheme(root, appState.settings.seasonalTheme);
    }
  }, [
    appState.settings.theme,
    appState.settings.uiLanguage,
    appState.settings.seasonalTheme,
  ]);

  const todayStr = getLocalDateString();

  const dueSentenceCount = useMemo(
    () =>
      getDueReviewQueueWithMined(appState.records, appState.minedSentences, todayStr).length,
    [appState.records, appState.minedSentences, todayStr]
  );

  const dueGrammarCount = useMemo(
    () =>
      getDueGrammarIds(
        GRAMMAR_ACADEMY_LESSONS.map((g) => g.id),
        appState.grammarRecords || {},
        todayStr
      ).length,
    [appState.grammarRecords, todayStr]
  );

  const totalDueCount = dueSentenceCount + dueGrammarCount;

  const pushReturnTarget = useCallback((target: ContextualReturnTarget) => {
    setReturnStack((prev) => [...prev.slice(-7), target]);
  }, []);

  const handlePopReturnTarget = useCallback(() => {
    const { popped: top, remaining } = popStackItem(returnStackRef.current);
    if (!top) return;
    returnStackRef.current = remaining;
    setReturnStack(remaining);
    if (top.unitId) setActiveUnitId(top.unitId);
    setReadingInitialId(top.readingId);
    setReadingInitialBlockIndex(top.readingBlockIndex);
    if (top.learnTab && top.learnTab !== 'unit') {
      setLearnSection(top.learnTab);
    }
    setActiveScreen(top.screen);
  }, []);

  const handleUpdateSettings = useCallback((partial: Partial<LearnerSettings>) => {
    setAppState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...partial,
      },
    }));
  }, []);

  const handleChangeUiLanguage = useCallback((nextUi: UiLanguage) => {
    setAppState((prev) => {
      const currentTr = prev.settings.translationLanguage || prev.settings.uiLanguage || 'en';
      const nextTr = currentTr === 'hidden' ? 'hidden' : nextUi;
      const currentComp = prev.settings.comparisonLanguage || 'none';
      const nextComp = currentComp === nextUi ? 'none' : currentComp;
      return {
        ...prev,
        settings: {
          ...prev.settings,
          uiLanguage: nextUi,
          translationLanguage: nextTr,
          comparisonLanguage: nextComp,
        },
      };
    });
  }, []);

  const handleUpdateAcademyFocus = useCallback((partial: Partial<AcademyFocusState>) => {
    setAppState((prev) => {
      const currentFocus: AcademyFocusState = prev.settings.academyFocus || {
        sentenceCourse: prev.settings.selectedLevel,
        grammarCourse: prev.settings.selectedLevel,
        readingCourse: prev.settings.selectedLevel,
      };
      const nextFocus: AcademyFocusState = {
        ...currentFocus,
        ...partial,
      };
      return {
        ...prev,
        settings: {
          ...prev.settings,
          ...(partial.sentenceCourse ? { selectedLevel: partial.sentenceCourse } : {}),
          academyFocus: nextFocus,
        },
      };
    });
  }, []);

  const handleToggleFavorite = useCallback(
    (sentenceId: string, silent?: boolean) => {
      const wasFav = appStateRef.current.favorites.includes(sentenceId);
      setAppState((prev) => {
        const exists = prev.favorites.includes(sentenceId);
        const nextFavs = exists
          ? prev.favorites.filter((id) => id !== sentenceId)
          : [...prev.favorites, sentenceId];
        return {
          ...prev,
          favorites: nextFavs,
        };
      });
      if (!silent) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasFav
            ? t3(activeLang, 'Removed sentence bookmark', '문장 북마크를 해제했습니다', 'Lesezeichen entfernt')
            : t3(activeLang, 'Sentence bookmarked', '문장을 북마크했습니다', 'Satz als Lesezeichen gespeichert'),
          tone: wasFav ? 'neutral' : 'success',
          dedupeKey: `fav-${sentenceId}`,
          undo: () => handleToggleFavorite(sentenceId, true),
        });
      }
    },
    [notify]
  );

  const handleCompleteDialogue = useCallback(
    (unitId: string) => {
      setAppState((prev) => {
        const current = prev.completedDialogues || [];
        if (current.includes(unitId)) return prev;

        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };

        return {
          ...prev,
          completedDialogues: [...current, unitId],
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: {
              ...prevDayLog,
              practiceCount: prevDayLog.practiceCount + 1,
            },
          },
        };
      });
    },
    [todayStr]
  );

  const handleCompleteInteractiveDialogue = useCallback(
    (scenarioId: string) => {
      setAppState((prev) => {
        const existing = prev.completedInteractiveDialogues || [];
        // Strictly idempotent: do not double-increment daily practiceCount on repeated completion clicks
        if (existing.includes(scenarioId)) {
          return prev;
        }
        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };
        return {
          ...prev,
          completedInteractiveDialogues: [...existing, scenarioId],
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: {
              ...prevDayLog,
              practiceCount: prevDayLog.practiceCount + 1,
            },
          },
        };
      });
    },
    [todayStr]
  );

  const handleGradeCard = useCallback(
    (sentenceId: string, grade: ReviewGrade, isNewCard: boolean, eventId?: string, reasons?:string[]) => {
      if(reasons?.length)return;
      const current = appStateRef.current;
      const currentCommitted = current.committedReviewEventIds || [];
      if (eventId && currentCommitted.includes(eventId)) {
        return;
      }

      const nextUndo = [...undoStackRef.current.slice(-15), current];
      undoStackRef.current = nextUndo;
      setUndoStack(nextUndo);

      setAppState((prev) => {
        const committed = prev.committedReviewEventIds || [];
        if (eventId && committed.includes(eventId)) {
          return prev;
        }

        const existingRecord = prev.records[sentenceId];
        const updatedRecord = {
          ...scheduleSentenceReview(existingRecord, sentenceId, grade, todayStr, eventId),
          suspended: existingRecord?.suspended ?? false,
        };

        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };

        const updatedDayLog = {
          ...prevDayLog,
          newStudiedCount: isNewCard
            ? prevDayLog.newStudiedCount + 1
            : prevDayLog.newStudiedCount,
          reviewsCompletedCount: !isNewCard
            ? prevDayLog.reviewsCompletedCount + 1
            : prevDayLog.reviewsCompletedCount,
          grades: {
            ...prevDayLog.grades,
            [grade]: prevDayLog.grades[grade] + 1,
          },
        };

        return {
          ...prev,
          records: {
            ...prev.records,
            [sentenceId]: updatedRecord,
          },
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: updatedDayLog,
          },
          committedReviewEventIds: eventId
            ? [...committed.slice(-199), eventId]
            : committed,
        };
      });
    },
    [todayStr]
  );

  const handleGradeGrammar = useCallback(
    (grammarId: string, grade: ReviewGrade, eventId?: string) => {
      const current = appStateRef.current;
      const currentCommitted = current.committedReviewEventIds || [];
      if (eventId && currentCommitted.includes(eventId)) {
        return;
      }

      const nextUndo = [...undoStackRef.current.slice(-15), current];
      undoStackRef.current = nextUndo;
      setUndoStack(nextUndo);

      setAppState((prev) => {
        const committed = prev.committedReviewEventIds || [];
        if (eventId && committed.includes(eventId)) {
          return prev;
        }

        const existingRecords = prev.grammarRecords || {};
        const updatedRecord = scheduleGrammarReview(
          existingRecords[grammarId],
          grammarId,
          grade,
          todayStr,
          eventId
        );
        const completedSet = new Set(prev.completedGrammarIds || []);
        if (grade === 'good' || grade === 'easy') {
          completedSet.add(grammarId);
        }

        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };

        return {
          ...prev,
          grammarRecords: {
            ...existingRecords,
            [grammarId]: updatedRecord,
          },
          completedGrammarIds: Array.from(completedSet),
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: {
              ...prevDayLog,
              practiceCount: prevDayLog.practiceCount + 1,
            },
          },
          committedReviewEventIds: eventId
            ? [...committed.slice(-199), eventId]
            : committed,
        };
      });
    },
    [todayStr]
  );

  const handleToggleSuspendSentence = useCallback(
    (sentenceId: string, silent?: boolean) => {
      const existingRec = appStateRef.current.records[sentenceId];
      if (!existingRec) return;
      const wasSuspended = Boolean(existingRec.suspended);
      setAppState((prev) => {
        const rec = prev.records[sentenceId];
        if (!rec) return prev;
        return {
          ...prev,
          records: {
            ...prev.records,
            [sentenceId]: { ...rec, suspended: !rec.suspended },
          },
        };
      });
      if (!silent) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasSuspended
            ? t3(activeLang, 'Sentence card resumed in SRS', '문장 카드 복습을 재개했습니다', 'Satzkarte wieder im SRS aktiv')
            : t3(activeLang, 'Sentence card suspended from SRS', '문장 카드 복습을 일시 중지했습니다', 'Satzkarte im SRS pausiert'),
          tone: 'neutral',
          dedupeKey: `suspend-s-${sentenceId}`,
          undo: () => handleToggleSuspendSentence(sentenceId, true),
        });
      }
    },
    [notify]
  );

  const handleToggleSuspendGrammar = useCallback(
    (grammarId: string, silent?: boolean) => {
      const existingRec = appStateRef.current.grammarRecords?.[grammarId];
      if (!existingRec) return;
      const wasSuspended = Boolean(existingRec.suspended);
      setAppState((prev) => {
        const existing = prev.grammarRecords || {};
        const rec = existing[grammarId];
        if (!rec) return prev;
        return {
          ...prev,
          grammarRecords: {
            ...existing,
            [grammarId]: { ...rec, suspended: !rec.suspended },
          },
        };
      });
      if (!silent) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasSuspended
            ? t3(activeLang, 'Grammar card resumed in SRS', '문법 카드 복습을 재개했습니다', 'Grammatikkarte wieder aktiv')
            : t3(activeLang, 'Grammar card suspended from SRS', '문법 카드 복습을 일시 중지했습니다', 'Grammatikkarte im SRS pausiert'),
          tone: 'neutral',
          dedupeKey: `suspend-g-${grammarId}`,
          undo: () => handleToggleSuspendGrammar(grammarId, true),
        });
      }
    },
    [notify]
  );

  const handleToggleSaveGrammar = useCallback(
    (grammarId: string, silent?: boolean) => {
      const wasSaved = (appStateRef.current.savedGrammarIds || []).includes(grammarId);
      setAppState((prev) => {
        const existing = prev.savedGrammarIds || [];
        const next = existing.includes(grammarId)
          ? existing.filter((id) => id !== grammarId)
          : [...existing, grammarId];
        return {
          ...prev,
          savedGrammarIds: next,
        };
      });
      if (!silent) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasSaved
            ? t3(activeLang, 'Removed saved grammar lesson', '저장한 문법 레슨을 해제했습니다', 'Grammatik-Lesezeichen entfernt')
            : t3(activeLang, 'Grammar lesson saved', '문법 레슨을 저장했습니다', 'Grammatiklektion gespeichert'),
          tone: wasSaved ? 'neutral' : 'success',
          dedupeKey: `save-g-${grammarId}`,
          undo: () => handleToggleSaveGrammar(grammarId, true),
        });
      }
    },
    [notify]
  );

  const handleCompleteReadingAssessment = useCallback(
    (
      reading: ReadingPassage,
      score: number,
      totalQuestions: number,
      meta?: ReadingAttemptMeta
    ) => {
      setAppState((prev) => {
        const passed = totalQuestions > 0 && score / totalQuestions >= 0.6;
        const perfect = totalQuestions > 0 && score === totalQuestions;
        const existingMap = prev.readingAssessments || {};
        const existing = existingMap[reading.id];
        const bestScore = existing ? Math.max(existing.bestScore, score) : score;
        const nextPassed = Boolean(existing?.passed || passed);

        const nextCompletedDialogues =
          reading.isLegacyDialogue &&
          nextPassed &&
          !(prev.completedDialogues || []).includes(reading.unitId)
            ? [...(prev.completedDialogues || []), reading.unitId]
            : prev.completedDialogues || [];

        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };

        return {
          ...prev,
          completedDialogues: nextCompletedDialogues,
          readingAssessments: {
            ...existingMap,
            [reading.id]: {
              readingId: reading.id,
              completedDate: todayStr,
              score,
              bestScore,
              totalQuestions,
              passed: nextPassed,
              perfectScore: Boolean(existing?.perfectScore || perfect),
              attempts: (existing?.attempts || 0) + 1,
              lastMode: meta?.mode || existing?.lastMode,
              translationRevealed: meta?.translationRevealed ?? existing?.translationRevealed,
              assistanceUsed:
                meta?.assistanceUsed !== undefined
                  ? Array.isArray(meta.assistanceUsed)
                    ? meta.assistanceUsed
                    : meta.assistanceUsed
                      ? ['translation_or_furigana']
                      : []
                  : existing?.assistanceUsed,
              lastBlockIndex: meta?.lastBlockIndex ?? existing?.lastBlockIndex,
            },
          },
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: {
              ...prevDayLog,
              practiceCount: prevDayLog.practiceCount + 1,
            },
          },
        };
      });
    },
    [todayStr]
  );

  const handleLogReadingFluency = useCallback((record: ReadingFluencyRecord) => {
    setAppState((prev) => ({
      ...prev,
      readingFluencyLogs: [record, ...(prev.readingFluencyLogs || [])].slice(0, 120),
    }));
  }, []);

  const handleSaveReadingPosition = useCallback((readingId: string, blockIndex: number) => {
    setAppState((prev) => {
      const existing = prev.readingAssessments?.[readingId];
      if (existing && existing.lastBlockIndex === blockIndex) return prev;
      return {
        ...prev,
        readingAssessments: {
          ...(prev.readingAssessments || {}),
          [readingId]: existing
            ? {
                ...existing,
                lastBlockIndex: blockIndex,
              }
            : {
                readingId,
                completedDate: '',
                score: 0,
                bestScore: 0,
                totalQuestions: 1,
                passed: false,
                attempts: 0,
                lastBlockIndex: blockIndex,
              },
        },
      };
    });
  }, []);

  const handleRecordPracticeActivity = useCallback(
    (record: PracticeActivityRecord) => {
      setAppState((prev) => {
        // Strictly idempotent by record.id so duplicate clicks never double-count practice logs
        if (hasRecordWithId(prev.practiceHistory, record.id)) {
          return prev;
        }
        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };
        return {
          ...prev,
          practiceHistory: [record, ...(prev.practiceHistory || [])].slice(0, 200),
          grammarTargetProgress: updateGrammarTargetProgress(prev.grammarTargetProgress, record),
          listeningProgress: updateListeningProgress(normalizeListeningProgress(prev.listeningProgress,prev.practiceHistory), record),
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: {
              ...prevDayLog,
              practiceCount: prevDayLog.practiceCount + 1,
            },
          },
        };
      });
    },
    [todayStr]
  );

  const handleSaveCheckpoint = useCallback((cp: ResumableSessionCheckpoint) => {
    setAppState((prev) => ({
      ...prev,
      sessionCheckpoints: {
        ...(prev.sessionCheckpoints || {}),
        [cp.id]: cp,
      },
    }));
  }, []);

  const handleClearCheckpoint = useCallback((checkpointId: string) => {
    setAppState((prev) => {
      if (!prev.sessionCheckpoints || !prev.sessionCheckpoints[checkpointId]) return prev;
      const next = { ...prev.sessionCheckpoints };
      delete next[checkpointId];
      return {
        ...prev,
        sessionCheckpoints: next,
      };
    });
  }, []);

  const handleSaveReadingWritingDraft = useCallback((draft: ReadingWritingDraftRecord) => {
    setAppState((prev) => ({
      ...prev,
      readingWritingDrafts: {
        ...(prev.readingWritingDrafts || {}),
        [draft.readingId]: draft,
      },
    }));
  }, []);

  const handleRecordDialogueTurn = useCallback((entry: DialogueTurnHistoryEntry) => {
    setAppState((prev) => {
      // Strictly idempotent by entry.id
      if (hasRecordWithId(prev.dialogueHistory, entry.id)) {
        return prev;
      }
      return {
        ...prev,
        dialogueHistory: [entry, ...(prev.dialogueHistory || [])].slice(0, 200),
      };
    });
  }, []);

  const handleToggleSaveReading = useCallback(
    (readingId: string, silent?: boolean) => {
      const wasSaved = (appStateRef.current.savedReadingIds || []).includes(readingId);
      setAppState((prev) => {
        const existing = prev.savedReadingIds || [];
        const next = existing.includes(readingId)
          ? existing.filter((id) => id !== readingId)
          : [...existing, readingId];
        return {
          ...prev,
          savedReadingIds: next,
        };
      });
      if (!silent) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasSaved
            ? t3(activeLang, 'Removed reading bookmark', '독해 지문 저장을 해제했습니다', 'Lesetext-Lesezeichen entfernt')
            : t3(activeLang, 'Reading passage saved', '독해 지문을 저장했습니다', 'Lesetext gespeichert'),
          tone: wasSaved ? 'neutral' : 'success',
          dedupeKey: `save-r-${readingId}`,
          undo: () => handleToggleSaveReading(readingId, true),
        });
      }
    },
    [notify]
  );

  const handleRemoveMinedSentence = useCallback(
    (id: string, silent?: boolean) => {
      const removed = (appStateRef.current.minedSentences || []).find((m) => m.id === id);
      const removedRecord = appStateRef.current.records[id];
      setAppState((prev) => {
        const nextRecords = { ...prev.records };
        delete nextRecords[id];
        return {
          ...prev,
          minedSentences: (prev.minedSentences || []).filter((m) => m.id !== id),
          records: nextRecords,
        };
      });
      if (!silent && removed) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: t3(activeLang, 'Mined sentence removed', '수집한 문장을 삭제했습니다', 'Gesammelten Satz entfernt'),
          tone: 'neutral',
          dedupeKey: `mine-rm-${id}`,
          undo: () => {
            setAppState((prev) => {
              const existing = prev.minedSentences || [];
              if (existing.some((m) => m.id === removed.id)) return prev;
              return {
                ...prev,
                minedSentences: [removed, ...existing],
                records: removedRecord
                  ? { ...prev.records, [removed.id]: removedRecord }
                  : prev.records,
              };
            });
          },
        });
      }
    },
    [notify]
  );

  const handleMineSentence = useCallback(
    (item: Omit<MinedSentenceItem, 'id' | 'savedDate'>) => {
      const currentExisting = appStateRef.current.minedSentences || [];
      const activeLang = appStateRef.current.settings.uiLanguage || 'en';
      if (currentExisting.some((m) => m.japanese === item.japanese)) {
        notify({
          message: t3(
            activeLang,
            'Sentence is already in your mined bank',
            '이미 수집한 문장 보관함에 있습니다',
            'Satz ist bereits in deiner Sammlung'
          ),
          tone: 'neutral',
          durationMs: 2800,
          dedupeKey: 'mine-dup',
        });
        return;
      }

      const nextId = `mine-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setAppState((prev) => {
        const existing = prev.minedSentences || [];
        if (existing.some((m) => m.japanese === item.japanese)) {
          return prev;
        }
        const nextItem: MinedSentenceItem = {
          ...item,
          id: nextId,
          savedDate: todayStr,
          reviewActive: item.reviewActive ?? true,
        };
        return {
          ...prev,
          minedSentences: [nextItem, ...existing],
        };
      });

      notify({
        message: t3(
          activeLang,
          'Sentence mined & added to SRS deck',
          '문장을 수집하고 SRS 덱에 추가했습니다',
          'Satz gesammelt & zum SRS-Deck hinzugefügt'
        ),
        tone: 'success',
        dedupeKey: `mine-add-${nextId}`,
        undo: () => handleRemoveMinedSentence(nextId, true),
      });
    },
    [todayStr, notify, handleRemoveMinedSentence]
  );

  const handleToggleMinedReviewActive = useCallback(
    (id: string, silent?: boolean) => {
      const target = (appStateRef.current.minedSentences || []).find((m) => m.id === id);
      if (!target) return;
      const wasActive = Boolean(target.reviewActive);
      setAppState((prev) => ({
        ...prev,
        minedSentences: (prev.minedSentences || []).map((m) =>
          m.id === id ? { ...m, reviewActive: !m.reviewActive } : m
        ),
      }));
      if (!silent) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasActive
            ? t3(activeLang, 'Paused mined card in SRS', '채집 문장 SRS 복습을 일시 중지했습니다', 'Gesammelten Satz im SRS pausiert')
            : t3(activeLang, 'Activated mined card in SRS', '채집 문장을 SRS 복습에 활성화했습니다', 'Gesammelten Satz im SRS aktiviert'),
          tone: wasActive ? 'neutral' : 'success',
          dedupeKey: `mine-srs-${id}`,
          undo: () => handleToggleMinedReviewActive(id, true),
        });
      }
    },
    [notify]
  );

  const handleUpdateMinedSentence = useCallback(
    (id: string, patch: { english?: string; note?: string; tags?: string[] }) => {
      setAppState((prev) => ({
        ...prev,
        minedSentences: (prev.minedSentences || []).map((m) =>
          m.id === id
            ? {
                ...m,
                ...(typeof patch.english === 'string' && patch.english.trim()
                  ? { english: patch.english.trim() }
                  : {}),
                ...(patch.note !== undefined ? { note: patch.note.trim().slice(0, 400) || undefined } : {}),
                ...(patch.tags !== undefined ? { tags: patch.tags.slice(0, 8) } : {}),
              }
            : m
        ),
      }));
      const activeLang = appStateRef.current.settings.uiLanguage || 'en';
      notify({
        message: t3(activeLang, 'Saved mined sentence details', '채집 문장 메모를 저장했습니다', 'Notiz zum gesammelten Satz gespeichert'),
        tone: 'success',
        durationMs: 2400,
        dedupeKey: `mine-edit-${id}`,
      });
    },
    [notify]
  );

  const handleBulkActivateMinedSrs = useCallback(
    (active: boolean) => {
      setAppState((prev) => ({
        ...prev,
        minedSentences: (prev.minedSentences || []).map((m) => ({
          ...m,
          reviewActive: active,
        })),
      }));
      const activeLang = appStateRef.current.settings.uiLanguage || 'en';
      notify({
        message: active
          ? t3(activeLang, 'All mined sentences active in SRS', '모든 채집 문장을 SRS에 활성화했습니다', 'Alle gesammelten Sätze im SRS aktiviert')
          : t3(activeLang, 'Paused all mined sentences in SRS', '모든 채집 문장 SRS를 일시 중지했습니다', 'Alle gesammelten Sätze im SRS pausiert'),
        tone: 'neutral',
        durationMs: 2600,
        dedupeKey: 'mine-bulk-srs',
      });
    },
    [notify]
  );

  const handleStartDailyWorkout = useCallback((duration: WorkoutDurationMinutes) => {
    cancelSpeech();
    setWorkoutDuration(duration);
    setActiveScreen('workout');
  }, []);

  const handleAddPersonalText = useCallback(
    (title: string, rawText: string) => {
      const cleaned = rawText.trim();
      if (!cleaned) return;
      setAppState((prev) => {
        const defaultTitle = t3(
          prev.settings.uiLanguage || 'en',
          'Imported Japanese Text',
          '가져온 일본어 지문',
          'Importierter japanischer Text'
        );
        const nextItem: PersonalImportedText = {
          id: `ptext-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: title.trim() || defaultTitle,
          rawText: cleaned.slice(0, 20_000),
          createdDate: todayStr,
        };
        return {
          ...prev,
          personalTexts: [nextItem, ...(prev.personalTexts || [])],
        };
      });
    },
    [todayStr]
  );

  const handleDeletePersonalText = useCallback((id: string, removeMinedChildren: boolean) => {
    setAppState((prev) => ({
      ...prev,
      personalTexts: (prev.personalTexts || []).filter((p) => p.id !== id),
      minedSentences: removeMinedChildren
        ? (prev.minedSentences || []).filter((m) => m.sourceReadingId !== id)
        : prev.minedSentences || [],
    }));
  }, []);

  const handleAddPersonalNote = useCallback(
    (title: string, body: string) => {
      const cleaned = body.trim();
      if (!cleaned) return;
      setAppState((prev) => {
        const defaultTitle = t3(
          prev.settings.uiLanguage || 'en',
          'Study Note',
          '학습 메모',
          'Lernnotiz'
        );
        const nextNote: PersonalStudyNote = {
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: title.trim() || defaultTitle,
          body: cleaned.slice(0, 5000),
          updatedDate: todayStr,
        };
        return {
          ...prev,
          personalNotes: [nextNote, ...(prev.personalNotes || [])].slice(0, 100),
        };
      });
    },
    [todayStr]
  );

  const handleDeletePersonalNote = useCallback((id: string) => {
    setAppState((prev) => ({
      ...prev,
      personalNotes: (prev.personalNotes || []).filter((n) => n.id !== id),
    }));
  }, []);

  const handleSaveAssessmentAttempt = useCallback(
    (attempt: AssessmentAttemptRecord, newlyExposedIds: string[]) => {
      setAppState((prev) => {
        if((prev.assessmentAttempts||[]).some(a=>a.id===attempt.id||(attempt.attemptSeed&&a.assessmentId===attempt.assessmentId&&a.attemptSeed===attempt.attemptSeed)))return prev;
        const exposed = Array.from(
          new Set([...(prev.exposedAssessmentItemIds || []), ...newlyExposedIds])
        );
        return {
          ...prev,
          assessmentAttempts: [attempt, ...(prev.assessmentAttempts || [])].slice(0, 60),
          exposedAssessmentItemIds: exposed,
        };
      });
    },
    []
  );

  const handleRecordMistake = useCallback(
    (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => {
      setAppState((prev) => {
        const existing = prev.mistakes || [];
        const nextEntry: MistakeEntry = {
          ...mistake,
          id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
          resolved: false,
        };
        return {
          ...prev,
          mistakes: [nextEntry, ...existing].slice(0, 120),
        };
      });
    },
    []
  );

  const handleResolveMistake = useCallback(
    (mistakeId: string, silent?: boolean) => {
      const prevEntry = (appStateRef.current.mistakes || []).find((m) => m.id === mistakeId);
      setAppState((prev) => ({
        ...prev,
        mistakes: (prev.mistakes || []).map((m) =>
          m.id === mistakeId
            ? { ...m, resolved: true, reassessedAt: new Date().toISOString() }
            : m
        ),
      }));
      if (!silent && prevEntry && !prevEntry.resolved) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: t3(activeLang, 'Mistake marked resolved', '오답을 해결 완료로 표시했습니다', 'Fehler als gelöst markiert'),
          tone: 'success',
          dedupeKey: `mistake-res-${mistakeId}`,
          undo: () => {
            setAppState((prev) => ({
              ...prev,
              mistakes: (prev.mistakes || []).map((m) =>
                m.id === mistakeId
                  ? { ...m, resolved: prevEntry.resolved, reassessedAt: prevEntry.reassessedAt }
                  : m
              ),
            }));
          },
        });
      }
    },
    [notify]
  );

  const handleDismissMistake = useCallback(
    (mistakeId: string, silent?: boolean) => {
      const prevEntry = (appStateRef.current.mistakes || []).find((m) => m.id === mistakeId);
      const wasDismissed = Boolean(prevEntry?.dismissed);
      setAppState((prev) => ({
        ...prev,
        mistakes: (prev.mistakes || []).map((m) =>
          m.id === mistakeId ? { ...m, dismissed: !m.dismissed } : m
        ),
      }));
      if (!silent && prevEntry) {
        const activeLang = appStateRef.current.settings.uiLanguage || 'en';
        notify({
          message: wasDismissed
            ? t3(activeLang, 'Mistake restored to notebook', '오답 노트에 복원했습니다', 'Fehler wiederhergestellt')
            : t3(activeLang, 'Mistake dismissed', '오답 항목을 숨겼습니다', 'Fehler ausgeblendet'),
          tone: 'neutral',
          dedupeKey: `mistake-dis-${mistakeId}`,
          undo: () => handleDismissMistake(mistakeId, true),
        });
      }
    },
    [notify]
  );

  const handleRecordConjugationAttempt = useCallback(
    (correct: boolean) => {
      setAppState((prev) => {
        const current = prev.conjugationStats || { attempts: 0, correct: 0 };
        const prevDayLog = prev.dailyLogs[todayStr] || {
          date: todayStr,
          newStudiedCount: 0,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 0, easy: 0 },
        };
        return {
          ...prev,
          conjugationStats: {
            attempts: current.attempts + 1,
            correct: current.correct + (correct ? 1 : 0),
          },
          dailyLogs: {
            ...prev.dailyLogs,
            [todayStr]: {
              ...prevDayLog,
              practiceCount: prevDayLog.practiceCount + 1,
            },
          },
        };
      });
    },
    [todayStr]
  );

  const handleLogPracticeCard = useCallback(() => {
    setAppState((prev) => {
      const prevDayLog = prev.dailyLogs[todayStr] || {
        date: todayStr,
        newStudiedCount: 0,
        reviewsCompletedCount: 0,
        practiceCount: 0,
        grades: { again: 0, hard: 0, good: 0, easy: 0 },
      };

      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [todayStr]: {
            ...prevDayLog,
            practiceCount: prevDayLog.practiceCount + 1,
          },
        },
      };
    });
  }, [todayStr]);

  const handleUndoLastGrade = useCallback(() => {
    const { popped: previousState, remaining } = popStackItem(undoStackRef.current);
    if (!previousState) return;
    undoStackRef.current = remaining;
    setUndoStack(remaining);
    setAppState(previousState);
    const activeLang = appStateRef.current.settings.uiLanguage || 'en';
    notify({
      message: t3(activeLang, 'Last review grade undone', '직전 복습 평가를 취소했습니다', 'Letzte Bewertung rückgängig gemacht'),
      tone: 'neutral',
      durationMs: 3000,
      dedupeKey: 'undo-grade',
    });
  }, [notify]);

  const handleStartStudy = useCallback(
    (config: StudyLaunchConfig) => {
      if (activeScreen === 'unit') {
        pushReturnTarget({
          screen: 'unit',
          unitId: activeUnitId,
          labelEn: 'Return to Unit Workspace',
          labelKo: '단원 워크스페이스로 돌아가기',
          labelDe: 'Zurück zur Lektion',
        });
      } else if (activeScreen === 'review') {
        pushReturnTarget({
          screen: 'review',
          labelEn: 'Return to Review',
          labelKo: '복습으로 돌아가기',
          labelDe: 'Zurück zum Wiederholen',
        });
      } else if (activeScreen === 'practice') {
        pushReturnTarget({
          screen: 'practice',
          labelEn: 'Return to Practice',
          labelKo: '연습 허브로 돌아가기',
          labelDe: 'Zurück zum Üben',
        });
      } else if (activeScreen === 'today' || activeScreen === 'home') {
        pushReturnTarget({
          screen: 'today',
          labelEn: 'Return to Today',
          labelKo: '오늘로 돌아가기',
          labelDe: 'Zurück zu Heute',
        });
      }
      setStudyLaunchConfig(config);
      setActiveScreen('study');
    },
    [activeScreen, activeUnitId, pushReturnTarget]
  );

  const handleNavigate = useCallback(
    (screen: AppScreen) => {
      cancelSpeech();
      // Temporary utility navigation (Settings) preserves the return context instead of wiping it!
      if (screen === 'settings') {
        if (activeScreen !== 'settings') {
          pushReturnTarget({
            screen: activeScreen,
            learnTab: learnSection,
            unitId: activeUnitId,
            readingId: readingInitialId,
            readingBlockIndex: readingInitialBlockIndex,
            labelEn: 'Return to Previous Activity',
            labelKo: '이전 학습 화면으로 돌아가기',
            labelDe: 'Zurück zur vorherigen Aktivität',
          });
        }
        setActiveScreen('settings');
        return;
      }

      setReturnStack([]);
      if (screen === 'home' || screen === 'today') {
        setActiveScreen('today');
        return;
      }
      if (screen === 'curriculum' || screen === 'learn') {
        // Primary workspace memory: preserve last active Learn section (Courses/Sentences/Grammar/Reading)
        // Clicking Learn again while already in Learn returns to Courses overview cleanly.
        if (activeScreen === 'learn' && learnSection !== 'courses') {
          setLearnSection('courses');
        }
        setActiveScreen('learn');
        return;
      }
      if (screen === 'grammar') {
        setLearnSection('grammar');
        setActiveScreen('learn');
        return;
      }
      if (screen === 'reading') {
        setLearnSection('reading');
        setReadingInitialId(undefined);
        setReadingInitialBlockIndex(undefined);
        setActiveScreen('learn');
        return;
      }
      if (screen === 'assessments') {
        setPracticeTab('mixed');
        setAssessmentInitTab('units');
        setAssessmentInitUnitId(undefined);
        setActiveScreen('practice');
        return;
      }
      if (screen === 'practice') {
        setAssessmentInitTab(undefined);
        setAssessmentInitUnitId(undefined);
        setActiveScreen('practice');
        return;
      }
      if (screen === 'library') {
        setLibraryInitialFilter({});
        setActiveScreen('library');
        return;
      }
      if (screen === 'study' && activeScreen !== 'study') {
        setStudyLaunchConfig({
          mode: dueSentenceCount > 0 ? 'daily_review' : 'learn_new',
          level:
            appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel,
        });
      }
      setActiveScreen(screen);
    },
    [
      activeScreen,
      learnSection,
      activeUnitId,
      readingInitialId,
      readingInitialBlockIndex,
      dueSentenceCount,
      appState.settings.selectedLevel,
      appState.settings.academyFocus?.sentenceCourse,
      pushReturnTarget,
    ]
  );

  const handleOpenUnitWorkspace = useCallback(
    (unitId: string) => {
      if (activeScreen === 'today' || activeScreen === 'learn') {
        pushReturnTarget({
          screen: activeScreen === 'today' ? 'today' : 'learn',
          learnTab: 'courses',
          labelEn: activeScreen === 'today' ? 'Return to Today' : 'Back to Courses & Units',
          labelKo: activeScreen === 'today' ? '오늘로 돌아가기' : '과정 및 단원으로 돌아가기',
          labelDe: activeScreen === 'today' ? 'Zurück zu Heute' : 'Zurück zu Kursen & Lektionen',
        });
      }
      setActiveUnitId(unitId);
      setActiveScreen('unit');
    },
    [activeScreen, pushReturnTarget]
  );

  const handleNavigateToCurriculum = useCallback(
    (subTab: CurriculumSubTab = 'units', dialogueUnitId?: string) => {
      if (subTab === 'grammar') {
        setGrammarInitialUnitId(dialogueUnitId);
        setLearnSection('grammar');
        setActiveScreen('learn');
        return;
      }
      if (subTab === 'dialogues') {
        setPracticeTab('application');
        setActiveScreen('practice');
        return;
      }
      if (subTab === 'kana_kanji') {
        setLibraryInitialFilter({ initialTab: 'reference' });
        setActiveScreen('library');
        return;
      }
      setLearnSection('courses');
      setActiveScreen('learn');
    },
    []
  );

  const handleOpenUnitGrammar = useCallback(
    (unitId: string, fromReadingId?: string, fromBlockIndex?: number, skipReturnPush?: boolean) => {
      if (!skipReturnPush) {
        if (fromReadingId) {
          pushReturnTarget({
            screen: 'learn',
            learnTab: 'reading',
            readingId: fromReadingId,
            readingBlockIndex: fromBlockIndex,
            labelEn: 'Return to Reading Passage',
            labelKo: '독해 지문으로 돌아가기',
            labelDe: 'Zurück zum Lesetext',
          });
        } else if (activeScreen === 'unit') {
          pushReturnTarget({
            screen: 'unit',
            unitId: activeUnitId,
            labelEn: 'Return to Unit Workspace',
            labelKo: '단원 워크스페이스로 돌아가기',
            labelDe: 'Zurück zur Lektion',
          });
        } else if (activeScreen === 'review') {
          pushReturnTarget({
            screen: 'review',
            labelEn: 'Return to Review',
            labelKo: '복습으로 돌아가기',
            labelDe: 'Zurück zum Wiederholen',
          });
        }
      }
      setGrammarInitialUnitId(unitId);
      setLearnSection('grammar');
      setActiveScreen('learn');
    },
    [activeScreen, activeUnitId, pushReturnTarget]
  );

  const handleOpenReadingAcademy = useCallback(
    (readingId?: string, skipReturnPush?: boolean) => {
      if (!skipReturnPush) {
        if (activeScreen === 'unit') {
          pushReturnTarget({
            screen: 'unit',
            unitId: activeUnitId,
            labelEn: 'Return to Unit Workspace',
            labelKo: '단원 워크스페이스로 돌아가기',
            labelDe: 'Zurück zur Lektion',
          });
        } else if (activeScreen === 'review') {
          pushReturnTarget({
            screen: 'review',
            labelEn: 'Return to Review',
            labelKo: '복습으로 돌아가기',
            labelDe: 'Zurück zum Wiederholen',
          });
        }
      }
      setReadingInitialId(readingId);
      setReadingInitialBlockIndex(undefined);
      setLearnSection('reading');
      setActiveScreen('learn');
    },
    [activeScreen, activeUnitId, pushReturnTarget]
  );

  const handleOpenUnitAssessment = useCallback(
    (unitId: string) => {
      if (activeScreen === 'unit') {
        pushReturnTarget({
          screen: 'unit',
          unitId: activeUnitId,
          labelEn: 'Return to Unit Workspace',
          labelKo: '단원 워크스페이스로 돌아가기',
          labelDe: 'Zurück zur Lektion',
        });
      }
      setPracticeTab('mixed');
      setAssessmentInitTab('units');
      setAssessmentInitUnitId(unitId);
      setActiveScreen('practice');
    },
    [activeScreen, activeUnitId, pushReturnTarget]
  );

  const handleInspectUnitSentences = useCallback(
    (unitId: string, level: LevelId, sentenceId?: string, skipReturnPush?: boolean) => {
      if (!skipReturnPush && activeScreen === 'unit') {
        pushReturnTarget({
          screen: 'unit',
          unitId: activeUnitId,
          labelEn: 'Return to Unit Workspace',
          labelKo: '단원 워크스페이스로 돌아가기',
          labelDe: 'Zurück zur Lektion',
        });
      }
      setLibraryInitialFilter({
        unitId,
        level,
        favoritesOnly: false,
        initialTab: 'sentences',
        highlightedSentenceId: sentenceId,
      });
      setLearnSection('sentences');
      setActiveScreen('learn');
    },
    [activeScreen, activeUnitId, pushReturnTarget]
  );

  const handleNavigateToLibraryFavorites = useCallback((favoritesOnly?: boolean) => {
    setLibraryInitialFilter({ favoritesOnly: Boolean(favoritesOnly), initialTab: 'sentences' });
    setActiveScreen('library');
  }, []);

  const handleOpenLibraryMistakes = useCallback(() => {
    setActiveScreen('review');
  }, []);

  const handleOpenProgress = useCallback(() => {
    pushReturnTarget({
      screen: 'today',
      labelEn: 'Back to Today',
      labelKo: '오늘로 돌아가기',
      labelDe: 'Zurück zu Heute',
    });
    setActiveScreen('progress');
  }, [pushReturnTarget]);

  const handleResumeCheckpoint = useCallback(
    (cp: ResumableSessionCheckpoint) => {
      if (cp.kind === 'study' && cp.sentenceIds && cp.sentenceIds.length > 0) {
        handleStartStudy({
          mode: cp.studyMode || 'learn_new',
          level: cp.level || appState.settings.selectedLevel,
          unitId: cp.unitId,
          practiceFormat: cp.practiceFormat || 'flashcard',
          resumeSentenceIds: cp.sentenceIds,
          resumeIndex: cp.currentIndex || 0,
          resumeCompletedCount: cp.completedCount || 0,
          resumeDraftInput: cp.draftInput,
          resumeRevealed: cp.revealed,
        });
        return;
      }
      if (cp.kind === 'reading' && cp.readingId) {
        setReadingInitialId(cp.readingId);
        setReadingInitialBlockIndex(cp.readingBlockIndex);
        setLearnSection('reading');
        setActiveScreen('learn');
        return;
      }
      if (cp.kind === 'mixed') {
        setPracticeTab('mixed');
        if (cp.level) setPracticeInitLevel(cp.level);
        setAssessmentInitTab(undefined);
        setAssessmentInitUnitId(undefined);
        setActiveScreen('practice');
        return;
      }
      if (cp.kind === 'dialogue') {
        setPracticeTab('application');
        if (cp.level) setPracticeInitLevel(cp.level);
        setAssessmentInitTab(undefined);
        setAssessmentInitUnitId(undefined);
        setActiveScreen('practice');
        return;
      }
      if (cp.kind === 'grammar_review') {
        setActiveScreen('review');
        return;
      }
      if (cp.kind === 'grammar_practice') {
        setPracticeTab(cp.id === 'active-forge' ? 'forge' : cp.id.startsWith('active-transfer-') ? 'transfer' : cp.id.startsWith('active-journey-') ? 'journey' : 'grammar');
        if (cp.level) setPracticeInitLevel(cp.level);
        setAssessmentInitTab(undefined);
        setAssessmentInitUnitId(undefined);
        setActiveScreen('practice');
        return;
      }
      if (cp.kind === 'assessment') {
        setPracticeTab('mixed');
        setAssessmentInitTab(
          cp.assessmentKind === 'course'
            ? 'courses'
            : cp.assessmentKind === 'proficiency'
              ? 'proficiency'
              : cp.assessmentKind === 'placement'
                ? 'placement'
                : 'units'
        );
        setAssessmentInitUnitId(cp.unitId);
        setActiveScreen('practice');
      }
    },
    [appState.settings.selectedLevel, handleStartStudy]
  );

  const handleResetAllProgress = useCallback(() => {
    const fresh = clearPersistedState();
    setUndoStack([]);
    setReturnStack([]);
    setAppState(fresh);
  }, []);

  const handleSaveOmikujiDraw = useCallback((proverbId: string, dateStr: string) => {
    setAppState((prev) => ({
      ...prev,
      lastOmikujiDate: dateStr,
      lastOmikujiId: proverbId,
    }));
  }, []);

  const topReturn = returnStack.length > 0 ? returnStack[returnStack.length - 1] : null;
  const focusedMode = isFocusedActivityScreen(activeScreen, mapPracticeTabToSubView(practiceTab));

  return (
    <LocaleProvider
      lang={lang}
      comparisonLanguage={appState.settings.comparisonLanguage}
    >
      <RomajiInputProvider
        mode={appState.settings.romajiInputMode || 'off'}
        onChangeMode={(romajiInputMode) => handleUpdateSettings({ romajiInputMode })}
      >
        <ToastProvider
          uiLanguage={lang}
          hasMobileBottomNav={!focusedMode}
          controllerRef={toastRef}
        >
          <div
            data-season={normalizeSeasonalTheme(appState.settings.seasonalTheme)}
            className="min-h-screen washi-canvas text-[#1C1917] dark:text-[#F4EFE6] flex flex-col"
          >
            <TopNav
              activeScreen={activeScreen}
              onNavigate={handleNavigate}
              onOpenSearch={() => setSearchOpen(true)}
              dueCount={totalDueCount}
              uiLanguage={lang}
              onChangeUiLanguage={handleChangeUiLanguage}
              focusedMode={focusedMode}
              settings={appState.settings}
              onUpdateSettings={handleUpdateSettings}
            />

            <LocalePackStatusBanner />

        {/* Visible Storage Error Guard */}
        {storageWarning && (
          <div
            role="alert"
            className="bg-amber-50 dark:bg-amber-950/60 border-b border-amber-300 dark:border-amber-800 px-4 py-2 text-xs text-amber-950 dark:text-amber-200 text-center"
          >
            {storageWarning} —{' '}
            {t3(
              lang,
              'Export a JSON backup in Settings to safeguard your progress.',
              '학습 기록 보호를 위해 설정에서 JSON 백업을 내보내세요.',
              'Exportiere ein JSON-Backup in den Einstellungen, um deinen Fortschritt zu sichern.'
            )}
          </div>
        )}

        {/* Contextual Return Stack Bar */}
        {topReturn && !(activeScreen === 'unit' && topReturn.screen === 'learn') && (
          <div
            data-testid="contextual-return-bar"
            className="bg-[#EFE9DC] dark:bg-slate-900 border-b border-[#DFD6C7] dark:border-slate-800 px-4 sm:px-6 py-2 flex items-center justify-between gap-3"
          >
            <button
              type="button"
              onClick={handlePopReturnTarget}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t3(lang, topReturn.labelEn, topReturn.labelKo, topReturn.labelDe || topReturn.labelEn)}</span>
            </button>
            <span className="text-[11px] text-stone-500 dark:text-slate-400 hidden sm:inline">
              {t3(
                lang,
                'Contextual visit — your active academy focus remains unchanged.',
                '연계 열람 중 — 활성 아카데미 학습 단계는 그대로 유지됩니다.',
                'Kontextansicht — dein aktiver Kursfokus bleibt unverändert.'
              )}
            </span>
          </div>
        )}

      <main className="flex-1">
        {(activeScreen === 'today' || activeScreen === 'home') && (
          <HomeView
            appState={appState}
            onStartStudy={handleStartStudy}
            onStartDailyWorkout={handleStartDailyWorkout}
            onSelectLevel={(level) => handleUpdateAcademyFocus({ sentenceCourse: level })}
            onSelectSeasonalTheme={(seasonalTheme) =>
              handleUpdateSettings({ seasonalTheme })
            }
            onNavigateToCurriculum={handleNavigateToCurriculum}
            onOpenUnitGrammar={(unitId) => handleOpenUnitGrammar(unitId)}
            onOpenReadingAcademy={handleOpenReadingAcademy}
            onNavigateToLibrary={handleNavigateToLibraryFavorites}
            onSaveOmikujiDraw={handleSaveOmikujiDraw}
            onOpenProgress={handleOpenProgress}
            onOpenUnitWorkspace={handleOpenUnitWorkspace}
            onOpenReview={() => handleNavigate('review')}
            onOpenPractice={(tab) => {
              if (tab) setPracticeTab(tab);
              setAssessmentInitTab(undefined);
              setAssessmentInitUnitId(undefined);
              setActiveScreen('practice');
            }}
            onResumeCheckpoint={handleResumeCheckpoint}
            onDismissCheckpoint={handleClearCheckpoint}
          />
        )}

        {activeScreen === 'workout' && (
          <GuidedWorkoutView
            appState={appState}
            durationMinutes={workoutDuration}
            onExit={() => handleNavigate('today')}
            onGradeCard={handleGradeCard}
            onGradeGrammar={handleGradeGrammar}
            onResolveMistake={handleResolveMistake}
            onRecordMistake={handleRecordMistake}
            onRecordPracticeActivity={handleRecordPracticeActivity}
          />
        )}

        {(activeScreen === 'learn' ||
          activeScreen === 'curriculum' ||
          activeScreen === 'grammar' ||
          activeScreen === 'reading') && (
          <LearnView
            appState={appState}
            activeSection={learnSection}
            onChangeSection={setLearnSection}
            grammarInitialUnitId={grammarInitialUnitId}
            readingInitialId={readingInitialId}
            readingInitialBlockIndex={readingInitialBlockIndex}
            sentenceInitialUnitId={libraryInitialFilter.unitId}
            sentenceInitialLevel={libraryInitialFilter.level}
            sentenceHighlightedId={libraryInitialFilter.highlightedSentenceId}
            onOpenUnitWorkspace={handleOpenUnitWorkspace}
            onStartStudy={handleStartStudy}
            onUpdateAcademyFocus={handleUpdateAcademyFocus}
            onUpdateSettings={handleUpdateSettings}
            onToggleFavorite={handleToggleFavorite}
            onToggleKoreanBridge={(enabled) =>
              handleUpdateSettings({ showLanguageBridge: enabled, showKoreanBridge: enabled })
            }
            onToggleSaveGrammar={handleToggleSaveGrammar}
            onGradeGrammar={handleGradeGrammar}
            onRecordConjugationAttempt={handleRecordConjugationAttempt}
            onCompleteReadingAssessment={handleCompleteReadingAssessment}
            onToggleSaveReading={handleToggleSaveReading}
            onMineSentence={handleMineSentence}
            onRecordMistake={handleRecordMistake}
            onOpenUnitGrammar={handleOpenUnitGrammar}
            onOpenReadingAcademy={handleOpenReadingAcademy}
            onOpenUnitAssessment={handleOpenUnitAssessment}
            onAddPersonalText={handleAddPersonalText}
            onDeletePersonalText={handleDeletePersonalText}
            onLogReadingFluency={handleLogReadingFluency}
            onSaveReadingPosition={handleSaveReadingPosition}
            onSaveReadingWritingDraft={handleSaveReadingWritingDraft}
            onRecordPracticeActivity={handleRecordPracticeActivity}
            onSaveCheckpoint={handleSaveCheckpoint}
            onClearCheckpoint={handleClearCheckpoint}
          />
        )}

        {activeScreen === 'unit' && (
          <UnitWorkspaceView
            unitId={activeUnitId}
            appState={appState}
            onBackToCourses={() => {
              setLearnSection('courses');
              setActiveScreen('learn');
            }}
            onSelectUnit={(id) => setActiveUnitId(id)}
            onStartStudy={handleStartStudy}
            onOpenGrammarLesson={(uId) => handleOpenUnitGrammar(uId)}
            onOpenReading={(rId) => handleOpenReadingAcademy(rId)}
            onOpenUnitAssessment={handleOpenUnitAssessment}
            onOpenPracticeTab={(tab, _uId, lvl) => {
              setPracticeTab(tab);
              if (lvl) setPracticeInitLevel(lvl);
              setAssessmentInitTab(undefined);
              setAssessmentInitUnitId(undefined);
              pushReturnTarget({
                screen: 'unit',
                unitId: activeUnitId,
                labelEn: 'Return to Unit Workspace',
                labelKo: '단원 워크스페이스로 돌아가기',
                labelDe: 'Zurück zur Lektion',
              });
              setActiveScreen('practice');
            }}
            onInspectUnitSentences={handleInspectUnitSentences}
          />
        )}

        {(activeScreen === 'practice' || activeScreen === 'assessments') && (
          <PracticeView
            appState={appState}
            initialTab={practiceTab}
            initialAssessmentTab={assessmentInitTab}
            initialAssessmentUnitId={assessmentInitUnitId}
            initialLevel={practiceInitLevel}
            onStartStudy={handleStartStudy}
            onRecordPracticeActivity={handleRecordPracticeActivity}
            onRecordConjugationAttempt={handleRecordConjugationAttempt}
            onRecordMistake={handleRecordMistake}
            onCompleteInteractiveDialogue={handleCompleteInteractiveDialogue}
            onRecordDialogueTurn={handleRecordDialogueTurn}
            onCompleteLegacyDialogue={handleCompleteDialogue}
            onSaveAssessmentAttempt={handleSaveAssessmentAttempt}
            onApplyAcademyFocus={handleUpdateAcademyFocus}
            onUpdateSettings={handleUpdateSettings}
            onSaveCheckpoint={handleSaveCheckpoint}
            onClearCheckpoint={handleClearCheckpoint}
          />
        )}

        {activeScreen === 'study' && (
          <StudyView
            appState={appState}
            launchConfig={studyLaunchConfig}
            onGradeCard={handleGradeCard}
            onLogPracticeCard={handleLogPracticeCard}
            onUndoLastGrade={handleUndoLastGrade}
            canUndo={undoStack.length > 0}
            onToggleFavorite={handleToggleFavorite}
            onUpdateFuriganaMode={(mode: FuriganaMode) =>
              handleUpdateSettings({ furiganaMode: mode })
            }
            onUpdateDailyTarget={(target: number) =>
              handleUpdateSettings({ dailyNewTarget: target })
            }
            onToggleSoundEffects={(enabled: boolean) =>
              handleUpdateSettings({ soundEffectsEnabled: enabled })
            }
            onUpdateSettings={handleUpdateSettings}
            onNavigateToCurriculum={() => handleNavigate('learn')}
            onOpenUnitGrammar={(unitId) => handleOpenUnitGrammar(unitId)}
            onOpenUnitStory={handleOpenReadingAcademy}
            onRecordMistake={handleRecordMistake}
            onSaveCheckpoint={handleSaveCheckpoint}
            onClearCheckpoint={handleClearCheckpoint}
            onRecordPracticeActivity={handleRecordPracticeActivity}
          />
        )}

        {activeScreen === 'review' && (
          <ReviewHubView
            appState={appState}
            onSaveCheckpoint={handleSaveCheckpoint}
            onClearCheckpoint={handleClearCheckpoint}
            onRecordPracticeActivity={handleRecordPracticeActivity}
            onStartStudy={handleStartStudy}
            onGradeCard={handleGradeCard}
            onGradeGrammar={handleGradeGrammar}
            onUndoLastGrade={handleUndoLastGrade}
            canUndo={undoStack.length > 0}
            onToggleSuspendSentence={handleToggleSuspendSentence}
            onToggleSuspendGrammar={handleToggleSuspendGrammar}
            onOpenUnitGrammar={(unitId) => handleOpenUnitGrammar(unitId)}
            onOpenLibraryMistakes={handleOpenLibraryMistakes}
            onResolveMistake={handleResolveMistake}
            onDismissMistake={handleDismissMistake}
            onOpenReadingAcademy={handleOpenReadingAcademy}
            onOpenPracticeTool={(tab, lvl) => {
              pushReturnTarget({
                screen: 'review',
                labelEn: 'Return to Review',
                labelKo: '복습으로 돌아가기',
                labelDe: 'Zurück zum Wiederholen',
              });
              setPracticeTab(tab);
              if (lvl) setPracticeInitLevel(lvl);
              setAssessmentInitTab(undefined);
              setAssessmentInitUnitId(undefined);
              setActiveScreen('practice');
            }}
          />
        )}

        {activeScreen === 'library' && (
          <LibraryView
            appState={appState}
            initialUnitId={libraryInitialFilter.unitId}
            initialLevel={libraryInitialFilter.level}
            initialFavoritesOnly={libraryInitialFilter.favoritesOnly}
            initialTab={libraryInitialFilter.initialTab}
            highlightedSentenceId={libraryInitialFilter.highlightedSentenceId}
            initialPersonalTextId={libraryInitialFilter.personalTextId}
            onToggleFavorite={handleToggleFavorite}
            onStartStudy={handleStartStudy}
            onOpenUnitGrammar={(unitId) => handleOpenUnitGrammar(unitId)}
            onOpenReadingAcademy={handleOpenReadingAcademy}
            onToggleSaveGrammar={handleToggleSaveGrammar}
            onToggleSaveReading={handleToggleSaveReading}
            onMineSentence={handleMineSentence}
            onRemoveMinedSentence={handleRemoveMinedSentence}
            onToggleMinedReviewActive={handleToggleMinedReviewActive}
            onUpdateMinedSentence={handleUpdateMinedSentence}
            onBulkActivateMinedSrs={handleBulkActivateMinedSrs}
            onResolveMistake={handleResolveMistake}
            onDismissMistake={handleDismissMistake}
            onAddPersonalText={handleAddPersonalText}
            onDeletePersonalText={handleDeletePersonalText}
            onAddPersonalNote={handleAddPersonalNote}
            onDeletePersonalNote={handleDeletePersonalNote}
            onOpenReviewMistakes={() => handleNavigate('review')}
          />
        )}

        {activeScreen === 'progress' && (
          <ProgressView
            appState={appState}
            onStartStudy={handleStartStudy}
            onUpdateSettings={handleUpdateSettings}
          />
        )}

        {activeScreen === 'settings' && (
          <SettingsView
            appState={appState}
            onUpdateSettings={handleUpdateSettings}
            onImportState={(newState) => {
              saveRollbackSnapshot(appState);
              setUndoStack([]);
              setAppState(newState);
            }}
            onResetAllProgress={handleResetAllProgress}
          />
        )}
      </main>

      <GlobalSearchModal
        open={searchOpen}
        appState={appState}
        onClose={() => setSearchOpen(false)}
        onOpenGrammarUnit={(unitId) => {
          pushReturnTarget({
            screen: activeScreen,
            learnTab: learnSection,
            unitId: activeUnitId,
            labelEn: 'Return to Previous View',
            labelKo: '이전 화면으로 돌아가기',
            labelDe: 'Zurück zur vorherigen Ansicht',
          });
          handleOpenUnitGrammar(unitId, undefined, undefined, true);
        }}
        onOpenReading={(readingId) => {
          pushReturnTarget({
            screen: activeScreen,
            learnTab: learnSection,
            unitId: activeUnitId,
            labelEn: 'Return to Previous View',
            labelKo: '이전 화면으로 돌아가기',
            labelDe: 'Zurück zur vorherigen Ansicht',
          });
          handleOpenReadingAcademy(readingId, true);
        }}
        onOpenSentenceInLibrary={(unitId, level, sentenceId) => {
          pushReturnTarget({
            screen: activeScreen,
            learnTab: learnSection,
            unitId: activeUnitId,
            labelEn: 'Return to Previous View',
            labelKo: '이전 화면으로 돌아가기',
            labelDe: 'Zurück zur vorherigen Ansicht',
          });
          handleInspectUnitSentences(unitId, level, sentenceId, true);
        }}
        onOpenPersonalText={(personalTextId) => {
          pushReturnTarget({
            screen: activeScreen,
            learnTab: learnSection,
            unitId: activeUnitId,
            labelEn: 'Return to Previous View',
            labelKo: '이전 화면으로 돌아가기',
            labelDe: 'Zurück zur vorherigen Ansicht',
          });
          setLibraryInitialFilter({
            initialTab: 'texts',
            personalTextId,
          });
          setActiveScreen('library');
        }}
      />

      <OfflineIndicator uiLanguage={lang} />
          </div>
        </ToastProvider>
      </RomajiInputProvider>
    </LocaleProvider>
  );
}
