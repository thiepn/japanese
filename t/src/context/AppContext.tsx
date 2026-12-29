import {checkpointReadyToComplete} from '../engine/sessionCompletion';
import { KANA_BY_ID as hostKana } from '../data/kanaInventory';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getLessonById, getLessonsForPath } from '../data/curriculum';
import { KANA_BY_ID } from '../data/kanaInventory';
import { isBunshouSectionKey, isKotobaSectionKey, normalizeCompanionConfig } from '../data/ecosystem';
import {
  computeLoggedMinutes,
  parseHashRoute,
  serializeHashRoute,
  type AcademySubTab,
  type AppRoute,
  type ProgressSubTab,
} from '../engine/router';
import type {
  AssessmentRecord,
  AssessmentScopeId,
  AttemptEvidence,
  CompanionAppId,
  CompanionConfig,
  CompletedSessionRecord,
  ConfusionPairStat,
  DailyRoutineEntry,
  EvaluationOutcome,
  ExerciseItem,
  FlashcardDeck,
  FlashcardDirection,
  FlashcardFontMode,
  FsrsRatingValue,
  GameRecord,
  HubCaptureTarget,
  HubWidgetVisibility,
  HubWorkspaceState,
  JapaneseFontStyle,
  LearnerSettings,
  LessonProgressRecord,
  LocalizedText,
  MemoryTargetState,
  PersonalRecording,
  ReviewEvent,
  SessionCheckpoint,
  SessionPurpose,
  TargetSkill,
} from '../domain/types';
import {
  removeFlashcardDeckFromList,
  upsertFlashcardDeckInList,
  type ResolvedCardDirection,
} from '../engine/flashcards';
import type {
  CustomExerciseType,
  CustomSmartFilterId,
  CustomStudioMode,
} from '../engine/customPractice';
import { ASSESSMENT_SCOPES, computeObjectiveReadiness, generateAssessmentExercises, type ObjectiveReadinessReport } from '../engine/assessments';
import { buildLessonExerciseSequence } from '../engine/exerciseEngine';
import {
  applyScheduledReview,
  createMemoryTarget,
  evaluateSchedulingEligibility,
  isTargetDue,
  makeTargetId,
  toLocalDateKey,
  undoScheduledReview,
} from '../engine/fsrsEngine';
import {
  addCaptureItemToList,
  addLookupToHistory,
  clearCompletedCapturesFromList,
  DEFAULT_HUB_WIDGETS,
  normalizeHubWidgets,
  removeCaptureItemFromList,
  toggleCaptureItemDoneInList,
} from '../engine/hubWorkspace';
import { buildAdaptiveSessionExercises, buildDailyRecommendation, type DailyPlanRecommendation } from '../engine/planner';
import { type AudioCapabilities } from '../services/audio';
import { envelopeToSnapshot, mergeBackupIntoSnapshot, type PortableBackupEnvelope } from '../services/backup';
import {
  createEmptySnapshot,
  DEFAULT_SETTINGS,
  type LearnerStateSnapshot,
} from '../services/storage';
import type {
  CompleteMigrationExportV1,
  LexicalCandidate,
  LexicalLookupRequest,
  LocalizationPort,
  LocalizationProfile,
  LookupResult,
  MigrationPackageEnvelope,
  NavigationRequest,
  NavigationResult,
  RecorderPort,
} from '../convergence/contracts';
import {
  attemptToEvidenceEvent,
  reviewEventToEvidenceEvent,
} from '../convergence/evidenceAdapter';
import type { FoundationsHostBindings } from '../convergence/hostBindings';
import {
  createFoundationsLocalizationPort,
  createStandaloneAudioPort,
  createStandaloneRecorderPort,
  createUnavailableLexicalLookupPort,
  resolveLocalizationProfile,
} from '../convergence/hostPorts';
import {
  exportCompleteMigrationFromRepository,
  exportSharedMigrationPackageEnvelope,
} from '../convergence/migrationExport';
import {
  createOriginContextRegistry,
  createStandaloneNavigationPort,
  toSharedNavigationRequest,
} from '../convergence/navigation';
import {
  createInMemoryFoundationsRepository,
  createStandaloneIndexedDbRepository,
  createUnavailableHostRepository,
  resolveEmbeddedPersistenceStatus,
  type FoundationsPersistenceStatus,
} from '../convergence/repository';

export type { AppRoute, AcademySubTab, ProgressSubTab };

export type StudyTimerTarget = 'kana' | 'kotoba' | 'bunshou';

export interface StudyTimerState {
  target: StudyTimerTarget;
  running: boolean;
  startedAtMs: number | null;
  accumulatedMs: number;
}

const STUDY_TIMER_STORAGE_KEY = 'thiepn_study_timer_v1';

function loadInitialStudyTimer(embeddedMode = false): StudyTimerState {
  if (!embeddedMode && typeof window !== 'undefined') {
    try {
      const raw = window.sessionStorage.getItem(STUDY_TIMER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const target: StudyTimerTarget =
          parsed.target === 'kotoba' || parsed.target === 'bunshou' ? parsed.target : 'kana';
        const accumulatedMs =
          typeof parsed.accumulatedMs === 'number' && parsed.accumulatedMs >= 0
            ? parsed.accumulatedMs
            : 0;
        const running = Boolean(parsed.running);
        const startedAtMs =
          running && typeof parsed.startedAtMs === 'number' ? parsed.startedAtMs : null;
        return { target, running: Boolean(startedAtMs), startedAtMs, accumulatedMs };
      }
    } catch {
      // ignore storage errors
    }
  }
  return { target: 'kana', running: false, startedAtMs: null, accumulatedMs: 0 };
}

export interface CompletedSessionSummary {
  session: CompletedSessionRecord;
  title: LocalizedText;
  missedKanaIds: string[];
  assessment?: AssessmentRecord;
}

interface AppContextValue {
  state: LearnerStateSnapshot;
  loading: boolean;
  route: AppRoute;
  setRoute: (route: AppRoute) => void;
  academyTab: AcademySubTab;
  setAcademyTab: (tab: AcademySubTab) => void;
  academyGamesOpen: boolean;
  setAcademyGamesOpen: (open: boolean) => void;
  progressTab: ProgressSubTab;
  setProgressTab: (tab: ProgressSubTab) => void;
  navigateTo: (params: {
    route: AppRoute;
    academyTab?: AcademySubTab;
    progressTab?: ProgressSubTab;
    readingKatakanaLab?: boolean;
    openWritingGuide?: boolean;
    openGames?: boolean;
  }) => void;
  readingKatakanaLabFlag: boolean;
  clearReadingKatakanaLabFlag: () => void;
  pendingCustomLaunch: {
    filterId?: CustomSmartFilterId;
    kanaIds?: string[];
    studioMode?: CustomStudioMode;
    exerciseTypes?: CustomExerciseType[];
    autoStart: boolean;
  } | null;
  launchCustomPractice: (payload: {
    filterId?: CustomSmartFilterId;
    kanaIds?: string[];
    studioMode?: CustomStudioMode;
    exerciseTypes?: CustomExerciseType[];
    autoStart: boolean;
  }) => void;
  clearPendingCustomLaunch: () => void;
  writingGuideOpen: boolean;
  setWritingGuideOpen: (open: boolean) => void;
  commandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
  studyTimer: StudyTimerState;
  setStudyTimerTarget: (target: StudyTimerTarget) => void;
  toggleStudyTimer: () => void;
  resetStudyTimer: () => void;
  logStudyTimerToRoutine: () => Promise<{ target: StudyTimerTarget; minutes: number } | null>;
  activeSession: SessionCheckpoint | null;
  setLiveSessionActiveMs: (ms: number) => void;
  saveActiveCardDraft:(sessionId:string,index:number,draft:SessionCheckpoint["cardDraft"])=>Promise<void>;
  lastSummary: CompletedSessionSummary | null;
  clearLastSummary: () => void;
  inspectedKanaId: string | null;
  openCharacterModal: (kanaId: string | null) => void;
  audioCapabilities: AudioCapabilities;
  refreshAudioCapabilities: () => void;
  playAudio: (text: string, overrides?: { rate?: number }) => boolean;
  stopAudio: () => void;
  audioNotice: string | null;
  clearAudioNotice: () => void;
  recordings: PersonalRecording[];
  dailyPlan: DailyPlanRecommendation;
  readiness: ObjectiveReadinessReport;
  dueCount: number;
  updateSettings: (partial: Partial<LearnerSettings>) => Promise<void>;
  updateCompanionConfig: (partial: Partial<CompanionConfig>) => Promise<void>;
  updateHubWidgets: (partial: Partial<HubWidgetVisibility>) => Promise<void>;
  resetHubWidgets: () => Promise<void>;
  recordHubLookup: (query: string, target: CompanionAppId) => Promise<void>;
  removeHubLookup: (id: string) => Promise<void>;
  clearHubLookups: () => Promise<void>;
  addHubCaptureItem: (text: string, target: HubCaptureTarget, note?: string) => Promise<void>;
  toggleHubCaptureDone: (id: string) => Promise<void>;
  removeHubCaptureItem: (id: string) => Promise<void>;
  clearCompletedHubCaptures: () => Promise<void>;
  updateHubScratchpad: (text: string) => Promise<void>;
  logCompanionLaunch: (appId: CompanionAppId, sectionKey?: string) => Promise<void>;
  updateDailyRoutine: (
    localDate: string,
    patch: Partial<Pick<DailyRoutineEntry, 'kotobaDone' | 'kotobaMinutes' | 'bunshouDone' | 'bunshouMinutes'>>
  ) => Promise<void>;
  startLessonSession: (lessonId: string) => Promise<void>;
  startAdaptiveSession: (params: {
    purpose: SessionPurpose;
    title?: LocalizedText;
    exactTargetIds?:string[];
    customKanaIds?: string[];
    scriptFilter?: 'all' | 'hiragana' | 'katakana';
    maxItems?: number;
    modifySchedule?: boolean;
  }) => Promise<boolean>;
  startAssessmentSession: (scope: AssessmentScopeId, weakKanaIds?: string[]) => Promise<boolean>;
  resumeSavedCheckpoint: () => void;
  discardSavedCheckpoint: () => Promise<void>;
  pauseAndExitSession: (updatedCheckpoint: SessionCheckpoint) => Promise<void>;
  commitExerciseAttempt: (params: {
    exercise: ExerciseItem;
    outcome: EvaluationOutcome;
    userAnswer: string;
    hintsUsed: string[];
    isFirstAttempt: boolean;
    ratingOverride?: FsrsRatingValue;
    confusedWithKanaId?: string;
    responseTimeMs?: number;
    nextCheckpoint: SessionCheckpoint;
  }) => Promise<{ reviewEvent?: ReviewEvent }>;
  completeCurrentSession: (finalCheckpoint: SessionCheckpoint) => Promise<void>;
  undoReviewEvent: (eventId: string) => Promise<boolean>;
  toggleSuspendTarget: (targetId: string) => Promise<void>;
  recordHandwritingPractice: (
    kanaId: string,
    rating: FsrsRatingValue,
    options?: { drawingMode?: 'guided' | 'assisted' | 'freehand' }
  ) => Promise<void>;
  recordFlashcardFsrsReview: (params: {
    kanaId: string;
    direction: ResolvedCardDirection;
    knew: boolean;
    fontStyle: JapaneseFontStyle;
  }) => Promise<string | undefined>;
  recordCustomPracticeAttempt: (params: {
    sessionId: string;
    kanaId: string;
    exerciseType: CustomExerciseType;
    correct: boolean;
    revealed: boolean;
    userAnswer: string;
    expectedAnswers: string[];
    fontStyle: JapaneseFontStyle;
    responseTimeMs: number;
    confusedWithKanaId?: string;
  }) => Promise<string | undefined>;
  saveFlashcardDeck: (params: {
    id?: string;
    name: string;
    kanaIds: string[];
    direction: FlashcardDirection;
    fontMode: FlashcardFontMode;
  }) => Promise<FlashcardDeck | null>;
  deleteFlashcardDeck: (id: string) => Promise<void>;
  recordGameResult: (record: Omit<GameRecord, 'recordId' | 'playedAt' | 'localDate'>) => Promise<boolean>;
  toggleBookmark: (kanaId: string) => Promise<void>;
  saveKanaNote: (kanaId: string, text: string) => Promise<void>;
  dismissConfusion: (pairKey: string) => Promise<void>;
  importBackup: (envelope: PortableBackupEnvelope, mode: 'replace' | 'merge') => Promise<void>;
  resetDataScope: (scope: 'reviews' | 'games' | 'recordings' | 'all') => Promise<void>;
  saveVoiceRecording: (rec: Omit<PersonalRecording, 'recordingId' | 'createdAt'>) => Promise<void>;
  deleteVoiceRecording: (recordingId: string) => Promise<void>;
  reloadFromStorage: () => Promise<void>;
  /** Pre-convergence host integration & interoperability surface */
  embeddedMode: boolean;
  isHostNavigationActive: boolean;
  persistenceStatus: FoundationsPersistenceStatus;
  persistenceLimitation: string | null;
  localizationProfile: LocalizationProfile;
  localizationPort: LocalizationPort;
  recorderPort: RecorderPort;
  dispatchNavigation: (request: NavigationRequest) => Promise<NavigationResult>;
  lookupLexicalSurface: (request: LexicalLookupRequest) => Promise<LookupResult<LexicalCandidate[]>>;
  exportCompleteMigration: (options?: { includeRecordingBlobs?: boolean }) => Promise<CompleteMigrationExportV1>;
  exportSharedMigrationEnvelope: (options?: { includeRecordingBlobs?: boolean }) => Promise<MigrationPackageEnvelope>;
}

