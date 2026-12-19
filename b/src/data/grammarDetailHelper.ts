import { RawGrammarTargetSeed } from '../types/grammarTargetDetail';

/**
 * Compact, strongly-typed authoring tuple for Bunsho 2.5 per-target grammar instruction.
 * Preserves every required instructional dimension (meaning EN/KO, formation EN/KO, attachment,
 * conjugation, semantic/pragmatic restrictions, register, contrast, common mistake, Korean Bridge,
 * prerequisites, corpus matching patterns, guided practice, and independent application) with
 * zero boilerplate or template expansion.
 */
export interface CompactGrammarInput {
  id: string;
  focus: string;
  en: string;
  ko: string;
  formEn: string;
  formKo: string;
  att: string[];
  conj?: [string, string, string?]; // [en, ko, dojoForm?]
  semEn: string;
  semKo: string;
  pragEn: string;
  pragKo: string;
  regEn: string;
  regKo: string;
  conEn: string;
  conKo: string;
  conIds?: string[];
  err: [string, string, string, string]; // [badJa, goodJa, expEn, expKo]
  kb: [string, string, string, string, string]; // [patternKo, cmpEn, cmpKo, warnEn, warnKo]
  pre: string[];
  pat: string[];
  disc?: [string, string]; // [discourseNoteEn, discourseNoteKo]
  gp: [
    'formation' | 'selection' | 'contrast' | 'error_correction' | 'interpretation',
    string, // promptEn
    string, // promptKo
    string[], // options
    number, // correctIndex
    string, // hintEn
    string, // hintKo
    string, // expEn
    string // expKo
  ];
  app: [
    string, // scenarioEn
    string, // scenarioKo
    string, // taskEn
    string, // taskKo
    string, // constraint
    string, // modelJa
    string, // modelReading
    string, // modelEn
    string, // modelKo
    string[], // variations
    string[], // rubricEn
    string[] // rubricKo
  ];
}

export function g(x: CompactGrammarInput): RawGrammarTargetSeed {
  return {
    id: x.id,
    refinedFocusLabel: x.focus,
    meaningEn: x.en,
    meaningKo: x.ko,
    formationRuleEn: x.formEn,
    formationRuleKo: x.formKo,
    attachmentRules: x.att,
    conjugationApplicable: Boolean(x.conj),
    conjugationNotesEn: x.conj?.[0],
    conjugationNotesKo: x.conj?.[1],
    conjugationDojoForm: x.conj?.[2],
    semanticRestrictionsEn: x.semEn,
    semanticRestrictionsKo: x.semKo,
    pragmaticRestrictionsEn: x.pragEn,
    pragmaticRestrictionsKo: x.pragKo,
    registerEn: x.regEn,
    registerKo: x.regKo,
    contrastiveNoteEn: x.conEn,
    contrastiveNoteKo: x.conKo,
    contrastedWithIds: x.conIds,
    commonMistake: {
      incorrectJa: x.err[0],
      correctedJa: x.err[1],
      explanationEn: x.err[2],
      explanationKo: x.err[3],
    },
    koreanBridge: {
      patternKo: x.kb[0],
      comparisonEn: x.kb[1],
      comparisonKo: x.kb[2],
      falseFriendWarningEn: x.kb[3],
      falseFriendWarningKo: x.kb[4],
    },
    prerequisiteTargetIds: x.pre,
    matchPatterns: x.pat,
    discourseNoteEn: x.disc?.[0],
    discourseNoteKo: x.disc?.[1],
    guidedPractice: [
      {
        kind: x.gp[0],
        promptEn: x.gp[1],
        promptKo: x.gp[2],
        options: x.gp[3],
        correctIndex: x.gp[4],
        hintEn: x.gp[5],
        hintKo: x.gp[6],
        explanationEn: x.gp[7],
        explanationKo: x.gp[8],
      },
    ],
    independentApplication: {
      scenarioEn: x.app[0],
      scenarioKo: x.app[1],
      taskPromptEn: x.app[2],
      taskPromptKo: x.app[3],
      targetConstraint: x.app[4],
      modelAnswerJa: x.app[5],
      modelAnswerReading: x.app[6],
      modelAnswerEn: x.app[7],
      modelAnswerKo: x.app[8],
      acceptableVariations: x.app[9],
      rubricCriteriaEn: x.app[10],
      rubricCriteriaKo: x.app[11],
    },
  };
}
