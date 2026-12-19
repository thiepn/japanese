import React from 'react';

export type AcademyVisualGroup = 'learn' | 'practice' | 'games' | 'cards' | 'tools';

export interface InkThemeTokens {
  /** Active tab background + text + border */
  activeTab: string;
  /** Subtle icon container background */
  iconBg: string;
  /** Primary ink text color */
  text: string;
  /** Soft tinted surface for illustrated header / highlight cards */
  bannerBg: string;
  /** Border accent */
  border: string;
  /** Solid button / indicator accent */
  accentBar: string;
}

/**
 * 5-color Japanese stationery ink system (Light + Dark WCAG AA calibrated):
 * - Learn: Ai-iro Indigo
 * - Practice: Shu-iro Vermilion
 * - Games: Kitsune Amber
 * - Cards: Matcha Pine
 * - Tools: Fuji Wisteria
 */
export const ACADEMY_PALETTE: Record<AcademyVisualGroup, InkThemeTokens> = {
  learn: {
    activeTab:
      'border-[#254E8A]/30 bg-[#EFF5FF] text-[#254E8A] shadow-2xs dark:border-[#6EA3F2]/35 dark:bg-[#6EA3F2]/15 dark:text-[#93BCFA]',
    iconBg: 'bg-[#DBEAFE]/80 text-[#254E8A] dark:bg-[#6EA3F2]/20 dark:text-[#93BCFA]',
    text: 'text-[#254E8A] dark:text-[#93BCFA]',
    bannerBg:
      'border-[#254E8A]/15 bg-gradient-to-r from-[#EFF5FF]/90 via-white to-white dark:border-[#6EA3F2]/20 dark:from-[#152038]/80 dark:via-[#131924] dark:to-[#131924]',
    border: 'border-[#254E8A]/20 dark:border-[#6EA3F2]/25',
    accentBar: 'bg-[#254E8A] dark:bg-[#6EA3F2]',
  },
  practice: {
    activeTab:
      'border-[#D14334]/30 bg-[#FEF2F2] text-[#C23B2B] shadow-2xs dark:border-[#F27B6D]/35 dark:bg-[#F27B6D]/15 dark:text-[#FCA59A]',
    iconBg: 'bg-[#FEE2E2]/85 text-[#C23B2B] dark:bg-[#F27B6D]/20 dark:text-[#FCA59A]',
    text: 'text-[#C23B2B] dark:text-[#FCA59A]',
    bannerBg:
      'border-[#D14334]/15 bg-gradient-to-r from-[#FEF2F2]/90 via-white to-white dark:border-[#F27B6D]/20 dark:from-[#2B171A]/75 dark:via-[#131924] dark:to-[#131924]',
    border: 'border-[#D14334]/20 dark:border-[#F27B6D]/25',
    accentBar: 'bg-[#D14334] dark:bg-[#F27B6D]',
  },
  games: {
    activeTab:
      'border-[#B45309]/30 bg-[#FFFBEB] text-[#B45309] shadow-2xs dark:border-[#F59E0B]/35 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]',
    iconBg: 'bg-[#FEF3C7]/90 text-[#B45309] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]',
    text: 'text-[#B45309] dark:text-[#FCD34D]',
    bannerBg:
      'border-[#B45309]/18 bg-gradient-to-r from-[#FFFBEB]/95 via-white to-white dark:border-[#F59E0B]/20 dark:from-[#2A2012]/75 dark:via-[#131924] dark:to-[#131924]',
    border: 'border-[#B45309]/20 dark:border-[#F59E0B]/25',
    accentBar: 'bg-[#D97706] dark:bg-[#F59E0B]',
  },
  cards: {
    activeTab:
      'border-[#1F7A54]/30 bg-[#ECFDF5] text-[#1F7A54] shadow-2xs dark:border-[#4FD19B]/35 dark:bg-[#4FD19B]/15 dark:text-[#7CE4B8]',
    iconBg: 'bg-[#D1FAE5]/85 text-[#1F7A54] dark:bg-[#4FD19B]/20 dark:text-[#7CE4B8]',
    text: 'text-[#1F7A54] dark:text-[#7CE4B8]',
    bannerBg:
      'border-[#1F7A54]/15 bg-gradient-to-r from-[#ECFDF5]/90 via-white to-white dark:border-[#4FD19B]/20 dark:from-[#122620]/75 dark:via-[#131924] dark:to-[#131924]',
    border: 'border-[#1F7A54]/20 dark:border-[#4FD19B]/25',
    accentBar: 'bg-[#1F7A54] dark:bg-[#4FD19B]',
  },
  tools: {
    activeTab:
      'border-[#6D28D9]/30 bg-[#F5F3FF] text-[#6D28D9] shadow-2xs dark:border-[#A78BFA]/35 dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]',
    iconBg: 'bg-[#EDE9FE]/90 text-[#6D28D9] dark:bg-[#A78BFA]/20 dark:text-[#C4B5FD]',
    text: 'text-[#6D28D9] dark:text-[#C4B5FD]',
    bannerBg:
      'border-[#6D28D9]/15 bg-gradient-to-r from-[#F5F3FF]/90 via-white to-white dark:border-[#A78BFA]/20 dark:from-[#1F1834]/75 dark:via-[#131924] dark:to-[#131924]',
    border: 'border-[#6D28D9]/20 dark:border-[#A78BFA]/25',
    accentBar: 'bg-[#6D28D9] dark:bg-[#A78BFA]',
  },
};

