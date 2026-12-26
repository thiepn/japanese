import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {generateVocabExercise,selectExerciseFamilyForVocabTarget,getGradableKoreanGlosses} from './k/src/engine/exerciseGenerator.ts'
import {evaluateAnswer} from './k/src/engine/evaluator.ts'
import {currentProgress,retainProgress} from './k/src/engine/lessonRevision.ts'
import {selectRotatingExample} from './k/src/engine/vocabRetention.ts'
import {searchRank} from './searchRank.ts'
const load=n=>JSON.parse(readFileSync('k/public/data/'+n+'.json'))
const db=['a1','a2','b1','b2','c1'].flatMap(l=>load('vocab-'+l))
const a1=db.filter(x=>x.level==='A1')
const get=w=>db.find(x=>x.primaryForm===w||x.jmdictId==w)
function card(w,senseIndex,family='meaning-typed',langMode='ko'){
 const entry=typeof w==='object'?w:get(w)
 assert.ok(entry,w)
 return generateVocabExercise({entry,pool:a1,langMode,uiLang:langMode,hanjaEnabled:false,family,senseIndex,seed:1})
}
function check(c,yes,no){
 assert.equal(evaluateAnswer(c,yes).status,'correct',c.promptMain+' should accept '+yes)
 assert.notEqual(evaluateAnswer(c,no).status,'correct',c.promptMain+' should reject '+no)
}
test('C05.1 A1 exact instruction slots and authored contexts',()=>{
 assert.equal(a1.length,796)
 for(const x of a1){
   const c=card(x)
   assert.ok(x.kana.includes(x.primaryReading))
   assert.equal(c.senseIndex,x.instructionSense??0)
   assert.equal(c.koGradableWarning,false)
   assert.match(c.targetId,new RegExp(':s'+c.senseIndex+':vocab-meaning$'))
   const s=x.senses[c.senseIndex]
   assert.equal(s.koQualityStatus,'course-authored')
   assert.ok(x.examples.some(e=>e.ja===c.promptContextJa && e.ko && e.en && e.editorialVersion && e.senseIndex===s.index))
   for(const a of c.expectedAnswers)check(c,a,'잘못된답안XYZ')
 }
})
test('C05.1 restricted and alternate readings through real typed cards',()=>{
 for (const pair of '肉にく 眼鏡めがね 嫌いきらい 日本にほん 日本にっぽん 今日きょう 明日あした 明日あす 一日いちにち 大人おとな 私わたし 私わたくし 学校がっこう 切符きっぷ 電車でんしゃ 病院びょういん 薬くすり 地下鉄ちかてつ 交番こうばん 食べるたべる 飲むのむ 行くいく 来るくる 帰るかえる 見るみる 聞くきく 読むよむ 書くかく 話すはなす'.split(' ')){
   const word=a1.filter(x=>pair.startsWith(x.primaryForm)&&pair.length>x.primaryForm.length && (x.primaryForm!=='一日'||x.primaryReading==='いちにち')).sort((a,b)=>b.primaryForm.length-a.primaryForm.length)[0]
   const yes=pair.slice(word.primaryForm.length)
   check(card(word,undefined,'reading-typed'),yes,yes+'ん')
 }
 for(const [w,r,bad] of [[1576260,'いちにち','ついたち'],[2225040,'ついたち','いちにち'],['学校','ｶﾞｯｺｳ','がこう'],['病院','びょういん','びよういん'],['切符','きっぷ','きっふ'],['嫌い','きらい','ぎらい'],[2849347,'しし','にく'],['月','がつ','つき']])check(card(w,undefined,'reading-typed'),r,bad)
})
test('C05.1 Korean minimal pairs, phrases, morphology and normalization',()=>{
 for(const r of `食べる 먹어요 마시다
飲む 마시다 먹다
好き 좋아하다 싫다
嫌い 싫어하다 좋아하다
知る 알다 묻다
分かる 이해하다 모르다
ある 있다 없다
いる 있다 필요하다
要る 필요하다 있다
来る 오다 가다
行く 가다 오다
帰る 돌아오다 머물다
大丈夫 괜찮아요 위험하다
どうぞ:1 그러세요 결단코
どうぞ:2 받으세요 부디
どうも 고맙습니다 어쩐지
よろしくお願いします 잘__부탁드립니다！ 축하합니다
すみません 저기요 좋아요
お疲れさま 수고하셨습니다 피곤합니다
っぽい ~같다 매우
見る 보다 듣다
聞く:1 듣다 물어보다
聞く:2 물어보다 듣다
早い 이르다 빠르다
早い:0 빠르다 이르다
高い 비싸다 높다
高い:0 높다 비싸다
安い 저렴하다 비싸다
暑い 덥다 뜨겁다
熱い 뜨겁다 두껍다
厚い 두껍다 덥다
辛い 맵다 괴롭다
上手 잘하다 서투르다
下手 서투르다 잘하다
勉強:4 공부하다 강요하다
約束:4 약속하다 예약하다
迷惑 민폐 궁금하다
便利 편리하다 불편하다
必要 필요하다 불필요하다
大切 소중하다 사소하다
大事 중요하다 사소하다
無理:1 불가능하다 가능하다
かける:2 쓰다 전화하다
かける:3 전화하다 쓰다
肉 육류 살`.split('\n')){
  const [key,yes,no]=r.split(' '),[w,i]=key.split(':')
  const s=i===undefined?undefined:Number(i)
  const c=card(w,s)
  check(c,yes.replaceAll('_',' ').normalize('NFD'),no)
  assert.ok(c.promptContextJa,key)
  assert.ok(get(w).examples.some(e=>e.ja===c.promptContextJa&&e.ko&&e.senseIndex===c.senseIndex),key)
 }
 check(card('暑い',0,'meaning-typed','en'),'hot','hot (spicy)')
 check(card('高い'),'비싸다','비싸다(아니다)')
 check(card('勉強',4,'production-typed'),'勉強する','勉強')
 check(card('早い',0,'production-typed'),'速い','早い')
})
test('C05.1 aggregate preservation, alias boundary and exact scheduled recall',()=>{
 const x=get(1577980), old=card(x,0), now=card(x)
 assert.equal(old.koGradableWarning,true)
 assert.equal(now.senseIndex,1)
 assert.notEqual(now.targetId,old.targetId)
 assert.equal(evaluateAnswer(old,'있다',false,['있다']).status,'incorrect')
 assert.equal(getGradableKoreanGlosses({...x.senses[0],koGradable:true}).length,0)
 assert.throws(()=>card(x,999),RangeError)
 assert.equal(selectRotatingExample({entry:x,senseIndex:0}).example,undefined)
 assert.equal(selectExerciseFamilyForVocabTarget({entry:get('高い'),profile:'production',target:{ability:'vocab-meaning',senseIndex:1,directSuccessCount:2},seed:1}),'meaning-typed')
 assert.equal(searchRank('食べました')(['vocabulary','1358280','食べる','たべる']),3)
 assert.ok(get('食べる').grammarLinks.includes('G016'))
 assert.ok(get('電車').constituentKanji.includes('車'))
})
test('C05.1 lesson identity does not transfer mastery to replacement items',()=>{
 const l=load('curriculum').levels[0].units[0].lessons.find(x=>x.priorEntryIds)
 const old={status:'completed',lessonId:l.id,introducedIds:l.priorEntryIds,completedAt:'2025'}
 assert.equal(currentProgress(l,old),undefined)
 const active=retainProgress({...old,status:'in-progress',introducedIds:l.entryIds},old)
 assert.equal(currentProgress(l,active),active)
 assert.deepEqual(active.previousVersions,[old])
 assert.equal(retainProgress({...active,status:'completed'},active).previousVersions.length,1)
})
test('C05.1 curriculum, eligibility and example span invariants',()=>{
 const ids=new Set()
 for(const x of db){
   assert.ok(!ids.has(x.id)); ids.add(x.id)
   for(const s of x.senses){
    if(s.koGradable)assert.ok(s.ko?.length&&s.senseKind!=='reference-aggregate'&&getGradableKoreanGlosses(s).length)
   }
   for(const e of x.examples.filter(e=>e.editorialVersion)){
     assert.ok(x.senses[e.senseIndex]&&e.targetSpans.length&&e.ko&&e.en)
     for(const span of e.targetSpans)assert.equal(e.ja.slice(span.start,span.end),span.surface)
   }
 }
 assert.equal(ids.size,11057)
})
import {conjugateLexeme} from './k/src/engine/deinflect.ts'
test('C05.1 continuity batch and irregular forms',()=>{
 const forms=conjugateLexeme('ある','ある',['v5r-i']).forms
 assert.equal(forms.find(x=>x.key==='neg').form,'ない')
 assert.equal(get('おにぎり').level,'A2')
 assert.equal(get('かもしれません').level,'A2')
 check(card('おしぼり'),'물수건','물')
 check(card('あそこ',2),'그만큼','저기')
 assert.equal(card('あそこ',1).koGradableWarning,true)
 check(card('きっちり'),'정확히','대략')
})
