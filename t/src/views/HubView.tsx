import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Gamepad2,
  GraduationCap,
  Grid3X3,
  Play,
  RotateCcw,
  Settings2,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import {
  buildCompanionDeepLink,
  buildCompanionResumeUrl,
  buildCompanionUrl,
  COMPANION_APPS,
  getCompanionDeepLinkDef,
  getCompanionLinkProps,
} from '../data/ecosystem';
import { BASIC_HIRAGANA, BASIC_KATAKANA, CORE_KANA_UNITS } from '../data/kanaInventory';
import type { HubWidgetVisibility } from '../domain/types';
import { toLocalDateKey } from '../engine/fsrsEngine';
import {
  computeKanaMasteryMap,
  resolveCustomSmartFilter,
  type CustomSmartFilterId,
  type CustomStudioMode,
} from '../engine/customPractice';
import { normalizeHubWidgets } from '../engine/hubWorkspace';
import { useApp } from '../context/AppContext';
import { pickLocalized, t, tr } from '../i18n';
import { DailyRoutineHeatmap } from '../components/DailyRoutineHeatmap';
import {
  HubCaptureInboxCard,
  HubDailySpotlightCard,
  HubQuickLookupCard,
} from '../components/HubWorkbenchWidgets';
import {
  getJapaneseCalendarInfo,
  getJapaneseTimeGreeting,
  PillarCornerAccent,
  SeasonalGlyph,
  SectionKanjiTag,
} from '../components/JapaneseAccents';
import { PracticeTargetArt } from '../components/JapaneseIllustrations';

