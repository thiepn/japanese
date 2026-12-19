/**
 * Evidence compatibility adapter (Common Pre-Convergence Contract V1.0.1 Sections 5, 7, 8).
 *
 * Converts Foundations review events and attempt evidence into interoperable
 * LearningEvidenceEvent transport envelopes while strictly enforcing:
 * - LearningEvidenceEvent is a transport envelope, NOT automatic authorization to mutate a scheduler.
 * - `eligibleForScheduling` and `appliedToSchedule` are optional descriptive metadata only.
 * - Exposure/discovery, reference lookup, or passive encounters never establish independent mastery.
 * - Recognition (multiple-choice) is distinct from independent recall/production.
 * - Historical records missing genuine `exerciseId`, `sessionId`, or valid timestamps are NOT
 *   fabricated; they remain verbatim in `originalBundle` and are explicitly reported as excluded
 *   from qualified shared evidence events.
 * - New events and exposure events use deterministic occurrence-bound IDs so remounts/reruns
 *   never duplicate exposure while distinct occurrences always receive distinct IDs.
 */

import { CURRICULUM_VERSION } from '../data/kanaInventory';
import type {
  AttemptEvidence,
  EvaluationOutcome,
  ExerciseFamily,
  FsrsRatingValue,
  ReviewEvent,
  TargetSkill,
} from '../domain/types';
import { toLocalDateKey } from '../engine/fsrsEngine';
import {
  FOUNDATIONS_SOURCE_APP,
  makeKanaEntityRef,
  serializeEntityRef,
  type EntityRef,
  type EvidenceClass,
  type FoundationsEvidenceFacet,
  type LearningEvidenceEvent,
  type ReviewRating,
} from './contracts';

export const FOUNDATIONS_EVIDENCE_POLICY_VERSION = '1.0.0' as const;

export interface FoundationsAbilityMappingEntry {
  ability: TargetSkill;
  entityDomain: 'foundations';
  entityKind: 'kana';
  defaultEvidenceClass: EvidenceClass;
  defaultFacet: FoundationsEvidenceFacet;
  establishesIndependentMastery: boolean;
  description: string;
}

/**
 * Authoritative mapping of Foundations' 5 kana abilities onto shared external
 * Domain/EntityKind and EvidenceClass semantics without inventing unsupported targets.
 */
export const FOUNDATIONS_ABILITY_MAPPING: readonly FoundationsAbilityMappingEntry[] = [
  {
    ability: 'recognition',
    entityDomain: 'foundations',
    entityKind: 'kana',
    defaultEvidenceClass: 'recognition',
    defaultFacet: 'visual_recognition',
    establishesIndependentMastery: false,
    description: 'Visual glyph-to-reading recognition (choice/multi-font); kept distinct from unaided recall.',
  },
  {
    ability: 'character_to_sound',
    entityDomain: 'foundations',
    entityKind: 'kana',
    defaultEvidenceClass: 'independent-recall',
    defaultFacet: 'character_to_sound_recall',
    establishesIndependentMastery: true,
    description: 'Unaided kana glyph to typed/recalled reading.',
  },
  {
    ability: 'sound_to_script',
    entityDomain: 'foundations',
    entityKind: 'kana',
    defaultEvidenceClass: 'independent-production',
    defaultFacet: 'sound_to_script_retrieval',
    establishesIndependentMastery: true,
    description: 'Prompted sound/romaji to specified hiragana/katakana glyph production.',
  },
  {
    ability: 'audio_discrimination',
    entityDomain: 'foundations',
    entityKind: 'kana',
    defaultEvidenceClass: 'listening',
    defaultFacet: 'audio_discrimination',
    establishesIndependentMastery: false,
    description: 'Spoken Japanese sound discrimination without visual romaji aid.',
  },
  {
    ability: 'handwriting',
    entityDomain: 'foundations',
    entityKind: 'kana',
    defaultEvidenceClass: 'handwriting',
    defaultFacet: 'handwriting_freehand',
    establishesIndependentMastery: false,
    description: 'Self-compared kana handwriting (guided tracing downgrades to assisted-practice).',
  },
] as const;

