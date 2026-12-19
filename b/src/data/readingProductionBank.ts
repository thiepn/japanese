import type { ReadingProductionPrompt } from './supplementaryPractice';
import { READING_PRODUCTION_A1_A2 } from './readingProductionA1A2';
import { READING_PRODUCTION_B1 } from './readingProductionB1';
import { READING_PRODUCTION_B2 } from './readingProductionB2';
import { READING_PRODUCTION_C1 } from './readingProductionC1';

/**
 * Bunshō 3.1 — Complete Persisted Passage-Specific Reading Production Bank (260/260 canonical readings).
 * Replaces Bunshō 3.0 runtime title-substitution templates and `.slice(0, 28)` mechanical fragments.
 */
export const READING_PRODUCTION_BANK: Record<string, ReadingProductionPrompt> = {
  ...READING_PRODUCTION_A1_A2,
  ...READING_PRODUCTION_B1,
  ...READING_PRODUCTION_B2,
  ...READING_PRODUCTION_C1,
};

export const READING_PRODUCTION_LIST: ReadingProductionPrompt[] = Object.values(
  READING_PRODUCTION_BANK
);
