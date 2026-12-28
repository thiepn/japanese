import {PackLoadNotice,useRetryablePack} from '../components/PackLoadNotice';
import { ContextVocabularyStudio } from "../components/ContextVocabularyStudio";
import { PracticeSprint } from "../components/PracticeSprint";
import { RecoverySprint } from "../components/RecoverySprint";
import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Gamepad2,
  Headphones,
  Languages,
  PauseCircle,
  Play,
  RotateCcw,
  Search,
  Sliders,
  Square,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  CEFRLevel,
  KanjiEntry,
  LexicalEntry,
  SituationScenarioId,
} from '../types/content';
import type { AssessmentRecord, GameResultRecord, TargetAbility } from '../types/learner';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import { audioService } from '../services/audioService';
import { toLocalDateString } from '../engine/fsrsEngine';
import {
  buildRehabilitationPlans,
  computeKnowledgeMap,
  simulateReviewWorkload,
} from '../engine/lexicalIntelligence';
import { AudioButton } from '../components/AudioButton';
import { BranchingScenarioPlayer } from '../components/v4/BranchingScenarioPlayer';
import { V4FluencyStudio } from '../components/v4/V4FluencyStudio';
import { MoraPitchLabPanel } from '../components/v4/MoraPitchLabPanel';
import { V4CollocationExplorer } from '../components/v4/V4CollocationExplorer';
import { ReviewHeatmap } from '../components/qol/ReviewHeatmap';
import {
  ActiveLeechRescueWorkshop,
  SentenceScrambleLab,
  TransitivityPairLab,
} from '../components/retention/VocabRetentionLabs';

type PracticeSubTab =
  | 'sprint'
  | 'context'
  | 'active-kanji'
  | 'collocations'
  | 'scramble'
  | 'transitivity'
  | 'leech'
  | 'scenarios'
  | 'fluency'
  | 'listening'
  | 'hanja'
  | 'games'
  | 'assessments'
  | 'analytics';

