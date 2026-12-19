import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../src/data/assessments';
import { CURRICULUM_MANIFEST } from '../src/data/curriculumManifest';
import { EXTENDED_GRAMMAR_COMPARISONS, GRAMMAR_ACADEMY_LESSONS } from '../src/data/grammarCatalog';
import {
  GRAMMAR_TARGET_DETAILS,
  GRAMMAR_TARGET_DETAILS_LIST,
  classifyGrammarTargetInstructionalStatus,
  validateGrammarTargetDetails,
} from '../src/data/grammarTargetDetails';
import { GRAMMAR_TARGET_INVENTORY } from '../src/data/grammarTargetMap';
import { READING_ACADEMY_PASSAGES, validateReadingPassages } from '../src/data/readings';
import {
  ALL_SENTENCES,
  SENTENCES_BY_LEVEL,
  SENTENCES_BY_UNIT,
  findNearDuplicateSentences,
  validateSentenceCorpus,
} from '../src/data/sentences';
import {
  ALL_UNIT_ASSESSMENT_ITEMS,
  ALL_UNIT_QUICK_CHECKS,
  EXTENDED_UNIT_TARGET_CHECKS,
  UNIT_CHECKS_BY_UNIT,
  UNIT_COMPLETE_CHECKS_BY_UNIT,
} from '../src/data/unitAssessments';
import {
  COURSE_CONSTRAINED_BY_LEVEL,
  COURSE_CONSTRAINED_PRODUCTION_ITEMS,
} from '../src/data/constrainedProductionB27';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../src/data/proficiencyAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../src/data/units';
import { ALL_LEVELS, LevelId } from '../src/types/curriculum';
import { GrammarInstructionalStatus } from '../src/types/grammarTargetDetail';

type AssessmentCoverageStatus =
  | 'HELD_OUT_ASSESSED'
  | 'UNIT_CHECK_ONLY'
  | 'COURSE_ASSESSMENT_ONLY'
  | 'UNASSESSED_HELD_OUT';

function sha256(text: string): string {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function normalizeJapanese(text: string): string {
  return text
    .replace(/\{([^|{}]+)\|[^|{}]+\}/g, '$1')
    .replace(/[\s　「」『』【】（）()・、。！？!?.,:;\-—]/g, '')
    .trim();
}

function charBigrams(text: string): Set<string> {
  const clean = normalizeJapanese(text);
  const set = new Set<string>();
  for (let i = 0; i < clean.length - 1; i++) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const g of a) if (b.has(g)) inter++;
  const union = a.size + b.size - inter;
  return union > 0 ? inter / union : 0;
}

function extractJapaneseClauses(text: string): string[] {
  const matches = text.match(/[\u3040-\u30ff\u3400-\u9fffー、。！？]{6,}/g) || [];
  return matches.map((m) => normalizeJapanese(m)).filter((m) => m.length >= 6);
}

function hasHangul(text?: string): boolean {
  return Boolean(text && /[\uAC00-\uD7A3]/.test(text));
}

function isSuspiciousKorean(ko?: string, en?: string): boolean {
  if (!ko || !ko.trim()) return true;
  if (!hasHangul(ko)) return true;
  if (en && ko.trim().toLowerCase() === en.trim().toLowerCase()) return true;
  if (/TODO|TBD|placeholder|untranslated/i.test(ko)) return true;
  return false;
}

// All 420 per-target grammar details are statically imported from grammarTargetDetails.ts

export interface LeakageFinding {
  itemId: string;
  itemKind:
    | 'unit_quick_check'
    | 'unit_target_check_b27'
    | 'course_objective'
    | 'course_constrained_b27'
    | 'course_open_task'
    | 'proficiency_passage'
    | 'proficiency_objective'
    | 'proficiency_constrained'
    | 'proficiency_open_task'
    | 'proficiency_retake'
    | 'placement';
  field: string;
  leakType: 'id_collision' | 'exact_match' | 'normalized_match' | 'high_similarity';
  matchedStudySource: string;
  similarity: number;
}

