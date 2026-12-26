/**
 * THIEPN JAPANESE — COMMON PRE-CONVERGENCE CONTRACT V1.0
 *
 * Framework-independent shared contract types for Bunshō (sourceApp: "bunsho")
 * enabling future source-level consolidation into Unified THIEPN Japanese
 * alongside companion applications Foundations ("foundations") and Kotoba ("kotoba").
 *
 * Zero React, DOM, Vite, or Bunshō-internal dependencies.
 */

// ---------------------------------------------------------------------------
// §3. Shared integration versions (do not independently alter)
// ---------------------------------------------------------------------------
export const UNIFIED_CONTRACT_VERSION = '2.0.0' as const;
export const PREMERGE_PROFILE_VERSION = '1.0.1' as const;

export const BUNSHO_STANDALONE_VERSION = '3.1.1' as const;
export const BUNSHO_STORAGE_SCHEMA_VERSION = 3 as const;
export const BUNSHO_CONTENT_VERSION = 'bunsho-content-3.1.1' as const;
export const BUNSHO_POLICY_VERSION = 'bunsho-eval-policy-3.1.1' as const;

// ---------------------------------------------------------------------------
// §4. Authoritative application identities
// ---------------------------------------------------------------------------
export type SourceApp = 'foundations' | 'kotoba' | 'bunsho';

export interface LegacyIdentityMapping {
  sourceApp: SourceApp;
  legacyAppId: string;
  standaloneVersion: string;
  storageKeys: readonly string[];
  schemaVersion: number;
}

// ---------------------------------------------------------------------------
// §5. Educational ownership
// ---------------------------------------------------------------------------
export type OwnershipAuthority = 'authoritative' | 'non-authoritative-overlap';

export interface EducationalOwnershipEntry {
  contentArea: string;
  domain: Domain;
  authoritativeOwner: SourceApp;
  bunshoRole: OwnershipAuthority;
  sourcePaths: readonly string[];
  notes: string;
}

// ---------------------------------------------------------------------------
// §6. Canonical entity references
// ---------------------------------------------------------------------------
export type Domain =
  | 'kana'
  | 'lexeme'
  | 'kanji'
  | 'grammar'
  | 'sentence'
  | 'reading'
  | 'expression'
  | 'assessment'
  | 'personal';

export type EntityKind =
  | 'kana-grapheme'
  | 'lexeme'
  | 'lexeme-sense'
  | 'kanji'
  | 'grammar-target'
  | 'sentence'
  | 'reading'
  | 'expression'
  | 'assessment-item'
  | 'personal-item';

export interface EntityRef {
  domain: Domain;
  kind: EntityKind;
  id: string;
  subId?: string;
}

export interface LexicalSenseRef {
  lexemeId: string;
  senseIndex: number;
}

// ---------------------------------------------------------------------------
// §7. Lexical & domain lookup contracts
// ---------------------------------------------------------------------------
export type LookupResult<T> =
  | { status: 'found'; value: T; sourceApp: SourceApp }
  | { status: 'ambiguous'; candidates: T[]; sourceApp: SourceApp }
  | { status: 'not-found' }
  | { status: 'unavailable'; requiredPack?: string }
  | { status: 'restricted'; reason?: string };

export type UiLanguage = 'en' | 'ko' | 'de';

export interface LexicalLookupRequest {
  surface: string;
  reading?: string;
  contextSentence?: string;
  preferredLanguage?: UiLanguage;
  limit?: number;
}

export interface LexicalCandidate {
  ref: EntityRef;
  senseRef?: LexicalSenseRef;
  surface: string;
  reading?: string;
  gloss?: string;
  partOfSpeech?: string;
  score?: number;
}

export interface LexicalLookupPort {
  lookupSurface(request: LexicalLookupRequest): Promise<LookupResult<LexicalCandidate>>;
  lookupById(ref: EntityRef): Promise<LookupResult<LexicalCandidate>>;
}

// ---------------------------------------------------------------------------
// §8. Scheduler & review interoperability
// ---------------------------------------------------------------------------
export type SchedulerKind =
  | 'fsrs-foundations'
  | 'fsrs-kotoba'
  | 'sm2-bunsho'
  | 'fsrs45-bunsho'
  | 'custom';

