import React,{useState} from 'react';
import {ArrowRight,Compass} from 'lucide-react';
import type {PracticeRecommendation} from './practicePlan';
import type {UiLanguage} from './t/src/convergence/sharedContract';
import {recoveryText} from './WeaknessRecommendations';
export function PracticeRecommendations({items,lang}:{items:PracticeRecommendation[];lang:UiLanguage}){
 const l=(s:string)=>recoveryText(lang,s),[expanded,setExpanded]=useState(false);
 if(!items.length)return null;
 const visible=expanded?items:items.slice(0,3);
 const reason=(r:PracticeRecommendation)=>r.reason==='resume'?l('Unfinished practice|중단된 연습|Offene Übung'):r.reason==='transfer'?l('Use a recently practiced grammar pattern|최근 연습한 문형을 실제로 활용|Ein kürzlich geübtes Grammatikmuster anwenden')+(r.relatedTarget?' · '+r.relatedTarget:''):r.reason==='new'?l('Not yet attempted in retained history|보존된 학습 기록에 시도 없음|Noch kein Versuch in erhaltenen Daten'):r.reason==='reviewed'?l('Already practiced today · optional|오늘 연습함 · 선택|Heute bereits geübt · freiwillig'):l('Revisit a less recently practiced activity|최근 연습이 적은 활동 복습|Weniger kürzlich geübte Aktivität wiederholen');
 return <section className="r90-weakness-panel" data-testid="practice-recommendations-r94" aria-label={l('Recommended cross-academy practice|통합 맞춤 연습 추천|Akademieübergreifende Übungsempfehlungen')}>
  <div className="r90-weakness-heading"><h3><Compass size={19}/>{l('Recommended practice|추천 연습|Empfohlene Übungen')}</h3></div>
  <p className="r90-status">{l('Optional practice across academies, based on your selected courses, learning goal and recorded activity. Due reviews and unfinished sessions keep priority.|선택 과정·학습 목표·기록된 활동에 따른 통합 선택 연습입니다. 예정 복습과 중단된 세션이 우선입니다.|Freiwillige Übung anhand gewählter Kurse, Lernziel und erfasster Aktivitäten. Fällige Wiederholungen und offene Sitzungen haben Vorrang.')}</p>
  <div className="r90-weakness-grid">{visible.map(r=><article key={r.studio}><button type="button" onClick={()=>window.japaneseNavigate(r.href)}><div className="r90-weakness-body"><span className="r90-weakness-tag">{r.level}</span><strong>{l(r.title)}</strong>{r.topic&&<span className="r90-topic">{l(r.topic)}</span>}<span className="r90-evidence">{reason(r)}</span>{r.studio!=='kana'&&r.reason!=='resume'&&<span className="r90-status">{r.attempted}/{r.total} {l('topics attempted in retained history|보존된 기록에서 시도한 주제|Themen in erhaltenen Daten bearbeitet')}</span>}{r.last&&<small>{l('Last practiced|최근 연습|Zuletzt geübt')}: {new Date(r.last+'T12:00:00').toLocaleDateString(lang)}</small>}</div><ArrowRight size={19}/></button></article>)}</div>
  {items.length>3&&<button type="button" className="r74-return" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{l(expanded?'Show fewer|간략히 보기|Weniger anzeigen':'Show all practice areas|모든 연습 영역|Alle Übungsbereiche anzeigen')} ({items.length})</button>}
 </section>;
}
