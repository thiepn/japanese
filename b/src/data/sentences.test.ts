import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SENTENCES, validateSentenceCorpus } from './sentences';
import { COURSE_CATALOG, CURRICULUM_UNITS } from './units';
import {
  EXTENDED_GRAMMAR_COMPARISONS,
  GRAMMAR_ACADEMY_LESSONS,
} from './grammarCatalog';
import { READING_ACADEMY_PASSAGES, validateReadingPassages } from './readings';
import { UNIT_DIALOGUES } from './dialogues';
import {
  GRAMMAR_COMPARISONS,
  GRAMMAR_HANDBOOK,
  HIRAGANA_GOJUON,
  KATAKANA_GOJUON,
} from './referenceData';
import { ALL_LEVELS } from '../types/curriculum';
import {
  addDaysToDateString,
  calculateStudyStreak,
  classifyCardState,
  getDueGrammarIds,
  getDueReviewQueue,
  getLeechAndDifficultSentences,
  getMilestoneBadges,
  getNewSentenceQueue,
  getThirtyDayForecast,
  getWeeklyGoalStats,
  isLeechRecord,
  scheduleGrammarReview,
  scheduleSentenceReview,
} from '../utils/srs';
import { parseAnnotatedJapanese, validateFuriganaSegments } from '../utils/furigana';
import {
  analyzeSentenceBreakdown,
  generateParticleCloze,
  generateScrambleTiles,
  getSentenceKoreanBridge,
  inspectTokenOrCharacter,
} from '../utils/linguistics';
import { createInitialAppState, validateAndParseBackupJson } from '../utils/storage';

test('Bunsho 2.3 corpus preserves all 620 A1 sentences and validates all 5,420 A1–C1 sentences across 112 units', () => {
  const report = validateSentenceCorpus();
  if (!report.valid) {
    console.error('Corpus validation errors:', report.errors);
  }
  assert.equal(report.valid, true, `Corpus validation failed: ${report.errors.join('; ')}`);
  assert.equal(report.totalCount, 5420, `Expected 5420 total sentences, got ${report.totalCount}`);
  assert.equal(report.a11Count, 310, `Expected 310 preserved A1.1 sentences, got ${report.a11Count}`);
  assert.equal(report.a12Count, 310, `Expected 310 preserved A1.2 sentences, got ${report.a12Count}`);
  assert.equal(COURSE_CATALOG.length, 10);
  assert.equal(CURRICULUM_UNITS.length, 112);

  const expectedLevelCounts: Record<string, number> = {
    'A1.1': 310,
    'A1.2': 310,
    'A2.1': 450,
    'A2.2': 450,
    'B1.1': 600,
    'B1.2': 600,
    'B2.1': 750,
    'B2.2': 750,
    'C1.1': 600,
    'C1.2': 600,
  };
  for (const lvl of ALL_LEVELS) {
    assert.equal(
      report.levelCounts[lvl],
      expectedLevelCounts[lvl],
      `Level ${lvl} expected ${expectedLevelCounts[lvl]} sentences, got ${report.levelCounts[lvl] ?? 0}`
    );
  }
  for (const unit of CURRICULUM_UNITS) {
    const minRequired = unit.level === 'A1.1' || unit.level === 'A1.2' ? 31 : 35;
    assert.equal(
      (report.unitCounts[unit.id] ?? 0) >= minRequired,
      true,
      `Unit ${unit.id} should have at least ${minRequired} sentences, got ${report.unitCounts[unit.id] ?? 0}`
    );
  }
});

