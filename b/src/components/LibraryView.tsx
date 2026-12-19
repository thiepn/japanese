import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Grid,
  NotebookPen,
  Pickaxe,
  Play,
  Plus,
  RotateCw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  localizeDifficulty,
  localizeGenre,
  localizeGrammarTag,
  localizeTopic,
} from '../data/bilingualGlossary';
import { localizeCourse, localizeUnit } from '../data/curriculumKoreanOverlay';
import { GRAMMAR_BY_ID } from '../data/grammarCatalog';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import { localizeReadingPassageMeta } from '../data/readingQuizzesKoreanOverlay';
import { READINGS_BY_ID } from '../data/readings';
import { HIRAGANA_GOJUON, KATAKANA_GOJUON, KanaCell, localizeKanaMeaning } from '../data/referenceData';
import { ALL_SENTENCES, ALL_TOPICS } from '../data/sentences';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import {
  ALL_LEVELS,
  DifficultyTier,
  LevelId,
  MinedSentenceItem,
  PersistedAppState,
  PracticeFormat,
  RubySegment,
  SentenceItem,
} from '../types/curriculum';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { speakJapaneseSentence } from '../utils/audio';
import { CopyButton } from './CopyButton';
import {
  getLanguageBridgeName,
  getSentenceTranslation,
  isLanguageBridgeEnabled,
  t3,
} from '../utils/i18n';
import {
  A1_KANJI_DICTIONARY,
  CharacterInspectorResult,
  inspectTokenOrCharacter,
  localizeKanjiMeta,
} from '../utils/linguistics';
import {
  getMinedSrsStats,
  getMinedStudyItems,
  getReadyMinedDeck,
  splitPersonalTextIntoSentences,
} from '../utils/minedSrs';
import { classifyCardState, getLocalDateString } from '../utils/srs';
import { CharacterPopover } from './CharacterPopover';
import { FuriganaText } from './FuriganaText';
import { ShodoCanvas } from './ShodoCanvas';
import { StudyLaunchConfig } from './StudyView';

export type LibraryTabId =
  | 'sentences'
  | 'grammar'
  | 'readings'
  | 'mined'
  | 'texts'
  | 'notes'
  | 'reference'
  | 'mistakes';

