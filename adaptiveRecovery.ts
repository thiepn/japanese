import type {PersistedAppState,PracticeActivityRecord} from './b/src/types/curriculum';
import type {FullLearnerSnapshot} from './k/src/storage/db';
import type {createInMemoryFoundationsRepository} from './t/src/convergence/repository';
import type {PathKind} from './learningPath';
import {recoverySignals} from './k/src/engine/recoverySignals';
import {KANA_BY_ID} from './t/src/data/kanaInventory';
import index from './path-index.generated.json';
import {dateKey} from './daily';

type Foundations=ReturnType<ReturnType<typeof createInMemoryFoundationsRepository>['getSnapshot']>;
export type RecoveryGroup={id:string;kind:PathKind;count:number;href:string;last:string;priority:number;ready:boolean;title:string;detail:string};
const K='/?module=kotoba&section=', B='/?module=bunshou&section=', T='/?module=foundations&section=';
const date=(v:string)=>{const t=new Date(v);return Number.isFinite(t.getTime())?dateKey(t):'';};
const readingIds=new Set(index.reading.map(r=>r.id));
const listeningIds=new Set(index.listening.map(r=>r.id));
const grammarIds=new Set(index.grammar.map(r=>r.id));
type Failure={record:PracticeActivityRecord;count:number;todayAttempts:number;kind:PathKind;href:string;group:string};
function route(r:PracticeActivityRecord):Pick<Failure,'kind'|'href'|'group'>|undefined{
 const id=r.itemId||'';
 if(r.format==='passage_listening'&&listeningIds.has(id))return {kind:'listening',href:B+'reading&lab=1&listen='+encodeURIComponent(id),group:'listening-situation'};
 if(r.format==='reading_evidence'){
  const m=/^(recall-(read-.+))-q[12]$/.exec(id);
  if(m&&readingIds.has(m[2]))return {kind:'reading',href:B+'reading&retell=1&recall='+encodeURIComponent(m[1]),group:'reading-evidence'};
 }
 if(r.format==='grammar_target_guided'&&r.targetIds?.length===1&&grammarIds.has(r.targetIds[0]))return {kind:'grammar',href:B+'grammar&entity='+encodeURIComponent(r.targetIds[0]),group:'grammar-guided'};
 if(r.format==='interactive_dialogue'){
  const sid=id.split(':')[0];
  if(/^r79-dialogue-(0[1-9]|1[0-9]|20)$/.test(sid))return {kind:'sentences',href:B+'practice&tab=application&journeys=1&dialogue='+encodeURIComponent(sid),group:'conversation'};
 }
 return undefined;
}
export function adaptiveRecovery(t:Foundations,k:FullLearnerSnapshot,b:PersistedAppState,audio:boolean,now=new Date()){
 const today=dateKey(now),threshold=now.getTime()-30*86400000;
 const recent=(stamp:string)=>Number.isFinite(Date.parse(stamp))&&Date.parse(stamp)>=threshold&&Date.parse(stamp)<=now.getTime();
 const groups:RecoveryGroup[]=[];
 const risks=recoverySignals(k.exerciseAttempts,k.memoryTargets,audio,k.preferences.hanjaBridgeEnabled,now,k.reviewEvents);
 for(const area of ['vocabulary','kanji','listening'] as const){
  const rows=risks.filter(r=>r.area===area);if(!rows.length)continue;
  groups.push({id:'kotoba-'+area,kind:area,count:rows.length,href:K+'practice&tab=sprint&source=recovery&area='+area,last:rows.map(x=>x.attempt.timestamp).sort().at(-1)!,priority:Math.min(rows.length,8)+Math.min(rows.reduce((n,x)=>n+ Math.max(0,x.failures-1),0),12),ready:rows.some(r=>!r.lastRecovery||date(r.lastRecovery)!==today),title:area==='kanji'?'Kanji retries|한자 오답|Kanji-Fehler':area==='listening'?'Word listening retries|어휘 듣기 오답|Wörter hören: Fehler':'Vocabulary retries|어휘 오답|Wortschatzfehler',detail:'Repeat the missed exercise type, not a random word.|틀린 연습 유형을 다시 연습하세요.|Die verfehlte Übungsart gezielt wiederholen.'});
 }
 const kana=Object.values(t.confusions).filter(c=>!c.dismissed&&c.errorCount>c.resolvedCount&&recent(c.lastErrorAt)&&KANA_BY_ID[c.expectedId]&&KANA_BY_ID[c.chosenId]);
 const kanaWorked=t.sessions.some(s=>s.localDate===today&&s.purpose==='weakness'&&s.independentCorrect+s.assistedCorrect+s.incorrect>0);
 if(kana.length)groups.push({id:'kana',kind:'kana',count:kana.length,href:T+'weakness',last:kana.map(c=>c.lastErrorAt).sort().at(-1)!,priority:Math.min(kana.length,8)+Math.min(kana.reduce((n,c)=>n+Math.max(0,c.errorCount-c.resolvedCount-1),0),12),ready:!kanaWorked,title:'Confused kana pairs|혼동 가나|Kana-Verwechslungen',detail:'Short discrimination and recall round without rescheduling.|복습 날짜 변경 없이 구분·회상 연습.|Kurze Unterscheidungs- und Abrufrunde ohne neuen Zeitplan.'});
 const mistakes=(b.mistakes||[]).filter(m=>!m.resolved&&!m.dismissed&&m.academy!=='assessment'&&m.prompt?.trim()&&m.expectedAnswer?.trim());
 const clinicToday=(b.practiceHistory||[]).some(r=>r.format==='mistake_recovery'&&date(r.completedAt)===today);
 if(mistakes.length){
  const unique=new Set(mistakes.map(m=>[m.academy,m.sourceId,m.prompt,m.expectedAnswer].join('|')));
  const active=mistakes.filter(m=>recent(m.timestamp));
  // Old unresolved mistakes remain available but don't automatically crowd out current study.
  groups.push({id:'clinic',kind:'sentences',count:unique.size,href:B+'review&rescue=1',last:mistakes.map(m=>m.timestamp).sort().at(-1)!,priority:Math.min(active.length,8)+Math.min(mistakes.length-unique.size,12),ready:active.length>0&&!clinicToday,title:'Mistake clinic|오답 클리닉|Fehlerklinik',detail:'Reattempt your actual logged grammar, reading and sentence mistakes.|기록된 실제 문법·독해·문장 오답을 다시 시도합니다.|Tatsächlich protokollierte Grammatik-, Lese- und Satzfehler erneut versuchen.'});
 }
 const history=[...(b.practiceHistory||[])].filter(r=>r.totalItems===1&&r.itemId&&recent(r.completedAt)).sort((a,b)=>a.completedAt.localeCompare(b.completedAt)||a.id.localeCompare(b.id));
 const failures=new Map<string,Failure>(), dayCounts=new Map<string,number>();
 let exactRecoveryToday=false;
 for(const r of history){
  const location=route(r);if(!location||location.kind==='listening'&&!audio)continue;
  const key=r.format+'|'+r.itemId, count=(dayCounts.get(key)||0)+(date(r.completedAt)===today?1:0);dayCounts.set(key,count);
  const old=failures.get(key);
  if(old && date(r.completedAt)===today)exactRecoveryToday=true;
  if((r.outcomes.incorrect||0)+(r.outcomes.partial||0)>0)failures.set(key,{...location,record:r,count:(old?.count||0)+1,todayAttempts:count});
  else if(r.outcomes.correct===1&&!r.assistedCount)failures.delete(key);
  else if(old)failures.set(key,{...old,todayAttempts:count});
 }
 for(const group of ['reading-evidence','listening-situation','grammar-guided','conversation']){
  const rows=[...failures.values()].filter(r=>r.group===group).sort((a,b)=>b.count-a.count||b.record.completedAt.localeCompare(a.record.completedAt));
  if(!rows.length)continue;
  const chosen=rows.find(r=>r.todayAttempts<2)||rows[0];
  const labels:Record<string,string>={'reading-evidence':'Reading evidence retry|독해 근거 오답|Lesebelege erneut üben','listening-situation':'Listening situation retry|듣기 상황 오답|Hörsituation wiederholen','grammar-guided':'Grammar pattern retry|문형 오답|Grammatikmuster erneut üben','conversation':'Conversation retry|회화 오답|Dialog wiederholen'};
  groups.push({id:group,kind:chosen.kind,count:rows.length,href:chosen.href,last:chosen.record.completedAt,priority:Math.min(rows.length,8)+Math.min(rows.reduce((n,r)=>n+Math.max(0,r.count-1),0),12),ready:rows.some(r=>r.todayAttempts<2),title:labels[group],detail:'Retry the original activity; an assisted answer does not settle the earlier miss.|이전 오답 활동을 다시 시도합니다. 도움이 있는 정답만으로 오답이 해결되지 않습니다.|Ursprüngliche Aufgabe wiederholen; eine unterstützte Antwort löst den Fehler nicht.'});
 }
 groups.sort((a,b)=>Number(b.ready)-Number(a.ready)||b.priority-a.priority||b.last.localeCompare(a.last)||a.id.localeCompare(b.id));
 // One dedicated recovery round per day before advancing. Additional rounds are always optional.
 const recoveredToday=k.exerciseAttempts.some(a=>a.recoveryPractice&&a.localDate===today)||clinicToday||kanaWorked||exactRecoveryToday;
 const next=recoveredToday?undefined:groups.find(g=>g.ready);
 return {groups,next,recoveredToday};
}
