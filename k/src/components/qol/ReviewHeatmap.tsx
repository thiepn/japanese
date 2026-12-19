import React, { useMemo, useState } from 'react';
import type { ReviewEvent } from '../../types/learner';
import { buildReviewHeatmap, type HeatmapCell } from '../../engine/qolHelpers';

interface ReviewHeatmapProps {
  reviewEvents: ReviewEvent[];
  isKo: boolean;
  days?: number;
}

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#EBE7DF] dark:bg-[#222630] border border-[#E5E1D9]/80 dark:border-[#2C313E]',
  1: 'bg-[#D3E8DC] dark:bg-[#1E4435] border border-[#B7DBC7] dark:border-[#2B5E4A]',
  2: 'bg-[#86C4A4] dark:bg-[#26694E] border border-[#6FB591] dark:border-[#348564]',
  3: 'bg-[#3C9A6E] dark:bg-[#3A9970] border border-[#2E7D5B] dark:border-[#4FB286]',
  4: 'bg-[#1F6346] dark:bg-[#5CD19A] border border-[#174D36] dark:border-[#7BE0B0]',
};

export const ReviewHeatmap: React.FC<ReviewHeatmapProps> = ({
  reviewEvents,
  isKo,
  days = 90,
}) => {
  const data = useMemo(() => buildReviewHeatmap(reviewEvents, days), [reviewEvents, days]);
  const [focusedCell, setFocusedCell] = useState<HeatmapCell | null>(null);

  const selected = focusedCell || data.cells[data.cells.length - 1] || null;

  return (
    <section
      data-testid="review-heatmap-90d"
      className="rounded-xl border border-[#E5E1D9] bg-white p-5 space-y-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {isKo ? '최근 90일 FSRS 복습 활동 히트맵' : '90-Day Review Activity Heatmap'}
          </h3>
          <p className="mt-0.5 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? `총 ${data.totalReviews.toLocaleString()}회 복습 · 활동일 ${data.activeDays}/${days}일 · 최장 연속 ${data.longestStreak}일`
              : `${data.totalReviews.toLocaleString()} reviews · ${data.activeDays}/${days} active days · longest streak ${data.longestStreak}d`}
          </p>
        </div>

        {selected && (
          <p className="font-mono-nums text-xs text-[#27496D] dark:text-[#6B9FD4]" aria-live="polite">
            {selected.localDate} ·{' '}
            {selected.count === 0
              ? isKo ? '복습 기록 없음' : 'No reviews'
              : isKo ? `${selected.count}회 완료` : `${selected.count} reviews`}
          </p>
        )}
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-1" role="grid" aria-label={isKo ? '90일 복습 활동' : '90-day review activity'}>
          {data.weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1" role="row">
              {week.map((cell, dIdx) =>
                cell ? (
                  <button
                    key={cell.localDate}
                    type="button"
                    role="gridcell"
                    onMouseEnter={() => setFocusedCell(cell)}
                    onFocus={() => setFocusedCell(cell)}
                    aria-label={`${cell.localDate}: ${cell.count} ${isKo ? '회 복습' : 'reviews'}`}
                    title={`${cell.localDate}: ${cell.count} ${isKo ? '회 복습' : 'reviews'}`}
                    className={`h-3.5 w-3.5 rounded-[3px] transition-transform hover:scale-110 focus-visible:scale-110 ${LEVEL_CLASSES[cell.level]}`}
                  />
                ) : (
                  <span key={`empty-${wIdx}-${dIdx}`} className="h-3.5 w-3.5" aria-hidden="true" />
                )
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
        <span>
          {isKo
            ? '실제 FSRS 복습 완료 기록만 집계됩니다.'
            : 'Aggregated strictly from completed local FSRS review events.'}
        </span>
        <div className="flex items-center gap-1.5">
          <span>{isKo ? '적음' : 'Less'}</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span key={lvl} className={`h-3 w-3 rounded-[2px] ${LEVEL_CLASSES[lvl]}`} aria-hidden="true" />
          ))}
          <span>{isKo ? '많음' : 'More'}</span>
        </div>
      </div>
    </section>
  );
};