interface LibraryViewProps {
  appState: PersistedAppState;
  embedded?: boolean;
  corpusOnly?: boolean;
  initialUnitId?: string;
  initialLevel?: LevelId;
  initialFavoritesOnly?: boolean;
  initialTab?: LibraryTabId;
  highlightedSentenceId?: string;
  initialPersonalTextId?: string;
  onToggleFavorite: (sentenceId: string) => void;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onOpenUnitGrammar?: (unitId: string) => void;
  onOpenReadingAcademy?: (readingId?: string) => void;
  onToggleSaveGrammar?: (grammarId: string) => void;
  onToggleSaveReading?: (readingId: string) => void;
  onMineSentence?: (item: Omit<MinedSentenceItem, 'id' | 'savedDate'>) => void;
  onRemoveMinedSentence?: (id: string) => void;
  onToggleMinedReviewActive?: (id: string) => void;
  onUpdateMinedSentence?: (id: string, patch: { english?: string; note?: string; tags?: string[] }) => void;
  onBulkActivateMinedSrs?: (active: boolean) => void;
  onResolveMistake?: (mistakeId: string) => void;
  onDismissMistake?: (mistakeId: string) => void;
  onAddPersonalText?: (title: string, rawText: string) => void;
  onDeletePersonalText?: (id: string, removeMinedChildren: boolean) => void;
  onAddPersonalNote?: (title: string, body: string) => void;
  onDeletePersonalNote?: (id: string) => void;
  onOpenReviewMistakes?: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  appState,
  embedded = false,
  corpusOnly = false,
  initialUnitId,
  initialLevel,
  initialFavoritesOnly = false,
  initialTab,
  highlightedSentenceId,
  initialPersonalTextId,
  onToggleFavorite,
  onStartStudy,
  onOpenUnitGrammar,
  onOpenReadingAcademy,
  onToggleSaveGrammar,
  onToggleSaveReading,
  onMineSentence,
  onRemoveMinedSentence,
  onToggleMinedReviewActive,
  onUpdateMinedSentence,
  onBulkActivateMinedSrs,
  onResolveMistake,
  onDismissMistake,
  onAddPersonalText,
  onDeletePersonalText,
  onAddPersonalNote,
  onDeletePersonalNote,
  onOpenReviewMistakes,
}) => {
  const { lang, comparisonLang } = useLocale();
  const { revision: sentencePackRev } = useLocalePack('sentences');
  const { revision: grammarPackRev } = useLocalePack('grammar');
  const { revision: readingPackRev } = useLocalePack('readings');
  const languageBridgeEnabled = isLanguageBridgeEnabled(appState.settings);
  const [activeTab, setActiveTab] = useState<LibraryTabId>(
    corpusOnly ? 'sentences' : initialTab || 'sentences'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | LevelId>(initialLevel || 'ALL');
  const [unitFilter, setUnitFilter] = useState<string>(initialUnitId || 'ALL');
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | DifficultyTier>('ALL');
  const [statusFilter, setStatusFilter] = useState<
    'ALL' | 'UNSEEN' | 'STUDIED' | 'DUE' | 'DIFFICULT' | 'MASTERED'
  >('ALL');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(initialFavoritesOnly);
  const [showTranslations, setShowTranslations] = useState<boolean>(true);
  const [showResolvedMistakes, setShowResolvedMistakes] = useState<boolean>(false);
  const [visibleLimit, setVisibleLimit] = useState<number>(60);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [inspectorData, setInspectorData] = useState<CharacterInspectorResult | null>(null);

  // Personal Texts & Notes form states
  const [newTextTitle, setNewTextTitle] = useState('');
  const [newTextRaw, setNewTextRaw] = useState('');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteBody, setNewNoteBody] = useState('');

  // Mined Sentences SRS Deck & inline editor states
  const [minedStudyFormat, setMinedStudyFormat] = useState<PracticeFormat>('flashcard');
  const [editingMinedId, setEditingMinedId] = useState<string | null>(null);
  const [editMinedEnglish, setEditMinedEnglish] = useState('');
  const [editMinedNote, setEditMinedNote] = useState('');
  const [expandedTextMineId, setExpandedTextMineId] = useState<string | null>(null);
  const [textMineNotes, setTextMineNotes] = useState<Record<string, string>>({});

  // Reference Tab state (Kana / Kanji / Shodo)
  const [refTab, setRefTab] = useState<'hiragana' | 'katakana' | 'kanji'>('hiragana');
  const [selectedKanaCell, setSelectedKanaCell] = useState<KanaCell | null>(HIRAGANA_GOJUON[0]);
  const [selectedShodoKanji, setSelectedShodoKanji] = useState<string>('日');

  useEffect(() => {
    if (initialUnitId) {
      setUnitFilter(initialUnitId);
      setActiveTab('sentences');
    }
    if (initialLevel) {
      setLevelFilter(initialLevel);
      setActiveTab('sentences');
    }
    if (initialFavoritesOnly) {
      setFavoritesOnly(true);
      setActiveTab('sentences');
    } else {
      setFavoritesOnly(false);
    }
    if (initialTab) {
      setActiveTab(initialTab);
    }
    if (initialPersonalTextId) {
      setActiveTab('texts');
    }
    if (highlightedSentenceId) {
      setActiveTab('sentences');
      setSearchQuery('');
      setTopicFilter('ALL');
      setDifficultyFilter('ALL');
      setStatusFilter('ALL');
      setVisibleLimit(200);
      window.setTimeout(() => {
        const el = document.querySelector(`[data-sentence-row="${highlightedSentenceId}"]`);
        if (el && typeof el.scrollIntoView === 'function') {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 80);
    }
  }, [initialUnitId, initialLevel, initialFavoritesOnly, initialTab, highlightedSentenceId, initialPersonalTextId]);

  const todayStr = getLocalDateString();

  const savedGrammarLessons = useMemo(() => {
    return (appState.savedGrammarIds || [])
      .map((id) => GRAMMAR_BY_ID[id])
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((lesson) => localizeGrammarLesson(lesson, lang));
  }, [appState.savedGrammarIds, lang, grammarPackRev]);

  const savedReadings = useMemo(() => {
    return (appState.savedReadingIds || [])
      .map((id) => READINGS_BY_ID[id])
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [appState.savedReadingIds, readingPackRev]);

  const minedSentences = appState.minedSentences || [];
  const allMistakes = appState.mistakes || [];
  const openMistakesCount = useMemo(
    () => allMistakes.filter((m) => !m.resolved && !m.dismissed).length,
    [allMistakes]
  );
  const visibleMistakes = useMemo(
    () => (showResolvedMistakes ? allMistakes : allMistakes.filter((m) => !m.resolved && !m.dismissed)),
    [allMistakes, showResolvedMistakes]
  );

  const filteredSentences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SENTENCES.filter((s) => {
      if (levelFilter !== 'ALL' && s.level !== levelFilter) return false;
      if (unitFilter !== 'ALL' && s.unitId !== unitFilter) return false;
      if (topicFilter !== 'ALL' && s.topic !== topicFilter) return false;
      if (difficultyFilter !== 'ALL' && s.difficulty !== difficultyFilter) return false;
      if (favoritesOnly && !appState.favorites.includes(s.id)) return false;

      if (statusFilter !== 'ALL') {
        const st = classifyCardState(appState.records[s.id], todayStr);
        if (statusFilter === 'UNSEEN' && st !== 'unseen') return false;
        if (statusFilter === 'STUDIED' && st === 'unseen') return false;
        if (statusFilter === 'DUE' && st !== 'due') return false;
        if (statusFilter === 'DIFFICULT' && st !== 'difficult') return false;
        if (statusFilter === 'MASTERED' && st !== 'mastered') return false;
      }

      if (q.length > 0) {
        const matchJp = s.japanese.toLowerCase().includes(q);
        const matchKana = s.readingKana.toLowerCase().includes(q);
        const matchActive = getSentenceTranslation(s, lang).toLowerCase().includes(q);
        const matchCompare = comparisonLang
          ? getSentenceTranslation(s, comparisonLang).toLowerCase().includes(q)
          : false;
        const matchEn = s.english.toLowerCase().includes(q);
        const matchKo = (s.korean || '').toLowerCase().includes(q);
        const matchDe = (s.german || '').toLowerCase().includes(q);
        const matchGrammar = s.grammarTags.some((g) => g.toLowerCase().includes(q));
        const matchVocab = s.vocabTags.some((v) => v.toLowerCase().includes(q));
        if (
          !matchJp &&
          !matchKana &&
          !matchActive &&
          !matchCompare &&
          !matchEn &&
          !matchKo &&
          !matchDe &&
          !matchGrammar &&
          !matchVocab
        ) {
          return false;
        }
      }

      return true;
    });
  }, [
    searchQuery,
    levelFilter,
    unitFilter,
    topicFilter,
    difficultyFilter,
    favoritesOnly,
    statusFilter,
    appState.favorites,
    appState.records,
    todayStr,
    lang,
    comparisonLang,
    sentencePackRev,
  ]);

  const displayedSentences = useMemo(
    () => filteredSentences.slice(0, visibleLimit),
    [filteredSentences, visibleLimit]
  );

  const handlePlayText = (id: string, japaneseText: string) => {
    setSpeakingId(id);
    speakJapaneseSentence(
      japaneseText,
      appState.settings.audioSpeed,
      () => setSpeakingId(id),
      () => setSpeakingId(null),
      () => setSpeakingId(null),
      appState.settings.preferredVoiceURI
    );
  };

  const handleInspectSegment = (seg: RubySegment, sentenceId: string) => {
    setInspectorData(inspectTokenOrCharacter(seg.text, seg.reading, sentenceId));
  };

  const resetFilters = () => {
    setSearchQuery('');
    setLevelFilter('ALL');
    setUnitFilter('ALL');
    setTopicFilter('ALL');
    setDifficultyFilter('ALL');
    setStatusFilter('ALL');
    setFavoritesOnly(false);
    setVisibleLimit(60);
  };

  const showFurigana = appState.settings.furiganaMode !== 'always_off';

  const personalTexts = appState.personalTexts || [];
  const personalNotes = appState.personalNotes || [];
  const effectiveTab: LibraryTabId = corpusOnly ? 'sentences' : activeTab;

  return (
    <div
      data-testid={corpusOnly ? 'learn-sentences-explorer' : 'library-view'}
      className={embedded ? 'space-y-4' : 'max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10 pb-24 md:pb-16'}
    >
      {/* Header & Unified Personal Library Tabs (omitted when embedded as Learn → Sentences corpusOnly) */}
      {!corpusOnly && (
      <div className="flex flex-col gap-5 pb-6 border-b border-stone-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs text-stone-500 dark:text-slate-400">
              <span>
                {t3(lang, {
                  en: '個人書庫・参考室 · Personal Library & Reference',
                  ko: '個人書庫・参考室 · 개인 서재 및 참고 도구',
                  de: '個人書庫・参考室 · Persönliche Bibliothek & Nachschlagewerk',
                })}
              </span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>
                {t3(lang, {
                  en: `${appState.favorites.length} Saved · ${savedGrammarLessons.length} Grammar · ${savedReadings.length} Readings · ${minedSentences.length} Mined · ${personalNotes.length} Notes`,
                  ko: `저장 문장 ${appState.favorites.length} · 문법 ${savedGrammarLessons.length} · 독해 ${savedReadings.length} · 채굴 ${minedSentences.length} · 메모 ${personalNotes.length}`,
                  de: `${appState.favorites.length} Gespeichert · ${savedGrammarLessons.length} Grammatik · ${savedReadings.length} Texte · ${minedSentences.length} Gesammelt · ${personalNotes.length} Notizen`,
                })}
              </span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-white">
              {t3(lang, { en: 'Library', ko: '서재', de: 'Bibliothek' })}
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
              {t3(lang, {
                en: 'Your saved sentences, grammar, readings, mined expressions, personal texts, study notes, and Japanese reference tools.',
                ko: '저장한 문장·문법·독해, 채굴한 표현, 개인 텍스트 및 메모, 그리고 가나·한자·서예 참고 도구를 한곳에서 관리합니다.',
                de: 'Deine gespeicherten Sätze, Grammatik, Lesetexte, gesammelten Ausdrücke, eigenen Texte, Lernnotizen sowie Kana-, Kanji- und Schreibwerkzeuge.',
              })}
            </p>
          </div>

          {effectiveTab === 'sentences' && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowTranslations((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {showTranslations ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>
                      {t3(lang, {
                        en: 'Hide Translation',
                        ko: '번역 숨기기',
                        de: 'Übersetzung ausblenden',
                      })}
                    </span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      {t3(lang, {
                        en: 'Show Translation',
                        ko: '번역 보기',
                        de: 'Übersetzung anzeigen',
                      })}
                    </span>
                  </>
                )}
              </button>

              {filteredSentences.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onStartStudy({
                      mode: 'free_practice',
                      customSet: filteredSentences,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {t3(lang, {
                      en: `Practice Matching (${filteredSentences.length})`,
                      ko: `검색 결과 연습 (${filteredSentences.length})`,
                      de: `Treffer üben (${filteredSentences.length})`,
                    })}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Organized Personal Library Switcher */}
        <div
          role="tablist"
          aria-label={t3(lang, {
            en: 'Personal library sections',
            ko: '개인 서재 섹션',
            de: 'Bereiche der persönlichen Bibliothek',
          })}
          className="inline-flex flex-wrap items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl self-start gap-1 max-w-full"
        >
          {(
            [
              {
                id: 'sentences' as LibraryTabId,
                label: t3(lang, {
                  en: `Sentences (${appState.favorites.length}/${ALL_SENTENCES.length})`,
                  ko: `문장 (${appState.favorites.length}/${ALL_SENTENCES.length})`,
                  de: `Sätze (${appState.favorites.length}/${ALL_SENTENCES.length})`,
                }),
                icon: Search,
              },
              {
                id: 'grammar' as LibraryTabId,
                label: t3(lang, {
                  en: `Grammar (${savedGrammarLessons.length})`,
                  ko: `저장 문법 (${savedGrammarLessons.length})`,
                  de: `Grammatik (${savedGrammarLessons.length})`,
                }),
                icon: FileText,
              },
              {
                id: 'readings' as LibraryTabId,
                label: t3(lang, {
                  en: `Readings (${savedReadings.length})`,
                  ko: `저장 독해 (${savedReadings.length})`,
                  de: `Lesetexte (${savedReadings.length})`,
                }),
                icon: BookOpen,
              },
              {
                id: 'mined' as LibraryTabId,
                label: t3(lang, {
                  en: `Mined (${minedSentences.length})`,
                  ko: `채굴 (${minedSentences.length})`,
                  de: `Gesammelt (${minedSentences.length})`,
                }),
                icon: Pickaxe,
              },
              {
                id: 'texts' as LibraryTabId,
                label: t3(lang, {
                  en: `Texts (${personalTexts.length})`,
                  ko: `개인 텍스트 (${personalTexts.length})`,
                  de: `Texte (${personalTexts.length})`,
                }),
                icon: FileText,
              },
              {
                id: 'notes' as LibraryTabId,
                label: t3(lang, {
                  en: `Notes (${personalNotes.length})`,
                  ko: `메모 (${personalNotes.length})`,
                  de: `Notizen (${personalNotes.length})`,
                }),
                icon: NotebookPen,
              },
              {
                id: 'reference' as LibraryTabId,
                label: t3(lang, {
                  en: 'Reference (Kana/Kanji)',
                  ko: '참고 도구 (가나·한자)',
                  de: 'Nachschlagewerk (Kana/Kanji)',
                }),
                icon: Grid,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = effectiveTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                data-library-tab={tab.id}
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* TAB 1: SENTENCE CORPUS & FAVORITES */}
      {effectiveTab === 'sentences' && (
        <div>
          <div className="mt-6 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  role="searchbox"
                  aria-label={t3(lang, {
                    en: 'Search sentences in Japanese or English',
                    ko: '일본어·한국어 문장 검색',
                    de: 'Sätze auf Japanisch oder Deutsch durchsuchen',
                  })}
                  placeholder={t3(lang, {
                    en: 'Search Japanese (e.g. 学生, 敬語), kana reading, English, or grammar tag...',
                    ko: '일본어(예: 学生, 敬語), 가나 읽기, 한국어 뜻 또는 문법 태그 검색...',
                    de: 'Japanisch (z. B. 学生, 敬語), Kana-Lesung, Deutsch oder Grammatik-Tag suchen...',
                  })}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleLimit(60);
                  }}
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-xl text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-rose-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label={t3(lang, {
                      en: 'Clear search query',
                      ko: '검색어 지우기',
                      de: 'Suchanfrage löschen',
                    })}
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="inline-flex items-center p-1 bg-stone-100 dark:bg-stone-800 rounded-xl self-start">
                <button
                  type="button"
                  onClick={() => setFavoritesOnly(false)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    !favoritesOnly
                      ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {t3(lang, {
                    en: `All (${ALL_SENTENCES.length})`,
                    ko: `전체 (${ALL_SENTENCES.length})`,
                    de: `Alle (${ALL_SENTENCES.length})`,
                  })}
                </button>
                <button
                  type="button"
                  onClick={() => setFavoritesOnly(true)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                    favoritesOnly
                      ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {t3(lang, {
                      en: `Favorites (${appState.favorites.length})`,
                      ko: `즐겨찾기 (${appState.favorites.length})`,
                      de: `Favoriten (${appState.favorites.length})`,
                    })}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
                <span>{t3(lang, { en: 'Course Level', ko: '과정 레벨', de: 'Kursstufe' })}</span>
                <select
                  value={levelFilter}
                  onChange={(e) => {
                    setLevelFilter(e.target.value as 'ALL' | LevelId);
                    setUnitFilter('ALL');
                    setVisibleLimit(60);
                  }}
                  className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  <option value="ALL">
                    {t3(lang, {
                      en: 'All 10 Courses (A1.1–C1.2)',
                      ko: '전체 10개 과정 (A1.1–C1.2)',
                      de: 'Alle 10 Kurse (A1.1–C1.2)',
                    })}
                  </option>
                  {ALL_LEVELS.map((lvl) => {
                    const count = ALL_SENTENCES.filter((s) => s.level === lvl).length;
                    const metaRaw = COURSE_CATALOG.find((c) => c.level === lvl);
                    const meta = metaRaw ? localizeCourse(metaRaw, lang) : null;
                    return (
                      <option key={lvl} value={lvl}>
                        {lvl} · {meta?.title || lvl} ({count})
                      </option>
                    );
                  })}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
                <span>{t3(lang, { en: 'Curriculum Unit', ko: '커리큘럼 단원', de: 'Lehrplaneinheit' })}</span>
                <select
                  value={unitFilter}
                  onChange={(e) => {
                    setUnitFilter(e.target.value);
                    setVisibleLimit(60);
                  }}
                  className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  <option value="ALL">
                    {t3(lang, {
                      en: `All ${CURRICULUM_UNITS.filter((u) => levelFilter === 'ALL' || u.level === levelFilter).length} Units`,
                      ko: `전체 ${CURRICULUM_UNITS.filter((u) => levelFilter === 'ALL' || u.level === levelFilter).length}개 단원`,
                      de: `Alle ${CURRICULUM_UNITS.filter((u) => levelFilter === 'ALL' || u.level === levelFilter).length} Einheiten`,
                    })}
                  </option>
                  {CURRICULUM_UNITS.filter(
                    (u) => levelFilter === 'ALL' || u.level === levelFilter
                  ).map((rawU) => {
                    const u = localizeUnit(rawU, lang);
                    return (
                      <option key={u.id} value={u.id}>
                        {t3(lang, {
                          en: `${u.level} U${u.unitNumber}: ${u.title}`,
                          ko: `${u.level} 단원 ${u.unitNumber}: ${u.title}`,
                          de: `${u.level} E${u.unitNumber}: ${u.title}`,
                        })}
                      </option>
                    );
                  })}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
                <span>{t3(lang, { en: 'Topic', ko: '주제', de: 'Thema' })}</span>
                <select
                  value={topicFilter}
                  onChange={(e) => {
                    setTopicFilter(e.target.value);
                    setVisibleLimit(60);
                  }}
                  className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  <option value="ALL">
                    {t3(lang, { en: 'All Topics', ko: '모든 주제', de: 'Alle Themen' })}
                  </option>
                  {ALL_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {localizeTopic(t, lang)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
                <span>{t3(lang, { en: 'Difficulty', ko: '난이도', de: 'Schwierigkeit' })}</span>
                <select
                  value={difficultyFilter}
                  onChange={(e) => {
                    setDifficultyFilter(e.target.value as 'ALL' | DifficultyTier);
                    setVisibleLimit(60);
                  }}
                  className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  <option value="ALL">
                    {t3(lang, { en: 'All Difficulties', ko: '전체 난이도', de: 'Alle Schwierigkeitsgrade' })}
                  </option>
                  <option value="foundational">{localizeDifficulty('foundational', lang)}</option>
                  <option value="developing">{localizeDifficulty('developing', lang)}</option>
                  <option value="confident">{localizeDifficulty('confident', lang)}</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
                <span>{t3(lang, { en: 'Study Status', ko: '학습 상태', de: 'Lernstatus' })}</span>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value as typeof statusFilter);
                    setVisibleLimit(60);
                  }}
                  className="bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-900 dark:text-white"
                >
                  <option value="ALL">{t3(lang, { en: 'All Statuses', ko: '전체 상태', de: 'Alle Status' })}</option>
                  <option value="UNSEEN">{t3(lang, { en: 'Unseen', ko: '미학습', de: 'Ungesehen' })}</option>
                  <option value="STUDIED">{t3(lang, { en: 'Previously Studied', ko: '학습 완료 이력 있음', de: 'Bereits gelernt' })}</option>
                  <option value="DUE">{t3(lang, { en: 'Due for Review', ko: '복습 예정', de: 'Fällig zur Wiederholung' })}</option>
                  <option value="DIFFICULT">{t3(lang, { en: 'Difficult', ko: '집중 연습 필요', de: 'Schwierig' })}</option>
                  <option value="MASTERED">{t3(lang, { en: 'Mastered', ko: '숙달 완료', de: 'Gemeistert' })}</option>
                </select>
              </label>
            </div>
          </div>

          {filteredSentences.length === 0 ? (
            <div className="mt-8 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-10 text-center">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'No Matching Sentences Found',
                  ko: '일치하는 문장이 없습니다',
                  de: 'Keine passenden Sätze gefunden',
                })}
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
                {favoritesOnly && appState.favorites.length === 0
                  ? t3(lang, {
                      en: 'You have not bookmarked any favorite sentences yet. Click the bookmark icon on any flashcard or library row to save it here.',
                      ko: '아직 즐겨찾기한 문장이 없습니다. 플래시카드나 서재 목록에서 북마크 아이콘을 눌러 저장해 보세요.',
                      de: 'Du hast noch keine Sätze als Favoriten gespeichert. Klicke auf das Lesezeichen-Symbol einer Lernkarte oder Satzzeile, um sie hier abzulegen.',
                    })
                  : t3(lang, {
                      en: 'No sentences matched your search query and active filters.',
                      ko: '검색어와 현재 필터 조건에 일치하는 문장이 없습니다.',
                      de: 'Keine Sätze entsprechen deiner Suchanfrage und den aktiven Filtern.',
                    })}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-4 py-2 bg-stone-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold rounded-lg cursor-pointer"
              >
                {t3(lang, {
                  en: 'Reset All Filters',
                  ko: '모든 필터 초기화',
                  de: 'Alle Filter zurücksetzen',
                })}
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {displayedSentences.map((item: SentenceItem) => {
                const isFav = appState.favorites.includes(item.id);
                const rec = appState.records[item.id];
                const cardState = classifyCardState(rec, todayStr);
                const unit = CURRICULUM_UNITS.find((u) => u.id === item.unitId);
                const primaryTranslation = getSentenceTranslation(item, lang);
                const secondaryTranslation = comparisonLang
                  ? getSentenceTranslation(item, comparisonLang)
                  : null;

                const isHighlighted = highlightedSentenceId === item.id;
                return (
                  <div
                    key={item.id}
                    data-sentence-row={item.id}
                    data-highlighted={isHighlighted ? 'true' : undefined}
                    className={`bg-white dark:bg-[#151A26] border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                      isHighlighted
                        ? 'border-[#C83E2B] ring-2 ring-[#C83E2B]/30 bg-[#FFF8F5] dark:bg-rose-950/20'
                        : 'border-stone-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                        <span className="font-semibold text-stone-800 dark:text-slate-200">
                          #{String(item.order).padStart(3, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t3(lang, {
                            en: `${item.level} Unit ${unit ? unit.unitNumber : ''}`,
                            ko: `${item.level} ${unit ? `${unit.unitNumber}단원` : ''}`,
                            de: `${item.level} Einheit ${unit ? unit.unitNumber : ''}`,
                          })}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={lang === 'ko' ? '' : 'capitalize'}>
                          {localizeDifficulty(item.difficulty, lang)}
                        </span>
                        {item.isAnchor && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#C83E2B] dark:text-rose-400 font-semibold">
                              {t3(lang, { en: 'Anchor', ko: '핵심 문장', de: 'Kernsatz' })}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{item.grammarTags.map((g) => localizeGrammarTag(g, lang)).join(' / ')}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            cardState === 'mastered'
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              : cardState === 'due'
                              ? 'text-rose-600 dark:text-rose-400 font-semibold'
                              : cardState === 'unseen'
                              ? 'text-stone-400 dark:text-slate-500'
                              : 'text-sky-700 dark:text-sky-400 font-semibold'
                          }
                        >
                          {cardState === 'unseen'
                            ? t3(lang, { en: 'Unseen', ko: '미학습', de: 'Ungesehen' })
                            : cardState === 'due'
                            ? t3(lang, { en: 'Due Now', ko: '복습 예정', de: 'Jetzt fällig' })
                            : cardState === 'mastered'
                            ? t3(lang, { en: 'Mastered', ko: '숙달 완료', de: 'Gemeistert' })
                            : cardState === 'progressing'
                            ? t3(lang, { en: 'Progressing', ko: '안정 진행', de: 'Auf gutem Weg' })
                            : cardState === 'difficult'
                            ? t3(lang, { en: 'Needs Practice', ko: '집중 연습', de: 'Übungsbedarf' })
                            : t3(lang, { en: 'Learning', ko: '학습 중', de: 'In Bearbeitung' })}
                        </span>
                      </div>

                      <div
                        lang="ja"
                        className="text-xl sm:text-2xl font-semibold text-stone-900 dark:text-slate-100"
                      >
                        <FuriganaText
                          segments={item.segments}
                          showFurigana={showFurigana}
                          onSelectSegment={(seg) => handleInspectSegment(seg, item.id)}
                        />
                      </div>

                      {showTranslations && (
                        <div className="space-y-0.5">
                          <div
                            lang={lang}
                            className="text-sm sm:text-base text-stone-600 dark:text-slate-300"
                          >
                            {primaryTranslation}
                          </div>
                          {comparisonLang &&
                            secondaryTranslation &&
                            secondaryTranslation !== primaryTranslation && (
                              <div
                                lang={comparisonLang}
                                className="text-xs text-stone-500 dark:text-slate-400"
                              >
                                {secondaryTranslation}
                              </div>
                            )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => handlePlayText(item.id, item.japanese)}
                        aria-label={t3(lang, {
                          en: `Play audio for ${item.japanese}`,
                          ko: `${item.japanese} 음성 재생`,
                          de: `Audio für ${item.japanese} abspielen`,
                        })}
                        className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                          speakingId === item.id
                            ? 'bg-rose-600 text-white'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-slate-200 hover:bg-stone-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <CopyButton
                        text={item.japanese}
                        size="sm"
                        ariaLabel={t3(lang, {
                          en: `Copy ${item.japanese}`,
                          ko: `${item.japanese} 복사`,
                          de: `${item.japanese} kopieren`,
                        })}
                        toastMessage={t3(lang, {
                          en: 'Copied Japanese sentence',
                          ko: '일본어 문장을 복사했습니다',
                          de: 'Japanischen Satz kopiert',
                        })}
                        className="border-transparent bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700"
                      />

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        aria-label={
                          isFav
                            ? t3(lang, {
                                en: `Remove ${item.japanese} from favorites`,
                                ko: `${item.japanese} 즐겨찾기 해제`,
                                de: `${item.japanese} aus Favoriten entfernen`,
                              })
                            : t3(lang, {
                                en: `Add ${item.japanese} to favorites`,
                                ko: `${item.japanese} 즐겨찾기 추가`,
                                de: `${item.japanese} zu Favoriten hinzufügen`,
                              })
                        }
                        aria-pressed={isFav}
                        className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                          isFav
                            ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-400 dark:text-slate-500 hover:text-stone-700 dark:hover:text-slate-300'
                        }`}
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onStartStudy({
                            mode: 'free_practice',
                            customSet: [item],
                          })
                        }
                        className="px-3 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t3(lang, { en: 'Practice Card', ko: '카드 연습', de: 'Karte üben' })}
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredSentences.length > visibleLimit && (
                <div className="pt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + 60)}
                    className="px-5 py-2.5 bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 hover:border-stone-500 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {t3(lang, {
                      en: `Show More Sentences (${filteredSentences.length - visibleLimit} remaining)`,
                      ko: `문장 더 보기 (${filteredSentences.length - visibleLimit}개 남음)`,
                      de: `Mehr Sätze anzeigen (${filteredSentences.length - visibleLimit} verbleibend)`,
                    })}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SAVED GRAMMAR BOOKMARKS */}
      {effectiveTab === 'grammar' && (
        <div className="mt-6">
          {savedGrammarLessons.length === 0 ? (
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-10 text-center">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'No Saved Grammar Lessons Yet',
                  ko: '아직 저장한 문법 레슨이 없습니다',
                  de: 'Noch keine Grammatiklektionen gespeichert',
                })}
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
                {t3(lang, {
                  en: 'Bookmark any grammar point in the Grammar Academy (A1.1–C1.2) to build your personal reference deck here.',
                  ko: '문법 아카데미(A1.1–C1.2)에서 중요한 문법 항목을 북마크해 나만의 참고 덱을 만들어 보세요.',
                  de: 'Speichere beliebige Grammatikpunkte aus der Grammatik-Akademie (A1.1–C1.2) als Lesezeichen für deine persönliche Übersicht.',
                })}
              </p>
              {onOpenUnitGrammar && (
                <button
                  type="button"
                  onClick={() => onOpenUnitGrammar('a11-u01')}
                  className="mt-5 px-4 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  {t3(lang, {
                    en: 'Open Grammar Academy',
                    ko: '문법 아카데미 열기',
                    de: 'Grammatik-Akademie öffnen',
                  })}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedGrammarLessons.map((lesson) => (
                <article
                  key={lesson.id}
                  className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                      <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                        {t3(lang, {
                          en: `${lesson.level} · Unit ${String(lesson.unitNumber).padStart(2, '0')}`,
                          ko: `${lesson.level} · ${String(lesson.unitNumber).padStart(2, '0')}단원`,
                          de: `${lesson.level} · Einheit ${String(lesson.unitNumber).padStart(2, '0')}`,
                        })}
                      </span>
                      <span className="font-jp text-stone-700 dark:text-slate-300">
                        {lesson.patternFormula}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-stone-900 dark:text-white">
                      {lesson.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                      {lesson.coreExplanation}
                    </p>
                    {languageBridgeEnabled && lesson.koreanBridge && (
                      <div className="mt-2.5 p-2.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/60 text-xs text-stone-700 dark:text-slate-200">
                        <span
                          lang={lang}
                          className="font-semibold text-indigo-800 dark:text-indigo-300"
                        >
                          {getLanguageBridgeName(lang)}: {lesson.koreanBridge.pattern}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-stone-100 dark:border-slate-800">
                    {onOpenUnitGrammar && (
                      <button
                        type="button"
                        onClick={() => onOpenUnitGrammar(lesson.unitId)}
                        className="px-3.5 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        {t3(lang, {
                          en: 'Open in Grammar Academy',
                          ko: '문법 아카데미에서 열기',
                          de: 'In Grammatik-Akademie öffnen',
                        })}
                      </button>
                    )}
                    {onToggleSaveGrammar && (
                      <button
                        type="button"
                        onClick={() => onToggleSaveGrammar(lesson.id)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-stone-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t3(lang, { en: 'Remove', ko: '삭제', de: 'Entfernen' })}</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SAVED READINGS */}
      {effectiveTab === 'readings' && (
        <div className="mt-6">
          {savedReadings.length === 0 ? (
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-10 text-center">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'No Saved Reading Passages Yet',
                  ko: '아직 저장한 독해 지문이 없습니다',
                  de: 'Noch keine Lesetexte gespeichert',
                })}
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
                {t3(lang, {
                  en: 'Save any dialogue, journal, workplace message, or essay in the Reading Academy to revisit and shadow it later.',
                  ko: '독해 아카데미에서 대화문·일기·업무 메시지·에세이를 저장해 두고 나중에 다시 낭독·섀도잉해 보세요.',
                  de: 'Speichere Dialoge, Tagebücher, Arbeitsnachrichten oder Essays in der Lese-Akademie, um sie später erneut zu lesen und nachzusprechen.',
                })}
              </p>
              {onOpenReadingAcademy && (
                <button
                  type="button"
                  onClick={() => onOpenReadingAcademy()}
                  className="mt-5 px-4 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  {t3(lang, {
                    en: 'Open Reading Academy',
                    ko: '독해 아카데미 열기',
                    de: 'Lese-Akademie öffnen',
                  })}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedReadings.map((reading) => {
                const assessment = appState.readingAssessments?.[reading.id];
                const meta = localizeReadingPassageMeta(reading, lang);
                return (
                  <article
                    key={reading.id}
                    className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                        <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                          {reading.level} · {localizeGenre(reading.genre, lang)}
                        </span>
                        {assessment && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            {t3(lang, {
                              en: `Best Score: ${assessment.bestScore}/${assessment.totalQuestions}`,
                              ko: `최고 점수: ${assessment.bestScore}/${assessment.totalQuestions}`,
                              de: `Bestwert: ${assessment.bestScore}/${assessment.totalQuestions}`,
                            })}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-stone-900 dark:text-white">
                        {meta.title}
                      </h3>
                      <div lang="ja" className="font-jp text-xs text-stone-500 dark:text-slate-400">
                        {reading.japaneseTitle}
                      </div>
                      <p className="mt-2 text-xs text-stone-600 dark:text-slate-300">
                        {meta.setting}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-stone-100 dark:border-slate-800">
                      {onOpenReadingAcademy && (
                        <button
                          type="button"
                          onClick={() => onOpenReadingAcademy(reading.id)}
                          className="px-3.5 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          {t3(lang, {
                            en: 'Read & Shadow',
                            ko: '읽기 & 섀도잉',
                            de: 'Lesen & Shadowing',
                          })}
                        </button>
                      )}
                      {onToggleSaveReading && (
                        <button
                          type="button"
                          onClick={() => onToggleSaveReading(reading.id)}
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-stone-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t3(lang, { en: 'Remove', ko: '삭제', de: 'Entfernen' })}</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: MINED SENTENCES INTO SRS STUDY */}
      {effectiveTab === 'mined' && (() => {
        const minedStats = getMinedSrsStats(minedSentences, appState.records, todayStr);
        const readyMined = getReadyMinedDeck(minedSentences, appState.records, todayStr);
        const allMinedStudyItems = getMinedStudyItems(minedSentences, false);
        const allActive = minedSentences.length > 0 && minedStats.activeCount === minedSentences.length;

        const describeMinedSrsStatus = (mId: string, active?: boolean) => {
          const rec = appState.records[mId];
          if (!active) {
            return t3(lang, { en: 'Paused in SRS', ko: 'SRS 보류', de: 'Im SRS pausiert' });
          }
          if (!rec) {
            return t3(lang, { en: 'New · Ready', ko: '신규 · 대기', de: 'Neu · Bereit' });
          }
          const st = classifyCardState(rec, todayStr);
          if (st === 'due') return t3(lang, { en: 'Due today', ko: '오늘 복습', de: 'Heute fällig' });
          if (st === 'mastered') {
            return t3(lang, {
              en: `Mastered · ${rec.intervalDays}d`,
              ko: `숙달 · ${rec.intervalDays}일`,
              de: `Beherrscht · ${rec.intervalDays} T.`,
            });
          }
          return t3(lang, {
            en: `Scheduled · ${rec.intervalDays}d`,
            ko: `예정 · ${rec.intervalDays}일`,
            de: `Geplant · ${rec.intervalDays} T.`,
          });
        };

        return (
          <div className="mt-6 space-y-4" data-testid="mined-srs-tab">
            {minedSentences.length === 0 ? (
              <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-10 text-center">
                <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: 'No Mined Sentences Yet',
                    ko: '아직 채집한 문장이 없습니다',
                    de: 'Noch keine gesammelten Sätze',
                  })}
                </h2>
                <p className="mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
                  {t3(lang, {
                    en: 'Mine lines from Reading Academy passages or Personal Imported Texts to build your own spaced-repetition flashcard deck.',
                    ko: '독해 아카데미 지문이나 개인 일본어 텍스트에서 마음에 드는 문장을 채집해 나만의 SRS 복습 덱을 만들어 보세요.',
                    de: 'Sammle Sätze aus der Lese-Akademie oder deinen eigenen Texten, um dein persönliches SRS-Deck aufzubauen.',
                  })}
                </p>
                {onOpenReadingAcademy && (
                  <button
                    type="button"
                    onClick={() => onOpenReadingAcademy()}
                    className="mt-5 px-4 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Explore Reading Academy',
                      ko: '독해 아카데미 둘러보기',
                      de: 'Lese-Akademie erkunden',
                    })}
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Mined SRS Deck Control Bar */}
                <section className="bg-[#FCFBF7] dark:bg-[#151A26] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-tabular text-stone-600 dark:text-slate-400">
                      <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                        {t3(lang, { en: 'Mined SRS Deck', ko: '채집 문장 SRS 덱', de: 'Gesammeltes SRS-Deck' })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t3(lang, {
                          en: `${minedStats.total} total`,
                          ko: `총 ${minedStats.total}`,
                          de: `${minedStats.total} gesamt`,
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t3(lang, {
                          en: `${minedStats.activeCount} active in SRS`,
                          ko: `SRS 활성 ${minedStats.activeCount}`,
                          de: `${minedStats.activeCount} im SRS aktiv`,
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-stone-900 dark:text-white">
                        {t3(lang, {
                          en: `${minedStats.readyCount} ready (${minedStats.dueCount} due)`,
                          ko: `${minedStats.readyCount} 대기 (복습 ${minedStats.dueCount})`,
                          de: `${minedStats.readyCount} bereit (${minedStats.dueCount} fällig)`,
                        })}
                      </span>
                      {minedStats.masteredCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400">
                            {t3(lang, {
                              en: `${minedStats.masteredCount} mastered`,
                              ko: `숙달 ${minedStats.masteredCount}`,
                              de: `${minedStats.masteredCount} beherrscht`,
                            })}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {t3(lang, {
                        en: 'Active mined cards blend automatically into Daily Reviews and can be drilled directly in any mode below.',
                        ko: '활성화된 채집 문장은 일일 복습에 자동 포함되며, 원하는 연습 형식으로 바로 학습할 수 있습니다.',
                        de: 'Aktive gesammelte Karten erscheinen automatisch in den täglichen Wiederholungen und lassen sich direkt üben.',
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={t3(lang, { en: 'Mined study format', ko: '채집 학습 형식', de: 'Übungsformat' })}
                      value={minedStudyFormat}
                      onChange={(e) => setMinedStudyFormat(e.target.value as PracticeFormat)}
                      className="px-3 py-2 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-stone-800 dark:text-slate-200"
                    >
                      <option value="flashcard">
                        {t3(lang, { en: 'Flashcards', ko: '플래시카드', de: 'Lernkarten' })}
                      </option>
                      <option value="typed_recall">
                        {t3(lang, { en: 'Typed Recall', ko: '직접 입력 회상', de: 'Schreibabruf' })}
                      </option>
                      <option value="listening_comprehension">
                        {t3(lang, { en: 'Listening', ko: '듣기 이해', de: 'Hörverstehen' })}
                      </option>
                      <option value="dictation">
                        {t3(lang, { en: 'Dictation', ko: '받아쓰기', de: 'Diktat' })}
                      </option>
                    </select>

                    <button
                      type="button"
                      data-testid="study-mined-deck-btn"
                      onClick={() =>
                        onStartStudy({
                          mode: readyMined.length > 0 ? 'daily_review' : 'free_practice',
                          practiceFormat: minedStudyFormat,
                          customSet: readyMined.length > 0 ? readyMined : allMinedStudyItems,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {readyMined.length > 0
                          ? t3(lang, {
                              en: `Study Due / Ready (${readyMined.length})`,
                              ko: `대기 덱 학습 (${readyMined.length})`,
                              de: `Fällige lernen (${readyMined.length})`,
                            })
                          : t3(lang, {
                              en: `Practice All Mined (${allMinedStudyItems.length})`,
                              ko: `전체 채집 연습 (${allMinedStudyItems.length})`,
                              de: `Alle üben (${allMinedStudyItems.length})`,
                            })}
                      </span>
                    </button>

                    {onBulkActivateMinedSrs && (
                      <button
                        type="button"
                        onClick={() => onBulkActivateMinedSrs(!allActive)}
                        className="px-3 py-2 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 text-xs font-semibold text-stone-700 dark:text-slate-300 cursor-pointer"
                      >
                        {allActive
                          ? t3(lang, { en: 'Pause All SRS', ko: '전체 SRS 보류', de: 'Alle pausieren' })
                          : t3(lang, { en: 'Activate All SRS', ko: '전체 SRS 활성화', de: 'Alle aktivieren' })}
                      </button>
                    )}
                  </div>
                </section>

                <div className="space-y-3">
                  {minedSentences.map((mined) => {
                    const isEditing = editingMinedId === mined.id;
                    const srsActive = Boolean(mined.reviewActive);
                    return (
                      <div
                        key={mined.id}
                        className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                              <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                                {mined.level}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  srsActive
                                    ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                                    : 'text-stone-400 dark:text-slate-500'
                                }
                              >
                                {describeMinedSrsStatus(mined.id, srsActive)}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>
                                {t3(lang, {
                                  en: `From: ${mined.sourceTitle}`,
                                  ko: `출처: ${mined.sourceTitle}`,
                                  de: `Quelle: ${mined.sourceTitle}`,
                                })}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{mined.savedDate}</span>
                            </div>
                            <div
                              lang="ja"
                              className="text-xl font-jp-serif font-semibold text-stone-900 dark:text-white"
                            >
                              <FuriganaText segments={mined.segments} showFurigana={showFurigana} />
                            </div>
                            <div className="text-sm text-stone-600 dark:text-slate-300">
                              {mined.english}
                            </div>
                            {mined.note && (
                              <div className="text-xs text-stone-500 dark:text-slate-400 italic">
                                {mined.note}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0 self-end sm:self-center">
                            {onToggleMinedReviewActive && (
                              <button
                                type="button"
                                onClick={() => onToggleMinedReviewActive(mined.id)}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                                  srsActive
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                                    : 'bg-stone-100 dark:bg-slate-800 border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-400'
                                }`}
                              >
                                <RotateCw className="w-3.5 h-3.5" />
                                <span>
                                  {srsActive
                                    ? t3(lang, { en: 'In SRS', ko: 'SRS 활성', de: 'Im SRS' })
                                    : t3(lang, { en: 'Add to SRS', ko: 'SRS 추가', de: 'Zu SRS' })}
                                </span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handlePlayText(mined.id, mined.japanese)}
                              aria-label={t3(lang, {
                                en: `Play mined sentence ${mined.japanese}`,
                                ko: `채집 문장 ${mined.japanese} 음성 재생`,
                                de: `Gesammelten Satz ${mined.japanese} abspielen`,
                              })}
                              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                                speakingId === mined.id
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-slate-200 hover:bg-stone-200'
                              }`}
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <CopyButton
                              text={mined.japanese}
                              size="sm"
                              ariaLabel={t3(lang, {
                                en: `Copy mined sentence ${mined.japanese}`,
                                ko: `채집 문장 ${mined.japanese} 복사`,
                                de: `Gesammelten Satz ${mined.japanese} kopieren`,
                              })}
                              toastMessage={t3(lang, {
                                en: 'Copied mined sentence',
                                ko: '채집 문장을 복사했습니다',
                                de: 'Gesammelten Satz kopiert',
                              })}
                              className="border-transparent bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700"
                            />
                            {onUpdateMinedSentence && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (isEditing) {
                                    setEditingMinedId(null);
                                  } else {
                                    setEditingMinedId(mined.id);
                                    setEditMinedEnglish(mined.english);
                                    setEditMinedNote(mined.note || '');
                                  }
                                }}
                                aria-label={t3(lang, { en: 'Edit note and meaning', ko: '메모 및 뜻 편집', de: 'Notiz bearbeiten' })}
                                className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700 cursor-pointer"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                            )}
                            {onOpenReadingAcademy && mined.sourceReadingId && !mined.sourceReadingId.startsWith('ptext-') && (
                              <button
                                type="button"
                                onClick={() => onOpenReadingAcademy(mined.sourceReadingId)}
                                className="px-3 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                              >
                                {t3(lang, { en: 'Source Text', ko: '원문 지문', de: 'Quelltext' })}
                              </button>
                            )}
                            {onRemoveMinedSentence && (
                              <button
                                type="button"
                                onClick={() => onRemoveMinedSentence(mined.id)}
                                aria-label={t3(lang, {
                                  en: 'Remove mined sentence',
                                  ko: '채집 문장 삭제',
                                  de: 'Gesammelten Satz entfernen',
                                })}
                                className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-500 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>

                        {isEditing && onUpdateMinedSentence && (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              onUpdateMinedSentence(mined.id, {
                                english: editMinedEnglish,
                                note: editMinedNote,
                              });
                              setEditingMinedId(null);
                            }}
                            className="pt-3 border-t border-stone-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                          >
                            <input
                              type="text"
                              value={editMinedEnglish}
                              onChange={(e) => setEditMinedEnglish(e.target.value)}
                              placeholder={t3(lang, { en: 'Meaning / translation', ko: '뜻 / 번역', de: 'Bedeutung / Übersetzung' })}
                              className="px-3 py-2 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-xs text-stone-900 dark:text-white"
                            />
                            <input
                              type="text"
                              value={editMinedNote}
                              onChange={(e) => setEditMinedNote(e.target.value)}
                              placeholder={t3(lang, { en: 'Personal study note (optional)', ko: '개인 학습 메모 (선택)', de: 'Eigene Notiz (optional)' })}
                              className="px-3 py-2 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-xs text-stone-900 dark:text-white"
                            />
                            <div className="sm:col-span-2 flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingMinedId(null)}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-600 dark:text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                              >
                                {t3(lang, { en: 'Cancel', ko: '취소', de: 'Abbrechen' })}
                              </button>
                              <button
                                type="submit"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>{t3(lang, { en: 'Save', ko: '저장', de: 'Speichern' })}</span>
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        );
      })()}

      {/* TAB 5: PERSONAL IMPORTED TEXTS */}
      {effectiveTab === 'texts' && (
        <div className="mt-6 space-y-5">
          {onAddPersonalText && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTextRaw.trim()) return;
                onAddPersonalText(newTextTitle, newTextRaw);
                setNewTextTitle('');
                setNewTextRaw('');
              }}
              className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
            >
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Save Personal Japanese Text',
                  ko: '새 일본어 지문 저장',
                  de: 'Eigenen japanischen Text speichern',
                })}
              </h2>
              <input
                type="text"
                value={newTextTitle}
                onChange={(e) => setNewTextTitle(e.target.value)}
                placeholder={t3(lang, {
                  en: 'Title (optional)',
                  ko: '제목 (선택)',
                  de: 'Titel (optional)',
                })}
                className="w-full px-3.5 py-2 text-sm rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-stone-900 dark:text-white"
              />
              <textarea
                rows={4}
                lang="ja"
                value={newTextRaw}
                onChange={(e) => setNewTextRaw(e.target.value)}
                placeholder={t3(lang, {
                  en: 'Paste a Japanese article, journal entry, or dialogue...',
                  ko: '읽고 싶은 일본어 기사, 일기, 대화문을 붙여넣으세요...',
                  de: 'Füge einen japanischen Artikel, Tagebucheintrag oder Dialog ein...',
                })}
                className="w-full px-3.5 py-2.5 text-sm font-jp rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-stone-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={!newTextRaw.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  {t3(lang, {
                    en: 'Save Personal Text',
                    ko: '개인 텍스트 저장',
                    de: 'Text speichern',
                  })}
                </span>
              </button>
            </form>
          )}

          {personalTexts.length === 0 ? (
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-stone-600 dark:text-slate-400">
              {t3(lang, {
                en: 'No personal imported Japanese texts yet.',
                ko: '저장된 개인 일본어 텍스트가 아직 없습니다.',
                de: 'Noch keine eigenen japanischen Texte gespeichert.',
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {personalTexts.map((pt) => {
                const isExpanded = expandedTextMineId === pt.id;
                const extractedSentences = isExpanded
                  ? splitPersonalTextIntoSentences(pt.rawText)
                  : [];
                const alreadyMinedSet = new Set(minedSentences.map((m) => m.japanese));

                return (
                  <article
                    key={pt.id}
                    className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-xl p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-stone-900 dark:text-white">{pt.title}</h3>
                        <span className="text-[11px] font-mono-tabular text-stone-500">{pt.createdDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {onMineSentence && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedTextMineId(isExpanded ? null : pt.id)
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                              isExpanded
                                ? 'bg-[#C83E2B] text-white'
                                : 'bg-[#F3ECE0] dark:bg-slate-800 text-stone-800 dark:text-slate-200 hover:bg-[#E7DEC8]'
                            }`}
                          >
                            <Pickaxe className="w-3.5 h-3.5" />
                            <span>
                              {isExpanded
                                ? t3(lang, { en: 'Hide Sentences', ko: '문장 접기', de: 'Sätze schließen' })
                                : t3(lang, { en: 'Mine Sentences', ko: '문장 채집하기', de: 'Sätze sammeln' })}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handlePlayText(pt.id, pt.rawText.slice(0, 300))}
                          className="p-2 rounded-lg bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-200 cursor-pointer"
                          aria-label={t3(lang, {
                            en: 'Play text audio',
                            ko: '텍스트 음성 재생',
                            de: 'Text vorlesen',
                          })}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        {onDeletePersonalText && (
                          <button
                            type="button"
                            onClick={() => onDeletePersonalText(pt.id, false)}
                            className="p-2 rounded-lg bg-stone-100 dark:bg-slate-800 text-stone-500 hover:text-rose-600 cursor-pointer"
                            aria-label={t3(lang, {
                              en: 'Delete personal text',
                              ko: '개인 텍스트 삭제',
                              de: 'Eigenen Text löschen',
                            })}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {!isExpanded ? (
                      <p lang="ja" className="text-sm font-jp text-stone-700 dark:text-slate-300 whitespace-pre-wrap line-clamp-4">
                        {pt.rawText}
                      </p>
                    ) : (
                      <div className="pt-2 border-t border-stone-100 dark:border-slate-800 space-y-2">
                        <div className="text-xs text-stone-500 dark:text-slate-400">
                          {t3(lang, {
                            en: `${extractedSentences.length} sentences detected — add an optional meaning and click Mine to SRS.`,
                            ko: `문장 ${extractedSentences.length}개 추출됨 — 뜻이나 메모를 입력하고 SRS에 바로 채집하세요.`,
                            de: `${extractedSentences.length} Sätze erkannt — optionale Bedeutung eingeben und zum SRS sammeln.`,
                          })}
                        </div>
                        {extractedSentences.map((sent, sIdx) => {
                          const key = `${pt.id}-${sIdx}`;
                          const isMined = alreadyMinedSet.has(sent);
                          return (
                            <div
                              key={key}
                              className="p-3 rounded-lg bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                            >
                              <div className="space-y-1.5 flex-1 min-w-0">
                                <div lang="ja" className="text-sm font-jp text-stone-900 dark:text-white">
                                  {sent}
                                </div>
                                {!isMined && (
                                  <input
                                    type="text"
                                    value={textMineNotes[key] || ''}
                                    onChange={(e) =>
                                      setTextMineNotes((prev) => ({ ...prev, [key]: e.target.value }))
                                    }
                                    placeholder={t3(lang, {
                                      en: 'Optional meaning / translation for flashcard back...',
                                      ko: '플래시카드 뒷면 뜻 / 번역 (선택)...',
                                      de: 'Optionale Bedeutung für Kartenrückseite...',
                                    })}
                                    className="w-full px-2.5 py-1.5 rounded-md border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-stone-800 dark:text-slate-200"
                                  />
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handlePlayText(key, sent)}
                                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 text-stone-700 dark:text-slate-200 cursor-pointer"
                                  aria-label={t3(lang, { en: 'Listen', ko: '듣기', de: 'Anhören' })}
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={isMined}
                                  onClick={() => {
                                    if (!onMineSentence) return;
                                    const meaning = (textMineNotes[key] || '').trim();
                                    onMineSentence({
                                      sourceReadingId: pt.id,
                                      sourceTitle: pt.title,
                                      level: appState.settings.selectedLevel,
                                      japanese: sent,
                                      segments: [{ text: sent }],
                                      english: meaning || pt.title,
                                      reviewActive: true,
                                    });
                                  }}
                                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                                    isMined
                                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 cursor-default'
                                      : 'bg-[#C83E2B] hover:bg-[#B03221] text-white'
                                  }`}
                                >
                                  {isMined ? (
                                    <>
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      <span>{t3(lang, { en: 'Mined', ko: '채집됨', de: 'Gesammelt' })}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Sparkles className="w-3.5 h-3.5" />
                                      <span>{t3(lang, { en: 'Mine to SRS', ko: 'SRS 채집', de: 'Zu SRS' })}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: PERSONAL STUDY NOTES */}
      {effectiveTab === 'notes' && (
        <div className="mt-6 space-y-5">
          {onAddPersonalNote && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newNoteBody.trim()) return;
                onAddPersonalNote(newNoteTitle, newNoteBody);
                setNewNoteTitle('');
                setNewNoteBody('');
              }}
              className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
            >
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Add Personal Study Note',
                  ko: '새 학습 메모 작성',
                  de: 'Neue Lernnotiz hinzufügen',
                })}
              </h2>
              <input
                type="text"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                placeholder={t3(lang, {
                  en: 'Note title (e.g. Keigo nuance notes)',
                  ko: '메모 제목 (예: 경어 표현 정리)',
                  de: 'Notiztitel (z. B. Höflichkeitsnuancen)',
                })}
                className="w-full px-3.5 py-2 text-sm rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-stone-900 dark:text-white"
              />
              <textarea
                rows={3}
                value={newNoteBody}
                onChange={(e) => setNewNoteBody(e.target.value)}
                placeholder={t3(lang, {
                  en: 'Write grammar takeaways, vocabulary nuances, or example sentences...',
                  ko: '기억할 문법 포인트, 어휘 뉘앙스, 예문을 적어 두세요...',
                  de: 'Notiere Grammatikpunkte, Vokabelnuancen oder Beispielsätze...',
                })}
                className="w-full px-3.5 py-2 text-sm rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-stone-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={!newNoteBody.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t3(lang, { en: 'Save Note', ko: '메모 저장', de: 'Notiz speichern' })}</span>
              </button>
            </form>
          )}

          {personalNotes.length === 0 ? (
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-stone-600 dark:text-slate-400">
              {t3(lang, {
                en: 'No personal study notes saved yet.',
                ko: '작성한 학습 메모가 아직 없습니다.',
                de: 'Noch keine eigenen Lernnotizen gespeichert.',
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {personalNotes.map((note) => (
                <article
                  key={note.id}
                  className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-stone-900 dark:text-white">{note.title}</h3>
                      <span className="text-[11px] font-mono-tabular text-stone-500">
                        {note.updatedDate}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-stone-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {note.body}
                    </p>
                  </div>
                  {onDeletePersonalNote && (
                    <div className="flex justify-end pt-2 border-t border-stone-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => onDeletePersonalNote(note.id)}
                        className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t3(lang, { en: 'Delete', ko: '삭제', de: 'Löschen' })}</span>
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 7: JAPANESE REFERENCE TOOLS (HIRAGANA / KATAKANA / KANJI / SHODO) */}
      {effectiveTab === 'reference' && (
        <div className="mt-6 space-y-5">
          <div className="inline-flex items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl gap-1">
            {(
              [
                {
                  id: 'hiragana' as const,
                  label: t3(lang, {
                    en: 'Hiragana (平仮名)',
                    ko: '히라가나 (平仮名)',
                    de: 'Hiragana (平仮名)',
                  }),
                },
                {
                  id: 'katakana' as const,
                  label: t3(lang, {
                    en: 'Katakana (片仮名)',
                    ko: '가타카나 (片仮名)',
                    de: 'Katakana (片仮名)',
                  }),
                },
                {
                  id: 'kanji' as const,
                  label: t3(lang, {
                    en: 'Kanji & Shodō (漢字·書道)',
                    ko: '기초 한자 & 서예 (漢字·書道)',
                    de: 'Kanji & Shodō (漢字·書道)',
                  }),
                },
              ]
            ).map((rt) => (
              <button
                key={rt.id}
                type="button"
                onClick={() => setRefTab(rt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  refTab === rt.id
                    ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-400'
                }`}
              >
                {rt.label}
              </button>
            ))}
          </div>

          {(refTab === 'hiragana' || refTab === 'katakana') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-4 grid grid-cols-5 gap-2">
                {(refTab === 'hiragana' ? HIRAGANA_GOJUON : KATAKANA_GOJUON).map((cell) => (
                  <button
                    key={cell.kana}
                    type="button"
                    onClick={() => {
                      setSelectedKanaCell(cell);
                      handlePlayText(cell.kana, cell.kana);
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                      selectedKanaCell?.kana === cell.kana
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : 'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-800 text-stone-900 dark:text-white hover:border-[#C83E2B]'
                    }`}
                  >
                    <div lang="ja" className="font-jp-serif text-xl font-bold">{cell.kana}</div>
                    <div className="text-[11px] font-mono-tabular opacity-80">{cell.romaji}</div>
                  </button>
                ))}
              </div>
              {selectedKanaCell && (
                <div className="lg:col-span-4 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span lang="ja" className="font-jp-serif text-4xl font-bold text-[#C83E2B]">
                      {selectedKanaCell.kana}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePlayText(selectedKanaCell.kana, selectedKanaCell.kana)}
                      aria-label={t3(lang, {
                        en: `Play audio for ${selectedKanaCell.kana}`,
                        ko: `${selectedKanaCell.kana} 발음 듣기`,
                        de: `Aussprache für ${selectedKanaCell.kana} abspielen`,
                      })}
                      className="p-2.5 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xs font-mono-tabular text-stone-500">
                    {selectedKanaCell.romaji} · {selectedKanaCell.exampleWord} ({localizeKanaMeaning(selectedKanaCell.exampleMeaning, lang)})
                  </div>
                  <ShodoCanvas character={selectedKanaCell.kana} uiLanguage={lang} />
                </div>
              )}
            </div>
          )}

          {refTab === 'kanji' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-4 grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-[420px] overflow-y-auto">
                {Object.values(A1_KANJI_DICTIONARY).map((k) => {
                  const locK = localizeKanjiMeta(k, lang);
                  return (
                    <button
                      key={k.kanji}
                      type="button"
                      onClick={() => setSelectedShodoKanji(k.kanji)}
                      className={`p-2 rounded-xl border text-center cursor-pointer ${
                        selectedShodoKanji === k.kanji
                          ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                          : 'bg-[#F6F1E6] dark:bg-slate-900 border-[#DFD6C7] dark:border-slate-800 text-stone-900 dark:text-white'
                      }`}
                    >
                      <div lang="ja" className="font-jp-serif text-xl font-bold">{k.kanji}</div>
                      <div className="text-[10px] truncate opacity-80">{locK.coreMeaning}</div>
                    </button>
                  );
                })}
              </div>
              <div className="lg:col-span-5 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
                {A1_KANJI_DICTIONARY[selectedShodoKanji] && (() => {
                  const k = localizeKanjiMeta(A1_KANJI_DICTIONARY[selectedShodoKanji], lang);
                  return (
                    <div className="space-y-1 text-xs">
                      <div className="text-lg font-bold text-stone-900 dark:text-white">
                        {selectedShodoKanji} — {k.coreMeaning}
                      </div>
                      <div className="text-stone-600 dark:text-slate-300">
                        {t3(lang, { en: 'On', ko: '음독', de: 'On-Lesung' })}: {k.onyomi || '—'} ·{' '}
                        {t3(lang, { en: 'Kun', ko: '훈독', de: 'Kun-Lesung' })}: {k.kunyomi || '—'}
                      </div>
                    </div>
                  );
                })()}
                <ShodoCanvas character={selectedShodoKanji} uiLanguage={lang} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 8: LEGACY MISTAKE NOTEBOOK DEEP LINK (Primary home is Review) */}
      {effectiveTab === 'mistakes' && (
        <div className="mt-6 space-y-4">
          {onOpenReviewMistakes && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950 dark:text-amber-200">
              <span className="inline-flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                {t3(lang, {
                  en: 'Mistake History & Remediation now lives primarily inside Review.',
                  ko: '오답 이력과 집중 교정은 이제 복습(Review) 공간에서 기본 제공됩니다.',
                  de: 'Fehlerverlauf & Korrektur befinden sich jetzt hauptsächlich im Bereich Wiederholung.',
                })}
              </span>
              <button
                type="button"
                onClick={onOpenReviewMistakes}
                className="px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white font-semibold cursor-pointer"
              >
                {t3(lang, {
                  en: 'Open in Review',
                  ko: '복습에서 열기',
                  de: 'In Wiederholung öffnen',
                })}
              </button>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-stone-600 dark:text-slate-400">
              {t3(lang, {
                en: 'Automatically logs missed items from Particle Cloze, Sentence Scramble, Conjugation Dojo, and Reading comprehension quizzes.',
                ko: '조사 빈칸 채우기, 문장 배열, 활용 도장, 독해 이해도 퀴즈에서 틀린 문항을 자동으로 기록합니다.',
                de: 'Erfasst automatisch falsche Antworten aus Partikel-Lückentexten, Satzbau, Konjugations-Dojo und Lesequizzen.',
              })}
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showResolvedMistakes}
                onChange={(e) => setShowResolvedMistakes(e.target.checked)}
                className="rounded border-stone-300 text-[#C83E2B] focus:ring-rose-500"
              />
              <span>
                {t3(lang, {
                  en: `Show Resolved (${allMistakes.length - openMistakesCount})`,
                  ko: `해결됨 표시 (${allMistakes.length - openMistakesCount})`,
                  de: `Gelöste anzeigen (${allMistakes.length - openMistakesCount})`,
                })}
              </span>
            </label>
          </div>

          {visibleMistakes.length === 0 ? (
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-10 text-center">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {allMistakes.length === 0
                  ? t3(lang, {
                      en: 'Your Mistake Notebook Is Clean',
                      ko: '오답 노트가 비어 있습니다',
                      de: 'Dein Fehlerheft ist leer',
                    })
                  : t3(lang, {
                      en: 'All Logged Mistakes Resolved',
                      ko: '기록된 오답을 모두 해결했습니다',
                      de: 'Alle erfassten Fehler gelöst',
                    })}
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
                {t3(lang, {
                  en: 'Whenever you miss a particle drill, sentence scramble, verb conjugation, or reading question, it is captured here with the explanation for targeted review.',
                  ko: '조사 드릴, 문장 배열, 동사 활용, 독해 문제를 틀릴 때마다 해설과 함께 이곳에 모여 집중 복습할 수 있습니다.',
                  de: 'Immer wenn du eine Partikelübung, Satzbau-Aufgabe, Verbkonjugation oder Lesefrage falsch beantwortest, wird sie hier mit Erklärung zur gezielten Wiederholung gespeichert.',
                })}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleMistakes.map((entry) => {
                const academyLabel =
                  entry.academy === 'sentence'
                    ? t3(lang, { en: 'Sentence', ko: '문장', de: 'Satz' })
                    : entry.academy === 'grammar'
                    ? t3(lang, { en: 'Grammar', ko: '문법', de: 'Grammatik' })
                    : entry.academy === 'conjugation'
                    ? t3(lang, { en: 'Conjugation', ko: '활용', de: 'Konjugation' })
                    : entry.academy === 'reading'
                    ? t3(lang, { en: 'Reading', ko: '독해', de: 'Lesen' })
                    : entry.academy;

                return (
                  <article
                    key={entry.id}
                    className={`bg-white dark:bg-[#151A26] border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                      entry.resolved
                        ? 'border-stone-200/70 dark:border-slate-800/70 opacity-75'
                        : 'border-amber-300/80 dark:border-amber-900/60'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                        <span className="uppercase font-semibold text-[#C83E2B] dark:text-rose-400">
                          {academyLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.timestamp.slice(0, 10)}</span>
                        {entry.resolved && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                              {t3(lang, { en: 'Resolved ✓', ko: '해결됨 ✓', de: 'Gelöst ✓' })}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="text-sm font-semibold text-stone-900 dark:text-white font-jp">
                        {entry.prompt}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="text-rose-700 dark:text-rose-400">
                          {t3(lang, { en: 'Your answer: ', ko: '내 답안: ', de: 'Deine Antwort: ' })}
                          <strong className="font-jp">{entry.userAnswer}</strong>
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {t3(lang, { en: 'Expected: ', ko: '정답: ', de: 'Erwartet: ' })}
                          <strong className="font-jp">{entry.expectedAnswer}</strong>
                        </span>
                      </div>

                      <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                        {entry.explanation}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!entry.resolved && onResolveMistake && (
                        <button
                          type="button"
                          onClick={() => onResolveMistake(entry.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {t3(lang, {
                              en: 'Mark Resolved',
                              ko: '해결 표시',
                              de: 'Als gelöst markieren',
                            })}
                          </span>
                        </button>
                      )}
                      {onDismissMistake && (
                        <button
                          type="button"
                          onClick={() => onDismissMistake(entry.id)}
                          className="px-3 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-600 dark:text-slate-300 text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          {entry.dismissed
                            ? t3(lang, { en: 'Restore', ko: '복원', de: 'Wiederherstellen' })
                            : t3(lang, { en: 'Archive', ko: '보관', de: 'Archivieren' })}
                        </button>
                      )}
                      {entry.academy === 'reading' && onOpenReadingAcademy && (
                        <button
                          type="button"
                          onClick={() => onOpenReadingAcademy(entry.sourceId)}
                          className="px-3 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          {t3(lang, { en: 'Revisit Text', ko: '지문 다시 보기', de: 'Text ansehen' })}
                        </button>
                      )}
                      {entry.academy === 'sentence' && (
                        <button
                          type="button"
                          onClick={() => {
                            const target = ALL_SENTENCES.find((s) => s.id === entry.sourceId);
                            if (target) {
                              onStartStudy({ mode: 'free_practice', customSet: [target] });
                            }
                          }}
                          className="px-3 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          {t3(lang, { en: 'Practice Card', ko: '카드 연습', de: 'Karte üben' })}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Character & Vocabulary Inspector Modal */}
      <CharacterPopover
        data={inspectorData}
        onClose={() => setInspectorData(null)}
        audioSpeed={appState.settings.audioSpeed}
        preferredVoiceURI={appState.settings.preferredVoiceURI}
        uiLanguage={lang}
      />
    </div>
  );
};
