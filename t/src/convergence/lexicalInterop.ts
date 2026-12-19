/**
 * Lexical interoperability & deterministic corpus occurrence export
 * (Common Pre-Convergence Contract V1.0.1 Section 4; Foundations P05 Section 3).
 *
 * Prepares every eligible Foundations practice corpus item to reference Kotoba
 * vocabulary once Kotoba's LexicalLookupPort is supplied by a unified host.
 *
 * Guarantees:
 * - Deterministic ordering by original corpusItemId across all 710 corpus items.
 * - Explicitly distinguishes all 6 resolution certainty states:
 *   1. `unique-form-candidate` (single matching written form/reading without confirmed authority)
 *   2. `confirmed-lexical-identity` (confirmed lexemeId without confirmed curated contextual sense)
 *   3. `confirmed-contextual-sense` (confirmed lexemeId + curated contextual senseRef)
 *   4. `ambiguous-candidate` (nested candidate groups or multiple candidates)
 *   5. `unavailable-content` (unavailable or restricted)
 *   6. `unresolved-occurrence` (unresolved or not-found)
 * - Never infers confirmed occurrence mapping merely from one matching written form or reading.
 * - Never treats a missing `senseRef` as `senseIndex: 0`.
 * - Never accepts an unqualified `reference-aggregate` sense as a confirmed curated sense.
 * - Flags `mixed_reading` passages and `practical_sign` items as `multi-occurrence-passage`
 *   so single-surface lookups never force a 1-to-1 confirmed mapping.
 * - Never fabricates Kotoba canonical lexemeIds, glosses, or contextual senses.
 */

import { ALL_CORPUS_ITEMS } from '../data/corpus';
import { CURRICULUM_VERSION } from '../data/kanaInventory';
import type { ExampleWord } from '../domain/types';
import {
  FOUNDATIONS_SOURCE_APP,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type EntityRef,
  type LexicalCandidate,
  type LexicalLookupPort,
  type LexicalLookupRequest,
  type LexicalOccurrenceExportV1,
  type LexicalOccurrenceGranularity,
  type LexicalOccurrenceRecord,
  type LexicalResolutionCertainty,
  type LexicalResolutionStatus,
  type LookupResult,
  type UiLanguage,
} from './contracts';

const MULTI_OCCURRENCE_CATEGORIES = new Set<ExampleWord['category']>([
  'mixed_reading',
  'practical_sign',
]);

export function resolveOccurrenceGranularity(
  item: Pick<ExampleWord, 'category'>
): LexicalOccurrenceGranularity {
  return MULTI_OCCURRENCE_CATEGORIES.has(item.category)
    ? 'multi-occurrence-passage'
    : 'single-item';
}

export function makeCorpusEntityRef(item: Pick<ExampleWord, 'id' | 'category'>): EntityRef {
  return {
    domain: 'foundations',
    kind: item.category === 'expression' ? 'expression' : 'reading',
    id: item.id,
  };
}

/**
 * Normalizes a corpus item's surface/reading into a typed LexicalLookupRequest.
 * Preserves conventional kanji/kana form when present and always includes kana reading.
 */
export function buildLexicalLookupRequestForCorpusItem(
  item: ExampleWord,
  options?: { preferredLanguage?: UiLanguage; limit?: number }
): LexicalLookupRequest {
  const writtenForm = (item.conventional?.trim() || item.kana).normalize('NFC');
  const reading = item.kana.normalize('NFC');
  return {
    surface: writtenForm,
    reading,
    contextJa: item.conventional ? `${item.conventional}（${item.kana}）` : item.kana,
    sourceRef: makeCorpusEntityRef(item),
    ...(options?.preferredLanguage ? { preferredLanguage: options.preferredLanguage } : {}),
    ...(options?.limit !== undefined ? { limit: options.limit } : {}),
  };
}

export interface InspectLexicalLookupOptions {
  /**
   * When true, indicates the lookup was only an automated written-form/reading match
   * without contextual verification: a single match is NEVER upgraded to a confirmed
   * lexical identity or confirmed contextual sense.
   */
  surfaceMatchOnly?: boolean;
  /**
   * When true, indicates the source corpus item is a mixed-reading passage or practical
   * sign that may require multiple lexical occurrences; single surface matches are never
   * auto-confirmed as a complete occurrence mapping.
   */
  multiOccurrencePassage?: boolean;
}

