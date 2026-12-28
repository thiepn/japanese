import {PackLoadNotice,useRetryablePack} from '../components/PackLoadNotice';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Film,
  Maximize2,
  Minimize2,
  Pickaxe,
  Play,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type { CEFRLevel, ReadingPassage } from '../types/content';
import type { FuriganaMode, SavedPersonalText, SubtitleCue } from '../types/learner';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import {
  calculateVocabularyCoverage,
  parseSubtitleFile,
  tokenizeJapaneseText,
  type TokenizedSpan,
} from '../engine/deinflect';
import {
  buildReadingPreparationSet,
  computeReadingDifficulty,
} from '../engine/lexicalIntelligence';
import { getKnowledgeState } from '../engine/fsrsEngine';
import { findIPlusOneSentences } from '../engine/vocabRetention';
import { AudioButton } from '../components/AudioButton';
import { StorySeriesPanel } from '../components/v4/StorySeriesPanel';
import immersionBannerImg from '../assets/images/immersion_kyoto_street_1795269971537.jpg';

const IMMERSION_BANNER = immersionBannerImg;
const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

type ImmersionSubTab = 'series' | 'graded' | 'personal' | 'iplusone';
type TranslationDisplay = 'en' | 'ko' | 'both' | 'hidden';

const SAMPLE_PERSONAL_TEXT =
  '今日は京都の静かな図書館で日本語の小説を読みました。新しい言葉に出会ったら、文脈と一緒にメモして復習するのが大切です。';

