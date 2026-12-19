import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES, SENTENCES_BY_UNIT } from '../data/sentences';
import { CURRICULUM_UNITS } from '../data/units';
import { localizeUnit } from '../data/curriculumKoreanOverlay';
import { localizeReadingPassageMeta } from '../data/readingQuizzesKoreanOverlay';
import { PersistedAppState, PracticeFormat } from '../types/curriculum';
import {
  ActivityLaunchConfig,
  AppScreenId,
  LearnSubView,
  PracticeSubView,
  ResumableSessionCheckpoint,
} from './navigation';
import {
  getDueGrammarIds,
  getLeechAndDifficultSentences,
  getLocalDateString,
} from './srs';
import { getCombinedStudyPool, getDueReviewQueueWithMined } from './minedSrs';

export interface DailyPlanItem {
  id: string;
  priority: number;
  kind:
    | 'resume_checkpoint'
    | 'sentence_review'
    | 'grammar_review'
    | 'next_unit'
    | 'active_retrieval'
    | 'weakness_remediation'
    | 'reading_step';
  titleEn: string;
  titleKo: string;
  titleDe: string;
  subtitleEn: string;
  subtitleKo: string;
  subtitleDe: string;
  countLabelEn?: string;
  countLabelKo?: string;
  countLabelDe?: string;
  action:
    | { type: 'launch_study'; config: ActivityLaunchConfig }
    | { type: 'open_screen'; screen: AppScreenId; learnTab?: LearnSubView; practiceSubView?: PracticeSubView; unitId?: string; readingId?: string }
    | { type: 'resume_checkpoint'; checkpoint: ResumableSessionCheckpoint };
}

export interface DailyPlanSummary {
  date: string;
  primaryContinueAction: DailyPlanItem;
  orderedPlan: DailyPlanItem[];
  dueSentencesCount: number;
  dueGrammarCount: number;
  unresolvedMistakesCount: number;
  leechCount: number;
  recommendedUnitId: string;
  resumableCheckpoint: ResumableSessionCheckpoint | null;
}

export function extractLatestCheckpoint(
  appState: PersistedAppState
): ResumableSessionCheckpoint | null {
  const map = appState.sessionCheckpoints;
  if (!map || typeof map !== 'object') return null;
  const list = Object.values(map).filter(
    (item): item is ResumableSessionCheckpoint =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as ResumableSessionCheckpoint).id === 'string' &&
      typeof (item as ResumableSessionCheckpoint).kind === 'string' &&
      typeof (item as ResumableSessionCheckpoint).updatedAt === 'string'
  );
  if (list.length === 0) return null;
  list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return list[0];
}

/**
 * Deterministic local daily learning planner (Bunshō 3.0 §21).
 */
