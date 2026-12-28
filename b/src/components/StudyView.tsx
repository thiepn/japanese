import {AnswerComparison,FeedbackNote} from '../../../LessonFeedback';
import {getClozeFeedbackR96} from '../data/clozeFeedbackR96';
import {useDisclosure,AssistanceNotice} from '../../../disclosure';
import {LessonMeter,ReturnToPlan} from "../../../Learning"
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Ear,
  Eye,
  FileText,
  HelpCircle,
  Keyboard,
  MessageSquare,
  Pause,
  Play,
  Puzzle,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  localizeDifficulty,
  localizeGrammarTag,
  localizeRegister,
  localizeTopic,
} from '../data/bilingualGlossary';
import { localizeCourse, localizeUnit } from '../data/curriculumKoreanOverlay';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import { ALL_SENTENCES, ALL_TOPICS, getSentenceTranslation } from '../data/sentences';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  SENTENCE_VARIATION_BANK,
} from '../data/supplementaryPractice';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import {
  ALL_LEVELS,
  DifficultyTier,
  FreePracticeFilters,
  FuriganaMode,
  LearnerSettings,
  LevelId,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  PracticeFormat,
  ReviewGrade,
  RubySegment,
  SentenceItem,
  UiLanguage,
} from '../types/curriculum';
import {
  DictationEvaluationResult,
  buildDeterministicConjugationTransformations,
  buildSentenceMeaningMcq,
  evaluateJapaneseDictation,
  evaluateScrambleOrder,
  evaluateTypedRecall,
} from '../utils/activePractice';
import { cancelSpeech, playJapaneseChime, speakJapaneseSentence } from '../utils/audio';
import { EvaluationResult, evaluateJapaneseResponse, isSafeToSubmitOnEnter } from '../utils/evaluation';
import { CopyButton } from './CopyButton';
import { JapaneseInput, JapaneseTextarea } from './JapaneseInput';
import {
  getLanguageBridgeName,
  getNativeLanguageName,
  isLanguageBridgeEnabled,
  t3,
} from '../utils/i18n';
import {
  StudyHistoryEntry,
  buildStableAttemptId,
  decideStudyUndoAction,
  evaluateFlashcardSwipe,
  hasActiveBrowserSelection,
  isTargetInsideInteractiveOrScrollable,
  resolveFlashcardShortcutAction,
  shouldIgnoreGlobalShortcut,
} from '../utils/interactionSafety';
import {
  CharacterInspectorResult,
  ScrambleTile,
  analyzeSentenceBreakdown,
  generateParticleCloze,
  generateScrambleTiles,
  getSentenceLanguageBridge,
  inspectTokenOrCharacter,
  localizeClozeExplanation,
} from '../utils/linguistics';
import { getMissingTranslationNotice, getPracticeDeOverlay } from '../utils/localePacks';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import { createAttemptSeed, permuteOptions } from '../utils/optionPermutation';
import {
  classifyCardState,
  getGradeIntervalPreview,
  getLocalDateString,
  getNewSentenceQueue,
  isLeechRecord,
} from '../utils/srs';
import { getDueReviewQueueWithMined, getMinedStudyItems } from '../utils/minedSrs';
import { CharacterPopover } from './CharacterPopover';
import { SentenceLabPanel } from './SentenceLabPanel';
import { FuriganaText } from './FuriganaText';
import { HankoSeal, ShojiCornerFrames, WagaraPattern } from './JapaneseMotifs';
import { getOutcomeBadgeStyle, getOutcomeLabel } from './ProficiencyAssessmentsTab';
import { ShortcutModal } from './ShortcutModal';

export interface StudyLaunchConfig {
  mode: 'learn_new' | 'daily_review' | 'free_practice';
  practiceFormat?: PracticeFormat;
  unitId?: string;
  level?: LevelId;
  favoritesOnly?: boolean;
  customSet?: SentenceItem[];
  /** Exact sentence target ID for targeted embedded review/study launches (§7) */
  targetSentenceId?: string;
  resumeSentenceIds?: string[];
  resumeIndex?: number;
  resumeCompletedCount?: number;
  resumeDraftInput?: string;
  resumeRevealed?: boolean;
  resumeSessionId?: string;
  resumeAttemptNumber?: number;
  resumeQuestionSeed?: string;
  resumePromptLanguage?: UiLanguage;
  resumeTranscriptRevealed?: boolean;
  resumeHintUsed?: boolean;
  resumeVariationRevealed?: boolean;
  /** Active assistance reasons restored from checkpoint (§7) */
  resumeAssistedReasons?: string[];
}

