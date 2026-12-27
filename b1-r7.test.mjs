import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { generateVocabExercise,getGradableKoreanGlosses } from './k/src/engine/exerciseGenerator.ts'
import { evaluateAnswer } from './k/src/engine/evaluator.ts'
const entries=JSON.parse(readFileSync('k/public/data/vocab-b1.json','utf8'))
const byId=new Map(entries.map(x=>[x.jmdictId,x]))
const rows=existsSync('editorial/b1-dot-r7.txt')?readFileSync('editorial/b1-dot-r7.txt','utf8').trim().split(/\r?\n/).map(l=>l.split('|')):null
const card=(entry,senseIndex)=>generateVocabExercise({entry,pool:entries,langMode:'ko',uiLang:'ko',hanjaEnabled:false,family:'meaning-typed',senseIndex,seed:1})
test('B1 R7 actual authored examples and graded answers reach exact sense cards',{skip:rows===null?'Historical private editorial fixture not included in public checkout':false},()=>{
 const seen=new Set()
 for (const [id,idx,form,ko,en,surface,ja,exen,exko,role] of rows){
  const x=byId.get(id),i=Number(idx),s=x.senses[i],c=card(x,i)
  assert.equal(x.primaryForm,form);assert.equal(s.index,i);assert.ok(s.koGradable)
  assert.ok(!seen.has(id+':'+i));seen.add(id+':'+i)
  assert.deepEqual(s.ko,ko.split('/'));assert.deepEqual(s.en,en.split('/'))
  const e=x.examples.find(e=>e.editorialBatch==='B1-R7'&&e.senseIndex===i)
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
 assert.equal(seen.size,308)
})






test('R7 distinct senses and common false friends',()=>{
 for(const [id,i,yes,no] of [
 ['1086410',0,'트럼프 카드','대통령'],['1088560',0,'운전자','드라이버'],
 ['1088560',1,'드라이버','운전자'],['1107800',0,'서류철','컴퓨터 파일'],
 ['1107800',2,'컴퓨터 파일','서류철'],['1367870',1,'인사 관리','인간사'],
 ['1613930',1,'대외 개방','건국'],['1127700',0,'마술','매직펜'],['1127700',1,'매직펜','마술'],
 ['1324870',0,'약점','강점']
 ]){
 const c=card(byId.get(id),i)
 assert.equal(evaluateAnswer(c,yes).status,'correct',id+yes)
 assert.notEqual(evaluateAnswer(c,no).status,'correct',id+no)
 }
})
