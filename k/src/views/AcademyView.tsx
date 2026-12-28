import {PackLoadNotice,useRetryablePack} from '../components/PackLoadNotice';
import {currentProgress} from '../engine/lessonRevision';
import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  GitBranch,
  Layers,
  PenTool,
  Play,
  Search,
  Sparkles,
} from 'lucide-react';
import type { CEFRLevel, JLPTLevel, LexicalEntry, SemanticDomainId } from '../types/content';
import type { FamiliarityLevel } from '../types/learner';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import { getKnowledgeState } from '../engine/fsrsEngine';
import {
  buildCompoundInferenceChallenge,
  buildWordFamily,
  exploreAttestedCompounds,
} from '../engine/lexicalIntelligence';
import {
  CounterAcademyPanel,
  MimeticsIdiomsPanel,
  ProductiveAffixesPanel,
} from '../components/v4/SpecializedAcademyPanels';
import {
  KeiseiPhoneticExplorer,
  StrokeRecallQuizPanel,
  VisualTwinsLab,
} from '../components/retention/KanjiRetentionLabs';
import kanjiBannerImg from '../assets/images/academy_kanji_banner_1795269972533.jpg';

const KANJI_BANNER = kanjiBannerImg;
const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const JLPT_LEVELS: JLPTLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
const FREQ_TIERS: { id: LexicalEntry['frequencyTier']; en: string; ko: string }[] = [
  { id: 'core-spoken', en: 'Core Everyday', ko: '핵심 일상' },
  { id: 'high-common', en: 'High Frequency', ko: '고빈도 공통' },
  { id: 'standard', en: 'Standard Fluency', ko: '표준 유창성' },
  { id: 'upper-intermediate', en: 'Upper-Intermediate', ko: '중상급 확장' },
  { id: 'advanced', en: 'Advanced & Literary', ko: '고급·문어' },
];

type AcademySubTab = 'vocab' | 'kanji' | 'counters' | 'mimetics' | 'affixes' | 'families' | 'compounds' | 'triage';
type VocabViewMode = 'cefr' | 'domains' | 'jlpt' | 'frequency' | 'thematic' | 'personal';
type KanjiFilterMode = 'band' | 'grade' | 'strokes' | 'phonetic' | 'twins' | 'stroke-quiz';

