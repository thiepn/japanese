import type {
  CEFRLevel,
  CounterSpec,
  ImmersionSeries,
  LexicalEntry,
  PracticalExpression,
  ScenarioDomain,
  SituationalScenario,
} from '../types/content';
import type {
  LearnerPreferences,
  LearningGoalPreset,
  MemoryTarget,
} from '../types/learner';
import { getKnowledgeState } from './fsrsEngine';
import { LEARNING_GOAL_PRESETS } from './lexicalIntelligence';

export interface PathwayMilestone {
  id: string;
  labelEn: string;
  labelKo: string;
  current: number;
  target: number;
  completed: boolean;
}

export interface PathwayBlueprint {
  preset: LearningGoalPreset;
  titleEn: string;
  titleKo: string;
  descriptionEn: string;
  descriptionKo: string;
  targetLevels: CEFRLevel[];
  priorityDomains: ScenarioDomain[];
  recommendedSeriesIds: string[];
  focusSummaryEn: string;
  focusSummaryKo: string;
  milestones: PathwayMilestone[];
  overallProgressPct: number;
  checkpointPassed: boolean;
  lastCheckpointScore?: { score: number; total: number; completedAt: string };
}

const PATHWAY_CONFIG: Record<
  LearningGoalPreset,
  {
    priorityDomains: ScenarioDomain[];
    seriesIds: string[];
    vocabTarget: number;
    episodeTarget: number;
    branchingTarget: number;
    focusEn: string;
    focusKo: string;
  }
> = {
  'everyday-fluency': {
    priorityDomains: ['everyday', 'social'],
    seriesIds: ['ser:a1-tokyo-week', 'ser:a2-cafe-friends', 'ser:a2-clinic-care'],
    vocabTarget: 150,
    episodeTarget: 5,
    branchingTarget: 3,
    focusEn: 'Daily spoken routines, polite requests, core counters, and everyday collocations.',
    focusKo: '일상 회화, 정중한 요청, 핵심 조수사, 생활 밀착 연어에 집중합니다.',
  },
  'travel-japan': {
    priorityDomains: ['travel', 'everyday'],
    seriesIds: ['ser:a1-kyoto-trip', 'ser:a1-tokyo-week', 'ser:b1-kamakura-mystery'],
    vocabTarget: 120,
    episodeTarget: 5,
    branchingTarget: 4,
    focusEn: 'Transit transfers, restaurants, hotels, directions, shopping, and polite survival phrases.',
    focusKo: '전철 환승, 식당 주문, 호텔, 길 안내, 쇼핑 실전 표현과 분기 대화에 집중합니다.',
  },
  'reading-comprehension': {
    priorityDomains: ['social', 'academic'],
    seriesIds: ['ser:b1-kamakura-mystery', 'ser:b2-craft-japan', 'ser:c1-language-mind'],
    vocabTarget: 300,
    episodeTarget: 8,
    branchingTarget: 2,
    focusEn: 'Connected graded series, multi-context examples, kanji compounds, and productive affixes.',
    focusKo: '연속 스토리 시리즈, 다문맥 예문, 한자 복합어, 생산적 접사 확장에 집중합니다.',
  },
  'anime-media': {
    priorityDomains: ['social', 'everyday'],
    seriesIds: ['ser:a2-cafe-friends', 'ser:b1-kamakura-mystery', 'ser:c1-media-society'],
    vocabTarget: 200,
    episodeTarget: 6,
    branchingTarget: 2,
    focusEn: 'Mimetics & onomatopoeia, casual-vs-polite register pairs, and colloquial dialogue idioms.',
    focusKo: '의성어·의태어, 구어·격식 문체 대조, 회화 관용구와 자막 채굴에 집중합니다.',
  },
  'jlpt-n5-n4': {
    priorityDomains: ['everyday', 'travel'],
    seriesIds: ['ser:a1-tokyo-week', 'ser:a1-kyoto-trip', 'ser:a2-cafe-friends', 'ser:a2-clinic-care'],
    vocabTarget: 200,
    episodeTarget: 6,
    branchingTarget: 3,
    focusEn: 'Complete A1–A2 foundations, core counters, mora timing, and verified Korean/English recall.',
    focusKo: 'A1–A2 핵심 어휘, 기본 조수사, 모라 리듬, 검증된 한국어/영어 회상을 완성합니다.',
  },
  'jlpt-n3': {
    priorityDomains: ['everyday', 'social', 'professional'],
    seriesIds: ['ser:b1-kamakura-mystery', 'ser:b1-work-tokyo'],
    vocabTarget: 350,
    episodeTarget: 6,
    branchingTarget: 4,
    focusEn: 'B1 transitivity pairs, near-synonyms, collocations, and everyday-to-workplace bridge.',
    focusKo: 'B1 자·타동사 쌍, 유의어 뉘앙스, 자연스러운 연어, 중급 독해로 도약합니다.',
  },
  'jlpt-n2-n1': {
    priorityDomains: ['academic', 'professional'],
    seriesIds: ['ser:b2-seminar-project', 'ser:b2-craft-japan', 'ser:c1-media-society', 'ser:c1-language-mind'],
    vocabTarget: 500,
    episodeTarget: 8,
    branchingTarget: 4,
    focusEn: 'Formal collocations, C1 nuance groups, modern idioms, and Sino-Japanese affixes.',
    focusKo: '격식 연어, 고급 뉘앙스 비교, 현대 관용구, 학술·정책 한자어에 집중합니다.',
  },
  'business-japanese': {
    priorityDomains: ['professional', 'social'],
    seriesIds: ['ser:b1-work-tokyo', 'ser:b2-seminar-project'],
    vocabTarget: 250,
    episodeTarget: 6,
    branchingTarget: 5,
    focusEn: 'Workplace keigo, business email cushions, meetings, negotiations, and formal collocations.',
    focusKo: '직장 경어, 비즈니스 쿠션어, 회의·협상 표현, 격식 연어와 실전 분기 시나리오.',
  },
  'academic-reading': {
    priorityDomains: ['academic', 'professional'],
    seriesIds: ['ser:b2-seminar-project', 'ser:c1-media-society', 'ser:c1-language-mind'],
    vocabTarget: 350,
    episodeTarget: 8,
    branchingTarget: 3,
    focusEn: 'Research vocabulary, seminar expressions, formal register swaps, and productive affixes.',
    focusKo: '학술·논문 어휘, 세미나 발표 표현, 문어체 바꿔쓰기, 한자 접사에 집중합니다.',
  },
  'hanja-accelerated': {
    priorityDomains: ['academic', 'professional', 'social'],
    seriesIds: ['ser:b1-work-tokyo', 'ser:b2-seminar-project', 'ser:c1-media-society'],
    vocabTarget: 300,
    episodeTarget: 6,
    branchingTarget: 3,
    focusEn: 'Corroborated Sino-Korean cognates, Hanja false-friend traps, and Korean-ambiguous distinctions.',
    focusKo: '검증된 한자 동계어 가속, 가짜 동족어 경계, 한국어권 혼동 뉘앙스 구별에 집중합니다.',
  },
  'kanji-mastery': {
    priorityDomains: ['everyday', 'academic'],
    seriesIds: ['ser:a2-clinic-care', 'ser:b2-craft-japan', 'ser:c1-language-mind'],
    vocabTarget: 250,
    episodeTarget: 6,
    branchingTarget: 2,
    focusEn: 'Jōyō kanji compounds, prefix/suffix word families, homophones, and reading accuracy.',
    focusKo: '상용한자 복합어, 접두·접미 어휘 가족, 동음이의어 및 문맥 읽기에 집중합니다.',
  },
  'active-speaking': {
    priorityDomains: ['everyday', 'social', 'travel', 'professional'],
    seriesIds: ['ser:a1-tokyo-week', 'ser:a2-cafe-friends', 'ser:b1-work-tokyo'],
    vocabTarget: 180,
    episodeTarget: 5,
    branchingTarget: 6,
    focusEn: 'Active recall production, branching dialogues, mora/pitch contrasts, and paraphrasing.',
    focusKo: '능동 산출, 실전 분기 대화, 모라·피치 대조, 상황별 바꿔쓰기에 집중합니다.',
  },
};

