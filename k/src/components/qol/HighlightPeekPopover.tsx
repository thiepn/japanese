import React, { useEffect, useState } from 'react';
import { BookOpen, Plus, X } from 'lucide-react';
import { useKotoba } from '../../context/KotobaContext';
import { contentService } from '../../services/contentLoader';
import { resolveJapaneseSelection, type SelectionPeekResult } from '../../engine/qolHelpers';
import { AudioButton } from '../AudioButton';

interface PeekState {
  result: SelectionPeekResult;
  x: number;
  y: number;
}

export const HighlightPeekPopover: React.FC = () => {
  const {
    preferences,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    activateEntityForStudy,
    activeStudy,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const [peek, setPeek] = useState<PeekState | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    // Do not show dictionary peek during active recall study sessions to prevent accidental leakage
    if (activeStudy) {
      setPeek(null);
      return;
    }

    const handleSelection = (ev: MouseEvent | KeyboardEvent) => {
      const target = ev.target as HTMLElement | null;
      if (target && target.closest('[data-highlight-peek="true"]')) return;
      if (target && (target.closest('input, textarea, select, [role="dialog"]'))) {
        setPeek(null);
        return;
      }

      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        setPeek(null);
        return;
      }
      const text = sel.toString().trim();
      if (!text || text.length > 14) {
        setPeek(null);
        return;
      }

      const match = resolveJapaneseSelection(
        text,
        contentService.getAllLoadedVocab(),
        contentService.kanjiByLiteral
      );
      if (!match) {
        setPeek(null);
        return;
      }

      try {
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        const cardW = 300;
        const clampedX = Math.max(12, Math.min(window.innerWidth - cardW - 12, rect.left + rect.width / 2 - cardW / 2));
        const clampedY = rect.bottom + 10 + 160 > window.innerHeight ? Math.max(12, rect.top - 150) : rect.bottom + 10;
        setAddedFeedback(false);
        setPeek({ result: match, x: clampedX, y: clampedY });
      } catch {
        setPeek(null);
      }
    };

    const handleDismiss = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setPeek(null);
    };
    const handleScroll = () => setPeek(null);

    document.addEventListener('mouseup', handleSelection);
    document.addEventListener('keydown', handleDismiss);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      document.removeEventListener('mouseup', handleSelection);
      document.removeEventListener('keydown', handleDismiss);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [activeStudy]);

  if (!peek) return null;

  const { result } = peek;
  const lex = result.lexeme;
  const k = result.kanji;

  const primaryTitle = lex ? lex.primaryForm : k ? k.literal : result.surface;
  const reading = lex ? lex.primaryReading : k ? [...k.onYomi.slice(0, 2), ...k.kunYomi.slice(0, 2)].join(' · ') : '';
  const gloss = lex
    ? isKo
      ? lex.senses[0]?.ko?.slice(0, 2).join(', ') || lex.senses[0]?.en?.slice(0, 2).join(', ') || ''
      : lex.senses[0]?.en?.slice(0, 2).join(', ') || ''
    : k
      ? isKo
        ? k.meaningsKo.slice(0, 2).join(', ') || k.meaningsEn.slice(0, 2).join(', ')
        : k.meaningsEn.slice(0, 2).join(', ')
      : '';

  return (
    <div
      data-highlight-peek="true"
      data-testid="highlight-peek-popover"
      style={{ left: `${peek.x}px`, top: `${peek.y}px` }}
      className="fixed z-50 w-[300px] rounded-xl border border-[#E5E1D9] bg-white p-3.5 shadow-xl dark:border-[#2C313E] dark:bg-[#1A1D24]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-2">
            <span lang="ja" className="font-jp text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
              {primaryTitle}
            </span>
            {reading && (
              <span lang="ja" className="font-jp text-xs text-[#27496D] dark:text-[#6B9FD4]">
                {reading}
              </span>
            )}
          </div>
          {result.deinflectedNote && (
            <p className="text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
              {result.surface} → {primaryTitle} ({result.deinflectedNote})
            </p>
          )}
        </div>
        <div className="flex items-center gap-1">
          <AudioButton text={primaryTitle} reading={lex?.primaryReading} compact />
          <button
            type="button"
            onClick={() => setPeek(null)}
            aria-label={isKo ? '닫기' : 'Close'}
            className="rounded p-1 text-[#5C5952] hover:bg-[#F2EFEA] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-1.5 text-xs leading-relaxed text-[#1C1B19] dark:text-[#F2F0EC]">{gloss}</p>

      <div className="mt-3 flex items-center gap-2 border-t border-[#E5E1D9] pt-2.5 dark:border-[#2C313E]">
        <button
          type="button"
          onClick={() => {
            setPeek(null);
            if (lex) setInspectedWordId(lex.id);
            else if (k) setInspectedKanjiLiteral(k.literal);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-2.5 py-1 text-[11px] font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
        >
          <BookOpen className="h-3 w-3" aria-hidden="true" />
          {isKo ? '상세 보기' : 'Inspect'}
        </button>

        {lex && (
          <button
            type="button"
            onClick={async () => {
              await activateEntityForStudy('lexeme', lex.id, 0);
              setAddedFeedback(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-[#C83E2B] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#AE3120]"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            {addedFeedback ? (isKo ? '추가됨' : 'Added') : (isKo ? '학습 추가' : 'Add to Study')}
          </button>
        )}
      </div>
    </div>
  );
};
