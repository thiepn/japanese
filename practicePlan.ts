import type {FullLearnerSnapshot} from './k/src/storage/db';
import type {PersistedAppState} from './b/src/types/curriculum';
import type {LearnerStateSnapshot} from './t/src/services/storage';
import type {StudyGoals} from './studyInsights';
import type {PathKind} from './learningPath';
import {dateKey} from './daily';
import {contextBank,contextEvidence,kanjiBank,kanjiEvidence} from './contextualPracticeEvidence';
import {latestCheckpoint} from './b/src/data/checkpointR110';
import {transferBank,journeyBank,journeyCompletion} from './b/src/data/transferJourneyBank';
import {shadowBank} from './b/src/data/shadowingR113';
import {writingBank as writing,extendedWritingIds} from './b/src/data/writingBank';
import {responseBank,scenarioHistory} from './b/src/data/listenRespondBank';
import {pragmaticsBank} from './b/src/data/pragmaticsR116';
import {registerBank} from './b/src/data/registerBank';
import {CONTRASTS,RESPONSES} from './b/src/data/speakingR92';
import {readingRecallBank as retell} from './b/src/data/readingRecallBank';
import {depthBank,depthCompletion} from './b/src/data/listeningDepthR112';
import listening from './b/src/data/listeningR71.json';
import dialogues from './b/src/data/interactiveDialoguesR79.json';
import index from './path-index.generated.json';
import type {ResumableSessionCheckpoint} from './b/src/utils/navigation';
type Studio='pragmatics'|'shadowing'|'extended-writing'|'listening-depth'|'checkpoint'|'transfer'|'journey'|'active-kanji'|'context'|'writing'|'speaking'|'sound'|'retell'|'listening'|'dialogue'|'kana'|'register'|'listenrespond'|'spontaneous';
type Candidate={id:string;title:string;href:string;last?:string;grammarTarget?:string};
export type PracticeRecommendation={studio:Studio;kind:PathKind;level:string;title:string;topic:string;href:string;attempted:number;total:number;last:string;today:boolean;reason:'resume'|'transfer'|'new'|'coverage'|'reviewed';relatedTarget?:string};
const K='/?module=kotoba&section=',B='/?module=bunshou&section=',T='/?module=foundations&section=';
const labels:Record<Studio,string>={pragmatics:'Conversational pragmatics|실전 회화의 맥락|Gesprächspragmatik',shadowing:'Shadowing & pronunciation|섀도잉과 발음|Shadowing & Aussprache','extended-writing':'Extended writing|심화 작문|Vertieftes Schreiben','listening-depth':'Listening depth|심화 듣기|Vertieftes Hörverstehen',checkpoint:'Proficiency checkpoints|과정별 실력 점검|Kompetenz-Checkpoints',transfer:'Grammar transfer|문법 전이 연습|Grammatiktransfer',journey:'Integrated journeys|통합 상황 연습|Integrierte Situationen','active-kanji':'Active kanji|한자 능동 연습|Aktives Kanji-Training',listenrespond:'Listen & Respond|듣고 응답하기|Hören & Antworten',spontaneous:'Spontaneous conversation|즉흥 대화|Spontanes Gespräch',register:'Register & politeness|문체와 경어|Register & Höflichkeit',context:'Contextual vocabulary|문맥 어휘|Wortschatz im Kontext',writing:'Real-world writing|실전 작문|Alltagsschreiben',speaking:'Spoken responses|상황 발화|Mündliche Antworten',sound:'Sound contrasts|소리 대조|Lautkontraste',retell:'Read & Retell|읽고 다시 말하기|Lesen & Nacherzählen',listening:'Listening comprehension|듣기 이해|Hörverstehen',dialogue:'Guided conversation|가이드 회화|Geführte Gespräche',kana:'Kana practice|가나 연습|Kana üben'};
const local=(x:{en:string;ko:string;de:string})=>[x.en,x.ko,x.de].join('|');
const grammarById=new Map(index.grammar.map(g=>[g.id,g]));
const readingById=new Map(index.reading.map(r=>[r.id,r]));
const pathwayWeight:Record<string,Partial<Record<Studio,number>>>={balanced:{},conversation:{pragmatics:10,shadowing:9,'extended-writing':4,'listening-depth':7,journey:7,transfer:5,spontaneous:9,listenrespond:8,speaking:8,dialogue:7,register:7,writing:4,listening:4},reading:{'extended-writing':7,retell:8,context:5,'active-kanji':5,writing:3},exam:{'extended-writing':6,'listening-depth':7,checkpoint:10,transfer:8,journey:4,context:6,'active-kanji':5,retell:5,listening:5,writing:2},travel:{pragmatics:8,journey:8,spontaneous:8,dialogue:8,listenrespond:7,speaking:7,register:6,listening:6,context:5}};
const stamp=(s?:string)=>{if(!s)return '';const d=new Date(s.length===10?s+'T12:00:00':s);return Number.isFinite(d.getTime())?dateKey(d):'';};
export function practiceRecommendations(t:LearnerStateSnapshot,k:FullLearnerSnapshot,b:PersistedAppState,audio:boolean,now=new Date(),goals:StudyGoals={days:5,areas:5}){
 const today=dateKey(now),day=(d?:string)=>stamp(d),valid=(s?:string)=>!!day(s)&&day(s)<=today;
 const focus=b.settings.academyFocus||{sentenceCourse:b.settings.selectedLevel,grammarCourse:b.settings.selectedLevel,readingCourse:b.settings.selectedLevel};
 const history=(b.practiceHistory||[]).filter(r=>r.itemId&&r.totalItems>0&&valid(r.completedAt)&&Object.entries(r.outcomes||{}).some(([key,n])=>key!=='skipped'&&Number(n)>0));
 const latest=(id:string,format?:string)=>history.filter(r=>r.itemId===id&&(!format||r.format===format)).map(r=>r.completedAt).sort().at(-1);
 const context=contextEvidence(k.gameResults,now),kanji=kanjiEvidence(k.gameResults,now),out:PracticeRecommendation[]=[];
 const recentGrammar=new Map<string,string>();
 for(const r of history)if(['grammar_target_guided','grammar_target_application','grammar_cloze','grammar_contrast','grammar_error_correction','sentence_transformation'].includes(r.format)&&(r.outcomes.correct||r.outcomes.self_assessed)){
  for(const id of r.targetIds||[])if(grammarById.has(id)&&(!recentGrammar.has(id)||recentGrammar.get(id)!<r.completedAt))recentGrammar.set(id,r.completedAt);
 }
 function add(studio:Studio,kind:PathKind,level:string,candidates:Candidate[],resume?:{href:string;date:string;title:string;level?:string}){
  if(!candidates.length)return;
  const attempted=candidates.filter(c=>valid(c.last)).length,last=candidates.map(c=>day(c.last)).filter(Boolean).sort().at(-1)||'';
  const targetCandidate=candidates.filter(c=>!c.last&&c.grammarTarget&&recentGrammar.has(c.grammarTarget)&&now.getTime()-Date.parse(recentGrammar.get(c.grammarTarget)!)<=7*86400000).sort((a,b)=>recentGrammar.get(b.grammarTarget!)!.localeCompare(recentGrammar.get(a.grammarTarget!)!))[0];
  const chosen=targetCandidate||[...candidates].sort((a,b)=>day(a.last).localeCompare(day(b.last))||a.id.localeCompare(b.id))[0];
  out.push({studio,kind,level:resume?.level||level,title:resume?'Resume saved practice|저장된 연습 이어가기|Gespeicherte Übung fortsetzen':labels[studio],topic:resume?resume.title:chosen.title,href:resume?.href||chosen.href,attempted,total:candidates.length,last:resume?'':last,today:resume?false:last===today,reason:resume?'resume':targetCandidate?'transfer':!chosen.last?'new':last===today?'reviewed':'coverage',relatedTarget:targetCandidate&&!resume&&studio!=='transfer'?grammarById.get(targetCandidate.grammarTarget!)?.form:undefined});
 }
 const resume=(id:string)=>{const cp=b.sessionCheckpoints?.[id] as ResumableSessionCheckpoint|undefined;return cp&&valid(cp.updatedAt)?{href:B+'resume&checkpoint='+encodeURIComponent(id),date:cp.updatedAt,level:cp.level,title:[cp.titleEn,cp.titleKo,cp.titleDe||cp.titleEn].join('|')}:undefined;};
 const vocabLevel=k.preferences.selectedLevel;
 add('context','vocabulary',vocabLevel,contextBank.filter(i=>i.level===vocabLevel).map(i=>({id:i.id,title:i.kind==='cloze'?'Word choice in a sentence|문장 속 어휘 선택|Wortwahl im Satz':'Meaning in context|문맥 속 의미|Bedeutung im Kontext',href:K+'practice&tab=context&contextItem='+i.id,last:context.get(i.id)?.last})));
 const kanjiLevel=k.preferences.selectedKanjiBand;
 add('active-kanji','kanji',kanjiLevel,kanjiBank.filter(i=>i.level===kanjiLevel).map(i=>({id:i.id,title:i.kind==='recall'?'Written recall|표기 회상|Schriftlicher Abruf':'Character discrimination|한자 구별|Zeichen unterscheiden',href:K+'practice&tab=active-kanji&kanjiItem='+i.id,last:kanji.get(i.id)?.last})));
 add('transfer','grammar',focus.grammarCourse,transferBank.filter(i=>i.level===focus.grammarCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=transfer&level='+i.level+'&transferItem='+i.id,last:latest(i.id,'grammar_transfer'),grammarTarget:i.targetId})));
 const cp=latestCheckpoint(history,focus.sentenceCourse);
 add('checkpoint','sentences',focus.sentenceCourse,[{id:'checkpoint-'+focus.sentenceCourse,title:'Six questions across five skills|5개 영역 6문항|Sechs Fragen in fünf Bereichen',href:B+'practice&tab=checkpoint&level='+focus.sentenceCourse,last:cp?[...cp.values()][0]?.completedAt:undefined}]);
 add('journey','sentences',focus.sentenceCourse,journeyBank.filter(i=>i.level===focus.sentenceCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=journey&level='+i.level+'&journeyItem='+i.id,last:journeyCompletion(history,i.id)})));
 add('writing','sentences',focus.grammarCourse,writing.filter(i=>!extendedWritingIds.has(i.id)&&grammarById.get(i.targetId)?.level===focus.grammarCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=forge&writing=1&level='+focus.grammarCourse+'&forgeItem='+i.id,last:latest(i.id,'sentence_variation'),grammarTarget:i.targetId})),resume('active-forge'));
 add('extended-writing','sentences',focus.grammarCourse,writing.filter(i=>extendedWritingIds.has(i.id)&&grammarById.get(i.targetId)?.level===focus.grammarCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=forge&writing=1&extended=1&level='+focus.grammarCourse+'&forgeItem='+i.id,last:latest(i.id,'extended_writing')})));
 if(audio)add('shadowing','sentences',focus.sentenceCourse,shadowBank.filter(i=>i.level===focus.sentenceCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=speaking&shadowing=1&level='+i.level+'&shadowItem='+i.id,last:latest(i.id,'shadowing_rehearsal')})));
 add('speaking','sentences',focus.sentenceCourse,RESPONSES.filter(i=>i.level===focus.sentenceCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=speaking&level='+i.level+'&speakingItem='+i.id,last:latest(i.id,'speaking_rehearsal')})));
 add('pragmatics','sentences',focus.sentenceCourse,pragmaticsBank.filter(i=>i.level===focus.sentenceCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=register&pragmatics=1&level='+i.level+'&pragmaticItem='+i.id,last:latest(i.id,'pragmatics_choice')})));
 add('register','sentences',focus.sentenceCourse,registerBank.filter(i=>i.level===focus.sentenceCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=register&level='+i.level+'&registerItem='+i.id,last:latest(i.id,'register_choice')})));
 if(audio){
  for(const mode of ['listen','conversation'] as const)add(mode==='listen'?'listenrespond':'spontaneous',mode==='listen'?'listening':'sentences',focus.sentenceCourse,responseBank.filter(i=>i.level===focus.sentenceCourse).map(i=>({id:i.id,title:local(i.title),href:B+'practice&tab=listenrespond&responseMode='+mode+'&level='+i.level+'&responseItem='+i.id,last:scenarioHistory(history,i.id,mode)[0]?.completedAt})));
 }
 if(audio)add('sound','sentences',focus.sentenceCourse,CONTRASTS.map(i=>({id:i.id,title:i.words.map(w=>w.text).join(' ↔ '),href:B+'practice&tab=speaking&level='+focus.sentenceCourse+'&speakingItem='+i.id,last:latest(i.id,'speaking_rehearsal')})));
 add('retell','reading',focus.readingCourse,retell.filter(i=>readingById.get(i.passageId)?.level===focus.readingCourse).map(i=>({id:i.id,title:readingById.get(i.passageId)!.title,href:B+'reading&retell=1&recall='+i.id,last:latest(i.id,'reading_production')})),resume('active-retell'));
 if(audio)add('listening-depth','listening',focus.readingCourse,depthBank.filter(s=>s.level===focus.readingCourse).map(s=>{const done=depthCompletion(history,s);return {id:s.id,title:local(s.title),href:B+'reading&lab=1&depth=1&depthItem='+s.id,last:done?[...done.values()][0]?.completedAt:undefined}}));
 if(audio)add('listening','listening',focus.readingCourse,listening.filter(i=>i.level===focus.readingCourse).map(i=>({id:i.id,title:'title' in i&&i.title?local(i.title):local(i.question),href:B+'reading&lab=1&listen='+i.id,last:latest(i.id,'passage_listening')||b.listeningProgress?.[i.id]?.lastCompletedAt})));
 add('dialogue','sentences',focus.sentenceCourse,dialogues.filter(i=>i.scenario.level===focus.sentenceCourse).map(i=>({id:i.scenario.id,title:[i.scenario.titleEn,i.scenario.titleKo,i.de.titleDe??i.scenario.titleJa].join('|'),href:B+'practice&tab=application&journeys=1&dialogue='+i.scenario.id+'&level='+focus.sentenceCourse,last:history.filter(r=>r.format==='interactive_dialogue'&&r.itemId?.split(':')[0]===i.scenario.id).map(r=>r.completedAt).sort().at(-1)})),resume('active-dialogue'));
 if(focus.sentenceCourse.startsWith('A1')){
  const kanaLast=t.sessions.filter(s=>s.independentCorrect+s.assistedCorrect+s.incorrect>0&&valid(s.completedAt)).map(s=>s.completedAt).sort().at(-1);
  // Foundations has rolling sessions rather than a fixed practice bank. Represent that as one activity, not invented completion.
  add('kana','kana','A1',[{id:'kana-practice',title:'Script recall and writing|문자 회상과 쓰기|Zeichenabruf und Schreiben',href:T+'practice#practice',last:kanaLast}]);
 }
 const weights=pathwayWeight[goals.pathway||'balanced']||{};
 const score=(r:PracticeRecommendation)=>{const age=r.last?Math.min(21,Math.max(0,Math.floor((now.getTime()-Date.parse(r.last+'T00:00:00'))/86400000))):21;return age+Number(r.reason==='transfer')*12+(weights[r.studio]||0)+(goals.priority===r.kind?6:0);};
 const ranked=out.sort((a,b)=>Number(b.reason==='resume')-Number(a.reason==='resume')||Number(a.today)-Number(b.today)||score(b)-score(a)||a.studio.localeCompare(b.studio));
 // Keep the top action, then diversify the short list across available skills and academies.
 const chosen:PracticeRecommendation[]=[];
 const academy=(r:PracticeRecommendation)=>(r.studio==='context'||r.studio==='active-kanji')?'kotoba':r.studio==='kana'?'foundations':'bunshou';
 while(chosen.length<3&&ranked.length){
  const top=ranked[0];
  const diverse=ranked.find(r=>r.reason!=='resume'&&r.today===top.today&&!chosen.some(x=>academy(x)===academy(r)))||
    ranked.find(r=>r.today===top.today&&!chosen.some(x=>x.kind===r.kind));
  const next=!chosen.length||top.reason==='resume'?top:diverse||top;
  chosen.push(next);ranked.splice(ranked.indexOf(next),1);
 }
 return [...chosen,...ranked];
}
