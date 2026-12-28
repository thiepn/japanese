export type Locale = 'en' | 'ko' | 'de';
export type TranslationDisplay = 'en' | 'ko' | 'de' | 'both' | 'hidden';
export type RomanizationPreference = 'always' | 'new_only' | 'on_demand' | 'after_reveal' | 'hidden';
export type ThemePreference = 'light' | 'dark' | 'system';
export type TextSizePreference = 'normal' | 'large' | 'xlarge';
export type JapaneseFontStyle = 'sans' | 'serif' | 'brush';

export type KanaScript = 'hiragana' | 'katakana' | 'symbol';

export type KanaCategory =
  | 'basic_hiragana'
  | 'basic_katakana'
  | 'modified_hiragana'
  | 'modified_katakana'
  | 'yoon_hiragana'
  | 'yoon_katakana'
  | 'small_kana'
  | 'extended_katakana_essential'
  | 'extended_katakana_common'
  | 'extended_katakana_specialized'
  | 'supplementary_historical'
  | 'orthographic_mark';

export type KanaRow =
  | 'a' | 'ka' | 'sa' | 'ta' | 'na' | 'ha' | 'ma' | 'ya' | 'ra' | 'wa' | 'n'
  | 'ga' | 'za' | 'da' | 'ba' | 'pa'
  | 'yoon' | 'small' | 'extended' | 'historical' | 'mark';

export interface LocalizedText {
  en: string;
  ko: string;
  de?: string;
}

export interface KanaIdentity {
  /** Permanent canonical ID, e.g. 'hira:a', 'kata:a', 'hira:ga', 'hira:kya', 'kata:ext:fa' */
  id: string;
  /** Canonical NFC Unicode string */
  char: string;
  script: KanaScript;
  category: KanaCategory;
  row: KanaRow;
  /** Standard Modified Hepburn learner romanization */
  romaji: string;
  /** Accepted input aliases (Hepburn / Kunrei-shiki / keyboard variants where valid) */
  aliases: string[];
  /** Introductory Korean Hangul cue — explicitly labeled as approximation only */
  hangulCue: string;
  /** Sound group ID so identical contemporary pronunciations (e.g. じ/ぢ) share sound awareness */
  soundId: string;
  /** Counterpart character in the opposite script, if applicable */
  counterpartId?: string;
  /** Base character ID for dakuten/handakuten or constituent IDs for combinations */
  baseId?: string;
  constituentIds?: string[];
  /** Number of morae represented by this unit (0 for modifier marks, 1 for ordinary/yoon/sokuon) */
  moraCount: number;
  /** True if part of the 208 core modern learning units */
  isCore: boolean;
  /** Commonly confused canonical IDs */
  confusedWith: string[];
  /** Optional printed-vs-handwritten form note */
  variantNote?: LocalizedText;
  /** Accessible pronunciation & articulation note */
  pronunciationNote: LocalizedText;
  /** Optional visual memory aid */
  mnemonic: LocalizedText;
  /** Representative example word kana */
  sampleWord?: {
    kana: string;
    conventional?: string;
    romaji: string;
    meaning: LocalizedText;
  };
  /** Usage tier note for extended katakana */
  usageNote?: LocalizedText;
}

export interface ExampleWord {
  id: string;
  /** Pedagogical kana reading */
  kana: string;
  /** Conventional real-world written form if typically written with kanji or mixed script */
  conventional?: string;
  romaji: string;
  meaning: LocalizedText;
  scriptFocus: 'hiragana' | 'katakana' | 'mixed';
  category:
    | 'hiragana_word'
    | 'katakana_word'
    | 'pronunciation_example'
    | 'expression'
    | 'mixed_reading'
    | 'practical_sign';
  theme?: string;
  difficulty: 1 | 2 | 3;
  moraCount: number;
  targetKanaIds: string[];
  /** Optional contrast pair word ID (e.g. おばさん vs おばあさん, きて vs きって) */
  contrastPairId?: string;
  note?: LocalizedText;
  originNote?: LocalizedText;
  /** True for non-kanji loanword/decoding challenges where meaning is secondary */
  isDecodingChallenge?: boolean;
}

export type CurriculumPathId = 'hiragana-first' | 'katakana-first' | 'parallel';

