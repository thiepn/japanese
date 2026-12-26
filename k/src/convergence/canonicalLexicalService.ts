/**
 * Kotoba Canonical Lexical Authority Service (Framework- & Context-Independent)
 *
 * Implements Sections 2, 3, 4, 13, and 15 of Kotoba Canonical Lexical Core Compatibility Edition:
 *  - Real executable implementation of both `LexicalKnowledgeLookupService` and `LexicalLookupPort`
 *    without requiring `App.tsx` or `KotobaContext` to be mounted.
 *  - Preserves the complete 60,003-lexeme canonical union (11,000 curated + 60,000 reference;
 *    10,997 overlapping IDs resolved to richer curated entries; 3 curated-only entries preserved).
 *  - Enforces explicit `curated` vs `reference-aggregate` sense semantics via `LexicalSenseRef`.
 *  - Exposes read-only ability-specific learner knowledge summaries, reading preparation,
 *    vocabulary mining, dictionary promotion, and selective on-demand pack loading.
 */

import {
  ECOSYSTEM_CONTRACT_VERSION,
  resolveEntityKnowledgeState,
  toCanonicalKanjiRef,
  toCanonicalLexemeRef,
  type CanonicalKanjiRef,
  type CanonicalLexemeRef,
  type LexicalKnowledgeLookupService,
} from '../contracts/ecosystemContract';
import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type LexicalCandidate,
  type LexicalLookupPort,
  type LexicalLookupRequest,
  type LexicalSenseRef,
  type LookupResult,
  type OfflineModuleRequirements,
} from '../contracts/unifiedContract';
import type {
  CEFRLevel,
  CollocationItem,
  HanjaLink,
  KanjiEntry,
  LexicalEntry,
  LexicalRelation,
  ReferenceDictEntry,
  VocabSense,
} from '../types/content';
import type {
  EcosystemProgressSummary,
  KnowledgeState,
  MemoryTarget,
  ReviewEvent,
  TargetAbility,
} from '../types/learner';
import {
  calculateVocabularyCoverage,
  deinflect,
  tokenizeJapaneseText,
  type DeinflectionCandidate,
  type TokenizedSpan,
} from '../engine/deinflect';
import {
  buildReadingPreparationSet,
  buildWordFamily,
  computeReadingDifficulty,
  type ReadingDifficultyReport,
  type WordFamilyGraph,
} from '../engine/lexicalIntelligence';
import { getKnowledgeState, isTargetDue, isTargetOverdue } from '../engine/fsrsEngine';
import { normalizeForSearch } from '../engine/normalize';
import { contentService, promoteReferenceEntryToLexicalEntry } from '../services/contentLoader';
import {
  buildLexicalSenseRef,
  createDefaultContentReadPort,
  createKotobaLexicalLookupPort,
  getKotobaOfflineRequirements,
  lookupCanonicalKanji,
  lookupCanonicalLexeme,
  lookupCanonicalSense,
  type KotobaContentReadPort,
} from './contentServiceAdapter';

/**
 * Verified Kotoba V4 (2026.12.4-c05) canonical lexical union inventory.
 * Searching only dict-ref-0..3 misses the 3 curated-only entries below!
 */
export const CURATED_ONLY_LEXEME_IDS = [
  'lex:jmdict:2849347', // 肉 (しし, B2)
  'lex:jmdict:2862467', // 眼鏡 (がんきょう, A2)
  'lex:jmdict:2796330', // 嫌い (ぎらい, C1)
] as const;

export const CANONICAL_LEXICAL_UNION_STATS = {
  contentVersion: '2026.12.4-c05',
  curatedLexemeCount: 11001,
  curatedSenseCount: 18423,
  referenceLexemeCount: 60000,
  overlappingLexemeCount: 10998,
  curatedOnlyLexemeCount: 3,
  distinctUnionLexemeCount: 60003,
  joyoKanjiCount: 2136,
  curatedOnlyLexemeIds: CURATED_ONLY_LEXEME_IDS,
} as const;

export type SenseCompatibilityStatus =
  | 'exact-curated'
  | 'exact-reference-aggregate'
  | 'aggregate-to-single-curated-compatible'
  | 'aggregate-to-multi-curated-ambiguous'
  | 'curated-to-aggregate-incompatible'
  | 'version-mismatch-review-required'
  | 'missing-sense';

export interface SenseCompatibilityResult {
  status: SenseCompatibilityStatus;
  safeToBindDirectly: boolean;
  resolvedSenseRef?: LexicalSenseRef;
  reason: string;
}