const AppContext = createContext<AppContextValue | null>(null);

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export const AppProvider: React.FC<{
  children: React.ReactNode;
  hostBindings?: FoundationsHostBindings;
}> = ({ children, hostBindings }) => {
  const embeddedMode = Boolean(hostBindings?.embeddedMode);
  const isHostNavigationActive = Boolean(hostBindings?.navigationPort);

  const defaultRepo = useMemo(
    () =>
      hostBindings?.repository ?? (embeddedMode
        ? hostBindings?.requireHostRepository
          ? createUnavailableHostRepository()
          : createInMemoryFoundationsRepository()
        : createStandaloneIndexedDbRepository()),
    [embeddedMode, hostBindings?.requireHostRepository]
  );
  const activeRepository = hostBindings?.repository ?? defaultRepo;
  const persistenceStatus = useMemo(
    () =>
      resolveEmbeddedPersistenceStatus({
        embeddedMode,
        requireHostRepository: hostBindings?.requireHostRepository,
        repository: activeRepository,
      }),
    [embeddedMode, hostBindings?.requireHostRepository, activeRepository]
  );
  const persistenceLimitation = persistenceStatus.limitationReason;
  const defaultAudioPort = useMemo(() => createStandaloneAudioPort(), []);
  const defaultRecorderPort = useMemo(() => createStandaloneRecorderPort(), []);
  const defaultLexicalPort = useMemo(() => createUnavailableLexicalLookupPort(), []);
  const [hostPortLocalization, setHostPortLocalization] = useState<LocalizationProfile | null>(
    () => hostBindings?.localizationPort?.getProfile() ?? null
  );

  useEffect(() => {
    const port = hostBindings?.localizationPort;
    if (!port) {
      setHostPortLocalization(null);
      return;
    }
    setHostPortLocalization(port.getProfile());
    const unsub = port.subscribe?.((nextProfile) => {
      setHostPortLocalization(nextProfile);
    });
    return () => {
      unsub?.();
    };
  }, [hostBindings?.localizationPort]);

  const repoRef = useRef(hostBindings?.repository ?? defaultRepo);
  repoRef.current = hostBindings?.repository ?? defaultRepo;

  const audioPortRef = useRef(hostBindings?.audioPort ?? defaultAudioPort);
  audioPortRef.current = hostBindings?.audioPort ?? defaultAudioPort;

  const activeRecorderPort = hostBindings?.recorderPort ?? defaultRecorderPort;

  const lexicalPortRef = useRef(hostBindings?.lexicalLookupPort ?? defaultLexicalPort);
  lexicalPortRef.current = hostBindings?.lexicalLookupPort ?? defaultLexicalPort;

  const evidenceSinkRef = useRef(hostBindings?.evidenceSink);
  evidenceSinkRef.current = hostBindings?.evidenceSink;

  const hostNavPortRef = useRef(hostBindings?.navigationPort);
  hostNavPortRef.current = hostBindings?.navigationPort;

  const [state, setState] = useState<LearnerStateSnapshot>(() => createEmptySnapshot());
  const [loading, setLoading] = useState(true);

  const initialParsed = useMemo(() => {
    if ((embeddedMode || (hostBindings?.repository && document.documentElement.dataset.unified==="true")) && !hostBindings?.initialRoute && !hostBindings?.initialAcademyTab && !hostBindings?.initialProgressTab) {
      const section = new URLSearchParams(location.search).get("section");
      const fallback = section==="games" ? "#games" : section==="practice" ? "#practice" : section==="progress" ? "#progress" : "#academy";
      return parseHashRoute(location.hash || fallback);
    }
    if (hostBindings?.initialRoute || hostBindings?.initialAcademyTab || hostBindings?.initialProgressTab) {
      return {
        route: hostBindings?.initialRoute ?? 'academy',
        academyTab: hostBindings?.initialAcademyTab ?? 'curriculum',
        progressTab: hostBindings?.initialProgressTab ?? 'analytics',
        readingHint: undefined,
        practiceHint: undefined,
        openWritingGuide: false,
      };
    }
    return parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '');
  }, [embeddedMode, hostBindings?.initialRoute, hostBindings?.initialAcademyTab, hostBindings?.initialProgressTab]);

  const [routeState, setRouteState] = useState<'hub' | 'academy' | 'progress'>(initialParsed.route);
  const [academyTabState, setAcademyTabState] = useState<AcademySubTab>(initialParsed.academyTab);
  const [academyGamesOpen, setAcademyGamesOpen] = useState<boolean>(
    initialParsed.practiceHint === 'games'
  );
  const [progressTabState, setProgressTabState] = useState<ProgressSubTab>(initialParsed.progressTab);
  const [readingKatakanaLabFlag, setReadingKatakanaLabFlag] = useState<boolean>(
    initialParsed.readingHint === 'katakana_lab'
  );
  const [pendingCustomLaunch, setPendingCustomLaunch] = useState<{
    filterId?: CustomSmartFilterId;
    kanaIds?: string[];
    studioMode?: CustomStudioMode;
    exerciseTypes?: CustomExerciseType[];
    autoStart: boolean;
  } | null>(null);
  const [writingGuideOpen, setWritingGuideOpen] = useState<boolean>(
    Boolean(initialParsed.openWritingGuide)
  );
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [studyTimer, setStudyTimer] = useState<StudyTimerState>(() =>
    loadInitialStudyTimer(embeddedMode)
  );

  const navRef = useRef({
    route: routeState,
    academyTab: academyTabState,
    progressTab: progressTabState,
  });
  navRef.current = {
    route: routeState,
    academyTab: academyTabState,
    progressTab: progressTabState,
  };

  const [activeSession, setActiveSession] = useState<SessionCheckpoint | null>(null);
  const [lastSummary, setLastSummary] = useState<CompletedSessionSummary | null>(null);
  const [inspectedKanaId, setInspectedKanaId] = useState<string | null>(()=>{
    const id=typeof window==='undefined'?null:new URLSearchParams(location.search).get('entity');
    return id && Object.hasOwn(hostKana,id)?id:null;
  });
  const [audioCapabilities, setAudioCapabilities] = useState<AudioCapabilities>(() => {
    const cap = audioPortRef.current.inspectCapabilities();
    return {
      supported: cap.supported,
      hasJapaneseVoice: cap.hasJapaneseVoice,
      japaneseVoices: cap.japaneseVoices,
      sourceLabel: cap.sourceLabel === 'host_audio' ? 'device_tts' : cap.sourceLabel,
    };
  });
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [recordings, setRecordings] = useState<PersonalRecording[]>([]);
  const stateRef = useRef(state);
  stateRef.current = state;
  const recordingsRef = useRef(recordings);
  recordingsRef.current = recordings;
  const activeSessionRef = useRef(activeSession);
  activeSessionRef.current = activeSession;
  const activeSessionLiveMsRef = useRef(0);

  const setLiveSessionActiveMs = useCallback((ms: number) => {
    activeSessionLiveMsRef.current = Math.max(0, ms);
  }, []);

  const saveActiveCardDraft=useCallback(async(sessionId:string,index:number,draft:SessionCheckpoint["cardDraft"])=>{
    const running=activeSessionRef.current;
    if(!running||running.sessionId!==sessionId||running.currentIndex!==index||!draft||running.items[index]?.id!==draft.itemId||running.completedItemIds.includes(draft.itemId))return;
    const stamped:SessionCheckpoint={...running,cardDraft:draft,activeMs:Math.max(running.activeMs,activeSessionLiveMsRef.current),updatedAt:new Date().toISOString()};
    activeSessionRef.current=stamped;stateRef.current={...stateRef.current,activeCheckpoint:stamped};
    setActiveSession(stamped);setState(prev=>({...prev,activeCheckpoint:stamped}));
    await repoRef.current.saveCheckpoint(stamped);
  },[]);
  const autoPauseActiveSessionIfNeeded = useCallback(() => {
    const running = activeSessionRef.current;
    if (!running) return;
    audioPortRef.current.stop();
    const stamped: SessionCheckpoint = {
      ...running,
      activeMs: Math.max(running.activeMs, activeSessionLiveMsRef.current),
      updatedAt: new Date().toISOString(),
    };
    activeSessionRef.current = null;
    activeSessionLiveMsRef.current = 0;
    setActiveSession(null);
    stateRef.current = { ...stateRef.current, activeCheckpoint: stamped };
    setState((prev) => ({ ...prev, activeCheckpoint: stamped }));
    void repoRef.current.saveCheckpoint(stamped).catch(() => {
      // ignore in memory fallback
    });
  }, []);

  const syncHashToBrowser = useCallback(
    (nextRoute: 'hub' | 'academy' | 'progress', nextAcad: AcademySubTab, nextProg: ProgressSubTab) => {
      if (embeddedMode || typeof window === 'undefined') return;
      const targetHash = serializeHashRoute(nextRoute, nextAcad, nextProg);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    },
    [embeddedMode]
  );

  const navigateTo = useCallback(
    (params: {
      route: AppRoute;
      academyTab?: AcademySubTab;
      progressTab?: ProgressSubTab;
      readingKatakanaLab?: boolean;
      openWritingGuide?: boolean;
      openGames?: boolean;
    }) => {
      // Auto-pause any active study session and clear any finished session summary card
      autoPauseActiveSessionIfNeeded();
      setLastSummary(null);

      let nextRoute: 'hub' | 'academy' | 'progress' =
        params.route === 'charts' || params.route === 'games' ? 'academy' : params.route;
      let nextAcad = params.academyTab ?? navRef.current.academyTab;
      let nextProg = params.progressTab ?? navRef.current.progressTab;

      if (params.route === 'charts') nextAcad = 'charts';
      if (params.route === 'games' || params.openGames) {
        nextRoute = 'academy';
        nextAcad = 'practice';
        setAcademyGamesOpen(true);
      } else if (params.openGames === false || params.academyTab !== undefined || params.route === 'charts') {
        setAcademyGamesOpen(false);
      }

      if (params.readingKatakanaLab) {
        nextRoute = 'academy';
        nextAcad = 'reading';
        setAcademyGamesOpen(false);
        setReadingKatakanaLabFlag(true);
      }
      if (params.openWritingGuide !== undefined) {
        setWritingGuideOpen(params.openWritingGuide);
      }

      navRef.current = { route: nextRoute, academyTab: nextAcad, progressTab: nextProg };
      setRouteState(nextRoute);
      setAcademyTabState(nextAcad);
      setProgressTabState(nextProg);
      syncHashToBrowser(nextRoute, nextAcad, nextProg);
    },
    [autoPauseActiveSessionIfNeeded, syncHashToBrowser]
  );

  const setRoute = useCallback(
    (next: AppRoute) => {
      navigateTo({ route: next });
    },
    [navigateTo]
  );

  const setAcademyTab = useCallback(
    (tab: AcademySubTab) => {
      setAcademyGamesOpen(false);
      navRef.current = { ...navRef.current, academyTab: tab };
      setAcademyTabState(tab);
      if (navRef.current.route === 'academy') {
        syncHashToBrowser('academy', tab, navRef.current.progressTab);
      }
    },
    [syncHashToBrowser]
  );

  const setProgressTab = useCallback(
    (tab: ProgressSubTab) => {
      navRef.current = { ...navRef.current, progressTab: tab };
      setProgressTabState(tab);
      if (navRef.current.route === 'progress') {
        syncHashToBrowser('progress', navRef.current.academyTab, tab);
      }
    },
    [syncHashToBrowser]
  );

  // Sync browser Back / Forward (hashchange & popstate) — disabled when mounted inside a unified host
  useEffect(() => {
    if (embeddedMode || typeof window === 'undefined') return;
    if (!window.location.hash) {
      window.history.replaceState(
        null,
        '',
        serializeHashRoute(navRef.current.route, navRef.current.academyTab, navRef.current.progressTab)
      );
    }
    const onHashOrPop = () => {
      autoPauseActiveSessionIfNeeded();
      setLastSummary(null);
      const parsed = parseHashRoute(window.location.hash);
      navRef.current = {
        route: parsed.route,
        academyTab: parsed.academyTab,
        progressTab: parsed.progressTab,
      };
      setRouteState(parsed.route);
      setAcademyTabState(parsed.academyTab);
      setAcademyGamesOpen(parsed.practiceHint === 'games');
      setProgressTabState(parsed.progressTab);
      if (parsed.readingHint === 'katakana_lab') {
        setReadingKatakanaLabFlag(true);
      }
      if (parsed.openWritingGuide) {
        setWritingGuideOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, [autoPauseActiveSessionIfNeeded, embeddedMode]);

  const route: AppRoute = routeState;
  const academyTab = academyTabState;
  const progressTab = progressTabState;

  // Persist Study Timer to sessionStorage (standalone only; embedded host avoids standalone storage writes)
  useEffect(() => {
    if (embeddedMode || typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(STUDY_TIMER_STORAGE_KEY, JSON.stringify(studyTimer));
    } catch {
      // ignore
    }
  }, [studyTimer, embeddedMode]);

  // Global Cmd/Ctrl+K and '/' shortcut for Command Palette — disabled when mounted inside a unified host
  useEffect(() => {
    if (embeddedMode || typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if(e.isComposing || e.keyCode===229)return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((open) => !open);
        return;
      }
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        const isEditable =
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          Boolean((e.target as HTMLElement | null)?.isContentEditable);
        if (!isEditable && !activeSessionRef.current) {
          e.preventDefault();
          setCommandPaletteOpen(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [embeddedMode]);

  const reloadFromStorage = useCallback(async () => {
    const [loaded, recs] = await Promise.all([
      repoRef.current.loadState(),
      repoRef.current.loadRecordings(),
    ]);
    // Respect ?autostart=1 URL param only in standalone mode
    if (!embeddedMode && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' && !loaded.settings.onboardingCompleted) {
        loaded.settings = { ...loaded.settings, onboardingCompleted: true };
      }
    }
    // Apply host UI language override (from localizationPort or localizationOverride) without resetting progress
    const effectiveHostLang =
      hostBindings?.localizationOverride?.uiLanguage ??
      hostBindings?.localizationPort?.getProfile().uiLanguage;
    if (effectiveHostLang) {
      loaded.settings = {
        ...loaded.settings,
        locale: effectiveHostLang,
      };
    }
    // Enforce strict language isolation for any previously saved mismatched settings
    if (loaded.settings.translationDisplay !== 'hidden' && loaded.settings.translationDisplay !== loaded.settings.locale) {
      loaded.settings = { ...loaded.settings, translationDisplay: loaded.settings.locale };
    }
    if (loaded.settings.locale !== 'ko' && loaded.settings.showHangulCues) {
      loaded.settings = { ...loaded.settings, showHangulCues: false };
    }
    setState(loaded);
    setRecordings(recs);
    setLoading(false);
  }, [embeddedMode, hostBindings?.localizationOverride?.uiLanguage, hostBindings?.localizationPort]);

  useEffect(() => {
    void reloadFromStorage();
    const unsub = repoRef.current.subscribeExternalChanges(() => {
      void reloadFromStorage();
    });
    return () => unsub();
  }, [reloadFromStorage]);

  // Listen for audio capability updates through replaceable AudioPort
  const refreshAudioCapabilities = useCallback(() => {
    const cap = audioPortRef.current.inspectCapabilities();
    setAudioCapabilities({
      supported: cap.supported,
      hasJapaneseVoice: cap.hasJapaneseVoice,
      japaneseVoices: cap.japaneseVoices,
      sourceLabel: cap.sourceLabel === 'host_audio' ? 'device_tts' : cap.sourceLabel,
    });
  }, []);

  useEffect(() => {
    refreshAudioCapabilities();
    const unsub = audioPortRef.current.subscribeCapabilitiesChanged?.(() => {
      refreshAudioCapabilities();
    });
    return () => {
      unsub?.();
    };
  }, [refreshAudioCapabilities]);

  // Sync theme, text size, reduced motion, and language onto <html> (standalone only; host owns root document when embedded)
  useEffect(() => {
    if (embeddedMode || typeof document === 'undefined') return;
    const root = document.documentElement;
    const applyTheme = () => {
      const pref = state.settings.theme;
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      const isDark = pref === 'dark' || (pref === 'system' && prefersDark);
      root.classList.toggle('dark', isDark);
    };
    applyTheme();

    root.setAttribute('data-text-size', state.settings.textSize);
    root.setAttribute('data-reduced-motion', state.settings.reducedMotion ? 'true' : 'false');
    root.lang = state.settings.locale;

    if (state.settings.theme === 'system' && typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => applyTheme();
      mq.addEventListener?.('change', onChange);
      return () => mq.removeEventListener?.('change', onChange);
    }
  }, [embeddedMode, state.settings.theme, state.settings.textSize, state.settings.reducedMotion, state.settings.locale]);

  const playAudio = useCallback(
    (text: string, overrides?: { rate?: number }) => {
      setAudioNotice(null);
      const ok = audioPortRef.current.speak({
        text: text==='は'?'ハ':text==='へ'?'ヘ':text==='っ'?'きって':text==='ッ'?'カップ':text==='ー'?'コーヒー':text,
        lang: 'ja-JP',
        rate: overrides?.rate ?? stateRef.current.settings.audioSpeed,
        volume: stateRef.current.settings.audioVolume,
        preferredVoiceUri: stateRef.current.settings.preferredVoiceUri,
        onError: (reason) => setAudioNotice(reason),
      });
      if (!ok) {
        const loc = stateRef.current.settings.locale;
        setAudioNotice(
          loc === 'ko'
            ? '이 기기에서 일본어(ja-JP) 음성을 사용할 수 없습니다. 텍스트 기반 학습은 정상 이용 가능합니다.'
            : loc === 'de'
              ? 'Japanische Sprachausgabe (ja-JP) ist auf diesem Gerät nicht verfügbar. Alle Lese- und Sichtübungen funktionieren normal weiter.'
              : 'Japanese (ja-JP) speech voice is unavailable on this device. All reading & visual lessons work normally.'
        );
      }
      return ok;
    },
    []
  );

  const stopAudio = useCallback(() => {
    audioPortRef.current.stop();
  }, []);

  const updateSettings = useCallback(async (partial: Partial<LearnerSettings>) => {
    const prev = stateRef.current.settings;
    const nextLocale = partial.locale ?? prev.locale;
    let nextTranslationDisplay = partial.translationDisplay ?? prev.translationDisplay;
    let nextShowHangulCues = partial.showHangulCues ?? prev.showHangulCues;

    // Keep translation language and Hangul cues strictly aligned with active UI locale
    if (partial.locale && partial.locale !== prev.locale) {
      if (partial.translationDisplay === undefined && nextTranslationDisplay !== 'hidden') {
        nextTranslationDisplay = nextLocale;
      }
      if (nextLocale !== 'ko') {
        nextShowHangulCues = false;
      }
    }
    if (nextTranslationDisplay !== 'hidden' && nextTranslationDisplay !== nextLocale) {
      nextTranslationDisplay = nextLocale;
    }
    if (nextLocale !== 'ko') {
      nextShowHangulCues = false;
    }

    const next: LearnerSettings = {
      ...prev,
      ...partial,
      locale: nextLocale,
      translationDisplay: nextTranslationDisplay,
      showHangulCues: nextShowHangulCues,
      companionConfig: normalizeCompanionConfig(
        partial.companionConfig ?? prev.companionConfig
      ),
    };
    stateRef.current = { ...stateRef.current, settings: next };
    setState((curr) => ({ ...curr, settings: next }));
    try {
      await repoRef.current.saveSettings(next);
    } catch {
      // memory fallback keeps local UI responsive
    }
  }, []);

  const updateCompanionConfig = useCallback(
    async (partial: Partial<CompanionConfig>) => {
      const current = stateRef.current.settings.companionConfig;
      const merged = normalizeCompanionConfig({
        ...current,
        ...partial,
        deepLinks: {
          kotoba: { ...current.deepLinks.kotoba, ...(partial.deepLinks?.kotoba ?? {}) },
          bunshou: { ...current.deepLinks.bunshou, ...(partial.deepLinks?.bunshou ?? {}) },
        },
      });
      await updateSettings({ companionConfig: merged });
    },
    [updateSettings]
  );

  const updateHubWidgets = useCallback(
    async (partial: Partial<HubWidgetVisibility>) => {
      const merged = normalizeHubWidgets({
        ...normalizeHubWidgets(stateRef.current.settings.hubWidgets),
        ...partial,
      });
      await updateSettings({ hubWidgets: merged });
    },
    [updateSettings]
  );

  const resetHubWidgets = useCallback(async () => {
    await updateSettings({ hubWidgets: { ...DEFAULT_HUB_WIDGETS } });
  }, [updateSettings]);

  const commitHubWorkspace = useCallback(async (updater: (prev: HubWorkspaceState) => HubWorkspaceState) => {
    const next: HubWorkspaceState = {
      ...updater(stateRef.current.hubWorkspace),
      updatedAt: new Date().toISOString(),
    };
    stateRef.current = {
      ...stateRef.current,
      revision: stateRef.current.revision + 1,
      hubWorkspace: next,
    };
    setState((s) => ({
      ...s,
      revision: s.revision + 1,
      hubWorkspace: next,
    }));
    try {
      await repoRef.current.saveHubWorkspace(next);
    } catch {
      // memory fallback keeps local UI responsive
    }
  }, []);

  const recordHubLookup = useCallback(
    async (query: string, target: CompanionAppId) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        recentLookups: addLookupToHistory(prev.recentLookups, query, target),
      }));
    },
    [commitHubWorkspace]
  );

  const removeHubLookup = useCallback(
    async (id: string) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        recentLookups: prev.recentLookups.filter((entry) => entry.id !== id),
      }));
    },
    [commitHubWorkspace]
  );

  const clearHubLookups = useCallback(async () => {
    await commitHubWorkspace((prev) => ({ ...prev, recentLookups: [] }));
  }, [commitHubWorkspace]);

  const addHubCaptureItem = useCallback(
    async (text: string, target: HubCaptureTarget, note?: string) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        captureItems: addCaptureItemToList(prev.captureItems, text, target, note),
      }));
    },
    [commitHubWorkspace]
  );

  const toggleHubCaptureDone = useCallback(
    async (id: string) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        captureItems: toggleCaptureItemDoneInList(prev.captureItems, id),
      }));
    },
    [commitHubWorkspace]
  );

  const removeHubCaptureItem = useCallback(
    async (id: string) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        captureItems: removeCaptureItemFromList(prev.captureItems, id),
      }));
    },
    [commitHubWorkspace]
  );

  const clearCompletedHubCaptures = useCallback(async () => {
    await commitHubWorkspace((prev) => ({
      ...prev,
      captureItems: clearCompletedCapturesFromList(prev.captureItems),
    }));
  }, [commitHubWorkspace]);

  const updateHubScratchpad = useCallback(
    async (text: string) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        scratchpad: text,
      }));
    },
    [commitHubWorkspace]
  );

  const saveFlashcardDeck = useCallback(
    async (params: {
      id?: string;
      name: string;
      kanaIds: string[];
      direction: FlashcardDirection;
      fontMode: FlashcardFontMode;
    }): Promise<FlashcardDeck | null> => {
      const result = upsertFlashcardDeckInList(
        stateRef.current.hubWorkspace.flashcardDecks ?? [],
        params
      );
      if (!result) return null;
      await commitHubWorkspace((prev) => ({
        ...prev,
        flashcardDecks: result.decks,
      }));
      return result.saved;
    },
    [commitHubWorkspace]
  );

  const deleteFlashcardDeck = useCallback(
    async (id: string) => {
      await commitHubWorkspace((prev) => ({
        ...prev,
        flashcardDecks: removeFlashcardDeckFromList(prev.flashcardDecks ?? [], id),
      }));
    },
    [commitHubWorkspace]
  );

  const updateDailyRoutine = useCallback(
    async (
      localDate: string,
      patch: Partial<
        Pick<DailyRoutineEntry, 'kotobaDone' | 'kotobaMinutes' | 'bunshouDone' | 'bunshouMinutes'>
      >
    ) => {
      const prev = stateRef.current.dailyRoutineByDate[localDate] ?? {
        localDate,
        kotobaDone: false,
        kotobaMinutes: 0,
        bunshouDone: false,
        bunshouMinutes: 0,
        updatedAt: new Date().toISOString(),
      };
      const next: DailyRoutineEntry = {
        ...prev,
        ...patch,
        kotobaMinutes: Math.max(0, patch.kotobaMinutes ?? prev.kotobaMinutes),
        bunshouMinutes: Math.max(0, patch.bunshouMinutes ?? prev.bunshouMinutes),
        updatedAt: new Date().toISOString(),
      };
      stateRef.current = {
        ...stateRef.current,
        revision: stateRef.current.revision + 1,
        dailyRoutineByDate: { ...stateRef.current.dailyRoutineByDate, [localDate]: next },
      };
      setState((s) => ({
        ...s,
        revision: s.revision + 1,
        dailyRoutineByDate: { ...s.dailyRoutineByDate, [localDate]: next },
      }));
      try {
        await repoRef.current.saveRoutineEntry(next);
      } catch {
        // fallback state remains updated
      }
    },
    []
  );

  const logCompanionLaunch = useCallback(async (appId: CompanionAppId, sectionKey?: string) => {
    const nowIso = new Date().toISOString();
    const localDate = toLocalDateKey(new Date());
    const prev = stateRef.current.dailyRoutineByDate[localDate] ?? {
      localDate,
      kotobaDone: false,
      kotobaMinutes: 0,
      bunshouDone: false,
      bunshouMinutes: 0,
      updatedAt: nowIso,
    };
    const next: DailyRoutineEntry = {
      ...prev,
      ...(appId === 'kotoba'
        ? { kotobaLastLaunchedAt: nowIso }
        : { bunshouLastLaunchedAt: nowIso }),
      updatedAt: nowIso,
    };

    // Remember last section launched so Kotoba/Bunshō pillar CTAs can resume directly
    let updatedSettings: LearnerSettings | null = null;
    if (appId === 'kotoba' && isKotobaSectionKey(sectionKey)) {
      updatedSettings = {
        ...stateRef.current.settings,
        companionConfig: normalizeCompanionConfig({
          ...stateRef.current.settings.companionConfig,
          lastKotobaSection: sectionKey,
        }),
      };
    } else if (appId === 'bunshou' && isBunshouSectionKey(sectionKey)) {
      updatedSettings = {
        ...stateRef.current.settings,
        companionConfig: normalizeCompanionConfig({
          ...stateRef.current.settings.companionConfig,
          lastBunshouSection: sectionKey,
        }),
      };
    }

    stateRef.current = {
      ...stateRef.current,
      revision: stateRef.current.revision + 1,
      ...(updatedSettings ? { settings: updatedSettings } : {}),
      dailyRoutineByDate: { ...stateRef.current.dailyRoutineByDate, [localDate]: next },
    };
    setState((s) => ({
      ...s,
      revision: s.revision + 1,
      ...(updatedSettings ? { settings: updatedSettings } : {}),
      dailyRoutineByDate: { ...s.dailyRoutineByDate, [localDate]: next },
    }));
    try {
      await Promise.all([
        repoRef.current.saveRoutineEntry(next),
        updatedSettings ? repoRef.current.saveSettings(updatedSettings) : Promise.resolve(),
      ]);
    } catch {
      // non-blocking
    }
  }, []);

  const setStudyTimerTarget = useCallback((target: StudyTimerTarget) => {
    setStudyTimer((prev) => ({ ...prev, target }));
  }, []);

  const toggleStudyTimer = useCallback(() => {
    const nowMs = Date.now();
    setStudyTimer((prev) => {
      if (prev.running) {
        const delta = prev.startedAtMs ? Math.max(0, nowMs - prev.startedAtMs) : 0;
        return {
          ...prev,
          running: false,
          startedAtMs: null,
          accumulatedMs: prev.accumulatedMs + delta,
        };
      }
      return {
        ...prev,
        running: true,
        startedAtMs: nowMs,
      };
    });
  }, []);

  const resetStudyTimer = useCallback(() => {
    setStudyTimer((prev) => ({
      ...prev,
      running: false,
      startedAtMs: null,
      accumulatedMs: 0,
    }));
  }, []);

  const studyTimerRef = useRef(studyTimer);
  studyTimerRef.current = studyTimer;

  const logStudyTimerToRoutine = useCallback(async (): Promise<{
    target: StudyTimerTarget;
    minutes: number;
  } | null> => {
    const currentTimer = studyTimerRef.current;
    const nowMs = Date.now();
    const totalMs =
      currentTimer.accumulatedMs +
      (currentTimer.running && currentTimer.startedAtMs
        ? Math.max(0, nowMs - currentTimer.startedAtMs)
        : 0);
    const minutes = computeLoggedMinutes(totalMs);
    if (minutes <= 0) return null;

    const todayKey = toLocalDateKey(new Date(nowMs));
    const existing = stateRef.current.dailyRoutineByDate[todayKey];

    if (currentTimer.target === 'kotoba') {
      await updateDailyRoutine(todayKey, {
        kotobaDone: true,
        kotobaMinutes: (existing?.kotobaMinutes ?? 0) + minutes,
      });
    } else if (currentTimer.target === 'bunshou') {
      await updateDailyRoutine(todayKey, {
        bunshouDone: true,
        bunshouMinutes: (existing?.bunshouMinutes ?? 0) + minutes,
      });
    } else {
      // Log Kana focus time honestly as a completed free_practice session record
      const nowIso = new Date(nowMs).toISOString();
      const startedIso = new Date(Math.max(0, nowMs - Math.max(totalMs, minutes * 60000))).toISOString();
      const rec: CompletedSessionRecord = {
        sessionId: makeId('timer_kana'),
        purpose: 'free_practice',
        startedAt: startedIso,
        completedAt: nowIso,
        localDate: todayKey,
        activeMs: Math.max(totalMs, minutes * 60000),
        totalItems: 0,
        independentCorrect: 0,
        assistedCorrect: 0,
        incorrect: 0,
        skipped: 0,
        introducedKanaIds: [],
        reviewedTargetIds: [],
      };
      stateRef.current = {
        ...stateRef.current,
        revision: stateRef.current.revision + 1,
        sessions: [rec, ...stateRef.current.sessions],
      };
      setState((prev) => ({
        ...prev,
        revision: prev.revision + 1,
        sessions: [rec, ...prev.sessions],
      }));
      try {
        await repoRef.current.completeSession({ session: rec });
      } catch {
        // non-blocking
      }
    }

    setStudyTimer((prev) => ({
      ...prev,
      running: false,
      startedAtMs: null,
      accumulatedMs: 0,
    }));

    return { target: currentTimer.target, minutes };
  }, [updateDailyRoutine]);

  const startLessonSession = useCallback(async (lessonId: string) => {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;

    const current = stateRef.current;
    const knownIds = new Set<string>();
    for (const t of Object.values(current.targets)) {
      if (t.independentCorrectCount >= 1) knownIds.add(t.kanaId);
    }

    const items = buildLessonExerciseSequence({
      lessonId: lesson.id,
      introducedUnitIds: lesson.introducedUnitIds,
      reinforcementUnitIds: lesson.reinforcementUnitIds,
      exampleWordIds: lesson.exampleWordIds,
      knownKanaIds: knownIds,
      audioAvailable: audioCapabilities.hasJapaneseVoice,
      seed: Date.now() % 100000,
    });

    if (items.length === 0) return;

    const nowIso = new Date().toISOString();
    const checkpoint: SessionCheckpoint = {
      sessionId: makeId('sess'),
      purpose: 'lesson',
      title: lesson.title,
      lessonId: lesson.id,
      startedAt: nowIso,
      updatedAt: nowIso,
      activeMs: 0,
      items,
      currentIndex: 0,
      completedItemIds: [],
      committedEventIds: [],
      results: [],
      modifySchedule: true,
    };

    setLastSummary(null);
    activeSessionRef.current = checkpoint;
    activeSessionLiveMsRef.current = 0;
    setActiveSession(checkpoint);
    stateRef.current = { ...stateRef.current, activeCheckpoint: checkpoint };
    setState((prev) => ({ ...prev, activeCheckpoint: checkpoint }));
    try {
      await repoRef.current.saveCheckpoint(checkpoint, undefined, true);
    } catch {
      // ignore in memory fallback
    }
  }, [audioCapabilities.hasJapaneseVoice]);

  const startAdaptiveSession = useCallback(
    async (params: {
      purpose: SessionPurpose;
      title?: LocalizedText;
      exactTargetIds?:string[];
    customKanaIds?: string[];
      scriptFilter?: 'all' | 'hiragana' | 'katakana';
      maxItems?: number;
      modifySchedule?: boolean;
    }): Promise<boolean> => {
      const current = stateRef.current;
      const now = new Date();
      const items = buildAdaptiveSessionExercises({
        purpose: params.purpose,
        targets: Object.values(current.targets).filter(t=>!params.exactTargetIds||params.exactTargetIds.includes(t.targetId)),
        confusions: Object.values(current.confusions),
        settings: current.settings,
        audioAvailable: audioCapabilities.hasJapaneseVoice,
        now,
        seed: Date.now() % 100000,
        customKanaIds: params.customKanaIds,
        scriptFilter: params.scriptFilter,
        maxItems: params.maxItems,
      });

      if (items.length === 0) return false;

      const defaultTitles: Record<SessionPurpose, LocalizedText> = {
        lesson: { en: 'Lesson Practice', ko: '레슨 연습', de: 'Lektionsübung' },
        smart_daily: { en: 'Smart Daily Practice', ko: '스마트 일일 학습', de: 'Smartes Tages-Training' },
        due_reviews: { en: 'Due FSRS Reviews', ko: '예정된 FSRS 복습', de: 'Fällige FSRS-Wiederholungen' },
        free_practice: { en: 'Free Practice', ko: '자유 연습', de: 'Freies Üben' },
        weakness: { en: 'Confusion & Weakness Drill', ko: '혼동 문자·취약 보강', de: 'Verwechslungs- & Schwächen-Drill' },
        script_review: { en: 'Script Review', ko: '문자 집중 복습', de: 'Schrift-Wiederholung' },
        listening: { en: 'Listening Practice', ko: '듣기 연습', de: 'Hörtraining' },
        reading: { en: 'Reading Fluency Session', ko: '읽기 유창성 연습', de: 'Lesefluss-Training' },
        handwriting: { en: 'Handwriting Practice', ko: '필기 연습', de: 'Handschrift-Übung' },
        short_practice: { en: '5-Minute Sprint', ko: '5분 단기 연습', de: '5-Minuten-Sprint' },
        practice_no_schedule: { en: 'Practice Without Rescheduling', ko: '일정 변경 없는 연습', de: 'Üben ohne Zeitplan-Änderung' },
        assessment: { en: 'Assessment', ko: '평가', de: 'Test' },
      };

      const modifySchedule =
        params.modifySchedule !== undefined
          ? params.modifySchedule
          : params.purpose !== 'practice_no_schedule' && params.purpose !== 'free_practice';

      const nowIso = now.toISOString();
      const checkpoint: SessionCheckpoint = {
        sessionId: makeId('sess'),
        purpose: params.purpose,
        title: params.title ?? defaultTitles[params.purpose],
        startedAt: nowIso,
        updatedAt: nowIso,
        activeMs: 0,
        items,
        currentIndex: 0,
        completedItemIds: [],
        committedEventIds: [],
        results: [],
        modifySchedule,
      };

      setLastSummary(null);
      activeSessionRef.current = checkpoint;
      activeSessionLiveMsRef.current = 0;
      setActiveSession(checkpoint);
      stateRef.current = { ...stateRef.current, activeCheckpoint: checkpoint };
      setState((prev) => ({ ...prev, activeCheckpoint: checkpoint }));
      try {
        await repoRef.current.saveCheckpoint(checkpoint, undefined, true);
      } catch {
        // ignore
      }
      return true;
    },
    [audioCapabilities.hasJapaneseVoice]
  );

  const startAssessmentSession = useCallback(
    async (scope: AssessmentScopeId, weakKanaIds?: string[]): Promise<boolean> => {
      const items = generateAssessmentExercises({
        scope,
        audioAvailable: audioCapabilities.hasJapaneseVoice,
        weakKanaIds,
        seed: Date.now() % 100000,
      });
      if (items.length === 0) return false;

      const scopeDef = ASSESSMENT_SCOPES.find((s) => s.id === scope);
      const scopeTitle: LocalizedText = weakKanaIds?.length
        ? {
            en: 'Targeted Weak-Item Retest',
            ko: '취약 항목 재평가',
            de: 'Gezielter Schwächen-Nachtest',
          }
        : scopeDef?.title ?? {
            en: `Assessment: ${scope.replace(/_/g, ' ')}`,
            ko: `진단 평가 (${scope.replace(/_/g, ' ')})`,
            de: `Test: ${scope.replace(/_/g, ' ')}`,
          };

      const nowIso = new Date().toISOString();
      const checkpoint: SessionCheckpoint = {
        sessionId: makeId('asmt'),
        purpose: 'assessment',
        assessmentScope: scope,
        title: scopeTitle,
        startedAt: nowIso,
        updatedAt: nowIso,
        activeMs: 0,
        items,
        currentIndex: 0,
        completedItemIds: [],
        committedEventIds: [],
        results: [],
        modifySchedule: false,
      };

      setLastSummary(null);
      activeSessionRef.current = checkpoint;
      activeSessionLiveMsRef.current = 0;
      setActiveSession(checkpoint);
      stateRef.current = { ...stateRef.current, activeCheckpoint: checkpoint };
      setState((prev) => ({ ...prev, activeCheckpoint: checkpoint }));
      try {
        await repoRef.current.saveCheckpoint(checkpoint, undefined, true);
      } catch {
        // ignore
      }
      return true;
    },
    [audioCapabilities.hasJapaneseVoice]
  );

  const resumeSavedCheckpoint = useCallback(() => {
    if (stateRef.current.activeCheckpoint) {
      setLastSummary(null);
      activeSessionRef.current = stateRef.current.activeCheckpoint;
      activeSessionLiveMsRef.current = stateRef.current.activeCheckpoint.activeMs;
      setActiveSession(stateRef.current.activeCheckpoint);
    }
  }, []);

  const discardSavedCheckpoint = useCallback(async () => {
    const id = stateRef.current.activeCheckpoint?.sessionId;
    activeSessionRef.current = null;
    activeSessionLiveMsRef.current = 0;
    setActiveSession(null);
    stateRef.current = { ...stateRef.current, activeCheckpoint: null };
    setState((prev) => ({ ...prev, activeCheckpoint: null }));
    if (id) {
      try {
        await repoRef.current.saveCheckpoint(null, id, true);
      } catch {
        // ignore
      }
    }
  }, []);

  const pauseAndExitSession = useCallback(async (updatedCheckpoint: SessionCheckpoint) => {
    audioPortRef.current.stop();
    const stamped = {
      ...updatedCheckpoint,
      activeMs: Math.max(updatedCheckpoint.activeMs, activeSessionLiveMsRef.current),
      updatedAt: new Date().toISOString(),
    };
    try { await repoRef.current.saveCheckpoint(stamped); }
    catch(error){if(repoRef.current.kind==='host-supplied')throw error}
    activeSessionRef.current = null;
    activeSessionLiveMsRef.current = 0;
    setActiveSession(null);
    stateRef.current = { ...stateRef.current, activeCheckpoint: stamped };
    setState((prev) => ({ ...prev, activeCheckpoint: stamped }));
  }, []);

  const commitExerciseAttempt = useCallback(
    async (params: {
      exercise: ExerciseItem;
      outcome: EvaluationOutcome;
      userAnswer: string;
      hintsUsed: string[];
      isFirstAttempt: boolean;
      ratingOverride?: FsrsRatingValue;
      confusedWithKanaId?: string;
      responseTimeMs?: number;
      nextCheckpoint: SessionCheckpoint;
    }): Promise<{ reviewEvent?: ReviewEvent }> => {
      const current = stateRef.current;
      const now = new Date();
      const nowIso = now.toISOString();
      const localDate = toLocalDateKey(now);
      const { exercise, outcome, userAnswer, hintsUsed, isFirstAttempt, ratingOverride, confusedWithKanaId, responseTimeMs } = params;

      const targetId = makeTargetId(exercise.kanaId, exercise.skill);
      let existingTarget = current.targets[targetId];
      let updatedTarget: MemoryTargetState | undefined;
      let reviewEvent: ReviewEvent | undefined;

      const eligibility = evaluateSchedulingEligibility({
        exercise,
        outcome,
        modifySchedule: params.nextCheckpoint.modifySchedule,
        hintsUsed,
      });

      if (exercise.family === 'discovery') {
        if (!existingTarget) {
          existingTarget = await createMemoryTarget(
            exercise.kanaId,
            'recognition',
            now,
            current.settings.desiredRetention
          );
        }
        updatedTarget = {
          ...existingTarget,
          exposureCount: existingTarget.exposureCount + 1,
        };
      } else if (eligibility.eligible) {
        if (!existingTarget) {
          existingTarget = await createMemoryTarget(
            exercise.kanaId,
            exercise.skill,
            now,
            current.settings.desiredRetention
          );
        }
        const chosenRating: FsrsRatingValue =
          outcome === 'incorrect' || outcome === 'revealed'
            ? 1
            : ratingOverride ?? eligibility.suggestedRating ?? 3;

        const applied = await applyScheduledReview({
          target: existingTarget,
          rating: chosenRating,
          now,
          sessionId: params.nextCheckpoint.sessionId,
          exerciseFamily: exercise.family,
          exerciseId: exercise.id,
          evaluationMethod: exercise.answerInterface === 'self_assessment' ? 'self_assessment' : 'deterministic',
          hintsUsed,
          outcome,
          eventId: makeId('rev'),
          desiredRetention: current.settings.desiredRetention,
          establishesIndependentRetrieval: exercise.establishesIndependentRetrieval,
          fontStyle: exercise.fontStyle,
        });
        updatedTarget = applied.updatedTarget;
        reviewEvent = applied.reviewEvent;
      } else if (existingTarget && outcome === 'correct' && exercise.establishesIndependentRetrieval && hintsUsed.length === 0) {
        // Non-scheduled practice still tracks font recognition cleanly without altering FSRS card
        if (!existingTarget.fontsRecognized.includes(exercise.fontStyle)) {
          updatedTarget = {
            ...existingTarget,
            fontsRecognized: [...existingTarget.fontsRecognized, exercise.fontStyle],
          };
        }
      }

      // Confusion pair tracking (only for genuine canonical kana confusions)
      let confusionUpdate: ConfusionPairStat | undefined;
      if (confusedWithKanaId && KANA_BY_ID[confusedWithKanaId] && confusedWithKanaId !== exercise.kanaId) {
        const sorted = [exercise.kanaId, confusedWithKanaId].sort();
        const pairKey = `${sorted[0]}|${sorted[1]}`;
        const prevConf = current.confusions[pairKey];
        confusionUpdate = {
          pairKey,
          expectedId: exercise.kanaId,
          chosenId: confusedWithKanaId,
          errorCount: (prevConf?.errorCount ?? 0) + 1,
          resolvedCount: prevConf?.resolvedCount ?? 0,
          lastErrorAt: nowIso,
          dismissed: false,
        };
      } else if ((outcome === 'correct' || outcome === 'alternative_valid') && hintsUsed.length === 0) {
        // Check if resolving an active confusion involving this kana
        const related = Object.values(current.confusions).find(
          (c) => !c.dismissed && c.errorCount > c.resolvedCount && (c.expectedId === exercise.kanaId || c.chosenId === exercise.kanaId)
        );
        if (related) {
          confusionUpdate = { ...related, resolvedCount: related.resolvedCount + 1 };
        }
      }

      const attempt: AttemptEvidence = {
        attemptId: makeId('att'),
        timestamp: nowIso,
        localDate,
        sessionId: params.nextCheckpoint.sessionId,
        exerciseId: exercise.id,
        kanaId: exercise.kanaId,
        skill: exercise.skill,
        exerciseFamily: exercise.family,
        outcome,
        userAnswer,
        expectedAnswers: exercise.expectedAnswers,
        confusedWithKanaId,
        hintsUsed,
        responseTimeMs,
        fontStyle: exercise.fontStyle,
        scheduledReviewApplied: Boolean(reviewEvent),
        isFirstAttempt,
      };

      const updatedCheckpoint: SessionCheckpoint = {
        ...params.nextCheckpoint,
        updatedAt: nowIso,
        committedEventIds: reviewEvent
          ? [...params.nextCheckpoint.committedEventIds, reviewEvent.eventId]
          : params.nextCheckpoint.committedEventIds,
        results: params.nextCheckpoint.results.map((r, idx) =>
          idx === params.nextCheckpoint.results.length - 1 && reviewEvent
            ? { ...r, eventId: reviewEvent.eventId }
            : r
        ),
      };

      const nextState: LearnerStateSnapshot = {
        ...stateRef.current,
        targets: updatedTarget
          ? { ...stateRef.current.targets, [updatedTarget.targetId]: updatedTarget }
          : stateRef.current.targets,
        reviewEvents: reviewEvent ? [reviewEvent, ...stateRef.current.reviewEvents] : stateRef.current.reviewEvents,
        attempts: [attempt, ...stateRef.current.attempts].slice(0, 1500),
        confusions: confusionUpdate
          ? { ...stateRef.current.confusions, [confusionUpdate.pairKey]: confusionUpdate }
          : stateRef.current.confusions,
        activeCheckpoint: updatedCheckpoint,
      };
      try {
        await repoRef.current.commitReview({
          target: updatedTarget,
          reviewEvent,
          attempt,
          confusionUpdate,
          checkpoint: updatedCheckpoint,
        });
      } catch(error) {
        // The embedded host is durable and revision checked. A conflict must
        // not advance the card, produce evidence, or report a successful save.
        if(repoRef.current.kind==='host-supplied')throw error;
      }
      activeSessionRef.current = updatedCheckpoint;
      stateRef.current = nextState;
      setActiveSession(updatedCheckpoint);
      setState(nextState);

      if (evidenceSinkRef.current) {
        const evidenceEvent = reviewEvent
          ? reviewEventToEvidenceEvent(reviewEvent, {
              exerciseId: exercise.id,
              responseTimeMs,
              isAssessment: params.nextCheckpoint.purpose === 'assessment',
            })
          : attemptToEvidenceEvent(attempt, {
              exerciseId: exercise.id,
              isAssessment: params.nextCheckpoint.purpose === 'assessment',
              establishesIndependentRetrieval: exercise.establishesIndependentRetrieval,
            });
        void Promise.resolve(evidenceSinkRef.current.emit(evidenceEvent)).catch(() => {
          // non-blocking evidence sink
        });
      }

      return { reviewEvent };
    },
    []
  );

  const completeCurrentSession = useCallback(async (finalCheckpoint: SessionCheckpoint) => {
    if(!checkpointReadyToComplete(finalCheckpoint)||stateRef.current.activeCheckpoint?.sessionId!==finalCheckpoint.sessionId)throw Error("Incomplete or changed session");
    audioPortRef.current.stop();
    const current = stateRef.current;
    const now = new Date();
    const nowIso = now.toISOString();
    const localDate = toLocalDateKey(now);

    const results = finalCheckpoint.results;
    const independentCorrect = results.filter(
      (r) => (r.outcome === 'correct' || r.outcome === 'alternative_valid') && r.hintsUsed.length === 0
    ).length;
    const assistedCorrect = results.filter(
      (r) => r.outcome === 'assisted' || ((r.outcome === 'correct' || r.outcome === 'alternative_valid') && r.hintsUsed.length > 0)
    ).length;
    const incorrect = results.filter((r) => r.outcome === 'incorrect' || r.outcome === 'revealed').length;
    const skipped = results.filter((r) => r.outcome === 'skipped').length;
    const missedKanaIds = Array.from(
      new Set(results.filter((r) => r.outcome === 'incorrect' || r.outcome === 'revealed').map((r) => r.kanaId))
    );

    const existingCompletion=current.sessions.find(s=>s.sessionId===finalCheckpoint.sessionId);
    const completedRecord: CompletedSessionRecord = existingCompletion??{
      sessionId: finalCheckpoint.sessionId,
      purpose: finalCheckpoint.purpose,
      lessonId: finalCheckpoint.lessonId,
      startedAt: finalCheckpoint.startedAt,
      completedAt: nowIso,
      localDate,
      activeMs: finalCheckpoint.activeMs,
      totalItems: finalCheckpoint.items.length,
      independentCorrect,
      assistedCorrect,
      incorrect,
      skipped,
      introducedKanaIds: finalCheckpoint.items.filter((i) => i.family === 'discovery').map((i) => i.kanaId),
      reviewedTargetIds: finalCheckpoint.committedEventIds,
    };

    const scoredDenom = independentCorrect + assistedCorrect + incorrect;
    const scorePct = scoredDenom > 0 ? Math.round(((independentCorrect + assistedCorrect) / scoredDenom) * 100) : 100;

    let lessonProgress: LessonProgressRecord | undefined;
    if (finalCheckpoint.lessonId && !existingCompletion) {
      const prevL = current.lessons[finalCheckpoint.lessonId];
      lessonProgress = {
        lessonId: finalCheckpoint.lessonId,
        status: 'completed',
        startedAt: prevL?.startedAt ?? finalCheckpoint.startedAt,
        completedAt: nowIso,
        completionCount: (prevL?.completionCount ?? 0) + 1,
        lastScorePercent: scorePct,
      };
    }

    let assessment: AssessmentRecord | undefined;
    if (finalCheckpoint.purpose === 'assessment' && finalCheckpoint.assessmentScope && !existingCompletion) {
      const testedKanaIds = Array.from(new Set(finalCheckpoint.items.map((i) => i.kanaId)));
      const firstAttemptCorrect = results.filter(
        (r) => r.isFirstAttempt && (r.outcome === 'correct' || r.outcome === 'alternative_valid') && r.hintsUsed.length === 0
      ).length;
      const denom = results.length - skipped;
      const accuracyPercent = denom > 0 ? Math.round((firstAttemptCorrect / denom) * 100) : null;

      let recommendedPath = current.settings.preferredPath;
      let recommendedLessonId: string | undefined;
      if (finalCheckpoint.assessmentScope === 'placement') {
        const pathLessons = getLessonsForPath(recommendedPath);
        if ((accuracyPercent ?? 0) >= 85) {
          recommendedLessonId = pathLessons[pathLessons.length - 1]?.id;
        } else if ((accuracyPercent ?? 0) >= 55) {
          recommendedLessonId = pathLessons[Math.floor(pathLessons.length / 2)]?.id;
        } else {
          recommendedLessonId = pathLessons[0]?.id;
        }
      }

      assessment = {
        assessmentId: 'asmt_rec:'+finalCheckpoint.sessionId,
        scope: finalCheckpoint.assessmentScope,
        completedAt: nowIso,
        localDate,
        totalQuestions: finalCheckpoint.items.length,
        firstAttemptCorrect,
        assistedCount: assistedCorrect,
        incorrectCount: incorrect,
        skippedCount: skipped,
        unavailableCount: 0,
        testedKanaIds,
        weakKanaIds: missedKanaIds,
        accuracyPercent,
        recommendedPath,
        recommendedLessonId,
      };
    }

    // Finalize durable storage before showing the learner a successful summary.
    await repoRef.current.completeSession({ session: completedRecord, lessonProgress, assessment });
    activeSessionRef.current = null;
    activeSessionLiveMsRef.current = 0;
    setActiveSession(null);
    setLastSummary({
      session: completedRecord,
      title: finalCheckpoint.title,
      missedKanaIds,
      assessment,
    });

    const completedState: LearnerStateSnapshot = {
      ...stateRef.current,
      activeCheckpoint: null,
      sessions: existingCompletion ? stateRef.current.sessions : [completedRecord, ...stateRef.current.sessions],
      lessons: lessonProgress
        ? { ...stateRef.current.lessons, [lessonProgress.lessonId]: lessonProgress }
        : stateRef.current.lessons,
      assessments: assessment ? [assessment, ...stateRef.current.assessments] : stateRef.current.assessments,
    };
    stateRef.current = completedState;
    setState(completedState);

  }, []);

  const undoReviewEvent = useCallback(async (eventId: string): Promise<boolean> => {
    const current = stateRef.current;
    const ev = current.reviewEvents.find((e) => e.eventId === eventId);
    if (!ev || ev.undone) return false;
    const target = current.targets[ev.targetId];
    if (!target) return false;

    const { restoredTarget, reversedEvent } = undoScheduledReview(target, ev, new Date());

    const nextState: LearnerStateSnapshot = {
      ...stateRef.current,
      targets: { ...stateRef.current.targets, [restoredTarget.targetId]: restoredTarget },
      reviewEvents: stateRef.current.reviewEvents.map((e) => (e.eventId === eventId ? reversedEvent : e)),
    };
    stateRef.current = nextState;
    setState(nextState);

    try {
      await repoRef.current.commitUndo({ restoredTarget, reversedEvent });
    } catch {
      // ignore
    }
    return true;
  }, []);

  const toggleSuspendTarget = useCallback(async (targetId: string) => {
    const existing = stateRef.current.targets[targetId];
    if (!existing) return;
    const updated = { ...existing, suspended: !existing.suspended };
    stateRef.current = { ...stateRef.current, targets: { ...stateRef.current.targets, [targetId]: updated } };
    setState((prev) => ({ ...prev, targets: { ...prev.targets, [targetId]: updated } }));
    try {
      await repoRef.current.saveTarget(updated);
    } catch {
      // ignore
    }
  }, []);

  const recordHandwritingPractice = useCallback(
    async (
      kanaId: string,
      rating: FsrsRatingValue,
      options?: { drawingMode?: 'guided' | 'assisted' | 'freehand' }
    ) => {
      const current = stateRef.current;
      const now = new Date();
      const tid = makeTargetId(kanaId, 'handwriting');
      const target =
        current.targets[tid] ??
        (await createMemoryTarget(kanaId, 'handwriting', now, current.settings.desiredRetention));

      const drawingMode = options?.drawingMode ?? 'freehand';
      const isGuidedTrace = drawingMode === 'guided' || drawingMode === 'assisted';
      const hintsUsed =
        drawingMode === 'guided'
          ? ['guided_trace']
          : drawingMode === 'assisted'
            ? ['assisted_trace']
            : [];
      // Guided/assisted tracing may never grant full unassisted handwriting mastery (cap at Hard)
      const effectiveRating: FsrsRatingValue =
        isGuidedTrace && rating > 2 ? 2 : rating;
      const outcome: EvaluationOutcome =
        effectiveRating === 1 ? 'incorrect' : isGuidedTrace ? 'assisted' : 'self_assessed';

      const hwExerciseId = `hw:${kanaId}:${drawingMode}`;
      const { updatedTarget, reviewEvent } = await applyScheduledReview({
        target,
        rating: effectiveRating,
        now,
        sessionId: makeId('hw'),
        exerciseFamily: 'handwriting_self_compare',
        exerciseId: hwExerciseId,
        evaluationMethod: 'self_assessment',
        hintsUsed,
        outcome,
        eventId: makeId('rev_hw'),
        desiredRetention: current.settings.desiredRetention,
        establishesIndependentRetrieval: false,
        fontStyle: 'brush',
      });

      const attempt: AttemptEvidence = {
        attemptId: makeId('att_hw'),
        timestamp: now.toISOString(),
        localDate: toLocalDateKey(now),
        sessionId: reviewEvent.sessionId,
        exerciseId: hwExerciseId,
        kanaId,
        skill: 'handwriting',
        exerciseFamily: 'handwriting_self_compare',
        outcome,
        userAnswer: `self-rating:${effectiveRating}:${drawingMode}`,
        expectedAnswers: [KANA_BY_ID[kanaId]?.char ?? kanaId],
        hintsUsed,
        fontStyle: 'brush',
        scheduledReviewApplied: true,
        isFirstAttempt: true,
      };

      setState((prev) => ({
        ...prev,
        targets: { ...prev.targets, [updatedTarget.targetId]: updatedTarget },
        reviewEvents: [reviewEvent, ...prev.reviewEvents],
        attempts: [attempt, ...prev.attempts].slice(0, 1500),
      }));

      try {
        await repoRef.current.commitReview({ target: updatedTarget, reviewEvent, attempt });
      } catch {
        // ignore
      }

      if (evidenceSinkRef.current) {
        void Promise.resolve(
          evidenceSinkRef.current.emit(
            reviewEventToEvidenceEvent(reviewEvent, {
              sourceModule: 'kana:handwriting',
              fontStyle: 'brush',
            })
          )
        ).catch(() => {});
      }
    },
    []
  );

  const recordFlashcardFsrsReview = useCallback(
    async (params: {
      kanaId: string;
      direction: ResolvedCardDirection;
      knew: boolean;
      fontStyle: JapaneseFontStyle;
    }): Promise<string | undefined> => {
      const unit = KANA_BY_ID[params.kanaId];
      if (!unit) return undefined;

      const current = stateRef.current;
      const now = new Date();
      const skill: TargetSkill =
        params.direction === 'audio_to_kana'
          ? 'audio_discrimination'
          : params.direction === 'hira_to_kata' || params.direction === 'kata_to_hira'
            ? 'sound_to_script'
            : 'recognition';
      const exerciseFamily =
        params.direction === 'audio_to_kana'
          ? ('audio_recognition' as const)
          : params.direction === 'hira_to_kata' || params.direction === 'kata_to_hira'
            ? ('script_correspondence' as const)
            : ('character_recognition' as const);
      const rating: FsrsRatingValue = params.knew ? 3 : 1;
      const tid = makeTargetId(params.kanaId, skill);
      const target =
        current.targets[tid] ??
        (await createMemoryTarget(params.kanaId, skill, now, current.settings.desiredRetention));

      const fcExerciseId = `fc:${params.kanaId}:${params.direction}`;
      const { updatedTarget, reviewEvent } = await applyScheduledReview({
        target,
        rating,
        now,
        sessionId: makeId('fc'),
        exerciseFamily,
        exerciseId: fcExerciseId,
        evaluationMethod: 'self_assessment',
        hintsUsed: [],
        outcome: params.knew ? 'self_assessed' : 'incorrect',
        eventId: makeId('rev_fc'),
        desiredRetention: current.settings.desiredRetention,
        establishesIndependentRetrieval: false,
        fontStyle: params.fontStyle,
      });

      const attempt: AttemptEvidence = {
        attemptId: makeId('att_fc'),
        timestamp: now.toISOString(),
        localDate: toLocalDateKey(now),
        sessionId: reviewEvent.sessionId,
        exerciseId: fcExerciseId,
        kanaId: params.kanaId,
        skill,
        exerciseFamily,
        outcome: params.knew ? 'self_assessed' : 'incorrect',
        userAnswer: params.knew ? 'flashcard:know' : 'flashcard:learning',
        expectedAnswers: [unit.romaji, unit.char],
        hintsUsed: [],
        fontStyle: params.fontStyle,
        scheduledReviewApplied: true,
        isFirstAttempt: true,
      };

      const nextTargets = { ...stateRef.current.targets, [updatedTarget.targetId]: updatedTarget };
      const nextReviewEvents = [reviewEvent, ...stateRef.current.reviewEvents];
      const nextAttempts = [attempt, ...stateRef.current.attempts].slice(0, 1500);

      stateRef.current = {
        ...stateRef.current,
        targets: nextTargets,
        reviewEvents: nextReviewEvents,
        attempts: nextAttempts,
      };

      setState((prev) => ({
        ...prev,
        targets: { ...prev.targets, [updatedTarget.targetId]: updatedTarget },
        reviewEvents: [reviewEvent, ...prev.reviewEvents],
        attempts: [attempt, ...prev.attempts].slice(0, 1500),
      }));

      try {
        await repoRef.current.commitReview({ target: updatedTarget, reviewEvent, attempt });
      } catch {
        // ignore
      }

      if (evidenceSinkRef.current) {
        void Promise.resolve(
          evidenceSinkRef.current.emit(
            reviewEventToEvidenceEvent(reviewEvent, { sourceModule: 'kana:flashcards' })
          )
        ).catch(() => {});
      }

      return reviewEvent.eventId;
    },
    []
  );

  const launchCustomPractice = useCallback(
    (payload: {
      filterId?: CustomSmartFilterId;
      kanaIds?: string[];
      studioMode?: CustomStudioMode;
      exerciseTypes?: CustomExerciseType[];
      autoStart: boolean;
    }) => {
      setPendingCustomLaunch(payload);
      navigateTo({ route: 'academy', academyTab: 'practice', openGames: false });
    },
    [navigateTo]
  );

  const clearPendingCustomLaunch = useCallback(() => {
    setPendingCustomLaunch(null);
  }, []);

  const recordCustomPracticeAttempt = useCallback(
    async (params: {
      sessionId: string;
      kanaId: string;
      exerciseType: CustomExerciseType;
      correct: boolean;
      revealed: boolean;
      userAnswer: string;
      expectedAnswers: string[];
      fontStyle: JapaneseFontStyle;
      responseTimeMs: number;
      confusedWithKanaId?: string;
    }): Promise<string | undefined> => {
      const unit = KANA_BY_ID[params.kanaId];
      if (!unit) return undefined;

      const current = stateRef.current;
      const now = new Date();
      const skill: TargetSkill =
        params.exerciseType === 'instant_typing'
          ? 'character_to_sound'
          : params.exerciseType === 'audio_listening'
            ? 'audio_discrimination'
            : params.exerciseType === 'script_pair'
              ? 'sound_to_script'
              : 'recognition';
      const exerciseFamily =
        params.exerciseType === 'instant_typing'
          ? ('independent_retrieval' as const)
          : params.exerciseType === 'audio_listening'
            ? ('audio_recognition' as const)
            : params.exerciseType === 'word_reading'
              ? ('reading_fluency' as const)
              : params.exerciseType === 'script_pair'
                ? ('script_correspondence' as const)
                : ('character_discrimination' as const);

      const hintsUsed = params.revealed ? ['reveal'] : [];
      const outcome: EvaluationOutcome = params.revealed
        ? 'revealed'
        : params.correct
          ? 'correct'
          : 'incorrect';
      // Answer-revealing prompts NEVER grant independent recall and always grade Again (1)
      const rating: FsrsRatingValue = params.revealed || !params.correct ? 1 : 3;
      const establishesIndependentRetrieval =
        params.exerciseType === 'instant_typing' && params.correct && !params.revealed;

      const tid = makeTargetId(params.kanaId, skill);
      const target =
        current.targets[tid] ??
        (await createMemoryTarget(params.kanaId, skill, now, current.settings.desiredRetention));

      const cpExerciseId = `cp:${params.kanaId}:${params.exerciseType}`;
      const { updatedTarget, reviewEvent } = await applyScheduledReview({
        target,
        rating,
        now,
        sessionId: params.sessionId,
        exerciseFamily,
        exerciseId: cpExerciseId,
        evaluationMethod: 'deterministic',
        hintsUsed,
        outcome,
        eventId: makeId('rev_cp'),
        desiredRetention: current.settings.desiredRetention,
        establishesIndependentRetrieval,
        fontStyle: params.fontStyle,
      });

      const attempt: AttemptEvidence = {
        attemptId: makeId('att_cp'),
        timestamp: now.toISOString(),
        localDate: toLocalDateKey(now),
        sessionId: params.sessionId,
        exerciseId: cpExerciseId,
        kanaId: params.kanaId,
        skill,
        exerciseFamily,
        outcome,
        userAnswer: params.userAnswer,
        expectedAnswers: params.expectedAnswers,
        hintsUsed,
        responseTimeMs: params.responseTimeMs,
        fontStyle: params.fontStyle,
        scheduledReviewApplied: true,
        isFirstAttempt: true,
      };

      let updatedConfusion: ConfusionPairStat | undefined;
      if (
        !params.correct &&
        params.confusedWithKanaId &&
        params.confusedWithKanaId !== params.kanaId &&
        KANA_BY_ID[params.confusedWithKanaId]
      ) {
        const pairKey = [params.kanaId, params.confusedWithKanaId].sort().join('<>');
        const prevC = current.confusions[pairKey];
        updatedConfusion = {
          pairKey,
          expectedId: params.kanaId,
          chosenId: params.confusedWithKanaId,
          errorCount: (prevC?.errorCount ?? 0) + 1,
          resolvedCount: prevC?.resolvedCount ?? 0,
          lastErrorAt: now.toISOString(),
          dismissed: false,
        };
      }

      const nextTargets = { ...stateRef.current.targets, [updatedTarget.targetId]: updatedTarget };
      const nextReviewEvents = [reviewEvent, ...stateRef.current.reviewEvents];
      const nextAttempts = [attempt, ...stateRef.current.attempts].slice(0, 1500);
      const nextConfusions = updatedConfusion
        ? { ...stateRef.current.confusions, [updatedConfusion.pairKey]: updatedConfusion }
        : stateRef.current.confusions;

      stateRef.current = {
        ...stateRef.current,
        targets: nextTargets,
        reviewEvents: nextReviewEvents,
        attempts: nextAttempts,
        confusions: nextConfusions,
      };

      setState((prev) => ({
        ...prev,
        targets: { ...prev.targets, [updatedTarget.targetId]: updatedTarget },
        reviewEvents: [reviewEvent, ...prev.reviewEvents],
        attempts: [attempt, ...prev.attempts].slice(0, 1500),
        confusions: updatedConfusion
          ? { ...prev.confusions, [updatedConfusion.pairKey]: updatedConfusion }
          : prev.confusions,
      }));

      try {
        await repoRef.current.commitReview({
          target: updatedTarget,
          reviewEvent,
          attempt,
          confusionUpdate: updatedConfusion,
        });
      } catch {
        // ignore
      }

      if (evidenceSinkRef.current) {
        void Promise.resolve(
          evidenceSinkRef.current.emit(
            reviewEventToEvidenceEvent(reviewEvent, {
              sourceModule: 'kana:custom_practice',
              fontStyle: params.fontStyle,
            })
          )
        ).catch(() => {});
      }

      return reviewEvent.eventId;
    },
    []
  );

  const recordGameResult = useCallback(
    async (record: Omit<GameRecord, 'recordId' | 'playedAt' | 'localDate'>) => {
      const now = new Date();
      const full: GameRecord = {
        ...record,
        recordId: makeId('game'),
        playedAt: now.toISOString(),
        localDate: toLocalDateKey(now),
      };
      try {
        await repoRef.current.saveGameRecord(full);
        setState((prev) => ({ ...prev, games: [full, ...prev.games] }));
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const toggleBookmark = useCallback(async (kanaId: string) => {
    const active = !stateRef.current.bookmarks.includes(kanaId);
    setState((prev) => ({
      ...prev,
      bookmarks: active
        ? [...prev.bookmarks, kanaId]
        : prev.bookmarks.filter((id) => id !== kanaId),
    }));
    try {
      await repoRef.current.toggleBookmark(kanaId, active);
    } catch {
      // ignore
    }
  }, []);

  const saveKanaNote = useCallback(async (kanaId: string, text: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (text.trim()) nextNotes[kanaId] = text.trim();
      else delete nextNotes[kanaId];
      return { ...prev, notes: nextNotes };
    });
    try {
      await repoRef.current.saveNote(kanaId, text);
    } catch {
      // ignore
    }
  }, []);

  const dismissConfusion = useCallback(async (pairKey: string) => {
    const existing = stateRef.current.confusions[pairKey];
    if (!existing) return;
    const updated = { ...existing, dismissed: true };
    setState((prev) => ({ ...prev, confusions: { ...prev.confusions, [pairKey]: updated } }));
    try {
      await repoRef.current.saveConfusion(updated);
    } catch {
      // ignore
    }
  }, []);

  const importBackup = useCallback(
    async (envelope: PortableBackupEnvelope, mode: 'replace' | 'merge') => {
      const nextSnapshot =
        mode === 'replace'
          ? envelopeToSnapshot(envelope)
          : mergeBackupIntoSnapshot(stateRef.current, envelope);
      activeSessionRef.current = null;
      activeSessionLiveMsRef.current = 0;
      setActiveSession(null);
      setLastSummary(null);
      stateRef.current = nextSnapshot;
      setState(nextSnapshot);
      try {
        await repoRef.current.replaceAll(nextSnapshot);
      } catch {
        // ignore
      }
    },
    []
  );

  const resetDataScope = useCallback(async (scope: 'reviews' | 'games' | 'recordings' | 'all') => {
    try {
      await repoRef.current.clearScope(scope);
    } catch {
      // ignore
    }
    if (scope === 'recordings') {
      setRecordings([]);
      return;
    }
    if (scope === 'games') {
      stateRef.current = { ...stateRef.current, games: [] };
      setState((prev) => ({ ...prev, games: [] }));
      return;
    }
    if (scope === 'reviews') {
      activeSessionRef.current = null;
      activeSessionLiveMsRef.current = 0;
      setActiveSession(null);
      setLastSummary(null);
      const nextState: LearnerStateSnapshot = {
        ...stateRef.current,
        targets: {},
        reviewEvents: [],
        attempts: [],
        confusions: {},
        activeCheckpoint: null,
      };
      stateRef.current = nextState;
      setState(nextState);
      return;
    }
    activeSessionRef.current = null;
    activeSessionLiveMsRef.current = 0;
    setActiveSession(null);
    setLastSummary(null);
    setRecordings([]);
    const fresh = { ...createEmptySnapshot(stateRef.current.storageStatus), settings: { ...DEFAULT_SETTINGS } };
    stateRef.current = fresh;
    setState(fresh);
  }, []);

  const saveVoiceRecording = useCallback(
    async (rec: Omit<PersonalRecording, 'recordingId' | 'createdAt'>) => {
      const full: PersonalRecording = {
        ...rec,
        recordingId: makeId('rec'),
        createdAt: new Date().toISOString(),
      };
      setRecordings((prev) => [full, ...prev]);
      try {
        await repoRef.current.saveRecording(full);
      } catch {
        // ignore
      }
    },
    []
  );

  const deleteVoiceRecording = useCallback(async (recordingId: string) => {
    setRecordings((prev) => prev.filter((r) => r.recordingId !== recordingId));
    try {
      await repoRef.current.deleteRecording(recordingId);
    } catch {
      // ignore
    }
  }, []);

  const now = useMemo(() => new Date(), [state.revision, state.reviewEvents.length, state.sessions.length]);

  const dailyPlan = useMemo(
    () =>
      buildDailyRecommendation({
        targets: Object.values(state.targets),
        lessonProgress: state.lessons,
        confusions: Object.values(state.confusions),
        settings: state.settings,
        now,
      }),
    [state.targets, state.lessons, state.confusions, state.settings, now]
  );

  const readiness = useMemo(
    () =>
      computeObjectiveReadiness({
        targets: Object.values(state.targets),
        assessments: state.assessments,
        now,
      }),
    [state.targets, state.assessments, now]
  );

  const dueCount = useMemo(
    () =>
      Object.values(state.targets).filter(
        (t) => (state.settings.includeHandwriting || t.skill !== 'handwriting') && isTargetDue(t, now)
      ).length,
    [state.targets, state.settings.includeHandwriting, now]
  );

  const clearReadingKatakanaLabFlag = useCallback(() => setReadingKatakanaLabFlag(false), []);
  const openCommandPalette = useCallback(() => setCommandPaletteOpen(true), []);
  const closeCommandPalette = useCallback(() => setCommandPaletteOpen(false), []);
  const toggleCommandPalette = useCallback(() => setCommandPaletteOpen((v) => !v), []);

  const localizationProfile = useMemo(
    () =>
      resolveLocalizationProfile(state.settings, {
        ...(hostPortLocalization ?? {}),
        ...(hostBindings?.localizationOverride ?? {}),
      }),
    [state.settings, hostPortLocalization, hostBindings?.localizationOverride]
  );

  const localizationPort = useMemo<LocalizationPort>(
    () =>
      hostBindings?.localizationPort ??
      createFoundationsLocalizationPort({
        getSettings: () => stateRef.current.settings,
        hostOverride: hostBindings?.localizationOverride,
      }),
    [hostBindings?.localizationPort, hostBindings?.localizationOverride]
  );

  const originRegistry = useMemo(() => createOriginContextRegistry(), []);

  const standaloneNavPort = useMemo(
    () =>
      createStandaloneNavigationPort({
        getCompanionConfig: () => stateRef.current.settings.companionConfig,
        navigateInternal: (p) => navigateTo(p),
        openKanaEntity: (kanaId) => setInspectedKanaId(kanaId),
        startLesson: (lessonId) => startLessonSession(lessonId),
        startDueReviews: () => {
          void startAdaptiveSession({ purpose: 'due_reviews' });
        },
        onExternalLaunch: (app, section) => {
          void logCompanionLaunch(app === 'bunsho' ? 'bunshou' : 'kotoba', section);
        },
        originRegistry,
      }),
    [navigateTo, startLessonSession, startAdaptiveSession, logCompanionLaunch, originRegistry]
  );

  const dispatchNavigation = useCallback(
    async (request: NavigationRequest): Promise<NavigationResult> => {
      const hasExplicitOrigin = 'origin' in request && Boolean(request.origin);
      const originToken =
        request.type === 'return-origin' || hasExplicitOrigin
          ? request.origin
          : originRegistry.register({
              route: navRef.current.route,
              academyTab: navRef.current.academyTab,
              progressTab: navRef.current.progressTab,
            });
      const normalized = toSharedNavigationRequest(
        originToken ? { ...request, origin: originToken } : request,
        originRegistry
      );

      if (hostNavPortRef.current) {
        const res = await hostNavPortRef.current.dispatch(normalized);
        if (res.handled) return res;
      }
      return standaloneNavPort.dispatch(normalized);
    },
    [standaloneNavPort, originRegistry]
  );

  const lookupLexicalSurface = useCallback(
    (request: LexicalLookupRequest): Promise<LookupResult<LexicalCandidate[]>> =>
      lexicalPortRef.current.lookupSurface(request),
    []
  );

  const exportCompleteMigration = useCallback(
    (options?: { includeRecordingBlobs?: boolean }): Promise<CompleteMigrationExportV1> =>
      exportCompleteMigrationFromRepository(repoRef.current, {
        includeRecordingBlobs: Boolean(options?.includeRecordingBlobs),
      }),
    []
  );

  const exportSharedMigrationEnvelope = useCallback(
    (options?: { includeRecordingBlobs?: boolean }): Promise<MigrationPackageEnvelope> =>
      exportSharedMigrationPackageEnvelope(repoRef.current, {
        includeRecordingBlobs: Boolean(options?.includeRecordingBlobs),
      }),
    []
  );

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      loading,
      route,
      setRoute,
      academyTab,
      setAcademyTab,
      academyGamesOpen,
      setAcademyGamesOpen,
      progressTab,
      setProgressTab,
      navigateTo,
      readingKatakanaLabFlag,
      clearReadingKatakanaLabFlag,
      writingGuideOpen,
      setWritingGuideOpen,
      commandPaletteOpen,
      openCommandPalette,
      closeCommandPalette,
      toggleCommandPalette,
      studyTimer,
      setStudyTimerTarget,
      toggleStudyTimer,
      resetStudyTimer,
      logStudyTimerToRoutine,
      activeSession,
      setLiveSessionActiveMs,
      saveActiveCardDraft,
      lastSummary,
      clearLastSummary: () => setLastSummary(null),
      inspectedKanaId,
      openCharacterModal: setInspectedKanaId,
      audioCapabilities,
      refreshAudioCapabilities,
      playAudio,
      stopAudio,
      audioNotice,
      clearAudioNotice: () => setAudioNotice(null),
      recordings,
      dailyPlan,
      readiness,
      dueCount,
      updateSettings,
      updateCompanionConfig,
      updateHubWidgets,
      resetHubWidgets,
      recordHubLookup,
      removeHubLookup,
      clearHubLookups,
      addHubCaptureItem,
      toggleHubCaptureDone,
      removeHubCaptureItem,
      clearCompletedHubCaptures,
      updateHubScratchpad,
      logCompanionLaunch,
      updateDailyRoutine,
      startLessonSession,
      startAdaptiveSession,
      startAssessmentSession,
      resumeSavedCheckpoint,
      discardSavedCheckpoint,
      pauseAndExitSession,
      commitExerciseAttempt,
      completeCurrentSession,
      undoReviewEvent,
      toggleSuspendTarget,
      recordHandwritingPractice,
      recordFlashcardFsrsReview,
      recordCustomPracticeAttempt,
      pendingCustomLaunch,
      launchCustomPractice,
      clearPendingCustomLaunch,
      saveFlashcardDeck,
      deleteFlashcardDeck,
      recordGameResult,
      toggleBookmark,
      saveKanaNote,
      dismissConfusion,
      importBackup,
      resetDataScope,
      saveVoiceRecording,
      deleteVoiceRecording,
      reloadFromStorage,
      embeddedMode,
      isHostNavigationActive,
      persistenceStatus,
      persistenceLimitation,
      localizationProfile,
      localizationPort,
      recorderPort: activeRecorderPort,
      dispatchNavigation,
      lookupLexicalSurface,
      exportCompleteMigration,
      exportSharedMigrationEnvelope,
    }),
    [
      state,
      loading,
      route,
      setRoute,
      academyTab,
      setAcademyTab,
      academyGamesOpen,
      progressTab,
      setProgressTab,
      navigateTo,
      readingKatakanaLabFlag,
      clearReadingKatakanaLabFlag,
      writingGuideOpen,
      commandPaletteOpen,
      openCommandPalette,
      closeCommandPalette,
      toggleCommandPalette,
      studyTimer,
      setStudyTimerTarget,
      toggleStudyTimer,
      resetStudyTimer,
      logStudyTimerToRoutine,
      activeSession,
      setLiveSessionActiveMs,
      saveActiveCardDraft,
      lastSummary,
      inspectedKanaId,
      audioCapabilities,
      refreshAudioCapabilities,
      playAudio,
      stopAudio,
      audioNotice,
      recordings,
      dailyPlan,
      readiness,
      dueCount,
      updateSettings,
      updateCompanionConfig,
      updateHubWidgets,
      resetHubWidgets,
      recordHubLookup,
      removeHubLookup,
      clearHubLookups,
      addHubCaptureItem,
      toggleHubCaptureDone,
      removeHubCaptureItem,
      clearCompletedHubCaptures,
      updateHubScratchpad,
      logCompanionLaunch,
      updateDailyRoutine,
      startLessonSession,
      startAdaptiveSession,
      startAssessmentSession,
      resumeSavedCheckpoint,
      discardSavedCheckpoint,
      pauseAndExitSession,
      commitExerciseAttempt,
      completeCurrentSession,
      undoReviewEvent,
      toggleSuspendTarget,
      recordHandwritingPractice,
      recordFlashcardFsrsReview,
      recordCustomPracticeAttempt,
      pendingCustomLaunch,
      launchCustomPractice,
      clearPendingCustomLaunch,
      saveFlashcardDeck,
      deleteFlashcardDeck,
      recordGameResult,
      toggleBookmark,
      saveKanaNote,
      dismissConfusion,
      importBackup,
      resetDataScope,
      saveVoiceRecording,
      deleteVoiceRecording,
      reloadFromStorage,
      embeddedMode,
      isHostNavigationActive,
      persistenceStatus,
      persistenceLimitation,
      localizationProfile,
      localizationPort,
      activeRecorderPort,
      dispatchNavigation,
      lookupLexicalSurface,
      exportCompleteMigration,
      exportSharedMigrationEnvelope,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
