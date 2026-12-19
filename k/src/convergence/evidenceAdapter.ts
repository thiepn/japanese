/**
 * Kotoba Evidence & Domain Evaluation Interoperability Adapter
 *
 * Implements Section 9 of Common Pre-Convergence Contract V1.0:
 *  - Converts Kotoba's ReviewEvent and ExerciseAttempt records into canonical
 *    LearningEvidenceEvent envelopes without weakening Kotoba's evidence policy.
 *  - Explicitly captures assistance reasons (dictionary lookup, audio reading leak,
 *    hints, stroke guide, answer reveal, same-session leakage).
 *  - Bridges incoming unified companion signals so passive exposure from Foundations
 *    or Bunsho NEVER updates Kotoba FSRS scheduling.
 */

import type {
  EntityRef,
  EvidenceClass as UnifiedEvidenceClass,
  LearningEvidenceEvent,
  LexicalSenseRef,
} from '../contracts/unifiedContract';
import type {
  AssistanceFlags,
  CompanionBookmarkRequest,
  CompanionExposureRecord,
  EvidenceClass as KotobaEvidenceClass,
  ExerciseAttempt,
  FSRSRatingName,
  MemoryTarget,
  ReviewEvent,
  TargetAbility,
} from '../types/learner';
import type { ExerciseFamily } from '../types/study';
import {
  classifyExerciseEvidence,
  type EvidencePolicyResult,
} from '../engine/evidence';
import {
  ingestCompanionModuleEvent,
  type CompanionEventIngestionOptions,
  type CompanionEventIngestionResult,
} from '../contracts/ecosystemContract';
import { toLocalDateString } from '../engine/fsrsEngine';

export const KOTOBA_EVIDENCE_POLICY_VERSION = 'kotoba-evidence-v2.0';

function getLocalTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function extractAssistanceReasons(
  flags?: AssistanceFlags,
  hintUsed?: string,
  hintDisclosedAnswer?: boolean,
  recentRelatedExposure?: boolean
): { assisted: boolean; reasons: string[] } {
  const reasons: string[] = [];
  if (flags?.openedDictionary) reasons.push('opened-dictionary');
  if (flags?.playedReadingAudio) reasons.push('played-reading-audio');
  if (flags?.usedHint || hintUsed) reasons.push('used-hint');
  if (flags?.disclosedAnswer || hintDisclosedAnswer) reasons.push('disclosed-answer');
  if (flags?.revealedAnswer) reasons.push('revealed-answer');
  if (flags?.showedStrokeGuide) reasons.push('showed-stroke-guide');
  if (recentRelatedExposure) reasons.push('recent-related-exposure');
  return { assisted: reasons.length > 0, reasons };
}

/**
 * Lossless mapping from Kotoba's structured exercise family + evidence class + assistance
 * to the 12-member Common Pre-Convergence EvidenceClass union.
 */
export function mapKotobaToUnifiedEvidenceClass(params: {
  kotobaClass?: KotobaEvidenceClass;
  exerciseFamily?: string;
  evaluationMethod?: string;
  assisted?: boolean;
  practiceOnly?: boolean;
}): UnifiedEvidenceClass {
  const { kotobaClass, exerciseFamily, evaluationMethod, assisted, practiceOnly } = params;

  if (exerciseFamily === 'unseen-compound-inference') return 'inference';
  if (exerciseFamily === 'spoken-self-assess' || evaluationMethod === 'self-assessed') {
    return 'self-assessment';
  }
  if (exerciseFamily === 'sentence-cloze' || exerciseFamily === 'collocation-mc') {
    return assisted ? 'assisted-practice' : 'contextual-transfer';
  }
  if (exerciseFamily === 'vocab-discover') return 'exposure';

  if (kotobaClass === 'handwriting') return 'handwriting';
  if (kotobaClass === 'listening') return 'listening';
  if (kotobaClass === 'exposure') return 'exposure';
  if (kotobaClass === 'production') {
    return assisted || practiceOnly ? 'assisted-practice' : 'independent-production';
  }
  if (kotobaClass === 'active-recall') {
    return assisted || practiceOnly ? 'assisted-practice' : 'independent-recall';
  }
  if (kotobaClass === 'recognition') {
    return assisted ? 'assisted-practice' : 'recognition';
  }

  return practiceOnly ? 'assisted-practice' : 'non-learning';
}

