import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  Layers,
  Minus,
  Play,
  Save,
  Shuffle,
  Trash2,
  Volume2,
} from 'lucide-react';
import { KANA_BY_ID } from '../data/kanaInventory';
import type {
  FlashcardDeck,
  FlashcardDirection,
  FlashcardFontMode,
  FlashcardStudyOptions,
} from '../domain/types';
import {
  FLASHCARD_PRESETS,
  getAllSelectableKanaIds,
  getPickerRowGroups,
  resolveFlashcardPresetIds,
  type FlashcardPresetId,
  type PickerRowGroup,
} from '../engine/flashcards';
import { useApp } from '../context/AppContext';
import { pickLocalized, tr } from '../i18n';

interface FlashcardDeckBuilderProps {
  selectedIds: string[];
  onChangeSelectedIds: (nextIds: string[]) => void;
  options: FlashcardStudyOptions;
  onChangeOptions: (patch: Partial<FlashcardStudyOptions>) => void;
  activeDeckId: string | null;
  activeDeckName: string;
  onSelectSavedDeck: (deck: FlashcardDeck) => void;
  onClearActiveDeck: () => void;
  onStartSession: () => void;
}

type ScriptFilter = 'hiragana' | 'katakana' | 'both';
type SectionKey = 'basic' | 'modified' | 'yoon' | 'extended';

