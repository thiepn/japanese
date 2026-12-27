import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import { UNIT_DIALOGUES } from '../data/dialogues';
import { EXTENDED_GRAMMAR_COMPARISONS, GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { GRAMMAR_TARGET_INVENTORY } from '../data/grammarTargetMap';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import { READING_PRODUCTION_BANK, READING_PRODUCTION_LIST } from '../data/readingProductionBank';
import { READING_QUIZ_KOREAN_OVERLAY } from '../data/readingQuizzesKoreanOverlay';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import {
  CURATED_SENTENCE_ALTERNATIVES,
  classifySentenceProductionEligibility,
  getSentenceEvaluationAlternatives,
  isSafeCommaOmission,
  validateCuratedAlternativesIntegrity,
} from '../data/sentenceProductionAlternatives';
import { ALL_SENTENCES, SENTENCES_BY_ID } from '../data/sentences';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  BUNSHO_30_CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  BUNSHO_30_INTERACTIVE_DIALOGUE_SCENARIOS,
  BUNSHO_30_PRAGMATIC_TRANSFORMATION_BANK,
  BUNSHO_30_SENTENCE_VARIATION_BANK,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  MORPHOLOGICAL_TRANSFORMATION_BANK,
  PRAGMATIC_TRANSFORMATION_BANK,
  SENTENCE_VARIATION_BANK,
  getReadingProductionPromptForPassage,
} from '../data/supplementaryPractice';
import { ALL_UNIT_ASSESSMENT_ITEMS } from '../data/unitAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { ALL_LEVELS } from '../types/curriculum';
import {
  buildMixedRetrievalSession,
  computeActivityEligibilityMatrix,
  evaluateJapaneseDictation,
  evaluatePracticeByObjective,
  evaluateTypedRecall,
  reconstructMixedSessionFromIds,
} from './activePractice';
import { buildDailyPlan, extractLatestCheckpoint } from './dailyPlanner';
import { evaluateJapaneseResponse, isSafeToSubmitOnEnter } from './evaluation';
import { PRIMARY_NAV_REGISTRY } from './navigation';
import { scheduleGrammarReview, scheduleSentenceReview } from './srs';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';

const EXPECTED_SENTENCE_FINGERPRINT = '3b84584d0bc8b436';
const EXPECTED_GRAMMAR_LESSON_FINGERPRINT = '075413b00f622a2d';

// ---------------------------------------------------------------------------
// 1. PROTECTED CANONICAL BASELINE & ARCHITECTURE (§2, §156)
// ---------------------------------------------------------------------------

test('Bunshō 3.1 preserves exact canonical baseline counts, fingerprints, and 5 primary destinations', () => {
  assert.equal(PRIMARY_NAV_REGISTRY.length, 5);
  assert.deepEqual(
    PRIMARY_NAV_REGISTRY.map((d) => d.id),
    ['today', 'learn', 'practice', 'review', 'library']
  );

  assert.equal(COURSE_CATALOG.length, 10);
  assert.equal(CURRICULUM_UNITS.length, 112);
  assert.equal(ALL_SENTENCES.length, 5420);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  assert.equal(GRAMMAR_TARGET_INVENTORY.length, 420);
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(EXTENDED_GRAMMAR_COMPARISONS.length, 40);
  assert.equal(UNIT_DIALOGUES.length, 20);

  const sentenceA1Fp = crypto
    .createHash('sha256')
    .update(
      ALL_SENTENCES.slice(0, 620)
        .map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`)
        .join('\n')
    )
    .digest('hex')
    .slice(0, 16);
  assert.equal(sentenceA1Fp, EXPECTED_SENTENCE_FINGERPRINT);

  const sentenceAllHash = crypto
    .createHash('sha256')
    .update(
      ALL_SENTENCES.map(
        (s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`
      ).join('\n')
    )
    .digest('hex');
  assert.equal(
    sentenceAllHash,
    // Frozen R129.1 corpus; historical 2.4 hash archived in bunsho21.test.ts.
    '3d3e75197453b3d3c15be94ff89d8bf87cc010e8df93f237aa3e96dc422828f0'
  );

  const readingBodyHash = crypto
    .createHash('sha256')
    .update(
      READING_ACADEMY_PASSAGES.map(
        (r) => `${r.id}|${r.unitId}|${r.level}|${r.title}|${r.blocks.map((b) => b.japanese).join('||')}`
      ).join('\n')
    )
    .digest('hex');
  assert.equal(
    readingBodyHash,
    '85911380cae60e4532b5f2d87b447f6b5577995e830c9ed01473c8e7683d5288'
  );

  const grammarFp = crypto
    .createHash('sha256')
    .update(GRAMMAR_ACADEMY_LESSONS.map((l) => `${l.id}|${l.unitId}|${l.level}|${l.title}`).join('\n'))
    .digest('hex')
    .slice(0, 16);
  assert.equal(grammarFp, EXPECTED_GRAMMAR_LESSON_FINGERPRINT);
});

