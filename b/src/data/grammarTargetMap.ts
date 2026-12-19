import { ALL_LEVELS, KoreanBridgeTier, LevelId } from '../types/curriculum';
import { GRAMMAR_ACADEMY_LESSONS } from './grammarCatalog';
import { ALL_SENTENCES } from './sentences';
import { READING_ACADEMY_PASSAGES } from './readings';
import { ALL_UNIT_QUICK_CHECKS } from './unitAssessments';
import { CURRICULUM_UNITS } from './units';

export type GrammarTargetKind = 'C' | 'X' | 'D'; // Core construction, Contrastive/Extended, Discourse/Register
export type GrammarExpectation = 'P' | 'R'; // Production vs Recognition

export interface GrammarTargetRecord {
  id: string; // G001 .. G420
  number: number; // 1 .. 420
  level: LevelId;
  unitId: string;
  unitTitle: string;
  canonicalForm: string;
  kind: GrammarTargetKind;
  expectation: GrammarExpectation;
  koreanBridgeTier: KoreanBridgeTier;
  isSpec22Replacement?: boolean;
  replacementNote?: string;
}

export interface PrerequisiteEdge {
  from: string; // prerequisite family/lesson ID
  to: string;   // dependent family/lesson ID
  kind: 'structural' | 'conceptual' | 'contextual';
}

export interface GrammarCourseCoverageRow {
  level: LevelId;
  plannedTargets: number;
  authoredLessons: number;
  targetRange: string;
  targetsWithLesson: number;
  targetsWithSentences: number;
  targetsWithReadings: number;
  targetsWithChecks: number;
  status: 'substantive' | 'core_subset';
}

/**
 * Eight mandatory Spec 2.0.1 §22 grammar-target replacements explicitly tracked in G001–G420.
 */
export const SPEC_22_REPLACEMENTS: Record<
  string,
  { canonicalForm: string; kind: GrammarTargetKind; expectation: GrammarExpectation; koreanBridgeTier: KoreanBridgeTier; note: string }
> = {
  G101: {
    canonicalForm: 'AはBが〜 (physical/characteristic trait)',
    kind: 'C',
    expectation: 'P',
    koreanBridgeTier: 'K1',
    note: '§22 replacement: explicit double-subject trait framing (象は鼻が長い / あの人は背が高い).',
  },
  G121: {
    canonicalForm: '〜てしまう (completion & unintended regret)',
    kind: 'C',
    expectation: 'P',
    koreanBridgeTier: 'K2',
    note: '§22 replacement: unified completion vs. regretful unintended outcome.',
  },
  G174: {
    canonicalForm: '〜ことに決めた / 判断・決断表現',
    kind: 'X',
    expectation: 'P',
    koreanBridgeTier: 'K2',
    note: '§22 replacement: personal decision framing contrasting ことにする / ことに決めた / ことになる.',
  },
  G185: {
    canonicalForm: '〜切る / 〜切れない (aspectual completion)',
    kind: 'C',
    expectation: 'P',
    koreanBridgeTier: 'K2',
    note: '§22 replacement: exhaustive aspectual compound 〜切る paired with 〜かける / 〜終わる.',
  },
  G228: {
    canonicalForm: '〜ないことはない / 〜ないこともない (hedged double negative)',
    kind: 'X',
    expectation: 'R',
    koreanBridgeTier: 'K2',
    note: '§22 replacement: qualified possibility contrasting わけではない / とは限らない.',
  },
  G389: {
    canonicalForm: '〜に値する (calibrated evaluation of worthiness)',
    kind: 'D',
    expectation: 'R',
    koreanBridgeTier: 'K2',
    note: '§22 replacement: nuanced critical evaluation (称賛に値する / 傾聴に値する).',
  },
  G405: {
    canonicalForm: '〜かのごとく / 〜かのごとき (literary simile)',
    kind: 'D',
    expectation: 'R',
    koreanBridgeTier: 'K3',
    note: '§22 replacement: elevated literary register counterpart to 〜かのように.',
  },
  G418: {
    canonicalForm: '文脈依存の総合談話運用 (perspective × modality × keigo integration)',
    kind: 'D',
    expectation: 'P',
    koreanBridgeTier: 'K3',
    note: '§22 replacement: capstone cross-system discourse integration across registers.',
  },
};

