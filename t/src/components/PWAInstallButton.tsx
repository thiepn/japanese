import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, tr } from '../i18n';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as { standalone?: boolean }).standalone === true
      : false
  );
  const [isIOS] = useState(() =>
    typeof navigator !== 'undefined' ? /iPad|iPhone|iPod/.test(navigator.userAgent) : false
  );

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const triggerInstall = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setDeferredPrompt(null);
    return outcome === 'accepted';
  };

  return { canInstall: Boolean(deferredPrompt), isInstalled, isIOS, triggerInstall };
}

export const PWAInstallButton: React.FC = () => {
  const { state } = useApp();
  const locale = state.settings.locale;
  const { canInstall, isInstalled, isIOS, triggerInstall } = usePWAInstall();
  const [showIOSHelp, setShowIOSHelp] = useState(false);

  if (isInstalled) {
    return (
      <p className="text-sm font-medium text-[#1F7A54] dark:text-[#4FD19B]">
        {tr(
          locale,
          'Installed on this device.',
          '기기에 앱으로 설치되어 있습니다.',
          'Auf diesem Gerät installiert.'
        )}
      </p>
    );
  }

  if (canInstall) {
    return (
      <button
        type="button"
        onClick={() => void triggerInstall()}
        className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
      >
        <Download className="h-4 w-4" />
        {t(locale, 'common.installApp')}
      </button>
    );
  }

  if (isIOS) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setShowIOSHelp((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-100"
        >
          <Download className="h-4 w-4" />
          {t(locale, 'common.installIOS')}
        </button>
        {showIOSHelp && (
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {tr(
              locale,
              'In Safari, tap Share and choose "Add to Home Screen".',
              'Safari 공유 버튼에서 "홈 화면에 추가"를 선택하세요.',
              'Tippe in Safari auf Teilen und wähle „Zum Home-Bildschirm“.'
            )}
          </p>
        )}
      </div>
    );
  }

  return (
    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
      {tr(
        locale,
        'Install is available in supported browsers (Chrome, Edge, Safari iOS).',
        '지원 브라우저(Chrome, Edge, Safari iOS)에서 앱 설치를 사용할 수 있습니다.',
        'Installation ist in unterstützten Browsern verfügbar (Chrome, Edge, Safari iOS).'
      )}
    </p>
  );
};
