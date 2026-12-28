import React, {useEffect,useState} from "react";
import {StudyShortcuts} from "./StudyShortcuts";
import { ArrowRight, BookOpen, ChevronRight, Clock3, Play, RotateCw, Target, Compass } from "lucide-react";
import type { UiLanguage } from "./t/src/convergence/sharedContract";
import { launchDailyRound } from "./RoundBar";
import { failure } from "./repository";
import { daily } from "./daily";
import type {PathLane} from "./learningPath";
import {goalNames,pathReasons,PathwaySettings} from './PathwaySettings';
import {allocateSession,availableMinutes,normalizeSessionLength,sessionLengths,type SessionCandidate,type SessionLength} from "./sessionPlan";
import "./journey.css";
import {PracticeRecommendations} from './PracticeRecommendations';
import {WeaknessRecommendations,recoveryEvidence,recoveryText} from "./WeaknessRecommendations";

type Report=Awaited<ReturnType<NonNullable<Window["japaneseHost"]>["summary"]>>;
type Resume=[string,string,string,string];
const names:Record<PathLane["kind"],string>={
 kana:"Kana|가나|Kana", vocabulary:"Vocabulary|어휘|Wortschatz",kanji:"Kanji|한자|Kanji",grammar:"Grammar|문법|Grammatik",sentences:"Sentences|문장|Sätze",reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören",
};
const learningMinutes:Record<PathLane["kind"],number>={kana:5,vocabulary:8,kanji:8,grammar:8,sentences:8,reading:12,listening:8};
type Card=SessionCandidate&{title:string;detail:string;action:string};
const symbols={resume:Play,review:RotateCw,repair:RotateCw,learn:BookOpen,practice:Compass};
export function DailyJourney({report, lang, resumes, paths}:{
 report:Report;lang:UiLanguage;resumes:Resume[];paths:string[];
}) {
 const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]??s.split("|")[0];
 const [busy,setBusy]=useState(false),[saving,setSaving]=useState(false);
 const [length,setLength]=useState<SessionLength>(report.studyGoals.sessionMinutes??0);
 useEffect(()=>setLength(report.studyGoals.sessionMinutes??0),[report.studyGoals.sessionMinutes]);
 const budget=report.goal,minutes=availableMinutes(length,budget,report.knownMinutes);
 const plan=daily(report.rows,report.all,minutes,report.dailyNew);
 const repair=report.path.recovery.next,weakGroups=report.path.recovery.recommendations;
 const resume=resumes[0],review=plan.total>0;
 const go=(href:string)=>window.japaneseNavigate(href);
 async function startReview(){if(busy)return;setBusy(true);try{const started=await launchDailyRound(report,paths);if(!started)go("/?view=review");}catch(e){failure(e);}finally{setBusy(false);}}
 async function saveLength(value:SessionLength){
  if(saving)return;setSaving(true);
  try{await window.japaneseHost!.saveStudyGoals({sessionMinutes:value});setLength(value);}catch(e){failure(e);}finally{setSaving(false);}
 }
 const cards:Card[]=[];
 if(resume)cards.push({key:"resume",kind:"resume",href:resume[3],estimatedMinutes:Math.min(8,Math.max(5,Math.floor(minutes/2))),title:l(resume[1]),detail:l(resume[2]),action:l("Resume session|학습 이어가기|Sitzung fortsetzen")});
 if(review)cards.push({key:"review",kind:"review",estimatedMinutes:plan.estimate,title:l("Due reviews|예정 복습|Fällige Wiederholungen"),detail:plan.total+" "+l("due|복습 대기|fällig")+" · "+plan.overdue+" "+l("overdue|기한 초과|überfällig")+" · ~"+plan.estimate+" "+l("min total|분 전체|Min. insgesamt"),action:l("Start / resume review|복습 시작·이어가기|Wiederholung starten/fortsetzen")});
 if(repair)cards.push({key:"repair",kind:"repair",href:repair.href,estimatedMinutes:5,title:l(repair.title),detail:[repair.topic?recoveryText(lang,repair.topic):undefined,repair.level,recoveryEvidence(repair,lang)].filter(Boolean).join(" · "),action:repair.confirmationDue?l("Confirm delayed recall|지연 회상 확인|Verzögerten Abruf bestätigen"):l("Retry mistakes|오답 다시 풀기|Fehler erneut üben")});
 const newLessons:Card[]=report.path.recommendations.slice(0,3).map(({lane:next,reason},i)=>{
  const concrete=next.kind==="kana"?report.plans.kana.recommendedNextLesson?.title[lang]:next.kind==="grammar"||next.kind==="reading"?next.next:undefined;
  return {key:"learn-"+i,kind:"learn",href:next.href,estimatedMinutes:learningMinutes[next.kind],title:l(names[next.kind])+(next.level?" · "+next.level:""),detail:[concrete,l(pathReasons[reason])].filter(Boolean).join(" · "),action:l("Continue learning|학습 계속|Weiterlernen")};
 });
 const focused:Card[]=report.path.practice.filter(x=>!x.today&&x.reason!=="resume"&&!cards.some(c=>c.href===x.href)&&!newLessons.some(c=>c.href===x.href)).slice(0,2).map((suggested,i)=>({key:"practice-"+i,kind:"practice",href:suggested.href,estimatedMinutes:suggested.studio==="extended-writing"?12:suggested.studio==="journey"?10:5,title:l(suggested.title)+" · "+suggested.level,detail:recoveryText(lang,suggested.topic),action:l("Start focused practice|집중 연습 시작|Gezielte Übung starten")}));
 // Interleave curriculum and contextual application, then offer another skill when time permits.
 if(newLessons[0])cards.push(newLessons[0]);
 if(focused[0])cards.push(focused[0]);
 cards.push(...newLessons.slice(1),...focused.slice(1));
 const blocks=allocateSession(minutes,cards),primary=blocks[0],lookup=(key:string)=>cards.find(c=>c.key===key)!;
 const suggestedHref=primary?lookup(primary.key).href:undefined;
 // Warm just the recommended activity after the Today plan has rendered, never
 // all academies or optional audio packs. Respect connection/data-saving policy.
 useEffect(()=>{
  if(!suggestedHref||!window.japaneseWarmRoute)return;
  let idle:number|undefined;
  const timer=window.setTimeout(()=>{if(typeof window.requestIdleCallback==="function")idle=window.requestIdleCallback(()=>window.japaneseWarmRoute?.(suggestedHref));else window.japaneseWarmRoute?.(suggestedHref)},1200);
  return()=>{window.clearTimeout(timer);if(idle!==undefined)window.cancelIdleCallback?.(idle)};
 },[suggestedHref]);
 const launch=(card:Card)=>card.kind==="review"?void startReview():card.href&&go(card.href);
 const min=l("min|분|Min.");
 const remainder=minutes-blocks.reduce((n,x)=>n+x.minutes,0);
 const week=report.insights.days.slice(-7),active=week.filter(x=>x.active).length,coverage=report.insights.areaCoverage.filter(x=>x.days>0).length;
 const today=report.path.lanes.filter(x=>x.today>0).length;
 return <section className="daily-journey r118-journey" aria-label={l("Today’s study plan|오늘의 학습 계획|Heutiger Lernplan")}>
  <div className="r118-plan-header">
   <div><p className="journey-kicker"><Target size={14}/>{l("YOUR NEXT STEP|다음 학습|DEIN NÄCHSTER SCHRITT")}</p><span>{l(goalNames[report.studyGoals.pathway??"balanced"])} · {report.path.focus}</span></div>
   <label><Clock3 size={16}/><span>{l("Time available now|지금 가능한 학습 시간|Jetzt verfügbare Zeit")}</span><select aria-label={l("Time available now|지금 가능한 학습 시간|Jetzt verfügbare Zeit")} value={length} disabled={saving} onChange={e=>void saveLength(normalizeSessionLength(Number(e.target.value)))}><option value={0}>{l("Auto|자동|Automatisch")} · {availableMinutes(0,budget,report.knownMinutes)} {min}</option>{sessionLengths.map(n=><option key={n} value={n}>{n} {min}</option>)}</select></label>
  </div>
  <div className="journey-top">
   <div>{primary?<><span className="r118-block-time">{primary.minutes} {min} · {l("suggested|권장|empfohlen")}</span><h2>{lookup(primary.key).title}</h2><p>{lookup(primary.key).detail}</p><button type="button" className="journey-main-action" disabled={busy} onClick={()=>launch(lookup(primary.key))}>{busy?l("Opening…|여는 중…|Wird geöffnet…"):lookup(primary.key).action}<ArrowRight size={18}/></button></>:<><h2>{l("No pending recommendations|대기 중인 추천 없음|Keine offenen Empfehlungen")}</h2><button type="button" className="journey-main-action" onClick={()=>go("/?view=practice")}>{l("Choose practice|연습 선택|Übung wählen")}<ArrowRight size={18}/></button></>}</div>
   <aside className="journey-goal"><div className="journey-goal-heading"><Clock3 size={18}/><strong>{l("Recorded time today|오늘 기록 시간|Heute erfasste Zeit")}</strong></div><div className="journey-metric">{report.knownMinutes}<span> / {budget} {min}</span></div>
    <progress max={Math.max(1,budget)} value={Math.min(report.knownMinutes,budget)} aria-label={l("Recorded kana and vocabulary time|가나와 어휘 기록 시간|Erfasste Kana- und Wortschatzzeit")}/>
    <small>{l("Only kana and vocabulary/kanji time is recorded.|가나·어휘·한자 시간만 기록됩니다.|Nur Kana- und Wortschatz-/Kanji-Zeit wird erfasst.")}</small>
    <div className="journey-goal-foot"><span>{l("Areas practiced today|오늘 연습 영역|Heute geübte Bereiche")}</span><strong>{today} / 7</strong></div>
   </aside>
   <StudyShortcuts lang={lang}/>
  </div>
  {blocks.length>1&&<div className="r118-up-next"><h3>{l("Then, if time allows|시간이 남으면|Danach, wenn Zeit bleibt")}</h3>{blocks.slice(1).map(block=>{const card=lookup(block.key),Icon=symbols[card.kind];return <button className="r118-agenda-row" type="button" key={card.key} disabled={busy} onClick={()=>launch(card)}><Icon size={19}/><span><strong>{card.title}</strong><small>{card.detail}</small></span><b>{block.minutes} {min}</b><ChevronRight size={16}/></button>})}</div>}
  {blocks.length>0&&<p className="r118-plan-note">{l("Suggested time blocks, not timed sessions. Return here to refresh the plan after studying.|권장 시간 배분이며 타이머가 아닙니다. 학습 후 돌아오면 계획이 갱신됩니다.|Empfohlene Zeitblöcke, keine Zeitlimits. Nach der Übung wird der Plan hier aktualisiert.")}{blocks.some(x=>x.kind==="review"&&x.minutes<plan.estimate)?" "+l("Pause reviews when your time is up; remaining cards stay due.|시간이 되면 복습을 멈추세요. 남은 카드는 복습 대기로 유지됩니다.|Pausiere die Wiederholung bei Zeitende; übrige Karten bleiben fällig."):""}{remainder>0?" "+remainder+" "+min+" "+l("unallocated|미배정|nicht verplant"):""}</p>}
  <div className="r118-week"><span><strong>{active}/{report.studyGoals.days}</strong> {l("study days · last 7|학습일 · 최근 7일|Lerntage · letzte 7")}</span><span><strong>{coverage}/{report.studyGoals.areas}</strong> {l("areas · last 7 days|영역 · 최근 7일|Bereiche · letzte 7 Tage")}</span><span><strong>{report.completedToday}</strong> {l("reviews today|오늘 복습|Wiederholungen heute")}</span></div>
  <details className="r95-disclosure"><summary>{l("Other study options|다른 학습 선택|Weitere Lernoptionen")}</summary><div className="r118-up-next">
    {cards.filter(c=>!blocks.some(b=>b.key===c.key)).map(card=>{const Icon=symbols[card.kind];return <button className="r118-agenda-row" type="button" key={card.key} disabled={busy} onClick={()=>launch(card)}><Icon size={19}/><span><strong>{card.title}</strong><small>{card.detail}</small></span><ChevronRight size={16}/></button>})}
    {resumes.length>1&&<button className="r74-return" type="button" onClick={()=>go("/?view=today&unfinished=1")}>{resumes.length} {l("unfinished sessions|중단된 학습|offene Sitzungen")}</button>}
    <div className="r95-quick-actions"><button type="button" className="r74-return" onClick={()=>go("/?view=review")}>{l("Review overview|복습 개요|Wiederholungsübersicht")}</button><button type="button" className="r74-return" onClick={()=>go("/?view=learn")}>{l("Curriculum|교육 과정|Kursübersicht")}</button><button type="button" className="r74-return" onClick={()=>go("/?view=practice")}>{l("Practice catalog|연습 목록|Übungskatalog")}</button><button type="button" className="r74-return" onClick={()=>go("/?view=library")}>{l("Library|보관함|Bibliothek")}</button></div>
    <WeaknessRecommendations items={weakGroups} lang={lang} completedToday={report.path.recovery.recoveredToday} diagnosis={report.path.recovery.diagnosis}/><PracticeRecommendations items={report.path.practice} lang={lang}/>
   </div></details>
  <PathwaySettings report={report} lang={lang}/>
 </section>;
}
