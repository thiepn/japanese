import type { EvidenceClass, TargetAbility } from './learner';

export type ExerciseFamily =
  | 'vocab-discover'
  | 'meaning-mc'
  | 'meaning-typed'
  | 'production-typed'
  | 'production-mc'
  | 'reading-typed'
  | 'reading-mc'
  | 'listening-mc'
  | 'listening-dictation'
  | 'sentence-cloze'
  | 'sentence-cloze-typed'
  | 'collocation-mc'
  | 'contrast-mc'
  | 'homophone-mc'
  | 'hanja-bridge-mc'
  | 'kanji-meaning-mc'
  | 'kanji-recall-typed'
  | 'kanji-component-mc'
  | 'kanji-compound-mc'
  | 'kanji-visual-mc'
  | 'kanji-context-reading'
  | 'kanji-handwriting'
  | 'spoken-self-assess'
  | 'unseen-compound-inference';

export type EvaluationMode =
  | 'exposure'
  | 'multiple-choice'
  | 'japanese-word'
  | 'japanese-reading'
  | 'japanese-dictionary-form'
  | 'bilingual-meaning'
  | 'kanji-character'
  | 'self-assessment';

export interface ExerciseHint {
  id: string;
  labelEn: string;
  labelKo: string;
  content: string;
  disclosesAnswer: boolean;
}

export interface ExerciseItem {
  id: string;
  family: ExerciseFamily;
  evidenceClass?: EvidenceClass;
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  senseIndex?: number;
  recoveryPractice?: boolean;
  testedAbility: TargetAbility;
  evaluationMode: EvaluationMode;
  scheduledEligible: boolean;
  targetId?: string; // MemoryTarget ID if scheduled-eligible
  promptMain: string;
  promptSub?: string;
  promptContextJa?: string;
  promptContextTranslation?: string;
  promptAudioText?: string;
  promptAudioReading?: string;
  expectedAnswers: string[];
  acceptedReadingAnswers?: string[];
  acceptedKanjiAnswers?: string[];
  dictionaryFormRequired?: boolean;
  scriptRequired?: 'hiragana' | 'katakana' | 'kanji' | 'any';
  options?: { id: string; label: string; subLabel?: string; entityId?: string }[];
  correctOptionId?: string;
  hints: ExerciseHint[];
  explanationEn: string;
  explanationKo: string;
  relatedKanji?: string[];
  hanjaHint?: string;
  koGradableWarning?: boolean;
  /** Frozen answer-language scope for this generated meaning card; preserved in session checkpoints. */
  allowedMeaningAnswerLanguages?: ('en' | 'ko')[];
}

export interface EvaluationResult {
  status: 'correct' | 'wrong-form-right-lexeme' | 'incorrect' | 'uncertain';
  matchedAnswer?: string;
  confusedWithEntityId?: string;
  feedbackEn: string;
  feedbackKo: string;
  feedbackDe?: string;
  suggestedRating: 'Again' | 'Hard' | 'Good' | 'Easy' | null;
  requiresSelfAssess: boolean;
}
