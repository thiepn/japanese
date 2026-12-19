import { DefaultScheduler, Rating } from 'ts-fsrs';
import type {
  EvaluationOutcome,
  ExerciseFamily,
  ExerciseItem,
  FsrsRatingValue,
  MemoryTargetState,
  ReviewEvent,
  SerializedFsrsCard,
  TargetSkill,
} from '../domain/types';

export const FSRS_SCHEDULER_VERSION = 'ts-fsrs@6.0.0/FSRS-6';

type ResolvedScheduler = Awaited<ReturnType<typeof DefaultScheduler>>;

const schedulerCache = new Map<string, Promise<ResolvedScheduler>>();

/**
 * Returns a cached genuine ts-fsrs v6.0.0 scheduler configured with FSRS-6
 * and the learner's desired retention (default 0.90).
 */
export function getFsrsScheduler(desiredRetention = 0.9): Promise<ResolvedScheduler> {
  const clamped = Math.min(0.97, Math.max(0.75, Number(desiredRetention.toFixed(2))));
  const key = `fsrs6:${clamped}`;
  let existing = schedulerCache.get(key);
  if (!existing) {
    existing = DefaultScheduler({
      version: 'FSRS-6',
      desiredRetention: clamped,
      enableShortTerm: true,
      learningSteps: ['1m', '10m'],
      relearningSteps: ['10m'],
      enableFuzz: false,
      maximumInterval: 36_500,
    });
    schedulerCache.set(key, existing);
  }
  return existing;
}

/** Formats a Date into local YYYY-MM-DD calendar date safely across timezones & DST. */
export function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function makeTargetId(kanaId: string, skill: TargetSkill): string {
  return `${kanaId}::${skill}`;
}

export function serializeCard(card: {
  cardId: string | number;
  stability: number;
  difficulty: number;
  state: number;
  scheduleStatus: string;
  dueAt: Date;
  lastReviewAt: Date | null;
  reps: number;
  lapses: number;
  scheduledDays: number;
  learningStep: number;
}): SerializedFsrsCard {
  return {
    cardId: String(card.cardId),
    stability: card.stability,
    difficulty: card.difficulty,
    state: card.state,
    scheduleStatus: card.scheduleStatus as SerializedFsrsCard['scheduleStatus'],
    dueAt: card.dueAt.toISOString(),
    lastReviewAt: card.lastReviewAt ? card.lastReviewAt.toISOString() : null,
    reps: card.reps,
    lapses: card.lapses,
    scheduledDays: card.scheduledDays,
    learningStep: card.learningStep,
  };
}

export function deserializeCard(card: SerializedFsrsCard) {
  return {
    cardId: card.cardId,
    stability: card.stability,
    difficulty: card.difficulty,
    state: card.state,
    scheduleStatus: card.scheduleStatus,
    dueAt: new Date(card.dueAt),
    lastReviewAt: card.lastReviewAt ? new Date(card.lastReviewAt) : null,
    reps: card.reps,
    lapses: card.lapses,
    scheduledDays: card.scheduledDays,
    learningStep: card.learningStep,
  };
}

/** Creates a brand-new memory target card initialized through ts-fsrs. */
export async function createMemoryTarget(
  kanaId: string,
  skill: TargetSkill,
  now: Date,
  desiredRetention = 0.9
): Promise<MemoryTargetState> {
  const scheduler = await getFsrsScheduler(desiredRetention);
  const targetId = makeTargetId(kanaId, skill);
  const rawCard = scheduler.newCard({ now, cardId: targetId });
  return {
    targetId,
    kanaId,
    skill,
    card: serializeCard(rawCard),
    suspended: false,
    activatedAt: now.toISOString(),
    exposureCount: 0,
    assistedCorrectCount: 0,
    independentCorrectCount: 0,
    incorrectCount: 0,
    selfAssessedCount: 0,
    firstIndependentRecallAt: null,
    lastIndependentRecallAt: null,
    fontsRecognized: [],
  };
}

export interface IntervalPreview {
  rating: FsrsRatingValue;
  dueAt: string;
  labelEn: string;
  labelKo: string;
  labelDe: string;
}

export function formatIntervalDuration(now: Date, dueAt: Date): { en: string; ko: string; de: string } {
  const diffMs = Math.max(0, dueAt.getTime() - now.getTime());
  const mins = Math.round(diffMs / 60000);
  if (mins < 60) {
    const m = Math.max(1, mins);
    return { en: `${m}m`, ko: `${m}분`, de: `${m} Min.` };
  }
  const hours = Math.round(mins / 60);
  if (hours < 24) {
    return { en: `${hours}h`, ko: `${hours}시간`, de: `${hours} Std.` };
  }
  const days = Math.round(diffMs / (86400 * 1000));
  if (days < 30) {
    return { en: `${days}d`, ko: `${days}일`, de: `${days} T.` };
  }
  const months = Math.round(days / 30);
  if (months < 12) {
    return { en: `${months}mo`, ko: `${months}개월`, de: `${months} Mon.` };
  }
  const years = (days / 365).toFixed(1);
  return { en: `${years}y`, ko: `${years}년`, de: `${years} J.` };
}

