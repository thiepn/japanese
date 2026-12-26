import fs from "node:fs";
import assert from "node:assert/strict";
const data = (name) =>
  JSON.parse(fs.readFileSync("k/public/data/" + name + ".json", "utf8"));
const vocab = ["a1", "a2", "b1", "b2", "c1"].flatMap((level) =>
  data("vocab-" + level),
);
const ids = new Set(vocab.map((v) => v.id)),
  forms = new Map();
const problems = [],
  warnings = [],
  examples = new Set();
function verify(ok, type, id) {
  if (!ok) problems.push([type, id]);
}
verify(ids.size === vocab.length, "duplicate curriculum ID", "vocabulary");
for (const word of vocab) {
  const { id, primaryForm, primaryReading, senses } = word;
  const readings = forms.get(primaryForm) ?? new Set();
  readings.add(primaryReading);
  forms.set(primaryForm, readings);
  verify(
    primaryForm && primaryReading && senses.length,
    "missing core field",
    id,
  );
  for (const sense of senses) {
    verify(
      !sense.koGradable ||
        (sense.ko.length && ["curated-override","course-authored"].includes(sense.koQualityStatus) && sense.senseKind!=="reference-aggregate" ),
      "ineligible Korean",
      id,
    );
    if (!sense.en.length) warnings.push(["no English", id, sense.index]);
  }
  for (const ex of word.examples) {
    examples.add(ex.ja);
    verify(
      senses.some((s) => s.index === ex.senseIndex),
      "missing sense",
      ex.id,
    );
    for (const span of ex.targetSpans) {
      verify(
        span.start >= 0 &&
          span.end > span.start &&
          span.end <= ex.ja.length &&
          ex.ja.slice(span.start, span.end) === span.surface,
        "span mismatch",
        ex.id,
      );
    }
    if (ex.clozeEligible && !ex.targetSpans.length)
      warnings.push(["cloze without span", ex.id]);
  }
}
for (const row of data("v4-collocations").items)
  if (row.headwordId && !ids.has(row.headwordId))
    warnings.push(["noncurriculum collocation", row.id]);
const lessonTargets = JSON.parse(
  fs.readFileSync("b/src/data/lesson-targets.json"),
);
const links = Object.values(lessonTargets).flat();
verify(
  links.length === 420 &&
    new Set(links).size === 420 &&
    Object.keys(lessonTargets).length === 112,
  "grammar coverage",
  "lesson-targets",
);
const ambiguous = Object.fromEntries(
  [...forms].filter(([, r]) => r.size > 1).map(([k, r]) => [k, [...r]]),
);
const summary = {
  entries: ids.size,
  distinctJapanese: examples.size,
  ambiguousForms: Object.keys(ambiguous).length,
  problems: problems.length,
  warnings: warnings.length,
};
fs.mkdirSync("verification/C05", { recursive: true });
fs.writeFileSync(
  "verification/C05/quality.json",
  JSON.stringify(
    {
      summary,
      problems,
      warnings,
      ambiguous,
      attributions: data("manifest").attributions,
    },
    null,
    2,
  ),
);
console.log(summary, problems.slice(0, 4), warnings.slice(0, 4));
assert.equal(problems.length, 0);