/**
 * Builds an actionable personalized pathway blueprint from real learner evidence.
 * Strictly read-only — NEVER auto-enrolls hundreds of FSRS cards.
 */
export function buildPathwayBlueprint(params: {
  preset: LearningGoalPreset;
  preferences: LearnerPreferences;
  targets: MemoryTarget[];
  vocabById: Map<string, LexicalEntry>;
  series?: ImmersionSeries[];
  now?: Date;
}): PathwayBlueprint {
  const { preset, preferences, targets, vocabById, now = new Date() } = params;
  const meta = LEARNING_GOAL_PRESETS.find((g) => g.id === preset) || LEARNING_GOAL_PRESETS[0];
  const cfg = PATHWAY_CONFIG[preset] || PATHWAY_CONFIG['everyday-fluency'];
  const levelSet = new Set(meta.preferredLevels);

  // Count real introduced & established lexemes in target levels
  const introducedSet = new Set<string>();
  const establishedSet = new Set<string>();
  const productiveSet = new Set<string>();

  for (const t of targets) {
    if (t.entityType !== 'lexeme' || t.suspended) continue;
    const e = vocabById.get(t.entityId);
    if (e?.level && !levelSet.has(e.level)) continue;
    const st = getKnowledgeState(t, now);
    if (st !== 'unseen') introducedSet.add(t.entityId);
    if (st === 'established' || st === 'maintenance') {
      establishedSet.add(t.entityId);
      if (t.ability === 'vocab-production') productiveSet.add(t.entityId);
    }
  }

  const completedEpisodesMap = preferences.completedSeriesEpisodes || {};
  const completedInPathwaySeries = cfg.seriesIds.reduce(
    (sum, sid) => sum + (completedEpisodesMap[sid]?.length || 0),
    0
  );
  const completedBranchingCount = (preferences.completedBranchingIds || []).length;
  const checkpoint = preferences.pathwayCheckpoints?.[preset];
  const checkpointPassed = Boolean(checkpoint && checkpoint.total > 0 && checkpoint.score / checkpoint.total >= 0.7);

  const milestones: PathwayMilestone[] = [
    {
      id: 'ms:vocab-started',
      labelEn: `Study ${Math.min(40, Math.round(cfg.vocabTarget / 4))} pathway words (${meta.preferredLevels.join('–')})`,
      labelKo: `경로 핵심 어휘 ${Math.min(40, Math.round(cfg.vocabTarget / 4))}개 학습 시작 (${meta.preferredLevels.join('–')})`,
      current: introducedSet.size,
      target: Math.min(40, Math.round(cfg.vocabTarget / 4)),
      completed: introducedSet.size >= Math.min(40, Math.round(cfg.vocabTarget / 4)),
    },
    {
      id: 'ms:vocab-established',
      labelEn: `Establish ${cfg.vocabTarget} words in FSRS long-term memory`,
      labelKo: `FSRS 장기 기억에 ${cfg.vocabTarget}개 어휘 정착`,
      current: establishedSet.size,
      target: cfg.vocabTarget,
      completed: establishedSet.size >= cfg.vocabTarget,
    },
    {
      id: 'ms:series-episodes',
      labelEn: `Complete ${cfg.episodeTarget} connected story episodes`,
      labelKo: `연속 스토리 에피소드 ${cfg.episodeTarget}편 완료`,
      current: completedInPathwaySeries,
      target: cfg.episodeTarget,
      completed: completedInPathwaySeries >= cfg.episodeTarget,
    },
    {
      id: 'ms:branching',
      labelEn: `Complete ${cfg.branchingTarget} situational branching dialogues`,
      labelKo: `실전 분기 시나리오 ${cfg.branchingTarget}개 완료`,
      current: completedBranchingCount,
      target: cfg.branchingTarget,
      completed: completedBranchingCount >= cfg.branchingTarget,
    },
    {
      id: 'ms:checkpoint',
      labelEn: 'Pass the Pathway Fluency Checkpoint (70%+)',
      labelKo: '학습 경로 유창성 체크포인트 통과 (70% 이상)',
      current: checkpointPassed ? 1 : 0,
      target: 1,
      completed: checkpointPassed,
    },
  ];

  const totalRatio =
    milestones.reduce((acc, m) => acc + Math.min(1, m.current / Math.max(1, m.target)), 0) /
    milestones.length;

  return {
    preset,
    titleEn: meta.labelEn,
    titleKo: meta.labelKo,
    descriptionEn: meta.descriptionEn,
    descriptionKo: meta.descriptionKo,
    targetLevels: meta.preferredLevels,
    priorityDomains: cfg.priorityDomains,
    recommendedSeriesIds: cfg.seriesIds,
    focusSummaryEn: cfg.focusEn,
    focusSummaryKo: cfg.focusKo,
    milestones,
    overallProgressPct: Math.round(totalRatio * 100),
    checkpointPassed,
    lastCheckpointScore: checkpoint
      ? { score: checkpoint.score, total: checkpoint.total, completedAt: checkpoint.completedAt }
      : undefined,
  };
}

