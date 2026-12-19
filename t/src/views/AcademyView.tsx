import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookOpenText,
  ChevronDown,
  ChevronUp,
  Compass,
  Gamepad2,
  GraduationCap,
  Grid3X3,
  Headphones,
  Layers,
  Mic,
  PenTool,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Square,
  Target,
  Trash2,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  HIRAGANA_WORDS,
  KATAKANA_THEMES,
  KATAKANA_WORDS,
  MIXED_SCRIPT_READINGS,
  PRACTICAL_CHALLENGES,
  SHORT_EXPRESSIONS,
} from '../data/corpus';
import {
  getLessonsForPath,
  PRONUNCIATION_LESSONS,
  WRITING_INTRO_SECTIONS,
} from '../data/curriculum';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  ESSENTIAL_EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
} from '../data/kanaInventory';
import type { CurriculumPathId, ExampleWord } from '../domain/types';
import { segmentMorae } from '../engine/mora';
import type { RecorderSessionHandle } from '../convergence/contracts';
import { makeCorpusEntityRef } from '../convergence/lexicalInterop';
import { useApp, type AcademySubTab } from '../context/AppContext';
import { formatMeaning, pickLocalized, t, tr } from '../i18n';
import { HandwritingCanvas } from '../components/HandwritingCanvas';
import { CompanionWordBridge } from '../components/CompanionBridge';
import { HanamaruStamp, SectionKanjiTag } from '../components/JapaneseAccents';
import {
  ACADEMY_PALETTE,
  CardsKarutaArt,
  GamesDarumaArt,
  LearnScrollArt,
  PracticeTargetArt,
  ToolsHankoArt,
  type AcademyVisualGroup,
} from '../components/JapaneseIllustrations';
import { ChartsView } from './ChartsView';
import { FlashcardsView } from './FlashcardsView';
import { GamesView } from './GamesView';
import { CustomPracticeStudio } from '../components/CustomPracticeStudio';

type ToolSubTab = 'charts' | 'reading' | 'pronunciation' | 'handwriting';

const TOOL_SUBTABS: ToolSubTab[] = ['charts', 'reading', 'pronunciation', 'handwriting'];

function isToolSubTab(tab: AcademySubTab): tab is ToolSubTab {
  return (TOOL_SUBTABS as string[]).includes(tab);
}

