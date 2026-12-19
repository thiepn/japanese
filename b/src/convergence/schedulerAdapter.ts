/**
 * Bunshō Pre-Convergence Scheduler Adapters (§8)
 *
 * Exposes Bunshō's two independent spaced-repetition schedulers through the shared
 * `ReviewTargetEnvelope` interface without altering parameters, math, or due dates:
 *   1. Sentences (canonical + active mined): `sm2-bunsho` (`src/utils/srs.ts`)
 *   2. Grammar targets & lessons:            `fsrs45-bunsho` (`src/utils/fsrs.ts`)
 *
 * Never speculatively converts between SM-2 and FSRS-4.5 or other companion schedulers.
 */

import type {
  GrammarReviewRecord,
  PersistedAppState,
  ReviewGrade,
  SentenceReviewRecord,
  UiLanguage,
} from '../types/curriculum';
import {
  FSRS_4_5_PARAMS,
  FSRS_MAX_INTERVAL_DAYS,
  FSRS_REQUEST_RETENTION,
  getGrammarFsrsIntervalPreview,
  scheduleGrammarFsrs,
} from '../utils/fsrs';
import {
  getGradeIntervalPreview,
  getLocalDateString,
  isGrammarDue,
  isSentenceDue,
  scheduleSentenceReview,
} from '../utils/srs';
import type {
  LearningEvidenceEvent,
  ReviewIntervalPreview,
  ReviewRating,
  ReviewRequest,
  ReviewTargetEnvelope,
  ReviewTransitionResult,
} from './contract';
import {
  adaptGrammarReviewToEvidence,
  adaptSentenceReviewToEvidence,
  evaluateEvidencePolicy,
} from './evidenceAdapter';

const VALID_REVIEW_RATINGS = new Set<string>(['again', 'hard', 'good', 'easy']);

export const BUNSHO_IDEMPOTENCY_LIMITATION_NOTICE =
  'Bunshō lastEventId and bounded committedReviewEventIds (max 500) prevent recent duplicate retries only; the unified host MUST enforce a persistent event ledger and monotonic revision checks for unlimited historical idempotency.' as const;

export function validateLegacyReviewEnvelope(
  envelope: ReviewTargetEnvelope,
  rating?: ReviewRating,
  evidence?: LearningEvidenceEvent
): string | null {
  if (envelope.sourceApp !== 'bunsho') {
    return `Refused transition: envelope belongs to "${envelope.sourceApp}", not "bunsho".`;
  }
  if (envelope.schedulerKind !== 'sm2-bunsho' && envelope.schedulerKind !== 'fsrs45-bunsho') {
    return `Unsupported schedulerKind "${envelope.schedulerKind}" in Bunshō adapter.`;
  }
  if (!envelope.sourceTargetId || envelope.sourceTargetId !== envelope.entity.id) {
    return `Mismatched target identity: sourceTargetId "${envelope.sourceTargetId}" !== entity.id "${envelope.entity.id}".`;
  }
  if (envelope.schedulerKind === 'sm2-bunsho') {
    if (envelope.entity.domain !== 'sentence' && envelope.entity.domain !== 'personal') {
      return `Invalid entity domain "${envelope.entity.domain}" for sm2-bunsho.`;
    }
    const raw = envelope.rawState as Partial<SentenceReviewRecord> | null | undefined;
    if (raw && typeof raw.sentenceId === 'string' && raw.sentenceId !== envelope.sourceTargetId) {
      return `Raw-state identity mismatch: rawState.sentenceId "${raw.sentenceId}" !== sourceTargetId "${envelope.sourceTargetId}".`;
    }
  }
  if (envelope.schedulerKind === 'fsrs45-bunsho') {
    if (envelope.entity.domain !== 'grammar' || envelope.entity.kind !== 'grammar-target') {
      return `Invalid entity "${envelope.entity.domain}/${envelope.entity.kind}" for fsrs45-bunsho.`;
    }
    const raw = envelope.rawState as Partial<GrammarReviewRecord> | null | undefined;
    if (raw && typeof raw.grammarId === 'string' && raw.grammarId !== envelope.sourceTargetId) {
      return `Raw-state identity mismatch: rawState.grammarId "${raw.grammarId}" !== sourceTargetId "${envelope.sourceTargetId}".`;
    }
  }
  if (envelope.suspended) {
    return 'Target is suspended; resume before scheduling a review transition.';
  }
  if (rating !== undefined && !VALID_REVIEW_RATINGS.has(String(rating))) {
    return `Invalid review rating "${String(rating)}"; expected again | hard | good | easy.`;
  }
  if (evidence) {
    const decision = evaluateEvidencePolicy(evidence);
    if (!decision.authorizesSchedulerUpdate) {
      return `Evidence rejected by Bunshō domain policy: ${decision.reason}`;
    }
    if (evidence.entity.id !== envelope.sourceTargetId) {
      return `Evidence target "${evidence.entity.id}" does not match envelope target "${envelope.sourceTargetId}".`;
    }
  }
  return null;
}