export const ImmersionView: React.FC = () => {
  const {
    t,
    preferences,
    memoryTargets,
    personalDecks,
    savedTexts,
    getLexemeById,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    upsertSavedText,
    removeSavedText,
    ensureLevelLoaded,
    updatePreferences,
    launchStudy,
    activateEntityForStudy,
    mineVocabularyFromReader,
    recordFamiliarityCheck,
    incrementReadingEncounters,
    saveDocumentTokenOverride,
    v4ImmersionSeries,
    ensureV4ImmersionSeries,
    markSeriesEpisodeDone,
    zenMode,
    toggleZenMode,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const tabs=useRef<HTMLDivElement>(null)
  const [subTab, setSubTab] = useState<ImmersionSubTab>(()=>new URLSearchParams(location.search).get('tab')==='personal'?'personal':'series');
  const [passages, setPassages] = useState<ReadingPassage[]>([]);
  const [passagesReady,setPassagesReady]=useState(false);
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(preferences.selectedLevel);
  const [selectedKind, setSelectedKind] = useState<'all' | 'dialogue' | 'graded-reading' | 'practical-text'>('all');
  const [activePassageId, setActivePassageId] = useState<string | null>(null);
  const [furiganaMode, setFuriganaMode] = useState<FuriganaMode>(preferences.furiganaMode);
  useEffect(() => {
    setFuriganaMode(preferences.furiganaMode);
  }, [preferences.furiganaMode]);
  const [translationMode, setTranslationMode] = useState<TranslationDisplay>(
    preferences.learningLanguage === 'ja' ? 'hidden' : preferences.learningLanguage
  );
  const [revealedFuriganaIdx, setRevealedFuriganaIdx] = useState<Set<string>>(new Set());
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  React.useLayoutEffect(()=>{
    const row=tabs.current
    if(!row)return
    function reveal(){
      const item=row?.querySelector<HTMLElement>('[aria-pressed=true]')
      if(!row||!item)return
      const r=row.getBoundingClientRect(), i=item.getBoundingClientRect()
      if(i.left<r.left||i.right>r.right)row.scrollLeft+=i.left-r.left-(r.width-i.width)/2
    }
    const observer=new ResizeObserver(reveal)
    observer.observe(row)
    reveal()
    return ()=>observer.disconnect()
  },[subTab])
  // V3 Personal Immersion & Subtitle Studio state
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [personalTitle, setPersonalTitle] = useState(isKo ? '교토 도서관 메모' : 'Kyoto Library Note');
  const [personalCollection, setPersonalCollection] = useState('General');
  const [personalText, setPersonalText] = useState(SAMPLE_PERSONAL_TEXT);
  const [docKind, setDocKind] = useState<'text' | 'subtitle-srt' | 'subtitle-vtt'>('text');
  const [subtitleCues, setSubtitleCues] = useState<SubtitleCue[]>([]);
  const [cueSearch, setCueSearch] = useState('');
  const [activeCueIdx, setActiveCueIdx] = useState<number | null>(null);
  const [localMediaUrl, setLocalMediaUrl] = useState<string | null>(null);
  const [localMediaIsVideo, setLocalMediaIsVideo] = useState(false);
  const mediaRef = useRef<HTMLMediaElement | null>(null);

  const [analyzedSpans, setAnalyzedSpans] = useState<TokenizedSpan[]>([]);
  const [selectedSpan, setSelectedSpan] = useState<TokenizedSpan | null>(null);
  useEffect(()=>{
    const id=new URLSearchParams(location.search).get('document')
    const st=id?savedTexts.find(d=>d.id===id):null
    if(!st)return
    setSubTab('personal');setActiveDocId(st.id);setPersonalTitle(st.title);setPersonalCollection(st.collection||'General');setPersonalText(st.text);setDocKind(st.kind||'text');setSubtitleCues(st.subtitleCues||[]);setAnalyzedSpans([])
  },[])
  const [mineDeckId, setMineDeckId] = useState(personalDecks[0]?.id || 'deck-inbox');
  const [mineEnrollFsrs, setMineEnrollFsrs] = useState(false);
  const [chosenSense,chooseSense]=useState<number|undefined>();
  const [savingMine,setSavingMine]=useState(false);
  const [prepDepth, setPrepDepth] = useState<'light' | 'standard' | 'thorough'>('standard');
  const [minedNotice, setMinedNotice] = useState<string | null>(null);
  const [tokenizerReady, setTokenizerReady] = useState(false);
  const [iPlusLevel, setIPlusLevel] = useState<CEFRLevel | 'all'>(preferences.selectedLevel);
  const [iPlusStrictOnly, setIPlusStrictOnly] = useState(false);
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      if (localMediaUrl) URL.revokeObjectURL(localMediaUrl);
    };
  }, [localMediaUrl]);

  const loadPassages=React.useCallback(async()=>{
    const list=await contentService.loadImmersion();
    setPassages(list);
    const first=list.find(p=>p.level===selectedLevel)||list[0];
    if(first)setActivePassageId(first.id);
    setPassagesReady(true);
  },[selectedLevel]);
  const passageLoad=useRetryablePack(subTab==='series'||subTab==='graded',passagesReady,loadPassages);
  const seriesLoad=useRetryablePack(subTab==='series',!!v4ImmersionSeries,ensureV4ImmersionSeries);
  const loadTokenizer=React.useCallback(async()=>{await Promise.all(LEVELS.map(l=>ensureLevelLoaded(l)));setTokenizerReady(true)},[ensureLevelLoaded]);
  const tokenizerLoad=useRetryablePack(subTab==='personal'||subTab==='iplusone',tokenizerReady,loadTokenizer);
  const iPlusMatches = useMemo(() => {
    if (subTab !== 'iplusone'||!tokenizerReady) return [];
    const loaded = contentService.getAllLoadedVocab();
    const scoped = iPlusLevel === 'all' ? loaded : loaded.filter((v) => v.level === iPlusLevel);
    const results = findIPlusOneSentences({
      vocabList: scoped,
      targets: memoryTargets,
      maxResults: 24,
    });
    return iPlusStrictOnly ? results.filter((r) => r.isStrictIPlusOne) : results;
  }, [subTab, iPlusLevel, iPlusStrictOnly, memoryTargets, tokenizerReady]);

  const { establishedIds, learningIds } = useMemo(() => {
    const est = new Set<string>();
    const lrn = new Set<string>();
    for (const mt of memoryTargets) {
      if (mt.entityType !== 'lexeme') continue;
      const st = getKnowledgeState(mt);
      if (st === 'established' || st === 'maintenance') est.add(mt.entityId);
      else if (mt.card.reps > 0) lrn.add(mt.entityId);
    }
    return { establishedIds: est, learningIds: lrn };
  }, [memoryTargets]);

  const levelPassages = useMemo(
    () =>
      passages.filter(
        (p) => p.level === selectedLevel && (selectedKind === 'all' || p.kind === selectedKind)
      ),
    [passages, selectedLevel, selectedKind]
  );

  const activePassage = useMemo(
    () => levelPassages.find((p) => p.id === activePassageId) || levelPassages[0] || null,
    [levelPassages, activePassageId]
  );

  useEffect(() => {
    setQuizAnswer(null);
    setRevealedFuriganaIdx(new Set());
  }, [activePassage?.id]);

  const knownKanjiLiterals = useMemo(() => {
    const s = new Set<string>();
    for (const mt of memoryTargets) {
      if (mt.entityType !== 'kanji') continue;
      const st = getKnowledgeState(mt);
      if (st === 'established' || st === 'maintenance' || st === 'reviewing') {
        const lit = mt.entityId.startsWith('kanji:U+')
          ? String.fromCodePoint(parseInt(mt.entityId.slice(8), 16))
          : mt.entityId;
        s.add(lit);
      }
    }
    return s;
  }, [memoryTargets]);

  const activeDoc = useMemo(
    () => (activeDocId ? savedTexts.find((d) => d.id === activeDocId) || null : null),
    [activeDocId, savedTexts]
  );

  const analysisRun=useRef(0)
  const [fileError,fileFailed]=useState(false)
  const handleAnalyzePersonalText = async (overrideText?: string) => {
    if(!tokenizerReady)return;
    const run=++analysisRun.current
    await Promise.all(LEVELS.map((l) => ensureLevelLoaded(l)));
    if(run!==analysisRun.current)return
    const targetText = overrideText ?? personalText.slice(0,60000);
    const lookup = contentService.buildTokenizerLookup();
    const spans = tokenizeJapaneseText(targetText, lookup, 8, activeDoc?.tokenOverrides);
    setAnalyzedSpans(spans);
    setSelectedSpan(null);
    setMinedNotice(null);

    // Track passive reading encounters cleanly (never mutates FSRS schedules)
    const uniqueLexIds = Array.from(
      new Set(spans.filter((s) => s.kind === 'lexical' && s.matchedLexemeId && (s.userOverridden||(s.ambiguousCandidateIds?.length??0)<2)).map((s) => s.matchedLexemeId!))
    ).slice(0, 60);
    if (uniqueLexIds.length > 0) {
      incrementReadingEncounters(uniqueLexIds).catch(() => {});
    }
  };

  // Auto-analyze once when switching to personal tab after tokenizer loads
  useEffect(() => {
    if (subTab === 'personal' && tokenizerReady && analyzedSpans.length === 0 && personalText.trim()) {
      const lookup = contentService.buildTokenizerLookup();
      setAnalyzedSpans(tokenizeJapaneseText(personalText.slice(0,60000), lookup, 8, activeDoc?.tokenOverrides));
    }
  }, [subTab, tokenizerReady, analyzedSpans.length, personalText, activeDoc?.tokenOverrides]);

  const coverageStats = useMemo(() => {
    if (analyzedSpans.length === 0) return null;
    return calculateVocabularyCoverage(analyzedSpans, establishedIds, learningIds);
  }, [analyzedSpans, establishedIds, learningIds]);

  const difficultyReport = useMemo(() => {
    if (!coverageStats || analyzedSpans.length === 0) return null;
    return computeReadingDifficulty({
      rawText: personalText,
      spans: analyzedSpans,
      coverage: coverageStats,
      vocabById: contentService.vocabById,
      establishedLexemeIds: establishedIds,
      knownKanjiLiterals,
    });
  }, [coverageStats, analyzedSpans, personalText, establishedIds, knownKanjiLiterals]);

  const handleMineToken = async (span: TokenizedSpan) => {
    if (!span.matchedLexemeId||savingMine) return;
    if((span.ambiguousCandidateIds?.length??0)>1&&!span.userOverridden)return;
    const entry=getLexemeById(span.matchedLexemeId);
    const sense=entry?.senses.length===1?entry.senses[0].index:chosenSense;
    if(mineEnrollFsrs&&sense===undefined)return;
    setSavingMine(true);
    try{
    const start = Math.max(0, personalText.lastIndexOf('。', Math.max(0, span.start - 1)) + 1);
    const nextPeriod = personalText.indexOf('。', span.end);
    const end = nextPeriod === -1 ? personalText.length : nextPeriod + 1;
    const snippet = personalText.slice(start, end).trim() || personalText.slice(0, 120);

    await mineVocabularyFromReader({
      lexemeId: span.matchedLexemeId,
      deckId: mineDeckId || personalDecks[0]?.id,
      contextSentence: snippet,
      sourceTitle: personalTitle || 'Personal Reader',
      enrollInStudy: mineEnrollFsrs,
      senseIndex:sense,
    });
    setMinedNotice(
      `${span.matchedForm || span.surface} — ${
        mineEnrollFsrs
          ? t.immersion.minedSuccess
          : isKo
            ? '단어장과 문맥 기록에 저장되었습니다 (FSRS 미등록).'
            : 'Saved to deck & encounter contexts (not yet enrolled in FSRS).'
      }`
    );
    }catch(e){setMinedNotice(String(e))}finally{setSavingMine(false)}
  };

  const handleOverrideCandidate = async (span: TokenizedSpan, newLexemeId: string) => {
    const lex = getLexemeById(newLexemeId);
    if (!lex) return;
    const updatedSpan: TokenizedSpan = {
      ...span,
      matchedLexemeId: lex.id,
      matchedForm: lex.primaryForm,
      matchedReading: lex.primaryReading,
      userOverridden: true,
    };
    setAnalyzedSpans((prev) => prev.map((s) => (s.start === span.start && s.end === span.end ? updatedSpan : s)));
    chooseSense(undefined);setMineEnrollFsrs(false);setSelectedSpan(updatedSpan);
    if (activeDocId) {
      await saveDocumentTokenOverride(activeDocId, {
        start: span.start,
        end: span.end,
        surface: span.surface,
        lexemeId: lex.id,
        form: lex.primaryForm,
        reading: lex.primaryReading,
      });
    }
    setMinedNotice(
      isKo
        ? `분석 수정됨: 「${span.surface}」 → ${lex.primaryForm} (${lex.primaryReading})`
        : `Analysis corrected: "${span.surface}" → ${lex.primaryForm} (${lex.primaryReading})`
    );
  };

  const handleSaveText = async () => {
    if (!personalText.trim()) return;
    const now = new Date().toISOString();
    const id = activeDocId || `txt-${Date.now()}`;
    const rec: SavedPersonalText = {
      id,
      title: personalTitle.trim() || `Text ${new Date().toLocaleDateString()}`,
      text: personalText,
      kind: docKind,
      collection: personalCollection.trim() || 'General',
      subtitleCues: subtitleCues.length > 0 ? subtitleCues : undefined,
      tokenOverrides: activeDoc?.tokenOverrides,
      readingProgressPct: activeDoc?.readingProgressPct ?? 0,
      scrollPosition: activeDoc?.scrollPosition ?? 0,
      minedIds: activeDoc?.minedIds ?? [],
      createdAt: activeDoc?.createdAt || now,
      updatedAt: now,
    };
    await upsertSavedText(rec);
    setActiveDocId(id);
    setMinedNotice(isKo ? '로컬 문서 라이브러리에 저장했습니다.' : 'Saved to local document library.');
  };

  const handleImportTextOrSubtitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value=''
    const run=++analysisRun.current
    fileFailed(false)
    if(file.size>8*1024*1024){fileFailed(true);return}
    const lower = file.name.toLowerCase();
    const reader = new FileReader();
    reader.onerror=()=>{if(run===analysisRun.current)fileFailed(true)}
    reader.onload = () => {
      if(run!==analysisRun.current||typeof reader.result!=='string')return
      const subtitle=lower.endsWith('.srt')||lower.endsWith('.vtt')
      const parsedFile=subtitle?parseSubtitleFile(reader.result):null
      if(!reader.result.trim()||reader.result.includes('\0')||(parsedFile&&!parsedFile.cues.length)){fileFailed(true);return}
      setActiveDocId(null);
      setSelectedSpan(null);setCueSearch('');
      if (lower.endsWith('.srt') || lower.endsWith('.vtt')) {
        const parsed = parsedFile!;
        setPersonalTitle(file.name.replace(/\.(srt|vtt)$/i, ''));
        setDocKind(parsed.kind);
        setSubtitleCues(parsed.cues);
        setPersonalText(parsed.plainText);
        setActiveCueIdx(parsed.cues.length > 0 ? 0 : null);
        setAnalyzedSpans([]);
        setMinedNotice(
          isKo
            ? `자막 ${parsed.cues.length}개 큐를 불러왔습니다. 큐를 클릭하거나 전체 분석을 실행하세요.`
            : `Imported ${parsed.cues.length} subtitle cues. Click any cue or analyze the transcript.`
        );
      } else {
        setPersonalTitle(file.name.replace(/\.txt$/i, ''));
        setDocKind('text');
        setSubtitleCues([]);
        setActiveCueIdx(null);
        setPersonalText(reader.result);
        setAnalyzedSpans([]);
      }
    };
    reader.readAsText(file);
  };

  const handleAttachLocalMedia = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localMediaUrl) URL.revokeObjectURL(localMediaUrl);
    const url = URL.createObjectURL(file);
    setLocalMediaUrl(url);
    setLocalMediaIsVideo(file.type.startsWith('video/'));
  };

  const filteredCues = useMemo(() => {
    const q = cueSearch.trim();
    if (!q) return subtitleCues;
    return subtitleCues.filter((c) => c.text.includes(q) || c.startLabel.includes(q));
  }, [subtitleCues, cueSearch]);

  const shouldShowRuby = (key: string, lexemeId?: string): boolean => {
    if (furiganaMode === 'always') return true;
    if (furiganaMode === 'never') return false;
    if (furiganaMode === 'on-demand') return revealedFuriganaIdx.has(key);
    // 'unfamiliar'
    if (lexemeId && establishedIds.has(lexemeId)) return false;
    return true;
  };

  return (
    <div className={zenMode ? 'mx-auto max-w-3xl space-y-6' : 'space-y-6'}>
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
        <div ref={tabs} className="skill-switcher" role="group" aria-label={isKo?"읽기":"Reading"}>
          <button
            type="button"
            aria-pressed={subTab==='series'} onClick={() => setSubTab('series')}
            data-testid="immersion-tab-series"
            className={`relative whitespace-nowrap pb-2 text-sm font-semibold transition-colors ${
              subTab === 'series'
                ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {isKo ? `연속 스토리 (${v4ImmersionSeries?.series.length ?? "…"})` : `Story Series (${v4ImmersionSeries?.series.length ?? "…"})`}
            {subTab === 'series' && (
              <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#C83E2B] dark:bg-[#E86F5B]" />
            )}
          </button>

          <button
            type="button"
            aria-pressed={subTab==='graded'} onClick={() => setSubTab('graded')}
            data-testid="immersion-tab-graded"
            className={`relative whitespace-nowrap pb-2 text-sm font-semibold transition-colors ${
              subTab === 'graded'
                ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {t.immersion.gradedTab} ({passages.length})
            {subTab === 'graded' && (
              <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#C83E2B] dark:bg-[#E86F5B]" />
            )}
          </button>

          <button
            type="button"
            aria-pressed={subTab==='personal'} onClick={() => setSubTab('personal')}
            data-testid="immersion-tab-personal"
            className={`relative whitespace-nowrap pb-2 text-sm font-semibold transition-colors ${
              subTab === 'personal'
                ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {t.immersion.personalTab}
            {subTab === 'personal' && (
              <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#C83E2B] dark:bg-[#E86F5B]" />
            )}
          </button>
          <button
            type="button"
            data-testid="immersion-iplusone-tab"
            aria-pressed={subTab==='iplusone'} onClick={() => setSubTab('iplusone')}
            className={`relative whitespace-nowrap pb-2 text-sm font-semibold transition-colors ${
              subTab === 'iplusone'
                ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {isKo ? 'i+1 예문 파인더' : 'i+1 Sentence Finder'}
            {subTab === 'iplusone' && (
              <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#C83E2B] dark:bg-[#E86F5B]" />
            )}
          </button>
        </div>

        {/* Furigana & Translation Controls */}
        {subTab === 'graded' && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="flex items-center gap-1.5 text-[#5C5952] dark:text-[#A4A9B4]">
              <span>{t.immersion.furiganaLabel}:</span>
              <select
                value={furiganaMode}
                onChange={(e) => {
                  const val = e.target.value as FuriganaMode;
                  setFuriganaMode(val);
                  updatePreferences({ furiganaMode: val });
                }}
                className="rounded-md border border-[#E5E1D9] bg-white px-2 py-1 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              >
                <option value="always">{t.immersion.furiganaAlways}</option>
                <option value="unfamiliar">{t.immersion.furiganaUnfamiliar}</option>
                <option value="on-demand">{t.immersion.furiganaDemand}</option>
                <option value="never">{t.immersion.furiganaNever}</option>
              </select>
            </label>

            <label className="flex items-center gap-1.5 text-[#5C5952] dark:text-[#A4A9B4]">
              <span>{t.immersion.showTranslations}:</span>
              <select
                value={translationMode}
                onChange={(e) => setTranslationMode(e.target.value as TranslationDisplay)}
                className="rounded-md border border-[#E5E1D9] bg-white px-2 py-1 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              >
                <option value="both">EN + KO</option>
                <option value="en">English</option>
                <option value="ko">한국어</option>
                <option value="hidden">{isKo ? '숨김' : 'Hidden'}</option>
              </select>
            </label>
          </div>
        )}

        <button
          type="button"
          data-testid="immersion-zen-toggle"
          onClick={toggleZenMode}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
            zenMode
              ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
              : 'border-[#E5E1D9] bg-white text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
          }`}
        >
          {zenMode ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              {isKo ? '젠 모드 종료' : 'Exit Zen'}
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              {isKo ? '젠 읽기' : 'Zen Reading'}
            </>
          )}
        </button>
      </div>

      {/* ==================== 0. V4 CONNECTED STORY SERIES ==================== */}
      {subTab === 'series' && (
        v4ImmersionSeries&&passagesReady ? (
          <StorySeriesPanel
            isKo={isKo}
            seriesList={v4ImmersionSeries.series}
            passages={passages}
            completedSeriesEpisodes={preferences.completedSeriesEpisodes || {}}
            onOpenEpisode={(ep) => {
              setSelectedLevel(ep.level);
              setSelectedKind('all');
              setActivePassageId(ep.id);
              setSubTab('graded');
              ensureLevelLoaded(ep.level).catch(() => {});
            }}
            onInspectWord={(lid) => {
              Promise.all(LEVELS.map((l) => ensureLevelLoaded(l))).then(() => setInspectedWordId(lid));
            }}
          />
        ) : (
          <><PackLoadNotice status={passageLoad} lang={preferences.uiLanguage} label="Reading passages|읽기 지문|Lesetexte"/><PackLoadNotice status={seriesLoad} lang={preferences.uiLanguage} label="Story series|연속 스토리|Lesereihen"/></>
        )
      )}

      {/* ==================== 1. GRADED READING PASSAGES ==================== */}
      {subTab === 'graded' && (
        <div className="space-y-5">
          {/* Editorial Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E5E1D9] bg-[#1C1B19] text-white dark:border-[#2C313E]">
            <img
              src={IMMERSION_BANNER}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 p-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E5DFD3]">
                  A1–C1 · {passages.length}{' '}
                  {isKo ? '단계별 문맥 읽기·대화·실용 지문' : 'Coherent Immersion Passages (Dialogues, Stories & Practical Texts)'}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold">
                  {t.immersion.gradedTab}
                </h2>
                <p className="mt-1 max-w-xl text-xs text-[#E5E1D9]">
                  {isKo
                    ? '지문 속 단어를 클릭하면 즉시 사전 상세 정보를 확인하고 학습에 추가할 수 있습니다.'
                    : 'Tap any vocabulary item inside a passage to inspect its readings, Hanja Bridge, and add it to study.'}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setSelectedLevel(lvl);
                        const first = passages.find((p) => p.level === lvl);
                        if (first) setActivePassageId(first.id);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        selectedLevel === lvl
                          ? 'bg-[#C83E2B] text-white'
                          : 'bg-white/15 text-white hover:bg-white/25'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['all', t.common.all],
                      ['dialogue', isKo ? '대화문' : 'Dialogue'],
                      ['graded-reading', isKo ? '이야기·읽기' : 'Graded Reading'],
                      ['practical-text', isKo ? '실용문' : 'Practical Text'],
                    ] as const
                  ).map(([kindId, label]) => (
                    <button
                      key={kindId}
                      type="button"
                      onClick={() => setSelectedKind(kindId)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                        selectedKind === kindId
                          ? 'bg-white text-[#1C1B19]'
                          : 'bg-white/10 text-[#E5E1D9] hover:bg-white/20'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {!passagesReady ? (
            <PackLoadNotice status={passageLoad} lang={preferences.uiLanguage} label="Reading passages|읽기 지문|Lesetexte"/>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Passage selector list */}
              <aside className="space-y-2 lg:col-span-4 max-h-[620px] overflow-y-auto pr-1">
                {levelPassages.map((p) => {
                  const active = p.id === activePassage?.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePassageId(p.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:border-[#E86F5B] dark:bg-[#E86F5B]/10'
                          : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        <span>
                          {p.level} · {p.kind}
                        </span>
                        <span className="font-mono-nums">{p.sentences.length} lines</span>
                      </div>
                      <p className="mt-1 font-jp text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {p.titleJa}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? p.titleKo : p.titleEn}
                      </p>
                    </button>
                  );
                })}
              </aside>

              {/* Active passage reader */}
              {activePassage && (
                <article className="space-y-6 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-8">
                  <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
                    <div>
                      <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {activePassage.level} · {activePassage.topic}
                      </p>
                      <h3 className="mt-1 font-jp text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {activePassage.titleJa}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? activePassage.titleKo : activePassage.titleEn}
                      </p>
                    </div>
                    <AudioButton
                      text={activePassage.sentences.map((s) => s.ja).join(' ')}
                      label={isKo ? '전체 듣기' : 'Listen to passage'}
                    />
                  </header>

                  {/* Sentences */}
                  <div className="space-y-5">
                    {activePassage.sentences.map((sent, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-xl bg-[#F9F8F6] p-4 dark:bg-[#222630]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="jp-scaled font-jp leading-[2.2] text-[#1C1B19] dark:text-[#F2F0EC]">
                            {sent.speaker && (
                              <span className="mr-2 font-sans text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                                {sent.speaker}:
                              </span>
                            )}
                            {sent.rubySegments && sent.rubySegments.length > 0 ? (
                              sent.rubySegments.map((seg, rIdx) => {
                                const key = `${sIdx}-${rIdx}`;
                                const showR = seg.reading && shouldShowRuby(key, seg.lexemeId);
                                return (
                                  <span
                                    key={key}
                                    onClick={() => {
                                      if (furiganaMode === 'on-demand') {
                                        setRevealedFuriganaIdx((prev) => {
                                          const next = new Set(prev);
                                          if (next.has(key)) next.delete(key);
                                          else next.add(key);
                                          return next;
                                        });
                                      }
                                      if (seg.lexemeId) {
                                        ensureLevelLoaded(activePassage.level).then(() =>
                                          setInspectedWordId(seg.lexemeId!)
                                        );
                                      }
                                    }}
                                    className={
                                      seg.lexemeId
                                        ? 'cursor-pointer rounded px-0.5 hover:bg-[#27496D]/10 hover:text-[#C83E2B] dark:hover:bg-[#6B9FD4]/20'
                                        : ''
                                    }
                                  >
                                    {showR ? (
                                      <ruby>
                                        {seg.text}
                                        <rt>{seg.reading}</rt>
                                      </ruby>
                                    ) : (
                                      seg.text
                                    )}
                                  </span>
                                );
                              })
                            ) : (
                              <span>{sent.ja}</span>
                            )}
                          </div>
                          <AudioButton text={sent.ja} compact />
                        </div>

                        {translationMode !== 'hidden' && (
                          <div className="mt-2 space-y-0.5 border-t border-[#E5E1D9] pt-2 text-xs text-[#5C5952] dark:border-[#2C313E] dark:text-[#A4A9B4]">
                            {(translationMode === 'en' || translationMode === 'both') && (
                              <p>{sent.en}</p>
                            )}
                            {(translationMode === 'ko' || translationMode === 'both') && (
                              <p className="text-[#27496D] dark:text-[#6B9FD4]">{sent.ko}</p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Comprehension Check */}
                  {activePassage.comprehensionCheck && (
                    <div className="rounded-xl border border-[#E5E1D9] p-5 dark:border-[#2C313E]">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        <BookOpen className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                        {t.immersion.checkUnderstanding}
                      </h4>
                      <p className="mt-2 text-sm text-[#1C1B19] dark:text-[#F2F0EC]">
                        {isKo
                          ? activePassage.comprehensionCheck.promptKo
                          : activePassage.comprehensionCheck.promptEn}
                      </p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {(isKo
                          ? activePassage.comprehensionCheck.optionsKo
                          : activePassage.comprehensionCheck.optionsEn
                        ).map((opt, idx) => {
                          const picked = quizAnswer === idx;
                          const correct = idx === activePassage.comprehensionCheck.correctIndex;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setQuizAnswer(idx);
                                if (activePassage.seriesId) {
                                  markSeriesEpisodeDone(activePassage.seriesId, activePassage.id).catch(() => {});
                                }
                              }}
                              className={`rounded-lg border p-3 text-left text-xs font-medium transition-colors ${
                                quizAnswer === null
                                  ? 'border-[#E5E1D9] hover:border-[#27496D] dark:border-[#2C313E]'
                                  : correct
                                    ? 'border-[#2E7D5B] bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4EA87E]'
                                    : picked
                                      ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]'
                                      : 'border-[#E5E1D9] opacity-60 dark:border-[#2C313E]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizAnswer !== null && (
                        <div className="mt-3 space-y-2">
                          <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                            {isKo
                              ? activePassage.comprehensionCheck.explanationKo
                              : activePassage.comprehensionCheck.explanationEn}
                          </p>
                          {activePassage.seriesId && (
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#2E7D5B]/10 px-3 py-2 text-xs text-[#2E7D5B] dark:text-[#4EA87E]">
                              <span>
                                {isKo
                                  ? `시리즈 에피소드 ${activePassage.episodeNumber ?? ''} 완료로 기록되었습니다.`
                                  : `Series Episode ${activePassage.episodeNumber ?? ''} recorded as completed.`}
                              </span>
                              <button
                                type="button"
                                onClick={() => setSubTab('series')}
                                className="font-semibold underline"
                              >
                                {isKo ? '시리즈 목록으로' : 'Back to Story Series'}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== 2. V3 PERSONAL IMMERSION & SUBTITLE STUDIO ==================== */}
      {subTab === 'personal' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Input + Subtitle Cue Browser + Tokenized Reader */}
          <div className="space-y-5 lg:col-span-8">
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={personalTitle}
                    onChange={(e) => setPersonalTitle(e.target.value)}
                    placeholder={isKo ? '지문·자막 제목' : 'Document or subtitle title'}
                    className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-1.5 text-sm font-medium text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
                  />
                  <input
                    type="text"
                    value={personalCollection}
                    onChange={(e) => setPersonalCollection(e.target.value)}
                    placeholder={isKo ? '컬렉션 (예: 뉴스, 드라마)' : 'Collection (e.g. News, Anime)'}
                    className="w-36 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {isKo ? 'TXT / SRT / VTT 가져오기' : 'Import TXT / SRT / VTT'}
                    <input
                      type="file"
                      accept=".txt,.srt,.vtt,text/plain"
                      onChange={handleImportTextOrSubtitle}
                      data-testid="import-text-subtitle-input"
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleSaveText}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.immersion.saveText}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAnalyzePersonalText()}
                    disabled={!tokenizerReady}
                    data-testid="analyze-personal-text-btn"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#AE3120]"
                  >
                    {t.immersion.analyzeText}
                  </button>
                </div>
              </div>

              {fileError&&<p role="alert">{isKo?'파일을 읽을 수 없습니다. 8 MiB 이하의 TXT, SRT, VTT 파일을 선택하세요.':document.documentElement.lang==='de'?'Datei nicht lesbar. TXT, SRT oder VTT bis 8 MiB wählen.':'Cannot read file. Choose TXT, SRT or VTT up to 8 MiB.'}</p>}
              {personalText.length>60000&&<p role="status">{isKo?'전체 문서를 저장할 수 있습니다. 분석은 처음 60,000자로 제한됩니다.':document.documentElement.lang==='de'?'Speichern umfasst den ganzen Text. Analyse bis 60.000 Zeichen.':'Save keeps the whole document. Analysis covers the first 60,000 characters.'}</p>}
              <textarea
                rows={4}
                value={personalText}
                onChange={(e) => {analysisRun.current++;setPersonalText(e.target.value);setAnalyzedSpans([]);setSelectedSpan(null)}}
                data-testid="personal-reader-textarea"
                placeholder={t.immersion.pastePlaceholder}
                className="mt-3 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 font-jp text-sm text-[#1C1B19] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              />
            </div>

            {/* Subtitle Studio Cue Browser (shown when SRT/VTT imported) */}
            {subtitleCues.length > 0 && (
              <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D9] pb-3 dark:border-[#2C313E]">
                  <div className="flex items-center gap-2">
                    <Film className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? `자막 큐 스튜디오 (${subtitleCues.length}줄)` : `Subtitle Cue Studio (${subtitleCues.length} cues)`}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="search"
                      value={cueSearch}
                      onChange={(e) => setCueSearch(e.target.value)}
                      placeholder={isKo ? '자막 검색...' : 'Filter cues...'}
                      className="w-40 rounded-md border border-[#E5E1D9] bg-[#F9F8F6] px-2.5 py-1 text-xs dark:border-[#2C313E] dark:bg-[#222630]"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#E5E1D9] px-2.5 py-1 text-xs text-[#27496D] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#6B9FD4]">
                      <Play className="h-3 w-3" aria-hidden="true" />
                      {isKo ? '로컬 오디오/비디오 연결' : 'Sync Local Media'}
                      <input
                        type="file"
                        accept="audio/*,video/*"
                        onChange={handleAttachLocalMedia}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                {localMediaUrl && (
                  <div className="mt-3">
                    {localMediaIsVideo ? (
                      <video
                        ref={(el) => {
                          mediaRef.current = el;
                        }}
                        src={localMediaUrl}
                        controls
                        className="max-h-56 w-full rounded-lg bg-black"
                      />
                    ) : (
                      <audio
                        ref={(el) => {
                          mediaRef.current = el;
                        }}
                        src={localMediaUrl}
                        controls
                        className="w-full"
                      />
                    )}
                  </div>
                )}

                <div className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pr-1">
                  {filteredCues.slice(0, 120).map((cue) => (
                    <div
                      key={cue.index}
                      className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-xs transition-colors ${
                        activeCueIdx === cue.index
                          ? 'border-[#C83E2B] bg-[#C83E2B]/5'
                          : 'border-[#E5E1D9] bg-[#F9F8F6] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCueIdx(cue.index);
                          if (mediaRef.current) {
                            mediaRef.current.currentTime = cue.startSec;
                            mediaRef.current.play().catch(() => {});
                          }
                          handleAnalyzePersonalText(cue.text);
                        }}
                        className="flex-1 text-left"
                      >
                        <span className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                          #{cue.index} · {cue.startLabel}–{cue.endLabel}
                        </span>
                        <p lang="ja" className="mt-0.5 font-jp text-sm text-[#1C1B19] dark:text-[#F2F0EC]">
                          {cue.text}
                        </p>
                      </button>
                      <AudioButton text={cue.text} compact />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive Tokenized Output */}
            {analyzedSpans.length > 0 && (
              <div className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D9] pb-3 dark:border-[#2C313E]">
                  <span className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '인터랙티브 어휘 채굴 리더 (단어를 클릭하세요)' : 'Interactive Mining Reader (tap any token)'}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-[11px]">
                    <span className="text-[#2E7D5B] dark:text-[#4EA87E]">■ {t.immersion.established}</span>
                    <span className="text-[#27496D] dark:text-[#6B9FD4]">■ {t.immersion.learning}</span>
                    <span className="text-[#C83E2B] dark:text-[#E86F5B]">■ {t.immersion.unfamiliar}</span>
                    <span className="text-[#5C5952] dark:text-[#A4A9B4]">■ {t.immersion.unresolved}</span>
                  </div>
                </div>

                <div
                  className="mt-4 jp-scaled font-jp leading-[2.2] tracking-wide"
                  data-testid="tokenized-reader-output"
                >
                  {analyzedSpans.map((sp, idx) => {
                    if (sp.kind === 'non-lexical' || sp.kind === 'particle') {
                      return (
                        <span key={idx} className="text-[#5C5952] dark:text-[#A4A9B4]">
                          {sp.surface}
                        </span>
                      );
                    }
                    if (sp.kind === 'unresolved' || !sp.matchedLexemeId) {
                      return (
                        <span
                          key={idx}
                          className="border-b border-dotted border-[#5C5952]/50 text-[#5C5952] dark:text-[#A4A9B4]"
                        >
                          {sp.surface}
                        </span>
                      );
                    }
                    const isEst = establishedIds.has(sp.matchedLexemeId);
                    const isLrn = learningIds.has(sp.matchedLexemeId);
                    const tone = isEst
                      ? 'bg-[#2E7D5B]/12 text-[#1C1B19] dark:bg-[#4EA87E]/20 dark:text-[#F2F0EC]'
                      : isLrn
                        ? 'bg-[#27496D]/12 text-[#1C1B19] dark:bg-[#6B9FD4]/20 dark:text-[#F2F0EC]'
                        : 'bg-[#C83E2B]/12 text-[#1C1B19] dark:bg-[#E86F5B]/20 dark:text-[#F2F0EC]';

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {chooseSense(undefined);setMineEnrollFsrs(false);setSelectedSpan(sp)}}
                        className={`mx-0.5 inline rounded px-1 py-0.5 transition-colors hover:ring-1 hover:ring-[#27496D] ${tone}`}
                      >
                        {sp.surface}
                      </button>
                    );
                  })}
                </div>

                {/* V3 Upgraded Token Mining + Disambiguation + Override Drawer */}
                {selectedSpan && selectedSpan.matchedLexemeId && (
                  <div className="mt-5 space-y-3 rounded-xl border border-[#27496D]/30 bg-[#F9F8F6] p-4 dark:border-[#6B9FD4]/30 dark:bg-[#222630]">
                    {(() => {
                      const lex = getLexemeById(selectedSpan.matchedLexemeId);
                      const needsChoice=(selectedSpan.ambiguousCandidateIds?.length??0)>1&&!selectedSpan.userOverridden;
                      return (
                        <>
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-baseline gap-2">
                                <span lang="ja" className="font-jp text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                                  {selectedSpan.matchedForm || selectedSpan.surface}
                                </span>
                                <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                                  {selectedSpan.matchedReading}
                                </span>
                                {selectedSpan.deinflectionReasons && selectedSpan.deinflectionReasons.length > 0 && (
                                  <span className="text-[11px] text-[#27496D] dark:text-[#6B9FD4]">
                                    ({selectedSpan.surface} ← {selectedSpan.deinflectionReasons[0]})
                                  </span>
                                )}
                                {selectedSpan.userOverridden && (
                                  <span className="text-[11px] text-[#2E7D5B] dark:text-[#4EA87E]">
                                    {isKo ? '수동 보정됨' : 'Manual override'}
                                  </span>
                                )}
                              </div>
                              {lex && (
                                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                                  {lex.senses[lex.instructionSense??0]?.en?.slice(0, 3).join('; ')}
                                  {lex.senses[lex.instructionSense??0]?.ko?.length ? ` · ${lex.senses[0].ko.slice(0, 2).join(', ')}` : ''}
                                </p>
                              )}
                            </div>
                            <AudioButton
                              text={selectedSpan.matchedForm || selectedSpan.surface}
                              reading={selectedSpan.matchedReading}
                              compact
                            />
                          </div>

                          {/* Ambiguous candidate disambiguation / manual override */}
                          {selectedSpan.ambiguousCandidateIds && selectedSpan.ambiguousCandidateIds.length > 1 && (
                            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#E5E1D9] pt-2 text-[11px] dark:border-[#2C313E]">
                              <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                                {isKo ? '후보 변경:' : 'Disambiguate:'}
                              </span>
                              {selectedSpan.ambiguousCandidateIds.map((cid) => {
                                const cLex = getLexemeById(cid);
                                if (!cLex) return null;
                                return (
                                  <button
                                    key={cid}
                                    type="button"
                                    onClick={() => handleOverrideCandidate(selectedSpan, cid)}
                                    className={`rounded border px-2 py-0.5 font-jp ${
                                      cid === selectedSpan.matchedLexemeId
                                        ? 'border-[#27496D] bg-[#27496D]/10 font-semibold text-[#27496D] dark:text-[#6B9FD4]'
                                        : 'border-[#E5E1D9] bg-white text-[#5C5952] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                                    }`}
                                  >
                                    {cLex.primaryForm} ({cLex.senses[0]?.en[0]?.slice(0, 18)})
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E1D9] pt-3 dark:border-[#2C313E]">
                            <div className="flex flex-wrap items-center gap-2">
                              <select
                                value={mineDeckId}
                                onChange={(e) => setMineDeckId(e.target.value)}
                                aria-label={isKo ? '채굴 대상 단어장' : 'Target deck'}
                                className="rounded-md border border-[#E5E1D9] bg-white px-2 py-1 text-xs dark:border-[#2C313E] dark:bg-[#1A1D24]"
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
                                  checked={mineEnrollFsrs}
                                  onChange={(e) => setMineEnrollFsrs(e.target.checked)}
                                />
                                {isKo ? 'FSRS 등록' : preferences.uiLanguage==='de'?'In Wiederholungen aufnehmen':'Enroll FSRS'}
                              </label>
                              {needsChoice&&<span role="status" className="text-xs">{isKo?'먼저 단어를 선택하세요':preferences.uiLanguage==='de'?'Zuerst einen Eintrag wählen':'Choose the intended entry first'}</span>}
                              {mineEnrollFsrs&&lex&&lex.senses.length>1&&<select className="max-w-full rounded-md border border-[#E5E1D9] bg-white px-2 py-1 text-xs dark:bg-[#1A1D24]" value={chosenSense??''} aria-label={isKo?'학습할 뜻':preferences.uiLanguage==='de'?'Bedeutung wählen':'Meaning to study'} onChange={e=>chooseSense(e.target.value===''?undefined:Number(e.target.value))}>
                                <option value="">{isKo?'뜻 선택':preferences.uiLanguage==='de'?'Bedeutung wählen':'Select a meaning'}</option>
                                {lex.senses.map(x=><option key={x.index} value={x.index}>{(isKo&&x.ko?.length?x.ko:x.en).slice(0,3).join(' · ')}</option>)}
                              </select>}
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setInspectedWordId(selectedSpan.matchedLexemeId!)}
                                className="rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs font-medium text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                              >
                                {isKo ? '사전 상세' : 'Inspect'}
                              </button>
                              <button
                                type="button"
                                onClick={() => recordFamiliarityCheck(selectedSpan.matchedLexemeId!, 'ignore')}
                                className="rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1.5 text-xs text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]"
                              >
                                {isKo ? '제외' : 'Ignore'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMineToken(selectedSpan)}
                                data-testid="mine-selected-token-btn" disabled={savingMine||needsChoice||!lex||(mineEnrollFsrs&&lex.senses.length!==1&&chosenSense===undefined)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#AE3120]"
                              >
                                <Pickaxe className="h-3.5 w-3.5" aria-hidden="true" />
                                {t.immersion.mineWord}
                              </button>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}

                {minedNotice && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#2E7D5B] dark:text-[#4EA87E]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {minedNotice}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Sidebar: Reading Difficulty + Preparation Workflow + Document Library */}
          <aside className="space-y-5 lg:col-span-4">
            {coverageStats && difficultyReport && (
              <div
                className="space-y-4 rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                data-testid="coverage-stats-panel"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {t.immersion.coverageTitle}
                  </h3>
                  <span className="text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                    {isKo ? difficultyReport.difficultyLabelKo : difficultyReport.difficultyLabelEn}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-[#222630]">
                    <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {t.immersion.tokenCoverage}
                    </p>
                    <p className="mt-1 font-mono-nums text-xl font-semibold text-[#2E7D5B] dark:text-[#4EA87E]">
                      {coverageStats.tokenEstablishedPercent}%
                    </p>
                    <p className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {coverageStats.establishedTokens} / {coverageStats.totalLexicalTokens}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-[#222630]">
                    <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {t.immersion.uniqueCoverage}
                    </p>
                    <p className="mt-1 font-mono-nums text-xl font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                      {coverageStats.uniqueEstablishedPercent}%
                    </p>
                    <p className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {coverageStats.uniqueEstablishedCount} / {coverageStats.uniqueLexemeCount}
                    </p>
                  </div>
                </div>

                <dl className="space-y-1.5 text-xs font-mono-nums">
                  <div className="flex justify-between">
                    <dt className="text-[#5C5952] dark:text-[#A4A9B4]">{t.immersion.established}</dt>
                    <dd className="text-[#2E7D5B] dark:text-[#4EA87E]">{coverageStats.establishedTokens}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#5C5952] dark:text-[#A4A9B4]">{t.immersion.learning}</dt>
                    <dd className="text-[#27496D] dark:text-[#6B9FD4]">{coverageStats.learningTokens}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#5C5952] dark:text-[#A4A9B4]">{t.immersion.unfamiliar}</dt>
                    <dd className="text-[#C83E2B] dark:text-[#E86F5B]">{coverageStats.unfamiliarTokens}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? '미학습 한자' : 'Unknown Kanji'}
                    </dt>
                    <dd className="text-[#1C1B19] dark:text-[#F2F0EC]">{difficultyReport.unknownKanjiCount}</dd>
                  </div>
                </dl>

                {difficultyReport.unknownKanjiSample.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {difficultyReport.unknownKanjiSample.slice(0, 12).map((lit) => (
                      <button
                        key={lit}
                        type="button"
                        onClick={() => setInspectedKanjiLiteral(lit)}
                        className="font-jp rounded border border-[#E5E1D9] bg-[#F9F8F6] px-1.5 py-0.5 text-xs hover:border-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630]"
                      >
                        {lit}
                      </button>
                    ))}
                  </div>
                )}

                {/* Reading Preparation Workflow */}
                {difficultyReport.repeatedUnknownWords.length > 0 && (
                  <div className="space-y-2.5 border-t border-[#E5E1D9] pt-3.5 dark:border-[#2C313E]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        <Sparkles className="h-3.5 w-3.5 text-[#C83E2B]" aria-hidden="true" />
                        {isKo ? '독해 사전 준비 세트' : 'Reading Preparation Workflow'}
                      </span>
                      <select
                        value={prepDepth}
                        onChange={(e) => setPrepDepth(e.target.value as 'light' | 'standard' | 'thorough')}
                        aria-label={isKo ? '사전 준비 깊이' : 'Prep depth'}
                        className="rounded border border-[#E5E1D9] bg-white px-1.5 py-0.5 text-[11px] dark:border-[#2C313E] dark:bg-[#222630]"
                      >
                        <option value="light">{isKo ? '가볍게 (8어)' : 'Light (8)'}</option>
                        <option value="standard">{isKo ? '표준 (16어)' : 'Standard (16)'}</option>
                        <option value="thorough">{isKo ? '심화 (28어)' : 'Thorough (28)'}</option>
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {difficultyReport.repeatedUnknownWords.slice(0, 8).map((w) => (
                        <button
                          key={w.lexemeId}
                          type="button"
                          onClick={() => setInspectedWordId(w.lexemeId)}
                          className="rounded border border-[#E5E1D9] bg-[#F9F8F6] px-2 py-0.5 text-xs font-jp hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]"
                        >
                          {w.form} <span className="font-mono-nums text-[10px] text-[#5C5952]">×{w.occurrences}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      data-testid="launch-reading-prep-btn"
                      onClick={() => {
                        const prepIds = buildReadingPreparationSet(difficultyReport, prepDepth);
                        if (prepIds.length === 0) return;
                        launchStudy({
                          mode: 'free-practice',
                          titleEn: `Reading Prep: ${personalTitle}`,
                          titleKo: `독해 사전 준비: ${personalTitle}`,
                          entityType: 'lexeme',
                          entryIds: prepIds,
                        });
                      }}
                      className="w-full rounded-lg bg-[#27496D] py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                    >
                      {isKo ? '핵심 미학습 어휘 사전 학습 시작' : 'Study Top Unknown Words Before Reading'}
                    </button>
                  </div>
                )}

                <p className="text-[11px] leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? difficultyReport.disclaimerKo : difficultyReport.disclaimerEn}
                </p>
              </div>
            )}

            {/* Saved Local Document Library */}
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <FileText className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                {isKo ? '저장된 문서·자막 라이브러리' : 'Saved Document & Subtitle Library'} ({savedTexts.length})
              </h3>
              {savedTexts.length === 0 ? (
                <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? '저장된 지문이나 자막이 없습니다.' : 'No saved documents or subtitles yet.'}
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {savedTexts.map((st) => (
                    <div
                      key={st.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E1D9] p-2.5 dark:border-[#2C313E]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDocId(st.id);
                          setPersonalTitle(st.title);
                          setPersonalCollection(st.collection || 'General');
                          setPersonalText(st.text);
                          setDocKind(st.kind || 'text');
                          setSubtitleCues(st.subtitleCues || []);
                          setAnalyzedSpans([]);
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="truncate text-xs font-medium text-[#1C1B19] hover:text-[#C83E2B] dark:text-[#F2F0EC]">
                          {st.title}
                        </div>
                        <div className="text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {st.collection || 'General'} · {st.kind === 'subtitle-srt' ? 'SRT' : st.kind === 'subtitle-vtt' ? 'VTT' : 'TXT'}
                          {st.subtitleCues?.length ? ` · ${st.subtitleCues.length} cues` : ''}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (activeDocId === st.id) setActiveDocId(null);
                          removeSavedText(st.id);
                        }}
                        aria-label={t.common.delete}
                        className="text-[#5C5952] hover:text-[#C83E2B]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {(subTab==='personal'||subTab==='iplusone')&&!tokenizerReady&&<PackLoadNotice status={tokenizerLoad} lang={preferences.uiLanguage} label="Vocabulary analysis|어휘 분석|Wortschatzanalyse"/>}
      {/* ==================== 3. OFFLINE i+1 SENTENCE FINDER ==================== */}
      {subTab === 'iplusone' && tokenizerReady && (
        <div data-testid="immersion-iplusone-panel" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div>
              <h2 className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '맞춤형 i+1 문장 파인더 (오프라인 코퍼스 스캔)' : 'Personalized i+1 Sentence Finder'}
              </h2>
              <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '현재 FSRS 학습 기록을 기준으로 미지 단어가 1~2개뿐인 자연스러운 일본어 문장을 찾습니다.'
                  : 'Scores real corpus sentences against your FSRS vocabulary so you learn one new word inside familiar context.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1">
                {(['all', ...LEVELS] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setIPlusLevel(lvl)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                      iPlusLevel === lvl
                        ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                        : 'border border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
                    }`}
                  >
                    {lvl === 'all' ? t.common.all : lvl}
                  </button>
                ))}
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]">
                <input
                  type="checkbox"
                  checked={iPlusStrictOnly}
                  onChange={(e) => setIPlusStrictOnly(e.target.checked)}
                  className="accent-[#C83E2B]"
                />
                <span>{isKo ? '엄격 i+1만' : 'Strict i+1 only'}</span>
              </label>
            </div>
          </div>

          {iPlusMatches.length === 0 ? (
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-sm text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]">
              {isKo
                ? '조건에 맞는 문장이 아직 없습니다. "엄격 i+1만"을 해제하거나 레벨을 전체로 선택해 보세요.'
                : 'No sentences matched this filter yet. Try unchecking Strict i+1 or choosing All levels.'}
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {iPlusMatches.map((m, idx) => {
                const target = m.targetLexeme;
                const alreadyEnrolled =
                  enrolledIds.has(target.id) ||
                  memoryTargets.some((mt) => mt.entityType === 'lexeme' && mt.entityId === target.id);
                return (
                  <div
                    key={`${target.id}-${idx}`}
                    className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-[11px] font-mono-nums">
                          <span className={m.isStrictIPlusOne ? 'font-semibold text-[#2E7D5B] dark:text-[#4FB286]' : 'font-semibold text-[#27496D] dark:text-[#6B9FD4]'}>
                            {m.isStrictIPlusOne ? 'i+1' : `i+${m.unknownCount}`}
                          </span>
                          <span className="text-[#5C5952] dark:text-[#A4A9B4]">· {target.level}</span>
                        </div>
                        <AudioButton text={m.sentenceJa} compact />
                      </div>

                      <p lang="ja" className="font-jp mt-2 text-base leading-relaxed text-[#1C1B19] dark:text-[#F2F0EC]">
                        {m.sentenceJa}
                      </p>
                      <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? m.sentenceKo || m.sentenceEn : m.sentenceEn}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E1D9] pt-3 dark:border-[#2C313E]">
                      <button
                        type="button"
                        onClick={() => setInspectedWordId(target.id)}
                        className="text-left hover:underline"
                      >
                        <span lang="ja" className="font-jp text-sm font-bold text-[#C83E2B] dark:text-[#E56A57]">
                          {target.primaryForm}
                        </span>{' '}
                        <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          ({target.primaryReading})
                        </span>{' '}
                        <span className="text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                          — {isKo ? target.senses[0]?.ko?.[0] || target.senses[0]?.en?.[0] : target.senses[0]?.en?.[0]}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={alreadyEnrolled}
                        onClick={async () => {
                          await activateEntityForStudy('lexeme', target.id);
                          setEnrolledIds((prev) => new Set(prev).add(target.id));
                        }}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                          alreadyEnrolled
                            ? 'border border-[#2E7D5B]/40 bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4FB286]'
                            : 'bg-[#27496D] text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]'
                        }`}
                      >
                        {alreadyEnrolled ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {isKo ? '학습 중' : 'In Study'}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            {isKo ? 'FSRS 추가' : 'Add to FSRS'}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