export type LessonActivityType =
  | 'discovery'
  | 'recognition'
  | 'retrieval'
  | 'script_match'
  | 'audio'
  | 'discrimination'
  | 'word_build'
  | 'mora'
  | 'reading';

export interface LessonDefinition {
  id: string;
  sectionId: string;
  chapterNumber: number;
  title: LocalizedText;
  objective: LocalizedText;
  pathIds: CurriculumPathId[];
  orderByPath: Partial<Record<CurriculumPathId, number>>;
  recommendedPrereqIds: string[];
  introducedUnitIds: string[];
  reinforcementUnitIds: string[];
  activityTypes: LessonActivityType[];
  exampleWordIds: string[];
  estimatedMinutes: number;
  isPronunciationFocus?: boolean;
  isReadingFocus?: boolean;
}

export interface PronunciationLesson {
  id: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  keyPoints: LocalizedText[];
  enGuidance: string;
  koGuidance: string;
  deGuidance: string;
  contrastPairs: {
    left: { kana: string; romaji: string; morae: string[]; meaning: LocalizedText };
    right: { kana: string; romaji: string; morae: string[]; meaning: LocalizedText };
    explanation: LocalizedText;
  }[];
  practiceWordIds: string[];
}

export interface ConfusionGroup {
  id: string;
  title: LocalizedText;
  script: 'hiragana' | 'katakana' | 'mixed';
  memberIds: string[];
  distinctionTip: LocalizedText;
}

/** Distinct tested abilities per canonical unit — never one fake universal mastered flag */
export type TargetSkill =
  | 'recognition'          // Visual glyph -> reading (multiple choice / assisted)
  | 'character_to_sound'   // Unaided glyph -> typed/recalled reading
  | 'sound_to_script'      // Sound/romaji -> specified kana glyph production
  | 'audio_discrimination' // Hearing sound -> identifying character/pattern
  | 'handwriting';         // Optional independent handwriting self-assessed recall

/** Serializable snapshot of ts-fsrs v6 Card */
export interface SerializedFsrsCard {
  cardId: string;
  stability: number;
  difficulty: number;
  state: number;
  scheduleStatus: 'new' | 'learning' | 'review' | 'relearning';
  dueAt: string;           // ISO UTC timestamp
  lastReviewAt: string | null;
  reps: number;
  lapses: number;
  scheduledDays: number;
  learningStep: number;
}

export interface MemoryTargetState {
  /** Stable composite ID: `${kanaId}::${skill}` */
  targetId: string;
  kanaId: string;
  skill: TargetSkill;
  card: SerializedFsrsCard;
  suspended: boolean;
  activatedAt: string;
  /** Evidence counters kept strictly distinct */
  exposureCount: number;
  assistedCorrectCount: number;
  independentCorrectCount: number;
  incorrectCount: number;
  selfAssessedCount: number;
  /** Earliest and latest successful independent recall ISO timestamps for delayed-retention checks */
  firstIndependentRecallAt: string | null;
  lastIndependentRecallAt: string | null;
  fontsRecognized: JapaneseFontStyle[];
}

export type FsrsRatingValue = 1 | 2 | 3 | 4; // Again=1, Hard=2, Good=3, Easy=4

export type EvaluationOutcome =
  | 'correct'
  | 'incorrect'
  | 'alternative_valid'
  | 'assisted'
  | 'skipped'
  | 'revealed'
  | 'self_assessed';

export interface ReviewEvent {
  eventId: string;
  targetId: string;
  kanaId: string;
  skill: TargetSkill;
  reviewedAt: string; // ISO UTC
  localDate: string;  // YYYY-MM-DD in learner local timezone
  exerciseFamily: ExerciseFamily;
  /** Genuine exercise identifier captured on new events (absent on historical pre-v1.0.1 events) */
  exerciseId?: string;
  evaluationMethod: 'deterministic' | 'self_assessment';
  hintsUsed: string[];
  outcome: EvaluationOutcome;
  rating: FsrsRatingValue;
  previousCard: SerializedFsrsCard;
  resultingCard: SerializedFsrsCard;
  schedulerVersion: string;
  sessionId: string;
  establishesIndependentRetrieval?: boolean;
  undone?: boolean;
  undoneAt?: string;
}