test('Grammar Academy (112 lessons, 40 contrasts) and Reading Academy (260 passages) pass strict validation', () => {
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(EXTENDED_GRAMMAR_COMPARISONS.length, 40);
  for (const lesson of GRAMMAR_ACADEMY_LESSONS) {
    assert.equal(lesson.koreanBridge.pattern.length > 0, true, `Missing Korean bridge on ${lesson.id}`);
    assert.equal(lesson.examples.length >= 2, true, `Expected >=2 examples on ${lesson.id}`);
  }

  const readingReport = validateReadingPassages();
  if (!readingReport.valid) {
    console.error('Reading validation errors:', readingReport.errors);
  }
  assert.equal(readingReport.valid, true, `Reading validation failed: ${readingReport.errors.join('; ')}`);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  const expectedReadingCounts: Record<string, number> = {
    'A1.1': 15,
    'A1.2': 15,
    'A2.1': 20,
    'A2.2': 25,
    'B1.1': 30,
    'B1.2': 30,
    'B2.1': 30,
    'B2.2': 35,
    'C1.1': 30,
    'C1.2': 30,
  };
  for (const lvl of ALL_LEVELS) {
    const count = READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl).length;
    assert.equal(
      count,
      expectedReadingCounts[lvl],
      `Expected ${expectedReadingCounts[lvl]} reading passages for ${lvl}, got ${count}`
    );
  }
});

test('Furigana parser accurately separates kanji ruby segments from hiragana okurigana', () => {
  const parsed = parseAnnotatedJapanese('{日本語|にほんご}を{勉強|べんきょう}します。');
  assert.equal(parsed.japanese, '日本語を勉強します。');
  assert.equal(parsed.readingKana, 'にほんごをべんきょうします。');
  assert.equal(parsed.segments.length, 4);
  assert.deepEqual(parsed.segments[0], { text: '日本語', reading: 'にほんご' });
  assert.deepEqual(parsed.segments[1], { text: 'を' });
  assert.deepEqual(parsed.segments[2], { text: '勉強', reading: 'べんきょう' });
  assert.deepEqual(parsed.segments[3], { text: 'します。' });

  const validation = validateFuriganaSegments(parsed.segments);
  assert.equal(validation.valid, true);
});

test('SRS scheduler handles sentences and independent Grammar SRS accurately', () => {
  const today = '2026-11-16';
  const rAgain = scheduleSentenceReview(undefined, 'a11-u01-01', 'again', today);
  const rHard = scheduleSentenceReview(undefined, 'a11-u01-01', 'hard', today);
  const rGood = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', today);
  const rEasy = scheduleSentenceReview(undefined, 'a11-u01-01', 'easy', today);

  assert.equal(rAgain.intervalDays, 0);
  assert.equal(rAgain.dueDate, '2026-11-16');
  assert.equal(rHard.intervalDays, 1);
  assert.equal(rGood.intervalDays, 1);
  assert.equal(rEasy.intervalDays, 4);
  assert.equal(rEasy.dueDate, '2026-11-20');

  const nextDay = addDaysToDateString(today, 1);
  const rGood2 = scheduleSentenceReview(rGood, 'a11-u01-01', 'good', nextDay);
  assert.equal(rGood2.repetitions, 2);
  assert.equal(rGood2.intervalDays, 3);
  assert.equal(classifyCardState(rGood2, nextDay), 'progressing');

  // Independent Grammar SRS (FSRS-4.5)
  const gAgain = scheduleGrammarReview(undefined, 'gram-a11-u01', 'again', today);
  const gGood = scheduleGrammarReview(undefined, 'gram-a21-u01', 'good', today);
  assert.equal(gAgain.intervalDays, 0);
  assert.equal(gGood.intervalDays, 4);
  assert.equal(gGood.fsrs?.algorithm, 'fsrs-4.5');
  const dueGram = getDueGrammarIds(
    ['gram-a11-u01', 'gram-a21-u01'],
    { 'gram-a11-u01': gAgain, 'gram-a21-u01': gGood },
    today
  );
  assert.deepEqual(dueGram, ['gram-a11-u01']);
});

