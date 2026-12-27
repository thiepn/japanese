// Bounded current-release catalogue checks; not a linguistic certification.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {SENTENCE_DIRECTORY} from "./b/src/data/sentenceDirectory.ts";
import {ALL_SENTENCES} from "./b/src/data/sentences.ts";
import {pragmaticsBank} from "./b/src/data/pragmaticsR116.ts";
import {checkpointBank} from "./b/src/data/checkpointR110.ts";
import {depthBank} from "./b/src/data/listeningDepthR112.ts";
import {shadowBank} from "./b/src/data/shadowingR113.ts";
import {writingBank,extendedWritingIds} from "./b/src/data/writingBank.ts";
import {readingRecallBank} from "./b/src/data/readingRecallBank.ts";
import {practiceEntries} from "./practiceCatalogData.ts";
const json=file=>JSON.parse(readFileSync(new URL(file,import.meta.url),"utf8"));
const langs=["en","ko","de"];
const localized=(object,id)=>assert.ok(langs.every(l=>typeof object?.[l]==="string"&&object[l].trim()),"Missing locale: "+id);
const unique=(items,count=items.length)=>{assert.equal(items.length,count);assert.equal(new Set(items.map(i=>i.id)).size,count)};
const choices=(items,id)=>{for(const x of items)localized(x,id);for(const l of langs)assert.equal(new Set(items.map(x=>x[l])).size,items.length,"Duplicate choice: "+id)};
const words=["a1","a2","b1","b2","c1"].flatMap(level=>json("./k/public/data/vocab-"+level+".json"));
unique(words,11057);
const wordById=new Map(words.map(x=>[x.id,x]));
const natural=json("./k/src/data/contextR115.json");
const contextual=[...json("./k/src/data/contextR93.json"),...json("./k/src/data/contextR105.json"),...natural];
const kanji=json("./k/src/data/kanjiR106.json");
unique(contextual,150);unique(kanji,40);
for(const x of [...contextual,...kanji]){
 choices(x.options,x.id);localized(x.translation,x.id);localized(x.explanation,x.id);
 const model=x.stem.replace("［　］",x.options[0].en).replaceAll("【","").replaceAll("】","");
 assert.equal(model,x.model,"Missed model/answer alignment: "+x.id);
 if(x.lexemeId)assert.ok(wordById.has(x.lexemeId),"Unknown lexeme: "+x.id);
}
for(const x of natural){const w=wordById.get(x.lexemeId);assert.equal(w.level,x.lexemeLevel);assert.ok(w.senses.some(s=>s.index===x.senseIndex&&s.koGradable),x.id);localized(x.collocationMeaning,x.id)}
unique(pragmaticsBank,30);for(const x of pragmaticsBank){localized(x.title,x.id);localized(x.scenario,x.id);localized(x.explanation,x.id);choices(x.options,x.id);assert.equal(x.correctIndex,0)}
unique(checkpointBank,60);for(const x of checkpointBank)assert.equal(new Set(x.options).size,3,x.id);
unique(depthBank,10);unique(depthBank.flatMap(x=>x.questions),30);
for(const x of depthBank)for(const q of x.questions){localized(q.prompt,q.id);localized(q.explanation,q.id);choices(q.options,q.id)}
unique(shadowBank,20);for(const x of shadowBank){localized(x.focus,x.id);assert.ok(x.chunks.length&&x.beats.length)}
unique(writingBank,70);assert.equal(extendedWritingIds.size,20);
for(const x of writingBank){localized(x.prompt,x.id);assert.ok(x.model?.trim(),x.id)}
unique(readingRecallBank,50);
assert.equal(readingRecallBank.reduce((n,x)=>n+x.questions.length,0),120);
assert.deepEqual(SENTENCE_DIRECTORY,ALL_SENTENCES.map(({id,level,unitId})=>({id,level,unitId})));
assert.equal(ALL_SENTENCES.length,5420);
unique(practiceEntries);
const levels=json("./path-index.generated.json");
assert.equal(levels.grammar.length,420);assert.equal(levels.reading.length,260);assert.equal(levels.kanji.length,2136);
const summary={version:json("./package.json").version,vocabularyEntries:words.length,koreanGradableSenses:words.reduce((n,x)=>n+x.senses.filter(s=>s.koGradable).length,0),grammarTargets:levels.grammar.length,kanji:levels.kanji.length,sentences:ALL_SENTENCES.length,readingPassages:levels.reading.length,contextualVocabulary:contextual.length,activeKanji:kanji.length,pragmatics:pragmaticsBank.length,checkpoints:checkpointBank.length,depthQuestions:depthBank.flatMap(x=>x.questions).length,writing:writingBank.length,practiceRoutes:practiceEntries.length};
console.log(JSON.stringify(summary,null,2));
const {listeningPacks}=await import("./b/src/utils/nativeListening.ts");
const {createHash}=await import("node:crypto");
const listeningBank=json("./b/src/data/listeningR71.json");
unique(listeningBank,50);
for(const pack of listeningPacks){
 const scenario=[...listeningBank,...depthBank].find(x=>x.id===pack.id);
 assert.ok(scenario,"Unknown listening scenario: "+pack.id);
 assert.equal(createHash("sha256").update(scenario.script).digest("hex"),pack.scriptSha256);
 assert.equal(pack.turns.length,scenario.script.split("\n").length);
 for(const clip of [pack.full,...pack.turns]){
  const bytes=readFileSync(new URL("./k/public"+clip.path,import.meta.url));
  assert.equal(bytes.length,clip.bytes);
  assert.equal(createHash("sha256").update(bytes).digest("hex"),clip.sha256);
 }
}
console.log("Licensed recording packs:",listeningPacks.length);
const {checkpointGrammarTarget}=await import("./b/src/data/checkpointR110.ts");
const {checkpointFeedback}=await import("./b/src/data/checkpointFeedbackR126.ts");
const {GRAMMAR_TARGETS_BY_ID}=await import("./b/src/data/grammarTargetMap.ts");
const {ALL_LEVELS}=await import("./b/src/types/curriculum.ts");
for(const item of checkpointBank){
 localized(checkpointFeedback[item.id],item.id);
 if(item.skill==="grammar"){const g=GRAMMAR_TARGETS_BY_ID[checkpointGrammarTarget[item.id]];assert.ok(g&&ALL_LEVELS.indexOf(g.level)<=ALL_LEVELS.indexOf(item.level),item.id);}
}