export interface DepthRecommendation {
  kind: 'due-reviews' | 'activate-production' | 'continue-series' | 'branching-practice' | 'new-lesson';
  titleEn: string;
  titleKo: string;
  detailEn: string;
  detailKo: string;
  ctaLabelEn: string;
  ctaLabelKo: string;
  targetTab: 'today' | 'academy' | 'immersion' | 'practice';
}

export function recommendNextDepthAction(params: {
  dueCount: number;
  targets: MemoryTarget[];
  pathway: PathwayBlueprint;
  now?: Date;
}): DepthRecommendation {
  const { dueCount, targets, pathway, now = new Date() } = params;

  if (dueCount >= 5) {
    return {
      kind: 'due-reviews',
      titleEn: `Clear ${dueCount} due FSRS reviews first`,
      titleKo: `먼저 예정된 FSRS 복습 ${dueCount}건을 완료하세요`,
      detailEn: 'Protecting scheduled memory intervals always yields the highest long-term retention.',
      detailKo: '예정된 기억 간격을 지키는 것이 장기 파지 효율을 가장 크게 높입니다.',
      ctaLabelEn: 'Start Due Reviews',
      ctaLabelKo: '복습 시작',
      targetTab: 'today',
    };
  }

  let receptiveEst = 0;
  let productiveEst = 0;
  for (const t of targets) {
    if (t.entityType !== 'lexeme' || t.suspended) continue;
    const st = getKnowledgeState(t, now);
    if (st === 'established' || st === 'maintenance' || st === 'reviewing') {
      if (t.ability === 'vocab-meaning') receptiveEst++;
      if (t.ability === 'vocab-production') productiveEst++;
    }
  }

  if (receptiveEst >= 12 && productiveEst < receptiveEst * 0.4) {
    return {
      kind: 'activate-production',
      titleEn: 'Bridge your receptive-to-active vocabulary gap',
      titleKo: '수용 어휘를 능동 산출로 전환해 보세요',
      detailEn: `You recognize ${receptiveEst} words reliably, while ${productiveEst} are active in production. Try the Active Fluency Studio.`,
      detailKo: `수용 인지는 ${receptiveEst}개이지만 능동 산출은 ${productiveEst}개입니다. 능동 유창성 스튜디오로 전환해 보세요.`,
      ctaLabelEn: 'Open Fluency Studio',
      ctaLabelKo: '능동 유창성 스튜디오',
      targetTab: 'practice',
    };
  }

  const seriesMs = pathway.milestones.find((m) => m.id === 'ms:series-episodes');
  if (seriesMs && !seriesMs.completed) {
    return {
      kind: 'continue-series',
      titleEn: `Continue your ${pathway.titleEn} story series`,
      titleKo: `${pathway.titleKo} 추천 연속 스토리를 읽어 보세요`,
      detailEn: `Progress: ${seriesMs.current}/${seriesMs.target} episodes. Reading recurring vocabulary in story context deepens intuition.`,
      detailKo: `진행도: ${seriesMs.current}/${seriesMs.target}편. 같은 어휘를 연속 이야기 속에서 만나면 용법 감각이 깊어집니다.`,
      ctaLabelEn: 'Open Story Series',
      ctaLabelKo: '연속 스토리 열기',
      targetTab: 'immersion',
    };
  }

  const branchMs = pathway.milestones.find((m) => m.id === 'ms:branching');
  if (branchMs && !branchMs.completed) {
    return {
      kind: 'branching-practice',
      titleEn: 'Practice a deterministic real-world scenario',
      titleKo: '실전 분기 시나리오로 말하기 판단을 연습하세요',
      detailEn: `Completed ${branchMs.current}/${branchMs.target}. Test register and lexical choice in realistic Japanese dialogues.`,
      detailKo: `완료 ${branchMs.current}/${branchMs.target}개. 실제 상황에서 격식과 어휘 선택 감각을 점검합니다.`,
      ctaLabelEn: 'Open Scenarios',
      ctaLabelKo: '분기 시나리오 열기',
      targetTab: 'practice',
    };
  }

  return {
    kind: 'new-lesson',
    titleEn: 'Advance to your next structured vocabulary lesson',
    titleKo: '다음 정규 어휘 레슨으로 나아가세요',
    detailEn: 'Your review queue is calm — great timing to add a bounded micro-lesson with collocations and examples.',
    detailKo: '복습 대기열이 여유롭습니다. 연어와 예문이 포함된 다음 마이크로 레슨을 시작해 보세요.',
    ctaLabelEn: 'Browse Academy',
    ctaLabelKo: '아카데미 열기',
    targetTab: 'academy',
  };
}

