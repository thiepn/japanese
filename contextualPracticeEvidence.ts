import type {FullLearnerSnapshot} from './k/src/storage/db';
import r93 from './k/src/data/contextR93.json';
import r105 from './k/src/data/contextR105.json';
import r115 from './k/src/data/contextR115.json';
import activeKanji from './k/src/data/kanjiR106.json';
const bank=[...r93,...r105,...r115];
export const kanjiBank=activeKanji;
export const kanjiById=new Map(kanjiBank.map(i=>[i.id,i]));
import {dateKey} from './daily';
import {retentionTransition,confirmationDay,type RetentionState} from './errorRetention';
export const contextBank=bank;
export const contextById=new Map(bank.map(i=>[i.id,i]));
export type ContextEvidence={id:string;correct:boolean;last:string;misses:number;todayAttempts:number;retriedToday:boolean;retention?:RetentionState;confirmationDue?:string};
export const contextEvidence=(records:FullLearnerSnapshot['gameResults'],now=new Date())=>itemEvidence(records,now,false);
export const kanjiEvidence=(records:FullLearnerSnapshot['gameResults'],now=new Date())=>itemEvidence(records,now,true);
function itemEvidence(records:FullLearnerSnapshot['gameResults'],now:Date,kanji:boolean){
 const known=kanji?kanjiById:contextById;
 const result=new Map<string,ContextEvidence>(),today=dateKey(now);
 const valid=[...new Map(records.map(r=>[r.id,r])).values()].filter(r=>r.gameId===(kanji?'active-kanji':'context-puzzle')&&Array.isArray(r.contextItemResults)&&Number.isFinite(Date.parse(r.timestamp))&&Date.parse(r.timestamp)<=now.getTime()).sort((a,b)=>a.timestamp.localeCompare(b.timestamp)||a.id.localeCompare(b.id));
 for(const row of valid){
  const actual=row.contextItemResults??[];
  const seen=new Set<string>();
  for(const item of actual){
   if(!item||!known.has(item.itemId)||typeof item.correct!=='boolean'||seen.has(item.itemId))continue;
   seen.add(item.itemId);
   const old=result.get(item.itemId),day=dateKey(new Date(row.timestamp)),onDay=day===today;
   const recent=Date.parse(row.timestamp)>=now.getTime()-30*86400000;
   const retention=recent?retentionTransition(old?.retention,{timestamp:row.timestamp,day,outcome:item.correct?'independent-correct':'miss'}):undefined;
   result.set(item.itemId,{id:item.itemId,correct:item.correct,last:row.timestamp,misses:item.correct?0:(old?.misses??0)+1,todayAttempts:(old?.todayAttempts??0)+Number(onDay),retriedToday:!!old?.retriedToday||Boolean(onDay&&old?.retention),retention,confirmationDue:confirmationDay(retention)});
  }
 }
 return result;
}
