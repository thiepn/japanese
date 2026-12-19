import type { ReviewTargetEnvelope as Target } from "./t/src/convergence/sharedContract";
export function dateKey(d: Date) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
function dayOf(x: Target) {
  return x.due.precision === "instant"
    ? dateKey(new Date(x.due.dueAt))
    : x.due.dueDate;
}
export function daily(
  rows: Target[],
  all: Target[],
  minutes: number,
  newLimit: number,
  now = new Date(),
) {
  const today = dateKey(now);
  const groups = ["kana", "lexeme", "kanji", "grammar-target", "sentence"];
  const kind = (x: Target) =>
    x.sourceApp === "foundations"
      ? "kana"
      : x.sourceApp === "bunsho" && x.entity.kind !== "grammar-target"
        ? "sentence"
        : x.entity.kind;
  const unique = (items: Target[]) =>
    Array.from(
      new Map(
        items
          .filter(
            (x) =>
              !x.suspended &&
              x.entity.domain !== "assessment" &&
              x.entity.kind !== "assessment-item",
          )
          .map((x) => [
            JSON.stringify([
              x.sourceApp,
              x.sourceTargetId,
              x.ability,
              x.senseRef?.senseIndex,
            ]),
            x,
          ]),
      ).values(),
    );
  const ready = unique(rows).sort((a, b) => dayOf(a).localeCompare(dayOf(b)));
  const planned = unique(all);
  const seconds = ready.reduce(
    (n, x) => n + (kind(x) === "kana" ? 18 : kind(x) === "lexeme" ? 23 : 35),
    0,
  );
  const estimate = Math.ceil(seconds / 60);
  const overdue = ready.filter((x) => dayOf(x) < today).length;
  const backlog = planned.some((x) => dayOf(x) < today);
  const allowance = backlog
    ? 0
    : Math.max(0, Math.min(8, newLimit, Math.floor((minutes - estimate) / 2)));
  const counts = groups.map((g) => ready.filter((x) => kind(x) === g).length);
  const forecast = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() + i + 1);
    return {
      date: d,
      count: planned.filter((x) => dayOf(x) === dateKey(d)).length,
    };
  });
  return {
    counts,
    estimate,
    overdue,
    allowance,
    forecast,
    total: ready.length,
    first: ready.length ? groups.indexOf(kind(ready[0])) : -1,
  };
}
