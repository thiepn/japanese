/**
 * Bunshō 3.1 — German Sentence Translations Overlay (C1.1: 600 sentences)
 */
import { SENTENCES_GERMAN_C11_PART1 } from './sentencesGermanOverlayC11Part1';
import { SENTENCES_GERMAN_C11_PART2 } from './sentencesGermanOverlayC11Part2';

export const SENTENCES_GERMAN_C11: Record<string, string> = {
  ...SENTENCES_GERMAN_C11_PART1,
  ...SENTENCES_GERMAN_C11_PART2,
};
