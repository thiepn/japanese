import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  Copy,
  History,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  buildCompanionQueryUrl,
  getCompanionLinkProps,
} from '../data/ecosystem';
import type { CompanionAppId, HubCaptureTarget } from '../domain/types';
import { toLocalDateKey } from '../engine/fsrsEngine';
import { selectDailySpotlight } from '../engine/hubWorkspace';
import { useApp } from '../context/AppContext';
import { t, tr } from '../i18n';
import { SectionKanjiTag } from './JapaneseAccents';

function navigateToCompanionUrl(url: string, openMode: 'same_tab' | 'new_tab') {
  if (url.startsWith('/?module=')) return window.japaneseNavigate(url);
  if (openMode === 'new_tab') {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else {
    window.location.assign(url);
  }
}

const STARTER_QUERIES: { query: string; hintEn: string; hintKo: string; hintDe: string }[] = [
  { query: 'あめ', hintEn: 'rain', hintKo: '비', hintDe: 'Regen' },
  { query: '食べる', hintEn: 'to eat', hintKo: '먹다', hintDe: 'essen' },
  { query: 'ありがとう', hintEn: 'thank you', hintKo: '고마워', hintDe: 'Danke' },
];

/**
 * Widget 1: Quick Kotoba & Bunshō Lookup Bar with Deduplicated Recent History
 */
export const HubQuickLookupCard: React.FC = () => {
  const {
    state,
    recordHubLookup,
    removeHubLookup,
    clearHubLookups,
    addHubCaptureItem,
    logCompanionLaunch,
  } = useApp();

  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);
  const recentLookups = state.hubWorkspace.recentLookups;

  const [query, setQuery] = useState('');
  const [savedLookupId, setSavedLookupId] = useState<string | null>(null);

  const trimmed = query.trim();
  const kotobaUrl = trimmed ? buildCompanionQueryUrl('kotoba', trimmed, config) : '#';
  const bunshouUrl = trimmed ? buildCompanionQueryUrl('bunshou', trimmed, config) : '#';

  const triggerLookup = async (term: string, target: CompanionAppId, navigate = true) => {
    const clean = term.trim();
    if (!clean) return;
    await recordHubLookup(clean, target);
    void logCompanionLaunch(target, target === 'kotoba' ? 'dictionary' : 'sentences');
    if (navigate) {
      const url = buildCompanionQueryUrl(target, clean, config);
      navigateToCompanionUrl(url, config.openMode);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && trimmed) {
      e.preventDefault();
      const target: CompanionAppId = e.shiftKey ? 'bunshou' : 'kotoba';
      void triggerLookup(trimmed, target, true);
    }
  };

  const handleSaveHistoryToInbox = async (id: string, term: string, target: CompanionAppId) => {
    await addHubCaptureItem(term, target);
    setSavedLookupId(id);
    window.setTimeout(() => {
      setSavedLookupId((cur) => (cur === id ? null : cur));
    }, 1800);
  };

  return (
    <section
      aria-labelledby="hub-quick-lookup-heading"
      className="app-card flex h-full flex-col justify-between p-5"
    >
      <div>
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2
            id="hub-quick-lookup-heading"
            className="font-display text-base font-bold text-slate-900 dark:text-slate-50"
          >
            {t(locale, 'hub.widget.quickLookup')}
            <SectionKanjiTag kanji="辞書" />
          </h2>
        </div>

        {/* Search Input + Direct Action Buttons */}
        <div className="mt-4 space-y-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              lang="ja"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={tr(
                locale,
                'Japanese, kana, romaji, or meaning…',
                '일본어, 가나, 로마자 또는 뜻…',
                'Japanisch, Kana, Rōmaji oder Bedeutung…'
              )}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t(locale, 'common.clear')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {trimmed ? (
              <>
                <a
                  href={kotobaUrl}
                  {...linkProps}
                  onClick={() => void triggerLookup(trimmed, 'kotoba', false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#D14334] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B63527] whitespace-nowrap dark:bg-[#F27B6D] dark:text-[#0B0F17] dark:hover:bg-[#F59185]"
                >
                  <span>{tr(locale, 'Search Kotoba', 'Kotoba 검색', 'Kotoba')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
                <a
                  href={bunshouUrl}
                  {...linkProps}
                  onClick={() => void triggerLookup(trimmed, 'bunshou', false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1F7A54] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#186344] whitespace-nowrap dark:bg-[#4FD19B] dark:text-[#0B0F17] dark:hover:bg-[#6ADBAE]"
                >
                  <span>{tr(locale, 'Search Bunshō', 'Bunshō 검색', 'Bunshō')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-400 cursor-not-allowed whitespace-nowrap dark:bg-[#1A2232] dark:text-slate-500"
                >
                  <span>{tr(locale, 'Search Kotoba', 'Kotoba 검색', 'Kotoba')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-400 cursor-not-allowed whitespace-nowrap dark:bg-[#1A2232] dark:text-slate-500"
                >
                  <span>{tr(locale, 'Search Bunshō', 'Bunshō 검색', 'Bunshō')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Recent Lookups History */}
      <div className="mt-4 border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
            <History className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            {tr(locale, 'Recent', '최근 기록', 'Zuletzt')}
            {recentLookups.length > 0 && (
              <span className="font-mono text-[11px] font-normal text-slate-400 tabular-nums dark:text-slate-500">
                · {recentLookups.length}
              </span>
            )}
          </span>
          {recentLookups.length > 0 && (
            <button
              type="button"
              onClick={() => void clearHubLookups()}
              className="text-[11px] font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              {t(locale, 'common.clear')}
            </button>
          )}
        </div>

        {recentLookups.length === 0 ? (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {STARTER_QUERIES.map((sample) => (
              <button
                key={sample.query}
                type="button"
                onClick={() => setQuery(sample.query)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-2.5 py-1.5 text-xs text-slate-700 transition-colors hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
              >
                <span lang="ja" className="font-jp-sans font-semibold">
                  {sample.query}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {tr(locale, sample.hintEn, sample.hintKo, sample.hintDe)}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <ul className="mt-2 max-h-40 divide-y divide-slate-100 overflow-y-auto pr-0.5 dark:divide-slate-800">
            {recentLookups.slice(0, 8).map((entry) => {
              const entryUrl = buildCompanionQueryUrl(entry.target, entry.query, config);
              const isSaved = savedLookupId === entry.id;
              return (
                <li key={entry.id} className="flex items-center justify-between gap-2 py-1.5 text-xs">
                  <a
                    href={entryUrl}
                    {...linkProps}
                    onClick={() => void triggerLookup(entry.query, entry.target, false)}
                    className="group flex min-w-0 flex-1 items-baseline gap-2 text-slate-800 hover:text-[#254E8A] dark:text-slate-100 dark:hover:text-[#6EA3F2]"
                  >
                    <span lang="ja" className="truncate font-medium">
                      {entry.query}
                    </span>
                    <span
                      className={`shrink-0 text-[11px] font-semibold ${
                        entry.target === 'kotoba'
                          ? 'text-[#D14334] dark:text-[#F27B6D]'
                          : 'text-[#1F7A54] dark:text-[#4FD19B]'
                      }`}
                    >
                      {entry.target === 'kotoba' ? 'Kotoba' : 'Bunshō'}
                    </span>
                  </a>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleSaveHistoryToInbox(entry.id, entry.query, entry.target)}
                      title={tr(locale, 'Save to Inbox', '보관함에 저장', 'Merken')}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-[#1A2232] dark:hover:text-slate-200"
                    >
                      {isSaved ? (
                        <Check className="h-3.5 w-3.5 text-[#1F7A54] dark:text-[#4FD19B]" />
                      ) : (
                        <BookmarkPlus className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void removeHubLookup(entry.id)}
                      aria-label={tr(locale, 'Remove lookup', '기록 삭제', 'Eintrag entfernen')}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-[#D14334] dark:text-slate-500 dark:hover:bg-[#1A2232] dark:hover:text-[#F27B6D]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

/**
 * Widget 2: Look-Up-Later Capture Inbox & Persistent Japanese Scratchpad
 */
export const HubCaptureInboxCard: React.FC = () => {
  const {
    state,
    addHubCaptureItem,
    toggleHubCaptureDone,
    removeHubCaptureItem,
    clearCompletedHubCaptures,
    updateHubScratchpad,
    recordHubLookup,
    logCompanionLaunch,
  } = useApp();

  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);
  const captureItems = state.hubWorkspace.captureItems;

  const [tab, setTab] = useState<'inbox' | 'scratchpad'>('inbox');
  const [filter, setFilter] = useState<'active' | 'done'>('active');
  const [draftText, setDraftText] = useState('');
  const [draftTarget, setDraftTarget] = useState<HubCaptureTarget>('kotoba');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scratchpad local buffer with debounced IndexedDB persistence
  const [padText, setPadText] = useState(state.hubWorkspace.scratchpad);
  const [padSavedHint, setPadSavedHint] = useState(false);
  const padRef = useRef<HTMLTextAreaElement | null>(null);
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    setPadText(state.hubWorkspace.scratchpad);
  }, [state.hubWorkspace.scratchpad]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, []);

  const activeItems = useMemo(() => captureItems.filter((i) => !i.done), [captureItems]);
  const doneItems = useMemo(() => captureItems.filter((i) => i.done), [captureItems]);
  const visibleItems = filter === 'active' ? activeItems : doneItems;

  const handleAddCapture = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = draftText.trim();
    if (!clean) return;
    await addHubCaptureItem(clean, draftTarget);
    setDraftText('');
    setFilter('active');
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1500);
    } catch {
      // clipboard blocked in sandbox
    }
  };

  const handlePadChange = (nextValue: string) => {
    setPadText(nextValue);
    setPadSavedHint(false);
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      void updateHubScratchpad(nextValue).then(() => setPadSavedHint(true));
    }, 450);
  };

  const handlePadBlur = () => {
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    if (padText !== state.hubWorkspace.scratchpad) {
      void updateHubScratchpad(padText).then(() => setPadSavedHint(true));
    }
  };

  const getPadQueryTerm = (): string => {
    const el = padRef.current;
    if (el && el.selectionStart !== el.selectionEnd) {
      const selected = padText.slice(el.selectionStart, el.selectionEnd).trim();
      if (selected) return selected;
    }
    const firstLine = padText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line.length > 0);
    return firstLine ?? '';
  };

  const padQueryTerm = getPadQueryTerm();

  return (
    <section
      aria-labelledby="hub-inbox-heading"
      className="app-card flex h-full flex-col justify-between p-5"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2
            id="hub-inbox-heading"
            className="font-display text-base font-bold text-slate-900 dark:text-slate-50"
          >
            {tab === 'inbox'
              ? tr(locale, 'Inbox', '보관함', 'Merkliste')
              : tr(locale, 'Notes', '메모장', 'Notizen')}
            <SectionKanjiTag kanji={tab === 'inbox' ? 'メモ' : '帳'} />
          </h2>

          <div className="inline-flex items-center gap-0.5 rounded-xl bg-slate-100 p-1 dark:bg-[#1A2232]">
            <button
              type="button"
              onClick={() => setTab('inbox')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap tabular-nums ${
                tab === 'inbox'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-[#131924] dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {tr(locale, 'Inbox', '목록', 'Liste')} ({activeItems.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('scratchpad')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                tab === 'scratchpad'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-[#131924] dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {tr(locale, 'Notes', '메모장', 'Notizen')}
            </button>
          </div>
        </div>

        {tab === 'inbox' ? (
          <div className="mt-4 space-y-3">
            {/* Capture Form */}
            <form onSubmit={(e) => void handleAddCapture(e)} className="flex flex-wrap gap-2">
              <input
                type="text"
                lang="ja"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder={tr(
                  locale,
                  'Word, kanji, or phrase…',
                  '단어·문장·표현 입력…',
                  'Wort, Kanji oder Ausdruck…'
                )}
                className="min-w-[160px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2]"
              />
              <select
                value={draftTarget}
                onChange={(e) => setDraftTarget(e.target.value as HubCaptureTarget)}
                aria-label={tr(locale, 'Target app', '대상 앱', 'Ziel-App')}
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 focus:border-[#254E8A] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200"
              >
                <option value="kotoba">Kotoba</option>
                <option value="bunshou">Bunshō</option>
                <option value="general">{tr(locale, 'Note', '메모', 'Notiz')}</option>
              </select>
              <button
                type="submit"
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-1 rounded-xl bg-[#254E8A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] disabled:opacity-40 whitespace-nowrap shrink-0 dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{tr(locale, 'Add', '추가', 'Merken')}</span>
              </button>
            </form>

            {/* Filter & Clear Controls */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-3 tabular-nums">
                <button
                  type="button"
                  onClick={() => setFilter('active')}
                  className={`font-semibold transition-colors ${
                    filter === 'active'
                      ? 'text-slate-900 underline underline-offset-4 dark:text-slate-50'
                      : 'text-slate-400 hover:text-slate-700 dark:text-slate-500'
                  }`}
                >
                  {tr(locale, 'Active', '미확인', 'Offen')} ({activeItems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('done')}
                  className={`font-semibold transition-colors ${
                    filter === 'done'
                      ? 'text-slate-900 underline underline-offset-4 dark:text-slate-50'
                      : 'text-slate-400 hover:text-slate-700 dark:text-slate-500'
                  }`}
                >
                  {tr(locale, 'Done', '완료', 'Erledigt')} ({doneItems.length})
                </button>
              </div>
              {doneItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => void clearCompletedHubCaptures()}
                  className="text-[11px] font-medium text-slate-500 hover:text-[#D14334] dark:text-slate-400 dark:hover:text-[#F27B6D]"
                >
                  {tr(locale, 'Clear done', '완료 비우기', 'Erledigte löschen')}
                </button>
              )}
            </div>

            {/* Capture List */}
            {visibleItems.length === 0 ? (
              <p className="py-5 text-center text-xs text-slate-400 dark:text-slate-500">
                {filter === 'active'
                  ? tr(locale, 'Inbox is empty.', '비어 있습니다.', 'Keine Einträge.')
                  : tr(locale, 'No completed items.', '완료된 항목 없음.', 'Keine erledigten Einträge.')}
              </p>
            ) : (
              <ul className="max-h-48 divide-y divide-slate-100 overflow-y-auto pr-0.5 dark:divide-slate-800">
                {visibleItems.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => void toggleHubCaptureDone(item.id)}
                        aria-label={tr(locale, 'Toggle done', '완료 표시 전환', 'Status umschalten')}
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          item.done
                            ? 'border-[#1F7A54] bg-[#1F7A54] text-white dark:border-[#4FD19B] dark:bg-[#4FD19B] dark:text-[#0B0F17]'
                            : 'border-slate-300 bg-white text-transparent hover:border-[#254E8A] dark:border-slate-600 dark:bg-[#1A2232]'
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </button>
                      <span
                        lang="ja"
                        className={`truncate text-sm ${
                          item.done
                            ? 'text-slate-400 line-through dark:text-slate-500'
                            : 'font-medium text-slate-900 dark:text-slate-50'
                        }`}
                      >
                        {item.text}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <a
                        href={buildCompanionQueryUrl('kotoba', item.text, config)}
                        {...linkProps}
                        onClick={() => {
                          void recordHubLookup(item.text, 'kotoba');
                          void logCompanionLaunch('kotoba', 'dictionary');
                        }}
                        title={tr(locale, 'Open in Kotoba', 'Kotoba에서 열기', 'In Kotoba öffnen')}
                        className="rounded-md px-1.5 py-0.5 font-jp-sans text-[11px] font-semibold text-[#D14334] hover:bg-[#FEF2F2] dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15"
                      >
                        言葉
                      </a>
                      <a
                        href={buildCompanionQueryUrl('bunshou', item.text, config)}
                        {...linkProps}
                        onClick={() => {
                          void recordHubLookup(item.text, 'bunshou');
                          void logCompanionLaunch('bunshou', 'sentences');
                        }}
                        title={tr(locale, 'Open in Bunshō', 'Bunshō에서 열기', 'In Bunshō öffnen')}
                        className="rounded-md px-1.5 py-0.5 font-jp-sans text-[11px] font-semibold text-[#1F7A54] hover:bg-[#ECFDF5] dark:text-[#4FD19B] dark:hover:bg-[#4FD19B]/15"
                      >
                        文章
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleCopy(item.id, item.text)}
                        aria-label={tr(locale, 'Copy text', '복사', 'Kopieren')}
                        className="rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200"
                      >
                        {copiedId === item.id ? (
                          <Check className="h-3.5 w-3.5 text-[#1F7A54] dark:text-[#4FD19B]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => void removeHubCaptureItem(item.id)}
                        aria-label={tr(locale, 'Delete item', '삭제', 'Löschen')}
                        className="rounded-lg p-1 text-slate-400 hover:text-[#D14334] dark:text-slate-500 dark:hover:text-[#F27B6D]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="mt-4 space-y-2.5">
            <textarea
              ref={padRef}
              lang="ja"
              rows={6}
              value={padText}
              onChange={(e) => handlePadChange(e.target.value)}
              onBlur={handlePadBlur}
              placeholder={tr(
                locale,
                'Write sentences or study notes…',
                '문장이나 학습 메모를 적어 두세요…',
                'Sätze oder Lernnotizen eingeben…'
              )}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">
                {padText.length} {tr(locale, 'chars', '자', 'Zeichen')}
                {padSavedHint ? ` · ${tr(locale, 'Saved', '저장됨', 'Gespeichert')}` : ''}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {padQueryTerm && (
                  <>
                    <a
                      href={buildCompanionQueryUrl('kotoba', padQueryTerm, config)}
                      {...linkProps}
                      onClick={() => {
                        void recordHubLookup(padQueryTerm, 'kotoba');
                        void logCompanionLaunch('kotoba', 'dictionary');
                      }}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#D14334] hover:underline dark:text-[#F27B6D]"
                    >
                      Kotoba
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={buildCompanionQueryUrl('bunshou', padQueryTerm, config)}
                      {...linkProps}
                      onClick={() => {
                        void recordHubLookup(padQueryTerm, 'bunshou');
                        void logCompanionLaunch('bunshou', 'sentences');
                      }}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#1F7A54] hover:underline dark:text-[#4FD19B]"
                    >
                      Bunshō
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <button
                  type="button"
                  disabled={!padText}
                  onClick={() => void handleCopy('scratchpad', padText)}
                  className="font-medium hover:text-slate-900 disabled:opacity-40 dark:hover:text-slate-100"
                >
                  {copiedId === 'scratchpad'
                    ? tr(locale, 'Copied', '복사됨', 'Kopiert')
                    : tr(locale, 'Copy', '복사', 'Kopieren')}
                </button>
                {padText && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        setPadText('');
                        void updateHubScratchpad('');
                      }}
                      className="font-medium hover:text-[#D14334] dark:hover:text-[#F27B6D]"
                    >
                      {t(locale, 'common.clear')}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/**
 * Widget 3: Daily Japanese Word & Kana Spotlight Card with Genkōyōshi Manuscript Squares
 */
export const HubDailySpotlightCard: React.FC = () => {
  const {
    state,
    playAudio,
    openCharacterModal,
    addHubCaptureItem,
    recordHubLookup,
    logCompanionLaunch,
  } = useApp();

  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);
  const todayKey = toLocalDateKey(new Date());

  const [shuffleOffset, setShuffleOffset] = useState(0);
  const [savedWordId, setSavedWordId] = useState<string | null>(null);

  const spotlight = useMemo(
    () => selectDailySpotlight(todayKey, shuffleOffset),
    [todayKey, shuffleOffset]
  );

  const { word, meaningDe, morae, clickableKana } = spotlight;
  const lookupTerm = word.conventional || word.kana;
  const primaryMeaning =
    locale === 'de' ? meaningDe : locale === 'ko' ? word.meaning.ko : word.meaning.en;
  const scriptLabel =
    word.scriptFocus === 'katakana'
      ? tr(locale, 'Katakana', '가타카나', 'Katakana')
      : word.scriptFocus === 'mixed'
        ? tr(locale, 'Mixed Script', '혼합 표기', 'Gemischt')
        : tr(locale, 'Hiragana', '히라가나', 'Hiragana');

  const handleSaveWord = async () => {
    const label = word.conventional ? `${word.conventional} (${word.kana})` : word.kana;
    await addHubCaptureItem(label, 'kotoba', primaryMeaning);
    setSavedWordId(word.id);
    window.setTimeout(() => {
      setSavedWordId((cur) => (cur === word.id ? null : cur));
    }, 1800);
  };

  return (
    <section
      aria-labelledby="hub-spotlight-heading"
      className="app-card flex h-full flex-col justify-between p-5"
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <h2
              id="hub-spotlight-heading"
              className="font-display text-base font-bold text-slate-900 dark:text-slate-50"
            >
              {t(locale, 'hub.widget.dailySpotlight')}
              <SectionKanjiTag kanji="一語" />
            </h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              <span>{scriptLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                {morae.length} {tr(locale, morae.length === 1 ? 'mora' : 'morae', '모라', morae.length === 1 ? 'Mora' : 'Moren')}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {shuffleOffset !== 0 && (
              <button
                type="button"
                onClick={() => setShuffleOffset(0)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900 whitespace-nowrap dark:border-slate-700 dark:text-slate-300 dark:hover:text-slate-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{tr(locale, 'Today', '오늘', 'Heute')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShuffleOffset((prev) => prev + 1)}
              className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-[#EFF5FF] hover:text-[#254E8A] whitespace-nowrap dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
            >
              <Shuffle className="h-3 w-3" />
              <span>{tr(locale, 'Next', '다른 단어', 'Nächstes')}</span>
            </button>
          </div>
        </div>

        {/* Main Word Specimen */}
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50/90 px-4 py-3.5 dark:bg-[#1A2232]/80">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span
                  lang="ja"
                  className="font-jp-sans text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
                >
                  {word.kana}
                </span>
                {word.conventional && word.conventional !== word.kana && (
                  <span
                    lang="ja"
                    className="font-jp-sans text-xl font-medium text-slate-500 dark:text-slate-400"
                  >
                    {word.conventional}
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {word.romaji}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  {primaryMeaning}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => playAudio(word.kana)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-[#254E8A] hover:text-[#254E8A] whitespace-nowrap dark:border-slate-700 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-[#6EA3F2] dark:hover:text-[#6EA3F2]"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>{t(locale, 'common.listen')}</span>
            </button>
          </div>

          {/* Interactive Kana Breakdown Tiles */}
          {clickableKana.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-0.5">
              {clickableKana.map((k) => (
                <button
                  key={k.kanaId}
                  type="button"
                  onClick={() => openCharacterModal(k.kanaId)}
                  className="group flex flex-col items-center gap-1 focus:outline-none"
                >
                  <span
                    lang="ja"
                    className="font-jp-sans flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl font-semibold text-slate-900 transition-all group-hover:-translate-y-0.5 group-hover:border-[#254E8A]/40 group-hover:bg-[#EFF5FF] group-hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:group-hover:border-[#6EA3F2]/40 dark:group-hover:bg-[#6EA3F2]/15 dark:group-hover:text-[#6EA3F2]"
                  >
                    {k.char}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 group-hover:text-[#254E8A] dark:text-slate-500 dark:group-hover:text-[#6EA3F2]">
                    {k.romaji}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Companion & Inbox Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={buildCompanionQueryUrl('kotoba', lookupTerm, config)}
            {...linkProps}
            onClick={() => {
              void recordHubLookup(lookupTerm, 'kotoba');
              void logCompanionLaunch('kotoba', 'dictionary');
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#D14334] transition-colors hover:bg-[#D14334] hover:text-white whitespace-nowrap dark:bg-[#F27B6D]/15 dark:text-[#F27B6D] dark:hover:bg-[#F27B6D] dark:hover:text-[#0B0F17]"
          >
            <span>Kotoba</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={buildCompanionQueryUrl('bunshou', lookupTerm, config)}
            {...linkProps}
            onClick={() => {
              void recordHubLookup(lookupTerm, 'bunshou');
              void logCompanionLaunch('bunshou', 'sentences');
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#1F7A54] transition-colors hover:bg-[#1F7A54] hover:text-white whitespace-nowrap dark:bg-[#4FD19B]/15 dark:text-[#4FD19B] dark:hover:bg-[#4FD19B] dark:hover:text-[#0B0F17]"
          >
            <span>Bunshō</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => void handleSaveWord()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 whitespace-nowrap dark:bg-[#1A2232] dark:text-slate-300 dark:hover:text-slate-100"
        >
          {savedWordId === word.id ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#1F7A54] dark:text-[#4FD19B]" />
              <span className="text-[#1F7A54] dark:text-[#4FD19B]">
                {tr(locale, 'Saved', '저장됨', 'Gemerkt')}
              </span>
            </>
          ) : (
            <>
              <BookmarkPlus className="h-3.5 w-3.5" />
              <span>{tr(locale, 'Save', '저장', 'Merken')}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