export const BUNSHO_SM2_CONFIG_ID = 'bunsho-sm2-v1' as const;
export const BUNSHO_FSRS45_CONFIG_ID = 'bunsho-fsrs45-default17-r90' as const;

export const BUNSHO_SCHEDULER_PROFILES = {
  sentence: {
    schedulerKind: 'sm2-bunsho' as const,
    schedulerConfigId: BUNSHO_SM2_CONFIG_ID,
    duePrecision: 'local-date' as const,
    ability: 'sentence-recall',
    parameters: {
      defaultEaseFactor: 2.5,
      minEaseFactor: 1.3,
      hardEaseDelta: -0.15,
      againEaseDelta: -0.2,
      easyEaseDelta: 0.15,
      leechLapseThreshold: 4,
    },
  },
  grammar: {
    schedulerKind: 'fsrs45-bunsho' as const,
    schedulerConfigId: BUNSHO_FSRS45_CONFIG_ID,
    duePrecision: 'local-date' as const,
    ability: 'grammar-recall',
    parameters: {
      algorithm: 'fsrs-4.5',
      requestRetention: FSRS_REQUEST_RETENTION,
      maxIntervalDays: FSRS_MAX_INTERVAL_DAYS,
      weights: [...FSRS_4_5_PARAMS],
    },
  },
} as const;

export function makeSentenceTargetKey(sentenceId: string): string {
  return `bunsho:sm2-bunsho:sentence:${sentenceId}`;
}

export function makeGrammarTargetKey(grammarId: string): string {
  return `bunsho:fsrs45-bunsho:grammar:${grammarId}`;
}

export function sentenceRecordToEnvelope(
  record: SentenceReviewRecord,
  options?: { isMined?: boolean }
): ReviewTargetEnvelope {
  const isMined = Boolean(options?.isMined);
  return {
    targetKey: makeSentenceTargetKey(record.sentenceId),
    sourceApp: 'bunsho',
    sourceTargetId: record.sentenceId,
    entity: isMined
      ? { domain: 'personal', kind: 'personal-item', id: record.sentenceId }
      : { domain: 'sentence', kind: 'sentence', id: record.sentenceId },
    ability: 'sentence-recall',
    schedulerKind: 'sm2-bunsho',
    schedulerConfigId: BUNSHO_SM2_CONFIG_ID,
    due: record.dueDate
      ? { precision: 'local-date', dueDate: record.dueDate }
      : { precision: 'unscheduled' },
    suspended: Boolean(record.suspended),
    rawState: record,
  };
}

export function grammarRecordToEnvelope(record: GrammarReviewRecord): ReviewTargetEnvelope {
  return {
    targetKey: makeGrammarTargetKey(record.grammarId),
    sourceApp: 'bunsho',
    sourceTargetId: record.grammarId,
    entity: { domain: 'grammar', kind: 'grammar-target', id: record.grammarId },
    ability: 'grammar-recall',
    schedulerKind: 'fsrs45-bunsho',
    schedulerConfigId: BUNSHO_FSRS45_CONFIG_ID,
    due: record.dueDate
      ? { precision: 'local-date', dueDate: record.dueDate }
      : { precision: 'unscheduled' },
    suspended: Boolean(record.suspended),
    rawState: record,
  };
}

