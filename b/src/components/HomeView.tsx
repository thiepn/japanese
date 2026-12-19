import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Dumbbell,
  Flame,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { localizeUnit } from '../data/curriculumKoreanOverlay';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { OMIKUJI_PROVERBS, OmikujiProverbItem, localizeOmikuji } from '../data/japaneseCulture';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES } from '../data/sentences';
import { CURRICULUM_UNITS } from '../data/units';
import {
  CurriculumSubTab,
  LevelId,
  PersistedAppState,
  SeasonalTheme,
} from '../types/curriculum';
import { playJapaneseChime, speakJapaneseSentence } from '../utils/audio';
import { DailyPlanItem, buildDailyPlan } from '../utils/dailyPlanner';
import { WorkoutDurationMinutes, buildGuidedWorkoutPlan } from '../utils/dailyWorkout';
import { t3 } from '../utils/i18n';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import {
  calculateStudyStreak,
  classifyCardState,
  getLocalDateString,
  getWeeklyGoalStats,
} from '../utils/srs';
import { FuriganaText } from './FuriganaText';
import {
  HankoSeal,
  SEASONAL_THEMES,
  ShojiCornerFrames,
  WagaraPattern,
} from './JapaneseMotifs';
import { PracticeHubTab } from './PracticeView';
import { StudyLaunchConfig } from './StudyView';

interface HomeViewProps {
  appState: PersistedAppState;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onStartDailyWorkout?: (duration: WorkoutDurationMinutes) => void;
  onSelectLevel: (level: LevelId) => void;
  onSelectSeasonalTheme?: (season: SeasonalTheme) => void;
  onNavigateToCurriculum: (subTab?: CurriculumSubTab, dialogueUnitId?: string) => void;
  onOpenUnitGrammar: (unitId: string) => void;
  onOpenReadingAcademy?: (readingId?: string) => void;
  onNavigateToLibrary: (favoritesOnly?: boolean) => void;
  onSaveOmikujiDraw?: (proverbId: string, dateStr: string) => void;
  // Bunshō 3.0 Today unified callbacks
  onOpenProgress?: () => void;
  onOpenUnitWorkspace?: (unitId: string) => void;
  onOpenReview?: () => void;
  onOpenPractice?: (tab?: PracticeHubTab) => void;
  onResumeCheckpoint?: (checkpoint: ResumableSessionCheckpoint) => void;
  onDismissCheckpoint?: (checkpointId: string) => void;
}

const KYOTO_HERO_IMAGE = '/src/assets/images/kyoto_study_pavilion_hero_1794960349061.jpg';

