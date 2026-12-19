import React, { useMemo, useState } from 'react';
import { Bookmark, Play, Search, Volume2, X } from 'lucide-react';
import { CURATED_CONFUSION_GROUPS } from '../data/curriculum';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  SMALL_KANA,
  SUPPLEMENTARY_KANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import type { JapaneseFontStyle, KanaIdentity } from '../domain/types';
import { useApp } from '../context/AppContext';
import { pickLocalized, t, tr } from '../i18n';

type ChartTab =
  | 'hiragana'
  | 'katakana'
  | 'compare'
  | 'modified'
  | 'yoon'
  | 'small'
  | 'extended'
  | 'confusions'
  | 'historical';

type StateFilter = 'all' | 'bookmarked' | 'recalled' | 'unseen';

const FONT_CLASS: Record<JapaneseFontStyle, string> = {
  sans: 'font-jp-sans',
  serif: 'font-jp-serif',
  brush: 'font-jp-brush',
};

const GOJUON_ROWS: { row: string; slots: (string | null)[] }[] = [
  { row: 'a', slots: ['a', 'i', 'u', 'e', 'o'] },
  { row: 'ka', slots: ['ka', 'ki', 'ku', 'ke', 'ko'] },
  { row: 'sa', slots: ['sa', 'shi', 'su', 'se', 'so'] },
  { row: 'ta', slots: ['ta', 'chi', 'tsu', 'te', 'to'] },
  { row: 'na', slots: ['na', 'ni', 'nu', 'ne', 'no'] },
  { row: 'ha', slots: ['ha', 'hi', 'fu', 'he', 'ho'] },
  { row: 'ma', slots: ['ma', 'mi', 'mu', 'me', 'mo'] },
  { row: 'ya', slots: ['ya', null, 'yu', null, 'yo'] },
  { row: 'ra', slots: ['ra', 'ri', 'ru', 're', 'ro'] },
  { row: 'wa', slots: ['wa', null, null, null, 'wo'] },
  { row: 'n', slots: ['n', null, null, null, null] },
];

