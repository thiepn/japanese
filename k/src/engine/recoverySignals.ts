import type { ExerciseAttempt, MemoryTarget, ReviewEvent } from '../types/learner';
import {retentionTransition,confirmationDay,retentionReady,type RetentionState} from '../../../errorRetention';
import {dateKey} from '../../../daily';
import type { ExerciseFamily } from '../types/study';

const vocabFamilies = new Set<string>(['meaning-mc','meaning-typed','production-typed','production-mc','reading-typed','reading-mc','listening-mc','listening-dictation','sentence-cloze-typed']);
const kanjiFamilies = new Set<string>(['kanji-meaning-mc','kanji-recall-typed','kanji-component-mc','kanji-visual-mc','hanja-bridge-mc','kanji-context-reading']);
export type RecoveryArea = 'vocabulary'|'kanji'|'listening';
export type RecoverySignal = {key:string; area:RecoveryArea; attempt:ExerciseAttempt; family:ExerciseFamily; failures:number; lastRecovery?:string;retention:RetentionState;confirmationDue?:string;ready:boolean};
const normalized=(s?:string)=>(s||'').normalize('NFKC').trim();
const base=(a:ExerciseAttempt)=>[a.entityType,a.entityId,a.testedAbility,a.exerciseFamily].join('|');
const keyOf=(a:ExerciseAttempt)=>base(a)+'|'+(a.senseIndex??'legacy')+(a.exerciseFamily==='kanji-context-reading'?'|'+normalized(a.expectedAnswer):'');
const canRetry=(a:ExerciseAttempt,audio:boolean,hanja:boolean)=>{
  if(a.entityType==='lexeme'&&(!a.entityId.startsWith('lex:jmdict:')||!vocabFamilies.has(a.exerciseFamily)))return false;
  if(a.entityType==='kanji'&&!kanjiFamilies.has(a.exerciseFamily))return false;
  return (audio||a.testedAbility!=='vocab-listening')&&(hanja||a.exerciseFamily!=='hanja-bridge-mc');
};
export function recoverySignals(attempts:ExerciseAttempt[],targets:MemoryTarget[],audio:boolean,hanja:boolean,now=new Date(),reviews:ReviewEvent[]=[]):RecoverySignal[]{
  const cutoff=now.getTime()-30*86400000;
  const pending=new Map<string,RecoverySignal>();
  const today=dateKey(now);
  const undone=new Set(reviews.filter(r=>r.undoneByEventId||r.isUndoOfEventId).map(r=>'att-'+r.eventId));
  const ordered=[...new Map(attempts.map(a=>[a.id,a])).values()].filter(a=>!undone.has(a.id)&&Number.isFinite(Date.parse(a.timestamp))&&Date.parse(a.timestamp)>=cutoff&&Date.parse(a.timestamp)<=now.getTime()).sort((a,b)=>a.timestamp.localeCompare(b.timestamp)||a.id.localeCompare(b.id));
  const enrolled=new Map<string,MemoryTarget[]>();
  for(const t of targets){const key=[t.entityType,t.entityId,t.ability].join('|');const list=enrolled.get(key)||[];list.push(t);enrolled.set(key,list);}
  for(const a of ordered){
    if(!canRetry(a,audio,hanja))continue;
    const key=keyOf(a), old=pending.get(key);
    const relevant=enrolled.get([a.entityType,a.entityId,a.testedAbility].join('|'))?.filter(t=>a.senseIndex===undefined||t.senseIndex===a.senseIndex)??[];
    if(relevant.length&&relevant.every(t=>t.suspended||t.archivedReason))continue;
    if(a.outcome==='incorrect'||a.outcome==='revealed'){
      const retention=retentionTransition(old?.retention,{timestamp:a.timestamp,day:a.localDate||dateKey(new Date(a.timestamp)),outcome:'miss'})!;
      pending.set(key,{key,area:a.testedAbility==='vocab-listening'?'listening':a.entityType==='kanji'?'kanji':'vocabulary',attempt:a,family:a.exerciseFamily as ExerciseFamily,failures:retention.misses,lastRecovery:a.recoveryPractice?a.timestamp:old?.lastRecovery,retention,ready:true});
      continue;
    }
    if(a.recoveryPractice&&old)pending.set(key,{...old,lastRecovery:a.timestamp});
    if(a.outcome!=='correct'||a.evidenceKind==='exposure'||a.independentPractice===false||Object.values(a.assistanceFlags??{}).some(Boolean))continue;
    // Scheduled independent evidence or explicitly unassisted recovery practice only.
    if(a.evidenceKind!=='direct'&&a.independentPractice!==true)continue;
    for(const [k,v] of pending){
      if(base(v.attempt)!==base(a)||v.attempt.sessionId===a.sessionId)continue;
      const sameSense=a.entityType==='kanji' || (typeof v.attempt.senseIndex==='number'&&v.attempt.senseIndex===a.senseIndex);
      const legacySameAnswer=(v.attempt.senseIndex===undefined||a.senseIndex===undefined)&&normalized(v.attempt.expectedAnswer) !== ''&&normalized(v.attempt.expectedAnswer)===normalized(a.expectedAnswer);
      if(sameSense||legacySameAnswer){
       // Context kanji readings are distinct answers even for the same character.
       if(v.family==='kanji-context-reading'&&normalized(v.attempt.expectedAnswer)!==normalized(a.expectedAnswer))continue;
       const retention=retentionTransition(v.retention,{timestamp:a.timestamp,day:a.localDate||dateKey(new Date(a.timestamp)),outcome:'independent-correct'});
       if(!retention)pending.delete(k);
       else pending.set(k,{...v,retention,confirmationDue:confirmationDay(retention),lastRecovery:a.timestamp,ready:retentionReady(retention,today)});
      }
    }
  }
  // Recent repeated failures outrank isolated errors; newer evidence breaks ties.
  return [...pending.values()].map(r=>({...r,ready:retentionReady(r.retention,today)&&(!r.lastRecovery||dateKey(new Date(r.lastRecovery))!==today)})).sort((a,b)=>Number(b.ready)-Number(a.ready)||Math.min(b.failures,5)-Math.min(a.failures,5)||b.attempt.timestamp.localeCompare(a.attempt.timestamp)||a.key.localeCompare(b.key));
}