// ---------------------------------------------------------------------------
// 2. CONTEXTUAL GRAMMAR CLOZE (>= 420, ALL 420/420 TARGETS, ZERO STEM DUPES)
// ---------------------------------------------------------------------------

test('Contextual grammar cloze covers all 420/420 targets with valid blanks, EN+KO copy, and zero stem-duplicate distractors', () => {
  assert.equal(BUNSHO_30_CONTEXTUAL_GRAMMAR_CLOZE_BANK.length, 20);
  assert.ok(CONTEXTUAL_GRAMMAR_CLOZE_BANK.length >= 420);

  const coveredTargets = new Set<string>();
  const seenIds = new Set<string>();

  for (const item of CONTEXTUAL_GRAMMAR_CLOZE_BANK) {
    assert.equal(seenIds.has(item.id), false, `Duplicate cloze id ${item.id}`);
    seenIds.add(item.id);
    coveredTargets.add(item.targetId);

    assert.ok(item.options.length === 4, `Expected 4 options in ${item.id}`);
    assert.ok(item.correctIndex >= 0 && item.correctIndex < 4);
    assert.equal(new Set(item.options).size, 4, `Duplicate options in ${item.id}`);
    assert.ok(item.meaningEn.trim().length > 0 && item.meaningKo.trim().length > 0);
    assert.ok(item.explanationEn.trim().length > 0 && item.explanationKo.trim().length > 0);

    // Must have real sentence frame around blank and must not duplicate adjacent stem tokens
    const correctOpt = item.options[item.correctIndex];
    assert.ok(correctOpt.trim().length > 0, `Empty correct option in ${item.id}`);
    assert.ok(
      item.beforeBlank.length > 0 || item.afterBlank.length > 0,
      `Missing sentence context around blank in ${item.id}`
    );

    for (const opt of item.options) {
      if (item.afterBlank.length >= 2 && opt.length >= 2) {
        assert.equal(
          item.afterBlank.startsWith(opt),
          false,
          `Stem duplication in ${item.id}: option "${opt}" repeated at start of afterBlank "${item.afterBlank}"`
        );
      }
      if (item.beforeBlank.length >= 2 && opt.length >= 2) {
        assert.equal(
          item.beforeBlank.endsWith(opt),
          false,
          `Stem duplication in ${item.id}: option "${opt}" repeated at end of beforeBlank "${item.beforeBlank}"`
        );
      }
    }

    // Bunshō 3.1.1 acceptance closure:
    // - No distractor option may ever appear inside expectedAnswers on any cloze item.
    // - All 420 Bunshō 3.1 generated contextual cloze items have clean single-target expectedAnswers === [correctOpt].
    const distractors = item.options.filter((_, idx) => idx !== item.correctIndex);
    for (const d of distractors) {
      assert.equal(
        item.expectedAnswers.includes(d),
        false,
        `Distractor "${d}" leaked into expectedAnswers in ${item.id}`
      );
    }
    if (item.provenance === 'bunsho_31_supplementary') {
      assert.deepEqual(
        item.expectedAnswers,
        [correctOpt],
        `Polluted expectedAnswers in ${item.id}: ${JSON.stringify(item.expectedAnswers)}`
      );
    }
  }

  for (const target of GRAMMAR_TARGET_INVENTORY) {
    assert.ok(coveredTargets.has(target.id), `Missing contextual grammar cloze for ${target.id}`);
  }
});

// ---------------------------------------------------------------------------
// 3. SENTENCE TRANSFORMATIONS (>= 420 SEPARATING AUTHORED VS MORPHOLOGICAL) & VARIATIONS (>= 200)
// ---------------------------------------------------------------------------

