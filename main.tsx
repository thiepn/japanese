import {recordStudyVisit} from './studyShortcuts';
import {contentService} from './k/src/services/contentLoader';
import {recoverCurrentApp} from './releaseRecovery';
import {unlockIndependentAudio} from "./t/src/services/independentAudio";
import {findNativeWord,playNativeWord,stopNativeWord} from "./k/src/services/nativeWordAudio";
import {registerOffline} from "./offlineInstall";
import { applyAppearance, normalizeAppearance, resolvedMode, type Appearance } from "./Appearance";
import { advanceAudioGeneration } from './b/src/utils/audio';
import { Selection } from "./Selection";
import {ErrorNotice,reportStudyError} from "./ErrorNotice";
import {mergeProfile} from "./profileSafety";
import { CompassPage, SharedBar, StudyReportProvider } from "./Study";
import { MobileViewport, SkipToLearning } from "./MobileViewport";
import "./b/src/workspace.css";
import "./study.css";
import "./product.css";
import "./appearance.css";
import "./ui-consistency.css";
import "./route-loading.css";
import { flushSync } from "react-dom";
import React from "react";
import { createRoot } from "react-dom/client";
import { connect, db, failure } from "./repository";
import { lookup } from "./lookup";
import { AppProvider } from "./t/src/context/AppContext";
import { ErrorBoundary } from "./t/src/components/ErrorBoundary";
import { createStandaloneAudioPort as kanaAudio } from "./t/src/convergence/hostPorts";
import { createStandaloneAudioPort as lexicalAudio } from "./k/src/services/audioService";
import { createStandaloneAudioPort as sentenceAudio } from "./b/src/convergence/audioPort";
import type {
  LocalizationProfile,
  NavigationPort,
  UiLanguage,
} from "./t/src/convergence/sharedContract";
import type { HostServices } from "./b/src/convergence/contract";
import "./fonts.css";

