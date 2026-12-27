import type { CEFRLevel, LearningLanguageMode, UILanguage } from './content';
import type { EvaluationMode, ExerciseItem, EvaluationResult } from './study';

export type LearningProfile =
  | 'conversation'
  | 'balanced'
  | 'reading'
  | 'production'
  | 'hanja-focus'
  | 'kanji-intensive'
  | 'jlpt'
  | 'custom';
export type ThemeMode = 'light' | 'sepia' | 'dark' | 'high-contrast' | 'system';
export type FuriganaMode = 'always' | 'unfamiliar' | 'on-demand' | 'never';

export type TargetAbility =
  | 'vocab-meaning'
  | 'vocab-production'
  | 'vocab-reading'
  | 'vocab-listening'
  | 'kanji-meaning'
  | 'kanji-recognition'
  | 'kanji-recall'
  | 'kanji-context-reading'
  | 'kanji-handwriting';

export type KnowledgeState =
  | 'unseen'
  | 'encountered'
  | 'introduced'
  | 'learning'
  | 'reviewing'
  | 'established'
  | 'maintenance'
  | 'relearning'
  | 'suspended';

export type EvidenceClass =
  | 'exposure'
  | 'recognition'
  | 'active-recall'
  | 'production'
  | 'listening'
  | 'handwriting';

export interface AssistanceFlags {
  openedDictionary?: boolean;
  playedReadingAudio?: boolean;
  usedHint?: boolean;
  disclosedAnswer?: boolean;
  revealedAnswer?: boolean;
  showedStrokeGuide?: boolean;
}

export interface SerializedFSRSCard {
  due: string; // ISO timestamp
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps?: number;
  reps: number;
  lapses: number;
  state: number; // 0=New, 1=Learning, 2=Review, 3=Relearning
  last_review?: string; // ISO timestamp
}

export interface MemoryTarget {
  id: string; // Deterministic canonical ID e.g. mt:lex:jmdict:1358280:s0:vocab-meaning
  entityType: 'lexeme' | 'kanji';
  entityId: string; // lexemeId or kanji literal ID
  senseIndex?: number;
  /** Distinguishes curated canonical senses from flattened reference-aggregate senses (§4) */
  senseKind?: 'curated' | 'reference-aggregate';
  /** Content version under which this sense binding was established */
  contentVersion?: string;
  ability: TargetAbility;
  card: SerializedFSRSCard;
  suspended: boolean;
  revision: number;
  createdAt: string;
  updatedAt: string;
  // Evidence tracking for honest established-knowledge criteria
  independentSuccessDays: string[]; // YYYY-MM-DD local dates
  maxSuccessfulDelayDays: number;
  directSuccessCount: number;
  directFailureCount: number;
  supportingEvidenceCount: number;
  exposureCount: number;
  buriedUntil?: string; // YYYY-MM-DD local date; defers from today's queue without altering FSRS state
  leechRescuedAt?: string; // ISO timestamp when user completed Active Leech Rescue workshop (never alters FSRS mastery)
  archivedReason?: string;
}

export type FSRSRatingName = 'Again' | 'Hard' | 'Good' | 'Easy';

export type EvidenceKind = 'direct' | 'supporting' | 'exposure';

export interface ReviewEvent {
  eventId: string; // UUID for idempotency
  targetId: string;
  timestamp: string;
  localDate: string; // YYYY-MM-DD in user local timezone
  sessionId: string;
  exerciseFamily: string;
  testedAbility: TargetAbility;
  evidenceClass?: EvidenceClass;
  evaluationMethod: 'deterministic-typed' | 'multiple-choice' | 'self-assessed' | 'listening' | 'kanji-recall';
  outcome: 'correct' | 'assisted' | 'incorrect' | 'revealed' | 'skipped' | 'uncertain';
  hintUsed?: string;
  hintDisclosedAnswer: boolean;
  assistanceFlags?: AssistanceFlags;
  countsAsIndependent?: boolean;
  recentRelatedExposure: boolean;
  rating: FSRSRatingName;
  prevCard: SerializedFSRSCard;
  nextCard: SerializedFSRSCard;
  prevRevision: number;
  nextRevision: number;
  schedulerVersion: string;
  contentVersion: string;
  undoneByEventId?: string;
  isUndoOfEventId?: string;
}