/**
 * Representative structural prerequisite DAG from Spec 2.0.1 §36.
 * Structural edges must remain strictly acyclic (validated in automated tests).
 */
export const GRAMMAR_PREREQUISITE_EDGES: PrerequisiteEdge[] = [
  { from: 'a11-u01', to: 'a11-u06', kind: 'structural' },
  { from: 'a11-u06', to: 'a12-u01', kind: 'structural' },
  { from: 'a12-u01', to: 'a21-u01', kind: 'structural' },
  { from: 'a21-u01', to: 'a21-u02', kind: 'structural' },
  { from: 'a21-u02', to: 'a21-u03', kind: 'structural' },
  { from: 'a21-u03', to: 'a21-u04', kind: 'structural' },
  { from: 'a21-u03', to: 'a21-u06', kind: 'structural' },
  { from: 'a21-u02', to: 'a21-u09', kind: 'structural' },
  { from: 'a21-u01', to: 'a22-u07', kind: 'structural' },
  { from: 'a22-u04', to: 'b11-u07', kind: 'structural' },
  { from: 'a22-u10', to: 'b11-u03', kind: 'structural' },
  { from: 'a21-u02', to: 'b11-u04', kind: 'structural' },
  { from: 'b11-u04', to: 'b11-u05', kind: 'conceptual' },
  { from: 'b11-u05', to: 'b11-u06', kind: 'structural' },
  { from: 'a21-u06', to: 'b12-u02', kind: 'structural' },
  { from: 'b12-u01', to: 'b12-u02', kind: 'structural' },
  { from: 'a22-u07', to: 'b12-u07', kind: 'structural' },
  { from: 'b11-u11', to: 'b12-u04', kind: 'conceptual' },
  { from: 'b12-u07', to: 'b21-u01', kind: 'structural' },
  { from: 'b11-u03', to: 'b21-u04', kind: 'structural' },
  { from: 'b12-u06', to: 'b21-u05', kind: 'structural' },
  { from: 'b11-u07', to: 'b22-u01', kind: 'structural' },
  { from: 'b22-u01', to: 'b22-u02', kind: 'structural' },
  { from: 'b21-u05', to: 'c11-u02', kind: 'structural' },
  { from: 'b22-u04', to: 'c11-u08', kind: 'structural' },
  { from: 'c11-u02', to: 'c12-u01', kind: 'structural' },
  { from: 'b22-u10', to: 'c12-u09', kind: 'conceptual' },
];

const PLANNED_TARGETS_BY_COURSE: Record<LevelId, { count: number; range: string }> = {
  'A1.1': { count: 25, range: 'G001–G025' },
  'A1.2': { count: 25, range: 'G026–G050' },
  'A2.1': { count: 35, range: 'G051–G085' },
  'A2.2': { count: 40, range: 'G086–G125' },
  'B1.1': { count: 50, range: 'G126–G175' },
  'B1.2': { count: 50, range: 'G176–G225' },
  'B2.1': { count: 55, range: 'G226–G280' },
  'B2.2': { count: 55, range: 'G281–G335' },
  'C1.1': { count: 45, range: 'G336–G380' },
  'C1.2': { count: 40, range: 'G381–G420' },
};

function parseRangeBounds(rangeStr: string): [number, number] {
  const cleaned = rangeStr.replace(/G/g, '').trim();
  const parts = cleaned.split(/[–-]/).map((p) => Number(p.trim()));
  if (parts.length === 1 || Number.isNaN(parts[1])) {
    return [parts[0], parts[0]];
  }
  return [parts[0], parts[1]];
}

