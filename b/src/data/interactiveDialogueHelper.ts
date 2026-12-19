import type { LevelId } from '../types/curriculum';
import type { InteractiveDialogueScenario } from './supplementaryPractice';

export interface CompactDialogueSeed {
  id: string;
  level: LevelId;
  unitId: string;
  titleEn: string;
  titleKo: string;
  titleJa: string;
  settingEn: string;
  settingKo: string;
  register: 'polite' | 'plain' | 'formal' | 'keigo' | 'academic';
  targetIds: string[];
  partner: [string, string, string];
  open: [string, string, string];
  branchPrompt: [string, string];
  goodBranch: {
    ja: string;
    en: string;
    ko: string;
    replyJa: string;
    replyEn: string;
    replyKo: string;
    fbEn: string;
    fbKo: string;
  };
  badBranch: {
    ja: string;
    en: string;
    ko: string;
    kind: 'awkward_register' | 'off_context';
    replyJa: string;
    replyEn: string;
    replyKo: string;
    fbEn: string;
    fbKo: string;
  };
  produce: {
    promptEn: string;
    promptKo: string;
    constraintsEn: string;
    constraintsKo: string;
    expectedAnswers: string[];
    modelJa: string;
    modelEn: string;
    modelKo: string;
    rubricEn: string[];
    rubricKo: string[];
  };
}

export function expandDialogueSeed(s: CompactDialogueSeed): InteractiveDialogueScenario {
  const [pJa, pEn, pKo] = s.partner;
  return {
    id: s.id,
    level: s.level,
    unitId: s.unitId,
    titleEn: s.titleEn,
    titleKo: s.titleKo,
    titleJa: s.titleJa,
    settingEn: s.settingEn,
    settingKo: s.settingKo,
    register: s.register,
    targetIds: s.targetIds,
    turns: [
      {
        id: `${s.id}-t1`,
        speakerJa: pJa,
        speakerEn: pEn,
        speakerKo: pKo,
        role: 'partner',
        japanese: s.open[0],
        english: s.open[1],
        korean: s.open[2],
      },
      {
        id: `${s.id}-t2`,
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_branch',
        japanese: s.goodBranch.ja,
        english: s.goodBranch.en,
        korean: s.goodBranch.ko,
        branchPromptEn: s.branchPrompt[0],
        branchPromptKo: s.branchPrompt[1],
        branches: [
          {
            id: `${s.id}-b1`,
            labelJa: s.goodBranch.ja,
            labelEn: s.goodBranch.en,
            labelKo: s.goodBranch.ko,
            appropriateness: 'natural',
            replySpeakerJa: pJa,
            replyJa: s.goodBranch.replyJa,
            replyEn: s.goodBranch.replyEn,
            replyKo: s.goodBranch.replyKo,
            feedbackEn: s.goodBranch.fbEn,
            feedbackKo: s.goodBranch.fbKo,
          },
          {
            id: `${s.id}-b2`,
            labelJa: s.badBranch.ja,
            labelEn: s.badBranch.en,
            labelKo: s.badBranch.ko,
            appropriateness: s.badBranch.kind,
            replySpeakerJa: pJa,
            replyJa: s.badBranch.replyJa,
            replyEn: s.badBranch.replyEn,
            replyKo: s.badBranch.replyKo,
            feedbackEn: s.badBranch.fbEn,
            feedbackKo: s.badBranch.fbKo,
          },
        ],
      },
      {
        id: `${s.id}-t3`,
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: s.produce.modelJa,
        english: s.produce.modelEn,
        korean: s.produce.modelKo,
        productionPromptEn: s.produce.promptEn,
        productionPromptKo: s.produce.promptKo,
        constraintsEn: s.produce.constraintsEn,
        constraintsKo: s.produce.constraintsKo,
        expectedAnswers: s.produce.expectedAnswers,
        modelAnswerJa: s.produce.modelJa,
        modelAnswerEn: s.produce.modelEn,
        modelAnswerKo: s.produce.modelKo,
        rubricEn: s.produce.rubricEn,
        rubricKo: s.produce.rubricKo,
      },
    ],
    provenance: 'bunsho_31_supplementary',
  };
}
