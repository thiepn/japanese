import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Check,
  Home,
  Languages,
  MessageSquareText,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
} from 'lucide-react';
import { buildCompanionResumeUrl, getCompanionLinkProps } from '../data/ecosystem';
import type { Locale } from '../domain/types';
import { useApp } from '../context/AppContext';
import { t, tr } from '../i18n';

function formatCompactClock(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const LOCALE_OPTIONS: { code: Locale; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ko', short: '한국어', label: '한국어' },
  { code: 'de', short: 'DE', label: 'Deutsch' },
];

export const TopBar: React.FC = () => {
  const {
    state,
    route,
    setRoute,
    dueCount: kanaDue,
    audioCapabilities,
    dailyPlan,
    activeSession,
    studyTimer,
    toggleStudyTimer,
    openCommandPalette,
    updateSettings,
    startAdaptiveSession,
    startLessonSession,
    resumeSavedCheckpoint,
    logCompanionLaunch,
  } = useApp();

  const [outside, setOutside] = useState({count:0,path:''});
  useEffect(()=>{
    let generation=0;
    const refresh=async()=>{
      const check=++generation;
      const rows=await window.japaneseHost?.workload(audioCapabilities.hasJapaneseVoice);
      if(!rows || generation!==check)return;
      const extra=rows.filter(row=>row.sourceApp!=='foundations');
      const first=extra[0];
      setOutside({count:extra.length,path:first?.sourceApp==='kotoba'?'/?module=kotoba&section=review':'/?module=bunshou&section=review'});
    };
    void refresh();
    window.addEventListener('learner',refresh);
    window.addEventListener('focus',refresh);
    const timer=setInterval(refresh,60000);
    return ()=>{++generation;clearInterval(timer);window.removeEventListener('learner',refresh);window.removeEventListener('focus',refresh)};
  },[audioCapabilities.hasJapaneseVoice]);
  const dueCount=kanaDue+outside.count;
  const locale = state.settings.locale;
  const companionConfig = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(companionConfig.openMode);

  const kotobaUrl = buildCompanionResumeUrl('kotoba', companionConfig);
  const bunshouUrl = buildCompanionResumeUrl('bunshou', companionConfig);

  const isKanaActive = route === 'academy' || route === 'charts' || route === 'games';

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const [timerNowMs, setTimerNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!studyTimer.running) return;
    setTimerNowMs(Date.now());
    const id = window.setInterval(() => setTimerNowMs(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [studyTimer.running]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [langMenuOpen]);

  const elapsedMs =
    studyTimer.accumulatedMs +
    (studyTimer.running && studyTimer.startedAtMs
      ? Math.max(0, timerNowMs - studyTimer.startedAtMs)
      : 0);
  const showLiveTimer = studyTimer.running || studyTimer.accumulatedMs > 0;

  const isDarkActive =
    state.settings.theme === 'dark' ||
    (state.settings.theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const currentLocaleShort =
    LOCALE_OPTIONS.find((opt) => opt.code === locale)?.short ?? 'EN';

  const timerTargetLabel =
    studyTimer.target === 'kana'
      ? 'Kana'
      : studyTimer.target === 'kotoba'
        ? 'Kotoba'
        : 'Bunshō';

  const timerAccentClass =
    studyTimer.target === 'kotoba'
      ? 'border-[#D14334]/30 bg-[#FEF2F2] text-[#D14334] hover:bg-[#FEE2E2] dark:border-[#F27B6D]/35 dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]'
      : studyTimer.target === 'bunshou'
        ? 'border-[#1F7A54]/30 bg-[#ECFDF5] text-[#1F7A54] hover:bg-[#D1FAE5] dark:border-[#4FD19B]/35 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]'
        : 'border-[#254E8A]/30 bg-[#EFF5FF] text-[#254E8A] hover:bg-[#DBEAFE] dark:border-[#6EA3F2]/35 dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]';

  const handlePrimaryCta = () => {
    if (state.activeCheckpoint && !activeSession) {
      resumeSavedCheckpoint();
      return;
    }
    if (!kanaDue && outside.count) return window.japaneseNavigate("/?view=review");
    if (dueCount > 0) {
      void startAdaptiveSession({ purpose: 'due_reviews' });
      return;
    }
    if (dailyPlan.primaryPurpose === 'lesson' && dailyPlan.recommendedNextLesson) {
      void startLessonSession(dailyPlan.recommendedNextLesson.id);
      return;
    }
    void startAdaptiveSession({ purpose: 'smart_daily' });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B0F17]/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-4 md:gap-2.5 lg:gap-5 lg:px-8">
        {/* Zone 1: Brand Wordmark with Clean Vermilion Kana Mark */}
        <button
          type="button"
          onClick={() => setRoute('hub')}
          aria-label={t(locale, 'app.name')}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] lg:gap-2.5 dark:focus-visible:ring-[#6EA3F2]"
        >
          <span
            aria-hidden="true"
            className="font-jp-serif flex h-8 w-8 items-center justify-center rounded-xl bg-[#D14334] text-[15px] font-bold text-white shadow-xs dark:bg-[#F27B6D] dark:text-[#0B0F17]"
          >
            あ
          </span>
          <span
            className={`${showLiveTimer ? 'hidden xl:inline' : 'inline'} font-display text-[15px] font-bold tracking-tight text-slate-900 lg:text-[17px] dark:text-slate-50`}
          >
            THIEPN<span className="hidden xl:inline"> Japanese</span>
          </span>
        </button>

        {/* Zone 2: 5 Primary Ecosystem & Workspace Links (Kana → Kotoba → Bunshō) */}
        <nav aria-label="Primary" className="flex items-center gap-2 overflow-x-auto lg:gap-4">
          <button
            type="button"
            onClick={() => setRoute('hub')}
            aria-current={route === 'hub' ? 'page' : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] lg:text-sm dark:focus-visible:ring-[#6EA3F2] ${
              route === 'hub'
                ? 'text-[#254E8A] dark:text-[#6EA3F2]'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Home className="h-3.5 w-3.5 shrink-0 opacity-85" />
            <span>{t(locale, 'nav.hub')}</span>
            {route === 'hub' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#254E8A] dark:bg-[#6EA3F2]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setRoute('academy')}
            aria-current={isKanaActive ? 'page' : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] lg:text-sm dark:focus-visible:ring-[#6EA3F2] ${
              isKanaActive
                ? 'text-[#254E8A] dark:text-[#6EA3F2]'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0 opacity-85" />
            <span>{t(locale, 'nav.kana')}</span>
            {isKanaActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#254E8A] dark:bg-[#6EA3F2]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setRoute('progress')}
            aria-current={route === 'progress' ? 'page' : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] lg:text-sm dark:focus-visible:ring-[#A78BFA] ${
              route === 'progress'
                ? 'text-[#6D28D9] dark:text-[#C4B5FD]'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5 shrink-0 opacity-85" />
            <span>{t(locale, 'nav.progress')}</span>
            {route === 'progress' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#6D28D9] dark:bg-[#A78BFA]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Global Compact Utilities + Primary Study Action */}
        <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
          {/* Live Focus Study Timer Indicator */}
          {showLiveTimer && (
            <button
              type="button"
              onClick={toggleStudyTimer}
              title={
                studyTimer.running
                  ? tr(
                      locale,
                      `${timerTargetLabel} timer running — click to pause`,
                      `${timerTargetLabel} 타이머 실행 중 — 눌러서 일시정지`,
                      `${timerTargetLabel}-Timer läuft — zum Pausieren klicken`
                    )
                  : tr(
                      locale,
                      `${timerTargetLabel} timer paused — click to resume`,
                      `${timerTargetLabel} 타이머 일시정지됨 — 눌러서 재개`,
                      `${timerTargetLabel}-Timer pausiert — zum Fortsetzen klicken`
                    )
              }
              aria-label={`${timerTargetLabel} ${formatCompactClock(elapsedMs)}`}
              className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-xl border px-2 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] lg:h-9 lg:gap-1.5 lg:px-2.5 dark:focus-visible:ring-[#6EA3F2] ${timerAccentClass}`}
            >
              {studyTimer.running ? (
                <Pause className="h-3 w-3 shrink-0" />
              ) : (
                <Play className="h-3 w-3 shrink-0" />
              )}
              <span className="hidden xl:inline">{timerTargetLabel}</span>
              <span className="font-mono">{formatCompactClock(elapsedMs)}</span>
            </button>
          )}

          {/* Global Quick Search (Cmd+K) Trigger */}
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={t(locale, 'hub.searchTrigger')}
            title={`${t(locale, 'common.search')} (⌘K / Ctrl+K)`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] lg:h-9 lg:w-9 xl:w-auto xl:px-2.5 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-[#1A2232] dark:hover:text-slate-100"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <kbd className="hidden font-mono text-[10px] font-semibold text-slate-400 xl:inline dark:text-slate-500">
              ⌘K
            </kbd>
          </button>

          {/* Global Theme Toggle */}
          <button
            type="button"
            onClick={() => void updateSettings({ theme: isDarkActive ? 'light' : 'dark' })}
            aria-label={
              isDarkActive
                ? tr(locale, 'Switch to light mode', '라이트 모드로 전환', 'Zum hellen Design wechseln')
                : tr(locale, 'Switch to dark mode', '다크 모드로 전환', 'Zum dunklen Design wechseln')
            }
            title={
              isDarkActive
                ? tr(locale, 'Light mode', '라이트 모드', 'Heller Modus')
                : tr(locale, 'Dark mode', '다크 모드', 'Dunkler Modus')
            }
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] lg:h-9 lg:w-9 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-[#1A2232] dark:hover:text-slate-100"
          >
            {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Single Primary CTA */}
          <button
            type="button"
            onClick={handlePrimaryCta}
            className="shrink-0 whitespace-nowrap rounded-xl bg-[#254E8A] px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1D3F73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] focus-visible:ring-offset-2 lg:px-4 lg:py-2 lg:text-sm dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6] dark:focus-visible:ring-offset-[#0B0F17] tabular-nums"
          >
            {dueCount > 0 ? `${t(locale, 'nav.reviewDue')} (${dueCount})` : t(locale, 'nav.studyNow')}
          </button>
        </div>
      </div>
    </header>
  );
};
