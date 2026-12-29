import { japaneseVoices, subscribeJapaneseVoices } from './t/src/services/audio';
import {fetchReleaseData,currentRelease} from './releaseRecovery';
import {parseOfflineIndex,shellAssets} from './offlineCore';
import {inspectOffline, registerOffline, type OfflineInventory} from "./offlineInstall";
import {requestWaitingActivation} from "./offlineUpdate";
import {NativeWordSettings} from "./NativeWordSettings";
import {PronunciationPackSettings} from "./PronunciationPackSettings";
import {AudioPackSettings} from "./AudioPackSettings";
import {ProgressPortability} from "./ProgressPortability";
import { AppearancePanel, type Appearance } from "./Appearance";
import { searchRank } from "./searchRank";
import { Reference } from "./Reference";
import React, { useEffect, useRef, useState } from "react";
import { contentService } from "./k/src/services/contentLoader";
import type {
  UiLanguage,
  LexicalLookupPort,
} from "./t/src/convergence/sharedContract";
import { failure } from "./repository";
import { Search, X, ArrowUpRight } from "lucide-react";
type Options = {
  reduced: boolean;
  explanation: UiLanguage | "hidden";
  theme: string;
  appearance: Appearance;
  lang: UiLanguage;
  voiceURI: string;
  voiceSpeed?: number;
};
declare global {
  interface Window {
    studyOptions: {
      read: () => Options;
      save: (patch: Partial<Options>) => Promise<void>;
      play: (onStart?:()=>void,onEnd?:()=>void,onError?:(reason:string)=>void) => void;
      stop: () => void;
    };
  }
}
const local = (lang: string) => (s: string) =>
  s.split("|")[lang === "ko" ? 1 : lang === "de" ? 2 : 0] || s.split("|")[0];
