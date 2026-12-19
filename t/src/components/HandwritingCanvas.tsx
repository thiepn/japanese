import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Eye, RotateCcw, Undo2 } from 'lucide-react';
import { KANJIVG_STROKES } from '../data/kanjivgStrokes';
import type { FsrsRatingValue, KanaIdentity, Locale } from '../domain/types';
import { t, tr } from '../i18n';
import { StrokeOrderViewer } from './StrokeOrderViewer';

export type HandwritingDrawingMode = 'guided' | 'assisted' | 'freehand';

interface Point {
  x: number;
  y: number;
}

interface HandwritingCanvasProps {
  kana: KanaIdentity;
  locale: Locale;
  reducedMotion?: boolean;
  onSelfAssess: (
    kanaId: string,
    rating: FsrsRatingValue,
    options?: { drawingMode?: HandwritingDrawingMode }
  ) => Promise<void>;
}

export const HandwritingCanvas: React.FC<HandwritingCanvasProps> = ({
  kana,
  locale,
  reducedMotion = false,
  onSelfAssess,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<HandwritingDrawingMode>('guided');
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [drawing, setDrawing] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const activeStrokeRef = useRef<Point[]>([]);

  const strokeData = KANJIVG_STROKES[kana.char];

  useEffect(() => {
    setStrokes([]);
    setShowCompare(false);
    setSavedFeedback(null);
  }, [kana.id]);

  const redraw = useCallback(
    (allStrokes: Point[][], currentStroke?: Point[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = 260;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const isDark = document.documentElement.classList.contains('dark');

      // Quadrant practice grid
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.24)' : 'rgba(148, 163, 184, 0.42)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(size / 2, 0);
      ctx.lineTo(size / 2, size);
      ctx.moveTo(0, size / 2);
      ctx.lineTo(size, size / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Reference ghost overlay according to mode
      if (strokeData && (mode === 'guided' || mode === 'assisted' || showCompare)) {
        const scale = size / 109;
        ctx.save();
        ctx.scale(scale, scale);
        ctx.strokeStyle = showCompare
          ? isDark
            ? 'rgba(110, 163, 242, 0.62)'
            : 'rgba(37, 78, 138, 0.46)'
          : mode === 'guided'
            ? isDark
              ? 'rgba(248, 250, 252, 0.16)'
              : 'rgba(15, 23, 42, 0.12)'
            : isDark
              ? 'rgba(248, 250, 252, 0.08)'
              : 'rgba(15, 23, 42, 0.06)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const pathsToDraw =
          mode === 'assisted' && !showCompare
            ? strokeData.strokes.slice(0, Math.max(1, Math.ceil(strokeData.strokes.length / 2)))
            : strokeData.strokes;
        for (const d of pathsToDraw) {
          const p = new Path2D(d);
          ctx.stroke(p);
        }
        ctx.restore();
      }

      // Draw user strokes
      ctx.strokeStyle = isDark ? '#F8FAFC' : '#0F172A';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const drawPath = (pts: Point[]) => {
        if (pts.length === 0) return;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        if (pts.length === 1) {
          ctx.lineTo(pts[0].x + 0.5, pts[0].y + 0.5);
        } else {
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
        }
        ctx.stroke();
      };

      for (const s of allStrokes) drawPath(s);
      if (currentStroke && currentStroke.length > 0) drawPath(currentStroke);

      ctx.restore();
    },
    [mode, showCompare, strokeData]
  );

  useEffect(() => {
    redraw(strokes);
  }, [strokes, redraw]);

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(() => {
      redraw(strokes, activeStrokeRef.current.length > 0 ? activeStrokeRef.current : undefined);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [strokes, redraw]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 260 / rect.width;
    const scaleY = 260 / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getLocalPoint(e);
    activeStrokeRef.current = [pt];
    setDrawing(true);
    setSavedFeedback(null);
    redraw(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const pt = getLocalPoint(e);
    activeStrokeRef.current = [...activeStrokeRef.current, pt];
    redraw(strokes, activeStrokeRef.current);
  };

  const finishStroke = () => {
    if (!drawing) return;
    setDrawing(false);
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = [];
    if (finished.length > 0) {
      setStrokes((prev) => [...prev, finished]);
    }
  };

  const handleRate = async (rating: FsrsRatingValue) => {
    await onSelfAssess(kana.id, rating, { drawingMode: mode });
    setSavedFeedback(tr(locale, 'Saved.', '저장됨', 'Gespeichert.'));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
      {/* Interactive Canvas */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700/80 dark:bg-[#1A2232]">
          {(['guided', 'assisted', 'freehand'] as HandwritingDrawingMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                mode === m
                  ? 'bg-white text-[#254E8A] shadow-xs dark:bg-[#131924] dark:text-[#6EA3F2]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              {t(locale, `handwriting.mode.${m}`)}
            </button>
          ))}
        </div>

        <canvas
          ref={canvasRef}
          width={260}
          height={260}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          aria-label={`${kana.char} handwriting practice canvas`}
          className="touch-drawing-surface h-[260px] w-[260px] cursor-crosshair rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-700/80 dark:bg-[#0B0F17]"
        />

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setStrokes((prev) => prev.slice(0, -1))}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Undo2 className="h-3.5 w-3.5" />
            {t(locale, 'common.undo')}
          </button>
          <button
            type="button"
            onClick={() => {
              setStrokes([]);
              setShowCompare(false);
            }}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Eraser className="h-3.5 w-3.5" />
            {t(locale, 'common.clear')}
          </button>
          <button
            type="button"
            onClick={() => setShowCompare((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 font-medium transition-colors ${
              showCompare
                ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {tr(locale, 'Overlay Compare', '정답 겹쳐 비교', 'Vorlage einblenden')}
          </button>
        </div>
      </div>

      {/* Reference Stroke Diagram & Self-Rating */}
      <div className="space-y-4">
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span lang="ja" className="font-jp-brush text-3xl text-slate-900 dark:text-slate-50">
                {kana.char}
              </span>
              <span className="ml-2.5 font-mono text-base font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
                {kana.romaji}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {tr(locale, `Strokes: ${strokes.length}`, `획: ${strokes.length}`, `Striche: ${strokes.length}`)}
              {strokeData ? ` / ${strokeData.strokes.length}` : ''}
            </span>
          </div>

          <div className="mt-3">
            <StrokeOrderViewer
              char={kana.char}
              locale={locale}
              size={116}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t(locale, 'handwriting.selfCompareNote')}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { rating: 1 as FsrsRatingValue, label: t(locale, 'session.rating.again'), tone: 'border-[#D14334]/35 text-[#D14334] hover:bg-[#FEF2F2] dark:border-[#F27B6D]/35 dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15' },
              { rating: 2 as FsrsRatingValue, label: t(locale, 'session.rating.hard'), tone: 'border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-500/35 dark:text-amber-400 dark:hover:bg-amber-500/15' },
              { rating: 3 as FsrsRatingValue, label: t(locale, 'session.rating.good'), tone: 'border-[#1F7A54]/35 text-[#1F7A54] hover:bg-[#ECFDF5] dark:border-[#4FD19B]/35 dark:text-[#4FD19B] dark:hover:bg-[#4FD19B]/15' },
              { rating: 4 as FsrsRatingValue, label: t(locale, 'session.rating.easy'), tone: 'border-[#254E8A]/35 text-[#254E8A] hover:bg-[#EFF5FF] dark:border-[#6EA3F2]/35 dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15' },
            ].map((btn) => (
              <button
                key={btn.rating}
                type="button"
                onClick={() => void handleRate(btn.rating)}
                className={`rounded-xl border bg-white px-3 py-2 text-xs font-semibold transition-colors dark:bg-[#131924] ${btn.tone}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          {savedFeedback && (
            <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#1F7A54] dark:text-[#4FD19B]">
              <RotateCcw className="h-3.5 w-3.5" />
              {savedFeedback}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
