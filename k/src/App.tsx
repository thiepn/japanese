import React, { useEffect, useRef, useState } from 'react';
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
} from 'lucide-react';
import { KotobaProvider, useKotoba, type NavTab } from './context/KotobaContext';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { OnboardingView } from './components/OnboardingView';
import { WordDetailModal } from './components/WordDetailModal';
import { KanjiDetailModal } from './components/KanjiDetailModal';
import { CommandPalette } from './components/qol/CommandPalette';
import { KeyboardShortcutsModal } from './components/qol/KeyboardShortcutsModal';
import { RecentLookupsDrawer } from './components/qol/RecentLookupsDrawer';
import { HighlightPeekPopover } from './components/qol/HighlightPeekPopover';
import { QuickDisplayPopover } from './components/qol/QuickDisplayPopover';
import { StudySessionView } from './views/StudySessionView';
import { TodayView } from './views/TodayView';
import { AcademyView } from './views/AcademyView';
import { DictionaryView } from './views/DictionaryView';
import { ImmersionView } from './views/ImmersionView';
import { PracticeView } from './views/PracticeView';
import { SettingsView } from './views/SettingsView';

const KotobaShell: React.FC = () => {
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

  const isOnline = useOnlineStatus();
  const isKo = preferences.uiLanguage === 'ko';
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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDisplayOpen(false);
        setShortcutsOpen(false);
        setHistoryOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape') {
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
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)
      );
      if (inEditable) return;

      // Allow '?' to open Shortcuts guide anywhere outside editable inputs
      if (e.key === '?' && !paletteOpen) {
        e.preventDefault();
        setDisplayOpen(false);
        setHistoryOpen(false);
        setShortcutsOpen((prev) => !prev);
        return;
      }

      // Skip workspace navigation chords if inside an active recall study session or open overlay
      if (activeStudy || paletteOpen || shortcutsOpen || historyOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        setDisplayOpen(false);
        setPaletteOpen(true);
        return;
      }

      const lower = e.key.toLowerCase();
      const now = Date.now();
      if (chordRef.current && chordRef.current.key === 'g' && now - chordRef.current.at <= 900) {
        const chordMap: Record<string, NavTab> = {
          t: 'today',
          a: 'academy',
          d: 'dictionary',
          i: 'immersion',
          p: 'practice',
          s: 'settings',
        };
        if (chordMap[lower]) {
          e.preventDefault();
          setActiveTab(chordMap[lower]);
          chordRef.current = null;
          return;
        }
      }

      if (lower === 'g' && !e.shiftKey) {
        chordRef.current = { key: 'g', at: now };
      } else {
        chordRef.current = null;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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

  if (!ready) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9F8F6] px-4 text-[#1C1B19] dark:bg-[#111318] dark:text-[#F2F0EC]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C83E2B] font-jp text-lg font-bold text-white">
            言
          </div>
          <div>
            <p className="font-display text-xl font-semibold">Kotoba — 言葉</p>
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              Loading A1–C1 curriculum &amp; 2,136 Jōyō kanji...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F8F6] p-6 dark:bg-[#111318]">
        <div className="max-w-md rounded-2xl border border-[#C83E2B]/40 bg-white p-6 text-center dark:bg-[#1A1D24]">
          <AlertCircle className="mx-auto h-8 w-8 text-[#C83E2B]" aria-hidden="true" />
          <h1 className="mt-3 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            Unable to load Kotoba content packs
          </h1>
          <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{loadError}</p>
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

  if (!preferences.onboardingCompleted) {
    return <OnboardingView />;
  }

  if (activeStudy) {
    return (
      <div className="min-h-screen bg-[#F9F8F6] text-[#1C1B19] dark:bg-[#111318] dark:text-[#F2F0EC]">
        <StudySessionView />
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
        <RecentLookupsDrawer open={historyOpen} onClose={() => setHistoryOpen(false)} />
      </div>
    );
  }

  const navItems: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'today', label: t.nav.today, icon: Home },
    { id: 'academy', label: t.nav.academy, icon: BookOpen },
    { id: 'dictionary', label: t.nav.dictionary, icon: Search },
    { id: 'immersion', label: t.nav.immersion, icon: Compass },
    { id: 'practice', label: t.nav.practice, icon: Gamepad2 },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F8F6] text-[#1C1B19] dark:bg-[#111318] dark:text-[#F2F0EC]">
      {/* Strict 3-Zone Top Bar Contract (Hidden in Zen Focus Mode) */}
      {!zenMode && (
        <header className="sticky top-0 z-30 border-b border-[#E5E1D9] bg-[#F9F8F6]/95 backdrop-blur-md dark:border-[#2C313E] dark:bg-[#111318]/95">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            {/* Zone 1: Brand */}
            <button
              type="button"
              onClick={() => setActiveTab('today')}
              className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#C83E2B] font-jp text-sm font-bold text-white">
                言
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-[#1C1B19] dark:text-[#F2F0EC]">
                {t.brandName}
              </span>
              <span className="font-jp text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                {t.brandJp}
              </span>
            </button>

            {/* Zone 2: Desktop Primary Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 md:flex"
            >
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    data-testid={`nav-${item.id}`}
                    aria-current={active ? 'page' : undefined}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                        : 'text-[#5C5952] hover:bg-[#F2EFEA] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:bg-[#1A1D24] dark:hover:text-[#F2F0EC]'
                    }`}
                  >
                    {item.label}
                    {item.id === 'today' && totalDue > 0 && (
                      <span className="ml-1.5 font-mono-nums text-xs text-[#C83E2B] dark:text-[#E86F5B]">
                        ({totalDue})
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Quick Display Controls & Settings */}
            <div className="flex items-center gap-2 shrink-0">
              <QuickDisplayPopover
                open={displayOpen}
                onToggle={() => setDisplayOpen((o) => !o)}
                onClose={() => setDisplayOpen(false)}
                onOpenPalette={() => {
                  setDisplayOpen(false);
                  setPaletteOpen(true);
                }}
                onOpenShortcuts={() => {
                  setDisplayOpen(false);
                  setShortcutsOpen(true);
                }}
                onOpenHistory={() => {
                  setDisplayOpen(false);
                  setHistoryOpen(true);
                }}
              />
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                data-testid="nav-settings"
                aria-current={activeTab === 'settings' ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                    : 'border border-[#E5E1D9] bg-white text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC] dark:hover:bg-[#222630]'
                }`}
              >
                <Settings className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.nav.settings}</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Floating Minimal Zen Exit Control */}
      {zenMode && (
        <div className="fixed right-4 top-4 z-40">
          <button
            type="button"
            onClick={() => setZenMode(false)}
            data-testid="exit-zen-floating-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white/95 px-3 py-1.5 text-xs font-medium text-[#1C1B19] shadow-sm backdrop-blur hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24]/95 dark:text-[#F2F0EC]"
          >
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            {isKo ? '젠 모드 종료 (Esc)' : 'Exit Zen (Esc)'}
          </button>
        </div>
      )}

      {/* Honest Offline Banner */}
      {!isOnline && !zenMode && (
        <div
          role="status"
          className="border-b border-[#27496D]/20 bg-[#27496D]/10 px-4 py-2 text-center text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]"
        >
          <span className="inline-flex items-center gap-1.5">
            <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
            {t.common.offlineMode}
          </span>
        </div>
      )}

      {/* Storage Error Notice */}
      {storageError && (
        <div
          role="alert"
          className="border-b border-[#C83E2B]/30 bg-[#C83E2B]/10 px-4 py-2.5 text-xs text-[#C83E2B] dark:text-[#E86F5B]"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {storageError}
            </span>
            <button
              type="button"
              onClick={clearStorageError}
              aria-label={t.common.close}
              className="rounded p-1 hover:bg-[#C83E2B]/15"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <main
        className={`mx-auto w-full flex-1 px-4 sm:px-6 lg:px-8 ${
          zenMode ? 'max-w-4xl py-10 pb-12' : 'max-w-7xl py-6 pb-20 md:pb-10'
        }`}
      >
        {activeTab === 'today' && <TodayView />}
        {activeTab === 'academy' && <AcademyView />}
        {activeTab === 'dictionary' && <DictionaryView />}
        {activeTab === 'immersion' && <ImmersionView />}
        {activeTab === 'practice' && <PracticeView />}
        {activeTab === 'settings' && <SettingsView />}
      </main>

      {/* Compact Mobile Bottom Navigation (h-14 = 56px, hidden in Zen Mode) */}
      {!zenMode && (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-[#E5E1D9] bg-[#F9F8F6]/95 backdrop-blur-md dark:border-[#2C313E] dark:bg-[#111318]/95 md:hidden"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium ${
                  active
                    ? 'text-[#C83E2B] dark:text-[#E86F5B]'
                    : 'text-[#5C5952] dark:text-[#A4A9B4]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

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
      <RecentLookupsDrawer open={historyOpen} onClose={() => setHistoryOpen(false)} />
      <HighlightPeekPopover />
    </div>
  );
};

export default function App() {
  return (
    <KotobaProvider>
      <KotobaShell />
    </KotobaProvider>
  );
}
