/**
 * THIEPN Japanese Three-App Ecosystem Integration Contract (Framework-Independent)
 *
 * Canonical Architecture Boundaries:
 *  - THIEPN Japanese (`/`)        : Kana Academy & Foundation Script (owns kana mastery & romaji/kana foundations)
 *  - Kotoba (`/kotoba/`)          : Canonical Lexical & Kanji Knowledge Foundation (owns lex:jmdict:*, kanji:U+*, FSRS lexical/kanji state)
 *  - Bunshō (`/bunshou/`)         : Grammar & Connected Comprehension (consumes Kotoba lexical/kanji lookups; emits exposure signals only)
 *
 * Storage Boundary Guarantee:
 *  - Kotoba exclusively owns IndexedDB database `kotoba-academy-db` and localStorage prefix `kotoba-*`.
 *  - Companion apps MUST NEVER write directly into Kotoba's FSRS memoryTargets; cross-module signals
 *    pass through `ingestCompanionModuleEvent`, which enforces strict evidence boundaries.
 */

import type {
  CEFRLevel,
  KanjiEntry,
  LexicalEntry,
  LexicalRelation,
  VocabSense,
} from '../types/content';
import type {
  CompanionBookmarkRequest,
  CompanionExposureRecord,
  EcosystemProgressSummary,
  EvidenceKind,
  KnowledgeState,
  MemoryTarget,
  TargetAbility,
} from '../types/learner';
import { getKnowledgeState } from '../engine/fsrsEngine';

/**
 * Standalone Kotoba integration contract version (preserved intact for backwards compatibility).
 * Reconciled with Common Pre-Convergence Contract V1.0:
 *  - UNIFIED_CONTRACT_VERSION = "2.0.0"
 *  - PREMERGE_PROFILE_VERSION = "1.0.0"
 */
export const ECOSYSTEM_CONTRACT_VERSION = '2.0.0';
export const KOTOBA_STORAGE_NAMESPACE = {
  indexedDbName: 'kotoba-academy-db',
  localStoragePrefix: 'kotoba-',
  cachePrefix: 'kotoba-content-packs-',
} as const;

export type EcosystemAppId = 'thiepn-kana' | 'kotoba' | 'bunshou';
export type CompanionSourceAppId = Exclude<EcosystemAppId, 'kotoba'> | 'foundations' | 'bunsho';

const CANONICAL_LEXEME_ID_RE = /^lex:jmdict:\d+$/;
const CANONICAL_KANJI_ID_RE = /^kanji:U\+[0-9A-F]{4,6}$/;

export interface CanonicalLexemeRef {
  id: string; // e.g. 'lex:jmdict:1358280'
  primaryForm: string;
  primaryReading: string;
  level?: CEFRLevel;
  senses: Pick<VocabSense, 'index' | 'senseKind' | 'en' | 'ko' | 'koQualityStatus' | 'koGradable' | 'pos'>[];
  constituentKanji: string[];
  relations?: LexicalRelation[] | null;
}

export interface CanonicalKanjiRef {
  id: string; // e.g. 'kanji:U+5B66'
  literal: string;
  band: CEFRLevel;
  grade: number | null;
  strokes: number;
  onYomi: string[];
  kunYomi: string[];
  meaningsEn: string[];
  meaningsKo: string[];
  koreanHangul: string[];
}

export interface CompanionModuleEvent {
  eventId: string;
  sourceApp: CompanionSourceAppId;
  /** Optional fine-grained source module identifier (e.g. 'bunsho-grammar-reader', 'foundations-kana-drill') */
  sourceModule?: string;
  timestamp: string;
  entityType: 'lexeme' | 'kanji';
  entityId: string;
  senseIndex?: number;
  /**
   * Companion modules may emit contextual encounter/reading exposure or bookmark requests.
   * By contract, external passive reading encounters NEVER directly advance Kotoba FSRS mastery!
   */
  signalKind: 'reading-encounter' | 'grammar-sentence-exposure' | 'user-bookmark-request';
  contextSentenceJa?: string;
  sourceTitle?: string;
}

