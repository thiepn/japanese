import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight, CheckCircle2, Mic, Square, Volume2, Trash2} from 'lucide-react';
import {CONTRASTS,RESPONSES} from '../data/speakingR92';
import type {LevelId,PersistedAppState,PracticeActivityRecord,UiLanguage} from '../types/curriculum';
import {cancelSpeech,isAudioGenerationCurrent,speakJapaneseSentence} from '../utils/audio';
import {isMicrophoneRecordingSupported,startLocalMicRecording,type LocalRecordingController} from '../utils/recorder';
import {createAttemptSeed} from '../utils/optionPermutation';
import {t3} from '../utils/i18n';
import {speakingAlternatives} from '../data/productionR125';

type Contrast=(typeof CONTRASTS)[number];
type Response=(typeof RESPONSES)[number];
type Props={appState:PersistedAppState;lang:UiLanguage;level:LevelId;onRecord?:(record:PracticeActivityRecord)=>void};
const panel='rounded-2xl border p-4 sm:p-5 space-y-4';
const button='inline-flex items-center justify-center min-h-11 gap-2 rounded-xl border px-3 py-2 text-sm font-semibold disabled:opacity-40';
const neutral={borderColor:'var(--stroke)',background:'var(--paper)',color:'var(--ink)'};
const strong={borderColor:'var(--appearance-accent)',background:'var(--appearance-accent)',color:'var(--appearance-button-ink)'};
const surface={borderColor:'var(--stroke)',background:'var(--card)',color:'var(--ink)'};