export interface ExerciseAttempt {
  id: string;
  timestamp: string;
  localDate: string;
  sessionId: string;
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  exerciseFamily: string;
  senseIndex?: number;
  recoveryPractice?: boolean;
  /** Unassisted practice, not scheduled mastery evidence. */
  independentPractice?: boolean;
  testedAbility: TargetAbility;
  evidenceKind: EvidenceKind;
  evidenceClass?: EvidenceClass;
  scheduledEligible: boolean;
  outcome: 'correct' | 'assisted' | 'incorrect' | 'revealed' | 'skipped' | 'uncertain';
  submittedAnswer?: string;
  expectedAnswer?: string;
  hintUsed?: string;
  assistanceFlags?: AssistanceFlags;
  durationMs: number;
}

export interface ConfusionRecord {
  id: string; // sorted pair entityA|entityB
  targetEntityId: string;
  confusedWithEntityId: string;
  entityType: 'lexeme' | 'kanji';
  occurrences: number;
  resolvedCount: number;
  lastOccurredAt: string;
  lastResolvedAt?: string;
}

export interface LessonProgressRecord {
  previousVersions?: Omit<LessonProgressRecord, 'previousVersions'>[];
  lessonId: string;
  level: CEFRLevel;
  status: 'opened' | 'in-progress' | 'completed';
  introducedIds: string[];
  recalledIds: string[];
  lastStepIndex: number;
  startedAt: string;
  completedAt?: string;
  updatedAt: string;
}

export interface StudySessionCheckpoint {
  sessionId: string;
  mode:
    | 'lesson'
    | 'smart-daily'
    | 'vocab-review'
    | 'kanji-review'
    | 'free-practice'
    | 'weakness-lab'
    | 'listening'
    | 'kanji-lesson'
    | 'practice-no-schedule';
  title?: string;
  lessonId?: string;
  startedAt: string;
  updatedAt: string;
  completedAt?: string;
  activeTimeMs: number;
  queue: string[]; // item keys
  practiceOnly?: boolean;
  lessonStyle?: 'balanced'|'recall'|'context'|'listening';
  lessonEntryIds?: string[];
  lessonRequiredItems?: number;
  difficultEntityIds?: string[];
  persistedItems?: ExerciseItem[]; // Exact serialized ExerciseItem queue for faithful reload restoration
  /** Optional paused-card response and assistance. Never applied to a different item. */
  cardDraft?: {itemId:string;input:string;optionId?:string;revealedHints:string[];hintDisclosed:boolean;openedDictionary:boolean;playedReadingAudio:boolean;revealedWithoutAnswer:boolean;revealed:boolean;selfAssessed:boolean;result?:EvaluationResult;handwritingPaths?:string[]};
  exposedEntityIds?: string[]; // Entities already answered/revealed in this session
  discoveredEntityIds?: string[]; // Entities seen in vocab-discover (valid for initial FSRS enrollment!)
  completedEventIds: string[];
  currentIndex: number;
  stats: {
    completedActivities: number;
    newEntriesIntroduced: number;
    independentSuccesses: number;
    assistedResponses: number;
    errors: number;
    scheduledReviews: number;
  };
}

export interface AssessmentRecord {
  id: string;
  scope:
    | 'placement-vocab'
    | 'placement-kanji'
    | 'lesson'
    | 'unit'
    | 'level'
    | 'delayed-retention'
    | 'listening'
    | 'production'
    | 'confusion'
    | 'hanja';
  targetLabel: string;
  timestamp: string;
  sampleSize: number;
  firstAttemptCorrect: number;
  recommendedLevel?: CEFRLevel;
  weakAbilities: TargetAbility[];
  itemResults: {
    entityId: string;
    ability: TargetAbility;
    firstAttemptCorrect: boolean;
    selfReported?: boolean;
  }[];
}

export interface GameResultRecord {
  id: string;
  gameId: string;
  timestamp: string;
  localDate: string;
  difficulty: 'relaxed' | 'standard' | 'challenging';
  score: number;
  correctCount: number;
  totalCount: number;
  durationMs: number;
  /** Context Studio stores exact item outcomes in the existing game record. */
  contextLevel?: CEFRLevel;
  contextItemResults?: {itemId: string; correct: boolean}[];
}

export interface PersonalDeck {
  id: string;
  name: string;
  description?: string;
  tags: string[];
  itemIds: string[]; // Canonical lexeme IDs or custom vocab IDs
  createdAt: string;
  updatedAt: string;
}

export type PersonalNoteCategory =
  | 'usage'
  | 'mnemonic'
  | 'mistake'
  | 'comparison'
  | 'excerpt'
  | 'collocation';

