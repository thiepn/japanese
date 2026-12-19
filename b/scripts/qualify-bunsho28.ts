import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../src/data/assessments';
import { COURSE_CONSTRAINED_PRODUCTION_ITEMS } from '../src/data/constrainedProductionB27';
import { EXTENDED_GRAMMAR_COMPARISONS, GRAMMAR_ACADEMY_LESSONS } from '../src/data/grammarCatalog';
import {
  GRAMMAR_TARGET_DETAILS,
  GRAMMAR_TARGET_DETAILS_LIST,
  validateGrammarTargetDetails,
} from '../src/data/grammarTargetDetails';
import { GRAMMAR_TARGET_INVENTORY } from '../src/data/grammarTargetMap';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../src/data/proficiencyAssessments';
import { READING_ACADEMY_PASSAGES, validateReadingPassages } from '../src/data/readings';
import { ALL_SENTENCES, findNearDuplicateSentences, validateSentenceCorpus } from '../src/data/sentences';
import {
  ALL_UNIT_ASSESSMENT_ITEMS,
  ALL_UNIT_QUICK_CHECKS,
  EXTENDED_UNIT_TARGET_CHECKS,
} from '../src/data/unitAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../src/data/units';
import { ALL_LEVELS, LevelId } from '../src/types/curriculum';
import {
  ADJECTIVE_FORM_LABELS,
  AdjectiveFormKey,
  CONJUGATION_ADJECTIVE_BANK,
  CONJUGATION_VERB_BANK,
  conjugateAdjective,
  conjugateVerb,
  VERB_FORM_LABELS,
  VerbFormKey,
} from '../src/utils/conjugation';
import { evaluateJapaneseResponse } from '../src/utils/evaluation';
import { validateFuriganaSegments } from '../src/utils/furigana';
import { generateParticleCloze, generateScrambleTiles } from '../src/utils/linguistics';
import { getDueReviewQueue, getThirtyDayForecast, scheduleSentenceReview } from '../src/utils/srs';
import { createInitialAppState, validateAndParseBackupJson } from '../src/utils/storage';

const ROOT = process.cwd();
const OUT_DIR = path.resolve(ROOT, 'reconciliation');

function sha256(content: string | Buffer): string {
  return crypto.createHash('sha256').update(content).digest('hex');
}

function walkFiles(dir: string, baseDir: string, ignoreDirs = new Set(['node_modules', 'dist', '.git', '.playwright-cli', 'reconciliation'])): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, baseDir, ignoreDirs));
    } else if (entry.isFile()) {
      results.push(path.relative(baseDir, full).replace(/\\/g, '/'));
    }
  }
  return results.sort();
}

function normalizeJa(text: string): string {
  return text
    .replace(/\{([^|{}]+)\|[^|{}]+\}/g, '$1')
    .replace(/[\s　「」『』【】（）()・、。！？!?.,:;\-—]/g, '')
    .trim();
}

function charBigrams(text: string): Set<string> {
  const clean = normalizeJa(text);
  const set = new Set<string>();
  for (let i = 0; i < clean.length - 1; i++) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const g of a) if (b.has(g)) inter++;
  const union = a.size + b.size - inter;
  return union > 0 ? inter / union : 0;
}

function extractJaClauses(text: string): string[] {
  const matches = text.match(/[\u3040-\u30ff\u3400-\u9fffー、。！？]{6,}/g) || [];
  return matches.map((m) => normalizeJa(m)).filter((m) => m.length >= 6);
}

function hasHangul(text?: string): boolean {
  return Boolean(text && /[\uAC00-\uD7A3]/.test(text));
}

