import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AlertCircle, Info, Loader2, RefreshCw } from 'lucide-react';
import {
  ComparisonLanguage,
  LocalePackDomain,
  LocalePackStatus,
  UiLanguage,
} from '../types/curriculum';
import { resolveComparisonLanguage, t3 } from '../utils/i18n';
import {
  ALL_LOCALE_PACK_DOMAINS,
  ensureLocalePackLoaded,
  getLocalePackDiagnostic,
  getLocalePackError,
  getLocalePackRevision,
  getLocalePackStatus,
  LocalePackDiagnostic,
  preloadAllLocalePacks,
  retryLocalePack,
  subscribeLocalePacks,
} from '../utils/localePacks';
import { setAudioUiLanguage } from '../utils/audio';
import type { LocalizationHostPort, LocalizationProfile } from '../convergence/contract';
import type { LocalizationPort as SharedLocalizationPort } from '../convergence/sharedContract';

interface LocaleContextValue {
  lang: UiLanguage;
  comparisonLanguage: ComparisonLanguage;
  comparisonLang: UiLanguage | null;
  packRevision: number;
  version: number;
  getPackStatus: (domain: LocalePackDomain) => LocalePackStatus;
  getPackError: (domain: LocalePackDomain) => string | undefined;
  getPackDiagnostic: (domain: LocalePackDomain) => LocalePackDiagnostic | undefined;
  ensureDomain: (domain: LocalePackDomain) => void;
  retryDomain: (domain: LocalePackDomain) => void;
  retryAll: () => void;
  isAnyLoading: boolean;
  anyError: string | undefined;
  incompleteDomains: LocalePackDomain[];
}

const LocaleContext = createContext<LocaleContextValue>({
  lang: 'en',
  comparisonLanguage: 'none',
  comparisonLang: null,
  packRevision: 0,
  version: 0,
  getPackStatus: () => 'ready',
  getPackError: () => undefined,
  getPackDiagnostic: () => undefined,
  ensureDomain: () => undefined,
  retryDomain: () => undefined,
  retryAll: () => undefined,
  isAnyLoading: false,
  anyError: undefined,
  incompleteDomains: [],
});

interface LocaleProviderProps {
  lang: UiLanguage;
  comparisonLanguage?: ComparisonLanguage;
  /** Optional unified-host localization service supplying language preferences (§16). */
  hostLocalization?: LocalizationHostPort;
  /** Optional frozen P05 V1.0.1 shared LocalizationPort (takes precedence when supplied). */
  sharedLocalization?: SharedLocalizationPort;
  /** When true, prevents mutating global document.documentElement.lang. */
  embedded?: boolean;
  children: React.ReactNode;
}

