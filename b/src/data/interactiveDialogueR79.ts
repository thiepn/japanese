import data from './interactiveDialoguesR79.json';
import type { InteractiveDialogueScenario } from './supplementaryPractice';
import type { InteractiveDialogueGermanOverlay } from '../utils/localePacks';

const authored = data as unknown as {scenario:InteractiveDialogueScenario;de:InteractiveDialogueGermanOverlay}[];
export const R79_GUIDED_DIALOGUES = authored.map(x=>x.scenario);
export const R79_GUIDED_DIALOGUES_DE = Object.fromEntries(authored.map(x=>[x.scenario.id,x.de]));