export function auditAssessmentIsolation(
  extraInjectedItems?: Array<{
    id: string;
    kind: LeakageFinding['itemKind'];
    prompt: string;
    passageJa?: string;
    modelAnswerJa?: string;
    options?: string[];
  }>
): {
  passed: boolean;
  totalAuditedItems: number;
  closedItemsCount: number;
  openTasksCount: number;
  findings: LeakageFinding[];
} {
  const studyIds = new Set<string>([
    ...ALL_SENTENCES.map((s) => s.id),
    ...GRAMMAR_ACADEMY_LESSONS.map((g) => g.id),
    ...READING_ACADEMY_PASSAGES.map((r) => r.id),
    ...GRAMMAR_TARGET_DETAILS_LIST.flatMap((d) => [
      ...d.guidedPractice.map((gp) => gp.id),
      d.independentApplication.id,
    ]),
  ]);

  const studyCorpus: Array<{ source: string; raw: string; norm: string; grams: Set<string> }> = [];
  const pushStudyText = (source: string, text: string | undefined) => {
    if (!text || !text.trim()) return;
    const raw = text.trim();
    const norm = normalizeJapanese(raw);
    if (norm.length >= 6) {
      studyCorpus.push({ source, raw, norm, grams: charBigrams(norm) });
    }
  };
  for (const s of ALL_SENTENCES) {
    pushStudyText(`sentence:${s.id}`, s.japanese);
  }
  for (const g of GRAMMAR_ACADEMY_LESSONS) {
    g.examples.forEach((e, idx) => {
      pushStudyText(`grammar:${g.id}:ex${idx + 1}`, e.japanese);
    });
  }
  for (const r of READING_ACADEMY_PASSAGES) {
    r.blocks.forEach((b) => {
      pushStudyText(`reading:${r.id}:${b.id}`, b.japanese);
    });
  }
  for (const d of GRAMMAR_TARGET_DETAILS_LIST) {
    for (const gp of d.guidedPractice) {
      for (const cl of extractJapaneseClauses(gp.promptEn)) {
        pushStudyText(`grammarTarget:${d.id}:${gp.id}:prompt`, cl);
      }
      gp.options.forEach((opt, i) => {
        if (normalizeJapanese(opt).length >= 10) {
          pushStudyText(`grammarTarget:${d.id}:${gp.id}:opt${i}`, opt);
        }
      });
    }
    const app = d.independentApplication;
    pushStudyText(`grammarTarget:${d.id}:${app.id}:modelAnswer`, app.modelAnswerJa);
    app.acceptableVariations.forEach((v, i) => {
      pushStudyText(`grammarTarget:${d.id}:${app.id}:var${i}`, v);
    });
  }

  const exactStudyMap = new Map<string, string>();
  const normStudyMap = new Map<string, string>();
  for (const entry of studyCorpus) {
    if (!exactStudyMap.has(entry.raw)) exactStudyMap.set(entry.raw, entry.source);
    if (entry.norm.length >= 6 && !normStudyMap.has(entry.norm)) normStudyMap.set(entry.norm, entry.source);
  }

  const findings: LeakageFinding[] = [];

  const inspectField = (
    itemId: string,
    itemKind: LeakageFinding['itemKind'],
    field: string,
    text: string | undefined,
    simThreshold = 0.86
  ) => {
    if (!text || !text.trim()) return;
    const trimmed = text.trim();
    const exactHit = exactStudyMap.get(trimmed);
    if (exactHit) {
      findings.push({ itemId, itemKind, field, leakType: 'exact_match', matchedStudySource: exactHit, similarity: 1 });
      return;
    }

    const clauses = extractJapaneseClauses(trimmed);
    for (const clause of clauses) {
      const normHit = normStudyMap.get(clause);
      if (normHit) {
        findings.push({
          itemId,
          itemKind,
          field,
          leakType: 'normalized_match',
          matchedStudySource: normHit,
          similarity: 1,
        });
        return;
      }
      if (clause.length >= 10) {
        const g = charBigrams(clause);
        for (const entry of studyCorpus) {
          if (Math.abs(entry.norm.length - clause.length) > Math.max(8, clause.length * 0.35)) continue;
          const sim = jaccardSimilarity(g, entry.grams);
          if (sim >= simThreshold) {
            findings.push({
              itemId,
              itemKind,
              field,
              leakType: 'high_similarity',
              matchedStudySource: entry.source,
              similarity: Number(sim.toFixed(3)),
            });
            return;
          }
        }
      }
    }
  };

  let closedItemsCount = 0;
  let openTasksCount = 0;

  for (const item of ALL_UNIT_QUICK_CHECKS) {
    closedItemsCount++;
    if (studyIds.has(item.id)) {
      findings.push({ itemId: item.id, itemKind: 'unit_quick_check', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
    }
    inspectField(item.id, 'unit_quick_check', 'prompt', item.prompt);
    item.options.forEach((opt, i) => {
      if (normalizeJapanese(opt).length >= 10) {
        inspectField(item.id, 'unit_quick_check', `options[${i}]`, opt, 0.9);
      }
    });
  }

  for (const assess of COURSE_ASSESSMENTS) {
    for (const item of assess.objectiveItems) {
      closedItemsCount++;
      if (studyIds.has(item.id)) {
        findings.push({ itemId: item.id, itemKind: 'course_objective', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
      }
      inspectField(item.id, 'course_objective', 'prompt', item.prompt);
      inspectField(item.id, 'course_objective', 'passageJa', item.passageJa);
      item.options.forEach((opt, i) => {
        if (normalizeJapanese(opt).length >= 10) {
          inspectField(item.id, 'course_objective', `options[${i}]`, opt, 0.9);
        }
      });
    }
    const openTasks = assess.openProductionTasks || [assess.openProduction];
    for (const task of openTasks) {
      openTasksCount++;
      if (studyIds.has(task.id)) {
        findings.push({ itemId: task.id, itemKind: 'course_open_task', field: 'id', leakType: 'id_collision', matchedStudySource: task.id, similarity: 1 });
      }
      inspectField(task.id, 'course_open_task', 'prompt', task.prompt);
      inspectField(task.id, 'course_open_task', 'modelAnswerJa', task.modelAnswerJa);
    }
  }

  for (const item of EXTENDED_UNIT_TARGET_CHECKS) {
    closedItemsCount++;
    if (studyIds.has(item.id)) {
      findings.push({ itemId: item.id, itemKind: 'unit_target_check_b27', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
    }
    inspectField(item.id, 'unit_target_check_b27', 'prompt', item.prompt);
    item.options.forEach((opt, i) => {
      if (normalizeJapanese(opt).length >= 10) {
        inspectField(item.id, 'unit_target_check_b27', `options[${i}]`, opt, 0.9);
      }
    });
  }

  for (const item of COURSE_CONSTRAINED_PRODUCTION_ITEMS) {
    closedItemsCount++;
    if (studyIds.has(item.id)) {
      findings.push({ itemId: item.id, itemKind: 'course_constrained_b27', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
    }
    inspectField(item.id, 'course_constrained_b27', 'promptEn', item.promptEn);
    item.expectedAnswers.forEach((ans, i) => {
      if (normalizeJapanese(ans).length >= 10) {
        inspectField(item.id, 'course_constrained_b27', `expectedAnswers[${i}]`, ans, 0.9);
      }
    });
  }

  for (const prof of PROFICIENCY_BAND_ASSESSMENTS) {
    const p = prof.assessmentLocalPassage;
    if (studyIds.has(p.id)) {
      findings.push({ itemId: p.id, itemKind: 'proficiency_passage', field: 'id', leakType: 'id_collision', matchedStudySource: p.id, similarity: 1 });
    }
    for (const sentence of p.bodyJa.split(/[。！？\n]+/).filter((s) => s.trim().length > 0)) {
      inspectField(p.id, 'proficiency_passage', 'bodyJa', sentence);
    }

    for (const item of prof.objectiveItems) {
      closedItemsCount++;
      if (studyIds.has(item.id)) {
        findings.push({ itemId: item.id, itemKind: 'proficiency_objective', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
      }
      inspectField(item.id, 'proficiency_objective', 'promptEn', item.promptEn);
      item.options.forEach((opt, i) => {
        if (normalizeJapanese(opt).length >= 10) {
          inspectField(item.id, 'proficiency_objective', `options[${i}]`, opt, 0.9);
        }
      });
    }

    for (const item of prof.constrainedProductionItems) {
      closedItemsCount++;
      if (studyIds.has(item.id)) {
        findings.push({ itemId: item.id, itemKind: 'proficiency_constrained', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
      }
      inspectField(item.id, 'proficiency_constrained', 'promptEn', item.promptEn);
      item.expectedAnswers.forEach((ans, i) => {
        if (normalizeJapanese(ans).length >= 10) {
          inspectField(item.id, 'proficiency_constrained', `expectedAnswers[${i}]`, ans, 0.9);
        }
      });
    }

    openTasksCount++;
    const openTask = prof.openProductionTask;
    if (studyIds.has(openTask.id)) {
      findings.push({ itemId: openTask.id, itemKind: 'proficiency_open_task', field: 'id', leakType: 'id_collision', matchedStudySource: openTask.id, similarity: 1 });
    }
    inspectField(openTask.id, 'proficiency_open_task', 'promptEn', openTask.promptEn);
    inspectField(openTask.id, 'proficiency_open_task', 'modelAnswerJa', openTask.modelAnswerJa);

    for (const item of prof.retakeObjectiveItems) {
      closedItemsCount++;
      if (studyIds.has(item.id)) {
        findings.push({ itemId: item.id, itemKind: 'proficiency_retake', field: 'id', leakType: 'id_collision', matchedStudySource: item.id, similarity: 1 });
      }
      inspectField(item.id, 'proficiency_retake', 'promptEn', item.promptEn);
      item.options.forEach((opt, i) => {
        if (normalizeJapanese(opt).length >= 10) {
          inspectField(item.id, 'proficiency_retake', `options[${i}]`, opt, 0.9);
        }
      });
    }
  }

  for (const q of PLACEMENT_QUESTIONS) {
    closedItemsCount++;
    if (studyIds.has(q.id)) {
      findings.push({ itemId: q.id, itemKind: 'placement', field: 'id', leakType: 'id_collision', matchedStudySource: q.id, similarity: 1 });
    }
    inspectField(q.id, 'placement', 'prompt', q.prompt);
    inspectField(q.id, 'placement', 'passageJa', q.passageJa);
  }

  for (const inj of extraInjectedItems || []) {
    if (inj.kind === 'course_open_task' || inj.kind === 'proficiency_open_task') openTasksCount++;
    else closedItemsCount++;
    if (studyIds.has(inj.id)) {
      findings.push({ itemId: inj.id, itemKind: inj.kind, field: 'id', leakType: 'id_collision', matchedStudySource: inj.id, similarity: 1 });
    }
    inspectField(inj.id, inj.kind, 'prompt', inj.prompt);
    inspectField(inj.id, inj.kind, 'passageJa', inj.passageJa);
    inspectField(inj.id, inj.kind, 'modelAnswerJa', inj.modelAnswerJa);
    (inj.options || []).forEach((opt, i) => {
      if (normalizeJapanese(opt).length >= 10) {
        inspectField(inj.id, inj.kind, `options[${i}]`, opt, 0.9);
      }
    });
  }

  return {
    passed: findings.length === 0,
    totalAuditedItems: closedItemsCount + openTasksCount,
    closedItemsCount,
    openTasksCount,
    findings,
  };
}

async function main() {
  const isBaseline = process.argv.includes('--baseline');
  const outDir = path.resolve(process.cwd(), 'reconciliation');
  fs.mkdirSync(outDir, { recursive: true });

  const sentenceValidation = validateSentenceCorpus();
  const readingValidation = validateReadingPassages();
  const grammarDetailValidation = validateGrammarTargetDetails();
  const nearDupes = findNearDuplicateSentences(0.88);

  // Protected 620 A1 sentences fingerprint
  const a1Slice = ALL_SENTENCES.slice(0, 620);
  const a1Fingerprint = sha256(
    a1Slice.map((s) => `${s.id}|${s.unitId}|${s.level}|${s.annotatedJapanese}|${s.japanese}|${s.english}`).join('\n')
  );

  // Build Grammar Coverage Matrix (G001–G420) separating instructional completion from held-out assessment coverage
  const lessonByUnit = new Map(GRAMMAR_ACADEMY_LESSONS.map((l) => [l.unitId, l]));
  const sentencesByTarget = new Map<string, number>();
  for (const s of ALL_SENTENCES) {
    for (const tid of s.grammarTargetIds || []) {
      sentencesByTarget.set(tid, (sentencesByTarget.get(tid) || 0) + 1);
    }
  }
  const readingsByTarget = new Map<string, number>();
  for (const r of READING_ACADEMY_PASSAGES) {
    for (const tid of r.grammarTargetIds || []) {
      readingsByTarget.set(tid, (readingsByTarget.get(tid) || 0) + 1);
    }
  }
  const unitChecksByTarget = new Map<string, number>();
  for (const c of ALL_UNIT_ASSESSMENT_ITEMS) {
    unitChecksByTarget.set(c.targetId, (unitChecksByTarget.get(c.targetId) || 0) + 1);
  }
  const courseChecksByTarget = new Map<string, number>();
  for (const ca of COURSE_ASSESSMENTS) {
    for (const item of ca.objectiveItems) {
      const matches = item.targetConcept.match(/G\d{3}/g) || [];
      for (const m of matches) {
        courseChecksByTarget.set(m, (courseChecksByTarget.get(m) || 0) + 1);
      }
    }
  }
  for (const cp of COURSE_CONSTRAINED_PRODUCTION_ITEMS) {
    for (const tid of cp.targetIds) {
      courseChecksByTarget.set(tid, (courseChecksByTarget.get(tid) || 0) + 1);
    }
  }
  const proficiencyChecksByTarget = new Map<string, number>();
  for (const prof of PROFICIENCY_BAND_ASSESSMENTS) {
    for (const item of prof.objectiveItems) {
      for (const tid of item.targetIds) {
        proficiencyChecksByTarget.set(tid, (proficiencyChecksByTarget.get(tid) || 0) + 1);
      }
    }
    for (const cp of prof.constrainedProductionItems) {
      for (const tid of cp.targetIds) {
        proficiencyChecksByTarget.set(tid, (proficiencyChecksByTarget.get(tid) || 0) + 1);
      }
    }
    for (const tid of prof.openProductionTask.targetIds) {
      proficiencyChecksByTarget.set(tid, (proficiencyChecksByTarget.get(tid) || 0) + 1);
    }
    for (const item of prof.retakeObjectiveItems) {
      for (const tid of item.targetIds) {
        proficiencyChecksByTarget.set(tid, (proficiencyChecksByTarget.get(tid) || 0) + 1);
      }
    }
  }

  const grammarMatrix = GRAMMAR_TARGET_INVENTORY.map((t) => {
    const unitLesson = lessonByUnit.get(t.unitId);
    const detail = GRAMMAR_TARGET_DETAILS[t.id];
    const hasDedicatedDetail = Boolean(detail);
    const directSentences = sentencesByTarget.get(t.id) || 0;
    const linkedSentences = detail?.linkedSentenceIds.length || 0;
    const unitSentences = (SENTENCES_BY_UNIT[t.unitId] || []).length;
    const directReadings = readingsByTarget.get(t.id) || 0;
    const linkedReadings = detail?.linkedReadingRefs.length || 0;
    const unitCheckCount = unitChecksByTarget.get(t.id) || 0;
    const courseCheckCount = courseChecksByTarget.get(t.id) || 0;
    const proficiencyCheckCount = proficiencyChecksByTarget.get(t.id) || 0;

    const instructionalStatus: GrammarInstructionalStatus = classifyGrammarTargetInstructionalStatus(
      detail,
      Boolean(unitLesson)
    );

    let assessmentCoverageStatus: AssessmentCoverageStatus = 'UNASSESSED_HELD_OUT';
    if (unitCheckCount > 0 && (courseCheckCount > 0 || proficiencyCheckCount > 0)) {
      assessmentCoverageStatus = 'HELD_OUT_ASSESSED';
    } else if (unitCheckCount > 0) {
      assessmentCoverageStatus = 'UNIT_CHECK_ONLY';
    } else if (courseCheckCount > 0 || proficiencyCheckCount > 0) {
      assessmentCoverageStatus = 'COURSE_ASSESSMENT_ONLY';
    }

    return {
      id: t.id,
      level: t.level,
      unitId: t.unitId,
      canonicalForm: t.canonicalForm,
      kind: t.kind,
      expectation: t.expectation,
      koreanBridgeTier: t.koreanBridgeTier,
      isSpec22Replacement: Boolean(t.isSpec22Replacement),
      hasUnitLesson: Boolean(unitLesson),
      hasDedicatedTargetInstruction: hasDedicatedDetail,
      directSentenceCount: directSentences,
      linkedSentenceCount: linkedSentences,
      unitSentenceCount: unitSentences,
      directReadingCount: directReadings,
      linkedReadingCount: linkedReadings,
      guidedPracticeCount: detail?.guidedPractice.length || 0,
      hasIndependentApplication: Boolean(detail?.independentApplication),
      unitQuickCheckCount: unitCheckCount,
      courseCheckCount,
      proficiencyCheckCount,
      totalHeldOutAssessmentCount: unitCheckCount + courseCheckCount + proficiencyCheckCount,
      instructionalStatus,
      assessmentCoverageStatus,
      status: instructionalStatus,
    };
  });

  const grammarStatusCounts = grammarMatrix.reduce<Record<string, number>>((acc, row) => {
    acc[row.instructionalStatus] = (acc[row.instructionalStatus] || 0) + 1;
    return acc;
  }, {});

  const assessmentCoverageCounts = grammarMatrix.reduce<Record<string, number>>((acc, row) => {
    acc[row.assessmentCoverageStatus] = (acc[row.assessmentCoverageStatus] || 0) + 1;
    return acc;
  }, {});

  // Course & unit completion ledger
  const unitLedger = CURRICULUM_UNITS.map((u) => {
    const sents = SENTENCES_BY_UNIT[u.id] || [];
    const reads = READING_ACADEMY_PASSAGES.filter((r) => r.unitId === u.id);
    const baselineChecks = UNIT_CHECKS_BY_UNIT[u.id] || [];
    const completeChecks = UNIT_COMPLETE_CHECKS_BY_UNIT[u.id] || [];
    const targets = grammarMatrix.filter((g) => g.unitId === u.id);
    const koSents = sents.filter((s) => !isSuspiciousKorean(s.korean, s.english)).length;
    const koReads = reads.filter((r) => r.blocks.every((b) => !isSuspiciousKorean(b.korean, b.english))).length;
    const plannedSentences = u.plannedSentenceBudget ?? sents.length;
    const plannedReadings = u.plannedReadingBudget ?? 0;
    const completeTargets = targets.filter((g) => g.status === 'COMPLETE').length;
    const assessedTargetIds = new Set(completeChecks.map((c) => c.targetId));
    const targetsAssessedCount = targets.filter((g) => assessedTargetIds.has(g.id)).length;

    const sentenceComplete = sents.length >= plannedSentences;
    const readingComplete = reads.length >= plannedReadings;
    const koComplete = koSents === sents.length && koReads === reads.length;
    const grammarComplete = targets.length > 0 && completeTargets === targets.length;
    const assessmentComplete =
      completeChecks.length >= Math.max(2, targets.length) && targetsAssessedCount === targets.length;

    return {
      unitId: u.id,
      level: u.level,
      title: u.title,
      sentences: { authored: sents.length, planned: plannedSentences, remaining: Math.max(0, plannedSentences - sents.length), koreanValid: koSents },
      readings: { authored: reads.length, planned: plannedReadings, remaining: Math.max(0, plannedReadings - reads.length), koreanValid: koReads },
      grammarTargets: {
        total: targets.length,
        complete: completeTargets,
        dedicatedInstruction: targets.filter((g) => g.hasDedicatedTargetInstruction).length,
        assessedHeldOut: targetsAssessedCount,
      },
      unitQuickChecksBaseline: baselineChecks.length,
      unitQuickChecks: completeChecks.length,
      unitComplete: sentenceComplete && readingComplete && koComplete && grammarComplete && assessmentComplete,
    };
  });

  const courseLedger = COURSE_CATALOG.map((c) => {
    const level: LevelId = c.level;
    const units = unitLedger.filter((u) => u.level === level);
    const sents = SENTENCES_BY_LEVEL[level] || [];
    const reads = READING_ACADEMY_PASSAGES.filter((r) => r.level === level);
    const targets = grammarMatrix.filter((g) => g.level === level);
    const assess = COURSE_ASSESSMENTS.find((a) => a.level === level);
    const constrainedItems = COURSE_CONSTRAINED_BY_LEVEL[level] || [];
    const koSents = sents.filter((s) => !isSuspiciousKorean(s.korean, s.english)).length;
    const koReads = reads.filter((r) => r.blocks.every((b) => !isSuspiciousKorean(b.korean, b.english))).length;
    const completeUnits = units.filter((u) => u.unitComplete).length;
    const completeTargets = targets.filter((g) => g.status === 'COMPLETE').length;

    const courseComplete =
      sents.length >= c.plannedSentences &&
      reads.length >= c.plannedReadingTexts &&
      koSents === sents.length &&
      koReads === reads.length &&
      completeTargets === targets.length &&
      completeUnits === units.length &&
      (assess?.objectiveItems.length || 0) >= 6 &&
      constrainedItems.length >= 2 &&
      (assess?.openProductionTasks?.length || 0) >= 2;

    return {
      level,
      title: c.title,
      units: { authored: units.length, planned: c.plannedUnits, complete: completeUnits },
      sentences: {
        authored: sents.length,
        planned: c.plannedSentences,
        remaining: Math.max(0, c.plannedSentences - sents.length),
        koreanValid: koSents,
        koreanMissing: sents.length - koSents,
      },
      readings: {
        authored: reads.length,
        planned: c.plannedReadingTexts,
        remaining: Math.max(0, c.plannedReadingTexts - reads.length),
        koreanValid: koReads,
        koreanMissing: reads.length - koReads,
      },
      grammarTargets: {
        total: targets.length,
        planned: c.plannedGrammarTargets,
        dedicatedInstruction: targets.filter((g) => g.hasDedicatedTargetInstruction).length,
        complete: completeTargets,
        assessedHeldOut: targets.filter((g) => g.totalHeldOutAssessmentCount > 0).length,
      },
      assessments: {
        unitQuickChecksBaseline: units.reduce((sum, u) => sum + u.unitQuickChecksBaseline, 0),
        unitAssessmentItems: units.reduce((sum, u) => sum + u.unitQuickChecks, 0),
        courseObjectiveItems: assess?.objectiveItems.length || 0,
        courseConstrainedProductionItems: constrainedItems.length,
        courseOpenTasks: assess?.openProductionTasks?.length || 0,
      },
      courseComplete,
    };
  });

  // Assessment isolation audit + negative leakage test verification (sentences, readings, and Bunsho 2.5 grammar tasks)
  const isolationAudit = auditAssessmentIsolation();
  const sampleSentence = ALL_SENTENCES[0];
  const sampleReadingBlock = READING_ACADEMY_PASSAGES[0].blocks[0];
  const sampleGrammarApp = GRAMMAR_TARGET_DETAILS_LIST[0].independentApplication;
  const negativeLeakageProof = auditAssessmentIsolation([
    {
      id: 'neg-test-closed-exact',
      kind: 'unit_quick_check',
      prompt: `Choose the meaning of: ${sampleSentence.japanese}`,
    },
    {
      id: 'neg-test-open-model',
      kind: 'course_open_task',
      prompt: 'Write a polite self-introduction.',
      modelAnswerJa: sampleReadingBlock.japanese,
    },
    {
      id: 'neg-test-grammar-app-leak',
      kind: 'course_open_task',
      prompt: 'Introduce yourself politely.',
      modelAnswerJa: sampleGrammarApp.modelAnswerJa,
    },
  ]);

  const summary = {
    generatedAt: new Date().toISOString(),
    mode: isBaseline ? 'baseline' : 'current',
    protectedA1FingerprintSha256: a1Fingerprint,
    totals: {
      courses: COURSE_CATALOG.length,
      coursesComplete: courseLedger.filter((c) => c.courseComplete).length,
      units: CURRICULUM_UNITS.length,
      unitsComplete: unitLedger.filter((u) => u.unitComplete).length,
      sentencesAuthored: ALL_SENTENCES.length,
      sentencesPlanned: COURSE_CATALOG.reduce((s, c) => s + c.plannedSentences, 0),
      sentencesKoreanValid: ALL_SENTENCES.filter((s) => !isSuspiciousKorean(s.korean, s.english)).length,
      readingsAuthored: READING_ACADEMY_PASSAGES.length,
      readingsPlanned: COURSE_CATALOG.reduce((s, c) => s + c.plannedReadingTexts, 0),
      readingsKoreanValid: READING_ACADEMY_PASSAGES.filter((r) =>
        r.blocks.every((b) => !isSuspiciousKorean(b.korean, b.english))
      ).length,
      grammarLessons: GRAMMAR_ACADEMY_LESSONS.length,
      grammarContrasts: EXTENDED_GRAMMAR_COMPARISONS.length,
      grammarTargetsCataloged: GRAMMAR_TARGET_INVENTORY.length,
      grammarTargetsWithDedicatedDetail: grammarMatrix.filter((g) => g.hasDedicatedTargetInstruction).length,
      grammarTargetsInstructionallyComplete: grammarMatrix.filter((g) => g.instructionalStatus === 'COMPLETE').length,
      grammarTargetsComplete: grammarMatrix.filter((g) => g.status === 'COMPLETE').length,
      grammarStatusCounts,
      assessmentCoverageCounts,
      grammarTargetsAssessedHeldOut: grammarMatrix.filter((g) => g.totalHeldOutAssessmentCount > 0).length,
      unitQuickChecksBaseline: ALL_UNIT_QUICK_CHECKS.length,
      unitTargetCompletionItemsB27: EXTENDED_UNIT_TARGET_CHECKS.length,
      unitAssessmentItemsTotal: ALL_UNIT_ASSESSMENT_ITEMS.length,
      courseObjectiveItems: COURSE_ASSESSMENTS.reduce((s, a) => s + a.objectiveItems.length, 0),
      courseConstrainedProductionItems: COURSE_CONSTRAINED_PRODUCTION_ITEMS.length,
      courseOpenTasks: COURSE_ASSESSMENTS.reduce((s, a) => s + (a.openProductionTasks?.length || 0), 0),
      proficiencyBandAssessments: PROFICIENCY_BAND_ASSESSMENTS.length,
      proficiencyObjectiveItems: PROFICIENCY_BAND_ASSESSMENTS.reduce((s, p) => s + p.objectiveItems.length, 0),
      proficiencyConstrainedItems: PROFICIENCY_BAND_ASSESSMENTS.reduce((s, p) => s + p.constrainedProductionItems.length, 0),
      proficiencyOpenTasks: PROFICIENCY_BAND_ASSESSMENTS.length,
      proficiencyRetakeItems: PROFICIENCY_BAND_ASSESSMENTS.reduce((s, p) => s + p.retakeObjectiveItems.length, 0),
      placementItems: PLACEMENT_QUESTIONS.length,
      totalHeldOutAssessmentItems: isolationAudit.totalAuditedItems,
    },
    validation: {
      sentenceCorpusValid: sentenceValidation.valid,
      sentenceErrors: sentenceValidation.errors.length,
      readingCorpusValid: readingValidation.valid,
      readingErrors: readingValidation.errors.length,
      grammarDetailsValid: grammarDetailValidation.valid,
      grammarDetailErrors: grammarDetailValidation.errors.length,
      nearDuplicatePairsAt088: nearDupes.length,
      manifestPlannedReadings: CURRICULUM_MANIFEST.totalPlannedReadings,
      manifestSubstantiveGrammarTargets: CURRICULUM_MANIFEST.totalSubstantiveGrammarTargets,
      manifestTotalHeldOutGrammarTargets: CURRICULUM_MANIFEST.totalGrammarTargetsAssessedHeldOut,
    },
    courses: courseLedger,
    units: unitLedger,
  };

  const proficiencyMatrix = PROFICIENCY_BAND_ASSESSMENTS.map((p) => ({
    id: p.id,
    band: p.band,
    scopeCourses: p.scopeCourses,
    estimatedMinutes: p.estimatedMinutes,
    revision: p.revision,
    assessmentLocalPassageId: p.assessmentLocalPassage.id,
    objectiveItemsCount: p.objectiveItems.length,
    constrainedProductionCount: p.constrainedProductionItems.length,
    openTasksCount: 1,
    retakeObjectiveItemsCount: p.retakeObjectiveItems.length,
    uniqueTargetIdsCovered: Array.from(
      new Set([
        ...p.objectiveItems.flatMap((i) => i.targetIds),
        ...p.constrainedProductionItems.flatMap((c) => c.targetIds),
        ...p.openProductionTask.targetIds,
        ...p.retakeObjectiveItems.flatMap((r) => r.targetIds),
      ])
    ).sort(),
    notOfficialCertification: true,
  }));

  if (isBaseline) {
    fs.writeFileSync(path.join(outDir, 'baseline-inventory.json'), JSON.stringify(summary, null, 2));
    console.log('Wrote reconciliation/baseline-inventory.json');
  } else {
    fs.writeFileSync(path.join(outDir, 'completion-ledger.json'), JSON.stringify(summary, null, 2));
    fs.writeFileSync(
      path.join(outDir, 'grammar-coverage-matrix.json'),
      JSON.stringify(
        {
          generatedAt: summary.generatedAt,
          instructionalStatusCounts: grammarStatusCounts,
          assessmentCoverageCounts,
          statusCounts: grammarStatusCounts,
          targets: grammarMatrix,
        },
        null,
        2
      )
    );
    fs.writeFileSync(
      path.join(outDir, 'assessment-isolation-report.json'),
      JSON.stringify(
        {
          generatedAt: summary.generatedAt,
          liveCorpusAudit: isolationAudit,
          negativeLeakageDetectionProof: {
            injectedContaminatedItems: 3,
            detectedFindingsCount: negativeLeakageProof.findings.length - isolationAudit.findings.length,
            detectorProvenWorking: negativeLeakageProof.findings.length >= isolationAudit.findings.length + 3,
            injectedFindings: negativeLeakageProof.findings.filter((f) => f.itemId.startsWith('neg-test-')),
          },
        },
        null,
        2
      )
    );
    fs.writeFileSync(
      path.join(outDir, 'unit-course-proficiency-assessment-matrix.json'),
      JSON.stringify(
        {
          generatedAt: summary.generatedAt,
          evidenceContract: {
            outcomes: ['correct', 'incorrect', 'partial', 'unrecognized', 'self_assessed', 'skipped'],
            objectiveAndSelfAssessedSeparated: true,
            assessmentIsolatedFromSpacedRepetitionSchedulers: true,
            proficiencyBandBenchmarksAreInternalOnly: true,
          },
          summary: {
            totalUnits: unitLedger.length,
            unitsWithFullTargetAssessmentCoverage: unitLedger.filter(
              (u) => u.grammarTargets.assessedHeldOut === u.grammarTargets.total
            ).length,
            totalCourses: courseLedger.length,
            coursesWithObjectiveConstrainedAndOpenAssessments: courseLedger.filter(
              (c) =>
                c.assessments.courseObjectiveItems >= 6 &&
                c.assessments.courseConstrainedProductionItems >= 2 &&
                c.assessments.courseOpenTasks >= 2
            ).length,
            totalProficiencyBands: proficiencyMatrix.length,
            totalGrammarTargetsAssessedHeldOut: summary.totals.grammarTargetsAssessedHeldOut,
            totalHeldOutItemsAudited: isolationAudit.totalAuditedItems,
            isolationPassed: isolationAudit.passed,
          },
          proficiencyBands: proficiencyMatrix,
          courses: courseLedger.map((c) => ({
            level: c.level,
            title: c.title,
            grammarTargetsTotal: c.grammarTargets.total,
            grammarTargetsAssessedHeldOut: c.grammarTargets.assessedHeldOut,
            assessments: c.assessments,
            courseComplete: c.courseComplete,
          })),
          units: unitLedger.map((u) => ({
            unitId: u.unitId,
            level: u.level,
            grammarTargetsTotal: u.grammarTargets.total,
            grammarTargetsAssessedHeldOut: u.grammarTargets.assessedHeldOut,
            unitQuickChecksBaseline: u.unitQuickChecksBaseline,
            unitAssessmentItems: u.unitQuickChecks,
            unitComplete: u.unitComplete,
          })),
        },
        null,
        2
      )
    );
    const remainingWork = {
      generatedAt: summary.generatedAt,
      coursesRemaining: courseLedger
        .filter((c) => !c.courseComplete)
        .map((c) => ({
          level: c.level,
          sentencesRemaining: c.sentences.remaining,
          sentencesMissingKorean: c.sentences.koreanMissing,
          readingsRemaining: c.readings.remaining,
          readingsMissingKorean: c.readings.koreanMissing,
          grammarTargetsIncomplete: c.grammarTargets.total - c.grammarTargets.complete,
        })),
      unitsRemaining: unitLedger
        .filter((u) => !u.unitComplete)
        .map((u) => ({
          unitId: u.unitId,
          level: u.level,
          sentencesRemaining: u.sentences.remaining,
          readingsRemaining: u.readings.remaining,
          grammarTargetsIncomplete: u.grammarTargets.total - u.grammarTargets.complete,
        })),
      incompleteGrammarTargetIds: grammarMatrix.filter((g) => g.instructionalStatus !== 'COMPLETE').map((g) => ({
        id: g.id,
        level: g.level,
        unitId: g.unitId,
        status: g.instructionalStatus,
      })),
      unassessedGrammarTargetIds: grammarMatrix
        .filter((g) => g.totalHeldOutAssessmentCount === 0)
        .map((g) => ({ id: g.id, level: g.level, unitId: g.unitId })),
    };
    fs.writeFileSync(path.join(outDir, 'remaining-work.json'), JSON.stringify(remainingWork, null, 2));
    console.log(
      'Wrote completion-ledger, grammar-coverage-matrix, assessment-isolation-report, unit-course-proficiency-assessment-matrix, remaining-work'
    );
  }

  console.log(
    JSON.stringify(
      {
        mode: summary.mode,
        a1Fingerprint: a1Fingerprint.slice(0, 16),
        sentences: `${summary.totals.sentencesAuthored}/${summary.totals.sentencesPlanned} (KO: ${summary.totals.sentencesKoreanValid})`,
        readings: `${summary.totals.readingsAuthored}/${summary.totals.readingsPlanned} (KO: ${summary.totals.readingsKoreanValid})`,
        unitsComplete: `${summary.totals.unitsComplete}/${summary.totals.units}`,
        coursesComplete: `${summary.totals.coursesComplete}/${summary.totals.courses}`,
        grammarTargetsAssessedHeldOut: `${summary.totals.grammarTargetsAssessedHeldOut}/420`,
        totalHeldOutItemsAudited: isolationAudit.totalAuditedItems,
        grammarInstructionalStatusCounts: grammarStatusCounts,
        assessmentCoverageCounts,
        grammarDetailsValid: grammarDetailValidation.valid,
        isolationPassed: isolationAudit.passed,
        isolationFindings: isolationAudit.findings.length,
        negativeDetectorProven: negativeLeakageProof.findings.length >= isolationAudit.findings.length + 3,
      },
      null,
      2
    )
  );
}

if (process.argv[1] && process.argv[1].includes('reconcile-curriculum')) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
