#!/usr/bin/env node
/**
 * Kotoba V2 — 言葉 Independent Content Validation Pipeline
 * Enforces all V2 educational quality gates:
 *  - Exact 2,136 Jōyō Kanji + 100% KanjiVG stroke order coverage
 *  - 11,000+ curated A1-C1 vocabulary with zero duplicate canonical IDs
 *  - A1 priority beginner anchors & Lesson 1 verified as genuine greetings
 *  - Korean gloss integrity: zero POS/homograph regressions (ほら, 白, いじる),
 *    zero Latin leaks in gradable Korean, honest koQualityStatus & koGradable flags
 *  - Zero synthetic template examples & zero fake [word: gloss] Korean example translations
 *  - Valid targetSpans on every clozeEligible example
 *  - Structured collocations & typed lexical relations populated
 *  - >= 150 educational comparison groups in relations.json
 *  - >= 100 coherent immersion passages (zero lesson-immersion dumps) with balanced correctIndex across 0..3
 *  - SHA-256 checksums match disk files for every pack in manifest.json
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('public/data');
const errors = [];
const warnings = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));
const curriculum = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'curriculum.json'), 'utf8'));
const kanji = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'kanji-joyo.json'), 'utf8'));
const strokes = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'kanjivg-strokes.json'), 'utf8'));
const immersion = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'immersion.json'), 'utf8'));
const relations = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'relations.json'), 'utf8'));

// 1. Validate exact 2,136 Joyo Kanji uniqueness & grades
const kanjiLiterals = new Set();
const kanjiIds = new Set();
const validJoyoGrades = new Set([1, 2, 3, 4, 5, 6, 8]);
let strokeHits = 0;
let koHangulHits = 0;
let koMeaningHits = 0;

for (const k of kanji) {
  check(!kanjiLiterals.has(k.literal), `Duplicate kanji literal: ${k.literal}`);
  check(!kanjiIds.has(k.id), `Duplicate kanji ID: ${k.id}`);
  check(k.isJoyo === true && validJoyoGrades.has(k.grade), `Non-Joyo kanji in Joyo set: ${k.literal}`);
  check(Array.isArray(k.meaningsEn) && k.meaningsEn.length > 0, `Kanji missing EN meaning: ${k.literal}`);
  if (strokes[k.literal] && strokes[k.literal].length > 0) strokeHits++;
  if (k.koreanHangul && k.koreanHangul.length > 0) koHangulHits++;
  if (k.meaningsKo && k.meaningsKo.length > 0) koMeaningHits++;
  kanjiLiterals.add(k.literal);
  kanjiIds.add(k.id);
}
check(kanji.length === 2136, `Expected exact 2,136 Joyo kanji, found ${kanji.length}`);
check(kanjiLiterals.size === 2136, `Expected 2,136 unique Joyo literals, found ${kanjiLiterals.size}`);
check(strokeHits === 2136, `Expected 100% KanjiVG stroke coverage for Joyo kanji, found ${strokeHits}`);

// 2. Validate A1-C1 curated vocabulary packs & V2 quality invariants
const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
const expectedMin = { A1: 800, A2: 1200, B1: 2000, B2: 3000, C1: 4000 };
const allLexIds = new Set();
const byId = new Map();
const levelCounts = {};
let missingEn = 0;
let totalExamples = 0;
let clozeEligibleExamples = 0;
let totalSenses = 0;
let syntheticTemplates = 0;
let fakeKoExamples = 0;
let invalidTargetSpans = 0;
let latinLeakInGradableKo = 0;
let gradableKoCount = 0;
let entriesWithCollocations = 0;
let entriesWithRelations = 0;
const koQualityBreakdown = {};
const latinRe = /[A-Za-z]{3,}/;
const templatePhrases = ['ことを心がけています', 'という言葉が出てきます', 'な説明で分かりやすかったです', 'と丁寧に言いました'];

for (const lvl of levels) {
  const arr = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `vocab-${lvl.toLowerCase()}.json`), 'utf8'));
  levelCounts[lvl] = arr.length;
  check(arr.length >= expectedMin[lvl], `Level ${lvl} below target: ${arr.length} < ${expectedMin[lvl]}`);
  for (const e of arr) {
    check(!allLexIds.has(e.id), `Duplicate canonical lexical ID across levels: ${e.id}`);
    allLexIds.add(e.id);
    byId.set(e.id, e);
    check(e.level === lvl, `Mismatched level on ${e.id}: ${e.level} != ${lvl}`);
    check(Boolean(e.primaryForm && e.primaryReading), `Missing form or reading on ${e.id}`);
    if (!e.senses?.length || !e.senses[0].en?.length) missingEn++;
    totalSenses += e.senses?.length || 0;

    // Korean quality status & gradability checks
    const s0 = e.senses?.[0];
    if (s0) {
      koQualityBreakdown[s0.koQualityStatus] = (koQualityBreakdown[s0.koQualityStatus] || 0) + 1;
      if (s0.koGradable) {
        gradableKoCount++;
        check(
          ['curated-override', 'direct-wiktionary-pos-matched', 'hanja-corroborated'].includes(s0.koQualityStatus),
          `Non-verified Korean marked koGradable on ${e.id} (${e.primaryForm}): ${s0.koQualityStatus}`,
        );
        for (const kg of s0.ko || []) {
          if (latinRe.test(kg)) latinLeakInGradableKo++;
        }
      }
      // Specific regression guards (Defects #12-#14)
      if (e.primaryForm === 'ほら') {
        check(!s0.ko.some((k) => k.includes('동굴')), `Regression: ほら mapped to 동굴 (${s0.ko.join(', ')})`);
      }
      if (e.primaryForm === '白' && s0.en.some((g) => g.toLowerCase().includes('white'))) {
        check(!s0.ko.some((k) => k.includes('신다')), `Regression: 白 (white) mapped to 신다 (${s0.ko.join(', ')})`);
      }
      if (e.primaryForm === 'いじる') {
        check(!s0.ko.some((k) => k === '손가락'), `Regression: いじる mapped to 손가락 (${s0.ko.join(', ')})`);
      }
    }

    // Example integrity & targetSpan checks
    for (const ex of e.examples || []) {
      totalExamples++;
      if (templatePhrases.some((tp) => ex.ja.includes(tp))) syntheticTemplates++;
      if (ex.ko && /^\[[^:]+:/.test(ex.ko)) fakeKoExamples++;
      if (ex.clozeEligible) {
        clozeEligibleExamples++;
        if (!Array.isArray(ex.targetSpans) || ex.targetSpans.length === 0) {
          invalidTargetSpans++;
        } else {
          for (const sp of ex.targetSpans) {
            if (ex.ja.slice(sp.start, sp.end) !== sp.surface) {
              invalidTargetSpans++;
            }
          }
        }
      }
    }

    if (e.collocations && e.collocations.length > 0) entriesWithCollocations++;
    if (e.relations && e.relations.length > 0) entriesWithRelations++;
  }
}

check(missingEn === 0, `${missingEn} curated entries missing English senses`);
check(allLexIds.size >= 11000, `Expected >= 11,000 unique curated entries, got ${allLexIds.size}`);
check(syntheticTemplates === 0, `Found ${syntheticTemplates} synthetic template examples (must be 0)`);
check(fakeKoExamples === 0, `Found ${fakeKoExamples} fake [word: gloss] Korean example translations (must be 0)`);
check(invalidTargetSpans === 0, `Found ${invalidTargetSpans} invalid targetSpans on clozeEligible examples`);
check(latinLeakInGradableKo === 0, `Found ${latinLeakInGradableKo} Latin leaks in gradable Korean glosses`);
check(entriesWithCollocations >= 80, `Expected >= 80 entries with structured collocations, found ${entriesWithCollocations}`);
check(entriesWithRelations >= 3000, `Expected >= 3,000 entries with typed relations, found ${entriesWithRelations}`);

// 3. Validate A1 Priority Anchors & Lesson 1 Greetings (Defects #1 & #2)
const a1Level = curriculum.levels.find((l) => l.level === 'A1');
const a1u1 = a1Level?.units?.find((u) => u.id === 'a1-u1');
const a1Lesson1 = a1u1?.lessons?.[0];
const a1Lesson1Forms = (a1Lesson1?.entryIds || []).map((id) => byId.get(id)?.primaryForm);
check(a1Lesson1Forms.includes('こんにちは'), `A1 Lesson 1 missing こんにちは (got: ${a1Lesson1Forms.join(', ')})`);
check(a1Lesson1Forms.includes('おはようございます'), `A1 Lesson 1 missing おはようございます (got: ${a1Lesson1Forms.join(', ')})`);
check(a1Lesson1Forms.includes('すみません') || a1Lesson1Forms.includes('ありがとう'), `A1 Lesson 1 missing core greeting/thanks (got: ${a1Lesson1Forms.join(', ')})`);
check((manifest.qualityStats?.a1AnchorsMatched || 0) >= 240, `Expected >= 240 A1 priority anchors matched, got ${manifest.qualityStats?.a1AnchorsMatched}`);

// 4. Validate curriculum lesson reachability & single principal placement
const lessonLexIds = new Set();
let lessonCount = 0;
for (const lvlObj of curriculum.levels) {
  for (const unit of lvlObj.units) {
    for (const lesson of unit.lessons) {
      lessonCount++;
      check(lesson.entryIds.length > 0, `Empty lesson: ${lesson.id}`);
      for (const lid of lesson.entryIds) {
        check(allLexIds.has(lid), `Lesson ${lesson.id} references unknown lexeme ${lid}`);
        check(!lessonLexIds.has(lid), `Lexeme ${lid} has duplicate principal lesson placement`);
        lessonLexIds.add(lid);
      }
    }
  }
}
check(lessonLexIds.size === allLexIds.size, `Lesson coverage mismatch: ${lessonLexIds.size} != ${allLexIds.size}`);

// 5. Validate reference dictionary chunks
let refTotal = 0;
for (let i = 0; i < 4; i++) {
  const chunk = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `dict-ref-${i}.json`), 'utf8'));
  refTotal += chunk.length;
}
check(refTotal >= 50000, `Expected broad reference dictionary >= 50,000 entries, got ${refTotal}`);

// 6. Validate coherent immersion passages & balanced correctIndex distribution
check(immersion.length >= 150, `Expected >= 150 coherent immersion passages (incl. V4 story series), got ${immersion.length}`);
const immersionKinds = {};
const correctIndexDist = [0, 0, 0, 0];
for (const p of immersion) {
  check(p.kind !== 'lesson-immersion', `Legacy concatenated lesson-immersion dump found: ${p.id}`);
  immersionKinds[p.kind] = (immersionKinds[p.kind] || 0) + 1;
  check(p.sentences && p.sentences.length >= 3, `Immersion passage ${p.id} has < 3 sentences`);
  const ci = p.comprehensionCheck?.correctIndex;
  check(typeof ci === 'number' && ci >= 0 && ci <= 3, `Invalid correctIndex on ${p.id}: ${ci}`);
  if (typeof ci === 'number' && ci >= 0 && ci <= 3) correctIndexDist[ci]++;
}
const maxIdxShare = Math.max(...correctIndexDist) / Math.max(1, immersion.length);
check(maxIdxShare <= 0.4, `Immersion comprehension correctIndex biased: ${JSON.stringify(correctIndexDist)}`);

// 7. Validate comparison groups (>= 350 groups in V4)
check(relations.length >= 350, `Expected >= 350 comparison groups in V4, got ${relations.length}`);
const relIds = new Set();
for (const r of relations) {
  check(!relIds.has(r.id), `Duplicate comparison group ID: ${r.id}`);
  relIds.add(r.id);
}

// 8. Validate V4 Packs (intelligence, v4-collocations, v4-scenarios, v4-specialized, v4-immersion-series)
const intelligence = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'intelligence.json'), 'utf8'));
const v4Collocs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'v4-collocations.json'), 'utf8'));
const v4Scenarios = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'v4-scenarios.json'), 'utf8'));
const v4Specialized = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'v4-specialized.json'), 'utf8'));
const v4Series = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'v4-immersion-series.json'), 'utf8'));

check((intelligence.expressions?.length || 0) >= 120, `Expected >= 120 practical expressions, got ${intelligence.expressions?.length}`);
check((intelligence.pitchContrasts?.length || 0) >= 100, `Expected >= 100 verified Tokyo pitch contrasts, got ${intelligence.pitchContrasts?.length}`);
check((v4Collocs.items?.length || 0) >= 2500, `Expected >= 2,500 collocations in v4-collocations.json, got ${v4Collocs.items?.length}`);
check((v4Scenarios.scenarios?.length || 0) >= 60, `Expected >= 60 situational scenarios, got ${v4Scenarios.scenarios?.length}`);
check((v4Scenarios.branchingScenarios?.length || 0) >= 12, `Expected >= 12 branching dialogues, got ${v4Scenarios.branchingScenarios?.length}`);
for (const bs of v4Scenarios.branchingScenarios || []) {
  check(bs.deterministic === true, `Branching scenario ${bs.id} must declare deterministic: true`);
  check(Array.isArray(bs.turns) && bs.turns.length >= 3, `Branching scenario ${bs.id} must have >= 3 turns`);
}
check((v4Specialized.counters?.length || 0) >= 30, `Expected >= 30 counters, got ${v4Specialized.counters?.length}`);
for (const ctr of v4Specialized.counters || []) {
  check(Array.isArray(ctr.forms) && ctr.forms.length === 11, `Counter ${ctr.id} must have 11 forms (1-10 + ?), got ${ctr.forms?.length}`);
}
check((v4Specialized.mimetics?.length || 0) >= 120, `Expected >= 120 mimetics, got ${v4Specialized.mimetics?.length}`);
check((v4Specialized.idioms?.length || 0) >= 100, `Expected >= 100 idioms, got ${v4Specialized.idioms?.length}`);
check((v4Specialized.affixes?.length || 0) >= 18, `Expected >= 18 productive affixes, got ${v4Specialized.affixes?.length}`);
check((v4Specialized.moraDrills?.length || 0) >= 40, `Expected >= 40 mora contrast drills, got ${v4Specialized.moraDrills?.length}`);
check((v4Series.series?.length || 0) >= 10, `Expected >= 10 connected immersion series, got ${v4Series.series?.length}`);
const passageIdSet = new Set(immersion.map((p) => p.id));
for (const sr of v4Series.series || []) {
  check(Array.isArray(sr.episodeIds) && sr.episodeIds.length >= 5, `Series ${sr.id} must have >= 5 episodes`);
  for (const epId of sr.episodeIds || []) {
    check(passageIdSet.has(epId), `Series ${sr.id} references missing episode ${epId}`);
  }
}

// 9. Validate all manifest packs exist AND SHA-256 digests match disk bytes!
for (const p of manifest.packs) {
  const fullPath = path.resolve('public', p.path);
  check(fs.existsSync(fullPath), `Missing manifest pack file: ${p.path}`);
  if (fs.existsSync(fullPath)) {
    const actualSha = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
    check(Boolean(p.sha256) && p.sha256 === actualSha, `SHA-256 mismatch for ${p.path}`);
  }
}

const report = {
  passed: errors.length === 0,
  contentVersion: manifest.contentVersion,
  errorCount: errors.length,
  warningCount: warnings.length,
  summary: {
    curatedTotal: allLexIds.size,
    levelCounts,
    a1AnchorsMatched: manifest.qualityStats?.a1AnchorsMatched,
    a1Lesson1Preview: a1Lesson1Forms,
    totalLessons: lessonCount,
    totalSenses,
    totalExamples,
    entriesWithMultiExamples: manifest.qualityStats?.entriesWithMultiExamples,
    clozeEligibleExamples,
    syntheticTemplates,
    fakeKoExamples,
    gradableKoCount,
    koreanGradableByLevel: manifest.qualityStats?.koreanGradableByLevel,
    koreanFullSenseGradableEntries: manifest.qualityStats?.koreanFullSenseGradableEntries,
    koreanGradableSensesTotal: manifest.qualityStats?.koreanGradableSensesTotal,
    koQualityBreakdown,
    entriesWithCollocations,
    v4CollocationCatalogTotal: v4Collocs.items?.length,
    v4CollocationsCurated: v4Collocs.curatedCount,
    v4CollocationsAttested: v4Collocs.attestedCount,
    entriesWithRelations,
    joyoKanjiExact: kanjiLiterals.size,
    joyoWithStrokeOrder: strokeHits,
    joyoWithKoreanHangul: koHangulHits,
    joyoWithKoreanMeaning: koMeaningHits,
    referenceDictionaryEntries: refTotal,
    immersionPassages: immersion.length,
    immersionSeries: v4Series.series?.length,
    immersionKinds,
    immersionCorrectIndexDist: correctIndexDist,
    comparisonGroups: relations.length,
    practicalExpressions: intelligence.expressions?.length,
    situationalScenarios: v4Scenarios.scenarios?.length,
    branchingScenarios: v4Scenarios.branchingScenarios?.length,
    curatedPitchContrasts: intelligence.pitchContrasts?.length,
    moraDrills: v4Specialized.moraDrills?.length,
    counters: v4Specialized.counters?.length,
    mimetics: v4Specialized.mimetics?.length,
    idioms: v4Specialized.idioms?.length,
    affixes: v4Specialized.affixes?.length,
  },
  errors: errors.slice(0, 30),
};

console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exit(1);
