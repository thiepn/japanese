import type {
  AssistanceFlags,
  EvidenceClass,
  EvidenceKind,
  FSRSRatingName,
  TargetAbility,
} from '../types/learner';
import type { ExerciseFamily } from '../types/study';

export interface ExerciseEvidenceDescriptor {
  evidenceClass: EvidenceClass;
  isMultipleChoice: boolean;
  canAdvanceProduction: boolean;
  defaultScheduledEligible: boolean;
}

/**
 * Explicit structured Exercise Evidence Descriptor Table (V2 — replaces string matching!).
 * Classifies every exercise family honestly: e.g. sentence-cloze is strictly 'recognition'
 * and multiple-choice, NEVER 'production'.
 */
export const EXERCISE_EVIDENCE_DESCRIPTORS: Record<ExerciseFamily, ExerciseEvidenceDescriptor> = {
  'vocab-discover': { evidenceClass: 'exposure', isMultipleChoice: false, canAdvanceProduction: false, defaultScheduledEligible: false },
  'meaning-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'meaning-typed': { evidenceClass: 'active-recall', isMultipleChoice: false, canAdvanceProduction: false, defaultScheduledEligible: true },
  'production-typed': { evidenceClass: 'production', isMultipleChoice: false, canAdvanceProduction: true, defaultScheduledEligible: true },
  'production-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: false },
  'reading-typed': { evidenceClass: 'active-recall', isMultipleChoice: false, canAdvanceProduction: false, defaultScheduledEligible: true },
  'reading-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'listening-mc': { evidenceClass: 'listening', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'listening-dictation': { evidenceClass: 'listening', isMultipleChoice: false, canAdvanceProduction: true, defaultScheduledEligible: true },
  'sentence-cloze-typed': { evidenceClass: 'production', isMultipleChoice: false, canAdvanceProduction: false, defaultScheduledEligible: false },
  'sentence-cloze': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'collocation-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'contrast-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'homophone-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'hanja-bridge-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: false },
  'kanji-meaning-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'kanji-recall-typed': { evidenceClass: 'active-recall', isMultipleChoice: false, canAdvanceProduction: true, defaultScheduledEligible: true },
  'kanji-component-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'kanji-compound-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'kanji-visual-mc': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: true },
  'kanji-context-reading': { evidenceClass: 'active-recall', isMultipleChoice: false, canAdvanceProduction: false, defaultScheduledEligible: true },
  'kanji-handwriting': { evidenceClass: 'handwriting', isMultipleChoice: false, canAdvanceProduction: true, defaultScheduledEligible: true },
  'spoken-self-assess': { evidenceClass: 'production', isMultipleChoice: false, canAdvanceProduction: true, defaultScheduledEligible: true },
  'unseen-compound-inference': { evidenceClass: 'recognition', isMultipleChoice: true, canAdvanceProduction: false, defaultScheduledEligible: false },
};

export function getExerciseEvidenceDescriptor(family: ExerciseFamily): ExerciseEvidenceDescriptor {
  return EXERCISE_EVIDENCE_DESCRIPTORS[family];
}

export interface EvidencePolicyResult {
  evidenceKind: EvidenceKind;
  evidenceClass: EvidenceClass;
  scheduledEligible: boolean;
  eligibleRating: FSRSRatingName | null;
  countsAsIndependent: boolean;
  reasonEn: string;
  reasonKo: string;
}

/**
 * Kotoba V2 Learning Evidence & Assistance Integrity Contract.
 * Enforces:
 * - Explicit structured ExerciseEvidenceDescriptor classification (no suffix hacks).
 * - Passive exposure, discovery, and skipping never advance FSRS schedules.
 * - Multiple-choice / recognition exercises (including sentence-cloze) NEVER advance production targets.
 * - Opening the dictionary/inspect modal during an active card or playing reading audio on a reading
 *   target discloses the answer and invalidates independent recall.
 * - Assisted recall (non-disclosing hint / stroke guide) caps at Hard and NEVER increments independentSuccessDays.
 * - Discover -> First Recall validly enrolls a brand-new target into FSRS (capped at Good), while
 *   same-session re-exposure of an already-scheduled target downgrades to supporting reinforcement.
 */
