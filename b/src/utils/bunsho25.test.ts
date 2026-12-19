import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import { COURSE_ASSESSMENTS } from '../data/assessments';
import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import {
  GRAMMAR_TARGET_DETAILS,
  GRAMMAR_TARGET_DETAILS_LIST,
  classifyGrammarTargetInstructionalStatus,
  validateGrammarTargetDetails,
} from '../data/grammarTargetDetails';
import { GRAMMAR_TARGET_INVENTORY, SPEC_22_REPLACEMENTS } from '../data/grammarTargetMap';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES } from '../data/sentences';
import { ALL_UNIT_QUICK_CHECKS } from '../data/unitAssessments';
import { ALL_LEVELS } from '../types/curriculum';
import { GrammarTargetDetail } from '../types/grammarTargetDetail';

function sha16(text: string): string {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 16);
}

test('Bunsho 2.5: exact 420 canonical grammar targets (G001-G420) are substantively complete and pass validation', () => {
  assert.equal(GRAMMAR_TARGET_INVENTORY.length, 420);
  assert.equal(GRAMMAR_TARGET_DETAILS_LIST.length, 420);
  assert.equal(Object.keys(GRAMMAR_TARGET_DETAILS).length, 420);
  assert.equal(CURRICULUM_MANIFEST.totalSubstantiveGrammarTargets, 420);

  const heldOutClosedTexts = [
    ...ALL_UNIT_QUICK_CHECKS.flatMap((q) => [q.prompt, ...q.options]),
    ...COURSE_ASSESSMENTS.flatMap((c) =>
      c.objectiveItems.flatMap((item) => [item.prompt, item.passageJa || '', ...item.options])
    ),
  ];
  const heldOutOpenTexts = COURSE_ASSESSMENTS.flatMap((c) =>
    (c.openProductionTasks || [c.openProduction]).flatMap((t) => [t.prompt, t.modelAnswerJa])
  );

  const report = validateGrammarTargetDetails(GRAMMAR_TARGET_DETAILS_LIST, {
    heldOutClosedTexts,
    heldOutOpenTexts,
  });

  assert.equal(report.valid, true, `Expected 0 validation errors, got: ${report.errors.slice(0, 10).join('; ')}`);
  assert.equal(report.totalTargets, 420);
  assert.equal(report.completeTargets, 420);
  assert.equal(report.errors.length, 0);

  // Check every single G001-G420 ID explicitly
  for (let i = 1; i <= 420; i++) {
    const id = `G${String(i).padStart(3, '0')}`;
    const detail = GRAMMAR_TARGET_DETAILS[id];
    assert.ok(detail, `Missing detail for ${id}`);
    assert.equal(classifyGrammarTargetInstructionalStatus(detail, true), 'COMPLETE');
  }
});

test('Bunsho 2.5: all 8 Spec §22 canonical replacement targets are preserved faithfully', () => {
  const expectedIds = ['G101', 'G121', 'G174', 'G185', 'G228', 'G389', 'G405', 'G418'];
  for (const id of expectedIds) {
    assert.ok(SPEC_22_REPLACEMENTS[id], `Expected Spec §22 replacement record for ${id}`);
    const detail = GRAMMAR_TARGET_DETAILS[id];
    assert.ok(detail, `Missing detail for §22 replacement ${id}`);
    assert.equal(detail.canonicalForm, SPEC_22_REPLACEMENTS[id].canonicalForm);
  }
  assert.ok(GRAMMAR_TARGET_DETAILS.G389.canonicalForm.includes('〜に値する'));
  assert.ok(GRAMMAR_TARGET_DETAILS.G405.canonicalForm.includes('〜かのごとく'));
  assert.ok(GRAMMAR_TARGET_DETAILS.G418.canonicalForm.includes('文脈依存'));
});