declare global {
  interface Window {
    japaneseLookup: (q: string) => Promise<unknown>;
    japaneseNavigate: (url: string, options?:{restoreTop?:number}) => void;
    japaneseWarmRoute?: (url:string)=>void;
    japaneseHost?: Awaited<ReturnType<typeof connect>>;
  }
}
const root = createRoot(document.getElementById("root")!);
document.documentElement.dataset.unified = "true";
window.addEventListener("vite:preloadError", (e) => reportStudyError((e as Event & {payload?:unknown}).payload ?? "Error loading dynamically imported module"));
window.addEventListener("storageError", (e) => reportStudyError((e as CustomEvent).detail));
type WarmKey="k"|"b"|"t";
const warmPromises=new Map<WarmKey,Promise<unknown>>();
function loadModule(key:WarmKey){
  const old=warmPromises.get(key);
  if(old)return old;
  const load=key==="k"?Promise.all([import("./k/src/module"),import("./k/src/Workspace")]):key==="b"?Promise.all([import("./b/src/convergence/createBunshoModule"),import("./b/src/Workspace")]):import("./t/src/Workspace");
  const task=load.catch(error=>{warmPromises.delete(key);throw error});
  warmPromises.set(key,task);return task;
}
const domainKey=(url:string):WarmKey|undefined=>{
  const domain=new URL(url,location.href).searchParams.get("module");
  return domain==="kotoba"?"k":domain==="bunshou"||domain==="bunsho"?"b":domain==="foundations"?"t":undefined;
};
let pendingWordContent:Promise<unknown>|undefined;
function prepareRequiredWordContent(){
  if(pendingWordContent)return pendingWordContent;
  contentService.configure({baseUrl:"/",manageCaches:false});
  // This is the one required core for a requested Kotoba destination, not an
  // optional pack. The provider shares its requests and remains responsible
  // for displaying a real loading error if the content cannot be opened.
  const task=contentService.prepareStudyCore().finally(()=>{if(pendingWordContent===task)pendingWordContent=undefined});
  pendingWordContent=task;
  return task;
}
async function boot() {
  const initialModule=domainKey(location.href);
  if(initialModule){void loadModule(initialModule).catch(()=>{});if(initialModule==="k")void prepareRequiredWordContent().catch(()=>{});}
  const store = await connect(),
    d = await db;
  // Decorate a facade. Assigning methods on a persistence proxy would
  // enqueue the same write again from inside its own serialized command.
  store.T = { ...store.T };
  store.K = { ...store.K };
  store.B = { ...store.B };
  window.japaneseHost = store;
  const [previously,kanaState,wordState] = await Promise.all([d.get("state","profile"),store.T.loadState(),store.K.loadFullState()]);
  const settings=kanaState.settings,wordSettings=wordState.preferences;
  let answer = wordSettings.learningLanguage;
  let budget = settings.dailyGoalMinutes;
  let lastWordBudget = wordSettings.dailyStudyMinutes;
  let lang: UiLanguage = previously?.uiLanguage ?? settings.locale;
  if(!["en","ko","de"].includes(lang))lang="en";
  let theme = previously?.theme ?? settings.theme;
  if (!["light","dark","system"].includes(theme)) theme = "system";
  let appearance = normalizeAppearance(previously?.appearance);
  applyAppearance(appearance, resolvedMode(theme));
  function explanation() {
    const v = store.B.load().settings.translationLanguage;
    return v === "ko" || v === "en" || v === "de" ? v : lang;
  }
  function comparison() {
    const v = store.B.load().settings.comparisonLanguage;
    return v && v !== "none" ? v : null;
  }
  const profile = (): LocalizationProfile & { theme: string; appearance: Appearance } => ({
    ...{ voiceURI, voiceSpeed, reduced },
    theme,
    appearance,
    uiLanguage: lang,
    explanationLanguage: explanation(),
    answerLanguage: answer === "both" ? (lang === "ko" ? "ko" : "en") : answer,
    comparisonLanguage: comparison(),
    translationHidden: store.B.load().settings.translationLanguage === "hidden",
  });
  const listeners = new Set<(p: LocalizationProfile) => void>();
  const localization = {
    getProfile: profile,
    subscribe(fn: (p: LocalizationProfile) => void) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
  };
  // Do not store a full stale profile every time a single preference changes.
  async function persistProfile(patch:Partial<ReturnType<typeof profile>>,before?:Appearance){
    const defaults=profile();
    const tx=d.transaction("state","readwrite");
    const saved=mergeProfile(await tx.store.get("profile"),defaults,patch,before);
    await tx.store.put(saved,"profile");await tx.done;
  }
  const updateLanguage = (next: UiLanguage, persist=true) => {
    if (!["en","ko","de"].includes(next)||next === lang) return;
    lang = next;
    document.documentElement.lang = lang;
    window.dispatchEvent(new Event("profilechange"));
    listeners.forEach((f) => f(profile()));
    if(persist)void persistProfile({uiLanguage:lang,answerLanguage:profile().answerLanguage}).catch(failure);
  };
  let reduced = Boolean(previously?.reduced ?? settings.reducedMotion);
  document.documentElement.toggleAttribute("data-reduced", reduced);
  window.studyOptions = {
    read: () => ({
      theme,
      appearance,
      voiceURI,
      voiceSpeed,
      lang,
      reduced,
      explanation:
        store.B.load().settings.translationLanguage === "hidden"
          ? "hidden"
          : explanation(),
    }),
    async save(patch) {
      const changes:Partial<ReturnType<typeof profile>>={};
      let before:Appearance|undefined;
      if (patch.explanation) {
        const snap = store.B.load();
        store.B.save({
          ...snap,
          settings: {
            ...snap.settings,
            translationLanguage: patch.explanation,
          },
        });
        await store.flush();
        changes.explanationLanguage=explanation();
        changes.translationHidden=patch.explanation==="hidden";
        listeners.forEach((fn) => fn(profile()));
      }
      if (patch.reduced !== undefined) {
        reduced = patch.reduced;
        Object.assign(changes,{reduced});
        document.documentElement.toggleAttribute("data-reduced", reduced);
      }
      if (patch.voiceURI !== undefined) {voiceURI=patch.voiceURI;Object.assign(changes,{voiceURI});}
      if (patch.voiceSpeed !== undefined){voiceSpeed=patch.voiceSpeed||undefined;Object.assign(changes,{voiceSpeed});}
      if (patch.appearance){
        before=appearance;
        appearance=normalizeAppearance(patch.appearance);changes.appearance=appearance;
      }
      if (patch.theme && ["light","dark","system"].includes(patch.theme)){theme=patch.theme;changes.theme=theme;}
      if (patch.appearance || patch.theme) applyAppearance(appearance, resolvedMode(theme));
      if (patch.lang){updateLanguage(patch.lang,false);changes.uiLanguage=lang;changes.answerLanguage=profile().answerLanguage;}
      if(Object.keys(changes).length)await persistProfile(changes,before);
      if (Object.keys(patch).some(k => k !== "appearance" && k !== "theme")) window.dispatchEvent(new Event("preferences"));
    },
    stop: () => audio.stop(),
    play: (onStart?:()=>void,onEnd?:()=>void,onError?:(reason:string)=>void) => ta.speak({ text: "日本語を勉強しています。",onStart,onEnd,onError,onCancel:()=>onError?.("Playback stopped.") }),
  };
  const wrap = (repo: any, method: string, field: string) => {
    const save = repo[method];
    repo[method] = async (value: any) => {
      const isWord = method === "savePreferences";
      const chosen = isWord ? value.dailyStudyMinutes : value.dailyGoalMinutes;
      const explicit =
        Number.isFinite(chosen) &&
        chosen !== (isWord ? lastWordBudget : budget);
      const next = explicit
        ? Math.max(5, Math.min(120, Math.round(chosen)))
        : budget;
      const result = await save({
        ...value,
        [isWord ? "dailyStudyMinutes" : "dailyGoalMinutes"]: next,
      });
      if (isWord) {
        answer = value.learningLanguage;
        lastWordBudget = next;
        if (next !== budget) {
          const current = (await store.T.loadState()).settings;
          await store.T.saveSettings({
            ...current,
            locale: value.uiLanguage,
            dailyGoalMinutes: next,
          });
        }
      }
      budget = next;
      // Specialized preferences never replace the global interface choices.
      if (isWord && value.learningLanguage)
        await persistProfile({answerLanguage:profile().answerLanguage});
      return result;
    };
  };
  wrap(store.T, "saveSettings", "locale");
  wrap(store.K, "savePreferences", "uiLanguage");
  const bSave = store.B.save;
  store.B.save = (state) => {
    // Retained academy snapshots may be older than the global profile.
    return bSave({...state,settings:{...state.settings,theme:resolvedMode(theme),uiLanguage:lang}});
  };
  let voiceURI: string = previously?.voiceURI ?? "",
    voiceSpeed: number | undefined = previously?.voiceSpeed;
  const native = lexicalAudio(),
    speech = kanaAudio(),
    ta: typeof speech = {
      ...speech,
      speak(request) {
        stopNativeWord();
        return speech.speak({
          ...request,
          preferredVoiceUri: voiceURI || request.preferredVoiceUri,
          rate: voiceSpeed ?? request.rate,
        });
      },
    },
    ba = sentenceAudio();
  const audio: typeof native = {
    ...native,
    stop() {
      stopNativeWord();
      native.stop();
      ta.stop();
    },
    speak(text, o) {
      stopNativeWord();
      if (o?.lang && o.lang !== "ja-JP") return native.speak(text, o);
      const generated=()=>ta.speak({
        text: o?.reading || text,
        rate: o?.rate,
        volume: o?.volume,
        onEnd: o?.onEnd,
        onError: o?.onError,
        onCancel: o?.onCancel,
      });
      const recording=findNativeWord(text,o?.reading);
      if(!recording)return generated();
      // Prefer the exact verified native reading. Unlock the independent player
      // during this tap so an unavailable recording can fall back after fetch.
      ta.stop();unlockIndependentAudio();
      void playNativeWord(recording,voiceSpeed??o?.rate??1,o?.volume??1,()=>o?.onEnd?.(),()=>{generated()},()=>o?.onCancel?.(),4000);
      return true;
    },
  };
  let seq = 0;
  const navigation: NavigationPort = {
    dispatch(r) {
      if (r.type === "return-origin") {
        if(history.state?.studyFrom)history.back();
        else navigate("/");
      }
      else if (r.type === "open-dictionary") {
        if (
          r.sourceRef?.domain === "assessment" ||
          r.sourceRef?.kind === "assessment-item"
        )
          return { handled: false, strategy: "unhandled" };
        navigate(
          "/?module=kotoba&section=dictionary&q=" + encodeURIComponent(r.query),
        );
      } else if (r.type === "open-entity") {
        const e = r.entity;
        if (e.domain === "assessment" || e.kind === "assessment-item")
          return { handled: false, strategy: "unhandled" };
        if (e.domain === "lexical")
          navigate(
            "/?module=kotoba&section=dictionary&entity=" +
              encodeURIComponent(e.id),
          );
        else if (e.domain === "foundations")
          navigate("/?module=foundations&section=course&entity=" + encodeURIComponent(e.id) + "#academy");
        else
          navigate(
            "/?module=bunshou&section=" +
              (e.kind === "grammar-target"
                ? "grammar"
                : e.kind === "reading"
                  ? "reading"
                  : "sentences") +
              "&entity=" +
              encodeURIComponent(e.id),
          );
      } else {
        const name =
          r.sourceApp === "kotoba"
            ? "kotoba"
            : r.sourceApp === "foundations"
              ? "foundations"
              : "bunshou";
        const view =
          r.type === "open-review"
            ? "review"
            : r.type === "open-lesson"
              ? r.lessonId
              : (r.mode ?? "practice");
        navigate("/?module=" + name + "&section=" + encodeURIComponent(view));
      }
      return { handled: true, strategy: "host" };
    },
  };
  let pending: Promise<ReturnType<typeof lookup>> | undefined;
  const lexical = () =>
    (pending ??= import("./k/src/module")
      .then(({ createKotobaPortableModule }) => {
        const K = createKotobaPortableModule({
          repository: store.K,
          disableCacheManagement: true,
          contentBaseUrl: "/",
          audio,
        });
        return lookup(K.canonicalService);
      })
      .catch((e) => {
        pending = undefined;
        throw e;
      }));
  const lex: ReturnType<typeof lookup> = {
    async lookupSurface(q) {
      return (await lexical()).lookupSurface(q);
    },
  };
  window.japaneseLookup = (q) => lex.lookupSurface({ surface: q });
  const bHost: HostServices = {
    embedded: true,
    sharedLocalization: localization,
    sharedNavigation: navigation,
    sharedLexicalLookup: lex,
    onSharedEvidence: (e) => void store.evidence(e).catch(failure),
    audio: {
      ...ba,
      cancel() {
        audio.stop();
        return ++seq;
      },
      speak(o) {
        audio.stop();
        ta.speak({ ...o, preferredVoiceUri: o.preferredVoiceURI });
        return ++seq;
      },
    },
  };

  const bindings = {
    repository: store.T,
    localizationPort: localization,
    lexicalLookupPort: lex,
    evidenceSink: { emit: store.evidence },
    audioPort: ta,
  };
  history.scrollRestoration = "manual";
  let pendingPath:string|undefined;
  const progress = document.createElement("progress");
  progress.className = "route-progress";
  progress.hidden = true;
  progress.setAttribute("aria-label", "Loading");
  document.body.append(progress);
  const loadingStatus=document.createElement("div");
  loadingStatus.className="r142-route-status";
  loadingStatus.setAttribute("role","status");
  loadingStatus.setAttribute("aria-live","polite");
  loadingStatus.hidden=true;
  document.body.append(loadingStatus);
  let statusTimer:ReturnType<typeof setTimeout>|undefined;
  function clearRouteStatus(){
    clearTimeout(statusTimer);
    loadingStatus.hidden=true;loadingStatus.textContent="";
    document.getElementById("learning-content")?.removeAttribute("aria-busy");
  }
  window.addEventListener("storageError", () => {
    progress.hidden = true;clearRouteStatus();
  });
  window.addEventListener("preferences", () => {
    if (active === "home") void activate().catch(failure);
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.isComposing || event.keyCode === 229) return;
      if (
        (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) ||
        (event.key === "/" &&
          !(event.target as Element)?.closest?.(
            "input,textarea,select,[contenteditable=true]",
          ))
      ) {
        if (document.querySelector("[data-assessment],dialog[open]")) return;
        event.stopImmediatePropagation();
        event.preventDefault();
        window.dispatchEvent(new Event("find-study"));
      }
    },
    true,
  );

  type Scene = {
    node: React.ReactNode;

    top: number;
    path: string;
    instance?: number;
  };
  const scenes = new Map<string, Scene>();
  let activeSlot = "",
    active = "",
    serial = 0;
  type Route = {
    key: string;
    path: string;
    section: string;
    params: URLSearchParams;
    slot: string;
    entries: [string, Scene][];
  };
  let mounted = false;
  let showRoute: React.Dispatch<React.SetStateAction<Route>>;
  function ProductShell({ initial }: { initial: Route }) {
    const [{ key, path, section, params, entries, slot }, setRoute] =
      React.useState(initial);
    React.useLayoutEffect(() => {
      showRoute = setRoute;
    }, []);
    return (
      <StudyReportProvider>
        <MobileViewport/>
        <ErrorNotice lang={lang}/>
        <SkipToLearning lang={lang}/>
        {
          <SharedBar
            key="primary"
            page={
              params.get("view") ??
              (key === "home" || section === "resume"
                ? "today"
                : section === "settings"
                  ? "settings"
                  : section === "review"
                    ? "review"
                    : (["practice", "workout", "games", "weakness"].includes(section) || (section==="reading"&&(params.has("retell")||params.has("lab"))))
                      ? "practice"
                      : ["dictionary", "immersion"].includes(section)
                        ? "library"
                        : "learn")
            }
            lang={lang}
            change={(next) => {
              updateLanguage(next);
              void activate().catch(failure);
            }}
          />
        }
        {key !== "home" && (
          <Selection key={"selection-" + path} service={lex} />
        )}
        <div id="learning-content" tabIndex={-1}>
        {Array.from(entries, ([id, entry]) => (
          <React.Activity
            key={id === "k" ? id : id + entry.path + (entry.instance??"")}
            mode={id === slot ? "visible" : "hidden"}
          >
            <ErrorBoundary>{entry.node}</ErrorBoundary>
          </React.Activity>
        ))}
        </div>
      </StudyReportProvider>
    );
  }
  // Keep anchors used by Foundations as part of its route identity.
  // Ordinary in-document anchors do not remount a learning workspace.
  function routePath() {
    const params = new URLSearchParams(location.search);
    const foundation = params.get("module")==="foundations" || (!params.has("module") && !params.has("view") && location.hash && location.hash!=="#main-content");
    return location.pathname + location.search + (foundation && location.hash!=="#main-content" ? location.hash : "");
  }
  function navigate(url: string,options?:{restoreTop?:number}) {
    const next = new URL(url, location.href);
    if (next.origin !== location.origin) return;
    if (next.href === location.href) {
      if(pendingPath!==routePath()&&scenes.get(activeSlot)?.path!==routePath())void activate(true).catch(failure);
      else if(next.searchParams.get("module")==="kotoba" && next.searchParams.get("section")==="dictionary" && next.searchParams.has("entity")) window.dispatchEvent(new CustomEvent("japanese-reference-reopen",{detail:next.searchParams.get("entity")}));
      return;
    }
    history.replaceState({ ...history.state, studyScroll: scrollY }, "");
    const previous=new URLSearchParams(location.search);
    const studyFromPractice=previous.get("view")==="practice"&&!previous.has("module")?{...history.state?.practiceBrowse,scroll:scrollY}:previous.has("module")?history.state?.studyFromPractice:undefined;
    const studyFromCurriculum=previous.get("view")==="learn"&&!previous.has("module")?{...history.state?.curriculumBrowse,scroll:scrollY}:previous.has("module")?history.state?.studyFromCurriculum:undefined;
    history.pushState({ studyScroll: Number.isFinite(options?.restoreTop)?Math.max(0,options!.restoreTop!):0, studyFrom: location.pathname + location.search + location.hash, ...(studyFromPractice?{studyFromPractice}: {}), ...(studyFromCurriculum?{studyFromCurriculum}: {}) }, "", next);
    void activate(true).catch(failure);
  }
  window.japaneseNavigate = navigate;
  function canWarm(){
    const conn=(navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string;type?:string}}).connection;
    return document.visibilityState==="visible"&&navigator.onLine&&!conn?.saveData&&!["slow-2g","2g","3g"].includes(conn?.effectiveType??"")&&conn?.type!=="cellular";
  }
  function warmRoute(url:string){
    if(!canWarm())return;
    const key=domainKey(url);if(!key)return;
    void loadModule(key).catch(()=>{});
    // A recommended or explicitly targeted Kotoba route prepares required static content.
    if(key==="k")void prepareRequiredWordContent().catch(()=>{});
  }
  window.japaneseWarmRoute=warmRoute;
  function warmLink(event:Event){
    const target=event.target instanceof Element?event.target.closest("a[href]"):null;
    if(!(target instanceof HTMLAnchorElement))return;
    const url=new URL(target.href);if(url.origin===location.origin&&url.pathname==="/")warmRoute(url.href);
  }
  let hoverTimer:ReturnType<typeof setTimeout>|undefined;
  document.addEventListener("pointerover",event=>{
    if(event.pointerType!=="mouse")return;
    clearTimeout(hoverTimer);
    hoverTimer=setTimeout(()=>warmLink(event),120);
  },{passive:true});
  document.addEventListener("pointerout",()=>clearTimeout(hoverTimer),{passive:true});
  document.addEventListener("focusin",warmLink);
  document.addEventListener("pointerdown",warmLink,{passive:true});
  // Shared keyboard behavior for legacy academy tabs. Components with their
  // own tab keyboard handler (Appearance Studio) take precedence.
  document.addEventListener("keydown", event=>{
    if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
    const target=event.target instanceof HTMLElement?event.target.closest<HTMLElement>('[role="tab"]'):null;
    const group=target?.closest('[role="tablist"]');
    if(!target||!group)return;
    const tabs=Array.from(group.querySelectorAll<HTMLElement>('[role="tab"]')).filter(tab=>tab.getClientRects().length&&!tab.matches(':disabled,[aria-disabled="true"]'));
    const index=tabs.indexOf(target);
    if(index<0||tabs.length<2)return;
    const next=tabs[event.key==="Home"?0:event.key==="End"?tabs.length-1:(index+(event.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length];
    event.preventDefault();next.focus();next.click();
  });

  window.addEventListener("unhandledrejection", (event) => {
    if (event.reason?.name === "QuotaExceededError") failure(event.reason);
  });
  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link =
      event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!(link instanceof HTMLAnchorElement) || link.download) return;
    const u = new URL(link.href);
    if (
      u.origin === location.origin &&
      u.pathname === "/" &&
      (["kotoba", "bunshou", "bunsho", "foundations"].includes(
        u.searchParams.get("module") ?? "",
      ) || ["today","learn","practice","review","library","settings","progress"].includes(u.searchParams.get("view")??"") ||
        (active !== "t" && !u.search && !u.hash))
    ) {
      event.preventDefault();
      navigate(u.href);
    }
  });
  window.addEventListener(
    "popstate",
    (e) => {
      if (!pendingPath && scenes.get(activeSlot)?.path === routePath()) return;
      e.stopImmediatePropagation();
      const state = e.state, expected=routePath();
      void activate().then(()=>{
        // Restored retained course scenes must receive their own browser-history snapshot.
        if (active==="b" && state && routePath()===expected && expected === scenes.get(activeSlot)?.path)
          window.dispatchEvent(new CustomEvent("study-history-restore",{detail:state}));
      }).catch(failure);
    },
    true,
  );
  let courseModule:
    | ReturnType<
        typeof import("./b/src/convergence/createBunshoModule").createBunshoModule
      >
    | undefined;
  async function activate(explicitNavigation=false) {
    const token = ++serial;
    pendingPath=routePath();
    clearRouteStatus();
    progress.hidden = false;
    document.getElementById("learning-content")?.setAttribute("aria-busy","true");
    statusTimer=setTimeout(()=>{
      if(token!==serial)return;
      loadingStatus.textContent=lang==="ko"?"학습 활동 여는 중…":lang==="de"?"Lernaktivität wird geöffnet…":"Opening activity…";
      loadingStatus.hidden=false;
    },180);
    try {
    progress.setAttribute("aria-label",lang==="ko"?"불러오는 중":lang==="de"?"Wird geladen":"Loading");
    const restoreTop = scenes.get(activeSlot)?.path === routePath() ? scrollY : typeof history.state?.studyScroll === "number" ? history.state.studyScroll : undefined;
    const restore = () => {
      if (token === serial && restoreTop!==undefined) window.scrollTo(0, restoreTop);
    };

    const params = new URLSearchParams(location.search);
    const section = params.get("section") ?? "";
    const domain =
      params.get("module") || (!params.has("view") && location.hash && location.hash!=="#main-content" ? "foundations" : "study");
    const path = routePath();
    const key =
      domain === "study"
        ? "home"
        : domain === "kotoba"
          ? "k"
          : domain === "bunshou" || domain === "bunsho"
            ? "b"
            : "t";
    // Keep interactive course pages alive for temporary reference visits.
    // Review and settings always use the current repository snapshot.
    const retain =
      key === "b" &&
      [
        "reading",
        "grammar",
        "sentences",
        "practice",
        "courses",
        "dialogues",
        "library",
      ].includes(section) &&
      !params.has("assess");
    const slot = retain ? "course:" + path : key;
    const old = scenes.get(activeSlot);
    if (old) old.top = scrollY;
    advanceAudioGeneration();
    audio.stop();
    if(key==="k")void prepareRequiredWordContent().catch(()=>{});
    const warm=key==="home"?null:loadModule(key);
    await Promise.all([store.flush(), warm]);
    if (token !== serial) return;
    if (key === "k" || key === "b") await store.shareTexts(key);
    if (token !== serial) return;
    const visualTheme =
      theme === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;
    if (key === "t") {
      const current = (await store.T.loadState()).settings;
      if (current.theme !== theme || current.locale !== lang)
        await store.T.saveSettings({ ...current, theme, locale: lang });
    }
    if (key === "k") {
      const current = (await store.K.loadFullState()).preferences;
      const nextTheme = ["sepia", "high-contrast"].includes(current.theme)
        ? current.theme
        : theme;
      if (
        current.theme !== nextTheme ||
        current.uiLanguage !== lang ||
        current.dailyStudyMinutes !== budget
      )
        await store.K.savePreferences({
          ...current,
          theme: nextTheme,
          dailyStudyMinutes: budget,
          uiLanguage: lang,
        });
    }
    if (key === "b") {
      const snapshot = store.B.load();
      if (
        snapshot.settings.uiLanguage !== lang ||
        snapshot.settings.theme !== visualTheme
      ) {
        store.B.save({
          ...snapshot,
          settings: {
            ...snapshot.settings,
            theme: visualTheme,
            uiLanguage: lang,
            translationLanguage: snapshot.settings.translationLanguage ?? lang,
          },
        });
      }
    }
    const previous = scenes.get(slot);
    if (token !== serial) return;
    const reopenResume=explicitNavigation && key==="b" && section==="resume";
    if (!previous || previous.path !== path || reopenResume) {
      let node: React.ReactNode;
      if (key === "home") {
        node = <CompassPage page={params.get("view") ?? "today"} />;
      } else if (domain === "kotoba") {
        // Keep the earlier host collection available through Kotoba's original deck and reading views.
        const items: Array<{ text: string; id?: string; context?: string }> =
          (await d.get("state", "collection")) ?? [];
        if (items.length && !(await d.get("state", "native-collection-v1"))) {
          const now = new Date().toISOString(),
            state = await store.K.loadFullState();
          const ids = items.flatMap((item) => (item.id ? [item.id] : []));
          if (
            ids.length &&
            !state.personalDecks.some((deck) => deck.id === "c03-saved")
          ) {
            await store.K.savePersonalDeck({
              id: "c03-saved",
              name: "THIEPN",
              itemIds: [...new Set(ids)],
              tags: [],
              createdAt: now,
              updatedAt: now,
            });
          }
          for (const [index, item] of items.entries()) {
            if (item.id && !item.context) continue;
            const id = "c03-passage-" + index;
            if (!state.savedTexts.some((t) => t.id === id))
              await store.K.savePersonalText({
                id,
                title: item.text,
                text: item.context || item.text,
                source: "THIEPN",
                scrollPosition: 0,
                minedIds: item.id ? [item.id] : [],
                createdAt: now,
                updatedAt: now,
              });
          }
          await d.put("state", true, "native-collection-v1");
        }
        const { KotobaProvider, p05 } = await import("./k/src/module");
        const { KotobaWorkspace } = await import("./k/src/Workspace");

        const q =
          params.get("entity") ?? params.get("q") ?? params.get("query");
        if (q && params.has("entity")) await lex.lookupSurface({ surface: q });
        node = (
          <KotobaProvider
            host={{
              embedded: true,
              originalWorkspace: true,
              disableDocumentSideEffects: true,
              repository: store.K,
              disableCacheManagement: true,
              contentBaseUrl: "/",
              audio,
              navigation: p05.navigation(navigation),
              localization: {
                ...p05.localization(localization),
                getPreferences: () => ({
                  ...p05.localization(localization).getPreferences?.(),
                  answerLanguage: answer,
                }),
              },
              evidenceSink: store.evidence,
              initialTab: [
                "today",
                "academy",
                "practice",
                "dictionary",
                "immersion",
                "settings",
              ].includes(history.state?.wordTab)
                ? history.state.wordTab
                : section === "dictionary"
                  ? "dictionary"
                  : section === "settings"
                    ? "settings"
                    : ["kanji", "hanja", "vocabulary"].includes(section)
                      ? "academy"
                      : section === "immersion"
                        ? "immersion"
                        : section === "practice"
                          ? "practice"
                          : ["review", "today", "progress", "resume"].includes(
                                section,
                              )
                            ? "today"
                            : "academy",
            }}
          >
            <KotobaWorkspace path={path} />
          </KotobaProvider>
        );
      } else if (domain === "bunshou" || domain === "bunsho") {
        const { createBunshoModule } =
          await import("./b/src/convergence/createBunshoModule");
        const B = (courseModule ??= createBunshoModule(bHost, {
          repository: store.B,
        }));
        const { BunshoHostProvider } =
          await import("./b/src/convergence/BunshoHostContext");
        const { BunshoWorkspace } = await import("./b/src/Workspace");
        node = (
          <BunshoHostProvider services={bHost}>
            <BunshoWorkspace
              repository={store.B}
              section={section}
              createController={B.shared.embedded.createController}
              emit={bHost.onSharedEvidence!}
            />
          </BunshoHostProvider>
        );
      } else {
        const { FoundationsWorkspace } = await import("./t/src/Workspace");
        node = (
          <ErrorBoundary>
            <AppProvider hostBindings={bindings}>
              <FoundationsWorkspace section={section} />
            </AppProvider>
          </ErrorBoundary>
        );
      }
      if (token !== serial) return;
      if (retain) {
        const inactive = [...scenes.keys()].filter(
          (k) => k.startsWith("course:") && k !== activeSlot,
        );
        if (inactive.length >= 5) scenes.delete(inactive[0]);
      }
      scenes.set(slot, { node, top: 0, path, instance:reopenResume?token:undefined });
    }
    const scene = scenes.get(slot)!;
    activeSlot = slot;
    if (retain) {
      scenes.delete(slot);
      scenes.set(slot, scene);
    }
    active = key;
    recordStudyVisit(path);
    document.documentElement.dataset.workspace = key;
    document.body.className = "study-body";
    document.title = "THIEPN Japanese";
    document.documentElement.lang = lang;
    applyAppearance(appearance, resolvedMode(theme));
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-season");
    document.documentElement.style.removeProperty("--jp-scale");
    progress.hidden = true;
    const next = {
      key,
      slot,
      path,
      section,
      params,
      entries: Array.from(scenes),
    };
    if (!mounted) {
      flushSync(() => root.render(<ProductShell initial={next} />));
      mounted = true;
    } else flushSync(() => showRoute(next));
    window.scrollTo(0, restoreTop ?? scene.top);
    if (restoreTop!==undefined) requestAnimationFrame(restore);
    if (
      old &&
      old !== scene &&
      (document.activeElement === document.body ||
        !document.activeElement?.getClientRects().length)
    ) {
      const main = [...document.querySelectorAll("main")].find(
        (x) => x.getClientRects().length,
      );
      if (main) {
        main.tabIndex = -1;
        main.focus({ preventScroll: true });
      }
    }
    } finally {if(token===serial){pendingPath=undefined;progress.hidden=true;clearRouteStatus();}}
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (theme === "system") applyAppearance(appearance, resolvedMode(theme)); });
  await activate();

}
if(import.meta.env.PROD&&"serviceWorker" in navigator)void registerOffline();
boot().catch((error) => {
  console.error(error);
  root.render(<main role="alert" style={{maxWidth:560,margin:"3rem auto",padding:"1rem"}}><h1>THIEPN Japanese</h1><p>Could not open the learning app. Reconnect and retry; do not clear your site data.</p><button type="button" style={{border:"1px solid currentColor",padding:"12px",borderRadius:8}} onClick={()=>void recoverCurrentApp().catch(reportStudyError)}>Open latest version</button><details><summary>Technical details</summary><pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{String(error)}</pre></details></main>);
});
