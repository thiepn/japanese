import type { CEFRLevel, ContentManifest } from '../types/content';
import type {
  AssessmentRecord,
  ConfusionRecord,
  EcosystemProgressSummary,
  ExerciseAttempt,
  KnowledgeState,
  LearnerPreferences,
  LessonProgressRecord,
  MemoryTarget,
  ReviewEvent,
  StudySessionCheckpoint,
  TargetAbility,
} from '../types/learner';
import { estimateRetrievability, getKnowledgeState, isTargetDue, isTargetOverdue, toLocalDateString } from './fsrsEngine';
import { LEARNER_SCHEMA_VERSION } from './backup';

export interface HonestAnalyticsSummary {
  vocabIntroducedCount: number;
  vocabRecognizedCount: number;
  vocabProductiveCount: number;
  vocabReadingCount: number;
  vocabListeningCount: number;
  vocabEstablishedCount: number;
  kanjiIntroducedCount: number;
  kanjiMeaningCount: number;
  kanjiRecognizedCount: number;
  kanjiHandwritingCount: number;
  kanjiEstablishedCount: number;
  stateBreakdownVocab: Record<KnowledgeState, number>;
  stateBreakdownKanji: Record<KnowledgeState, number>;
  dueVocabCount: number;
  dueKanjiCount: number;
  overdueCount: number;
  averageEstimatedRetrievability: number | null;
  observedAccuracy30d: number | null;
  observedReviewCount30d: number;
  activeStudyMinutes14d: number;
  activeDays14d: number;
  dailyActivity14d: { date: string; reviews: number; minutes: number }[];
  weakestAbilities: { ability: TargetAbility; accuracy: number; sampleSize: number }[];
  topConfusions: ConfusionRecord[];
  lessonsCompletedCount: number;
}

/**
 * Derives honest, non-fabricated learner analytics strictly from recorded activity (§85).
 * Separates observed test performance from FSRS estimates, and preserves explicit denominators.
 */
