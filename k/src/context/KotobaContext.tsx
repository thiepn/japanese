import type { VocabularyImportResult } from '../storage/vocabImport';
import type { ExerciseItem } from '../types/study';
import type { LessonStyle } from "../engine/lessonMix";
import { retainProgress } from '../engine/lessonRevision';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  CEFRLevel,
  ComparisonGroup,
  ContentManifest,
  CurriculumData,
  IntelligencePack,
  KanjiEntry,
  LexicalEntry,
  V4CollocationPack,
  V4ImmersionSeriesPack,
  V4ScenarioPack,
  V4SpecializedPack,
} from '../types/content';
import type {
  AssessmentRecord,
  AssistanceFlags,
  ConfusionRecord,
  ContentIssueFlag,
  CustomLexicalEntry,
  DocumentTokenOverride,
  EvidenceClass,
  ExerciseAttempt,
  FamiliarityLevel,
  FSRSRatingName,
  GameResultRecord,
  LearnerPreferences,
  LearningGoalPreset,
  LessonProgressRecord,
  MemoryTarget,
  PathwayCheckpointResult,
  PersonalCorrectionRecord,
  PersonalDeck,
  PersonalNote,
  ReviewEvent,
  SavedPersonalText,
  SmartCollection,
  StudySessionCheckpoint,
  TargetAbility,
} from '../types/learner';
import { appendRecentLookup } from '../engine/qolHelpers';
import {
  type FullLearnerSnapshot,
  createDefaultPreferences,
} from '../storage/db';
import {
  createStandaloneIndexedDbRepository,
  type KotobaLearnerRepository,
} from '../storage/repository';
import { contentService } from '../services/contentLoader';
import {
  createStandaloneAudioPort,
  setHostAudioPort,
  type AudioStatusInfo,
} from '../services/audioService';
import { applyFSRSReview, createNewMemoryTarget, SCHEDULER_VERSION, toLocalDateString } from '../engine/fsrsEngine';
import { buildAdaptiveDailyPlan, getProfileAbilities, type AdaptiveDailyPlan } from '../engine/planner';
import { computeHonestAnalytics, type HonestAnalyticsSummary } from '../engine/analytics';
import { buildMemoryTargetId } from '../engine/evidence';
import { migrateLearnerStateForContentVersion } from '../engine/migration';
import type { KotobaBackupPayload } from '../engine/backup';
import { type TranslationBundle } from '../i18n/translations';
import type {
  AudioPort,
  DailyRecommendationCandidate,
  EvidenceSink,
  HostThemeBinding,
  LocalizationPort,
  NavigationPort,
  NavigationRequest,
  NavigationResult,
  UiLanguage,
} from '../contracts/unifiedContract';
import {
  attemptToUnifiedLearningEvidenceEvent,
  toUnifiedLearningEvidenceEvent,
} from '../convergence/evidenceAdapter';
import {
  buildKotobaDailyRecommendations,
  resolveNavigationRequest,
} from '../convergence/routeRegistry';
import { resolveKotobaLanguageContext } from '../convergence/localizationAdapter';

const CONTENT_VERSION_STORAGE_KEY = 'kotoba-content-version-v2';

export interface KotobaHostBindings {
  /** When true, avoids mutating document.documentElement and scopes styles inside .kotoba-module-root */
  embedded?: boolean;
  originalWorkspace?: boolean;
  /** Replaceable persistence repository (defaults to standalone IndexedDB `kotoba-academy-db`) */
  repository?: KotobaLearnerRepository;
  /** Replaceable audio service port (defaults to lazy browser Web Speech API adapter) */
  audio?: AudioPort;
  /** Host navigation handler for typed NavigationRequest delegation */
  navigation?: NavigationPort;
  /** Host localization provider supporting `en` | `ko` | `de` */
  localization?: LocalizationPort;
  /** Host theme override (mode, jpTextScale, shared CSS variables) */
  theme?: HostThemeBinding;
  /** Host callback receiving unified LearningEvidenceEvent envelopes */
  evidenceSink?: EvidenceSink;
  /** Optional asset base URL override for Kotoba static JSON packs */
  contentBaseUrl?: string;
  /** When true, prevents Kotoba from writing/purging Cache API buckets */
  disableCacheManagement?: boolean;
  /** When true, prevents Kotoba from modifying document.documentElement classes/attributes */
  disableDocumentSideEffects?: boolean;
  /** Initial standalone tab when mounting */
  initialTab?: NavTab;
}

export type NavTab = 'today' | 'academy' | 'dictionary' | 'immersion' | 'practice' | 'settings';

export interface ActiveStudyLaunch {
  mode: StudySessionCheckpoint['mode'];
  titleEn: string;
  titleKo: string;
  lessonId?: string;
  entityType?: 'lexeme' | 'kanji' | 'mixed';
  entryIds?: string[];
  kanjiIds?: string[];
  targets?: MemoryTarget[];
  practiceOnly?: boolean;
  practiceItems?: ExerciseItem[];
  resumeSessionId?: string;
  lessonStyle?: LessonStyle;
}

interface KotobaContextValue {
  ready: boolean;
  loadError: string | null;
  storageError: string | null;
  clearStorageError: () => void;

  // Content
  manifest: ContentManifest | null;
  curriculum: CurriculumData | null;
  kanjiList: KanjiEntry[];
  relations: ComparisonGroup[];
  intelligence: IntelligencePack | null;
  v4Collocations: V4CollocationPack | null;
  v4Scenarios: V4ScenarioPack | null;
  v4Specialized: V4SpecializedPack | null;
  v4ImmersionSeries: V4ImmersionSeriesPack | null;
  ensureV4Collocations: () => Promise<V4CollocationPack>;
  ensureV4Scenarios: () => Promise<V4ScenarioPack>;
  ensureV4Specialized: () => Promise<V4SpecializedPack>;
  ensureV4ImmersionSeries: () => Promise<V4ImmersionSeriesPack>;
  loadedLevels: Set<CEFRLevel>;
  ensureLevelLoaded: (level: CEFRLevel) => Promise<LexicalEntry[]>;
  getLexemeById: (id: string) => LexicalEntry | undefined;

  // Learner State
  preferences: LearnerPreferences;
  updatePreferences: (patch: Partial<LearnerPreferences>) => Promise<void>;
  memoryTargets: MemoryTarget[];
  reviewEvents: ReviewEvent[];
  attempts: ExerciseAttempt[];
  confusions: ConfusionRecord[];
  lessonProgress: LessonProgressRecord[];
  sessions: StudySessionCheckpoint[];
  assessments: AssessmentRecord[];
  gameResults: GameResultRecord[];
  personalDecks: PersonalDeck[];
  personalNotes: PersonalNote[];
  customVocab: CustomLexicalEntry[];
  savedTexts: SavedPersonalText[];
  contentFlags: ContentIssueFlag[];

  // Derived engines
  t: TranslationBundle;
  plan: AdaptiveDailyPlan;
  analytics: HonestAnalyticsSummary;
  audioAvailable: boolean;
  audioStatus: AudioStatusInfo;

  // Navigation & Study launcher
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  activeStudy: ActiveStudyLaunch | null;
  launchStudy: (launch: ActiveStudyLaunch) => void;
  closeStudy: () => void;
  inspectedWordId: string | null;
  setInspectedWordId: (id: string | null) => void;
  inspectedKanjiLiteral: string | null;
  setInspectedKanjiLiteral: (lit: string | null) => void;
  wordFamilyTargetId: string | null;
  openWordFamilyFor: (lexemeId: string) => void;
  clearWordFamilyTarget: () => void;