export function getLocalTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function fsrsValueToReviewRating(value: FsrsRatingValue): ReviewRating {
  switch (value) {
    case 1:
      return 'again';
    case 2:
      return 'hard';
    case 3:
      return 'good';
    case 4:
      return 'easy';
  }
}

export function reviewRatingToFsrsValue(rating: ReviewRating): FsrsRatingValue {
  switch (rating) {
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

/**
 * Deterministic occurrence-bound evidence event ID builder (Contract Section 8).
 *
 * - Same `(kind, sessionId, exerciseId, entity, occurrenceKey)` => identical ID
 *   across component remounts or effect reruns (prevents duplicate exposure).
 * - Distinct occurrences (different sessionId, exerciseId, or occurrenceKey) =>
 *   distinct IDs (never collapses unrelated encounters of the same entity).
 */
export function buildStableEvidenceEventId(params: {
  kind: 'review' | 'attempt' | 'exposure' | 'companion-exposure';
  sessionId: string;
  exerciseId: string;
  entity: EntityRef;
  occurrenceKey?: string | number;
}): string {
  const clean = (value: string) => value.trim().replace(/\s+/g, '_');
  const occ =
    params.occurrenceKey !== undefined ? `::${clean(String(params.occurrenceKey))}` : '';
  return `foundations:${params.kind}:${clean(params.sessionId)}:${clean(params.exerciseId)}:${serializeEntityRef(params.entity)}${occ}`;
}

/**
 * Records that the learner opened a reference or lexical lookup during an active
 * exercise item, explicitly compromising unassisted recall independence.
 */
export function markReferenceLookupAssistance(
  existingHints: readonly string[],
  lookupContext: string
): string[] {
  const tag = `reference_lookup:${lookupContext.trim() || 'surface'}`;
  if (existingHints.includes(tag)) return [...existingHints];
  return [...existingHints, tag];
}

export function hasReferenceLookupAssistance(hintsUsed: readonly string[]): boolean {
  return hintsUsed.some((h) => h.startsWith('reference_lookup:'));
}

export function hasGuidedTracingAssistance(hintsUsed: readonly string[]): boolean {
  return hintsUsed.some(
    (h) =>
      h === 'guided_trace' ||
      h === 'assisted_trace' ||
      h === 'stroke_guide' ||
      h === 'stencil'
  );
}

/**
 * Resolves the granular Foundations ability facet so unified analytics preserve
 * exact distinctions among visual recognition, character-to-sound recall,
 * sound-to-script retrieval, audio discrimination, freehand vs guided handwriting,
 * guided practice, font recognition, and reading practice.
 */
export function resolveFoundationsEvidenceFacet(params: {
  exerciseFamily: ExerciseFamily;
  skill: TargetSkill;
  outcome: EvaluationOutcome;
  hintsUsed: readonly string[];
  fontStyle?: 'sans' | 'serif' | 'brush';
  isAssessment?: boolean;
}): FoundationsEvidenceFacet {
  const { exerciseFamily, skill, outcome, hintsUsed, fontStyle, isAssessment } = params;

  if (exerciseFamily === 'discovery') return 'exposure';
  if (outcome === 'skipped') return 'non_learning';
  if (isAssessment) return 'assessment';

  if (skill === 'handwriting' || exerciseFamily === 'handwriting_self_compare') {
    return hasGuidedTracingAssistance(hintsUsed) || outcome === 'assisted'
      ? 'handwriting_guided_trace'
      : 'handwriting_freehand';
  }

  if (outcome === 'assisted' || outcome === 'revealed' || hintsUsed.length > 0) {
    return 'guided_practice';
  }

  if (
    exerciseFamily === 'reading_fluency' ||
    exerciseFamily === 'contextual_application' ||
    exerciseFamily === 'mora_pronunciation'
  ) {
    return 'reading_practice';
  }

  if (
    skill === 'audio_discrimination' ||
    exerciseFamily === 'audio_recognition' ||
    exerciseFamily === 'dictation'
  ) {
    return 'audio_discrimination';
  }

  if (skill === 'sound_to_script' || exerciseFamily === 'word_construction') {
    return 'sound_to_script_retrieval';
  }

  if (skill === 'character_to_sound' || exerciseFamily === 'independent_retrieval') {
    return 'character_to_sound_recall';
  }

  if (fontStyle && fontStyle !== 'sans') {
    return 'font_recognition';
  }

  return 'visual_recognition';
}

/**
 * Maps Foundations exercise family, skill, outcome, and assistance flags to
 * the exact shared EvidenceClass taxonomy without overstating recall strength.
 *
 * Strictly enforces:
 * - Guided handwriting tracing returns 'assisted-practice' (never unassisted handwriting mastery).
 * - Answer-revealing or hint-assisted activities return 'assisted-practice'.
 * - Discovery/exposure returns 'exposure'.
 */
export function mapExerciseToEvidenceClass(params: {
  exerciseFamily: ExerciseFamily;
  skill: TargetSkill;
  outcome: EvaluationOutcome;
  hintsUsed: readonly string[];
  establishesIndependentRetrieval?: boolean;
  isAssessment?: boolean;
}): EvidenceClass {
  const {
    exerciseFamily,
    skill,
    outcome,
    hintsUsed,
    establishesIndependentRetrieval,
    isAssessment,
  } = params;

  if (exerciseFamily === 'discovery') {
    return 'exposure';
  }
  if (outcome === 'skipped') {
    return 'non-learning';
  }
  if (isAssessment) {
    return 'assessment';
  }

  const assisted =
    outcome === 'assisted' ||
    outcome === 'revealed' ||
    hintsUsed.length > 0 ||
    hasGuidedTracingAssistance(hintsUsed);

  if (assisted) {
    return 'assisted-practice';
  }

  if (skill === 'handwriting' || exerciseFamily === 'handwriting_self_compare') {
    return 'handwriting';
  }

  if (outcome === 'self_assessed') {
    return 'self-assessment';
  }

  if (
    skill === 'audio_discrimination' ||
    exerciseFamily === 'audio_recognition' ||
    exerciseFamily === 'dictation'
  ) {
    return 'listening';
  }

  if (
    exerciseFamily === 'reading_fluency' ||
    exerciseFamily === 'contextual_application' ||
    exerciseFamily === 'mora_pronunciation'
  ) {
    return 'contextual-transfer';
  }

  if (
    exerciseFamily === 'word_construction' ||
    (skill === 'sound_to_script' && establishesIndependentRetrieval)
  ) {
    return 'independent-production';
  }

  if (
    establishesIndependentRetrieval ||
    exerciseFamily === 'independent_retrieval' ||
    skill === 'character_to_sound'
  ) {
    return 'independent-recall';
  }

  return 'recognition';
}

export type QualifiedEvidenceConversionResult =
  | { ok: true; event: LearningEvidenceEvent }
  | {
      ok: false;
      reason:
        | 'missing_event_id'
        | 'missing_session_id'
        | 'missing_exercise_id'
        | 'invalid_timestamp';
    };

/**
 * Strictly qualifies a persisted ReviewEvent for the shared MigrationPackageEnvelope
 * without fabricating historical sessionId, exerciseId, or timestamps.
 */
export function toQualifiedEvidenceEventFromReview(
  event: ReviewEvent,
  options?: {
    sourceModule?: string;
    exerciseId?: string;
    timezone?: string;
    responseTimeMs?: number;
    isAssessment?: boolean;
    fontStyle?: 'sans' | 'serif' | 'brush';
  }
): QualifiedEvidenceConversionResult {
  const resolvedExerciseId = options?.exerciseId?.trim() || event.exerciseId?.trim() || '';
  if (!event.eventId || !event.eventId.trim()) {
    return { ok: false, reason: 'missing_event_id' };
  }
  if (!event.sessionId || !event.sessionId.trim()) {
    return { ok: false, reason: 'missing_session_id' };
  }
  if (!resolvedExerciseId) {
    return { ok: false, reason: 'missing_exercise_id' };
  }
  if (!event.reviewedAt || Number.isNaN(Date.parse(event.reviewedAt))) {
    return { ok: false, reason: 'invalid_timestamp' };
  }
  return {
    ok: true,
    event: reviewEventToEvidenceEvent(event, {
      ...options,
      exerciseId: resolvedExerciseId,
    }),
  };
}

/**
 * Strictly qualifies a persisted AttemptEvidence record for the shared
 * MigrationPackageEnvelope without fabricating historical sessionId, exerciseId,
 * or timestamps.
 */
export function toQualifiedEvidenceEventFromAttempt(
  attempt: AttemptEvidence,
  options?: {
    sourceModule?: string;
    exerciseId?: string;
    timezone?: string;
    isAssessment?: boolean;
    establishesIndependentRetrieval?: boolean;
    rating?: ReviewRating;
  }
): QualifiedEvidenceConversionResult {
  const resolvedExerciseId = options?.exerciseId?.trim() || attempt.exerciseId?.trim() || '';
  if (!attempt.attemptId || !attempt.attemptId.trim()) {
    return { ok: false, reason: 'missing_event_id' };
  }
  if (!attempt.sessionId || !attempt.sessionId.trim()) {
    return { ok: false, reason: 'missing_session_id' };
  }
  if (!resolvedExerciseId) {
    return { ok: false, reason: 'missing_exercise_id' };
  }
  if (!attempt.timestamp || Number.isNaN(Date.parse(attempt.timestamp))) {
    return { ok: false, reason: 'invalid_timestamp' };
  }
  return {
    ok: true,
    event: attemptToEvidenceEvent(attempt, {
      ...options,
      exerciseId: resolvedExerciseId,
    }),
  };
}

export function reviewEventToEvidenceEvent(
  event: ReviewEvent,
  options?: {
    sourceModule?: string;
    exerciseId?: string;
    timezone?: string;
    responseTimeMs?: number;
    isAssessment?: boolean;
    fontStyle?: 'sans' | 'serif' | 'brush';
    schedulingPolicyReason?: string;
  }
): LearningEvidenceEvent {
  const assisted =
    event.outcome === 'assisted' ||
    event.outcome === 'revealed' ||
    event.hintsUsed.length > 0;

  const assistanceReasons = [...event.hintsUsed];
  if (event.outcome === 'assisted' && assistanceReasons.length === 0) {
    assistanceReasons.push('assisted_outcome');
  }
  if (event.outcome === 'revealed' && !assistanceReasons.includes('answer_revealed')) {
    assistanceReasons.push('answer_revealed');
  }

  const evidenceClass = mapExerciseToEvidenceClass({
    exerciseFamily: event.exerciseFamily,
    skill: event.skill,
    outcome: event.outcome,
    hintsUsed: assistanceReasons,
    establishesIndependentRetrieval: event.establishesIndependentRetrieval,
    isAssessment: options?.isAssessment,
  });

  const foundationsFacet = resolveFoundationsEvidenceFacet({
    exerciseFamily: event.exerciseFamily,
    skill: event.skill,
    outcome: event.outcome,
    hintsUsed: assistanceReasons,
    fontStyle: options?.fontStyle,
    isAssessment: options?.isAssessment,
  });

  const guidedTraceOnly = hasGuidedTracingAssistance(assistanceReasons);
  const grantsHandwritingMastery =
    event.skill === 'handwriting' &&
    !guidedTraceOnly &&
    !assisted &&
    event.outcome !== 'incorrect' &&
    event.rating >= 3;
  const grantsIndependentRecall =
    Boolean(event.establishesIndependentRetrieval) &&
    !assisted &&
    event.outcome !== 'incorrect' &&
    event.outcome !== 'revealed' &&
    event.rating >= 2;

  return {
    eventId: event.eventId,
    sourceApp: FOUNDATIONS_SOURCE_APP,
    sourceModule: options?.sourceModule ?? `kana:${event.exerciseFamily}`,
    sessionId: event.sessionId,
    exerciseId: options?.exerciseId ?? event.exerciseId ?? event.eventId,
    occurredAt: event.reviewedAt,
    localDate: event.localDate,
    timezone: options?.timezone ?? getLocalTimezone(),
    entity: makeKanaEntityRef(event.kanaId),
    sourceTargetId: event.targetId,
    ability: event.skill,
    evidenceClass,
    evaluationMethod: event.evaluationMethod,
    outcome: event.outcome,
    assistance: {
      assisted,
      reasons: assistanceReasons,
    },
    contentVersion: CURRICULUM_VERSION,
    policyVersion: FOUNDATIONS_EVIDENCE_POLICY_VERSION,
    ...(options?.responseTimeMs !== undefined ? { responseTimeMs: options.responseTimeMs } : {}),
    rating: fsrsValueToReviewRating(event.rating),
    eligibleForScheduling: true,
    appliedToSchedule: !event.undone,
    metadata: {
      foundationsFacet,
      schedulerVersion: event.schedulerVersion,
      establishesIndependentRetrieval: Boolean(event.establishesIndependentRetrieval),
      grantsIndependentRecall,
      grantsIndependentMastery: grantsIndependentRecall,
      assistedCapApplied: assisted && event.rating <= 2,
      ...(options?.schedulingPolicyReason
        ? { schedulingPolicyReason: options.schedulingPolicyReason }
        : {}),
      ...(event.skill === 'handwriting'
        ? { guidedTraceOnly, grantsHandwritingMastery }
        : {}),
      ...(options?.fontStyle ? { fontStyle: options.fontStyle } : {}),
      undone: Boolean(event.undone),
      ...(event.undoneAt ? { undoneAt: event.undoneAt } : {}),
    },
  };
}

export function attemptToEvidenceEvent(
  attempt: AttemptEvidence,
  options?: {
    sourceModule?: string;
    exerciseId?: string;
    timezone?: string;
    isAssessment?: boolean;
    establishesIndependentRetrieval?: boolean;
    rating?: ReviewRating;
  }
): LearningEvidenceEvent {
  const assisted =
    attempt.outcome === 'assisted' ||
    attempt.outcome === 'revealed' ||
    attempt.hintsUsed.length > 0;

  const assistanceReasons = [...attempt.hintsUsed];
  if (attempt.outcome === 'assisted' && assistanceReasons.length === 0) {
    assistanceReasons.push('assisted_outcome');
  }
  if (attempt.outcome === 'revealed' && !assistanceReasons.includes('answer_revealed')) {
    assistanceReasons.push('answer_revealed');
  }

  const evidenceClass = mapExerciseToEvidenceClass({
    exerciseFamily: attempt.exerciseFamily,
    skill: attempt.skill,
    outcome: attempt.outcome,
    hintsUsed: assistanceReasons,
    establishesIndependentRetrieval: options?.establishesIndependentRetrieval,
    isAssessment: options?.isAssessment,
  });

  const foundationsFacet = resolveFoundationsEvidenceFacet({
    exerciseFamily: attempt.exerciseFamily,
    skill: attempt.skill,
    outcome: attempt.outcome,
    hintsUsed: assistanceReasons,
    fontStyle: attempt.fontStyle,
    isAssessment: options?.isAssessment,
  });

  const eligibleForScheduling =
    attempt.exerciseFamily !== 'discovery' && attempt.outcome !== 'skipped';

  return {
    eventId: attempt.attemptId,
    sourceApp: FOUNDATIONS_SOURCE_APP,
    sourceModule: options?.sourceModule ?? `kana:${attempt.exerciseFamily}`,
    sessionId: attempt.sessionId,
    exerciseId: options?.exerciseId ?? attempt.exerciseId ?? attempt.attemptId,
    occurredAt: attempt.timestamp,
    localDate: attempt.localDate,
    timezone: options?.timezone ?? getLocalTimezone(),
    entity: makeKanaEntityRef(attempt.kanaId),
    sourceTargetId: `${attempt.kanaId}::${attempt.skill}`,
    ability: attempt.skill,
    evidenceClass,
    evaluationMethod:
      attempt.outcome === 'self_assessed' ? 'self_assessment' : 'deterministic',
    outcome: attempt.outcome,
    assistance: {
      assisted,
      reasons: assistanceReasons,
    },
    contentVersion: CURRICULUM_VERSION,
    policyVersion: FOUNDATIONS_EVIDENCE_POLICY_VERSION,
    ...(attempt.responseTimeMs !== undefined ? { responseTimeMs: attempt.responseTimeMs } : {}),
    ...(options?.rating ? { rating: options.rating } : {}),
    eligibleForScheduling,
    appliedToSchedule: attempt.scheduledReviewApplied,
    metadata: {
      foundationsFacet,
      fontStyle: attempt.fontStyle,
      isFirstAttempt: attempt.isFirstAttempt,
      ...(attempt.confusedWithKanaId
        ? { confusedWithKanaId: attempt.confusedWithKanaId }
        : {}),
    },
  };
}

export function createExposureEvidenceEvent(params: {
  eventId?: string;
  sessionId: string;
  exerciseId: string;
  kanaId: string;
  occurrenceKey?: string | number;
  sourceModule?: string;
  occurredAt?: Date;
  timezone?: string;
}): LearningEvidenceEvent {
  const now = params.occurredAt ?? new Date();
  const entity = makeKanaEntityRef(params.kanaId);
  const stableEventId =
    params.eventId?.trim() ||
    buildStableEvidenceEventId({
      kind: 'exposure',
      sessionId: params.sessionId,
      exerciseId: params.exerciseId,
      entity,
      occurrenceKey: params.occurrenceKey,
    });

  return {
    eventId: stableEventId,
    sourceApp: FOUNDATIONS_SOURCE_APP,
    sourceModule: params.sourceModule ?? 'kana:discovery',
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt: now.toISOString(),
    localDate: toLocalDateKey(now),
    timezone: params.timezone ?? getLocalTimezone(),
    entity,
    sourceTargetId: `${params.kanaId}::recognition`,
    ability: 'recognition',
    evidenceClass: 'exposure',
    evaluationMethod: 'deterministic',
    outcome: 'acknowledged',
    assistance: {
      assisted: false,
      reasons: [],
    },
    contentVersion: CURRICULUM_VERSION,
    policyVersion: FOUNDATIONS_EVIDENCE_POLICY_VERSION,
    eligibleForScheduling: false,
    appliedToSchedule: false,
  };
}

/**
 * Validates any frozen shared `LearningEvidenceEvent` from Foundations, Kotoba,
 * or Bunshō WITHOUT requiring optional transport fields (`eligibleForScheduling`,
 * `appliedToSchedule`, `sourceTargetId`, `rating`, `responseTimeMs`) or any
 * Foundations-specific metadata fields.
 */
export function validateSharedEvidenceEvent(
  event: LearningEvidenceEvent
): { ok: true } | { ok: false; reason: string } {
  if (!event.eventId?.trim()) return { ok: false, reason: 'missing_event_id' };
  if (
    event.sourceApp !== 'foundations' &&
    event.sourceApp !== 'kotoba' &&
    event.sourceApp !== 'bunsho'
  ) {
    return { ok: false, reason: 'invalid_source_app' };
  }
  if (!event.sourceModule?.trim()) return { ok: false, reason: 'missing_source_module' };
  if (!event.sessionId?.trim()) return { ok: false, reason: 'missing_session_id' };
  if (!event.exerciseId?.trim()) return { ok: false, reason: 'missing_exercise_id' };
  if (!event.occurredAt || Number.isNaN(Date.parse(event.occurredAt))) {
    return { ok: false, reason: 'invalid_occurred_at' };
  }
  if (!event.localDate?.trim() || !event.timezone?.trim()) {
    return { ok: false, reason: 'missing_date_or_timezone' };
  }
  if (!event.entity?.domain || !event.entity?.kind || !event.entity?.id?.trim()) {
    return { ok: false, reason: 'invalid_entity_ref' };
  }
  if (!event.ability?.trim() || !event.evidenceClass || !event.evaluationMethod || !event.outcome) {
    return { ok: false, reason: 'missing_evidence_classification' };
  }
  if (
    !event.assistance ||
    typeof event.assistance.assisted !== 'boolean' ||
    !Array.isArray(event.assistance.reasons)
  ) {
    return { ok: false, reason: 'invalid_assistance_descriptor' };
  }
  if (!event.contentVersion?.trim() || !event.policyVersion?.trim()) {
    return { ok: false, reason: 'missing_versions' };
  }
  return { ok: true };
}

