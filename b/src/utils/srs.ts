import {
  CardLearningState,
  GrammarReviewRecord,
  LevelId,
  PersistedAppState,
  ReviewGrade,
  SentenceItem,
  SentenceReviewRecord,
  UiLanguage,
} from '../types/curriculum';
import { scheduleGrammarFsrs } from './fsrs';
import { t3 } from './i18n';

/**
 * Returns local calendar date in YYYY-MM-DD format without UTC timezone shift.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Adds a whole number of calendar days to a YYYY-MM-DD string safely in local time.
 */
export function addDaysToDateString(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0);
  dt.setDate(dt.getDate() + days);
  return getLocalDateString(dt);
}

/**
 * Calculates the next SM-2 based spaced repetition state for a sentence given a ReviewGrade.
 */
export function scheduleSentenceReview(
  existing: SentenceReviewRecord | undefined,
  sentenceId: string,
  grade: ReviewGrade,
  todayStr: string = getLocalDateString(),
  eventId?: string
): SentenceReviewRecord {
  if (eventId && existing?.lastEventId === eventId) {
    return existing;
  }

  const prevReps = existing ? existing.repetitions : 0;
  const prevInterval = existing ? existing.intervalDays : 0;
  const prevEase = existing ? existing.easeFactor : 2.5;
  const prevLapses = existing ? existing.lapses : 0;
  const prevTotal = existing ? existing.totalReviews : 0;
  const firstStudied = existing ? existing.firstStudiedDate : todayStr;
  const history = existing ? [...existing.gradeHistory] : [];

  let repetitions = prevReps;
  let intervalDays = prevInterval;
  let easeFactor = prevEase;
  let lapses = prevLapses;

  if (grade === 'again') {
    repetitions = 0;
    intervalDays = 0; // Due again today
    easeFactor = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
    if (existing) {
      lapses = prevLapses + 1;
    }
  } else if (grade === 'hard') {
    if (prevReps === 0) {
      repetitions = 1;
      intervalDays = 1;
    } else {
      repetitions = prevReps + 1;
      intervalDays = Math.max(1, Math.round(Math.max(1, prevInterval) * 1.2));
    }
    easeFactor = Math.max(1.3, Number((prevEase - 0.15).toFixed(2)));
  } else if (grade === 'good') {
    if (prevReps === 0) {
      repetitions = 1;
      intervalDays = 1;
    } else if (prevReps === 1) {
      repetitions = 2;
      intervalDays = 3;
    } else {
      repetitions = prevReps + 1;
      intervalDays = Math.max(prevInterval + 1, Math.round(prevInterval * prevEase));
    }
    easeFactor = Math.max(1.3, Number(prevEase.toFixed(2)));
  } else if (grade === 'easy') {
    if (prevReps === 0) {
      repetitions = 1;
      intervalDays = 4;
    } else if (prevReps === 1) {
      repetitions = 2;
      intervalDays = 7;
    } else {
      repetitions = prevReps + 1;
      intervalDays = Math.max(prevInterval + 2, Math.round(prevInterval * prevEase * 1.3));
    }
    easeFactor = Math.min(3.2, Number((prevEase + 0.15).toFixed(2)));
  }

  const dueDate = addDaysToDateString(todayStr, intervalDays);

  history.push({
    date: todayStr,
    grade,
    intervalDays,
  });

  return {
    sentenceId,
    repetitions,
    intervalDays,
    easeFactor,
    dueDate,
    lastReviewedDate: todayStr,
    firstStudiedDate: firstStudied,
    totalReviews: prevTotal + 1,
    lapses,
    lastGrade: grade,
    ...(existing?.suspended ? { suspended: true } : {}),
    ...(eventId ? { lastEventId: eventId } : {}),
    gradeHistory: history.slice(-30),
  };
}

/**
 * Independent genuine FSRS-4.5 spaced repetition scheduler for Grammar Academy targets.
 * Preserves legacy Sentence SM-2 scheduler completely unchanged above.
 */
