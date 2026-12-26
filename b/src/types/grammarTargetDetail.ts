import { KoreanBridgeTier, LevelId } from './curriculum';

export type GrammarInstructionalStatus =
  | 'MISSING'
  | 'CATALOG_ONLY'
  | 'EXAMPLE_ONLY'
  | 'PARTIAL_INSTRUCTION'
  | 'TAUGHT'
  | 'PRACTICED'
  | 'APPLICATION_READY'
  | 'COMPLETE';

export interface GrammarGuidedExercise {
  id: string;
  kind: 'formation' | 'selection' | 'contrast' | 'error_correction' | 'interpretation';
  promptEn: string;
  promptDe?: string;
  promptKo: string;
  options: string[];
  correctIndex: number;
  hintEn: string;
  hintDe?: string;
  hintKo: string;
  explanationEn: string;
  explanationDe?: string;
  explanationKo: string;
}

export interface GrammarApplicationTask {
  id: string;
  scenarioEn: string;
  scenarioKo: string;
  taskPromptEn: string;
  taskPromptKo: string;
  targetConstraint: string;
  modelAnswerJa: string;
  modelAnswerReading: string;
  modelAnswerEn: string;
  modelAnswerKo: string;
  acceptableVariations: string[];
  rubricCriteriaEn: string[];
  rubricCriteriaKo: string[];
}

export interface GrammarCommonMistake {
  incorrectJa: string;
  correctedJa: string;
  explanationEn: string;
  explanationKo: string;
}

export interface GrammarTargetKoreanBridge {
  tier: KoreanBridgeTier;
  patternKo: string;
  comparisonEn: string;
  comparisonKo: string;
  falseFriendWarningEn: string;
  falseFriendWarningKo: string;
}

export type GrammarExampleVerificationStatus =
  | 'verified_occurrence'
  | 'contextual_related'
  | 'grammar_local_example';

export interface GrammarSentenceLink {
  sentenceId: string;
  verificationStatus: Exclude<GrammarExampleVerificationStatus, 'grammar_local_example'>;
  matchedForm?: string;
  matchedSpan?: { start: number; end: number };
}

export interface GrammarLocalExample {
  id: string;
  japanese: string;
  readingKana: string;
  english: string;
  korean: string;
  german?: string;
  matchedForm?: string;
  verificationStatus: 'grammar_local_example';
  source: 'grammar_detail_local';
}

export interface GrammarReadingLink {
  readingId: string;
  blockId: string;
  discourseNoteEn: string;
  discourseNoteKo: string;
  verificationStatus?: Exclude<GrammarExampleVerificationStatus, 'grammar_local_example'>;
  matchedForm?: string;
}

export interface GrammarTargetDetail {
  id: string; // Canonical G001 .. G420
  unitId: string;
  lessonId: string; // gram-<unitId>
  level: LevelId;
  canonicalForm: string;
  refinedFocusLabel: string;
  meaningEn: string;
  meaningKo: string;
  formationRuleEn: string;
  formationRuleKo: string;
  attachmentRules: string[];
  conjugationApplicable: boolean;
  conjugationNotesEn?: string;
  conjugationNotesKo?: string;
  conjugationDojoForm?: string;
  semanticRestrictionsEn: string;
  semanticRestrictionsKo: string;
  pragmaticRestrictionsEn: string;
  pragmaticRestrictionsKo: string;
  registerEn: string;
  registerKo: string;
  contrastiveNoteEn: string;
  contrastiveNoteKo: string;
  contrastedWithIds?: string[];
  commonMistake: GrammarCommonMistake;
  koreanBridge: GrammarTargetKoreanBridge;
  prerequisiteTargetIds: string[];
  /** Additive relationship metadata referencing immutable canonical IDs */
  linkedSentenceIds: string[];
  /** Bunshō 3.0 explicit occurrence verification metadata for each linked canonical sentence */
  linkedSentenceMeta?: GrammarSentenceLink[];
  /** Bunshō 3.0 grammar-local examples (strictly outside 5,420 canonical sentences) used when canonical occurrence is absent or supplemental */
  grammarLocalExamples?: GrammarLocalExample[];
  linkedReadingRefs: GrammarReadingLink[];
  guidedPractice: GrammarGuidedExercise[];
  independentApplication: GrammarApplicationTask;
  provenance: 'bunsho_25_authored';
  editorialReviewMethod: 'model_assisted_structural_and_editorial_review';
}

/**
 * Compact authoring seed shape compiled deterministically into GrammarTargetDetail
 * with verified canonical sentence & reading links resolved from the protected corpora.
 */
export interface RawGrammarTargetSeed {
  id: string;
  refinedFocusLabel: string;
  meaningEn: string;
  meaningKo: string;
  formationRuleEn: string;
  formationRuleKo: string;
  attachmentRules: string[];
  conjugationApplicable: boolean;
  conjugationNotesEn?: string;
  conjugationNotesKo?: string;
  conjugationDojoForm?: string;
  semanticRestrictionsEn: string;
  semanticRestrictionsKo: string;
  pragmaticRestrictionsEn: string;
  pragmaticRestrictionsKo: string;
  registerEn: string;
  registerKo: string;
  contrastiveNoteEn: string;
  contrastiveNoteKo: string;
  contrastedWithIds?: string[];
  commonMistake: GrammarCommonMistake;
  koreanBridge: Omit<GrammarTargetKoreanBridge, 'tier'>;
  prerequisiteTargetIds: string[];
  /** Optional Japanese substrings/regex hints used to select genuine aligned examples from protected corpora */
  matchPatterns: string[];
  discourseNoteEn?: string;
  discourseNoteKo?: string;
  guidedPractice: Omit<GrammarGuidedExercise, 'id'>[];
  independentApplication: Omit<GrammarApplicationTask, 'id'>;
}
