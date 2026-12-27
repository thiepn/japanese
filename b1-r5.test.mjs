import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { generateVocabExercise,getGradableKoreanGlosses } from './k/src/engine/exerciseGenerator.ts'
import { evaluateAnswer } from './k/src/engine/evaluator.ts'
const entries=JSON.parse(readFileSync('k/public/data/vocab-b1.json','utf8'))
const byId=new Map(entries.map(x=>[x.jmdictId,x]))
const rows=existsSync('editorial/b1-dot-r5.txt')?readFileSync('editorial/b1-dot-r5.txt','utf8').trim().split(/\r?\n/).map(l=>l.split('|')):null
const card=(entry,senseIndex)=>generateVocabExercise({entry,pool:entries,langMode:'ko',uiLang:'ko',hanjaEnabled:false,family:'meaning-typed',senseIndex,seed:1})
test('B1 R5 actual authored examples and graded answers reach exact sense cards',{skip:rows===null?'Historical private editorial fixture not included in public checkout':false},()=>{
 const seen=new Set()
 for (const [id,idx,form,ko,en,surface,ja,exen,exko,role] of rows){
  const x=byId.get(id),i=Number(idx),s=x.senses[i],c=card(x,i)
  assert.equal(x.primaryForm,form);assert.equal(s.index,i);assert.ok(s.koGradable)
  assert.ok(!seen.has(id+':'+i));seen.add(id+':'+i)
  assert.deepEqual(s.ko,ko.split('/'));assert.deepEqual(s.en,en.split('/'))
  const e=x.examples.find(e=>e.editorialBatch==='B1-R5'&&e.senseIndex===i)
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
 assert.equal(seen.size,419)
})




test('R5 exact B1 meanings reject source false friends and homographs',()=>{
 for(const [id,i,yes,no] of [
 ['1047750',0,'장갑','지구본'],['1329340',0,'수도','서울'],
 ['1235240',1,'공유','단독 소유'],['1018210',0,'애플리케이션','응모'],
 ['1305500',1,'사양','방식'],['1316680',0,'달려 있다','점점'],
 ['1516460',0,'풀어 주다','버리다'],['1198890',2,'해결하다','풀어 놓다'],
 ['1198890',0,'풀어 놓다','해결하다'],['1437450',0,'알맞다','대충'],
 ['1437450',1,'대충','알맞다'],['1429170',2,'컨디션','음정'],
 ['1117080',2,'컴퓨터 프로그램','행사 순서'],['1117080',0,'행사 순서','컴퓨터 프로그램'],
 ['1501050',1,'복음','불행']
 ]){
  const c=card(byId.get(id),i)
  assert.equal(evaluateAnswer(c,yes).status,'correct',id+yes)
  assert.notEqual(evaluateAnswer(c,no).status,'correct',id+no)
 }
})
test('R5 every reconstructed thematic B1 lesson has an eligible contextual primary',()=>{
 const curriculum=JSON.parse(readFileSync('k/public/data/curriculum.json','utf8'))
 const level=curriculum.levels.find(l=>l.level==='B1')
 const byFull=new Map(entries.map(x=>[x.id,x]))
 for(const u of level.units) for(const l of u.lessons.filter(l=>!l.titleEn.includes('・'))){
  for(const id of l.entryIds){
   const x=byFull.get(id),i=x.instructionSense??0
   assert.ok(x.senses[i].koGradable,l.id+' '+id)
   assert.ok(x.examples.some(e=>e.senseIndex===i&&e.ko&&e.en&&!e.referenceOnly),l.id+' '+id)
  }
 }
})
