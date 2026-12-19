import type { InteractiveDialogueGermanOverlay } from '../utils/localePacks';

export interface CompactInteractiveDialogueDeSeed {
  id: string;
  titleDe: string;
  settingDe: string;
  speakerDe: string;
  openDe: string;
  branchPromptDe: string;
  goodLabelDe: string;
  goodReplyDe: string;
  goodFbDe: string;
  badLabelDe: string;
  badReplyDe: string;
  badFbDe: string;
  producePromptDe: string;
  produceConstraintsDe: string;
  produceModelDe: string;
  produceRubricDe: string[];
}

export function expandInteractiveDialogueDeSeeds(
  seeds: CompactInteractiveDialogueDeSeed[]
): Record<string, InteractiveDialogueGermanOverlay> {
  const out: Record<string, InteractiveDialogueGermanOverlay> = {};
  for (const s of seeds) {
    out[s.id] = {
      titleDe: s.titleDe,
      settingDe: s.settingDe,
      turnsDe: {
        [`${s.id}-t1`]: {
          speakerDe: s.speakerDe,
          partnerDe: s.openDe,
        },
        [`${s.id}-t2`]: {
          speakerDe: 'Du',
          promptDe: s.branchPromptDe,
          branchLabelsDe: {
            [`${s.id}-b1`]: s.goodLabelDe,
            [`${s.id}-b2`]: s.badLabelDe,
          },
          branchRepliesDe: {
            [`${s.id}-b1`]: s.goodReplyDe,
            [`${s.id}-b2`]: s.badReplyDe,
          },
          branchFeedbackDe: {
            [`${s.id}-b1`]: s.goodFbDe,
            [`${s.id}-b2`]: s.badFbDe,
          },
        },
        [`${s.id}-t3`]: {
          speakerDe: 'Du',
          promptDe: s.producePromptDe,
          constraintsDe: s.produceConstraintsDe,
          modelAnswerDe: s.produceModelDe,
          rubricDe: s.produceRubricDe,
        },
      },
    };
  }
  return out;
}
