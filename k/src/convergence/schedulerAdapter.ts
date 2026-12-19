/**
 * Kotoba Scheduler Compatibility Adapter (FSRS-6)
 *
 * Implements Section 8 of Common Pre-Convergence Contract V1.0:
 *  - Wraps Kotoba's internal MemoryTarget and ts-fsrs scheduler without altering
 *    scheduler mathematics, parameters, due timestamps, or serialized memory states.
 *  - Pure isolated functions for reading targets, checking due status, building review
 *    requests, previewing intervals, and applying policy-gated review transitions.
 *  - Strictly refuses speculative conversion of incompatible foreign scheduler states.
 */

import type {
  DueDescriptor,
  ReviewIntervalPreview,
  ReviewRating,
  ReviewTargetEnvelope,
  ReviewTransitionOutcome,
  SchedulerKind,
  UnifiedReviewRequest,
} from '../contracts/unifiedContract';
import type {
  AssistanceFlags,
  FSRSRatingName,
  MemoryTarget,
  SerializedFSRSCard,
  TargetAbility,
} from '../types/learner';
import type { ExerciseFamily } from '../types/study';
import {
  applyFSRSReview,
  isTargetDue,
  isTargetOverdue,
  previewFSRSRatings,
  SCHEDULER_VERSION,
} from '../engine/fsrsEngine';
import {
  buildEntityRefForTarget,
  classifyAndBuildUnifiedEvidence,
} from './evidenceAdapter';

export const KOTOBA_SCHEDULER_KIND: SchedulerKind = 'fsrs6-kotoba';
export const KOTOBA_SCHEDULER_CONFIG_ID = `kotoba:${SCHEDULER_VERSION}:st1:fuzz0`;

interface KotobaRawSchedulerState {
  schema: 'kotoba-memory-target-v2';
  card: SerializedFSRSCard;
  createdAt: string;
  updatedAt: string;
  independentSuccessDays: string[];
  maxSuccessfulDelayDays: number;
  directSuccessCount: number;
  directFailureCount: number;
  supportingEvidenceCount: number;
  exposureCount: number;
  buriedUntil?: string;
  leechRescuedAt?: string;
  archivedReason?: string;
}

const UNIFIED_TO_KOTOBA_RATING: Record<ReviewRating, FSRSRatingName> = {
  again: 'Again',
  hard: 'Hard',
  good: 'Good',
  easy: 'Easy',
};

const KOTOBA_TO_UNIFIED_RATING: Record<FSRSRatingName, ReviewRating> = {
  Again: 'again',
  Hard: 'hard',
  Good: 'good',
  Easy: 'easy',
};

export function toKotobaRating(rating: ReviewRating): FSRSRatingName {
  return UNIFIED_TO_KOTOBA_RATING[rating];
}

export function toUnifiedRating(rating: FSRSRatingName): ReviewRating {
  return KOTOBA_TO_UNIFIED_RATING[rating];
}

/**
 * Adapts a Kotoba MemoryTarget into a lossless ReviewTargetEnvelope.
 */
export function toReviewTargetEnvelope(
  target: MemoryTarget,
  contentVersion = '2026.12.4',
  senseKind: 'curated' | 'reference-aggregate' = 'curated'
): ReviewTargetEnvelope {
  const rawState: KotobaRawSchedulerState = {
    schema: 'kotoba-memory-target-v2',
    card: { ...target.card },
    createdAt: target.createdAt,
    updatedAt: target.updatedAt,
    independentSuccessDays: [...target.independentSuccessDays],
    maxSuccessfulDelayDays: target.maxSuccessfulDelayDays,
    directSuccessCount: target.directSuccessCount,
    directFailureCount: target.directFailureCount,
    supportingEvidenceCount: target.supportingEvidenceCount,
    exposureCount: target.exposureCount,
    buriedUntil: target.buriedUntil,
    leechRescuedAt: target.leechRescuedAt,
    archivedReason: target.archivedReason,
  };

  const effectiveSenseKind = target.senseKind || senseKind;
  const effectiveContentVersion = target.contentVersion || contentVersion;

  return {
    sourceApp: 'kotoba',
    sourceTargetId: target.id,
    entity: buildEntityRefForTarget(target.entityType, target.entityId),
    ability: target.ability,
    senseRef:
      target.entityType === 'lexeme' && target.senseIndex !== undefined
        ? {
            lexemeId: target.entityId,
            senseIndex: target.senseIndex,
            contentVersion: effectiveContentVersion,
            senseKind: effectiveSenseKind,
          }
        : undefined,
    schedulerKind: KOTOBA_SCHEDULER_KIND,
    schedulerConfigId: KOTOBA_SCHEDULER_CONFIG_ID,
    due: { precision: 'instant', dueAt: target.card.due },
    rawState,
    revision: target.revision,
    suspended: target.suspended,
  };
}

