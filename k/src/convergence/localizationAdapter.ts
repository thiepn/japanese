/**
 * Kotoba Localization Interoperability Adapter (`en` | `ko` | `de`)
 *
 * Implements Section 13 of Common Pre-Convergence Contract V1.0:
 *  - Supports shared UiLanguage = "en" | "ko" | "de".
 *  - Explicitly distinguishes UI language, explanation language, answer language,
 *    and comparison language (e.g., Hanja Bridge Korean cognates).
 *  - Provides honest fallback metadata when educational glosses are unavailable
 *    in German (`de`), without ever fabricating unqualified dictionary translations.
 */

import type {
  ContentLanguageCode,
  LanguageResolutionInfo,
  LocalizationPreferences,
  UiLanguage,
} from '../contracts/unifiedContract';
import type { LearnerPreferences } from '../types/learner';
import { getTranslations, type TranslationBundle } from '../i18n/translations';

export const SUPPORTED_UI_LANGUAGES: readonly UiLanguage[] = ['en', 'ko', 'de'] as const;

export const KOTOBA_LANGUAGE_CAPABILITIES = {
  uiChrome: { en: 'full', ko: 'full', de: 'full-ui-chrome' },
  vocabGlosses: { en: 'curated-11001+ref-60000', ko: 'curated-1171-gradable+ref-49099', de: 'unavailable-fallback-en' },
  kanjiMeanings: { en: 'joyo-2136', ko: 'joyo-2130+hangul-2134', de: 'unavailable-fallback-en' },
  comparisonLanguage: { ko: 'hanja-bridge-enabled', en: 'nuance-groups-370', de: 'unavailable-fallback-en' },
} as const;

/**
 * Core German (`de`) navigation/chrome labels for unified host interoperability
 * without fabricating German lexical dictionary translations.
 */
export const DE_CHROME_LABELS = {
  brandName: 'Kotoba',
  brandJp: '言葉',
  nav: {
    today: 'Heute',
    learn: 'Lernen',
    academy: 'Akademie',
    dictionary: 'Wörterbuch',
    immersion: 'Lesen & Mining',
    practice: 'Üben & Spiele',
    review: 'Wiederholen',
    library: 'Bibliothek',
    settings: 'Einstellungen',
  },
  fallbackNoticeDe:
    'Hinweis (Deutsch): Benutzeroberfläche und Lernsteuerung sind auf Deutsch verfügbar. Kuratierte Wörterbuch- und Kanji-Bedeutungen sowie die automatische Bedeutungsbewertung greifen ehrlich auf Englisch/Koreanisch zurück und werden nicht maschinell erfunden.',
} as const;

export interface ResolvedKotobaLanguageContext {
  preferences: LocalizationPreferences;
  uiResolution: LanguageResolutionInfo;
  explanationResolution: LanguageResolutionInfo;
  answerLanguageAvailable: boolean;
  answerFallbackUsed: 'en' | 'ko' | null;
  answerFallbackReason?: string;
  translations: TranslationBundle;
}

/**
 * Resolves the four distinct language roles from Kotoba preferences + optional host override.
 * - UI chrome supports `en`, `ko`, and `de` natively via TRANSLATIONS.
 * - Educational glosses / explanations & recall grading remain honestly authored in `en` and `ko`,
 *   reporting explicit fallback to `en` when `de` is requested (never fabricating German dictionary data).
 */
export function resolveKotobaLanguageContext(
  learnerPrefs: Pick<LearnerPreferences, 'uiLanguage' | 'learningLanguage' | 'hanjaBridgeEnabled'>,
  hostOverride?: Partial<LocalizationPreferences>
): ResolvedKotobaLanguageContext {
  const uiLanguage: UiLanguage = hostOverride?.uiLanguage || learnerPrefs.uiLanguage || 'en';
  const explanationLanguage: UiLanguage = hostOverride?.explanationLanguage || uiLanguage;
  const answerLanguage: ContentLanguageCode =
    hostOverride?.answerLanguage || learnerPrefs.learningLanguage || 'both';
  const comparisonLanguage: LocalizationPreferences['comparisonLanguage'] =
    hostOverride?.comparisonLanguage ||
    (learnerPrefs.hanjaBridgeEnabled ? 'ko' : 'none');

  const uiResolution: LanguageResolutionInfo =
    uiLanguage === 'ko'
      ? { requested: 'ko', resolved: 'ko', fallbackApplied: false }
      : uiLanguage === 'de'
        ? { requested: 'de', resolved: 'de', fallbackApplied: false }
        : { requested: 'en', resolved: 'en', fallbackApplied: false };

  const explanationResolution: LanguageResolutionInfo =
    explanationLanguage === 'ko'
      ? { requested: 'ko', resolved: 'ko', fallbackApplied: false }
      : explanationLanguage === 'de'
        ? {
            requested: 'de',
            resolved: 'en',
            fallbackApplied: true,
            reason:
              'Kotoba lexical glosses and nuance explanations are authored in English and Korean; falling back honestly to English for German educational content.',
          }
        : { requested: 'en', resolved: 'en', fallbackApplied: false };

  const answerIsDe = answerLanguage === 'de';
  const translations = getTranslations(uiLanguage);

  return {
    preferences: {
      uiLanguage,
      explanationLanguage,
      answerLanguage,
      comparisonLanguage,
    },
    uiResolution,
    explanationResolution,
    answerLanguageAvailable: !answerIsDe,
    answerFallbackUsed: answerIsDe ? 'en' : null,
    answerFallbackReason: answerIsDe
      ? 'German recall grading is not bundled in Kotoba content packs; falling back honestly to English grading without fabricating translations.'
      : undefined,
    translations,
  };
}
