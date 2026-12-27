import React,{useEffect,useRef,useState} from 'react';
import {Volume2,Square,ArrowRight} from 'lucide-react';
import type {LevelId,PersistedAppState,PracticeActivityRecord,UiLanguage} from '../types/curriculum';
import {checkpointBank,checkpointGrammarTarget,checkpointSkills,checkpointRecords,latestCheckpoint,type CheckpointItem,type CheckpointAnswer,type CheckpointSkill} from '../data/checkpointR110';
import {createAttemptSeed,getOptionPermutation} from '../utils/optionPermutation';
import {speakJapaneseSentence,cancelSpeech,isAudioGenerationCurrent} from '../utils/audio';
import {t3} from '../utils/i18n';
import {checkpointFeedback} from '../data/checkpointFeedbackR126';
const card={background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'},paper={...card,background:'var(--paper)'},accent={background:'var(--appearance-accent)',color:'var(--appearance-button-ink)',borderColor:'var(--appearance-accent)'};
const button='inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 min-h-11 text-sm font-semibold disabled:opacity-45';
const names:Record<CheckpointSkill,[string,string,string]>={grammar:['Grammar','문법','Grammatik'],vocabulary:['Vocabulary','어휘','Wortschatz'],kanji:['Kanji','한자','Kanji'],reading:['Reading','독해','Lesen'],listening:['Listening','듣기','Hören']};
const routes:Record<CheckpointSkill,string>={grammar:'/?module=bunshou&section=practice&tab=grammar',vocabulary:'/?module=kotoba&section=practice&tab=context',kanji:'/?module=kotoba&section=practice&tab=active-kanji',reading:'/?module=bunshou&section=reading&retell=1',listening:'/?module=bunshou&section=reading&lab=1'};
function Question({item,seed,lang,voice,onAnswer}:{item:CheckpointItem;seed:string;lang:UiLanguage;voice?:string;onAnswer:(r:CheckpointAnswer)=>void}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const [heard,setHeard]=useState(false),[transcript,setTranscript]=useState(false),[playing,setPlaying]=useState(false),[error,setError]=useState(''),[selected,setSelected]=useState<number|null>(null);
 const token=useRef<number|null>(null),timer=useRef<ReturnType<typeof setTimeout>|null>(null),lock=useRef(false);
 const clear=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;};
 const stop=()=>{clear();if(token.current!==null&&isAudioGenerationCurrent(token.current))cancelSpeech();token.current=null;};
 useEffect(()=>()=>stop(),[]);
 const play=()=>{stop();setPlaying(true);setError('');let started=false;
  const end=()=>{clear();setPlaying(false);token.current=null;};
  token.current=speakJapaneseSentence(item.text,1,()=>{started=true;},()=>{end();if(started)setHeard(true);else setError(l('Playback did not start.','재생이 시작되지 않았습니다.','Wiedergabe nicht gestartet.'));},msg=>{end();setError(msg);},voice,lang);
  timer.current=setTimeout(()=>{stop();setPlaying(false);setError(l('Playback timed out.','재생 시간 초과.','Zeitüberschreitung.'));},45000);
 };
 const audio=item.skill==='listening',ready=!audio||heard||transcript;
 return <div className="space-y-4">
  {audio&&<div className="flex flex-wrap gap-2">
   <button className={button} style={accent} disabled={playing} onClick={play}><Volume2 size={18}/>{l('Listen','듣기','Anhören')}</button>
   {playing&&<button className={button} style={paper} onClick={()=>{stop();setPlaying(false)}}><Square size={16}/>{l('Stop','중지','Stopp')}</button>}
   {!transcript&&<button className={button} style={paper} disabled={playing} onClick={()=>{setTranscript(true);setSelected(null)}}>{l('Use transcript (supported)','대본 사용 (도움)','Transkript nutzen (unterstützt)')}</button>}
  </div>}
  {error&&<p role="status">{error}</p>}
  {(!audio||transcript)&&<p lang="ja" className="font-jp text-xl leading-relaxed rounded-xl border p-4" style={paper}>{item.text}</p>}
  <h3 className="font-semibold">{item.question?<span lang="ja">{item.question}</span>:l('Choose the best completion.','빈칸에 가장 알맞은 답을 고르세요.','Wähle die passende Ergänzung.')}</h3>
  {ready?<div className="grid gap-2">{getOptionPermutation(seed,item.id,item.options.length).map(n=><button lang="ja" key={n} className="font-jp text-lg text-left min-h-12 rounded-xl border px-4 py-3 disabled:opacity-50" aria-pressed={selected===n} disabled={playing} style={selected===n?accent:paper} onClick={()=>setSelected(n)}>{item.options[n]}</button>)}</div>:<p>{l('Listen first or use the supported transcript.','먼저 듣거나 도움 대본을 사용하세요.','Höre zuerst zu oder nutze das Transkript.')}</p>}
  <button className={button} style={accent} disabled={selected===null||playing} onClick={()=>{if(lock.current||selected===null)return;lock.current=true;onAnswer({id:item.id,selected,assisted:audio&&transcript})}}>{l('Submit answer','답변 제출','Antwort abgeben')}<ArrowRight size={16}/></button>
 </div>;
}
export function CheckpointStudio({appState,lang,level,onRecord}:{appState:PersistedAppState;lang:UiLanguage;level:LevelId;onRecord?:(r:PracticeActivityRecord)=>void}){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de),name=(s:CheckpointSkill)=>l(...names[s]);
 const all=checkpointBank.filter(i=>i.level===level),requested=new URLSearchParams(location.search).get('checkpointItem');
 const recoveryItem=all.find(i=>i.id===requested);
 const [focus,setFocus]=useState(!!recoveryItem),[started,setStarted]=useState(!!recoveryItem),[answers,setAnswers]=useState<CheckpointAnswer[]>([]),[seed,setSeed]=useState(()=>createAttemptSeed(recoveryItem?'checkpoint-retry':'checkpoint-full'));
 const items=focus&&recoveryItem?[recoveryItem]:all,done=answers.length===items.length,current=items[answers.length],lock=useRef(false);
 const levels=[...new Set(checkpointBank.map(i=>i.level))],history=appState.practiceHistory??[],last=latestCheckpoint(history,level),nextLevel=levels[levels.indexOf(level)+1];
 const goLevel=(lvl:LevelId)=>window.japaneseNavigate('/?module=bunshou&section=practice&tab=checkpoint&level='+lvl);
 const restart=(retry=false)=>{setFocus(retry&&!!recoveryItem);setAnswers([]);setSeed(createAttemptSeed(retry?'checkpoint-retry':'checkpoint-full'));setStarted(true);lock.current=false;};
 const advance=(answer:CheckpointAnswer)=>{if(lock.current||answer.id!==current?.id)return;const next=[...answers,answer];setAnswers(next);if(next.length===items.length){lock.current=true;for(const r of checkpointRecords(items,next,seed,new Date().toISOString()))onRecord?.(r)}};
 const outcome=(a:CheckpointAnswer)=>a.assisted?(a.selected===0?l('Supported correct','도움 정답','Unterstützt richtig'):l('Supported incorrect','도움 오답','Unterstützt falsch')):a.selected===0?l('Independent correct','독립 정답','Selbstständig richtig'):l('Incorrect','오답','Falsch');
 return <section data-testid="checkpoint-r110" className="rounded-2xl border p-4 sm:p-6 space-y-4" style={card}>
  <h2 className="text-2xl font-bold">{focus?l('Checkpoint error recovery','체크포인트 오답 복구','Checkpoint-Fehlertraining'):l('Proficiency checkpoints','과정별 실력 점검','Kompetenz-Checkpoints')} · {level}</h2>
  {!started?<div className="space-y-4">
   <div className="grid grid-cols-5 gap-2" aria-label={l('Course checkpoints','과정별 점검','Kurs-Checkpoints')}>{levels.map(lvl=><button key={lvl} className="rounded-lg border py-3 min-h-11 text-sm font-semibold" style={lvl===level?accent:paper} aria-current={lvl===level?'step':undefined} onClick={()=>goLevel(lvl)}>{lvl}{latestCheckpoint(history,lvl)?' ✓':''}</button>)}</div>
   <p>{l('Six questions across five skills. Feedback appears after submission of the whole round. This is a small course sample, not CEFR certification or automatic placement.','5개 영역의 문제 6개입니다. 전체 응답 후 피드백을 확인합니다. 과정별 표본이며 CEFR 인증이나 자동 배치가 아닙니다.','Sechs Fragen aus fünf Bereichen. Feedback folgt nach der gesamten Runde. Eine kleine Kursstichprobe, kein CEFR-Zertifikat oder automatische Einstufung.')}</p>
   <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{checkpointSkills.map(s=><div key={s} className="rounded-xl border p-3" style={paper}><strong>{name(s)}</strong><p>{all.filter(i=>i.skill===s).length} {l('questions','문항','Fragen')}</p></div>)}</div>
   {last&&<div className="rounded-xl border p-3" style={paper}><strong>{l('Latest completed checkpoint','최근 완료한 점검','Letzter abgeschlossener Checkpoint')}</strong><p>{[...last.values()].filter(r=>r.outcomes.correct===1&&!r.assistedCount).length}/6 {l('independent correct','독립 정답','selbstständig richtig')} · {[...last.values()].filter(r=>r.assistedCount).length} {l('supported','도움','unterstützt')} · {new Date([...last.values()][0].completedAt).toLocaleDateString(lang)}</p></div>}
   <button className={button} style={accent} onClick={()=>restart()}>{l('Start checkpoint','실력 점검 시작','Checkpoint starten')}</button>
  </div>:done?<div className="space-y-4" aria-live="polite" data-testid="checkpoint-results">
   <h3 className="text-lg font-bold">{l('Result saved','결과 저장됨','Ergebnis gespeichert')}</h3>
   <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
    <div className="rounded-xl border p-3" style={paper}><strong>{answers.filter(a=>!a.assisted&&a.selected===0).length}/{items.length}</strong><p>{l('Independent correct','독립 정답','Selbstständig richtig')}</p></div>
    <div className="rounded-xl border p-3" style={paper}><strong>{answers.filter(a=>!a.assisted&&a.selected!==0).length}</strong><p>{l('Independent misses','독립 오답','Selbstständige Fehler')}</p></div>
    <div className="rounded-xl border p-3" style={paper}><strong>{answers.filter(a=>a.assisted).length}</strong><p>{l('Supported answers','도움 응답','Unterstützte Antworten')}</p></div>
   </div>
   {!focus&&<p>{l('Each skill has only one or two questions. Use the results to choose practice, not to infer mastery. Retaking the same questions measures recall of this sample.','영역별 한두 문제의 결과로 연습을 선택하세요. 숙달 수준을 단정할 수 없으며 같은 문제 재응시는 표본 회상을 측정합니다.','Ein bis zwei Fragen je Bereich dienen der Übungsauswahl, nicht als Kompetenznachweis. Wiederholungen messen den Abruf dieser Stichprobe.')}</p>}
   {items.map((i,n)=><article key={i.id} className="rounded-xl border p-4 space-y-2" style={paper}>
    <div className="flex justify-between flex-wrap gap-2"><strong>{name(i.skill)}</strong><span>{outcome(answers[n])}</span></div>
    <p lang="ja" className="font-jp">{i.text}{i.question&&' · '+i.question}</p><p lang="ja">{l('Your answer','내 답','Deine Antwort')}: {i.options[answers[n].selected]}</p><p lang="ja" className="font-semibold">{l('Correct answer','정답','Richtige Antwort')}: {i.options[0]}</p><p data-testid="checkpoint-feedback-r126">{checkpointFeedback[i.id]?.[lang]}</p>
    {!focus&&(answers[n].selected!==0||answers[n].assisted)&&<button className={button} style={paper} onClick={()=>window.japaneseNavigate('/?module=bunshou&section=practice&tab=checkpoint&level='+level+'&checkpointItem='+i.id)}>{l('Retry this item','이 항목 다시 풀기','Diese Aufgabe wiederholen')}</button>}
    {(answers[n].selected!==0||answers[n].assisted)&&<button className={button} style={card} onClick={()=>window.japaneseNavigate(i.skill==='grammar'&&checkpointGrammarTarget[i.id]?'/?module=bunshou&section=grammar&entity='+checkpointGrammarTarget[i.id]:routes[i.skill]+'&level='+level)}>{l('Practice this skill','해당 영역 연습','Bereich üben')}<ArrowRight size={16}/></button>}
   </article>)}
   {!focus&&nextLevel&&<button className={button} style={accent} onClick={()=>goLevel(nextLevel)}>{l('Open next course checkpoint','다음 과정 점검 열기','Nächsten Kurs-Checkpoint öffnen')} · {nextLevel}</button>}
   <button className={button} style={focus?accent:paper} onClick={()=>restart(focus)}>{focus?l('Retry item','항목 다시 풀기','Aufgabe wiederholen'):l('Retake checkpoint','점검 다시 풀기','Checkpoint wiederholen')}</button>
   {focus&&<button className={button} style={paper} onClick={()=>restart(false)}>{l('Start full checkpoint','전체 점검 시작','Ganzen Checkpoint starten')}</button>}
  </div>:<>
   <div className="flex justify-between gap-3 text-sm font-semibold"><span>{name(current.skill)}</span><span>{answers.length+1}/{items.length}</span></div>
   <progress className="w-full h-2" max={items.length} value={answers.length} aria-label={l('Checkpoint progress','점검 진행률','Checkpoint-Fortschritt')}/>
   <Question key={seed+':'+current.id} item={current} seed={seed} lang={lang} voice={appState.settings.preferredVoiceURI} onAnswer={advance}/>
   <details className="text-sm"><summary>{l('Restart','다시 시작','Neu starten')}</summary><p className="my-2">{l('Incomplete rounds are not saved.','미완료 응답은 저장되지 않습니다.','Unvollständige Runden werden nicht gespeichert.')}</p><button className={button} style={paper} onClick={()=>restart(focus)}>{l('Restart round','점검 다시 시작','Runde neu starten')}</button></details>
  </>}
 </section>
}
