import {recoveryEvidence,recoveryText} from "./WeaknessRecommendations";
import React,{useEffect,useRef,useState} from "react";
import { ArrowRight, BarChart3, CalendarDays, Clock3, Target, RotateCw, CheckCircle2 } from "lucide-react";
import type { UiLanguage } from "./t/src/convergence/sharedContract";
import { insightAreas,type InsightDay } from "./studyInsights";
import type { PathKind } from "./learningPath";
import "./insights.css";
type Report=Awaited<ReturnType<NonNullable<Window["japaneseHost"]>["summary"]>>;
const names:Record<PathKind,string>={
 kana:"Kana|가나|Kana", vocabulary:"Vocabulary|어휘|Wortschatz",kanji:"Kanji|한자|Kanji",
 grammar:"Grammar|문법|Grammatik",sentences:"Sentences & conversation|문장과 회화|Sätze & Dialoge",
 reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören",
};
const metricNames:Record<PathKind,string>={
 kana:"Lessons completed|완료 레슨|Abgeschlossene Lektionen",vocabulary:"Lessons completed|완료 레슨|Abgeschlossene Lektionen",
 kanji:"Characters with direct success|직접 정답 한자|Kanji mit direktem Erfolg",
 grammar:"Targets practiced|연습한 문법 항목|Geübte Grammatikziele",
 sentences:"Sentences studied|학습한 문장|Gelernte Sätze",reading:"Current quiz passed|현재 퀴즈 통과|Aktueller Quiz bestanden",
 listening:"Correct without transcript|원문 없이 정답|Richtig ohne Text",
};
const l10=(lang:UiLanguage)=>(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]??s.split("|")[0];
const go=(href:string)=>window.japaneseNavigate(href);
const reviews=(d:InsightDay)=>d.reviews.reduce((n,x)=>n+x,0);
const sum=(ds:InsightDay[],f:(d:InsightDay)=>number)=>ds.reduce((n,d)=>n+f(d),0);
const active=(ds:InsightDay[])=>ds.filter(d=>d.active).length;
const shortDate=(date:string,lang:UiLanguage)=>new Date(date+"T12:00:00").toLocaleDateString(lang,{weekday:"short",month:"short",day:"numeric"});
const minutes=(ms:number)=>ms===0?"0":ms<60000?"<1":String(Math.floor(ms/60000));
export function ProgressPreview({report,lang}:{report:Report;lang:UiLanguage}){
 const l=l10(lang),week=report.insights.days.slice(-7),days=active(week);
 return <button type="button" className="r83-preview" onClick={()=>go("/?view=progress")}>
  <BarChart3 size={23}/><span><strong>{l("Progress & goals|진도와 목표|Fortschritt & Ziele")}</strong><small>{days}/{report.studyGoals.days} {l("study days in the last 7 days|최근 7일 학습일|Lerntage in den letzten 7 Tagen")} · {report.insights.streak} {l("day streak|일 연속|Tage in Folge")}</small></span>
  <span className="r83-mini-week" aria-hidden="true">{week.map(d=><i key={d.date} data-active={d.active}/>)}</span><ArrowRight size={18}/>
 </button>;
}
function GoalEditor({report,lang}:{report:Report;lang:UiLanguage}){
 const l=l10(lang),week=report.insights.days.slice(-7);
 const reached=active(week),covered=report.insights.areaCoverage.filter(x=>x.days>0).length;
 const [days,setDays]=useState(report.studyGoals.days),[areas,setAreas]=useState(report.studyGoals.areas),[daily,setDaily]=useState(report.goal),[saving,setSaving]=useState(false),[message,setMessage]=useState("");
 useEffect(()=>{setDays(report.studyGoals.days);setAreas(report.studyGoals.areas);setDaily(report.goal)},[report.studyGoals.days,report.studyGoals.areas,report.goal]);
 const save=async()=>{
   if(saving)return;setSaving(true);setMessage("");
   const host=window.japaneseHost!;
   try{
    const current=(await host.T.loadState()).settings;
    if(current.dailyGoalMinutes!==daily)await host.T.saveSettings({...current,dailyGoalMinutes:daily});
    await host.saveStudyGoals({days,areas});await host.flush();
    setMessage(l("Goals saved|목표 저장됨|Ziele gespeichert"));
   }catch(e){setMessage(l("Could not save all goals. Check and retry.|모든 목표를 저장하지 못했습니다. 확인 후 다시 시도하세요.|Nicht alle Ziele gespeichert. Bitte prüfen und erneut versuchen."));}
   finally{setSaving(false);}
 };
 const targets=[{title:"Daily recorded time|일일 기록 시간|Täglich erfasste Zeit",value:report.knownMinutes,total:report.goal,unit:l("min|분|Min.")},
 {title:"Study days · last 7 days|학습일 · 최근 7일|Lerntage · letzte 7 Tage",value:reached,total:report.studyGoals.days,unit:l("days|일|Tage")},
 {title:"Areas practiced · last 7 days|학습 영역 · 최근 7일|Geübte Bereiche · letzte 7 Tage",value:covered,total:report.studyGoals.areas,unit:l("areas|영역|Bereiche")}];
 return <section className="r83-panel"><div className="r83-heading"><h2><Target size={19}/> {l("Your goals|나의 목표|Deine Ziele")}</h2></div>
  <div className="r83-goals">{targets.map(x=><div className="r83-goal" key={x.title}><strong>{l(x.title)}</strong><span className="r83-goal-value">{x.value}<small> / {x.total} {x.unit}</small>{x.value>=x.total&&<CheckCircle2 size={20} aria-label={l("Goal reached|목표 달성|Ziel erreicht")}/>}</span><progress max={Math.max(1,x.total)} value={Math.min(x.total,x.value)} aria-label={l(x.title)}/></div>)}</div>
  <form className="r83-goal-form" onSubmit={e=>{e.preventDefault();void save();}}>
   <label>{l("Minutes per day|하루 목표 시간|Minuten pro Tag")}<select value={daily} onChange={e=>setDaily(Number(e.target.value))} disabled={saving}>{[...new Set([5,10,15,20,25,30,45,60,90,120,daily])].sort((a,b)=>a-b).map(n=><option key={n}>{n}</option>)}</select></label>
   <label>{l("Days in every 7|7일 중 학습일|Tage je 7 Tage")}<select value={days} onChange={e=>setDays(Number(e.target.value))} disabled={saving}>{[1,2,3,4,5,6,7].map(n=><option key={n}>{n}</option>)}</select></label>
   <label>{l("Areas in every 7 days|7일 중 학습 영역|Bereiche je 7 Tage")}<select value={areas} onChange={e=>setAreas(Number(e.target.value))} disabled={saving}>{[1,2,3,4,5,6,7].map(n=><option key={n}>{n}</option>)}</select></label>
   <button type="submit" className="journey-main-action" disabled={saving||(daily===report.goal&&days===report.studyGoals.days&&areas===report.studyGoals.areas)}>{l(saving?"Saving…|저장 중…|Speichert…":"Save goals|목표 저장|Ziele speichern")}</button>
  </form>{message&&<p role="status" className="r83-note">{message}</p>}
  <p className="r83-note">{l("Time includes recorded kana session duration and vocabulary/kanji answer time only. Other study can count toward active days and areas without adding minutes.|시간은 가나 세션 및 어휘·한자 응답 기록만 포함합니다. 다른 학습은 학습일과 영역에 포함될 수 있지만 시간에는 추가되지 않습니다.|Erfasst werden nur Kana-Sitzungszeit und Antwortzeit für Wortschatz/Kanji. Andere Aktivitäten können für Lerntage und Bereiche zählen, ohne Minuten hinzuzufügen.")}</p>
 </section>;
}
type ChartMetric="time"|"reviews"|"areas";
function Timeline({report,lang}:{report:Report;lang:UiLanguage}){
 const l=l10(lang),[range,setRange]=useState<7|30>(7),[metric,setMetric]=useState<ChartMetric>("time");
 const days=report.insights.days.slice(-range),today=days[days.length-1].date;
 const [selected,setSelected]=useState(today),scroll=useRef<HTMLDivElement>(null);
 const chosen=days.find(d=>d.date===selected)??days[days.length-1];
 const value=(d:InsightDay)=>metric==="time"?d.recordedMs/60000:metric==="reviews"?reviews(d):d.areas.length;
 const max=Math.max(1,...days.map(value),metric==="time"?report.goal:metric==="areas"?7:0);
 const label=metric==="time"?l("Recorded minutes|기록 시간|Erfasste Minuten"):metric==="reviews"?l("Reviews|복습|Wiederholungen"):l("Recorded areas|기록 영역|Erfasste Bereiche");
 const shown=(d:InsightDay)=>metric==="time"?minutes(d.recordedMs):String(value(d));
 useEffect(()=>{if(range===30&&scroll.current)scroll.current.scrollLeft=scroll.current.scrollWidth},[range]);
 return <section className="r83-panel"><div className="r83-heading"><h2><CalendarDays size={19}/> {l("Study history|학습 기록|Lernverlauf")}</h2><div className="r83-segments" aria-label={l("Time range|기간|Zeitraum")}>{([7,30] as const).map(n=><button key={n} type="button" aria-pressed={range===n} onClick={()=>{setRange(n);setSelected(today)}}>{n} {l("days|일|Tage")}</button>)}</div></div>
  <div className="r83-segments r83-metrics" aria-label={l("History metric|기록 지표|Verlaufsmetrik")}>{(["time","reviews","areas"] as const).map(k=><button key={k} type="button" aria-pressed={metric===k} onClick={()=>setMetric(k)}>{l(k==="time"?"Time|시간|Zeit":k==="reviews"?"Reviews|복습|Wiederholungen":"Areas|영역|Bereiche")}</button>)}</div>
  <div className="r83-chart-meta"><strong>{label}</strong><span>{metric==="time"?l("Dashed line: current daily goal|점선: 현재 일일 목표|Gestrichelte Linie: aktuelles Tagesziel"):l("Select a date for details|날짜를 선택해 상세 보기|Datum für Details auswählen")}</span></div>
  <div className="r83-chart-scroll" ref={scroll}><div className="r83-chart" data-range={range} style={{gridTemplateColumns:`repeat(${range}, minmax(0,1fr))`}}>
   {days.map((d,i)=><button type="button" key={d.date} aria-pressed={chosen.date===d.date} aria-label={`${shortDate(d.date,lang)}: ${shown(d)} ${label}`} onClick={()=>setSelected(d.date)} className="r83-day">
    <span className="r83-bar-value">{shown(d)}</span><span className="r83-bar-well">{metric==="time"&&<i className="r83-goal-line" style={{bottom:`${100*report.goal/max}%`}}/>}<i className="r83-bar" data-active={d.active} style={{height:`${100*value(d)/max}%`,minHeight:value(d)>0?"3px":0}}/></span>
    <span className="r83-day-label">{range===7?new Date(d.date+"T12:00:00").toLocaleDateString(lang,{weekday:"short"}):d.date.slice(-2)}</span><span className="r83-day-dot" data-active={d.active} aria-hidden="true"/>
   </button>)}</div></div>
  <div className="r83-day-detail" aria-live="polite"><h3>{shortDate(chosen.date,lang)} {chosen.date===today?" · "+l("Today|오늘|Heute"):""}</h3><div className="r83-detail-metrics"><div><strong>{minutes(chosen.recordedMs)} {l("min|분|Min.")}</strong><small>{l("Recorded time|기록 시간|Erfasste Zeit")}</small></div><div><strong>{reviews(chosen)}</strong><small>{l("Reviews (all sources)|복습 (전체)|Wiederholungen (alle Quellen)")}</small></div><div><strong>{chosen.kanaSessions}</strong><small>{l("Completed kana sessions|완료 가나 세션|Kana-Sitzungen abgeschlossen")}</small></div><div><strong>{chosen.wordResponses}</strong><small>{l("Word/kanji responses|어휘·한자 답변|Wort-/Kanji-Antworten")}</small></div><div><strong>{chosen.bunshoActivities}</strong><small>{l("Course practice logs|코스 연습 기록|Kursübungsprotokolle")}</small></div></div>
  <div className="r83-area-chips">{chosen.areas.length?insightAreas.filter(a=>chosen.areas.includes(a)).map(a=><span key={a}>{l(names[a])}</span>):<span>{chosen.active?l("Activity recorded; skill detail unavailable|활동 기록 있음 · 영역 정보 없음|Aktivität erfasst; Bereich nicht bekannt"):l("No recorded study|학습 기록 없음|Kein Lernen erfasst")}</span>}</div></div>
 </section>;
}
const outcomeClass=(name:string)=>name.startsWith("Independent")||name.startsWith("Correct outcomes")?"r83-outcome-independent":name.startsWith("Other correct")?"r83-outcome-other":name.startsWith("Assisted")?"r83-outcome-assisted":name.startsWith("Incorrect")?"r83-outcome-error":"r83-outcome-neutral";
function Outcomes({report,lang}:{report:Report;lang:UiLanguage}){
 const l=l10(lang),[range,setRange]=useState<7|30>(7),days=report.insights.days.slice(-range);
 const rows=[
  {title:"Kana · completed sessions|가나 · 완료 세션|Kana · abgeschlossene Sitzungen",items:[["Independent correct|독립 정답|Selbstständig richtig",sum(days,d=>d.kana.independent)],["Assisted correct|보조 정답|Mit Hilfe richtig",sum(days,d=>d.kana.assisted)],["Incorrect|오답|Falsch",sum(days,d=>d.kana.incorrect)],["Skipped|건너뜀|Übersprungen",sum(days,d=>d.kana.other)]] as [string,number][]},
  {title:"Vocabulary & kanji · responses|어휘와 한자 · 응답|Wortschatz & Kanji · Antworten",items:[["Independent correct|독립 정답|Selbstständig richtig",sum(days,d=>d.word.independent)],["Other correct|기타 정답|Sonstige richtige",sum(days,d=>d.word.otherCorrect)],["Assisted|보조 사용|Mit Hilfe",sum(days,d=>d.word.assisted)],["Incorrect / revealed|오답·정답 공개|Falsch / aufgedeckt",sum(days,d=>d.word.incorrect)],["Uncertain|불확실|Unsicher",sum(days,d=>d.word.other)]] as [string,number][]},
  {title:"Course · retained practice records|코스 · 보존된 연습 기록|Kurs · erhaltene Übungsdaten",items:[["Correct outcomes|정답 결과|Richtige Ergebnisse",sum(days,d=>d.course.correct)],["Incorrect / partial|오답·부분 정답|Falsch / teilweise",sum(days,d=>d.course.incorrect)],["Self-assessed / unrecognized|자가 평가·미인식|Selbstbewertet / nicht erkannt",sum(days,d=>d.course.other)]] as [string,number][],assisted:sum(days,d=>d.course.assisted)},
 ];
 return <section className="r83-panel"><div className="r83-heading"><h2>{l("Response evidence|응답 근거|Antwortergebnisse")}</h2><div className="r83-segments">{([7,30] as const).map(n=><button key={n} type="button" aria-pressed={range===n} onClick={()=>setRange(n)}>{n} {l("days|일|Tage")}</button>)}</div></div>
  <div className="r83-outcome-grid">{rows.map(r=>{const total=r.items.reduce((n,[,v])=>n+v,0);return <article key={r.title} className="r83-outcomes"><h3>{l(r.title)}</h3>{total?<><div className="r83-stack" aria-hidden="true">{r.items.map(([key,n],i)=>n>0&&<span key={key} className={outcomeClass(key)} style={{width:`${100*n/total}%`}}/>)}</div><ul>{r.items.map(([name,n],i)=><li key={name}><i className={outcomeClass(name)}/><span>{l(name)}</span><strong>{n}</strong></li>)}</ul>{"assisted" in r&&<p className="r83-note">{r.assisted} {l("assisted items (may overlap outcomes)|보조 사용 문항 (결과와 중복 가능)|Unterstützte Aufgaben (können sich überschneiden)")}</p>}</>:<p className="r83-note">{l("No detailed responses recorded in this period.|이 기간의 상세 응답 기록이 없습니다.|Keine detaillierten Antworten in diesem Zeitraum.")}</p>}</article>})}</div>
  <p className="r83-note">{l("These are different native evidence types, not a combined accuracy or proficiency score. Correct with unknown independence stays separate; course assistance can overlap correct or incorrect outcomes. Older detailed practice records may be unavailable.|서로 다른 기록 유형이며 통합 정확도나 숙련도 점수가 아닙니다. 독립 여부가 불명확한 정답은 별도이며 코스의 보조 사용은 결과와 중복될 수 있습니다. 오래된 상세 기록은 없을 수 있습니다.|Unterschiedliche Datentypen, keine gemeinsame Genauigkeits- oder Kompetenznote. Richtige Antworten mit unbekannter Selbstständigkeit bleiben getrennt; Kurshilfen können sich mit Ergebnissen überschneiden. Ältere Detaildaten können fehlen.")}</p>
 </section>;
}
export function ProgressInsights({report,lang}:{report:Report;lang:UiLanguage}){
 const l=l10(lang),week=report.insights.days.slice(-7),previous=report.insights.days.slice(-14,-7);
 const count=active(week),delta=count-active(previous);
 const areas=report.insights.areaCoverage;
 const next=report.path.lanes.filter(x=>x.available&&x.recommend).sort((a,b)=>(areas.find(x=>x.kind===a.kind)?.days??0)-(areas.find(x=>x.kind===b.kind)?.days??0)||a.last.localeCompare(b.last))[0];
 const weak=report.path.recovery.recommendations.filter(x=>x.ready).slice(0,3);
 return <div className="r83-dashboard">
  <div className="r83-summary-cards">
   <article><CalendarDays size={19}/><strong>{count}<small>/7</small></strong><span>{l("Active days · last 7 days|학습일 · 최근 7일|Lerntage · letzte 7 Tage")}</span><small>{delta>0?"+":""}{delta} {l("vs preceding 7 days|이전 7일 대비|ggü. vorherigen 7 Tagen")}</small></article>
   <article><CheckCircle2 size={19}/><strong>{report.insights.streak}</strong><span>{l("Recorded day streak|연속 학습일|Erfasste Serie in Tagen")}</span><small>{l("Through today or yesterday|오늘 또는 어제까지|Bis heute oder gestern")}</small></article>
   <article><Clock3 size={19}/><strong>{minutes(sum(week,d=>d.recordedMs))}<small> {l("min|분|Min.")}</small></strong><span>{l("Recorded time · last 7 days|기록 시간 · 최근 7일|Erfasste Zeit · letzte 7 Tage")}</span><small>{l("Kana & word/kanji time|가나·어휘·한자 시간|Kana-, Wort-/Kanji-Zeit")}</small></article>
   <article><RotateCw size={19}/><strong>{sum(week,reviews)}</strong><span>{l("Reviews · last 7 days|복습 · 최근 7일|Wiederholungen · letzte 7 Tage")}</span><small>{report.rows.length} {l("currently due|현재 복습 대기|aktuell fällig")}</small></article>
  </div>
  <GoalEditor report={report} lang={lang}/>
  <Timeline report={report} lang={lang}/>
  <section className="r83-panel"><div className="r83-heading"><h2>{l("Skill coverage & course progress|영역별 학습과 과정 진도|Lernbereiche & Kursfortschritt")}</h2><span className="r83-note">{l("Last 7 days · selected courses|최근 7일 · 선택 과정|Letzte 7 Tage · gewählte Kurse")}</span></div>
   <div className="r83-skill-grid">{report.path.lanes.map(lane=>{const days=areas.find(a=>a.kind===lane.kind)?.days??0;return <button type="button" className="r83-skill" key={lane.kind} onClick={()=>go(lane.href)}><span className="r83-skill-top"><strong>{l(names[lane.kind])}</strong>{lane.level&&<span>{lane.level}</span>}<ArrowRight size={16}/></span><span className="r83-skill-days">{days}/7 {l("recorded days|기록일|erfasste Tage")}</span><span className="r83-mini-week" aria-hidden="true">{week.map(d=><i key={d.date} data-active={d.areas.includes(lane.kind)}/>)}</span>{lane.total!==undefined&&lane.done!==undefined&&<><span className="r83-skill-score"><strong>{lane.done}/{lane.total}</strong> {l(metricNames[lane.kind])}</span><progress max={Math.max(1,lane.total)} value={Math.min(lane.done,lane.total)} aria-label={l(metricNames[lane.kind])}/></>}{!lane.available&&<small>{l("Japanese voice unavailable|일본어 음성 없음|Japanische Stimme fehlt")}</small>}</button>})}</div>
   <p className="r83-note">{l("Course counts use different completion criteria. Weekly area coverage reflects identifiable records across all levels, not inferred proficiency.|과정별 완료 기준이 다릅니다. 주간 영역 기록은 전체 레벨의 확인 가능한 기록이며 추정 숙련도가 아닙니다.|Kurse verwenden unterschiedliche Abschlusskriterien. Wochenabdeckung umfasst identifizierbare Daten aller Niveaus, keine geschätzte Kompetenz.")}</p>
  </section>
  <Outcomes report={report} lang={lang}/>
  <section className="r83-panel"><div className="r83-heading"><h2>{l("Suggested next actions|추천 다음 학습|Empfohlene nächste Schritte")}</h2></div><div className="r83-action-list">
   {report.rows.length>0&&<button type="button" onClick={()=>go("/?view=review")}><div><strong>{l("Review due material|예정 복습|Fälligen Stoff wiederholen")}</strong><small>{report.rows.length} {l("due targets|복습 대기 항목|fällige Lernziele")}</small></div><ArrowRight size={18}/></button>}
   {next&&<button type="button" onClick={()=>go(next.href)}><div><strong>{l("Balance your study|학습 영역 균형 맞추기|Ausgewogen lernen")}: {l(names[next.kind])}</strong><small>{areas.find(a=>a.kind===next.kind)?.days??0}/7 {l("recorded days · available unfinished course|기록일 · 진행 중 과정|erfasste Tage · verfügbarer offener Kurs")}</small></div><ArrowRight size={18}/></button>}
   {weak.map(g=><button type="button" key={g.id} onClick={()=>go(g.href)}><div><strong>{l(g.title)}</strong><small>{g.topic&&recoveryText(lang,g.topic)+" · "}{g.level&&g.level+" · "}{recoveryEvidence(g,lang)}</small></div><ArrowRight size={18}/></button>)}
   {!report.rows.length&&!next&&!weak.length&&<p className="r83-note">{l("No due reviews or targeted recovery recommended. Choose an activity from Learn.|예정 복습이나 오답 연습 추천이 없습니다. 학습에서 활동을 선택하세요.|Keine fälligen Wiederholungen oder gezielte Fehlerübungen. Wähle eine Lernaktivität.")}</p>}
  </div></section>
 </div>;
}
