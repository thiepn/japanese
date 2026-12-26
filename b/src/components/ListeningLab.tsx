import React, {useEffect, useRef, useState} from 'react';
import {Headphones, Volume2, Square} from 'lucide-react';
import bank from '../data/listeningR71.json';
import {ALL_LEVELS, LevelId, PracticeActivityRecord, UiLanguage} from '../types/curriculum';
import {cancelSpeech, getAudioStatus, speakJapaneseSentence} from '../utils/audio';
import {t3} from '../utils/i18n';
import {permuteOptions, createAttemptSeed} from '../utils/optionPermutation';

type Props={lang:UiLanguage; level:LevelId; rate:number; voice?:string; progress?:Record<string,{independentCorrect:boolean}>; onRecord?: (r:PracticeActivityRecord)=>void};
export const ListeningLab:React.FC<Props> = ({lang,level,rate,voice,progress,onRecord}) => {
  const [open,setOpen]=useState(()=>new URLSearchParams(location.search).get("lab")==="1");
  const [course,setCourse]=useState<LevelId>(()=>(bank.find(x=>x.id===new URLSearchParams(location.search).get("listen"))?.level as LevelId)||level);
  const [index,setIndex]=useState(()=>{
    const list=bank.filter(x=>x.level===course);
    const explicit=list.findIndex(x=>x.id===new URLSearchParams(location.search).get("listen"));
    return explicit>=0?explicit:Math.max(0,list.findIndex(x=>!progress?.[x.id]?.independentCorrect));
  });
  const [heard,setHeard]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [revealed,setRevealed]=useState(false);
  const [picked,setPicked]=useState<number|null>(null);
  const [notice,setNotice]=useState('');
  const [seed,setSeed]=useState(()=>createAttemptSeed('listening-lab'));
  const generation=useRef(0);
  const submitted=useRef(false);
  const started=useRef(false);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const items=bank.filter(x=>x.level===course);
  const item=items[index%items.length];
  const stop=()=>{
    generation.current++;
    if(timer.current!==null) clearTimeout(timer.current);
    timer.current=null; started.current=false; cancelSpeech(); setPlaying(false);
  };
  const reset=()=>{
    stop(); setHeard(false); setRevealed(false); setPicked(null); setNotice('');
    setSeed(createAttemptSeed('listening-lab')); submitted.current=false;
  };
  useEffect(()=>()=>{generation.current++;if(timer.current!==null)clearTimeout(timer.current); if(started.current || timer.current!==null)cancelSpeech();},[]);
  const play=(slow=false)=>{
    stop(); setNotice(''); started.current=false;
    if (!getAudioStatus(voice).hasJapaneseVoice) {setNotice(t3(lang,'No Japanese device voice is available. Install a Japanese voice or reveal the transcript.','일본어 기기 음성이 없습니다. 일본어 음성을 설치하거나 원문을 보세요.','Keine japanische Gerätestimme verfügbar. Installiere eine japanische Stimme oder zeige den Text.'));return;}
    setPlaying(true);
    const token=generation.current;
    const fail=(reason:string)=>{
      if(generation.current!==token)return;
      if(timer.current!==null)clearTimeout(timer.current);
      timer.current=null;setPlaying(false);setNotice(reason);
    };
    timer.current=setTimeout(()=>{if(generation.current===token){stop();setNotice(t3(lang,'No Japanese audio was confirmed. Retry or reveal the transcript.','일본어 음성 재생이 확인되지 않았습니다. 다시 시도하거나 원문을 보세요.','Keine japanische Wiedergabe bestätigt. Erneut versuchen oder Text anzeigen.'));}},Math.max(20000,item.script.length*(slow?650:450)));
    speakJapaneseSentence(item.script,slow?Math.min(rate,.75):rate,
      ()=>{if(generation.current===token)started.current=true;},
      ()=>{if(generation.current!==token)return;if(timer.current!==null)clearTimeout(timer.current);timer.current=null;setPlaying(false);if(started.current){setHeard(true);started.current=false;}else fail(t3(lang,'Playback could not be confirmed.','재생을 확인할 수 없습니다.','Wiedergabe nicht bestätigt.'));},
      fail,voice,lang);
  };
  const answer=(n:number)=>{
    if(submitted.current||(!heard&&!revealed))return;
    submitted.current=true;setPicked(n);
    onRecord?.({id:globalThis.crypto?.randomUUID?.()||`listen-${Date.now()}-${Math.random()}`,format:'passage_listening',completedAt:new Date().toISOString(),level:course,itemId:item.id,outcomes:{[n===item.correctIndex?'correct':'incorrect']:1},assistedCount:revealed?1:0,totalItems:1});
  };
  return <section className="border border-[#DFD6C7] dark:border-slate-800 bg-[#FCFBF7] dark:bg-[#141923] rounded-2xl p-4 space-y-3">
    <button type="button" className="flex items-center justify-between w-full text-left font-semibold" aria-expanded={open} onClick={()=>{if(open)stop();setOpen(v=>!v);}}>
      <span className="flex items-center gap-2"><Headphones className="w-5 h-5 text-[#C83E2B]"/>{t3(lang,'Listening Lab · 20 situations','듣기 연습 · 상황 20개','Hörlabor · 20 Situationen')}</span><span>{open?'−':'+'}</span>
    </button>
    {open&&<>
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-xs" htmlFor="listening-r71-course">{t3(lang,'Level','레벨','Niveau')}</label>
        <select id="listening-r71-course" className="border rounded-lg px-2 py-1 bg-white dark:bg-slate-900" value={course} onChange={e=>{reset();setCourse(e.target.value as LevelId);setIndex(0);}}>{ALL_LEVELS.map(l=><option key={l}>{l}</option>)}</select>
        <span className="text-xs">{index+1}/{items.length} · {items.filter(x=>progress?.[x.id]?.independentCorrect).length}/{items.length} {t3(lang,"correct without transcript","원문 없이 정답","richtig ohne Text")}</span>
        <button className="ml-auto border rounded-lg px-3 py-1.5 text-xs" onClick={()=>{reset();setIndex(i=>(i+1)%items.length);}}>{t3(lang,'Next situation','다음 상황','Nächste Situation')}</button>
      </div>
      <p className="text-xs text-stone-600 dark:text-slate-300">{t3(lang,'Listen to synthetic Japanese speech before answering. No recording or native-speaker audio is claimed.','답하기 전에 일본어 기기 음성을 들어 보세요. 실제 녹음이 아닌 합성 음성입니다.','Höre vor dem Antworten die synthetische japanische Stimme. Keine Aufnahme von Muttersprachlern.')}</p>
      <div className="flex flex-wrap gap-2">
        <button className="bg-[#C83E2B] text-white rounded-xl px-4 py-2 text-sm flex items-center gap-1.5" onClick={()=>playing?stop():play()}>{playing?<Square className="w-4 h-4"/>:<Volume2 className="w-4 h-4"/>}{playing?t3(lang,'Stop','중지','Stopp'):t3(lang,'Play','재생','Abspielen')}</button>
        <button className="border rounded-xl px-3 py-2 text-xs" onClick={()=>play(true)}>{t3(lang,'Slow playback','느리게 듣기','Langsam abspielen')}</button>
        <button className="border rounded-xl px-3 py-2 text-xs" disabled={revealed||picked!==null} onClick={()=>setRevealed(true)}>{t3(lang,'Reveal transcript (assisted)','원문 보기 (보조)','Text zeigen (mit Hilfe)')}</button>
      </div>
      {notice&&<p role="status" className="text-xs text-amber-700 dark:text-amber-400">{notice}</p>}
      {!heard&&!revealed&&<p className="text-xs text-stone-500">{t3(lang,'Answer choices unlock after complete playback or assisted transcript reveal.','재생 완료 또는 원문 공개 후 답을 선택할 수 있습니다.','Antworten werden nach vollständiger Wiedergabe oder Textanzeige freigeschaltet.')}</p>}
      {(revealed||picked!==null)&&<p lang="ja" className="font-jp text-sm leading-relaxed p-3 rounded-xl border bg-white dark:bg-slate-900">{item.script}</p>}
      <h3 className="font-semibold text-sm">{item.question[lang]}</h3>
      <div className="grid gap-2 sm:grid-cols-2">{permuteOptions(item.options[lang],seed,item.id).map(o=><button type="button" key={o.logicalIndex} disabled={picked!==null||(!heard&&!revealed)} onClick={()=>answer(o.logicalIndex)} className={`p-3 rounded-xl border text-left text-xs disabled:cursor-default ${picked!==null&&o.logicalIndex===item.correctIndex?'border-emerald-500 bg-emerald-50 text-emerald-900':picked===o.logicalIndex?'border-rose-500 bg-rose-50 text-rose-900':'bg-white dark:bg-slate-900 border-[#DFD6C7] disabled:opacity-60'}`}>{o.label}</button>)}</div>
      {picked!==null&&<p role="status" className="text-xs"><strong>{picked===item.correctIndex?t3(lang,'Correct','정답','Richtig'):t3(lang,'Review the clue','단서를 확인하세요','Prüfe den Hinweis')}: </strong>{item.explanation[lang]} {revealed&&t3(lang,'(Assisted)','(보조 사용)','(Mit Hilfe)')}</p>}
    </>}
  </section>;
};
