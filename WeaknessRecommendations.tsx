import React,{useState} from "react";
import {ArrowRight,Target} from "lucide-react";
import type {RecoveryGroup} from "./adaptiveRecovery";
import type {PathKind} from "./learningPath";
import type {UiLanguage} from "./t/src/convergence/sharedContract";
import "./weakness-recommendations.css";
const names:Record<PathKind,string>={kana:"Kana|가나|Kana",vocabulary:"Vocabulary|어휘|Wortschatz",kanji:"Kanji|한자|Kanji",grammar:"Grammar|문법|Grammatik",sentences:"Sentences|문장|Sätze",reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören"};
export function recoveryText(lang:UiLanguage,s:string){const parts=s.split("|");return parts.length===3?parts[lang==="ko"?1:lang==="de"?2:0]:s}
export function recoveryEvidence(g:RecoveryGroup,lang:UiLanguage){
 const l=(s:string)=>recoveryText(lang,s);
 if(g.latestScore)return g.latestScore.score+"/"+g.latestScore.total+" "+l("latest quiz score|최근 퀴즈 점수|Letztes Quizergebnis");
 return [g.count+" "+l(g.misses!==undefined?"affected items|해당 항목|Betroffene Aufgaben":"open items|미해결 항목|Offene Aufgaben"),g.misses!==undefined?g.misses+" "+l("recorded misses|기록된 오답|Erfasste Fehler"):undefined].filter(Boolean).join(" · ");
}
export function WeaknessRecommendations({items,lang,completedToday=false}:{items:RecoveryGroup[];lang:UiLanguage;completedToday?:boolean}){
 const l=(s:string)=>recoveryText(lang,s);
 const [kind,setKind]=useState<PathKind|"all">("all"),[more,setMore]=useState(false);
 if(!items.length)return null;
 const areas=[...new Set(items.map(g=>g.kind))];
 const filtered=items.filter(g=>kind==="all"||g.kind===kind);
 const visible=more?filtered:filtered.slice(0,3);
 return <section className="r90-weakness-panel" data-testid="weakness-recommendations-r90" aria-label={l("Recommended practice for your weaknesses|취약점 맞춤 연습 추천|Empfehlungen für deine Schwächen")}>
  <div className="r90-weakness-heading"><h3><Target size={19}/>{l("Recommended for your weaknesses|취약점 맞춤 추천|Gezielte Empfehlungen")}</h3><label><span>{l("Skill|영역|Fertigkeit")}</span><select value={kind} onChange={e=>{setKind(e.target.value as PathKind|"all");setMore(false)}}><option value="all">{l("All skills|전체 영역|Alle Bereiche")}</option>{areas.map(a=><option key={a} value={a}>{l(names[a])}</option>)}</select></label></div>
  {completedToday&&<p className="r90-status">{l("Today's focused recovery is recorded. Extra practice is optional.|오늘의 집중 오답 연습이 기록되었습니다. 추가 연습은 선택 사항입니다.|Das gezielte Fehlertraining für heute ist erfasst. Weitere Übungen sind freiwillig.")}</p>}
  <div className="r90-weakness-grid">{visible.map(g=><article key={g.id}><button type="button" onClick={()=>window.japaneseNavigate(g.href)}>
   <div className="r90-weakness-body"><span className="r90-weakness-tag">{l(names[g.kind])}{g.level?" · "+g.level:""}{!g.ready?" · "+l("Optional|선택 연습|Freiwillig"):""}</span><strong>{l(g.title)}</strong>{g.topic&&<span className="r90-topic">{l(g.topic)}</span>}<span className="r90-evidence">{recoveryEvidence(g,lang)}</span><small>{l("Last error|최근 오답|Letzter Fehler")}: {new Date(g.last.length===10?g.last+"T12:00:00":g.last).toLocaleDateString(lang)}</small></div><ArrowRight size={19}/>
  </button>{g.lessonHref&&<button className="r90-related" type="button" onClick={()=>window.japaneseNavigate(g.lessonHref!)}>{l("Revisit related course unit|관련 과정 단원 복습|Zugehörige Kurseinheit ansehen")}<ArrowRight size={15}/></button>}</article>)}</div>
  {filtered.length>3&&<button type="button" className="r74-return" aria-expanded={more} onClick={()=>setMore(v=>!v)}>{l(more?"Show fewer|간략히 보기|Weniger anzeigen":"Show all matching recommendations|모든 맞춤 추천 보기|Alle passenden Empfehlungen anzeigen")} ({filtered.length})</button>}
  {!filtered.length&&<p role="status">{l("No matching open weakness.|해당 미해결 취약점이 없습니다.|Keine passende offene Schwäche.")}</p>}
  <p className="r90-status">{l("Based on recorded errors, not a proficiency score. An assisted success does not clear an independently evaluated miss.|실제 오답 기록 기반이며 숙달 점수는 아닙니다. 보조 정답은 독립 평가 오답을 해결하지 않습니다.|Aus erfassten Fehlern, keine Kompetenzbewertung. Unterstützte Erfolge lösen selbstständig bewertete Fehler nicht.")}</p>
 </section>;
}