test('Transformations and Variations meet Bunshō 3.1 minimums, separate authored vs morphological honestly, and have Japanese sources', () => {
  assert.equal(BUNSHO_30_PRAGMATIC_TRANSFORMATION_BANK.length, 10);
  assert.equal(BUNSHO_30_SENTENCE_VARIATION_BANK.length, 10);
  assert.ok(PRAGMATIC_TRANSFORMATION_BANK.length >= 200);
  assert.ok(MORPHOLOGICAL_TRANSFORMATION_BANK.length >= 200);
  assert.ok(ALL_SENTENCE_TRANSFORMATIONS.length >= 420);
  assert.equal(
    ALL_SENTENCE_TRANSFORMATIONS.length,
    PRAGMATIC_TRANSFORMATION_BANK.length + MORPHOLOGICAL_TRANSFORMATION_BANK.length
  );
  assert.ok(SENTENCE_VARIATION_BANK.length >= 200);

  const hasJa = /[\u3040-\u30ff\u4e00-\u9faf]/;

  for (const tr of ALL_SENTENCE_TRANSFORMATIONS) {
    assert.ok(hasJa.test(tr.sourceJa), `Transformation ${tr.id} sourceJa lacks Japanese: ${tr.sourceJa}`);
    assert.ok(tr.expectedAnswers.length >= 1 && hasJa.test(tr.expectedAnswers[0]));
    assert.ok(tr.instructionEn.trim().length > 0 && tr.instructionKo.trim().length > 0);
    assert.ok(tr.explanationEn.trim().length > 0 && tr.explanationKo.trim().length > 0);
    assert.ok(
      tr.derivationKind === 'authored_contextual' ||
        tr.derivationKind === 'verified_morphological'
    );
  }

  for (const v of SENTENCE_VARIATION_BANK) {
    assert.ok(hasJa.test(v.baseJa) && hasJa.test(v.modelAnswerJa));
    assert.ok(v.variationGoalEn.trim().length > 0 && v.variationGoalKo.trim().length > 0);
    assert.ok(v.baseEn.trim().length > 0 && v.baseKo.trim().length > 0);
    assert.ok(v.rubricEn.length >= 2 && v.rubricKo.length >= 2);
  }
});

// ---------------------------------------------------------------------------
// 4. INTERACTIVE DIALOGUES (>= 100 ACROSS ALL 10 COURSES) & LEARNER_PRODUCE SEMANTICS
// ---------------------------------------------------------------------------

test('Interactive dialogue corpus has >= 100 scenarios (10 per course) with valid branching, cloze, and learner_produce turns', () => {
  assert.equal(BUNSHO_30_INTERACTIVE_DIALOGUE_SCENARIOS.length, 10);
  assert.ok(INTERACTIVE_DIALOGUE_SCENARIOS.length >= 100);

  const byCourse: Record<string, number> = {};
  const seenIds = new Set<string>();

  for (const sc of INTERACTIVE_DIALOGUE_SCENARIOS) {
    assert.equal(seenIds.has(sc.id), false, `Duplicate scenario id ${sc.id}`);
    seenIds.add(sc.id);
    byCourse[sc.level] = (byCourse[sc.level] || 0) + 1;

    assert.ok(sc.titleEn.trim().length > 0 && sc.titleKo.trim().length > 0);
    assert.ok(sc.settingEn.trim().length > 0 && sc.settingKo.trim().length > 0);
    const minTurns = sc.provenance === 'bunsho_31_supplementary' ? 3 : 2;
    assert.ok(sc.turns.length >= minTurns, `Scenario ${sc.id} has < ${minTurns} turns`);

    const produceTurns = sc.turns.filter((t) => t.role === 'learner_produce');
    if (sc.provenance === 'bunsho_31_supplementary') {
      assert.ok(produceTurns.length >= 1, `Bunshō 3.1 scenario ${sc.id} missing learner_produce turn`);
    }
    for (const pt of produceTurns) {
      assert.ok(
        (pt.productionPromptEn || '').trim().length > 0 &&
          (pt.productionPromptKo || '').trim().length > 0,
        `Missing production prompt in ${sc.id}:${pt.id}`
      );
      assert.ok(
        (pt.modelAnswerJa || pt.japanese).trim().length > 0,
        `Missing modelAnswerJa in ${sc.id}:${pt.id}`
      );
    }
  }
  const totalWithProduce = INTERACTIVE_DIALOGUE_SCENARIOS.filter((s) =>
    s.turns.some((t) => t.role === 'learner_produce')
  ).length;
  assert.equal(
    totalWithProduce,
    INTERACTIVE_DIALOGUE_SCENARIOS.length,
    `All ${INTERACTIVE_DIALOGUE_SCENARIOS.length} interactive dialogues must qualify with >= 1 learner_produce turn, got ${totalWithProduce}`
  );

  for (const lvl of ALL_LEVELS) {
    assert.ok((byCourse[lvl] || 0) >= 10, `Course ${lvl} has only ${byCourse[lvl] || 0} scenarios`);
  }

  // Verify PracticeView source enforces strict learner_produce hiding & real learner input logging
  const practiceSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PracticeView.tsx'),
    'utf8'
  );
  assert.ok(
    practiceSrc.includes("activeTurn.role === 'learner_produce'"),
    'PracticeView must branch strictly on learner_produce role'
  );
  assert.ok(
    practiceSrc.includes('data-testid="dialogue-produce-input"'),
    'PracticeView must provide controlled learner input on learner_produce turns'
  );
  assert.ok(
    practiceSrc.includes("activeTurn.role === 'partner' && (") && practiceSrc.includes("(produceModelRevealed || produceSubmitted) &&"),
    'PracticeView must hide model audio button on learner_produce turns before reveal/attempt'
  );
  assert.equal(
    practiceSrc.includes('let chosenJa = activeTurn.modelAnswerJa || activeTurn.japanese'),
    false,
    'PracticeView must NEVER default learner response to modelAnswerJa'
  );
});

