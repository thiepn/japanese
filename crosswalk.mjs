import fs from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const read = (f) => fs.readFileSync(f, "utf8"),
  json = (f) => JSON.parse(read(f)),
  save = (f, x) =>
    fs.writeFileSync("k/public/" + f + ".json", JSON.stringify(x));
const index = read("k/docs/convergence/lexical-identity-index.jsonl")
  .trim()
  .split(/\r?\n/)
  .map((x) => JSON.parse(x));
const b = json("b/docs/convergence/bunsho-lexical-occurrences.json"),
  t = json("t/docs/convergence/LEXICAL_OCCURRENCE_INVENTORY.json");
assert.equal(index.length, 60003);
assert.equal(b.occurrences.length, 46479);
assert.equal(Object.keys(b.sourceTexts).length, 6929);
assert(b.protectedAssessmentsExcluded);
const packs = new Map(),
  forms = new Map(),
  norm = (s) => s.normalize("NFKC");
const manifest = json("k/public/data/manifest.json");
for (const pack of manifest.packs) {
  const f = "k/public/data/" + pack.id + ".json";
  assert.equal(
    createHash("sha256").update(fs.readFileSync(f)).digest("hex"),
    pack.sha256,
  );
  if (/^(dict-ref|vocab)/.test(pack.id))
    for (const e of json(f))
      if (!packs.has(e.id) || pack.id.startsWith("vocab"))
        packs.set(e.id, pack.id);
}
assert.equal(packs.size, index.length);
const locator = index.map((x) => {
  assert(packs.has(x.id));
  for (const s of new Set([...x.writtenForms, ...x.readings].map(norm))) {
    if (!forms.has(s)) forms.set(s, []);
    forms.get(s).push(x);
  }
  return [x.id, x.writtenForms, x.readings, packs.get(x.id)];
});
save("locator", locator);
const counts = {};
function resolve(id, s, r) {
  const ids = (forms.get(norm(s)) || [])
    .filter((x) => !r || x.readings.some((y) => norm(y) === norm(r)))
    .map((x) => x.id);
  const status = ["unresolved", "candidate"][ids.length] || "ambiguous";
  counts[status] = (counts[status] || 0) + 1;
  return { id, status, ids };
}
const crosswalk = {
  foundations: t.records.map((x) =>
    resolve(x.corpusItemId, x.writtenForm, x.kanaReading),
  ),
  bunsho: b.occurrences.map((x) => {
    assert.equal(
      b.sourceTexts[x.sourceTextKey].slice(x.startOffset, x.endOffset),
      x.surface,
    );
    return resolve(x.id, x.surface, x.reading);
  }),
};
save("crosswalk", crosswalk);
const context = new Map();
for (const [i, x] of b.occurrences.entries()) {
  const text = b.sourceTexts[x.sourceTextKey];
  if (!context.has(text)) context.set(text, new Map());
  context
    .get(text)
    .set(x.surface, [x.surface, x.reading, crosswalk.bunsho[i].ids]);
}
save(
  "context",
  Array.from(context, ([s, m]) => [s, [...m.values()]]),
);
fs.copyFileSync("t/THIRD_PARTY_NOTICES.md", "k/public/foundations-notices.txt");
save("credits", manifest.attributions);
save(
  "examples",
  t.records.map((x) => [x.writtenForm, x.kanaReading, x.corpusItemId]),
);
console.log(manifest.packs.length, counts);
