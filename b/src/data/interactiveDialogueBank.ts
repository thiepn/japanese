import type { InteractiveDialogueScenario } from './supplementaryPractice';
import { BUNSHO_31_DIALOGUES_A1 } from './interactiveDialoguesA1';
import { BUNSHO_31_DIALOGUES_A2 } from './interactiveDialoguesA2';
import { BUNSHO_31_DIALOGUES_B1 } from './interactiveDialoguesB1';
import { INTERACTIVE_DIALOGUES_B2 } from './interactiveDialoguesB2';
import { INTERACTIVE_DIALOGUES_C1 } from './interactiveDialoguesC1';

/**
 * Bunshō 3.1 — 90 Hand-Authored Interactive Dialogue Scenarios (9 per course across all 10 courses A1.1–C1.2).
 * Combined with the 10 preserved Bunshō 3.0 scenarios in supplementaryPractice.ts,
 * yields 100 unique qualifying interactive dialogue scenarios (10 per course).
 */
export const BUNSHO_31_INTERACTIVE_DIALOGUE_SCENARIOS: InteractiveDialogueScenario[] = [
  ...BUNSHO_31_DIALOGUES_A1,
  ...BUNSHO_31_DIALOGUES_A2,
  ...BUNSHO_31_DIALOGUES_B1,
  ...INTERACTIVE_DIALOGUES_B2,
  ...INTERACTIVE_DIALOGUES_C1,
];