/** Computes real interval previews for Again / Hard / Good / Easy from ts-fsrs. */
export async function previewTargetRatings(
  target: MemoryTargetState,
  now: Date,
  desiredRetention = 0.9
): Promise<IntervalPreview[]> {
  const scheduler = await getFsrsScheduler(desiredRetention);
  const card = deserializeCard(target.card);
  const previews: IntervalPreview[] = [];
  for (const item of scheduler.preview({ card: card as never, now })) {
    const due = (item.card as { dueAt: Date }).dueAt;
    const fmt = formatIntervalDuration(now, due);
    previews.push({
      rating: item.grade as FsrsRatingValue,
      dueAt: due.toISOString(),
      labelEn: fmt.en,
      labelKo: fmt.ko,
      labelDe: fmt.de,
    });
  }
  return previews;
}

/**
 * Enforces the strict Review Rating & Evidence Contract (Section 31):
 * - Discovery / exposure never triggers an FSRS transition.
 * - Skipped questions never silently assign Again.
 * - Multiple-choice recognition can only schedule 'recognition', never independent production.
 * - Practice-without-rescheduling mode never mutates FSRS cards.
 */
export function evaluateSchedulingEligibility(params: {
  exercise: ExerciseItem;
  outcome: EvaluationOutcome;
  modifySchedule: boolean;
  hintsUsed: string[];
}): { eligible: boolean; suggestedRating: FsrsRatingValue | null; reason: string } {
  const { exercise, outcome, modifySchedule, hintsUsed } = params;
  if (!modifySchedule) {
    return { eligible: false, suggestedRating: null, reason: 'practice_no_schedule' };
  }
  if (!exercise.eligibleForFsrs || exercise.family === 'discovery') {
    return { eligible: false, suggestedRating: null, reason: 'exposure_only' };
  }
  if (outcome === 'skipped') {
    return { eligible: false, suggestedRating: null, reason: 'skipped_unchanged' };
  }
  if (outcome === 'incorrect' || outcome === 'revealed') {
    return { eligible: true, suggestedRating: Rating.Again as FsrsRatingValue, reason: 'failed_or_revealed' };
  }
  if (outcome === 'assisted' || hintsUsed.length > 0) {
    // Assisted success cannot produce Easy or full Good independent retrieval
    return { eligible: true, suggestedRating: Rating.Hard as FsrsRatingValue, reason: 'assisted_success' };
  }
  if (outcome === 'self_assessed') {
    return { eligible: true, suggestedRating: Rating.Good as FsrsRatingValue, reason: 'self_assessed' };
  }
  // Independent correct or valid alternative
  return { eligible: true, suggestedRating: Rating.Good as FsrsRatingValue, reason: 'independent_success' };
}

/**
 * Applies a single genuine FSRS-6 review transition and returns both the updated
 * MemoryTargetState and the immutable ReviewEvent (storing previousCard for true undo).
 */