  // Transactional actions
  commitScheduledReview: (params: {
    entityType: 'lexeme' | 'kanji';
    entityId: string;
    ability: TargetAbility;
    senseIndex?: number;
    rating: FSRSRatingName;
    countsAsIndependent?: boolean;
    evidenceClass?: EvidenceClass;
    assistanceFlags?: AssistanceFlags;
    sessionId: string;
    exerciseFamily: string;
    evaluationMethod: ReviewEvent['evaluationMethod'];
    outcome: ReviewEvent['outcome'];
    hintUsed?: string;
    hintDisclosedAnswer: boolean;
    recentRelatedExposure: boolean;
    submittedAnswer?: string;
    expectedAnswer?: string;
    confusedWithEntityId?: string;
    durationMs: number;
    reviewActionId?: string;
    sessionCheckpoint?: StudySessionCheckpoint;
  }) => Promise<{ committed: boolean; eventId?: string; staleConflict?: boolean }>;
  recordNonScheduledAttempt: (attempt: ExerciseAttempt, confusedWithEntityId?: string, failOnError?:boolean) => Promise<void>;
  undoLastReview: (eventId: string) => Promise<{ undone: boolean; reason?: string }>;
  toggleTargetSuspend: (targetId: string) => Promise<void>;
  activateEntityForStudy: (entityType: 'lexeme' | 'kanji', entityId: string, senseIndex?: number) => Promise<void>;
  markLessonProgress: (record: LessonProgressRecord) => Promise<void>;
  saveSessionCheckpoint: (cp: StudySessionCheckpoint) => Promise<void>;
  recordAssessmentResult: (rec: AssessmentRecord) => Promise<void>;
  recordGameResult: (rec: GameResultRecord) => Promise<void>;
  upsertPersonalDeck: (deck: PersonalDeck) => Promise<void>;
  removePersonalDeck: (deckId: string) => Promise<void>;
  addItemToDeck: (deckId: string, itemId: string, encounterContext?: { text: string; sourceTitle?: string }) => Promise<void>;
  upsertPersonalNote: (note: PersonalNote) => Promise<void>;
  addCustomVocab: (entry: CustomLexicalEntry, deckId?: string) => Promise<void>;
  importVocabulary: (deckId: string, canonicalIds: string[], entries: CustomLexicalEntry[], enroll: boolean) => Promise<VocabularyImportResult>;
  upsertSavedText: (text: SavedPersonalText) => Promise<void>;
  removeSavedText: (id: string) => Promise<void>;
  submitContentFlag: (flag: Omit<ContentIssueFlag, 'id' | 'createdAt'>) => Promise<void>;
  restoreFromBackup: (payload: KotobaBackupPayload) => Promise<void>;
  resetAllLocalData: () => Promise<void>;
  refreshFromStorage: () => Promise<FullLearnerSnapshot | null>;

  // V3 Lexical Intelligence helpers
  setActiveGoalPreset: (preset: LearningGoalPreset) => Promise<void>;
  recordFamiliarityCheck: (entityId: string, level: FamiliarityLevel) => Promise<void>;
  toggleIgnoreLexeme: (entityId: string) => Promise<void>;
  incrementReadingEncounters: (lexemeIds: string[]) => Promise<void>;
  mineVocabularyFromReader: (params: {
    lexemeId: string;
    deckId?: string;
    contextSentence?: string;
    sourceTitle?: string;
    enrollInStudy?: boolean;
    senseIndex?: number;
  }) => Promise<void>;
  saveSmartCollection: (col: SmartCollection) => Promise<void>;
  deleteSmartCollection: (id: string) => Promise<void>;
  saveDocumentTokenOverride: (docId: string, override: DocumentTokenOverride) => Promise<void>;

  // V4 Lexical Depth & Fluency helpers (strictly learner-owned, separate from canonical content)
  addPersonalCorrection: (rec: Omit<PersonalCorrectionRecord, 'id' | 'createdAt'>) => Promise<void>;
  removePersonalCorrection: (id: string) => Promise<void>;
  markSeriesEpisodeDone: (seriesId: string, episodeId: string) => Promise<void>;
  markBranchingDone: (branchingId: string) => Promise<void>;
  toggleExpressionBookmark: (expressionId: string) => Promise<void>;
  recordPathwayCheckpoint: (result: PathwayCheckpointResult) => Promise<void>;

  // QoL Ergonomics & Workspace helpers
  zenMode: boolean;
  setZenMode: (v: boolean) => void;
  toggleZenMode: () => void;
  buryTargetForToday: (targetId: string) => Promise<void>;
  clearRecentLookups: () => Promise<void>;

  // Retention Upgrade helpers
  markLeechRescued: (targetId: string) => Promise<void>;
  practiceLabTarget: { subTab: string; focusLexemeId?: string } | null;
  openPracticeLab: (subTab: string, focusLexemeId?: string) => void;
  clearPracticeLabTarget: () => void;

  // Pre-Convergence Host Interoperability helpers
  isEmbedded: boolean;
  activeRepository: KotobaLearnerRepository;
  resolvedUiLanguage: UiLanguage;
  languageFallbackNotice: string | null;
  dailyRecommendations: DailyRecommendationCandidate[];
  dispatchNavigation: (request: NavigationRequest) => Promise<NavigationResult>;
}

const KotobaContext = createContext<KotobaContextValue | null>(null);

const defaultStandaloneRepository = createStandaloneIndexedDbRepository();
const defaultStandaloneAudioPort = createStandaloneAudioPort();

