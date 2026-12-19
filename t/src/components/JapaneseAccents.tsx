import React from 'react';
import type { Locale } from '../domain/types';

export type JapaneseSeasonKey = 'spring' | 'summer' | 'autumn' | 'winter';

export interface JapaneseGreetingInfo {
  ja: string;
  reading: string;
  localized: string;
}

export interface JapaneseCalendarInfo {
  dateText: string;
  seasonKey: JapaneseSeasonKey;
  seasonKanji: string;
  seasonLabel: string;
}

const JP_WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'] as const;

export function getJapaneseTimeGreeting(date: Date, locale: Locale): JapaneseGreetingInfo {
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) {
    return {
      ja: 'おはよう',
      reading: 'Ohayō',
      localized: locale === 'ko' ? '좋은 아침이에요' : locale === 'de' ? 'Guten Morgen' : 'Good morning',
    };
  }
  if (hour >= 11 && hour < 18) {
    return {
      ja: 'こんにちは',
      reading: 'Konnichiwa',
      localized: locale === 'ko' ? '안녕하세요' : locale === 'de' ? 'Guten Tag' : 'Good afternoon',
    };
  }
  return {
    ja: 'こんばんは',
    reading: 'Konbanwa',
    localized: locale === 'ko' ? '좋은 저녁이에요' : locale === 'de' ? 'Guten Abend' : 'Good evening',
  };
}

export function getJapaneseCalendarInfo(date: Date, locale: Locale): JapaneseCalendarInfo {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = JP_WEEKDAYS[date.getDay()];
  const dateText = `${month}月${day}日 (${weekday})`;

  if (month >= 3 && month <= 5) {
    return {
      dateText,
      seasonKey: 'spring',
      seasonKanji: '春',
      seasonLabel: locale === 'ko' ? '봄' : locale === 'de' ? 'Frühling' : 'Spring',
    };
  }
  if (month >= 6 && month <= 8) {
    return {
      dateText,
      seasonKey: 'summer',
      seasonKanji: '夏',
      seasonLabel: locale === 'ko' ? '여름' : locale === 'de' ? 'Sommer' : 'Summer',
    };
  }
  if (month >= 9 && month <= 11) {
    return {
      dateText,
      seasonKey: 'autumn',
      seasonKanji: '秋',
      seasonLabel: locale === 'ko' ? '가을' : locale === 'de' ? 'Herbst' : 'Autumn',
    };
  }
  return {
    dateText,
    seasonKey: 'winter',
    seasonKanji: '冬',
    seasonLabel: locale === 'ko' ? '겨울' : locale === 'de' ? 'Winter' : 'Winter',
  };
}

/**
 * Tiny crisp seasonal vector glyph paired with the Japanese calendar date on the Hub.
 */
export const SeasonalGlyph: React.FC<{ season: JapaneseSeasonKey; className?: string }> = ({
  season,
  className = 'h-3.5 w-3.5',
}) => {
  if (season === 'spring') {
    // 5-petal sakura blossom
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`${className} text-rose-400 dark:text-rose-300`}>
        <path
          d="M10 2.5C11.2 4.3 11.4 6.2 10 7.6C8.6 6.2 8.8 4.3 10 2.5ZM17.1 7.7C15.5 9.2 13.7 9.6 12.2 8.7C13 7 14.9 6.6 17.1 7.7ZM14.4 16.3C12.5 15.5 11.4 14 11.4 12.2C13.1 12.3 14.3 13.8 14.4 16.3ZM5.6 16.3C5.7 13.8 6.9 12.3 8.6 12.2C8.6 14 7.5 15.5 5.6 16.3ZM2.9 7.7C5.1 6.6 7 7 7.8 8.7C6.3 9.6 4.5 9.2 2.9 7.7Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
        <circle cx="10" cy="10" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  if (season === 'summer') {
    // Minimal summer sun
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`${className} text-amber-500 dark:text-amber-300`}>
        <circle cx="10" cy="10" r="3.8" fill="currentColor" />
        <path
          d="M10 2.5V4.4M10 15.6V17.5M2.5 10H4.4M15.6 10H17.5M4.7 4.7L6 6M14 14L15.3 15.3M15.3 4.7L14 6M6 14L4.7 15.3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (season === 'autumn') {
    // Momiji autumn leaf silhouette
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`${className} text-[#D14334] dark:text-[#F27B6D]`}>
        <path
          d="M10 2.3L11.6 7.1L16.3 5.7L13.2 9.6L16.8 12.4L12 12.7L12.7 15.5L10.7 13.8V17.6H9.3V13.8L7.3 15.5L8 12.7L3.2 12.4L6.8 9.6L3.7 5.7L8.4 7.1L10 2.3Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
      </svg>
    );
  }
  // Winter snowflake crystal
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`${className} text-sky-500 dark:text-sky-300`}>
      <path
        d="M10 2.5V17.5M3.5 6.25L16.5 13.75M16.5 6.25L3.5 13.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="10" cy="10" r="2" fill="currentColor" />
    </svg>
  );
};

