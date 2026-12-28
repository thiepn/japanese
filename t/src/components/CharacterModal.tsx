import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightLeft, Bookmark, ChevronLeft, ChevronRight, Play, Volume2, X } from 'lucide-react';
import { ALL_KANA_INVENTORY, KANA_BY_ID } from '../data/kanaInventory';
import type { JapaneseFontStyle, KanaCategory, KanaScript, Locale } from '../domain/types';
import { getWordsForKana } from '../engine/exerciseEngine';
import { useApp } from '../context/AppContext';
import { formatMeaning, pickLocalized, t, tr } from '../i18n';
import { StrokeOrderViewer } from './StrokeOrderViewer';
import { CompanionWordBridge } from './CompanionBridge';
import { makeCorpusEntityRef } from '../convergence/lexicalInterop';

const FONT_CLASS: Record<JapaneseFontStyle, string> = {
  sans: 'font-jp-sans',
  serif: 'font-jp-serif',
  brush: 'font-jp-brush',
};

function formatScriptLabel(script: KanaScript, locale: Locale): string {
  if (script === 'hiragana') return tr(locale, 'Hiragana', '히라가나', 'Hiragana');
  if (script === 'katakana') return tr(locale, 'Katakana', '가타카나', 'Katakana');
  return tr(locale, 'Symbol', '기호', 'Zeichen');
}

function formatCategoryLabel(category: KanaCategory, locale: Locale): string {
  const labels: Record<KanaCategory, { en: string; ko: string; de: string }> = {
    basic_hiragana: { en: 'Basic Hiragana', ko: '기본 히라가나', de: 'Grund-Hiragana' },
    basic_katakana: { en: 'Basic Katakana', ko: '기본 가타카나', de: 'Grund-Katakana' },
    modified_hiragana: { en: 'Modified Hiragana', ko: '히라가나 탁음·반탁음', de: 'Modifizierte Hiragana' },
    modified_katakana: { en: 'Modified Katakana', ko: '가타카나 탁음·반탁음', de: 'Modifizierte Katakana' },
    yoon_hiragana: { en: 'Hiragana Yōon', ko: '히라가나 요음', de: 'Hiragana-Yōon' },
    yoon_katakana: { en: 'Katakana Yōon', ko: '가타카나 요음', de: 'Katakana-Yōon' },
    small_kana: { en: 'Small Kana', ko: '작은 가나', de: 'Kleine Kana' },
    extended_katakana_essential: { en: 'Essential Extended Katakana', ko: '필수 확장 가타카나', de: 'Wichtige erweiterte Katakana' },
    extended_katakana_common: { en: 'Common Extended Katakana', ko: '일반 확장 가타카나', de: 'Geläufige erweiterte Katakana' },
    extended_katakana_specialized: { en: 'Specialized Extended Katakana', ko: '특수 확장 가타카나', de: 'Spezielle erweiterte Katakana' },
    supplementary_historical: { en: 'Historical Kana', ko: '역사적 가나', de: 'Historische Kana' },
    orthographic_mark: { en: 'Orthographic Mark', ko: '표기 기호', de: 'Schriftzeichen' },
  };
  return labels[category]?.[locale] ?? category.replace(/_/g, ' ');
}