export interface InspectedLexicalLookup {
  resolutionStatus: LexicalResolutionStatus;
  resolutionCertainty: LexicalResolutionCertainty;
  confirmedLexicalIdentity: boolean;
  confirmedContextualSense: boolean;
  /** Explicit curated sense index ONLY when provided by a curated senseRef; never defaulted to 0 */
  curatedSenseIndex?: number;
  candidates: LexicalCandidate[];
  /** Present when LookupResult.status === "ambiguous" to preserve nested candidate groups */
  ambiguousCandidateGroups?: LexicalCandidate[][];
  hasCuratedSense: boolean;
  hasReferenceAggregateSense: boolean;
  requiredPack?: string;
}

function hasValidLexicalIdentity(candidate: LexicalCandidate): boolean {
  return (
    candidate.resolution === 'confirmed' &&
    typeof candidate.lexemeId === 'string' &&
    candidate.lexemeId.trim().length > 0
  );
}

function hasValidCuratedSense(candidate: LexicalCandidate): boolean {
  const sense = candidate.senseRef;
  if (!sense || sense.senseKind !== 'curated') {
    return false;
  }
  return (
    typeof sense.lexemeId === 'string' &&
    sense.lexemeId.trim().length > 0 &&
    sense.lexemeId === candidate.lexemeId &&
    typeof sense.senseIndex === 'number' &&
    Number.isInteger(sense.senseIndex) &&
    sense.senseIndex >= 0 &&
    typeof sense.contentVersion === 'string' &&
    sense.contentVersion.trim().length > 0
  );
}

/**
 * Explicitly inspects a shared `LookupResult<LexicalCandidate[]>` according to
 * P05 Contract V1.0.1 Section 4 and Foundations P05 Section 3 semantics:
 * - Never infers confirmed mapping merely from one matching written form or reading.
 * - Never interprets a missing `senseRef` as `senseIndex: 0`.
 * - Never accepts an unqualified `reference-aggregate` sense as a confirmed curated sense.
 * - Distinguishes `unique-form-candidate`, `confirmed-lexical-identity`,
 *   `confirmed-contextual-sense`, `ambiguous-candidate`, `unavailable-content`,
 *   and `unresolved-occurrence`.
 * - Preserves nested `LexicalCandidate[][]` candidate groups on `status === "ambiguous"`.
 */
