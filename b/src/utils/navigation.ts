import {
  CurriculumSubTab,
  LevelId,
  PracticeFormat,
  PrimaryDestinationId,
  ReadingMode,
  SentenceItem,
  StudyModeType,
  UiLanguage,
} from '../types/curriculum';

export type LearnSubView = 'courses' | 'unit' | 'sentences' | 'grammar' | 'reading';
export type PracticeSubView =
  | 'hub'
  | 'study'
  | 'grammar_app'
  | 'dialogue_speaking'
  | 'mixed'
  | 'assessments';
export type TodaySubView = 'dashboard' | 'progress';

export type AppScreenId =
  | 'today'
  | 'workout'
  | 'progress'
  | 'learn'
  | 'unit'
  | 'grammar'
  | 'reading'
  | 'practice'
  | 'study'
  | 'assessments'
  | 'review'
  | 'library'
  | 'settings'
  | 'home'
  | 'curriculum';

export interface PrimaryNavDestination {
  id: PrimaryDestinationId;
  labelEn: string;
  labelKo: string;
  labelDe: string;
  shortLabelEn: string;
  shortLabelKo: string;
  shortLabelDe: string;
  ariaLabelEn: string;
  ariaLabelKo: string;
  ariaLabelDe: string;
  iconName: 'home' | 'book_open' | 'pen_tool' | 'rotate_cw' | 'bookmark';
  screens: AppScreenId[];
}

/**
 * Single authoritative Primary Navigation Registry shared across desktop top bar,
 * tablet header, and fixed 5-column mobile bottom bar (Bunshō 3.0 §13–§15).
 * Strictly locked to exactly 5 learner-oriented destinations.
 */
export const PRIMARY_NAV_REGISTRY: readonly PrimaryNavDestination[] = [
  {
    id: 'today',
    labelEn: 'Today',
    labelKo: '오늘',
    labelDe: 'Heute',
    shortLabelEn: 'Today',
    shortLabelKo: '오늘',
    shortLabelDe: 'Heute',
    ariaLabelEn: 'Today — Daily study plan and progress',
    ariaLabelKo: '오늘 — 일일 학습 계획 및 진도',
    ariaLabelDe: 'Heute — Tagesplan und Lernfortschritt',
    iconName: 'home',
    screens: ['today', 'home', 'progress', 'workout'],
  },
  {
    id: 'learn',
    labelEn: 'Learn',
    labelKo: '학습',
    labelDe: 'Lernen',
    shortLabelEn: 'Learn',
    shortLabelKo: '학습',
    shortLabelDe: 'Lernen',
    ariaLabelEn: 'Learn — Courses, Units, Sentences, Grammar, and Reading',
    ariaLabelKo: '학습 — 코스, 단원, 문장, 문법, 독해',
    ariaLabelDe: 'Lernen — Kurse, Lektionen, Sätze, Grammatik und Lesen',
    iconName: 'book_open',
    screens: ['learn', 'curriculum', 'unit', 'grammar', 'reading'],
  },
  {
    id: 'practice',
    labelEn: 'Practice',
    labelKo: '연습',
    labelDe: 'Üben',
    shortLabelEn: 'Practice',
    shortLabelKo: '연습',
    shortLabelDe: 'Üben',
    ariaLabelEn: 'Practice — Active drills, speaking, mixed retrieval, and assessments',
    ariaLabelKo: '연습 — 능동 훈련, 회화·말하기, 통합 연습, 평가',
    ariaLabelDe: 'Üben — Aktive Übungen, Dialoge, gemischtes Training und Tests',
    iconName: 'pen_tool',
    screens: ['practice', 'study', 'assessments'],
  },
  {
    id: 'review',
    labelEn: 'Review',
    labelKo: '복습',
    labelDe: 'Wiederholen',
    shortLabelEn: 'Review',
    shortLabelKo: '복습',
    shortLabelDe: 'Wiederh.',
    ariaLabelEn: 'Review — Sentence SM-2, Grammar FSRS, weaknesses, and mistakes',
    ariaLabelKo: '복습 — 문장 SM-2, 문법 FSRS, 취약점 및 오답 교정',
    ariaLabelDe: 'Wiederholen — Satz-SM-2, Grammatik-FSRS, Schwächen und Fehler',
    iconName: 'rotate_cw',
    screens: ['review'],
  },
  {
    id: 'library',
    labelEn: 'Library',
    labelKo: '서재',
    labelDe: 'Bibliothek',
    shortLabelEn: 'Library',
    shortLabelKo: '서재',
    shortLabelDe: 'Bibliothek',
    ariaLabelEn: 'Library — Saved items, mined sentences, personal texts, and reference',
    ariaLabelKo: '서재 — 저장 항목, 채굴 문장, 개인 텍스트, 참고 도구',
    ariaLabelDe: 'Bibliothek — Gespeicherte Sätze, Auszüge, eigene Texte und Nachschlagewerk',
    iconName: 'bookmark',
    screens: ['library'],
  },
] as const;