export function scheduleGrammarReview(
  existing: GrammarReviewRecord | undefined,
  grammarId: string,
  grade: ReviewGrade,
  todayStr: string = getLocalDateString(),
  eventId?: string
): GrammarReviewRecord {
  return scheduleGrammarFsrs(existing, grammarId, grade, todayStr, eventId);
}

export function isGrammarDue(
  record: GrammarReviewRecord | undefined,
  todayStr: string = getLocalDateString()
): boolean {
  if (!record || record.suspended) return false;
  return record.dueDate <= todayStr;
}

export function getDueGrammarIds(
  allGrammarIds: string[],
  records: Record<string, GrammarReviewRecord> = {},
  todayStr: string = getLocalDateString()
): string[] {
  return allGrammarIds
    .filter((id) => isGrammarDue(records[id], todayStr))
    .sort((a, b) => {
      const rA = records[a]!;
      const rB = records[b]!;
      if (rA.dueDate !== rB.dueDate) return rA.dueDate.localeCompare(rB.dueDate);
      return rA.intervalDays - rB.intervalDays;
    });
}

export function getOverdueSentenceCount(
  records: Record<string, SentenceReviewRecord>,
  todayStr: string = getLocalDateString()
): number {
  return Object.values(records).filter((r) => !r.suspended && r.dueDate < todayStr).length;
}

export function getOverdueGrammarCount(
  records: Record<string, GrammarReviewRecord> = {},
  todayStr: string = getLocalDateString()
): number {
  return Object.values(records).filter((r) => !r.suspended && r.dueDate < todayStr).length;
}

/**
 * Returns human-friendly interval labels for the 4 grading buttons.
 */
export function getGradeIntervalPreview(
  existing: SentenceReviewRecord | undefined,
  todayStr: string = getLocalDateString(),
  lang: UiLanguage = 'en'
): Record<ReviewGrade, string> {
  const grades: ReviewGrade[] = ['again', 'hard', 'good', 'easy'];
  const result = {} as Record<ReviewGrade, string>;

  for (const g of grades) {
    const simulated = scheduleSentenceReview(existing, 'preview', g, todayStr);
    if (simulated.intervalDays === 0) {
      result[g] = t3(lang, 'Today', '오늘', 'Heute');
    } else if (simulated.intervalDays === 1) {
      result[g] = t3(lang, '1 day', '1일', '1 Tag');
    } else {
      result[g] = t3(
        lang,
        `${simulated.intervalDays} days`,
        `${simulated.intervalDays}일`,
        `${simulated.intervalDays} Tage`
      );
    }
  }

  return result;
}

/**
 * Checks if a card is a "Leech" (repeated lapses or persistently low ease).
 */
export function isLeechRecord(record: SentenceReviewRecord | undefined): boolean {
  if (!record) return false;
  if (record.lapses >= 2) return true;
  if (record.totalReviews >= 3 && record.easeFactor <= 1.75) return true;
  const recentAgainCount = record.gradeHistory.slice(-4).filter((h) => h.grade === 'again').length;
  return recentAgainCount >= 2;
}

/**
 * Distinguishes card learning states.
 */
export function classifyCardState(
  record: SentenceReviewRecord | undefined,
  todayStr: string = getLocalDateString()
): CardLearningState {
  if (!record) {
    return 'unseen';
  }
  if (!record.suspended && record.dueDate <= todayStr) {
    return 'due';
  }
  if (record.lapses >= 2 || record.easeFactor < 1.65 || record.lastGrade === 'again') {
    return 'difficult';
  }
  if (record.repetitions >= 3 && record.intervalDays >= 14) {
    return 'mastered';
  }
  if (record.firstStudiedDate === todayStr && record.totalReviews === 1) {
    return 'new_today';
  }
  if (record.repetitions >= 2 && record.intervalDays >= 3) {
    return 'progressing';
  }
  return 'learning';
}

