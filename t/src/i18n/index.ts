import type { Locale, LocalizedText, TranslationDisplay } from '../domain/types';
import { EN_DICT, type I18nKey } from './en';
import { KO_DICT } from './ko';
import { DE_DICT } from './de';

export type { I18nKey };

export function t(locale: Locale, key: I18nKey): string {
  const dict = locale === 'ko' ? KO_DICT : locale === 'de' ? DE_DICT : EN_DICT;
  return dict[key] ?? EN_DICT[key];
}

export function tr(locale: Locale, en: string, ko: string, de: string): string {
  if (locale === 'ko') return ko;
  if (locale === 'de') return de;
  return en;
}

export function pickLocalized(locale: Locale, text: LocalizedText): string {
  if (locale === 'ko') return text.ko;
  if (locale === 'de') return text.de ?? text.en;
  return text.en;
}

export function formatMeaning(
  meaning: LocalizedText,
  display: TranslationDisplay,
  fallbackLocale: Locale = 'en'
): string | null {
  if (display === 'hidden') return null;
  if (display === 'en') return meaning.en;
  if (display === 'ko') return meaning.ko;
  if (display === 'de') return meaning.de ?? meaning.en;
  return pickLocalized(fallbackLocale, meaning);
}

export function getLocalizationKeys() {
  return {
    enKeys: Object.keys(EN_DICT),
    koKeys: Object.keys(KO_DICT),
    deKeys: Object.keys(DE_DICT),
  };
}
