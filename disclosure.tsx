import { useLayoutEffect, useSyncExternalStore } from "react";
type Attempt = {
  id: string;
  target: string;
  related?: string[];
  answers: string[];
  ability: string;
};
const pending = new Map<string, Attempt>();
const changed = "thiepn:disclosure";
const key = (id: string) => "thiepn:aid:1:" + id;
const memory = new Set<string>();
function disclosed(id: string) {
  if (memory.has(id)) return true;
  try {
    return !!localStorage.getItem(key(id));
  } catch {
    return true;
  }
}
function subscribe(fn: () => void) {
  window.addEventListener(changed, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(changed, fn);
    window.removeEventListener("storage", fn);
  };
}
const norm = (s: string) => s.normalize("NFKC").toLowerCase().trim();
export function matches(a: Attempt, target: string, text: string) {
  const t = norm(text);
  return (
    (!!a.target && (target === a.target || a.related?.includes(target)) && !!t) ||
    a.answers.some((raw) => {
      const v = norm(raw);
      if (!v) return false;
      if (v.length < 2) return t === v;
      return /[ぁ-ヿ一-龯]/.test(v)
        ? t.includes(v)
        : t.split(/[,;·|\n]/).some((s) => s.trim() === v);
    })
  );
}
function inspect() {
  if (!pending.size) return;
  for (const el of document.querySelectorAll<HTMLElement>(
    "dialog[open] .match-line,dialog[open] .reference,[data-reference-detail]",
  )) {
    if (!el.getClientRects().length) continue;
    const target = el.dataset.referenceId || "";
    const text = el.innerText;
    for (const a of pending.values()) {
      if (disclosed(a.id) || !matches(a, target, text)) continue;
      memory.add(a.id);
      try {
        localStorage.setItem(
          key(a.id),
          JSON.stringify({
            at: Date.now(),
            source: "reference",
            ability: a.ability,
          }),
        );
      } catch {}
      window.dispatchEvent(new Event(changed));
    }
  }
}
let observer: MutationObserver | undefined;
export function useDisclosure(
  target: string,
  ability: string,
  revision: string | number,
  answers: string[],
  related: string[] = [],
) {
  const id = JSON.stringify([target, ability, revision]);
  const seen = useSyncExternalStore(subscribe, () => disclosed(id));
  useLayoutEffect(() => {
    if (!target) return;
    pending.set(id, { target, ability, id, answers, related });
    if (!observer) {
      observer = new MutationObserver(inspect);
      observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["open"],
      });
    }
    inspect();
    // Keep paused questions eligible for disclosures. Discard superseded revisions.
    for (const [k, a] of pending)
      if (k !== id && a.target === target && a.ability === ability)
        pending.delete(k);
  }, [id, JSON.stringify(answers),JSON.stringify(related)]);
  return { seen, check: () => disclosed(id), finish: () => pending.delete(id) };
}
export function AssistanceNotice() {
  const lang = document.documentElement.lang;
  return (
    <p role="status" className="aid-notice">
      {lang === "ko"
        ? "정답을 확인했습니다. 독립 회상으로 기록되지 않습니다."
        : lang === "de"
          ? "Antwort angezeigt. Dieser Versuch zählt als unterstützt."
          : "Answer shown. This attempt counts as assisted."}
    </p>
  );
}