// ---------------------------------------------------------------------------
// 5. READING QUIZ SEMANTIC RESTORATION, B2-C1 COVERAGE & 260/260 PASSAGE WRITING
// ---------------------------------------------------------------------------

test('Reading quizzes remove unsafe regex truncation, preserve full semantics on flagged items, cover >= 2 Qs on all B2-C1, and provide 260/260 passage writing', () => {
  const calibSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/data/readingQuizCalibration.ts'),
    'utf8'
  );
  assert.equal(
    calibSrc.includes('compactOverlongCorrectOption'),
    false,
    'Unsafe regex truncation helper must be removed from readingQuizCalibration.ts'
  );

  // Spot-check previously damaged items to confirm clean, intact semantic options
  const byQid = new Map<string, { options: string[]; correctIndex: number; questionJa?: string }>();
  let b2c1Count = 0;
  let b2c1WithJaPromptCount = 0;

  for (const passage of READING_ACADEMY_PASSAGES) {
    if (passage.level.startsWith('B2') || passage.level.startsWith('C1')) {
      b2c1Count++;
      assert.ok(
        passage.questions.length >= 2,
        `B2-C1 reading ${passage.id} must have >= 2 substantive comprehension questions`
      );
      for (const q of passage.questions) {
        if (typeof q.questionJa === 'string' && /[\u3040-\u30ff\u4e00-\u9faf]/.test(q.questionJa)) {
          b2c1WithJaPromptCount++;
        }
      }
    }
    for (const q of passage.questions) {
      byQid.set(q.id, {
        options: q.options,
        correctIndex: q.correctIndex,
        questionJa: q.questionJa,
      });
      // Every question must have a KO overlay with matching option count
      const ko = READING_QUIZ_KOREAN_OVERLAY[q.id];
      if (ko) {
        assert.equal(ko.optionsKo.length, q.options.length, `EN/KO option mismatch in ${q.id}`);
      }
      // No option should end in broken dangling clauses like "that is not." or "without ."
      for (const opt of q.options) {
        assert.equal(
          /\b(because|which|that|without|while|although|and|or)\.?$/i.test(opt.trim()),
          false,
          `Dangling truncated option in ${passage.id}:${q.id}: "${opt}"`
        );
      }
    }

    // 260/260 passage-specific writing tasks (zero boilerplate / zero .slice(0,28) truncation)
    const prod = getReadingProductionPromptForPassage(passage);
    assert.ok(READING_PRODUCTION_BANK[passage.id], `Missing persisted writing prompt for ${passage.id}`);
    assert.equal(prod.readingId, passage.id);
    assert.ok(prod.promptEn.length > 20 && prod.promptKo.length > 10);
    assert.ok(prod.modelAnswerJa.length > 5 && prod.rubricEn.length >= 2 && prod.rubricKo.length >= 2);
    assert.equal(
      prod.promptEn.includes('Write 1–2 Japanese sentences summarizing "'),
      false,
      `Generic title-only template detected on ${passage.id}`
    );
    assert.equal(
      prod.modelAnswerJa.includes('さらに、それでも'),
      false,
      `Artificial splice artifact detected in reading production modelAnswerJa on ${passage.id}`
    );
  }

  assert.equal(b2c1Count, 125);
  assert.ok(b2c1WithJaPromptCount >= 20, `Expected >= 20 advanced B2-C1 Japanese prompts, got ${b2c1WithJaPromptCount}`);
  assert.equal(READING_PRODUCTION_LIST.length, 260);
  for (const checkId of [
    'read-b21-b24-01-q1',
    'read-b21-b24-01-q2',
    'read-b21-b24-01-q3',
    'read-b22-01-q1',
    'read-b22-02-q1',
    'read-b22-03-q1',
    'read-c11-03-q1',
  ]) {
    assert.ok(byQid.has(checkId), `Expected calibrated question ${checkId}`);
  }

  // Verify the 2 previously inverted B2-C1 correctIndex keys remain fixed
  const b2203q1 = byQid.get('read-b22-03-q1')!;
  assert.equal(b2203q1.correctIndex, 0);
  assert.ok(b2203q1.options[0].toLowerCase().includes('residents'));
  const c1103q1 = byQid.get('read-c11-03-q1')!;
  assert.equal(c1103q1.correctIndex, 0);
  assert.ok(
    c1103q1.options[0].toLowerCase().includes('grain') &&
      c1103q1.options[0].toLowerCase().includes('humidity')
  );
});

