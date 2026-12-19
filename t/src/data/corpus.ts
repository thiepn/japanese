import type { ExampleWord } from '../domain/types';
import { countMorae, extractTargetKanaIds } from '../engine/mora';
import { RAW_HIRAGANA_WORDS, RAW_KATAKANA_WORDS } from './corpusWords';
import {
  RAW_EXPRESSIONS,
  RAW_MIXED_READINGS,
  RAW_PRACTICAL_CHALLENGES,
  RAW_PRONUNCIATION_EXAMPLES,
} from './corpusReading';

import {
  CORPUS_MEANING_DE,
  KATAKANA_ORIGIN_DE,
  PRON_NOTE_DE,
  PRON_NOTE_KO,
} from './corpusDe';

const pad3 = (n: number) => String(n).padStart(3, '0');

export const HIRAGANA_WORDS: ExampleWord[] = RAW_HIRAGANA_WORDS.map(
  ([kana, conventional, romaji, en, ko, difficulty], idx) => ({
    id: `hw-${pad3(idx + 1)}`,
    kana: kana.normalize('NFC'),
    conventional: conventional || undefined,
    romaji,
    meaning: { en, ko, de: CORPUS_MEANING_DE[en] },
    scriptFocus: 'hiragana',
    category: 'hiragana_word',
    difficulty,
    moraCount: countMorae(kana),
    targetKanaIds: extractTargetKanaIds(kana),
  })
);

export const KATAKANA_WORDS: ExampleWord[] = RAW_KATAKANA_WORDS.map(
  ([kana, romaji, en, ko, theme, difficulty, originEn, originKo], idx) => ({
    id: `kw-${pad3(idx + 1)}`,
    kana: kana.normalize('NFC'),
    romaji,
    meaning: { en, ko, de: CORPUS_MEANING_DE[en] },
    scriptFocus: 'katakana',
    category: 'katakana_word',
    theme,
    difficulty,
    moraCount: countMorae(kana),
    targetKanaIds: extractTargetKanaIds(kana),
    originNote:
      originEn && originKo
        ? { en: originEn, ko: originKo, de: KATAKANA_ORIGIN_DE[originEn] }
        : undefined,
    isDecodingChallenge: true,
  })
);

export const PRONUNCIATION_EXAMPLES: ExampleWord[] = RAW_PRONUNCIATION_EXAMPLES.map(
  ([kana, conventional, romaji, en, ko, theme, noteEn, difficulty], idx) => ({
    id: `pr-${pad3(idx + 1)}`,
    kana: kana.normalize('NFC'),
    conventional: conventional || undefined,
    romaji,
    meaning: { en, ko, de: CORPUS_MEANING_DE[en] },
    scriptFocus: /[ァ-ヶー]/.test(kana) && /[ぁ-ん]/.test(kana)
      ? 'mixed'
      : /[ァ-ヶー]/.test(kana)
        ? 'katakana'
        : 'hiragana',
    category: 'pronunciation_example',
    theme,
    difficulty,
    moraCount: countMorae(kana),
    targetKanaIds: extractTargetKanaIds(kana),
    note: { en: noteEn, ko: PRON_NOTE_KO[noteEn] ?? noteEn, de: PRON_NOTE_DE[noteEn] },
  })
);

export const SHORT_EXPRESSIONS: ExampleWord[] = RAW_EXPRESSIONS.map(
  ([kana, conventional, romaji, en, ko, difficulty], idx) => ({
    id: `ex-${pad3(idx + 1)}`,
    kana: kana.normalize('NFC'),
    conventional: conventional || undefined,
    romaji,
    meaning: { en, ko, de: CORPUS_MEANING_DE[en] },
    scriptFocus: 'hiragana',
    category: 'expression',
    difficulty,
    moraCount: countMorae(kana),
    targetKanaIds: extractTargetKanaIds(kana),
  })
);

export const MIXED_SCRIPT_READINGS: ExampleWord[] = RAW_MIXED_READINGS.map(
  ([kana, romaji, en, ko, difficulty], idx) => ({
    id: `mr-${pad3(idx + 1)}`,
    kana: kana.normalize('NFC'),
    romaji,
    meaning: { en, ko, de: CORPUS_MEANING_DE[en] },
    scriptFocus: 'mixed',
    category: 'mixed_reading',
    difficulty,
    moraCount: countMorae(kana),
    targetKanaIds: extractTargetKanaIds(kana),
  })
);

export const PRACTICAL_CHALLENGES: ExampleWord[] = RAW_PRACTICAL_CHALLENGES.map(
  ([kana, romaji, en, ko, theme, difficulty], idx) => ({
    id: `ps-${pad3(idx + 1)}`,
    kana: kana.normalize('NFC'),
    romaji,
    meaning: { en, ko, de: CORPUS_MEANING_DE[en] },
    scriptFocus: 'mixed',
    category: 'practical_sign',
    theme,
    difficulty,
    moraCount: countMorae(kana),
    targetKanaIds: extractTargetKanaIds(kana),
  })
);

export const ALL_CORPUS_ITEMS: ExampleWord[] = [
  ...HIRAGANA_WORDS,
  ...KATAKANA_WORDS,
  ...PRONUNCIATION_EXAMPLES,
  ...SHORT_EXPRESSIONS,
  ...MIXED_SCRIPT_READINGS,
  ...PRACTICAL_CHALLENGES,
];

export const CORPUS_BY_ID: Record<string, ExampleWord> = Object.fromEntries(
  ALL_CORPUS_ITEMS.map((item) => [item.id, item])
);

export const KATAKANA_THEMES = [
  { id: 'all', label: { en: 'All Themes', ko: '전체 주제', de: 'Alle Themen' } },
  { id: 'food', label: { en: 'Food & Drinks', ko: '음식·음료', de: 'Essen & Trinken' } },
  { id: 'menu', label: { en: 'Menus & Cafes', ko: '메뉴·카페', de: 'Menüs & Cafés' } },
  { id: 'hotel', label: { en: 'Accommodation', ko: '숙박·호텔', de: 'Unterkunft & Hotel' } },
  { id: 'transport', label: { en: 'Transportation', ko: '교통·이동', de: 'Verkehr & Reisen' } },
  { id: 'shopping', label: { en: 'Shopping', ko: '쇼핑', de: 'Einkaufen' } },
  { id: 'tech', label: { en: 'Technology', ko: 'IT·기술', de: 'Technik & IT' } },
  { id: 'entertainment', label: { en: 'Entertainment', ko: '문화·엔터', de: 'Kultur & Freizeit' } },
  { id: 'countries', label: { en: 'Countries & Cities', ko: '나라·도시', de: 'Länder & Städte' } },
  { id: 'places', label: { en: 'Everyday Places', ko: '일상 장소', de: 'Alltagsorte' } },
  { id: 'signs', label: { en: 'Signs', ko: '표지판', de: 'Schilder' } },
  { id: 'services', label: { en: 'Services', ko: '서비스', de: 'Service' } },
  { id: 'daily', label: { en: 'Daily Life', ko: '일상 표현', de: 'Alltag' } },
] as const;