/**
 * Reconstructs a Kotoba MemoryTarget from a Kotoba ReviewTargetEnvelope.
 * Returns null if the envelope belongs to a different app or incompatible scheduler
 * (never speculatively converts sm2-bunsho / fsrs45-bunsho / fsrs6-foundations states).
 */
export function fromReviewTargetEnvelope(envelope: ReviewTargetEnvelope): MemoryTarget | null {
  if (envelope.sourceApp !== 'kotoba' || envelope.schedulerKind !== KOTOBA_SCHEDULER_KIND) {
    return null;
  }
  const raw = envelope.rawState as Partial<KotobaRawSchedulerState> | null;
  if (!raw || raw.schema !== 'kotoba-memory-target-v2' || !raw.card) {
    return null;
  }
  const {entity,senseRef,sourceTargetId,ability}=envelope
  if(entity.domain!=='lexical'||!['kanji','lexeme'].includes(entity.kind)||!entity.id||!ability)return null
  if(entity.kind==='lexeme'){
    if(!senseRef||senseRef.lexemeId!==entity.id||!Number.isInteger(senseRef.senseIndex)||senseRef.senseIndex<0||
       (senseRef.senseKind==='reference-aggregate'&&senseRef.senseIndex!==0)||
       sourceTargetId!=='mt:'+entity.id+':s'+senseRef.senseIndex+':'+ability)return null
  }else if(senseRef||sourceTargetId!=='mt:'+entity.id+':'+ability)return null
  const entityType: 'lexeme' | 'kanji' = envelope.entity.kind === 'kanji' ? 'kanji' : 'lexeme';

  return {
    id: envelope.sourceTargetId,
    entityType,
    entityId: envelope.entity.id,
    senseIndex: entityType === 'lexeme' ? (envelope.senseRef?.senseIndex) : undefined,
    senseKind: entityType === 'lexeme' ? envelope.senseRef?.senseKind : undefined,
    contentVersion: envelope.senseRef?.contentVersion,
    ability: envelope.ability as TargetAbility,
    card: { ...raw.card },
    suspended: envelope.suspended,
    revision: envelope.revision ?? 0,
    createdAt: raw.createdAt || raw.card.due,
    updatedAt: raw.updatedAt || raw.card.due,
    independentSuccessDays: Array.isArray(raw.independentSuccessDays) ? [...raw.independentSuccessDays] : [],
    maxSuccessfulDelayDays: raw.maxSuccessfulDelayDays ?? 0,
    directSuccessCount: raw.directSuccessCount ?? 0,
    directFailureCount: raw.directFailureCount ?? 0,
    supportingEvidenceCount: raw.supportingEvidenceCount ?? 0,
    exposureCount: raw.exposureCount ?? 0,
    buriedUntil: raw.buriedUntil,
    leechRescuedAt: raw.leechRescuedAt,
    archivedReason: raw.archivedReason,
  };
}

/**
 * Checks whether a ReviewTargetEnvelope is currently due without mutating state.
 */
export function isEnvelopeDue(envelope: ReviewTargetEnvelope, now: Date = new Date()): boolean {
  if (envelope.suspended) return false;
  const target = fromReviewTargetEnvelope(envelope);
  if (target) return isTargetDue(target, now);
  if (envelope.due.precision === 'instant') {
    return new Date(envelope.due.dueAt).getTime() <= now.getTime();
  }
  const todayStr = now.toISOString().slice(0, 10);
  return envelope.due.dueDate <= todayStr;
}

export function isEnvelopeOverdue(envelope: ReviewTargetEnvelope, now: Date = new Date()): boolean {
  if (envelope.suspended) return false;
  const target = fromReviewTargetEnvelope(envelope);
  if (target) return isTargetOverdue(target, now);
  if (envelope.due.precision === 'instant') {
    return new Date(envelope.due.dueAt).getTime() < now.getTime() - 24 * 3600 * 1000;
  }
  const yesterday = new Date(now.getTime() - 24 * 3600 * 1000).toISOString().slice(0, 10);
  return envelope.due.dueDate < yesterday;
}

/**
 * Constructs a host-consumable review request for a Kotoba memory target.
 */