test('New sentence queue supports all 10 courses and anchor-only mode', () => {
  const today = '2026-11-16';
  const firstRecord = scheduleSentenceReview(undefined, ALL_SENTENCES[0].id, 'good', today);
  const dueRecord1 = scheduleSentenceReview(undefined, ALL_SENTENCES[1].id, 'again', today);
  const dueRecord2 = scheduleSentenceReview(undefined, ALL_SENTENCES[2].id, 'again', today);

  const records = {
    [ALL_SENTENCES[0].id]: firstRecord,
    [ALL_SENTENCES[1].id]: dueRecord1,
    [ALL_SENTENCES[2].id]: dueRecord2,
  };

  const newQueue = getNewSentenceQueue(ALL_SENTENCES, records, 5, 'A1.1');
  assert.equal(newQueue.length, 5);
  assert.equal(newQueue[0].id, ALL_SENTENCES[3].id);

  const b1AnchorQueue = getNewSentenceQueue(ALL_SENTENCES, {}, 10, 'B1.1', undefined, true);
  assert.equal(b1AnchorQueue.length > 0, true);
  assert.equal(b1AnchorQueue.every((s) => s.level === 'B1.1' && s.isAnchor === true), true);

  const dueQueueUncapped = getDueReviewQueue(ALL_SENTENCES, records, today);
  assert.equal(dueQueueUncapped.length, 2);

  const dueQueueCapped = getDueReviewQueue(ALL_SENTENCES, records, today, 1);
  assert.equal(dueQueueCapped.length, 1);
  assert.equal(dueQueueCapped[0].id, ALL_SENTENCES[1].id);
});

test('30-day SRS forecast and Leech detection accurately classify due workload and repeated lapses', () => {
  const today = '2026-11-16';
  const rec = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', today);
  let leechRec = scheduleSentenceReview(undefined, 'a11-u01-02', 'good', today);
  leechRec = scheduleSentenceReview(leechRec, 'a11-u01-02', 'again', today);
  leechRec = scheduleSentenceReview(leechRec, 'a11-u01-02', 'again', today);

  assert.equal(isLeechRecord(leechRec), true);

  const records = {
    'a11-u01-01': rec,
    'a11-u01-02': leechRec,
  };

  const forecast = getThirtyDayForecast(records, today);
  assert.equal(forecast.length, 30);
  assert.equal(forecast[0].dueCount, 1);
  assert.equal(forecast[1].dueCount, 1);

  const leeches = getLeechAndDifficultSentences(ALL_SENTENCES, records, today);
  assert.equal(leeches.length, 1);
  assert.equal(leeches[0].id, 'a11-u01-02');
});

test('Linguistic breakdown, particle cloze, scramble tiles, Korean bridge, and character inspector work', () => {
  const sample = ALL_SENTENCES.find((s) => s.japanese.includes('学生')) || ALL_SENTENCES[0];
  const breakdown = analyzeSentenceBreakdown(sample);
  assert.equal(breakdown.tokens.length > 0, true);

  const cloze = generateParticleCloze(sample);
  assert.equal(cloze.options.length, 4);
  assert.equal(cloze.options.includes(cloze.targetParticle), true);

  const scramble = generateScrambleTiles(sample);
  assert.equal(scramble.correctTiles.length >= 2, true);
  assert.equal(scramble.shuffledTiles.length, scramble.correctTiles.length);

  const bridge = getSentenceKoreanBridge(sample);
  assert.equal(typeof bridge === 'string' && bridge.length > 0, true);

  const charRef = inspectTokenOrCharacter('学生', 'がくせい', sample.id);
  assert.equal(charRef.kanjiDetails.length, 2);
  assert.equal(charRef.matchingSentences.length > 0, true);
});

test('Study streak calculation counts consecutive active days accurately', () => {
  const logs = {
    '2026-11-14': {
      date: '2026-11-14',
      newStudiedCount: 5,
      reviewsCompletedCount: 0,
      practiceCount: 0,
      grades: { again: 0, hard: 0, good: 5, easy: 0 },
    },
    '2026-11-15': {
      date: '2026-11-15',
      newStudiedCount: 5,
      reviewsCompletedCount: 5,
      practiceCount: 0,
      grades: { again: 0, hard: 1, good: 8, easy: 1 },
    },
    '2026-11-16': {
      date: '2026-11-16',
      newStudiedCount: 3,
      reviewsCompletedCount: 4,
      practiceCount: 0,
      grades: { again: 0, hard: 0, good: 7, easy: 0 },
    },
  };
  assert.equal(calculateStudyStreak(logs, '2026-11-16'), 3);
});

