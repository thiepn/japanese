import React, { useEffect, useId, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarCheck2,
  Check,
  ChevronDown,
  Dumbbell,
  Globe,
  Keyboard,
  Library,
  Moon,
  RotateCw,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  Type,
  Volume2,
} from 'lucide-react';
import {
  FuriganaMode,
  LearnerSettings,
  PrimaryDestinationId,
  RomajiInputMode,
  UiLanguage,
} from '../types/curriculum';
import { getUiStrings, t3 } from '../utils/i18n';
import {
  PRIMARY_NAV_REGISTRY,
  getPrimaryNavAriaLabel,
  getPrimaryNavLabel,
  isFocusedActivityScreen,
  resolvePrimaryDestination,
} from '../utils/navigation';
import { PWAInstallButton } from './PWAInstallPrompt';

export type AppScreen =
  | 'today'
  | 'workout'
  | 'learn'
  | 'unit'
  | 'practice'
  | 'review'
  | 'library'
  | 'progress'
  | 'study'
  | 'settings'
  // Legacy aliases retained for deep-link & compatibility safety
  | 'home'
  | 'curriculum'
  | 'grammar'
  | 'reading'
  | 'assessments';

interface TopNavProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onOpenSearch: () => void;
  dueCount: number;
  uiLanguage?: UiLanguage;
  onChangeUiLanguage?: (lang: UiLanguage) => void;
  onToggleUiLanguage?: () => void;
  focusedMode?: boolean;
  settings?: LearnerSettings;
  onUpdateSettings?: (partial: Partial<LearnerSettings>) => void;
}

const DESTINATION_ICONS: Record<PrimaryDestinationId, React.ComponentType<{ className?: string }>> = {
  today: CalendarCheck2,
  learn: BookOpen,
  practice: Dumbbell,
  review: RotateCw,
  library: Library,
};

const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: UiLanguage;
  shortLabel: string;
  nativeLabel: string;
  tag: string;
}> = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', tag: 'EN' },
  { code: 'ko', shortLabel: '한국어', nativeLabel: '한국어', tag: 'KO' },
  { code: 'de', shortLabel: 'DE', nativeLabel: 'Deutsch', tag: 'DE' },
];

const AUDIO_SPEED_OPTIONS: ReadonlyArray<number> = [0.75, 0.9, 1.0, 1.15];

