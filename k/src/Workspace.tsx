import React, { useEffect, useRef, useState } from "react";
import {shortcutForPath} from "../../studyShortcuts";
import {
  AlertCircle,
  BookOpen,
  Compass,
  Gamepad2,
  Home,
  Minimize2,
  Search,
  Settings,
  WifiOff,
  X,
} from "lucide-react";
import {
  KotobaProvider,
  useKotoba,
  type NavTab,
} from "./context/KotobaContext";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import { OnboardingView } from "./components/OnboardingView";
import { WordDetailModal } from "./components/WordDetailModal";
import { KanjiDetailModal } from "./components/KanjiDetailModal";
import { CommandPalette } from "./components/qol/CommandPalette";
import { KeyboardShortcutsModal } from "./components/qol/KeyboardShortcutsModal";
import { RecentLookupsDrawer } from "./components/qol/RecentLookupsDrawer";
import { HighlightPeekPopover } from "./components/qol/HighlightPeekPopover";
import { QuickDisplayPopover } from "./components/qol/QuickDisplayPopover";
import { StudySessionView } from "./views/StudySessionView";
import { TodayView } from "./views/TodayView";
import { AcademyView } from "./views/AcademyView";
import { DictionaryView } from "./views/DictionaryView";
import { ImmersionView } from "./views/ImmersionView";
import { PracticeView } from "./views/PracticeView";
import { SettingsView } from "./views/SettingsView";

