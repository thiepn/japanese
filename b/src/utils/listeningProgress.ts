import bank from '../data/listeningR71.json';
import type { ListeningProgressRecord, PracticeActivityRecord } from '../types/curriculum';
export type ListeningProgressMap = Record<string, ListeningProgressRecord>;
const valid = new Set(bank.map(x=>x.id));
const object = (x:unknown): x is Record<string,unknown> => !!x&&typeof x==='object'&&!Array.isArray(x);
function accepted(record:PracticeActivityRecord) {
  return record.format==='passage_listening' && record.totalItems===1 && !!record.itemId && valid.has(record.itemId)
    && (record.outcomes.correct===1||record.outcomes.incorrect===1);
}
export function updateListeningProgress(previous:ListeningProgressMap|undefined,record:PracticeActivityRecord):ListeningProgressMap|undefined {
  if(!accepted(record))return previous;
  const id=record.itemId!,old=previous?.[id];
  const date=typeof record.completedAt==='string'?record.completedAt:'';
  return {...previous,[id]:{attempts:(old?.attempts||0)+1,independentCorrect:!!old?.independentCorrect||(record.outcomes.correct===1&&record.assistedCount===0),lastCompletedAt:date>(old?.lastCompletedAt||'')?date:old?.lastCompletedAt||''}};
}
export function normalizeListeningProgress(raw:unknown,history:PracticeActivityRecord[]=[]):ListeningProgressMap {
  const out:ListeningProgressMap={};
  if(object(raw))for(const [id,p] of Object.entries(raw)){
    if(!valid.has(id)||!object(p)||!Number.isSafeInteger(p.attempts)||Number(p.attempts)<1)continue;
    out[id]={attempts:Number(p.attempts),independentCorrect:p.independentCorrect===true,lastCompletedAt:typeof p.lastCompletedAt==='string'?p.lastCompletedAt:''};
  }
  // R71 recordings predate the durable map. Backfill only absent IDs, not previously counted records.
  let recovered:ListeningProgressMap={};
  const seen=new Set<string>();
  for(const r of history)if(accepted(r)&&!out[r.itemId!]&&!seen.has(r.id)){
    seen.add(r.id);recovered=updateListeningProgress(recovered,r)||recovered;
  }
  return {...recovered,...out};
}
