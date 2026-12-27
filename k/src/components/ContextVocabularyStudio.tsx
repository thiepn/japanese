import React,{useMemo,useRef,useState} from 'react';
import {ArrowRight,BookOpen,CheckCircle2,RotateCcw,XCircle} from 'lucide-react';
import {useKotoba} from '../context/KotobaContext';
import {createSeededRng,shuffleSeeded} from '../engine/exerciseGenerator';
import {toLocalDateString} from '../engine/fsrsEngine';
import type {CEFRLevel,UILanguage} from '../types/content';
import type {GameResultRecord} from '../types/learner';
import {AudioButton} from './AudioButton';
import rawItems from '../data/contextR93.json';
import {contextEvidence} from '../../../contextualPracticeEvidence';

type L=Record<UILanguage,string>;
type Item={id:string;level:CEFRLevel;kind:'cloze'|'meaning';lemma:string;reading:string;stem:string;options:L[];model:string;translation:L;explanation:L;lexemeId?:string;lexemeLevel?:CEFRLevel};
const ITEMS=rawItems as Item[],byId=new Map(ITEMS.map(i=>[i.id,i]));
const levels:CEFRLevel[]=['A1','A2','B1','B2','C1'];
type Mode='mixed'|'cloze'|'meaning';
type Round={id:string;level:CEFRLevel;ids:string[];orders:number[][];picks:number[];index:number;started:number};
const box='rounded-2xl border p-4 sm:p-5 space-y-4',btn='rounded-xl border min-h-11 px-3 py-2 text-sm font-semibold inline-flex gap-2 items-center justify-center disabled:opacity-50';
const paper={background:'var(--paper)',borderColor:'var(--stroke)',color:'var(--ink)'};
const card={background:'var(--card)',borderColor:'var(--stroke)',color:'var(--ink)'};
const active={background:'var(--appearance-accent)',borderColor:'var(--appearance-accent)',color:'var(--appearance-button-ink)'};
export function ContextVocabularyStudio(){
 const {preferences,gameResults,recordGameResult,ensureLevelLoaded,setInspectedWordId}=useKotoba();
 const lang=preferences.uiLanguage,l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [requested]=useState(()=>byId.get(new URLSearchParams(location.search).get('contextItem')||''));
 const [level,setLevel]=useState<CEFRLevel>(requested?.level||preferences.selectedLevel),[mode,setMode]=useState<Mode>('mixed'),[length,setLength]=useState(5);
 const [round,setRound]=useState<Round|null>(null),[finished,setFinished]=useState(false),[saving,setSaving]=useState(false),[error,setError]=useState(''),[inspecting,setInspecting]=useState(false);
 const saveLock=useRef(false),pickingLock=useRef(false),startLock=useRef(false);
 const recent=useMemo(()=>{
  return new Map([...contextEvidence(gameResults)].map(([id,e])=>[id,e.correct]));
 },[gameResults]);
 const scoped=ITEMS.filter(i=>i.level===level&&(mode==='mixed'||i.kind===mode));
 const missed=scoped.filter(i=>recent.get(i.id)===false);
 const chooseNew=()=>{
  const rng=createSeededRng(Date.now());
  const order=(items:Item[])=>shuffleSeeded(items,rng).sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id)));
  if(mode==='mixed'){
   const cloze=order(scoped.filter(i=>i.kind==='cloze'));
   const meaning=order(scoped.filter(i=>i.kind==='meaning'));
   start([...cloze.slice(0,length===5?3:6),...meaning.slice(0,length===5?2:4)]);
  }else start(order(scoped).slice(0,length));
 };
 const start=(items:Item[])=>{
  if(startLock.current||!items.length)return;startLock.current=true;
  const rng=createSeededRng(Date.now()),ordered=shuffleSeeded(items,rng);
  setRound({id:'context-r93-'+crypto.randomUUID(),level:ordered[0].level,ids:ordered.map(i=>i.id),orders:ordered.map(()=>shuffleSeeded([0,1,2],rng)),picks:[],index:0,started:Date.now()});
  setFinished(false);setError('');saveLock.current=false;pickingLock.current=false;
  queueMicrotask(()=>{startLock.current=false;});
 };
 const current=round?byId.get(round.ids[round.index]):undefined;
 const picked=round?.picks[round.index];
 const choose=(n:number)=>{
  if(!round||picked!==undefined||pickingLock.current)return;
  pickingLock.current=true;setRound(r=>r?{...r,picks:[...r.picks,n]}:r);
 };
 const next=async()=>{
  if(!round||picked===undefined||saveLock.current)return;
  if(round.index<round.ids.length-1){pickingLock.current=false;setRound({...round,index:round.index+1});return;}
  saveLock.current=true;setSaving(true);setError('');
  try{
   const results=round.ids.map((itemId,i)=>({itemId,correct:round.picks[i]===0}));
   const correct=results.filter(r=>r.correct).length,now=new Date();
   const record:GameResultRecord={id:round.id,gameId:'context-puzzle',timestamp:now.toISOString(),localDate:toLocalDateString(now),difficulty:'standard',score:correct*100,correctCount:correct,totalCount:results.length,durationMs:Math.max(1000,Date.now()-round.started),contextLevel:round.level,contextItemResults:results};
   await recordGameResult(record);setFinished(true);
  }catch{setError(l('Could not save this round. Try saving again.','이번 연습을 저장하지 못했습니다. 다시 저장하세요.','Die Runde konnte nicht gespeichert werden. Erneut speichern.'));saveLock.current=false;}
  finally{setSaving(false);}
 };
 const reset=()=>{setRound(null);setFinished(false);setError('');pickingLock.current=false;saveLock.current=false;};
 const inspect=async()=>{
  if(!current?.lexemeId||!current.lexemeLevel||inspecting)return;
  setInspecting(true);setError('');const origin=location.href;
  try{await ensureLevelLoaded(current.lexemeLevel);if(location.href===origin)setInspectedWordId(current.lexemeId);}
  catch{setError(l('Could not load the vocabulary entry.','어휘 항목을 불러오지 못했습니다.','Vokabeleintrag konnte nicht geladen werden.'));}
  finally{setInspecting(false);}
 };
 const name=(kind:Mode)=>kind==='cloze'?l('Word in a sentence','문장 속 어휘','Wort im Satz'):kind==='meaning'?l('Meaning in context','문맥 속 의미','Bedeutung im Kontext'):l('Mixed','혼합','Gemischt');
 if(round&&finished){
  const wrong=round.ids.filter((_,i)=>round.picks[i]!==0).map(id=>byId.get(id)!);
  return <section className={box} style={card}><h2 className="text-xl font-bold">{l('Round saved','연습 기록 저장됨','Runde gespeichert')}</h2><p className="text-3xl font-bold">{round.ids.length-wrong.length}/{round.ids.length}</p><p className="text-sm">{l('Correct on first selection; practice only, not a proficiency score.','첫 선택 정답 수입니다. 연습용이며 숙련도 점수가 아닙니다.','Richtige Erstwahl; Übung, kein Kompetenzwert.')}</p>{wrong.length>0&&<div className="space-y-2"><h3 className="font-semibold">{l('Review missed words','틀린 어휘 복습','Fehler wiederholen')}</h3>{wrong.map(i=><div key={i.id} className="rounded-xl border p-3" style={paper}><p lang="ja" className="font-jp text-lg">{i.model}</p><p className="text-sm">{i.explanation[lang]}</p></div>)}</div>}<div className="flex flex-wrap gap-2">{wrong.length>0&&<button className={btn} style={active} onClick={()=>start(wrong)}><RotateCcw size={16}/>{l('Retry missed items','오답 다시 연습','Fehler erneut üben')} ({wrong.length})</button>}<button className={btn} style={paper} onClick={reset}>{l('New round','새 연습','Neue Runde')}</button></div></section>;
 }
 if(round&&current){
  const stem=current.kind==='meaning'?current.stem.split(/【|】/):null;
  return <section className={box} style={card} data-testid="context-r93-question">
   <div className="flex flex-wrap items-center justify-between gap-2 text-sm"><span>{round.level} · {name(current.kind)}</span><span>{round.index+1}/{round.ids.length}</span></div>
   <div className="h-2 rounded-full overflow-hidden" style={{background:'var(--stroke)'}}><div className="h-full" style={{background:'var(--appearance-accent)',width:(round.picks.length/round.ids.length*100)+'%'}}/></div>
   <h2 className="text-lg font-semibold">{current.kind==='cloze'?l('Choose the word that fits.','빈칸에 알맞은 어휘를 고르세요.','Wähle das passende Wort.'):l('Choose the meaning of the highlighted expression.','강조된 표현의 문맥상 뜻을 고르세요.','Wähle die Bedeutung des markierten Ausdrucks.')}</h2>
   <p lang="ja" className="font-jp text-xl sm:text-2xl rounded-xl border p-4 leading-relaxed" style={paper}>{stem?<>{stem[0]}<span className="font-bold underline decoration-2 underline-offset-4">{stem[1]}</span>{stem[2]}</>:current.stem}</p>
   <div className="grid gap-2">{round.orders[round.index].map(n=><button key={n} type="button" disabled={picked!==undefined} onClick={()=>choose(n)} lang={current.kind==='cloze'?'ja':lang} className="rounded-xl border p-3 text-left min-h-12 flex justify-between gap-2 items-center disabled:opacity-100" style={picked!==undefined&&n===0?{...paper,borderColor:'#16a34a'}:picked===n?{...paper,borderColor:'#dc2626'}:paper}><span className={current.kind==='cloze'?'font-jp text-lg':'text-base'}>{current.options[n][lang]}</span>{picked!==undefined&&n===0?<CheckCircle2 size={20} color="#16a34a"/>:picked===n?<XCircle size={20} color="#dc2626"/>:null}</button>)}</div>
   {picked!==undefined&&<div className="rounded-xl border p-4 space-y-3" style={paper} aria-live="polite">
    <h3 className="font-semibold">{picked===0?l('Correct','정답','Richtig'):l('Compare with the correct answer','정답과 비교','Mit der richtigen Antwort vergleichen')}</h3>
    <div className="flex flex-wrap gap-2 items-center"><span lang="ja" className="font-jp text-xl font-bold">{current.lemma} ({current.reading})</span><AudioButton text={current.lemma} reading={current.reading}/></div>
    <div className="flex flex-wrap gap-2 items-center"><p lang="ja" className="font-jp text-lg flex-1">{current.model}</p><AudioButton text={current.model}/></div>
    <p className="text-sm">{current.translation[lang]}</p><p className="text-base">{current.explanation[lang]}</p>
    {current.lexemeId&&<button className={btn} style={paper} onClick={()=>void inspect()} disabled={inspecting}><BookOpen size={16}/>{l('Inspect dictionary entry','사전 항목 보기','Wörterbucheintrag ansehen')}</button>}
    <button className={btn} style={active} disabled={saving||inspecting} onClick={()=>void next()}>{saving?l('Saving…','저장 중…','Speichert…'):round.index===round.ids.length-1?l('Save round','연습 기록 저장','Runde speichern'):l('Next question','다음 문항','Nächste Frage')}<ArrowRight size={16}/></button>
   </div>}
   {error&&<p role="status" className="text-sm">{error}</p>}
   <details className="text-sm"><summary className="cursor-pointer">{l('End round','연습 종료','Runde beenden')}</summary><p className="my-2">{l('This incomplete round will not be saved.','완료하지 않은 이번 연습은 저장되지 않습니다.','Diese unvollständige Runde wird nicht gespeichert.')}</p><button className={btn} style={paper} onClick={reset} disabled={saving||inspecting}>{l('Discard round','연습 취소','Runde verwerfen')}</button></details>
  </section>
 }
 return <section className={box} style={card} data-testid="context-r93-studio">
  <h2 className="text-2xl font-bold">{l('Contextual vocabulary','문맥 어휘 연습','Wortschatz im Kontext')}</h2>
  <p className="text-sm">{l('50 original questions, ten per level. Choose words in complete sentences and distinguish different meanings of familiar words. Review schedules stay unchanged.','레벨마다 10개씩 새로운 50문항입니다. 완전한 문장에 알맞은 어휘를 고르고 친숙한 어휘의 다양한 뜻을 구별하세요. 복습 일정은 바뀌지 않습니다.','50 eigenständige Aufgaben, zehn pro Niveau. Wähle passende Wörter in ganzen Sätzen und unterscheide Bedeutungen vertrauter Wörter. Wiederholungspläne bleiben unverändert.')}</p>
  {requested&&level===requested.level&&<div className="rounded-xl border p-3 flex flex-wrap gap-2 items-center justify-between" style={paper}><div><p className="text-sm font-semibold">{l('Recommended exact item','추천 문항','Empfohlene Einzelaufgabe')}</p><span className="text-sm">{requested.level} · {name(requested.kind)}</span></div><button className={btn} style={active} onClick={()=>start([requested])}>{l('Practice this item','해당 문항 연습','Aufgabe üben')}<ArrowRight size={16}/></button></div>}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3"><label className="text-sm font-semibold">{l('Level','레벨','Niveau')}<select className="w-full mt-1 min-h-11 rounded-xl border px-3" style={paper} value={level} onChange={e=>setLevel(e.target.value as CEFRLevel)}>{levels.map(x=><option key={x}>{x}</option>)}</select></label>
  <label className="text-sm font-semibold">{l('Question type','문항 유형','Aufgabentyp')}<select className="w-full mt-1 min-h-11 rounded-xl border px-3" style={paper} value={mode} onChange={e=>setMode(e.target.value as Mode)}>{(['mixed','cloze','meaning'] as Mode[]).map(x=><option key={x} value={x}>{name(x)}</option>)}</select></label>
  <label className="text-sm font-semibold">{l('Round size','문항 수','Rundengröße')}<select className="w-full mt-1 min-h-11 rounded-xl border px-3" style={paper} value={length} onChange={e=>setLength(Number(e.target.value))}>{[5,10].map(x=><option key={x}>{x}</option>)}</select></label></div>
  <div className="grid grid-cols-2 gap-2"><div className="rounded-xl border p-3" style={paper}><strong className="text-xl">{scoped.filter(i=>recent.has(i.id)).length}/{scoped.length}</strong><p className="text-sm">{l('Attempted','연습한 문항','Bearbeitet')}</p></div><div className="rounded-xl border p-3" style={paper}><strong className="text-xl">{missed.length}</strong><p className="text-sm">{l('Latest answer missed','최근 오답','Zuletzt falsch')}</p></div></div>
  <div className="flex flex-wrap gap-2"><button className={btn} style={active} onClick={chooseNew}>{l('Start','시작','Start')} ({Math.min(length,scoped.length)})<ArrowRight size={16}/></button>{missed.length>0&&<button className={btn} style={paper} onClick={()=>start(missed)}><RotateCcw size={16}/>{l('Retry previous misses','이전 오답 복습','Frühere Fehler üben')} ({missed.length})</button>}</div>
 </section>;
}