export const CharacterModal: React.FC = () => {
  const {
    state,
    inspectedKanaId,
    commandPaletteOpen,
    openCharacterModal,
    playAudio,
    toggleBookmark,
    saveKanaNote,
    startAdaptiveSession,
  } = useApp();

  const [font, setFont] = useState<JapaneseFontStyle>('sans');
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const kana = inspectedKanaId ? KANA_BY_ID[inspectedKanaId] : null;
  const locale = state.settings.locale;

  useEffect(() => {
    if (inspectedKanaId) {
      setNoteDraft(state.notes[inspectedKanaId] ?? '');
      setNoteSaved(false);
    }
  }, [inspectedKanaId, state.notes]);

  const currentIdx = kana ? ALL_KANA_INVENTORY.findIndex((item) => item.id === kana.id) : -1;
  const prevKana =
    currentIdx >= 0
      ? ALL_KANA_INVENTORY[(currentIdx - 1 + ALL_KANA_INVENTORY.length) % ALL_KANA_INVENTORY.length]
      : null;
  const nextKana =
    currentIdx >= 0
      ? ALL_KANA_INVENTORY[(currentIdx + 1) % ALL_KANA_INVENTORY.length]
      : null;

  // Restore focus when modal closes and move initial focus inside dialog on open
  const wasOpenRef = useRef(false);
  useEffect(() => {
    const isOpen = Boolean(inspectedKanaId);
    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => {
        const focusable = dialogRef.current?.querySelector<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        focusable?.focus();
      }, 10);
    } else if (!isOpen && wasOpenRef.current) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }
    wasOpenRef.current = isOpen;
  }, [inspectedKanaId]);

  useEffect(() => {
    if (!inspectedKanaId || !kana) return;
    const onKey = (e: KeyboardEvent) => {
      if (commandPaletteOpen) return;

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if (e.key === 'Escape') {
        openCharacterModal(null);
        return;
      }
      const tag = (document.activeElement?.tagName ?? '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowLeft' && prevKana) {
        e.preventDefault();
        openCharacterModal(prevKana.id);
      } else if (e.key === 'ArrowRight' && nextKana) {
        e.preventDefault();
        openCharacterModal(nextKana.id);
      } else if (e.key === ' ' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        playAudio(kana.char);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspectedKanaId, kana, prevKana, nextKana, commandPaletteOpen, openCharacterModal, playAudio]);

  if (!kana) return null;

  const isBookmarked = state.bookmarks.includes(kana.id);
  const counterpart = kana.counterpartId ? KANA_BY_ID[kana.counterpartId] : null;
  const words = getWordsForKana(kana.id, 6);

  const relatedTargets = Object.values(state.targets).filter(
    (tg) => tg.kanaId === kana.id && tg.skill !== 'handwriting'
  );
  const totalIndep = relatedTargets.reduce((s, tg) => s + tg.independentCorrectCount, 0);
  const totalAssist = relatedTargets.reduce((s, tg) => s + tg.assistedCorrectCount, 0);
  const totalErr = relatedTargets.reduce((s, tg) => s + tg.incorrectCount, 0);
  const totalExp = relatedTargets.reduce((s, tg) => s + tg.exposureCount, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="char-modal-title"
      onClick={() => openCharacterModal(null)}
    >
      <div
        ref={dialogRef}
        className="app-card max-h-[calc(100dvh-2rem)] min-w-0 w-full max-w-2xl overflow-y-auto p-4 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex flex-wrap min-w-0 items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex flex-wrap min-w-0 items-center gap-3">
            <div
              lang="ja"
              className={`jp-genkoyoshi-cell flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-5xl text-slate-900 dark:border-slate-700 dark:bg-[#1A2232] dark:text-slate-50 ${FONT_CLASS[font]}`}
            >
              <span className="relative z-10">{kana.char}</span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {formatScriptLabel(kana.script, locale)} · {formatCategoryLabel(kana.category, locale)}
              </p>
              <h2
                id="char-modal-title"
                className="mt-0.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-50"
              >
                {kana.romaji}
                {locale === 'ko' && state.settings.showHangulCues && (
                  <span className="ml-2 font-sans text-base font-normal text-slate-500 dark:text-slate-400">
                    ({kana.hangulCue})
                  </span>
                )}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {kana.moraCount}{' '}
                {tr(locale, kana.moraCount === 1 ? 'mora' : 'morae', '모라', kana.moraCount === 1 ? 'Mora' : 'Moren')}
                {kana.aliases.length > 0 ? ` · ${kana.aliases.join(', ')}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {prevKana && (
              <button
                type="button"
                onClick={() => openCharacterModal(prevKana.id)}
                aria-label={tr(locale, `Previous character: ${prevKana.char}`, `이전 문자: ${prevKana.char}`, `Vorheriges Zeichen: ${prevKana.char}`)}
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            {nextKana && (
              <button
                type="button"
                onClick={() => openCharacterModal(nextKana.id)}
                aria-label={tr(locale, `Next character: ${nextKana.char}`, `다음 문자: ${nextKana.char}`, `Nächstes Zeichen: ${nextKana.char}`)}
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => void toggleBookmark(kana.id)}
              aria-label={
                isBookmarked
                  ? tr(locale, 'Remove bookmark', '북마크 해제', 'Lesezeichen entfernen')
                  : tr(locale, 'Bookmark kana', '가나 북마크 추가', 'Kana als Lesezeichen speichern')
              }
              className={`rounded-xl border p-2 transition-colors ${
                isBookmarked
                  ? 'border-[#D14334]/40 bg-[#FEF2F2] text-[#D14334] dark:border-[#F27B6D]/40 dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => openCharacterModal(null)}
              aria-label={t(locale, 'common.close')}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Audio, Font Switcher & Counterpart Row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => playAudio(kana.char)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              <Volume2 className="h-4 w-4" />
              {t(locale, 'common.listen')}
            </button>
            <button
              type="button"
              onClick={() => playAudio(kana.char, { rate: 0.7 })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Play className="h-3.5 w-3.5" />
              0.7×
            </button>
            {counterpart && (
              <button
                type="button"
                onClick={() => openCharacterModal(counterpart.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ArrowRightLeft className="h-3.5 w-3.5 text-[#254E8A] dark:text-[#6EA3F2]" />
                {t(locale, 'char.counterpart')}: <span lang="ja" className="text-sm font-semibold">{counterpart.char}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700/80 dark:bg-[#1A2232]">
            {(['sans', 'serif', 'brush'] as JapaneseFontStyle[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFont(f)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  font === f
                    ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                }`}
              >
                {f === 'sans'
                  ? tr(locale, 'Sans', '고딕', 'Sans')
                  : f === 'serif'
                    ? tr(locale, 'Mincho', '명조', 'Mincho')
                    : tr(locale, 'Brush', '손글씨', 'Pinsel')}
              </button>
            ))}
          </div>
        </div>

        {/* Pronunciation, Mnemonic & Stroke Order */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {tr(locale, 'Pronunciation & Visual Aid', '발음 및 기억 팁', 'Aussprache & Merkhilfe')}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-900 dark:text-slate-50">
              {pickLocalized(locale, kana.pronunciationNote)}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {pickLocalized(locale, kana.mnemonic)}
            </p>
            {kana.variantNote && (
              <p className="mt-2.5 border-t border-slate-200 pt-2 text-xs text-amber-700 dark:border-slate-700/80 dark:text-amber-400">
                {pickLocalized(locale, kana.variantNote)}
              </p>
            )}
            {kana.usageNote && (
              <p className="mt-2.5 border-t border-slate-200 pt-2 text-xs text-[#254E8A] dark:border-slate-700/80 dark:text-[#6EA3F2]">
                {pickLocalized(locale, kana.usageNote)}
              </p>
            )}
          </div>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t(locale, 'char.strokeOrder')}
            </h3>
            <div className="mt-3">
              <StrokeOrderViewer
                char={kana.char}
                locale={locale}
                size={112}
                reducedMotion={state.settings.reducedMotion}
              />
            </div>
          </div>
        </div>

        {/* Commonly Confused With */}
        {kana.confusedWith.length > 0 && (
          <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t(locale, 'char.confusedWith')}
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {kana.confusedWith.map((cid) => {
                const other = KANA_BY_ID[cid];
                if (!other) return null;
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => openCharacterModal(other.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#131924] dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                  >
                    <span lang="ja" className={`text-lg font-medium text-slate-900 dark:text-slate-50 ${FONT_CLASS[font]}`}>
                      {other.char}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{other.romaji}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Example Words */}
        {words.length > 0 && (
          <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t(locale, 'char.examples')}
            </h3>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {words.map((w) => {
                const meaning = formatMeaning(w.meaning, state.settings.translationDisplay, locale);
                return (
                  <div
                    key={w.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-[#131924]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span lang="ja" className={`text-base font-medium text-slate-900 dark:text-slate-50 ${FONT_CLASS[font]}`}>
                            {w.kana}
                          </span>
                          {w.conventional && (
                            <span lang="ja" className="text-xs text-slate-500 dark:text-slate-400">
                              ({w.conventional})
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                          {w.romaji}{meaning ? ` · ${meaning}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playAudio(w.kana)}
                        aria-label={tr(locale, `Listen to ${w.kana}`, `${w.kana} 발음 듣기`, `${w.kana} anhören`)}
                        className="shrink-0 rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:text-slate-400 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <CompanionWordBridge
                      term={w.conventional ?? w.kana}
                      kana={w.kana}
                      sourceRef={makeCorpusEntityRef(w)}
                      compact
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Personal Evidence & Local Notes */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t(locale, 'char.evidenceTitle')}
            </h3>
            {relatedTargets.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {t(locale, 'common.unassessed')}
              </p>
            ) : (
              <dl className="mt-2 grid grid-cols-2 gap-y-2 text-xs tabular-nums">
                <dt className="text-slate-500 dark:text-slate-400">{tr(locale, 'Independent', '독립 회상', 'Selbstständig')}</dt>
                <dd className="font-semibold text-[#1F7A54] dark:text-[#4FD19B]">{totalIndep}</dd>
                <dt className="text-slate-500 dark:text-slate-400">{tr(locale, 'Recognition', '인식/힌트', 'Erkennung')}</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-50">{totalAssist}</dd>
                <dt className="text-slate-500 dark:text-slate-400">{tr(locale, 'Errors', '오답 횟수', 'Fehler')}</dt>
                <dd className="font-semibold text-[#D14334] dark:text-[#F27B6D]">{totalErr}</dd>
                <dt className="text-slate-500 dark:text-slate-400">{tr(locale, 'Exposures', '노출 횟수', 'Kontakte')}</dt>
                <dd className="font-semibold text-slate-600 dark:text-slate-300">{totalExp}</dd>
              </dl>
            )}
          </div>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t(locale, 'char.personalNotes')}
            </h3>
            <textarea
              value={noteDraft}
              onChange={(e) => {
                setNoteDraft(e.target.value);
                setNoteSaved(false);
              }}
              rows={2}
              placeholder={t(locale, 'char.notePlaceholder')}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:outline-none dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2]"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-[#1F7A54] dark:text-[#4FD19B]">
                {noteSaved ? tr(locale, 'Saved', '저장됨', 'Gespeichert') : ''}
              </span>
              <button
                type="button"
                onClick={async () => {
                  await saveKanaNote(kana.id, noteDraft);
                  setNoteSaved(true);
                }}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t(locale, 'common.save')}
              </button>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        {kana.isCore && (
          <div className="mt-5 flex items-center justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                const targetIds = [kana.id, ...kana.confusedWith.slice(0, 3)];
                openCharacterModal(null);
                void startAdaptiveSession({
                  purpose: 'free_practice',
                  title: {
                    en: `Targeted Practice: ${kana.char} (${kana.romaji})`,
                    ko: `집중 연습: ${kana.char} (${kana.romaji})`,
                    de: `Gezielte Übung: ${kana.char} (${kana.romaji})`,
                  },
                  customKanaIds: targetIds,
                  maxItems: Math.max(4, targetIds.length * 2),
                });
              }}
              className="rounded-xl bg-[#254E8A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              {t(locale, 'char.practiceThis')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
