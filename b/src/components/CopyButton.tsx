import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLocale } from '../contexts/LocaleContext';
import { useToast } from '../contexts/ToastContext';
import { copyTextToClipboard } from '../utils/clipboard';
import { t3 } from '../utils/i18n';

interface CopyButtonProps {
  text: string;
  /** Optional short label shown alongside icon */
  label?: string;
  /** Custom aria-label / tooltip */
  ariaLabel?: string;
  /** Custom toast message when copied */
  toastMessage?: string;
  /** Visual size preset */
  size?: 'xs' | 'sm';
  /** Optional extra classes */
  className?: string;
  /** Optional test ID */
  testId?: string;
  /** Optional click handler to stop propagation inside clickable cards */
  stopPropagation?: boolean;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label,
  ariaLabel,
  toastMessage,
  size = 'sm',
  className = '',
  testId,
  stopPropagation = false,
}) => {
  const { lang } = useLocale();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const defaultAria =
    ariaLabel ||
    t3(lang, 'Copy Japanese text', '일본어 문장 복사', 'Japanischen Text kopieren');

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (stopPropagation) {
      e.stopPropagation();
    }
    const ok = await copyTextToClipboard(text);
    if (!ok) {
      showToast({
        message: t3(
          lang,
          'Could not copy to clipboard in this browser.',
          '이 브라우저에서는 클립보드에 복사할 수 없습니다.',
          'Kopieren in die Zwischenablage nicht möglich.'
        ),
        tone: 'warning',
        dedupeKey: 'copy-feedback',
      });
      return;
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);

    showToast({
      message:
        toastMessage ||
        t3(lang, 'Copied to clipboard', '클립보드에 복사했습니다', 'In die Zwischenablage kopiert'),
      tone: 'success',
      durationMs: 2600,
      dedupeKey: 'copy-feedback',
    });
  };

  const sizeClasses =
    size === 'xs'
      ? 'min-h-[30px] min-w-[30px] px-2 py-1 text-[11px] gap-1'
      : 'min-h-[36px] min-w-[36px] px-2.5 py-1.5 text-xs gap-1.5';

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-testid={testId}
      aria-label={defaultAria}
      title={defaultAria}
      className={`inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${sizeClasses} ${
        copied
          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
          : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-800/80 text-stone-600 dark:text-slate-300 hover:border-stone-400 hover:text-stone-900 dark:hover:text-white'
      } ${className}`}
    >
      {copied ? (
        <Check className={size === 'xs' ? 'w-3.5 h-3.5' : 'w-4 h-4'} aria-hidden="true" />
      ) : (
        <Copy className={size === 'xs' ? 'w-3.5 h-3.5' : 'w-4 h-4'} aria-hidden="true" />
      )}
      {label && <span>{copied ? t3(lang, 'Copied', '복사됨', 'Kopiert') : label}</span>}
    </button>
  );
};