/**
 * Checks whether a sentence is currently due for spaced-repetition review.
 */
export function isSentenceDue(
  record: SentenceReviewRecord | undefined,
  todayStr: string = getLocalDateString()
): boolean {
  if (!record || record.suspended) return false;
  return record.dueDate <= todayStr;
}

/**
 * Builds the queue of new unseen sentences in curriculum progression order across A1.1–C1.2.
 * Optionally restricts A2–C1 queues to Anchor sentences when anchorOnly is true.
 */
export function getNewSentenceQueue(
  allSentences: SentenceItem[],
  records: Record<string, SentenceReviewRecord>,
  limit: number,
  preferredLevel?: LevelId,
  preferredUnitId?: string,
  anchorOnly?: boolean
): SentenceItem[] {
  const unseen = allSentences.filter((s) => {
    if (records[s.id]) return false;
    if (anchorOnly && s.isAnchor === false) return false;
    return true;
  });

  let filtered = unseen;
  if (preferredUnitId) {
    filtered = unseen.filter((s) => s.unitId === preferredUnitId);
  } else if (preferredLevel) {
    filtered = unseen.filter((s) => s.level === preferredLevel);
    if (filtered.length === 0) {
      filtered = unseen;
    }
  }

  return filtered
    .slice()
    .sort((a, b) => a.order - b.order)
    .slice(0, Math.max(1, limit));
}

/**
 * Builds the queue of sentences currently due for spaced-repetition review,
 * prioritizing overdue & fragile items first and optionally applying a daily review cap.
 */
export function getDueReviewQueue(
  allSentences: SentenceItem[],
  records: Record<string, SentenceReviewRecord>,
  todayStr: string = getLocalDateString(),
  cap?: number
): SentenceItem[] {
  const sorted = allSentences
    .filter((s) => isSentenceDue(records[s.id], todayStr))
    .sort((a, b) => {
      const recA = records[a.id]!;
      const recB = records[b.id]!;
      if (recA.dueDate !== recB.dueDate) {
        return recA.dueDate.localeCompare(recB.dueDate);
      }
      if (recA.intervalDays !== recB.intervalDays) {
        return recA.intervalDays - recB.intervalDays;
      }
      return a.order - b.order;
    });

  if (typeof cap === 'number' && cap > 0 && cap < 999) {
    return sorted.slice(0, cap);
  }
  return sorted;
}

/**
 * Returns all sentences currently flagged as Leeches or Difficult for remedial clinics.
 */
export function getLeechAndDifficultSentences(
  allSentences: SentenceItem[],
  records: Record<string, SentenceReviewRecord>,
  todayStr: string = getLocalDateString()
): SentenceItem[] {
  return allSentences
    .filter((s) => {
      const r = records[s.id];
      if (!r || r.suspended) return false;
      return isLeechRecord(r) || classifyCardState(r, todayStr) === 'difficult';
    })
    .sort((a, b) => {
      const rA = records[a.id]!;
      const rB = records[b.id]!;
      if (rB.lapses !== rA.lapses) return rB.lapses - rA.lapses;
      return rA.easeFactor - rB.easeFactor;
    });
}

export interface ForecastDayItem {
  date: string;
  shortDate: string;
  dayOffset: number;
  dueCount: number;
  overdueIncluded: number;
}

/**
 * Builds a 30-day SRS review forecast starting from todayStr.
 */
export function getThirtyDayForecast(
  records: Record<string, SentenceReviewRecord>,
  todayStr: string = getLocalDateString()
): ForecastDayItem[] {
  const days: ForecastDayItem[] = [];
  const allRecs = Object.values(records);

  for (let offset = 0; offset < 30; offset++) {
    const targetDate = addDaysToDateString(todayStr, offset);
    let dueCount = 0;
    let overdueIncluded = 0;

    for (const rec of allRecs) {
      if (rec.suspended) continue;
      if (offset === 0) {
        if (rec.dueDate <= todayStr) {
          dueCount++;
          if (rec.dueDate < todayStr) {
            overdueIncluded++;
          }
        }
      } else if (rec.dueDate === targetDate) {
        dueCount++;
      }
    }

    days.push({
      date: targetDate,
      shortDate: targetDate.slice(5),
      dayOffset: offset,
      dueCount,
      overdueIncluded,
    });
  }

  return days;
}