test('Bunsho 2.5: protected baselines (5,420 sentences, 260 readings, 112 grammar lessons) remain 100% intact', () => {
  assert.equal(ALL_SENTENCES.length, 5420);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);

  const sentA1Fp = sha16(
    ALL_SENTENCES.slice(0, 620)
      .map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`)
      .join('\n')
  );
  assert.equal(sentA1Fp, '3b84584d0bc8b436');

  const lessonAllFp = sha16(
    GRAMMAR_ACADEMY_LESSONS.map((l) => `${l.id}|${l.unitId}|${l.level}|${l.title}`).join('\n')
  );
  assert.equal(lessonAllFp, '075413b00f622a2d');

  // Verify exact course reading counts (15, 15, 20, 25, 30, 30, 30, 35, 30, 30) and 260/260 KO
  const expectedReadingCounts = [15, 15, 20, 25, 30, 30, 30, 35, 30, 30];
  const actualReadingCounts = ALL_LEVELS.map(
    (lvl) => READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl).length
  );
  assert.deepEqual(actualReadingCounts, expectedReadingCounts);

  const koReadings = READING_ACADEMY_PASSAGES.filter((r) =>
    r.blocks.every((b) => Boolean(b.korean?.trim()) && /[\uAC00-\uD7A3]/.test(b.korean || ''))
  ).length;
  assert.equal(koReadings, 260);
});

test('Bunsho 2.5 negative validation: detects duplicate IDs, missing targets, missing Hangul, broken links, cycles, invalid Dojo form, and held-out leakage', () => {
  const cloneBase = (): GrammarTargetDetail[] =>
    GRAMMAR_TARGET_DETAILS_LIST.map((d) => ({
      ...d,
      attachmentRules: [...d.attachmentRules],
      prerequisiteTargetIds: [...d.prerequisiteTargetIds],
      linkedSentenceIds: [...d.linkedSentenceIds],
      linkedReadingRefs: d.linkedReadingRefs.map((r) => ({ ...r })),
      guidedPractice: d.guidedPractice.map((gp) => ({ ...gp, options: [...gp.options] })),
      independentApplication: {
        ...d.independentApplication,
        acceptableVariations: [...d.independentApplication.acceptableVariations],
        rubricCriteriaEn: [...d.independentApplication.rubricCriteriaEn],
        rubricCriteriaKo: [...d.independentApplication.rubricCriteriaKo],
      },
      commonMistake: { ...d.commonMistake },
      koreanBridge: { ...d.koreanBridge },
    }));

  // 1. Missing target
  const missingList = cloneBase().slice(0, 419);
  const rMissing = validateGrammarTargetDetails(missingList, { checkRawCompileDuplicates: false });
  assert.equal(rMissing.valid, false);
  assert.ok(rMissing.errors.some((e) => e.includes('Missing grammar target detail')));

  // 2. Duplicate ID
  const dupList = cloneBase();
  dupList.push({ ...dupList[0] });
  const rDup = validateGrammarTargetDetails(dupList, { checkRawCompileDuplicates: false });
  assert.equal(rDup.valid, false);
  assert.ok(rDup.errors.some((e) => e.includes('Duplicate grammar target detail ID')));

  // 3. Missing formation & English-only KO fallback (no Hangul)
  const badKoList = cloneBase();
  badKoList[0].formationRuleEn = '';
  badKoList[0].meaningKo = 'English fallback without Hangul';
  const rBadKo = validateGrammarTargetDetails(badKoList, { checkRawCompileDuplicates: false });
  assert.equal(rBadKo.valid, false);
  assert.ok(rBadKo.errors.some((e) => e.includes('Missing formationRule EN')));
  assert.ok(rBadKo.errors.some((e) => e.includes('meaning KO lacks Hangul')));

  // 4. Invalid linkedSentenceIds & linkedReadingRefs
  const badLinksList = cloneBase();
  badLinksList[0].linkedSentenceIds = ['non-existent-sent-999', 'a11-u01-s01', 'a11-u01-s02'];
  badLinksList[0].linkedReadingRefs[0].blockId = 'non-existent-block';
  const rBadLinks = validateGrammarTargetDetails(badLinksList, { checkRawCompileDuplicates: false });
  assert.equal(rBadLinks.valid, false);
  assert.ok(rBadLinks.errors.some((e) => e.includes('Invalid linkedSentenceId')));
  assert.ok(rBadLinks.errors.some((e) => e.includes('Invalid linkedReadingRef blockId')));

  // 5. Prerequisite cycle (G001 -> G002 -> G001)
  const cycleList = cloneBase();
  cycleList[0].prerequisiteTargetIds = ['G002'];
  cycleList[1].prerequisiteTargetIds = ['G001'];
  const rCycle = validateGrammarTargetDetails(cycleList, { checkRawCompileDuplicates: false });
  assert.equal(rCycle.valid, false);
  assert.ok(rCycle.errors.some((e) => e.includes('Prerequisite cycle detected')));
  assert.ok(rCycle.cyclePath && rCycle.cyclePath.length >= 3);

  // 6. Invalid guidedPractice correctIndex & invalid conjugationDojoForm
  const badGpList = cloneBase();
  badGpList[0].guidedPractice[0].correctIndex = 99;
  badGpList[0].conjugationApplicable = true;
  badGpList[0].conjugationNotesEn = 'Note';
  badGpList[0].conjugationNotesKo = '활용 설명';
  badGpList[0].conjugationDojoForm = 'notARealDojoKey';
  const rBadGp = validateGrammarTargetDetails(badGpList, { checkRawCompileDuplicates: false });
  assert.equal(rBadGp.valid, false);
  assert.ok(rBadGp.errors.some((e) => e.includes('invalid correctIndex')));
  assert.ok(rBadGp.errors.some((e) => e.includes('Invalid conjugationDojoForm')));

  // 7. Held-out closed & open contamination detection
  const leakList = cloneBase();
  const sampleClosedPrompt = 'これは日本語のテスト用の模擬問題文です。';
  const sampleOpenModel = '明日の会議に向けて資料を事前に整理しておきました。';
  leakList[0].guidedPractice[0].options[0] = sampleClosedPrompt;
  leakList[0].independentApplication.modelAnswerJa = sampleOpenModel;
  const rLeak = validateGrammarTargetDetails(leakList, {
    checkRawCompileDuplicates: false,
    heldOutClosedTexts: [sampleClosedPrompt],
    heldOutOpenTexts: [sampleOpenModel],
  });
  assert.equal(rLeak.valid, false);
  assert.ok(rLeak.errors.some((e) => e.includes('Held-out CLOSED assessment contamination')));
  assert.ok(rLeak.errors.some((e) => e.includes('Held-out OPEN assessment contamination')));
});