interface GameQuestion {
  prompt: string;
  subPrompt?: string;
  audioText?: string;
  audioReading?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface GameSpec {
  id: string;
  titleEn: string;
  titleKo: string;
  descEn: string;
  descKo: string;
  focus: string;
}

const SCENARIO_LABELS: Record<SituationScenarioId, { en: string; ko: string }> = {
  travel: { en: 'Travel & Transit', ko: '여행·교통' },
  dining: { en: 'Dining & Cafes', ko: '식당·카페' },
  shopping: { en: 'Shopping', ko: '쇼핑·계산' },
  directions: { en: 'Directions', ko: '길 안내' },
  healthcare: { en: 'Healthcare', ko: '병원·약국' },
  university: { en: 'University', ko: '대학·수업' },
  workplace: { en: 'Workplace', ko: '직장·비즈니스' },
  'polite-requests': { en: 'Polite Requests', ko: '정중한 부탁' },
  opinions: { en: 'Opinions & Nuance', ko: '의견·동의' },
  'social-interaction': { en: 'Social Interaction', ko: '일상 교류' },
  emergencies: { en: 'Emergencies', ko: '긴급 상황' },
  'daily-routines': { en: 'Daily Routines', ko: '생활 습관' },
};

const GAMES_CATALOG: GameSpec[] = [
  { id: 'recall-challenge', titleEn: 'Recall Challenge', titleKo: '핵심 어휘 회상 챌린지', descEn: 'Match Japanese vocabulary with accurate English/Korean meanings.', descKo: '일본어 어휘의 정확한 의미를 빠르게 판별합니다.', focus: 'Vocabulary Meaning' },
  { id: 'word-matching', titleEn: 'Kanji–Reading Match', titleKo: '표기·독음 매칭', descEn: 'Pair kanji expressions with their exact kana readings.', descKo: '한자 표기와 정확한 가나 독음을 짝짓습니다.', focus: 'Reading Accuracy' },
  { id: 'sound-detective', titleEn: 'Sound Detective', titleKo: '청해 사운드 탐정', descEn: 'Listen to spoken Japanese and identify the right word.', descKo: '일본어 발음을 듣고 알맞은 어휘를 찾아냅니다.', focus: 'Listening' },
  { id: 'confusion-challenge', titleEn: 'Nuance & Confusion Duel', titleKo: '유의어·혼동 대결', descEn: 'Distinguish close synonyms, transitivity pairs, and near-twins.', descKo: '비슷한 유의어와 자동사·타동사 짝을 정확히 구별합니다.', focus: 'Nuance' },
  { id: 'compound-builder', titleEn: 'Compound Builder', titleKo: '한자 복합어 조합', descEn: 'Infer compound meanings from constituent Jōyō kanji.', descKo: '구성 한자의 뜻을 조합해 복합어 의미를 맞춥니다.', focus: 'Kanji Compounds' },
  { id: 'context-puzzle', titleEn: 'Context Cloze Puzzle', titleKo: '문맥 빈칸 퍼즐', descEn: 'Choose the right word or sense in a curated Japanese context.', descKo: '문장에 알맞은 어휘와 문맥상 의미를 고릅니다.', focus: 'Context' },
  { id: 'collocation-challenge', titleEn: 'Collocation Match', titleKo: '연어(콜로케이션) 챌린지', descEn: 'Match natural Japanese verb-noun pairings and set phrases.', descKo: '자연스러운 일본어 연어 및 관용 결합을 익힙니다.', focus: 'Collocations' },
  { id: 'hanja-bridge-game', titleEn: 'Hanja Bridge Duel', titleKo: '한자 브리지 챌린지', descEn: 'Connect Japanese kanji with Korean Hanja readings and watch for false friends.', descKo: '일본 한자와 한국 한자음을 연결하고 가짜 동계어를 분별합니다.', focus: 'Hanja Bridge' },
  { id: 'kanji-detective', titleEn: 'Kanji Detective', titleKo: '상용한자 탐정', descEn: 'Identify Jōyō kanji from English/Korean meanings and radical hints.', descKo: '의미와 부수 힌트를 보고 알맞은 상용한자를 찾아냅니다.', focus: 'Jōyō Kanji' },
  { id: 'homophone-challenge', titleEn: 'Homophone Distinction', titleKo: '동음이의어 구별', descEn: 'Pick the correct kanji spelling for words sharing the same reading.', descKo: '같은 발음을 가진 동음이의어의 정확한 한자를 선택합니다.', focus: 'Homophones' },
  { id: 'word-hunt', titleEn: 'Reverse Word Hunt', titleKo: '역방향 어휘 탐색', descEn: 'Given a meaning, hunt down the natural Japanese word.', descKo: '제시된 뜻을 보고 정확한 일본어 단어를 찾아냅니다.', focus: 'Active Recall' },
  { id: 'practical-travel', titleEn: 'Practical Travel Sprint', titleKo: '실전 일본 여행 챌린지', descEn: 'Everyday dining, transit, and polite request expressions.', descKo: '식당, 교통, 정중한 요청 등 실전 여행 표현을 점검합니다.', focus: 'Practical Japanese' },
];

const UNSEEN_COMPOUND_CHALLENGES = [
  {
    compound: '図書館',
    reading: 'としょかん',
    kanji: ['図 (diagram/plan)', '書 (write/book)', '館 (hall/building)'],
    questionEn: 'Using its constituent kanji, what is the likely meaning of 図書館?',
    questionKo: '구성 한자(図·書·館)를 바탕으로 図書館의 가장 자연스러운 뜻은?',
    optionsEn: ['Library', 'Bookstore', 'Printing press', 'Art museum'],
    optionsKo: ['도서관', '서점', '인쇄소', '미술관'],
    correctIndex: 0,
    isCounterexample: false,
    noteEn: 'Transparent Sino-Japanese compound: books (図書) + public building (館) = library (KR: 도서관).',
    noteKo: '투명한 한자 복합어: 도서(図書) + 관(館) = 도서관.',
  },
  {
    compound: '手紙',
    reading: 'てがみ',
    kanji: ['手 (hand)', '紙 (paper)'],
    questionEn: 'CAUTION (Counterexample): What does 手紙 actually mean in modern Japanese?',
    questionKo: '주의 (추론 예외 사례): 현대 일본어에서 手紙의 실제 뜻은?',
    optionsEn: ['A written letter', 'Toilet paper / tissue', 'Origami paper', 'Handkerchief'],
    optionsKo: ['편지', '화장지·휴지', '색종이', '손수건'],
    correctIndex: 0,
    isCounterexample: true,
    noteEn: 'Classic Japanese–Chinese/Korean false-friend counterexample: 手紙 means "letter" (편지), NOT toilet paper.',
    noteKo: '대표적인 추론 예외·가짜 동계어: 手(손)+紙(종이)이지만 일본어에서는 "편지"를 뜻합니다.',
  },
  {
    compound: '勉強',
    reading: 'べんきょう',
    kanji: ['勉 (exert/endeavor)', '強 (strong/force)'],
    questionEn: 'CAUTION (Korean Hanja Counterexample): What does 勉強 mean in Japanese?',
    questionKo: '주의 (한국어 한자 차이): 일본어 勉強의 핵심 의미는?',
    optionsEn: ['Study / learning', 'Forced labor', 'Physical strength', 'Hardship'],
    optionsKo: ['공부·학습', '강제 노동', '체력 단련', '억지로 강요함'],
    correctIndex: 0,
    isCounterexample: true,
    noteEn: 'Historically meant "making an effort", and evolved in modern Japanese to mean "study" (공부).',
    noteKo: '한국어 "면강(억지로 힘씀)"과 달리 현대 일본어에서는 일상적인 "공부"를 뜻합니다.',
  },
  {
    compound: '花火',
    reading: 'はなび',
    kanji: ['花 (flower)', '火 (fire)'],
    questionEn: 'What does the kun-yomi compound 花火 mean?',
    questionKo: '훈독 복합어 花(꽃) + 火(불) = 花火의 의미는?',
    optionsEn: ['Fireworks', 'Wildfire', 'Campfire', 'Flower lantern'],
    optionsKo: ['불꽃놀이', '산불', '모닥불', '연등'],
    correctIndex: 0,
    isCounterexample: false,
    noteEn: 'Poetic native compound with rendaku (ひ → び): fire-flowers = fireworks.',
    noteKo: '연탁(ひ→び)이 일어나는 고유어 복합어: 불꽃놀이.',
  },
  {
    compound: '大丈夫',
    reading: 'だいじょうぶ',
    kanji: ['大 (big)', '丈 (height/stature)', '夫 (man/husband)'],
    questionEn: 'CAUTION (Non-compositional): What does 大丈夫 mean in everyday Japanese?',
    questionKo: '주의 (비합성 의미): 일상 일본어에서 大丈夫의 뜻은?',
    optionsEn: ['All right / okay / safe', 'A great hero', 'Tall husband', 'Heavy furniture'],
    optionsKo: ['괜찮다 / 문제없다', '대장부 (훌륭한 사나이)', '키 큰 남편', '큰 가구'],
    correctIndex: 0,
    isCounterexample: true,
    noteEn: 'Korean 대장부 still means "great man", whereas Japanese 大丈夫 shifted to mean "safe / okay / no problem".',
    noteKo: '한국어 "대장부"와 달리 일본어에서는 "괜찮다, 문제없다"로 의미가 완전히 전환된 대표 사례입니다.',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const PracticeView: React.FC = () => {
  const {
    t,
    preferences,
    analytics,
    kanjiList,
    relations,
    intelligence,
    memoryTargets,
    reviewEvents,
    confusions,
    assessments,
    gameResults,
    audioAvailable,
    audioStatus,
    loadedLevels,
    ensureLevelLoaded,
    recordGameResult,
    recordAssessmentResult,
    launchStudy,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    toggleTargetSuspend,
    updatePreferences,
    v4Collocations,
    v4Scenarios,
    v4Specialized,
    ensureV4Collocations,
    ensureV4Scenarios,
    ensureV4Specialized,
    markBranchingDone,
    toggleExpressionBookmark,
    practiceLabTarget,
    clearPracticeLabTarget,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const [subTab, setSubTab] = useState<PracticeSubTab>(()=>{const tab=new URLSearchParams(location.search).get('tab');return tab&&['sprint','context','active-kanji','collocations','scramble','transitivity','leech','scenarios','fluency','listening','hanja','games','assessments','analytics'].includes(tab)?tab as PracticeSubTab:'sprint'});
  useEffect(()=>{ const tab=new URLSearchParams(location.search).get("tab");
    if(tab && ['sprint','context','active-kanji','collocations','scramble','transitivity','leech','scenarios','fluency','listening','hanja','games','assessments','analytics'].includes(tab))setSubTab(tab as PracticeSubTab);
  },[location.search]);
  const [scrambleFocusId, setScrambleFocusId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!practiceLabTarget) return;
    const targetTab = practiceLabTarget.subTab as PracticeSubTab;
    setSubTab(targetTab);
    if (targetTab === 'scramble') {
      setScrambleFocusId(practiceLabTarget.focusLexemeId);
    }
    clearPracticeLabTarget();
  }, [practiceLabTarget, clearPracticeLabTarget]);

  // --- V3 Collocations & Situational Scenarios state ---
  const [collocSearch, setCollocSearch] = useState('');
  const [collocLevel, setCollocLevel] = useState<CEFRLevel | 'ALL'>('ALL');
  const [collocRegister, setCollocRegister] = useState<'ALL' | 'casual' | 'neutral' | 'polite' | 'formal'>('ALL');
  const [activeScenario, setActiveScenario] = useState<SituationScenarioId | 'ALL'>('ALL');

  // --- V3 Hands-Free Audio Practice state ---
  const [handsFreeRunning, setHandsFreeRunning] = useState(false);
  const [handsFreePauseSec, setHandsFreePauseSec] = useState(2.5);
  const [handsFreeRepeats, setHandsFreeRepeats] = useState(2);
  const [handsFreeAnswerLang, setHandsFreeAnswerLang] = useState<'en-US' | 'ko-KR'>(isKo ? 'ko-KR' : 'en-US');
  const [handsFreeActiveIdx, setHandsFreeActiveIdx] = useState<number | null>(null);
  const [handsFreePhase, setHandsFreePhase] = useState<'prompt' | 'answer' | 'example' | null>(null);
  const [handsFreePool, setHandsFreePool] = useState<LexicalEntry[]>([]);

  // --- V3 Hanja Lab state ---
  const [hanjaQuery, setHanjaQuery] = useState('');
  const [unseenIdx, setUnseenIdx] = useState(0);
  const [unseenPicked, setUnseenPicked] = useState<number | null>(null);

  // --- V3 Workload Forecaster sliders ---
  const [simDailyNew, setSimDailyNew] = useState(preferences.maxNewVocabPerDay || 10);
  const [simRetention, setSimRetention] = useState(preferences.desiredRetention || 0.9);

  // --- Game Runner State ---
  const [activeGame, setActiveGame] = useState<GameSpec | null>(null);
  const [gameDifficulty, setGameDifficulty] = useState<'relaxed' | 'standard'>('relaxed');
  const [gameQuestions, setGameQuestions] = useState<GameQuestion[]>([]);
  const [gameIdx, setGameIdx] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameCorrect, setGameCorrect] = useState(0);
  const [gamePicked, setGamePicked] = useState<number | null>(null);
  const [gameStartMs, setGameStartMs] = useState<number>(0);
  const [gameFinished, setGameFinished] = useState(false);
  const gameLaunchLock=React.useRef(false),gamePickedLock=React.useRef(false),gameSavingLock=React.useRef(false);
  const [gameBusy,setGameBusy]=useState(false);
  const [gameError,setGameError]=useState<string>('');

  // --- Placement / Diagnostic Assessment State ---
  const [activeAssessment, setActiveAssessment] = useState<{
    scope: AssessmentRecord['scope'];
    label: string;
    questions: {
      entityId: string;
      ability: TargetAbility;
      level?: CEFRLevel;
      prompt: string;
      sub?: string;
      options: string[];
      correctIndex: number;
    }[];
  } | null>(null);
  const [assessIdx, setAssessIdx] = useState(0);
  const [assessAnswers, setAssessAnswers] = useState<
    { correct: boolean; entityId: string; ability: TargetAbility; level?: CEFRLevel }[]
  >([]);
  const [assessDone, setAssessDone] = useState<AssessmentRecord | null>(null);

  // Stop hands-free audio cleanly on unmount or tab change
  useEffect(() => {
    return () => {
      audioService.stop();
    };
  }, []);

  useEffect(() => {
    if (subTab !== 'listening' && handsFreeRunning) {
      audioService.stop();
      setHandsFreeRunning(false);
      setHandsFreeActiveIdx(null);
      setHandsFreePhase(null);
    }
    if (subTab === 'scramble' || subTab === 'leech') {
      ensureLevelLoaded(preferences.selectedLevel).catch(() => {});
    }
  }, [subTab, handsFreeRunning, ensureV4Collocations, ensureV4Scenarios, ensureV4Specialized, ensureLevelLoaded, preferences.selectedLevel]);

  const collocationLoad=useRetryablePack(subTab==='collocations',!!v4Collocations,ensureV4Collocations);
  const scenarioLoad=useRetryablePack(subTab==='scenarios'||subTab==='fluency',!!v4Scenarios,ensureV4Scenarios);
  const moraLoad=useRetryablePack(subTab==='listening',!!v4Specialized,ensureV4Specialized);
  // Derived data
  const loadedVocab = useMemo(() => {
    void loadedLevels;
    return contentService.getAllLoadedVocab();
  }, [loadedLevels]);

  const filteredCollocations = useMemo(() => {
    const list = intelligence?.collocationCatalog || [];
    const q = collocSearch.trim().toLowerCase();
    return list
      .filter((c) => {
        if (collocLevel !== 'ALL' && c.level !== collocLevel) return false;
        if (collocRegister !== 'ALL' && c.register !== collocRegister) return false;
        if (q) {
          const hay = `${c.ja} ${c.reading || ''} ${c.headword} ${c.en} ${c.ko} ${c.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .slice(0, 60);
  }, [intelligence, collocSearch, collocLevel, collocRegister]);

  const filteredExpressions = useMemo(() => {
    const list = intelligence?.expressions || [];
    if (activeScenario === 'ALL') return list;
    return list.filter((e) => e.situation === activeScenario);
  }, [intelligence, activeScenario]);

  const hanjaSearchResults = useMemo(() => {
    const q = hanjaQuery.trim();
    const vocabMatches: LexicalEntry[] = [];
    const kanjiMatches: KanjiEntry[] = [];
    if (q) {
      const ql = q.toLowerCase();
      for (const v of loadedVocab) {
        const hl = v.hanjaLink;
        const match =
          (hl?.koreanWord && hl.koreanWord.includes(q)) ||
          (hl?.koreanReading && hl.koreanReading.includes(q)) ||
          (hl?.hanja && hl.hanja.includes(q)) ||
          v.primaryForm.includes(q) ||
          v.senses.some((s) => s.ko.some((k) => k.toLowerCase().includes(ql)));
        if (match) {
          vocabMatches.push(v);
          if (vocabMatches.length >= 24) break;
        }
      }
      for (const k of kanjiList) {
        if (
          k.literal === q ||
          k.koreanHangul.some((h) => h.includes(q)) ||
          k.meaningsKo.some((m) => m.includes(q))
        ) {
          kanjiMatches.push(k);
          if (kanjiMatches.length >= 16) break;
        }
      }
    }
    return { vocabMatches, kanjiMatches };
  }, [hanjaQuery, loadedVocab, kanjiList]);

  const falseFriendEntries = useMemo(() => {
    return loadedVocab
      .filter(
        (v) =>
          v.hanjaLink &&
          (v.hanjaLink.relation === 'false-friend' ||
            v.hanjaLink.relation === 'divergent-meaning' ||
            v.hanjaLink.relation === 'changed-meaning')
      )
      .slice(0, 24);
  }, [loadedVocab]);

  const rehabPlans = useMemo(() => {
    return buildRehabilitationPlans(memoryTargets, confusions, contentService.vocabById);
  }, [memoryTargets, confusions]);

  const knowledgeMap = useMemo(() => {
    return computeKnowledgeMap({
      vocab: loadedVocab,
      targets: memoryTargets,
      reviewEvents,
    });
  }, [loadedVocab, memoryTargets, reviewEvents]);

  const domainLabelMap = useMemo(() => {
    const m = new Map<string, { en: string; ko: string }>();
    for (const d of intelligence?.semanticDomains || []) {
      m.set(d.id, { en: d.labelEn, ko: d.labelKo });
    }
    return m;
  }, [intelligence]);

  const workloadForecast = useMemo(() => {
    return simulateReviewWorkload({
      targets: memoryTargets,
      dailyNewItems: simDailyNew,
      desiredRetention: simRetention,
      horizonDays: 30,
    });
  }, [memoryTargets, simDailyNew, simRetention]);

  const maxProjected = useMemo(
    () => Math.max(1, ...workloadForecast.days.map((d) => d.totalProjected)),
    [workloadForecast.days]
  );

  // Hands-free audio session starter
  const startHandsFree = async () => {
    if (!audioAvailable) return;
    const levelVocab = await ensureLevelLoaded(preferences.selectedLevel);
    const sample = shuffle(levelVocab).slice(0, 12);
    setHandsFreePool(sample);
    setHandsFreeRunning(true);
    setHandsFreeActiveIdx(0);
    setHandsFreePhase('prompt');

    const playbackItems = sample.map((v) => ({
      id: v.id,
      promptText: v.primaryReading || v.primaryForm,
      promptLang: 'ja-JP' as const,
      answerText:
        handsFreeAnswerLang === 'ko-KR'
          ? v.senses[v.instructionSense??0]?.ko?.[0] || v.senses[v.instructionSense??0]?.en?.[0] || ''
          : v.senses[v.instructionSense??0]?.en?.[0] || '',
      answerLang: handsFreeAnswerLang,
      exampleJa: v.examples.find(x=>!x.referenceOnly && x.senseIndex===(v.instructionSense??0))?.ja,
    }));

    await audioService.playHandsFreeSequence(playbackItems, {
      rate: preferences.audioSpeed,
      volume: preferences.audioVolume,
      pauseBetweenPromptAndAnswerMs: Math.round(handsFreePauseSec * 1000),
      pauseBetweenItemsMs: 1400,
      repeatJapaneseCount: handsFreeRepeats,
      onItemStart: (index, phase) => {
        setHandsFreeActiveIdx(index);
        setHandsFreePhase(phase);
      },
      onComplete: () => {
        setHandsFreeRunning(false);
        setHandsFreeActiveIdx(null);
        setHandsFreePhase(null);
      },
    });
  };

  const stopHandsFree = () => {
    audioService.stop();
    setHandsFreeRunning(false);
    setHandsFreeActiveIdx(null);
    setHandsFreePhase(null);
  };

  // ==================== GAMES ENGINE (PRESERVED + ENHANCED) ====================
  const buildGameQuestions = async (spec: GameSpec): Promise<GameQuestion[]> => {
    if(spec.id==='compound-builder'){
      return shuffle(UNSEEN_COMPOUND_CHALLENGES).map(item=>{
        const labels=isKo?item.optionsKo:item.optionsEn;
        const opts=shuffle(labels.map((label,index)=>({label,ok:index===item.correctIndex})));
        return {prompt:item.compound,subPrompt:item.kanji.join(' · '),audioText:item.compound,audioReading:item.reading,options:opts.map(x=>x.label),correctIndex:opts.findIndex(x=>x.ok),explanation:isKo?item.noteKo:item.noteEn};
      });
    }

    const levelVocab = await ensureLevelLoaded(preferences.selectedLevel);
    const pool: LexicalEntry[] = levelVocab.length >= 20 ? levelVocab : await ensureLevelLoaded('A1');
    const pickedVocab = shuffle(pool).slice(0, 8);

    const pickMeaning = (v: LexicalEntry) =>
      isKo ? v.senses[v.instructionSense??0]?.ko?.[0] || v.senses[v.instructionSense??0]?.en?.[0] || '—' : v.senses[v.instructionSense??0]?.en?.[0] || '—';

    if (spec.id === 'collocation-challenge' && intelligence && intelligence.collocationCatalog.length >= 8) {
      const sampled = shuffle(intelligence.collocationCatalog).slice(0, 6);
      return sampled.map((c) => {
        const distractors = shuffle(
          intelligence.collocationCatalog.filter((x) => x.id !== c.id && x.ja !== c.ja)
        ).slice(0, 3);
        const opts = shuffle([
          { label: isKo ? c.ko : c.en, ok: true },
          ...distractors.map((d) => ({ label: isKo ? d.ko : d.en, ok: false })),
        ]);
        return {
          prompt: c.ja,
          subPrompt: `${c.headword} · ${c.level} · ${c.register}`,
          audioText: c.ja,
          audioReading: c.reading,
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
          explanation: `${c.ja} = ${isKo ? c.ko : c.en}`,
        };
      });
    }

    if (spec.id === 'practical-travel') {
      const travelSituations=new Set(['travel','dining','shopping','directions','healthcare','emergencies','polite-requests','scn:conv-store','scn:cafe','scn:hotel-checkin','scn:izakaya','scn:restaurant-order','scn:clothing-shop','scn:clinic-visit','scn:pharmacy','scn:airport-checkin','scn:immigration','scn:train-transfer','scn:shinkansen','scn:directions','scn:taxi-ride','scn:sightseeing','scn:souvenirs','scn:lost-item']);
      const travel=(intelligence?.expressions??[]).filter(x=>travelSituations.has(x.situation));
      if(travel.length<2)return [];
      const sampled = shuffle(travel).slice(0, 6);
      return sampled.map((ex) => {
        const distractors = shuffle(travel.filter((x) => x.id !== ex.id)).slice(0, 3);
        const opts = shuffle([
          { label: ex.ja, ok: true },
          ...distractors.map((d) => ({ label: d.ja, ok: false })),
        ]);
        return {
          prompt: isKo ? ex.meaningKo : ex.meaningEn,
          subPrompt: `${isKo ? (SCENARIO_LABELS as Record<string, { en: string; ko: string }>)[ex.situation]?.ko || ex.situation : (SCENARIO_LABELS as Record<string, { en: string; ko: string }>)[ex.situation]?.en || ex.situation} · ${ex.register}`,
          audioText: ex.ja,
          audioReading: ex.reading,
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
          explanation: `${ex.ja} (${ex.reading}) — ${isKo ? ex.usageNoteKo : ex.usageNoteEn}`,
        };
      });
    }

    if (spec.id === 'confusion-challenge' || spec.id === 'homophone-challenge') {
      const relevant = relations.filter((r) =>
        spec.id === 'homophone-challenge'
          ? r.category === 'homophone'
          : true
      );
      const qs: GameQuestion[] = [];
      for (const g of shuffle(relevant)) {
        for (const item of g.items.slice(0, 2)) {
          const alternatives = spec.id==='homophone-challenge'
            ? g.items.filter(x=>x.form!==item.form&&x.reading.normalize('NFKC')===item.reading.normalize('NFKC'))
            : relations.flatMap(x=>x.items).filter(x=>x.form!==item.form);
          const distractors=shuffle(alternatives).slice(0,3);
          if(!distractors.length)continue;
          const opts = shuffle([
            { label: `${item.form} (${item.reading})`, ok: true },
            ...distractors.map((d) => ({ label: `${d.form} (${d.reading})`, ok: false })),
          ]);
          qs.push({
            prompt: isKo ? item.roleKo : item.roleEn,
            subPrompt: isKo ? g.titleKo : g.titleEn,
            audioText: item.form,
            audioReading: item.reading,
            options: opts.map((o) => o.label),
            correctIndex: opts.findIndex((o) => o.ok),
            explanation: `${item.form} (${item.reading}) — ${item.exampleJa}`,
          });
          if (qs.length >= 6) break;
        }
        if (qs.length >= 6) break;
      }
      if (spec.id==='homophone-challenge'||qs.length>=4) return qs;
    }

    if (spec.id === 'hanja-bridge-game' || spec.id === 'kanji-detective') {
      const bandKanji = kanjiList.filter((k) => k.band === preferences.selectedKanjiBand && k.koreanHangul.length > 0);
      const kPool: KanjiEntry[] = shuffle(bandKanji.length >= 10 ? bandKanji : kanjiList.slice(0, 200)).slice(0, 6);
      return kPool.map((k) => {
        const distractors = shuffle(kanjiList.filter((x) => x.literal !== k.literal && x.koreanHangul.length > 0)).slice(0, 3);
        if (spec.id === 'hanja-bridge-game') {
          const opts = shuffle([
            { label: `${k.koreanHangul[0]} (${k.meaningsKo[0] || k.meaningsEn[0]})`, ok: true },
            ...distractors.map((d) => ({
              label: `${d.koreanHangul[0]} (${d.meaningsKo[0] || d.meaningsEn[0]})`,
              ok: false,
            })),
          ]);
          return {
            prompt: k.literal,
            subPrompt: isKo ? '알맞은 한국 한자음과 뜻을 고르세요' : 'Select the matching Korean Hanja reading & core meaning',
            options: opts.map((o) => o.label),
            correctIndex: opts.findIndex((o) => o.ok),
            explanation: `${k.literal}: ${k.meaningsEn.slice(0, 2).join(', ')} · KR ${k.koreanHangul.join('/')}`,
          };
        }
        const opts = shuffle([
          { label: k.literal, ok: true },
          ...distractors.map((d) => ({ label: d.literal, ok: false })),
        ]);
        return {
          prompt: isKo ? k.meaningsKo.slice(0, 2).join(', ') || k.meaningsEn[0] : k.meaningsEn.slice(0, 2).join(', '),
          subPrompt: `${k.strokes} ${isKo ? '획' : 'strokes'} · ${k.components.slice(0, 3).join(' ')}`,
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
          explanation: `${k.literal} — On: ${k.onYomi.slice(0, 2).join(', ')} · Kun: ${k.kunYomi.slice(0, 2).join(', ')}`,
        };
      });
    }

    return pickedVocab.slice(0, 6).map((v) => {
      const distractors = shuffle(pool.filter((x) => x.id !== v.id)).slice(0, 3);
      if (spec.id === 'word-matching') {
        const opts = shuffle([
          { label: v.primaryReading, ok: true },
          ...distractors.map((d) => ({ label: d.primaryReading, ok: false })),
        ]);
        return {
          prompt: v.primaryForm,
          subPrompt: pickMeaning(v),
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
          explanation: `${v.primaryForm} = ${v.primaryReading} (${pickMeaning(v)})`,
        };
      }
      if (spec.id === 'word-hunt') {
        const opts = shuffle([
          { label: `${v.primaryForm} (${v.primaryReading})`, ok: true },
          ...distractors.map((d) => ({ label: `${d.primaryForm} (${d.primaryReading})`, ok: false })),
        ]);
        return {
          prompt: pickMeaning(v),
          subPrompt: isKo ? '알맞은 일본어 어휘를 고르세요' : 'Find the matching Japanese word',
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
          explanation: `${v.primaryForm} (${v.primaryReading})`,
        };
      }
      const opts = shuffle([
        { label: pickMeaning(v), ok: true },
        ...distractors.map((d) => ({ label: pickMeaning(d), ok: false })),
      ]);
      return {
        prompt: spec.id === 'sound-detective' ? (isKo ? '발음을 듣고 뜻을 고르세요' : 'Listen and choose the meaning') : v.primaryForm,
        subPrompt: spec.id === 'sound-detective' ? v.primaryReading : v.primaryReading !== v.primaryForm ? v.primaryReading : undefined,
        audioText: v.primaryForm,
        audioReading: v.primaryReading,
        options: opts.map((o) => o.label),
        correctIndex: opts.findIndex((o) => o.ok),
        explanation: `${v.primaryForm} (${v.primaryReading}) = ${pickMeaning(v)}`,
      };
    });
  };

  const launchGame = async (spec: GameSpec) => {
    if(gameLaunchLock.current||gameSavingLock.current)return;
    if(spec.id==='context-puzzle'){if(document.documentElement.hasAttribute('data-unified'))window.japaneseNavigate('/?module=kotoba&section=practice&tab=context');else setSubTab('context');return;}
    gameLaunchLock.current=true;setGameBusy(true);setGameError('');
    try{
      const raw=await buildGameQuestions(spec);
      const qs=raw.flatMap(q=>{
        const correct=q.options[q.correctIndex];
        if(!correct||correct==='—')return [];
        const norm=(v:string)=>v.normalize('NFKC').trim().toLocaleLowerCase();
        const seen=new Set<string>();const options=q.options.filter((value,index)=>{
          const key=norm(value);
          if(!key||index!==q.correctIndex&&key===norm(correct)||seen.has(key))return false;
          seen.add(key);return true;
        });
        const correctIndex=options.indexOf(correct);
        return options.length>=2&&correctIndex>=0?[{...q,options,correctIndex}]:[];
      });
      if(!qs.length){setGameError(isKo?'연습 자료를 사용할 수 없습니다. 다시 시도하세요.':'This game could not load suitable questions. Retry.');return}
      setSubTab('games');setActiveGame(spec);setGameQuestions(qs);setGameIdx(0);setGameScore(0);setGameCorrect(0);setGamePicked(null);setGameStartMs(Date.now());setGameFinished(false);gamePickedLock.current=false;
    }catch{setGameError(isKo?'게임 자료를 불러오지 못했습니다. 다시 시도하세요.':'Could not load the game. Retry.')}
    finally{gameLaunchLock.current=false;setGameBusy(false)}
  };

  const handleGamePick = (idx: number) => {
    if(gamePickedLock.current||gamePicked!==null||!activeGame||gameBusy)return;
    gamePickedLock.current=true;setGamePicked(idx);
    const q=gameQuestions[gameIdx];
    if(idx===q.correctIndex){setGameCorrect(c=>c+1);setGameScore(s=>s+(gameDifficulty==='standard'?150:100))}
  };

  const handleGameNext = async () => {
    if(!activeGame||!gamePickedLock.current||gameSavingLock.current)return;
    if(gameIdx+1<gameQuestions.length){
      gamePickedLock.current=false;
      setGameIdx(i=>i+1);setGamePicked(null);return;
    }
    gameSavingLock.current=true;setGameBusy(true);setGameError('');
    try{
      const rec:GameResultRecord={id:`game-${gameStartMs}-${activeGame.id}`,gameId:activeGame.id,timestamp:new Date().toISOString(),localDate:toLocalDateString(new Date()),difficulty:gameDifficulty,score:gameScore,correctCount:gameCorrect,totalCount:gameQuestions.length,durationMs:Math.max(1000,Date.now()-gameStartMs)};
      await recordGameResult(rec);setGameFinished(true);
    }catch{setGameError(isKo?'게임 결과를 저장하지 못했습니다. 새로고침 후 다시 시도하세요.':'Game result could not be saved. Reload and retry.')}
    finally{gameSavingLock.current=false;setGameBusy(false)}
  };

  // ==================== PLACEMENT & DIAGNOSTIC ASSESSMENTS ====================
  const startVocabPlacement = async () => {
    const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const packs = await Promise.all(levels.map((l) => ensureLevelLoaded(l)));
    const questions: NonNullable<typeof activeAssessment>['questions'] = [];
    levels.forEach((lvl, li) => {
      const list = packs[li];
      const sampled = shuffle(list).slice(0, 2);
      for (const v of sampled) {
        const distractors = shuffle(list.filter((x) => x.id !== v.id)).slice(0, 3);
        const labelOf = (e: LexicalEntry) =>
          isKo ? e.senses[e.instructionSense??0]?.ko?.[0] || e.senses[e.instructionSense??0]?.en?.[0] || '—' : e.senses[e.instructionSense??0]?.en?.[0] || '—';
        const opts = shuffle([
          { label: labelOf(v), ok: true },
          ...distractors.map((d) => ({ label: labelOf(d), ok: false })),
        ]);
        questions.push({
          entityId: v.id,
          ability: 'vocab-meaning',
          level: lvl,
          prompt: v.primaryForm,
          sub: `${lvl} · ${v.primaryReading}`,
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
        });
      }
    });
    setActiveAssessment({
      scope: 'placement-vocab',
      label: isKo ? 'A1–C1 어휘 배치 진단' : 'A1–C1 Vocabulary Placement Diagnostic',
      questions,
    });
    setAssessIdx(0);
    setAssessAnswers([]);
    setAssessDone(null);
  };

  const startKanjiPlacement = () => {
    const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const questions: NonNullable<typeof activeAssessment>['questions'] = [];
    for (const band of levels) {
      const list = kanjiList.filter((k) => k.band === band);
      const sampled = shuffle(list).slice(0, 2);
      for (const k of sampled) {
        const distractors = shuffle(list.filter((x) => x.literal !== k.literal)).slice(0, 3);
        const labelOf = (x: KanjiEntry) =>
          isKo ? x.meaningsKo[0] || x.koreanHangul[0] || x.meaningsEn[0] : x.meaningsEn[0];
        const opts = shuffle([
          { label: labelOf(k), ok: true },
          ...distractors.map((d) => ({ label: labelOf(d), ok: false })),
        ]);
        questions.push({
          entityId: k.id,
          ability: 'kanji-meaning',
          level: band,
          prompt: k.literal,
          sub: `${band} · ${k.strokes} ${isKo ? '획' : 'strokes'}`,
          options: opts.map((o) => o.label),
          correctIndex: opts.findIndex((o) => o.ok),
        });
      }
    }
    setActiveAssessment({
      scope: 'placement-kanji',
      label: isKo ? '상용한자 밴드 배치 진단' : 'Jōyō Kanji Band Placement',
      questions,
    });
    setAssessIdx(0);
    setAssessAnswers([]);
    setAssessDone(null);
  };

  const startCollocationDiagnostic = () => {
    const list = intelligence?.collocationCatalog || [];
    if (list.length < 8) return;
    const sampled = shuffle(list).slice(0, 8);
    const questions = sampled.map((c) => {
      const distractors = shuffle(list.filter((x) => x.id !== c.id)).slice(0, 3);
      const opts = shuffle([
        { label: isKo ? c.ko : c.en, ok: true },
        ...distractors.map((d) => ({ label: isKo ? d.ko : d.en, ok: false })),
      ]);
      return {
        entityId: c.headwordId,
        ability: 'vocab-meaning' as TargetAbility,
        level: c.level,
        prompt: c.ja,
        sub: `${c.level} · ${c.register}`,
        options: opts.map((o) => o.label),
        correctIndex: opts.findIndex((o) => o.ok),
      };
    });
    setActiveAssessment({
      scope: 'confusion',
      label: isKo ? '연어·실용 표현 진단 체크' : 'Collocation & Practical Usage Check',
      questions,
    });
    setAssessIdx(0);
    setAssessAnswers([]);
    setAssessDone(null);
  };

  const answerAssessment = async (optIdx: number) => {
    if (!activeAssessment) return;
    const q = activeAssessment.questions[assessIdx];
    const ok = optIdx === q.correctIndex;
    const nextAnswers = [...assessAnswers, { correct: ok, entityId: q.entityId, ability: q.ability, level: q.level }];
    setAssessAnswers(nextAnswers);

    if (assessIdx + 1 < activeAssessment.questions.length) {
      setAssessIdx((i) => i + 1);
    } else {
      const correctCount = nextAnswers.filter((a) => a.correct).length;
      const ratio = correctCount / Math.max(1, nextAnswers.length);
      const recommendedLevel: CEFRLevel =
        ratio >= 0.85 ? 'C1' : ratio >= 0.7 ? 'B2' : ratio >= 0.5 ? 'B1' : ratio >= 0.3 ? 'A2' : 'A1';
      const rec: AssessmentRecord = {
        id: `assess-${Date.now()}`,
        scope: activeAssessment.scope,
        targetLabel: activeAssessment.label,
        timestamp: new Date().toISOString(),
        sampleSize: nextAnswers.length,
        firstAttemptCorrect: correctCount,
        recommendedLevel,
        weakAbilities: correctCount < nextAnswers.length ? [q.ability] : [],
        itemResults: nextAnswers.map((a) => ({
          entityId: a.entityId,
          ability: a.ability,
          firstAttemptCorrect: a.correct,
        })),
      };
      await recordAssessmentResult(rec);
      setAssessDone(rec);
    }
  };

  const maxDailyReviews = useMemo(
    () => Math.max(1, ...analytics.dailyActivity14d.map((d) => d.reviews)),
    [analytics.dailyActivity14d]
  );

  const practiceTabs = [
            ['sprint', isKo?'집중 연습':preferences.uiLanguage==='de'?'Übungssprint':'Practice Sprint'],
            ['active-kanji', isKo?'한자 능동 연습':preferences.uiLanguage==='de'?'Aktives Kanji-Training':'Active kanji'],
            ['context', isKo?'문맥 어휘':preferences.uiLanguage==='de'?'Wortschatz im Kontext':'Contextual vocabulary'],
            ['collocations', isKo?'연어':preferences.uiLanguage==='de'?'Kollokationen':'Collocations'],
            ['scramble', isKo?'문장 조립':preferences.uiLanguage==='de'?'Satzbau':'Sentence Scramble'],
            ['transitivity', isKo?'자·타동사 짝':preferences.uiLanguage==='de'?'Transitivitätspaare':'Transitivity Pairs'],
            ['leech', isKo?'취약 구조실':preferences.uiLanguage==='de'?'Schwierige Wörter':'Leech Rescue'],
            ['scenarios', isKo?'분기 대화 · 상황 (60)':preferences.uiLanguage==='de'?'Situationen & Dialoge':'Scenarios & Branching'],
            ['fluency', isKo?'능동 유창성 스튜디오':preferences.uiLanguage==='de'?'Flüssiges Sprechen':'Fluency Studio'],
            ['listening', isKo?'청해 · 모라 · 피치':preferences.uiLanguage==='de'?'Audio, Mora & Tonhöhe':'Audio, Mora & Pitch'],
            ['hanja', isKo?'한자어 랩':preferences.uiLanguage==='de'?'Hanja-Labor':'Hanja Lab'],
            ['games', isKo?'재활 · 게임':preferences.uiLanguage==='de'?'Wiederholung & Spiele':'Rehab & Games'],
            ['assessments', t.practice.assessmentsTab],
            ['analytics', isKo?'지식 맵 · 예측':preferences.uiLanguage==='de'?'Wissenskarte':'Knowledge Map'],
          ] as [PracticeSubTab, string][];
  const choosePracticeTab=(id:PracticeSubTab)=>{
    if(id===subTab)return;
    if(document.documentElement.hasAttribute("data-unified")){const next='/?module=kotoba&section=practice&tab='+id;if(location.pathname+location.search===next)setSubTab(id);else window.japaneseNavigate(next);}
    else setSubTab(id);
  };
  return (
    <div className="space-y-6">
      {/* Sub-tabs (V4 Practice, Fluency & Analytics workspaces) */}
      <h1>{isKo?"어휘·한자 연습":preferences.uiLanguage==="de"?"Wortschatz- & Kanji-Übungen":"Vocabulary & kanji practice"}</h1>
      <div className="r137-section-picker"><label>{isKo?"연습 영역":preferences.uiLanguage==="de"?"Übungsbereich":"Practice area"}<select data-testid="r137-kotoba-practice-picker" value={subTab} onChange={e=>choosePracticeTab(e.target.value as PracticeSubTab)}>{practiceTabs.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label></div>
      <div className="skill-switcher r137-practice-tabs" role="group" aria-label={t.nav.practice}>
        {practiceTabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => choosePracticeTab(id)}
            aria-pressed={subTab===id} data-testid={`practice-tab-${id}`}
            className={`relative pb-1.5 text-sm font-semibold transition-colors whitespace-nowrap ${
              subTab === id
                ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {label}
            {subTab === id && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#C83E2B] dark:bg-[#E86F5B]" />
            )}
          </button>
        ))}
      </div>

      {subTab === 'sprint' && <><RecoverySprint/><PracticeSprint/></>}
      {subTab === 'context' && <ContextVocabularyStudio key='vocabulary'/>}
      {subTab === 'active-kanji' && <ContextVocabularyStudio key='kanji' kanji/>}
      {subTab === 'scramble' && (
        <SentenceScrambleLab
          focusLexemeId={scrambleFocusId}
          onClearFocus={() => setScrambleFocusId(undefined)}
        />
      )}

      {subTab === 'transitivity' && <TransitivityPairLab />}

      {subTab === 'leech' && <ActiveLeechRescueWorkshop />}

      {/* ==================== 1. COLLOCATIONS (V4 + CURATED STUDIO) ==================== */}
      {subTab === 'collocations' && (
        <div className="space-y-8" data-testid="practice-collocations-studio">
          {!v4Collocations && <PackLoadNotice status={collocationLoad} lang={preferences.uiLanguage} label="Collocation explorer|연어 탐색|Kollokationen"/>}
          {v4Collocations && (
            <V4CollocationExplorer
              isKo={isKo}
              lang={preferences.uiLanguage}
              pack={v4Collocations}
              onInspectWord={(lid,level) => {
                ensureLevelLoaded(level).then(() => setInspectedWordId(lid));
              }}
            />
          )}
          {/* Collocation Mastery Studio */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  <BookOpenCheck className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                  {isKo ? '연어(콜로케이션) 마스터리 스튜디오' : 'Collocation Mastery Studio'}
                </h2>
                <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4] font-mono-nums">
                  {isKo
                    ? `엄선된 자연스러운 일본어 연어 ${intelligence?.collocationCatalog.length || 0}건 · 표제어를 클릭하면 상세 어휘 정보를 봅니다.`
                    : `${intelligence?.collocationCatalog.length || 0} curated natural Japanese collocations · click any headword to inspect.`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const spec = GAMES_CATALOG.find((g) => g.id === 'collocation-challenge');
                  if (spec) launchGame(spec);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318] whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '연어 퀴즈 연습' : 'Practice Collocations'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5C5952]" aria-hidden="true" />
                <input
                  type="text"
                  value={collocSearch}
                  onChange={(e) => setCollocSearch(e.target.value)}
                  placeholder={isKo ? '연어, 표제어, 한국어/영어 뜻 검색...' : 'Search collocations, headwords, or meanings...'}
                  className="w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] py-2 pl-9 pr-3 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
                />
              </div>

              <select
                value={collocLevel}
                onChange={(e) => setCollocLevel(e.target.value as CEFRLevel | 'ALL')}
                className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              >
                <option value="ALL">{isKo ? '전체 레벨' : 'All Levels'}</option>
                {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>

              <select
                value={collocRegister}
                onChange={(e) => setCollocRegister(e.target.value as typeof collocRegister)}
                className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              >
                <option value="ALL">{isKo ? '전체 문체' : 'All Registers'}</option>
                <option value="casual">Casual</option>
                <option value="neutral">Neutral</option>
                <option value="polite">Polite</option>
                <option value="formal">Formal</option>
              </select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCollocations.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E5E1D9] bg-[#F9F8F6]/70 p-3.5 dark:border-[#2C313E] dark:bg-[#222630]/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-jp text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {c.ja}
                      </p>
                      <AudioButton text={c.ja} reading={c.reading} compact />
                    </div>
                    {c.reading && (
                      <p className="font-jp text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">{c.reading}</p>
                    )}
                    <p className="mt-1 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? c.ko : c.en}
                    </p>
                    {(c.naturalnessNoteEn || c.naturalnessNoteKo) && (
                      <p className="mt-1 text-[11px] leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? c.naturalnessNoteKo || c.naturalnessNoteEn : c.naturalnessNoteEn}
                      </p>
                    )}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    <button
                      type="button"
                      onClick={() => setInspectedWordId(c.headwordId)}
                      className="font-jp font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                    >
                      {c.headword} →
                    </button>
                    <span className="font-mono-nums">
                      {c.level} · {c.register}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 12 Situational Scenarios & 60 Practical Expressions */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '12개 실전 상황 · 60개 실용 표현' : '12 Situational Scenarios · 60 Practical Expressions'}
                </h2>
                <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '여행·식당·병원·대학·직장·정중한 요청 등 실제 상황에서 바로 쓰는 표현과 문체 변형입니다.'
                    : 'Ready-to-use communicative Japanese across travel, dining, workplace, healthcare, and polite requests.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const spec = GAMES_CATALOG.find((g) => g.id === 'practical-travel');
                  if (spec) launchGame(spec);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#AE3120] whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '실전 표현 드릴' : 'Drill Expressions'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveScenario('ALL')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeScenario === 'ALL'
                    ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
                    : 'border-[#E5E1D9] text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]'
                }`}
              >
                {isKo ? '전체 (60)' : 'All (60)'}
              </button>
              {(Object.keys(SCENARIO_LABELS) as SituationScenarioId[]).map((sid) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setActiveScenario(sid)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    activeScenario === sid
                      ? 'border-[#27496D] bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                      : 'border-[#E5E1D9] text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]'
                  }`}
                >
                  {isKo ? SCENARIO_LABELS[sid].ko : SCENARIO_LABELS[sid].en}
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {filteredExpressions.map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6]/70 p-4 space-y-2 dark:border-[#2C313E] dark:bg-[#222630]/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {ex.ja}
                      </p>
                      <p className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">{ex.reading}</p>
                    </div>
                    <AudioButton text={ex.ja} reading={ex.reading} compact />
                  </div>
                  <p className="text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? ex.meaningKo : ex.meaningEn}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? ex.usageNoteKo : ex.usageNoteEn}
                  </p>
                  {ex.variations.length > 0 && (
                    <p className="font-jp text-[11px] text-[#27496D] dark:text-[#6B9FD4]">
                      {isKo ? '변형: ' : 'Variations: '}
                      {ex.variations.join(' · ')}
                    </p>
                  )}
                  <div className="border-t border-[#E5E1D9] pt-2 text-[11px] dark:border-[#2C313E]">
                    <p className="font-jp text-[#1C1B19] dark:text-[#F2F0EC]">{ex.example.ja}</p>
                    <p className="text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? ex.example.ko : ex.example.en}
                    </p>
                    <p className="mt-1 font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {ex.level} · {ex.register} · {isKo ? (SCENARIO_LABELS as Record<string, { en: string; ko: string }>)[ex.situation]?.ko || ex.situation : (SCENARIO_LABELS as Record<string, { en: string; ko: string }>)[ex.situation]?.en || ex.situation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2. LISTENING, HANDS-FREE & CURATED PITCH CONTRASTS ==================== */}
      {subTab === 'listening' && (
        <div className="space-y-8" data-testid="practice-listening-studio">
          {/* Hands-Free Audio Practice Mode */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  <Headphones className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                  {isKo ? '핸즈프리 오디오 연습 모드' : 'Hands-Free Audio Practice Mode'}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '이동 중 화면을 보지 않고 일본어 발음 → 회상 대기 → 뜻 낭독 → 예문 순으로 청해 연습을 합니다. (비예정 연습이며 FSRS 복습 간격을 변경하지 않습니다.)'
                    : 'Listen to Japanese prompts, pause to recall, hear the meaning and example hands-free. Non-scheduled audio exposure; does not alter FSRS intervals.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!handsFreeRunning ? (
                  <button
                    type="button"
                    disabled={!audioAvailable}
                    onClick={startHandsFree}
                    data-testid="start-hands-free-btn"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#AE3120] disabled:opacity-45 whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {isKo ? `${preferences.selectedLevel} 12어휘 재생 시작` : `Start ${preferences.selectedLevel} Audio Loop`}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopHandsFree}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C1B19] px-4 py-2 text-xs font-medium text-white hover:bg-[#333] dark:bg-[#F2F0EC] dark:text-[#111318] whitespace-nowrap"
                  >
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    {isKo ? '중지' : 'Stop'}
                  </button>
                )}
              </div>
            </div>

            {!audioAvailable && (
              <p className="rounded-lg border border-[#C83E2B]/30 bg-[#C83E2B]/5 p-3 text-xs text-[#C83E2B] dark:text-[#E86F5B]">
                {isKo
                  ? `현재 브라우저에 일본어(ja-JP) 기기 TTS 음성이 감지되지 않았습니다 (${audioStatus.status}). 설정에서 기기 음성 상태를 확인하세요.`
                  : `No installed Japanese (ja-JP) browser TTS voice detected (${audioStatus.status}). Hands-free playback requires an installed device Japanese voice.`}
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="flex justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  <span>{isKo ? '회상 대기 시간' : 'Recall Pause'}</span>
                  <span className="font-mono-nums">{handsFreePauseSec.toFixed(1)}s</span>
                </label>
                <input
                  type="range"
                  min={1.5}
                  max={5}
                  step={0.5}
                  value={handsFreePauseSec}
                  onChange={(e) => setHandsFreePauseSec(Number(e.target.value))}
                  className="mt-2 w-full accent-[#27496D]"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  <span>{isKo ? '일본어 반복 횟수' : 'Japanese Repeats'}</span>
                  <span className="font-mono-nums">{handsFreeRepeats}×</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={handsFreeRepeats}
                  onChange={(e) => setHandsFreeRepeats(Number(e.target.value))}
                  className="mt-2 w-full accent-[#27496D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? '정답 낭독 언어' : 'Answer Readback Language'}
                </label>
                <select
                  value={handsFreeAnswerLang}
                  onChange={(e) => setHandsFreeAnswerLang(e.target.value as 'en-US' | 'ko-KR')}
                  className="mt-1.5 w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-1.5 text-xs dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  <option value="en-US">English</option>
                  <option value="ko-KR">한국어</option>
                </select>
              </div>
            </div>

            {handsFreeActiveIdx !== null && handsFreePool[handsFreeActiveIdx] && (
              <div className="rounded-xl border border-[#27496D]/30 bg-[#F9F8F6] p-5 text-center dark:border-[#6B9FD4]/30 dark:bg-[#222630]">
                <p className="font-mono-nums text-xs text-[#27496D] dark:text-[#6B9FD4]">
                  {handsFreeActiveIdx + 1} / {handsFreePool.length} · {handsFreePhase?.toUpperCase()}
                </p>
                <p className="mt-2 font-jp text-3xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {handsFreePool[handsFreeActiveIdx].primaryForm}
                </p>
                <p className="font-jp text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                  {handsFreePool[handsFreeActiveIdx].primaryReading}
                </p>
                {handsFreePhase !== 'prompt' && (
                  <p className="mt-2 text-sm font-medium text-[#2E7D5B] dark:text-[#4EA87E]">
                    {handsFreeAnswerLang === 'ko-KR'
                      ? handsFreePool[handsFreeActiveIdx].senses[handsFreePool[handsFreeActiveIdx].instructionSense??0]?.ko?.[0] ||
                        handsFreePool[handsFreeActiveIdx].senses[handsFreePool[handsFreeActiveIdx].instructionSense??0]?.en?.[0]
                      : handsFreePool[handsFreeActiveIdx].senses[handsFreePool[handsFreeActiveIdx].instructionSense??0]?.en?.[0]}
                  </p>
                )}
              </div>
            )}
          </section>

          {/* Curated Tokyo pitch reference */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <Volume2 className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                {isKo
                  ? `모라 대조 (${v4Specialized?.moraDrills.length ?? "…"}) · 도쿄 피치 참고 (${intelligence?.pitchContrasts.length ?? 0}쌍)`
                  : `Mora contrasts (${v4Specialized?.moraDrills.length ?? "…"}) & Tokyo pitch reference (${intelligence?.pitchContrasts.length ?? 0})`}
              </h2>
            </div>

            {!v4Specialized?<PackLoadNotice status={moraLoad} lang={preferences.uiLanguage} label="Mora and pitch|모라와 피치|Moren und Tonhöhe"/>:<MoraPitchLabPanel
              isKo={isKo}
              moraDrills={v4Specialized?.moraDrills || []}
              pitchGroups={intelligence?.pitchContrasts || []}
            />}
          </section>
        </div>
      )}

      {/* ==================== 1B. V4 SITUATIONAL SCENARIOS & DETERMINISTIC BRANCHING ==================== */}
      {subTab === 'scenarios' && (
        <div data-testid="practice-v4-scenarios">
          {v4Scenarios ? (
            <BranchingScenarioPlayer
              isKo={isKo}
              scenarios={v4Scenarios.scenarios}
              branchingScenarios={v4Scenarios.branchingScenarios}
              expressions={intelligence?.expressions || []}
              completedBranchingIds={preferences.completedBranchingIds || []}
              bookmarkedExpressionIds={preferences.bookmarkedExpressionIds || []}
              onCompleteBranching={(id) => {
                markBranchingDone(id).catch(() => {});
              }}
              onToggleBookmark={(eid) => {
                toggleExpressionBookmark(eid).catch(() => {});
              }}
            />
          ) : (
            <PackLoadNotice status={scenarioLoad} lang={preferences.uiLanguage} label="Branching scenarios|분기 대화|Verzweigte Dialoge"/>
          )}
        </div>
      )}

      {/* ==================== 1C. V4 ACTIVE FLUENCY STUDIO ==================== */}
      {subTab === 'fluency' && (
        <div data-testid="practice-v4-fluency">
          {!v4Scenarios?<PackLoadNotice status={scenarioLoad} lang={preferences.uiLanguage} label="Fluency scenarios|유창성 연습|Sprechsituationen"/>:<V4FluencyStudio
            isKo={isKo}
            expressions={intelligence?.expressions || []}
            scenarios={v4Scenarios?.scenarios || []}
            targets={memoryTargets}
            vocabById={contentService.vocabById}
            onInspectWord={(lid) => {
              ensureLevelLoaded(preferences.selectedLevel).then(() => setInspectedWordId(lid));
            }}
          />}
        </div>
      )}

      {/* ==================== 3. HANJA LAB, FALSE FRIENDS & COMPOUND INFERENCE ==================== */}
      {subTab === 'hanja' && (
        <div className="space-y-8" data-testid="practice-hanja-lab">
          {/* Korean-to-Japanese Hangul / Hanja Discovery Search */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                <Languages className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                {isKo ? '한국어 한자음·한자 → 일본어 대응 탐색' : 'Korean Hangul / Hanja → Japanese Correspondence Finder'}
              </h2>
              <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '한국어 한자어(예: 경제, 학교, 공부, 약속) 또는 한자(例: 学)를 입력해 일본어 대응 어휘와 상용한자를 바로 찾습니다.'
                  : 'Enter Korean Hangul (e.g., 경제, 학교, 공부) or Hanja/Kanji to discover Japanese equivalents and Jōyō kanji readings.'}
              </p>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5C5952]" aria-hidden="true" />
              <input
                type="text"
                value={hanjaQuery}
                onChange={(e) => setHanjaQuery(e.target.value)}
                data-testid="hanja-lab-search-input"
                placeholder={isKo ? '예: 경제, 학교, 공부, 약속, 学...' : 'Try: 경제, 학교, 공부, 약속, 学...'}
                className="w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] py-2 pl-9 pr-3 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              />
            </div>

            {hanjaQuery.trim() && (
              <div className="space-y-4">
                {hanjaSearchResults.kanjiMatches.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? '일치하는 상용한자' : 'Matching Jōyō Kanji'} ({hanjaSearchResults.kanjiMatches.length})
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {hanjaSearchResults.kanjiMatches.map((k) => (
                        <button
                          key={k.id}
                          type="button"
                          onClick={() => setInspectedKanjiLiteral(k.literal)}
                          className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-left text-xs hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]"
                        >
                          <span className="font-jp text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {k.literal}
                          </span>
                          <span className="ml-2 text-[#27496D] dark:text-[#6B9FD4]">
                            {k.koreanHangul.join('/')}
                          </span>
                          <span className="ml-1.5 text-[#5C5952] dark:text-[#A4A9B4]">
                            {isKo ? k.meaningsKo[0] : k.meaningsEn[0]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {hanjaSearchResults.vocabMatches.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {hanjaSearchResults.vocabMatches.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setInspectedWordId(v.id)}
                        className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6]/70 p-3 text-left hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]/60"
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {v.primaryForm}
                          </span>
                          <span className="font-mono-nums text-[11px] text-[#5C5952]">{v.level}</span>
                        </div>
                        <p className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">{v.primaryReading}</p>
                        <p className="mt-1 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                          {isKo ? v.senses[v.instructionSense??0]?.ko?.[0] || v.senses[v.instructionSense??0]?.en?.[0] : v.senses[v.instructionSense??0]?.en?.[0]}
                        </p>
                        {v.hanjaLink && (
                          <p className="mt-1 text-[11px] text-[#27496D] dark:text-[#6B9FD4]">
                            KR: {v.hanjaLink.koreanWord || v.hanjaLink.hanja} · {v.hanjaLink.relation}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  hanjaSearchResults.kanjiMatches.length === 0 && (
                    <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? '현재 불러온 레벨에서 일치하는 항목이 없습니다.' : 'No matches in currently loaded levels.'}
                    </p>
                  )
                )}
              </div>
            )}
          </section>

          {/* Korean–Japanese False-Friend Lab */}
          {falseFriendEntries.length > 0 && (
            <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '한일 한자어 주의·가짜 동족어 (False-Friend Lab)' : 'Korean–Japanese False-Friend Lab'}
                  </h3>
                  <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? '한자 표기는 같거나 유사하지만 현대 일본어와 한국어의 의미·쓰임이 달라 오해하기 쉬운 어휘입니다.'
                      : 'Shared Hanja compounds whose Japanese meaning diverged significantly from modern Korean.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    launchStudy({
                      mode: 'weakness-lab',
                      titleEn: 'Hanja False-Friend Contrast',
                      titleKo: '한일 가짜 동족어 집중 대조',
                      entityType: 'lexeme',
                      entryIds: falseFriendEntries.slice(0, 10).map((e) => e.id),
                    })
                  }
                  className="rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#AE3120] whitespace-nowrap"
                >
                  {isKo ? '주의 어휘 집중 훈련' : 'Train False Friends'}
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {falseFriendEntries.slice(0, 9).map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setInspectedWordId(v.id)}
                    className="rounded-lg border border-[#C83E2B]/25 bg-[#F9F8F6]/70 p-3 text-left hover:border-[#C83E2B] dark:border-[#E86F5B]/30 dark:bg-[#222630]/60"
                  >
                    <p className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {v.primaryForm}{' '}
                      <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                        ({v.primaryReading})
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                      JP: {isKo ? v.senses[v.instructionSense??0]?.ko?.[0] || v.senses[v.instructionSense??0]?.en?.[0] : v.senses[v.instructionSense??0]?.en?.[0]}
                    </p>
                    {v.hanjaLink && (
                      <p className="mt-1 text-[11px] text-[#C83E2B] dark:text-[#E86F5B]">
                        KR: {v.hanjaLink.koreanWord || v.hanjaLink.hanja} ·{' '}
                        {isKo ? v.hanjaLink.noteKo || v.hanjaLink.relation : v.hanjaLink.noteEn || v.hanjaLink.relation}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Preserved Unseen Compound Inference Drill (Non-Scheduled) */}
          <section className="mx-auto max-w-2xl rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <h3 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.practice.unseenTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
              {t.practice.unseenDesc}
            </p>

            {(() => {
              const item = UNSEEN_COMPOUND_CHALLENGES[unseenIdx];
              const opts = isKo ? item.optionsKo : item.optionsEn;
              return (
                <div className="mt-6 space-y-5">
                  <div className="rounded-xl bg-[#F9F8F6] p-6 text-center dark:bg-[#222630]">
                    <p className="font-jp text-4xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {item.compound}
                    </p>
                    <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {item.kanji.join('  ·  ')}
                    </p>
                    <p className="mt-3 text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? item.questionKo : item.questionEn}
                    </p>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {opts.map((opt, idx) => {
                      const ok = idx === item.correctIndex;
                      const picked = unseenPicked === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setUnseenPicked(idx)}
                          className={`rounded-xl border p-3.5 text-left text-sm font-medium ${
                            unseenPicked === null
                              ? 'border-[#E5E1D9] hover:border-[#27496D] dark:border-[#2C313E]'
                              : ok
                                ? 'border-[#2E7D5B] bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4EA87E]'
                                : picked
                                  ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]'
                                  : 'border-[#E5E1D9] opacity-55 dark:border-[#2C313E]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {unseenPicked !== null && (
                    <div className="space-y-3 rounded-xl border border-[#E5E1D9] p-4 dark:border-[#2C313E]">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        {unseenPicked === item.correctIndex ? (
                          <CheckCircle2 className="h-4 w-4 text-[#2E7D5B]" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                        )}
                        <span className="font-jp">{item.compound} ({item.reading})</span>
                        {item.isCounterexample && (
                          <span className="text-[#C83E2B] dark:text-[#E86F5B]">
                            · {isKo ? '추론 예외 사례' : 'Counterexample'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? item.noteKo : item.noteEn}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setUnseenPicked(null);
                          setUnseenIdx((i) => (i + 1) % UNSEEN_COMPOUND_CHALLENGES.length);
                        }}
                        className="rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white dark:bg-[#6B9FD4] dark:text-[#111318]"
                      >
                        {t.common.next} ({unseenIdx + 1}/{UNSEEN_COMPOUND_CHALLENGES.length})
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </section>
        </div>
      )}

      {/* ==================== 4. DIFFICULT-WORD REHAB & 12 EDUCATIONAL GAMES ==================== */}
      {subTab === 'games' && (
        <div className="space-y-8">
          {/* Difficult-Word Rehabilitation Workflow */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  <AlertTriangle className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                  {isKo ? '반복 오답·혼동 어휘 집중 재활 (Rehabilitation)' : 'Difficult-Word Rehabilitation Workflow'}
                </h2>
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? 'FSRS 오답(lapses ≥ 2) 또는 반복 혼동이 기록된 어휘에 대조·연어·한자 앵커와 일시 보류 옵션을 제공합니다.'
                    : 'Automatically surfaces high-lapse or confused vocabulary with contextual contrast, collocation anchors, and suspend controls.'}
                </p>
              </div>
              {rehabPlans.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    launchStudy({
                      mode: 'weakness-lab',
                      titleEn: 'Targeted Rehabilitation Session',
                      titleKo: '취약 어휘 집중 재활 세션',
                      entityType: 'lexeme',
                      entryIds: rehabPlans.slice(0, 12).map((p) => p.entityId),
                    })
                  }
                  className="rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#AE3120] whitespace-nowrap"
                >
                  {isKo ? `재활 세션 시작 (${rehabPlans.length})` : `Start Rehab Session (${rehabPlans.length})`}
                </button>
              )}
            </div>

            {rehabPlans.length === 0 ? (
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '현재 반복 오답이나 혼동으로 표시된 취약 어휘가 없습니다. 복습 중 오답이 누적되면 이곳에 맞춤형 재활 계획이 자동 생성됩니다.'
                  : 'No high-lapse or confused entries right now. Repeated lapses or confusion pairs during reviews automatically build rehabilitation plans here.'}
              </p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {rehabPlans.slice(0, 8).map((rp) => {
                  const firstTarget = memoryTargets.find((t) => t.entityId === rp.entityId && !t.suspended);
                  return (
                    <div
                      key={rp.entityId}
                      className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6]/70 p-4 space-y-2 dark:border-[#2C313E] dark:bg-[#222630]/60"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setInspectedWordId(rp.entityId)}
                          className="font-jp text-base font-semibold text-[#1C1B19] hover:text-[#C83E2B] dark:text-[#F2F0EC]"
                        >
                          {rp.entry.primaryForm}{' '}
                          <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                            ({rp.entry.primaryReading})
                          </span>
                        </button>
                        <span className="font-mono-nums text-xs font-medium text-[#C83E2B] dark:text-[#E86F5B]">
                          {rp.lapses} lapses · {rp.failureRate}% fail
                        </span>
                      </div>
                      <ul className="space-y-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {(isKo ? rp.recommendationsKo : rp.recommendationsEn).map((rec, i) => (
                          <li key={i}>• {rec}</li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            launchStudy({
                              mode: 'weakness-lab',
                              titleEn: `Rehab · ${rp.entry.primaryForm}`,
                              titleKo: `재활 · ${rp.entry.primaryForm}`,
                              entityType: 'lexeme',
                              entryIds: [rp.entityId, ...rp.confusedWith.map((c) => c.id)],
                            })
                          }
                          className="rounded-md bg-[#27496D] px-2.5 py-1 text-[11px] font-medium text-white dark:bg-[#6B9FD4] dark:text-[#111318]"
                        >
                          {isKo ? '대조 연습' : 'Contrast Drill'}
                        </button>
                        {firstTarget && (
                          <button
                            type="button"
                            onClick={() => toggleTargetSuspend(firstTarget.id)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#E5E1D9] px-2.5 py-1 text-[11px] text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]"
                          >
                            <PauseCircle className="h-3 w-3" aria-hidden="true" />
                            {isKo ? '임시 보류' : 'Suspend'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Observed Modality Accuracy & Confusion Pairs summary */}
            {(analytics.weakestAbilities.length > 0 || analytics.topConfusions.length > 0) && (
              <div className="grid gap-4 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E] md:grid-cols-2">
                {analytics.weakestAbilities.length > 0 && (
                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      <Brain className="h-3.5 w-3.5 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                      {isKo ? '학습 영역별 실측 정확도' : 'Observed Modality Accuracy'}
                    </p>
                    {analytics.weakestAbilities.map((ab) => (
                      <div key={ab.ability} className="flex items-center justify-between text-xs">
                        <span className="text-[#5C5952] dark:text-[#A4A9B4]">{ab.ability}</span>
                        <span className="font-mono-nums font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                          {ab.accuracy}% (n = {ab.sampleSize})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                {analytics.topConfusions.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? '반복 혼동 쌍' : 'Recurring Confusion Pairs'}
                    </p>
                    {analytics.topConfusions.slice(0, 5).map((c) => {
                      const a = contentService.vocabById.get(c.targetEntityId);
                      const b = contentService.vocabById.get(c.confusedWithEntityId);
                      return (
                        <div key={c.id} className="flex items-center justify-between text-xs">
                          <span className="font-jp text-[#1C1B19] dark:text-[#F2F0EC]">
                            {a?.primaryForm || c.targetEntityId} ↔ {b?.primaryForm || c.confusedWithEntityId}
                          </span>
                          <span className="font-mono-nums text-[#C83E2B]">×{c.occurrences}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 12 Educational Games */}
          {gameError&&<div role="alert" className="rounded-xl border p-3 text-sm text-rose-700 dark:text-rose-300">{gameError}</div>}
          {!activeGame ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.practice.gameNote}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGameDifficulty('relaxed')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      gameDifficulty === 'relaxed'
                        ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                        : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                    }`}
                  >
                    {t.practice.relaxedMode}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGameDifficulty('standard')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      gameDifficulty === 'standard'
                        ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                        : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                    }`}
                  >
                    {t.practice.standardMode}
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {GAMES_CATALOG.map((g) => {
                  const best = gameResults
                    .filter((r) => r.gameId === g.id)
                    .sort((a, b) => b.score - a.score)[0];
                  return (
                    <div
                      key={g.id}
                      className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          <span className="flex items-center gap-1.5 font-medium text-[#27496D] dark:text-[#6B9FD4]">
                            <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {g.focus}
                          </span>
                          {best && g.id!=='context-puzzle' && <span className="font-mono-nums">Best: {best.score}</span>}
                        </div>
                        <h3 className="mt-2 font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {isKo ? g.titleKo : g.titleEn}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? g.descKo : g.descEn}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-testid={`play-game-${g.id}`}
                        disabled={gameBusy}
                        onClick={() => launchGame(g)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#27496D] px-3 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.practice.playGame}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <div className="flex items-center justify-between border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? activeGame.titleKo : activeGame.titleEn}
                  </h3>
                  <p className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {gameFinished
                      ? isKo ? '완료' : 'Completed'
                      : `${gameIdx + 1} / ${gameQuestions.length} · ${t.practice.scoreLabel}: ${gameScore}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGame(null)}
                  disabled={gameBusy}
                  className="rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E]"
                >
                  {t.common.close}
                </button>
              </div>

              {gameFinished ? (
                <div className="py-8 text-center space-y-4">
                  <Award className="mx-auto h-10 w-10 text-[#2E7D5B] dark:text-[#4EA87E]" aria-hidden="true" />
                  <p className="font-display text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC] font-mono-nums">
                    {gameCorrect} / {gameQuestions.length} · {gameScore} pts
                  </p>
                  <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.practice.gameNote}</p>
                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => launchGame(activeGame)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#AE3120]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      {t.common.retry}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveGame(null)}
                      className="rounded-lg border border-[#E5E1D9] px-4 py-2 text-sm font-medium text-[#1C1B19] dark:border-[#2C313E] dark:text-[#F2F0EC]"
                    >
                      {t.common.back}
                    </button>
                  </div>
                </div>
              ) : (
                gameQuestions[gameIdx] && (
                  <div className="mt-6 space-y-5">
                    <div className="rounded-xl bg-[#F9F8F6] p-6 text-center dark:bg-[#222630]">
                      <p className="font-jp text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {gameQuestions[gameIdx].prompt}
                      </p>
                      {gameQuestions[gameIdx].subPrompt && (
                        <p className="mt-1.5 text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                          {gameQuestions[gameIdx].subPrompt}
                        </p>
                      )}
                      {gameQuestions[gameIdx].audioText && (
                        <div className="mt-3 flex justify-center">
                          <AudioButton
                            text={gameQuestions[gameIdx].audioText!}
                            reading={gameQuestions[gameIdx].audioReading}
                          />
                        </div>
                      )}
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {gameQuestions[gameIdx].options.map((opt, idx) => {
                        const isCorrect = idx === gameQuestions[gameIdx].correctIndex;
                        const isPicked = gamePicked === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleGamePick(idx)}
                            disabled={gamePicked!==null||gameBusy}
                            className={`rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                              gamePicked === null
                                ? 'border-[#E5E1D9] hover:border-[#27496D] dark:border-[#2C313E]'
                                : isCorrect
                                  ? 'border-[#2E7D5B] bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4EA87E]'
                                  : isPicked
                                    ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]'
                                    : 'border-[#E5E1D9] opacity-55 dark:border-[#2C313E]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {gamePicked !== null && (
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F9F8F6] p-4 dark:bg-[#222630]">
                        <p className="text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                          {gameQuestions[gameIdx].explanation}
                        </p>
                        <button
                          type="button"
                          onClick={handleGameNext}
                          disabled={gameBusy}
                          className="rounded-lg bg-[#C83E2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#AE3120]"
                        >
                          {t.common.next}
                        </button>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== 5. PLACEMENT & DIAGNOSTIC ASSESSMENTS ==================== */}
      {subTab === 'assessments' && (
        <div className="space-y-6">
          {!activeAssessment ? (
            <>
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.practice.placementNote}</p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {t.practice.placementVocabBtn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? 'A1–C1 전 구간에서 대표 어휘 10개를 표본 평가해 적절한 시작 단계를 제안합니다.'
                      : 'Samples 10 representative entries across A1–C1 to recommend a comfortable starting level.'}
                  </p>
                  <button
                    type="button"
                    onClick={startVocabPlacement}
                    data-testid="start-vocab-placement-btn"
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#C83E2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#AE3120]"
                  >
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.start}
                  </button>
                </div>

                <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {t.practice.placementKanjiBtn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? '상용한자 5개 밴드(A1–C1)의 대표 한자를 진단해 적절한 한자 아카데미 시작점을 제안합니다.'
                      : 'Samples representative Jōyō kanji across all 5 bands (A1–C1) for Kanji Academy placement.'}
                  </p>
                  <button
                    type="button"
                    onClick={startKanjiPlacement}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
                  >
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.start}
                  </button>
                </div>

                <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '연어·실용 결합 진단' : 'Collocation Mastery Check'}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? '자연스러운 일본어 연어 8문항을 표본 점검해 실전 결합 감각을 진단합니다.'
                      : 'Samples 8 curated Japanese collocations to check natural phrase recognition.'}
                  </p>
                  <button
                    type="button"
                    onClick={startCollocationDiagnostic}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#E5E1D9] px-4 py-2 text-xs font-medium text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:text-[#F2F0EC]"
                  >
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.common.start}
                  </button>
                </div>
              </div>

              {/* Assessment History */}
              <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                <h4 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '평가 기록' : 'Assessment History'} ({assessments.length})
                </h4>
                {assessments.length === 0 ? (
                  <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.common.noDataYet}</p>
                ) : (
                  <div className="mt-3 divide-y divide-[#E5E1D9] dark:divide-[#2C313E]">
                    {[...assessments].reverse().slice(0, 10).map((a) => (
                      <div key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                        <div>
                          <p className="font-medium text-[#1C1B19] dark:text-[#F2F0EC]">{a.targetLabel}</p>
                          <p className="text-[#5C5952] dark:text-[#A4A9B4]">
                            {new Date(a.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right font-mono-nums">
                          <span className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {a.firstAttemptCorrect} / {a.sampleSize}
                          </span>
                          {a.recommendedLevel && (
                            <span className="ml-2 text-[#27496D] dark:text-[#6B9FD4]">
                              → {a.recommendedLevel}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <div className="flex items-center justify-between border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
                <h3 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {activeAssessment.label}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveAssessment(null)}
                  className="text-xs text-[#5C5952] hover:text-[#1C1B19]"
                >
                  {t.common.close}
                </button>
              </div>

              {assessDone ? (
                <div className="py-6 space-y-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E7D5B]" aria-hidden="true" />
                  <p className="font-display text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC] font-mono-nums">
                    {assessDone.firstAttemptCorrect} / {assessDone.sampleSize}
                  </p>
                  <p className="text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo
                      ? `권장 시작 단계: ${assessDone.recommendedLevel} (표본 ${assessDone.sampleSize}개 기준 · 미평가 단어는 자동 숙달 처리되지 않습니다)`
                      : `Recommended starting level: ${assessDone.recommendedLevel} (based on sample n=${assessDone.sampleSize}; untested entries remain unassessed).`}
                  </p>
                  <div className="flex justify-center gap-3">
                    {assessDone.recommendedLevel &&
                      (assessDone.scope === 'placement-vocab' || assessDone.scope === 'placement-kanji') && (
                      <button
                        type="button"
                        onClick={async () => {
                          if (assessDone.scope === 'placement-kanji') {
                            await updatePreferences({ selectedKanjiBand: assessDone.recommendedLevel! });
                          } else {
                            await updatePreferences({ selectedLevel: assessDone.recommendedLevel! });
                          }
                          setActiveAssessment(null);
                        }}
                        className="rounded-lg bg-[#27496D] px-4 py-2 text-sm font-medium text-white dark:bg-[#6B9FD4] dark:text-[#111318]"
                      >
                        {isKo
                          ? `${assessDone.recommendedLevel} 단계로 설정 적용`
                          : `Apply ${assessDone.recommendedLevel} as Starting Level`}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveAssessment(null)}
                      className="rounded-lg border border-[#E5E1D9] px-4 py-2 text-sm font-medium dark:border-[#2C313E]"
                    >
                      {t.common.close}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  <p className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {assessIdx + 1} / {activeAssessment.questions.length}
                  </p>
                  <div className="rounded-xl bg-[#F9F8F6] p-6 text-center dark:bg-[#222630]">
                    <p className="font-jp text-3xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {activeAssessment.questions[assessIdx].prompt}
                    </p>
                    {activeAssessment.questions[assessIdx].sub && (
                      <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {activeAssessment.questions[assessIdx].sub}
                      </p>
                    )}
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {activeAssessment.questions[assessIdx].options.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => answerAssessment(i)}
                        className="rounded-xl border border-[#E5E1D9] p-3.5 text-left text-sm font-medium text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:text-[#F2F0EC]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== 6. KNOWLEDGE MAP & INTERACTIVE WORKLOAD FORECASTER ==================== */}
      {subTab === 'analytics' && (
        <div className="space-y-6" data-testid="practice-analytics-studio">
          {/* Top KPI Summary */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.today.establishedVocab}</p>
              <p className="mt-1 font-mono-nums text-3xl font-semibold text-[#2E7D5B] dark:text-[#4EA87E]">
                {analytics.vocabEstablishedCount}
              </p>
              <p className="mt-1 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '인식' : 'Recog.'}: {analytics.vocabRecognizedCount} · {isKo ? '산출' : 'Prod.'}: {analytics.vocabProductiveCount}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.today.establishedKanji}</p>
              <p className="mt-1 font-mono-nums text-3xl font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                {analytics.kanjiEstablishedCount}
              </p>
              <p className="mt-1 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '도입' : 'Introduced'}: {analytics.kanjiIntroducedCount} / 2,136
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '평균 FSRS 추정 기억률' : 'Mean FSRS Retrievability (Est.)'}
              </p>
              <p className="mt-1 font-mono-nums text-3xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {analytics.averageEstimatedRetrievability !== null
                  ? `${analytics.averageEstimatedRetrievability}%`
                  : '—'}
              </p>
              <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '실측 30일 정답률과 분리 표기' : 'Separated from observed accuracy'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '최근 14일 순수 학습 시간' : '14-Day Active Study Time'}
              </p>
              <p className="mt-1 font-mono-nums text-3xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {analytics.activeStudyMinutes14d} {t.common.minutes}
              </p>
              <p className="mt-1 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {analytics.activeDays14d} / 14 {t.common.days}
              </p>
            </div>
          </div>

          {/* 90-Day Review Activity Heatmap */}
          <ReviewHeatmap reviewEvents={reviewEvents} isKo={isKo} />

          {/* V3 Interactive Review Workload Forecaster (Scheduled vs. Simulated Split) */}
          <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  <Sliders className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
                  {isKo ? '30일 복습 부하 시뮬레이터 (확정 FSRS vs 시뮬레이션)' : '30-Day Review Workload Forecaster'}
                </h3>
                <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? workloadForecast.methodologyNoteKo : workloadForecast.methodologyNoteEn}
                </p>
              </div>
              <div className="text-right font-mono-nums text-xs">
                <p className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '일평균' : 'Avg'}: {workloadForecast.avgDailyTotal}/day (~{workloadForecast.estimatedAvgMinutes}m)
                </p>
                <p className="text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? '최대' : 'Peak'}: {workloadForecast.peakDailyTotal}/day
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="flex justify-between text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                  <span>{isKo ? '시뮬레이션 일일 신규 어휘 수' : 'Simulated Daily New Items'}</span>
                  <span className="font-mono-nums text-[#C83E2B] dark:text-[#E86F5B]">{simDailyNew} / day</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={1}
                  value={simDailyNew}
                  data-testid="forecast-new-items-slider"
                  onChange={(e) => setSimDailyNew(Number(e.target.value))}
                  className="mt-2 w-full accent-[#C83E2B]"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                  <span>{isKo ? '시뮬레이션 목표 기억 유지율 (FSRS R)' : 'Simulated Desired Retention (R)'}</span>
                  <span className="font-mono-nums text-[#27496D] dark:text-[#6B9FD4]">
                    {Math.round(simRetention * 100)}%
                  </span>
                </label>
                <input
                  type="range"
                  min={0.75}
                  max={0.97}
                  step={0.01}
                  value={simRetention}
                  onChange={(e) => setSimRetention(Number(e.target.value))}
                  className="mt-2 w-full accent-[#27496D]"
                />
              </div>
            </div>

            {/* Stacked 30-day bar chart */}
            <div className="space-y-2">
              <div className="flex items-center gap-5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#27496D] dark:bg-[#6B9FD4]" />
                  {isKo ? '확정된 FSRS 예정 복습' : 'Known Scheduled FSRS Due'}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#C83E2B]/65 dark:bg-[#E86F5B]/75" />
                  {isKo ? '시뮬레이션 추가 부하' : 'Simulated Future Load'}
                </span>
              </div>

              <div className="flex items-end gap-1 h-40 pt-3">
                {workloadForecast.days.map((d) => {
                  const schedH = Math.round((d.scheduledDueCount / maxProjected) * 100);
                  const simH = Math.round((d.simulatedNewReviews / maxProjected) * 100);
                  return (
                    <div
                      key={d.dayOffset}
                      className="flex h-full flex-1 flex-col items-center justify-end"
                      title={`${d.dateLabel}: ${d.scheduledDueCount} scheduled + ${d.simulatedNewReviews} simulated = ${d.totalProjected} (~${d.estimatedMinutes}m)`}
                    >
                      <div className="flex w-full flex-1 flex-col justify-end">
                        {d.simulatedNewReviews > 0 && (
                          <div
                            className="w-full rounded-t-sm bg-[#C83E2B]/65 dark:bg-[#E86F5B]/75"
                            style={{ height: `${Math.max(2, simH)}%` }}
                          />
                        )}
                        {d.scheduledDueCount > 0 && (
                          <div
                            className="w-full bg-[#27496D] dark:bg-[#6B9FD4]"
                            style={{ height: `${Math.max(2, schedH)}%` }}
                          />
                        )}
                        {d.totalProjected === 0 && (
                          <div className="h-1 w-full bg-[#E5E1D9] dark:bg-[#2C313E]" />
                        )}
                      </div>
                      {d.dayOffset % 5 === 0 && (
                        <span className="mt-1 font-mono-nums text-[9px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {d.dateLabel}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* V3 Personal Lexical Knowledge Map: Depth by Ability + Semantic Domains + POS + Efficiency */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Depth by Ability */}
            <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '능력별 지식 깊이 (Breadth vs Depth)' : 'Lexical Depth by Cognitive Ability'}
              </h3>
              <p className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? `불러온 어휘 ${knowledgeMap.totalCurated}건 중 · 정착 ${knowledgeMap.breadth.establishedAny} · 복습 중 ${knowledgeMap.breadth.reviewingAny} · 학습 중 ${knowledgeMap.breadth.learningAny}`
                  : `Across ${knowledgeMap.totalCurated} loaded entries · Established ${knowledgeMap.breadth.establishedAny} · Reviewing ${knowledgeMap.breadth.reviewingAny} · Learning ${knowledgeMap.breadth.learningAny}`}
              </p>
              <div className="space-y-3">
                {knowledgeMap.depthByAbility.map((a) => {
                  const ratio = a.introduced > 0 ? Math.round((a.established / a.introduced) * 100) : 0;
                  return (
                    <div key={a.ability} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                          {isKo ? a.labelKo : a.labelEn}
                        </span>
                        <span className="font-mono-nums text-[#5C5952] dark:text-[#A4A9B4]">
                          {a.established}/{a.introduced} · S̄ {a.avgStabilityDays}d
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#F2EFEA] dark:bg-[#222630]">
                        <div
                          className="h-full rounded-full bg-[#2E7D5B] dark:bg-[#4EA87E]"
                          style={{ width: `${ratio}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* POS Progress */}
              <div className="border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
                <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '품사별 정착 현황' : 'Progress by Part of Speech'}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 font-mono-nums text-xs">
                  {knowledgeMap.posProgress.map((p) => (
                    <div key={p.pos} className="rounded-lg bg-[#F9F8F6] p-2.5 dark:bg-[#222630]">
                      <p className="text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? p.labelKo : p.labelEn}</p>
                      <p className="mt-0.5 font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {p.established} / {p.total}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Semantic Domains & Transparent Efficiency Insights */}
            <section className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <div>
                <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '의미 영역별 커버리지' : 'Semantic Domain Coverage'}
                </h3>
                <div className="mt-3 max-h-56 space-y-2.5 overflow-y-auto pr-1">
                  {knowledgeMap.domainProgress.slice(0, 12).map((d) => {
                    const labels = domainLabelMap.get(d.domain);
                    const pct = d.total > 0 ? Math.round((d.established / d.total) * 100) : 0;
                    return (
                      <div key={d.domain} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#1C1B19] dark:text-[#F2F0EC]">
                            {isKo ? labels?.ko || d.domain : labels?.en || d.domain}
                          </span>
                          <span className="font-mono-nums text-[#5C5952] dark:text-[#A4A9B4]">
                            {d.established} / {d.total} ({pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F2EFEA] dark:bg-[#222630]">
                          <div
                            className="h-full rounded-full bg-[#27496D] dark:bg-[#6B9FD4]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#E5E1D9] pt-4 space-y-3 dark:border-[#2C313E]">
                <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '투명한 학습 효율 관찰 (실측 기반)' : 'Empirical Efficiency Insights'}
                </p>
                {knowledgeMap.efficiencyInsights.map((ins, i) => (
                  <div key={i} className="rounded-lg bg-[#F9F8F6] p-3 text-xs dark:bg-[#222630]">
                    <p className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? ins.titleKo : ins.titleEn}
                    </p>
                    <p className="mt-0.5 text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? ins.detailKo : ins.detailEn}
                    </p>
                    <p className="mt-1 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? ins.honestyNoteKo : ins.honestyNoteEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 14-Day Daily Activity Chart */}
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              <BarChart3 className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              {isKo ? '최근 14일 FSRS 복습 활동' : '14-Day FSRS Review Activity'}
            </h3>
            <div className="mt-6 grid grid-cols-14 items-end gap-1.5 h-36">
              {analytics.dailyActivity14d.map((d) => {
                const h = d.reviews > 0 ? Math.max(12, Math.round((d.reviews / maxDailyReviews) * 100)) : 4;
                return (
                  <div key={d.date} className="flex h-full flex-col items-center justify-end gap-1">
                    <span className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {d.reviews > 0 ? d.reviews : ''}
                    </span>
                    <div className="flex w-full flex-1 items-end justify-center">
                      <div
                        className={`w-full max-w-[20px] rounded-t ${
                          d.reviews > 0
                            ? 'bg-[#2E7D5B] dark:bg-[#4EA87E]'
                            : 'bg-[#E5E1D9] dark:bg-[#2C313E]'
                        }`}
                        style={{ height: `${h}%` }}
                        title={`${d.date}: ${d.reviews} reviews, ${d.minutes} min`}
                      />
                    </div>
                    <span className="font-mono-nums text-[9px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {d.date.slice(8)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
