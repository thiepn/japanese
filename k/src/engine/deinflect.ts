import { normalizeUnicode } from './normalize';
import type { DocumentTokenOverride, SubtitleCue } from '../types/learner';

export interface DeinflectionCandidate {
  lemma: string;
  reasons: string[];
}

interface InflectionRule {
  suffix: string;
  replacements: string[];
  reason: string;
}

const INFLECTION_RULES: InflectionRule[] = [
  // Causative-passive
  { suffix: 'させられる', replacements: ['る'], reason: 'causative-passive' },
  { suffix: 'させられた', replacements: ['る'], reason: 'causative-passive-past' },
  { suffix: 'させられない', replacements: ['る'], reason: 'causative-passive-neg' },
  // Polite negative past / present
  { suffix: 'ませんでした', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'polite-past-negative' },
  { suffix: 'ません', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'polite-negative' },
  { suffix: 'ました', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'polite-past' },
  { suffix: 'ます', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'polite' },
  // Progressive / resultant state + colloquial contractions (てる / てた / でる / でた)
  { suffix: 'ています', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'progressive-polite' },
  { suffix: 'でいます', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'progressive-polite' },
  { suffix: 'ている', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'progressive' },
  { suffix: 'でいる', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'progressive' },
  { suffix: 'ていた', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'progressive-past' },
  { suffix: 'でいた', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'progressive-past' },
  { suffix: 'てる', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-progressive' },
  { suffix: 'でる', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-progressive' },
  { suffix: 'てた', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-progressive-past' },
  { suffix: 'でた', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-progressive-past' },
  // Colloquial contractions: ちゃう / ちゃった / じゃう / じゃった / とく / どく / なきゃ
  { suffix: 'ちゃった', replacements: ['る', 'う', 'く', 'す', 'つ'], reason: 'colloquial-shimau-past' },
  { suffix: 'ちゃう', replacements: ['る', 'う', 'く', 'す', 'つ'], reason: 'colloquial-shimau' },
  { suffix: 'じゃった', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-shimau-past' },
  { suffix: 'じゃう', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-shimau' },
  { suffix: 'とく', replacements: ['る', 'う', 'く', 'す', 'つ'], reason: 'colloquial-teoku' },
  { suffix: 'どく', replacements: ['ぐ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-teoku' },
  { suffix: 'なきゃ', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'colloquial-must' },
  // Conditional (たら / だら / ければ / れば)
  { suffix: 'ければ', replacements: ['い'], reason: 'adj-conditional' },
  { suffix: 'かったら', replacements: ['い'], reason: 'adj-conditional-tara' },
  { suffix: 'たら', replacements: ['る'], reason: 'conditional-tara' },
  { suffix: 'ったら', replacements: ['う', 'つ', 'る'], reason: 'conditional-tara' },
  { suffix: 'いたら', replacements: ['く'], reason: 'conditional-tara' },
  { suffix: 'いだら', replacements: ['ぐ'], reason: 'conditional-tara' },
  { suffix: 'したら', replacements: ['す', 'する'], reason: 'conditional-tara' },
  { suffix: 'んだら', replacements: ['ぬ', 'ぶ', 'む'], reason: 'conditional-tara' },
  { suffix: 'れば', replacements: ['る'], reason: 'conditional-ba' },
  // Plain past & te-form (godan sound changes + ichidan)
  { suffix: 'なかった', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む', 'い'], reason: 'past-negative' },
  { suffix: 'ない', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'negative' },
  { suffix: 'かった', replacements: ['い'], reason: 'adj-past' },
  { suffix: 'くない', replacements: ['い'], reason: 'adj-negative' },
  { suffix: 'くなかった', replacements: ['い'], reason: 'adj-past-negative' },
  { suffix: 'くて', replacements: ['い'], reason: 'adj-te' },
  { suffix: 'く', replacements: ['い'], reason: 'adj-adverbial' },
  { suffix: 'った', replacements: ['う', 'つ', 'る'], reason: 'past' },
  { suffix: 'って', replacements: ['う', 'つ', 'る'], reason: 'te-form' },
  { suffix: 'いた', replacements: ['く'], reason: 'past' },
  { suffix: 'いて', replacements: ['く'], reason: 'te-form' },
  { suffix: 'いだ', replacements: ['ぐ'], reason: 'past' },
  { suffix: 'いで', replacements: ['ぐ'], reason: 'te-form' },
  { suffix: 'した', replacements: ['す', 'する'], reason: 'past' },
  { suffix: 'して', replacements: ['す', 'する'], reason: 'te-form' },
  { suffix: 'んだ', replacements: ['ぬ', 'ぶ', 'む'], reason: 'past' },
  { suffix: 'んで', replacements: ['ぬ', 'ぶ', 'む'], reason: 'te-form' },
  { suffix: 'た', replacements: ['る'], reason: 'ichidan-past' },
  { suffix: 'て', replacements: ['る'], reason: 'ichidan-te' },
  // Potential / passive / causative / volitional / imperative
  { suffix: 'られる', replacements: ['る'], reason: 'passive-potential' },
  { suffix: 'られた', replacements: ['る'], reason: 'passive-potential-past' },
  { suffix: 'られない', replacements: ['る'], reason: 'passive-potential-neg' },
  { suffix: 'させる', replacements: ['る'], reason: 'causative' },
  { suffix: 'させた', replacements: ['る'], reason: 'causative-past' },
  { suffix: 'たい', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'desiderative' },
  { suffix: 'たかった', replacements: ['る', 'う', 'く', 'ぐ', 'す', 'つ', 'ぬ', 'ぶ', 'む'], reason: 'desiderative-past' },
  { suffix: 'よう', replacements: ['る'], reason: 'volitional' },
  { suffix: 'ろ', replacements: ['る'], reason: 'ichidan-imperative' },
];

// Godan vowel row mappings
const I_TO_U: Record<string, string> = {
  'い': 'う', 'き': 'く', 'ぎ': 'ぐ', 'し': 'す', 'ち': 'つ', 'に': 'ぬ', 'び': 'ぶ', 'み': 'む', 'り': 'る',
};
const A_TO_U: Record<string, string> = {
  'わ': 'う', 'か': 'く', 'が': 'ぐ', 'さ': 'す', 'た': 'つ', 'な': 'ぬ', 'ば': 'ぶ', 'ま': 'む', 'ら': 'る',
};
const E_TO_U: Record<string, string> = {
  'え': 'う', 'け': 'く', 'げ': 'ぐ', 'せ': 'す', 'て': 'つ', 'ね': 'ぬ', 'べ': 'ぶ', 'め': 'む', 'れ': 'る',
};
const O_TO_U: Record<string, string> = {
  'お': 'う', 'こ': 'く', 'ご': 'ぐ', 'そ': 'す', 'と': 'つ', 'の': 'ぬ', 'ぼ': 'ぶ', 'も': 'む', 'ろ': 'る',
};

const U_TO_I: Record<string, string> = {
  'う': 'い', 'く': 'き', 'ぐ': 'ぎ', 'す': 'し', 'つ': 'ち', 'ぬ': 'に', 'ぶ': 'び', 'む': 'み', 'る': 'り',
};
const U_TO_A: Record<string, string> = {
  'う': 'わ', 'く': 'か', 'ぐ': 'が', 'す': 'さ', 'つ': 'た', 'ぬ': 'な', 'ぶ': 'ば', 'む': 'ま', 'る': 'ら',
};
const U_TO_E: Record<string, string> = {
  'う': 'え', 'く': 'け', 'ぐ': 'げ', 'す': 'せ', 'つ': 'て', 'ぬ': 'ね', 'ぶ': 'べ', 'む': 'め', 'る': 'れ',
};
const U_TO_O: Record<string, string> = {
  'う': 'お', 'く': 'こ', 'ぐ': 'ご', 'す': 'そ', 'つ': 'と', 'ぬ': 'の', 'ぶ': 'ぼ', 'む': 'も', 'る': 'ろ',
};

/**
 * Deterministic Japanese deinflector (V3 expanded).
 * Handles standard conjugations, causative-passive, conditional, volitional,
 * imperative, suru-compounds, and colloquial contractions (てる, ちゃう, なきゃ, とく).
 */
export function deinflect(raw: string): DeinflectionCandidate[] {
  const text = normalizeUnicode(raw);
  if (!text) return [];
  const results = new Map<string, Set<string>>();

  const add = (lemma: string, reason: string) => {
    if (!lemma) return;
    if (!results.has(lemma)) results.set(lemma, new Set());
    results.get(lemma)!.add(reason);
  };

  add(text, 'surface');

  // Irregulars (来る, する, 行く, 良い/いい)
  const irregulars: Record<string, [string, string][]> = {
    '来た': [['来る', 'irregular-past']],
    'きて': [['来る', 'irregular-te']],
    '来ます': [['来る', 'irregular-polite']],
    'きます': [['来る', 'irregular-polite']],
    '来ない': [['来る', 'irregular-negative']],
    'こない': [['来る', 'irregular-negative']],
    '来られる': [['来る', 'irregular-potential']],
    '来させる': [['来る', 'irregular-causative']],
    '来よう': [['来る', 'irregular-volitional']],
    '来い': [['来る', 'irregular-imperative']],
    '来れば': [['来る', 'irregular-conditional']],
    'した': [['する', 'irregular-past']],
    'して': [['する', 'irregular-te']],
    'します': [['する', 'irregular-polite']],
    'しない': [['する', 'irregular-negative']],
    'できる': [['する', 'irregular-potential']],
    'させる': [['する', 'irregular-causative']],
    'される': [['する', 'irregular-passive']],
    'しよう': [['する', 'irregular-volitional']],
    'しろ': [['する', 'irregular-imperative']],
    'すれば': [['する', 'irregular-conditional']],
    '行った': [['行く', 'irregular-past']],
    '行って': [['行く', 'irregular-te']],
    '行ってる': [['行く', 'colloquial-progressive']],
    '行っちゃった': [['行く', 'colloquial-shimau-past']],
    'いった': [['いく', 'irregular-past']],
    'いって': [['いく', 'irregular-te']],
    '良かった': [['良い', 'irregular-past']],
    'よかった': [['いい', 'irregular-past']],
    '良くない': [['良い', 'irregular-negative']],
    'よくない': [['いい', 'irregular-negative']],
    '良ければ': [['良い', 'irregular-conditional']],
  };
  if (irregulars[text]) {
    for (const [lemma, r] of irregulars[text]) add(lemma, r);
  }

  // Handle Ichidan/Godan masu-stem + ます/ました/ません/ませんでした/たい/たかった
  for (const [suf, r] of [
    ['ませんでした', 'polite-past-negative'],
    ['ません', 'polite-negative'],
    ['ました', 'polite-past'],
    ['ます', 'polite'],
    ['たかった', 'desiderative-past'],
    ['たい', 'desiderative'],
  ] as const) {
    if (text.endsWith(suf) && text.length > suf.length) {
      const stem = text.slice(0, -suf.length);
      add(stem + 'る', r);
      const last = stem.slice(-1);
      if (I_TO_U[last]) {
        add(stem.slice(0, -1) + I_TO_U[last], r);
      }
    }
  }

  // Handle suru-compounds ending in します/した/している/してる/しない/できる/される/させる/しよう
  for (const [suf, r] of [
    ['しませんでした', 'suru-polite-past-neg'],
    ['しません', 'suru-polite-neg'],
    ['しました', 'suru-polite-past'],
    ['します', 'suru-polite'],
    ['している', 'suru-progressive'],
    ['してる', 'suru-colloquial-progressive'],
    ['しない', 'suru-negative'],
    ['した', 'suru-past'],
    ['して', 'suru-te'],
    ['される', 'suru-passive'],
    ['させる', 'suru-causative'],
    ['しよう', 'suru-volitional'],
    ['すれば', 'suru-conditional'],
  ] as const) {
    if (text.endsWith(suf) && text.length > suf.length) {
      const stem = text.slice(0, -suf.length);
      if (!stem.endsWith('ま')) {
        add(stem, r);
        add(stem + 'する', r);
      }
    }
  }

  // Handle Godan nai-stem + ない/なかった/なきゃ/れる/せる/せられる
  for (const [suf, r] of [
    ['せられる', 'godan-causative-passive'],
    ['なかった', 'past-negative'],
    ['なきゃ', 'colloquial-must'],
    ['ない', 'negative'],
    ['れる', 'godan-passive'],
    ['れた', 'godan-passive-past'],
    ['せる', 'godan-causative'],
    ['せた', 'godan-causative-past'],
  ] as const) {
    if (text.endsWith(suf) && text.length > suf.length) {
      const stem = text.slice(0, -suf.length);
      if (suf === 'ない' || suf === 'なかった' || suf === 'なきゃ') {
        add(stem + 'る', r);
      }
      const last = stem.slice(-1);
      if (A_TO_U[last]) {
        add(stem.slice(0, -1) + A_TO_U[last], r);
      }
    }
  }

  // Handle Godan e-row (potential: 書ける -> 書く, conditional: 書けば -> 書く, imperative: 書け -> 書く)
  if (text.endsWith('ば') && text.length > 2) {
    const stem = text.slice(0, -1);
    const last = stem.slice(-1);
    if (E_TO_U[last]) {
      add(stem.slice(0, -1) + E_TO_U[last], 'conditional-ba');
    }
  }
  for (const [suf, r] of [
    ['る', 'godan-potential'],
    ['た', 'godan-potential-past'],
    ['ない', 'godan-potential-neg'],
  ] as const) {
    if (text.endsWith(suf) && text.length > suf.length + 1) {
      const stem = text.slice(0, -suf.length);
      const last = stem.slice(-1);
      if (E_TO_U[last]) {
        add(stem.slice(0, -1) + E_TO_U[last], r);
      }
    }
  }
  if (text.length >= 2) {
    const last = text.slice(-1);
    if (E_TO_U[last]) {
      add(text.slice(0, -1) + E_TO_U[last], 'godan-imperative');
    }
  }

  // Handle Godan volitional (おう: 行こう -> 行く, 飲もう -> 飲む)
  if (text.endsWith('う') && text.length >= 3) {
    const pre = text.slice(-2, -1);
    if (O_TO_U[pre]) {
      add(text.slice(0, -2) + O_TO_U[pre], 'godan-volitional');
    }
  }

  // General suffix rules (te-form, ta-form, i-adj, progressive, contractions)
  for (const rule of INFLECTION_RULES) {
    if (text.endsWith(rule.suffix) && text.length > rule.suffix.length) {
      const stem = text.slice(0, -rule.suffix.length);
      if (
        rule.suffix === 'ている' ||
        rule.suffix === 'ていた' ||
        rule.suffix === 'ています' ||
        rule.suffix === 'てる' ||
        rule.suffix === 'てた' ||
        rule.suffix === 'ちゃう' ||
        rule.suffix === 'ちゃった' ||
        rule.suffix === 'とく'
      ) {
        if (stem.endsWith('い')) {
          add(stem.slice(0, -1) + 'く', rule.reason);
        } else if (stem.endsWith('っ')) {
          add(stem.slice(0, -1) + 'う', rule.reason);
          add(stem.slice(0, -1) + 'つ', rule.reason);
          add(stem.slice(0, -1) + 'る', rule.reason);
        } else if (stem.endsWith('し')) {
          add(stem.slice(0, -1) + 'す', rule.reason);
        } else {
          add(stem + 'る', rule.reason);
        }
      } else if (
        rule.suffix === 'でいる' ||
        rule.suffix === 'でいた' ||
        rule.suffix === 'でいます' ||
        rule.suffix === 'でる' ||
        rule.suffix === 'でた' ||
        rule.suffix === 'じゃう' ||
        rule.suffix === 'じゃった' ||
        rule.suffix === 'どく'
      ) {
        if (stem.endsWith('ん')) {
          add(stem.slice(0, -1) + 'む', rule.reason);
          add(stem.slice(0, -1) + 'ぶ', rule.reason);
          add(stem.slice(0, -1) + 'ぬ', rule.reason);
        } else if (stem.endsWith('い')) {
          add(stem.slice(0, -1) + 'ぐ', rule.reason);
        }
      } else {
        for (const rep of rule.replacements) {
          add(stem + rep, rule.reason);
        }
      }
    }
  }

  return Array.from(results.entries()).map(([lemma, reasons]) => ({
    lemma,
    reasons: Array.from(reasons),
  }));
}

export interface ConjugationParadigm {
  verbClass: 'ichidan' | 'godan' | 'suru' | 'kuru' | 'i-adjective' | 'na-adjective';
  labelEn: string;
  labelKo: string;
  forms: {
    key: string;
    labelEn: string;
    labelKo: string;
    form: string;
    reading: string;
  }[];
}

/**
 * Deterministic Japanese inflection paradigm generator for dictionary inspection & morphology preview.
 */
export function conjugateLexeme(
  form: string,
  reading: string,
  posList: string[] = []
): ConjugationParadigm | null {
  const posStr = posList.join(' ').toLowerCase();
  const f = form.trim();
  const r = reading.trim() || f;
  if (!f) return null;

  // Suru / suru-compound
  if (posStr.includes('vs-i') || f === 'する' || (posStr.includes('vs') && f.endsWith('する'))) {
    const stemF = f.endsWith('する') ? f.slice(0, -2) : f;
    const stemR = r.endsWith('する') ? r.slice(0, -2) : r;
    return {
      verbClass: 'suru',
      labelEn: 'Suru verb (サ変)',
      labelKo: 'する 동사 (サ변)',
      forms: [
        { key: 'dict', labelEn: 'Dictionary', labelKo: '사전형', form: `${stemF}する`, reading: `${stemR}する` },
        { key: 'polite', labelEn: 'Polite', labelKo: '정중형 (~ます)', form: `${stemF}します`, reading: `${stemR}します` },
        { key: 'neg', labelEn: 'Negative', labelKo: '부정형 (~ない)', form: `${stemF}しない`, reading: `${stemR}しない` },
        { key: 'past', labelEn: 'Past', labelKo: '과거형 (~た)', form: `${stemF}した`, reading: `${stemR}した` },
        { key: 'te', labelEn: 'Te-form', labelKo: 'て형', form: `${stemF}して`, reading: `${stemR}して` },
        { key: 'potential', labelEn: 'Potential', labelKo: '가능형', form: `${stemF}できる`, reading: `${stemR}できる` },
        { key: 'passive', labelEn: 'Passive', labelKo: '수동형', form: `${stemF}される`, reading: `${stemR}される` },
        { key: 'causative', labelEn: 'Causative', labelKo: '사역형', form: `${stemF}させる`, reading: `${stemR}させる` },
        { key: 'volitional', labelEn: 'Volitional', labelKo: '의지형', form: `${stemF}しよう`, reading: `${stemR}しよう` },
      ],
    };
  }

  // Kuru
  if (posStr.includes('vk') || f === '来る' || f === 'くる') {
    const isKanji = f === '来る';
    return {
      verbClass: 'kuru',
      labelEn: 'Kuru irregular verb (カ変)',
      labelKo: '来る 불규칙 동사 (カ변)',
      forms: [
        { key: 'dict', labelEn: 'Dictionary', labelKo: '사전형', form: f, reading: 'くる' },
        { key: 'polite', labelEn: 'Polite', labelKo: '정중형', form: isKanji ? '来ます' : 'きます', reading: 'きます' },
        { key: 'neg', labelEn: 'Negative', labelKo: '부정형', form: isKanji ? '来ない' : 'こない', reading: 'こない' },
        { key: 'past', labelEn: 'Past', labelKo: '과거형', form: isKanji ? '来た' : 'きた', reading: 'きた' },
        { key: 'te', labelEn: 'Te-form', labelKo: 'て형', form: isKanji ? '来て' : 'きて', reading: 'きて' },
        { key: 'potential', labelEn: 'Potential', labelKo: '가능형', form: isKanji ? '来られる' : 'こられる', reading: 'こられる' },
        { key: 'volitional', labelEn: 'Volitional', labelKo: '의지형', form: isKanji ? '来よう' : 'こよう', reading: 'こよう' },
      ],
    };
  }

  // Ichidan verb
  if ((posStr.includes('v1') || posStr.includes('ichidan')) && f.endsWith('る') && r.endsWith('る')) {
    const sf = f.slice(0, -1);
    const sr = r.slice(0, -1);
    return {
      verbClass: 'ichidan',
      labelEn: 'Ichidan verb (一段)',
      labelKo: '1단 동사 (る 동사)',
      forms: [
        { key: 'dict', labelEn: 'Dictionary', labelKo: '사전형', form: f, reading: r },
        { key: 'polite', labelEn: 'Polite', labelKo: '정중형', form: `${sf}ます`, reading: `${sr}ます` },
        { key: 'neg', labelEn: 'Negative', labelKo: '부정형', form: `${sf}ない`, reading: `${sr}ない` },
        { key: 'past', labelEn: 'Past', labelKo: '과거형', form: `${sf}た`, reading: `${sr}た` },
        { key: 'te', labelEn: 'Te-form', labelKo: 'て형', form: `${sf}て`, reading: `${sr}て` },
        { key: 'potential', labelEn: 'Potential / Passive', labelKo: '가능·수동형', form: `${sf}られる`, reading: `${sr}られる` },
        { key: 'causative', labelEn: 'Causative', labelKo: '사역형', form: `${sf}させる`, reading: `${sr}させる` },
        { key: 'volitional', labelEn: 'Volitional', labelKo: '의지형', form: `${sf}よう`, reading: `${sr}よう` },
        { key: 'cond', labelEn: 'Conditional', labelKo: '조건형 (~ば)', form: `${sf}れば`, reading: `${sr}れば` },
      ],
    };
  }

  // Standard existential ある has suppletive ない. Avoid productive
  // passive, potential and causative forms on this elementary paradigm.
  if (['ある','有る','在る'].includes(f) && r==='ある' && posStr.includes('v5')) {
    return {verbClass:'godan',labelEn:'Irregular negative',labelKo:'불규칙 부정형',forms:[
      {key:'dict',labelEn:'Dictionary',labelKo:'사전형',form:f,reading:r},
      {key:'polite',labelEn:'Polite',labelKo:'정중형',form:'あります',reading:'あります'},
      {key:'neg',labelEn:'Negative',labelKo:'부정형',form:'ない',reading:'ない'},
      {key:'past',labelEn:'Past',labelKo:'과거형',form:'あった',reading:'あった'},
      {key:'te',labelEn:'Te-form',labelKo:'て형',form:'あって',reading:'あって'},
      {key:'cond',labelEn:'Conditional',labelKo:'조건형',form:'あれば',reading:'あれば'}
    ]};
  }
  // Godan verb
  const lastF = f.slice(-1);
  const lastR = r.slice(-1);
  if ((posStr.includes('v5') || posStr.includes('godan')) && U_TO_I[lastF] && U_TO_I[lastR]) {
    const sf = f.slice(0, -1);
    const sr = r.slice(0, -1);
    const isIku = f === '行く' || r === 'いく';
    let teEnd = 'って';
    let taEnd = 'った';
    if (isIku) {
      teEnd = 'って';
      taEnd = 'った';
    } else if (lastF === 'く') {
      teEnd = 'いて';
      taEnd = 'いた';
    } else if (lastF === 'ぐ') {
      teEnd = 'いで';
      taEnd = 'いだ';
    } else if (lastF === 'す') {
      teEnd = 'して';
      taEnd = 'した';
    } else if (lastF === 'ぬ' || lastF === 'ぶ' || lastF === 'む') {
      teEnd = 'んで';
      taEnd = 'んだ';
    }

    return {
      verbClass: 'godan',
      labelEn: 'Godan verb (五段)',
      labelKo: '5단 동사 (う 동사)',
      forms: [
        { key: 'dict', labelEn: 'Dictionary', labelKo: '사전형', form: f, reading: r },
        { key: 'polite', labelEn: 'Polite', labelKo: '정중형', form: `${sf}${U_TO_I[lastF]}ます`, reading: `${sr}${U_TO_I[lastR]}ます` },
        { key: 'neg', labelEn: 'Negative', labelKo: '부정형', form: `${sf}${U_TO_A[lastF]}ない`, reading: `${sr}${U_TO_A[lastR]}ない` },
        { key: 'past', labelEn: 'Past', labelKo: '과거형', form: `${sf}${taEnd}`, reading: `${sr}${taEnd}` },
        { key: 'te', labelEn: 'Te-form', labelKo: 'て형', form: `${sf}${teEnd}`, reading: `${sr}${teEnd}` },
        { key: 'potential', labelEn: 'Potential', labelKo: '가능형', form: `${sf}${U_TO_E[lastF]}る`, reading: `${sr}${U_TO_E[lastR]}る` },
        { key: 'passive', labelEn: 'Passive', labelKo: '수동형', form: `${sf}${U_TO_A[lastF]}れる`, reading: `${sr}${U_TO_A[lastR]}れる` },
        { key: 'causative', labelEn: 'Causative', labelKo: '사역형', form: `${sf}${U_TO_A[lastF]}せる`, reading: `${sr}${U_TO_A[lastR]}せる` },
        { key: 'volitional', labelEn: 'Volitional', labelKo: '의지형', form: `${sf}${U_TO_O[lastF]}う`, reading: `${sr}${U_TO_O[lastR]}う` },
        { key: 'cond', labelEn: 'Conditional', labelKo: '조건형 (~ば)', form: `${sf}${U_TO_E[lastF]}ば`, reading: `${sr}${U_TO_E[lastR]}ば` },
      ],
    };
  }

  // I-adjective
  if ((posStr.includes('adj-i') || posStr.includes('i-adj')) && f.endsWith('い') && r.endsWith('い')) {
    const isIi = f === '良い' || f === 'いい' || r === 'いい';
    const sf = isIi && f === 'いい' ? 'よ' : f.slice(0, -1);
    const sr = isIi ? 'よ' : r.slice(0, -1);
    return {
      verbClass: 'i-adjective',
      labelEn: 'i-adjective (い形容詞)',
      labelKo: 'い 형용사',
      forms: [
        { key: 'dict', labelEn: 'Non-past', labelKo: '기본형', form: f, reading: r },
        { key: 'neg', labelEn: 'Negative', labelKo: '부정형', form: `${sf}くない`, reading: `${sr}くない` },
        { key: 'past', labelEn: 'Past', labelKo: '과거형', form: `${sf}かった`, reading: `${sr}かった` },
        { key: 'past-neg', labelEn: 'Past negative', labelKo: '과거 부정형', form: `${sf}くなかった`, reading: `${sr}くなかった` },
        { key: 'te', labelEn: 'Te-form', labelKo: '연결형 (~くて)', form: `${sf}くて`, reading: `${sr}くて` },
        { key: 'adv', labelEn: 'Adverbial', labelKo: '부사형 (~く)', form: `${sf}く`, reading: `${sr}く` },
        { key: 'cond', labelEn: 'Conditional', labelKo: '조건형 (~ければ)', form: `${sf}ければ`, reading: `${sr}ければ` },
      ],
    };
  }

  // Na-adjective
  if (posStr.includes('adj-na') || posStr.includes('na-adj')) {
    return {
      verbClass: 'na-adjective',
      labelEn: 'na-adjective (な形容詞)',
      labelKo: 'な 형용사',
      forms: [
        { key: 'prenom', labelEn: 'Prenominal', labelKo: '명사 수식', form: `${f}な`, reading: `${r}な` },
        { key: 'polite', labelEn: 'Polite', labelKo: '정중형', form: `${f}です`, reading: `${r}です` },
        { key: 'neg', labelEn: 'Negative', labelKo: '부정형', form: `${f}じゃない`, reading: `${r}じゃない` },
        { key: 'past', labelEn: 'Past', labelKo: '과거형', form: `${f}だった`, reading: `${r}だった` },
        { key: 'adv', labelEn: 'Adverbial', labelKo: '부사형 (~に)', form: `${f}に`, reading: `${r}に` },
      ],
    };
  }

  return null;
}

export interface MoraAnalysis {
  morae: string[];
  moraCount: number;
  hasLongVowel: boolean;
  hasGemination: boolean;
  hasPalatalizedMora: boolean;
  hasNasalMora: boolean;
  notesEn: string[];
  notesKo: string[];
}

const SMALL_COMBINE = new Set(['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゎ']);
const A_ROW = new Set(['あ', 'か', 'が', 'さ', 'ざ', 'た', 'だ', 'な', 'は', 'ば', 'ぱ', 'ま', 'や', 'ら', 'わ', 'ゃ']);
const I_ROW = new Set(['い', 'き', 'ぎ', 'し', 'じ', 'ち', 'ぢ', 'に', 'ひ', 'び', 'ぴ', 'み', 'り']);
const U_ROW = new Set(['う', 'く', 'ぐ', 'す', 'ず', 'つ', 'づ', 'ぬ', 'ふ', 'ぶ', 'ぷ', 'む', 'ゆ', 'る', 'ゅ']);
const E_ROW = new Set(['え', 'け', 'げ', 'せ', 'ぜ', 'て', 'で', 'ね', 'へ', 'べ', 'ぺ', 'め', 'れ']);
const O_ROW = new Set(['お', 'こ', 'ご', 'そ', 'ぞ', 'と', 'ど', 'の', 'ほ', 'ぼ', 'ぽ', 'も', 'よ', 'ろ', 'ょ']);

/**
 * Deterministic Japanese mora & pronunciation feature analyzer (honest phonological facts only — never fabricates pitch).
 */
export function segmentMorae(rawReading: string): MoraAnalysis {
  const hira = normalizeUnicode(rawReading).replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
  const clean = hira.replace(/[^ぁ-んー]/g, '');
  const morae: string[] = [];
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (next && SMALL_COMBINE.has(next)) {
      morae.push(ch + next);
      i++;
    } else {
      morae.push(ch);
    }
  }

  const hasGemination = morae.includes('っ');
  const hasPalatalizedMora = morae.some((m) => m.length === 2);
  const hasNasalMora = morae.includes('ん');
  let hasLongVowel = morae.includes('ー');
  if (!hasLongVowel) {
    for (let i = 0; i < clean.length - 1; i++) {
      const a = clean[i];
      const b = clean[i + 1];
      if (
        (A_ROW.has(a) && b === 'あ') ||
        (I_ROW.has(a) && b === 'い') ||
        (U_ROW.has(a) && b === 'う') ||
        (E_ROW.has(a) && (b === 'え' || b === 'い')) ||
        (O_ROW.has(a) && (b === 'お' || b === 'う'))
      ) {
        hasLongVowel = true;
        break;
      }
    }
  }

  const notesEn: string[] = [];
  const notesKo: string[] = [];
  if (hasLongVowel) {
    notesEn.push('Contains a long vowel — hold for two full rhythmic beats (morae).');
    notesKo.push('장음이 포함되어 있어 두 박자(2모라) 길이로 길게 발음해야 합니다.');
  }
  if (hasGemination) {
    notesEn.push('Contains a geminate pause (っ) — insert one crisp silent beat before the following consonant.');
    notesKo.push('촉음(っ)이 있어 다음 자음 앞에서 한 박자(1모라) 또렷하게 멈춥니다.');
  }
  if (hasPalatalizedMora) {
    notesEn.push('Contains a contracted palatal mora (e.g. きゃ/しょ) — pronounce as a single smooth beat.');
    notesKo.push('요음(きゃ·しょ 등)은 두 글자지만 한 박자(1모라)로 합쳐 발음합니다.');
  }
  if (hasNasalMora) {
    notesEn.push('Contains moraic nasal (ん) — give it a full independent beat.');
    notesKo.push('발음(ん)은 앞 음절에 붙이지 않고 독립된 한 박자(1모라)로 발음합니다.');
  }

  return {
    morae,
    moraCount: morae.length,
    hasLongVowel,
    hasGemination,
    hasPalatalizedMora,
    hasNasalMora,
    notesEn,
    notesKo,
  };
}

function parseTimestampToSec(ts: string): number {
  const clean = ts.trim().replace(',', '.');
  const parts = clean.split(':').map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

function formatSecLabel(sec: number): string {
  const total = Math.max(0, Math.floor(sec));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/**
 * Deterministic client-side `.srt` and `.vtt` subtitle parser.
 * Strips HTML/ASS styling tags safely and preserves sequential cues and timestamps.
 */
export function parseSubtitleFile(rawText: string): {
  kind: 'subtitle-srt' | 'subtitle-vtt';
  cues: SubtitleCue[];
  plainText: string;
} {
  const normalized = rawText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const isVtt = /^WEBVTT/i.test(normalized.trimStart());
  const blocks = normalized.split(/\n{2,}/);
  const cues: SubtitleCue[] = [];

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;
    if (lines[0].startsWith('WEBVTT') || lines[0].startsWith('NOTE') || lines[0].startsWith('STYLE')) continue;

    const timeLineIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeLineIdx < 0) continue;

    const [rawStart, rawEndRest] = lines[timeLineIdx].split('-->');
    if (!rawStart || !rawEndRest) continue;
    const rawEnd = rawEndRest.trim().split(/\s+/)[0];
    const startSec = parseTimestampToSec(rawStart);
    const endSec = parseTimestampToSec(rawEnd);

    const textLines = lines
      .slice(timeLineIdx + 1)
      .map((l) =>
        l
          .replace(/<[^>]*>/g, '')
          .replace(/\{\\[^}]*\}/g, '')
          .trim()
      )
      .filter(Boolean);

    if (textLines.length === 0) continue;
    const text = textLines.join(' ');
    cues.push({
      index: cues.length + 1,
      startSec,
      endSec,
      startLabel: formatSecLabel(startSec),
      endLabel: formatSecLabel(endSec),
      text,
    });
  }

  return {
    kind: isVtt ? 'subtitle-vtt' : 'subtitle-srt',
    cues,
    plainText: cues.map((c) => c.text).join('\n'),
  };
}

// Non-lexical Japanese punctuation, particles, digits, whitespace
const NON_LEXICAL_RE = /^[\s。、.,!?！？「」『』（）()・—…\d０-９a-zA-Z]+$/;
const FUNCTION_PARTICLES = new Set([
  'は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'や', 'か', 'ね', 'よ', 'な', 'だ',
  'です', 'ます', 'た', 'て', 'から', 'まで', 'より', 'けど', 'けれど', 'ので', 'のに',
]);

export interface TokenizedSpan {
  surface: string;
  start: number;
  end: number;
  kind: 'lexical' | 'particle' | 'non-lexical' | 'unresolved';
  matchedLexemeId?: string;
  matchedForm?: string;
  matchedReading?: string;
  deinflectionReasons?: string[];
  ambiguousCandidateIds?: string[];
  userOverridden?: boolean;
}

export interface CoverageStats {
  totalLexicalTokens: number;
  establishedTokens: number;
  learningTokens: number;
  unfamiliarTokens: number;
  unresolvedTokens: number;
  excludedNonLexical: number;
  uniqueLexemeCount: number;
  uniqueEstablishedCount: number;
  uniqueLearningCount: number;
  uniqueUnfamiliarCount: number;
  tokenEstablishedPercent: number;
  uniqueEstablishedPercent: number;
  denominatorNote: string;
}

/**
 * Longest-match deterministic Japanese tokenizer + dictionary matcher with optional
 * per-document user manual token overrides.
 */
export function tokenizeJapaneseText(
  text: string,
  lookupBySurface: Map<string, { id: string; form: string; reading: string }[]>,
  maxSpanLen = 8,
  tokenOverrides?: DocumentTokenOverride[]
): TokenizedSpan[] {
  const norm = normalizeUnicode(text);
  const spans: TokenizedSpan[] = [];
  const overrideMap = new Map<number, DocumentTokenOverride>();
  if (tokenOverrides && tokenOverrides.length > 0) {
    for (const ov of tokenOverrides) {
      overrideMap.set(ov.start, ov);
    }
  }

  let i = 0;

  while (i < norm.length) {
    // Respect manual user correction at this exact offset if surface still matches
    const ov = overrideMap.get(i);
    if (ov && norm.slice(ov.start, ov.end) === ov.surface) {
      spans.push({
        surface: ov.surface,
        start: ov.start,
        end: ov.end,
        kind: 'lexical',
        matchedLexemeId: ov.lexemeId,
        matchedForm: ov.form,
        matchedReading: ov.reading,
        userOverridden: true,
      });
      i = ov.end;
      continue;
    }

    const ch = norm[i];
    if (NON_LEXICAL_RE.test(ch)) {
      let j = i + 1;
      while (j < norm.length && NON_LEXICAL_RE.test(norm[j])) j++;
      spans.push({ surface: norm.slice(i, j), start: i, end: j, kind: 'non-lexical' });
      i = j;
      continue;
    }

    let matched: TokenizedSpan | null = null;
    const upper = Math.min(maxSpanLen, norm.length - i);

    for (let len = upper; len >= 1; len--) {
      const sub = norm.slice(i, i + len);
      if (NON_LEXICAL_RE.test(sub)) continue;

      const exactHits = lookupBySurface.get(sub);
      if (exactHits && exactHits.length > 0 && !(len === 1 && FUNCTION_PARTICLES.has(sub))) {
        matched = {
          surface: sub,
          start: i,
          end: i + len,
          kind: 'lexical',
          matchedLexemeId: exactHits[0].id,
          matchedForm: exactHits[0].form,
          matchedReading: exactHits[0].reading,
          ambiguousCandidateIds: exactHits.length > 1 ? exactHits.slice(0, 5).map((h) => h.id) : undefined,
        };
        break;
      }

      if (len >= 2) {
        const candidates = deinflect(sub);
        let found: { id: string; form: string; reading: string }[] | undefined;
        let foundReasons: string[] | undefined;
        for (const c of candidates) {
          if (c.lemma === sub) continue;
          const hits = lookupBySurface.get(c.lemma);
          if (hits && hits.length > 0) {
            found = hits;
            foundReasons = c.reasons;
            break;
          }
        }
        if (found) {
          matched = {
            surface: sub,
            start: i,
            end: i + len,
            kind: 'lexical',
            matchedLexemeId: found[0].id,
            matchedForm: found[0].form,
            matchedReading: found[0].reading,
            deinflectionReasons: foundReasons,
            ambiguousCandidateIds: found.length > 1 ? found.slice(0, 5).map((h) => h.id) : undefined,
          };
          break;
        }
      }
    }

    if (matched) {
      spans.push(matched);
      i = matched.end;
    } else if (FUNCTION_PARTICLES.has(norm.slice(i, i + 2))) {
      spans.push({ surface: norm.slice(i, i + 2), start: i, end: i + 2, kind: 'particle' });
      i += 2;
    } else if (FUNCTION_PARTICLES.has(ch)) {
      spans.push({ surface: ch, start: i, end: i + 1, kind: 'particle' });
      i += 1;
    } else {
      spans.push({ surface: ch, start: i, end: i + 1, kind: 'unresolved' });
      i += 1;
    }
  }

  return spans;
}

/**
 * Calculates honest token-based AND unique-lexeme vocabulary coverage.
 * Never counts ambiguous or unresolved tokens as established.
 */
export function calculateVocabularyCoverage(
  spans: TokenizedSpan[],
  establishedIds: Set<string>,
  learningIds: Set<string>
): CoverageStats {
  let establishedTokens = 0;
  let learningTokens = 0;
  let unfamiliarTokens = 0;
  let unresolvedTokens = 0;
  let excludedNonLexical = 0;

  const uniqueLexemes = new Set<string>();
  const uniqueEstablished = new Set<string>();
  const uniqueLearning = new Set<string>();
  const uniqueUnfamiliar = new Set<string>();

  for (const sp of spans) {
    if (sp.kind === 'non-lexical' || sp.kind === 'particle') {
      excludedNonLexical++;
      continue;
    }
    if (sp.kind === 'unresolved' || !sp.matchedLexemeId) {
      unresolvedTokens++;
      continue;
    }

    const id = sp.matchedLexemeId;
    const isAmbiguous = Boolean(sp.ambiguousCandidateIds && sp.ambiguousCandidateIds.length > 1 && !sp.userOverridden);
    uniqueLexemes.add(id);

    if (!isAmbiguous && establishedIds.has(id)) {
      establishedTokens++;
      uniqueEstablished.add(id);
    } else if (learningIds.has(id) || (isAmbiguous && establishedIds.has(id))) {
      learningTokens++;
      uniqueLearning.add(id);
    } else {
      unfamiliarTokens++;
      uniqueUnfamiliar.add(id);
    }
  }

  const totalLexicalTokens = establishedTokens + learningTokens + unfamiliarTokens + unresolvedTokens;
  const tokenEstablishedPercent = totalLexicalTokens > 0 ? Math.round((establishedTokens / totalLexicalTokens) * 100) : 0;
  const uniqueEstablishedPercent = uniqueLexemes.size > 0 ? Math.round((uniqueEstablished.size / uniqueLexemes.size) * 100) : 0;

  return {
    totalLexicalTokens,
    establishedTokens,
    learningTokens,
    unfamiliarTokens,
    unresolvedTokens,
    excludedNonLexical,
    uniqueLexemeCount: uniqueLexemes.size,
    uniqueEstablishedCount: uniqueEstablished.size,
    uniqueLearningCount: uniqueLearning.size,
    uniqueUnfamiliarCount: uniqueUnfamiliar.size,
    tokenEstablishedPercent,
    uniqueEstablishedPercent,
    denominatorNote:
      'Denominator includes resolved lexical tokens and unresolved text tokens; punctuation, digits, and grammatical particles are excluded.',
  };
}
