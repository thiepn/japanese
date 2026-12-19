import React from 'react';
import { BarChart3, BookMarked, BookOpen, Home, MessageSquareText } from 'lucide-react';
import { buildCompanionResumeUrl, getCompanionLinkProps } from '../data/ecosystem';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

export const MobileNav: React.FC = () => {
  const { state, route, setRoute, logCompanionLaunch } = useApp();
  const locale = state.settings.locale;
  const companionConfig = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(companionConfig.openMode);

  const kotobaUrl = buildCompanionResumeUrl('kotoba', companionConfig);
  const bunshouUrl = buildCompanionResumeUrl('bunshou', companionConfig);
  const isKanaActive = route === 'academy' || route === 'charts' || route === 'games';

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-[#0B0F17]/95"
    >
      <div className="grid h-[60px] grid-cols-5 items-center px-1">
        <button
          type="button"
          onClick={() => setRoute('hub')}
          aria-current={route === 'hub' ? 'page' : undefined}
          className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
            route === 'hub'
              ? 'bg-[#EFF5FF] text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#93BCFA]'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <Home className="h-4 w-4" />
          <span className="truncate">{t(locale, 'nav.hub')}</span>
        </button>

        <button
          type="button"
          onClick={() => setRoute('academy')}
          aria-current={isKanaActive ? 'page' : undefined}
          className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
            isKanaActive
              ? 'bg-[#EFF5FF] text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#93BCFA]'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span className="truncate">{t(locale, 'nav.kana')}</span>
        </button>

        <a
          href={kotobaUrl}
          {...linkProps}
          onClick={() => void logCompanionLaunch('kotoba', companionConfig.lastKotobaSection)}
          className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#D14334] transition-colors hover:bg-[#FEF2F2] dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/10"
        >
          <BookMarked className="h-4 w-4" />
          <span className="truncate">{t(locale, 'nav.kotoba')}</span>
        </a>

        <a
          href={bunshouUrl}
          {...linkProps}
          onClick={() => void logCompanionLaunch('bunshou', companionConfig.lastBunshouSection)}
          className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#1F7A54] transition-colors hover:bg-[#ECFDF5] dark:text-[#4FD19B] dark:hover:bg-[#4FD19B]/10"
        >
          <MessageSquareText className="h-4 w-4" />
          <span className="truncate">{t(locale, 'nav.bunshou')}</span>
        </a>

        <button
          type="button"
          onClick={() => setRoute('progress')}
          aria-current={route === 'progress' ? 'page' : undefined}
          className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
            route === 'progress'
              ? 'bg-[#F5F3FF] text-[#6D28D9] dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <BarChart3 className="h-4 w-4" />
          <span className="truncate">{t(locale, 'nav.progress')}</span>
        </button>
      </div>
    </nav>
  );
};
