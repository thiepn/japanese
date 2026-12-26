import {currentProgress} from '../engine/lessonRevision';
import type { CEFRLevel, CurriculumData, KanjiEntry, LexicalEntry } from '../types/content';
import type {
  ConfusionRecord,
  LearnerPreferences,
  LearningProfile,
  LessonProgressRecord,
  MemoryTarget,
  TargetAbility,
} from '../types/learner';
import { isTargetDue, isTargetOverdue, toLocalDateString } from './fsrsEngine';
import { isTargetBuriedToday } from './qolHelpers';

export interface DailyForecastDay {
  localDate: string;
  label: string;
  dueVocab: number;
  dueKanji: number;
  totalDue: number;
}

export interface AdaptiveDailyPlan {
  dueVocabTargets: MemoryTarget[];
  dueKanjiTargets: MemoryTarget[];
  unifiedDueTargets: MemoryTarget[];
  totalDueBeforeCap: number;
  overdueCount: number;
  recommendedNewVocabCount: number;
  recommendedNewKanjiCount: number;
  backlogReducedNewIntake: boolean;
  remediationEntityIds: string[];
  recommendedNextLessonId: string | null;
  recommendedNextLessonLabelEn: string;
  recommendedNextLessonLabelKo: string;
  estimatedMinutes: number;
  activeAbilitiesForProfile: TargetAbility[];
  forecast7Days: DailyForecastDay[];
  rationaleEn: string;
  rationaleKo: string;
}

/**
 * Maps each learning profile to distinct default memory abilities activated for newly studied items.
 * Handwriting is NEVER activated unless explicitly enabled in preferences.
 */
export function getProfileAbilities(profile: LearningProfile, handwritingEnabled: boolean): TargetAbility[] {
  let base: TargetAbility[];
  switch (profile) {
    case 'conversation':
      base = ['vocab-meaning', 'vocab-production', 'vocab-listening'];
      break;
    case 'reading':
      base = ['vocab-meaning', 'vocab-reading', 'kanji-meaning', 'kanji-recognition'];
      break;
    case 'production':
      base = ['vocab-production', 'vocab-meaning', 'vocab-reading', 'kanji-recall'];
      break;
    case 'hanja-focus':
      base = ['vocab-meaning', 'vocab-reading', 'kanji-meaning', 'kanji-recognition'];
      break;
    case 'kanji-intensive':
      base = ['kanji-meaning', 'kanji-recognition', 'kanji-recall', 'vocab-reading', 'vocab-meaning'];
      break;
    case 'jlpt':
      base = ['vocab-meaning', 'vocab-reading', 'vocab-production', 'kanji-meaning', 'kanji-recognition'];
      break;
    case 'balanced':
    case 'custom':
    default:
      base = ['vocab-meaning', 'vocab-production', 'vocab-reading', 'kanji-meaning'];
      break;
  }
  if (handwritingEnabled && !base.includes('kanji-handwriting')) {
    base = [...base, 'kanji-handwriting'];
  }
  return base;
}

/**
 * Deterministic Adaptive Daily Planner & Workload Forecaster (V2).
 * Key V2 fix: Enforces maxReviewsPerDay as a UNIFIED daily budget across Vocabulary + Kanji combined
 * (dueVocabTargets.length + dueKanjiTargets.length <= preferences.maxReviewsPerDay), while exposing
 * totalDueBeforeCap honestly so overdue counts are never hidden.
 */