/**
 * Explicit curated vs reference-aggregate sense semantics resolver (§4).
 * An aggregate reference sense at index 0 MUST NOT automatically be interpreted as a
 * specific curated sense at index 0 when a curated lexeme has multiple distinct senses.
 */
export function resolveSenseCompatibility(
  existingRef: LexicalSenseRef,
  currentEntry: LexicalEntry | undefined,
  currentContentVersion = '2026.12.4-c05'
): SenseCompatibilityResult {
  if (!currentEntry || currentEntry.id !== existingRef.lexemeId) {
    return {
      status: 'missing-sense',
      safeToBindDirectly: false,
      reason: `Canonical lexeme ${existingRef.lexemeId} is not present in loaded content.`,
    };
  }

  const currentSense = currentEntry.senses.find((s) => s.index === existingRef.senseIndex);
  if (!currentSense) {
    return {
      status: 'missing-sense',
      safeToBindDirectly: false,
      reason: `Sense index ${existingRef.senseIndex} does not exist on ${currentEntry.id} (${currentEntry.senses.length} sense(s) available).`,
    };
  }

  const currentKind: 'curated' | 'reference-aggregate' =
    currentSense.senseKind || (currentEntry.isReferencePromoted ? 'reference-aggregate' : 'curated');
  const resolvedSenseRef: LexicalSenseRef = {
    lexemeId: currentEntry.id,
    senseIndex: currentSense.index,
    contentVersion: currentContentVersion,
    senseKind: currentKind,
  };

  if (existingRef.senseKind === 'reference-aggregate' && currentKind === 'reference-aggregate') {
    return {
      status: 'exact-reference-aggregate',
      safeToBindDirectly: true,
      resolvedSenseRef,
      reason: 'Both source and current sense are reference-aggregate at index 0.',
    };
  }

  if (existingRef.senseKind === 'curated' && currentKind === 'curated') {
    if (existingRef.contentVersion !== currentContentVersion && currentEntry.senses.length > 1) {
      return {
        status: 'version-mismatch-review-required',
        safeToBindDirectly: false,
        resolvedSenseRef,
        reason: `Content version changed (${existingRef.contentVersion} -> ${currentContentVersion}) on a multi-sense lexeme; verify sense mapping before transferring mastery.`,
      };
    }
    return {
      status: 'exact-curated',
      safeToBindDirectly: true,
      resolvedSenseRef,
      reason: 'Exact curated sense match.',
    };
  }

  if (existingRef.senseKind === 'reference-aggregate' && currentKind === 'curated') {
    if (currentEntry.senses.length === 1 && existingRef.senseIndex === 0) {
      return {
        status: 'aggregate-to-single-curated-compatible',
        safeToBindDirectly: true,
        resolvedSenseRef,
        reason: 'Reference-aggregate index 0 aligns unambiguously with a single-sense curated lexeme.',
      };
    }
    return {
      status: 'aggregate-to-multi-curated-ambiguous',
      safeToBindDirectly: false,
      reason: `Cannot silently map reference-aggregate index ${existingRef.senseIndex} into curated sense 0 of multi-sense lexeme ${currentEntry.id} (${currentEntry.senses.length} curated senses). Preserve historical record separately.`,
    };
  }

  return {
    status: 'curated-to-aggregate-incompatible',
    safeToBindDirectly: false,
    reason: `Curated sense ${existingRef.senseIndex} cannot be downgraded silently to a flattened reference-aggregate sense.`,
  };
}

export interface HanjaLookupInfo {
  lexemeId: string;
  primaryForm: string;
  hanjaLink: HanjaLink | null;
  constituentKanjiHanja: {
    literal: string;
    kanjiId: string;
    koreanHangul: string[];
    meaningsKo: string[];
    traditionalHanja?: string;
  }[];
}

export interface AbilityDimensionSummary {
  totalTargets: number;
  establishedCount: number;
  learningOrReviewingCount: number;
  dueNowCount: number;
  independentSuccessTotal: number;
}

export interface SharedLearnerAbilityKnowledgeSummary {
  generatedAt: string;
  contentVersion: string;
  sourceApp: 'kotoba';
  dimensions: {
    recognition: AbilityDimensionSummary;
    independentRecall: AbilityDimensionSummary;
    productiveVocabulary: AbilityDimensionSummary;
    listening: AbilityDimensionSummary;
    contextualTransfer: AbilityDimensionSummary;
    inference: AbilityDimensionSummary;
    handwriting: AbilityDimensionSummary;
  };
  byAbility: Record<TargetAbility, AbilityDimensionSummary>;
  evidenceCounts: {
    recognitionEvents: number;
    independentRecallEvents: number;
    productionEvents: number;
    listeningEvents: number;
    contextualTransferEvents: number;
    inferenceEvents: number;
    handwritingEvents: number;
  };
}