export type DueDescriptor =
  | { precision: 'timestamp'; dueAt: string }
  | { precision: 'local-date'; dueDate: string }
  | { precision: 'unscheduled' };

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewTargetEnvelope {
  targetKey: string;
  sourceApp: SourceApp;
  sourceTargetId: string;
  entity: EntityRef;
  ability: string;
  schedulerKind: SchedulerKind;
  schedulerConfigId: string;
  due: DueDescriptor;
  suspended: boolean;
  rawState: unknown;
}

export interface ReviewRequest {
  targetKey: string;
  sourceApp: SourceApp;
  sourceTargetId: string;
  entity: EntityRef;
  schedulerKind: SchedulerKind;
  rating: ReviewRating;
  reviewedAtLocalDate: string;
  eventId?: string;
}

export interface ReviewIntervalPreview {
  again: string;
  hard: string;
  good: string;
  easy: string;
}

export interface ReviewTransitionResult {
  applied: boolean;
  reason?: string;
  nextEnvelope: ReviewTargetEnvelope;
  nextRawState: unknown;
  evidenceEvent?: LearningEvidenceEvent;
}

// ---------------------------------------------------------------------------
// §9. Learning evidence events & policy authorization
// ---------------------------------------------------------------------------
export type EvidenceClass =
  | 'exposure'
  | 'assisted-practice'
  | 'independent-recall'
  | 'independent-production'
  | 'contextual-transfer'
  | 'assessment'
  | 'non-learning'
  | 'inference';

export interface LearningEvidenceEvent {
  eventId: string;
  sourceApp: SourceApp;
  timestamp: string;
  entity: EntityRef;
  ability: string;
  evidenceClass: EvidenceClass;
  mode: string;
  outcome: string;
  rating?: ReviewRating;
  score?: number;
  latencyMs?: number;
  assistance?: {
    assisted: boolean;
    reasons: string[];
  };
  context?: {
    unitId?: string;
    lessonId?: string;
    readingId?: string;
    assessmentId?: string;
    sessionId?: string;
  };
  policyVersion: string;
  contentVersion: string;
}

export interface EvidencePolicyDecision {
  authorizesSchedulerUpdate: boolean;
  authorizesMasteryPromotion: boolean;
  scope: 'target-only' | 'none';
  reason: string;
}

// ---------------------------------------------------------------------------
// §11. Navigation interoperability & logical destinations
// ---------------------------------------------------------------------------
export type UnifiedDestination = 'today' | 'learn' | 'practice' | 'review' | 'library';

export type NavigationRequest =
  | {
      type: 'open-entity';
      entity: EntityRef;
      context?: { unitId?: string; level?: string; mode?: string };
    }
  | {
      type: 'open-lesson';
      unitId?: string;
      lessonId?: string;
      level?: string;
      section?: 'courses' | 'sentences' | 'grammar' | 'reading' | 'unit';
    }
  | {
      type: 'open-practice';
      mode?: string;
      level?: string;
      unitId?: string;
      targetIds?: string[];
    }
  | {
      type: 'open-review';
      scope?: 'sentences' | 'grammar' | 'mined' | 'all' | 'workout';
      level?: string;
      unitId?: string;
      durationMinutes?: 5 | 10 | 20;
    }
  | {
      type: 'open-dictionary';
      surface: string;
      reading?: string;
      contextSentence?: string;
      entity?: EntityRef;
    }
  | {
      type: 'return-context';
      fallbackDestination?: UnifiedDestination;
    };

export interface NavigationResult {
  handled: boolean;
  delegatedToHost: boolean;
  destination?: UnifiedDestination;
  standaloneRoute?: string;
  degradedReason?: string;
}

export interface NavigationHostPort {
  navigate(request: NavigationRequest): NavigationResult | Promise<NavigationResult>;
  canHandle?(requestType: NavigationRequest['type']): boolean;
}

export interface LogicalRouteEntry {
  screenId: string;
  unifiedDestination: UnifiedDestination;
  standalonePath: string;
  isFocusedActivity: boolean;
  supportedRequests: readonly NavigationRequest['type'][];
  description: string;
}

