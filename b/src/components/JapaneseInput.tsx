import React, { forwardRef, useCallback, useLayoutEffect, useRef } from 'react';
import { useLocale } from '../contexts/LocaleContext';
import { useRomajiInput } from '../contexts/RomajiInputContext';
import { RomajiInputMode } from '../types/curriculum';
import { t3 } from '../utils/i18n';
import { convertRomajiInputAtCaret, flushRomajiOnCommit } from '../utils/romajiKana';

function getModeButtonDisplay(mode: RomajiInputMode): {
  glyph: string;
  active: boolean;
} {
  if (mode === 'hiragana') return { glyph: 'あ', active: true };
  if (mode === 'katakana') return { glyph: 'ア', active: true };
  return { glyph: 'A', active: false };
}

function getModeTooltip(mode: RomajiInputMode, lang: 'en' | 'ko' | 'de'): string {
  if (mode === 'hiragana') {
    return t3(
      lang,
      'Romaji → Hiragana active (click to switch to Katakana)',
      '로마자 → 히라가나 켜짐 (클릭하여 가타카나로 전환)',
      'Romaji → Hiragana aktiv (klicken für Katakana)'
    );
  }
  if (mode === 'katakana') {
    return t3(
      lang,
      'Romaji → Katakana active (click to turn off)',
      '로마자 → 가타카나 켜짐 (클릭하여 끄기)',
      'Romaji → Katakana aktiv (klicken zum Ausschalten)'
    );
  }
  return t3(
    lang,
    'Built-in Romaji → Kana helper is off (click for Hiragana)',
    '내장 로마자 → 가나 입력 도우미 꺼짐 (클릭하여 히라가나 켜기)',
    'Romaji → Kana-Hilfe aus (klicken für Hiragana)'
  );
}

export interface JapaneseInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onValueChange: (nextValue: string) => void;
  /** Optional wrapper classes (defaults to 'relative w-full') */
  wrapperClassName?: string;
  /** Hide the inline mode toggle button if desired */
  hideModeToggle?: boolean;
  /** Disable conversion even if global mode is on (e.g. when typing English/Korean/German) */
  disableKanaHelper?: boolean;
}

export const JapaneseInput = forwardRef<HTMLInputElement, JapaneseInputProps>(
  (
    {
      value,
      onValueChange,
      onKeyDown,
      onBlur,
      onCompositionStart,
      onCompositionEnd,
      className = '',
      wrapperClassName = 'relative w-full',
      hideModeToggle = false,
      disableKanaHelper = false,
      disabled,
      ...rest
    },
    forwardedRef
  ) => {
    const { lang } = useLocale();
    const { mode, cycleMode } = useRomajiInput();
    const internalRef = useRef<HTMLInputElement | null>(null);
    const isComposingRef = useRef(false);
    const pendingCaretRef = useRef<number | null>(null);

    const effectiveMode: RomajiInputMode = disableKanaHelper ? 'off' : mode;

    const assignRef = useCallback(
      (node: HTMLInputElement | null) => {
        internalRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    useLayoutEffect(() => {
      if (pendingCaretRef.current !== null && internalRef.current) {
        const pos = pendingCaretRef.current;
        pendingCaretRef.current = null;
        try {
          internalRef.current.setSelectionRange(pos, pos);
        } catch {
          // ignore on unsupported input types
        }
      }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      const nativeEvent = e.nativeEvent as InputEvent | undefined;
      const nativeComposing = Boolean(nativeEvent && 'isComposing' in nativeEvent && nativeEvent.isComposing);

      if (effectiveMode === 'off' || isComposingRef.current || nativeComposing) {
        onValueChange(raw);
        return;
      }

      const caret = e.target.selectionStart ?? raw.length;
      const res = convertRomajiInputAtCaret(raw, caret, effectiveMode);
      if (res.changed) {
        pendingCaretRef.current = res.caret;
      }
      onValueChange(res.value);
    };

    const handleCompositionStart = (e: React.CompositionEvent<HTMLInputElement>) => {
      isComposingRef.current = true;
      onCompositionStart?.(e);
    };

    const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
      isComposingRef.current = false;
      onCompositionEnd?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      if (effectiveMode !== 'off' && !isComposingRef.current) {
        const flushed = flushRomajiOnCommit(value, effectiveMode);
        if (flushed !== value) {
          onValueChange(flushed);
        }
      }
      onBlur?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (
        e.key === 'Enter' &&
        effectiveMode !== 'off' &&
        !isComposingRef.current &&
        !e.nativeEvent.isComposing
      ) {
        const flushed = flushRomajiOnCommit(value, effectiveMode);
        if (flushed !== value) {
          e.currentTarget.value = flushed;
          onValueChange(flushed);
        }
      }
      onKeyDown?.(e);
    };

    const display = getModeButtonDisplay(effectiveMode);
    const showToggle = !hideModeToggle && !disableKanaHelper;

    return (
      <div className={`${wrapperClassName} ${showToggle?"r89-romaji-wrapper":""}`}>
        <input
          {...rest}
          ref={assignRef}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`${className} ${showToggle ? 'pr-11' : ''}`}
        />
        {showToggle && (
          <button
            type="button"
            disabled={disabled}
            data-testid="inline-romaji-mode-toggle"
            aria-pressed={display.active}
            onMouseDown={(e) => e.preventDefault()}
            onClick={cycleMode}
            aria-label={getModeTooltip(effectiveMode, lang)}
            title={getModeTooltip(effectiveMode, lang)}
            className={`absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-w-[30px] h-7 px-1.5 rounded-md border text-xs font-bold transition-colors cursor-pointer disabled:opacity-40 ${
              display.active
                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/70 text-[#C83E2B] dark:text-rose-300'
                : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FAF6EE] dark:bg-slate-800 text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-100'
            }`}
          >
            {display.glyph}
          </button>
        )}
      </div>
    );
  }
);

JapaneseInput.displayName = 'JapaneseInput';

export interface JapaneseTextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  value: string;
  onValueChange: (nextValue: string) => void;
  wrapperClassName?: string;
  hideModeToggle?: boolean;
  disableKanaHelper?: boolean;
}