interface ArtProps {
  className?: string;
}

/** Learn (Ai-iro Indigo): Japanese study scroll with brush kana emblem */
export const LearnScrollArt: React.FC<ArtProps> = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <rect
      x="6"
      y="9"
      width="36"
      height="30"
      rx="6"
      className="fill-[#DBEAFE] dark:fill-[#1E3358]"
    />
    <rect
      x="11"
      y="13"
      width="26"
      height="22"
      rx="3"
      className="fill-white stroke-[#254E8A] dark:fill-[#0F172A] dark:stroke-[#6EA3F2]"
      strokeWidth="1.75"
    />
    <rect
      x="8"
      y="11"
      width="4"
      height="26"
      rx="2"
      className="fill-[#254E8A] dark:fill-[#6EA3F2]"
    />
    <rect
      x="36"
      y="11"
      width="4"
      height="26"
      rx="2"
      className="fill-[#254E8A] dark:fill-[#6EA3F2]"
    />
    <text
      x="24"
      y="29"
      textAnchor="middle"
      fontSize="14"
      fontWeight="700"
      className="font-jp-serif fill-[#254E8A] dark:fill-[#93BCFA]"
    >
      あ
    </text>
  </svg>
);

/** Practice (Shu-iro Vermilion): Kyudo archery target + brush spark */
export const PracticeTargetArt: React.FC<ArtProps> = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <circle cx="24" cy="24" r="17" className="fill-[#FEE2E2] dark:fill-[#3B191E]" />
    <circle
      cx="24"
      cy="24"
      r="13"
      className="fill-white stroke-[#D14334] dark:fill-[#0F172A] dark:stroke-[#F27B6D]"
      strokeWidth="1.75"
    />
    <circle
      cx="24"
      cy="24"
      r="8"
      className="fill-[#FEE2E2] stroke-[#D14334] dark:fill-[#4B1E24] dark:stroke-[#F27B6D]"
      strokeWidth="1.5"
    />
    <circle cx="24" cy="24" r="3.5" className="fill-[#D14334] dark:fill-[#F27B6D]" />
    <path
      d="M35 13L25.5 22.5"
      className="stroke-[#1E293B] dark:stroke-slate-200"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M35 13L39 12L38 16L34 17L35 13Z"
      className="fill-[#D14334] dark:fill-[#F27B6D]"
    />
  </svg>
);

