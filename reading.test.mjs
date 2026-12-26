import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { searchRank } from "./searchRank.ts";
import { READING_ACADEMY_PASSAGES as readings } from "./b/src/data/readings.ts";
import { ALL_SENTENCES as corpus } from "./b/src/data/sentences.ts";
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const passages = json("k/public/data/immersion.json");
const lexemes = ["a1", "a2", "b1", "b2", "c1"].flatMap((x) =>
  json("k/public/data/vocab-" + x + ".json"),
);
const words = new Map(lexemes.map((w) => [w.id, w]));
test("Inflections and romaji rank above incidental matches", () => {
  for (const [surface, lemma] of [
    ["乗りました", "乗る"],
    ["始まります", "始まる"],
    ["食べました", "食べる"],
    ["来ました", "来る"],
    ["行った", "行く"],
    ["taberu", "食べる"],
  ]) {
    const rank = searchRank(surface);
    const word = lexemes.find((w) => w.primaryForm === lemma);
    assert.ok(
      [2, 3].includes(
        rank(["vocabulary", word.id, lemma, word.primaryReading]),
      ),
      surface,
    );
  }
  assert.equal(
    searchRank("essen")(["sentences", "id", "使者", "messenger essence"]),
    0,
  );
  assert.equal(
    searchRank("essen")(["sentences", "id", "食事", "Wir essen jetzt."]),
    4,
  );
});
test("Every passage reconstructs and polite verb preparation excludes noun stems", () => {
  assert.equal(passages.length, 155);
  let total = 0;
  for (const p of passages)
    for (const s of p.sentences) {
      total++;
      assert.equal(s.rubySegments.map((t) => t.text).join(""), s.ja);
      for (const [i, t] of s.rubySegments.entries()) {
        const form = words.get(t.lexemeId)?.primaryForm;
        if (!form || form === "いらっしゃい") continue;
        const tail = s.rubySegments
          .slice(i)
          .map((x) => x.text)
          .join("");
        if (tail.startsWith(form))
          assert.doesNotMatch(tail.slice(form.length), /^ま(す|し|せ)/, s.ja);
      }
    }
  assert.equal(total, 520);
  const tokyo = passages
    .find((p) => p.id === "v4ep:a1-01")
    .targetVocabIds.map((id) => words.get(id)?.primaryForm);
  const segments=passages.find(p=>p.id==="v4ep:a1-01").sentences.flatMap(s=>s.rubySegments).map(t=>words.get(t.lexemeId)?.primaryForm);
  assert.ok(segments.includes("休む"));
  for (const verb of ["始まる", "乗る"])
    assert.ok(tokyo.includes(verb));
  for (const noun of ["始まり", "乗り", "休み"])
    assert.ok(!tokyo.includes(noun));
});
test("Ordinary readings and G323 summary", () => {
  assert.equal(readings.length, 260);
  for(const block of readings.flatMap(r=>r.blocks))
    assert.equal(block.segments.map(t=>t.text).join(""),block.japanese,block.id);
  assert.equal(corpus.length, 5420);
  const sentence = corpus.find((s) => s.id === "b22-u10-b23-45");
  assert.equal(sentence.japanese, "要するに、継続が信頼を生むということだ。");
  assert.equal(
    sentence.readingKana,
    "ようするに、けいぞくがしんらいをうむということだ。",
  );
  const variants = readings
    .flatMap((r) => r.blocks)
    .filter((b) => /始まります|乗りました/.test(b.japanese));
  console.log(variants.length, "ordinary blocks matching the two inflections");
});
