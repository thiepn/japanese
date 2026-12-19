/**
 * Shared daily planning adapter for THIEPN Japanese Foundations
 * (Foundations Requirement 10).
 *
 * Reuses `src/engine/planner.ts` directly without allocating the future unified
 * application's full study budget. Supplies structured advisory candidates,
 * due-target envelopes, workload estimates, and unfinished lesson references
 * for host-level coordination across Foundations, Kotoba, and Bunshō.
 */

import { getLessonsForPath } from '../data/curriculum';
import type {
  ConfusionPairStat,
  CurriculumPathId,
  LearnerSettings,
  LessonProgressRecord,
  LocalizedText,
  MemoryTargetState,
} from '../domain/types';
import { isTargetDue, isTargetOverdue } from '../engine/fsrsEngine';
import {
  buildDailyRecommendation,
  type DailyPlanRecommendation,
} from '../engine/planner';
import {
  FOUNDATIONS_SOURCE_APP,
  makeKanaEntityRef,
  type EntityRef,
  type NavigationRequest,
  type ReviewTargetEnvelope,
} from './contracts';
import { toReviewTargetEnvelope } from './schedulerAdapter';

export interface UnfinishedLessonReference {
  lessonId: string;
  pathId: CurriculumPathId;
  order: number;
  title: LocalizedText;
  objective: LocalizedText;
  estimatedMinutes: number;
  status: 'not_started' | 'in_progress';
  targetKanaRefs: EntityRef[];
  navigationRequest: NavigationRequest;
}

export type PlanningCandidateKind =
  | 'calm_catchup_reviews'
  | 'due_reviews'
  | 'confusion_remediation'
  | 'next_curriculum_lesson'
  | 'fluency_reading';

export interface FoundationsPlanningCandidate {
  candidateId: string;
  kind: PlanningCandidateKind;
  priority: 'high' | 'medium' | 'low';
  title: LocalizedText;
  summary: LocalizedText;
  estimatedMinutes: number;
  itemCount: number;
  entityRefs: EntityRef[];
  navigationRequest: NavigationRequest;
}

export interface FoundationsDailyPlanningContribution {
  sourceApp: typeof FOUNDATIONS_SOURCE_APP;
  /** Explicitly signals that Foundations only proposes candidates; the unified host owns global budget allocation */
  budgetOwnership: 'host-coordinated';
  generatedAt: string;
  preferredPath: CurriculumPathId;
  dueSummary: {
    totalActiveTargets: number;
    dueCount: number;
    overdueCount: number;
    isBacklog: boolean;
    dueTargets: ReviewTargetEnvelope[];
    overdueTargets: ReviewTargetEnvelope[];
  };
  estimatedWorkload: {
    dueReviewMinutes: number;
    confusionDrillMinutes: number;
    nextLessonMinutes: number;
    minimumCalmSessionMinutes: number;
    standaloneTotalEstimateMinutes: number;
  };
  topConfusionRefs: EntityRef[];
  unfinishedLessons: UnfinishedLessonReference[];
  recommendedCandidates: FoundationsPlanningCandidate[];
  /** Preserves the exact standalone recommendation unchanged */
  standaloneRecommendation: DailyPlanRecommendation;
}

