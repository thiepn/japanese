/**
 * Bunshō 3.1 — German Sentence Translations Overlay (B2.2: 750 sentences)
 */
import { SENTENCES_GERMAN_B22_PART1 } from './sentencesGermanOverlayB22Part1';
import { SENTENCES_GERMAN_B22_PART2 } from './sentencesGermanOverlayB22Part2';

export const SENTENCES_GERMAN_B22: Record<string, string> = {
  ...SENTENCES_GERMAN_B22_PART1,
  ...SENTENCES_GERMAN_B22_PART2,
};
