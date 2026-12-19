/**
 * THIEPN JAPANESE — P05 FINAL CONTRACT ALIGNMENT (Common Pre-Convergence Contract V1.0.1)
 *
 * Executable external compatibility adapters bridging Bunshō V3.1.1's internal
 * domain services, schedulers, evidence, navigation, localization, lexical lookup,
 * and migration exports to the frozen `src/convergence/sharedContract.ts` boundary.
 *
 * Framework-independent: zero React, DOM, Vite, service worker, or localStorage
 * side effects on import.
 */

import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { CURRICULUM_UNITS } from '../data/units';
import type {
  GrammarReviewRecord,
  LearnerSettings,
  PersistedAppState,
  ReviewGrade,
  SentenceReviewRecord,
} from '../types/curriculum';
import { getGrammarFsrsIntervalPreview, scheduleGrammarFsrs } from '../utils/fsrs';
import {
  getGradeIntervalPreview,
  getLocalDateString,
  isGrammarDue,
  isSentenceDue,
  scheduleSentenceReview,
} from '../utils/srs';
import type { BunshoContentService } from './contentService';
import {
  BUNSHO_CONTENT_VERSION,
  BUNSHO_POLICY_VERSION,
  BUNSHO_STORAGE_SCHEMA_VERSION,
  type EntityRef as InternalEntityRef,
  type EvidencePolicyDecision,
  type LearningEvidenceEvent as InternalLearningEvidenceEvent,
  type LexicalCandidate as InternalLexicalCandidate,
  type LexicalLookupPort as InternalLexicalLookupPort,
  type NavigationRequest as InternalNavigationRequest,
  type ReviewIntervalPreview,
} from './contract';
import {
  buildCompleteMigrationExport,
  buildCompleteMigrationExportFromRepository,
  type MigrationExportOptions,
} from './migrationExport';
import type { AsyncBunshoLearnerRepository } from './repository';
import {
  BUNSHO_FSRS45_CONFIG_ID,
  BUNSHO_SM2_CONFIG_ID,
} from './schedulerAdapter';
import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type Domain as SharedDomain,
  type EntityKind as SharedEntityKind,
  type EntityRef as SharedEntityRef,
  type EvidenceClass as SharedEvidenceClass,
  type LearningEvidenceEvent as SharedLearningEvidenceEvent,
  type LexicalCandidate as SharedLexicalCandidate,
  type LexicalLookupPort as SharedLexicalLookupPort,
  type LexicalLookupRequest as SharedLexicalLookupRequest,
  type LexicalSenseRef as SharedLexicalSenseRef,
  type LocalizationPort as SharedLocalizationPort,
  type LocalizationProfile as SharedLocalizationProfile,
  type LookupResult as SharedLookupResult,
  type MigrationPackageEnvelope,
  type NavigationPort as SharedNavigationPort,
  type NavigationRequest as SharedNavigationRequest,
  type NavigationResult as SharedNavigationResult,
  type ReviewRating as SharedReviewRating,
  type ReviewTargetEnvelope as SharedReviewTargetEnvelope,
  type UiLanguage as SharedUiLanguage,
} from './sharedContract';

// ---------------------------------------------------------------------------
// §5. Entity & Ability Identity Adapters
// ---------------------------------------------------------------------------

export interface BunshoAbilityMapping {
  ability: string;
  domain: SharedDomain;
  entityKind: SharedEntityKind;
  schedulerKind: 'sm2-bunsho' | 'fsrs45-bunsho' | 'none';
  description: string;
}

/**
 * Authoritative record of Bunshō's actual learning abilities (never inventing unsupported targets).
 */
export const BUNSHO_ABILITY_MAPPINGS: readonly BunshoAbilityMapping[] = [
  {
    ability: 'sentence-recall',
    domain: 'sentence',
    entityKind: 'sentence',
    schedulerKind: 'sm2-bunsho',
    description: 'Independent canonical or mined sentence recall scheduled under sm2-bunsho.',
  },
  {
    ability: 'grammar-recall',
    domain: 'grammar',
    entityKind: 'grammar-target',
    schedulerKind: 'fsrs45-bunsho',
    description: 'Independent grammar target recall scheduled under fsrs45-bunsho.',
  },
  {
    ability: 'grammar-production',
    domain: 'grammar',
    entityKind: 'grammar-target',
    schedulerKind: 'fsrs45-bunsho',
    description: 'Grammar application/production (cloze, transformation, constrained output).',
  },
  {
    ability: 'reading-comprehension',
    domain: 'immersion',
    entityKind: 'reading',
    schedulerKind: 'none',
    description: 'Graded reading comprehension and fluency performance.',
  },
  {
    ability: 'dialogue-production',
    domain: 'sentence',
    entityKind: 'expression',
    schedulerKind: 'none',
    description: 'Interactive dialogue cloze, register branching, and response production.',
  },
  {
    ability: 'conjugation',
    domain: 'grammar',
    entityKind: 'grammar-target',
    schedulerKind: 'none',
    description: 'Morphological verb and adjective inflection drills.',
  },
  {
    ability: 'lexical-encounter',
    domain: 'lexical',
    entityKind: 'lexeme',
    schedulerKind: 'none',
    description:
      'Conservative contextual lexical lookup encounter (exposure or assisted-practice only; never authorizes Kotoba lexical mastery).',
  },
  {
    ability: 'passive-exposure',
    domain: 'immersion',
    entityKind: 'reading',
    schedulerKind: 'none',
    description: 'Non-grading passive viewing or audio playback exposure.',
  },
  {
    ability: 'assessment',
    domain: 'assessment',
    entityKind: 'assessment-item',
    schedulerKind: 'none',
    description: 'Held-out placement, unit, course, and proficiency band assessment evidence.',
  },
] as const;

export function toSharedEntityRef(internal: InternalEntityRef): SharedEntityRef {
  switch (internal.domain) {
    case 'kana':
      return { domain: 'foundations', kind: 'kana', id: internal.id };
    case 'lexeme':
      return { domain: 'lexical', kind: 'lexeme', id: internal.id };
    case 'kanji':
      return { domain: 'lexical', kind: 'kanji', id: internal.id };
    case 'grammar':
      return { domain: 'grammar', kind: 'grammar-target', id: internal.id };
    case 'sentence':
      return { domain: 'sentence', kind: 'sentence', id: internal.id };
    case 'reading':
      return { domain: 'immersion', kind: 'reading', id: internal.id };
    case 'expression':
      return { domain: 'sentence', kind: 'expression', id: internal.id };
    case 'personal':
      return { domain: 'sentence', kind: 'personal-item', id: internal.id };
    case 'assessment':
      return { domain: 'assessment', kind: 'assessment-item', id: internal.id };
  }
}

