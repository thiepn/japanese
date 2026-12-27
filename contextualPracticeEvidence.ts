import type {FullLearnerSnapshot} from './k/src/storage/db';
import bank from './k/src/data/contextR93.json';
import {dateKey} from './daily';
export const contextBank=bank;
export const contextById=new Map(bank.map(i=>[i.id,i]));
export type ContextEvidence={id:string;correct:boolean;last:string;misses:number;todayAttempts:number;retriedToday:boolean};
export function contextEvidence(records:FullLearnerSnapshot['gameResults'],now=new Date()){
 const result=new Map<string,ContextEvidence>(),today=dateKey(now);
 const valid=[...new Map(records.map(r=>[r.id,r])).values()].filter(r=>r.gameId==='context-puzzle'&&Array.isArray(r.contextItemResults)&&Number.isFinite(Date.parse(r.timestamp))&&Date.parse(r.timestamp)<=now.getTime()).sort((a,b)=>a.timestamp.localeCompare(b.timestamp)||a.id.localeCompare(b.id));
 for(const row of valid){
  const actual=row.contextItemResults??[];
  const seen=new Set<string>();
  for(const item of actual){
   if(!item||!contextById.has(item.itemId)||typeof item.correct!=='boolean'||seen.has(item.itemId))continue;
   seen.add(item.itemId);
   const old=result.get(item.itemId),onDay=dateKey(new Date(row.timestamp))===today;
   result.set(item.itemId,{id:item.itemId,correct:item.correct,last:row.timestamp,misses:item.correct?0:(old?.misses??0)+1,todayAttempts:(old?.todayAttempts??0)+Number(onDay),retriedToday:!!old?.retriedToday||Boolean(onDay&&old&&!old.correct)});
  }
 }
 return result;
}
