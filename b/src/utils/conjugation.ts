import { LevelId } from '../types/curriculum';

export type VerbGroup = 'godan' | 'ichidan' | 'irregular';
export type AdjectiveGroup = 'i_adj' | 'na_adj';

export type VerbFormKey =
  | 'dictionary'
  | 'polite'
  | 'politeNegative'
  | 'politePast'
  | 'negative'
  | 'past'
  | 'teForm'
  | 'potential'
  | 'passive'
  | 'causative'
  | 'causativePassive'
  | 'volitional'
  | 'conditionalBa'
  | 'imperative';

export interface VerbEntry {
  id: string;
  dictionary: string;
  reading: string;
  meaning: string;
  group: VerbGroup;
  level: LevelId;
  koreanEquivalent: string;
  transitivity?: 'transitive' | 'intransitive' | 'both';
}

export interface AdjectiveEntry {
  id: string;
  dictionary: string;
  reading: string;
  meaning: string;
  group: AdjectiveGroup;
  level: LevelId;
  koreanEquivalent: string;
}

export interface ConjugatedVerbForms {
  dictionary: string;
  polite: string;
  politeNegative: string;
  politePast: string;
  negative: string;
  past: string;
  teForm: string;
  potential: string;
  passive: string;
  causative: string;
  causativePassive: string;
  volitional: string;
  conditionalBa: string;
  imperative: string;
}

export interface ConjugatedAdjectiveForms {
  presentPlain: string;
  presentPolite: string;
  negativePlain: string;
  negativePolite: string;
  pastPlain: string;
  pastPolite: string;
  pastNegativePlain: string;
  teForm: string;
  adverbial: string;
  conditionalBa: string;
}

export type AdjectiveFormKey = keyof ConjugatedAdjectiveForms;

export const ADJECTIVE_FORM_LABELS: Record<
  AdjectiveFormKey,
  { label: string; jpLabel: string; usageHint: string }
> = {
  presentPlain: {
    label: 'Present Plain',
    jpLabel: '普通形・現在',
    usageHint: 'Casual non-past predicate (高い / 静かだ).',
  },
  presentPolite: {
    label: 'Present Polite',
    jpLabel: '丁寧形・現在',
    usageHint: 'Standard polite non-past predicate (高いです / 静かです).',
  },
  negativePlain: {
    label: 'Negative Plain',
    jpLabel: 'ない形',
    usageHint: 'Casual negative (高くない / 静かではない).',
  },
  negativePolite: {
    label: 'Negative Polite',
    jpLabel: '丁寧・否定',
    usageHint: 'Polite negative (高くありません / 静かではありません).',
  },
  pastPlain: {
    label: 'Past Plain',
    jpLabel: 'た形・過去',
    usageHint: 'Casual past (高かった / 静かだった).',
  },
  pastPolite: {
    label: 'Past Polite',
    jpLabel: '丁寧・過去',
    usageHint: 'Polite past (高かったです / 静かでした).',
  },
  pastNegativePlain: {
    label: 'Past Negative Plain',
    jpLabel: '過去否定',
    usageHint: 'Casual past negative (高くなかった / 静かではなかった).',
  },
  teForm: {
    label: 'Te-Form (Connective)',
    jpLabel: 'て形',
    usageHint: 'Connects adjectives or gives soft reasons (高くて / 静かで).',
  },
  adverbial: {
    label: 'Adverbial Form',
    jpLabel: '副詞化',
    usageHint: 'Modifies verbs or expresses change with なる (高く / 静かに).',
  },
  conditionalBa: {
    label: 'Conditional (〜ば)',
    jpLabel: 'ば条件形',
    usageHint: 'Hypothetical condition ("if it is...", 高ければ / 静かなら).',
  },
};

export const VERB_FORM_LABELS: Record<
  VerbFormKey,
  { label: string; jpLabel: string; minBand: 'A1' | 'A2' | 'B1'; usageHint: string }