export function buildAdaptiveDailyPlan(params: {
  preferences: LearnerPreferences;
  targets: MemoryTarget[];
  confusions: ConfusionRecord[];
  lessonProgress: LessonProgressRecord[];
  curriculum: CurriculumData | null;
  audioAvailable: boolean;
  now?: Date;
}): AdaptiveDailyPlan {
  const { preferences, targets, confusions, lessonProgress, curriculum, audioAvailable } = params;
  const now = params.now || new Date();

  const activeTargets = targets.filter((t) => {
    if (t.suspended || t.archivedReason) return false;
    if (isTargetBuriedToday(t, now)) return false;
    if (t.ability === 'kanji-handwriting' && !preferences.handwritingEnabled) return false;
    if (t.ability === 'vocab-listening' && !audioAvailable) return false;
    return true;
  });

  const dueAll = activeTargets
    .filter((t) => isTargetDue(t, now))
    .sort((a, b) => new Date(a.card.due).getTime() - new Date(b.card.due).getTime());

  // Sibling spacing: avoid stacking multiple abilities of the exact same entity back-to-back
  const spaceSiblings = (list: MemoryTarget[]): MemoryTarget[] => {
    const primary: MemoryTarget[] = [];
    const deferred: MemoryTarget[] = [];
    const seen = new Set<string>();
    for (const t of list) {
      if (!seen.has(t.entityId)) {
        primary.push(t);
        seen.add(t.entityId);
      } else {
        deferred.push(t);
      }
    }
    return [...primary, ...deferred];
  };

  // Unified daily review budget across Vocabulary + Kanji combined (Defect #28!)
  const dailyCap = Math.max(1, preferences.maxReviewsPerDay);
  const spacedUnifiedAll = spaceSiblings(dueAll);
  const unifiedDueTargets = spacedUnifiedAll.slice(0, dailyCap);
  const dueVocabTargets = unifiedDueTargets.filter((t) => t.entityType === 'lexeme');
  const dueKanjiTargets = unifiedDueTargets.filter((t) => t.entityType === 'kanji');

  const totalDueBeforeCap = dueAll.length;
  const overdueCount = dueAll.filter((t) => isTargetOverdue(t, now)).length;
  const totalDue = unifiedDueTargets.length;

  // Compute manageable time budget (~20 seconds per review, ~45 seconds per new item)
  const budgetSeconds = Math.max(5, preferences.dailyStudyMinutes) * 60;
  const reviewSeconds = totalDue * 20;
  const remainingSeconds = Math.max(0, budgetSeconds - reviewSeconds);

  let backlogReducedNewIntake = false;
  let suggestedNewVocab = preferences.maxNewVocabPerDay;
  let suggestedNewKanji = preferences.maxNewKanjiPerDay;

  if (preferences.learningProfile === 'kanji-intensive') {
    suggestedNewKanji = Math.max(suggestedNewKanji, Math.min(10, preferences.maxNewKanjiPerDay + 3));
  }

  if (overdueCount >= 15 || totalDueBeforeCap >= dailyCap * 0.85) {
    backlogReducedNewIntake = true;
    suggestedNewVocab = Math.min(suggestedNewVocab, 3);
    suggestedNewKanji = Math.min(suggestedNewKanji, 1);
  } else if (remainingSeconds < 180) {
    backlogReducedNewIntake = totalDue > 0;
    suggestedNewVocab = Math.min(suggestedNewVocab, 5);
    suggestedNewKanji = Math.min(suggestedNewKanji, 2);
  } else {
    const maxNewByTime = Math.max(2, Math.floor(remainingSeconds / 45));
    suggestedNewVocab = Math.min(suggestedNewVocab, maxNewByTime);
  }

  // Active unresolved confusions for targeted remediation
  const remediationEntityIds = confusions
    .filter((c) => c.occurrences > c.resolvedCount)
    .sort((a, b) => b.occurrences - a.occurrences)
    .slice(0, 6)
    .map((c) => c.targetEntityId);

  // Determine recommended next lesson in the learner's selected CEFR level
  let recommendedNextLessonId: string | null = null;
  let recommendedNextLessonLabelEn = `${preferences.selectedLevel} Unit 1 · Lesson 1`;
  let recommendedNextLessonLabelKo = `${preferences.selectedLevel} 단원 1 · 레슨 1`;

  if (curriculum) {
    const progressMap = new Map(lessonProgress.map((lp) => [lp.lessonId, lp]));
    const lvlData =
      curriculum.levels.find((l) => l.level === preferences.selectedLevel) || curriculum.levels[0];
    if (lvlData) {
      let found: { id: string; en: string; ko: string } | null = null;
      for (const u of lvlData.units) {
        for (const l of u.lessons) {
          const lp = currentProgress(l, progressMap.get(l.id));
          if (lp && lp.status === 'in-progress') {
            found = { id: l.id, en: `${lvlData.level} · ${l.titleEn}`, ko: `${lvlData.level} · ${l.titleKo}` };
            break;
          }
        }
        if (found) break;
      }
      if (!found) {
        for (const u of lvlData.units) {
          for (const l of u.lessons) {
            const lp = currentProgress(l, progressMap.get(l.id));
            if (!lp || lp.status !== 'completed') {
              found = { id: l.id, en: `${lvlData.level} · ${l.titleEn}`, ko: `${lvlData.level} · ${l.titleKo}` };
              break;
            }
          }
          if (found) break;
        }
      }
      if (found) {
        recommendedNextLessonId = found.id;
        recommendedNextLessonLabelEn = found.en;
        recommendedNextLessonLabelKo = found.ko;
      }
    }
  }

  // Exact 7-day FSRS scheduled review forecast
  const forecast7Days: DailyForecastDay[] = [];
  for (let offset = 0; offset < 7; offset++) {
    const dayDate = new Date(now);
    dayDate.setHours(0, 0, 0, 0);
    dayDate.setDate(dayDate.getDate() + offset);
    const localDate = toLocalDateString(dayDate);
    const nextDay = new Date(dayDate);
    nextDay.setDate(nextDay.getDate() + 1);

    let dueV = 0;
    let dueK = 0;
    for (const t of activeTargets) {
      const dueMs = new Date(t.card.due).getTime();
      const inBucket =
        offset === 0
          ? dueMs < nextDay.getTime()
          : dueMs >= dayDate.getTime() && dueMs < nextDay.getTime();
      if (inBucket) {
        if (t.entityType === 'lexeme') dueV++;
        else dueK++;
      }
    }
    forecast7Days.push({
      localDate,
      label: offset === 0 ? 'Today' : dayDate.toLocaleDateString('en-US', { weekday: 'short' }),
      dueVocab: dueV,
      dueKanji: dueK,
      totalDue: dueV + dueK,
    });
  }

  const estimatedMinutes = Math.max(
    1,
    Math.round((totalDue * 20 + (suggestedNewVocab + suggestedNewKanji) * 40) / 60)
  );

  const capNoteEn =
    totalDueBeforeCap > totalDue
      ? ` (capped at ${dailyCap}/day from ${totalDueBeforeCap} total due)`
      : '';
  const capNoteKo =
    totalDueBeforeCap > totalDue
      ? ` (전체 ${totalDueBeforeCap}건 중 일일 통합 상한 ${dailyCap}건 적용)`
      : '';

  const rationaleEn =
    totalDue === 0
      ? `No reviews due right now. Continue ${recommendedNextLessonLabelEn} or explore Kanji Academy.`
      : backlogReducedNewIntake
        ? `${totalDue} reviews queued${capNoteEn} (${overdueCount} overdue). Protecting retention by trimming new intake to ${suggestedNewVocab} words.`
        : `${totalDue} scheduled reviews${capNoteEn} plus ${suggestedNewVocab} new vocabulary items balanced for your ${preferences.dailyStudyMinutes}-minute goal.`;

  const rationaleKo =
    totalDue === 0
      ? `지금 밀린 복습이 없습니다. ${recommendedNextLessonLabelKo} 학습을 이어가거나 한자 아카데미를 탐색하세요.`
      : backlogReducedNewIntake
        ? `오늘 복습 ${totalDue}건${capNoteKo}(지연 ${overdueCount}건)을 우선 배치하고 신규 어휘를 ${suggestedNewVocab}개로 조절했습니다.`
        : `일일 ${preferences.dailyStudyMinutes}분 목표에 맞춰 예정 복습 ${totalDue}건${capNoteKo}과 신규 어휘 ${suggestedNewVocab}개를 균형 있게 구성했습니다.`;

  return {
    dueVocabTargets,
    dueKanjiTargets,
    unifiedDueTargets,
    totalDueBeforeCap,
    overdueCount,
    recommendedNewVocabCount: suggestedNewVocab,
    recommendedNewKanjiCount: suggestedNewKanji,
    backlogReducedNewIntake,
    remediationEntityIds,
    recommendedNextLessonId,
    recommendedNextLessonLabelEn,
    recommendedNextLessonLabelKo,
    estimatedMinutes,
    activeAbilitiesForProfile: getProfileAbilities(preferences.learningProfile, preferences.handwritingEnabled),
    forecast7Days,
    rationaleEn,
    rationaleKo,
  };
}

/**
 * Recommends relevant vocabulary for a given Kanji, prioritizing curriculum entries & learner level.
 */
export function recommendVocabForKanji(
  kanji: KanjiEntry,
  allLoadedVocab: Map<string, LexicalEntry>,
  preferredLevel: CEFRLevel
): LexicalEntry[] {
  const levelOrder: Record<CEFRLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
  const targetRank = levelOrder[preferredLevel];
  const matches: LexicalEntry[] = [];

  for (const id of kanji.exampleVocabIds) {
    const e = allLoadedVocab.get(id);
    if (e && e.primaryForm.includes(kanji.literal)) matches.push(e);
  }
  if (matches.length < 6) {
    for (const e of allLoadedVocab.values()) {
      if (e.primaryForm.includes(kanji.literal) && !matches.some((m) => m.id === e.id)) {
        matches.push(e);
        if (matches.length >= 12) break;
      }
    }
  }

  return matches
    .sort((a, b) => {
      const da = Math.abs((levelOrder[a.level || 'C1'] || 5) - targetRank);
      const db = Math.abs((levelOrder[b.level || 'C1'] || 5) - targetRank);
      return da - db;
    })
    .slice(0, 8);
}
