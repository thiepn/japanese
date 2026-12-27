// Derived evidence only: no review dates, placement or learner records are changed.
import {dateKey} from './daily';
export type RetentionState={misses:number;lastError:string;firstPassDay?:string};
export type RetentionEvent={timestamp:string;day:string;outcome:'miss'|'independent-correct'|'supported'|'other'};
export function nextRetentionDay(day:string){
 const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+1);return dateKey(d);
}
export function retentionTransition(previous:RetentionState|undefined,event:RetentionEvent):RetentionState|undefined{
 if(event.outcome==='miss')return {misses:(previous?.misses??0)+1,lastError:event.timestamp};
 if(!previous||event.outcome!=='independent-correct')return previous;
 if(!previous.firstPassDay)return {...previous,firstPassDay:event.day};
 // Repeated same-day successes, including retries of memorized answers, do not
 // establish delayed recall. A later local study day is necessary.
 return event.day>previous.firstPassDay?undefined:previous;
}
export function confirmationDay(state:RetentionState|undefined){return state?.firstPassDay?nextRetentionDay(state.firstPassDay):undefined}
export function retentionReady(state:RetentionState|undefined,today:string){const day=confirmationDay(state);return !day||day<=today}
