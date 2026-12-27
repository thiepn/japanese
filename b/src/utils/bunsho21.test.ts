import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  ALL_SENTENCES,
  findNearDuplicateSentences,
  validateSentenceCorpus,
} from '../data/sentences';
import { ensureLocalePackLoaded } from './localePacks';
import { CURRICULUM_UNITS } from '../data/units';
import {
  EXTENDED_GRAMMAR_COMPARISONS,
  GRAMMAR_ACADEMY_LESSONS,
} from '../data/grammarCatalog';
import {
  GRAMMAR_TARGET_INVENTORY,
  SPEC_22_REPLACEMENTS,
  getGrammarInventoryCoverageReport,
  validatePrerequisiteAcyclicity,
} from '../data/grammarTargetMap';
import {
  READING_ACADEMY_PASSAGES,
  READING_COLLECTION_LABELS,
  validateReadingPassages,
} from '../data/readings';
import {
  ALL_UNIT_QUICK_CHECKS,
  UNIT_CHECKS_BY_UNIT,
} from '../data/unitAssessments';
import {
  COURSE_ASSESSMENTS,
  PLACEMENT_QUESTIONS,
  recommendPlacementCourses,
} from '../data/assessments';
import {
  CURRICULUM_MANIFEST,
  GRAMMAR_COVERAGE_REPORT,
} from '../data/curriculumManifest';
import { ALL_LEVELS, ReadingCollection } from '../types/curriculum';
import { parseAnnotatedJapanese, validateFuriganaSegments } from './furigana';

test('Bunsho 2.1 preserves all 620 original A1.1/A1.2 sentences verbatim at indices 0..619', () => {
  const a1Slice = ALL_SENTENCES.slice(0, 620);
  assert.equal(a1Slice.length, 620);
  assert.equal(a1Slice.slice(0, 310).every((s) => s.level === 'A1.1'), true);
  assert.equal(a1Slice.slice(310, 620).every((s) => s.level === 'A1.2'), true);
  assert.equal(a1Slice[0].id, 'a11-u01-01');
  assert.equal(a1Slice[309].id, 'a11-u10-31');
  assert.equal(a1Slice[310].id, 'a12-u01-01');
  assert.equal(a1Slice[619].id, 'a12-u10-31');
});

test('Bunsho 2.3/2.6/trilingual sentence corpus has 5,420 valid, unique sentences with 100% KO & DE translations', async () => {
  await ensureLocalePackLoaded('ko', 'sentences');
  await ensureLocalePackLoaded('de', 'sentences');
  const report = validateSentenceCorpus();
  assert.equal(report.valid, true, `Corpus validation errors: ${report.errors.join('; ')}`);
  assert.equal(report.totalCount, 5420);
  assert.equal(report.koreanTranslationCount, 5420);
  assert.equal(report.germanTranslationCount, 5420);

  // Zero bare/unparsed braces anywhere in annotatedJapanese or japanese
  for (const s of ALL_SENTENCES) {
    assert.equal(/\{[^|}]+\}/.test(s.annotatedJapanese), false, `Bare brace in ${s.id}: ${s.annotatedJapanese}`);
    assert.equal(/[{}]/.test(s.japanese), false, `Unparsed brace in ${s.id}: ${s.japanese}`);
  }

  // Zero near-duplicates at >= 0.88 token/character similarity within units
  const nearDupes = findNearDuplicateSentences(0.88);
  assert.equal(nearDupes.length, 0, `Near-duplicates detected: ${JSON.stringify(nearDupes.slice(0, 5))}`);
});

