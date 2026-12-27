import raw from './registerR102.json';
import type {LevelId, UiLanguage, PracticeActivityRecord} from '../types/curriculum';

export type RegisterItem = {
 id:string; level:LevelId; title:Record<UiLanguage,string>;
 scenario:Record<UiLanguage,string>; options:string[]; correctIndex:number;
 explanation:Record<UiLanguage,string>;
};
export const registerBank = raw as RegisterItem[];
export const registerById = new Map(registerBank.map(i=>[i.id,i]));
export function registerEvidence(history:PracticeActivityRecord[]){
 const latest=new Map<string,PracticeActivityRecord>();
 for(const r of history){
  if(r.format!=='register_choice'||!r.itemId||!registerById.has(r.itemId)||r.totalItems!==1||r.assistedCount!==0||
     !Number.isFinite(Date.parse(r.completedAt))||!(r.outcomes.correct===1||r.outcomes.incorrect===1))continue;
  const prior=latest.get(r.itemId);
  if(!prior||prior.completedAt<r.completedAt||(prior.completedAt===r.completedAt&&prior.id<r.id))latest.set(r.itemId,r);
 }
 return latest;
}
