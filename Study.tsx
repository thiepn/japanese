import { PracticeRecommendations } from './PracticeRecommendations';
import { WeaknessRecommendations } from "./WeaknessRecommendations";
import { CurriculumCatalog } from "./CurriculumCatalog";
import { ProgressInsights, ProgressPreview } from "./ProgressInsights";
import { PathwaySettings,NextActivities } from "./PathwaySettings";
import { DailyJourney } from "./DailyJourney";
import type { PathLane, PathKind } from './learningPath';
import { ALL_LEVELS, getBandForLevel, type LevelId } from './b/src/types/curriculum';
import { Finder, Preferences } from "./Product";
import { RoundBar } from "./RoundBar";
import React, { useEffect, useState } from "react";
import { TopNav, type AppScreen } from "./b/src/components/TopNav";
import {
  PRIMARY_NAV_REGISTRY,
  getPrimaryNavLabel,
} from "./b/src/utils/navigation";
import { daily } from "./daily";
import { failure } from "./repository";
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  Search,
  CheckCircle2,
} from "lucide-react";
import type { UiLanguage } from "./t/src/convergence/sharedContract";

type Report = Awaited<
  ReturnType<NonNullable<Window["japaneseHost"]>["summary"]>
>;
const go = (path: string) => window.japaneseNavigate(path);
export const destination = (page: string) =>
  page === "today" ? "/" : "/?view=" + page;
const K = "/?module=kotoba&section=",
  B = "/?module=bunshou&section=",
  T = "/?module=foundations&section=";
const reviews = [
  T + "review#hub",
  K + "review&kind=lexeme",
  K + "review&kind=kanji",
  B + "review&kind=grammar",
  B + "review&kind=sentence",
];
const text = (lang: string) => (s: string) => {
  const a = s.split("|");
  return a[lang === "ko" ? 1 : lang === "de" ? 2 : 0] || a[0];
};
const labels = [
  "Kana|가나|Kana",
  "Vocabulary|어휘|Wortschatz",
  "Kanji|한자|Kanji",
  "Grammar|문법|Grammatik",
  "Sentences|문장|Sätze",
];
const voice = () =>
  window.speechSynthesis?.getVoices().some((v) => v.lang.startsWith("ja")) ??
  false;
