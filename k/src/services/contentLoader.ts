import {fetchReleaseData} from '../../../releaseRecovery';
import type {
  CEFRLevel,
  ComparisonGroup,
  ContentManifest,
  CurriculumData,
  IntelligencePack,
  KanjiEntry,
  LexicalEntry,
  ReadingPassage,
  ReferenceDictEntry,
  V4CollocationPack,
  V4ImmersionSeriesPack,
  V4ScenarioPack,
  V4SpecializedPack,
} from '../types/content';
import {applyNaturalCollocations,enrichCollocationPack,enrichIntelligence} from '../data/collocationR115';
import { normalizeForSearch } from '../engine/normalize';

const PACK_CACHE_PREFIX = 'kotoba-content-packs-';
const EXPLICIT_PACKS_STORAGE_KEY = 'thiepn-host-packs';
const KANJI_CHAR_RE = /[\u4e00-\u9faf\u3400-\u4dbf]/g;

function resolveDataUrl(relativePath: string, version?: string): string {
  const base = import.meta.env?.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanRel = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  const full = `${cleanBase}${cleanRel}`;
  return version ? `${full}?v=${encodeURIComponent(version)}` : full;
}

function readExplicitPackRegistry(): { version: string; ids: string[] } {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { version: '', ids: [] };
  }
  try {
    const raw = window.localStorage.getItem(EXPLICIT_PACKS_STORAGE_KEY);
    if (!raw) return { version: '', ids: [] };
    const parsed = JSON.parse(raw) as { version?: string; ids?: unknown };
    if (typeof parsed.version === 'string' && Array.isArray(parsed.ids)) {
      return {
        version: parsed.version,
        ids: parsed.ids.filter((x): x is string => typeof x === 'string'),
      };
    }
  } catch {
    // ignore storage errors
  }
  return { version: '', ids: [] };
}

function writeExplicitPackRegistry(version: string, ids: Set<string>): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      EXPLICIT_PACKS_STORAGE_KEY,
      JSON.stringify({ version, ids: Array.from(ids) })
    );
  } catch {
    // ignore storage errors
  }
}

async function computeSha256Hex(buffer: ArrayBuffer): Promise<string | null> {
  if (typeof crypto === 'undefined' || !crypto.subtle) return null;
  try {
    const digest = await crypto.subtle.digest('SHA-256', buffer);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    return null;
  }
}

/**
 * Promotes any of the 60,000 broad reference dictionary entries into a full LexicalEntry
 * using its canonical lex:jmdict:* ID so learners can inspect, bookmark, and study ANY
 * dictionary word directly without creating duplicate custom records.
 */
export function promoteReferenceEntryToLexicalEntry(ref: ReferenceDictEntry): LexicalEntry {
  const primaryForm = ref.k[0] || ref.r[0] || ref.id;
  const primaryReading = ref.r[0] || primaryForm;
  const constituentKanji = Array.from(new Set((primaryForm.match(KANJI_CHAR_RE) || [])));
  const hasKorean = Array.isArray(ref.ko) && ref.ko.length > 0;
  return {
    id: ref.id,
    jmdictId: ref.id.startsWith('lex:jmdict:') ? ref.id.slice('lex:jmdict:'.length) : undefined,
    isReferencePromoted: true,
    kanji: ref.k,
    kana: ref.r,
    primaryForm,
    primaryReading,
    common: Boolean(ref.c),
    level: ref.curatedLevel,
    senses: [
      {
        index: 0,
        senseKind: 'reference-aggregate',
        en: ref.e.length > 0 ? ref.e : [primaryForm],
        ko: ref.ko || [],
        koQualityStatus: hasKorean ? 'english-mediated-unverified' : 'missing',
        koGradable: false,
        pos: ref.p.length > 0 ? ref.p : ['n'],
      },
    ],
    topics: [],
    frequencyTier: 'reference',
    examples: [],
    collocations: null,
    relations: null,
    constituentKanji,
    provenance: {
      source: 'JMdict Reference Dictionary (EDRDG)',
      version: '2026.12.4',
      license: 'CC BY-SA 4.0',
      status: 'source-imported',
      koSource: hasKorean ? 'reference-gloss-unverified' : undefined,
    },
  };
}

