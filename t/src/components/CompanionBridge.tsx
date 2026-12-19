import React from 'react';
import { ArrowRight, ArrowUpRight, BookMarked, MessageSquareText } from 'lucide-react';
import {
  buildCompanionDeepLink,
  buildCompanionQueryUrl,
  getCompanionLinkProps,
} from '../data/ecosystem';
import { useApp } from '../context/AppContext';
import { tr } from '../i18n';
import type { EntityRef } from '../convergence/contracts';

interface CompanionWordBridgeProps {
  /** Primary Japanese word or expression to look up (prefers conventional kanji/kana if available) */
  term: string;
  /** Optional kana reading fallback */
  kana?: string;
  /** Optional structured entity ref for host-level lexical navigation */
  sourceRef?: EntityRef;
  /** Compact icon+short text style for dense cards */
  compact?: boolean;
}

export const CompanionWordBridge: React.FC<CompanionWordBridgeProps> = ({
  term,
  kana,
  sourceRef,
  compact = false,
}) => {
  const {
    state,
    route,
    academyTab,
    progressTab,
    logCompanionLaunch,
    dispatchNavigation,
    isHostNavigationActive,
  } = useApp();
  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);

  const queryTerm = term.trim() || kana?.trim() || '';
  if (!queryTerm) return null;

  const originContext =
    route === 'academy'
      ? `foundations:academy:${academyTab}`
      : route === 'progress'
        ? `foundations:progress:${progressTab}`
        : `foundations:${route}`;

  const kotobaUrl = buildCompanionQueryUrl('kotoba', queryTerm, config);
  const bunshouUrl = buildCompanionQueryUrl('bunshou', kana?.trim() || queryTerm, config);

  const triggerKotobaHost = () => {
    void logCompanionLaunch('kotoba', 'dictionary');
    void dispatchNavigation({
      type: 'open-dictionary',
      query: queryTerm,
      reading: kana?.trim() || undefined,
      contextJa: kana?.trim() && kana.trim() !== queryTerm ? `${queryTerm}（${kana.trim()}）` : queryTerm,
      sourceRef,
      origin: originContext,
    });
  };

  const triggerBunshouHost = () => {
    void logCompanionLaunch('bunshou', 'sentences');
    void dispatchNavigation({
      type: 'open-practice',
      sourceApp: 'bunsho',
      mode: 'sentences',
      entityIds: [kana?.trim() || queryTerm],
      origin: originContext,
    });
  };

  const kotobaTitle = tr(
    locale,
    `Look up "${queryTerm}" in Kotoba`,
    `Kotoba에서 "${queryTerm}" 찾기`,
    `"${queryTerm}" in Kotoba nachschlagen`
  );
  const bunshouTitle = tr(
    locale,
    `See "${kana || queryTerm}" in Bunshō`,
    `Bunshō에서 "${kana || queryTerm}" 예문 보기`,
    `Sätze für "${kana || queryTerm}" in Bunshō`
  );

  const kotobaClass = `inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white font-semibold text-[#D14334] transition-colors hover:border-[#D14334]/40 hover:bg-[#FEF2F2] dark:border-slate-700 dark:bg-[#131924] dark:text-[#F27B6D] dark:hover:border-[#F27B6D]/40 dark:hover:bg-[#F27B6D]/10 whitespace-nowrap shrink-0 ${
    compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
  }`;
  const bunshouClass = `inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white font-semibold text-[#1F7A54] transition-colors hover:border-[#1F7A54]/40 hover:bg-[#ECFDF5] dark:border-slate-700 dark:bg-[#131924] dark:text-[#4FD19B] dark:hover:border-[#4FD19B]/40 dark:hover:bg-[#4FD19B]/10 whitespace-nowrap shrink-0 ${
    compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
  }`;

  // When mounted inside a unified host, dispatch in-app host navigation without separate browser tabs
  if (isHostNavigationActive) {
    return (
      <div className="inline-flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={triggerKotobaHost}
          title={kotobaTitle}
          className={kotobaClass}
        >
          <BookMarked className="h-3 w-3 shrink-0" />
          <span>Kotoba</span>
        </button>
        <button
          type="button"
          onClick={triggerBunshouHost}
          title={bunshouTitle}
          className={bunshouClass}
        >
          <MessageSquareText className="h-3 w-3 shrink-0" />
          <span>Bunshō</span>
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <a
        href={kotobaUrl}
        {...linkProps}
        onClick={() => void logCompanionLaunch('kotoba', 'dictionary')}
        title={kotobaTitle}
        className={kotobaClass}
      >
        <BookMarked className="h-3 w-3 shrink-0" />
        <span>Kotoba</span>
      </a>
      <a
        href={bunshouUrl}
        {...linkProps}
        onClick={() => void logCompanionLaunch('bunshou', 'sentences')}
        title={bunshouTitle}
        className={bunshouClass}
      >
        <MessageSquareText className="h-3 w-3 shrink-0" />
        <span>Bunshō</span>
      </a>
    </div>
  );
};