function buildBaselineManifest() {
  const files = walkFiles(ROOT, ROOT);
  const fileHashes: Record<string, { sha256: string; bytes: number }> = {};
  for (const rel of files) {
    const abs = path.join(ROOT, rel);
    const buf = fs.readFileSync(abs);
    fileHashes[rel] = { sha256: sha256(buf), bytes: buf.length };
  }

  const a1Slice = ALL_SENTENCES.slice(0, 620);
  const orig2232Slice = ALL_SENTENCES.slice(0, 2232);
  const added3188Slice = ALL_SENTENCES.slice(2232);

  const sentenceIds = new Set(ALL_SENTENCES.map((s) => s.id));
  const readingIds = new Set(READING_ACADEMY_PASSAGES.map((r) => r.id));
  const targetIds = new Set(GRAMMAR_TARGET_INVENTORY.map((t) => t.id));
  const lessonIds = new Set(GRAMMAR_ACADEMY_LESSONS.map((l) => l.id));

  const readingsPerCourse: Record<string, number> = {};
  const sentencesPerCourse: Record<string, number> = {};
  const unitsPerCourse: Record<string, number> = {};
  const targetsPerCourse: Record<string, number> = {};
  for (const lvl of ALL_LEVELS) {
    readingsPerCourse[lvl] = READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl).length;
    sentencesPerCourse[lvl] = ALL_SENTENCES.filter((s) => s.level === lvl).length;
    unitsPerCourse[lvl] = CURRICULUM_UNITS.filter((u) => u.level === lvl).length;
    targetsPerCourse[lvl] = GRAMMAR_TARGET_INVENTORY.filter((t) => t.level === lvl).length;
  }

  const readingProvenanceCounts: Record<string, number> = {};
  for (const r of READING_ACADEMY_PASSAGES) {
    const key = r.provenance || 'unspecified';
    readingProvenanceCounts[key] = (readingProvenanceCounts[key] || 0) + 1;
  }

  // Distinct assessment item inventory
  const assessmentBuckets = {
    unitQuickChecksBaseline: ALL_UNIT_QUICK_CHECKS.map((i) => i.id),
    unitTargetCompletionB27: EXTENDED_UNIT_TARGET_CHECKS.map((i) => i.id),
    courseObjective: COURSE_ASSESSMENTS.flatMap((a) => a.objectiveItems.map((i) => i.id)),
    courseConstrained: COURSE_CONSTRAINED_PRODUCTION_ITEMS.map((i) => i.id),
    courseOpenTasks: COURSE_ASSESSMENTS.flatMap((a) => (a.openProductionTasks || [a.openProduction]).map((t) => t.id)),
    proficiencyObjective: PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => p.objectiveItems.map((i) => i.id)),
    proficiencyConstrained: PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => p.constrainedProductionItems.map((i) => i.id)),
    proficiencyOpenTasks: PROFICIENCY_BAND_ASSESSMENTS.map((p) => p.openProductionTask.id),
    proficiencyRetake: PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => p.retakeObjectiveItems.map((i) => i.id)),
    placement: PLACEMENT_QUESTIONS.map((q) => q.id),
  };
  const allAssessmentIds = Object.values(assessmentBuckets).flat();
  const distinctAssessmentIds = new Set(allAssessmentIds);
  const assessmentPassages = PROFICIENCY_BAND_ASSESSMENTS.map((p) => p.assessmentLocalPassage.id);

  const logicalFingerprints = {
    protectedA1Sentences620Sha256: sha256(
      a1Slice.map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`).join('\n')
    ),
    original2232SentencesSha256: sha256(
      orig2232Slice.map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`).join('\n')
    ),
    added3188SentencesSha256: sha256(
      added3188Slice.map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`).join('\n')
    ),
    allSentences5420FullSha256: sha256(
      ALL_SENTENCES.map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.english}|${s.korean || ''}`).join('\n')
    ),
    allReadings260Sha256: sha256(
      READING_ACADEMY_PASSAGES.map((r) => `${r.id}|${r.unitId}|${r.level}|${r.title}|${r.blocks.map((b) => b.japanese).join('||')}`).join('\n')
    ),
    allGrammarTargets420Sha256: sha256(
      GRAMMAR_TARGET_INVENTORY.map((t) => `${t.id}|${t.level}|${t.unitId}|${t.canonicalForm}`).join('\n')
    ),
    allGrammarLessons112Sha256: sha256(
      GRAMMAR_ACADEMY_LESSONS.map((l) => `${l.id}|${l.unitId}|${l.level}|${l.title}|${l.patternFormula}`).join('\n')
    ),
    allUnits112Sha256: sha256(
      CURRICULUM_UNITS.map((u) => `${u.id}|${u.level}|${u.unitNumber}|${u.title}`).join('\n')
    ),
    allAssessments602Sha256: sha256(allAssessmentIds.join('\n')),
  };

  return {
    generatedAt: new Date().toISOString(),
    gitRepositoryPresent: false,
    manifestNote: 'Workspace is not a Git repository; deterministic SHA-256 file and logical-record hashes serve as authoritative provenance.',
    trackedFileCount: files.length,
    counts: {
      courses: COURSE_CATALOG.length,
      units: CURRICULUM_UNITS.length,
      sentencesTotal: ALL_SENTENCES.length,
      sentencesDistinctIds: sentenceIds.size,
      sentencesOriginalA1Slice: a1Slice.length,
      sentencesOriginal2232Slice: orig2232Slice.length,
      sentencesAddedB23Slice: added3188Slice.length,
      readingsTotal: READING_ACADEMY_PASSAGES.length,
      readingsDistinctIds: readingIds.size,
      readingProvenanceCounts,
      grammarTargetsTotal: GRAMMAR_TARGET_INVENTORY.length,
      grammarTargetsDistinctIds: targetIds.size,
      grammarTargetDetailsTotal: GRAMMAR_TARGET_DETAILS_LIST.length,
      grammarLessonsTotal: GRAMMAR_ACADEMY_LESSONS.length,
      grammarLessonsDistinctIds: lessonIds.size,
      grammarContrastsTotal: EXTENDED_GRAMMAR_COMPARISONS.length,
      assessmentItemsTotalRaw: allAssessmentIds.length,
      assessmentItemsDistinctIds: distinctAssessmentIds.size,
      assessmentLocalPassages: assessmentPassages.length,
      assessmentBreakdown: Object.fromEntries(
        Object.entries(assessmentBuckets).map(([k, v]) => [k, v.length])
      ),
      courseTransferChecks: COURSE_ASSESSMENTS.length,
      proficiencyBenchmarks: PROFICIENCY_BAND_ASSESSMENTS.length,
    },
    perCourse: {
      units: unitsPerCourse,
      sentences: sentencesPerCourse,
      readings: readingsPerCourse,
      grammarTargets: targetsPerCourse,
    },
    logicalFingerprints,
    files: fileHashes,
  };
}