export function resolvePrimaryDestination(screen: AppScreenId): PrimaryDestinationId | null {
  for (const dest of PRIMARY_NAV_REGISTRY) {
    if (dest.screens.includes(screen)) {
      return dest.id;
    }
  }
  return null;
}

export function getPrimaryNavLabel(dest: PrimaryNavDestination, lang: UiLanguage, compact = false): string {
  if (lang === 'ko') return compact ? dest.shortLabelKo : dest.labelKo;
  if (lang === 'de') return compact ? dest.shortLabelDe : dest.labelDe;
  return compact ? dest.shortLabelEn : dest.labelEn;
}

export function getPrimaryNavAriaLabel(dest: PrimaryNavDestination, lang: UiLanguage): string {
  if (lang === 'ko') return dest.ariaLabelKo;
  if (lang === 'de') return dest.ariaLabelDe;
  return dest.ariaLabelEn;
}

/**
 * Unified Activity Launch Configuration shared across Today, Learn, Unit Workspace,
 * Practice, Review, and Library (Bunshō 3.0 §27, §69).
 */
export interface ActivityLaunchConfig {
  mode: StudyModeType;
  level?: LevelId;
  unitId?: string;
  grammarTargetId?: string;
  practiceFormat?: PracticeFormat;
  favoritesOnly?: boolean;
  customSet?: SentenceItem[];
  sourceDestination?: PrimaryDestinationId;
  sourceLabel?: string;
  sourceLabelKo?: string;
  sourceLabelDe?: string;
  resumeCheckpointId?: string;
  direction?: 'jp_to_ui' | 'ui_to_jp';
  transformationKind?: 'conjugation' | 'pragmatic' | 'mixed';
  assessmentTab?: 'units' | 'courses' | 'proficiency' | 'placement' | 'history';
}

export interface ContextualReturnTarget {
  screen: AppScreenId;
  learnTab?: LearnSubView;
  practiceSubView?: PracticeSubView;
  unitId?: string;
  grammarTargetId?: string;
  readingId?: string;
  readingBlockIndex?: number;
  curriculumSubTab?: CurriculumSubTab;
  labelEn: string;
  labelKo: string;
  labelDe?: string;
}

