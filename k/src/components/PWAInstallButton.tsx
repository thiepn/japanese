import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useKotoba } from '../context/KotobaContext';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t, preferences } = useKotoba();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => install()}
        className="inline-flex items-center gap-2 rounded-lg bg-[#27496D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1F3A57] dark:bg-[#6B9FD4] dark:text-[#111318] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        {t.common.installApp}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5E1D9] px-3.5 py-2 text-sm font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {t.common.installIOS}
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
            <div className="w-full max-w-sm rounded-xl border border-[#E5E1D9] bg-white p-6 shadow-xl dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <h3 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {preferences.uiLanguage === 'ko' ? 'iPhone / iPad에 Kotoba 설치' : 'Install Kotoba on iPhone / iPad'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                {preferences.uiLanguage === 'ko'
                  ? '1. Safari 하단의 공유(Share) 버튼을 탭하세요.\n2. 아래로 스크롤하여 "홈 화면에 추가"를 선택하세요.'
                  : '1. Tap the Share button in Safari.\n2. Scroll down and tap "Add to Home Screen".'}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-lg bg-[#C83E2B] py-2 text-sm font-medium text-white hover:bg-[#AE3120]"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
