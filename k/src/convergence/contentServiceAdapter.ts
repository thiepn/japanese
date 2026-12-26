/**
 * Kotoba Domain Content Service & Canonical LexicalLookupPort Adapter
 *
 * Implements Section 6 & 7 of Common Pre-Convergence Contract V1.0:
 *  - Supplies canonical lexeme/kanji/sense lookup authority using Kotoba's real
 *    curated curriculum (11,000), 2,136 Joyo kanji, 60,000 JMdict reference entries,
 *    and morphological deinflector.
 *  - Returns honest LookupResult<T> states (`found` | `not-found` | `unavailable` | `ambiguous`).
 *  - NEVER fabricates canonical IDs when Kotoba packs are unavailable.
 */

import type {
  EntityRef,
  LexicalCandidate,
  LexicalLookupPort,
  LexicalLookupRequest,
  LexicalSenseRef,
  LookupResult,
  OfflineModuleRequirements,
} from '../contracts/unifiedContract';
import type { CEFRLevel, KanjiEntry, LexicalEntry, VocabSense } from '../types/content';
import { deinflect } from '../engine/deinflect';
import { normalizeForSearch } from '../engine/normalize';
import { contentService } from '../services/contentLoader';
import { KOTOBA_STORAGE_NAMESPACE } from '../contracts/ecosystemContract';

export interface KotobaContentReadPort {
  getContentVersion(): string;
  getLexemeById(id: string): LexicalEntry | undefined;
  getKanjiByLiteral(literal: string): KanjiEntry | undefined;
  getKanjiById(id: string): KanjiEntry | undefined;
  getAllLoadedVocab(): LexicalEntry[];
  kanjiReady?(): boolean;
  getLoadedReferenceChunkCount(): number;
  searchDictionary(
    rawQuery: string,
    deinflectedLemmas?: string[],
    limit?: number
  ): {
    entry: {
      id: string;
      k: string[];
      r: string[];
      e: string[];
      ko?: string[];
      p: string[];
      c?: boolean;
      curatedLevel?: CEFRLevel;
    };
    curated?: LexicalEntry;
    score: number;
  }[];
  manifest?: {
    contentVersion: string;
    packs: {
      id: string;
      path: string;
      sizeBytes: number;
      sha256?: string;
      tier: 'core' | 'optional' | 'v4' | 'reference';
    }[];
  } | null;
}

export function createDefaultContentReadPort(): KotobaContentReadPort {
  return {
    getContentVersion: () => contentService.manifest?.contentVersion || '2026.12.4-c05',
    getLexemeById: (id) => contentService.getAnyLexemeById(id),
    getKanjiByLiteral: (literal) => contentService.kanjiByLiteral.get(literal),
    getKanjiById: (id) => contentService.kanjiById.get(id),
    getAllLoadedVocab: () => contentService.getAllLoadedVocab(),
    kanjiReady:()=>contentService.kanjiById.size>0,
    getLoadedReferenceChunkCount: () => contentService.getLoadedReferenceChunkCount(),
    searchDictionary: (rawQuery, lemmas, limit) =>
      contentService.searchDictionary(rawQuery, lemmas, limit),
    get manifest() {
      return contentService.manifest;
    },
  };
}

export function buildLexicalEntityRef(lexemeId: string): EntityRef {
  return { domain: 'lexical', kind: 'lexeme', id: lexemeId };
}

export function buildKanjiEntityRef(kanjiId: string): EntityRef {
  return { domain: 'lexical', kind: 'kanji', id: kanjiId };
}

export function buildLexicalSenseRef(
  entry: Pick<LexicalEntry, 'id' | 'isReferencePromoted'>,
  senseIndex:number,
  contentVersion = '2026.12.4-c05'
): LexicalSenseRef {
  return {
    lexemeId: entry.id,
    senseIndex,
    contentVersion,
    senseKind: entry.isReferencePromoted ? 'reference-aggregate' : 'curated',
  };
}

/**
 * Resolves a canonical lexeme by ID using strict LookupResult semantics.
 */
export function lookupCanonicalLexeme(
  port: KotobaContentReadPort,
  lexemeId: string
): LookupResult<LexicalEntry> {
  if (!lexemeId || !lexemeId.trim()) return { status: 'not-found' };
  const loadedCount = port.getAllLoadedVocab().length;
  const found = port.getLexemeById(lexemeId);
  if (found) return { status: 'found', value: found };
  if (loadedCount < 11001 || port.getLoadedReferenceChunkCount() < 4) {
    return { status: 'unavailable', requiredPack: 'vocab-a1' };
  }
  return { status: 'not-found' };
}

