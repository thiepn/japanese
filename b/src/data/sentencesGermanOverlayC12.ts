/**
 * Bunshō 3.1 — German Sentence Translations Overlay (C1.2: 600 sentences)
 */
import { SENTENCES_GERMAN_C12_PART1 } from './sentencesGermanOverlayC12Part1';
import { SENTENCES_GERMAN_C12_PART2 } from './sentencesGermanOverlayC12Part2';

export const SENTENCES_GERMAN_C12: Record<string, string> = {
  ...SENTENCES_GERMAN_C12_PART1,
  ...SENTENCES_GERMAN_C12_PART2,
};
