import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Eye, Volume2 } from 'lucide-react';
import {readingRecallBank as rawData} from '../data/readingRecallBank';
import { READINGS_BY_ID, type ReadingPassage } from '../data/readings';
import { localizeReadingPassageMeta } from '../data/readingQuizzesKoreanOverlay';
import { ALL_LEVELS, type LevelId, type PersistedAppState, type PracticeActivityRecord, type UiLanguage } from '../types/curriculum';
import type { ResumableSessionCheckpoint } from '../utils/navigation';
import { createAttemptSeed } from '../utils/optionPermutation';
import { t3 } from '../utils/i18n';
import { getReadingBlockDeOverlay, getMissingTranslationNotice } from '../utils/localePacks';
import { cancelSpeech, speakJapaneseSentence } from '../utils/audio';
import { FuriganaText } from './FuriganaText';
import { JapaneseTextarea } from './JapaneseInput';

type Local = Record<UiLanguage,string>;
type Question = { id:string; promptJa:string; prompt:Local; evidence:number[]; answer:Local };
type Lesson = {id:string;passageId:string;prompt:Local;modelJa:string;criteria:Local[];questions:Question[]};
type Phase = 'read'|'evidence'|'retell'|'compare';
type Session = {
  id:string; lessonId:string; phase:Phase; qIndex:number; selected:number[]; results:boolean[];
  translation:boolean; furigana:boolean; supportUsed:boolean; peeked:boolean; sourceOpen:boolean;
  draft:string; spoken:boolean; criteria:number[];
};
const lessons=(rawData as Lesson[]).filter(l=>READINGS_BY_ID[l.passageId]);
const byId=new Map(lessons.map(l=>[l.id,l]));
const checkpointId='active-retell';
const phases:Phase[]=['read','evidence','retell','compare'];
function restore(raw:unknown):Session|null {
  if(!raw || typeof raw!=='object')return null;
  const s=raw as Session, lesson=byId.get(s.lessonId);
  if(!lesson||typeof s.id!=='string'||!phases.includes(s.phase)||!Number.isInteger(s.qIndex)||s.qIndex<0||s.qIndex>=lesson.questions.length||!Array.isArray(s.results)||s.results.some(v=>typeof v!=='boolean')||s.results.length>lesson.questions.length)return null;
  if(s.phase==='read' && s.results.length!==0)return null;
  if(s.phase==='evidence' && ![s.qIndex,s.qIndex+1].includes(s.results.length))return null;
  if((s.phase==='retell'||s.phase==='compare')&&s.results.length!==lesson.questions.length)return null;
  const count=READINGS_BY_ID[lesson.passageId].blocks.length;
  return {...s,selected:Array.isArray(s.selected)?[...new Set(s.selected.filter(n=>Number.isInteger(n)&&n>=0&&n<count))]:[],
    translation:!!s.translation,furigana:!!s.furigana,supportUsed:!!s.supportUsed||!!s.translation||!!s.furigana,peeked:!!s.peeked||!!s.sourceOpen,sourceOpen:!!s.sourceOpen,
    draft:typeof s.draft==='string'?s.draft.slice(0,3000):'',spoken:!!s.spoken,criteria:Array.isArray(s.criteria)?[...new Set(s.criteria.filter(n=>Number.isInteger(n)&&n>=0&&n<lesson.criteria.length))]:[]};
}
interface Props { appState:PersistedAppState; lang:UiLanguage; level:LevelId; onExit:()=>void; onRecord?:(record:PracticeActivityRecord)=>void; onSave?:(cp:ResumableSessionCheckpoint)=>void; onClear?:(id:string)=>void; }
export function ReadingRecallLab({appState,lang,level,onExit,onRecord,onSave,onClear}:Props) {
  const l=(en:string,ko:string,de:string)=>t3(lang,en,ko,de);
  const [course,setCourse]=useState(level);
  const [session,setSession]=useState<Session|null>(()=>{
    const saved=restore((appState.sessionCheckpoints?.[checkpointId] as ResumableSessionCheckpoint|undefined)?.retellState);
    if(saved)return saved;
    const id=typeof window!=='undefined'?new URLSearchParams(location.search).get('recall'):null;
    return id&&byId.has(id)?{id:createAttemptSeed('retell'),lessonId:id,phase:'read',qIndex:0,selected:[],results:[],translation:false,furigana:false,supportUsed:false,peeked:false,sourceOpen:false,draft:'',spoken:false,criteria:[]}:null;
  });
  const [finished,setFinished]=useState<Session|null>(null);
  const recorded=useRef(new Set<string>());
  useEffect(()=>()=>{cancelSpeech();},[]);
  const lesson=session?byId.get(session.lessonId):undefined;
  const passage=lesson?READINGS_BY_ID[lesson.passageId]:undefined;
  const question=lesson&&session?lesson.questions[session.qIndex]:undefined;
  const scored=session?.results[session.qIndex];
  const update=(partial:Partial<Session>)=>setSession(s=>s?{...s,...partial}:s);
  const title=(p:ReadingPassage)=>localizeReadingPassageMeta(p,lang).title;
  useEffect(()=>{
    if(!session||!passage)return;
    onSave?.({id:checkpointId,kind:'reading',updatedAt:new Date().toISOString(),titleEn:'Read & Retell: '+passage.title,titleKo:'읽고 다시 말하기: '+passage.japaneseTitle,titleDe:'Lesen & Nacherzählen: '+passage.japaneseTitle,level:passage.level,unitId:passage.unitId,readingId:passage.id,retellState:session});
  },[session,onSave]);
  const start=(id:string)=>{
    cancelSpeech();setFinished(null);recorded.current.clear();setCourse(READINGS_BY_ID[byId.get(id)!.passageId].level);
    setSession({id:createAttemptSeed('retell'),lessonId:id,phase:'read',qIndex:0,selected:[],results:[],translation:false,furigana:false,supportUsed:false,peeked:false,sourceOpen:false,draft:'',spoken:false,criteria:[]});
  };
  const record=(itemId:string,format:PracticeActivityRecord['format'],outcome:'correct'|'incorrect'|'self_assessed',assisted:boolean)=>{
    if(!session||!passage)return false;
    const id=session.id+':'+itemId;
    if(recorded.current.has(id))return false;
    recorded.current.add(id);
    onRecord?.({id,format,itemId,level:passage.level,unitId:passage.unitId,completedAt:new Date().toISOString(),outcomes:{[outcome]:1},assistedCount:assisted?1:0,totalItems:1});
    return true;
  };
  const check=()=>{
    if(!session||!question||scored!==undefined||session.selected.length!==question.evidence.length)return;
    const correct=question.evidence.every(n=>session.selected.includes(n));
    if(record(question.id,'reading_evidence',correct?'correct':'incorrect',session.supportUsed))update({results:[...session.results,correct]});
  };
  const next=()=>{
    if(!session||!lesson||scored===undefined)return;
    if(session.qIndex+1<lesson.questions.length)update({qIndex:session.qIndex+1,selected:[]});
    else update({phase:'retell',sourceOpen:false,selected:[]});
  };
  const complete=()=>{
    if(!session||!lesson||session.phase!=='compare'||(!session.draft.trim()&&!session.spoken))return;
    if(!record(lesson.id,'reading_production','self_assessed',session.supportUsed||session.peeked))return;
    setFinished(session);setSession(null);onClear?.(checkpointId);
  };
  const card='rounded-2xl border p-4 sm:p-6 space-y-4';
  const surface={background:'var(--card)',borderColor:'var(--stroke)',color:'var(--ink)'};
  const normal={background:'var(--paper)',borderColor:'var(--stroke)',color:'var(--ink)'};
  const primary={background:'var(--ink)',color:'var(--paper)',borderColor:'var(--ink)'};
  const button='inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold disabled:opacity-40';
  const close=<button type="button" onClick={onExit} className={button} style={normal}><ArrowLeft size={16}/>{l('Reading library','독해 자료실','Lesebibliothek')}</button>;
  const textBlocks=(selectable=false)=>passage&&session&&passage.blocks.map((b,i)=>{
    const picked=session.selected.includes(i), right=scored!==undefined&&question?.evidence.includes(i);
    const content=<><span className="text-xs font-semibold block mb-1" style={{color:'var(--muted)'}}>{l('Paragraph','문단','Absatz')} {i+1}{right?' · '+l('Evidence','근거','Beleg'):''}{picked?' · '+l('Selected','선택','Ausgewählt'):''}</span>
      <span lang="ja" className="block text-base sm:text-lg">{b.speaker&&<strong className="mr-2">{b.speaker}</strong>}<FuriganaText segments={b.segments} showFurigana={session.furigana}/></span>
      {session.translation&&<span lang={lang} className="block mt-1 text-sm" style={{color:'var(--muted)'}}>{lang==='de'?(getReadingBlockDeOverlay(passage.id+':'+b.id)||b.german||getMissingTranslationNotice('de','readings')):lang==='ko'?(b.korean||getMissingTranslationNotice('ko','readings')):b.english}</span>}</>;
    const style={...normal,borderWidth:picked||right?2:1,borderColor:right?'var(--ink)':picked?'var(--vermilion, var(--ink))':'var(--stroke)'};
    return selectable?<button type="button" key={b.id} className="w-full text-left rounded-xl border p-3" style={style} aria-pressed={picked} disabled={scored!==undefined||(!picked && session.selected.length===(question?.evidence.length??0))} onClick={()=>update({selected:picked?session.selected.filter(n=>n!==i):[...session.selected,i]})}>{content}</button>:<div key={b.id} className="rounded-xl border p-3" style={normal}>{content}</div>;
  });
  const supportControls=session&&<div className="flex flex-wrap gap-2">
    <button type="button" className={button} style={normal} aria-pressed={session.translation} onClick={()=>update({translation:!session.translation,supportUsed:session.supportUsed||!session.translation})}>{session.translation?l('Hide translation','번역 숨기기','Übersetzung ausblenden'):l('Show translation','번역 보기','Übersetzung anzeigen')}</button>
    <button type="button" className={button} style={normal} aria-pressed={session.furigana} onClick={()=>update({furigana:!session.furigana,supportUsed:session.supportUsed||!session.furigana})}>{session.furigana?l('Hide furigana','후리가나 숨기기','Furigana ausblenden'):l('Show furigana','후리가나 보기','Furigana anzeigen')}</button>
  </div>;
  if(finished&&!session){
    const f=byId.get(finished.lessonId)!;
    return <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-4">{close}<section className={card} style={surface}>
      <h1 className="text-2xl font-bold flex items-center gap-2"><CheckCircle2/>{l('Reading recall completed','독해 회상 완료','Leseabruf abgeschlossen')}</h1>
      <div className="grid grid-cols-2 gap-3"><div className="rounded-xl border p-4" style={normal}><strong className="text-2xl">{finished.results.filter(Boolean).length}/{f.questions.length}</strong><p className="text-xs">{l('Evidence questions matched','근거 문항 일치','Belegfragen korrekt')}</p></div><div className="rounded-xl border p-4" style={normal}><strong className="text-2xl">{finished.criteria.length}/{f.criteria.length}</strong><p className="text-xs">{l('Self-checked points (not a score)','자가 점검 항목 (점수 아님)','Selbst geprüfte Punkte (keine Note)')}</p></div></div>
      <p className="text-sm">{finished.peeked?l('You reopened the passage during recall; your retelling was assisted.','회상 중 지문을 다시 열어 보조 연습으로 기록됩니다.','Du hast den Text beim Abruf erneut geöffnet; die Nacherzählung war unterstützt.'):l('You retold without reopening the passage.','지문을 다시 열지 않고 회상했습니다.','Du hast ohne erneutes Öffnen des Texts nacherzählt.')}</p>
      {finished.supportUsed&&<p className="text-xs" style={{color:'var(--muted)'}}>{l('Reading support was used earlier in the round.','읽는 중 보조 기능을 사용했습니다.','Zuvor wurden Lesehilfen verwendet.')}</p>}
      <p className="text-xs" style={{color:'var(--muted)'}}>{l('Practice history saved. The retelling is not automatically graded and existing assessment scores are unchanged.','연습 기록이 저장되었습니다. 회상은 자동 채점되지 않으며 기존 평가 점수는 그대로입니다.','Übungsverlauf gespeichert. Die Nacherzählung wird nicht automatisch bewertet; bestehende Testergebnisse bleiben unverändert.')}</p>
      <div className="flex gap-2 flex-wrap"><button className={button} style={primary} onClick={()=>start(f.id)}>{l('Repeat passage','같은 지문 연습','Text wiederholen')}</button><button className={button} style={normal} onClick={()=>setFinished(null)}>{l('Choose another','다른 지문 선택','Anderen Text wählen')}</button></div>
    </section></div>;
  }
  if(!session||!lesson||!passage||!question){
    const scoped=lessons.filter(x=>READINGS_BY_ID[x.passageId].level===course);
    return <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-4">{close}<section className={card} style={surface}>
      <div><p className="text-xs font-bold tracking-wide" style={{color:'var(--muted)'}}>読解 · A1.1–C1.2</p><h1 className="text-2xl font-bold">{l('Read & Retell','읽고 다시 말하기','Lesen & Nacherzählen')}</h1></div>
      <p className="text-sm">{l('Read a real course passage, locate the evidence for two or three comprehension questions, then close the text and retell it in Japanese. Compare with a model and review your key points.','정규 지문을 읽고 이해 문항 두세 개의 근거를 찾은 뒤, 지문을 닫고 일본어로 다시 이야기하세요. 예시와 비교해 핵심을 확인합니다.','Lies einen Kurstext, finde die Belege für zwei oder drei Verständnisfragen, schließe den Text und erzähle ihn auf Japanisch nach. Vergleiche mit einem Modell und prüfe die Kernpunkte.')}</p>
      <label className="flex gap-3 items-center text-sm">{l('Course','과정','Kurs')}<select className="rounded-lg border p-2" style={normal} value={course} onChange={e=>setCourse(e.target.value as LevelId)}>{ALL_LEVELS.map(v=><option key={v}>{v}</option>)}</select></label>
      <div className="grid sm:grid-cols-2 gap-3">{scoped.map(x=>{const p=READINGS_BY_ID[x.passageId], done=appState.practiceHistory?.some(r=>r.itemId===x.id&&r.format==='reading_production');return <button type="button" key={x.id} onClick={()=>start(x.id)} className="text-left rounded-xl border p-4 space-y-2" style={normal}><span className="text-xs">{p.level} · {done?l('Recently completed','최근 완료','Kürzlich abgeschlossen'):l('Practice','연습','Übung')}</span><h2 className="font-semibold">{title(p)}</h2><p lang="ja" className="text-sm font-jp">{p.japaneseTitle}</p><span className="inline-flex gap-2 text-xs font-semibold">{l('Start reading','읽기 시작','Lesen beginnen')}<ArrowRight size={14}/></span></button>})}</div>
      <p className="text-xs" style={{color:'var(--muted)'}}>{l('50 curated practice passages · 120 evidence questions · 50 retelling tasks. Separate from the existing objective assessments.','엄선한 지문 50개 · 근거 문항 120개 · 다시 말하기 50개. 기존 객관식 평가와 분리됩니다.','50 ausgewählte Texte · 120 Belegfragen · 50 Nacherzählungen. Getrennt von bestehenden objektiven Tests.')}</p>
    </section></div>;
  }
  return <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-4">{close}<section className={card} style={surface}>
    <div className="flex justify-between gap-3 text-xs" style={{color:'var(--muted)'}}><span>{passage.level} · {title(passage)}</span><span>{phases.indexOf(session.phase)+1}/4</span></div>
    <div className="grid grid-cols-4 gap-1" aria-hidden="true">{phases.map((p,i)=><span key={p} className="rounded-full h-1.5" style={{background:i<=phases.indexOf(session.phase)?'var(--ink)':'var(--stroke)'}}/>)}</div>
    {session.phase==='read'&&<><h1 className="text-xl font-bold flex gap-2 items-center"><BookOpen size={20}/>{l('1. Read the passage','1. 지문 읽기','1. Text lesen')}</h1><p className="text-sm">{l('Read for meaning. You can use reading support if needed; its use is recorded as assistance.','의미를 파악하며 읽으세요. 필요한 보조 기능의 사용은 도움으로 기록됩니다.','Lies auf Verständnis. Lesehilfen sind möglich und werden als Unterstützung erfasst.')}</p>{supportControls}<div className="space-y-2">{textBlocks()}</div><button type="button" className={button} style={primary} onClick={()=>update({phase:'evidence'})}>{l('Find the evidence','근거 찾기','Belege finden')}<ArrowRight size={16}/></button></>}
    {session.phase==='evidence'&&<><h1 className="text-xl font-bold">{l('2. Find textual evidence','2. 지문 근거 찾기','2. Textbelege finden')} · {session.qIndex+1}/{lesson.questions.length}</h1><p lang="ja" className="font-jp text-lg font-semibold">{question.promptJa}</p><p lang={lang} className="text-sm">{question.prompt[lang]}</p><p className="text-xs" style={{color:'var(--muted)'}}>{l('Select the supporting paragraph(s):','근거가 되는 문단을 선택하세요:','Wähle die belegenden Absätze:')} {session.selected.length}/{question.evidence.length}</p>{supportControls}<div className="space-y-2">{textBlocks(true)}</div>
      {scored===undefined?<button type="button" className={button} style={primary} disabled={session.selected.length!==question.evidence.length} onClick={check}>{l('Check evidence','근거 확인','Belege prüfen')}</button>:<div className="rounded-xl border p-4 space-y-2" style={normal} aria-live="polite"><strong>{scored?l('Evidence matched','근거 일치','Belege stimmen überein'):l('Review the highlighted evidence','표시된 근거 확인','Markierte Belege überprüfen')}</strong><p className="text-sm">{question.answer[lang]}</p><p className="text-xs">{l('Supporting paragraphs:','근거 문단:','Belegabsätze:')} {question.evidence.map(i=>i+1).join(', ')}</p><button type="button" className={button} style={primary} onClick={next}>{session.qIndex+1===lesson.questions.length?l('Close text and retell','지문 닫고 회상하기','Text schließen und nacherzählen'):l('Next question','다음 문항','Nächste Frage')}<ArrowRight size={16}/></button></div>}</>}
    {session.phase==='retell'&&<><h1 className="text-xl font-bold">{l('3. Retell from memory','3. 기억으로 다시 말하기','3. Aus dem Gedächtnis nacherzählen')}</h1><p className="font-medium">{lesson.prompt[lang]}</p><p className="text-xs" style={{color:'var(--muted)'}}>{l('The text and answers are hidden. Use your own words in Japanese; you may speak aloud instead.','지문과 정답은 숨겨져 있습니다. 일본어로 자신의 표현을 사용하세요. 소리 내어 말해도 됩니다.','Text und Antworten sind verborgen. Verwende eigene japanische Worte; du kannst auch laut sprechen.')}</p><JapaneseTextarea value={session.draft} onValueChange={draft=>update({draft})} rows={5} maxLength={3000} className="w-full rounded-xl border p-3 font-jp" style={normal} placeholder={l('Write your retelling in Japanese…','일본어로 다시 써 보세요…','Schreibe deine Nacherzählung auf Japanisch…')}/><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={session.spoken} onChange={e=>update({spoken:e.target.checked})}/>{l('I retold it aloud (self-reported)','소리 내어 다시 말했습니다 (자가 보고)','Ich habe laut nacherzählt (Selbstangabe)')}</label>
      <div className="flex flex-wrap gap-2"><button type="button" className={button} style={primary} disabled={!session.draft.trim()&&!session.spoken} onClick={()=>update({phase:'compare',sourceOpen:false})}>{l('Compare and self-check','비교 및 자가 점검','Vergleichen und selbst prüfen')}</button><button type="button" className={button} style={normal} onClick={()=>update({sourceOpen:!session.sourceOpen,peeked:true})}><Eye size={15}/>{session.sourceOpen?l('Hide passage','지문 숨기기','Text ausblenden'):l('Peek at passage (assisted)','지문 다시 보기 (보조)','Text nachsehen (unterstützt)')}</button></div>{session.sourceOpen&&<div className="space-y-2">{supportControls}{textBlocks()}</div>}</>}
    {session.phase==='compare'&&<><h1 className="text-xl font-bold">{l('4. Compare and reflect','4. 비교 및 성찰','4. Vergleichen und reflektieren')}</h1>{session.draft.trim()&&<div className="rounded-xl border p-3" style={normal}><p className="text-xs">{l('Your original retelling','내 원래 회상','Deine ursprüngliche Nacherzählung')}</p><p lang="ja" className="font-jp whitespace-pre-wrap">{session.draft}</p></div>}<div className="rounded-xl border p-3 space-y-2" style={normal}><p className="text-xs">{l('One possible model','가능한 예시 답안','Eine mögliche Modellantwort')}</p><p lang="ja" className="font-jp text-lg">{lesson.modelJa}</p><button type="button" className={button} style={surface} onClick={()=>speakJapaneseSentence(lesson.modelJa,appState.settings.audioSpeed,undefined,undefined,undefined,appState.settings.preferredVoiceURI)}><Volume2 size={15}/>{l('Listen to model (device voice)','예시 듣기 (기기 음성)','Modell hören (Gerätestimme)')}</button></div><p className="text-sm">{l('Check only the points your own response actually included. This is not automated grading.','내 답안에 실제 포함된 내용만 체크하세요. 자동 채점이 아닙니다.','Hake nur Punkte ab, die deine eigene Antwort tatsächlich enthielt. Das ist keine automatische Bewertung.')}</p>
      {lesson.criteria.map((c,i)=><label key={i} className="flex gap-2 items-start text-sm"><input type="checkbox" checked={session.criteria.includes(i)} onChange={e=>update({criteria:e.target.checked?[...session.criteria,i]:session.criteria.filter(n=>n!==i)})}/>{c[lang]}</label>)}
      <details><summary className="cursor-pointer text-sm font-semibold">{l('Review original passage','원문 다시 확인','Originaltext überprüfen')}</summary><div className="mt-2 space-y-2">{textBlocks()}</div></details>
      <button type="button" className={button} style={primary} onClick={complete}>{l('Record self-review and finish','자가 점검 기록 및 완료','Selbstprüfung speichern und abschließen')}<CheckCircle2 size={16}/></button></>}
    <details className="text-xs" style={{color:'var(--muted)'}}><summary className="cursor-pointer">{l('Discard current round','현재 연습 취소','Aktuelle Runde verwerfen')}</summary><p className="my-2">{l('Completed evidence attempts remain in practice history. The in-progress retelling will be cleared.','완료한 근거 연습 기록은 유지됩니다. 진행 중인 회상만 삭제됩니다.','Beantwortete Belegfragen bleiben im Verlauf. Die laufende Nacherzählung wird verworfen.')}</p><button type="button" className={button} style={normal} onClick={()=>{setSession(null);onClear?.(checkpointId);}}>{l('Discard round','연습 취소','Runde verwerfen')}</button></details>
  </section></div>;
}