export interface AttemptEvidence {
  attemptId: string;
  timestamp: string;
  localDate: string;
  sessionId: string;
  /** Genuine exercise identifier captured on new attempts (absent on historical pre-v1.0.1 records) */
  exerciseId?: string;
  kanaId: string;
  skill: TargetSkill;
  exerciseFamily: ExerciseFamily;
  outcome: EvaluationOutcome;
  userAnswer: string;
  expectedAnswers: string[];
  confusedWithKanaId?: string;
  hintsUsed: string[];
  responseTimeMs?: number;
  fontStyle: JapaneseFontStyle;
  scheduledReviewApplied: boolean;
  isFirstAttempt: boolean;
}

export interface ConfusionPairStat {
  pairKey: string; // sorted `${idA}|${idB}`
  expectedId: string;
  chosenId: string;
  errorCount: number;
  resolvedCount: number;
  lastErrorAt: string;
  dismissed?: boolean;
}

export type ExerciseFamily =
  | 'discovery'
  | 'character_recognition'
  | 'independent_retrieval'
  | 'script_correspondence'
  | 'audio_recognition'
  | 'dictation'
  | 'character_discrimination'
  | 'word_construction'
  | 'mora_pronunciation'
  | 'reading_fluency'
  | 'contextual_application'
  | 'handwriting_self_compare';

export type AnswerInterface =
  | 'discovery_ack'
  | 'multiple_choice'
  | 'typed_input'
  | 'tile_assembly'
  | 'mora_counter'
  | 'self_assessment'
  | 'handwriting';

export interface ExerciseItem {
  id: string;
  family: ExerciseFamily;
  skill: TargetSkill;
  kanaId: string;
  relatedKanaIds?: string[];
  wordId?: string;
  answerInterface: AnswerInterface;
  promptType: 'kana' | 'romaji' | 'audio' | 'word' | 'sign' | 'mora' | 'script_pair';
  promptMain: string;
  promptSub?: LocalizedText;
  requiredScript?: 'hiragana' | 'katakana';
  audioText?: string;
  options?: { id: string; label: string; subLabel?: string; subLabelLocalized?: LocalizedText; kanaId?: string }[];
  tiles?: string[];
  expectedAnswers: string[];
  /** Accepted alternative answers (e.g. ぢ when audio asks for ji without spelling context) */
  acceptableAlternatives?: string[];
  expectedMoraCount?: number;
  fontStyle: JapaneseFontStyle;
  isDiagnostic?: boolean;
  eligibleForFsrs: boolean;
  /** True when answer can establish independent retrieval (not multiple-choice recognition) */
  establishesIndependentRetrieval: boolean;
  hints: LocalizedText[];
  explanation: LocalizedText;
}

export type SessionPurpose =
  | 'lesson'
  | 'smart_daily'
  | 'due_reviews'
  | 'free_practice'
  | 'weakness'
  | 'script_review'
  | 'listening'
  | 'reading'
  | 'handwriting'
  | 'short_practice'
  | 'practice_no_schedule'
  | 'assessment';

export interface KanaCardDraft {
  itemId:string;
  typedInput:string;
  selectedTiles:number[];
  hintsShown:number;
  revealed:boolean;
  awaitingRating:boolean;
  hasAttempted:boolean;
  result?:{outcome:EvaluationOutcome;isPass:boolean;normalizedInput:string;confusedWithKanaId?:string;feedback:LocalizedText};
}
export interface SessionCheckpoint {
  sessionId: string;
  purpose: SessionPurpose;
  title: LocalizedText;
  lessonId?: string;
  assessmentScope?: AssessmentScopeId;
  startedAt: string;
  updatedAt: string;
  activeMs: number;
  items: ExerciseItem[];
  currentIndex: number;
  cardDraft?: KanaCardDraft;
  completedItemIds: string[];
  committedEventIds: string[];
  results: {
    itemId: string;
    kanaId: string;
    outcome: EvaluationOutcome;
    hintsUsed: string[];
    isFirstAttempt: boolean;
    eventId?: string;
  }[];
  modifySchedule: boolean;
}