export const KotobaProvider: React.FC<{
  children: React.ReactNode;
  host?: KotobaHostBindings;
}> = ({ children, host }) => {
  const repository = host?.repository || defaultStandaloneRepository;
  const audioPort = host?.audio || defaultStandaloneAudioPort;
  const isEmbedded = Boolean(host?.embedded);
  const disableDocumentSideEffects = Boolean(host?.disableDocumentSideEffects || (host?.embedded && !host?.originalWorkspace));
  const [hostUiLang, setHostUiLang] = useState<UiLanguage | undefined>(() =>
    host?.localization?.getUiLanguage()
  );

  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);

  const [manifest, setManifest] = useState<ContentManifest | null>(null);
  const [curriculum, setCurriculum] = useState<CurriculumData | null>(null);
  const [kanjiList, setKanjiList] = useState<KanjiEntry[]>([]);
  const [relations, setRelations] = useState<ComparisonGroup[]>([]);
  const [intelligence, setIntelligence] = useState<IntelligencePack | null>(null);
  const [v4Collocations, setV4Collocations] = useState<V4CollocationPack | null>(null);
  const [v4Scenarios, setV4Scenarios] = useState<V4ScenarioPack | null>(null);
  const [v4Specialized, setV4Specialized] = useState<V4SpecializedPack | null>(null);
  const [v4ImmersionSeries, setV4ImmersionSeries] = useState<V4ImmersionSeriesPack | null>(null);
  const [loadedLevels, setLoadedLevels] = useState<Set<CEFRLevel>>(new Set());
  const [vocabVersion, setVocabVersion] = useState(0);

  const [preferences, setPreferences] = useState<LearnerPreferences>(createDefaultPreferences());
  const [memoryTargets, setMemoryTargets] = useState<MemoryTarget[]>([]);
  const [reviewEvents, setReviewEvents] = useState<ReviewEvent[]>([]);
  const [attempts, setAttempts] = useState<ExerciseAttempt[]>([]);
  const [confusions, setConfusions] = useState<ConfusionRecord[]>([]);
  const [lessonProgress, setLessonProgress] = useState<LessonProgressRecord[]>([]);
  const [sessions, setSessions] = useState<StudySessionCheckpoint[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [gameResults, setGameResults] = useState<GameResultRecord[]>([]);
  const [personalDecks, setPersonalDecks] = useState<PersonalDeck[]>([]);
  const [personalNotes, setPersonalNotes] = useState<PersonalNote[]>([]);
  const [customVocab, setCustomVocab] = useState<CustomLexicalEntry[]>([]);
  const [savedTexts, setSavedTexts] = useState<SavedPersonalText[]>([]);
  const [contentFlags, setContentFlags] = useState<ContentIssueFlag[]>([]);

  const [activeTab, setActiveTab] = useState<NavTab>(host?.initialTab || 'today');
  const previousRouteHost=React.useRef(host)
  React.useLayoutEffect(()=>{
    if(previousRouteHost.current===host)return
    previousRouteHost.current=host
    setInspectedWordIdRaw(null)
    setInspectedKanjiLiteralRaw(null)
    if(host?.initialTab)setActiveTab(host.initialTab)
  },[host]);
  const [activeStudy, setActiveStudy] = useState<ActiveStudyLaunch | null>(null);
  const [inspectedWordId, setInspectedWordIdRaw] = useState<string | null>(null);
  const [inspectedKanjiLiteral, setInspectedKanjiLiteralRaw] = useState<string | null>(null);
  const [wordFamilyTargetId, setWordFamilyTargetId] = useState<string | null>(null);
  const [practiceLabTarget, setPracticeLabTarget] = useState<{ subTab: string; focusLexemeId?: string } | null>(null);
  const [zenMode, setZenMode] = useState(false);
  const [audioStatus, setAudioStatus] = useState<AudioStatusInfo>(() => {
    const st = audioPort.getStatus();
    return {
      status: st.status,
      hasJapaneseVoice: st.hasJapaneseVoice,
      voiceName: st.voiceName,
      voiceCount: st.voiceCount,
    };
  });
  const audioAvailable = audioStatus.hasJapaneseVoice;

  // Bind optional host AudioPort override and host localization listener
  useEffect(() => {
    if (host?.audio) {
      setHostAudioPort(host.audio);
      return () => setHostAudioPort(null);
    }
    return undefined;
  }, [host?.audio]);

  useEffect(() => {
    if (!host?.localization) {
      setHostUiLang(undefined);
      return undefined;
    }
    setHostUiLang(host.localization.getUiLanguage());
    if (host.localization.subscribe) {
      return host.localization.subscribe((nextLang) => setHostUiLang(nextLang));
    }
    return undefined;
  }, [host?.localization]);

  const refreshFromStorage = useCallback(async () => {
    try {
      const snap = await repository.loadFullState();
      // Honor ?autostart=1 for automated testability without bypassing onboarding for normal users
      const params =
        typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      if ((params?.get('autostart') === '1' || (isEmbedded&&!host?.originalWorkspace)) && !snap.preferences.onboardingCompleted) {
        const autoPref = { ...snap.preferences, onboardingCompleted: true };
        await repository.savePreferences(autoPref);
        setPreferences(autoPref);
      } else {
        setPreferences({...snap.preferences,uiLanguage:host?.localization?.getUiLanguage()??snap.preferences.uiLanguage});
      }
      setMemoryTargets(snap.memoryTargets);
      setReviewEvents(snap.reviewEvents);
      setAttempts(snap.exerciseAttempts);
      setConfusions(snap.confusions);
      setLessonProgress(snap.lessonProgress);
      setSessions(snap.studySessions);
      setAssessments(snap.assessments);
      setGameResults(snap.gameResults);
      setPersonalDecks(snap.personalDecks);
      setPersonalNotes(snap.personalNotes);
      setCustomVocab(snap.customVocab);
      setSavedTexts(snap.savedTexts);
      setContentFlags(snap.contentFlags);
      return snap;
    } catch (err) {
      setStorageError(err instanceof Error ? err.message : 'Failed to access IndexedDB local storage.');
      return null;
    }
  }, [isEmbedded, repository]);

  const ensureLevelLoaded = useCallback(async (level: CEFRLevel) => {
    const entries = await contentService.loadVocabLevel(level);
    setLoadedLevels((prev) => {
      if (prev.has(level)) return prev;
      const next = new Set(prev);
      next.add(level);
      return next;
    });
    setVocabVersion((v) => v + 1);
    return entries;
  }, []);

  // Initial bootstrap: configure optional host content baseUrl/cache guard, load core packs,
  // and run deterministic content-version migration if the learner state came from an older contentVersion.
  useEffect(() => {
    let mounted = true;
    if (host?.contentBaseUrl !== undefined || host?.disableCacheManagement !== undefined || isEmbedded) {
      contentService.configure({
        baseUrl: host?.contentBaseUrl,
        manageCaches: host?.disableCacheManagement ? false : !isEmbedded,
      });
    }
    (async () => {
      try {
        const [[core], snap] = await Promise.all([contentService.prepareStudyCore(), refreshFromStorage()]);
        if (!mounted) return;
        setManifest(core.manifest);
        setCurriculum(core.curriculum);
        setKanjiList(core.kanji);
        setRelations(core.relations);
        setIntelligence(core.intelligence);

        // Deterministic Content-Version Migration check
        try {
          const prevVersion = isEmbedded ? null : window.localStorage?.getItem(CONTENT_VERSION_STORAGE_KEY);
          const curVersion = core.manifest.contentVersion;
          if (prevVersion && prevVersion !== curVersion && snap) {
            const report = migrateLearnerStateForContentVersion({
              fromVersion: prevVersion,
              toVersion: curVersion,
              targets: snap.memoryTargets,
              decks: snap.personalDecks,
              notes: snap.personalNotes,
            });
            if (
              report.summary.remappedCount > 0 ||
              report.summary.archivedSplitCount > 0 ||
              report.summary.retiredCount > 0
            ) {
              for (const t of report.migratedTargets) await repository.upsertMemoryTarget(t);
              for (const d of report.migratedDecks) await repository.savePersonalDeck(d);
              for (const n of report.migratedNotes) await repository.savePersonalNote(n);
              if (mounted) {
                setMemoryTargets(report.migratedTargets);
                setPersonalDecks(report.migratedDecks);
                setPersonalNotes(report.migratedNotes);
              }
            }
          }
          if (!isEmbedded) {
            window.localStorage?.setItem(CONTENT_VERSION_STORAGE_KEY, curVersion);
          }
        } catch {
          // Non-fatal if localStorage is unavailable
        }

        await ensureLevelLoaded('A1');
        if (!mounted) return;
        setReady(true);
      } catch (err) {
        if (!mounted) return;
        setLoadError(err instanceof Error ? err.message : 'Failed to load Kotoba content packs.');
        setReady(true);
      }
    })();

    const unsubSync = repository.subscribeCrossTabUpdates(() => {
      refreshFromStorage();
    });

    const unsubAudio = audioPort.subscribeVoiceChanges((nextStatus) => {
      if (mounted) {
        setAudioStatus({
          status: nextStatus.status,
          hasJapaneseVoice: nextStatus.hasJapaneseVoice,
          voiceName: nextStatus.voiceName,
          voiceCount: nextStatus.voiceCount,
        });
      }
    });
    const curAudio = audioPort.getStatus();
    setAudioStatus({
      status: curAudio.status,
      hasJapaneseVoice: curAudio.hasJapaneseVoice,
      voiceName: curAudio.voiceName,
      voiceCount: curAudio.voiceCount,
    });

    return () => {
      mounted = false;
      unsubSync();
      unsubAudio();
    };
  }, [audioPort, ensureLevelLoaded, host?.contentBaseUrl, host?.disableCacheManagement, isEmbedded, refreshFromStorage, repository]);

  const effectiveThemeMode = host?.theme?.mode || preferences.theme;
  const effectiveJpScale = host?.theme?.jpTextScale ?? preferences.jpTextScale ?? 1;
  const prefersDarkMedia =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const resolvedTheme =
    effectiveThemeMode === 'system'
      ? prefersDarkMedia
        ? 'dark'
        : 'light'
      : effectiveThemeMode;
  const resolvedIsDark = resolvedTheme === 'dark' || resolvedTheme === 'high-contrast';

  // Apply light/sepia/dark/high-contrast theme & Japanese text scale to <html> in standalone mode only
  useEffect(() => {
    if (disableDocumentSideEffects || typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.toggle('dark', resolvedIsDark);
    root.setAttribute('data-theme', resolvedTheme);
    root.style.setProperty('--jp-scale', String(effectiveJpScale));
    root.lang = hostUiLang || preferences.uiLanguage;
  }, [disableDocumentSideEffects, effectiveJpScale, hostUiLang, preferences.uiLanguage, resolvedIsDark, resolvedTheme]);

  // Sync preferred Japanese TTS voice URI whenever preferences update
  useEffect(() => {
    audioPort.setPreferredVoiceURI(preferences.preferredVoiceURI);
    const curAudio = audioPort.getStatus();
    setAudioStatus({
      status: curAudio.status,
      hasJapaneseVoice: curAudio.hasJapaneseVoice,
      voiceName: curAudio.voiceName,
      voiceCount: curAudio.voiceCount,
    });
  }, [audioPort, preferences.preferredVoiceURI]);

  // Ensure selected CEFR level pack is loaded whenever selection changes
  useEffect(() => {
    if (ready && preferences.selectedLevel) {
      ensureLevelLoaded(preferences.selectedLevel).catch(() => {});
    }
  }, [ready, preferences.selectedLevel, ensureLevelLoaded]);

  const updatePreferences = useCallback(
    async (patch: Partial<LearnerPreferences>) => {
      const next = { ...preferences, ...patch, updatedAt: new Date().toISOString() };
      setPreferences(next);
      try {
        await repository.savePreferences(next);
      } catch (err) {
        setStorageError(err instanceof Error ? err.message : 'Failed to save preferences.');
      }
    },
    [preferences, repository]
  );

  const getLexemeById = useCallback(
    (id: string): LexicalEntry | undefined => {
      void vocabVersion;
      const found = contentService.getAnyLexemeById(id);
      if (found) return found;
      const custom = customVocab.find((c) => c.id === id);
      if (custom) {
        return {
          id: custom.id,
          kanji: [custom.primaryForm],
          kana: [custom.primaryReading],
          primaryForm: custom.primaryForm,
          primaryReading: custom.primaryReading,
          common: false,
          senses: [{ index: 0, en: custom.en, ko: custom.ko, koGradable: true, pos: [custom.pos || 'custom'] }],
          topics: custom.tags,
          frequencyTier: 'reference',
          examples: custom.exampleJa
            ? [
                {
                  id: `ex:${custom.id}`,
                  ja: custom.exampleJa,
                  en: custom.exampleEn || '',
                  ko: custom.exampleKo || '',
                  source: 'kotoba-authored',
                },
              ]
            : [],
          constituentKanji: [],
          provenance: {
            source: 'User Custom Vocabulary',
            version: '2',
            license: 'User Owned',
            status: 'originally-authored',
          },
        };
      }
      return undefined;
    },
    [customVocab, vocabVersion]
  );

  const commitScheduledReview: KotobaContextValue['commitScheduledReview'] = useCallback(
    async (params) => {
      const now = new Date();
      const targetId = buildMemoryTargetId(params.entityType, params.entityId, params.ability, params.senseIndex ?? 0);
      const existing = memoryTargets.find((m) => m.id === targetId);
      const baseTarget =
        existing ||
        createNewMemoryTarget({
          entityType: params.entityType,
          entityId: params.entityId,
          ability: params.ability,
          senseIndex: params.senseIndex ?? 0,
          now,
        });

      const countsAsIndependent = params.countsAsIndependent ?? true;
      const { updatedTarget, prevCard, nextCard } = applyFSRSReview(
        baseTarget,
        params.rating,
        preferences.desiredRetention,
        now,
        countsAsIndependent
      );

      const eventId = params.reviewActionId ?? ['rev',params.sessionId,targetId,params.exerciseFamily,
        params.sessionCheckpoint?.currentIndex??baseTarget.revision,
        reviewEvents.filter(e=>e.sessionId===params.sessionId&&e.targetId===targetId&&e.undoneByEventId).length
      ].join('/');
      const localDate = toLocalDateString(now);

      const reviewEvent: ReviewEvent = {
        eventId,
        targetId,
        timestamp: now.toISOString(),
        localDate,
        sessionId: params.sessionId,
        exerciseFamily: params.exerciseFamily,
        testedAbility: params.ability,
        evidenceClass: params.evidenceClass,
        evaluationMethod: params.evaluationMethod,
        outcome: params.outcome,
        hintUsed: params.hintUsed,
        hintDisclosedAnswer: params.hintDisclosedAnswer,
        assistanceFlags: params.assistanceFlags,
        countsAsIndependent,
        recentRelatedExposure: params.recentRelatedExposure,
        rating: params.rating,
        prevCard,
        nextCard,
        prevRevision: baseTarget.revision,
        nextRevision: updatedTarget.revision,
        schedulerVersion: SCHEDULER_VERSION,
        contentVersion: manifest?.contentVersion || '2026.12.2',
      };

      const attempt: ExerciseAttempt = {
        id: `att-${eventId}`,
        timestamp: now.toISOString(),
        localDate,
        sessionId: params.sessionId,
        entityType: params.entityType,
        entityId: params.entityId,
        exerciseFamily: params.exerciseFamily,
        senseIndex: params.senseIndex,
        independentPractice: params.countsAsIndependent,
        testedAbility: params.ability,
        evidenceKind: 'direct',
        evidenceClass: params.evidenceClass,
        scheduledEligible: true,
        outcome: params.outcome,
        submittedAnswer: params.submittedAnswer,
        expectedAnswer: params.expectedAnswer,
        hintUsed: params.hintUsed,
        assistanceFlags: params.assistanceFlags,
        durationMs: params.durationMs,
      };

      let confusion: ConfusionRecord | undefined;
      if (params.outcome === 'incorrect' && params.confusedWithEntityId) {
        const pairKey = [params.entityId, params.confusedWithEntityId].sort().join('|');
        const prevC = confusions.find((c) => c.id === pairKey);
        confusion = {
          id: pairKey,
          targetEntityId: params.entityId,
          confusedWithEntityId: params.confusedWithEntityId,
          entityType: params.entityType,
          occurrences: (prevC?.occurrences || 0) + 1,
          resolvedCount: prevC?.resolvedCount || 0,
          lastOccurredAt: now.toISOString(),
          lastResolvedAt: prevC?.lastResolvedAt,
        };
      }

      try {
        const res = await repository.commitReviewTransaction({
          updatedTarget,
          expectedPrevRevision: baseTarget.revision,
          reviewEvent,
          attempt,
          confusion,
          sessionCheckpoint: params.sessionCheckpoint,
        });

        if (res.staleConflict) {
          await refreshFromStorage();
          setStorageError('Target was updated in another tab. State refreshed to protect your review history.');
          return { committed: false, staleConflict: true };
        }
        if (res.committed) {
          setMemoryTargets((prev) => {
            const idx = prev.findIndex((m) => m.id === updatedTarget.id);
            if (idx === -1) return [...prev, updatedTarget];
            const next = [...prev];
            next[idx] = updatedTarget;
            return next;
          });
          setReviewEvents((prev) => [...prev, reviewEvent]);
          setAttempts((prev) => [...prev, attempt]);
          if (confusion) {
            setConfusions((prev) => {
              const idx = prev.findIndex((c) => c.id === confusion!.id);
              if (idx === -1) return [...prev, confusion!];
              const next = [...prev];
              next[idx] = confusion!;
              return next;
            });
          }
          if (params.sessionCheckpoint) {
            setSessions((prev) => {
              const idx = prev.findIndex((s) => s.sessionId === params.sessionCheckpoint!.sessionId);
              if (idx === -1) return [...prev, params.sessionCheckpoint!];
              const next = [...prev];
              next[idx] = params.sessionCheckpoint!;
              return next;
            });
          }
          if (host?.evidenceSink) {
            Promise.resolve(
              host.evidenceSink(toUnifiedLearningEvidenceEvent(reviewEvent, updatedTarget))
            ).catch(() => {});
          }
        }
        return { committed: res.committed, eventId };
      } catch (err) {
        setStorageError(
          err instanceof Error
            ? `Failed to persist review: ${err.message}`
            : 'Storage write failed — review was not saved.'
        );
        return { committed: false };
      }
    },
    [confusions, host, manifest?.contentVersion, memoryTargets, reviewEvents, preferences.desiredRetention, refreshFromStorage, repository]
  );

  const recordNonScheduledAttempt = useCallback(
    async (attempt: ExerciseAttempt, confusedWithEntityId?: string, failOnError=false) => {
      let confusion: ConfusionRecord | undefined;
      if (attempt.outcome === 'incorrect' && confusedWithEntityId) {
        const pairKey = [attempt.entityId, confusedWithEntityId].sort().join('|');
        const prevC = confusions.find((c) => c.id === pairKey);
        confusion = {
          id: pairKey,
          targetEntityId: attempt.entityId,
          confusedWithEntityId,
          entityType: attempt.entityType,
          occurrences: (prevC?.occurrences || 0) + 1,
          resolvedCount: prevC?.resolvedCount || 0,
          lastOccurredAt: attempt.timestamp,
          lastResolvedAt: prevC?.lastResolvedAt,
        };
      }
      try {
        await repository.recordAttemptOnly(attempt, confusion);
        setAttempts((prev) => [...prev, attempt]);
        if (confusion) {
          setConfusions((prev) => {
            const idx = prev.findIndex((c) => c.id === confusion!.id);
            return idx === -1 ? [...prev, confusion!] : prev.map((c, i) => (i === idx ? confusion! : c));
          });
        }
        if (host?.evidenceSink) {
          Promise.resolve(
            host.evidenceSink(
              attemptToUnifiedLearningEvidenceEvent(attempt, {
                contentVersion: manifest?.contentVersion || '2026.12.4',
              })
            )
          ).catch(() => {});
        }
      } catch (err) {
        setStorageError(err instanceof Error ? err.message : 'Failed to save attempt.');
        if(failOnError)throw err;
      }
    },
    [confusions, host, manifest?.contentVersion, repository]
  );

  const undoLastReview = useCallback(
    async (eventId: string) => {
      const res = await repository.undoReviewTransaction(eventId);
      if (res.undone) {
        await refreshFromStorage();
      }
      return res;
    },
    [refreshFromStorage, repository]
  );

  const toggleTargetSuspend = useCallback(
    async (targetId: string) => {
      const target = memoryTargets.find((m) => m.id === targetId);
      if (!target) return;
      const updated = { ...target, suspended: !target.suspended, updatedAt: new Date().toISOString() };
      await repository.upsertMemoryTarget(updated);
      setMemoryTargets((prev) => prev.map((m) => (m.id === targetId ? updated : m)));
    },
    [memoryTargets, repository]
  );

  /**
   * Activates ALL relevant abilities for the learner's active profile (V2 fix for Defect #24:
   * previously only activated abilities[0]!). Skips vocab-listening when no ja-JP voice exists.
   */
  const activateEntityForStudy = useCallback(
    async (entityType: 'lexeme' | 'kanji', entityId: string, requestedSense?: number) => {
      const entry = entityType==='lexeme' ? contentService.getAnyLexemeById(entityId) : undefined;
      const senseIndex = requestedSense ?? entry?.instructionSense ?? 0;
      if (entry && !entry.senses.some(s=>s.index===senseIndex)) throw Error('Unknown lexical sense');
      const profileAbilities = getProfileAbilities(preferences.learningProfile, preferences.handwritingEnabled).filter(
        (a) => {
          if (entityType === 'lexeme') {
            if (!a.startsWith('vocab-')) return false;
            if (a === 'vocab-listening' && !audioAvailable) return false;
            return true;
          }
          return a.startsWith('kanji-');
        }
      );

      const abilitiesToActivate: TargetAbility[] =
        profileAbilities.length > 0
          ? profileAbilities
          : [entityType === 'lexeme' ? 'vocab-meaning' : 'kanji-meaning'];

      const existingIds = new Set(memoryTargets.map((m) => m.id));
      const newlyCreated: MemoryTarget[] = [];

      for (const ability of abilitiesToActivate) {
        const tid = buildMemoryTargetId(entityType, entityId, ability, senseIndex);
        if (existingIds.has(tid)) continue;
        const target = createNewMemoryTarget({ entityType, entityId, ability, senseIndex });
        if(entityType==='lexeme'){
          const entry=contentService.getAnyLexemeById(entityId);
          const sense=entry?.senses.find(s=>s.index===senseIndex);
          if(sense){target.senseKind=sense.senseKind??(entry?.isReferencePromoted?'reference-aggregate':'curated');target.contentVersion=contentService.manifest?.contentVersion}
        }
        await repository.upsertMemoryTarget(target);
        existingIds.add(tid);
        newlyCreated.push(target);
      }

      if (newlyCreated.length > 0) {
        setMemoryTargets((prev) => [...prev, ...newlyCreated]);
      }
    },
    [audioAvailable, memoryTargets, preferences.handwritingEnabled, preferences.learningProfile, repository]
  );

  const markLessonProgress = useCallback(async (input: LessonProgressRecord) => {
    const record = retainProgress(input, lessonProgress.find(p=>p.lessonId===input.lessonId));
    await repository.saveLessonProgress(record);
    setLessonProgress((prev) => {
      const idx = prev.findIndex((l) => l.lessonId === record.lessonId);
      return idx === -1 ? [...prev, record] : prev.map((l, i) => (i === idx ? record : l));
    });
  }, [repository, lessonProgress]);

  const saveSessionCheckpoint = useCallback(async (cp: StudySessionCheckpoint) => {
    await repository.saveStudySession(cp);
    setSessions((prev) => {
      const idx = prev.findIndex((s) => s.sessionId === cp.sessionId);
      return idx === -1 ? [...prev, cp] : prev.map((s, i) => (i === idx ? cp : s));
    });
  }, [repository]);

  const recordAssessmentResult = useCallback(async (rec: AssessmentRecord) => {
    await repository.saveAssessment(rec);
    setAssessments((prev) => [...prev, rec]);
  }, [repository]);

  const recordGameResult = useCallback(async (rec: GameResultRecord) => {
    await repository.saveGameResult(rec);
    setGameResults((prev) => [...prev, rec]);
  }, [repository]);

  const upsertPersonalDeck = useCallback(async (deck: PersonalDeck) => {
    await repository.savePersonalDeck(deck);
    setPersonalDecks((prev) => {
      const idx = prev.findIndex((d) => d.id === deck.id);
      return idx === -1 ? [...prev, deck] : prev.map((d, i) => (i === idx ? deck : d));
    });
  }, [repository]);

  const removePersonalDeck = useCallback(async (deckId: string) => {
    await repository.deletePersonalDeckOnly(deckId);
    setPersonalDecks((prev) => prev.filter((d) => d.id !== deckId));
  }, [repository]);

  const upsertPersonalNote = useCallback(async (note: PersonalNote) => {
    await repository.savePersonalNote(note);
    setPersonalNotes((prev) => {
      const idx = prev.findIndex((n) => n.entityId === note.entityId);
      return idx === -1 ? [...prev, note] : prev.map((n, i) => (i === idx ? note : n));
    });
  }, [repository]);

  const addItemToDeck = useCallback(
    async (deckId: string, itemId: string, encounterContext?: { text: string; sourceTitle?: string }) => {
      const deck = personalDecks.find((d) => d.id === deckId) || personalDecks[0];
      if (!deck) return;
      if (!deck.itemIds.includes(itemId)) {
        const updated: PersonalDeck = {
          ...deck,
          itemIds: [...deck.itemIds, itemId],
          updatedAt: new Date().toISOString(),
        };
        await upsertPersonalDeck(updated);
      }
      if (encounterContext) {
        const existingNote = personalNotes.find((n) => n.entityId === itemId);
        const updatedNote: PersonalNote = existingNote
          ? {
              ...existingNote,
              encounterContexts: [
                ...existingNote.encounterContexts,
                { ...encounterContext, capturedAt: new Date().toISOString() },
              ],
              updatedAt: new Date().toISOString(),
            }
          : {
              entityId: itemId,
              entityType: itemId.startsWith('kanji:') ? 'kanji' : 'lexeme',
              note: '',
              bookmarked: true,
              favorite: false,
              tags: [],
              encounterContexts: [{ ...encounterContext, capturedAt: new Date().toISOString() }],
              updatedAt: new Date().toISOString(),
            };
        await upsertPersonalNote(updatedNote);
      }
    },
    [personalDecks, personalNotes, upsertPersonalDeck, upsertPersonalNote]
  );

  const addCustomVocab = useCallback(
    async (entry: CustomLexicalEntry, deckId?: string) => {
      await repository.saveCustomVocab(entry);
      setCustomVocab((prev) => [...prev, entry]);
      if (deckId) {
        await addItemToDeck(deckId, entry.id);
      }
    },
    [addItemToDeck, repository]
  );

  const importVocabulary = useCallback(async (deckId: string, canonicalIds: string[], entries: CustomLexicalEntry[], enroll: boolean) => {
    const targets: MemoryTarget[] = [];
    if (enroll) {
      const selected = getProfileAbilities(preferences.learningProfile, preferences.handwritingEnabled).filter(a=>a.startsWith('vocab-')&&(a!=='vocab-listening'||audioAvailable));
      const abilities: TargetAbility[] = selected.length ? selected : ['vocab-meaning'];
      for (const entityId of new Set([...canonicalIds,...entries.map(x=>x.id)])) {
        const entry = contentService.getAnyLexemeById(entityId), senseIndex = entry?.instructionSense ?? 0;
        for (const ability of abilities) {
          const target=createNewMemoryTarget({entityType:'lexeme',entityId,ability,senseIndex});
          const sense=entry?.senses.find(s=>s.index===senseIndex);
          if(sense){target.senseKind=sense.senseKind??(entry?.isReferencePromoted?'reference-aggregate':'curated');target.contentVersion=contentService.manifest?.contentVersion}
          targets.push(target);
        }
      }
    }
    const result=await repository.commitVocabularyImport({deckId,canonicalIds,customEntries:entries,targets});
    setPersonalDecks(prev=>prev.map(deck=>deck.id===result.deck.id?result.deck:deck));
    setCustomVocab(prev=>[...prev,...result.customEntries.filter(x=>!prev.some(y=>y.id===x.id))]);
    setMemoryTargets(prev=>[...prev,...result.targets.filter(x=>!prev.some(y=>y.id===x.id))]);
    return result;
  }, [repository, preferences.learningProfile, preferences.handwritingEnabled, audioAvailable]);

  const upsertSavedText = useCallback(async (text: SavedPersonalText) => {
    await repository.savePersonalText(text);
    setSavedTexts((prev) => {
      const idx = prev.findIndex((t) => t.id === text.id);
      return idx === -1 ? [...prev, text] : prev.map((t, i) => (i === idx ? text : t));
    });
  }, [repository]);

  const removeSavedText = useCallback(async (id: string) => {
    await repository.deletePersonalText(id);
    setSavedTexts((prev) => prev.filter((t) => t.id !== id));
  }, [repository]);

  const submitContentFlag = useCallback(async (flag: Omit<ContentIssueFlag, 'id' | 'createdAt'>) => {
    const full: ContentIssueFlag = {
      ...flag,
      id: `flag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    await repository.saveContentFlag(full);
    setContentFlags((prev) => [...prev, full]);
  }, [repository]);

  const restoreFromBackup = useCallback(
    async (payload: KotobaBackupPayload) => {
      await repository.restoreValidatedBackup(payload);
      await refreshFromStorage();
    },
    [refreshFromStorage, repository]
  );

  const resetAllLocalData = useCallback(async () => {
    await repository.resetAllData();
    await refreshFromStorage();
  }, [refreshFromStorage, repository]);

  const langCtx = useMemo(
    () =>
      resolveKotobaLanguageContext(
        preferences,
        hostUiLang
          ? { ...(host?.localization?.getPreferences?.() || {}), uiLanguage: hostUiLang }
          : host?.localization?.getPreferences?.()
      ),
    [host?.localization, hostUiLang, preferences]
  );
  const t = langCtx.translations;

  const plan = useMemo(
    () =>
      buildAdaptiveDailyPlan({
        preferences,
        targets: memoryTargets,
        confusions,
        lessonProgress,
        curriculum,
        audioAvailable,
      }),
    [preferences, memoryTargets, confusions, lessonProgress, curriculum, audioAvailable]
  );

  const dailyRecommendations = useMemo(
    () =>
      buildKotobaDailyRecommendations({
        plan,
        memoryTargets,
        contentVersion: manifest?.contentVersion || '2026.12.4',
      }),
    [manifest?.contentVersion, memoryTargets, plan]
  );

  const analytics = useMemo(
    () =>
      computeHonestAnalytics({
        targets: memoryTargets,
        reviewEvents,
        attempts,
        confusions,
        sessions,
        lessonProgress,
      }),
    [memoryTargets, reviewEvents, attempts, confusions, sessions, lessonProgress]
  );

  const launchStudy = useCallback((launch: ActiveStudyLaunch) => {
    setActiveStudy(launch);
  }, []);

  const closeStudy = useCallback(() => {
    audioPort.stop();
    setActiveStudy(null);
  }, [audioPort]);

  const openWordFamilyFor = useCallback((lexemeId: string) => {
    setInspectedWordId(null);
    setWordFamilyTargetId(lexemeId);
    setActiveTab('academy');
  }, []);

  const clearWordFamilyTarget = useCallback(() => {
    setWordFamilyTargetId(null);
  }, []);

  const setActiveGoalPreset = useCallback(
    async (preset: LearningGoalPreset) => {
      await updatePreferences({ activeGoalPreset: preset });
    },
    [updatePreferences]
  );

  /**
   * Honest Rapid Familiarity Triage: records self-reported familiarity WITHOUT fabricating
   * established FSRS states. Passive/active self-reports are flagged `needsVerification: true`.
   */
  const recordFamiliarityCheck = useCallback(
    async (entityId: string, level: FamiliarityLevel) => {
      const nextMap = {
        ...(preferences.familiarityMap || {}),
        [entityId]: {
          entityId,
          level,
          updatedAt: new Date().toISOString(),
          needsVerification: level === 'know-passively' || level === 'can-use-actively',
        },
      };
      const ignored = new Set(preferences.ignoredLexemeIds || []);
      if (level === 'ignore') ignored.add(entityId);
      else ignored.delete(entityId);
      await updatePreferences({
        familiarityMap: nextMap,
        ignoredLexemeIds: Array.from(ignored),
      });
    },
    [preferences.familiarityMap, preferences.ignoredLexemeIds, updatePreferences]
  );

  const toggleIgnoreLexeme = useCallback(
    async (entityId: string) => {
      const ignored = new Set(preferences.ignoredLexemeIds || []);
      if (ignored.has(entityId)) ignored.delete(entityId);
      else ignored.add(entityId);
      await updatePreferences({ ignoredLexemeIds: Array.from(ignored) });
    },
    [preferences.ignoredLexemeIds, updatePreferences]
  );

  const incrementReadingEncounters = useCallback(
    async (lexemeIds: string[]) => {
      if (lexemeIds.length === 0) return;
      const counts = { ...(preferences.readingEncounterCounts || {}) };
      for (const id of lexemeIds) {
        counts[id] = (counts[id] || 0) + 1;
      }
      await updatePreferences({ readingEncounterCounts: counts });
    },
    [preferences.readingEncounterCounts, updatePreferences]
  );

  /**
   * Mines a canonical lexeme from Personal Reader / Subtitles / Immersion:
   * merges encounter contexts cleanly, tracks encounter count, optionally adds to a deck
   * and activates FSRS targets — NEVER creates duplicate FSRS cards.
   */
  const mineVocabularyFromReader: KotobaContextValue['mineVocabularyFromReader'] = useCallback(
    async ({ lexemeId, deckId, contextSentence, sourceTitle, enrollInStudy = false, senseIndex }) => {
      if(enrollInStudy&&!contentService.getAnyLexemeById(lexemeId)?.senses.some(s=>s.index===senseIndex))throw Error('Choose a valid dictionary meaning before enrolling');
      const targetDeckId = deckId || personalDecks[0]?.id;
      if (targetDeckId) {
        await addItemToDeck(
          targetDeckId,
          lexemeId,
          contextSentence ? { text: contextSentence, sourceTitle } : undefined
        );
      } else if (contextSentence) {
        const existingNote = personalNotes.find((n) => n.entityId === lexemeId);
        const nowIso = new Date().toISOString();
        const updatedNote: PersonalNote = existingNote
          ? {
              ...existingNote,
              encounterContexts: [
                ...existingNote.encounterContexts,
                { text: contextSentence, sourceTitle, capturedAt: nowIso },
              ],
              updatedAt: nowIso,
            }
          : {
              entityId: lexemeId,
              entityType: 'lexeme',
              note: '',
              bookmarked: true,
              favorite: false,
              tags: ['mined'],
              encounterContexts: [{ text: contextSentence, sourceTitle, capturedAt: nowIso }],
              updatedAt: nowIso,
            };
        await upsertPersonalNote(updatedNote);
      }
      const counts = { ...(preferences.readingEncounterCounts || {}) };
      counts[lexemeId] = (counts[lexemeId] || 0) + 1;
      await updatePreferences({ readingEncounterCounts: counts });
      if (enrollInStudy) {
        await activateEntityForStudy('lexeme', lexemeId, senseIndex);
      }
    },
    [
      activateEntityForStudy,
      addItemToDeck,
      personalDecks,
      personalNotes,
      preferences.readingEncounterCounts,
      updatePreferences,
      upsertPersonalNote,
    ]
  );

  const saveSmartCollection = useCallback(
    async (col: SmartCollection) => {
      const existing = preferences.smartCollections || [];
      const idx = existing.findIndex((c) => c.id === col.id);
      const next = idx === -1 ? [...existing, col] : existing.map((c, i) => (i === idx ? col : c));
      await updatePreferences({ smartCollections: next });
    },
    [preferences.smartCollections, updatePreferences]
  );

  const deleteSmartCollection = useCallback(
    async (id: string) => {
      const next = (preferences.smartCollections || []).filter((c) => c.id !== id);
      await updatePreferences({ smartCollections: next });
    },
    [preferences.smartCollections, updatePreferences]
  );

  const saveDocumentTokenOverride = useCallback(
    async (docId: string, override: DocumentTokenOverride) => {
      const doc = savedTexts.find((d) => d.id === docId);
      if (!doc) return;
      const prev = doc.tokenOverrides || [];
      const filtered = prev.filter((o) => o.start !== override.start);
      await upsertSavedText({
        ...doc,
        tokenOverrides: [...filtered, override],
        updatedAt: new Date().toISOString(),
      });
    },
    [savedTexts, upsertSavedText]
  );

  // V4 Lazy Pack Loaders
  const ensureV4Collocations = useCallback(async () => {
    const pack = await contentService.loadV4Collocations();
    setV4Collocations(pack);
    return pack;
  }, []);

  const ensureV4Scenarios = useCallback(async () => {
    const pack = await contentService.loadV4Scenarios();
    setV4Scenarios(pack);
    return pack;
  }, []);

  const ensureV4Specialized = useCallback(async () => {
    const pack = await contentService.loadV4Specialized();
    setV4Specialized(pack);
    return pack;
  }, []);

  const ensureV4ImmersionSeries = useCallback(async () => {
    const pack = await contentService.loadV4ImmersionSeries();
    setV4ImmersionSeries(pack);
    return pack;
  }, []);

  // V4 Learner-owned personal corrections, series progress, branching & pathway checkpoints
  const addPersonalCorrection = useCallback(
    async (rec: Omit<PersonalCorrectionRecord, 'id' | 'createdAt'>) => {
      const nextRec: PersonalCorrectionRecord = {
        ...rec,
        id: `pcorr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      };
      const existing = preferences.personalCorrections || [];
      await updatePreferences({ personalCorrections: [nextRec, ...existing] });
    },
    [preferences.personalCorrections, updatePreferences]
  );

  const removePersonalCorrection = useCallback(
    async (id: string) => {
      const next = (preferences.personalCorrections || []).filter((c) => c.id !== id);
      await updatePreferences({ personalCorrections: next });
    },
    [preferences.personalCorrections, updatePreferences]
  );

  const markSeriesEpisodeDone = useCallback(
    async (seriesId: string, episodeId: string) => {
      const prev = preferences.completedSeriesEpisodes || {};
      const list = prev[seriesId] || [];
      if (list.includes(episodeId)) return;
      await updatePreferences({
        completedSeriesEpisodes: { ...prev, [seriesId]: [...list, episodeId] },
      });
    },
    [preferences.completedSeriesEpisodes, updatePreferences]
  );

  const markBranchingDone = useCallback(
    async (branchingId: string) => {
      const prev = preferences.completedBranchingIds || [];
      if (prev.includes(branchingId)) return;
      await updatePreferences({ completedBranchingIds: [...prev, branchingId] });
    },
    [preferences.completedBranchingIds, updatePreferences]
  );

  const toggleExpressionBookmark = useCallback(
    async (expressionId: string) => {
      const prev = preferences.bookmarkedExpressionIds || [];
      const next = prev.includes(expressionId)
        ? prev.filter((id) => id !== expressionId)
        : [...prev, expressionId];
      await updatePreferences({ bookmarkedExpressionIds: next });
    },
    [preferences.bookmarkedExpressionIds, updatePreferences]
  );

  const recordPathwayCheckpoint = useCallback(
    async (result: PathwayCheckpointResult) => {
      const prev = preferences.pathwayCheckpoints || {};
      await updatePreferences({
        pathwayCheckpoints: { ...prev, [result.preset]: result },
      });
    },
    [preferences.pathwayCheckpoints, updatePreferences]
  );

  // Retention Upgrade: Graduate a leech after Active Leech Rescue workshop without modifying FSRS card state
  const markLeechRescued = useCallback(
    async (targetId: string) => {
      const target = memoryTargets.find((m) => m.id === targetId);
      if (!target) return;
      const nowIso = new Date().toISOString();
      const updated: MemoryTarget = {
        ...target,
        leechRescuedAt: nowIso,
        updatedAt: nowIso,
      };
      await repository.upsertMemoryTarget(updated);
      setMemoryTargets((prev) => prev.map((m) => (m.id === targetId ? updated : m)));
    },
    [memoryTargets, repository]
  );

  const openPracticeLab = useCallback((subTab: string, focusLexemeId?: string) => {
    setInspectedWordIdRaw(null);
    setInspectedKanjiLiteralRaw(null);
    setPracticeLabTarget({ subTab, focusLexemeId });
    setActiveTab('practice');
  }, []);

  const clearPracticeLabTarget = useCallback(() => {
    setPracticeLabTarget(null);
  }, []);

  // QoL: Wrap inspection setters so opened words & kanji log automatically into recentLookups (max 30)
  const setInspectedWordId = useCallback(
    (id: string | null) => {
      setInspectedWordIdRaw(id);
      if (id) {
        const entry = getLexemeById(id);
        if (entry) {
          const gloss =
            preferences.uiLanguage === 'ko'
              ? entry.senses[0]?.ko?.[0] || entry.senses[0]?.en?.[0] || ''
              : entry.senses[0]?.en?.[0] || entry.senses[0]?.ko?.[0] || '';
          const next = appendRecentLookup(preferences.recentLookups, {
            entityType: 'lexeme',
            entityId: id,
            label: entry.primaryForm,
            sublabel: `${entry.primaryReading}${gloss ? ` · ${gloss}` : ''}`,
          });
          updatePreferences({ recentLookups: next }).catch(() => {});
        }
      }
    },
    [getLexemeById, preferences.recentLookups, preferences.uiLanguage, updatePreferences]
  );

  const setInspectedKanjiLiteral = useCallback(
    (lit: string | null) => {
      setInspectedKanjiLiteralRaw(lit);
      if (lit) {
        const k = contentService.kanjiByLiteral.get(lit);
        if (k) {
          const gloss =
            preferences.uiLanguage === 'ko'
              ? k.meaningsKo[0] || k.meaningsEn[0] || ''
              : k.meaningsEn[0] || k.meaningsKo[0] || '';
          const next = appendRecentLookup(preferences.recentLookups, {
            entityType: 'kanji',
            entityId: lit,
            label: lit,
            sublabel: gloss,
          });
          updatePreferences({ recentLookups: next }).catch(() => {});
        }
      }
    },
    [preferences.recentLookups, preferences.uiLanguage, updatePreferences]
  );

  const clearRecentLookups = useCallback(async () => {
    await updatePreferences({ recentLookups: [] });
  }, [updatePreferences]);

  const toggleZenMode = useCallback(() => {
    setZenMode((prev) => !prev);
  }, []);

  // QoL: Bury a target until tomorrow without altering FSRS stability, difficulty, due date, or lapses
  const buryTargetForToday = useCallback(
    async (targetId: string) => {
      const target = memoryTargets.find((m) => m.id === targetId);
      if (!target) return;
      const todayStr = toLocalDateString(new Date());
      const updated: MemoryTarget = {
        ...target,
        buriedUntil: todayStr,
        updatedAt: new Date().toISOString(),
      };
      await repository.upsertMemoryTarget(updated);
      setMemoryTargets((prev) => prev.map((m) => (m.id === targetId ? updated : m)));
    },
    [memoryTargets, repository]
  );

  const dispatchNavigation = useCallback(
    (request: NavigationRequest) =>
      resolveNavigationRequest(
        request,
        {
          openTab: (tab) => setActiveTab(tab),
          inspectWord: (id) => setInspectedWordId(id),
          inspectKanji: (lit) => setInspectedKanjiLiteral(lit),
          openPracticeLab: (subTab, focusId) => openPracticeLab(subTab, focusId),
          startDueReview: (entityIds, practiceOnly) => {
            const matchedTargets = entityIds?.length
              ? memoryTargets.filter((m) => entityIds.includes(m.entityId) && !m.suspended)
              : [...plan.dueVocabTargets, ...plan.dueKanjiTargets];
            launchStudy({
              mode: practiceOnly ? 'practice-no-schedule' : 'smart-daily',
              titleEn: 'Scheduled FSRS Review',
              titleKo: 'FSRS 예약 복습',
              entityType: 'mixed',
              targets: matchedTargets,
              practiceOnly,
            });
          },
          onReturnToOrigin: () => setActiveTab('today'),
        },
        host?.navigation
      ),
    [
      host?.navigation,
      launchStudy,
      memoryTargets,
      openPracticeLab,
      plan.dueKanjiTargets,
      plan.dueVocabTargets,
      setInspectedKanjiLiteral,
      setInspectedWordId,
    ]
  );

  const providerTree = (
    <KotobaContext.Provider
      value={{
        ready,
        loadError,
        storageError,
        clearStorageError: () => setStorageError(null),
        manifest,
        curriculum,
        kanjiList,
        relations,
        intelligence,
        v4Collocations,
        v4Scenarios,
        v4Specialized,
        v4ImmersionSeries,
        ensureV4Collocations,
        ensureV4Scenarios,
        ensureV4Specialized,
        ensureV4ImmersionSeries,
        loadedLevels,
        ensureLevelLoaded,
        getLexemeById,
        preferences,
        updatePreferences,
        memoryTargets,
        reviewEvents,
        attempts,
        confusions,
        lessonProgress,
        sessions,
        assessments,
        gameResults,
        personalDecks,
        personalNotes,
        customVocab,
        savedTexts,
        contentFlags,
        t,
        plan,
        analytics,
        audioAvailable,
        audioStatus,
        activeTab,
        setActiveTab,
        activeStudy,
        launchStudy,
        closeStudy,
        inspectedWordId,
        setInspectedWordId,
        inspectedKanjiLiteral,
        setInspectedKanjiLiteral,
        wordFamilyTargetId,
        openWordFamilyFor,
        clearWordFamilyTarget,
        commitScheduledReview,
        recordNonScheduledAttempt,
        undoLastReview,
        toggleTargetSuspend,
        activateEntityForStudy,
        markLessonProgress,
        saveSessionCheckpoint,
        recordAssessmentResult,
        recordGameResult,
        upsertPersonalDeck,
        removePersonalDeck,
        addItemToDeck,
        upsertPersonalNote,
        addCustomVocab,
        importVocabulary,
        upsertSavedText,
        removeSavedText,
        submitContentFlag,
        restoreFromBackup,
        resetAllLocalData,
        refreshFromStorage,
        setActiveGoalPreset,
        recordFamiliarityCheck,
        toggleIgnoreLexeme,
        incrementReadingEncounters,
        mineVocabularyFromReader,
        saveSmartCollection,
        deleteSmartCollection,
        saveDocumentTokenOverride,
        addPersonalCorrection,
        removePersonalCorrection,
        markSeriesEpisodeDone,
        markBranchingDone,
        toggleExpressionBookmark,
        recordPathwayCheckpoint,
        zenMode,
        setZenMode,
        toggleZenMode,
        buryTargetForToday,
        clearRecentLookups,
        markLeechRescued,
        practiceLabTarget,
        openPracticeLab,
        clearPracticeLabTarget,
        isEmbedded,
        activeRepository: repository,
        resolvedUiLanguage: langCtx.preferences.uiLanguage,
        languageFallbackNotice: langCtx.explanationResolution.fallbackApplied
          ? langCtx.explanationResolution.reason || null
          : langCtx.answerFallbackReason || null,
        dailyRecommendations,
        dispatchNavigation,
      }}
    >
      {children}
    </KotobaContext.Provider>
  );

  if (disableDocumentSideEffects) {
    // The unified app's root is authoritative even when this retained subtree
    // holds old or standalone-specific theme preferences.
    const unified = host?.originalWorkspace && typeof document !== 'undefined' && document.documentElement.hasAttribute('data-unified');
    return (
      <div
        className={`kotoba-module-root ${!unified && resolvedIsDark ? 'dark' : ''}`}
        data-kotoba-embedded="true"
        data-theme={unified ? undefined : resolvedTheme}
        style={
          {
            '--jp-scale': String(effectiveJpScale),
            ...(host?.theme?.cssVariables || {}),
          } as React.CSSProperties
        }
      >
        {providerTree}
      </div>
    );
  }

  return providerTree;
};

export function useKotoba() {
  const ctx = useContext(KotobaContext);
  if (!ctx) throw new Error('useKotoba must be used within KotobaProvider');
  return ctx;
}