export const HubView: React.FC = () => {
  const {
    state,
    dailyPlan,
    dueCount,
    navigateTo,
    updateHubWidgets,
    resetHubWidgets,
    logCompanionLaunch,
    startLessonSession,
    startAdaptiveSession,
    startAssessmentSession,
    launchCustomPractice,
    resumeSavedCheckpoint,
    discardSavedCheckpoint,
  } = useApp();

  const locale = state.settings.locale;
  const companionConfig = state.settings.companionConfig;
  const hubWidgets = normalizeHubWidgets(state.settings.hubWidgets);
  const linkProps = getCompanionLinkProps(companionConfig.openMode);

  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [quickPracticeMode, setQuickPracticeMode] = useState<CustomStudioMode>('practice');
  const customizeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!customizeOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (customizeRef.current && !customizeRef.current.contains(e.target as Node)) {
        setCustomizeOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCustomizeOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [customizeOpen]);

  const activeWorkbenchWidgets: { id: keyof HubWidgetVisibility; node: React.ReactNode }[] = [
    ...(hubWidgets.quickLookup ? [{ id: 'quickLookup' as const, node: <HubQuickLookupCard /> }] : []),
    ...(hubWidgets.captureInbox ? [{ id: 'captureInbox' as const, node: <HubCaptureInboxCard /> }] : []),
    ...(hubWidgets.dailySpotlight ? [{ id: 'dailySpotlight' as const, node: <HubDailySpotlightCard /> }] : []),
    ...(hubWidgets.todayRoutine ? [{ id: 'todayRoutine' as const, node: <DailyRoutineHeatmap compact /> }] : []),
  ];

  const targets = Object.values(state.targets).filter((tg) => tg.skill !== 'handwriting');
  const introducedKanaIds = new Set(targets.map((tg) => tg.kanaId));
  const independentKanaIds = new Set(
    targets.filter((tg) => tg.independentCorrectCount >= 1).map((tg) => tg.kanaId)
  );
  const hiraBasicRecalled = BASIC_HIRAGANA.filter((k) => independentKanaIds.has(k.id)).length;
  const kataBasicRecalled = BASIC_KATAKANA.filter((k) => independentKanaIds.has(k.id)).length;
  const combinedUnitsTotal = CORE_KANA_UNITS.length - BASIC_HIRAGANA.length - BASIC_KATAKANA.length;
  const combinedRecalled = Math.max(
    0,
    independentKanaIds.size - hiraBasicRecalled - kataBasicRecalled
  );

  const nowDate = new Date();
  const todayKey = toLocalDateKey(nowDate);
  const todayRoutine = state.dailyRoutineByDate[todayKey];
  const jpGreeting = getJapaneseTimeGreeting(nowDate, locale);
  const jpCalendar = getJapaneseCalendarInfo(nowDate, locale);

  const handlePrimaryKanaAction = () => {
    if (state.activeCheckpoint) {
      resumeSavedCheckpoint();
      return;
    }
    if (dailyPlan.primaryPurpose === 'lesson' && dailyPlan.recommendedNextLesson) {
      void startLessonSession(dailyPlan.recommendedNextLesson.id);
    } else {
      void startAdaptiveSession({ purpose: dailyPlan.primaryPurpose });
    }
  };

  const kotobaBaseUrl = buildCompanionUrl('kotoba', companionConfig);
  const bunshouBaseUrl = buildCompanionUrl('bunshou', companionConfig);
  const kotobaResumeUrl = buildCompanionResumeUrl('kotoba', companionConfig);
  const bunshouResumeUrl = buildCompanionResumeUrl('bunshou', companionConfig);
  const lastKotobaDef = getCompanionDeepLinkDef('kotoba', companionConfig.lastKotobaSection);
  const lastBunshouDef = getCompanionDeepLinkDef('bunshou', companionConfig.lastBunshouSection);

  return (
    <div className="mx-auto max-w-6xl space-y-7 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      {/* Unfinished Kana Session Recovery Banner */}
      {state.activeCheckpoint && (
        <section
          aria-label={tr(locale, 'Unfinished session', '진행 중인 세션', 'Unterbrochene Sitzung')}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#254E8A]/20 bg-[#EFF5FF] px-5 py-3.5 dark:border-[#6EA3F2]/25 dark:bg-[#6EA3F2]/10"
        >
          <div>
            <p className="text-xs font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
              {t(locale, 'hub.resumeBannerTitle')}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-50">
              {pickLocalized(locale, state.activeCheckpoint.title)} ·{' '}
              <span className="tabular-nums">
                {state.activeCheckpoint.currentIndex + 1}/{state.activeCheckpoint.items.length}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resumeSavedCheckpoint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
            >
              <Play className="h-3.5 w-3.5" />
              {t(locale, 'hub.resumeBannerAction')}
            </button>
            <button
              type="button"
              onClick={() => void discardSavedCheckpoint()}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-[#131924] dark:text-slate-300"
            >
              {t(locale, 'hub.discardCheckpoint')}
            </button>
          </div>
        </section>
      )}

      {/* SECTION 1: CLEAN HEADER + 3-PILLAR KANA → KOTOBA → BUNSHŌ LAUNCHER */}
      <section aria-labelledby="hub-main-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1
              id="hub-main-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50"
            >
              {t(locale, 'hub.headline')}
            </h1>
            <span
              lang="ja"
              title={`${jpGreeting.reading} — ${jpGreeting.localized}`}
              className="font-jp-serif text-sm font-semibold text-[#D14334] sm:text-base dark:text-[#F27B6D]"
            >
              {jpGreeting.ja}
            </span>
          </div>

          <div
            title={`${jpCalendar.dateText} · ${jpCalendar.seasonLabel}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400"
          >
            <SeasonalGlyph season={jpCalendar.seasonKey} className="h-3.5 w-3.5 shrink-0" />
            <span lang="ja" className="font-jp-sans">
              {jpCalendar.dateText}
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
              ·
            </span>
            <span lang="ja" className="font-jp-serif font-semibold text-slate-700 dark:text-slate-200">
              {jpCalendar.seasonKanji}
            </span>
          </div>
        </div>

        {/* 3 Sequential Ecosystem Pillars: Kana Academy → Kotoba → Bunshō */}
        <div className="grid gap-4 lg:grid-cols-3 lg:items-stretch">
          {/* PILLAR 1: KANA ACADEMY (仮名) — Ai-iro Indigo */}
          <article className="app-card relative overflow-hidden flex flex-col justify-between p-5 transition-all hover:border-[#254E8A]/35 hover:shadow-md dark:hover:border-[#6EA3F2]/40">
            <PillarCornerAccent glyph="あ" tone="indigo" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  lang="ja"
                  className="font-jp-serif flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF5FF] text-sm font-bold text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]"
                >
                  仮名
                </span>
                <div className="min-w-0">
                  <h2 className="font-display truncate text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    Kana Academy
                  </h2>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>
                      {tr(locale, 'Hiragana & Katakana', '히라가나 & 가타카나', 'Hiragana & Katakana')}
                    </span>
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 tabular-nums dark:bg-[#1A2232] dark:text-slate-300">
                      {independentKanaIds.size}/{CORE_KANA_UNITS.length}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-slate-600 dark:text-slate-300">
                {dueCount > 0
                  ? tr(
                      locale,
                      `${dueCount} reviews ready`,
                      `복습 ${dueCount}건 대기 중`,
                      `${dueCount} Wiederholungen bereit`
                    )
                  : pickLocalized(locale, dailyPlan.headline)}
              </p>

              {/* Compact 3-Segment Script Coverage */}
              <div className="mt-3.5 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                {[
                  {
                    label: tr(locale, 'Basic Hiragana', '기본 히라가나', 'Basis-Hiragana'),
                    value: hiraBasicRecalled,
                    total: BASIC_HIRAGANA.length,
                  },
                  {
                    label: tr(locale, 'Basic Katakana', '기본 가타카나', 'Basis-Katakana'),
                    value: kataBasicRecalled,
                    total: BASIC_KATAKANA.length,
                  },
                  {
                    label: tr(locale, 'Modified & Yōon', '탁음 · 반탁음 · 요음', 'Dakuten & Yōon'),
                    value: combinedRecalled,
                    total: combinedUnitsTotal,
                  },
                ].map((bar) => {
                  const pct = Math.round((bar.value / bar.total) * 100);
                  return (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-400">{bar.label}</span>
                        <span className="font-mono text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                          {bar.value}/{bar.total}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-[#254E8A] transition-all duration-300 dark:bg-[#6EA3F2]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 1-Click Direct Jumps into Charts, Games & Placement */}
              <div className="mt-3.5 grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => navigateTo({ route: 'academy', academyTab: 'charts' })}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#F5F3FF]/80 px-2 py-2 text-xs font-semibold text-[#6D28D9] transition-colors hover:bg-[#EDE9FE] whitespace-nowrap dark:bg-[#A78BFA]/12 dark:text-[#C4B5FD] dark:hover:bg-[#A78BFA]/20"
                >
                  <Grid3X3 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t(locale, 'nav.charts')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo({ route: 'academy', openGames: true })}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#FFFBEB] px-2 py-2 text-xs font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7] whitespace-nowrap dark:bg-[#F59E0B]/12 dark:text-[#FCD34D] dark:hover:bg-[#F59E0B]/20"
                >
                  <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{tr(locale, 'Games', '게임', 'Spiele')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void startAssessmentSession('placement')}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#EFF5FF] px-2 py-2 text-xs font-semibold text-[#254E8A] transition-colors hover:bg-[#DBEAFE] whitespace-nowrap dark:bg-[#6EA3F2]/12 dark:text-[#93BCFA] dark:hover:bg-[#6EA3F2]/20"
                >
                  <Compass className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{tr(locale, 'Check', '진단', 'Test')}</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 mt-4 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <button
                type="button"
                onClick={handlePrimaryKanaAction}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
              >
                <Play className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {state.sessions.length === 0
                    ? t(locale, 'hub.startFirstLesson')
                    : dueCount > 0
                      ? `${t(locale, 'nav.reviewDue')} (${dueCount})`
                      : tr(locale, 'Continue Kana', '가나 학습 이어하기', 'Kana fortsetzen')}
                </span>
              </button>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">
                  {tr(
                    locale,
                    `Started ${introducedKanaIds.size}/${CORE_KANA_UNITS.length}`,
                    `학습 시작 ${introducedKanaIds.size}/${CORE_KANA_UNITS.length}`,
                    `Begonnen ${introducedKanaIds.size}/${CORE_KANA_UNITS.length}`
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo({ route: 'academy', academyTab: 'curriculum' })}
                  className="shrink-0 font-semibold text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                >
                  {tr(locale, 'Curriculum →', '커리큘럼 →', 'Lehrplan →')}
                </button>
              </div>
            </div>
          </article>

          {/* PILLAR 2: KOTOBA (言葉) — Shu-iro Vermilion */}
          <article className="app-card relative overflow-hidden flex flex-col justify-between p-5 transition-all hover:border-[#D14334]/35 hover:shadow-md dark:hover:border-[#F27B6D]/40">
            <PillarCornerAccent glyph="言" tone="vermilion" />
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <span
                  lang="ja"
                  className="font-jp-serif flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-sm font-bold text-[#D14334] dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]"
                >
                  {COMPANION_APPS.kotoba.japaneseName}
                </span>
                <div className="min-w-0">
                  <h2 className="font-display truncate text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    {COMPANION_APPS.kotoba.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tr(locale, 'Vocabulary & Kanji', '어휘 & 한자', 'Vokabeln & Kanji')}
                  </p>
                </div>
              </div>

              {/* 4 Direct Deep-Links into Kotoba */}
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                {COMPANION_APPS.kotoba.deepLinks.map((dl) => {
                  const isLast = companionConfig.lastKotobaSection === dl.key;
                  return (
                    <a
                      key={dl.key}
                      href={buildCompanionDeepLink('kotoba', dl.key, companionConfig)}
                      {...linkProps}
                      onClick={() => void logCompanionLaunch('kotoba', dl.key)}
                      className={`group flex items-center justify-between gap-1 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors ${
                        isLast
                          ? 'bg-[#FEF2F2] text-[#D14334] ring-1 ring-[#D14334]/25 dark:bg-[#F27B6D]/15 dark:text-[#F27B6D] dark:ring-[#F27B6D]/30'
                          : 'bg-slate-50 text-slate-700 hover:bg-[#FEF2F2] hover:text-[#D14334] dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-[#F27B6D]/15 dark:hover:text-[#F27B6D]'
                      }`}
                    >
                      <span className="truncate">{pickLocalized(locale, dl.label)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-4 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <a
                href={kotobaResumeUrl}
                {...linkProps}
                onClick={() => void logCompanionLaunch('kotoba', companionConfig.lastKotobaSection)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D14334] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B63527] whitespace-nowrap dark:bg-[#F27B6D] dark:text-[#0B0F17] dark:hover:bg-[#F59185]"
              >
                <span className="truncate">
                  {lastKotobaDef
                    ? tr(
                        locale,
                        `Resume Kotoba · ${pickLocalized(locale, lastKotobaDef.label)}`,
                        `Kotoba 이어하기 · ${pickLocalized(locale, lastKotobaDef.label)}`,
                        `Kotoba fortsetzen · ${pickLocalized(locale, lastKotobaDef.label)}`
                      )
                    : tr(locale, 'Open Kotoba', 'Kotoba 열기', 'Kotoba öffnen')}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <div className="flex min-h-[18px] items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="truncate tabular-nums">
                  {todayRoutine?.kotobaDone
                    ? tr(
                        locale,
                        `Studied today · ${todayRoutine.kotobaMinutes || 15}m`,
                        `오늘 완료 · ${todayRoutine.kotobaMinutes || 15}분`,
                        `Heute gelernt · ${todayRoutine.kotobaMinutes || 15} Min.`
                      )
                    : todayRoutine?.kotobaLastLaunchedAt
                      ? tr(locale, 'Opened today', '오늘 방문함', 'Heute geöffnet')
                      : ''}
                </span>
                {lastKotobaDef && (
                  <a
                    href={kotobaBaseUrl}
                    {...linkProps}
                    onClick={() => void logCompanionLaunch('kotoba')}
                    className="shrink-0 font-semibold text-[#D14334] hover:underline dark:text-[#F27B6D]"
                  >
                    {t(locale, 'hub.openHome')}
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* PILLAR 3: BUNSHŌ (文章) — Tokiwa Pine */}
          <article className="app-card relative overflow-hidden flex flex-col justify-between p-5 transition-all hover:border-[#1F7A54]/35 hover:shadow-md dark:hover:border-[#4FD19B]/40">
            <PillarCornerAccent glyph="文" tone="pine" />
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <span
                  lang="ja"
                  className="font-jp-serif flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-sm font-bold text-[#1F7A54] dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]"
                >
                  {COMPANION_APPS.bunshou.japaneseName}
                </span>
                <div className="min-w-0">
                  <h2 className="font-display truncate text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    {COMPANION_APPS.bunshou.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tr(locale, 'Grammar & Sentences', '문법 & 문장', 'Grammatik & Sätze')}
                  </p>
                </div>
              </div>

              {/* 4 Direct Deep-Links into Bunshō */}
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                {COMPANION_APPS.bunshou.deepLinks.map((dl) => {
                  const isLast = companionConfig.lastBunshouSection === dl.key;
                  return (
                    <a
                      key={dl.key}
                      href={buildCompanionDeepLink('bunshou', dl.key, companionConfig)}
                      {...linkProps}
                      onClick={() => void logCompanionLaunch('bunshou', dl.key)}
                      className={`group flex items-center justify-between gap-1 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors ${
                        isLast
                          ? 'bg-[#ECFDF5] text-[#1F7A54] ring-1 ring-[#1F7A54]/25 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B] dark:ring-[#4FD19B]/30'
                          : 'bg-slate-50 text-slate-700 hover:bg-[#ECFDF5] hover:text-[#1F7A54] dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-[#4FD19B]/15 dark:hover:text-[#4FD19B]'
                      }`}
                    >
                      <span className="truncate">{pickLocalized(locale, dl.label)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-4 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <a
                href={bunshouResumeUrl}
                {...linkProps}
                onClick={() => void logCompanionLaunch('bunshou', companionConfig.lastBunshouSection)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F7A54] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#186344] whitespace-nowrap dark:bg-[#4FD19B] dark:text-[#0B0F17] dark:hover:bg-[#6ADBAE]"
              >
                <span className="truncate">
                  {lastBunshouDef
                    ? tr(
                        locale,
                        `Resume Bunshō · ${pickLocalized(locale, lastBunshouDef.label)}`,
                        `Bunshō 이어하기 · ${pickLocalized(locale, lastBunshouDef.label)}`,
                        `Bunshō fortsetzen · ${pickLocalized(locale, lastBunshouDef.label)}`
                      )
                    : tr(locale, 'Open Bunshō', 'Bunshō 열기', 'Bunshō öffnen')}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <div className="flex min-h-[18px] items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="truncate tabular-nums">
                  {todayRoutine?.bunshouDone
                    ? tr(
                        locale,
                        `Studied today · ${todayRoutine.bunshouMinutes || 15}m`,
                        `오늘 완료 · ${todayRoutine.bunshouMinutes || 15}분`,
                        `Heute gelernt · ${todayRoutine.bunshouMinutes || 15} Min.`
                      )
                    : todayRoutine?.bunshouLastLaunchedAt
                      ? tr(locale, 'Opened today', '오늘 방문함', 'Heute geöffnet')
                      : ''}
                </span>
                {lastBunshouDef && (
                  <a
                    href={bunshouBaseUrl}
                    {...linkProps}
                    onClick={() => void logCompanionLaunch('bunshou')}
                    className="shrink-0 font-semibold text-[#1F7A54] hover:underline dark:text-[#4FD19B]"
                  >
                    {t(locale, 'hub.openHome')}
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 1B: ONE-CLICK CUSTOM KANA QUICK-LAUNCH */}
      {(() => {
        const masteryCtx = {
          targets: state.targets,
          confusions: state.confusions,
          bookmarks: state.bookmarks,
        };
        const masteryMap = computeKanaMasteryMap(masteryCtx);
        const weakestCount = resolveCustomSmartFilter('weakest', masteryCtx, masteryMap).kanaIds.length;
        const dueFilterCount = resolveCustomSmartFilter('due', masteryCtx, masteryMap).kanaIds.length;
        const confusableCount = resolveCustomSmartFilter('confusables', masteryCtx, masteryMap).kanaIds.length;

        const quickPresets: {
          id: CustomSmartFilterId;
          label: string;
          sub: string;
          tint: string;
          disabled?: boolean;
        }[] = [
          {
            id: 'basic_hiragana',
            label: tr(locale, 'Hiragana 46', '히라가나 46', 'Hiragana 46'),
            sub: tr(locale, '46 basic', '기본 46자', '46 Basis'),
            tint: 'hover:border-[#254E8A]/45 hover:bg-[#EFF5FF] dark:hover:border-[#6EA3F2]/50 dark:hover:bg-[#6EA3F2]/15',
          },
          {
            id: 'basic_katakana',
            label: tr(locale, 'Katakana 46', '가타카나 46', 'Katakana 46'),
            sub: tr(locale, '46 basic', '기본 46자', '46 Basis'),
            tint: 'hover:border-[#254E8A]/45 hover:bg-[#EFF5FF] dark:hover:border-[#6EA3F2]/50 dark:hover:bg-[#6EA3F2]/15',
          },
          {
            id: 'dakuten',
            label: tr(locale, 'Dakuten', '탁음·반탁음', 'Dakuten'),
            sub: tr(locale, '50 voiced', '탁음 50자', '50 stimmhaft'),
            tint: 'hover:border-[#6D28D9]/45 hover:bg-[#F5F3FF] dark:hover:border-[#A78BFA]/50 dark:hover:bg-[#A78BFA]/15',
          },
          {
            id: 'weakest',
            label: tr(locale, 'Weakest', '취약 문자', 'Schwächste'),
            sub:
              weakestCount > 0
                ? tr(locale, `${weakestCount} items`, `${weakestCount}자`, `${weakestCount} Zeichen`)
                : tr(locale, 'None yet', '없음', 'Keine'),
            tint: 'hover:border-[#D14334]/45 hover:bg-[#FEF2F2] dark:hover:border-[#F27B6D]/50 dark:hover:bg-[#F27B6D]/15',
            disabled: weakestCount === 0,
          },
          {
            id: 'due',
            label: tr(locale, 'Due Now', '복습 예정', 'Fällig'),
            sub:
              dueFilterCount > 0
                ? tr(locale, `${dueFilterCount} ready`, `${dueFilterCount}자`, `${dueFilterCount} bereit`)
                : tr(locale, 'Done', '완료', 'Erledigt'),
            tint: 'hover:border-[#1F7A54]/45 hover:bg-[#ECFDF5] dark:hover:border-[#4FD19B]/50 dark:hover:bg-[#4FD19B]/15',
            disabled: dueFilterCount === 0,
          },
          {
            id: 'confusables',
            label: tr(locale, 'Confusables', '혼동 문자', 'Verwechslungen'),
            sub: tr(locale, `${confusableCount} pairs`, `${confusableCount}자`, `${confusableCount} Paare`),
            tint: 'hover:border-[#B45309]/45 hover:bg-[#FFFBEB] dark:hover:border-[#F59E0B]/50 dark:hover:bg-[#F59E0B]/15',
          },
        ];

        return (
          <section
            aria-labelledby="hub-quick-kana-heading"
            className="app-card p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <PracticeTargetArt className="h-8 w-8 shrink-0" />
                <h2
                  id="hub-quick-kana-heading"
                  className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50"
                >
                  {tr(locale, 'One-Click Kana Drill', '원클릭 가나 연습', 'Ein-Klick-Kana-Training')}
                  <SectionKanjiTag kanji="速" />
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-0.5 dark:bg-[#1A2232]">
                  <button
                    type="button"
                    onClick={() => setQuickPracticeMode('practice')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      quickPracticeMode === 'practice'
                        ? 'bg-white text-[#C23B2B] shadow-xs dark:bg-[#131924] dark:text-[#FCA59A]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <Zap className="h-3 w-3 shrink-0" />
                    <span>{tr(locale, 'Practice', '연습', 'Üben')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickPracticeMode('learn')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      quickPracticeMode === 'learn'
                        ? 'bg-white text-[#254E8A] shadow-xs dark:bg-[#131924] dark:text-[#93BCFA]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <GraduationCap className="h-3 w-3 shrink-0" />
                    <span>{tr(locale, 'Learn', '익히기', 'Lernen')}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    launchCustomPractice({
                      studioMode: quickPracticeMode,
                      autoStart: false,
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C23B2B] hover:underline whitespace-nowrap dark:text-[#FCA59A]"
                >
                  <span>{tr(locale, 'Custom Picker', '직접 선택', 'Auswahl')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {quickPresets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  onClick={() =>
                    launchCustomPractice({
                      filterId: item.id,
                      studioMode: quickPracticeMode,
                      autoStart: true,
                    })
                  }
                  className={`group flex flex-col items-start justify-between rounded-xl border border-slate-200 bg-slate-50/75 px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700/80 dark:bg-[#1A2232]/80 ${item.tint}`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </span>
                    <Play className="h-3 w-3 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700 dark:group-hover:text-slate-200" />
                  </div>
                  <span className="mt-1 truncate font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                    {item.sub}
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })()}

      {/* SECTION 2: STUDY WORKBENCH HEADER + CUSTOMIZABLE 2-COLUMN GRID */}
      <section aria-labelledby="hub-workbench-heading" className="space-y-4 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="hub-workbench-heading"
            className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            {t(locale, 'hub.workbenchTitle')}
            <SectionKanjiTag kanji="机" />
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {/* Customize Hub Widget Toggle Popover */}
            <div ref={customizeRef} className="relative">
              <button
                type="button"
                onClick={() => setCustomizeOpen((v) => !v)}
                aria-expanded={customizeOpen}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  customizeOpen
                    ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                <span>{t(locale, 'hub.customize')}</span>
              </button>

              {customizeOpen && (
                <div
                  role="dialog"
                  aria-label={t(locale, 'hub.customizeTitle')}
                  className="app-card absolute right-0 z-30 mt-2 w-72 p-4 shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                      {t(locale, 'hub.customizeTitle')}
                    </span>
                    <button
                      type="button"
                      onClick={() => void resetHubWidgets()}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#254E8A] hover:underline whitespace-nowrap dark:text-[#6EA3F2]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      {t(locale, 'hub.customizeReset')}
                    </button>
                  </div>

                  <div className="mt-2.5 space-y-1">
                    {(
                      [
                        { key: 'quickLookup', labelKey: 'hub.widget.quickLookup' },
                        { key: 'captureInbox', labelKey: 'hub.widget.captureInbox' },
                        { key: 'dailySpotlight', labelKey: 'hub.widget.dailySpotlight' },
                        { key: 'todayRoutine', labelKey: 'hub.widget.todayRoutine' },
                      ] as const
                    ).map(({ key, labelKey }) => (
                      <label
                        key={key}
                        className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-[#1A2232]"
                      >
                        <span>{t(locale, labelKey)}</span>
                        <input
                          type="checkbox"
                          checked={hubWidgets[key]}
                          onChange={(e) => void updateHubWidgets({ [key]: e.target.checked })}
                          className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateTo({ route: 'progress', progressTab: 'settings' })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 whitespace-nowrap dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:text-slate-100"
            >
              <Settings2 className="h-3.5 w-3.5 shrink-0" />
              <span>{tr(locale, 'App URLs', '앱 URL', 'App-URLs')}</span>
            </button>
          </div>
        </div>

        {activeWorkbenchWidgets.length === 0 ? (
          <div className="app-card flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              {t(locale, 'hub.allWidgetsHidden')}
            </span>
            <button
              type="button"
              onClick={() => void resetHubWidgets()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-3 py-1.5 font-semibold text-white hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t(locale, 'hub.customizeReset')}</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
            {activeWorkbenchWidgets.map((w, idx) => {
              const isOddTrailing =
                activeWorkbenchWidgets.length % 2 === 1 && idx === activeWorkbenchWidgets.length - 1;
              return (
                <div key={w.id} className={isOddTrailing ? 'lg:col-span-2' : ''}>
                  {w.node}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