export interface CompletedSessionRecord {
  sessionId: string;
  purpose: SessionPurpose;
  lessonId?: string;
  startedAt: string;
  completedAt: string;
  localDate: string;
  activeMs: number;
  totalItems: number;
  independentCorrect: number;
  assistedCorrect: number;
  incorrect: number;
  skipped: number;
  introducedKanaIds: string[];
  reviewedTargetIds: string[];
}

export type AssessmentScopeId =
  | 'placement'
  | 'basic_hiragana'
  | 'basic_katakana'
  | 'modified_kana'
  | 'conventional_yoon'
  | 'extended_katakana'
  | 'discrimination'
  | 'cross_script'
  | 'listening'
  | 'pronunciation_rules'
  | 'word_reading'
  | 'mixed_script'
  | 'reading_fluency'
  | 'delayed_retention'
  | 'complete_kana_academy';

export interface AssessmentRecord {
  assessmentId: string;
  scope: AssessmentScopeId;
  completedAt: string;
  localDate: string;
  totalQuestions: number;
  firstAttemptCorrect: number;
  assistedCount: number;
  incorrectCount: number;
  skippedCount: number;
  unavailableCount: number;
  testedKanaIds: string[];
  weakKanaIds: string[];
  accuracyPercent: number | null;
  recommendedPath?: CurriculumPathId;
  recommendedLessonId?: string;
}

export type GameId =
  | 'rapid_recognition'
  | 'sound_detective'
  | 'kana_match'
  | 'memory_pairs'
  | 'word_forge'
  | 'kana_hunt'
  | 'confusion_duel'
  | 'katakana_decoder'
  | 'mora_beat'
  | 'script_shifter'
  | 'mixed_blitz'
  | 'street_sign_challenge'
  | 'kana_rain'
  | 'shiritori_chain'
  | 'kana_wordle';

export interface GameRecord {
  recordId: string;
  gameId: GameId;
  playedAt: string;
  localDate: string;
  score: number;
  correct: number;
  total: number;
  durationMs: number;
  timed: boolean;
  difficulty: 'relaxed' | 'standard' | 'challenge';
  maxCombo?: number;
  isDailyChallenge?: boolean;
  dailyDateKey?: string;
}

export interface LessonProgressRecord {
  lessonId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  startedAt?: string;
  completedAt?: string;
  completionCount: number;
  lastScorePercent?: number;
}

export type CompanionAppId = 'kotoba' | 'bunshou';
export type CompanionOpenMode = 'same_tab' | 'new_tab';
export type KotobaSectionKey = 'vocabulary' | 'kanji' | 'dictionary' | 'hanja';
export type BunshouSectionKey = 'grammar' | 'sentences' | 'dialogues' | 'reading';

export interface CompanionDeepLinkPaths {
  kotoba: {
    vocabulary: string;
    kanji: string;
    dictionary: string;
    hanja: string;
    dictionaryQueryParam: string;
  };
  bunshou: {
    grammar: string;
    sentences: string;
    dialogues: string;
    reading: string;
    searchQueryParam: string;
  };
}

export interface CompanionConfig {
  /** Empty string auto-resolves to /kotoba on japanese.thiepn.dev or https://japanese.thiepn.dev/kotoba elsewhere */
  kotobaBaseUrl: string;
  /** Empty string auto-resolves to /bunshou on japanese.thiepn.dev or https://japanese.thiepn.dev/bunshou elsewhere */
  bunshouBaseUrl: string;
  openMode: CompanionOpenMode;
  deepLinks: CompanionDeepLinkPaths;
  /** Last section launched from THIEPN Japanese so primary CTA can resume directly */
  lastKotobaSection?: KotobaSectionKey;
  lastBunshouSection?: BunshouSectionKey;
}

export interface DailyRoutineEntry {
  localDate: string; // YYYY-MM-DD in learner local timezone
  kotobaDone: boolean;
  kotobaMinutes: number;
  kotobaLastLaunchedAt?: string;
  bunshouDone: boolean;
  bunshouMinutes: number;
  bunshouLastLaunchedAt?: string;
  updatedAt: string;
}

export interface HubWidgetVisibility {
  quickLookup: boolean;
  captureInbox: boolean;
  dailySpotlight: boolean;
  todayRoutine: boolean;
}

