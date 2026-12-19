/**
 * Scheduler compatibility adapter for THIEPN Japanese Foundations
 * (Common Pre-Convergence Contract V1.0.1 Section 6).
 *
 * Wraps the existing genuine ts-fsrs v6.0.0 FSRS-6 engine without changing
 * scheduler math, parameters, due dates, or serialized card state.
 *
 * Explicit architectural boundary:
 * - Pure calculation adapter decoupled from persistence.
 * - Does NOT claim persistent event deduplication on its own; the future
 *   unified host maintains the authoritative transactional event ledger.
 * - Validates entity identity and target ID on every transition so an adapter
 *   can never mutate an unrelated entity.
 * - Never fabricates due dates for unscheduled targets.
 */

import type {
  EvaluationOutcome,
  ExerciseItem,
  FsrsRatingValue,
  JapaneseFontStyle,
  MemoryTargetState,
  ReviewEvent,
  SerializedFsrsCard,
  TargetSkill,
} from '../domain/types';
import {
  applyScheduledReview,
  createMemoryTarget,
  estimateRetrievability,
  evaluateSchedulingEligibility,
  FSRS_SCHEDULER_VERSION,
  isTargetDue,
  isTargetOverdue,
  previewTargetRatings,
  toLocalDateKey,
  undoScheduledReview,
  type IntervalPreview,
} from '../engine/fsrsEngine';
import {
  FOUNDATIONS_SOURCE_APP,
  makeKanaEntityRef,
  type DueDescriptor,
  type LearningEvidenceEvent,
  type ReviewRating,
  type ReviewTargetEnvelope,
  type SchedulerKind,
} from './contracts';
import {
  fsrsValueToReviewRating,
  hasGuidedTracingAssistance,
  hasReferenceLookupAssistance,
  reviewEventToEvidenceEvent,
  reviewRatingToFsrsValue,
} from './evidenceAdapter';

export const FOUNDATIONS_SCHEDULER_KIND: SchedulerKind = 'fsrs6-foundations';

/**
 * Authoritative FSRS-6 configuration profile for THIEPN Japanese Foundations.
 * Preserves genuine ts-fsrs@6.0.0 parameters and camelCase serialized cards.
 */
export const FOUNDATIONS_FSRS6_PROFILE = {
  schedulerKind: FOUNDATIONS_SCHEDULER_KIND,
  schedulerVersion: FSRS_SCHEDULER_VERSION,
  desiredRetentionDefault: 0.9,
  minDesiredRetention: 0.75,
  maxDesiredRetention: 0.97,
  enableFuzz: false,
  enableShortTerm: true,
  learningSteps: ['1m', '10m'] as readonly string[],
  relearningSteps: ['10m'] as readonly string[],
  maximumIntervalDays: 36_500,
  targetIdPattern: '<kanaId>::<skill>' as const,
  cardFieldNaming: 'camelCase' as const,
  duePrecision: 'instant' as const,
  /** Pure calculation adapter; persistent deduplication is owned by the host event ledger */
  ownsPersistentEventDeduplication: false as const,
} as const;

export function buildFoundationsSchedulerConfigId(desiredRetention = 0.9): string {
  const clamped = Math.min(0.97, Math.max(0.75, Number(desiredRetention.toFixed(2))));
  return `fsrs6-foundations:r=${clamped.toFixed(2)}:steps=1m,10m:relearn=10m:fuzz=false:max=36500`;
}

export interface FoundationsRawSchedulerState {
  schedulerVersion: string;
  card: SerializedFsrsCard;
  activatedAt: string;
  exposureCount: number;
  assistedCorrectCount: number;
  independentCorrectCount: number;
  incorrectCount: number;
  selfAssessedCount: number;
  firstIndependentRecallAt: string | null;
  lastIndependentRecallAt: string | null;
  fontsRecognized: JapaneseFontStyle[];
}

export function hasValidInstantDueAt(
  target: Pick<MemoryTargetState, 'card'> | null | undefined
): boolean {
  const dueAt = target?.card?.dueAt;
  return typeof dueAt === 'string' && dueAt.trim().length > 0 && !Number.isNaN(Date.parse(dueAt));
}

/**
 * Converts a Foundations MemoryTargetState into a host-interoperable
 * ReviewTargetEnvelope while preserving the exact serialized FSRS-6 state.
 */