function Rehearsal({contrast,response,lang,voice,onComplete,onNext}:{contrast?:Contrast;response?:Response;lang:UiLanguage;voice?:string;onComplete:()=>void;onNext:()=>void}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const [shown,setShown]=useState(!!contrast);
 const [rate,setRate]=useState(0.9);
 const [playing,setPlaying]=useState(false);
 const [error,setError]=useState('');
 const [recording,setRecording]=useState<'idle'|'requesting'|'recording'|'finishing'>('idle');
 const [clip,setClip]=useState<{url:string;duration:number}|null>(null);
 const [complete,setComplete]=useState(false);
 const [checked,setChecked]=useState<number[]>([]);
 const generation=useRef(0), controller=useRef<LocalRecordingController|null>(null), timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const speechTimer=useRef<ReturnType<typeof setTimeout>|null>(null),speechToken=useRef<number|null>(null);
 const clipUrl=useRef<string|null>(null),micBusy=useRef(false),saved=useRef(false),audio=useRef<HTMLAudioElement|null>(null);
 const clearTimer=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;};
 const clearSpeechTimer=()=>{if(speechTimer.current!==null)clearTimeout(speechTimer.current);speechTimer.current=null;};
 const stopSpeech=()=>{clearSpeechTimer();if(speechToken.current!==null&&isAudioGenerationCurrent(speechToken.current))cancelSpeech();speechToken.current=null;setPlaying(false);};
 const deleteClip=()=>{audio.current?.pause();if(clipUrl.current)URL.revokeObjectURL(clipUrl.current);clipUrl.current=null;setClip(null);};
 useEffect(()=>()=>{generation.current++;clearTimer();clearSpeechTimer();controller.current?.stop();controller.current=null;if(clipUrl.current)URL.revokeObjectURL(clipUrl.current);if(speechToken.current!==null&&isAudioGenerationCurrent(speechToken.current))cancelSpeech();},[]);
 const play=(text:string)=>{
  if(micBusy.current)return;
  audio.current?.pause();stopSpeech();setError('');setPlaying(true);
  const finish=()=>{clearSpeechTimer();speechToken.current=null;setPlaying(false);};
  speechToken.current=speakJapaneseSentence(text,rate,undefined,finish,msg=>{finish();setError(msg);},voice,lang);
  speechTimer.current=setTimeout(()=>{stopSpeech();setError(l('Playback timed out. Try again or check the Japanese voice in your device settings.','재생 시간이 초과되었습니다. 다시 시도하거나 기기의 일본어 음성 설정을 확인하세요.','Wiedergabe abgelaufen. Erneut versuchen oder japanische Gerätestimme prüfen.'));},35000);
 };
 const stopMic=()=>{clearTimer();if(controller.current){setRecording('finishing');controller.current.stop();controller.current=null;}};
 const startMic=async()=>{
  if(micBusy.current)return;
  stopSpeech();deleteClip();setError('');setRecording('requesting');micBusy.current=true;
  const current=++generation.current;
  const finish=()=>{clearTimer();controller.current=null;micBusy.current=false;setRecording('idle');};
  const ctrl=await startLocalMicRecording((url,duration)=>{
   if(current!==generation.current){URL.revokeObjectURL(url);return;}
   clipUrl.current=url;setClip({url,duration});finish();
  },message=>{if(current===generation.current){setError(message);finish();}},lang);
  if(current!==generation.current){ctrl?.stop();return;}
  if(ctrl&&micBusy.current){controller.current=ctrl;setRecording('recording');timer.current=setTimeout(stopMic,45000);}
  else if(micBusy.current)finish();
 };
 const micSupported=isMicrophoneRecordingSupported();
 const busy=recording!=='idle';
 const speakBtn=(text:string,label:string)=><button type="button" className={button} style={neutral} disabled={busy} onClick={()=>play(text)}><Volume2 size={17}/>{label}</button>;
 const finishReview=()=>{if(saved.current||busy||!shown)return;saved.current=true;stopSpeech();audio.current?.pause();onComplete();setComplete(true);};
 return <div className={panel} style={surface} data-testid="speaking-r92-rehearsal">
  <div><h3 className="text-xl font-bold">{response?response.title[lang]:contrast!.topic[lang]}</h3>
  {response&&<p className="mt-2 text-base">{response.prompt[lang]}</p>}
  {contrast&&<p className="mt-2 text-sm">{l('Listen to both words, tap each mora as you say it, then record and compare.','두 단어를 듣고 모라마다 한 박자씩 발음한 뒤 녹음하여 비교하세요.','Höre beide Wörter, sprich zu jeder Mora einen Takt und vergleiche deine Aufnahme.')}</p>}</div>
  <div className="flex flex-wrap gap-2 items-center">
   <span className="text-sm">{l('Model speed','예시 속도','Modelltempo')}</span>
   {[0.7,0.9,1.0].map(n=><button key={n} type="button" aria-pressed={rate===n} className={button} style={rate===n?strong:neutral} onClick={()=>{stopSpeech();setRate(n);}} disabled={busy}>{n.toFixed(1)}×</button>)}
   {playing&&<button type="button" onClick={stopSpeech} className={button} style={neutral}><Square size={15}/>{l('Stop model','예시 중지','Modell stoppen')}</button>}
  </div>
  {contrast&&<div className="grid sm:grid-cols-2 gap-3">{contrast.words.map((word,i)=><div key={word.text} className="rounded-xl border p-3 space-y-3" style={neutral}>
   <div lang="ja" className="font-jp text-2xl font-semibold">{word.text}</div><p className="text-sm">{word.meaning[lang]}</p>
   <div className="flex flex-wrap gap-1.5" aria-label={l(word.beats.length+' morae',word.beats.length+'모라',word.beats.length+' Moren')}>{word.beats.map((b,j)=><span lang="ja" key={j} className="font-jp text-lg rounded-lg border min-w-10 text-center py-1.5 px-1" style={surface}>{b}</span>)}</div>
   <p className="text-sm">{word.beats.length} {l('morae','모라','Moren')}</p>{speakBtn(word.text,l('Listen to word','단어 듣기','Wort hören'))}
  </div>)}</div>}
  {response&&!shown&&<div className="rounded-xl border p-3 space-y-2" style={neutral}><p className="text-sm">{l('Say your own response first. Reveal an example after your attempt.','먼저 자신의 답을 말하세요. 시도한 뒤 예시를 확인하세요.','Sprich zuerst deine eigene Antwort. Zeige das Modell erst nach dem Versuch.')}</p><button className={button} style={neutral} disabled={busy} onClick={()=>setShown(true)}>{l('Reveal example','예시 확인','Beispiel zeigen')}</button></div>}
  {response&&shown&&<div className="rounded-xl border p-3 space-y-3" style={neutral}><div className="flex flex-wrap justify-between items-center gap-2"><h4 className="font-semibold">{l('Model response','예시 답변','Modellantwort')}</h4>{speakBtn(response.chunks.join(''),l('Listen to full response','전체 답변 듣기','Ganze Antwort hören'))}</div>{response.chunks.map((chunk,i)=><div key={i} className="flex flex-wrap items-center gap-2 justify-between border-b pb-2" style={{borderColor:'var(--stroke)'}}><span lang="ja" className="font-jp text-lg flex-1 min-w-0">{chunk}</span>{speakBtn(chunk,l('Listen','듣기','Anhören'))}</div>)}</div>}
  {response&&shown&&speakingAlternatives[response.id]&&<details className="rounded-xl border p-3 space-y-2" style={neutral}><summary className="font-semibold cursor-pointer">{l('Another natural response','또 다른 자연스러운 답변','Weitere natürliche Antwort')}</summary><p lang="ja" className="font-jp text-lg">{speakingAlternatives[response.id]}</p>{speakBtn(speakingAlternatives[response.id],l('Listen to alternative','다른 답안 듣기','Alternative anhören'))}</details>}
  {shown&&<div className="rounded-xl border p-3 space-y-1" style={neutral}><h4 className="font-semibold">{l('What to listen for','발음 점검 기준','Worauf achten')}</h4><p className="text-sm">{(contrast?.focus??response!.focus)[lang]}</p></div>}
  <div className="rounded-xl border p-3 space-y-3" style={neutral}>
   <h4 className="font-semibold">{l('Record yourself','내 발음 녹음','Eigene Aufnahme')}</h4>
   <p className="text-sm">{l('Optional recording, up to 45 seconds. Audio stays in this tab and is discarded when you leave. No automatic pronunciation score.','선택 녹음, 최대 45초. 음성은 이 탭에만 남고 화면을 떠나면 삭제됩니다. 자동 발음 점수는 없습니다.','Optionale Aufnahme bis 45 Sekunden. Audio bleibt in diesem Tab und wird beim Verlassen verworfen. Keine automatische Aussprachebewertung.')}</p>
   {micSupported?<div className="flex flex-wrap gap-2">
    <button type="button" className={button} style={recording==='recording'?strong:neutral} disabled={recording==='requesting'||recording==='finishing'} onClick={recording==='recording'?stopMic:startMic}>
     {recording==='recording'?<Square size={17}/>:<Mic size={17}/>}
     {recording==='requesting'?l('Waiting for permission','권한 대기 중','Warte auf Berechtigung'):recording==='finishing'?l('Saving recording','녹음 처리 중','Aufnahme wird verarbeitet'):recording==='recording'?l('Stop recording','녹음 중지','Aufnahme stoppen'):clip?l('Record again','다시 녹음','Neu aufnehmen'):l('Start recording','녹음 시작','Aufnehmen')}
    </button>{clip&&<button type="button" className={button} style={neutral} onClick={deleteClip} disabled={busy}><Trash2 size={16}/>{l('Delete','삭제','Löschen')}</button>}</div>:<p role="status" className="text-sm">{l('Microphone recording is unavailable. You can still speak aloud and compare with the model.','마이크 녹음을 사용할 수 없습니다. 직접 말하고 예시와 비교할 수 있습니다.','Keine Mikrofonaufnahme verfügbar. Du kannst laut sprechen und mit dem Modell vergleichen.')}</p>}
   {clip&&<div className="space-y-1"><p className="text-sm">{l('Your recording','내 녹음','Deine Aufnahme')} · {clip.duration}s</p><audio ref={audio} controls src={clip.url} onPlay={stopSpeech} className="w-full" /></div>}
  </div>
  {shown&&<div className="rounded-xl border p-3 space-y-2" style={neutral}><h4 className="font-semibold">{l('Self-check after speaking','발화 후 자기 점검','Selbstprüfung nach dem Sprechen')}</h4>{(response?[l('I conveyed the required information.','요청된 내용을 모두 전달했습니다.','Ich habe die geforderten Informationen vermittelt.'),l('My wording and politeness suited the situation.','상황에 맞는 표현과 높임말을 사용했습니다.','Ausdruck und Höflichkeit passten zur Situation.'),response.focus[lang]]:[contrast!.focus[lang],l('I compared both word forms aloud.','두 발음을 소리 내어 비교했습니다.','Ich habe beide Wortformen laut verglichen.')]).map((label,i)=><label key={i} className="flex items-start gap-2 text-sm"><input type="checkbox" checked={checked.includes(i)} disabled={complete} onChange={e=>setChecked(v=>e.target.checked?[...v,i]:v.filter(n=>n!==i))}/>{label}</label>)}<p className="text-sm">{l('Compare your own spoken response; checkmarks are not pronunciation scores.','자신의 발화를 직접 비교하세요. 체크는 발음 점수가 아닙니다.','Vergleiche die eigene Antwort; Häkchen sind keine Aussprachebewertung.')}</p></div>}
  {error&&<p role="status" className="rounded-xl border p-3 text-sm" style={neutral}>{error}</p>}
  <div className="flex flex-wrap gap-2 items-center">
   <button type="button" className={button} style={strong} onClick={finishReview} disabled={complete||busy||!shown}><CheckCircle2 size={17}/>{complete?l('Self-review saved','자기 검토 기록됨','Selbstprüfung gespeichert'):l('Mark self-review complete','자기 검토 완료','Selbstprüfung abschließen')}</button>
   <button type="button" className={button} style={neutral} onClick={onNext} disabled={busy}>{l('Next exercise','다음 연습','Nächste Übung')}<ArrowRight size={16}/></button>
  </div>
 </div>;
}

