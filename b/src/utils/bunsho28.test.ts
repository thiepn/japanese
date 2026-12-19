import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import { COURSE_CONSTRAINED_PRODUCTION_ITEMS } from '../data/constrainedProductionB27';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { GRAMMAR_TARGET_DETAILS } from '../data/grammarTargetDetails';
import { GRAMMAR_TARGET_INVENTORY } from '../data/grammarTargetMap';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES } from '../data/sentences';
import { ALL_UNIT_ASSESSMENT_ITEMS } from '../data/unitAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { ALL_LEVELS, LevelId } from '../types/curriculum';
import { evaluateJapaneseResponse, normalizeJapaneseConservative, recordSelfAssessedOutcome } from './evaluation';
import {
  computeFsrsInterval,
  computeFsrsRetrievability,
  FSRS_REQUEST_RETENTION,
  scheduleGrammarFsrs,
} from './fsrs';
import { parseAnnotatedJapanese, validateFuriganaSegments } from './furigana';
import {
  generateParticleCloze,
  generateScrambleTiles,
  inspectTokenOrCharacter,
  localizeKanjiMeta,
} from './linguistics';
import {
  addDaysToDateString,
  getDueReviewQueue,
  getThirtyDayForecast,
  scheduleSentenceReview,
} from './srs';
import {
  createInitialAppState,
  validateAndNormalizeStateObject,
  validateAndParseBackupJson,
} from './storage';

test('Bunshō 2.8: Independent SM-2 reference math, date boundaries, idempotency, and DEF-003 suspended forecast exclusion', () => {
  // Date arithmetic edge cases (leap year, year rollover, negative offset)
  assert.equal(addDaysToDateString('2028-02-28', 1), '2028-02-29');
  assert.equal(addDaysToDateString('2028-02-28', 2), '2028-03-01');
  assert.equal(addDaysToDateString('2026-12-31', 1), '2027-01-01');
  assert.equal(addDaysToDateString('2026-01-01', -1), '2025-12-31');

  // Independent SM-2 progression verification: new -> good (1d) -> good (3d) -> good (round(3*2.5)=8d) -> easy (round(8*2.5*1.3)=26d)
  const r1 = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-05-01', 'evt-s1');
  assert.equal(r1.repetitions, 1);
  assert.equal(r1.intervalDays, 1);
  assert.equal(r1.easeFactor, 2.5);
  assert.equal(r1.dueDate, '2026-05-02');
  assert.equal(r1.lastEventId, 'evt-s1');

  // Duplicate eventId is strictly idempotent
  const dup = scheduleSentenceReview(r1, 'a11-u01-01', 'again', '2026-05-01', 'evt-s1');
  assert.deepEqual(dup, r1);

  const r2 = scheduleSentenceReview(r1, 'a11-u01-01', 'good', '2026-05-02', 'evt-s2');
  assert.equal(r2.intervalDays, 3);
  assert.equal(r2.dueDate, '2026-05-05');

  const r3 = scheduleSentenceReview(r2, 'a11-u01-01', 'good', '2026-05-05', 'evt-s3');
  assert.equal(r3.intervalDays, Math.round(3 * 2.5));
  assert.equal(r3.dueDate, '2026-05-13');

  const r4 = scheduleSentenceReview(r3, 'a11-u01-01', 'easy', '2026-05-13', 'evt-s4');
  assert.equal(r4.intervalDays, Math.round(8 * 2.5 * 1.3));
  assert.equal(r4.easeFactor, 2.65);

  // Repeated lapses respect 1.3 ease floor
  let cur = r4;
  for (let i = 0; i < 12; i++) {
    cur = scheduleSentenceReview(cur, 'a11-u01-01', 'again', '2026-05-14', `evt-lapse-${i}`);
  }
  assert.equal(cur.easeFactor, 1.3);
  assert.equal(cur.lapses, 12);
  assert.equal(cur.intervalDays, 0);

  // DEF-003 regression: suspended cards MUST be excluded from getThirtyDayForecast on day 0 AND future days
  const activeToday = scheduleSentenceReview(undefined, 'a11-u01-01', 'again', '2026-05-01');
  const suspendedToday = {
    ...scheduleSentenceReview(undefined, 'a11-u01-02', 'again', '2026-05-01'),
    suspended: true,
  };
  const suspendedFuture = {
    ...scheduleSentenceReview(undefined, 'a11-u01-03', 'easy', '2026-05-01'), // due 2026-05-05
    suspended: true,
  };
  const recs = {
    'a11-u01-01': activeToday,
    'a11-u01-02': suspendedToday,
    'a11-u01-03': suspendedFuture,
  };
  const forecast = getThirtyDayForecast(recs, '2026-05-01');
  const dueQ = getDueReviewQueue(ALL_SENTENCES.slice(0, 10), recs, '2026-05-01');
  assert.equal(dueQ.length, 1);
  assert.equal(forecast[0].dueCount, 1);
  assert.equal(forecast[4].dueCount, 0); // 2026-05-05 suspended card excluded

  // Preserving suspended flag through direct scheduleSentenceReview call
  const regradedSuspended = scheduleSentenceReview(suspendedToday, 'a11-u01-02', 'good', '2026-05-01');
  assert.equal(regradedSuspended.suspended, true);
});