export function fromSharedEntityRef(shared: SharedEntityRef): InternalEntityRef {
  switch (shared.kind) {
    case 'kana':
      return { domain: 'kana', kind: 'kana-grapheme', id: shared.id };
    case 'lexeme':
      return { domain: 'lexeme', kind: 'lexeme', id: shared.id };
    case 'kanji':
      return { domain: 'kanji', kind: 'kanji', id: shared.id };
    case 'grammar-target':
      return { domain: 'grammar', kind: 'grammar-target', id: shared.id };
    case 'sentence':
      return { domain: 'sentence', kind: 'sentence', id: shared.id };
    case 'reading':
      return { domain: 'reading', kind: 'reading', id: shared.id };
    case 'expression':
    case 'collocation':
      return { domain: 'expression', kind: 'expression', id: shared.id };
    case 'personal-item':
      return { domain: 'personal', kind: 'personal-item', id: shared.id };
    case 'assessment-item':
      return { domain: 'assessment', kind: 'assessment-item', id: shared.id };
  }
}

/**
 * External-contract entity lookup wrapping Bunshō's ordinary-learning content service.
 * Strictly returns `{ status: "restricted" }` for protected assessment entities and
 * `{ status: "unavailable", requiredPack }` for Foundations/Kotoba-owned domains.
 */
export function lookupSharedEntity(
  contentService: BunshoContentService,
  ref: SharedEntityRef
): SharedLookupResult<unknown> {
  if (ref.domain === 'assessment' || ref.kind === 'assessment-item') {
    return { status: 'restricted' };
  }
  if (ref.domain === 'foundations' || ref.kind === 'kana') {
    return { status: 'unavailable', requiredPack: 'foundations-kana' };
  }
  if (ref.domain === 'lexical' || ref.kind === 'lexeme' || ref.kind === 'kanji') {
    return { status: 'unavailable', requiredPack: 'kotoba-lexical' };
  }
  const internalRes = contentService.lookupEntity(fromSharedEntityRef(ref));
  if (internalRes.status === 'found') {
    return { status: 'found', value: internalRes.value };
  }
  if (internalRes.status === 'restricted') {
    return { status: 'restricted' };
  }
  if (internalRes.status === 'unavailable') {
    return { status: 'unavailable', requiredPack: internalRes.requiredPack };
  }
  if (internalRes.status === 'ambiguous') {
    return { status: 'ambiguous', candidates: internalRes.candidates };
  }
  return { status: 'not-found' };
}

// ---------------------------------------------------------------------------
// §4. Lexical Result Semantics & Port Adapters
// ---------------------------------------------------------------------------

export interface NormalizedSharedLexicalResult {
  status: SharedLookupResult<SharedLexicalCandidate[]>['status'];
  /** Candidate groups preserving nested-array semantics for `ambiguous` results */
  groups: SharedLexicalCandidate[][];
  /** Flattened candidates for display convenience */
  candidates: SharedLexicalCandidate[];
  requiredPack?: string;
}

/**
 * Explicitly handles `LookupResult<LexicalCandidate[]>`, including:
 * - `found`: `value: LexicalCandidate[]` -> single candidate group
 * - `ambiguous`: `candidates: LexicalCandidate[][]` -> nested candidate groups
 * - `unavailable` / `not-found` / `restricted`
 */
export function normalizeSharedLexicalResult(
  result: SharedLookupResult<SharedLexicalCandidate[]>
): NormalizedSharedLexicalResult {
  if (result.status === 'found') {
    const arr = Array.isArray(result.value) ? result.value : [];
    return {
      status: 'found',
      groups: arr.length > 0 ? [arr] : [],
      candidates: arr,
    };
  }
  if (result.status === 'ambiguous') {
    const groups = Array.isArray(result.candidates)
      ? result.candidates.filter((g) => Array.isArray(g))
      : [];
    return {
      status: 'ambiguous',
      groups,
      candidates: groups.flat(),
    };
  }
  if (result.status === 'unavailable') {
    return {
      status: 'unavailable',
      requiredPack: result.requiredPack,
      groups: [],
      candidates: [],
    };
  }
  if (result.status === 'restricted') {
    return { status: 'restricted', groups: [], candidates: [] };
  }
  return { status: 'not-found', groups: [], candidates: [] };
}

export function createUnavailableSharedLexicalLookupPort(): SharedLexicalLookupPort {
  return {
    async lookupSurface(): Promise<SharedLookupResult<SharedLexicalCandidate[]>> {
      return { status: 'unavailable', requiredPack: 'kotoba-lexical' };
    },
  };
}

function sharedCandidateToInternal(cand: SharedLexicalCandidate): InternalLexicalCandidate {
  return {
    ref: { domain: 'lexeme', kind: 'lexeme', id: cand.lexemeId },
    // §4: Keep senseRef strictly optional — never fabricate senseIndex 0 when absent
    senseRef: cand.senseRef
      ? {
          lexemeId: cand.senseRef.lexemeId,
          senseIndex: cand.senseRef.senseIndex,
        }
      : undefined,
    surface: cand.writtenForm,
    reading: cand.reading,
    partOfSpeech: cand.partOfSpeech,
    gloss: cand.gloss,
  };
}

/**
 * Adapts a frozen external `SharedLexicalLookupPort` (returning `LookupResult<LexicalCandidate[]>`)
 * into Bunshō's internal `LexicalLookupPort` without fabricating IDs, senses, or gloss languages.
 */
export function adaptSharedLexicalLookupPortToInternal(
  sharedPort: SharedLexicalLookupPort
): InternalLexicalLookupPort {
  return {
    async lookupSurface(request) {
      const sharedReq: SharedLexicalLookupRequest = {
        surface: request.surface,
        reading: request.reading,
        contextJa: request.contextSentence,
        preferredLanguage: request.preferredLanguage,
        limit: request.limit,
      };
      const raw = await sharedPort.lookupSurface(sharedReq);
      const norm = normalizeSharedLexicalResult(raw);

      if (norm.status === 'unavailable') {
        return { status: 'unavailable', requiredPack: norm.requiredPack || 'kotoba-lexical' };
      }
      if (norm.status === 'restricted') {
        return { status: 'restricted' };
      }
      if (norm.status === 'not-found' || norm.candidates.length === 0) {
        return { status: 'not-found', sourceApp: 'kotoba' };
      }
      if (norm.status === 'ambiguous' || norm.candidates.length > 1) {
        return {
          status: 'ambiguous',
          sourceApp: 'kotoba',
          candidates: norm.candidates.map(sharedCandidateToInternal),
        };
      }
      return {
        status: 'found',
        sourceApp: 'kotoba',
        value: sharedCandidateToInternal(norm.candidates[0]),
      };
    },

    async lookupById() {
      // External frozen LexicalLookupPort defines lookupSurface only; do not fabricate ID lookups
      return { status: 'unavailable', requiredPack: 'kotoba-lexical' };
    },
  };
}

