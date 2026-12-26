import {generateVocabExercise} from "./src/engine/exerciseGenerator.ts";
import {evaluateAnswer} from "./src/engine/evaluator.ts";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const pool = JSON.parse(readFileSync(new URL("./public/data/vocab-a1.json",import.meta.url)));
for (const [word,reading,other] of [["肉","にく","しし"],["眼鏡","めがね","がんきょう"],["嫌い","きらい","ぎらい"]]){
 const entry=pool.find(x=>x.primaryForm===word);
 const item=generateVocabExercise({entry,pool,family:'reading-typed',langMode:'en',uiLang:'en',hanjaEnabled:false});
 assert.equal(evaluateAnswer(item,reading).status,"correct");
 assert.notEqual(evaluateAnswer(item,other).status,"correct");
 console.log(word,entry.id,reading,"PASS");
}
const entry=pool.find(x=>x.primaryForm==="どうぞ");
const item=generateVocabExercise({entry,pool,family:'meaning-typed',langMode:'ko',uiLang:'ko',hanjaEnabled:false,senseIndex:1});
assert.equal(evaluateAnswer(item,"그러세요").status,"correct");
assert.notEqual(evaluateAnswer(item,"결단코").status,"correct");
assert.notEqual(evaluateAnswer({...item,expectedAnswers:["light (weight, not brightness)"]},"light (weight").status,"correct");
console.log("Korean permission sense and qualifier protection PASS");