export function toReviewTargetEnvelope(
  target: MemoryTargetState,
  options?: { desiredRetention?: number; revision?: number }
): ReviewTargetEnvelope {
  if (!hasValidInstantDueAt(target)) {
    throw new Error(
      `Cannot build ReviewTargetEnvelope for "${target.targetId}": missing valid instant card.dueAt (due dates are never fabricated).`
    );
  }

  const rawState: FoundationsRawSchedulerState = {
    schedulerVersion: FSRS_SCHEDULER_VERSION,
    card: { ...target.card },
    activatedAt: target.activatedAt,
    exposureCount: target.exposureCount,
    assistedCorrectCount: target.assistedCorrectCount,
    independentCorrectCount: target.independentCorrectCount,
    incorrectCount: target.incorrectCount,
    selfAssessedCount: target.selfAssessedCount,
    firstIndependentRecallAt: target.firstIndependentRecallAt,
    lastIndependentRecallAt: target.lastIndependentRecallAt,
    fontsRecognized: [...target.fontsRecognized],
  };

  return {
    sourceApp: FOUNDATIONS_SOURCE_APP,
    sourceTargetId: target.targetId,
    entity: makeKanaEntityRef(target.kanaId),
    ability: target.skill,
    schedulerKind: FOUNDATIONS_SCHEDULER_KIND,
    schedulerConfigId: buildFoundationsSchedulerConfigId(options?.desiredRetention ?? 0.9),
    due: {
      precision: 'instant',
      dueAt: target.card.dueAt,
    },
    rawState,
    ...(options?.revision !== undefined ? { revision: options.revision } : {}),
    suspended: target.suspended,
  };
}

/**
 * Partitions targets into valid shared ReviewTargetEnvelopes and unscheduled
 * targets lacking an actual due date — never fabricating a shared due date.
 */
export function partitionReviewTargetEnvelopes(
  targets: readonly MemoryTargetState[],
  options?: { desiredRetention?: number; revision?: number }
): {
  envelopes: ReviewTargetEnvelope[];
  unscheduledTargets: { targetId: string; reason: string }[];
} {
  const envelopes: ReviewTargetEnvelope[] = [];
  const unscheduledTargets: { targetId: string; reason: string }[] = [];

  for (const target of targets) {
    if (!hasValidInstantDueAt(target)) {
      unscheduledTargets.push({
        targetId: target.targetId,
        reason: 'Missing or invalid card.dueAt; retained verbatim in originalBundle without fabricating a due date.',
      });
      continue;
    }
    envelopes.push(toReviewTargetEnvelope(target, options));
  }

  return { envelopes, unscheduledTargets };
}

export type EnvelopeDecodeFailureReason =
  | 'incompatible_scheduler'
  | 'incompatible_source_app'
  | 'incompatible_due_precision'
  | 'invalid_entity_ref'
  | 'entity_mismatch'
  | 'invalid_raw_state';

export type EnvelopeDecodeResult =
  | { ok: true; target: MemoryTargetState }
  | { ok: false; reason: EnvelopeDecodeFailureReason };

const VALID_SKILLS = new Set<TargetSkill>([
  'recognition',
  'character_to_sound',
  'sound_to_script',
  'audio_discrimination',
  'handwriting',
]);

/**
 * Safely extracts a Foundations MemoryTargetState from a ReviewTargetEnvelope.
 * Strictly refuses to convert incompatible schedulers (e.g. fsrs6-kotoba,
 * fsrs45-bunsho, sm2-bunsho), foreign sourceApps, invalid entity refs, or
 * mismatched `<kanaId>::<skill>` target identities.
 */
