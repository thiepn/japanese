import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Flag,
  GraduationCap,
  PenTool,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import { KANA_BY_ID } from '../data/kanaInventory';
import type { JapaneseFontStyle } from '../domain/types';
import {
  evaluateInstantRomajiTyping,
  summarizeCustomPracticeSession,
  type CustomExerciseType,
  type CustomPracticePrompt,
  type CustomPracticeSession,
  type CustomPromptOption,
} from '../engine/customPractice';
import { detectConfusedKanaId } from '../engine/evaluator';
import { useApp } from '../context/AppContext';
import { formatMeaning, pickLocalized, tr } from '../i18n';
import { StrokeOrderViewer } from './StrokeOrderViewer';

interface CustomPracticeStageProps {
  session: CustomPracticeSession;
  onBeginLearnBatch: () => void;
  onSubmitOutcome: (outcome: {
    correct: boolean;
    revealed?: boolean;
    responseTimeMs: number;
    userAnswer: string;
    confusedWithKanaId?: string;
  }) => void;
  onFinishSession: () => void;
  onExitToPicker: () => void;
  onRetryMissed: (missedKanaIds: string[]) => void;
  onRestartSame: () => void;
}

function fontClassFor(style: JapaneseFontStyle): string {
  if (style === 'serif') return 'font-jp-serif';
  if (style === 'brush') return 'font-jp-brush';
  return 'font-jp-sans';
}

interface PromptResolution {
  status: 'correct' | 'wrong' | 'revealed';
  selectedOptionId?: string;
  userAnswer: string;
  confusedWithKanaId?: string;
  responseTimeMs: number;
  autoAdvance: boolean;
}

