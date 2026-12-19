import React, { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { KANJIVG_STROKES, type KanaStrokeData } from '../data/kanjivgStrokes';
import type { Locale } from '../domain/types';
import { tr } from '../i18n';

interface StrokeOrderViewerProps {
  char: string;
  locale: Locale;
  size?: number;
  reducedMotion?: boolean;
}

const STROKE_COLORS = [
  '#254E8A',
  '#D14334',
  '#1F7A54',
  '#D97706',
  '#7C3AED',
  '#0891B2',
];

const SingleGlyphStrokeSvg: React.FC<{
  glyph: string;
  data: KanaStrokeData;
  size: number;
  visibleCount: number;
  showNumbers: boolean;
}> = ({ glyph, data, size, visibleCount, showNumbers }) => {
  return (
    <div className="flex flex-col items-center gap-1">
      <svg
        width={size}
        height={size}
        viewBox="0 0 109 109"
        role="img"
        aria-label={`${glyph} stroke order (${data.strokes.length} strokes)`}
        className="rounded-xl border border-slate-200 bg-white dark:border-slate-700/80 dark:bg-[#131924]"
      >
        {/* Quadrant practice crosshairs */}
        <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="currentColor" strokeDasharray="3 4" className="text-slate-200 dark:text-slate-700" strokeWidth="1" />
        <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="currentColor" strokeDasharray="3 4" className="text-slate-200 dark:text-slate-700" strokeWidth="1" />

        {/* Ghost background of all strokes */}
        {data.strokes.map((d, i) => (
          <path
            key={`ghost-${i}`}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-slate-100 dark:text-slate-800"
          />
        ))}

        {/* Active strokes up to visibleCount */}
        {data.strokes.slice(0, visibleCount).map((d, i) => (
          <path
            key={`stroke-${i}`}
            d={d}
            fill="none"
            stroke={STROKE_COLORS[i % STROKE_COLORS.length]}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="dark:brightness-125"
          />
        ))}

        {/* Stroke numbers */}
        {showNumbers &&
          data.numbers.slice(0, visibleCount).map((num, idx) => (
            <text
              key={`num-${idx}`}
              x={num.x}
              y={num.y}
              fontSize="9"
              fontWeight="700"
              fill={STROKE_COLORS[idx % STROKE_COLORS.length]}
              className="select-none font-mono dark:brightness-125"
            >
              {num.n}
            </text>
          ))}
      </svg>
      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
        {glyph} · {data.strokes.length}
      </span>
    </div>
  );
};

export const StrokeOrderViewer: React.FC<StrokeOrderViewerProps> = ({
  char,
  locale,
  size = 132,
  reducedMotion = false,
}) => {
  const glyphs = Array.from(char);
  const items = glyphs
    .map((g) => ({ glyph: g, data: KANJIVG_STROKES[g] }))
    .filter((x): x is { glyph: string; data: KanaStrokeData } => Boolean(x.data));

  const totalStrokes = items.reduce((sum, x) => sum + x.data.strokes.length, 0);
  const [step, setStep] = useState(totalStrokes);
  const [playing, setPlaying] = useState(false);
  const [showNumbers, setShowNumbers] = useState(true);

  useEffect(() => {
    setStep(totalStrokes);
    setPlaying(false);
  }, [char, totalStrokes]);

  useEffect(() => {
    if (!playing) return;
    if (step >= totalStrokes) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStep((s) => Math.min(totalStrokes, s + 1));
    }, reducedMotion ? 900 : 620);
    return () => window.clearTimeout(timer);
  }, [playing, step, totalStrokes, reducedMotion]);

  if (items.length === 0) {
    return (
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {tr(
          locale,
          'No stroke diagram available for this character.',
          '이 문자에는 획순 데이터가 없습니다.',
          'Für dieses Zeichen ist kein Strichdiagramm verfügbar.'
        )}
      </p>
    );
  }

  let runningOffset = 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {items.map((item, idx) => {
          const visible = Math.max(0, Math.min(item.data.strokes.length, step - runningOffset));
          runningOffset += item.data.strokes.length;
          return (
            <SingleGlyphStrokeSvg
              key={`${item.glyph}-${idx}`}
              glyph={item.glyph}
              data={item.data}
              size={items.length > 1 ? Math.min(size, 114) : size}
              visibleCount={visible}
              showNumbers={showNumbers}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => {
            setStep(1);
            setPlaying(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Play className="h-3.5 w-3.5" />
          {tr(locale, 'Animate', '획순 재생', 'Animieren')}
        </button>

        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStep((s) => (s >= totalStrokes ? 1 : s + 1));
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-slate-800 tabular-nums"
        >
          {tr(locale, `Step (${step}/${totalStrokes})`, `단계 (${step}/${totalStrokes})`, `Schritt (${step}/${totalStrokes})`)}
        </button>

        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStep(totalStrokes);
          }}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {tr(locale, 'All', '전체', 'Alle')}
        </button>

        <label className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <input
            type="checkbox"
            checked={showNumbers}
            onChange={(e) => setShowNumbers(e.target.checked)}
            className="accent-[#254E8A] dark:accent-[#6EA3F2]"
          />
          {tr(locale, 'Numbers', '번호 표시', 'Nummern')}
        </label>
      </div>
    </div>
  );
};
