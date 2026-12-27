import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { generateVocabExercise,getGradableKoreanGlosses } from './k/src/engine/exerciseGenerator.ts'
import { evaluateAnswer } from './k/src/engine/evaluator.ts'
const entries=JSON.parse(readFileSync('k/public/data/vocab-a2.json','utf8'))
const byId=new Map(entries.map(x=>[x.jmdictId,x]))
const rows=existsSync('editorial/a2-dot-r4.txt')?readFileSync('editorial/a2-dot-r4.txt','utf8').trim().split(/\r?\n/).map(l=>l.split('|')):null
const card=(entry,senseIndex)=>generateVocabExercise({entry,pool:entries,langMode:'ko',uiLang:'ko',hanjaEnabled:false,family:'meaning-typed',senseIndex,seed:1})
test('A2 R4 actual authored examples and graded answers reach exact sense cards',{skip:rows===null?'Historical private editorial fixture not included in public checkout':false},()=>{
 const seen=new Set()
 for (const [id,idx,form,ko,en,surface,ja,exen,exko,role] of rows){
  const x=byId.get(id),i=Number(idx),s=x.senses[i],c=card(x,i)
  assert.equal(x.primaryForm,form);assert.equal(s.index,i);assert.ok(s.koGradable)
  assert.ok(!seen.has(id+':'+i));seen.add(id+':'+i)
  assert.deepEqual(s.ko,ko.split('/'));assert.deepEqual(s.en,en.split('/'))
  const e=x.examples.find(e=>e.editorialBatch==='A2-R4'&&e.senseIndex===i)
  assert.deepEqual([e.ja,e.en,e.ko],[ja,exen,exko])
  assert.equal(e.ja.slice(e.targetSpans[0].start,e.targetSpans[0].end),surface)
  assert.ok(!e.clozeEligible)
  assert.equal(c.koGradableWarning,false,id+':'+i)
  assert.equal(c.senseIndex,i)
  assert.ok(c.targetId.endsWith(':s'+i+':vocab-meaning'))
  const expected=getGradableKoreanGlosses(s)
  assert.ok(expected.length)
  for(const answer of expected) assert.equal(evaluateAnswer(c,answer).status,'correct',id+':'+i+' '+answer)
  assert.notEqual(evaluateAnswer(c,'잘못된답안XYZ').status,'correct')
  if(role==='primary')assert.equal(card(x).senseIndex,i)
 }
 assert.equal(seen.size,381)
})



test('R4 corrected false friends and practical forms',()=>{
 for(const [id,i,yes,no] of [
 ['1413150',0,'대가','집주인'],['1413140',0,'집주인','대가'],
 ['1598660',0,'빗다','녹이다'],['1592200',0,'입을 모아','입'],
 ['1502860',0,'몫','분'],['1050310',0,'요리사','수도꼭지'],
 ['1100240',0,'밴드','띠'],['1119530',0,'최선','조끼'],
 ['1202460',0,'트이다','열다'],['1006790',1,'꼭 닮다','통째로'],
 ['1006790',0,'통째로','꼭 닮다'],['1093020',1,'인터넷','그물'],
 ['1420690',0,'유명함','지명'],['1101440',0,'합격','정기권'],
 ['1209240',0,'물다','차다']
 ]){
  const c=card(byId.get(id),i)
  assert.equal(evaluateAnswer(c,yes).status,'correct',id+yes)
  assert.notEqual(evaluateAnswer(c,no).status,'correct',id+no)
 }
})
test('R4 100 percent translated context for all graded A2 primary targets',()=>{
 let graded=0;const withheld=[]
 for(const x of entries){
  const i=x.instructionSense??0,s=x.senses[i];
  if(s.koGradable){graded++;assert.ok(x.examples.some(e=>e.senseIndex===i&&e.ko&&e.en&&!e.referenceOnly),x.id)}
  else {withheld.push(x.jmdictId);assert.ok(s.usageNoteKo,x.id);assert.equal(card(x,i).koGradableWarning,true)}
 }
 assert.equal(graded,1545)
 assert.deepEqual(withheld.sort(),['1007960','1029450','1136490','2029090','2862467'].sort())
 for(const id of ['1079340','1612850']){
  const x=byId.get(id);assert.equal(x.senses[0].koGradable,false);assert.ok(x.senses[0].usageNoteKo)
 }
})