/**
 * Adapts a legacy internal `LexicalLookupPort` into the frozen external `SharedLexicalLookupPort`.
 * Preserves conservative `resolution: "candidate"` for unverified single matches and
 * `resolution: "ambiguous"` for multi-candidate sets without fabricating `senseRef` or `glossLanguage`.
 */
export function adaptInternalLexicalLookupPortToShared(
  internalPort: InternalLexicalLookupPort
): SharedLexicalLookupPort {
  return {
    async lookupSurface(request): Promise<SharedLookupResult<SharedLexicalCandidate[]>> {
      const res = await internalPort.lookupSurface({
        surface: request.surface,
        reading: request.reading,
        contextSentence: request.contextJa,
        preferredLanguage: request.preferredLanguage,
        limit: request.limit,
      });

      if (res.status === 'unavailable') {
        return { status: 'unavailable', requiredPack: res.requiredPack };
      }
      if (res.status === 'restricted') {
        return { status: 'restricted' };
      }
      if (res.status === 'not-found') {
        return { status: 'not-found' };
      }
      if (res.status === 'ambiguous') {
        const mapped: SharedLexicalCandidate[] = res.candidates.map((c) => ({
          lexemeId: c.ref.id,
          writtenForm: c.surface,
          reading: c.reading || '',
          resolution: 'ambiguous',
          gloss: c.gloss,
          partOfSpeech: c.partOfSpeech,
        }));
        return { status: 'ambiguous', candidates: mapped.map((m) => [m]) };
      }

      const c = res.value;
      const single: SharedLexicalCandidate = {
        lexemeId: c.ref.id,
        writtenForm: c.surface,
        reading: c.reading || '',
        // §4: A unique written-form/reading match remains a candidate without supporting confirmation
        resolution: 'candidate',
        gloss: c.gloss,
        partOfSpeech: c.partOfSpeech,
      };
      return { status: 'found', value: [single] };
    },
  };
}

// ---------------------------------------------------------------------------
// §6. Scheduler Compatibility Adapter (Date-Only, Strict Target Validation)
// ---------------------------------------------------------------------------

import {readSharedReviewTargets,isValidLocalDateString,type SharedReviewTargetsReadResult,type UnscheduledLegacyTarget} from './reviewRows'
export {readSharedReviewTargets,isValidLocalDateString,type SharedReviewTargetsReadResult,type UnscheduledLegacyTarget}
export interface SharedSchedulerTransitionResult {
  applied: boolean;
  reason?: string;
  nextEnvelope: SharedReviewTargetEnvelope;
  nextRawState: unknown;
  /** §6: Explicitly states that pure calculation adapters do not provide persistent event deduplication */
  deduplicationScope: 'pure-calculation-only-host-ledger-required';
}

function validateBunshoEnvelopeIdentity(envelope: SharedReviewTargetEnvelope): string | null {
  if (envelope.sourceApp !== 'bunsho') {
    return `Rejected foreign sourceApp "${envelope.sourceApp}"; Bunshō scheduler only handles "bunsho".`;
  }
  if (envelope.schedulerKind !== 'sm2-bunsho' && envelope.schedulerKind !== 'fsrs45-bunsho') {
    return `Rejected incompatible schedulerKind "${envelope.schedulerKind}"; Bunshō only supports "sm2-bunsho" and "fsrs45-bunsho".`;
  }
  if (envelope.due.precision !== 'local-date' || !isValidLocalDateString(envelope.due.dueDate)) {
    return `Rejected due descriptor precision "${envelope.due.precision}"; Bunshō preserves date-only local-date scheduling.`;
  }
  if (!envelope.sourceTargetId || envelope.sourceTargetId !== envelope.entity.id) {
    return `Rejected mismatched target identity: sourceTargetId "${envelope.sourceTargetId}" does not match entity.id "${envelope.entity.id}".`;
  }
  if (envelope.schedulerKind === 'sm2-bunsho') {
    if (envelope.entity.domain !== 'sentence') {
      return `Rejected entity domain "${envelope.entity.domain}" for sm2-bunsho (expected "sentence").`;
    }
    const raw = envelope.rawState as Partial<SentenceReviewRecord> | null | undefined;
    if (raw && typeof raw.sentenceId === 'string' && raw.sentenceId !== envelope.sourceTargetId) {
      return `Rejected rawState identity mismatch: rawState.sentenceId "${raw.sentenceId}" !== sourceTargetId "${envelope.sourceTargetId}".`;
    }
  }
  if (envelope.schedulerKind === 'fsrs45-bunsho') {
    if (envelope.entity.domain !== 'grammar' || envelope.entity.kind !== 'grammar-target') {
      return `Rejected entity "${envelope.entity.domain}/${envelope.entity.kind}" for fsrs45-bunsho (expected "grammar/grammar-target").`;
    }
    const raw = envelope.rawState as Partial<GrammarReviewRecord> | null | undefined;
    if (raw && typeof raw.grammarId === 'string' && raw.grammarId !== envelope.sourceTargetId) {
      return `Rejected rawState identity mismatch: rawState.grammarId "${raw.grammarId}" !== sourceTargetId "${envelope.sourceTargetId}".`;
    }
  }
  return null;
}

const VALID_SHARED_REVIEW_RATINGS = new Set<string>(['again', 'hard', 'good', 'easy']);

