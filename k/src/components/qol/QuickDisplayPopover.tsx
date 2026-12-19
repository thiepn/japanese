import React, { useEffect, useRef } from 'react';
import { Clock, Command, Keyboard, Maximize2, Minus, Plus, SlidersHorizontal } from 'lucide-react';
import { useKotoba } from '../../context/KotobaContext';
import type { FuriganaMode, ThemeMode } from '../../types/learner';

interface QuickDisplayPopoverProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onOpenPalette: () => void;
  onOpenShortcuts: () => void;
  onOpenHistory: () => void;
}

export const QuickDisplayPopover: React.FC<QuickDisplayPopoverProps> = ({
  open,
  onToggle,
  onClose,
  onOpenPalette,
  onOpenShortcuts,
  onOpenHistory,
}) => {
  const { preferences, updatePreferences, zenMode, toggleZenMode } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open, onClose]);

  const themes: { id: ThemeMode; en: string; ko: string }[] = [
    { id: 'light', en: 'Light', ko: '라이트' },
    { id: 'sepia', en: 'Sepia', ko: '세피아' },
    { id: 'dark', en: 'Dark', ko: '다크' },
    { id: 'high-contrast', en: 'Hi-Con', ko: '고대비' },
  ];

  const furiganaModes: { id: FuriganaMode; en: string; ko: string }[] = [
    { id: 'always', en: 'All', ko: '항상' },
    { id: 'unfamiliar', en: 'Smart', ko: '자동' },
    { id: 'on-demand', en: 'Click', ko: '클릭' },
    { id: 'never', en: 'Off', ko: '숨김' },
  ];

  const speeds = [0.75, 1.0, 1.15];
  const scalePct = Math.round((preferences.jpTextScale || 1) * 100);
  const stepScale = (delta: number) => {
    const next = Math.max(0.9, Math.min(1.35, Math.round(((preferences.jpTextScale || 1) + delta) * 100) / 100));
    updatePreferences({ jpTextScale: next });
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        data-testid="quick-display-trigger"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={isKo ? '화면 및 빠른 도구' : 'Display & Quick Tools'}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
          open
            ? 'border-[#27496D] bg-[#27496D] text-white dark:border-[#6B9FD4] dark:bg-[#6B9FD4] dark:text-[#111318]'
            : 'border-[#E5E1D9] bg-white text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC] dark:hover:bg-[#222630]'
        }`}
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        <span className="hidden lg:inline">{isKo ? '화면' : 'Display'}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={isKo ? '빠른 화면 및 학습 설정' : 'Quick Display & Study Controls'}
          data-testid="quick-display-popover"
          className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-[#E5E1D9] bg-white p-4 shadow-xl dark:border-[#2C313E] dark:bg-[#1A1D24] space-y-4"
        >
          {/* Theme */}
          <div>
            <p className="text-[11px] font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '시각 테마' : 'Visual Theme'}
            </p>
            <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-lg bg-[#F2EFEA] p-1 dark:bg-[#222630]">
              {themes.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  data-testid={`quick-theme-${th.id}`}
                  onClick={() => updatePreferences({ theme: th.id })}
                  className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    preferences.theme === th.id
                      ? 'bg-white text-[#1C1B19] shadow-sm dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                      : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
                  }`}
                >
                  {isKo ? th.ko : th.en}
                </button>
              ))}
            </div>
          </div>

          {/* Japanese Text Size */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '일본어 글꼴 크기' : 'Japanese Font Size'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="quick-font-dec"
                onClick={() => stepScale(-0.05)}
                aria-label={isKo ? '글꼴 축소' : 'Decrease font size'}
                className="rounded-md border border-[#E5E1D9] p-1 text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="w-10 text-center font-mono-nums text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {scalePct}%
              </span>
              <button
                type="button"
                data-testid="quick-font-inc"
                onClick={() => stepScale(0.05)}
                aria-label={isKo ? '글꼴 확대' : 'Increase font size'}
                className="rounded-md border border-[#E5E1D9] p-1 text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Furigana Mode */}
          <div>
            <p className="text-[11px] font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '후리가나 표시' : 'Furigana'}
            </p>
            <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-lg bg-[#F2EFEA] p-1 dark:bg-[#222630]">
              {furiganaModes.map((fm) => (
                <button
                  key={fm.id}
                  type="button"
                  onClick={() => updatePreferences({ furiganaMode: fm.id })}
                  className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    preferences.furiganaMode === fm.id
                      ? 'bg-white text-[#1C1B19] shadow-sm dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
                      : 'text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]'
                  }`}
                >
                  {isKo ? fm.ko : fm.en}
                </button>
              ))}
            </div>
          </div>

          {/* Audio Speed + Auto-IME */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '음성 속도' : 'Audio Speed'}
            </span>
            <div className="flex items-center gap-1">
              {speeds.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => updatePreferences({ audioSpeed: sp })}
                  className={`rounded-md px-2 py-1 font-mono-nums text-xs font-medium ${
                    Math.abs((preferences.audioSpeed || 1) - sp) < 0.05
                      ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                      : 'border border-[#E5E1D9] text-[#5C5952] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#A4A9B4]'
                  }`}
                >
                  {sp}×
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '로마자→가나 자동 IME' : 'Romaji-to-Kana Auto-IME'}
            </span>
            <button
              type="button"
              data-testid="quick-auto-ime-toggle"
              onClick={() => updatePreferences({ autoImeEnabled: preferences.autoImeEnabled === false })}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                preferences.autoImeEnabled !== false
                  ? 'bg-[#2E7D5B] text-white'
                  : 'border border-[#E5E1D9] text-[#5C5952] dark:border-[#2C313E] dark:text-[#A4A9B4]'
              }`}
            >
              {preferences.autoImeEnabled !== false ? (isKo ? '켜짐' : 'On') : (isKo ? '꺼짐' : 'Off')}
            </button>
          </div>

          {/* Quick Utility Actions */}
          <div className="grid grid-cols-2 gap-1.5 border-t border-[#E5E1D9] pt-3 dark:border-[#2C313E]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPalette();
              }}
              className="flex items-center justify-between rounded-lg border border-[#E5E1D9] px-2.5 py-1.5 text-xs text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '빠른 이동' : 'Jump'}
              </span>
              <kbd className="kbd-key">⌘K</kbd>
            </button>

            <button
              type="button"
              data-testid="open-recent-lookups-btn"
              onClick={() => {
                onClose();
                onOpenHistory();
              }}
              className="flex items-center justify-between rounded-lg border border-[#E5E1D9] px-2.5 py-1.5 text-xs text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '최근 조회' : 'Recent'}
              </span>
              <span className="font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                {(preferences.recentLookups || []).length}
              </span>
            </button>

            <button
              type="button"
              data-testid="open-shortcuts-btn"
              onClick={() => {
                onClose();
                onOpenShortcuts();
              }}
              className="flex items-center justify-between rounded-lg border border-[#E5E1D9] px-2.5 py-1.5 text-xs text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '단축키' : 'Shortcuts'}
              </span>
              <kbd className="kbd-key">?</kbd>
            </button>

            <button
              type="button"
              data-testid="quick-zen-toggle"
              onClick={() => {
                toggleZenMode();
                onClose();
              }}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs ${
                zenMode
                  ? 'border-[#C83E2B] bg-[#C83E2B]/10 font-semibold text-[#C83E2B] dark:text-[#E86F5B]'
                  : 'border-[#E5E1D9] text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '젠 모드' : 'Zen Mode'}
              </span>
              <span className="text-[10px]">{zenMode ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
