import React,{useEffect,useState} from "react";
import type {UiLanguage} from "./t/src/convergence/sharedContract";
import type {StudyPathway,StudyGoals} from "./studyInsights";
import type {PathKind,PathReason} from "./learningPath";
import {ALL_LEVELS,type LevelId,type ProficiencyBand} from "./b/src/types/curriculum";
import {failure} from "./repository";
import {ArrowRight} from "lucide-react";
import "./pathway.css";
type Report=Awaited<ReturnType<NonNullable<Window["japaneseHost"]>["summary"]>>;
const placementHref="/?module=bunshou&section=practice&tab=mixed&assess=placement";
export const goalNames:Record<StudyPathway,string>={
 balanced:"Balanced|균형 학습|Ausgewogen",conversation:"Conversation|회화|Konversation",reading:"Reading|독해|Lesen",exam:"Exam preparation|시험 준비|Prüfungsvorbereitung",travel:"Travel|여행|Reisen"
};
const labels:Record<PathKind,string>={kana:"Kana|가나|Kana",vocabulary:"Vocabulary|어휘|Wortschatz",kanji:"Kanji|한자|Kanji",grammar:"Grammar|문법|Grammatik",sentences:"Sentences|문장|Sätze",reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören"};
export const pathReasons:Record<PathReason,string>={
 priority:"Your priority skill|선택한 집중 영역|Dein Schwerpunktthema",goal:"Matches your learning goal|학습 목표에 맞음|Passt zu deinem Lernziel",foundation:"Build kana foundations|가나 기초 학습|Kana-Grundlagen",recovery:"Recent mistakes to reinforce|최근 오답 보완|Aktuelle Fehler festigen",coverage:"Not practiced recently|최근 연습 부족|Länger nicht geübt"
};
const bands:ProficiencyBand[]=["A1","A2","B1","B2","C1"];
export function PathwaySettings({report,lang}:{report:Report;lang:UiLanguage}){
 const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]||s.split("|")[0];
 const [goal,setGoal]=useState<StudyPathway>(report.studyGoals.pathway??"balanced");
 const [priority,setPriority]=useState<StudyGoals["priority"]>(report.studyGoals.priority??"none");
 const focus=report.path.academyFocus;
 const wordBand=report.path.lanes.find(x=>x.kind==="vocabulary")?.level as ProficiencyBand||"A1";
 const kanjiBand=report.path.lanes.find(x=>x.kind==="kanji")?.level as ProficiencyBand||"A1";
 const [classes,setClasses]=useState({...focus,wordBand,kanjiBand});
 const [busy,setBusy]=useState(false),[message,setMessage]=useState("");
 useEffect(()=>{setGoal(report.studyGoals.pathway??"balanced");setPriority(report.studyGoals.priority??"none")},[report.studyGoals.pathway,report.studyGoals.priority]);
 useEffect(()=>setClasses({...focus,wordBand,kanjiBand}),[focus.sentenceCourse,focus.grammarCourse,focus.readingCourse,wordBand,kanjiBand]);
 const latest=report.placement;
 const valid=latest?.revision==="R86"&&latest.suggestedSentenceCourse&&latest.suggestedGrammarCourse&&latest.suggestedReadingCourse;
 const save=async()=>{
  if(busy)return;setBusy(true);setMessage("");
  const host=window.japaneseHost!;
  try{
   await host.flush();
   const k=await host.K.loadFullState();
   if(k.preferences.selectedLevel!==classes.wordBand||k.preferences.selectedKanjiBand!==classes.kanjiBand)
    await host.K.savePreferences({...k.preferences,selectedLevel:classes.wordBand,selectedKanjiBand:classes.kanjiBand});
   const b=host.B.load();
   const {sentenceCourse,grammarCourse,readingCourse}=classes;
   if(b.settings.academyFocus?.sentenceCourse!==sentenceCourse||b.settings.academyFocus?.grammarCourse!==grammarCourse||b.settings.academyFocus?.readingCourse!==readingCourse){
     const result=host.B.save({...b,settings:{...b.settings,selectedLevel:sentenceCourse,academyFocus:{sentenceCourse,grammarCourse,readingCourse}}});
     if(!result.ok)throw Error(result.error||"Course save failed");
   }
   await host.flush();await host.saveStudyGoals({pathway:goal,priority});setMessage(l("Learning path saved|학습 경로 저장됨|Lernpfad gespeichert"));
  }catch(e){failure(e);setMessage(l("Could not save every setting. Reload and check your choices.|일부 설정을 저장하지 못했습니다. 다시 확인하세요.|Nicht alle Einstellungen gespeichert. Bitte neu laden und prüfen."))}
  finally{setBusy(false)}
 };
 const same=goal===report.studyGoals.pathway&&priority===report.studyGoals.priority&&classes.sentenceCourse===focus.sentenceCourse&&classes.grammarCourse===focus.grammarCourse&&classes.readingCourse===focus.readingCourse&&classes.wordBand===wordBand&&classes.kanjiBand===kanjiBand;
 return <details className="r86-pathway" data-testid="personalized-pathway"><summary><strong>{l("Personalize learning path|학습 경로 맞춤 설정|Lernpfad personalisieren")}</strong><span>{l(goalNames[report.studyGoals.pathway??"balanced"])}</span></summary>
 <div className="r86-pathway-body">
  <div className="r86-fields">
   <label>{l("Learning goal|학습 목표|Lernziel")}<select value={goal} disabled={busy} onChange={e=>setGoal(e.target.value as StudyPathway)}>{Object.entries(goalNames).map(([id,label])=><option key={id} value={id}>{l(label)}</option>)}</select></label>
   <label>{l("Additional priority skill|추가 집중 영역|Zusätzlicher Schwerpunkt")}<select value={priority} disabled={busy} onChange={e=>setPriority(e.target.value as StudyGoals["priority"])}><option value="none">{l("No extra priority|추가 집중 없음|Kein zusätzlicher Schwerpunkt")}</option>{Object.entries(labels).map(([id,label])=><option key={id} value={id}>{l(label)}</option>)}</select></label>
  </div>
  <div className="r86-placement">
   <div><strong>{l("Placement diagnostic|레벨 진단|Einstufungsdiagnose")}</strong><p>{l("Grammar and reading probes. Other skills are not placed by this diagnostic.|문법·독해 진단이며 다른 영역의 레벨은 측정하지 않습니다.|Grammatik- und Leseaufgaben; andere Fertigkeiten werden nicht eingestuft.")}</p></div>
   <button type="button" onClick={()=>window.japaneseNavigate(placementHref)}>{l("Open placement|레벨 진단 열기|Einstufung öffnen")} <ArrowRight size={16}/></button>
   {latest&&<div className="r86-placement-result">
    {valid?<><strong>{l("Latest suggested start|최근 추천 시작 단계|Letzte Startempfehlung")}</strong> · {new Date(latest.completedAt).toLocaleDateString(lang)} · {latest.isFamiliarRetake?l("Familiar retake|기존 문항 재응시|Bekannte Aufgaben"):l("Diagnostic estimate|진단 추정|Diagnostische Schätzung")}
     <p>{l(labels.sentences)} {latest.suggestedSentenceCourse} · {l(labels.grammar)} {latest.suggestedGrammarCourse} · {l(labels.reading)} {latest.suggestedReadingCourse}</p>
     {latest.placementEvidence&&<p>{(["grammar","reading"] as const).map(kind=>{const rows=latest.placementEvidence![kind];return `${l(labels[kind])}: ${rows.reduce((n,x)=>n+x.correct,0)}/${rows.reduce((n,x)=>n+x.answered,0)} ${l("correct|정답|richtig")}`}).join(" · ")}</p>}
     <button type="button" disabled={busy} onClick={()=>setClasses(v=>({...v,sentenceCourse:latest.suggestedSentenceCourse!,grammarCourse:latest.suggestedGrammarCourse!,readingCourse:latest.suggestedReadingCourse!}))}>{l("Use suggested course levels|추천 단계 선택|Empfohlene Niveaus wählen")}</button>
    </>:<p>{l("Earlier diagnostic result. Take the updated diagnostic for level-specific guidance.|이전 진단 결과입니다. 단계별 추천을 위해 새 진단을 풀어 보세요.|Frühere Diagnose. Nutze die aktualisierte Einstufung für niveauspezifische Empfehlungen.")}</p>}
   </div>}
  </div>
  <div className="r86-fields level-fields">
   {(["sentenceCourse","grammarCourse","readingCourse"] as const).map((key,i)=><label key={key}>{l(labels[(["sentences","grammar","reading"] as const)[i]])}<select value={classes[key]} disabled={busy} onChange={e=>setClasses(v=>({...v,[key]:e.target.value as LevelId}))}>{ALL_LEVELS.map(x=><option key={x}>{x}</option>)}</select></label>)}
   {(["wordBand","kanjiBand"] as const).map((key,i)=><label key={key}>{l(labels[i===0?"vocabulary":"kanji"])}<select value={classes[key]} disabled={busy} onChange={e=>setClasses(v=>({...v,[key]:e.target.value as ProficiencyBand}))}>{bands.map(x=><option key={x}>{x}</option>)}</select></label>)}
  </div>
  {report.path.lanes.some(lane=>lane.kind!=="kana"&&lane.kind!=="listening"&&lane.total&&lane.done===lane.total)&&
   <p className="r86-note">{l("Current course coverage complete:|현재 과정 항목 완료:|Aktueller Kurs vollständig bearbeitet:")} {report.path.lanes.filter(lane=>lane.kind!=="kana"&&lane.kind!=="listening"&&lane.total&&lane.done===lane.total).map(lane=>l(labels[lane.kind])+" "+lane.level).join(", ")}. {l("Choose the next level if ready; coverage is not proficiency certification.|준비되었다면 다음 단계를 선택하세요. 완료 수는 능력 인증이 아닙니다.|Wähle bei Bedarf das nächste Niveau; Bearbeitung ist kein Sprachnachweis.")}</p>}
  <p className="r86-note">{l("Goals change new-lesson priorities, not existing review dates. Course levels are independent.|목표는 새 학습의 우선순위만 변경하며 복습 일정은 유지됩니다. 과정별 레벨을 따로 설정할 수 있습니다.|Ziele ändern die Priorität neuer Lektionen, nicht bestehende Wiederholungstermine. Kursniveaus sind unabhängig.")}</p>
  <button className="journey-main-action" type="button" disabled={busy||same} onClick={()=>void save()}>{l(busy?"Saving…|저장 중…|Speichern…":"Save learning path|학습 경로 저장|Lernpfad speichern")}</button>
  {message&&<p role="status">{message}</p>}
 </div>
 </details>
}
export function NextActivities({report,lang}:{report:Report;lang:UiLanguage}){
 const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]||s.split("|")[0];
 const items=report.path.recommendations.slice(0,3);
 return items.length? <div className="r86-next" aria-label={l("Upcoming new learning|다음 새 학습|Nächste neue Lernaktivitäten")}>
 {items.map(({lane,reason},i)=><button type="button" key={lane.kind} onClick={()=>window.japaneseNavigate(lane.href)}><span className="r86-index">{i+1}</span><span><strong>{l(labels[lane.kind])}{lane.level?" · "+lane.level:""}</strong><small>{l(pathReasons[reason])}</small></span><ArrowRight size={16}/></button>)}
 </div>:null;
}