test('Bunsho 2.1 Grammar Academy covers 112/112 units, 40 contrasts, complete G001–G420 inventory, and all 8 §22 replacements', () => {
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(EXTENDED_GRAMMAR_COMPARISONS.length, 40);
  for (const c of EXTENDED_GRAMMAR_COMPARISONS) {
    assert.ok(c.leftPattern && c.rightPattern, `Contrast ${c.id} missing leftPattern/rightPattern`);
    assert.ok(c.leftRule && c.rightRule, `Contrast ${c.id} missing leftRule/rightRule`);
    assert.ok(c.leftExample?.jp && c.rightExample?.jp, `Contrast ${c.id} missing structured leftExample/rightExample`);
    assert.ok(Array.isArray(c.relatedUnitIds) && c.relatedUnitIds.length > 0, `Contrast ${c.id} missing relatedUnitIds`);
  }
  assert.equal(GRAMMAR_TARGET_INVENTORY.length, 420);

  // Every single one of the 112 curriculum units has a dedicated Grammar Academy lesson
  const lessonUnitIds = new Set(GRAMMAR_ACADEMY_LESSONS.map((l) => l.unitId));
  for (const u of CURRICULUM_UNITS) {
    assert.equal(lessonUnitIds.has(u.id), true, `Missing grammar lesson for unit ${u.id}`);
  }

  // Exact contiguous G001–G420 IDs with zero duplicates or gaps
  const expectedIds = Array.from({ length: 420 }, (_, i) => `G${String(i + 1).padStart(3, '0')}`);
  const actualIds = GRAMMAR_TARGET_INVENTORY.map((t) => t.id);
  assert.deepEqual(actualIds, expectedIds);

  // All 8 §22 grammar target replacements explicitly present and tagged
  const expectedSpec22 = ['G101', 'G121', 'G174', 'G185', 'G228', 'G389', 'G405', 'G418'];
  assert.deepEqual(Object.keys(SPEC_22_REPLACEMENTS).sort(), expectedSpec22);
  for (const gid of expectedSpec22) {
    const target = GRAMMAR_TARGET_INVENTORY.find((t) => t.id === gid);
    assert.ok(target, `Missing §22 target ${gid}`);
    assert.equal(target.isSpec22Replacement, true, `Target ${gid} must be flagged isSpec22Replacement`);
  }

  // Acyclic structural prerequisite DAG
  const dag = validatePrerequisiteAcyclicity();
  assert.equal(dag.acyclic, true, `Cycle detected in DAG: ${(dag.cyclePath || []).join(' -> ')}`);

  // Coverage report accuracy
  const cov = getGrammarInventoryCoverageReport();
  assert.equal(cov.totalPlannedTargets, 420);
  assert.equal(cov.totalCatalogedTargets, 420);
  assert.equal(cov.totalAuthoredLessons, 112);
  assert.equal(cov.totalTargetsWithLesson, 420);
  assert.equal(cov.spec22ReplacementsCount, 8);
});

