import type { GrammarTargetProgressRecord, PracticeActivityRecord } from '../types/curriculum';
import type { GrammarTargetDetail } from '../types/grammarTargetDetail';

export type GrammarTargetProgressMap = Record<string, GrammarTargetProgressRecord>;
const validId = (id: string) => /^G\d{3}$/.test(id) && Number(id.slice(1)) >= 1 && Number(id.slice(1)) <= 420;
const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);

export function normalizeGrammarTargetProgress(value: unknown): GrammarTargetProgressMap {
  const result: GrammarTargetProgressMap = {};
  if (!isObject(value)) return result;
  for (const [id, raw] of Object.entries(value)) {
    if (!validId(id) || !isObject(raw)) continue;
    const guided: Record<string, boolean> = {};
    if (isObject(raw.guided)) {
      for (const [item, correct] of Object.entries(raw.guided)) {
        if ([id + '-gp-1', id + '-gp-2'].includes(item) && typeof correct === 'boolean') guided[item] = correct;
      }
    }
    result[id] = { guided, applicationReviewed: raw.applicationReviewed === true,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : '' };
  }
  return result;
}

export function updateGrammarTargetProgress(previous: GrammarTargetProgressMap | undefined, record: PracticeActivityRecord): GrammarTargetProgressMap | undefined {
  if (!['grammar_target_guided', 'grammar_target_application'].includes(record.format)) return previous;
  const id = record.targetIds?.length === 1 ? record.targetIds[0] : '';
  if (!validId(id) || !record.itemId || record.totalItems !== 1) return previous;
  const old = previous?.[id] || { guided: {}, applicationReviewed: false, updatedAt: '' };
  const next = { ...old, guided: { ...old.guided }, updatedAt: record.completedAt };
  if (record.format === 'grammar_target_guided') {
    if (![id + '-gp-1', id + '-gp-2'].includes(record.itemId)) return previous;
    next.guided[record.itemId] = Boolean(old.guided[record.itemId] || record.outcomes.correct === 1);
  } else if (record.itemId === id + '-app' && record.outcomes.self_assessed === 1) {
    next.applicationReviewed = true;
  } else return previous;
  return { ...previous, [id]: next };
}

type PracticeShape = Pick<GrammarTargetDetail,'id'|'prerequisiteTargetIds'> & { guidedPractice: Pick<GrammarTargetDetail['guidedPractice'][number],'id'>[] };

export function isGrammarTargetPracticed(detail: PracticeShape, expectation: 'P' | 'R', progress: GrammarTargetProgressMap | undefined): boolean {
  const p = progress?.[detail.id];
  return Boolean(p && detail.guidedPractice.length && detail.guidedPractice.every(gp => p.guided[gp.id]) &&
    (expectation === 'R' || p.applicationReviewed));
}

export function nextGrammarTarget<T extends PracticeShape>(course: T[], all: Record<string, T>, expectation: (id: string) => 'P' | 'R', progress: GrammarTargetProgressMap | undefined): T | undefined {
  const done = (d: T) => isGrammarTargetPracticed(d, expectation(d.id), progress);
  const visit = (d: T, seen: Set<string>): T | undefined => {
    if (seen.has(d.id)) return undefined;
    seen.add(d.id);
    for (const id of d.prerequisiteTargetIds) {
      const pre = all[id];
      if (pre && !done(pre)) {
        const recommendation = visit(pre, seen);
        if (recommendation) return recommendation;
      }
    }
    return done(d) ? undefined : d;
  };
  for (const d of course) {
    if (done(d)) continue;
    const recommendation = visit(d, new Set());
    if (recommendation) return recommendation;
  }
  return undefined;
}
