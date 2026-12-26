import React,{useMemo,useState} from "react";
import { AudioLines, Brain, BookOpen, Feather, Zap, ArrowRight } from "lucide-react";
import { useKotoba } from "../context/KotobaContext";
import { contentService } from "../services/contentLoader";
import { createSeededRng,shuffleSeeded } from "../engine/exerciseGenerator";
import { LESSON_STYLES,type LessonStyle } from "../engine/lessonMix";
import { validTypedClozeExamples } from "../engine/typedCloze";
import type {CEFRLevel,UILanguage} from "../types/content";
import "./sprint.css";
const language=(lang:UILanguage,en:string,ko:string,de:string)=>lang==="ko"?ko:lang==="de"?de:en;
const styles={
 balanced:{icon:Zap,name:["Balanced","균형","Ausgewogen"],desc:["Mix meaning, reading, context and audio.","뜻·독음·문맥·듣기를 골고루 학습.","Bedeutung, Lesung, Kontext und Ton mischen."]},
 recall:{icon:Brain,name:["Active recall","능동 회상","Aktiver Abruf"],desc:["Type meanings and Japanese forms.","뜻과 일본어 표현을 직접 입력.","Bedeutungen und japanische Formen eintippen."]},
 context:{icon:BookOpen,name:["Context builder","문맥 복원","Kontexttraining"],desc:["Fill an original Japanese sentence with its exact missing form.","원문 속 빠진 일본어 형태를 복원.","Die fehlende Originalform im Satz ergänzen."]},
 listening:{icon:AudioLines,name:["Listening challenge","듣기 도전","Hörtraining"],desc:["Recognize sounds and type what you hear.","소리를 듣고 뜻·표기를 답하세요.","Gesprochenes erkennen und eintippen."]}
} as const;
export function LessonStylePicker({lang,style,select,audio}:{lang:UILanguage;style:LessonStyle;select:(x:LessonStyle)=>void;audio:boolean}){
 const l=(x:readonly[string,string,string])=>language(lang,...x);
 return <div className="r75-style-picker" role="group" aria-label={language(lang,"Practice style","연습 방식","Übungsstil")}>
 {LESSON_STYLES.map(id=>{const spec=styles[id],Icon=spec.icon;return <button key={id} type="button" className="r75-style" aria-pressed={id===style} disabled={id==="listening"&&!audio} onClick={()=>select(id)}><Icon size={18}/><span><strong>{l(spec.name)}</strong><small>{id==="listening"&&!audio?language(lang,"Japanese voice unavailable","일본어 음성 없음","Japanische Stimme fehlt"):l(spec.desc)}</small></span></button>;})}
 </div>;
}
type Source="level"|"studied"|"missed";
const levels:CEFRLevel[]=["A1","A2","B1","B2","C1"];
export function PracticeSprint(){
 const {preferences,audioAvailable,memoryTargets,attempts,ensureLevelLoaded,launchStudy,loadedLevels}=useKotoba();
 const lang=preferences.uiLanguage,l=(en:string,ko:string,de:string)=>language(lang,en,ko,de);
 const [level,setLevel]=useState<CEFRLevel>(preferences.selectedLevel);
 const [style,setStyle]=useState<LessonStyle>("balanced");
 const [source,setSource]=useState<Source>(()=>new URLSearchParams(location.search).get("source")==="missed"?"missed":"level");
 const [count,setCount]=useState(8);
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState("");
 const targets=useMemo(()=>new Set(memoryTargets.filter(x=>x.entityType==="lexeme"&&!x.archivedReason&&!x.suspended).map(x=>x.entityId)),[memoryTargets]);
 const missed=useMemo(()=>{
  const latest=new Map<string,typeof attempts[number]>();
  for(const a of attempts){if(a.entityType!=="lexeme"||!["correct","assisted","incorrect","revealed"].includes(a.outcome)||a.exerciseFamily==="vocab-discover")continue;
   const old=latest.get(a.entityId);if(!old||old.timestamp<a.timestamp)latest.set(a.entityId,a);}
  const failed=[...latest.values()].filter(a=>a.outcome==="incorrect"||a.outcome==="revealed").sort((a,b)=>b.timestamp.localeCompare(a.timestamp));
  return new Map(failed.map((x,i)=>[x.entityId,i]));
 },[attempts]);
 const eligible=()=>{
  const entries=contentService.getAllLoadedVocab().filter(e=>e.level===level&&!e.isReferencePromoted&&e.frequencyTier!=="reference"&&e.senses[e.instructionSense??0]?.senseKind!=="reference-aggregate");
  return entries.filter(e=>(source==="level"||source==="studied"&&targets.has(e.id)||source==="missed"&&missed.has(e.id))&&(style!=="context"||validTypedClozeExamples(e,e.instructionSense??0).length>0));
 };
 const available=loadedLevels.has(level)?eligible().length:undefined;
 async function launch(){
  if(busy)return;setBusy(true);setStatus("");
  const origin=location.href;
  try{
   await ensureLevelLoaded(level);
   if(location.href!==origin)return;
   const pool=eligible();
   const ordered=source==="missed"?[...pool].sort((a,b)=>(missed.get(a.id)??Number.MAX_SAFE_INTEGER)-(missed.get(b.id)??Number.MAX_SAFE_INTEGER)):shuffleSeeded(pool,createSeededRng(Date.now()));
   const selected=ordered.slice(0,count);
   if(!selected.length){setStatus(l("No matching words. Choose another level or source.","해당 어휘가 없습니다. 레벨이나 범위를 바꾸세요.","Keine passenden Wörter. Wähle ein anderes Niveau oder eine andere Quelle."));return;}
   if(style==="listening"&&!audioAvailable){setStatus(l("Japanese audio is unavailable. Choose another style.","일본어 음성이 없습니다. 다른 방식을 선택하세요.","Japanischer Ton fehlt. Wähle einen anderen Stil."));return;}
   launchStudy({mode:"practice-no-schedule",practiceOnly:true,lessonStyle:style,entityType:"lexeme",titleEn:`Practice Sprint · ${level} · ${selected.length}`,titleKo:`집중 연습 · ${level} · ${selected.length}`,entryIds:selected.map(e=>e.id)});
  }catch(e){setStatus(l("Unable to load this level. Retry when the content pack is available.","레벨을 불러올 수 없습니다. 자료가 준비되면 다시 시도하세요.","Niveau konnte nicht geladen werden. Versuche es erneut."));}
  finally{setBusy(false);}
 }
 return <section className="r75-sprint">
  <p className="journey-kicker"><Zap size={15}/>{l("QUICK PRACTICE","집중 연습","KURZTRAINING")}</p>
  <h2>{l("Practice Sprint","집중 연습","Übungssprint")}</h2>
  <p>{l("Choose a skill and a short set of actual vocabulary. Every answer is recorded as practice; your review dates stay unchanged.","실제 어휘를 짧게 연습하세요. 연습 기록은 남지만 복습 일정은 바뀌지 않습니다.","Wähle eine Fähigkeit und einen kurzen Satz echter Vokabeln. Antworten werden als Übung erfasst; Wiederholungsdaten bleiben unverändert.")}</p>
  <div className="r75-sprint-filters">
    <label>{l("Level","레벨","Niveau")}<select value={level} onChange={e=>setLevel(e.target.value as CEFRLevel)}>{levels.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>{l("Words from","어휘 범위","Wörter aus")}<select value={source} onChange={e=>setSource(e.target.value as Source)}><option value="level">{l("Full level","전체 레벨","Gesamtem Niveau")}</option><option value="studied">{l("Previously studied","학습한 어휘","Gelernten Wörtern")}</option><option value="missed">{l("Latest mistakes","최근 오답","Letzten Fehlern")}</option></select></label>
    <label>{l("Activities","활동 수","Aufgaben")}<select value={count} onChange={e=>setCount(Number(e.target.value))}>{[4,8,12,20].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
  </div>
  <LessonStylePicker lang={lang} style={style} select={setStyle} audio={audioAvailable}/>
  {style==="context"&&<p className="r75-sprint-note">{l("Only verified examples with a single source span are included. Other natural answers may exist; this is supporting practice, not an exam.","검증된 단일 빈칸 예문만 사용합니다. 다른 자연스러운 답이 있을 수 있으며 시험이 아닙니다.","Nur geprüfte Beispiele mit einer einzelnen Lücke. Andere natürliche Antworten können möglich sein; dies ist keine Prüfung.")}</p>}
  <div className="r75-start-row"><span role="status">{status|| (available===undefined?l("Content loads on start","시작 시 자료 불러오기","Inhalte werden beim Start geladen"):l(`${available} matching entries`,`${available}개 해당 어휘`,`${available} passende Einträge`))}</span><button type="button" className="journey-main-action" disabled={busy||available===0||style==="listening"&&!audioAvailable} onClick={()=>void launch()}>{busy?l("Preparing…","준비 중…","Wird vorbereitet…"):l("Start sprint","연습 시작","Sprint starten")}<ArrowRight size={17}/></button></div>
 </section>;
}