> = {
  dictionary: {
    label: 'Dictionary (Plain Present)',
    jpLabel: '辞書形',
    minBand: 'A2',
    usageHint: 'Base plain form used in casual speech and before grammar like ことができる / つもり.',
  },
  polite: {
    label: 'Polite (ます-Form)',
    jpLabel: 'ます形',
    minBand: 'A1',
    usageHint: 'Standard polite non-past predicate in everyday conversation.',
  },
  politeNegative: {
    label: 'Polite Negative',
    jpLabel: 'ません形',
    minBand: 'A1',
    usageHint: 'Polite non-past negative ("do not / will not").',
  },
  politePast: {
    label: 'Polite Past',
    jpLabel: 'ました形',
    minBand: 'A1',
    usageHint: 'Polite completed past action.',
  },
  negative: {
    label: 'Plain Negative (ない-Form)',
    jpLabel: 'ない形',
    minBand: 'A2',
    usageHint: 'Casual negative and stem for 〜ないでください / 〜なければならない.',
  },
  past: {
    label: 'Plain Past (た-Form)',
    jpLabel: 'た形',
    minBand: 'A2',
    usageHint: 'Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.',
  },
  teForm: {
    label: 'Connective (て-Form)',
    jpLabel: 'て形',
    minBand: 'A1',
    usageHint: 'Links sequential actions and builds 〜てください / 〜ている / 〜てみる.',
  },
  potential: {
    label: 'Potential (Can do)',
    jpLabel: '可能形',
    minBand: 'A2',
    usageHint: 'Expresses ability or possibility ("can / be able to").',
  },
  passive: {
    label: 'Passive (受け身)',
    jpLabel: '受身形',
    minBand: 'B1',
    usageHint: 'Focuses on the affected participant ("be done to") or neutral objective events.',
  },
  causative: {
    label: 'Causative (使役)',
    jpLabel: '使役形',
    minBand: 'B1',
    usageHint: 'Expresses making or letting someone perform an action.',
  },
  causativePassive: {
    label: 'Causative-Passive',
    jpLabel: '使役受身形',
    minBand: 'B1',
    usageHint: 'Expresses being made or compelled to do something.',
  },
  volitional: {
    label: 'Volitional ("Let’s / intend to")',
    jpLabel: '意向形',
    minBand: 'A2',
    usageHint: 'Casual "let’s" and stem for 〜と思う (intention).',
  },
  conditionalBa: {
    label: 'Conditional (ば-Form)',
    jpLabel: '仮定形（ば）',
    minBand: 'B1',
    usageHint: 'General or hypothetical condition ("if / provided that").',
  },
  imperative: {
    label: 'Imperative (Command)',
    jpLabel: '命令形',
    minBand: 'B1',
    usageHint: 'Direct command, signage, quotes, or urgent instructions.',
  },
};

const GODAN_ROWS: Record<
  string,
  { a: string; i: string; u: string; e: string; o: string; te: string; ta: string }
> = {
  う: { a: 'わ', i: 'い', u: 'う', e: 'え', o: 'お', te: 'って', ta: 'った' },
  く: { a: 'か', i: 'き', u: 'く', e: 'け', o: 'こ', te: 'いて', ta: 'いた' },
  ぐ: { a: 'が', i: 'ぎ', u: 'ぐ', e: 'げ', o: 'ご', te: 'いで', ta: 'いだ' },
  す: { a: 'さ', i: 'し', u: 'す', e: 'せ', o: 'そ', te: 'して', ta: 'した' },
  つ: { a: 'た', i: 'ち', u: 'つ', e: 'て', o: 'と', te: 'って', ta: 'った' },
  ぬ: { a: 'な', i: 'に', u: 'ぬ', e: 'ね', o: 'の', te: 'んで', ta: 'んだ' },
  ぶ: { a: 'ば', i: 'び', u: 'ぶ', e: 'べ', o: 'ぼ', te: 'んで', ta: 'んだ' },
  む: { a: 'ま', i: 'み', u: 'む', e: 'め', o: 'も', te: 'んで', ta: 'んだ' },
  る: { a: 'ら', i: 'り', u: 'る', e: 'れ', o: 'ろ', te: 'って', ta: 'った' },
};

/**
 * Deterministically conjugates any Japanese verb (Godan, Ichidan, or Irregular する/来る/行く/ある)
 * into 14 canonical A1–B2 inflectional forms.
 */