/**
 * 1. Read all existing Bunshō memory targets (canonical sentences, active mined sentences,
 *    and grammar targets) into lossless `ReviewTargetEnvelope`s preserving `rawState`.
 */
export function readReviewTargets(state: PersistedAppState): ReviewTargetEnvelope[] {
  const envelopes: ReviewTargetEnvelope[] = [];
  const minedIds = new Set((state.minedSentences || []).map((m) => m.id));

  for (const record of Object.values(state.records || {})) {
    envelopes.push(
      sentenceRecordToEnvelope(record, { isMined: minedIds.has(record.sentenceId) })
    );
  }

  for (const gRecord of Object.values(state.grammarRecords || {})) {
    envelopes.push(grammarRecordToEnvelope(gRecord));
  }

  return envelopes;
}

/**
 * 2. Determine due status using Bunshō's exact local-date due semantics.
 */
export function isTargetDue(
  envelope: ReviewTargetEnvelope,
  asOfLocalDate: string = getLocalDateString()
): boolean {
  if (envelope.sourceApp !== 'bunsho' || envelope.suspended) {
    return false;
  }
  if (envelope.due.precision === 'unscheduled') {
    return false;
  }
  if (envelope.schedulerKind === 'sm2-bunsho') {
    const raw = envelope.rawState as SentenceReviewRecord | undefined;
    if (raw && typeof raw.dueDate === 'string') {
      return isSentenceDue(raw, asOfLocalDate);
    }
    return envelope.due.precision === 'local-date' && envelope.due.dueDate <= asOfLocalDate;
  }
  if (envelope.schedulerKind === 'fsrs45-bunsho') {
    const raw = envelope.rawState as GrammarReviewRecord | undefined;
    if (raw && typeof raw.dueDate === 'string') {
      return isGrammarDue(raw, asOfLocalDate);
    }
    return envelope.due.precision === 'local-date' && envelope.due.dueDate <= asOfLocalDate;
  }
  return false;
}

/**
 * 3. Construct a typed host-compatible review request for a target envelope.
 */
export function buildReviewRequest(
  envelope: ReviewTargetEnvelope,
  rating: ReviewRating,
  options?: { reviewedAtLocalDate?: string; eventId?: string }
): ReviewRequest {
  return {
    targetKey: envelope.targetKey,
    sourceApp: envelope.sourceApp,
    sourceTargetId: envelope.sourceTargetId,
    entity: envelope.entity,
    schedulerKind: envelope.schedulerKind,
    rating,
    reviewedAtLocalDate: options?.reviewedAtLocalDate || getLocalDateString(),
    eventId: options?.eventId,
  };
}

/**
 * 4. Preview review intervals across all four ratings (again / hard / good / easy)
 *    using Bunshō's exact underlying SM-2 or FSRS-4.5 scheduler.
 */
export function previewReviewIntervals(
  envelope: ReviewTargetEnvelope,
  asOfLocalDate: string = getLocalDateString(),
  lang: UiLanguage = 'en'
): ReviewIntervalPreview {
  if (envelope.schedulerKind === 'sm2-bunsho') {
    const raw = envelope.rawState as SentenceReviewRecord | undefined;
    return getGradeIntervalPreview(raw, asOfLocalDate, lang);
  }
  if (envelope.schedulerKind === 'fsrs45-bunsho') {
    const raw = envelope.rawState as GrammarReviewRecord | undefined;
    return getGrammarFsrsIntervalPreview(raw, asOfLocalDate, lang);
  }
  throw new Error(
    `Unsupported schedulerKind "${envelope.schedulerKind}" in Bunshō scheduler adapter (never convert across incompatible schedulers).`
  );
}

/**
 * 5. Apply an eligible review transition while preserving exact scheduler math,
 *    idempotency (`eventId`), suspended state, and emitting a standardized `LearningEvidenceEvent`.
 */
