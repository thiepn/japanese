import type { ReviewTargetEnvelope as Target } from "./t/src/convergence/sharedContract";
export type Round = {
  id: string;
  date: string;
  targets: { id: string; group: number; count: number }[];
};
function group(t: Target) {
  if (t.sourceApp === "foundations") return 0;
  if (t.sourceApp === "kotoba") return t.entity.kind === "kanji" ? 2 : 1;
  return t.entity.kind === "grammar-target" ? 3 : 4;
}
function identity(t: Target) {
  return JSON.stringify([
    t.sourceApp,
    t.sourceTargetId,
    t.entity.kind,
    t.ability,
    t.senseRef?.senseIndex,
  ]);
}
function count(t: Target) {
  const raw = t.rawState as { totalReviews?: number; card?: { reps?: number } };
  return raw.totalReviews ?? raw.card?.reps ?? 0;
}
export function begin(rows: Target[], date: string, filter: number[]) {
  const eligible = rows.filter(
    (t) =>
      !t.suspended &&
      t.entity.domain !== "assessment" &&
      t.entity.kind !== "assessment-item" &&
      filter.includes(group(t)),
  );
  const targets = [
    ...new Map(
      eligible.map((t) => [
        identity(t),
        { id: identity(t), group: group(t), count: count(t) },
      ]),
    ).values(),
  ];
  return { id: crypto.randomUUID(), date, targets };
}
// Recompute from native scheduler counters. Undo, suspension and unavailable
// content must never be treated as another successful answer.
export function progress(round: Round, all: Target[], due: Target[]) {
  const states = new Map(all.map((t) => [identity(t), t])),
    ready = new Set(due.map(identity));
  const pending: number[] = [],
    completed = [0, 0, 0, 0, 0];
  let skipped = 0;
  for (const x of round.targets) {
    const t = states.get(x.id);
    if (!t || t.suspended) skipped++;
    else if (count(t) > x.count) completed[x.group]++;
    else if (ready.has(x.id)) pending.push(x.group);
    else skipped++;
  }
  return {
    pending,
    skipped,
    completed,
    done: completed.reduce((a, b) => a + b, 0),
  };
}