export function conjugateVerb(
  dictionary: string,
  group: VerbGroup
): ConjugatedVerbForms {
  // Handle irregular する and compound 〜する verbs (e.g., 勉強する, 説明する)
  if (group === 'irregular' && dictionary.endsWith('する')) {
    const prefix = dictionary.slice(0, -2);
    return {
      dictionary,
      polite: `${prefix}します`,
      politeNegative: `${prefix}しません`,
      politePast: `${prefix}しました`,
      negative: `${prefix}しない`,
      past: `${prefix}した`,
      teForm: `${prefix}して`,
      potential: `${prefix}できる`,
      passive: `${prefix}される`,
      causative: `${prefix}させる`,
      causativePassive: `${prefix}させられる`,
      volitional: `${prefix}しよう`,
      conditionalBa: `${prefix}すれば`,
      imperative: `${prefix}しろ`,
    };
  }

  // Handle irregular 来る / くる
  if (group === 'irregular' && (dictionary.endsWith('来る') || dictionary.endsWith('くる'))) {
    const isKanji = dictionary.endsWith('来る');
    const prefix = dictionary.slice(0, -2);
    const k = isKanji ? '来' : 'き';
    const ko = isKanji ? '来' : 'こ';
    const ku = isKanji ? '来' : 'く';
    return {
      dictionary,
      polite: `${prefix}${k}ます`,
      politeNegative: `${prefix}${k}ません`,
      politePast: `${prefix}${k}ました`,
      negative: `${prefix}${ko}ない`,
      past: `${prefix}${k}た`,
      teForm: `${prefix}${k}て`,
      potential: `${prefix}${ko}られる`,
      passive: `${prefix}${ko}られる`,
      causative: `${prefix}${ko}させる`,
      causativePassive: `${prefix}${ko}させられる`,
      volitional: `${prefix}${ko}よう`,
      conditionalBa: `${prefix}${ku}れば`,
      imperative: `${prefix}${ko}い`,
    };
  }

  // Ichidan (ru-verbs)
  if (group === 'ichidan') {
    const stem = dictionary.slice(0, -1);
    return {
      dictionary,
      polite: `${stem}ます`,
      politeNegative: `${stem}ません`,
      politePast: `${stem}ました`,
      negative: `${stem}ない`,
      past: `${stem}た`,
      teForm: `${stem}て`,
      potential: `${stem}られる`,
      passive: `${stem}られる`,
      causative: `${stem}させる`,
      causativePassive: `${stem}させられる`,
      volitional: `${stem}よう`,
      conditionalBa: `${stem}れば`,
      imperative: `${stem}ろ`,
    };
  }

  // Godan (u-verbs)
  const stem = dictionary.slice(0, -1);
  const ending = dictionary.slice(-1);
  const row = GODAN_ROWS[ending] || GODAN_ROWS['る'];

  // Special Godan exceptions: 行く / いく (行って・行った) and ある (ない)
  const isIku = dictionary === '行く' || dictionary === 'いく';
  const isAru = dictionary === 'ある';

  const teForm = isIku ? `${stem}って` : `${stem}${row.te}`;
  const past = isIku ? `${stem}った` : `${stem}${row.ta}`;
  const negative = isAru ? 'ない' : `${stem}${row.a}ない`;
  const causativePassive =
    ending === 'す' ? `${stem}${row.a}せられる` : `${stem}${row.a}せられる`;

  return {
    dictionary,
    polite: `${stem}${row.i}ます`,
    politeNegative: `${stem}${row.i}ません`,
    politePast: `${stem}${row.i}ました`,
    negative,
    past,
    teForm,
    potential: `${stem}${row.e}る`,
    passive: `${stem}${row.a}れる`,
    causative: `${stem}${row.a}せる`,
    causativePassive,
    volitional: `${stem}${row.o}う`,
    conditionalBa: `${stem}${row.e}ば`,
    imperative: `${stem}${row.e}`,
  };
}

/**
 * Deterministically conjugates い-adjectives (including いい/よい) and な-adjectives.
 */
export function conjugateAdjective(
  dictionary: string,
  group: AdjectiveGroup
): ConjugatedAdjectiveForms {
  if (group === 'na_adj') {
    const stem = dictionary.endsWith('な') ? dictionary.slice(0, -1) : dictionary;
    return {
      presentPlain: `${stem}だ`,
      presentPolite: `${stem}です`,
      negativePlain: `${stem}ではない`,
      negativePolite: `${stem}ではありません`,
      pastPlain: `${stem}だった`,
      pastPolite: `${stem}でした`,
      pastNegativePlain: `${stem}ではなかった`,
      teForm: `${stem}で`,
      adverbial: `${stem}に`,
      conditionalBa: `${stem}なら`,
    };
  }

  // Special exception: いい -> よ- stem
  const isIi = dictionary === 'いい' || dictionary === '良い';
  const stem = isIi ? 'よ' : dictionary.slice(0, -1);

  return {
    presentPlain: dictionary,
    presentPolite: `${dictionary}です`,
    negativePlain: `${stem}くない`,
    negativePolite: `${stem}くないです`,
    pastPlain: `${stem}かった`,
    pastPolite: `${stem}かったです`,
    pastNegativePlain: `${stem}くなかった`,
    teForm: `${stem}くて`,
    adverbial: `${stem}く`,
    conditionalBa: `${stem}ければ`,
  };
}