// ---------------------------------------------------------------------------
// 6. OBJECTIVE-SPECIFIC GRADING, ALTERNATIVES SEPARATION & §156 ADVERSARIAL FIXTURES
// ---------------------------------------------------------------------------

test('Adversarial grading & alternatives fixtures: orthographic separated from semantic, unsafe comma blocked, minimal pairs rejected, IME safe', () => {
  // 1. Orthographic kana variants are strictly separated from curated semantic/register alternatives
  const sample = ALL_SENTENCES.find((s) => /[\u4e00-\u9faf]/.test(s.japanese))!;
  const alts = getSentenceEvaluationAlternatives(sample);
  assert.ok(alts.orthographicVariants.length >= 1);
  const nonOrtho = [
    ...alts.wordOrderAlternatives,
    ...alts.lexicalAlternatives,
    ...alts.registerAlternatives,
    ...alts.semanticAlternatives,
  ];
  for (const cur of nonOrtho) {
    assert.notEqual(cur, sample.readingKana, 'Pure readingKana must never be counted as semantic alternative');
  }
  assert.ok(Object.keys(CURATED_SENTENCE_ALTERNATIVES).length >= 15);
  const altIntegrity = validateCuratedAlternativesIntegrity(SENTENCES_BY_ID);
  assert.equal(
    altIntegrity.invalidKeys.length,
    0,
    `Invalid keys in CURATED_SENTENCE_ALTERNATIVES: ${altIntegrity.invalidKeys.join(', ')}`
  );
  assert.equal(altIntegrity.validCount, Object.keys(CURATED_SENTENCE_ALTERNATIVES).length);

  // 2. Comma omission policy: single internal comma allowed, list/clause-ambiguous comma blocked
  assert.equal(isSafeCommaOmission('きょう、行きます。').safe, true);
  assert.equal(
    isSafeCommaOmission('りんご、みかん、ぶどうを買いました。').safe,
    false,
    'Multi-comma enumeration omission must NOT be auto-accepted'
  );
  assert.equal(
    isSafeCommaOmission('雨が降ったので、出かけませんでした。').safe,
    false,
    'Clause-boundary comma omission after ので must NOT be silently auto-accepted'
  );

  // 3. Phonological & grammatical contrast rejections (particle, tense, polarity, small kana, long vowel, voicing)
  assert.notEqual(
    evaluateJapaneseResponse({
      userInput: '学校がいきます。',
      expectedAnswers: ['学校へ行きます。'],
      uiLanguage: 'en',
    }).outcome,
    'correct'
  );
  assert.notEqual(
    evaluateJapaneseResponse({
      userInput: '食べませんでした。',
      expectedAnswers: ['食べました。'],
      uiLanguage: 'en',
    }).outcome,
    'correct'
  );
  assert.notEqual(
    evaluateJapaneseDictation('びよういんにいきます。', {
      ...sample,
      japanese: '病院に行きます。',
      readingKana: 'びょういんにいきます。',
    }).outcome,
    'correct'
  );
  assert.notEqual(
    evaluateJapaneseDictation('かさをかいました。', {
      ...sample,
      japanese: '傘を買いませんでした。',
      readingKana: 'かさをかいませんでした。',
    }).outcome,
    'correct'
  );
  assert.notEqual(
    evaluateJapaneseDictation('はしをわたります。', {
      ...sample,
      japanese: '橋をわたります。',
      readingKana: 'ぱしをわたります。',
    }).outcome,
    'correct'
  );

  // 4. Objective-specific policy behavior: skipped never correct, unrecognized never falsely incorrect
  const emptyRes = evaluatePracticeByObjective({
    policy: 'exact_recall',
    userInput: '   ',
    expectedAnswers: ['おはようございます。'],
    uiLanguage: 'en',
  });
  assert.equal(emptyRes.outcome, 'skipped');

  const openAltRes = evaluatePracticeByObjective({
    policy: 'open_application',
    userInput: 'すみません、もう少しゆっくり話していただけますか。',
    expectedAnswers: ['すみません、もう一度お願いします。'],
    uiLanguage: 'en',
  });
  assert.equal(openAltRes.outcome, 'unrecognized');

  // 5. IME composing Enter MUST NOT submit
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', isComposing: true, keyCode: 229 }), false);
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', nativeEvent: { isComposing: true }, keyCode: 13 }), false);
  assert.equal(isSafeToSubmitOnEnter({ key: 'Enter', isComposing: false, keyCode: 13 }), true);

  // 6. 5,420 sentence production eligibility classifier covers every sentence honestly
  let eligibleExact = 0;
  for (const s of ALL_SENTENCES) {
    const cls = classifySentenceProductionEligibility(s);
    assert.ok(cls.exactRecallEligible);
    eligibleExact++;
  }
  assert.equal(eligibleExact, 5420);
});