export function buildEntityRefForTarget(
  entityType: 'lexeme' | 'kanji',
  entityId: string
): EntityRef {
  return {
    domain: 'lexical',
    kind: entityType === 'kanji' ? 'kanji' : 'lexeme',
    id: entityId,
  };
}

/**
 * Converts a persisted Kotoba ReviewEvent (+ optional MemoryTarget metadata) into
 * a canonical LearningEvidenceEvent envelope.
 */
export function toUnifiedLearningEvidenceEvent(
  reviewEvent: ReviewEvent,
  target?: Pick<MemoryTarget, 'entityType' | 'entityId' | 'senseIndex' | 'senseKind'>,
  options?: {
    sourceModule?: string;
    senseKind?: 'curated' | 'reference-aggregate';
    timezone?: string;
  }
): LearningEvidenceEvent {
  // Parse fallback entity identity from deterministic targetId (mt:<entityId>:s<N>:<ability> or mt:<kanjiId>:<ability>)
  let entityType: 'lexeme' | 'kanji' = target?.entityType || 'lexeme';
  let entityId = target?.entityId || '';
  let senseIndex = target?.senseIndex;

  if (!entityId && reviewEvent.targetId.startsWith('mt:')) {
    const parts = reviewEvent.targetId.split(':');
    if (reviewEvent.targetId.includes('kanji:')) {
      entityType = 'kanji';
      entityId = `${parts[1]}:${parts[2]}`;
    } else if (parts.length >= 5) {
      entityType = 'lexeme';
      entityId = parts.slice(1, parts.length - 2).join(':');
      const sensePart = parts[parts.length - 2];
      if (sensePart?.startsWith('s')) {
        const parsed = Number(sensePart.slice(1));
        if (Number.isFinite(parsed)) senseIndex = parsed;
      }
    }
  }

  const assistance = extractAssistanceReasons(
    reviewEvent.assistanceFlags,
    reviewEvent.hintUsed,
    reviewEvent.hintDisclosedAnswer,
    reviewEvent.recentRelatedExposure
  );

  const evidenceClass = mapKotobaToUnifiedEvidenceClass({
    kotobaClass: reviewEvent.evidenceClass,
    exerciseFamily: reviewEvent.exerciseFamily,
    evaluationMethod: reviewEvent.evaluationMethod,
    assisted: assistance.assisted || reviewEvent.countsAsIndependent === false,
  });

  const senseRef: LexicalSenseRef | undefined =
    entityType === 'lexeme' && senseIndex !== undefined
      ? {
          lexemeId: entityId,
          senseIndex: senseIndex,
          contentVersion: reviewEvent.contentVersion,
          senseKind: target?.senseKind || options?.senseKind || 'curated',
        }
      : undefined;

  return {
    eventId: reviewEvent.eventId,
    sourceApp: 'kotoba',
    sourceModule: options?.sourceModule || 'kotoba-study-session',
    sessionId: reviewEvent.sessionId,
    exerciseId: `${reviewEvent.sessionId}:${reviewEvent.exerciseFamily}:${reviewEvent.eventId}`,
    occurredAt: reviewEvent.timestamp,
    localDate: reviewEvent.localDate,
    timezone: options?.timezone || getLocalTimezone(),
    entity: buildEntityRefForTarget(entityType, entityId),
    sourceTargetId: reviewEvent.targetId,
    senseRef,
    ability: reviewEvent.testedAbility,
    evidenceClass,
    evaluationMethod: reviewEvent.evaluationMethod,
    outcome: reviewEvent.outcome,
    assistance,
    contentVersion: reviewEvent.contentVersion,
    policyVersion: KOTOBA_EVIDENCE_POLICY_VERSION,
  };
}

/**
 * Converts a non-scheduled or practice ExerciseAttempt into a LearningEvidenceEvent envelope.
 */