export const LocaleProvider: React.FC<LocaleProviderProps> = ({
  lang: propLang,
  comparisonLanguage: propComparisonLanguage = 'none',
  hostLocalization,
  sharedLocalization,
  embedded = false,
  children,
}) => {
  const [packRevision, setPackRevision] = useState<number>(() => getLocalePackRevision());
  const [hostProfile, setHostProfile] = useState<LocalizationProfile | null>(() => {
    if (sharedLocalization) {
      const p = sharedLocalization.getProfile();
      return {
        uiLanguage: p.uiLanguage,
        explanationLanguage: p.explanationLanguage,
        answerLanguage: p.answerLanguage,
        comparisonLanguage: p.comparisonLanguage ?? 'none',
        translationHidden: p.translationHidden,
      };
    }
    return hostLocalization ? hostLocalization.getProfile() : null;
  });

  useEffect(() => {
    if (sharedLocalization) {
      const toInternal = (
        p: ReturnType<SharedLocalizationPort['getProfile']>
      ): LocalizationProfile => ({
        uiLanguage: p.uiLanguage,
        explanationLanguage: p.explanationLanguage,
        answerLanguage: p.answerLanguage,
        comparisonLanguage: p.comparisonLanguage ?? 'none',
        translationHidden: p.translationHidden,
      });
      setHostProfile(toInternal(sharedLocalization.getProfile()));
      const unsub = sharedLocalization.subscribe?.((next) => {
        setHostProfile(toInternal(next));
      });
      return () => {
        unsub?.();
      };
    }
    if (!hostLocalization) {
      setHostProfile(null);
      return;
    }
    setHostProfile(hostLocalization.getProfile());
    const unsub = hostLocalization.onChange?.((next) => {
      setHostProfile(next);
    });
    return () => {
      unsub?.();
    };
  }, [hostLocalization, sharedLocalization]);

  const lang: UiLanguage = hostProfile?.uiLanguage ?? propLang;
  const comparisonLanguage: ComparisonLanguage =
    hostProfile?.comparisonLanguage ?? propComparisonLanguage;

  useEffect(() => {
    setAudioUiLanguage(lang);
    if (!embedded && typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = lang;
    }
  }, [lang, embedded]);

  useEffect(() => {
    return subscribeLocalePacks(() => {
      setPackRevision(getLocalePackRevision());
    });
  }, []);

  // Automatically load active language packs (and optional comparison language packs across all domains)
  useEffect(() => {
    if (lang !== 'en') {
      void preloadAllLocalePacks(lang);
    }
    if (comparisonLanguage !== 'none' && comparisonLanguage !== 'en' && comparisonLanguage !== lang) {
      void preloadAllLocalePacks(comparisonLanguage);
    }
  }, [lang, comparisonLanguage]);

  const getPackStatus = useCallback(
    (domain: LocalePackDomain) => getLocalePackStatus(lang, domain),
    [lang, packRevision]
  );

  const getPackError = useCallback(
    (domain: LocalePackDomain) => getLocalePackError(lang, domain),
    [lang, packRevision]
  );

  const getPackDiagnostic = useCallback(
    (domain: LocalePackDomain) => getLocalePackDiagnostic(lang, domain),
    [lang, packRevision]
  );

  const ensureDomain = useCallback(
    (domain: LocalePackDomain) => {
      if (lang !== 'en') {
        void ensureLocalePackLoaded(lang, domain);
      }
    },
    [lang]
  );

  const retryDomain = useCallback(
    (domain: LocalePackDomain) => {
      if (lang !== 'en') {
        void retryLocalePack(lang, domain);
      }
    },
    [lang]
  );

  const retryAll = useCallback(() => {
    if (lang !== 'en') {
      void preloadAllLocalePacks(lang, { forceRetry: true });
    }
  }, [lang]);

  const isAnyLoading = useMemo(() => {
    if (lang === 'en') return false;
    return ALL_LOCALE_PACK_DOMAINS.some((d) => getLocalePackStatus(lang, d) === 'loading');
  }, [lang, packRevision]);

  const anyError = useMemo(() => {
    if (lang === 'en') return undefined;
    for (const d of ALL_LOCALE_PACK_DOMAINS) {
      if (getLocalePackStatus(lang, d) === 'error') {
        return getLocalePackError(lang, d);
      }
    }
    return undefined;
  }, [lang, packRevision]);

  const incompleteDomains = useMemo(() => {
    if (lang === 'en') return [];
    return ALL_LOCALE_PACK_DOMAINS.filter((d) => getLocalePackStatus(lang, d) === 'incomplete');
  }, [lang, packRevision]);

  const comparisonLang = useMemo(
    () => resolveComparisonLanguage(lang, comparisonLanguage),
    [lang, comparisonLanguage]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      lang,
      comparisonLanguage,
      comparisonLang,
      packRevision,
      version: packRevision,
      getPackStatus,
      getPackError,
      getPackDiagnostic,
      ensureDomain,
      retryDomain,
      retryAll,
      isAnyLoading,
      anyError,
      incompleteDomains,
    }),
    [
      lang,
      comparisonLanguage,
      comparisonLang,
      packRevision,
      getPackStatus,
      getPackError,
      getPackDiagnostic,
      ensureDomain,
      retryDomain,
      retryAll,
      isAnyLoading,
      anyError,
      incompleteDomains,
    ]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}

