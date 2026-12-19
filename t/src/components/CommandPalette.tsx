import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Compass,
  MessageSquareText,
  Search,
  Settings2,
  X,
} from 'lucide-react';
import {
  buildCompanionDeepLink,
  buildCompanionQueryUrl,
  buildCompanionResumeUrl,
  COMPANION_APPS,
  getCompanionDeepLinkDef,
  getCompanionLinkProps,
} from '../data/ecosystem';
import { getLessonsForPath } from '../data/curriculum';
import { ALL_KANA_INVENTORY } from '../data/kanaInventory';
import { useApp } from '../context/AppContext';
import { pickLocalized, t, tr } from '../i18n';

interface PaletteItem {
  id: string;
  group: 'search' | 'kana' | 'companions' | 'workspace';
  label: string;
  sublabel?: string;
  badge?: string;
  accent?: 'kotoba' | 'bunshou' | 'kana' | 'neutral';
  href?: string;
  external?: boolean;
  onSelect: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    state,
    commandPaletteOpen,
    closeCommandPalette,
    navigateTo,
    openCharacterModal,
    logCompanionLaunch,
    startLessonSession,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const locale = state.settings.locale;
  const config = state.settings.companionConfig;
  const linkProps = getCompanionLinkProps(config.openMode);

  useEffect(() => {
    if (commandPaletteOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    if (!commandPaletteOpen) return;
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCommandPalette();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [commandPaletteOpen, closeCommandPalette]);

  const items = useMemo<PaletteItem[]>(() => {
    const q = query.trim();
    const qLower = q.toLowerCase();
    const list: PaletteItem[] = [];

    // 1. Direct external search jumps when query is typed
    if (q) {
      const kotobaQueryHref = buildCompanionQueryUrl('kotoba', q, config);
      const bunshouQueryHref = buildCompanionQueryUrl('bunshou', q, config);

      list.push({
        id: 'search-kotoba',
        group: 'search',
        label: tr(
          locale,
          `Look up "${q}" in Kotoba Dictionary`,
          `Kotoba 사전에서 "${q}" 검색`,
          `"${q}" im Kotoba-Wörterbuch nachschlagen`
        ),
        sublabel: kotobaQueryHref,
        badge: '言葉',
        accent: 'kotoba',
        href: kotobaQueryHref,
        external: true,
        onSelect: () => {
          void logCompanionLaunch('kotoba', 'dictionary');
          closeCommandPalette();
        },
      });

      list.push({
        id: 'search-bunshou',
        group: 'search',
        label: tr(
          locale,
          `Search "${q}" in Bunshō Sentences`,
          `Bunshō 예문에서 "${q}" 검색`,
          `"${q}" in Bunshō-Beispielsätzen suchen`
        ),
        sublabel: bunshouQueryHref,
        badge: '文章',
        accent: 'bunshou',
        href: bunshouQueryHref,
        external: true,
        onSelect: () => {
          void logCompanionLaunch('bunshou', 'sentences');
          closeCommandPalette();
        },
      });

      const showHangul = locale === 'ko' && state.settings.showHangulCues;
      const kanaMatches = ALL_KANA_INVENTORY.filter(
        (k) =>
          k.char === q ||
          k.char.includes(q) ||
          k.romaji.toLowerCase() === qLower ||
          k.romaji.toLowerCase().startsWith(qLower) ||
          k.aliases.some((a) => a.toLowerCase() === qLower) ||
          (showHangul && k.hangulCue === q)
      )
        .sort((a, b) => {
          const aExact = a.char === q || a.romaji.toLowerCase() === qLower ? 0 : 1;
          const bExact = b.char === q || b.romaji.toLowerCase() === qLower ? 0 : 1;
          return aExact - bExact;
        })
        .slice(0, 6);

      for (const k of kanaMatches) {
        const scriptLabel =
          k.script === 'hiragana'
            ? tr(locale, 'Hiragana', '히라가나', 'Hiragana')
            : k.script === 'katakana'
              ? tr(locale, 'Katakana', '가타카나', 'Katakana')
              : tr(locale, 'Symbol', '기호', 'Zeichen');
        list.push({
          id: `kana-${k.id}`,
          group: 'kana',
          label: `${k.char}  (${k.romaji})`,
          sublabel: showHangul ? `${scriptLabel} · ${k.hangulCue}` : scriptLabel,
          badge: k.char,
          accent: 'kana',
          onSelect: () => {
            openCharacterModal(k.id);
            closeCommandPalette();
          },
        });
      }
    }

    // 3. Kotoba & Bunshō primary & section jumps
    const lastKotobaDef = getCompanionDeepLinkDef('kotoba', config.lastKotobaSection);
    const lastBunshouDef = getCompanionDeepLinkDef('bunshou', config.lastBunshouSection);

    const companionEntries: PaletteItem[] = [
      {
        id: 'comp-kotoba-resume',
        group: 'companions',
        label: lastKotobaDef
          ? tr(
              locale,
              `Resume Kotoba · ${pickLocalized(locale, lastKotobaDef.label)}`,
              `Kotoba 이어하기 · ${pickLocalized(locale, lastKotobaDef.label)}`,
              `Kotoba fortsetzen · ${pickLocalized(locale, lastKotobaDef.label)}`
            )
          : tr(
              locale,
              'Open Kotoba (Vocab · Kanji · Dictionary)',
              'Kotoba 열기 (어휘 · 한자 · 사전)',
              'Kotoba öffnen (Vokabeln · Kanji · Wörterbuch)'
            ),
        sublabel: buildCompanionResumeUrl('kotoba', config),
        badge: '言葉',
        accent: 'kotoba',
        href: buildCompanionResumeUrl('kotoba', config),
        external: true,
        onSelect: () => {
          void logCompanionLaunch('kotoba', config.lastKotobaSection);
          closeCommandPalette();
        },
      },
      {
        id: 'comp-bunshou-resume',
        group: 'companions',
        label: lastBunshouDef
          ? tr(
              locale,
              `Resume Bunshō · ${pickLocalized(locale, lastBunshouDef.label)}`,
              `Bunshō 이어하기 · ${pickLocalized(locale, lastBunshouDef.label)}`,
              `Bunshō fortsetzen · ${pickLocalized(locale, lastBunshouDef.label)}`
            )
          : tr(
              locale,
              'Open Bunshō (Grammar · Sentences · Reading)',
              'Bunshō 열기 (문법 · 문장 · 독해)',
              'Bunshō öffnen (Grammatik · Sätze · Lesen)'
            ),
        sublabel: buildCompanionResumeUrl('bunshou', config),
        badge: '文章',
        accent: 'bunshou',
        href: buildCompanionResumeUrl('bunshou', config),
        external: true,
        onSelect: () => {
          void logCompanionLaunch('bunshou', config.lastBunshouSection);
          closeCommandPalette();
        },
      },
      ...COMPANION_APPS.kotoba.deepLinks.map((dl) => ({
        id: `comp-kotoba-${dl.key}`,
        group: 'companions' as const,
        label: `Kotoba · ${pickLocalized(locale, dl.label)}`,
        sublabel: pickLocalized(locale, dl.description),
        badge: '言葉',
        accent: 'kotoba' as const,
        href: buildCompanionDeepLink('kotoba', dl.key, config),
        external: true,
        onSelect: () => {
          void logCompanionLaunch('kotoba', dl.key);
          closeCommandPalette();
        },
      })),
      ...COMPANION_APPS.bunshou.deepLinks.map((dl) => ({
        id: `comp-bunshou-${dl.key}`,
        group: 'companions' as const,
        label: `Bunshō · ${pickLocalized(locale, dl.label)}`,
        sublabel: pickLocalized(locale, dl.description),
        badge: '文章',
        accent: 'bunshou' as const,
        href: buildCompanionDeepLink('bunshou', dl.key, config),
        external: true,
        onSelect: () => {
          void logCompanionLaunch('bunshou', dl.key);
          closeCommandPalette();
        },
      })),
    ];

    const filteredCompanions = q
      ? companionEntries.filter(
          (item) =>
            item.label.toLowerCase().includes(qLower) ||
            (item.sublabel?.toLowerCase().includes(qLower) ?? false) ||
            item.id.includes(qLower)
        )
      : companionEntries.slice(0, 6);
    list.push(...filteredCompanions);

    // 4. Kana Academy & Progress Workspace Jumps
    const workspaceEntries: PaletteItem[] = [
      {
        id: 'ws-hub',
        group: 'workspace',
        label: tr(locale, 'Central Hub', '중앙 허브 (Hub)', 'Zentraler Hub'),
        sublabel: '#hub',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'hub' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-curriculum',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Curriculum', 'Kana Academy · 커리큘럼', 'Kana Academy · Lehrplan'),
        sublabel: '#kana/curriculum',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'curriculum' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-charts',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Interactive Charts', 'Kana Academy · 인터랙티브 가나표', 'Kana Academy · Interaktive Tabellen'),
        sublabel: '#kana/charts',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'charts' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-flashcards',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Flashcards', 'Kana Academy · 플래시카드', 'Kana Academy · Lernkarten'),
        sublabel: '#kana/flashcards',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'flashcards' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-practice',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Practice & Games', 'Kana Academy · 연습 & 게임', 'Kana Academy · Üben & Spiele'),
        sublabel: '#kana/practice',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'practice' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-reading',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Reading & Katakana Lab', 'Kana Academy · 읽기 & 가타카나 연구소', 'Kana Academy · Lesen & Katakana-Labor'),
        sublabel: '#kana/reading',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'reading' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-pronunciation',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Pronunciation', 'Kana Academy · 발음 아카데미', 'Kana Academy · Aussprache'),
        sublabel: '#kana/pronunciation',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'pronunciation' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-handwriting',
        group: 'workspace',
        label: tr(locale, 'Kana Academy · Handwriting', 'Kana Academy · 손글씨 연습', 'Kana Academy · Handschrift'),
        sublabel: '#kana/handwriting',
        accent: 'kana',
        onSelect: () => {
          navigateTo({ route: 'academy', academyTab: 'handwriting' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-progress',
        group: 'workspace',
        label: tr(locale, 'Progress Analytics & Readiness', '학습 분석 & 준비도', 'Fortschrittsanalyse & Reifegrad'),
        sublabel: '#progress/analytics',
        accent: 'neutral',
        onSelect: () => {
          navigateTo({ route: 'progress', progressTab: 'analytics' });
          closeCommandPalette();
        },
      },
      {
        id: 'ws-settings',
        group: 'workspace',
        label: tr(locale, 'Settings · App URLs · Backup', '설정 · 앱 URL · 백업', 'Einstellungen · App-URLs · Backup'),
        sublabel: '#progress/settings',
        accent: 'neutral',
        onSelect: () => {
          navigateTo({ route: 'progress', progressTab: 'settings' });
          closeCommandPalette();
        },
      },
    ];

    if (q) {
      const lessonMatches = getLessonsForPath(state.settings.preferredPath)
        .filter(
          (l) =>
            l.title.en.toLowerCase().includes(qLower) ||
            l.title.ko.toLowerCase().includes(qLower) ||
            (l.title.de?.toLowerCase().includes(qLower) ?? false) ||
            l.objective.en.toLowerCase().includes(qLower)
        )
        .slice(0, 4)
        .map<PaletteItem>((l) => ({
          id: `lesson-${l.id}`,
          group: 'workspace',
          label: `${tr(locale, 'Start Lesson', '레슨 시작', 'Lektion starten')} · ${pickLocalized(locale, l.title)}`,
          sublabel: pickLocalized(locale, l.objective),
          accent: 'kana',
          onSelect: () => {
            closeCommandPalette();
            void startLessonSession(l.id);
          },
        }));

      list.push(
        ...workspaceEntries.filter(
          (w) =>
            w.label.toLowerCase().includes(qLower) ||
            (w.sublabel?.toLowerCase().includes(qLower) ?? false)
        ),
        ...lessonMatches
      );
    } else {
      list.push(...workspaceEntries);
    }

    return list;
  }, [query, config, locale, state.settings.preferredPath, closeCommandPalette, logCompanionLaunch, navigateTo, openCharacterModal, startLessonSession]);

  const groupsOrder: PaletteItem['group'][] = ['kana', 'search', 'workspace', 'companions'];
  const orderedItems = useMemo(
    () => groupsOrder.flatMap((grp) => items.filter((i) => i.group === grp)),
    [items]
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!commandPaletteOpen) return null;

  const executeItem = (item: PaletteItem | undefined) => {
    if (!item) return;
    if (item.href && item.external) {
      item.onSelect();
      if (item.href.startsWith('/?module=')) return window.japaneseNavigate(item.href);
      if (config.openMode === 'new_tab') {
        const a = document.createElement('a');
        a.href = item.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        window.location.assign(item.href);
      }
      return;
    }
    item.onSelect();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCommandPalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((idx) => (orderedItems.length === 0 ? 0 : (idx + 1) % orderedItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((idx) =>
        orderedItems.length === 0 ? 0 : (idx - 1 + orderedItems.length) % orderedItems.length
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(orderedItems[selectedIndex]);
    }
  };

  const groupLabels: Record<PaletteItem['group'], string> = {
    kana: tr(locale, 'Kana Characters', '가나 문자 바로 보기', 'Kana-Zeichen'),
    search: tr(locale, 'Search Kotoba & Bunshō', 'Kotoba · Bunshō 바로 검색', 'In Kotoba & Bunshō suchen'),
    workspace: tr(locale, 'Kana Academy & Workspace', 'Kana Academy & 워크스페이스', 'Kana Academy & Arbeitsbereich'),
    companions: tr(locale, 'Kotoba & Bunshō Sections', 'Kotoba & Bunshō 바로가기', 'Kotoba & Bunshō Bereiche'),
  };

  let runningIdx = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-4 pt-[10vh] backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={tr(locale, 'Quick Search & Command Palette', '빠른 검색 및 이동', 'Schnellsuche & Befehlspalette')}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCommandPalette();
      }}
    >
      <div ref={dialogRef} className="app-card w-full max-w-xl overflow-hidden shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t(locale, 'hub.searchPlaceholder')}
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-50 dark:placeholder-slate-500"
          />
          <button
            type="button"
            onClick={closeCommandPalette}
            aria-label={t(locale, 'common.close')}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-[#1A2232] dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              {tr(locale, 'No matching commands or characters.', '일치하는 항목이 없습니다.', 'Keine passenden Befehle oder Zeichen gefunden.')}
            </p>
          ) : (
            groupsOrder.map((grp) => {
              const grpItems = items.filter((i) => i.group === grp);
              if (grpItems.length === 0) return null;
              return (
                <div key={grp} className="mb-2 last:mb-0">
                  <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {groupLabels[grp]}
                  </p>
                  <div className="space-y-0.5">
                    {grpItems.map((item) => {
                      runningIdx += 1;
                      const isActive = runningIdx === selectedIndex;
                      const currentIdx = runningIdx;
                      const Icon =
                        item.accent === 'kotoba'
                          ? BookMarked
                          : item.accent === 'bunshou'
                            ? MessageSquareText
                            : item.id === 'ws-settings'
                              ? Settings2
                              : item.group === 'kana'
                                ? Compass
                                : BookOpen;
                      const accentText =
                        item.accent === 'kotoba'
                          ? 'text-[#D14334] dark:text-[#F27B6D]'
                          : item.accent === 'bunshou'
                            ? 'text-[#1F7A54] dark:text-[#4FD19B]'
                            : 'text-[#254E8A] dark:text-[#6EA3F2]';

                      const rowClasses = `flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-[#EFF5FF] text-slate-900 dark:bg-[#6EA3F2]/15 dark:text-slate-50'
                          : 'text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-[#1A2232]'
                      }`;

                      const inner = (
                        <>
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon className={`h-4 w-4 shrink-0 ${accentText}`} />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.label}</p>
                              {item.sublabel && (
                                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                                  {item.sublabel}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {item.badge && (
                              <span lang="ja" className={`font-jp-sans text-xs font-semibold ${accentText}`}>
                                {item.badge}
                              </span>
                            )}
                            {item.external ? (
                              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                            )}
                          </div>
                        </>
                      );

                      if (item.href && item.external) {
                        return (
                          <a
                            key={item.id}
                            href={item.href}
                            {...linkProps}
                            onMouseEnter={() => setSelectedIndex(currentIdx)}
                            onClick={() => item.onSelect()}
                            className={rowClasses}
                          >
                            {inner}
                          </a>
                        );
                      }

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(currentIdx)}
                          onClick={() => item.onSelect()}
                          className={rowClasses}
                        >
                          {inner}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-[#0B0F17] dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ {tr(locale, 'Navigate', '이동', 'Navigieren')}</span>
            <span>↵ {tr(locale, 'Open', '실행', 'Öffnen')}</span>
            <span>Esc {tr(locale, 'Close', '닫기', 'Schließen')}</span>
          </div>
          <span className="font-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