interface MilestoneCompanionBridgeProps {
  title?: string;
  description?: string;
  kotobaSection?: 'vocabulary' | 'kanji' | 'dictionary' | 'hanja';
  bunshouSection?: 'grammar' | 'sentences' | 'dialogues' | 'reading';
}

export const MilestoneCompanionBridge: React.FC<MilestoneCompanionBridgeProps> = ({
  title,
  description,
  kotobaSection = 'vocabulary',
  bunshouSection = 'grammar',
}) => {
  const {
    state,
    route,
    academyTab,
    progressTab,
    logCompanionLaunch,
    dispatchNavigation,
    isHostNavigationActive,
  } = useApp();
  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);

  const originContext =
    route === 'academy'
      ? `foundations:academy:${academyTab}`
      : route === 'progress'
        ? `foundations:progress:${progressTab}`
        : `foundations:${route}`;

  const kotobaUrl = buildCompanionDeepLink('kotoba', kotobaSection, config);
  const bunshouUrl = buildCompanionDeepLink('bunshou', bunshouSection, config);

  const triggerKotobaHost = () => {
    void logCompanionLaunch('kotoba', kotobaSection);
    if (kotobaSection === 'dictionary') {
      void dispatchNavigation({
        type: 'open-dictionary',
        query: '',
        origin: originContext,
      });
    } else {
      void dispatchNavigation({
        type: 'open-practice',
        sourceApp: 'kotoba',
        mode: kotobaSection,
        origin: originContext,
      });
    }
  };

  const triggerBunshouHost = () => {
    void logCompanionLaunch('bunshou', bunshouSection);
    void dispatchNavigation({
      type: 'open-practice',
      sourceApp: 'bunsho',
      mode: bunshouSection,
      origin: originContext,
    });
  };

  const kotobaBtnClass =
    'inline-flex items-center gap-1.5 rounded-xl bg-[#D14334] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B63527] dark:bg-[#F27B6D] dark:text-[#0B0F17] dark:hover:bg-[#F59185] whitespace-nowrap shrink-0';
  const bunshouBtnClass =
    'inline-flex items-center gap-1.5 rounded-xl bg-[#1F7A54] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#186344] dark:bg-[#4FD19B] dark:text-[#0B0F17] dark:hover:bg-[#6ADBAE] whitespace-nowrap shrink-0';

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-[#1A2232]/70">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 max-w-lg">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            {title ??
              tr(
                locale,
                'Continue with Kotoba & Bunshō',
                'Kotoba & Bunshō로 이어서 학습하기',
                'Weiter mit Kotoba & Bunshō'
              )}
          </p>
          {description && (
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isHostNavigationActive ? (
            <>
              <button type="button" onClick={triggerKotobaHost} className={kotobaBtnClass}>
                <span>Kotoba</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={triggerBunshouHost} className={bunshouBtnClass}>
                <span>Bunshō</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <>
              <a
                href={kotobaUrl}
                {...linkProps}
                onClick={() => void logCompanionLaunch('kotoba', kotobaSection)}
                className={kotobaBtnClass}
              >
                <span>Kotoba</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={bunshouUrl}
                {...linkProps}
                onClick={() => void logCompanionLaunch('bunshou', bunshouSection)}
                className={bunshouBtnClass}
              >
                <span>Bunshō</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