export const TopNav: React.FC<TopNavProps> = ({
  activeScreen,
  onNavigate,
  onOpenSearch,
  dueCount,
  uiLanguage = 'en',
  onChangeUiLanguage,
  onToggleUiLanguage,
  focusedMode,
  settings,
  onUpdateSettings,
}) => {
  const ui = getUiStrings(uiLanguage);
  const activeDestination = resolvePrimaryDestination(activeScreen);
  const hideBottomNav = focusedMode ?? isFocusedActivityScreen(activeScreen);

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [quickControlsOpen, setQuickControlsOpen] = useState(false);
  const langTriggerRef=useRef<HTMLButtonElement|null>(null);
  const langMenuId=useId();
  const quickMenuId=useId();
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const quickControlsRef = useRef<HTMLDivElement | null>(null);
  const quickTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setLangMenuOpen(false);
    setQuickControlsOpen(false);
  }, [activeScreen]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLangMenuOpen(false);
        langTriggerRef.current?.focus();
      }
    };
    const frame=requestAnimationFrame(()=>langMenuRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus());
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    if (!quickControlsOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (quickControlsRef.current && !quickControlsRef.current.contains(e.target as Node)) {
        setQuickControlsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickControlsOpen(false);
        quickTriggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [quickControlsOpen]);

  const activeLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === uiLanguage) || LANGUAGE_OPTIONS[0];

  const handleSelectLanguage = (code: UiLanguage) => {
    setLangMenuOpen(false);
    langTriggerRef.current?.focus();
    if (onChangeUiLanguage) {
      onChangeUiLanguage(code);
    } else if (onToggleUiLanguage) {
      onToggleUiLanguage();
    }
  };

  const romajiMode: RomajiInputMode = settings?.romajiInputMode || 'off';
  const furiganaMode: FuriganaMode = settings?.furiganaMode || 'always_on';
  const audioSpeed: number = settings?.audioSpeed ?? 1.0;
  const themeMode: 'light' | 'dark' = settings?.theme || 'light';

  return (
    <>
      <header
        data-testid="top-nav-header"
        className="sticky top-0 z-30 flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 py-2.5 sm:py-3 bg-[#F7F3EB]/95 dark:bg-[#0D1118]/95 backdrop-blur-sm border-b border-[#DFD6C7] dark:border-slate-800 shadow-[0_1px_0_rgba(200,62,43,0.08)]"
      >
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => window.japaneseNavigate('/')}
          aria-label="THIEPN Japanese"
          className="inline-flex items-center gap-1.5 sm:gap-2 font-display text-base sm:text-xl font-bold tracking-tight text-stone-900 dark:text-slate-100 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E2B] cursor-pointer"
        >
          <img src="/pwa-192x192.png" alt="" width="32" height="32" className="size-7 sm:size-8 rounded-lg shrink-0" />
          <span>THIEPN <span className="hidden sm:inline md:hidden lg:inline">Japanese</span></span>
        </button>

        {/* Zone 2: Exact 5 Primary Destinations (Desktop & Tablet) */}
        <nav
          aria-label={t3(uiLanguage, 'Main navigation', '주요 탐색 메뉴', 'Hauptnavigation')}
          data-testid="desktop-primary-nav"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-xs lg:text-sm font-medium"
        >
          {PRIMARY_NAV_REGISTRY.map((item) => {
            const isActive = activeDestination === item.id;
            const showBadge = item.id === 'review' && dueCount > 0;
            return (
              <button
                key={item.id}
                type="button"
                data-nav-destination={item.id}
                onClick={() => onNavigate(item.id)}
                aria-label={getPrimaryNavAriaLabel(item, uiLanguage)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-[#C83E2B] text-stone-900 dark:text-white font-semibold'
                    : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-100'
                }`}
              >
                <span>{getPrimaryNavLabel(item, uiLanguage, false)}</span>
                {showBadge && (
                  <span className="font-mono-tabular text-[10px] px-1.5 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950 text-[#C83E2B] dark:text-rose-300 font-bold">
                    {dueCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Utilities only (Language, Quick Comfort Controls, Search, optional PWA Install, Settings) */}
        <div className="r89-nav-utilities flex items-center gap-1.5 sm:gap-2 shrink-0">
          {(onChangeUiLanguage || onToggleUiLanguage) && (
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setQuickControlsOpen(false);
                  setLangMenuOpen((prev) => !prev);
                }}
                ref={langTriggerRef}
                aria-controls={langMenuOpen?langMenuId:undefined}
                data-testid="ui-language-toggle"
                aria-haspopup="menu"
                aria-expanded={langMenuOpen}
                aria-label={ui.nav.selectLanguage}
                title={ui.nav.selectLanguage}
                className="inline-flex items-center justify-center gap-1 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-[#FAF6EE] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:border-[#C83E2B] hover:text-[#C83E2B] dark:hover:text-rose-300 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                <span>{activeLangOption.shortLabel}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  id={langMenuId}
                  onKeyDown={e=>{
                    if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;
                    const options=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]"));
                    if(!options.length)return;
                    e.preventDefault();const i=options.indexOf(document.activeElement as HTMLButtonElement);
                    options[e.key==="Home"?0:e.key==="End"?options.length-1:(i+(e.key==="ArrowDown"?1:-1)+options.length)%options.length]?.focus();
                  }}
                  onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node)&&e.relatedTarget!==langTriggerRef.current)setLangMenuOpen(false)}}
                  aria-label={ui.nav.selectLanguage}
                  data-testid="ui-language-menu"
                  className="absolute right-0 mt-1.5 w-40 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-[#141923] shadow-lg py-1 z-50"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = opt.code === uiLanguage;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        data-testid={`ui-lang-option-${opt.code}`}
                        onClick={() => handleSelectLanguage(opt.code)}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300 font-bold'
                            : 'text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 font-medium'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono-tabular text-[10px] opacity-65 w-5">
                            {opt.tag}
                          </span>
                          <span lang={opt.code}>{opt.nativeLabel}</span>
                        </span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Compact Quick-Controls Popover (Theme, Furigana, Audio Speed, Romaji → Kana) */}
          {settings && onUpdateSettings && (
            <div ref={quickControlsRef} className="relative">
              <button
                ref={quickTriggerRef}
                type="button"
                onClick={() => {
                  setLangMenuOpen(false);
                  setQuickControlsOpen((prev) => !prev);
                }}
                data-testid="quick-controls-trigger"
                aria-haspopup="dialog"
                aria-controls={quickControlsOpen?quickMenuId:undefined}
                aria-expanded={quickControlsOpen}
                aria-label={t3(
                  uiLanguage,
                  'Quick study controls',
                  '빠른 학습 조절',
                  'Schnellsteuerung'
                )}
                title={t3(
                  uiLanguage,
                  'Quick study controls (Theme, Furigana, Audio, Romaji → Kana)',
                  '빠른 학습 조절 (테마·후리가나·오디오·로마자 입력)',
                  'Schnellsteuerung (Design, Furigana, Audio, Romaji → Kana)'
                )}
                className={`inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quickControlsOpen || romajiMode !== 'off'
                    ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300'
                    : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:border-stone-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {romajiMode !== 'off' && (
                  <span className="text-[11px] font-bold leading-none">
                    {romajiMode === 'hiragana' ? 'あ' : 'ア'}
                  </span>
                )}
              </button>

              {quickControlsOpen && (
                <div
                  role="dialog"
                  id={quickMenuId}
                  aria-label={t3(
                    uiLanguage,
                    'Quick study controls',
                    '빠른 학습 조절',
                    'Schnellsteuerung'
                  )}
                  data-testid="quick-controls-popover"
                  className="fixed right-3 top-[58px] sm:absolute sm:right-0 sm:top-auto sm:mt-1.5 w-[296px] sm:w-[316px] max-w-[calc(100vw-1.5rem)] rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-[#141923] shadow-xl p-3.5 z-50 space-y-3.5"
                >
                  <div className="flex items-center justify-between border-b border-[#EAE2D4] dark:border-slate-800 pb-2">
                    <span className="text-xs font-bold tracking-wide uppercase text-stone-700 dark:text-slate-200">
                      {t3(uiLanguage, 'Quick Controls', '빠른 조절', 'Schnellsteuerung')}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickControlsOpen(false);
                        onNavigate('settings');
                      }}
                      className="text-[11px] font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      {t3(uiLanguage, 'All settings', '전체 설정', 'Alle Einstellungen')}
                    </button>
                  </div>

                  {/* 1. Theme (Light / Dark) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-600 dark:text-slate-400">
                      {themeMode === 'dark' ? (
                        <Moon className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                      ) : (
                        <Sun className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                      )}
                      <span>{t3(uiLanguage, 'Appearance', '화면 테마', 'Erscheinungsbild')}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          {
                            id: 'light' as const,
                            label: t3(uiLanguage, 'Light', '라이트', 'Hell'),
                            Icon: Sun,
                          },
                          {
                            id: 'dark' as const,
                            label: t3(uiLanguage, 'Dark', '다크', 'Dunkel'),
                            Icon: Moon,
                          },
                        ] as const
                      ).map(({ id, label, Icon }) => {
                        const active = themeMode === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            data-testid={`quick-theme-${id}`}
                            aria-pressed={active}
                            onClick={() => onUpdateSettings({ theme: id })}
                            className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/60 text-[#C83E2B] dark:text-rose-300'
                                : 'border-[#DFD6C7] dark:border-slate-700 bg-[#F7F3EB]/70 dark:bg-slate-900/70 text-stone-700 dark:text-slate-300 hover:border-stone-400'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Furigana Mode */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-600 dark:text-slate-400">
                      <Type className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                      <span>{t3(uiLanguage, 'Furigana', '후리가나', 'Furigana')}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          {
                            id: 'always_on' as const,
                            label: t3(uiLanguage, 'Always', '항상', 'Immer'),
                          },
                          {
                            id: 'reveal_on_demand' as const,
                            label: t3(uiLanguage, 'On tap', '터치 시', 'Bei Klick'),
                          },
                          {
                            id: 'always_off' as const,
                            label: t3(uiLanguage, 'Off', '끄기', 'Aus'),
                          },
                        ] as const
                      ).map(({ id, label }) => {
                        const active = furiganaMode === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            data-testid={`quick-furigana-${id}`}
                            aria-pressed={active}
                            onClick={() => onUpdateSettings({ furiganaMode: id })}
                            className={`min-h-[36px] px-2 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/60 text-[#C83E2B] dark:text-rose-300'
                                : 'border-[#DFD6C7] dark:border-slate-700 bg-[#F7F3EB]/70 dark:bg-slate-900/70 text-stone-700 dark:text-slate-300 hover:border-stone-400'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Audio Speed */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-stone-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                        <span>{t3(uiLanguage, 'Audio Speed', '음성 속도', 'Sprechtempo')}</span>
                      </span>
                      <span className="font-mono-tabular text-stone-800 dark:text-slate-200">
                        {audioSpeed.toFixed(2).replace(/0$/, '')}×
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {AUDIO_SPEED_OPTIONS.map((spd) => {
                        const active = Math.abs(audioSpeed - spd) < 0.01;
                        return (
                          <button
                            key={spd}
                            type="button"
                            data-testid={`quick-speed-${spd}`}
                            aria-pressed={active}
                            onClick={() => onUpdateSettings({ audioSpeed: spd })}
                            className={`min-h-[36px] px-1.5 py-1.5 rounded-lg border font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/60 text-[#C83E2B] dark:text-rose-300'
                                : 'border-[#DFD6C7] dark:border-slate-700 bg-[#F7F3EB]/70 dark:bg-slate-900/70 text-stone-700 dark:text-slate-300 hover:border-stone-400'
                            }`}
                          >
                            {spd === 1 ? '1.0×' : `${spd}×`}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Built-in Romaji → Kana Typing Helper */}
                  <div className="space-y-1.5 pt-0.5 border-t border-[#EAE2D4] dark:border-slate-800">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-stone-600 dark:text-slate-400 pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <Keyboard className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                        <span>
                          {t3(
                            uiLanguage,
                            'Romaji → Kana Typing',
                            '로마자 → 가나 입력',
                            'Romaji → Kana Tippen'
                          )}
                        </span>
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          {
                            id: 'off' as const,
                            label: t3(uiLanguage, 'Off', '끄기', 'Aus'),
                          },
                          {
                            id: 'hiragana' as const,
                            label: t3(uiLanguage, 'あ Hiragana', 'あ 히라가나', 'あ Hiragana'),
                          },
                          {
                            id: 'katakana' as const,
                            label: t3(uiLanguage, 'ア Katakana', 'ア 가타카나', 'ア Katakana'),
                          },
                        ] as const
                      ).map(({ id, label }) => {
                        const active = romajiMode === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            data-testid={`quick-romaji-${id}`}
                            aria-pressed={active}
                            onClick={() => onUpdateSettings({ romajiInputMode: id })}
                            className={`min-h-[36px] px-1.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer truncate ${
                              active
                                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/60 text-[#C83E2B] dark:text-rose-300'
                                : 'border-[#DFD6C7] dark:border-slate-700 bg-[#F7F3EB]/70 dark:bg-slate-900/70 text-stone-700 dark:text-slate-300 hover:border-stone-400'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-slate-400 leading-snug">
                      {romajiMode === 'katakana'
                        ? t3(
                            uiLanguage,
                            'No Japanese IME needed: type "ko-hi-" → コーヒー',
                            '일본어 키보드 불필요: "ko-hi-" 입력 → コーヒー',
                            'Ohne IME: "ko-hi-" tippen → コーヒー'
                          )
                        : t3(
                            uiLanguage,
                            'No Japanese IME needed: type "arigatou" → ありがとう',
                            '일본어 키보드 불필요: "arigatou" 입력 → ありがとう',
                            'Ohne IME: "arigatou" tippen → ありがとう'
                          )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onOpenSearch}
            data-testid="global-search-trigger"
            aria-label={ui.nav.search}
            title={`${ui.nav.search} (⌘K / Ctrl+K)`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] min-w-[38px] px-2.5 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:border-stone-400 hover:text-stone-900 dark:hover:text-white text-xs font-medium cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline">{ui.nav.search}</span>
          </button>
          <div className="hidden sm:inline-flex">
            <PWAInstallButton compact uiLanguage={uiLanguage} />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            data-testid="settings-utility-button"
            aria-label={ui.nav.settings}
            aria-current={activeScreen === 'settings' ? 'page' : undefined}
            title={ui.nav.settings}
            className={`inline-flex items-center justify-center min-h-[38px] min-w-[38px] p-2 rounded-lg border transition-colors cursor-pointer ${
              activeScreen === 'settings'
                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300'
                : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:border-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Fixed 5-Column Bottom Navigation Bar (Zero Horizontal Scroll, >= 44px Touch Targets) */}
      {!hideBottomNav && (
        <nav
          aria-label={t3(uiLanguage, 'Mobile navigation', '모바일 탐색 메뉴', 'Mobile Navigation')}
          data-testid="mobile-bottom-nav"
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#F7F3EB]/98 dark:bg-[#0D1118]/98 backdrop-blur-sm border-t border-[#DFD6C7] dark:border-slate-800 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-5 w-full">
            {PRIMARY_NAV_REGISTRY.map((item) => {
              const Icon = DESTINATION_ICONS[item.id];
              const isActive = activeDestination === item.id;
              const showBadge = item.id === 'review' && dueCount > 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-mobile-nav={item.id}
                  onClick={() => onNavigate(item.id)}
                  aria-label={getPrimaryNavAriaLabel(item, uiLanguage)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[52px] px-1 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#C83E2B] dark:text-rose-400 font-semibold'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
                  }`}
                >
                  <span className="relative inline-flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                    {showBadge && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C83E2B] text-white text-[9px] font-mono-tabular font-bold flex items-center justify-center">
                        {dueCount > 99 ? '99+' : dueCount}
                      </span>
                    )}
                  </span>
                  <span className="r89-bottom-label leading-tight max-w-full">
                    {getPrimaryNavLabel(item, uiLanguage, true)}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};
