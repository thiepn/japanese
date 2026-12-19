import React from 'react';
import { Clock, Trash2, X } from 'lucide-react';
import { useKotoba } from '../../context/KotobaContext';
import { AudioButton } from '../AudioButton';

interface RecentLookupsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const RecentLookupsDrawer: React.FC<RecentLookupsDrawerProps> = ({ open, onClose }) => {
  const {
    preferences,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    clearRecentLookups,
  } = useKotoba();

  if (!open) return null;
  const isKo = preferences.uiLanguage === 'ko';
  const list = preferences.recentLookups || [];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label={isKo ? '최근 조회 기록' : 'Recent Lookup History'}
      data-testid="recent-lookups-drawer"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-sm flex-col border-l border-[#E5E1D9] bg-white shadow-2xl dark:border-[#2C313E] dark:bg-[#1A1D24]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#E5E1D9] px-5 py-4 dark:border-[#2C313E]">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '최근 조회 기록' : 'Recent Lookups'}
            </h2>
            <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              ({list.length})
            </span>
          </div>
          <div className="flex items-center gap-1">
            {list.length > 0 && (
              <button
                type="button"
                onClick={() => clearRecentLookups()}
                aria-label={isKo ? '기록 비우기' : 'Clear history'}
                className="rounded-lg p-1.5 text-[#5C5952] hover:bg-[#F2EFEA] hover:text-[#C83E2B] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isKo ? '닫기' : 'Close'}
              className="rounded-lg p-1.5 text-[#5C5952] hover:bg-[#F2EFEA] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {list.length === 0 ? (
            <p className="px-3 py-10 text-center text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '어휘나 상용한자를 클릭해 상세 정보를 보면 최근 30개 항목이 이곳에 자동 기록됩니다.'
                : 'Inspect any word or Jōyō kanji and your last 30 lookups will be saved here automatically for instant revisit.'}
            </p>
          ) : (
            <div className="space-y-1.5">
              {list.map((item) => (
                <div
                  key={`${item.entityType}:${item.entityId}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2.5 dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      if (item.entityType === 'lexeme') setInspectedWordId(item.entityId);
                      else setInspectedKanjiLiteral(item.entityId);
                    }}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex items-baseline gap-2">
                      <span lang="ja" className="font-jp text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {item.entityType === 'kanji' ? (isKo ? '한자' : 'Kanji') : (isKo ? '어휘' : 'Word')}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">{item.sublabel}</p>
                  </button>
                  <AudioButton text={item.label} compact />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