export function constructReviewRequest(
  envelope: ReviewTargetEnvelope,
  options?: { sessionId?: string; requestedAt?: Date }
): UnifiedReviewRequest {
  const modeByAbility: Record<string, UnifiedReviewRequest['preferredMode']> = {
    'vocab-meaning': 'recall',
    'vocab-production': 'production',
    'vocab-reading': 'recall',
    'vocab-listening': 'listening',
    'kanji-meaning': 'recognition',
    'kanji-recognition': 'recognition',
    'kanji-recall': 'production',
    'kanji-context-reading': 'recall',
    'kanji-handwriting': 'handwriting',
  };

  return {
    sourceApp: envelope.sourceApp,
    targetEnvelope: envelope,
    requestedAt: (options?.requestedAt || new Date()).toISOString(),
    preferredMode: modeByAbility[envelope.ability] || 'recall',
    sessionId: options?.sessionId,
  };
}

/**
 * Previews FSRS-6 intervals for all four unified ratings without mutating state.
 * Returns null if the envelope is not a valid Kotoba FSRS-6 envelope.
 */
export function previewEnvelopeIntervals(
  envelope: ReviewTargetEnvelope,
  desiredRetention = 0.9,
  now: Date = new Date()
): Record<ReviewRating, ReviewIntervalPreview> | null {
  const target = fromReviewTargetEnvelope(envelope);
  if (!target) return null;

  const previews = previewFSRSRatings(target, desiredRetention, now);
  const toPreview = (r: ReviewRating, key: FSRSRatingName): ReviewIntervalPreview => ({
    rating: r,
    due: { precision: 'instant', dueAt: previews[key].due } as DueDescriptor,
    intervalLabel: previews[key].intervalLabel,
    scheduledDays: previews[key].scheduledDays,
  });

  return {
    again: toPreview('again', 'Again'),
    hard: toPreview('hard', 'Hard'),
    good: toPreview('good', 'Good'),
    easy: toPreview('easy', 'Easy'),
  };
}

/**
 * Policy-gated scheduler transition for a Kotoba ReviewTargetEnvelope.
 * Strictly routes through Kotoba's authoritative evidence policy BEFORE mutating FSRS state.
 * Preserves the original scheduler state verbatim if the policy marks the review ineligible
 * or if the envelope does not belong to Kotoba's FSRS-6 scheduler.
 */
export function applyEnvelopeReviewTransition(
  envelope: ReviewTargetEnvelope,
  params: {
    eventId: string;
    sessionId: string;
    exerciseId: string;
    family: ExerciseFamily;
    evaluationMethod: string;
    outcome: 'correct' | 'assisted' | 'incorrect' | 'revealed' | 'skipped' | 'uncertain';
    requestedRating?: ReviewRating;
    hintUsed?: string;
    hintDisclosedAnswer?: boolean;
    recentRelatedExposure?: boolean;
    practiceOnly?: boolean;
    assistance?: AssistanceFlags;
    isNewTargetEnrollment?: boolean;
    desiredRetention?: number;
    contentVersion?: string;
    now?: Date;
  }
): ReviewTransitionOutcome {
  const now = params.now || new Date();
  const contentVersion = params.contentVersion || envelope.senseRef?.contentVersion || '2026.12.4';
  const target = fromReviewTargetEnvelope(envelope);

  if (!target || target.suspended || !params.eventId.trim()) {
    return {
      applied: false,
      mutatedSchedule: false,
      envelope,
      evidenceEvent: {
        eventId: params.eventId,
        sourceApp: envelope.sourceApp,
        sourceModule: 'kotoba-scheduler-adapter',
        sessionId: params.sessionId,
        exerciseId: params.exerciseId,
        occurredAt: now.toISOString(),
        localDate: now.toISOString().slice(0, 10),
        timezone: 'UTC',
        entity: envelope.entity,
        sourceTargetId: envelope.sourceTargetId,
        senseRef: envelope.senseRef,
        ability: envelope.ability,
        evidenceClass: 'non-learning',
        evaluationMethod: params.evaluationMethod,
        outcome: params.outcome,
        assistance: { assisted: false, reasons: [] },
        contentVersion,
        policyVersion: 'kotoba-evidence-v2.0',
      },
      reason: `Rejected non-Kotoba or incompatible scheduler envelope (${envelope.sourceApp}/${envelope.schedulerKind}); original state preserved.`,
    };
  }

  const { policy, event } = classifyAndBuildUnifiedEvidence({
    eventId: params.eventId,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    sourceModule: 'kotoba-scheduler-adapter',
    entityType: target.entityType,
    entityId: target.entityId,
    sourceTargetId: target.id,
    senseIndex: target.senseIndex,
    senseKind: envelope.senseRef?.senseKind,
    family: params.family,
    testedAbility: target.ability,
    evaluationMethod: params.evaluationMethod,
    outcome: params.outcome,
    hintDisclosedAnswer: Boolean(params.hintDisclosedAnswer),
    recentRelatedExposure: Boolean(params.recentRelatedExposure),
    practiceOnly: Boolean(params.practiceOnly),
    requestedRating: params.requestedRating ? toKotobaRating(params.requestedRating) : undefined,
    assistance: params.assistance,
    hintUsed: params.hintUsed,
    isNewTargetEnrollment: params.isNewTargetEnrollment,
    contentVersion,
    occurredAt: now,
  });

  if (!policy.scheduledEligible || !policy.eligibleRating) {
    return {
      applied: true,
      mutatedSchedule: false,
      envelope,
      evidenceEvent: event,
      reason: policy.reasonEn,
    };
  }

  const { updatedTarget } = applyFSRSReview(
    target,
    policy.eligibleRating,
    params.desiredRetention ?? 0.9,
    now,
    policy.countsAsIndependent
  );

  const nextEnvelope = toReviewTargetEnvelope(
    updatedTarget,
    contentVersion,
    envelope.senseRef?.senseKind || 'curated'
  );

  return {
    applied: true,
    mutatedSchedule: true,
    envelope: nextEnvelope,
    evidenceEvent: event,
    reason: policy.reasonEn,
  };
}

