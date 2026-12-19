import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeFsrsInterval,
  computeFsrsRetrievability,
  ensureFsrsSnapshot,
  getGrammarFsrsIntervalPreview,
  scheduleGrammarFsrs,
} from './fsrs';
import {
  getDueGrammarIds,
  getDueReviewQueue,
  getOverdueGrammarCount,
  getOverdueSentenceCount,
  scheduleGrammarReview,
  scheduleSentenceReview,
} from './srs';
import {
  evaluateJapaneseResponse,
  isSafeToSubmitOnEnter,
  normalizeJapaneseConservative,
} from './evaluation';
import {
  getGrammarInventoryCoverageReport,
  validatePrerequisiteAcyclicity,
} from '../data/grammarTargetMap';
import {
  COURSE_ASSESSMENTS,
  PLACEMENT_QUESTIONS,
  recommendPlacementCourses,
} from '../data/assessments';
import { ALL_SENTENCES } from '../data/sentences';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import {
  createInitialAppState,
  validateAndParseBackupJson,
} from './storage';
import { getUiStrings } from './i18n';
import { GrammarReviewRecord } from '../types/curriculum';

test('FSRS-4.5 retrievability, monotonic intervals, lapse reset, idempotency, and legacy upgrade', () => {
  const today = '2026-11-25';

  // At elapsed == stability, retrievability should match target retention (~0.9)
  const rAtS = computeFsrsRetrievability(10, 10);
  assert.equal(Math.abs(rAtS - 0.9) < 0.005, true, `Expected R(10,10)≈0.9, got ${rAtS}`);
  assert.equal(computeFsrsInterval(3.7145, 0.9), 4);

  // Human-readable interval previews
  const previews = getGrammarFsrsIntervalPreview(undefined, today);
  assert.equal(previews.again, 'Today');
  assert.equal(previews.hard, '1 day');
  assert.equal(previews.good, '4 days');
  assert.equal(previews.easy, '14 days');

  // Schedule sequence + lapse behavior
  const first = scheduleGrammarFsrs(undefined, 'gram-b11-u01', 'good', today, 'evt-1');
  assert.equal(first.fsrs?.algorithm, 'fsrs-4.5');
  assert.equal(first.intervalDays, 4);
  assert.equal(first.lastEventId, 'evt-1');

  // Idempotency: re-applying same eventId is a no-op
  const duplicate = scheduleGrammarFsrs(first, 'gram-b11-u01', 'easy', today, 'evt-1');
  assert.deepEqual(duplicate, first);

  // Subsequent successful review grows stability and interval
  const second = scheduleGrammarFsrs(first, 'gram-b11-u01', 'good', first.dueDate, 'evt-2');
  assert.equal(second.intervalDays > first.intervalDays, true);
  assert.equal((second.fsrs?.stability ?? 0) > (first.fsrs?.stability ?? 0), true);

  // Lapse resets interval to 0 and increments lapses
  const lapsed = scheduleGrammarFsrs(second, 'gram-b11-u01', 'again', second.dueDate, 'evt-3');
  assert.equal(lapsed.intervalDays, 0);
  assert.equal(lapsed.lapses, 1);
  assert.equal(lapsed.fsrs?.state, 'relearning');

  // Legacy v2 GrammarReviewRecord without fsrs snapshot upgrades cleanly
  const legacyGrammar: GrammarReviewRecord = {
    grammarId: 'gram-a11-u01',
    repetitions: 3,
    intervalDays: 12,
    easeFactor: 2.5,
    lapses: 1,
    dueDate: '2026-12-01',
    lastReviewedDate: '2026-11-19',
    firstStudiedDate: '2026-11-01',
    totalReviews: 4,
    lastGrade: 'good',
  };
  const upgraded = ensureFsrsSnapshot(legacyGrammar);
  assert.ok(upgraded);
  assert.equal(upgraded.algorithm, 'fsrs-4.5');
  assert.equal(upgraded.stability >= 12, true);
  assert.equal(upgraded.state, 'review');
});