// ---------------------------------------------------------------------------
// §12. Persistence interoperability & complete migration export
// ---------------------------------------------------------------------------
export interface StorageSourceDescriptor {
  kind: 'localStorage' | 'indexedDB' | 'memory' | 'custom';
  key: string;
  role: 'primary-state' | 'rollback-snapshot';
  schemaVersion: number;
}

export interface AttachmentInventoryEntry {
  kind: 'ephemeral-audio-recording' | 'persisted-blob';
  storageLocation: 'memory-object-url' | 'localStorage' | 'indexedDB';
  persisted: boolean;
  count: number;
  notes: string;
}

export interface MigrationExportManifest {
  unifiedContractVersion: typeof UNIFIED_CONTRACT_VERSION;
  premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;
  sourceApp: 'bunsho';
  legacyAppId: string;
  standaloneVersion: typeof BUNSHO_STANDALONE_VERSION;
  sourceSchemaVersion: number;
  contentVersion: typeof BUNSHO_CONTENT_VERSION;
  exportedAt: string;
  storageSources: StorageSourceDescriptor[];
  recordCounts: {
    sentenceReviewRecords: number;
    grammarReviewRecords: number;
    minedSentences: number;
    activeMinedSrsTargets: number;
    favorites: number;
    dailyActivityLogs: number;
    readingAssessments: number;
    readingFluencyLogs: number;
    readingWritingDrafts: number;
    practiceHistory: number;
    dialogueHistory: number;
    completedDialogues: number;
    completedInteractiveDialogues: number;
    completedGrammarIds: number;
    savedGrammarIds: number;
    savedReadingIds: number;
    assessmentAttempts: number;
    exposedAssessmentItemIds: number;
    mistakes: number;
    personalTexts: number;
    personalNotes: number;
    sessionCheckpoints: number;
    committedReviewEventIds: number;
    totalReviewTargetEnvelopes: number;
  };
  attachmentInventory: AttachmentInventoryEntry[];
  exclusions: string[];
}

export interface CompleteMigrationExportBundle<TRawState = unknown> {
  manifest: MigrationExportManifest;
  reviewTargets: ReviewTargetEnvelope[];
  sections: {
    memoryTargets: {
      sentenceRecords: Record<string, unknown>;
      grammarRecords: Record<string, unknown>;
      committedReviewEventIds: string[];
    };
    reviewHistory: {
      dailyLogs: Record<string, unknown>;
      conjugationStats?: { attempts: number; correct: number };
    };
    evidenceAndAttempts: {
      practiceHistory: unknown[];
      grammarTargetProgress?: Record<string, unknown>;
      listeningProgress?: Record<string, unknown>;
      dialogueHistory: unknown[];
      readingFluencyLogs: unknown[];
    };
    lessonAndProgress: {
      completedGrammarIds: string[];
      completedDialogues: string[];
      completedInteractiveDialogues: string[];
      readingAssessments: Record<string, unknown>;
      lastOmikujiDate?: string;
      lastOmikujiId?: string;
    };
    checkpoints: Record<string, unknown>;
    assessments: {
      attempts: unknown[];
      exposedAssessmentItemIds: string[];
    };
    personalContent: {
      minedSentences: unknown[];
      personalTexts: unknown[];
      readingWritingDrafts: Record<string, unknown>;
    };
    notesAndCollections: {
      personalNotes: unknown[];
      favorites: string[];
      savedGrammarIds: string[];
      savedReadingIds: string[];
    };
    correctionsAndExposure: {
      mistakes: unknown[];
    };
    preferences: unknown;
  };
  /** Verbatim lossless snapshot of Bunshō's persisted state for zero-loss upstream migration */
  rawState: TRawState;
}

// ---------------------------------------------------------------------------
// §13. Localization interoperability
// ---------------------------------------------------------------------------
export interface LocalizationProfile {
  uiLanguage: UiLanguage;
  explanationLanguage: UiLanguage;
  answerLanguage: UiLanguage | 'ja' | 'romaji';
  comparisonLanguage: UiLanguage | 'none';
  translationHidden: boolean;
}

export interface LocalizationHostPort {
  getProfile(): LocalizationProfile;
  onChange?(listener: (profile: LocalizationProfile) => void): () => void;
}