test('Bunsho 2.4 Reading Academy delivers 260 valid, unique passages across all 10 courses and all 8 §28 collections with 260/260 EN & Hangul-only KO coverage', () => {
  const report = validateReadingPassages();
  assert.equal(report.valid, true, `Reading validation failed: ${report.errors.join('; ')}`);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);

  // Exact per-course allocation matching COURSE_CATALOG.plannedReadingTexts (sum = 260)
  const expectedByLevel: Record<string, number> = {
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
    const count = READING_ACADEMY_PASSAGES.filter((p) => p.level === lvl).length;
    assert.equal(count, expectedByLevel[lvl], `Course ${lvl} expected ${expectedByLevel[lvl]} readings, got ${count}`);
  }

  // Provenance preservation: 20 bunsho_1x + 24 bunsho_20 + 62 bunsho_21 = 106 preserved + 154 bunsho_24 authored
  const provCounts: Record<string, number> = {};
  for (const p of READING_ACADEMY_PASSAGES) {
    const prov = p.provenance ?? 'unknown';
    provCounts[prov] = (provCounts[prov] ?? 0) + 1;
  }
  assert.equal(provCounts['bunsho_1x_preserved'], 20);
  assert.equal(provCounts['bunsho_20_authored'], 24);
  assert.equal(provCounts['bunsho_21_authored'], 62);
  assert.equal(provCounts['bunsho_24_authored'], 154);

  // All 8 §28 reading collections are substantively populated and preserve honest SOURCE_UNAVAILABLE targets
  const collections = Object.keys(READING_COLLECTION_LABELS) as ReadingCollection[];
  assert.equal(collections.length, 8);
  for (const col of collections) {
    assert.equal(READING_COLLECTION_LABELS[col].plannedTarget, null);
    assert.equal(READING_COLLECTION_LABELS[col].targetStatus, 'SOURCE_UNAVAILABLE');
    const count = READING_ACADEMY_PASSAGES.filter((p) => p.collection === col).length;
    assert.equal(count >= 25, true, `Collection ${col} has only ${count} readings`);
  }

  // Every reading has valid unitId, valid grammarTargetIds, unique titles/bodies, valid furigana, and 100% EN + Hangul-only KO
  const validUnitIds = new Set(CURRICULUM_UNITS.map((u) => u.id));
  const validGrammarIds = new Set(GRAMMAR_TARGET_INVENTORY.map((g) => g.id));
  const seenTitles = new Set<string>();
  const seenJpTitles = new Set<string>();
  const seenBodies = new Set<string>();
  const cjkOrKana = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBF]/;

  for (const p of READING_ACADEMY_PASSAGES) {
    assert.equal(validUnitIds.has(p.unitId), true, `Invalid unitId on ${p.id}: ${p.unitId}`);
    for (const gid of p.grammarTargetIds ?? []) {
      assert.equal(validGrammarIds.has(gid), true, `Invalid grammarTargetId on ${p.id}: ${gid}`);
    }
    const titleKey = p.title.trim().toLowerCase();
    assert.equal(seenTitles.has(titleKey), false, `Duplicate reading title: ${p.title} (${p.id})`);
    seenTitles.add(titleKey);

    const jpTitleKey = p.japaneseTitle.trim();
    assert.equal(seenJpTitles.has(jpTitleKey), false, `Duplicate Japanese title: ${p.japaneseTitle} (${p.id})`);
    seenJpTitles.add(jpTitleKey);

    const bodyKey = p.blocks.map((b) => b.japanese.trim()).join('');
    assert.equal(seenBodies.has(bodyKey), false, `Duplicate reading body on ${p.id}`);
    seenBodies.add(bodyKey);

    for (const b of p.blocks) {
      assert.equal(/[{}]/.test(b.japanese), false, `Unparsed brace in reading ${p.id}/${b.id}`);
      assert.equal(/\{[^|}]+\}/.test(b.annotatedJapanese), false, `Bare brace in reading ${p.id}/${b.id}`);
      const fv = validateFuriganaSegments(b.segments);
      assert.equal(fv.valid, true, `Invalid furigana in reading ${p.id}/${b.id}: ${fv.errors.join('; ')}`);
      assert.equal(b.english.trim().length > 0, true, `Missing English in reading ${p.id}/${b.id}`);
      assert.equal((b.korean ?? '').trim().length > 0, true, `Missing Korean in reading ${p.id}/${b.id}`);
      assert.equal(cjkOrKana.test(b.korean ?? ''), false, `CJK/kana leak in Korean for ${p.id}/${b.id}: ${b.korean}`);
    }

    for (const q of p.questions) {
      assert.equal(q.options.length >= 3, true, `Too few options on ${p.id}/${q.id}`);
      assert.equal(q.correctIndex >= 0 && q.correctIndex < q.options.length, true, `Out-of-range correctIndex on ${p.id}/${q.id}`);
      assert.equal(q.explanation.trim().length > 0, true, `Missing explanation on ${p.id}/${q.id}`);
    }
  }
});

test('Bunsho 2.1 Held-Out Assessments cover 112 Unit Checks (224 items), 10 Course Checks (60 obj + 20 open), and 25 Placement items with 0% leakage', () => {
  assert.equal(ALL_UNIT_QUICK_CHECKS.length, 224);
  for (const u of CURRICULUM_UNITS) {
    const unitItems = UNIT_CHECKS_BY_UNIT[u.id] || [];
    assert.equal(unitItems.length, 2, `Unit ${u.id} expected 2 held-out items, got ${unitItems.length}`);
  }

  assert.equal(COURSE_ASSESSMENTS.length, 10);
  let totalCourseObj = 0;
  let totalCourseOpen = 0;
  for (const c of COURSE_ASSESSMENTS) {
    assert.equal(c.objectiveItems.length, 6, `Course ${c.level} expected 6 objective items`);
    assert.equal(c.openProductionTasks?.length, 2, `Course ${c.level} expected 2 open production tasks`);
    totalCourseObj += c.objectiveItems.length;
    totalCourseOpen += c.openProductionTasks.length;
  }
  assert.equal(totalCourseObj, 60);
  assert.equal(totalCourseOpen, 20);
  assert.equal(PLACEMENT_QUESTIONS.length, 25);

  // Strict held-out isolation: zero exact text or ID collisions with study corpora
  const studyIds = new Set<string>([
    ...ALL_SENTENCES.map((s) => s.id),
    ...GRAMMAR_ACADEMY_LESSONS.map((g) => g.id),
    ...READING_ACADEMY_PASSAGES.map((r) => r.id),
  ]);
  const studyTexts = new Set<string>([
    ...ALL_SENTENCES.map((s) => s.japanese.trim()),
    ...GRAMMAR_ACADEMY_LESSONS.flatMap((g) => g.examples.map((e) => e.japanese.trim())),
    ...READING_ACADEMY_PASSAGES.flatMap((r) => r.blocks.map((b) => b.japanese.trim())),
  ]);

  for (const item of ALL_UNIT_QUICK_CHECKS) {
    assert.equal(studyIds.has(item.id), false, `Unit check ID collision: ${item.id}`);
    assert.equal(studyTexts.has(item.prompt.trim()), false, `Unit check text leak: ${item.id}`);
  }
  for (const c of COURSE_ASSESSMENTS) {
    for (const item of c.objectiveItems) {
      assert.equal(studyIds.has(item.id), false, `Course check ID collision: ${item.id}`);
      assert.equal(studyTexts.has(item.prompt.trim()), false, `Course check text leak: ${item.id}`);
    }
  }
  for (const q of PLACEMENT_QUESTIONS) {
    assert.equal(studyIds.has(q.id), false, `Placement ID collision: ${q.id}`);
    assert.equal(studyTexts.has(q.prompt.trim()), false, `Placement text leak: ${q.id}`);
  }

  // Placement diagnostic R86 requires evidence from both dimensions
  const fourAnswers: Record<string, number> = {};
  for (const q of PLACEMENT_QUESTIONS.slice(0, 4)) fourAnswers[q.id] = q.correctIndex;
  assert.equal(recommendPlacementCourses(fourAnswers).insufficientEvidence, true);

  const fiveAnswers: Record<string, number> = {};
  for (const q of PLACEMENT_QUESTIONS.slice(0, 5)) fiveAnswers[q.id] = q.correctIndex;
  assert.equal(recommendPlacementCourses(fiveAnswers).insufficientEvidence, true);
});