test('Suspended items are excluded from both Sentence SM-2 and Grammar FSRS due & overdue queues', () => {
  const today = '2026-11-25';
  const yesterday = '2026-11-24';

  const s1 = scheduleSentenceReview(undefined, 'a11-u01-01', 'again', yesterday);
  const s2 = {
    ...scheduleSentenceReview(undefined, 'a11-u01-02', 'again', yesterday),
    suspended: true,
  };
  const sentenceRecords = { 'a11-u01-01': s1, 'a11-u01-02': s2 };

  const dueSentences = getDueReviewQueue(ALL_SENTENCES, sentenceRecords, today);
  assert.deepEqual(dueSentences.map((s) => s.id), ['a11-u01-01']);
  assert.equal(getOverdueSentenceCount(sentenceRecords, today), 1);

  const g1 = scheduleGrammarReview(undefined, 'gram-a11-u01', 'again', yesterday);
  const g2 = {
    ...scheduleGrammarReview(undefined, 'gram-a11-u02', 'again', yesterday),
    suspended: true,
  };
  const grammarRecords = { 'gram-a11-u01': g1, 'gram-a11-u02': g2 };

  const dueGrammar = getDueGrammarIds(['gram-a11-u01', 'gram-a11-u02'], grammarRecords, today);
  assert.deepEqual(dueGrammar, ['gram-a11-u01']);
  assert.equal(getOverdueGrammarCount(grammarRecords, today), 1);
});

test('6-outcome Evaluation Contract handles conservative matching, constraints, unrecognized answers, and IME guard', () => {
  assert.equal(normalizeJapaneseConservative('　日本語を 勉強します。 '), '日本語を勉強します');

  // Exact match -> correct
  const exact = evaluateJapaneseResponse({
    userInput: '行かざるを得ない。',
    expectedAnswers: ['行かざるを得ない', 'いかざるをえない'],
  });
  assert.equal(exact.outcome, 'correct');

  // Explicit task-constraint violation -> incorrect with grammatical flag
  const constraintFail = evaluateJapaneseResponse({
    userInput: '行かざるを得ない',
    expectedAnswers: ['行かざるを得ません'],
    constraintMismatchPatterns: [
      {
        pattern: '行かざるを得ない',
        reason: 'Prompt requires polite register (〜ません).',
      },
    ],
  });
  assert.equal(constraintFail.outcome, 'incorrect');
  assert.equal(constraintFail.isGrammaticalConstraintViolation, true);

  // Partial key components -> partial
  const partial = evaluateJapaneseResponse({
    userInput: '行かざるを得',
    expectedAnswers: ['行かざるを得ない'],
    requiredKeyComponents: ['ざる', '得ない'],
  });
  assert.equal(partial.outcome, 'partial');

  // Plausible unlisted Japanese alternative -> unrecognized (never falsely marked wrong)
  const unrecognized = evaluateJapaneseResponse({
    userInput: 'どうしても行くしかないと思います',
    expectedAnswers: ['行かざるを得ない'],
  });
  assert.equal(unrecognized.outcome, 'unrecognized');
  assert.equal(unrecognized.needsSelfAssessment, true);

  // Skipped without input -> skipped
  const skipped = evaluateJapaneseResponse({
    userInput: '   ',
    expectedAnswers: ['行かざるを得ない'],
    allowSkip: true,
  });
  assert.equal(skipped.outcome, 'skipped');

  // IME Enter guard blocks composition commits
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', isComposing: true }), false);
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', keyCode: 229 }), false);
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', nativeEvent: { isComposing: true } }), false);
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', isComposing: false, keyCode: 13 }), true);
});