export function createSharedSchedulerAdapter() {
  const applyTransition = (
    envelope: SharedReviewTargetEnvelope,
    rating: SharedReviewRating,
    options?: {
      reviewedAtLocalDate?: string;
      eventId?: string;
      expectedEntityId?: string;
      evidence?: SharedLearningEvidenceEvent;
    }
  ): SharedSchedulerTransitionResult => {
    const err = validateBunshoEnvelopeIdentity(envelope);
    if (err) {
      return {
        applied: false,
        reason: err,
        nextEnvelope: envelope,
        nextRawState: envelope.rawState,
        deduplicationScope: 'pure-calculation-only-host-ledger-required',
      };
    }
    if (!VALID_SHARED_REVIEW_RATINGS.has(String(rating))) {
      return {
        applied: false,
        reason: `Rejected invalid review rating "${String(rating)}"; expected again | hard | good | easy.`,
        nextEnvelope: envelope,
        nextRawState: envelope.rawState,
        deduplicationScope: 'pure-calculation-only-host-ledger-required',
      };
    }
    if (options?.expectedEntityId && options.expectedEntityId !== envelope.entity.id) {
      return {
        applied: false,
        reason: `Refused cross-entity transition: expected "${options.expectedEntityId}", received "${envelope.entity.id}".`,
        nextEnvelope: envelope,
        nextRawState: envelope.rawState,
        deduplicationScope: 'pure-calculation-only-host-ledger-required',
      };
    }
    if (envelope.suspended) {
      return {
        applied: false,
        reason: 'Target is suspended; resume before scheduling a review transition.',
        nextEnvelope: envelope,
        nextRawState: envelope.rawState,
        deduplicationScope: 'pure-calculation-only-host-ledger-required',
      };
    }
    if (options?.evidence) {
      const policy = evaluateSharedEvidencePolicy(options.evidence);
      if (!policy.authorizesSchedulerUpdate) {
        return {
          applied: false,
          reason: `Evidence rejected by authoritative Bunshō policy: ${policy.reason}`,
          nextEnvelope: envelope,
          nextRawState: envelope.rawState,
          deduplicationScope: 'pure-calculation-only-host-ledger-required',
        };
      }
      if (options.evidence.entity.id !== envelope.entity.id) {
        return {
          applied: false,
          reason: `Evidence entity "${options.evidence.entity.id}" does not match target "${envelope.entity.id}".`,
          nextEnvelope: envelope,
          nextRawState: envelope.rawState,
          deduplicationScope: 'pure-calculation-only-host-ledger-required',
        };
      }
    }

    const today = options?.reviewedAtLocalDate || getLocalDateString();

    if (envelope.schedulerKind === 'sm2-bunsho') {
      const prev = envelope.rawState as SentenceReviewRecord | undefined;
      const nextRecord = scheduleSentenceReview(
        prev,
        envelope.sourceTargetId,
        rating as ReviewGrade,
        today,
        options?.eventId
      );
      return {
        applied: true,
        nextEnvelope: {
          ...envelope,
          due: { precision: 'local-date', dueDate: nextRecord.dueDate },
          rawState: nextRecord,
          revision: (envelope.revision ?? 0) + 1,
        },
        nextRawState: nextRecord,
        deduplicationScope: 'pure-calculation-only-host-ledger-required',
      };
    }

    const prev = envelope.rawState as GrammarReviewRecord | undefined;
    const nextRecord = scheduleGrammarFsrs(
      prev,
      envelope.sourceTargetId,
      rating as ReviewGrade,
      today,
      options?.eventId
    );
    return {
      applied: true,
      nextEnvelope: {
        ...envelope,
        due: { precision: 'local-date', dueDate: nextRecord.dueDate },
        rawState: nextRecord,
        revision: (envelope.revision ?? 0) + 1,
      },
      nextRawState: nextRecord,
      deduplicationScope: 'pure-calculation-only-host-ledger-required',
    };
  };

  return {
    deduplicationGuarantee: 'pure-calculation-only-host-ledger-required' as const,
    idempotencyLimitationNotice:
      'Bounded committedReviewEventIds (500) and lastEventId do not establish unlimited historical idempotency; the unified host MUST enforce a persistent event ledger and revision checks.' as const,
    readTargets: readSharedReviewTargets,

    validateEnvelope(envelope: SharedReviewTargetEnvelope): { valid: boolean; reason?: string } {
      const err = validateBunshoEnvelopeIdentity(envelope);
      return err ? { valid: false, reason: err } : { valid: true };
    },

    isDue(
      envelope: SharedReviewTargetEnvelope,
      asOfLocalDate: string = getLocalDateString()
    ): boolean {
      if (envelope.suspended) return false;
      if (validateBunshoEnvelopeIdentity(envelope) !== null) return false;
      if (envelope.schedulerKind === 'sm2-bunsho') {
        const raw = envelope.rawState as SentenceReviewRecord | undefined;
        if (raw && isValidLocalDateString(raw.dueDate)) {
          return isSentenceDue(raw, asOfLocalDate);
        }
        return envelope.due.precision === 'local-date' && envelope.due.dueDate <= asOfLocalDate;
      }
      const raw = envelope.rawState as GrammarReviewRecord | undefined;
      if (raw && isValidLocalDateString(raw.dueDate)) {
        return isGrammarDue(raw, asOfLocalDate);
      }
      return envelope.due.precision === 'local-date' && envelope.due.dueDate <= asOfLocalDate;
    },

    previewIntervals(
      envelope: SharedReviewTargetEnvelope,
      asOfLocalDate: string = getLocalDateString(),
      lang: SharedUiLanguage = 'en'
    ): ReviewIntervalPreview {
      const err = validateBunshoEnvelopeIdentity(envelope);
      if (err) {
        throw new Error(err);
      }
      if (envelope.schedulerKind === 'sm2-bunsho') {
        return getGradeIntervalPreview(
          envelope.rawState as SentenceReviewRecord | undefined,
          asOfLocalDate,
          lang
        );
      }
      return getGrammarFsrsIntervalPreview(
        envelope.rawState as GrammarReviewRecord | undefined,
        asOfLocalDate,
        lang
      );
    },

    applyTransition,

    /**
     * §8: State-level transition validating that the supplied envelope corresponds to
     * the current authoritative record in `state` before applying a transition.
     */
    applyTransitionToState(
      state: PersistedAppState,
      envelope: SharedReviewTargetEnvelope,
      rating: SharedReviewRating,
      options?: {
        reviewedAtLocalDate?: string;
        eventId?: string;
        expectedEntityId?: string;
        evidence?: SharedLearningEvidenceEvent;
      }
    ): {
      state: PersistedAppState;
      transition: SharedSchedulerTransitionResult;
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
            reason: `Duplicate eventId "${options.eventId}" already committed in bounded state log.`,
            nextEnvelope: envelope,
            nextRawState: envelope.rawState,
            deduplicationScope: 'pure-calculation-only-host-ledger-required',
          },
        };
      }

      if (envelope.schedulerKind === 'sm2-bunsho') {
        const authRec = state.records?.[envelope.sourceTargetId];
        if (authRec) {
          if (authRec.suspended) {
            return {
              state,
              transition: {
                applied: false,
                reason: `Authoritative sentence target "${envelope.sourceTargetId}" is suspended in state.`,
                nextEnvelope: envelope,
                nextRawState: authRec,
                deduplicationScope: 'pure-calculation-only-host-ledger-required',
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
                reason: `Envelope rawState does not match authoritative sentence record "${envelope.sourceTargetId}" in state.`,
                nextEnvelope: envelope,
                nextRawState: authRec,
                deduplicationScope: 'pure-calculation-only-host-ledger-required',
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
                reason: `Authoritative grammar target "${envelope.sourceTargetId}" is suspended in state.`,
                nextEnvelope: envelope,
                nextRawState: authRec,
                deduplicationScope: 'pure-calculation-only-host-ledger-required',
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
                reason: `Envelope rawState does not match authoritative grammar record "${envelope.sourceTargetId}" in state.`,
                nextEnvelope: envelope,
                nextRawState: authRec,
                deduplicationScope: 'pure-calculation-only-host-ledger-required',
              },
            };
          }
        }
      }

      const transition = applyTransition(envelope, rating, options);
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
    },
  };
}