export function fromReviewTargetEnvelope(envelope: ReviewTargetEnvelope): EnvelopeDecodeResult {
  if (envelope.sourceApp !== FOUNDATIONS_SOURCE_APP) {
    return { ok: false, reason: 'incompatible_source_app' };
  }
  if (envelope.schedulerKind !== FOUNDATIONS_SCHEDULER_KIND) {
    return { ok: false, reason: 'incompatible_scheduler' };
  }
  if (envelope.due.precision !== 'instant' || Number.isNaN(Date.parse(envelope.due.dueAt))) {
    return { ok: false, reason: 'incompatible_due_precision' };
  }
  if (
    !envelope.entity ||
    envelope.entity.domain !== 'foundations' ||
    envelope.entity.kind !== 'kana' ||
    !envelope.entity.id.trim()
  ) {
    return { ok: false, reason: 'invalid_entity_ref' };
  }
  if (!VALID_SKILLS.has(envelope.ability as TargetSkill)) {
    return { ok: false, reason: 'invalid_raw_state' };
  }
  const expectedTargetId = `${envelope.entity.id}::${envelope.ability}`;
  if (envelope.sourceTargetId !== expectedTargetId) {
    return { ok: false, reason: 'entity_mismatch' };
  }

  const raw = envelope.rawState as Partial<FoundationsRawSchedulerState> | null;
  if (!raw || typeof raw !== 'object' || !raw.card || typeof raw.card !== 'object') {
    return { ok: false, reason: 'invalid_raw_state' };
  }

  const card = raw.card;
  if (
    typeof card.dueAt !== 'string' ||
    Number.isNaN(Date.parse(card.dueAt)) ||
    typeof card.stability !== 'number' ||
    typeof card.difficulty !== 'number'
  ) {
    return { ok: false, reason: 'invalid_raw_state' };
  }

  return {
    ok: true,
    target: {
      targetId: envelope.sourceTargetId,
      kanaId: envelope.entity.id,
      skill: envelope.ability as TargetSkill,
      card: { ...card },
      suspended: envelope.suspended,
      activatedAt: raw.activatedAt ?? card.dueAt,
      exposureCount: raw.exposureCount ?? 0,
      assistedCorrectCount: raw.assistedCorrectCount ?? 0,
      independentCorrectCount: raw.independentCorrectCount ?? 0,
      incorrectCount: raw.incorrectCount ?? 0,
      selfAssessedCount: raw.selfAssessedCount ?? 0,
      firstIndependentRecallAt: raw.firstIndependentRecallAt ?? null,
      lastIndependentRecallAt: raw.lastIndependentRecallAt ?? null,
      fontsRecognized: Array.isArray(raw.fontsRecognized) ? [...raw.fontsRecognized] : [],
    },
  };
}

export interface TargetDueStatus {
  due: boolean;
  overdue: boolean;
  suspended: boolean;
  dueDescriptor: DueDescriptor;
  overdueMs: number;
}

function parseLocalDateToUtcMidnightMs(dateStr: string): number {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return Number.NaN;
  }
  return Date.UTC(parts[0], parts[1] - 1, parts[2]);
}

/**
 * Evaluates due/overdue status for both Foundations/Kotoba instant DueDescriptors
 * and Bunshō local-date DueDescriptors cleanly without distorting date-only semantics.
 */
export function getTargetDueStatus(
  targetOrEnvelope: MemoryTargetState | ReviewTargetEnvelope,
  now: Date,
  options?: { localDateOverride?: string }
): TargetDueStatus {
  if ('schedulerKind' in targetOrEnvelope) {
    const env = targetOrEnvelope;
    if (env.suspended) {
      return {
        due: false,
        overdue: false,
        suspended: true,
        dueDescriptor: env.due,
        overdueMs: 0,
      };
    }
    if (env.due.precision === 'local-date') {
      const todayKey = options?.localDateOverride ?? toLocalDateKey(now);
      const todayMs = parseLocalDateToUtcMidnightMs(todayKey);
      const dueDateMs = parseLocalDateToUtcMidnightMs(env.due.dueDate);
      const dayDiff = Math.floor((todayMs - dueDateMs) / (24 * 60 * 60 * 1000));
      return {
        due: dayDiff >= 0,
        overdue: dayDiff >= 2,
        suspended: false,
        dueDescriptor: env.due,
        overdueMs: Math.max(0, todayMs - dueDateMs),
      };
    }

    const dueMs = Date.parse(env.due.dueAt);
    const diff = now.getTime() - dueMs;
    return {
      due: diff >= 0,
      overdue: diff > 24 * 60 * 60 * 1000,
      suspended: false,
      dueDescriptor: env.due,
      overdueMs: Math.max(0, diff),
    };
  }

  const target = targetOrEnvelope;
  const dueMs = Date.parse(target.card.dueAt);
  const diff = target.suspended ? 0 : now.getTime() - dueMs;
  return {
    due: isTargetDue(target, now),
    overdue: isTargetOverdue(target, now),
    suspended: target.suspended,
    dueDescriptor: { precision: 'instant', dueAt: target.card.dueAt },
    overdueMs: Math.max(0, diff),
  };
}