export const AcademyView: React.FC<{path?:string}> = ({path=location.pathname+location.search}) => {
  const {
    t,
    preferences,
    curriculum,
    kanjiList,
    intelligence,
    lessonProgress,
    memoryTargets,
    personalDecks,
    loadedLevels,
    ensureLevelLoaded,
    updatePreferences,
    launchStudy,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    openPracticeLab,
    wordFamilyTargetId,
    clearWordFamilyTarget,
    recordFamiliarityCheck,
    v4Specialized,
    ensureV4Specialized,
  } = useKotoba();

  const route = new URL(path, location.origin).searchParams;
  const requestedLevel = LEVELS.find(level => level === route.get('level'));
  const requestedLesson = route.get('lesson');
  const lessonAnchor = React.useRef<HTMLDivElement|null>(null);
  const scrolledLesson = React.useRef(false);
  const isKo = preferences.uiLanguage === 'ko';
  const [subTab, setSubTab] = useState<AcademySubTab>(()=>['kanji','hanja'].includes(route.get('section')??'')?'kanji':'vocab');
  const [vocabView, setVocabView] = useState<VocabViewMode>('cefr');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(requestedLevel ?? preferences.selectedLevel);
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(null);
  const [selectedJlpt, setSelectedJlpt] = useState<JLPTLevel>('N5');
  const [selectedFreq, setSelectedFreq] = useState<LexicalEntry['frequencyTier']>('core-spoken');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDomain, setSelectedDomain] = useState<SemanticDomainId>('food');


  // V3 Word Family Explorer state
  const [familyQuery, setFamilyQuery] = useState('');
  const [familyRootId, setFamilyRootId] = useState<string | null>(null);

  // V3 Compound Builder & Inference Lab state
  const [compoundKanjiInput, setCompoundKanjiInput] = useState<string[]>(['学']);
  const [compoundSearch, setCompoundSearch] = useState('');
  const [inferenceAnswers, setInferenceAnswers] = useState<Record<number, string>>({});
  const [inferenceSeed, setInferenceSeed] = useState(0);

  // V3 Familiarity Triage state
  const [triageOffset, setTriageOffset] = useState(0);

  // Kanji Academy filters
  const [kanjiMode, setKanjiMode] = useState<KanjiFilterMode>('band');
  const [selectedKanjiBand, setSelectedKanjiBand] = useState<CEFRLevel>(requestedLevel ?? preferences.selectedKanjiBand);
  const [selectedGrade, setSelectedGrade] = useState<number>(1);
  const [kanjiQuery, setKanjiQuery] = useState('');
  const [strokeFilter, setStrokeFilter] = useState<'all' | '1-6' | '7-11' | '12-16' | '17+'>('all');
  const [kanjiPage, setKanjiPage] = useState(0);
  const KANJI_PAGE_SIZE = 72;
  useEffect(()=>{if(!requestedLevel)setSelectedLevel(preferences.selectedLevel)},[preferences.selectedLevel,requestedLevel]);
  useEffect(()=>{if(!requestedLevel)setSelectedKanjiBand(preferences.selectedKanjiBand)},[preferences.selectedKanjiBand,requestedLevel]);


  // Jump straight to Word Families when triggered from WordDetailModal
  useEffect(() => {
    if (wordFamilyTargetId) {
      setFamilyRootId(wordFamilyTargetId);
      setSubTab('families');
      clearWordFamilyTarget();
    }
  }, [wordFamilyTargetId, clearWordFamilyTarget]);

  const allVocabLoaded=LEVELS.every(level=>loadedLevels.has(level));
  const needsAll=vocabView==='domains'||vocabView==='jlpt'||vocabView==='frequency'||vocabView==='thematic'||subTab==='families'||subTab==='compounds'||subTab==='affixes';
  const loadLevel=React.useCallback(()=>ensureLevelLoaded(selectedLevel),[ensureLevelLoaded,selectedLevel]);
  const loadAll=React.useCallback(()=>Promise.all(LEVELS.map(l=>ensureLevelLoaded(l))),[ensureLevelLoaded]);
  const levelLoad=useRetryablePack(!needsAll,loadedLevels.has(selectedLevel),loadLevel);
  const allLevelLoad=useRetryablePack(needsAll,allVocabLoaded,loadAll);
  const specializedLoad=useRetryablePack(['counters','mimetics','affixes'].includes(subTab),!!v4Specialized,ensureV4Specialized);
  const loadingLevel=needsAll?allLevelLoad.state==='loading':levelLoad.state==='loading';
  const progressByLesson = useMemo(
    () => new Map(lessonProgress.map((lp) => [lp.lessonId, lp])),
    [lessonProgress]
  );

  const entityStatusMap = useMemo(() => {
    const map = new Map<string, 'established' | 'learning'>();
    for (const mt of memoryTargets) {
      const st = getKnowledgeState(mt);
      if (st === 'established' || st === 'maintenance') {
        map.set(mt.entityId, 'established');
      } else if (!map.has(mt.entityId) && mt.card.reps > 0) {
        map.set(mt.entityId, 'learning');
      }
    }
    return map;
  }, [memoryTargets]);

  const currentLevelData = useMemo(
    () => curriculum?.levels.find((l) => l.level === selectedLevel) || curriculum?.levels[0] || null,
    [curriculum, selectedLevel]
  );

  // Default expand first unit when level changes
  useEffect(() => {
    if (currentLevelData && currentLevelData.units.length > 0) {
      setExpandedUnitId((prev) => {
        if (prev && currentLevelData.units.some((u) => u.id === prev)) return prev;
        return currentLevelData.units.find(u=>u.lessons.some(l=>l.id===requestedLesson))?.id ?? currentLevelData.units[0].id;
      });
    }
  }, [currentLevelData,requestedLesson]);

  useEffect(()=>{
    if(!requestedLesson||loadingLevel||scrolledLesson.current||!lessonAnchor.current)return;
    const frame=requestAnimationFrame(()=>{
      const target=lessonAnchor.current;
      if(target&&target.getClientRects().length){target.scrollIntoView({block:"center"});scrolledLesson.current=true;}
    });
    return ()=>cancelAnimationFrame(frame);
  },[requestedLesson,expandedUnitId,loadingLevel]);

  const loadedVocabAll = useMemo(() => {
    void loadedLevels.size;
    return contentService.getAllLoadedVocab();
  }, [loadedLevels]);

  const filteredAltVocab = useMemo(() => {
    if (vocabView === 'domains') {
      return loadedVocabAll.filter((v) => v.domains?.includes(selectedDomain));
    }
    if (vocabView === 'jlpt') {
      return loadedVocabAll.filter((v) => v.jlptEstimate === selectedJlpt);
    }
    if (vocabView === 'frequency') {
      return loadedVocabAll.filter((v) => v.frequencyTier === selectedFreq);
    }
    if (vocabView === 'thematic') {
      if (selectedTopic === 'all') return loadedVocabAll;
      return loadedVocabAll.filter((v) => v.topics.includes(selectedTopic));
    }
    return [];
  }, [vocabView, loadedVocabAll, selectedDomain, selectedJlpt, selectedFreq, selectedTopic]);

  const knownKanjiSet = useMemo(() => {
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

  const familyRootEntry = useMemo(() => {
    if (familyRootId) {
      const found = contentService.getAnyLexemeById(familyRootId);
      if (found) return found;
    }
    const q = familyQuery.trim();
    if (q) {
      const hit = loadedVocabAll.find(
        (v) =>
          v.primaryForm === q ||
          v.primaryReading === q ||
          v.primaryForm.includes(q) ||
          v.senses[0]?.en.some((e) => e.toLowerCase().includes(q.toLowerCase())) ||
          v.senses[0]?.ko.some((k) => k.includes(q))
      );
      if (hit) return hit;
    }
    return loadedVocabAll.find((v) => v.constituentKanji.length >= 2) || loadedVocabAll[0] || null;
  }, [familyRootId, familyQuery, loadedVocabAll]);

  const wordFamilyGraph = useMemo(() => {
    if (subTab !== 'families' || !familyRootEntry) return null;
    return buildWordFamily(familyRootEntry, loadedVocabAll, contentService.vocabById, memoryTargets);
  }, [subTab, familyRootEntry, loadedVocabAll, memoryTargets]);

  const attestedCompounds = useMemo(() => {
    if (subTab !== 'compounds') return [];
    return exploreAttestedCompounds(compoundKanjiInput, loadedVocabAll, memoryTargets, knownKanjiSet);
  }, [subTab, compoundKanjiInput, loadedVocabAll, memoryTargets, knownKanjiSet]);

  const compoundInferenceQuestions = useMemo(() => {
    if (subTab !== 'compounds') return [];
    void inferenceSeed;
    return buildCompoundInferenceChallenge(loadedVocabAll, contentService.kanjiByLiteral, selectedLevel, 6);
  }, [subTab, loadedVocabAll, selectedLevel, inferenceSeed]);

  const triagePool = useMemo(() => {
    const levelItems = loadedVocabAll.filter((v) => v.level === selectedLevel);
    return levelItems.slice(triageOffset, triageOffset + 12);
  }, [loadedVocabAll, selectedLevel, triageOffset]);

  const filteredKanji = useMemo(() => {
    const q = kanjiQuery.trim().toLowerCase();
    return kanjiList.filter((k) => {
      if (q) {
        const hit =
          k.literal === q ||
          k.meaningsEn.some((m) => m.toLowerCase().includes(q)) ||
          k.meaningsKo.some((m) => m.includes(q)) ||
          k.koreanHangul.some((h) => h.includes(q)) ||
          k.onYomi.some((o) => o.includes(q)) ||
          k.kunYomi.some((u) => u.includes(q)) ||
          k.components.includes(q);
        if (!hit) return false;
      }
      if (kanjiMode === 'band' && !q) {
        return k.band === selectedKanjiBand;
      }
      if (kanjiMode === 'grade' && !q) {
        return k.grade === selectedGrade;
      }
      if (kanjiMode === 'strokes' && !q) {
        if (strokeFilter === '1-6') return k.strokes <= 6;
        if (strokeFilter === '7-11') return k.strokes >= 7 && k.strokes <= 11;
        if (strokeFilter === '12-16') return k.strokes >= 12 && k.strokes <= 16;
        if (strokeFilter === '17+') return k.strokes >= 17;
      }
      return true;
    });
  }, [kanjiList, kanjiQuery, kanjiMode, selectedKanjiBand, selectedGrade, strokeFilter]);

  useEffect(() => {
    setKanjiPage(0);
  }, [kanjiQuery, kanjiMode, selectedKanjiBand, selectedGrade, strokeFilter]);

  const kanjiSlice = filteredKanji.slice(kanjiPage * KANJI_PAGE_SIZE, (kanjiPage + 1) * KANJI_PAGE_SIZE);
  const kanjiTotalPages = Math.max(1, Math.ceil(filteredKanji.length / KANJI_PAGE_SIZE));

  const startVocabSliceStudy = (entries: LexicalEntry[], titleEn: string, titleKo: string) => {
    const ids = entries.slice(0, 12).map((e) => e.id);
    if (ids.length === 0) return;
    launchStudy({
      mode: 'free-practice',
      titleEn,
      titleKo,
      entityType: 'lexeme',
      entryIds: ids,
    });
  };

  const startKanjiDrill = () => {
    const batch = kanjiSlice.slice(0, 10).map((k) => k.id);
    if (batch.length === 0) return;
    launchStudy({
      mode: 'kanji-lesson',
      titleEn: `Kanji Academy Drill (${selectedKanjiBand})`,
      titleKo: `한자 아카데미 집중 훈련 (${selectedKanjiBand})`,
      entityType: 'kanji',
      kanjiIds: batch,
    });
  };

  return (
    <div className="space-y-6">
      {subTab!=="kanji"&&<h1>{isKo?"어휘 아카데미":preferences.uiLanguage==="de"?"Wortschatz-Akademie":"Vocabulary Academy"}</h1>}
      {/* Sub-navigation: Vocabulary, Kanji, Word Families, Compounds & Inference, Familiarity Triage */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
        <div className="flex flex-wrap items-center gap-5" role="tablist" aria-label={isKo?"어휘 영역":preferences.uiLanguage==="de"?"Wortschatzbereiche":"Vocabulary areas"}>
          {(
            [
              ['vocab', t.academy.vocabTab, 'academy-tab-vocab'],
              ['kanji', `${t.academy.kanjiTab} (2,136)`, 'academy-tab-kanji'],
              ['counters', isKo ? '조수사 (30)' : 'Counters (30)', 'academy-tab-counters'],
              ['mimetics', isKo ? '의성어·관용구' : 'Mimetics & Idioms', 'academy-tab-mimetics'],
              ['affixes', isKo ? '접사 확장 (18)' : 'Affixes (18)', 'academy-tab-affixes'],
              ['families', isKo ? '어휘 가족' : 'Word Families', 'academy-tab-families'],
              ['compounds', isKo ? '복합어·추론' : 'Compounds', 'academy-tab-compounds'],
              ['triage', isKo ? '인지도 점검' : 'Familiarity', 'academy-tab-triage'],
            ] as [AcademySubTab, string, string][]
          ).map(([id, label, testId]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={subTab === id}
              onClick={() => {if(id==='kanji'||id==='vocab'){
 const url='/?module=kotoba&section='+(id==='kanji'?'kanji':'vocabulary')
 if(location.pathname+location.search!==url){window.japaneseNavigate(url);return}
}setSubTab(id)}}
              data-testid={testId}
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

        <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          {subTab === 'vocab'
            ? t.academy.cefrDisclaimer
            : subTab === 'kanji'
              ? t.academy.kanjiTotalNote
              : subTab === 'counters'
                ? isKo
                  ? '일본어 핵심 조수사 30종의 1~10·의문형 불규칙·탁음화·촉음화 패턴과 음운변화 퀴즈.'
                  : '30 essential Japanese counters with 1–10 + question forms, sound-change flags, and practice quiz.'
                : subTab === 'mimetics'
                  ? isKo
                    ? '자연스러운 일상·미디어 표현을 위한 의성어·의태어 130종과 현대 관용구 100종.'
                    : '130 Japanese mimetics & onomatopoeia plus 100 idioms contrasting literal vs figurative meaning.'
                  : subTab === 'affixes'
                    ? isKo
                      ? '생산적인 일본어 접두사·접미사 18종과 실제 사전에 등재된 정규 파생어를 연결합니다.'
                      : '18 productive Japanese prefixes & suffixes linked strictly to attested canonical entries.'
                    : subTab === 'families'
                      ? isKo
                        ? '형태론적 한자 가족·큐레이션 관계와 단순 동음이의어 겹침을 분리해 탐색합니다.'
                        : 'Explores curated linguistic relations and kanji-affix families separately from incidental homophones.'
                      : subTab === 'compounds'
                        ? isKo
                          ? '실제 사전에 등재된 일본어 한자 복합어만 탐색하며, 추론 연습은 FSRS 정착 판정과 분리됩니다.'
                          : 'Searches strictly attested Japanese kanji compounds; inference practice stays separate from FSRS mastery.'
                        : isKo
                          ? '자가 인지도 점검은 추천 우선순위를 조정할 뿐이며, FSRS 독립 회상 정착을 대체하지 않습니다.'
                          : 'Self-reported familiarity guides recommendations without bypassing FSRS independent recall.'}
        </p>
      </div>

      {needsAll&&!allVocabLoaded&&<PackLoadNotice status={allLevelLoad} lang={preferences.uiLanguage} label="Course vocabulary|과정 어휘|Kurswortschatz"/>}
      {!needsAll&&!loadedLevels.has(selectedLevel)&&levelLoad.state==='unavailable'&&<PackLoadNotice status={levelLoad} lang={preferences.uiLanguage} label={selectedLevel}/>}
      {/* ==================== VOCABULARY ACADEMY ==================== */}
      {subTab === 'vocab' && (
        <div className="space-y-6">
          {/* Curriculum View Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['cefr', t.academy.viewCefr],
                ['domains', isKo ? '19개 의미 영역' : '19 Semantic Domains'],
                ['jlpt', t.academy.viewJlpt],
                ['frequency', t.academy.viewFrequency],
                ['thematic', t.academy.viewThematic],
                ['personal', t.academy.viewPersonal],
              ] as [VocabViewMode, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setVocabView(id)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  vocabView === id
                    ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                    : 'border border-[#E5E1D9] bg-white text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* 1. CEFR A1-C1 Structured Units & 10-Word Micro-Lessons */}
          {vocabView === 'cefr' && curriculum && (
            <div className="space-y-5">
              {/* Level Selector Strip — Freely selectable, zero locks */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {curriculum.levels.map((lvl) => {
                  const active = lvl.level === selectedLevel;
                  return (
                    <button
                      key={lvl.level}
                      type="button"
                      onClick={() => {
                        setSelectedLevel(lvl.level);
                        updatePreferences({ selectedLevel: lvl.level });
                      }}
                      data-testid={`cefr-level-${lvl.level}`}
                      className={`rounded-xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:border-[#E86F5B] dark:bg-[#E86F5B]/10'
                          : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between">
                        <span className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {lvl.level}
                        </span>
                        <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {lvl.entryCount.toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? lvl.titleKo : lvl.titleEn}
                      </p>
                      <p className="mt-0.5 font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? `누적 ${lvl.cumulativeCount.toLocaleString()}` : `Cumul. ${lvl.cumulativeCount.toLocaleString()}`}
                      </p>
                    </button>
                  );
                })}
              </div>

              {loadingLevel && (
                <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.common.loading}</p>
              )}

              {/* Units Accordion */}
              {currentLevelData && (
                <div className="space-y-3">
                  {currentLevelData.units.map((unit) => {
                    const isOpen = expandedUnitId === unit.id;
                    const completedInUnit = unit.lessons.filter(
                      (l) => currentProgress(l, progressByLesson.get(l.id))?.status === 'completed'
                    ).length;
                    return (
                      <div
                        key={unit.id}
                        className="overflow-hidden rounded-xl border border-[#E5E1D9] bg-white dark:border-[#2C313E] dark:bg-[#1A1D24]"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedUnitId(isOpen ? null : unit.id)}
                          className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-[#F9F8F6] dark:hover:bg-[#222630]"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {isOpen ? (
                              <ChevronDown className="h-4 w-4 shrink-0 text-[#5C5952]" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="h-4 w-4 shrink-0 text-[#5C5952]" aria-hidden="true" />
                            )}
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                                {unit.level} · {isKo ? unit.titleKo : unit.titleEn}
                              </p>
                              <p className="mt-0.5 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                                {isKo ? unit.descriptionKo : unit.descriptionEn}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 text-right font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            <div>
                              {completedInUnit} / {unit.lessons.length} {t.common.lessons}
                            </div>
                            <div>
                              {unit.actualEntries.toLocaleString()} {t.common.entries}
                            </div>
                          </div>
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#E5E1D9] bg-[#F9F8F6]/60 p-4 dark:border-[#2C313E] dark:bg-[#111318]/40">
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                              {unit.lessons.map((lesson) => {
                                const lp = currentProgress(lesson, progressByLesson.get(lesson.id));
                                const status = lp?.status || 'new';
                                const sampleEntries = lesson.entryIds
                                  .slice(0, 4)
                                  .map((id) => contentService.vocabById.get(id))
                                  .filter(Boolean) as LexicalEntry[];

                                return (
                                  <div
                                    key={lesson.id}
                                    ref={requestedLesson===lesson.id?lessonAnchor:undefined}
                                    className={`flex flex-col justify-between rounded-lg border bg-white p-4 dark:bg-[#1A1D24] ${requestedLesson===lesson.id?"border-[var(--appearance-accent)] ring-2 ring-[var(--appearance-accent)]":"border-[#E5E1D9] dark:border-[#2C313E]"}`}
                                  >
                                    <div>
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                                          L{lesson.lessonIndex} · {lesson.entryIds.length}{' '}
                                          {t.common.entries}
                                        </span>
                                        {status === 'completed' ? (
                                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2E7D5B] dark:text-[#4EA87E]">
                                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                            {t.academy.lessonCompleted}
                                          </span>
                                        ) : status === 'in-progress' ? (
                                          <span className="text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
                                            {t.academy.lessonInProgress}
                                          </span>
                                        ) : null}
                                      </div>

                                      <p className="mt-1 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                                        {isKo ? lesson.titleKo : lesson.titleEn}
                                      </p>

                                      {/* Preview canonical words */}
                                      {sampleEntries.length > 0 && (
                                        <div className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                                          {sampleEntries.map((entry) => (
                                            <button
                                              key={entry.id}
                                              type="button"
                                              onClick={() => setInspectedWordId(entry.id)}
                                              className="font-jp hover:text-[#C83E2B] hover:underline dark:hover:text-[#E86F5B]"
                                            >
                                              {entry.primaryForm}
                                            </button>
                                          ))}
                                        </div>
                                      )}
                                    </div>

                                    <button
                                      type="button"
                                      data-testid={`open-lesson-${lesson.id}`}
                                      onClick={async () => {
                                        await ensureLevelLoaded(lesson.level);
                                        launchStudy({
                                          mode: 'lesson',
                                          lessonId: lesson.id,
                                          titleEn: `${lesson.level} · ${lesson.titleEn}`,
                                          titleKo: `${lesson.level} · ${lesson.titleKo}`,
                                          entityType: 'lexeme',
                                          entryIds: lesson.entryIds,
                                        });
                                      }}
                                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#27496D] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
                                    >
                                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                      {status === 'completed'
                                        ? t.academy.repeatLesson
                                        : t.academy.openLesson}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 2. Semantic Domains / Estimated JLPT / Frequency / Thematic Views */}
          {(vocabView === 'domains' || vocabView === 'jlpt' || vocabView === 'frequency' || vocabView === 'thematic') && (
            <div className="space-y-4">
              {vocabView === 'domains' && intelligence && (
                <div className="flex flex-wrap gap-2">
                  {intelligence.semanticDomains.map((dom) => (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => setSelectedDomain(dom.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                        selectedDomain === dom.id
                          ? 'bg-[#C83E2B] text-white'
                          : 'border border-[#E5E1D9] bg-white text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                      }`}
                    >
                      {isKo ? dom.labelKo : dom.labelEn}{' '}
                      <span className="font-mono-nums opacity-75">({dom.count})</span>
                    </button>
                  ))}
                </div>
              )}

              {vocabView === 'jlpt' && (
                <>
                  <p className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-4 py-2.5 text-xs text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]">
                    {t.academy.jlptDisclaimer}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {JLPT_LEVELS.map((jlpt) => (
                      <button
                        key={jlpt}
                        type="button"
                        onClick={() => setSelectedJlpt(jlpt)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium ${
                          selectedJlpt === jlpt
                            ? 'bg-[#C83E2B] text-white'
                            : 'border border-[#E5E1D9] bg-white text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                        }`}
                      >
                        {jlpt}{' '}
                        <span className="font-mono-nums text-xs opacity-80">
                          ({curriculum?.jlptCounts?.[jlpt]?.toLocaleString() || '—'})
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {vocabView === 'frequency' && (
                <div className="flex flex-wrap gap-2">
                  {FREQ_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedFreq(tier.id)}
                      className={`rounded-lg px-3.5 py-2 text-sm font-medium ${
                        selectedFreq === tier.id
                          ? 'bg-[#C83E2B] text-white'
                          : 'border border-[#E5E1D9] bg-white text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                      }`}
                    >
                      {isKo ? tier.ko : tier.en}
                    </button>
                  ))}
                </div>
              )}

              {vocabView === 'thematic' && curriculum && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTopic('all')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      selectedTopic === 'all'
                        ? 'bg-[#C83E2B] text-white'
                        : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                    }`}
                  >
                    {t.common.all}
                  </button>
                  {curriculum.topics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                        selectedTopic === topic.id
                          ? 'bg-[#C83E2B] text-white'
                          : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                      }`}
                    >
                      {isKo ? topic.labelKo : topic.labelEn}{' '}
                      <span className="font-mono-nums opacity-75">({topic.count})</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {loadingLevel
                    ? t.common.loading
                    : `${filteredAltVocab.length.toLocaleString()} ${t.common.entries}`}
                </p>
                <button
                  type="button"
                  disabled={!allVocabLoaded||filteredAltVocab.length === 0}
                  onClick={() =>
                    startVocabSliceStudy(
                      filteredAltVocab,
                      `Targeted Practice (${vocabView.toUpperCase()})`,
                      `맞춤 어휘 연습 (${vocabView.toUpperCase()})`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] disabled:opacity-45 dark:bg-[#6B9FD4] dark:text-[#111318]"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {isKo ? '상위 12개 어휘 연습 시작' : 'Practice First 12 Words'}
                </button>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAltVocab.slice(0, 60).map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setInspectedWordId(entry.id)}
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#E5E1D9] bg-white p-3.5 text-left transition-colors hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]"
                  >
                    <div className="min-w-0">
                      <p className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {entry.primaryForm}{' '}
                        {entry.primaryReading !== entry.primaryForm && (
                          <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                            {entry.primaryReading}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo
                          ? entry.senses[entry.instructionSense??0]?.ko?.slice(0, 2).join(', ') || entry.senses[entry.instructionSense??0]?.en?.slice(0, 2).join(', ')
                          : entry.senses[entry.instructionSense??0]?.en?.slice(0, 2).join(', ')}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {entry.level} · {entry.jlptEstimate || '—'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Personal Decks View */}
          {vocabView === 'personal' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {personalDecks.map((deck) => (
                <div
                  key={deck.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                >
                  <div>
                    <p className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {deck.name}
                    </p>
                    {deck.description && (
                      <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {deck.description}
                      </p>
                    )}
                    <p className="mt-2 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {deck.itemIds.length} {t.common.entries}
                    </p>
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
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] disabled:opacity-45 dark:bg-[#6B9FD4] dark:text-[#111318]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {deck.itemIds.length > 0
                      ? t.common.start
                      : isKo
                        ? '사전·읽기에서 단어를 추가하세요'
                        : 'Add words from Dictionary or Reader'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== INDEPENDENT KANJI ACADEMY (ALL 2,136 JŌYŌ) ==================== */}
      {subTab === 'kanji' && (
        <div className="space-y-6">
          {/* Editorial Kanji Academy Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E5E1D9] bg-[#1C1B19] text-white dark:border-[#2C313E]">
            <img
              src={KANJI_BANNER}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#E5DFD3]">
                  {isKo ? '공식 상용한자 전수 수록 · 2,136자 · KanjiVG 필순' : 'Exact 2,136 Official Jōyō Kanji · 100% KanjiVG Strokes'}
                </p>
                <h1 className="mt-1 font-display text-2xl font-semibold text-white">
                  {t.academy.kanjiTab}
                </h1>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#E5E1D9]">
                  {t.academy.handwritingDisabledNote}
                </p>
              </div>
              <button
                type="button"
                onClick={startKanjiDrill}
                data-testid="start-kanji-drill-btn"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C83E2B] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#AE3120]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t.academy.kanjiStudyQuiz}
              </button>
            </div>
          </div>

          <button type="button" className="rounded-xl border px-4 py-3 font-semibold" style={{background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'}} onClick={()=>openPracticeLab('active-kanji')}>{isKo?'한자 표기 능동 회상':preferences.uiLanguage==='de'?'Aktiver Kanji-Abruf':'Active kanji recall'}</button>
          {/* Search & View Mode Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['band', t.academy.kanjiBandView],
                  ['grade', t.academy.kanjiGradeView],
                  ['strokes', t.academy.kanjiRadicalView],
                  ['phonetic', isKo ? '형성자 성부' : 'Phonetic Families'],
                  ['twins', isKo ? '유사 한자 랩' : 'Visual Twins'],
                  ['stroke-quiz', isKo ? '필순 쓰기 퀴즈' : 'Stroke Quiz'],
                ] as [KanjiFilterMode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  data-testid={`kanji-tab-${m}`}
                  onClick={() => setKanjiMode(m)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap ${
                    kanjiMode === m
                      ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                      : 'border border-[#E5E1D9] bg-white text-[#5C5952] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {(kanjiMode === 'band' || kanjiMode === 'grade' || kanjiMode === 'strokes') && (
              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={kanjiQuery}
                  onChange={(e) => setKanjiQuery(e.target.value)}
                  placeholder={
                    isKo ? '한자, 뜻, 훈독/음독, 한국 한자음, 부수 검색...' : 'Search kanji, meaning, reading, Hangul, component...'
                  }
                  className="w-full rounded-lg border border-[#E5E1D9] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1B19] placeholder:text-[#5C5952] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                />
              </div>
            )}
          </div>

          {kanjiMode === 'phonetic' && <KeiseiPhoneticExplorer />}
          {kanjiMode === 'twins' && <VisualTwinsLab />}
          {kanjiMode === 'stroke-quiz' && <StrokeRecallQuizPanel />}

          {/* Secondary Filter Strip */}
          {!kanjiQuery.trim() && kanjiMode === 'band' && (
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((band) => {
                const count = kanjiList.filter((k) => k.band === band).length;
                return (
                  <button
                    key={band}
                    type="button"
                    onClick={() => {
                      setSelectedKanjiBand(band);
                      updatePreferences({ selectedKanjiBand: band });
                    }}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${
                      selectedKanjiBand === band
                        ? 'bg-[#C83E2B] text-white'
                        : 'border border-[#E5E1D9] bg-white text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                    }`}
                  >
                    {band} <span className="font-mono-nums text-xs opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          )}

          {!kanjiQuery.trim() && kanjiMode === 'grade' && (
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 8].map((g) => {
                const count = kanjiList.filter((k) => k.grade === g).length;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSelectedGrade(g)}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${
                      selectedGrade === g
                        ? 'bg-[#C83E2B] text-white'
                        : 'border border-[#E5E1D9] bg-white text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                    }`}
                  >
                    {g === 8
                      ? isKo
                        ? '중·고교 상용'
                        : 'Secondary Jōyō'
                      : isKo
                        ? `소학교 ${g}학년`
                        : `Grade ${g}`}{' '}
                    <span className="font-mono-nums text-xs opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          )}

          {!kanjiQuery.trim() && kanjiMode === 'strokes' && (
            <div className="flex flex-wrap gap-2">
              {(['all', '1-6', '7-11', '12-16', '17+'] as const).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setStrokeFilter(range)}
                  className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${
                    strokeFilter === range
                      ? 'bg-[#C83E2B] text-white'
                      : 'border border-[#E5E1D9] bg-white text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                  }`}
                >
                  {range === 'all' ? t.common.all : `${range} ${isKo ? '획' : 'strokes'}`}
                </button>
              ))}
            </div>
          )}

          {(kanjiMode === 'band' || kanjiMode === 'grade' || kanjiMode === 'strokes') && (
            <>
              {/* Kanji Grid */}
              <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <span className="font-mono-nums">
                  {filteredKanji.length.toLocaleString()} {t.common.kanji}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                  {isKo ? '한자를 클릭하면 성부 패밀리, 유사 한자 대조, 필순 검증 쓰기실이 열립니다.' : 'Click any kanji for Keisei sound family, Visual Twins diff, and Guided Stroke Check.'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-9">
                {kanjiSlice.map((k) => {
                  const st = entityStatusMap.get(k.id);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      data-testid={`kanji-tile-${k.literal}`}
                      onClick={() => setInspectedKanjiLiteral(k.literal)}
                      className={`group flex flex-col items-center rounded-xl border p-2.5 text-center transition-colors hover:border-[#C83E2B] dark:hover:border-[#E86F5B] ${
                        st === 'established'
                          ? 'border-[#2E7D5B]/50 bg-[#2E7D5B]/5 dark:bg-[#4EA87E]/10'
                          : st === 'learning'
                            ? 'border-[#27496D]/50 bg-[#27496D]/5 dark:bg-[#6B9FD4]/10'
                            : 'border-[#E5E1D9] bg-white dark:border-[#2C313E] dark:bg-[#1A1D24]'
                      }`}
                    >
                      <span className="font-jp text-2xl font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                        {k.literal}
                      </span>
                      <span className="mt-1 line-clamp-1 w-full text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo
                          ? k.meaningsKo[0] || k.koreanHangul[0] || k.meaningsEn[0]
                          : k.meaningsEn[0]}
                      </span>
                      {preferences.hanjaBridgeEnabled && k.koreanHangul[0] && (
                        <span className="mt-0.5 text-[10px] font-medium text-[#27496D] dark:text-[#6B9FD4]">
                          {k.koreanHangul[0]}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Pagination */}
              {kanjiTotalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    disabled={kanjiPage === 0}
                    onClick={() => setKanjiPage((p) => Math.max(0, p - 1))}
                    className="rounded-lg border border-[#E5E1D9] px-3.5 py-1.5 text-xs font-medium text-[#1C1B19] disabled:opacity-40 dark:border-[#2C313E] dark:text-[#F2F0EC]"
                  >
                    {t.common.back}
                  </button>
                  <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {kanjiPage + 1} / {kanjiTotalPages}
                  </span>
                  <button
                    type="button"
                    disabled={kanjiPage + 1 >= kanjiTotalPages}
                    onClick={() => setKanjiPage((p) => Math.min(kanjiTotalPages - 1, p + 1))}
                    className="rounded-lg border border-[#E5E1D9] px-3.5 py-1.5 text-xs font-medium text-[#1C1B19] disabled:opacity-40 dark:border-[#2C313E] dark:text-[#F2F0EC]"
                  >
                    {t.common.next}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ==================== V3 WORD FAMILY EXPLORER ==================== */}
      {subTab === 'families' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <GitBranch className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                {isKo ? '어휘 가족·형태·의미 관계 탐색기' : 'Word Family & Lexical Connection Explorer'}
              </h2>
              <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '실제 어원·한자 접사·유의/반의 관계와 단순 동음이의어·도메인 인접을 명확히 구분해 보여줍니다.'
                  : 'Distinguishes true morphological, kanji-affix, and curated semantic links from incidental homophone overlaps.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={familyQuery}
                onChange={(e) => {
                  setFamilyQuery(e.target.value);
                  setFamilyRootId(null);
                }}
                placeholder={isKo ? '기준 어휘 검색 (예: 学校, 食べる, 経済)...' : 'Focus lexeme (e.g. 学校, 食べる, 経済)...'}
                className="w-64 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              />
            </div>
          </div>

          {wordFamilyGraph && (
            <div className="space-y-5">
              {/* Root Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#27496D]/40 bg-white p-5 dark:border-[#6B9FD4]/40 dark:bg-[#1A1D24]">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span lang="ja" className="font-jp text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {wordFamilyGraph.root.primaryForm}
                    </span>
                    <span lang="ja" className="font-jp text-base text-[#5C5952] dark:text-[#A4A9B4]">
                      {wordFamilyGraph.root.primaryReading}
                    </span>
                    <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {wordFamilyGraph.root.level}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? wordFamilyGraph.root.senses[0]?.ko.slice(0, 3).join(', ') || wordFamilyGraph.root.senses[0]?.en.slice(0, 3).join('; ')
                      : wordFamilyGraph.root.senses[0]?.en.slice(0, 3).join('; ')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectedWordId(wordFamilyGraph.root.id)}
                    className="rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC]"
                  >
                    {isKo ? '상세 보기' : 'Inspect'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const ids = [
                        wordFamilyGraph.root.id,
                        ...wordFamilyGraph.curatedRelations.slice(0, 4).map((m) => m.entry.id),
                        ...wordFamilyGraph.affixFamily.slice(0, 5).map((m) => m.entry.id),
                      ];
                      launchStudy({
                        mode: 'free-practice',
                        titleEn: `Word Family: ${wordFamilyGraph.root.primaryForm}`,
                        titleKo: `어휘 가족 연습: ${wordFamilyGraph.root.primaryForm}`,
                        entityType: 'lexeme',
                        entryIds: Array.from(new Set(ids)),
                      });
                    }}
                    className="rounded-lg bg-[#C83E2B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#AE3120]"
                  >
                    {isKo ? '가족 어휘 함께 연습' : 'Practice Family'}
                  </button>
                </div>
              </div>

              {(
                [
                  [
                    isKo ? '큐레이션 언어 관계 (유의·반의·자타동사·문체)' : 'Curated Linguistic Relations',
                    wordFamilyGraph.curatedRelations,
                  ],
                  [
                    isKo ? '공통 앞·뒤 한자 접사 가족' : 'Morphological Kanji Affix Family',
                    wordFamilyGraph.affixFamily,
                  ],
                  [
                    isKo ? '공통 한자 복합어' : 'Shared-Kanji Compounds',
                    wordFamilyGraph.sharedKanjiCompounds,
                  ],
                  [
                    isKo ? '동음이의어 (우연한 발음 중복 — 어원 무관)' : 'Homophones (Incidental Reading Overlap)',
                    wordFamilyGraph.homophones,
                  ],
                  [
                    isKo ? '동일 의미 영역 이웃' : 'Same-Domain Semantic Neighbors',
                    wordFamilyGraph.semanticNeighbors,
                  ],
                ] as [string, typeof wordFamilyGraph.affixFamily][]
              ).map(([heading, members]) =>
                members.length === 0 ? null : (
                  <div key={heading} className="space-y-2.5">
                    <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {heading}{' '}
                      <span className="font-mono-nums text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                        ({members.length})
                      </span>
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((m) => (
                        <div
                          key={`${heading}-${m.entry.id}`}
                          className="flex flex-col justify-between rounded-lg border border-[#E5E1D9] bg-white p-3.5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => setFamilyRootId(m.entry.id)}
                                className="font-jp text-base font-semibold text-[#1C1B19] hover:text-[#C83E2B] dark:text-[#F2F0EC]"
                              >
                                {m.entry.primaryForm}{' '}
                                <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                                  {m.entry.primaryReading}
                                </span>
                              </button>
                              <span className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                                {m.knowledgeState}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                              {isKo
                                ? m.entry.senses[m.entry.instructionSense??0]?.ko[0] || m.entry.senses[m.entry.instructionSense??0]?.en[0]
                                : m.entry.senses[m.entry.instructionSense??0]?.en[0]}
                            </p>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-[#27496D] dark:text-[#6B9FD4]">
                            <span className="truncate">{isKo ? m.relationLabelKo : m.relationLabelEn}</span>
                            <button
                              type="button"
                              onClick={() => setInspectedWordId(m.entry.id)}
                              className="shrink-0 hover:underline"
                            >
                              {isKo ? '상세' : 'Details'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== V3 ATTESTED COMPOUND BUILDER & INFERENCE LAB ==================== */}
      {subTab === 'compounds' && (
        <div className="space-y-6">
          {/* Attested Compound Builder */}
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  <Layers className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                  {isKo ? '실제 한자 복합어 조합 탐색기' : 'Attested Kanji Compound Explorer'}
                </h2>
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '선택한 한자 1~2자가 실제로 함께 쓰이는 정규 어휘만 검색합니다(가상 복합어를 생성하지 않습니다).'
                    : 'Explores only genuine attested Japanese compounds containing your chosen kanji — never fabricates unattested compounds.'}
                </p>
              </div>
              {attestedCompounds.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    launchStudy({
                      mode: 'free-practice',
                      titleEn: `Compounds: ${compoundKanjiInput.join(' + ')}`,
                      titleKo: `복합어 연습: ${compoundKanjiInput.join(' + ')}`,
                      entityType: 'lexeme',
                      entryIds: attestedCompounds.slice(0, 12).map((c) => c.entry.id),
                    })
                  }
                  className="rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E3A57]"
                >
                  {isKo ? '검색된 복합어 연습' : 'Practice Results'}
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {['学', '生', '日', '本', '人', '電', '車', '食', '会', '社', '心', '手', '気', '水', '大', '新', '高', '国'].map(
                (k) => {
                  const active = compoundKanjiInput.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() =>
                        setCompoundKanjiInput((prev) =>
                          prev.includes(k)
                            ? prev.filter((x) => x !== k)
                            : prev.length >= 2
                              ? [prev[1], k]
                              : [...prev, k]
                        )
                      }
                      className={`font-jp h-9 w-9 rounded-lg border text-base font-semibold transition-colors ${
                        active
                          ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
                          : 'border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
                      }`}
                    >
                      {k}
                    </button>
                  );
                }
              )}
              <input
                type="text"
                value={compoundSearch}
                onChange={(e) => {
                  const val = e.target.value;
                  setCompoundSearch(val);
                  const kanjis = Array.from(val).filter((ch) => /[\u4e00-\u9faf]/.test(ch));
                  if (kanjis.length > 0) setCompoundKanjiInput(kanjis.slice(0, 2));
                }}
                placeholder={isKo ? '직접 한자 입력 (1~2자)' : 'Type 1–2 kanji...'}
                className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-1.5 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              />
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {attestedCompounds.slice(0, 18).map((c) => (
                <button
                  key={c.entry.id}
                  type="button"
                  onClick={() => setInspectedWordId(c.entry.id)}
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 text-left hover:border-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  <div className="min-w-0">
                    <p lang="ja" className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {c.entry.primaryForm}{' '}
                      <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                        {c.entry.primaryReading}
                      </span>
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? c.entry.senses[c.entry.instructionSense??0]?.ko[0] || c.entry.senses[c.entry.instructionSense??0]?.en[0] : c.entry.senses[c.entry.instructionSense??0]?.en[0]}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {c.entry.level} · {c.knowledgeState}
                  </span>
                </button>
              ))}
              {attestedCompounds.length === 0 && (
                <p className="col-span-full text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '선택한 한자 조합의 실제 복합어가 없습니다. 다른 한자를 선택해 보세요.'
                    : 'No attested compounds match this exact kanji combination in the loaded curriculum.'}
                </p>
              )}
            </div>
          </div>

          {/* Attested Compound Meaning Inference Lab */}
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '한자 복합어 의미 추론 연습 (FSRS 분리)' : 'Compound Meaning Inference Lab (Non-Scheduled)'}
                </h3>
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '구성 한자의 뜻·한자음을 바탕으로 실제 복합어 뜻을 추론해 보세요. 추론 정답은 FSRS 장기 기억 정착과 별도로 기록됩니다.'
                    : 'Infer real compound meanings from constituent kanji cues. Inference accuracy is tracked separately from FSRS independent recall.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInferenceAnswers({});
                  setInferenceSeed((s) => s + 1);
                }}
                className="rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC]"
              >
                {isKo ? '새 문제 세트' : 'New Set'}
              </button>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {compoundInferenceQuestions.map((q, idx) => {
                const picked = inferenceAnswers[idx];
                const isCorrect = picked === q.correctLexemeId;
                return (
                  <div
                    key={q.entry.id}
                    className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span lang="ja" className="font-jp text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {q.entry.primaryForm}
                      </span>
                      <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {q.constituents
                          .map((c) => `${c.literal}(${isKo ? c.meaningsKo[0] || c.koreanHangul[0] : c.meaningsEn[0]})`)
                          .join(' + ')}
                      </span>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      {q.options.map((opt) => {
                        const chosen = picked === opt.lexemeId;
                        const right = opt.lexemeId === q.correctLexemeId;
                        return (
                          <button
                            key={opt.lexemeId}
                            type="button"
                            disabled={Boolean(picked)}
                            onClick={() => setInferenceAnswers((prev) => ({ ...prev, [idx]: opt.lexemeId }))}
                            className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                              picked
                                ? right
                                  ? 'border-[#2E7D5B] bg-[#2E7D5B]/10 font-semibold text-[#2E7D5B] dark:text-[#4EA87E]'
                                  : chosen
                                    ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]'
                                    : 'border-[#E5E1D9] bg-white opacity-60 dark:border-[#2C313E] dark:bg-[#1A1D24]'
                                : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                            }`}
                          >
                            {isKo ? opt.meaningKo : opt.meaningEn}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className={isCorrect ? 'text-[#2E7D5B] dark:text-[#4EA87E]' : 'text-[#C83E2B]'}>
                          {isCorrect
                            ? isKo
                              ? `추론 성공 (${q.entry.primaryReading})`
                              : `Inferred (${q.entry.primaryReading})`
                            : isKo
                              ? `정답: ${q.entry.primaryReading}`
                              : `Reading: ${q.entry.primaryReading}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInspectedWordId(q.entry.id)}
                          className="text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                        >
                          {isKo ? '상세·학습' : 'Inspect'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== V3 RAPID FAMILIARITY TRIAGE ==================== */}
      {subTab === 'triage' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? `빠른 어휘 인지도 점검 (${selectedLevel})` : `Rapid Familiarity Check (${selectedLevel})`}
                </h2>
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '이미 아는 어휘를 빠르게 분류해 추천을 정밀화하세요. 자가 점검만으로 FSRS 정착 상태가 조작되지 않으며, "알고 있음" 항목은 간단한 확인 퀴즈 후보로 표시됩니다.'
                    : 'Quickly triage your familiarity to personalize recommendations. Self-assessment never fabricates FSRS mastery; known claims are flagged for optional brief verification.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setSelectedLevel(lvl);
                      setTriageOffset(0);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                      selectedLevel === lvl
                        ? 'bg-[#C83E2B] text-white'
                        : 'border border-[#E5E1D9] text-[#5C5952] dark:border-[#2C313E] dark:text-[#A4A9B4]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {triagePool.map((entry) => {
                const currentFam = preferences.familiarityMap?.[entry.id]?.level;
                const famOptions: [FamiliarityLevel, string, string][] = [
                  ['unknown', 'Unknown', '모름'],
                  ['seen-before', 'Seen', '본 적 있음'],
                  ['recognize-in-context', 'Context', '문맥 인지'],
                  ['know-passively', 'Passive', '수용 앎'],
                  ['can-use-actively', 'Active', '능동 사용'],
                  ['ignore', 'Ignore', '제외'],
                ];
                return (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-4 py-3 dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    <button
                      type="button"
                      onClick={() => setInspectedWordId(entry.id)}
                      className="text-left"
                    >
                      <span lang="ja" className="font-jp text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {entry.primaryForm}
                      </span>{' '}
                      <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {entry.primaryReading}
                      </span>
                      <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? entry.senses[entry.instructionSense??0]?.ko[0] || entry.senses[entry.instructionSense??0]?.en[0] : entry.senses[entry.instructionSense??0]?.en[0]}
                      </div>
                    </button>
                    <div className="flex flex-wrap gap-1.5">
                      {famOptions.map(([lvl, enL, koL]) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => recordFamiliarityCheck(entry.id, lvl)}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            currentFam === lvl
                              ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                              : 'border border-[#E5E1D9] bg-white text-[#5C5952] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                          }`}
                        >
                          {isKo ? koL : enL}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                disabled={triageOffset === 0}
                onClick={() => setTriageOffset((o) => Math.max(0, o - 12))}
                className="rounded-lg border border-[#E5E1D9] px-3.5 py-1.5 text-xs font-medium text-[#1C1B19] disabled:opacity-40 dark:border-[#2C313E] dark:text-[#F2F0EC]"
              >
                {t.common.back}
              </button>
              <button
                type="button"
                onClick={() => setTriageOffset((o) => o + 12)}
                className="rounded-lg bg-[#27496D] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#1E3A57]"
              >
                {isKo ? '다음 12개 어휘' : 'Next 12 Words'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== V4 SPECIALIZED JAPANESE SYSTEMS ==================== */}
      {subTab === 'counters' && (
        v4Specialized ? (
          <CounterAcademyPanel
            isKo={isKo}
            counters={v4Specialized.counters}
            onInspectWord={(id) => setInspectedWordId(id)}
          />
        ) : (
          <PackLoadNotice status={specializedLoad} lang={preferences.uiLanguage} label="Specialized learning material|특화 학습 자료|Spezialisierte Lerninhalte"/>
        )
      )}

      {subTab === 'mimetics' && (
        v4Specialized ? (
          <MimeticsIdiomsPanel
            isKo={isKo}
            mimetics={v4Specialized.mimetics}
            idioms={v4Specialized.idioms}
            onInspectWord={(id) => setInspectedWordId(id)}
          />
        ) : (
          <PackLoadNotice status={specializedLoad} lang={preferences.uiLanguage} label="Specialized learning material|특화 학습 자료|Spezialisierte Lerninhalte"/>
        )
      )}

      {subTab === 'affixes' && (
        v4Specialized ? (
          <ProductiveAffixesPanel
            isKo={isKo}
            affixes={v4Specialized.affixes}
            onInspectWord={(id) => setInspectedWordId(id)}
          />
        ) : (
          <PackLoadNotice status={specializedLoad} lang={preferences.uiLanguage} label="Specialized learning material|특화 학습 자료|Spezialisierte Lerninhalte"/>
        )
      )}
    </div>
  );
};
