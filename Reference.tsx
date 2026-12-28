import {fetchReleaseData} from './releaseRecovery';
import { conjugateLexeme } from "./k/src/engine/deinflect";
import React, { useEffect, useState } from "react";
import { contentService } from "./k/src/services/contentLoader";
type Row = [string, string, string, string];
type Links = {
  grammar: Record<
    string,
    {
      form: string;
      en: string;
      ko: string;
      rule: string;
      ruleKo: string;
      examples: string[];
    }
  >;
  sentences: Record<string, { ja: string; grammar: string[] }>;
  readings: Record<string, string[]>;
};
let links: Promise<Links> | undefined;
const getLinks = () =>
  (links ??= fetchReleaseData("/connections.json")
    .then((r) => r.json())
    .catch((e) => {
      links = undefined;
      throw e;
    }));
const deckId = "study-reference";
export function Reference({
  row,
  lang,
  follow,
  back,
  ordinary,
}: {
  row: Row;
  lang: string;
  follow: (row: Row) => void;
  back: () => void;
  ordinary: () => Promise<Row[]>;
}) {
  const [kind, id, title, body] = row;
  const [data, show] = useState<Links>(),
    [rows, index] = useState<Row[]>([]),
    [error, fail] = useState(false),
    [saved, set] = useState(false),
    [saving, busy] = useState(false);
  const l = (en: string, ko: string, de: string) =>
    lang === "ko" ? ko : lang === "de" ? de : en;
  const repo = window.japaneseHost!.K;
  useEffect(() => {
    let alive = true;
    Promise.all([
      getLinks(),
      ordinary(),
      repo.loadFullState(),
      kind === "vocabulary" || kind === "note"
        ? window.japaneseLookup(id)
        : kind === "kanji"
          ? contentService.initCore()
          : null,
    ])
      .then(([links, list, state]) => {
        if (!alive) return;
        show(links);
        index(list);
        set(
          state.personalDecks.some(
            (d) => d.id === deckId && d.itemIds.includes(id),
          ),
        );
      })
      .catch(() => {
        if (alive) fail(true);
      });
    return () => {
      alive = false;
    };
  }, [id]);
  async function save() {
    busy(true);
    try {
      const state = await repo.loadFullState(),
        now = new Date().toISOString();
      const deck = state.personalDecks.find((d) => d.id === deckId) ?? {
        id: deckId,
        name: "THIEPN · 栞",
        createdAt: now,
        tags: [],
        itemIds: [] as string[],
      };
      if (!deck.itemIds.includes(id))
        await repo.savePersonalDeck({
          ...deck,
          itemIds: [...deck.itemIds, id],
          updatedAt: now,
        });
      await window.japaneseHost!.flush();
      set(true);
    } catch {
      fail(true);
    } finally {
      busy(false);
    }
  }
  const language = window.studyOptions.read().explanation;
  const word = data ? contentService.getAnyLexemeById(id) : null;
  const kanji = contentService.kanjiById.get(id);
  const grammar = data?.grammar[id];
  const pos = word?.senses.flatMap((s) => s.pos ?? []) ?? [];
  // A single regular class only. Honorifics and irregular paradigms need dedicated forms.
  const classes = new Set(pos.filter((p) => /^v[15]/.test(p)));
  const paradigm =
    word &&
    classes.size === 1 &&
    /^(v1|v5[ugkstnrbm])$/.test([...classes][0]) &&
    !["ある", "有る", "在る", "行く", "いく", "ゆく", "問う", "請う"].includes(
      word.primaryForm,
    )
      ? conjugateLexeme(word.primaryForm, word.primaryReading, pos)
      : null;
  const inflections =
    paradigm?.forms.filter((x) =>
      ["polite", "te", "past", "neg"].includes(x.key),
    ) ?? [];
  const sample =
    grammar?.examples
      .map((x) => data?.sentences[x]?.ja)
      .filter(Boolean)
      .join(" ") || title;
  const related = rows
    .filter(
      (r) => r[0] === "sentences" && r[2].includes(title) && title.length > 1,
    )
    .slice(0, 4);
  const patterns = new Set([
    ...(word?.grammarLinks ?? []),
    ...(data?.sentences[id]?.grammar ?? []),
    ...(data?.readings[id] ?? []),
    ...related.flatMap((r) => data?.sentences[r[1]]?.grammar ?? []),
  ]);
  const characters = rows
    .filter((r) => r[0] === "kanji" && sample.includes(r[2]) && r[1] !== id)
    .slice(0, 8);
  const words = rows
    .filter(
      (r) =>
        r[0] === "vocabulary" &&
        r[1] !== id &&
        r[2].length > 1 &&
        sample.includes(r[2]),
    )
    .slice(0, 6);
  const examples = grammar
    ? rows.filter((r) => grammar.examples.includes(r[1]))
    : related;
  const groups: [string, Row[]][] = [
    [l("Kanji", "한자", "Kanji"), characters],
    [l("Possible words", "어휘 후보", "Mögliche Wörter"), words],
    [
      l(
        "Grammar in related texts",
        "관련 지문의 문법",
        "Grammatik in verwandten Texten",
      ),
      rows.filter((r) => patterns.has(r[1]) && r[1] !== id).slice(0, 6),
    ],
    [l("Related sentences", "관련 문장", "Verwandte Sätze"), examples],
    [
      l("Further reading", "관련 읽기", "Weiterlesen"),
      rows
        .filter(
          (r) =>
            r[0] === "reading" &&
            r[1] !== id &&
            title.length > 1 &&
            r[3].includes(title),
        )
        .slice(0, 3),
    ],
  ];
  return (
    <article
      className="reference"
      data-testid="reference"
      data-reference-id={id}
    >
      <button onClick={back}>← {l("Back", "뒤로", "Zurück")}</button>
      <h2 lang="ja">{title}</h2>
      {error && (
        <p role="alert">
          {l(
            "Unable to load or save",
            "불러오거나 저장할 수 없습니다",
            "Laden oder Speichern fehlgeschlagen",
          )}
        </p>
      )}
      {!data && !error && <progress />}
      {word ? (
        <>
          <p lang="ja">{[word.primaryReading,...(word.readingAlternatives??[])].join(' / ')}</p>
          <button onClick={save} disabled={saved || saving}>
            {saved
              ? l("Saved", "저장됨", "Gespeichert")
              : l("Save word", "단어 저장", "Wort speichern")}
          </button>
          {language !== "hidden" && (
            <ol>
              {word.senses.slice().sort((a,b)=>Number(b.index===(word.instructionSense??0))-Number(a.index===(word.instructionSense??0))).map((s) => (
                <li key={s.index}>
                   {s.teachingForm && s.teachingForm+' · '}
                  {language === "ko" && s.koGradable && s.ko?.length
                    ? "KO · " + s.ko.join(", ")
                    : language==="de" && s.de ? "DE · "+s.de : "EN · " + s.en.join(", ")}
                  {language==="ko" && s.usageNoteKo && <p lang="ko">{s.usageNoteKo}</p>}
                </li>
              ))}
            </ol>
          )}
          {inflections.length > 0 && (
            <details>
              <summary>{l("Verb forms", "동사 활용", "Verbformen")}</summary>
              {inflections.map((f) => (
                <p key={f.key}>
                  {l(
                    f.labelEn,
                    f.labelKo,
                    (
                      {
                        polite: "Höflich",
                        te: "Te-Form",
                        past: "Vergangenheit",
                        neg: "Verneinung",
                      } as Record<string, string>
                    )[f.key],
                  )}
                  {" · "}
                  <span lang="ja">
                    {f.form}（{f.reading}）
                  </span>
                </p>
              ))}
            </details>
          )}
          {[...(word.examples ?? []).filter(e=>!e.referenceOnly && e.senseIndex===(word.instructionSense??0)), ...(word.collocations ?? [])]
            .slice(0, 6)
            .map((x, i) => (
              <p key={i}>
                <b lang="ja">{x.ja}</b>{" "}
                {language === "hidden"
                  ? ""
                  : language === "ko" && x.ko
                    ? x.ko
                    : language==='de' ? ('de' in x && typeof x.de==='string'?x.de:'EN · '+x.en) : x.en}
              </p>
            ))}
        </>
      ) : grammar ? (
        <p>
          {language === "hidden"
            ? ""
            : language === "ko"
              ? grammar.ko + " · " + grammar.ruleKo
              : "EN · " + grammar.en + " · " + grammar.rule}
        </p>
      ) : (
        <p>
          {language === "hidden" && kind !== "text" && kind !== "note"
            ? ""
            : body}
        </p>
      )}
      {kanji && (
        <p>
          {kanji.koreanHanjaTraditional} {kanji.koreanHangul}
        </p>
      )}
      {groups.map(
        ([label, group]) =>
          group.length > 0 && (
            <section key={label}>
              <h3>{label}</h3>
              {group.map((item) => (
                <button key={item[1]} lang="ja" onClick={() => follow(item)}>
                  {item[2]}
                </button>
              ))}
            </section>
          ),
      )}
    </article>
  );
}
