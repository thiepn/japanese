import {retentionTransition,type RetentionState} from './errorRetention';
import {dateKey} from './daily';
import type {PracticeActivityRecord} from './b/src/types/curriculum';
import type {FullLearnerSnapshot} from './k/src/storage/db';
import {contextById,kanjiById} from './contextualPracticeEvidence';
import type {PathKind} from './learningPath';
import {pragmaticsById,pragmaticSkillLabels} from './b/src/data/pragmaticsR116';
import {naturalUsageIds} from './k/src/data/collocationR115';
import {depthByQuestion} from './b/src/data/listeningDepthR112';
import {checkpointById,checkpointFormat} from './b/src/data/checkpointR110';
import {journeyBank,journeyFormat} from './b/src/data/transferJourneyBank';
import {registerById} from './b/src/data/registerBank';
const B='/?module=bunshou&section=';
const names:Record<string,string>={
 particle:'Particle selection|조사 선택|Partikelwahl',conjugation:'Verb form selection|동사 활용 선택|Verbformwahl',pattern:'Grammar pattern selection|문형 선택|Grammatikmusterwahl',
 'word-choice':'Vocabulary choice in context|문맥 어휘 선택|Wortwahl im Kontext',form:'Kanji written-form recognition|한자 표기 인식|Kanji-Schriftformerkennung',reading:'Kanji reading recognition|한자 읽기 인식|Kanji-Lesungserkennung',
 'reading-detail':'Reading for details|독해 세부 정보|Lese-Detailverständnis','reading-main':'Reading for main ideas|독해 핵심|Lese-Hauptaussage','reading-inference':'Reading inference|독해 추론|Lese-Schlussfolgerung',
 'listening-detail':'Listening for details|듣기 세부 정보|Hör-Detailverständnis','listening-action':'Listening for next action|듣고 다음 행동 판단|Hören: nächste Handlung','listening-intent':'Listening for speaker intention|화자 의도 듣기|Hören: Sprecherabsicht','listening-inference':'Listening inference|듣기 추론|Hör-Schlussfolgerung',
 'listening-main':'Listening for main idea|핵심 내용 듣기|Hör-Hauptaussage','listening-sequence':'Listening for sequence|순서 듣기|Hören: Reihenfolge',
 'journey-reading':'Integrated reading comprehension|통합 독해 이해|Integriertes Leseverstehen','journey-listening':'Integrated listening comprehension|통합 듣기 이해|Integriertes Hörverstehen','journey-vocabulary':'Integrated vocabulary selection|통합 어휘 선택|Integrierte Wortwahl',
 register:'Register and politeness selection|문체·경어 선택|Register- und Höflichkeitswahl',
 'grammar-guided':'Guided grammar task|가이드 문법 문제|Geführte Grammatikaufgabe',
 'reading-evidence':'Reading evidence selection|독해 근거 선택|Lesebelegwahl',
 'sentence-recall':'Sentence recall|문장 회상|Satzabruf','sentence-dictation':'Sentence dictation|문장 받아쓰기|Satzdiktat',
 'listening-situation':'Listening comprehension|듣기 이해|Hörverstehen','conversation':'Dialogue response selection|대화 응답 선택|Dialogantwortwahl'
};
export type DiagnosisRoute={key:string;kind:PathKind;title:string;href:string;topic?:string};
export function exactDiagnosisRoute(r:PracticeActivityRecord):DiagnosisRoute|undefined{
 const pr=pragmaticsById.get(r.itemId??'');
 if(pr&&r.format==='pragmatics_choice')return {key:'pragmatics-'+pr.skill,kind:'sentences',title:pragmaticSkillLabels[pr.skill],topic:[pr.title.en,pr.title.ko,pr.title.de].join('|'),href:B+'practice&tab=register&pragmatics=1&level='+pr.level+'&pragmaticItem='+pr.id};
 const depth=depthByQuestion.get(r.itemId??'');
 if(depth&&r.format==='listening_depth'){const key='listening-'+depth.question.skill;return {key,kind:'listening',title:names[key],topic:[depth.scenario.title.en,depth.scenario.title.ko,depth.scenario.title.de].join('|'),href:B+'reading&lab=1&depth=1&depthQuestion='+depth.question.id};}
 const item=checkpointById.get(r.itemId??'');
 if(item&&r.format===checkpointFormat(item.skill)){
  const key=item.skill==='reading'||item.skill==='listening'?item.skill+'-'+item.operation:item.operation;
  return {key,kind:item.skill,title:names[key],topic:undefined,href:B+'practice&tab=checkpoint&level='+item.level+'&checkpointItem='+item.id};
 }
 const [id,step]=r.itemId?.split(':')??[];
 const j=journeyBank.find(i=>i.id===id);
 if(j&&(step==='reading'||step==='listening'||step==='vocabulary')&&r.format===journeyFormat(step)){
  const key='journey-'+step;
  return {key,kind:step,title:names[key],topic:[j.title.en,j.title.ko,j.title.de].join('|'),href:B+'practice&tab=journey&level='+j.level+'&journeyItem='+j.id+'&journeyStep='+step};
 }
}
export type DiagnosisRow={key:string;kind:PathKind;title:string;independentCorrect:number;independentIncorrect:number;supportedCorrect:number;supportedIncorrect:number;open:number;distinct:number;confirmationPending:number;confirmed:number};
function category(r:PracticeActivityRecord):Pick<DiagnosisRoute,'key'|'kind'|'title'>|undefined{
 const exact=exactDiagnosisRoute(r);if(exact)return exact;
 const id=r.itemId??'';
 const key=r.format==='register_choice'&&registerById.has(id)?'register':r.format==='grammar_target_guided'?'grammar-guided':r.format==='passage_listening'?'listening-situation':r.format==='reading_evidence'?'reading-evidence':r.format==='interactive_dialogue'?'conversation':r.format==='typed_recall'?'sentence-recall':r.format==='dictation'?'sentence-dictation':undefined;
 if(!key)return;
 const kind:PathKind=key==='grammar-guided'?'grammar':key==='reading-evidence'?'reading':key==='sentence-dictation'||key==='listening-situation'?'listening':'sentences';
 return {key,kind,title:names[key]};
}
// Objective exact-item evidence only. Never infer the cause of a free-response error,
// or interpret self-review, exposure, partial credit or transcript support as an independent result.
export function diagnoseErrors(history:PracticeActivityRecord[],now=new Date(),games:FullLearnerSnapshot['gameResults']=[]):DiagnosisRow[]{
 const cutoff=now.getTime()-30*86400000,unique=new Map<string,PracticeActivityRecord>();
 for(const r of history){const t=Date.parse(r.completedAt);if(r.itemId&&r.totalItems===1&&t>=cutoff&&t<=now.getTime()&&((r.outcomes.correct??0)+(r.outcomes.incorrect??0)===1)&&!r.outcomes.self_assessed)unique.set(r.id,r);}
 const buckets=new Map<string,{row:DiagnosisRow;seen:Set<string>;open:Map<string,RetentionState>;confirmed:Set<string>}>();
 const add=(d:Pick<DiagnosisRoute,'key'|'kind'|'title'>,id:string,correct:boolean,supported:boolean,stamp:string)=>{
  const b=buckets.get(d.key)??{row:{...d,independentCorrect:0,independentIncorrect:0,supportedCorrect:0,supportedIncorrect:0,open:0,distinct:0,confirmationPending:0,confirmed:0},seen:new Set<string>(),open:new Map<string,RetentionState>(),confirmed:new Set<string>()};
  buckets.set(d.key,b);b.seen.add(id);
  if(supported){if(correct)b.row.supportedCorrect++;else b.row.supportedIncorrect++;return;}
  if(correct)b.row.independentCorrect++;else {b.row.independentIncorrect++;b.confirmed.delete(id)}
  const prior=b.open.get(id),next=retentionTransition(prior,{timestamp:stamp,day:dateKey(new Date(stamp)),outcome:correct?'independent-correct':'miss'});
  if(next)b.open.set(id,next);else if(prior){b.open.delete(id);b.confirmed.add(id)}
 };
 for(const r of [...unique.values()].sort((a,b)=>a.completedAt.localeCompare(b.completedAt)||a.id.localeCompare(b.id))){
  const d=category(r);if(d)add(d,r.format+'|'+r.itemId,r.outcomes.correct===1,!!r.assistedCount,r.completedAt);
 }
 // These two game studios persist the first choice/typed answer before revealing feedback.
 const ordered=[...new Map(games.map(g=>[g.id,g])).values()].filter(g=>Date.parse(g.timestamp)>=cutoff&&Date.parse(g.timestamp)<=now.getTime()).sort((a,b)=>a.timestamp.localeCompare(b.timestamp)||a.id.localeCompare(b.id));
 for(const g of ordered){
  const kanji=g.gameId==='active-kanji',bank=kanji?kanjiById:g.gameId==='context-puzzle'?contextById:undefined;if(!bank)continue;
  const seen=new Set<string>();
  for(const r of g.contextItemResults??[]){
   if(!r||seen.has(r.itemId)||typeof r.correct!=='boolean')continue;const item=bank.get(r.itemId);if(!item)continue;seen.add(r.itemId);
   const key=kanji?item.kind==='recall'?'active-kanji-recall':'active-kanji-choice':naturalUsageIds.has(r.itemId)?'natural-collocation':item.kind==='cloze'?'context-choice':'context-meaning';
   const title=key==='natural-collocation'?'Natural collocation selection|자연스러운 연어 선택|Natürliche Kollokationswahl':key==='active-kanji-recall'?'Typed kanji recall|한자 표기 입력 회상|Getippter Kanji-Abruf':key==='active-kanji-choice'?'Kanji character discrimination|한자 구별|Kanji-Zeichenwahl':key==='context-choice'?'Contextual word selection|문맥 어휘 선택|Wortwahl im Kontext':'Contextual meaning selection|문맥 의미 선택|Bedeutungswahl im Kontext';
   add({key,title,kind:kanji?'kanji':'vocabulary'},g.gameId+'|'+r.itemId,r.correct,false,g.timestamp);
  }
 }
 return [...buckets.values()].map(b=>({...b.row,open:b.open.size,distinct:b.seen.size,confirmationPending:[...b.open.values()].filter(v=>v.firstPassDay).length,confirmed:b.confirmed.size})).sort((a,b)=>b.open-a.open||b.independentIncorrect-a.independentIncorrect||a.key.localeCompare(b.key));
}
