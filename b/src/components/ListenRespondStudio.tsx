import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,CheckCircle2,Eye,RotateCcw,Volume2,Square} from 'lucide-react';
import type {LevelId,PersistedAppState,PracticeActivityRecord,UiLanguage} from '../types/curriculum';
import {conversationTurns,responseBank,responseById,responseFormat,scenarioHistory,type ResponseMode,type TurnKey,type HeardTurn} from '../data/listenRespondBank';
import {createAttemptSeed} from '../utils/optionPermutation';
import {speakJapaneseSentence,cancelSpeech,isAudioGenerationCurrent} from '../utils/audio';
import {t3} from '../utils/i18n';
import {JapaneseTextarea} from './JapaneseInput';

const card='rounded-2xl border p-4 sm:p-6 space-y-4';
const button='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-45';
const neutral={background:'var(--paper)',color:'var(--ink)',borderColor:'var(--stroke)'};
const surface={background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'};
const strong={background:'var(--appearance-accent)',color:'var(--appearance-button-ink)',borderColor:'var(--appearance-accent)'};
type Props={appState:PersistedAppState;lang:UiLanguage;level:LevelId;onRecord?:(r:PracticeActivityRecord)=>void};
type Session={seed:string;scenarioId:string;turns:TurnKey[];index:number;assisted:number};
type Completion={id:string;turns:number;assisted:number};
function buildSession(id:string,mode:ResponseMode,history:PracticeActivityRecord[]):Session{
 const seed=createAttemptSeed('listen-respond');
 return {seed,scenarioId:id,turns:conversationTurns(seed,id,history,mode),index:0,assisted:0};
}

function HeardResponse({turn,lang,voice,clarification,step,total,onReviewed,onAbandon}:{
 turn:HeardTurn;
 lang:UiLanguage;voice?:string;clarification:boolean;step:number;total:number;onReviewed:(assisted:boolean)=>void;onAbandon:()=>void;
}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const [rate,setRate]=useState(0.9);
 const [playing,setPlaying]=useState(false);
 const [heard,setHeard]=useState(false);
 const [transcript,setTranscript]=useState(false);
 const [repair,setRepair]=useState(false);
 const [repairHeard,setRepairHeard]=useState(false);
 const [model,setModel]=useState(false);
 const [draft,setDraft]=useState('');
 const [error,setError]=useState('');
 const [attempt,setAttempt]=useState<'spoken'|'typed'|null>(null);
 const token=useRef<number|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),finished=useRef(false);
 const clear=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;};
 const cancel=()=>{clear();if(token.current!==null&&isAudioGenerationCurrent(token.current))cancelSpeech();token.current=null;};
 useEffect(()=>()=>cancel(),[]);
 const stop=()=>{cancel();setPlaying(false);};
 const play=(text:string,target:'prompt'|'repair'|'model')=>{
  stop();setError('');setPlaying(true);
  let started=false;
  const finish=()=>{clear();token.current=null;setPlaying(false);};
  token.current=speakJapaneseSentence(text,rate,()=>{started=true;},()=>{
   finish();
   if(started){if(target==='prompt')setHeard(true);if(target==='repair')setRepairHeard(true);}
   else setError(l('Playback did not start. Try again or use the transcript.','재생되지 않았습니다. 다시 시도하거나 대본을 사용하세요.','Wiedergabe nicht gestartet. Erneut versuchen oder Transkript verwenden.'));
  },msg=>{finish();setError(msg);},voice,lang);
  timer.current=setTimeout(()=>{stop();setError(l('Playback timed out. Try again or use the transcript.','재생 시간이 초과되었습니다. 다시 시도하거나 대본을 사용하세요.','Zeitüberschreitung. Erneut versuchen oder Transkript verwenden.'));},35000);
 };
 const available=transcript||heard||repairHeard;
 const assisted=transcript||repair||!heard;
 const reveal=(kind:'spoken'|'typed')=>{
  if(!available||playing||model||(kind==='typed'&&!draft.trim()))return;
  setAttempt(kind);setModel(true);stop();
 };
 return <div className="space-y-4" data-testid="heard-response-turn">
  <div className="flex flex-wrap items-center justify-between gap-2">
   <h3 className="font-semibold text-lg">{l('Listen to your partner','상대 말 듣기','Gesprächspartner anhören')} · {step}/{total}</h3>
   <span className="text-sm" style={{color:'var(--muted)'}}>{heard?l('Audio heard','음성 재생 완료','Audio gehört'):l('Audio not yet completed','아직 음성 재생 미완료','Audio noch nicht vollständig gehört')}</span>
  </div>
  <div className="rounded-xl border p-4 space-y-3" style={neutral}>
   <div className="flex flex-wrap gap-2 items-center">
    <button type="button" className={button} style={strong} disabled={playing} onClick={()=>play(turn.prompt,'prompt')}><Volume2 size={18}/>{l(heard?'Replay question':'Listen to question',heard?'질문 다시 듣기':'질문 듣기',heard?'Frage erneut anhören':'Frage anhören')}</button>
    {playing&&<button type="button" className={button} style={surface} onClick={stop}><Square size={17}/>{l('Stop','중지','Stopp')}</button>}
    {[0.7,0.9,1.0].map(n=><button type="button" key={n} className={button} aria-pressed={rate===n} disabled={playing} style={rate===n?strong:surface} onClick={()=>setRate(n)}>{n.toFixed(1)}×</button>)}
   </div>
   {!model&&clarification&&!repair&&<button type="button" className={button} style={surface} disabled={playing} onClick={()=>setRepair(true)}>{l('Ask for clarification','다시 설명 요청','Um Klarstellung bitten')}</button>}
   {repair&&<div className="border rounded-xl p-3 space-y-2" style={surface}>
    <p className="text-sm">{l('Say a clarification request before listening to the rephrased question. This turn will count as supported practice.','다시 설명해 달라고 말한 뒤 바뀐 질문을 들으세요. 이 턴은 도움을 받은 연습으로 기록됩니다.','Bitte zuerst um Klarstellung und höre dann die umformulierte Frage. Dieser Zug zählt als unterstützte Übung.')}</p>
    <p lang="ja" className="font-jp text-lg">すみません、もう少し簡単に言ってもらえますか。</p>
    <button type="button" style={neutral} className={button} disabled={playing} onClick={()=>play(turn.rephrase,'repair')}><Volume2 size={17}/>{l(repairHeard?'Replay rephrased question':'Hear rephrased question',repairHeard?'다시 설명 듣기':'바뀐 질문 듣기',repairHeard?'Umformulierte Frage erneut anhören':'Umformulierte Frage anhören')}</button>
   </div>}
   {!model&&!transcript&&<button type="button" style={surface} className={button} disabled={playing} onClick={()=>setTranscript(true)}><Eye size={17}/>{l('Show transcript (supported)','대본 보기 (도움)','Transkript zeigen (unterstützt)')}</button>}
   {(transcript||model)&&<div className="rounded-lg border p-3 space-y-2" style={surface}><p className="text-sm font-semibold">{l('Partner’s question','상대 질문','Frage des Partners')}</p><p lang="ja" className="font-jp text-lg">{turn.prompt}</p>{repair&&<p lang="ja" className="font-jp text-lg">{turn.rephrase}</p>}</div>}
   {error&&<p role="status" className="text-sm">{error} {l('You can continue using the transcript as supported practice.','대본을 이용해 도움 연습으로 계속할 수 있습니다.','Du kannst mit dem Transkript als unterstützte Übung fortfahren.')}</p>}
  </div>
  {!model?<div className="rounded-xl border p-4 space-y-3" style={surface}>
   <h3 className="text-lg font-semibold">{l('Respond in Japanese','일본어로 응답','Auf Japanisch antworten')}</h3>
   {!available?<p className="text-sm" style={{color:'var(--muted)'}}>{l('Finish listening or choose the supported transcript route before responding.','듣기를 완료하거나 도움 대본을 선택한 뒤 응답하세요.','Höre vollständig zu oder nutze das unterstützende Transkript, bevor du antwortest.')}</p>:<>
    <p className="text-sm">{l('Say your answer aloud, or type it without seeing the model.','예시를 보지 않고 직접 말하거나 입력하세요.','Sprich laut oder schreibe deine Antwort, ohne das Modell zu sehen.')}</p>
    <button type="button" className={button} style={strong} disabled={playing} onClick={()=>reveal('spoken')}>{l('I answered aloud · compare','말로 답함 · 비교','Laut geantwortet · vergleichen')}</button>
    <label className="block text-sm font-semibold">{l('Or write your response','또는 답변 작성','Oder Antwort schreiben')}<JapaneseTextarea value={draft} onValueChange={setDraft} className="mt-2 w-full min-h-24 rounded-xl border p-3 font-jp text-base" style={neutral} maxLength={1500}/></label>
    <button type="button" className={button} style={neutral} disabled={playing||!draft.trim()} onClick={()=>reveal('typed')}>{l('Compare written response','작성한 응답 비교','Geschriebene Antwort vergleichen')}</button>
   </>}
  </div>:<div className="rounded-xl border p-4 space-y-3" style={neutral} data-testid="heard-response-feedback">
   {attempt==='typed'&&<div><p className="font-semibold text-sm">{l('Your response','내 응답','Deine Antwort')}</p><p lang="ja" className="font-jp text-lg whitespace-pre-wrap">{draft}</p></div>}
   <h4 className="font-semibold">{l('Example response','예시 응답','Beispielantwort')}</h4>
   <p lang="ja" className="font-jp text-xl">{turn.model}</p>
   <button type="button" className={button} style={surface} disabled={playing} onClick={()=>play(turn.model,'model')}><Volume2 size={17}/>{l('Listen to example','예시 듣기','Beispiel anhören')}</button>
   <h4 className="font-semibold">{l('Self-review criteria','자기 검토 기준','Kriterien zur Selbstprüfung')}</h4>
   <p className="text-base">{turn.criteria[lang]}</p>
   <p className="text-sm" style={{color:'var(--muted)'}}>{l('Other natural responses may be valid. This is self-review, not automatic speaking or writing assessment.','다른 자연스러운 응답도 가능합니다. 자동 말하기·쓰기 평가가 아닌 자기 검토입니다.','Andere natürliche Antworten können passen. Dies ist Selbstprüfung, keine automatische Sprech- oder Schreibbewertung.')}</p>
   <button type="button" className={button} style={strong} disabled={playing} onClick={()=>{if(finished.current)return;finished.current=true;stop();onReviewed(assisted);}}><CheckCircle2 size={17}/>{step===total?l('Finish self-review','자기 검토 완료','Selbstprüfung abschließen'):l('Continue conversation','대화 계속','Gespräch fortsetzen')}<ArrowRight size={16}/></button>
  </div>}
  <button type="button" className={button} style={neutral} onClick={()=>{stop();onAbandon();}}>{l('Next situation without saving this round','이 연습 기록 없이 다음 상황','Nächste Situation ohne Speichern dieser Runde')}</button>
 </div>;
}