export interface HostReviewRequest {
  envelope: ReviewTargetEnvelope;
  exercise: ExerciseItem;
  outcome: EvaluationOutcome;
  modifySchedule: boolean;
  hintsUsed: string[];
  sessionId: string;
  eventId: string;
  ratingOverride?: ReviewRating;
  desiredRetention: number;
  now: Date;
}

export function buildReviewRequest(params: {
  target: MemoryTargetState;
  exercise: ExerciseItem;
  outcome: EvaluationOutcome;
  modifySchedule: boolean;
  hintsUsed: readonly string[];
  sessionId: string;
  eventId: string;
  ratingOverride?: ReviewRating;
  desiredRetention?: number;
  now?: Date;
}): HostReviewRequest {
  const desiredRetention = params.desiredRetention ?? 0.9;
  return {
    envelope: toReviewTargetEnvelope(params.target, { desiredRetention }),
    exercise: params.exercise,
    outcome: params.outcome,
    modifySchedule: params.modifySchedule,
    hintsUsed: [...params.hintsUsed],
    sessionId: params.sessionId,
    eventId: params.eventId,
    ratingOverride: params.ratingOverride,
    desiredRetention,
    now: params.now ?? new Date(),
  };
}

export interface EnvelopeIntervalPreview {
  rating: ReviewRating;
  fsrsGrade: FsrsRatingValue;
  dueAt: string;
  labels: { en: string; ko: string; de: string };
}

export async function previewEnvelopeRatings(
  targetOrEnvelope: MemoryTargetState | ReviewTargetEnvelope,
  now: Date,
  desiredRetention = 0.9
): Promise<EnvelopeIntervalPreview[] | null> {
  let target: MemoryTargetState;
  if ('schedulerKind' in targetOrEnvelope) {
    const decoded = fromReviewTargetEnvelope(targetOrEnvelope);
    if (!decoded.ok) return null;
    target = decoded.target;
  } else {
    target = targetOrEnvelope;
  }

  const raw: IntervalPreview[] = await previewTargetRatings(target, now, desiredRetention);
  return raw.map((item) => ({
    rating: fsrsValueToReviewRating(item.rating),
    fsrsGrade: item.rating,
    dueAt: item.dueAt,
    labels: {
      en: item.labelEn,
      ko: item.labelKo,
      de: item.labelDe,
    },
  }));
}

export interface ApplyEligibleReviewResult {
  applied: boolean;
  reason: string;
  updatedTarget: MemoryTargetState;
  envelope: ReviewTargetEnvelope;
  reviewEvent?: ReviewEvent;
  evidenceEvent?: LearningEvidenceEvent;
}

/**
 * Evaluates strict Foundations scheduling eligibility (including entity-identity
 * validation and reference-lookup independence compromise) and applies a genuine
 * FSRS-6 transition when eligible.
 *
 * Pure calculation only: never mutates storage and does not claim persistent
 * cross-transaction event deduplication (owned by the future host event ledger).
 */
export async function applyEligibleReview(
  request: HostReviewRequest
): Promise<
  | ApplyEligibleReviewResult
  | { applied: false; reason: EnvelopeDecodeFailureReason }
