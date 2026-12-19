import test from "node:test";
import assert from "node:assert/strict";
import { daily } from "./daily";
import type { ReviewTargetEnvelope as Target } from "./t/src/convergence/sharedContract";
import { isValidLocalDateString } from "./b/src/convergence/reviewRows";
const now = new Date(2026, 11, 30, 12);
const row = (day: string, id: string, kind = "lexeme", source = "kotoba") =>
  ({
    sourceApp: source,
    sourceTargetId: id,
    entity: { id, domain: source === "bunsho" ? "grammar" : "lexical", kind },
    ability: "recognition",
    due: { precision: "local-date", dueDate: day },
    suspended: false,
  }) as Target;
test("Daily review respects distinct abilities, rejects suspended and assessment records, counts each target once", () => {
  const x = row("2026-12-30", "1");
  const y = row("2026-12-25", "2", "grammar-target", "bunsho");
  const a = [
    x,
    x,
    y,
    { ...x, ability: "production" },
    { ...row("2026-12-26", "3"), suspended: true },
    row("2026-12-23", "4", "assessment-item"),
  ];
  const d = daily(a, a, 20, 10, now);
  assert.deepEqual(d.counts, [0, 2, 0, 1, 0]);
  assert.equal(d.overdue, 1);
  assert.equal(d.first, 3);
  assert.equal(d.allowance, 0);
});
test("Study budget limits acquisition and leaves existing scheduler records untouched", () => {
  const a = [row("2026-12-30", "1")];
  const before = structuredClone(a);
  assert.equal(daily(a, a, 1, 15, now).allowance, 0);
  assert.equal(daily(a, a, 20, 3, now).allowance, 3);
  assert.equal(daily(a, a, 60, 30, now).allowance, 8);
  assert.deepEqual(a, before);
});
test("Forecast crosses year boundary and never schedules malformed local dates", () => {
  const rows = [
    row("2026-12-31", "1"),
    row("2027-01-01", "2"),
    row("2027-01-06", "3"),
  ];
  assert.deepEqual(
    daily([], rows, 20, 5, now).forecast.map((x) => x.count),
    [1, 1, 0, 0, 0, 0, 1],
  );
  assert.equal(isValidLocalDateString("2026-02-29"), false);
  assert.equal(isValidLocalDateString("2028-02-29"), true);
  assert.equal(isValidLocalDateString("2026-13-40"), false);
});