const RecordingAudioRow: React.FC<{
  label: string;
  blob: Blob;
  deleteLabel: string;
  onDelete: () => void;
}> = React.memo(({ label, blob, deleteLabel, onDelete }) => {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(blob);
    setBlobUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [blob]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-[#1A2232]">
      <span lang="ja" className="text-sm font-medium text-slate-900 dark:text-slate-50">
        {label}
      </span>
      <div className="flex items-center gap-2">
        {blobUrl && <audio controls src={blobUrl} className="h-8 max-w-[210px]" />}
        <button
          type="button"
          onClick={onDelete}
          aria-label={deleteLabel}
          className="rounded-lg p-1.5 text-[#D14334] hover:bg-[#FEF2F2] dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
});

export const AcademyView: React.FC<{ embedded?: boolean; hideSubNav?: boolean }> = ({
  embedded = false,
  hideSubNav = false,
}) => {
  const {
    state,
    academyTab,
    setAcademyTab,
    academyGamesOpen,
    setAcademyGamesOpen,
    pendingCustomLaunch,
    dueCount,
    audioCapabilities,
    readingKatakanaLabFlag,
    clearReadingKatakanaLabFlag,
    writingGuideOpen,
    setWritingGuideOpen,
    recordings,
    updateSettings,
    startLessonSession,
    startAdaptiveSession,
    openCharacterModal,
    playAudio,
    recordHandwritingPractice,
    saveVoiceRecording,
    deleteVoiceRecording,
    recorderPort,
  } = useApp();

  const locale = state.settings.locale;
  const [isGameActive, setIsGameActive] = useState(false);
  const [isCustomPracticeActive, setIsCustomPracticeActive] = useState(false);
  const [practiceSubMode, setPracticeSubMode] = useState<'custom' | 'drills'>('custom');
  const [lastToolTab, setLastToolTab] = useState<ToolSubTab>(() =>
    isToolSubTab(academyTab) ? academyTab : 'charts'
  );
  const tabButtonRefs = useRef<Partial<Record<AcademyVisualGroup, HTMLButtonElement | null>>>({});

  // Track last visited tool sub-tab so clicking "Tools" returns seamlessly
  useEffect(() => {
    if (isToolSubTab(academyTab)) {
      setLastToolTab(academyTab);
    }
  }, [academyTab]);

  // If a custom practice quick-launch arrives, ensure Custom Studio is active
  useEffect(() => {
    if (pendingCustomLaunch) {
      setPracticeSubMode('custom');
    }
  }, [pendingCustomLaunch]);

  // Reset active game flag when leaving Games tab
  useEffect(() => {
    if (!(academyTab === 'practice' && academyGamesOpen)) {
      setIsGameActive(false);
    }
  }, [academyTab, academyGamesOpen]);

  const activeVisualGroup: AcademyVisualGroup =
    academyTab === 'curriculum'
      ? 'learn'
      : academyTab === 'flashcards'
        ? 'cards'
        : academyTab === 'practice'
          ? academyGamesOpen
            ? 'games'
            : 'practice'
          : 'tools';

  // Keep active tab centered inside horizontal mobile tab strip
  useEffect(() => {
    const el = tabButtonRefs.current[activeVisualGroup];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeVisualGroup]);

  // Reading Academy & Katakana Lab controls
  const [readingCat, setReadingCat] = useState<'words' | 'expressions' | 'mixed' | 'practical' | 'katakana_lab'>('words');
  const [readingSearch, setReadingSearch] = useState('');
  const [showRomaji, setShowRomaji] = useState(false);
  const [showMora, setShowMora] = useState(true);
  const [showConventional, setShowConventional] = useState(true);

  // Katakana Lab controls (inside Reading)
  const [kataTheme, setKataTheme] = useState<string>('all');

  // Sync deep-link hint (#kana/katakana_lab) into Reading category
  useEffect(() => {
    if (readingKatakanaLabFlag && academyTab === 'reading') {
      setReadingCat('katakana_lab');
      clearReadingKatakanaLabFlag();
    }
  }, [readingKatakanaLabFlag, academyTab, clearReadingKatakanaLabFlag]);

  // Pronunciation & Local Recorder controls
  const [activePronId, setActivePronId] = useState(PRONUNCIATION_LESSONS[0].id);
  const [recordingPhrase, setRecordingPhrase] = useState('きって · きて');
  const [isRecording, setIsRecording] = useState(false);
  const [recError, setRecError] = useState<string | null>(null);
  const recorderRef = useRef<RecorderSessionHandle | null>(null);

  // Handwriting controls
  const [hwScript, setHwScript] = useState<'hiragana' | 'katakana'>('hiragana');
  const [hwKanaId, setHwKanaId] = useState('hira:a');

  useEffect(() => {
    return () => {
      recorderRef.current?.cancel();
    };
  }, []);

  const pathLessons = useMemo(
    () => getLessonsForPath(state.settings.preferredPath),
    [state.settings.preferredPath]
  );

  const readingItems = useMemo<ExampleWord[]>(() => {
    const base =
      readingCat === 'words'
        ? [...HIRAGANA_WORDS, ...KATAKANA_WORDS]
        : readingCat === 'expressions'
          ? SHORT_EXPRESSIONS
          : readingCat === 'mixed'
            ? MIXED_SCRIPT_READINGS
            : PRACTICAL_CHALLENGES;
    const q = readingSearch.trim().toLowerCase();
    if (!q) return base.slice(0, 80);
    return base.filter(
      (w) =>
        w.kana.includes(q) ||
        w.romaji.toLowerCase().includes(q) ||
        w.meaning.en.toLowerCase().includes(q) ||
        w.meaning.ko.includes(q) ||
        (w.meaning.de?.toLowerCase().includes(q) ?? false) ||
        (w.conventional && w.conventional.includes(q))
    );
  }, [readingCat, readingSearch]);

  const katakanaFiltered = useMemo(() => {
    if (kataTheme === 'all') return KATAKANA_WORDS.slice(0, 60);
    return KATAKANA_WORDS.filter((w) => w.theme === kataTheme);
  }, [kataTheme]);

  const hwPool = useMemo(
    () =>
      hwScript === 'hiragana'
        ? [...BASIC_HIRAGANA, ...MODIFIED_HIRAGANA]
        : [...BASIC_KATAKANA, ...MODIFIED_KATAKANA],
    [hwScript]
  );

  const activeHwKana = KANA_BY_ID[hwKanaId] ?? hwPool[0];
  const activePronLesson =
    PRONUNCIATION_LESSONS.find((p) => p.id === activePronId) ?? PRONUNCIATION_LESSONS[0];

  const handleToggleRecording = async () => {
    setRecError(null);
    if (isRecording) {
      const result = await recorderRef.current?.stop();
      recorderRef.current = null;
      setIsRecording(false);
      if (result) {
        await saveVoiceRecording({
          label: recordingPhrase,
          kanaText: recordingPhrase,
          mimeType: result.mimeType,
          blob: result.blob,
          durationMs: result.durationMs,
        });
      }
      return;
    }

    const started = await recorderPort.startRecording();
    if (!started.ok) {
      setRecError(started.reason);
      return;
    }
    recorderRef.current = started.session;
    setIsRecording(true);
  };

  const activeTheme = ACADEMY_PALETTE[activeVisualGroup];

  const visualTabs: {
    id: AcademyVisualGroup;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    onSelect: () => void;
  }[] = [
    {
      id: 'learn',
      label: tr(locale, 'Learn', '학습', 'Lernen'),
      icon: GraduationCap,
      onSelect: () => {
        setAcademyGamesOpen(false);
        setAcademyTab('curriculum');
      },
    },
    {
      id: 'practice',
      label: tr(locale, 'Practice', '연습', 'Üben'),
      icon: Target,
      onSelect: () => {
        setAcademyGamesOpen(false);
        setAcademyTab('practice');
      },
    },
    {
      id: 'games',
      label: tr(locale, 'Games', '게임', 'Spiele'),
      icon: Gamepad2,
      onSelect: () => {
        setAcademyTab('practice');
        setAcademyGamesOpen(true);
      },
    },
    {
      id: 'cards',
      label: tr(locale, 'Cards', '카드', 'Karten'),
      icon: Layers,
      onSelect: () => {
        setAcademyGamesOpen(false);
        setAcademyTab('flashcards');
      },
    },
    {
      id: 'tools',
      label: tr(locale, 'Tools', '도구', 'Werkzeuge'),
      icon: Compass,
      onSelect: () => {
        setAcademyGamesOpen(false);
        setAcademyTab(lastToolTab);
      },
    },
  ];

  const toolItems: {
    id: ToolSubTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'charts', label: tr(locale, 'Charts', '문자표', 'Tabellen'), icon: Grid3X3 },
    { id: 'reading', label: tr(locale, 'Reading', '읽기', 'Lesen'), icon: BookOpenText },
    { id: 'pronunciation', label: tr(locale, 'Audio', '발음', 'Audio'), icon: Volume2 },
    { id: 'handwriting', label: tr(locale, 'Writing', '필기', 'Schreiben'), icon: PenTool },
  ];

  const showSectionBanner =
    !isGameActive &&
    !isCustomPracticeActive &&
    !(activeVisualGroup === 'practice' && isCustomPracticeActive);

  return (
    <div
      className={
        embedded
          ? 'space-y-5'
          : 'mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 sm:py-6 lg:px-8'
      }
    >
      {/* 5-Tab Color-Coded Japanese Ink Navigation */}
      {(!embedded || !hideSubNav) && (
        <header className="space-y-3.5">
          {!hideSubNav && (
            <div className="relative">
              <nav
                aria-label={tr(locale, 'Kana Academy sections', '가나 아카데미 메뉴', 'Kana-Academy-Bereiche')}
                className="scrollbar-none flex items-center gap-1.5 overflow-x-auto scroll-smooth pb-1 pr-6 sm:grid sm:grid-cols-5 sm:gap-2 sm:overflow-visible sm:pb-0 sm:pr-0"
              >
                {visualTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeVisualGroup === tab.id;
                  const palette = ACADEMY_PALETTE[tab.id];
                  return (
                    <button
                      key={tab.id}
                      ref={(node) => {
                        tabButtonRefs.current[tab.id] = node;
                      }}
                      type="button"
                      onClick={tab.onSelect}
                      aria-current={active ? 'page' : undefined}
                      className={`group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#254E8A] sm:px-3 sm:text-[13px] lg:text-sm dark:focus-visible:ring-[#6EA3F2] ${
                        active
                          ? palette.activeTab
                          : 'border-slate-200/80 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-[#1A2232] dark:hover:text-slate-50'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          active
                            ? palette.iconBg
                            : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200/70 group-hover:text-slate-700 dark:bg-[#1A2232] dark:text-slate-400 dark:group-hover:text-slate-200'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#F8FAFC] to-transparent sm:hidden dark:from-[#0B0F17]"
              />
            </div>
          )}

          {/* Compact Illustrated Section Banner */}
          {!embedded && showSectionBanner && (
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${activeTheme.bannerBg}`}
            >
              <div className="flex items-center gap-3">
                {activeVisualGroup === 'learn' && <LearnScrollArt className="h-10 w-10 shrink-0" />}
                {activeVisualGroup === 'practice' && <PracticeTargetArt className="h-10 w-10 shrink-0" />}
                {activeVisualGroup === 'games' && <GamesDarumaArt className="h-10 w-10 shrink-0" />}
                {activeVisualGroup === 'cards' && <CardsKarutaArt className="h-10 w-10 shrink-0" />}
                {activeVisualGroup === 'tools' && <ToolsHankoArt className="h-10 w-10 shrink-0" />}
                <div>
                  <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                    {activeVisualGroup === 'learn' && (
                      <>
                        {tr(locale, 'Kana Curriculum', '가나 커리큘럼', 'Kana-Lehrplan')}
                        <SectionKanjiTag kanji="課程" />
                      </>
                    )}
                    {activeVisualGroup === 'practice' && (
                      <>
                        {tr(locale, 'Kana Practice', '가나 연습', 'Kana-Training')}
                        <SectionKanjiTag kanji="練習" />
                      </>
                    )}
                    {activeVisualGroup === 'games' && (
                      <>
                        {tr(locale, 'Arcade Games', '아케이드 게임', 'Arcade-Spiele')}
                        <SectionKanjiTag kanji="遊戯" />
                      </>
                    )}
                    {activeVisualGroup === 'cards' && (
                      <>
                        {tr(locale, 'Flashcards', '플래시카드', 'Lernkarten')}
                        <SectionKanjiTag kanji="札" />
                      </>
                    )}
                    {activeVisualGroup === 'tools' && (
                      <>
                        {tr(locale, 'Study Tools', '학습 도구', 'Lernwerkzeuge')}
                        <SectionKanjiTag kanji="道具" />
                      </>
                    )}
                  </h1>
                </div>
              </div>

              {/* Contextual 2-way switcher right in header for Practice */}
              {activeVisualGroup === 'practice' && (
                <div
                  role="tablist"
                  aria-label={tr(locale, 'Practice mode', '연습 모드', 'Übungsmodus')}
                  className="inline-flex items-center rounded-xl border border-[#D14334]/20 bg-white/90 p-1 dark:border-[#F27B6D]/25 dark:bg-[#0F1522]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={practiceSubMode === 'custom'}
                    onClick={() => setPracticeSubMode('custom')}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      practiceSubMode === 'custom'
                        ? 'bg-[#D14334] text-white dark:bg-[#F27B6D] dark:text-[#0B0F17]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    {tr(locale, 'Custom Studio', '맞춤 스튜디오', 'Custom-Studio')}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={practiceSubMode === 'drills'}
                    onClick={() => setPracticeSubMode('drills')}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      practiceSubMode === 'drills'
                        ? 'bg-[#D14334] text-white dark:bg-[#F27B6D] dark:text-[#0B0F17]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5" />
                    {tr(locale, 'Smart Drills', '스마트 훈련', 'Smarte Drills')}
                  </button>
                </div>
              )}

              {/* Contextual 4-icon sub-switcher right in header for Tools */}
              {activeVisualGroup === 'tools' && (
                <div
                  role="tablist"
                  aria-label={tr(locale, 'Tools', '도구', 'Werkzeuge')}
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#6D28D9]/20 bg-white/90 p-1 dark:border-[#A78BFA]/25 dark:bg-[#0F1522]"
                >
                  {toolItems.map((tool) => {
                    const TIcon = tool.icon;
                    const active = academyTab === tool.id;
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setAcademyTab(tool.id)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#6D28D9] text-white dark:bg-[#A78BFA] dark:text-[#0B0F17]'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50'
                        }`}
                      >
                        <TIcon className="h-3.5 w-3.5" />
                        <span>{tool.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Embedded mode fallback switcher for Tools / Practice when header banner is hidden */}
          {embedded && !hideSubNav && activeVisualGroup === 'practice' && !isCustomPracticeActive && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPracticeSubMode('custom')}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  practiceSubMode === 'custom'
                    ? 'border-[#D14334] bg-[#D14334] text-white dark:border-[#F27B6D] dark:bg-[#F27B6D] dark:text-[#0B0F17]'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{tr(locale, 'Custom Studio', '맞춤 스튜디오', 'Custom-Studio')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPracticeSubMode('drills')}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  practiceSubMode === 'drills'
                    ? 'border-[#D14334] bg-[#D14334] text-white dark:border-[#F27B6D] dark:bg-[#F27B6D] dark:text-[#0B0F17]'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                <span>{tr(locale, 'Smart Drills', '스마트 훈련', 'Smarte Drills')}</span>
              </button>
            </div>
          )}

          {embedded && !hideSubNav && activeVisualGroup === 'tools' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {toolItems.map((tool) => {
                const TIcon = tool.icon;
                const active = academyTab === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setAcademyTab(tool.id)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#6D28D9] bg-[#6D28D9] text-white dark:border-[#A78BFA] dark:bg-[#A78BFA] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300'
                    }`}
                  >
                    <TIcon className="h-3.5 w-3.5" />
                    <span>{tool.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </header>
      )}

      {/* TOOLS: CHARTS */}
      {academyTab === 'charts' && <ChartsView embedded />}

      {/* CARDS: FLASHCARDS */}
      {academyTab === 'flashcards' && <FlashcardsView />}

      {/* DEDICATED GAMES TAB */}
      {academyTab === 'practice' && academyGamesOpen && (
        <GamesView embedded onGameActiveChange={setIsGameActive} />
      )}

      {/* PRACTICE TAB (2-way clean switcher: Custom Studio vs Smart Drills) */}
      {academyTab === 'practice' && !academyGamesOpen && (
        <div className="space-y-6">
          {practiceSubMode === 'custom' ? (
            <CustomPracticeStudio onSessionActiveChange={setIsCustomPracticeActive} />
          ) : (
            <section aria-labelledby="practice-modes-heading" className="space-y-4">
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    purpose: 'smart_daily' as const,
                    label: t(locale, 'hub.mode.smart'),
                    desc: tr(
                      locale,
                      'Due reviews + confusions + new kana.',
                      '복습·혼동 문자·새 글자 자동 조합',
                      'Fällige Reviews + Verwechslungen + neue Kana.'
                    ),
                    icon: Sparkles,
                    accent: 'bg-[#EFF5FF] text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#93BCFA]',
                    disabled: false,
                  },
                  {
                    purpose: 'due_reviews' as const,
                    label: `${t(locale, 'hub.mode.reviews')} (${dueCount})`,
                    desc:
                      dueCount > 0
                        ? tr(
                            locale,
                            'Characters scheduled due now.',
                            '지금 복습 예정인 글자',
                            'Jetzt fällige Zeichen.'
                          )
                        : tr(
                            locale,
                            'All caught up.',
                            '예정된 복습 없음',
                            'Alles erledigt.'
                          ),
                    icon: RotateCcw,
                    accent: 'bg-[#FEF2F2] text-[#C23B2B] dark:bg-[#F27B6D]/15 dark:text-[#FCA59A]',
                    disabled: dueCount === 0,
                  },
                  {
                    purpose: 'weakness' as const,
                    label: t(locale, 'hub.mode.weakness'),
                    desc: tr(
                      locale,
                      'Similar pairs (シ/ツ, ぬ/め) & misses.',
                      '혼동 문자(シ/ツ, ぬ/め) & 오답 보강',
                      'Ähnliche Paare (シ/ツ, ぬ/め) & Fehler.'
                    ),
                    icon: Target,
                    accent: 'bg-[#FFFBEB] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]',
                    disabled: false,
                  },
                  {
                    purpose: 'reading' as const,
                    label: t(locale, 'hub.mode.reading'),
                    desc: tr(
                      locale,
                      'Real Japanese words without romaji.',
                      '로마자 없이 실제 단어 읽기',
                      'Echte Wörter ohne Rōmaji lesen.'
                    ),
                    icon: BookOpen,
                    accent: 'bg-[#ECFDF5] text-[#1F7A54] dark:bg-[#4FD19B]/15 dark:text-[#7CE4B8]',
                    disabled: false,
                  },
                  {
                    purpose: 'listening' as const,
                    label: t(locale, 'hub.mode.listening'),
                    desc: audioCapabilities.hasJapaneseVoice
                      ? tr(
                          locale,
                          'Identify spoken kana by ear.',
                          '음성을 듣고 가나 맞히기',
                          'Gesprochene Kana nach Gehör erkennen.'
                        )
                      : tr(
                          locale,
                          'Japanese voice unavailable on this device.',
                          '기기에 일본어 음성이 없습니다.',
                          'Keine japanische Stimme verfügbar.'
                        ),
                    icon: Headphones,
                    accent: 'bg-[#F5F3FF] text-[#6D28D9] dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]',
                    disabled: !audioCapabilities.hasJapaneseVoice,
                  },
                  {
                    purpose: 'practice_no_schedule' as const,
                    label: t(locale, 'hub.mode.free'),
                    desc: tr(
                      locale,
                      'Warm up without changing FSRS dates.',
                      '복습 일정 영향 없는 가벼운 연습',
                      'Freies Aufwärmen ohne FSRS-Änderung.'
                    ),
                    icon: Zap,
                    accent: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
                    disabled: false,
                  },
                ].map(({ purpose, label, desc, icon: Icon, accent, disabled }) => (
                  <button
                    key={purpose}
                    type="button"
                    disabled={disabled}
                    onClick={() => void startAdaptiveSession({ purpose })}
                    className="app-card group flex flex-col items-start justify-between p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D14334]/45 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0 dark:hover:border-[#F27B6D]/45"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${accent}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#D14334] dark:text-slate-500 dark:group-hover:text-[#F27B6D]" />
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{label}</p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 1: STRUCTURED CURRICULUM */}
      {academyTab === 'curriculum' && (
        <div className="space-y-6">
          <div className="app-card space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'curriculum.pathLabel')}
                <SectionKanjiTag kanji="課程" />
              </h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'hiragana-first', key: 'curriculum.path.hiraganaFirst' },
                    { id: 'katakana-first', key: 'curriculum.path.katakanaFirst' },
                    { id: 'parallel', key: 'curriculum.path.parallel' },
                  ] as { id: CurriculumPathId; key: Parameters<typeof t>[1] }[]
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => void updateSettings({ preferredPath: p.id })}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      state.settings.preferredPath === p.id
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-[#254E8A]/45 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:border-[#6EA3F2]/50 dark:hover:text-slate-50'
                    }`}
                  >
                    {t(locale, p.key)}
                  </button>
                ))}
              </div>
            </div>

            {/* On-demand collapsible Beginner Writing & Sound Guide */}
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setWritingGuideOpen(!writingGuideOpen)}
                aria-expanded={writingGuideOpen}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {writingGuideOpen
                    ? tr(locale, 'Hide Writing & Sound Guide', '문자 입문 가이드 닫기', 'Schrift- & Laut-Leitfaden ausblenden')
                    : tr(
                        locale,
                        'Writing & Sound Guide',
                        '문자 입문 가이드 (히라가나·가타카나·모라)',
                        'Schrift- & Laut-Leitfaden'
                      )}
                </span>
                {writingGuideOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              {writingGuideOpen && (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {WRITING_INTRO_SECTIONS.map((sec) => (
                    <article
                      key={sec.id}
                      className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]"
                    >
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        {pickLocalized(locale, sec.title)}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {pickLocalized(locale, sec.body)}
                      </p>
                      {sec.example && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 dark:border-slate-800 dark:bg-[#131924]">
                          <div className="min-w-0">
                            <p lang="ja" className="text-sm font-medium text-slate-900 dark:text-slate-50">
                              {sec.example.sentence}
                            </p>
                            <p lang="ja" className="text-[11px] text-slate-500 dark:text-slate-400">
                              {sec.example.conventional}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => playAudio(sec.example!.sentence)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
                          >
                            <Volume2 className="h-3 w-3" />
                            {t(locale, 'common.listen')}
                          </button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {pathLessons.map((lesson, index) => {
              const prog = state.lessons[lesson.id];
              const status = prog?.status ?? 'not_started';
              const previewKana = lesson.introducedUnitIds
                .slice(0, 10)
                .map((id) => KANA_BY_ID[id])
                .filter(Boolean);

              return (
                <article
                  key={lesson.id}
                  className="app-card flex flex-col justify-between p-5 transition-all hover:border-[#254E8A]/40 hover:shadow-md dark:hover:border-[#6EA3F2]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>
                        {tr(locale, `Lesson ${index + 1}`, `레슨 ${index + 1}`, `Lektion ${index + 1}`)} · ~
                        {lesson.estimatedMinutes} {t(locale, 'curriculum.minutes')}
                      </span>
                      <span
                        className={
                          status === 'completed'
                            ? 'inline-flex items-center gap-1 font-semibold text-[#D14334] dark:text-[#F27B6D]'
                            : ''
                        }
                      >
                        {status === 'completed' && state.settings.gamificationEnabled && (
                          <HanamaruStamp size="xs" />
                        )}
                        {status === 'completed'
                          ? t(locale, 'curriculum.status.completed')
                          : status === 'in_progress'
                            ? t(locale, 'curriculum.status.inProgress')
                            : t(locale, 'curriculum.status.notStarted')}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-slate-50">
                      {pickLocalized(locale, lesson.title)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {pickLocalized(locale, lesson.objective)}
                    </p>

                    {previewKana.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {previewKana.map((k) => (
                          <button
                            key={k.id}
                            type="button"
                            lang="ja"
                            onClick={() => openCharacterModal(k.id)}
                            title={`${k.char} (${k.romaji})`}
                            className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-sm font-medium text-slate-900 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-100 dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                          >
                            {k.char}
                          </button>
                        ))}
                        {lesson.introducedUnitIds.length > 10 && (
                          <span className="self-center px-1 font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                            +{lesson.introducedUnitIds.length - 10}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {prog?.lastScorePercent !== undefined
                        ? `${tr(locale, 'Last score', '최근 점수', 'Letztes Ergebnis')}: ${prog.lastScorePercent}%`
                        : `${lesson.introducedUnitIds.length} ${tr(locale, 'units', '단위', 'Einheiten')}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => void startLessonSession(lesson.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {status === 'completed'
                        ? t(locale, 'curriculum.repeatLesson')
                        : t(locale, 'curriculum.startLesson')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: PRONUNCIATION + LOCAL SHADOWING RECORDER */}
      {academyTab === 'pronunciation' && (
        <div className="space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            {t(locale, 'pron.title')}
          </h2>

          <div className="flex flex-wrap gap-2">
            {PRONUNCIATION_LESSONS.map((pl) => (
              <button
                key={pl.id}
                type="button"
                onClick={() => setActivePronId(pl.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activePronLesson.id === pl.id
                    ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#254E8A]/45 hover:text-slate-900 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:border-[#6EA3F2]/50'
                }`}
              >
                {pickLocalized(locale, pl.title)}
              </button>
            ))}
          </div>

          <div className="app-card space-y-5 p-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                {pickLocalized(locale, activePronLesson.title)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pickLocalized(locale, activePronLesson.summary)}
              </p>
            </div>

            <ul className="space-y-2 text-sm text-slate-900 dark:text-slate-100">
              {activePronLesson.keyPoints.map((kp, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#EFF5FF] text-[11px] font-bold text-[#254E8A] dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]">
                    {i + 1}
                  </span>
                  <span>{pickLocalized(locale, kp)}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
              <p className="text-xs font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
                {tr(locale, 'Pronunciation Tip', '발음 팁', 'Aussprache-Tipp')}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {locale === 'ko'
                  ? activePronLesson.koGuidance
                  : locale === 'de'
                    ? activePronLesson.deGuidance
                    : activePronLesson.enGuidance}
              </p>
            </div>

            {/* Interactive Mora Contrast Pairs */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {tr(locale, 'Minimal Contrast Pairs', '최소 대립쌍 비교', 'Minimalpaare')}
              </h4>
              <div className="grid gap-3 md:grid-cols-2">
                {activePronLesson.contrastPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {[pair.left, pair.right].map((side, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#131924]"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span lang="ja" className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                              {side.kana}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setRecordingPhrase(side.kana);
                                playAudio(side.kana);
                              }}
                              aria-label={tr(locale, `Play ${side.kana}`, `${side.kana} 발음 듣기`, `${side.kana} anhören`)}
                              className="rounded-lg p-1 text-[#254E8A] transition-colors hover:bg-[#EFF5FF] dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                            {side.romaji}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {side.morae.map((m, mIdx) => (
                              <span
                                key={mIdx}
                                lang="ja"
                                className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                          <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                            {pickLocalized(locale, side.meaning)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {pickLocalized(locale, pair.explanation)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Local Speech Shadowing Studio */}
          <div className="app-card space-y-4 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                {t(locale, 'pron.recorderTitle')}
              </h3>
              <button
                type="button"
                onClick={() => playAudio(recordingPhrase)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Volume2 className="h-3.5 w-3.5" />
                {t(locale, 'pron.compareRef')}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={recordingPhrase}
                onChange={(e) => setRecordingPhrase(e.target.value)}
                aria-label={tr(locale, 'Shadowing phrase', '따라 말하기 문구', 'Nachsprech-Phrase')}
                className="min-w-[200px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:focus:border-[#6EA3F2]"
              />
              <button
                type="button"
                disabled={!recorderPort.isSupported()}
                onClick={() => void handleToggleRecording()}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-45 ${
                  isRecording
                    ? 'bg-[#D14334] hover:bg-[#B63527]'
                    : 'bg-[#254E8A] hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]'
                }`}
              >
                {isRecording ? <Square className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                {isRecording ? t(locale, 'pron.stopRec') : t(locale, 'pron.startRec')}
              </button>
            </div>

            {recError && (
              <p className="text-xs text-[#D14334] dark:text-[#F27B6D]">{recError}</p>
            )}

            {recordings.length > 0 && (
              <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                {recordings.slice(0, 8).map((rec) => (
                  <RecordingAudioRow
                    key={rec.recordingId}
                    label={rec.label}
                    blob={rec.blob}
                    deleteLabel={t(locale, 'pron.deleteRec')}
                    onDelete={() => void deleteVoiceRecording(rec.recordingId)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: READING & KATAKANA LAB */}
      {academyTab === 'reading' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {t(locale, 'reading.title')}
            </h2>
            <button
              type="button"
              onClick={() => void startAdaptiveSession({ purpose: 'reading' })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#254E8A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              <BookOpen className="h-4 w-4" />
              {tr(locale, 'Start Reading Drill', '읽기 훈련 시작', 'Lesetraining starten')}
            </button>
          </div>

          <div className="app-card flex flex-wrap items-center justify-between gap-3 p-3.5">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'words', key: 'reading.tab.words' },
                  { id: 'expressions', key: 'reading.tab.expressions' },
                  { id: 'mixed', key: 'reading.tab.mixed' },
                  { id: 'practical', key: 'reading.tab.practical' },
                  { id: 'katakana_lab', key: 'academy.tab.katakanaLab' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReadingCat(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    readingCat === tab.id
                      ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {t(locale, tab.key)}
                </button>
              ))}
            </div>

            {readingCat !== 'katakana_lab' && (
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <input
                  type="search"
                  value={readingSearch}
                  onChange={(e) => setReadingSearch(e.target.value)}
                  placeholder={t(locale, 'common.search')}
                  className="w-44 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:bg-white dark:focus:bg-[#131924] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={showRomaji}
                    onChange={(e) => setShowRomaji(e.target.checked)}
                    className="accent-[#254E8A] dark:accent-[#6EA3F2]"
                  />
                  {t(locale, 'reading.showRomaji')}
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={showMora}
                    onChange={(e) => setShowMora(e.target.checked)}
                    className="accent-[#254E8A] dark:accent-[#6EA3F2]"
                  />
                  {t(locale, 'reading.showMora')}
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={showConventional}
                    onChange={(e) => setShowConventional(e.target.checked)}
                    className="accent-[#254E8A] dark:accent-[#6EA3F2]"
                  />
                  {t(locale, 'reading.showConventional')}
                </label>
              </div>
            )}
          </div>

          {readingCat === 'katakana_lab' ? (
            <div className="space-y-6">
              <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                <div className="app-card p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                    {t(locale, 'kataLab.title')}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(locale, 'kataLab.subtitle')}
                  </p>

                  <h4 className="mt-5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {tr(
                      locale,
                      'Essential Extended Katakana (14)',
                      '필수 확장 가타카나 (14)',
                      'Wichtige erweiterte Katakana (14)'
                    )}
                  </h4>
                  <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {ESSENTIAL_EXTENDED_KATAKANA.map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => openCharacterModal(k.id)}
                        className="rounded-xl border border-slate-200 bg-slate-50 py-2 text-center transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                      >
                        <p lang="ja" className="text-base font-semibold text-slate-900 dark:text-slate-50">
                          {k.char}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{k.romaji}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#254E8A]/20 bg-[#EFF5FF]/70 p-6 dark:border-[#6EA3F2]/25 dark:bg-[#6EA3F2]/10">
                  <div>
                    <h3 className="text-lg font-bold text-[#254E8A] dark:text-[#6EA3F2]">
                      {t(locale, 'kataLab.unseenTitle')}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(locale, 'kataLab.unseenDesc')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      void startAdaptiveSession({
                        purpose: 'reading',
                        scriptFilter: 'katakana',
                        title: {
                          en: 'Unseen Katakana Decoding Challenge',
                          ko: '미학습 가타카나 해독 챌린지',
                          de: 'Unbekannte Katakana-Dekodier-Challenge',
                        },
                        maxItems: 10,
                      })
                    }
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                  >
                    <Play className="h-4 w-4" />
                    {t(locale, 'kataLab.launchDecode')}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setKataTheme('all')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    kataTheme === 'all'
                      ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {tr(locale, `All (${KATAKANA_WORDS.length})`, `전체 (${KATAKANA_WORDS.length})`, `Alle (${KATAKANA_WORDS.length})`)}
                </button>
                {KATAKANA_THEMES.map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setKataTheme(th.id)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                      kataTheme === th.id
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {pickLocalized(locale, th.label)}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {katakanaFiltered.map((w) => {
                  const meaning = formatMeaning(w.meaning, state.settings.translationDisplay, locale);
                  return (
                    <div
                      key={w.id}
                      className="app-card p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p lang="ja" className="text-xl font-medium text-slate-900 dark:text-slate-50">
                          {w.kana}
                        </p>
                        <button
                          type="button"
                          onClick={() => playAudio(w.kana)}
                          aria-label={tr(locale, `Play ${w.kana}`, `${w.kana} 발음 듣기`, `${w.kana} anhören`)}
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:text-slate-400 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[#254E8A] dark:text-[#6EA3F2]">{w.romaji}</p>
                      {meaning && (
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{meaning}</p>
                      )}
                      {w.originNote && (
                        <p className="mt-2 border-t border-slate-100 pt-1.5 text-[11px] text-amber-700 dark:border-slate-800 dark:text-amber-400">
                          {pickLocalized(locale, w.originNote)}
                        </p>
                      )}
                      <div className="mt-2 border-t border-slate-100 pt-2 dark:border-slate-800">
                        <CompanionWordBridge
                          term={w.conventional ?? w.kana}
                          kana={w.kana}
                          sourceRef={makeCorpusEntityRef(w)}
                          compact
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {readingItems.map((w) => {
                const meaning = formatMeaning(w.meaning, state.settings.translationDisplay, locale);
                const morae = segmentMorae(w.kana);
                return (
                  <div
                    key={w.id}
                    className="app-card flex flex-col justify-between p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p lang="ja" className="text-xl font-medium text-slate-900 dark:text-slate-50">
                            {showMora ? morae.join('·') : w.kana}
                          </p>
                          {showConventional && w.conventional && (
                            <p lang="ja" className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                              {w.conventional}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => playAudio(w.kana)}
                          aria-label={tr(locale, `Listen to ${w.kana}`, `${w.kana} 듣기`, `${w.kana} anhören`)}
                          className="shrink-0 rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-[#EFF5FF] hover:text-[#254E8A] dark:text-slate-400 dark:hover:bg-[#6EA3F2]/15 dark:hover:text-[#6EA3F2]"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      {showRomaji && (
                        <p className="mt-1 font-mono text-xs text-[#254E8A] dark:text-[#6EA3F2]">
                          {w.romaji}
                        </p>
                      )}
                      {meaning && (
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{meaning}</p>
                      )}
                    </div>
                    <div className="mt-3 space-y-2 border-t border-slate-100 pt-2 dark:border-slate-800">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>{w.moraCount} {tr(locale, 'morae', '모라', 'Moren')}</span>
                        {w.note && <span className="max-w-[180px] truncate">{pickLocalized(locale, w.note)}</span>}
                      </div>
                      <CompanionWordBridge
                        term={w.conventional ?? w.kana}
                        kana={w.kana}
                        sourceRef={makeCorpusEntityRef(w)}
                        compact
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: HANDWRITING */}
      {academyTab === 'handwriting' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {t(locale, 'handwriting.title')}
            </h2>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setHwScript('hiragana');
                  setHwKanaId('hira:a');
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  hwScript === 'hiragana'
                    ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tr(locale, 'Hiragana (71)', '히라가나 (71)', 'Hiragana (71)')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHwScript('katakana');
                  setHwKanaId('kata:a');
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  hwScript === 'katakana'
                    ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131924] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tr(locale, 'Katakana (71)', '가타카나 (71)', 'Katakana (71)')}
              </button>
            </div>
          </div>

          <div className="app-card p-6">
            <HandwritingCanvas
              kana={activeHwKana}
              locale={locale}
              reducedMotion={state.settings.reducedMotion}
              onSelfAssess={recordHandwritingPractice}
            />
          </div>

          <div className="app-card p-4">
            <p className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {tr(locale, 'Select Kana', '글자 선택', 'Kana auswählen')}
            </p>
            <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-12 md:grid-cols-15">
              {hwPool.map((k) => {
                const active = k.id === activeHwKana.id;
                return (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setHwKanaId(k.id)}
                    className={`rounded-xl border py-1.5 text-center transition-colors ${
                      active
                        ? 'border-[#254E8A] bg-[#254E8A] text-white dark:border-[#6EA3F2] dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                        : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-800 dark:bg-[#1A2232] dark:text-slate-100 dark:hover:border-[#6EA3F2]'
                    }`}
                  >
                    <span lang="ja" className="block text-base font-medium">
                      {k.char}
                    </span>
                    <span className="block font-mono text-[10px] opacity-75">{k.romaji}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