/**
 * Resolves a specific canonical sense by lexeme ID and senseIndex.
 */
export function lookupCanonicalSense(
  port: KotobaContentReadPort,
  lexemeId: string,
  senseIndex: number
): LookupResult<{ sense: VocabSense; senseRef: LexicalSenseRef }> {
  const lexRes = lookupCanonicalLexeme(port, lexemeId);
  if (lexRes.status === 'unavailable') return lexRes;
  if (lexRes.status === 'restricted') return lexRes;
  if (lexRes.status !== 'found') return { status: 'not-found' };
  const sense = lexRes.value.senses.find((s) => s.index === senseIndex);
  if (!sense) return { status: 'not-found' };
  return {
    status: 'found',
    value: {
      sense,
      senseRef: buildLexicalSenseRef(lexRes.value, sense.index, port.getContentVersion()),
    },
  };
}

/**
 * Resolves a canonical Joyo kanji by literal (e.g. "学") or canonical ID (e.g. "kanji:U+5B66").
 */
export function lookupCanonicalKanji(
  port: KotobaContentReadPort,
  literalOrId: string
): LookupResult<KanjiEntry> {
  const q = literalOrId.trim();
  if (!q) return { status: 'not-found' };
  const found = port.getKanjiById(q) || port.getKanjiByLiteral(q);
  if (found) return { status: 'found', value: found };
  if (!port.manifest || !port.kanjiReady?.()) {
    return { status: 'unavailable', requiredPack: 'kanji-joyo' };
  }
  return { status: 'not-found' };
}

/**
 * Executable LexicalLookupPort backed by Kotoba's real deinflector, curated A1–C1
 * vocabulary, and loaded 60,000-entry JMdict reference dictionary.
 */
export function createKotobaLexicalLookupPort(
  port: KotobaContentReadPort = createDefaultContentReadPort()
): LexicalLookupPort {
  return {
    async lookupSurface(
      request: LexicalLookupRequest
    ): Promise<LookupResult<LexicalCandidate[]>> {
      if(request.sourceRef?.domain==='assessment'||request.sourceRef?.kind==='assessment-item')return {status:'restricted'}
      const surface = request.surface?.trim();
      if (!surface) return { status: 'not-found' };

      // Check pack availability first — never invent IDs when Kotoba packs are unloaded
      if (port.getAllLoadedVocab().length === 0 && port.getLoadedReferenceChunkCount() === 0) {
        return { status: 'unavailable', requiredPack: 'vocab-a1' };
      }

      const contentVersion = port.getContentVersion();
      const deinflected = deinflect(surface);
      const lemmas = Array.from(new Set(deinflected.map((d) => d.lemma)));
      const normSurface = normalizeForSearch(surface);
      const normReading = request.reading ? normalizeForSearch(request.reading) : null;
      const lemmaSet = new Set([surface, normSurface, ...lemmas, ...lemmas.map(normalizeForSearch)]);

      const rawHits = port.searchDictionary(surface, lemmas, 20);
      if (rawHits.length === 0 && coverage(port)==='complete') {
        return { status: 'not-found' };
      }

      // Filter down to exact surface/lemma matches first; keep ranked hits as candidates
      const exactHits = rawHits.filter((hit) => {
        const formMatch = hit.entry.k.some((k) => lemmaSet.has(k) || lemmaSet.has(normalizeForSearch(k)));
        const readingMatch = hit.entry.r.some((r) => lemmaSet.has(r) || lemmaSet.has(normalizeForSearch(r)));
        if (!formMatch && !readingMatch) return false;
        if (normReading) {
          return hit.entry.r.some((r) => normalizeForSearch(r) === normReading);
        }
        return true;
      });

      const chosenPool = exactHits;
      if(!chosenPool.length) return coverage(port)==='partial'||rawHits.length>=20 ? {status:'unavailable'} : {status:'not-found'};
      const candidates:LexicalCandidate[]=chosenPool.slice(0,Math.max(1,request.limit??20)).map(({entry:e})=>({
        lexemeId:e.id, writtenForm:e.k[0]||e.r[0],reading:e.r[0],resolution:chosenPool.length>1?'ambiguous':'candidate',
        gloss:e.e[0], glossLanguage:'en', partOfSpeech:e.p[0]
      }));
      if (exactHits.length > 1) {
        return { status: 'ambiguous', candidates: candidates.map((c) => [c]) };
      }

      return { status: 'found', value: candidates };
    },
  };
}