/** Games (Kitsune Amber): Traditional Japanese Daruma charm */
export const GamesDarumaArt: React.FC<ArtProps> = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <circle cx="24" cy="25" r="16" className="fill-[#FEF3C7] dark:fill-[#3D2C12]" />
    <path
      d="M11 26C11 17.5 16.5 11 24 11C31.5 11 37 17.5 37 26C37 33.2 31.8 38 24 38C16.2 38 11 33.2 11 26Z"
      className="fill-[#F59E0B]/20 stroke-[#B45309] dark:fill-[#F59E0B]/25 dark:stroke-[#FBBF24]"
      strokeWidth="1.75"
    />
    <ellipse
      cx="24"
      cy="21"
      rx="8.5"
      ry="5.5"
      className="fill-white stroke-[#B45309] dark:fill-[#0F172A] dark:stroke-[#FBBF24]"
      strokeWidth="1.4"
    />
    <circle cx="20.8" cy="21.2" r="1.7" className="fill-[#1E293B] dark:fill-[#FDE68A]" />
    <circle cx="27.2" cy="21.2" r="1.7" className="fill-[#1E293B] dark:fill-[#FDE68A]" />
    <path
      d="M19 18.2C20 17.4 21.4 17.4 22.3 18.2M25.7 18.2C26.6 17.4 28 17.4 29 18.2"
      className="stroke-[#B45309] dark:stroke-[#FBBF24]"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M18 31.5C20 30.2 28 30.2 30 31.5"
      className="stroke-[#B45309] dark:stroke-[#FBBF24]"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M21 34.5H27"
      className="stroke-[#D97706] dark:stroke-[#F59E0B]"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

/** Cards (Matcha Pine): Layered Japanese Karuta card deck */
export const CardsKarutaArt: React.FC<ArtProps> = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <rect
      x="15"
      y="8"
      width="22"
      height="29"
      rx="4"
      transform="rotate(8 26 22)"
      className="fill-[#D1FAE5] stroke-[#1F7A54]/60 dark:fill-[#153629] dark:stroke-[#4FD19B]/55"
      strokeWidth="1.5"
    />
    <rect
      x="10"
      y="10"
      width="23"
      height="30"
      rx="4"
      className="fill-white stroke-[#1F7A54] dark:fill-[#0F172A] dark:stroke-[#4FD19B]"
      strokeWidth="1.75"
    />
    <rect
      x="13.5"
      y="13.5"
      width="16"
      height="23"
      rx="2"
      className="fill-[#ECFDF5] stroke-[#1F7A54]/35 dark:fill-[#132E24] dark:stroke-[#4FD19B]/35"
      strokeWidth="1"
    />
    <text
      x="21.5"
      y="29.5"
      textAnchor="middle"
      fontSize="13.5"
      fontWeight="700"
      className="font-jp-serif fill-[#1F7A54] dark:fill-[#7CE4B8]"
    >
      か
    </text>
  </svg>
);

/** Tools (Fuji Wisteria): Inkstone & Hanko stamp emblem */
export const ToolsHankoArt: React.FC<ArtProps> = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <rect x="7" y="9" width="34" height="30" rx="7" className="fill-[#EDE9FE] dark:fill-[#261B44]" />
    <rect
      x="12"
      y="14"
      width="18"
      height="20"
      rx="3"
      className="fill-white stroke-[#6D28D9] dark:fill-[#0F172A] dark:stroke-[#A78BFA]"
      strokeWidth="1.75"
    />
    <path
      d="M16 19.5H26M16 24H24M16 28.5H21.5"
      className="stroke-[#6D28D9] dark:stroke-[#C4B5FD]"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <rect
      x="26"
      y="23"
      width="12"
      height="12"
      rx="3"
      className="fill-[#D14334] stroke-white dark:fill-[#F27B6D] dark:stroke-[#0F172A]"
      strokeWidth="1.4"
    />
    <text
      x="32"
      y="32"
      textAnchor="middle"
      fontSize="8.5"
      fontWeight="700"
      className="font-jp-serif fill-white dark:fill-[#0F172A]"
    >
      和
    </text>
  </svg>
);