function useReport() {
  const [data, set] = useState<Report>();
  useEffect(() => {
    let n = 0;
    async function load() {
      const id = ++n;
      try {
        const next = await window.japaneseHost!.summary(voice());
        if (id === n) set(next);
      } catch (e) {
        if (id === n) failure(e);
      }
    }
    const timer = setInterval(load, 60000);
    const on = () => {
      void load();
    };
    on();
    window.addEventListener("learner", on);
    window.addEventListener("focus", on);
    window.speechSynthesis?.addEventListener("voiceschanged", on);
    return () => {
      ++n;
      clearInterval(timer);
      window.removeEventListener("learner", on);
      window.removeEventListener("focus", on);
      window.speechSynthesis?.removeEventListener("voiceschanged", on);
    };
  }, []);
  return data;
}
function useLanguage() {
  const [lang, set] = useState(document.documentElement.lang as UiLanguage);
  useEffect(() => {
    const update = () => set(document.documentElement.lang as UiLanguage);
    update();
    window.addEventListener("profilechange", update);
    return () => window.removeEventListener("profilechange", update);
  }, []);
  return lang;
}
export function SharedBar({
  page,
  change,
}: {
  page: string;
  lang: UiLanguage;
  change: (next: UiLanguage) => void;
}) {
  const lang = useLanguage(),
    s = useReport();
  return (
    <>
      {" "}
      <TopNav
        activeScreen={page as AppScreen}
        onNavigate={(p) => go(destination(p))}
        onOpenSearch={() => window.dispatchEvent(new Event("find-study"))}
        dueCount={s?.rows.length ?? 0}
        uiLanguage={lang}
        onChangeUiLanguage={change}
      />
      <ActivityLinks lang={lang} />
      {new URLSearchParams(location.search).has("module") && !new URLSearchParams(location.search).has("round") && (
        <nav className="r82-context-nav" aria-label={text(lang)("Activity navigation|학습 이동|Lernnavigation")}>
          <button type="button" onClick={()=>go("/")}>{text(lang)("‹ Today|‹ 오늘|‹ Heute")}</button>
          {page==="learn"&&<button type="button" onClick={()=>go("/?view=learn")}>{text(lang)("Curriculum|교육 과정|Kursübersicht")}</button>}
          {s && s.resumable.length>0 && <button type="button" onClick={()=>go("/?view=today&unfinished=1")}>{text(lang)("Unfinished sessions|중단된 학습|Offene Sitzungen")} <strong>{s.resumable.length}</strong></button>}
        </nav>
      )}
      {page === "settings" && <SettingsLinks lang={lang} />}
      {page === "review" &&
        !new URLSearchParams(location.search).has("round") &&
        new URLSearchParams(location.search).has("module") &&
        s && <ReviewLinks report={s} lang={lang} />}
      {page === "review" && s && (
        <RoundBar report={s} lang={lang} paths={reviews} labels={labels} />
      )}
      <Finder lang={lang} />
    </>
  );
}
type Tile = [string, string, string, string];
const learn: Tile[] = [
  [
    "あ",
    labels[0],
    "Hiragana, katakana & writing|히라가나, 가타카나와 쓰기|Hiragana, Katakana und Schreiben",
    T + "course#academy",
  ],
  [
    "言",
    labels[1],
    "Words, readings & usage|단어, 읽기와 용법|Wörter, Lesungen und Gebrauch",
    K + "vocabulary",
  ],
  [
    "字",
    labels[2],
    "Components, readings & Hanja|부수, 읽기와 한자 추론|Bausteine, Lesungen und Hanja",
    K + "kanji",
  ],
  [
    "文",
    labels[3],
    "Patterns in context|문맥 속 문형|Satzmuster im Kontext",
    B + "grammar",
  ],
  [
    "話",
    labels[4],
    "Courses & dialogues|코스와 대화|Kurse und Dialoge",
    B + "sentences",
  ],
  [
    "読",
    "Reading|독해|Lesen",
    "Passages & comprehension|지문과 독해 연습|Texte und Verständnis",
    B + "reading",
  ],
  [
    "耳",
    "Listening|듣기|Hören",
    "Situations, listening and comprehension|상황별 듣기와 이해|Situationen, Hören und Verständnis",
    B + "reading&lab=1",
  ],
];
const practice: Tile[] = [
  [
    "書",
    "Kana studio|가나 연습|Kana üben",
    "Writing, recall & listening|쓰기, 회상과 듣기|Schreiben, Abruf und Hören",
    T + "practice#practice",
  ],
  [
    "遊",
    "Kana games|가나 게임|Kana-Spiele",
    "Speed, recognition & recall|속도와 문자 인식|Tempo und Erkennung",
    T + "games#games",
  ],
  [
    "語",
    "Vocabulary lab|어휘 실습|Wortschatztraining",
    "Production, nuance, counters & collocations|산출, 뉘앙스, 조수사와 연어|Abruf, Nuancen, Zählwörter und Kollokationen",
    K + "practice",
  ],
  [
    "漢",
    "Kanji & Hanja|한자와 한자어|Kanji und Hanja",
    "Writing and inference|쓰기와 추론|Schreiben und Herleiten",
    K + "practice&tab=hanja",
  ],
  [
    "文",
    "Sentence production|문장 산출|Satzproduktion",
    "Recall & transformation|회상과 변환|Abruf und Umformung",
    B + "practice&tab=sentences",
  ],
  [
    "活",
    "Grammar in use|문법 응용|Grammatik anwenden",
    "Conjugation & patterns|활용과 문형|Konjugation und Satzmuster",
    B + "practice&tab=grammar",
  ],
  [
    "耳",
    "Listening|듣기|Hören",
    "Dictation & recognition|받아쓰기와 듣기|Diktat und Erkennen",
    B + "practice&tab=listening",
  ],
  [
    "声",
    "Conversation|회화|Konversation",
    "Dialogue & pronunciation|대화와 발음|Dialog und Aussprache",
    B + "practice&tab=application",
  ],
  [
    "試",
    "Assessments|평가|Tests",
    "Mixed practice & level tests|통합 연습과 레벨 평가|Gemischte Übungen und Einstufung",
    B + "practice&tab=mixed&assess=1",
  ],
];
const library: Tile[] = [
  [
    "辞",
    "Dictionary|사전|Wörterbuch",
    "Meanings, examples & nuance|뜻, 예문과 뉘앙스|Bedeutungen, Beispiele und Nuancen",
    K + "dictionary",
  ],
  [
    "本",
    "Personal reader|개인 리더|Eigene Texte",
    "Immersion, documents & subtitles|몰입 학습, 문서와 자막|Lektüre, Dokumente und Untertitel",
    K + "immersion&tab=personal",
  ],
  [
    "栞",
    "Sentence library|문장 보관함|Satzbibliothek",
    "Saved sentences, texts & notes|저장한 문장, 글과 메모|Gespeicherte Sätze, Texte und Notizen",
    B + "library",
  ],
  [
    "単",
    "Word collections|단어 모음|Wortsammlungen",
    "Decks & smart collections|덱과 스마트 모음|Stapel und intelligente Sammlungen",
    K + "dictionary&tab=library",
  ],
  [
    "記",
    "Vocabulary notes|어휘 노트|Wortschatznotizen",
    "Personal notes & corrections|개인 노트와 교정|Notizen und Korrekturen",
    K + "dictionary&tab=notebook",
  ],
  [
    "比",
    "Word contrasts|어휘 비교|Wortvergleich",
    "Compare similar expressions|유사 표현 비교|Ähnliche Ausdrücke vergleichen",
    K + "dictionary&tab=compare",
  ],
  learn[2],
  learn[3],
  [
    "仮",
    "Kana charts|가나 표|Kana-Tabellen",
    "Sounds & examples|발음과 예문|Laute und Beispiele",
    T + "charts#charts",
  ],
  [
    "箱",
    "Capture inbox|수집함|Eingang",
    "Quick lookup & saved ideas|빠른 검색과 저장 항목|Schnellsuche und Merkliste",
    T + "hub#hub",
  ],
];
const settings: Tile[] = [
  [
    "あ",
    "Kana & backups|가나와 백업|Kana und Sicherungen",
    "Unified import, export & preferences|통합 가져오기, 내보내기와 설정|Import, Export und Einstellungen",
    T + "settings#progress/settings",
  ],
  [
    "語",
    "Word settings|어휘 설정|Wortschatzeinstellungen",
    "Review preferences & answer languages|복습 설정과 답변 언어|Wiederholung und Antwortsprachen",
    K + "settings",
  ],
  [
    "文",
    "Sentence settings|문장 설정|Satzeinstellungen",
    "Audio, furigana & comparison language|오디오, 후리가나와 비교 언어|Audio, Furigana und Vergleichssprache",
    B + "settings",
  ],
  [
    "歩",
    "Kana progress|가나 진도|Kana-Fortschritt",
    "Sessions & accuracy|세션과 정확도|Sitzungen und Genauigkeit",
    T + "progress#progress",
  ],
  [
    "習",
    "Word progress|어휘 진도|Wortschatzfortschritt",
    "Study history & goals|학습 이력과 목표|Verlauf und Ziele",
    K + "progress",
  ],
  [
    "録",
    "Course progress|코스 진도|Kursfortschritt",
    "Sentences, grammar & reading|문장, 문법과 읽기|Sätze, Grammatik und Lesen",
    B + "progress",
  ],
];
function ReviewLinks({ report, lang }: { report: Report; lang: UiLanguage }) {
  const l = text(lang),
    plan = daily(report.rows, report.all, report.goal, report.dailyNew);
  return (
    <nav
      className="activities review-links"
      aria-label={l("Review queue|복습 목록|Wiederholungen")}
    >
      <button onClick={() => go("/?view=review")}>
        {l("All reviews|전체 복습|Alle Wiederholungen")} · {report.rows.length}
      </button>
      {plan.counts.map(
        (count, i) =>
          count > 0 && (
            <button key={i} onClick={() => go(reviews[i])}>
              {l(labels[i])} · {count}
            </button>
          ),
      )}
    </nav>
  );
}
function SettingsLinks({ lang }: { lang: UiLanguage }) {
  const l = text(lang);
  return (
    <nav className="activities settings-tabs">
      {[
        [l("General|일반|Allgemein"), "/?view=settings"],
        [l(labels[0]), settings[0][3]],
        [l(labels[1]) + " · " + l(labels[2]), settings[1][3]],
        [l(labels[3]) + " · " + l(labels[4]), settings[2][3]],
      ].map(([label, url]) => (
        <a
          key={url}
          href={url}
          aria-current={
            location.search === new URL(url, location.href).search
              ? "page"
              : undefined
          }
          onClick={(e) => {
            e.preventDefault();
            go(url);
          }}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
function ActivityLinks({ lang }: { lang: UiLanguage }) {
  const l = text(lang),
    params = new URLSearchParams(location.search);
  const items = [...learn, library[0], library[1], practice[4]];
  const [open,setOpen]=useState(false);
  useEffect(()=>setOpen(false),[location.search]);
  const links=items.map(([symbol, name, , url]) => {
        const target = new URL(url, location.href).searchParams;
        const sameSection = params.get("module") === target.get("module") && params.get("section") === target.get("section");
        const match = sameSection && [...target].every(([k,v])=>params.get(k)===v) &&
          !(target.get("section")==="reading" && !target.has("lab") && params.has("lab"));
        return (
          <a
            key={url}
            href={url}
            aria-current={match ? "page" : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey) return;
              e.preventDefault();
              setOpen(false);
              go(url);
            }}
          >
            <span lang="ja">{symbol}</span>
            {l(name)}
          </a>
        );
      });
  const active=links.find(link=>link.props["aria-current"]==="page");
  const activeName=active?items.find(item=>item[3]===active.props.href)?.[1]:undefined;
  return <>
    <nav className="activities r89-desktop-activities" aria-label={l("Activities|학습 활동|Lernbereiche")}>{links}</nav>
    <details className="r89-activity-disclosure" open={open} onToggle={e=>setOpen(e.currentTarget.open)}>
      <summary>{l("Learning areas|학습 영역|Lernbereiche")}{activeName&&<span>· {l(activeName)}</span>}</summary>
      <nav className="activities" aria-label={l("Activities|학습 활동|Lernbereiche")}>{links}</nav>
    </details>
  </>;
}
function Tiles({ list }: { list: Tile[] }) {
  const l = text(useLanguage());
  return (
    <div className="jp-grid">
      {list.map(([glyph, name, sub, path]) => (
        <button
          type="button"
          key={path}
          onClick={() => go(path)}
          className="jp-tile"
        >
          <span lang="ja">{glyph}</span>
          <div>
            <strong>{l(name)}</strong>
            <small>{l(sub)}</small>
          </div>
          <ChevronRight size={16} />
        </button>
      ))}
    </div>
  );
}
const pathNames:Record<PathKind,string>={
  kana:labels[0],vocabulary:labels[1],kanji:labels[2],grammar:labels[3],sentences:labels[4],
  reading:"Reading|독해|Lesen",listening:"Listening|듣기|Hören"
};
const pathMetric:Record<PathKind,string>={
  kana:"Lessons completed|완료 레슨|Abgeschlossene Lektionen",
  vocabulary:"Lessons completed|완료 레슨|Abgeschlossene Lektionen",
  kanji:"Characters with direct success|직접 정답 한자|Kanji mit direktem Erfolg",
  grammar:"Targets practiced|연습한 문법 항목|Geübte Grammatikziele",
  sentences:"Sentences studied|학습한 문장|Gelernte Sätze",
  reading:"Latest quiz passed|최근 퀴즈 통과|Letzter Quiz bestanden",
  listening:"Correct without transcript|원문 없이 정답|Richtig ohne Text",
};
function laneTile(lane:PathLane):Tile {
  const glyph:Record<PathKind,string>={kana:"あ",vocabulary:"語",kanji:"漢",grammar:"文",sentences:"話",reading:"読",listening:"耳"};
  return [glyph[lane.kind],pathNames[lane.kind],(lane.next??lane.level??"") ,lane.href];
}
function UnifiedPath({report,lang}: {report:Report;lang:UiLanguage}) {
  const l=text(lang);
  const [chosen,setChosen]=useState<LevelId>(report.path.focus);
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState("");
  useEffect(()=>{setChosen(report.path.focus)},[report.path.focus]);
  const align=async()=>{
    if(saving)return;
    setSaving(true);setMessage("");
    const host=window.japaneseHost!;
    try {
      await host.flush();
      const state=await host.K.loadFullState();
      const band=getBandForLevel(chosen);
      // Explicit learner action only; never silently move an academy or replace progress.
      await host.K.savePreferences({...state.preferences,selectedLevel:band,selectedKanjiBand:band});
      const b=host.B.load();
      const result=host.B.save({...b,settings:{...b.settings,selectedLevel:chosen,academyFocus:{sentenceCourse:chosen,grammarCourse:chosen,readingCourse:chosen}}});
      if(!result.ok)throw Error(result.error||"Could not save course focus");
      await host.flush();
      setMessage(l("Course focus saved|과정 목표 저장됨|Kursfokus gespeichert"));
    } catch(e) {setMessage(l("Could not align every course. Reload and check the selected levels.|모든 과정 목표를 맞추지 못했습니다. 다시 불러와 확인하세요.|Nicht alle Kurse konnten abgestimmt werden. Bitte neu laden und Niveaus prüfen."));}
    finally{setSaving(false);}
  };
  return <section className="jp-path" aria-label={l("Learning path|학습 경로|Lernpfad")}>
    <div className="jp-path-head">
      <h2>{l("Today's learning path|오늘의 학습 경로|Heutiger Lernpfad")}</h2>
      <details className="journey-align"><summary>{l("Course levels|과정 레벨|Kursniveaus")} · {report.path.focus}</summary>
      <div className="jp-focus-control">
        <label htmlFor="path-focus">{l("Align course levels|과정 레벨 맞추기|Kursniveaus abstimmen")}</label>
        <select id="path-focus" value={chosen} onChange={e=>setChosen(e.target.value as LevelId)} disabled={saving}>
          {ALL_LEVELS.map(level=><option key={level}>{level}</option>)}
        </select>
        <button type="button" onClick={()=>void align()} disabled={saving||(report.path.aligned&&chosen===report.path.focus)}>{l(saving?"Saving…|저장 중…|Speichern…":"Apply|적용|Anwenden")}</button>
      </div>
      </details>
    </div>
    <PathwaySettings report={report} lang={lang}/><NextActivities report={report} lang={lang}/><p className="jp-path-summary" role="status">{report.path.practiced}/{report.path.eligible} {l("available, unfinished areas practiced today|오늘 연습한 진행 중 영역|heute geübte verfügbare, offene Bereiche")}{!report.path.aligned?" · "+l("Independent course levels|과정별 레벨 다름|Unabhängige Kursniveaus"):""}{message?" · "+message:""}</p>
    <details className="journey-metrics-note"><summary>{l("How progress is counted|진도 계산 방식|So wird Fortschritt gezählt")}</summary><p>{l("Today's activity counts span all levels; progress bars use each displayed course.|오늘 활동은 모든 레벨을 포함하며 진도는 표시된 과정 기준입니다.|Tagesaktivitäten umfassen alle Niveaus; Fortschritt bezieht sich auf den angezeigten Kurs.")}</p></details>
    <div className="jp-path-grid">
      {report.path.lanes.map(lane=><button className="jp-path-card" key={lane.kind} type="button" onClick={()=>go(lane.href)}>
        <span className="jp-path-card-title"><strong>{l(pathNames[lane.kind])}</strong>{lane.level&&<span>{lane.level}</span>}</span>
        {lane.total!==undefined&&lane.done!==undefined&&<><span className="jp-path-value">{lane.done}/{lane.total} <small>{l(pathMetric[lane.kind])}</small></span><progress aria-label={l(pathMetric[lane.kind])} max={Math.max(1,lane.total)} value={Math.min(lane.total,lane.done)}/></>}
        {lane.next&&lane.kind!=="vocabulary"&&lane.kind!=="listening"&&<span className="jp-path-next" lang="ja">{lane.next}</span>}
        <span className="jp-path-card-bottom"><span>{lane.today>0?<> <CheckCircle2 size={15}/>{lane.today} {l("recorded today|오늘 기록|heute erfasst")}</>:l("Not practiced today|오늘 미연습|Heute nicht geübt")}</span><ChevronRight size={16}/></span>
        {!lane.available&&<span>{l("Japanese voice unavailable; transcript practice available|일본어 음성 없음 · 원문 연습 가능|Japanische Stimme fehlt; Textübung möglich")}</span>}
      </button>)}
    </div>
  </section>
}
export function CompassPage({ page }: { page: string }) {
  const lang = useLanguage(),
    l = text(lang),
    data = useReport();
  const item = PRIMARY_NAV_REGISTRY.find((x) => x.id === page);
  const title = page === "progress" ? l("Progress & goals|진도와 목표|Fortschritt & Ziele") : item
    ? getPrimaryNavLabel(item, lang)
    : l("Settings|설정|Einstellungen");

  const [installed, install] = useState(false);
  useEffect(() => {
    const worker=navigator.serviceWorker;
    const update=()=>install(Boolean(worker?.controller));
    update();
    worker?.addEventListener("controllerchange",update);
    return ()=>worker?.removeEventListener("controllerchange",update);
  }, []);
  const budget = data?.goal ?? 15;
  const d =
    data &&
    daily(
      data.rows,
      data.all,
      Math.max(0, budget - data.knownMinutes),
      data.dailyNew,
    );
  const resumes: Tile[] = (data?.resumable ?? []).map(x => [
    x.glyph, [x.title.en,x.title.ko,x.title.de].map(t=>t.replaceAll("|"," ")).join("|"),
    x.detail || "Resume session|학습 이어가기|Sitzung fortsetzen", x.href
  ]);
  const dueTiles: Tile[] = labels.map((name, i) => [
    learn[i][0],
    name,
    String(d?.counts[i] ?? 0) + " " + l("due|복습 대기|fällig"),
    reviews[i],
  ]);
  const showDay = page === "today" || page === "review";
  return (
    <main className="jp-page" id="main-content">
      <div className="jp-title">
        <h1>{title}</h1>
        {page === "today" && (
          <label>
            <Clock3 size={15} />
            <select
              aria-label={l(
                "Daily minutes|하루 목표 시간|Tagesziel in Minuten",
              )}
              value={budget}
              onChange={async (e) => {
                const value = Number(e.target.value),
                  repo = window.japaneseHost!.T;
                try {
                  const current = (await repo.loadState()).settings;
                  await repo.saveSettings({
                    ...current,
                    dailyGoalMinutes: value,
                    locale: lang,
                  });
                } catch (e) {
                  failure(e);
                }
              }}
            >
              {Array.from(new Set([5, 10, 15, 20, 30, 45, 60, budget]))
                .sort((a, b) => a - b)
                .map((n) => (
                  <option key={n} value={n}>
                    {n} {l("min / day|분 / 일|Min. täglich")}
                  </option>
                ))}
            </select>
          </label>
        )}
      </div>
      {page === "library" && (
        <button
          className="jp-search universal"
          onClick={() => window.dispatchEvent(new Event("find-study"))}
        >
          <Search size={18} />
          {l(
            "Search all learning material|전체 학습 자료 검색|Alle Lerninhalte durchsuchen",
          )}
        </button>
      )}
      {showDay &&
        (!data || !d ? (
          <p role="status">
            {l("Checking progress…|진도 확인 중…|Fortschritt wird geladen…")}
          </p>
        ) : (
          <>
            {page === "today" && new URLSearchParams(location.search).has("unfinished") && <section className="r82-resumes">
              <h2>{l("Unfinished sessions|중단된 학습|Offene Sitzungen")}</h2>
              {resumes.length ? <Tiles list={resumes}/> : <p>{l("No unfinished sessions|중단된 학습 없음|Keine offenen Sitzungen")}</p>}
              <button type="button" className="r74-return" onClick={()=>go("/")}>{l("Back to today’s plan|오늘 학습으로|Zurück zum Tagesplan")}</button>
            </section>}
            {page === "today" && <DailyJourney report={data} lang={lang} resumes={resumes} paths={reviews}/>}
            {page === "today" && <ProgressPreview report={data} lang={lang}/>}
            {page === "today" && <UnifiedPath report={data} lang={lang} />}
            {resumes.length > 0 && !new URLSearchParams(location.search).has("unfinished") && (
              <>
                <h2>{l("Continue studying|이어서 학습|Weiterlernen")}</h2>
                <Tiles list={resumes} />
              </>
            )}
            {page === "review" && (
              <p>
                {d.total
                  ? d.total +
                    " " +
                    l("due|복습 대기|fällig") +
                    " · " +
                    d.estimate +
                    " min"
                  : l(
                      "No reviews due right now.|현재 복습할 항목이 없습니다.|Im Moment ist nichts fällig.",
                    )}
              </p>
            )}
            {page === "review" && <div className="jp-counts">
              {dueTiles.map(([glyph, name, , path], i) => (
                <button
                  key={path}
                  disabled={!d.counts[i]}
                  onClick={() => go(path)}
                >
                  <strong>{d.counts[i]}</strong>
                  {l(name)}
                </button>
              ))}
            </div>}
            {page === "review" ? (
              <>
                <h2>{l("Next seven days|향후 7일|Nächste sieben Tage")}</h2>
                <div className="jp-counts forecast">
                  {d.forecast.map((x) => (
                    <div key={x.date.toISOString()}>
                      <strong>{x.count}</strong>
                      {x.date.toLocaleDateString(lang, {
                        weekday: "short",
                        day: "numeric",
                      })}
                    </div>
                  ))}
                </div>
                <Tiles
                  list={[
                    [
                      "復",
                      "Sentence & grammar review|문장과 문법 복습|Sätze und Grammatik",
                      "Mistakes and suspended items|오답과 보류 항목|Fehler und pausierte Karten",
                      B + "review",
                    ],
                    settings[4],
                    settings[3],
                  ]}
                />
              </>
            ) : (
              <>
                <details className="journey-extra"><summary>{l("Study history|학습 기록|Lernverlauf")}</summary>
                <Tiles
                  list={[
                    [
                      "あ",
                      labels[0],
                      data.completed + " " + l("sessions|세션|Sitzungen"),
                      settings[3][3],
                    ],
                    [
                      "語",
                      labels[1],
                      data.words +
                        " " +
                        l("memory targets|기억 항목|Lernziele"),
                      K + "progress",
                    ],
                    [
                      "文",
                      labels[4],
                      data.sentences +
                        " · " +
                        l(labels[3]) +
                        " " +
                        data.grammar,
                      B + "courses",
                    ],
                  ]}
                />
                </details>
                {(data.mistakes > 0 ||
                  data.plans.kana.topConfusionIds.length > 0 ||
                  data.plans.words.remediationEntityIds.length > 0) && (
                  <>
                    <h2>{l("Needs attention|집중 연습|Gezielt üben")}</h2>
                    <Tiles
                      list={[
                        ...(data.plans.words.remediationEntityIds.length
                          ? [
                              [
                                "語",
                                labels[1],
                                String(
                                  data.plans.words.remediationEntityIds.length,
                                ),
                                K + "practice&tab=leech",
                              ] as Tile,
                            ]
                          : []),
                        ...(data.mistakes
                          ? [
                              [
                                "復",
                                l("Mistakes|오답|Fehler"),
                                String(data.mistakes),
                                B + "review",
                              ] as Tile,
                            ]
                          : []),
                        ...(data.plans.kana.topConfusionIds.length
                          ? [practice[0]]
                          : []),
                      ]}
                    />
                  </>
                )}
                <h2>{l("Explore|둘러보기|Entdecken")}</h2>
                <Tiles list={[learn[1], learn[2], learn[5]]} />
              </>
            )}
          </>
        ))}
      {page === "progress" && (
        <><button type="button" className="r74-return mb-4" onClick={()=>go("/")}>{l("Back to today’s plan|오늘 학습으로|Zurück zum Tagesplan")}</button>
          {data?<ProgressInsights report={data} lang={lang}/>:<p role="status">{l("Checking progress…|진도 확인 중…|Fortschritt wird geladen…")}</p>}
          <h2>{l("Detailed academy statistics|아카데미별 상세 통계|Detaillierte Akademiestatistiken")}</h2><Tiles list={settings.slice(3,6)}/>
        </>
      )}
      {page === "learn" && (
        <>
          {data&&<><PathwaySettings report={data} lang={lang}/><WeaknessRecommendations items={data.path.recovery.recommendations} lang={lang} completedToday={data.path.recovery.recoveredToday}/><PracticeRecommendations items={data.path.practice} lang={lang}/></>}
          {data?.path.next && <section className="r74-lesson-intro mb-5"><h2>{l(pathNames[data.path.next.kind])}{data.path.next.level?" · "+data.path.next.level:""}</h2><button className="journey-main-action" type="button" onClick={()=>go(data.path.next!.href)}>{l("Continue next activity|다음 활동 계속|Nächste Aktivität")}<ArrowRight size={16}/></button></section>}
          {resumes.length>0&&<><h2>{l("Unfinished sessions|중단된 학습|Offene Sitzungen")}</h2><Tiles list={resumes}/></>}
          {data?<CurriculumCatalog path={data.path} lang={lang}/>:<><p role="status">{l("Checking progress…|진도 확인 중…|Fortschritt wird geladen…")}</p><Tiles list={learn}/></>}
          <h2>{l("Study paths|학습 경로|Lernwege")}</h2>
          <Tiles
            list={[
              [
                "道",
                "Sentence course|문장 코스|Satzkurs",
                "Units, daily workout & reading|단원, 일일 훈련과 읽기|Lektionen, Tagestraining und Lesen",
                B + "courses",
              ],
              settings[4],
              library[9],
            ]}
          />
        </>
      )}
      {page === "practice" && (
        <>
          <section className="r74-lesson-intro mb-5"><p className="journey-kicker">{l("ACTIVE PRACTICE|능동 연습|AKTIVES TRAINING")}</p><h2>{l("Practice Sprint|집중 연습|Übungssprint")}</h2><p>{l("Mix active recall, context reconstruction and listening in a short native practice session. Review dates stay unchanged.|짧은 세션에서 회상·문맥·듣기를 연습하세요. 복습 일정은 바뀌지 않습니다.|Kurze Übungen mit Abruf, Kontext und Hörtraining. Wiederholungsdaten bleiben unverändert.")}</p><button type="button" className="journey-main-action mt-4" onClick={()=>go(K+"practice&tab=sprint")}>{l("Choose a challenge|연습 방식 선택|Übung wählen")}<ArrowRight size={17}/></button></section>
          {data&&<PracticeRecommendations items={data.path.practice} lang={lang}/>}
          <h2>{l("Try something different|다양한 연습|Abwechslungsreich üben")}</h2>
          <Tiles list={[
            ["文","Sentence Forge|문장 제작소|Satzwerkstatt","60 grammar challenges · build, rewrite, respond|60문항 · 조립·변환·응답|60 Aufgaben · Satzbau, Umformung, Antwort",B+"practice&tab=forge"],
            ["書","Real-world writing|실전 작문|Alltagsschreiben","30 messages, requests and longer responses|메시지·요청·긴 답안 30개|30 Nachrichten, Anfragen und längere Antworten",B+"practice&tab=forge&writing=1"],
            ["語","Contextual vocabulary|문맥 어휘|Wortschatz im Kontext","50 context and meaning challenges|문맥·의미 문제 50개|50 Kontext- und Bedeutungsaufgaben",K+"practice&tab=context"],
            ["句","Sentence scramble|문장 조립|Satzpuzzle","Reconstruct real sentences|실제 문장 재구성|Echte Sätze zusammensetzen",K+"practice&tab=scramble"],
            ["読","Read & Retell|읽고 다시 말하기|Lesen & Nacherzählen","Find evidence, then retell from memory|근거 찾고 기억으로 회상|Belege finden, dann nacherzählen",B+"reading&retell=1"],
            ["会","Guided conversations|가이드 회화|Geführte Gespräche","20 new multi-turn journeys across A1–C1|A1–C1 새 다중 턴 여정 20개|20 neue mehrstufige Dialoge A1–C1",B+"practice&tab=application&journeys=1"],
            ["話","Branching dialogues|분기 대화|Verzweigte Dialoge","Choose responses in situations|상황에서 응답 선택|In Situationen antworten",K+"practice&tab=scenarios"],
            ["復","Mistake rescue|오답 집중|Fehlertraining","Practice difficult items again|어려운 항목 재연습|Schwierige Wörter erneut üben",K+"practice&tab=sprint&source=recovery"],
            ["声","Pronunciation & speaking|발음과 말하기|Aussprache & Sprechen","12 sound contrasts · 20 spoken responses|소리 대조 12개 · 상황 발화 20개|12 Lautkontraste · 20 mündliche Antworten",B+"practice&tab=speaking"],
            ["音","Sound and pitch|음성·피치|Laut und Tonhöhe","Mora, rhythm and sound|모라·리듬·소리|Moren, Rhythmus und Laute",K+"practice&tab=listening"]
          ]}/>
          <h2>{l("All practice areas|모든 연습 영역|Alle Übungsbereiche")}</h2>
          <Tiles list={practice} />
          <h2>{l("Guided workout|가이드 훈련|Geführtes Training")}</h2>
          <Tiles
            list={[5, 10, 20].map((n) => [
              "時",
              n + " " + l("minutes|분|Minuten"),
              "Sentence training|문장 연습|Satztraining",
              B + "workout&minutes=" + n,
            ])}
          />
        </>
      )}
      {page === "library" && <Tiles list={library} />}
      {page === "settings" && (
        <>
          <Preferences lang={lang} />
          <Tiles list={settings.slice(0, 3)} />
          <h2>{l("Progress|진도|Fortschritt")}</h2>
          <Tiles list={[["歩","Progress & goals|진도와 목표|Fortschritt & Ziele","All academies · study history|전체 아카데미 · 학습 기록|Alle Akademien · Lernverlauf","/?view=progress"],...settings.slice(3)]} />
          <p className="jp-status">C05.1 R94 · {l("Release candidate|출시 후보|Freigabekandidat")}</p>
          <p className="jp-status">
            {installed && <CheckCircle2 size={16} />}
            {installed
              ? l(
                  "App controlled by offline worker|오프라인 워커 제어 중|Offline-Worker steuert App",
                )
              : l(
                  "Offline installation unconfirmed|오프라인 설치 미확인|Offline-Installation unbestätigt",
                )}
          </p>
        </>
      )}
    </main>
  );
}