/**
 * Bespoke vermilion Hanamaru (花丸) reward stamp for completed lessons, 3/3 routines & milestones.
 */
export const HanamaruStamp: React.FC<{
  size?: 'xs' | 'sm' | 'md';
  perfect?: boolean;
  animate?: boolean;
  label?: string;
  className?: string;
}> = ({ size = 'sm', perfect = false, animate = false, label, className = '' }) => {
  const px = size === 'xs' ? 18 : size === 'sm' ? 26 : 44;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${animate ? 'jp-stamp-pop' : ''} ${className}`}
      title={label}
      aria-label={label}
      role={label ? 'img' : undefined}
      aria-hidden={label ? undefined : true}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="-rotate-6 text-[#D14334] dark:text-[#F27B6D]"
      >
        {/* Outer scalloped flower petals */}
        <path
          d="M24 5.5C27.4 5.5 29.7 8.4 29.4 11.4C32.4 10.2 36 11.7 37.3 14.8C38.6 17.9 37.1 21.3 34.4 22.8C37.3 24.4 38.4 28 36.8 31C35.2 34 31.6 35.1 28.8 33.7C28.8 36.9 26.2 39.6 22.9 39.6C19.6 39.6 17 37.1 17 34C14.1 35.3 10.6 34 9.2 31C7.8 28 9 24.5 11.8 22.9C9.1 21.3 7.9 17.8 9.3 14.8C10.7 11.8 14.3 10.4 17.3 11.6C17.2 8.5 20.5 5.5 24 5.5Z"
          stroke="currentColor"
          strokeWidth={size === 'xs' ? '3.1' : '2.4'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Confident inner spiral brush circle */}
        <path
          d="M24.2 14.8C29.4 14.8 33.2 18.8 33 23.8C32.8 28.8 28.6 32.5 23.6 32.3C18.8 32.1 15.2 28.1 15.6 23.4C15.9 19.3 19.3 16.4 23.4 16.7C26.9 17 29.5 19.9 29.2 23.3C28.9 26.2 26.4 28.3 23.6 28.1C21.2 27.9 19.5 25.9 19.8 23.6"
          stroke="currentColor"
          strokeWidth={size === 'xs' ? '2.8' : '2.2'}
          strokeLinecap="round"
        />
        {/* Extra sparkle flourish for 100% / perfect completion */}
        {perfect && (
          <>
            <circle cx="40.5" cy="9.5" r="2" fill="currentColor" />
            <circle cx="8" cy="39" r="1.6" fill="currentColor" />
          </>
        )}
      </svg>
    </span>
  );
};

/**
 * Quiet inline Japanese kanji tag beside main section headings (no boxed pill clutter).
 */
export const SectionKanjiTag: React.FC<{ kanji: string; className?: string }> = ({
  kanji,
  className = '',
}) => (
  <span
    lang="ja"
    aria-hidden="true"
    className={`font-jp-serif ml-2 text-[0.72em] font-medium tracking-normal text-slate-400 dark:text-slate-500 ${className}`}
  >
    {kanji}
  </span>
);

/**
 * Ultra-subtle clipped Japanese corner character & Seigaiha wave arc inside the 3 main Hub pillar cards.
 */
export const PillarCornerAccent: React.FC<{
  glyph: string;
  tone: 'indigo' | 'vermilion' | 'pine';
}> = ({ glyph, tone }) => {
  const colorClass =
    tone === 'vermilion'
      ? 'text-[#D14334] dark:text-[#F27B6D]'
      : tone === 'pine'
        ? 'text-[#1F7A54] dark:text-[#4FD19B]'
        : 'text-[#254E8A] dark:text-[#6EA3F2]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -right-2 -top-2 select-none ${colorClass}`}
    >
      {/* Ultra-faint concentric Seigaiha wave corner arc */}
      <svg
        width="108"
        height="108"
        viewBox="0 0 108 108"
        fill="none"
        className="opacity-[0.055] dark:opacity-[0.08]"
      >
        <circle cx="96" cy="12" r="34" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="96" cy="12" r="52" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="96" cy="12" r="70" stroke="currentColor" strokeWidth="1" />
      </svg>
      {/* Whisper-quiet Japanese character watermark */}
      <span
        lang="ja"
        className="font-jp-serif absolute right-3.5 top-2.5 text-[42px] font-bold leading-none opacity-[0.055] dark:opacity-[0.085]"
      >
        {glyph}
      </span>
    </div>
  );
};
