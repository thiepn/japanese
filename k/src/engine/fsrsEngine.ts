import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs';
import type {
  FSRSRatingName,
  KnowledgeState,
  MemoryTarget,
  SerializedFSRSCard,
  TargetAbility,
} from '../types/learner';
import { buildMemoryTargetId } from './evidence';

export const SCHEDULER_VERSION = 'ts-fsrs@6.0.0';

const RATING_MAP: Record<FSRSRatingName, Grade> = {
  Again: Rating.Again,
  Hard: Rating.Hard,
  Good: Rating.Good,
  Easy: Rating.Easy,
};

export function toLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function serializeCard(card: Card): SerializedFSRSCard {
  return {
    due: card.due instanceof Date ? card.due.toISOString() : new Date(card.due).toISOString(),
    stability: Number(card.stability || 0),
    difficulty: Number(card.difficulty || 0),
    elapsed_days: 0,
    scheduled_days: Number(card.scheduled_days || 0),
    learning_steps: Number(card.learning_steps || 0),
    reps: Number(card.reps || 0),
    lapses: Number(card.lapses || 0),
    state: Number(card.state || 0),
    last_review: card.last_review
      ? card.last_review instanceof Date
        ? card.last_review.toISOString()
        : new Date(card.last_review).toISOString()
      : undefined,
  };
}

export function deserializeCard(s: SerializedFSRSCard): Card {
  return {
    due: new Date(s.due),
    stability: s.stability,
    difficulty: s.difficulty,
    scheduled_days: s.scheduled_days,
    learning_steps: s.learning_steps ?? 0,
    reps: s.reps,
    lapses: s.lapses,
    state: s.state as State,
    last_review: s.last_review ? new Date(s.last_review) : undefined,
  };
}

export function createScheduler(desiredRetention = 0.9) {
  const clamped = Math.min(0.97, Math.max(0.75, desiredRetention));
  const params = generatorParameters({
    request_retention: clamped,
    enable_fuzz: false,
    enable_short_term: true,
  });
  return fsrs(params);
}

export function createNewMemoryTarget(params: {
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  ability: TargetAbility;
  senseIndex?: number;
  now?: Date;
}): MemoryTarget {
  const now = params.now || new Date();
  const id = buildMemoryTargetId(params.entityType, params.entityId, params.ability, params.senseIndex ?? 0);
  const empty = createEmptyCard(now);
  return {
    id,
    entityType: params.entityType,
    entityId: params.entityId,
    senseIndex: params.entityType === 'lexeme' ? (params.senseIndex ?? 0) : undefined,
    ability: params.ability,
    card: serializeCard(empty),
    suspended: false,
    revision: 0,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    independentSuccessDays: [],
    maxSuccessfulDelayDays: 0,
    directSuccessCount: 0,
    directFailureCount: 0,
    supportingEvidenceCount: 0,
    exposureCount: 0,
  };
}

/**
 * Preview next intervals for Again / Hard / Good / Easy without mutating state.
 */
