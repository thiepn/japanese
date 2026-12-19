import { readFileSync, writeFileSync } from "node:fs";
import { GRAMMAR_TARGET_DETAILS_LIST as grammar } from "./b/src/data/grammarTargetDetails.ts";
import { READING_ACADEMY_PASSAGES as readings } from "./b/src/data/readings.ts";
import { ALL_SENTENCES as sentences } from "./b/src/data/sentences.ts";
import assert from "node:assert/strict";
assert.deepEqual(
  [grammar.length, readings.length, sentences.length],
  [420, 260, 5420],
);
// Node executes the original matcher. The browser only reads its deterministic results.
writeFileSync(
  "b/src/data/links.generated.json",
  JSON.stringify(
    Object.fromEntries(
      grammar.map((g) => [
        g.id,
        {
          ids: g.linkedSentenceIds,
          meta: g.linkedSentenceMeta,
          refs: g.linkedReadingRefs,
        },
      ]),
    ),
  ),
);
writeFileSync(
  "k/public/ordinary.json",
  JSON.stringify([
    ...["a1", "a2", "b1", "b2", "c1"].flatMap((level) =>
      JSON.parse(
        readFileSync("k/public/data/vocab-" + level + ".json", "utf8"),
      ).map((w) => [
        "vocabulary",
        w.id,
        w.primaryForm,
        [
          w.primaryReading,
          ...w.senses.flatMap((s) => [...s.en, ...(s.ko || [])]),
        ].join(" "),
      ]),
    ),
    ...JSON.parse(readFileSync("k/public/data/kanji-joyo.json", "utf8")).map(
      (k) => [
        "kanji",
        k.id,
        k.literal,
        [...k.onYomi, ...k.kunYomi, ...k.meaningsEn, k.koreanHangul].join(" "),
      ],
    ),
    ...grammar.map((g) => [
      "grammar",
      g.id,
      g.canonicalForm,
      [g.meaningEn, g.meaningKo].join(" "),
    ]),
    ...readings.map((r) => [
      "reading",
      r.id,
      r.japaneseTitle || r.id,
      r.blocks.map((b) => b.japanese).join(" "),
    ]),
    ...sentences.map((s) => [
      "sentences",
      s.id,
      s.japanese,
      [s.readingKana, s.english, s.korean, s.german].join(" "),
    ]),
  ]),
);
writeFileSync(
  "k/public/connections.json",
  JSON.stringify({
    grammar: Object.fromEntries(
      grammar.map((g) => [
        g.id,
        {
          form: g.canonicalForm,
          en: g.meaningEn,
          ko: g.meaningKo,
          rule: g.formationRuleEn,
          ruleKo: g.formationRuleKo,
          examples: g.linkedSentenceIds,
        },
      ]),
    ),
    sentences: Object.fromEntries(
      sentences.map((s) => [
        s.id,
        { ja: s.japanese, grammar: s.grammarTargetIds },
      ]),
    ),
    readings: Object.fromEntries(
      readings.map((r) => [r.id, r.grammarTargetIds ?? []]),
    ),
  }),
);
