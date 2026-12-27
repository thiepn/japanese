export type ProficiencyBand = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type LevelId =
  | 'A1.1'
  | 'A1.2'
  | 'A2.1'
  | 'A2.2'
  | 'B1.1'
  | 'B1.2'
  | 'B2.1'
  | 'B2.2'
  | 'C1.1'
  | 'C1.2';

export const ALL_LEVELS: LevelId[] = [
  'A1.1',
  'A1.2',
  'A2.1',
  'A2.2',
  'B1.1',
  'B1.2',
  'B2.1',
  'B2.2',
  'C1.1',
  'C1.2',
];

export const PROFICIENCY_BANDS: ProficiencyBand[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export function getBandForLevel(level: LevelId): ProficiencyBand {
  return level.slice(0, 2) as ProficiencyBand;
}

export type DifficultyTier = 'foundational' | 'developing' | 'confident';

export type SentenceRegister =
  | 'polite'
  | 'plain'
  | 'neutral'
  | 'formal'
  | 'written'
  | 'academic'
  | 'keigo'
  | 'literary';

export type FuriganaMode = 'always_on' | 'always_off' | 'reveal_on_demand';

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

export type UiLanguage = 'en' | 'ko' | 'de';
export type TranslationLanguage = 'en' | 'ko' | 'de' | 'both' | 'hidden';
export type ComparisonLanguage = 'none' | 'en' | 'ko' | 'de';
export type LocalePackDomain = 'sentences' | 'grammar' | 'readings' | 'practice' | 'assessments';
export type LocalePackStatus = 'idle' | 'loading' | 'ready' | 'incomplete' | 'error';

export type AssistancePresetId =
  | 'beginner_assisted'
  | 'balanced'
  | 'immersion'
  | 'listening_focus';

export type PrimaryDestinationId = 'today' | 'learn' | 'practice' | 'review' | 'library';

export type PracticeFormat =
  | 'flashcard'
  | 'listening_first'
  | 'particle_cloze'
  | 'sentence_scramble'
  | 'typed_recall'
  | 'bidirectional_translation'
  | 'dictation'
  | 'listening_comprehension'
  | 'grammar_cloze'
  | 'sentence_transformation'
  | 'sentence_variation';

export type ReadingMode = 'intensive' | 'extensive';

export type CurriculumSubTab = 'units' | 'dialogues' | 'grammar' | 'kana_kanji';

export type CardLearningState =
  | 'unseen'
  | 'new_today'
  | 'learning'
  | 'due'
  | 'progressing'
  | 'difficult'
  | 'mastered';

export type EvaluationOutcome =
  | 'correct'
  | 'incorrect'
  | 'partial'
  | 'unrecognized'
  | 'self_assessed'
  | 'skipped';

export type MistakeCategory =
  | 'particle'
  | 'conjugation'
  | 'grammar'
  | 'word_order'
  | 'register'
  | 'reading'
  | 'unknown';

export type EditorialStatus =
  | 'preserved_original'
  | 'structurally_validated'
  | 'ai_assisted_linguistic_check'
  | 'requires_editorial_review';

export type ContentProvenance =
  | 'bunsho_1x_preserved'
  | 'bunsho_20_authored'
  | 'bunsho_21_authored'
  | 'bunsho_22_authored'
  | 'bunsho_23_authored'
  | 'bunsho_24_authored';

export type KoreanBridgeTier = 'K1' | 'K2' | 'K3';

export type ReadingCollection =
  | 'everyday_japanese'
  | 'conversations'
  | 'stories_and_literature'
  | 'travel_and_culture'
  | 'messages_and_correspondence'
  | 'informational_articles'
  | 'academic_and_professional'
  | 'opinions_and_arguments';

export interface RubySegment {
  text: string;
  reading?: string;
}

export interface SentenceItem {
  id: string;
  level: LevelId;
  unitId: string;
  order: number;
  annotatedJapanese: string; // e.g., "{私|わたし}は{学生|がくせい}です。"
  japanese: string;          // e.g., "私は学生です。"
  readingKana: string;       // e.g., "わたしはがくせいです。"
  segments: RubySegment[];
  english: string;
  korean?: string;           // Natural Korean sentence translation
  german?: string;           // Natural German sentence translation
  difficulty: DifficultyTier;
  grammarTags: string[];
  grammarTargetIds?: string[]; // Canonical G001–G420 target IDs
  vocabTags: string[];
  topic: string;
  situation?: string;        // Communicative context
  isAnchor?: boolean;        // Essential anchor vs. reinforcement/extended example
  register?: SentenceRegister;
  koreanNote?: string;       // Optional concise Korean structural parallel
  germanNote?: string;       // Optional concise German structural parallel
  editorialStatus?: EditorialStatus;
  provenance?: ContentProvenance;
}

export interface CurriculumUnit {
  id: string;
  level: LevelId;
  unitNumber: number;
  title: string;
  japaneseSubtitle: string;
  description: string;
  canDoObjective?: string;
  prerequisites?: string;
  grammarTargetRange?: string;
  plannedSentenceBudget?: number;
  plannedReadingBudget?: number;
  grammarFocus: string[];
  topic: string;
}

export interface SentenceReviewRecord {
  sentenceId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueDate: string;           // YYYY-MM-DD local date
  lastReviewedDate: string;  // YYYY-MM-DD local date
  firstStudiedDate: string;  // YYYY-MM-DD local date
  totalReviews: number;
  lapses: number;
  lastGrade: ReviewGrade;
  suspended?: boolean;
  lastEventId?: string;
  gradeHistory: Array<{
    date: string;
    grade: ReviewGrade;
    intervalDays: number;
  }>;
}

export type FsrsCardState = 'new' | 'learning' | 'review' | 'relearning';

export interface FsrsStateSnapshot {
  algorithm: 'fsrs-4.5';
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  state: FsrsCardState;
}

export interface GrammarReviewRecord {
  grammarId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueDate: string;
  lastReviewedDate: string;
  firstStudiedDate: string;
  totalReviews: number;
  lapses: number;
  lastGrade: ReviewGrade;
  suspended?: boolean;
  lastEventId?: string;
  fsrs?: FsrsStateSnapshot;
}

export interface ReadingAssessmentRecord {
  readingId: string;
  completedDate: string;
  score: number;
  bestScore: number;
  totalQuestions: number;
  passed: boolean;
  perfectScore?: boolean;
  attempts: number;
  lastBlockIndex?: number;
  lastMode?: ReadingMode;
  translationRevealed?: boolean;
  assistanceUsed?: string[];
}

export interface ReadingFluencyRecord {
  id?: string;
  readingId: string;
  level?: LevelId;
  completedAt: string;
  elapsedSeconds: number;
  charCount: number;
  charsPerMinute: number;
  mode: ReadingMode;
  assisted: boolean;
  rereadNumber: number;
}

export interface PracticeActivityRecord {
  id: string;
  format:
    | PracticeFormat
    | 'grammar_contrast'
    | 'grammar_error_correction'
    | 'interactive_dialogue'
    | 'speaking_rehearsal'
    | 'register_choice'
    | 'grammar_transfer'
    | 'journey_reading'
    | 'journey_listening'
    | 'journey_vocabulary'
    | 'journey_writing'
    | 'journey_speaking'
    | 'checkpoint_grammar'
    | 'checkpoint_vocabulary'
    | 'checkpoint_kanji'
    | 'checkpoint_reading'
    | 'checkpoint_listening'
    | 'listen_response'
    | 'spontaneous_rehearsal'
    | 'mixed_retrieval'
    | 'reading_production'
    | 'reading_evidence'
    | 'mistake_recovery'
    | 'grammar_target_guided'
    | 'grammar_target_application'
    | 'passage_listening'
    | 'listening_depth'
    | 'shadowing_rehearsal'
    | 'extended_writing'
    | 'pragmatics_choice';
  completedAt: string;
  level?: LevelId;
  unitId?: string;
  targetIds?: string[];
  itemId?: string;
  outcomes: Partial<Record<EvaluationOutcome, number>>;
  assistedCount: number;
  totalItems: number;
  writingReflection?: import("../utils/productiveFeedback").WritingReflection;
}

export interface ListeningProgressRecord {
  attempts: number;
  independentCorrect: boolean;
  lastCompletedAt: string;
}

export interface GrammarTargetProgressRecord {
  guided: Record<string, boolean>;
  applicationReviewed: boolean;
  updatedAt: string;
}

export interface PersonalStudyNote {
  id: string;
  title: string;
  body: string;
  updatedDate: string;
}

export interface MinedSentenceItem {
  id: string;
  sourceReadingId: string;
  sourceTitle: string;
  level: LevelId;
  japanese: string;
  segments: RubySegment[];
  english: string;
  savedDate: string;
  note?: string;
  reviewActive?: boolean;
  tags?: string[];
}

export interface PersonalImportedText {
  id: string;
  title: string;
  rawText: string;
  createdDate: string;
  note?: string;
  bookmarked?: boolean;
  lastParagraphIndex?: number;
}

export interface MistakeEntry {
  id: string;
  academy: 'sentence' | 'grammar' | 'reading' | 'conjugation' | 'assessment';
  level: LevelId;
  sourceId: string;
  prompt: string;
  userAnswer: string;
  expectedAnswer: string;
  explanation: string;
  timestamp: string;
  resolved: boolean;
  category?: MistakeCategory;
  dismissed?: boolean;
  reassessedAt?: string;
}

export interface AssessmentAttemptRecord {
  id: string;
  assessmentId: string;
  level: LevelId | ProficiencyBand | 'PLACEMENT';
  title: string;
  completedAt: string;
  isFamiliarRetake: boolean;
  objectiveCorrect: number;
  objectiveTotal: number;
  selfAssessedScore?: number;
  selfAssessedMax?: number;
  assistanceUsed: string[];
  suggestedSentenceCourse?: LevelId;
  suggestedGrammarCourse?: LevelId;
  suggestedReadingCourse?: LevelId;
  /** R86 placement stores aggregate probe evidence only, not question answers. */
  placementEvidence?: {grammar: {level:LevelId;total:number;answered:number;correct:number}[];reading:{level:LevelId;total:number;answered:number;correct:number}[]};
  /** Bunshō 2.7 additive evidence metadata (optional for v1–v3 backup compatibility) */
  assessmentKind?: 'unit' | 'course' | 'proficiency' | 'placement';
  revision?: string;
  constrainedOutcomeCounts?: Partial<Record<EvaluationOutcome, number>>;
  targetOutcomes?: Record<string, EvaluationOutcome>;
  /** Bunshō 3.0 per-attempt option permutation seed */
  attemptSeed?: string;
}

export interface DailyActivityLog {
  date: string; // YYYY-MM-DD
  newStudiedCount: number;
  reviewsCompletedCount: number;
  practiceCount: number;
  grades: {
    again: number;
    hard: number;
    good: number;
    easy: number;
  };
}

export type SeasonalTheme = 'classic' | 'sakura' | 'momiji' | 'yuki';

export type RomajiInputMode = 'off' | 'hiragana' | 'katakana';

export interface AcademyFocusState {
  sentenceCourse: LevelId;
  grammarCourse: LevelId;
  readingCourse: LevelId;
}

export interface LearnerSettings {
  furiganaMode: FuriganaMode;
  autoPlayAudio: boolean;
  audioSpeed: number; // 0.75, 0.9, 1.0, 1.15
  preferredVoiceURI: string; // '' for automatic best ja-JP voice
  theme: 'light' | 'dark';
  seasonalTheme: SeasonalTheme; // Japanese Four-Seasons (四季) atmosphere
  dailyNewTarget: number; // 5, 10, 20, 30, or custom (1-100)
  dailyReviewCap: number; // 20, 50, 100, or 999 (unlimited)
  weeklyDaysTarget: number; // 3, 5, or 7 days/week
  autoExpandBreakdown: boolean;
  selectedLevel: LevelId;
  academyFocus?: AcademyFocusState;
  showKoreanBridge?: boolean;
  showLanguageBridge?: boolean;
  anchorSentencesOnlyForSrs?: boolean;
  uiLanguage?: UiLanguage;
  translationLanguage?: TranslationLanguage;
  comparisonLanguage?: ComparisonLanguage;
  soundEffectsEnabled: boolean; // Traditional Web Audio chimes (Furin, Suzuribako, Taiko)
  emaWishText: string; // Personal study vow on the wooden Ema plaque
  // Bunshō 3.1 Interaction Maturity additive durable preferences (all optional)
  preferredBidirDirection?: 'jp_to_ui' | 'ui_to_jp';
  preferredScrambleMode?: 'flexible' | 'exact';
  preferredReadingMode?: ReadingMode;
  preferredMixedSessionSize?: number;
  preferredPracticeFormat?: PracticeFormat;
  preferredDictationStrictKanji?: boolean;
  swipeGradingEnabled?: boolean;
  // Built-in Romaji-to-Kana typing helper preference (additive, defaults to 'off')
  romajiInputMode?: RomajiInputMode;
}

export interface ReadingWritingDraftRecord {
  readingId: string;
  draft: string;
  modelRevealed: boolean;
  checkedRubric: number[];
  submitted?: boolean;
  updatedAt: string;
}

export interface DialogueTurnHistoryEntry {
  id: string;
  scenarioId: string;
  level: LevelId;
  turnId: string;
  turnRole: 'partner' | 'learner_cloze' | 'learner_branch' | 'learner_produce';
  learnerInput: string;
  modelAnswerJa?: string;
  modelRevealed: boolean;
  outcome: EvaluationOutcome;
  timestamp: string;
}

export interface PersistedAppState {
  version: number;
  settings: LearnerSettings;
  records: Record<string, SentenceReviewRecord>;
  favorites: string[];
  dailyLogs: Record<string, DailyActivityLog>;
  completedDialogues?: string[];
  lastOmikujiDate?: string;
  lastOmikujiId?: string;
  // Bunsho 2.0 / 2.0.1 extensions (all optional for seamless v1 & v2 backward compatibility)
  grammarRecords?: Record<string, GrammarReviewRecord>;
  savedGrammarIds?: string[];
  completedGrammarIds?: string[];
  readingAssessments?: Record<string, ReadingAssessmentRecord>;
  savedReadingIds?: string[];
  minedSentences?: MinedSentenceItem[];
  personalTexts?: PersonalImportedText[];
  mistakes?: MistakeEntry[];
  assessmentAttempts?: AssessmentAttemptRecord[];
  exposedAssessmentItemIds?: string[];
  committedReviewEventIds?: string[];
  conjugationStats?: {
    attempts: number;
    correct: number;
  };
  // Bunsho 3.0 & 3.1 additive optional extensions (schema version remains 3)
  readingFluencyLogs?: ReadingFluencyRecord[];
  practiceHistory?: PracticeActivityRecord[];
  grammarTargetProgress?: Record<string, GrammarTargetProgressRecord>;
  listeningProgress?: Record<string, ListeningProgressRecord>;
  completedInteractiveDialogues?: string[];
  personalNotes?: PersonalStudyNote[];
  sessionCheckpoints?: Record<string, unknown>;
  readingWritingDrafts?: Record<string, ReadingWritingDraftRecord>;
  dialogueHistory?: DialogueTurnHistoryEntry[];
}

export type StudyModeType = 'learn_new' | 'daily_review' | 'free_practice';

export interface FreePracticeFilters {
  level: LevelId | 'ALL';
  unitId: string | 'ALL';
  difficulty: DifficultyTier | 'ALL';
  topic: string | 'ALL';
  favoritesOnly: boolean;
  studyStatus: 'ALL' | 'UNSEEN' | 'STUDIED' | 'DIFFICULT' | 'LEECH';
}