export interface SharedPlannerReviewCandidate {
  targetEnvelope: ReviewTargetEnvelope;
  reviewRequest: UnifiedReviewRequest;
  overdue: boolean;
  overdueDays: number;
  entityType: 'lexeme' | 'kanji';
  ability: TargetAbility;
  senseIndex?: number;
}

/**
 * Selects exact due Kotoba FSRS-6 targets as lossless ReviewTargetEnvelopes (§8).
 * Never merges distinct abilities or distinct senses; honors suspended & buried-today flags.
 */
export function selectDueReviewEnvelopes(params: {
  targets: MemoryTarget[];
  now?: Date;
  maxCount?: number;
  includeHandwriting?: boolean;
  entityTypeFilter?: 'lexeme' | 'kanji';
  contentVersion?: string;
}): ReviewTargetEnvelope[] {
  const {
    targets,
    now = new Date(),
    maxCount,
    includeHandwriting = false,
    entityTypeFilter,
    contentVersion = '2026.12.4',
  } = params;

  const todayLocal = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;

  const eligible = targets
    .filter((t) => {
      if (t.suspended) return false;
      if (t.buriedUntil && t.buriedUntil >= todayLocal) return false;
      if (!includeHandwriting && t.ability === 'kanji-handwriting') return false;
      if (entityTypeFilter && t.entityType !== entityTypeFilter) return false;
      return isTargetDue(t, now);
    })
    .sort((a, b) => new Date(a.card.due).getTime() - new Date(b.card.due).getTime());

  const limited = typeof maxCount === 'number' ? eligible.slice(0, Math.max(0, maxCount)) : eligible;
  return limited.map((t) => toReviewTargetEnvelope(t, contentVersion, t.senseKind || 'curated'));
}

/**
 * Builds exact review candidates for the future unified planner, preserving
 * per-sense (`mt:<entityId>:s<senseIndex>:<ability>`) and per-kanji (`mt:<kanjiId>:<ability>`)
 * target identities without collapsing abilities or senses (§8).
 */
export function buildSharedPlannerReviewCandidates(params: {
  targets: MemoryTarget[];
  now?: Date;
  maxCount?: number;
  includeHandwriting?: boolean;
  sessionId?: string;
  contentVersion?: string;
}): SharedPlannerReviewCandidate[] {
  const now = params.now || new Date();
  const envelopes = selectDueReviewEnvelopes({
    targets: params.targets,
    now,
    maxCount: params.maxCount,
    includeHandwriting: params.includeHandwriting,
    contentVersion: params.contentVersion,
  });

  return envelopes.map((env) => {
    const dueMs = env.due.precision === 'instant' ? new Date(env.due.dueAt).getTime() : now.getTime();
    const overdueDays = Math.max(0, Math.floor((now.getTime() - dueMs) / (24 * 3600 * 1000)));
    return {
      targetEnvelope: env,
      reviewRequest: constructReviewRequest(env, { sessionId: params.sessionId, requestedAt: now }),
      overdue: isEnvelopeOverdue(env, now),
      overdueDays,
      entityType: env.entity.kind === 'kanji' ? 'kanji' : 'lexeme',
      ability: env.ability as TargetAbility,
      senseIndex: env.entity.kind === 'lexeme' ? env.senseRef?.senseIndex : undefined,
    };
  });
}