test('Bunshō 2.8: Independent FSRS-4.5 reference formula verification and SM-2/FSRS separation', () => {
  const DECAY = -0.5;
  const FACTOR = 19 / 81;

  // Independently verify power-law forgetting curve R(t, S) = (1 + FACTOR * t / S)^DECAY
  for (const [elapsed, stability] of [
    [0, 5],
    [4, 4],
    [10, 10],
    [20, 10],
    [5, 30],
  ]) {
    const expectedR = elapsed === 0 ? 1 : Math.pow(1 + (FACTOR * elapsed) / stability, DECAY);
    const actualR = computeFsrsRetrievability(elapsed, stability);
    assert.ok(Math.abs(actualR - expectedR) < 1e-9, `R(${elapsed},${stability}) mismatch: ${actualR} vs ${expectedR}`);
  }

  // Independently verify inverse interval formula I(S, r) = max(1, round((S/FACTOR)*(r^(1/DECAY)-1)))
  const expectedI = Math.max(
    1,
    Math.round((12.5 / FACTOR) * (Math.pow(FSRS_REQUEST_RETENTION, 1 / DECAY) - 1))
  );
  assert.equal(computeFsrsInterval(12.5, FSRS_REQUEST_RETENTION), expectedI);

  // Verify initial stability and difficulty against independently published FSRS-4.5 default weights
  const REF_FSRS_W2_GOOD = 3.7145;
  const REF_FSRS_W4 = 5.1618;
  const REF_FSRS_W5 = 1.2298;
  const initGood = scheduleGrammarFsrs(undefined, 'gram-b21-u01', 'good', '2026-05-01', 'g-1');
  assert.equal(initGood.fsrs?.algorithm, 'fsrs-4.5');
  assert.ok(Math.abs((initGood.fsrs?.stability ?? 0) - REF_FSRS_W2_GOOD) < 1e-3);
  const expectedInitD = Math.min(10, Math.max(1, REF_FSRS_W4 - Math.exp(REF_FSRS_W5 * (3 - 1)) + 1));
  assert.ok(Math.abs((initGood.fsrs?.difficulty ?? 0) - expectedInitD) < 1e-3);

  // Confirm SM-2 sentence record never gets FSRS metadata and FSRS grammar record keeps distinct fsrs state
  const sm2Rec = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-05-01');
  assert.equal('fsrs' in sm2Rec, false);
  assert.equal(initGood.fsrs?.algorithm, 'fsrs-4.5');
});

