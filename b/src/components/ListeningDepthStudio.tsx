import React,{useEffect,useRef,useState} from 'react';
import {Headphones,Volume2,Square,ArrowRight} from 'lucide-react';
import {depthBank,depthByQuestion,depthCompletion,depthRecords,type DepthAnswer,type DepthSkill} from '../data/listeningDepthR112';
import {ALL_LEVELS,type LevelId,type PersistedAppState,type PracticeActivityRecord,type UiLanguage} from '../types/curriculum';
import {playListening,findListeningPack,recordingAvailable} from '../utils/nativeListening';
import {getOptionPermutation,createAttemptSeed} from '../utils/optionPermutation';
import {t3} from '../utils/i18n';
import {readListeningDraft,saveListeningDraft} from '../utils/listeningDraft';
const panel='rounded-2xl border p-4 sm:p-6 space-y-4',btn='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-45';
const card={background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'},paper={...card,background:'var(--paper)'},accent={background:'var(--appearance-accent)',color:'var(--appearance-button-ink)',borderColor:'var(--appearance-accent)'};
const names:Record<DepthSkill,[string,string,string]>={detail:['Key detail','세부 정보','Einzelinformation'],sequence:['Sequence','순서','Reihenfolge'],main:['Main idea','핵심 내용','Kernaussage'],intent:['Speaker intention','화자 의도','Sprecherabsicht'],action:['Next action','다음 행동','Nächster Schritt'],inference:['Inference','추론','Schlussfolgerung']};
const base='/?module=bunshou&section=reading&lab=1&depth=1';
export function ListeningDepthStudio({appState,lang,level,onRecord}:{appState:PersistedAppState;lang:UiLanguage;level:LevelId;onRecord?:(r:PracticeActivityRecord)=>void}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de),name=(s:DepthSkill)=>l(...names[s]),params=new URLSearchParams(location.search);
 const requested=depthByQuestion.get(params.get('depthQuestion')??''),initial=requested?.scenario??depthBank.find(s=>s.id===params.get('depthItem'))??depthBank.find(s=>s.level===params.get('level'))??depthBank.find(s=>s.level===level)??depthBank[0];
 const draftKey=useRef('depth:'+(requested?.question.id??params.get('depthItem')??params.get('level')??level)).current;
 const [prior]=useState(()=>{const d=readListeningDraft<{scenarioId:string;focus:boolean;active:boolean;seed:string;answers:DepthAnswer[];selected:number|null;heard:boolean;transcript:boolean;rate:number;plays:number;notes:string}>(draftKey);const sc=depthBank.find(x=>x.id===d?.scenarioId);if(!d||!sc||typeof d.seed!=='string'||!Array.isArray(d.answers)||d.focus&&(!requested||requested.scenario.id!==sc.id))return undefined;const qs=d.focus&&requested?[requested.question]:sc.questions;return d.answers.length<=qs.length&&d.answers.every((a,i)=>a.id===qs[i].id&&Number.isInteger(a.selected)&&a.selected>=0&&a.selected<qs[i].options.length&&typeof a.assisted==='boolean')&&(d.selected===null||Number.isInteger(d.selected)&&d.selected>=0&&d.selected<(qs[d.answers.length]?.options.length??0))?d:undefined});
 const [scenario,setScenario]=useState(()=>depthBank.find(s=>s.id===prior?.scenarioId)??initial),[focus,setFocus]=useState(prior?.focus??!!requested),[active,setActive]=useState(prior?.active??!!requested),[seed,setSeed]=useState(()=>prior?.seed??createAttemptSeed(requested?'depth-retry':'depth-full')),[answers,setAnswers]=useState<DepthAnswer[]>(prior?.answers??[]),[selected,setSelected]=useState<number|null>(prior?.selected??null);
 const [heard,setHeard]=useState(Boolean(prior?.heard)),[transcript,setTranscript]=useState(Boolean(prior?.transcript)),[playing,setPlaying]=useState(false),[notice,setNotice]=useState(''),[rate,setRate]=useState([.75,.9,1].includes(prior?.rate??0)?prior!.rate:1),[plays,setPlays]=useState(prior?.plays??0),[notes,setNotes]=useState(prior?.notes??'');
 useEffect(()=>saveListeningDraft(draftKey,{scenarioId:scenario.id,focus,active,seed,answers,selected,heard,transcript,rate,plays,notes}),[draftKey,scenario.id,focus,active,seed,answers,selected,heard,transcript,rate,plays,notes]);
 const playback=useRef<(()=>void)|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),generation=useRef(0),locked=useRef(false);
 const questions=focus&&requested&&requested.scenario.id===scenario.id?[requested.question]:scenario.questions,current=questions[answers.length],done=answers.length===questions.length,ready=heard||transcript;
 const clear=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;};
 const [source,setSource]=useState<'device'|'recording'>('device');
 useEffect(()=>{let active=true;setSource('device');const pack=findListeningPack(scenario.id);if(pack)void recordingAvailable(pack,scenario.script).then(ok=>{if(active&&ok)setSource('recording')});return()=>{active=false}},[scenario.id]);
 const stop=()=>{generation.current++;clear();playback.current?.();playback.current=null;};
 useEffect(()=>()=>stop(),[]);
 const cancel=()=>{stop();setPlaying(false)};
 const play=(turn?:number)=>{
  const whole=turn===undefined,text=whole?scenario.script:scenario.script.split('\n')[turn!];
  cancel();setNotice('');
  const gen=generation.current;let started=false;setPlaying(true);
  const finish=()=>{clear();setPlaying(false);playback.current=null};
  playback.current=playListening(scenario.id,scenario.script,turn,rate,lang,appState.settings.preferredVoiceURI,()=>{if(gen===generation.current)started=true},()=>{if(gen!==generation.current)return;finish();if(started&&whole){setHeard(true);setPlays(n=>n+1)}else if(!started)setNotice(l('Playback was not confirmed.','재생이 확인되지 않았습니다.','Wiedergabe nicht bestätigt.'))},msg=>{if(gen===generation.current){finish();setNotice(msg)}},setSource);
  timer.current=setTimeout(()=>{if(gen===generation.current){cancel();setNotice(l('Playback timed out.','재생 시간 초과.','Zeitüberschreitung.'))}},Math.max(45000,text.length*700));
 };
 const reset=(s=scenario,retry=false,start=true)=>{cancel();setScenario(s);setFocus(retry&&!!requested);setActive(start);setSeed(createAttemptSeed(retry?'depth-retry':'depth-full'));setAnswers([]);setSelected(null);setHeard(false);setTranscript(false);setPlays(0);setNotes('');setNotice('');locked.current=false;};
 const submit=()=>{if(!current||selected===null||!ready||playing||locked.current)return;locked.current=true;const a=[...answers,{id:current.id,selected,assisted:transcript}];setAnswers(a);setSelected(null);if(a.length===questions.length){for(const r of depthRecords(scenario,questions,a,seed,new Date().toISOString()))onRecord?.(r);}else queueMicrotask(()=>{locked.current=false});};
 const history=appState.practiceHistory??[],completed=depthBank.filter(s=>depthCompletion(history,s)).length,last=depthCompletion(history,scenario);
 const next=depthBank[depthBank.indexOf(scenario)+1];
 return <section className={panel} style={card} data-testid="listening-depth-r112">
  <h2 className="text-2xl font-bold flex gap-2 items-center"><Headphones size={23}/>{focus?l('Listening · targeted retry','듣기 · 오답 다시 풀기','Hören · gezielte Wiederholung'):l('Listening depth','심화 듣기','Vertieftes Hörverstehen')}</h2>
  <p className="font-semibold">{scenario.level} · {scenario.title[lang]}</p>
  {!active?<div className="space-y-3">
    <p>{completed}/{depthBank.length} {l('completed in retained history','보관된 기록에서 완료','im gespeicherten Verlauf abgeschlossen')}</p>
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">{ALL_LEVELS.map(lvl=>{const s=depthBank.find(v=>v.level===lvl);return s&&<button className={btn} style={s.id===scenario.id?accent:paper} key={lvl} aria-pressed={s.id===scenario.id} onClick={()=>reset(s,false,false)}>{lvl}{depthCompletion(history,s)?' ✓':''}</button>})}</div>
    <p>{l('Listen to one complete dialogue or passage, then answer three questions from memory. Replay if needed; the model transcript and explanations appear at the end.','대화나 지문을 끝까지 듣고 기억으로 세 문항에 답하세요. 필요하면 다시 듣고, 대본과 해설은 마지막에 확인하세요.','Höre einen ganzen Dialog oder Text und beantworte drei Fragen aus dem Gedächtnis. Bei Bedarf erneut hören; Transkript und Erklärungen folgen am Ende.')}</p>
    {last&&<p>{l('Latest round','최근 연습','Letzte Runde')}: {[...last.values()].filter(r=>r.outcomes.correct===1&&!r.assistedCount).length}/3 {l('independent correct','독립 정답','selbstständig richtig')} · {[...last.values()].filter(r=>r.assistedCount).length} {l('supported','도움','unterstützt')}</p>}
    <button className={btn} style={accent} onClick={()=>reset()}>{l('Start listening round','듣기 시작','Hörrunde starten')}</button>
  </div>:done?<div className="space-y-4" data-testid="listening-depth-summary">
    <h3 className="text-xl font-semibold">{l('Result saved','결과 저장됨','Ergebnis gespeichert')}</h3>
    <p>{answers.filter(a=>a.selected===0&&!a.assisted).length}/{questions.length} {l('independent correct','독립 정답','selbstständig richtig')} · {answers.filter(a=>a.assisted).length} {l('supported answers','도움 응답','unterstützte Antworten')} · {plays} {l('complete playbacks','전체 재생','vollständige Wiedergaben')}</p>
    {questions.map((q,i)=><article key={q.id} className="rounded-xl border p-3 space-y-2" style={paper}><strong>{name(q.skill)} · {answers[i].assisted?l('Supported','도움','Unterstützt'):l('Independent','독립','Selbstständig')} · {answers[i].selected===0?l('Correct','정답','Richtig'):l('Incorrect','오답','Falsch')}</strong><p>{q.prompt[lang]}</p><p>{l('Your answer','내 답','Deine Antwort')}: {q.options[answers[i].selected][lang]}</p><p className="font-semibold">{l('Correct answer','정답','Richtige Antwort')}: {q.options[0][lang]}</p><p>{q.explanation[lang]}</p>{!focus&&answers[i].selected!==0&&<button className={btn} style={card} onClick={()=>window.japaneseNavigate(base+'&depthQuestion='+q.id)}>{l('Retry this question','이 문제 다시 풀기','Diese Frage wiederholen')}</button>}</article>)}
    <div className="space-y-2 rounded-xl border p-3" style={paper}><h4 className="font-semibold">{l('Transcript · replay by turn','대본 · 발화별 다시 듣기','Transkript · Beiträge erneut hören')}</h4>{scenario.script.split('\n').map((line,i)=><div key={i} className="flex gap-2 items-center"><p lang="ja" className="font-jp flex-1">{line}</p><button className={btn} style={card} disabled={playing} aria-label={l('Play turn '+(i+1),(i+1)+'번째 발화 재생','Beitrag '+(i+1)+' abspielen')} onClick={()=>play(i)}><Volume2 size={16}/></button></div>)}{playing&&<button className={btn} style={card} onClick={cancel}>{l('Stop','중지','Stopp')}</button>}{notice&&<p role="status">{notice}</p>}</div>
    <div className="flex gap-2 flex-wrap"><button className={btn} style={accent} onClick={()=>reset(scenario,focus)}>{l('Repeat','다시 풀기','Wiederholen')}</button>{focus&&<button className={btn} style={paper} onClick={()=>reset(scenario,false,false)}>{l('Open full round','전체 연습 열기','Ganze Runde öffnen')}</button>}{!focus&&next&&<button className={btn} style={paper} onClick={()=>reset(next,false,false)}>{l('Next course','다음 과정','Nächster Kurs')} · {next.level}</button>}<button className={btn} style={paper} onClick={()=>reset(scenario,false,false)}>{l('Course selection','과정 선택','Kursauswahl')}</button></div>
  </div>:<div className="space-y-4">
    <p className="text-sm">{source==='recording'?l('Native recording downloaded','원어민 녹음 다운로드됨','Muttersprachleraufnahme heruntergeladen'):l('Device-generated Japanese speech · speaker labels omitted','기기 합성 일본어 음성 · 화자 표기 생략','Synthetische japanische Stimme · ohne Sprecherangaben')}</p>
    <div className="flex flex-wrap gap-2"><button className={btn} style={accent} onClick={()=>playing?cancel():play()}>{playing?<Square size={17}/>:<Volume2 size={17}/>} {playing?l('Stop','중지','Stopp'):heard?l('Replay full audio','전체 다시 듣기','Ganz erneut hören'):l('Listen','듣기','Anhören')}</button>{[.75,.9,1].map(n=><button key={n} className={btn} aria-pressed={n===rate} disabled={playing} style={n===rate?accent:paper} onClick={()=>setRate(n)}>{n}×</button>)}{!transcript&&<button className={btn} style={paper} disabled={playing} onClick={()=>{setTranscript(true);setSelected(null)}}>{l('Reveal transcript (supported)','대본 보기 (도움)','Transkript zeigen (unterstützt)')}</button>}</div>
    {notice&&<p role="status">{notice}</p>}
    {transcript&&<div className="rounded-xl border p-3 whitespace-pre-line font-jp" style={paper} lang="ja">{scenario.script}</div>}
    <label className="block text-sm font-semibold">{l('Scratch notes (this tab only)','메모 (이 탭에만 저장)','Notizen (nur in diesem Tab)')}<textarea className="block w-full rounded-xl border p-3 mt-2 min-h-20" style={paper} value={notes} maxLength={2000} onChange={e=>setNotes(e.target.value)}/></label>
    {!ready?<p>{l('Complete playback before questions unlock, or reveal the supported transcript.','재생 완료 후 문제를 풀거나 도움 대본을 사용하세요.','Höre vollständig zu, bevor Fragen freigeschaltet werden, oder nutze das unterstützte Transkript.')}</p>:<>
      <div className="flex justify-between gap-2 text-sm font-semibold"><span>{name(current.skill)}</span><span>{answers.length+1}/{questions.length}</span></div>
      <progress className="h-2 w-full" value={answers.length} max={questions.length}/>
      <h3 className="font-semibold text-lg">{current.prompt[lang]}</h3>
      <div className="grid gap-2">{getOptionPermutation(seed,current.id,current.options.length).map(n=><button key={n} className="text-left min-h-12 rounded-xl border p-3" aria-pressed={selected===n} style={selected===n?accent:paper} disabled={playing} onClick={()=>setSelected(n)}>{current.options[n][lang]}</button>)}</div>
      <button className={btn} style={accent} disabled={selected===null||playing} onClick={submit}>{l('Submit answer','답변 제출','Antwort abgeben')}<ArrowRight size={16}/></button>
    </>}
    <details className="text-sm"><summary>{l('Restart round','다시 시작','Runde neu starten')}</summary><p className="my-2">{l('Restart clears this round without recording results.','다시 시작하면 이 연습의 결과는 기록되지 않습니다.','Ein Neustart verwirft diese Runde ohne Ergebniseintrag.')}</p><button className={btn} style={paper} onClick={()=>reset(scenario,focus)}>{l('Restart','다시 시작','Neu starten')}</button></details>
  </div>}
 </section>;
}
