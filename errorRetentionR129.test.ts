import test from 'node:test';
import assert from 'node:assert/strict';
import {retentionTransition,confirmationDay,retentionReady} from './errorRetention';
import {recoverySignals} from './k/src/engine/recoverySignals';
import {adaptiveRecovery} from './adaptiveRecovery';
import {diagnoseErrors} from './errorDiagnosis';
import {contextEvidence,contextBank,kanjiEvidence,kanjiBank} from './contextualPracticeEvidence';
import {checkpointById,checkpointFormat} from './b/src/data/checkpointR110';
import type {ExerciseAttempt} from './k/src/types/learner';
import type {PracticeActivityRecord} from './b/src/types/curriculum';
const stamp=(day:number,h=10)=>new Date(2026,11,day,h).toISOString();
const date=(day:number)=>'2026-12-'+String(day).padStart(2,'0');
const now=(day:number)=>new Date(2026,11,day,22);
test('first pass is provisional; same-day repeats and support never confirm; later independent pass clears',()=>{
 let s=retentionTransition(undefined,{timestamp:stamp(20),day:date(20),outcome:'miss'});
 s=retentionTransition(s,{timestamp:stamp(20,11),day:date(20),outcome:'independent-correct'});
 assert.equal(confirmationDay(s),date(21));assert.equal(retentionReady(s,date(20)),false);
 s=retentionTransition(s,{timestamp:stamp(20,12),day:date(20),outcome:'independent-correct'});
 s=retentionTransition(s,{timestamp:stamp(21),day:date(21),outcome:'supported'});
 assert.equal(s?.firstPassDay,date(20));assert.equal(retentionReady(s,date(21)),true);
 assert.equal(retentionTransition(s,{timestamp:stamp(21,11),day:date(21),outcome:'independent-correct'}),undefined);
 const relapse=retentionTransition(s,{timestamp:stamp(21,12),day:date(21),outcome:'miss'});
 assert.equal(relapse?.misses,2);assert.equal(relapse?.firstPassDay,undefined);
});
const checkpoint=[...checkpointById.values()].find(x=>x.skill==='grammar')!;
const record=(id:string,day:number,correct:boolean,assisted=0):PracticeActivityRecord=>({id,format:checkpointFormat(checkpoint.skill),itemId:checkpoint.id,completedAt:stamp(day,10+Number(id)),level:checkpoint.level,outcomes:correct?{correct:1}:{incorrect:1},assistedCount:assisted,totalItems:1});
const t={confusions:{},sessions:[]} as any;
const k={exerciseAttempts:[],memoryTargets:[],reviewEvents:[],preferences:{hanjaBridgeEnabled:false},gameResults:[]} as any;
const b=(history:PracticeActivityRecord[])=>({mistakes:[],practiceHistory:history,readingAssessments:{}} as any);
test('actual checkpoint mistake routes to exact question and next-day confirmation; duplicates and support do not settle it',()=>{
 const miss=record('1',20,false),pass=record('2',20,true),help=record('3',21,true,1);
 const initial=adaptiveRecovery(t,k,b([miss,miss]),true,now(20));
 assert.equal(initial.next?.misses,1);assert.match(initial.next!.href,/checkpointItem=/);
 const provisional=adaptiveRecovery(t,k,b([miss,pass]),true,now(20));
 assert.equal(provisional.next,undefined);assert.equal(provisional.recommendations[0].confirmationDue,date(21));
 assert.equal(provisional.diagnosis.find(r=>r.open)?.confirmationPending,1);
 const due=adaptiveRecovery(t,k,b([miss,pass]),true,now(21));
 assert.equal(due.next?.confirmationDue,date(21));
 const supported=adaptiveRecovery(t,k,b([miss,pass,help]),true,now(21));
 assert.equal(supported.recommendations.length,1);
 const recovered=adaptiveRecovery(t,k,b([miss,pass,help,record('4',21,true)]),true,now(21));
 assert.equal(recovered.recommendations.length,0);assert.equal(recovered.diagnosis.find(r=>r.confirmed)?.confirmed,1);
 assert.equal(diagnoseErrors([record('1',20,false,1)],now(21))[0].open,0);
});
const attempt=(id:string,day:number,outcome:ExerciseAttempt['outcome'],extra:Partial<ExerciseAttempt>={}):ExerciseAttempt=>({id,timestamp:stamp(day,10+Number(id)),localDate:date(day),sessionId:'session'+id,entityType:'lexeme',entityId:'lex:jmdict:1002340',exerciseFamily:'reading-typed',senseIndex:0,testedAbility:'vocab-reading',evidenceKind:'direct',scheduledEligible:true,outcome,expectedAnswer:'おはようございます',durationMs:500,...extra} as ExerciseAttempt);
test('Kotoba requires exact ability, sense and independent later-day evidence; undone attempts excluded',()=>{
 const miss=attempt('1',20,'incorrect');
 const same=attempt('2',20,'correct',{sessionId:miss.sessionId});
 const pass=attempt('3',20,'correct');
 const unrelated=attempt('4',21,'correct',{senseIndex:1});
 assert.equal(recoverySignals([miss,same],[],true,false,now(20))[0].confirmationDue,undefined);
 const pending=recoverySignals([miss,pass,unrelated],[],true,false,now(21))[0];
 assert.equal(pending.confirmationDue,date(21));assert.equal(pending.ready,true);
 assert.equal(recoverySignals([miss,pass,attempt('4',21,'correct',{independentPractice:false})],[],true,false,now(21)).length,1);
 assert.equal(recoverySignals([miss,pass,attempt('4',21,'correct')],[],true,false,now(21)).length,0);
 assert.equal(recoverySignals([{...miss,id:'att-undo-me'}],[],true,false,now(21),[{eventId:'undo-me',undoneByEventId:'undo'} as any]).length,0);
});
test('contextual vocabulary and active kanji game first attempts retain confirmation separately from latest correctness',()=>{
 for(const [gameId,bank,evaluate] of [['context-puzzle',contextBank,contextEvidence],['active-kanji',kanjiBank,kanjiEvidence]] as const){
  const id=bank[0].id;
  const game=(n:number,day:number,correct:boolean)=>({id:String(n),gameId,timestamp:stamp(day,10+n),contextItemResults:[{itemId:id,correct}]} as any);
  const entries=[game(1,20,false),game(2,20,true),game(3,20,true)];
  const observed=evaluate(entries,now(20)).get(id)!;
  assert.equal(observed.correct,true);assert.equal(observed.confirmationDue,date(21));
  assert.equal(evaluate([...entries,game(4,21,true)],now(21)).get(id)?.retention,undefined);
 }
});

test('different kanji contextual readings do not settle each other',()=>{
 const a=attempt('1',20,'incorrect',{entityType:'kanji',entityId:'kanji:test',exerciseFamily:'kanji-context-reading',testedAbility:'kanji-context-reading',expectedAnswer:'こう'});
 const other=attempt('2',20,'correct',{entityType:a.entityType,entityId:a.entityId,exerciseFamily:a.exerciseFamily,testedAbility:a.testedAbility,expectedAnswer:'ぎょう'});
 const second={...other,id:'3',timestamp:stamp(21),localDate:date(21),sessionId:'session3',outcome:'incorrect' as const};
 const risks=recoverySignals([a,other,second],[],true,false,now(21));
 assert.equal(risks.length,2);assert.ok(risks.every(r=>!r.confirmationDue));
});
