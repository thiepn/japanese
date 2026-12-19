/**
 * Bunshō 3.1 — Complete German Sentence Translations Overlay
 * Covers all 5,420 canonical sentences across A1.1–C1.2.
 */
import { SENTENCES_GERMAN_A11 } from './sentencesGermanOverlayA11';
import { SENTENCES_GERMAN_A12 } from './sentencesGermanOverlayA12';
import { SENTENCES_GERMAN_A21 } from './sentencesGermanOverlayA21';
import { SENTENCES_GERMAN_A22 } from './sentencesGermanOverlayA22';
import { SENTENCES_GERMAN_B11 } from './sentencesGermanOverlayB11';
import { SENTENCES_GERMAN_B12 } from './sentencesGermanOverlayB12';
import { SENTENCES_GERMAN_B21 } from './sentencesGermanOverlayB21';
import { SENTENCES_GERMAN_B22 } from './sentencesGermanOverlayB22';
import { SENTENCES_GERMAN_C11 } from './sentencesGermanOverlayC11';
import { SENTENCES_GERMAN_C12 } from './sentencesGermanOverlayC12';

export const SENTENCE_GERMAN_OVERLAY: Record<string, string> = {
  ...SENTENCES_GERMAN_A11,
  ...SENTENCES_GERMAN_A12,
  ...SENTENCES_GERMAN_A21,
  ...SENTENCES_GERMAN_A22,
  ...SENTENCES_GERMAN_B11,
  ...SENTENCES_GERMAN_B12,
  ...SENTENCES_GERMAN_B21,
  ...SENTENCES_GERMAN_B22,
  ...SENTENCES_GERMAN_C11,
  ...SENTENCES_GERMAN_C12,
};

export const SENTENCE_GERMAN_OVERLAY_COUNT = Object.keys(SENTENCE_GERMAN_OVERLAY).length;
