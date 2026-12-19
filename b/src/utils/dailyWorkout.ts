import { GRAMMAR_ACADEMY_LESSONS, GrammarAcademyLesson } from '../data/grammarCatalog';
import { ALL_SENTENCES, SENTENCES_BY_UNIT } from '../data/sentences';
import { CONTEXTUAL_GRAMMAR_CLOZE_BANK, ContextualGrammarClozeItem } from '../data/supplementaryPractice';
import { CURRICULUM_UNITS } from '../data/units';
import { PersistedAppState, SentenceItem, UiLanguage } from '../types/curriculum';
import { getDueReviewQueueWithMined } from './minedSrs';
import { getDueGrammarIds, getLocalDateString, getNewSentenceQueue } from './srs';
import { ClinicDrillItem, buildWeaknessClinicSummary } from './weaknessClinic';

export type WorkoutDurationMinutes = 5 | 10 | 20;

export type WorkoutStageKind = 'due_reviews' | 'weakness_drill' | 'new_input' | 'cooldown';

export type WorkoutStepItem =
  | {
      kind: 'sentence_review';
      id: string;
      sentence: SentenceItem;
      isMined: boolean;
    }
  | {
      kind: 'grammar_review';
      id: string;
      grammar: GrammarAcademyLesson;
    }
  | {
      kind: 'clinic_drill';
      id: string;
      clinicItem: ClinicDrillItem;
    }
  | {
      kind: 'grammar_cloze';
      id: string;
      cloze: ContextualGrammarClozeItem;
    }
  | {
      kind: 'new_sentence';
      id: string;
      sentence: SentenceItem;
    }
  | {
      kind: 'cooldown_check';
      id: string;
      sentence: SentenceItem;
      checkMode: 'listening' | 'typed_recall';
    };

export interface WorkoutStage {
  kind: WorkoutStageKind;
  titleEn: string;
  titleKo: string;
  titleDe: string;
  subtitleEn: string;
  subtitleKo: string;
  subtitleDe: string;
  items: WorkoutStepItem[];
}

export interface GuidedWorkoutPlan {
  durationMinutes: WorkoutDurationMinutes;
  stages: WorkoutStage[];
  totalItems: number;
  summaryCounts: {
    reviews: number;
    clinic: number;
    newInput: number;
    cooldown: number;
  };
  recommendedUnitId: string;
}

interface DurationBudget {
  reviews: number;
  clinic: number;
  newInput: number;
  cooldown: number;
}

const DURATION_BUDGETS: Record<WorkoutDurationMinutes, DurationBudget> = {
  5: { reviews: 4, clinic: 2, newInput: 2, cooldown: 2 },
  10: { reviews: 7, clinic: 3, newInput: 4, cooldown: 3 },
  20: { reviews: 12, clinic: 5, newInput: 7, cooldown: 4 },
};

/**
 * Builds an adaptive, uninterrupted 4-stage Guided Daily Workout scaled to 5 / 10 / 20 minutes.
 * Automatically reallocates unused review budget into clinic drills or new unit input
 * so learners always receive a rich, balanced session with zero empty stages.
 */
