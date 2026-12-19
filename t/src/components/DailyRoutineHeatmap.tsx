import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { buildCompanionResumeUrl, getCompanionLinkProps } from '../data/ecosystem';
import { toLocalDateKey } from '../engine/fsrsEngine';
import { useApp, type StudyTimerTarget } from '../context/AppContext';
import { t, tr } from '../i18n';
import { HanamaruStamp, SectionKanjiTag } from './JapaneseAccents';
import { ToriMascot } from './ToriMascot';

type HeatmapFilter = 'all' | 'kana' | 'kotoba' | 'bunshou';

function formatTimerClock(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface DaySummary {
  dateKey: string;
  label: string;
  kanaDone: boolean;
  kanaMinutes: number;
  kanaReviews: number;
  kotobaDone: boolean;
  kotobaMinutes: number;
  kotobaLaunched: boolean;
  bunshouDone: boolean;
  bunshouMinutes: number;
  bunshouLaunched: boolean;
}

function buildPastDateKeys(days: number, anchor: Date): string[] {
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(anchor);
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    keys.push(toLocalDateKey(d));
  }
  return keys;
}

export const DailyRoutineHeatmap: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const {
    state,
    navigateTo,
    updateDailyRoutine,
    logCompanionLaunch,
    startAdaptiveSession,
    studyTimer,
    setStudyTimerTarget,
    toggleStudyTimer,
    resetStudyTimer,
    logStudyTimerToRoutine,
  } = useApp();

  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);

  const todayKey = useMemo(() => toLocalDateKey(new Date()), [state.revision]);
  const [filter, setFilter] = useState<HeatmapFilter>('all');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [timerNowMs, setTimerNowMs] = useState<number>(() => Date.now());
  const [timerNotice, setTimerNotice] = useState<string | null>(null);
  const [stampedKey, setStampedKey] = useState<'kotoba' | 'bunshou' | null>(null);

  const gamificationOn = state.settings.gamificationEnabled;

  const triggerStamp = (key: 'kotoba' | 'bunshou') => {
    if (!gamificationOn || state.settings.reducedMotion) return;
    setStampedKey(null);
    window.requestAnimationFrame(() => {
      setStampedKey(key);
      window.setTimeout(() => {
        setStampedKey((cur) => (cur === key ? null : cur));
      }, 240);
    });
  };

  useEffect(() => {
    if (!studyTimer.running) return;
    setTimerNowMs(Date.now());
    const id = window.setInterval(() => setTimerNowMs(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [studyTimer.running]);

  const elapsedMs =
    studyTimer.accumulatedMs +
    (studyTimer.running && studyTimer.startedAtMs
      ? Math.max(0, timerNowMs - studyTimer.startedAtMs)
      : 0);

  const daysData = useMemo<DaySummary[]>(() => {
    const dateKeys = buildPastDateKeys(84, new Date());
    const kanaByDate: Record<string, { ms: number; sessions: number; reviews: number }> = {};

    for (const s of state.sessions) {
      const slot = kanaByDate[s.localDate] ?? { ms: 0, sessions: 0, reviews: 0 };
      slot.ms += s.activeMs;
      slot.sessions += 1;
      kanaByDate[s.localDate] = slot;
    }
    for (const ev of state.reviewEvents) {
      if (ev.undone) continue;
      const slot = kanaByDate[ev.localDate] ?? { ms: 0, sessions: 0, reviews: 0 };
      slot.reviews += 1;
      kanaByDate[ev.localDate] = slot;
    }

    return dateKeys.map((dateKey) => {
      const kana = kanaByDate[dateKey];
      const routine = state.dailyRoutineByDate[dateKey];
      const kanaMinutes = kana ? Math.max(kana.sessions > 0 || kana.reviews > 0 ? 1 : 0, Math.round(kana.ms / 60000)) : 0;
      const kanaDone = Boolean(kana && (kana.sessions > 0 || kana.reviews > 0));
      return {
        dateKey,
        label: dateKey,
        kanaDone,
        kanaMinutes,
        kanaReviews: kana?.reviews ?? 0,
        kotobaDone: Boolean(routine?.kotobaDone),
        kotobaMinutes: routine?.kotobaMinutes ?? 0,
        kotobaLaunched: Boolean(routine?.kotobaLastLaunchedAt),
        bunshouDone: Boolean(routine?.bunshouDone),
        bunshouMinutes: routine?.bunshouMinutes ?? 0,
        bunshouLaunched: Boolean(routine?.bunshouLastLaunchedAt),
      };
    });
  }, [state.sessions, state.reviewEvents, state.dailyRoutineByDate]);

  const todaySummary =
    daysData.find((d) => d.dateKey === todayKey) ?? daysData[daysData.length - 1];
  const selectedDay =
    daysData.find((d) => d.dateKey === selectedDateKey) ?? todaySummary;

  const isDayActive = (d: DaySummary, mode: HeatmapFilter) => {
    if (mode === 'kana') return d.kanaDone;
    if (mode === 'kotoba') return d.kotobaDone;
    if (mode === 'bunshou') return d.bunshouDone;
    return d.kanaDone || d.kotobaDone || d.bunshouDone;
  };

  const getIntensity = (d: DaySummary, mode: HeatmapFilter): 0 | 1 | 2 | 3 => {
    if (mode === 'kana') {
      if (!d.kanaDone) return 0;
      if (d.kanaMinutes >= 15 || d.kanaReviews >= 20) return 3;
      if (d.kanaMinutes >= 5 || d.kanaReviews >= 8) return 2;
      return 1;
    }
    if (mode === 'kotoba') {
      if (!d.kotobaDone) return 0;
      if (d.kotobaMinutes >= 30) return 3;
      if (d.kotobaMinutes >= 15) return 2;
      return 1;
    }
    if (mode === 'bunshou') {
      if (!d.bunshouDone) return 0;
      if (d.bunshouMinutes >= 30) return 3;
      if (d.bunshouMinutes >= 15) return 2;
      return 1;
    }
    const count = Number(d.kanaDone) + Number(d.kotobaDone) + Number(d.bunshouDone);
    if (count === 0) return 0;
    if (count === 1) return 1;
    if (count === 2) return 2;
    return 3;
  };

  const { activeDays84, currentStreak } = useMemo(() => {
    let active = 0;
    for (const d of daysData) {
      if (isDayActive(d, filter)) active += 1;
    }
    let streak = 0;
    for (let i = daysData.length - 1; i >= 0; i--) {
      if (isDayActive(daysData[i], filter)) {
        streak += 1;
      } else if (i === daysData.length - 1) {
        // Allow streak to continue from yesterday if user hasn't finished today yet
        continue;
      } else {
        break;
      }
    }
    return { activeDays84: active, currentStreak: streak };
  }, [daysData, filter]);

  const weeks = useMemo(() => {
    const cols: DaySummary[][] = [];
    for (let i = 0; i < daysData.length; i += 7) {
      cols.push(daysData.slice(i, i + 7));
    }
    return cols;
  }, [daysData]);

  const cellColorClass = (level: 0 | 1 | 2 | 3, mode: HeatmapFilter) => {
    if (level === 0) return 'bg-slate-100 dark:bg-slate-800';
    if (mode === 'kotoba') {
      return level === 1
        ? 'bg-[#D14334]/30 dark:bg-[#F27B6D]/30'
        : level === 2
          ? 'bg-[#D14334]/65 dark:bg-[#F27B6D]/65'
          : 'bg-[#D14334] dark:bg-[#F27B6D]';
    }
    if (mode === 'bunshou') {
      return level === 1
        ? 'bg-[#1F7A54]/30 dark:bg-[#4FD19B]/30'
        : level === 2
          ? 'bg-[#1F7A54]/65 dark:bg-[#4FD19B]/65'
          : 'bg-[#1F7A54] dark:bg-[#4FD19B]';
    }
    return level === 1
      ? 'bg-[#254E8A]/30 dark:bg-[#6EA3F2]/30'
      : level === 2
        ? 'bg-[#254E8A]/65 dark:bg-[#6EA3F2]/65'
        : 'bg-[#254E8A] dark:bg-[#6EA3F2]';
  };

  const todayTotalCount =
    Number(todaySummary.kotobaDone) + Number(todaySummary.bunshouDone) + Number(todaySummary.kanaDone);

  const kotobaOpenUrl = buildCompanionResumeUrl('kotoba', config);
  const bunshouOpenUrl = buildCompanionResumeUrl('bunshou', config);

  const handleLogTimer = async () => {
    const res = await logStudyTimerToRoutine();
    if (!res) return;
    const appLabel =
      res.target === 'kotoba' ? 'Kotoba' : res.target === 'bunshou' ? 'Bunshō' : 'Kana Academy';
    setTimerNotice(
      tr(
        locale,
        `+${res.minutes}m logged to ${appLabel}.`,
        `${appLabel}에 +${res.minutes}분 기록되었습니다.`,
        `+${res.minutes} Min. für ${appLabel} gespeichert.`
      )
    );
    window.setTimeout(() => setTimerNotice(null), 4000);
  };

  return (
    <section
      aria-labelledby={compact ? 'hub-today-routine-heading' : 'daily-routine-heading'}
      className={`app-card p-5 ${
        compact ? 'flex h-full flex-col justify-between' : 'sm:p-6'
      }`}
    >
      {compact ? (
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h2
                id="hub-today-routine-heading"
                className="font-display text-base font-bold text-slate-900 dark:text-slate-50"
              >
                {tr(locale, 'Today’s Routine', '오늘의 루틴', 'Heutige Routine')}
                <SectionKanjiTag kanji="日課" />
              </h2>
              {gamificationOn && todayTotalCount === 3 && (
                <HanamaruStamp
                  size="sm"
                  perfect
                  animate
                  label={tr(locale, 'All 3 goals complete!', '오늘 3개 루틴 모두 완료!', 'Alle 3 Ziele erledigt!')}
                />
              )}
            </div>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              <span>
                {todayTotalCount}/3 {tr(locale, 'done', '완료', 'erledigt')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3 w-3 text-[#D14334] dark:text-[#F27B6D]" />
                {currentStreak}
                {tr(locale, 'd streak', '일 연속', ' T. Serie')}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo({ route: 'progress', progressTab: 'analytics' })}
            className="text-xs font-semibold text-[#254E8A] hover:underline whitespace-nowrap shrink-0 dark:text-[#6EA3F2]"
          >
            {tr(locale, '12-Week History →', '12주 기록 →', '12-Wochen-Verlauf →')}
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <h2
              id="daily-routine-heading"
              className="font-display text-lg font-bold text-slate-900 dark:text-slate-50"
            >
              {tr(
                locale,
                'Daily Routine & 12-Week Activity',
                '오늘의 루틴 & 12주 활동',
                'Tägliche Routine & 12-Wochen-Aktivität'
              )}
              <SectionKanjiTag kanji="日課" />
            </h2>
            {gamificationOn && todayTotalCount === 3 && (
              <HanamaruStamp
                size="sm"
                perfect
                animate
                label={tr(locale, 'All 3 goals complete!', '오늘 3개 루틴 모두 완료!', 'Alle 3 Ziele erledigt!')}
              />
            )}
          </div>

          <div className="flex items-center gap-5 text-xs tabular-nums">
            <div>
              <span className="text-slate-500 dark:text-slate-400">
                {tr(locale, 'Today', '오늘', 'Heute')}
              </span>
              <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-50">
                {todayTotalCount}/3
              </p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Flame className="h-3.5 w-3.5 text-[#D14334] dark:text-[#F27B6D]" />
                {tr(locale, 'Streak', '연속', 'Serie')}
              </span>
              <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-50">
                {currentStreak}
                <span className="ml-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                  {tr(locale, 'd', '일', 'T.')}
                </span>
              </p>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">
                {tr(locale, '84 Days', '84일', '84 Tage')}
              </span>
              <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-50">
                {activeDays84}
                <span className="ml-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                  /84
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Split: Today's 3-App Checklist (+ 84-Day Activity Heatmap only in full Progress mode) */}
      <div
        className={
          compact
            ? 'mt-4 flex flex-1 flex-col justify-between gap-3'
            : 'mt-5 grid gap-6 lg:grid-cols-[1fr_1.15fr]'
        }
      >
        {/* Left: Today's 3-Pillar Routine Checklist (Kana → Kotoba → Bunshō) */}
        <div className={compact ? 'flex flex-1 flex-col justify-between gap-2' : 'space-y-2'}>
          {/* 1 · Kana Academy Row (Auto-tracked) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50/90 px-3.5 py-2.5 dark:bg-[#1A2232]/75">
            <div className="flex items-center gap-3 min-w-0">
              {todaySummary.kanaDone ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#254E8A] dark:text-[#6EA3F2]" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                    Kana
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {todaySummary.kanaDone
                      ? `${todaySummary.kanaMinutes} ${tr(locale, 'min', '분', 'Min.')} · ${todaySummary.kanaReviews} ${tr(locale, 'reviews', '복습', 'Wdh.')}`
                      : tr(locale, 'Auto-tracked', '자동 기록', 'Automatisch')}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void startAdaptiveSession({ purpose: 'smart_daily' })}
              className="inline-flex items-center gap-1 rounded-xl bg-[#EFF5FF] px-2.5 py-1.5 text-[11px] font-semibold text-[#254E8A] hover:bg-[#254E8A] hover:text-white dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2] dark:hover:text-[#0B0F17] transition-colors whitespace-nowrap"
            >
              {tr(locale, 'Quick Drill', '빠른 연습', 'Kurzübung')}
            </button>
          </div>

          {/* 2 · Kotoba Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50/90 px-3.5 py-2.5 dark:bg-[#1A2232]/75">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  const nextDone = !todaySummary.kotobaDone;
                  if (nextDone) triggerStamp('kotoba');
                  void updateDailyRoutine(todayKey, {
                    kotobaDone: nextDone,
                    kotobaMinutes:
                      nextDone && todaySummary.kotobaMinutes === 0
                        ? 15
                        : todaySummary.kotobaMinutes,
                  });
                }}
                aria-label={tr(locale, 'Toggle Kotoba studied today', 'Kotoba 오늘 학습 완료 토글', 'Kotoba für heute umschalten')}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  stampedKey === 'kotoba' ? 'jp-stamp-pop' : ''
                } ${
                  todaySummary.kotobaDone
                    ? 'border-[#D14334] bg-[#D14334] text-white dark:border-[#F27B6D] dark:bg-[#F27B6D] dark:text-[#0B0F17]'
                    : 'border-slate-300 bg-white text-transparent hover:border-[#D14334] dark:border-slate-600 dark:bg-[#131924]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                    Kotoba
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {todaySummary.kotobaMinutes > 0
                      ? `${todaySummary.kotobaMinutes} ${tr(locale, 'min', '분', 'Min.')}`
                      : todaySummary.kotobaLaunched
                        ? tr(locale, 'Opened today', '오늘 방문', 'Heute geöffnet')
                        : tr(locale, 'Vocab & Kanji', '어휘 · 한자', 'Vokabeln & Kanji')}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  triggerStamp('kotoba');
                  void updateDailyRoutine(todayKey, {
                    kotobaDone: true,
                    kotobaMinutes: todaySummary.kotobaMinutes + 15,
                  });
                }}
                className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600 hover:border-[#D14334] hover:text-[#D14334] dark:border-slate-700 dark:bg-[#131924] dark:text-slate-300 dark:hover:text-[#F27B6D] tabular-nums"
              >
                <Plus className="h-3 w-3" />
                15m
              </button>
              {todaySummary.kotobaMinutes > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    void updateDailyRoutine(todayKey, { kotobaDone: false, kotobaMinutes: 0 })
                  }
                  className="rounded-lg px-1.5 py-1 text-[11px] text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
                >
                  {tr(locale, 'Clear', '지우기', 'Leeren')}
                </button>
              )}
              <a
                href={kotobaOpenUrl}
                {...linkProps}
                onClick={() => void logCompanionLaunch('kotoba', config.lastKotobaSection)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#FEF2F2] px-2.5 py-1.5 text-[11px] font-semibold text-[#D14334] hover:bg-[#D14334] hover:text-white dark:bg-[#F27B6D]/15 dark:text-[#F27B6D] dark:hover:bg-[#F27B6D] dark:hover:text-[#0B0F17] transition-colors whitespace-nowrap"
              >
                {tr(locale, 'Open', '열기', 'Öffnen')}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* 3 · Bunshō Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50/90 px-3.5 py-2.5 dark:bg-[#1A2232]/75">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  const nextDone = !todaySummary.bunshouDone;
                  if (nextDone) triggerStamp('bunshou');
                  void updateDailyRoutine(todayKey, {
                    bunshouDone: nextDone,
                    bunshouMinutes:
                      nextDone && todaySummary.bunshouMinutes === 0
                        ? 15
                        : todaySummary.bunshouMinutes,
                  });
                }}
                aria-label={tr(locale, 'Toggle Bunshō studied today', 'Bunshō 오늘 학습 완료 토글', 'Bunshō für heute umschalten')}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  stampedKey === 'bunshou' ? 'jp-stamp-pop' : ''
                } ${
                  todaySummary.bunshouDone
                    ? 'border-[#1F7A54] bg-[#1F7A54] text-white dark:border-[#4FD19B] dark:bg-[#4FD19B] dark:text-[#0B0F17]'
                    : 'border-slate-300 bg-white text-transparent hover:border-[#1F7A54] dark:border-slate-600 dark:bg-[#131924]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                    Bunshō
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {todaySummary.bunshouMinutes > 0
                      ? `${todaySummary.bunshouMinutes} ${tr(locale, 'min', '분', 'Min.')}`
                      : todaySummary.bunshouLaunched
                        ? tr(locale, 'Opened today', '오늘 방문', 'Heute geöffnet')
                        : tr(locale, 'Grammar & Sentences', '문법 · 문장', 'Grammatik & Sätze')}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  triggerStamp('bunshou');
                  void updateDailyRoutine(todayKey, {
                    bunshouDone: true,
                    bunshouMinutes: todaySummary.bunshouMinutes + 15,
                  });
                }}
                className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600 hover:border-[#1F7A54] hover:text-[#1F7A54] dark:border-slate-700 dark:bg-[#131924] dark:text-slate-300 dark:hover:text-[#4FD19B] tabular-nums"
              >
                <Plus className="h-3 w-3" />
                15m
              </button>
              {todaySummary.bunshouMinutes > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    void updateDailyRoutine(todayKey, { bunshouDone: false, bunshouMinutes: 0 })
                  }
                  className="rounded-lg px-1.5 py-1 text-[11px] text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
                >
                  {tr(locale, 'Clear', '지우기', 'Leeren')}
                </button>
              )}
              <a
                href={bunshouOpenUrl}
                {...linkProps}
                onClick={() => void logCompanionLaunch('bunshou', config.lastBunshouSection)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#ECFDF5] px-2.5 py-1.5 text-[11px] font-semibold text-[#1F7A54] hover:bg-[#1F7A54] hover:text-white dark:bg-[#4FD19B]/15 dark:text-[#4FD19B] dark:hover:bg-[#4FD19B] dark:hover:text-[#0B0F17] transition-colors whitespace-nowrap"
              >
                {tr(locale, 'Open', '열기', 'Öffnen')}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* 3/3 Daily Routine Celebration Banner with Tori Japanese Cheer */}
          {gamificationOn && todayTotalCount === 3 && state.settings.mascotMode !== 'disabled' && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#D14334]/20 bg-[#FEF2F2]/60 px-3 py-2 dark:border-[#F27B6D]/25 dark:bg-[#F27B6D]/10">
              <ToriMascot
                mode={state.settings.mascotMode}
                reducedMotion={state.settings.reducedMotion}
                mood="celebrating"
                size="xs"
                cheerJa="おつかれさま！"
                cheerSub={tr(locale, 'All 3 done today', '오늘 3가지 모두 완료', 'Alle 3 heute geschafft')}
              />
            </div>
          )}

          {/* Built-In Focus Study Timer Strip (Kana → Kotoba → Bunshō) */}
          <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-3 dark:border-slate-800 dark:bg-[#0B0F17]/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {t(locale, 'timer.title')}
                </span>
              </div>

              <div className="inline-flex rounded-xl bg-slate-100 p-0.5 dark:bg-[#1A2232]">
                {(
                  [
                    { id: 'kana', label: 'Kana' },
                    { id: 'kotoba', label: 'Kotoba' },
                    { id: 'bunshou', label: 'Bunshō' },
                  ] as { id: StudyTimerTarget; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStudyTimerTarget(item.id)}
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                      studyTimer.target === item.id
                        ? item.id === 'kana'
                          ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                          : item.id === 'kotoba'
                            ? 'bg-[#D14334] text-white dark:bg-[#F27B6D] dark:text-[#0B0F17]'
                            : 'bg-[#1F7A54] text-white dark:bg-[#4FD19B] dark:text-[#0B0F17]'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <span
                aria-live="off"
                className="font-mono text-xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-slate-50"
              >
                {formatTimerClock(elapsedMs)}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleStudyTimer}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#254E8A] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                >
                  {studyTimer.running ? (
                    <>
                      <Pause className="h-3 w-3" />
                      <span>{tr(locale, 'Pause', '일시정지', 'Pause')}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" />
                      <span>{tr(locale, 'Start', '시작', 'Start')}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={elapsedMs < 1000}
                  onClick={() => void handleLogTimer()}
                  className="rounded-xl bg-[#ECFDF5] px-2.5 py-1.5 text-[11px] font-semibold text-[#1F7A54] transition-colors hover:bg-[#1F7A54] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B] dark:hover:bg-[#4FD19B] dark:hover:text-[#0B0F17]"
                >
                  {t(locale, 'timer.logSession')}
                </button>

                <button
                  type="button"
                  disabled={elapsedMs === 0 && !studyTimer.running}
                  onClick={resetStudyTimer}
                  aria-label={t(locale, 'common.reset')}
                  className="rounded-xl border border-slate-200 p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-35 dark:border-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {timerNotice && (
              <p className="mt-2 text-[11px] font-medium text-[#1F7A54] dark:text-[#4FD19B]">
                {timerNotice}
              </p>
            )}
          </div>
        </div>

        {/* Right: 12-Week (84-Day) Cross-App Heatmap — shown in Progress full view */}
        {!compact && (
          <div className="flex flex-col justify-between rounded-xl bg-slate-50/90 p-4 dark:bg-[#1A2232]/75">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-0.5 rounded-xl bg-slate-200/70 p-0.5 dark:bg-[#131924]">
                {(
                  [
                    { id: 'all', label: tr(locale, 'All 3', '전체', 'Alle 3') },
                    { id: 'kana', label: 'Kana' },
                    { id: 'kotoba', label: 'Kotoba' },
                    { id: 'bunshou', label: 'Bunshō' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                      filter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1A2232] dark:text-slate-50'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                <span>{tr(locale, 'Less', '적음', 'Wenig')}</span>
                {([0, 1, 2, 3] as const).map((lvl) => (
                  <span
                    key={lvl}
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-[3px] ${cellColorClass(lvl, filter)}`}
                  />
                ))}
                <span>{tr(locale, 'More', '많음', 'Mehr')}</span>
              </div>
            </div>

            <div className="mt-3 overflow-x-auto pb-1">
              <div
                className="grid grid-flow-col gap-1.5"
                role="grid"
                aria-label={tr(locale, '12-week Japanese study activity heatmap', '12주 일본어 학습 활동 히트맵', '12-Wochen-Aktivitäts-Heatmap für Japanisch')}
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                    {week.map((day) => {
                      const level = getIntensity(day, filter);
                      const isSelected = day.dateKey === selectedDay.dateKey;
                      return (
                        <button
                          key={day.dateKey}
                          type="button"
                          onClick={() => setSelectedDateKey(day.dateKey)}
                          onMouseEnter={() => setSelectedDateKey(day.dateKey)}
                          aria-label={`${day.dateKey}: Kana ${day.kanaDone ? 'done' : 'none'}, Kotoba ${day.kotobaDone ? 'done' : 'none'}, Bunshō ${day.bunshouDone ? 'done' : 'none'}`}
                          className={`h-3.5 w-3.5 rounded-[3px] transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] dark:focus-visible:ring-[#6EA3F2] ${cellColorClass(
                            level,
                            filter
                          )} ${isSelected ? 'ring-1 ring-slate-900 dark:ring-slate-100' : ''}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Day Breakdown (Kana → Kotoba → Bunshō) */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-600 tabular-nums dark:border-slate-700/80 dark:text-slate-400">
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                {selectedDay.dateKey}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={selectedDay.kanaDone ? 'font-semibold text-[#254E8A] dark:text-[#6EA3F2]' : 'text-slate-400 dark:text-slate-500'}>
                  Kana: {selectedDay.kanaDone ? `${selectedDay.kanaMinutes}m` : '—'}
                </span>
                <span aria-hidden="true">·</span>
                <span className={selectedDay.kotobaDone ? 'font-semibold text-[#D14334] dark:text-[#F27B6D]' : 'text-slate-400 dark:text-slate-500'}>
                  Kotoba: {selectedDay.kotobaDone ? `${selectedDay.kotobaMinutes || 15}m` : '—'}
                </span>
                <span aria-hidden="true">·</span>
                <span className={selectedDay.bunshouDone ? 'font-semibold text-[#1F7A54] dark:text-[#4FD19B]' : 'text-slate-400 dark:text-slate-500'}>
                  Bunshō: {selectedDay.bunshouDone ? `${selectedDay.bunshouMinutes || 15}m` : '—'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
