import { deinflect } from "./k/src/engine/deinflect";
import { toHiraganaStrict } from "./k/src/engine/normalize";

type Row = [string, string, string, string];
const normalized = new WeakMap<Row, [string, string, string]>();
const norm = (s: string) => s.normalize("NFKC").toLowerCase();
function fields(r: Row) {
  let f = normalized.get(r);
  if (!f) {
    const title = norm(r[2]),
      body = norm(r[3]);
    f = [title, body.split(" ", 1)[0], title + " " + body];
    normalized.set(r, f);
  }
  return f;
}

export function searchRank(query: string) {
  const q = norm(query.trim());
  const kana = /^[a-z]{2,}$/.test(q) ? toHiraganaStrict(q) : "";
  const lemmas = new Set(
    q.length <= 48 && /[ぁ-ん]/.test(q) ? deinflect(q).map((x) => x.lemma) : [],
  );
  const word = /^[\p{Script=Latin}]/u.test(q);
  return (r: Row) => {
    const [title, reading, text] = fields(r);
    if (title === q) return 1;
    if (r[0] === "vocabulary") {
      if (reading === q || (kana && reading === kana)) return 2;
      if (lemmas.has(title) || lemmas.has(reading)) return 3;
    }
    let i = text.indexOf(q);
    while (i >= 0) {
      if (!word || !i || !/[\p{Script=Latin}]/u.test(text[i - 1])) {
        if (word && !/[\p{Script=Latin}]/u.test(text[i + q.length] ?? ""))
          return 4;
        if (!word || title.startsWith(q)) return title.startsWith(q) ? 5 : 6;
      }
      i = text.indexOf(q, i + 1);
    }
    return 0;
  };
}