export function buildFoundationsPlanningContribution(params: {
  targets: MemoryTargetState[];
  lessonProgress: Record<string, LessonProgressRecord>;
  confusions: ConfusionPairStat[];
  settings: LearnerSettings;
  now: Date;
  revision?: number;
}): FoundationsDailyPlanningContribution {
  const { targets, lessonProgress, confusions, settings, now, revision } = params;

  const standaloneRecommendation = buildDailyRecommendation({
    targets,
    lessonProgress,
    confusions,
    settings,
    now,
  });

  const activeTargets = targets.filter(
    (t) => !t.suspended && (settings.includeHandwriting || t.skill !== 'handwriting')
  );
  const dueTargets = activeTargets
    .filter((t) => isTargetDue(t, now))
    .sort((a, b) => Date.parse(a.card.dueAt) - Date.parse(b.card.dueAt));
  const overdueTargets = dueTargets.filter((t) => isTargetOverdue(t, now));

  const dueEnvelopes = dueTargets.map((t) =>
    toReviewTargetEnvelope(t, { desiredRetention: settings.desiredRetention, revision })
  );
  const overdueEnvelopes = overdueTargets.map((t) =>
    toReviewTargetEnvelope(t, { desiredRetention: settings.desiredRetention, revision })
  );

  const pathLessons = getLessonsForPath(settings.preferredPath);
  const unfinishedLessons: UnfinishedLessonReference[] = pathLessons
    .filter((l) => lessonProgress[l.id]?.status !== 'completed')
    .map((l, idx) => ({
      lessonId: l.id,
      pathId: settings.preferredPath,
      order: l.orderByPath[settings.preferredPath] ?? idx + 1,
      title: l.title,
      objective: l.objective,
      estimatedMinutes: l.estimatedMinutes,
      status: lessonProgress[l.id]?.status === 'in_progress' ? 'in_progress' : 'not_started',
      targetKanaRefs: l.introducedUnitIds.map((id) => makeKanaEntityRef(id)),
      navigationRequest: {
        type: 'open-lesson',
        sourceApp: FOUNDATIONS_SOURCE_APP,
        lessonId: l.id,
        origin: 'foundations:daily-plan',
      },
    }));

  const topConfusionRefs = standaloneRecommendation.topConfusionIds.map((id) =>
    makeKanaEntityRef(id)
  );

  const dueReviewMinutes =
    dueTargets.length === 0 ? 0 : Math.max(2, Math.ceil(Math.min(dueTargets.length, 25) * 0.4));
  const confusionDrillMinutes = topConfusionRefs.length > 0 ? 3 : 0;
  const nextLessonMinutes = unfinishedLessons[0]?.estimatedMinutes ?? 0;
  const minimumCalmSessionMinutes = dueTargets.length > 0 ? Math.min(5, dueReviewMinutes) : Math.min(5, nextLessonMinutes || 4);

  const recommendedCandidates: FoundationsPlanningCandidate[] = [];

  if (standaloneRecommendation.isBacklog) {
    const batch = dueTargets.slice(0, 15);
    recommendedCandidates.push({
      candidateId: 'foundations:calm-catchup',
      kind: 'calm_catchup_reviews',
      priority: 'high',
      title: standaloneRecommendation.headline,
      summary: standaloneRecommendation.subline,
      estimatedMinutes: Math.min(8, dueReviewMinutes),
      itemCount: batch.length,
      entityRefs: batch.map((t) => makeKanaEntityRef(t.kanaId)),
      navigationRequest: {
        type: 'open-review',
        sourceApp: FOUNDATIONS_SOURCE_APP,
        targetIds: batch.map((t) => t.targetId),
        origin: 'foundations:daily-plan',
      },
    });
  } else if (dueTargets.length > 0) {
    recommendedCandidates.push({
      candidateId: 'foundations:due-reviews',
      kind: 'due_reviews',
      priority: overdueTargets.length > 0 ? 'high' : 'medium',
      title: {
        en: 'Due Kana FSRS Reviews',
        ko: '복습 예정 가나 FSRS 리뷰',
        de: 'Fällige Kana-FSRS-Wiederholungen',
      },
      summary: {
        en: `${dueTargets.length} due target${dueTargets.length === 1 ? '' : 's'} (${overdueTargets.length} overdue).`,
        ko: `복습 예정 ${dueTargets.length}개(지연 ${overdueTargets.length}개).`,
        de: `${dueTargets.length} fällige Ziele (${overdueTargets.length} überfällig).`,
      },
      estimatedMinutes: dueReviewMinutes,
      itemCount: dueTargets.length,
      entityRefs: dueTargets.slice(0, 20).map((t) => makeKanaEntityRef(t.kanaId)),
      navigationRequest: {
        type: 'open-review',
        sourceApp: FOUNDATIONS_SOURCE_APP,
        targetIds: dueTargets.slice(0, 20).map((t) => t.targetId),
        origin: 'foundations:daily-plan',
      },
    });
  }

  if (topConfusionRefs.length > 0) {
    recommendedCandidates.push({
      candidateId: 'foundations:confusion-remediation',
      kind: 'confusion_remediation',
      priority: 'medium',
      title: {
        en: 'Confusable Kana Contrast Drill',
        ko: '혼동 문자 집중 보강',
        de: 'Verwechslungs-Kontrastdrill',
      },
      summary: {
        en: `Targeted contrast practice for ${topConfusionRefs.length} frequently confused kana.`,
        ko: `자주 혼동하는 ${topConfusionRefs.length}개 문자 집중 구별 훈련.`,
        de: `Gezieltes Kontrasttraining für ${topConfusionRefs.length} häufig verwechselte Kana.`,
      },
      estimatedMinutes: confusionDrillMinutes,
      itemCount: topConfusionRefs.length,
      entityRefs: topConfusionRefs,
      navigationRequest: {
        type: 'open-practice',
        sourceApp: FOUNDATIONS_SOURCE_APP,
        mode: 'practice',
        entityIds: standaloneRecommendation.topConfusionIds,
        origin: 'foundations:daily-plan',
      },
    });
  }

  if (unfinishedLessons.length > 0 && !standaloneRecommendation.isBacklog) {
    const next = unfinishedLessons[0];
    recommendedCandidates.push({
      candidateId: `foundations:lesson:${next.lessonId}`,
      kind: 'next_curriculum_lesson',
      priority: dueTargets.length === 0 ? 'high' : 'medium',
      title: next.title,
      summary: next.objective,
      estimatedMinutes: next.estimatedMinutes,
      itemCount: next.targetKanaRefs.length,
      entityRefs: next.targetKanaRefs,
      navigationRequest: next.navigationRequest,
    });
  }

  if (recommendedCandidates.length === 0) {
    recommendedCandidates.push({
      candidateId: 'foundations:fluency-reading',
      kind: 'fluency_reading',
      priority: 'low',
      title: standaloneRecommendation.headline,
      summary: standaloneRecommendation.subline,
      estimatedMinutes: 5,
      itemCount: 10,
      entityRefs: [],
      navigationRequest: {
        type: 'open-practice',
        sourceApp: FOUNDATIONS_SOURCE_APP,
        mode: 'reading',
        origin: 'foundations:daily-plan',
      },
    });
  }

  return {
    sourceApp: FOUNDATIONS_SOURCE_APP,
    budgetOwnership: 'host-coordinated',
    generatedAt: now.toISOString(),
    preferredPath: settings.preferredPath,
    dueSummary: {
      totalActiveTargets: activeTargets.length,
      dueCount: dueTargets.length,
      overdueCount: overdueTargets.length,
      isBacklog: standaloneRecommendation.isBacklog,
      dueTargets: dueEnvelopes,
      overdueTargets: overdueEnvelopes,
    },
    estimatedWorkload: {
      dueReviewMinutes,
      confusionDrillMinutes,
      nextLessonMinutes,
      minimumCalmSessionMinutes,
      standaloneTotalEstimateMinutes: standaloneRecommendation.estimatedMinutes,
    },
    topConfusionRefs,
    unfinishedLessons,
    recommendedCandidates,
    standaloneRecommendation,
  };
}
