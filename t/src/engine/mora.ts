import { KANA_BY_CHAR } from '../data/kanaInventory';

const SMALL_COMBINING_KANA = new Set([
  'ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゎ',
  'ャ', 'ュ', 'ョ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ', 'ヮ',
]);

const IGNORED_PUNCTUATION = new Set([
  ' ', '　', '、', '。', '！', '？', '!', '?', '「', '」', '『', '』',
  '（', '）', '(', ')', '・', '…', '〜', '~', ',', '.', '：', ':', '/', '¥',
]);

/**
 * Segments a Japanese kana string into accurate rhythmic morae.
 *
 * Rules implemented:
 * - Contracted combinations (e.g. きゃ, シャ, ファ, ティ, シェ, ヴァ) = 1 mora
 * - Uncontracted sequences (e.g. きや, しゆ) = 2 morae
 * - Small っ / ッ (sokuon / consonant gemination) = 1 independent mora
 * - Prolonged sound mark ー (chōonpu) = 1 independent mora
 * - Final nasal ん / ン = 1 independent mora
 * - Punctuation & spaces are excluded from rhythmic mora count
 */
export function segmentMorae(input: string): string[] {
  const nfc = input.normalize('NFC');
  const chars = Array.from(nfc);
  const morae: string[] = [];

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (IGNORED_PUNCTUATION.has(ch)) continue;

    if (SMALL_COMBINING_KANA.has(ch) && morae.length > 0) {
      // Combine small yōon or small vowel kana with the preceding base kana into 1 mora
      morae[morae.length - 1] += ch;
    } else {
      morae.push(ch);
    }
  }

  return morae;
}

/** Returns accurate Japanese mora count (NOT raw Unicode character length). */
export function countMorae(input: string): number {
  return segmentMorae(input).length;
}

/** Maps a Japanese kana string into the unique canonical KanaIdentity IDs it contains. */
export function extractTargetKanaIds(kana: string): string[] {
  const morae = segmentMorae(kana);
  const ids = new Set<string>();
  for (const m of morae) {
    const exact = KANA_BY_CHAR[m];
    if (exact) {
      ids.add(exact.id);
      if (exact.constituentIds) {
        // Also keep main base character reference when useful
      }
      continue;
    }
    // Fallback to individual characters for non-listed small combinations
    for (const ch of Array.from(m)) {
      const single = KANA_BY_CHAR[ch];
      if (single) ids.add(single.id);
    }
  }
  return Array.from(ids);
}