export function ListenRespondStudio({appState,lang,level,onRecord}:Props){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const query=new URLSearchParams(location.search);
 const history=appState.practiceHistory??[],items=responseBank.filter(s=>s.level===level);
 const [mode,setMode]=useState<ResponseMode>(()=>query.get('responseMode')==='conversation'?'conversation':'listen');
 const first=(m:ResponseMode)=>items.find(i=>i.id===query.get('responseItem'))??items.find(i=>!scenarioHistory(history,i.id,m).length)??items[0];
 const [session,setSession]=useState(()=>buildSession(first(mode).id,mode,history));
 const [completion,setCompletion]=useState<Completion|null>(null);
 const item=responseById.get(session.scenarioId)!;
 const completed=items.filter(s=>scenarioHistory(history,s.id,mode).length).length;
 const choose=(id:string,m=mode)=>{setMode(m);setSession(buildSession(id,m,history));setCompletion(null);};
 const next=()=>{
  const other=items.filter(i=>i.id!==item.id);
  const s=other.find(i=>!scenarioHistory(history,i.id,mode).length)??other[0]??item;choose(s.id);
 };
 const review=(assisted:boolean)=>{
  const supported=session.assisted+Number(assisted);
  if(session.index+1<session.turns.length){setSession(s=>({...s,index:s.index+1,assisted:supported}));return;}
  const total=session.turns.length;
  onRecord?.({id:session.seed+':'+item.id,format:responseFormat(mode),completedAt:new Date().toISOString(),level,itemId:mode==='conversation'?item.id+':'+session.turns[1]:item.id,outcomes:{self_assessed:total},assistedCount:supported,totalItems:total});
  setCompletion({id:item.id,turns:total,assisted:supported});
 };
 return <section className={card} style={surface} data-testid="listen-respond-r104">
  <h2 className="text-2xl font-bold">{l('Listen & Respond','듣고 응답하기','Hören & Antworten')}</h2>
  <div className="flex flex-wrap gap-2">
   {(['listen','conversation'] as const).map(m=><button key={m} type="button" className={button} aria-pressed={m===mode} style={m===mode?strong:neutral} onClick={()=>choose(first(m).id,m)}>{m==='listen'?l('Single response','한 번 응답','Einzelantwort'):l('Spontaneous conversation','즉흥 대화','Spontanes Gespräch')}</button>)}
  </div>
  <p className="text-sm" style={{color:'var(--muted)'}}>{level} · {completed}/{items.length} {l('situations self-reviewed','상황 자기 검토 완료','Situationen selbst geprüft')} · {l('Device Japanese voice; scripted conversation, not AI speech recognition.','기기 일본어 음성·스크립트 대화이며 AI 음성 인식은 아닙니다.','Japanische Gerätestimme; vorgefertigter Dialog, keine KI-Spracherkennung.')}</p>
  <label className="block text-sm font-semibold">{l('Situation','상황','Situation')}<select className="mt-2 w-full min-h-11 rounded-xl border px-3 py-2" style={neutral} value={item.id} onChange={e=>choose(e.target.value)}>{items.map(i=><option key={i.id} value={i.id}>{i.title[lang]}{scenarioHistory(history,i.id,mode).length?' ✓':''}</option>)}</select></label>
  <p className="text-base">{item.context[lang]}</p>
  {completion?<div className="rounded-xl border p-4 space-y-3" style={neutral} data-testid="heard-response-summary">
    <h3 className="text-lg font-semibold">{l('Self-review saved','자기 검토 저장됨','Selbstprüfung gespeichert')}</h3>
    <p>{completion.turns} {l('responses reviewed','응답 검토','Antworten geprüft')} · {completion.assisted} {l('supported','도움 사용','unterstützt')}</p>
    <button type="button" className={button} style={strong} onClick={next}>{l('Next situation','다음 상황','Nächste Situation')}<ArrowRight size={16}/></button>
    <button type="button" className={button} style={neutral} onClick={()=>choose(item.id)}><RotateCcw size={16}/>{l('Practice again','다시 연습','Erneut üben')}</button>
  </div>:<HeardResponse key={session.seed+':'+session.index} turn={item.turns[session.turns[session.index]]} lang={lang} voice={appState.settings.preferredVoiceURI} clarification={mode==='conversation'} step={session.index+1} total={session.turns.length} onReviewed={review} onAbandon={next}/>}
 </section>;
}
