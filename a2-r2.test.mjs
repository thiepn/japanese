import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { generateVocabExercise,getGradableKoreanGlosses } from './k/src/engine/exerciseGenerator.ts'
import { evaluateAnswer } from './k/src/engine/evaluator.ts'
const entries=JSON.parse(readFileSync('k/public/data/vocab-a2.json','utf8'))
const byId=new Map(entries.map(x=>[x.jmdictId,x]))
const rows=existsSync('editorial/a2-dot-r2.txt')?readFileSync('editorial/a2-dot-r2.txt','utf8').trim().split(/\r?\n/).map(l=>l.split('|')):null
const card=(entry,senseIndex)=>generateVocabExercise({entry,pool:entries,langMode:'ko',uiLang:'ko',hanjaEnabled:false,family:'meaning-typed',senseIndex,seed:1})
test('A2 R2 actual authored examples and graded answers reach exact sense cards',{skip:rows===null?'Historical private editorial fixture not included in public checkout':false},()=>{
 const seen=new Set()
 for (const [id,idx,form,ko,en,surface,ja,exen,exko,role] of rows){
  const x=byId.get(id),i=Number(idx),s=x.senses[i],c=card(x,i)
  assert.equal(x.primaryForm,form);assert.equal(s.index,i);assert.ok(s.koGradable)
  assert.ok(!seen.has(id+':'+i));seen.add(id+':'+i)
  assert.deepEqual(s.ko,ko.split('/'));assert.deepEqual(s.en,en.split('/'))
  const e=x.examples.find(e=>e.editorialBatch==='A2-R2'&&e.senseIndex===i)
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
 assert.equal(seen.size,371)
})

test('R2 false friends and separate common senses',()=>{
 for(const [id,i,yes,no] of [
 ['1474370',0,'껍질을 벗기다','향하다'],['1324280',0,'주석','방울'],
 ['1007160',0,'줄줄이','질질'],['1162130',0,'한 달','1월'],
 ['1013970',1,'아이스크림','얼음'],['1369900',0,'쓰레기','먼지'],
 ['1378650',1,'생기다','만들다'],['1100810',2,'파트타임','부분'],
 ['1599420',0,'꽤','좀처럼'],['1599420',1,'좀처럼','꽤'],
 ['1594930',0,'조금','잠시'],['1594930',1,'잠시','소금'],
 ['1529550',1,'다 떨어지다','죽다']
 ]){
  const c=card(byId.get(id),i)
  assert.equal(evaluateAnswer(c,yes).status,'correct',id+yes)
  assert.notEqual(evaluateAnswer(c,no).status,'correct',id+no)
 }
})