/**
 * Calculates current consecutive study streak (in days) from dailyLogs.
 */
export function calculateStudyStreak(
  dailyLogs: PersistedAppState['dailyLogs'],
  todayStr: string = getLocalDateString()
): number {
  let streak = 0;
  let cursor = todayStr;

  const hasActivity = (dateKey: string) => {
    const log = dailyLogs[dateKey];
    if (!log) return false;
    return log.newStudiedCount + log.reviewsCompletedCount + log.practiceCount > 0;
  };

  if (!hasActivity(cursor)) {
    const yesterday = addDaysToDateString(todayStr, -1);
    if (!hasActivity(yesterday)) {
      return 0;
    }
    cursor = yesterday;
  }

  while (hasActivity(cursor)) {
    streak += 1;
    cursor = addDaysToDateString(cursor, -1);
  }

  return streak;
}

export interface WeeklyGoalDaySlot {
  date: string;
  shortLabel: string;
  active: boolean;
  totalActions: number;
}

export interface WeeklyGoalStats {
  activeDaysCount: number;
  weeklyDaysTarget: number;
  weeklyNewCount: number;
  weeklyReviewsCount: number;
  weeklyPracticeCount: number;
  days: WeeklyGoalDaySlot[];
  goalMet: boolean;
}

/**
 * Calculates rolling 7-day study consistency and volume metrics for the Weekly Goal Tracker.
 */
export function getWeeklyGoalStats(
  dailyLogs: PersistedAppState['dailyLogs'],
  weeklyDaysTarget: number = 5,
  todayStr: string = getLocalDateString(),
  lang: UiLanguage = 'en'
): WeeklyGoalStats {
  const days: WeeklyGoalDaySlot[] = [];
  let activeDaysCount = 0;
  let weeklyNewCount = 0;
  let weeklyReviewsCount = 0;
  let weeklyPracticeCount = 0;

  const weekdayLabels =
    lang === 'ko'
      ? ['일', '월', '화', '수', '목', '금', '토']
      : lang === 'de'
        ? ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
        : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 6; i >= 0; i--) {
    const dateKey = addDaysToDateString(todayStr, -i);
    const [y, m, d] = dateKey.split('-').map(Number);
    const dt = new Date(y, m - 1, d, 12, 0, 0);
    const shortLabel = i === 0 ? t3(lang, 'Today', '오늘', 'Heute') : weekdayLabels[dt.getDay()];

    const log = dailyLogs[dateKey];
    const newC = log ? log.newStudiedCount : 0;
    const revC = log ? log.reviewsCompletedCount : 0;
    const pracC = log ? log.practiceCount : 0;
    const totalActions = newC + revC + pracC;
    const active = totalActions > 0;

    if (active) activeDaysCount++;
    weeklyNewCount += newC;
    weeklyReviewsCount += revC;
    weeklyPracticeCount += pracC;

    days.push({
      date: dateKey,
      shortLabel,
      active,
      totalActions,
    });
  }

  const normalizedTarget = Math.max(1, Math.min(7, weeklyDaysTarget || 5));

  return {
    activeDaysCount,
    weeklyDaysTarget: normalizedTarget,
    weeklyNewCount,
    weeklyReviewsCount,
    weeklyPracticeCount,
    days,
    goalMet: activeDaysCount >= normalizedTarget,
  };
}

export interface MilestoneBadge {
  id: string;
  title: string;
  japaneseStamp: string;
  description: string;
  unlocked: boolean;
  progressText: string;
  category: 'streak' | 'curriculum' | 'dialogue' | 'mastery';
}

