import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Ear,
  Eye,
  Flame,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { localizeRegister, localizeTopic } from '../data/bilingualGlossary';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import {
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  ReviewGrade,
} from '../types/curriculum';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { cancelSpeech, playJapaneseChime, speakJapaneseSentence } from '../utils/audio';
import {
  GuidedWorkoutPlan,
  WorkoutDurationMinutes,
  WorkoutStage,
  WorkoutStepItem,
  buildGuidedWorkoutPlan,
} from '../utils/dailyWorkout';
import { evaluateJapaneseResponse, isSafeToSubmitOnEnter } from '../utils/evaluation';
import { getGrammarFsrsIntervalPreview } from '../utils/fsrs';
import { getSentenceTranslation, t3 } from '../utils/i18n';
import { buildStableAttemptId } from '../utils/interactionSafety';
import { getMissingTranslationNotice, getPracticeDeOverlay } from '../utils/localePacks';
import { getGradeIntervalPreview, getLocalDateString } from '../utils/srs';
import {
  ClinicEvaluationResult,
  evaluateClinicAttempt,
  localizeClinicCategory,
} from '../utils/weaknessClinic';
import { FuriganaText } from './FuriganaText';
import { JapaneseInput } from './JapaneseInput';

interface GuidedWorkoutViewProps {
  appState: PersistedAppState;
  durationMinutes: WorkoutDurationMinutes;
  onExit: () => void;
  onGradeCard: (sentenceId: string, grade: ReviewGrade, isNewCard: boolean, eventId?: string) => void;
  onGradeGrammar: (grammarId: string, grade: ReviewGrade, eventId?: string) => void;
  onResolveMistake: (mistakeId: string) => void;
  onRecordMistake: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
  onRecordPracticeActivity: (record: PracticeActivityRecord) => void;
}

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const GuidedWorkoutView: React.FC<GuidedWorkoutViewProps> = ({
  appState,
  durationMinutes,
  onExit,
  onGradeCard,
  onGradeGrammar,
  onResolveMistake,
  onRecordMistake,
  onRecordPracticeActivity,
}) => {
  const { lang, comparisonLang } = useLocale();
  useLocalePack('sentences');
  useLocalePack('grammar');
  useLocalePack('practice');
  const todayStr = getLocalDateString();

  // Freeze the workout plan at session start so grading items doesn't mutate queue indices mid-run
  const [plan] = useState<GuidedWorkoutPlan>(() =>
    buildGuidedWorkoutPlan(appState, durationMinutes, todayStr, lang)
  );

  const [stageIndex, setStageIndex] = useState<number>(0);
  const [itemIndex, setItemIndex] = useState<number>(0);
  const [stageIntroVisible, setStageIntroVisible] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Per-item interactive states
  const [revealed, setRevealed] = useState<boolean>(false);
  const [typedAnswer, setTypedAnswer] = useState<string>('');
  const [clinicEval, setClinicEval] = useState<ClinicEvaluationResult | null>(null);
  const [clozePicked, setClozePicked] = useState<number | null>(null);
  const [cooldownChecked, setCooldownChecked] = useState<{
    passed: boolean;
    feedback: string;
  } | null>(null);
  const [hintUsed, setHintUsed] = useState<boolean>(false);

  // Honest cumulative stats
  const [stats, setStats] = useState({
    reviewsDone: 0,
    mistakesResolved: 0,
    drillsCorrect: 0,
    drillsTotal: 0,
    newLearned: 0,
    cooldownCorrect: 0,
    cooldownTotal: 0,
  });

  const loggedActivityRef = useRef<boolean>(false);
  const workoutSeedRef = useRef<string>(`wk-${Date.now()}`);

  // Live elapsed timer
  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, []);

  const currentStage: WorkoutStage | undefined = plan.stages[stageIndex];
  const currentItem: WorkoutStepItem | undefined = currentStage?.items[itemIndex];

  // Auto-play audio on listening cool-down or when autoPlayAudio is enabled on new/review sentence cards
  useEffect(() => {
    if (finished || stageIntroVisible || !currentItem) return;
    if (currentItem.kind === 'cooldown_check' && currentItem.checkMode === 'listening') {
      speakJapaneseSentence(
        currentItem.sentence.japanese,
        appState.settings.audioSpeed,
        undefined,
        undefined,
        undefined,
        appState.settings.preferredVoiceURI
      );
    } else if (
      appState.settings.autoPlayAudio &&
      (currentItem.kind === 'new_sentence' || currentItem.kind === 'sentence_review')
    ) {
      speakJapaneseSentence(
        currentItem.sentence.japanese,
        appState.settings.audioSpeed,
        undefined,
        undefined,
        undefined,
        appState.settings.preferredVoiceURI
      );
    }
  }, [
    currentItem,
    finished,
    stageIntroVisible,
    appState.settings.autoPlayAudio,
    appState.settings.audioSpeed,
    appState.settings.preferredVoiceURI,
  ]);

  const completedItemsBeforeStage = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < stageIndex; i++) {
      sum += plan.stages[i]?.items.length || 0;
    }
    return sum;
  }, [plan.stages, stageIndex]);

  const overallCompleted = finished
    ? plan.totalItems
    : completedItemsBeforeStage + itemIndex;

  const progressPct =
    plan.totalItems > 0 ? Math.min(100, Math.round((overallCompleted / plan.totalItems) * 100)) : 100;

  const showFurigana = appState.settings.furiganaMode === 'always_on';

  const resetItemState = () => {
    cancelSpeech();
    setRevealed(false);
    setTypedAnswer('');
    setClinicEval(null);
    setClozePicked(null);
    setCooldownChecked(null);
    setHintUsed(false);
  };

  const advanceWorkout = () => {
    resetItemState();
    if (!currentStage) {
      finishWorkout();
      return;
    }
    if (itemIndex + 1 < currentStage.items.length) {
      setItemIndex((idx) => idx + 1);
    } else if (stageIndex + 1 < plan.stages.length) {
      setStageIndex((sIdx) => sIdx + 1);
      setItemIndex(0);
      setStageIntroVisible(true);
      playJapaneseChime('complete', appState.settings.soundEffectsEnabled);
    } else {
      finishWorkout();
    }
  };

  const finishWorkout = () => {
    cancelSpeech();
    setFinished(true);
    playJapaneseChime('complete', appState.settings.soundEffectsEnabled);
    if (!loggedActivityRef.current) {
      loggedActivityRef.current = true;
      const totalCorrect =
        stats.drillsCorrect + stats.cooldownCorrect + stats.reviewsDone + stats.newLearned;
      const totalAttempted = Math.max(1, overallCompleted);
      const totalIncorrect = Math.max(0, stats.drillsTotal + stats.cooldownTotal - (stats.drillsCorrect + stats.cooldownCorrect));
      onRecordPracticeActivity({
        id: workoutSeedRef.current,
        format: 'mixed_retrieval',
        completedAt: new Date().toISOString(),
        level: appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel,
        outcomes: {
          correct: totalCorrect,
          ...(totalIncorrect > 0 ? { incorrect: totalIncorrect } : {}),
        },
        assistedCount: 0,
        totalItems: totalAttempted,
      });
    }
  };

  const speak = (text: string) => {
    speakJapaneseSentence(
      text,
      appState.settings.audioSpeed,
      undefined,
      undefined,
      undefined,
      appState.settings.preferredVoiceURI
    );
  };

  // Handlers per item kind
  const handleSentenceGrade = (sentenceId: string, grade: ReviewGrade, isNewCard: boolean) => {
    const rec = appState.records[sentenceId];
    const eventId = buildStableAttemptId(
      workoutSeedRef.current,
      todayStr,
      sentenceId,
      (rec?.totalReviews ?? 0) + 1
    );
    onGradeCard(sentenceId, grade, isNewCard, eventId);
    setStats((prev) => ({
      ...prev,
      reviewsDone: !isNewCard ? prev.reviewsDone + 1 : prev.reviewsDone,
      newLearned: isNewCard ? prev.newLearned + 1 : prev.newLearned,
    }));
    advanceWorkout();
  };

  const handleGrammarGrade = (grammarId: string, grade: ReviewGrade) => {
    const rec = appState.grammarRecords?.[grammarId];
    const eventId = buildStableAttemptId(
      workoutSeedRef.current,
      todayStr,
      grammarId,
      (rec?.totalReviews ?? 0) + 1
    );
    onGradeGrammar(grammarId, grade, eventId);
    setStats((prev) => ({
      ...prev,
      reviewsDone: prev.reviewsDone + 1,
    }));
    advanceWorkout();
  };

  const handleCheckClinicItem = () => {
    if (!currentItem || currentItem.kind !== 'clinic_drill' || clinicEval || !typedAnswer.trim()) return;
    const res = evaluateClinicAttempt(currentItem.clinicItem, typedAnswer, lang);
    setClinicEval(res);
    let resolvedNow = false;
    if (res.passed && !hintUsed) {
      if (currentItem.clinicItem.kind === 'mistake') {
        onResolveMistake(currentItem.clinicItem.mistake.id);
        resolvedNow = true;
      } else {
        const sId = currentItem.clinicItem.sentence.id;
        const rec = appState.records[sId];
        onGradeCard(
          sId,
          'good',
          false,
          buildStableAttemptId(workoutSeedRef.current, 'leech', sId, (rec?.totalReviews ?? 0) + 1)
        );
      }
    }
    setStats((prev) => ({
      ...prev,
      drillsTotal: prev.drillsTotal + 1,
      drillsCorrect: prev.drillsCorrect + (res.passed ? 1 : 0),
      mistakesResolved: prev.mistakesResolved + (resolvedNow ? 1 : 0),
    }));
  };

  const handlePickClozeOption = (idx: number) => {
    if (!currentItem || currentItem.kind !== 'grammar_cloze' || clozePicked !== null) return;
    setClozePicked(idx);
    const isCorrect = idx === currentItem.cloze.correctIndex;
    setStats((prev) => ({
      ...prev,
      drillsTotal: prev.drillsTotal + 1,
      drillsCorrect: prev.drillsCorrect + (isCorrect ? 1 : 0),
    }));
    if (!isCorrect) {
      const clozeDe = lang === 'de' ? getPracticeDeOverlay(currentItem.cloze.id) : undefined;
      onRecordMistake({
        academy: 'grammar',
        level: currentItem.cloze.level,
        sourceId: currentItem.cloze.id,
        prompt: `${currentItem.cloze.beforeBlank}（　）${currentItem.cloze.afterBlank}`,
        userAnswer: currentItem.cloze.options[idx] || '',
        expectedAnswer: currentItem.cloze.expectedAnswers[0] || currentItem.cloze.options[currentItem.cloze.correctIndex] || '',
        explanation:
          lang === 'ko'
            ? currentItem.cloze.explanationKo
            : lang === 'de'
              ? clozeDe?.explanationDe || getMissingTranslationNotice('de', 'practice')
              : currentItem.cloze.explanationEn,
        category: 'grammar',
      });
    }
  };

  const handleCheckCooldown = () => {
    if (!currentItem || currentItem.kind !== 'cooldown_check' || cooldownChecked || !typedAnswer.trim()) return;
    const expected = [currentItem.sentence.japanese];
    if (currentItem.sentence.readingKana && currentItem.sentence.readingKana !== currentItem.sentence.japanese) {
      expected.push(currentItem.sentence.readingKana);
    }
    const evalRes = evaluateJapaneseResponse({
      userInput: typedAnswer,
      expectedAnswers: expected,
      uiLanguage: lang,
    });
    const passed = evalRes.outcome === 'correct';
    setCooldownChecked({ passed, feedback: evalRes.feedback });
    setStats((prev) => ({
      ...prev,
      cooldownTotal: prev.cooldownTotal + 1,
      cooldownCorrect: prev.cooldownCorrect + (passed ? 1 : 0),
    }));
  };

  // Summary Screen
  if (finished || plan.stages.length === 0) {
    const totalChecked = stats.drillsTotal + stats.cooldownTotal;
    const totalCorrect = stats.drillsCorrect + stats.cooldownCorrect;
    const accuracy = totalChecked > 0 ? Math.round((totalCorrect / totalChecked) * 100) : 100;

    return (
      <div
        data-testid="guided-workout-complete"
        className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6"
      >
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
                {t3(lang, {
                  en: `${durationMinutes}-Min Guided Daily Workout`,
                  ko: `${durationMinutes}분 일일 가이드 워크아웃`,
                  de: `${durationMinutes}-Min.-Tages-Workout`,
                })}
              </div>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Workout Complete',
                  ko: '오늘의 워크아웃 완료',
                  de: 'Tages-Workout abgeschlossen',
                })}
              </h1>
              <p className="mt-1 text-sm text-stone-600 dark:text-slate-400">
                {t3(lang, {
                  en: 'Every review grade, resolved mistake, and newly learned sentence has been saved to your schedule.',
                  ko: '모든 복습 평가, 해결된 오답, 새로 익힌 문장이 학습 기록에 즉시 저장되었습니다.',
                  de: 'Alle Bewertungen, gelösten Fehler und neuen Sätze wurden direkt in deinem Lernplan gespeichert.',
                })}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, { en: 'Time Spent', ko: '소요 시간', de: 'Dauer' })}
              </div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-stone-900 dark:text-white">
                {formatElapsed(elapsedSeconds)}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, { en: 'Reviews Done', ko: '복습 완료', de: 'Wiederholt' })}
              </div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-stone-900 dark:text-white">
                {stats.reviewsDone}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, { en: 'New Learned', ko: '신규 학습', de: 'Neu gelernt' })}
              </div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-stone-900 dark:text-white">
                {stats.newLearned}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                {t3(lang, { en: 'Drill Accuracy', ko: '훈련 정확도', de: 'Genauigkeit' })}
              </div>
              <div className="mt-1 font-mono-tabular text-xl font-bold text-emerald-700 dark:text-emerald-400">
                {accuracy}%
              </div>
            </div>
          </div>

          {stats.mistakesResolved > 0 && (
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {t3(lang, {
                  en: `${stats.mistakesResolved} open mistake(s) automatically resolved during the clinic stage.`,
                  ko: `클리닉 단계에서 미해결 오답 ${stats.mistakesResolved}개를 자동 해결했습니다.`,
                  de: `${stats.mistakesResolved} offene Fehler wurden in der Klinik-Phase automatisch gelöst.`,
                })}
              </span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-sm font-semibold cursor-pointer"
            >
              {t3(lang, { en: 'Return to Today', ko: '오늘 화면으로 돌아가기', de: 'Zurück zu Heute' })}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="guided-workout-view"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-20 space-y-5"
    >
      {/* Focused Header + Stage Progress Ribbon */}
      <header className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-slate-300 hover:text-[#C83E2B] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t3(lang, { en: 'Finish Early & Save', ko: '조기 종료 (진도 유지)', de: 'Früh beenden & speichern' })}</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono-tabular text-stone-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1 font-semibold text-[#C83E2B] dark:text-rose-400">
              <Flame className="w-3.5 h-3.5" />
              {durationMinutes}m
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatElapsed(elapsedSeconds)}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {overallCompleted + 1} / {plan.totalItems}
            </span>
          </div>
        </div>

        {/* 4-Stage Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {plan.stages.map((st, idx) => {
            const isActive = idx === stageIndex;
            const isDone = idx < stageIndex;
            return (
              <div
                key={st.kind}
                className={`px-3 py-2 rounded-xl border text-xs transition-colors ${
                  isActive
                    ? 'bg-[#C83E2B]/10 dark:bg-rose-950/40 border-[#C83E2B] dark:border-rose-600 text-stone-900 dark:text-white font-semibold'
                    : isDone
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                      : 'bg-[#F6F1E6]/60 dark:bg-slate-900/60 border-[#E7DEC8] dark:border-slate-800 text-stone-500 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate">
                    {idx + 1}. {t3(lang, st.titleEn, st.titleKo, st.titleDe)}
                  </span>
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                </div>
              </div>
            );
          })}
        </div>

        <div className="w-full h-1.5 rounded-full bg-[#EFE9DC] dark:bg-slate-800 overflow-hidden">
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full bg-[#C83E2B] transition-all duration-300"
          />
        </div>
      </header>

      {/* Brief Stage Transition Banner */}
      {stageIntroVisible && currentStage && (
        <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <div className="text-xs font-mono-tabular font-semibold text-[#C83E2B] dark:text-rose-400">
            {t3(lang, {
              en: `Stage ${stageIndex + 1} of ${plan.stages.length}`,
              ko: `단계 ${stageIndex + 1} / ${plan.stages.length}`,
              de: `Phase ${stageIndex + 1} von ${plan.stages.length}`,
            })}
          </div>
          <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-white">
            {t3(lang, currentStage.titleEn, currentStage.titleKo, currentStage.titleDe)}
          </h2>
          <p className="text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
            {t3(lang, currentStage.subtitleEn, currentStage.subtitleKo, currentStage.subtitleDe)}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setStageIntroVisible(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-sm font-semibold cursor-pointer"
            >
              <span>{t3(lang, { en: 'Continue', ko: '계속하기', de: 'Weiter' })}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Active Stage Card */}
      {!stageIntroVisible && currentStage && currentItem && (
        <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs">
          {/* STAGE ITEM A: Sentence Review OR New Sentence */}
          {(currentItem.kind === 'sentence_review' || currentItem.kind === 'new_sentence') && (() => {
            const s = currentItem.sentence;
            const isNew = currentItem.kind === 'new_sentence';
            const rec = appState.records[s.id];
            const intervals = getGradeIntervalPreview(rec, todayStr, lang);

            return (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                      {isNew
                        ? t3(lang, { en: 'New Sentence', ko: '새 문장', de: 'Neuer Satz' })
                        : currentItem.isMined
                          ? t3(lang, {
                              en: `Mined · ${localizeTopic(s.topic, lang)}`,
                              ko: `채집 문장 · ${localizeTopic(s.topic, lang)}`,
                              de: `Gesammelt · ${localizeTopic(s.topic, lang)}`,
                            })
                          : t3(lang, { en: 'SM-2 Review', ko: 'SM-2 복습', de: 'SM-2 Wiederholung' })}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{s.level}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(s.japanese)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#C83E2B] hover:text-white text-stone-800 dark:text-slate-200 font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{t3(lang, { en: 'Listen', ko: '듣기', de: 'Anhören' })}</span>
                  </button>
                </div>

                <div className="py-4 text-center space-y-3">
                  <div
                    lang="ja"
                    className="text-2xl sm:text-3xl font-jp-serif font-bold text-stone-900 dark:text-white leading-relaxed"
                  >
                    <FuriganaText segments={s.segments} showFurigana={showFurigana || revealed} />
                  </div>
                  {revealed && (
                    <div className="space-y-1.5 pt-2 border-t border-[#ECE4D4] dark:border-slate-800">
                      <div className="text-base font-medium text-stone-800 dark:text-slate-100">
                        {getSentenceTranslation(s, lang)}
                      </div>
                      {comparisonLang && (
                        <div className="text-xs text-stone-500 dark:text-slate-400">
                          {getSentenceTranslation(s, comparisonLang)}
                        </div>
                      )}
                      {lang === 'en' ? (
                        s.situation && (
                          <div className="text-xs text-stone-500 dark:text-slate-400 pt-1">
                            {s.situation}
                          </div>
                        )
                      ) : (
                        <div className="text-xs text-stone-500 dark:text-slate-400 pt-1">
                          {localizeTopic(s.topic, lang)}
                          {s.register ? ` · ${localizeRegister(s.register, lang)}` : ''}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {!revealed ? (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-sm font-semibold cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{t3(lang, { en: 'Reveal Meaning', ko: '뜻 확인하기', de: 'Bedeutung zeigen' })}</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {(
                      [
                        {
                          grade: 'again' as ReviewGrade,
                          label: t3(lang, { en: 'Again · 再', ko: '다시 · 再', de: 'Nochmal · 再' }),
                          cls: 'border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40',
                        },
                        {
                          grade: 'hard' as ReviewGrade,
                          label: t3(lang, { en: 'Hard · 難', ko: '어려움 · 難', de: 'Schwer · 難' }),
                          cls: 'border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40',
                        },
                        {
                          grade: 'good' as ReviewGrade,
                          label: t3(lang, { en: 'Good · 良', ko: '좋음 · 良', de: 'Gut · 良' }),
                          cls: 'border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40',
                        },
                        {
                          grade: 'easy' as ReviewGrade,
                          label: t3(lang, { en: 'Easy · 優', ko: '쉬움 · 優', de: 'Leicht · 優' }),
                          cls: 'border-sky-300 dark:border-sky-800 text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/40',
                        },
                      ]
                    ).map((btn) => (
                      <button
                        key={btn.grade}
                        type="button"
                        onClick={() => handleSentenceGrade(s.id, btn.grade, isNew)}
                        className={`p-3 rounded-xl border bg-white dark:bg-slate-900 text-left transition-colors cursor-pointer ${btn.cls}`}
                      >
                        <div className="text-xs font-bold">{btn.label}</div>
                        <div className="mt-1 font-mono-tabular text-[11px] opacity-85">
                          {intervals[btn.grade]}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* STAGE ITEM B: FSRS Grammar Review */}
          {currentItem.kind === 'grammar_review' && (() => {
            const g = localizeGrammarLesson(currentItem.grammar, lang);
            const rec = appState.grammarRecords?.[g.id];
            const intervals = getGrammarFsrsIntervalPreview(rec, todayStr, lang);

            return (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                    {t3(lang, { en: 'FSRS-4.5 Grammar Review', ko: 'FSRS-4.5 문법 복습', de: 'FSRS-4.5 Grammatik' })}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{g.level}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-white">
                    {g.title}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, {
                      en: 'Recall the Japanese formation rule and an example sentence before revealing.',
                      ko: '정답을 보기 전에 문형, 접속 규칙, 예문 한 문장을 떠올려 보세요.',
                      de: 'Rufe dir Bildungsregel und einen Beispielsatz vor dem Aufdecken ins Gedächtnis.',
                    })}
                  </p>
                </div>

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-sm font-semibold cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{t3(lang, { en: 'Reveal Pattern', ko: '문형 보기', de: 'Muster zeigen' })}</span>
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-2">
                      <div lang="ja" className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                        {g.patternFormula}
                      </div>
                      <div className="text-xs text-stone-600 dark:text-slate-300">{g.formationRule}</div>
                      <p className="text-sm text-stone-700 dark:text-slate-200">{g.coreExplanation}</p>
                      {g.examples[0] && (
                        <div className="pt-2 border-t border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-2">
                          <div>
                            <div lang="ja" className="font-jp text-base text-stone-900 dark:text-white">
                              {g.examples[0].japanese}
                            </div>
                            <div className="text-xs text-stone-500 dark:text-slate-400">
                              {getSentenceTranslation(g.examples[0], lang)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speak(g.examples[0].japanese)}
                            className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(['again', 'hard', 'good', 'easy'] as ReviewGrade[]).map((grade) => (
                        <button
                          key={grade}
                          type="button"
                          onClick={() => handleGrammarGrade(g.id, grade)}
                          className="p-3 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#C83E2B] text-left cursor-pointer"
                        >
                          <div className="text-xs font-bold capitalize text-stone-900 dark:text-white">
                            {grade === 'again'
                              ? t3(lang, { en: 'Again', ko: '다시', de: 'Nochmal' })
                              : grade === 'hard'
                                ? t3(lang, { en: 'Hard', ko: '어려움', de: 'Schwer' })
                                : grade === 'good'
                                  ? t3(lang, { en: 'Good', ko: '좋음', de: 'Gut' })
                                  : t3(lang, { en: 'Easy', ko: '쉬움', de: 'Leicht' })}
                          </div>
                          <div className="mt-1 font-mono-tabular text-[11px] text-stone-500 dark:text-slate-400">
                            {intervals[grade]}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* STAGE ITEM C: Weakness Clinic Drill */}
          {currentItem.kind === 'clinic_drill' && (() => {
            const ci = currentItem.clinicItem;
            return (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, { en: 'Weakness Clinic', ko: '취약점 교정', de: 'Schwächen-Klinik' })}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{localizeClinicCategory(ci.category, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{ci.level}</span>
                </div>

                <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 text-base font-semibold text-stone-900 dark:text-white">
                  {ci.kind === 'leech' ? getSentenceTranslation(ci.sentence, lang) : ci.prompt}
                </div>

                <JapaneseInput
                  value={typedAnswer}
                  onValueChange={setTypedAnswer}
                  disabled={Boolean(clinicEval)}
                  autoFocus
                  placeholder={t3(lang, {
                    en: 'Type the corrected Japanese...',
                    ko: '올바른 일본어를 입력하세요...',
                    de: 'Korrigiertes Japanisch eingeben...',
                  })}
                  onKeyDown={(e) => {
                    if (isSafeToSubmitOnEnter(e)) {
                      e.preventDefault();
                      if (!clinicEval) handleCheckClinicItem();
                      else advanceWorkout();
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-base font-jp text-stone-900 dark:text-white"
                />

                {!clinicEval ? (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setHintUsed(true)}
                      className="text-xs font-semibold text-stone-600 dark:text-slate-300 hover:underline cursor-pointer"
                    >
                      {hintUsed ? ci.hintText : t3(lang, { en: 'Show Hint', ko: '힌트 보기', de: 'Hinweis zeigen' })}
                    </button>
                    <button
                      type="button"
                      disabled={!typedAnswer.trim()}
                      onClick={handleCheckClinicItem}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
                    >
                      <span>{t3(lang, { en: 'Check', ko: '확인', de: 'Prüfen' })}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div
                    className={`p-4 rounded-xl border space-y-2 ${
                      clinicEval.passed
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                        : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-white">
                        {clinicEval.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-rose-600" />
                        )}
                        <span>
                          {clinicEval.passed
                            ? t3(lang, { en: 'Correct!', ko: '정답입니다!', de: 'Richtig!' })
                            : t3(lang, { en: `Target: ${ci.expectedAnswer}`, ko: `정답: ${ci.expectedAnswer}`, de: `Ziel: ${ci.expectedAnswer}` })}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speak(ci.expectedAnswer)}
                        className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    {ci.explanation && (
                      <p className="text-xs text-stone-700 dark:text-slate-300">{ci.explanation}</p>
                    )}
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={advanceWorkout}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                      >
                        <span>{t3(lang, { en: 'Next', ko: '다음', de: 'Weiter' })}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* STAGE ITEM D: Contextual Grammar Cloze Fallback */}
          {currentItem.kind === 'grammar_cloze' && (() => {
            const c = currentItem.cloze;
            const clozeDe = lang === 'de' ? getPracticeDeOverlay(c.id) : undefined;
            const isCorrect = clozePicked === c.correctIndex;
            return (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, { en: 'Contextual Grammar Cloze', ko: '문맥 문법 빈칸', de: 'Kontext-Grammatik' })}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{c.level}</span>
                </div>

                <div className="p-5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2 text-center">
                  <div lang="ja" className="text-xl sm:text-2xl font-jp-serif font-bold text-stone-900 dark:text-white">
                    {c.beforeBlank}
                    <span className="inline-block mx-1.5 px-3 py-0.5 rounded-lg border-2 border-dashed border-[#C83E2B] text-[#C83E2B] dark:text-rose-400">
                      {clozePicked !== null ? c.options[c.correctIndex] : '＿＿'}
                    </span>
                    {c.afterBlank}
                  </div>
                  <div className="text-xs text-stone-600 dark:text-slate-400">
                    {lang === 'ko'
                      ? c.meaningKo
                      : lang === 'de'
                        ? clozeDe?.translationDe || getMissingTranslationNotice('de', 'practice')
                        : c.meaningEn}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {c.options.map((opt, idx) => {
                    const picked = clozePicked === idx;
                    const right = idx === c.correctIndex;
                    let cls =
                      'border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#C83E2B] text-stone-900 dark:text-white';
                    if (clozePicked !== null) {
                      if (right) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                      } else if (picked) {
                        cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={clozePicked !== null}
                        onClick={() => handlePickClozeOption(idx)}
                        lang="ja"
                        className={`p-3.5 rounded-xl border font-jp text-base font-semibold transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {clozePicked !== null && (
                  <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                        {isCorrect
                          ? t3(lang, { en: 'Spot on!', ko: '정확합니다!', de: 'Genau richtig!' })
                          : t3(lang, { en: `Correct form: ${c.options[c.correctIndex]}`, ko: `정답: ${c.options[c.correctIndex]}`, de: `Richtige Form: ${c.options[c.correctIndex]}` })}
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(`${c.beforeBlank}${c.options[c.correctIndex]}${c.afterBlank}`)}
                        className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-stone-600 dark:text-slate-300">
                      {lang === 'ko'
                        ? c.explanationKo
                        : lang === 'de'
                          ? clozeDe?.explanationDe || getMissingTranslationNotice('de', 'practice')
                          : c.explanationEn}
                    </p>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={advanceWorkout}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                      >
                        <span>{t3(lang, { en: 'Next', ko: '다음', de: 'Weiter' })}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* STAGE ITEM E: Active Cool-Down (Listening / Typed Recall) */}
          {currentItem.kind === 'cooldown_check' && (() => {
            const s = currentItem.sentence;
            const isListening = currentItem.checkMode === 'listening';
            return (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                    {isListening
                      ? t3(lang, { en: 'Listening Cool-Down', ko: '듣기 마무리 확인', de: 'Hör-Abschluss' })
                      : t3(lang, { en: 'Typed Recall Cool-Down', ko: '직접 입력 마무리 확인', de: 'Schreib-Abschluss' })}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{s.level}</span>
                </div>

                {isListening ? (
                  <div className="p-5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 text-center space-y-3">
                    <p className="text-xs text-stone-600 dark:text-slate-400">
                      {t3(lang, {
                        en: 'Listen and transcribe the Japanese sentence you hear.',
                        ko: '음성을 듣고 들리는 일본어 문장을 받아쓰세요.',
                        de: 'Höre zu und schreibe den gehörten japanischen Satz auf.',
                      })}
                    </p>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => speak(s.japanese)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Ear className="w-4 h-4" />
                        <span>{t3(lang, { en: 'Play Audio', ko: '음성 재생', de: 'Audio abspielen' })}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakJapaneseSentence(
                            s.japanese,
                            0.72,
                            undefined,
                            undefined,
                            undefined,
                            appState.settings.preferredVoiceURI
                          )
                        }
                        className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-200 cursor-pointer"
                      >
                        {t3(lang, { en: 'Slow (0.72x)', ko: '느리게 (0.72x)', de: 'Langsam (0.72x)' })}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 text-center space-y-1.5">
                    <div className="text-xs text-stone-500 dark:text-slate-400">
                      {t3(lang, {
                        en: 'Produce this sentence in Japanese:',
                        ko: '이 뜻에 맞는 일본어 문장을 입력하세요:',
                        de: 'Schreibe diesen Satz auf Japanisch:',
                      })}
                    </div>
                    <div className="text-lg font-semibold text-stone-900 dark:text-white">
                      {getSentenceTranslation(s, lang)}
                    </div>
                  </div>
                )}

                <JapaneseInput
                  value={typedAnswer}
                  onValueChange={setTypedAnswer}
                  disabled={Boolean(cooldownChecked)}
                  autoFocus
                  placeholder={t3(lang, {
                    en: 'Type Japanese (Romaji → Kana supported)...',
                    ko: '일본어를 입력하세요 (로마자→가나 지원)...',
                    de: 'Japanisch eingeben (Romaji → Kana unterstützt)...',
                  })}
                  onKeyDown={(e) => {
                    if (isSafeToSubmitOnEnter(e)) {
                      e.preventDefault();
                      if (!cooldownChecked) handleCheckCooldown();
                      else advanceWorkout();
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-base font-jp text-stone-900 dark:text-white"
                />

                {!cooldownChecked ? (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCooldownChecked({
                          passed: false,
                          feedback: t3(lang, { en: 'Model revealed', ko: '정답 확인함', de: 'Musterlösung gezeigt' }),
                        });
                        setStats((prev) => ({ ...prev, cooldownTotal: prev.cooldownTotal + 1 }));
                      }}
                      className="text-xs font-semibold text-stone-500 hover:underline cursor-pointer"
                    >
                      {t3(lang, { en: 'Reveal Answer', ko: '정답 보기', de: 'Antwort zeigen' })}
                    </button>
                    <button
                      type="button"
                      disabled={!typedAnswer.trim()}
                      onClick={handleCheckCooldown}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
                    >
                      <span>{t3(lang, { en: 'Check', ko: '확인', de: 'Prüfen' })}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div
                    className={`p-4 rounded-xl border space-y-2 ${
                      cooldownChecked.passed
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                        : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div lang="ja" className="text-lg font-jp-serif font-bold text-stone-900 dark:text-white">
                        <FuriganaText segments={s.segments} showFurigana={true} />
                      </div>
                      <button
                        type="button"
                        onClick={() => speak(s.japanese)}
                        className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-stone-600 dark:text-slate-300">
                      {getSentenceTranslation(s, lang)}
                    </div>
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={advanceWorkout}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                      >
                        <span>
                          {stageIndex === plan.stages.length - 1 && itemIndex === currentStage.items.length - 1
                            ? t3(lang, { en: 'Finish Workout', ko: '워크아웃 마침', de: 'Workout abschließen' })
                            : t3(lang, { en: 'Next', ko: '다음', de: 'Weiter' })}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </section>
      )}
    </div>
  );
};
