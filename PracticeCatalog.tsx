import React,{useEffect,useState} from 'react';
import {ArrowRight,Search,X} from 'lucide-react';
import type {UiLanguage} from './t/src/convergence/sharedContract';
import {practiceGroups,practiceEntries,filterPractice,practiceGoals,normalizePracticeGoal,matchesPracticeGoal,type PracticeGroup,type PracticeGoal} from './practiceCatalogData';
import {ShortcutPin,useStudyShortcuts} from './StudyShortcuts';
import {maxPins} from './studyShortcuts';
import './learning-polish.css';
const local=(lang:UiLanguage,s:string)=>s.split('|')[lang==='ko'?1:lang==='de'?2:0]||s.split('|')[0];
const presetKey='thiepn:practice-preference:v1';
function readPreset(){try{return JSON.parse(localStorage.getItem(presetKey)||'null')}catch{return null}}
function savePreset(group:PracticeGroup|'all',goal:PracticeGoal){try{localStorage.setItem(presetKey,JSON.stringify({group,goal}))}catch{/* Preferences are optional. */}}
export function PracticeCatalog({lang}:{lang:UiLanguage}){
 const l=(s:string)=>local(lang,s),p=new URLSearchParams(location.search),saved=history.state?.practiceBrowse,preset=readPreset();
 const explicit=p.has('skill')||p.has('goal')||p.has('search');
 const initial=explicit?{group:p.get('skill'),goal:p.get('goal'),query:p.get('search')}:saved??preset??{};
 const [group,setGroup]=useState<PracticeGroup|'all'>(()=>practiceGroups.find(g=>g.id===initial.group)?.id||'all');
 const [goal,setGoal]=useState<PracticeGoal>(()=>normalizePracticeGoal(initial.goal));
 const [query,setQuery]=useState(()=>typeof initial.query==='string'?initial.query.slice(0,150):'');
 const {state,toggle,error}=useStudyShortcuts();
 useEffect(()=>{const current=new URLSearchParams(location.search);if(current.get('view')==='practice'&&!current.has('module'))history.replaceState({...history.state,practiceBrowse:{group,query,goal}},'');},[group,query,goal]);
 const chooseGroup=(next:PracticeGroup|'all')=>{setGroup(next);setGoal('all');savePreset(next,'all')};
 const chooseGoal=(next:PracticeGoal)=>{setGoal(next);setGroup('all');savePreset('all',next)};
 const visible=filterPractice(group,query).filter(e=>matchesPracticeGoal(e.id,goal));
 return <section className="r95-practice-catalog" data-testid="practice-catalog-r95" aria-label={l('Practice catalog|연습 목록|Übungskatalog')}>
  <div className="r95-heading"><h2>{l('Practice catalog|연습 목록|Übungskatalog')}</h2><span role="status">{visible.length}/{practiceEntries.length} {l('activities|활동|Übungen')}</span></div>
  <label className="r95-search"><Search size={18}/><input value={query} maxLength={150} onChange={e=>setQuery(e.target.value)} placeholder={l('Find an activity…|연습 검색…|Übung suchen…')} aria-label={l('Search practice activities|연습 활동 검색|Übungen suchen')}/>{query&&<button type="button" aria-label={l('Clear search|검색 초기화|Suche löschen')} onClick={()=>setQuery('')}><X size={18}/></button>}</label>
  <div className="r141-goal-row"><label><span>{l('Practice by goal|목표별 연습|Nach Lernziel üben')}</span><select aria-label={l('Practice by goal|목표별 연습|Nach Lernziel üben')} className="r141-goal-select" value={goal} onChange={e=>chooseGoal(normalizePracticeGoal(e.target.value))}>{practiceGoals.map(g=><option key={g.id} value={g.id}>{l(g.title)}</option>)}</select></label><label className="r141-mobile-skill"><span>{l('Browse by skill|영역별 탐색|Nach Fertigkeit suchen')}</span><select className="r141-goal-select" aria-label={l('Filter by skill|학습 영역 필터|Nach Fertigkeit filtern')} value={group} onChange={e=>chooseGroup((practiceGroups.find(g=>g.id===e.target.value)?.id??'all'))}><option value="all">{l('All skills|모든 영역|Alle Fertigkeiten')}</option>{practiceGroups.map(g=><option key={g.id} value={g.id}>{l(g.title)}</option>)}</select></label></div>
  <div className="r95-filter" role="group" aria-label={l('Filter by skill|학습 영역 필터|Nach Fertigkeit filtern')}><button type="button" aria-pressed={group==='all'&&goal==='all'} onClick={()=>chooseGroup('all')}>{l('All|전체|Alle')}</button>{practiceGroups.map(g=><button key={g.id} type="button" aria-pressed={group===g.id} onClick={()=>chooseGroup(g.id)}>{l(g.title)}</button>)}</div>
  {error&&<p role="alert">{l('Shortcut changes could not be saved.|바로가기를 저장하지 못했습니다.|Schnellzugriff konnte nicht gespeichert werden.')}</p>}
  {practiceGroups.map(g=>{const matches=visible.filter(a=>a.group===g.id);return matches.length>0&&<section key={g.id} className="r95-group"><h3>{l(g.title)} <span>{matches.length}</span></h3><div className="r95-grid">{matches.map(e=><div key={e.id} className="r140-card-wrap"><a href={e.href} onClick={ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button!==0)return;ev.preventDefault();window.japaneseNavigate(e.href);}} className="r95-card"><span className="r95-glyph" lang="ja">{e.glyph}</span><span className="r95-content"><strong>{l(e.title)}</strong><small>{l(e.detail)}</small></span><ArrowRight size={18}/></a><ShortcutPin id={e.id} lang={lang} pinned={state.pinned.includes(e.id)} disabled={state.pinned.length>=maxPins} onToggle={()=>toggle(e.id)}/></div>)}</div></section>})}
  {!visible.length&&<div role="status" className="r95-empty"><p>{l('No matching activities.|해당 연습이 없습니다.|Keine passende Übung.')}</p><button className="r74-return" type="button" onClick={()=>{chooseGroup('all');setQuery('')}}>{l('Reset filters|필터 초기화|Filter zurücksetzen')}</button></div>}
 </section>;
}
