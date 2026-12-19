import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Clock, Compass, CornerDownLeft, Gamepad2, Home, Keyboard, Maximize2, Palette, Search, Settings, X } from 'lucide-react';
import { useKotoba, type NavTab } from '../../context/KotobaContext';
import { contentService } from '../../services/contentLoader';
import { normalizeForSearch } from '../../engine/normalize';
import type { ThemeMode } from '../../types/learner';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenShortcuts: () => void;
  onOpenHistory: () => void;
}

interface PaletteItem {
  id: string;
  group: 'recent' | 'actions' | 'vocab' | 'kanji';
  label: string;
  sublabel: string;
  shortcut?: string;
  icon: 'clock' | 'nav' | 'action' | 'vocab' | 'kanji';
  onSelect: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenShortcuts,
  onOpenHistory,
}) => {
  const {
    preferences,
    updatePreferences,
    setActiveTab,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    kanjiList,
    toggleZenMode,
    zenMode,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    if (!open) return [];
    const qRaw = query.trim();
    const qLower = qRaw.toLowerCase();
    const qNorm = normalizeForSearch(qRaw);

    const out: PaletteItem[] = [];

    const navActions: { tab: NavTab; en: string; ko: string; chord: string }[] = [
      { tab: 'today', en: 'Go to Today Studio', ko: '오늘 학습으로 이동', chord: 'g t' },
      { tab: 'academy', en: 'Go to Academy (Curriculum, Kanji, Counters, Affixes)', ko: '아카데미로 이동 (어휘·한자·조수사·접사)', chord: 'g a' },
      { tab: 'dictionary', en: 'Go to Dictionary (60,000 Entries)', ko: '사전으로 이동 (60,000 표제어)', chord: 'g d' },
      { tab: 'immersion', en: 'Go to Immersion & Story Series', ko: '읽기·연속 스토리로 이동', chord: 'g i' },
      { tab: 'practice', en: 'Go to Practice, Collocations, Branching & Pitch', ko: '연습·연어·분기 시나리오·피치로 이동', chord: 'g p' },
      { tab: 'settings', en: 'Go to Settings & Backup', ko: '설정 및 백업으로 이동', chord: 'g s' },
    ];

    const themeActions: { id: ThemeMode; en: string; ko: string }[] = [
      { id: 'light', en: 'Theme: Light (Washi Paper)', ko: '테마: 라이트 (와시 페이퍼)' },
      { id: 'sepia', en: 'Theme: Warm Sepia (Book Reading)', ko: '테마: 웜 세피아 (독서용)' },
      { id: 'dark', en: 'Theme: Dark (Sumi Slate)', ko: '테마: 다크 (스미 슬레이트)' },
      { id: 'high-contrast', en: 'Theme: High Contrast (WCAG AAA)', ko: '테마: 고대비 (접근성 AAA)' },
    ];

    const quickActions: PaletteItem[] = [
      ...navActions.map((n) => ({
        id: `nav:${n.tab}`,
        group: 'actions' as const,
        label: isKo ? n.ko : n.en,
        sublabel: isKo ? '화면 이동' : 'Navigation',
        shortcut: n.chord,
        icon: 'nav' as const,
        onSelect: () => {
          setActiveTab(n.tab);
          onClose();
        },
      })),
      {
        id: 'act:zen',
        group: 'actions',
        label: zenMode
          ? isKo ? '젠 집중 모드 종료' : 'Exit Zen Focus Mode'
          : isKo ? '젠 집중 모드 켜기' : 'Enable Zen Focus Mode',
        sublabel: isKo ? '방해 요소 숨김' : 'Distraction-free layout',
        icon: 'action',
        onSelect: () => {
          toggleZenMode();
          onClose();
        },
      },
      {
        id: 'act:ime',
        group: 'actions',
        label: preferences.autoImeEnabled !== false
          ? isKo ? '로마자→가나 자동 IME 끄기' : 'Disable Romaji-to-Kana Auto-IME'
          : isKo ? '로마자→가나 자동 IME 켜기' : 'Enable Romaji-to-Kana Auto-IME',
        sublabel: isKo ? '타이핑 입력 보조' : 'Typed Japanese practice',
        icon: 'action',
        onSelect: () => {
          updatePreferences({ autoImeEnabled: preferences.autoImeEnabled === false });
          onClose();
        },
      },
      {
        id: 'act:history',
        group: 'actions',
        label: isKo ? '최근 조회 기록 열기' : 'Open Recent Lookup History',
        sublabel: `${(preferences.recentLookups || []).length} ${isKo ? '항목' : 'items'}`,
        icon: 'clock',
        onSelect: () => {
          onClose();
          onOpenHistory();
        },
      },
      {
        id: 'act:shortcuts',
        group: 'actions',
        label: isKo ? '키보드 단축키 안내 보기' : 'View Keyboard Shortcuts',
        sublabel: isKo ? '단축키 참고표' : 'Shortcut cheat sheet',
        shortcut: '?',
        icon: 'action',
        onSelect: () => {
          onClose();
          onOpenShortcuts();
        },
      },
      ...themeActions.map((th) => ({
        id: `theme:${th.id}`,
        group: 'actions' as const,
        label: isKo ? th.ko : th.en,
        sublabel: preferences.theme === th.id ? (isKo ? '현재 적용 중' : 'Active') : (isKo ? '테마 전환' : 'Switch theme'),
        icon: 'action' as const,
        onSelect: () => {
          updatePreferences({ theme: th.id });
          onClose();
        },
      })),
    ];

    // 1. Recent lookups (top 5 when empty, or matching query)
    const recents = (preferences.recentLookups || []).filter(
      (r) => !qLower || r.label.toLowerCase().includes(qLower) || r.sublabel.toLowerCase().includes(qLower)
    );
    for (const r of recents.slice(0, qRaw ? 4 : 5)) {
      out.push({
        id: `recent:${r.entityType}:${r.entityId}`,
        group: 'recent',
        label: r.label,
        sublabel: r.sublabel,
        icon: 'clock',
        onSelect: () => {
          onClose();
          if (r.entityType === 'lexeme') setInspectedWordId(r.entityId);
          else setInspectedKanjiLiteral(r.entityId);
        },
      });
    }

    // 2. Actions
    const matchedActions = qLower
      ? quickActions.filter(
          (a) => a.label.toLowerCase().includes(qLower) || a.sublabel.toLowerCase().includes(qLower)
        )
      : quickActions.slice(0, 8);
    out.push(...matchedActions);

    // 3. Vocabulary & Kanji live search when query >= 1 char
    if (qRaw.length >= 1) {
      const vocabPool = contentService.getAllLoadedVocab();
      let vocabHits = 0;
      for (const e of vocabPool) {
        if (vocabHits >= 8) break;
        const hit =
          e.primaryForm.includes(qRaw) ||
          e.primaryReading.includes(qRaw) ||
          normalizeForSearch(e.primaryReading).includes(qNorm) ||
          e.senses.some(
            (s) =>
              s.en.some((g) => g.toLowerCase().includes(qLower)) ||
              s.ko.some((g) => g.includes(qRaw))
          );
        if (hit) {
          vocabHits++;
          const gloss = isKo
            ? e.senses[0]?.ko?.[0] || e.senses[0]?.en?.[0] || ''
            : e.senses[0]?.en?.[0] || e.senses[0]?.ko?.[0] || '';
          out.push({
            id: `vocab:${e.id}`,
            group: 'vocab',
            label: `${e.primaryForm}  ${e.primaryReading}`,
            sublabel: `${e.level} · ${gloss}`,
            icon: 'vocab',
            onSelect: () => {
              onClose();
              setInspectedWordId(e.id);
            },
          });
        }
      }

      let kanjiHits = 0;
      for (const k of kanjiList) {
        if (kanjiHits >= 6) break;
        const hit =
          k.literal === qRaw ||
          k.meaningsEn.some((m) => m.toLowerCase().includes(qLower)) ||
          k.meaningsKo.some((m) => m.includes(qRaw)) ||
          k.koreanHangul.some((h) => h.includes(qRaw)) ||
          k.onYomi.some((r) => r.includes(qRaw)) ||
          k.kunYomi.some((r) => r.includes(qRaw));
        if (hit) {
          kanjiHits++;
          const meaning = isKo
            ? k.meaningsKo[0] || k.meaningsEn[0] || ''
            : k.meaningsEn[0] || k.meaningsKo[0] || '';
          const kr = k.koreanHangul[0] ? ` · 음: ${k.koreanHangul[0]}` : '';
          out.push({
            id: `kanji:${k.literal}`,
            group: 'kanji',
            label: k.literal,
            sublabel: `${k.band} · ${meaning}${kr}`,
            icon: 'kanji',
            onSelect: () => {
              onClose();
              setInspectedKanjiLiteral(k.literal);
            },
          });
        }
      }
    }

    return out;
  }, [
    open,
    query,
    preferences.recentLookups,
    preferences.theme,
    preferences.autoImeEnabled,
    isKo,
    zenMode,
    kanjiList,
    setActiveTab,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    toggleZenMode,
    updatePreferences,
    onClose,
    onOpenHistory,
    onOpenShortcuts,
  ]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (items.length ? (i + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[selectedIdx]) {
      e.preventDefault();
      items[selectedIdx].onSelect();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const renderIcon = (item: PaletteItem) => {
    if (item.icon === 'clock') return <Clock className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />;
    if (item.icon === 'vocab') return <BookOpen className="h-4 w-4 shrink-0 text-[#C83E2B] dark:text-[#E86F5B]" aria-hidden="true" />;
    if (item.icon === 'kanji') return <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#E5E1D9] font-jp text-xs font-bold text-[#27496D] dark:border-[#2C313E] dark:text-[#6B9FD4]">漢</span>;
    if (item.id.startsWith('theme:')) return <Palette className="h-4 w-4 shrink-0 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />;
    if (item.id === 'act:zen') return <Maximize2 className="h-4 w-4 shrink-0 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />;
    if (item.id === 'act:shortcuts') return <Keyboard className="h-4 w-4 shrink-0 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />;
    if (item.id === 'nav:today') return <Home className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />;
    if (item.id === 'nav:immersion') return <Compass className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />;
    if (item.id === 'nav:practice') return <Gamepad2 className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />;
    if (item.id === 'nav:settings') return <Settings className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />;
    return <Search className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label={isKo ? '빠른 이동 명령 팔레트' : 'Quick-Jump Command Palette'}
      data-testid="command-palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#E5E1D9] bg-white shadow-2xl dark:border-[#2C313E] dark:bg-[#1A1D24]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#E5E1D9] px-4 py-3 dark:border-[#2C313E]">
          <Search className="h-4 w-4 shrink-0 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="command-palette-input"
            placeholder={
              isKo
                ? '어휘, 상용한자, 화면 이동, 테마 검색... (예: 食べる, 学, sepia)'
                : 'Jump to word, Jōyō kanji, view, or theme... (e.g., 食べる, 学, sepia)'
            }
            className="flex-1 bg-transparent text-sm text-[#1C1B19] placeholder:text-[#5C5952]/70 focus:outline-none dark:text-[#F2F0EC] dark:placeholder:text-[#A4A9B4]/70"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isKo ? '닫기' : 'Close'}
            className="rounded p-1 text-[#5C5952] hover:bg-[#F2EFEA] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '일치하는 어휘, 한자 또는 명령이 없습니다.' : 'No matching words, kanji, or commands.'}
            </p>
          ) : (
            <div className="space-y-0.5">
              {items.map((item, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`palette-item-${item.id}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={item.onSelect}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                      active
                        ? 'bg-[#F2EFEA] text-[#1C1B19] dark:bg-[#222630] dark:text-[#F2F0EC]'
                        : 'text-[#1C1B19] hover:bg-[#F9F8F6] dark:text-[#F2F0EC] dark:hover:bg-[#222630]/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {renderIcon(item)}
                      <div className="min-w-0">
                        <p className="truncate font-jp text-sm font-medium">{item.label}</p>
                        <p className="truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">{item.sublabel}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {item.shortcut && <kbd className="kbd-key">{item.shortcut}</kbd>}
                      {active && <CornerDownLeft className="h-3.5 w-3.5 text-[#5C5952] dark:text-[#A4A9B4]" aria-hidden="true" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E5E1D9] bg-[#F9F8F6] px-4 py-2 text-[11px] text-[#5C5952] dark:border-[#2C313E] dark:bg-[#111318] dark:text-[#A4A9B4]">
          <div className="flex items-center gap-3">
            <span><kbd className="kbd-key">↑</kbd> <kbd className="kbd-key">↓</kbd> {isKo ? '선택' : 'Navigate'}</span>
            <span><kbd className="kbd-key">↵</kbd> {isKo ? '실행' : 'Open'}</span>
            <span><kbd className="kbd-key">Esc</kbd> {isKo ? '닫기' : 'Close'}</span>
          </div>
          <span className="font-mono-nums">{items.length} {isKo ? '결과' : 'results'}</span>
        </div>
      </div>
    </div>
  );
};
