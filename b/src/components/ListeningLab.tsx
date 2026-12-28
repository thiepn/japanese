import {SessionAnchor} from '../../../Learning';
import React, {useEffect,useRef,useState} from 'react';
import {Headphones, Volume2, Square, RotateCcw, ChevronLeft, ChevronRight} from 'lucide-react';
import data from '../data/listeningR71.json';
import {ALL_LEVELS, LevelId, PracticeActivityRecord, UiLanguage} from '../types/curriculum';
import {cancelSpeech} from '../utils/audio';
import {playListening,findListeningPack,recordingAvailable} from '../utils/nativeListening';
import {t3} from '../utils/i18n';
import {JapaneseTextarea} from './JapaneseInput';
import {readListeningDraft,saveListeningDraft} from '../utils/listeningDraft';
import {permuteOptions, createAttemptSeed} from '../utils/optionPermutation';

type Localized=Record<UiLanguage,string>;
type Skill='detail'|'main'|'intent'|'action';
type ListeningItem={id:string;level:LevelId;title?:Localized;skill?:Skill;script:string;question:Localized;options:Record<UiLanguage,string[]>;correctIndex:number;explanation:Localized};
const bank=data as ListeningItem[];
const skillNames:Record<Skill,Localized>={
  detail:{en:'Key detail',ko:'세부 정보',de:'Einzelinformation'},
  main:{en:'Main idea',ko:'핵심 내용',de:'Kernaussage'},
  intent:{en:'Speaker intention',ko:'화자 의도',de:'Absicht'},
  action:{en:'Next action',ko:'다음 행동',de:'Nächste Handlung'}
};
import type {ResumableSessionCheckpoint} from '../utils/navigation';
type LabDraft={course:LevelId;index:number;heard:boolean;revealed:boolean;picked:number|null;assisted:boolean;seed:string;seen:string[];dictation:string;dictationOpen:boolean};
type Props={checkpoint?:ResumableSessionCheckpoint;onSave?:(cp:ResumableSessionCheckpoint)=>void;onClear?:(id:string)=>void;lang:UiLanguage; level:LevelId; rate:number; voice?:string; progress?:Record<string,{independentCorrect:boolean;attempts?:number}>; onRecord?: (r:PracticeActivityRecord)=>void};
export const ListeningLab:React.FC<Props> = ({lang,level,rate,voice,progress,onRecord,checkpoint,onSave,onClear}) => {
  const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
  const params=new URLSearchParams(location.search),draftKey=useRef('lab:'+String(params.get('listen')??params.get('level')??level)).current;
  const [prior]=useState(()=>{const saved=checkpoint?.listeningState as {key:string;state:LabDraft}|undefined;const d=(saved&&(saved.key===draftKey||params.get('resumeListening')==='1')?saved.state:undefined)??readListeningDraft<LabDraft>(draftKey);return d&&ALL_LEVELS.includes(d.course)&&Number.isInteger(d.index)&&d.index>=0&&d.index<bank.filter(x=>x.level===d.course).length&&typeof d.seed==='string'&&Array.isArray(d.seen)&&d.seen.every(x=>typeof x==='string')&&typeof d.dictation==='string'&&[null,0,1,2,3].includes(d.picked)?d:undefined;});
  const [open,setOpen]=useState(()=>new URLSearchParams(location.search).get("lab")==="1");
  const [course,setCourse]=useState<LevelId>(()=>prior?.course??(bank.find(x=>x.id===new URLSearchParams(location.search).get("listen"))?.level||ALL_LEVELS.find(x=>x===new URLSearchParams(location.search).get("level"))||level));
  const firstUnfinished=(list:ListeningItem[])=>Math.max(0,list.findIndex(x=>!progress?.[x.id]?.independentCorrect));
  const [index,setIndex]=useState(()=>{
    if(prior)return prior.index;
    const list=bank.filter(x=>x.level===course);
    const explicit=list.findIndex(x=>x.id===new URLSearchParams(location.search).get("listen"));
    return explicit>=0?explicit:firstUnfinished(list);
  });
  const [heard,setHeard]=useState(Boolean(prior?.heard));
  const [playing,setPlaying]=useState(false);
  const [revealed,setRevealed]=useState(Boolean(prior?.revealed));
  const [picked,setPicked]=useState<number|null>(prior?.picked??null);
  const [assistedResult,setAssistedResult]=useState(Boolean(prior?.assisted));
  const [notice,setNotice]=useState('');
  const [dictation,setDictation]=useState(prior?.dictation??''),[dictationOpen,setDictationOpen]=useState(Boolean(prior?.dictationOpen));
  const [seed,setSeed]=useState(()=>prior?.seed??createAttemptSeed('listening-lab'));
  const generation=useRef(0);
  const playback=useRef<(()=>void)|null>(null);
  const [source,setSource]=useState<'device'|'recording'>('device');
  const submitted=useRef(prior?.picked!==undefined&&prior.picked!==null);
  const started=useRef(false);
  const modelSeen=useRef(new Set<string>(prior?.seen??[]));
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const items=bank.filter(x=>x.level===course);
  const item=items[index%items.length];
  useEffect(()=>{const state={course,index,heard,revealed,picked,assisted:assistedResult,seed,seen:[...modelSeen.current],dictation,dictationOpen};saveListeningDraft(draftKey,state);if(open&&(heard||revealed||picked!==null||dictation||dictationOpen||state.seen.length))onSave?.({id:'active-listening-lab',kind:'reading',level:course,updatedAt:new Date().toISOString(),titleEn:'Listening Lab',titleKo:'듣기 연습',titleDe:'Hörlabor',listeningState:{key:draftKey,state}});},[draftKey,course,index,heard,revealed,picked,assistedResult,seed,dictation,dictationOpen,open,onSave]);
  useEffect(()=>{let active=true;const pack=findListeningPack(item.id);setSource('device');if(pack)void recordingAvailable(pack,item.script).then(ok=>{if(active&&ok)setSource('recording')});return()=>{active=false}},[item.id]);
  const title=(x:ListeningItem,n:number)=>x.title?.[lang]||l('Situation '+(n+1),'상황 '+(n+1),'Situation '+(n+1));
  const completed=items.filter(x=>progress?.[x.id]?.independentCorrect).length;
  const totalCompleted=bank.filter(x=>progress?.[x.id]?.independentCorrect).length;
  const nextUnfinished=Array.from({length:items.length-1},(_,i)=>(index+i+1)%items.length).find(i=>!progress?.[items[i].id]?.independentCorrect);
  const repeat=modelSeen.current.has(item.id)&&!revealed&&picked===null;
  const stop=()=>{
    generation.current++;playback.current?.();playback.current=null;
    if(timer.current!==null)clearTimeout(timer.current);
    timer.current=null;started.current=false;cancelSpeech();setPlaying(false);
  };
  const reset=()=>{
    onClear?.('active-listening-lab');stop();setHeard(false);setRevealed(false);setPicked(null);setAssistedResult(false);setNotice('');
    setSeed(createAttemptSeed('listening-lab'));submitted.current=false;setDictation('');setDictationOpen(false);
  };
  const choose=(i:number)=>{reset();setIndex(i);};
  useEffect(()=>()=>{playback.current?.();generation.current++;if(timer.current!==null)clearTimeout(timer.current);if(started.current||timer.current!==null)cancelSpeech();},[]);
  const play=(slow=false,turn?:number)=>{
    stop();setNotice('');
    const script=turn===undefined?item.script:item.script.split('\n')[turn];
    setPlaying(true);
    const token=generation.current;
    const fail=(reason:string)=>{
      if(generation.current!==token)return;
      stop();setNotice(reason);
    };
    timer.current=setTimeout(()=>fail(l('No Japanese audio was confirmed. Retry or reveal the transcript.','일본어 음성 재생이 확인되지 않았습니다. 다시 시도하거나 원문을 보세요.','Keine japanische Wiedergabe bestätigt. Erneut versuchen oder Text anzeigen.')),Math.max(20000,script.length*(slow?650:450)));
    playback.current=playListening(item.id,item.script,turn,slow?Math.min(rate,.75):rate,lang,voice,
      ()=>{if(generation.current===token)started.current=true;},
      ()=>{if(generation.current!==token)return;if(!started.current){fail(l('Playback could not be confirmed.','재생을 확인할 수 없습니다.','Wiedergabe nicht bestätigt.'));return;}if(timer.current!==null)clearTimeout(timer.current);timer.current=null;setPlaying(false);started.current=false;if(turn===undefined)setHeard(true);},
      fail,setSource);
  };
  const answer=(n:number)=>{
    if(submitted.current||(!heard&&!revealed)||playing)return;
    const assisted=revealed||modelSeen.current.has(item.id);
    submitted.current=true;setPicked(n);setAssistedResult(assisted);modelSeen.current.add(item.id);
    onRecord?.({id:'listen-'+seed+'-'+item.id,format:'passage_listening',completedAt:new Date().toISOString(),level:course,itemId:item.id,outcomes:{[n===item.correctIndex?'correct':'incorrect']:1},assistedCount:assisted?1:0,totalItems:1});
  };
  const btn='inline-flex items-center justify-center gap-2 min-h-11 px-3 py-2 rounded-xl border border-[var(--stroke)] bg-[var(--paper)] text-[var(--ink)] text-sm font-medium disabled:opacity-45';
  const transcriptVisible=revealed||picked!==null;
  return <section data-testid="listening-r87" className="border border-[var(--stroke)] bg-[var(--card)] text-[var(--ink)] rounded-2xl p-4 sm:p-5 space-y-4">
    <button type="button" className="flex items-center justify-between w-full text-left font-semibold gap-2 min-h-11" aria-expanded={open} onClick={()=>{if(open)stop();setOpen(v=>!v);}}>
      <span className="flex items-center gap-2"><Headphones className="w-5 h-5 text-[var(--appearance-accent)] shrink-0"/>{l(`Listening Lab · ${bank.length} situations`,`듣기 연습 · 상황 ${bank.length}개`,`Hörlabor · ${bank.length} Situationen`)}</span><span>{open?'−':'+'}</span>
    </button>
    {open&&<>
      <button type="button" className={btn} onClick={()=>window.japaneseNavigate('/?module=bunshou&section=reading&lab=1&depth=1&level='+course)}>{l('Listening depth · 3 questions per passage','심화 듣기 · 지문별 3문항','Vertieftes Hören · 3 Fragen pro Text')}<ChevronRight size={16}/></button>
      <div className="space-y-2">
        <div className="flex justify-between items-center flex-wrap gap-2 text-sm"><strong>{l('Listening progress','듣기 진도','Hörfortschritt')}</strong><span>{totalCompleted}/{bank.length} {l('correct independently','독립 정답','selbstständig richtig')}</span></div>
        <progress className="w-full h-2 accent-[var(--appearance-accent)]" max={bank.length} value={totalCompleted} aria-label={l('Independent listening progress','독립 듣기 진도','Selbstständiger Hörfortschritt')}/>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-[8rem_minmax(0,1fr)] gap-3">
        <label className="grid gap-1 text-sm font-medium">{l('Level','레벨','Niveau')}
          <select className={btn} value={course} onChange={e=>{const chosen=e.target.value as LevelId;reset();setCourse(chosen);setIndex(firstUnfinished(bank.filter(x=>x.level===chosen)));}}>{ALL_LEVELS.map(v=><option key={v}>{v}</option>)}</select>
        </label>
        <label className="grid gap-1 text-sm font-medium min-w-0">{l('Situation','상황','Situation')}
          <select className={btn+' w-full min-w-0'} value={index} onChange={e=>choose(Number(e.target.value))}>{items.map((x,i)=><option key={x.id} value={i}>{i+1}. {title(x,i)}{progress?.[x.id]?.independentCorrect?' ✓':''}</option>)}</select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span>{index+1}/{items.length} · {completed}/{items.length} {l('independent','독립 정답','selbstständig')}</span>
        <button type="button" aria-label={l('Previous situation','이전 상황','Vorherige Situation')} className={btn+' ml-auto'} onClick={()=>choose((index-1+items.length)%items.length)}><ChevronLeft size={18}/></button>
        <button type="button" aria-label={l('Next situation','다음 상황','Nächste Situation')} className={btn} onClick={()=>choose((index+1)%items.length)}><ChevronRight size={18}/></button>
        <button type="button" disabled={nextUnfinished===undefined} className={btn} onClick={()=>{if(nextUnfinished!==undefined)choose(nextUnfinished)}}>{l('Next unfinished','다음 미완료','Nächste offene')}</button>
      </div>
      <div className="rounded-xl border border-[var(--stroke)] bg-[var(--paper)] p-4 space-y-3">
        <div className="flex justify-between items-start gap-2 flex-wrap"><h3 className="font-bold text-lg">{title(item,index)}</h3>{item.skill&&<span className="text-sm text-[var(--muted)]">{skillNames[item.skill][lang]}</span>}</div>
        <p className="text-sm text-[var(--muted)]">{source==='recording'?l('Native recording downloaded','원어민 녹음 다운로드됨','Muttersprachleraufnahme heruntergeladen'):l('Device-generated Japanese speech · speaker labels omitted','기기 합성 일본어 음성 · 화자 표기 생략','Synthetische japanische Gerätestimme · ohne Sprecherangaben')}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="inline-flex items-center gap-2 min-h-12 px-4 py-2 rounded-xl font-semibold bg-[var(--appearance-accent)] text-[var(--appearance-button-ink)]" onClick={()=>playing?stop():play()}>{playing?<Square size={19}/>:<Volume2 size={19}/>} {playing?l('Stop','중지','Stopp'):heard?l('Replay','다시 듣기','Erneut hören'):l('Listen','듣기','Anhören')}</button>
          <button type="button" className={btn} onClick={()=>play(true)}>{l('Slow playback','느리게 듣기','Langsam abspielen')}</button>
          <button type="button" className={btn} disabled={transcriptVisible} onClick={()=>{stop();modelSeen.current.add(item.id);setRevealed(true)}}>{l('Reveal transcript (assisted)','원문 보기 (보조)','Text zeigen (mit Hilfe)')}</button>
        </div>
        {notice&&<p role="status" className="text-sm text-[var(--muted)]">{notice}</p>}
        {repeat&&<p role="status" className="text-sm text-[var(--muted)]">{l('Practice repeat: you have already seen the model in this visit.','반복 연습: 이번 방문에서 이미 정답 원문을 보았습니다.','Übungswiederholung: Du hast den Modelltext in diesem Besuch bereits gesehen.')}</p>}
        {!heard&&!revealed&&<p className="text-sm text-[var(--muted)]">{l('Complete playback to unlock the choices, or reveal the transcript for assisted practice.','재생을 끝까지 듣거나 원문을 공개해 보조 연습을 하세요.','Höre die Wiedergabe vollständig oder zeige den Text für unterstütztes Üben.')}</p>}
      </div>
      {heard&&<div className="rounded-xl border border-[var(--stroke)] p-3 space-y-2">
        <button type="button" className={btn} aria-expanded={dictationOpen} onClick={()=>setDictationOpen(v=>!v)}>{l('Dictation (optional)','받아쓰기 (선택)','Diktat (optional)')}</button>
        {dictationOpen&&<><label className="block text-sm">{l('Write what you heard in Japanese','들은 일본어를 적으세요','Schreibe auf Japanisch, was du gehört hast')}<JapaneseTextarea maxLength={2000} value={dictation} onValueChange={setDictation} className="mt-2 block w-full min-h-24 rounded-xl border border-[var(--stroke)] bg-[var(--paper)] p-3 font-jp"/></label>{!transcriptVisible&&<button type="button" className={btn} disabled={!dictation.trim()||playing} onClick={()=>{stop();modelSeen.current.add(item.id);setRevealed(true)}}>{l('Compare with transcript (assisted)','대본과 비교 (도움)','Mit Transkript vergleichen (unterstützt)')}</button>}{transcriptVisible&&<p className="text-sm">{l('Compare wording and particles yourself; kanji and kana variants may both be valid.','표현과 조사를 직접 비교하세요. 한자와 가나 표기가 모두 맞을 수 있습니다.','Vergleiche Wortlaut und Partikeln selbst; Kanji- und Kana-Varianten können beide richtig sein.')}</p>}</>}
      </div>}
      <h3 className="font-semibold text-base">{item.question[lang]}</h3>
      <div className="grid gap-2 sm:grid-cols-2">{permuteOptions(item.options[lang],seed,item.id).map(o=><button type="button" key={o.logicalIndex} aria-pressed={picked===o.logicalIndex} data-feedback-result={picked!==null?(o.logicalIndex===item.correctIndex?"correct":picked===o.logicalIndex?"incorrect":undefined):undefined} disabled={picked!==null||(!heard&&!revealed)||playing} onClick={()=>answer(o.logicalIndex)} className={`min-h-12 p-3 rounded-xl border text-left text-sm disabled:cursor-default ${picked!==null&&o.logicalIndex===item.correctIndex?'border-emerald-500 bg-emerald-50 text-emerald-900':picked===o.logicalIndex?'border-rose-500 bg-rose-50 text-rose-900':'bg-[var(--paper)] border-[var(--stroke)] disabled:opacity-55'}`}>{o.label}</button>)}</div>
      {picked!==null&&<div role="status" className="p-3 rounded-xl border border-[var(--stroke)] bg-[var(--paper)] space-y-2 text-sm"><SessionAnchor stageKey={item.id}/>
        <p><strong>{picked===item.correctIndex?l('Correct','정답','Richtig'):l('Review the clue','단서를 확인하세요','Prüfe den Hinweis')}: </strong>{item.explanation[lang]} {assistedResult&&l('(Assisted practice)','(보조 연습)','(Unterstütztes Üben)')}</p>
        <div className="flex flex-wrap gap-2"><button type="button" className={btn} onClick={reset}><RotateCcw size={16}/>{l('Retry for practice','다시 연습','Nochmals üben')}</button><button type="button" className={btn} onClick={()=>choose(nextUnfinished??((index+1)%items.length))}>{l('Continue','계속','Weiter')}<ChevronRight size={16}/></button></div>
      </div>}
      {transcriptVisible&&<section className="p-3 rounded-xl border border-[var(--stroke)] bg-[var(--paper)] space-y-2">
        <h4 className="font-semibold text-sm">{l('Transcript · replay individual turns','원문 · 문장별 다시 듣기','Text · einzelne Gesprächsbeiträge hören')}</h4>
        {item.script.split('\n').map((line,i)=><div key={i} className="flex gap-2 items-center border-t border-[var(--stroke)] pt-2"><span className="flex-1 leading-relaxed break-words" lang="ja">{line}</span><button type="button" aria-label={l(`Play turn ${i+1}`,`${i+1}번째 발화 재생`,`Beitrag ${i+1} abspielen`)} className={btn+' shrink-0'} onClick={()=>play(false,i)}><Volume2 size={18}/></button></div>)}
      </section>}
    </>}
  </section>;
};