/**
 * Evaluates learner achievements and unit mastery seals (Hanko stamps) from real persisted state.
 */
export function getMilestoneBadges(
  appState: PersistedAppState,
  allSentences: SentenceItem[],
  todayStr: string = getLocalDateString(),
  lang: UiLanguage = 'en'
): MilestoneBadge[] {
  const studiedIds = Object.keys(appState.records);
  const studiedCount = studiedIds.length;
  const streakDays = calculateStudyStreak(appState.dailyLogs, todayStr);
  const readingAssessmentEntries = Object.entries(appState.readingAssessments || {});
  const passedReadingIds = readingAssessmentEntries
    .filter(([, r]) => Boolean(r.passed))
    .map(([id]) => id);
  const attemptedReadingIds = readingAssessmentEntries
    .filter(([, r]) => Boolean(r.passed) || (r.attempts ?? 0) > 0)
    .map(([id]) => id);
  const passedDialogueOrReadingCount = new Set([
    ...(appState.completedDialogues || []),
    ...passedReadingIds,
  ]).size;
  const totalReadingsDone = new Set([
    ...(appState.completedDialogues || []),
    ...attemptedReadingIds,
  ]).size;
  const grammarStudiedCount = Math.max(
    (appState.completedGrammarIds || []).length,
    Object.keys(appState.grammarRecords || {}).length
  );
  const conjugationCorrect = appState.conjugationStats?.correct || 0;

  const a11All = allSentences.filter((s) => s.level === 'A1.1');
  const a12All = allSentences.filter((s) => s.level === 'A1.2');
  const a11Studied = a11All.filter((s) => Boolean(appState.records[s.id])).length;
  const a12Studied = a12All.filter((s) => Boolean(appState.records[s.id])).length;
  const beyondA1Studied = allSentences.filter(
    (s) => !s.level.startsWith('A1') && Boolean(appState.records[s.id])
  ).length;

  const masteredCount = allSentences.filter(
    (s) => classifyCardState(appState.records[s.id], todayStr) === 'mastered'
  ).length;

  const unitBuckets = new Map<string, { total: number; studied: number }>();
  for (const s of allSentences) {
    const cur = unitBuckets.get(s.unitId) || { total: 0, studied: 0 };
    cur.total += 1;
    if (appState.records[s.id]) cur.studied += 1;
    unitBuckets.set(s.unitId, cur);
  }
  let completedUnitsCount = 0;
  for (const u of unitBuckets.values()) {
    if (u.total > 0 && u.studied >= u.total) {
      completedUnitsCount++;
    }
  }

  return [
    {
      id: 'first-step',
      title: t3(lang, 'First Sentence', '첫 번째 문장', 'Erster Satz'),
      japaneseStamp: '一歩',
      description: t3(
        lang,
        'Study and grade your very first Japanese sentence.',
        '첫 일본어 문장을 학습하고 복습 등급을 기록하세요.',
        'Lerne und bewerte deinen allerersten japanischen Satz.'
      ),
      unlocked: studiedCount >= 1,
      progressText: t3(
        lang,
        `${Math.min(1, studiedCount)} / 1 sentence`,
        `${Math.min(1, studiedCount)} / 1 문장`,
        `${Math.min(1, studiedCount)} / 1 Satz`
      ),
      category: 'curriculum',
    },
    {
      id: 'first-unit',
      title: t3(lang, 'Unit Pioneer', '단원 개척자', 'Einheitspionier'),
      japaneseStamp: '単元',
      description: t3(
        lang,
        'Complete 100% of the authored sentences in any curriculum unit.',
        '어느 한 교육과정 단원의 문장을 100% 학습 완료하세요.',
        'Schließe 100 % der kanonischen Sätze einer beliebigen Einheit ab.'
      ),
      unlocked: completedUnitsCount >= 1,
      progressText: t3(
        lang,
        `${completedUnitsCount} / ${unitBuckets.size} units completed`,
        `${completedUnitsCount} / ${unitBuckets.size} 단원 완료`,
        `${completedUnitsCount} / ${unitBuckets.size} Einheiten`
      ),
      category: 'curriculum',
    },
    {
      id: 'streak-3',
      title: t3(lang, '3-Day Consistency', '3일 연속 학습', '3-Tage-Kontinuität'),
      japaneseStamp: '継続',
      description: t3(
        lang,
        'Maintain a consecutive daily study streak of 3 days.',
        '3일 연속으로 매일 학습 기록을 이어가세요.',
        'Halte eine tägliche Lernserie von 3 Tagen in Folge.'
      ),
      unlocked: streakDays >= 3,
      progressText: t3(
        lang,
        `${streakDays} / 3 day streak`,
        `${streakDays} / 3일 연속`,
        `${streakDays} / 3 Tage Serie`
      ),
      category: 'streak',
    },
    {
      id: 'streak-7',
      title: t3(lang, '7-Day Weekly Rhythm', '7일 주간 리듬', '7-Tage-Wochenrhythmus'),
      japaneseStamp: '習慣',
      description: t3(
        lang,
        'Maintain a full 7-day consecutive Japanese study streak.',
        '일주일(7일) 연속 일본어 학습 흐름을 유지하세요.',
        'Halte eine volle 7-Tage-Serie beim Japanischlernen.'
      ),
      unlocked: streakDays >= 7,
      progressText: t3(
        lang,
        `${streakDays} / 7 day streak`,
        `${streakDays} / 7일 연속`,
        `${streakDays} / 7 Tage Serie`
      ),
      category: 'streak',
    },
    {
      id: 'dialogue-reader-1',
      title: t3(lang, 'Conversation Starter', '독해 첫걸음', 'Leseeinstieg'),
      japaneseStamp: '対話',
      description: t3(
        lang,
        'Read a Reading Academy passage or dialogue and pass its check.',
        '독해 아카데미 지문 또는 회화를 읽고 확인 문제를 통과하세요.',
        'Lies einen Text oder Dialog der Leseakademie und bestehe den Verständnischeck.'
      ),
      unlocked: passedDialogueOrReadingCount >= 1,
      progressText: t3(
        lang,
        `${Math.min(1, passedDialogueOrReadingCount)} / 1 reading`,
        `${Math.min(1, passedDialogueOrReadingCount)} / 1 지문`,
        `${Math.min(1, passedDialogueOrReadingCount)} / 1 Text`
      ),
      category: 'dialogue',
    },
    {
      id: 'dialogue-reader-10',
      title: t3(lang, 'Story Explorer', '이야기 탐험가', 'Textentdecker'),
      japaneseStamp: '物語',
      description: t3(
        lang,
        'Complete 10 dialogues or graded readings.',
        '회화 또는 단계별 독해 지문 10편을 완료하세요.',
        'Schließe 10 Dialoge oder abgestufte Lesetexte ab.'
      ),
      unlocked: totalReadingsDone >= 10,
      progressText: t3(
        lang,
        `${Math.min(10, totalReadingsDone)} / 10 readings`,
        `${Math.min(10, totalReadingsDone)} / 10 지문`,
        `${Math.min(10, totalReadingsDone)} / 10 Texte`
      ),
      category: 'dialogue',
    },
    {
      id: 'grammar-scholar',
      title: t3(lang, 'Grammar Academy Scholar', '문법 아카데미 탐구자', 'Grammatik-Stipendiat'),
      japaneseStamp: '文法',
      description: t3(
        lang,
        'Study or review 10 grammar targets across A1–C1.',
        'A1–C1 문법 항목 10개를 학습하거나 복습하세요.',
        'Lerne oder wiederhole 10 Grammatikziele über A1–C1.'
      ),
      unlocked: grammarStudiedCount >= 10,
      progressText: t3(
        lang,
        `${Math.min(10, grammarStudiedCount)} / 10 grammar targets`,
        `${Math.min(10, grammarStudiedCount)} / 10 문법 항목`,
        `${Math.min(10, grammarStudiedCount)} / 10 Grammatikziele`
      ),
      category: 'mastery',
    },
    {
      id: 'conjugation-dojo',
      title: t3(lang, 'Conjugation Dojo Seal', '활용 도장 인장', 'Siegel des Konjugations-Dojos'),
      japaneseStamp: '活用',
      description: t3(
        lang,
        'Answer 15 verb or adjective conjugation drills accurately.',
        '동사·형용사 활용 연습 문제 15개를 정확히 맞히세요.',
        'Beantworte 15 Verb- oder Adjektiv-Konjugationsübungen korrekt.'
      ),
      unlocked: conjugationCorrect >= 15,
      progressText: t3(
        lang,
        `${Math.min(15, conjugationCorrect)} / 15 correct`,
        `${Math.min(15, conjugationCorrect)} / 15 정답`,
        `${Math.min(15, conjugationCorrect)} / 15 richtig`
      ),
      category: 'mastery',
    },
    {
      id: 'a11-complete',
      title: t3(lang, 'A1.1 Foundation Seal', 'A1.1 기초 인장', 'A1.1-Grundlagensiegel'),
      japaneseStamp: '基礎',
      description: t3(
        lang,
        'Study all 310 sentences across the 10 A1.1 units.',
        'A1.1 10개 단원의 310문장을 모두 학습하세요.',
        'Lerne alle 310 Sätze der 10 A1.1-Einheiten.'
      ),
      unlocked: a11All.length > 0 && a11Studied >= a11All.length,
      progressText: `${a11Studied} / ${a11All.length} A1.1`,
      category: 'curriculum',
    },
    {
      id: 'a12-complete',
      title: t3(lang, 'A1.2 Immersion Seal', 'A1.2 확장 인장', 'A1.2-Aufbausiegel'),
      japaneseStamp: '発展',
      description: t3(
        lang,
        'Study all 310 sentences across the 10 A1.2 units.',
        'A1.2 10개 단원의 310문장을 모두 학습하세요.',
        'Lerne alle 310 Sätze der 10 A1.2-Einheiten.'
      ),
      unlocked: a12All.length > 0 && a12Studied >= a12All.length,
      progressText: `${a12Studied} / ${a12All.length} A1.2`,
      category: 'curriculum',
    },
    {
      id: 'beyond-a1',
      title: t3(lang, 'A2–C1 Frontier', 'A2–C1 도약', 'A2–C1-Aufbruch'),
      japaneseStamp: '飛躍',
      description: t3(
        lang,
        'Study 20 sentences from A2.1 through C1.2 courses.',
        'A2.1부터 C1.2 과정의 문장 20개를 학습하세요.',
        'Lerne 20 Sätze aus den Kursen A2.1 bis C1.2.'
      ),
      unlocked: beyondA1Studied >= 20,
      progressText: `${Math.min(20, beyondA1Studied)} / 20 A2–C1`,
      category: 'curriculum',
    },
    {
      id: 'mastered-25',
      title: t3(lang, 'Long-Term Retention', '장기 기억 숙달', 'Langzeitbeherrschung'),
      japaneseStamp: '熟達',
      description: t3(
        lang,
        'Reach Mastered status (14+ day interval) on 25 sentences.',
        '25문장에서 숙달 상태(복습 간격 14일 이상)에 도달하세요.',
        'Erreiche den Status „Beherrscht“ (14+ Tage Intervall) bei 25 Sätzen.'
      ),
      unlocked: masteredCount >= 25,
      progressText: t3(
        lang,
        `${Math.min(25, masteredCount)} / 25 mastered`,
        `${Math.min(25, masteredCount)} / 25 숙달`,
        `${Math.min(25, masteredCount)} / 25 beherrscht`
      ),
      category: 'mastery',
    },
  ];
}
