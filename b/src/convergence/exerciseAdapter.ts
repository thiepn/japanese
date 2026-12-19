/**
 * Bunshō Pre-Convergence Exercise, Evaluation & Daily Recommendation Adapters (§10)
 *
 * Exposes Bunshō's exercise generators, six-outcome domain evaluation engine,
 * Weakness Clinic remediation builder, Guided Daily Workout builder, and
 * host-consumable Daily Recommendation Candidates cleanly without UI shell coupling.
 */

import { GRAMMAR_TARGETS_BY_UNIT } from '../data/grammarTargetMap';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { SENTENCES_BY_UNIT } from '../data/sentences';
import { CURRICULUM_UNITS } from '../data/units';
import type { LevelId, PersistedAppState } from '../types/curriculum';
import {
  buildContrastiveGrammarDrills,
  buildDeterministicConjugationTransformations,
  buildMixedRetrievalSession,
  buildSentenceMeaningMcq,
  computeActivityEligibilityMatrix,
  evaluateJapaneseDictation,
  evaluatePracticeByObjective,
  evaluateScrambleOrder,
  evaluateTypedRecall,
  GRAMMAR_ERROR_CORRECTION_BANK,
  reconstructMixedSessionFromIds,
} from '../utils/activePractice';
import {
  CONJUGATION_ADJECTIVE_BANK,
  CONJUGATION_VERB_BANK,
  conjugateAdjective,
  conjugateVerb,
  generateConjugationDrill,
} from '../utils/conjugation';
import { buildDailyPlan, extractLatestCheckpoint } from '../utils/dailyPlanner';
import { buildGuidedWorkoutPlan, type GuidedWorkoutPlan } from '../utils/dailyWorkout';
import {
  evaluateJapaneseResponse,
  isSafeToSubmitOnEnter,
  normalizeJapaneseConservative,
  recordSelfAssessedOutcome,
} from '../utils/evaluation';
import { parseAnnotatedJapanese, validateFuriganaSegments } from '../utils/furigana';
import {
  analyzeSentenceBreakdown,
  generateParticleCloze,
  generateScrambleTiles,
  getSentenceLanguageBridge,
  inspectTokenOrCharacter,
} from '../utils/linguistics';
import { getDueReviewQueueWithMined, getMinedSrsStats } from '../utils/minedSrs';
import { getDueGrammarIds, getLocalDateString } from '../utils/srs';
import {
  buildWeaknessClinicSummary,
  evaluateClinicAttempt,
  type WeaknessClinicSummary,
} from '../utils/weaknessClinic';
import type { DailyRecommendationCandidate, NavigationRequest } from './contract';

export interface UnfinishedUnitReference {
  unitId: string;
  level: LevelId;
  title: string;
  studiedSentenceCount: number;
  totalSentenceCount: number;
  studiedGrammarTargetCount: number;
  totalGrammarTargetCount: number;
  navigationRequest: NavigationRequest;
}

export interface ReadingRecommendationItem {
  readingId: string;
  level: LevelId;
  title: string;
  completed: boolean;
  estimatedMinutes: number;
  navigationRequest: NavigationRequest;
}

export interface RecommendedPracticeItem {
  id: string;
  mode: 'mixed' | 'clinic' | 'conjugation' | 'cloze' | 'dialogue';
  labelEn: string;
  labelKo: string;
  labelDe: string;
  estimatedMinutes: number;
  navigationRequest: NavigationRequest;
}

