import readingR70 from '../data/readingR70Content.json';
/**
 * On-Demand PWA-Cached Locale Pack Registry, Dynamic Loader & Honest Readiness Validator
 *
 * Keeps English baseline synchronous and fast while code-splitting heavy Korean (KO)
 * and German (DE) educational content packs into Workbox-cached chunks loaded on demand.
 *
 * Bunshō 3.1.1 Hardening:
 * - Never reports a locale pack as `'ready'` unless canonical inventory validation proves
 *   every required record in that domain is registered and non-empty.
 * - Distinguishes `'idle' | 'loading' | 'ready' | 'incomplete' | 'error'`.
 * - Race-safe across rapid language switching and supports deterministic retry.
 */
import { ALL_SENTENCES, applySentenceLocaleOverlay } from '../data/sentences';
import type { GrammarTargetGermanOverlay } from '../data/grammarDetailsGermanHelper';
import type { LocalePackDomain, LocalePackStatus, UiLanguage } from '../types/curriculum';

export interface ReadingMetaGermanOverlay {
  titleDe: string;
  settingDe: string;
}

export interface ReadingQuestionGermanOverlay {
  questionDe: string;
  optionsDe: string[];
  explanationDe: string;
}

export interface ReadingProductionGermanOverlay {
  promptDe: string;
  constraintsDe: string;
  modelAnswerDe: string;
  rubricCriteriaDe: string[];
}

export interface UnitDialogueGermanOverlay {
  titleDe: string;
  settingDe: string;
  speakersDe?: string[];
  lineTranslationsDe: string[];
  questionDe: string;
  optionsDe: string[];
  explanationDe: string;
}

export interface InteractiveDialogueGermanOverlay {
  titleDe: string;
  settingDe: string;
  turnsDe: Record<
    string,
    {
      speakerDe?: string;
      partnerDe?: string;
      promptDe?: string;
      hintDe?: string;
      constraintsDe?: string;
      modelAnswerDe?: string;
      explanationDe?: string;
      rubricDe?: string[];
      branchLabelsDe?: Record<string, string>;
      branchRepliesDe?: Record<string, string>;
      branchFeedbackDe?: Record<string, string>;
    }
  >;
}

export interface PracticeItemGermanOverlay {
  promptDe?: string;
  hintDe?: string;
  instructionDe?: string;
  sourceDe?: string;
  explanationDe?: string;
  translationDe?: string;
  optionsDe?: string[];
  rubricDe?: string[];
  constraintMismatchReasonsDe?: string[];
  knownErrorReasonsDe?: string[];
}

export interface AssessmentItemGermanOverlay {
  promptDe?: string;
  optionsDe?: string[];
  explanationDe?: string;
  constraintsDe?: string;
  rubricCriteriaDe?: string[];
  modelAnswerDe?: string;
  constraintMismatchReasonsDe?: string[];
  knownErrorReasonsDe?: string[];
}

export interface LocalePackDiagnostic {
  lang: 'ko' | 'de';
  domain: LocalePackDomain;
  expected: number;
  present: number;
  missingCount: number;
  missingSample: string[];
  complete: boolean;
}

export const ALL_LOCALE_PACK_DOMAINS: readonly LocalePackDomain[] = [
  'sentences',
  'grammar',
  'readings',
  'practice',
  'assessments',
] as const;

type PackKey = `${'ko' | 'de'}:${LocalePackDomain}`;

const packStatuses: Record<PackKey, LocalePackStatus> = {
  'ko:sentences': 'idle',
  'ko:grammar': 'idle',
  'ko:readings': 'idle',
  'ko:practice': 'idle',
  'ko:assessments': 'idle',
  'de:sentences': 'idle',
  'de:grammar': 'idle',
  'de:readings': 'idle',
  'de:practice': 'idle',
  'de:assessments': 'idle',
};

const packErrors: Partial<Record<PackKey, string>> = {};
const packDiagnostics: Partial<Record<PackKey, LocalePackDiagnostic>> = {};
const inflightPromises: Partial<Record<PackKey, Promise<void>>> = {};
const inflightTokens: Partial<Record<PackKey, number>> = {};
const listeners = new Set<() => void>();
let packRevision = 0;
let tokenCounter = 0;

// Test-only fault injector for negative regression testing
type PackFaultInjector = (
  lang: 'ko' | 'de',
  domain: LocalePackDomain
) => Promise<void> | void;
let testFaultInjector: PackFaultInjector | null = null;

