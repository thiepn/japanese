import type {PersistedAppState,PracticeActivityRecord} from './b/src/types/curriculum';
import type {FullLearnerSnapshot} from './k/src/storage/db';
import type {createInMemoryFoundationsRepository} from './t/src/convergence/repository';
import type {PathKind} from './learningPath';
import {contextEvidence,contextById,kanjiEvidence,kanjiById} from './contextualPracticeEvidence';
import {recoverySignals} from './k/src/engine/recoverySignals';
import {recoveryFamilyNames} from './k/src/engine/recoveryFamilyNames';
import {trackedMistakeCategory} from './b/src/utils/weaknessScope';
import {KANA_BY_ID} from './t/src/data/kanaInventory';
import index from './path-index.generated.json';
import {naturalUsageIds} from './k/src/data/collocationR115';
import {readingRecallBank} from './b/src/data/readingRecallBank';
import {dateKey} from './daily';
import {SENTENCE_DIRECTORY_BY_ID} from './b/src/data/sentenceDirectory';
import listeningBank from './b/src/data/listeningR71.json';
import {exactDiagnosisRoute,diagnoseErrors} from './errorDiagnosis';
import {registerById} from './b/src/data/registerBank';
import {retentionTransition,confirmationDay,retentionReady,type RetentionState} from './errorRetention';
import type {MistakeCategory} from './b/src/types/curriculum';


type Foundations=ReturnType<ReturnType<typeof createInMemoryFoundationsRepository>['getSnapshot']>;
export type RecoveryGroup={id:string;kind:PathKind;count:number;href:string;last:string;priority:number;ready:boolean;title:string;detail:string;level?:string;topic?:string;misses?:number;latestScore?:{score:number,total:number};lessonHref?:string;confirmationDue?:string;confirmationCount?:number;};
const K='/?module=kotoba&section=', B='/?module=bunshou&section=', T='/?module=foundations&section=';
const date=(v:string)=>{if(/^\d{4}-\d{2}-\d{2}$/.test(v))return v;const t=new Date(v);return Number.isFinite(t.getTime())?dateKey(t):'';};
const readingIds=new Set(index.reading.map(r=>r.id));
const listeningIds=new Set(index.listening.map(r=>r.id));
const grammarIds=new Set(index.grammar.map(r=>r.id));
const categoryNames:Record<MistakeCategory,string>={particle:'Particles|조사|Partikeln',conjugation:'Conjugation|활용|Konjugation',grammar:'Grammar patterns|문형|Grammatikmuster',word_order:'Word order|어순|Wortstellung',register:'Register and politeness|문체와 경어|Register und Höflichkeit',reading:'Reading and script|읽기와 표기|Lesung und Schrift',unknown:'Recorded mistakes|기록된 오답|Protokollierte Fehler'};
const listeningSkillNames:Record<string,string>={detail:'Listening for details|세부 정보 듣기|Einzelinformationen hören',main:'Listening for the main idea|핵심 내용 듣기|Kernaussage hören',intent:'Speaker intention|화자 의도|Absicht erkennen',action:'Choose the next action|다음 행동 판단|Nächste Handlung erkennen'};
const replayDetail='Retry the specific exercise without changing its review schedule.|해당 연습을 복습 일정 변경 없이 다시 풀어 보세요.|Wiederhole die konkrete Übung ohne Änderung des Wiederholungsplans.';

