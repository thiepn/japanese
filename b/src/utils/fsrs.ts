import {
  FsrsCardState,
  FsrsStateSnapshot,
  GrammarReviewRecord,
  ReviewGrade,
} from '../types/curriculum';
import { addDaysToDateString, getLocalDateString } from './srs';

/**
 * Genuine FSRS-4.5 Spaced Repetition Scheduler for Bunshō Grammar Academy.
 * Reference: Open Spaced Repetition FSRS-4.5 (17 default parameters w0..w16).
 * Preserves complete separation from Bunshō's legacy SM-2 sentence scheduler.
 */
export const FSRS_4_5_PARAMS = [
  0.4872, // w0: Initial stability for Again (rating 1)
  1.4003, // w1: Initial stability for Hard (rating 2)
  3.7145, // w2: Initial stability for Good (rating 3)
  13.8206, // w3: Initial stability for Easy (rating 4)
  5.1618, // w4: Initial difficulty intercept
  1.2298, // w5: Initial difficulty slope
  0.8975, // w6: Difficulty delta weight
  0.031,  // w7: Mean reversion weight
  1.6474, // w8: Stability increase base
  0.1367, // w9: Stability decay exponent
  1.0461, // w10: Retrievability factor
  2.1072, // w11: Lapse stability base
  0.0793, // w12: Lapse difficulty exponent
  0.3246, // w13: Lapse stability exponent
  1.587,  // w14: Lapse retrievability factor
  0.2272, // w15: Hard penalty multiplier
  2.8755, // w16: Easy bonus multiplier
] as const;

export const FSRS_REQUEST_RETENTION = 0.9;
export const FSRS_DECAY = -0.5;
export const FSRS_FACTOR = 19 / 81; // Ensures R(S, S) = 0.9 exactly: (1 + (19/81)*1)^(-0.5) = 0.9
export const FSRS_MAX_INTERVAL_DAYS = 3650;

export function gradeToFsrsRating(grade: ReviewGrade): 1 | 2 | 3 | 4 {
  switch (grade) {
    case 'again':
      return 1;
    case 'hard':
      return 2;
    case 'good':
      return 3;
    case 'easy':
      return 4;
  }
}

export function daysBetweenDateStrings(fromDateStr: string, toDateStr: string): number {
  const [y1, m1, d1] = fromDateStr.split('-').map(Number);
  const [y2, m2, d2] = toDateStr.split('-').map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.max(0, Math.round((t2 - t1) / 86_400_000));
}

function clampDifficulty(d: number): number {
  return Math.min(10, Math.max(1, Number(d.toFixed(4))));
}

function clampStability(s: number): number {
  return Math.max(0.1, Number(s.toFixed(4)));
}

/**
 * Retrievability R(t, S) = (1 + FACTOR * t / S)^DECAY
 */
export function computeFsrsRetrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  return Math.pow(1 + (FSRS_FACTOR * Math.max(0, elapsedDays)) / stability, FSRS_DECAY);
}

/**
 * Next interval in whole days for target retention R_req:
 * I(r, S) = (S / FACTOR) * (r^(1/DECAY) - 1)
 */
export function computeFsrsInterval(
  stability: number,
  requestRetention: number = FSRS_REQUEST_RETENTION
): number {
  const raw = (stability / FSRS_FACTOR) * (Math.pow(requestRetention, 1 / FSRS_DECAY) - 1);
  return Math.min(FSRS_MAX_INTERVAL_DAYS, Math.max(1, Math.round(raw)));
}

function initialDifficulty(rating: 1 | 2 | 3 | 4): number {
  const w = FSRS_4_5_PARAMS;
  return clampDifficulty(w[4] - Math.exp(w[5] * (rating - 1)) + 1);
}

function initialStability(rating: 1 | 2 | 3 | 4): number {
  return clampStability(FSRS_4_5_PARAMS[rating - 1]);
}

function nextDifficulty(d: number, rating: 1 | 2 | 3 | 4): number {
  const w = FSRS_4_5_PARAMS;
  const d0Good = initialDifficulty(3);
  const nextD = d - w[6] * (rating - 3);
  // Mean reversion toward D0(3)
  return clampDifficulty(w[7] * d0Good + (1 - w[7]) * nextD);
}

function nextRecallStability(
  d: number,
  s: number,
  r: number,
  rating: 2 | 3 | 4
): number {
  const w = FSRS_4_5_PARAMS;
  const hardPenalty = rating === 2 ? w[15] : 1;
  const easyBonus = rating === 4 ? w[16] : 1;
  const growth =
    Math.exp(w[8]) *
    (11 - d) *
    Math.pow(s, -w[9]) *
    (Math.exp((1 - r) * w[10]) - 1) *
    hardPenalty *
    easyBonus;
  return clampStability(s * (1 + growth));
}

function nextForgetStability(d: number, s: number, r: number): number {
  const w = FSRS_4_5_PARAMS;
  const newS =
    w[11] *
    Math.pow(d, -w[12]) *
    (Math.pow(s + 1, w[13]) - 1) *
    Math.exp((1 - r) * w[14]);
  return clampStability(Math.min(newS, s));
}

/**
 * Ensures any legacy v2 GrammarReviewRecord gets a faithful FSRS-4.5 snapshot
 * derived from its existing interval & ease without losing history or due date.
 */