export function SpeakingStudio({appState,lang,level,onRecord}:Props){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const [requested]=useState(()=>new URLSearchParams(location.search).get('speakingItem'));
 const [mode,setMode]=useState<'sounds'|'responses'>(()=>RESPONSES.some(i=>i.id===requested&&i.level===level)||(!requested&&!level.startsWith('A1'))?'responses':'sounds');
 const [selection,setSelection]=useState(()=>{const rs=RESPONSES.filter(i=>i.level===level),r=rs.findIndex(i=>i.id===requested),c=CONTRASTS.findIndex(i=>i.id===requested);
  if(r>=0)return r;if(c>=0)return c;
  if(!requested&&!level.startsWith('A1')){const done=new Set((appState.practiceHistory??[]).filter(h=>h.format==='speaking_rehearsal'&&h.outcomes.self_assessed).map(h=>h.itemId));return Math.max(0,rs.findIndex(i=>!done.has(i.id)));}
  return 0;});
 const [seed,setSeed]=useState(()=>createAttemptSeed('speaking-r92'));
 const items=mode==='sounds'?CONTRASTS:RESPONSES.filter(x=>x.level===level);
 const index=Math.min(selection,Math.max(0,items.length-1)),item=items[index];
 const done=new Set((appState.practiceHistory??[]).filter(h=>h.format==='speaking_rehearsal'&&h.outcomes.self_assessed).map(h=>h.itemId));
 const choose=(n:number)=>{setSelection(n);setSeed(createAttemptSeed('speaking-r92'));};
 return <section className="space-y-4" data-testid="speaking-r92-studio">
 <div className={panel} style={surface}><h2 className="text-2xl font-bold">{l('Pronunciation & speaking','발음과 말하기','Aussprache & Sprechen')}</h2>
 <div className="flex flex-wrap gap-2"><button type="button" className={button} style={mode==='sounds'?strong:neutral} aria-pressed={mode==='sounds'} onClick={()=>{setMode('sounds');choose(0);}}>{l('Sound contrasts','소리 대조','Lautkontraste')} · {CONTRASTS.length}</button><button type="button" className={button} style={mode==='responses'?strong:neutral} aria-pressed={mode==='responses'} onClick={()=>{setMode('responses');choose(Math.max(0,RESPONSES.filter(x=>x.level===level).findIndex(x=>!done.has(x.id))));}}>{l('Spoken responses','상황 발화','Mündliche Antworten')} · {level} · {RESPONSES.filter(x=>x.level===level).length}</button></div>
 <button className={button} style={neutral} onClick={()=>window.japaneseNavigate('/?module=bunshou&section=practice&tab=speaking&shadowing=1&level='+level)}>{l('Shadowing & pitch reference','섀도잉과 피치 참고','Shadowing & Tonhöhenreferenz')}<ArrowRight size={16}/></button>
 <p className="text-sm">{l('Examples use your device’s Japanese voice, not recorded native speech. Mora timing is a guide; pitch accent varies and is not scored.','예시는 원어민 녹음이 아닌 기기의 일본어 음성을 사용합니다. 모라 박자는 참고용이며 다양한 피치 악센트는 채점하지 않습니다.','Die Modelle nutzen die japanische Gerätestimme, keine Muttersprachleraufnahme. Moren zeigen die Rhythmusstruktur; Tonhöhenakzent variiert und wird nicht bewertet.')}</p>
 <label className="block text-sm font-semibold">{l('Choose exercise','연습 선택','Übung auswählen')} · {items.filter(x=>done.has(x.id)).length}/{items.length} {l('recently reviewed','최근 검토','kürzlich geprüft')}<select value={index} onChange={e=>choose(Number(e.target.value))} className="mt-2 w-full min-h-11 border rounded-xl px-3 py-2" style={neutral}>{items.map((x,i)=><option key={x.id} value={i}>{i+1}. {'words' in x?x.topic[lang]+' · '+x.words.map(w=>w.text).join(' / '):x.title[lang]}{done.has(x.id)?' ✓':''}</option>)}</select></label>
 </div>
 {item&&<Rehearsal key={seed+':'+item.id} contrast={'words' in item?item:undefined} response={'chunks' in item?item:undefined} lang={lang} voice={appState.settings.preferredVoiceURI} onComplete={()=>onRecord?.({id:seed+':'+item.id,format:'speaking_rehearsal',completedAt:new Date().toISOString(),level:'level' in item?item.level:undefined,itemId:item.id,outcomes:{self_assessed:1},assistedCount:1,totalItems:1})} onNext={()=>{const steps=Array.from({length:items.length-1},(_,n)=>(index+n+1)%items.length);choose(steps.find(n=>!done.has(items[n].id))??(index+1)%items.length);}}/>}
 </section>;
}
