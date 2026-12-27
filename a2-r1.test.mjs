import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { generateVocabExercise,getGradableKoreanGlosses } from './k/src/engine/exerciseGenerator.ts'
import { evaluateAnswer } from './k/src/engine/evaluator.ts'
const entries=JSON.parse(readFileSync('k/public/data/vocab-a2.json','utf8'))
const byId=new Map(entries.map(x=>[x.jmdictId,x]))
const rows=existsSync('editorial/a2-dot-r1.txt')?readFileSync('editorial/a2-dot-r1.txt','utf8').trim().split(/\r?\n/).map(l=>l.split('|')):null
const card=(entry,senseIndex)=>generateVocabExercise({entry,pool:entries,langMode:'ko',uiLang:'ko',hanjaEnabled:false,family:'meaning-typed',senseIndex,seed:1})
test('A2 R1 actual authored examples and graded answers reach exact sense cards',{skip:rows===null?'Historical private editorial fixture not included in public checkout':false},()=>{
 const seen=new Set()
 for (const [id,idx,form,ko,en,surface,ja,exen,exko,role] of rows){
  const x=byId.get(id),i=Number(idx),s=x.senses[i],c=card(x,i)
  assert.equal(x.primaryForm,form);assert.equal(s.index,i);assert.ok(s.koGradable)
  assert.ok(!seen.has(id+':'+i));seen.add(id+':'+i)
  assert.deepEqual(s.ko,ko.split('/'));assert.deepEqual(s.en,en.split('/'))
  const e=x.examples.find(e=>e.editorialBatch==='A2-R1'&&e.senseIndex===i)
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
 assert.equal(seen.size,390)
})
test('A2 exact corrected meanings reject known false friends',()=>{
 for(const [id,i,yes,no] of [
 ['2772730',0,'하기 어렵다','밉다'],['1592420',0,'해파리','수모'],
 ['1245280',0,'비어 있음','하늘'],['1548200',0,'일본 방문','내일'],
 ['1099110',0,'배지','바지'],['1123750',0,'그릇','공'],
 ['1369900',0,'쓰레기','먼지'],['1202390',0,'겨자','양귀비'],
 ['1421960',0,'거미','구름'],['1100810',2,'파트타임','부분'],
 ['1198430',1,'계산서','회계'],['1198430',0,'회계','계산서'],
 ['1374550',1,'대단하다','끔찍하다'],['2269050',1,'갑자기','급히'],
 ['1599400',0,'낫다','수리되다'],['2846390',0,'고쳐지다','회복되다']
 ]){
  const c=card(byId.get(id),i)
  assert.equal(evaluateAnswer(c,yes).status,'correct',yes+id)
  assert.notEqual(evaluateAnswer(c,no).status,'correct',no+id)
 }
 assert.equal(card(byId.get('2269050'),0).koGradableWarning,true)
})
test('A2 themed lesson contexts fully covered without membership changes',()=>{
 const curr=JSON.parse(readFileSync('k/public/data/curriculum.json','utf8'))
 const a2=curr.levels.find(l=>l.level==='A2')
 const byFullId=new Map(entries.map(x=>[x.id,x]))
 for(const u of a2.units) for(const l of u.lessons.filter(l=>!l.titleEn.includes('・'))){
  for(const id of l.entryIds){
   const x=byFullId.get(id),i=x.instructionSense??0
   assert.ok(x.senses[i].koGradable,l.id+' '+id)
   assert.ok(x.examples.some(e=>e.senseIndex===i&&e.ko&&e.en&&!e.referenceOnly),l.id+' '+id)
  }
 }
})