export const CONJUGATION_VERB_BANK: VerbEntry[] = [
  { id: 'v-taberu', dictionary: '食べる', reading: 'たべる', meaning: 'to eat', group: 'ichidan', level: 'A1.1', koreanEquivalent: '먹다', transitivity: 'transitive' },
  { id: 'v-nomu', dictionary: '飲む', reading: 'のむ', meaning: 'to drink', group: 'godan', level: 'A1.1', koreanEquivalent: '마시다', transitivity: 'transitive' },
  { id: 'v-iku', dictionary: '行く', reading: 'いく', meaning: 'to go (exception て/た)', group: 'godan', level: 'A1.1', koreanEquivalent: '가다', transitivity: 'intransitive' },
  { id: 'v-kuru', dictionary: '来る', reading: 'くる', meaning: 'to come (irregular)', group: 'irregular', level: 'A1.1', koreanEquivalent: '오다', transitivity: 'intransitive' },
  { id: 'v-suru', dictionary: '勉強する', reading: 'べんきょうする', meaning: 'to study (irregular する)', group: 'irregular', level: 'A1.1', koreanEquivalent: '공부하다', transitivity: 'transitive' },
  { id: 'v-yomu', dictionary: '読む', reading: 'よむ', meaning: 'to read', group: 'godan', level: 'A1.1', koreanEquivalent: '읽다', transitivity: 'transitive' },
  { id: 'v-kaku', dictionary: '書く', reading: 'かく', meaning: 'to write', group: 'godan', level: 'A1.1', koreanEquivalent: '쓰다', transitivity: 'transitive' },
  { id: 'v-hanasu', dictionary: '話す', reading: 'はなす', meaning: 'to speak / talk', group: 'godan', level: 'A1.1', koreanEquivalent: '말하다', transitivity: 'transitive' },
  { id: 'v-matsu', dictionary: '待つ', reading: 'まつ', meaning: 'to wait', group: 'godan', level: 'A1.2', koreanEquivalent: '기다리다', transitivity: 'transitive' },
  { id: 'v-kau', dictionary: '買う', reading: 'かう', meaning: 'to buy', group: 'godan', level: 'A1.1', koreanEquivalent: '사다', transitivity: 'transitive' },
  { id: 'v-miru', dictionary: '見る', reading: 'みる', meaning: 'to see / watch', group: 'ichidan', level: 'A1.1', koreanEquivalent: '보다', transitivity: 'transitive' },
  { id: 'v-oyogu', dictionary: '泳ぐ', reading: 'およぐ', meaning: 'to swim', group: 'godan', level: 'A2.1', koreanEquivalent: '수영하다', transitivity: 'intransitive' },
  { id: 'v-asobu', dictionary: '遊ぶ', reading: 'あそぶ', meaning: 'to play / hang out', group: 'godan', level: 'A2.1', koreanEquivalent: '놀다', transitivity: 'intransitive' },
  { id: 'v-kaeru', dictionary: '帰る', reading: 'かえる', meaning: 'to return home (Godan る!)', group: 'godan', level: 'A2.1', koreanEquivalent: '돌아가다', transitivity: 'intransitive' },
  { id: 'v-tsukuru', dictionary: '作る', reading: 'つくる', meaning: 'to make / prepare', group: 'godan', level: 'A2.1', koreanEquivalent: '만들다', transitivity: 'transitive' },
  { id: 'v-oboeru', dictionary: '覚える', reading: 'おぼえる', meaning: 'to memorize / remember', group: 'ichidan', level: 'A2.1', koreanEquivalent: '외우다 / 기억하다', transitivity: 'transitive' },
  { id: 'v-wasureru', dictionary: '忘れる', reading: 'わすれる', meaning: 'to forget', group: 'ichidan', level: 'A2.2', koreanEquivalent: '잊다', transitivity: 'transitive' },
  { id: 'v-kangaeru', dictionary: '考える', reading: 'かんがえる', meaning: 'to think / consider', group: 'ichidan', level: 'A2.2', koreanEquivalent: '생각하다', transitivity: 'transitive' },
  { id: 'v-tetsudau', dictionary: '手伝う', reading: 'てつだう', meaning: 'to help / assist', group: 'godan', level: 'A2.2', koreanEquivalent: '돕다', transitivity: 'transitive' },
  { id: 'v-erabu', dictionary: '選ぶ', reading: 'えらぶ', meaning: 'to choose / select', group: 'godan', level: 'B1.1', koreanEquivalent: '고르다 / 선택하다', transitivity: 'transitive' },
  { id: 'v-tsutaeru', dictionary: '伝える', reading: 'つたえる', meaning: 'to convey / report', group: 'ichidan', level: 'B1.1', koreanEquivalent: '전하다', transitivity: 'transitive' },
  { id: 'v-shinjiru', dictionary: '信じる', reading: 'しんじる', meaning: 'to believe / trust', group: 'ichidan', level: 'B1.2', koreanEquivalent: '믿다', transitivity: 'transitive' },
  { id: 'v-setsumei', dictionary: '説明する', reading: 'せつめいする', meaning: 'to explain', group: 'irregular', level: 'B1.2', koreanEquivalent: '설명하다', transitivity: 'transitive' },
  { id: 'v-homeru', dictionary: '褒める', reading: 'ほめる', meaning: 'to praise', group: 'ichidan', level: 'B1.1', koreanEquivalent: '칭찬하다', transitivity: 'transitive' },
  { id: 'v-okoru', dictionary: '怒る', reading: 'おこる', meaning: 'to get angry / scold', group: 'godan', level: 'B1.1', koreanEquivalent: '화내다', transitivity: 'intransitive' },
  { id: 'v-tsuzukeru', dictionary: '続ける', reading: 'つづける', meaning: 'to continue (transitive)', group: 'ichidan', level: 'B1.2', koreanEquivalent: '계속하다', transitivity: 'transitive' },
  { id: 'v-tsuzuku', dictionary: '続く', reading: 'つづく', meaning: 'to continue (intransitive)', group: 'godan', level: 'B1.2', koreanEquivalent: '계속되다', transitivity: 'intransitive' },
  { id: 'v-kimeru', dictionary: '決める', reading: 'きめる', meaning: 'to decide (transitive)', group: 'ichidan', level: 'B1.2', koreanEquivalent: '결정하다', transitivity: 'transitive' },
  { id: 'v-kimaru', dictionary: '決まる', reading: 'きまる', meaning: 'to be decided (intransitive)', group: 'godan', level: 'B1.2', koreanEquivalent: '결정되다', transitivity: 'intransitive' },
  { id: 'v-kentou', dictionary: '検討する', reading: 'けんとうする', meaning: 'to examine / review formally', group: 'irregular', level: 'B2.2', koreanEquivalent: '검토하다', transitivity: 'transitive' },
];

