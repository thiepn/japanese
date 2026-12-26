import React, {useState} from "react";
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, Clock3, Play, RotateCw, Target } from "lucide-react";
import type { UiLanguage } from "./t/src/convergence/sharedContract";
import { launchDailyRound } from "./RoundBar";
import { failure } from "./repository";
import { daily } from "./daily";
import type {PathLane} from "./learningPath";
import {pathReasons} from './PathwaySettings';
import "./journey.css";

type Report=Awaited<ReturnType<NonNullable<Window["japaneseHost"]>["summary"]>>;
type Resume=[string,string,string,string];
const names:Record<PathLane["kind"],string>={
 kana:"Kana|가나|Kana", vocabulary:"Vocabulary|어휘|Wortschatz",kanji:"Kanji|한자|Kanji",grammar:"Grammar|문법|Grammatik",sentences:"Sentences|문장|Sätze",reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören",
};
const instructions:Record<PathLane["kind"],string>={
 kana:"Recognize, recall and write Japanese characters.|일본어 문자를 읽고 기억하고 써 보세요.|Japanische Zeichen erkennen, abrufen und schreiben.",
 vocabulary:"Discover useful words, recall their meanings and use them in context.|단어의 뜻을 익히고 문맥에서 기억하세요.|Wörter entdecken, Bedeutungen abrufen und im Kontext nutzen.",
 kanji:"Connect characters with readings and useful words.|한자와 독음, 실용 단어를 연결하세요.|Kanji mit Lesungen und nützlichen Wörtern verbinden.",
 grammar:"Understand one pattern, then apply it independently.|문형을 이해하고 스스로 활용하세요.|Ein Muster verstehen und selbstständig anwenden.",
 sentences:"Recall and produce Japanese sentences.|일본어 문장을 기억하고 만들어 보세요.|Japanische Sätze abrufen und selbst bilden.",
 reading:"Read for meaning, then check your comprehension.|뜻을 파악하며 읽고 이해도를 확인하세요.|Sinn erfassen und anschließend das Verständnis prüfen.",
 listening:"Listen first, answer without the transcript, then review.|먼저 듣고 원문 없이 답한 뒤 복습하세요.|Erst hören, ohne Text antworten und danach nachbereiten."
};
export function DailyJourney({report, lang, resumes, paths}:{
 report:Report;lang:UiLanguage;resumes:Resume[];paths:string[];
}) {
 const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]??s.split("|")[0];
 const [busy,setBusy]=useState(false);
 const budget=report.goal;
 const plan=daily(report.rows,report.all,Math.max(0,budget-report.knownMinutes),report.dailyNew);
 const next=report.path.next;
 const repair=report.path.recovery.next;
 const weakGroups=report.path.recovery.groups;
 const remaining=Math.max(0,budget-report.knownMinutes);
 const review=plan.total>0, resume=resumes[0];
 const go=(href:string)=>window.japaneseNavigate(href);
 async function startReview(){if(busy)return;setBusy(true);try{const started=await launchDailyRound(report,paths);if(!started)go("/?view=review");}catch(e){failure(e);}finally{setBusy(false);}}
 const recommended=resume?"resume":review?"review":repair?"repair":next?"learn":"complete";
 const primary=()=>recommended==="resume"?go(resume[3]):recommended==="review"?void startReview():recommended==="repair"?go(repair!.href):recommended==="learn"?go(next!.href):go("/?view=learn");
 const kanaTitle=report.plans.kana.recommendedNextLesson?.title[lang];
 const concrete=next?.kind==="kana"?kanaTitle:next?.kind==="grammar"||next?.kind==="reading"?next.next:undefined;
 const title=recommended==="resume"?l("Pick up where you left off|이어서 학습하세요|Setze dort fort, wo du aufgehört hast"):
  recommended==="review"?l("Refresh what you already know|배운 내용을 복습하세요|Festige dein bisheriges Wissen"):
  recommended==="repair"?l(repair!.title):recommended==="learn"?l(names[next!.kind]):l("Nice work today|오늘도 수고했어요|Gut gemacht heute");
 const sub=recommended==="resume"?l(resume[1])+" · "+l(resume[2]):
  recommended==="review"?l("Your due cards are ready in one guided review round.|복습할 카드를 하나의 세션으로 이어서 학습하세요.|Deine fälligen Karten sind in einer geführten Runde bereit."):
  recommended==="repair"?repair!.count+" · "+l(repair!.detail):recommended==="learn"?(concrete?concrete+" · ":"")+(report.path.recommendations[0]?l(pathReasons[report.path.recommendations[0].reason]):l(instructions[next!.kind])):l("All currently recommended areas have been practiced or are complete. Choose what you want to explore next.|오늘 권장 영역을 모두 연습했거나 완료했습니다. 다음 학습을 자유롭게 선택하세요.|Alle empfohlenen Bereiche wurden heute geübt oder sind abgeschlossen. Wähle deinen nächsten Lernbereich.");
 return <section className="daily-journey" aria-label={l("Today’s study plan|오늘의 학습 계획|Heutiger Lernplan")}>
  <div className="journey-top"><div><p className="journey-kicker"><Target size={14}/>{l("YOUR NEXT STEP|다음 학습|DEIN NÄCHSTER SCHRITT")}</p><h2>{title}</h2><p>{sub}</p>
    <button type="button" className="journey-main-action" disabled={busy} onClick={primary}>{l(busy?"Opening…|여는 중…|Wird geöffnet…":recommended==="resume"?"Resume session|학습 이어가기|Sitzung fortsetzen":recommended==="review"?"Start / resume review|복습 시작·이어가기|Wiederholung starten/fortsetzen":recommended==="repair"?"Recover recent mistakes|최근 오답 복구|Aktuelle Fehler üben":recommended==="learn"?"Continue learning|학습 계속|Weiterlernen":"Choose a lesson|레슨 선택|Lektion wählen")}<ArrowRight size={18}/></button>
  </div><aside className="journey-goal"><div className="journey-goal-heading"><Clock3 size={18}/><strong>{l("Daily time goal|하루 학습 목표|Tägliches Zeitziel")}</strong></div><div className="journey-metric">{report.knownMinutes}<span> / {budget} {l("min|분|Min.")}</span></div>
    <progress max={Math.max(1,budget)} value={Math.min(report.knownMinutes,budget)} aria-label={l("Recorded kana and vocabulary time|가나와 어휘 기록 시간|Erfasste Kana- und Wortschatzzeit")}/>
    <small>{l("Recorded kana & vocabulary time only. Other activity counts are shown below.|가나·어휘 학습 시간만 표시됩니다. 다른 학습은 아래 활동 수를 참고하세요.|Erfasst nur Kana- und Wortschatzzeit. Andere Aktivitäten stehen unten.")}</small>
    <div className="journey-goal-foot"><span>{l("Areas practiced|연습한 영역|Geübte Bereiche")}</span><strong>{report.path.lanes.filter(x=>x.today>0).length} / 7</strong></div>
  </aside></div>
  <div className="journey-steps">
    <button type="button" onClick={()=>resume?go(resume[3]):go("/?view=learn")} className="journey-step" data-status={resume?"ready":"done"}><span className="journey-step-icon">{resume?<Play size={19}/>:<CheckCircle2 size={19}/>}</span><span><strong>{l("1. Resume|1. 이어서 학습|1. Fortsetzen")}</strong><small>{resume?l(resume[1]):l("No unfinished session|중단된 학습 없음|Keine offene Sitzung")}</small></span><ChevronRight size={16}/></button>
    <button type="button" onClick={()=>review?void startReview():go("/?view=review")} disabled={busy} className="journey-step" data-status={review?"ready":"done"}><span className="journey-step-icon">{review?<RotateCw size={19}/>:<CheckCircle2 size={19}/>}</span><span><strong>{l("2. Review|2. 복습|2. Wiederholen")}</strong><small>{review?`${plan.total} ${l("due|복습 대기|fällig")} · ~${plan.estimate} min`:l("No reviews due|복습할 항목 없음|Nichts fällig")}</small></span><ChevronRight size={16}/></button>
    {weakGroups.length>0&&<button type="button" className="journey-step" data-status={repair?"ready":"done"} onClick={()=>go(repair?.href??weakGroups[0].href)}><span className="journey-step-icon"><RotateCw size={19}/></span><span><strong>{l("3. Recover|3. 오답 회복|3. Fehler üben")}</strong><small>{repair?l(repair.title):l("Optional extra practice|선택 추가 연습|Freiwilliges Zusatztraining")}</small></span><ChevronRight size={16}/></button>}
    <button type="button" className="journey-step" data-status={next?"ready":"done"} onClick={()=>go(next?.href??"/?view=learn")}><span className="journey-step-icon">{next?<BookOpen size={19}/>:<CheckCircle2 size={19}/>}</span><span><strong>{l(weakGroups.length?"4. Learn|4. 새로 학습|4. Lernen":"3. Learn|3. 새로 학습|3. Lernen")}</strong><small>{next?l(names[next.kind])+(next.level?" · "+next.level:""):l("Explore at your pace|자유로운 학습|Lerne in deinem Tempo")}</small></span><ChevronRight size={16}/></button>
  </div>
  {weakGroups.length>0&&<section className="r81-recovery"><div className="flex items-center justify-between gap-2"><h3>{l("Targeted practice|맞춤 연습|Gezieltes Training")}</h3><span>{l("Based on recorded mistakes|실제 오답 기록 기반|Aus protokollierten Fehlern")}</span></div>
    <div className="r81-recovery-grid">{weakGroups.slice(0,4).map(g=><button type="button" key={g.id} onClick={()=>go(g.href)}><div><strong>{l(g.title)}</strong><small>{l(g.detail)}</small></div><b>{g.count}</b><ChevronRight size={14}/></button>)}</div>
    {weakGroups.length>4&&<details><summary>{l("More practice areas|다른 연습 영역|Weitere Übungsbereiche")}</summary><div className="r81-recovery-grid">{weakGroups.slice(4).map(g=><button type="button" key={g.id} onClick={()=>go(g.href)}><div><strong>{l(g.title)}</strong><small>{l(g.detail)}</small></div><b>{g.count}</b><ChevronRight size={14}/></button>)}</div></details>}
    <p>{l("Review due cards first. One focused recovery round is enough for today's recommendation; other mistakes remain available. Counts describe recorded issues, not a proficiency score.|예정된 복습이 먼저입니다. 오늘은 한 번의 맞춤 오답 연습을 권장하고 나머지는 선택할 수 있습니다. 개수는 기록된 문제이며 숙달 점수가 아닙니다.|Fällige Karten zuerst. Eine gezielte Fehlerrunde genügt für die heutige Empfehlung; weitere Fehler bleiben verfügbar. Zahlen sind beobachtete Probleme, keine Kompetenzwerte.")}</p>
  </section>}
  <div className="journey-evidence"><span><strong>{report.completedToday}</strong> {l("reviews recorded|기록된 복습|erfasste Wiederholungen")}</span><span><strong>{plan.overdue}</strong> {l("overdue|기한 초과|überfällig")}</span><span><strong>{plan.allowance}</strong> {l("suggested new items|권장 새 항목|empfohlene neue Einträge")}</span>{remaining===0&&<span className="journey-goal-hit">{l("Recorded time goal reached|기록 시간 목표 달성|Erfasstes Zeitziel erreicht")}</span>}</div>
 </section>;
}
