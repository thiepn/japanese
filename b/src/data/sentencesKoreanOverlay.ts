import { SENTENCE_KOREAN_OVERLAY_A11_PART1 } from './sentencesKoreanOverlayA11Part1';
import { SENTENCE_KOREAN_OVERLAY_A11_PART2 } from './sentencesKoreanOverlayA11Part2';
import { SENTENCE_KOREAN_OVERLAY_A12_PART1 } from './sentencesKoreanOverlayA12Part1';
import { SENTENCE_KOREAN_OVERLAY_A12_PART2 } from './sentencesKoreanOverlayA12Part2';
import { SENTENCE_KOREAN_OVERLAY_A21 } from './sentencesKoreanOverlayA21';
import { SENTENCE_KOREAN_OVERLAY_A22 } from './sentencesKoreanOverlayA22';
import { SENTENCE_KOREAN_OVERLAY_B11 } from './sentencesKoreanOverlayB11';
import { SENTENCE_KOREAN_OVERLAY_B12 } from './sentencesKoreanOverlayB12';
import { SENTENCE_KOREAN_OVERLAY_B2 } from './sentencesKoreanOverlayB2';
import { SENTENCE_KOREAN_OVERLAY_C1 } from './sentencesKoreanOverlayC1';

/**
 * Additive Korean translation overlay for all 1,128 preserved core sentences that
 * originally shipped without inline Korean translations (A1.1 310, A1.2 310,
 * A2.1 72, A2.2 72, B1.1 72, B1.2 72, B2.1 60, B2.2 60, C1.1 50, C1.2 50).
 *
 * Keyed strictly by immutable sentence ID. Attached additively in `sentences.ts`
 * only when `seed.korean` is absent or blank, preserving all 4,292 existing
 * Korean translations and keeping Japanese text, furigana, and IDs untouched.
 */
export const SENTENCE_KOREAN_OVERLAY: Record<string, string> = {
  ...SENTENCE_KOREAN_OVERLAY_A11_PART1,
  ...SENTENCE_KOREAN_OVERLAY_A11_PART2,
  ...SENTENCE_KOREAN_OVERLAY_A12_PART1,
  ...SENTENCE_KOREAN_OVERLAY_A12_PART2,
  ...SENTENCE_KOREAN_OVERLAY_A21,
  ...SENTENCE_KOREAN_OVERLAY_A22,
  ...SENTENCE_KOREAN_OVERLAY_B11,
  ...SENTENCE_KOREAN_OVERLAY_B12,
  ...SENTENCE_KOREAN_OVERLAY_B2,
  ...SENTENCE_KOREAN_OVERLAY_C1,
};

export const SENTENCE_KOREAN_OVERLAY_COUNT = Object.keys(SENTENCE_KOREAN_OVERLAY).length;