export const KotobaWorkspace = ({
  path = location.pathname + location.search,
}: {
  path?: string;
}) => {
  const {
    ready,
    loadError,
    storageError,
    clearStorageError,
    preferences,
    t,
    activeTab,
    setActiveTab,
    activeStudy,
    plan,
    zenMode,
    setZenMode,
  } = useKotoba();

  useEffect(() => {
    if (new URLSearchParams(location.search).get("module") === "kotoba")
      history.replaceState({ ...history.state, wordTab: activeTab }, "");
  }, [activeTab]);
  const routeVisit = useRef({ path, count: 0 });
  if (routeVisit.current.path !== path) routeVisit.current = { path, count: routeVisit.current.count + 1 };
  const isOnline = useOnlineStatus();
  const isKo = preferences.uiLanguage === "ko";
  const totalDue = plan.dueVocabTargets.length + plan.dueKanjiTargets.length;

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [displayOpen, setDisplayOpen] = useState(false);
  const chordRef = useRef<{ key: string; at: number } | null>(null);

  // Global keyboard shortcuts router (Cmd/Ctrl+K, /, ?, Esc, chorded g + t/a/d/i/p/s)
  useEffect(() => {
    if (!ready || !preferences.onboardingCompleted) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.defaultPrevented || document.querySelector("dialog[open]")) return;

      // Cmd/Ctrl + K always toggles Command Palette (except during active study if desired; allow everywhere except when dialog blocks)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setDisplayOpen(false);
        setShortcutsOpen(false);
        setHistoryOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        if (paletteOpen) {
          e.preventDefault();
          setPaletteOpen(false);
          return;
        }
        if (shortcutsOpen) {
          e.preventDefault();
          setShortcutsOpen(false);
          return;
        }
        if (historyOpen) {
          e.preventDefault();
          setHistoryOpen(false);
          return;
        }
        if (displayOpen) {
          e.preventDefault();
          setDisplayOpen(false);
          return;
        }
        if (zenMode) {
          e.preventDefault();
          setZenMode(false);
          return;
        }
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const inEditable = Boolean(
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable),
      );
      if (inEditable) return;

      // Allow '?' to open Shortcuts guide anywhere outside editable inputs
      if (e.key === "?" && !paletteOpen) {
        e.preventDefault();
        setDisplayOpen(false);
        setHistoryOpen(false);
        setShortcutsOpen((prev) => !prev);
        return;
      }

      // Skip workspace navigation chords if inside an active recall study session or open overlay
      if (activeStudy || paletteOpen || shortcutsOpen || historyOpen) return;

      if (e.key === "/") {
        e.preventDefault();
        setDisplayOpen(false);
        setPaletteOpen(true);
        return;
      }

      const lower = e.key.toLowerCase();
      const now = Date.now();
      if (
        chordRef.current &&
        chordRef.current.key === "g" &&
        now - chordRef.current.at <= 900
      ) {
        const chordMap: Record<string, NavTab> = {
          t: "today",
          a: "academy",
          d: "dictionary",
          i: "immersion",
          p: "practice",
          s: "settings",
        };
        if (chordMap[lower]) {
          e.preventDefault();
          setActiveTab(chordMap[lower]);
          chordRef.current = null;
          return;
        }
      }

      if (lower === "g" && !e.shiftKey) {
        chordRef.current = { key: "g", at: now };
      } else {
        chordRef.current = null;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    ready,
    preferences.onboardingCompleted,
    activeStudy,
    paletteOpen,
    shortcutsOpen,
    historyOpen,
    displayOpen,
    zenMode,
    setZenMode,
    setActiveTab,
  ]);

  const remembered = useRef(new Map<string, React.ReactNode>());
  const studyOrigin = useRef(path);
  if (!activeStudy) studyOrigin.current = path;
  if (!ready) {
    const lang=document.documentElement.lang;
    const localized=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]||s.split("|")[0];
    const title=shortcutForPath(path)?.title??"Vocabulary & kanji|어휘와 한자|Wortschatz & Kanji";
    return <main className="jp-page r142-word-loading" aria-busy="true">
      <h1>{localized(title)}</h1>
      <div className="r142-loading-card">
        <progress className="route-progress" aria-hidden="true"/>
        <span className="r142-loading-spinner" aria-hidden="true"/>
        <p role="status">{localized("Loading learning material…|학습 자료 불러오는 중…|Lernmaterial wird geladen…")}</p>
        <div className="r142-loading-lines" aria-hidden="true"><i/><i/><i/></div>
      </div>
    </main>;
  }
  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F8F6] p-6 dark:bg-[#111318]">
        <div className="max-w-md rounded-2xl border border-[#C83E2B]/40 bg-white p-6 text-center dark:bg-[#1A1D24]">
          <AlertCircle
            className="mx-auto h-8 w-8 text-[#C83E2B]"
            aria-hidden="true"
          />
          <h1 className="mt-3 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            Unable to load learning material
          </h1>
          <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {loadError}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-[#C83E2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#AE3120]"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  const studying = activeStudy && studyOrigin.current === path;
  const routeKey = activeTab + ":" + path;
  const views = remembered.current;
  if (!views.has(routeKey)) {
    if (views.size >= 6) views.delete(views.keys().next().value!);
    views.set(
      routeKey,
      activeTab === "today" ? (
        <TodayView />
      ) : activeTab === "academy" ? (
        <AcademyView key={path} path={path} />
      ) : activeTab === "dictionary" ? (
        <DictionaryView path={path} visit={routeVisit.current.count} />
      ) : activeTab === "immersion" ? (
        <ImmersionView />
      ) : activeTab === "practice" ? (
        <PracticeView />
      ) : (
        <SettingsView />
      ),
    );
  }
  return (
    <div className="activity-content">
      {storageError && (
        <button role="alert" onClick={clearStorageError}>
          {String(storageError)}
        </button>
      )}
      {activeStudy && (
        <React.Activity mode={studying ? "visible" : "hidden"}>
          <StudySessionView />
        </React.Activity>
      )}
      {activeStudy && !studying && (
        <button
          className="jp-primary"
          onClick={() => window.japaneseNavigate(studyOrigin.current)}
        >
          {t.today.resumeSession}
        </button>
      )}
      {[...remembered.current.entries()].map(([key, view]) => (
        <React.Activity
          key={key}
          mode={!studying && key === routeKey ? "visible" : "hidden"}
        >
          <main
            className={
              zenMode
                ? "mx-auto w-full max-w-4xl py-10 pb-12"
                : "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-10"
            }
          >
            {key === routeKey && activeTab === "dictionary" ? <DictionaryView path={path} visit={routeVisit.current.count} /> : view}
          </main>
        </React.Activity>
      ))}
      {/* Shared Inspection Modals & QoL Overlays */}
      <WordDetailModal />
      <KanjiDetailModal />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenShortcuts={() => {
          setPaletteOpen(false);
          setShortcutsOpen(true);
        }}
        onOpenHistory={() => {
          setPaletteOpen(false);
          setHistoryOpen(true);
        }}
      />
      <KeyboardShortcutsModal
        open={shortcutsOpen}
        isKo={isKo}
        onClose={() => setShortcutsOpen(false)}
      />
      <RecentLookupsDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
      />
      <HighlightPeekPopover />
    </div>
  );
};
