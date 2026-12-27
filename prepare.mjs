import { readFileSync, writeFileSync } from "node:fs";
import { GRAMMAR_TARGET_DETAILS_LIST as grammar } from "./b/src/data/grammarTargetDetails.ts";
import { READING_ACADEMY_PASSAGES as readings } from "./b/src/data/readings.ts";
import { ALL_SENTENCES as sentences } from "./b/src/data/sentences.ts";
import assert from "node:assert/strict";
import { GRAMMAR_TARGETS_BY_ID } from "./b/src/data/grammarTargetMap.ts";
import { SENTENCE_GERMAN_OVERLAY as de } from "./b/src/data/sentencesGermanOverlay.ts";
import { SENTENCE_KOREAN_OVERLAY as ko } from "./b/src/data/sentencesKoreanOverlay.ts";
assert.deepEqual(
  [grammar.length, readings.length, sentences.length],
  [420, 260, 5420],
);
const byLesson = {};
for(const target of grammar)(byLesson[target.lessonId]??=[]).push(target.id);
assert.equal(Object.keys(byLesson).length,112);
writeFileSync("b/src/data/lesson-targets.json",JSON.stringify(byLesson));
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
          ...w.senses.slice().sort((a,b)=>Number(b.index===(w.instructionSense??0))-Number(a.index===(w.instructionSense??0))).flatMap((s) => [...(s.teachingForm?[s.teachingForm]:[]), ...s.en, ...(s.koGradable?s.ko:[]), ...(s.de?[s.de]:[])]),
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
      [s.readingKana, s.english, ko[s.id] ?? s.korean, de[s.id] ?? s.german].join(" "),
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

// Small learner-path index: no answer keys, protected assessments or full lesson bodies.
const curriculumPath = JSON.parse(readFileSync("k/public/data/curriculum.json","utf8"));
const kanjiPath = JSON.parse(readFileSync("k/public/data/kanji-joyo.json","utf8"));
const listeningPath = JSON.parse(readFileSync("b/src/data/listeningR71.json","utf8"));
writeFileSync("path-index.generated.json",JSON.stringify({
  grammar: grammar.map(g=>({id:g.id,level:g.level,form:g.canonicalForm,expectation:GRAMMAR_TARGETS_BY_ID[g.id].expectation,prerequisiteTargetIds:g.prerequisiteTargetIds,guidedPractice:g.guidedPractice.map(p=>({id:p.id}))})),
  reading: readings.map(r=>({id:r.id,level:r.level,title:r.japaneseTitle,questionCount:r.questions.length})),
  vocabulary: curriculumPath.levels.flatMap(level=>level.units.flatMap(unit=>unit.lessons.map(l=>({id:l.id,level:level.level,...(l.priorEntryIds?{entryIds:l.entryIds}:{} )})))),
  kanji: kanjiPath.map(k=>({id:k.id,level:k.band})),
  listening:listeningPath.map(l=>({id:l.id,level:l.level}))
}));

// Only stable identity and routing metadata are needed to hydrate the learner shell.
// Keep the full multilingual sentences inside the lazy-loaded course workspace.
const directory=[];
for(const sentence of sentences){
  assert.ok(sentence.id.startsWith(sentence.unitId+"-"));
  const match=/^(.*?)(\d+)$/.exec(sentence.id.slice(sentence.unitId.length+1));
  assert.ok(match,"Canonical sentence ID has a numeric suffix");
  const [_,prefix,digits]=match,n=Number(digits),width=digits.length;
  const last=directory.at(-1);
  if(last&&last[0]===sentence.level&&last[1]===sentence.unitId&&last[2]===prefix&&last[3]===width&&last[5]+1===n)last[5]=n;
  else directory.push([sentence.level,sentence.unitId,prefix,width,n,n]);
}
assert.deepEqual(directory.flatMap(([level,unitId,prefix,width,start,end])=>Array.from({length:end-start+1},(_,i)=>[unitId+"-"+prefix+String(start+i).padStart(width,"0"),level,unitId])),sentences.map(s=>[s.id,s.level,s.unitId]));
writeFileSync("b/src/data/sentence-directory.generated.json",JSON.stringify(directory));