export function classifyExerciseEvidence(params: {
  family: ExerciseFamily;
  testedAbility: TargetAbility;
  outcome: 'correct' | 'assisted' | 'incorrect' | 'revealed' | 'skipped' | 'uncertain';
  hintDisclosedAnswer: boolean;
  recentRelatedExposure: boolean;
  practiceOnly: boolean;
  requestedRating?: FSRSRatingName;
  assistance?: AssistanceFlags;
  isNewTargetEnrollment?: boolean;
}): EvidencePolicyResult {
  const {
    family,
    testedAbility,
    outcome,
    hintDisclosedAnswer,
    recentRelatedExposure,
    practiceOnly,
    requestedRating,
    assistance,
    isNewTargetEnrollment = false,
  } = params;

  const descriptor = getExerciseEvidenceDescriptor(family);
  const evidenceClass = descriptor.evidenceClass;

  // 1. Practice without rescheduling never mutates FSRS schedules
  if (practiceOnly) {
    return {
      evidenceKind: outcome === 'correct' ? 'supporting' : 'exposure',
      evidenceClass,
      scheduledEligible: false,
      eligibleRating: null,
      countsAsIndependent: false,
      reasonEn: 'Practice-only mode leaves FSRS schedules unchanged.',
      reasonKo: '연습 전용 모드는 FSRS 복습 일정을 변경하지 않습니다.',
    };
  }

  // 2. Discovery / Exposure / Non-schedulable families
  if (!descriptor.defaultScheduledEligible && family === 'vocab-discover') {
    return {
      evidenceKind: 'exposure',
      evidenceClass: 'exposure',
      scheduledEligible: false,
      eligibleRating: null,
      countsAsIndependent: false,
      reasonEn: 'Viewing an entry is exposure only and does not establish retention.',
      reasonKo: '단어 탐색은 단순 노출이며 기억 정착으로 인정되지 않습니다.',
    };
  }

  // Exact source-form context drills are supporting practice. A different
  // natural completion may also be valid, so never modify a due schedule.
  if (family === 'hanja-bridge-mc') return {evidenceKind:outcome==='correct'?'supporting':'exposure',evidenceClass,scheduledEligible:false,eligibleRating:null,countsAsIndependent:false,reasonEn:'Korean Hanja sound is supporting practice, not Japanese meaning evidence.',reasonKo:'한국 한자음은 보조 연습이며 일본어 의미 회상 근거가 아닙니다.'};
  if (family === 'sentence-cloze-typed') return {
    evidenceKind: outcome === 'correct' ? 'supporting' : 'exposure',
    evidenceClass, scheduledEligible:false, eligibleRating:null, countsAsIndependent:false,
    reasonEn:'Context reconstruction is supporting practice only.',
    reasonKo:'문맥 복원은 보조 연습으로만 기록됩니다.',
  };
  // 3. Skipped without attempting retrieval -> no rating
  if (outcome === 'skipped' || outcome === 'uncertain') {
    return {
      evidenceKind: 'exposure',
      evidenceClass,
      scheduledEligible: false,
      eligibleRating: null,
      countsAsIndependent: false,
      reasonEn: 'Skipped or unresolved responses do not alter FSRS schedules.',
      reasonKo: '건너뛰었거나 보류된 응답은 FSRS 일정을 변경하지 않습니다.',
    };
  }

  // 4. Recognition / Multiple-Choice (including sentence-cloze) must NEVER advance production targets
  const isProductionTarget = testedAbility === 'vocab-production' || testedAbility === 'kanji-recall';
  if (isProductionTarget && !descriptor.canAdvanceProduction) {
    return {
      evidenceKind: outcome === 'correct' ? 'supporting' : 'exposure',
      evidenceClass,
      scheduledEligible: false,
      eligibleRating: null,
      countsAsIndependent: false,
      reasonEn: 'Recognition or multiple-choice prompts cannot advance an independent production target.',
      reasonKo: '인식·객관식 문항은 독립 산출(Production) 목표를 진전시킬 수 없습니다.',
    };
  }

  // 5. Answer-leaking assistance during an active card (dictionary lookup, audio on reading card, answer reveal)
  const audioLeakedReading =
    Boolean(assistance?.playedReadingAudio) &&
    (testedAbility === 'vocab-reading' || testedAbility === 'kanji-context-reading');
  const dictionaryLeakedAnswer = Boolean(assistance?.openedDictionary);
  const answerDisclosed =
    hintDisclosedAnswer ||
    Boolean(assistance?.disclosedAnswer) ||
    Boolean(assistance?.revealedAnswer) ||
    dictionaryLeakedAnswer ||
    audioLeakedReading;

  if (answerDisclosed) {
    const specificEn = dictionaryLeakedAnswer
      ? 'Dictionary inspection during an active card disclosed the answer; recorded as Again.'
      : audioLeakedReading
        ? 'Playing pronunciation audio on a reading prompt disclosed the reading; recorded as Again.'
        : 'Answer-disclosing hint or reveal used; recorded as Again for honest re-scheduling.';
    const specificKo = dictionaryLeakedAnswer
      ? '활성 카드 중 사전 상세 보기를 열어 정답이 노출되었으므로 Again으로 기록됩니다.'
      : audioLeakedReading
        ? '독음 평가 중 발음 오디오를 재생하여 독음이 노출되었으므로 Again으로 기록됩니다.'
        : '정답이 공개된 힌트 또는 정답 보기를 사용했으므로 정직한 재복습을 위해 Again으로 기록됩니다.';
    return {
      evidenceKind: 'direct',
      evidenceClass,
      scheduledEligible: true,
      eligibleRating: 'Again',
      countsAsIndependent: false,
      reasonEn: specificEn,
      reasonKo: specificKo,
    };
  }

  // 6. Failed or revealed scheduled recall -> strictly Again (Hard MUST NOT conceal failure)
  if (outcome === 'incorrect' || outcome === 'revealed') {
    return {
      evidenceKind: 'direct',
      evidenceClass,
      scheduledEligible: true,
      eligibleRating: 'Again',
      countsAsIndependent: false,
      reasonEn: 'Missed or revealed scheduled recall is recorded as Again.',
      reasonKo: '틀렸거나 정답을 확인한 회상은 Again으로 기록됩니다.',
    };
  }

  // 7. Same-session answer leakage for ALREADY-enrolled items -> immediate reinforcement only.
  //    Crucial V2 fix: brand-new lesson enrollment after vocab-discover (isNewTargetEnrollment=true)
  //    IS allowed to enroll into FSRS cleanly (capped at Good)!
  if (recentRelatedExposure && !isNewTargetEnrollment && outcome === 'correct') {
    return {
      evidenceKind: 'supporting',
      evidenceClass,
      scheduledEligible: false,
      eligibleRating: null,
      countsAsIndependent: false,
      reasonEn: 'Immediate reinforcement after earlier exposure in the same session; FSRS schedule preserved.',
      reasonKo: '같은 세션에서 이미 노출된 항목이므로 즉시 강화 증거로만 기록하고 일정은 유지합니다.',
    };
  }

  // 8. Assisted (non-disclosing hint or stroke guide) -> Hard at best, NEVER countsAsIndependent
  const nonDisclosingAssistance =
    outcome === 'assisted' || Boolean(assistance?.usedHint) || Boolean(assistance?.showedStrokeGuide);
  if (nonDisclosingAssistance) {
    const rating: FSRSRatingName = requestedRating === 'Again' ? 'Again' : 'Hard';
    return {
      evidenceKind: 'direct',
      evidenceClass,
      scheduledEligible: true,
      eligibleRating: rating,
      countsAsIndependent: false,
      reasonEn: 'Assisted recall recorded as Hard (does not increment independent retention days).',
      reasonKo: '보조 힌트를 사용한 회상은 Hard로 기록되며 독립 기억 정착 일수에는 포함되지 않습니다.',
    };
  }

  // 9. Valid independent direct retrieval
  let finalRating: FSRSRatingName = requestedRating || 'Good';
  if ((descriptor.isMultipleChoice || isNewTargetEnrollment) && finalRating === 'Easy') {
    finalRating = 'Good';
  }

  return {
    evidenceKind: 'direct',
    evidenceClass,
    scheduledEligible: true,
    eligibleRating: finalRating,
    countsAsIndependent: true,
    reasonEn: isNewTargetEnrollment
      ? 'Initial independent recall enrolled this target into FSRS.'
      : 'Independent retrieval recorded as direct FSRS evidence.',
    reasonKo: isNewTargetEnrollment
      ? '첫 독립 회상에 성공하여 FSRS 복습 일정에 정식 등록되었습니다.'
      : '독립 회상이 직접 FSRS 증거로 기록되었습니다.',
  };
}

/**
 * Computes canonical deterministic MemoryTarget ID so switching UI language (EN <-> KO)
 * or learning profile NEVER duplicates or resets FSRS memory history.
 */
export function buildMemoryTargetId(
  entityType: 'lexeme' | 'kanji',
  entityId: string,
  ability: TargetAbility,
  senseIndex = 0
): string {
  if (entityType === 'kanji') {
    return `mt:${entityId}:${ability}`;
  }
  return `mt:${entityId}:s${senseIndex}:${ability}`;
}