type Failure={record:PracticeActivityRecord;count:number;todayAttempts:number;kind:PathKind;href:string;group:string;retention:RetentionState};
function route(r:PracticeActivityRecord):Pick<Failure,'kind'|'href'|'group'>|undefined{
 const id=r.itemId||'';
 const diagnosis=exactDiagnosisRoute(r);if(diagnosis)return {kind:diagnosis.kind,href:diagnosis.href,group:'diagnosis'};
 const reg=registerById.get(id);if(r.format==='register_choice'&&reg)return {kind:'sentences',href:B+'practice&tab=register&level='+reg.level+'&registerItem='+id,group:'register'};
 if(r.format==='passage_listening'&&listeningIds.has(id))return {kind:'listening',href:B+'reading&lab=1&listen='+encodeURIComponent(id),group:'listening-situation'};
 if(r.format==='reading_evidence'){
  const lesson=readingRecallBank.find(x=>x.questions.some(q=>q.id===id));
  if(lesson&&readingIds.has(lesson.passageId))return {kind:'reading',href:B+'reading&retell=1&recall='+encodeURIComponent(lesson.id),group:'reading-evidence'};
 }
 if(r.format==='grammar_target_guided'&&r.targetIds?.length===1&&grammarIds.has(r.targetIds[0]))return {kind:'grammar',href:B+'grammar&entity='+encodeURIComponent(r.targetIds[0]),group:'grammar-guided'};
 if((r.format==='typed_recall'||r.format==='dictation')&&SENTENCE_DIRECTORY_BY_ID[id])return {kind:r.format==='dictation'?'listening':'sentences',href:B+'practice&tab=sentences&focusSentence='+encodeURIComponent(id)+'&format='+r.format,group:r.format==='dictation'?'sentence-dictation':'sentence-recall'};
 if(r.format==='interactive_dialogue'){
  const sid=id.split(':')[0];
  if(/^r79-dialogue-(0[1-9]|1[0-9]|20)$/.test(sid))return {kind:'sentences',href:B+'practice&tab=application&journeys=1&dialogue='+encodeURIComponent(sid),group:'conversation'};
 }
 return undefined;
}
export function adaptiveRecovery(t:Foundations,k:FullLearnerSnapshot,b:PersistedAppState,audio:boolean,now=new Date()){
 const today=dateKey(now),threshold=now.getTime()-30*86400000;
 const recent=(stamp:string)=>{const time=/^\d{4}-\d{2}-\d{2}$/.test(stamp)?new Date(stamp+'T00:00:00').getTime():Date.parse(stamp);return Number.isFinite(time)&&time>=threshold&&time<=now.getTime()};
 const groups:RecoveryGroup[]=[], specific:RecoveryGroup[]=[];
 const risks=recoverySignals(k.exerciseAttempts,k.memoryTargets,audio,k.preferences.hanjaBridgeEnabled,now,k.reviewEvents);
 for(const area of ['vocabulary','kanji','listening'] as const){
  const rows=risks.filter(r=>r.area===area);if(!rows.length)continue;
  groups.push({id:'kotoba-'+area,kind:area,count:rows.length,href:K+'practice&tab=sprint&source=recovery&area='+area,last:rows.map(x=>x.attempt.timestamp).sort().at(-1)!,priority:Math.min(rows.length,8)+Math.min(rows.reduce((n,x)=>n+ Math.max(0,x.failures-1),0),12),ready:rows.some(r=>r.ready),title:area==='kanji'?'Kanji retries|한자 오답|Kanji-Fehler':area==='listening'?'Word listening retries|어휘 듣기 오답|Wörter hören: Fehler':'Vocabulary retries|어휘 오답|Wortschatzfehler',detail:'Repeat the missed exercise type, not a random word.|틀린 연습 유형을 다시 연습하세요.|Die verfehlte Übungsart gezielt wiederholen.'});
 }
 // Group actual outstanding exercise families, not inferred skill scores.
 for(const family of new Set(risks.map(r=>r.family))){
  const matches=risks.filter(r=>r.family===family);
  const eligible=matches.filter(r=>r.ready);
  const first=eligible[0]||matches[0];
  const misses=matches.reduce((n,r)=>n+r.failures,0);
  specific.push({id:'skill:'+family,kind:first.area,count:matches.length,misses,href:K+'practice&tab=sprint&source=recovery&area='+first.area+'&family='+encodeURIComponent(family),last:matches.map(r=>r.attempt.timestamp).sort().at(-1)!,priority:Math.min(matches.length,8)+Math.min(misses-matches.length,12),ready:eligible.length>0,confirmationCount:matches.filter(r=>!!r.confirmationDue).length,confirmationDue:matches.every(r=>r.confirmationDue)?matches.map(r=>r.confirmationDue!).sort()[0]:undefined,title:recoveryFamilyNames[family]||'Recorded vocabulary exercise|기록된 어휘 연습|Erfasste Wortschatzübung',detail:replayDetail});
 }
 const kana=Object.values(t.confusions).filter(c=>!c.dismissed&&c.errorCount>c.resolvedCount&&recent(c.lastErrorAt)&&KANA_BY_ID[c.expectedId]&&KANA_BY_ID[c.chosenId]);
 const kanaWorked=t.sessions.some(s=>s.localDate===today&&s.purpose==='weakness'&&s.independentCorrect+s.assistedCorrect+s.incorrect>0);
 if(kana.length)groups.push({id:'kana',kind:'kana',count:kana.length,href:T+'weakness',last:kana.map(c=>c.lastErrorAt).sort().at(-1)!,priority:Math.min(kana.length,8)+Math.min(kana.reduce((n,c)=>n+Math.max(0,c.errorCount-c.resolvedCount-1),0),12),ready:!kanaWorked,title:'Confused kana pairs|혼동 가나|Kana-Verwechslungen',detail:'Short discrimination and recall round without rescheduling.|복습 날짜 변경 없이 구분·회상 연습.|Kurze Unterscheidungs- und Abrufrunde ohne neuen Zeitplan.'});
 for(const pair of kana){
  const misses=pair.errorCount-pair.resolvedCount;
  specific.push({id:'kana:'+pair.pairKey,kind:'kana',count:1,misses,topic:KANA_BY_ID[pair.expectedId].char+' ↔ '+KANA_BY_ID[pair.chosenId].char,href:T+'weakness&pair='+encodeURIComponent(pair.pairKey),last:pair.lastErrorAt,priority:1+Math.min(misses-1,12),ready:!kanaWorked,title:'Distinguish confused kana|혼동 가나 구별|Verwechselte Kana unterscheiden',detail:replayDetail});
 }
 const mistakes=(b.mistakes||[]).filter(m=>!m.resolved&&!m.dismissed&&m.academy!=='assessment'&&m.prompt?.trim()&&m.expectedAnswer?.trim());
 const clinicToday=(b.practiceHistory||[]).some(r=>r.format==='mistake_recovery'&&date(r.completedAt)===today);
 if(mistakes.length){
  const unique=new Set(mistakes.map(m=>[m.academy,m.sourceId,m.prompt,m.expectedAnswer].join('|')));
  const active=mistakes.filter(m=>recent(m.timestamp));
  // Old unresolved mistakes remain available but don't automatically crowd out current study.
  groups.push({id:'clinic',kind:'sentences',count:unique.size,href:B+'review&rescue=1',last:mistakes.map(m=>m.timestamp).sort().at(-1)!,priority:Math.min(active.length,8)+Math.min(mistakes.length-unique.size,12),ready:active.length>0&&!clinicToday,title:'Mistake clinic|오답 클리닉|Fehlerklinik',detail:'Reattempt your actual logged grammar, reading and sentence mistakes.|기록된 실제 문법·독해·문장 오답을 다시 시도합니다.|Tatsächlich protokollierte Grammatik-, Lese- und Satzfehler erneut versuchen.'});
 }
 // An explicitly tagged category is reliable; untagged records remain general.
 const clinicBuckets=new Map<string,typeof mistakes>();
 for(const m of mistakes){
  if(!recent(m.timestamp))continue;
  const category=trackedMistakeCategory(m);
  const key=[m.academy,m.level,category].join('|');
  const list=clinicBuckets.get(key)||[];list.push(m);clinicBuckets.set(key,list);
 }
 for(const [key,rows] of clinicBuckets){
  const first=rows[0],category=key.split('|')[2] as MistakeCategory;
  const linkedSentence=rows.map(m=>SENTENCE_DIRECTORY_BY_ID[m.sourceId]).find(Boolean);
  const count=new Set(rows.map(m=>[m.sourceId,m.prompt,m.expectedAnswer].join('|'))).size;
  specific.push({id:'clinic:'+key,kind:first.academy==='reading'?'reading':first.academy==='grammar'||first.academy==='conjugation'?'grammar':'sentences',count,misses:rows.length,level:first.level,href:B+'review&rescue=1&mistakeAcademy='+first.academy+'&mistakeLevel='+first.level+'&mistakeCategory='+category,last:rows.map(m=>m.timestamp).sort().at(-1)!,priority:Math.min(count,8)+Math.min(rows.length-count,12),ready:!clinicToday,title:categoryNames[category],detail:replayDetail,lessonHref:linkedSentence?B+'courses&level='+linkedSentence.level+'&unit='+encodeURIComponent(linkedSentence.unitId):undefined});
 }
 const history=[...new Map((b.practiceHistory||[]).map(r=>[r.id,r])).values()].filter(r=>r.totalItems===1&&r.itemId&&recent(r.completedAt)).sort((a,b)=>a.completedAt.localeCompare(b.completedAt)||a.id.localeCompare(b.id));
 const failures=new Map<string,Failure>(), dayCounts=new Map<string,number>();
 let exactRecoveryToday=false;
 for(const r of history){
  const location=route(r);if(!location||location.kind==='listening'&&!audio&&location.group!=='diagnosis')continue;
  if(r.outcomes.self_assessed||r.outcomes.skipped||((r.outcomes.correct??0)+(r.outcomes.incorrect??0)+(r.outcomes.partial??0)!==1))continue;
  const key=r.format+'|'+r.itemId, count=(dayCounts.get(key)||0)+(date(r.completedAt)===today?1:0);dayCounts.set(key,count);
  const old=failures.get(key);
  if(old && date(r.completedAt)===today)exactRecoveryToday=true;
  const missed=(r.outcomes.incorrect||0)+(r.outcomes.partial||0)>0;
  const outcome=r.assistedCount?'supported':missed?'miss':r.outcomes.correct===1?'independent-correct':'other';
  const retention=retentionTransition(old?.retention,{timestamp:r.completedAt,day:date(r.completedAt),outcome});
  if(!retention){failures.delete(key);continue;}
  failures.set(key,{...location,record:outcome==='miss'?r:old!.record,count:retention.misses,todayAttempts:count,retention});
 }
 for(const group of ['reading-evidence','listening-situation','grammar-guided','conversation','sentence-dictation','sentence-recall','register']){
  const rows=[...failures.values()].filter(r=>r.group===group).sort((a,b)=>b.count-a.count||b.record.completedAt.localeCompare(a.record.completedAt));
  if(!rows.length)continue;
  const chosen=rows.find(r=>r.todayAttempts<2&&retentionReady(r.retention,today))||rows[0];
  const labels:Record<string,string>={'register':'Register & politeness retry|문체와 경어 오답|Register und Höflichkeit wiederholen','reading-evidence':'Reading evidence retry|독해 근거 오답|Lesebelege erneut üben','listening-situation':'Listening situation retry|듣기 상황 오답|Hörsituation wiederholen','grammar-guided':'Grammar pattern retry|문형 오답|Grammatikmuster erneut üben','conversation':'Conversation retry|회화 오답|Dialog wiederholen','sentence-dictation':'Sentence dictation retry|문장 받아쓰기 오답|Satzdiktat wiederholen','sentence-recall':'Sentence production retry|문장 산출 오답|Satzproduktion wiederholen'};
  for(const row of rows){
   const r=row.record,id=r.itemId!,grammar=index.grammar.find(g=>g.id===r.targetIds?.[0]);
   const readingId=group==='reading-evidence'?readingRecallBank.find(x=>x.questions.some(q=>q.id===id))?.passageId:undefined;
   const passage=index.reading.find(x=>x.id===readingId),listing=listeningBank.find(x=>x.id===id);
   const listeningSkill=listing&&'skill' in listing?listing.skill:undefined;
   const listenTitle=listing&&'title' in listing?listing.title:undefined;
   const sentence=group==='sentence-recall'||group==='sentence-dictation'?SENTENCE_DIRECTORY_BY_ID[id]:undefined;
   specific.push({id:group+':'+id,kind:row.kind,count:1,misses:row.count,level:r.level||grammar?.level||passage?.level||listing?.level,topic:grammar?.form||passage?.title||(group==='register'&&registerById.get(id)?Object.values(registerById.get(id)!.title).join('|'):undefined)||(listenTitle?[listenTitle.en,listenTitle.ko,listenTitle.de].join('|'):undefined),href:row.href,last:r.completedAt,priority:1+Math.min(row.count-1,12),ready:row.todayAttempts<2&&retentionReady(row.retention,today),confirmationDue:confirmationDay(row.retention),title:listeningSkill&&listeningSkillNames[listeningSkill]||labels[group],detail:replayDetail,lessonHref:sentence?B+'courses&level='+sentence.level+'&unit='+encodeURIComponent(sentence.unitId):undefined});
  }
  groups.push({id:group,kind:chosen.kind,count:rows.length,href:chosen.href,last:chosen.record.completedAt,priority:Math.min(rows.length,8)+Math.min(rows.reduce((n,r)=>n+Math.max(0,r.count-1),0),12),ready:rows.some(r=>r.todayAttempts<2&&retentionReady(r.retention,today)),title:labels[group],detail:'Retry the original activity; an assisted answer does not settle the earlier miss.|이전 오답 활동을 다시 시도합니다. 도움이 있는 정답만으로 오답이 해결되지 않습니다.|Ursprüngliche Aufgabe wiederholen; eine unterstützte Antwort löst den Fehler nicht.'});
 }
 for(const row of failures.values()){
  if(row.group!=='diagnosis')continue;
  const r=row.record,d=exactDiagnosisRoute(r)!;
  specific.push({id:'diagnosis:'+r.itemId,kind:d.kind,count:1,misses:row.count,level:r.level,topic:d.topic,href:d.href,last:r.completedAt,priority:1+Math.min(row.count-1,12),ready:row.todayAttempts<2&&retentionReady(row.retention,today)&&(d.kind!=='listening'||audio),confirmationDue:confirmationDay(row.retention),title:d.title,detail:replayDetail});
 }
 const context=contextEvidence(k.gameResults,now);
 for(const e of context.values()){
  if(!e.retention||!recent(e.retention.lastError))continue;const item=contextById.get(e.id)!;
  specific.push({id:'context:'+e.id,kind:'vocabulary',count:1,misses:e.retention.misses,level:item.level,topic:naturalUsageIds.has(item.id)?'Natural collocation|자연스러운 연어|Natürliche Kollokation':item.kind==='cloze'?'Word choice in a sentence|문장 속 어휘 선택|Wortwahl im Satz':'Meaning in context|문맥 속 의미|Bedeutung im Kontext',href:K+'practice&tab=context&contextItem='+item.id,last:e.retention.lastError,priority:1+Math.min(e.retention.misses-1,12),ready:e.todayAttempts<2&&retentionReady(e.retention,today),confirmationDue:e.confirmationDue,title:'Vocabulary in context retry|문맥 어휘 오답|Wortschatz im Kontext wiederholen',detail:replayDetail});
 }
 const activeKanji=kanjiEvidence(k.gameResults,now);
 for(const e of activeKanji.values()){
  if(!e.retention||!recent(e.retention.lastError))continue;const item=kanjiById.get(e.id)!;
  specific.push({id:'active-kanji:'+e.id,kind:'kanji',count:1,misses:e.retention.misses,level:item.level,topic:item.kind==='recall'?'Written recall|한자 표기 회상|Schriftlicher Abruf':'Character discrimination|한자 구별|Zeichen unterscheiden',href:K+'practice&tab=active-kanji&kanjiItem='+item.id,last:e.retention.lastError,priority:1+Math.min(e.retention.misses-1,12),ready:e.todayAttempts<2&&retentionReady(e.retention,today),confirmationDue:e.confirmationDue,title:'Active kanji retry|한자 능동 연습 오답|Aktive Kanji erneut üben',detail:replayDetail});
 }
 // Reading quiz records retain only the latest score. Do not invent attempt-level failures or
 // infer an independent pass from the durable best-score flag. Avoid stale question counts.
 for(const passage of index.reading){
  const result=b.readingAssessments?.[passage.id];
  if(!result||result.totalQuestions!==passage.questionCount||result.totalQuestions<=0||!Number.isFinite(result.score)||result.score<0||result.score>result.totalQuestions||result.score/result.totalQuestions>=.6||!recent(result.completedDate))continue;
  specific.push({id:'reading-quiz:'+passage.id,kind:'reading',count:1,level:passage.level,topic:passage.title,latestScore:{score:result.score,total:result.totalQuestions},href:B+'reading&entity='+encodeURIComponent(passage.id),last:result.completedDate,priority:1+Math.min(5,result.totalQuestions-result.score),ready:date(result.completedDate)!==today,title:'Reading comprehension|독해 이해도|Leseverständnis',detail:'Revisit this passage and answer its current comprehension questions.|이 지문을 다시 읽고 독해 문제를 풀어 보세요.|Lies diesen Text erneut und beantworte die aktuellen Verständnisfragen.'});
 }
 groups.sort((a,b)=>Number(b.ready)-Number(a.ready)||b.priority-a.priority||b.last.localeCompare(a.last)||a.id.localeCompare(b.id));
 // One dedicated recovery round per day before advancing. Additional rounds are always optional.
 const recoveredToday=k.exerciseAttempts.some(a=>a.recoveryPractice&&a.localDate===today)||clinicToday||kanaWorked||exactRecoveryToday||[...context.values(),...activeKanji.values()].some(e=>e.retriedToday);
 // Preserve broader legacy recovery actions if they have no matching recent specific recommendation.
 const byDestination=new Map<string,RecoveryGroup>();
 for(const item of specific){
  const prior=byDestination.get(item.href);
  if(!prior){byDestination.set(item.href,item);continue;}
  const count=prior.count+item.count,misses=(prior.misses??0)+(item.misses??0);
  byDestination.set(item.href,{...prior,count,misses,ready:prior.ready||item.ready,last:prior.last>item.last?prior.last:item.last,priority:Math.min(count,8)+Math.min(Math.max(0,misses-count),12),confirmationDue:prior.confirmationDue&&item.confirmationDue?[prior.confirmationDue,item.confirmationDue].sort()[0]:undefined,confirmationCount:(prior.confirmationCount??Number(!!prior.confirmationDue))+(item.confirmationCount??Number(!!item.confirmationDue))});
 }
 const focused=[...byDestination.values()];
 const covered=new Set(focused.map(s=>s.kind));
 const readyCovered=new Set(focused.filter(s=>s.ready).map(s=>s.kind));
 const recommendations=[...focused,...groups.filter(g=>!covered.has(g.kind)||(g.ready&&!readyCovered.has(g.kind)))].sort((a,b)=>Number(b.ready)-Number(a.ready)||(b.priority+(b.ready&&b.confirmationDue?2:0))-(a.priority+(a.ready&&a.confirmationDue?2:0))||b.last.localeCompare(a.last)||a.id.localeCompare(b.id));
 const next=recoveredToday?undefined:recommendations.find(g=>g.ready);
 return {groups,recommendations,next,recoveredToday,diagnosis:diagnoseErrors(b.practiceHistory??[],now,k.gameResults)};

}
