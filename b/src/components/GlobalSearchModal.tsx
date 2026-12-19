import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, NotebookText, Search, Sparkles, X } from 'lucide-react';
import { ALL_SENTENCES, getSentenceTranslation } from '../data/sentences';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import { localizeReadingPassageMeta } from '../data/readingQuizzesKoreanOverlay';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { LevelId, PersistedAppState, UiLanguage } from '../types/curriculum';
import { getIntlLocale, getUiStrings, t3 } from '../utils/i18n';
import { trapFocusInContainer } from '../utils/interactionSafety';

interface GlobalSearchModalProps {
  open: boolean;
  appState: PersistedAppState;
  onClose: () => void;
  onOpenGrammarUnit: (unitId: string) => void;
  onOpenReading: (readingId: string) => void;
  onOpenSentenceInLibrary: (unitId: string, level: LevelId, sentenceId?: string) => void;
  onOpenPersonalText?: (personalTextId: string) => void;
}

type SearchResultAction = {
  key: string;
  run: () => void;
};

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  appState,
  onClose,
  onOpenGrammarUnit,
  onOpenReading,
  onOpenSentenceInLibrary,
  onOpenPersonalText,
}) => {
  const [query, setQuery] = useState(()=>new URLSearchParams(location.search).get('q')??'');
  const [grammarLimit, setGrammarLimit] = useState(6);
  const [readingLimit, setReadingLimit] = useState(6);
  const [sentenceLimit, setSentenceLimit] = useState(8);
  const [personalLimit, setPersonalLimit] = useState(5);
  const [activeFlatIndex, setActiveFlatIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const lang: UiLanguage = appState.settings.uiLanguage || 'en';
  const ui = getUiStrings(lang);
  const intlLocale = getIntlLocale(lang);
  const { comparisonLang, version } = useLocale();
  useLocalePack('sentences');
  useLocalePack('readings');

  useEffect(() => {
    setGrammarLimit(6);
    setReadingLimit(6);
    setSentenceLimit(8);
    setPersonalLimit(5);
    setActiveFlatIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 20);
    return () => {
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const grammarAll = GRAMMAR_ACADEMY_LESSONS;
      const readingsAll = READING_ACADEMY_PASSAGES;
      const sentencesAll = ALL_SENTENCES;
      const personalAll = appState.personalTexts || [];
      return {
        isDefaultPreview: true,
        grammar: grammarAll.slice(0, 4),
        grammarTotal: grammarAll.length,
        readings: readingsAll.slice(0, 4),
        readingsTotal: readingsAll.length,
        sentences: sentencesAll.slice(0, 5),
        sentencesTotal: sentencesAll.length,
        personal: personalAll.slice(0, 3),
        personalTotal: personalAll.length,
      };
    }

    // Language-aware search: matches canonical Japanese, IDs, active instructional language,
    // and optional user-selected comparison language — strictly avoiding cross-language leaks.
    const grammarAll = GRAMMAR_ACADEMY_LESSONS.filter((g) => {
      const loc = localizeGrammarLesson(g, lang);
      const compLoc = comparisonLang ? localizeGrammarLesson(g, comparisonLang) : null;
      return (
        g.id.toLowerCase().includes(q) ||
        g.unitId.toLowerCase().includes(q) ||
        g.patternFormula.toLowerCase().includes(q) ||
        g.level.toLowerCase().includes(q) ||
        loc.title.toLowerCase().includes(q) ||
        loc.coreExplanation.toLowerCase().includes(q) ||
        (compLoc ? compLoc.title.toLowerCase().includes(q) : false) ||
        (g.grammarTargetIds || []).some((gid) => gid.toLowerCase().includes(q)) ||
        (lang === 'ko' &&
          ((g.koreanBridge?.pattern || '').toLowerCase().includes(q) ||
            (g.koreanBridge?.comparison || '').toLowerCase().includes(q)))
      );
    });

    const readingsAll = READING_ACADEMY_PASSAGES.filter((r) => {
      const loc = localizeReadingPassageMeta(r, lang);
      const compLoc = comparisonLang ? localizeReadingPassageMeta(r, comparisonLang) : null;
      return (
        r.id.toLowerCase().includes(q) ||
        r.japaneseTitle.toLowerCase().includes(q) ||
        loc.title.toLowerCase().includes(q) ||
        loc.setting.toLowerCase().includes(q) ||
        (compLoc ? compLoc.title.toLowerCase().includes(q) : false) ||
        r.level.toLowerCase().includes(q) ||
        r.genre.toLowerCase().includes(q) ||
        r.collection.toLowerCase().includes(q) ||
        r.blocks.some((b) => {
          const activeBlockText =
            lang === 'ko' ? b.korean || '' : lang === 'de' ? b.german || b.english : b.english;
          return (
            b.japanese.toLowerCase().includes(q) || activeBlockText.toLowerCase().includes(q)
          );
        })
      );
    });

    const sentencesAll = ALL_SENTENCES.filter((s) => {
      const primaryTr = getSentenceTranslation(s, lang).toLowerCase();
      const compTr = comparisonLang ? getSentenceTranslation(s, comparisonLang).toLowerCase() : '';
      return (
        s.id.toLowerCase().includes(q) ||
        s.unitId.toLowerCase().includes(q) ||
        s.japanese.toLowerCase().includes(q) ||
        s.readingKana.toLowerCase().includes(q) ||
        primaryTr.includes(q) ||
        (compTr ? compTr.includes(q) : false) ||
        (lang === 'ko' && (s.koreanNote || '').toLowerCase().includes(q)) ||
        (s.grammarTargetIds || []).some((gid) => gid.toLowerCase().includes(q))
      );
    });

    const personalAll = (appState.personalTexts || []).filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.rawText.toLowerCase().includes(q) ||
        (p.note || '').toLowerCase().includes(q)
    );

    return {
      isDefaultPreview: false,
      grammar: grammarAll.slice(0, grammarLimit),
      grammarTotal: grammarAll.length,
      readings: readingsAll.slice(0, readingLimit),
      readingsTotal: readingsAll.length,
      sentences: sentencesAll.slice(0, sentenceLimit),
      sentencesTotal: sentencesAll.length,
      personal: personalAll.slice(0, personalLimit),
      personalTotal: personalAll.length,
    };
  }, [
    query,
    appState.personalTexts,
    grammarLimit,
    readingLimit,
    sentenceLimit,
    personalLimit,
    lang,
    comparisonLang,
    version,
  ]);

  const flatActions = useMemo<SearchResultAction[]>(() => {
    const list: SearchResultAction[] = [];
    for (const g of results.grammar) {
      list.push({
        key: `g:${g.id}`,
        run: () => {
          onOpenGrammarUnit(g.unitId);
          onClose();
        },
      });
    }
    for (const r of results.readings) {
      list.push({
        key: `r:${r.id}`,
        run: () => {
          onOpenReading(r.id);
          onClose();
        },
      });
    }
    for (const s of results.sentences) {
      list.push({
        key: `s:${s.id}`,
        run: () => {
          onOpenSentenceInLibrary(s.unitId, s.level, s.id);
          onClose();
        },
      });
    }
    for (const p of results.personal) {
      list.push({
        key: `p:${p.id}`,
        run: () => {
          onOpenPersonalText?.(p.id);
          onClose();
        },
      });
    }
    return list;
  }, [results, onOpenGrammarUnit, onOpenReading, onOpenSentenceInLibrary, onOpenPersonalText, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || e.key === 'Process' || e.keyCode === 229) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        trapFocusInContainer(dialogRef.current, e);
        return;
      }
      if (e.key === 'ArrowDown' && flatActions.length > 0) {
        e.preventDefault();
        setActiveFlatIndex((prev) => (prev + 1) % flatActions.length);
        return;
      }
      if (e.key === 'ArrowUp' && flatActions.length > 0) {
        e.preventDefault();
        setActiveFlatIndex((prev) => (prev - 1 + flatActions.length) % flatActions.length);
        return;
      }
      if (e.key === 'Enter' && document.activeElement === inputRef.current && flatActions.length > 0) {
        e.preventDefault();
        const item = flatActions[Math.min(activeFlatIndex, flatActions.length - 1)];
        item?.run();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, onClose, flatActions, activeFlatIndex]);

  if (!open) return null;

  const totalMatches =
    results.grammarTotal +
    results.readingsTotal +
    results.sentencesTotal +
    results.personalTotal;

  const activeKey = flatActions[Math.min(activeFlatIndex, Math.max(0, flatActions.length - 1))]?.key;

  const formatCount = (visible: number, total: number) =>
    results.isDefaultPreview
      ? `${visible} / ${total.toLocaleString(intlLocale)}`
      : total > visible
        ? `${visible} / ${total.toLocaleString(intlLocale)}`
        : `${total.toLocaleString(intlLocale)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-start justify-center p-4 pt-14 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label={ui.modals.globalSearchTitle}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        data-testid="global-search-modal"
        className="w-full max-w-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#E7DEC8] dark:border-slate-800">
          <Search className="w-4 h-4 text-stone-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={ui.modals.globalSearchTitle}
            placeholder={t3(
              lang,
              `Search ${ALL_SENTENCES.length.toLocaleString(intlLocale)} sentences, grammar (G001–G420), reading body text, personal texts...`,
              `${ALL_SENTENCES.length.toLocaleString(intlLocale)}문장, 문법(G001–G420), 독해 본문, 개인 텍스트 통합 검색...`,
              `${ALL_SENTENCES.length.toLocaleString(intlLocale)} Sätze, Grammatik (G001–G420), Lesetexte, eigene Texte durchsuchen...`
            )}
            className="flex-1 bg-transparent text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none py-1"
          />
          {query.trim().length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={t3(lang, 'Clear search query', '검색어 지우기', 'Suchbegriff löschen')}
              className="px-2 py-1 text-[11px] font-semibold rounded-md bg-[#EFE9DC] dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-[#E4DAC7] dark:hover:bg-slate-700 cursor-pointer"
            >
              {t3(lang, 'Clear', '지우기', 'Leeren')}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.common.close}
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-stone-500 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-slate-400">
            <span>
              {t3(
                lang,
                'Held-out transfer assessment items are intentionally excluded from global search.',
                '독립 전이 평가 문항은 공정성 유지를 위해 통합 검색 결과에서 제외됩니다.',
                'Unabhängige Prüfungsaufgaben sind aus Gründen der Fairness von der globalen Suche ausgenommen.'
              )}
            </span>
            <span className="hidden sm:inline font-mono-tabular">
              {t3(
                lang,
                '↑/↓ navigate · Enter open · Esc close',
                '↑/↓ 이동 · Enter 열기 · Esc 닫기',
                '↑/↓ wählen · Enter öffnen · Esc schließen'
              )}
            </span>
          </div>

          {totalMatches === 0 ? (
            <div className="py-10 text-center space-y-3">
              <div className="text-sm text-stone-600 dark:text-slate-300">
                {t3(
                  lang,
                  `No matches found for “${query}”.`,
                  `「${query}」에 대한 검색 결과가 없습니다.`,
                  `Keine Treffer für „${query}“ gefunden.`
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-xs font-semibold text-stone-800 dark:text-slate-200 hover:bg-[#E4DAC7] cursor-pointer"
              >
                {t3(lang, 'Clear Search', '검색어 초기화', 'Suche zurücksetzen')}
              </button>
            </div>
          ) : (
            <>
              {results.grammar.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#C83E2B]" />
                      <span>
                        {t3(lang, 'Grammar Academy', '문법 아카데미', 'Grammatik-Akademie')} (
                        {formatCount(results.grammar.length, results.grammarTotal)})
                      </span>
                    </span>
                  </div>
                  {results.grammar.map((g) => {
                    const loc = localizeGrammarLesson(g, lang);
                    const isActive = activeKey === `g:${g.id}`;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          onOpenGrammarUnit(g.unitId);
                          onClose();
                        }}
                        className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#EFE6D4] dark:bg-slate-800 ring-1 ring-[#C83E2B]/50'
                            : 'hover:bg-[#F3ECE0] dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-stone-900 dark:text-white truncate">
                            {loc.title}
                          </div>
                          <div className="text-[11px] font-jp text-stone-500 truncate">
                            {g.patternFormula}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-[#C83E2B] dark:text-rose-400 shrink-0">
                          {g.level}
                        </span>
                      </button>
                    );
                  })}
                  {!results.isDefaultPreview && results.grammarTotal > results.grammar.length && (
                    <button
                      type="button"
                      onClick={() => setGrammarLimit((n) => n + 10)}
                      className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline px-2 py-1 cursor-pointer"
                    >
                      {t3(
                        lang,
                        `Show more grammar (${results.grammarTotal - results.grammar.length} more)`,
                        `문법 결과 더 보기 (${results.grammarTotal - results.grammar.length}건 남음)`,
                        `Mehr Grammatik anzeigen (${results.grammarTotal - results.grammar.length} weitere)`
                      )}
                    </button>
                  )}
                </div>
              )}

              {results.readings.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#C83E2B]" />
                    <span>
                      {t3(lang, 'Reading Academy', '읽기 아카데미', 'Lese-Akademie')} (
                      {formatCount(results.readings.length, results.readingsTotal)})
                    </span>
                  </div>
                  {results.readings.map((r) => {
                    const loc = localizeReadingPassageMeta(r, lang);
                    const isActive = activeKey === `r:${r.id}`;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          onOpenReading(r.id);
                          onClose();
                        }}
                        className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#EFE6D4] dark:bg-slate-800 ring-1 ring-[#C83E2B]/50'
                            : 'hover:bg-[#F3ECE0] dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-stone-900 dark:text-white truncate">
                            {loc.title}
                          </div>
                          <div className="text-[11px] font-jp text-stone-500 truncate">
                            {r.japaneseTitle}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-[#C83E2B] dark:text-rose-400 shrink-0">
                          {r.level}
                        </span>
                      </button>
                    );
                  })}
                  {!results.isDefaultPreview && results.readingsTotal > results.readings.length && (
                    <button
                      type="button"
                      onClick={() => setReadingLimit((n) => n + 10)}
                      className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline px-2 py-1 cursor-pointer"
                    >
                      {t3(
                        lang,
                        `Show more readings (${results.readingsTotal - results.readings.length} more)`,
                        `독해 결과 더 보기 (${results.readingsTotal - results.readings.length}건 남음)`,
                        `Mehr Lesetexte anzeigen (${results.readingsTotal - results.readings.length} weitere)`
                      )}
                    </button>
                  )}
                </div>
              )}

              {results.sentences.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#C83E2B]" />
                    <span>
                      {t3(lang, 'Core Sentences', '핵심 문장', 'Kernsätze')} (
                      {formatCount(results.sentences.length, results.sentencesTotal)})
                    </span>
                  </div>
                  {results.sentences.map((s) => {
                    const isActive = activeKey === `s:${s.id}`;
                    const primaryTr = getSentenceTranslation(s, lang);
                    const compTr = comparisonLang
                      ? getSentenceTranslation(s, comparisonLang)
                      : null;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onOpenSentenceInLibrary(s.unitId, s.level, s.id);
                          onClose();
                        }}
                        className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#EFE6D4] dark:bg-slate-800 ring-1 ring-[#C83E2B]/50'
                            : 'hover:bg-[#F3ECE0] dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-jp font-semibold text-stone-900 dark:text-white truncate">
                            {s.japanese}
                          </div>
                          <div className="text-[11px] text-stone-500 truncate">
                            {primaryTr}
                            {compTr && compTr !== primaryTr ? ` · ${compTr}` : ''}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-stone-500 shrink-0">
                          {s.level}
                        </span>
                      </button>
                    );
                  })}
                  {!results.isDefaultPreview && results.sentencesTotal > results.sentences.length && (
                    <button
                      type="button"
                      onClick={() => setSentenceLimit((n) => n + 12)}
                      className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline px-2 py-1 cursor-pointer"
                    >
                      {t3(
                        lang,
                        `Show more sentences (${results.sentencesTotal - results.sentences.length} more)`,
                        `문장 결과 더 보기 (${results.sentencesTotal - results.sentences.length}건 남음)`,
                        `Mehr Sätze anzeigen (${results.sentencesTotal - results.sentences.length} weitere)`
                      )}
                    </button>
                  )}
                </div>
              )}

              {results.personal.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                    <NotebookText className="w-3.5 h-3.5 text-[#C83E2B]" />
                    <span>
                      {t3(lang, 'Personal Texts', '개인 텍스트', 'Eigene Texte')} (
                      {formatCount(results.personal.length, results.personalTotal)})
                    </span>
                  </div>
                  {results.personal.map((p) => {
                    const isActive = activeKey === `p:${p.id}`;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onOpenPersonalText?.(p.id);
                          onClose();
                        }}
                        className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#EFE6D4] dark:bg-slate-800 ring-1 ring-[#C83E2B]/50'
                            : 'hover:bg-[#F3ECE0] dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-stone-900 dark:text-white truncate">
                            {p.title}
                          </div>
                          <div className="text-[11px] font-jp text-stone-500 truncate">
                            {p.rawText.slice(0, 80)}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono-tabular text-stone-500 shrink-0">
                          {p.createdDate || t3(lang, 'Personal', '개인', 'Eigen')}
                        </span>
                      </button>
                    );
                  })}
                  {!results.isDefaultPreview && results.personalTotal > results.personal.length && (
                    <button
                      type="button"
                      onClick={() => setPersonalLimit((n) => n + 10)}
                      className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline px-2 py-1 cursor-pointer"
                    >
                      {t3(
                        lang,
                        `Show more personal texts (${results.personalTotal - results.personal.length} more)`,
                        `개인 텍스트 더 보기 (${results.personalTotal - results.personal.length}건 남음)`,
                        `Mehr eigene Texte anzeigen (${results.personalTotal - results.personal.length} weitere)`
                      )}
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