export interface BunshoDailyWorkloadSnapshot {
  sourceApp: 'bunsho';
  asOfLocalDate: string;
  dueGrammarTargetIds: string[];
  dueSentenceIds: string[];
  dueMinedSentenceIds: string[];
  unfinishedUnitReferences: UnfinishedUnitReference[];
  recommendedPractice: RecommendedPracticeItem[];
  readingRecommendations: ReadingRecommendationItem[];
  relevantWeaknesses: WeaknessClinicSummary;
  estimatedWorkloadMinutes: {
    sentenceReview: number;
    grammarReview: number;
    weaknessClinic: number;
    reading: number;
    newInput: number;
    total: number;
  };
  /**
   * Respects an optional host budget so Bunshō cooperates with Foundations and Kotoba
   * instead of assuming it owns the learner's entire daily study budget (§15).
   */
  hostBudgetMinutes: number | null;
  budgetAdjustedMinutes: number;
  guidedWorkoutPreview: GuidedWorkoutPlan;
  candidates: DailyRecommendationCandidate[];
}

/**
 * Translates Bunshō's standalone daily planner, Weakness Clinic, and SRS queues
 * into unified host-consumable `DailyRecommendationCandidate` items with typed
 * `NavigationRequest`s.
 */
export function buildDailyRecommendationCandidates(
  state: PersistedAppState,
  todayDate: string = getLocalDateString()
): DailyRecommendationCandidate[] {
  const candidates: DailyRecommendationCandidate[] = [];
  const dueSentences = getDueReviewQueueWithMined(state.records, state.minedSentences, todayDate);
  const dueGrammar = getDueGrammarIds(
    Object.keys(state.grammarRecords || {}),
    state.grammarRecords,
    todayDate
  );
  const minedStats = getMinedSrsStats(state.minedSentences, state.records, todayDate);
  const clinicSummary = buildWeaknessClinicSummary(state);
  const dailyPlan = buildDailyPlan(state, todayDate);

  let priority = 1;

  // 1. Due Sentence Reviews (including active mined sentences)
  if (dueSentences.length > 0) {
    candidates.push({
      id: 'bunsho-rec-sentence-review',
      sourceApp: 'bunsho',
      priority: priority++,
      kind: 'sentence-review',
      titleEn: `Review ${dueSentences.length} due sentences`,
      titleKo: `복습 예정 문장 ${dueSentences.length}개 복습`,
      titleDe: `${dueSentences.length} fällige Sätze wiederholen`,
      summaryEn: 'Clear due SM-2 sentence cards before adding new material.',
      summaryKo: '새 문장을 추가하기 전에 오늘 예정된 SM-2 문장 복습을 완료하세요.',
      summaryDe: 'Schließe fällige SM-2-Satzkarten ab, bevor du neue Inhalte lernst.',
      estimatedMinutes: Math.max(2, Math.min(20, Math.ceil(dueSentences.length * 0.4))),
      itemCount: dueSentences.length,
      navigationRequest: {
        type: 'open-review',
        scope: 'sentences',
        level: state.settings.academyFocus?.sentenceCourse || state.settings.selectedLevel,
      },
      entityRef: {
        domain: 'sentence',
        kind: 'sentence',
        id: dueSentences[0].id,
      },
    });
  }

  // 2. Due Grammar FSRS Reviews
  if (dueGrammar.length > 0) {
    candidates.push({
      id: 'bunsho-rec-grammar-review',
      sourceApp: 'bunsho',
      priority: priority++,
      kind: 'grammar-review',
      titleEn: `Review ${dueGrammar.length} due grammar targets`,
      titleKo: `복습 예정 문법 ${dueGrammar.length}개 점검`,
      titleDe: `${dueGrammar.length} fällige Grammatikziele wiederholen`,
      summaryEn: 'Reinforce scheduled FSRS-4.5 grammar targets.',
      summaryKo: 'FSRS-4.5 일정에 맞춘 문법 목표를 복습하세요.',
      summaryDe: 'Festige fällige FSRS-4.5-Grammatikziele.',
      estimatedMinutes: Math.max(2, Math.min(15, dueGrammar.length * 2)),
      itemCount: dueGrammar.length,
      navigationRequest: {
        type: 'open-review',
        scope: 'grammar',
        level: state.settings.academyFocus?.grammarCourse || state.settings.selectedLevel,
      },
      entityRef: {
        domain: 'grammar',
        kind: 'grammar-target',
        id: dueGrammar[0],
      },
    });
  }

  // 3. Weakness Clinic Remediation
  if (clinicSummary.totalItems > 0) {
    candidates.push({
      id: 'bunsho-rec-weakness-clinic',
      sourceApp: 'bunsho',
      priority: priority++,
      kind: 'weakness-clinic',
      titleEn: `Weakness Clinic (${clinicSummary.totalItems} items)`,
      titleKo: `약점 클리닉 (${clinicSummary.totalItems}개 항목)`,
      titleDe: `Schwächen-Klinik (${clinicSummary.totalItems} Einträge)`,
      summaryEn: 'Targeted active remediation for unresolved mistakes and SRS leeches.',
      summaryKo: '미해결 오답과 반복 취약 문장을 집중 교정하세요.',
      summaryDe: 'Gezielte Nachbearbeitung ungelöster Fehler und schwerer Wiederholungskarten.',
      estimatedMinutes: Math.max(3, Math.min(12, clinicSummary.totalItems)),
      itemCount: clinicSummary.totalItems,
      navigationRequest: {
        type: 'open-practice',
        mode: 'clinic',
        level: state.settings.selectedLevel,
      },
    });
  }

  // 4. Mined Sentences Ready for SRS Activation/Review
  if (minedStats.dueCount > 0 || minedStats.newActiveCount > 0) {
    const count = minedStats.dueCount > 0 ? minedStats.dueCount : minedStats.newActiveCount;
    candidates.push({
      id: 'bunsho-rec-mined-srs',
      sourceApp: 'bunsho',
      priority: priority++,
      kind: 'mined-review',
      titleEn:
        minedStats.dueCount > 0
          ? `Review ${minedStats.dueCount} mined sentences`
          : `Study ${minedStats.newActiveCount} newly mined sentences`,
      titleKo:
        minedStats.dueCount > 0
          ? `채집 문장 ${minedStats.dueCount}개 복습`
          : `새 채집 문장 ${minedStats.newActiveCount}개 학습`,
      titleDe:
        minedStats.dueCount > 0
          ? `${minedStats.dueCount} gesammelte Sätze wiederholen`
          : `${minedStats.newActiveCount} neu gesammelte Sätze lernen`,
      summaryEn: 'Convert sentences mined from readings into long-term recall.',
      summaryKo: '독해에서 채집한 문장을 장기 기억으로 정착시키세요.',
      summaryDe: 'Verwandle aus Lesetexten gesammelte Sätze in aktiven Langzeitwortschatz.',
      estimatedMinutes: Math.max(2, Math.min(10, count)),
      itemCount: count,
      navigationRequest: {
        type: 'open-review',
        scope: 'mined',
      },
    });
  }

  // 5. Guided Daily Workout (One-Click Balanced Session)
  candidates.push({
    id: 'bunsho-rec-guided-workout',
    sourceApp: 'bunsho',
    priority: priority++,
    kind: 'guided-workout',
    titleEn: 'Guided Daily Workout (10 min)',
    titleKo: '오늘의 가이드 워크아웃 (10분)',
    titleDe: 'Geführtes Tages-Workout (10 Min.)',
    summaryEn: 'Structured mix of due reviews, weakness clinic drills, and fresh input.',
    summaryKo: '복습·약점 교정·새 문장 학습을 균형 있게 묶은 원클릭 루틴입니다.',
    summaryDe: 'Strukturierte Mischung aus Wiederholungen, Schwächen-Übungen und neuem Input.',
    estimatedMinutes: 10,
    navigationRequest: {
      type: 'open-review',
      scope: 'workout',
      durationMinutes: 10,
    },
  });

  // 6. Translate primary daily plan continue action into host navigation request
  const primaryStep = dailyPlan.primaryContinueAction;
  if (primaryStep) {
    const isReading = primaryStep.kind === 'reading_step';
    const isPractice =
      primaryStep.kind === 'active_retrieval' || primaryStep.kind === 'weakness_remediation';
    const unitId =
      primaryStep.action.type === 'open_screen'
        ? primaryStep.action.unitId
        : primaryStep.action.type === 'launch_study'
        ? primaryStep.action.config.unitId
        : undefined;
    const practiceMode =
      primaryStep.action.type === 'open_screen'
        ? primaryStep.action.practiceSubView || 'mixed'
        : 'mixed';

    candidates.push({
      id: `bunsho-rec-plan-${primaryStep.id}`,
      sourceApp: 'bunsho',
      priority: priority++,
      kind: isReading ? 'reading' : isPractice ? 'practice' : 'new-lesson',
      titleEn: primaryStep.titleEn,
      titleKo: primaryStep.titleKo,
      titleDe: primaryStep.titleDe,
      summaryEn: primaryStep.subtitleEn,
      summaryKo: primaryStep.subtitleKo,
      summaryDe: primaryStep.subtitleDe,
      estimatedMinutes: 8,
      navigationRequest: isReading
        ? {
            type: 'open-lesson',
            section: 'reading',
            level: state.settings.academyFocus?.readingCourse || state.settings.selectedLevel,
          }
        : isPractice
        ? {
            type: 'open-practice',
            mode: practiceMode,
            level: state.settings.selectedLevel,
            unitId,
          }
        : {
            type: 'open-lesson',
            section: unitId ? 'unit' : 'courses',
            unitId: unitId || dailyPlan.recommendedUnitId,
            level: state.settings.selectedLevel,
          },
    });
  }

  return candidates;
}