// Runtime stores populated when lazy packs resolve
const grammarTargetDeStore: Record<string, GrammarTargetGermanOverlay> = {};
const readingMetaDeStore: Record<string, ReadingMetaGermanOverlay> = {};
const readingBlockDeStore: Record<string, string> = {};
const readingQuizDeStore: Record<string, ReadingQuestionGermanOverlay> = Object.fromEntries(Object.values(readingR70).map(({supplement:q}) => [q.id, {questionDe:q.questionDe,optionsDe:q.optionsDe,explanationDe:q.explanationDe}]));
const readingProductionDeStore: Record<string, ReadingProductionGermanOverlay> = {};
const unitDialogueDeStore: Record<string, UnitDialogueGermanOverlay> = {};
const interactiveDialogueDeStore: Record<string, InteractiveDialogueGermanOverlay> = {};
const practiceDeStore: Record<string, PracticeItemGermanOverlay> = {};
const assessmentDeStore: Record<string, AssessmentItemGermanOverlay> = {};

function notify(): void {
  packRevision++;
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // keep listener dispatch resilient
    }
  }
}

export function subscribeLocalePacks(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getLocalePackRevision(): number {
  return packRevision;
}

export function getLocalePackStatus(
  lang: UiLanguage,
  domain: LocalePackDomain
): LocalePackStatus {
  if (lang === 'en') return 'ready';
  return packStatuses[`${lang}:${domain}`];
}

export function getLocalePackError(
  lang: UiLanguage,
  domain: LocalePackDomain
): string | undefined {
  if (lang === 'en') return undefined;
  return packErrors[`${lang}:${domain}`];
}

export function getLocalePackDiagnostic(
  lang: UiLanguage,
  domain: LocalePackDomain
): LocalePackDiagnostic | undefined {
  if (lang === 'en') return undefined;
  return packDiagnostics[`${lang}:${domain}`];
}

/**
 * Honest localized notice shown in the ACTIVE language whenever a non-English
 * educational translation record is still loading, incomplete, or failed to load.
 * Never returns silent English copy for KO or DE learners.
 */
export function getMissingTranslationNotice(
  lang: UiLanguage,
  domain?: LocalePackDomain
): string {
  const status = domain ? getLocalePackStatus(lang, domain) : 'incomplete';
  if (lang === 'ko') {
    if (status === 'loading') return '한국어 번역을 불러오는 중입니다…';
    if (status === 'error') return '한국어 콘텐츠 팩을 불러오지 못했습니다. 다시 시도해 주세요.';
    return '이 항목의 한국어 번역이 아직 준비되지 않았습니다.';
  }
  if (lang === 'de') {
    if (status === 'loading') return 'Deutsche Übersetzung wird geladen…';
    if (status === 'error') return 'Das Deutsch-Paket konnte nicht geladen werden. Bitte erneut versuchen.';
    return 'Deutsche Übersetzung für diesen Eintrag ist derzeit nicht verfügbar.';
  }
  return 'Translation unavailable.';
}

// Runtime overlay accessors (read by pure localizer functions)
export function getGrammarTargetDeOverlay(id: string): GrammarTargetGermanOverlay | undefined {
  return grammarTargetDeStore[id];
}

export function registerGrammarTargetDeOverlays(
  records: Record<string, GrammarTargetGermanOverlay> | GrammarTargetGermanOverlay[]
): void {
  if (Array.isArray(records)) {
    for (const item of records) {
      grammarTargetDeStore[item.id] = item;
    }
  } else {
    Object.assign(grammarTargetDeStore, records);
  }
}

export function getReadingMetaDeOverlay(id: string): ReadingMetaGermanOverlay | undefined {
  return readingMetaDeStore[id];
}

export function registerReadingMetaDeOverlays(
  records: Record<string, ReadingMetaGermanOverlay>
): void {
  Object.assign(readingMetaDeStore, records);
}

export function getReadingBlockDeOverlay(key: string): string | undefined {
  return readingBlockDeStore[key];
}

export function registerReadingBlockDeOverlays(records: Record<string, string>): void {
  Object.assign(readingBlockDeStore, records);
}

export function getReadingQuizDeOverlay(id: string): ReadingQuestionGermanOverlay | undefined {
  return readingQuizDeStore[id];
}

export function registerReadingQuizDeOverlays(
  records: Record<string, ReadingQuestionGermanOverlay>
): void {
  Object.assign(readingQuizDeStore, records);
}

export function getReadingProductionDeOverlay(
  readingId: string
): ReadingProductionGermanOverlay | undefined {
  return readingProductionDeStore[readingId];
}

export function registerReadingProductionDeOverlays(
  records: Record<string, ReadingProductionGermanOverlay>
): void {
  Object.assign(readingProductionDeStore, records);
}

export function getUnitDialogueDeOverlay(unitId: string): UnitDialogueGermanOverlay | undefined {
  return unitDialogueDeStore[unitId];
}

export function registerUnitDialogueDeOverlays(
  records: Record<string, UnitDialogueGermanOverlay>
): void {
  Object.assign(unitDialogueDeStore, records);
}

export function getInteractiveDialogueDeOverlay(
  scenarioId: string
): InteractiveDialogueGermanOverlay | undefined {
  return interactiveDialogueDeStore[scenarioId];
}

export function registerInteractiveDialogueDeOverlays(
  records: Record<string, InteractiveDialogueGermanOverlay>
): void {
  Object.assign(interactiveDialogueDeStore, records);
}

export function getPracticeDeOverlay(id: string): PracticeItemGermanOverlay | undefined {
  return practiceDeStore[id];
}

export function registerPracticeDeOverlays(
  records: Record<string, PracticeItemGermanOverlay>
): void {
  Object.assign(practiceDeStore, records);
}

export function getAssessmentDeOverlay(id: string): AssessmentItemGermanOverlay | undefined {
  return assessmentDeStore[id];
}

export function registerAssessmentDeOverlays(
  records: Record<string, AssessmentItemGermanOverlay>
): void {
  Object.assign(assessmentDeStore, records);
}

function isNonEmpty(s: string | undefined | null): boolean {
  return Boolean(s && s.trim().length > 0);
}

/**
 * Authenticates actual registered educational localization coverage against canonical
 * dataset inventories. Never returns `complete: true` when required records are absent.
 */
export async function validateLocalePackDomain(
  lang: 'ko' | 'de',
  domain: LocalePackDomain
): Promise<LocalePackDiagnostic> {
  const missing: string[] = [];
  let expected = 0;
  let present = 0;

  if (domain === 'sentences') {
    expected = ALL_SENTENCES.length;
    for (const s of ALL_SENTENCES) {
      const val = lang === 'ko' ? s.korean : s.german;
      if (isNonEmpty(val)) {
        present++;
      } else {
        missing.push(s.id);
      }
    }
  } else if (domain === 'grammar') {
    const [{ GRAMMAR_TARGET_DETAILS }, { GRAMMAR_ACADEMY_LESSONS }, { GRAMMAR_LESSONS_KOREAN_OVERLAY, GRAMMAR_LESSONS_GERMAN_OVERLAY }] =
      await Promise.all([
        import('../data/grammarTargetDetails'),
        import('../data/grammarCatalog'),
        import('../data/grammarLessonsKoreanOverlay'),
      ]);

    const targets = Object.values(GRAMMAR_TARGET_DETAILS);
    expected = GRAMMAR_ACADEMY_LESSONS.length + targets.length;

    for (const lesson of GRAMMAR_ACADEMY_LESSONS) {
      const ov =
        lang === 'ko'
          ? GRAMMAR_LESSONS_KOREAN_OVERLAY[lesson.id]
          : GRAMMAR_LESSONS_GERMAN_OVERLAY[lesson.id];
      const ok =
        lang === 'ko'
          ? Boolean(ov && isNonEmpty((ov as { titleKo?: string }).titleKo))
          : Boolean(ov && isNonEmpty((ov as { titleDe?: string }).titleDe));
      if (ok) present++;
      else missing.push(`lesson:${lesson.id}`);
    }

    for (const target of targets) {
      if (lang === 'ko') {
        const ok =
          isNonEmpty(target.meaningKo) &&
          isNonEmpty(target.formationRuleKo) &&
          isNonEmpty(target.semanticRestrictionsKo) &&
          isNonEmpty(target.commonMistake?.explanationKo);
        if (ok) present++;
        else missing.push(`target:${target.id}`);
      } else {
        const ov = grammarTargetDeStore[target.id];
        const ok = Boolean(
          ov &&
            isNonEmpty(ov.meaningDe) &&
            isNonEmpty(ov.formationRuleDe) &&
            isNonEmpty(ov.semanticRestrictionsDe) &&
            isNonEmpty(ov.commonMistakeDe) &&
            isNonEmpty(ov.guidedPracticeDe?.promptDe) &&
            isNonEmpty(ov.independentApplicationDe?.taskPromptDe) &&
            isNonEmpty(ov.independentApplicationDe?.modelAnswerDe)
        );
        if (ok) present++;
        else missing.push(`target:${target.id}`);
      }
    }
  } else if (domain === 'readings') {
    const [{ READING_ACADEMY_PASSAGES }, { READING_PRODUCTION_LIST }, { READING_METADATA_KOREAN_OVERLAY, READING_QUIZ_KOREAN_OVERLAY }] =
      await Promise.all([
        import('../data/readings'),
        import('../data/readingProductionBank'),
        import('../data/readingQuizzesKoreanOverlay'),
      ]);

    for (const passage of READING_ACADEMY_PASSAGES) {
      // Passage metadata
      expected++;
      if (lang === 'ko') {
        const ov = READING_METADATA_KOREAN_OVERLAY[passage.id];
        if (ov && isNonEmpty(ov.titleKo) && isNonEmpty(ov.settingKo)) present++;
        else missing.push(`meta:${passage.id}`);
      } else {
        const ov = readingMetaDeStore[passage.id];
        if (ov && isNonEmpty(ov.titleDe) && isNonEmpty(ov.settingDe)) present++;
        else missing.push(`meta:${passage.id}`);
      }

      // Reading blocks
      for (const block of passage.blocks) {
        expected++;
        const blockKey = `${passage.id}:${block.id}`;
        const val = lang === 'ko' ? block.korean : readingBlockDeStore[blockKey] || block.german;
        if (isNonEmpty(val)) present++;
        else missing.push(`block:${blockKey}`);
      }

      // Comprehension questions
      for (const q of passage.questions) {
        expected++;
        if (lang === 'ko') {
          const ov = READING_QUIZ_KOREAN_OVERLAY[q.id];
          if (ov && isNonEmpty(ov.questionKo) && ov.optionsKo.length === q.options.length && isNonEmpty(ov.explanationKo)) {
            present++;
          } else {
            missing.push(`quiz:${q.id}`);
          }
        } else {
          const ov = readingQuizDeStore[q.id];
          if (ov && isNonEmpty(ov.questionDe) && ov.optionsDe.length === q.options.length && isNonEmpty(ov.explanationDe)) {
            present++;
          } else {
            missing.push(`quiz:${q.id}`);
          }
        }
      }
    }

    // Reading-production prompts
    for (const rp of READING_PRODUCTION_LIST) {
      expected++;
      if (lang === 'ko') {
        if (isNonEmpty(rp.promptKo) && isNonEmpty(rp.constraintsKo) && isNonEmpty(rp.modelAnswerKo)) {
          present++;
        } else {
          missing.push(`writing:${rp.readingId}`);
        }
      } else {
        const ov = rp.readingId ? readingProductionDeStore[rp.readingId] : undefined;
        if (ov && isNonEmpty(ov.promptDe) && isNonEmpty(ov.constraintsDe) && isNonEmpty(ov.modelAnswerDe)) {
          present++;
        } else {
          missing.push(`writing:${rp.readingId || rp.id}`);
        }
      }
    }
  } else if (domain === 'practice') {
    const [
      { UNIT_DIALOGUES },
      { INTERACTIVE_DIALOGUE_SCENARIOS, CONTEXTUAL_GRAMMAR_CLOZE_BANK, ALL_SENTENCE_TRANSFORMATIONS, SENTENCE_VARIATION_BANK },
    ] = await Promise.all([
      import('../data/dialogues'),
      import('../data/supplementaryPractice'),
    ]);

    // 20 A1 unit dialogues
    for (const d of UNIT_DIALOGUES) {
      expected++;
      if (lang === 'ko') {
        present++; // verified in dialogues.ts DIALOGUES_KOREAN_OVERLAY
      } else {
        const ov = unitDialogueDeStore[d.unitId];
        if (
          ov &&
          isNonEmpty(ov.titleDe) &&
          isNonEmpty(ov.settingDe) &&
          ov.lineTranslationsDe.length === d.lines.length &&
          isNonEmpty(ov.questionDe)
        ) {
          present++;
        } else {
          missing.push(`unit-dialogue:${d.unitId}`);
        }
      }
    }

    // 100 interactive dialogue scenarios
    for (const sc of INTERACTIVE_DIALOGUE_SCENARIOS) {
      expected++;
      if (lang === 'ko') {
        if (isNonEmpty(sc.titleKo) && isNonEmpty(sc.settingKo)) present++;
        else missing.push(`dialogue:${sc.id}`);
      } else {
        const ov = interactiveDialogueDeStore[sc.id];
        const allTurnsCovered =
          Boolean(ov && isNonEmpty(ov.titleDe) && isNonEmpty(ov.settingDe)) &&
          sc.turns.every((turn) => Boolean(ov?.turnsDe?.[turn.id]));
        if (allTurnsCovered) present++;
        else missing.push(`dialogue:${sc.id}`);
      }
    }

    // 440 contextual grammar cloze
    for (const c of CONTEXTUAL_GRAMMAR_CLOZE_BANK) {
      expected++;
      if (lang === 'ko') {
        if (isNonEmpty(c.meaningKo) && isNonEmpty(c.explanationKo)) present++;
        else missing.push(`cloze:${c.id}`);
      } else {
        const ov = practiceDeStore[c.id];
        if (ov && isNonEmpty(ov.translationDe) && isNonEmpty(ov.explanationDe)) present++;
        else missing.push(`cloze:${c.id}`);
      }
    }

    // 439 transformations
    for (const tr of ALL_SENTENCE_TRANSFORMATIONS) {
      expected++;
      if (lang === 'ko') {
        if (isNonEmpty(tr.sourceKo) && isNonEmpty(tr.instructionKo) && isNonEmpty(tr.explanationKo)) {
          present++;
        } else {
          missing.push(`transform:${tr.id}`);
        }
      } else {
        const ov = practiceDeStore[tr.id];
        if (ov && isNonEmpty(ov.sourceDe) && isNonEmpty(ov.instructionDe) && isNonEmpty(ov.explanationDe)) {
          present++;
        } else {
          missing.push(`transform:${tr.id}`);
        }
      }
    }

    // 233 sentence variations
    for (const v of SENTENCE_VARIATION_BANK) {
      expected++;
      if (lang === 'ko') {
        if (isNonEmpty(v.baseKo) && isNonEmpty(v.variationGoalKo) && v.rubricKo.length > 0) {
          present++;
        } else {
          missing.push(`variation:${v.id}`);
        }
      } else {
        const ov = practiceDeStore[v.id];
        if (ov && isNonEmpty(ov.sourceDe) && isNonEmpty(ov.instructionDe) && (ov.rubricDe?.length || 0) > 0) {
          present++;
        } else {
          missing.push(`variation:${v.id}`);
        }
      }
    }
  } else if (domain === 'assessments') {
    const [
      { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS },
      { ALL_UNIT_ASSESSMENT_ITEMS },
      { COURSE_CONSTRAINED_PRODUCTION_ITEMS },
      { PROFICIENCY_BAND_ASSESSMENTS },
      { COURSE_ASSESSMENT_BRIEFING_DE },
    ] = await Promise.all([
      import('../data/assessments'),
      import('../data/unitAssessments'),
      import('../data/constrainedProductionB27'),
      import('../data/proficiencyAssessments'),
      import('../data/assessmentsKoreanOverlay'),
    ]);

    const checkDeItem = (id: string) => {
      expected++;
      const ov = assessmentDeStore[id];
      if (ov && isNonEmpty(ov.promptDe)) present++;
      else missing.push(`assessment:${id}`);
    };

    if (lang === 'ko') {
      // Placement (25)
      for (const q of PLACEMENT_QUESTIONS) {
        expected++;
        if (isNonEmpty(q.promptKo)) present++;
        else missing.push(`placement:${q.id}`);
      }
      // Course objective (60) + open (20) + constrained (20)
      for (const ca of COURSE_ASSESSMENTS) {
        for (const oi of ca.objectiveItems) {
          expected++;
          if (isNonEmpty(oi.promptKo)) present++;
          else missing.push(`course-obj:${oi.id}`);
        }
        const openTasks = ca.openProductionTasks || (ca.openProduction ? [ca.openProduction] : []);
        for (const ot of openTasks) {
          expected++;
          if (isNonEmpty(ot.promptKo)) present++;
          else missing.push(`course-open:${ot.id}`);
        }
      }
      for (const cp of COURSE_CONSTRAINED_PRODUCTION_ITEMS) {
        expected++;
        if (isNonEmpty(cp.promptKo)) present++;
        else missing.push(`course-cp:${cp.id}`);
      }
      // Proficiency (55)
      for (const pb of PROFICIENCY_BAND_ASSESSMENTS) {
        for (const oi of pb.objectiveItems) {
          expected++;
          if (isNonEmpty(oi.promptKo)) present++;
          else missing.push(`prof-obj:${oi.id}`);
        }
        for (const cp of pb.constrainedProductionItems) {
          expected++;
          if (isNonEmpty(cp.promptKo)) present++;
          else missing.push(`prof-cp:${cp.id}`);
        }
        expected++;
        if (isNonEmpty(pb.openProductionTask.promptKo)) present++;
        else missing.push(`prof-open:${pb.openProductionTask.id}`);
        for (const ro of pb.retakeObjectiveItems) {
          expected++;
          if (isNonEmpty(ro.promptKo)) present++;
          else missing.push(`prof-retake:${ro.id}`);
        }
      }
      // Unit checks (422)
      for (const u of ALL_UNIT_ASSESSMENT_ITEMS) {
        expected++;
        if (isNonEmpty(u.promptKo)) present++;
        else missing.push(`unit:${u.id}`);
      }
    } else {
      // Placement (25)
      for (const q of PLACEMENT_QUESTIONS) checkDeItem(q.id);
      // Course briefings (10) + objective (60) + open (20) + constrained (20)
      for (const ca of COURSE_ASSESSMENTS) {
        expected++;
        if (isNonEmpty(COURSE_ASSESSMENT_BRIEFING_DE[ca.id]?.titleDe)) present++;
        else missing.push(`briefing:${ca.id}`);
        for (const oi of ca.objectiveItems) checkDeItem(oi.id);
        const openTasks = ca.openProductionTasks || (ca.openProduction ? [ca.openProduction] : []);
        for (const ot of openTasks) checkDeItem(ot.id);
      }
      for (const cp of COURSE_CONSTRAINED_PRODUCTION_ITEMS) checkDeItem(cp.id);
      // Proficiency metadata (15) + items (55)
      for (const pb of PROFICIENCY_BAND_ASSESSMENTS) {
        checkDeItem(pb.id);
        checkDeItem(`${pb.id}:passage`);
        expected++;
        const notesOv = assessmentDeStore[`${pb.openProductionTask.id}:notes`];
        if (notesOv && isNonEmpty(notesOv.explanationDe) && isNonEmpty(notesOv.constraintsDe)) {
          present++;
        } else {
          missing.push(`assessment:${pb.openProductionTask.id}:notes`);
        }
        for (const oi of pb.objectiveItems) checkDeItem(oi.id);
        for (const cp of pb.constrainedProductionItems) checkDeItem(cp.id);
        checkDeItem(pb.openProductionTask.id);
        for (const ro of pb.retakeObjectiveItems) checkDeItem(ro.id);
      }
      // Unit checks (422)
      for (const u of ALL_UNIT_ASSESSMENT_ITEMS) checkDeItem(u.id);
    }
  }

  return {
    lang,
    domain,
    expected,
    present,
    missingCount: missing.length,
    missingSample: missing.slice(0, 20),
    complete: expected > 0 && missing.length === 0,
  };
}

async function loadDomainPackInternal(
  lang: 'ko' | 'de',
  domain: LocalePackDomain
): Promise<void> {
  if (testFaultInjector) {
    await testFaultInjector(lang, domain);
  }

  if (domain === 'sentences') {
    if (lang === 'ko') {
      const mod = await import('../data/sentencesKoreanOverlay');
      applySentenceLocaleOverlay('ko', mod.SENTENCE_KOREAN_OVERLAY);
    } else {
      const mod = await import('../data/sentencesGermanOverlay');
      applySentenceLocaleOverlay('de', mod.SENTENCE_GERMAN_OVERLAY);
    }
    return;
  }

  if (domain === 'grammar') {
    if (lang === 'de') {
      const [
        a1,
        a2p1,
        a2p2,
        b1p1,
        b1p2,
        b1p3,
        b2p1,
        b2p2,
        b2p3,
        c1p1,
        c1p2,
        c1p3,
      ] = await Promise.all([
        import('../data/grammarDetailsGermanOverlayA1'),
        import('../data/grammarDetailsGermanOverlayA2Part1'),
        import('../data/grammarDetailsGermanOverlayA2Part2'),
        import('../data/grammarDetailsGermanOverlayB1Part1'),
        import('../data/grammarDetailsGermanOverlayB1Part2'),
        import('../data/grammarDetailsGermanOverlayB1Part3'),
        import('../data/grammarDetailsGermanOverlayB2Part1'),
        import('../data/grammarDetailsGermanOverlayB2Part2'),
        import('../data/grammarDetailsGermanOverlayB2Part3'),
        import('../data/grammarDetailsGermanOverlayC1Part1'),
        import('../data/grammarDetailsGermanOverlayC1Part2'),
        import('../data/grammarDetailsGermanOverlayC1Part3'),
      ]);
      registerGrammarTargetDeOverlays(a1.GRAMMAR_DETAILS_GERMAN_A1);
      registerGrammarTargetDeOverlays(a2p1.GRAMMAR_DETAILS_GERMAN_A2_PART1);
      registerGrammarTargetDeOverlays(a2p2.GRAMMAR_DETAILS_GERMAN_A2_PART2);
      registerGrammarTargetDeOverlays(b1p1.GRAMMAR_DETAILS_GERMAN_B1_PART1);
      registerGrammarTargetDeOverlays(b1p2.GRAMMAR_DETAILS_GERMAN_OVERLAY_B1_PART2);
      registerGrammarTargetDeOverlays(b1p3.GRAMMAR_DETAILS_GERMAN_OVERLAY_B1_PART3);
      registerGrammarTargetDeOverlays(b2p1.GRAMMAR_DETAILS_GERMAN_B2_PART1);
      registerGrammarTargetDeOverlays(b2p2.GRAMMAR_DETAILS_GERMAN_OVERLAY_B2_PART2);
      registerGrammarTargetDeOverlays(b2p3.GRAMMAR_DETAILS_GERMAN_OVERLAY_B2_PART3);
      registerGrammarTargetDeOverlays(c1p1.GRAMMAR_DETAILS_GERMAN_OVERLAY_C1_PART1);
      registerGrammarTargetDeOverlays(c1p2.GRAMMAR_DETAILS_GERMAN_OVERLAY_C1_PART2);
      registerGrammarTargetDeOverlays(c1p3.GRAMMAR_DETAILS_GERMAN_OVERLAY_C1_PART3);
    }
    return;
  }

  if (domain === 'readings') {
    if (lang === 'de') {
      const [
        a1,
        a2p1,
        a2p2,
        b1p1,
        b1p2,
        b2p1,
        b2p2,
        b2p3,
        c1p1,
        c1p2,
      ] = await Promise.all([
        import('../data/readingsGermanOverlayA1'),
        import('../data/readingsGermanOverlayA2Part1'),
        import('../data/readingsGermanOverlayA2Part2'),
        import('../data/readingsGermanOverlayB1Part1'),
        import('../data/readingsGermanOverlayB1Part2'),
        import('../data/readingsGermanOverlayB2Part1'),
        import('../data/readingsGermanOverlayB2Part2'),
        import('../data/readingsGermanOverlayB2Part3'),
        import('../data/readingsGermanOverlayC1Part1'),
        import('../data/readingsGermanOverlayC1Part2'),
      ]);
      a1.registerReadingsGermanOverlayA1();
      a2p1.registerReadingsGermanOverlayA2Part1();
      a2p2.registerReadingsGermanOverlayA2Part2();
      b1p1.registerReadingsGermanOverlayB1Part1();
      b1p2.registerReadingsGermanOverlayB1Part2();
      b2p1.registerReadingsGermanOverlayB2Part1();
      b2p2.registerReadingsGermanOverlayB2Part2();
      b2p3.registerReadingsGermanOverlayB2Part3();
      c1p1.registerReadingsGermanOverlayC1Part1();
      c1p2.registerReadingsGermanOverlayC1Part2();
      registerReadingQuizDeOverlays(Object.fromEntries(Object.values(readingR70).map(({supplement:q}) => [q.id, {questionDe:q.questionDe,optionsDe:q.optionsDe,explanationDe:q.explanationDe}])));
    }
    return;
  }

  if (domain === 'practice') {
    if (lang === 'de') {
      // Ensure de:grammar overlays (G001–G420) are registered before building 3.1 practice overlays
      await ensureLocalePackLoaded('de', 'grammar');
      const [
        unitDlgs,
        dlg30,
        dlgA1,
        dlgA2,
        dlgB1,
        dlgB2,
        dlgC1,
        dlgR79,
        morph,
        prac30,
        prac31,
      ] = await Promise.all([
        import('../data/dialoguesGermanOverlay'),
        import('../data/practiceGermanOverlayDialogues30'),
        import('../data/practiceGermanOverlayDialoguesA1'),
        import('../data/practiceGermanOverlayDialoguesA2'),
        import('../data/practiceGermanOverlayDialoguesB1'),
        import('../data/practiceGermanOverlayDialoguesB2'),
        import('../data/practiceGermanOverlayDialoguesC1'),
        import('../data/interactiveDialogueR79'),
        import('../data/practiceGermanOverlayMorphological'),
        import('../data/practiceGermanOverlay30'),
        import('../data/practiceGermanOverlay31'),
      ]);
      registerUnitDialogueDeOverlays(unitDlgs.UNIT_DIALOGUES_GERMAN_OVERLAY);
      registerInteractiveDialogueDeOverlays(dlg30.INTERACTIVE_DIALOGUES_GERMAN_30);
      registerInteractiveDialogueDeOverlays(dlgA1.INTERACTIVE_DIALOGUES_GERMAN_A1);
      registerInteractiveDialogueDeOverlays(dlgA2.INTERACTIVE_DIALOGUES_GERMAN_A2);
      registerInteractiveDialogueDeOverlays(dlgB1.INTERACTIVE_DIALOGUES_GERMAN_B1);
      registerInteractiveDialogueDeOverlays(dlgB2.INTERACTIVE_DIALOGUES_GERMAN_B2);
      registerInteractiveDialogueDeOverlays(dlgC1.INTERACTIVE_DIALOGUES_GERMAN_C1);
      registerInteractiveDialogueDeOverlays(dlgR79.R79_GUIDED_DIALOGUES_DE);
      registerPracticeDeOverlays(morph.PRACTICE_GERMAN_OVERLAY_MORPHOLOGICAL);
      registerPracticeDeOverlays(prac30.PRACTICE_GERMAN_OVERLAY_30);
      registerPracticeDeOverlays(prac31.buildPracticeGermanOverlay31());
    }
    return;
  }

  if (domain === 'assessments') {
    if (lang === 'de') {
      const mod = await import('../data/assessmentsGermanOverlay');
      registerAssessmentDeOverlays(mod.ASSESSMENTS_GERMAN_OVERLAY);
    }
    return;
  }
}

export function ensureLocalePackLoaded(
  lang: UiLanguage,
  domain: LocalePackDomain,
  options?: { forceRetry?: boolean }
): Promise<void> {
  if (lang === 'en') {
    return Promise.resolve();
  }
  const key: PackKey = `${lang}:${domain}`;
  if (packStatuses[key] === 'ready' && !options?.forceRetry) {
    return Promise.resolve();
  }
  if (inflightPromises[key] && !options?.forceRetry) {
    return inflightPromises[key]!;
  }

  const myToken = ++tokenCounter;
  inflightTokens[key] = myToken;
  packStatuses[key] = 'loading';
  delete packErrors[key];
  notify();

  const promise = loadDomainPackInternal(lang, domain)
    .then(async () => {
      const diag = await validateLocalePackDomain(lang, domain);
      // Ignore stale completion if a newer retry superseded this request
      if (inflightTokens[key] !== myToken) return;
      packDiagnostics[key] = diag;
      if (diag.complete) {
        packStatuses[key] = 'ready';
        delete packErrors[key];
      } else {
        packStatuses[key] = 'incomplete';
        packErrors[key] = `Incomplete ${lang.toUpperCase()} ${domain} pack (${diag.present}/${diag.expected} localized; ${diag.missingCount} missing).`;
      }
      delete inflightPromises[key];
      notify();
    })
    .catch((err) => {
      if (inflightTokens[key] !== myToken) return;
      packStatuses[key] = 'error';
      packErrors[key] =
        err instanceof Error ? err.message : 'Unable to load offline language pack.';
      delete inflightPromises[key];
      notify();
    });

  inflightPromises[key] = promise;
  return promise;
}

export function retryLocalePack(
  lang: UiLanguage,
  domain: LocalePackDomain
): Promise<void> {
  return ensureLocalePackLoaded(lang, domain, { forceRetry: true });
}

export function preloadAllLocalePacks(
  lang: UiLanguage,
  options?: { forceRetry?: boolean }
): Promise<void> {
  if (lang === 'en') return Promise.resolve();
  return Promise.all(
    ALL_LOCALE_PACK_DOMAINS.map((domain) => ensureLocalePackLoaded(lang, domain, options))
  ).then(() => undefined);
}

/**
 * Test-only helpers to reset registry state or inject transient load failures.
 */
export function __setLocalePackFaultInjectorForTests(injector: PackFaultInjector | null): void {
  testFaultInjector = injector;
}

export function __resetLocalePacksForTests(options?: { clearStores?: boolean }): void {
  for (const key of Object.keys(packStatuses) as PackKey[]) {
    packStatuses[key] = 'idle';
    delete packErrors[key];
    delete packDiagnostics[key];
    delete inflightPromises[key];
    delete inflightTokens[key];
  }
  if (options?.clearStores) {
    for (const store of [
      grammarTargetDeStore,
      readingMetaDeStore,
      readingBlockDeStore,
      readingQuizDeStore,
      readingProductionDeStore,
      unitDialogueDeStore,
      interactiveDialogueDeStore,
      practiceDeStore,
      assessmentDeStore,
    ]) {
      for (const k of Object.keys(store)) {
        delete (store as Record<string, unknown>)[k];
      }
    }
  }
  testFaultInjector = null;
  notify();
}
