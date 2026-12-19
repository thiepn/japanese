/**
 * Bunshō Pre-Convergence Learning Evidence Adapters & Policy Guard (§9)
 *
 * Converts Bunshō domain actions, evaluations, reviews, dialogues, reading checks,
 * and held-out assessments into standardized `LearningEvidenceEvent` records while
 * preserving Bunshō's six-outcome evaluation contract and strict evidence-to-scheduler
 * policy boundaries.
 */

import type {
  AssessmentAttemptRecord,
  DialogueTurnHistoryEntry,
  EvaluationOutcome,
  PracticeActivityRecord,
  ReadingAssessmentRecord,
  ReviewGrade,
} from '../types/curriculum';
import type { EvaluationResult } from '../utils/evaluation';
import {
  BUNSHO_CONTENT_VERSION,
  BUNSHO_POLICY_VERSION,
  type EntityRef,
  type EvidenceClass,
  type EvidencePolicyDecision,
  type LearningEvidenceEvent,
  type ReviewRating,
} from './contract';

let evidenceSequence = 0;

export function createEvidenceEventId(prefix: string, timestamp?: string): string {
  evidenceSequence += 1;
  const ts = (timestamp || new Date().toISOString()).replace(/[^0-9A-Za-z]/g, '');
  return `bunsho:${prefix}:${ts}:${evidenceSequence}`;
}

/**
 * Assistance reasons that disqualify an attempt from being treated as unassisted
 * independent recall/production for scheduler promotion.
 */
const DISQUALIFYING_ASSISTANCE_REASONS = new Set<string>([
  'reference-lookup',
  'lexical-lookup',
  'model-revealed',
  'translation-revealed',
  'hint-used',
  'answer-revealed',
]);

/**
 * §9 Domain Policy Authorization Gate:
 * - Passive exposure, non-learning actions, and inferences NEVER authorize scheduler updates.
 * - Compromised/assisted attempts (e.g., lexical lookup during recall, revealed model/translation)
 *   NEVER authorize unassisted independent recall promotion.
 * - Grammar production does NOT imply lexical mastery (`scope: "target-only"`).
 * - Only Bunshō's own authoritative domain policy authorizes Bunshō scheduler updates.
 */
export function evaluateEvidencePolicy(event: LearningEvidenceEvent): EvidencePolicyDecision {
  if (event.sourceApp !== 'bunsho') {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Foreign sourceApp "${event.sourceApp}" cannot directly mutate Bunshō schedulers without domain policy authorization.`,
    };
  }

  if (
    event.evidenceClass === 'exposure' ||
    event.evidenceClass === 'non-learning' ||
    event.evidenceClass === 'inference'
  ) {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Evidence class "${event.evidenceClass}" never authorizes scheduler updates or mastery promotion.`,
    };
  }

  if (
    event.outcome === 'skipped' ||
    event.outcome === 'unrecognized' ||
    event.outcome === 'self_assessed'
  ) {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Outcome "${event.outcome}" is kept separate from automatic SRS schedule mutation under Bunshō's six-outcome evidence contract.`,
    };
  }

  if (event.assistance?.assisted) {
    const hasDisqualifier = event.assistance.reasons.some((r) =>
      DISQUALIFYING_ASSISTANCE_REASONS.has(r)
    );
    if (hasDisqualifier || event.evidenceClass === 'assisted-practice') {
      return {
        authorizesSchedulerUpdate: false,
        authorizesMasteryPromotion: false,
        scope: 'none',
        reason: `Assisted/compromised attempt (${event.assistance.reasons.join(', ') || 'assisted'}) cannot authorize independent recall scheduler promotion.`,
      };
    }
  }

  if (event.evidenceClass === 'assessment') {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: event.outcome === 'correct' || event.outcome === 'passed',
      scope: 'target-only',
      reason:
        'Held-out assessment evidence is recorded independently and does not directly overwrite SRS intervals.',
    };
  }

  if (
    event.evidenceClass === 'independent-recall' ||
    event.evidenceClass === 'independent-production' ||
    event.evidenceClass === 'contextual-transfer'
  ) {
    return {
      authorizesSchedulerUpdate: true,
      authorizesMasteryPromotion:
        event.outcome === 'correct' ||
        event.outcome === 'good' ||
        event.outcome === 'easy' ||
        event.outcome === 'passed',
      scope: 'target-only',
      reason:
        'Unassisted Bunshō evidence satisfies domain policy for target-scoped scheduling (never implies lexical mastery; Kotoba retains sole authority over lexical schedulers).',
    };
  }

  return {
    authorizesSchedulerUpdate: false,
    authorizesMasteryPromotion: false,
    scope: 'none',
    reason: `Evidence class "${event.evidenceClass}" does not authorize scheduler updates.`,
  };
}

