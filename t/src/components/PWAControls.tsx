import React, { useEffect, useState } from 'react';
import { RefreshCw, WifiOff, X } from 'lucide-react';
import { registerStandaloneServiceWorker } from '../services/pwaRegistration';
import { useApp } from '../context/AppContext';
import { t } from '../i18n';

export { PWAInstallButton, usePWAInstall } from './PWAInstallButton';

export const OfflineAndUpdateBanners: React.FC = () => {
  const { state, activeSession } = useApp();
  const locale = state.settings.locale;
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [needRefresh, setNeedRefresh] = useState(false);
  const [updateFn, setUpdateFn] = useState<(() => Promise<void>) | null>(null);

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  useEffect(() => {
    if(document.documentElement.dataset.unified)return;
    registerStandaloneServiceWorker({
      onNeedRefresh(applyUpdate) {
        setNeedRefresh(true);
        setUpdateFn(() => applyUpdate);
      },
      onRegisterError() {
        // Safe silent fallback in sandboxed preview environments
      },
    });
  }, []);

  return (
    <div className="space-y-2">
      {isOffline && (
        <div
          role="status"
          className="border-b border-slate-200 bg-slate-100 px-4 py-2 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300"
        >
          <span className="inline-flex items-center gap-2">
            <WifiOff className="h-3.5 w-3.5 text-[#D14334] dark:text-[#F27B6D]" />
            {t(locale, 'common.offlineBanner')}
          </span>
        </div>
      )}

      {state.storageStatus === 'memory_fallback' && (
        <div
          role="alert"
          className="border-b border-[#D14334]/25 bg-[#FEF2F2] px-4 py-2 text-center text-xs text-[#B63527] dark:border-[#F27B6D]/25 dark:bg-[#F27B6D]/10 dark:text-[#F27B6D]"
        >
          {t(locale, 'common.storageFallbackWarning')}
        </div>
      )}

      {needRefresh && !activeSession && (
        <div
          role="status"
          className="border-b border-[#254E8A]/20 bg-[#EFF5FF] px-4 py-2.5 dark:border-[#6EA3F2]/20 dark:bg-[#6EA3F2]/10"
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-slate-900 dark:text-slate-100">
            <span className="inline-flex items-center gap-2">
              <RefreshCw className="h-3.5 w-3.5 text-[#254E8A] dark:text-[#6EA3F2]" />
              {t(locale, 'common.updateAvailable')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void updateFn?.()}
                className="rounded-xl bg-[#254E8A] px-3 py-1.5 font-semibold text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
              >
                {t(locale, 'common.updateNow')}
              </button>
              <button
                type="button"
                onClick={() => setNeedRefresh(false)}
                aria-label={t(locale, 'common.close')}
                className="rounded-lg p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