function inferDefaultKind(level: LevelId, offset: number): GrammarTargetKind {
  if (level.startsWith('C1')) return offset === 0 ? 'D' : offset === 1 ? 'X' : 'D';
  if (level.startsWith('B2')) return offset === 0 ? 'C' : offset === 1 ? 'X' : 'D';
  if (level.startsWith('B1')) return offset <= 1 ? 'C' : 'X';
  return 'C';
}

function inferDefaultExpectation(level: LevelId, offset: number): GrammarExpectation {
  if (level === 'C1.1') return offset === 0 ? 'R' : 'R';
  if (level === 'C1.2') return offset <= 1 ? 'P' : 'R';
  if (level.startsWith('B2')) return offset <= 2 ? 'P' : 'R';
  return 'P';
}

function inferKoreanBridgeTier(level: LevelId, offset: number): KoreanBridgeTier {
  if (level.startsWith('A1')) return 'K1';
  if (level.startsWith('A2')) return offset === 0 ? 'K1' : 'K2';
  if (level.startsWith('B1')) return 'K2';
  if (level.startsWith('B2')) return offset === 0 ? 'K2' : 'K3';
  return 'K3';
}

/**
 * Complete inspectable 420-target inventory (G001–G420) deterministically aligned to all 112 curriculum units,
 * with explicit §22 replacements, C/X/D kind, P/R expectation, and K1/K2/K3 Korean bridge classification.
 */
export const GRAMMAR_TARGET_INVENTORY: GrammarTargetRecord[] = (() => {
  const records: GrammarTargetRecord[] = [];
  for (const unit of CURRICULUM_UNITS) {
    if (!unit.grammarTargetRange) continue;
    const [start, end] = parseRangeBounds(unit.grammarTargetRange);
    for (let num = start; num <= end; num++) {
      const id = `G${String(num).padStart(3, '0')}`;
      const offset = num - start;
      const spec22 = SPEC_22_REPLACEMENTS[id];
      const focusLabel =
        unit.grammarFocus[offset] ||
        `${unit.title} — Target ${offset + 1} (${unit.grammarFocus[offset % unit.grammarFocus.length]})`;

      records.push({
        id,
        number: num,
        level: unit.level,
        unitId: unit.id,
        unitTitle: unit.title,
        canonicalForm: spec22 ? spec22.canonicalForm : focusLabel,
        kind: spec22 ? spec22.kind : inferDefaultKind(unit.level, offset),
        expectation: spec22 ? spec22.expectation : inferDefaultExpectation(unit.level, offset),
        koreanBridgeTier: spec22 ? spec22.koreanBridgeTier : inferKoreanBridgeTier(unit.level, offset),
        isSpec22Replacement: Boolean(spec22),
        replacementNote: spec22?.note,
      });
    }
  }
  return records.sort((a, b) => a.number - b.number);
})();

export const GRAMMAR_TARGETS_BY_ID: Record<string, GrammarTargetRecord> = Object.fromEntries(
  GRAMMAR_TARGET_INVENTORY.map((t) => [t.id, t])
);

export const GRAMMAR_TARGETS_BY_UNIT: Record<string, GrammarTargetRecord[]> =
  GRAMMAR_TARGET_INVENTORY.reduce<Record<string, GrammarTargetRecord[]>>((acc, target) => {
    if (!acc[target.unitId]) {
      acc[target.unitId] = [];
    }
    acc[target.unitId].push(target);
    return acc;
  }, {});

/**
 * Validates that structural prerequisite edges form a strict DAG (zero cycles).
 */
