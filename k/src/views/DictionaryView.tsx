import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Download,
  Filter,
  GitCompare,
  NotebookPen,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type { CEFRLevel, ComparisonGroup } from '../types/content';
import type {
  CustomLexicalEntry,
  PersonalDeck,
  PersonalNoteCategory,
  SmartCollection,
} from '../types/learner';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import { conjugateLexeme, deinflect } from '../engine/deinflect';
import {
  DEFAULT_SMART_COLLECTIONS,
  evaluateSmartCollection,
} from '../engine/lexicalIntelligence';
import {
  exportVocabToCsv,
  parseDelimitedPreview,
  parseVocabImportWithMapping,
  type CsvColumnMapping,
  type MappedVocabImportRow,
} from '../engine/backup';
import { AudioButton } from '../components/AudioButton';

type DictSubTab = 'search' | 'compare' | 'library' | 'notebook' | 'import';

const PRACTICAL_PHRASEBOOK = [
  {
    categoryEn: 'Dining & Cafes',
    categoryKo: '식당·카페',
    items: [
      { ja: 'おすすめは何ですか。', reading: 'おすすめはなんですか。', en: 'What do you recommend?', ko: '추천 메뉴가 무엇인가요?' },
      { ja: 'お会計をお願いします。', reading: 'おかいけいをおねがいします。', en: 'Check, please.', ko: '계산 부탁드립니다.' },
      { ja: 'アレルギーがあります。', reading: 'アレルギーがあります。', en: 'I have an allergy.', ko: '알레르기가 있습니다.' },
    ],
  },
  {
    categoryEn: 'Transit & Directions',
    categoryKo: '교통·길 찾기',
    items: [
      { ja: 'この電車は京都に止まりますか。', reading: 'このでんしゃはきょうとにとまりますか。', en: 'Does this train stop at Kyoto?', ko: '이 전철은 교토에 정차하나요?' },
      { ja: '乗り換えはどこですか。', reading: 'のりかえはどこですか。', en: 'Where do I transfer?', ko: '환승은 어디서 하나요?' },
      { ja: '切符を二枚ください。', reading: 'きっぷをにまいください。', en: 'Two tickets, please.', ko: '표 두 장 주세요.' },
    ],
  },
  {
    categoryEn: 'Polite Requests & Help',
    categoryKo: '정중한 부탁·도움 요청',
    items: [
      { ja: 'もう少しゆっくり話していただけますか。', reading: 'もうすこしゆっくりはなしていただけますか。', en: 'Could you speak a little more slowly?', ko: '조금 더 천천히 말씀해 주시겠어요?' },
      { ja: 'もう一度お願いします。', reading: 'もういちどおねがいします。', en: 'One more time, please.', ko: '한 번만 다시 부탁드립니다.' },
      { ja: '写真を撮ってもいいですか。', reading: 'しゃしんをとってもいいですか。', en: 'May I take a photo?', ko: '사진을 찍어도 될까요?' },
    ],
  },
];

