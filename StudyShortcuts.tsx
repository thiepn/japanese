import React,{useEffect,useState} from 'react';
import {ArrowRight,Star} from 'lucide-react';
import type {UiLanguage} from './t/src/convergence/sharedContract';
import {readShortcuts,saveShortcuts,studyShortcuts,toggleShortcut,maxPins,shortcutsKey} from './studyShortcuts';
import './study-shortcuts.css';
export const shortcutLabel=(lang:UiLanguage,s:string)=>s.split('|')[lang==='ko'?1:lang==='de'?2:0]||s.split('|')[0];
export function useStudyShortcuts(){
 const [state,setState]=useState(readShortcuts),[error,setError]=useState(false);
 useEffect(()=>{const refresh=()=>setState(readShortcuts());const storage=(event:StorageEvent)=>{if(event.key===shortcutsKey||event.key===null)refresh()};window.addEventListener('study-shortcuts-change',refresh);window.addEventListener('storage',storage);refresh();return()=>{window.removeEventListener('study-shortcuts-change',refresh);window.removeEventListener('storage',storage)}},[]);
 const toggle=(id:string)=>{try{saveShortcuts(toggleShortcut(readShortcuts(),id));setState(readShortcuts());setError(false)}catch{setError(true)}};
 const clearRecent=()=>{try{saveShortcuts({...readShortcuts(),recent:[]});setError(false)}catch{setError(true)}};
 return {state,toggle,clearRecent,error};
}
export function ShortcutPin({id,lang,pinned,disabled,onToggle}:{id:string;lang:UiLanguage;pinned:boolean;disabled?:boolean;onToggle:()=>void}){
 const l=(s:string)=>shortcutLabel(lang,s),item=studyShortcuts.find(x=>x.id===id);
 const title=l(pinned?'Remove from shortcuts|바로가기에서 제거|Aus Schnellzugriff entfernen':'Add to shortcuts|바로가기에 추가|Zum Schnellzugriff hinzufügen')+(item?': '+l(item.title):'');
 return <button type="button" className="r140-pin" aria-label={title} title={title} aria-pressed={pinned} disabled={disabled&&!pinned} onClick={onToggle}><Star size={18} fill={pinned?'currentColor':'none'}/></button>;
}
export function StudyShortcuts({lang}:{lang:UiLanguage}){
 const l=(s:string)=>shortcutLabel(lang,s),{state,toggle,clearRecent,error}=useStudyShortcuts(),[chosen,setChosen]=useState(''),[editing,setEditing]=useState(false);
 const render=(id:string)=>{const item=studyShortcuts.find(x=>x.id===id)!;return <div className="r140-shortcut" key={id}><a href={item.href} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();window.japaneseNavigate(item.href)}}><span lang="ja">{item.glyph}</span><strong>{l(item.title)}</strong><ArrowRight size={15}/></a><ShortcutPin id={id} lang={lang} pinned={state.pinned.includes(id)} disabled={state.pinned.length>=maxPins} onToggle={()=>toggle(id)}/></div>};
 const recent=state.recent.filter(id=>!state.pinned.includes(id));
 return <section className="r140-shortcuts" aria-label={l('Study shortcuts|학습 바로가기|Schnellzugriff')} data-testid="study-shortcuts">
  <div className="r140-shortcut-head"><h2>{l('Study shortcuts|학습 바로가기|Schnellzugriff')}</h2><button type="button" className="r74-return" aria-expanded={editing} onClick={()=>setEditing(!editing)}>{l(editing?'Done|완료|Fertig':!state.pinned.length&&!recent.length?'Add shortcut|바로가기 추가|Schnellzugriff hinzufügen':'Customize|편집|Anpassen')}</button></div>
  {editing&&<div className="r140-manage"><label>{l('Add activity|활동 추가|Aktivität hinzufügen')}<select value={chosen} onChange={e=>setChosen(e.target.value)} aria-label={l('Choose shortcut|바로가기 선택|Schnellzugriff wählen')}><option value="">{l('Choose activity|활동 선택|Aktivität wählen')}</option>{studyShortcuts.filter(x=>!state.pinned.includes(x.id)).map(x=><option value={x.id} key={x.id}>{l(x.title)}</option>)}</select></label><button className="r74-return" type="button" disabled={!chosen||state.pinned.length>=maxPins} onClick={()=>{toggle(chosen);setChosen('')}}>{l('Add|추가|Hinzufügen')} · {state.pinned.length}/{maxPins}</button></div>}
  {error&&<p role="alert">{l('Shortcut changes could not be saved.|바로가기를 저장하지 못했습니다.|Schnellzugriff konnte nicht gespeichert werden.')}</p>}
  {state.pinned.length>0&&<div className="r140-grid">{state.pinned.map(render)}</div>}
  {recent.length>0&&<><div className="r140-shortcut-head"><h3>{l('Recently opened|최근 열기|Zuletzt geöffnet')}</h3>{editing&&<button className="r74-return" type="button" onClick={clearRecent}>{l('Clear history|기록 지우기|Verlauf löschen')}</button>}</div><div className="r140-grid">{(editing?recent:recent.slice(0,3)).map(render)}</div></>}
 </section>
}