export function attemptToUnifiedLearningEvidenceEvent(
  attempt: ExerciseAttempt,
  options?: {
    contentVersion?: string;
    sourceModule?: string;
    timezone?: string;
  }
): LearningEvidenceEvent {
  const assistance = extractAssistanceReasons(attempt.assistanceFlags, attempt.hintUsed, false, false);
  const evidenceClass = mapKotobaToUnifiedEvidenceClass({
    kotobaClass: attempt.evidenceClass,
    exerciseFamily: attempt.exerciseFamily,
    assisted: assistance.assisted,
    practiceOnly: !attempt.scheduledEligible,
  });
  const contentVersion = options?.contentVersion || '2026.12.4';

  return {
    eventId: attempt.id,
    sourceApp: 'kotoba',
    sourceModule: options?.sourceModule || 'kotoba-practice',
    sessionId: attempt.sessionId,
    exerciseId: `${attempt.sessionId}:${attempt.exerciseFamily}:${attempt.id}`,
    occurredAt: attempt.timestamp,
    localDate: attempt.localDate,
    timezone: options?.timezone || getLocalTimezone(),
    entity: buildEntityRefForTarget(attempt.entityType, attempt.entityId),
    ability: attempt.testedAbility,
    evidenceClass,
    evaluationMethod: attempt.exerciseFamily,
    outcome: attempt.outcome,
    assistance,
    contentVersion,
    policyVersion: KOTOBA_EVIDENCE_POLICY_VERSION,
  };
}

/**
 * Runs Kotoba's authoritative evidence policy gate and emits a unified LearningEvidenceEvent
 * alongside the exact EvidencePolicyResult. Only this authoritative domain policy may authorize
 * a Kotoba FSRS scheduler update.
 */
export function classifyAndBuildUnifiedEvidence(params: {
  eventId: string;
  sessionId: string;
  exerciseId: string;
  sourceModule?: string;
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  sourceTargetId?: string;
  senseIndex?: number;
  senseKind?: 'curated' | 'reference-aggregate';
  family: ExerciseFamily;
  testedAbility: TargetAbility;
  evaluationMethod: string;
  outcome: 'correct' | 'assisted' | 'incorrect' | 'revealed' | 'skipped' | 'uncertain';
  hintDisclosedAnswer: boolean;
  recentRelatedExposure: boolean;
  practiceOnly: boolean;
  requestedRating?: FSRSRatingName;
  assistance?: AssistanceFlags;
  hintUsed?: string;
  isNewTargetEnrollment?: boolean;
  contentVersion: string;
  occurredAt?: Date;
  timezone?: string;
}): { policy: EvidencePolicyResult; event: LearningEvidenceEvent } {
  const now = params.occurredAt || new Date();
  const policy = classifyExerciseEvidence({
    family: params.family,
    testedAbility: params.testedAbility,
    outcome: params.outcome,
    hintDisclosedAnswer: params.hintDisclosedAnswer,
    recentRelatedExposure: params.recentRelatedExposure,
    practiceOnly: params.practiceOnly,
    requestedRating: params.requestedRating,
    assistance: params.assistance,
    isNewTargetEnrollment: params.isNewTargetEnrollment,
  });

  const assistance = extractAssistanceReasons(
    params.assistance,
    params.hintUsed,
    params.hintDisclosedAnswer,
    params.recentRelatedExposure
  );

  const unifiedClass = mapKotobaToUnifiedEvidenceClass({
    kotobaClass: policy.evidenceClass,
    exerciseFamily: params.family,
    evaluationMethod: params.evaluationMethod,
    assisted: assistance.assisted || !policy.countsAsIndependent,
    practiceOnly: params.practiceOnly || !policy.scheduledEligible,
  });

  const senseRef: LexicalSenseRef | undefined =
    params.entityType === 'lexeme' && params.senseIndex !== undefined
      ? {
          lexemeId: params.entityId,
          senseIndex: params.senseIndex,
          contentVersion: params.contentVersion,
          senseKind: params.senseKind || 'curated',
        }
      : undefined;

  const event: LearningEvidenceEvent = {
    eventId: params.eventId,
    sourceApp: 'kotoba',
    sourceModule: params.sourceModule || 'kotoba-study-session',
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt: now.toISOString(),
    localDate: toLocalDateString(now),
    timezone: params.timezone || getLocalTimezone(),
    entity: buildEntityRefForTarget(params.entityType, params.entityId),
    sourceTargetId: params.sourceTargetId,
    senseRef,
    ability: params.testedAbility,
    evidenceClass: unifiedClass,
    evaluationMethod: params.evaluationMethod,
    outcome: params.outcome,
    assistance,
    contentVersion: params.contentVersion,
    policyVersion: KOTOBA_EVIDENCE_POLICY_VERSION,
  };

  return { policy, event };
}

/**
 * Ingests an external LearningEvidenceEvent emitted by Foundations or Bunsho.
 * Enforces the non-negotiable boundary: external passive encounters and grammar
 * sentence production NEVER mutate Kotoba's FSRS memory schedules.
 */