export function buildGuidedWorkoutPlan(
  appState: PersistedAppState,
  durationMinutes: WorkoutDurationMinutes = 10,
  todayStr: string = getLocalDateString(),
  lang: UiLanguage = 'en'
): GuidedWorkoutPlan {
  const baseBudget = DURATION_BUDGETS[durationMinutes] || DURATION_BUDGETS[10];
  const focus = appState.settings.academyFocus || {
    sentenceCourse: appState.settings.selectedLevel,
    grammarCourse: appState.settings.selectedLevel,
    readingCourse: appState.settings.selectedLevel,
  };

  // Determine learner's active/recommended curriculum unit
  const unitsInCourse = CURRICULUM_UNITS.filter((u) => u.level === focus.sentenceCourse);
  const recommendedUnit =
    unitsInCourse.find((u) =>
      (SENTENCES_BY_UNIT[u.id] || []).some((s) => !appState.records[s.id])
    ) ||
    unitsInCourse[0] ||
    CURRICULUM_UNITS[0];

  // Stage 1: Warm-Up Due Reviews (canonical SM-2 + active mined SM-2 + due FSRS grammar)
  const dueSentences = getDueReviewQueueWithMined(
    appState.records,
    appState.minedSentences,
    todayStr,
    baseBudget.reviews
  );
  const grammarById = new Map(GRAMMAR_ACADEMY_LESSONS.map((g) => [g.id, g]));
  const dueGrammarIds = getDueGrammarIds(
    GRAMMAR_ACADEMY_LESSONS.map((g) => g.id),
    appState.grammarRecords || {},
    todayStr
  );

  const reviewItems: WorkoutStepItem[] = [];
  const grammarReviewCap = Math.min(dueGrammarIds.length, Math.max(1, Math.floor(baseBudget.reviews / 3)));
  const sentenceReviewCap = Math.max(0, baseBudget.reviews - grammarReviewCap);

  const pickedReviewSentences = dueSentences.slice(
    0,
    dueGrammarIds.length > 0 ? sentenceReviewCap : baseBudget.reviews
  );
  for (const s of pickedReviewSentences) {
    reviewItems.push({
      kind: 'sentence_review',
      id: `wk-rev-s-${s.id}`,
      sentence: s,
      isMined: s.unitId === 'mined',
    });
  }
  for (const gId of dueGrammarIds.slice(0, baseBudget.reviews - reviewItems.length)) {
    const grammar = grammarById.get(gId);
    if (grammar) {
      reviewItems.push({
        kind: 'grammar_review',
        id: `wk-rev-g-${grammar.id}`,
        grammar,
      });
    }
  }

  // Reallocate unused review budget into new input & clinic drills
  const unusedReviewSlots = Math.max(0, baseBudget.reviews - reviewItems.length);
  const clinicTarget = baseBudget.clinic + Math.floor(unusedReviewSlots * 0.35);
  const newInputTarget = baseBudget.newInput + Math.ceil(unusedReviewSlots * 0.65);

  // Stage 2: Targeted Weakness Clinic OR Focus-Level Grammar Cloze fallback
  const clinicSummary = buildWeaknessClinicSummary(appState, todayStr, lang);
  const clinicItems: WorkoutStepItem[] = [];

  for (const item of clinicSummary.items.slice(0, clinicTarget)) {
    clinicItems.push({
      kind: 'clinic_drill',
      id: `wk-cl-${item.id}`,
      clinicItem: item,
    });
  }

  if (clinicItems.length < clinicTarget) {
    const remaining = clinicTarget - clinicItems.length;
    const levelClozes = CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter(
      (c) => c.level === focus.grammarCourse
    );
    const clozePool = levelClozes.length >= remaining ? levelClozes : CONTEXTUAL_GRAMMAR_CLOZE_BANK;
    // Rotate deterministically by calendar day so learners see fresh items each day
    const dayOffset = (Number(todayStr.slice(-2)) || 1) * 3;
    for (let i = 0; i < Math.min(remaining, clozePool.length); i++) {
      const cloze = clozePool[(dayOffset + i) % clozePool.length];
      clinicItems.push({
        kind: 'grammar_cloze',
        id: `wk-gc-${cloze.id}`,
        cloze,
      });
    }
  }

  // Stage 3: Core New Unit Sentences
  const newSentencesFromUnit = getNewSentenceQueue(
    ALL_SENTENCES,
    appState.records,
    newInputTarget,
    focus.sentenceCourse,
    recommendedUnit.id,
    Boolean(appState.settings.anchorSentencesOnlyForSrs)
  );

  let newSentences = [...newSentencesFromUnit];
  if (newSentences.length < newInputTarget) {
    const existingIds = new Set(newSentences.map((s) => s.id));
    const extra = getNewSentenceQueue(
      ALL_SENTENCES,
      appState.records,
      newInputTarget + 4,
      focus.sentenceCourse,
      undefined,
      Boolean(appState.settings.anchorSentencesOnlyForSrs)
    ).filter((s) => !existingIds.has(s.id));
    newSentences = [...newSentences, ...extra].slice(0, newInputTarget);
  }

  const newInputItems: WorkoutStepItem[] = newSentences.map((sentence) => ({
    kind: 'new_sentence',
    id: `wk-new-${sentence.id}`,
    sentence,
  }));

  // Stage 4: Active Retrieval Cool-Down (listening + typed recall on items from this workout)
  const cooldownCandidates: SentenceItem[] = [];
  const seenCooldownIds = new Set<string>();
  for (const s of [...newSentences, ...pickedReviewSentences]) {
    if (!seenCooldownIds.has(s.id)) {
      seenCooldownIds.add(s.id);
      cooldownCandidates.push(s);
    }
  }
  if (cooldownCandidates.length < baseBudget.cooldown) {
    const fallbackPool = SENTENCES_BY_UNIT[recommendedUnit.id] || ALL_SENTENCES;
    for (const s of fallbackPool) {
      if (cooldownCandidates.length >= baseBudget.cooldown) break;
      if (!seenCooldownIds.has(s.id)) {
        seenCooldownIds.add(s.id);
        cooldownCandidates.push(s);
      }
    }
  }

  const cooldownItems: WorkoutStepItem[] = cooldownCandidates
    .slice(0, baseBudget.cooldown)
    .map((sentence, idx) => ({
      kind: 'cooldown_check',
      id: `wk-cd-${sentence.id}`,
      sentence,
      checkMode: idx % 2 === 0 ? 'listening' : 'typed_recall',
    }));

  const stages: WorkoutStage[] = [];
  if (reviewItems.length > 0) {
    stages.push({
      kind: 'due_reviews',
      titleEn: 'Warm-Up Reviews',
      titleKo: '워밍업 복습',
      titleDe: 'Aufwärm-Wiederholung',
      subtitleEn: 'Clear your most urgent due sentences and grammar cards first.',
      subtitleKo: '가장 시급한 복습 대기 문장과 문법 카드를 먼저 정리합니다.',
      subtitleDe: 'Schließe zuerst deine fälligen Sätze und Grammatikkarten ab.',
      items: reviewItems,
    });
  }
  if (clinicItems.length > 0) {
    const hasMistakes = clinicItems.some((i) => i.kind === 'clinic_drill');
    stages.push({
      kind: 'weakness_drill',
      titleEn: hasMistakes ? 'Weakness Clinic' : 'Targeted Grammar Drill',
      titleKo: hasMistakes ? '취약점 집중 교정' : '맞춤 문법 훈련',
      titleDe: hasMistakes ? 'Schwächen-Klinik' : 'Gezielte Grammatikübung',
      subtitleEn: hasMistakes
        ? 'Actively fix open mistakes and reinforce fragile leech sentences.'
        : 'Apply contextual Japanese grammar patterns for your active level.',
      subtitleKo: hasMistakes
        ? '미해결 오답과 반복 취약 문장을 직접 입력하며 교정합니다.'
        : '현재 학습 단계에 맞춘 문맥 문법 빈칸 문제를 풉니다.',
      subtitleDe: hasMistakes
        ? 'Behebe offene Fehler aktiv und festige schwierige Problemkarten.'
        : 'Wende kontextuelle japanische Grammatikmuster deines Niveaus an.',
      items: clinicItems,
    });
  }
  if (newInputItems.length > 0) {
    stages.push({
      kind: 'new_input',
      titleEn: 'New Unit Input',
      titleKo: '새 단원 문장 학습',
      titleDe: 'Neue Lektionssätze',
      subtitleEn: `Introduce fresh sentences from ${recommendedUnit.level} Unit ${recommendedUnit.unitNumber}.`,
      subtitleKo: `${recommendedUnit.level} 단원 ${recommendedUnit.unitNumber}의 새로운 문장을 익힙니다.`,
      subtitleDe: `Lerne neue Sätze aus ${recommendedUnit.level} Einheit ${recommendedUnit.unitNumber}.`,
      items: newInputItems,
    });
  }
  if (cooldownItems.length > 0) {
    stages.push({
      kind: 'cooldown',
      titleEn: 'Active Cool-Down',
      titleKo: '청취·회상 마무리',
      titleDe: 'Aktiver Abschluss-Check',
      subtitleEn: 'Cement today’s sentences with rapid audio and typed retrieval.',
      subtitleKo: '방금 익힌 문장을 듣기와 직접 입력으로 확실히 각인합니다.',
      subtitleDe: 'Festige die heutigen Sätze mit kurzen Hör- und Schreibabrufen.',
      items: cooldownItems,
    });
  }

  return {
    durationMinutes,
    stages,
    totalItems:
      reviewItems.length + clinicItems.length + newInputItems.length + cooldownItems.length,
    summaryCounts: {
      reviews: reviewItems.length,
      clinic: clinicItems.length,
      newInput: newInputItems.length,
      cooldown: cooldownItems.length,
    },
    recommendedUnitId: recommendedUnit.id,
  };
}
