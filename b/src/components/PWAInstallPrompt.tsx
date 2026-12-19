import React, { useEffect, useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { UiLanguage } from '../types/curriculum';
import { t3 } from '../utils/i18n';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

interface PWAInstallButtonProps {
  compact?: boolean;
  uiLanguage?: UiLanguage;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  uiLanguage = 'en',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!showGuideModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowGuideModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [showGuideModal]);

  if (isInstalled) {
    if (compact) return null;
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
        <span>
          {t3(
            uiLanguage,
            '印 Installed as Standalone App',
            '印 독립 앱으로 설치됨',
            '印 Als eigenständige App installiert'
          )}
        </span>
      </span>
    );
  }

  return (
    <>
      {isInstallable ? (
        <button
          type="button"
          onClick={install}
          data-testid="pwa-install-button"
          className={
            compact
              ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#C83E2B] hover:bg-[#B03322] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0'
              : 'inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B03322] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0'
          }
        >
          <Download className="w-3.5 h-3.5" />
          <span>
            {compact
              ? t3(uiLanguage, 'Install App', '앱 설치', 'App installieren')
              : t3(
                  uiLanguage,
                  'Install Bunshō App (アプリ)',
                  'Bunshō 앱 설치 (アプリ)',
                  'Bunshō-App installieren (アプリ)'
                )}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setShowGuideModal(true)}
          data-testid="pwa-install-guide-button"
          className={
            compact
              ? 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-[#FAF6EE] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:border-[#C83E2B] text-xs font-semibold transition-colors cursor-pointer shrink-0'
              : 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-[#FAF6EE] dark:bg-slate-800 text-stone-800 dark:text-slate-100 hover:border-[#C83E2B] text-xs font-semibold transition-colors cursor-pointer shrink-0'
          }
        >
          <Smartphone className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
          <span>
            {isIOS
              ? t3(uiLanguage, 'Install on iOS', 'iOS에 설치', 'Auf iOS installieren')
              : compact
                ? t3(uiLanguage, 'Install', '설치', 'Installieren')
                : t3(uiLanguage, 'Install Offline App', '오프라인 앱 설치', 'Offline-App installieren')}
          </span>
        </button>
      )}

      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t3(
            uiLanguage,
            'Install Bunshō as an Offline App',
            'Bunshō 오프라인 앱 설치 안내',
            'Bunshō als Offline-App installieren'
          )}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                  {t3(
                    uiLanguage,
                    'Offline Progressive Web App · 携帯アプリ',
                    '오프라인 프로그레시브 웹 앱 · 携帯アプリ',
                    'Offlinefähige Progressive Web App · 携帯アプリ'
                  )}
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(
                    uiLanguage,
                    'Install Bunshō (文章) on Your Device',
                    '기기에 Bunshō (文章) 앱 설치하기',
                    'Bunshō (文章) auf deinem Gerät installieren'
                  )}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label={t3(
                  uiLanguage,
                  'Close install instructions',
                  '설치 안내 닫기',
                  'Installationsanleitung schließen'
                )}
                className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-[#F4EFE6] dark:bg-slate-900 border border-[#E4DBCD] dark:border-slate-800">
                <div className="font-bold text-stone-900 dark:text-white">
                  iPhone &amp; iPad (iOS Safari)
                </div>
                <p className="mt-1">
                  {uiLanguage === 'ko' ? (
                    <>
                      1. Safari 도구 막대에서 <strong>공유</strong> 아이콘을 누르세요.
                      <br />
                      2. 아래로 스크롤하여 <strong>홈 화면에 추가 (ホーム画面に追加)</strong>를
                      선택하세요.
                    </>
                  ) : uiLanguage === 'de' ? (
                    <>
                      1. Tippe in der Safari-Symbolleiste auf das <strong>Teilen</strong>-Symbol.
                      <br />
                      2. Scrolle nach unten und wähle{' '}
                      <strong>Zum Home-Bildschirm (ホーム画面に追加)</strong>.
                    </>
                  ) : (
                    <>
                      1. Tap the <strong>Share</strong> icon in the Safari toolbar.
                      <br />
                      2. Scroll down and select{' '}
                      <strong>Add to Home Screen (ホーム画面に追加)</strong>.
                    </>
                  )}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F4EFE6] dark:bg-slate-900 border border-[#E4DBCD] dark:border-slate-800">
                <div className="font-bold text-stone-900 dark:text-white">
                  {t3(
                    uiLanguage,
                    'Desktop Chrome / Edge & Android',
                    '데스크톱 Chrome / Edge 및 Android',
                    'Desktop Chrome / Edge & Android'
                  )}
                </div>
                <p className="mt-1">
                  {uiLanguage === 'ko' ? (
                    <>
                      브라우저 주소창의 <strong>Bunshō 설치</strong> 아이콘을 클릭하거나 브라우저
                      메뉴에서 <strong>앱 설치</strong>를 선택하면 오프라인 전용 창으로 실행할 수
                      있습니다.
                    </>
                  ) : uiLanguage === 'de' ? (
                    <>
                      Klicke in der Adressleiste auf <strong>Bunshō installieren</strong> (oder wähle
                      im Browsermenü <strong>App installieren</strong>), um Bunshō in einem eigenen
                      offlinefähigen Fenster zu nutzen.
                    </>
                  ) : (
                    <>
                      Click the <strong>Install Bunshō</strong> icon in the browser address bar (or
                      open the browser menu and choose <strong>Install App</strong>) to launch in a
                      dedicated offline-capable window.
                    </>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03322] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {t3(uiLanguage, 'Got It (閉じる)', '확인 (閉じる)', 'Verstanden (閉じる)')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ uiLanguage?: UiLanguage }> = ({
  uiLanguage = 'en',
}) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-16 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#1C1917] dark:bg-amber-950 border border-amber-500/60 px-3.5 py-2 text-xs font-semibold text-[#F7F3EB] shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      <span>
        {t3(
          uiLanguage,
          'オフライン · Offline Mode — Studying from local Washi cache',
          'オフライン · 오프라인 모드 — 로컬 캐시로 학습 중',
          'オフライン · Offline-Modus — Lernen aus dem lokalen Washi-Cache'
        )}
      </span>
    </div>
  );
};