export const JapaneseTextarea = forwardRef<HTMLTextAreaElement, JapaneseTextareaProps>(
  (
    {
      value,
      onValueChange,
      onBlur,
      onCompositionStart,
      onCompositionEnd,
      className = '',
      wrapperClassName = 'relative w-full',
      hideModeToggle = false,
      disableKanaHelper = false,
      disabled,
      ...rest
    },
    forwardedRef
  ) => {
    const { lang } = useLocale();
    const { mode, cycleMode } = useRomajiInput();
    const internalRef = useRef<HTMLTextAreaElement | null>(null);
    const isComposingRef = useRef(false);
    const pendingCaretRef = useRef<number | null>(null);

    const effectiveMode: RomajiInputMode = disableKanaHelper ? 'off' : mode;

    const assignRef = useCallback(
      (node: HTMLTextAreaElement | null) => {
        internalRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    useLayoutEffect(() => {
      if (pendingCaretRef.current !== null && internalRef.current) {
        const pos = pendingCaretRef.current;
        pendingCaretRef.current = null;
        try {
          internalRef.current.setSelectionRange(pos, pos);
        } catch {
          // ignore
        }
      }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const raw = e.target.value;
      const nativeEvent = e.nativeEvent as InputEvent | undefined;
      const nativeComposing = Boolean(nativeEvent && 'isComposing' in nativeEvent && nativeEvent.isComposing);

      if (effectiveMode === 'off' || isComposingRef.current || nativeComposing) {
        onValueChange(raw);
        return;
      }

      const caret = e.target.selectionStart ?? raw.length;
      const res = convertRomajiInputAtCaret(raw, caret, effectiveMode);
      if (res.changed) {
        pendingCaretRef.current = res.caret;
      }
      onValueChange(res.value);
    };

    const handleCompositionStart = (e: React.CompositionEvent<HTMLTextAreaElement>) => {
      isComposingRef.current = true;
      onCompositionStart?.(e);
    };

    const handleCompositionEnd = (e: React.CompositionEvent<HTMLTextAreaElement>) => {
      isComposingRef.current = false;
      onCompositionEnd?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      if (effectiveMode !== 'off' && !isComposingRef.current) {
        const flushed = flushRomajiOnCommit(value, effectiveMode);
        if (flushed !== value) {
          onValueChange(flushed);
        }
      }
      onBlur?.(e);
    };

    const display = getModeButtonDisplay(effectiveMode);
    const showToggle = !hideModeToggle && !disableKanaHelper;

    return (
      <div className={`${wrapperClassName} ${showToggle?"r89-romaji-wrapper":""}`}>
        <textarea
          {...rest}
          ref={assignRef}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          onBlur={handleBlur}
          className={`${className} ${showToggle ? 'pr-12' : ''}`}
        />
        {showToggle && (
          <button
            type="button"
            disabled={disabled}
            data-testid="inline-romaji-mode-toggle"
            aria-pressed={display.active}
            onMouseDown={(e) => e.preventDefault()}
            onClick={cycleMode}
            aria-label={getModeTooltip(effectiveMode, lang)}
            title={getModeTooltip(effectiveMode, lang)}
            className={`absolute right-2 top-2 inline-flex items-center justify-center min-w-[30px] h-7 px-1.5 rounded-md border text-xs font-bold transition-colors cursor-pointer disabled:opacity-40 ${
              display.active
                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/70 text-[#C83E2B] dark:text-rose-300'
                : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FAF6EE] dark:bg-slate-800 text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-100'
            }`}
          >
            {display.glyph}
          </button>
        )}
      </div>
    );
  }
);

JapaneseTextarea.displayName = 'JapaneseTextarea';
