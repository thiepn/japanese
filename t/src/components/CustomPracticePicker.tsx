import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Headphones,
  Infinity as InfinityIcon,
  Keyboard,
  LayoutGrid,
  Minus,
  Play,
  Sparkles,
} from 'lucide-react';
import { KANA_BY_ID } from '../data/kanaInventory';
import type { FlashcardFontMode } from '../domain/types';
import {
  computeKanaMasteryMap,
  getMatchingCorpusWordsForKana,
  resolveCustomSmartFilter,
  type CustomExerciseType,
  type CustomSessionLength,
  type CustomSmartFilterId,
  type CustomStudioMode,
  type CustomStudioOptions,
  type KanaMasteryTier,
} from '../engine/customPractice';
import {
  getAllSelectableKanaIds,
  getPickerRowGroups,
  type PickerRowGroup,
} from '../engine/flashcards';
import { useApp } from '../context/AppContext';
import { pickLocalized, tr } from '../i18n';

interface CustomPracticePickerProps {
  selectedIds: string[];
  onChangeSelectedIds: (nextIds: string[]) => void;
  options: CustomStudioOptions;
  onChangeOptions: (patch: Partial<CustomStudioOptions>) => void;
  onStart: () => void;
}

type ScriptFilter = 'hiragana' | 'katakana' | 'both';
type SectionKey = 'basic' | 'modified' | 'yoon' | 'extended';

function getHeatmapTileClasses(tier: KanaMasteryTier, isSelected: boolean): string {
  if (isSelected) {
    return 'border-[#254E8A] bg-[#254E8A] text-white shadow-xs dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]';
  }
  switch (tier) {
    case 'mastered':
      return 'border-[#1F7A54]/30 bg-[#ECFDF5]/75 text-slate-900 hover:border-[#1F7A54]/60 dark:border-[#4FD19B]/30 dark:bg-[#4FD19B]/10 dark:text-slate-100 dark:hover:border-[#4FD19B]/55';
    case 'due':
      return 'border-[#D14334]/35 bg-[#FEF2F2]/80 text-slate-900 hover:border-[#D14334]/65 dark:border-[#F27B6D]/35 dark:bg-[#F27B6D]/10 dark:text-slate-100 dark:hover:border-[#F27B6D]/60';
    case 'learning':
      return 'border-amber-400/45 bg-amber-50/80 text-slate-900 hover:border-amber-500/70 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-slate-100 dark:hover:border-amber-400/55';
    case 'unlearned':
    default:
      return 'border-slate-200 bg-white text-slate-800 hover:border-[#254E8A]/45 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-[#6EA3F2]/50 dark:hover:bg-[#1A2232]';
  }
}

function getHeatmapGlyph(tier: KanaMasteryTier): { symbol: string; colorClass: string } {
  switch (tier) {
    case 'mastered':
      return { symbol: '✓', colorClass: 'text-[#1F7A54] dark:text-[#4FD19B]' };
    case 'due':
      return { symbol: '↻', colorClass: 'text-[#D14334] dark:text-[#F27B6D]' };
    case 'learning':
      return { symbol: '△', colorClass: 'text-amber-700 dark:text-amber-300' };
    case 'unlearned':
    default:
      return { symbol: '·', colorClass: 'text-slate-400 dark:text-slate-500' };
  }
}