export function applyReviewTransition(
  envelope: ReviewTargetEnvelope,
  rating: ReviewRating,
  options?: {
    reviewedAtLocalDate?: string;
    eventId?: string;
    assisted?: boolean;
    assistanceReasons?: string[];
    unitId?: string;
    sessionId?: string;
    expectedTargetId?: string;
    evidence?: LearningEvidenceEvent;
  }
): ReviewTransitionResult {
  const validationErr = validateLegacyReviewEnvelope(envelope, rating, options?.evidence);
  if (validationErr) {
    return {
      applied: false,
      reason: validationErr,
      nextEnvelope: envelope,
      nextRawState: envelope.rawState,
    };
  }

  if (options?.expectedTargetId && options.expectedTargetId !== envelope.sourceTargetId) {
    return {
      applied: false,
      reason: `Refused cross-target transition: expected "${options.expectedTargetId}", received "${envelope.sourceTargetId}".`,
      nextEnvelope: envelope,
      nextRawState: envelope.rawState,
    };
  }

  const today = options?.reviewedAtLocalDate || getLocalDateString();
  const assisted = Boolean(
    options?.assisted || (options?.assistanceReasons && options.assistanceReasons.length > 0)
  );

  // §9 Policy: Assisted / reference-compromised attempts record evidence without mutating independent recall SRS
  if (assisted) {
    const evidenceEvent =
      envelope.schedulerKind === 'sm2-bunsho'
        ? adaptSentenceReviewToEvidence({
            sentenceId: envelope.sourceTargetId,
            isMined: envelope.entity.domain === 'personal',
            rating: rating as ReviewGrade,
            assisted: true,
            assistanceReasons: options?.assistanceReasons || ['assisted'],
            unitId: options?.unitId,
            sessionId: options?.sessionId,
            eventId: options?.eventId,
          })
        : adaptGrammarReviewToEvidence({
            grammarId: envelope.sourceTargetId,
            rating: rating as ReviewGrade,
            assisted: true,
            assistanceReasons: options?.assistanceReasons || ['assisted'],
            unitId: options?.unitId,
            sessionId: options?.sessionId,
            eventId: options?.eventId,
          });
    return {
      applied: false,
      reason: 'Assisted attempt recorded as evidence only; independent SRS schedule preserved.',
      nextEnvelope: envelope,
      nextRawState: envelope.rawState,
      evidenceEvent,
    };
  }

  if (envelope.schedulerKind === 'sm2-bunsho') {
    const prev = envelope.rawState as SentenceReviewRecord | undefined;
    if (options?.eventId && prev?.lastEventId === options.eventId) {
      return {
        applied: false,
        reason: `Duplicate eventId "${options.eventId}" ignored (idempotent).`,
        nextEnvelope: envelope,
        nextRawState: prev,
      };
    }
    const nextRecord = scheduleSentenceReview(
      prev,
      envelope.sourceTargetId,
      rating as ReviewGrade,
      today,
      options?.eventId
    );
    const nextEnvelope = sentenceRecordToEnvelope(nextRecord, {
      isMined: envelope.entity.domain === 'personal',
    });
    const evidenceEvent = adaptSentenceReviewToEvidence({
      sentenceId: envelope.sourceTargetId,
      isMined: envelope.entity.domain === 'personal',
      rating: rating as ReviewGrade,
      unitId: options?.unitId,
      sessionId: options?.sessionId,
      eventId: options?.eventId,
    });
    return {
      applied: true,
      nextEnvelope,
      nextRawState: nextRecord,
      evidenceEvent,
    };
  }

  if (envelope.schedulerKind === 'fsrs45-bunsho') {
    const prev = envelope.rawState as GrammarReviewRecord | undefined;
    if (options?.eventId && prev?.lastEventId === options.eventId) {
      return {
        applied: false,
        reason: `Duplicate eventId "${options.eventId}" ignored (idempotent).`,
        nextEnvelope: envelope,
        nextRawState: prev,
      };
    }
    const nextRecord = scheduleGrammarFsrs(
      prev,
      envelope.sourceTargetId,
      rating as ReviewGrade,
      today,
      options?.eventId
    );
    const nextEnvelope = grammarRecordToEnvelope(nextRecord);
    const evidenceEvent = adaptGrammarReviewToEvidence({
      grammarId: envelope.sourceTargetId,
      rating: rating as ReviewGrade,
      unitId: options?.unitId,
      sessionId: options?.sessionId,
      eventId: options?.eventId,
    });
    return {
      applied: true,
      nextEnvelope,
      nextRawState: nextRecord,
      evidenceEvent,
    };
  }

  return {
    applied: false,
    reason: `Unsupported schedulerKind "${envelope.schedulerKind}" in Bunshō adapter.`,
    nextEnvelope: envelope,
    nextRawState: envelope.rawState,
  };
}