class KotobaContentService {
  manifest: ContentManifest | null = null;
  curriculum: CurriculumData | null = null;
  kanjiList: KanjiEntry[] = [];
  kanjiByLiteral = new Map<string, KanjiEntry>();
  kanjiById = new Map<string, KanjiEntry>();
  kanjiStrokes: Record<string, string[]> | null = null;
  relations: ComparisonGroup[] = [];
  intelligence: IntelligencePack | null = null;
  immersion: ReadingPassage[] = [];
  v4Collocations: V4CollocationPack | null = null;
  v4Scenarios: V4ScenarioPack | null = null;
  v4Specialized: V4SpecializedPack | null = null;
  v4ImmersionSeries: V4ImmersionSeriesPack | null = null;

  private vocabByLevel = new Map<CEFRLevel, LexicalEntry[]>();
  vocabById = new Map<string, LexicalEntry>();
  vocabByForm = new Map<string, LexicalEntry[]>();
  referenceDict: ReferenceDictEntry[] = [];
  private refDictById = new Map<string, ReferenceDictEntry>();
  private promotedCache = new Map<string, LexicalEntry>();
  private loadedRefChunks = new Set<number>();
  private baseUrlOverride: string | null = null;
  private manageCaches = true;

  /**
   * Configures asset base path and cache management mode for embedded unified-host use.
   * Standalone defaults remain `import.meta.env?.BASE_URL` with `manageCaches: true`.
   */
  configure(options: { baseUrl?: string | null; manageCaches?: boolean }): void {
    if (options.baseUrl !== undefined) {
      this.baseUrlOverride = options.baseUrl;
    }
    if (options.manageCaches !== undefined) {
      this.manageCaches = options.manageCaches;
    }
  }

  private resolveUrl(relativePath: string, version?: string): string {
    if (this.baseUrlOverride) {
      const cleanBase = this.baseUrlOverride.endsWith('/')
        ? this.baseUrlOverride
        : `${this.baseUrlOverride}/`;
      const cleanRel = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
      const full = `${cleanBase}${cleanRel}`;
      return version ? `${full}?v=${encodeURIComponent(version)}` : full;
    }
    return resolveDataUrl(relativePath, version);
  }

  private getActiveCacheName(): string {
    const v = this.manifest?.contentVersion || 'v2';
    return `${PACK_CACHE_PREFIX}${v}`;
  }

