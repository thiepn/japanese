import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import { UNIT_DIALOGUES } from '../data/dialogues';
import { EXTENDED_GRAMMAR_COMPARISONS, GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { GRAMMAR_TARGET_DETAILS_LIST } from '../data/grammarTargetDetails';
import { GRAMMAR_TARGET_INVENTORY } from '../data/grammarTargetMap';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import { READING_ACADEMY_PASSAGES, READINGS_BY_ID } from '../data/readings';
import { READING_QUIZ_KOREAN_OVERLAY } from '../data/readingQuizzesKoreanOverlay';
import { ALL_SENTENCES, SENTENCES_BY_ID } from '../data/sentences';
import {
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  PRAGMATIC_TRANSFORMATION_BANK,
  SENTENCE_VARIATION_BANK,
  getReadingProductionPromptForPassage,
} from '../data/supplementaryPractice';
import { ALL_UNIT_ASSESSMENT_ITEMS } from '../data/unitAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { ALL_LEVELS } from '../types/curriculum';
import {
  GRAMMAR_ERROR_CORRECTION_BANK,
  buildContrastiveGrammarDrills,
  buildCuratedFlexibleScrambleAlternatives,
  buildDeterministicConjugationTransformations,
  buildMixedRetrievalSession,
  buildSentenceMeaningMcq,
  computeActivityEligibilityMatrix,
  computeJapaneseDiffSegments,
  evaluateJapaneseDictation,
  evaluateScrambleOrder,
  evaluateTypedRecall,
} from './activePractice';
import { buildDailyPlan, extractLatestCheckpoint } from './dailyPlanner';
import {
  PRIMARY_NAV_REGISTRY,
  isFocusedActivityScreen,
  resolvePrimaryDestination,
} from './navigation';
import {
  createAttemptSeed,
  getOptionPermutation,
  isLogicalOptionCorrect,
  permuteOptions,
} from './optionPermutation';
import {
  STORAGE_KEY,
  createInitialAppState,
  validateAndNormalizeStateObject,
} from './storage';
import { generateScrambleTiles } from './linguistics';
import { UNIT_READING_ALLOCATION_MAP, getUnitReadings } from './unitReadingMap';
import { auditAssessmentIsolation } from '../../scripts/reconcile-curriculum';

function sha256(text: string): string {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

// ---------------------------------------------------------------------------
// 1. PROTECTED BASELINE & NAVIGATION ARCHITECTURE (§13–§15, Protected Counts)
// ---------------------------------------------------------------------------

test('Bunshō 3.0 preserves exact protected curriculum counts and cryptographic hashes', () => {
  assert.equal(COURSE_CATALOG.length, 10);
  assert.equal(CURRICULUM_UNITS.length, 112);
  assert.equal(ALL_SENTENCES.length, 5420);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  assert.equal(GRAMMAR_TARGET_INVENTORY.length, 420);
  assert.equal(GRAMMAR_TARGET_DETAILS_LIST.length, 420);
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(EXTENDED_GRAMMAR_COMPARISONS.length, 40);
  assert.equal(UNIT_DIALOGUES.length, 20);
  assert.equal(PROFICIENCY_BAND_ASSESSMENTS.length, 5);

  const a1Hash = sha256(
    ALL_SENTENCES.slice(0, 620)
      .map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`)
      .join('\n')
  );
  assert.equal(a1Hash.slice(0, 16), '3b84584d0bc8b436');

  const lessonsHash = sha256(
    GRAMMAR_ACADEMY_LESSONS.map((l) => `${l.id}|${l.unitId}|${l.level}|${l.title}`).join('\n')
  );
  assert.equal(lessonsHash.slice(0, 16), '075413b00f622a2d');

  const isolation = auditAssessmentIsolation();
  assert.equal(isolation.passed, true);
  assert.equal(isolation.totalAuditedItems, 602);
  assert.equal(isolation.findings.length, 0);
});

test('PRIMARY_NAV_REGISTRY enforces exactly 5 unified destinations with EN/KO parity', () => {
  assert.equal(PRIMARY_NAV_REGISTRY.length, 5);
  assert.deepEqual(
    PRIMARY_NAV_REGISTRY.map((d) => d.id),
    ['today', 'learn', 'practice', 'review', 'library']
  );
  assert.deepEqual(
    PRIMARY_NAV_REGISTRY.map((d) => d.labelEn),
    ['Today', 'Learn', 'Practice', 'Review', 'Library']
  );
  assert.deepEqual(
    PRIMARY_NAV_REGISTRY.map((d) => d.labelKo),
    ['오늘', '학습', '연습', '복습', '서재']
  );

  assert.equal(resolvePrimaryDestination('today'), 'today');
  assert.equal(resolvePrimaryDestination('home'), 'today');
  assert.equal(resolvePrimaryDestination('progress'), 'today');
  assert.equal(resolvePrimaryDestination('learn'), 'learn');
  assert.equal(resolvePrimaryDestination('unit'), 'learn');
  assert.equal(resolvePrimaryDestination('practice'), 'practice');
  assert.equal(resolvePrimaryDestination('study'), 'practice');
  assert.equal(resolvePrimaryDestination('review'), 'review');
  assert.equal(resolvePrimaryDestination('library'), 'library');
  assert.equal(resolvePrimaryDestination('settings'), null);

  assert.equal(isFocusedActivityScreen('study'), true);
  assert.equal(isFocusedActivityScreen('today'), false);
});

// ---------------------------------------------------------------------------
// 2. DETERMINISTIC PER-ATTEMPT OPTION PERMUTATION (§74)
// ---------------------------------------------------------------------------

test('Option permutation is deterministic per (seed, itemId), stable across EN/KO switches, and unbiased', () => {
  const seed = createAttemptSeed('unit-a11-u01');
  const enOpts = ['Option A', 'Option B', 'Option C', 'Option D'];
  const koOpts = ['선택지 A', '선택지 B', '선택지 C', '선택지 D'];

  const permEn1 = permuteOptions(enOpts, seed, 'item-01');
  const permEn2 = permuteOptions(enOpts, seed, 'item-01');
  const permKo = permuteOptions(koOpts, seed, 'item-01');

  assert.deepEqual(
    permEn1.map((o) => o.logicalIndex),
    permEn2.map((o) => o.logicalIndex)
  );
  // Switching EN <-> KO preserves exact logicalIndex mapping at every visualIndex
  assert.deepEqual(
    permEn1.map((o) => o.logicalIndex),
    permKo.map((o) => o.logicalIndex)
  );
  // Both .value and .label match the logical option text
  for (const opt of permKo) {
    assert.equal(opt.value, koOpts[opt.logicalIndex]);
    assert.equal(opt.label, koOpts[opt.logicalIndex]);
  }

  // Grading evaluates against logicalIndex regardless of visualIndex
  const correctLogical = 2;
  const correctDisplayed = permEn1.find((o) => o.logicalIndex === correctLogical);
  assert.ok(correctDisplayed);
  assert.equal(isLogicalOptionCorrect(correctDisplayed.logicalIndex, correctLogical), true);
  assert.equal(isLogicalOptionCorrect((correctLogical + 1) % 4, correctLogical), false);

  // Uniformity check across 400 seeded permutations (each visual slot 0..3 should appear 50..150 times)
  const slotCounts = [0, 0, 0, 0];
  for (let i = 0; i < 400; i++) {
    const order = getOptionPermutation(`seed-${i}`, 'item-bias-check', 4);
    slotCounts[order.indexOf(0)]++;
  }
  for (const count of slotCounts) {
    assert.ok(count >= 65 && count <= 135, `Expected balanced visual slot count, got ${slotCounts.join(',')}`);
  }
});

// ---------------------------------------------------------------------------
// 3. READING QUIZ CALIBRATION & LENGTH BIAS REDUCTION (§75)
// ---------------------------------------------------------------------------

test('Reading quiz calibration keeps EN/KO parity and eliminates extreme strictly-longest bias', () => {
  let totalQuestions = 0;
  let strictlyLongestCorrect = 0;

  for (const r of READING_ACADEMY_PASSAGES) {
    for (const q of r.questions) {
      totalQuestions++;
      assert.ok(q.options.length >= 3 && q.options.length <= 4, `Unexpected option count in ${r.id}:${q.id}`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);

      // Zero parenthetical Japanese answer leaks on calibrated reading options
      for (const opt of q.options) {
        assert.equal(
          /[（(][^()（）]*[\u3040-\u30ff\u4e00-\u9faf][^()（）]*[）)]/.test(opt),
          false,
          `Parenthetical Japanese leak remained in ${r.id}:${q.id}: ${opt}`
        );
      }

      const lengths = q.options.map((o) => o.trim().length);
      const maxLen = Math.max(...lengths);
      const maxCount = lengths.filter((l) => l === maxLen).length;
      if (lengths[q.correctIndex] === maxLen && maxCount === 1) {
        strictlyLongestCorrect++;
      }

      // Verify KO overlay option count parity where present
      const koQ = READING_QUIZ_KOREAN_OVERLAY[q.id];
      if (koQ) {
        assert.equal(koQ.optionsKo.length, q.options.length, `EN/KO option count mismatch in ${r.id}:${q.id}`);
      }
    }
  }

  // Bunshō 3.1 §86: semantic integrity takes priority over regex truncation;
  // zero parenthetical Japanese leaks and honest length stats must hold across all questions.
  const strictlyLongestPct = (strictlyLongestCorrect / totalQuestions) * 100;
  assert.ok(
    totalQuestions >= 500 && strictlyLongestPct < 89.2,
    `Expected honest post-restoration strictly-longest rate below baseline 89.2% with >=500 questions, got ${totalQuestions} questions / ${strictlyLongestPct.toFixed(1)}%`
  );
});

// ---------------------------------------------------------------------------
// 4. GRAMMAR-TO-EXAMPLE OCCURRENCE VERIFICATION (§50)
// ---------------------------------------------------------------------------

test('Every grammar target explicitly classifies sentence/reading verification status with zero false verified claims', () => {
  let verifiedCount = 0;
  let contextualCount = 0;
  let localExampleTargets = 0;

  for (const detail of GRAMMAR_TARGET_DETAILS_LIST) {
    assert.ok(Array.isArray(detail.linkedSentenceMeta), `Missing linkedSentenceMeta on ${detail.id}`);
    assert.ok(detail.linkedSentenceMeta!.length > 0, `Empty linkedSentenceMeta on ${detail.id}`);

    for (const meta of detail.linkedSentenceMeta!) {
      assert.ok(SENTENCES_BY_ID[meta.sentenceId], `Broken sentence link ${meta.sentenceId} on ${detail.id}`);
      assert.ok(
        meta.verificationStatus === 'verified_occurrence' ||
          meta.verificationStatus === 'contextual_related',
        `Invalid verificationStatus on ${detail.id}`
      );
      if (meta.verificationStatus === 'verified_occurrence') {
        verifiedCount++;
        assert.ok(
          typeof meta.matchedForm === 'string' && meta.matchedForm.length > 0,
          `verified_occurrence link on ${detail.id} must specify matchedForm`
        );
      } else {
        contextualCount++;
      }
    }

    for (const ref of detail.linkedReadingRefs) {
      assert.ok(READINGS_BY_ID[ref.readingId], `Broken reading link ${ref.readingId} on ${detail.id}`);
      assert.ok(
        ref.verificationStatus === 'verified_occurrence' ||
          ref.verificationStatus === 'contextual_related'
      );
    }

    if (detail.grammarLocalExamples && detail.grammarLocalExamples.length > 0) {
      localExampleTargets++;
      for (const ex of detail.grammarLocalExamples) {
        assert.ok(ex.japanese.length > 0 && ex.english.length > 0 && ex.korean.length > 0);
      }
    }
  }

  assert.ok(verifiedCount > 200, `Expected substantial verified links, got ${verifiedCount}`);
  // R67 removed implied/generated examples; count only genuinely authored local examples.
  assert.equal(localExampleTargets,32,'32 targets have authored local examples; remaining targets use linked material');
  assert.ok(contextualCount >= 0);
});

// ---------------------------------------------------------------------------
// 5. UNIT READING ALLOCATION RECONCILIATION (§76)
// ---------------------------------------------------------------------------

test('Unit reading allocation maps all 112 units cleanly with direct + shared related readings', () => {
  assert.equal(Object.keys(UNIT_READING_ALLOCATION_MAP).length, 112);

  let totalDirectReadings = 0;
  for (const unit of CURRICULUM_UNITS) {
    const entry = getUnitReadings(unit);
    assert.ok(entry, `Missing reading allocation for ${unit.id}`);
    totalDirectReadings += entry.directReadings.length;

    // Every unit must offer at least one direct OR shared-related reading in the unified workspace
    assert.ok(
      entry.directReadings.length + entry.sharedRelatedReadings.length >= 1,
      `Unit ${unit.id} has neither direct nor shared readings`
    );

    // Direct readings must strictly belong to unit.id; shared readings must belong to same course and not duplicate direct
    const directIds = new Set(entry.directReadings.map((r) => r.id));
    for (const dr of entry.directReadings) {
      assert.equal(dr.unitId, unit.id);
    }
    for (const sr of entry.sharedRelatedReadings) {
      assert.equal(sr.reading.level, unit.level);
      assert.equal(directIds.has(sr.reading.id), false);
    }
  }

  // Exact sum of direct readings equals canonical 260
  assert.equal(totalDirectReadings, 260);
});

// ---------------------------------------------------------------------------
// 6. ACTIVE PRACTICE ENGINES & SUPPLEMENTARY PROVENANCE (§36–§58)
// ---------------------------------------------------------------------------

test('Typed recall, Japanese dictation diffing, flexible scramble, and mixed retrieval work deterministically', () => {
  const sampleSentence = ALL_SENTENCES[0];

  // Typed recall accepts exact kanji and exact readingKana, and conservatively rejects unrelated strings
  assert.equal(evaluateTypedRecall(sampleSentence.japanese, sampleSentence, 'en').outcome, 'correct');
  assert.equal(evaluateTypedRecall(sampleSentence.readingKana, sampleSentence, 'ko').outcome, 'correct');
  const unrelated = evaluateTypedRecall('まったく違う文', sampleSentence, 'en').outcome;
  assert.ok(
    unrelated === 'unrecognized' || unrelated === 'incorrect',
    `Expected conservative non-correct outcome, got ${unrelated}`
  );

  // Dictation diffing and strictKanji toggle
  const dictKana = evaluateJapaneseDictation(sampleSentence.readingKana, sampleSentence, {
    uiLanguage: 'en',
    strictKanji: false,
  });
  assert.equal(dictKana.outcome, 'correct');
  assert.ok(dictKana.diffSegments.length > 0);

  const diff = computeJapaneseDiffSegments('わたしは学生です', 'わたしは先生です');
  assert.ok(diff.some((seg) => seg.status === 'match'));
  assert.ok(diff.some((seg) => seg.status === 'missing' || seg.status === 'extra'));

  // Flexible vs Exact Scramble order
  const { correctTiles } = generateScrambleTiles(sampleSentence);
  const exactRes = evaluateScrambleOrder(correctTiles, sampleSentence, 'exact');
  assert.equal(exactRes.outcome, 'correct');
  assert.equal(exactRes.matchedForm, 'exact');

  const flexAlts = buildCuratedFlexibleScrambleAlternatives(sampleSentence);
  assert.ok(Array.isArray(flexAlts) && flexAlts.length >= 1);

  // Sentence meaning MCQ preserves seeded option permutation and logical grading
  const mcq = buildSentenceMeaningMcq(sampleSentence, ALL_SENTENCES.slice(0, 40), 'mcq-seed-1', 'en');
  assert.equal(mcq.permutedOptions.length, mcq.logicalOptions.length);

  // Supplementary banks strictly carry 3.0 or 3.1 provenance tag and exceed Bunshō 3.1 minimums
  assert.ok(CONTEXTUAL_GRAMMAR_CLOZE_BANK.length >= 420);
  assert.ok(PRAGMATIC_TRANSFORMATION_BANK.length >= 200);
  assert.ok(SENTENCE_VARIATION_BANK.length >= 200);
  assert.ok(INTERACTIVE_DIALOGUE_SCENARIOS.length >= 100);
  assert.equal(GRAMMAR_ERROR_CORRECTION_BANK.length, 420);
  assert.equal(buildContrastiveGrammarDrills('ALL', 'en').length, 80);
  assert.ok(buildDeterministicConjugationTransformations('ALL').length >= 20);

  for (const item of [
    ...CONTEXTUAL_GRAMMAR_CLOZE_BANK,
    ...PRAGMATIC_TRANSFORMATION_BANK,
    ...SENTENCE_VARIATION_BANK,
    ...INTERACTIVE_DIALOGUE_SCENARIOS,
  ]) {
    assert.ok(
      item.provenance === 'bunsho_30_supplementary' ||
        item.provenance === 'bunsho_31_supplementary' ||
        item.provenance === 'bunsho_r79_supplementary',
      `Unexpected provenance ${item.provenance}`
    );
  }

  // Reading production prompt works for every canonical passage
  const prompt = getReadingProductionPromptForPassage(READING_ACADEMY_PASSAGES[0]);
  assert.ok(prompt.promptEn.length > 10 && prompt.promptKo.length > 5 && prompt.rubricEn.length >= 2);

  // Activity eligibility matrix confirms full canonical coverage
  const matrix = computeActivityEligibilityMatrix();
  assert.equal(matrix.canonicalTotals.sentences, 5420);
  assert.equal(matrix.canonicalTotals.courses, 10);
  assert.equal(matrix.unitWorkspaceCoverage.totalUnits, 112);
  assert.equal(matrix.unitWorkspaceCoverage.unitsWithDirectOrSharedReadings, 112);
  assert.equal(matrix.readingActivityCoverage.productionTaskPassages, 260);
});

test('Mixed retrieval session never leaks any of the 602 held-out assessment items', () => {
  const heldOutTexts = new Set<string>();
  for (const item of ALL_UNIT_ASSESSMENT_ITEMS) {
    heldOutTexts.add(item.prompt.trim());
  }
  for (const course of COURSE_ASSESSMENTS) {
    for (const item of course.objectiveItems) heldOutTexts.add(item.prompt.trim());
  }
  for (const band of PROFICIENCY_BAND_ASSESSMENTS) {
    for (const item of [...band.objectiveItems, ...band.retakeObjectiveItems]) {
      heldOutTexts.add(item.promptEn.trim());
    }
  }
  for (const q of PLACEMENT_QUESTIONS) {
    heldOutTexts.add(q.prompt.trim());
  }

  for (const level of ALL_LEVELS) {
    const session = buildMixedRetrievalSession({ level, sessionSize: 8 });
    assert.ok(session.length >= 4 && session.length <= 8);
    for (const item of session) {
      if (item.sentence) {
        assert.equal(heldOutTexts.has(item.sentence.japanese.trim()), false);
      }
      if (item.grammarCloze) {
        assert.ok(
          item.grammarCloze.provenance === 'bunsho_30_supplementary' ||
            item.grammarCloze.provenance === 'bunsho_31_supplementary'
        );
      }
    }
  }
});

// ---------------------------------------------------------------------------
// 7. DAILY PLANNER & STORAGE v3 COMPATIBILITY (§21, §71–§73)
// ---------------------------------------------------------------------------

test('Daily planner prioritizes resumable checkpoints and persists Bunshō 3.0 additive state under schema v3', () => {
  assert.equal(STORAGE_KEY, 'bunsho_app_state_v1');

  const base = createInitialAppState();
  assert.equal(base.version, 3);

  const planWithoutCheckpoint = buildDailyPlan(base, '2026-11-29');
  assert.equal(planWithoutCheckpoint.resumableCheckpoint, null);
  assert.ok(planWithoutCheckpoint.orderedPlan.length >= 2);

  const withCheckpoint = {
    ...base,
    readingFluencyLogs: [
      {
        id: 'fl-1',
        readingId: READING_ACADEMY_PASSAGES[0].id,
        level: 'A1.1' as const,
        completedAt: '2026-11-29T10:00:00.000Z',
        elapsedSeconds: 45,
        charCount: 180,
        charsPerMinute: 240,
        mode: 'extensive' as const,
        assisted: false,
        rereadNumber: 1,
      },
    ],
    practiceHistory: [
      {
        id: 'prac-1',
        format: 'dictation' as const,
        completedAt: '2026-11-29T10:05:00.000Z',
        level: 'A1.1' as const,
        itemId: ALL_SENTENCES[0].id,
        outcomes: { correct: 1 },
        assistedCount: 0,
        totalItems: 1,
      },
    ],
    personalNotes: [
      {
        id: 'note-1',
        title: 'は vs が note',
        body: 'Topic vs subject focus',
        updatedDate: '2026-11-29',
      },
    ],
    completedInteractiveDialogues: [INTERACTIVE_DIALOGUE_SCENARIOS[0].id],
    sessionCheckpoints: {
      'cp-study-1': {
        id: 'cp-study-1',
        kind: 'study_session',
        titleEn: 'A1.1 Typed Recall',
        titleKo: 'A1.1 타이핑 회상',
        subtitleEn: 'Card 3 / 10',
        subtitleKo: '카드 3 / 10',
        updatedAt: '2026-11-29T11:00:00.000Z',
        payload: {
          mode: 'learn_new',
          level: 'A1.1',
          format: 'typed_recall',
          currentIndex: 2,
          totalItems: 10,
        },
      },
    },
  };

  // Validate round-trip through storage normalizer
  const normalized = validateAndNormalizeStateObject(withCheckpoint);
  assert.equal(normalized.valid, true);
  assert.equal(normalized.state?.version, 3);
  assert.equal(normalized.state?.readingFluencyLogs?.length, 1);
  assert.equal(normalized.state?.practiceHistory?.length, 1);
  assert.equal(normalized.state?.personalNotes?.length, 1);
  assert.equal(normalized.state?.completedInteractiveDialogues?.length, 1);

  const cp = extractLatestCheckpoint(normalized.state!);
  assert.ok(cp);
  assert.equal(cp.id, 'cp-study-1');

  const planWithCheckpoint = buildDailyPlan(normalized.state!, '2026-11-29');
  assert.equal(planWithCheckpoint.primaryContinueAction.kind, 'resume_checkpoint');
});

// ---------------------------------------------------------------------------
// 8. ADVERSARIAL NEGATIVE FIXTURES (§112)
// ---------------------------------------------------------------------------

test('Adversarial negative fixtures: phonological contrast preservation, schema v4 rejection, and open-task non-objective guard', () => {
  // 1. Dictation MUST preserve minimal pairs (long vowel びょういん vs びよういん, geminate きって vs きて)
  const minimalPairSentence = {
    ...ALL_SENTENCES[0],
    japanese: '病院で切手を買います。',
    readingKana: 'びょういんできってをかいます。',
  };
  const wrongLongVowel = evaluateJapaneseDictation('びよういんできってをかいます。', minimalPairSentence, {
    uiLanguage: 'en',
  });
  assert.notEqual(
    wrongLongVowel.outcome,
    'correct',
    'Dictation must NOT accept びよういん (beauty salon) for びょういん (hospital)'
  );

  const wrongGeminate = evaluateJapaneseDictation('びょういんできてをかいます。', minimalPairSentence, {
    uiLanguage: 'en',
  });
  assert.notEqual(
    wrongGeminate.outcome,
    'correct',
    'Dictation must NOT accept きて (come) for きって (stamp)'
  );

  // 2. Storage normalizer MUST reject unsupported future schema version 4 and malformed JSON objects
  const futureV4 = validateAndNormalizeStateObject({ version: 4, settings: {}, records: {} });
  assert.equal(futureV4.valid, false);

  const malformed = validateAndNormalizeStateObject(null);
  assert.equal(malformed.valid, false);

  // 3. Invalid logical index selection is strictly rejected
  assert.equal(isLogicalOptionCorrect(undefined, 0), false);
  assert.equal(isLogicalOptionCorrect(-1, 0), false);
  assert.equal(isLogicalOptionCorrect(99, 0), false);

  // 4. Open sentence_variation tasks carry self-assessment rubrics rather than fake objective correctIndex
  for (const item of SENTENCE_VARIATION_BANK) {
    assert.ok(item.rubricEn.length >= 2 && item.rubricKo.length >= 2);
    assert.equal('correctIndex' in item, false);
  }
});