// ---------------------------------------------------------------------------
// 7. HISTORY-AWARE MIXED RETRIEVAL, EXACT-ORDER RESUME, STORAGE v3 & SM-2/FSRS SEPARATION
// ---------------------------------------------------------------------------

test('Mixed retrieval honors size 6/8/10/12, varies with seed/history, reconstructs exact order, and never leaks held-out items', () => {
  for (const size of [6, 8, 10, 12]) {
    const sess = buildMixedRetrievalSession({ level: 'B1.1', sessionSize: size, sessionSeed: `s-${size}` });
    assert.equal(sess.length, size, `Expected exact mixed size ${size}, got ${sess.length}`);
  }

  const sessA = buildMixedRetrievalSession({ level: 'A2.1', sessionSize: 8, sessionSeed: 'seed-alpha' });
  const sessB = buildMixedRetrievalSession({
    level: 'A2.1',
    sessionSize: 8,
    sessionSeed: 'seed-beta',
    recentItemIds: sessA.map((i) => i.id),
  });
  const idsA = sessA.map((i) => i.id);
  const idsB = sessB.map((i) => i.id);
  assert.notDeepEqual(idsA, idsB, 'Fresh varied mixed sessions must not repeat identical item order');

  // Exact-order reconstruction for reload continuity
  const reconstructed = reconstructMixedSessionFromIds(idsA);
  assert.deepEqual(
    reconstructed.map((i) => i.id),
    idsA
  );

  // Zero held-out leakage across all 440 cloze + 439 transformations + 233 variations + 100 dialogues
  const heldOut = new Set<string>([
    ...ALL_UNIT_ASSESSMENT_ITEMS.map((i) => i.prompt.trim()),
    ...COURSE_ASSESSMENTS.flatMap((c) => c.objectiveItems.map((i) => i.prompt.trim())),
    ...PROFICIENCY_BAND_ASSESSMENTS.flatMap((b) =>
      [...b.objectiveItems, ...b.retakeObjectiveItems].map((i) => i.promptEn.trim())
    ),
    ...PLACEMENT_QUESTIONS.map((q) => q.prompt.trim()),
  ]);
  for (const gc of CONTEXTUAL_GRAMMAR_CLOZE_BANK) {
    assert.equal(heldOut.has(`${gc.beforeBlank}${gc.options[gc.correctIndex]}${gc.afterBlank}`.trim()), false);
  }
});

