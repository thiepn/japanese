import { SeasonalTheme } from '../types/curriculum';

export const SEASONAL_THEME_IDS: readonly SeasonalTheme[] = [
  'classic',
  'sakura',
  'momiji',
  'yuki',
] as const;

export interface SeasonalThemeOption {
  id: SeasonalTheme;
  kanji: string;
  label: string;
  labelKo: string;
  labelDe: string;
  subLabel: string;
  subLabelKo: string;
  subLabelDe: string;
  badgeClass: string;
  activeCardClass: string;
  activeAccentTextClass: string;
  swatchLightClass: string;
  swatchDarkClass: string;
  accentBarClass: string;
}

export const SEASONAL_THEME_OPTIONS: readonly SeasonalThemeOption[] = [
  {
    id: 'classic',
    kanji: '古典',
    label: 'Classic · Kyoto Washi',
    labelKo: '클래식 · 교토 화지',
    labelDe: 'Klassisch · Kyōto-Washi',
    subLabel: 'Vermilion & Kōzo Paper',
    subLabelKo: '주홍 인장 · 닥나무 종이',
    subLabelDe: 'Zinnoberrot & Kōzo-Papier',
    badgeClass: 'bg-[#C83E2B] text-white border-[#C83E2B]',
    activeCardClass:
      'border-[#C83E2B] bg-[#FFF8F6] dark:bg-rose-950/35 ring-1 ring-[#C83E2B]/30',
    activeAccentTextClass: 'text-[#C83E2B] dark:text-rose-400',
    swatchLightClass: 'bg-gradient-to-br from-[#F7F3EB] via-[#EFE7D8] to-[#F3DDD6]',
    swatchDarkClass: 'bg-gradient-to-br from-[#0D1118] via-[#171C28] to-[#2C1819]',
    accentBarClass: 'bg-[#C83E2B] dark:bg-rose-400',
  },
  {
    id: 'sakura',
    kanji: '春桜',
    label: 'Sakura Spring',
    labelKo: '사쿠라 · 봄 벚꽃',
    labelDe: 'Sakura · Frühling',
    subLabel: 'Cherry Blossom Mist',
    subLabelKo: '연분홍 벚꽃 안개',
    subLabelDe: 'Zarter Kirschblütennebel',
    badgeClass: 'bg-pink-700 text-white border-pink-700',
    activeCardClass:
      'border-pink-600 dark:border-pink-400 bg-pink-50/70 dark:bg-pink-950/35 ring-1 ring-pink-500/30',
    activeAccentTextClass: 'text-pink-700 dark:text-pink-300',
    swatchLightClass: 'bg-gradient-to-br from-[#FDF6F7] via-[#FCE7F3] to-[#FBCFE8]',
    swatchDarkClass: 'bg-gradient-to-br from-[#140E16] via-[#261224] to-[#3B1732]',
    accentBarClass: 'bg-pink-700 dark:bg-pink-400',
  },
  {
    id: 'momiji',
    kanji: '秋楓',
    label: 'Momiji Autumn',
    labelKo: '모미지 · 가을 단풍',
    labelDe: 'Momiji · Herbst',
    subLabel: 'Kyoto Maple & Amber',
    subLabelKo: '교토 단풍 · 호박빛',
    subLabelDe: 'Kyōto-Ahorn & Bernstein',
    badgeClass: 'bg-amber-800 text-white border-amber-800',
    activeCardClass:
      'border-orange-700 dark:border-amber-400 bg-orange-50/75 dark:bg-amber-950/35 ring-1 ring-orange-600/30',
    activeAccentTextClass: 'text-orange-800 dark:text-amber-300',
    swatchLightClass: 'bg-gradient-to-br from-[#FAF2E8] via-[#FDE6CC] to-[#F7CFA4]',
    swatchDarkClass: 'bg-gradient-to-br from-[#16100C] via-[#291911] to-[#3D2212]',
    accentBarClass: 'bg-orange-700 dark:bg-amber-400',
  },
  {
    id: 'yuki',
    kanji: '冬雪',
    label: 'Yuki Winter',
    labelKo: '유키 · 겨울 설경',
    labelDe: 'Yuki · Winter',
    subLabel: 'Snow Washi & Indigo',
    subLabelKo: '눈빛 화지 · 쪽빛',
    subLabelDe: 'Schnee-Washi & Indigo',
    badgeClass: 'bg-sky-800 text-white border-sky-800',
    activeCardClass:
      'border-sky-700 dark:border-sky-400 bg-sky-50/80 dark:bg-sky-950/40 ring-1 ring-sky-600/30',
    activeAccentTextClass: 'text-sky-800 dark:text-sky-300',
    swatchLightClass: 'bg-gradient-to-br from-[#F3F6FA] via-[#E0EFFA] to-[#CBE3F7]',
    swatchDarkClass: 'bg-gradient-to-br from-[#0A111C] via-[#102038] to-[#163052]',
    accentBarClass: 'bg-sky-700 dark:bg-sky-400',
  },
] as const;

export function isSeasonalTheme(value: unknown): value is SeasonalTheme {
  return (
    value === 'classic' ||
    value === 'sakura' ||
    value === 'momiji' ||
    value === 'yuki'
  );
}

export function normalizeSeasonalTheme(value: unknown): SeasonalTheme {
  return isSeasonalTheme(value) ? value : 'classic';
}

export function getSeasonalThemeOption(value: unknown): SeasonalThemeOption {
  const id = normalizeSeasonalTheme(value);
  return SEASONAL_THEME_OPTIONS.find((opt) => opt.id === id) || SEASONAL_THEME_OPTIONS[0];
}

export function applyRootSeasonalTheme(
  root: Pick<Element, 'setAttribute'> | null | undefined,
  season: unknown
): SeasonalTheme {
  const normalized = normalizeSeasonalTheme(season);
  if (root) {
    root.setAttribute('data-season', normalized);
  }
  return normalized;
}
