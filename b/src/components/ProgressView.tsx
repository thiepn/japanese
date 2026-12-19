import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  Calendar,
  CheckCircle2,
  Edit3,
  Play,
  Save,
  Sparkles,
} from 'lucide-react';
import { useLocalePack } from '../contexts/LocaleContext';
import { localizeUnit } from '../data/curriculumKoreanOverlay';
import { CURRICULUM_MANIFEST, GRAMMAR_COVERAGE_REPORT } from '../data/curriculumManifest';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { UNIT_GOSHUIN_STAMPS } from '../data/japaneseCulture';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES, SENTENCES_BY_UNIT, getSentenceTranslation } from '../data/sentences';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { ALL_LEVELS, LearnerSettings, LevelId, PersistedAppState } from '../types/curriculum';
import { getIntlLocale, t3 } from '../utils/i18n';
import {
  addDaysToDateString,
  calculateStudyStreak,
  classifyCardState,
  getDueReviewQueue,
  getLeechAndDifficultSentences,
  getLocalDateString,
  getMilestoneBadges,
  getThirtyDayForecast,
  getWeeklyGoalStats,
} from '../utils/srs';
import { FuriganaText } from './FuriganaText';
import { HankoSeal, ShojiCornerFrames, WagaraPattern } from './JapaneseMotifs';
import { StudyLaunchConfig } from './StudyView';

interface ProgressViewProps {
  appState: PersistedAppState;
  onStartStudy?: (config: StudyLaunchConfig) => void;
  onUpdateSettings?: (partial: Partial<LearnerSettings>) => void;
}

type ProgressTabId = 'overview' | 'forecast' | 'seals';

const GOSHUINCHO_HERO_IMAGE = '/src/assets/images/goshuincho_temple_scroll_1794960348857.jpg';