export interface HubLookupEntry {
  id: string;
  query: string;
  target: CompanionAppId;
  timestamp: string;
}

export type HubCaptureTarget = 'kotoba' | 'bunshou' | 'general';

export interface HubCaptureItem {
  id: string;
  text: string;
  note?: string;
  target: HubCaptureTarget;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}

export type FlashcardDirection =
  | 'kana_to_sound'
  | 'audio_to_kana'
  | 'hira_to_kata'
  | 'kata_to_hira'
  | 'mixed';

export type FlashcardFontMode = JapaneseFontStyle | 'random';

export interface FlashcardDeck {
  id: string;
  name: string;
  kanaIds: string[];
  direction: FlashcardDirection;
  fontMode: FlashcardFontMode;
  createdAt: string;
  updatedAt: string;
}

export interface FlashcardStudyOptions {
  direction: FlashcardDirection;
  fontMode: FlashcardFontMode;
  shuffle: boolean;
  autoplayAudio: boolean;
  syncFsrs: boolean;
}

export interface HubWorkspaceState {
  recentLookups: HubLookupEntry[];
  captureItems: HubCaptureItem[];
  scratchpad: string;
  flashcardDecks?: FlashcardDeck[];
  updatedAt: string;
}

export interface LearnerSettings {
  locale: Locale;
  translationDisplay: TranslationDisplay;
  romanizationPreference: RomanizationPreference;
  showHangulCues: boolean;
  preferredPath: CurriculumPathId;
  dailyGoalMinutes: number;
  newItemsPerSession: number;
  reviewLimitPerSession: number;
  desiredRetention: number; // 0.75 - 0.97, default 0.90
  includeHandwriting: boolean;
  enableTimedActivities: boolean;
  autoplayAudio: boolean;
  audioSpeed: number; // 0.7 | 0.85 | 1.0
  audioVolume: number; // 0 - 1
  preferredVoiceUri: string;
  theme: ThemePreference;
  textSize: TextSizePreference;
  mascotMode: 'full' | 'reduced' | 'disabled';
  gamificationEnabled: boolean;
  soundEffectsEnabled: boolean;
  reducedMotion: boolean;
  onboardingCompleted: boolean;
  selectedGoalId: string;
  companionConfig: CompanionConfig;
  hubWidgets?: HubWidgetVisibility;
}

export interface PersonalRecording {
  recordingId: string;
  label: string;
  kanaText: string;
  createdAt: string;
  mimeType: string;
  blob: Blob;
  durationMs: number;
}

/** Versioned future THIEPN Account / Codex Progress Summary Contract (Section 46) */
export interface ProgressSummaryContractV1 {
  appId: 'thiepn-japanese';
  summarySchemaVersion: '1.0.0';
  curriculumVersion: string;
  learnerDataSchemaVersion: number;
  generatedAt: string;
  categories: {
    basicHiragana: { total: number; introduced: number; independentlyRecalled: number; delayedRetained: number };
    basicKatakana: { total: number; introduced: number; independentlyRecalled: number; delayedRetained: number };
    modifiedKana: { total: number; introduced: number; independentlyRecalled: number; delayedRetained: number };
    conventionalYoon: { total: number; introduced: number; independentlyRecalled: number; delayedRetained: number };
    extendedKatakanaEssential: { total: number; introduced: number; independentlyRecalled: number; delayedRetained: number };
  };
  reviews: {
    activeTargets: number;
    dueCount: number;
    overdueCount: number;
    totalReviewEvents: number;
  };
  activityByDate: Record<string, { sessions: number; activeMs: number; reviews: number }>;
  readiness: {
    recognitionReady: boolean;
    independentReadingReady: boolean;
    retainedFluencyReady: boolean;
  };
  recommendedNextRoute: string;
  recommendedNextLessonId: string | null;
}

export interface AudioAssetManifestEntry {
  assetId: string;
  kanaOrText: string;
  intendedPronunciation: string;
  source: string;
  sourceType: 'human_recording' | 'generated_reference' | 'device_tts' | 'missing';
  license: string;
  attribution: string;
  offlineEligible: boolean;
  verificationStatus: 'verified' | 'device_dependent' | 'unverified';
}