test('Seamless v1-to-v2 backup migration preserves legacy state and initializes Bunsho 2.0 fields', () => {
  // Simulate a strict Bunsho v1 backup without any v2 fields
  const v1Payload = {
    version: 1,
    settings: {
      furiganaMode: 'always_on',
      autoPlayAudio: false,
      audioSpeed: 0.9,
      preferredVoiceURI: '',
      theme: 'light',
      seasonalTheme: 'sakura',
      dailyNewTarget: 10,
      dailyReviewCap: 100,
      weeklyDaysTarget: 7,
      autoExpandBreakdown: true,
      selectedLevel: 'A1.2',
      soundEffectsEnabled: true,
      emaWishText: '日本語を頑張ります！',
    },
    records: {
      'a11-u01-01': scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-11-16'),
    },
    favorites: ['a11-u01-01', 'a12-u01-01'],
    dailyLogs: {},
    completedDialogues: ['a11-u01'],
  };

  const parsed = validateAndParseBackupJson(JSON.stringify(v1Payload));
  assert.equal(parsed.valid, true);
  assert.equal(parsed.importedRecordCount, 1);
  assert.equal(parsed.importedFavoriteCount, 2);
  assert.equal(parsed.state?.settings.selectedLevel, 'A1.2');
  assert.equal(parsed.state?.settings.academyFocus?.sentenceCourse, 'A1.2');
  assert.equal(typeof parsed.state?.settings.showKoreanBridge, 'boolean');
  assert.equal(parsed.state?.completedDialogues?.includes('a11-u01'), true);
  assert.deepEqual(parsed.state?.savedGrammarIds, []);
  assert.deepEqual(parsed.state?.minedSentences, []);
  assert.deepEqual(parsed.state?.mistakes, []);

  const invalid = validateAndParseBackupJson('{"not_valid": true}');
  assert.equal(invalid.valid, false);
});

test('All 20 legacy A1 Unit Mini-Dialogues, Grammar Handbook lessons, and Kana grids remain preserved', () => {
  assert.equal(UNIT_DIALOGUES.length, 20);
  for (const dlg of UNIT_DIALOGUES) {
    assert.equal(dlg.lines.length >= 4, true, `Dialogue ${dlg.unitId} should have at least 4 lines`);
    assert.equal(dlg.comprehensionQuestion.options.length, 3);
    for (const line of dlg.lines) {
      const v = validateFuriganaSegments(line.segments);
      assert.equal(v.valid, true, `Invalid furigana in dialogue ${dlg.unitId}: ${line.japanese}`);
    }
  }

  assert.equal(GRAMMAR_HANDBOOK.length, 20);
  assert.equal(GRAMMAR_COMPARISONS.length, 8);
  assert.equal(HIRAGANA_GOJUON.length, 46);
  assert.equal(KATAKANA_GOJUON.length, 46);
});

test('Weekly Goal Tracker and Milestone Badges evaluate learner state accurately', () => {
  const state = createInitialAppState();
  state.records['a11-u01-01'] = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-11-16');
  state.completedDialogues = ['a11-u01'];
  state.dailyLogs['2026-11-16'] = {
    date: '2026-11-16',
    newStudiedCount: 5,
    reviewsCompletedCount: 2,
    practiceCount: 1,
    grades: { again: 0, hard: 0, good: 7, easy: 0 },
  };

  const weekly = getWeeklyGoalStats(state.dailyLogs, 5, '2026-11-16');
  assert.equal(weekly.activeDaysCount, 1);
  assert.equal(weekly.weeklyNewCount, 5);
  assert.equal(weekly.weeklyReviewsCount, 2);
  assert.equal(weekly.days.length, 7);

  const badges = getMilestoneBadges(state, ALL_SENTENCES, '2026-11-16');
  assert.equal(badges.length >= 12, true);
  const firstStep = badges.find((b) => b.id === 'first-step');
  const firstDialogue = badges.find((b) => b.id === 'dialogue-reader-1');
  assert.equal(firstStep?.unlocked, true);
  assert.equal(firstDialogue?.unlocked, true);
});