/**
 * Exposes Kotoba's content pack dependencies, asset paths, and offline requirements
 * without triggering Service Worker registration or Cache API mutations.
 */
export function getKotobaOfflineRequirements(
  port: KotobaContentReadPort = createDefaultContentReadPort(),
  assetBasePathDefault = '/kotoba/'
): OfflineModuleRequirements {
  const manifest = port.manifest;
  const packs = manifest?.packs
    ? manifest.packs.map((p) => ({
        packId: p.id,
        relativePath: p.path,
        tier: p.tier,
        requiredForCoreOperation:
          p.id === 'curriculum' || p.id === 'vocab-a1' || p.id === 'kanji-joyo' || p.id === 'relations',
        estimatedBytes: p.sizeBytes,
        sha256: p.sha256,
      }))
    : [
        { packId: 'curriculum', relativePath: 'data/curriculum.json', tier: 'core' as const, requiredForCoreOperation: true },
        { packId: 'vocab-a1', relativePath: 'data/vocab-a1.json', tier: 'core' as const, requiredForCoreOperation: true },
        { packId: 'vocab-a2', relativePath: 'data/vocab-a2.json', tier: 'core' as const, requiredForCoreOperation: false },
        { packId: 'vocab-b1', relativePath: 'data/vocab-b1.json', tier: 'optional' as const, requiredForCoreOperation: false },
        { packId: 'vocab-b2', relativePath: 'data/vocab-b2.json', tier: 'optional' as const, requiredForCoreOperation: false },
        { packId: 'vocab-c1', relativePath: 'data/vocab-c1.json', tier: 'optional' as const, requiredForCoreOperation: false },
        { packId: 'kanji-joyo', relativePath: 'data/kanji-joyo.json', tier: 'core' as const, requiredForCoreOperation: true },
        { packId: 'kanjivg-strokes', relativePath: 'data/kanjivg-strokes.json', tier: 'optional' as const, requiredForCoreOperation: false },
        { packId: 'immersion', relativePath: 'data/immersion.json', tier: 'core' as const, requiredForCoreOperation: false },
        { packId: 'relations', relativePath: 'data/relations.json', tier: 'core' as const, requiredForCoreOperation: true },
        { packId: 'intelligence', relativePath: 'data/intelligence.json', tier: 'core' as const, requiredForCoreOperation: false },
        { packId: 'v4-collocations', relativePath: 'data/v4-collocations.json', tier: 'v4' as const, requiredForCoreOperation: false },
        { packId: 'v4-scenarios', relativePath: 'data/v4-scenarios.json', tier: 'v4' as const, requiredForCoreOperation: false },
        { packId: 'v4-specialized', relativePath: 'data/v4-specialized.json', tier: 'v4' as const, requiredForCoreOperation: false },
        { packId: 'v4-immersion-series', relativePath: 'data/v4-immersion-series.json', tier: 'v4' as const, requiredForCoreOperation: false },
        { packId: 'dict-ref-0', relativePath: 'data/dict-ref-0.json', tier: 'reference' as const, requiredForCoreOperation: false },
        { packId: 'dict-ref-1', relativePath: 'data/dict-ref-1.json', tier: 'reference' as const, requiredForCoreOperation: false },
        { packId: 'dict-ref-2', relativePath: 'data/dict-ref-2.json', tier: 'reference' as const, requiredForCoreOperation: false },
        { packId: 'dict-ref-3', relativePath: 'data/dict-ref-3.json', tier: 'reference' as const, requiredForCoreOperation: false },
      ];

  return {
    sourceApp: 'kotoba',
    contentVersion: port.getContentVersion(),
    cacheNamespacePrefix: KOTOBA_STORAGE_NAMESPACE.cachePrefix,
    managesServiceWorkerWhenEmbedded: false,
    assetBasePathDefault,
    packs,
  };
}

export function coverage(port=createDefaultContentReadPort()){
 return port.getLoadedReferenceChunkCount()===4 && port.getAllLoadedVocab().length>=11001?'complete':'partial'
}
