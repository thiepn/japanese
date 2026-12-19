import React from 'react';
import { Keyboard, X } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  open: boolean;
  isKo: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  open,
  isKo,
  onClose,
}) => {
  if (!open) return null;

  const globalRows: { keys: string[]; en: string; ko: string }[] = [
    { keys: ['⌘/Ctrl', 'K'], en: 'Open Quick-Jump Command Palette', ko: '빠른 이동 명령 팔레트 열기' },
    { keys: ['/'], en: 'Open Command Palette (outside inputs)', ko: '명령 팔레트 열기 (입력창 밖에서)' },
    { keys: ['?'], en: 'Show this Keyboard Shortcut Guide', ko: '키보드 단축키 안내 열기' },
    { keys: ['Esc'], en: 'Close modal / Exit Zen Focus Mode', ko: '창 닫기 / 젠 집중 모드 종료' },
    { keys: ['g', 't'], en: 'Jump to Today Studio', ko: '오늘 학습 화면으로 이동' },
    { keys: ['g', 'a'], en: 'Jump to Academy', ko: '아카데미로 이동' },
    { keys: ['g', 'd'], en: 'Jump to Dictionary', ko: '사전으로 이동' },
    { keys: ['g', 'i'], en: 'Jump to Immersion & Story Series', ko: '읽기·연속 스토리로 이동' },
    { keys: ['g', 'p'], en: 'Jump to Practice & Games', ko: '연습·게임으로 이동' },
    { keys: ['g', 's'], en: 'Jump to Settings', ko: '설정으로 이동' },
  ];

  const studyRows: { keys: string[]; en: string; ko: string }[] = [
    { keys: ['Space', 'Enter'], en: 'Reveal answer / Advance to next card', ko: '정답 확인 / 다음 카드로 이동' },
    { keys: ['1', '2', '3', '4'], en: 'Pick option or rate FSRS (Again / Hard / Good / Easy)', ko: '보기 선택 또는 FSRS 평가 (다시·어려움·좋음·쉬움)' },
    { keys: ['R'], en: 'Replay Japanese audio pronunciation', ko: '일본어 발음 다시 듣기' },
    { keys: ['H'], en: 'Reveal next hint', ko: '다음 힌트 보기' },
    { keys: ['B'], en: 'Bury card until tomorrow (no FSRS penalty)', ko: '오늘만 카드 미루기 (FSRS 불이익 없음)' },
    { keys: ['Z'], en: 'Undo previous FSRS review', ko: '직전 FSRS 복습 되돌리기' },
    { keys: ['F'], en: 'Cycle Furigana display mode', ko: '후리가나 표시 방식 순환' },
    { keys: ['Shift', 'Z'], en: 'Toggle Zen Focus Mode', ko: '젠 집중 모드 전환' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isKo ? '키보드 단축키 안내' : 'Keyboard Shortcuts'}
      data-testid="keyboard-shortcuts-modal"
      onClick={onClose}
    >
      <div
        className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E5E1D9] bg-white p-6 shadow-2xl dark:border-[#2C313E] dark:bg-[#1A1D24]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            <Keyboard className="h-4 w-4 text-[#C83E2B] dark:text-[#E86F5B]" aria-hidden="true" />
            {isKo ? '키보드 단축키 안내' : 'Keyboard Shortcuts'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isKo ? '닫기' : 'Close'}
            className="rounded-lg p-1.5 text-[#5C5952] hover:bg-[#F2EFEA] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '전역 탐색' : 'Global Navigation'}
            </h3>
            <div className="mt-2.5 space-y-2">
              {globalRows.map((row, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-[#1C1B19] dark:text-[#F2F0EC]">{isKo ? row.ko : row.en}</span>
                  <div className="flex shrink-0 items-center gap-1">
                    {row.keys.map((k, ki) => (
                      <kbd key={ki} className="kbd-key">{k}</kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '학습 세션 제어' : 'Study Session Controls'}
            </h3>
            <div className="mt-2.5 space-y-2">
              {studyRows.map((row, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-[#1C1B19] dark:text-[#F2F0EC]">{isKo ? row.ko : row.en}</span>
                  <div className="flex shrink-0 items-center gap-1">
                    {row.keys.map((k, ki) => (
                      <kbd key={ki} className="kbd-key">{k}</kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