export type CompanionIngestionStatus =
  | 'recorded-on-target'
  | 'recorded-standalone-exposure'
  | 'bookmark-queued'
  | 'duplicate-ignored'
  | 'rejected-invalid-event'
  | 'rejected-entity-mismatch'
  | 'rejected-invalid-sense'
  | 'rejected-unknown-entity';

export interface CompanionEventIngestionOptions {
  /** Previously ingested stable event IDs for idempotent deduplication across remounts/restored sessions */
  processedEventIds?: ReadonlySet<string>;
  /** Optional canonical lexeme lookup for validating entity existence and sense bounds when packs are loaded */
  resolveLexeme?: (lexemeId: string) => Pick<LexicalEntry, 'id' | 'senses'> | undefined;
  /** Optional canonical kanji lookup for validating kanji existence when packs are loaded */
  resolveKanji?: (kanjiId: string) => Pick<KanjiEntry, 'id'> | undefined;
}

export interface CompanionEventIngestionResult {
  accepted: boolean;
  status: CompanionIngestionStatus;
  deduplicated: boolean;
  bookmarkRequested: boolean;
  sourceModule: string;
  recordedEvidenceKind: EvidenceKind;
  mutatedFSRSSchedule: false; // Invariant: companion passive encounters NEVER mutate FSRS schedules!
  updatedTarget: MemoryTarget | null;
  exposureRecord: CompanionExposureRecord | null;
  bookmarkRequest: CompanionBookmarkRequest | null;
  reason: string;
}

export const KOTOBA_SHARED_CAPABILITIES = [
  'canonical-lexeme-lookup',
  'canonical-kanji-lookup',
  'sense-disambiguation',
  'sense-level-korean-quality',
  'morphology-deinflection',
  'collocation-and-domain-metadata',
  'collocations-v4',
  'situational-scenarios-branching',
  'specialized-systems',
  'connected-immersion-series',
  'personal-corrections',
  'knowledge-state-read-only',
  'companion-exposure-ingestion',
  'canonical-lexical-identity-index',
  'common-preconvergence-v1',
] as const;

export interface LexicalKnowledgeLookupService {
  readonly contractVersion: string;
  readonly contentVersion: string;
  getLexeme(canonicalId: string): CanonicalLexemeRef | null;
  getSense(canonicalId: string, senseIndex: number): VocabSense | null;
  getKanji(literalOrId: string): CanonicalKanjiRef | null;
  getRelatedLexemes(canonicalId: string): LexicalRelation[];
  getLearnerKnowledgeState(entityId: string, ability?: TargetAbility): KnowledgeState;
  getProgressSummary(): EcosystemProgressSummary;
  deinflectSurface?(surface: string): { lemma: string; reasons: string[] }[];
}

/**
 * Pure, deterministic adapter converting a full LexicalEntry to a lightweight CanonicalLexemeRef.
 */
export function toCanonicalLexemeRef(entry: LexicalEntry): CanonicalLexemeRef {
  return {
    id: entry.id,
    primaryForm: entry.primaryForm,
    primaryReading: entry.primaryReading,
    level: entry.level,
    senses: entry.senses.map((s) => ({
      index: s.index,
      senseKind: s.senseKind || (entry.isReferencePromoted ? 'reference-aggregate' : 'curated'),
      en: s.en,
      ko: s.ko,
      koQualityStatus: s.koQualityStatus,
      koGradable: s.koGradable,
      pos: s.pos,
    })),
    constituentKanji: entry.constituentKanji,
    relations: entry.relations ?? null,
  };
}

export function toCanonicalKanjiRef(kanji: KanjiEntry): CanonicalKanjiRef {
  return {
    id: kanji.id,
    literal: kanji.literal,
    band: kanji.band,
    grade: kanji.grade,
    strokes: kanji.strokes,
    onYomi: kanji.onYomi,
    kunYomi: kanji.kunYomi,
    meaningsEn: kanji.meaningsEn,
    meaningsKo: kanji.meaningsKo,
    koreanHangul: kanji.koreanHangul,
  };
}