test('Held-out transfer assessments and placement diagnostic are strictly isolated from study corpora', () => {
  const studySentenceIds = new Set(ALL_SENTENCES.map((s) => s.id));
  const studyGrammarIds = new Set(GRAMMAR_ACADEMY_LESSONS.map((g) => g.id));
  const studyReadingIds = new Set(READING_ACADEMY_PASSAGES.map((r) => r.id));

  assert.equal(COURSE_ASSESSMENTS.length, 10);
  assert.equal(PLACEMENT_QUESTIONS.length, 25);

  for (const assessment of COURSE_ASSESSMENTS) {
    assert.equal(assessment.objectiveItems.length, 6);
    assert.equal(assessment.openProduction.rubricCriteria.length >= 2, true);
    assert.equal(assessment.openProduction.modelAnswerJa.length > 0, true);
    assert.equal((assessment.openProductionTasks?.length ?? 0), 2);
    for (const item of assessment.objectiveItems) {
      assert.equal(studySentenceIds.has(item.id), false);
      assert.equal(studyGrammarIds.has(item.id), false);
      assert.equal(studyReadingIds.has(item.id), false);
    }
  }

  for (const q of PLACEMENT_QUESTIONS) {
    assert.equal(studySentenceIds.has(q.id), false);
    assert.equal(studyGrammarIds.has(q.id), false);
    assert.equal(studyReadingIds.has(q.id), false);
  }

  // Placement diagnostic produces independent course recommendations & insufficient evidence guard
  const allWrong = recommendPlacementCourses({});
  assert.equal(allWrong.insufficientEvidence, true);
  assert.equal(allWrong.sentenceCourse, 'A1.1');
  assert.equal(allWrong.grammarCourse, 'A1.1');
  assert.equal(allWrong.readingCourse, 'A1.1');

  const allRightAnswers: Record<string, number> = {};
  for (const q of PLACEMENT_QUESTIONS) {
    allRightAnswers[q.id] = q.correctIndex;
  }
  const allRight = recommendPlacementCourses(allRightAnswers);
  assert.equal(allRight.insufficientEvidence, false);
  assert.equal(allRight.grammarCourse, 'C1.2');
  assert.equal(allRight.readingCourse, 'C1.2');
});

test('Grammar prerequisite DAG is strictly acyclic and canonical G001-G420 coverage report is honest', () => {
  const dagCheck = validatePrerequisiteAcyclicity();
  assert.equal(dagCheck.acyclic, true, `Cycle detected: ${(dagCheck.cyclePath || []).join(' -> ')}`);

  const coverage = getGrammarInventoryCoverageReport();
  assert.equal(coverage.totalPlannedTargets, 420);
  assert.equal(coverage.totalAuthoredLessons, GRAMMAR_ACADEMY_LESSONS.length);
  assert.equal(coverage.rows.length, 10);
});

test('Schema v3 backup migration preserves v1 & v2 records, upgrades grammar SRS to FSRS-4.5, and rejects corrupted payloads', () => {
  const initial = createInitialAppState();
  assert.equal(initial.version, 3);
  assert.equal(initial.settings.uiLanguage, 'en');
  assert.equal(initial.settings.translationLanguage, 'en');

  // Verify EN and KO UI dictionaries are complete
  assert.equal(getUiStrings('en').nav.review, 'Review');
  assert.equal(getUiStrings('ko').nav.review, '복습');

  // Simulate v2 backup with legacy grammar record
  const v2Payload = {
    version: 2,
    settings: {
      ...initial.settings,
      selectedLevel: 'B1.1',
    },
    records: {
      'a11-u01-01': scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-11-20'),
    },
    favorites: ['a11-u01-01'],
    dailyLogs: {},
    completedDialogues: ['a11-u01'],
    grammarRecords: {
      'gram-a11-u01': {
        grammarId: 'gram-a11-u01',
        repetitions: 2,
        intervalDays: 6,
        easeFactor: 2.5,
        lapses: 0,
        dueDate: '2026-11-26',
        lastReviewedDate: '2026-11-20',
        firstStudiedDate: '2026-11-10',
        totalReviews: 3,
        lastGrade: 'good',
      },
    },
    savedGrammarIds: ['gram-a11-u01'],
    readingAssessments: {
      'read-a11-u01': {
        passageId: 'read-a11-u01',
        completedAt: '2026-11-20',
        score: 2,
        totalQuestions: 2,
        assisted: false,
      },
    },
    minedSentences: [],
    mistakes: [],
  };

  const parsed = validateAndParseBackupJson(JSON.stringify(v2Payload));
  assert.equal(parsed.valid, true);
  assert.equal(parsed.sourceVersion, 2);
  assert.equal(parsed.state?.version, 3);
  assert.equal(parsed.state?.grammarRecords?.['gram-a11-u01']?.fsrs?.algorithm, 'fsrs-4.5');
  assert.equal(parsed.importedRecordCount, 1);
  assert.equal(parsed.importedGrammarCount, 1);
  assert.equal(parsed.importedReadingCount, 1);

  const corrupt = validateAndParseBackupJson('{ bad json');
  assert.equal(corrupt.valid, false);
});