test('Bunshō 2.8: Adversarial Japanese grading normalization safety & six-outcome contract', () => {
  // Semantic distinctions MUST NEVER be flattened by normalization
  assert.notEqual(normalizeJapaneseConservative('あります'), normalizeJapaneseConservative('ありません'));
  assert.notEqual(normalizeJapaneseConservative('きって'), normalizeJapaneseConservative('きて'));
  assert.notEqual(normalizeJapaneseConservative('びょういん'), normalizeJapaneseConservative('びよういん'));
  assert.notEqual(normalizeJapaneseConservative('おばさん'), normalizeJapaneseConservative('おばあさん'));
  assert.notEqual(normalizeJapaneseConservative('は'), normalizeJapaneseConservative('ば'));
  assert.notEqual(normalizeJapaneseConservative('ば'), normalizeJapaneseConservative('ぱ'));

  // Non-semantic formatting differences normalize safely
  assert.equal(
    normalizeJapaneseConservative('　１０時に　出発します。 '),
    normalizeJapaneseConservative('10時に出発します')
  );

  // Adversarial negative polarity & particle confusion MUST NOT pass as correct
  const reversedPolarity = evaluateJapaneseResponse({
    userInput: '郵便局のとなりにパン屋がありません',
    expectedAnswers: ['郵便局のとなりにパン屋があります'],
    knownErrorPatterns: [
      { pattern: 'ありません', matchMode: 'includes', reason: 'Reversed polarity (negative instead of affirmative).', category: 'grammar' },
    ],
  });
  assert.equal(reversedPolarity.outcome, 'incorrect');

  // Verify self_assessed outcome never masquerades as objective 'correct'
  const selfAssessed = recordSelfAssessedOutcome('駅前の新しい本屋へ行ってみました。', 3, 3, 'ko');
  assert.equal(selfAssessed.outcome, 'self_assessed');
  assert.ok(selfAssessed.feedback.includes('자가 점검'));

  // Verify all 30 constrained production items grade expected/mismatch/knownError/empty consistently
  const allConstrained = [
    ...COURSE_CONSTRAINED_PRODUCTION_ITEMS,
    ...PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => p.constrainedProductionItems),
  ];
  assert.equal(allConstrained.length, 30);
  for (const cp of allConstrained) {
    for (const ans of cp.expectedAnswers) {
      const res = evaluateJapaneseResponse({
        userInput: ans,
        expectedAnswers: cp.expectedAnswers,
        constraintMismatchPatterns: cp.constraintMismatchPatterns,
        knownErrorPatterns: cp.knownErrorPatterns,
        requiredKeyComponents: cp.requiredKeyComponents,
      });
      assert.equal(res.outcome, 'correct', `${cp.id} expected answer failed: ${ans}`);
    }
    for (const cm of cp.constraintMismatchPatterns) {
      const res = evaluateJapaneseResponse({
        userInput: cm.pattern,
        expectedAnswers: cp.expectedAnswers,
        constraintMismatchPatterns: cp.constraintMismatchPatterns,
        knownErrorPatterns: cp.knownErrorPatterns,
        requiredKeyComponents: cp.requiredKeyComponents,
      });
      assert.equal(res.outcome, 'incorrect', `${cp.id} constraint mismatch failed: ${cm.pattern}`);
      assert.equal(res.isGrammaticalConstraintViolation, true);
    }
  }
});

test('Bunshō 2.8: DEF-004 & DEF-006 regressions — 100% solvable Particle Cloze, lossless Scramble tiles across all 5,420 sentences, honest non-A1 Kanji meta', () => {
  for (const s of ALL_SENTENCES) {
    const cloze = generateParticleCloze(s);
    assert.ok(cloze.targetParticle.length > 0, `Empty cloze target on ${s.id}`);
    assert.equal(
      cloze.options.includes(cloze.targetParticle),
      true,
      `Unsolvable Particle Cloze on ${s.id}: target="${cloze.targetParticle}" not in [${cloze.options.join(', ')}]`
    );
    assert.equal(
      new Set(cloze.options).size,
      cloze.options.length,
      `Duplicate cloze options on ${s.id}: [${cloze.options.join(', ')}]`
    );

    const scramble = generateScrambleTiles(s);
    assert.ok(scramble.correctTiles.length >= 2, `Too few scramble tiles on ${s.id}`);
    const rejoined = scramble.correctTiles.map((t) => t.text).join('');
    const expected = s.japanese.replace(/。/g, '');
    assert.equal(rejoined, expected, `Scramble tile drop/mismatch on ${s.id}: "${rejoined}" !== "${expected}"`);
  }

  // DEF-006 regression: non-A1 kanji (e.g., 曖昧) must NOT fabricate 8 strokes or claim "Common A1 Kanji"
  const c1Inspect = inspectTokenOrCharacter('曖昧', 'あいまい');
  assert.equal(c1Inspect.kanjiDetails.length, 2);
  assert.equal(c1Inspect.kanjiDetails[0].strokes, 0);
  assert.equal(c1Inspect.kanjiDetails[0].coreMeaning, 'Kanji in context');
  assert.equal(localizeKanjiMeta(c1Inspect.kanjiDetails[0], 'ko').coreMeaning, '문맥 속 한자');
});

