import type { CurriculumLesson } from '../types/content';
import type { LessonProgressRecord } from '../types/learner';

function sameMembers(a: string[], b: string[]) {
  const members = new Set(b);
  return a.length === members.size && a.every(id => members.has(id));
}
export function currentProgress(l: CurriculumLesson, prior?: LessonProgressRecord) {
  if (!prior || !l.priorEntryIds) return prior;
  return sameMembers(l.entryIds, prior.introducedIds ?? []) ? prior : undefined;
}

export function retainProgress(record: LessonProgressRecord, prior?: LessonProgressRecord) {
  if (!prior) return record;
  const { previousVersions = [], ...snapshot } = prior;
  const changed = !sameMembers(record.introducedIds, prior.introducedIds ?? []);
  if (!changed && prior.status === 'completed' && record.status !== 'completed') return prior;
  return { ...record, previousVersions: changed ? [...previousVersions, snapshot] : previousVersions };
}
