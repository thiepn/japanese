/**
 * Shared Japanese pronunciation, mora classification, and kana conversion
 * utilities for THIEPN Japanese Foundations (Foundations Requirements 3 & 11).
 *
 * Pure, framework-independent functions backed by Foundations' authoritative
 * kana inventory and mora segmentation engine.
 */

import { KANA_BY_CHAR } from '../data/kanaInventory';
import { countMorae, extractTargetKanaIds, segmentMorae } from '../engine/mora';

export { countMorae, extractTargetKanaIds, segmentMorae };

export type MoraCategory =
  | 'seion'
  | 'dakuten'
  | 'handakuten'
  | 'yoon'
  | 'extended_katakana'
  | 'sokuon'
  | 'choonpu'
  | 'moraic_nasal'
  | 'other';

export interface MoraCategoryDefinition {
  id: MoraCategory;
  labelEn: string;
  labelKo: string;
  labelDe: string;
  examples: readonly string[];
  beats: 1;
}

export const MORA_CATEGORY_DEFINITIONS: readonly MoraCategoryDefinition[] = [
  {
    id: 'seion',
    labelEn: 'Basic Gojūon (Seion)',
    labelKo: '청음 (기본 오십음)',
    labelDe: 'Grundlaute (Seion)',
    examples: ['あ', 'か', 'さ', 'ア', 'カ', 'サ'],
    beats: 1,
  },
  {
    id: 'dakuten',
    labelEn: 'Voiced (Dakuten)',
    labelKo: '탁음',
    labelDe: 'Stimmhaft (Dakuten)',
    examples: ['が', 'ざ', 'だ', 'ば', 'ガ', 'ザ'],
    beats: 1,
  },
  {
    id: 'handakuten',
    labelEn: 'Semi-voiced (Handakuten)',
    labelKo: '반탁음',
    labelDe: 'Halbstimmhaft (Handakuten)',
    examples: ['ぱ', 'ぴ', 'ぷ', 'ペ', 'ポ'],
    beats: 1,
  },
  {
    id: 'yoon',
    labelEn: 'Contracted Palatalized (Yōon)',
    labelKo: '요음',
    labelDe: 'Kontrahierte Laute (Yōon)',
    examples: ['きゃ', 'しゃ', 'ちょ', 'ニュ', 'リョ'],
    beats: 1,
  },
  {
    id: 'extended_katakana',
    labelEn: 'Extended Loanword Katakana',
    labelKo: '확장 가타카나',
    labelDe: 'Erweiterte Katakana',
    examples: ['ファ', 'ティ', 'シェ', 'ヴァ', 'ウィ'],
    beats: 1,
  },
  {
    id: 'sokuon',
    labelEn: 'Geminate Stop (Sokuon っ/ッ)',
    labelKo: '촉음 (작은 っ/ッ)',
    labelDe: 'Konsonantenverdopplung (Sokuon)',
    examples: ['っ', 'ッ'],
    beats: 1,
  },
  {
    id: 'choonpu',
    labelEn: 'Prolonged Sound Mark (Chōonpu ー)',
    labelKo: '장음 부호 (ー)',
    labelDe: 'Längungszeichen (Chōonpu)',
    examples: ['ー'],
    beats: 1,
  },
  {
    id: 'moraic_nasal',
    labelEn: 'Moraic Nasal (ん/ン)',
    labelKo: '발음 (ん/ン)',
    labelDe: 'Moraischer Nasal (ん/ン)',
    examples: ['ん', 'ン'],
    beats: 1,
  },
] as const;

const DAKUTEN_REGEX = /[がぎぐげござじずぜぞだぢづでどばびぶべぼガギグゲゴザジズゼゾダヂヅデドバビブベボヴ]/;
const HANDAKUTEN_REGEX = /[ぱぴぷぺぽパピプペポ]/;

/**
 * Classifies a single segmented mora string into its canonical phonological category.
 */
export function getMoraCategory(mora: string): MoraCategory {
  const nfc = mora.normalize('NFC').trim();
  if (!nfc) return 'other';
  if (nfc === 'っ' || nfc === 'ッ') return 'sokuon';
  if (nfc === 'ー') return 'choonpu';
  if (nfc === 'ん' || nfc === 'ン') return 'moraic_nasal';

  const exact = KANA_BY_CHAR[nfc];
  if (exact) {
    if (exact.category === 'yoon_hiragana' || exact.category === 'yoon_katakana') return 'yoon';
    if (
      exact.category === 'extended_katakana_essential' ||
      exact.category === 'extended_katakana_specialized'
    ) {
      return 'extended_katakana';
    }
    if (exact.category === 'modified_hiragana' || exact.category === 'modified_katakana') {
      return HANDAKUTEN_REGEX.test(nfc) ? 'handakuten' : 'dakuten';
    }
    if (exact.category === 'basic_hiragana' || exact.category === 'basic_katakana') {
      return 'seion';
    }
  }

  if (nfc.length >= 2) {
    return /[ァ-ヶ]/.test(nfc) ? 'extended_katakana' : 'yoon';
  }
  if (HANDAKUTEN_REGEX.test(nfc)) return 'handakuten';
  if (DAKUTEN_REGEX.test(nfc)) return 'dakuten';
  return 'other';
}

/**
 * Converts Hiragana characters (U+3041..U+3096) to Katakana (U+30A1..U+30F6).
 * Preserves non-hiragana characters (kanji, katakana, punctuation, ー) untouched.
 */
export function hiraganaToKatakana(input: string): string {
  const nfc = input.normalize('NFC');
  let out = '';
  for (const ch of nfc) {
    const code = ch.charCodeAt(0);
    if (code >= 0x3041 && code <= 0x3096) {
      out += String.fromCharCode(code + 0x60);
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * Converts Katakana characters (U+30A1..U+30F6) to Hiragana (U+3041..U+3096).
 * Preserves non-katakana characters (kanji, hiragana, punctuation, ー) untouched.
 */
export function katakanaToHiragana(input: string): string {
  const nfc = input.normalize('NFC');
  let out = '';
  for (const ch of nfc) {
    const code = ch.charCodeAt(0);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * Deterministic kana-to-Hepburn romaji converter using Foundations' authoritative
 * kana table and mora segmentation (handles yōon, sokuon doubling, chōonpu lengthening,
 * and extended katakana).
 */
export function kanaToRomaji(input: string): string {
  const morae = segmentMorae(input);
  let out = '';

  for (let i = 0; i < morae.length; i++) {
    const m = morae[i];
    if (m === 'っ' || m === 'ッ') {
      const next = morae[i + 1];
      const nextRomaji = next ? KANA_BY_CHAR[next]?.romaji : undefined;
      if (nextRomaji) {
        out += nextRomaji.startsWith('ch') ? 't' : nextRomaji[0];
      }
      continue;
    }
    if (m === 'ー') {
      const lastVowel = out.slice(-1);
      if ('aiueo'.includes(lastVowel)) {
        out += lastVowel;
      }
      continue;
    }
    const unit = KANA_BY_CHAR[m];
    if (unit) {
      out += unit.romaji;
    } else {
      out += m;
    }
  }

  return out;
}