function emptyDimension(): AbilityDimensionSummary {
  return {
    totalTargets: 0,
    establishedCount: 0,
    learningOrReviewingCount: 0,
    dueNowCount: 0,
    independentSuccessTotal: 0,
  };
}

/**
 * Pure read-only ability-specific learner knowledge summary (§15).
 * Preserves distinctions among recognition, independent recall, productive vocabulary,
 * listening, contextual transfer, inference, and handwriting without inspecting UI views.
 */
export function buildAbilityKnowledgeSummary(
  targets: MemoryTarget[],
  reviewEvents: ReviewEvent[] = [],
  now: Date = new Date(),
  contentVersion = '2026.12.4-c05'
): SharedLearnerAbilityKnowledgeSummary {
  const allAbilities: TargetAbility[] = [
    'vocab-meaning',
    'vocab-production',
    'vocab-reading',
    'vocab-listening',
    'kanji-meaning',
    'kanji-recognition',
    'kanji-recall',
    'kanji-context-reading',
    'kanji-handwriting',
  ];

  const byAbility = Object.fromEntries(
    allAbilities.map((a) => [a, emptyDimension()])
  ) as Record<TargetAbility, AbilityDimensionSummary>;

  const dimensions = {
    recognition: emptyDimension(),
    independentRecall: emptyDimension(),
    productiveVocabulary: emptyDimension(),
    listening: emptyDimension(),
    contextualTransfer: emptyDimension(),
    inference: emptyDimension(),
    handwriting: emptyDimension(),
  };

  const addToBucket = (bucket: AbilityDimensionSummary, target: MemoryTarget) => {
    const state = getKnowledgeState(target, now);
    bucket.totalTargets += 1;
    if (state === 'established' || state === 'maintenance') bucket.establishedCount += 1;
    else if (state === 'learning' || state === 'reviewing' || state === 'relearning') {
      bucket.learningOrReviewingCount += 1;
    }
    if (!target.suspended && isTargetDue(target, now)) bucket.dueNowCount += 1;
    bucket.independentSuccessTotal += target.directSuccessCount;
  };

  for (const t of targets) {
    if (t.suspended) continue;
    const abilityBucket = byAbility[t.ability];
    if (abilityBucket) addToBucket(abilityBucket, t);

    if (t.ability === 'kanji-recognition' || t.ability === 'kanji-meaning') {
      addToBucket(dimensions.recognition, t);
    } else if (t.ability === 'vocab-meaning' || t.ability === 'vocab-reading') {
      addToBucket(dimensions.independentRecall, t);
    } else if (t.ability === 'vocab-production' || t.ability === 'kanji-recall') {
      addToBucket(dimensions.productiveVocabulary, t);
    } else if (t.ability === 'vocab-listening') {
      addToBucket(dimensions.listening, t);
    } else if (t.ability === 'kanji-context-reading') {
      addToBucket(dimensions.contextualTransfer, t);
    } else if (t.ability === 'kanji-handwriting') {
      addToBucket(dimensions.handwriting, t);
    }
  }

  const evidenceCounts = {
    recognitionEvents: 0,
    independentRecallEvents: 0,
    productionEvents: 0,
    listeningEvents: 0,
    contextualTransferEvents: 0,
    inferenceEvents: 0,
    handwritingEvents: 0,
  };

  for (const ev of reviewEvents) {
    if (ev.undoneByEventId || ev.isUndoOfEventId) continue;
    if (ev.exerciseFamily === 'unseen-compound-inference') {
      evidenceCounts.inferenceEvents += 1;
      dimensions.inference.independentSuccessTotal += ev.outcome === 'correct' ? 1 : 0;
    } else if (ev.exerciseFamily === 'sentence-cloze' || ev.exerciseFamily === 'collocation-mc') {
      evidenceCounts.contextualTransferEvents += 1;
    } else if (ev.evidenceClass === 'recognition') {
      evidenceCounts.recognitionEvents += 1;
    } else if (ev.evidenceClass === 'production') {
      evidenceCounts.productionEvents += 1;
    } else if (ev.evidenceClass === 'listening') {
      evidenceCounts.listeningEvents += 1;
    } else if (ev.evidenceClass === 'handwriting') {
      evidenceCounts.handwritingEvents += 1;
    } else if (ev.evidenceClass === 'active-recall') {
      evidenceCounts.independentRecallEvents += 1;
    }
  }

  return {
    generatedAt: now.toISOString(),
    contentVersion,
    sourceApp: 'kotoba',
    dimensions,
    byAbility,
    evidenceCounts,
  };
}