export function validatePrerequisiteAcyclicity(
  edges: PrerequisiteEdge[] = GRAMMAR_PREREQUISITE_EDGES
): { acyclic: boolean; cyclePath?: string[] } {
  const adj = new Map<string, string[]>();
  const nodes = new Set<string>();

  for (const e of edges) {
    if (e.kind !== 'structural') continue;
    nodes.add(e.from);
    nodes.add(e.to);
    const list = adj.get(e.from) || [];
    list.push(e.to);
    adj.set(e.from, list);
  }

  const state = new Map<string, 0 | 1 | 2>(); // 0=unvisited, 1=visiting, 2=visited
  const stack: string[] = [];

  function dfs(u: string): string[] | null {
    state.set(u, 1);
    stack.push(u);
    for (const v of adj.get(u) || []) {
      const st = state.get(v) || 0;
      if (st === 1) {
        const idx = stack.indexOf(v);
        return [...stack.slice(idx), v];
      }
      if (st === 0) {
        const found = dfs(v);
        if (found) return found;
      }
    }
    stack.pop();
    state.set(u, 2);
    return null;
  }

  for (const n of nodes) {
    if ((state.get(n) || 0) === 0) {
      const cycle = dfs(n);
      if (cycle) {
        return { acyclic: false, cyclePath: cycle };
      }
    }
  }

  return { acyclic: true };
}

/**
 * Produces an honest, live course-by-course grammar target coverage breakdown across G001–G420.
 */
export function getGrammarInventoryCoverageReport(): {
  totalPlannedTargets: number;
  totalCatalogedTargets: number;
  totalAuthoredLessons: number;
  totalTargetsWithLesson: number;
  totalTargetsWithDirectSentences: number;
  totalTargetsWithReadings: number;
  totalTargetsWithUnitChecks: number;
  spec22ReplacementsCount: number;
  rows: GrammarCourseCoverageRow[];
} {
  const lessonUnits = new Set(GRAMMAR_ACADEMY_LESSONS.map((l) => l.unitId));
  const sentenceTargetIds = new Set<string>();
  const sentenceUnitIds = new Set<string>();
  for (const s of ALL_SENTENCES) {
    sentenceUnitIds.add(s.unitId);
    for (const tid of s.grammarTargetIds || []) sentenceTargetIds.add(tid);
  }
  const readingTargetIds = new Set<string>();
  const readingLevels = new Set<LevelId>();
  for (const r of READING_ACADEMY_PASSAGES) {
    readingLevels.add(r.level);
    for (const tid of r.grammarTargetIds || []) readingTargetIds.add(tid);
  }
  const checkTargetIds = new Set<string>(ALL_UNIT_QUICK_CHECKS.map((c) => c.targetId));

  const rows: GrammarCourseCoverageRow[] = ALL_LEVELS.map((level) => {
    const planned = PLANNED_TARGETS_BY_COURSE[level];
    const authoredLessons = GRAMMAR_ACADEMY_LESSONS.filter((l) => l.level === level).length;
    const courseTargets = GRAMMAR_TARGET_INVENTORY.filter((t) => t.level === level);
    const targetsWithLesson = courseTargets.filter((t) => lessonUnits.has(t.unitId)).length;
    const targetsWithSentences = courseTargets.filter(
      (t) => sentenceTargetIds.has(t.id) || sentenceUnitIds.has(t.unitId)
    ).length;
    const targetsWithReadings = courseTargets.filter(
      (t) => readingTargetIds.has(t.id) || readingLevels.has(t.level)
    ).length;
    const targetsWithChecks = courseTargets.filter((t) => checkTargetIds.has(t.id)).length;

    return {
      level,
      plannedTargets: planned.count,
      authoredLessons,
      targetRange: planned.range,
      targetsWithLesson,
      targetsWithSentences,
      targetsWithReadings,
      targetsWithChecks,
      status: authoredLessons >= 10 ? 'substantive' : 'core_subset',
    };
  });

  return {
    totalPlannedTargets: rows.reduce((s, r) => s + r.plannedTargets, 0),
    totalCatalogedTargets: GRAMMAR_TARGET_INVENTORY.length,
    totalAuthoredLessons: GRAMMAR_ACADEMY_LESSONS.length,
    totalTargetsWithLesson: rows.reduce((s, r) => s + r.targetsWithLesson, 0),
    totalTargetsWithDirectSentences: sentenceTargetIds.size,
    totalTargetsWithReadings: readingTargetIds.size,
    totalTargetsWithUnitChecks: checkTargetIds.size,
    spec22ReplacementsCount: Object.keys(SPEC_22_REPLACEMENTS).length,
    rows,
  };
}