/**
 * 6. Pure state-level transition helper decoupled from `localStorage` (§8).
 *    Verifies that the supplied envelope corresponds to the current authoritative
 *    record in `state` before applying a transition, refusing unrelated or stale targets.
 *
 *    NOTE: `lastEventId` and bounded `committedReviewEventIds` (500) do NOT provide
 *    unlimited historical idempotency; the unified host must enforce a persistent
 *    event ledger and revision checks.
 */
export function applyReviewTransitionToState(
  state: PersistedAppState,
  envelope: ReviewTargetEnvelope,
  rating: ReviewRating,
  options?: {
    reviewedAtLocalDate?: string;
    eventId?: string;
    assisted?: boolean;
    assistanceReasons?: string[];
    unitId?: string;
    sessionId?: string;
    expectedTargetId?: string;
    evidence?: LearningEvidenceEvent;
  }
): {
  state: PersistedAppState;
  transition: ReviewTransitionResult;
} {
  if (
    options?.eventId &&
    Array.isArray(state.committedReviewEventIds) &&
    state.committedReviewEventIds.includes(options.eventId)
  ) {
    return {
      state,
      transition: {
        applied: false,
        reason: `Duplicate eventId "${options.eventId}" already committed in state.`,
        nextEnvelope: envelope,
        nextRawState: envelope.rawState,
      },
    };
  }

  // §8: Reconcile supplied envelope against the authoritative persisted record in state
  if (envelope.schedulerKind === 'sm2-bunsho') {
    const authRec = state.records?.[envelope.sourceTargetId];
    if (authRec) {
      if (authRec.suspended) {
        return {
          state,
          transition: {
            applied: false,
            reason: `Authoritative sentence record "${envelope.sourceTargetId}" is suspended in state.`,
            nextEnvelope: envelope,
            nextRawState: authRec,
          },
        };
      }
      const supplied = envelope.rawState as Partial<SentenceReviewRecord> | null | undefined;
      if (
        supplied &&
        ((supplied.sentenceId !== undefined && supplied.sentenceId !== authRec.sentenceId) ||
          (supplied.dueDate !== undefined && supplied.dueDate !== authRec.dueDate) ||
          (supplied.totalReviews !== undefined && supplied.totalReviews !== authRec.totalReviews) ||
          (supplied.repetitions !== undefined && supplied.repetitions !== authRec.repetitions))
      ) {
        return {
          state,
          transition: {
            applied: false,
            reason: `Supplied envelope rawState does not match authoritative sentence record "${envelope.sourceTargetId}" in state (stale or mismatched target).`,
            nextEnvelope: envelope,
            nextRawState: authRec,
          },
        };
      }
    }
  } else if (envelope.schedulerKind === 'fsrs45-bunsho') {
    const authRec = state.grammarRecords?.[envelope.sourceTargetId];
    if (authRec) {
      if (authRec.suspended) {
        return {
          state,
          transition: {
            applied: false,
            reason: `Authoritative grammar record "${envelope.sourceTargetId}" is suspended in state.`,
            nextEnvelope: envelope,
            nextRawState: authRec,
          },
        };
      }
      const supplied = envelope.rawState as Partial<GrammarReviewRecord> | null | undefined;
      if (
        supplied &&
        ((supplied.grammarId !== undefined && supplied.grammarId !== authRec.grammarId) ||
          (supplied.dueDate !== undefined && supplied.dueDate !== authRec.dueDate) ||
          (supplied.totalReviews !== undefined && supplied.totalReviews !== authRec.totalReviews))
      ) {
        return {
          state,
          transition: {
            applied: false,
            reason: `Supplied envelope rawState does not match authoritative grammar record "${envelope.sourceTargetId}" in state (stale or mismatched target).`,
            nextEnvelope: envelope,
            nextRawState: authRec,
          },
        };
      }
    }
  }

  const transition = applyReviewTransition(envelope, rating, options);
  if (!transition.applied) {
    return { state, transition };
  }

  const nextCommitted = options?.eventId
    ? [...(state.committedReviewEventIds || []), options.eventId].slice(-500)
    : state.committedReviewEventIds;

  if (envelope.schedulerKind === 'sm2-bunsho') {
    const nextRecord = transition.nextRawState as SentenceReviewRecord;
    return {
      state: {
        ...state,
        records: {
          ...state.records,
          [nextRecord.sentenceId]: nextRecord,
        },
        committedReviewEventIds: nextCommitted,
      },
      transition,
    };
  }

  if (envelope.schedulerKind === 'fsrs45-bunsho') {
    const nextRecord = transition.nextRawState as GrammarReviewRecord;
    return {
      state: {
        ...state,
        grammarRecords: {
          ...state.grammarRecords,
          [nextRecord.grammarId]: nextRecord,
        },
        committedReviewEventIds: nextCommitted,
      },
      transition,
    };
  }

  return { state, transition };
}