> {
  const decoded = fromReviewTargetEnvelope(request.envelope);
  if (!decoded.ok) {
    return { applied: false, reason: decoded.reason };
  }

  const target = decoded.target;
  // Strictly refuse to apply a transition to an unrelated entity
  if (request.exercise.kanaId !== target.kanaId) {
    return { applied: false, reason: 'entity_mismatch' };
  }

  const referenceAssisted = hasReferenceLookupAssistance(request.hintsUsed);
  const guidedTracing = hasGuidedTracingAssistance(request.hintsUsed);
  const revealedAnswer =
    request.outcome === 'revealed' || request.hintsUsed.includes('reveal');

  const effectiveOutcome: EvaluationOutcome =
    revealedAnswer
      ? 'revealed'
      : (referenceAssisted || guidedTracing) &&
          (request.outcome === 'correct' ||
            request.outcome === 'alternative_valid' ||
            request.outcome === 'self_assessed')
        ? 'assisted'
        : request.outcome;

  const eligibility = evaluateSchedulingEligibility({
    exercise: request.exercise,
    outcome: effectiveOutcome,
    modifySchedule: request.modifySchedule,
    hintsUsed: request.hintsUsed,
  });

  if (!eligibility.eligible) {
    const unchangedTarget: MemoryTargetState =
      request.exercise.family === 'discovery'
        ? { ...target, exposureCount: target.exposureCount + 1 }
        : target;
    return {
      applied: false,
      reason: eligibility.reason,
      updatedTarget: unchangedTarget,
      envelope: toReviewTargetEnvelope(unchangedTarget, {
        desiredRetention: request.desiredRetention,
      }),
    };
  }

  // Enforce contract: failed/revealed => Again; assisted/reference-lookup/guided-trace => max Hard
  let chosenFsrsRating: FsrsRatingValue;
  if (effectiveOutcome === 'incorrect' || effectiveOutcome === 'revealed') {
    chosenFsrsRating = 1;
  } else if (
    effectiveOutcome === 'assisted' ||
    guidedTracing ||
    referenceAssisted ||
    request.hintsUsed.length > 0
  ) {
    const requested = request.ratingOverride
      ? reviewRatingToFsrsValue(request.ratingOverride)
      : eligibility.suggestedRating ?? 2;
    chosenFsrsRating = Math.min(2, requested) as FsrsRatingValue;
  } else {
    chosenFsrsRating = request.ratingOverride
      ? reviewRatingToFsrsValue(request.ratingOverride)
      : eligibility.suggestedRating ?? 3;
  }

  const { updatedTarget, reviewEvent } = await applyScheduledReview({
    target,
    rating: chosenFsrsRating,
    now: request.now,
    sessionId: request.sessionId,
    exerciseFamily: request.exercise.family,
    exerciseId: request.exercise.id,
    evaluationMethod:
      request.exercise.answerInterface === 'self_assessment' ||
      request.exercise.answerInterface === 'handwriting'
        ? 'self_assessment'
        : 'deterministic',
    hintsUsed: request.hintsUsed,
    outcome: effectiveOutcome,
    eventId: request.eventId,
    desiredRetention: request.desiredRetention,
    establishesIndependentRetrieval:
      request.exercise.establishesIndependentRetrieval &&
      !referenceAssisted &&
      !guidedTracing &&
      !revealedAnswer,
    fontStyle: request.exercise.fontStyle,
  });

  const policyReason = revealedAnswer
    ? 'answer_revealed'
    : guidedTracing
      ? 'guided_handwriting_trace_assisted'
      : referenceAssisted
        ? 'reference_lookup_assisted'
        : eligibility.reason;

  return {
    applied: true,
    reason: policyReason,
    updatedTarget,
    envelope: toReviewTargetEnvelope(updatedTarget, {
      desiredRetention: request.desiredRetention,
    }),
    reviewEvent,
    evidenceEvent: reviewEventToEvidenceEvent(reviewEvent, {
      exerciseId: request.exercise.id,
      isAssessment: request.exercise.isDiagnostic,
      fontStyle: request.exercise.fontStyle,
      schedulingPolicyReason: policyReason,
    }),
  };
}

export function undoEnvelopeReview(
  target: MemoryTargetState,
  event: ReviewEvent,
  undoneAt: Date,
  desiredRetention = 0.9
): {
  restoredTarget: MemoryTargetState;
  envelope: ReviewTargetEnvelope;
  reversedEvent: ReviewEvent;
} {
  if (event.targetId !== target.targetId || event.kanaId !== target.kanaId) {
    throw new Error(
      `Cannot undo review event "${event.eventId}" (${event.targetId}) against unrelated target "${target.targetId}".`
    );
  }
  const { restoredTarget, reversedEvent } = undoScheduledReview(target, event, undoneAt);
  return {
    restoredTarget,
    envelope: toReviewTargetEnvelope(restoredTarget, { desiredRetention }),
    reversedEvent,
  };
}

export function createFoundationsSchedulerAdapter() {
  return {
    schedulerKind: FOUNDATIONS_SCHEDULER_KIND,
    schedulerVersion: FSRS_SCHEDULER_VERSION,
    profile: FOUNDATIONS_FSRS6_PROFILE,
    buildConfigId: buildFoundationsSchedulerConfigId,
    createMemoryTarget,
    hasValidInstantDueAt,
    toReviewTargetEnvelope,
    partitionReviewTargetEnvelopes,
    fromReviewTargetEnvelope,
    getTargetDueStatus,
    buildReviewRequest,
    previewEnvelopeRatings,
    applyEligibleReview,
    undoEnvelopeReview,
    estimateRetrievability,
  };
}
