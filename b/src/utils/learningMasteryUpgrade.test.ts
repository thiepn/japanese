import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_SENTENCES } from '../data/sentences';
import { MinedSentenceItem, MistakeEntry, PersistedAppState } from '../types/curriculum';
import { buildGuidedWorkoutPlan } from './dailyWorkout';
import {
  MINED_UNIT_ID,
  getCombinedStudyPool,
  getDueReviewQueueWithMined,
  getMinedSrsStats,
  getReadyMinedDeck,
  minedSentenceToStudyItem,
  splitPersonalTextIntoSentences,
} from './minedSrs';
import { PRIMARY_NAV_REGISTRY, isFocusedActivityScreen, resolvePrimaryDestination } from './navigation';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';
import {
  buildWeaknessClinicSummary,
  computeCharacterDiff,
  evaluateClinicAttempt,
  inferMistakeCategory,
  localizeClinicCategory,
} from './weaknessClinic';

function makeSampleMined(overrides: Partial<MinedSentenceItem> = {}): MinedSentenceItem {
  return {
    id: 'mine-test-1',
    sourceReadingId: 'read-a11-01',
    sourceTitle: 'Morning Cafe',
    level: 'A1.1',
    japanese: '毎朝コーヒーを飲みます。',
    segments: [
      { text: '毎朝', reading: 'まいあさ' },
      { text: 'コーヒーを' },
      { text: '飲', reading: 'の' },
      { text: 'みます。' },
    ],
    english: 'I drink coffee every morning.',
    savedDate: '2026-04-01',
    reviewActive: true,
    note: 'Daily habit pattern',
    tags: ['habit', 'food'],
    ...overrides,
  };
}

function makeSampleMistake(overrides: Partial<MistakeEntry> = {}): MistakeEntry {
  return {
    id: 'err-test-1',
    academy: 'grammar',
    level: 'A1.1',
    sourceId: 's-001',
    prompt: 'Translate: I eat bread at home.',
    userAnswer: '家にパンを食べます',
    expectedAnswer: '家でパンを食べます',
    explanation: 'Use で for location of action, not に.',
    timestamp: '2026-04-01T10:00:00Z',
    resolved: false,
    category: 'particle',
    ...overrides,
  };
}

test('Mined SRS adapter converts mined sentences without mutating canonical ALL_SENTENCES', () => {
  const canonicalCountBefore = ALL_SENTENCES.length;
  const mined = makeSampleMined();
  const studyItem = minedSentenceToStudyItem(mined, 0);

  assert.equal(studyItem.id, 'mine-test-1');
  assert.equal(studyItem.unitId, MINED_UNIT_ID);
  assert.equal(studyItem.readingKana, 'まいあさコーヒーをのみます。');
  assert.equal(studyItem.english, 'I drink coffee every morning.');

  const pool = getCombinedStudyPool([mined], true);
  assert.equal(pool.length, canonicalCountBefore + 1);
  assert.equal(ALL_SENTENCES.length, canonicalCountBefore);
});

test('Mined SRS due queue respects reviewActive toggle and storage persists mined SM-2 records', () => {
  const today = '2026-04-10';
  const activeMined = makeSampleMined({ id: 'mine-active-1', reviewActive: true });
  const pausedMined = makeSampleMined({
    id: 'mine-paused-2',
    japanese: '駅まで歩きます。',
    english: 'I walk to the station.',
    reviewActive: false,
  });

  const baseState = createInitialAppState();
  const state: PersistedAppState = {
    ...baseState,
    minedSentences: [activeMined, pausedMined],
    records: {
      'mine-active-1': {
        sentenceId: 'mine-active-1',
        repetitions: 1,
        intervalDays: 1,
        easeFactor: 2.5,
        dueDate: '2026-04-09',
        lastReviewedDate: '2026-04-08',
        firstStudiedDate: '2026-04-08',
        totalReviews: 1,
        lapses: 0,
        lastGrade: 'good',
        gradeHistory: [{ date: '2026-04-08', grade: 'good', intervalDays: 1 }],
      },
      'mine-paused-2': {
        sentenceId: 'mine-paused-2',
        repetitions: 1,
        intervalDays: 1,
        easeFactor: 2.5,
        dueDate: '2026-04-09',
        lastReviewedDate: '2026-04-08',
        firstStudiedDate: '2026-04-08',
        totalReviews: 1,
        lapses: 0,
        lastGrade: 'good',
        gradeHistory: [{ date: '2026-04-08', grade: 'good', intervalDays: 1 }],
      },
    },
  };

  const dueQueue = getDueReviewQueueWithMined(state.records, state.minedSentences, today);
  assert.deepEqual(
    dueQueue.map((s) => s.id),
    ['mine-active-1']
  );

  const stats = getMinedSrsStats(state.minedSentences, state.records, today);
  assert.equal(stats.total, 2);
  assert.equal(stats.activeCount, 1);
  assert.equal(stats.dueCount, 1);
  assert.equal(stats.readyCount, 1);

  const readyDeck = getReadyMinedDeck(state.minedSentences, state.records, today);
  assert.equal(readyDeck.length, 1);
  assert.equal(readyDeck[0].id, 'mine-active-1');

  // Verify storage validation preserves mined SM-2 records cleanly on reload/import
  const validated = validateAndNormalizeStateObject(JSON.parse(JSON.stringify(state)));
  assert.equal(validated.valid, true);
  assert.ok(validated.state?.records['mine-active-1']);
  assert.equal(validated.state?.minedSentences?.length, 2);
  assert.equal(validated.warnings?.length ?? 0, 0);
});

