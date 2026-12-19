import React, { useEffect, useRef } from 'react';
import { Keyboard, X } from 'lucide-react';
import { UiLanguage } from '../types/curriculum';
import { getUiStrings, t3 } from '../utils/i18n';
import { trapFocusInContainer } from '../utils/interactionSafety';

interface ShortcutModalProps {
  isOpen: boolean;
  onClose: () => void;
  uiLanguage?: UiLanguage;
  swipeGradingEnabled?: boolean;
}

export const ShortcutModal: React.FC<ShortcutModalProps> = ({
  isOpen,
  onClose,
  uiLanguage = 'en',
  swipeGradingEnabled = false,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      trapFocusInContainer(dialogRef.current, e);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const ui = getUiStrings(uiLanguage);

  const shortcuts =
    uiLanguage === 'ko'
      ? [
          { key: 'Space / Enter', action: '플래시카드 번역·정답 공개 (자동 평가 없음)' },
          { key: '1', action: '다시 평가 (오늘 다시 복습)' },
          { key: '2', action: '어려움 평가 (짧은 복습 간격)' },
          { key: '3', action: '좋음 평가 (표준 SM-2 간격)' },
          { key: '4', action: '쉬움 평가 (확장 복습 간격)' },
          { key: 'A', action: '일본어 문장 음성 재생 (보통 속도)' },
          { key: 'S', action: '일본어 문장 음성 천천히 듣기' },
          { key: 'B', action: '공개된 카드에서 단어 분석 · 문법 해설 전환' },
          { key: 'K', action: '후리가나 표시/숨기기 (요청 시 표시 모드)' },
          { key: 'F', action: '현재 문장 즐겨찾기 추가/해제' },
          { key: 'U', action: '현재 세션의 마지막 평가 되돌리기' },
          { key: 'Ctrl/⌘ + K', action: '통합 검색 열기' },
          { key: '?', action: '키보드 단축키 안내 열기/닫기' },
        ]
      : uiLanguage === 'de'
        ? [
            { key: 'Space / Enter', action: 'Kartenlösung aufdecken (keine automatische Bewertung)' },
            { key: '1', action: 'Bewertung „Nochmal“ (heute erneut wiederholen)' },
            { key: '2', action: 'Bewertung „Schwer“ (kurzes Wiederholungsintervall)' },
            { key: '3', action: 'Bewertung „Gut“ (Standard-SM-2-Intervall)' },
            { key: '4', action: 'Bewertung „Leicht“ (verlängertes Intervall)' },
            { key: 'A', action: 'Japanischen Satz abspielen (normales Tempo)' },
            { key: 'S', action: 'Japanischen Satz langsam abspielen' },
            { key: 'B', action: 'Wortanalyse & Grammatikhinweise auf aufgedeckter Karte umschalten' },
            { key: 'K', action: 'Furigana ein-/ausblenden (Modus „Auf Abruf“)' },
            { key: 'F', action: 'Aktuellen Satz als Favorit speichern/entfernen' },
            { key: 'U', action: 'Letzte Kartenbewertung dieser Sitzung rückgängig machen' },
            { key: 'Ctrl/⌘ + K', action: 'Globale Suche öffnen' },
            { key: '?', action: 'Übersicht der Tastaturkürzel öffnen/schließen' },
          ]
        : [
            { key: 'Space / Enter', action: 'Reveal flashcard answer (never auto-grades)' },
            { key: '1', action: 'Grade Again (Review again today)' },
            { key: '2', action: 'Grade Hard (Short review interval)' },
            { key: '3', action: 'Grade Good (Standard SM-2 interval)' },
            { key: '4', action: 'Grade Easy (Extended review interval)' },
            { key: 'A', action: 'Play Japanese sentence audio (normal speed)' },
            { key: 'S', action: 'Play Japanese sentence audio slowly' },
            { key: 'B', action: 'Toggle Word Breakdown & Grammar Notes on revealed card' },
            { key: 'K', action: 'Reveal or hide furigana (On-Demand mode)' },
            { key: 'F', action: 'Bookmark / favorite current sentence' },
            { key: 'U', action: 'Undo last graded card in current session' },
            { key: 'Ctrl/⌘ + K', action: 'Open Global Search' },
            { key: '?', action: 'Open or close this keyboard shortcut guide' },
          ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.modals.shortcutsTitle}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl shadow-xl p-6 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Keyboard className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              {ui.modals.shortcutsTitle}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label={ui.common.close}
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-stone-500 hover:text-stone-800 dark:hover:text-slate-200 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 divide-y divide-stone-100 dark:divide-slate-800/80">
          {shortcuts.map((s) => (
            <div key={s.key} className="py-2.5 flex items-center justify-between gap-4 text-xs">
              <span className="text-stone-600 dark:text-slate-300">{s.action}</span>
              <kbd className="px-2 py-1 font-mono-tabular font-semibold bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200 dark:border-stone-700 rounded-md whitespace-nowrap shrink-0">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-stone-200 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400 space-y-1.5">
          <div>
            <span className="font-semibold text-stone-700 dark:text-slate-200">
              {t3(uiLanguage, 'Input Safety: ', '입력 보호: ', 'Eingabeschutz: ')}
            </span>
            <span>
              {t3(
                uiLanguage,
                'Study shortcuts automatically pause while typing, during IME composition, with modifier keys, or when dialogs are open.',
                '입력창 포커스, 일본어/한국어 IME 조합 중, Ctrl/Alt/⌘ 단축키 및 모달이 열린 동안에는 학습 단축키가 자동으로 비활성화됩니다.',
                'Tastaturkürzel pausieren automatisch beim Tippen, während der IME-Eingabe, bei Modifikatortasten oder wenn Dialoge geöffnet sind.'
              )}
            </span>
          </div>
          <div>
            <span className="font-semibold text-stone-700 dark:text-slate-200">
              {t3(uiLanguage, 'Touch Swipe Grading: ', '터치 스와이프 평가: ', 'Wischbewertung (Touch): ')}
            </span>
            <span>
              {swipeGradingEnabled
                ? t3(
                    uiLanguage,
                    'Enabled — deliberate horizontal swipe on a revealed flashcard grades Again (left) or Good (right).',
                    '켜짐 — 공개된 플래시카드를 길게 왼쪽(다시) / 오른쪽(좋음)으로 수평 스와이프하면 평가됩니다.',
                    'Aktiviert — gezieltes horizontales Wischen auf einer aufgedeckten Karte bewertet Nochmal (links) oder Gut (rechts).'
                  )
                : t3(
                    uiLanguage,
                    'Off by default to prevent accidental grading while scrolling. You can enable it in Settings.',
                    '실수 방지를 위해 기본 꺼짐 상태입니다. 설정에서 선택적으로 켤 수 있습니다.',
                    'Standardmäßig deaktiviert, um versehentliches Bewerten beim Scrollen zu vermeiden. In den Einstellungen aktivierbar.'
                  )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