  private async purgeStaleCaches(activeCacheName: string): Promise<void> {
    if (!this.manageCaches || typeof caches === 'undefined') return;
    try {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((n) => n.startsWith(PACK_CACHE_PREFIX) && n !== activeCacheName)
          .map((n) => caches.delete(n))
      );
    } catch {
      // ignore Cache API errors
    }
  }

  private async fetchManifestFresh(): Promise<ContentManifest> {
    const url = this.resolveUrl('data/manifest.json');
    try {
      const resp = await fetchReleaseData(url, { cache: 'no-store' });
      if (resp.ok) {
        const data = (await resp.json()) as ContentManifest;
        // Cache latest manifest inside versioned cache for offline fallback
        if (this.manageCaches && typeof caches !== 'undefined') {
          const cacheName = `${PACK_CACHE_PREFIX}${data.contentVersion}`;
          caches
            .open(cacheName)
            .then((c) => c.put(url, new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })))
            .catch(() => {});
          this.purgeStaleCaches(cacheName).catch(() => {});
        }
        return data;
      }
    } catch {
      // Offline — try latest Kotoba pack cache
    }
    if (typeof caches !== 'undefined') {
      const names = (await caches.keys()).filter((n) => n.startsWith(PACK_CACHE_PREFIX)).sort().reverse();
      for (const n of names) {
        const cache = await caches.open(n);
        const match = await cache.match(url);
        if (match) return (await match.json()) as ContentManifest;
      }
    }
    throw new Error('Unable to load Kotoba content manifest (offline and no cached manifest found).');
  }

  private pendingPacks=new Map<string,Promise<unknown>>();
  private fetchJsonCached<T>(relativePath: string): Promise<T> {
    const key=this.resolveUrl(relativePath,this.manifest?.contentVersion);
    const existing=this.pendingPacks.get(key);
    if(existing)return existing as Promise<T>;
    const load=this.readJsonPack<T>(relativePath).finally(()=>{
      if(this.pendingPacks.get(key)===load)this.pendingPacks.delete(key);
    });
    this.pendingPacks.set(key,load);
    return load;
  }
  private async readJsonPack<T>(relativePath: string): Promise<T> {
    const version = this.manifest?.contentVersion;
    const url = this.resolveUrl(relativePath, version);
    const cacheName = this.getActiveCacheName();

    if (this.manageCaches && typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(cacheName);
        const cached = await cache.match(url);
        if (cached) {
          return (await cached.json()) as T;
        }
        const resp = await fetchReleaseData(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${relativePath}`);
        cache.put(url, resp.clone()).catch(() => {});
        return (await resp.json()) as T;
      } catch {
        // Fallback to direct fetch if Cache API unavailable
      }
    }
    const resp = await fetchReleaseData(url);
    if (!resp.ok) throw new Error(`Failed to fetch content pack: ${relativePath}`);
    return (await resp.json()) as T;
  }

  private manifestPending?:Promise<ContentManifest>;
  private async ensureManifest(){
    if(this.manifest)return this.manifest;
    return this.manifestPending??=this.fetchManifestFresh().then(value=>this.manifest=value).finally(()=>{this.manifestPending=undefined});
  }

  private corePending?:Promise<{manifest:ContentManifest;curriculum:CurriculumData;kanji:KanjiEntry[];relations:ComparisonGroup[];intelligence:IntelligencePack}>;
  initCore(){
    return this.corePending??=this.readCore().finally(()=>{this.corePending=undefined});
  }

  async prepareStudyCore(){
    await this.ensureManifest();
    return Promise.all([this.initCore(),this.loadVocabLevel('A1')]);
  }

  private async readCore(): Promise<{
    manifest: ContentManifest;
    curriculum: CurriculumData;
    kanji: KanjiEntry[];
    relations: ComparisonGroup[];
    intelligence: IntelligencePack;
  }> {
    const manifest=await this.ensureManifest();
    const [curriculum, kanji, relations, intelligence] = await Promise.all([
      this.curriculum ? Promise.resolve(this.curriculum) : this.fetchJsonCached<CurriculumData>('data/curriculum.json'),
      this.kanjiList.length
        ? Promise.resolve(this.kanjiList)
        : this.fetchJsonCached<KanjiEntry[]>('data/kanji-joyo.json'),
      this.relations.length
        ? Promise.resolve(this.relations)
        : this.fetchJsonCached<ComparisonGroup[]>('data/relations.json'),
      this.intelligence
        ? Promise.resolve(this.intelligence)
        : this.fetchJsonCached<IntelligencePack>('data/intelligence.json').then(enrichIntelligence),
    ]);

    this.curriculum = curriculum;
    if (this.kanjiList.length === 0) {
      this.kanjiList = kanji;
      for (const k of kanji) {
        this.kanjiByLiteral.set(k.literal, k);
        this.kanjiById.set(k.id, k);
      }
    }
    this.relations = relations;
    this.intelligence = intelligence;
    return { manifest, curriculum, kanji, relations, intelligence };
  }

  async loadVocabLevel(level: CEFRLevel): Promise<LexicalEntry[]> {
    const existing = this.vocabByLevel.get(level);
    if (existing) return existing;
    const raw = await this.fetchJsonCached<LexicalEntry[]>(`data/vocab-${level.toLowerCase()}.json`);
    const loaded=this.vocabByLevel.get(level);if(loaded)return loaded;
    const entries=raw.map(applyNaturalCollocations);
    this.vocabByLevel.set(level, entries);
    for (const e of entries) {
      this.vocabById.set(e.id, e);
      const list = this.vocabByForm.get(e.primaryForm) || [];
      if (!list.some((x) => x.id === e.id)) list.push(e);
      this.vocabByForm.set(e.primaryForm, list);
      if (e.primaryReading !== e.primaryForm) {
        const rList = this.vocabByForm.get(e.primaryReading) || [];
        if (!rList.some((x) => x.id === e.id)) rList.push(e);
        this.vocabByForm.set(e.primaryReading, rList);
      }
    }
    return entries;
  }

  async loadAllCuratedVocab(): Promise<LexicalEntry[]> {
    const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const parts = await Promise.all(levels.map((l) => this.loadVocabLevel(l)));
    return parts.flat();
  }

  async loadKanjiStrokes(): Promise<Record<string, string[]>> {
    if (this.kanjiStrokes) return this.kanjiStrokes;
    this.kanjiStrokes = await this.fetchJsonCached<Record<string, string[]>>('data/kanjivg-strokes.json');
    return this.kanjiStrokes;
  }

  async loadImmersion(): Promise<ReadingPassage[]> {
    if (this.immersion.length) return this.immersion;
    this.immersion = await this.fetchJsonCached<ReadingPassage[]>('data/immersion.json');
    return this.immersion;
  }

  async loadV4Collocations(): Promise<V4CollocationPack> {
    if (this.v4Collocations) return this.v4Collocations;
    this.v4Collocations = enrichCollocationPack(await this.fetchJsonCached<V4CollocationPack>('data/v4-collocations.json'));
    return this.v4Collocations;
  }

  async loadV4Scenarios(): Promise<V4ScenarioPack> {
    if (this.v4Scenarios) return this.v4Scenarios;
    this.v4Scenarios = await this.fetchJsonCached<V4ScenarioPack>('data/v4-scenarios.json');
    return this.v4Scenarios;
  }

  async loadV4Specialized(): Promise<V4SpecializedPack> {
    if (this.v4Specialized) return this.v4Specialized;
    this.v4Specialized = await this.fetchJsonCached<V4SpecializedPack>('data/v4-specialized.json');
    return this.v4Specialized;
  }

  async loadV4ImmersionSeries(): Promise<V4ImmersionSeriesPack> {
    if (this.v4ImmersionSeries) return this.v4ImmersionSeries;
    this.v4ImmersionSeries = await this.fetchJsonCached<V4ImmersionSeriesPack>('data/v4-immersion-series.json');
    return this.v4ImmersionSeries;
  }

  async loadReferenceDictChunk(chunkIndex: number): Promise<ReferenceDictEntry[]> {
    if (this.loadedRefChunks.has(chunkIndex)) return this.referenceDict;
    const chunk = await this.fetchJsonCached<ReferenceDictEntry[]>(`data/dict-ref-${chunkIndex}.json`);
    if(this.loadedRefChunks.has(chunkIndex))return this.referenceDict;
    this.loadedRefChunks.add(chunkIndex);
    for (const r of chunk) {
      this.refDictById.set(r.id, r);
    }
    this.referenceDict = [...this.referenceDict, ...chunk];
    return this.referenceDict;
  }

  async loadAllReferenceDict(onProgress?: (loaded: number, total: number) => void): Promise<ReferenceDictEntry[]> {
    for (let i = 0; i < 4; i++) {
      await this.loadReferenceDictChunk(i);
      onProgress?.(i + 1, 4);
    }
    return this.referenceDict;
  }

  getLoadedReferenceChunkCount(): number {
    return this.loadedRefChunks.size;
  }

  getLoadedVocabLevels(): CEFRLevel[] {
    return Array.from(this.vocabByLevel.keys());
  }

  getAllLoadedVocab(): LexicalEntry[] {
    return Array.from(this.vocabById.values());
  }

  /**
   * Returns all loaded canonical lexeme IDs across the curated + reference union
   * without duplicating overlapping IDs.
   */
  getDistinctLoadedLexemeIds(): string[] {
    const ids = new Set<string>(this.vocabById.keys());
    for (const id of this.refDictById.keys()) {
      ids.add(id);
    }
    return Array.from(ids);
  }

  /**
   * Resolves a pack's runtime URL respecting host baseUrlOverride when embedded.
   */
  resolvePackUrl(relativePath: string, version?: string): string {
    return this.resolveUrl(relativePath, version ?? this.manifest?.contentVersion);
  }

  /**
   * Selectively loads any of Kotoba's 19 runtime content packs by manifest ID
   * without initializing KotobaContext or eagerly loading the 60,000-entry reference dictionary.
   */
  async loadPackById(packId: string): Promise<void> {
    if (!this.manifest) {
      this.manifest = await this.fetchManifestFresh();
    }
    switch (packId) {
      case 'curriculum':
      case 'kanji-joyo':
      case 'relations':
      case 'intelligence':
        await this.initCore();
        return;
      case 'vocab-a1':
        await this.loadVocabLevel('A1');
        return;
      case 'vocab-a2':
        await this.loadVocabLevel('A2');
        return;
      case 'vocab-b1':
        await this.loadVocabLevel('B1');
        return;
      case 'vocab-b2':
        await this.loadVocabLevel('B2');
        return;
      case 'vocab-c1':
        await this.loadVocabLevel('C1');
        return;
      case 'kanjivg-strokes':
        await this.loadKanjiStrokes();
        return;
      case 'immersion':
        await this.loadImmersion();
        return;
      case 'v4-collocations':
        await this.loadV4Collocations();
        return;
      case 'v4-scenarios':
        await this.loadV4Scenarios();
        return;
      case 'v4-specialized':
        await this.loadV4Specialized();
        return;
      case 'v4-immersion-series':
        await this.loadV4ImmersionSeries();
        return;
      case 'dict-ref-0':
        await this.loadReferenceDictChunk(0);
        return;
      case 'dict-ref-1':
        await this.loadReferenceDictChunk(1);
        return;
      case 'dict-ref-2':
        await this.loadReferenceDictChunk(2);
        return;
      case 'dict-ref-3':
        await this.loadReferenceDictChunk(3);
        return;
      default:
        throw new Error(`Unknown Kotoba content pack ID: ${packId}`);
    }
  }

  isPackLoadedInMemory(packId: string): boolean {
    switch (packId) {
      case 'curriculum':
        return Boolean(this.curriculum);
      case 'kanji-joyo':
        return this.kanjiList.length > 0;
      case 'relations':
        return this.relations.length > 0;
      case 'intelligence':
        return Boolean(this.intelligence);
      case 'vocab-a1':
        return this.vocabByLevel.has('A1');
      case 'vocab-a2':
        return this.vocabByLevel.has('A2');
      case 'vocab-b1':
        return this.vocabByLevel.has('B1');
      case 'vocab-b2':
        return this.vocabByLevel.has('B2');
      case 'vocab-c1':
        return this.vocabByLevel.has('C1');
      case 'kanjivg-strokes':
        return Boolean(this.kanjiStrokes);
      case 'immersion':
        return this.immersion.length > 0;
      case 'v4-collocations':
        return Boolean(this.v4Collocations);
      case 'v4-scenarios':
        return Boolean(this.v4Scenarios);
      case 'v4-specialized':
        return Boolean(this.v4Specialized);
      case 'v4-immersion-series':
        return Boolean(this.v4ImmersionSeries);
      case 'dict-ref-0':
        return this.loadedRefChunks.has(0);
      case 'dict-ref-1':
        return this.loadedRefChunks.has(1);
      case 'dict-ref-2':
        return this.loadedRefChunks.has(2);
      case 'dict-ref-3':
        return this.loadedRefChunks.has(3);
      default:
        return false;
    }
  }

  /**
   * Resolves ANY canonical lexeme ID across both curated vocabulary (11,000)
   * AND loaded 60,000-entry reference dictionary entries (auto-promoted on demand).
   */
  getAnyLexemeById(id: string): LexicalEntry | undefined {
    const curated = this.vocabById.get(id);
    if (curated) return curated;
    const cachedPromoted = this.promotedCache.get(id);
    if (cachedPromoted) return cachedPromoted;
    const ref = this.refDictById.get(id);
    if (ref) {
      const promoted = promoteReferenceEntryToLexicalEntry(ref);
      this.promotedCache.set(id, promoted);
      return promoted;
    }
    return undefined;
  }

  /**
   * Registers an already-available ReferenceDictEntry in the promoted lookup cache
   * so clicking Inspect/Study on a search result immediately resolves its LexicalEntry.
   */
  ensureReferencePromoted(ref: ReferenceDictEntry): LexicalEntry {
    const curated = this.vocabById.get(ref.id);
    if (curated) return curated;
    this.refDictById.set(ref.id, ref);
    const existing = this.promotedCache.get(ref.id);
    if (existing) return existing;
    const promoted = promoteReferenceEntryToLexicalEntry(ref);
    this.promotedCache.set(ref.id, promoted);
    return promoted;
  }

  /**
   * Builds a surface lookup map for the offline tokenizer & vocabulary miner.
   */
  buildTokenizerLookup(): Map<string, { id: string; form: string; reading: string }[]> {
    const map = new Map<string, { id: string; form: string; reading: string }[]>();
    const add = (key: string, val: { id: string; form: string; reading: string }) => {
      if (!key) return;
      const arr = map.get(key) || [];
      if (!arr.some((x) => x.id === val.id)) arr.push(val);
      map.set(key, arr);
    };
    for (const e of this.vocabById.values()) {
      const rec = { id: e.id, form: e.primaryForm, reading: e.primaryReading };
      add(e.primaryForm, rec);
      add(e.primaryReading, rec);
      for (const k of e.kanji) add(k, rec);
    }
    for (const r of this.referenceDict) {
      const form = r.k[0] || r.r[0];
      const reading = r.r[0] || form;
      const rec = { id: r.id, form, reading };
      for (const k of r.k) add(k, rec);
      for (const rd of r.r) add(rd, rec);
    }
    return map;
  }

  /**
   * Ranked search across curated vocabulary AND loaded 60,000-entry reference dictionary.
   */
  searchDictionary(
    rawQuery: string,
    deinflectedLemmas: string[] = [],
    limit = 60
  ): { entry: ReferenceDictEntry; curated?: LexicalEntry; score: number }[] {
    const q = rawQuery.trim();
    if (!q) return [];
    const normQ = normalizeForSearch(q);
    const lemmaSet = new Set([q, normQ, ...deinflectedLemmas.map(normalizeForSearch)]);
    const isAscii = /^[a-z0-9\s'-]+$/i.test(q);
    const isHangul = /[\uac00-\ud7a3]/.test(q);

    const results: { entry: ReferenceDictEntry; curated?: LexicalEntry; score: number }[] = [];
    const seenIds = new Set<string>();

    const scoreCandidate = (
      id: string,
      kanjis: string[],
      readings: string[],
      ens: string[],
      kos: string[] | undefined,
      isCommon: boolean | undefined,
      curated?: LexicalEntry
    ) => {
      if (seenIds.has(id)) return;
      let score = 0;

      for (const k of kanjis) {
        if (k === q || lemmaSet.has(k)) score = Math.max(score, 120);
        else if (k.startsWith(q)) score = Math.max(score, 85);
        else if (k.includes(q)) score = Math.max(score, 55);
      }
      for (const r of readings) {
        const nr = normalizeForSearch(r);
        if (r === q || nr === normQ || lemmaSet.has(nr)) score = Math.max(score, 115);
        else if (nr.startsWith(normQ)) score = Math.max(score, 80);
        else if (nr.includes(normQ)) score = Math.max(score, 50);
      }
      if (isAscii) {
        const qLower = q.toLowerCase();
        for (const e of ens) {
          const el = e.toLowerCase();
          if (el === qLower || el === `to ${qLower}`) score = Math.max(score, 110);
          else if (el.startsWith(qLower) || el.startsWith(`to ${qLower}`)) score = Math.max(score, 82);
          else if (el.includes(qLower)) score = Math.max(score, 45);
        }
      }
      if (isHangul && kos) {
        for (const ko of kos) {
          if (ko === q) score = Math.max(score, 115);
          else if (ko.startsWith(q)) score = Math.max(score, 85);
          else if (ko.includes(q)) score = Math.max(score, 58);
        }
      }

      if (score > 0) {
        if (curated) score += 18;
        if (isCommon) score += 12;
        seenIds.add(id);
        results.push({
          entry: {
            id,
            k: kanjis,
            r: readings,
            e: ens,
            ko: kos,
            p: curated ? curated.senses[curated.instructionSense??0]?.pos || [] : [],
            c: isCommon,
            curatedLevel: curated?.level,
          },
          curated,
          score,
        });
      }
    };

    // 1. Search all loaded curated vocabulary first
    for (const c of this.vocabById.values()) {
      const ordered=[...c.senses].sort((a,b)=>Number(b.index===(c.instructionSense??0))-Number(a.index===(c.instructionSense??0)));
      const allEn = ordered.flatMap((s) => s.en);
      const allKo = ordered.flatMap((s) => s.koGradable?s.ko:[]);
      scoreCandidate(c.id, [c.primaryForm, ...c.kanji], [c.primaryReading, ...c.kana], allEn, allKo, c.common, c);
    }

    // 2. Search loaded broad reference dictionary chunks
    for (const r of this.referenceDict) {
      if (seenIds.has(r.id)) continue;
      scoreCandidate(r.id, r.k, r.r, r.e, r.ko, r.c, this.vocabById.get(r.id));
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit);
  }

  /**
   * Explicitly installs all versioned packs into the versioned Cache API bucket
   * with SHA-256 digest verification and records explicit user installation separately
   * from opportunistic browse caching.
   */
  async installAllOfflinePacks(
    onProgress?: (done: number, total: number, packName: string) => void
  ): Promise<{ installed: number; checksumMismatchCount: number }> {
    if (!this.manifest) await this.initCore();
    const version = this.manifest?.contentVersion || 'v2';
    const packs = this.manifest?.packs || [];
    let installed = 0;
    let checksumMismatchCount = 0;
    const cacheName = this.getActiveCacheName();
    const cache = typeof caches !== 'undefined' ? await caches.open(cacheName) : null;
    const reg = readExplicitPackRegistry();
    const explicitSet = new Set<string>(reg.version === version ? reg.ids : []);

    for (let i = 0; i < packs.length; i++) {
      const p = packs[i];
      onProgress?.(i, packs.length, p.labelEn);
      const url = this.resolveUrl(p.path, version);
      try {
        const resp = await fetchReleaseData(url);
        if (resp.ok) {
          const buf = await resp.arrayBuffer();
          let digestOk = true;
          if (p.sha256) {
            const actual = await computeSha256Hex(buf);
            if (actual && actual !== p.sha256) {
              digestOk = false;
              checksumMismatchCount++;
            }
          }
          if (digestOk) {
            if (cache) {
              await cache.put(
                url,
                new Response(buf, {
                  status: 200,
                  headers: { 'Content-Type': 'application/json' },
                })
              );
            }
            explicitSet.add(p.id);
            installed++;
          }
        }
      } catch {
        // Offline or network error
      }
    }
    writeExplicitPackRegistry(version, explicitSet);
    onProgress?.(packs.length, packs.length, 'Complete');
    return { installed, checksumMismatchCount };
  }

  /**
   * Honestly distinguishes explicitly installed offline packs from opportunistically cached packs.
   */
  async getPackOfflineStatus(): Promise<{ explicitIds: Set<string>; cachedIds: Set<string> }> {
    const explicitIds = new Set<string>();
    const cachedIds = new Set<string>();
    if (!this.manifest) return { explicitIds, cachedIds };

    const version = this.manifest.contentVersion;
    const reg = readExplicitPackRegistry();
    const savedExplicit = reg.version === version ? new Set(reg.ids) : new Set<string>();

    if (typeof caches === 'undefined') {
      return { explicitIds, cachedIds };
    }
    try {
      const cache = await caches.open(this.getActiveCacheName());
      for (const p of this.manifest.packs) {
        const match = await cache.match(this.resolveUrl(p.path, version));
        if (match) {
          cachedIds.add(p.id);
          if (savedExplicit.has(p.id)) {
            explicitIds.add(p.id);
          }
        }
      }
    } catch {
      // ignore
    }
    return { explicitIds, cachedIds };
  }

  async getInstalledPackIds(): Promise<Set<string>> {
    const { explicitIds } = await this.getPackOfflineStatus();
    return explicitIds;
  }
}

export const contentService = new KotobaContentService();


