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
  lang: UiLanguage;
  voiceURI: string;
  voiceSpeed?: number;
};
declare global {
  interface Window {
    studyOptions: {
      read: () => Options;
      save: (patch: Partial<Options>) => Promise<void>;
      play: () => void;
      stop: () => void;
    };
  }
}
const local = (lang: string) => (s: string) =>
  s.split("|")[lang === "ko" ? 1 : lang === "de" ? 2 : 0] || s.split("|")[0];
type Row = [string, string, string, string];
let prepared: Promise<Row[]> | undefined;
function ordinary() {
  return (prepared ??= fetch("/ordinary.json")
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
  async function check() {
    start(true);
    try {
      const name = (await caches.keys()).find(
        (n) => n.includes("workbox-precache") && n.includes(location.origin),
      );
      if (!name) throw Error();
      const cache = await caches.open(name),
        read = (path: string) =>
          cache.match("/" + path, { ignoreSearch: true });
      const { packs } = await (await read("data/manifest.json"))!.json();
      if (packs.length !== 19) throw Error();
      let passed = 0;
      for (const pack of packs) {
        const data = await (await read(pack.path))?.arrayBuffer();
        if (!data || data.byteLength !== pack.sizeBytes) continue;
        const digest = new Uint8Array(
          await crypto.subtle.digest("SHA-256", data),
        );
        if (
          Array.from(digest, (x) => x.toString(16).padStart(2, "0")).join(
            "",
          ) === pack.sha256
        )
          passed++;
      }
      set(
        passed +
          " / " +
          packs.length +
          " " +
          l("packs verified|팩 확인 완료|Pakete geprüft"),
      );
    } catch {
      set(
        l(
          "Installation unconfirmed. Reconnect and retry.|설치를 확인할 수 없습니다. 연결 후 다시 시도하세요.|Installation unbestätigt. Online erneut versuchen.",
        ),
      );
    } finally {
      start(false);
    }
  }
  return (
    <>
      <h2>{l("Offline content|오프라인 콘텐츠|Offline-Inhalte")}</h2>
      <button data-testid="check-installed" disabled={busy} onClick={check}>
        {busy
          ? "…"
          : l("Check content packs|콘텐츠 팩 확인|Inhaltspakete prüfen")}
      </button>
      <span role="status">{result}</span>
    </>
  );
}
export function Preferences({ lang }: { lang: UiLanguage }) {
  const l = local(lang),
    api = window.studyOptions,
    host = window.japaneseHost!;
  const [options, set] = useState(api.read),
    [voices, update] = useState<SpeechSynthesisVoice[]>([]),
    [message, notify] = useState("");
  useEffect(() => {
    const refresh = () =>
      update(
        window.speechSynthesis
          ?.getVoices()
          .filter((v) => v.lang.startsWith("ja")) ?? [],
      );
    refresh();
    window.speechSynthesis?.addEventListener("voiceschanged", refresh);
    return () =>
      window.speechSynthesis?.removeEventListener("voiceschanged", refresh);
  }, []);
  async function save(p: Partial<Options>) {
    try {
      await api.save(p);
      set(api.read());
    } catch (e) {
      failure(e);
    }
  }
  async function backup() {
    try {
      const data = await host.backup();
      const a = document.createElement("a");
      a.download = "THIEPN-" + new Date().toISOString().slice(0, 10) + ".json";
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(data)], { type: "application/json" }),
      );
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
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
      <label>
        {l("Appearance|화면 모드|Darstellung")}
        <select
          value={options.theme}
          onChange={(e) => save({ theme: e.target.value })}
        >
          <option value="light">{l("Light|라이트|Hell")}</option>
          <option value="dark">{l("Dark|다크|Dunkel")}</option>
          <option value="system">{l("System|시스템|System")}</option>
        </select>
      </label>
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
        {l("Japanese voice|일본어 음성|Japanische Stimme")}
        <select
          value={options.voiceURI}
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
      {voices.length ? (
        <div>
          <button onClick={api.play}>▶ 日本語</button>
          <button onClick={api.stop}>■ {l("Stop|중지|Stopp")}</button>
        </div>
      ) : (
        <p>
          {l(
            "Japanese voice unavailable|일본어 음성 없음|Keine japanische Stimme verfügbar",
          )}
        </p>
      )}
      <Offline lang={lang} />
      <h2>{l("Data and backup|데이터 및 백업|Daten und Sicherung")}</h2>
      <button onClick={backup}>
        {l(
          "Export complete backup|전체 백업 내보내기|Vollständige Sicherung exportieren",
        )}
      </button>
      <label>
        {l("Import backup|백업 가져오기|Sicherung importieren")}
        <input
          type="file"
          accept=".json"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try {
              if(f.size>256*1024*1024)throw Error(l("File exceeds 256 MiB|파일 크기가 256 MiB를 초과합니다|Datei über 256 MiB"));
              const raw=await f.text();
              const preview=await host.ingest(raw,true);
              if(!window.confirm(preview+"\n"+l("Import this backup?|이 백업을 가져올까요?|Diese Sicherung importieren?")))return;
              const result=await host.ingest(raw);
              notify(result==="Import complete"?l("Imported. Reload to continue.|가져왔습니다. 새로고침하세요.|Importiert. Bitte neu laden."):result);
            } catch (err) {
              notify(String(err));
            }
          }}
        />
      </label>
      <p role="status">{message}</p>
      <h2>
        {l(
          "Learning, review and accessibility|학습, 복습 및 접근성|Lernen, Wiederholung und Barrierefreiheit",
        )}
      </h2>
    </div>
  );
}
