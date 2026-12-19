/**
 * Bunshō 3.1 — German Sentence Translations Overlay (B2.1: 750 sentences)
 */
import { SENTENCES_GERMAN_B21_PART1 } from './sentencesGermanOverlayB21Part1';
import { SENTENCES_GERMAN_B21_PART2 } from './sentencesGermanOverlayB21Part2';

export const SENTENCES_GERMAN_B21: Record<string, string> = {
  ...SENTENCES_GERMAN_B21_PART1,
  ...SENTENCES_GERMAN_B21_PART2,
};