export function inspectLexicalLookupResult(
  result: LookupResult<LexicalCandidate[]>,
  options?: InspectLexicalLookupOptions
): InspectedLexicalLookup {
  if (result.status === 'found') {
    const candidates: LexicalCandidate[] = result.value;
    const hasCuratedSense = candidates.some((c) => hasValidCuratedSense(c));
    const hasReferenceAggregateSense = candidates.some(
      (c) => c.senseRef?.senseKind === 'reference-aggregate'
    );

    if (candidates.length === 0) {
      return {
        resolutionStatus: 'not-found',
        resolutionCertainty: 'unresolved-occurrence',
        confirmedLexicalIdentity: false,
        confirmedContextualSense: false,
        candidates: [],
        hasCuratedSense: false,
        hasReferenceAggregateSense: false,
      };
    }

    if (candidates.length > 1 || candidates.some((c) => c.resolution === 'ambiguous')) {
      return {
        resolutionStatus: 'ambiguous',
        resolutionCertainty: 'ambiguous-candidate',
        confirmedLexicalIdentity: false,
        confirmedContextualSense: false,
        candidates,
        hasCuratedSense,
        hasReferenceAggregateSense,
      };
    }

    const single = candidates[0];
    const identityConfirmed =
      !options?.surfaceMatchOnly &&
      !options?.multiOccurrencePassage &&
      hasValidLexicalIdentity(single);

    if (!identityConfirmed) {
      return {
        resolutionStatus: 'candidate',
        resolutionCertainty: 'unique-form-candidate',
        confirmedLexicalIdentity: false,
        confirmedContextualSense: false,
        candidates,
        hasCuratedSense,
        hasReferenceAggregateSense,
      };
    }

    const senseConfirmed = hasValidCuratedSense(single);
    if (senseConfirmed && single.senseRef) {
      return {
        resolutionStatus: 'confirmed',
        resolutionCertainty: 'confirmed-contextual-sense',
        confirmedLexicalIdentity: true,
        confirmedContextualSense: true,
        curatedSenseIndex: single.senseRef.senseIndex,
        candidates,
        hasCuratedSense: true,
        hasReferenceAggregateSense,
      };
    }

    // Confirmed lexeme identity WITHOUT a confirmed curated contextual sense
    // (either missing senseRef or reference-aggregate only). Never defaults senseIndex to 0
    // and never promotes to confirmed contextual occurrence.
    return {
      resolutionStatus: 'candidate',
      resolutionCertainty: 'confirmed-lexical-identity',
      confirmedLexicalIdentity: true,
      confirmedContextualSense: false,
      candidates,
      hasCuratedSense: false,
      hasReferenceAggregateSense,
    };
  }

  if (result.status === 'ambiguous') {
    const groups: LexicalCandidate[][] = result.candidates.map((group) => [...group]);
    const flattened = groups.flat();
    return {
      resolutionStatus: 'ambiguous',
      resolutionCertainty: 'ambiguous-candidate',
      confirmedLexicalIdentity: false,
      confirmedContextualSense: false,
      candidates: flattened,
      ambiguousCandidateGroups: groups,
      hasCuratedSense: flattened.some((c) => hasValidCuratedSense(c)),
      hasReferenceAggregateSense: flattened.some(
        (c) => c.senseRef?.senseKind === 'reference-aggregate'
      ),
    };
  }

  if (result.status === 'unavailable') {
    return {
      resolutionStatus: 'unavailable',
      resolutionCertainty: 'unavailable-content',
      confirmedLexicalIdentity: false,
      confirmedContextualSense: false,
      candidates: [],
      hasCuratedSense: false,
      hasReferenceAggregateSense: false,
      ...(result.requiredPack ? { requiredPack: result.requiredPack } : {}),
    };
  }

  if (result.status === 'restricted') {
    return {
      resolutionStatus: 'restricted',
      resolutionCertainty: 'unavailable-content',
      confirmedLexicalIdentity: false,
      confirmedContextualSense: false,
      candidates: [],
      hasCuratedSense: false,
      hasReferenceAggregateSense: false,
    };
  }

  return {
    resolutionStatus: 'not-found',
    resolutionCertainty: 'unresolved-occurrence',
    confirmedLexicalIdentity: false,
    confirmedContextualSense: false,
    candidates: [],
    hasCuratedSense: false,
    hasReferenceAggregateSense: false,
  };
}

/**
 * Converts an ExampleWord into a deterministic unresolved LexicalOccurrenceRecord.
 */
export function corpusItemToLexicalOccurrence(
  item: ExampleWord
): LexicalOccurrenceRecord {
  const writtenForm = (item.conventional?.trim() || item.kana).normalize('NFC');
  const kanaReading = item.kana.normalize('NFC');
  const entityRef = makeCorpusEntityRef(item);
  const occurrenceGranularity = resolveOccurrenceGranularity(item);

  return {
    corpusItemId: item.id,
    entityRef,
    category: item.category,
    scriptFocus: item.scriptFocus,
    occurrenceGranularity,
    mayRequireMultipleOccurrences: occurrenceGranularity === 'multi-occurrence-passage',
    writtenForm,
    kanaReading,
    romaji: item.romaji,
    englishMeaning: item.meaning.en,
    ...(item.meaning.ko ? { koreanMeaning: item.meaning.ko } : {}),
    ...(item.meaning.de ? { germanMeaning: item.meaning.de } : {}),
    exampleContext: {
      kana: kanaReading,
      ...(item.conventional ? { conventional: item.conventional.normalize('NFC') } : {}),
      ...(item.theme ? { theme: item.theme } : {}),
      ...(item.note?.en ? { noteEn: item.note.en } : {}),
      ...(item.originNote?.en ? { originNoteEn: item.originNote.en } : {}),
      difficulty: item.difficulty,
      moraCount: item.moraCount,
      targetKanaIds: [...item.targetKanaIds],
    },
    lookupRequest: buildLexicalLookupRequestForCorpusItem(item),
    resolutionStatus: 'unresolved',
    resolutionCertainty: 'unresolved-occurrence',
    resolvedCandidates: [],
  };
}