export interface ContentPackAvailabilityItem {
  packId: string;
  relativePath: string;
  resolvedUrl: string;
  tier: 'core' | 'optional' | 'v4' | 'reference';
  sizeBytes?: number;
  sha256?: string;
  loadedInMemory: boolean;
  requiredForCoreOperation: boolean;
}

export interface ContentAvailabilitySnapshot {
  searchCoverage:'partial'|'complete';
  contentVersion: string;
  loadedVocabCount: number;
  loadedVocabLevels: CEFRLevel[];
  loadedReferenceChunks: number;
  distinctLoadedLexemes: number;
  kanjiLoadedCount: number;
  curatedUnionStats: typeof CANONICAL_LEXICAL_UNION_STATS;
  packs: ContentPackAvailabilityItem[];
}

export interface InflectedLookupMatch {
  surface: string;
  deinflections: DeinflectionCandidate[];
  resolution: 'confirmed-semantic' | 'unique-form-match' | 'ambiguous-candidates' | 'unmatched' | 'unavailable';
  candidates: LexicalCandidate[];
  uncertaintyReasons: string[];
  requiredPack?: string;
}

export interface KotobaCanonicalLexicalService
  extends LexicalKnowledgeLookupService,
    LexicalLookupPort {
  readonly unifiedContractVersion: typeof UNIFIED_CONTRACT_VERSION;
  readonly premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;

  // Canonical lookups
  getFullLexeme(canonicalId: string): LookupResult<LexicalEntry>;
  getSenseWithRef(
    canonicalId: string,
    senseIndex: number
  ): LookupResult<{ sense: VocabSense; senseRef: LexicalSenseRef }>;
  resolveSenseCompatibility(existingRef: LexicalSenseRef): SenseCompatibilityResult;
  getFullKanji(literalOrId: string): LookupResult<KanjiEntry>;

  // Multi-axis search & inflection-aware matching
  searchByWrittenForm(query: string, limit?: number): LexicalEntry[];
  searchByReading(query: string, limit?: number): LexicalEntry[];
  searchByMeaning(query: string, language?: 'en' | 'ko' | 'both', limit?: number): LexicalEntry[];
  lookupInflected(surface: string, options?: { reading?: string; expectedPos?: string }): Promise<InflectedLookupMatch>;

  // Lexical depth: relations, word families, collocations, Hanja
  getWordFamily(canonicalId: string): WordFamilyGraph | null;
  getCollocations(canonicalId: string): CollocationItem[];
  getHanjaInfo(canonicalId: string): HanjaLookupInfo | null;

  // Read-only learner knowledge & shared reading/mining/promotion services (§15)
  getAbilityKnowledgeSummary(now?: Date): SharedLearnerAbilityKnowledgeSummary;
  prepareReading(
    text: string,
    options?: { maxPrepItems?: number }
  ): {
    tokens: TokenizedSpan[];
    difficulty: ReadingDifficultyReport;
    prepLexemeIds: string[];
  };
  minePassageTokens(text: string): TokenizedSpan[];
  promoteReferenceLexeme(ref: ReferenceDictEntry): {
    entry: LexicalEntry;
    senseRef?: LexicalSenseRef;
  };

  // Content availability & selective pack loading (§13)
  getContentAvailability(): ContentAvailabilitySnapshot;
  getOfflineRequirements(): OfflineModuleRequirements;
  loadRequiredPacks(packIds: string[]): Promise<void>;
}

export interface CreateCanonicalLexicalServiceOptions {
  contentPort?: KotobaContentReadPort;
  contentBaseUrl?: string;
  disableCacheManagement?: boolean;
  /** Optional provider returning current learner memory targets (for headless or host-supplied state) */
  getMemoryTargets?: () => MemoryTarget[];
  /** Optional provider returning current learner review events */
  getReviewEvents?: () => ReviewEvent[];
  /** Optional custom pack loader override (for tests or host-managed pack fetching) */
  loadPackById?: (packId: string) => Promise<void>;
  /** Optional loaded-pack checker override */
  isPackLoaded?: (packId: string) => boolean;
}