export const DictionaryView: React.FC<{ path?: string; visit?: number }> = ({ path, visit }) => {
  const {
    t,
    preferences,
    relations,
    memoryTargets,
    personalDecks,
    personalNotes,
    customVocab,
    getLexemeById,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    activateEntityForStudy,
    upsertPersonalDeck,
    removePersonalDeck,
    importVocabulary,
    addItemToDeck,
    saveSmartCollection,
    deleteSmartCollection,
    launchStudy,
    ensureLevelLoaded,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const [subTab, setSubTab] = useState<DictSubTab>(()=>{const tab=new URLSearchParams(location.search).get('tab');return tab&&['library','compare','notebook','import'].includes(tab)?tab as DictSubTab:'search'});

  // Search state
  const [query, setQuery] = useState(()=>new URLSearchParams(location.search).get('q')??new URLSearchParams(location.search).get('query')??'');
  const [refChunksLoaded, setRefChunksLoaded] = useState(() => contentService.getLoadedReferenceChunkCount());
  const [dictIndexVersion, setDictIndexVersion] = useState(0);
  const [loadingRef, setLoadingRef] = useState(false);

  const routeEntity = new URL(path ?? location.href, location.href).searchParams.get('entity');
  const requestedId = React.useRef<string | null>(null);
  const consumedVisit = React.useRef<number | string | undefined>(undefined);
  const [requestSerial, setRequestSerial] = useState(0);
  // The workspace retains DictionaryView instances. A new route visit must
  // reopen its linked entity even if this instance consumed it earlier.
  useEffect(() => {
    const identity = visit ?? path ?? location.href;
    if (consumedVisit.current === identity) return;
    consumedVisit.current = identity;
    requestedId.current = routeEntity;
  }, [visit, path, routeEntity]);
  useEffect(() => {
    const repeat = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (!id || id !== routeEntity) return;
      requestedId.current = id;
      setRequestSerial(n => n + 1);
    };
    window.addEventListener('japanese-reference-reopen', repeat);
    return () => window.removeEventListener('japanese-reference-reopen', repeat);
  }, [routeEntity]);
  useEffect(()=>{
    const id=requestedId.current;
    if(!id)return;
    const entry=getLexemeById(id);
    const kanji=contentService.kanjiById.get(id)??contentService.kanjiByLiteral.get(id);
    if(!entry&&!kanji)return;
    requestedId.current=null;
    if(entry){setQuery(entry.primaryForm);setInspectedWordId(id)}
    else if(kanji){setQuery(kanji.literal);setInspectedKanjiLiteral(kanji.literal)}
  },[getLexemeById,setInspectedWordId,setInspectedKanjiLiteral,visit,routeEntity,requestSerial]);

  // Resolve only the packs named by the identity index for this query.
  useEffect(()=>{
    if(!query.trim()||subTab!=='search')return;
    let active=true;
    const timer=setTimeout(async()=>{
      await window.japaneseLookup(query.trim());
      if(active){setRefChunksLoaded(contentService.getLoadedReferenceChunkCount());setDictIndexVersion(x=>x+1)}
    },180);
    return ()=>{active=false;clearTimeout(timer)};
  },[query,subTab]);

  // Comparisons state (180 groups)
  const [compareCategory, setCompareCategory] = useState<string>('all');
  const [compareQuery, setCompareQuery] = useState('');
  const [compareVisibleCount, setCompareVisibleCount] = useState(24);

  // Personal Library + Smart Collections state
  const [newDeckName, setNewDeckName] = useState('');
  const [newDeckDesc, setNewDeckDesc] = useState('');
  const [newSmartName, setNewSmartName] = useState('');
  const [newSmartLevel, setNewSmartLevel] = useState<CEFRLevel | 'all'>('A2');
  const [newSmartPos, setNewSmartPos] = useState<string>('');
  const [newSmartCollocOnly, setNewSmartCollocOnly] = useState(false);

  // Personal Lexical Notebook state
  const [noteFilterCat, setNoteFilterCat] = useState<PersonalNoteCategory | 'all'>('all');
  const [noteSearch, setNoteSearch] = useState('');

  // Import/Export state (V3 with column mapping + duplicate check + FSRS opt-in)
  const [importText, setImportText] = useState('');
  const [colMapping, setColMapping] = useState<CsvColumnMapping>({
    formCol: 0,
    readingCol: 1,
    enCol: 2,
    koCol: 3,
    notesCol: 4,
    tagsCol: 5,
    skipHeader: false,
  });
  const [importEnrollFsrs, setImportEnrollFsrs] = useState(false);
  const [importPreview, setImportPreview] = useState<MappedVocabImportRow[]>([]);
  const [importTargetDeckId, setImportTargetDeckId] = useState(personalDecks[0]?.id || 'deck-inbox');
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const importLock=React.useRef(false);
  const [importBusy,setImportBusy]=useState(false);
  const [importFailed,setImportFailed]=useState(false);
  useEffect(()=>{setImportPreview([])},[importText,colMapping]);

  const loadFullRefDict = async () => {
    setLoadingRef(true);
    try {
      await Promise.all((['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => ensureLevelLoaded(l)));
      await contentService.loadAllReferenceDict((done) => {
        setRefChunksLoaded(done);
        setDictIndexVersion((v) => v + 1);
      });
    } catch(error) {
      window.dispatchEvent(new CustomEvent('storageError',{detail:String(error)}));
    } finally {
      setLoadingRef(false);
    }
  };

  const deinflections = useMemo(() => {
    const q = query.trim();
    if (!q || /^[a-z0-9\s'-]+$/i.test(q) || /[\uac00-\ud7a3]/.test(q)) return [];
    return deinflect(q).filter((d) => d.lemma !== q);
  }, [query]);

  const searchResults = useMemo(() => {
    void refChunksLoaded;
    void dictIndexVersion;
    const q = query.trim();
    if (!q) return [];
    return contentService.searchDictionary(
      q,
      deinflections.map((d) => d.lemma),
      60
    );
  }, [query, deinflections, refChunksLoaded, dictIndexVersion]);

  const filteredComparisons = useMemo(() => {
    const q = compareQuery.trim().toLowerCase();
    return relations.filter((r) => {
      if (compareCategory !== 'all' && r.category !== compareCategory) return false;
      if (!q) return true;
      return (
        r.titleEn.toLowerCase().includes(q) ||
        r.titleKo.toLowerCase().includes(q) ||
        r.summaryEn.toLowerCase().includes(q) ||
        r.items.some(
          (it) =>
            it.form.includes(q) ||
            it.reading.includes(q) ||
            it.roleEn.toLowerCase().includes(q) ||
            it.roleKo.toLowerCase().includes(q)
        )
      );
    });
  }, [relations, compareCategory, compareQuery]);

  useEffect(() => {
    setCompareVisibleCount(24);
  }, [compareCategory, compareQuery]);

  const comparisonCategories = useMemo(() => {
    const set = new Set<ComparisonGroup['category']>();
    for (const r of relations) set.add(r.category);
    return Array.from(set);
  }, [relations]);

  const handleCreateDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newDeckName.trim();
    if (!name) return;
    const now = new Date().toISOString();
    const deck: PersonalDeck = {
      id: `deck-${Date.now()}`,
      name,
      description: newDeckDesc.trim() || undefined,
      tags: [],
      itemIds: [],
      createdAt: now,
      updatedAt: now,
    };
    await upsertPersonalDeck(deck);
    setNewDeckName('');
    setNewDeckDesc('');
  };

  const allSmartCollections = useMemo(
    () => [...DEFAULT_SMART_COLLECTIONS, ...(preferences.smartCollections || [])],
    [preferences.smartCollections]
  );

  const smartCollectionMatches = useMemo(() => {
    void dictIndexVersion;
    const allVocab = contentService.getAllLoadedVocab();
    const map = new Map<string, ReturnType<typeof evaluateSmartCollection>>();
    for (const sc of allSmartCollections) {
      map.set(
        sc.id,
        evaluateSmartCollection(sc, allVocab, memoryTargets, personalNotes, personalDecks, preferences)
      );
    }
    return map;
  }, [allSmartCollections, dictIndexVersion, memoryTargets, personalNotes, personalDecks, preferences]);

  const filteredNotebookEntries = useMemo(() => {
    const q = noteSearch.trim().toLowerCase();
    return personalNotes
      .filter((n) => {
        const hasContent =
          n.note.trim().length > 0 ||
          (n.personalMnemonic && n.personalMnemonic.trim().length > 0) ||
          n.encounterContexts.length > 0 ||
          n.bookmarked;
        if (!hasContent) return false;
        if (noteFilterCat !== 'all' && (n.category || 'usage') !== noteFilterCat) return false;
        if (!q) return true;
        const lex = getLexemeById(n.entityId);
        return (
          n.note.toLowerCase().includes(q) ||
          (n.personalMnemonic || '').toLowerCase().includes(q) ||
          (lex?.primaryForm || '').includes(q) ||
          (lex?.primaryReading || '').includes(q)
        );
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [personalNotes, noteFilterCat, noteSearch, getLexemeById]);

  const handleCreateSmartCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newSmartName.trim();
    if (!name) return;
    const col: SmartCollection = {
      id: `smart:custom-${Date.now()}`,
      nameEn: name,
      nameKo: name,
      descriptionEn: `Dynamic rule (${newSmartLevel === 'all' ? 'All levels' : newSmartLevel}${newSmartPos ? `, POS: ${newSmartPos}` : ''}${newSmartCollocOnly ? ', with collocations' : ''})`,
      descriptionKo: `동적 규칙 (${newSmartLevel === 'all' ? '전 레벨' : newSmartLevel}${newSmartPos ? `, 품사: ${newSmartPos}` : ''}${newSmartCollocOnly ? ', 연어 보유' : ''})`,
      rules: {
        levels: newSmartLevel === 'all' ? undefined : [newSmartLevel],
        posIncludes: newSmartPos || undefined,
        hasCollocations: newSmartCollocOnly || undefined,
        excludeIgnored: true,
        limit: 150,
      },
      createdAt: new Date().toISOString(),
    };
    await saveSmartCollection(col);
    setNewSmartName('');
  };

  const delimitedSample = useMemo(() => parseDelimitedPreview(importText, 3), [importText]);

  const handlePreviewImport = () => {
    const canonicalLookup = new Map<string, string>();
    for (const v of contentService.getAllLoadedVocab()) {
      canonicalLookup.set(v.primaryForm, v.id);
      if (v.primaryReading) canonicalLookup.set(v.primaryReading, v.id);
    }
    const existingForms = new Set<string>();
    for (const cv of customVocab) existingForms.add(cv.primaryForm);
    for (const dk of personalDecks) {
      for (const id of dk.itemIds) {
        const lex = getLexemeById(id);
        if (lex) existingForms.add(lex.primaryForm);
      }
    }
    setImportPreview(parseVocabImportWithMapping(importText, colMapping, canonicalLookup, existingForms));
    setImportNotice(null);setImportFailed(false);
  };

  const handleCommitImport = async () => {
    if(importLock.current || !importPreview.some(row=>!row.error&&!row.isDuplicate)) return;
    importLock.current=true;setImportBusy(true);setImportFailed(false);setImportNotice(null);
    try {
      const targetDeck=importTargetDeckId || personalDecks[0]?.id || 'deck-inbox';
      const canonicalIds:string[]=[],entries:CustomLexicalEntry[]=[];
      let skippedDuplicates=0;
      for(const row of importPreview){
        if(row.error)continue;
        if(row.isDuplicate){skippedDuplicates++;continue;}
        if(row.matchedCanonicalId)canonicalIds.push(row.matchedCanonicalId);
        else entries.push({id:`custom:${Date.now()}-${Math.random().toString(36).slice(2,9)}`,primaryForm:row.form,primaryReading:row.reading||row.form,en:row.en?[row.en]:[],ko:row.ko?[row.ko]:[],notes:row.notes,tags:row.tags||[],createdAt:new Date().toISOString()});
      }
      const result=await importVocabulary(targetDeck,canonicalIds,entries,importEnrollFsrs);
      skippedDuplicates+=result.skipped;
      setImportPreview([]);setImportText('');
      setImportNotice(isKo?`완료: 정규 어휘 ${result.linkedCanonical}건 연결, 개인 어휘 ${result.customEntries.length}건 추가, 중복 ${skippedDuplicates}건 건너뜀.`:`Imported cleanly: ${result.linkedCanonical} canonical matches linked, ${result.customEntries.length} custom entries created, ${skippedDuplicates} duplicates skipped.`);
    } catch {
      setImportFailed(true);
      setImportNotice(isKo?'가져오기를 저장하지 못했습니다. 새로고침 후 다시 시도하세요.':'Import could not be saved. Reload and retry.');
    } finally {importLock.current=false;setImportBusy(false);}
  };

  const handleExportCsv = () => {
    const rows: { form: string; reading: string; en: string; ko: string; notes?: string; tags?: string[]; level?: string }[] = [];
    const seen = new Set<string>();
    for (const deck of personalDecks) {
      for (const id of deck.itemIds) {
        if (seen.has(id)) continue;
        seen.add(id);
        const lex = getLexemeById(id);
        if (!lex) continue;
        const note = personalNotes.find((n) => n.entityId === id);
        const custom = customVocab.find((entry)=>entry.id===id);
        rows.push({
          form: lex.primaryForm,
          reading: lex.primaryReading,
          en: lex.senses[lex.instructionSense??0]?.en?.join('; ') || '',
          ko: lex.senses[lex.instructionSense??0]?.ko?.join('; ') || '',
          notes: note?.note || custom?.notes,
          tags: note?.tags?.length ? note.tags : custom?.tags?.length ? custom.tags : [deck.name],
          level: lex.level || 'reference',
        });
      }
    }
    const csv = exportVocabToCsv(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kotoba-vocabulary-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <h1>{isKo?"사전":preferences.uiLanguage==="de"?"Wörterbuch":"Dictionary"}</h1>
      {/* Sub-tabs */}
      <div role="tablist" aria-label={isKo?"사전 영역":preferences.uiLanguage==="de"?"Wörterbuchbereiche":"Dictionary sections"} className="r137-dictionary-tabs flex flex-wrap items-center gap-6 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
        {(
          [
            ['search', t.dictionary.dictTab],
            ['compare', t.dictionary.compareTab],
            ['library', isKo ? '단어장·스마트 컬렉션' : preferences.uiLanguage==='de'?'Decks & intelligente Sammlungen':'Decks & Smart Collections'],
            ['notebook', isKo ? '개인 어휘 노트북' : preferences.uiLanguage==='de'?'Wortschatznotizbuch':'Lexical Notebook'],
            ['import', t.dictionary.importExportTab],
          ] as [DictSubTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            role="tab" aria-selected={subTab===id} data-testid={`dict-tab-${id}`}
            className={`relative whitespace-nowrap pb-2 text-sm font-semibold transition-colors ${
              subTab === id
                ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {label}
            {subTab === id && (
              <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#C83E2B] dark:bg-[#E86F5B]" />
            )}
          </button>
        ))}
      </div>

      {/* ==================== 1. BROAD REFERENCE DICTIONARY ==================== */}
      {subTab === 'search' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                data-testid="dictionary-search-input"
                placeholder={t.dictionary.searchPlaceholder}
                className="w-full rounded-xl border border-[#E5E1D9] bg-white py-3 pl-10 pr-4 text-sm text-[#1C1B19] placeholder:text-[#5C5952] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              />
            </div>

            {(refChunksLoaded < 4 || contentService.getLoadedVocabLevels().length<5) && (
              <button
                type="button"
                onClick={loadFullRefDict}
                disabled={loadingRef}
                data-testid="load-full-dict-btn"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#27496D] bg-white px-4 py-2.5 text-xs font-semibold text-[#27496D] transition-colors hover:bg-[#27496D] hover:text-white disabled:opacity-50 dark:border-[#6B9FD4] dark:bg-[#1A1D24] dark:text-[#6B9FD4] dark:hover:bg-[#6B9FD4] dark:hover:text-[#111318]"
              >
                {loadingRef
                  ? `${t.common.loading} (${refChunksLoaded}/4)`
                  : t.dictionary.loadFullDict}
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span>
              {refChunksLoaded === 4 && contentService.getLoadedVocabLevels().length===5
                ? isKo
                  ? 'JMdict 60,000어 전체 참조 사전 + A1–C1 커리큘럼 로드 완료'
                  : 'Full 60,000-entry JMdict Reference Dictionary + A1–C1 Curated Curriculum indexed.'
                : isKo
                  ? `현재 로드된 어휘 검색 중 (참조 사전 청크 ${refChunksLoaded}/4)`
                  : `Searching loaded curriculum (${refChunksLoaded}/4 broad JMdict reference chunks loaded).`}
            </span>
            {deinflections.length > 0 && (
              <div className="flex flex-wrap items-center gap-2" data-testid="deinflection-candidates">
                <span className="font-medium text-[#27496D] dark:text-[#6B9FD4]">
                  {t.dictionary.deinflectedFrom}:
                </span>
                {deinflections.slice(0, 4).map((d, idx) => (
                  <button
                    key={`${d.lemma}-${idx}`}
                    type="button"
                    onClick={() => setQuery(d.lemma)}
                    className="font-jp font-semibold text-[#1C1B19] underline decoration-dotted hover:text-[#C83E2B] dark:text-[#F2F0EC]"
                  >
                    {d.lemma} ({d.reasons[0] || 'stem'})
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick sample queries when empty */}
          {!query.trim() && (
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <p className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '추천 검색 예시' : 'Try searching across scripts & inflections'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['食べました', '約束', '勉強', '手紙', 'water', '학교', 'taberu', '大切'].map((sample, i) => (
                  <button
                    key={`${sample}-${i}`}
                    type="button"
                    onClick={() => setQuery(sample)}
                    className="rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:text-[#F2F0EC]"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {query.trim() && (
            <div className="space-y-2.5" data-testid="dictionary-results-list">
              {searchResults.length === 0 ? (
                <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <p className="text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? '일치하는 어휘를 찾지 못했습니다. 전체 60,000어 참조 사전을 불러오면 더 광범위하게 검색됩니다.'
                      : 'No matches found in loaded packs. Load the full 60,000-entry reference dictionary for broader coverage.'}
                  </p>
                </div>
              ) : (
                searchResults.map(({ entry, curated }) => {
                  const headword = entry.k[0] || entry.r[0];
                  const reading = entry.r[0] || '';
                  return (
                    <div
                      key={entry.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5E1D9] bg-white p-4 transition-colors hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              if (!curated) contentService.ensureReferencePromoted(entry);
                              setInspectedWordId(entry.id);
                            }}
                            className="font-jp text-xl font-semibold text-[#1C1B19] hover:text-[#C83E2B] hover:underline dark:text-[#F2F0EC]"
                          >
                            {headword}
                          </button>
                          {reading && reading !== headword && (
                            <span className="font-jp text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                              {reading}
                            </span>
                          )}
                          <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            {curated
                              ? `${t.dictionary.curatedBadge} · ${curated.level}`
                              : t.dictionary.referenceBadge}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#1C1B19] dark:text-[#F2F0EC]">
                          {entry.e.slice(0, 4).join('; ')}
                        </p>
                        {entry.ko && entry.ko.length > 0 && (
                          <p className="mt-0.5 text-sm text-[#27496D] dark:text-[#6B9FD4]">
                            {entry.ko.slice(0, 4).join(', ')}
                          </p>
                        )}
                        {(() => {
                          const para = conjugateLexeme(headword, reading, entry.p);
                          if (!para) return null;
                          return (
                            <p className="mt-1 font-jp text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                              {isKo ? para.labelKo : para.labelEn}:{' '}
                              {para.forms.slice(1, 5).map((f) => f.form).join(' · ')}
                            </p>
                          );
                        })()}
                      </div>

                      <div className="flex items-center gap-2">
                        <AudioButton text={headword} reading={reading} compact />
                        <button
                          type="button"
                          onClick={() => {
                            if (!curated) contentService.ensureReferencePromoted(entry);
                            setInspectedWordId(entry.id);
                          }}
                          className="rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
                        >
                          {isKo ? '상세 보기' : 'Inspect'}
                        </button>
                        {!curated && (
                          <button
                            type="button"
                            onClick={async () => {
                              contentService.ensureReferencePromoted(entry);
                              await activateEntityForStudy('lexeme', entry.id);
                              await addItemToDeck(personalDecks[0]?.id || 'deck-inbox', entry.id);
                            }}
                            className="rounded-lg bg-[#27496D] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
                          >
                            {t.common.addToStudy}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== 2. NUANCE, HANJA & LEXICAL MECHANICS (180 GROUPS) ==================== */}
      {subTab === 'compare' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={compareQuery}
                onChange={(e) => setCompareQuery(e.target.value)}
                data-testid="compare-search-input"
                placeholder={isKo ? '유의어, 자·타동사, 동음이의어, 가짜 동계어 검색...' : 'Search synonyms, transitivity pairs, homophones, false friends...'}
                className="w-full rounded-lg border border-[#E5E1D9] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1B19] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              />
            </div>
            <p className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {filteredComparisons.length} / {relations.length} {isKo ? '비교 그룹' : 'comparison groups'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCompareCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                compareCategory === 'all'
                  ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {t.common.all} ({relations.length})
            </button>
            {comparisonCategories.map((cat) => {
              const catCount = relations.filter((r) => r.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCompareCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                    compareCategory === cat
                      ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                      : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                  }`}
                >
                  {cat.replace(/-/g, ' ')} ({catCount})
                </button>
              );
            })}
          </div>

          <div className="space-y-5">
            {filteredComparisons.slice(0, compareVisibleCount).map((group) => (
              <article
                key={group.id}
                className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    <GitCompare className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                    {isKo ? group.titleKo : group.titleEn}
                  </h3>
                  <span className="text-xs uppercase tracking-wider text-[#5C5952] dark:text-[#A4A9B4]">
                    {group.category.replace(/-/g, ' ')}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? group.summaryKo : group.summaryEn}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, idx) => (
                    <div
                      key={`${group.id}-${idx}`}
                      className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          {item.lexemeId ? (
                            <button
                              type="button"
                              onClick={() => setInspectedWordId(item.lexemeId!)}
                              className="font-jp text-lg font-semibold text-[#1C1B19] hover:text-[#C83E2B] hover:underline dark:text-[#F2F0EC]"
                            >
                              {item.form}
                            </button>
                          ) : (
                            <span className="font-jp text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                              {item.form}
                            </span>
                          )}
                          <span className="ml-2 font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            {item.reading}
                          </span>
                        </div>
                        <AudioButton text={item.form} reading={item.reading} compact />
                      </div>
                      {preferences.hanjaBridgeEnabled && item.koreanCognate && (
                        <p className="mt-1 text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
                          KR: {item.koreanCognate}
                        </p>
                      )}
                      <p className="mt-2 text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                        {isKo ? item.roleKo : item.roleEn}
                      </p>
                      <div className="mt-2.5 border-t border-[#E5E1D9] pt-2 text-xs dark:border-[#2C313E]">
                        <p className="font-jp text-[#1C1B19] dark:text-[#F2F0EC]">{item.exampleJa}</p>
                        <p className="mt-0.5 text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? item.exampleKo : item.exampleEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {filteredComparisons.length > compareVisibleCount && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setCompareVisibleCount((c) => c + 24)}
                className="rounded-lg border border-[#E5E1D9] bg-white px-5 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              >
                {isKo
                  ? `더 보기 (${filteredComparisons.length - compareVisibleCount}개 남음)`
                  : `Show More (${filteredComparisons.length - compareVisibleCount} remaining)`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== 3. PERSONAL LIBRARY & OFFLINE PHRASEBOOK ==================== */}
      {subTab === 'library' && (
        <div className="space-y-8">
          {/* Create Deck Form */}
          <form
            onSubmit={handleCreateDeck}
            className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
          >
            <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.dictionary.createDeck}
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-12">
              <input
                type="text"
                value={newDeckName}
                onChange={(e) => setNewDeckName(e.target.value)}
                placeholder={t.dictionary.deckNamePlaceholder}
                className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] sm:col-span-5"
              />
              <input
                type="text"
                value={newDeckDesc}
                onChange={(e) => setNewDeckDesc(e.target.value)}
                placeholder={isKo ? '간단한 설명 (선택)' : 'Optional description'}
                className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] sm:col-span-5"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318] sm:col-span-2"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t.common.save}
              </button>
            </div>
          </form>

          {/* Deck Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {personalDecks.map((deck) => (
              <div
                key={deck.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="flex items-center gap-2 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      <BookMarked className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                      {deck.name}
                    </h4>
                    {deck.id !== 'deck-inbox' && (
                      <button
                        type="button"
                        onClick={() => removePersonalDeck(deck.id)}
                        aria-label={t.common.delete}
                        className="text-[#5C5952] hover:text-[#C83E2B] dark:text-[#A4A9B4]"
                        title={
                          isKo
                            ? '단어장만 삭제 (공유 FSRS 학습 이력은 보존됨)'
                            : 'Delete deck only (preserves shared FSRS history)'
                        }
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {deck.itemIds.length} {t.common.entries}
                  </p>
                  {deck.itemIds.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {deck.itemIds.slice(0, 6).map((id) => {
                        const lex = getLexemeById(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setInspectedWordId(id)}
                            className="font-jp text-xs text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                          >
                            {lex?.primaryForm || id}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  disabled={deck.itemIds.length === 0}
                  onClick={() =>
                    launchStudy({
                      mode: 'free-practice',
                      titleEn: deck.name,
                      titleKo: deck.name,
                      entityType: 'lexeme',
                      entryIds: deck.itemIds.slice(0, 20),
                    })
                  }
                  className="mt-4 w-full rounded-lg border border-[#E5E1D9] py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] disabled:opacity-45 dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
                >
                  {t.common.start}
                </button>
              </div>
            ))}
          </div>

          {customVocab.length > 0 && (
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? `사용자 직접 추가 어휘: ${customVocab.length}개 (로컬 IndexedDB 저장)`
                : `Custom learner-authored entries: ${customVocab.length} (stored locally in IndexedDB).`}
            </p>
          )}

          {/* V3 Smart Dynamic Collections */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <Sparkles className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                {isKo ? '스마트 동적 컬렉션 (FSRS 중복 없음)' : 'Smart Dynamic Collections (Shared FSRS State)'}
              </h3>
              <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '규칙에 따라 자동 업데이트되며 정규 ID를 직접 참조합니다.' : 'Auto-updated from live rules; references canonical IDs without duplicating cards.'}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allSmartCollections.map((sc) => {
                const items = smartCollectionMatches.get(sc.id) || [];
                return (
                  <div
                    key={sc.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {isKo ? sc.nameKo : sc.nameEn}
                        </h4>
                        {!sc.builtIn && (
                          <button
                            type="button"
                            onClick={() => deleteSmartCollection(sc.id)}
                            aria-label={t.common.delete}
                            className="text-[#5C5952] hover:text-[#C83E2B]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? sc.descriptionKo : sc.descriptionEn}
                      </p>
                      <p className="mt-2 font-mono-nums text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                        {items.length} {t.common.entries}
                      </p>
                      {items.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {items.slice(0, 6).map((e) => (
                            <button
                              key={e.id}
                              type="button"
                              onClick={() => setInspectedWordId(e.id)}
                              className="font-jp text-xs text-[#1C1B19] hover:text-[#C83E2B] hover:underline dark:text-[#F2F0EC]"
                            >
                              {e.primaryForm}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={items.length === 0}
                      onClick={() =>
                        launchStudy({
                          mode: 'free-practice',
                          titleEn: sc.nameEn,
                          titleKo: sc.nameKo,
                          entityType: 'lexeme',
                          entryIds: items.slice(0, 15).map((e) => e.id),
                        })
                      }
                      className="mt-4 w-full rounded-lg bg-[#27496D] py-2 text-xs font-medium text-white hover:bg-[#1E3A57] disabled:opacity-40"
                    >
                      {items.length > 0 ? (isKo ? '컬렉션 연습 시작' : 'Study Collection') : (isKo ? '조건 일치 어휘 없음' : 'No Matching Words')}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Create Custom Smart Collection Rule */}
            <form
              onSubmit={handleCreateSmartCollection}
              className="rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]"
            >
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <Filter className="h-3.5 w-3.5 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                {isKo ? '사용자 정의 스마트 컬렉션 만들기' : 'Create Custom Smart Collection'}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newSmartName}
                  onChange={(e) => setNewSmartName(e.target.value)}
                  placeholder={isKo ? '컬렉션 이름 (예: B1 동사 모음)' : 'Collection name (e.g. B1 Verbs)'}
                  className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-1.5 text-xs dark:border-[#2C313E] dark:bg-[#1A1D24]"
                />
                <select
                  value={newSmartLevel}
                  onChange={(e) => setNewSmartLevel(e.target.value as CEFRLevel | 'all')}
                  className="rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs dark:border-[#2C313E] dark:bg-[#1A1D24]"
                >
                  <option value="all">{isKo ? '전 레벨' : 'All Levels'}</option>
                  {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
                <select
                  value={newSmartPos}
                  onChange={(e) => setNewSmartPos(e.target.value)}
                  className="rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs dark:border-[#2C313E] dark:bg-[#1A1D24]"
                >
                  <option value="">{isKo ? '모든 품사' : 'Any POS'}</option>
                  <option value="v">{isKo ? '동사 (Verb)' : 'Verbs'}</option>
                  <option value="adj">{isKo ? '형용사 (Adj)' : 'Adjectives'}</option>
                  <option value="n">{isKo ? '명사 (Noun)' : 'Nouns'}</option>
                  <option value="adv">{isKo ? '부사 (Adv)' : 'Adverbs'}</option>
                </select>
                <label className="inline-flex items-center gap-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  <input
                    type="checkbox"
                    checked={newSmartCollocOnly}
                    onChange={(e) => setNewSmartCollocOnly(e.target.checked)}
                  />
                  {isKo ? '연어 보유만' : 'Has collocations'}
                </label>
                <button
                  type="submit"
                  className="rounded-lg bg-[#C83E2B] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#AE3120]"
                >
                  {isKo ? '스마트 컬렉션 추가' : 'Save Rule'}
                </button>
              </div>
            </form>
          </section>

          {/* Offline Practical Phrasebook */}
          <section className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.dictionary.phrasebookTitle}
            </h3>
            <div className="grid gap-4 lg:grid-cols-3">
              {PRACTICAL_PHRASEBOOK.map((cat) => (
                <div
                  key={cat.categoryEn}
                  className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                >
                  <h4 className="text-sm font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                    {isKo ? cat.categoryKo : cat.categoryEn}
                  </h4>
                  <div className="mt-3 space-y-3">
                    {cat.items.map((p, idx) => (
                      <div
                        key={idx}
                        className="border-b border-[#E5E1D9] pb-2.5 last:border-none last:pb-0 dark:border-[#2C313E]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-jp text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                            {p.ja}
                          </p>
                          <AudioButton text={p.ja} reading={p.reading} compact />
                        </div>
                        <p className="font-jp text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">{p.reading}</p>
                        <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? p.ko : p.en}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== 3B. V3 PERSONAL LEXICAL NOTEBOOK ==================== */}
      {subTab === 'notebook' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div>
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <NotebookPen className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                {isKo ? '개인 어휘 노트북' : 'Personal Lexical Notebook'} ({filteredNotebookEntries.length})
              </h3>
              <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '단어 상세 모달에서 저장한 용법 메모, 암기법, 실수 기록, 채굴 원문 문맥이 한곳에 정리됩니다.'
                  : 'All personal usage notes, mnemonics, mistake logs, and mined reading contexts organized in one searchable notebook.'}
              </p>
            </div>
            <input
              type="search"
              value={noteSearch}
              onChange={(e) => setNoteSearch(e.target.value)}
              placeholder={isKo ? '노트·암기법·어휘 검색...' : 'Search notes, mnemonics, words...'}
              className="w-60 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-1.5 text-xs dark:border-[#2C313E] dark:bg-[#222630]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', isKo ? '전체' : 'All'],
                ['usage', isKo ? '용법·뉘앙스' : 'Usage'],
                ['mnemonic', isKo ? '암기법' : 'Mnemonics'],
                ['mistake', isKo ? '실수·혼동' : 'Mistakes'],
                ['comparison', isKo ? '비교' : 'Comparisons'],
                ['collocation', isKo ? '연어' : 'Collocations'],
                ['excerpt', isKo ? '독해 발췌' : 'Excerpts'],
              ] as [PersonalNoteCategory | 'all', string][]
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNoteFilterCat(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  noteFilterCat === cat
                    ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                    : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredNotebookEntries.length === 0 ? (
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-xs text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]">
              {isKo
                ? '저장된 노트가 없습니다. 사전·아카데미·독해에서 단어를 열어 메모나 암기법을 기록해 보세요.'
                : 'No notebook entries yet. Open any word modal to save usage notes, mnemonics, or mined excerpts.'}
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredNotebookEntries.map((note) => {
                const lex = getLexemeById(note.entityId);
                return (
                  <div
                    key={note.entityId}
                    className="rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setInspectedWordId(note.entityId)}
                        className="font-jp text-lg font-semibold text-[#1C1B19] hover:text-[#C83E2B] dark:text-[#F2F0EC]"
                      >
                        {lex?.primaryForm || note.entityId}{' '}
                        {lex && (
                          <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                            {lex.primaryReading}
                          </span>
                        )}
                      </button>
                      <span className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {note.category || 'usage'}
                      </span>
                    </div>
                    {note.note && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#1C1B19] dark:text-[#F2F0EC]">
                        {note.note}
                      </p>
                    )}
                    {note.personalMnemonic && (
                      <p className="mt-1 text-xs text-[#27496D] dark:text-[#6B9FD4]">
                        {isKo ? '암기법: ' : 'Mnemonic: '}
                        {note.personalMnemonic}
                      </p>
                    )}
                    {note.encounterContexts.length > 0 && (
                      <p lang="ja" className="mt-2 rounded bg-[#F9F8F6] px-2.5 py-1.5 font-jp text-xs text-[#5C5952] dark:bg-[#222630] dark:text-[#A4A9B4]">
                        {note.encounterContexts[note.encounterContexts.length - 1].text}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== 4. SAFE CSV / TSV / JSON IMPORT & EXPORT ==================== */}
      {subTab === 'import' && (
        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-xl border border-[#E5E1D9] bg-white p-4 sm:p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-8">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              <Upload className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              {t.dictionary.importTitle}
            </h3>
            <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? 'CSV/TSV 형식: 일본어,읽기,영어뜻,한국어뜻,메모,태그 (기존 Kotoba 정규 ID와 자동 매칭되어 중복 생성을 방지합니다).'
                : 'Format: Japanese,Reading,English,Korean,Notes,Tags (automatically matches canonical Kotoba entries to avoid duplicates).'}
            </p>

            <textarea
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={'新幹線,しんかんせん,bullet train,신칸센,Kyoto trip,travel\n予約,よやく,reservation,예약,Hotel,travel'}
              className="mt-4 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 font-mono text-xs text-[#1C1B19] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            />

            {/* Interactive CSV/TSV Column Mapping */}
            {delimitedSample.rows.length > 0 && (
              <div className="mt-3 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 text-xs dark:border-[#2C313E] dark:bg-[#222630]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '열(Column) 매핑 설정' : 'CSV / TSV Column Mapping'}
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-[#5C5952] dark:text-[#A4A9B4]">
                    <input
                      type="checkbox"
                      checked={colMapping.skipHeader}
                      onChange={(e) => setColMapping((m) => ({ ...m, skipHeader: e.target.checked }))}
                    />
                    {isKo ? '첫 줄 헤더 건너뛰기' : 'Skip header row'}
                  </label>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-6">
                  {(
                    [
                      ['formCol', isKo ? '일본어' : 'JP Form'],
                      ['readingCol', isKo ? '읽기' : 'Reading'],
                      ['enCol', 'EN'],
                      ['koCol', 'KO'],
                      ['notesCol', isKo ? '메모' : 'Notes'],
                      ['tagsCol', isKo ? '태그' : 'Tags'],
                    ] as const
                  ).map(([field, label]) => (
                    <label key={field} className="flex flex-col gap-1 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      <span>{label}</span>
                      <select
                        value={colMapping[field]}
                        onChange={(e) => setColMapping((m) => ({ ...m, [field]: Number(e.target.value) }))}
                        className="rounded border border-[#E5E1D9] bg-white px-1.5 py-1 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                      >
                        <option value={-1}>—</option>
                        {[0, 1, 2, 3, 4, 5].map((idx) => (
                          <option key={idx} value={idx}>
                            Col {idx + 1}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <select
                value={importTargetDeckId}
                onChange={(e) => setImportTargetDeckId(e.target.value)}
                className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              >
                {personalDecks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <input
                  type="checkbox"
                  checked={importEnrollFsrs}
                  onChange={(e) => setImportEnrollFsrs(e.target.checked)}
                />
                {isKo ? '가져온 어휘를 FSRS 복습에 바로 등록' : 'Also enroll imported words into FSRS study'}
              </label>

              <button
                type="button"
                onClick={handlePreviewImport}
                disabled={importBusy}
                className="rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
              >
                {isKo ? '가져오기 미리보기' : 'Preview & Match'}
              </button>

              {importPreview.length > 0 && (
                <button
                  type="button"
                  onClick={handleCommitImport}
                  disabled={importBusy || !importPreview.some(row=>!row.error&&!row.isDuplicate)}
                  className="rounded-lg bg-[#2E7D5B] px-4 py-2 text-xs font-medium text-white hover:bg-[#246348]"
                >
                  {isKo
                    ? `${importPreview.filter((r) => !r.error && !r.isDuplicate).length}건 가져오기 확정`
                    : `Import ${importPreview.filter((r) => !r.error && !r.isDuplicate).length} New Valid Rows`}
                </button>
              )}
            </div>

            {importNotice && (
              <p role="status" className={`mt-3 rounded-lg px-3 py-2 text-xs font-medium ${importFailed?"bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-200":"bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4EA87E]"}`}>
                {importNotice}
              </p>
            )}

            {importPreview.length > 0 && (
              <div className="mt-4 overflow-x-auto rounded-lg border border-[#E5E1D9] dark:border-[#2C313E]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F8F6] text-[#5C5952] dark:bg-[#222630] dark:text-[#A4A9B4]">
                    <tr>
                      <th className="px-3 py-2">JP</th>
                      <th className="px-3 py-2">Reading</th>
                      <th className="px-3 py-2">EN / KO</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E1D9] dark:divide-[#2C313E]">
                    {importPreview.slice(0, 20).map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-2 font-jp font-medium">{row.form}</td>
                        <td className="px-3 py-2 font-jp">{row.reading}</td>
                        <td className="px-3 py-2">
                          {row.en} {row.ko && `· ${row.ko}`}
                        </td>
                        <td className="px-3 py-2">
                          {row.error ? (
                            <span className="text-[#C83E2B]">{row.error}</span>
                          ) : row.isDuplicate ? (
                            <span className="text-[#B45309] dark:text-[#FBBF24]">
                              {isKo ? '중복(건너뜀)' : 'Duplicate (skipped)'}
                            </span>
                          ) : row.matchedCanonicalId ? (
                            <span className="text-[#2E7D5B] dark:text-[#4EA87E]">Canonical Match</span>
                          ) : (
                            <span className="text-[#27496D] dark:text-[#6B9FD4]">New Custom</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Export Box */}
          <div className="min-w-0 rounded-xl border border-[#E5E1D9] bg-white p-4 sm:p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-4">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              <Download className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              {t.dictionary.exportTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '내 단어장에 담긴 모든 어휘와 개인 메모를 표준 UTF-8 CSV 파일로 내보냅니다. 전체 FSRS 이력 백업은 설정 탭의 JSON 백업을 이용하세요.'
                : 'Export all personal deck entries and notes to standard UTF-8 CSV. For complete FSRS schedule & review history backups, use JSON Backup in Settings.'}
            </p>
            <button
              type="button"
              onClick={handleExportCsv}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E1D9] px-4 py-2.5 text-sm font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {isKo ? 'CSV로 내보내기' : 'Download CSV'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