function summarizeExport(
  records: LexicalOccurrenceRecord[],
  totalCorpusItems: number
): LexicalOccurrenceExportV1 {
  const categoryCounts: Record<string, number> = {};
  const resolutionCounts: Record<LexicalResolutionStatus, number> = {
    unresolved: 0,
    confirmed: 0,
    candidate: 0,
    ambiguous: 0,
    'not-found': 0,
    unavailable: 0,
    restricted: 0,
  };
  const certaintyCounts: Record<LexicalResolutionCertainty, number> = {
    'unique-form-candidate': 0,
    'confirmed-lexical-identity': 0,
    'confirmed-contextual-sense': 0,
    'ambiguous-candidate': 0,
    'unavailable-content': 0,
    'unresolved-occurrence': 0,
  };
  const uniquePairs = new Set<string>();

  for (const rec of records) {
    categoryCounts[rec.category] = (categoryCounts[rec.category] ?? 0) + 1;
    resolutionCounts[rec.resolutionStatus] += 1;
    certaintyCounts[rec.resolutionCertainty] += 1;
    uniquePairs.add(`${rec.writtenForm}::${rec.kanaReading}`);
  }

  return {
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    sourceApp: FOUNDATIONS_SOURCE_APP,
    contentVersion: CURRICULUM_VERSION,
    canonicalLexicalAuthority: 'kotoba',
    crosswalkCompleted: false,
    totalCorpusItems,
    eligibleRecordCount: records.length,
    uniqueSurfaceReadingPairs: uniquePairs.size,
    categoryCounts,
    resolutionCounts,
    certaintyCounts,
    records,
  };
}

export interface BuildLexicalOccurrenceOptions {
  /** Optional category filter (defaults to all eligible practice corpus items) */
  categories?: readonly ExampleWord['category'][];
  preferredLanguage?: UiLanguage;
}

/**
 * Deterministically builds the Foundations lexical occurrence export from the
 * authoritative practice corpus without inventing any Kotoba canonical IDs.
 */
export function buildLexicalOccurrenceExport(
  options?: BuildLexicalOccurrenceOptions
): LexicalOccurrenceExportV1 {
  const categoryFilter = options?.categories ? new Set(options.categories) : null;
  const eligible = ALL_CORPUS_ITEMS.filter((item) => {
    if (!item.kana.trim()) return false;
    if (categoryFilter && !categoryFilter.has(item.category)) return false;
    return true;
  });

  const sorted = [...eligible].sort((a, b) => a.id.localeCompare(b.id));
  const records = sorted.map((item) => {
    const rec = corpusItemToLexicalOccurrence(item);
    if (options?.preferredLanguage) {
      rec.lookupRequest = {
        ...rec.lookupRequest,
        preferredLanguage: options.preferredLanguage,
      };
    }
    return rec;
  });

  return summarizeExport(records, ALL_CORPUS_ITEMS.length);
}

/**
 * Resolves Foundations lexical occurrence records against a host-supplied
 * LexicalLookupPort (e.g., Kotoba when mounted in Unified THIEPN Japanese).
 *
 * Strictly preserves unmatched (`not-found`), `ambiguous` (including nested
 * candidate groups), `unavailable`, and `restricted` records without fabricating IDs,
 * and never auto-confirms mixed-reading passages or practical signs from a single
 * surface lookup.
 */
export async function resolveCorpusLexicalOccurrences(
  lexicalPort: LexicalLookupPort,
  options?: BuildLexicalOccurrenceOptions & {
    limit?: number;
    surfaceMatchOnly?: boolean;
  }
): Promise<LexicalOccurrenceExportV1> {
  const base = buildLexicalOccurrenceExport(options);
  const subset =
    options?.limit !== undefined && options.limit >= 0
      ? base.records.slice(0, options.limit)
      : base.records;

  const resolvedRecords: LexicalOccurrenceRecord[] = [];
  for (const record of subset) {
    const result = await lexicalPort.lookupSurface(record.lookupRequest);
    const inspected = inspectLexicalLookupResult(result, {
      surfaceMatchOnly: options?.surfaceMatchOnly,
      multiOccurrencePassage: record.mayRequireMultipleOccurrences,
    });

    resolvedRecords.push({
      ...record,
      resolutionStatus: inspected.resolutionStatus,
      resolutionCertainty: inspected.resolutionCertainty,
      resolvedCandidates: inspected.candidates,
      ...(inspected.ambiguousCandidateGroups
        ? { ambiguousCandidateGroups: inspected.ambiguousCandidateGroups }
        : {}),
      ...(inspected.requiredPack ? { requiredPack: inspected.requiredPack } : {}),
    });
  }

  return summarizeExport(resolvedRecords, base.totalCorpusItems);
}