export function isValidCanonicalEntityId(entityType: 'lexeme' | 'kanji', entityId: string): boolean {
  if (!entityId || typeof entityId !== 'string') return false;
  return entityType === 'lexeme'
    ? CANONICAL_LEXEME_ID_RE.test(entityId)
    : CANONICAL_KANJI_ID_RE.test(entityId);
}

/**
 * Strict Cross-Module Evidence Ingestion Contract (§7):
 *  - Validates stable eventId, canonical entity format, optional content existence & sense index,
 *    and strict target-to-entity consistency.
 *  - Deduplicates repeated eventIds so remounted views or restored sessions never double-count.
 *  - Separates `user-bookmark-request` from passive exposure counts.
 *  - Persists standalone exposure records even when no MemoryTarget exists yet.
 *  - GUARANTEES that FSRS cards, `directSuccessCount`, `independentSuccessDays`, and `due`
 *    timestamps are NEVER mutated by external encounters.
 */
export function ingestCompanionModuleEvent(
  event: CompanionModuleEvent,
  existingTarget: MemoryTarget | undefined,
  options?: CompanionEventIngestionOptions
): CompanionEventIngestionResult {
  const sourceModule = event.sourceModule?.trim() || event.sourceApp || 'unknown-companion';

  const reject = (
    status: CompanionIngestionStatus,
    reason: string,
    deduplicated = false
  ): CompanionEventIngestionResult => ({
    accepted: false,
    status,
    deduplicated,
    bookmarkRequested: false,
    sourceModule,
    recordedEvidenceKind: 'exposure',
    mutatedFSRSSchedule: false,
    updatedTarget: null,
    exposureRecord: null,
    bookmarkRequest: null,
    reason,
  });

  if (!event.entityId?.trim() || !event.eventId?.trim()) {
    return reject('rejected-invalid-event', 'Missing canonical entityId or stable eventId.');
  }

  if (options?.processedEventIds?.has(event.eventId)) {
    return reject(
      'duplicate-ignored',
      `Duplicate companion event ${event.eventId} from ${sourceModule} ignored without incrementing exposure.`,
      true
    );
  }

  if (!isValidCanonicalEntityId(event.entityType, event.entityId)) {
    return reject(
      'rejected-invalid-event',
      `Invalid canonical ${event.entityType} identifier "${event.entityId}".`
    );
  }

  if (event.entityType === 'lexeme' && event.senseIndex !== undefined) {
    if (!Number.isInteger(event.senseIndex) || event.senseIndex < 0) {
      return reject(
        'rejected-invalid-sense',
        `Invalid senseIndex (${String(event.senseIndex)}) for lexeme ${event.entityId}.`
      );
    }
  }

  // Optional content-backed canonical entity and sense validation
  if (event.entityType === 'lexeme' && options?.resolveLexeme) {
    const resolved = options.resolveLexeme(event.entityId);
    if (!resolved) {
      return reject(
        'rejected-unknown-entity',
        `Canonical lexeme ${event.entityId} was not found in loaded Kotoba content.`
      );
    }
    if (
      event.senseIndex !== undefined &&
      !resolved.senses.some((s) => s.index === event.senseIndex)
    ) {
      return reject(
        'rejected-invalid-sense',
        `Sense index ${event.senseIndex} does not exist on canonical lexeme ${event.entityId}.`
      );
    }
  } else if (event.entityType === 'kanji' && options?.resolveKanji) {
    const resolved = options.resolveKanji(event.entityId);
    if (!resolved) {
      return reject(
        'rejected-unknown-entity',
        `Canonical kanji ${event.entityId} was not found in loaded Kotoba Jōyō inventory.`
      );
    }
  }

  // Target-to-entity consistency validation when a MemoryTarget is provided
  if (existingTarget) {
    if (
      existingTarget.entityId !== event.entityId ||
      existingTarget.entityType !== event.entityType
    ) {
      return reject(
        'rejected-entity-mismatch',
        `Target ${existingTarget.id} (${existingTarget.entityType}:${existingTarget.entityId}) does not match event (${event.entityType}:${event.entityId}).`
      );
    }
    if (
      event.entityType === 'lexeme' &&
      event.senseIndex !== undefined &&
      existingTarget.senseIndex !== undefined &&
      existingTarget.senseIndex !== event.senseIndex
    ) {
      return reject(
        'rejected-entity-mismatch',
        `Target ${existingTarget.id} sense s${existingTarget.senseIndex} does not match event sense s${event.senseIndex}.`
      );
    }
  }

  // Separate handling for bookmark requests (does NOT increment exposure or mutate FSRS)
  if (event.signalKind === 'user-bookmark-request') {
    const bookmarkRequest: CompanionBookmarkRequest = {
      eventId: event.eventId,
      sourceApp: event.sourceApp,
      sourceModule,
      entityType: event.entityType,
      entityId: event.entityId,
      senseIndex: event.senseIndex,
      contextSentenceJa: event.contextSentenceJa,
      sourceTitle: event.sourceTitle,
      requestedAt: event.timestamp,
    };
    return {
      accepted: true,
      status: 'bookmark-queued',
      deduplicated: false,
      bookmarkRequested: true,
      sourceModule,
      recordedEvidenceKind: 'exposure',
      mutatedFSRSSchedule: false,
      updatedTarget: null,
      exposureRecord: null,
      bookmarkRequest,
      reason: `Queued bookmark request for ${event.entityId} from ${sourceModule}; FSRS schedule and exposure count untouched.`,
    };
  }

  const exposureRecord: CompanionExposureRecord = {
    eventId: event.eventId,
    sourceApp: event.sourceApp,
    sourceModule,
    entityType: event.entityType,
    entityId: event.entityId,
    senseIndex: event.senseIndex,
    signalKind: event.signalKind,
    contextSentenceJa: event.contextSentenceJa,
    sourceTitle: event.sourceTitle,
    occurredAt: event.timestamp,
  };

  if (!existingTarget) {
    return {
      accepted: true,
      status: 'recorded-standalone-exposure',
      deduplicated: false,
      bookmarkRequested: false,
      sourceModule,
      recordedEvidenceKind: 'exposure',
      mutatedFSRSSchedule: false,
      updatedTarget: null,
      exposureRecord,
      bookmarkRequest: null,
      reason: `Persisted standalone ${sourceModule} ${event.signalKind} exposure without requiring an enrolled Kotoba FSRS target.`,
    };
  }

  const updatedTarget: MemoryTarget = {
    ...existingTarget,
    exposureCount: existingTarget.exposureCount + 1,
    updatedAt: event.timestamp,
  };

  return {
    accepted: true,
    status: 'recorded-on-target',
    deduplicated: false,
    bookmarkRequested: false,
    sourceModule,
    recordedEvidenceKind: 'exposure',
    mutatedFSRSSchedule: false,
    updatedTarget,
    exposureRecord,
    bookmarkRequest: null,
    reason: `Incremented exposureCount from ${sourceModule} (${event.signalKind}); FSRS schedule strictly preserved.`,
  };
}

/**
 * Computes aggregate knowledge state for an entity across its active Kotoba memory targets.
 */
export function resolveEntityKnowledgeState(
  entityId: string,
  targets: MemoryTarget[],
  ability?: TargetAbility,
  now: Date = new Date()
): KnowledgeState {
  const matching = targets.filter(
    (t) => t.entityId === entityId && (!ability || t.ability === ability)
  );
  if (matching.length === 0) return 'unseen';
  const states = matching.map((t) => getKnowledgeState(t, now));
  if (states.includes('maintenance')) return 'maintenance';
  if (states.includes('established')) return 'established';
  if (states.includes('relearning')) return 'relearning';
  if (states.includes('reviewing')) return 'reviewing';
  if (states.includes('learning')) return 'learning';
  if (states.includes('introduced')) return 'introduced';
  if (states.includes('encountered')) return 'encountered';
  return 'suspended';
}
