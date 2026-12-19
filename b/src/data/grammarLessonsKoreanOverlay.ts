import type { UiLanguage } from '../types/curriculum';
import type { GrammarAcademyLesson } from './grammarCatalog';
import {
  GRAMMAR_LESSONS_KO_A1_A2,
  GrammarLessonKoreanOverlay,
} from './grammarLessonsKoreanOverlayA1A2';
import { GRAMMAR_LESSONS_KO_B1_B2 } from './grammarLessonsKoreanOverlayB1B2';
import { GRAMMAR_LESSONS_KO_C1 } from './grammarLessonsKoreanOverlayC1';
import {
  GRAMMAR_LESSONS_DE_A1_A2,
  GrammarLessonGermanOverlay,
} from './grammarLessonsGermanOverlayA1A2';
import { GRAMMAR_LESSONS_DE_B1_B2 } from './grammarLessonsGermanOverlayB1B2';
import { GRAMMAR_LESSONS_DE_C1 } from './grammarLessonsGermanOverlayC1';

export type { GrammarLessonKoreanOverlay, GrammarLessonGermanOverlay };

/**
 * Full Korean localization & Korean Bridge reconciliation overlay for all 112
 * canonical grammar lessons (A1.1–C1.2). Also provides all 136 missing Korean
 * example translations and reconciles A1.2 Korean Bridge alignment without
 * mutating protected English lesson records or IDs.
 */
export const GRAMMAR_LESSONS_KOREAN_OVERLAY: Record<string, GrammarLessonKoreanOverlay> = {
  ...GRAMMAR_LESSONS_KO_A1_A2,
  ...GRAMMAR_LESSONS_KO_B1_B2,
  ...GRAMMAR_LESSONS_KO_C1,
};

export const GRAMMAR_LESSONS_GERMAN_OVERLAY: Record<string, GrammarLessonGermanOverlay> = {
  ...GRAMMAR_LESSONS_DE_A1_A2,
  ...GRAMMAR_LESSONS_DE_B1_B2,
  ...GRAMMAR_LESSONS_DE_C1,
};

function localizePatternFormulaKo(formula: string): string {
  return formula
    .replace(/\[Topic\]/g, '[화제]')
    .replace(/\[Subject\]/g, '[주어]')
    .replace(/\[Object\]/g, '[목적어]')
    .replace(/\[Noun(?:\s*(\d+))?\]/g, (_, n) => (n ? `[명사${n}]` : '[명사]'))
    .replace(/\[Verb(?:\s*(\d+))?\]/g, (_, n) => (n ? `[동사${n}]` : '[동사]'))
    .replace(/\[Plain Verb\]/g, '[동사 보통형]')
    .replace(/\[V-stem\]/g, '[동사 ます어간]')
    .replace(/\[V-te\]/g, '[동사 て형]')
    .replace(/\[V-ta\]/g, '[동사 た형]')
    .replace(/\[V-nai\]/g, '[동사 ない형]')
    .replace(/\[V-dict\]/g, '[동사 사전형]')
    .replace(/\[V-masu\]/g, '[동사 ます형]')
    .replace(/\[Adjective\]|\[Adj\]/g, '[형용사]')
    .replace(/\[い-Adj\]/g, '[い형용사]')
    .replace(/\[な-Adj\]/g, '[な형용사]')
    .replace(/\[Clause(?:\s*(\d+))?\]/g, (_, n) => (n ? `[절${n}]` : '[절]'))
    .replace(/\[Plain(?:\s+Form|\s+Clause)?\]/g, '[보통형]')
    .replace(/\[Sentence(?:\s*(\d+))?\]/g, (_, n) => (n ? `[문장${n}]` : '[문장]'))
    .replace(/\[Place\]/g, '[장소]')
    .replace(/\[Time\]/g, '[시간]')
    .replace(/\[Person\]/g, '[사람]')
    .replace(/\[Reason\]/g, '[이유]')
    .replace(/\[Result\]/g, '[결과]')
    .replace(/\[Condition\]/g, '[조건]')
    .replace(/\[Action(?:\s*(\d+))?\]/g, (_, n) => (n ? `[동작${n}]` : '[동작]'))
    .replace(/\[Quantity\]/g, '[수량]')
    .replace(/\[Number\]/g, '[숫자]')
    .replace(/\[Destination\]/g, '[목적지]')
    .replace(/\[Means\]/g, '[수단]');
}