export const CustomPracticePicker: React.FC<CustomPracticePickerProps> = ({
  selectedIds,
  onChangeSelectedIds,
  options,
  onChangeOptions,
  onStart,
}) => {
  const { state, audioCapabilities } = useApp();
  const locale = state.settings.locale;

  const [scriptFilter, setScriptFilter] = useState<ScriptFilter>('hiragana');
  const [expandedSections, setExpandedSections] = useState<Record<SectionKey, boolean>>({
    basic: true,
    modified: false,
    yoon: false,
    extended: false,
  });
  const [notice, setNotice] = useState<string | null>(null);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const masteryCtx = useMemo(
    () => ({
      targets: state.targets,
      confusions: state.confusions,
      bookmarks: state.bookmarks,
    }),
    [state.targets, state.confusions, state.bookmarks]
  );

  const masteryMap = useMemo(() => computeKanaMasteryMap(masteryCtx), [masteryCtx]);

  const smartFilterStats = useMemo(() => {
    const weakest = resolveCustomSmartFilter('weakest', masteryCtx, masteryMap);
    const due = resolveCustomSmartFilter('due', masteryCtx, masteryMap);
    const confusables = resolveCustomSmartFilter('confusables', masteryCtx, masteryMap);
    const unlearned = resolveCustomSmartFilter('unlearned', masteryCtx, masteryMap);
    const bookmarked = resolveCustomSmartFilter('bookmarked', masteryCtx, masteryMap);
    return { weakest, due, confusables, unlearned, bookmarked };
  }, [masteryCtx, masteryMap]);

  const matchingWords = useMemo(
    () => getMatchingCorpusWordsForKana(selectedIds),
    [selectedIds]
  );

  const unfamiliarSelectedCount = useMemo(
    () =>
      selectedIds.filter((id) => {
        const tier = masteryMap[id]?.tier;
        return tier === 'unlearned' || tier === 'learning';
      }).length,
    [selectedIds, masteryMap]
  );

  const counterpartCapableCount = useMemo(
    () => selectedIds.filter((id) => Boolean(KANA_BY_ID[id]?.counterpartId)).length,
    [selectedIds]
  );

  const visibleGroups = useMemo<PickerRowGroup[]>(() => {
    if (scriptFilter === 'hiragana') return getPickerRowGroups('hiragana');
    if (scriptFilter === 'katakana') return getPickerRowGroups('katakana');
    return [...getPickerRowGroups('hiragana'), ...getPickerRowGroups('katakana')];
  }, [scriptFilter]);

  const sections = useMemo(() => {
    const order: SectionKey[] = ['basic', 'modified', 'yoon', 'extended'];
    return order
      .map((key) => ({
        key,
        groups: visibleGroups.filter((g) => g.section === key),
      }))
      .filter((s) => s.groups.length > 0);
  }, [visibleGroups]);

  const sectionLabel = (key: SectionKey): string => {
    switch (key) {
      case 'basic':
        return tr(locale, 'Basic Kana', '기본 가나 (청음)', 'Basis-Kana');
      case 'modified':
        return tr(locale, 'Dakuten & Handakuten', '탁음 · 반탁음', 'Dakuten & Handakuten');
      case 'yoon':
        return tr(locale, 'Yōon Combinations', '요음 (きゃ・しゃ…)', 'Yōon-Kombinationen');
      case 'extended':
        return tr(locale, 'Extended Katakana', '확장 가타카나', 'Erweiterte Katakana');
    }
  };

  const applyIds = (ids: string[]) => {
    const valid = Array.from(new Set(ids.filter((id) => Boolean(KANA_BY_ID[id]))));
    onChangeSelectedIds(valid);
    setNotice(null);
  };

  const handleSmartFilter = (filterId: CustomSmartFilterId) => {
    const { kanaIds, usedFallback } = resolveCustomSmartFilter(filterId, masteryCtx, masteryMap);
    if (kanaIds.length === 0) {
      setNotice(
        filterId === 'due'
          ? tr(
              locale,
              'No kana are due for review right now. Pick any rows below to practice freely.',
              '지금 복습 예정인 가나가 없습니다. 아래에서 원하는 행을 골라 자유롭게 연습해 보세요.',
              'Aktuell sind keine Kana fällig. Wähle unten beliebige Reihen zum freien Üben.'
            )
          : tr(
              locale,
              'No characters match that filter yet. Complete a few drills or pick rows manually.',
              '아직 해당 조건에 맞는 글자가 없습니다. 몇 가지 연습을 진행하거나 직접 행을 선택해 보세요.',
              'Für diesen Filter gibt es noch keine Zeichen. Absolviere erst einige Übungen oder wähle Reihen manuell.'
            )
      );
      return;
    }

    applyIds(kanaIds);

    if (filterId === 'basic_hiragana') {
      setScriptFilter('hiragana');
      setExpandedSections((prev) => ({ ...prev, basic: true }));
    } else if (filterId === 'basic_katakana') {
      setScriptFilter('katakana');
      setExpandedSections((prev) => ({ ...prev, basic: true }));
    } else if (filterId === 'dakuten') {
      setScriptFilter('both');
      setExpandedSections((prev) => ({ ...prev, modified: true }));
    } else if (filterId === 'yoon') {
      setScriptFilter('both');
      setExpandedSections((prev) => ({ ...prev, yoon: true }));
    } else if (filterId === 'extended') {
      setScriptFilter('katakana');
      setExpandedSections((prev) => ({ ...prev, extended: true }));
    } else if (usedFallback && filterId === 'confusables') {
      setScriptFilter('both');
      setNotice(
        tr(
          locale,
          'Loaded classic Japanese look-alike pairs (シ/ツ, ぬ/め, わ/れ/ね…) to sharpen visual discrimination.',
          '시각적으로 헷갈리기 쉬운 대표 혼동 문자(シ/ツ, ぬ/め, わ/れ/ね 등)를 불러왔습니다.',
          'Klassische japanische Verwechslungspaare (シ/ツ, ぬ/め, わ/れ/ね…) wurden geladen.'
        )
      );
    }
  };

  const toggleSingleKana = (kanaId: string) => {
    if (selectedSet.has(kanaId)) {
      applyIds(selectedIds.filter((id) => id !== kanaId));
    } else {
      applyIds([...selectedIds, kanaId]);
    }
  };

  const toggleGroupIds = (ids: string[]) => {
    const allSelected = ids.every((id) => selectedSet.has(id));
    if (allSelected) {
      const remove = new Set(ids);
      applyIds(selectedIds.filter((id) => !remove.has(id)));
    } else {
      applyIds([...selectedIds, ...ids]);
    }
  };

  const handleSelectAllVisible = () => {
    if (scriptFilter === 'both') {
      applyIds(getAllSelectableKanaIds());
    } else {
      applyIds(visibleGroups.flatMap((g) => g.items.map((k) => k.id)));
    }
  };

  const toggleExerciseType = (type: CustomExerciseType) => {
    const active = options.exerciseTypes;
    if (active.includes(type)) {
      if (active.length <= 1) return; // Always keep at least one exercise active
      onChangeOptions({ exerciseTypes: active.filter((t) => t !== type) });
    } else {
      onChangeOptions({ exerciseTypes: [...active, type] });
    }
  };

  const exerciseCards: {
    id: CustomExerciseType;
    label: string;
    detail: string;
    icon: React.ComponentType<{ className?: string }>;
    disabled?: boolean;
  }[] = [
    {
      id: 'instant_typing',
      label: tr(locale, 'Instant Romaji Typing', '즉시 로마자 타이핑', 'Sofort-Rōmaji-Tippen'),
      detail: options.autoAdvanceTyping
        ? tr(locale, 'Auto-advances on match', '정답 입력 즉시 자동 진행', 'Automatischer Sprung bei Treffer')
        : tr(locale, 'Type romaji + Enter', '로마자 입력 후 Enter', 'Rōmaji tippen + Enter'),
      icon: Keyboard,
    },
    {
      id: 'multiple_choice',
      label: tr(locale, 'Multiple Choice', '4지선다 객관식', 'Multiple Choice'),
      detail: tr(locale, 'Confusable kana traps', '혼동 문자 오답 보기 포함', 'Mit Verwechslungs-Fallen'),
      icon: LayoutGrid,
    },
    {
      id: 'audio_listening',
      label: tr(locale, 'Audio Listening', '음성 듣기 · 소리 → 가나', 'Hörverständnis'),
      detail: audioCapabilities.hasJapaneseVoice
        ? tr(locale, 'Hear sound, pick kana', '소리를 듣고 가나 선택', 'Laut hören, Kana wählen')
        : tr(locale, 'No Japanese OS voice', '기기에 일본어 음성 없음', 'Keine japanische Stimme'),
      icon: Headphones,
      disabled: !audioCapabilities.hasJapaneseVoice,
    },
    {
      id: 'word_reading',
      label: tr(locale, 'Real Word Reading', '실제 단어 읽기', 'Echte Wörter lesen'),
      detail:
        matchingWords.length > 0
          ? tr(
              locale,
              `${matchingWords.length} words match selection`,
              `선택 가나 단어 ${matchingWords.length}개`,
              `${matchingWords.length} passende Wörter`
            )
          : tr(
              locale,
              'Select 2+ rows to unlock words',
              '2개 이상 행 선택 시 단어 해금',
              '2+ Reihen für Wörter wählen'
            ),
      icon: BookOpen,
    },
    {
      id: 'script_pair',
      label: tr(locale, 'Hiragana ↔ Katakana', '히라가나 ↔ 가타카나 매칭', 'Hiragana ↔ Katakana'),
      detail:
        counterpartCapableCount > 0
          ? tr(locale, 'Match script counterparts', '대응 문자 짝 맞추기', 'Gegenstücke zuordnen')
          : tr(locale, 'Needs standard kana selected', '기본·탁음·요음 선택 필요', 'Benötigt Standard-Kana'),
      icon: ArrowLeftRight,
    },
  ];

  const lengthChoices: { value: CustomSessionLength; label: string }[] = [
    { value: 10, label: '10' },
    { value: 20, label: '20' },
    { value: 30, label: '30' },
    { value: 'endless', label: tr(locale, 'Endless', '무한', 'Endlos') },
  ];

  const fontChoices: { value: FlashcardFontMode; label: string }[] = [
    { value: 'sans', label: tr(locale, 'Sans', '고딕', 'Sans') },
    { value: 'serif', label: tr(locale, 'Mincho', '명조', 'Mincho') },
    { value: 'brush', label: tr(locale, 'Brush', '필기', 'Pinsel') },
    { value: 'random', label: tr(locale, 'Mix', '혼합', 'Mix') },
  ];

  const canStart = selectedIds.length > 0 && options.exerciseTypes.length > 0;

  return (
    <section aria-label={tr(locale, 'Custom Kana Studio', '맞춤 가나 스튜디오', 'Eigenes Kana-Studio')} className="space-y-3">
      {/* Compact inline heatmap legend */}
      <div className="flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <span className="font-mono font-bold text-[#1F7A54] dark:text-[#4FD19B]">✓</span>
          {tr(locale, 'Mastered', '숙달', 'Gemeistert')}
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1">
          <span className="font-mono font-bold text-amber-700 dark:text-amber-300">△</span>
          {tr(locale, 'Learning', '학습 중', 'Lernend')}
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1">
          <span className="font-mono font-bold text-[#D14334] dark:text-[#F27B6D]">↻</span>
          {tr(locale, 'Due', '복습 예정', 'Fällig')}
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1">
          <span className="font-mono font-bold text-slate-400">·</span>
          {tr(locale, 'New', '미학습', 'Neu')}
        </span>
      </div>

      {/* Two-Zone Educational Sandbox Layout: Left Kana Grid (62%) + Right Control Deck (38%) */}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* LEFT ZONE: KANA PICKER + HEATMAP */}
        <div className="app-card space-y-4 p-4 sm:p-5 lg:col-span-7 xl:col-span-8">
          {/* Row 1: One-click Smart Selectors + Core Presets */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'One-Click Quick Select', '원클릭 빠른 선택', 'Ein-Klick-Auswahl')}
              </span>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {tr(
                  locale,
                  `${selectedIds.length} selected`,
                  `${selectedIds.length}자 선택됨`,
                  `${selectedIds.length} gewählt`
                )}
              </span>
            </div>

            {/* Smart FSRS Filters */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  {
                    id: 'weakest' as const,
                    label: tr(locale, 'Weakest', '취약 문자', 'Schwächste'),
                    count: smartFilterStats.weakest.kanaIds.length,
                  },
                  {
                    id: 'due' as const,
                    label: tr(locale, 'Due Now', '복습 예정', 'Fällig'),
                    count: smartFilterStats.due.kanaIds.length,
                  },
                  {
                    id: 'confusables' as const,
                    label: tr(locale, 'Confusables', '혼동 문자', 'Verwechslungen'),
                    count: smartFilterStats.confusables.kanaIds.length,
                  },
                  {
                    id: 'unlearned' as const,
                    label: tr(locale, 'Unlearned', '미학습', 'Ungelernt'),
                    count: smartFilterStats.unlearned.kanaIds.length,
                  },
                  {
                    id: 'bookmarked' as const,
                    label: tr(locale, 'Bookmarked', '북마크', 'Gespeichert'),
                    count: smartFilterStats.bookmarked.kanaIds.length,
                  },
                ]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSmartFilter(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#254E8A]/50 hover:bg-[#EFF5FF] hover:text-[#254E8A] whitespace-nowrap dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2]/50 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums dark:text-slate-400">
                    {item.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Core Script Group Presets */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
              {(
                [
                  { id: 'basic_hiragana' as const, label: tr(locale, 'Hiragana 46', '히라가나 46', 'Hiragana 46') },
                  { id: 'basic_katakana' as const, label: tr(locale, 'Katakana 46', '가타카나 46', 'Katakana 46') },
                  { id: 'dakuten' as const, label: tr(locale, 'Dakuten', '탁음·반탁음', 'Dakuten') },
                  { id: 'yoon' as const, label: tr(locale, 'Yōon', '요음', 'Yōon') },
                  { id: 'extended' as const, label: tr(locale, 'Extended Kata', '확장 가타카나', 'Erw. Katakana') },
                ]
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSmartFilter(preset.id)}
                  className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap dark:text-slate-300 dark:hover:bg-[#1A2232] dark:hover:text-slate-50"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {notice && (
              <p className="text-xs font-medium text-[#254E8A] dark:text-[#6EA3F2]">{notice}</p>
            )}
          </div>

          {/* Row 2: Script Switcher + Select All / Clear */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#1A2232]">
              {(
                [
                  { id: 'hiragana' as const, label: tr(locale, 'Hiragana', '히라가나', 'Hiragana') },
                  { id: 'katakana' as const, label: tr(locale, 'Katakana', '가타카나', 'Katakana') },
                  { id: 'both' as const, label: tr(locale, 'Both', '둘 다', 'Beide') },
                ]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScriptFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    scriptFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#131924] dark:text-slate-50'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={handleSelectAllVisible}
                className="font-semibold text-[#254E8A] hover:underline whitespace-nowrap dark:text-[#6EA3F2]"
              >
                {tr(locale, 'Select All', '전체 선택', 'Alle wählen')}
              </button>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <button
                type="button"
                onClick={() => applyIds([])}
                className="font-medium text-slate-500 hover:text-slate-800 hover:underline whitespace-nowrap dark:text-slate-400 dark:hover:text-slate-200"
              >
                {tr(locale, 'Clear', '비우기', 'Leeren')}
              </button>
            </div>
          </div>

          {/* Row 3: Interactive Row & Individual Kana Heatmap Grid */}
          <div className="space-y-3">
            {sections.map((section) => {
              const isOpen = expandedSections[section.key];
              const sectionIds = section.groups.flatMap((g) => g.items.map((k) => k.id));
              const selectedInSection = sectionIds.filter((id) => selectedSet.has(id)).length;
              const allSectionSelected =
                sectionIds.length > 0 && selectedInSection === sectionIds.length;

              return (
                <div
                  key={section.key}
                  className="border-t border-slate-100 pt-3 first:border-t-0 first:pt-0 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSections((prev) => ({
                          ...prev,
                          [section.key]: !prev[section.key],
                        }))
                      }
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-[#254E8A] dark:text-slate-100 dark:hover:text-[#6EA3F2]"
                    >
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      )}
                      <span>{sectionLabel(section.key)}</span>
                      <span className="font-mono text-[11px] font-medium text-slate-400 tabular-nums">
                        {selectedInSection}/{sectionIds.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleGroupIds(sectionIds)}
                      className="text-[11px] font-semibold text-[#254E8A] hover:underline whitespace-nowrap dark:text-[#6EA3F2]"
                    >
                      {allSectionSelected
                        ? tr(locale, 'Deselect group', '그룹 해제', 'Gruppe abwählen')
                        : tr(locale, 'Toggle group', '그룹 전체', 'Gruppe wählen')}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-2.5 space-y-2">
                      {section.groups.map((group) => {
                        const groupIds = group.items.map((k) => k.id);
                        const groupSelectedCount = groupIds.filter((id) => selectedSet.has(id)).length;
                        const allRow = groupSelectedCount === groupIds.length;
                        const someRow = groupSelectedCount > 0 && !allRow;

                        return (
                          <div
                            key={group.id}
                            className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5"
                          >
                            {/* One-click Row Toggle Button */}
                            <button
                              type="button"
                              onClick={() => toggleGroupIds(groupIds)}
                              aria-pressed={allRow}
                              className={`inline-flex w-full shrink-0 items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors sm:w-28 ${
                                allRow
                                  ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]'
                                  : someRow
                                    ? 'border-[#254E8A]/40 bg-slate-50 text-slate-800 dark:border-[#6EA3F2]/40 dark:bg-[#1A2232] dark:text-slate-100'
                                    : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700/70 dark:bg-[#1A2232]/70 dark:text-slate-300'
                              }`}
                            >
                              <span lang="ja" className="truncate font-jp-sans">
                                {pickLocalized(locale, group.label)}
                              </span>
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-current/30">
                                {allRow ? (
                                  <Check className="h-3 w-3" />
                                ) : someRow ? (
                                  <Minus className="h-3 w-3" />
                                ) : null}
                              </span>
                            </button>

                            {/* Individual Kana Heatmap Tiles */}
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((unit) => {
                                const isSel = selectedSet.has(unit.id);
                                const info = masteryMap[unit.id];
                                const tier: KanaMasteryTier = info?.tier ?? 'unlearned';
                                const glyph = getHeatmapGlyph(tier);
                                const tierLabel =
                                  tier === 'mastered'
                                    ? tr(locale, 'Mastered', '숙달', 'Gemeistert')
                                    : tier === 'due'
                                      ? tr(locale, 'Due for review', '복습 예정', 'Fällig')
                                      : tier === 'learning'
                                        ? tr(locale, 'Learning', '학습 중', 'Lernend')
                                        : tr(locale, 'New', '미학습', 'Neu');

                                return (
                                  <button
                                    key={unit.id}
                                    type="button"
                                    onClick={() => toggleSingleKana(unit.id)}
                                    aria-pressed={isSel}
                                    aria-label={`${unit.char} (${unit.romaji}) — ${tierLabel}`}
                                    title={`${unit.char} (${unit.romaji}) · ${tierLabel}`}
                                    className={`relative flex min-h-[46px] min-w-[46px] flex-col items-center justify-center rounded-xl border px-1.5 py-1 transition-all duration-150 ${getHeatmapTileClasses(
                                      tier,
                                      isSel
                                    )}`}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className={`absolute top-0.5 right-1 font-mono text-[9px] leading-none font-bold ${
                                        isSel ? 'text-white/80 dark:text-[#0B0F17]/75' : glyph.colorClass
                                      }`}
                                    >
                                      {glyph.symbol}
                                    </span>
                                    <span lang="ja" className="font-jp-sans text-base leading-tight font-semibold">
                                      {unit.char}
                                    </span>
                                    <span
                                      className={`font-mono text-[10px] leading-tight ${
                                        isSel
                                          ? 'text-white/85 dark:text-[#0B0F17]/80'
                                          : 'text-slate-500 dark:text-slate-400'
                                      }`}
                                    >
                                      {unit.romaji}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT ZONE: EXERCISE & SESSION CONTROL DECK */}
        <aside className="app-card space-y-5 p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-5 xl:col-span-4">
          {/* 1. Practice vs Learn Mode Switch */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {tr(locale, 'Session Mode', '학습 방식', 'Modus')}
              </span>
              {options.studioMode === 'learn' && selectedIds.length > 0 && (
                <span className="font-mono text-[11px] text-[#254E8A] tabular-nums dark:text-[#6EA3F2]">
                  {unfamiliarSelectedCount > 0
                    ? tr(
                        locale,
                        `${unfamiliarSelectedCount} to preview`,
                        `${unfamiliarSelectedCount}자 먼저 익히기`,
                        `${unfamiliarSelectedCount} zuerst lernen`
                      )
                    : tr(locale, 'Previewing all selected', '선택 전체 미리보기', 'Alle vorschauen')}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-[#1A2232]">
              {(
                [
                  {
                    id: 'practice' as CustomStudioMode,
                    label: tr(locale, 'Practice', '바로 연습', 'Üben'),
                    icon: Sparkles,
                  },
                  {
                    id: 'learn' as CustomStudioMode,
                    label: tr(locale, 'Learn First', '먼저 익히기', 'Erst lernen'),
                    icon: GraduationCap,
                  },
                ]
              ).map(({ id, label, icon: Icon }) => {
                const active = options.studioMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeOptions({ studioMode: id })}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-[#131924] dark:text-slate-50'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Exercise Types Multi-Select */}
          <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {tr(locale, 'Exercise Types', '연습 유형 선택', 'Übungstypen')}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {tr(locale, 'Mix any', '복수 선택 가능', 'Kombinierbar')}
              </span>
            </div>

            <div className="space-y-1.5">
              {exerciseCards.map(({ id, label, detail, icon: Icon, disabled }) => {
                const active = options.exerciseTypes.includes(id) && !disabled;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={disabled}
                    aria-pressed={active}
                    onClick={() => toggleExerciseType(id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                      active
                        ? 'border-[#254E8A] bg-[#EFF5FF]/85 text-slate-900 dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-slate-50'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-slate-600'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                            : 'bg-slate-100 text-slate-500 dark:bg-[#1A2232] dark:text-slate-400'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{label}</p>
                        <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {detail}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        active
                          ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Session Length & Font */}
          <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                {tr(locale, 'Session Length', '문제 수', 'Sitzungslänge')}
              </span>
              <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#1A2232]">
                {lengthChoices.map((c) => {
                  const active = options.sessionLength === c.value;
                  return (
                    <button
                      key={String(c.value)}
                      type="button"
                      onClick={() => onChangeOptions({ sessionLength: c.value })}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-[#131924] dark:text-slate-50'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                      }`}
                    >
                      {c.value === 'endless' && <InfinityIcon className="h-3.5 w-3.5 shrink-0" />}
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                {tr(locale, 'Typeface', '글꼴', 'Schriftart')}
              </span>
              <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#1A2232]">
                {fontChoices.map((c) => {
                  const active = options.fontMode === c.value;
                  return (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => onChangeOptions({ fontMode: c.value })}
                      className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-[#131924] dark:text-slate-50'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Switches */}
            <div className="space-y-2 pt-1 text-xs">
              <label className="flex cursor-pointer items-center justify-between gap-3 text-slate-700 dark:text-slate-200">
                <span>
                  {tr(locale, 'Instant auto-advance typing', '로마자 일치 시 자동 다음 문제', 'Auto-Weiter beim Tippen')}
                </span>
                <input
                  type="checkbox"
                  checked={options.autoAdvanceTyping}
                  onChange={(e) => onChangeOptions({ autoAdvanceTyping: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3 text-slate-700 dark:text-slate-200">
                <span>
                  {tr(locale, 'Autoplay Japanese audio', '일본어 음성 자동 재생', 'Audio automatisch abspielen')}
                </span>
                <input
                  type="checkbox"
                  checked={options.autoplayAudio}
                  onChange={(e) => onChangeOptions({ autoplayAudio: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3 text-slate-700 dark:text-slate-200">
                <span>
                  {tr(locale, 'Sync answers to FSRS-6', '결과를 FSRS-6 일정에 반영', 'Mit FSRS-6 synchronisieren')}
                </span>
                <input
                  type="checkbox"
                  checked={options.syncFsrs}
                  onChange={(e) => onChangeOptions({ syncFsrs: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>
            </div>
          </div>

          {/* 4. Primary Action CTA */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={!canStart}
              onClick={onStart}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D14334] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B63527] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap dark:bg-[#F27B6D] dark:text-[#0B0F17] dark:hover:bg-[#F59185]"
            >
              <Play className="h-4 w-4 shrink-0" />
              <span>
                {options.studioMode === 'learn'
                  ? tr(
                      locale,
                      `Start Learn (${selectedIds.length})`,
                      `익히기 시작 (${selectedIds.length}자)`,
                      `Lernen starten (${selectedIds.length})`
                    )
                  : tr(
                      locale,
                      `Start Practice (${selectedIds.length})`,
                      `연습 시작 (${selectedIds.length}자)`,
                      `Übung starten (${selectedIds.length})`
                    )}
              </span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
};
