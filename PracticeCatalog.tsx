import React,{useEffect,useState} from 'react';
import {ArrowRight,Search,X} from 'lucide-react';
import type {UiLanguage} from './t/src/convergence/sharedContract';
import {practiceGroups,practiceEntries,filterPractice,type PracticeGroup} from './practiceCatalogData';
import './learning-polish.css';
const local=(lang:UiLanguage,s:string)=>s.split('|')[lang==='ko'?1:lang==='de'?2:0]||s.split('|')[0];
export function PracticeCatalog({lang}:{lang:UiLanguage}){
 const l=(s:string)=>local(lang,s);
 const p=new URLSearchParams(location.search),saved=history.state?.practiceBrowse;
 const [group,setGroup]=useState<PracticeGroup|'all'>(()=>practiceGroups.find(g=>g.id===(p.get('skill')||saved?.group))?.id||'all');
 const [query,setQuery]=useState(()=>p.get('search')||(typeof saved?.query==='string'?saved.query:''));
 useEffect(()=>{const current=new URLSearchParams(location.search);if(current.get('view')==='practice'&&!current.has('module'))history.replaceState({...history.state,practiceBrowse:{group,query}},'');},[group,query]);
 const visible=filterPractice(group,query);
 return <section className="r95-practice-catalog" data-testid="practice-catalog-r95" aria-label={l('Practice catalog|연습 목록|Übungskatalog')}>
  <div className="r95-heading"><h2>{l('Practice catalog|연습 목록|Übungskatalog')}</h2><span role="status">{visible.length}/{practiceEntries.length} {l('activities|활동|Übungen')}</span></div>
  <label className="r95-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={l('Find an activity…|연습 검색…|Übung suchen…')} aria-label={l('Search practice activities|연습 활동 검색|Übungen suchen')}/>{query&&<button type="button" aria-label={l('Clear search|검색 초기화|Suche löschen')} onClick={()=>setQuery('')}><X size={18}/></button>}</label>
  <div className="r95-filter" role="group" aria-label={l('Filter by skill|학습 영역 필터|Nach Fertigkeit filtern')}><button type="button" aria-pressed={group==='all'} onClick={()=>setGroup('all')}>{l('All|전체|Alle')}</button>{practiceGroups.map(g=><button key={g.id} type="button" aria-pressed={group===g.id} onClick={()=>setGroup(g.id)}>{l(g.title)}</button>)}</div>
  {practiceGroups.map(g=>{const matches=visible.filter(a=>a.group===g.id);return matches.length>0&&<section key={g.id} className="r95-group"><h3>{l(g.title)} <span>{matches.length}</span></h3><div className="r95-grid">{matches.map(e=><a key={e.id} href={e.href} onClick={ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button!==0)return;ev.preventDefault();window.japaneseNavigate(e.href);}} className="r95-card"><span className="r95-glyph" lang="ja">{e.glyph}</span><span className="r95-content"><strong>{l(e.title)}</strong><small>{l(e.detail)}</small></span><ArrowRight size={18}/></a>)}</div></section>})}
  {!visible.length&&<div role="status" className="r95-empty"><p>{l('No matching activities.|해당 연습이 없습니다.|Keine passende Übung.')}</p><button className="r74-return" type="button" onClick={()=>{setGroup('all');setQuery('')}}>{l('Reset filters|필터 초기화|Filter zurücksetzen')}</button></div>}
 </section>;
}