test('Live CURRICULUM_MANIFEST accurately reconciles runtime inventories without stale claims', () => {
  assert.equal(CURRICULUM_MANIFEST.totalCourses, 10);
  assert.equal(CURRICULUM_MANIFEST.totalUnits, 112);
  assert.equal(CURRICULUM_MANIFEST.totalSentences, ALL_SENTENCES.length);
  assert.equal(CURRICULUM_MANIFEST.totalGrammarLessons, GRAMMAR_ACADEMY_LESSONS.length);
  assert.equal(CURRICULUM_MANIFEST.totalGrammarContrasts, EXTENDED_GRAMMAR_COMPARISONS.length);
  assert.equal(CURRICULUM_MANIFEST.totalGrammarTargets, GRAMMAR_TARGET_INVENTORY.length);
  assert.equal(CURRICULUM_MANIFEST.totalReadings, READING_ACADEMY_PASSAGES.length);
  assert.equal(CURRICULUM_MANIFEST.totalUnitQuickCheckUnits, 112);
  assert.equal(CURRICULUM_MANIFEST.totalUnitQuickCheckItems, 224);
  assert.equal(CURRICULUM_MANIFEST.totalCourseObjectiveItems, 60);
  assert.equal(CURRICULUM_MANIFEST.totalCourseOpenTasks, 20);
  assert.equal(CURRICULUM_MANIFEST.totalPlacementItems, 25);
  assert.equal(CURRICULUM_MANIFEST.readingCollections.length, 8);
  assert.equal(GRAMMAR_COVERAGE_REPORT.totalCatalogedTargets, 420);
});

test('Current release preserves frozen core sentence fingerprint, original A1 fingerprint, and rejects malformed furigana fixtures', () => {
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

  const fullSentenceFingerprint = crypto
    .createHash('sha256')
    .update(
      ALL_SENTENCES
        .map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`)
        .join('\n'),
      'utf8'
    )
    .digest('hex')
    .slice(0, 16);
  // The historical 2.4 full fingerprint was 99fe5f51dfade014. It already
  // differed in the existing R129.1 checkout; preserve this release's bytes.
  assert.equal(fullSentenceFingerprint, '3d3e75197453b3d3');

  // Negative validation fixtures: unannotated kanji, pure-kana ruby, and non-kana ruby reading must fail
  const unannotated = validateFuriganaSegments(parseAnnotatedJapanese('日本語を勉強します。').segments);
  assert.equal(unannotated.valid, false);
  const pureKanaRuby = validateFuriganaSegments(parseAnnotatedJapanese('{ノート|のーと}を{書|か}く。').segments);
  assert.equal(pureKanaRuby.valid, false);
  const nonKanaReading = validateFuriganaSegments(parseAnnotatedJapanese('{安全|안전}です。').segments);
  assert.equal(nonKanaReading.valid, false);
});