type Row = [string, string, string, string];
let prepared: Promise<Row[]> | undefined;
function ordinary() {
  return (prepared ??= fetchReleaseData("/ordinary.json")
    .then((r) => {
      if (!r.ok) throw Error(r.statusText);
      return r.json();
    })
    .catch((e) => {
      prepared = undefined;
      throw e;
    }));
}
const kinds: Record<string, string> = {
  vocabulary: "Vocabulary|어휘|Wortschatz",
  grammar: "Grammar|문법|Grammatik",
  reading: "Reading|독해|Lesen",
  sentences: "Sentences|문장|Sätze",
  kanji: "Kanji|한자|Kanji",
  note: "Notes|노트|Notizen",
  text: "Personal reader|개인 리더|Eigene Texte",
};
async function find(q: string, extra = false) {
  const rank = searchRank(q);
  const [index, lex, state] = await Promise.all([
    ordinary(),
    extra
      ? (window.japaneseLookup(q) as ReturnType<
          LexicalLookupPort["lookupSurface"]
        >)
      : undefined,
    window.japaneseHost!.K.loadFullState(),
  ]);
  const items: Row[] = [];
  const hits =
    lex?.status === "found"
      ? lex.value
      : lex?.status === "ambiguous"
        ? lex.candidates.flat()
        : [];
  for (const h of hits)
    items.push([
      "vocabulary",
      h.lexemeId,
      h.writtenForm,
      h.reading + " · " + (h.gloss ?? ""),
    ]);
  const seen = new Set(items.map((x) => x[1]));
  const counts: Record<string, number> = {};
  function add(r: Row) {
    const [kind, id, title, body] = r;
    if (
      (counts[kind] ?? 0) >= 5 ||
      seen.has(kind + id) ||
      (kind === "vocabulary" && seen.has(id))
    )
      return;
    if (!rank(r))
      return;
    counts[kind] = (counts[kind] ?? 0) + 1;
    seen.add(kind + id);
    items.push(r);
  }
  for (const n of state.personalNotes)
    add([
      "note",
      n.entityId,
      n.note || n.entityId,
      [
        n.excerpt,
        n.personalExample,
        n.personalMeaning,
        n.personalMnemonic,
        ...n.tags,
      ].join(" "),
    ]);
  for (const doc of state.savedTexts)
    add(["text", doc.id, doc.title, doc.text]);
  for (const k of contentService.kanjiList)
    add([
      "kanji",
      k.id,
      k.literal,
      [...k.onYomi, ...k.kunYomi, ...k.meaningsEn].join(" "),
    ]);
  const buckets: Row[][] = Array.from({length:7},()=>[]);
  for (const r of index) {
    const score=rank(r);
    if(score) buckets[score].push(r);
  }
  for(const rows of buckets) for(const row of rows) add(row);
  // Source iteration order must not put a kanji reading ahead of the everyday word.
  const priority=(r:Row)=>(rank(r)||7)*2+(r[0]==='vocabulary'?0:1);
  items.sort((a,b)=>priority(a)-priority(b))
  return { items, partial: lex?.status === "unavailable" };
}
export function Finder({ lang }: { lang: UiLanguage }) {
  const ref = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    l = local(lang);
  const [trail, inspect] = useState<Row[]>([]);
  const [q, set] = useState(""),
    [res, show] = useState<Awaited<ReturnType<typeof find>>>(),
    [error, fail] = useState(false);
  useEffect(() => {
    const open = (event: Event) => {
      void ordinary().catch(() => {});
      const query = (event as CustomEvent).detail;
      if (typeof query === "string") set(query);
      inspect([]);
      if (!ref.current?.open) {
        ref.current?.showModal();
        input.current?.focus();
        input.current?.select();
      }
    };
    const close = () => ref.current?.close();
    window.addEventListener("find-study", open);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("find-study", open);
      window.removeEventListener("popstate", close);
    };
  }, []);
  useEffect(() => {
    show(undefined);
    fail(false);
    if (!q.trim()) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const quick = await find(q.trim());
        if (!active) return;
        show(quick);
        if (
          !quick.items.some(
            (x) => x[0] === "vocabulary" && x[2] === q.trim(),
          ) &&
          /[ぁ-龯々]/.test(q)
        ) {
          const full = await find(q.trim(), true);
          if (active) show(full);
        }
      } catch {
        if (active) fail(true);
      }
    }, 60);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [q, lang]);
  function visit(url: string) {
    ref.current?.close();
    window.japaneseNavigate(url);
  }
  const dictionary = "/?module=kotoba&section=dictionary&";
  return (
    <dialog className="finder" ref={ref} aria-label={l("Search|검색|Suchen")}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!e.nativeEvent.isTrusted || !q.trim()) return;
          visit(dictionary + "q=" + encodeURIComponent(q.trim()));
        }}
      >
        <Search />
        <input
          ref={input}
          type="search"
          aria-label={l("Search learning material|학습 자료 검색|Lernmaterial suchen")}
          onKeyDown={e=>{if(e.key==="Escape"&&!e.nativeEvent.isComposing){e.preventDefault();ref.current?.close()}}}
          value={q}
          onChange={(e) => {
            inspect([]);
            set(e.target.value);
          }}
          placeholder={l(
            "Words, grammar, texts and notes|어휘, 문법, 지문 및 노트|Wörter, Grammatik, Texte und Notizen",
          )}
        />
        <button
          type="button"
          aria-label={l("Close|닫기|Schließen")}
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
      </form>
      {trail.length > 0 ? (
        <Reference
          ordinary={ordinary}
          key={trail.at(-1)![1]}
          row={trail.at(-1)!}
          lang={lang}
          follow={(item) => inspect([...trail, item])}
          back={() => inspect(trail.slice(0, -1))}
        />
      ) : (
        q.trim() && (
          <div className="matches">
            <p role="status">
              {error || res?.partial
                ? l(
                    "Some material is unavailable|일부 자료를 사용할 수 없습니다|Einige Inhalte sind nicht verfügbar",
                  )
                : !res
                  ? l("Searching…|검색 중…|Suche läuft…")
                  : l("Possible matches|검색 후보|Mögliche Treffer")}
            </p>
            {res?.items.map(([kind, id, title, body]) => (
              <div className="match-line" data-reference-id={id} key={kind + id}>
                <button
                  key={kind + id}
                  onClick={() =>
                    visit(
                      (kind === "text"
                        ? "/?module=kotoba&section=immersion&document="
                        : ["kanji", "vocabulary", "note"].includes(kind)
                          ? dictionary + "entity="
                          : "/?module=bunshou&section=" + kind + "&entity=") +
                        encodeURIComponent(id),
                    )
                  }
                >
                  <small>{l(kinds[kind])}</small>
                  <span>
                    <strong>{title}</strong>
                    <em>{kind==='vocabulary' && lang!=='ko' && !/[가-힣]/.test(q) ? body.replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g,'').replace(/\s+/g,' ').trim() : body}</em>
                  </span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  type="button"
                  className="inspect"
                  onClick={() => inspect([[kind, id, title, body]])}
                >
                  {l("Inspect|살펴보기|Details")}
                </button>
              </div>
            ))}
            <button
              onClick={() =>
                visit(dictionary + "q=" + encodeURIComponent(q.trim()))
              }
            >
              {l("Dictionary|사전|Wörterbuch")} → {q}
            </button>
          </div>
        )
      )}
    </dialog>
  );
}
function Offline({ lang }: { lang: UiLanguage }) {
  const l = local(lang),
    [result, set] = useState(""),
    [busy, start] = useState(false);
  const [install,setInstall]=useState<"checking"|"controlled"|"installing"|"prepared"|"unavailable"|"failed">("checking");
  const [waiting,setWaiting]=useState(false);
  const [storage,setStorage]=useState<{used?:number;quota?:number;persistent?:boolean}>({});
  const [requesting,setRequesting]=useState(false);
  const [inventory,setInventory]=useState<OfflineInventory>();
  const [releaseMismatch,setReleaseMismatch]=useState(false);
  const [retrying,setRetrying]=useState(false);
  const scanning=useRef(false);
  const scanEpoch=useRef(0);
  const downloading=useRef<AbortController|null>(null);
  const readStorage=async()=>{
    try{const estimate=await navigator.storage?.estimate();const persistent=await navigator.storage?.persisted();setStorage({used:estimate?.usage,quota:estimate?.quota,persistent});}catch{}
  };
  useEffect(()=>{
    let active=true,reg:ServiceWorkerRegistration|undefined;
    const observe=()=>{if(!active)return;setWaiting(Boolean(reg?.waiting&&reg.active));setInstall(navigator.serviceWorker?.controller?"controlled":document.documentElement.dataset.offlineInstallError?"failed":reg?.active?"prepared":reg?.installing||reg?.waiting?"installing":"unavailable");};
    const worker=navigator.serviceWorker;
    const bind=async()=>{try{reg=await worker?.getRegistration();if(!active)return;observe();}catch{if(active)setInstall("unavailable")}};
    const scan=async()=>{if(scanning.current)return;scanning.current=true;const id=++scanEpoch.current;try{const value=await inspectOffline();if(active&&id===scanEpoch.current)setReleaseMismatch(false);if(active&&id===scanEpoch.current)setInventory(old=>old?.verified!==undefined&&old.release===value.release&&old.present===value.present&&old.total===value.total&&old.totalBytes===value.totalBytes?{...value,verified:old.verified,failed:old.failed,failureReason:old.failureReason,failureDetail:old.failureDetail}:value);}catch(error){if(active&&id===scanEpoch.current&&String(error).includes("Release changed")){setReleaseMismatch(true);setInventory(undefined)}}finally{if(id===scanEpoch.current)scanning.current=false}};
    void bind();void readStorage();void scan();
    const timer=setInterval(()=>{if(active){void bind();void scan()}},3000);
    worker?.addEventListener("controllerchange",observe);
    return()=>{active=false;downloading.current?.abort();clearInterval(timer);worker?.removeEventListener("controllerchange",observe)};
  },[]);
  async function preserveStorage(){
    if(requesting)return;setRequesting(true);
    try{const granted=await navigator.storage.persist();await readStorage();set(granted?l("Persistent storage granted.|영구 저장소 허용됨.|Dauerhafter Speicher gewährt."):l("Browser did not grant persistent storage. Export progress regularly.|브라우저가 영구 저장소를 허용하지 않았습니다. 진도를 정기적으로 내보내세요.|Browser hat dauerhaften Speicher nicht gewährt. Exportiere deinen Fortschritt regelmäßig."));}catch{set(l("Storage protection unavailable.|저장소 보호를 사용할 수 없습니다.|Speicherschutz nicht verfügbar."));}
    finally{setRequesting(false)}
  }
  async function check(repair=false) {
    if(downloading.current)return;
    const controller=new AbortController();downloading.current=controller;
    start(true);scanEpoch.current++;scanning.current=true;set("");
    try {
      const value=await inspectOffline(true,repair,setInventory,controller.signal);
      setInventory(value);
      set(value.cancelled?l("Paused. Saved files are retained.|일시 중지됨. 저장된 파일은 유지됩니다.|Pausiert. Gespeicherte Dateien bleiben erhalten."):value.failed?(value.failureReason==="quota"?l("Browser storage limit reached. Free device space or request persistent storage, then resume. Do not clear learning data.|브라우저 저장 공간 한도에 도달했습니다. 기기 공간을 확보하거나 영구 저장소를 요청한 후 계속하세요. 학습 데이터는 삭제하지 마세요.|Browserspeicherlimit erreicht. Gib Gerätespeicher frei oder beantrage dauerhaften Speicher, dann fahre fort. Lösche keine Lerndaten."):l("Some files could not be saved. Resume to retry.|일부 파일을 저장하지 못했습니다. 계속하여 다시 시도하세요.|Einige Dateien konnten nicht gespeichert werden. Fahre fort, um es erneut zu versuchen.")):value.verified===value.total?l("All offline files verified.|모든 오프라인 파일 확인 완료.|Alle Offline-Dateien geprüft."):value.verified+" / "+value.total+" "+l("offline files verified|오프라인 파일 확인 완료|Offline-Dateien geprüft"));
    } catch (error) {
      if(String(error).includes("Release changed")){
        set(l("A new release is available. Check for updates before resuming the download.|새 버전을 사용할 수 있습니다. 다운로드를 계속하기 전에 업데이트를 확인하세요.|Eine neue Version ist verfügbar. Prüfe auf Updates, bevor du weiterlädst."));
        void navigator.serviceWorker?.getRegistration().then(reg=>reg?.update()).catch(()=>{});
      }else set(l("Offline files unavailable. Reconnect and retry.|오프라인 파일을 사용할 수 없습니다. 연결 후 다시 시도하세요.|Offline-Dateien nicht verfügbar. Verbinde dich und versuche es erneut."));
    } finally {downloading.current=null;scanning.current=false;start(false);void readStorage();}
  }
  async function retry(){
    if(retrying||busy)return;setRetrying(true);
    try{
      const reg=await registerOffline();if(!reg)throw Error();await reg.update();
      setWaiting(Boolean(reg.waiting&&reg.active));
      set(reg.waiting?l("Update ready.|업데이트 준비 완료.|Update bereit."):reg.installing?l("Downloading update…|업데이트 다운로드 중…|Update wird geladen…"):l("Update check finished.|업데이트 확인 완료.|Update-Prüfung abgeschlossen."));
    }
    catch{set(l("Unable to check for updates. Check your connection.|업데이트를 확인할 수 없습니다. 연결을 확인하세요.|Updates konnten nicht geprüft werden. Prüfe deine Verbindung."));}
    finally{setRetrying(false)}
  }
  async function applyUpdate(){
    if(retrying||busy)return;setRetrying(true);
    const sw=navigator.serviceWorker;
    let timer:ReturnType<typeof setTimeout>|undefined;
    let reloading=false;
    const cleanup=()=>{clearTimeout(timer);sw.removeEventListener("controllerchange",reload);};
    const reload=()=>{if(reloading)return;reloading=true;cleanup();location.reload();};
    try{
      const reg=await sw.getRegistration();const target=reg?.waiting;
      if(!target){setWaiting(false);set(l("No waiting update. Check for updates.|대기 중인 업데이트가 없습니다. 업데이트를 확인하세요.|Kein ausstehendes Update. Prüfe auf Updates."));return;}
      await window.japaneseHost!.flush();
      sw.addEventListener("controllerchange",reload);
      // When this page has already loaded the new deployment online, retain
      // the predecessor's executable shell while giving the waiting worker a
      // safe opportunity to reclaim obsolete non-shell bytes before activation.
      let context:import('./offlineUpdate').ActivationContext|undefined;
      const release=currentRelease();
      if(release)try{
        const response=await fetch('/offline-index.json',{cache:'no-store'});
        if(response.ok){const old=parseOfflineIndex(await response.json());if(old.releaseId!==release)context={pageReleaseId:release,protectedShellHashes:shellAssets(old).map(a=>a.sha256)};}
      }catch{}
      const outcome=await requestWaitingActivation(target,15000,context);
      if(outcome==="activating"){
        // Don't reload until the new worker owns this page.
        if(!reloading)timer=setTimeout(()=>{cleanup();setRetrying(false);set(l("Close all Japanese app tabs and reopen to finish updating.|일본어 앱 탭을 모두 닫았다가 다시 열어 업데이트를 완료하세요.|Schließe alle Japanisch-App-Tabs und öffne die App erneut."));},10000);
        return;
      }
      cleanup();
      set(l("Close all other Japanese app tabs or installed windows, then reopen this app to update.|다른 일본어 앱 탭이나 설치된 앱 창을 모두 닫고 다시 여세요.|Schließe alle anderen Japanisch-App-Tabs oder App-Fenster und öffne die App erneut."));
    }catch(e){cleanup();set(String(e))}
    finally{if(!timer&&!reloading)setRetrying(false)}
  }
  return (
    <>
      <h2>{l("Offline content|오프라인 콘텐츠|Offline-Inhalte")}</h2>
      <p role="status">{l(install==="controlled"?"Offline app shell active. Download the remaining files for full offline study.|오프라인 앱 셸 활성화. 완전한 오프라인 학습을 위해 나머지 파일을 다운로드하세요.|Offline-App-Shell aktiv. Lade die übrigen Dateien für vollständiges Offline-Lernen.":install==="prepared"?"Offline worker installed. Reload to activate.|오프라인 워커 설치됨. 새로고침하여 활성화하세요.|Offline-Worker installiert. Zum Aktivieren neu laden.":install==="installing"?"Offline content installation in progress.|오프라인 콘텐츠 설치 중.|Offline-Inhalte werden installiert.":install==="checking"?"Checking offline status…|오프라인 상태 확인 중…|Offline-Status wird geprüft…":install==="failed"?"Offline installation failed. Reconnect and reload to retry.|오프라인 설치 실패. 연결 후 새로고침하여 다시 시도하세요.|Offline-Installation fehlgeschlagen. Verbinde dich und lade neu.":"Offline installation not confirmed.|오프라인 설치 미확인.|Offline-Installation nicht bestätigt.")}</p>
      {releaseMismatch&&<p role="status">{l("The offline worker belongs to an older release. Check for an update and close other app windows before downloading.|오프라인 워커가 이전 버전입니다. 업데이트를 확인하고 다른 앱 창을 닫은 후 다운로드하세요.|Der Offline-Worker gehört zu einer früheren Version. Prüfe auf Updates und schließe andere App-Fenster vor dem Download.")}</p>}
      {inventory&&<div aria-live="polite"><progress aria-label={l("Cached offline files|저장된 오프라인 파일|Gespeicherte Offline-Dateien")} max={inventory.total} value={inventory.present}/><p>{inventory.present}/{inventory.total} {l("cached files|저장된 파일|gespeicherte Dateien")} · {Math.round(inventory.presentBytes/1048576)}/{Math.round(inventory.totalBytes/1048576)} MiB {l("content|콘텐츠|Inhalt")}</p>{inventory.verified!==undefined&&<p>{inventory.verified}/{inventory.total} {l("last integrity check|최근 무결성 확인|Letzte Integritätsprüfung")}</p>}</div>}
      {storage.quota!==undefined&&storage.used!==undefined&&inventory&&storage.quota-storage.used<inventory.totalBytes-inventory.presentBytes+20*1048576&&<p role="alert">{l("Low browser storage. Export progress before freeing device space; do not clear this site's data.|브라우저 저장 공간 부족. 기기 공간을 확보하기 전에 진도를 내보내고 사이트 데이터는 삭제하지 마세요.|Wenig Browserspeicher. Exportiere den Fortschritt vor dem Freigeben von Gerätespeicher; lösche keine Website-Daten.")}</p>}
      {waiting&&<p>{l("An update is ready. Save and finish open sessions before applying it.|업데이트 준비 완료. 진행 중인 학습을 저장하고 마친 후 적용하세요.|Ein Update ist bereit. Speichere und beende offene Sitzungen vor dem Anwenden.")}</p>}
      {storage.used!==undefined&&<p>{Math.round(storage.used/1048576)} MiB {l("browser storage used on this site|이 사이트의 브라우저 저장소 사용량|Browserspeicher für diese Website belegt")}{storage.persistent?" · "+l("Persistent|영구 저장|Dauerhaft"):""}</p>}
      {storage.persistent===false&&typeof navigator.storage?.persist==="function"&&<button type="button" disabled={requesting} onClick={()=>void preserveStorage()}>{l("Request persistent storage|영구 저장소 요청|Dauerhaften Speicher anfragen")}</button>}
      <button data-testid="check-installed" disabled={busy} onClick={()=>void check()}>
        {busy
          ? l("Checking…|확인 중…|Wird geprüft…")
          : l("Verify offline files|오프라인 파일 확인|Offline-Dateien prüfen")}
      </button>
      {typeof navigator.serviceWorker!=="undefined"&&<button disabled={retrying||busy||install==="installing"} onClick={()=>void retry()}>{install==="controlled"?l("Check for app update|앱 업데이트 확인|App-Update prüfen"):l("Retry installation|설치 다시 시도|Installation erneut versuchen")}</button>}
      {waiting&&<button disabled={retrying||busy} onClick={()=>void applyUpdate()}>{l("Apply update|업데이트 적용|Update anwenden")}</button>}
      {install==="controlled"&&inventory?.cachedIndex&&!waiting&&<button data-testid="resume-offline-download" disabled={busy} onClick={()=>void check(true)}>{inventory.resumable&&inventory.present<inventory.total?l("Download / resume offline content|오프라인 콘텐츠 다운로드 / 계속|Offline-Inhalte laden / fortsetzen"):l("Repair missing or damaged files|누락 또는 손상 파일 복구|Fehlende oder beschädigte Dateien reparieren")}</button>}
      {busy&&<button onClick={()=>downloading.current?.abort()}>{l("Pause|일시 중지|Pausieren")}</button>}
      {inventory&&inventory.present===inventory.total&&inventory.verified===inventory.total&&install==="controlled"&&<p role="status">{l("Complete offline content verified.|전체 오프라인 콘텐츠 확인 완료.|Vollständige Offline-Inhalte geprüft.")}</p>}
      <span role="status">{result}</span>{inventory?.failed&&inventory.failureDetail?<details><summary>{l("Download error details|다운로드 오류 세부 정보|Download-Fehlerdetails")}</summary><p style={{overflowWrap:"anywhere"}}>{inventory.failureDetail}</p></details>:null}
    </>
  );
}
export function Preferences({ lang }: { lang: UiLanguage }) {
  const l = local(lang),
    api = window.studyOptions;
  const [options, set] = useState(api.read),
    [voices, update] = useState<SpeechSynthesisVoice[]>([]);
  const [testStatus,setTestStatus]=useState('');
  const refresh=()=>update(japaneseVoices());
  useEffect(() => {
    refresh();
    return subscribeJapaneseVoices(refresh);
  }, []);
  async function save(p: Partial<Options>) {
    try {
      const pending = api.save(p);
      // Theme changes are applied synchronously; don't wait for IndexedDB.
      set(api.read());
      await pending;
      set(api.read());
    } catch (e) {
      failure(e);
    }
  }
  return (
    <div className="prefs">
      <h2>{l("General|일반|Allgemein")}</h2>
      <label>
        {l("Interface language|인터페이스 언어|Oberflächensprache")}
        <select
          value={lang}
          onChange={(e) => save({ lang: e.target.value as UiLanguage })}
        >
          <option value="en">English</option>
          <option value="ko">한국어</option>
          <option value="de">Deutsch</option>
        </select>
      </label>
      <label>
        {l("Explanation language|설명 언어|Erklärungssprache")}
        <select
          value={options.explanation}
          onChange={(e) =>
            save({ explanation: e.target.value as Options["explanation"] })
          }
        >
          <option value="en">English</option>
          <option value="ko">한국어</option>
          <option value="de">Deutsch</option>
          <option value="hidden">{l("Hidden|숨김|Ausgeblendet")}</option>
        </select>
      </label>
      <AppearancePanel lang={lang} theme={options.theme} appearance={options.appearance} onSave={save} />
      <label>
        {l("Reduce motion|동작 줄이기|Bewegungen reduzieren")}
        <input
          type="checkbox"
          checked={options.reduced}
          onChange={(e) => save({ reduced: e.target.checked })}
        />
      </label>
      <h2>
        {l("Audio and pronunciation|오디오 및 발음|Audio und Aussprache")}
      </h2>
      <label>
        {l("Device voice (fallback)|기기 음성 (예비)|Gerätestimme (Ersatz)")}
        <select
          value={voices.some(v=>v.voiceURI===options.voiceURI)?options.voiceURI:""}
          onChange={(e) => save({ voiceURI: e.target.value })}
        >
          <option value="">{l("Default|기본값|Standard")}</option>
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {l("Speed|속도|Tempo")}
        <select
          value={options.voiceSpeed ?? 0}
          onChange={(e) => save({ voiceSpeed: Number(e.target.value) })}
        >
          {[0, 0.65, 0.8, 1, 1.15].map((v) => (
            <option value={v} key={v}>
              {v ? v + "×" : l("Exercise default|연습 기본값|Übungsvorgabe")}
            </option>
          ))}
        </select>
      </label>
      <div>
        <button onClick={()=>{refresh();setTestStatus(l("Checking playback…|재생 확인 중…|Wiedergabe wird geprüft…"));api.play(()=>setTestStatus(l("Playing Japanese audio|일본어 음성 재생 중|Japanische Aussprache läuft")),()=>setTestStatus(l("Playback ended|재생 종료|Wiedergabe beendet")),reason=>setTestStatus(lang==="en"?reason:l("Audio playback failed. Retry or download the pronunciation pack.|음성 재생 실패. 다시 시도하거나 발음 팩을 다운로드하세요.|Wiedergabe fehlgeschlagen. Erneut versuchen oder Aussprachepaket herunterladen.")));}}>▶ {l("Test Japanese audio|일본어 음성 테스트|Japanischen Ton testen")}</button>
        <button onClick={()=>{api.stop();setTestStatus('')}}>■ {l("Stop|중지|Stopp")}</button>
        <button onClick={refresh}>{l("Refresh voices|음성 새로고침|Stimmen aktualisieren")}</button>
      </div>
      {!voices.length&&<p>{l("No fallback device voice detected. Generated Japanese audio does not require one.|예비 기기 음성이 없지만 생성 음성에는 필요하지 않습니다.|Keine Ersatz-Gerätestimme gefunden. Generierte Aussprache benötigt keine.")}</p>}
      {testStatus&&<p role="status">{testStatus}</p>}
      <PronunciationPackSettings lang={lang}/>
      <Offline lang={lang} />
      <NativeWordSettings lang={lang}/>
      <AudioPackSettings lang={lang}/>
      <ProgressPortability lang={lang}/>
      <h2>
        {l(
          "Learning, review and accessibility|학습, 복습 및 접근성|Lernen, Wiederholung und Barrierefreiheit",
        )}
      </h2>
    </div>
  );
}
