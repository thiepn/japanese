import raw from './listenRespondR104.json';
import type {LevelId,UiLanguage,PracticeActivityRecord} from '../types/curriculum';
import {getOptionPermutation} from '../utils/optionPermutation';
export type ResponseMode='listen'|'conversation';
export type TurnKey='opening'|'a'|'b'|'closing';
type Localized=Record<UiLanguage,string>;
export type HeardTurn={prompt:string;rephrase:string;model:string;criteria:Localized};
export type HeardScenario={id:string;level:LevelId;title:Localized;context:Localized;turns:Record<TurnKey,HeardTurn>};
export const responseBank=raw as HeardScenario[];
export const responseById=new Map(responseBank.map(s=>[s.id,s]));
export const responseFormat=(mode:ResponseMode)=>mode==='listen'?'listen_response':'spontaneous_rehearsal';
export function scenarioHistory(history:PracticeActivityRecord[],id:string,mode:ResponseMode){
 const required=mode==='listen'?1:3;
 return history.filter(r=>r.format===responseFormat(mode)&&r.itemId?.split(':')[0]===id&&r.totalItems===required&&r.outcomes.self_assessed===required&&Number.isFinite(Date.parse(r.completedAt))).sort((a,b)=>b.completedAt.localeCompare(a.completedAt)||b.id.localeCompare(a.id));
}
export function conversationTurns(seed:string,id:string,history:PracticeActivityRecord[],mode:ResponseMode):TurnKey[]{
 if(mode==='listen')return ['opening'];
 const last=scenarioHistory(history,id,'conversation')[0]?.itemId?.split(':')[1];
 const branch=last==='a'?'b':last==='b'?'a':getOptionPermutation(seed,id,2)[0]===0?'a':'b';
 return ['opening',branch,'closing'];
}
