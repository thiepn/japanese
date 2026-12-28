import React, { useEffect, useRef, useState } from 'react';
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
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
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
    // A browser install event can only be prompted once, even after dismissal.
    const prompt = deferredPrompt;
    setDeferredPrompt(null);
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return true;
      }
    } catch {
      // A consumed or unavailable native prompt falls back to manual instructions.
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

  const guideRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = guideRef.current;
    if (showGuideModal && dialog && !dialog.open) dialog.showModal();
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
                  'Install THIEPN Japanese App (アプリ)',
                  'THIEPN Japanese 앱 설치 (アプリ)',
                  'THIEPN Japanese-App installieren (アプリ)'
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
        <dialog
          ref={guideRef}
          data-testid="pwa-install-guide"
          onClose={() => setShowGuideModal(false)}
          aria-modal="true"
          aria-label={t3(
            uiLanguage,
            'Install THIEPN Japanese as an Offline App',
            'THIEPN Japanese 오프라인 앱 설치 안내',
            'THIEPN Japanese als Offline-App installieren'
          )}
          className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 p-0 shadow-xl backdrop:bg-black/55"
          onClick={(e) => { if (e.target === e.currentTarget) guideRef.current?.close(); }}
        >
          <div className="p-4 sm:p-6">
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
                    'Install THIEPN Japanese on Your Device',
                    '기기에 THIEPN Japanese 앱 설치하기',
                    'THIEPN Japanese auf deinem Gerät installieren'
                  )}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => guideRef.current?.close()}
                aria-label={t3(
                  uiLanguage,
                  'Close install instructions',
                  '설치 안내 닫기',
                  'Installationsanleitung schließen'
                )}
                className="shrink-0 min-h-11 min-w-11 flex items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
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
                      설치를 지원하는 브라우저에서는 주소창의 설치 아이콘을 누르거나 메뉴에서
                      <strong>앱 설치</strong>를 선택하세요. 이 옵션이 없으면 브라우저에서 계속 학습할 수 있습니다.
                    </>
                  ) : uiLanguage === 'de' ? (
                    <>
                      Wenn dein Browser die Installation unterstützt, nutze das Installationssymbol in der
                      Adressleiste oder wähle im Menü <strong>App installieren</strong>. Ist beides nicht verfügbar,
                      kannst du im Browser weiterlernen.
                    </>
                  ) : (
                    <>
                      If your browser supports installation, use the install icon in the address bar or
                      choose <strong>Install App</strong> from the browser menu. If neither is available,
                      you can continue studying in the browser.
                    </>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => guideRef.current?.close()}
              className="mt-5 w-full min-h-11 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03322] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {t3(uiLanguage, 'Got It (閉じる)', '확인 (閉じる)', 'Verstanden (閉じる)')}
            </button>
          </div>
        </dialog>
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