export function useLocalePack(domain: LocalePackDomain): {
  status: LocalePackStatus;
  error: string | undefined;
  diagnostic: LocalePackDiagnostic | undefined;
  revision: number;
  retry: () => void;
} {
  const {
    lang,
    packRevision,
    getPackStatus,
    getPackError,
    getPackDiagnostic,
    ensureDomain,
    retryDomain,
  } = useLocale();

  useEffect(() => {
    ensureDomain(domain);
  }, [lang, domain, ensureDomain]);

  const retry = useCallback(() => retryDomain(domain), [domain, retryDomain]);

  return {
    status: getPackStatus(domain),
    error: getPackError(domain),
    diagnostic: getPackDiagnostic(domain),
    revision: packRevision,
    retry,
  };
}

export const LocalePackStatusBanner: React.FC = () => {
  const { lang, isAnyLoading, anyError, incompleteDomains, retryAll } = useLocale();

  if (lang === 'en' || (!isAnyLoading && !anyError && incompleteDomains.length === 0)) {
    return null;
  }

  if (anyError) {
    return (
      <div
        role="status"
        data-testid="locale-pack-error-banner"
        className="max-w-5xl mx-auto px-4 sm:px-6 pt-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200">
          <div className="inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              {t3(lang, {
                en: 'Language pack could not be cached while offline. Connect briefly to download it for offline study.',
                ko: '오프라인 상태에서는 한국어 콘텐츠 팩을 처음 불러올 수 없습니다. 잠시 네트워크에 연결해 오프라인 캐시에 저장해 주세요.',
                de: 'Das Deutsch-Inhaltspaket konnte offline nicht geladen werden. Verbinde dich kurz mit dem Internet, um es für das Offline-Lernen zwischenzuspeichern.',
              })}
            </span>
          </div>
          <button
            type="button"
            onClick={retryAll}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{t3(lang, { en: 'Retry', ko: '다시 시도', de: 'Erneut versuchen' })}</span>
          </button>
        </div>
      </div>
    );
  }

  if (isAnyLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="locale-pack-loading-banner"
        className="max-w-5xl mx-auto px-4 sm:px-6 pt-2"
      >
        <div className="inline-flex items-center gap-2 rounded-lg border border-[#DFD6C7] dark:border-slate-800 bg-[#FAF6EE] dark:bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-slate-300">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E2B] dark:text-rose-400" />
          <span>
            {t3(lang, {
              en: 'Loading language pack…',
              ko: '한국어 학습 팩 불러오는 중…',
              de: 'Deutsch-Lernpaket wird geladen…',
            })}
          </span>
        </div>
      </div>
    );
  }

  if (incompleteDomains.length > 0) {
    return (
      <div
        role="status"
        data-testid="locale-pack-incomplete-banner"
        className="max-w-5xl mx-auto px-4 sm:px-6 pt-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-300 dark:border-slate-700 bg-[#FAF6EE] dark:bg-slate-900/90 px-3.5 py-2 text-xs text-stone-700 dark:text-slate-300">
          <div className="inline-flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0 text-[#C83E2B] dark:text-rose-400" />
            <span>
              {t3(lang, {
                en: 'Some localized educational content is currently incomplete.',
                ko: '일부 학습 영역의 한국어 번역 팩이 아직 완전히 로드되지 않았습니다.',
                de: 'Einige Lernbereiche enthalten derzeit noch unvollständige deutsche Übersetzungen.',
              })}
            </span>
          </div>
          <button
            type="button"
            onClick={retryAll}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-700 hover:bg-stone-800 text-white font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{t3(lang, { en: 'Reload', ko: '다시 확인', de: 'Neu laden' })}</span>
          </button>
        </div>
      </div>
    );
  }

  return null;
};