test('Bunshō 2.8: DEF-005 populated state backup round-trip and malformed/unsupported backup rejection', () => {
  const populated = createInitialAppState();
  populated.settings.uiLanguage = 'ko';
  populated.settings.translationLanguage = 'both';
  populated.settings.theme = 'dark';
  populated.settings.showKoreanBridge = true;
  populated.settings.academyFocus = {
    sentenceCourse: 'B2.1',
    grammarCourse: 'C1.1',
    readingCourse: 'B1.2',
  };
  populated.records['a11-u01-01'] = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-05-01', 's-evt-1');
  populated.records['c12-u10-b23-01'] = {
    ...scheduleSentenceReview(undefined, 'c12-u10-b23-01', 'again', '2026-05-01', 's-evt-2'),
    suspended: true,
  };
  const grammarRec = scheduleGrammarFsrs(undefined, 'gram-c11-u01', 'good', '2026-05-01', 'g-evt-1');
  populated.grammarRecords = { 'gram-c11-u01': grammarRec };
  populated.favorites = ['a11-u01-01'];
  populated.exposedAssessmentItemIds = ['uqc-a11-u01-01', 'prof-c1-obj-01'];
  populated.assessmentAttempts = [
    {
      id: 'att-1',
      assessmentId: 'prof-c1',
      level: 'C1',
      assessmentKind: 'proficiency',
      revision: '2.7.0',
      title: 'C1 Benchmark',
      completedAt: '2026-05-01T10:00:00Z',
      isFamiliarRetake: false,
      objectiveCorrect: 5,
      objectiveTotal: 6,
      selfAssessedScore: 3,
      selfAssessedMax: 4,
      constrainedOutcomeCounts: { correct: 1, partial: 1, unrecognized: 0, skipped: 0, incorrect: 0 },
      targetOutcomes: { G381: 'correct', G420: 'self_assessed' },
      assistanceUsed: [],
    },
  ];

  const serialized = JSON.stringify(populated);
  const parsed = validateAndParseBackupJson(serialized);
  assert.equal(parsed.valid, true);
  assert.equal(parsed.state?.settings.uiLanguage, 'ko');
  assert.equal(parsed.state?.settings.academyFocus?.grammarCourse, 'C1.1');
  assert.equal(parsed.state?.records['c12-u10-b23-01']?.suspended, true);
  assert.equal(parsed.state?.grammarRecords?.['gram-c11-u01']?.fsrs?.algorithm, 'fsrs-4.5');
  assert.deepEqual(parsed.state?.exposedAssessmentItemIds, ['uqc-a11-u01-01', 'prof-c1-obj-01']);
  assert.equal(parsed.state?.assessmentAttempts?.[0]?.targetOutcomes?.G420, 'self_assessed');

  // Negative/corrupted backup safety checks
  assert.equal(validateAndParseBackupJson('not json').valid, false);
  assert.equal(validateAndParseBackupJson('[]').valid, false);
  assert.equal(validateAndParseBackupJson('null').valid, false);
  assert.equal(validateAndParseBackupJson(JSON.stringify({ version: 99, records: {} })).valid, false);
  assert.equal(validateAndParseBackupJson(JSON.stringify({ version: 0, records: {} })).valid, false);
  assert.equal(validateAndParseBackupJson(JSON.stringify({ version: 4, records: {} })).valid, false);
  assert.equal(validateAndParseBackupJson(JSON.stringify({ version: 3 })).valid, false);

  // Corrupted ISO date on sentence record MUST be rejected
  const badSentenceDate = validateAndParseBackupJson(
    JSON.stringify({
      version: 3,
      records: {
        'a11-u01-01': {
          ...populated.records['a11-u01-01'],
          dueDate: '2026-02-30',
        },
      },
    })
  );
  assert.equal(badSentenceDate.valid, false);

  // Corrupted grammar record MUST be rejected
  const badGrammarDate = validateAndParseBackupJson(
    JSON.stringify({
      version: 3,
      records: {},
      grammarRecords: {
        'gram-a11-u01': {
          ...grammarRec,
          dueDate: 'invalid',
        },
      },
    })
  );
  assert.equal(badGrammarDate.valid, false);

  // Non-finite number in memory object MUST be rejected
  const nanObj = validateAndNormalizeStateObject({
    version: 3,
    records: {
      'a11-u01-01': {
        ...populated.records['a11-u01-01'],
        easeFactor: Number.NaN,
      },
    },
  });
  assert.equal(nanObj.valid, false);
});