export async function applyScheduledReview(params: {
  target: MemoryTargetState;
  rating: FsrsRatingValue;
  now: Date;
  sessionId: string;
  exerciseFamily: ExerciseFamily;
  exerciseId?: string;
  evaluationMethod: 'deterministic' | 'self_assessment';
  hintsUsed: string[];
  outcome: EvaluationOutcome;
  eventId: string;
  desiredRetention?: number;
  establishesIndependentRetrieval?: boolean;
  fontStyle?: MemoryTargetState['fontsRecognized'][number];
}): Promise<{ updatedTarget: MemoryTargetState; reviewEvent: ReviewEvent }> {
  const {
    target,
    rating,
    now,
    sessionId,
    exerciseFamily,
    exerciseId,
    evaluationMethod,
    hintsUsed,
    outcome,
    eventId,
    desiredRetention = 0.9,
    establishesIndependentRetrieval = false,
    fontStyle,
  } = params;

  // Enforce contract: incorrect or revealed answers may NEVER be graded above Again (1)
  const safeRating: FsrsRatingValue =
    outcome === 'incorrect' || outcome === 'revealed' ? 1 : rating;

  const scheduler = await getFsrsScheduler(desiredRetention);
  const prevCard = deserializeCard(target.card);
  const result = scheduler.review({
    card: prevCard as never,
    grade: safeRating as 1 | 2 | 3 | 4,
    now,
  });

  const resultingCard = serializeCard(result.card as never);
  const isSuccess = safeRating >= 2 && outcome !== 'incorrect' && outcome !== 'revealed';
  const isIndependentSuccess =
    isSuccess && establishesIndependentRetrieval && hintsUsed.length === 0 && outcome !== 'assisted';

  const fontsRecognized =
    isSuccess && fontStyle && !target.fontsRecognized.includes(fontStyle)
      ? [...target.fontsRecognized, fontStyle]
      : target.fontsRecognized;

  const updatedTarget: MemoryTargetState = {
    ...target,
    card: resultingCard,
    independentCorrectCount: target.independentCorrectCount + (isIndependentSuccess ? 1 : 0),
    assistedCorrectCount: target.assistedCorrectCount + (isSuccess && !isIndependentSuccess ? 1 : 0),
    incorrectCount: target.incorrectCount + (isSuccess ? 0 : 1),
    selfAssessedCount: target.selfAssessedCount + (evaluationMethod === 'self_assessment' ? 1 : 0),
    firstIndependentRecallAt:
      isIndependentSuccess && !target.firstIndependentRecallAt
        ? now.toISOString()
        : target.firstIndependentRecallAt,
    lastIndependentRecallAt: isIndependentSuccess
      ? now.toISOString()
      : target.lastIndependentRecallAt,
    fontsRecognized,
  };

  const reviewEvent: ReviewEvent = {
    eventId,
    targetId: target.targetId,
    kanaId: target.kanaId,
    skill: target.skill,
    reviewedAt: now.toISOString(),
    localDate: toLocalDateKey(now),
    exerciseFamily,
    ...(exerciseId ? { exerciseId } : {}),
    evaluationMethod,
    hintsUsed: [...hintsUsed],
    outcome,
    rating: safeRating,
    previousCard: { ...target.card },
    resultingCard,
    schedulerVersion: FSRS_SCHEDULER_VERSION,
    sessionId,
    establishesIndependentRetrieval,
  };

  return { updatedTarget, reviewEvent };
}

/**
 * Reverses a scheduled review cleanly using the stored previousCard snapshot,
 * restoring exact prior scheduling state without corrupting unrelated history.
 */
export function undoScheduledReview(
  target: MemoryTargetState,
  event: ReviewEvent,
  undoneAt: Date
): { restoredTarget: MemoryTargetState; reversedEvent: ReviewEvent } {
  const wasSuccess = event.rating >= 2 && event.outcome !== 'incorrect' && event.outcome !== 'revealed';
  const establishedIndependent =
    event.establishesIndependentRetrieval ??
    (event.skill === 'character_to_sound' ||
      (event.skill === 'sound_to_script' && event.exerciseFamily === 'independent_retrieval'));
  const wasIndependent =
    wasSuccess && establishedIndependent && event.hintsUsed.length === 0 && event.outcome !== 'assisted';

  const restoredTarget: MemoryTargetState = {
    ...target,
    card: { ...event.previousCard },
    independentCorrectCount: Math.max(0, target.independentCorrectCount - (wasIndependent ? 1 : 0)),
    assistedCorrectCount: Math.max(0, target.assistedCorrectCount - (wasSuccess && !wasIndependent ? 1 : 0)),
    incorrectCount: Math.max(0, target.incorrectCount - (wasSuccess ? 0 : 1)),
    selfAssessedCount: Math.max(
      0,
      target.selfAssessedCount - (event.evaluationMethod === 'self_assessment' ? 1 : 0)
    ),
  };

  const reversedEvent: ReviewEvent = {
    ...event,
    undone: true,
    undoneAt: undoneAt.toISOString(),
  };

  return { restoredTarget, reversedEvent };
}

/** Estimates current recall probability via FSRS-6 forgetting curve. */
export async function estimateRetrievability(
  target: MemoryTargetState,
  now: Date,
  desiredRetention = 0.9
): Promise<number | null> {
  if (!target.card.lastReviewAt || target.card.stability <= 0) return null;
  const scheduler = await getFsrsScheduler(desiredRetention);
  const reviewedAt = new Date(target.card.lastReviewAt);
  const elapsedDays = Math.max(0, scheduler.chrono.difference(reviewedAt, now));
  const raw = scheduler.model.forgettingCurve(
    { stability: target.card.stability, difficulty: target.card.difficulty } as never,
    elapsedDays
  );
  return Number.isFinite(raw) ? Math.min(1, Math.max(0, raw)) : null;
}

export function isTargetDue(target: MemoryTargetState, now: Date): boolean {
  if (target.suspended) return false;
  return new Date(target.card.dueAt).getTime() <= now.getTime();
}

export function isTargetOverdue(target: MemoryTargetState, now: Date): boolean {
  if (target.suspended) return false;
  // Overdue = more than 24 hours past scheduled dueAt
  return now.getTime() - new Date(target.card.dueAt).getTime() > 24 * 60 * 60 * 1000;
}