function runAdversarialAudit() {
  const t0 = performance.now();

  // 1. Reading quota verification (exact reported: 15, 15, 20, 25, 30, 30, 30, 35, 30, 30)
  const expectedReadingQuotas: Record<LevelId, number> = {
    'A1.1': 15, 'A1.2': 15, 'A2.1': 20, 'A2.2': 25,
    'B1.1': 30, 'B1.2': 30, 'B2.1': 30, 'B2.2': 35,
    'C1.1': 30, 'C1.2': 30,
  };
  const readingQuotaMismatches: Array<{ level: LevelId; actual: number; expected: number }> = [];
  for (const lvl of ALL_LEVELS) {
    const actual = READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl).length;
    if (actual !== expectedReadingQuotas[lvl]) {
      readingQuotaMismatches.push({ level: lvl, actual, expected: expectedReadingQuotas[lvl] });
    }
  }

  // 2. Sentence corpus exhaustive structural + adversarial linguistic + runtime exercise audit
  const sentenceValidation = validateSentenceCorpus();
  const nearDupes088 = findNearDuplicateSentences(0.88);
  const nearDupes085 = findNearDuplicateSentences(0.85);

  const normJaMap = new Map<string, string[]>();
  const sentenceAnomalies: Array<{ id: string; level: LevelId; kind: string; detail: string }> = [];
  const clozeFailures: Array<{ id: string; targetParticle: string; options: string[]; japanese: string }> = [];
  const scrambleFailures: Array<{ id: string; reason: string; japanese: string }> = [];

  const typoProbes: Array<{ re: RegExp; label: string }> = [
    { re: /きれい(くない|かった)/, label: 'na-adj_kirei_as_i_adj' },
    { re: /静か(くない|かった)/, label: 'na-adj_shizuka_as_i_adj' },
    { re: /元気(くない|かった)/, label: 'na-adj_genki_as_i_adj' },
    { re: /好き(くない|かった)/, label: 'na-adj_suki_as_i_adj' },
    { re: /しざるを[得え]ない/, label: 'shizaru_wo_enai_instead_of_sezaru' },
    { re: /(?:はは|がが|をを|にに|でで)(?!は)/, label: 'suspected_double_particle' },
    { re: /[{}|]/, label: 'unparsed_furigana_markup' },
    { re: /\b(?:TODO|TBD|FIXME|placeholder)\b/i, label: 'placeholder_token' },
  ];

  const validUnitIds = new Set(CURRICULUM_UNITS.map((u) => u.id));
  const validTargetIds = new Set(GRAMMAR_TARGET_INVENTORY.map((t) => t.id));
  const sentencesByLevelCounts: Record<string, number> = {};
  const avgLenByLevel: Record<string, { sum: number; count: number }> = {};

  for (const s of ALL_SENTENCES) {
    sentencesByLevelCounts[s.level] = (sentencesByLevelCounts[s.level] || 0) + 1;
    avgLenByLevel[s.level] = avgLenByLevel[s.level] || { sum: 0, count: 0 };
    avgLenByLevel[s.level].sum += s.japanese.length;
    avgLenByLevel[s.level].count += 1;

    const norm = normalizeJa(s.japanese);
    const prev = normJaMap.get(norm) || [];
    prev.push(s.id);
    normJaMap.set(norm, prev);

    if (!validUnitIds.has(s.unitId)) {
      sentenceAnomalies.push({ id: s.id, level: s.level, kind: 'orphan_unit', detail: s.unitId });
    }
    for (const tid of s.grammarTargetIds || []) {
      if (!validTargetIds.has(tid)) {
        sentenceAnomalies.push({ id: s.id, level: s.level, kind: 'orphan_target_id', detail: tid });
      }
    }
    if (!hasHangul(s.korean)) {
      sentenceAnomalies.push({ id: s.id, level: s.level, kind: 'missing_hangul_ko', detail: s.korean || '' });
    }
    if (s.korean && s.korean.trim().toLowerCase() === s.english.trim().toLowerCase()) {
      sentenceAnomalies.push({ id: s.id, level: s.level, kind: 'en_ko_identical', detail: s.korean });
    }
    if (s.koreanNote && !hasHangul(s.koreanNote)) {
      sentenceAnomalies.push({ id: s.id, level: s.level, kind: 'korean_note_no_hangul', detail: s.koreanNote.slice(0, 60) });
    }

    for (const probe of typoProbes) {
      if (probe.re.test(s.japanese)) {
        // Filter legitimate words like はは (母) if kana-only — check false positive for 母/はは
        if (probe.label === 'suspected_double_particle' && /はは/.test(s.japanese) && !/[^。、]はは[はがをにで]/.test(s.japanese)) {
          continue;
        }
        sentenceAnomalies.push({ id: s.id, level: s.level, kind: probe.label, detail: s.japanese });
      }
    }

    // Runtime Particle Cloze solvability check
    const cloze = generateParticleCloze(s);
    if (!cloze.targetParticle || !cloze.options.includes(cloze.targetParticle) || new Set(cloze.options).size !== cloze.options.length) {
      clozeFailures.push({
        id: s.id,
        targetParticle: cloze.targetParticle,
        options: cloze.options,
        japanese: s.japanese,
      });
    }

    // Runtime Scramble tile reconstruction check
    const scramble = generateScrambleTiles(s);
    const joined = scramble.correctTiles.map((t) => t.text).join('');
    const expectedNoPeriod = s.japanese.replace(/。/g, '');
    if (scramble.correctTiles.length < 2) {
      scrambleFailures.push({ id: s.id, reason: `too_few_tiles:${scramble.correctTiles.length}`, japanese: s.japanese });
    } else if (joined !== expectedNoPeriod) {
      scrambleFailures.push({ id: s.id, reason: `rejoin_mismatch:${joined} !== ${expectedNoPeriod}`, japanese: s.japanese });
    }
  }

  const normalizedDuplicateSentences = Array.from(normJaMap.entries())
    .filter(([, ids]) => ids.length > 1)
    .map(([norm, ids]) => ({ norm, ids }));

  // 3. Reading corpus exhaustive structural + comprehension + progression audit
  const readingValidation = validateReadingPassages();
  const readingAnomalies: Array<{ id: string; level: LevelId; kind: string; detail: string }> = [];
  const readingAvgCharsByLevel: Record<string, { chars: number; blocks: number; count: number }> = {};
  const readingCorrectIndexDist: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
  let readingLongestOptionIsCorrect = 0;
  let readingTotalQuestions = 0;

  for (const r of READING_ACADEMY_PASSAGES) {
    readingAvgCharsByLevel[r.level] = readingAvgCharsByLevel[r.level] || { chars: 0, blocks: 0, count: 0 };
    const totalChars = r.blocks.reduce((sum, b) => sum + b.japanese.length, 0);
    readingAvgCharsByLevel[r.level].chars += totalChars;
    readingAvgCharsByLevel[r.level].blocks += r.blocks.length;
    readingAvgCharsByLevel[r.level].count += 1;

    if (!validUnitIds.has(r.unitId)) {
      readingAnomalies.push({ id: r.id, level: r.level, kind: 'orphan_unit', detail: r.unitId });
    }
    for (const tid of r.grammarTargetIds || []) {
      if (!validTargetIds.has(tid)) {
        readingAnomalies.push({ id: r.id, level: r.level, kind: 'orphan_target_id', detail: tid });
      }
    }
    for (const b of r.blocks) {
      if (!hasHangul(b.korean)) {
        readingAnomalies.push({ id: r.id, level: r.level, kind: 'block_missing_ko', detail: b.id });
      }
      const fCheck = validateFuriganaSegments(b.segments);
      if (!fCheck.valid) {
        readingAnomalies.push({ id: r.id, level: r.level, kind: 'bad_furigana', detail: `${b.id}: ${fCheck.errors.join('; ')}` });
      }
      if (/[{}|]/.test(b.japanese)) {
        readingAnomalies.push({ id: r.id, level: r.level, kind: 'unparsed_brace', detail: b.id });
      }
    }
    if (r.questions.length === 0) {
      readingAnomalies.push({ id: r.id, level: r.level, kind: 'no_questions', detail: '' });
    }
    for (const q of r.questions) {
      readingTotalQuestions++;
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
        readingAnomalies.push({ id: r.id, level: r.level, kind: 'invalid_correct_index', detail: q.id });
      } else {
        readingCorrectIndexDist[q.correctIndex] = (readingCorrectIndexDist[q.correctIndex] || 0) + 1;
        const lengths = q.options.map((o) => o.length);
        const maxLen = Math.max(...lengths);
        if (lengths[q.correctIndex] === maxLen && lengths.filter((l) => l === maxLen).length === 1) {
          readingLongestOptionIsCorrect++;
        }
      }
      if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) {
        readingAnomalies.push({ id: r.id, level: r.level, kind: 'duplicate_options', detail: q.id });
      }
    }
  }

  // 4. Grammar Academy (420 targets + 112 lessons + 40 contrasts) audit
  const grammarDetailValidation = validateGrammarTargetDetails();
  const grammarAnomalies: Array<{ id: string; kind: string; detail: string }> = [];
  const sentenceIdSet = new Set(ALL_SENTENCES.map((s) => s.id));
  const readingIdSet = new Set(READING_ACADEMY_PASSAGES.map((r) => r.id));
  const bridgeNoteMap = new Map<string, string[]>();

  for (let i = 1; i <= 420; i++) {
    const tid = `G${String(i).padStart(3, '0')}`;
    const detail = GRAMMAR_TARGET_DETAILS[tid];
    if (!detail) {
      grammarAnomalies.push({ id: tid, kind: 'missing_detail', detail: 'No entry in GRAMMAR_TARGET_DETAILS' });
      continue;
    }
    if (!hasHangul(detail.meaningKo) || !hasHangul(detail.formationRuleKo)) {
      grammarAnomalies.push({ id: tid, kind: 'missing_ko_explanation', detail: '' });
    }
    if (!hasHangul(detail.koreanBridge.patternKo) || !hasHangul(detail.koreanBridge.comparisonKo)) {
      grammarAnomalies.push({ id: tid, kind: 'missing_ko_bridge', detail: '' });
    }
    const bridgeKey = detail.koreanBridge.comparisonKo.trim();
    const prevBridge = bridgeNoteMap.get(bridgeKey) || [];
    prevBridge.push(tid);
    bridgeNoteMap.set(bridgeKey, prevBridge);

    for (const sid of detail.linkedSentenceIds) {
      if (!sentenceIdSet.has(sid)) {
        grammarAnomalies.push({ id: tid, kind: 'broken_linked_sentence', detail: sid });
      }
    }
    for (const ref of detail.linkedReadingRefs) {
      if (!readingIdSet.has(ref.readingId)) {
        grammarAnomalies.push({ id: tid, kind: 'broken_linked_reading', detail: ref.readingId });
      }
    }
    for (const gp of detail.guidedPractice) {
      if (gp.correctIndex < 0 || gp.correctIndex >= gp.options.length) {
        grammarAnomalies.push({ id: tid, kind: 'gp_invalid_key', detail: gp.id });
      }
      if (new Set(gp.options.map((o) => o.trim())).size !== gp.options.length) {
        grammarAnomalies.push({ id: tid, kind: 'gp_duplicate_options', detail: gp.id });
      }
      if (!hasHangul(gp.promptKo) || !hasHangul(gp.explanationKo)) {
        grammarAnomalies.push({ id: tid, kind: 'gp_missing_ko', detail: gp.id });
      }
    }
    const app = detail.independentApplication;
    if (!app.modelAnswerJa || !hasHangul(app.taskPromptKo) || !hasHangul(app.modelAnswerKo)) {
      grammarAnomalies.push({ id: tid, kind: 'indep_app_incomplete', detail: app.id });
    }
  }

  const duplicateKoreanBridges = Array.from(bridgeNoteMap.entries())
    .filter(([, ids]) => ids.length > 1)
    .map(([text, ids]) => ({ ids, text: text.slice(0, 80) }));

  // Check 112 grammar lessons + 40 contrasts
  const lessonAnomalies: Array<{ id: string; kind: string; detail: string }> = [];
  for (const lesson of GRAMMAR_ACADEMY_LESSONS) {
    if (!validUnitIds.has(lesson.unitId)) {
      lessonAnomalies.push({ id: lesson.id, kind: 'orphan_unit', detail: lesson.unitId });
    }
    if (!lesson.koreanBridge?.pattern || !lesson.koreanBridge?.comparison) {
      lessonAnomalies.push({ id: lesson.id, kind: 'missing_korean_bridge', detail: '' });
    }
    if (lesson.examples.length === 0) {
      lessonAnomalies.push({ id: lesson.id, kind: 'no_examples', detail: '' });
    }
    for (const ex of lesson.examples) {
      if (!hasHangul(ex.korean)) {
        lessonAnomalies.push({ id: lesson.id, kind: 'example_missing_ko', detail: ex.japanese.slice(0, 40) });
      }
    }
  }
  const contrastAnomalies: Array<{ id: string; kind: string }> = [];
  for (const c of EXTENDED_GRAMMAR_COMPARISONS) {
    if (!hasHangul(c.koreanContrast)) {
      contrastAnomalies.push({ id: c.id, kind: 'missing_ko_contrast' });
    }
  }

  // 5. Conjugation Dojo audit across ALL verbs and adjectives
  const conjugationFailures: Array<{ verb: string; form: string; result: string }> = [];
  for (const verb of CONJUGATION_VERB_BANK) {
    const forms = conjugateVerb(verb.dictionary, verb.group);
    for (const key of Object.keys(VERB_FORM_LABELS) as VerbFormKey[]) {
      const val = forms[key];
      if (!val || /[a-zA-Z]/.test(val)) {
        conjugationFailures.push({ verb: verb.dictionary, form: key, result: val || 'EMPTY' });
      }
    }
  }
  for (const adj of CONJUGATION_ADJECTIVE_BANK) {
    const forms = conjugateAdjective(adj.dictionary, adj.group);
    for (const key of Object.keys(ADJECTIVE_FORM_LABELS) as AdjectiveFormKey[]) {
      const val = forms[key];
      if (!val || /[a-zA-Z]/.test(val)) {
        conjugationFailures.push({ verb: adj.dictionary, form: key, result: val || 'EMPTY' });
      }
    }
  }

  // 6. Complete 602-item Assessment + Constrained Production Grading Self-Consistency + Expanded Isolation Audit
  const assessmentAnomalies: Array<{ id: string; kind: string; detail: string }> = [];
  const allAssessmentIdCounts = new Map<string, number>();
  const trackAssessId = (id: string) => allAssessmentIdCounts.set(id, (allAssessmentIdCounts.get(id) || 0) + 1);

  const unitCorrectDist: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
  for (const item of ALL_UNIT_ASSESSMENT_ITEMS) {
    trackAssessId(item.id);
    if (!validUnitIds.has(item.unitId)) assessmentAnomalies.push({ id: item.id, kind: 'orphan_unit', detail: item.unitId });
    if (!validTargetIds.has(item.targetId)) assessmentAnomalies.push({ id: item.id, kind: 'orphan_target', detail: item.targetId });
    if (item.correctIndex < 0 || item.correctIndex >= item.options.length) {
      assessmentAnomalies.push({ id: item.id, kind: 'bad_correct_index', detail: String(item.correctIndex) });
    } else {
      unitCorrectDist[item.correctIndex] = (unitCorrectDist[item.correctIndex] || 0) + 1;
    }
    if (new Set(item.options.map((o) => o.trim())).size !== item.options.length) {
      assessmentAnomalies.push({ id: item.id, kind: 'duplicate_options', detail: item.options.join('|') });
    }
    if (!hasHangul(item.promptKo)) {
      assessmentAnomalies.push({ id: item.id, kind: 'missing_ko_prompt', detail: '' });
    }
  }

  for (const ca of COURSE_ASSESSMENTS) {
    for (const item of ca.objectiveItems) {
      trackAssessId(item.id);
      if (item.correctIndex < 0 || item.correctIndex >= item.options.length) {
        assessmentAnomalies.push({ id: item.id, kind: 'bad_correct_index', detail: String(item.correctIndex) });
      }
      if (new Set(item.options.map((o) => o.trim())).size !== item.options.length) {
        assessmentAnomalies.push({ id: item.id, kind: 'duplicate_options', detail: item.options.join('|') });
      }
      if (!hasHangul(item.promptKo)) {
        assessmentAnomalies.push({ id: item.id, kind: 'missing_ko_prompt', detail: '' });
      }
    }
    for (const open of ca.openProductionTasks || [ca.openProduction]) {
      trackAssessId(open.id);
      if (!open.modelAnswerJa || !open.rubricCriteria || open.rubricCriteria.length < 2) {
        assessmentAnomalies.push({ id: open.id, kind: 'weak_open_rubric', detail: '' });
      }
      if (!hasHangul(open.promptKo)) {
        assessmentAnomalies.push({ id: open.id, kind: 'missing_ko_prompt', detail: '' });
      }
    }
  }

  const allConstrainedItems = [
    ...COURSE_CONSTRAINED_PRODUCTION_ITEMS,
    ...PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => p.constrainedProductionItems),
  ];
  const constrainedGradingFailures: Array<{ id: string; caseType: string; input: string; expected: string; actual: string }> = [];

  for (const cp of allConstrainedItems) {
    trackAssessId(cp.id);
    if (!hasHangul(cp.promptKo) || !hasHangul(cp.constraintsKo) || !hasHangul(cp.explanationKo)) {
      assessmentAnomalies.push({ id: cp.id, kind: 'missing_ko_fields', detail: '' });
    }
    // Every authored expectedAnswer MUST grade as 'correct'
    for (const ans of cp.expectedAnswers) {
      const res = evaluateJapaneseResponse({
        userInput: ans,
        expectedAnswers: cp.expectedAnswers,
        constraintMismatchPatterns: cp.constraintMismatchPatterns,
        knownErrorPatterns: cp.knownErrorPatterns,
        requiredKeyComponents: cp.requiredKeyComponents,
      });
      if (res.outcome !== 'correct') {
        constrainedGradingFailures.push({ id: cp.id, caseType: 'expectedAnswer', input: ans, expected: 'correct', actual: res.outcome });
      }
    }
    // Every constraintMismatchPattern MUST grade as 'incorrect' with isGrammaticalConstraintViolation=true
    for (const cm of cp.constraintMismatchPatterns) {
      const res = evaluateJapaneseResponse({
        userInput: cm.pattern,
        expectedAnswers: cp.expectedAnswers,
        constraintMismatchPatterns: cp.constraintMismatchPatterns,
        knownErrorPatterns: cp.knownErrorPatterns,
        requiredKeyComponents: cp.requiredKeyComponents,
      });
      if (res.outcome !== 'incorrect' || !res.isGrammaticalConstraintViolation) {
        constrainedGradingFailures.push({ id: cp.id, caseType: 'constraintMismatch', input: cm.pattern, expected: 'incorrect(constraint)', actual: `${res.outcome}(${res.isGrammaticalConstraintViolation})` });
      }
    }
    // Every knownErrorPattern MUST grade as 'incorrect'
    for (const ke of cp.knownErrorPatterns) {
      const res = evaluateJapaneseResponse({
        userInput: ke.pattern,
        expectedAnswers: cp.expectedAnswers,
        constraintMismatchPatterns: cp.constraintMismatchPatterns,
        knownErrorPatterns: cp.knownErrorPatterns,
        requiredKeyComponents: cp.requiredKeyComponents,
      });
      if (res.outcome !== 'incorrect') {
        constrainedGradingFailures.push({ id: cp.id, caseType: 'knownError', input: ke.pattern, expected: 'incorrect', actual: res.outcome });
      }
    }
    // Empty MUST grade as 'skipped'
    const skipRes = evaluateJapaneseResponse({ userInput: '   ', expectedAnswers: cp.expectedAnswers });
    if (skipRes.outcome !== 'skipped') {
      constrainedGradingFailures.push({ id: cp.id, caseType: 'empty', input: '   ', expected: 'skipped', actual: skipRes.outcome });
    }
  }

  for (const prof of PROFICIENCY_BAND_ASSESSMENTS) {
    for (const item of [...prof.objectiveItems, ...prof.retakeObjectiveItems]) {
      trackAssessId(item.id);
      if (item.correctIndex < 0 || item.correctIndex >= item.options.length) {
        assessmentAnomalies.push({ id: item.id, kind: 'bad_correct_index', detail: String(item.correctIndex) });
      }
      if (new Set(item.options.map((o) => o.trim())).size !== item.options.length) {
        assessmentAnomalies.push({ id: item.id, kind: 'duplicate_options', detail: item.options.join('|') });
      }
      if (!hasHangul(item.promptKo) || !hasHangul(item.explanationKo)) {
        assessmentAnomalies.push({ id: item.id, kind: 'missing_ko_fields', detail: '' });
      }
    }
    trackAssessId(prof.openProductionTask.id);
    if (!hasHangul(prof.openProductionTask.promptKo) || !hasHangul(prof.openProductionTask.modelAnswerKo)) {
      assessmentAnomalies.push({ id: prof.openProductionTask.id, kind: 'missing_ko_fields', detail: '' });
    }
  }
  for (const pq of PLACEMENT_QUESTIONS) {
    trackAssessId(pq.id);
    if (pq.correctIndex < 0 || pq.correctIndex >= pq.options.length) {
      assessmentAnomalies.push({ id: pq.id, kind: 'bad_correct_index', detail: String(pq.correctIndex) });
    }
  }

  const duplicateAssessmentIds = Array.from(allAssessmentIdCounts.entries()).filter(([, c]) => c > 1);

  // Expanded Cross-Corpus & Retake-Freshness Held-Out Isolation Audit
  const studyEntries: Array<{ source: string; norm: string; grams: Set<string>; koNorm?: string }> = [];
  const addStudy = (source: string, ja: string | undefined, ko?: string) => {
    if (!ja) return;
    const norm = normalizeJa(ja);
    if (norm.length >= 6) {
      studyEntries.push({
        source,
        norm,
        grams: charBigrams(norm),
        koNorm: ko && ko.trim().length >= 12 ? ko.trim().replace(/\s+/g, '') : undefined,
      });
    }
  };
  ALL_SENTENCES.forEach((s) => addStudy(`sentence:${s.id}`, s.japanese, s.korean));
  READING_ACADEMY_PASSAGES.forEach((r) => r.blocks.forEach((b) => addStudy(`reading:${r.id}:${b.id}`, b.japanese, b.korean)));
  GRAMMAR_ACADEMY_LESSONS.forEach((g) => g.examples.forEach((e, i) => addStudy(`lesson:${g.id}:ex${i + 1}`, e.japanese, e.korean)));
  GRAMMAR_TARGET_DETAILS_LIST.forEach((d) => {
    d.guidedPractice.forEach((gp) => {
      extractJaClauses(gp.promptEn).forEach((cl) => addStudy(`target:${d.id}:${gp.id}`, cl));
    });
    addStudy(`target:${d.id}:app`, d.independentApplication.modelAnswerJa, d.independentApplication.modelAnswerKo);
    d.independentApplication.acceptableVariations.forEach((v, i) => addStudy(`target:${d.id}:appVar${i}`, v));
  });

  const studyNormMap = new Map<string, string>();
  const studyKoMap = new Map<string, string>();
  for (const se of studyEntries) {
    if (!studyNormMap.has(se.norm)) studyNormMap.set(se.norm, se.source);
    if (se.koNorm && !studyKoMap.has(se.koNorm)) studyKoMap.set(se.koNorm, se.source);
  }

  const isolationLeaks: Array<{ itemId: string; field: string; matched: string; similarity: number }> = [];
  const checkHeldOutText = (itemId: string, field: string, text: string | undefined, simThresh = 0.86) => {
    if (!text) return;
    for (const clause of extractJaClauses(text)) {
      const hit = studyNormMap.get(clause);
      if (hit) {
        isolationLeaks.push({ itemId, field, matched: hit, similarity: 1 });
        return;
      }
      if (clause.length >= 10) {
        const g = charBigrams(clause);
        for (const se of studyEntries) {
          if (Math.abs(se.norm.length - clause.length) > Math.max(8, clause.length * 0.35)) continue;
          const sim = jaccard(g, se.grams);
          if (sim >= simThresh) {
            isolationLeaks.push({ itemId, field, matched: se.source, similarity: Number(sim.toFixed(3)) });
            return;
          }
        }
      }
    }
  };

  for (const item of ALL_UNIT_ASSESSMENT_ITEMS) {
    checkHeldOutText(item.id, 'prompt', item.prompt);
    item.options.forEach((o, i) => {
      if (normalizeJa(o).length >= 10) checkHeldOutText(item.id, `opt[${i}]`, o, 0.9);
    });
  }
  for (const ca of COURSE_ASSESSMENTS) {
    for (const item of ca.objectiveItems) {
      checkHeldOutText(item.id, 'prompt', item.prompt);
      checkHeldOutText(item.id, 'passageJa', item.passageJa);
    }
    for (const open of ca.openProductionTasks || [ca.openProduction]) {
      checkHeldOutText(open.id, 'modelAnswerJa', open.modelAnswerJa);
    }
  }
  for (const cp of allConstrainedItems) {
    checkHeldOutText(cp.id, 'promptEn', cp.promptEn);
    cp.expectedAnswers.forEach((a, i) => {
      if (normalizeJa(a).length >= 10) checkHeldOutText(cp.id, `expected[${i}]`, a, 0.9);
    });
  }
  const retakeOverlapFindings: Array<{ band: string; retakeId: string; primaryId: string; similarity: number }> = [];
  for (const prof of PROFICIENCY_BAND_ASSESSMENTS) {
    for (const s of prof.assessmentLocalPassage.bodyJa.split(/[。！？\n]+/).filter((x) => x.trim())) {
      checkHeldOutText(prof.assessmentLocalPassage.id, 'bodyJa', s);
    }
    const primaryClauses = prof.objectiveItems.map((p) => ({
      id: p.id,
      norm: normalizeJa(p.promptEn),
      grams: charBigrams(p.promptEn),
    }));
    for (const item of [...prof.objectiveItems, ...prof.retakeObjectiveItems]) {
      checkHeldOutText(item.id, 'promptEn', item.promptEn);
    }
    checkHeldOutText(prof.openProductionTask.id, 'modelAnswerJa', prof.openProductionTask.modelAnswerJa);
    // Retake freshness check: retake items must not duplicate primary objective items
    for (const rt of prof.retakeObjectiveItems) {
      const rGrams = charBigrams(rt.promptEn);
      for (const pr of primaryClauses) {
        const sim = jaccard(rGrams, pr.grams);
        if (sim >= 0.82) {
          retakeOverlapFindings.push({ band: prof.band, retakeId: rt.id, primaryId: pr.id, similarity: Number(sim.toFixed(3)) });
        }
      }
    }
  }
  for (const pq of PLACEMENT_QUESTIONS) {
    checkHeldOutText(pq.id, 'prompt', pq.prompt);
    checkHeldOutText(pq.id, 'passageJa', pq.passageJa);
  }

  // 7. Scheduler edge-case probe (check suspended card in getThirtyDayForecast)
  const testRecords: Record<string, ReturnType<typeof scheduleSentenceReview>> = {
    'a11-u01-01': {
      ...scheduleSentenceReview(undefined, 'a11-u01-01', 'again', '2026-05-01'),
      suspended: true,
    },
    'a11-u01-02': scheduleSentenceReview(undefined, 'a11-u01-02', 'again', '2026-05-01'),
  };
  const forecastDay0 = getThirtyDayForecast(testRecords, '2026-05-01')[0];
  const dueQueueCount = getDueReviewQueue(ALL_SENTENCES.slice(0, 5), testRecords, '2026-05-01').length;
  const suspendedForecastMismatch = forecastDay0.dueCount !== dueQueueCount;

  // 8. Backup schema version & corrupted date safety probe
  const futureVersionAccepted = validateAndParseBackupJson(JSON.stringify({ version: 99, records: {} })).valid;
  const badDateAccepted = validateAndParseBackupJson(
    JSON.stringify({
      version: 3,
      records: {
        [ALL_SENTENCES[0].id]: {
          sentenceId: ALL_SENTENCES[0].id,
          repetitions: 1,
          intervalDays: 1,
          easeFactor: 2.5,
          dueDate: 'NOT-A-DATE',
          lastReviewedDate: '2026-05-01',
          firstStudiedDate: '2026-05-01',
          totalReviews: 1,
          lapses: 0,
          lastGrade: 'good',
        },
      },
    })
  ).valid;

  // 9. Performance micro-benchmarks (500 populated sentence records + full search + grading)
  const benchState = createInitialAppState();
  for (let i = 0; i < 500; i++) {
    const s = ALL_SENTENCES[i * 10];
    if (s) {
      benchState.records[s.id] = scheduleSentenceReview(undefined, s.id, i % 4 === 0 ? 'again' : 'good', '2026-05-01');
    }
  }
  const tSearch0 = performance.now();
  const searchHits = ALL_SENTENCES.filter((s) => s.japanese.includes('仕事') || s.english.toLowerCase().includes('work'));
  const searchMs = Number((performance.now() - tSearch0).toFixed(2));

  const tQueue0 = performance.now();
  const dueQ = getDueReviewQueue(ALL_SENTENCES, benchState.records, '2026-05-02');
  const queueMs = Number((performance.now() - tQueue0).toFixed(2));

  const tSer0 = performance.now();
  const serializedBytes = Buffer.byteLength(JSON.stringify(benchState), 'utf8');
  const serializeMs = Number((performance.now() - tSer0).toFixed(2));

  // 10. Static Security & Metadata Check
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifestWeb = fs.readFileSync(path.join(ROOT, 'public/manifest.webmanifest'), 'utf8');
  const staleIndexMetadata = /1,128 authored sentences|68 grammar lessons|44 graded readings/.test(indexHtml);
  const staleManifestMetadata = /CEFR A1\.1 to A1\.2/.test(manifestWeb);

  // 11. Scoped editorial spot-check samples (deterministically extracted for direct human/agent review)
  const editorialSamples = {
    sentences: ['A1.1', 'A2.1', 'B1.2', 'B2.2', 'C1.2'].map((lvl) => {
      const list = ALL_SENTENCES.filter((s) => s.level === lvl);
      const pick = list[Math.floor(list.length * 0.65)];
      return { id: pick.id, level: pick.level, japanese: pick.japanese, english: pick.english, korean: pick.korean };
    }),
    readings: ['A1.1', 'A2.2', 'B1.2', 'B2.2', 'C1.2'].map((lvl) => {
      const list = READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl);
      const pick = list[list.length - 1];
      return {
        id: pick.id,
        level: pick.level,
        title: pick.title,
        blockCount: pick.blocks.length,
        firstBlockJa: pick.blocks[0]?.japanese,
        firstBlockKo: pick.blocks[0]?.korean,
        qCount: pick.questions.length,
      };
    }),
    grammarTargets: ['G001', 'G090', 'G185', 'G295', 'G420'].map((id) => {
      const d = GRAMMAR_TARGET_DETAILS[id];
      return {
        id,
        form: d.canonicalForm,
        bridgeEn: d.koreanBridge.comparisonEn.slice(0, 120),
        bridgeKo: d.koreanBridge.comparisonKo.slice(0, 120),
        linkedSentences: d.linkedSentenceIds.length,
      };
    }),
  };

  const totalElapsedMs = Number((performance.now() - t0).toFixed(1));

  return {
    generatedAt: new Date().toISOString(),
    elapsedMs: totalElapsedMs,
    readingQuotaMismatches,
    sentences: {
      total: ALL_SENTENCES.length,
      validationValid: sentenceValidation.valid,
      validationErrors: sentenceValidation.errors.slice(0, 20),
      normalizedDuplicateCount: normalizedDuplicateSentences.length,
      normalizedDuplicatesSample: normalizedDuplicateSentences.slice(0, 10),
      nearDupesAt088: nearDupes088.length,
      nearDupesAt085: nearDupes085.length,
      anomalyCount: sentenceAnomalies.length,
      anomaliesByKind: sentenceAnomalies.reduce<Record<string, number>>((acc, a) => {
        acc[a.kind] = (acc[a.kind] || 0) + 1;
        return acc;
      }, {}),
      anomaliesSample: sentenceAnomalies.slice(0, 25),
      particleClozeFailuresCount: clozeFailures.length,
      particleClozeFailuresSample: clozeFailures.slice(0, 15),
      scrambleFailuresCount: scrambleFailures.length,
      scrambleFailuresSample: scrambleFailures.slice(0, 15),
      avgJapaneseCharsByLevel: Object.fromEntries(
        Object.entries(avgLenByLevel).map(([k, v]) => [k, Number((v.sum / v.count).toFixed(1))])
      ),
    },
    readings: {
      total: READING_ACADEMY_PASSAGES.length,
      validationValid: readingValidation.valid,
      validationErrors: readingValidation.errors.slice(0, 20),
      anomalyCount: readingAnomalies.length,
      anomaliesSample: readingAnomalies.slice(0, 20),
      avgCharsAndBlocksByLevel: Object.fromEntries(
        Object.entries(readingAvgCharsByLevel).map(([k, v]) => [
          k,
          { avgChars: Number((v.chars / v.count).toFixed(1)), avgBlocks: Number((v.blocks / v.count).toFixed(1)), count: v.count },
        ])
      ),
      questionAnswerPositionDist: readingCorrectIndexDist,
      longestOptionCorrectPct: Number(((readingLongestOptionIsCorrect / Math.max(1, readingTotalQuestions)) * 100).toFixed(1)),
    },
    grammar: {
      targetDetailsValid: grammarDetailValidation.valid,
      targetDetailErrors: grammarDetailValidation.errors.slice(0, 20),
      targetAnomalyCount: grammarAnomalies.length,
      targetAnomaliesSample: grammarAnomalies.slice(0, 20),
      duplicateKoreanBridgeGroups: duplicateKoreanBridges.length,
      duplicateKoreanBridgeSample: duplicateKoreanBridges.slice(0, 10),
      lessonAnomalyCount: lessonAnomalies.length,
      lessonAnomaliesSample: lessonAnomalies.slice(0, 15),
      contrastAnomalyCount: contrastAnomalies.length,
      conjugationVerbsCount: CONJUGATION_VERB_BANK.length,
      conjugationAdjectivesCount: CONJUGATION_ADJECTIVE_BANK.length,
      conjugationFailuresCount: conjugationFailures.length,
      conjugationFailuresSample: conjugationFailures.slice(0, 10),
    },
    assessments: {
      totalRawIds: Array.from(allAssessmentIdCounts.values()).reduce((a, b) => a + b, 0),
      distinctIds: allAssessmentIdCounts.size,
      duplicateAssessmentIds,
      anomalyCount: assessmentAnomalies.length,
      anomaliesSample: assessmentAnomalies.slice(0, 20),
      unitCorrectIndexDist: unitCorrectDist,
      constrainedProductionCount: allConstrainedItems.length,
      constrainedGradingFailuresCount: constrainedGradingFailures.length,
      constrainedGradingFailuresSample: constrainedGradingFailures.slice(0, 15),
      isolationLeaksCount: isolationLeaks.length,
      isolationLeaksSample: isolationLeaks.slice(0, 15),
      retakeOverlapCount: retakeOverlapFindings.length,
      retakeOverlapSample: retakeOverlapFindings.slice(0, 10),
    },
    runtimeLogicProbes: {
      suspendedForecastMismatch,
      forecastDay0Due: forecastDay0.dueCount,
      actualDueQueue: dueQueueCount,
      futureBackupVersionAccepted: futureVersionAccepted,
      invalidBackupDueDateAccepted: badDateAccepted,
      staleIndexHtmlMetadata: staleIndexMetadata,
      staleWebManifestMetadata: staleManifestMetadata,
    },
    performanceBenchmarks: {
      search5420SentencesMs: searchMs,
      searchHits: searchHits.length,
      dueQueue500RecordsMs: queueMs,
      dueQueueCount: dueQ.length,
      serialize500RecordStateMs: serializeMs,
      serialized500RecordStateBytes: serializedBytes,
    },
    editorialSamples,
  };
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const isBaseline = process.argv.includes('--baseline');
  const isAudit = process.argv.includes('--audit');
  const isFinal = process.argv.includes('--final');

  if (isBaseline) {
    const manifest = buildBaselineManifest();
    fs.writeFileSync(path.join(OUT_DIR, 'bunsho28-baseline-manifest.json'), JSON.stringify(manifest, null, 2));
    console.log('BASELINE_MANIFEST_WRITTEN:', JSON.stringify({
      trackedFiles: manifest.trackedFileCount,
      counts: manifest.counts,
      perCourse: manifest.perCourse,
      fingerprints: manifest.logicalFingerprints,
    }, null, 2));
  }

  if (isAudit) {
    const audit = runAdversarialAudit();
    fs.writeFileSync(path.join(OUT_DIR, 'bunsho28-audit-findings.json'), JSON.stringify(audit, null, 2));
    console.log('AUDIT_SUMMARY:', JSON.stringify(audit, null, 2));
  }

  if (isFinal) {
    const baselinePath = path.join(OUT_DIR, 'bunsho28-baseline-manifest.json');
    const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
    const finalManifest = buildBaselineManifest();

    const changedFiles: string[] = [];
    const addedFiles: string[] = [];
    const deletedFiles: string[] = [];

    for (const [f, info] of Object.entries(finalManifest.files)) {
      if (!baseline.files[f]) {
        addedFiles.push(f);
      } else if (baseline.files[f].sha256 !== info.sha256) {
        changedFiles.push(f);
      }
    }
    for (const f of Object.keys(baseline.files)) {
      if (!finalManifest.files[f]) deletedFiles.push(f);
    }

    const fingerprintDiffs: Record<string, { baseline: string; final: string; unchanged: boolean }> = {};
    for (const [k, baseHash] of Object.entries(baseline.logicalFingerprints as Record<string, string>)) {
      const finHash = (finalManifest.logicalFingerprints as Record<string, string>)[k];
      fingerprintDiffs[k] = { baseline: baseHash, final: finHash, unchanged: baseHash === finHash };
    }

    const finalAudit = runAdversarialAudit();
    const diffReport = {
      generatedAt: new Date().toISOString(),
      changedFiles,
      addedFiles,
      deletedFiles,
      protectedContentPreserved: Object.values(fingerprintDiffs).every((d) => d.unchanged),
      fingerprintComparison: fingerprintDiffs,
      finalCounts: finalManifest.counts,
      finalAuditSummary: {
        readingQuotaMismatches: finalAudit.readingQuotaMismatches.length,
        sentenceValidationValid: finalAudit.sentences.validationValid,
        sentenceAnomalies: finalAudit.sentences.anomalyCount,
        particleClozeFailures: finalAudit.sentences.particleClozeFailuresCount,
        scrambleFailures: finalAudit.sentences.scrambleFailuresCount,
        readingValidationValid: finalAudit.readings.validationValid,
        readingAnomalies: finalAudit.readings.anomalyCount,
        grammarDetailsValid: finalAudit.grammar.targetDetailsValid,
        grammarAnomalies: finalAudit.grammar.targetAnomalyCount,
        conjugationFailures: finalAudit.grammar.conjugationFailuresCount,
        assessmentAnomalies: finalAudit.assessments.anomalyCount,
        constrainedGradingFailures: finalAudit.assessments.constrainedGradingFailuresCount,
        isolationLeaks: finalAudit.assessments.isolationLeaksCount,
        retakeOverlaps: finalAudit.assessments.retakeOverlapCount,
        runtimeLogicProbes: finalAudit.runtimeLogicProbes,
        performanceBenchmarks: finalAudit.performanceBenchmarks,
      },
    };
    fs.writeFileSync(path.join(OUT_DIR, 'bunsho28-final-verification.json'), JSON.stringify(diffReport, null, 2));
    console.log('FINAL_VERIFICATION:', JSON.stringify(diffReport, null, 2));
  }
}

main();