export function computeHonestAnalytics(params: {
  targets: MemoryTarget[];
  reviewEvents: ReviewEvent[];
  attempts: ExerciseAttempt[];
  confusions: ConfusionRecord[];
  sessions: StudySessionCheckpoint[];
  lessonProgress: LessonProgressRecord[];
  now?: Date;
}): HonestAnalyticsSummary {
  const { targets, reviewEvents, attempts, confusions, sessions, lessonProgress } = params;
  const now = params.now || new Date();

  const vocabEntities = new Set<string>();
  const vocabRecognized = new Set<string>();
  const vocabProductive = new Set<string>();
  const vocabReading = new Set<string>();
  const vocabListening = new Set<string>();
  const vocabEstablished = new Set<string>();

  const kanjiEntities = new Set<string>();
  const kanjiMeaning = new Set<string>();
  const kanjiRecognized = new Set<string>();
  const kanjiHandwriting = new Set<string>();
  const kanjiEstablished = new Set<string>();

  const blankStates = (): Record<KnowledgeState, number> => ({
    unseen: 0,
    encountered: 0,
    introduced: 0,
    learning: 0,
    reviewing: 0,
    established: 0,
    maintenance: 0,
    relearning: 0,
    suspended: 0,
  });

  const stateBreakdownVocab = blankStates();
  const stateBreakdownKanji = blankStates();

  let dueVocabCount = 0;
  let dueKanjiCount = 0;
  let overdueCount = 0;
  let rSum = 0;
  let rCount = 0;

  for (const t of targets) {
    const st = getKnowledgeState(t, now);
    const estR = estimateRetrievability(t, now);
    if (estR !== null && !t.suspended) {
      rSum += estR;
      rCount++;
    }
    if (isTargetDue(t, now)) {
      if (t.entityType === 'lexeme') dueVocabCount++;
      else dueKanjiCount++;
    }
    if (isTargetOverdue(t, now)) overdueCount++;

    if (t.entityType === 'lexeme') {
      stateBreakdownVocab[st]++;
      vocabEntities.add(t.entityId);
      if (t.directSuccessCount > 0) {
        if (t.ability === 'vocab-meaning') vocabRecognized.add(t.entityId);
        if (t.ability === 'vocab-production') vocabProductive.add(t.entityId);
        if (t.ability === 'vocab-reading') vocabReading.add(t.entityId);
        if (t.ability === 'vocab-listening') vocabListening.add(t.entityId);
      }
      if (st === 'established' || st === 'maintenance') {
        vocabEstablished.add(t.entityId);
      }
    } else {
      stateBreakdownKanji[st]++;
      kanjiEntities.add(t.entityId);
      if (t.directSuccessCount > 0) {
        if (t.ability === 'kanji-meaning') kanjiMeaning.add(t.entityId);
        if (t.ability === 'kanji-recognition') kanjiRecognized.add(t.entityId);
        if (t.ability === 'kanji-handwriting') kanjiHandwriting.add(t.entityId);
      }
      if (st === 'established' || st === 'maintenance') {
        kanjiEstablished.add(t.entityId);
      }
    }
  }

  // 30-day observed consequential review accuracy (ignoring undone events)
  const cutoff30 = now.getTime() - 30 * 86400000;
  const activeEvents30 = reviewEvents.filter(
    (e) => !e.undoneByEventId && !e.isUndoOfEventId && new Date(e.timestamp).getTime() >= cutoff30
  );
  const success30 = activeEvents30.filter((e) => e.rating !== 'Again').length;
  const observedAccuracy30d =
    activeEvents30.length > 0 ? Math.round((success30 / activeEvents30.length) * 100) : null;

  // 14-day daily activity & study time (active session time only, excludes idle time)
  const dailyMap = new Map<string, { reviews: number; minutes: number }>();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dailyMap.set(toLocalDateString(d), { reviews: 0, minutes: 0 });
  }
  for (const ev of reviewEvents) {
    if (ev.undoneByEventId || ev.isUndoOfEventId) continue;
    const bucket = dailyMap.get(ev.localDate);
    if (bucket) bucket.reviews++;
  }
  for (const s of sessions) {
    const dStr = toLocalDateString(new Date(s.startedAt));
    const bucket = dailyMap.get(dStr);
    if (bucket) {
      bucket.minutes += Math.round((s.activeTimeMs || 0) / 60000);
    }
  }

  const dailyActivity14d = Array.from(dailyMap.entries()).map(([date, val]) => ({
    date,
    reviews: val.reviews,
    minutes: val.minutes,
  }));

  const activeStudyMinutes14d = dailyActivity14d.reduce((acc, d) => acc + d.minutes, 0);
  const activeDays14d = dailyActivity14d.filter((d) => d.reviews > 0 || d.minutes > 0).length;

  // Modality-specific weakness analysis from direct attempts
  const byAbility = new Map<TargetAbility, { ok: number; total: number }>();
  for (const a of attempts) {
    if (a.evidenceKind !== 'direct' || a.outcome === 'skipped' || a.outcome === 'uncertain') continue;
    const rec = byAbility.get(a.testedAbility) || { ok: 0, total: 0 };
    rec.total++;
    if (a.outcome === 'correct') rec.ok++;
    byAbility.set(a.testedAbility, rec);
  }
  const weakestAbilities = Array.from(byAbility.entries())
    .filter(([, v]) => v.total >= 2)
    .map(([ability, v]) => ({
      ability,
      accuracy: Math.round((v.ok / v.total) * 100),
      sampleSize: v.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);

  const topConfusions = [...confusions]
    .filter((c) => c.occurrences > c.resolvedCount)
    .sort((a, b) => b.occurrences - a.occurrences)
    .slice(0, 12);

  return {
    vocabIntroducedCount: vocabEntities.size,
    vocabRecognizedCount: vocabRecognized.size,
    vocabProductiveCount: vocabProductive.size,
    vocabReadingCount: vocabReading.size,
    vocabListeningCount: vocabListening.size,
    vocabEstablishedCount: vocabEstablished.size,
    kanjiIntroducedCount: kanjiEntities.size,
    kanjiMeaningCount: kanjiMeaning.size,
    kanjiRecognizedCount: kanjiRecognized.size,
    kanjiHandwritingCount: kanjiHandwriting.size,
    kanjiEstablishedCount: kanjiEstablished.size,
    stateBreakdownVocab,
    stateBreakdownKanji,
    dueVocabCount,
    dueKanjiCount,
    overdueCount,
    averageEstimatedRetrievability: rCount > 0 ? Math.round((rSum / rCount) * 100) : null,
    observedAccuracy30d,
    observedReviewCount30d: activeEvents30.length,
    activeStudyMinutes14d,
    activeDays14d,
    dailyActivity14d,
    weakestAbilities,
    topConfusions,
    lessonsCompletedCount: lessonProgress.filter((l) => l.status === 'completed').length,
  };
}

/**
 * Future THIEPN Account Progress-Summary Contract (§132).
 * Purely local interface; performs zero network calls or external synchronization.
 */
export function buildEcosystemProgressSummary(params: {
  manifest: ContentManifest | null;
  preferences: LearnerPreferences;
  analytics: HonestAnalyticsSummary;
  assessments: AssessmentRecord[];
  recommendedRoute: string;
  recommendedLabel: string;
}): EcosystemProgressSummary {
  const { manifest, analytics, assessments, recommendedRoute, recommendedLabel } = params;
  const totals = manifest?.counts.curatedByLevel || { A1: 800, A2: 1200, B1: 2000, B2: 3000, C1: 4000 };
  const emptyLvl = (lvl: CEFRLevel) => ({ introduced: 0, established: 0, total: totals[lvl] });

  const activeMinutesByDate: Record<string, number> = {};
  const reviewCountByDate: Record<string, number> = {};
  for (const d of analytics.dailyActivity14d) {
    if (d.minutes > 0) activeMinutesByDate[d.date] = d.minutes;
    if (d.reviews > 0) reviewCountByDate[d.date] = d.reviews;
  }

  return {
    appId: 'kotoba',
    summarySchemaVersion: '2.0.0',
    contentVersion: manifest?.contentVersion || '2026.12.2',
    learnerSchemaVersion: LEARNER_SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    vocabularyCoverage: {
      A1: emptyLvl('A1'),
      A2: emptyLvl('A2'),
      B1: emptyLvl('B1'),
      B2: emptyLvl('B2'),
      C1: emptyLvl('C1'),
    },
    establishedCriteriaDescription:
      'Requires >= 2 independent successful retrievals across >= 2 distinct calendar days, >= 7 days delayed retrieval interval, and FSRS stability >= 7 days.',
    establishedVocabularyCount: analytics.vocabEstablishedCount,
    establishedKanjiCount: analytics.kanjiEstablishedCount,
    dueReviewCount: analytics.dueVocabCount + analytics.dueKanjiCount,
    overdueReviewCount: analytics.overdueCount,
    activeMinutesByDate,
    reviewCountByDate,
    recentAssessments: assessments.slice(-5).map((a) => ({
      scope: a.scope,
      targetLabel: a.targetLabel,
      scoreRatio: a.sampleSize > 0 ? Number((a.firstAttemptCorrect / a.sampleSize).toFixed(3)) : 0,
      sampleSize: a.sampleSize,
      timestamp: a.timestamp,
    })),
    recommendedNextActivity: {
      label: recommendedLabel,
      route: recommendedRoute,
    },
  };
}