export const HomeView: React.FC<HomeViewProps> = ({
  appState,
  onStartStudy,
  onStartDailyWorkout,
  onSelectSeasonalTheme,
  onNavigateToCurriculum,
  onOpenReadingAcademy,
  onNavigateToLibrary,
  onSaveOmikujiDraw,
  onOpenProgress,
  onOpenUnitWorkspace,
  onOpenReview,
  onOpenPractice,
  onResumeCheckpoint,
  onDismissCheckpoint,
}) => {
  const lang = appState.settings.uiLanguage || 'en';
  const todayStr = getLocalDateString();
  const [heroImgError, setHeroImgError] = useState(false);
  const [workoutDuration, setWorkoutDuration] = useState<WorkoutDurationMinutes>(10);

  const dailyPlan = useMemo(
    () => buildDailyPlan(appState, todayStr),
    [appState, todayStr]
  );

  const workoutPreview = useMemo(
    () => buildGuidedWorkoutPlan(appState, workoutDuration, todayStr, lang),
    [appState, workoutDuration, todayStr, lang]
  );

  const recommendedUnitRaw = useMemo(
    () =>
      CURRICULUM_UNITS.find((u) => u.id === dailyPlan.recommendedUnitId) || CURRICULUM_UNITS[0],
    [dailyPlan.recommendedUnitId]
  );
  const recommendedUnit = useMemo(
    () => localizeUnit(recommendedUnitRaw, lang),
    [recommendedUnitRaw, lang]
  );

  const initialProverbIndex = useMemo(() => {
    if (appState.lastOmikujiId) {
      const idx = OMIKUJI_PROVERBS.findIndex((p) => p.id === appState.lastOmikujiId);
      if (idx >= 0) return idx;
    }
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash = (hash * 31 + todayStr.charCodeAt(i)) % OMIKUJI_PROVERBS.length;
    }
    return Math.abs(hash) % OMIKUJI_PROVERBS.length;
  }, [appState.lastOmikujiId, todayStr]);

  const [omikujiIndex, setOmikujiIndex] = useState<number>(initialProverbIndex);
  const [omikujiDrawnAnimation, setOmikujiDrawnAnimation] = useState<boolean>(false);
  const omikujiTimerRef = React.useRef<number | null>(null);

  useEffect(() => {
    setOmikujiIndex(initialProverbIndex);
  }, [initialProverbIndex]);

  useEffect(() => {
    return () => {
      if (omikujiTimerRef.current !== null) {
        window.clearTimeout(omikujiTimerRef.current);
      }
    };
  }, []);

  const activeOmikujiRaw: OmikujiProverbItem =
    OMIKUJI_PROVERBS[omikujiIndex] || OMIKUJI_PROVERBS[0];
  const activeOmikuji = useMemo(
    () => localizeOmikuji(activeOmikujiRaw, lang),
    [activeOmikujiRaw, lang]
  );

  const handleDrawNewOmikuji = () => {
    playJapaneseChime('omikuji', appState.settings.soundEffectsEnabled);
    const nextIdx = (omikujiIndex + 1) % OMIKUJI_PROVERBS.length;
    setOmikujiIndex(nextIdx);
    setOmikujiDrawnAnimation(true);
    if (omikujiTimerRef.current !== null) {
      window.clearTimeout(omikujiTimerRef.current);
    }
    omikujiTimerRef.current = window.setTimeout(() => setOmikujiDrawnAnimation(false), 300);
    const nextProverb = OMIKUJI_PROVERBS[nextIdx];
    if (nextProverb && onSaveOmikujiDraw) {
      onSaveOmikujiDraw(nextProverb.id, todayStr);
    }
  };

  const handleSpeakProverb = (text: string) => {
    speakJapaneseSentence(
      text,
      appState.settings.audioSpeed,
      undefined,
      undefined,
      undefined,
      appState.settings.preferredVoiceURI
    );
  };

  const totalStudied = Object.keys(appState.records).length;
  const totalMastered = useMemo(
    () =>
      Object.values(appState.records).filter(
        (r) => classifyCardState(r, todayStr) === 'mastered'
      ).length,
    [appState.records, todayStr]
  );

  const todayLog = appState.dailyLogs[todayStr] || {
    date: todayStr,
    newStudiedCount: 0,
    reviewsCompletedCount: 0,
    practiceCount: 0,
    grades: { again: 0, hard: 0, good: 0, easy: 0 },
  };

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

  const totalReadingsPassed = useMemo(() => {
    const set = new Set<string>(appState.completedDialogues || []);
    for (const [id, rec] of Object.entries(appState.readingAssessments || {})) {
      if (rec.passed) set.add(id);
    }
    return set.size;
  }, [appState.completedDialogues, appState.readingAssessments]);

  const executePlanAction = (item: DailyPlanItem) => {
    const act = item.action;
    if (act.type === 'resume_checkpoint') {
      if (onResumeCheckpoint) {
        onResumeCheckpoint(act.checkpoint);
      }
      return;
    }
    if (act.type === 'launch_study') {
      onStartStudy({
        mode: act.config.mode,
        level: act.config.level,
        unitId: act.config.unitId,
        practiceFormat: act.config.practiceFormat,
        favoritesOnly: act.config.favoritesOnly,
        customSet: act.config.customSet,
      });
      return;
    }
    if (act.type === 'open_screen') {
      if (act.screen === 'review') {
        if (onOpenReview) onOpenReview();
        return;
      }
      if (act.screen === 'unit' && act.unitId) {
        if (onOpenUnitWorkspace) onOpenUnitWorkspace(act.unitId);
        else onNavigateToCurriculum('units');
        return;
      }
      if (act.screen === 'reading') {
        onOpenReadingAcademy?.(act.readingId);
        return;
      }
      if (act.screen === 'practice') {
        onOpenPractice?.('sentences');
        return;
      }
      onNavigateToCurriculum('units');
    }
  };

  const primaryAction = dailyPlan.primaryContinueAction;
  const totalDue = dailyPlan.dueSentencesCount + dailyPlan.dueGrammarCount;
  const checkpoint = dailyPlan.resumableCheckpoint;

  const focus = appState.settings.academyFocus || {
    sentenceCourse: appState.settings.selectedLevel,
    grammarCourse: appState.settings.selectedLevel,
    readingCourse: appState.settings.selectedLevel,
  };

  return (
    <div
      data-testid="today-view"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-7 md:py-9 pb-24 md:pb-16 space-y-7"
    >
      {/* SECTION 1: STREAMLINED CONTINUE LEARNING HERO */}
      <section
        aria-label={t3(lang, 'Today continue learning', '오늘의 학습 시작', 'Heute weiterlernen')}
        className="relative overflow-hidden bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl shadow-xs"
      >
        <WagaraPattern pattern="seigaiha" opacity={0.04} className="text-stone-900 dark:text-slate-200" />
        <ShojiCornerFrames />

        {/* Atmospheric Kyoto Banner */}
        <div className="relative min-h-[11.25rem] sm:min-h-[10.5rem] w-full overflow-hidden border-b border-[#DFD6C7] dark:border-slate-800 bg-stone-900 flex flex-col justify-end">
          {!heroImgError ? (
            <img
              src={KYOTO_HERO_IMAGE}
              alt={t3(
                lang,
                'Traditional Japanese Kyoto wooden study pavilion overlooking cherry blossoms and Mount Fuji at sunset',
                '벚꽃과 후지산이 보이는 해질녘 교토 전통 목조 서원',
                'Traditioneller japanischer Holzpavillon in Kyoto mit Blick auf Kirschblüten und den Berg Fuji bei Sonnenuntergang'
              )}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#2B1B17] via-[#4A2520] to-[#1E3A5F] flex items-center justify-center">
              <span lang="ja" className="font-jp-serif text-3xl text-amber-100/80">
                京都・文章道場
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />

          <div className="relative z-10 px-4 sm:px-7 pt-14 sm:pt-12 pb-4 flex items-end justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-amber-200 font-semibold">
                <span>
                  {t3(lang, 'Today’s Japanese Study', '오늘의 일본어 학습', 'Heutiges Japanisch-Training')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {focus.sentenceCourse} / {focus.grammarCourse} / {focus.readingCourse}
                </span>
              </div>
              <div
                lang={lang === 'ko' ? 'ko' : lang === 'de' ? 'de' : 'ja'}
                className="mt-1 font-jp-serif text-xs sm:text-sm text-stone-100 tracking-wide leading-snug"
              >
                {t3(
                  lang,
                  '「日日是好日」 — Unified A1.1–C1.2 Sentence, Grammar, Reading & Active Production',
                  '「日日是好日」 — A1.1–C1.2 문장·문법·독해·능동 회화 통합 환경',
                  '「日日是好日」 — Ganzheitliches A1.1–C1.2 Satz-, Grammatik-, Lese- & Aktivtraining'
                )}
              </div>
            </div>
            <div className="shrink-0">
              <HankoSeal text="文章" subText="道場" size="sm" shape="square" variant="vermilion" />
            </div>
          </div>

          {onSelectSeasonalTheme && (
            <div
              aria-label={t3(
                lang,
                'Japanese Seasonal Atmosphere',
                '일본 사계절 테마',
                'Japanische Jahreszeiten-Atmosphäre'
              )}
              className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 p-1 rounded-xl bg-black/55 backdrop-blur-xs border border-white/15"
            >
              {SEASONAL_THEMES.map((s) => {
                const isActive = (appState.settings.seasonalTheme || 'classic') === s.id;
                const sLabel = t3(lang, s.label, s.labelKo, s.labelDe);
                return (
                  <button
                    key={s.id}
                    type="button"
                    title={sLabel}
                    onClick={() => onSelectSeasonalTheme(s.id)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-jp-serif font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#C83E2B] text-white'
                        : 'text-stone-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {s.kanji}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Continue Learning Focal Anchor */}
        <div className="relative z-10 p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
                {t3(
                  lang,
                  '本日の修練 · Continue Learning',
                  '本日の修練 · 바로 이어서 학습하기',
                  '本日の修練 · Weiterlernen'
                )}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                {t3(lang, primaryAction.titleEn, primaryAction.titleKo, primaryAction.titleDe)}
              </h1>
              <p className="text-sm text-stone-600 dark:text-slate-300 max-w-xl leading-relaxed">
                {t3(lang, primaryAction.subtitleEn, primaryAction.subtitleKo, primaryAction.subtitleDe)}
              </p>
            </div>

            {appState.favorites.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigateToLibrary(true)}
                className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:border-[#C83E2B] cursor-pointer shrink-0"
              >
                <Bookmark className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                <span>
                  {t3(
                    lang,
                    `${appState.favorites.length} Saved`,
                    `저장 문장 ${appState.favorites.length}`,
                    `${appState.favorites.length} Gespeichert`
                  )}
                </span>
              </button>
            )}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="today-primary-cta"
              onClick={() => executePlanAction(primaryAction)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#C83E2B] hover:bg-[#B03221] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              <Play className="w-4 h-4" />
              <span>
                {(() => {
                  const title = t3(lang, primaryAction.titleEn, primaryAction.titleKo, primaryAction.titleDe);
                  const countLabel = t3(
                    lang,
                    primaryAction.countLabelEn || '',
                    primaryAction.countLabelKo || '',
                    primaryAction.countLabelDe || ''
                  );
                  return countLabel ? `${title} (${countLabel})` : title;
                })()}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenUnitWorkspace
                  ? onOpenUnitWorkspace(recommendedUnitRaw.id)
                  : onNavigateToCurriculum('units')
              }
              className="inline-flex items-center gap-2 px-4 py-3 bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#E5DEC9] dark:hover:bg-slate-700 text-stone-900 dark:text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
              <span>
                {t3(
                  lang,
                  `Open ${recommendedUnit.level} Unit ${recommendedUnit.unitNumber}`,
                  `${recommendedUnit.level} 단원 ${recommendedUnit.unitNumber} 열기`,
                  `${recommendedUnit.level} Einheit ${recommendedUnit.unitNumber} öffnen`
                )}
              </span>
            </button>

            {onOpenPractice && (
              <button
                type="button"
                onClick={() => onOpenPractice('mixed')}
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-[#C83E2B] text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                <Dumbbell className="w-4 h-4" />
                <span>{t3(lang, 'Mixed Practice', '통합 능동 연습', 'Gemischtes Training')}</span>
              </button>
            )}
          </div>

          {/* One-Click Guided Daily Workout Bar (5 / 10 / 20 min) */}
          {onStartDailyWorkout && (
            <div
              data-testid="guided-workout-launcher"
              className="mt-2 p-4 rounded-xl bg-[#F6F1E6]/90 dark:bg-slate-900/90 border border-[#E2D9C5] dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3.5"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-[#C83E2B] dark:text-rose-400">
                    <Flame className="w-3.5 h-3.5" />
                    {t3(lang, 'Guided Daily Workout', '원클릭 가이드 일일 워크아웃', 'Geführtes Tages-Workout')}
                  </span>
                  <span aria-hidden="true" className="text-stone-400">·</span>
                  <span className="font-mono-tabular text-stone-600 dark:text-slate-400">
                    {t3(
                      lang,
                      `${workoutPreview.totalItems} items across ${workoutPreview.stages.length} stages`,
                      `${workoutPreview.stages.length}단계 총 ${workoutPreview.totalItems}항목`,
                      `${workoutPreview.totalItems} Aufgaben in ${workoutPreview.stages.length} Phasen`
                    )}
                  </span>
                </div>
                <div className="text-xs text-stone-600 dark:text-slate-400 font-mono-tabular">
                  {t3(
                    lang,
                    `${workoutPreview.summaryCounts.reviews} reviews · ${workoutPreview.summaryCounts.clinic} clinic/grammar · ${workoutPreview.summaryCounts.newInput} new · ${workoutPreview.summaryCounts.cooldown} cool-down`,
                    `복습 ${workoutPreview.summaryCounts.reviews} · 클리닉·문법 ${workoutPreview.summaryCounts.clinic} · 신규 ${workoutPreview.summaryCounts.newInput} · 마무리 ${workoutPreview.summaryCounts.cooldown}`,
                    `${workoutPreview.summaryCounts.reviews} Wiederh. · ${workoutPreview.summaryCounts.clinic} Klinik/Gramm. · ${workoutPreview.summaryCounts.newInput} neu · ${workoutPreview.summaryCounts.cooldown} Abschluss`
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  role="group"
                  aria-label={t3(lang, 'Workout duration', '워크아웃 시간 선택', 'Workout-Dauer')}
                  className="inline-flex items-center p-0.5 rounded-lg bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-700"
                >
                  {([5, 10, 20] as const).map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setWorkoutDuration(mins)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-mono-tabular font-semibold transition-colors cursor-pointer ${
                        workoutDuration === mins
                          ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-950'
                          : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {t3(lang, `${mins}m`, `${mins}분`, `${mins} Min.`)}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  data-testid="start-daily-workout-btn"
                  onClick={() => onStartDailyWorkout(workoutDuration)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 dark:bg-white hover:bg-stone-800 dark:hover:bg-stone-200 text-white dark:text-stone-950 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{t3(lang, 'Start Workout', '워크아웃 시작', 'Workout starten')}</span>
                </button>
              </div>
            </div>
          )}

          {/* Interrupted Session Checkpoint Banner (when present) */}
          {checkpoint && (
            <div
              data-testid="today-resume-checkpoint"
              className="mt-2 p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 text-xs">
                <RotateCcw className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                <div>
                  <span className="font-bold text-amber-950 dark:text-amber-100">
                    {t3(lang, 'Paused session ready: ', '중단한 세션 이어하기: ', 'Pausierte Sitzung bereit: ')}
                    {t3(lang, checkpoint.titleEn, checkpoint.titleKo, checkpoint.titleDe || checkpoint.titleEn)}
                  </span>
                  {typeof checkpoint.currentIndex === 'number' &&
                    Array.isArray(checkpoint.sentenceIds) && (
                      <span className="ml-2 font-mono-tabular text-amber-800 dark:text-amber-300">
                        ({checkpoint.currentIndex + 1}/{checkpoint.sentenceIds.length})
                      </span>
                    )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {onResumeCheckpoint && (
                  <button
                    type="button"
                    onClick={() => onResumeCheckpoint(checkpoint)}
                    className="px-3 py-1.5 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Resume', '이어서 하기', 'Fortsetzen')}
                  </button>
                )}
                {onDismissCheckpoint && (
                  <button
                    type="button"
                    aria-label={t3(lang, 'Dismiss checkpoint', '체크포인트 닫기', 'Zwischenstand schließen')}
                    onClick={() => onDismissCheckpoint(checkpoint.id)}
                    className="p-1.5 rounded-lg text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: DETERMINISTIC TODAY'S PLAN + PROGRESS SNAPSHOT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Today's Ordered Plan (3–5 items) */}
        <section
          aria-label={t3(lang, "Today's study plan", '오늘의 학습 계획', 'Heutiger Lernplan')}
          className="lg:col-span-7 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#ECE4D4] dark:border-slate-800">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, 'Today’s Study Plan', '오늘의 학습 순서', 'Heutiger Lernplan')}
              </h2>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  'Ordered locally from your due queues, unit progress, active retrieval, and reading focus.',
                  '복습 대기, 다음 단원, 능동 산출, 독해 흐름을 학습 기록에 따라 자동 정렬합니다.',
                  'Lokal geordnet nach fälligen Wiederholungen, Einheitsfortschritt, aktivem Abruf und Lesefokus.'
                )}
              </p>
            </div>
            <span className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400 shrink-0">
              {todayStr}
            </span>
          </div>

          <ol className="space-y-2.5" data-testid="today-plan-list">
            {dailyPlan.orderedPlan.map((step, idx) => {
              const stepCountLabel = t3(
                lang,
                step.countLabelEn || '',
                step.countLabelKo || '',
                step.countLabelDe || ''
              );
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => executePlanAction(step)}
                    className="w-full text-left p-3.5 rounded-xl bg-[#F6F1E6]/85 dark:bg-slate-900/80 border border-[#E2D9C5] dark:border-slate-800 hover:border-[#C83E2B] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-lg font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          idx === 0
                            ? 'bg-[#C83E2B] text-white'
                            : 'bg-[#EFE9DC] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-stone-900 dark:text-white">
                            {t3(lang, step.titleEn, step.titleKo, step.titleDe)}
                          </span>
                          {stepCountLabel && (
                            <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-[11px] font-mono-tabular font-semibold text-[#C83E2B] dark:text-rose-400">
                              {stepCountLabel}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-stone-600 dark:text-slate-400">
                          {t3(lang, step.subtitleEn, step.subtitleKo, step.subtitleDe)}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right: Honest Progress Summary & Drill-Down */}
        <section
          aria-label={t3(lang, 'Learning progress summary', '학습 진도 요약', 'Übersicht des Lernfortschritts')}
          className="lg:col-span-5 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECE4D4] dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              {t3(lang, 'Progress & Retention', '진도 및 기억 현황', 'Fortschritt & Behaltensleistung')}
            </h2>
            <span className="text-xs font-mono-tabular font-semibold text-[#C83E2B] dark:text-rose-400">
              {t3(lang, `${streakDays}d streak`, `${streakDays}일 연속`, `${streakDays} T. Serie`)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, 'Reviews Due', '복습 대기 (문장+문법)', 'Fällige Wiederholungen')}
              </div>
              <div className="mt-1 font-display text-2xl font-bold font-mono-tabular text-stone-900 dark:text-white">
                {totalDue}
              </div>
              <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  `${todayLog.reviewsCompletedCount} done today`,
                  `오늘 ${todayLog.reviewsCompletedCount} 완료`,
                  `Heute ${todayLog.reviewsCompletedCount} erledigt`
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, 'New Today', '오늘 신규 학습', 'Heute neu')}
              </div>
              <div className="mt-1 font-display text-2xl font-bold font-mono-tabular text-stone-900 dark:text-white">
                {todayLog.newStudiedCount}/{appState.settings.dailyNewTarget}
              </div>
              <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(lang, `${totalMastered} mastered`, `숙달 ${totalMastered}`, `${totalMastered} beherrscht`)}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, 'Sentence Corpus', '문장 코퍼스', 'Satzkorpus')}
              </div>
              <div className="mt-1 font-display text-xl font-bold font-mono-tabular text-stone-900 dark:text-white">
                {totalStudied}/{ALL_SENTENCES.length}
              </div>
              <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  `Gram ${Object.keys(appState.grammarRecords || {}).length}/${GRAMMAR_ACADEMY_LESSONS.length}`,
                  `문법 ${Object.keys(appState.grammarRecords || {}).length}/${GRAMMAR_ACADEMY_LESSONS.length}`,
                  `Gram. ${Object.keys(appState.grammarRecords || {}).length}/${GRAMMAR_ACADEMY_LESSONS.length}`
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, 'Weekly Goal · Reading', '주간 목표 · 독해', 'Wochenziel · Lesen')}
              </div>
              <div className="mt-1 font-display text-xl font-bold font-mono-tabular text-stone-900 dark:text-white">
                {weeklyGoal.activeDaysCount}/{weeklyGoal.weeklyDaysTarget}
                {t3(lang, 'd', '일', ' T.')}
              </div>
              <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(
                  lang,
                  `Read ${totalReadingsPassed}/${READING_ACADEMY_PASSAGES.length} passed`,
                  `독해 ${totalReadingsPassed}/${READING_ACADEMY_PASSAGES.length} 통과`,
                  `Lesen ${totalReadingsPassed}/${READING_ACADEMY_PASSAGES.length} best.`
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 pt-1">
            {weeklyGoal.days.map((d) => (
              <div
                key={d.date}
                title={`${d.date} (${d.shortLabel}): ${d.totalActions}`}
                className={`h-1.5 flex-1 rounded-full ${
                  d.active ? 'bg-[#C83E2B] dark:bg-rose-500' : 'bg-[#DFD6C7] dark:bg-slate-800'
                }`}
              />
            ))}
          </div>

          {(dailyPlan.unresolvedMistakesCount > 0 || dailyPlan.leechCount > 0) && onOpenReview && (
            <button
              type="button"
              onClick={onOpenReview}
              className="w-full p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                {t3(
                  lang,
                  `${dailyPlan.unresolvedMistakesCount} open mistakes · ${dailyPlan.leechCount} leeches`,
                  `미해결 오답 ${dailyPlan.unresolvedMistakesCount} · 취약 문장 ${dailyPlan.leechCount}`,
                  `${dailyPlan.unresolvedMistakesCount} offene Fehler · ${dailyPlan.leechCount} Problemkarten`
                )}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {onOpenProgress && (
            <button
              type="button"
              data-testid="today-open-progress"
              onClick={onOpenProgress}
              className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span>
                  {t3(
                    lang,
                    'Open Detailed Progress & Evidence',
                    '상세 진도 및 평가 이력 보기',
                    'Detaillierten Fortschritt & Nachweise öffnen'
                  )}
                </span>
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {totalDue === 0 && todayLog.reviewsCompletedCount > 0 && (
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {t3(
                  lang,
                  'All scheduled reviews for today are clear.',
                  '오늘 예정된 복습을 모두 마쳤습니다.',
                  'Alle für heute geplanten Wiederholungen sind erledigt.'
                )}
              </span>
            </div>
          )}
        </section>
      </div>

      {/* SECTION 3: SUBORDINATE DAILY OMIKUJI CULTURAL STRIP */}
      <section
        data-testid="daily-omikuji-card"
        aria-label={t3(
          lang,
          'Daily Japanese proverb omikuji',
          '오늘의 일본어 속담 오미쿠지',
          'Tägliches japanisches Sprichwort-Omikuji'
        )}
        className={`relative overflow-hidden bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 sm:p-5 transition-transform duration-200 ${
          omikujiDrawnAnimation ? 'scale-[0.99]' : 'scale-100'
        }`}
      >
        <WagaraPattern pattern="shippou" opacity={0.03} className="text-[#C83E2B] dark:text-rose-400" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <HankoSeal
              text={activeOmikuji.blessing}
              size="sm"
              shape="square"
              variant="vermilion"
              animated={omikujiDrawnAnimation}
            />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                {`本日のおみくじ · ${activeOmikuji.blessingLabel}`}
              </div>
              <div lang="ja" className="mt-0.5 font-jp-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-white">
                <FuriganaText segments={activeOmikuji.segments} showFurigana={true} highlightParticles={true} />
              </div>
              <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-400">
                “{activeOmikuji.literalEnglish}” — {activeOmikuji.meaning}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={() => handleSpeakProverb(activeOmikuji.japanese)}
              aria-label={t3(
                lang,
                `Pronounce proverb ${activeOmikuji.japanese}`,
                `속담 발음 듣기: ${activeOmikuji.japanese}`,
                `Sprichwort anhören: ${activeOmikuji.japanese}`
              )}
              className="p-2 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#C83E2B] hover:text-white text-stone-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleDrawNewOmikuji}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#C83E2B] hover:text-white text-stone-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>{t3(lang, 'Draw Proverb', '새 속담 뽑기', 'Neues Sprichwort')}</span>
            </button>
            {totalDue > 0 && onOpenReview && (
              <button
                type="button"
                onClick={onOpenReview}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t3(lang, 'Review', '복습', 'Wiederholen')}</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