/** Arcade Game 1: Kana Rain — Japanese wagasa umbrella + falling droplets */
export const KanaRainArt: React.FC<ArtProps> = ({ className = 'h-11 w-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <rect x="4" y="4" width="40" height="40" rx="11" className="fill-[#EFF5FF] dark:fill-[#16233B]" />
    <path
      d="M11 26C11 18.8 16.8 14 24 14C31.2 14 37 18.8 37 26H11Z"
      className="fill-[#254E8A]/15 stroke-[#254E8A] dark:fill-[#6EA3F2]/20 dark:stroke-[#6EA3F2]"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M24 11V35C24 36.7 22.7 38 21 38C19.8 38 19 37.2 19 36.2"
      className="stroke-[#254E8A] dark:stroke-[#93BCFA]"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M15 9L13.5 12M33 9L31.5 12M37 14L35.8 16.5"
      className="stroke-[#D97706] dark:stroke-[#FBBF24]"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/** Arcade Game 2: Shiritori — linked Japanese word tiles */
export const ShiritoriChainArt: React.FC<ArtProps> = ({ className = 'h-11 w-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <rect x="4" y="4" width="40" height="40" rx="11" className="fill-[#ECFDF5] dark:fill-[#122922]" />
    <rect
      x="9"
      y="16"
      width="14"
      height="16"
      rx="3.5"
      className="fill-white stroke-[#1F7A54] dark:fill-[#0F172A] dark:stroke-[#4FD19B]"
      strokeWidth="1.65"
    />
    <rect
      x="25"
      y="16"
      width="14"
      height="16"
      rx="3.5"
      className="fill-[#D1FAE5] stroke-[#1F7A54] dark:fill-[#1A4234] dark:stroke-[#4FD19B]"
      strokeWidth="1.65"
    />
    <path
      d="M21.5 24H26.5"
      className="stroke-[#D97706] dark:stroke-[#FBBF24]"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <text
      x="16"
      y="27.5"
      textAnchor="middle"
      fontSize="10"
      fontWeight="700"
      className="font-jp-serif fill-[#1F7A54] dark:fill-[#7CE4B8]"
    >
      し
    </text>
    <text
      x="32"
      y="27.5"
      textAnchor="middle"
      fontSize="10"
      fontWeight="700"
      className="font-jp-serif fill-[#1F7A54] dark:fill-[#7CE4B8]"
    >
      り
    </text>
  </svg>
);

/** Arcade Game 3: Kana Wordle — 2x3 color-coded mora mosaic */
export const KanaWordleArt: React.FC<ArtProps> = ({ className = 'h-11 w-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
    <rect x="4" y="4" width="40" height="40" rx="11" className="fill-[#FFFBEB] dark:fill-[#2E2211]" />
    <rect x="10" y="12" width="8.5" height="9.5" rx="2" className="fill-[#1F7A54] dark:fill-[#4FD19B]" />
    <rect x="20" y="12" width="8.5" height="9.5" rx="2" className="fill-[#D97706] dark:fill-[#FBBF24]" />
    <rect
      x="30"
      y="12"
      width="8.5"
      height="9.5"
      rx="2"
      className="fill-white stroke-slate-300 dark:fill-[#0F172A] dark:stroke-slate-600"
      strokeWidth="1.3"
    />
    <rect x="10" y="24" width="8.5" height="9.5" rx="2" className="fill-[#1F7A54] dark:fill-[#4FD19B]" />
    <rect x="20" y="24" width="8.5" height="9.5" rx="2" className="fill-[#1F7A54] dark:fill-[#4FD19B]" />
    <rect x="30" y="24" width="8.5" height="9.5" rx="2" className="fill-[#1F7A54] dark:fill-[#4FD19B]" />
  </svg>
);