// ---------------------------------------------------------------------------
// §14. Shared audio & offline boundary contracts
// ---------------------------------------------------------------------------
export interface AudioSpeakOptions {
  text: string;
  rate?: number;
  preferredVoiceURI?: string;
  uiLanguage?: UiLanguage;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

export interface AudioServiceStatus {
  supported: boolean;
  hasJapaneseVoice: boolean;
  voiceName: string | null;
  availableVoices: Array<{
    voiceURI: string;
    name: string;
    lang: string;
    localService: boolean;
  }>;
}

export interface AudioServicePort {
  speak(options: AudioSpeakOptions): number;
  cancel(): number;
  playFeedbackChime(
    kind: 'flip' | 'good' | 'correct' | 'again' | 'complete' | 'omikuji',
    enabled?: boolean
  ): void;
  getStatus(preferredVoiceURI?: string): AudioServiceStatus;
  setUiLanguage?(lang: UiLanguage): void;
}

export interface RecordingHandle {
  stop: () => Promise<{ url: string; blob: Blob; durationMs: number; mimeType: string } | null>;
  cancel: () => void;
}

export interface RecordingServicePort {
  isSupported(): boolean;
  startRecording(): Promise<{ ok: true; handle: RecordingHandle } | { ok: false; error: string }>;
}

export interface OfflinePackDescriptor {
  packId: string;
  language: UiLanguage;
  domain: 'sentences' | 'grammar' | 'readings' | 'practice' | 'assessments';
  lazyLoaded: boolean;
  requiredForFullOffline: boolean;
  dependsOn?: readonly string[];
}

export interface OfflineContentManifest {
  sourceApp: 'bunsho';
  contentVersion: typeof BUNSHO_CONTENT_VERSION;
  standaloneServiceWorkerEntry: string;
  autoRegistersServiceWorkerOnModuleImport: false;
  packs: readonly OfflinePackDescriptor[];
  staticAssetPrefixes: readonly string[];
}

// ---------------------------------------------------------------------------
// §15. Styling & host theming interoperability
// ---------------------------------------------------------------------------
export interface ThemeHostTokens {
  colorScheme?: 'light' | 'dark';
  seasonalTheme?: 'classic' | 'sakura' | 'momiji' | 'yuki';
  accentColor?: string;
  surfaceColor?: string;
  fontDisplay?: string;
  fontSans?: string;
  fontJapanese?: string;
  fontMono?: string;
}

// ---------------------------------------------------------------------------
// §10. Daily recommendation candidates & injectable host services
// ---------------------------------------------------------------------------
export interface DailyRecommendationCandidate {
  id: string;
  sourceApp: 'bunsho';
  priority: number;
  kind:
    | 'sentence-review'
    | 'grammar-review'
    | 'mined-review'
    | 'weakness-clinic'
    | 'new-lesson'
    | 'reading'
    | 'practice'
    | 'assessment'
    | 'guided-workout';
  titleEn: string;
  titleKo: string;
  titleDe: string;
  summaryEn: string;
  summaryKo: string;
  summaryDe: string;
  estimatedMinutes: number;
  itemCount?: number;
  navigationRequest: NavigationRequest;
  entityRef?: EntityRef;
}

export interface HostServices {
  navigation?: NavigationHostPort;
  /** Frozen P05 V1.0.1 shared NavigationPort (takes precedence over legacy navigation when supplied) */
  sharedNavigation?: import('./sharedContract').NavigationPort;
  localization?: LocalizationHostPort;
  /** Frozen P05 V1.0.1 shared LocalizationPort (takes precedence over legacy localization when supplied) */
  sharedLocalization?: import('./sharedContract').LocalizationPort;
  theme?: ThemeHostTokens;
  audio?: AudioServicePort;
  recording?: RecordingServicePort;
  lexicalLookup?: LexicalLookupPort;
  /** Frozen P05 V1.0.1 shared LexicalLookupPort (takes precedence over legacy lexicalLookup when supplied) */
  sharedLexicalLookup?: import('./sharedContract').LexicalLookupPort;
  onEvidence?: (event: LearningEvidenceEvent) => void;
  /** Frozen P05 V1.0.1 shared LearningEvidenceEvent callback */
  onSharedEvidence?: (event: import('./sharedContract').LearningEvidenceEvent) => void;
  /** When true, embedded views omit standalone shell chrome and do not hijack global document listeners */
  embedded?: boolean;
}
