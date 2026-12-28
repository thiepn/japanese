import {SessionAnchor} from '../../../Learning';
import React,{useMemo,useRef,useState} from 'react';
import {ArrowRight,BookOpen,CheckCircle2,RotateCcw,XCircle} from 'lucide-react';
import {useKotoba} from '../context/KotobaContext';
import {createSeededRng,shuffleSeeded} from '../engine/exerciseGenerator';
import {toLocalDateString} from '../engine/fsrsEngine';
import type {CEFRLevel,UILanguage} from '../types/content';
import type {GameResultRecord} from '../types/learner';
import {AudioButton} from './AudioButton';
import {naturalUsageIds} from '../data/collocationR115';
import {contextBank,kanjiBank,contextEvidence,kanjiEvidence} from '../../../contextualPracticeEvidence';

type L=Record<UILanguage,string>;
type Item={id:string;level:CEFRLevel;kind:'cloze'|'meaning'|'recall';lemma:string;reading:string;stem:string;options:L[];model:string;translation:L;explanation:L;lexemeId?:string;lexemeLevel?:CEFRLevel;senseIndex?:number;collocation?:string;collocationReading?:string;collocationMeaning?:L;register?:string;gloss?:L;kanjiLiterals?:string[]};
const VOCAB=contextBank as Item[],KANJI=kanjiBank as Item[];
const vocabById=new Map(VOCAB.map(i=>[i.id,i])),activeKanjiById=new Map(KANJI.map(i=>[i.id,i]));
const levels:CEFRLevel[]=['A1','A2','B1','B2','C1'];
type Mode='mixed'|'cloze'|'meaning'|'recall';
type Round={id:string;level:CEFRLevel;ids:string[];orders:number[][];picks:number[];index:number;started:number};
const box='rounded-2xl border p-4 sm:p-5 space-y-4',btn='rounded-xl border min-h-11 px-3 py-2 text-sm font-semibold inline-flex gap-2 items-center justify-center disabled:opacity-50';
const paper={background:'var(--paper)',borderColor:'var(--stroke)',color:'var(--ink)'};
const card={background:'var(--card)',borderColor:'var(--stroke)',color:'var(--ink)'};
const active={background:'var(--appearance-accent)',borderColor:'var(--appearance-accent)',color:'var(--appearance-button-ink)'};
export function ContextVocabularyStudio({kanji=false}:{kanji?:boolean}){
 const ITEMS=kanji?KANJI:VOCAB,byId=kanji?activeKanjiById:vocabById;
 const {preferences,gameResults,recordGameResult,ensureLevelLoaded,setInspectedWordId,setInspectedKanjiLiteral}=useKotoba();
 const lang=preferences.uiLanguage,l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [requested]=useState(()=>byId.get(new URLSearchParams(location.search).get(kanji?'kanjiItem':'contextItem')||''));
 const [naturalOnly,setNaturalOnly]=useState(!kanji&&new URLSearchParams(location.search).get('natural')==='1');
 const requestedLevel=new URLSearchParams(location.search).get('level')?.split('.')[0] as CEFRLevel|undefined;
 const [level,setLevel]=useState<CEFRLevel>(requested?.level||(requestedLevel&&levels.includes(requestedLevel)?requestedLevel:kanji?preferences.selectedKanjiBand:preferences.selectedLevel)),[mode,setMode]=useState<Mode>('mixed'),[length,setLength]=useState(kanji?4:5),[typed,setTyped]=useState('');
 const [round,setRound]=useState<Round|null>(null),[finished,setFinished]=useState(false),[saving,setSaving]=useState(false),[error,setError]=useState(''),[inspecting,setInspecting]=useState(false);
 const saveLock=useRef(false),pickingLock=useRef(false),startLock=useRef(false);
 const recent=useMemo(()=>{
  return new Map([...(kanji?kanjiEvidence:contextEvidence)(gameResults)].map(([id,e])=>[id,e.correct]));
 },[gameResults,kanji]);
 const scoped=ITEMS.filter(i=>i.level===level&&(!naturalOnly||naturalUsageIds.has(i.id))&&(mode==='mixed'||i.kind===mode));
 const missed=scoped.filter(i=>recent.get(i.id)===false);
 const chooseNew=()=>{
  const rng=createSeededRng(Date.now());
  const order=(items:Item[])=>shuffleSeeded(items,rng).sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id)));
  if(naturalOnly){start(order(scoped).slice(0,length));return;}
  if(mode==='mixed'){
   const cloze=order(scoped.filter(i=>i.kind==='cloze'));
   const second=order(scoped.filter(i=>i.kind===(kanji?'recall':'meaning')));
   const firstCount=kanji?Math.ceil(length/2):Math.ceil(length*.6);
   start([...cloze.slice(0,firstCount),...second.slice(0,length-firstCount)]);
  }else start(order(scoped).slice(0,length));
 };
 const start=(items:Item[])=>{
  if(startLock.current||!items.length)return;startLock.current=true;
  const rng=createSeededRng(Date.now()),ordered=shuffleSeeded(items,rng);
  setRound({id:(kanji?'kanji-r106-':'context-r93-')+crypto.randomUUID(),level:ordered[0].level,ids:ordered.map(i=>i.id),orders:ordered.map(item=>shuffleSeeded(item.options.map((_,i)=>i),rng)),picks:[],index:0,started:Date.now()});
  setTyped('');setFinished(false);setError('');saveLock.current=false;pickingLock.current=false;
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
  if(round.index<round.ids.length-1){pickingLock.current=false;setTyped('');setRound({...round,index:round.index+1});return;}
  saveLock.current=true;setSaving(true);setError('');
  try{
   const results=round.ids.map((itemId,i)=>({itemId,correct:round.picks[i]===0}));
   const correct=results.filter(r=>r.correct).length,now=new Date();
   const record:GameResultRecord={id:round.id,gameId:kanji?'active-kanji':'context-puzzle',timestamp:now.toISOString(),localDate:toLocalDateString(now),difficulty:'standard',score:correct*100,correctCount:correct,totalCount:results.length,durationMs:Math.max(1000,Date.now()-round.started),contextLevel:round.level,contextItemResults:results};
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
 const name=(kind:Mode)=>kind==='recall'?l('Written recall','한자 표기 회상','Schriftlicher Abruf'):kind==='cloze'&&kanji?l('Character discrimination','한자 구별','Zeichen unterscheiden'):kind==='cloze'?l('Word in a sentence','문장 속 어휘','Wort im Satz'):kind==='meaning'?l('Meaning in context','문맥 속 의미','Bedeutung im Kontext'):l('Mixed','혼합','Gemischt');
 if(round&&finished){
  const wrong=round.ids.filter((_,i)=>round.picks[i]!==0).map(id=>byId.get(id)!);
  return <section className={box} style={card}><h2 className="text-xl font-bold">{l('Round saved','연습 기록 저장됨','Runde gespeichert')}</h2><p className="text-3xl font-bold">{round.ids.length-wrong.length}/{round.ids.length}</p><p className="text-sm">{l('Correct on first attempt; practice only, not a proficiency score.','첫 시도 정답 수입니다. 연습용이며 숙련도 점수가 아닙니다.','Richtige Erstversuche; Übung, kein Kompetenzwert.')}</p>{wrong.length>0&&<div className="space-y-2"><h3 className="font-semibold">{l('Review missed items','오답 복습','Fehler wiederholen')}</h3>{wrong.map(i=><div key={i.id} className="rounded-xl border p-3" style={paper}><p lang="ja" className="font-jp text-lg">{i.model}</p><p className="text-sm">{i.explanation[lang]}</p></div>)}</div>}<div className="flex flex-wrap gap-2">{wrong.length>0&&<button className={btn} style={active} onClick={()=>start(wrong)}><RotateCcw size={16}/>{l('Retry missed items','오답 다시 연습','Fehler erneut üben')} ({wrong.length})</button>}<button className={btn} style={paper} onClick={reset}>{l('New round','새 연습','Neue Runde')}</button></div></section>;
 }
 if(round&&current){
  const stem=current.kind==='meaning'?current.stem.split(/【|】/):null;
  return <section className={box} style={card} data-testid={kanji?"active-kanji-question":"context-r93-question"}>
   <div className="flex flex-wrap items-center justify-between gap-2 text-sm"><span>{round.level} · {name(current.kind)}</span><span>{round.index+1}/{round.ids.length}</span></div>
   <div className="h-2 rounded-full overflow-hidden" style={{background:'var(--stroke)'}}><div className="h-full" style={{background:'var(--appearance-accent)',width:(round.picks.length/round.ids.length*100)+'%'}}/></div>
   <h2 className="text-lg font-semibold">{current.kind==='recall'?l('Write the missing kanji in standard Japanese spelling.','빈칸에 알맞은 한자 표기를 입력하세요.','Schreibe die fehlenden Kanji in der üblichen japanischen Schreibung.'):kanji?l('Choose the correct written form.','올바른 한자 표기를 고르세요.','Wähle die richtige Schreibung.'):current.kind==='cloze'?l('Choose the word that fits.','빈칸에 알맞은 어휘를 고르세요.','Wähle das passende Wort.'):l('Choose the meaning of the highlighted expression.','강조된 표현의 문맥상 뜻을 고르세요.','Wähle die Bedeutung des markierten Ausdrucks.')}</h2>
   <p lang="ja" className="font-jp text-xl sm:text-2xl rounded-xl border p-4 leading-relaxed" style={paper}>{stem?<>{stem[0]}<span className="font-bold underline decoration-2 underline-offset-4">{stem[1]}</span>{stem[2]}</>:current.stem}</p>
   {current.gloss&&<p className="text-base" data-testid="kanji-clue">{current.gloss[lang]} · <span lang="ja">{current.reading}</span></p>}
   {current.kind==='recall'?<form className="space-y-2" onSubmit={e=>{e.preventDefault();if(typed.trim())choose(typed.normalize('NFKC').trim()===current.lemma?0:-1);}}><label className="block font-semibold" htmlFor="kanji-recall">{l('Kanji answer','한자 답안','Kanji-Antwort')}</label><input id="kanji-recall" lang="ja" className="w-full rounded-xl border px-3 py-3 font-jp text-xl" style={paper} value={typed} onChange={e=>setTyped(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&(e.nativeEvent.isComposing||e.nativeEvent.keyCode===229))e.preventDefault();}} disabled={picked!==undefined} autoComplete="off" autoCorrect="off" spellCheck={false}/>{picked===undefined&&<div className="flex flex-wrap gap-2"><button className={btn} style={active} disabled={!typed.trim()} type="submit">{l('Check spelling','표기 확인','Schreibung prüfen')}</button><button className={btn} style={paper} type="button" onClick={()=>choose(-1)}>{l('Show answer','정답 보기','Antwort zeigen')}</button></div>}</form>:<div className="grid gap-2">{round.orders[round.index].map(n=><button key={n} type="button" disabled={picked!==undefined} onClick={()=>choose(n)} lang={current.kind==='cloze'?'ja':lang} className="rounded-xl border p-3 text-left min-h-12 flex justify-between gap-2 items-center disabled:opacity-100" style={picked!==undefined&&n===0?{...paper,borderColor:'#16a34a'}:picked===n?{...paper,borderColor:'#dc2626'}:paper}><span className={current.kind==='cloze'?'font-jp text-lg':'text-base'}>{current.options[n][lang]}</span>{picked!==undefined&&n===0?<CheckCircle2 size={20} color="#16a34a"/>:picked===n?<XCircle size={20} color="#dc2626"/>:null}</button>)}</div>}
   {picked!==undefined&&<div className="rounded-xl border p-4 space-y-3" style={paper} aria-live="polite"><SessionAnchor stageKey={current.id}/>
    <h3 className="font-semibold">{picked===0?l('Correct','정답','Richtig'):l('Compare with the correct answer','정답과 비교','Mit der richtigen Antwort vergleichen')}</h3>
    <div className="flex flex-wrap gap-2 items-center"><span lang="ja" className="font-jp text-xl font-bold">{current.lemma} ({current.reading})</span><AudioButton text={current.lemma} reading={current.reading}/></div>
    <div className="flex flex-wrap gap-2 items-center"><p lang="ja" className="font-jp text-lg flex-1">{current.model}</p><AudioButton text={current.model}/></div>
    {current.collocation&&<div className="rounded-xl border p-3" style={card}><strong lang="ja" className="font-jp text-lg">{current.collocation}</strong> <span lang="ja">{current.collocationReading}</span><p>{current.collocationMeaning?.[lang]}</p><p className="text-sm">{l('Linked dictionary sense','연결된 사전 의미','Verknüpfte Wörterbuchbedeutung')} {(current.senseIndex??0)+1}</p></div>}
    <p className="text-sm">{current.translation[lang]}</p><p className="text-base">{current.explanation[lang]}</p>
    {current.kanjiLiterals?.map(c=><button key={c} className={btn} style={paper} onClick={()=>setInspectedKanjiLiteral(c)}><BookOpen size={16}/>{c} · {l('Character details','한자 상세','Zeichendetails')}</button>)}
    {current.lexemeId&&<button className={btn} style={paper} onClick={()=>void inspect()} disabled={inspecting}><BookOpen size={16}/>{l('Inspect dictionary entry','사전 항목 보기','Wörterbucheintrag ansehen')}</button>}
    <button className={btn} style={active} disabled={saving||inspecting} onClick={()=>void next()}>{saving?l('Saving…','저장 중…','Speichert…'):round.index===round.ids.length-1?l('Save round','연습 기록 저장','Runde speichern'):l('Next question','다음 문항','Nächste Frage')}<ArrowRight size={16}/></button>
   </div>}
   {error&&<p role="status" className="text-sm">{error}</p>}
   <details className="text-sm"><summary className="cursor-pointer">{l('End round','연습 종료','Runde beenden')}</summary><p className="my-2">{l('This incomplete round will not be saved.','완료하지 않은 이번 연습은 저장되지 않습니다.','Diese unvollständige Runde wird nicht gespeichert.')}</p><button className={btn} style={paper} onClick={reset} disabled={saving||inspecting}>{l('Discard round','연습 취소','Runde verwerfen')}</button></details>
  </section>
 }
 return <section className={box} style={card} data-testid={kanji?"active-kanji-studio":"context-r93-studio"}>
  <h2 className="text-2xl font-bold">{kanji?l('Active kanji','한자 능동 연습','Aktives Kanji-Training'):l('Contextual vocabulary','문맥 어휘 연습','Wortschatz im Kontext')}</h2>
  <p className="text-sm">{kanji?l('40 context-based questions. Write from memory on paper before typing if you want handwriting practice; typed spelling only is graded.','문맥 기반 40문항입니다. 손글씨 연습을 원하면 입력 전에 종이에 써 보세요. 입력한 표기만 채점합니다.','40 Kontextaufgaben. Für Handschrifttraining erst auf Papier schreiben, dann eintippen; bewertet wird nur die Eingabe.'):l('150 questions, 30 per level, including 50 sense-linked natural collocations.','레벨별 30문항, 총 150문항이며 의미별 자연스러운 연어 50문항을 포함합니다.','150 Aufgaben, 30 pro Niveau, darunter 50 bedeutungsspezifische natürliche Kollokationen.')}</p>
  {!kanji&&<div className="flex flex-wrap gap-2"><button className={btn} style={!naturalOnly?active:paper} aria-pressed={!naturalOnly} onClick={()=>{setNaturalOnly(false);setMode('mixed')}}>{l('All context questions','전체 문맥 문제','Alle Kontextfragen')}</button><button className={btn} style={naturalOnly?active:paper} aria-pressed={naturalOnly} onClick={()=>{setNaturalOnly(true);setMode('cloze')}}>{l('Natural collocations','자연스러운 연어','Natürliche Kollokationen')} · 50</button></div>}
  {requested&&level===requested.level&&<div className="rounded-xl border p-3 flex flex-wrap gap-2 items-center justify-between" style={paper}><div><p className="text-sm font-semibold">{l('Recommended exact item','추천 문항','Empfohlene Einzelaufgabe')}</p><span className="text-sm">{requested.level} · {name(requested.kind)}</span></div><button className={btn} style={active} onClick={()=>start([requested])}>{l('Practice this item','해당 문항 연습','Aufgabe üben')}<ArrowRight size={16}/></button></div>}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3"><label className="text-sm font-semibold">{l('Level','레벨','Niveau')}<select className="w-full mt-1 min-h-11 rounded-xl border px-3" style={paper} value={level} onChange={e=>setLevel(e.target.value as CEFRLevel)}>{levels.map(x=><option key={x}>{x}</option>)}</select></label>
  <label className="text-sm font-semibold">{l('Question type','문항 유형','Aufgabentyp')}<select className="w-full mt-1 min-h-11 rounded-xl border px-3" style={paper} value={mode} onChange={e=>setMode(e.target.value as Mode)}>{((kanji?['mixed','recall','cloze']:naturalOnly?['mixed','cloze']:['mixed','cloze','meaning']) as Mode[]).map(x=><option key={x} value={x}>{name(x)}</option>)}</select></label>
  <label className="text-sm font-semibold">{l('Round size','문항 수','Rundengröße')}<select className="w-full mt-1 min-h-11 rounded-xl border px-3" style={paper} value={length} onChange={e=>setLength(Number(e.target.value))}>{(kanji?[4,8]:[5,10,20]).map(x=><option key={x}>{x}</option>)}</select></label></div>
  <div className="grid grid-cols-2 gap-2"><div className="rounded-xl border p-3" style={paper}><strong className="text-xl">{scoped.filter(i=>recent.has(i.id)).length}/{scoped.length}</strong><p className="text-sm">{l('Attempted','연습한 문항','Bearbeitet')}</p></div><div className="rounded-xl border p-3" style={paper}><strong className="text-xl">{missed.length}</strong><p className="text-sm">{l('Latest answer missed','최근 오답','Zuletzt falsch')}</p></div></div>
  <div className="flex flex-wrap gap-2"><button className={btn} style={active} onClick={chooseNew}>{l('Start','시작','Start')} ({Math.min(length,scoped.length)})<ArrowRight size={16}/></button>{missed.length>0&&<button className={btn} style={paper} onClick={()=>start(missed)}><RotateCcw size={16}/>{l('Retry previous misses','이전 오답 복습','Frühere Fehler üben')} ({missed.length})</button>}</div>
 </section>;
}
