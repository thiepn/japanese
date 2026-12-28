import React, {useEffect,useMemo,useState} from "react";
import {ArrowRight,BookOpen,CheckCircle2,Search} from "lucide-react";
import {ALL_LEVELS,PROFICIENCY_BANDS,getBandForLevel,type LevelId,type UiLanguage} from "./b/src/types/curriculum";
import {COURSE_CATALOG,CURRICULUM_UNITS} from "./b/src/data/units";
import {localizeCourse,localizeUnit} from "./b/src/data/curriculumKoreanOverlay";
import type {learningPath,PathKind} from "./learningPath";
import "./curriculum-catalog.css";

type Path=ReturnType<typeof learningPath>;
type Stat={done:number;total:number;href:string;nextHref?:string};
type Filter="all"|"unstarted"|"unfinished"|"studied";
const names:Record<PathKind,string>={kana:"Kana|가나|Kana",vocabulary:"Vocabulary|어휘|Wortschatz",kanji:"Kanji|한자|Kanji",grammar:"Grammar|문법|Grammatik",sentences:"Sentences|문장|Sätze",reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören"};
const metrics:Record<PathKind,string>={kana:"Lessons completed|완료 레슨|Abgeschlossene Lektionen",vocabulary:"Lessons completed|완료 레슨|Abgeschlossene Lektionen",kanji:"Characters with direct success|직접 정답 한자|Kanji mit direktem Erfolg",grammar:"Targets practiced|연습 문법 항목|Geübte Grammatikziele",sentences:"Sentences studied|학습 문장|Gelernte Sätze",reading:"Current quizzes passed|현재 퀴즈 통과|Aktuelle Quiz bestanden",listening:"Independent correct|독립 정답|Selbstständig richtig"};

function Link({href,children,className}:React.PropsWithChildren<{href:string;className?:string}>){
  return <a href={href} className={className} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();window.japaneseNavigate(href)}}>{children}</a>;
}
function norm(s:string){return s.normalize("NFKC").toLocaleLowerCase().trim();}
export function CurriculumCatalog({path,lang}:{path:Path;lang:UiLanguage}){
  const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0];
  const params=new URLSearchParams(location.search),state=history.state?.curriculumBrowse;
  const [level,setLevel]=useState<LevelId>(()=>ALL_LEVELS.find(x=>x===params.get("level"))||ALL_LEVELS.find(x=>x===state?.level)||path.focus);
  const [query,setQuery]=useState<string>(()=>params.get("search")??(typeof state?.query==="string"?state.query:""));
  const [scope,setScope]=useState<boolean>(()=>params.has("scope")?params.get("scope")==="all":state?.scope===true);
  const [filter,setFilter]=useState<Filter>(()=>["all","unstarted","unfinished","studied"].includes(params.get("progress")??state?.filter)?(params.get("progress")??state?.filter):"all");
  useEffect(()=>{
    const params=new URLSearchParams(location.search);
    if(!params.has("module")&&params.get("view")==="learn")history.replaceState({...history.state,curriculumBrowse:{level,query,scope,filter}},"");
  },[level,query,scope,filter]);
  const band=getBandForLevel(level);
  const current=path.catalog.courses.find(x=>x.level===level)!;
  const shared=path.catalog.bands.find(x=>x.level===band)!;
  const course=localizeCourse(COURSE_CATALOG.find(x=>x.level===level)!,lang);
  const native=path.lanes.find(x=>x.kind==="kana")!;
  const cards:Array<{kind:PathKind;stat:Stat;level?:string;focus?:boolean}>=[
    {kind:"kana",stat:{done:native.done??0,total:native.total??0,href:"/?module=foundations&section=course#academy"}},
    {kind:"vocabulary",stat:shared.vocabulary,level:band,focus:path.lanes.find(x=>x.kind==="vocabulary")?.level===band},
    {kind:"kanji",stat:shared.kanji,level:band,focus:path.lanes.find(x=>x.kind==="kanji")?.level===band},
    ...(["grammar","sentences","reading","listening"] as const).map(kind=>({kind,stat:current[kind],level,focus:path.lanes.find(x=>x.kind===kind)?.level===level}))
  ];
  const units=useMemo(()=>CURRICULUM_UNITS.map(raw=>({raw,unit:localizeUnit(raw,lang),progress:path.catalog.units[raw.id]??{done:0,total:0}})),[lang,path.catalog.units]);
  const visible=units.filter(({raw,unit,progress})=>{
    if(!scope&&unit.level!==level)return false;
    if(filter==="unstarted"&&progress.done!==0)return false;
    if(filter==="unfinished"&&progress.done>=progress.total)return false;
    if(filter==="studied"&&(progress.total===0||progress.done!==progress.total))return false;
    const hay=norm([unit.title,raw.title,unit.japaneseSubtitle,unit.topic,unit.description,unit.canDoObjective,raw.id,unit.level,...unit.grammarFocus].join(" "));
    return norm(query).split(/\s+/).every(word=>hay.includes(word));
  });
  return <section className="curriculum-catalog" data-testid="curriculum-catalog-r88" aria-label={l("Curriculum explorer|교육 과정 탐색|Kursübersicht")}>
    <div className="catalog-heading"><h2>{l("Curriculum explorer|교육 과정 탐색|Kursübersicht")}</h2><span>{l("Browse without changing your focus levels|집중 레벨을 바꾸지 않고 탐색|Stöbern ohne Fokuskurswechsel")}</span></div>
    <div className="catalog-levels" role="group" aria-label={l("Proficiency band|숙련도 단계|Niveaustufe")}>{PROFICIENCY_BANDS.map(b=><button key={b} type="button" aria-pressed={band===b} onClick={()=>setLevel(ALL_LEVELS.find(x=>getBandForLevel(x)===b)!)}>{b}</button>)}</div>
    <div className="catalog-levels catalog-sublevels" role="group" aria-label={l("Course level|과정 레벨|Kursniveau")}>{ALL_LEVELS.filter(x=>getBandForLevel(x)===band).map(x=><button key={x} type="button" aria-pressed={level===x} onClick={()=>setLevel(x)}>{x}</button>)}</div>
    <div className="catalog-course"><BookOpen size={22}/><div><h3>{course.title}</h3><p lang="ja">{course.japaneseTitle}</p></div></div>
    <div className="catalog-cards">{cards.map(({kind,stat,level,focus})=><article key={kind} className="catalog-card">
      <div className="catalog-card-heading"><h3>{l(names[kind])}</h3>{level&&<span>{level}</span>}</div>
      {focus&&<span className="catalog-focus">{l("Your focus|집중 과정|Dein Fokus")}</span>}
      <div className="catalog-progress"><strong>{stat.done.toLocaleString(lang)}/{stat.total.toLocaleString(lang)}</strong><span>{l(metrics[kind])}</span></div>
      <progress max={Math.max(1,stat.total)} value={Math.min(stat.done,stat.total)} aria-label={l(names[kind])+" · "+l(metrics[kind])}/>
      <div className="catalog-actions"><Link href={stat.href}>{l("Browse|탐색|Ansehen")}<ArrowRight size={15}/></Link>{stat.nextHref&&<Link className="catalog-next" href={stat.nextHref}>{l("Next unfinished|다음 미완료|Nächste offene")}<ArrowRight size={15}/></Link>}</div>
    </article>)}</div>
    <div className="catalog-heading"><h2>{l("Course units|과정 단원|Kurseinheiten")}</h2><span>{visible.length}/{CURRICULUM_UNITS.length} {l("units|단원|Einheiten")}</span></div>
    <div className="catalog-filters">
      <label className="catalog-search"><Search size={18}/><input value={query} maxLength={150} onChange={e=>setQuery(e.target.value)} placeholder={l("Search topics, titles or grammar…|주제, 제목, 문법 검색…|Themen, Titel oder Grammatik suchen…")} aria-label={l("Search course units|과정 단원 검색|Kurseinheiten suchen")}/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label={l("Clear search|검색 초기화|Suche löschen")}>×</button>}</label>
      <select aria-label={l("Unit progress filter|단원 진도 필터|Einheiten nach Fortschritt filtern")} value={filter} onChange={e=>setFilter(e.target.value as Filter)}>
        <option value="all">{l("All progress|전체 진도|Alle")}</option><option value="unstarted">{l("Not started|시작 전|Nicht begonnen")}</option><option value="unfinished">{l("Unfinished|미완료|Offen")}</option><option value="studied">{l("All sentences studied|모든 문장 학습|Alle Sätze gelernt")}</option>
      </select>
      <label className="catalog-scope"><input type="checkbox" checked={scope} onChange={e=>setScope(e.target.checked)}/>{l("All levels|모든 레벨|Alle Niveaus")}</label>
    </div>
    <div className="catalog-unit-list">{visible.map(({raw,unit,progress})=><Link key={raw.id} className="catalog-unit" href={"/?module=bunshou&section=courses&level="+raw.level+"&unit="+encodeURIComponent(raw.id)}>
      <div><span className="catalog-unit-id">{unit.level} · {l("Unit|단원|Einheit")} {unit.unitNumber}</span><h3>{unit.title}</h3><span lang="ja">{unit.japaneseSubtitle}</span></div>
      <div className="catalog-unit-status"><span>{progress.done}/{progress.total} {l("sentences studied|학습 문장|Sätze gelernt")}</span>{progress.total>0&&progress.done===progress.total?<CheckCircle2 size={18}/>:<ArrowRight size={17}/>}</div>
    </Link>)}</div>
    {!visible.length&&<p role="status">{l("No units match these filters.|조건에 맞는 단원이 없습니다.|Keine passenden Einheiten.")} <button className="catalog-reset" type="button" onClick={()=>{setQuery("");setFilter("all");setScope(false)}}>{l("Reset filters|필터 초기화|Filter zurücksetzen")}</button></p>}
  </section>;
}