interface StudyViewProps {
  appState: PersistedAppState;
  launchConfig: StudyLaunchConfig;
  onGradeCard: (
    sentenceId: string,
    grade: ReviewGrade,
    isNewCard: boolean,
    eventId?: string,
    assistanceReasons?: string[]
  ) => void | boolean;
  onLogPracticeCard: () => void;
  onUndoLastGrade: () => void;
  canUndo: boolean;
  onToggleFavorite: (sentenceId: string) => void;
  onUpdateFuriganaMode: (mode: FuriganaMode) => void;
  onUpdateDailyTarget: (target: number) => void;
  onToggleSoundEffects?: (enabled: boolean) => void;
  onUpdateSettings?: (partial: Partial<LearnerSettings>) => void;
  onNavigateToCurriculum: () => void;
  onOpenUnitGrammar?: (unitId: string) => void;
  onOpenUnitStory?: (unitId: string) => void;
  onRecordMistake?: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
  onSaveCheckpoint?: (checkpoint: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (checkpointId: string) => void;
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  onReferenceAssistanceChange?: (reasons: string[]) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  appState,
  launchConfig,
  onGradeCard,
  onLogPracticeCard,
  onUndoLastGrade,
  canUndo,
  onToggleFavorite,
  onUpdateFuriganaMode,
  onUpdateDailyTarget,
  onToggleSoundEffects,
  onUpdateSettings,
  onNavigateToCurriculum,
  onOpenUnitGrammar,
  onOpenUnitStory,
  onRecordMistake,
  onSaveCheckpoint,
  onClearCheckpoint,
  onRecordPracticeActivity,
  onReferenceAssistanceChange,
}) => {
  const { lang, comparisonLang, packRevision } = useLocale();
  useLocalePack('sentences');
  useLocalePack('grammar');
  useLocalePack('practice');
  const bridgeName = getLanguageBridgeName(lang);

  const [studyMode, setStudyMode] = useState<'learn_new' | 'daily_review' | 'free_practice'>(
    launchConfig.mode
  );
  const [practiceFormat, setPracticeFormat] = useState<PracticeFormat>(
    launchConfig.practiceFormat || appState.settings.preferredPracticeFormat || 'flashcard'
  );
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(
    launchConfig.level || appState.settings.selectedLevel
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string | 'ALL'>(
    launchConfig.unitId || 'ALL'
  );
  const [sessionLimit, setSessionLimit] = useState<number>(appState.settings.dailyNewTarget);
  const [customLimitInput, setCustomLimitInput] = useState<string>(
    String(appState.settings.dailyNewTarget)
  );
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);

  // Free practice filter state
  const [practiceFilters, setPracticeFilters] = useState<FreePracticeFilters>({
    level: launchConfig.level || 'ALL',
    unitId: launchConfig.unitId || 'ALL',
    difficulty: 'ALL',
    topic: 'ALL',
    favoritesOnly: Boolean(launchConfig.favoritesOnly),
    studyStatus: 'ALL',
  });

  // Single unified Study Options & Deck Filter Popover
  const [showOptionsPopover, setShowOptionsPopover] = useState<boolean>(false);

  // Active session queue of sentence IDs & undo history stack
  const [sessionQueueIds, setSessionQueueIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [completedCount, setCompletedCount] = useState<number>(0);
  const sessionHistoryRef = useRef<StudyHistoryEntry[]>([]);
  const regradeSequence=useRef(0)
  const sessionIdRef = useRef<string>(createAttemptSeed('study-session'));
  const [attemptNumber, setAttemptNumber] = useState<number>(1);
  const gradedSlotRef = useRef<string | null>(null);
  const latestAppStateRef = useRef<PersistedAppState>(appState);
  latestAppStateRef.current = appState;

  // Card flip & furigana reveal state
  const [cardFace, setCardFace] = useState<'front' | 'back'>('front');
  const [hasRevealedOnce, setHasRevealedOnce] = useState<boolean>(false);
  const [demandFuriganaRevealed, setDemandFuriganaRevealed] = useState<boolean>(false);
  const [showBreakdownDrawer, setShowBreakdownDrawer] = useState<boolean>(
    appState.settings.autoExpandBreakdown
  );
  const [listeningScriptRevealed, setListeningScriptRevealed] = useState<boolean>(false);
  const [listeningAudioDone, setListeningAudioDone] = useState(false);
  const startedListeningAudio = useRef(false);
  const listeningInputReady = listeningAudioDone || listeningScriptRevealed;

  // Drill states (Particle Cloze, Scramble & Bunshō 3.0 Active Formats)
  const [selectedClozeOption, setSelectedClozeOption] = useState<string | null>(null);
  const [selectedScrambleTiles, setSelectedScrambleTiles] = useState<ScrambleTile[]>([]);
  const [scrambleMode, setScrambleMode] = useState<'flexible' | 'exact'>(
    appState.settings.preferredScrambleMode || 'flexible'
  );
  const [typedInput, setTypedInput] = useState<string>('');
  const [saveError,setSaveError]=useState(false);
  const [typedResult, setTypedResult] = useState<EvaluationResult | null>(null);
  const [dictationResult, setDictationResult] = useState<DictationEvaluationResult | null>(null);
  const [dictationStrictKanji, setDictationStrictKanji] = useState<boolean>(
    Boolean(appState.settings.preferredDictationStrictKanji)
  );
  const [activeHintUsed, setActiveHintUsed] = useState<boolean>(false);
  const [bidirDirection, setBidirDirection] = useState<'ui_to_jp' | 'jp_to_ui'>(
    appState.settings.preferredBidirDirection || 'ui_to_jp'
  );
  const [selectedMcqIndex, setSelectedMcqIndex] = useState<number | null>(null);
  const [activeFormatSeed, setActiveFormatSeed] = useState<string>(() => createAttemptSeed('study'));
  const [grammarClozeChoice, setGrammarClozeChoice] = useState<number | null>(null);
  const [variationDraft, setVariationDraft] = useState<string>('');
  const [variationRevealed, setVariationRevealed] = useState<boolean>(false);
  const [lockedPromptLang, setLockedPromptLang] = useState<UiLanguage | null>(null);
  const [showBridgeInLab, setShowBridgeInLab] = useState<boolean>(
    isLanguageBridgeEnabled(appState.settings)
  );
  const loggedMistakeKeyRef = useRef<string | null>(null);

  // Inspector & Shortcut Modals + per-question reference assistance state (§5)
  const [inspectorData, setInspectorData] = useState<CharacterInspectorResult | null>(null);
  const [activeAssistanceReasons, setActiveAssistanceReasons] = useState<string[]>(
    () => launchConfig.resumeAssistedReasons || []
  );
  const [showShortcutModal, setShowShortcutModal] = useState<boolean>(false);

  const recordCardAssistance = useCallback(
    (reason: string) => {
      setActiveAssistanceReasons((prev) => {
        if (prev.includes(reason)) return prev;
        const next = [...prev, reason];
        onReferenceAssistanceChange?.(next);
        return next;
      });
    },
    [onReferenceAssistanceChange]
  );

  // Pomodoro Focus Timer State (single state object for pure interval transitions)
  const [pomodoro, setPomodoro] = useState<{ phase: 'focus' | 'break'; secondsLeft: number }>({
    phase: 'focus',
    secondsLeft: 25 * 60,
  });
  const pomodoroSecondsLeft = pomodoro.secondsLeft;
  const [pomodoroRunning, setPomodoroRunning] = useState<boolean>(false);

  // Safe Touch swipe tracking (opt-in via settings.swipeGradingEnabled)
  const touchGestureRef = useRef<{
    startX: number;
    startY: number;
    startTime: number;
    maxTouches: number;
    startedInInteractiveOrScrollable: boolean;
  } | null>(null);
  const [swipeHint, setSwipeHint] = useState<string | null>(null);
  const swipeHintTimerRef = useRef<number | null>(null);

  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const todayStr = getLocalDateString();

  // Clear pending swipe hint timer on unmount
  useEffect(() => {
    return () => {
      if (swipeHintTimerRef.current !== null) {
        window.clearTimeout(swipeHintTimerRef.current);
        swipeHintTimerRef.current = null;
      }
    };
  }, []);

  // Pomodoro countdown effect
  useEffect(() => {
    if (!pomodoroRunning) return;
    const interval = window.setInterval(() => {
      setPomodoro((prev) => {
        if (prev.secondsLeft <= 1) {
          const nextPhase = prev.phase === 'focus' ? 'break' : 'focus';
          return {
            phase: nextPhase,
            secondsLeft: nextPhase === 'focus' ? 25 * 60 : 5 * 60,
          };
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [pomodoroRunning]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const resetCardInteractiveStates = useCallback(() => {
    cancelSpeech();
    setIsSpeaking(false);
    setAudioNotice(null);
    gradedSlotRef.current = null;
    setAttemptNumber(1);
    setCardFace('front');
    setHasRevealedOnce(false);
    setDemandFuriganaRevealed(false);
    setShowBreakdownDrawer(appState.settings.autoExpandBreakdown);
    setListeningScriptRevealed(false);
    setListeningAudioDone(false); startedListeningAudio.current = false;
    setSelectedClozeOption(null);
    setSelectedScrambleTiles([]);
    setTypedInput('');
    setTypedResult(null);
    setSaveError(false);
    setDictationResult(null);
    setActiveHintUsed(false);
    setActiveAssistanceReasons([]);
    onReferenceAssistanceChange?.([]);
    setSelectedMcqIndex(null);
    setGrammarClozeChoice(null);
    setVariationDraft('');
    setVariationRevealed(false);
    setLockedPromptLang(null);
    setActiveFormatSeed(createAttemptSeed('study'));
  }, [appState.settings.autoExpandBreakdown, onReferenceAssistanceChange]);

  // Build initial queue when mode or launchConfig changes
  const buildQueue = useCallback(
    (
      mode: 'learn_new' | 'daily_review' | 'free_practice',
      level: LevelId,
      unitId: string | 'ALL',
      limit: number,
      filters: FreePracticeFilters,
      customSet?: SentenceItem[]
    ) => {
      if (customSet && customSet.length > 0) {
        setSessionQueueIds(customSet.map((s) => s.id));
        setCurrentIndex(0);
        setCompletedCount(0);
        sessionHistoryRef.current = [];
        resetCardInteractiveStates();
        return;
      }

      const latest = latestAppStateRef.current;

      if (mode === 'learn_new') {
        const queue = getNewSentenceQueue(
          ALL_SENTENCES,
          latest.records,
          limit,
          level,
          unitId !== 'ALL' ? unitId : undefined,
          Boolean(latest.settings.anchorSentencesOnlyForSrs)
        );
        setSessionQueueIds(queue.map((s) => s.id));
      } else if (mode === 'daily_review') {
        const due = getDueReviewQueueWithMined(
          latest.records,
          latest.minedSentences,
          todayStr,
          latest.settings.dailyReviewCap
        );
        setSessionQueueIds(due.map((s) => s.id));
      } else {
        // Free practice
        const filtered = ALL_SENTENCES.filter((s) => {
          if (filters.level !== 'ALL' && s.level !== filters.level) return false;
          if (filters.unitId !== 'ALL' && s.unitId !== filters.unitId) return false;
          if (filters.difficulty !== 'ALL' && s.difficulty !== filters.difficulty) return false;
          if (filters.topic !== 'ALL' && s.topic !== filters.topic) return false;
          if (filters.favoritesOnly && !latest.favorites.includes(s.id)) return false;
          if (filters.studyStatus !== 'ALL') {
            const rec = latest.records[s.id];
            const state = classifyCardState(rec, todayStr);
            if (filters.studyStatus === 'UNSEEN' && state !== 'unseen') return false;
            if (filters.studyStatus === 'STUDIED' && state === 'unseen') return false;
            if (filters.studyStatus === 'DIFFICULT' && state !== 'difficult') return false;
            if (filters.studyStatus === 'LEECH' && !isLeechRecord(rec)) return false;
          }
          return true;
        });
        setSessionQueueIds(filtered.map((s) => s.id));
      }

      setCurrentIndex(0);
      setCompletedCount(0);
      sessionHistoryRef.current = [];
      resetCardInteractiveStates();
    },
    [todayStr, resetCardInteractiveStates]
  );

  const initializedLaunch=useRef<typeof launchConfig|null>(null)
  // Sync only on a new launch. React Activity reconnects effects on resume.
  useEffect(() => {
    if(initializedLaunch.current===launchConfig)return
    initializedLaunch.current=launchConfig
    sessionIdRef.current=launchConfig.resumeSessionId||createAttemptSeed('study-session');
    const nextMode = launchConfig.mode;
    const nextFormat =
      launchConfig.practiceFormat || appState.settings.preferredPracticeFormat || 'flashcard';
    const nextLevel = launchConfig.level || appState.settings.selectedLevel;
    const nextUnit = launchConfig.unitId || 'ALL';
    const nextFilters: FreePracticeFilters = {
      level: launchConfig.level || 'ALL',
      unitId: launchConfig.unitId || 'ALL',
      difficulty: 'ALL',
      topic: 'ALL',
      favoritesOnly: Boolean(launchConfig.favoritesOnly),
      studyStatus: 'ALL',
    };

    setStudyMode(nextMode);
    setPracticeFormat(nextFormat);
    setSelectedLevel(nextLevel);
    setSelectedUnitId(nextUnit);
    setPracticeFilters(nextFilters);

    if (launchConfig.resumeSentenceIds && launchConfig.resumeSentenceIds.length > 0) {
      setSessionQueueIds(launchConfig.resumeSentenceIds);
      setCurrentIndex(
        Math.min(launchConfig.resumeIndex || 0, Math.max(0, launchConfig.resumeSentenceIds.length - 1))
      );
      setCompletedCount(launchConfig.resumeCompletedCount || 0);
      sessionHistoryRef.current = [];
      resetCardInteractiveStates();
      if(launchConfig.resumeSessionId)sessionIdRef.current=launchConfig.resumeSessionId;
      setAttemptNumber(Math.max(1,launchConfig.resumeAttemptNumber??1)+(launchConfig.resumeAssistedReasons?.includes("model-shown")?1:0));
      if(launchConfig.resumeQuestionSeed)setActiveFormatSeed(launchConfig.resumeQuestionSeed);
      setLockedPromptLang(launchConfig.resumePromptLanguage??null);
      setListeningScriptRevealed(Boolean(launchConfig.resumeTranscriptRevealed||launchConfig.resumeAssistedReasons?.includes("transcript-revealed")));
      setActiveHintUsed(Boolean(launchConfig.resumeHintUsed));
      setVariationRevealed(Boolean(launchConfig.resumeVariationRevealed));
      if (launchConfig.resumeDraftInput) {
        if (nextFormat === 'sentence_variation') {
          setVariationDraft(launchConfig.resumeDraftInput);
        } else {
          setTypedInput(launchConfig.resumeDraftInput);
        }
      }
      if (launchConfig.resumeRevealed) {
        setHasRevealedOnce(true);
        setCardFace('back');
      }
      if (launchConfig.resumeAssistedReasons && launchConfig.resumeAssistedReasons.length > 0) {
        setActiveAssistanceReasons(launchConfig.resumeAssistedReasons);
        onReferenceAssistanceChange?.(launchConfig.resumeAssistedReasons);
      }
      return;
    }

    buildQueue(
      nextMode,
      nextLevel,
      nextUnit,
      sessionLimit,
      nextFilters,
      launchConfig.customSet
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [launchConfig]);

  // Persist local resumable session checkpoint starting from card 0 (Bunshō 3.1 continuity), clear when finished
  useEffect(() => {
    if (sessionQueueIds.length === 0) return;
    if (currentIndex >= sessionQueueIds.length) {
      onClearCheckpoint?.('active-study');
      return;
    }
    if (currentIndex >= 0 && onSaveCheckpoint) {
      const activeDraft = practiceFormat === 'sentence_variation' ? variationDraft : typedInput;
      onSaveCheckpoint({
        id: 'active-study',
        kind: 'study',
        updatedAt: new Date().toISOString(),
        titleEn: `${selectedLevel} ${practiceFormat.replace(/_/g, ' ')} (${currentIndex + 1}/${sessionQueueIds.length})`,
        titleKo: `${selectedLevel} 학습 세션 (${currentIndex + 1}/${sessionQueueIds.length})`,
        titleDe: `${selectedLevel} Lernsitzung (${currentIndex + 1}/${sessionQueueIds.length})`,
        level: selectedLevel,
        unitId: selectedUnitId !== 'ALL' ? selectedUnitId : undefined,
        studyMode,
        practiceFormat,
        sentenceIds: sessionQueueIds,
        currentIndex,
        completedCount,
        sessionId: sessionIdRef.current,
        attemptNumber,
        studyQuestionSeed:activeFormatSeed,
        studyPromptLanguage:lockedPromptLang??undefined,
        studyTranscriptRevealed:listeningScriptRevealed||undefined,
        studyHintUsed:activeHintUsed||undefined,
        studyVariationRevealed:variationRevealed||undefined,
        targetSentenceId: launchConfig.targetSentenceId,
        assistedReasons: activeAssistanceReasons.length > 0 ? activeAssistanceReasons : undefined,
        draftInput: activeDraft || undefined,
        revealed: hasRevealedOnce || undefined,
      });
    }
  }, [
    currentIndex,
    sessionQueueIds,
    selectedLevel,
    selectedUnitId,
    studyMode,
    practiceFormat,
    completedCount,
    attemptNumber,
    activeFormatSeed,
    lockedPromptLang,
    listeningScriptRevealed,
    activeHintUsed,
    variationRevealed,
    launchConfig.targetSentenceId,
    activeAssistanceReasons,
    typedInput,
    variationDraft,
    hasRevealedOnce,
    onSaveCheckpoint,
    onClearCheckpoint,
  ]);

  const minedStudyItemsMap = useMemo(() => {
    const map = new Map<string, SentenceItem>();
    for (const item of getMinedStudyItems(appState.minedSentences, false)) {
      map.set(item.id, item);
    }
    if (launchConfig.customSet) {
      for (const item of launchConfig.customSet) {
        if (!map.has(item.id)) map.set(item.id, item);
      }
    }
    return map;
  }, [appState.minedSentences, launchConfig.customSet]);

  const currentSentence: SentenceItem | undefined = useMemo(() => {
    const id = sessionQueueIds[currentIndex];
    if (!id) return undefined;
    return ALL_SENTENCES.find((s) => s.id === id) || minedStudyItemsMap.get(id);
  }, [sessionQueueIds, currentIndex, packRevision, minedStudyItemsMap]);

  const currentUnit = useMemo(() => {
    if (!currentSentence) return undefined;
    const raw = CURRICULUM_UNITS.find((u) => u.id === currentSentence.unitId);
    return raw ? localizeUnit(raw, lang) : undefined;
  }, [currentSentence, lang]);

  const currentGrammarNote = useMemo(() => {
    if (!currentSentence) return undefined;
    const raw =
      GRAMMAR_ACADEMY_LESSONS.find(g=>g.grammarTargetIds?.some(id=>currentSentence.grammarTargetIds?.includes(id))) ||
      (!currentSentence.grammarTargetIds?.length ? GRAMMAR_ACADEMY_LESSONS.find(g=>g.unitId===currentSentence.unitId) : undefined);
    return raw ? localizeGrammarLesson(raw, lang) : undefined;
  }, [currentSentence, lang, packRevision]);

  const currentLanguageBridge = useMemo(
    () => (currentSentence ? getSentenceLanguageBridge(currentSentence, lang) : null),
    [currentSentence, lang, packRevision]
  );

  const aid=useDisclosure(currentSentence?.id??'','sentence',currentSentence?appState.records[currentSentence.id]?.totalReviews??0:0,currentSentence?[currentSentence.japanese,getSentenceTranslation(currentSentence,lang)]:[])
  const currentRecord = currentSentence ? appState.records[currentSentence.id] : undefined;
  const productionReview = studyMode==='daily_review'&&(practiceFormat==='typed_recall'||practiceFormat==='dictation');
  const reviewAnswer = useMemo(()=>productionReview&&hasRevealedOnce&&currentSentence&&typedInput.trim()
    ? practiceFormat==='dictation' ? evaluateJapaneseDictation(typedInput,currentSentence,{uiLanguage:lang,strictKanji:dictationStrictKanji})
      : evaluateTypedRecall(typedInput,currentSentence,lang)
    : null,[productionReview,hasRevealedOnce,currentSentence,typedInput,practiceFormat,lang,dictationStrictKanji]);
  const failedProduction = productionReview&&hasRevealedOnce&&(!typedInput.trim()||reviewAnswer?.outcome==='incorrect'||(practiceFormat==='dictation'&&reviewAnswer?.outcome==='partial'));
  const unchangedReview = aid.seen||activeHintUsed||activeAssistanceReasons.length>0;
  const intervalPreviews = useMemo(
    () => getGradeIntervalPreview(currentRecord, todayStr, lang),
    [currentRecord, todayStr, lang]
  );

  const sentenceBreakdown = useMemo(
    () => (currentSentence ? analyzeSentenceBreakdown(currentSentence, lang) : null),
    [currentSentence, lang]
  );

  const clozeChallenge = useMemo(
    () => (currentSentence ? generateParticleCloze(currentSentence) : null),
    [currentSentence]
  );

  const scrambleChallenge = useMemo(
    () => (currentSentence ? generateScrambleTiles(currentSentence) : null),
    [currentSentence]
  );

  const isFavorite = currentSentence
    ? appState.favorites.includes(currentSentence.id)
    : false;

  const shouldShowFurigana =
    appState.settings.furiganaMode === 'always_on' ||
    (appState.settings.furiganaMode === 'reveal_on_demand' && demandFuriganaRevealed);

  const handlePlayAudio = useCallback(
    (speedOverride?: number) => {
      if (!currentSentence || (productionReview&&practiceFormat==='typed_recall'&&!hasRevealedOnce)) return;
      if (isSpeaking && speedOverride === undefined) {
        cancelSpeech();
        setIsSpeaking(false);
        return;
      }
      setAudioNotice(null);
      startedListeningAudio.current = false;
      speakJapaneseSentence(
        currentSentence.japanese,
        speedOverride ?? appState.settings.audioSpeed,
        () => {startedListeningAudio.current = true;setIsSpeaking(true);},
        () => {if(startedListeningAudio.current)setListeningAudioDone(true);setIsSpeaking(false);},
        (err) => {
          setIsSpeaking(false);
          setAudioNotice(err);
        },
        appState.settings.preferredVoiceURI
      );
    },
    [
      currentSentence,
      productionReview,practiceFormat,hasRevealedOnce,
      isSpeaking,
      appState.settings.audioSpeed,
      appState.settings.preferredVoiceURI,
    ]
  );

  // Stop any playing speech on unmount
  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, []);

  // Auto-play audio when a card front appears if setting is enabled OR in audio-first modes
  useEffect(() => {
    if (
      currentSentence &&
      cardFace === 'front' &&
      !hasRevealedOnce &&
      ((appState.settings.autoPlayAudio && !(productionReview&&practiceFormat==='typed_recall')) ||
        practiceFormat === 'listening_first' ||
        practiceFormat === 'dictation' ||
        practiceFormat === 'listening_comprehension')
    ) {
      speakJapaneseSentence(
        currentSentence.japanese,
        appState.settings.audioSpeed,
        () => {startedListeningAudio.current = true;setIsSpeaking(true);},
        () => {if(startedListeningAudio.current)setListeningAudioDone(true);setIsSpeaking(false);},
        (err) => {
          setIsSpeaking(false);
          setAudioNotice(err);
        },
        appState.settings.preferredVoiceURI
      );
    }
  }, [
    currentSentence,
    cardFace,
    hasRevealedOnce,
    appState.settings.autoPlayAudio,
    appState.settings.audioSpeed,
    appState.settings.preferredVoiceURI,
    practiceFormat,productionReview,
  ]);

  const handleRevealAnswer = useCallback(() => {
    if(productionReview&&practiceFormat==='dictation'&&!listeningInputReady&&typedInput.trim())return;
    playJapaneseChime('flip', appState.settings.soundEffectsEnabled);
    setCardFace('back');
    setHasRevealedOnce(true);
    setShowBreakdownDrawer(appState.settings.autoExpandBreakdown);
  }, [appState.settings.autoExpandBreakdown, appState.settings.soundEffectsEnabled,productionReview,practiceFormat,listeningInputReady,typedInput]);

  const handleGrade = useCallback(
    (grade: ReviewGrade) => {
      if (!currentSentence || !hasRevealedOnce) return;
      if(aid.check()||failedProduction)grade="again";
      const slotKey = `${sessionIdRef.current}:${currentIndex}:${currentSentence.id}`;
      if (gradedSlotRef.current === slotKey) return;
      gradedSlotRef.current = slotKey;

      const isNew = !appState.records[currentSentence.id];
      const isLastCard =
        grade !== 'again' && currentIndex + 1 >= sessionQueueIds.length;

      if (isLastCard) {
        playJapaneseChime('complete', appState.settings.soundEffectsEnabled);
      } else if (grade === 'again') {
        playJapaneseChime('again', appState.settings.soundEffectsEnabled);
      } else {
        playJapaneseChime('good', appState.settings.soundEffectsEnabled);
      }

      const eventId = buildStableAttemptId(
        'sr',
        regradeSequence.current ? sessionIdRef.current+'-redo-'+regradeSequence.current : sessionIdRef.current,
        `${currentIndex}-${currentSentence.id}`,
        attemptNumber
      );
      const effectiveAssistance = [
        ...activeAssistanceReasons,
        ...(aid.check()?['reference']:[]),
        ...(activeHintUsed && !activeAssistanceReasons.includes('hint-used') ? ['hint-used'] : []),
      ];
      const saved=onGradeCard(
        currentSentence.id,
        grade,
        isNew,
        eventId,
        effectiveAssistance.length > 0 ? effectiveAssistance : undefined
      );

      if(saved===false){gradedSlotRef.current=null;setSaveError(true);return;}
      setSaveError(false);
      aid.finish();
      sessionHistoryRef.current.push({
        queueIds: sessionQueueIds,
        index: currentIndex,
        completed: completedCount,
        isSrsGrade: effectiveAssistance.length===0,
      });

      if (grade === 'again') {
        setSessionQueueIds((prev) => [...prev, currentSentence.id]);
      } else {
        setCompletedCount((c) => c + 1);
      }

      setCurrentIndex((idx) => idx + 1);
      resetCardInteractiveStates();
    },
    [
      currentSentence,
      appState.records,
      appState.settings.soundEffectsEnabled,
      currentIndex,
      completedCount,
      sessionQueueIds,
      attemptNumber,
      activeAssistanceReasons,
      activeHintUsed,
      aid.seen, aid.check, onGradeCard,hasRevealedOnce,failedProduction,
      resetCardInteractiveStates,
    ]
  );

  const handlePracticeAdvance = useCallback(
    (requeue: boolean) => {
      if (!currentSentence) return;
      const slotKey = `${sessionIdRef.current}:${currentIndex}:${currentSentence.id}`;
      if (gradedSlotRef.current === slotKey) return;
      gradedSlotRef.current = slotKey;

      playJapaneseChime(
        requeue ? 'again' : 'good',
        appState.settings.soundEffectsEnabled
      );
      onLogPracticeCard();
      sessionHistoryRef.current.push({
        queueIds: sessionQueueIds,
        index: currentIndex,
        completed: completedCount,
        isSrsGrade: false,
      });
      if (requeue) {
        setSessionQueueIds((prev) => [...prev, currentSentence.id]);
      } else {
        setCompletedCount((c) => c + 1);
      }
      setCurrentIndex((idx) => idx + 1);
      resetCardInteractiveStates();
    },
    [
      currentSentence,
      appState.settings.soundEffectsEnabled,
      currentIndex,
      completedCount,
      sessionQueueIds,
      onLogPracticeCard,
      resetCardInteractiveStates,
    ]
  );

  const canUndoCurrentCard = sessionHistoryRef.current.length>0 && decideStudyUndoAction({
    currentIndex,
    studyMode,
    canUndoGlobalSrs: canUndo,
    lastEntry: sessionHistoryRef.current[sessionHistoryRef.current.length - 1],
  }).allowed;

  const handleUndo = useCallback(() => {
    const peek = sessionHistoryRef.current[sessionHistoryRef.current.length - 1];
    if(!peek)return;
    const decision = decideStudyUndoAction({
      currentIndex,
      studyMode,
      canUndoGlobalSrs: canUndo,
      lastEntry: peek,
    });
    if (!decision.allowed) return;
    if (decision.shouldUndoGlobalSrs) {
      regradeSequence.current++;
      onUndoLastGrade();
    }
    const lastSnap = sessionHistoryRef.current.pop();
    if (lastSnap) {
      setSessionQueueIds(lastSnap.queueIds);
      setCurrentIndex(lastSnap.index);
      setCompletedCount(lastSnap.completed);
    } else {
      setCurrentIndex((idx) => Math.max(0, idx - 1));
      setCompletedCount((c) => Math.max(0, c - 1));
    }
    resetCardInteractiveStates();
  }, [canUndo, currentIndex, studyMode, onUndoLastGrade, resetCardInteractiveStates]);

  const handleInspectSegment = useCallback(
    (seg: RubySegment) => {
      if (!currentSentence) return;
      const result = inspectTokenOrCharacter(seg.text, seg.reading, currentSentence.id);
      setInspectorData(result);
    },
    [currentSentence]
  );

  // Guarded Touch swipe handlers (strictly opt-in via settings.swipeGradingEnabled)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!appState.settings.swipeGradingEnabled) {
      touchGestureRef.current = null;
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    touchGestureRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
      maxTouches: e.touches.length,
      startedInInteractiveOrScrollable: isTargetInsideInteractiveOrScrollable(e.target),
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchGestureRef.current) return;
    if (e.touches.length > touchGestureRef.current.maxTouches) {
      touchGestureRef.current.maxTouches = e.touches.length;
    }
  };

  const handleTouchCancel = () => {
    touchGestureRef.current = null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchGestureRef.current;
    touchGestureRef.current = null;
    if (!start || !currentSentence) return;
    const endTouch = e.changedTouches[0];
    if (!endTouch) return;

    const decision = evaluateFlashcardSwipe({
      startX: start.startX,
      startY: start.startY,
      endX: endTouch.clientX,
      endY: endTouch.clientY,
      elapsedMs: Date.now() - start.startTime,
      touchCount: start.maxTouches,
      hasTextSelection: hasActiveBrowserSelection(),
      startedInInteractiveOrScrollable: start.startedInInteractiveOrScrollable,
      format: practiceFormat,
      revealed: hasRevealedOnce,
      isReviewable: true,
      swipeGradingEnabled: Boolean(appState.settings.swipeGradingEnabled),
    });

    if (decision.action !== 'grade') return;

    const showTransientSwipeHint = (msg: string) => {
      setSwipeHint(msg);
      if (swipeHintTimerRef.current !== null) {
        window.clearTimeout(swipeHintTimerRef.current);
      }
      swipeHintTimerRef.current = window.setTimeout(() => {
        swipeHintTimerRef.current = null;
        setSwipeHint(null);
      }, 1200);
    };

    if (decision.grade === 'good') {
      if (studyMode === 'free_practice') {
        handlePracticeAdvance(false);
      } else {
        handleGrade('good');
      }
      showTransientSwipeHint(t3(lang, 'Graded Good →', '좋음 평가 →', 'Als Gut bewertet →'));
    } else {
      if (studyMode === 'free_practice') {
        handlePracticeAdvance(true);
      } else {
        handleGrade('again');
      }
      showTransientSwipeHint(t3(lang, '← Graded Again', '← 다시 평가', '← Als Nochmal bewertet'));
    }
  };

  // Safe Keyboard shortcuts for study workflow (IME/modifier/repeat/overlay/interactive guarded; Space/Enter reveal-only)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showOptionsPopover) {
          e.preventDefault();
          setShowOptionsPopover(false);
        }
        return;
      }

      const hasOpenOverlay =
        showShortcutModal ||
        Boolean(inspectorData) ||
        showOptionsPopover ||
        Boolean(
          document.querySelector(
            '[role="dialog"][aria-modal="true"], [data-testid="quick-controls-popover"]'
          )
        );

      if (shouldIgnoreGlobalShortcut({ event: e, hasOpenOverlay })) {
        return;
      }

      if (!currentSentence && e.key !== '?') return;

      const action = resolveFlashcardShortcutAction({
        key: e.key,
        format: practiceFormat,
        revealed: hasRevealedOnce,
        isReviewable: Boolean(currentSentence),
        canUndo: canUndoCurrentCard,
      });

      if (action.type === 'none') return;
      e.preventDefault();

      switch (action.type) {
        case 'open_help':
          setShowShortcutModal((v) => !v);
          break;
        case 'reveal':
          handleRevealAnswer();
          break;
        case 'grade':
          if (studyMode === 'free_practice') {
            handlePracticeAdvance(action.grade === 'again');
          } else {
            handleGrade(action.grade);
          }
          break;
        case 'play_normal':
          handlePlayAudio();
          break;
        case 'play_slow':
          handlePlayAudio(Math.min(0.75, appState.settings.audioSpeed));
          break;
        case 'toggle_breakdown':
          setShowBreakdownDrawer((v) => !v);
          break;
        case 'toggle_furigana':
          if (appState.settings.furiganaMode === 'reveal_on_demand') {
            setDemandFuriganaRevealed((v) => !v);
          }
          break;
        case 'toggle_favorite':
          if (currentSentence) onToggleFavorite(currentSentence.id);
          break;
        case 'undo':
          handleUndo();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentSentence,
    practiceFormat,
    hasRevealedOnce,
    studyMode,
    showShortcutModal,
    inspectorData,
    showOptionsPopover,
    appState.settings.furiganaMode,
    appState.settings.audioSpeed,
    canUndoCurrentCard,
    handleRevealAnswer,
    handleGrade,
    handlePracticeAdvance,
    handlePlayAudio,
    onToggleFavorite,
    handleUndo,
  ]);

  const switchStudyMode = (newMode: 'learn_new' | 'daily_review' | 'free_practice') => {
    setStudyMode(newMode);
    buildQueue(newMode, selectedLevel, selectedUnitId, sessionLimit, practiceFilters);
  };

  const applyPresetLimit = (preset: number) => {
    setSessionLimit(preset);
    setCustomLimitInput(String(preset));
    setShowCustomInput(false);
    onUpdateDailyTarget(preset);
    buildQueue(studyMode, selectedLevel, selectedUnitId, preset, practiceFilters);
  };

  const applyCustomLimit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.max(1, Math.min(100, parseInt(customLimitInput, 10) || 10));
    setSessionLimit(num);
    setShowCustomInput(false);
    onUpdateDailyTarget(num);
    buildQueue(studyMode, selectedLevel, selectedUnitId, num, practiceFilters);
  };

  const totalCardsInQueue = sessionQueueIds.length;
  const remainingCards = Math.max(0, totalCardsInQueue - currentIndex);
  const dueReviewsGlobalCount = useMemo(
    () => getDueReviewQueueWithMined(appState.records, appState.minedSentences, todayStr).length,
    [appState.records, appState.minedSentences, todayStr]
  );

  // Scramble validation helpers (Supports both Flexible & Exact modes per Bunshō 3.0 §44)
  const scrambleEvaluation = useMemo(
    () =>
      currentSentence && scrambleChallenge
        ? evaluateScrambleOrder(selectedScrambleTiles, currentSentence, scrambleMode)
        : null,
    [currentSentence, scrambleChallenge, selectedScrambleTiles, scrambleMode]
  );
  const isScrambleComplete = Boolean(
    scrambleChallenge && selectedScrambleTiles.length === scrambleChallenge.correctTiles.length
  );
  const isScrambleCorrect = Boolean(isScrambleComplete && scrambleEvaluation?.outcome === 'correct');

  // Active format derived items (MCQ, Contextual Grammar Cloze, Transformation, Variation)
  const meaningMcq = useMemo(
    () =>
      currentSentence
        ? buildSentenceMeaningMcq(currentSentence, ALL_SENTENCES, activeFormatSeed, lang)
        : null,
    [currentSentence, activeFormatSeed, lang, packRevision]
  );

  const activeGrammarClozeItem = useMemo(() => {
    const scoped = CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter((i) => i.level === selectedLevel);
    const pool = scoped.length > 0 ? scoped : CONTEXTUAL_GRAMMAR_CLOZE_BANK;
    return pool[currentIndex % pool.length];
  }, [selectedLevel, currentIndex]);

  const activeTransformItem = useMemo(() => {
    const scoped = ALL_SENTENCE_TRANSFORMATIONS.filter((i) => i.level === selectedLevel);
    const pool =
      scoped.length > 0
        ? scoped
        : [...ALL_SENTENCE_TRANSFORMATIONS, ...buildDeterministicConjugationTransformations(selectedLevel)];
    return pool[currentIndex % Math.max(1, pool.length)];
  }, [selectedLevel, currentIndex]);

  const activeVariationItem = useMemo(() => {
    const scoped = SENTENCE_VARIATION_BANK.filter((i) => i.level === selectedLevel);
    const pool = scoped.length > 0 ? scoped : SENTENCE_VARIATION_BANK;
    return pool[currentIndex % pool.length];
  }, [selectedLevel, currentIndex]);

  return (
    <div className="r89-sentence-session max-w-4xl mx-auto px-4 sm:px-6 py-5 md:py-8 pb-24 md:pb-12">
      {/* SINGLE-ROW UNIFIED STUDY CONTROL BAR */}
      <div className="r89-study-tools relative bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Mode Selector */}
        {!new URLSearchParams(location.search).has('round')&&<div
          role="group"
          aria-label={t3(lang, 'Study mode selector', '학습 모드 선택', 'Lernmodus auswählen')}
          className="r89-study-mode inline-flex items-center p-1 bg-stone-100 dark:bg-slate-800/90 rounded-xl"
        >
          <button
            type="button"
            aria-pressed={studyMode === 'learn_new'}
            onClick={() => switchStudyMode('learn_new')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studyMode === 'learn_new'
                ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {t3(lang, 'Learn New', '새 문장 학습', 'Neu lernen')}
          </button>
          <button
            type="button"
            aria-pressed={studyMode === 'daily_review'}
            onClick={() => switchStudyMode('daily_review')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studyMode === 'daily_review'
                ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {t3(lang, `Review (${dueReviewsGlobalCount})`, `복습 (${dueReviewsGlobalCount})`, `Wiederholen (${dueReviewsGlobalCount})`)}
          </button>
          <button
            type="button"
            aria-pressed={studyMode === 'free_practice'}
            onClick={() => switchStudyMode('free_practice')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              studyMode === 'free_practice'
                ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {t3(lang, 'Free Practice', '자유 연습', 'Freies Üben')}
          </button>
        </div>}

        {/* Center: Single Cohesive Practice Format Selector (no duplicate tab+dropdown clutter) */}
        <div className="flex items-center gap-2 max-w-full">
          {aid.seen && <AssistanceNotice/>}
          <label
            htmlFor="study-format-select"
            className="text-xs font-semibold text-stone-500 dark:text-slate-400 whitespace-nowrap"
          >
            {t3(lang, 'Format:', '연습 형식:', 'Format:')}
          </label>
          <select
            id="study-format-select"
            aria-label={t3(lang, 'Select active practice format', '능동 연습 형식 선택', 'Übungsformat auswählen')}
            data-testid="study-format-select"
            value={practiceFormat}
            onChange={(e) => {
              const nextFmt = e.target.value as PracticeFormat;
              setPracticeFormat(nextFmt);
              onUpdateSettings?.({ preferredPracticeFormat: nextFmt });
              resetCardInteractiveStates();
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-xs font-semibold text-stone-800 dark:text-slate-200 cursor-pointer"
          >
            <optgroup label={t3(lang, 'Recognition & Audio', '기본 회상 · 청해', 'Erkennen & Hören')}>
              <option value="flashcard">{t3(lang, 'Flashcard', '플래시카드 (기본)', 'Karteikarte')}</option>
              <option value="listening_first">{t3(lang, 'Listening-First Reveal', '듣기 우선 (Listening First)', 'Hör-zuerst-Aufdecken')}</option>
              <option value="listening_comprehension">{t3(lang, 'Listening Comprehension', '청해 의미 선택 (Listening MCQ)', 'Hörverständnis (Auswahl)')}</option>
            </optgroup>
            <optgroup label={t3(lang, 'Active Japanese Production', '일본어 직접 산출', 'Aktive Produktion')}>
              <option value="typed_recall">{t3(lang, 'Typed Japanese Recall', '직접 입력 회상 (Typed Recall)', 'Aktives Schreiben')}</option>
              <option value="dictation">{t3(lang, 'Audio Dictation', '음성 받아쓰기 (Dictation)', 'Hördiktat')}</option>
              <option value="bidirectional_translation">{t3(lang, 'Bidirectional Translation', '양방향 번역 (Bidirectional)', 'Zwei-Wege-Übersetzung')}</option>
              <option value="sentence_transformation">{t3(lang, 'Sentence Transformation', '문장 변환·활용 (Transformation)', 'Satzumformung')}</option>
              <option value="sentence_variation">{t3(lang, 'Sentence Variation', '문장 변주 작문 (Variation)', 'Satzvariation')}</option>
            </optgroup>
            <optgroup label={t3(lang, 'Structure & Grammar Drills', '구조 · 문법 훈련', 'Struktur & Grammatik')}>
              <option value="particle_cloze">{t3(lang, 'Particle Cloze', '조사 빈칸 (Particle Cloze)', 'Partikel-Lückentext')}</option>
              <option value="grammar_cloze">{t3(lang, 'Contextual Grammar Cloze', '문맥 문법 빈칸 (Grammar Cloze)', 'Grammatik-Lückentext')}</option>
              <option value="sentence_scramble">{t3(lang, 'Sentence Scramble (Flexible/Exact)', '어순 배열 (유연/정확)', 'Satzbau-Puzzle (Flexibel/Exakt)')}</option>
            </optgroup>
          </select>
        </div>

        {/* Right: Active Timer Indicator & Study Options Popover Trigger */}
        <div className="flex items-center gap-2">
          {pomodoroRunning && (
            <button
              type="button"
              onClick={() => setPomodoroRunning(false)}
              title={t3(lang, 'Click to pause Pomodoro timer', '클릭하여 집중 타이머 일시정지', 'Klicken, um den Timer zu pausieren')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-xl text-xs font-mono-tabular font-semibold cursor-pointer"
            >
              <Timer className="w-3.5 h-3.5" />
              <span>{formatTimer(pomodoroSecondsLeft)}</span>
            </button>
          )}

          <button
            type="button"
            aria-label={t3(lang, 'Study Options and Deck Filters', '학습 옵션 및 덱 필터', 'Lernoptionen und Deck-Filter')}
            aria-expanded={showOptionsPopover}
            onClick={() => setShowOptionsPopover((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
              showOptionsPopover
                ? 'bg-stone-900 dark:bg-rose-600 text-white border-stone-900 dark:border-rose-600'
                : 'bg-stone-50 dark:bg-slate-900 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-800 hover:border-stone-400'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t3(lang, 'Study Options', '학습 옵션', 'Lernoptionen')}</span>
          </button>
        </div>

        {/* COLLAPSIBLE STUDY OPTIONS & DECK FILTER POPOVER */}
        {showOptionsPopover && (
          <div
            data-testid="study-options-popover"
            className="w-full mt-2 pt-3 border-t border-stone-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-4 text-xs"
          >
            {/* Column 1: Furigana & Pomodoro Ergonomics */}
            <div className="md:col-span-5 space-y-3">
              <div>
                <div className="font-semibold text-stone-800 dark:text-slate-200 mb-1.5">
                  {t3(lang, 'Furigana Reading Aid', '후리가나 읽기 보조', 'Furigana-Lesehilfe')}
                </div>
                <div className="inline-flex items-center p-0.5 bg-stone-100 dark:bg-slate-800 rounded-lg">
                  {(
                    [
                      { id: 'always_on', label: t3(lang, 'Always On', '항상 표시', 'Immer an') },
                      { id: 'reveal_on_demand', label: t3(lang, 'On Demand', '요청 시 표시', 'Auf Abruf') },
                      { id: 'always_off', label: t3(lang, 'Always Off', '항상 숨김', 'Immer aus') },
                    ] as Array<{ id: FuriganaMode; label: string }>
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onUpdateFuriganaMode(m.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        appState.settings.furiganaMode === m.id
                          ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                          : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 dark:bg-slate-800 rounded-lg font-mono-tabular">
                  <Timer className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                  <span className="font-semibold text-stone-800 dark:text-slate-200">
                    {formatTimer(pomodoroSecondsLeft)}
                  </span>
                  <button
                    type="button"
                    aria-label={
                      pomodoroRunning
                        ? t3(lang, 'Pause study timer', '학습 타이머 일시정지', 'Lerntimer pausieren')
                        : t3(lang, 'Start study timer', '학습 타이머 시작', 'Lerntimer starten')
                    }
                    onClick={() => setPomodoroRunning((r) => !r)}
                    className="p-1 text-stone-700 dark:text-slate-200 hover:text-rose-600 cursor-pointer"
                  >
                    {pomodoroRunning ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label={t3(lang, 'Reset study timer', '학습 타이머 초기화', 'Lerntimer zurücksetzen')}
                    onClick={() => {
                      setPomodoroRunning(false);
                      setPomodoro({ phase: 'focus', secondsLeft: 25 * 60 });
                    }}
                    className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowShortcutModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-700 dark:text-slate-200 rounded-lg font-medium cursor-pointer"
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>{t3(lang, 'Shortcuts (?)', '단축키 (?)', 'Tastenkürzel (?)')}</span>
                </button>

                {onToggleSoundEffects && (
                  <button
                    type="button"
                    onClick={() =>
                      onToggleSoundEffects(!appState.settings.soundEffectsEnabled)
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                      appState.settings.soundEffectsEnabled
                        ? 'bg-rose-50 dark:bg-rose-950/60 text-[#C83E2B] dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                        : 'bg-stone-100 dark:bg-slate-800 text-stone-500 dark:text-slate-400'
                    }`}
                  >
                    {appState.settings.soundEffectsEnabled ? (
                      <Volume2 className="w-3.5 h-3.5" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {t3(
                        lang,
                        `風鈴 Chimes: ${appState.settings.soundEffectsEnabled ? 'On' : 'Off'}`,
                        `風鈴 효과음: ${appState.settings.soundEffectsEnabled ? '켜짐' : '꺼짐'}`,
                        `風鈴 Klang: ${appState.settings.soundEffectsEnabled ? 'An' : 'Aus'}`
                      )}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Column 2: Mode-Specific Deck Scope & Session Size */}
            <div className="md:col-span-7 space-y-3 border-t md:border-t-0 md:border-l border-stone-200 dark:border-slate-800 pt-3 md:pt-0 md:pl-4">
              {studyMode === 'learn_new' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                      <span>{t3(lang, 'Level', '레벨', 'Stufe')}</span>
                      <select
                        value={selectedLevel}
                        onChange={(e) => {
                          const lvl = e.target.value as LevelId;
                          setSelectedLevel(lvl);
                          setSelectedUnitId('ALL');
                          buildQueue('learn_new', lvl, 'ALL', sessionLimit, practiceFilters);
                        }}
                        className="bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-slate-100 font-semibold rounded-lg px-2.5 py-1.5 border border-stone-200 dark:border-slate-700"
                      >
                        {ALL_LEVELS.map((lvl) => {
                          const rawMeta = COURSE_CATALOG.find((c) => c.level === lvl);
                          const meta = rawMeta ? localizeCourse(rawMeta, lang) : undefined;
                          return (
                            <option key={lvl} value={lvl}>
                              {lvl} — {meta ? meta.title : lvl}
                            </option>
                          );
                        })}
                      </select>
                    </label>

                    <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                      <span>{t3(lang, 'Curriculum Unit', '커리큘럼 단원', 'Lektion')}</span>
                      <select
                        value={selectedUnitId}
                        onChange={(e) => {
                          const uId = e.target.value;
                          setSelectedUnitId(uId);
                          buildQueue('learn_new', selectedLevel, uId, sessionLimit, practiceFilters);
                        }}
                        className="bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-slate-100 font-semibold rounded-lg px-2.5 py-1.5 border border-stone-200 dark:border-slate-700"
                      >
                        <option value="ALL">
                          {t3(
                            lang,
                            `Next Unseen in ${selectedLevel}`,
                            `${selectedLevel} 다음 미학습 문장`,
                            `Nächste neue Sätze in ${selectedLevel}`
                          )}
                        </option>
                        {CURRICULUM_UNITS.filter((u) => u.level === selectedLevel).map((rawU) => {
                          const u = localizeUnit(rawU, lang);
                          return (
                            <option key={u.id} value={u.id}>
                              {t3(lang, `Unit ${u.unitNumber}: ${u.title}`, `단원 ${u.unitNumber}: ${u.title}`, `Lektion ${u.unitNumber}: ${u.title}`)}
                            </option>
                          );
                        })}
                      </select>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-stone-500 dark:text-slate-400 mr-1">
                      {t3(lang, 'Session size:', '세션 분량:', 'Sitzungsgröße:')}
                    </span>
                    {[5, 10, 20].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => applyPresetLimit(num)}
                        className={`px-2.5 py-1 font-mono-tabular font-semibold rounded-md transition-colors cursor-pointer ${
                          sessionLimit === num && !showCustomInput
                            ? 'bg-[#C83E2B] text-white'
                            : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-200'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setShowCustomInput((v) => !v)}
                      className={`px-2.5 py-1 font-medium rounded-md transition-colors cursor-pointer ${
                        showCustomInput || ![5, 10, 20].includes(sessionLimit)
                          ? 'bg-[#C83E2B] text-white'
                          : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                      }`}
                    >
                      {t3(lang, 'Custom', '직접 입력', 'Benutzerdef.')}
                    </button>
                    {showCustomInput && (
                      <form onSubmit={applyCustomLimit} className="inline-flex items-center gap-1">
                        <input
                          type="number"
                          min={1}
                          max={100}
                          aria-label={t3(lang, 'Custom session sentence count', '사용자 지정 문장 수', 'Eigene Satzanzahl')}
                          value={customLimitInput}
                          onChange={(e) => setCustomLimitInput(e.target.value)}
                          className="w-14 px-2 py-1 font-mono-tabular bg-stone-50 dark:bg-slate-800 border border-stone-300 dark:border-slate-700 rounded-md text-stone-900 dark:text-white"
                        />
                        <button
                          type="submit"
                          className="px-2.5 py-1 font-semibold bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-md cursor-pointer"
                        >
                          {t3(lang, 'Apply', '적용', 'Übernehmen')}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}

              {studyMode === 'free_practice' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                    <span>{t3(lang, 'Level', '레벨', 'Stufe')}</span>
                    <select
                      value={practiceFilters.level}
                      onChange={(e) => {
                        const updated: FreePracticeFilters = {
                          ...practiceFilters,
                          level: e.target.value as LevelId | 'ALL',
                          unitId: 'ALL',
                        };
                        setPracticeFilters(updated);
                        buildQueue('free_practice', selectedLevel, 'ALL', sessionLimit, updated);
                      }}
                      className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2 py-1.5 text-stone-900 dark:text-white"
                    >
                      <option value="ALL">
                        {t3(lang, 'All Levels (A1.1–C1.2)', '전체 레벨 (A1.1–C1.2)', 'Alle Stufen (A1.1–C1.2)')}
                      </option>
                      {ALL_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {t3(lang, `${lvl} Only`, `${lvl}만 보기`, `Nur ${lvl}`)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                    <span>{t3(lang, 'Unit', '단원', 'Lektion')}</span>
                    <select
                      value={practiceFilters.unitId}
                      onChange={(e) => {
                        const updated: FreePracticeFilters = {
                          ...practiceFilters,
                          unitId: e.target.value,
                        };
                        setPracticeFilters(updated);
                        buildQueue('free_practice', selectedLevel, 'ALL', sessionLimit, updated);
                      }}
                      className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2 py-1.5 text-stone-900 dark:text-white"
                    >
                      <option value="ALL">{t3(lang, 'All Units', '전체 단원', 'Alle Lektionen')}</option>
                      {CURRICULUM_UNITS.filter(
                        (u) => practiceFilters.level === 'ALL' || u.level === practiceFilters.level
                      ).map((rawU) => {
                        const u = localizeUnit(rawU, lang);
                        return (
                          <option key={u.id} value={u.id}>
                            {t3(lang, `Unit ${u.unitNumber}: ${u.title}`, `단원 ${u.unitNumber}: ${u.title}`, `Lektion ${u.unitNumber}: ${u.title}`)}
                          </option>
                        );
                      })}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                    <span>{t3(lang, 'Status', '학습 상태', 'Status')}</span>
                    <select
                      value={practiceFilters.studyStatus}
                      onChange={(e) => {
                        const updated: FreePracticeFilters = {
                          ...practiceFilters,
                          studyStatus: e.target.value as FreePracticeFilters['studyStatus'],
                        };
                        setPracticeFilters(updated);
                        buildQueue('free_practice', selectedLevel, 'ALL', sessionLimit, updated);
                      }}
                      className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2 py-1.5 text-stone-900 dark:text-white"
                    >
                      <option value="ALL">{t3(lang, 'All Cards', '전체 카드', 'Alle Karten')}</option>
                      <option value="STUDIED">{t3(lang, 'Studied Only', '학습 완료만', 'Nur gelernt')}</option>
                      <option value="UNSEEN">{t3(lang, 'Unseen Only', '미학습만', 'Nur ungesehen')}</option>
                      <option value="DIFFICULT">{t3(lang, 'Difficult Only', '어려운 카드만', 'Nur schwierig')}</option>
                      <option value="LEECH">{t3(lang, 'Leech Cards', '취약(Leech) 카드', 'Problemkarten')}</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                    <span>{t3(lang, 'Topic', '주제', 'Thema')}</span>
                    <select
                      value={practiceFilters.topic}
                      onChange={(e) => {
                        const updated: FreePracticeFilters = {
                          ...practiceFilters,
                          topic: e.target.value,
                        };
                        setPracticeFilters(updated);
                        buildQueue('free_practice', selectedLevel, 'ALL', sessionLimit, updated);
                      }}
                      className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2 py-1.5 text-stone-900 dark:text-white"
                    >
                      <option value="ALL">{t3(lang, 'All Topics', '전체 주제', 'Alle Themen')}</option>
                      {ALL_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {localizeTopic(t, lang)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1 font-medium text-stone-600 dark:text-slate-400">
                    <span>{t3(lang, 'Difficulty', '난이도', 'Schwierigkeit')}</span>
                    <select
                      value={practiceFilters.difficulty}
                      onChange={(e) => {
                        const updated: FreePracticeFilters = {
                          ...practiceFilters,
                          difficulty: e.target.value as DifficultyTier | 'ALL',
                        };
                        setPracticeFilters(updated);
                        buildQueue('free_practice', selectedLevel, 'ALL', sessionLimit, updated);
                      }}
                      className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2 py-1.5 text-stone-900 dark:text-white"
                    >
                      <option value="ALL">{t3(lang, 'All Tiers', '전체 단계', 'Alle Stufen')}</option>
                      <option value="foundational">{localizeDifficulty('foundational', lang)}</option>
                      <option value="developing">{localizeDifficulty('developing', lang)}</option>
                      <option value="confident">{localizeDifficulty('confident', lang)}</option>
                    </select>
                  </label>

                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 font-semibold text-stone-700 dark:text-slate-200 py-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={practiceFilters.favoritesOnly}
                        onChange={(e) => {
                          const updated: FreePracticeFilters = {
                            ...practiceFilters,
                            favoritesOnly: e.target.checked,
                          };
                          setPracticeFilters(updated);
                          buildQueue('free_practice', selectedLevel, 'ALL', sessionLimit, updated);
                        }}
                        className="rounded border-stone-300 text-[#C83E2B] focus:ring-rose-500"
                      />
                      <span>
                        {t3(
                          lang,
                          `Favorites (${appState.favorites.length})`,
                          `즐겨찾기 (${appState.favorites.length})`,
                          `Favoriten (${appState.favorites.length})`
                        )}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {studyMode === 'daily_review' && (
                <div className="flex items-center justify-between text-stone-500 dark:text-slate-400 py-2">
                  <span>
                    {t3(
                      lang,
                      `Reviewing scheduled SRS queue (${dueReviewsGlobalCount} due today · Daily cap: ${appState.settings.dailyReviewCap})`,
                      `예정된 SRS 복습 대기열 진행 중 (오늘 예정 ${dueReviewsGlobalCount}개 · 일일 상한 ${appState.settings.dailyReviewCap}개)`,
                      `Geplante SRS-Wiederholung (${dueReviewsGlobalCount} heute fällig · Tageslimit: ${appState.settings.dailyReviewCap})`
                    )}
                  </span>
                  <button
                    type="button"
                    aria-label={t3(lang, 'Close options', '옵션 닫기', 'Optionen schließen')}
                    onClick={() => setShowOptionsPopover(false)}
                    className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 3-STEP UNIT CONTEXT STEPPER & SESSION PROGRESS STRIP */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2 font-mono-tabular">
          {currentSentence ? (
            <>
              <span className="font-semibold text-stone-900 dark:text-slate-100">
                {t3(
                  lang,
                  `Card ${currentIndex + 1} / ${totalCardsInQueue}`,
                  `카드 ${currentIndex + 1} / ${totalCardsInQueue}`,
                  `Karte ${currentIndex + 1} / ${totalCardsInQueue}`
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t3(lang, `${remainingCards} left`, `${remainingCards}개 남음`, `noch ${remainingCards}`)}
              </span>
              {currentUnit && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans font-medium text-stone-700 dark:text-slate-300">
                    {t3(
                      lang,
                      `Unit ${currentUnit.unitNumber}: ${currentUnit.title} (${currentUnit.japaneseSubtitle})`,
                      `단원 ${currentUnit.unitNumber}: ${currentUnit.title} (${currentUnit.japaneseSubtitle})`,
                      `Lektion ${currentUnit.unitNumber}: ${currentUnit.title} (${currentUnit.japaneseSubtitle})`
                    )}
                  </span>
                </>
              )}
            </>
          ) : (
            <span>{t3(lang, 'Session Complete', '세션 완료', 'Sitzung abgeschlossen')}</span>
          )}
        </div>

        {/* 3-Step Unit Flow Quick Jump Links + Undo */}
        <div className="flex flex-wrap items-center gap-3">
          {swipeHint && (
            <span className="text-xs font-medium text-[#C83E2B] dark:text-rose-400">
              {swipeHint}
            </span>
          )}

          {currentUnit && onOpenUnitGrammar && (
            <button
              type="button"
              onClick={() => onOpenUnitGrammar(currentUnit.id)}
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#C83E2B] dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{t3(lang, 'Step 1: Grammar Note', '1단계: 문법 노트', 'Schritt 1: Grammatik')}</span>
            </button>
          )}

          {currentUnit && onOpenUnitStory && (
            <button
              type="button"
              onClick={() => onOpenUnitStory(currentUnit.id)}
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#C83E2B] dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t3(lang, 'Step 3: Unit Story', '3단계: 단원 읽기', 'Schritt 3: Lesetext')}</span>
            </button>
          )}

          {canUndoCurrentCard && (
            <button
              type="button"
              onClick={handleUndo}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-slate-300 bg-[#EFE9DC] dark:bg-slate-800 rounded-md hover:bg-[#E5DEC9] dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>{t3(lang, 'Undo', '실행 취소', 'Rückgängig')}</span>
            </button>
          )}
        </div>
      </div>

      <LessonMeter index={currentIndex} total={currentSentence ? totalCardsInQueue : 0} />
      {/* Main Flashcard Stage or Completed / Empty State */}
      {currentSentence ? (
        <div className="mt-4">
          {/* THE KYOTO WASHI FLASHCARD */}
          <div
            data-testid="flashcard-surface"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchCancel={handleTouchCancel}
            onTouchEnd={handleTouchEnd}
            className="relative overflow-hidden min-h-[340px] sm:min-h-[380px] bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col justify-between transition-opacity duration-150"
          >
            <WagaraPattern
              pattern="asanoha"
              opacity={0.032}
              className="text-stone-900 dark:text-slate-200"
            />
            <ShojiCornerFrames />

            {/* Card Top Utility Row */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="text-xs text-stone-500 dark:text-slate-400 font-mono-tabular flex items-center gap-2">
                <HankoSeal
                  text={cardFace === 'front' ? '表' : '解'}
                  size="xs"
                  shape="square"
                  variant="vermilion"
                  animated={cardFace === 'back'}
                />
                <span className="font-jp-serif font-semibold text-stone-700 dark:text-slate-300">
                  {cardFace === 'front'
                    ? t3(lang, '日本語 · Front', '日本語・앞면', '日本語 · Vorderseite')
                    : t3(lang, 'Translation · Structure', '해석・문장 구조', 'Übersetzung · Struktur')}
                </span>
                {isLeechRecord(currentRecord) && (
                  <>
                    <span>·</span>
                    <span className="text-amber-700 dark:text-amber-400 font-semibold">
                      {t3(
                        lang,
                        `Leech Focus (${currentRecord?.lapses} lapses)`,
                        `취약 집중 (${currentRecord?.lapses}회 오답)`,
                        `Problemkarte (${currentRecord?.lapses} Fehler)`
                      )}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                {cardFace === 'front' &&
                  appState.settings.furiganaMode === 'reveal_on_demand' && (
                    <button
                      type="button"
                      onClick={() => setDemandFuriganaRevealed((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-slate-200 bg-[#EFE9DC] dark:bg-stone-800 rounded-lg hover:bg-[#E5DEC9] dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {demandFuriganaRevealed
                          ? t3(lang, 'Hide Furigana', '후리가나 숨기기', 'Furigana ausblenden')
                          : t3(lang, 'Reveal Furigana', '후리가나 보기', 'Furigana zeigen')}
                      </span>
                    </button>
                  )}

                {hasRevealedOnce && !productionReview && (
                  <button
                    type="button"
                    onClick={() => {
                      playJapaneseChime('flip', appState.settings.soundEffectsEnabled);
                      setCardFace((f) => (f === 'front' ? 'back' : 'front'));
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-slate-200 bg-[#EFE9DC] dark:bg-stone-800 rounded-lg hover:bg-[#E5DEC9] dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {cardFace === 'back'
                        ? t3(lang, 'Show Japanese', '일본어 보기', 'Japanisch zeigen')
                        : t3(lang, 'Show Translation', '해석 보기', 'Übersetzung zeigen')}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={productionReview&&practiceFormat==='typed_recall'&&!hasRevealedOnce}
                  onClick={() => handlePlayAudio()}
                  aria-label={
                    isSpeaking
                      ? t3(lang, 'Stop Japanese sentence audio', '음성 재생 중지', 'Japanisches Audio stoppen')
                      : t3(lang, 'Play Japanese sentence audio', '일본어 문장 음성 듣기', 'Japanischen Satz abspielen')
                  }
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-[#C83E2B] text-white'
                      : 'bg-[#EFE9DC] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#E5DEC9] dark:hover:bg-slate-700'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>
                    {isSpeaking
                      ? t3(lang, 'Stop', '중지', 'Stopp')
                      : t3(lang, 'Audio', '음성', 'Audio')}
                  </span>
                </button>

                {(!productionReview||hasRevealedOnce)&&<CopyButton
                  text={currentSentence.japanese}
                  size="sm"
                  testId="study-copy-japanese"
                  ariaLabel={t3(
                    lang,
                    'Copy Japanese sentence',
                    '일본어 문장 복사',
                    'Japanischen Satz kopieren'
                  )}
                  toastMessage={t3(
                    lang,
                    'Copied Japanese sentence',
                    '일본어 문장을 복사했습니다',
                    'Japanischen Satz kopiert'
                  )}
                  className="min-h-[40px] min-w-[40px] border-transparent bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#E5DEC9] dark:hover:bg-slate-700"
                />}

                {cardFace === 'back' && currentSentence.readingKana && (
                  <CopyButton
                    text={currentSentence.readingKana}
                    size="sm"
                    label={t3(lang, 'Kana', '가나', 'Kana')}
                    testId="study-copy-reading"
                    ariaLabel={t3(
                      lang,
                      'Copy kana reading',
                      '가나 읽기 복사',
                      'Kana-Lesung kopieren'
                    )}
                    toastMessage={t3(
                      lang,
                      'Copied kana reading',
                      '가나 읽기를 복사했습니다',
                      'Kana-Lesung kopiert'
                    )}
                    className="min-h-[40px] border-transparent bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#E5DEC9] dark:hover:bg-slate-700"
                  />
                )}

                <button
                  type="button"
                  onClick={() => onToggleFavorite(currentSentence.id)}
                  aria-label={
                    isFavorite
                      ? t3(lang, 'Remove from favorites', '즐겨찾기에서 제거', 'Aus Favoriten entfernen')
                      : t3(lang, 'Add to favorites', '즐겨찾기에 추가', 'Zu Favoriten hinzufügen')
                  }
                  aria-pressed={isFavorite}
                  className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                    isFavorite
                      ? 'text-[#C83E2B] dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50'
                      : 'text-stone-400 dark:text-slate-500 hover:text-stone-700 dark:hover:text-slate-300 bg-[#EFE9DC] dark:bg-slate-800'
                  }`}
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>

            {/* Card Center Content — Adapts cleanly to Practice Format */}
            <div className="relative z-10 my-auto py-6 sm:py-8 flex flex-col items-center justify-center text-center">
              {cardFace === 'back' ? (
                /* BACK SIDE: Strict Single-Language Translation + Optional Comparison + Word & Particle Chips */
                <div className="w-full max-w-2xl flex flex-col items-center">
                  {(() => {
                    const trLang = appState.settings.translationLanguage;
                    if (trLang === 'hidden') {
                      return (
                        <div className="text-sm font-medium text-stone-500 dark:text-slate-400">
                          {t3(
                            lang,
                            'Translation hidden (Japanese-only immersion mode — switch in Settings)',
                            '번역 숨김 (일본어 몰입 모드 — 설정에서 변경 가능)',
                            'Übersetzung ausgeblendet (Japanisch-Immersion — in den Einstellungen änderbar)'
                          )}
                        </div>
                      );
                    }
                    const primaryTranslation = getSentenceTranslation(currentSentence, lang);
                    const primaryTestId =
                      lang === 'ko'
                        ? 'card-back-korean'
                        : lang === 'de'
                          ? 'card-back-german'
                          : 'card-back-english';
                    const secondaryTranslation = comparisonLang
                      ? getSentenceTranslation(currentSentence, comparisonLang)
                      : null;
                    const secondaryTestId =
                      comparisonLang === 'ko'
                        ? 'card-back-korean'
                        : comparisonLang === 'de'
                          ? 'card-back-german'
                          : 'card-back-english';
                    return (
                      <>
                        <div
                          lang={lang}
                          data-testid={primaryTestId}
                          className="text-2xl sm:text-3xl font-display font-semibold text-stone-900 dark:text-slate-50 leading-snug balance"
                        >
                          {primaryTranslation}
                        </div>
                        {comparisonLang &&
                          secondaryTranslation &&
                          secondaryTranslation !== primaryTranslation && (
                            <div
                              lang={comparisonLang}
                              data-testid={secondaryTestId}
                              className="mt-1.5 text-sm sm:text-base font-medium text-indigo-800 dark:text-indigo-300"
                            >
                              <span className="text-xs font-semibold opacity-75 mr-1.5">
                                {getNativeLanguageName(comparisonLang)}:
                              </span>
                              {secondaryTranslation}
                            </div>
                          )}
                      </>
                    );
                  })()}

                  {productionReview&&<div className="mt-4 w-full text-left rounded-xl border border-[var(--stroke)] bg-[var(--paper)] p-4 space-y-2" data-testid="sentence-review-comparison">
                    <div className="text-xs font-semibold text-[var(--muted)]">{t3(lang,'Your answer','나의 답안','Deine Antwort')}</div>
                    <p className="font-jp text-lg break-words whitespace-pre-wrap" lang="ja">{typedInput.trim()||t3(lang,'No answer entered','입력한 답안 없음','Keine Antwort eingegeben')}</p>
                    <div className="text-xs font-semibold text-[var(--muted)]">{t3(lang,'Model sentence','모범 문장','Mustersatz')}</div>
                    <p className="font-jp text-lg font-semibold" lang="ja">{currentSentence.japanese}</p>
                    <p className="font-jp text-sm text-[var(--muted)]" lang="ja">{currentSentence.readingKana}</p>
                    {reviewAnswer&&<p className="text-sm">{reviewAnswer.feedback}</p>}
                    {reviewAnswer?.outcome==='unrecognized'&&<p className="text-xs text-[var(--muted)]">{t3(lang,'A different natural translation may be valid. Compare meaning and grammar before self-rating.','다른 자연스러운 번역도 정답일 수 있습니다. 의미와 문법을 비교한 후 스스로 평가하세요.','Eine andere natürliche Übersetzung kann richtig sein. Vergleiche Bedeutung und Grammatik vor der Selbstbewertung.')}</p>}
                  </div>}
                  {/* Reference Japanese with Particle Highlights & Click-to-Inspect */}
                  <div
                    lang="ja"
                    className="mt-3 font-jp-serif text-lg sm:text-xl font-bold text-stone-800 dark:text-slate-200"
                  >
                    <FuriganaText
                      segments={currentSentence.segments}
                      showFurigana={true}
                      highlightParticles={true}
                      onSelectSegment={handleInspectSegment}
                    />
                  </div>

                  {/* Direct Card-Back Color-Coded Word & Particle Breakdown Chips */}
                  {showBreakdownDrawer && sentenceBreakdown && (
                    <div
                      data-testid="card-breakdown-drawer"
                      className="mt-6 pt-5 border-t border-[#E6DEC8] dark:border-slate-800/90 w-full text-left"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                          {t3(
                            lang,
                            '言霊分解 · Word & Particle Structure (Click any chip to inspect)',
                            '言霊分解 · 단어 및 조사 구조 (칩을 눌러 상세 확인)',
                            '言霊分解 · Wort- & Partikelstruktur (Element zum Prüfen anklicken)'
                          )}
                        </span>
                        <span className="text-[11px] text-[#C83E2B] dark:text-rose-400 font-semibold">
                          {t3(lang, '朱色 Vermilion = Particle', '朱色 주홍색 = 조사', '朱色 Zinnoberrot = Partikel')}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {sentenceBreakdown.tokens.map((tok, i) => (
                          <button
                            key={`${tok.surface}-${i}`}
                            type="button"
                            onClick={() =>
                              setInspectorData(
                                inspectTokenOrCharacter(
                                  tok.surface,
                                  tok.reading,
                                  currentSentence.id
                                )
                              )
                            }
                            className={`text-left px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                              tok.kind === 'particle'
                                ? 'bg-rose-50/90 dark:bg-rose-950/50 border-[#C83E2B]/50 dark:border-rose-800/80 hover:border-[#C83E2B]'
                                : 'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-800 hover:border-stone-400'
                            }`}
                          >
                            <div className="flex items-baseline gap-1.5">
                              <span
                                lang="ja"
                                className={`font-jp-serif text-sm font-bold ${
                                  tok.kind === 'particle'
                                    ? 'text-[#C83E2B] dark:text-rose-300'
                                    : 'text-stone-900 dark:text-white'
                                }`}
                              >
                                {tok.surface}
                              </span>
                              {tok.reading && (
                                <span className="font-jp text-xs text-stone-500 dark:text-slate-400">
                                  ({tok.reading})
                                </span>
                              )}
                            </div>
                            {tok.note && (
                              <div className="mt-0.5 text-[11px] text-stone-600 dark:text-slate-400">
                                {tok.note}
                              </div>
                            )}
                          </button>
                        ))}
                      </div>

                      {/* 1-Line Grammar Pattern Formula, Register & Language Structural Bridge */}
                      <div className="mt-3 pt-2.5 border-t border-[#E6DEC8] dark:border-slate-800/70 space-y-2.5 text-xs text-stone-600 dark:text-slate-400">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-semibold text-stone-800 dark:text-slate-200">
                              {t3(lang, 'Pattern:', '문형:', 'Muster:')}
                            </span>
                            <span className="font-jp">
                              {currentGrammarNote
                                ? currentGrammarNote.patternFormula
                                : currentSentence.grammarTags.map((g) => localizeGrammarTag(g, lang)).join(' · ')}
                            </span>
                            {currentSentence.register && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-stone-700 dark:text-slate-300">
                                  {t3(
                                    lang,
                                    `Register: ${localizeRegister(currentSentence.register, lang)}`,
                                    `문체: ${localizeRegister(currentSentence.register, lang)}`,
                                    `Register: ${localizeRegister(currentSentence.register, lang)}`
                                  )}
                                </span>
                              </>
                            )}
                            {currentSentence.isAnchor && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                                  {t3(lang, 'Anchor Sentence', '핵심 대표 문장', 'Ankersatz')}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            {currentLanguageBridge && (
                              <button
                                type="button"
                                onClick={() => setShowBridgeInLab((v) => !v)}
                                className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                              >
                                {showBridgeInLab
                                  ? t3(lang, `Hide ${bridgeName}`, `${bridgeName} 숨기기`, `${bridgeName} ausblenden`)
                                  : bridgeName}
                              </button>
                            )}
                            {currentUnit && onOpenUnitGrammar && (
                              <button
                                type="button"
                                onClick={() => onOpenUnitGrammar(currentUnit.id)}
                                className="font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
                              >
                                {t3(lang, 'Open Grammar Guide →', '문법 가이드 열기 →', 'Grammatikleitfaden öffnen →')}
                              </button>
                            )}
                          </div>
                        </div>

                        {showBridgeInLab && currentLanguageBridge && (
                          <div className="p-2.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/60 text-xs text-stone-700 dark:text-slate-200">
                            <span
                              lang={lang}
                              className="font-semibold text-indigo-800 dark:text-indigo-300 mr-1.5"
                            >
                              {bridgeName} ·
                            </span>
                            <span lang={lang}>{currentLanguageBridge}</span>
                          </div>
                        )}

                        <div className="pt-2">
                          <SentenceLabPanel
                            sentence={currentSentence}
                            showFurigana={shouldShowFurigana}
                            uiLanguage={lang}
                            defaultKoreanOpen={showBridgeInLab}
                            onInspectToken={(text, reading) =>
                              setInspectorData(inspectTokenOrCharacter(text, reading))
                            }
                            onOpenUnitGrammar={onOpenUnitGrammar}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'listening_first' ? (
                /* FRONT SIDE — LISTENING FIRST DICTATION MODE */
                <div className="max-w-xl w-full flex flex-col items-center">
                  <button
                    type="button"
                    aria-label={t3(lang, 'Play Japanese sentence audio', '일본어 문장 듣기', 'Japanischen Satz abspielen')}
                    onClick={() => handlePlayAudio()}
                    className="w-20 h-20 rounded-full bg-rose-50 dark:bg-rose-950 text-[#C83E2B] dark:text-rose-400 border border-rose-200 dark:border-rose-800 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer mb-5"
                  >
                    <Volume2 className="w-9 h-9" />
                  </button>
                  <div className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                    {t3(
                      lang,
                      'Listen carefully to the Japanese sentence (聴解修練)',
                      '일본어 문장을 주의 깊게 들어보세요 (聴解修練)',
                      'Höre dem japanischen Satz aufmerksam zu (聴解修練)'
                    )}
                  </div>
                  <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                    {t3(
                      lang,
                      'Try to visualize the words and meaning before revealing the Japanese script.',
                      '일본어 원문을 확인하기 전에 들리는 단어와 의미를 먼저 떠올려 보세요.',
                      'Stelle dir Wörter und Bedeutung vor, bevor du den japanischen Text einblendest.'
                    )}
                  </p>

                  {listeningScriptRevealed ? (
                    <div
                      lang="ja"
                      data-testid="card-front-japanese"
                      className="mt-6 font-jp-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-slate-50"
                    >
                      <FuriganaText
                        segments={currentSentence.segments}
                        showFurigana={shouldShowFurigana}
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {setListeningScriptRevealed(true);setActiveAssistanceReasons(prev=>prev.includes('transcript-revealed')?prev:[...prev,'transcript-revealed']);}}
                      className="mt-5 px-4 py-2 text-xs font-semibold bg-[#EFE9DC] dark:bg-stone-800 hover:bg-[#E5DEC9] dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-lg transition-colors cursor-pointer"
                    >
                      {t3(lang, 'Reveal Japanese Script', '일본어 원문 보기', 'Japanischen Text zeigen')}
                    </button>
                  )}
                </div>
              ) : practiceFormat === 'particle_cloze' && clozeChallenge ? (
                /* FRONT SIDE — PARTICLE FILL-IN-THE-BLANK DRILL */
                <div className="max-w-2xl w-full flex flex-col items-center">
                  <div
                    lang="ja"
                    data-testid="card-front-japanese"
                    className="font-jp-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 dark:text-slate-50 leading-[2.2]"
                  >
                    <FuriganaText
                      segments={clozeChallenge.beforeSegments}
                      showFurigana={shouldShowFurigana}
                    />
                    <span
                      className={`inline-flex items-center justify-center min-w-[2.5rem] px-2.5 py-0.5 mx-1.5 rounded-lg border-2 font-jp-serif text-2xl align-middle ${
                        selectedClozeOption === null
                          ? 'border-dashed border-[#C83E2B] text-[#C83E2B] dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/30'
                          : selectedClozeOption === clozeChallenge.targetParticle
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950 text-[#C83E2B] dark:text-rose-300'
                      }`}
                    >
                      {selectedClozeOption || '？'}
                    </span>
                    <FuriganaText
                      segments={clozeChallenge.afterSegments}
                      showFurigana={shouldShowFurigana}
                    />
                  </div>

                  {/* 4 Particle Options */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {clozeChallenge.options.map((opt) => {
                      const isPicked = selectedClozeOption === opt;
                      const isCorrect = opt === clozeChallenge.targetParticle;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setSelectedClozeOption(opt);
                            const isRight = opt === clozeChallenge.targetParticle;
                            playJapaneseChime(
                              isRight ? 'good' : 'again',
                              appState.settings.soundEffectsEnabled
                            );
                            if (!isRight && onRecordMistake) {
                              const key = `cloze-${currentSentence.id}-${opt}`;
                              if (loggedMistakeKeyRef.current !== key) {
                                loggedMistakeKeyRef.current = key;
                                onRecordMistake({
                                  academy: 'sentence',
                                  level: currentSentence.level,
                                  sourceId: currentSentence.id,
                                  prompt: `${currentSentence.japanese} (${getSentenceTranslation(currentSentence, lang)})`,
                                  userAnswer: opt,
                                  expectedAnswer: clozeChallenge.targetParticle,
                                  explanation: localizeClozeExplanation(clozeChallenge, lang),
                                });
                              }
                            }
                          }}
                          className={`min-w-[3.5rem] px-4 py-2.5 rounded-xl font-jp-serif text-lg font-bold border transition-colors cursor-pointer ${
                            !selectedClozeOption
                              ? 'bg-[#F6F1E6] dark:bg-stone-900 border-[#DFD6C7] dark:border-stone-700 text-stone-900 dark:text-white hover:border-[#C83E2B]'
                              : isCorrect
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : isPicked
                              ? 'r137-answer-incorrect bg-[#C83E2B] border-[#C83E2B] text-white'
                              : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-400'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {selectedClozeOption && (
                    <div
                      className={`mt-4 px-4 py-2.5 rounded-xl text-xs max-w-lg ${
                        selectedClozeOption === clozeChallenge.targetParticle
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800'
                      }`}
                    >
                      {localizeClozeExplanation(clozeChallenge, lang)}
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'sentence_scramble' && scrambleChallenge ? (
                /* FRONT SIDE — SENTENCE SCRAMBLE BUILDER */
                <div className="max-w-2xl w-full flex flex-col items-center">
                  <div className="text-xs font-medium text-stone-500 dark:text-slate-400 mb-1">
                    {t3(
                      lang,
                      'Construct the Japanese sentence for:',
                      '다음 뜻에 맞게 일본어 문장을 조립하세요:',
                      'Bilde den japanischen Satz für:'
                    )}
                  </div>
                  <div className="text-lg sm:text-xl font-display font-bold text-stone-900 dark:text-white mb-5">
                    “{getSentenceTranslation(currentSentence, lang)}”
                  </div>

                  {/* Constructed Answer Slot */}
                  <div
                    lang="ja"
                    data-testid="card-front-japanese"
                    className="w-full min-h-[60px] p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 flex flex-wrap items-center justify-center gap-2"
                  >
                    {selectedScrambleTiles.length === 0 ? (
                      <span className="text-xs text-stone-400 dark:text-slate-500">
                        {t3(
                          lang,
                          'Click the Japanese phrase tiles below in the right order...',
                          '아래 일본어 어절 타일을 올바른 순서대로 눌러주세요...',
                          'Klicke die japanischen Wortbausteine unten in der richtigen Reihenfolge an...'
                        )}
                      </span>
                    ) : (
                      selectedScrambleTiles.map((tile) => (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() =>
                            setSelectedScrambleTiles((prev) =>
                              prev.filter((t) => t.id !== tile.id)
                            )
                          }
                          className="px-3 py-1.5 rounded-lg bg-stone-900 dark:bg-[#C83E2B] text-white font-jp-serif text-base font-semibold cursor-pointer"
                        >
                          {tile.text}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Available Tiles */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    {scrambleChallenge.shuffledTiles.map((tile) => {
                      const used = selectedScrambleTiles.some((t) => t.id === tile.id);
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          disabled={used}
                          onClick={() => {
                            playJapaneseChime('flip', appState.settings.soundEffectsEnabled);
                            setSelectedScrambleTiles((prev) => {
                              const next = [...prev, tile];
                              if (
                                onRecordMistake &&
                                scrambleChallenge &&
                                next.length === scrambleChallenge.correctTiles.length
                              ) {
                                const constructed = next.map((t) => t.text).join('');
                                const expected = scrambleChallenge.correctTiles
                                  .map((t) => t.text)
                                  .join('');
                                if (constructed !== expected) {
                                  const key = `scramble-${currentSentence.id}-${constructed}`;
                                  if (loggedMistakeKeyRef.current !== key) {
                                    loggedMistakeKeyRef.current = key;
                                    onRecordMistake({
                                      academy: 'sentence',
                                      level: currentSentence.level,
                                      sourceId: currentSentence.id,
                                      prompt: getSentenceTranslation(currentSentence, lang),
                                      userAnswer: constructed,
                                      expectedAnswer: currentSentence.japanese,
                                      explanation: t3(
                                        lang,
                                        `Word order check (${currentSentence.level} · ${currentSentence.grammarTags.map((g) => localizeGrammarTag(g, 'en')).join(', ')})`,
                                        `어순 확인 (${currentSentence.level} · ${currentSentence.grammarTags.map((g) => localizeGrammarTag(g, 'ko')).join(', ')})`,
                                        `Wortstellung prüfen (${currentSentence.level} · ${currentSentence.grammarTags.map((g) => localizeGrammarTag(g, 'de')).join(', ')})`
                                      ),
                                    });
                                  }
                                }
                              }
                              return next;
                            });
                          }}
                          className={`px-3.5 py-2 rounded-xl font-jp-serif text-base font-semibold border transition-colors ${
                            used
                              ? 'opacity-30 bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-800 text-stone-400 cursor-not-allowed'
                              : 'bg-[#FCFBF7] dark:bg-stone-900 border-[#DFD6C7] dark:border-stone-700 text-stone-900 dark:text-white hover:border-[#C83E2B] cursor-pointer'
                          }`}
                        >
                          {tile.text}
                        </button>
                      );
                    })}
                  </div>

                  {/* Flexible vs Exact Order Toggle */}
                  <div className="mb-3 inline-flex items-center p-0.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setScrambleMode('flexible');
                        onUpdateSettings?.({ preferredScrambleMode: 'flexible' });
                      }}
                      className={`px-2.5 py-1 rounded-md cursor-pointer ${
                        scrambleMode === 'flexible'
                          ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                          : 'text-stone-600 dark:text-slate-400'
                      }`}
                    >
                      {t3(lang, 'Flexible Order', '유연 어순 허용', 'Flexible Wortstellung')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScrambleMode('exact');
                        onUpdateSettings?.({ preferredScrambleMode: 'exact' });
                      }}
                      className={`px-2.5 py-1 rounded-md cursor-pointer ${
                        scrambleMode === 'exact'
                          ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                          : 'text-stone-600 dark:text-slate-400'
                      }`}
                    >
                      {t3(lang, 'Exact Order', '원문 정확 어순', 'Exakte Wortstellung')}
                    </button>
                  </div>

                  {isScrambleComplete && scrambleEvaluation && (
                    <div
                      className={`mt-4 px-4 py-2 rounded-xl text-xs font-semibold ${
                        isScrambleCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-rose-50 dark:bg-rose-950 text-[#C83E2B] dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      }`}
                    >
                      {t3(lang, scrambleEvaluation.feedbackEn, scrambleEvaluation.feedbackKo, scrambleEvaluation.feedbackDe)}
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'typed_recall' ? (
                /* FRONT SIDE — TYPED JAPANESE RECALL (MEANING -> JAPANESE PRODUCTION) */
                <div className="max-w-xl w-full flex flex-col items-center space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, 'Typed Japanese Recall', '일본어 직접 입력 회상 (Typed Recall)', 'Japanisch frei tippen')}
                  </div>
                  <div className="text-xl sm:text-2xl font-display font-bold text-stone-900 dark:text-white balance">
                    “{getSentenceTranslation(currentSentence, lang)}”
                  </div>
                  {activeHintUsed && (
                    <div className="text-xs font-jp px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
                      {t3(lang, 'Hint (assisted): ', '힌트 (보조 사용): ', 'Hinweis (mit Hilfe): ')}
                      {currentSentence.readingKana.slice(0, Math.max(3, Math.ceil(currentSentence.readingKana.length / 3)))}…
                    </div>
                  )}
                  <JapaneseInput
                    type="text"
                    lang="ja"
                    data-testid="typed-recall-input"
                    aria-label={t3(lang,"Japanese sentence answer","일본어 문장 답안","Japanische Satzantwort")}
                    autoCapitalize="none" autoCorrect="off" spellCheck={false}
                    value={typedInput}
                    onValueChange={(nextVal) => {
                      setTypedInput(nextVal);
                      if (typedResult) {setTypedResult(null);setAttemptNumber(n=>n+1);}
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && isSafeToSubmitOnEnter(e) && e.currentTarget.value.trim() && !typedResult) {
                        if(productionReview){setTypedInput(e.currentTarget.value);handleRevealAnswer();return;}
                        const res = evaluateTypedRecall(e.currentTarget.value, currentSentence, lang);
                        setTypedResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                        playJapaneseChime(res.outcome === 'correct' ? 'good' : 'again', appState.settings.soundEffectsEnabled);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('tr', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                          format: 'typed_recall',
                          completedAt: new Date().toISOString(),
                          level: currentSentence.level,
                          unitId: currentSentence.unitId,
                          itemId: currentSentence.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: activeHintUsed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                          totalItems: 1,
                        });
                      }
                    }}
                    placeholder={t3(
                      lang,
                      'Type the Japanese sentence (kanji or kana)...',
                      '일본어로 문장을 직접 입력하세요 (한자 또는 가나)...',
                      'Japanischen Satz eingeben (Kanji oder Kana)...'
                    )}
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 font-jp text-base text-stone-900 dark:text-white text-center"
                  />
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      data-testid="typed-recall-check"
                      disabled={!typedInput.trim()||Boolean(typedResult)}
                      onClick={() => {
                        if(productionReview){handleRevealAnswer();return;}
                        const res = evaluateTypedRecall(typedInput, currentSentence, lang);
                        setTypedResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                        playJapaneseChime(res.outcome === 'correct' ? 'good' : 'again', appState.settings.soundEffectsEnabled);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('tr', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                          format: 'typed_recall',
                          completedAt: new Date().toISOString(),
                          level: currentSentence.level,
                          unitId: currentSentence.unitId,
                          itemId: currentSentence.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: activeHintUsed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                          totalItems: 1,
                        });
                      }}
                      className="px-5 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, 'Check Japanese', '답안 채점', 'Japanisch prüfen')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveHintUsed(true)}
                      className="px-3.5 py-2 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 text-stone-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, 'Show Hint', '첫 음절 힌트', 'Hinweis zeigen')}
                    </button>
                    {typedResult && (
                      <button
                        type="button"
                        onClick={() => {
                          setTypedInput('');
                          setTypedResult(null);
                          setAttemptNumber((n) => n + 1);
                        }}
                        className="px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Try Again', '다시 입력', 'Nochmal versuchen')}
                      </button>
                    )}
                  </div>
                  {typedResult && (
                    <div
                      data-testid="typed-recall-feedback"
                      className="w-full p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-left space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded font-semibold ${getOutcomeBadgeStyle(typedResult.outcome)}`}>
                          {getOutcomeLabel(typedResult.outcome, lang)}
                        </span>
                        {(activeHintUsed || attemptNumber > 1) && (
                          <span className="text-amber-700 dark:text-amber-400 font-semibold">
                            {t3(lang, 'Assisted', '보조 연습', 'Mit Hilfe')}
                          </span>
                        )}
                      </div>
                      <AnswerComparison lang={lang} response={typedInput} model={currentSentence.japanese} reading={currentSentence.readingKana} matched={typedResult.matchedAnswer} japanese/>
                      <p className="text-sm text-stone-600 dark:text-slate-300">{typedResult.feedback}</p>
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'dictation' ? (
                /* FRONT SIDE — AUDIO-FIRST TYPED JAPANESE DICTATION */
                <div className="max-w-xl w-full flex flex-col items-center space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, 'Audio-First Typed Dictation', '음성 우선 받아쓰기 (Typed Dictation)', 'Hör-Diktat (Japanisch tippen)')}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handlePlayAudio()}
                      className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950 text-[#C83E2B] dark:text-rose-400 border border-rose-200 dark:border-rose-800 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                      aria-label={t3(lang, 'Play dictation audio', '받아쓰기 음성 듣기', 'Diktat-Audio abspielen')}
                    >
                      <Volume2 className="w-7 h-7" />
                    </button>
                    <label className="inline-flex items-center gap-1.5 text-xs text-stone-600 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={dictationStrictKanji}
                        onChange={(e) => {
                          setDictationStrictKanji(e.target.checked);
                          onUpdateSettings?.({ preferredDictationStrictKanji: e.target.checked });
                          if (dictationResult) {setDictationResult(null);setAttemptNumber(n=>n+1);}
                        }}
                        className="rounded border-stone-300 text-[#C83E2B]"
                      />
                      <span>{t3(lang, 'Strict Kanji', '한자 엄격 채점', 'Kanji streng prüfen')}</span>
                    </label>
                  </div>
                  {!listeningInputReady && <p className="text-xs text-stone-500">{t3(lang,'Listen to the full audio first, or reveal the script for assisted practice.','음성을 끝까지 듣거나 원문을 공개해 보조 연습을 하세요.','Höre zuerst vollständig zu oder zeige den Text für unterstütztes Üben.')}</p>}
                  <JapaneseInput
                    type="text"
                    lang="ja"
                    data-testid="dictation-input"
                    aria-label={t3(lang,"Japanese dictation answer","일본어 받아쓰기 답안","Japanische Diktatantwort")}
                    autoCapitalize="none" autoCorrect="off" spellCheck={false}
                    disabled={!listeningInputReady || Boolean(dictationResult)}
                    value={typedInput}
                    onValueChange={(nextVal) => {
                      setTypedInput(nextVal);
                      if (dictationResult) setDictationResult(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && isSafeToSubmitOnEnter(e) && listeningInputReady && !dictationResult && e.currentTarget.value.trim()) {
                        if(productionReview){setTypedInput(e.currentTarget.value);handleRevealAnswer();return;}
                        const res = evaluateJapaneseDictation(e.currentTarget.value, currentSentence, {
                          uiLanguage: lang,
                          strictKanji: dictationStrictKanji,
                          transcriptRevealed: listeningScriptRevealed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown"),
                        });
                        setDictationResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                        playJapaneseChime(res.outcome === 'correct' ? 'good' : 'again', appState.settings.soundEffectsEnabled);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('dict', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                          format: 'dictation',
                          completedAt: new Date().toISOString(),
                          level: currentSentence.level,
                          unitId: currentSentence.unitId,
                          itemId: currentSentence.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: listeningScriptRevealed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                          totalItems: 1,
                        });
                      }
                    }}
                    placeholder={t3(
                      lang,
                      'Transcribe the Japanese you hear...',
                      '들은 일본어를 그대로 받아쓰세요...',
                      'Gehörten japanischen Satz aufschreiben...'
                    )}
                    className="w-full px-4 py-3 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 font-jp text-base text-stone-900 dark:text-white text-center"
                  />
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      data-testid="dictation-check"
                      disabled={!listeningInputReady || Boolean(dictationResult) || !typedInput.trim()}
                      onClick={() => {
                        if (!listeningInputReady || dictationResult || !typedInput.trim()) return;
                        if(productionReview){handleRevealAnswer();return;}
                        const res = evaluateJapaneseDictation(typedInput, currentSentence, {
                          uiLanguage: lang,
                          strictKanji: dictationStrictKanji,
                          transcriptRevealed: listeningScriptRevealed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown"),
                        });
                        setDictationResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                        playJapaneseChime(res.outcome === 'correct' ? 'good' : 'again', appState.settings.soundEffectsEnabled);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('dict', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                          format: 'dictation',
                          completedAt: new Date().toISOString(),
                          level: currentSentence.level,
                          unitId: currentSentence.unitId,
                          itemId: currentSentence.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: listeningScriptRevealed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                          totalItems: 1,
                        });
                      }}
                      className="px-5 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, 'Check Transcription', '받아쓰기 채점', 'Diktat prüfen')}
                    </button>
                    {!listeningScriptRevealed && (
                      <button
                        type="button"
                        onClick={() => {setListeningScriptRevealed(true);setActiveAssistanceReasons(prev=>prev.includes('transcript-revealed')?prev:[...prev,'transcript-revealed']);}}
                        className="px-3.5 py-2 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 text-stone-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Reveal Script (Assisted)', '원문 미리 보기 (보조)', 'Text zeigen (mit Hilfe)')}
                      </button>
                    )}
                    {dictationResult && (
                      <button
                        type="button"
                        onClick={() => {
                          setTypedInput('');
                          setDictationResult(null);
                          setAttemptNumber((n) => n + 1);
                        }}
                        className="px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Try Again', '다시 받아쓰기', 'Nochmal versuchen')}
                      </button>
                    )}
                  </div>
                  {listeningScriptRevealed && (
                    <div lang="ja" className="font-jp-serif text-lg font-bold text-stone-800 dark:text-slate-200">
                      {currentSentence.japanese}
                    </div>
                  )}
                  {dictationResult && (
                    <div className="w-full p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-left space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded font-semibold ${getOutcomeBadgeStyle(dictationResult.outcome)}`}>
                          {getOutcomeLabel(dictationResult.outcome, lang)}
                        </span>
                        {dictationResult.kanaOnlyAccepted && (
                          <span className="text-sky-700 dark:text-sky-300 font-semibold">
                            {t3(lang, 'Kana transcription accepted', '가나 표기 인정됨', 'Kana-Schreibweise akzeptiert')}
                          </span>
                        )}
                      </div>
                      <div lang="ja" className="font-jp text-base flex flex-wrap gap-0.5">
                        {dictationResult.diffSegments.map((seg, i) => (
                          <span
                            key={i}
                            className={
                              seg.status === 'match'
                                ? 'text-emerald-700 dark:text-emerald-300 font-semibold'
                                : seg.status === 'missing'
                                ? 'bg-amber-200/70 dark:bg-amber-900/60 text-amber-950 dark:text-amber-100 px-0.5 rounded'
                                : 'bg-rose-200/70 dark:bg-rose-900/60 text-rose-950 dark:text-rose-100 line-through px-0.5 rounded'
                            }
                          >
                            {seg.text}
                          </span>
                        ))}
                      </div>
                      <AnswerComparison lang={lang} response={typedInput} model={currentSentence.japanese} reading={currentSentence.readingKana} matched={dictationResult.matchedAnswer} japanese/>
                      <p className="text-sm">{dictationResult.feedback}</p>
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'listening_comprehension' && meaningMcq ? (
                /* FRONT SIDE — LISTENING COMPREHENSION MCQ */
                <div className="max-w-xl w-full flex flex-col items-center space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, 'Listening Comprehension', '청해 의미 이해 (Listening Comprehension)', 'Hörverständnis')}
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlayAudio()}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{t3(lang, 'Play Japanese Audio', '일본어 문장 듣기', 'Japanisches Audio abspielen')}</span>
                  </button>
                  {!listeningInputReady && <p className="text-xs text-stone-500">{t3(lang,'Listen to the full audio first, or reveal the script for assisted practice.','음성을 끝까지 듣거나 원문을 공개해 보조 연습을 하세요.','Höre zuerst vollständig zu oder zeige den Text für unterstütztes Üben.')}</p>}
                  <div className="w-full grid grid-cols-1 gap-2 text-left">
                    {meaningMcq.permutedOptions.map((opt) => {
                      const picked = selectedMcqIndex === opt.logicalIndex;
                      const isCorrect = opt.logicalIndex === meaningMcq.correctLogicalIndex;
                      return (
                        <button
                          key={opt.logicalIndex}
                          type="button"
                          disabled={selectedMcqIndex !== null || !listeningInputReady}
                          onClick={() => {
                            if (selectedMcqIndex !== null || !listeningInputReady) return;
                            setSelectedMcqIndex(opt.logicalIndex);
                            playJapaneseChime(isCorrect ? 'good' : 'again', appState.settings.soundEffectsEnabled);
                            onRecordPracticeActivity?.({
                              id: buildStableAttemptId('lc', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                              format: 'listening_comprehension',
                              completedAt: new Date().toISOString(),
                              level: currentSentence.level,
                              unitId: currentSentence.unitId,
                              itemId: currentSentence.id,
                              outcomes: { [isCorrect ? 'correct' : 'incorrect']: 1 },
                              assistedCount: listeningScriptRevealed || attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                              totalItems: 1,
                            });
                          }}
                          className={`p-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${
                            selectedMcqIndex === null
                              ? 'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B]'
                              : isCorrect
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : picked
                              ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                              : 'opacity-50 bg-stone-100 dark:bg-slate-900 border-stone-200 dark:border-slate-800'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {!listeningScriptRevealed ? (
                    <button
                      type="button"
                      onClick={() => {setListeningScriptRevealed(true);setActiveAssistanceReasons(prev=>prev.includes('transcript-revealed')?prev:[...prev,'transcript-revealed']);}}
                      className="text-xs font-semibold text-stone-500 hover:text-[#C83E2B] cursor-pointer"
                    >
                      {t3(lang, 'Reveal Script (Assisted)', '원문 보기 (보조)', 'Text zeigen (mit Hilfe)')}
                    </button>
                  ) : (
                    <div lang="ja" className="font-jp-serif text-lg font-bold text-stone-900 dark:text-white">
                      {currentSentence.japanese}
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'bidirectional_translation' && meaningMcq ? (
                /* FRONT SIDE — BIDIRECTIONAL TRANSLATION */
                <div className="max-w-xl w-full flex flex-col items-center space-y-4">
                  <div className="inline-flex p-0.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setBidirDirection('ui_to_jp');
                        onUpdateSettings?.({ preferredBidirDirection: 'ui_to_jp' });
                        setTypedResult(null);
                        setSelectedMcqIndex(null);
                      }}
                      className={`px-3 py-1 rounded-md cursor-pointer ${
                        bidirDirection === 'ui_to_jp' ? 'bg-white dark:bg-slate-900 shadow-xs' : 'text-stone-500'
                      }`}
                    >
                      {t3(lang, 'English → Japanese', '한국어 → 일본어 입력', 'Deutsch → Japanisch')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBidirDirection('jp_to_ui');
                        onUpdateSettings?.({ preferredBidirDirection: 'jp_to_ui' });
                        setTypedResult(null);
                        setSelectedMcqIndex(null);
                      }}
                      className={`px-3 py-1 rounded-md cursor-pointer ${
                        bidirDirection === 'jp_to_ui' ? 'bg-white dark:bg-slate-900 shadow-xs' : 'text-stone-500'
                      }`}
                    >
                      {t3(lang, 'Japanese → Meaning', '일본어 → 의미 선택', 'Japanisch → Bedeutung')}
                    </button>
                  </div>

                  {bidirDirection === 'ui_to_jp' ? (
                    <>
                      {(() => {
                        const effectivePromptLang: UiLanguage = lockedPromptLang || lang;
                        return (
                          <>
                            <div
                              lang={effectivePromptLang}
                              className="text-xl font-display font-bold text-stone-900 dark:text-white"
                            >
                              “{getSentenceTranslation(currentSentence, effectivePromptLang)}”
                            </div>
                            {lockedPromptLang && lockedPromptLang !== lang && (
                              <div
                                data-testid="study-lang-lock-notice"
                                className="w-full px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2"
                              >
                                <span>
                                  {t3(
                                    lang,
                                    'Prompt language stays locked while you finish this card so your draft is not misgraded.',
                                    '작성 중인 답안이 잘못 채점되지 않도록 이 카드의 제시어 언어가 유지됩니다.',
                                    'Die Aufgabensprache bleibt für diese Karte gesperrt, damit dein Entwurf nicht falsch bewertet wird.'
                                  )}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setLockedPromptLang(null);
                                    setTypedInput('');
                                    if(typedResult)setAttemptNumber(n=>n+1);
                                    setTypedResult(null);
                                  }}
                                  className="px-2 py-0.5 rounded-md bg-amber-200/80 dark:bg-amber-900 text-amber-950 dark:text-amber-100 font-semibold cursor-pointer"
                                >
                                  {t3(lang, 'Reset & switch', '초기화 후 전환', 'Zurücksetzen & wechseln')}
                                </button>
                              </div>
                            )}
                            <JapaneseInput
                              type="text"
                              lang="ja"
                              value={typedInput}
                              onValueChange={(nextVal) => {
                                if (nextVal.trim().length > 0 && !lockedPromptLang) {
                                  setLockedPromptLang(lang);
                                }
                                setTypedInput(nextVal);
                                if (typedResult) {setTypedResult(null);setAttemptNumber(n=>n+1);}
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && isSafeToSubmitOnEnter(e) && !typedResult && e.currentTarget.value.trim()) {
                                  const res = evaluateTypedRecall(
                                    e.currentTarget.value,
                                    currentSentence,
                                    effectivePromptLang
                                  );
                                  setLockedPromptLang(effectivePromptLang);
                                  setTypedResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                                  onRecordPracticeActivity?.({
                                    id: buildStableAttemptId('bidir-ja', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                                    format: 'bidirectional_translation',
                                    completedAt: new Date().toISOString(),
                                    level: currentSentence.level,
                                    unitId: currentSentence.unitId,
                                    itemId: currentSentence.id,
                                    outcomes: { [res.outcome]: 1 },
                                    assistedCount: attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                                    totalItems: 1,
                                  });
                                }
                              }}
                              placeholder={t3(
                                lang,
                                'Translate into Japanese...',
                                '일본어로 번역해 입력하세요...',
                                'Ins Japanische übersetzen...'
                              )}
                              className="w-full px-4 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 font-jp text-base text-center"
                            />
                            <button
                              type="button"
                              disabled={!typedInput.trim()||Boolean(typedResult)}
                              onClick={() => {
                                const res = evaluateTypedRecall(
                                  typedInput,
                                  currentSentence,
                                  effectivePromptLang
                                );
                                setLockedPromptLang(effectivePromptLang);
                                setTypedResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                                onRecordPracticeActivity?.({
                                  id: buildStableAttemptId('bidir-ja', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                                  format: 'bidirectional_translation',
                                  completedAt: new Date().toISOString(),
                                  level: currentSentence.level,
                                  unitId: currentSentence.unitId,
                                  itemId: currentSentence.id,
                                  outcomes: { [res.outcome]: 1 },
                                  assistedCount: attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                                  totalItems: 1,
                                });
                              }}
                              className="px-5 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                            >
                              {t3(lang, 'Check Translation', '번역 확인', 'Übersetzung prüfen')}
                            </button>
                            {typedResult && (
                              <div className="w-full p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-xs text-left space-y-1">
                                <span className={`px-2 py-0.5 rounded font-semibold ${getOutcomeBadgeStyle(typedResult.outcome)}`}>
                                  {getOutcomeLabel(typedResult.outcome, lang)}
                                </span>
                                <AnswerComparison lang={lang} response={typedInput} model={currentSentence.japanese} reading={currentSentence.readingKana} matched={typedResult.matchedAnswer} japanese/>
                                <div className="text-sm text-stone-600 dark:text-slate-300">{typedResult.feedback}</div>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </>
                  ) : (
                    <>
                      <div lang="ja" className="font-jp-serif text-2xl font-bold text-stone-900 dark:text-white">
                        <FuriganaText segments={currentSentence.segments} showFurigana={shouldShowFurigana} />
                      </div>
                      <div className="w-full grid grid-cols-1 gap-2 text-left">
                        {meaningMcq.permutedOptions.map((opt) => {
                          const picked = selectedMcqIndex === opt.logicalIndex;
                          const isCorrect = opt.logicalIndex === meaningMcq.correctLogicalIndex;
                          return (
                            <button
                              key={opt.logicalIndex}
                              type="button"
                              disabled={selectedMcqIndex !== null}
                              onClick={() => {
                                if (selectedMcqIndex !== null) return;
                                setSelectedMcqIndex(opt.logicalIndex);
                                onRecordPracticeActivity?.({
                                  id: buildStableAttemptId('bidir-ui', sessionIdRef.current, `${currentIndex}-${currentSentence.id}`, attemptNumber),
                                  format: 'bidirectional_translation',
                                  completedAt: new Date().toISOString(),
                                  level: currentSentence.level,
                                  unitId: currentSentence.unitId,
                                  itemId: currentSentence.id,
                                  outcomes: { [isCorrect ? 'correct' : 'incorrect']: 1 },
                                  assistedCount: attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                                  totalItems: 1,
                                });
                              }}
                              className={`p-3 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer disabled:cursor-default ${
                                selectedMcqIndex === null
                                  ? 'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B]'
                                  : isCorrect
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : picked
                                  ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                                  : 'opacity-50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              ) : practiceFormat === 'grammar_cloze' && activeGrammarClozeItem ? (
                /* FRONT SIDE — CONTEXTUAL GRAMMAR CLOZE */
                <div className="max-w-xl w-full flex flex-col items-center space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, 'Contextual Grammar Cloze', '문맥 문법 빈칸 완성', 'Grammatik-Lückentext im Kontext')} · {activeGrammarClozeItem.targetId}
                  </div>
                  <div lang="ja" className="font-jp-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
                    {activeGrammarClozeItem.beforeBlank}
                    <span className="mx-1.5 px-2.5 py-0.5 rounded-lg border-2 border-dashed border-[#C83E2B] text-[#C83E2B]">
                      {grammarClozeChoice !== null ? activeGrammarClozeItem.options[grammarClozeChoice] : '＿＿'}
                    </span>
                    {activeGrammarClozeItem.afterBlank}
                  </div>
                  <div lang={lang} className="text-xs text-stone-600 dark:text-slate-300">
                    {t3(
                      lang,
                      activeGrammarClozeItem.meaningEn,
                      activeGrammarClozeItem.meaningKo,
                      getPracticeDeOverlay(activeGrammarClozeItem.id)?.translationDe ||
                        getMissingTranslationNotice('de', 'practice')
                    )}
                  </div>
                  <div className="w-full grid grid-cols-2 gap-2.5">
                    {permuteOptions(activeGrammarClozeItem.options, activeFormatSeed, activeGrammarClozeItem.id).map((opt) => {
                      const picked = grammarClozeChoice === opt.logicalIndex;
                      const isCorrect = opt.logicalIndex === activeGrammarClozeItem.correctIndex;
                      return (
                        <button
                          key={opt.logicalIndex}
                          type="button"
                          disabled={grammarClozeChoice !== null}
                          onClick={() => {
                            if (grammarClozeChoice !== null) return;
                            setGrammarClozeChoice(opt.logicalIndex);
                            playJapaneseChime(isCorrect ? 'good' : 'again', appState.settings.soundEffectsEnabled);
                            onRecordPracticeActivity?.({
                              id: buildStableAttemptId('gcloze', sessionIdRef.current, `${currentIndex}-${activeGrammarClozeItem.id}`, attemptNumber),
                              format: 'grammar_cloze',
                              completedAt: new Date().toISOString(),
                              level: activeGrammarClozeItem.level,
                              itemId: activeGrammarClozeItem.id,
                              outcomes: { [isCorrect ? 'correct' : 'incorrect']: 1 },
                              assistedCount: 0,
                              totalItems: 1,
                            });
                          }}
                          className={`p-3 rounded-xl border font-jp text-sm font-bold cursor-pointer disabled:cursor-default ${
                            grammarClozeChoice === null
                              ? 'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B]'
                              : isCorrect
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : picked
                              ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                              : 'opacity-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {grammarClozeChoice !== null && (
                    <div lang={lang} className="w-full p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-sm text-left text-stone-700 dark:text-slate-300 space-y-2">
                      <strong role="status">{grammarClozeChoice===activeGrammarClozeItem.correctIndex?t3(lang,'Correct for this context','이 문맥에 맞는 답안','Für diesen Kontext richtig'):t3(lang,'Compare the expected completion','기대 답안과 비교','Vergleiche die erwartete Ergänzung')}</strong>
                      <AnswerComparison lang={lang} japanese response={activeGrammarClozeItem.beforeBlank+activeGrammarClozeItem.options[grammarClozeChoice]+activeGrammarClozeItem.afterBlank} model={activeGrammarClozeItem.beforeBlank+activeGrammarClozeItem.options[activeGrammarClozeItem.correctIndex]+activeGrammarClozeItem.afterBlank}/>
                      {getClozeFeedbackR96(activeGrammarClozeItem.id,lang)&&<FeedbackNote lang={lang} title={["Why this fits","이 답이 알맞은 이유","Warum diese Lösung passt"]}>{getClozeFeedbackR96(activeGrammarClozeItem.id,lang)}</FeedbackNote>}
                      {t3(
                        lang,
                        activeGrammarClozeItem.explanationEn,
                        activeGrammarClozeItem.explanationKo,
                        getPracticeDeOverlay(activeGrammarClozeItem.id)?.explanationDe ||
                          getMissingTranslationNotice('de', 'practice')
                      )}
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'sentence_transformation' && activeTransformItem ? (
                /* FRONT SIDE — SENTENCE TRANSFORMATION */
                <div className="max-w-xl w-full flex flex-col items-center space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, 'Sentence Transformation', '문장 변환 & 활용 훈련', 'Satzumformung')} · {activeTransformItem.kind}
                  </div>
                  <div lang="ja" className="font-jp-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
                    {activeTransformItem.sourceJa}
                  </div>
                  <div lang={lang} className="text-xs sm:text-sm font-semibold text-stone-700 dark:text-slate-200">
                    {t3(
                      lang,
                      activeTransformItem.instructionEn,
                      activeTransformItem.instructionKo,
                      getPracticeDeOverlay(activeTransformItem.id)?.instructionDe ||
                        getMissingTranslationNotice('de', 'practice')
                    )}
                  </div>
                  <JapaneseInput
                    type="text"
                    lang="ja"
                    value={typedInput}
                    onValueChange={(nextVal) => {
                      setTypedInput(nextVal);
                      if (typedResult) {setTypedResult(null);setAttemptNumber(n=>n+1);}
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && isSafeToSubmitOnEnter(e) && !typedResult && e.currentTarget.value.trim()) {
                        const res = evaluateJapaneseResponse({
                          userInput: e.currentTarget.value,
                          expectedAnswers: activeTransformItem.expectedAnswers,
                          requiredKeyComponents: activeTransformItem.requiredKeyComponents,
                          uiLanguage: lang,
                        });
                        setTypedResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('trans', sessionIdRef.current, `${currentIndex}-${activeTransformItem.id}`, attemptNumber),
                          format: 'sentence_transformation',
                          completedAt: new Date().toISOString(),
                          level: activeTransformItem.level,
                          itemId: activeTransformItem.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                          totalItems: 1,
                        });
                      }
                    }}
                    placeholder={t3(
                      lang,
                      'Type the transformed Japanese...',
                      '변환한 일본어를 입력하세요...',
                      'Umgeformten japanischen Satz eingeben...'
                    )}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 font-jp text-base text-center"
                  />
                  <button
                    type="button"
                    disabled={!typedInput.trim()||Boolean(typedResult)}
                    onClick={() => {
                      const res = evaluateJapaneseResponse({
                        userInput: typedInput,
                        expectedAnswers: activeTransformItem.expectedAnswers,
                        requiredKeyComponents: activeTransformItem.requiredKeyComponents,
                        uiLanguage: lang,
                      });
                      setTypedResult(res);
                        setActiveAssistanceReasons(prev=>prev.includes("model-shown")?prev:[...prev,"model-shown"]);
                      onRecordPracticeActivity?.({
                        id: buildStableAttemptId('trans', sessionIdRef.current, `${currentIndex}-${activeTransformItem.id}`, attemptNumber),
                        format: 'sentence_transformation',
                        completedAt: new Date().toISOString(),
                        level: activeTransformItem.level,
                        itemId: activeTransformItem.id,
                        outcomes: { [res.outcome]: 1 },
                        assistedCount: attemptNumber > 1 || activeAssistanceReasons.includes("model-shown") ? 1 : 0,
                        totalItems: 1,
                      });
                    }}
                    className="px-5 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Check Transformation', '변환 확인', 'Umformung prüfen')}
                  </button>
                  {typedResult && (
                    <div className="w-full p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-xs text-left space-y-1">
                      <span className={`px-2 py-0.5 rounded font-semibold ${getOutcomeBadgeStyle(typedResult.outcome)}`}>
                        {getOutcomeLabel(typedResult.outcome, lang)}
                      </span>
                      <AnswerComparison lang={lang} response={typedInput} model={activeTransformItem.expectedAnswers[0]} matched={typedResult.matchedAnswer} japanese/>
                      <p className="text-sm">{typedResult.feedback}</p>
                      <div lang={lang} className="text-stone-600 dark:text-slate-300">
                        {t3(
                          lang,
                          activeTransformItem.explanationEn,
                          activeTransformItem.explanationKo,
                          getPracticeDeOverlay(activeTransformItem.id)?.explanationDe ||
                            getMissingTranslationNotice('de', 'practice')
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : practiceFormat === 'sentence_variation' && activeVariationItem ? (
                /* FRONT SIDE — SENTENCE VARIATION (SELF-ASSESSED OPEN PRODUCTION) */
                <div className="max-w-xl w-full flex flex-col items-center space-y-3 text-left">
                  <div className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    {t3(lang, 'Sentence Variation · Self-Assessed Task', '문장 변주 작문 · 자가 평가 과제', 'Satzvariation · Selbstbewertung')}
                  </div>
                  <div lang="ja" className="font-jp-serif text-xl font-bold text-stone-900 dark:text-white text-center">
                    {activeVariationItem.baseJa}
                  </div>
                  <div lang={lang} className="text-xs text-stone-600 dark:text-slate-300 text-center">
                    {t3(
                      lang,
                      activeVariationItem.variationGoalEn,
                      activeVariationItem.variationGoalKo,
                      getPracticeDeOverlay(activeVariationItem.id)?.promptDe ||
                        getMissingTranslationNotice('de', 'practice')
                    )}
                  </div>
                  <JapaneseTextarea
                    rows={2}
                    lang="ja"
                    value={variationDraft}
                    onValueChange={setVariationDraft}
                    placeholder={t3(
                      lang,
                      'Write your Japanese variation here...',
                      '일본어로 변형 문장을 직접 작성해 보세요...',
                      'Schreibe hier deine japanische Satzvariation...'
                    )}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 font-jp text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setVariationRevealed(true);
                      onRecordPracticeActivity?.({
                        id: buildStableAttemptId('var', sessionIdRef.current, `${currentIndex}-${activeVariationItem.id}`, attemptNumber),
                        format: 'sentence_variation',
                        completedAt: new Date().toISOString(),
                        level: activeVariationItem.level,
                        unitId: activeVariationItem.unitId,
                        itemId: activeVariationItem.id,
                        outcomes: { self_assessed: 1 },
                        assistedCount: 0,
                        totalItems: 1,
                      });
                    }}
                    className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Reveal Model Answer & Self-Check', '모범 답안 및 체크리스트 보기', 'Musterlösung & Checkliste zeigen')}
                  </button>
                  {variationRevealed && (
                    <div className="w-full p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-xs space-y-1.5">
                      <div className="font-jp font-bold text-stone-900 dark:text-white">
                        {activeVariationItem.modelAnswerJa}
                      </div>
                      <ul lang={lang} className="list-disc pl-4 text-stone-600 dark:text-slate-300 space-y-0.5">
                        {(lang === 'ko'
                          ? activeVariationItem.rubricKo
                          : lang === 'de'
                          ? (getPracticeDeOverlay(activeVariationItem.id)?.rubricDe || [
                              getMissingTranslationNotice('de', 'practice'),
                            ])
                          : activeVariationItem.rubricEn
                        ).map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                /* FRONT SIDE — CLASSIC FLASHCARD (STRICT JAPANESE ONLY IN SHIPPORI MINCHO) */
                <div
                  lang="ja"
                  data-testid="card-front-japanese"
                  className="font-jp-serif text-3xl sm:text-4xl md:text-[2.65rem] font-bold text-stone-900 dark:text-slate-50 max-w-2xl select-text tracking-wide"
                >
                  <FuriganaText
                    segments={currentSentence.segments}
                    showFurigana={shouldShowFurigana}
                  />
                </div>
              )}
            </div>

            {/* Card Bottom Hint / Breakdown Toggle */}
            <div className="relative z-10 min-h-[28px] flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
              <div>
                {audioNotice ? (
                  <span className="text-amber-700 dark:text-amber-400">{audioNotice}</span>
                ) : cardFace === 'front' && !hasRevealedOnce ? (
                  <span>
                    {practiceFormat === 'typed_recall'
                      ? t3(
                          lang,
                          'Type the Japanese sentence from meaning before revealing',
                          '정답을 확인하기 전에 뜻에 맞는 일본어 문장을 직접 입력해 보세요',
                          'Tippe den japanischen Satz anhand der Bedeutung vor dem Aufdecken'
                        )
                      : practiceFormat === 'dictation'
                      ? t3(
                          lang,
                          'Listen to the Japanese audio and transcribe before revealing',
                          '음성을 듣고 스크립트를 보기 전에 일본어로 받아쓰기해 보세요',
                          'Höre das japanische Audio und schreibe es vor dem Aufdecken auf'
                        )
                      : t3(
                          lang,
                          'Read the Japanese sentence and interpret its meaning before revealing',
                          '정답을 확인하기 전에 일본어 문장을 읽고 뜻을 떠올려 보세요',
                          'Lies den japanischen Satz und erschließe die Bedeutung vor dem Aufdecken'
                        )}
                  </span>
                ) : (
                  <span>
                    {t3(
                      lang,
                      'Stamp your Hanko evaluation below (1–4)',
                      '아래 도장 평가 버튼(1–4)으로 기억 정도를 기록하세요',
                      'Wähle unten deine Hanko-Bewertung (1–4)'
                    )}
                  </span>
                )}
              </div>

              {hasRevealedOnce && (
                <button
                  type="button"
                  onClick={() => setShowBreakdownDrawer((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-stone-700 dark:text-stone-200 bg-[#EFE9DC] dark:bg-stone-800 hover:bg-[#E5DEC9] dark:hover:bg-stone-700 rounded-lg transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                  <span>
                    {showBreakdownDrawer
                      ? t3(lang, 'Hide Word & Particle Chips (B)', '단어·조사 분해 숨기기 (B)', 'Wort- & Partikelbausteine ausblenden (B)')
                      : t3(lang, 'Show Word & Particle Chips (B)', '단어·조사 분해 보기 (B)', 'Wort- & Partikelbausteine zeigen (B)')}
                  </span>
                  {showBreakdownDrawer ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Action / Hanko Grading Deck Below Card */}
          <div className="r89-lesson-actions mt-5">
            {saveError&&<p role="alert" className="text-sm text-red-600 mb-2">{t3(lang,'Review could not be saved. Please retry.','복습을 저장하지 못했습니다. 다시 시도하세요.','Wiederholung konnte nicht gespeichert werden. Erneut versuchen.')}</p>}
            {hasRevealedOnce&&studyMode!=='free_practice'&&unchangedReview&&<p role="status" className="text-xs mb-2 text-[var(--muted)]">{t3(lang,'Assisted attempt: the independent review schedule stays unchanged.','도움을 받은 시도: 독립 복습 일정은 변경되지 않습니다.','Unterstützter Versuch: Der unabhängige Wiederholungsplan bleibt unverändert.')}</p>}
            {!hasRevealedOnce ? (
              <button
                type="button"
                onClick={handleRevealAnswer}
                disabled={productionReview&&practiceFormat==='dictation'&&!listeningInputReady&&Boolean(typedInput.trim())}
                className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-800 dark:bg-[#C83E2B] dark:hover:bg-[#B03221] text-white font-semibold text-base rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                {practiceFormat === 'typed_recall' || practiceFormat === 'dictation'
                  ? t3(
                      lang,
                      'Reveal Japanese Answer & Breakdown',
                      '일본어 정답 및 문장 구조 보기',
                      'Japanische Lösung & Analyse zeigen'
                    )
                  : t3(
                      lang,
                      'Reveal Translation & Breakdown',
                      '해석 및 문장 구조 보기',
                      'Übersetzung & Analyse zeigen'
                    )}
              </button>
            ) : studyMode === 'free_practice' ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => handlePracticeAdvance(true)}
                  className="py-3.5 px-4 bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-stone-900 dark:text-white rounded-xl font-semibold text-sm transition-colors cursor-pointer flex flex-col items-center gap-0.5"
                >
                  <span>{t3(lang, '再 · Practice Again', '再 · 다시 연습', '再 · Nochmal üben')}</span>
                  <span className="text-xs font-normal text-stone-500 dark:text-slate-400">
                    {t3(lang, 'Keep in current practice deck', '현재 연습 덱에 다시 넣기', 'Im aktuellen Übungsstapel behalten')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePracticeAdvance(false)}
                  className="py-3.5 px-4 bg-[#C83E2B] hover:bg-[#B03221] text-white rounded-xl font-semibold text-sm transition-colors cursor-pointer flex flex-col items-center gap-0.5"
                >
                  <span>{t3(lang, '良 · Understood — Next Card', '良 · 이해함 — 다음 카드', '良 · Verstanden — Nächste Karte')}</span>
                  <span className="text-xs font-normal text-rose-100">
                    {t3(lang, 'Advance without SRS change', 'SRS 일정 변경 없이 넘어가기', 'Weiter ohne SRS-Änderung')}
                  </span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => handleGrade('again')}
                  className="py-3 px-4 bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 hover:border-[#C83E2B] dark:hover:border-rose-500 rounded-xl transition-colors cursor-pointer flex flex-col items-center gap-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      lang="ja"
                      className="w-5 h-5 rounded-full border border-[#C83E2B] text-[#C83E2B] dark:border-rose-400 dark:text-rose-400 font-jp-serif text-[11px] font-bold flex items-center justify-center"
                    >
                      再
                    </span>
                    <span className="text-sm font-bold text-[#C83E2B] dark:text-rose-400">
                      {t3(lang, 'Again', '다시', 'Nochmal')}
                    </span>
                  </div>
                  <span className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                    {unchangedReview?t3(lang,'Unchanged','변경 없음','Unverändert'):intervalPreviews.again}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={failedProduction||aid.seen}
                  onClick={() => handleGrade('hard')}
                  className="py-3 px-4 bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-500 rounded-xl transition-colors cursor-pointer flex flex-col items-center gap-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      lang="ja"
                      className="w-5 h-5 rounded-full border border-amber-700 text-amber-700 dark:border-amber-400 dark:text-amber-400 font-jp-serif text-[11px] font-bold flex items-center justify-center"
                    >
                      難
                    </span>
                    <span className="text-sm font-bold text-amber-700 dark:text-amber-400">
                      {t3(lang, 'Hard', '어려움', 'Schwer')}
                    </span>
                  </div>
                  <span className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                    {failedProduction||aid.seen?'—':unchangedReview?t3(lang,'Unchanged','변경 없음','Unverändert'):intervalPreviews.hard}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={failedProduction||aid.seen}
                  onClick={() => handleGrade('good')}
                  className="py-3 px-4 bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 hover:border-emerald-600 dark:hover:border-emerald-500 rounded-xl transition-colors cursor-pointer flex flex-col items-center gap-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      lang="ja"
                      className="w-5 h-5 rounded-full border border-emerald-700 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400 font-jp-serif text-[11px] font-bold flex items-center justify-center"
                    >
                      良
                    </span>
                    <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {t3(lang, 'Good', '좋음', 'Gut')}
                    </span>
                  </div>
                  <span className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                    {failedProduction||aid.seen?'—':unchangedReview?t3(lang,'Unchanged','변경 없음','Unverändert'):intervalPreviews.good}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={failedProduction||aid.seen}
                  onClick={() => handleGrade('easy')}
                  className="py-3 px-4 bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 hover:border-sky-600 dark:hover:border-sky-500 rounded-xl transition-colors cursor-pointer flex flex-col items-center gap-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      lang="ja"
                      className="w-5 h-5 rounded-full border border-sky-700 text-sky-700 dark:border-sky-400 dark:text-sky-400 font-jp-serif text-[11px] font-bold flex items-center justify-center"
                    >
                      優
                    </span>
                    <span className="text-sm font-bold text-sky-700 dark:text-sky-400">
                      {t3(lang, 'Easy', '쉬움', 'Leicht')}
                    </span>
                  </div>
                  <span className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                    {failedProduction||aid.seen?'—':unchangedReview?t3(lang,'Unchanged','변경 없음','Unverändert'):intervalPreviews.easy}
                  </span>
                </button>
              </div>
            )}

            {/* Keyboard Shortcut Reference */}
            <div className="mt-3.5 hidden sm:flex items-center justify-center gap-3 text-xs text-stone-500 dark:text-slate-400">
              <span>{t3(lang, 'Space / Enter: Reveal Only', 'Space / Enter: 해석 공개', 'Leertaste / Enter: Aufdecken')}</span>
              <span>·</span>
              <span>{t3(lang, '1–4: Grade (再/難/良/優)', '1–4: 도장 평가 (再/難/良/優)', '1–4: Bewerten (再/難/良/優)')}</span>
              <span>·</span>
              <span>{t3(lang, 'B: Word Chips', 'B: 단어 분해', 'B: Wortbausteine')}</span>
              <span>·</span>
              <span>{t3(lang, 'A / S: Audio (Normal/Slow)', 'A / S: 음성 (보통/천천히)', 'A / S: Audio (Normal/Langsam)')}</span>
              <span>·</span>
              <button
                type="button"
                onClick={() => setShowShortcutModal(true)}
                className="underline hover:text-stone-700 dark:hover:text-slate-300 cursor-pointer"
              >
                {t3(lang, 'All Shortcuts (?)', '전체 단축키 (?)', 'Alle Kürzel (?)')}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Session Completed or Empty Queue State */
        <div className="relative overflow-hidden mt-8 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-8 sm:p-12 text-center">
          <WagaraPattern pattern="seigaiha" opacity={0.04} className="text-[#C83E2B]" />
          <ShojiCornerFrames />

          <div className="relative z-10 flex justify-center mb-4">
            <HankoSeal
              text={
                studyMode === 'daily_review' && completedCount === 0
                  ? '完'
                  : studyMode === 'free_practice' && totalCardsInQueue === 0
                  ? '空'
                  : '満了'
              }
              subText="達成"
              size="lg"
              shape="circle"
              variant="vermilion"
              animated={true}
            />
          </div>

          <h2 className="relative z-10 font-display text-2xl font-bold text-stone-900 dark:text-white">
            {studyMode === 'daily_review' && completedCount === 0
              ? t3(lang, 'No Reviews Due Right Now', '지금 예정된 복습이 없습니다', 'Aktuell keine Wiederholungen fällig')
              : studyMode === 'free_practice' && totalCardsInQueue === 0
              ? t3(lang, 'No Sentences Match Your Practice Filters', '필터 조건에 맞는 문장이 없습니다', 'Keine Sätze passen zu deinen Filtern')
              : t3(lang, 'Session Complete (修練完了)', '세션 완료 (修練完了)', 'Sitzung abgeschlossen (修練完了)')}
          </h2>

          <p className="relative z-10 mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
            {studyMode === 'daily_review' && completedCount === 0
              ? t3(
                  lang,
                  'No cards remain in this review batch. Other due reviews may still be available in Review Studio.',
                  '현재 복습 묶음에 남은 항목이 없습니다. 복습 스튜디오에서 다른 예정 복습을 확인하세요.',
                  'In dieser Sitzung sind keine Karten mehr übrig. Weitere fällige Karten findest du im Wiederholungsstudio.'
                )
              : studyMode === 'free_practice' && totalCardsInQueue === 0
              ? t3(
                  lang,
                  'Try broadening your level, unit, status, or favorites filter in Study Options to practice sentences.',
                  '학습 옵션에서 레벨, 단원, 상태 또는 즐겨찾기 필터를 넓혀 문장을 연습해 보세요.',
                  'Erweitere Level-, Einheits-, Status- oder Favoritenfilter in den Lernoptionen, um Sätze zu üben.'
                )
              : t3(
                  lang,
                  `Great work! You completed ${completedCount} ${completedCount === 1 ? 'sentence' : 'sentences'} in this session.`,
                  `훌륭합니다! 이번 세션에서 ${completedCount}개 문장을 완료했습니다.`,
                  `Großartig! Du hast in dieser Sitzung ${completedCount} ${completedCount === 1 ? 'Satz' : 'Sätze'} abgeschlossen.`
                )}
          </p>

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
            {studyMode !== 'learn_new' && (
              <button
                type="button"
                onClick={() => switchStudyMode('learn_new')}
                className="px-5 py-2.5 bg-[#C83E2B] hover:bg-[#B03221] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t3(lang, 'Learn New Sentences', '새 문장 학습하기', 'Neue Sätze lernen')}
              </button>
            )}

            {studyMode === 'learn_new' && (
              <button
                type="button"
                onClick={() =>
                  buildQueue(
                    'learn_new',
                    selectedLevel,
                    selectedUnitId,
                    sessionLimit,
                    practiceFilters
                  )
                }
                className="px-5 py-2.5 bg-[#C83E2B] hover:bg-[#B03221] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t3(
                  lang,
                  `Study Next ${sessionLimit} Sentences`,
                  `다음 ${sessionLimit}개 문장 학습`,
                  `Nächste ${sessionLimit} Sätze lernen`
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => switchStudyMode('free_practice')}
              className="px-5 py-2.5 bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#E5DEC9] dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {t3(lang, 'Free Practice', '자유 연습', 'Freies Üben')}
            </button>

            <button
              type="button"
              onClick={onNavigateToCurriculum}
              className="px-5 py-2.5 bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#E5DEC9] dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {t3(lang, 'Browse Curriculum Units', '커리큘럼 단원 둘러보기', 'Lehrplan-Einheiten ansehen')}
            </button>
            <ReturnToPlan/>
          </div>
        </div>
      )}

      {/* Character & Vocabulary Inspector Modal */}
      <CharacterPopover
        data={inspectorData}
        onClose={() => setInspectorData(null)}
        audioSpeed={appState.settings.audioSpeed}
        preferredVoiceURI={appState.settings.preferredVoiceURI}
        uiLanguage={lang}
        contextSentence={currentSentence?.japanese}
        assistedDuringExercise={Boolean(currentSentence && !hasRevealedOnce)}
        sessionId={sessionIdRef.current}
        occurrenceKey={
          currentSentence ? `${currentIndex}:${currentSentence.id}` : undefined
        }
        onReferenceAccess={(notice) => {
          if (currentSentence && !hasRevealedOnce) {
            recordCardAssistance(notice.reason);
          }
        }}
      />

      {/* Keyboard Shortcuts Modal */}
      <ShortcutModal
        isOpen={showShortcutModal}
        onClose={() => setShowShortcutModal(false)}
        uiLanguage={lang}
        swipeGradingEnabled={Boolean(appState.settings.swipeGradingEnabled)}
      />
    </div>
  );
};