/**
 * 7. Locate an existing target by `targetKey` inside `PersistedAppState` and apply a pure review transition.
 */
export function reviewExactTarget(
  state: PersistedAppState,
  targetKey: string,
  rating: ReviewRating,
  options?: {
    reviewedAtLocalDate?: string;
    eventId?: string;
    assisted?: boolean;
    assistanceReasons?: string[];
    unitId?: string;
    sessionId?: string;
  }
): {
  state: PersistedAppState;
  transition: ReviewTransitionResult;
} {
  const envelope = readReviewTargets(state).find((t) => t.targetKey === targetKey);
  if (!envelope) {
    return {
      state,
      transition: {
        applied: false,
        reason: `Target "${targetKey}" was not found in Bunshō state.`,
        nextEnvelope: {
          targetKey,
          sourceApp: 'bunsho',
          sourceTargetId: targetKey,
          entity: { domain: 'sentence', kind: 'sentence', id: targetKey },
          ability: 'sentence-recall',
          schedulerKind: 'sm2-bunsho',
          schedulerConfigId: BUNSHO_SM2_CONFIG_ID,
          due: { precision: 'unscheduled' },
          suspended: false,
          rawState: null,
        },
        nextRawState: null,
      },
    };
  }
  return applyReviewTransitionToState(state, envelope, rating, options);
}

export interface BunshoSchedulerAdapter {
  readonly profiles: typeof BUNSHO_SCHEDULER_PROFILES;
  readonly idempotencyLimitationNotice: typeof BUNSHO_IDEMPOTENCY_LIMITATION_NOTICE;
  validateEnvelope: typeof validateLegacyReviewEnvelope;
  readReviewTargets: typeof readReviewTargets;
  isTargetDue: typeof isTargetDue;
  buildReviewRequest: typeof buildReviewRequest;
  previewReviewIntervals: typeof previewReviewIntervals;
  applyReviewTransition: typeof applyReviewTransition;
  applyReviewTransitionToState: typeof applyReviewTransitionToState;
  reviewExactTarget: typeof reviewExactTarget;
}

export function createBunshoSchedulerAdapter(): BunshoSchedulerAdapter {
  return {
    profiles: BUNSHO_SCHEDULER_PROFILES,
    idempotencyLimitationNotice: BUNSHO_IDEMPOTENCY_LIMITATION_NOTICE,
    validateEnvelope: validateLegacyReviewEnvelope,
    readReviewTargets,
    isTargetDue,
    buildReviewRequest,
    previewReviewIntervals,
    applyReviewTransition,
    applyReviewTransitionToState,
    reviewExactTarget,
  };
}