export interface PersonalNote {
  entityId: string; // lexeme or kanji ID
  entityType: 'lexeme' | 'kanji';
  note: string;
  category?: PersonalNoteCategory;
  personalMnemonic?: string;
  personalExample?: string;
  personalMeaning?: string;
  excerpt?: string;
  linkedIds?: string[];
  bookmarked: boolean;
  favorite: boolean;
  tags: string[];
  encounterContexts: { text: string; sourceTitle?: string; capturedAt: string }[];
  updatedAt: string;
}

export interface CustomLexicalEntry {
  id: string; // custom:<uuid>
  primaryForm: string;
  primaryReading: string;
  en: string[];
  ko: string[];
  pos?: string;
  notes?: string;
  exampleJa?: string;
  exampleEn?: string;
  exampleKo?: string;
  tags: string[];
  createdAt: string;
}

export interface SubtitleCue {
  index: number;
  startSec: number;
  endSec: number;
  startLabel: string;
  endLabel: string;
  text: string;
}

export interface DocumentTokenOverride {
  start: number;
  end: number;
  surface: string;
  lexemeId: string;
  form: string;
  reading: string;
}

export interface SavedPersonalText {
  id: string;
  title: string;
  text: string;
  kind?: 'text' | 'subtitle-srt' | 'subtitle-vtt';
  collection?: string;
  tags?: string[];
  source?: string;
  subtitleCues?: SubtitleCue[];
  readingProgressPct?: number;
  lastCueIndex?: number;
  tokenOverrides?: DocumentTokenOverride[];
  scrollPosition: number;
  minedIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SpokenRecording {
  id: string;
  entityId: string;
  createdAt: string;
  mimeType: string;
  durationMs: number;
  blob: Blob;
}

export interface ContentIssueFlag {
  id: string;
  entityId: string;
  entityType: 'lexeme' | 'kanji' | 'passage';
  reason: string;
  details: string;
  createdAt: string;
}

export interface LearnerGoal {
  id: string;
  kind: 'daily-minutes' | 'vocab-level' | 'kanji-band' | 'travel' | 'jlpt' | 'personal-deck';
  title: string;
  targetValue: number;
  deadline?: string;
  active: boolean;
}

export type LearningGoalPreset =
  | 'everyday-fluency'
  | 'travel-japan'
  | 'reading-comprehension'
  | 'anime-media'
  | 'jlpt-n5-n4'
  | 'jlpt-n3'
  | 'jlpt-n2-n1'
  | 'business-japanese'
  | 'academic-reading'
  | 'hanja-accelerated'
  | 'kanji-mastery'
  | 'active-speaking';

export type FamiliarityLevel =
  | 'unknown'
  | 'seen-before'
  | 'recognize-in-context'
  | 'know-passively'
  | 'can-use-actively'
  | 'ignore';

export interface FamiliarityAssessmentRecord {
  entityId: string;
  level: FamiliarityLevel;
  updatedAt: string;
  needsVerification: boolean;
}

export interface SmartCollectionRule {
  levels?: CEFRLevel[];
  domains?: string[];
  posIncludes?: string;
  knowledgeStates?: KnowledgeState[];
  minLapses?: number;
  minReadingEncounters?: number;
  hasCollocations?: boolean;
  hasHanjaRelation?: string[];
  inPersonalDeck?: boolean;
  bookmarkedOnly?: boolean;
  excludeIgnored?: boolean;
  limit?: number;
}

export interface SmartCollection {
  id: string;
  nameEn: string;
  nameKo: string;
  descriptionEn: string;
  descriptionKo: string;
  builtIn?: boolean;
  rules: SmartCollectionRule;
  createdAt: string;
}

export interface PersonalCorrectionRecord {
  id: string;
  lexemeId: string;
  primaryForm: string;
  senseIndex: number;
  /** Optional sense semantics scope; prevents reference-aggregate aliases leaking into unrelated curated senses */
  senseKind?: 'curated' | 'reference-aggregate';
  kind: 'accepted-answer' | 'editorial-flag';
  language: 'ko' | 'en';
  /** Explicit ability scope (e.g. 'vocab-meaning'); legacy records without ability remain preserved as 'legacy-unscoped' */
  ability?: TargetAbility;
  /** Explicit evaluation mode scope (e.g. 'bilingual-meaning'); aliases never leak across evaluation modes */
  evaluationMode?: EvaluationMode;
  /** 'scoped' when all 5 dimensions are explicitly bound; 'legacy-unscoped' preserves older records without arbitrary inference */
  scopeStatus?: 'scoped' | 'legacy-unscoped';
  /** Audit marker ensuring aliases created after an error/assist never retroactively grant independent recall */
  createdDuringIncorrectOrAssistedAttempt?: boolean;
  acceptedAliases: string[];
  note: string;
  createdAt: string;
}

export interface CompanionExposureRecord {
  eventId: string;
  sourceApp: 'foundations' | 'bunsho' | 'thiepn-kana' | 'bunshou';
  sourceModule?: string;
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  senseIndex?: number;
  signalKind: 'reading-encounter' | 'grammar-sentence-exposure';
  contextSentenceJa?: string;
  sourceTitle?: string;
  occurredAt: string;
}

export interface CompanionBookmarkRequest {
  eventId: string;
  sourceApp: 'foundations' | 'bunsho' | 'thiepn-kana' | 'bunshou';
  sourceModule?: string;
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  senseIndex?: number;
  contextSentenceJa?: string;
  sourceTitle?: string;
  requestedAt: string;
}

export interface PathwayCheckpointResult {
  preset: LearningGoalPreset;
  score: number;
  total: number;
  completedAt: string;
}

export interface RecentLookupItem {
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  label: string;
  sublabel: string;
  viewedAt: string;
}

export interface LearnerPreferences {
  id: 'default';
  onboardingCompleted: boolean;
  uiLanguage: UILanguage;
  learningLanguage: LearningLanguageMode;
  theme: ThemeMode;
  jpTextScale: number; // 0.9 - 1.35
  selectedLevel: CEFRLevel;
  selectedKanjiBand: CEFRLevel;
  learningProfile: LearningProfile;
  activeGoalPreset?: LearningGoalPreset;
  dailyStudyMinutes: number;
  maxNewVocabPerDay: number;
  maxNewKanjiPerDay: number;
  maxReviewsPerDay: number;
  desiredRetention: number; // 0.75 - 0.97, default 0.90
  furiganaMode: FuriganaMode;
  showRomaji: boolean;
  hanjaBridgeEnabled: boolean;
  hanjaAssistanceLevel: 'full' | 'subtle' | 'off';
  handwritingEnabled: boolean; // Disabled by default per §45
  timedPracticeEnabled: boolean;
  audioAutoplay: boolean;
  audioSpeed: number; // 0.6 - 1.25
  audioVolume: number; // 0 - 1
  preferredVoiceURI?: string;
  mascotEnabled: boolean;
  mascotAnimations: boolean;
  gamificationEnabled: boolean;
  soundEffectsEnabled: boolean;
  goals: LearnerGoal[];
  restDays: string[]; // YYYY-MM-DD
  ignoredLexemeIds?: string[];
  familiarityMap?: Record<string, FamiliarityAssessmentRecord>;
  smartCollections?: SmartCollection[];
  readingEncounterCounts?: Record<string, number>;
  // V4 Lexical Depth & Fluency learner-owned extensions (kept separate from canonical content)
  personalCorrections?: PersonalCorrectionRecord[];
  completedSeriesEpisodes?: Record<string, string[]>;
  completedBranchingIds?: string[];
  bookmarkedExpressionIds?: string[];
  pathwayCheckpoints?: Record<string, PathwayCheckpointResult>;
  // QoL learner preferences
  autoImeEnabled?: boolean;
  recentLookups?: RecentLookupItem[];
  // Cross-module exposure & bookmark ledgers (strictly separate from FSRS memoryTargets)
  companionExposureLedger?: CompanionExposureRecord[];
  companionBookmarkRequests?: CompanionBookmarkRequest[];
  updatedAt: string;
}

export interface EcosystemProgressSummary {
  appId: 'kotoba';
  summarySchemaVersion: '2.0.0';
  contentVersion: string;
  learnerSchemaVersion: number;
  generatedAt: string;
  vocabularyCoverage: Record<CEFRLevel, { introduced: number; established: number; total: number }>;
  establishedCriteriaDescription: string;
  establishedVocabularyCount: number;
  establishedKanjiCount: number;
  dueReviewCount: number;
  overdueReviewCount: number;
  activeMinutesByDate: Record<string, number>;
  reviewCountByDate: Record<string, number>;
  recentAssessments: { scope: string; targetLabel: string; scoreRatio: number; sampleSize: number; timestamp: string }[];
  recommendedNextActivity: {
    label: string;
    route: string;
  };
}
