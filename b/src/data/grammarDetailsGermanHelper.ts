export interface GrammarTargetGermanBridge {
  patternDe: string;
  comparisonDe: string;
  falseFriendWarningDe: string;
}

export interface GrammarTargetEnglishBridge {
  patternEn: string;
  comparisonEn: string;
  falseFriendWarningEn: string;
}

export interface GrammarTargetGermanOverlay {
  id: string;
  focusDe: string;
  meaningDe: string;
  formationRuleDe: string;
  attachmentRulesDe: string[];
  conjugationNotesDe?: string;
  semanticRestrictionsDe: string;
  pragmaticRestrictionsDe: string;
  registerDe: string;
  contrastiveNoteDe: string;
  commonMistakeDe: string;
  discourseNoteDe?: string;
  localExamplesDe?: string[];
  guidedPracticeDe: {
    promptDe: string;
    hintDe: string;
    explanationDe: string;
    optionsDe?: string[];
  };
  independentApplicationDe: {
    scenarioDe: string;
    taskPromptDe: string;
    targetConstraintDe: string;
    targetConstraintKo: string;
    modelAnswerDe: string;
    rubricCriteriaDe: string[];
  };
  germanBridge: GrammarTargetGermanBridge;
  englishBridge: GrammarTargetEnglishBridge;
}

export interface CompactGrammarDeInput {
  id: string;
  focusDe: string;
  meaningDe: string;
  formDe: string;
  attDe: string[];
  conjDe?: string;
  semDe: string;
  pragDe: string;
  regDe: string;
  conDe: string;
  errDe: string;
  discDe?: string;
  localExDe?: string[];
  gp: [string, string, string, string[]?]; // [promptDe, hintDe, explanationDe, optionsDe?]
  app: [string, string, string, string, string, string[]]; // [scenarioDe, taskPromptDe, constraintDe, constraintKo, modelDe, rubricDe]
  deBridge: [string, string, string]; // [patternDe, comparisonDe, falseFriendWarningDe]
  enBridge: [string, string, string]; // [patternEn, comparisonEn, falseFriendWarningEn]
}

export function gd(x: CompactGrammarDeInput): GrammarTargetGermanOverlay {
  return {
    id: x.id,
    focusDe: x.focusDe,
    meaningDe: x.meaningDe,
    formationRuleDe: x.formDe,
    attachmentRulesDe: x.attDe,
    conjugationNotesDe: x.conjDe,
    semanticRestrictionsDe: x.semDe,
    pragmaticRestrictionsDe: x.pragDe,
    registerDe: x.regDe,
    contrastiveNoteDe: x.conDe,
    commonMistakeDe: x.errDe,
    discourseNoteDe: x.discDe,
    localExamplesDe: x.localExDe,
    guidedPracticeDe: {
      promptDe: x.gp[0],
      hintDe: x.gp[1],
      explanationDe: x.gp[2],
      optionsDe: x.gp[3],
    },
    independentApplicationDe: {
      scenarioDe: x.app[0],
      taskPromptDe: x.app[1],
      targetConstraintDe: x.app[2],
      targetConstraintKo: x.app[3],
      modelAnswerDe: x.app[4],
      rubricCriteriaDe: x.app[5],
    },
    germanBridge: {
      patternDe: x.deBridge[0],
      comparisonDe: x.deBridge[1],
      falseFriendWarningDe: x.deBridge[2],
    },
    englishBridge: {
      patternEn: x.enBridge[0],
      comparisonEn: x.enBridge[1],
      falseFriendWarningEn: x.enBridge[2],
    },
  };
}

/** Compact tuple builder producing identical GrammarTargetGermanOverlay records. */
export type CompactGrammarDeTuple = [
  id: string,
  focusDe: string,
  meaningDe: string,
  formDe: string,
  attDe: string[],
  conjDe: string | undefined,
  semDe: string,
  pragDe: string,
  regDe: string,
  conDe: string,
  errDe: string,
  gp: [string, string, string, string[]?],
  app: [string, string, string, string, string, string[]],
  deBridge: [string, string, string],
  enBridge: [string, string, string],
  discDe?: string,
  localExDe?: string[],
];

export function gdt(t: CompactGrammarDeTuple): GrammarTargetGermanOverlay {
  return gd({
    id: t[0],
    focusDe: t[1],
    meaningDe: t[2],
    formDe: t[3],
    attDe: t[4],
    conjDe: t[5],
    semDe: t[6],
    pragDe: t[7],
    regDe: t[8],
    conDe: t[9],
    errDe: t[10],
    gp: t[11],
    app: t[12],
    deBridge: t[13],
    enBridge: t[14],
    discDe: t[15],
    localExDe: t[16],
  });
}
