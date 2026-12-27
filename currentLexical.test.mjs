import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {generateVocabExercise,getGradableKoreanGlosses} from "./k/src/engine/exerciseGenerator.ts";
import {evaluateAnswer} from "./k/src/engine/evaluator.ts";
// Verify current frozen packs, not missing historical authoring ledgers.
test("Every current Korean-gradable sense can be retrieved and correctly graded",()=>{
 let words=0,graded=0,primary=0,ungradable=0;
 for(const level of ["a1","a2","b1","b2","c1"]){
  const entries=JSON.parse(readFileSync("k/public/data/vocab-"+level+".json"));
  for(const entry of entries){
   words++;
   const sense=entry.senses[entry.instructionSense??0];
   if(sense?.koGradable)primary++;
   else ungradable++;
   for(const s of entry.senses){
    if(!s.koGradable)continue;
    const id=entry.id+":s"+s.index;
    const answers=getGradableKoreanGlosses(s);
    assert.ok(answers.length,id);
    const card=generateVocabExercise({entry,pool:[entry],langMode:"ko",uiLang:"ko",hanjaEnabled:false,family:"meaning-typed",senseIndex:s.index,seed:1});
    assert.equal(card.senseIndex,s.index,id);
    assert.equal(card.koGradableWarning,false,id);
    assert.ok(card.targetId.endsWith(":s"+s.index+":vocab-meaning"),id);
    for(const answer of answers)assert.equal(evaluateAnswer(card,answer).status,"correct",id+" "+answer);
    assert.notEqual(evaluateAnswer(card,"잘못된답안XYZ").status,"correct",id);
    graded++;
   }
  }
 }
 assert.deepEqual({words,graded,primary,ungradable},{words:11057,graded:15769,primary:11052,ungradable:5});
});