/**
 * §10: Emits a conservative lexical encounter event whenever a resolved Kotoba lexeme
 * is encountered or looked up inside Bunshō.
 * - Passive reading/browsing encounter -> `evidenceClass: "exposure"` (NEVER updates SRS).
 * - Reference lookup during an active recall/production drill -> `evidenceClass: "assisted-practice"`
 *   with `assistance.reasons: ["reference-lookup"]`.
 * - Final authority for any lexical scheduler update belongs strictly to Kotoba's policy.
 */
export function adaptLexicalEncounterToEvidence(params: {
  lexicalRef: EntityRef;
  surface: string;
  assistedDuringExercise?: boolean;
  unitId?: string;
  readingId?: string;
  sessionId?: string;
  timestamp?: string;
}): LearningEvidenceEvent {
  const timestamp = params.timestamp || new Date().toISOString();
  const assisted = Boolean(params.assistedDuringExercise);

  return {
    eventId: createEvidenceEventId('lexical-encounter', timestamp),
    sourceApp: 'bunsho',
    timestamp,
    entity: params.lexicalRef,
    ability: 'lexical-encounter',
    evidenceClass: assisted ? 'assisted-practice' : 'exposure',
    mode: assisted ? 'contextual-lexical-lookup-assisted' : 'contextual-lexical-encounter',
    outcome: 'observed',
    assistance: assisted
      ? { assisted: true, reasons: ['reference-lookup'] }
      : { assisted: false, reasons: [] },
    context: {
      unitId: params.unitId,
      readingId: params.readingId,
      sessionId: params.sessionId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

/**
 * §10: Explicit rubric-guided self-assessment evidence adapter (kept strictly separate
 * from objective grading and independent recall promotion).
 */
export function adaptSelfAssessmentToEvidence(params: {
  entity: EntityRef;
  ability: string;
  mode: string;
  checkedCriteria: number;
  totalCriteria: number;
  modelRevealed?: boolean;
  unitId?: string;
  readingId?: string;
  timestamp?: string;
}): LearningEvidenceEvent {
  const timestamp = params.timestamp || new Date().toISOString();
  const total = Math.max(1, params.totalCriteria);
  const reasons = params.modelRevealed ? ['model-revealed'] : [];

  return {
    eventId: createEvidenceEventId('self-assess', timestamp),
    sourceApp: 'bunsho',
    timestamp,
    entity: params.entity,
    ability: params.ability,
    evidenceClass: params.modelRevealed ? 'assisted-practice' : 'independent-production',
    mode: params.mode,
    outcome: 'self_assessed',
    score: Number((params.checkedCriteria / total).toFixed(4)),
    assistance: { assisted: reasons.length > 0, reasons },
    context: {
      unitId: params.unitId,
      readingId: params.readingId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

// ---------------------------------------------------------------------------
// Executable Bunshō Domain -> LearningEvidenceEvent Adapters
// ---------------------------------------------------------------------------

export function adaptSentenceReviewToEvidence(params: {
  sentenceId: string;
  isMined?: boolean;
  rating: ReviewGrade;
  mode?: string;
  assisted?: boolean;
  assistanceReasons?: string[];
  unitId?: string;
  sessionId?: string;
  latencyMs?: number;
  eventId?: string;
  timestamp?: string;
}): LearningEvidenceEvent {
  const timestamp = params.timestamp || new Date().toISOString();
  const assisted = Boolean(params.assisted || (params.assistanceReasons && params.assistanceReasons.length > 0));
  const entity: EntityRef = params.isMined
    ? { domain: 'personal', kind: 'personal-item', id: params.sentenceId }
    : { domain: 'sentence', kind: 'sentence', id: params.sentenceId };

  return {
    eventId: params.eventId || createEvidenceEventId('sentence-review', timestamp),
    sourceApp: 'bunsho',
    timestamp,
    entity,
    ability: 'sentence-recall',
    evidenceClass: assisted ? 'assisted-practice' : 'independent-recall',
    mode: params.mode || 'srs-flashcard',
    outcome: params.rating,
    rating: params.rating as ReviewRating,
    latencyMs: params.latencyMs,
    assistance: assisted
      ? { assisted: true, reasons: params.assistanceReasons || ['assisted'] }
      : { assisted: false, reasons: [] },
    context: {
      unitId: params.unitId,
      sessionId: params.sessionId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

export function adaptGrammarReviewToEvidence(params: {
  grammarId: string;
  rating: ReviewGrade;
  mode?: string;
  isProduction?: boolean;
  assisted?: boolean;
  assistanceReasons?: string[];
  unitId?: string;
  lessonId?: string;
  sessionId?: string;
  eventId?: string;
  timestamp?: string;
}): LearningEvidenceEvent {
  const timestamp = params.timestamp || new Date().toISOString();
  const assisted = Boolean(params.assisted || (params.assistanceReasons && params.assistanceReasons.length > 0));
  const evidenceClass: EvidenceClass = assisted
    ? 'assisted-practice'
    : params.isProduction
    ? 'independent-production'
    : 'independent-recall';

  return {
    eventId: params.eventId || createEvidenceEventId('grammar-review', timestamp),
    sourceApp: 'bunsho',
    timestamp,
    entity: { domain: 'grammar', kind: 'grammar-target', id: params.grammarId },
    ability: params.isProduction ? 'grammar-production' : 'grammar-recall',
    evidenceClass,
    mode: params.mode || 'grammar-fsrs',
    outcome: params.rating,
    rating: params.rating as ReviewRating,
    assistance: assisted
      ? { assisted: true, reasons: params.assistanceReasons || ['assisted'] }
      : { assisted: false, reasons: [] },
    context: {
      unitId: params.unitId,
      lessonId: params.lessonId,
      sessionId: params.sessionId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

/**
 * Adapts any Bunshō 6-outcome `EvaluationResult` (correct | incorrect | partial |
 * unrecognized | self_assessed | skipped) into a `LearningEvidenceEvent`.
 * Explicitly captures lexical/reference lookup compromises when performed during the attempt.
 */
export function adaptEvaluationToEvidence(params: {
  entity: EntityRef;
  ability: string;
  mode: string;
  result: EvaluationResult;
  referenceLookupUsed?: boolean;
  extraAssistanceReasons?: string[];
  unitId?: string;
  lessonId?: string;
  readingId?: string;
  assessmentId?: string;
  sessionId?: string;
  latencyMs?: number;
  eventId?: string;
  timestamp?: string;
}): LearningEvidenceEvent {
  const timestamp = params.timestamp || new Date().toISOString();
  const reasons: string[] = [...(params.extraAssistanceReasons || [])];
  if (params.referenceLookupUsed && !reasons.includes('reference-lookup')) {
    reasons.push('reference-lookup');
  }
  const assisted = reasons.length > 0;
  const outcome: EvaluationOutcome = params.result.outcome;

  let evidenceClass: EvidenceClass = assisted ? 'assisted-practice' : 'independent-production';
  if (outcome === 'skipped') {
    evidenceClass = 'non-learning';
  } else if (params.assessmentId) {
    evidenceClass = 'assessment';
  }

  return {
    eventId: params.eventId || createEvidenceEventId('eval', timestamp),
    sourceApp: 'bunsho',
    timestamp,
    entity: params.entity,
    ability: params.ability,
    evidenceClass,
    mode: params.mode,
    outcome,
    score: outcome === 'correct' ? 1 : outcome === 'partial' ? 0.5 : outcome === 'incorrect' ? 0 : undefined,
    latencyMs: params.latencyMs,
    assistance: { assisted, reasons },
    context: {
      unitId: params.unitId,
      lessonId: params.lessonId,
      readingId: params.readingId,
      assessmentId: params.assessmentId,
      sessionId: params.sessionId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

export function adaptPracticeRecordToEvidence(
  record: PracticeActivityRecord
): LearningEvidenceEvent {
  const assisted = record.assistedCount > 0;
  const correct = record.outcomes.correct || 0;
  const total = Math.max(1, record.totalItems);
  const entity: EntityRef =
    record.targetIds && record.targetIds.length > 0
      ? { domain: 'grammar', kind: 'grammar-target', id: record.targetIds[0] }
      : record.itemId
      ? { domain: 'expression', kind: 'expression', id: record.itemId }
      : { domain: 'sentence', kind: 'sentence', id: record.unitId || record.id };

  const primaryOutcome: EvaluationOutcome =
    correct === total
      ? 'correct'
      : correct > 0
      ? 'partial'
      : (record.outcomes.self_assessed || 0) > 0
      ? 'self_assessed'
      : (record.outcomes.skipped || 0) === total
      ? 'skipped'
      : 'incorrect';

  return {
    eventId: `bunsho:practice:${record.id}`,
    sourceApp: 'bunsho',
    timestamp: record.completedAt,
    entity,
    ability: `practice-${record.format}`,
    evidenceClass:
      primaryOutcome === 'skipped'
        ? 'non-learning'
        : assisted
        ? 'assisted-practice'
        : 'independent-production',
    mode: record.format,
    outcome: primaryOutcome,
    score: Number((correct / total).toFixed(4)),
    assistance: assisted
      ? { assisted: true, reasons: ['practice-assistance'] }
      : { assisted: false, reasons: [] },
    context: {
      unitId: record.unitId,
      sessionId: record.id,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

export function adaptAssessmentAttemptToEvidence(
  attempt: AssessmentAttemptRecord
): LearningEvidenceEvent {
  const score =
    attempt.objectiveTotal > 0
      ? Number((attempt.objectiveCorrect / attempt.objectiveTotal).toFixed(4))
      : undefined;
  const assisted = attempt.assistanceUsed.length > 0;
  const passed = attempt.objectiveTotal > 0 && attempt.objectiveCorrect / attempt.objectiveTotal >= 0.8;

  return {
    eventId: `bunsho:assessment:${attempt.id}`,
    sourceApp: 'bunsho',
    timestamp: attempt.completedAt,
    entity: {
      domain: 'assessment',
      kind: 'assessment-item',
      id: attempt.assessmentId,
    },
    ability: `assessment-${attempt.assessmentKind || 'course'}`,
    evidenceClass: 'assessment',
    mode: attempt.isFamiliarRetake ? 'held-out-retake' : 'held-out-assessment',
    outcome: passed ? 'passed' : 'completed',
    score,
    assistance: {
      assisted,
      reasons: [...attempt.assistanceUsed],
    },
    context: {
      assessmentId: attempt.assessmentId,
      sessionId: attempt.id,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

export function adaptReadingAssessmentToEvidence(
  record: ReadingAssessmentRecord
): LearningEvidenceEvent {
  const assistedReasons = [...(record.assistanceUsed || [])];
  if (record.translationRevealed && !assistedReasons.includes('translation-revealed')) {
    assistedReasons.push('translation-revealed');
  }
  const assisted = assistedReasons.length > 0;
  const score =
    record.totalQuestions > 0
      ? Number((record.score / record.totalQuestions).toFixed(4))
      : undefined;

  return {
    eventId: `bunsho:reading:${record.readingId}:${record.completedDate}:${record.attempts}`,
    sourceApp: 'bunsho',
    timestamp: record.completedDate,
    entity: { domain: 'reading', kind: 'reading', id: record.readingId },
    ability: 'reading-comprehension',
    evidenceClass: assisted ? 'assisted-practice' : 'contextual-transfer',
    mode: record.lastMode || 'intensive',
    outcome: record.passed ? 'passed' : 'incorrect',
    score,
    assistance: { assisted, reasons: assistedReasons },
    context: {
      readingId: record.readingId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

export function adaptDialogueTurnToEvidence(
  entry: DialogueTurnHistoryEntry
): LearningEvidenceEvent {
  const assisted = entry.modelRevealed;
  return {
    eventId: `bunsho:dialogue:${entry.id}`,
    sourceApp: 'bunsho',
    timestamp: entry.timestamp,
    entity: {
      domain: 'expression',
      kind: 'expression',
      id: entry.scenarioId,
      subId: entry.turnId,
    },
    ability: 'dialogue-production',
    evidenceClass:
      entry.outcome === 'skipped'
        ? 'non-learning'
        : assisted
        ? 'assisted-practice'
        : 'independent-production',
    mode: entry.turnRole,
    outcome: entry.outcome,
    assistance: assisted
      ? { assisted: true, reasons: ['model-revealed'] }
      : { assisted: false, reasons: [] },
    context: {
      sessionId: entry.scenarioId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

/**
 * Passive exposure adapter (reading a sentence, browsing grammar handbook, listening to audio
 * without recall/production). Always emits `evidenceClass: "exposure"` which NEVER updates SRS.
 */
export function adaptPassiveExposureToEvidence(params: {
  entity: EntityRef;
  mode: string;
  unitId?: string;
  readingId?: string;
  timestamp?: string;
}): LearningEvidenceEvent {
  const timestamp = params.timestamp || new Date().toISOString();
  return {
    eventId: createEvidenceEventId('exposure', timestamp),
    sourceApp: 'bunsho',
    timestamp,
    entity: params.entity,
    ability: 'passive-exposure',
    evidenceClass: 'exposure',
    mode: params.mode,
    outcome: 'observed',
    assistance: { assisted: false, reasons: [] },
    context: {
      unitId: params.unitId,
      readingId: params.readingId,
    },
    policyVersion: BUNSHO_POLICY_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
  };
}

// ---------------------------------------------------------------------------
// P05 §9: Frozen Shared `LearningEvidenceEvent` Emitters (V1.0.1 Contract)
// ---------------------------------------------------------------------------

import { getLocalDateString } from '../utils/srs';
import type {
  EntityRef as SharedEntityRef,
  EvidenceClass as SharedEvidenceClass,
  LearningEvidenceEvent as SharedLearningEvidenceEvent,
  LexicalSenseRef as SharedLexicalSenseRef,
  ReviewRating as SharedReviewRating,
} from './sharedContract';

function getRuntimeTimezoneSafe(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

function stableEvidenceHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function buildSharedEventId(
  sourceModule: string,
  sessionId: string,
  exerciseId: string,
  entityId: string,
  actionKey: string,
  occurrenceIndex = 0
): string {
  const canonical = `bunsho|${sourceModule}|${sessionId}|${exerciseId}|${entityId}|${actionKey}|${occurrenceIndex}`;
  const safeMod = sourceModule.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `bunsho:${safeMod}:${stableEvidenceHash(canonical)}`;
}

export interface SharedEvidenceTimingAndSession {
  sourceModule: string;
  sessionId: string;
  exerciseId: string;
  occurredAt?: string;
  localDate?: string;
  timezone?: string;
  eventId?: string;
  occurrenceIndex?: number;
  responseTimeMs?: number;
}

/**
 * Emits a frozen P05 V1.0.1 `SharedLearningEvidenceEvent` for a Bunshō sentence review.
 */
export function emitSharedSentenceReviewEvidence(
  params: SharedEvidenceTimingAndSession & {
    sentenceId: string;
    isMined?: boolean;
    rating: ReviewGrade;
    evaluationMethod?: string;
    assisted?: boolean;
    assistanceReasons?: string[];
    appliedToSchedule?: boolean;
    unitId?: string;
  }
): SharedLearningEvidenceEvent {
  const occurredAt = params.occurredAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezoneSafe();
  const reasons = [...(params.assistanceReasons || [])];
  const assisted = Boolean(params.assisted || reasons.length > 0);
  if (assisted && reasons.length === 0) reasons.push('assisted');

  const entity: SharedEntityRef = params.isMined
    ? { domain: 'sentence', kind: 'personal-item', id: params.sentenceId }
    : { domain: 'sentence', kind: 'sentence', id: params.sentenceId };

  return {
    eventId:
      params.eventId ||
      buildSharedEventId(
        params.sourceModule,
        params.sessionId,
        params.exerciseId,
        params.sentenceId,
        `sentence-review:${params.rating}`,
        params.occurrenceIndex
      ),
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt,
    localDate,
    timezone,
    entity,
    sourceTargetId: params.sentenceId,
    ability: 'sentence-recall',
    evidenceClass: assisted ? 'assisted-practice' : 'independent-recall',
    evaluationMethod: params.evaluationMethod || 'srs-flashcard',
    outcome: params.rating,
    assistance: { assisted, reasons },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    responseTimeMs: params.responseTimeMs,
    rating: params.rating as SharedReviewRating,
    eligibleForScheduling: !assisted,
    appliedToSchedule: params.appliedToSchedule,
    metadata: params.unitId ? { unitId: params.unitId } : undefined,
  };
}

/**
 * Emits a frozen P05 V1.0.1 `SharedLearningEvidenceEvent` for a Bunshō grammar review.
 */
export function emitSharedGrammarReviewEvidence(
  params: SharedEvidenceTimingAndSession & {
    grammarId: string;
    rating: ReviewGrade;
    isProduction?: boolean;
    evaluationMethod?: string;
    assisted?: boolean;
    assistanceReasons?: string[];
    appliedToSchedule?: boolean;
    unitId?: string;
    lessonId?: string;
  }
): SharedLearningEvidenceEvent {
  const occurredAt = params.occurredAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezoneSafe();
  const reasons = [...(params.assistanceReasons || [])];
  const assisted = Boolean(params.assisted || reasons.length > 0);
  if (assisted && reasons.length === 0) reasons.push('assisted');

  const evidenceClass: SharedEvidenceClass = assisted
    ? 'assisted-practice'
    : params.isProduction
    ? 'independent-production'
    : 'independent-recall';

  return {
    eventId:
      params.eventId ||
      buildSharedEventId(
        params.sourceModule,
        params.sessionId,
        params.exerciseId,
        params.grammarId,
        `grammar-review:${params.rating}`,
        params.occurrenceIndex
      ),
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt,
    localDate,
    timezone,
    entity: { domain: 'grammar', kind: 'grammar-target', id: params.grammarId },
    sourceTargetId: params.grammarId,
    ability: params.isProduction ? 'grammar-production' : 'grammar-recall',
    evidenceClass,
    evaluationMethod: params.evaluationMethod || 'grammar-fsrs',
    outcome: params.rating,
    assistance: { assisted, reasons },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    responseTimeMs: params.responseTimeMs,
    rating: params.rating as SharedReviewRating,
    eligibleForScheduling: !assisted,
    appliedToSchedule: params.appliedToSchedule,
    metadata:
      params.unitId || params.lessonId
        ? { unitId: params.unitId, lessonId: params.lessonId }
        : undefined,
  };
}

/**
 * Emits a frozen P05 V1.0.1 `SharedLearningEvidenceEvent` from Bunshō's 6-outcome evaluation engine.
 * Explicitly propagates `reference-lookup` and other assistance reasons into the event.
 */
export function emitSharedEvaluationEvidence(
  params: SharedEvidenceTimingAndSession & {
    entity: SharedEntityRef;
    ability: string;
    evaluationMethod: string;
    result: EvaluationResult;
    referenceLookupUsed?: boolean;
    extraAssistanceReasons?: string[];
    assessmentId?: string;
    unitId?: string;
    readingId?: string;
  }
): SharedLearningEvidenceEvent {
  const occurredAt = params.occurredAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezoneSafe();
  const reasons = [...(params.extraAssistanceReasons || [])];
  if (params.referenceLookupUsed && !reasons.includes('reference-lookup')) {
    reasons.push('reference-lookup');
  }
  const assisted = reasons.length > 0;
  const outcome: EvaluationOutcome = params.result.outcome;

  let evidenceClass: SharedEvidenceClass = assisted ? 'assisted-practice' : 'independent-production';
  if (outcome === 'skipped') {
    evidenceClass = 'non-learning';
  } else if (outcome === 'self_assessed') {
    evidenceClass = 'self-assessment';
  } else if (params.assessmentId) {
    evidenceClass = 'assessment';
  }

  return {
    eventId:
      params.eventId ||
      buildSharedEventId(
        params.sourceModule,
        params.sessionId,
        params.exerciseId,
        params.entity.id,
        `eval:${outcome}`,
        params.occurrenceIndex
      ),
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt,
    localDate,
    timezone,
    entity: params.entity,
    sourceTargetId: params.entity.id,
    ability: params.ability,
    evidenceClass,
    evaluationMethod: params.evaluationMethod,
    outcome,
    assistance: { assisted, reasons },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    responseTimeMs: params.responseTimeMs,
    eligibleForScheduling:
      !assisted &&
      evidenceClass === 'independent-production' &&
      (outcome === 'correct' || outcome === 'incorrect' || outcome === 'partial'),
    appliedToSchedule: false,
    metadata: {
      unitId: params.unitId,
      readingId: params.readingId,
      assessmentId: params.assessmentId,
    },
  };
}

/**
 * Emits a frozen P05 V1.0.1 `SharedLearningEvidenceEvent` for a confirmed Kotoba lexical
 * encounter. Returns `null` if `resolution !== 'confirmed'` so unconfirmed lexical candidates
 * NEVER generate confirmed lexical evidence (§5).
 */
export function emitSharedLexicalEncounterEvidence(
  params: SharedEvidenceTimingAndSession & {
    lexemeId: string;
    writtenForm: string;
    reading?: string;
    resolution: 'confirmed' | 'candidate' | 'ambiguous';
    senseRef?: SharedLexicalSenseRef;
    deliberateLookup?: boolean;
    assistedDuringExercise?: boolean;
    unitId?: string;
    readingId?: string;
  }
): SharedLearningEvidenceEvent | null {
  if (params.resolution !== 'confirmed') {
    return null;
  }

  const occurredAt = params.occurredAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezoneSafe();
  const assisted = Boolean(params.assistedDuringExercise);
  const evaluationMethod = assisted
    ? 'assisted-reference-lookup'
    : params.deliberateLookup
    ? 'deliberate-reference-lookup'
    : 'passive-lexical-exposure';

  return {
    eventId:
      params.eventId ||
      buildSharedEventId(
        params.sourceModule,
        params.sessionId,
        params.exerciseId,
        params.lexemeId,
        evaluationMethod,
        params.occurrenceIndex
      ),
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt,
    localDate,
    timezone,
    entity: { domain: 'lexical', kind: 'lexeme', id: params.lexemeId },
    sourceTargetId: params.lexemeId,
    senseRef: params.senseRef,
    ability: 'lexical-encounter',
    evidenceClass: assisted ? 'assisted-practice' : 'exposure',
    evaluationMethod,
    outcome: 'observed',
    assistance: assisted
      ? { assisted: true, reasons: ['reference-lookup'] }
      : { assisted: false, reasons: [] },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    eligibleForScheduling: false,
    appliedToSchedule: false,
    metadata: {
      writtenForm: params.writtenForm,
      reading: params.reading,
      resolution: params.resolution,
      deliberateLookup: Boolean(params.deliberateLookup),
      unitId: params.unitId,
      readingId: params.readingId,
    },
  };
}

/**
 * Emits a frozen P05 V1.0.1 `SharedLearningEvidenceEvent` for rubric-guided self-assessment.
 * Strictly tagged `evidenceClass: "self-assessment"` and `eligibleForScheduling: false`.
 */
export function emitSharedSelfAssessmentEvidence(
  params: SharedEvidenceTimingAndSession & {
    entity: SharedEntityRef;
    ability: string;
    evaluationMethod: string;
    checkedCriteria: number;
    totalCriteria: number;
    modelRevealed?: boolean;
  }
): SharedLearningEvidenceEvent {
  const occurredAt = params.occurredAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezoneSafe();
  const reasons = params.modelRevealed ? ['model-revealed'] : [];
  const total = Math.max(1, params.totalCriteria);

  return {
    eventId:
      params.eventId ||
      buildSharedEventId(
        params.sourceModule,
        params.sessionId,
        params.exerciseId,
        params.entity.id,
        'self-assessment',
        params.occurrenceIndex
      ),
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt,
    localDate,
    timezone,
    entity: params.entity,
    sourceTargetId: params.entity.id,
    ability: params.ability,
    evidenceClass: 'self-assessment',
    evaluationMethod: params.evaluationMethod,
    outcome: 'self_assessed',
    assistance: { assisted: reasons.length > 0, reasons },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    eligibleForScheduling: false,
    appliedToSchedule: false,
    metadata: {
      checkedCriteria: params.checkedCriteria,
      totalCriteria: total,
      score: Number((params.checkedCriteria / total).toFixed(4)),
    },
  };
}

/**
 * Emits a frozen P05 V1.0.1 `SharedLearningEvidenceEvent` for a held-out assessment attempt.
 * Preserves familiar-retake status and never authorizes SRS schedule overwrite.
 */
export function emitSharedAssessmentAttemptEvidence(
  params: SharedEvidenceTimingAndSession & {
    attempt: AssessmentAttemptRecord;
  }
): SharedLearningEvidenceEvent {
  const { attempt } = params;
  const occurredAt = params.occurredAt || attempt.completedAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezoneSafe();
  const passed =
    attempt.objectiveTotal > 0 && attempt.objectiveCorrect / attempt.objectiveTotal >= 0.8;

  return {
    eventId: params.eventId || `bunsho:assessment:${attempt.id}`,
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId || attempt.id,
    exerciseId: params.exerciseId || attempt.assessmentId,
    occurredAt,
    localDate,
    timezone,
    entity: { domain: 'assessment', kind: 'assessment-item', id: attempt.assessmentId },
    sourceTargetId: attempt.assessmentId,
    ability: `assessment-${attempt.assessmentKind || 'course'}`,
    evidenceClass: 'assessment',
    evaluationMethod: attempt.isFamiliarRetake ? 'held-out-retake' : 'held-out-assessment',
    outcome: passed ? 'passed' : 'completed',
    assistance: {
      assisted: attempt.assistanceUsed.length > 0,
      reasons: [...attempt.assistanceUsed],
    },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    eligibleForScheduling: false,
    appliedToSchedule: false,
    metadata: {
      level: attempt.level,
      isFamiliarRetake: attempt.isFamiliarRetake,
      objectiveCorrect: attempt.objectiveCorrect,
      objectiveTotal: attempt.objectiveTotal,
    },
  };
}

