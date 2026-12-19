import React from 'react';
import { useKotoba } from '../context/KotobaContext';
import mascotImg from '../assets/images/mascot_mame_avatar_1795269968857.jpg';

const MASCOT_IMG = mascotImg;

interface MascotCompanionProps {
  mood?: 'welcome' | 'due' | 'happy' | 'encourage' | 'tip';
  message?: string;
  compact?: boolean;
}

export const MascotCompanion: React.FC<MascotCompanionProps> = ({ mood = 'welcome', message, compact = false }) => {
  const { preferences, t } = useKotoba();
  if (!preferences.mascotEnabled) return null;

  const defaultMsg =
    mood === 'due'
      ? t.mascot.dueReminder
      : mood === 'happy'
        ? t.mascot.greatRecall
        : mood === 'encourage'
          ? t.mascot.gentleError
          : mood === 'tip'
            ? t.mascot.confusionTip
            : t.mascot.welcome;

  const text = message || defaultMsg;

  return (
    <div
      className={`flex items-start gap-3.5 rounded-xl border border-[#E5E1D9] bg-white dark:border-[#2C313E] dark:bg-[#1A1D24] ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] dark:border-[#2C313E] dark:bg-[#222630] ${
          compact ? 'h-11 w-11' : 'h-14 w-14'
        } ${preferences.mascotAnimations ? 'transition-transform duration-200 hover:-translate-y-0.5' : ''}`}
      >
        <img
          src={MASCOT_IMG}
          alt={t.mascot.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">{t.mascot.name}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">{text}</p>
      </div>
    </div>
  );
};