function localizePatternFormulaDe(formula: string): string {
  return formula
    .replace(/\[Topic\]/g, '[Thema]')
    .replace(/\[Subject\]/g, '[Subjekt]')
    .replace(/\[Object\]/g, '[Objekt]')
    .replace(/\[Noun(?:\s*(\d+))?\]/g, (_, n) => (n ? `[Nomen ${n}]` : '[Nomen]'))
    .replace(/\[Verb(?:\s*(\d+))?\]/g, (_, n) => (n ? `[Verb ${n}]` : '[Verb]'))
    .replace(/\[Plain Verb\]/g, '[Verb Grundform]')
    .replace(/\[V-stem\]/g, '[V-ます-Stamm]')
    .replace(/\[V-te\]/g, '[V-て-Form]')
    .replace(/\[V-ta\]/g, '[V-た-Form]')
    .replace(/\[V-nai\]/g, '[V-ない-Form]')
    .replace(/\[V-dict\]/g, '[Wörterbuchform]')
    .replace(/\[V-masu\]/g, '[V-ます-Form]')
    .replace(/\[Adjective\]|\[Adj\]/g, '[Adjektiv]')
    .replace(/\[い-Adj\]/g, '[い-Adj.]')
    .replace(/\[な-Adj\]/g, '[な-Adj.]')
    .replace(/\[Clause(?:\s*(\d+))?\]/g, (_, n) => (n ? `[Teilsatz ${n}]` : '[Teilsatz]'))
    .replace(/\[Plain(?:\s+Form|\s+Clause)?\]/g, '[Grundform]')
    .replace(/\[Sentence(?:\s*(\d+))?\]/g, (_, n) => (n ? `[Satz ${n}]` : '[Satz]'))
    .replace(/\[Place\]/g, '[Ort]')
    .replace(/\[Time\]/g, '[Zeit]')
    .replace(/\[Person\]/g, '[Person]')
    .replace(/\[Reason\]/g, '[Grund]')
    .replace(/\[Result\]/g, '[Ergebnis]')
    .replace(/\[Condition\]/g, '[Bedingung]')
    .replace(/\[Action(?:\s*(\d+))?\]/g, (_, n) => (n ? `[Handlung ${n}]` : '[Handlung]'))
    .replace(/\[Quantity\]/g, '[Menge]')
    .replace(/\[Number\]/g, '[Zahl]')
    .replace(/\[Destination\]/g, '[Ziel]')
    .replace(/\[Means\]/g, '[Mittel]');
}

export interface LocalizedGrammarLesson extends GrammarAcademyLesson {
  examples: Array<{
    japanese: string;
    reading: string;
    english: string;
    korean?: string;
    german?: string;
  }>;
}

export function localizeGrammarLesson(
  lesson: GrammarAcademyLesson,
  lang: UiLanguage
): LocalizedGrammarLesson {
  const ov = GRAMMAR_LESSONS_KOREAN_OVERLAY[lesson.id];
  const de = GRAMMAR_LESSONS_GERMAN_OVERLAY[lesson.id];
  const resolvedExamples = lesson.examples.map((ex, idx) => ({
    ...ex,
    korean: ex.korean && ex.korean.trim() ? ex.korean : ov?.examplesKo?.[idx] ?? '',
    german: de?.examplesDe?.[idx] ?? '',
  }));

  if (lang === 'en') {
    return {
      ...lesson,
      title: lesson.title,
      formationRule: lesson.formationRule,
      coreExplanation: lesson.coreExplanation,
      keyTip: lesson.keyTip,
      registerNote: lesson.registerNote,
      koreanBridge: {
        tier: lesson.koreanBridge.tier ?? ov?.koreanBridgeKo.tier ?? 'K1',
        pattern: de?.englishBridgeEn.pattern ?? lesson.patternFormula,
        comparison: de?.englishBridgeEn.comparisonEn ?? lesson.coreExplanation,
        warning: de?.englishBridgeEn.warningEn,
      },
      examples: resolvedExamples,
    };
  }

  if (lang === 'de') {
    const missing = 'Deutsche Grammatikerklärung wird geladen…';
    return {
      ...lesson,
      title: de?.titleDe ?? lesson.patternFormula,
      patternFormula: localizePatternFormulaDe(lesson.patternFormula),
      formationRule: de?.formationRuleDe ?? missing,
      coreExplanation: de?.coreExplanationDe ?? missing,
      keyTip: de?.keyTipDe ?? missing,
      registerNote: de?.registerNoteDe ?? missing,
      koreanBridge: {
        tier: lesson.koreanBridge.tier ?? ov?.koreanBridgeKo.tier ?? 'K1',
        pattern: de?.germanBridgeDe.pattern ?? localizePatternFormulaDe(lesson.patternFormula),
        comparison: de?.germanBridgeDe.comparisonDe ?? de?.coreExplanationDe ?? missing,
        warning: de?.germanBridgeDe.warningDe,
      },
      examples: resolvedExamples,
    };
  }

  const missingKo = '한국어 문법 설명을 불러오는 중입니다…';
  return {
    ...lesson,
    title: ov?.titleKo ?? lesson.patternFormula,
    patternFormula: localizePatternFormulaKo(lesson.patternFormula),
    formationRule: ov?.formationRuleKo ?? missingKo,
    coreExplanation: ov?.coreExplanationKo ?? missingKo,
    keyTip: ov?.keyTipKo ?? missingKo,
    registerNote: ov?.registerNoteKo ?? missingKo,
    koreanBridge: {
      tier: ov?.koreanBridgeKo.tier ?? lesson.koreanBridge.tier ?? 'K1',
      pattern: ov?.koreanBridgeKo.pattern ?? lesson.koreanBridge.pattern,
      comparison: ov?.koreanBridgeKo.comparisonKo ?? missingKo,
      warning: ov?.koreanBridgeKo.warningKo ?? lesson.koreanBridge.warning,
    },
    examples: resolvedExamples,
  };
}