// ---------------------------------------------------------------------------
// Active Fluency Studio — Controlled Paraphrasing (Honest Self-Assessment)
// ---------------------------------------------------------------------------

export interface ParaphraseDrill {
  id: string;
  level: CEFRLevel;
  direction: 'casual-to-polite' | 'polite-to-formal' | 'basic-to-collocation' | 'direct-to-softened';
  sourceJa: string;
  sourceEn: string;
  sourceKo: string;
  goalEn: string;
  goalKo: string;
  modelAnswers: { ja: string; reading: string; noteEn: string; noteKo: string }[];
}

export const PARAPHRASE_DRILLS: ParaphraseDrill[] = [
  {
    id: 'para:01',
    level: 'A1',
    direction: 'casual-to-polite',
    sourceJa: '袋いらない。',
    sourceEn: 'I do not need a bag. (casual)',
    sourceKo: '봉투 필요 없어. (반말)',
    goalEn: 'Rephrase politely for a convenience store clerk.',
    goalKo: '편의점 직원에게 정중하게 바꿔 말해 보세요.',
    modelAnswers: [
      { ja: '袋はいりません。', reading: 'ふくろはいりません。', noteEn: 'Clear polite standard.', noteKo: '가장 표준적인 정중 표현입니다.' },
      { ja: '袋は大丈夫です。', reading: 'ふくろはだいじょうぶです。', noteEn: 'Natural soft refusal in Japan.', noteKo: '일본에서 가장 흔한 부드러운 거절입니다.' },
    ],
  },
  {
    id: 'para:02',
    level: 'A2',
    direction: 'basic-to-collocation',
    sourceJa: 'たくさん時間を使った。',
    sourceEn: 'I used a lot of time. (literal)',
    sourceKo: '시간을 많이 썼다. (직역)',
    goalEn: 'Use the natural Japanese collocation for investing effort/time.',
    goalKo: '공을 들여 시간을 쏟는 자연스러운 일본어 연어로 바꿔 보세요.',
    modelAnswers: [
      { ja: 'たくさん時間をかけた。', reading: 'たくさんじかんをかけた。', noteEn: '時間をかける expresses careful investment of time.', noteKo: '時間をかける가 정성을 들여 시간을 쏟는 자연스러운 연어입니다.' },
    ],
  },
  {
    id: 'para:03',
    level: 'A2',
    direction: 'basic-to-collocation',
    sourceJa: '風邪をもらった。',
    sourceEn: 'I got a cold. (unnatural literal verb)',
    sourceKo: '감기에 걸렸다. (부자연스러운 직역)',
    goalEn: 'Replace with the idiomatic Japanese verb for catching a cold.',
    goalKo: '일본어에서 감기에 걸릴 때 쓰는 고유 연어로 바꿔 보세요.',
    modelAnswers: [
      { ja: '風邪をひいた。', reading: 'かぜをひいた。', noteEn: 'Always 風邪をひく (never もらう/取る).', noteKo: '감기는 항상 風邪をひく로 씁니다.' },
    ],
  },
  {
    id: 'para:04',
    level: 'A2',
    direction: 'direct-to-softened',
    sourceJa: '土曜日は行けません。',
    sourceEn: 'I cannot go on Saturday. (too direct)',
    sourceKo: '토요일에는 못 갑니다. (너무 직설적)',
    goalEn: 'Soften the refusal warmly with Japanese cushions.',
    goalKo: '일본어 쿠션어로 상대를 배려하며 부드럽게 거절해 보세요.',
    modelAnswers: [
      { ja: 'せっかくですが、土曜日はちょっと予定がありまして…。', reading: 'せっかくですが、どようびはちょっとよていがありまして…。', noteEn: 'せっかく + ちょっと… softens refusal naturally.', noteKo: 'せっかく와 ちょっと…를 쓰면 부드럽게 거절할 수 있습니다.' },
    ],
  },
  {
    id: 'para:05',
    level: 'B1',
    direction: 'basic-to-collocation',
    sourceJa: '旅行の予定を作った。',
    sourceEn: 'I made a travel plan. (basic verb 作る)',
    sourceKo: '여행 계획을 만들었다. (기본 동사 作る)',
    goalEn: 'Upgrade to the natural collocation for drafting a structured plan.',
    goalKo: '계획을 세울 때 더 자연스러운 일본어 연어로 바꿔 보세요.',
    modelAnswers: [
      { ja: '旅行の予定を立てた。', reading: 'りょこうのよていをたてた。', noteEn: '予定/計画を立てる is the standard collocation.', noteKo: '予定·計画에는 立てる가 자연스럽습니다.' },
    ],
  },
  {
    id: 'para:06',
    level: 'B1',
    direction: 'polite-to-formal',
    sourceJa: 'わかりました。確認します。',
    sourceEn: 'Got it. I will check. (polite casual-office)',
    sourceKo: '알겠습니다. 확인하겠습니다. (일반 정중체)',
    goalEn: 'Upgrade to formal workplace keigo for a manager or client.',
    goalKo: '상사나 거래처에 맞는 비즈니스 격식 경어로 바꿔 보세요.',
    modelAnswers: [
      { ja: '承知いたしました。確認いたします。', reading: 'しょうちいたしました。かくにんいたします。', noteEn: '承知いたしました + いたします is gold-standard keigo.', noteKo: '상사·고객에게는 承知いたしました·確認いたします가 정확합니다.' },
    ],
  },
  {
    id: 'para:07',
    level: 'B1',
    direction: 'basic-to-collocation',
    sourceJa: '経験をたくさん集めた。',
    sourceEn: 'I collected lots of experience. (unnatural)',
    sourceKo: '경험을 많이 모았다. (부자연스러움)',
    goalEn: 'Use the natural Japanese verb for accumulating experience.',
    goalKo: '경험을 쌓는 자연스러운 일본어 연어로 바꿔 보세요.',
    modelAnswers: [
      { ja: '経験をたくさん積んだ。', reading: 'けいけんをたくさんつんだ。', noteEn: '経験を積む directly parallels Korean "경험을 쌓다".', noteKo: '한국어 "경험을 쌓다"처럼 経験を積む를 씁니다.' },
    ],
  },
  {
    id: 'para:08',
    level: 'B1',
    direction: 'direct-to-softened',
    sourceJa: 'この資料を明日までに見てください。',
    sourceEn: 'Please look at this document by tomorrow. (plain request)',
    sourceKo: '이 자료를 내일까지 봐 주세요. (평이한 요청)',
    goalEn: 'Add a polite business cushion and respectful confirmation verb.',
    goalKo: '비즈니스 쿠션어와 격식 있는 확인 요청으로 다듬어 보세요.',
    modelAnswers: [
      { ja: 'お手数をおかけしますが、明日までにご確認をお願いいたします。', reading: 'おてすうをおかけしますが、あしたまでにごかくにんをおねがいいたします。', noteEn: 'お手数をおかけしますが cushions the workload politely.', noteKo: 'お手数をおかけしますが와 ご確認をお願いいたします가 정중합니다.' },
    ],
  },
  {
    id: 'para:09',
    level: 'B2',
    direction: 'polite-to-formal',
    sourceJa: '会議で意見を言いました。',
    sourceEn: 'I said my opinion at the meeting.',
    sourceKo: '회의에서 의견을 말했다.',
    goalEn: 'Elevate to formal academic/business wording.',
    goalKo: '학술·비즈니스 보고에 맞는 격식 연어로 격상해 보세요.',
    modelAnswers: [
      { ja: '会議で意見を述べました。', reading: 'かいぎでいけんをのべました。', noteEn: '意見を述べる sounds polished in presentations and reports.', noteKo: '意見を述べる는 발표·보고서에 적합한 격식 연어입니다.' },
    ],
  },
  {
    id: 'para:10',
    level: 'B2',
    direction: 'basic-to-collocation',
    sourceJa: 'この政策は経済に大きい影響を作った。',
    sourceEn: 'This policy created a big effect on the economy. (unnatural)',
    sourceKo: '이 정책은 경제에 큰 영향을 만들었다. (오류 연어)',
    goalEn: 'Use the canonical Japanese collocation for exerting influence.',
    goalKo: '영향을 미치다에 해당하는 정확한 일본어 연어로 고쳐 보세요.',
    modelAnswers: [
      { ja: 'この政策は経済に大きな影響を与えた。', reading: 'このせいさくはけいざいにおおきなえいきょうをあたえた。', noteEn: '影響を与える (or 影響を及ぼす in C1 prose).', noteKo: '影響を与える(또는 격식체 影響を及ぼす)를 씁니다.' },
    ],
  },
  {
    id: 'para:11',
    level: 'B2',
    direction: 'polite-to-formal',
    sourceJa: '遅れてすみませんでした。',
    sourceEn: 'Sorry I was late. (everyday apology)',
    sourceKo: '늦어서 죄송합니다. (일상 사과)',
    goalEn: 'Upgrade to a formal client apology with recovery phrasing.',
    goalKo: '거래처에 대한 공식적인 비즈니스 사과로 바꿔 보세요.',
    modelAnswers: [
      { ja: '遅くなり、大変ご迷惑をおかけして申し訳ありません。', reading: 'おそくなり、たいへんごめいわくをおかけしてもうしわけありません。', noteEn: 'Acknowledges inconvenience caused (ご迷惑) explicitly.', noteKo: 'ご迷惑をおかけして申し訳ありません이 표준 비즈니스 사과입니다.' },
    ],
  },
  {
    id: 'para:12',
    level: 'C1',
    direction: 'polite-to-formal',
    sourceJa: '新しい問題が出てきました。',
    sourceEn: 'A new problem came up. (spoken)',
    sourceKo: '새로운 문제가 나왔다. (구어)',
    goalEn: 'Rewrite in crisp academic/report Japanese.',
    goalKo: '논문·정책 보고서에 어울리는 격식 문어체로 바꿔 보세요.',
    modelAnswers: [
      { ja: '新たな課題が生じた。', reading: 'あらたなかだいがしょうじた。', noteEn: '新たな課題が生じる is authentic C1 formal prose.', noteKo: '新たな課題が生じる가 고급 보고서의 자연스러운 문어체입니다.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Active Fluency Studio — Lexical Error Correction (Deterministic Choice)
// ---------------------------------------------------------------------------

export interface ErrorCorrectionDrill {
  id: string;
  level: CEFRLevel;
  errorType: 'collocation' | 'counter' | 'false-friend' | 'register' | 'transitivity';
  flawedSentenceJa: string;
  flawedPart: string;
  contextEn: string;
  contextKo: string;
  options: string[];
  correctOption: string;
  explanationEn: string;
  explanationKo: string;
}

export const LEXICAL_ERROR_CORRECTION_DRILLS: ErrorCorrectionDrill[] = [
  {
    id: 'err:01',
    level: 'A1',
    errorType: 'counter',
    flawedSentenceJa: 'レストランで「二個です」と言った。',
    flawedPart: '二個です',
    contextEn: 'Telling a restaurant host there are 2 people in your party.',
    contextKo: '식당 직원에게 일행이 2명이라고 말할 때.',
    options: ['二人です', '二本です', '二枚です', '二匹です'],
    correctOption: '二人です',
    explanationEn: 'People use 人 (一人 ひとり, 二人 ふたり, 三人 さんにん); 個 is for small inanimate objects.',
    explanationKo: '사람은 人(ひとり·ふたり)으로 세며, 個는 작은 사물에만 씁니다.',
  },
  {
    id: 'err:02',
    level: 'A1',
    errorType: 'collocation',
    flawedSentenceJa: '毎日薬を食べます。',
    flawedPart: '食べます',
    contextEn: 'Saying you take medicine every day.',
    contextKo: '매일 약을 먹는다고 말할 때.',
    options: ['飲みます', '切ります', '乗ります', '開けます'],
    correctOption: '飲みます',
    explanationEn: 'Unlike Korean "약을 먹다", Japanese ALWAYS uses 薬を飲む (drink/swallow medicine), even for pills!',
    explanationKo: '한국어는 "약을 먹다"지만 일본어는 알약도 반드시 薬を飲む를 씁니다!',
  },
  {
    id: 'err:03',
    level: 'A2',
    errorType: 'counter',
    flawedSentenceJa: '図書館で本を三枚借りました。',
    flawedPart: '三枚',
    contextEn: 'Borrowing 3 bound books at the library.',
    contextKo: '도서관에서 책 3권을 빌렸을 때.',
    options: ['三冊', '三本', '三台', '三杯'],
    correctOption: '三冊',
    explanationEn: 'Bound books use 冊 (さんさつ); 枚 is for flat thin sheets like paper or tickets.',
    explanationKo: '제본된 책은 冊(さつ)을 씁니다. 枚는 종이·표처럼 얇고 평평한 물건용입니다.',
  },
  {
    id: 'err:04',
    level: 'A2',
    errorType: 'false-friend',
    flawedSentenceJa: '友達に「手紙をトイレに置いてください」と言った。',
    flawedPart: '手紙',
    contextEn: 'Korean learner trying to say "toilet paper" (휴지) — watch Hanja false friend!',
    contextKo: '한국어 "휴지(手紙?)"를 일본어 手紙로 잘못 쓴 대표적인 가짜 동족어 실수!',
    options: ['トイレットペーパー', '新聞', '切手', '葉書'],
    correctOption: 'トイレットペーパー',
    explanationEn: 'Japanese 手紙 (てがみ) means a letter (편지), NOT tissue/toilet paper!',
    explanationKo: '일본어 手紙(てがみ)는 "편지"입니다. 화장지는 トイレットペーパー/ティッシュ를 씁니다.',
  },
  {
    id: 'err:05',
    level: 'A2',
    errorType: 'transitivity',
    flawedSentenceJa: '風が吹いてドアを開けました。',
    flawedPart: 'ドアを開けました',
    contextEn: 'The wind blew and the door opened by itself (no human agent).',
    contextKo: '바람이 불어 문이 저절로 열렸을 때.',
    options: ['ドアが開きました', 'ドアを閉めました', 'ドアを付けました', 'ドアを出しました'],
    correctOption: 'ドアが開きました',
    explanationEn: 'Intransitive 開く (あく) describes a door opening spontaneously; 開ける requires an intentional agent.',
    explanationKo: '문이 저절로 열릴 때는 자동사 ドアが開く(あく)를 써야 합니다.',
  },
  {
    id: 'err:06',
    level: 'B1',
    errorType: 'false-friend',
    flawedSentenceJa: 'この部屋は静かだからよく勉強します。(meaning: "study" OK, but what about 勉強します at a shop?) → 店長は「もう少し勉強します」と言った。',
    flawedPart: '勉強します',
    contextEn: 'Wait: in a price negotiation, a shopkeeper saying 勉強します means...',
    contextKo: '상점 주인이 가격 흥정 중 "もう少し勉強します"라고 말했을 때의 정확한 뜻은?',
    options: ['少し安くします (give a discount)', '教科書を読みます', '試験を受けます', '店を閉めます'],
    correctOption: '少し安くします (give a discount)',
    explanationEn: 'In Kansai/merchant usage, 勉強する idiomatically means "lower the price / give a deal"!',
    explanationKo: '상거래에서 勉強する는 "공부하다"가 아니라 "가격을 깎아 드리다"라는 관용 표현입니다!',
  },
  {
    id: 'err:07',
    level: 'B1',
    errorType: 'collocation',
    flawedSentenceJa: '約束を壊してしまって申し訳ない。',
    flawedPart: '壊して',
    contextEn: 'Apologizing for breaking a promise.',
    contextKo: '약속을 어긴 것을 사과할 때.',
    options: ['破って', '切って', '落として', '止めて'],
    correctOption: '破って',
    explanationEn: 'Promises and rules collocate with 破る (やぶる = break/violate), not 壊す (physically break an object).',
    explanationKo: '약속·규칙을 어길 때는 壊す가 아니라 約束を破る(やぶる)를 씁니다.',
  },
  {
    id: 'err:08',
    level: 'B1',
    errorType: 'register',
    flawedSentenceJa: '部長に対して「了解しました！」と返信した。',
    flawedPart: '了解しました',
    contextEn: 'Replying professionally to a department manager (部長).',
    contextKo: '부장님 지시에 격식 있게 회신할 때.',
    options: ['承知いたしました', 'わかったよ', 'オッケーです', 'いいですよ'],
    correctOption: '承知いたしました',
    explanationEn: '了解 carries a peer/top-down nuance in Japanese business; use 承知いたしました (or かしこまりました) upward.',
    explanationKo: '일본 직장에서는 상사에게 了解しました 대신 承知いたしました를 써야 예의에 맞습니다.',
  },
  {
    id: 'err:09',
    level: 'B1',
    errorType: 'false-friend',
    flawedSentenceJa: '友達と「愛人」の話をした。(meaning: boyfriend/girlfriend 애인)',
    flawedPart: '愛人',
    contextEn: 'Korean learner referring to their boyfriend/girlfriend (애인).',
    contextKo: '한국어 "애인"을 일본어 愛人으로 직역한 위험한 가짜 동족어!',
    options: ['恋人', '親友', '知人', '同僚'],
    correctOption: '恋人',
    explanationEn: 'Japanese 愛人 (あいじん) means a mistress/extramarital affair partner! Use 恋人 (こいびと) for boyfriend/girlfriend.',
    explanationKo: '일본어 愛人은 "불륜 상대·내연녀"를 뜻합니다! 애인은 반드시 恋人(こいびと)를 쓰세요.',
  },
  {
    id: 'err:10',
    level: 'B2',
    errorType: 'collocation',
    flawedSentenceJa: '新しい技術が社会に大きな影響をあげた。',
    flawedPart: 'あげた',
    contextEn: 'Stating that new technology had a major impact on society.',
    contextKo: '신기술이 사회에 큰 영향을 미쳤다고 서술할 때.',
    options: ['与えた', '作った', '払った', '取った'],
    correctOption: '与えた',
    explanationEn: 'Standard collocation is 影響を与える (or formal 影響を及ぼす), never あげる.',
    explanationKo: '영향을 미치다는 반드시 影響を与える(또는 影響を及ぼす)로 결합합니다.',
  },
  {
    id: 'err:11',
    level: 'B2',
    errorType: 'register',
    flawedSentenceJa: '面接官に「貴社を志望した理由は…」と口頭で話した。',
    flawedPart: '貴社',
    contextEn: 'Speaking out loud during a face-to-face job interview.',
    contextKo: '구두 면접 자리에서 지원 회사를 지칭할 때.',
    options: ['御社', '自社', '当社', '弊社'],
    correctOption: '御社',
    explanationEn: 'Use 御社 (おんしゃ) when speaking and 貴社 (きしゃ) in writing—because きしゃ has too many spoken homophones!',
    explanationKo: '구두 면접은 御社(おんしゃ), 서류·이메일은 貴社(きしゃ)를 구분해 씁니다.',
  },
  {
    id: 'err:12',
    level: 'C1',
    errorType: 'collocation',
    flawedSentenceJa: '長年の努力がついに実を作った。',
    flawedPart: '実を作った',
    contextEn: 'Expressing idiomatically that years of effort finally bore fruit.',
    contextKo: '오랜 노력이 마침내 결실을 맺었다고 관용적으로 표현할 때.',
    options: ['実を結んだ', '実を切った', '実を置いた', '実を引いた'],
    correctOption: '実を結んだ',
    explanationEn: 'The fixed idiom is 実を結ぶ (みをむすぶ = bear fruit / come to fruition).',
    explanationKo: '고정 관용구는 実を結ぶ(결실을 맺다)입니다.',
  },
];

// ---------------------------------------------------------------------------
// Counter Practice Quiz Generator (Deterministic, focuses on irregular/sound-change forms)
// ---------------------------------------------------------------------------

export interface CounterQuizQuestion {
  id: string;
  counterSpec: CounterSpec;
  promptNum: string;
  kanjiForm: string;
  correctReading: string;
  flag: 'irregular' | 'rendaku' | 'gemination' | null;
  options: string[];
}

export function buildCounterPracticeQuiz(
  counters: CounterSpec[],
  levelFilter?: CEFRLevel | 'all',
  count = 10
): CounterQuizQuestion[] {
  const pool =
    levelFilter && levelFilter !== 'all'
      ? counters.filter((c) => c.level === levelFilter)
      : counters;
  const effectivePool = pool.length >= 3 ? pool : counters;
  if (effectivePool.length === 0) return [];

  const questions: CounterQuizQuestion[] = [];
  for (let i = 0; i < effectivePool.length && questions.length < count; i++) {
    const ctr = effectivePool[i];
    // Prioritize flagged (irregular/rendaku/gemination) forms for real educational value!
    const flagged = ctr.forms.filter((f) => f.flag !== null);
    const chosen = flagged.length > 0 ? flagged[i % flagged.length] : ctr.forms[i % ctr.forms.length];
    if (!chosen) continue;

    // Generate plausible phonetic distractors around the counter reading
    const baseRead = chosen.reading.split(' / ')[0];
    const distractors = new Set<string>();
    const rawNumRead: Record<string, string> = {
      '1': 'いち', '2': 'に', '3': 'さん', '4': 'し', '5': 'ご',
      '6': 'ろく', '7': 'しち', '8': 'はち', '9': 'く', '10': 'じゅう', '?': 'なに',
    };
    const naive = `${rawNumRead[chosen.num] || 'いち'}${ctr.reading}`;
    if (naive !== baseRead) distractors.add(naive);

    // Add readings from other forms of the same counter or mutated rendaku/gemination
    if (baseRead.includes('っ')) {
      distractors.add(baseRead.replace('っ', 'ち'));
    } else if (baseRead.length > 2) {
      distractors.add(baseRead.slice(0, 1) + 'っ' + baseRead.slice(2));
    }
    for (const f of ctr.forms) {
      const fr = f.reading.split(' / ')[0];
      if (fr !== baseRead && distractors.size < 3) {
        distractors.add(fr);
      }
    }
    const rawOpts = [baseRead, ...Array.from(distractors).slice(0, 3)];
    const shift = i % rawOpts.length;
    const options = [...rawOpts.slice(shift), ...rawOpts.slice(0, shift)];

    questions.push({
      id: `cq:${ctr.id}:${chosen.num}`,
      counterSpec: ctr,
      promptNum: chosen.num,
      kanjiForm: chosen.kanji,
      correctReading: baseRead,
      flag: chosen.flag,
      options,
    });
  }
  return questions;
}

// ---------------------------------------------------------------------------
// Contextual Situation-to-Expression Production Drills
// ---------------------------------------------------------------------------

export interface ContextualProductionItem {
  id: string;
  expression: PracticalExpression;
  scenarioTitleEn: string;
  scenarioTitleKo: string;
  acceptedForms: string[];
}

export function buildContextualProductionDrills(
  expressions: PracticalExpression[],
  scenarios: SituationalScenario[],
  level?: CEFRLevel | 'all',
  count = 8
): ContextualProductionItem[] {
  const scnById = new Map(scenarios.map((s) => [s.id, s]));
  const filtered =
    level && level !== 'all' ? expressions.filter((e) => e.level === level) : expressions;
  const pool = filtered.length >= 4 ? filtered : expressions;
  return pool.slice(0, count).map((expr) => {
    const scn = scnById.get(expr.situation);
    return {
      id: `cprod:${expr.id}`,
      expression: expr,
      scenarioTitleEn: scn?.titleEn || expr.situation,
      scenarioTitleKo: scn?.titleKo || expr.situation,
      acceptedForms: [expr.ja, expr.reading, ...(expr.variations || [])].filter(Boolean),
    };
  });
}

// ---------------------------------------------------------------------------
// Delayed Transfer Challenge Selector (Items established/reviewing >24h ago with fresh context)
// ---------------------------------------------------------------------------

export interface DelayedTransferItem {
  target: MemoryTarget;
  entry: LexicalEntry;
  exampleJa: string;
  exampleEn: string;
  exampleKo: string;
  exampleDe?: string;
  senseIndex: number;
  daysSinceLastReview: number;
}

export function buildDelayedTransferChallenges(
  targets: MemoryTarget[],
  vocabById: Map<string, LexicalEntry>,
  now = new Date(),
  limit = 8
): DelayedTransferItem[] {
  const out: DelayedTransferItem[] = [];
  const seenLex = new Set<string>();
  const nowMs = now.getTime();

  for (const t of targets) {
    if (t.entityType !== 'lexeme' || t.suspended || seenLex.has(t.entityId)) continue;
    const st = getKnowledgeState(t, now);
    if (st !== 'reviewing' && st !== 'established' && st !== 'maintenance') continue;
    const lastMs = t.card.last_review ? Date.parse(t.card.last_review) : 0;
    const daysSince = lastMs > 0 ? Math.max(0, (nowMs - lastMs) / 86_400_000) : 0;
    if (daysSince < 1) continue; // Strictly delayed (>24h since last review)
    const entry = vocabById.get(t.entityId);
    if (!entry || !entry.examples || entry.examples.length === 0) continue;
    // Contextual transfer must stay on the exact graded sense. Prefer a new
    // eligible example of that sense, not the next example of another meaning.
    const senseIndex=t.senseIndex??entry.instructionSense??0;
    const eligible=entry.examples.filter(e=>!e.referenceOnly&&(e.senseIndex??(entry.senses.length===1?entry.senses[0].index:-1))===senseIndex);
    if(!eligible.length)continue;
    const ex=eligible[1]??eligible[0];
    seenLex.add(t.entityId);
    out.push({
      target: t,
      entry,
      exampleJa: ex.ja,
      exampleEn: ex.en,
      exampleKo: ex.ko,
      exampleDe: ex.de,
      senseIndex,
      daysSinceLastReview: Math.round(daysSince * 10) / 10,
    });
    if (out.length >= limit) break;
  }
  return out;
}
