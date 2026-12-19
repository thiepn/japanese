import React, { useEffect, useState } from "react";
import type {
  LexicalLookupPort,
  UiLanguage,
} from "./t/src/convergence/sharedContract";
import { X } from "lucide-react";
type Result = Awaited<ReturnType<LexicalLookupPort["lookupSurface"]>>;
const excluded =
  "input,textarea,select,button,[contenteditable=true],[data-assessment],[data-lookup],rt";
export function Selection({ service }: { service: LexicalLookupPort }) {
  const [word, pick] = useState(""),
    [result, show] = useState<Result>();
  const lang = document.documentElement.lang as UiLanguage;
  const t = (en: string, ko: string, de: string) =>
    lang === "ko" ? ko : lang === "de" ? de : en;
  useEffect(() => {
    function read() {
      const selection = window.getSelection();
      if (!selection?.rangeCount || selection.isCollapsed) {
        pick("");
        return;
      }
      const range = selection.getRangeAt(0);
      const parent = range.commonAncestorContainer;
      const el = parent instanceof Element ? parent : parent.parentElement;
      if (
        !el?.closest("main") ||
        el.closest(excluded) ||
        Array.from(document.querySelectorAll("[data-assessment]")).some((e) =>
          range.intersectsNode(e),
        )
      )
        return pick("");
      const fragment = range.cloneContents();
      fragment.querySelectorAll("rt,rp").forEach((e) => e.remove());
      const q = fragment.textContent?.trim() ?? "";
      pick(q.length <= 48 && /[ぁ-ゟァ-ヿ一-龯々]/.test(q) ? q : "");
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") pick("");
      else if (e.shiftKey) read();
    }
    document.addEventListener("pointerup", read);
    document.addEventListener("keyup", key);
    return () => {
      document.removeEventListener("pointerup", read);
      document.removeEventListener("keyup", key);
    };
  }, []);
  useEffect(() => {
    show(undefined);
    if (!word) return;
    let active = true;
    const timer = setTimeout(() => {
      service
        .lookupSurface({ surface: word, preferredLanguage: lang })
        .then((r) => {
          if (active) show(r);
        })
        .catch(() => {
          if (active) show({ status: "unavailable" });
        });
    }, 160);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [word, lang, service]);
  if (!word) return null;
  const hits =
    result?.status === "found"
      ? result.value
      : result?.status === "ambiguous"
        ? result.candidates.flat()
        : [];
  return (
    <aside
      data-lookup=""
      className="jp-peek"
      aria-live="polite"
      onPointerUp={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.preventDefault()}
    >
      <div>
        <strong lang="ja">{word}</strong>
        <button
          aria-label={t("Close", "닫기", "Schließen")}
          onClick={() => pick("")}
        >
          <X size={18} />
        </button>
      </div>
      {!result ? (
        "…"
      ) : hits.length ? (
        <>
          <small>
            {t("Possible matches", "일치 후보", "Mögliche Treffer")}
          </small>
          {hits.slice(0, 4).map((h) => (
            <button
              key={h.lexemeId}
              onClick={() =>
                window.japaneseNavigate(
                  "/?module=kotoba&section=dictionary&entity=" +
                    encodeURIComponent(h.lexemeId),
                )
              }
            >
              <b lang="ja">
                {h.writtenForm} · {h.reading}
              </b>{" "}
              {h.glossLanguage?.toUpperCase()} {h.gloss}
            </button>
          ))}
        </>
      ) : (
        <p>
          {result.status === "unavailable"
            ? t(
                "Pack unavailable",
                "팩을 사용할 수 없음",
                "Paket nicht verfügbar",
              )
            : t(
                "Select a shorter expression",
                "짧은 표현을 선택하세요",
                "Kürzeren Ausdruck auswählen",
              )}
        </p>
      )}
      <button onClick={()=>window.dispatchEvent(new CustomEvent("find-study",{detail:word}))}>{t("Explore here","여기에서 살펴보기","Hier erkunden")}</button>
      <button
        onClick={() =>
          window.japaneseNavigate(
            "/?module=kotoba&section=dictionary&q=" + encodeURIComponent(word),
          )
        }
      >
        {t("Dictionary", "사전", "Wörterbuch")} →
      </button>
    </aside>
  );
}