/**
 * Shared Daily Planning & Workload Export (§15).
 * Exposes Bunshō's due grammar targets, due sentences, unfinished units, recommended
 * practice, reading recommendations (excluding protected assessments), weaknesses,
 * and estimated workload while respecting an optional host-provided time budget.
 */
export function buildSharedDailyWorkload(
  state: PersistedAppState,
  options?: {
    todayDate?: string;
    hostBudgetMinutes?: number;
    maxUnfinishedUnits?: number;
    maxReadingRecommendations?: number;
  }
): BunshoDailyWorkloadSnapshot {
  const todayDate = options?.todayDate || getLocalDateString();
  const activeLevel: LevelId =
    state.settings.academyFocus?.sentenceCourse || state.settings.selectedLevel || 'A1.1';
  const readingLevel: LevelId =
    state.settings.academyFocus?.readingCourse || state.settings.selectedLevel || 'A1.1';

  const dueQueue = getDueReviewQueueWithMined(state.records, state.minedSentences, todayDate);
  const minedIdSet = new Set((state.minedSentences || []).map((m) => m.id));
  const dueSentenceIds = dueQueue.filter((s) => !minedIdSet.has(s.id)).map((s) => s.id);
  const dueMinedSentenceIds = dueQueue.filter((s) => minedIdSet.has(s.id)).map((s) => s.id);

  const dueGrammarTargetIds = getDueGrammarIds(
    Object.keys(state.grammarRecords || {}),
    state.grammarRecords,
    todayDate
  );

  // Unfinished curriculum units (prioritizing active level, then remaining levels)
  const sortedUnits = [
    ...CURRICULUM_UNITS.filter((u) => u.level === activeLevel),
    ...CURRICULUM_UNITS.filter((u) => u.level !== activeLevel),
  ];
  const unfinishedUnitReferences: UnfinishedUnitReference[] = [];
  const maxUnits = options?.maxUnfinishedUnits ?? 5;
  for (const u of sortedUnits) {
    const unitSentences = SENTENCES_BY_UNIT[u.id] || [];
    const studiedSentences = unitSentences.filter((s) => Boolean(state.records[s.id])).length;
    const unitTargets = GRAMMAR_TARGETS_BY_UNIT[u.id] || [];
    const studiedTargets = unitTargets.filter((t) => Boolean(state.grammarRecords?.[t.id])).length;
    const incomplete =
      studiedSentences < unitSentences.length ||
      (unitTargets.length > 0 && studiedTargets < unitTargets.length);
    if (incomplete) {
      unfinishedUnitReferences.push({
        unitId: u.id,
        level: u.level,
        title: u.title,
        studiedSentenceCount: studiedSentences,
        totalSentenceCount: unitSentences.length,
        studiedGrammarTargetCount: studiedTargets,
        totalGrammarTargetCount: unitTargets.length,
        navigationRequest: {
          type: 'open-lesson',
          unitId: u.id,
          level: u.level,
          section: 'unit',
        },
      });
      if (unfinishedUnitReferences.length >= maxUnits) break;
    }
  }

  // Graded reading recommendations (ordinary readings only; never protected assessments)
  const maxReadings = options?.maxReadingRecommendations ?? 3;
  const readingPool = [
    ...READING_ACADEMY_PASSAGES.filter((r) => r.level === readingLevel),
    ...READING_ACADEMY_PASSAGES.filter((r) => r.level !== readingLevel),
  ];
  const readingRecommendations: ReadingRecommendationItem[] = [];
  for (const passage of readingPool) {
    const done = Boolean(state.readingAssessments?.[passage.id]);
    if (!done) {
      readingRecommendations.push({
        readingId: passage.id,
        level: passage.level,
        title: passage.title,
        completed: false,
        estimatedMinutes: Math.max(3, Math.min(10, Math.ceil(passage.blocks.length * 1.5))),
        navigationRequest: {
          type: 'open-entity',
          entity: { domain: 'reading', kind: 'reading', id: passage.id },
          context: { level: passage.level, unitId: passage.unitId },
        },
      });
      if (readingRecommendations.length >= maxReadings) break;
    }
  }

  const relevantWeaknesses = buildWeaknessClinicSummary(state, todayDate, state.settings.uiLanguage);

  const recommendedPractice: RecommendedPracticeItem[] = [];
  if (relevantWeaknesses.totalItems > 0) {
    recommendedPractice.push({
      id: 'practice-clinic',
      mode: 'clinic',
      labelEn: `Weakness Clinic (${relevantWeaknesses.totalItems} active items)`,
      labelKo: `약점 클리닉 (${relevantWeaknesses.totalItems}개 항목)`,
      labelDe: `Schwächen-Klinik (${relevantWeaknesses.totalItems} Einträge)`,
      estimatedMinutes: Math.max(3, Math.min(10, relevantWeaknesses.totalItems)),
      navigationRequest: { type: 'open-practice', mode: 'clinic', level: activeLevel },
    });
  }
  recommendedPractice.push(
    {
      id: 'practice-mixed',
      mode: 'mixed',
      labelEn: 'Mixed Grammar & Sentence Retrieval',
      labelKo: '혼합 문법·문장 인출 연습',
      labelDe: 'Gemischtes Grammatik- & Satzabruftraining',
      estimatedMinutes: 6,
      navigationRequest: {
        type: 'open-practice',
        mode: 'mixed',
        level: activeLevel,
        unitId: unfinishedUnitReferences[0]?.unitId,
      },
    },
    {
      id: 'practice-conjugation',
      mode: 'conjugation',
      labelEn: 'Verb & Adjective Conjugation Dojo',
      labelKo: '동사·형용사 활용 도장',
      labelDe: 'Verb- & Adjektiv-Konjugations-Dōjō',
      estimatedMinutes: 5,
      navigationRequest: { type: 'open-practice', mode: 'conjugation', level: activeLevel },
    }
  );

  const sentenceReviewMins =
    dueQueue.length > 0 ? Math.max(2, Math.min(20, Math.ceil(dueQueue.length * 0.4))) : 0;
  const grammarReviewMins =
    dueGrammarTargetIds.length > 0
      ? Math.max(2, Math.min(15, dueGrammarTargetIds.length * 2))
      : 0;
  const weaknessClinicMins =
    relevantWeaknesses.totalItems > 0
      ? Math.max(3, Math.min(10, relevantWeaknesses.totalItems))
      : 0;
  const readingMins = readingRecommendations[0]?.estimatedMinutes ?? 0;
  const newInputMins = unfinishedUnitReferences.length > 0 ? 5 : 0;
  const rawTotal =
    sentenceReviewMins + grammarReviewMins + weaknessClinicMins + readingMins + newInputMins;

  const hostBudgetMinutes =
    typeof options?.hostBudgetMinutes === 'number' && options.hostBudgetMinutes > 0
      ? options.hostBudgetMinutes
      : null;
  const budgetAdjustedMinutes =
    hostBudgetMinutes !== null ? Math.min(rawTotal, hostBudgetMinutes) : rawTotal;

  const workoutDuration: 5 | 10 | 20 =
    hostBudgetMinutes !== null && hostBudgetMinutes <= 6
      ? 5
      : hostBudgetMinutes !== null && hostBudgetMinutes <= 14
      ? 10
      : 10;

  return {
    sourceApp: 'bunsho',
    asOfLocalDate: todayDate,
    dueGrammarTargetIds,
    dueSentenceIds,
    dueMinedSentenceIds,
    unfinishedUnitReferences,
    recommendedPractice,
    readingRecommendations,
    relevantWeaknesses,
    estimatedWorkloadMinutes: {
      sentenceReview: sentenceReviewMins,
      grammarReview: grammarReviewMins,
      weaknessClinic: weaknessClinicMins,
      reading: readingMins,
      newInput: newInputMins,
      total: rawTotal,
    },
    hostBudgetMinutes,
    budgetAdjustedMinutes,
    guidedWorkoutPreview: buildGuidedWorkoutPlan(state, workoutDuration, todayDate),
    candidates: buildDailyRecommendationCandidates(state, todayDate),
  };
}

