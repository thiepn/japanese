import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,CheckCircle2,RotateCcw,Volume2} from 'lucide-react';
import type {LevelId,PersistedAppState,PracticeActivityRecord,UiLanguage} from '../types/curriculum';
import {registerBank,registerById,registerEvidence} from '../data/registerBank';
import {createAttemptSeed,getOptionPermutation} from '../utils/optionPermutation';
import {t3} from '../utils/i18n';
import {speakJapaneseSentence,cancelSpeech,isAudioGenerationCurrent} from '../utils/audio';

const card='rounded-2xl border p-4 sm:p-6 space-y-4';
const button='inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-50';
const neutral={background:'var(--paper)',color:'var(--ink)',borderColor:'var(--stroke)'};
const surface={background:'var(--card)',color:'var(--ink)',borderColor:'var(--stroke)'};
const strong={background:'var(--appearance-accent)',color:'var(--appearance-button-ink)',borderColor:'var(--appearance-accent)'};
type Props={appState:PersistedAppState;lang:UiLanguage;level:LevelId;onRecord?:(r:PracticeActivityRecord)=>void};

export function RegisterStudio({appState,lang,level,onRecord}:Props){
 const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
 const items=registerBank.filter(i=>i.level===level);
 const evidence=registerEvidence(appState.practiceHistory??[]);
 const [active,setActive]=useState(()=>{
  const requested=new URLSearchParams(location.search).get('registerItem');
  return items.find(i=>i.id===requested)?.id??items.find(i=>evidence.get(i.id)?.outcomes.incorrect)?.id??items.find(i=>!evidence.has(i.id))?.id??items[0]?.id;
 });
 const [seed,setSeed]=useState(()=>createAttemptSeed('register-r102'));
 const [choicesShown,setChoicesShown]=useState(false);
 const [picked,setPicked]=useState<number|null>(null);
 const [audioError,setAudioError]=useState('');
 const answered=useRef<string|null>(null);
 const token=useRef<number|null>(null);
 const stopAudio=()=>{if(token.current!==null&&isAudioGenerationCurrent(token.current))cancelSpeech();token.current=null;};
 useEffect(()=>()=>stopAudio(),[seed]);
 const item=registerById.get(active??'');
 if(!item||item.level!==level)return null;
 const choose=(id:string)=>{stopAudio();setActive(id);setSeed(createAttemptSeed('register-r102'));setChoicesShown(false);setPicked(null);setAudioError('');answered.current=null;};
 const completed=items.filter(i=>evidence.has(i.id)).length;
 const misses=items.filter(i=>evidence.get(i.id)?.outcomes.incorrect===1);
 const result=picked===null?null:picked===item.correctIndex;
 const grade=(index:number)=>{
  if(!choicesShown||picked!==null||answered.current===seed)return;
  answered.current=seed;setPicked(index);
  onRecord?.({id:seed+':'+item.id,format:'register_choice',completedAt:new Date().toISOString(),level,itemId:item.id,totalItems:1,assistedCount:0,outcomes:index===item.correctIndex?{correct:1}:{incorrect:1}});
 };
 const next=()=>{
  const position=items.findIndex(i=>i.id===item.id);
  const shifted=Array.from({length:items.length-1},(_,n)=>items[(position+1+n)%items.length]);
  const target=shifted.find(i=>!evidence.has(i.id))??shifted.find(i=>evidence.get(i.id)?.outcomes.incorrect===1)??shifted[0];
  if(target)choose(target.id);
 };
 const status=(id:string)=>evidence.get(id)?.outcomes.correct?l('Matched','적합한 응답','Passend'):evidence.get(id)?.outcomes.incorrect?l('Retry','다시 연습','Erneut üben'):l('New','미시도','Neu');
 const order=getOptionPermutation(seed,item.id,item.options.length);
 return <section style={surface} className={card} data-testid="register-r102-studio">
  <div className="flex flex-wrap gap-3 items-start justify-between">
   <div><h2 className="text-2xl font-bold">{l('Register & politeness','문체와 경어','Register & Höflichkeit')}</h2><p className="mt-1 text-sm" style={{color:'var(--muted)'}}>{level} · {completed}/{items.length} {l('attempted','시도함','bearbeitet')} · {misses.length} {l('to revisit','다시 연습','zu wiederholen')}</p></div>
   {misses.length>0&&<button type="button" className={button} style={neutral} onClick={()=>choose(misses[0].id)}><RotateCcw size={16}/>{l('Retry a missed situation','오답 상황 다시 연습','Fehlerhafte Situation wiederholen')}</button>}
  </div>
  <button className={button} style={neutral} onClick={()=>window.japaneseNavigate('/?module=bunshou&section=practice&tab=register&pragmatics=1&level='+level)}>{l('Conversational pragmatics','실전 회화의 맥락','Gesprächspragmatik')}<ArrowRight size={16}/></button>
  <label className="block text-sm font-semibold">{l('Situation','상황','Situation')}<select className="mt-2 w-full min-h-11 rounded-xl border px-3 py-2" style={neutral} value={item.id} onChange={e=>choose(e.target.value)}>{items.map(i=><option key={i.id} value={i.id}>{i.title[lang]} · {status(i.id)}</option>)}</select></label>
  <div className="rounded-2xl border p-4 space-y-3" style={neutral}>
   <h3 className="text-lg font-semibold">{item.title[lang]}</h3>
   <p className="text-base">{item.scenario[lang]}</p>
   {!choicesShown?<div className="space-y-2">
    <p className="text-sm">{l('Try saying a response first. Then compare the options for this particular setting.','먼저 직접 답을 말해 보세요. 그다음 이 상황에 알맞은 선택지를 비교하세요.','Sprich zuerst selbst eine Antwort. Vergleiche danach die Optionen für diese konkrete Situation.')}</p>
    <button type="button" className={button} style={strong} onClick={()=>setChoicesShown(true)}>{l('Compare responses','응답 비교','Antworten vergleichen')}<ArrowRight size={16}/></button>
   </div>:<div className="grid gap-2" role="group" aria-label={l('Best fit for this situation','이 상황에 가장 적합한 응답','Passendste Antwort für diese Situation')}>
    {order.map(index=>{
     const isModel=picked!==null&&index===item.correctIndex,isWrong=picked===index&&result===false;
     return <button type="button" key={index} disabled={picked!==null} aria-pressed={picked===index} onClick={()=>grade(index)}
      className="min-h-12 rounded-xl border p-3 text-left flex flex-wrap items-center gap-2 disabled:cursor-default"
      style={isModel?{...surface,borderColor:'var(--appearance-accent)',boxShadow:'inset 3px 0 var(--appearance-accent)'}:isWrong?{...surface,borderColor:'var(--vermilion)'}:surface}>
      <span className="font-jp text-lg flex-1 min-w-0" lang="ja">{item.options[index]}</span>
      {isModel&&<span className="text-sm font-semibold inline-flex items-center gap-1"><CheckCircle2 size={16}/>{l('Best fit','가장 적합','Am passendsten')}</span>}
      {isWrong&&<span className="text-sm font-semibold">{l('Your choice','내 선택','Deine Wahl')}</span>}
     </button>;
    })}
   </div>}
  </div>
  {picked!==null&&<div className="rounded-xl border p-4 space-y-3" style={neutral} aria-live="polite" data-testid="register-feedback">
   <h4 className="text-lg font-semibold">{result?l('Fits this situation','이 상황에 적합합니다','Passt zur Situation'):l('A different register fits better','다른 문체가 더 적합합니다','Ein anderes Register passt besser')}</h4>
   <p className="text-base">{item.explanation[lang]}</p>
   <p className="text-sm" style={{color:'var(--muted)'}}>{l('This compares the supplied choices in the stated context; other natural responses can be valid.','제시된 상황과 선택지를 기준으로 비교한 결과입니다. 다른 자연스러운 응답도 가능합니다.','Bewertet werden die angebotenen Antworten im genannten Kontext; andere natürliche Antworten können ebenfalls passen.')}</p>
   <button className={button} style={surface} type="button" onClick={()=>{stopAudio();setAudioError('');token.current=speakJapaneseSentence(item.options[item.correctIndex],0.9,undefined,undefined,msg=>setAudioError(msg),appState.settings.preferredVoiceURI,lang);}}><Volume2 size={17}/>{l('Listen to model','예시 듣기','Modell anhören')}</button>
   {audioError&&<p role="status" className="text-sm">{audioError}</p>}
  </div>}
  <div className="flex flex-wrap gap-2">
   {picked!==null&&<button className={button} style={neutral} type="button" onClick={()=>choose(item.id)}><RotateCcw size={16}/>{l('Try this again','이 상황 다시 연습','Diese Situation wiederholen')}</button>}
   <button className={button} style={picked===null?neutral:strong} type="button" onClick={next}>{picked===null?l('Skip without recording','기록 없이 건너뛰기','Ohne Eintrag überspringen'):l('Next situation','다음 상황','Nächste Situation')}<ArrowRight size={16}/></button>
  </div>
 </section>;
}