export const ChartsView: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const {
    state,
    openCharacterModal,
    playAudio,
    startAdaptiveSession,
    dismissConfusion,
  } = useApp();

  const locale = state.settings.locale;
  const [tab, setTab] = useState<ChartTab>('hiragana');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StateFilter>('all');
  const [font, setFont] = useState<JapaneseFontStyle>('sans');

  const recalledIds = useMemo(() => {
    const s = new Set<string>();
    for (const tg of Object.values(state.targets)) {
      if (tg.skill !== 'handwriting' && tg.independentCorrectCount >= 1) s.add(tg.kanaId);
    }
    return s;
  }, [state.targets]);

  const seenIds = useMemo(() => {
    const s = new Set<string>();
    for (const tg of Object.values(state.targets)) {
      if (tg.skill !== 'handwriting') s.add(tg.kanaId);
    }
    return s;
  }, [state.targets]);

  const matchesFilters = (k: KanaIdentity) => {
    const q = search.trim().toLowerCase();
    if (q) {
      const hit =
        k.char.includes(q) ||
        k.romaji.toLowerCase().includes(q) ||
        k.aliases.some((a) => a.toLowerCase().includes(q)) ||
        (locale === 'ko' && state.settings.showHangulCues && k.hangulCue.includes(q));
      if (!hit) return false;
    }
    if (filter === 'bookmarked') return state.bookmarks.includes(k.id);
    if (filter === 'recalled') return recalledIds.has(k.id);
    if (filter === 'unseen') return !seenIds.has(k.id);
    return true;
  };

  const renderTile = (k: KanaIdentity) => {
    const isRecalled = recalledIds.has(k.id);
    const isBookmarked = state.bookmarks.includes(k.id);
    const dimmed = !matchesFilters(k);
    return (
      <button
        key={k.id}
        type="button"
        onClick={() => openCharacterModal(k.id)}
        className={`relative flex flex-col items-center justify-center rounded-xl border p-2.5 text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] dark:focus-visible:ring-[#6EA3F2] ${
          dimmed
            ? 'border-slate-200/70 bg-slate-50 opacity-30 dark:border-slate-800 dark:bg-[#131924]'
            : isRecalled
              ? 'border-[#1F7A54]/30 bg-[#ECFDF5]/80 hover:-translate-y-0.5 hover:border-[#1F7A54] hover:shadow-xs dark:border-[#4FD19B]/30 dark:bg-[#4FD19B]/10 dark:hover:border-[#4FD19B]'
              : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-[#254E8A]/45 hover:bg-[#EFF5FF]/60 hover:shadow-xs dark:border-slate-800 dark:bg-[#131924] dark:hover:border-[#6EA3F2]/50 dark:hover:bg-[#6EA3F2]/10'
        }`}
      >
        {isBookmarked && (
          <Bookmark
            className="absolute right-1.5 top-1.5 h-3 w-3 text-[#D14334] dark:text-[#F27B6D]"
            fill="currentColor"
          />
        )}
        <span lang="ja" className={`text-2xl text-slate-900 sm:text-3xl dark:text-slate-50 ${FONT_CLASS[font]}`}>
          {k.char}
        </span>
        <span className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{k.romaji}</span>
        {locale === 'ko' && state.settings.showHangulCues && (
          <span className="text-[10px] text-slate-400 dark:text-slate-500">{k.hangulCue}</span>
        )}
      </button>
    );
  };

  const renderGojuonGrid = (prefix: 'hira' | 'kata') => (
    <div className="space-y-2">
      <div className="grid grid-cols-5 gap-2 text-center font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
        {['a', 'i', 'u', 'e', 'o'].map((v) => (
          <div key={v}>{v}</div>
        ))}
      </div>
      {GOJUON_ROWS.map((r) => (
        <div key={r.row} className="grid grid-cols-5 gap-2">
          {r.slots.map((slot, idx) => {
            if (!slot) {
              return <div key={`${r.row}-empty-${idx}`} aria-hidden="true" className="rounded-xl bg-transparent" />;
            }
            const item = KANA_BY_ID[`${prefix}:${slot}`];
            return item ? renderTile(item) : <div key={`${r.row}-${slot}`} />;
          })}
        </div>
      ))}
    </div>
  );

  const observedConfusions = Object.values(state.confusions)
    .filter((c) => !c.dismissed && c.errorCount > 0)
    .sort((a, b) => b.errorCount - a.errorCount);

  return (
    <div className={embedded ? 'space-y-5' : 'mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8'}>
      {!embedded && (
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
          {t(locale, 'charts.title')}
        </h1>
      )}

      {/* Category Tabs */}
      <div className="scrollbar-none flex flex-nowrap gap-1.5 overflow-x-auto border-b border-slate-200 pb-2.5 sm:flex-wrap sm:pb-3 dark:border-slate-800">
        {(
          [
            { id: 'hiragana', key: 'charts.tab.hiragana' },
            { id: 'katakana', key: 'charts.tab.katakana' },
            { id: 'compare', key: 'charts.tab.compare' },
            { id: 'modified', key: 'charts.tab.modified' },
            { id: 'yoon', key: 'charts.tab.yoon' },
            { id: 'small', key: 'charts.tab.small' },
            { id: 'extended', key: 'charts.tab.extended' },
            { id: 'confusions', key: 'charts.tab.confusions' },
            { id: 'historical', key: 'charts.tab.historical' },
          ] as { id: ChartTab; key: Parameters<typeof t>[1] }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              tab === item.id
                ? 'bg-[#6D28D9] text-white dark:bg-[#A78BFA] dark:text-[#0B0F17]'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50'
            }`}
          >
            {t(locale, item.key)}
          </button>
        ))}
      </div>

      {/* Search, Learning State Filter & Multi-Font Switcher */}
      <div className="app-card flex flex-wrap items-center justify-between gap-3 p-3.5">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t(locale, 'charts.searchPlaceholder')}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2] dark:focus:bg-[#131924]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'bookmarked', 'recalled', 'unseen'] as StateFilter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                filter === f
                  ? 'bg-[#6D28D9] text-white dark:bg-[#A78BFA] dark:text-[#0B0F17]'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {t(locale, `charts.filter.${f}`)}
            </button>
          ))}
        </div>

        <div className="grid w-full grid-cols-3 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 sm:inline-flex sm:w-auto dark:border-slate-700/80 dark:bg-[#1A2232]">
          {(
            [
              { id: 'sans', short: tr(locale, 'Sans', '고딕', 'Sans') },
              { id: 'serif', short: tr(locale, 'Mincho', '명조', 'Mincho') },
              { id: 'brush', short: tr(locale, 'Brush', '손글씨', 'Pinsel') },
            ] as { id: JapaneseFontStyle; short: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFont(f.id)}
              className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-center text-xs font-medium transition-colors sm:px-2.5 sm:py-1 ${
                font === f.id
                  ? 'bg-white text-[#6D28D9] shadow-xs dark:bg-[#131924] dark:text-[#C4B5FD]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
              }`}
            >
              <span className="sm:hidden">{f.short}</span>
              <span className="hidden sm:inline">{t(locale, `charts.font.${f.id}`)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CHART CONTENT */}
      {tab === 'hiragana' && renderGojuonGrid('hira')}
      {tab === 'katakana' && renderGojuonGrid('kata')}

      {tab === 'compare' && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
          {BASIC_HIRAGANA.map((h) => {
            const k = h.counterpartId ? KANA_BY_ID[h.counterpartId] : null;
            if (!k) return null;
            const dimmed = !matchesFilters(h) && !matchesFilters(k);
            return (
              <div
                key={h.id}
                className={`flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-[#131924] ${
                  dimmed ? 'opacity-30' : ''
                }`}
              >
                <button
                  type="button"
                  lang="ja"
                  onClick={() => openCharacterModal(h.id)}
                  className={`text-2xl text-slate-900 transition-colors hover:text-[#254E8A] dark:text-slate-50 dark:hover:text-[#6EA3F2] ${FONT_CLASS[font]}`}
                >
                  {h.char}
                </button>
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500">{h.romaji}</span>
                <button
                  type="button"
                  lang="ja"
                  onClick={() => openCharacterModal(k.id)}
                  className={`text-2xl text-slate-900 transition-colors hover:text-[#254E8A] dark:text-slate-50 dark:hover:text-[#6EA3F2] ${FONT_CLASS[font]}`}
                >
                  {k.char}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'modified' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                'Hiragana Dakuten & Handakuten (25)',
                '히라가나 탁음·반탁음 (25)',
                'Hiragana Dakuten & Handakuten (25)'
              )}
            </h2>
            <div className="grid grid-cols-5 gap-2">{MODIFIED_HIRAGANA.map(renderTile)}</div>
          </div>
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                'Katakana Dakuten & Handakuten (25)',
                '가타카나 탁음·반탁음 (25)',
                'Katakana Dakuten & Handakuten (25)'
              )}
            </h2>
            <div className="grid grid-cols-5 gap-2">{MODIFIED_KATAKANA.map(renderTile)}</div>
          </div>
        </div>
      )}

      {tab === 'yoon' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                'Hiragana Yōon (33)',
                '히라가나 요음 (33)',
                'Hiragana Yōon (33)'
              )}
            </h2>
            <div className="grid grid-cols-3 gap-2">{YOON_HIRAGANA.map(renderTile)}</div>
          </div>
          <div className="space-y-3">
            <h2 className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-50">
              {tr(
                locale,
                'Katakana Yōon (33)',
                '가타카나 요음 (33)',
                'Katakana Yōon (33)'
              )}
            </h2>
            <div className="grid grid-cols-3 gap-2">{YOON_KATAKANA.map(renderTile)}</div>
          </div>
        </div>
      )}

      {tab === 'small' && (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7">
          {SMALL_KANA.map(renderTile)}
        </div>
      )}

      {tab === 'extended' && (
        <div className="space-y-6">
          {(
            [
              {
                cat: 'extended_katakana_essential',
                title: {
                  en: 'Tier 1: Everyday Loanwords (14)',
                  ko: '1단계: 실생활 필수 확장 가타카나 (14)',
                  de: 'Stufe 1: Alltags-Lehnwörter (14)',
                },
              },
              {
                cat: 'extended_katakana_common',
                title: {
                  en: 'Tier 2: Common Modern Loanwords (10)',
                  ko: '2단계: 자주 쓰이는 확장 가타카나 (10)',
                  de: 'Stufe 2: Häufige moderne Lehnwörter (10)',
                },
              },
              {
                cat: 'extended_katakana_specialized',
                title: {
                  en: 'Tier 3: Specialized Transcriptions (4)',
                  ko: '3단계: 전문·특수 외래어 표기 (4)',
                  de: 'Stufe 3: Spezielle Umschriften (4)',
                },
              },
            ] as const
          ).map((group) => {
            const list = EXTENDED_KATAKANA.filter((k) => k.category === group.cat);
            return (
              <div key={group.cat} className="space-y-2.5">
                <h2 className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-50">
                  {pickLocalized(locale, group.title)}
                </h2>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
                  {list.map(renderTile)}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'confusions' && (
        <div className="space-y-6">
          {observedConfusions.length > 0 && (
            <div className="space-y-3 rounded-2xl border border-[#D14334]/25 bg-[#FEF2F2]/70 p-5 dark:border-[#F27B6D]/25 dark:bg-[#F27B6D]/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-sans text-base font-bold text-[#D14334] dark:text-[#F27B6D]">
                  {tr(locale, 'Your Observed Confusions', '나의 혼동 기록', 'Deine beobachteten Verwechslungen')}
                </h2>
                <button
                  type="button"
                  onClick={() => void startAdaptiveSession({ purpose: 'weakness' })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#D14334] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B63527] dark:bg-[#F27B6D] dark:text-[#0B0F17]"
                >
                  <Play className="h-3.5 w-3.5" />
                  {tr(locale, 'Drill Pairs', '혼동 쌍 훈련', 'Paare üben')}
                </button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {observedConfusions.map((c) => {
                  const a = KANA_BY_ID[c.expectedId];
                  const b = KANA_BY_ID[c.chosenId];
                  if (!a || !b) return null;
                  return (
                    <div
                      key={c.pairKey}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-[#131924]"
                    >
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openCharacterModal(a.id)}
                          className="text-center"
                        >
                          <span lang="ja" className={`block text-2xl text-slate-900 dark:text-slate-50 ${FONT_CLASS[font]}`}>{a.char}</span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{a.romaji}</span>
                        </button>
                        <span className="text-xs text-slate-400 dark:text-slate-500">vs</span>
                        <button
                          type="button"
                          onClick={() => openCharacterModal(b.id)}
                          className="text-center"
                        >
                          <span lang="ja" className={`block text-2xl text-slate-900 dark:text-slate-50 ${FONT_CLASS[font]}`}>{b.char}</span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{b.romaji}</span>
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-xs tabular-nums">
                        <span className="font-semibold text-[#D14334] dark:text-[#F27B6D]">
                          {c.errorCount}×
                        </span>
                        <button
                          type="button"
                          onClick={() => void dismissConfusion(c.pairKey)}
                          aria-label="Dismiss confusion"
                          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {CURATED_CONFUSION_GROUPS.map((group) => (
              <article
                key={group.id}
                className="app-card flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                      {pickLocalized(locale, group.title)}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        void startAdaptiveSession({
                          purpose: 'weakness',
                          title: group.title,
                          customKanaIds: group.memberIds,
                          maxItems: Math.max(6, group.memberIds.length * 2),
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-xl bg-[#EFF5FF] px-3 py-1.5 text-xs font-semibold text-[#254E8A] transition-colors hover:bg-[#254E8A] hover:text-white dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2] dark:hover:text-[#0B0F17]"
                    >
                      <Play className="h-3 w-3" />
                      {t(locale, 'common.practice')}
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.memberIds.map((id) => {
                      const k = KANA_BY_ID[id];
                      if (!k) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => openCharacterModal(k.id)}
                          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                        >
                          <span lang="ja" className={`text-2xl text-slate-900 dark:text-slate-50 ${FONT_CLASS[font]}`}>
                            {k.char}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {k.romaji}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickLocalized(locale, group.distinctionTip)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'historical' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPLEMENTARY_KANA.map((k) => (
              <div
                key={k.id}
                className="app-card p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span lang="ja" className={`text-3xl text-slate-900 dark:text-slate-50 ${FONT_CLASS[font]}`}>
                      {k.char}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
                      {k.romaji}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => playAudio(k.char)}
                    aria-label={`Play ${k.char}`}
                    className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:text-slate-400 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickLocalized(locale, k.pronunciationNote)}
                </p>
              </div>
          ))}
        </div>
      )}
    </div>
  );
};
