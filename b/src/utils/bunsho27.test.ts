import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import { auditAssessmentIsolation } from '../../scripts/reconcile-curriculum';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import { localizeUnitQuickCheck } from '../data/assessmentsKoreanOverlay';
import {
  COURSE_CONSTRAINED_BY_LEVEL,
  COURSE_CONSTRAINED_PRODUCTION_ITEMS,
} from '../data/constrainedProductionB27';
import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { GRAMMAR_TARGET_DETAILS_LIST } from '../data/grammarTargetDetails';
import { GRAMMAR_TARGET_INVENTORY } from '../data/grammarTargetMap';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES } from '../data/sentences';
import {
  ALL_UNIT_ASSESSMENT_ITEMS,
  ALL_UNIT_QUICK_CHECKS,
  EXTENDED_UNIT_TARGET_CHECKS,
  UNIT_COMPLETE_CHECKS_BY_UNIT,
} from '../data/unitAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { ALL_LEVELS, ProficiencyBand } from '../types/curriculum';
import {
  evaluateJapaneseResponse,
  normalizeJapaneseConservative,
  recordSelfAssessedOutcome,
} from './evaluation';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';

const HAS_HANGUL = /[\uAC00-\uD7A3]/;

test('Bunshō 2.7: protected canonical curriculum counts and A1 sentence fingerprint remain untouched', () => {
  assert.equal(COURSE_CATALOG.length, 10);
  assert.equal(CURRICULUM_UNITS.length, 112);
  assert.equal(ALL_SENTENCES.length, 5420);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(GRAMMAR_TARGET_INVENTORY.length, 420);
  assert.equal(ALL_UNIT_QUICK_CHECKS.length, 224);
  assert.equal(COURSE_ASSESSMENTS.length, 10);
  assert.equal(PLACEMENT_QUESTIONS.length, 25);

  const a1Fingerprint = crypto
    .createHash('sha256')
    .update(
      ALL_SENTENCES.slice(0, 620)
        .map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`)
        .join('\n'),
      'utf8'
    )
    .digest('hex')
    .slice(0, 16);
  assert.equal(a1Fingerprint, '3b84584d0bc8b436');

  // Assessment-local unseen proficiency passages must NEVER be counted among the 260 canonical readings
  const readingIds = new Set(READING_ACADEMY_PASSAGES.map((r) => r.id));
  for (const prof of PROFICIENCY_BAND_ASSESSMENTS) {
    assert.ok(!readingIds.has(prof.assessmentLocalPassage.id));
  }
});

test('Bunshō 2.7: all 420 canonical grammar targets (G001–G420) have direct held-out unit assessment coverage across all 112 units with EN/KO parity', () => {
  assert.equal(EXTENDED_UNIT_TARGET_CHECKS.length, 198);
  assert.equal(ALL_UNIT_ASSESSMENT_ITEMS.length, 422);

  const seenIds = new Set<string>();
  const coveredTargets = new Map<string, string[]>();
  const targetMeta = new Map(GRAMMAR_TARGET_INVENTORY.map((t) => [t.id, t]));

  for (const item of ALL_UNIT_ASSESSMENT_ITEMS) {
    assert.ok(!seenIds.has(item.id), `Duplicate unit assessment ID: ${item.id}`);
    seenIds.add(item.id);
    assert.equal(item.options.length, 4, `${item.id} must have 4 options`);
    assert.ok(
      item.correctIndex >= 0 && item.correctIndex < 4,
      `${item.id} has invalid correctIndex ${item.correctIndex}`
    );

    const meta = targetMeta.get(item.targetId);
    assert.ok(meta, `${item.id} references unknown target ${item.targetId}`);
    assert.equal(item.unitId, meta.unitId, `${item.id} unitId mismatch for ${item.targetId}`);
    assert.equal(item.level, meta.level, `${item.id} level mismatch for ${item.targetId}`);

    const enLoc = localizeUnitQuickCheck(item, 'en');
    const koLoc = localizeUnitQuickCheck(item, 'ko');
    assert.ok(enLoc.prompt.trim().length > 10, `${item.id} missing EN prompt`);
    assert.ok(enLoc.explanation.trim().length > 10, `${item.id} missing EN explanation`);
    assert.ok(HAS_HANGUL.test(koLoc.prompt), `${item.id} KO prompt missing Hangul`);
    assert.ok(HAS_HANGUL.test(koLoc.explanation), `${item.id} KO explanation missing Hangul`);

    const list = coveredTargets.get(item.targetId) || [];
    list.push(item.id);
    coveredTargets.set(item.targetId, list);
  }

  for (const target of GRAMMAR_TARGET_INVENTORY) {
    assert.ok(
      (coveredTargets.get(target.id)?.length || 0) >= 1,
      `Canonical target ${target.id} (${target.unitId}) is missing held-out unit assessment coverage`
    );
  }
  assert.equal(coveredTargets.size, 420);

  // Every unit must cover all of its assigned canonical grammar targets
  for (const unit of CURRICULUM_UNITS) {
    const unitItems = UNIT_COMPLETE_CHECKS_BY_UNIT[unit.id] || [];
    const unitTargets = GRAMMAR_TARGET_INVENTORY.filter((t) => t.unitId === unit.id);
    const unitItemTargets = new Set(unitItems.map((i) => i.targetId));
    assert.ok(unitItems.length >= unitTargets.length, `${unit.id} has fewer items than targets`);
    for (const t of unitTargets) {
      assert.ok(unitItemTargets.has(t.id), `${unit.id} missing item for ${t.id}`);
    }
  }

  assert.equal(CURRICULUM_MANIFEST.totalUnitAssessmentItems, 422);
  assert.equal(CURRICULUM_MANIFEST.totalGrammarTargetsAssessedHeldOut, 420);
});

test('Bunshō 2.7: all 10 courses and all 5 proficiency bands (A1–C1) have substantive, bilingual, non-official held-out structures', () => {
  assert.equal(COURSE_CONSTRAINED_PRODUCTION_ITEMS.length, 20);
  for (const level of ALL_LEVELS) {
    const courseConstrained = COURSE_CONSTRAINED_BY_LEVEL[level] || [];
    assert.equal(courseConstrained.length, 2, `${level} must have 2 constrained Japanese production items`);
    for (const item of courseConstrained) {
      assert.ok(item.expectedAnswers.length >= 2, `${item.id} needs canonical + valid alternatives`);
      assert.ok(HAS_HANGUL.test(item.promptKo), `${item.id} missing KO prompt`);
      assert.ok(HAS_HANGUL.test(item.constraintsKo), `${item.id} missing KO constraints`);
      assert.ok(HAS_HANGUL.test(item.explanationKo), `${item.id} missing KO explanation`);
    }
  }

  const expectedBands: ProficiencyBand[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
  assert.deepEqual(
    PROFICIENCY_BAND_ASSESSMENTS.map((p) => p.band),
    expectedBands
  );
  for (const prof of PROFICIENCY_BAND_ASSESSMENTS) {
    assert.equal(prof.objectiveItems.length, 6, `${prof.id} must have 6 objective items`);
    assert.equal(prof.constrainedProductionItems.length, 2, `${prof.id} must have 2 constrained items`);
    assert.equal(prof.retakeObjectiveItems.length, 2, `${prof.id} must have 2 fresh retake items`);
    assert.ok(prof.assessmentLocalPassage.bodyJa.length >= 80, `${prof.id} passage too short`);
    assert.ok(HAS_HANGUL.test(prof.titleKo), `${prof.id} missing KO title`);
    assert.ok(HAS_HANGUL.test(prof.scoringLimitsKo), `${prof.id} missing KO scoring limits`);
    assert.match(prof.scoringLimitsEn, /not official CEFR/i);
    assert.ok(prof.openProductionTask.rubricCriteriaEn.length >= 3);
    assert.equal(
      prof.openProductionTask.rubricCriteriaEn.length,
      prof.openProductionTask.rubricCriteriaKo.length
    );
    assert.ok(HAS_HANGUL.test(prof.openProductionTask.acceptableVariationsKo));
    assert.ok(HAS_HANGUL.test(prof.openProductionTask.commonErrorsKo));
  }
});

test('Bunshō 2.7: positive and negative Japanese-aware grading fixtures across all 30 constrained production items', () => {
  const allConstrained = [
    ...COURSE_CONSTRAINED_PRODUCTION_ITEMS,
    ...PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => p.constrainedProductionItems),
  ];
  assert.equal(allConstrained.length, 30);

  for (const item of allConstrained) {
    // Every authored valid answer (canonical + orthographic/word-order variants) must pass as 'correct'
    for (const expected of item.expectedAnswers) {
      const enRes = evaluateJapaneseResponse({
        userInput: `${expected}。`,
        expectedAnswers: item.expectedAnswers,
        constraintMismatchPatterns: item.constraintMismatchPatterns,
        knownErrorPatterns: item.knownErrorPatterns,
        requiredKeyComponents: item.requiredKeyComponents,
        uiLanguage: 'en',
      });
      assert.equal(enRes.outcome, 'correct', `${item.id} failed valid answer: ${expected}`);

      const koRes = evaluateJapaneseResponse({
        userInput: expected,
        expectedAnswers: item.expectedAnswers,
        constraintMismatchPatterns: item.constraintMismatchPatterns,
        knownErrorPatterns: item.knownErrorPatterns,
        requiredKeyComponents: item.requiredKeyComponents,
        uiLanguage: 'ko',
      });
      assert.equal(koRes.outcome, 'correct', `${item.id} failed valid answer in KO: ${expected}`);
      assert.ok(HAS_HANGUL.test(koRes.feedback));
    }

    // Every authored register/constraint mismatch must be graded 'incorrect' with violation flag
    for (const mismatch of item.constraintMismatchPatterns) {
      const res = evaluateJapaneseResponse({
        userInput: mismatch.pattern,
        expectedAnswers: item.expectedAnswers,
        constraintMismatchPatterns: item.constraintMismatchPatterns,
        knownErrorPatterns: item.knownErrorPatterns,
        requiredKeyComponents: item.requiredKeyComponents,
        uiLanguage: 'ko',
      });
      assert.equal(res.outcome, 'incorrect', `${item.id} mismatch should be incorrect: ${mismatch.pattern}`);
      assert.equal(res.isGrammaticalConstraintViolation, true);
      assert.ok(HAS_HANGUL.test(res.feedback));
    }

    // Every authored known error pattern (wrong particle/conjugation/polarity/attachment/perspective) must be 'incorrect'
    for (const err of item.knownErrorPatterns) {
      const res = evaluateJapaneseResponse({
        userInput: err.pattern,
        expectedAnswers: item.expectedAnswers,
        constraintMismatchPatterns: item.constraintMismatchPatterns,
        knownErrorPatterns: item.knownErrorPatterns,
        requiredKeyComponents: item.requiredKeyComponents,
        uiLanguage: 'en',
      });
      assert.equal(res.outcome, 'incorrect', `${item.id} known error should be incorrect: ${err.pattern}`);
    }
  }
});

test('Bunshō 2.7: conservative Japanese normalization and six-outcome boundaries (correct, incorrect, partial, unrecognized, self_assessed, skipped)', () => {
  // Normalization handles full-width digits/spaces/terminal punctuation while preserving kana/particles/long vowels/dakuten
  assert.equal(normalizeJapaneseConservative('　３時に　出発します。'), '3時に出発します');
  assert.notEqual(normalizeJapaneseConservative('びょういん'), normalizeJapaneseConservative('びよういん'));
  assert.notEqual(normalizeJapaneseConservative('おばあさん'), normalizeJapaneseConservative('おばさん'));
  assert.notEqual(normalizeJapaneseConservative('きって'), normalizeJapaneseConservative('きて'));
  assert.notEqual(normalizeJapaneseConservative('はし'), normalizeJapaneseConservative('ばし'));
  assert.notEqual(normalizeJapaneseConservative('行きます'), normalizeJapaneseConservative('行きません'));

  const sample = COURSE_CONSTRAINED_PRODUCTION_ITEMS[0]; // cp-a11-01
  // Skipped
  const skipped = evaluateJapaneseResponse({
    userInput: '   ',
    expectedAnswers: sample.expectedAnswers,
    requiredKeyComponents: sample.requiredKeyComponents,
  });
  assert.equal(skipped.outcome, 'skipped');

  // Partial (contains 'に' but misses 'あります')
  const partial = evaluateJapaneseResponse({
    userInput: '郵便局のとなりにパン屋',
    expectedAnswers: sample.expectedAnswers,
    constraintMismatchPatterns: sample.constraintMismatchPatterns,
    knownErrorPatterns: sample.knownErrorPatterns,
    requiredKeyComponents: sample.requiredKeyComponents,
  });
  assert.equal(partial.outcome, 'partial');

  // Unrecognized (novel grammatical Japanese outside finite key -> never falsely fails or falsely passes)
  const unrec = evaluateJapaneseResponse({
    userInput: '駅の向かい側へ新しい店が開店しました',
    expectedAnswers: sample.expectedAnswers,
    constraintMismatchPatterns: sample.constraintMismatchPatterns,
    knownErrorPatterns: sample.knownErrorPatterns,
    requiredKeyComponents: sample.requiredKeyComponents,
  });
  assert.equal(unrec.outcome, 'unrecognized');
  assert.equal(unrec.needsSelfAssessment, true);

  // Self-assessed (never conflated with 'correct')
  const selfAssessed = recordSelfAssessedOutcome('郵便局の隣に新しいパン屋があります。', 3, 4, 'ko');
  assert.equal(selfAssessed.outcome, 'self_assessed');
  assert.ok(HAS_HANGUL.test(selfAssessed.feedback));
  assert.equal(recordSelfAssessedOutcome('   ', 0, 4, 'en').outcome, 'skipped');
});

test('Bunshō 2.7: held-out assessment isolation passes across all 602 items and catches injected study-corpus leaks', () => {
  const liveAudit = auditAssessmentIsolation();
  assert.equal(liveAudit.totalAuditedItems, 602);
  assert.equal(liveAudit.findings.length, 0, JSON.stringify(liveAudit.findings, null, 2));
  assert.equal(liveAudit.passed, true);

  const sampleSentence = ALL_SENTENCES[10];
  const sampleReadingBlock = READING_ACADEMY_PASSAGES[5].blocks[0];
  const sampleTargetApp = GRAMMAR_TARGET_DETAILS_LIST[5].independentApplication;

  const negAudit = auditAssessmentIsolation([
    {
      id: 'b27-neg-core-sentence',
      kind: 'unit_target_check_b27',
      prompt: `Select the accurate meaning of ${sampleSentence.japanese}`,
    },
    {
      id: 'b27-neg-reading-block',
      kind: 'proficiency_open_task',
      prompt: 'Summarize the passage.',
      modelAnswerJa: sampleReadingBlock.japanese,
    },
    {
      id: 'b27-neg-grammar-workbench',
      kind: 'course_open_task',
      prompt: 'Write a formal sentence.',
      modelAnswerJa: sampleTargetApp.modelAnswerJa,
    },
  ]);
  assert.equal(negAudit.passed, false);
  assert.ok(negAudit.findings.length >= 3);
});

test('Bunshō 2.7: storage preserves historical v3 attempts and new proficiency band attempts without mutating SM-2 or FSRS records', () => {
  const base = createInitialAppState();
  const payload = {
    ...base,
    assessmentAttempts: [
      // Historical Bunshō 2.1 attempt (no Bunshō 2.7 optional fields)
      {
        id: 'att-legacy-1',
        assessmentId: 'assess-A1.1',
        level: 'A1.1',
        title: 'A1.1 Course Transfer Check',
        completedAt: '2026-01-10T10:00:00.000Z',
        isFamiliarRetake: false,
        objectiveCorrect: 5,
        objectiveTotal: 6,
        selfAssessedScore: 4,
        selfAssessedMax: 6,
        assistanceUsed: [],
      },
      // New Bunshō 2.7 Proficiency Band attempt
      {
        id: 'att-prof-a1',
        assessmentId: 'prof-a1',
        level: 'A1',
        assessmentKind: 'proficiency',
        revision: '2.7.0',
        title: 'A1 Cumulative Proficiency Transfer Check (A1.1–A1.2)',
        completedAt: '2026-11-27T14:00:00.000Z',
        isFamiliarRetake: false,
        objectiveCorrect: 7,
        objectiveTotal: 8,
        selfAssessedScore: 3,
        selfAssessedMax: 4,
        constrainedOutcomeCounts: { correct: 1, partial: 1 },
        targetOutcomes: { G001: 'correct', G050: 'partial' },
        assistanceUsed: [],
      },
    ],
  };

  const result = validateAndNormalizeStateObject(payload);
  assert.equal(result.valid, true);
  assert.ok(result.state);
  const attempts = result.state.assessmentAttempts ?? [];
  assert.equal(attempts.length, 2);
  assert.equal(attempts[0].level, 'A1.1');
  assert.equal(attempts[1].level, 'A1');
  assert.equal(attempts[1].assessmentKind, 'proficiency');
  assert.equal(attempts[1].revision, '2.7.0');
  assert.deepEqual(attempts[1].constrainedOutcomeCounts, {
    correct: 1,
    partial: 1,
  });
  assert.deepEqual(attempts[1].targetOutcomes, {
    G001: 'correct',
    G050: 'partial',
  });
  // Assessment persistence never touches SM-2 sentence records or FSRS grammar records
  assert.equal(Object.keys(result.state.records).length, 0);
  assert.equal(Object.keys(result.state.grammarRecords ?? {}).length, 0);
});