export function previewFSRSRatings(
  target: MemoryTarget,
  desiredRetention = 0.9,
  now: Date = new Date()
): Record<FSRSRatingName, { due: string; intervalLabel: string; scheduledDays: number }> {
  const scheduler = createScheduler(desiredRetention);
  const card = deserializeCard(target.card);
  const preview = scheduler.repeat(card, now);

  const fmt = (c: Card) => {
    const diffMs = Math.max(0, c.due.getTime() - now.getTime());
    const diffMin = Math.round(diffMs / 60000);
    if (diffMin < 60) return `${Math.max(1, diffMin)}m`;
    const diffHr = Math.round(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h`;
    const days = Math.max(1, Math.round(diffMs / 86400000));
    if (days >= 365) return `${(days / 365).toFixed(1)}y`;
    if (days >= 30) return `${Math.round(days / 30)}mo`;
    return `${days}d`;
  };

  return {
    Again: {
      due: preview[Rating.Again].card.due.toISOString(),
      intervalLabel: fmt(preview[Rating.Again].card),
      scheduledDays: preview[Rating.Again].card.scheduled_days,
    },
    Hard: {
      due: preview[Rating.Hard].card.due.toISOString(),
      intervalLabel: fmt(preview[Rating.Hard].card),
      scheduledDays: preview[Rating.Hard].card.scheduled_days,
    },
    Good: {
      due: preview[Rating.Good].card.due.toISOString(),
      intervalLabel: fmt(preview[Rating.Good].card),
      scheduledDays: preview[Rating.Good].card.scheduled_days,
    },
    Easy: {
      due: preview[Rating.Easy].card.due.toISOString(),
      intervalLabel: fmt(preview[Rating.Easy].card),
      scheduledDays: preview[Rating.Easy].card.scheduled_days,
    },
  };
}

/**
 * Applies a genuine FSRS-6 transition via ts-fsrs and updates honest evidence counters.
 * Crucial V2 rule: ONLY independent successes (countsAsIndependent === true) increment
 * independentSuccessDays, directSuccessCount, and maxSuccessfulDelayDays.
 * Assisted answers still update FSRS scheduling honestly without inflating established status.
 */
export function applyFSRSReview(
  target: MemoryTarget,
  rating: FSRSRatingName,
  desiredRetention = 0.9,
  now: Date = new Date(),
  countsAsIndependent = true
): { updatedTarget: MemoryTarget; prevCard: SerializedFSRSCard; nextCard: SerializedFSRSCard } {
  const scheduler = createScheduler(desiredRetention);
  const prevCard = { ...target.card };
  const card = deserializeCard(target.card);
  const grade = RATING_MAP[rating];
  const result = scheduler.next(card, now, grade);
  const nextCard = serializeCard(result.card);

  const actualElapsedDays = target.card.last_review
    ? Math.max(0, (now.getTime() - new Date(target.card.last_review).getTime()) / 86400000)
    : 0;
  nextCard.elapsed_days = Number(actualElapsedDays.toFixed(2));

  const localDay = toLocalDateString(now);
  const isSuccess = rating !== 'Again';
  const isIndependentSuccess = isSuccess && countsAsIndependent;
  const successDays = new Set(target.independentSuccessDays);
  if (isIndependentSuccess) successDays.add(localDay);

  const maxDelay = isIndependentSuccess
    ? Math.max(target.maxSuccessfulDelayDays, actualElapsedDays)
    : target.maxSuccessfulDelayDays;

  const updatedTarget: MemoryTarget = {
    ...target,
    card: nextCard,
    revision: target.revision + 1,
    updatedAt: now.toISOString(),
    independentSuccessDays: Array.from(successDays).sort(),
    maxSuccessfulDelayDays: Number(maxDelay.toFixed(2)),
    directSuccessCount: target.directSuccessCount + (isIndependentSuccess ? 1 : 0),
    directFailureCount: target.directFailureCount + (isSuccess ? 0 : 1),
    supportingEvidenceCount:
      target.supportingEvidenceCount + (isSuccess && !countsAsIndependent ? 1 : 0),
  };

  return { updatedTarget, prevCard, nextCard };
}

/**
 * Estimates current FSRS retrievability (0..1) using actual elapsed time and stability.
 */
export function estimateRetrievability(target: MemoryTarget, now: Date = new Date()): number | null {
  if (!target.card.last_review || target.card.stability <= 0) return null;
  const elapsedDays = Math.max(0, (now.getTime() - new Date(target.card.last_review).getTime()) / 86400000);
  const r = Math.pow(1 + (19 / 81) * (elapsedDays / Math.max(0.01, target.card.stability)), -0.5);
  return Math.max(0, Math.min(1, r));
}

/**
 * Honest Knowledge State derivation.
 * Established requires:
 *  - Not suspended
 *  - At least 2 independent successful retrievals on >= 2 distinct calendar days
 *  - At least one independent delayed retrieval after >= 7 elapsed days
 *  - FSRS Review state with healthy stability (>= 7 days)
 */
export function getKnowledgeState(target: MemoryTarget | undefined, now: Date = new Date()): KnowledgeState {
  if (!target) return 'unseen';
  if (target.suspended) return 'suspended';
  if (target.directSuccessCount === 0 && target.directFailureCount === 0) {
    if (target.exposureCount > 0 || target.supportingEvidenceCount > 0) return 'encountered';
    return 'introduced';
  }
  if (target.card.state === State.Relearning) return 'relearning';
  if (target.card.state === State.Learning || target.card.state === State.New) return 'learning';

  const meetsEstablished =
    target.directSuccessCount >= 2 &&
    target.independentSuccessDays.length >= 2 &&
    target.maxSuccessfulDelayDays >= 7 &&
    target.card.stability >= 7;

  if (meetsEstablished) {
    const r = estimateRetrievability(target, now);
    if (r !== null && r >= 0.85 && target.card.stability >= 30) {
      return 'maintenance';
    }
    return 'established';
  }

  return 'reviewing';
}

export function isTargetDue(target: MemoryTarget, now: Date = new Date()): boolean {
  if (target.suspended) return false;
  return new Date(target.card.due).getTime() <= now.getTime();
}

export function isTargetOverdue(target: MemoryTarget, now: Date = new Date()): boolean {
  if (target.suspended) return false;
  const overdueCutoff = now.getTime() - 24 * 3600 * 1000;
  return new Date(target.card.due).getTime() < overdueCutoff;
}