export const FlashcardDeckBuilder: React.FC<FlashcardDeckBuilderProps> = ({
  selectedIds,
  onChangeSelectedIds,
  options,
  onChangeOptions,
  activeDeckId,
  activeDeckName,
  onSelectSavedDeck,
  onClearActiveDeck,
  onStartSession,
}) => {
  const {
    state,
    audioCapabilities,
    saveFlashcardDeck,
    deleteFlashcardDeck,
  } = useApp();

  const locale = state.settings.locale;
  const savedDecks = state.hubWorkspace.flashcardDecks ?? [];

  const [scriptFilter, setScriptFilter] = useState<ScriptFilter>('hiragana');
  const [expandedSections, setExpandedSections] = useState<Record<SectionKey, boolean>>({
    basic: true,
    modified: false,
    yoon: false,
    extended: false,
  });
  const [deckNameInput, setDeckNameInput] = useState(activeDeckName);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  // Sync deck name input when activeDeckId changes from outside (e.g. loading a deck)
  React.useEffect(() => {
    setDeckNameInput(activeDeckName);
  }, [activeDeckId, activeDeckName]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const presetCtx = useMemo(
    () => ({
      bookmarks: state.bookmarks,
      targets: state.targets,
      confusions: state.confusions,
    }),
    [state.bookmarks, state.targets, state.confusions]
  );

  const smartCounts = useMemo(
    () => ({
      bookmarked: resolveFlashcardPresetIds('bookmarked', presetCtx).length,
      confused: resolveFlashcardPresetIds('confused', presetCtx).length,
      due_or_weak: resolveFlashcardPresetIds('due_or_weak', presetCtx).length,
    }),
    [presetCtx]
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
        return tr(locale, 'Yōon (Contracted Sounds)', '요음 (きゃ・しゃ…)', 'Yōon (Kontrahierte Laute)');
      case 'extended':
        return tr(locale, 'Extended Katakana', '확장 가타카나', 'Erweiterte Katakana');
    }
  };

  const applySelection = (next: string[], clearDeck = true) => {
    const valid = Array.from(new Set(next.filter((id) => Boolean(KANA_BY_ID[id]))));
    onChangeSelectedIds(valid);
    if (clearDeck) onClearActiveDeck();
    setStatusMessage(null);
  };

  const handleApplyPreset = (presetId: FlashcardPresetId) => {
    const ids = resolveFlashcardPresetIds(presetId, presetCtx);
    if (ids.length === 0) {
      setStatusMessage(
        tr(
          locale,
          'No characters match that filter yet. Bookmark kana or complete a few reviews first.',
          '해당 조건에 맞는 글자가 아직 없습니다. 가나를 북마크하거나 복습을 먼저 진행해 보세요.',
          'Es gibt noch keine passenden Zeichen für diesen Filter. Speichere zuerst Kana oder absolviere Übungen.'
        )
      );
      return;
    }
    applySelection(ids, true);
    if (presetId === 'basic_katakana' || presetId === 'modified_katakana' || presetId === 'yoon_katakana' || presetId === 'extended_katakana') {
      setScriptFilter('katakana');
    } else if (presetId === 'basic_hiragana' || presetId === 'modified_hiragana' || presetId === 'yoon_hiragana') {
      setScriptFilter('hiragana');
    } else if (presetId === 'all_core') {
      setScriptFilter('both');
    }
    if (presetId === 'modified_hiragana' || presetId === 'modified_katakana') {
      setExpandedSections((prev) => ({ ...prev, modified: true }));
    } else if (presetId === 'yoon_hiragana' || presetId === 'yoon_katakana') {
      setExpandedSections((prev) => ({ ...prev, yoon: true }));
    } else if (presetId === 'extended_katakana') {
      setExpandedSections((prev) => ({ ...prev, extended: true }));
    }
  };

  const toggleSingleKana = (kanaId: string) => {
    if (selectedSet.has(kanaId)) {
      applySelection(
        selectedIds.filter((id) => id !== kanaId),
        false
      );
    } else {
      applySelection([...selectedIds, kanaId], false);
    }
  };

  const toggleGroupIds = (ids: string[]) => {
    const allSelected = ids.every((id) => selectedSet.has(id));
    if (allSelected) {
      const removeSet = new Set(ids);
      applySelection(
        selectedIds.filter((id) => !removeSet.has(id)),
        false
      );
    } else {
      applySelection([...selectedIds, ...ids], false);
    }
  };

  const handleSaveDeck = async (asNew: boolean) => {
    const trimmed = deckNameInput.trim();
    if (!trimmed) {
      setStatusMessage(
        tr(
          locale,
          'Enter a deck name before saving.',
          '저장할 덱 이름을 입력해 주세요.',
          'Gib vor dem Speichern einen Deck-Namen ein.'
        )
      );
      return;
    }
    if (selectedIds.length === 0) {
      setStatusMessage(
        tr(
          locale,
          'Select at least one kana character first.',
          '최소 1개 이상의 가나를 선택해 주세요.',
          'Wähle zuerst mindestens ein Kana-Zeichen aus.'
        )
      );
      return;
    }
    const saved = await saveFlashcardDeck({
      id: asNew ? undefined : activeDeckId ?? undefined,
      name: trimmed,
      kanaIds: selectedIds,
      direction: options.direction,
      fontMode: options.fontMode,
    });
    if (saved) {
      onSelectSavedDeck(saved);
      setStatusMessage(
        tr(
          locale,
          `Saved "${saved.name}" (${saved.kanaIds.length} cards).`,
          `"${saved.name}" 덱이 저장되었습니다 (${saved.kanaIds.length}장).`,
          `„${saved.name}“ gespeichert (${saved.kanaIds.length} Karten).`
        )
      );
    }
  };

  const directionChoices: { id: FlashcardDirection; label: string; hint: string }[] = [
    {
      id: 'kana_to_sound',
      label: tr(locale, 'Kana → Sound', '가나 → 발음', 'Kana → Laut'),
      hint: tr(locale, 'See character, recall reading', '글자를 보고 발음 떠올리기', 'Zeichen sehen, Lesung abrufen'),
    },
    {
      id: 'audio_to_kana',
      label: tr(locale, 'Audio → Kana', '음성 → 가나', 'Audio → Kana'),
      hint: tr(locale, 'Hear sound, recall character', '소리를 듣고 글자 떠올리기', 'Laut hören, Zeichen abrufen'),
    },
    {
      id: 'hira_to_kata',
      label: tr(locale, 'Hiragana → Katakana', '히라가나 → 가타카나', 'Hiragana → Katakana'),
      hint: tr(locale, 'See あ, recall ア', 'あ를 보고 ア 떠올리기', 'あ sehen, ア abrufen'),
    },
    {
      id: 'kata_to_hira',
      label: tr(locale, 'Katakana → Hiragana', '가타카나 → 히라가나', 'Katakana → Hiragana'),
      hint: tr(locale, 'See ア, recall あ', 'ア를 보고 あ 떠올리기', 'ア sehen, あ abrufen'),
    },
    {
      id: 'mixed',
      label: tr(locale, 'Mixed', '혼합 모드', 'Gemischt'),
      hint: tr(locale, 'Rotates recall directions', '복습 방향을 다양하게 섞음', 'Wechselt Abfragerichtungen'),
    },
  ];

  const fontChoices: { id: FlashcardFontMode; label: string; sampleClass: string }[] = [
    { id: 'sans', label: tr(locale, 'Sans', '고딕', 'Sans'), sampleClass: 'font-jp-sans' },
    { id: 'serif', label: tr(locale, 'Mincho', '명조', 'Mincho'), sampleClass: 'font-jp-serif' },
    { id: 'brush', label: tr(locale, 'Brush', '필기', 'Pinsel'), sampleClass: 'font-jp-brush' },
    { id: 'random', label: tr(locale, 'Random', '랜덤', 'Zufällig'), sampleClass: 'font-jp-serif' },
  ];

  const directionShortLabel = (dir: FlashcardDirection): string => {
    const found = directionChoices.find((d) => d.id === dir);
    return found ? found.label : dir;
  };

  const corePresets = FLASHCARD_PRESETS.filter((p) => p.group === 'core');
  const smartPresets = FLASHCARD_PRESETS.filter((p) => p.group === 'smart');

  return (
    <div className="space-y-5">
      {/* Compact selection summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              {selectedIds.length}
            </strong>{' '}
            {tr(locale, 'cards selected', '장 선택됨', 'Karten gewählt')}
          </span>
          {activeDeckName && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#1F7A54] dark:text-[#7CE4B8]">{activeDeckName}</span>
            </>
          )}
        </div>
      </div>

      {/* Mobile Quick-Start CTA so mobile users can launch immediately without scrolling */}
      <div className="lg:hidden">
        <button
          type="button"
          disabled={selectedIds.length === 0}
          onClick={onStartSession}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F7A54] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#186344] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#4FD19B] dark:text-[#0B0F17] dark:hover:bg-[#6ADBAE]"
        >
          <Play className="h-4 w-4" />
          <span>
            {tr(
              locale,
              `Start Flashcards (${selectedIds.length})`,
              `플래시카드 시작 (${selectedIds.length}장)`,
              `Lernkarten starten (${selectedIds.length})`
            )}
          </span>
        </button>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="rounded-xl border border-[#254E8A]/25 bg-[#EFF5FF] px-4 py-2.5 text-xs font-medium text-[#254E8A] dark:border-[#6EA3F2]/30 dark:bg-[#6EA3F2]/12 dark:text-[#93BDF7]"
        >
          {statusMessage}
        </div>
      )}

      {/* Two-Zone Responsive Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT ZONE (8 cols): Presets & Interactive Kana Picker */}
        <div className="space-y-5 lg:col-span-8">
          {/* Quick Presets & Smart Filters */}
          <section className="app-card space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {tr(locale, 'Quick Presets & Smart Filters', '빠른 프리셋 & 스마트 필터', 'Schnellvorlagen & Smart-Filter')}
              </h3>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => applySelection(getAllSelectableKanaIds(), true)}
                  className="font-medium text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                >
                  {tr(locale, 'Select All', '전체 선택', 'Alle auswählen')}
                </button>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => applySelection([], true)}
                  className="font-medium text-slate-500 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
                >
                  {tr(locale, 'Clear', '선택 해제', 'Leeren')}
                </button>
              </div>
            </div>

            {/* Core Presets */}
            <div className="flex flex-wrap gap-1.5">
              {corePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.id)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#254E8A]/60 hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2]/60 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                >
                  {pickLocalized(locale, preset.label)}
                </button>
              ))}
            </div>

            {/* Smart Filters */}
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {tr(locale, 'Smart', '스마트', 'Smart')}
              </span>
              {smartPresets.map((preset) => {
                const count =
                  preset.id === 'bookmarked'
                    ? smartCounts.bookmarked
                    : preset.id === 'confused'
                      ? smartCounts.confused
                      : smartCounts.due_or_weak;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#254E8A]/60 hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-[#6EA3F2]/60 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                  >
                    {preset.id === 'bookmarked' && <Bookmark className="h-3.5 w-3.5 text-[#D14334] dark:text-[#F27B6D]" />}
                    <span>{pickLocalized(locale, preset.label)}</span>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Row & Individual Character Picker */}
          <section className="app-card space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {tr(locale, 'Customize by Row or Character', '행별 · 개별 문자 선택', 'Nach Reihe oder Zeichen anpassen')}
              </h3>

              {/* Script Segmented Control */}
              <div
                role="group"
                aria-label={tr(locale, 'Script filter', '문자 필터', 'Schriftfilter')}
                className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700/80 dark:bg-[#1A2232]"
              >
                {(
                  [
                    { id: 'hiragana', label: tr(locale, 'Hiragana', '히라가나', 'Hiragana') },
                    { id: 'katakana', label: tr(locale, 'Katakana', '가타카나', 'Katakana') },
                    { id: 'both', label: tr(locale, 'Both', '모두', 'Beide') },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={scriptFilter === tab.id}
                    onClick={() => setScriptFilter(tab.id)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      scriptFilter === tab.id
                        ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-3">
              {sections.map(({ key, groups }) => {
                const sectionIds = groups.flatMap((g) => g.items.map((k) => k.id));
                const sectionSelectedCount = sectionIds.filter((id) => selectedSet.has(id)).length;
                const allInSection =
                  sectionIds.length > 0 && sectionSelectedCount === sectionIds.length;
                const expanded = expandedSections[key];

                return (
                  <div
                    key={key}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-[#1A2232]/50"
                  >
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className="flex flex-1 items-center gap-2 text-left text-xs font-semibold text-slate-900 dark:text-slate-100"
                      >
                        {expanded ? (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        )}
                        <span>{sectionLabel(key)}</span>
                        <span className="font-mono text-[11px] font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                          {sectionSelectedCount} / {sectionIds.length}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleGroupIds(sectionIds)}
                        className="text-xs font-medium text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                      >
                        {allInSection
                          ? tr(locale, 'Deselect group', '그룹 해제', 'Gruppe abwählen')
                          : tr(locale, 'Select group', '그룹 선택', 'Gruppe wählen')}
                      </button>
                    </div>

                    {expanded && (
                      <div className="space-y-2.5 border-t border-slate-200/70 px-3.5 py-3 dark:border-slate-800">
                        {groups.map((group) => {
                          const groupIds = group.items.map((k) => k.id);
                          const countInGroup = groupIds.filter((id) => selectedSet.has(id)).length;
                          const allChecked = countInGroup === groupIds.length && groupIds.length > 0;
                          const someChecked = countInGroup > 0 && !allChecked;

                          return (
                            <div
                              key={group.id}
                              className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3"
                            >
                              {/* Row Toggle */}
                              <button
                                type="button"
                                onClick={() => toggleGroupIds(groupIds)}
                                aria-pressed={allChecked}
                                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold transition-colors sm:w-36 ${
                                  allChecked
                                    ? 'bg-[#EFF5FF] text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]'
                                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                    allChecked
                                      ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                                      : someChecked
                                        ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/20 dark:text-[#6EA3F2]'
                                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-[#131924]'
                                  }`}
                                >
                                  {allChecked && <Check className="h-3 w-3" />}
                                  {someChecked && <Minus className="h-3 w-3" />}
                                </span>
                                <span lang="ja" className="truncate">
                                  {pickLocalized(locale, group.label)}
                                </span>
                              </button>

                              {/* Character Grid */}
                              <div className="flex flex-1 flex-wrap gap-1.5">
                                {group.items.map((k) => {
                                  const isSelected = selectedSet.has(k.id);
                                  return (
                                    <button
                                      key={k.id}
                                      type="button"
                                      aria-pressed={isSelected}
                                      onClick={() => toggleSingleKana(k.id)}
                                      className={`flex min-w-[3.1rem] flex-col items-center justify-center rounded-xl border px-2 py-1.5 transition-colors ${
                                        isSelected
                                          ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                                          : 'border-slate-200 bg-white text-slate-900 hover:border-[#254E8A]/50 hover:bg-[#EFF5FF]/60 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-100 dark:hover:border-[#6EA3F2]/50 dark:hover:bg-[#6EA3F2]/10'
                                      }`}
                                    >
                                      <span lang="ja" className="font-jp-sans text-base font-semibold leading-none">
                                        {k.char}
                                      </span>
                                      <span
                                        className={`mt-1 font-mono text-[10px] leading-none ${
                                          isSelected
                                            ? 'text-white/85 dark:text-[#0B0F17]/80'
                                            : 'text-slate-500 dark:text-slate-400'
                                        }`}
                                      >
                                        {k.romaji}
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
          </section>
        </div>

        {/* RIGHT ZONE (4 cols): Study Options, Start CTA & Saved Decks */}
        <div className="space-y-5 lg:sticky lg:top-20 lg:col-span-4 lg:self-start">
          {/* Primary Start & Options Card */}
          <section className="app-card space-y-5 p-5">
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  {tr(locale, 'Session Setup', '학습 설정', 'Sitzungs-Setup')}
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {selectedIds.length} {tr(locale, 'cards', '장', 'Karten')}
                </span>
              </div>

              <button
                type="button"
                disabled={selectedIds.length === 0}
                onClick={onStartSession}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F7A54] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#186344] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#4FD19B] dark:text-[#0B0F17] dark:hover:bg-[#6ADBAE]"
              >
                <Play className="h-4 w-4" />
                <span>
                  {tr(
                    locale,
                    `Start Flashcards (${selectedIds.length})`,
                    `플래시카드 시작 (${selectedIds.length}장)`,
                    `Lernkarten starten (${selectedIds.length})`
                  )}
                </span>
              </button>
              {selectedIds.length === 0 && (
                <p className="mt-2 text-xs text-[#D14334] dark:text-[#F27B6D]">
                  {tr(
                    locale,
                    'Select at least one kana character or preset to begin.',
                    '시작하려면 최소 1개 이상의 가나 또는 프리셋을 선택하세요.',
                    'Wähle mindestens ein Zeichen oder eine Vorlage aus.'
                  )}
                </p>
              )}
            </div>

            {/* Study Direction */}
            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'Study Direction', '학습 방향', 'Lernrichtung')}
              </p>
              <div className="grid gap-1.5">
                {directionChoices.map((choice) => {
                  const active = options.direction === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeOptions({ direction: choice.id })}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                        active
                          ? 'border-[#254E8A] bg-[#EFF5FF] text-[#254E8A] dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#93BDF7]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:bg-[#1A2232]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold">{choice.label}</p>
                        <p className="text-[11px] opacity-80">{choice.hint}</p>
                      </div>
                      {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {options.direction === 'audio_to_kana' && !audioCapabilities.hasJapaneseVoice && (
                <p className="text-[11px] leading-relaxed text-[#D14334] dark:text-[#F27B6D]">
                  {tr(
                    locale,
                    'No Japanese TTS voice detected on this device. Cards will offer a 1-click switch to Kana → Sound.',
                    '이 기기에 일본어 음성이 감지되지 않았습니다. 카드에서 가나→발음 모드로 바로 전환할 수 있습니다.',
                    'Keine japanische Stimme erkannt. Du kannst direkt zu Kana → Laut wechseln.'
                  )}
                </p>
              )}
            </div>

            {/* Font Randomization */}
            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(locale, 'Japanese Font Style', '일본어 서체', 'Japanische Schriftart')}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {fontChoices.map((fc) => {
                  const active = options.fontMode === fc.id;
                  return (
                    <button
                      key={fc.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeOptions({ fontMode: fc.id })}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{fc.label}</span>
                      <span lang="ja" className={`${fc.sampleClass} text-sm font-normal`}>
                        あ
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-3 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                  <Shuffle className="h-3.5 w-3.5 text-slate-400" />
                  {tr(locale, 'Shuffle deck order', '카드 순서 섞기', 'Karten mischen')}
                </span>
                <input
                  type="checkbox"
                  checked={options.shuffle}
                  onChange={(e) => onChangeOptions({ shuffle: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                  <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                  {tr(locale, 'Auto-play audio', '음성 자동 재생', 'Audio automatisch abspielen')}
                </span>
                <input
                  type="checkbox"
                  checked={options.autoplayAudio}
                  onChange={(e) => onChangeOptions({ autoplayAudio: e.target.checked })}
                  className="h-4 w-4 accent-[#254E8A] dark:accent-[#6EA3F2]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                  <Layers className="h-3.5 w-3.5 text-slate-400" />
                  {tr(locale, 'Sync with FSRS-6', 'FSRS-6 일정 반영', 'Mit FSRS-6 synchronisieren')}
                </span>
                <input
                  type="checkbox"
                  checked={options.syncFsrs}
                  onChange={(e) => onChangeOptions({ syncFsrs: e.target.checked })}
                  className="h-4 w-4 accent-[#1F7A54] dark:accent-[#4FD19B]"
                />
              </label>
            </div>
          </section>

          {/* Saved Custom Decks Card */}
          <section className="app-card space-y-4 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {tr(locale, 'Saved Custom Decks', '저장된 맞춤 덱', 'Gespeicherte Decks')}
              </h3>
              <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                {savedDecks.length} / 30
              </span>
            </div>

            {/* Save / Rename Deck Form */}
            <div className="space-y-2">
              <input
                type="text"
                value={deckNameInput}
                maxLength={60}
                onChange={(e) => setDeckNameInput(e.target.value)}
                aria-label={tr(locale, 'Custom deck name', '맞춤 덱 이름', 'Name des Decks')}
                placeholder={tr(
                  locale,
                  'Deck name (e.g. Tricky Katakana)',
                  '덱 이름 (예: 헷갈리는 가타카나)',
                  'Deck-Name (z. B. Knifflige Katakana)'
                )}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2] dark:focus:bg-[#131924]"
              />

              <div className="flex flex-wrap gap-2">
                {activeDeckId ? (
                  <>
                    <button
                      type="button"
                      disabled={selectedIds.length === 0 || !deckNameInput.trim()}
                      onClick={() => void handleSaveDeck(false)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#254E8A] bg-[#EFF5FF] px-3 py-1.5 text-xs font-semibold text-[#254E8A] transition-colors hover:bg-[#254E8A] hover:text-white disabled:opacity-45 dark:border-[#6EA3F2] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2] dark:hover:text-[#0B0F17]"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {tr(locale, 'Update Deck', '덱 업데이트', 'Aktualisieren')}
                    </button>
                    <button
                      type="button"
                      disabled={selectedIds.length === 0 || !deckNameInput.trim()}
                      onClick={() => void handleSaveDeck(true)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-45 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {tr(locale, 'Save as New', '새로 저장', 'Neu speichern')}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={selectedIds.length === 0 || !deckNameInput.trim()}
                    onClick={() => void handleSaveDeck(true)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] hover:text-[#254E8A] disabled:opacity-45 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-100 dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {tr(locale, 'Save Custom Deck', '맞춤 덱 저장', 'Deck speichern')}
                  </button>
                )}
              </div>
            </div>

            {/* Saved Decks List */}
            {savedDecks.length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {tr(locale, 'No saved decks yet.', '저장된 덱 없음.', 'Noch keine Decks gespeichert.')}
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {savedDecks.map((deck) => {
                  const isLoaded = activeDeckId === deck.id;
                  const isConfirming = pendingDeleteId === deck.id;
                  return (
                    <li key={deck.id} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectSavedDeck(deck);
                            setPendingDeleteId(null);
                            setStatusMessage(null);
                          }}
                          className="min-w-0 flex-1 text-left group"
                        >
                          <p
                            className={`truncate text-xs font-semibold transition-colors ${
                              isLoaded
                                ? 'text-[#254E8A] dark:text-[#6EA3F2]'
                                : 'text-slate-900 group-hover:text-[#254E8A] dark:text-slate-100 dark:group-hover:text-[#6EA3F2]'
                            }`}
                          >
                            {deck.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {deck.kanaIds.length} {tr(locale, 'cards', '장', 'Karten')} ·{' '}
                            {directionShortLabel(deck.direction)}
                          </p>
                        </button>

                        <div className="flex shrink-0 items-center gap-1">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  void deleteFlashcardDeck(deck.id);
                                  if (activeDeckId === deck.id) onClearActiveDeck();
                                  setPendingDeleteId(null);
                                }}
                                className="rounded-lg bg-[#D14334] px-2 py-1 text-[11px] font-semibold text-white hover:bg-[#B63527]"
                              >
                                {tr(locale, 'Delete', '삭제', 'Löschen')}
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(null)}
                                className="rounded-lg px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                              >
                                {tr(locale, 'Cancel', '취소', 'Abbrechen')}
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectSavedDeck(deck);
                                  setPendingDeleteId(null);
                                }}
                                aria-label={tr(locale, `Load ${deck.name}`, `${deck.name} 불러오기`, `${deck.name} laden`)}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#254E8A] dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-[#6EA3F2]"
                              >
                                <FolderOpen className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(deck.id)}
                                aria-label={tr(locale, `Delete ${deck.name}`, `${deck.name} 삭제`, `${deck.name} löschen`)}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-[#FEF2F2] hover:text-[#D14334] dark:text-slate-500 dark:hover:bg-[#F27B6D]/15 dark:hover:text-[#F27B6D]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
