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
  (links ??= fetch("/connections.json")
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
    <article className="reference" data-testid="reference">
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
          <p lang="ja">{word.primaryReading}</p>
          <button onClick={save} disabled={saved || saving}>
            {saved
              ? l("Saved", "저장됨", "Gespeichert")
              : l("Save word", "단어 저장", "Wort speichern")}
          </button>
          {language !== "hidden" && (
            <ol>
              {word.senses.map((s) => (
                <li key={s.index}>
                  {language === "ko" && s.ko?.length
                    ? "KO · " + s.ko.join(", ")
                    : "EN · " + s.en.join(", ")}
                </li>
              ))}
            </ol>
          )}
          {[...(word.examples ?? []), ...(word.collocations ?? [])]
            .slice(0, 6)
            .map((x, i) => (
              <p key={i}>
                <b lang="ja">{x.ja}</b>{" "}
                {language === "hidden"
                  ? ""
                  : language === "ko" && x.ko
                    ? x.ko
                    : x.en}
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
