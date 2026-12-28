import "./session-polish.css";
import React, { useEffect, useState } from "react";
import { begin, progress, type Round } from "./round";
import { db, today, failure } from "./repository";
import type { UiLanguage } from "./t/src/convergence/sharedContract";
type Report = Awaited<
  ReturnType<NonNullable<Window["japaneseHost"]>["summary"]>
>;
const storageKey = "review-round-1";
// The Today screen uses the exact same native round state and target counters.
export async function launchDailyRound(report: Report, paths: string[]): Promise<boolean> {
  const d = await db;
  const tx = d.transaction("state", "readwrite");
  const saved = await tx.store.get(storageKey) as Round | undefined;
  const ongoing = saved?.date === today() ? progress(saved, report.all, report.rows) : null;
  let round = saved;
  let group = ongoing?.pending.length ? Math.min(...ongoing.pending) : undefined;
  if (group === undefined) {
    round = begin(report.rows, today(), [0,1,2,3,4]);
    if (!round.targets.length) { await tx.done; return false; }
    group = Math.min(...round.targets.map(t=>t.group));
    await tx.store.put(round,storageKey);
  }
  await tx.done;
  if (!round || !paths[group]) return false;
  const url=new URL(paths[group],location.href);
  url.searchParams.set("round",round.id);
  url.searchParams.set("batch",String(group));
  window.japaneseNavigate(url.href);
  return true;
}
export function RoundBar({
  report,
  lang,
  paths,
  labels,
}: {
  report: Report;
  lang: UiLanguage;
  paths: string[];
  labels: string[];
}) {
  const [round, set] = useState<Round | null>(),
    [filter, select] = useState([0, 1, 2, 3, 4]),
    [pending, busy] = useState(false);
  const l = (s: string) =>
    s.split("|")[lang === "ko" ? 1 : lang === "de" ? 2 : 0];
  const params = new URLSearchParams(location.search),
    atHome = !params.has("module"),
    id = params.get("round");
  useEffect(() => {
    let alive = true;
    db.then((d) => d.get("state", storageKey))
      .then((r) => {
        if (alive) set(r?.date === today() ? r : null);
      })
      .catch(failure);
    return () => {
      alive = false;
    };
  }, []);
  const state = round ? progress(round, report.all, report.rows) : null;
  const group = Number(params.get("batch")),
    left = state?.pending.length ?? 0;
  const transitioning=Boolean(round&&state&&id===round.id&&!atHome&&!state.pending.includes(group));
  const summary=Boolean(round&&state&&!left&&atHome&&params.get("summary")===round.id);
  function go(session: Round, i: number) {
    const u = new URL(paths[i], location.href);
    u.searchParams.set("round", session.id);
    u.searchParams.set("batch", String(i));
    window.japaneseNavigate(u.href);
  }
  async function advanceRound(){
    if(!round||!state||!transitioning)return;
    const path=location.href;
    try{await window.japaneseHost!.flush();if(location.href!==path)return;
      if(state.pending.length)go(round,Math.min(...state.pending));else window.japaneseNavigate("/?view=review&summary="+round.id);
    }catch(e){failure(e);}
  }
  useEffect(() => {
    if (
      !round ||
      !state ||
      id !== round.id ||
      atHome ||
      state.pending.includes(group)
    )
      return;
    const path = location.href;
    const timer = setTimeout(async () => {
      try {
        await window.japaneseHost!.flush();
        if (location.href !== path) return;
        if (state.pending.length) go(round, Math.min(...state.pending));
        else window.japaneseNavigate("/?view=review&summary=" + round.id);
      } catch (e) {
        failure(e);
      }
    }, 3200);
    return () => clearTimeout(timer);
  }, [round, id, atHome, group, left, state?.done]);
  async function start() {
    if (pending) return;
    busy(true);
    try {
      const next = begin(report.rows, today(), filter);
      if (!next.targets.length) return;
      const d = await db,
        tx = d.transaction("state", "readwrite");
      const current = await tx.store.get(storageKey);
      if (current?.date === today() && current.id !== round?.id)
        throw Error("Review changed in another tab. Reload to continue.");
      await tx.store.put(next, storageKey);
      await tx.done;
      set(next);
      go(next, Math.min(...next.targets.map((t) => t.group)));
    } catch (e) {
      failure(e);
    } finally {
      busy(false);
    }
  }
  if (
    round === undefined ||
    (!atHome && (!id || id !== round?.id)) ||
    (!round && !report.rows.length)
  )
    return null;
  return (
    <section className={summary?"round r138-round-summary":"round"} data-testid="round" data-round={round?.id}>
      {state && round && (
        <>
          <strong>
            {left
              ? l("Daily review|오늘의 복습|Tageswiederholung")+(id&&Number.isInteger(group)&&labels[group]?" · "+l(labels[group]):"")
              : l("Session summary|학습 요약|Zusammenfassung")}
          </strong>
          <progress
            max={round.targets.length}
            value={state.done}
            aria-label={l("Reviewed|복습 완료|Wiederholt")}
          />
          <span aria-live="polite">
            {state.done} / {round.targets.length} · {left}{" "}
            {l("remaining|남음|offen")}
            {state.skipped > 0 &&
              " · " + state.skipped + " " + l("deferred|보류|zurückgestellt")}
          </span>
          {!left && (
            <p>
              {state.completed
                .map((n, i) => (n ? l(labels[i]) + " " + n : ""))
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
          {left > 0 && atHome && (
            <button onClick={() => go(round, Math.min(...state.pending))}>
              {l("Resume daily review|복습 이어하기|Weiter wiederholen")}
            </button>
          )}
          {!atHome && (
            <button onClick={() => window.japaneseNavigate("/?view=review")}>
              {l("Pause|일시 정지|Pause")}
            </button>
          )}
          {transitioning&&<div className="r138-round-actions" role="status"><span>{left?l("Next:|다음:|Weiter:")+" "+l(labels[Math.min(...state.pending)]):l("Review batch finished|복습 묶음 완료|Wiederholungsrunde beendet")}</span><button type="button" onClick={()=>void advanceRound()}>{left?l("Continue now|지금 계속|Jetzt fortsetzen"):l("View summary|요약 보기|Zusammenfassung anzeigen")}</button></div>}
          {summary&&<div className="r138-round-actions"><button type="button" className="r138-round-primary" onClick={()=>window.japaneseNavigate("/")}>{l("Continue today’s plan|오늘 학습 계속|Tagesplan fortsetzen")}</button><button type="button" onClick={()=>window.japaneseNavigate("/?view=review")}>{l("Review overview|복습 개요|Wiederholungsübersicht")}</button></div>}
        </>
      )}
      {atHome && !left && report.rows.length > 0 && (
        <>
          <button
            data-testid="start-round"
            disabled={pending || !filter.length}
            onClick={start}
          >
            {l("Start daily review|오늘의 복습 시작|Tageswiederholung starten")}
          </button>
          <details>
            <summary>{l("Subjects|과목|Bereiche")}</summary>
            {labels.map((n, i) => (
              <label key={n}>
                <input
                  type="checkbox"
                  checked={filter.includes(i)}
                  onChange={() =>
                    select(
                      filter.includes(i)
                        ? filter.filter((v) => v !== i)
                        : [...filter, i],
                    )
                  }
                />
                {l(n)}
              </label>
            ))}
          </details>
        </>
      )}
    </section>
  );
}