export const ProgressView: React.FC<ProgressViewProps> = ({
  appState,
  onStartStudy,
  onUpdateSettings,
}) => {
  const lang = appState.settings.uiLanguage || 'en';
  const intlLocale = getIntlLocale(lang);
  useLocalePack('sentences');

  const defaultEmaWish = t3(
    lang,
    '毎日少しずつ、日本語の文章を楽しく学びます！ (Step by step every day, I will master Japanese sentences!)',
    '毎日少しずつ、日本語の文章を楽しく学びます！ (매일 조금씩 일본어 문장을 즐겁게 익히겠습니다!)',
    '毎日少しずつ、日本語の文章を楽しく学びます！ (Schritt für Schritt werde ich jeden Tag japanische Sätze meistern!)'
  );

  const [activeTab, setActiveTab] = useState<ProgressTabId>('overview');
  const [goshuinImgError, setGoshuinImgError] = useState(false);
  const [goshuinLevelFilter, setGoshuinLevelFilter] = useState<LevelId>('A1.1');

  // Ema (絵馬) Wooden Wish Plaque Editor State
  const [isEditingEma, setIsEditingEma] = useState(false);
  const [emaDraft, setEmaDraft] = useState(appState.settings.emaWishText || defaultEmaWish);
  const [emaSavedToast, setEmaSavedToast] = useState(false);

  React.useEffect(() => {
    if (appState.settings.emaWishText) {
      setEmaDraft(appState.settings.emaWishText);
    } else {
      setEmaDraft(defaultEmaWish);
    }
  }, [appState.settings.emaWishText, defaultEmaWish]);

  const todayStr = getLocalDateString();

  const emaToastTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (emaToastTimerRef.current !== null) {
        window.clearTimeout(emaToastTimerRef.current);
      }
    };
  }, []);

  const handleSaveEmaWish = (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackWish = t3(
      lang,
      '日本語の達人になります！ (I will master Japanese!)',
      '日本語の達人になります！ (일본어 실력을 꾸준히 완성하겠습니다!)',
      '日本語の達人になります！ (Ich werde Japanisch meistern!)'
    );
    const trimmed = emaDraft.trim() || fallbackWish;
    setEmaDraft(trimmed);
    setIsEditingEma(false);
    if (onUpdateSettings) {
      onUpdateSettings({ emaWishText: trimmed });
    }
    setEmaSavedToast(true);
    if (emaToastTimerRef.current !== null) {
      window.clearTimeout(emaToastTimerRef.current);
    }
    emaToastTimerRef.current = window.setTimeout(() => setEmaSavedToast(false), 1800);
  };

  const stats = useMemo(() => {
    let unseen = 0;
    let newToday = 0;
    let learning = 0;
    let due = 0;
    let progressing = 0;
    let difficult = 0;
    let mastered = 0;

    for (const s of ALL_SENTENCES) {
      const rec = appState.records[s.id];
      const st = classifyCardState(rec, todayStr);
      if (st === 'unseen') unseen++;
      else if (st === 'new_today') newToday++;
      else if (st === 'learning') learning++;
      else if (st === 'due') due++;
      else if (st === 'progressing') progressing++;
      else if (st === 'difficult') difficult++;
      else if (st === 'mastered') mastered++;
    }

    const studied = ALL_SENTENCES.length - unseen;
    const dueQueueCount = getDueReviewQueue(ALL_SENTENCES, appState.records, todayStr).length;

    let againTotal = 0;
    let hardTotal = 0;
    let goodTotal = 0;
    let easyTotal = 0;

    for (const log of Object.values(appState.dailyLogs)) {
      againTotal += log.grades.again;
      hardTotal += log.grades.hard;
      goodTotal += log.grades.good;
      easyTotal += log.grades.easy;
    }

    const totalGradedReviews = againTotal + hardTotal + goodTotal + easyTotal;
    const retentionRatePct =
      totalGradedReviews > 0
        ? Math.round(((goodTotal + easyTotal) / totalGradedReviews) * 100)
        : 100;

    return {
      studied,
      unseen,
      newToday,
      learning,
      due: dueQueueCount,
      progressing,
      difficult,
      mastered,
      againTotal,
      hardTotal,
      goodTotal,
      easyTotal,
      totalGradedReviews,
      retentionRatePct,
    };
  }, [appState.records, appState.dailyLogs, todayStr]);

  const streakDays = useMemo(
    () => calculateStudyStreak(appState.dailyLogs, todayStr),
    [appState.dailyLogs, todayStr]
  );

  const weeklyGoal = useMemo(
    () =>
      getWeeklyGoalStats(
        appState.dailyLogs,
        appState.settings.weeklyDaysTarget || 5,
        todayStr,
        lang
      ),
    [appState.dailyLogs, appState.settings.weeklyDaysTarget, todayStr, lang]
  );

  const milestoneBadges = useMemo(
    () => getMilestoneBadges(appState, ALL_SENTENCES, todayStr, lang),
    [appState, todayStr, lang]
  );

  const unlockedBadgesCount = milestoneBadges.filter((b) => b.unlocked).length;

  // 30-Day SRS Forecast Calendar
  const forecastDays = useMemo(
    () => getThirtyDayForecast(appState.records, todayStr),
    [appState.records, todayStr]
  );

  const maxForecastCount = Math.max(5, ...forecastDays.map((d) => d.dueCount));
  const totalUpcoming30Days = forecastDays.reduce((acc, d) => acc + d.dueCount, 0);

  // Leech & Difficult Sentences Clinic
  const leechSentences = useMemo(
    () => getLeechAndDifficultSentences(ALL_SENTENCES, appState.records, todayStr),
    [appState.records, todayStr]
  );

  // Build 14-day history in chronological order
  const recentDays = useMemo(() => {
    const days: {date:string;shortDate:string;newStudied:number;reviews:number;practice:number;total:number}[] = [];
    for (let i = 13; i >= 0; i--) {
      const dateKey = addDaysToDateString(todayStr, -i);
      const log = appState.dailyLogs[dateKey];
      days.push({
        date: dateKey,
        shortDate: dateKey.slice(5), // MM-DD
        newStudied: log ? log.newStudiedCount : 0,
        reviews: log ? log.reviewsCompletedCount : 0,
        practice: log ? log.practiceCount : 0,
        total: log ? log.newStudiedCount + log.reviewsCompletedCount + log.practiceCount : 0,
      });
    }
    return days;
  }, [appState.dailyLogs, todayStr]);

  const maxDailyTotal = Math.max(10, ...recentDays.map((d) => d.total));

  // Bunsho 2.0 Honest 3-Metric Analytics
  const academyMetrics = useMemo(() => {
    const courseRows = COURSE_CATALOG.map((course) => {
      const courseSentences = ALL_SENTENCES.filter((s) => s.level === course.level);
      const studied = courseSentences.filter((s) => Boolean(appState.records[s.id])).length;
      const mastered = courseSentences.filter(
        (s) => classifyCardState(appState.records[s.id], todayStr) === 'mastered'
      ).length;
      return {
        ...course,
        authoredSentences: courseSentences.length,
        studied,
        mastered,
      };
    });

    const grammarStudiedCount = Object.keys(appState.grammarRecords || {}).length;
    const grammarMasteredCount = Object.values(appState.grammarRecords || {}).filter(
      (r) => r.intervalDays >= 14 && r.repetitions >= 3
    ).length;

    const readingAssessmentList = Object.values(appState.readingAssessments || {});
    const attemptedReadingQuizzes = readingAssessmentList.filter(
      (r) => r.attempts > 0 && r.totalQuestions > 0
    );
    const passedReadingIds = new Set<string>([
      ...(appState.completedDialogues || []),
      ...attemptedReadingQuizzes.filter((r) => r.passed).map((r) => r.readingId),
    ]);
    const readingQuizAvgPct =
      attemptedReadingQuizzes.length > 0
        ? Math.round(
            (attemptedReadingQuizzes.reduce(
              (acc, r) => acc + r.bestScore / r.totalQuestions,
              0
            ) /
              attemptedReadingQuizzes.length) *
              100
          )
        : null;

    const conjAttempts = appState.conjugationStats?.attempts || 0;
    const conjCorrect = appState.conjugationStats?.correct || 0;
    const conjAccuracyPct =
      conjAttempts > 0 ? Math.round((conjCorrect / conjAttempts) * 100) : null;

    const plannedSentenceTotal = COURSE_CATALOG.reduce(
      (acc, c) => acc + c.plannedSentences,
      0
    );
    const plannedGrammarTotal = COURSE_CATALOG.reduce(
      (acc, c) => acc + c.plannedGrammarTargets,
      0
    );
    const plannedReadingTotal = COURSE_CATALOG.reduce(
      (acc, c) => acc + c.plannedReadingTexts,
      0
    );

    return {
      courseRows,
      grammarStudiedCount,
      grammarMasteredCount,
      passedReadingsCount: passedReadingIds.size,
      readingQuizAvgPct,
      conjAttempts,
      conjAccuracyPct,
      plannedSentenceTotal,
      plannedGrammarTotal,
      plannedReadingTotal,
    };
  }, [
    appState.records,
    appState.grammarRecords,
    appState.readingAssessments,
    appState.completedDialogues,
    appState.conjugationStats,
    todayStr,
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 md:py-10 pb-24 md:pb-16">
      {/* Page Title & 3-Tab Analytics Switcher */}
      <div className="flex flex-col gap-4 pb-6 border-b border-[#DFD6C7] dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs text-stone-500 dark:text-slate-400">
              <span>御朱印帳・修練記録</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>
                {t3(
                  lang,
                  'Spaced-Repetition Analytics, Ema Votive Plaque & Goshuinchō Stamp Book',
                  '간격 반복 분석, 에마(絵馬) 학습 다짐패 & 고슈인초(御朱印帳)',
                  'SRS-Analyse, Ema-Votivtafel & Goshuinchō-Stempelbuch'
                )}
              </span>
            </div>
            <h1 className="mt-1.5 font-display text-3xl font-bold text-stone-900 dark:text-white">
              {t3(
                lang,
                'Learning Progress & Goshuinchō (御朱印帳)',
                '학습 진도 & 고슈인초 (御朱印帳)',
                'Lernfortschritt & Goshuinchō (御朱印帳)'
              )}
            </h1>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
              {lang === 'ko' ? (
                <>
                  나무 <em>에마(絵馬)</em> 다짐패에 나만의 학습 목표를 적고, 30일 복습 일정을 예측하며 10개 과정·112개 단원의 주홍 인장을 모아 보세요.
                </>
              ) : lang === 'de' ? (
                <>
                  Halte dein persönliches Lernziel auf einer hölzernen <em>Ema</em>-Tafel fest, prüfe deine 30-Tage-Wiederholungsprognose und sammle zinnoberrote Tempelstempel in allen 10 Kursen und 112 Einheiten.
                </>
              ) : (
                <>
                  Inscribe your personal study vow on a wooden <em>Ema</em> plaque, inspect your 30-day
                  review forecast, and collect vermilion temple stamps across all 10 courses and 112 units.
                </>
              )}
            </p>
          </div>

          {/* 3-Tab Switcher */}
          <div
            role="tablist"
            aria-label={t3(lang, 'Progress analytics sections', '학습 진도 분석 섹션', 'Fortschrittsanalyse-Bereiche')}
            className="inline-flex flex-wrap sm:flex-nowrap items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl self-start shrink-0 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{t3(lang, 'Overview & Ema (絵馬)', '종합 현황 & 에마 (絵馬)', 'Übersicht & Ema (絵馬)')}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'forecast'}
              onClick={() => setActiveTab('forecast')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'forecast'
                  ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {t3(
                  lang,
                  `30-Day Forecast (${leechSentences.length})`,
                  `30일 복습 예측 (${leechSentences.length})`,
                  `30-Tage-Prognose (${leechSentences.length})`
                )}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'seals'}
              onClick={() => setActiveTab('seals')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'seals'
                  ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>
                {t3(
                  lang,
                  `Goshuinchō Book (${unlockedBadgesCount}/${milestoneBadges.length})`,
                  `고슈인초 인장첩 (${unlockedBadgesCount}/${milestoneBadges.length})`,
                  `Goshuinchō-Buch (${unlockedBadgesCount}/${milestoneBadges.length})`
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Persistent Primary 4-KPI Strip */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
            <span>{t3(lang, 'Unique Sentences Studied', '학습한 고유 문장', 'Gelernte Sätze')}</span>
            <span lang="ja" className="font-jp-serif text-[#C83E2B] dark:text-rose-400">
              習得文
            </span>
          </div>
          <div className="mt-2 font-display text-3xl font-bold font-mono-tabular text-stone-900 dark:text-white">
            {stats.studied} / {ALL_SENTENCES.length}
          </div>
          <div className="mt-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
            {t3(
              lang,
              `Grammar: ${academyMetrics.grammarStudiedCount}/${GRAMMAR_ACADEMY_LESSONS.length} · Readings: ${academyMetrics.passedReadingsCount}/${READING_ACADEMY_PASSAGES.length}`,
              `문법: ${academyMetrics.grammarStudiedCount}/${GRAMMAR_ACADEMY_LESSONS.length} · 독해: ${academyMetrics.passedReadingsCount}/${READING_ACADEMY_PASSAGES.length}`,
              `Grammatik: ${academyMetrics.grammarStudiedCount}/${GRAMMAR_ACADEMY_LESSONS.length} · Lesen: ${academyMetrics.passedReadingsCount}/${READING_ACADEMY_PASSAGES.length}`
            )}
          </div>
        </div>

        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
            <span>{t3(lang, 'True Retention Accuracy', '실제 기억 정착률', 'Behaltensrate')}</span>
            <span lang="ja" className="font-jp-serif text-emerald-700 dark:text-emerald-400">
              定着率
            </span>
          </div>
          <div className="mt-2 font-display text-3xl font-bold font-mono-tabular text-emerald-700 dark:text-emerald-400">
            {stats.totalGradedReviews > 0 ? `${stats.retentionRatePct}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
            {t3(
              lang,
              `${stats.goodTotal + stats.easyTotal} Good/Easy of ${stats.totalGradedReviews} reviews`,
              `전체 ${stats.totalGradedReviews}회 중 좋음/쉬움 ${stats.goodTotal + stats.easyTotal}회`,
              `${stats.goodTotal + stats.easyTotal} Gut/Leicht von ${stats.totalGradedReviews} Wiederholungen`
            )}
          </div>
        </div>

        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
            <span>{t3(lang, 'Reviews Currently Due', '현재 복습 대기', 'Aktuell fällige Wiederholungen')}</span>
            <span lang="ja" className="font-jp-serif text-[#C83E2B] dark:text-rose-400">
              本日復習
            </span>
          </div>
          <div className="mt-2 font-display text-3xl font-bold font-mono-tabular text-stone-900 dark:text-white">
            {stats.due}
          </div>
          <div className="mt-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
            {t3(lang, 'Daily cap: ', '일일 상한: ', 'Tageslimit: ')}
            {appState.settings.dailyReviewCap >= 999
              ? t3(lang, 'Unlimited', '무제한', 'Unbegrenzt')
              : appState.settings.dailyReviewCap}
          </div>
        </div>

        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
            <span>{t3(lang, 'Consecutive Study Streak', '연속 학습 일수', 'Tägliche Lernserie')}</span>
            <span lang="ja" className="font-jp-serif text-amber-700 dark:text-amber-400">
              連続日数
            </span>
          </div>
          <div className="mt-2 font-display text-3xl font-bold font-mono-tabular text-stone-900 dark:text-white">
            {t3(
              lang,
              `${streakDays} ${streakDays === 1 ? 'day' : 'days'}`,
              `${streakDays}일`,
              `${streakDays} ${streakDays === 1 ? 'Tag' : 'Tage'}`
            )}
          </div>
          <div className="mt-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
            {t3(
              lang,
              `${unlockedBadgesCount} / ${milestoneBadges.length} seals unlocked`,
              `인장 ${unlockedBadgesCount} / ${milestoneBadges.length}개 획득`,
              `${unlockedBadgesCount} / ${milestoneBadges.length} Siegel freigeschaltet`
            )}
          </div>
        </div>
      </div>

      {/* TAB 1: WEEKLY GOAL, EMA WOODEN VOTIVE PLAQUE & RETENTION OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="mt-6 space-y-6">
          {/* Top Split: Weekly Goal Tracker + Traditional Pentagonal Ema (絵馬) Wooden Wish Plaque */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Weekly Goal Tracker Card */}
            <div className="lg:col-span-7 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
                      <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                        {t3(
                          lang,
                          'Weekly Study Goal Tracker (週間修練目標)',
                          '주간 학습 목표 트래커 (週間修練目標)',
                          'Wöchentliches Lernziel (週間修練目標)'
                        )}
                      </h2>
                    </div>
                    <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                      {t3(
                        lang,
                        `Target: ${weeklyGoal.weeklyDaysTarget} active study days per week · ${weeklyGoal.weeklyNewCount} new sentences learned · ${weeklyGoal.weeklyReviewsCount} SRS reviews completed this week.`,
                        `목표: 주 ${weeklyGoal.weeklyDaysTarget}일 학습 · 이번 주 신규 ${weeklyGoal.weeklyNewCount}문장 · SRS 복습 ${weeklyGoal.weeklyReviewsCount}회 완료`,
                        `Ziel: ${weeklyGoal.weeklyDaysTarget} aktive Lerntage pro Woche · ${weeklyGoal.weeklyNewCount} neue Sätze · ${weeklyGoal.weeklyReviewsCount} SRS-Wiederholungen diese Woche.`
                      )}
                    </p>
                  </div>

                  <div className="font-mono-tabular text-xs font-semibold px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-800 bg-[#F6F1E6] dark:bg-slate-900 text-stone-800 dark:text-slate-200 self-start">
                    {t3(
                      lang,
                      `${weeklyGoal.activeDaysCount} / ${weeklyGoal.weeklyDaysTarget} Active Days${weeklyGoal.goalMet ? ' · Goal Met ✓' : ''}`,
                      `${weeklyGoal.activeDaysCount} / ${weeklyGoal.weeklyDaysTarget}일 달성${weeklyGoal.goalMet ? ' · 목표 달성 ✓' : ''}`,
                      `${weeklyGoal.activeDaysCount} / ${weeklyGoal.weeklyDaysTarget} aktive Tage${weeklyGoal.goalMet ? ' · Ziel erreicht ✓' : ''}`
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-7 gap-2.5">
                  {weeklyGoal.days.map((slot) => (
                    <div
                      key={slot.date}
                      className={`p-3 rounded-xl border text-center font-mono-tabular ${
                        slot.active
                          ? 'border-[#C83E2B] bg-rose-50/50 dark:bg-rose-950/30 text-stone-900 dark:text-white'
                          : 'border-[#DFD6C7] dark:border-slate-800 bg-[#F6F1E6]/70 dark:bg-slate-900 text-stone-400 dark:text-slate-500'
                      }`}
                    >
                      <div className="text-[11px] font-semibold">{slot.shortLabel}</div>
                      <div className="mt-1 text-sm font-bold">
                        {slot.active ? `${slot.totalActions}` : '—'}
                      </div>
                      <div className="text-[10px] mt-0.5">{slot.date.slice(5)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E6DEC8] dark:border-slate-800 flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
                <span>
                  {t3(
                    lang,
                    '継続は力なり — Consistency compounds into fluency',
                    '継続は力なり — 꾸준한 누적이 유창함의 힘입니다',
                    '継続は力なり — Beständigkeit wird zu Sprachkompetenz'
                  )}
                </span>
                <span className="font-mono-tabular font-semibold text-stone-800 dark:text-slate-200">
                  {t3(lang, `${streakDays}d active streak`, `${streakDays}일 연속`, `${streakDays} T. Serie`)}
                </span>
              </div>
            </div>

            {/* Traditional Wooden Ema (絵馬) Votive Wish Plaque */}
            <div
              data-testid="ema-wish-plaque"
              className="lg:col-span-5 relative overflow-hidden bg-gradient-to-b from-[#EFE3C8] to-[#E5D3AC] dark:from-[#261E17] dark:to-[#1C1611] border-2 border-[#C5A875] dark:border-amber-900/70 rounded-2xl p-6 flex flex-col justify-between shadow-xs"
            >
              {/* Red Kumihimo Hanging Cord & Knot at Top Center */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center -mt-6 mb-2 select-none"
              >
                <div className="w-1.5 h-4 bg-[#C83E2B]" />
                <div className="w-4 h-4 rounded-full border-2 border-[#C83E2B] bg-[#FAF0DC] dark:bg-stone-900 shadow-xs" />
              </div>

              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                      {t3(
                        lang,
                        '奉納絵馬 · Personal Study Vow Plaque',
                        '奉納絵馬 · 나만의 학습 다짐패',
                        '奉納絵馬 · Persönliche Lern-Votivtafel'
                      )}
                    </div>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-stone-900 dark:text-amber-50">
                      {t3(
                        lang,
                        'My Japanese Learning Wish (祈願)',
                        '나의 일본어 학습 다짐 (祈願)',
                        'Mein Japanisch-Lernvorsatz (祈願)'
                      )}
                    </h2>
                  </div>

                  <HankoSeal text="祈願" subText="成就" size="sm" shape="square" variant="vermilion" />
                </div>

                {!isEditingEma ? (
                  <div className="mt-4 p-4 rounded-xl bg-[#FCF8EE]/90 dark:bg-stone-950/70 border border-[#D4BC8E] dark:border-amber-900/60">
                    <p
                      lang="ja"
                      className="font-jp-serif text-sm sm:text-base font-semibold text-stone-900 dark:text-amber-50 leading-relaxed"
                    >
                      “{appState.settings.emaWishText || emaDraft}”
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSaveEmaWish} className="mt-3 space-y-2.5">
                    <textarea
                      rows={3}
                      aria-label={t3(
                        lang,
                        'Inscribe your personal study wish on the Ema plaque',
                        '에마 다짐패에 개인 학습 목표 작성',
                        'Persönlichen Lernvorsatz auf der Ema-Tafel eintragen'
                      )}
                      value={emaDraft}
                      onChange={(e) => setEmaDraft(e.target.value)}
                      maxLength={200}
                      className="w-full p-3 rounded-xl bg-[#FCF8EE] dark:bg-stone-950 border border-[#C5A875] dark:border-amber-800 text-xs sm:text-sm font-jp-serif text-stone-900 dark:text-amber-50"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEmaDraft(appState.settings.emaWishText || emaDraft);
                          setIsEditingEma(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Cancel', '취소', 'Abbrechen')}
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{t3(lang, 'Inscribe on Ema', '에마에 봉납하기', 'Auf Ema eintragen')}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-[#D4BC8E]/70 dark:border-amber-900/50 flex items-center justify-between text-xs">
                <span className="text-amber-950/80 dark:text-amber-200/80 font-jp-serif">
                  {emaSavedToast
                    ? t3(lang, '奉納完了 · Wish inscribed!', '奉納完了 · 다짐이 저장되었습니다!', '奉納完了 · Vorsatz gespeichert!')
                    : '京都・文章神社 奉納'}
                </span>
                {!isEditingEma && (
                  <button
                    type="button"
                    onClick={() => setIsEditingEma(true)}
                    className="inline-flex items-center gap-1 font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{t3(lang, 'Edit Wish', '다짐 수정', 'Vorsatz bearbeiten')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* BUNSHŌ HONEST 3-METRIC PROGRESS REPORTING */}
          <section
            data-testid="honest-three-metric-progress"
            className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
              <div>
                <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
                  {t3(
                    lang,
                    'Bunshō Honest Progress Separation (三指標分離報告)',
                    '분쇼(文章) 3지표 분리 보고 (三指標分離報告)',
                    'Bunshō 3-Säulen-Fortschrittstrennung (三指標分離報告)'
                  )}
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white">
                  {t3(
                    lang,
                    'Curriculum Coverage vs. Course Completion vs. Demonstrated Ability',
                    '교육과정 수록 범위 vs. 과정 이수율 vs. 실증 숙달도',
                    'Lehrplanumfang vs. Kursabschluss vs. Nachgewiesene Kompetenz'
                  )}
                </h2>
              </div>
              <span className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  'Internal mastery metrics — never conflated with official CEFR or JLPT certification',
                  '앱 내부 숙달 지표이며 공식 CEFR·JLPT 자격 인증 점수가 아닙니다',
                  'Interne Kompetenzkennzahlen — keine offizielle GER- oder JLPT-Zertifizierung'
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Metric 1: Curriculum Coverage */}
              <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300">
                  {t3(lang, '1. Authored Curriculum Coverage', '1. 수록 커리큘럼 범위', '1. Enthaltener Lehrplanumfang')}
                </div>
                <p className="text-[11px] text-stone-500 dark:text-slate-400 leading-relaxed">
                  {t3(
                    lang,
                    'What is live in this build across all 10 courses and 112 units versus long-term master-spec expansion budgets:',
                    '현재 빌드의 10개 과정·112개 단원에 실제 수록된 정식 학습 자료 규모:',
                    'Verfügbare Lerninhalte in allen 10 Kursen und 112 Einheiten im Vergleich zum Gesamtziel:'
                  )}
                </p>
                <div className="pt-1 space-y-1.5 text-xs font-mono-tabular">
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Curriculum Units', '커리큘럼 단원', 'Lehrplaneinheiten')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${CURRICULUM_MANIFEST.totalUnits} / 112 live`,
                        `${CURRICULUM_MANIFEST.totalUnits} / 112 수록`,
                        `${CURRICULUM_MANIFEST.totalUnits} / 112 aktiv`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Sentences Authored', '수록 핵심 문장', 'Kanonische Sätze')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)} /{' '}
                      {CURRICULUM_MANIFEST.totalPlannedSentences.toLocaleString(intlLocale)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Grammar Lessons', '문법 레슨', 'Grammatiklektionen')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${CURRICULUM_MANIFEST.totalGrammarLessons} / 112 (${GRAMMAR_COVERAGE_REPORT.totalCatalogedTargets} G-targets · ${CURRICULUM_MANIFEST.totalGrammarContrasts} contrasts)`,
                        `${CURRICULUM_MANIFEST.totalGrammarLessons} / 112 (${GRAMMAR_COVERAGE_REPORT.totalCatalogedTargets}개 항목 · 대조 ${CURRICULUM_MANIFEST.totalGrammarContrasts}종)`,
                        `${CURRICULUM_MANIFEST.totalGrammarLessons} / 112 (${GRAMMAR_COVERAGE_REPORT.totalCatalogedTargets} Ziele · ${CURRICULUM_MANIFEST.totalGrammarContrasts} Kontraste)`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Reading Passages', '독해 지문', 'Lesetexte')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${CURRICULUM_MANIFEST.totalReadings} / ${CURRICULUM_MANIFEST.totalPlannedReadings} (8 collections)`,
                        `${CURRICULUM_MANIFEST.totalReadings} / ${CURRICULUM_MANIFEST.totalPlannedReadings} (8개 컬렉션)`,
                        `${CURRICULUM_MANIFEST.totalReadings} / ${CURRICULUM_MANIFEST.totalPlannedReadings} (8 Sammlungen)`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Held-Out Assessments', '비공개 평가 문항', 'Transferprüfungen')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${CURRICULUM_MANIFEST.totalUnitQuickCheckItems + CURRICULUM_MANIFEST.totalCourseObjectiveItems + CURRICULUM_MANIFEST.totalPlacementItems} items (${CURRICULUM_MANIFEST.totalUnitQuickCheckUnits} units)`,
                        `${CURRICULUM_MANIFEST.totalUnitQuickCheckItems + CURRICULUM_MANIFEST.totalCourseObjectiveItems + CURRICULUM_MANIFEST.totalPlacementItems}문항 (${CURRICULUM_MANIFEST.totalUnitQuickCheckUnits}단원)`,
                        `${CURRICULUM_MANIFEST.totalUnitQuickCheckItems + CURRICULUM_MANIFEST.totalCourseObjectiveItems + CURRICULUM_MANIFEST.totalPlacementItems} Aufgaben (${CURRICULUM_MANIFEST.totalUnitQuickCheckUnits} Einh.)`
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metric 2: Course Completion */}
              <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300">
                  {t3(lang, '2. Course & Academy Completion', '2. 과정 & 아카데미 이수 현황', '2. Kurs- & Akademie-Abschluss')}
                </div>
                <p className="text-[11px] text-stone-500 dark:text-slate-400 leading-relaxed">
                  {t3(
                    lang,
                    'Material you have studied or completed inside Bunshō across all three academies:',
                    '문장·문법·독해 3개 아카데미에서 실제로 학습하거나 완료한 분량:',
                    'Inhalte, die du in Bunshō über alle drei Akademien hinweg bearbeitet oder abgeschlossen hast:'
                  )}
                </p>
                <div className="pt-1 space-y-1.5 text-xs font-mono-tabular">
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Sentence Academy', '문장 아카데미', 'Satz-Akademie')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${stats.studied} / ${ALL_SENTENCES.length} studied`,
                        `${stats.studied} / ${ALL_SENTENCES.length} 학습`,
                        `${stats.studied} / ${ALL_SENTENCES.length} gelernt`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Grammar SRS Active', '문법 SRS 활성', 'Grammatik-SRS aktiv')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {academyMetrics.grammarStudiedCount} / {GRAMMAR_ACADEMY_LESSONS.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Readings Passed', '독해 통과 지문', 'Bestandene Lesetexte')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {academyMetrics.passedReadingsCount} / {READING_ACADEMY_PASSAGES.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Sentences Mined', '채집 문장', 'Gesammelte Sätze')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${(appState.minedSentences || []).length} collected`,
                        `${(appState.minedSentences || []).length}개 수집`,
                        `${(appState.minedSentences || []).length} gesammelt`
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metric 3: Demonstrated Ability */}
              <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300">
                  {t3(lang, '3. Demonstrated Internal Ability', '3. 실증 내부 숙달 지표', '3. Nachgewiesene Kompetenz')}
                </div>
                <p className="text-[11px] text-stone-500 dark:text-slate-400 leading-relaxed">
                  {t3(
                    lang,
                    'Measured recall, comprehension, and inflection accuracy — indicative only, not an official CEFR/JLPT score:',
                    '실제 회상·독해·활용 정확도 기반 내부 참고 지표 (공식 CEFR/JLPT 점수 아님):',
                    'Gemessene Abruf-, Verständnis- und Flexionsgenauigkeit — rein interner Richtwert, kein offizielles GER/JLPT-Ergebnis:'
                  )}
                </p>
                <div className="pt-1 space-y-1.5 text-xs font-mono-tabular">
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Sentence SRS Retention', '문장 SRS 정착률', 'Satz-SRS-Behaltensrate')}
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      {stats.totalGradedReviews > 0
                        ? `${stats.retentionRatePct}%`
                        : t3(lang, 'No data yet', '기록 없음', 'Noch keine Daten')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Reading Quiz Avg', '독해 퀴즈 평균', 'Lesequiz-Durchschnitt')}
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      {academyMetrics.readingQuizAvgPct !== null
                        ? `${academyMetrics.readingQuizAvgPct}%`
                        : t3(lang, 'No quizzes yet', '응시 전', 'Noch kein Quiz')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Conjugation Dojo', '활용 도장 정확도', 'Konjugations-Dojo')}
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      {academyMetrics.conjAccuracyPct !== null
                        ? `${academyMetrics.conjAccuracyPct}% (${academyMetrics.conjAttempts})`
                        : t3(lang, 'No drills yet', '훈련 전', 'Noch keine Übungen')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600 dark:text-slate-400">
                      {t3(lang, 'Long-Term Mastered', '장기 숙달 완료', 'Langfristig beherrscht')}
                    </span>
                    <span className="font-bold text-stone-900 dark:text-white">
                      {t3(
                        lang,
                        `${stats.mastered} sent · ${academyMetrics.grammarMasteredCount} gram`,
                        `문장 ${stats.mastered} · 문법 ${academyMetrics.grammarMasteredCount}`,
                        `${stats.mastered} Sätze · ${academyMetrics.grammarMasteredCount} Gram.`
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 10-Course Progress Matrix */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-stone-700 dark:text-slate-300 mb-2.5">
                {t3(lang, 'Per-Course Completion (A1.1–C1.2)', '과정별 진도율 (A1.1–C1.2)', 'Fortschritt nach Kurs (A1.1–C1.2)')}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {academyMetrics.courseRows.map((row) => {
                  const pct =
                    row.authoredSentences > 0
                      ? Math.round((row.studied / row.authoredSentences) * 100)
                      : 0;
                  return (
                    <div
                      key={row.level}
                      className="p-3 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800"
                    >
                      <div className="flex items-center justify-between text-xs font-mono-tabular">
                        <span className="font-bold text-stone-900 dark:text-white">
                          {row.level}
                        </span>
                        <span className="text-stone-500 dark:text-slate-400">{pct}%</span>
                      </div>
                      <div className="mt-1 text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                        {t3(
                          lang,
                          `${row.studied}/${row.authoredSentences} studied`,
                          `${row.studied}/${row.authoredSentences} 학습`,
                          `${row.studied}/${row.authoredSentences} gelernt`
                        )}
                      </div>
                      <div className="mt-1.5 w-full h-1.5 bg-[#DFD6C7] dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C83E2B] origin-left"
                          style={{ transform: `scaleX(${pct / 100})` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Retention State Classification & Grade Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card Retention Stages */}
            <div className="lg:col-span-7 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, 'Spaced-Repetition Retention Breakdown', '간격 반복 기억 정착 단계', 'SRS-Behaltensstufen')}
              </h2>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  'Sentences are classified by actual review intervals. A sentence is marked Mastered after at least 3 successful reviews and an interval of 14+ days.',
                  '실제 복습 간격 기준으로 문장을 분류합니다. 최소 3회 이상 성공적으로 복습하고 간격이 14일 이상이면 숙달 완료로 표시됩니다.',
                  'Sätze werden nach ihrem tatsächlichen Wiederholungsintervall eingeteilt. Ab mindestens 3 erfolgreichen Wiederholungen und einem Intervall von 14+ Tagen gilt ein Satz als beherrscht.'
                )}
              </p>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono-tabular">
                <div className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 rounded-xl border border-[#E2D9C5] dark:border-slate-800">
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, 'Unseen', '미학습', 'Ungelernt')}
                  </div>
                  <div className="mt-1 text-xl font-bold text-stone-900 dark:text-white">
                    {stats.unseen}
                  </div>
                </div>
                <div className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 rounded-xl border border-[#E2D9C5] dark:border-slate-800">
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, 'New Today', '오늘 신규', 'Heute neu')}
                  </div>
                  <div className="mt-1 text-xl font-bold text-sky-700 dark:text-sky-400">
                    {stats.newToday}
                  </div>
                </div>
                <div className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 rounded-xl border border-[#E2D9C5] dark:border-slate-800">
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, 'Early Learning', '초기 학습', 'Anfangsphase')}
                  </div>
                  <div className="mt-1 text-xl font-bold text-stone-900 dark:text-white">
                    {stats.learning}
                  </div>
                </div>
                <div className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 rounded-xl border border-[#E2D9C5] dark:border-slate-800">
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, 'Progressing (3d+)', '안정 진행 (3일+)', 'Gefestigt (3 T.+)')}
                  </div>
                  <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                    {stats.progressing}
                  </div>
                </div>
                <div className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 rounded-xl border border-[#E2D9C5] dark:border-slate-800">
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, 'Needs Practice', '집중 연습 필요', 'Übungsbedarf')}
                  </div>
                  <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                    {stats.difficult}
                  </div>
                </div>
                <div className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 rounded-xl border border-[#E2D9C5] dark:border-slate-800">
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, 'Mastered (14d+)', '숙달 완료 (14일+)', 'Beherrscht (14 T.+)')}
                  </div>
                  <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                    {stats.mastered}
                  </div>
                </div>
              </div>
            </div>

            {/* Review Grade Distribution */}
            <div className="lg:col-span-5 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(lang, 'Hanko Grade Distribution (評価内訳)', '도장 평가 분포 (評価内訳)', 'Hanko-Bewertungsverteilung (評価内訳)')}
                </h2>
                <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    'Self-evaluation responses recorded across all study sessions.',
                    '모든 학습 세션에서 기록된 자가 평가 응답 비율입니다.',
                    'Selbsteinschätzungen über alle bisherigen Lernsitzungen hinweg.'
                  )}
                </p>

                {stats.totalGradedReviews === 0 ? (
                  <div className="mt-8 py-8 text-center text-xs text-stone-400 dark:text-slate-500">
                    {t3(
                      lang,
                      'No graded reviews recorded yet. Grade flashcards in Study mode to see your accuracy distribution.',
                      '아직 기록된 평가 내역이 없습니다. 학습 모드에서 플래시카드를 평가하면 정확도 분포가 표시됩니다.',
                      'Noch keine bewerteten Wiederholungen vorhanden. Bewerte Lernkarten im Lernmodus, um deine Verteilung zu sehen.'
                    )}
                  </div>
                ) : (
                  <div className="mt-5 space-y-3 font-mono-tabular">
                    {[
                      { label: t3(lang, '優 Easy', '優 쉬움', '優 Leicht'), count: stats.easyTotal, color: 'bg-sky-600' },
                      { label: t3(lang, '良 Good', '良 좋음', '良 Gut'), count: stats.goodTotal, color: 'bg-emerald-600' },
                      { label: t3(lang, '難 Hard', '難 어려움', '難 Schwer'), count: stats.hardTotal, color: 'bg-amber-600' },
                      { label: t3(lang, '再 Again', '再 다시', '再 Nochmal'), count: stats.againTotal, color: 'bg-[#C83E2B]' },
                    ].map((row) => {
                      const pct =
                        stats.totalGradedReviews > 0
                          ? Math.round((row.count / stats.totalGradedReviews) * 100)
                          : 0;
                      return (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-semibold text-stone-800 dark:text-slate-200">
                              {row.label}
                            </span>
                            <span className="text-stone-500 dark:text-slate-400">
                              {row.count} ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-[#EFE9DC] dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${row.color} transition-transform duration-200 origin-left`}
                              style={{
                                transform: `scaleX(${
                                  stats.totalGradedReviews > 0
                                    ? row.count / stats.totalGradedReviews
                                    : 0
                                })`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6DEC8] dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400 flex items-center justify-between font-mono-tabular">
                <span>{t3(lang, 'Total Reviews Logged', '누적 평가 횟수', 'Gesamte Bewertungen')}</span>
                <span className="font-semibold text-stone-900 dark:text-white">
                  {stats.totalGradedReviews}
                </span>
              </div>
            </div>
          </div>

          {/* 14-Day Activity Chart */}
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(lang, '14-Day Study Activity', '최근 14일 학습 활동', '14-Tage-Lernaktivität')}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    'Daily total of new sentences learned, SRS reviews completed, and free practice cards.',
                    '신규 학습 문장, SRS 복습 완료, 자유 연습 카드의 일별 합계입니다.',
                    'Tägliche Summe aus neuen Sätzen, abgeschlossenen SRS-Wiederholungen und freien Übungskarten.'
                  )}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-7 sm:grid-cols-14 gap-2 items-end h-36 pt-4">
              {recentDays.map((day) => {
                const heightPct = Math.max(6, Math.round((day.total / maxDailyTotal) * 100));
                return (
                  <div
                    key={day.date}
                    className="flex flex-col items-center gap-1.5 h-full justify-end"
                  >
                    <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                      {day.total > 0 ? day.total : ''}
                    </div>
                    <div className="w-full bg-[#EFE9DC] dark:bg-slate-800 rounded-md h-24 flex items-end overflow-hidden">
                      <div
                        className={`w-full rounded-md transition-all ${
                          day.total > 0
                            ? 'bg-[#C83E2B] dark:bg-rose-500'
                            : 'bg-[#DFD6C7]/60 dark:bg-slate-800'
                        }`}
                        style={{ height: `${day.total > 0 ? heightPct : 4}%` }}
                        title={t3(
                          lang,
                          `${day.date}: ${day.newStudied} new, ${day.reviews} reviews, ${day.practice} practice`,
                          `${day.date}: 신규 ${day.newStudied}, 복습 ${day.reviews}, 연습 ${day.practice}`,
                          `${day.date}: ${day.newStudied} neu, ${day.reviews} Wdh., ${day.practice} Übungen`
                        )}
                      />
                    </div>
                    <div className="text-[10px] font-mono-tabular text-stone-500 dark:text-slate-400">
                      {day.shortDate}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 30-DAY FORECAST & LEECH CLINIC */}
      {activeTab === 'forecast' && (
        <div className="mt-6 space-y-6">
          {/* 30-Day SRS Review Workload Forecast Calendar */}
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
                  <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(lang, '30-Day Spaced-Repetition Forecast', '30일 간격 반복 복습 예측', '30-Tage-SRS-Prognose')}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    `Projected daily review workload across the next 30 calendar days based on your SM-2 intervals (${totalUpcoming30Days} total scheduled reviews).`,
                    `현재 SM-2 복습 간격에 따라 향후 30일간 예정된 일별 복습량입니다 (총 ${totalUpcoming30Days}건 예정).`,
                    `Prognostizierte tägliche Wiederholungsmenge der nächsten 30 Tage auf Basis deiner SM-2-Intervalle (insgesamt ${totalUpcoming30Days} geplant).`
                  )}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-2">
              {forecastDays.map((day) => {
                const intensityPct =
                  day.dueCount > 0
                    ? Math.max(15, Math.round((day.dueCount / maxForecastCount) * 100))
                    : 0;
                return (
                  <div
                    key={day.date}
                    title={t3(
                      lang,
                      `${day.date}: ${day.dueCount} reviews scheduled`,
                      `${day.date}: 복습 ${day.dueCount}건 예정`,
                      `${day.date}: ${day.dueCount} Wiederholungen geplant`
                    )}
                    className={`p-2.5 rounded-xl border flex flex-col justify-between font-mono-tabular ${
                      day.dayOffset === 0
                        ? 'border-[#C83E2B] bg-rose-50/40 dark:bg-rose-950/30'
                        : 'border-[#E2D9C5] dark:border-slate-800 bg-[#F6F1E6] dark:bg-slate-900'
                    }`}
                  >
                    <div className="text-[10px] text-stone-500 dark:text-slate-400">
                      {day.dayOffset === 0 ? t3(lang, 'Today', '오늘', 'Heute') : day.shortDate}
                    </div>
                    <div
                      className={`mt-1.5 text-sm font-bold ${
                        day.dueCount > 0
                          ? 'text-stone-900 dark:text-white'
                          : 'text-stone-400 dark:text-slate-600'
                      }`}
                    >
                      {day.dueCount}
                    </div>
                    <div className="mt-1.5 w-full h-1 bg-[#DFD6C7] dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#C83E2B] dark:bg-rose-500"
                        style={{ width: `${intensityPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Leech Detection & Remedial Clinic */}
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(
                      lang,
                      `Leech & Difficult Sentence Clinic (${leechSentences.length})`,
                      `취약 문장 집중 클리닉 (${leechSentences.length})`,
                      `Problemkarten- & Intensivklinik (${leechSentences.length})`
                    )}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    'Sentences with repeated lapses or low ease factors are automatically flagged here for targeted particle and scramble remediation.',
                    '반복 오답이 누적되거나 난이도 계수가 낮아진 문장을 자동으로 선별해 조사·배열 집중 보강 훈련을 제공합니다.',
                    'Sätze mit wiederholten Fehlern oder niedrigem Leichtigkeitfaktor werden hier automatisch für gezieltes Partikel- und Satzbautraining gesammelt.'
                  )}
                </p>
              </div>

              {leechSentences.length > 0 && onStartStudy && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onStartStudy({
                        mode: 'free_practice',
                        practiceFormat: 'particle_cloze',
                        customSet: leechSentences,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {t3(
                        lang,
                        `Start Remedial Particle Drill (${leechSentences.length})`,
                        `취약 문장 조사 집중 드릴 (${leechSentences.length})`,
                        `Partikel-Aufholtraining starten (${leechSentences.length})`
                      )}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onStartStudy({
                        mode: 'free_practice',
                        practiceFormat: 'flashcard',
                        customSet: leechSentences,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#EFE9DC] dark:bg-stone-800 hover:bg-[#E5DEC9] dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{t3(lang, 'Review as Flashcards', '플래시카드로 복습', 'Als Lernkarten wiederholen')}</span>
                  </button>
                </div>
              )}
            </div>

            {leechSentences.length === 0 ? (
              <div className="mt-4 p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  'No leech or high-lapse sentences detected right now. Keep grading honestly during your daily reviews—any sentence you miss repeatedly will appear here for targeted practice.',
                  '현재 반복 오답이 누적된 취약 문장이 없습니다. 일일 복습에서 솔직하게 평가하면 자주 틀리는 문장이 이곳에 자동 등록됩니다.',
                  'Aktuell wurden keine Problemkarten erkannt. Bewerte bei deinen täglichen Wiederholungen ehrlich — wiederholt verfehlte Sätze erscheinen hier für gezieltes Training.'
                )}
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                {leechSentences.slice(0, 8).map((item) => {
                  const rec = appState.records[item.id];
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div
                          lang="ja"
                          className="text-base font-jp-serif font-semibold text-stone-900 dark:text-white"
                        >
                          <FuriganaText
                            segments={item.segments}
                            showFurigana={true}
                            highlightParticles={true}
                          />
                        </div>
                        <div
                          lang={lang}
                          className="text-xs text-stone-600 dark:text-slate-400 mt-0.5"
                        >
                          {getSentenceTranslation(item, lang)}
                        </div>
                      </div>
                      <div className="text-right font-mono-tabular text-xs shrink-0">
                        <div className="font-semibold text-amber-700 dark:text-amber-400">
                          {t3(
                            lang,
                            `${rec?.lapses || 0} lapses`,
                            `오답 ${rec?.lapses || 0}회`,
                            `${rec?.lapses || 0} Fehlschläge`
                          )}
                        </div>
                        <div className="text-stone-400 dark:text-slate-500">
                          {t3(
                            lang,
                            `Ease ${rec?.easeFactor.toFixed(2)}`,
                            `난이도 ${rec?.easeFactor.toFixed(2)}`,
                            `Faktor ${rec?.easeFactor.toFixed(2)}`
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: KYOTO GOSHUINCHŌ (御朱印帳) TEMPLE STAMP BOOK & HANKO SEALS */}
      {activeTab === 'seals' && (
        <div className="mt-6 space-y-6">
          {/* Goshuinchō Woodblock Banner Header */}
          <div className="relative overflow-hidden rounded-2xl border border-[#DFD6C7] dark:border-slate-800 bg-stone-900">
            <div className="h-40 sm:h-48 w-full relative overflow-hidden">
              {!goshuinImgError ? (
                <img
                  src={GOSHUINCHO_HERO_IMAGE}
                  alt={t3(
                    lang,
                    'Traditional Kyoto Goshuincho accordion temple stamp book with calligraphy brush and vermilion seal',
                    '전통 교토 고슈인초 병풍식 인장첩과 붓, 주홍 인장',
                    'Traditionelles Kyoto-Goshuinchō-Leporello-Stempelbuch mit Kalligrafiepinsel und zinnoberrotem Siegel'
                  )}
                  referrerPolicy="no-referrer"
                  onError={() => setGoshuinImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-[#2B1B17] via-[#3E241B] to-[#1C1815]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />

              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-amber-300 tracking-wider">
                      {t3(
                        lang,
                        '京都・御朱印帳コレクション · KYOTO TEMPLE STAMP BOOK',
                        '京都・御朱印帳コレクション · 교토 고슈인초 인장첩',
                        '京都・御朱印帳コレクション · KYOTO-TEMPELSTEMPELBUCH'
                      )}
                    </div>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                      {t3(
                        lang,
                        'Bunshō Goshuinchō (文章御朱印帳)',
                        '분쇼 고슈인초 (文章御朱印帳)',
                        'Bunshō Goshuinchō (文章御朱印帳)'
                      )}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-stone-200 max-w-2xl">
                      {lang === 'ko' ? (
                        <>
                          일본에서는 사찰과 신사를 순례하며 병풍식 <em>고슈인초(御朱印帳)</em>에 먹글씨와 주홍 인장을 모읍니다. 각 단원과 마일스톤을 완수해 나만의 인장첩을 채워 보세요.
                        </>
                      ) : lang === 'de' ? (
                        <>
                          In Japan sammeln Pilger handgeschriebene Kalligrafie und zinnoberrote Siegel in einem Leporello-<em>Goshuinchō</em>. Schließe Einheiten und Meilensteine ab, um alle Seiten deines Stempelbuchs zu füllen.
                        </>
                      ) : (
                        <>
                          In Japan, pilgrims collect hand-brushed calligraphy and vermilion ink stamps
                          in an accordion-fold <em>Goshuinchō</em>. Complete units and milestones to
                          fill all pages of your stamp book.
                        </>
                      )}
                    </p>
                  </div>

                  <HankoSeal text="奉拝" subText="御朱印" size="lg" shape="square" variant="vermilion" />
                </div>
              </div>
            </div>
          </div>

          {/* Milestone Hanko Seals */}
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
                  <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(
                      lang,
                      `Special Milestone Hanko Seals (特別印鑑 · ${unlockedBadgesCount}/${milestoneBadges.length})`,
                      `특별 마일스톤 도장 (特別印鑑 · ${unlockedBadgesCount}/${milestoneBadges.length})`,
                      `Meilenstein-Hanko-Siegel (特別印鑑 · ${unlockedBadgesCount}/${milestoneBadges.length})`
                    )}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    'Commemorative seals awarded for streaks, dialogue completion, and level mastery.',
                    '연속 학습, 회화 완수, 과정 숙달을 달성할 때마다 수여되는 기념 인장입니다.',
                    'Ehrensiegel für Lernserien, abgeschlossene Texte und Stufenbeherrschung.'
                  )}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {milestoneBadges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border flex items-start gap-3.5 transition-colors ${
                    badge.unlocked
                      ? 'border-[#C83E2B]/80 bg-rose-50/35 dark:bg-rose-950/25'
                      : 'border-[#E2D9C5] dark:border-slate-800 bg-[#F6F1E6]/70 dark:bg-slate-900/60 opacity-75'
                  }`}
                >
                  <HankoSeal
                    text={badge.japaneseStamp}
                    size="md"
                    shape="circle"
                    variant={badge.unlocked ? 'vermilion' : 'muted'}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <div className="text-xs font-bold text-stone-900 dark:text-white truncate">
                        {badge.title}
                      </div>
                      {badge.unlocked && (
                        <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                          {t3(lang, '押印済', '획득', 'Gesiegelt')}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-stone-600 dark:text-slate-400 leading-relaxed">
                      {badge.description}
                    </p>
                    <div className="mt-2 text-[11px] font-mono-tabular font-semibold text-stone-500 dark:text-slate-400">
                      {badge.progressText}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Course-Filtered Goshuinchō (御朱印帳) Stamp Pages across all 112 Units */}
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(
                    lang,
                    `Goshuinchō Accordion Pages (${goshuinLevelFilter} · 112 Total Units)`,
                    `고슈인초 단원 인장 페이지 (${goshuinLevelFilter} · 전체 112단원)`,
                    `Goshuinchō-Einheitsseiten (${goshuinLevelFilter} · 112 Einheiten gesamt)`
                  )}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    'Select a course (A1.1–C1.2) to inspect its unit stamps. Studying sentences ink-brushes the calligraphy; completing the unit stamps the vermilion seal.',
                    '과정(A1.1–C1.2)을 선택해 단원별 인장을 확인하세요. 문장을 학습하면 먹글씨가 채워지고, 단원을 완료하면 주홍 인장이 찍힙니다.',
                    'Wähle einen Kurs (A1.1–C1.2), um seine Einheitsstempel anzusehen. Gelernte Sätze tuschen die Kalligrafie; der Abschluss prägt das zinnoberrote Siegel.'
                  )}
                </p>
              </div>
              <select
                aria-label={t3(
                  lang,
                  'Filter Goshuincho pages by course',
                  '과정별 고슈인초 페이지 필터',
                  'Goshuinchō-Seiten nach Kurs filtern'
                )}
                value={goshuinLevelFilter}
                onChange={(e) => setGoshuinLevelFilter(e.target.value as LevelId)}
                className="bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-stone-900 dark:text-white self-start"
              >
                {ALL_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {t3(lang, `${lvl} Course Stamps`, `${lvl} 과정 인장`, `${lvl}-Kursstempel`)}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CURRICULUM_UNITS.filter((u) => u.level === goshuinLevelFilter).map((rawUnit) => {
                const u = localizeUnit(rawUnit, lang);
                const unitItems = SENTENCES_BY_UNIT[u.id] || [];
                const studiedCount = unitItems.filter((s) =>
                  Boolean(appState.records[s.id])
                ).length;
                const masteredCount = unitItems.filter(
                  (s) => classifyCardState(appState.records[s.id], todayStr) === 'mastered'
                ).length;
                const pct =
                  unitItems.length > 0
                    ? Math.round((studiedCount / unitItems.length) * 100)
                    : 0;
                const isStarted = studiedCount > 0;
                const isCompleted = studiedCount === unitItems.length && unitItems.length > 0;

                const goshuin = UNIT_GOSHUIN_STAMPS[u.id] || {
                  unitId: u.id,
                  ordinalKanji: `第${u.unitNumber}番`,
                  calligraphyKanji: u.japaneseSubtitle.slice(0, 2),
                  shrineTitle: u.japaneseSubtitle,
                  sealStamp: '修練之印',
                };

                return (
                  <div
                    key={u.id}
                    className={`relative overflow-hidden rounded-xl border-2 p-4 flex flex-col justify-between min-h-[210px] transition-colors ${
                      isCompleted
                        ? 'border-[#B48327] bg-[#FDF9EE] dark:bg-[#1B1814] shadow-xs'
                        : isStarted
                        ? 'border-[#C83E2B]/60 bg-[#FAF6EC] dark:bg-[#161B26]'
                        : 'border-[#E2D9C5] dark:border-slate-800 bg-[#F6F1E6]/55 dark:bg-slate-900/50 opacity-80'
                    }`}
                  >
                    <WagaraPattern
                      pattern="seigaiha"
                      opacity={isCompleted ? 0.055 : 0.025}
                      className="text-amber-800 dark:text-amber-300"
                    />
                    <ShojiCornerFrames />

                    {/* Top Row: Ordinal & Vermilion Stamp */}
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <div>
                        <span
                          lang="ja"
                          className="font-jp-serif text-xs font-bold text-stone-600 dark:text-slate-400"
                        >
                          {goshuin.ordinalKanji} · {u.level}
                        </span>
                        <div className="text-xs font-bold text-stone-900 dark:text-white truncate max-w-[140px]">
                          {u.title}
                        </div>
                      </div>

                      <HankoSeal
                        text={goshuin.sealStamp.slice(0, 2)}
                        subText={goshuin.sealStamp.slice(2, 4)}
                        size="sm"
                        shape="square"
                        variant={isCompleted ? 'vermilion' : isStarted ? 'gold' : 'muted'}
                      />
                    </div>

                    {/* Center: Grand Sumi Brush Calligraphy + Vermilion Shrine Seal */}
                    <div className="relative z-10 my-3 py-2 flex items-center justify-center">
                      {isStarted && (
                        <div
                          aria-hidden="true"
                          className="absolute w-14 h-14 rounded-full border-2 border-[#C83E2B]/35 dark:border-rose-500/35 rotate-[-8deg] flex items-center justify-center"
                        >
                          <span
                            lang="ja"
                            className="font-jp-serif text-[9px] font-bold text-[#C83E2B]/45 dark:text-rose-400/45"
                          >
                            {goshuin.shrineTitle}
                          </span>
                        </div>
                      )}
                      <div
                        lang="ja"
                        className={`relative font-jp-serif text-3xl font-extrabold tracking-widest select-none ${
                          isStarted
                            ? 'text-stone-900 dark:text-amber-50'
                            : 'text-stone-300 dark:text-slate-700'
                        }`}
                      >
                        {goshuin.calligraphyKanji}
                      </div>
                    </div>

                    {/* Bottom Row: Coverage & Quick Study */}
                    <div className="relative z-10 pt-2.5 border-t border-[#E6DEC8] dark:border-slate-800/80">
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-stone-600 dark:text-slate-400 mb-1.5">
                        <span>
                          {t3(
                            lang,
                            `${studiedCount}/${unitItems.length} studied`,
                            `${studiedCount}/${unitItems.length} 학습`,
                            `${studiedCount}/${unitItems.length} gelernt`
                          )}
                        </span>
                        <span>
                          {t3(lang, `${masteredCount} mastered`, `${masteredCount} 숙달`, `${masteredCount} beherrscht`)}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-[#E2D9C5] dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C83E2B] origin-left"
                          style={{ transform: `scaleX(${pct / 100})` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

