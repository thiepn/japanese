import test from 'node:test';
import assert from 'node:assert/strict';
import exercises from './b/src/data/forgeR77.json';
import {writingBank} from './b/src/data/writingBank';
import {RESPONSES} from './b/src/data/speakingR92';
import {rewriteReadings,writingAlternatives,speakingAlternatives} from './b/src/data/productionR125';
import {acceptedRewriteForms,matchesProduction,comparisonParts,normalizeWritingReflection} from './b/src/utils/productiveFeedback';
import {checkpointBank,checkpointGrammarTarget} from './b/src/data/checkpointR110';
import {checkpointFeedback} from './b/src/data/checkpointFeedbackR126';
import {GRAMMAR_TARGETS_BY_ID} from './b/src/data/grammarTargetMap';
import {ALL_LEVELS} from './b/src/types/curriculum';
import {createInitialAppState,validateAndNormalizeStateObject} from './b/src/utils/storage';

test('mixed orthography accepts only curated variants and retains grammar distinctions',()=>{
 const rewrites=exercises.filter(x=>x.mode==='rewrite');
 assert.equal(rewrites.length,20);
 for(const x of rewrites){
  assert.ok(rewriteReadings[x.id]?.every(([surface])=>x.model.includes(surface)),x.id);
  const variants=acceptedRewriteForms(x.id,x.model,x.alternatives);
  assert.ok(variants.length>=4,x.id);
  for(const form of variants)assert.ok(matchesProduction(x.id,form,x.model,x.alternatives));
  assert.ok(!matchesProduction(x.id,x.model.replace(/[。]$/,'')+'か',x.model,x.alternatives));
 }
 const x=rewrites[0];
 assert.ok(matchesProduction(x.id,'毎朝、コーヒーをのみません。',x.model,x.alternatives));
 assert.ok(!matchesProduction(x.id,'毎朝、コーヒーを飲みます。',x.model,x.alternatives));
 assert.ok(!matchesProduction(x.id,'毎朝、コーヒーが飲みません。',x.model,x.alternatives));
 assert.deepEqual(comparisonParts('私は学生です。','私は先生です。'),{answer:['私は','学','生です。'],model:['私は','先','生です。']});
});
test('all formative checkpoint explanations are localized and grammar targets are taught at or before the course',()=>{
 assert.equal(checkpointBank.length,60);
 assert.equal(Object.keys(checkpointFeedback).length,60);
 for(const item of checkpointBank){
  for(const lang of ['en','ko','de'] as const) assert.ok(checkpointFeedback[item.id]?.[lang]?.trim(),item.id+' '+lang);
  if(item.skill==='grammar'){
   const g=GRAMMAR_TARGETS_BY_ID[checkpointGrammarTarget[item.id]];
   assert.ok(g,item.id);
   assert.ok(ALL_LEVELS.indexOf(g.level)<=ALL_LEVELS.indexOf(item.level),item.id);
  }
 }
 assert.equal(Object.keys(checkpointGrammarTarget).length,20);
 for(const [id,alt] of Object.entries(writingAlternatives)){const item=writingBank.find(i=>i.id===id);assert.ok(item&&item.model!==alt,id);}
 for(const [id,alt] of Object.entries(speakingAlternatives)){const item=RESPONSES.find(i=>i.id===id);assert.ok(item&&item.chunks.join('')!==alt,id);}
});
test('optional original and revised text survives normal import without influencing scores',()=>{
 const reflection={original:'これ本です。',revision:'これは本です。',checked:[0,1,1,99]};
 const sanitized=normalizeWritingReflection(reflection);assert.deepEqual(sanitized,{...reflection,checked:[0,1]});
 const state=createInitialAppState();
 state.practiceHistory=[{id:'test-reflection',format:'sentence_variation',itemId:'forge-r101-001',level:'A1.1',completedAt:'2026-12-27T00:00:00Z',outcomes:{self_assessed:1},totalItems:1,assistedCount:1,writingReflection:reflection}];
 const result=validateAndNormalizeStateObject(JSON.parse(JSON.stringify(state)));
 assert.equal(result.valid,true);
 assert.deepEqual(result.state?.practiceHistory?.[0].writingReflection,sanitized);
 assert.deepEqual(result.state?.practiceHistory?.[0].outcomes,{self_assessed:1});
 assert.equal(normalizeWritingReflection({original:'x',revision:'',checked:[]}),undefined);
});