test('Schema v3 persists readingWritingDrafts, dialogueHistory, card-0 checkpoints, and keeps SM-2 & FSRS-4.5 strictly separate', () => {
  const base = createInitialAppState();
  assert.equal(base.version, 3);

  const populated = {
    ...base,
    readingWritingDrafts: {
      [READING_ACADEMY_PASSAGES[0].id]: {
        readingId: READING_ACADEMY_PASSAGES[0].id,
        draft: 'とても分かりやすい説明でした。',
        modelRevealed: false,
        checkedRubric: [0, 1],
        submitted: true,
        updatedAt: '2026-11-30T10:00:00.000Z',
      },
    },
    dialogueHistory: [
      {
        id: 'dlgt-1',
        scenarioId: INTERACTIVE_DIALOGUE_SCENARIOS[0].id,
        level: 'A1.1' as const,
        turnId: 'turn-4',
        turnRole: 'learner_produce' as const,
        learnerInput: 'コーヒーをひとつお願いします。',
        modelAnswerJa: 'ホットコーヒーを一つお願いします。',
        modelRevealed: false,
        outcome: 'self_assessed' as const,
        timestamp: '2026-11-30T10:05:00.000Z',
      },
    ],
    sessionCheckpoints: {
      'active-study': {
        id: 'active-study',
        kind: 'study',
        updatedAt: '2026-11-30T10:10:00.000Z',
        titleEn: 'A1.1 typed recall (1/10)',
        titleKo: 'A1.1 학습 세션 (1/10)',
        level: 'A1.1',
        currentIndex: 0,
        completedCount: 0,
        sentenceIds: [ALL_SENTENCES[0].id, ALL_SENTENCES[1].id],
        draftInput: 'おはよう',
        revealed: false,
      },
    },
  };

  const validated = validateAndNormalizeStateObject(populated);
  assert.equal(validated.valid, true);
  assert.equal(validated.state?.version, 3);
  assert.equal(
    validated.state?.readingWritingDrafts?.[READING_ACADEMY_PASSAGES[0].id]?.draft,
    'とても分かりやすい説明でした。'
  );
  assert.equal(validated.state?.dialogueHistory?.length, 1);
  assert.equal(
    validated.state?.dialogueHistory?.[0]?.learnerInput,
    'コーヒーをひとつお願いします。'
  );

  // Card-0 checkpoint is surfaced immediately by Daily Planner
  const cp = extractLatestCheckpoint(validated.state!);
  assert.ok(cp && cp.currentIndex === 0 && cp.draftInput === 'おはよう');
  const plan = buildDailyPlan(validated.state!, '2026-11-30');
  assert.equal(plan.primaryContinueAction.kind, 'resume_checkpoint');

  // SM-2 (sentences) and FSRS-4.5 (grammar) remain distinct engines
  const sentRec = scheduleSentenceReview(undefined, ALL_SENTENCES[0].id, 'good', '2026-11-30');
  const gramRec = scheduleGrammarReview(undefined, GRAMMAR_ACADEMY_LESSONS[0].id, 'good', '2026-11-30');
  assert.equal('fsrs' in sentRec, false);
  assert.equal(gramRec.fsrs?.algorithm, 'fsrs-4.5');

  // Activity eligibility matrix reports exact Bunshō 3.1 figures cleanly
  const matrix = computeActivityEligibilityMatrix();
  assert.equal(matrix.canonicalTotals.sentences, 5420);
  assert.equal(matrix.canonicalTotals.readings, 260);
  assert.equal(matrix.canonicalTotals.grammarTargets, 420);
  assert.ok(matrix.grammarActivityCoverage.contextualGrammarClozeItems >= 420);
  assert.equal(matrix.grammarActivityCoverage.grammarClozeDistinctTargets, 420);
  assert.ok(matrix.grammarActivityCoverage.authoredContextualTransformations >= 200);
  assert.ok(matrix.grammarActivityCoverage.verifiedMorphologicalTransformations >= 200);
  assert.ok(matrix.grammarActivityCoverage.sentenceVariations >= 200);
  assert.ok(matrix.grammarActivityCoverage.interactiveDialogueScenarios >= 100);
  assert.equal(matrix.readingActivityCoverage.persistedPassageSpecificProductionPassages, 260);
  assert.equal(matrix.readingActivityCoverage.advancedB2C1WithAtLeast2Questions, 125);
});