export function buildDailyPlan(
  appState: PersistedAppState,
  todayDate: string = getLocalDateString()
): DailyPlanSummary {
  const focus = appState.settings.academyFocus || {
    sentenceCourse: appState.settings.selectedLevel,
    grammarCourse: appState.settings.selectedLevel,
    readingCourse: appState.settings.selectedLevel,
  };

  const combinedStudyPool = getCombinedStudyPool(appState.minedSentences, true);
  const dueSentences = getDueReviewQueueWithMined(
    appState.records,
    appState.minedSentences,
    todayDate
  );
  const dueGrammarIds = getDueGrammarIds(
    GRAMMAR_ACADEMY_LESSONS.map((g) => g.id),
    appState.grammarRecords || {},
    todayDate
  );
  const leechSentences = getLeechAndDifficultSentences(
    combinedStudyPool,
    appState.records,
    todayDate
  );
  const unresolvedMistakes = (appState.mistakes || []).filter((m) => !m.resolved && !m.dismissed);

  const unitsInSentenceCourse = CURRICULUM_UNITS.filter((u) => u.level === focus.sentenceCourse);
  const recommendedUnitRaw =
    unitsInSentenceCourse.find((u) =>
      (SENTENCES_BY_UNIT[u.id] || []).some((s) => !appState.records[s.id])
    ) ||
    unitsInSentenceCourse[0] ||
    CURRICULUM_UNITS[0];

  const unitEn = localizeUnit(recommendedUnitRaw, 'en');
  const unitKo = localizeUnit(recommendedUnitRaw, 'ko');
  const unitDe = localizeUnit(recommendedUnitRaw, 'de');
  const unitSentences = SENTENCES_BY_UNIT[recommendedUnitRaw.id] || [];
  const unitStudied = unitSentences.filter((s) => Boolean(appState.records[s.id])).length;

  const readingsInCourse = READING_ACADEMY_PASSAGES.filter((r) => r.level === focus.readingCourse);
  const nextReadingRaw =
    readingsInCourse.find((r) => !(appState.readingAssessments || {})[r.id]?.passed) ||
    readingsInCourse[0] ||
    READING_ACADEMY_PASSAGES[0];
  const readingEn = localizeReadingPassageMeta(nextReadingRaw, 'en');
  const readingKo = localizeReadingPassageMeta(nextReadingRaw, 'ko');
  const readingDe = localizeReadingPassageMeta(nextReadingRaw, 'de');

  const resumableCheckpoint = extractLatestCheckpoint(appState);

  const plan: DailyPlanItem[] = [];

  if (resumableCheckpoint) {
    plan.push({
      id: `resume-${resumableCheckpoint.id}`,
      priority: 1,
      kind: 'resume_checkpoint',
      titleEn: `Resume: ${resumableCheckpoint.titleEn}`,
      titleKo: `이어하기: ${resumableCheckpoint.titleKo}`,
      titleDe: `Fortsetzen: ${resumableCheckpoint.titleDe || resumableCheckpoint.titleEn}`,
      subtitleEn: 'Pick up right where you paused without losing progress.',
      subtitleKo: '중단했던 학습 지점에서 바로 이어서 진행합니다.',
      subtitleDe: 'Mache genau dort weiter, wo du pausiert hast, ohne Fortschritt zu verlieren.',
      action: { type: 'resume_checkpoint', checkpoint: resumableCheckpoint },
    });
  }

  if (dueSentences.length > 0) {
    const cappedCount = Math.min(dueSentences.length, appState.settings.dailyReviewCap || 50);
    plan.push({
      id: 'plan-sentence-review',
      priority: 2,
      kind: 'sentence_review',
      titleEn: 'Clear Due Sentence Reviews',
      titleKo: '예정된 문장 복습 완료하기',
      titleDe: 'Fällige Satzwiederholungen abschließen',
      subtitleEn: 'SM-2 spaced repetition keeps studied sentences active.',
      subtitleKo: 'SM-2 간격 반복으로 학습한 문장을 장기 기억에 정착시킵니다.',
      subtitleDe: 'SM-2-Intervallwiederholung hält gelernte Sätze zuverlässig im Langzeitgedächtnis.',
      countLabelEn: `${cappedCount} due`,
      countLabelKo: `${cappedCount}개 대기`,
      countLabelDe: `${cappedCount} fällig`,
      action: {
        type: 'launch_study',
        config: {
          mode: 'daily_review',
          sourceDestination: 'today',
          sourceLabel: 'Today',
          sourceLabelKo: '오늘',
          sourceLabelDe: 'Heute',
        },
      },
    });
  }

  if (dueGrammarIds.length > 0) {
    plan.push({
      id: 'plan-grammar-review',
      priority: 3,
      kind: 'grammar_review',
      titleEn: 'Review Due Grammar Targets',
      titleKo: '예정된 문법 복습하기',
      titleDe: 'Fällige Grammatikziele wiederholen',
      subtitleEn: 'FSRS-4.5 recall queue for activated grammar lessons.',
      subtitleKo: '활성화된 문법 항목을 FSRS-4.5 스케줄에 맞춰 복습합니다.',
      subtitleDe: 'FSRS-4.5-Abrufwarteschlange für aktivierte Grammatiklektionen.',
      countLabelEn: `${dueGrammarIds.length} due`,
      countLabelKo: `${dueGrammarIds.length}개 대기`,
      countLabelDe: `${dueGrammarIds.length} fällig`,
      action: {
        type: 'open_screen',
        screen: 'review',
      },
    });
  }

  plan.push({
    id: `plan-next-unit-${recommendedUnitRaw.id}`,
    priority: 4,
    kind: 'next_unit',
    titleEn: `Unit ${recommendedUnitRaw.unitNumber}: ${unitEn.title}`,
    titleKo: `단원 ${recommendedUnitRaw.unitNumber}: ${unitKo.title}`,
    titleDe: `Lektion ${recommendedUnitRaw.unitNumber}: ${unitDe.title}`,
    subtitleEn: `${recommendedUnitRaw.level} unified lesson — grammar, sentences, reading, and practice.`,
    subtitleKo: `${recommendedUnitRaw.level} 통합 단원 — 문법, 문장, 독해, 능동 연습을 한곳에서 진행합니다.`,
    subtitleDe: `${recommendedUnitRaw.level} integrierte Lektion — Grammatik, Sätze, Lesen und aktives Üben.`,
    countLabelEn: `${unitStudied}/${unitSentences.length} studied`,
    countLabelKo: `${unitStudied}/${unitSentences.length} 학습`,
    countLabelDe: `${unitStudied}/${unitSentences.length} gelernt`,
    action: {
      type: 'open_screen',
      screen: 'unit',
      learnTab: 'unit',
      unitId: recommendedUnitRaw.id,
    },
  });

  // Deterministic active retrieval rotation by day-of-month
  const dayNum = Number(todayDate.slice(-2)) || 1;
  const activeFormats: PracticeFormat[] = [
    'typed_recall',
    'dictation',
    'grammar_cloze',
    'bidirectional_translation',
  ];
  const activeFormat = activeFormats[dayNum % activeFormats.length];
  const activeLabels: Record<
    string,
    { titleEn: string; titleKo: string; titleDe: string; subEn: string; subKo: string; subDe: string }
  > = {
    typed_recall: {
      titleEn: 'Active Typed Japanese Recall',
      titleKo: '일본어 직접 입력 회상 연습',
      titleDe: 'Aktiver japanischer Schreibabruf',
      subEn: `Produce ${focus.sentenceCourse} sentences actively from meaning cues.`,
      subKo: `${focus.sentenceCourse} 의미 단서를 보고 일본어 문장을 직접 입력합니다.`,
      subDe: `Formuliere ${focus.sentenceCourse}-Sätze aktiv aus deutschen Bedeutungshinweisen.`,
    },
    dictation: {
      titleEn: 'Audio-First Japanese Dictation',
      titleKo: '음성 우선 일본어 받아쓰기',
      titleDe: 'Hörbasiertes Japanisch-Diktat',
      subEn: `Listen without transcript and transcribe ${focus.sentenceCourse} Japanese accurately.`,
      subKo: `자막 없이 듣고 ${focus.sentenceCourse} 일본어를 정확하게 받아씁니다.`,
      subDe: `Höre ohne Text und notiere ${focus.sentenceCourse}-Japanisch exakt nach Gehör.`,
    },
    grammar_cloze: {
      titleEn: 'Contextual Grammar Cloze',
      titleKo: '문맥 문법 빈칸 완성',
      titleDe: 'Kontextuelle Grammatik-Lückentexte',
      subEn: `Apply ${focus.grammarCourse} verb forms, connectives, and expressions in context.`,
      subKo: `${focus.grammarCourse} 활용형·접속·문법 표현을 문맥 속에 적용합니다.`,
      subDe: `Wende ${focus.grammarCourse}-Verbformen, Verbindungen und Strukturen im Kontext an.`,
    },
    bidirectional_translation: {
      titleEn: 'Bidirectional Translation Practice',
      titleKo: '양방향 번역 산출 연습',
      titleDe: 'Bidirektionales Übersetzungstraining',
      subEn: `Move actively between Japanese and English across ${focus.sentenceCourse}.`,
      subKo: `${focus.sentenceCourse} 문장을 일본어와 한국어 사이로 능동 전환합니다.`,
      subDe: `Übe ${focus.sentenceCourse}-Sätze aktiv zwischen Japanisch und Deutsch.`,
    },
  };

  const activeMeta = activeLabels[activeFormat];
  plan.push({
    id: `plan-active-${activeFormat}`,
    priority: 5,
    kind: 'active_retrieval',
    titleEn: activeMeta.titleEn,
    titleKo: activeMeta.titleKo,
    titleDe: activeMeta.titleDe,
    subtitleEn: activeMeta.subEn,
    subtitleKo: activeMeta.subKo,
    subtitleDe: activeMeta.subDe,
    action: {
      type: 'launch_study',
      config: {
        mode: 'free_practice',
        level: focus.sentenceCourse,
        unitId: recommendedUnitRaw.id,
        practiceFormat: activeFormat,
        sourceDestination: 'today',
        sourceLabel: 'Today',
        sourceLabelKo: '오늘',
        sourceLabelDe: 'Heute',
      },
    },
  });

  if (unresolvedMistakes.length > 0 || leechSentences.length > 0) {
    const totalWeak = unresolvedMistakes.length + leechSentences.length;
    plan.push({
      id: 'plan-weakness',
      priority: 6,
      kind: 'weakness_remediation',
      titleEn: 'Address Weaknesses & Mistakes',
      titleKo: '취약 항목 및 오답 보강하기',
      titleDe: 'Schwächen & Fehler gezielt beheben',
      subtitleEn: 'Remediate recent mistakes and high-lapse cards in Review.',
      subtitleKo: '복습 공간에서 최근 오답과 반복 취약 문장을 집중 교정합니다.',
      subtitleDe: 'Bearbeite aktuelle Fehler und schwierige Karten im Wiederholungsbereich.',
      countLabelEn: `${totalWeak} items`,
      countLabelKo: `${totalWeak}개 항목`,
      countLabelDe: `${totalWeak} Einträge`,
      action: {
        type: 'open_screen',
        screen: 'review',
      },
    });
  }

  plan.push({
    id: `plan-reading-${nextReadingRaw.id}`,
    priority: 7,
    kind: 'reading_step',
    titleEn: `Read: ${readingEn.title}`,
    titleKo: `독해: ${readingKo.title}`,
    titleDe: `Lesen: ${readingDe.title}`,
    subtitleEn: `${nextReadingRaw.level} · ${nextReadingRaw.estimatedMinutes} min graded passage`,
    subtitleKo: `${nextReadingRaw.level} · 약 ${nextReadingRaw.estimatedMinutes}분 단계별 지문`,
    subtitleDe: `${nextReadingRaw.level} · ca. ${nextReadingRaw.estimatedMinutes} Min. Lesetext`,
    action: {
      type: 'open_screen',
      screen: 'reading',
      learnTab: 'reading',
      readingId: nextReadingRaw.id,
    },
  });

  plan.sort((a, b) => a.priority - b.priority);

  return {
    date: todayDate,
    primaryContinueAction: plan[0],
    orderedPlan: plan.slice(0, 5),
    dueSentencesCount: dueSentences.length,
    dueGrammarCount: dueGrammarIds.length,
    unresolvedMistakesCount: unresolvedMistakes.length,
    leechCount: leechSentences.length,
    recommendedUnitId: recommendedUnitRaw.id,
    resumableCheckpoint,
  };
}