export function ensureFsrsSnapshot(record: GrammarReviewRecord | undefined): FsrsStateSnapshot | null {
  if (!record) return null;
  if (record.fsrs && record.fsrs.algorithm === 'fsrs-4.5') {
    return record.fsrs;
  }
  const inferredStability = Math.max(0.5, record.intervalDays || 1);
  const inferredDifficulty = clampDifficulty(10 - (record.easeFactor - 1.3) * 3.5);
  return {
    algorithm: 'fsrs-4.5',
    stability: inferredStability,
    difficulty: inferredDifficulty,
    elapsedDays: 0,
    scheduledDays: record.intervalDays,
    state: record.repetitions > 0 ? 'review' : 'learning',
  };
}

/**
 * Schedules a Grammar Academy target using FSRS-4.5.
 * Spec §64:
 * - Again = failed intended retrieval (lapses++, intervalDays = 0 / relearning today)
 * - Hard = successful retrieval with substantial difficulty (never failed!)
 * - Good = ordinary-effort successful retrieval
 * - Easy = effortless successful retrieval
 */
export function scheduleGrammarFsrs(
  existing: GrammarReviewRecord | undefined,
  grammarId: string,
  grade: ReviewGrade,
  todayStr: string = getLocalDateString(),
  eventId?: string
): GrammarReviewRecord {
  // Idempotency guard: never double-commit the exact same review event
  if (existing && eventId && existing.lastEventId === eventId) {
    return existing;
  }

  const rating = gradeToFsrsRating(grade);
  const prevFsrs = ensureFsrsSnapshot(existing);
  const firstStudied = existing ? existing.firstStudiedDate : todayStr;
  const prevTotal = existing ? existing.totalReviews : 0;
  const prevLapses = existing ? existing.lapses : 0;
  const prevReps = existing ? existing.repetitions : 0;

  let stability: number;
  let difficulty: number;
  let elapsedDays = 0;
  let scheduledDays = 0;
  let state: FsrsCardState;
  let repetitions = prevReps;
  let lapses = prevLapses;

  if (!prevFsrs || prevTotal === 0) {
    // First-ever FSRS rating
    stability = initialStability(rating);
    difficulty = initialDifficulty(rating);
    if (rating === 1) {
      state = 'learning';
      scheduledDays = 0;
      repetitions = 0;
    } else {
      state = 'review';
      scheduledDays = computeFsrsInterval(stability);
      repetitions = 1;
    }
  } else {
    elapsedDays = existing ? daysBetweenDateStrings(existing.lastReviewedDate, todayStr) : 0;
    const retrievability = computeFsrsRetrievability(elapsedDays, prevFsrs.stability);
    difficulty = nextDifficulty(prevFsrs.difficulty, rating);

    if (rating === 1) {
      stability = nextForgetStability(prevFsrs.difficulty, prevFsrs.stability, retrievability);
      state = 'relearning';
      scheduledDays = 0;
      repetitions = 0;
      lapses = prevLapses + 1;
    } else {
      stability = nextRecallStability(prevFsrs.difficulty, prevFsrs.stability, retrievability, rating);
      state = 'review';
      scheduledDays = computeFsrsInterval(stability);
      // Preserve distinct ordering: hard <= good <= easy on same card
      if (rating === 2 && scheduledDays < 1) scheduledDays = 1;
      repetitions = prevReps + 1;
    }
  }

  // Keep easeFactor synchronized as a human-readable legacy indicator (1.3 .. 3.2)
  const compatEase = Number(Math.max(1.3, Math.min(3.2, 3.2 - ((difficulty - 1) / 9) * 1.9)).toFixed(2));

  return {
    grammarId,
    repetitions,
    intervalDays: scheduledDays,
    easeFactor: compatEase,
    dueDate: addDaysToDateString(todayStr, scheduledDays),
    lastReviewedDate: todayStr,
    firstStudiedDate: firstStudied,
    totalReviews: prevTotal + 1,
    lapses,
    lastGrade: grade,
    suspended: existing?.suspended ?? false,
    lastEventId: eventId,
    fsrs: {
      algorithm: 'fsrs-4.5',
      stability,
      difficulty,
      elapsedDays,
      scheduledDays,
      state,
    },
  };
}

/**
 * Returns human-readable FSRS-4.5 interval previews for all 4 grades on a grammar target.
 */
export function getGrammarFsrsIntervalPreview(
  existing: GrammarReviewRecord | undefined,
  todayStr: string = getLocalDateString(),
  lang: 'en' | 'ko' | 'de' = 'en'
): Record<ReviewGrade, string> {
  const grades: ReviewGrade[] = ['again', 'hard', 'good', 'easy'];
  const out = {} as Record<ReviewGrade, string>;
  for (const g of grades) {
    const sim = scheduleGrammarFsrs(existing, 'preview', g, todayStr);
    if (sim.intervalDays === 0) {
      out[g] = lang === 'ko' ? '오늘' : lang === 'de' ? 'Heute' : 'Today';
    } else if (sim.intervalDays === 1) {
      out[g] = lang === 'ko' ? '1일' : lang === 'de' ? '1 Tag' : '1 day';
    } else {
      out[g] =
        lang === 'ko'
          ? `${sim.intervalDays}일`
          : lang === 'de'
          ? `${sim.intervalDays} Tage`
          : `${sim.intervalDays} days`;
    }
  }
  return out;
}