export function ingestUnifiedCompanionSignal(
  event: LearningEvidenceEvent,
  existingTarget: MemoryTarget | undefined,
  options?: CompanionEventIngestionOptions
): CompanionEventIngestionResult {
  const sourceModule = event.sourceModule || event.sourceApp;
  if (event.sourceApp === 'kotoba') {
    return {
      accepted: false,
      status: 'rejected-invalid-event',
      deduplicated: false,
      bookmarkRequested: false,
      sourceModule,
      recordedEvidenceKind: 'exposure',
      mutatedFSRSSchedule: false,
      updatedTarget: null,
      exposureRecord: null,
      bookmarkRequest: null,
      reason: 'Companion ingestion endpoint only accepts external Foundations or Bunsho events.',
    };
  }
  if (['candidate','ambiguous','unresolved','unavailable'].includes(String((event as import('../../../t/src/convergence/sharedContract').LearningEvidenceEvent).metadata?.resolution)) || !event.eventId?.trim() || (event.entity.kind==='lexeme' ? !/^lex:jmdict:\d+$/.test(event.entity.id) : !event.entity.id.startsWith('kanji:')) ||
    (event.senseRef && (event.entity.kind!=='lexeme'||event.senseRef.lexemeId!==event.entity.id||!Number.isInteger(event.senseRef.senseIndex)||event.senseRef.senseIndex<0||event.senseRef.contentVersion!==event.contentVersion)) ||
    (event.sourceTargetId && event.sourceTargetId!==existingTarget?.id) ||
    (existingTarget && (existingTarget.entityId!==event.entity.id || existingTarget.entityType!==event.entity.kind ||
      (event.senseRef && (existingTarget.senseIndex!==event.senseRef.senseIndex||existingTarget.senseKind!==event.senseRef.senseKind)))) ||
    event.entity.domain !== 'lexical' || (event.entity.kind !== 'lexeme' && event.entity.kind !== 'kanji')) {
    return {
      accepted: false,
      status: 'rejected-entity-mismatch',
      deduplicated: false,
      bookmarkRequested: false,
      sourceModule,
      recordedEvidenceKind: 'exposure',
      mutatedFSRSSchedule: false,
      updatedTarget: null,
      exposureRecord: null,
      bookmarkRequest: null,
      reason: `Ignored non-lexical entity (${event.entity.domain}:${event.entity.kind}).`,
    };
  }

  const signalKind =
    event.sourceApp === 'bunsho' ? 'grammar-sentence-exposure' : 'reading-encounter';

  return ingestCompanionModuleEvent(
    {
      eventId: event.eventId,
      sourceApp: event.sourceApp,
      sourceModule,
      timestamp: event.occurredAt,
      entityType: event.entity.kind,
      entityId: event.entity.id,
      senseIndex: event.senseRef?.senseIndex,
      signalKind,
    },
    existingTarget,
    options
  );
}

export interface CompanionLedgerState {
  exposureLedger: CompanionExposureRecord[];
  bookmarkRequests: CompanionBookmarkRequest[];
  readingEncounterCounts: Record<string, number>;
}

/**
 * Applies a companion ingestion outcome to Kotoba's persistent non-FSRS exposure & bookmark ledgers
 * with strict eventId deduplication. Never creates or mutates FSRS memoryTargets.
 */
export function applyCompanionIngestionToLedger(
  result: CompanionEventIngestionResult,
  ledger: CompanionLedgerState
): CompanionLedgerState {
  if (!result.accepted || result.deduplicated) {
    return ledger;
  }

  const nextExposureLedger = [...ledger.exposureLedger];
  const nextBookmarks = [...ledger.bookmarkRequests];
  const nextCounts = { ...ledger.readingEncounterCounts };

  if (result.exposureRecord) {
    const exists = nextExposureLedger.some((r) => r.eventId === result.exposureRecord!.eventId);
    if (!exists) {
      nextExposureLedger.push(result.exposureRecord);
      nextCounts[result.exposureRecord.entityId] =
        (nextCounts[result.exposureRecord.entityId] || 0) + 1;
    }
  }

  if (result.bookmarkRequest) {
    const exists = nextBookmarks.some((b) => b.eventId === result.bookmarkRequest!.eventId);
    if (!exists) {
      nextBookmarks.push(result.bookmarkRequest);
    }
  }

  return {
    exposureLedger: nextExposureLedger,
    bookmarkRequests: nextBookmarks,
    readingEncounterCounts: nextCounts,
  };
}