test('Bunshō 2.8: Protected curriculum counts, exact reading quotas, furigana negative guard, and DEF-001 metadata parity', () => {
  assert.equal(COURSE_CATALOG.length, 10);
  assert.equal(CURRICULUM_UNITS.length, 112);
  assert.equal(ALL_SENTENCES.length, 5420);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  assert.equal(GRAMMAR_TARGET_INVENTORY.length, 420);
  assert.equal(Object.keys(GRAMMAR_TARGET_DETAILS).length, 420);
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);

  // Exact reading allocation across all 10 courses
  const expectedReadingByCourse: Record<LevelId, number> = {
    'A1.1': 15, 'A1.2': 15, 'A2.1': 20, 'A2.2': 25,
    'B1.1': 30, 'B1.2': 30, 'B2.1': 30, 'B2.2': 35,
    'C1.1': 30, 'C1.2': 30,
  };
  for (const lvl of ALL_LEVELS) {
    assert.equal(
      READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl).length,
      expectedReadingByCourse[lvl],
      `Reading quota mismatch at ${lvl}`
    );
  }

  // Exact protected 620 A1 sentences SHA-256 prefix
  const a1Hash = crypto
    .createHash('sha256')
    .update(
      ALL_SENTENCES.slice(0, 620)
        .map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`)
        .join('\n'),
      'utf8'
    )
    .digest('hex');
  assert.equal(a1Hash.slice(0, 16), '3b84584d0bc8b436');

  // Exact 602 distinct held-out assessment IDs
  const allIds = [
    ...ALL_UNIT_ASSESSMENT_ITEMS.map((i) => i.id),
    ...COURSE_ASSESSMENTS.flatMap((c) => c.objectiveItems.map((i) => i.id)),
    ...COURSE_CONSTRAINED_PRODUCTION_ITEMS.map((i) => i.id),
    ...COURSE_ASSESSMENTS.flatMap((c) => (c.openProductionTasks || [c.openProduction]).map((t) => t.id)),
    ...PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => [
      ...p.objectiveItems.map((i) => i.id),
      ...p.constrainedProductionItems.map((i) => i.id),
      p.openProductionTask.id,
      ...p.retakeObjectiveItems.map((i) => i.id),
    ]),
    ...PLACEMENT_QUESTIONS.map((q) => q.id),
  ];
  assert.equal(allIds.length, 602);
  assert.equal(new Set(allIds).size, 602);

  // Negative furigana validator check catches broken ruby reading
  const badParsed = parseAnnotatedJapanese('{学校|がっこう}へ{行|い}きます');
  assert.equal(validateFuriganaSegments(badParsed.segments).valid, true);
  const brokenSegments = [{ text: '学校', reading: 'ガッコウ123' }];
  assert.equal(validateFuriganaSegments(brokenSegments).valid, false);

  // DEF-001 metadata parity check
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const manifest = fs.readFileSync(path.resolve(process.cwd(), 'public/manifest.webmanifest'), 'utf8');
  assert.equal(indexHtml.includes('5,420'), true);
  assert.equal(indexHtml.includes('260 graded readings'), true);
  assert.equal(indexHtml.includes('1,128'), false);
  assert.equal(manifest.includes('A1.1 through C1.2'), true);
  assert.equal(manifest.includes('A1.1 to A1.2'), false);
});