test('Personal Text sentence splitter extracts clean Japanese sentences without noise', () => {
  const raw = '今日はいい天気ですね！公園を散歩しました。\n明日は雨が降るそうです？\n。。。\n日本語の勉強が楽しいです。';
  const sentences = splitPersonalTextIntoSentences(raw);
  assert.deepEqual(sentences, [
    '今日はいい天気ですね！',
    '公園を散歩しました。',
    '明日は雨が降るそうです？',
    '日本語の勉強が楽しいです。',
  ]);
});

test('Smart Weakness Clinic groups mistakes & leeches by category and evaluates with LCS character diff', () => {
  const today = '2026-04-10';
  const base = createInitialAppState();
  const sampleSentence = ALL_SENTENCES[0];

  const state: PersistedAppState = {
    ...base,
    mistakes: [
      makeSampleMistake({ id: 'err-1', category: 'particle' }),
      makeSampleMistake({
        id: 'err-2',
        academy: 'conjugation',
        category: undefined,
        prompt: 'Give te-form of 食べる',
        expectedAnswer: '食べて',
        userAnswer: '食べって',
        explanation: 'Ichidan verbs drop る and add て.',
      }),
      makeSampleMistake({ id: 'err-resolved', resolved: true, category: 'grammar' }),
    ],
    records: {
      [sampleSentence.id]: {
        sentenceId: sampleSentence.id,
        repetitions: 1,
        intervalDays: 1,
        easeFactor: 1.5,
        dueDate: '2026-04-11',
        lastReviewedDate: '2026-04-10',
        firstStudiedDate: '2026-04-01',
        totalReviews: 5,
        lapses: 3,
        lastGrade: 'again',
        gradeHistory: [
          { date: '2026-04-08', grade: 'again', intervalDays: 0 },
          { date: '2026-04-10', grade: 'again', intervalDays: 0 },
        ],
      },
    },
  };

  // Fallback category inference
  assert.equal(inferMistakeCategory(state.mistakes![1]), 'conjugation');
  assert.equal(localizeClinicCategory('particle', 'en'), 'Particles');
  assert.equal(localizeClinicCategory('particle', 'ko'), '조사');
  assert.equal(localizeClinicCategory('particle', 'de'), 'Partikeln');

  const summary = buildWeaknessClinicSummary(state, today);
  assert.equal(summary.totalOpenMistakes, 2);
  assert.equal(summary.totalLeeches, 1);
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.byCategory.particle.length, 1);
  assert.equal(summary.byCategory.conjugation.length, 1);

  // Clean evaluation passes
  const passRes = evaluateClinicAttempt(summary.byCategory.particle[0], '家でパンを食べます', 'en');
  assert.equal(passRes.passed, true);

  // Wrong particle produces clear diff highlighting extra 'に' and missing 'で'
  const failRes = evaluateClinicAttempt(summary.byCategory.particle[0], '家にパンを食べます', 'en');
  assert.equal(failRes.passed, false);
  const diff = computeCharacterDiff('家にパンを食べます', '家でパンを食べます');
  assert.ok(diff.some((d) => d.char === 'に' && d.status === 'extra'));
  assert.ok(diff.some((d) => d.char === 'で' && d.status === 'missing'));
});

test('Guided Daily Workout scales across 5 / 10 / 20 min presets and reallocates empty review stages', () => {
  const today = '2026-04-10';
  const freshState = createInitialAppState();

  const plan5 = buildGuidedWorkoutPlan(freshState, 5, today);
  const plan10 = buildGuidedWorkoutPlan(freshState, 10, today);
  const plan20 = buildGuidedWorkoutPlan(freshState, 20, today);

  // Brand-new learner has 0 due reviews -> budget reallocates cleanly, no empty stages
  assert.equal(plan5.summaryCounts.reviews, 0);
  assert.ok(plan5.stages.every((st) => st.items.length > 0));
  assert.ok(plan5.totalItems < plan10.totalItems);
  assert.ok(plan10.totalItems < plan20.totalItems);
  // Stage 2 falls back to contextual grammar cloze when no open mistakes exist
  const stage2 = plan10.stages.find((s) => s.kind === 'weakness_drill');
  assert.ok(stage2 && stage2.items.every((i) => i.kind === 'grammar_cloze'));

  // Learner with due mined sentence + open mistake gets all 4 stages populated
  const activeMined = makeSampleMined({ id: 'mine-wk-1', reviewActive: true });
  const richState: PersistedAppState = {
    ...freshState,
    minedSentences: [activeMined],
    mistakes: [makeSampleMistake()],
    records: {
      'mine-wk-1': {
        sentenceId: 'mine-wk-1',
        repetitions: 1,
        intervalDays: 1,
        easeFactor: 2.5,
        dueDate: '2026-04-09',
        lastReviewedDate: '2026-04-08',
        firstStudiedDate: '2026-04-08',
        totalReviews: 1,
        lapses: 0,
        lastGrade: 'good',
        gradeHistory: [{ date: '2026-04-08', grade: 'good', intervalDays: 1 }],
      },
    },
  };
  const richPlan = buildGuidedWorkoutPlan(richState, 10, today);
  assert.equal(richPlan.stages.length, 4);
  assert.equal(richPlan.stages[0].kind, 'due_reviews');
  assert.equal(
    richPlan.stages[0].items.some((i) => i.kind === 'sentence_review' && i.isMined),
    true
  );
  assert.equal(
    richPlan.stages[1].items.some((i) => i.kind === 'clinic_drill'),
    true
  );
});

test('Navigation invariant preserved: exactly 5 primary destinations with workout under Today', () => {
  assert.equal(PRIMARY_NAV_REGISTRY.length, 5);
  assert.equal(resolvePrimaryDestination('workout'), 'today');
  assert.equal(isFocusedActivityScreen('workout'), true);
});