export const CONJUGATION_ADJECTIVE_BANK: AdjectiveEntry[] = [
  { id: 'adj-takai', dictionary: '高い', reading: 'たかい', meaning: 'high / expensive', group: 'i_adj', level: 'A1.1', koreanEquivalent: '높다 / 비싸다' },
  { id: 'adj-ii', dictionary: 'いい', reading: 'いい', meaning: 'good (irregular よ- stem)', group: 'i_adj', level: 'A1.1', koreanEquivalent: '좋다' },
  { id: 'adj-isogashii', dictionary: '忙しい', reading: 'いそがしい', meaning: 'busy', group: 'i_adj', level: 'A1.2', koreanEquivalent: '바쁘다' },
  { id: 'adj-shizuka', dictionary: '静か', reading: 'しずか', meaning: 'quiet', group: 'na_adj', level: 'A1.1', koreanEquivalent: '조용하다' },
  { id: 'adj-benri', dictionary: '便利', reading: 'べんり', meaning: 'convenient', group: 'na_adj', level: 'A1.2', koreanEquivalent: '편리하다' },
  { id: 'adj-muzukashii', dictionary: '難しい', reading: 'むずかしい', meaning: 'difficult', group: 'i_adj', level: 'A2.1', koreanEquivalent: '어렵다' },
  { id: 'adj-hitsuyou', dictionary: '必要', reading: 'ひつよう', meaning: 'necessary', group: 'na_adj', level: 'A2.2', koreanEquivalent: '필요하다' },
  { id: 'adj-fukuzatsu', dictionary: '複雑', reading: 'ふくざつ', meaning: 'complex / complicated', group: 'na_adj', level: 'B1.2', koreanEquivalent: '복잡하다' },
];