export const CustomPracticeStage: React.FC<CustomPracticeStageProps> = ({
  session,
  onBeginLearnBatch,
  onSubmitOutcome,
  onFinishSession,
  onExitToPicker,
  onRetryMissed,
  onRestartSame,
}) => {
  const { state, playAudio, openCharacterModal } = useApp();
  const locale = state.settings.locale;

  const [typedInput, setTypedInput] = useState('');
  const [resolution, setResolution] = useState<PromptResolution | null>(null);
  const [expandedStrokeId, setExpandedStrokeId] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const promptShownAtRef = useRef<number>(Date.now());
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const committedPromptKeyRef = useRef<string | null>(null);

  const prompt: CustomPracticePrompt | null = session.activePrompt;

  const clearPendingTimer = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  // Reset local prompt UI whenever active prompt changes
  useEffect(() => {
    clearPendingTimer();
    setTypedInput('');
    setResolution(null);
    committedPromptKeyRef.current = null;
    promptShownAtRef.current = Date.now();

    if (session.phase === 'drilling' && prompt) {
      if (prompt.inputMode === 'typing') {
        window.setTimeout(() => {
          inputRef.current?.focus();
        }, 10);
      }
      if (
        prompt.type === 'audio_listening' ||
        (session.options.autoplayAudio && prompt.type !== 'instant_typing' && prompt.type !== 'word_reading')
      ) {
        // For audio_listening, always play upfront; for reading/typing prompts, echo audio ON answer so audio doesn't spoil reading
        if (prompt.type === 'audio_listening') {
          playAudio(prompt.audioText);
        }
      }
    }

    return () => {
      clearPendingTimer();
    };
  }, [prompt?.promptKey, session.phase, session.options.autoplayAudio, playAudio, clearPendingTimer]);

  const commitNow = useCallback(
    (res: PromptResolution) => {
      if (!prompt || committedPromptKeyRef.current === prompt.promptKey) return;
      committedPromptKeyRef.current = prompt.promptKey;
      clearPendingTimer();
      onSubmitOutcome({
        correct: res.status === 'correct',
        revealed: res.status === 'revealed',
        responseTimeMs: res.responseTimeMs,
        userAnswer: res.userAnswer,
        confusedWithKanaId: res.confusedWithKanaId,
      });
    },
    [prompt, clearPendingTimer, onSubmitOutcome]
  );

  const resolvePrompt = useCallback(
    (res: PromptResolution) => {
      if (!prompt || resolution) return;
      setResolution(res);

      if (session.options.autoplayAudio) {
        playAudio(prompt.audioText);
      }

      if (res.autoAdvance) {
        const delay = prompt.type === 'word_reading' ? 620 : prompt.inputMode === 'typing' ? 190 : 280;
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          commitNow(res);
        }, delay);
      }
    },
    [prompt, resolution, session.options.autoplayAudio, playAudio, commitNow]
  );

  const typingEval = useMemo(() => {
    if (!prompt || prompt.inputMode !== 'typing') return null;
    return evaluateInstantRomajiTyping(typedInput, prompt.acceptedAnswers);
  }, [prompt, typedInput]);

  const handleTypingChange = (nextVal: string) => {
    if (!prompt || resolution) return;
    setTypedInput(nextVal);
    if (!session.options.autoAdvanceTyping) return;

    const evalRes = evaluateInstantRomajiTyping(nextVal, prompt.acceptedAnswers);
    if (evalRes.status === 'exact_auto') {
      resolvePrompt({
        status: 'correct',
        userAnswer: evalRes.matchedAnswer ?? nextVal.trim(),
        responseTimeMs: Date.now() - promptShownAtRef.current,
        autoAdvance: true,
      });
    }
  };

  const handleTypingSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!prompt) return;
    if (resolution) {
      commitNow(resolution);
      return;
    }
    const evalRes = evaluateInstantRomajiTyping(typedInput, prompt.acceptedAnswers);
    if (evalRes.status === 'empty') return;

    const elapsed = Date.now() - promptShownAtRef.current;
    if (evalRes.status === 'exact_auto' || evalRes.status === 'exact_wait_enter') {
      resolvePrompt({
        status: 'correct',
        userAnswer: evalRes.matchedAnswer ?? typedInput.trim(),
        responseTimeMs: elapsed,
        autoAdvance: true,
      });
    } else {
      const confused = detectConfusedKanaId(typedInput, prompt.kanaId);
      resolvePrompt({
        status: 'wrong',
        userAnswer: typedInput.trim(),
        confusedWithKanaId: confused,
        responseTimeMs: elapsed,
        autoAdvance: false,
      });
    }
  };

  const handleReveal = useCallback(() => {
    if (!prompt || resolution) return;
    resolvePrompt({
      status: 'revealed',
      userAnswer: '(revealed)',
      responseTimeMs: Date.now() - promptShownAtRef.current,
      autoAdvance: false,
    });
  }, [prompt, resolution, resolvePrompt]);

  const handleSelectChoice = useCallback(
    (opt: CustomPromptOption) => {
      if (!prompt || resolution) return;
      const elapsed = Date.now() - promptShownAtRef.current;
      if (opt.isCorrect) {
        resolvePrompt({
          status: 'correct',
          selectedOptionId: opt.id,
          userAnswer: opt.label,
          responseTimeMs: elapsed,
          autoAdvance: true,
        });
      } else {
        resolvePrompt({
          status: 'wrong',
          selectedOptionId: opt.id,
          userAnswer: opt.label,
          confusedWithKanaId: opt.kanaId !== prompt.kanaId ? opt.kanaId : undefined,
          responseTimeMs: elapsed,
          autoAdvance: false,
        });
      }
    },
    [prompt, resolution, resolvePrompt]
  );

  // Keyboard shortcuts during drilling & learn preview
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (session.phase === 'learn_preview') {
        if (e.key === 'Enter') {
          e.preventDefault();
          onBeginLearnBatch();
        }
        return;
      }

      if (session.phase !== 'drilling' || !prompt) return;

      // After wrong/revealed resolution, Enter or Space advances cleanly
      if (resolution) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          commitNow(resolution);
        }
        return;
      }

      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const inInput = targetTag === 'INPUT' || targetTag === 'TEXTAREA';

      if (prompt.inputMode === 'choice' && prompt.options) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < prompt.options.length && !inInput) {
          e.preventDefault();
          handleSelectChoice(prompt.options[idx]);
          return;
        }
        if ((e.key === 'r' || e.key === 'R') && !inInput) {
          e.preventDefault();
          playAudio(prompt.audioText);
          return;
        }
      }

      if (e.key === '?' && (!inInput || typedInput.length === 0)) {
        e.preventDefault();
        handleReveal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    session.phase,
    prompt,
    resolution,
    typedInput.length,
    onBeginLearnBatch,
    commitNow,
    handleSelectChoice,
    handleReveal,
    playAudio,
  ]);

  const exerciseTypeLabel = (type: CustomExerciseType): string => {
    switch (type) {
      case 'instant_typing':
        return tr(locale, 'Instant Typing', '즉시 타이핑', 'Sofort-Tippen');
      case 'multiple_choice':
        return tr(locale, 'Multiple Choice', '객관식', 'Multiple Choice');
      case 'audio_listening':
        return tr(locale, 'Audio Listening', '음성 듣기', 'Hörverständnis');
      case 'word_reading':
        return tr(locale, 'Word Reading', '단어 읽기', 'Wortlesen');
      case 'script_pair':
        return tr(locale, 'Script Matching', '문자 짝 맞추기', 'Schrift-Paare');
    }
  };

  // =========================================================================
  // PHASE 1: LEARN PREVIEW BATCH
  // =========================================================================
  if (session.phase === 'learn_preview') {
    const batchIds = session.learnBatches[session.currentBatchIndex] ?? [];
    const batchUnits = batchIds.map((id) => KANA_BY_ID[id]).filter(Boolean);

    return (
      <section className="mx-auto max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExitToPicker}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{tr(locale, 'Back to Picker', '선택 화면으로', 'Zurück zur Auswahl')}</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            <span className="font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
              {tr(locale, 'Learn Preview', '먼저 익히기', 'Lernvorschau')}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {tr(
                locale,
                `Batch ${session.currentBatchIndex + 1} of ${session.learnBatches.length}`,
                `묶음 ${session.currentBatchIndex + 1} / ${session.learnBatches.length}`,
                `Schritt ${session.currentBatchIndex + 1} von ${session.learnBatches.length}`
              )}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {tr(
              locale,
              'Meet these kana before drilling',
              '퀴즈 전에 이 가나들을 먼저 익혀 보세요',
              'Lerne diese Kana zuerst kennen'
            )}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {tr(
              locale,
              'Listen to each sound, scan the mnemonic, and inspect strokes if helpful. Next you will drill this batch right away.',
              '각 소리를 듣고 연상법과 획순을 가볍게 살펴본 뒤 바로 이 묶음으로 연습을 시작합니다.',
              'Höre dir jeden Laut an, lies die Eselsbrücke und sieh dir bei Bedarf die Strichfolge an. Danach übst du diese Gruppe direkt.'
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {batchUnits.map((unit) => {
            const showStroke = expandedStrokeId === unit.id;
            return (
              <article key={unit.id} className="app-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        lang="ja"
                        className={`text-5xl leading-none font-semibold text-slate-900 dark:text-slate-50 ${fontClassFor(
                          session.options.fontMode === 'random' ? 'sans' : session.options.fontMode
                        )}`}
                      >
                        {unit.char}
                      </span>
                      <div>
                        <p className="font-mono text-xl font-bold text-[#254E8A] dark:text-[#6EA3F2]">
                          {unit.romaji}
                        </p>
                        {locale === 'ko' && state.settings.showHangulCues && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {unit.hangulCue}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => playAudio(unit.char)}
                        aria-label={`${tr(locale, 'Listen', '듣기', 'Anhören')} ${unit.char}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#254E8A]/45 hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2]/50 dark:hover:text-[#6EA3F2]"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedStrokeId((prev) => (prev === unit.id ? null : unit.id))
                        }
                        aria-expanded={showStroke}
                        aria-label={tr(locale, 'Stroke order', '획순 보기', 'Strichfolge')}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          showStroke
                            ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-200'
                        }`}
                      >
                        <PenTool className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickLocalized(locale, unit.mnemonic)}
                  </p>

                  {unit.sampleWord && (
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
                      <div className="min-w-0">
                        <span lang="ja" className="font-jp-sans font-semibold text-slate-900 dark:text-slate-100">
                          {unit.sampleWord.kana}
                        </span>
                        <span className="mx-1.5 font-mono text-slate-400">·</span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          {unit.sampleWord.romaji}
                        </span>
                        <span className="mx-1.5 text-slate-300 dark:text-slate-600">—</span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {formatMeaning(unit.sampleWord.meaning, state.settings.translationDisplay, locale)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => playAudio(unit.sampleWord!.kana)}
                        className="shrink-0 text-slate-400 hover:text-[#254E8A] dark:hover:text-[#6EA3F2]"
                        aria-label={unit.sampleWord.kana}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {showStroke && (
                    <div className="mt-3 flex justify-center border-t border-slate-100 pt-3 dark:border-slate-800">
                      <StrokeOrderViewer
                        char={unit.char}
                        locale={locale}
                        size={112}
                        reducedMotion={state.settings.reducedMotion}
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onBeginLearnBatch}
            className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
          >
            <GraduationCap className="h-4 w-4" />
            <span>
              {tr(locale, 'Drill This Batch', '이 묶음 바로 연습하기', 'Diese Gruppe üben')}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  // =========================================================================
  // PHASE 3: SESSION SUMMARY
  // =========================================================================
  if (session.phase === 'summary') {
    const stats = summarizeCustomPracticeSession(session);
    const avgSec = (stats.avgResponseMs / 1000).toFixed(1);

    return (
      <section className="mx-auto max-w-3xl space-y-6">
        <div className="app-card space-y-6 p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                {tr(locale, 'Session Complete', '연습 완료', 'Sitzung abgeschlossen')}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {stats.totalAnswered === 0
                  ? tr(locale, 'Ready when you are', '언제든 다시 시작할 수 있습니다', 'Bereit, wann immer du willst')
                  : stats.accuracyPercent >= 90
                    ? tr(locale, 'Sharp recall!', '매우 정확한 반응 속도입니다!', 'Starker Abruf!')
                    : stats.accuracyPercent >= 70
                      ? tr(locale, 'Solid momentum', '꾸준히 실력이 쌓이고 있습니다', 'Solider Fortschritt')
                      : tr(locale, 'Good foundation built', '취약 문자를 잘 찾아냈습니다', 'Gute Grundlage gelegt')}
              </h2>
            </div>

            <button
              type="button"
              onClick={onExitToPicker}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#1A2232]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{tr(locale, 'Edit Picker', '선택 수정', 'Auswahl bearbeiten')}</span>
            </button>
          </div>

          {/* 4-metric clean typographic strip */}
          <div className="grid grid-cols-2 gap-4 border-y border-slate-100 py-4 sm:grid-cols-4 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(locale, 'Answered', '푼 문제', 'Beantwortet')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-50">
                {stats.totalAnswered}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(locale, 'Accuracy', '정확도', 'Genauigkeit')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#1F7A54] tabular-nums dark:text-[#4FD19B]">
                {stats.accuracyPercent}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(locale, 'Avg Speed', '평균 속도', 'Ø Tempo')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-50">
                {stats.totalAnswered > 0 ? `${avgSec}s` : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tr(locale, 'Best Streak', '최고 연속', 'Beste Serie')}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#254E8A] tabular-nums dark:text-[#6EA3F2]">
                {stats.bestStreak}
              </p>
            </div>
          </div>

          {/* Per-kana performance tiles (click any tile to inspect stroke/notes modal) */}
          {stats.perKanaBreakdown.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {tr(locale, 'Character Breakdown', '문자별 결과', 'Zeichen-Auswertung')}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {tr(locale, 'Tap any kana to inspect', '글자를 누르면 상세 정보 열기', 'Tippe auf ein Kana für Details')}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {stats.perKanaBreakdown.map((item) => {
                  const unit = KANA_BY_ID[item.kanaId];
                  if (!unit) return null;
                  const hadMiss = item.missed > 0;
                  return (
                    <button
                      key={item.kanaId}
                      type="button"
                      onClick={() => openCharacterModal(item.kanaId)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs transition-colors ${
                        hadMiss
                          ? 'border-[#D14334]/40 bg-[#FEF2F2]/75 text-slate-900 hover:border-[#D14334] dark:border-[#F27B6D]/40 dark:bg-[#F27B6D]/10 dark:text-slate-100'
                          : 'border-[#1F7A54]/30 bg-[#ECFDF5]/60 text-slate-900 hover:border-[#1F7A54] dark:border-[#4FD19B]/30 dark:bg-[#4FD19B]/10 dark:text-slate-100'
                      }`}
                    >
                      <span lang="ja" className="font-jp-sans text-base font-bold">
                        {unit.char}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {unit.romaji}
                      </span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          hadMiss
                            ? 'text-[#D14334] dark:text-[#F27B6D]'
                            : 'text-[#1F7A54] dark:text-[#4FD19B]'
                        }`}
                      >
                        {item.correct}/{item.correct + item.missed}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Follow-up actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {stats.missedKanaIds.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryMissed(stats.missedKanaIds)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D14334] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8372A] whitespace-nowrap dark:bg-[#F27B6D] dark:text-[#0B0F17]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>
                  {tr(
                    locale,
                    `Retry Missed Only (${stats.missedKanaIds.length})`,
                    `틀린 문자만 다시 연습 (${stats.missedKanaIds.length}자)`,
                    `Nur Fehler üben (${stats.missedKanaIds.length})`
                  )}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onRestartSame}
              className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{tr(locale, 'Practice Again', '같은 설정으로 다시', 'Nochmal üben')}</span>
            </button>

            <button
              type="button"
              onClick={onExitToPicker}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-[#1A2232]"
            >
              {tr(locale, 'Back to Picker', '선택 화면으로', 'Zurück zur Auswahl')}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // PHASE 2: ACTIVE DRILLING STAGE
  // =========================================================================
  if (!prompt) return null;

  const kanaUnit = KANA_BY_ID[prompt.kanaId];
  const answeredCount = session.history.length;
  const correctSoFar = session.history.filter((h) => h.correct).length;
  const liveAccuracy =
    answeredCount > 0 ? Math.round((correctSoFar / answeredCount) * 100) : 100;
  const isEndless = session.targetPromptCount === null;
  const progressPct = isEndless
    ? 100
    : Math.min(100, Math.round((answeredCount / Math.max(1, session.targetPromptCount!)) * 100));

  const isTypingMismatch =
    !resolution && typingEval?.status === 'mismatch' && typedInput.trim().length > 0;
  const isTypingWaitEnter = !resolution && typingEval?.status === 'exact_wait_enter';

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      {/* Quiet Top Status Header (unboxed typographic metadata) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExitToPicker}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap dark:text-slate-300 dark:hover:text-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{tr(locale, 'Picker', '선택 화면', 'Auswahl')}</span>
        </button>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
          <span className="font-semibold text-slate-800 dark:text-slate-100">
            {isEndless
              ? tr(locale, `Endless · ${answeredCount}`, `무한 · ${answeredCount}완료`, `Endlos · ${answeredCount}`)
              : `${answeredCount + 1} / ${session.targetPromptCount}`}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {tr(locale, `${liveAccuracy}% acc`, `정확도 ${liveAccuracy}%`, `${liveAccuracy}%`)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
            {tr(locale, `Streak ${session.currentStreak}`, `연속 ${session.currentStreak}`, `Serie ${session.currentStreak}`)}
          </span>
        </div>

        <button
          type="button"
          onClick={onFinishSession}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-900 whitespace-nowrap dark:border-slate-700 dark:bg-[#131924] dark:text-slate-200 dark:hover:text-slate-50"
        >
          <Flag className="h-3.5 w-3.5" />
          <span>{tr(locale, 'Finish', '종료', 'Beenden')}</span>
        </button>
      </div>

      {/* Slim Progress Hairline */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-[#254E8A] transition-all duration-200 dark:bg-[#6EA3F2]"
          style={{ width: `${isEndless ? Math.min(100, Math.max(8, (answeredCount % 20) * 5)) : progressPct}%` }}
        />
      </div>

      {/* Main Prompt Card */}
      <div className="app-card p-6 sm:p-8">
        {/* Top quiet prompt label */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {exerciseTypeLabel(prompt.type)}
            </span>
            {prompt.isRequeue && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#D14334] dark:text-[#F27B6D]">
                  {tr(locale, 'Adaptive retry', '오답 재출제', 'Wiederholung')}
                </span>
              </>
            )}
          </div>
          {session.options.syncFsrs && (
            <span className="font-mono text-[11px] text-slate-400">FSRS-6</span>
          )}
        </div>

        {/* Center Glyph or Audio Trigger */}
        <div className="my-7 flex flex-col items-center text-center">
          {prompt.type === 'audio_listening' && !resolution ? (
            <button
              type="button"
              onClick={() => playAudio(prompt.audioText)}
              className="group flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-full border-2 border-[#254E8A]/30 bg-[#EFF5FF] text-[#254E8A] transition-transform duration-150 hover:scale-105 hover:border-[#254E8A] active:scale-95 dark:border-[#6EA3F2]/35 dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]"
            >
              <Volume2 className="h-9 w-9" />
              <span className="text-[11px] font-semibold">
                {tr(locale, 'Replay (R)', '다시 듣기 (R)', 'Nochmal (R)')}
              </span>
            </button>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div
                lang="ja"
                className={`select-none font-semibold tracking-tight text-slate-900 dark:text-slate-50 ${fontClassFor(
                  prompt.fontStyle
                )} ${
                  prompt.type === 'word_reading'
                    ? 'text-4xl sm:text-5xl'
                    : 'text-6xl sm:text-7xl'
                } ${resolution?.status === 'correct' ? 'jp-stamp-pop text-[#1F7A54] dark:text-[#4FD19B]' : ''}`}
              >
                {prompt.promptMain}
              </div>

              {prompt.type === 'word_reading' && prompt.word && resolution && (
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {formatMeaning(prompt.word.meaning, state.settings.translationDisplay, locale)}
                </p>
              )}
            </div>
          )}

          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {pickLocalized(locale, prompt.promptSub)}
          </p>
        </div>

        {/* INPUT SURFACE: INSTANT ROMAJI TYPING */}
        {prompt.inputMode === 'typing' && (
          <form onSubmit={handleTypingSubmit} className="mx-auto max-w-sm space-y-3">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={typedInput}
                onChange={(e) => handleTypingChange(e.target.value)}
                disabled={Boolean(resolution)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={
                  prompt.type === 'word_reading'
                    ? tr(locale, 'Type romaji word…', '단어 로마자 입력…', 'Wort als Rōmaji…')
                    : tr(locale, 'Type romaji…', '로마자 입력…', 'Rōmaji tippen…')
                }
                aria-label={pickLocalized(locale, prompt.promptSub)}
                className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-center font-mono text-xl font-semibold tracking-wide text-slate-900 transition-colors focus:outline-none dark:bg-[#0B0F17] dark:text-slate-50 ${
                  resolution?.status === 'correct'
                    ? 'border-[#1F7A54] bg-[#ECFDF5]/60 text-[#1F7A54] dark:border-[#4FD19B] dark:bg-[#4FD19B]/10 dark:text-[#4FD19B]'
                    : resolution?.status === 'wrong' || resolution?.status === 'revealed'
                      ? 'border-[#D14334] bg-[#FEF2F2]/60 text-[#D14334] dark:border-[#F27B6D] dark:bg-[#F27B6D]/10 dark:text-[#F27B6D]'
                      : isTypingMismatch
                        ? 'border-[#D14334]/75 dark:border-[#F27B6D]/80'
                        : 'border-slate-200 focus:border-[#254E8A] dark:border-slate-700 dark:focus:border-[#6EA3F2]'
                }`}
              />
            </div>

            {isTypingWaitEnter && (
              <p className="text-center text-xs font-medium text-[#254E8A] dark:text-[#6EA3F2]">
                {tr(
                  locale,
                  'Press Enter to submit, or type "nn" to auto-advance.',
                  'Enter로 제출하거나 "nn"을 입력해 바로 넘어가세요.',
                  'Drücke Enter zum Bestätigen oder tippe „nn“ für Auto-Weiter.'
                )}
              </p>
            )}

            {isTypingMismatch && (
              <p className="text-center text-xs font-medium text-[#D14334] dark:text-[#F27B6D]">
                {tr(
                  locale,
                  'Check spelling — press Backspace to fix or Enter to see the answer.',
                  '철자를 확인해 보세요 — 지우고 다시 쓰거나 Enter로 정답을 확인하세요.',
                  'Schreibweise prüfen — korrigiere oder drücke Enter für die Lösung.'
                )}
              </p>
            )}

            {!resolution && (
              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  type="submit"
                  className="rounded-xl bg-[#254E8A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                >
                  {tr(locale, 'Check (Enter)', '확인 (Enter)', 'Prüfen (Enter)')}
                </button>
                <button
                  type="button"
                  onClick={handleReveal}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#1A2232]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{tr(locale, 'Reveal (?)', '정답 보기 (?)', 'Zeigen (?)')}</span>
                </button>
              </div>
            )}
          </form>
        )}

        {/* INPUT SURFACE: 2x2 MULTIPLE CHOICE / LISTENING / COUNTERPART */}
        {prompt.inputMode === 'choice' && prompt.options && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {prompt.options.map((opt, idx) => {
                const isSelected = resolution?.selectedOptionId === opt.id;
                let tileStyle =
                  'border-slate-200 bg-white text-slate-900 hover:border-[#254E8A]/60 hover:bg-[#EFF5FF]/60 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]/60 dark:hover:bg-[#6EA3F2]/10';
                if (resolution) {
                  if (opt.isCorrect) {
                    tileStyle =
                      'border-[#1F7A54] bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B] dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]';
                  } else if (isSelected && !opt.isCorrect) {
                    tileStyle =
                      'border-[#D14334] bg-[#FEF2F2] text-[#D14334] dark:border-[#F27B6D] dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]';
                  } else {
                    tileStyle =
                      'border-slate-200/70 bg-slate-50/50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-500';
                  }
                }

                const isJapaneseOption =
                  prompt.type === 'audio_listening' || prompt.type === 'script_pair';

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(resolution)}
                    onClick={() => handleSelectChoice(opt)}
                    className={`relative flex min-h-[68px] flex-col items-center justify-center rounded-xl border-2 px-4 py-3 transition-all duration-150 ${tileStyle}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2 left-2.5 font-mono text-[10px] font-semibold opacity-45"
                    >
                      {idx + 1}
                    </span>
                    <span
                      lang={isJapaneseOption ? 'ja' : undefined}
                      className={
                        isJapaneseOption
                          ? `${fontClassFor(prompt.fontStyle)} text-3xl font-semibold leading-none`
                          : 'font-mono text-xl font-bold tracking-tight'
                      }
                    >
                      {opt.label}
                    </span>
                    {!isJapaneseOption && locale === 'ko' && state.settings.showHangulCues && opt.subLabel && (
                      <span className="mt-0.5 text-[11px] opacity-70">{opt.subLabel}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {!resolution && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={handleReveal}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{tr(locale, 'Not sure — reveal answer (?)', '모르겠어요 — 정답 보기 (?)', 'Unsicher — Lösung zeigen (?)')}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* POST-ANSWER FEEDBACK & MANUAL ADVANCE ON MISS/REVEAL */}
        {resolution && (
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {resolution.status === 'correct' ? (
                    <span className="inline-flex items-center gap-1.5 text-[#1F7A54] dark:text-[#4FD19B]">
                      <Check className="h-4 w-4" />
                      {tr(locale, 'Correct', '정답!', 'Richtig!')}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#D14334] dark:text-[#F27B6D]">
                      <X className="h-4 w-4" />
                      {tr(
                        locale,
                        `Answer: ${prompt.displayAnswer}`,
                        `정답: ${prompt.displayAnswer}`,
                        `Lösung: ${prompt.displayAnswer}`
                      )}
                    </span>
                  )}

                  {resolution.status !== 'correct' && (
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      · {tr(locale, 'Queued for retry', '곧 다시 출제됩니다', 'Zur Wiederholung vorgemerkt')}
                    </span>
                  )}
                </div>

                {resolution.status !== 'correct' && kanaUnit && (
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickLocalized(locale, kanaUnit.mnemonic)}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => playAudio(prompt.audioText)}
                  aria-label={tr(locale, 'Listen', '다시 듣기', 'Anhören')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#1A2232]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>

                {!resolution.autoAdvance && (
                  <button
                    type="button"
                    onClick={() => commitNow(resolution)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D3F73] whitespace-nowrap dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                  >
                    <span>{tr(locale, 'Next (Enter)', '다음 (Enter)', 'Weiter (Enter)')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
