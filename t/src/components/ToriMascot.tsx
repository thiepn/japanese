import React from 'react';
import { motion } from 'motion/react';

export type ToriMood = 'idle' | 'happy' | 'encouraging' | 'curious' | 'listening' | 'celebrating';

interface ToriMascotProps {
  mood?: ToriMood;
  message?: string;
  cheerJa?: string;
  cheerSub?: string;
  mode: 'full' | 'reduced' | 'disabled';
  reducedMotion?: boolean;
  size?: 'xs' | 'sm' | 'md';
}

/**
 * Original lightweight geometric origami crane mascot (Tori) crafted for THIEPN Japanese.
 * Calm, supportive, adult-friendly, and completely optional/disableable.
 */
export const ToriMascot: React.FC<ToriMascotProps> = ({
  mood = 'idle',
  message,
  cheerJa,
  cheerSub,
  mode,
  reducedMotion = false,
  size = 'md',
}) => {
  if (mode === 'disabled') return null;

  const px = size === 'xs' ? 28 : size === 'sm' ? 40 : 54;
  const shouldAnimate = mode === 'full' && !reducedMotion;

  const wingAngle =
    mood === 'celebrating' ? -10 : mood === 'happy' ? -6 : mood === 'listening' ? 4 : 0;

  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <motion.div
        className="shrink-0 select-none"
        animate={
          shouldAnimate
            ? {
                y: mood === 'celebrating' ? [0, -4, 0] : [0, -2, 0],
                rotate: wingAngle,
              }
            : undefined
        }
        transition={
          shouldAnimate
            ? {
                duration: mood === 'celebrating' ? 0.9 : 3.2,
                repeat: mood === 'celebrating' ? 2 : Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
        aria-hidden="true"
      >
        <svg
          width={px}
          height={px}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Tori origami crane"
        >
          {/* Subtle circular backdrop */}
          <circle
            cx="32"
            cy="32"
            r="28"
            className="fill-[#EFF5FF] dark:fill-[#1A2232]"
          />
          {/* Back origami wing */}
          <polygon
            points="32,31 12,17 24,37"
            className="fill-[#3B6CB7] dark:fill-[#5588DB]"
          />
          {/* Body facet */}
          <polygon
            points="21,36 44,32 32,46"
            className="fill-[#254E8A] dark:fill-[#6EA3F2]"
          />
          {/* Front raised wing */}
          <polygon
            points="30,35 50,15 41,34"
            className="fill-[#D14334] dark:fill-[#F27B6D]"
          />
          {/* Origami neck & head */}
          <polygon
            points="23,36 16,21 26,28"
            className="fill-[#1D3F73] dark:fill-[#5E93E6]"
          />
          <polygon
            points="16,21 9,24 19,25"
            className="fill-[#D14334] dark:fill-[#F27B6D]"
          />
          {/* Tail facet */}
          <polygon
            points="43,32 54,26 47,36"
            className="fill-[#254E8A] dark:fill-[#6EA3F2]"
          />
          {/* Expressive subtle eye dot */}
          <circle cx="17.5" cy="23" r="1.2" className="fill-white dark:fill-[#0B0F17]" />
        </svg>
      </motion.div>
      {(cheerJa || message) && (
        <div className="min-w-0">
          {cheerJa && (
            <div className="inline-flex flex-wrap items-baseline gap-1.5 rounded-xl border border-[#D14334]/20 bg-[#FEF2F2]/80 px-2.5 py-1 dark:border-[#F27B6D]/25 dark:bg-[#F27B6D]/10">
              <span
                lang="ja"
                className="font-jp-serif text-xs font-bold text-[#D14334] dark:text-[#F27B6D]"
              >
                {cheerJa}
              </span>
              {cheerSub && (
                <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  {cheerSub}
                </span>
              )}
            </div>
          )}
          {message && (
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {message}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