export interface ConjugationDrillQuestion {
  id: string;
  verb: VerbEntry;
  targetForm: VerbFormKey;
  targetLabel: string;
  targetJpLabel: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

/**
 * Generates a deterministic 4-choice Conjugation Dojo challenge for the selected target forms.
 */
export function generateConjugationDrill(
  verb: VerbEntry,
  targetForm: VerbFormKey,
  seed: number = 1
): ConjugationDrillQuestion {
  const forms = conjugateVerb(verb.dictionary, verb.group);
  const correctAnswer = forms[targetForm];
  const meta = VERB_FORM_LABELS[targetForm];

  // Collect plausible distractors from other inflections + common learner errors
  const distractorPool: string[] = [];
  const otherKeys: VerbFormKey[] = [
    'polite',
    'negative',
    'past',
    'teForm',
    'potential',
    'passive',
    'causative',
    'volitional',
    'conditionalBa',
    'imperative',
  ];

  for (const k of otherKeys) {
    if (k !== targetForm && forms[k] !== correctAnswer && !distractorPool.includes(forms[k])) {
      distractorPool.push(forms[k]);
    }
  }

  // Add a realistic false-group conjugation distractor (e.g., treating Godan る as Ichidan)
  if (verb.group === 'godan' && verb.dictionary.endsWith('る')) {
    const fakeIchidan = conjugateVerb(verb.dictionary, 'ichidan')[targetForm];
    if (fakeIchidan !== correctAnswer && !distractorPool.includes(fakeIchidan)) {
      distractorPool.unshift(fakeIchidan);
    }
  } else if (verb.group === 'ichidan') {
    const fakeGodan = conjugateVerb(verb.dictionary, 'godan')[targetForm];
    if (fakeGodan !== correctAnswer && !distractorPool.includes(fakeGodan)) {
      distractorPool.unshift(fakeGodan);
    }
  }

  const picked = distractorPool.slice(0, 3);
  const rawOptions = [correctAnswer, ...picked];
  const options = rawOptions
    .map((opt, idx) => ({ opt, w: (seed * 13 + idx * 7 + verb.dictionary.charCodeAt(0)) % 23 }))
    .sort((a, b) => a.w - b.w)
    .map((x) => x.opt);

  const groupLabel =
    verb.group === 'godan'
      ? 'Godan (u-verb)'
      : verb.group === 'ichidan'
      ? 'Ichidan (ru-verb)'
      : 'Irregular verb';

  return {
    id: `${verb.id}-${targetForm}-${seed}`,
    verb,
    targetForm,
    targetLabel: meta.label,
    targetJpLabel: meta.jpLabel,
    correctAnswer,
    options,
    explanation: `${verb.dictionary} (${verb.reading}, "${verb.meaning}") is a ${groupLabel}. Its ${meta.label} (${meta.jpLabel}) is 「${correctAnswer}」. ${meta.usageHint}`,
  };
}

export const VERB_FORM_LABELS_KO: Record<VerbFormKey, { label: string; usageHint: string }> = {
  dictionary: {
    label: '사전형 (보통 현재)',
    usageHint: '반말 현재 및 ことができる / つもり 앞에 쓰이는 기본형입니다.',
  },
  polite: {
    label: '정중형 (ます형)',
    usageHint: '일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.',
  },
  politeNegative: {
    label: '정중 부정형 (ません형)',
    usageHint: '정중한 비과거 부정("~하지 않습니다") 표현입니다.',
  },
  politePast: {
    label: '정중 과거형 (ました형)',
    usageHint: '정중한 과거 완료 동작("~했습니다") 표현입니다.',
  },
  negative: {
    label: '보통 부정형 (ない형)',
    usageHint: '반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.',
  },
  past: {
    label: '보통 과거형 (た형)',
    usageHint: '반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.',
  },
  teForm: {
    label: '연결형 (て형)',
    usageHint: '동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.',
  },
  potential: {
    label: '가능형 (~할 수 있다)',
    usageHint: '능력이나 상황적 가능성("~할 수 있다")을 나타냅니다.',
  },
  passive: {
    label: '수동형 (受け身)',
    usageHint: '영향을 받는 대상("~당하다/되다")이나 객관적 사건을 나타냅니다.',
  },
  causative: {
    label: '사역형 (使役)',
    usageHint: '누군가에게 행동을 시키거나 허락함("~시키다/~하게 하다")을 나타냅니다.',
  },
  causativePassive: {
    label: '사역수동형',
    usageHint: '타의에 의해 어쩔 수 없이 하게 됨("~하게 되다/강요당하다")을 나타냅니다.',
  },
  volitional: {
    label: '의지형 (~하자 / ~하려 하다)',
    usageHint: '친근한 권유("~하자") 및 〜と思う(의도)의 앞부분으로 쓰입니다.',
  },
  conditionalBa: {
    label: '조건형 (ば형)',
    usageHint: '일반적이거나 가정적인 조건("~하면")을 나타냅니다.',
  },
  imperative: {
    label: '명령형',
    usageHint: '직접 명령, 표지판, 인용, 긴급 지시 등에 쓰입니다.',
  },
};

export const ADJECTIVE_FORM_LABELS_KO: Record<AdjectiveFormKey, { label: string; usageHint: string }> = {
  presentPlain: {
    label: '보통 현재형',
    usageHint: '보통체 비과거 술어 (高い / 静かだ).',
  },
  presentPolite: {
    label: '정중 현재형',
    usageHint: '표준 정중체 비과거 술어 (高いです / 静かです).',
  },
  negativePlain: {
    label: '보통 부정형 (ない형)',
    usageHint: '보통체 부정 (高くない / 静かではない).',
  },
  negativePolite: {
    label: '정중 부정형',
    usageHint: '정중체 부정 (高くありません / 静かではありません).',
  },
  pastPlain: {
    label: '보통 과거형 (た형)',
    usageHint: '보통체 과거 (高かった / 静かだった).',
  },
  pastPolite: {
    label: '정중 과거형',
    usageHint: '정중체 과거 (高かったです / 静かでした).',
  },
  pastNegativePlain: {
    label: '보통 과거 부정형',
    usageHint: '보통체 과거 부정 (高くなかった / 静かではなかった).',
  },
  teForm: {
    label: '연결형 (て형)',
    usageHint: '형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).',
  },
  adverbial: {
    label: '부사형',
    usageHint: '동사를 수식하거나 なる와 결합해 변화를 나타냅니다 (高く / 静かに).',
  },
  conditionalBa: {
    label: '조건형 (〜ば)',
    usageHint: '가정 조건("~하다면", 高ければ / 静かなら)을 나타냅니다.',
  },
};

export const VERB_FORM_LABELS_DE: Record<VerbFormKey, { label: string; usageHint: string }> = {
  dictionary: {
    label: 'Wörterbuchform (Einfache Gegenwart)',
    usageHint: 'Grundform für die informelle Sprache sowie vor Konstruktionen wie ことができる oder つもり.',
  },
  polite: {
    label: 'Höfliche Form (ます-Form)',
    usageHint: 'Standardmäßige höfliche Nicht-Vergangenheit im alltäglichen Gespräch.',
  },
  politeNegative: {
    label: 'Höfliche Verneinung (ません-Form)',
    usageHint: 'Höfliche Verneinung in Gegenwart und Zukunft („tut nicht / wird nicht tun“).',
  },
  politePast: {
    label: 'Höfliche Vergangenheit (ました-Form)',
    usageHint: 'Höfliche abgeschlossene Handlung in der Vergangenheit.',
  },
  negative: {
    label: 'Einfache Verneinung (ない-Form)',
    usageHint: 'Informelle Verneinung sowie Stamm für 〜ないでください und 〜なければならない.',
  },
  past: {
    label: 'Einfache Vergangenheit (た-Form)',
    usageHint: 'Informelle Vergangenheit sowie Grundlage für 〜たことがある, 〜たり〜たり und 〜たら.',
  },
  teForm: {
    label: 'Verbindungsform (て-Form)',
    usageHint: 'Verknüpft Handlungen der Reihe nach und bildet 〜てください, 〜ている sowie 〜てみる.',
  },
  potential: {
    label: 'Potentialform (können)',
    usageHint: 'Drückt Fähigkeit oder situative Möglichkeit aus („etwas tun können“).',
  },
  passive: {
    label: 'Passivform (受身)',
    usageHint: 'Markiert Betroffenheit („getan werden / von etwas betroffen sein“) oder sachliche Vorgänge.',
  },
  causative: {
    label: 'Kausativform (使役)',
    usageHint: 'Drückt Veranlassung oder Erlaubnis aus („jemanden etwas tun lassen“).',
  },
  causativePassive: {
    label: 'Kausativ-Passiv',
    usageHint: 'Drückt aus, dass man zu etwas veranlasst oder gedrängt wird („etwas tun müssen“).',
  },
  volitional: {
    label: 'Volitionalform (Absicht / Vorschlag)',
    usageHint: 'Für lockere Vorschläge („Lass uns …“) und vor 〜と思う (Absicht).',
  },
  conditionalBa: {
    label: 'Konditionalform (ば-Form)',
    usageHint: 'Allgemeine oder hypothetische Bedingung („wenn / falls“).',
  },
  imperative: {
    label: 'Imperativform (Befehl)',
    usageHint: 'Direkter Befehl, Schilder, Zitate oder dringende Anweisungen.',
  },
};

export const ADJECTIVE_FORM_LABELS_DE: Record<AdjectiveFormKey, { label: string; usageHint: string }> = {
  presentPlain: {
    label: 'Einfache Gegenwart',
    usageHint: 'Informelle Nicht-Vergangenheit (高い / 静かだ).',
  },
  presentPolite: {
    label: 'Höfliche Gegenwart',
    usageHint: 'Höfliche Nicht-Vergangenheit (高いです / 静かです).',
  },
  negativePlain: {
    label: 'Einfache Verneinung (ない-Form)',
    usageHint: 'Informelle Verneinung (高くない / 静かではない).',
  },
  negativePolite: {
    label: 'Höfliche Verneinung',
    usageHint: 'Höfliche Verneinung (高くありません / 静かではありません).',
  },
  pastPlain: {
    label: 'Einfache Vergangenheit (た-Form)',
    usageHint: 'Informelle Vergangenheit (高かった / 静かだった).',
  },
  pastPolite: {
    label: 'Höfliche Vergangenheit',
    usageHint: 'Höfliche Vergangenheit (高かったです / 静かでした).',
  },
  pastNegativePlain: {
    label: 'Einfache verneinte Vergangenheit',
    usageHint: 'Informelle verneinte Vergangenheit (高くなかった / 静かではなかった).',
  },
  teForm: {
    label: 'Verbindungsform (て-Form)',
    usageHint: 'Verbindet Adjektive oder nennt milde Gründe (高くて / 静かで).',
  },
  adverbial: {
    label: 'Adverbialform',
    usageHint: 'Bestimmt Verben näher oder beschreibt Veränderungen mit なる (高く / 静かに).',
  },
  conditionalBa: {
    label: 'Konditionalform (〜ば)',
    usageHint: 'Hypothetische Bedingung („wenn es … ist“, 高ければ / 静かなら).',
  },
};

export const CONJUGATION_VERB_MEANINGS_DE: Record<string, string> = {
  'v-taberu': 'essen',
  'v-nomu': 'trinken',
  'v-iku': 'gehen / fahren (Ausnahme て/た)',
  'v-kuru': 'kommen (unregelmäßig)',
  'v-suru': 'lernen / studieren (unregelmäßiges する)',
  'v-yomu': 'lesen',
  'v-kaku': 'schreiben',
  'v-hanasu': 'sprechen / reden',
  'v-matsu': 'warten',
  'v-kau': 'kaufen',
  'v-miru': 'sehen / anschauen',
  'v-oyogu': 'schwimmen',
  'v-asobu': 'spielen / Zeit verbringen',
  'v-kaeru': 'heimkehren (Godan auf る!)',
  'v-tsukuru': 'machen / zubereiten',
  'v-oboeru': 'sich merken / auswendig lernen',
  'v-wasureru': 'vergessen',
  'v-kangaeru': 'nachdenken / überlegen',
  'v-tetsudau': 'helfen / unterstützen',
  'v-erabu': 'wählen / aussuchen',
  'v-tsutaeru': 'übermitteln / weitergeben',
  'v-shinjiru': 'glauben / vertrauen',
  'v-setsumei': 'erklären',
  'v-homeru': 'loben',
  'v-okoru': 'wütend werden / schimpfen',
  'v-tsuzukeru': 'fortsetzen (transitiv)',
  'v-tsuzuku': 'andauern / weitergehen (intransitiv)',
  'v-kimeru': 'entscheiden (transitiv)',
  'v-kimaru': 'entschieden werden / feststehen (intransitiv)',
  'v-kentou': 'prüfen / eingehend erwägen',
};

export const CONJUGATION_ADJECTIVE_MEANINGS_DE: Record<string, string> = {
  'adj-takai': 'hoch / teuer',
  'adj-ii': 'gut (unregelmäßiger Stamm よ-)',
  'adj-isogashii': 'beschäftigt',
  'adj-shizuka': 'ruhig / leise',
  'adj-benri': 'praktisch / bequem',
  'adj-muzukashii': 'schwierig',
  'adj-hitsuyou': 'notwendig / erforderlich',
  'adj-fukuzatsu': 'komplex / kompliziert',
};

export function localizeVerbMeaning(verb: VerbEntry, lang: 'en' | 'ko' | 'de'): string {
  if (lang === 'ko') return verb.koreanEquivalent;
  if (lang === 'de') return CONJUGATION_VERB_MEANINGS_DE[verb.id] ?? verb.meaning;
  return verb.meaning;
}

export function localizeAdjectiveMeaning(adj: AdjectiveEntry, lang: 'en' | 'ko' | 'de'): string {
  if (lang === 'ko') return adj.koreanEquivalent;
  if (lang === 'de') return CONJUGATION_ADJECTIVE_MEANINGS_DE[adj.id] ?? adj.meaning;
  return adj.meaning;
}

export function localizeVerbFormMeta(key: VerbFormKey, lang: 'en' | 'ko' | 'de') {
  const base = VERB_FORM_LABELS[key];
  if (lang === 'en') return base;
  if (lang === 'de') {
    const de = VERB_FORM_LABELS_DE[key];
    return {
      ...base,
      label: de?.label ?? base.label,
      usageHint: de?.usageHint ?? base.usageHint,
    };
  }
  const ko = VERB_FORM_LABELS_KO[key];
  return {
    ...base,
    label: ko?.label ?? base.label,
    usageHint: ko?.usageHint ?? base.usageHint,
  };
}

export function localizeAdjectiveFormMeta(key: AdjectiveFormKey, lang: 'en' | 'ko' | 'de') {
  const base = ADJECTIVE_FORM_LABELS[key];
  if (lang === 'en') return base;
  if (lang === 'de') {
    const de = ADJECTIVE_FORM_LABELS_DE[key];
    return {
      ...base,
      label: de?.label ?? base.label,
      usageHint: de?.usageHint ?? base.usageHint,
    };
  }
  const ko = ADJECTIVE_FORM_LABELS_KO[key];
  return {
    ...base,
    label: ko?.label ?? base.label,
    usageHint: ko?.usageHint ?? base.usageHint,
  };
}

export function localizeConjugationDrill(drill: ConjugationDrillQuestion, lang: 'en' | 'ko' | 'de') {
  if (lang === 'en') {
    return {
      targetLabel: drill.targetLabel,
      explanation: drill.explanation,
      groupLabel:
        drill.verb.group === 'godan'
          ? 'GODAN VERB'
          : drill.verb.group === 'ichidan'
          ? 'ICHIDAN VERB'
          : 'IRREGULAR VERB',
    };
  }
  if (lang === 'de') {
    const deForm = VERB_FORM_LABELS_DE[drill.targetForm];
    const groupDe =
      drill.verb.group === 'godan'
        ? 'Godan-Verb (う-Verb)'
        : drill.verb.group === 'ichidan'
        ? 'Ichidan-Verb (る-Verb)'
        : 'Unregelmäßiges Verb';
    const meaningDe = localizeVerbMeaning(drill.verb, 'de');
    return {
      targetLabel: deForm?.label ?? drill.targetLabel,
      groupLabel: groupDe,
      explanation: `「${drill.verb.dictionary}」(${drill.verb.reading}, „${meaningDe}“) ist ein ${groupDe}. Die ${deForm?.label ?? drill.targetLabel} (${drill.targetJpLabel}) lautet 「${drill.correctAnswer}」. ${deForm?.usageHint ?? ''}`,
    };
  }
  const koForm = VERB_FORM_LABELS_KO[drill.targetForm];
  const groupKo =
    drill.verb.group === 'godan'
      ? '5단 동사 (う동사)'
      : drill.verb.group === 'ichidan'
      ? '1단 동사 (る동사)'
      : '불규칙 동사';
  return {
    targetLabel: koForm?.label ?? drill.targetLabel,
    groupLabel: groupKo,
    explanation: `「${drill.verb.dictionary}」(${drill.verb.reading}, "${drill.verb.koreanEquivalent}")는 ${groupKo}입니다. ${koForm?.label ?? drill.targetLabel}(${drill.targetJpLabel})은 「${drill.correctAnswer}」입니다. ${koForm?.usageHint ?? ''}`,
  };
}