export function createBunshoExerciseService() {
  return {
    buildMixedRetrievalSession,
    reconstructMixedSessionFromIds,
    buildSentenceMeaningMcq,
    buildContrastiveGrammarDrills,
    buildDeterministicConjugationTransformations,
    getGrammarErrorCorrectionBank: () => GRAMMAR_ERROR_CORRECTION_BANK,
    computeActivityEligibilityMatrix,
    buildWeaknessClinicSummary,
    buildGuidedWorkoutPlan,
    buildDailyPlan,
    extractLatestCheckpoint,
    buildDailyRecommendationCandidates,
    buildSharedDailyWorkload,
  };
}

export function createBunshoEvaluationService() {
  return {
    normalizeJapaneseConservative,
    evaluateJapaneseResponse,
    recordSelfAssessedOutcome,
    isSafeToSubmitOnEnter,
    evaluatePracticeByObjective,
    evaluateTypedRecall,
    evaluateJapaneseDictation,
    evaluateScrambleOrder,
    evaluateClinicAttempt,
  };
}

/**
 * Exposes Bunshō's specialized Japanese conjugation, sentence breakdown, particle cloze,
 * scramble, token inspection, and furigana parsing/validation engines (§6).
 */
export function createBunshoLinguisticsService() {
  return {
    conjugateVerb,
    conjugateAdjective,
    generateConjugationDrill,
    getConjugationVerbBank: () => CONJUGATION_VERB_BANK,
    getConjugationAdjectiveBank: () => CONJUGATION_ADJECTIVE_BANK,
    analyzeSentenceBreakdown,
    generateParticleCloze,
    generateScrambleTiles,
    inspectTokenOrCharacter,
    getSentenceLanguageBridge,
    parseAnnotatedJapanese,
    validateFuriganaSegments,
  };
}