export interface ResumableSessionCheckpoint {
  id: string;
  kind: 'study' | 'mixed' | 'reading' | 'dialogue' | 'assessment' | 'grammar_practice' | 'grammar_review';
  updatedAt: string;
  titleEn: string;
  titleKo: string;
  titleDe?: string;
  level?: LevelId;
  unitId?: string;
  readingId?: string;
  readingBlockIndex?: number;
  readingMode?: ReadingMode;
  readingQuizSelections?: Record<string, number>;
  retellState?: unknown;
  readingTranslationAssisted?: boolean;
  readingFuriganaAssisted?: boolean;
  dialogueId?: string;
  dialogueStepIndex?: number;
  dialogueModelRevealed?: boolean;
  dialogueSelectedBranchId?: string | null;
  dialogueSubmitted?: boolean;
  dialogueAssisted?: boolean;
  dialogueSpokenDone?: boolean;
  dialogueShowTranslations?: boolean;
  dialogueTranslationUsed?: boolean;
  dialogueEval?: {
    outcome: 'correct' | 'incorrect' | 'partial' | 'unrecognized' | 'self_assessed' | 'skipped';
    messageEn: string;
    messageKo: string;
    messageDe?: string;
  } | null;
  dialogueLog?: Array<{
    partner: string;
    reply?: string;
    learnerResponse: string;
    modelAnswer?: string;
    modelRevealed?: boolean;
    outcome: string;
  }>;
  studyMode?: StudyModeType;
  practiceFormat?: PracticeFormat;
  sentenceIds?: string[];
  currentIndex?: number;
  completedCount?: number;
  /** Stable session identity for idempotent attempt IDs across reloads */
  sessionId?: string;
  attemptNumber?: number;
  studyQuestionSeed?: string;
  studyPromptLanguage?: UiLanguage;
  studyTranscriptRevealed?: boolean;
  studyHintUsed?: boolean;
  studyVariationRevealed?: boolean;
  /** Exact target identity when launched for a specific sentence or grammar item */
  targetSentenceId?: string;
  targetGrammarId?: string;
  /** Active assistance reasons (e.g., reference-lookup) preserved across session resume */
  assistedReasons?: string[];
  /** In-progress typed draft & reveal state for card-0 and active production continuity */
  draftInput?: string;
  revealed?: boolean;
  /** Mixed Retrieval exact-order and in-item feedback continuity */
  mixedItemIds?: string[];
  mixedSessionSize?: number;
  mixedSeed?: string;
  mixedScore?: { correct: number; completed: number };
  mixedOptionPicked?: number | null;
  mixedChecked?: {
    outcome: 'correct' | 'incorrect' | 'partial' | 'unrecognized' | 'self_assessed' | 'skipped';
    feedback: string;
    expected: string;
  } | null;
  /** Sentence Forge native resumable practice state, validated by its own component. */
  forgeState?: unknown;
  /** Exact unfinished grammar-transfer/integrated journey state. */
  transferJourneyState?: unknown;
  /** Durable script/listening practice draft. */
  listeningState?: unknown;
  grammarReviewIds?: string[];
  grammarReviewRevisions?: Record<string,number>;
  grammarReviewSkipped?: number;
  /** Standalone Grammar Practice continuity */
  grammarTool?:
    | 'conjugation'
    | 'contrasts'
    | 'error_correction'
    | 'grammar_cloze'
    | 'transformations'
    | 'variations';
  transformFilter?: 'all' | 'authored' | 'morphological';
  grammarItemIndex?: number;
  grammarItemId?: string;
  grammarDraft?: string;
  grammarSelectedChoice?: string | null;
  grammarSelectedOptionIndex?: number | null;
  grammarRevealed?: boolean;
  grammarEval?: {
    outcome: 'correct' | 'incorrect' | 'partial' | 'unrecognized' | 'self_assessed' | 'skipped';
    feedback: string;
    normalizedInput?: string;
  } | null;
  /** Locked response language while an in-progress exercise is active across UI language switches */
  responseLanguage?: UiLanguage;
  /** For in-progress formal assessment continuity */
  assessmentKind?: 'unit' | 'course' | 'proficiency' | 'placement';
  assessmentId?: string;
  attemptSeed?: string;
  assessmentSeed?: string;
  assessmentPhase?: 'taking' | 'self_check';
  objectiveAnswers?: Record<string, number>;
  objectiveOptionIds?: Record<string, string>;
  constrainedInputs?: Record<string, string>;
  openResponses?: Record<string, string>;
  rubricChecks?: Record<string, boolean[]>;
  assessmentAnswers?: Record<string, number>;
  assessmentConstrainedInputs?: Record<string, string>;
  assessmentOpenResponses?: Record<string, string>;
  assessmentRubricChecked?: Record<string, boolean>;
  exposedItemIds?: string[];
}

/**
 * Determine whether the active screen represents a focused activity shell where
 * the mobile bottom navigation may yield to a clean Back/Exit header bar.
 */
export function isFocusedActivityScreen(
  screen: AppScreenId,
  practiceSubView?: PracticeSubView
): boolean {
  if (screen === 'study' || screen === 'workout') return true;
  if (screen === 'practice' && (practiceSubView === 'mixed' || practiceSubView === 'study')) {
    return true;
  }
  return false;
}
