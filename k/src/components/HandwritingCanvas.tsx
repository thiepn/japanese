import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Compass, Eraser, Eye, Play, RotateCcw, Undo2, AlertCircle } from 'lucide-react';
import { useKotoba } from '../context/KotobaContext';
import { getStrokeStartGuide, validateDrawnStroke } from '../engine/strokeValidation';

export type HandwritingMode = 'reference' | 'guided' | 'tracing' | 'assisted' | 'freehand';

interface HandwritingCanvasProps {
  literal: string;
  strokePaths: string[];
  initialMode?: HandwritingMode;
  hideOutlineUntilHint?: boolean;
  onSelfAssess?: (matched: boolean) => void;
  onGuidedComplete?: (stats: { mistakes: number; totalStrokes: number }) => void;
}

interface Point {
  x: number;
  y: number;
}

/**
 * Kanji Handwriting & Stroke-Validation Studio.
 * Supports 5 modes: Stroke-order reference, Guided Stroke Check (live KanjiVG vector validation),
 * Guided tracing, Assisted grid, and Freehand recall.
 * Uses genuine KanjiVG r20260714 SVG paths (viewBox 0 0 109 109).
 * Tracing and guided stroke checks build motor accuracy and NEVER inflate independent FSRS recall mastery.
 */
export const HandwritingCanvas: React.FC<HandwritingCanvasProps> = ({
  literal,
  strokePaths,
  initialMode = 'reference',
  hideOutlineUntilHint = false,
  onSelfAssess,
  onGuidedComplete,
}) => {
  const { t, preferences } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';
  const [mode, setMode] = useState<HandwritingMode>(initialMode);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [currentStroke, setCurrentStroke] = useState<Point[] | null>(null);
  const [animStep, setAnimStep] = useState<number>(strokePaths.length);
  const [revealed, setRevealed] = useState<boolean>(false);

  // Guided Stroke Check state
  const [activeStrokeIdx, setActiveStrokeIdx] = useState<number>(0);
  const [guidedMistakes, setGuidedMistakes] = useState<number>(0);
  const [showHintArrow, setShowHintArrow] = useState<boolean>(!hideOutlineUntilHint);
  const [guidedFeedback, setGuidedFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [guidedCompleted, setGuidedCompleted] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setStrokes([]);
    setCurrentStroke(null);
    setAnimStep(strokePaths.length);
    setRevealed(false);
    setActiveStrokeIdx(0);
    setGuidedMistakes(0);
    setShowHintArrow(!hideOutlineUntilHint);
    setGuidedFeedback(null);
    setGuidedCompleted(false);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [literal, strokePaths.length, initialMode, hideOutlineUntilHint]);

  const currentGuideArrow = useMemo(() => {
    if (mode !== 'guided' || activeStrokeIdx >= strokePaths.length) return null;
    return getStrokeStartGuide(strokePaths[activeStrokeIdx]);
  }, [mode, activeStrokeIdx, strokePaths]);

  // Draw live user ink onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = 260;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const isDark = document.documentElement.classList.contains('dark');
    ctx.strokeStyle = mode === 'guided' ? '#C83E2B' : isDark ? '#F2F0EC' : '#1C1B19';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawnList = mode === 'guided' ? (currentStroke ? [currentStroke] : []) : currentStroke ? [...strokes, currentStroke] : strokes;
    for (const s of drawnList) {
      if (s.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(s[0].x, s[0].y);
      for (let i = 1; i < s.length; i++) {
        ctx.lineTo(s[i].x, s[i].y);
      }
      ctx.stroke();
    }
  }, [strokes, currentStroke, mode, preferences.theme]);

  const replayAnimation = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (strokePaths.length === 0) return;
    if (mode === 'guided') {
      setShowHintArrow(true);
      return;
    }
    setAnimStep(1);
    let step = 1;
    timerRef.current = window.setInterval(() => {
      step++;
      if (step > strokePaths.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
      } else {
        setAnimStep(step);
      }
    }, 520);
  };

  const resetGuided = () => {
    setActiveStrokeIdx(0);
    setGuidedMistakes(0);
    setShowHintArrow(!hideOutlineUntilHint);
    setGuidedFeedback(null);
    setGuidedCompleted(false);
    setCurrentStroke(null);
  };

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 260,
      y: ((e.clientY - rect.top) / rect.height) * 260,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (mode === 'reference') return;
    if (mode === 'guided' && (guidedCompleted || strokePaths.length === 0)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setCurrentStroke([getPointerPos(e)]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!currentStroke) return;
    setCurrentStroke((prev) => (prev ? [...prev, getPointerPos(e)] : null));
  };

  const handlePointerUp = () => {
    if (!currentStroke) return;
    if (mode === 'guided') {
      const expectedPathD = strokePaths[activeStrokeIdx];
      if (expectedPathD && currentStroke.length >= 2) {
        const res = validateDrawnStroke({
          userPoints: currentStroke,
          canvasSize: 260,
          expectedPathD,
        });
        if (res.accepted) {
          const nextIdx = activeStrokeIdx + 1;
          setActiveStrokeIdx(nextIdx);
          setShowHintArrow(!hideOutlineUntilHint);
          if (nextIdx >= strokePaths.length) {
            setGuidedCompleted(true);
            setGuidedFeedback({
              ok: true,
              text: isKo
                ? `완료! ${strokePaths.length}획을 올바른 순서와 방향으로 썼습니다.`
                : `Complete! All ${strokePaths.length} strokes validated in order.`,
            });
            onGuidedComplete?.({ mistakes: guidedMistakes, totalStrokes: strokePaths.length });
          } else {
            setGuidedFeedback({
              ok: true,
              text: isKo
                ? `${nextIdx}획 정확! 다음 ${nextIdx + 1}획을 이어서 그리세요.`
                : `Stroke ${nextIdx} snapped! Draw stroke ${nextIdx + 1} next.`,
            });
          }
        } else {
          setGuidedMistakes((m) => m + 1);
          setShowHintArrow(true);
          setGuidedFeedback({
            ok: false,
            text: isKo ? res.feedbackKo : res.feedbackEn,
          });
        }
      }
      setCurrentStroke(null);
      return;
    }

    if (currentStroke.length >= 2) {
      setStrokes((prev) => [...prev, currentStroke]);
    }
    setCurrentStroke(null);
  };

  const showGuideOverlay =
    mode === 'reference' ||
    mode === 'guided' ||
    mode === 'tracing' ||
    (mode === 'assisted' && strokes.length < strokePaths.length) ||
    (mode === 'freehand' && revealed);

  const guidedAccuracyPct =
    strokePaths.length > 0
      ? Math.max(0, Math.round((strokePaths.length / (strokePaths.length + guidedMistakes)) * 100))
      : 100;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F2EFEA] p-1 dark:bg-[#222630]">
        {(
          [
            ['reference', t.academy.strokeOrderRef],
            ['guided', isKo ? '필순 검증 쓰기' : 'Guided Check'],
            ['tracing', t.academy.guidedTracing],
            ['assisted', t.academy.assistedWriting],
            ['freehand', t.academy.freehandWriting],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            data-testid={`handwriting-mode-${m}`}
            onClick={() => {
              setMode(m);
              setStrokes([]);
              setCurrentStroke(null);
              setRevealed(false);
              setAnimStep(strokePaths.length);
              setActiveStrokeIdx(0);
              setGuidedMistakes(0);
              setShowHintArrow(!hideOutlineUntilHint);
              setGuidedFeedback(null);
              setGuidedCompleted(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === m
                ? 'bg-white text-[#1C1B19] shadow-sm dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div
          className="relative h-[260px] w-[260px] shrink-0 overflow-hidden rounded-xl border border-[#E5E1D9] bg-white dark:border-[#2C313E] dark:bg-[#14171E]"
          data-testid="handwriting-pad"
        >
          {/* Traditional kanji writing crosshair grid + KanjiVG overlays */}
          <svg viewBox="0 0 109 109" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="currentColor" strokeDasharray="3 3" className="text-[#E5E1D9] dark:text-[#2C313E]" strokeWidth="0.8" />
            <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="currentColor" strokeDasharray="3 3" className="text-[#E5E1D9] dark:text-[#2C313E]" strokeWidth="0.8" />

            {mode === 'guided' &&
              strokePaths.map((d, i) => {
                const isDone = i < activeStrokeIdx;
                const isCurrent = i === activeStrokeIdx && !guidedCompleted;
                if (!isDone && !isCurrent && hideOutlineUntilHint && !showHintArrow) {
                  return null;
                }
                if (isDone) {
                  return (
                    <path
                      key={i}
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity={0.95}
                      strokeWidth={3.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#1C1B19] dark:text-[#F2F0EC]"
                    />
                  );
                }
                if (isCurrent && showHintArrow) {
                  return (
                    <path
                      key={i}
                      d={d}
                      fill="none"
                      stroke="#C83E2B"
                      strokeOpacity={0.68}
                      strokeWidth={3.4}
                      strokeDasharray="3 2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                }
                if (!hideOutlineUntilHint) {
                  return (
                    <path
                      key={i}
                      d={d}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#5C5952] dark:text-[#A4A9B4]"
                    />
                  );
                }
                return null;
              })}

            {/* Directional start dot & vector arrow for active stroke in Guided Check mode */}
            {mode === 'guided' && !guidedCompleted && showHintArrow && currentGuideArrow && (
              <g>
                <line
                  x1={currentGuideArrow.start.x}
                  y1={currentGuideArrow.start.y}
                  x2={currentGuideArrow.arrowTip.x}
                  y2={currentGuideArrow.arrowTip.y}
                  stroke="#C83E2B"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
                <circle cx={currentGuideArrow.start.x} cy={currentGuideArrow.start.y} r={4.6} fill="#C83E2B" />
                <text
                  x={currentGuideArrow.start.x}
                  y={currentGuideArrow.start.y + 1.8}
                  textAnchor="middle"
                  fontSize="5.2"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {activeStrokeIdx + 1}
                </text>
              </g>
            )}

            {mode !== 'guided' &&
              showGuideOverlay &&
              strokePaths.slice(0, mode === 'reference' ? animStep : strokePaths.length).map((d, i) => {
                const isNextStroke = mode === 'assisted' && i === strokes.length;
                const isLatestAnim = mode === 'reference' && i === animStep - 1;
                return (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={
                      isLatestAnim || isNextStroke
                        ? '#C83E2B'
                        : mode === 'reference'
                          ? '#27496D'
                          : 'currentColor'
                    }
                    strokeOpacity={
                      mode === 'reference' ? 0.92 : mode === 'tracing' ? 0.25 : isNextStroke ? 0.65 : mode === 'freehand' ? 0.35 : 0.1
                    }
                    strokeWidth={mode === 'reference' ? 3.5 : 3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#5C5952] dark:text-[#A4A9B4]"
                  />
                );
              })}
          </svg>

          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative z-10 h-full w-full touch-none ${
              mode === 'reference' || (mode === 'guided' && guidedCompleted) ? 'cursor-default' : 'cursor-crosshair'
            }`}
            aria-label={`Handwriting pad for ${literal}`}
          />
        </div>

        <div className="flex-1 space-y-3">
          <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {mode === 'guided' ? (
              <span className="font-mono-nums" data-testid="handwriting-guided-progress">
                {isKo
                  ? `진행: ${activeStrokeIdx} / ${strokePaths.length}획 · 정확도 ${guidedAccuracyPct}%${guidedMistakes > 0 ? ` (재시도 ${guidedMistakes})` : ''}`
                  : `Progress: ${activeStrokeIdx} / ${strokePaths.length} strokes · Accuracy ${guidedAccuracyPct}%${guidedMistakes > 0 ? ` (${guidedMistakes} retries)` : ''}`}
              </span>
            ) : (
              <span className="font-mono-nums">
                {isKo
                  ? `KanjiVG 필순 데이터: 총 ${strokePaths.length}획 · 입력한 획: ${strokes.length}획`
                  : `KanjiVG verified stroke order: ${strokePaths.length} strokes · Drawn: ${strokes.length}`}
              </span>
            )}
          </div>

          {mode === 'guided' && guidedFeedback && (
            <div
              data-testid="handwriting-guided-feedback"
              className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
                guidedFeedback.ok
                  ? 'border-[#2E7D5B]/35 bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4FB286]'
                  : 'border-[#C83E2B]/35 bg-[#C83E2B]/10 text-[#C83E2B] dark:text-[#E56A57]'
              }`}
            >
              {guidedFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{guidedFeedback.text}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {mode === 'guided' ? (
              <>
                <button
                  type="button"
                  data-testid="handwriting-hint-btn"
                  onClick={() => setShowHintArrow((prev) => !prev)}
                  disabled={guidedCompleted || strokePaths.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] disabled:opacity-40 dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  {showHintArrow
                    ? isKo
                      ? '가이드 숨기기'
                      : 'Hide Guide'
                    : isKo
                      ? '다음 획 힌트'
                      : 'Stroke Hint'}
                </button>
                <button
                  type="button"
                  onClick={resetGuided}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  {isKo ? '처음부터 다시' : 'Practice Again'}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={replayAnimation}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.academy.replayStrokes}
                </button>
                {mode !== 'reference' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                      disabled={strokes.length === 0}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] disabled:opacity-40 dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
                    >
                      <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.academy.undoStroke}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStrokes([]);
                        setRevealed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
                    >
                      <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.academy.clearCanvas}
                    </button>
                  </>
                )}
                {mode === 'freehand' && (
                  <button
                    type="button"
                    onClick={() => setRevealed((r) => !r)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-3 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.academy.selfAssessWrite}
                  </button>
                )}
              </>
            )}
          </div>

          {mode === 'freehand' && revealed && onSelfAssess && (
            <div className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 dark:border-[#2C313E] dark:bg-[#222630]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '표준 필순과 내 글씨를 비교하고 정직하게 자기평가하세요.'
                  : 'Compare your freehand recall honestly against the KanjiVG reference.'}
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => onSelfAssess(true)}
                  className="rounded-md bg-[#2E7D5B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#246649]"
                >
                  {isKo ? '정확히 씀' : 'Recalled Accurately'}
                </button>
                <button
                  type="button"
                  onClick={() => onSelfAssess(false)}
                  className="rounded-md bg-[#C83E2B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#AE3120]"
                >
                  {isKo ? '다시 연습 필요' : 'Needs Practice'}
                </button>
              </div>
            </div>
          )}

          {(mode === 'tracing' || mode === 'guided') && (
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              <RotateCcw className="mr-1 inline h-3 w-3" aria-hidden="true" />
              {mode === 'guided'
                ? isKo
                  ? '시작점과 방향에 맞춰 한 획씩 그리면 자동 검증됩니다. (필순 훈련은 FSRS 암기 숙련도를 임의로 올리지 않습니다.)'
                  : 'Draw each stroke in order along its start point and direction to snap it cleanly. Stroke checks build muscle memory without inflating FSRS recall mastery.'
                : isKo
                  ? '따라 쓰기는 감각 익히기용이며 독립 쓰기 정착 증거로 인정되지 않습니다.'
                  : 'Guided tracing builds motor familiarity and does not advance independent writing mastery.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
