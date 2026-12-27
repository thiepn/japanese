import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { generateVocabExercise,getGradableKoreanGlosses } from './k/src/engine/exerciseGenerator.ts'
import { evaluateAnswer } from './k/src/engine/evaluator.ts'
const entries=JSON.parse(readFileSync('k/public/data/vocab-a2.json','utf8'))
const byId=new Map(entries.map(x=>[x.jmdictId,x]))
const rows=existsSync('editorial/a2-dot-r3.txt')?readFileSync('editorial/a2-dot-r3.txt','utf8').trim().split(/\r?\n/).map(l=>l.split('|')):null
const card=(entry,senseIndex)=>generateVocabExercise({entry,pool:entries,langMode:'ko',uiLang:'ko',hanjaEnabled:false,family:'meaning-typed',senseIndex,seed:1})
test('A2 R3 actual authored examples and graded answers reach exact sense cards',{skip:rows===null?'Historical private editorial fixture not included in public checkout':false},()=>{
 const seen=new Set()
 for (const [id,idx,form,ko,en,surface,ja,exen,exko,role] of rows){
  const x=byId.get(id),i=Number(idx),s=x.senses[i],c=card(x,i)
  assert.equal(x.primaryForm,form);assert.equal(s.index,i);assert.ok(s.koGradable)
  assert.ok(!seen.has(id+':'+i));seen.add(id+':'+i)
  assert.deepEqual(s.ko,ko.split('/'));assert.deepEqual(s.en,en.split('/'))
  const e=x.examples.find(e=>e.editorialBatch==='A2-R3'&&e.senseIndex===i)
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


test('R3 primary choices, homographs, and corrected old keys',()=>{
 for(const [id,i,yes,no] of [
 ['1021010',0,'예수','예스'],['1099950',0,'배구','발레'],
 ['1242590',0,'돈','금'],['1242600',0,'금','돈'],
 ['1308080',0,'시장','도시'],['1308090',0,'도시','시장'],
 ['1127140',0,'생쥐','마우스'],['1127140',1,'마우스','생쥐'],
 ['1114310',0,'파란색','우울함'],['1114310',1,'우울하다','파란색'],
 ['1190860',0,'재미있다','이상하다'],['1190860',1,'이상하다','재미있다'],
 ['1305380',2,'넣어 두다','해 버리다'],['1305380',3,'해 버리다','넣어 두다'],
 ['1157080',1,'위해','이익'],['1020650',1,'증폭기','암페어'],
 ['1092970',1,'걸림돌','목'],['1092970',0,'목','걸림돌']
 ]){
  const c=card(byId.get(id),i)
  assert.equal(evaluateAnswer(c,yes).status,'correct',id+yes)
  assert.notEqual(evaluateAnswer(c,no).status,'correct',id+no)
 }
})
test('R3 reference-only exceptions not silently graded',()=>{
 for(const [id,i] of [['1136490',0],['2029090',0],['1007960',0],['1020650',0],['1444050',0]]){
  const x=byId.get(id),s=x.senses[i];assert.equal(s.koGradable,false);assert.ok(s.usageNoteKo);assert.equal(getGradableKoreanGlosses(s).length,0);assert.equal(card(x,i).koGradableWarning,true)
 }
 // R3's three withheld targets must stay withheld; R4 can add independently documented exceptions.
 assert.ok(['1136490','2029090','1007960'].every(id=>!byId.get(id).senses[byId.get(id).instructionSense??0].koGradable))
})