/**
 * Instantiates Kotoba's executable Canonical Lexical Authority Service.
 * Operates completely independently of React, `App.tsx`, or `KotobaContext`.
 */
export function createKotobaCanonicalLexicalService(
  options: CreateCanonicalLexicalServiceOptions = {}
): KotobaCanonicalLexicalService {
  if (options.contentBaseUrl !== undefined || options.disableCacheManagement !== undefined) {
    contentService.configure({
      baseUrl: options.contentBaseUrl,
      manageCaches: options.disableCacheManagement ? false : undefined,
    });
  }

  const port = options.contentPort ?? createDefaultContentReadPort();
  const lookupPort = createKotobaLexicalLookupPort(port);
  const getTargets = options.getMemoryTargets ?? (() => []);
  const getEvents = options.getReviewEvents ?? (() => []);

  const toResolvedEntry = (hit: {
    entry: ReferenceDictEntry;
    curated?: LexicalEntry;
  }): LexicalEntry => {
    if (hit.curated) return hit.curated;
    return port.getLexemeById(hit.entry.id) || promoteReferenceEntryToLexicalEntry(hit.entry);
  };

  const service: KotobaCanonicalLexicalService = {
    contractVersion: ECOSYSTEM_CONTRACT_VERSION,
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    get contentVersion() {
      return port.getContentVersion();
    },

    getLexeme(canonicalId: string): CanonicalLexemeRef | null {
      const res = lookupCanonicalLexeme(port, canonicalId);
      return res.status === 'found' ? toCanonicalLexemeRef(res.value) : null;
    },

    getFullLexeme(canonicalId: string): LookupResult<LexicalEntry> {
      return lookupCanonicalLexeme(port, canonicalId);
    },

    getSense(canonicalId: string, senseIndex: number): VocabSense | null {
      const res = lookupCanonicalSense(port, canonicalId, senseIndex);
      return res.status === 'found' ? res.value.sense : null;
    },

    getSenseWithRef(
      canonicalId: string,
      senseIndex: number
    ): LookupResult<{ sense: VocabSense; senseRef: LexicalSenseRef }> {
      return lookupCanonicalSense(port, canonicalId, senseIndex);
    },

    resolveSenseCompatibility(existingRef: LexicalSenseRef): SenseCompatibilityResult {
      const entry = port.getLexemeById(existingRef.lexemeId);
      return resolveSenseCompatibility(existingRef, entry, port.getContentVersion());
    },

    getKanji(literalOrId: string): CanonicalKanjiRef | null {
      const res = lookupCanonicalKanji(port, literalOrId);
      return res.status === 'found' ? toCanonicalKanjiRef(res.value) : null;
    },

    getFullKanji(literalOrId: string): LookupResult<KanjiEntry> {
      return lookupCanonicalKanji(port, literalOrId);
    },

    deinflectSurface(surface: string): { lemma: string; reasons: string[] }[] {
      return deinflect(surface).map((d) => ({ lemma: d.lemma, reasons: d.reasons }));
    },

    async lookupSurface(request: LexicalLookupRequest): Promise<LookupResult<LexicalCandidate[]>> {
      return lookupPort.lookupSurface(request);
    },

    async lookupInflected(
      surface: string,
      opts?: { reading?: string; expectedPos?: string }
    ): Promise<InflectedLookupMatch> {
      const trimmed = surface.trim();
      const deinflections = deinflect(trimmed);
      if (!trimmed) {
        return {
          surface: trimmed,
          deinflections,
          resolution: 'unmatched',
          candidates: [],
          uncertaintyReasons: ['Empty surface string.'],
        };
      }

      const res = await lookupPort.lookupSurface({
        surface: trimmed,
        reading: opts?.reading,
      });

      if (res.status === 'unavailable') {
        return {
          surface: trimmed,
          deinflections,
          resolution: 'unavailable',
          candidates: [],
          uncertaintyReasons: [`Required Kotoba pack (${res.requiredPack || 'vocab-a1'}) is not loaded.`],
          requiredPack: res.requiredPack,
        };
      }

      if (res.status === 'not-found' || res.status === 'restricted') {
        return {
          surface: trimmed,
          deinflections,
          resolution: 'unmatched',
          candidates: [],
          uncertaintyReasons: [
            res.status === 'restricted'
              ? 'Lookup restricted by content or grading access policy.'
              : `No loaded curated or reference lexeme matched "${trimmed}".`,
          ],
        };
      }

      if (res.status === 'ambiguous') {
        const flat = res.candidates.flat();
        const reasons = [
          `${flat.length} canonical lexemes share this surface/reading; semantic disambiguation is required.`,
        ];
        if (!opts?.reading) {
          reasons.push('No reading hint provided to disambiguate homographs/homophones.');
        }
        return {
          surface: trimmed,
          deinflections,
          resolution: 'ambiguous-candidates',
          candidates: flat,
          uncertaintyReasons: reasons,
        };
      }

      const list = res.value;
      if (list.length === 1) {
        const single = list[0];
        const full = port.getLexemeById(single.lexemeId);
        const isMultiSense = Boolean(full && full.senses.length > 1);
        const isReferenceAggregate = !!full?.isReferencePromoted || single.senseRef?.senseKind === 'reference-aggregate';
        const uncertaintyReasons: string[] = [];

        if (isMultiSense) {
          uncertaintyReasons.push(
            `Unique form match on ${single.lexemeId}, but lexeme has ${full!.senses.length} curated senses; sense disambiguation not confirmed by surface alone.`
          );
        }
        if (isReferenceAggregate) {
          uncertaintyReasons.push(
            'Matched a reference-aggregate dictionary entry without curated sense disambiguation.'
          );
        }

        // Preserve explicit distinction between unique form matches vs confirmed semantic matches (§5)
        const confirmedSemantic =
          single.resolution === 'confirmed' && !!single.senseRef && !isMultiSense && !isReferenceAggregate;

        return {
          surface: trimmed,
          deinflections,
          resolution: confirmedSemantic ? 'confirmed-semantic' : 'unique-form-match',
          candidates: list,
          uncertaintyReasons,
        };
      }

      return {
        surface: trimmed,
        deinflections,
        resolution: 'ambiguous-candidates',
        candidates: list,
        uncertaintyReasons: [
          `Multiple candidate matches (${list.length}) returned without a single exact form match.`,
        ],
      };
    },

    searchByWrittenForm(query: string, limit = 30): LexicalEntry[] {
      const q = query.trim();
      if (!q) return [];
      const hits = port.searchDictionary(q, [], limit * 2);
      return hits
        .filter((h) => h.entry.k.some((k) => k.includes(q)))
        .slice(0, limit)
        .map(toResolvedEntry);
    },

    searchByReading(query: string, limit = 30): LexicalEntry[] {
      const q = normalizeForSearch(query.trim());
      if (!q) return [];
      const hits = port.searchDictionary(query.trim(), [], limit * 2);
      return hits
        .filter((h) => h.entry.r.some((r) => normalizeForSearch(r).includes(q)))
        .slice(0, limit)
        .map(toResolvedEntry);
    },

    searchByMeaning(
      query: string,
      language: 'en' | 'ko' | 'both' = 'both',
      limit = 30
    ): LexicalEntry[] {
      const q = query.trim();
      if (!q) return [];
      const qLower = q.toLowerCase();
      const hits = port.searchDictionary(q, [], limit * 2);
      return hits
        .filter((h) => {
          const enMatch =
            (language === 'en' || language === 'both') &&
            h.entry.e.some((e) => e.toLowerCase().includes(qLower));
          const koMatch =
            (language === 'ko' || language === 'both') &&
            Boolean(h.entry.ko?.some((ko) => ko.includes(q)));
          return enMatch || koMatch;
        })
        .slice(0, limit)
        .map(toResolvedEntry);
    },

    getRelatedLexemes(canonicalId: string): LexicalRelation[] {
      const entry = port.getLexemeById(canonicalId);
      return entry?.relations ? [...entry.relations] : [];
    },

    getWordFamily(canonicalId: string): WordFamilyGraph | null {
      const entry = port.getLexemeById(canonicalId);
      if (!entry) return null;
      const allVocab = port.getAllLoadedVocab();
      const vocabById = new Map(allVocab.map((v) => [v.id, v]));
      vocabById.set(entry.id, entry);
      return buildWordFamily(entry, allVocab, vocabById, getTargets());
    },

    getCollocations(canonicalId: string): CollocationItem[] {
      const entry = port.getLexemeById(canonicalId);
      const out: CollocationItem[] = [];
      const seen = new Set<string>();
      for (const col of entry?.collocations || []) {
        if (!seen.has(col.ja)) {
          seen.add(col.ja);
          out.push(col);
        }
      }
      const catalog = contentService.v4Collocations?.items || [];
      for (const item of catalog) {
        if (item.headwordId === canonicalId && !seen.has(item.ja)) {
          seen.add(item.ja);
          out.push({
            ja: item.ja,
            reading: item.reading,
            en: item.en,
            ko: item.ko,
            category: item.category,
            register: item.register,
            source: item.source,
            exampleJa: item.exampleJa,
            exampleEn: item.exampleEn,
            naturalnessNoteEn: item.naturalnessNoteEn ?? undefined,
            naturalnessNoteKo: item.naturalnessNoteKo ?? undefined,
          });
        }
      }
      return out;
    },

    getHanjaInfo(canonicalId: string): HanjaLookupInfo | null {
      const entry = port.getLexemeById(canonicalId);
      if (!entry) return null;
      const constituentKanjiHanja = entry.constituentKanji
        .map((lit) => port.getKanjiByLiteral(lit))
        .filter((k): k is KanjiEntry => Boolean(k))
        .map((k) => ({
          literal: k.literal,
          kanjiId: k.id,
          koreanHangul: k.koreanHangul,
          meaningsKo: k.meaningsKo,
          traditionalHanja: k.koreanHanjaTraditional,
        }));
      return {
        lexemeId: entry.id,
        primaryForm: entry.primaryForm,
        hanjaLink: entry.hanjaLink ?? null,
        constituentKanjiHanja,
      };
    },

    getLearnerKnowledgeState(entityId: string, ability?: TargetAbility): KnowledgeState {
      return resolveEntityKnowledgeState(entityId, getTargets(), ability);
    },

    getAbilityKnowledgeSummary(now: Date = new Date()): SharedLearnerAbilityKnowledgeSummary {
      return buildAbilityKnowledgeSummary(getTargets(), getEvents(), now, port.getContentVersion());
    },

    getProgressSummary(): EcosystemProgressSummary {
      const targets = getTargets();
      const events = getEvents();
      const now = new Date();
      const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
      const vocab = port.getAllLoadedVocab();
      const targetsByEntity = new Map<string, MemoryTarget[]>();
      for (const t of targets) {
        const list = targetsByEntity.get(t.entityId) || [];
        list.push(t);
        targetsByEntity.set(t.entityId, list);
      }

      const vocabularyCoverage = Object.fromEntries(
        levels.map((lvl) => {
          const levelVocab = vocab.filter((v) => v.level === lvl);
          let introduced = 0;
          let established = 0;
          for (const v of levelVocab) {
            const st = resolveEntityKnowledgeState(v.id, targetsByEntity.get(v.id) || [], undefined, now);
            if (st !== 'unseen' && st !== 'encountered') introduced += 1;
            if (st === 'established' || st === 'maintenance') established += 1;
          }
          return [lvl, { introduced, established, total: levelVocab.length }];
        })
      ) as Record<CEFRLevel, { introduced: number; established: number; total: number }>;

      const dueCount = targets.filter((t) => !t.suspended && isTargetDue(t, now)).length;
      const overdueCount = targets.filter((t) => !t.suspended && isTargetOverdue(t, now)).length;
      const reviewCountByDate: Record<string, number> = {};
      for (const ev of events) {
        if (!ev.undoneByEventId && !ev.isUndoOfEventId) {
          reviewCountByDate[ev.localDate] = (reviewCountByDate[ev.localDate] || 0) + 1;
        }
      }

      const establishedVocabIds = new Set<string>();
      const establishedKanjiIds = new Set<string>();
      for (const t of targets) {
        const st = getKnowledgeState(t, now);
        if (st === 'established' || st === 'maintenance') {
          if (t.entityType === 'kanji') establishedKanjiIds.add(t.entityId);
          else establishedVocabIds.add(t.entityId);
        }
      }

      return {
        appId: 'kotoba',
        summarySchemaVersion: '2.0.0',
        contentVersion: port.getContentVersion(),
        learnerSchemaVersion: 2,
        generatedAt: now.toISOString(),
        vocabularyCoverage,
        establishedCriteriaDescription:
          'Requires stability >= 14d, >= 2 independent successes across >= 2 distinct calendar days, and delayed recall >= 5d.',
        establishedVocabularyCount: establishedVocabIds.size,
        establishedKanjiCount: establishedKanjiIds.size,
        dueReviewCount: dueCount,
        overdueReviewCount: overdueCount,
        activeMinutesByDate: {},
        reviewCountByDate,
        recentAssessments: [],
        recommendedNextActivity: {
          label: dueCount > 0 ? `Review ${dueCount} due lexical/kanji items` : 'Continue Kotoba lexical academy',
          route: dueCount > 0 ? '#/today' : '#/academy',
        },
      };
    },

    minePassageTokens(text: string): TokenizedSpan[] {
      const lookup = contentService.buildTokenizerLookup();
      // Also include entries from injected port if different from singleton contentService
      for (const v of port.getAllLoadedVocab()) {
        if (!lookup.has(v.primaryForm)) {
          lookup.set(v.primaryForm, [{ id: v.id, form: v.primaryForm, reading: v.primaryReading }]);
        }
      }
      return tokenizeJapaneseText(text, lookup);
    },

    prepareReading(text: string, opts?: { maxPrepItems?: number }) {
      const tokens = service.minePassageTokens(text);
      const targets = getTargets();
      const now = new Date();
      const vocab = port.getAllLoadedVocab();
      const vocabById = new Map(vocab.map((v) => [v.id, v]));

      const establishedLexemeIds = new Set<string>();
      const learningLexemeIds = new Set<string>();
      const knownKanjiLiterals = new Set<string>();

      for (const t of targets) {
        if (t.suspended) continue;
        const st = getKnowledgeState(t, now);
        if (t.entityType === 'lexeme') {
          if (st === 'established' || st === 'maintenance') establishedLexemeIds.add(t.entityId);
          else if (st !== 'unseen' && st !== 'encountered') learningLexemeIds.add(t.entityId);
        } else if (t.entityType === 'kanji' && (st === 'established' || st === 'maintenance')) {
          const kanji = port.getKanjiById(t.entityId);
          if (kanji) knownKanjiLiterals.add(kanji.literal);
        }
      }

      const coverage = calculateVocabularyCoverage(tokens, establishedLexemeIds, learningLexemeIds);
      const difficulty = computeReadingDifficulty({
        rawText: text,
        spans: tokens,
        coverage,
        vocabById,
        establishedLexemeIds,
        knownKanjiLiterals,
      });
      const maxItems = opts?.maxPrepItems ?? 12;
      const depth: 'light' | 'standard' | 'thorough' =
        maxItems <= 8 ? 'light' : maxItems <= 16 ? 'standard' : 'thorough';
      const prepLexemeIds = buildReadingPreparationSet(difficulty, depth).slice(0, maxItems);
      return { tokens, difficulty, prepLexemeIds };
    },

    promoteReferenceLexeme(ref: ReferenceDictEntry) {
      const curated = port.getLexemeById(ref.id);
      if (curated && !curated.isReferencePromoted) {
        return {
          entry: curated,
          senseRef: undefined,
        };
      }
      const promoted = promoteReferenceEntryToLexicalEntry(ref);
      return {
        entry: promoted,
        senseRef: buildLexicalSenseRef(promoted, 0, port.getContentVersion()),
      };
    },

    getOfflineRequirements(): OfflineModuleRequirements {
      return getKotobaOfflineRequirements(port, options.contentBaseUrl || '/kotoba/');
    },

    getContentAvailability(): ContentAvailabilitySnapshot {
      const req = service.getOfflineRequirements();
      const checkLoaded = options.isPackLoaded ?? ((id: string) => contentService.isPackLoadedInMemory(id));
      return {
        contentVersion: port.getContentVersion(),
        searchCoverage:port.getLoadedReferenceChunkCount()===4&&port.getAllLoadedVocab().length>=11001?'complete':'partial',
        loadedVocabCount: port.getAllLoadedVocab().length,
        loadedVocabLevels: contentService.getLoadedVocabLevels(),
        loadedReferenceChunks: port.getLoadedReferenceChunkCount(),
        distinctLoadedLexemes: Math.max(
          port.getAllLoadedVocab().length,
          contentService.getDistinctLoadedLexemeIds().length
        ),
        kanjiLoadedCount: contentService.kanjiList.length,
        curatedUnionStats: CANONICAL_LEXICAL_UNION_STATS,
        packs: req.packs.map((p) => ({
          packId: p.packId,
          relativePath: p.relativePath,
          resolvedUrl: contentService.resolvePackUrl(p.relativePath, req.contentVersion),
          tier: p.tier,
          sizeBytes: p.estimatedBytes,
          sha256: p.sha256,
          loadedInMemory: checkLoaded(p.packId),
          requiredForCoreOperation: p.requiredForCoreOperation,
        })),
      };
    },

    async loadRequiredPacks(packIds: string[]): Promise<void> {
      const loader = options.loadPackById ?? ((id: string) => contentService.loadPackById(id));
      for (const id of packIds) {
        await loader(id);
      }
    },
  };

  return service;
}