// ---------------------------------------------------------------------------
// §7 & §8. Shared Evidence Interoperability & Stable Event Identities
// ---------------------------------------------------------------------------

function fnv1aHex(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function getRuntimeTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

/**
 * §8: Produces a deterministic stable event ID tied to the specific session, exercise,
 * action, entity, and occurrence index.
 *
 * - Component remounts / effect reruns for the same occurrence produce the SAME eventId.
 * - Distinct encounters (different sessionId, exerciseId, actionKey, or occurrenceIndex)
 *   produce DIFFERENT eventIds even when referencing the same lexeme.
 */
export function buildStableEvidenceEventId(parts: {
  sourceApp?: 'bunsho';
  sourceModule: string;
  sessionId: string;
  exerciseId: string;
  entityId: string;
  actionKey?: string;
  occurrenceIndex?: number;
}): string {
  const sourceApp = parts.sourceApp ?? 'bunsho';
  const canonical = [
    sourceApp,
    parts.sourceModule,
    parts.sessionId,
    parts.exerciseId,
    parts.entityId,
    parts.actionKey ?? 'action',
    String(parts.occurrenceIndex ?? 0),
  ].join('|');
  const digest = fnv1aHex(canonical);
  const safeMod = parts.sourceModule.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `${sourceApp}:${safeMod}:${digest}`;
}

export interface CreateSharedEvidenceParams {
  eventId?: string;
  sourceModule: string;
  sessionId: string;
  exerciseId: string;
  occurredAt?: string;
  localDate?: string;
  timezone?: string;
  entity: SharedEntityRef;
  sourceTargetId?: string;
  senseRef?: SharedLexicalSenseRef;
  ability: string;
  evidenceClass: SharedEvidenceClass;
  evaluationMethod: string;
  outcome: string;
  assistance?: { assisted: boolean; reasons: string[] };
  responseTimeMs?: number;
  rating?: SharedReviewRating;
  actionKey?: string;
  occurrenceIndex?: number;
  eligibleForScheduling?: boolean;
  appliedToSchedule?: boolean;
  metadata?: Record<string, unknown>;
}

export function createSharedLearningEvidenceEvent(
  params: CreateSharedEvidenceParams
): SharedLearningEvidenceEvent {
  const occurredAt = params.occurredAt || new Date().toISOString();
  const localDate = params.localDate || getLocalDateString();
  const timezone = params.timezone || getRuntimeTimezone();
  const eventId =
    params.eventId ||
    buildStableEvidenceEventId({
      sourceApp: 'bunsho',
      sourceModule: params.sourceModule,
      sessionId: params.sessionId,
      exerciseId: params.exerciseId,
      entityId: params.entity.id,
      actionKey: params.actionKey,
      occurrenceIndex: params.occurrenceIndex,
    });

  return {
    eventId,
    sourceApp: 'bunsho',
    sourceModule: params.sourceModule,
    sessionId: params.sessionId,
    exerciseId: params.exerciseId,
    occurredAt,
    localDate,
    timezone,
    entity: params.entity,
    sourceTargetId: params.sourceTargetId,
    senseRef: params.senseRef,
    ability: params.ability,
    evidenceClass: params.evidenceClass,
    evaluationMethod: params.evaluationMethod,
    outcome: params.outcome,
    assistance: params.assistance ?? { assisted: false, reasons: [] },
    contentVersion: BUNSHO_CONTENT_VERSION,
    policyVersion: BUNSHO_POLICY_VERSION,
    responseTimeMs: params.responseTimeMs,
    rating: params.rating,
    eligibleForScheduling: params.eligibleForScheduling,
    appliedToSchedule: params.appliedToSchedule,
    metadata: params.metadata,
  };
}

export function toSharedLearningEvidenceEvent(
  internal: InternalLearningEvidenceEvent,
  context: {
    sourceModule: string;
    sessionId: string;
    exerciseId: string;
    evaluationMethod: string;
    localDate?: string;
    timezone?: string;
    senseRef?: SharedLexicalSenseRef;
    occurrenceIndex?: number;
  }
): SharedLearningEvidenceEvent {
  const sharedEntity = toSharedEntityRef(internal.entity);
  const evidenceClass: SharedEvidenceClass =
    internal.outcome === 'self_assessed' ? 'self-assessment' : internal.evidenceClass;
  const derivedLocalDate =
    context.localDate ||
    (internal.timestamp && internal.timestamp.length >= 10
      ? internal.timestamp.slice(0, 10)
      : getLocalDateString());

  return {
    eventId: internal.eventId,
    sourceApp: internal.sourceApp,
    sourceModule: context.sourceModule,
    sessionId: internal.context?.sessionId || context.sessionId,
    exerciseId: context.exerciseId,
    occurredAt: internal.timestamp,
    localDate: derivedLocalDate,
    timezone: context.timezone || getRuntimeTimezone(),
    entity: sharedEntity,
    sourceTargetId: internal.entity.id,
    senseRef: context.senseRef,
    ability: internal.ability,
    evidenceClass,
    evaluationMethod: context.evaluationMethod,
    outcome: internal.outcome,
    assistance: internal.assistance ?? { assisted: false, reasons: [] },
    contentVersion: internal.contentVersion,
    policyVersion: internal.policyVersion,
    responseTimeMs: internal.latencyMs,
    rating: internal.rating,
    metadata: internal.context ? { ...internal.context } : undefined,
  };
}

/**
 * §7: Authoritative Bunshō domain policy gate over frozen `SharedLearningEvidenceEvent`.
 *
 * CRITICAL: Treats `event.eligibleForScheduling` and `event.appliedToSchedule` strictly as
 * untrusted descriptive metadata — never as external authorization to mutate a scheduler.
 */
export function evaluateSharedEvidencePolicy(
  event: SharedLearningEvidenceEvent
): EvidencePolicyDecision {
  if (event.sourceApp !== 'bunsho') {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Foreign sourceApp "${event.sourceApp}" cannot directly mutate Bunshō schedulers.`,
    };
  }

  if (
    event.evidenceClass === 'exposure' ||
    event.evidenceClass === 'assisted-practice' ||
    event.evidenceClass === 'inference' ||
    event.evidenceClass === 'self-assessment' ||
    event.evidenceClass === 'non-learning'
  ) {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Evidence class "${event.evidenceClass}" never authorizes scheduler updates or independent mastery.`,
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
      reason: `Outcome "${event.outcome}" is non-grading and never mutates SRS schedules.`,
    };
  }

  if (event.assistance.assisted) {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Assisted/compromised attempt (${event.assistance.reasons.join(', ') || 'assisted'}) cannot authorize independent mastery or scheduler promotion.`,
    };
  }

  if (event.entity.domain === 'lexical' || event.entity.domain === 'foundations') {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: false,
      scope: 'none',
      reason: `Bunshō does not hold scheduler authority over companion domain "${event.entity.domain}".`,
    };
  }

  if (event.evidenceClass === 'assessment') {
    return {
      authorizesSchedulerUpdate: false,
      authorizesMasteryPromotion: event.outcome === 'correct' || event.outcome === 'passed',
      scope: 'target-only',
      reason:
        'Held-out assessment evidence is tracked independently and never directly overwrites SRS schedules.',
    };
  }

  return {
    authorizesSchedulerUpdate: true,
    authorizesMasteryPromotion:
      event.outcome === 'correct' ||
      event.outcome === 'good' ||
      event.outcome === 'easy' ||
      event.outcome === 'passed',
    scope: 'target-only',
    reason:
      'Unassisted Bunshō evidence satisfies authoritative domain policy for target-scoped scheduling.',
  };
}

export interface HistoricalEvidenceAuditResult {
  qualifiedEvents: SharedLearningEvidenceEvent[];
  exclusionReasons: string[];
  excludedCount: number;
}

/**
 * §7: Audits legacy persisted Bunshō collections for shared `LearningEvidenceEvent` eligibility.
 * Never fabricates session IDs, exercise IDs, exact timestamps, or learner timezones for
 * historical records that did not record them — retains all such records verbatim in
 * `originalBundle` and reports exact exclusion reasons.
 */
export function auditHistoricalEvidenceEligibility(
  state: PersistedAppState
): HistoricalEvidenceAuditResult {
  const exclusionReasons: string[] = [];
  let excludedCount = 0;

  const sentenceRecCount = Object.keys(state.records || {}).length;
  if (sentenceRecCount > 0) {
    excludedCount += sentenceRecCount;
    exclusionReasons.push(
      `records (${sentenceRecCount}): historical SM-2 state stores date-only lastReviewedDate without sessionId, exerciseId, exact timestamp, or timezone; preserved verbatim in originalBundle and reviewTargets.`
    );
  }

  const grammarRecCount = Object.keys(state.grammarRecords || {}).length;
  if (grammarRecCount > 0) {
    excludedCount += grammarRecCount;
    exclusionReasons.push(
      `grammarRecords (${grammarRecCount}): historical FSRS-4.5 state stores date-only lastReviewedDate without sessionId, exerciseId, exact timestamp, or timezone; preserved verbatim in originalBundle and reviewTargets.`
    );
  }

  const practiceCount = (state.practiceHistory || []).length;
  if (practiceCount > 0) {
    excludedCount += practiceCount;
    exclusionReasons.push(
      `practiceHistory (${practiceCount}): aggregate session summaries without per-item exerciseId or recorded timezone; preserved verbatim in originalBundle.`
    );
  }

  const dialogueCount = (state.dialogueHistory || []).length;
  if (dialogueCount > 0) {
    excludedCount += dialogueCount;
    exclusionReasons.push(
      `dialogueHistory (${dialogueCount}): historical dialogue turns lack recorded localDate/timezone metadata; preserved verbatim in originalBundle without fabricated timezone.`
    );
  }

  const assessmentCount = (state.assessmentAttempts || []).length;
  if (assessmentCount > 0) {
    excludedCount += assessmentCount;
    exclusionReasons.push(
      `assessmentAttempts (${assessmentCount}): historical attempt summaries lack per-item exerciseId and recorded timezone; preserved verbatim in originalBundle.`
    );
  }

  const fluencyCount = (state.readingFluencyLogs || []).length;
  if (fluencyCount > 0) {
    excludedCount += fluencyCount;
    exclusionReasons.push(
      `readingFluencyLogs (${fluencyCount}): historical fluency logs lack sessionId, exerciseId, and recorded timezone; preserved verbatim in originalBundle.`
    );
  }

  return {
    qualifiedEvents: [],
    exclusionReasons,
    excludedCount,
  };
}

// ---------------------------------------------------------------------------
// §9. Navigation Interoperability (`SharedNavigationPort` & Origin Registry)
// ---------------------------------------------------------------------------

export interface BunshoOriginContextRecord {
  originToken: string;
  screenId?: string;
  unitId?: string;
  readingId?: string;
  blockIndex?: number;
  level?: string;
  route?: string;
  metadata?: Record<string, unknown>;
}

export function createOriginContextRegistry() {
  const store = new Map<string, BunshoOriginContextRecord>();
  return {
    register(context: Omit<BunshoOriginContextRecord, 'originToken'>): string {
      const fingerprint = JSON.stringify({
        screenId: context.screenId ?? null,
        unitId: context.unitId ?? null,
        readingId: context.readingId ?? null,
        blockIndex: context.blockIndex ?? null,
        level: context.level ?? null,
        route: context.route ?? null,
      });
      const token = `bunsho:origin:${fnv1aHex(fingerprint)}`;
      store.set(token, { originToken: token, ...context });
      return token;
    },
    resolve(originToken: string): BunshoOriginContextRecord | undefined {
      return store.get(originToken);
    },
    clear(): void {
      store.clear();
    },
  };
}

/**
 * §11: Resolves a canonical Bunshō `lessonId` from actual Bunshō curriculum identities
 * (`GRAMMAR_ACADEMY_LESSONS` / `CURRICULUM_UNITS`) rather than inventing arbitrary strings.
 */
export function resolveBunshoCurriculumLessonId(params: {
  lessonId?: string;
  unitId?: string;
  level?: string;
  section?: 'courses' | 'sentences' | 'grammar' | 'reading' | 'unit';
}): string {
  if (params.lessonId) {
    return params.lessonId;
  }
  if (params.unitId) {
    if (params.section === 'grammar') {
      const grammarLesson = GRAMMAR_ACADEMY_LESSONS.find((l) => l.unitId === params.unitId);
      if (grammarLesson) return grammarLesson.id;
    }
    const unit = CURRICULUM_UNITS.find((u) => u.id === params.unitId);
    if (unit) return unit.id;
    return params.unitId;
  }
  if (params.level) {
    const firstUnitForLevel = CURRICULUM_UNITS.find((u) => u.level === params.level);
    if (firstUnitForLevel) {
      if (params.section === 'grammar') {
        const grammarLesson = GRAMMAR_ACADEMY_LESSONS.find(
          (l) => l.unitId === firstUnitForLevel.id
        );
        if (grammarLesson) return grammarLesson.id;
      }
      return firstUnitForLevel.id;
    }
  }
  return CURRICULUM_UNITS[0].id;
}

export function toSharedNavigationRequest(
  internal: InternalNavigationRequest,
  origin?: string,
  originRegistry?: ReturnType<typeof createOriginContextRegistry>
): SharedNavigationRequest {
  const effectiveOrigin = (() => {
    if (origin) return origin;
    if (!originRegistry) return undefined;
    if (internal.type === 'open-lesson' && (internal.unitId || internal.level || internal.section)) {
      return originRegistry.register({
        screenId: internal.section || 'lesson',
        unitId: internal.unitId,
        level: internal.level,
        metadata: {
          section: internal.section,
          lessonId: internal.lessonId,
        },
      });
    }
    if (internal.type === 'open-practice' && (internal.unitId || internal.level || internal.mode)) {
      return originRegistry.register({
        screenId: 'practice',
        unitId: internal.unitId,
        level: internal.level,
        metadata: { mode: internal.mode },
      });
    }
    if (internal.type === 'open-review' && (internal.unitId || internal.level || internal.scope)) {
      return originRegistry.register({
        screenId: 'review',
        unitId: internal.unitId,
        level: internal.level,
        metadata: { scope: internal.scope, durationMinutes: internal.durationMinutes },
      });
    }
    if (internal.type === 'open-entity' && internal.context) {
      return originRegistry.register({
        screenId: 'entity',
        unitId: internal.context.unitId,
        level: internal.context.level,
        metadata: { mode: internal.context.mode },
      });
    }
    return undefined;
  })();

  switch (internal.type) {
    case 'open-entity':
      return {
        type: 'open-entity',
        entity: toSharedEntityRef(internal.entity),
        origin: effectiveOrigin,
      };
    case 'open-lesson':
      return {
        type: 'open-lesson',
        sourceApp: 'bunsho',
        lessonId: resolveBunshoCurriculumLessonId({
          lessonId: internal.lessonId,
          unitId: internal.unitId,
          level: internal.level,
          section: internal.section,
        }),
        origin: effectiveOrigin,
      };
    case 'open-practice':
      return {
        type: 'open-practice',
        sourceApp: 'bunsho',
        mode: internal.mode,
        entityIds: internal.targetIds,
        origin: effectiveOrigin,
      };
    case 'open-review':
      return {
        type: 'open-review',
        sourceApp: 'bunsho',
        targetIds: internal.unitId ? [internal.unitId] : undefined,
        origin: effectiveOrigin,
      };
    case 'open-dictionary':
      return {
        type: 'open-dictionary',
        query: internal.surface,
        reading: internal.reading,
        contextJa: internal.contextSentence,
        sourceRef: internal.entity ? toSharedEntityRef(internal.entity) : undefined,
        origin: effectiveOrigin,
      };
    case 'return-context':
      return {
        type: 'return-origin',
        origin: effectiveOrigin,
      };
  }
}

export function fromSharedNavigationRequest(
  shared: SharedNavigationRequest,
  originRegistry?: ReturnType<typeof createOriginContextRegistry>
): InternalNavigationRequest {
  const originCtx =
    shared.origin && originRegistry ? originRegistry.resolve(shared.origin) : undefined;

  switch (shared.type) {
    case 'open-entity':
      return {
        type: 'open-entity',
        entity: fromSharedEntityRef(shared.entity),
        context: originCtx
          ? {
              unitId: originCtx.unitId,
              level: originCtx.level,
              mode:
                typeof originCtx.metadata?.mode === 'string'
                  ? originCtx.metadata.mode
                  : undefined,
            }
          : undefined,
      };
    case 'open-lesson': {
      const grammarLesson = GRAMMAR_ACADEMY_LESSONS.find((l) => l.id === shared.lessonId);
      const unit =
        CURRICULUM_UNITS.find((u) => u.id === shared.lessonId) ||
        (grammarLesson ? CURRICULUM_UNITS.find((u) => u.id === grammarLesson.unitId) : undefined);
      const sectionMeta = originCtx?.metadata?.section as
        | 'courses'
        | 'sentences'
        | 'grammar'
        | 'reading'
        | 'unit'
        | undefined;
      return {
        type: 'open-lesson',
        lessonId: shared.lessonId,
        unitId: originCtx?.unitId ?? grammarLesson?.unitId ?? unit?.id,
        level: originCtx?.level ?? grammarLesson?.level ?? unit?.level,
        section: sectionMeta ?? (grammarLesson ? 'grammar' : unit ? 'unit' : undefined),
      };
    }
    case 'open-practice':
      return {
        type: 'open-practice',
        mode: shared.mode,
        unitId: originCtx?.unitId,
        level: originCtx?.level,
        targetIds: shared.entityIds,
      };
    case 'open-review':
      return {
        type: 'open-review',
        scope:
          (originCtx?.metadata?.scope as
            | 'sentences'
            | 'grammar'
            | 'mined'
            | 'all'
            | 'workout'
            | undefined) ?? 'all',
        unitId: originCtx?.unitId ?? shared.targetIds?.[0],
        level: originCtx?.level,
      };
    case 'open-dictionary':
      return {
        type: 'open-dictionary',
        surface: shared.query,
        reading: shared.reading,
        contextSentence: shared.contextJa,
        entity: shared.sourceRef ? fromSharedEntityRef(shared.sourceRef) : undefined,
      };
    case 'return-origin':
      return {
        type: 'return-context',
      };
  }
}

export interface CreateSharedNavigationPortOptions {
  hostPort?: SharedNavigationPort;
  standaloneHandler?: (request: SharedNavigationRequest) => boolean | void;
}

/**
 * Implements the exact frozen `SharedNavigationPort` (`dispatch(request)`).
 * §9: When `hostPort` handles the request, standalone handlers or external links are NEVER invoked.
 */
export function createSharedNavigationPort(
  options: CreateSharedNavigationPortOptions = {}
): SharedNavigationPort {
  return {
    async dispatch(request: SharedNavigationRequest): Promise<SharedNavigationResult> {
      if (options.hostPort) {
        const hostResult = await options.hostPort.dispatch(request);
        if (hostResult.handled) {
          return {
            handled: true,
            strategy: hostResult.strategy === 'standalone' ? 'host' : hostResult.strategy,
            reason: hostResult.reason,
          };
        }
      }

      if (request.type === 'open-dictionary') {
        return {
          handled: false,
          strategy: 'unhandled',
          reason: 'kotoba-dictionary-unavailable',
        };
      }

      if (options.standaloneHandler) {
        const handled = options.standaloneHandler(request);
        if (handled !== false) {
          return { handled: true, strategy: 'standalone' };
        }
      }

      return {
        handled: true,
        strategy: 'standalone',
      };
    },
  };
}

// ---------------------------------------------------------------------------
// §10. Localization Interoperability (`SharedLocalizationPort`)
// ---------------------------------------------------------------------------

/**
 * Translates Bunshō's `LearnerSettings` into the frozen `SharedLocalizationProfile`:
 * - `comparisonLanguage: 'none'` -> `null`
 * - `translationLanguage: 'hidden'` -> `translationHidden: true` (preserving `explanationLanguage`)
 * - Preserves EN/KO/DE and domain answer language (`ja`).
 */
export function toSharedLocalizationProfile(
  settings: LearnerSettings,
  options?: { answerLanguage?: SharedLocalizationProfile['answerLanguage'] }
): SharedLocalizationProfile {
  const uiLanguage: SharedUiLanguage = settings.uiLanguage || 'en';
  const translationHidden = settings.translationLanguage === 'hidden';
  const explanationLanguage: SharedUiLanguage =
    settings.translationLanguage === 'en' ||
    settings.translationLanguage === 'ko' ||
    settings.translationLanguage === 'de'
      ? settings.translationLanguage
      : uiLanguage;
  const comparisonLanguage: SharedUiLanguage | null =
    settings.comparisonLanguage && settings.comparisonLanguage !== 'none'
      ? settings.comparisonLanguage
      : null;

  return {
    uiLanguage,
    explanationLanguage,
    answerLanguage: options?.answerLanguage ?? 'ja',
    comparisonLanguage,
    translationHidden,
  };
}

/**
 * Losslessly maps a frozen `SharedLocalizationProfile` back into a partial Bunshō
 * `LearnerSettings` update without touching or resetting learner progress.
 */
export function fromSharedLocalizationProfile(
  profile: SharedLocalizationProfile,
  existingSettings?: Partial<LearnerSettings>
): Partial<LearnerSettings> {
  return {
    ...existingSettings,
    uiLanguage: profile.uiLanguage,
    translationLanguage: profile.translationHidden ? 'hidden' : profile.explanationLanguage,
    comparisonLanguage: profile.comparisonLanguage ?? 'none',
  };
}

export function createSharedLocalizationPort(options: {
  getSettings: () => LearnerSettings;
  answerLanguage?: SharedLocalizationProfile['answerLanguage'];
  subscribeSettings?: (listener: (nextSettings: LearnerSettings) => void) => () => void;
}): SharedLocalizationPort {
  return {
    getProfile(): SharedLocalizationProfile {
      return toSharedLocalizationProfile(options.getSettings(), {
        answerLanguage: options.answerLanguage,
      });
    },
    subscribe: options.subscribeSettings
      ? (listener) =>
          options.subscribeSettings!((nextSettings) => {
            listener(
              toSharedLocalizationProfile(nextSettings, {
                answerLanguage: options.answerLanguage,
              })
            );
          })
      : undefined,
  };
}

// ---------------------------------------------------------------------------
// §11. Migration Package Compatibility (`MigrationPackageEnvelope`)
// ---------------------------------------------------------------------------

export interface SharedMigrationEnvelopeOptions extends MigrationExportOptions {
  /** Optional already-qualified new-format shared evidence events to include */
  qualifiedEvidenceEvents?: SharedLearningEvidenceEvent[];
}

/**
 * Constructs the frozen P05 V1.0.1 `MigrationPackageEnvelope` wrapping Bunshō's
 * complete verbatim `ExtendedMigrationExportBundle` inside `originalBundle`.
 *
 * - Zero learner data discarded.
 * - Unscheduled legacy targets are reported in `exclusions` rather than fabricating due dates.
 * - Historical records lacking session/exercise/timestamp/timezone metadata remain verbatim
 *   in `originalBundle` and are explicitly listed in `exclusions`.
 */
export function buildSharedMigrationPackageEnvelope(
  state: PersistedAppState,
  options?: SharedMigrationEnvelopeOptions
): MigrationPackageEnvelope {
  const exportedAt = options?.exportedAt || new Date().toISOString();
  const originalBundle = buildCompleteMigrationExport(state, {
    ...options,
    exportedAt,
  });
  const { scheduled, unscheduled } = readSharedReviewTargets(state);
  const historicalAudit = auditHistoricalEvidenceEligibility(state);

  const exclusions: string[] = [
    ...originalBundle.manifest.exclusions,
    ...unscheduled.map(
      (u) =>
        `unscheduled-target:${u.sourceTargetId} (${u.schedulerKind}) — ${u.reason}`
    ),
    ...historicalAudit.exclusionReasons,
  ];

  const evidenceEvents: SharedLearningEvidenceEvent[] = [
    ...historicalAudit.qualifiedEvents,
    ...(options?.qualifiedEvidenceEvents || []),
  ];

  return {
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    sourceApp: 'bunsho',
    sourceSchemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
    exportedAt,
    recordCounts: {
      ...originalBundle.manifest.recordCounts,
      scheduledSharedReviewTargets: scheduled.length,
      unscheduledLegacyTargets: unscheduled.length,
      qualifiedSharedEvidenceEvents: evidenceEvents.length,
      excludedHistoricalEvidenceRecords: historicalAudit.excludedCount,
    },
    exclusions,
    reviewTargets: scheduled,
    evidenceEvents,
    originalBundle,
  };
}

/**
 * Asynchronous repository-backed wrapper producing the frozen `MigrationPackageEnvelope`
 * while preserving raw un-normalized storage payload, rollback snapshot, and diagnostics
 * verbatim inside `originalBundle`.
 */
export async function buildSharedMigrationPackageEnvelopeFromRepository(
  repo: AsyncBunshoLearnerRepository,
  options?: SharedMigrationEnvelopeOptions
): Promise<MigrationPackageEnvelope> {
  const exportedAt = options?.exportedAt || new Date().toISOString();
  const originalBundle = await buildCompleteMigrationExportFromRepository(repo, {
    ...options,
    exportedAt,
  });
  const state = originalBundle.rawState;
  const { scheduled, unscheduled } = readSharedReviewTargets(state);
  const historicalAudit = auditHistoricalEvidenceEligibility(state);

  const exclusions: string[] = [
    ...originalBundle.manifest.exclusions,
    ...unscheduled.map(
      (u) =>
        `unscheduled-target:${u.sourceTargetId} (${u.schedulerKind}) — ${u.reason}`
    ),
    ...historicalAudit.exclusionReasons,
  ];

  const evidenceEvents: SharedLearningEvidenceEvent[] = [
    ...historicalAudit.qualifiedEvents,
    ...(options?.qualifiedEvidenceEvents || []),
  ];

  return {
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    sourceApp: 'bunsho',
    sourceSchemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
    contentVersion: BUNSHO_CONTENT_VERSION,
    exportedAt,
    recordCounts: {
      ...originalBundle.manifest.recordCounts,
      scheduledSharedReviewTargets: scheduled.length,
      unscheduledLegacyTargets: unscheduled.length,
      qualifiedSharedEvidenceEvents: evidenceEvents.length,
      excludedHistoricalEvidenceRecords: historicalAudit.excludedCount,
    },
    exclusions,
    reviewTargets: scheduled,
    evidenceEvents,
    originalBundle,
  };
}
