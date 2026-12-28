import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,Eye,Volume2,Square} from 'lucide-react';
import type {LevelId,PersistedAppState,PracticeActivityRecord,UiLanguage} from '../types/curriculum';
import {transferBank,journeyBank,journeyCompletion,journeyRecords,journeySteps,recentTransferTarget,transferTargetById,type Production,type JourneyOutcome,type JourneyStep,type Journey,type Local} from '../data/transferJourneyBank';
import {createAttemptSeed,getOptionPermutation} from '../utils/optionPermutation';
import {speakJapaneseSentence,cancelSpeech,isAudioGenerationCurrent} from '../utils/audio';
import {t3} from '../utils/i18n';
import {JapaneseTextarea} from './JapaneseInput';
import type {ResumableSessionCheckpoint} from '../utils/navigation';
const panel='rounded-2xl border p-4 sm:p-6 space-y-4',button='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-45';
const paper={background:'var(--paper)',color:'var(--ink)',borderColor:'var(--stroke)'},card={background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'},accent={background:'var(--appearance-accent)',color:'var(--appearance-button-ink)',borderColor:'var(--appearance-accent)'};
type Props={appState:PersistedAppState;lang:UiLanguage;level:LevelId;onRecord?:(r:PracticeActivityRecord)=>void;mode:'transfer'|'journey';onSave?:(cp:ResumableSessionCheckpoint)=>void;onClear?:(id:string)=>void};
type ActivityDraft={kind:'produce';draft:string;showHint:boolean;revealed:boolean;spoken:boolean}|{kind:'objective';picked:number|null;heard:boolean;transcript:boolean;rate:number};
type JourneyDraft={selected:string;seed:string;results:JourneyOutcome[];draft:ActivityDraft|null};
type ProdProps={task:Production;lang:UiLanguage;speaking?:boolean;hint?:string;initial?:ActivityDraft|null;onDraft?:(d:ActivityDraft)=>void;onDone:(assisted:boolean)=>void};
function Produce({task,lang,speaking=false,hint,initial,onDraft,onDone}:ProdProps){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const prior=initial?.kind==='produce'?initial:undefined;
 const [draft,setDraft]=useState(prior?.draft??''),[showHint,setShowHint]=useState(!!prior?.showHint),[revealed,setRevealed]=useState(!!prior?.revealed),[spoken,setSpoken]=useState(!!prior?.spoken);
 useEffect(()=>{onDraft?.({kind:'produce',draft,showHint,revealed,spoken})},[draft,showHint,revealed,spoken,onDraft]);
 const lock=useRef(false);
 return <div className="space-y-4" data-testid="transfer-production">
  <p className="text-base font-semibold">{task.prompt[lang]}</p>
  {!revealed&&hint&&<div>{!showHint?<button className={button} style={paper} onClick={()=>setShowHint(true)}><Eye size={16}/>{l('Grammar hint (supported)','문법 힌트 (도움)','Grammatikhilfe (unterstützt)')}</button>:<p className="rounded-xl border p-3" style={paper} lang="ja">{hint}</p>}</div>}
  {!revealed?<div className="space-y-3">
   {speaking&&<button className={button} style={accent} onClick={()=>{setSpoken(true);setRevealed(true);}}>{l('I answered aloud · compare','말로 답함 · 비교','Laut geantwortet · vergleichen')}</button>}
   <label className="block font-semibold text-sm">{speaking?l('Or type your answer','또는 답변 입력','Oder Antwort eintippen'):l('Your Japanese response','일본어 응답','Deine japanische Antwort')}
    <JapaneseTextarea value={draft} onValueChange={setDraft} className="mt-2 w-full min-h-28 rounded-xl border p-3 font-jp text-base" style={paper} maxLength={2000}/></label>
   <button className={button} style={accent} disabled={!draft.trim()} onClick={()=>setRevealed(true)}>{l('Compare with model','예시와 비교','Mit Modell vergleichen')}</button>
  </div>:<div className="rounded-xl border p-4 space-y-3" style={paper} aria-live="polite">
   {!spoken&&<div><h4 className="font-semibold">{l('Your response','내 응답','Deine Antwort')}</h4><p lang="ja" className="font-jp whitespace-pre-wrap">{draft}</p></div>}
   <h4 className="font-semibold">{l('Model response','예시 응답','Beispielantwort')}</h4><p lang="ja" className="font-jp text-xl">{task.model}</p>
   {hint&&<p lang="ja" className="font-jp font-semibold">{hint}</p>}
   <h4 className="font-semibold">{l('Self-review criteria','자기 검토 기준','Kriterien zur Selbstprüfung')}</h4><p>{task.criteria[lang]}</p>
   <p className="text-sm">{l('Other natural answers may be valid. This is self-review, not automatic language assessment.','다른 자연스러운 답도 가능합니다. 자동 채점이 아닌 자기 검토입니다.','Andere natürliche Antworten können passen. Dies ist Selbstprüfung, keine automatische Bewertung.')}</p>
   <button className={button} style={accent} onClick={()=>{if(lock.current)return;lock.current=true;onDone(showHint);}}>{l('Finish self-review','자기 검토 완료','Selbstprüfung abschließen')}<ArrowRight size={16}/></button>
  </div>}
 </div>;
}
function Objective({item,step,lang,seed,voice,initial,onDraft,onDone}:{item:Journey;step:'reading'|'listening'|'vocabulary';lang:UiLanguage;seed:string;voice?:string;initial?:ActivityDraft|null;onDraft?:(d:ActivityDraft)=>void;onDone:(r:JourneyOutcome)=>void}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const task=step==='reading'?item.reading:step==='listening'?item.listening:item.vocabulary;
 const prior=initial?.kind==='objective'?initial:undefined;
 const [picked,setPicked]=useState<number|null>(prior?.picked??null),[heard,setHeard]=useState(!!prior?.heard),[transcript,setTranscript]=useState(!!prior?.transcript),[playing,setPlaying]=useState(false),[error,setError]=useState(''),[rate,setRate]=useState(prior?.rate??.9);
 useEffect(()=>{onDraft?.({kind:'objective',picked,heard,transcript,rate})},[picked,heard,transcript,rate,onDraft]);
 const token=useRef<number|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),lock=useRef(false);
 const clear=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;};
 const stop=()=>{clear();if(token.current!==null&&isAudioGenerationCurrent(token.current))cancelSpeech();token.current=null;};
 useEffect(()=>()=>stop(),[]);
 const cancel=()=>{stop();setPlaying(false);};
 const play=()=>{
  cancel();setPlaying(true);setError('');let started=false;
  const finish=()=>{clear();setPlaying(false);token.current=null;};
  token.current=speakJapaneseSentence(task.text,rate,()=>{started=true;},()=>{finish();if(started)setHeard(true);else setError(l('Playback did not start.','재생이 시작되지 않았습니다.','Wiedergabe nicht gestartet.'));},msg=>{finish();setError(msg);},voice,lang);
  timer.current=setTimeout(()=>{cancel();setError(l('Playback timed out.','재생 시간 초과.','Zeitüberschreitung.'));},45000);
 };
 const ready=step!=='listening'||heard||transcript;
 const order=getOptionPermutation(seed,item.id+':'+step,task.options.length);
 return <div className="space-y-3" data-testid={'journey-'+step}>
  {step==='listening'&&<div className="flex flex-wrap gap-2">
   <button style={accent} className={button} disabled={playing} onClick={play}><Volume2 size={17}/>{l('Listen','듣기','Anhören')}</button>
   {playing&&<button style={paper} className={button} onClick={cancel}><Square size={16}/>{l('Stop','중지','Stopp')}</button>}
   {[.7,.9,1].map(n=><button key={n} style={rate===n?accent:paper} className={button} aria-pressed={rate===n} disabled={playing} onClick={()=>setRate(n)}>{n.toFixed(1)}×</button>)}
   {!transcript&&picked===null&&<button style={paper} className={button} disabled={playing} onClick={()=>setTranscript(true)}>{l('Show transcript (supported)','대본 보기 (도움)','Transkript zeigen (unterstützt)')}</button>}
  </div>}
  {error&&<p role="status">{error} {l('Use the transcript if Japanese audio is unavailable.','일본어 음성이 없다면 대본을 사용하세요.','Nutze das Transkript, wenn kein japanisches Audio verfügbar ist.')}</p>}
  {(step!=='listening'||transcript||picked!==null)&&<p lang="ja" className="font-jp text-xl leading-relaxed rounded-xl border p-4" style={paper}>{step==='vocabulary'&&picked!==null?task.text.replace('［　］',task.options[0].en):task.text}</p>}
  <p className="font-semibold">{step==='vocabulary'?l('Choose the word that fits.','빈칸에 알맞은 단어를 고르세요.','Wähle das passende Wort.'):'question' in task?task.question[lang]:''}</p>
  {!ready&&<p className="text-sm">{l('Finish listening or use the supported transcript first.','듣기를 완료하거나 도움 대본을 먼저 사용하세요.','Höre zuerst vollständig zu oder nutze das Transkript.')}</p>}
  {ready&&<div className="grid gap-2">{order.map(n=><button key={n} className="min-h-12 text-left rounded-xl border p-3 disabled:opacity-100" style={picked!==null&&n===0?{...paper,borderColor:'#16a34a'}:picked===n?{...paper,borderColor:'#dc2626'}:paper} disabled={playing||picked!==null} lang={step==='vocabulary'?'ja':lang} onClick={()=>setPicked(old=>old===null?n:old)}>{task.options[n][lang]}</button>)}</div>}
  {picked!==null&&<div className="rounded-xl border p-4 space-y-2" style={paper} aria-live="polite">
    <h4 className="font-semibold">{picked===0?l('Correct','정답','Richtig'):l('Correct answer','정답 확인','Richtige Antwort')}</h4><p>{task.options[0][lang]}</p>
    {'explanation' in task&&<p>{task.explanation[lang]}</p>}
    <button className={button} style={accent} disabled={playing} onClick={()=>{if(lock.current)return;lock.current=true;onDone({step,outcome:picked===0?'correct':'incorrect',assisted:step==='listening'&&(transcript||!heard)});}}>{l('Continue','계속','Weiter')}<ArrowRight size={16}/></button>
  </div>}
 </div>;
}
function JourneyRecovery({appState,lang,level,onRecord,item,step}:Omit<Props,'mode'>&{item:Journey;step:'reading'|'listening'|'vocabulary'}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de),[seed,setSeed]=useState(()=>createAttemptSeed('journey-retry')),[result,setResult]=useState<JourneyOutcome|null>(null);
 const finish=(r:JourneyOutcome)=>{onRecord?.({id:seed+':'+item.id+':'+step,itemId:item.id+':'+step,level,format:('journey_'+step) as PracticeActivityRecord['format'],completedAt:new Date().toISOString(),totalItems:1,outcomes:{[r.outcome]:1},assistedCount:Number(r.assisted)});setResult(r);};
 return <section className={panel} style={card}><h2 className="text-xl font-bold">{l('Integrated journey · targeted retry','통합 상황 · 오답 다시 풀기','Integrierte Situation · gezielte Wiederholung')}</h2><p>{item.title[lang]}</p>{result?<div className="space-y-3"><p role="status">{result.outcome==='correct'&&!result.assisted?l('Independent correct · saved','독립 정답 · 저장됨','Selbstständig richtig · gespeichert'):result.assisted?l('Supported attempt · saved; does not clear an independent miss','도움 응답 · 저장됨; 독립 오답 유지','Unterstützter Versuch · gespeichert; selbstständiger Fehler bleibt'):l('Incorrect · saved','오답 · 저장됨','Falsch · gespeichert')}</p><button className={button} style={paper} onClick={()=>{setSeed(createAttemptSeed('journey-retry'));setResult(null)}}>{l('Retry','다시 풀기','Wiederholen')}</button></div>:<Objective key={seed} item={item} step={step} lang={lang} seed={seed} voice={appState.settings.preferredVoiceURI} onDone={finish}/>}<button className={button} style={paper} onClick={()=>window.japaneseNavigate('/?module=bunshou&section=practice&tab=journey&level='+level+'&journeyItem='+item.id)}>{l('Open full journey','전체 상황 열기','Ganze Situation öffnen')}</button></section>;
}
export function TransferJourneyStudio(props:Props){
 const q=new URLSearchParams(location.search),step=q.get('journeyStep'),item=journeyBank.find(i=>i.id===q.get('journeyItem')&&i.level===props.level);
 if(props.mode==='journey'&&item&&(step==='reading'||step==='listening'||step==='vocabulary'))return <JourneyRecovery {...props} item={item} step={step}/>;
 return <FullTransferJourneyStudio {...props}/>;
}
function FullTransferJourneyStudio({appState,lang,level,onRecord,mode,onSave,onClear}:Props){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de),history=appState.practiceHistory??[];
 const transferItems=transferBank.filter(x=>x.level===level),journeyItems=journeyBank.filter(x=>x.level===level);
 const historyFor=(id:string)=>history.filter(r=>r.format==='grammar_transfer'&&r.itemId===id&&r.outcomes.self_assessed===1).sort((a,b)=>b.completedAt.localeCompare(a.completedAt));
 const recent=recentTransferTarget(history);
 const ordered=()=>[...transferItems].sort((a,b)=>Number(!!historyFor(a.id).length)-Number(!!historyFor(b.id).length)||(recent.get(b.targetId)??'').localeCompare(recent.get(a.targetId)??'')||(historyFor(a.id)[0]?.completedAt??'').localeCompare(historyFor(b.id)[0]?.completedAt??'')||a.id.localeCompare(b.id));
 const q=new URLSearchParams(location.search),checkpointId='active-'+mode+'-'+level;
 const requested=q.get(mode==='transfer'?'transferItem':'journeyItem');
 const [prior]=useState(()=>{
  const state=(appState.sessionCheckpoints?.[checkpointId] as ResumableSessionCheckpoint|undefined)?.transferJourneyState as JourneyDraft|undefined,items=mode==='transfer'?transferItems:journeyItems;
  if(!state||!items.some(i=>i.id===state.selected)||requested&&requested!==state.selected||typeof state.seed!=='string'||state.seed.length>200||!Array.isArray(state.results)||state.results.length>=journeySteps.length||mode==='transfer'&&state.results.length||!state.results.every((r,i)=>r.step===journeySteps[i]&&['correct','incorrect','self_assessed'].includes(r.outcome)&&typeof r.assisted==='boolean')||history.some(r=>r.id.startsWith(state.seed+':'+state.selected+':')||r.id===state.seed+':'+state.selected))return undefined;
  const d=state.draft;
  let draft:ActivityDraft|null=null;
  if(d?.kind==='produce')draft={kind:'produce',draft:typeof d.draft==='string'?d.draft.slice(0,2000):'',showHint:d.showHint===true,revealed:d.revealed===true,spoken:d.spoken===true};
  if(d?.kind==='objective')draft={kind:'objective',picked:Number.isInteger(d.picked)&&Number(d.picked)>=0&&Number(d.picked)<4?d.picked:null,heard:d.heard===true,transcript:d.transcript===true,rate:[.7,.9,1].includes(d.rate)?d.rate:.9};
  return {...state,draft};
 });
 const [selected,setSelected]=useState(()=>prior?.selected??(mode==='transfer'?(transferItems.find(i=>i.id===requested)??ordered()[0]).id:(journeyItems.find(i=>i.id===requested)??journeyItems[0]).id));
 const [seed,setSeed]=useState(()=>prior?.seed??createAttemptSeed(mode)),[results,setResults]=useState<JourneyOutcome[]>(prior?.results??[]),[done,setDone]=useState(false);
 const [activityDraft,setActivityDraft]=useState<ActivityDraft|null>(prior?.draft??null);
 useEffect(()=>{
  if(done)return;
  const d=activityDraft,meaningful=results.length>0||(d?.kind==='produce'&&(d.draft||d.showHint||d.revealed||d.spoken))||(d?.kind==='objective'&&(d.picked!==null||d.heard||d.transcript));
  if(!meaningful){onClear?.(checkpointId);return;}
  onSave?.({id:checkpointId,kind:'grammar_practice',level,updatedAt:new Date().toISOString(),titleEn:mode==='transfer'?'Grammar transfer':'Integrated journey',titleKo:mode==='transfer'?'문법 전이 연습':'통합 상황 연습',titleDe:mode==='transfer'?'Grammatiktransfer':'Integrierte Situation',currentIndex:results.length,completedCount:results.length,transferJourneyState:{selected,seed,results,draft:activityDraft}});
 },[selected,seed,results,activityDraft,done,onSave]);
 const [savedAssisted,setSavedAssisted]=useState(false);
 const lock=useRef(false);
 const reset=(id=selected)=>{setSelected(id);setSeed(createAttemptSeed(mode));setResults([]);setActivityDraft(null);setDone(false);setSavedAssisted(false);lock.current=false;onClear?.(checkpointId);};
 const tf=transferItems.find(i=>i.id===selected)??ordered()[0],journey=journeyItems.find(i=>i.id===selected)??journeyItems[0];
 const activeStep=journeySteps[results.length];
 const stepNames:Record<JourneyStep,string>={reading:l('Reading','읽기','Lesen'),listening:l('Listening','듣기','Hören'),vocabulary:l('Vocabulary','어휘','Wortschatz'),writing:l('Writing','쓰기','Schreiben'),speaking:l('Speaking','말하기','Sprechen')};
 const finishTransfer=(assisted:boolean)=>{if(lock.current)return;lock.current=true;onRecord?.({id:seed+':'+tf.id,format:'grammar_transfer',completedAt:new Date().toISOString(),level,itemId:tf.id,targetIds:[tf.targetId],totalItems:1,outcomes:{self_assessed:1},assistedCount:Number(assisted)});setSavedAssisted(assisted);setDone(true);onClear?.(checkpointId);};
 const advance=(result:JourneyOutcome)=>{if(result.step!==activeStep||lock.current)return;const next=[...results,result];setResults(next);setActivityDraft(null);if(next.length===journeySteps.length){lock.current=true;for(const record of journeyRecords(journey.id,seed,level,next,new Date().toISOString()))onRecord?.(record);setDone(true);onClear?.(checkpointId);}};
 const items=mode==='transfer'?transferItems:journeyItems;
 const completed=items.filter(i=>mode==='transfer'?historyFor(i.id).length:journeyCompletion(history,i.id)).length;
 return <section className={panel} style={card} data-testid={mode==='transfer'?'grammar-transfer-r107':'integrated-journey-r108'}>
  <h2 className="text-2xl font-bold">{mode==='transfer'?l('Grammar transfer','문법 전이 연습','Grammatiktransfer'):l('Integrated journeys','통합 상황 연습','Integrierte Situationen')}</h2>
  <p className="text-sm">{level} · {completed}/{items.length} {l('completed','완료','abgeschlossen')}</p>
  <label className="block font-semibold text-sm">{l('Situation','상황','Situation')}<select className="mt-2 w-full min-h-11 rounded-xl border px-3" style={paper} value={selected} onChange={e=>reset(e.target.value)}>{items.map(i=><option key={i.id} value={i.id}>{i.title[lang]}</option>)}</select></label>
  {done?<div className="rounded-xl border p-4 space-y-3" style={paper} data-testid="transfer-journey-summary">
   <h3 className="text-lg font-semibold">{l('Practice saved','연습 저장됨','Übung gespeichert')}</h3>
   {mode==='transfer'?<p>{savedAssisted?l('Self-reviewed with grammar hint','문법 힌트 사용 후 자기 검토','Selbstprüfung mit Grammatikhilfe'):l('Self-reviewed without a grammar hint','문법 힌트 없이 자기 검토','Selbstprüfung ohne Grammatikhilfe')}</p>:<><p>{results.filter(x=>x.outcome==='correct').length}/3 {l('objective answers correct','객관식 정답','objektive Antworten richtig')} · 2 {l('responses self-reviewed','응답 자기 검토','Antworten selbst geprüft')}</p><p>{results.filter(x=>x.assisted).length} {l('supported activities','도움 받은 활동','unterstützte Aktivitäten')}</p></>}
   <button className={button} style={accent} onClick={()=>reset(mode==='transfer'?(ordered().find(x=>x.id!==tf.id)??tf).id:journey.id)}>{mode==='transfer'?l('Next situation','다음 상황','Nächste Situation'):l('Repeat journey','상황 다시 연습','Situation wiederholen')}</button>
  </div>:mode==='transfer'?<Produce key={seed} task={tf} lang={lang} hint={transferTargetById.get(tf.targetId)?.form} initial={activityDraft} onDraft={setActivityDraft} onDone={finishTransfer}/>:<div className="space-y-4">
   <p>{journey.context[lang]}</p>
   <ol className="flex flex-wrap gap-2 text-sm" aria-label={l('Journey stages','상황 단계','Situationsschritte')}>{journeySteps.map((s,i)=><li key={s} className="rounded-lg border px-3 py-2" style={s===activeStep?accent:paper} aria-current={s===activeStep?'step':undefined}>{i+1}. {stepNames[s]}{i<results.length?' ✓':''}</li>)}</ol>
   {results.length>0&&<details className="rounded-xl border p-3" style={paper}><summary>{l('Revisit written notice','안내문 다시 보기','Hinweis erneut lesen')}</summary><p lang="ja" className="font-jp mt-2">{journey.reading.text}</p></details>}
   {activeStep==='reading'||activeStep==='listening'||activeStep==='vocabulary'?<Objective key={seed+':'+activeStep} item={journey} step={activeStep} lang={lang} seed={seed} voice={appState.settings.preferredVoiceURI} initial={activityDraft} onDraft={setActivityDraft} onDone={advance}/>:activeStep&&<Produce key={seed+':'+activeStep} task={journey[activeStep]} lang={lang} speaking={activeStep==='speaking'} initial={activityDraft} onDraft={setActivityDraft} onDone={assisted=>advance({step:activeStep,outcome:'self_assessed',assisted})}/>}
  </div>}
  {!done&&<details className="text-sm"><summary>{l('Restart activity','연습 다시 시작','Übung neu starten')}</summary><p className="my-2">{l('Restart discards this unfinished draft.','다시 시작하면 미완성 초안이 삭제됩니다.','Neustart verwirft diesen offenen Entwurf.')}</p><button className={button} style={paper} onClick={()=>reset()}>{l('Restart','다시 시작','Neu starten')}</button></details>}
 </section>
}
