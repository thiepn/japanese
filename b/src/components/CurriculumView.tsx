import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Grid,
  Layers,
  MessageSquare,
  Play,
  Search,
  Volume2,
} from 'lucide-react';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { localizeCourse, localizeUnit } from '../data/curriculumKoreanOverlay';
import { UNIT_DIALOGUES, localizeDialogue } from '../data/dialogues';
import { ExtendedComparisonCard } from '../data/grammarCatalog';
import { localizeGrammarContrast } from '../data/grammarContrastsKoreanOverlay';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import {
  GRAMMAR_COMPARISONS,
  GRAMMAR_HANDBOOK,
  HIRAGANA_GOJUON,
  KATAKANA_GOJUON,
  KanaCell,
} from '../data/referenceData';
import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES, SENTENCES_BY_UNIT } from '../data/sentences';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import {
  CurriculumSubTab,
  LevelId,
  PersistedAppState,
  ProficiencyBand,
  getBandForLevel,
} from '../types/curriculum';
import { speakJapaneseSentence } from '../utils/audio';
import { getIntlLocale, t3 } from '../utils/i18n';
import { getMissingTranslationNotice } from '../utils/localePacks';
import {
  A1_KANJI_DICTIONARY,
  CharacterInspectorResult,
  inspectTokenOrCharacter,
  localizeKanjiMeta,
} from '../utils/linguistics';
import { classifyCardState, getLocalDateString, isSentenceDue } from '../utils/srs';
import { CharacterPopover } from './CharacterPopover';
import { FuriganaText } from './FuriganaText';
import { ShodoCanvas } from './ShodoCanvas';
import { StudyLaunchConfig } from './StudyView';

interface CurriculumViewProps {
  appState: PersistedAppState;
  initialSubTab?: CurriculumSubTab;
  initialDialogueUnitId?: string;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onInspectUnitInLibrary: (unitId: string, level: LevelId) => void;
  onCompleteDialogue: (unitId: string) => void;
  onOpenUnitGrammar?: (unitId: string) => void;
  onOpenReadingAcademy?: (readingId?: string) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  appState,
  initialSubTab = 'units',
  initialDialogueUnitId,
  onStartStudy,
  onInspectUnitInLibrary,
  onCompleteDialogue,
  onOpenUnitGrammar,
  onOpenReadingAcademy,
}) => {
  const lang = appState.settings.uiLanguage || 'en';
  const { version: localeVersion } = useLocale();
  useLocalePack('practice');
  useLocalePack('grammar');
  const intlLocale = getIntlLocale(lang);
  const [activeSubTab, setActiveSubTab] = useState<CurriculumSubTab>(initialSubTab);
  const [activeBandFilter, setActiveBandFilter] = useState<'ALL' | ProficiencyBand>('ALL');
  const [activeLevelFilter, setActiveLevelFilter] = useState<'ALL' | LevelId>(
    appState.settings.selectedLevel || 'A1.1'
  );

  // Mini-Dialogue state
  const [selectedDialogueUnitId, setSelectedDialogueUnitId] = useState<string>(
    initialDialogueUnitId || UNIT_DIALOGUES[0].unitId
  );
  const [showDialogueTranslation, setShowDialogueTranslation] = useState<boolean>(false);
  const [playingLineIndex, setPlayingLineIndex] = useState<number | null>(null);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  // Grammar Handbook state
  const [grammarSearchQuery, setGrammarSearchQuery] = useState<string>('');
  const [grammarLevelFilter, setGrammarLevelFilter] = useState<'ALL' | LevelId>('ALL');

  // Kana & Kanji Grid state
  const [scriptTab, setScriptTab] = useState<'kanji' | 'hiragana' | 'katakana'>('kanji');
  const [selectedKanaCell, setSelectedKanaCell] = useState<KanaCell | null>(HIRAGANA_GOJUON[0]);
  const [selectedShodoKanji, setSelectedShodoKanji] = useState<string>('日');
  const [inspectorData, setInspectorData] = useState<CharacterInspectorResult | null>(null);

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (initialDialogueUnitId) {
      setSelectedDialogueUnitId(initialDialogueUnitId);
      setSelectedQuizOption(null);
    }
  }, [initialDialogueUnitId]);

  const todayStr = getLocalDateString();

  const visibleCourses = useMemo(
    () =>
      COURSE_CATALOG.filter(
        (c) => activeBandFilter === 'ALL' || c.band === activeBandFilter
      ),
    [activeBandFilter]
  );

  const visibleUnits = useMemo(
    () =>
      CURRICULUM_UNITS.filter((u) => {
        if (activeLevelFilter !== 'ALL') return u.level === activeLevelFilter;
        if (activeBandFilter !== 'ALL') return getBandForLevel(u.level) === activeBandFilter;
        return true;
      }),
    [activeLevelFilter, activeBandFilter]
  );

  const completedDialogues = appState.completedDialogues || [];

  const activeDialogueRaw = useMemo(
    () =>
      UNIT_DIALOGUES.find((d) => d.unitId === selectedDialogueUnitId) || UNIT_DIALOGUES[0],
    [selectedDialogueUnitId]
  );
  const activeDialogue = useMemo(
    () => localizeDialogue(activeDialogueRaw, lang),
    [activeDialogueRaw, lang, localeVersion]
  );

  const handleOpenDialogueForUnit = (unitId: string) => {
    setSelectedDialogueUnitId(unitId);
    setSelectedQuizOption(null);
    setActiveSubTab('dialogues');
  };

  const handleSpeakText = (text: string, lineIdx?: number) => {
    if (typeof lineIdx === 'number') {
      setPlayingLineIndex(lineIdx);
    }
    speakJapaneseSentence(
      text,
      appState.settings.audioSpeed,
      undefined,
      () => {
        if (typeof lineIdx === 'number') {
          setPlayingLineIndex(null);
        }
      },
      () => {
        if (typeof lineIdx === 'number') {
          setPlayingLineIndex(null);
        }
      },
      appState.settings.preferredVoiceURI
    );
  };

  const handlePlayFullDialogue = () => {
    const combinedText = activeDialogue.lines.map((l) => l.japanese).join(' ');
    setPlayingLineIndex(-1);
    speakJapaneseSentence(
      combinedText,
      appState.settings.audioSpeed,
      undefined,
      () => setPlayingLineIndex(null),
      () => setPlayingLineIndex(null),
      appState.settings.preferredVoiceURI
    );
  };

  const handleAnswerDialogueQuiz = (optIndex: number) => {
    setSelectedQuizOption(optIndex);
    if (optIndex === activeDialogue.comprehensionQuestion.correctIndex) {
      onCompleteDialogue(activeDialogue.unitId);
    }
  };

  const localizedGrammarLessons = useMemo(() => {
    return GRAMMAR_HANDBOOK.map((entry) => {
      const academyMatch = GRAMMAR_ACADEMY_LESSONS.find((g) => g.unitId === entry.unitId);
      if (academyMatch && lang !== 'en') {
        const loc = localizeGrammarLesson(academyMatch, lang);
        return {
          ...entry,
          title: loc.title,
          patternFormula: loc.patternFormula,
          coreExplanation: loc.coreExplanation,
          keyTip: loc.keyTip,
          examples: entry.examples.map((ex, idx) => ({
            ...ex,
            english:
              lang === 'ko'
                ? loc.examples[idx]?.korean || getMissingTranslationNotice('ko', 'grammar')
                : loc.examples[idx]?.german || getMissingTranslationNotice('de', 'grammar'),
          })),
        };
      }
      return entry;
    });
  }, [lang, localeVersion]);

  const filteredGrammarLessons = useMemo(() => {
    const q = grammarSearchQuery.trim().toLowerCase();
    return localizedGrammarLessons.filter((entry) => {
      if (grammarLevelFilter !== 'ALL' && entry.level !== grammarLevelFilter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.patternFormula.toLowerCase().includes(q) ||
        entry.coreExplanation.toLowerCase().includes(q) ||
        entry.keyTip.toLowerCase().includes(q) ||
        entry.examples.some(
          (ex) =>
            ex.japanese.toLowerCase().includes(q) ||
            ex.reading.toLowerCase().includes(q) ||
            ex.english.toLowerCase().includes(q)
        )
      );
    });
  }, [localizedGrammarLessons, grammarSearchQuery, grammarLevelFilter]);

  const localizedComparisons = useMemo(() => {
    return GRAMMAR_COMPARISONS.map((c) => {
      const loc = localizeGrammarContrast(c as unknown as ExtendedComparisonCard, lang);
      return {
        ...c,
        title: loc.title,
        leftPattern: loc.leftPattern,
        rightPattern: loc.rightPattern,
        summary: loc.summary,
        leftRule: loc.leftRule,
        rightRule: loc.rightRule,
        leftExample: { ...c.leftExample, en: loc.leftExampleTranslation },
        rightExample: { ...c.rightExample, en: loc.rightExampleTranslation },
      };
    });
  }, [lang]);

  const filteredComparisons = useMemo(() => {
    const q = grammarSearchQuery.trim().toLowerCase();
    if (!q) return localizedComparisons;
    return localizedComparisons.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.leftPattern.toLowerCase().includes(q) ||
        c.rightPattern.toLowerCase().includes(q)
    );
  }, [localizedComparisons, grammarSearchQuery]);

  // Precompute Kanji Mastery Grid stats across ALL_SENTENCES
  const kanjiGridItems = useMemo(() => {
    const entries = Object.values(A1_KANJI_DICTIONARY);
    return entries.map((kInfo) => {
      let totalSentences = 0;
      let studiedSentences = 0;
      let masteredSentences = 0;

      for (const s of ALL_SENTENCES) {
        if (s.japanese.includes(kInfo.kanji)) {
          totalSentences++;
          const rec = appState.records[s.id];
          if (rec) {
            studiedSentences++;
            if (classifyCardState(rec, todayStr) === 'mastered') {
              masteredSentences++;
            }
          }
        }
      }

      const status: 'mastered' | 'studying' | 'unseen' =
        masteredSentences > 0
          ? 'mastered'
          : studiedSentences > 0
          ? 'studying'
          : 'unseen';

      const localizedMeta = localizeKanjiMeta(kInfo, lang);
      return {
        ...localizedMeta,
        totalSentences,
        studiedSentences,
        masteredSentences,
        status,
      };
    });
  }, [appState.records, todayStr, lang]);

  const kanjiStatsSummary = useMemo(() => {
    const total = kanjiGridItems.length;
    const encountered = kanjiGridItems.filter((k) => k.studiedSentences > 0).length;
    const mastered = kanjiGridItems.filter((k) => k.masteredSentences > 0).length;
    return { total, encountered, mastered };
  }, [kanjiGridItems]);

  const showFuriganaInDialogues = appState.settings.furiganaMode !== 'always_off';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 pb-24 md:pb-16">
      {/* Page Header & 4-Tab Curriculum Hub Switcher */}
      <div className="flex flex-col gap-5 pb-6 border-b border-stone-200 dark:border-slate-800">
        <div>
          <div className="text-xs text-stone-500 dark:text-slate-400">
            <span>
              {t3(lang, {
                en: 'Bunshō Curriculum Roadmap (A1–C1)',
                ko: '분쇼(Bunshō) A1–C1 커리큘럼 로드맵',
                de: 'Bunshō-Lehrplanübersicht (A1–C1)',
              })}
            </span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>
              {t3(lang, {
                en: `${CURRICULUM_MANIFEST.totalCourses} Courses · ${CURRICULUM_MANIFEST.totalUnits} Units · ${CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)} Sentences · ${CURRICULUM_MANIFEST.totalGrammarLessons} Grammar Lessons (${CURRICULUM_MANIFEST.totalGrammarTargets} Targets) · ${CURRICULUM_MANIFEST.totalReadings} Readings`,
                ko: `${CURRICULUM_MANIFEST.totalCourses}코스 · ${CURRICULUM_MANIFEST.totalUnits}단원 · ${CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)}문장 · 문법 강의 ${CURRICULUM_MANIFEST.totalGrammarLessons}개 (${CURRICULUM_MANIFEST.totalGrammarTargets}항목) · 독해 ${CURRICULUM_MANIFEST.totalReadings}편`,
                de: `${CURRICULUM_MANIFEST.totalCourses} Kurse · ${CURRICULUM_MANIFEST.totalUnits} Einheiten · ${CURRICULUM_MANIFEST.totalSentences.toLocaleString(intlLocale)} Sätze · ${CURRICULUM_MANIFEST.totalGrammarLessons} Grammatiklektionen (${CURRICULUM_MANIFEST.totalGrammarTargets} Ziele) · ${CURRICULUM_MANIFEST.totalReadings} Lesetexte`,
              })}
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-white">
            {t3(lang, {
              en: 'A1–C1 Japanese Curriculum & Shodō Reference',
              ko: 'A1–C1 일본어 커리큘럼 & 서예(書道) 참고실',
              de: 'A1–C1 Japanisch-Lehrplan & Shodō-Referenz',
            })}
          </h1>
          <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
            {t3(lang, {
              en: 'Navigate all 10 courses and 112 units from absolute beginner A1.1 through advanced C1.2, launch connected Grammar & Reading Academy modules, or practice Kana/Kanji brush calligraphy in Shodō.',
              ko: '입문 A1.1부터 고급 C1.2까지 10개 코스·112개 단원을 탐색하고, 연계된 문법·독해 아카데미를 실행하거나 서예 붓글씨로 가나·한자를 연습하세요.',
              de: 'Navigieren Sie durch alle 10 Kurse und 112 Einheiten von A1.1 bis C1.2, starten Sie verknüpfte Grammatik- & Lese-Module oder üben Sie Kana- und Kanji-Kalligrafie in Shodō.',
            })}
          </p>
        </div>

        {/* 4-Tab Sub-Navigation Switcher */}
        <div
          role="tablist"
          aria-label={t3(lang, {
            en: 'Curriculum section tabs',
            ko: '커리큘럼 하위 탭',
            de: 'Lehrplan-Bereiche',
          })}
          className="inline-flex flex-wrap items-center p-1 bg-stone-200/70 dark:bg-slate-800 rounded-xl self-start gap-1"
        >
          {(
            [
              {
                id: 'units',
                label: t3(lang, {
                  en: '112 Units (A1–C1)',
                  ko: '112개 단원 (A1–C1)',
                  de: '112 Einheiten (A1–C1)',
                }),
                icon: Layers,
              },
              {
                id: 'dialogues',
                label: t3(lang, {
                  en: `A1 Dialogues (${completedDialogues.length}/20)`,
                  ko: `A1 상황 대화 (${completedDialogues.length}/20)`,
                  de: `A1-Dialoge (${completedDialogues.length}/20)`,
                }),
                icon: MessageSquare,
              },
              {
                id: 'grammar',
                label: t3(lang, {
                  en: 'A1 Quick Reference',
                  ko: 'A1 빠른 문법 참고',
                  de: 'A1-Kurzreferenz',
                }),
                icon: FileText,
              },
              {
                id: 'kana_kanji',
                label: t3(lang, {
                  en: 'Shodō & Kana/Kanji',
                  ko: '서예(書道) & 가나/한자',
                  de: 'Shodō & Kana/Kanji',
                }),
                icon: Grid,
              },
            ] as Array<{ id: CurriculumSubTab; label: string; icon: React.ComponentType<{ className?: string }> }>
          ).map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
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

      {/* TAB 1: 10 COURSES & 112 CURRICULUM UNITS (A1–C1) */}
      {activeSubTab === 'units' && (
        <div>
          {/* 5-Band & 10-Course Selector Bar */}
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl gap-1">
                {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => {
                      setActiveBandFilter(band);
                      setActiveLevelFilter('ALL');
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      activeBandFilter === band
                        ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                        : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                    }`}
                  >
                    {band === 'ALL'
                      ? t3(lang, {
                          en: 'All Bands (A1–C1)',
                          ko: '전체 단계 (A1–C1)',
                          de: 'Alle Stufen (A1–C1)',
                        })
                      : t3(lang, {
                          en: `${band} Band`,
                          ko: `${band} 단계`,
                          de: `Stufe ${band}`,
                        })}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                <span>
                  {t3(lang, {
                    en: `Showing ${visibleUnits.length} of ${CURRICULUM_UNITS.length} units`,
                    ko: `전체 ${CURRICULUM_UNITS.length}개 중 ${visibleUnits.length}개 단원 표시`,
                    de: `${visibleUnits.length} von ${CURRICULUM_UNITS.length} Einheiten angezeigt`,
                  })}
                </span>
                {activeLevelFilter !== 'ALL' && (
                  <button
                    type="button"
                    onClick={() => setActiveLevelFilter('ALL')}
                    className="font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Show All Courses',
                      ko: '전체 코스 보기',
                      de: 'Alle Kurse anzeigen',
                    })}
                  </button>
                )}
              </div>
            </div>

            {/* 10 Course Selector Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {visibleCourses.map((courseRaw) => {
                const course = localizeCourse(courseRaw, lang);
                const courseSentences = ALL_SENTENCES.filter((s) => s.level === course.level);
                const courseStudied = courseSentences.filter((s) =>
                  Boolean(appState.records[s.id])
                ).length;
                const isSelected = activeLevelFilter === course.level;
                return (
                  <button
                    key={course.level}
                    type="button"
                    onClick={() =>
                      setActiveLevelFilter(isSelected ? 'ALL' : course.level)
                    }
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#C83E2B] bg-rose-50/50 dark:bg-rose-950/35'
                        : 'border-[#DFD6C7] dark:border-slate-800 bg-[#FCFBF7] dark:bg-[#141923] hover:border-stone-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 text-[11px] font-mono-tabular">
                        <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                          {course.level}
                        </span>
                        <span className="text-stone-500 dark:text-slate-400">
                          {t3(lang, {
                            en: `${course.plannedUnits}u`,
                            ko: `${course.plannedUnits}단원`,
                            de: `${course.plannedUnits} Einh.`,
                          })}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-stone-900 dark:text-white truncate">
                        {course.title}
                      </div>
                      <div className="mt-1 text-[11px] text-stone-500 dark:text-slate-400 font-mono-tabular">
                        {t3(lang, {
                          en: `${courseStudied}/${courseSentences.length} studied`,
                          ko: `${courseStudied}/${courseSentences.length} 학습`,
                          de: `${courseStudied}/${courseSentences.length} gelernt`,
                        })}
                      </div>
                    </div>
                    <div className="mt-2 w-full h-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#C83E2B] origin-left"
                        style={{
                          transform: `scaleX(${
                            courseSentences.length > 0
                              ? courseStudied / courseSentences.length
                              : 0
                          })`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Course Summary Banner when a specific course is selected */}
          {activeLevelFilter !== 'ALL' && (() => {
            const activeMetaRaw = COURSE_CATALOG.find((c) => c.level === activeLevelFilter);
            if (!activeMetaRaw) return null;
            const activeMeta = localizeCourse(activeMetaRaw, lang);
            const courseSentences = ALL_SENTENCES.filter((s) => s.level === activeMeta.level);
            const courseGrammar = GRAMMAR_ACADEMY_LESSONS.filter(
              (g) => g.level === activeMeta.level
            );
            const courseReadings = READING_ACADEMY_PASSAGES.filter(
              (r) => r.level === activeMeta.level
            );
            const unitCheckCount =
              CURRICULUM_MANIFEST.courses.find((c) => c.level === activeMeta.level)?.unitCheckItems || 0;
            return (
              <div className="mt-5 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono-tabular text-[#C83E2B] dark:text-rose-400 font-semibold">
                    {t3(lang, {
                      en: `${activeMeta.level} (${activeMeta.band} Band) · ${activeMeta.japaneseTitle} · ${activeMeta.plannedUnits} Units`,
                      ko: `${activeMeta.level} (${activeMeta.band} 단계) · ${activeMeta.japaneseTitle} · ${activeMeta.plannedUnits}개 단원`,
                      de: `${activeMeta.level} (Stufe ${activeMeta.band}) · ${activeMeta.japaneseTitle} · ${activeMeta.plannedUnits} Einheiten`,
                    })}
                  </div>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                    {activeMeta.title}
                  </h2>
                  <p className="text-xs text-stone-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    {activeMeta.objective}
                  </p>
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-semibold text-stone-700 dark:text-slate-200">
                      {t3(lang, {
                        en: 'Prerequisites: ',
                        ko: '선수 요건: ',
                        de: 'Voraussetzungen: ',
                      })}
                    </span>
                    <span>{activeMeta.prerequisites}</span>
                  </div>
                </div>
                <div className="shrink-0 text-xs font-mono-tabular bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 rounded-xl p-3.5 space-y-1">
                  <div className="font-semibold text-stone-800 dark:text-slate-200">
                    {t3(lang, {
                      en: 'Live Authored / Planned Budget',
                      ko: '코스 수록 콘텐츠 구성',
                      de: 'Kursumfang & Inhalte',
                    })}
                  </div>
                  <div className="text-stone-600 dark:text-slate-400">
                    {t3(lang, { en: 'Sentences:', ko: '문장:', de: 'Sätze:' })}{' '}
                    {courseSentences.length} / {activeMeta.plannedSentences}
                  </div>
                  <div className="text-stone-600 dark:text-slate-400">
                    {t3(lang, {
                      en: `Grammar Lessons: ${courseGrammar.length} / ${activeMeta.plannedUnits} (${activeMeta.plannedGrammarTargets} targets)`,
                      ko: `문법 강의: ${courseGrammar.length} / ${activeMeta.plannedUnits} (${activeMeta.plannedGrammarTargets}개 항목)`,
                      de: `Grammatiklektionen: ${courseGrammar.length} / ${activeMeta.plannedUnits} (${activeMeta.plannedGrammarTargets} Ziele)`,
                    })}
                  </div>
                  <div className="text-stone-600 dark:text-slate-400">
                    {t3(lang, { en: 'Readings:', ko: '독해 지문:', de: 'Lesetexte:' })}{' '}
                    {courseReadings.length} / {activeMeta.plannedReadingTexts}
                  </div>
                  <div className="text-stone-600 dark:text-slate-400">
                    {t3(lang, {
                      en: `Unit Checks: ${unitCheckCount} held-out items`,
                      ko: `단원 점검: ${unitCheckCount}개 비공개 문항`,
                      de: `Einheitstests: ${unitCheckCount} unabhängige Aufgaben`,
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Units Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleUnits.map((unitRaw) => {
              const unit = localizeUnit(unitRaw, lang);
              const sentences = SENTENCES_BY_UNIT[unit.id] || [];
              const total = sentences.length;
              let studied = 0;
              let due = 0;
              let mastered = 0;
              let progressing = 0;

              for (const s of sentences) {
                const rec = appState.records[s.id];
                if (rec) {
                  studied++;
                  if (isSentenceDue(rec, todayStr)) due++;
                  const st = classifyCardState(rec, todayStr);
                  if (st === 'mastered') mastered++;
                  else if (st === 'progressing') progressing++;
                }
              }

              const unseen = total - studied;
              const isDialogueDone = completedDialogues.includes(unit.id);

              return (
                <article
                  key={unit.id}
                  className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    {/* Clean Unboxed Metadata Header */}
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                      <div>
                        <span className="font-semibold text-stone-800 dark:text-slate-200">
                          {t3(lang, {
                            en: `${unit.level} · Unit ${String(unit.unitNumber).padStart(2, '0')}`,
                            ko: `${unit.level} · 단원 ${String(unit.unitNumber).padStart(2, '0')}`,
                            de: `${unit.level} · Einheit ${String(unit.unitNumber).padStart(2, '0')}`,
                          })}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-jp">{unit.japaneseSubtitle}</span>
                      </div>
                      <span className="font-mono-tabular">
                        {t3(lang, {
                          en: `${studied}/${total} studied`,
                          ko: `${studied}/${total} 학습`,
                          de: `${studied}/${total} gelernt`,
                        })}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-stone-900 dark:text-white">
                      {unit.title}
                    </h3>

                    <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                      {unit.description}
                    </p>

                    <div className="mt-3 text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-semibold text-stone-700 dark:text-slate-300">
                        {t3(lang, { en: 'Grammar: ', ko: '핵심 문법: ', de: 'Grammatik: ' })}
                      </span>
                      <span>{unit.grammarFocus.join(' · ')}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 dark:border-slate-800/80">
                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-stone-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2.5">
                      <div
                        className="h-full bg-rose-600 transition-transform duration-200 origin-left"
                        style={{ transform: `scaleX(${total > 0 ? studied / total : 0})` }}
                      />
                    </div>

                    {/* Unboxed Status Breakdown */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                      <span>
                        {t3(lang, {
                          en: `${unseen} unseen`,
                          ko: `미학습 ${unseen}`,
                          de: `${unseen} neu`,
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t3(lang, {
                          en: `${due} due`,
                          ko: `복습대기 ${due}`,
                          de: `${due} fällig`,
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t3(lang, {
                          en: `${progressing} progressing`,
                          ko: `진행중 ${progressing}`,
                          de: `${progressing} im Aufbau`,
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t3(lang, {
                          en: `${mastered} mastered`,
                          ko: `숙달 ${mastered}`,
                          de: `${mastered} gemeistert`,
                        })}
                      </span>
                      {isDialogueDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            {t3(lang, {
                              en: 'Story Read ✓',
                              ko: '대화 완료 ✓',
                              de: 'Dialog gelesen ✓',
                            })}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Unit Action Buttons (3-Step Learning Loop) */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {onOpenUnitGrammar && (
                        <button
                          type="button"
                          onClick={() => onOpenUnitGrammar(unit.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>
                            {t3(lang, {
                              en: '1. Grammar',
                              ko: '1. 문법',
                              de: '1. Grammatik',
                            })}
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          onStartStudy({
                            mode: unseen > 0 ? 'learn_new' : 'free_practice',
                            level: unit.level,
                            unitId: unit.id,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>
                          {unseen > 0
                            ? t3(lang, {
                                en: `2. Study New (${unseen})`,
                                ko: `2. 신규 학습 (${unseen})`,
                                de: `2. Neu lernen (${unseen})`,
                              })
                            : t3(lang, {
                                en: '2. Practice Unit',
                                ko: '2. 단원 연습',
                                de: '2. Einheit üben',
                              })}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenReadingAcademy) {
                            const matchedReading =
                              READING_ACADEMY_PASSAGES.find((r) => r.unitId === unit.id) ||
                              READING_ACADEMY_PASSAGES.find((r) => r.level === unit.level);
                            onOpenReadingAcademy(matchedReading?.id);
                          } else {
                            handleOpenDialogueForUnit(unit.id);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>
                          {isDialogueDone
                            ? t3(lang, {
                                en: '3. Reading ✓',
                                ko: '3. 독해 ✓',
                                de: '3. Lesen ✓',
                              })
                            : t3(lang, {
                                en: '3. Reading',
                                ko: '3. 독해',
                                de: '3. Lesen',
                              })}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onInspectUnitInLibrary(unit.id, unit.level)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-2 text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {t3(lang, {
                            en: `Browse (${total})`,
                            ko: `문장 보기 (${total})`,
                            de: `Ansehen (${total})`,
                          })}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: 20 UNIT MINI-DIALOGUE STORIES */}
      {activeSubTab === 'dialogues' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: 20 Unit Story Selector */}
          <div className="lg:col-span-4 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-4">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-100 dark:border-slate-800">
              <div>
                <h2 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: '20 Situational Stories',
                    ko: '20개 상황별 대화 스토리',
                    de: '20 Alltagsdialoge',
                  })}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t3(lang, {
                    en: `${completedDialogues.length} of 20 comprehension checks passed`,
                    ko: `20개 중 ${completedDialogues.length}개 이해력 확인 완료`,
                    de: `${completedDialogues.length} von 20 Verständnisfragen bestanden`,
                  })}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
              {UNIT_DIALOGUES.map((rawStory) => {
                const story = localizeDialogue(rawStory, lang);
                const isSelected = story.unitId === activeDialogue.unitId;
                const isDone = completedDialogues.includes(story.unitId);
                return (
                  <button
                    key={story.unitId}
                    type="button"
                    onClick={() => {
                      setSelectedDialogueUnitId(story.unitId);
                      setSelectedQuizOption(null);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-rose-600 text-white'
                        : 'hover:bg-stone-100 dark:hover:bg-slate-800/80 text-stone-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-[11px] font-mono-tabular ${
                          isSelected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'
                        }`}
                      >
                        {t3(lang, {
                          en: `${story.level} · Unit ${String(story.unitNumber).padStart(2, '0')}`,
                          ko: `${story.level} · 단원 ${String(story.unitNumber).padStart(2, '0')}`,
                          de: `${story.level} · Einheit ${String(story.unitNumber).padStart(2, '0')}`,
                        })}
                      </div>
                      <div className="text-xs font-semibold truncate">{story.title}</div>
                    </div>
                    {isDone && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Mini-Dialogue Reader & Comprehension Check */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200 dark:border-slate-800">
                <div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    <span className="font-semibold text-rose-600 dark:text-rose-400">
                      {t3(lang, {
                        en: `${activeDialogue.level} · Unit ${String(activeDialogue.unitNumber).padStart(2, '0')}`,
                        ko: `${activeDialogue.level} · 단원 ${String(activeDialogue.unitNumber).padStart(2, '0')}`,
                        de: `${activeDialogue.level} · Einheit ${String(activeDialogue.unitNumber).padStart(2, '0')}`,
                      })}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span lang="ja" className="font-jp">
                      {activeDialogue.japaneseTitle}
                    </span>
                    {completedDialogues.includes(activeDialogue.unitId) && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                          {t3(lang, {
                            en: 'Completed ✓',
                            ko: '완료 ✓',
                            de: 'Abgeschlossen ✓',
                          })}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 dark:text-white">
                    {activeDialogue.title}
                  </h2>
                  <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, { en: 'Setting: ', ko: '상황: ', de: 'Situation: ' })}
                    {activeDialogue.setting}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start">
                  <button
                    type="button"
                    onClick={handlePlayFullDialogue}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>
                      {playingLineIndex === -1
                        ? t3(lang, {
                            en: 'Playing Story...',
                            ko: '대화 재생 중...',
                            de: 'Dialog wird abgespielt...',
                          })
                        : t3(lang, {
                            en: 'Play Full Conversation',
                            ko: '전체 대화 듣기',
                            de: 'Ganzen Dialog abspielen',
                          })}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowDialogueTranslation((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {showDialogueTranslation ? (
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
                </div>
              </div>

              {/* Conversation Lines */}
              <div className="mt-6 space-y-4">
                {activeDialogue.lines.map((line, idx) => {
                  const isRoleA = line.speakerRole === 'A';
                  const isPlayingThis = playingLineIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`p-4 sm:p-5 rounded-2xl border transition-colors ${
                        isPlayingThis
                          ? 'border-rose-500 bg-rose-50/40 dark:bg-rose-950/30'
                          : isRoleA
                          ? 'border-stone-200/90 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-900/80'
                          : 'border-stone-200 dark:border-slate-800 bg-white dark:bg-[#151A26]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                            {line.speaker}
                          </div>
                          <div
                            lang="ja"
                            className="font-jp text-lg sm:text-xl font-semibold text-stone-900 dark:text-white leading-relaxed"
                          >
                            <FuriganaText
                              segments={line.segments}
                              showFurigana={showFuriganaInDialogues}
                            />
                          </div>
                          {showDialogueTranslation && (
                            <div
                              lang={lang}
                              className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 pt-1"
                            >
                              {line.english}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSpeakText(line.japanese, idx)}
                          aria-label={t3(lang, {
                            en: `Play line ${idx + 1} audio`,
                            ko: `${idx + 1}번째 대사 음성 듣기`,
                            de: `Zeile ${idx + 1} abspielen`,
                          })}
                          className="p-2.5 rounded-xl bg-stone-200/70 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-stone-700 dark:text-slate-200 transition-colors shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Comprehension Check Quiz */}
              <div className="mt-8 pt-6 border-t border-stone-200 dark:border-slate-800">
                <div className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  {t3(lang, {
                    en: 'Comprehension Check',
                    ko: '이해력 확인',
                    de: 'Verständnisfrage',
                  })}
                </div>
                <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  {activeDialogue.comprehensionQuestion.question}
                </h3>

                <div className="mt-4 space-y-2.5">
                  {activeDialogue.comprehensionQuestion.options.map((optionText, optIdx) => {
                    const isSelected = selectedQuizOption === optIdx;
                    const isCorrect = optIdx === activeDialogue.comprehensionQuestion.correctIndex;
                    let btnStyle =
                      'border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 hover:border-stone-400 dark:hover:border-slate-600 text-stone-800 dark:text-slate-200';

                    if (selectedQuizOption !== null) {
                      if (isCorrect) {
                        btnStyle =
                          'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isSelected && !isCorrect) {
                        btnStyle =
                          'border-rose-600 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleAnswerDialogueQuiz(optIdx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                      >
                        <span>{optionText}</span>
                        {selectedQuizOption !== null && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedQuizOption !== null && (
                  <div className="mt-4 p-4 rounded-xl bg-stone-100/80 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="font-bold text-stone-900 dark:text-white">
                        {selectedQuizOption === activeDialogue.comprehensionQuestion.correctIndex
                          ? t3(lang, {
                              en: 'Correct! Story marked complete. ',
                              ko: '정답입니다! 스토리가 완료 처리되었습니다. ',
                              de: 'Richtig! Dialog als abgeschlossen markiert. ',
                            })
                          : t3(lang, {
                              en: 'Not quite. ',
                              ko: '아쉽습니다. ',
                              de: 'Nicht ganz. ',
                            })}
                      </span>
                      <span>{activeDialogue.comprehensionQuestion.explanation}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onStartStudy({
                          mode: 'learn_new',
                          level: activeDialogue.level,
                          unitId: activeDialogue.unitId,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg transition-colors shrink-0 self-start cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {t3(lang, {
                          en: `Study Unit ${activeDialogue.unitNumber} Sentences`,
                          ko: `단원 ${activeDialogue.unitNumber} 문장 학습`,
                          de: `Sätze von Einheit ${activeDialogue.unitNumber} lernen`,
                        })}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SEARCHABLE GRAMMAR HANDBOOK & COMPARISONS */}
      {activeSubTab === 'grammar' && (
        <div className="mt-6 space-y-8">
          {/* Search & Level Filter Bar */}
          <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label={t3(lang, {
                  en: 'Search grammar handbook',
                  ko: '문법 핸드북 검색',
                  de: 'Grammatik-Handbuch durchsuchen',
                })}
                placeholder={t3(lang, {
                  en: 'Search particles (は, が, に, で), patterns (〜ませんか, て-form), or English topics...',
                  ko: '조사(は, が, に, で), 문형(〜ませんか, て형), 또는 한국어 주제를 검색하세요...',
                  de: 'Partikeln (は, が, に, で), Muster (〜ませんか, て-Form) oder deutsche Themen suchen...',
                })}
                value={grammarSearchQuery}
                onChange={(e) => setGrammarSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-white placeholder:text-stone-400"
              />
            </div>

            <div className="inline-flex items-center p-1 bg-stone-100 dark:bg-slate-800 rounded-xl self-start sm:self-auto">
              {(['ALL', 'A1.1', 'A1.2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setGrammarLevelFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    grammarLevelFilter === lvl
                      ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {lvl === 'ALL'
                    ? t3(lang, {
                        en: 'All 20 Lessons',
                        ko: '전체 20개 레슨',
                        de: 'Alle 20 Lektionen',
                      })
                    : lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Side-by-Side Particle & Pattern Comparison Guides */}
          {filteredComparisons.length > 0 && (
            <section>
              <div className="mb-4">
                <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: 'Essential A1 Particle & Pattern Comparisons',
                    ko: '핵심 A1 조사·문형 비교 가이드',
                    de: 'Wichtige A1-Partikel- & Mustervergleiche',
                  })}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t3(lang, {
                    en: 'Side-by-side contrasts for the most commonly confused beginner Japanese grammar points.',
                    ko: '입문 단계에서 가장 자주 혼동하는 일본어 핵심 조사와 문형을 나란히 비교해 정리했습니다.',
                    de: 'Direkte Gegenüberstellungen der am häufigsten verwechselten japanischen Anfänger-Grammatikpunkte.',
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredComparisons.map((comp) => (
                  <div
                    key={comp.id}
                    className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                        {comp.title}
                      </h3>
                      <p className="mt-1 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                        {comp.summary}
                      </p>

                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800">
                          <div className="text-xs font-bold text-rose-600 dark:text-rose-400 font-jp">
                            {comp.leftPattern}
                          </div>
                          <p className="mt-1 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                            {comp.leftRule}
                          </p>
                          <div className="mt-2.5 pt-2 border-t border-stone-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
                            <div>
                              <div
                                lang="ja"
                                className="font-jp text-xs font-semibold text-stone-900 dark:text-white"
                              >
                                {comp.leftExample.jp}
                              </div>
                              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                                {comp.leftExample.en}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSpeakText(comp.leftExample.jp)}
                              aria-label={t3(lang, {
                                en: `Pronounce ${comp.leftExample.jp}`,
                                ko: `${comp.leftExample.jp} 발음 듣기`,
                                de: `${comp.leftExample.jp} anhören`,
                              })}
                              className="p-1.5 rounded-lg bg-stone-200/70 dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-rose-600 hover:text-white transition-colors shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800">
                          <div className="text-xs font-bold text-stone-900 dark:text-white font-jp">
                            {comp.rightPattern}
                          </div>
                          <p className="mt-1 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                            {comp.rightRule}
                          </p>
                          <div className="mt-2.5 pt-2 border-t border-stone-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
                            <div>
                              <div
                                lang="ja"
                                className="font-jp text-xs font-semibold text-stone-900 dark:text-white"
                              >
                                {comp.rightExample.jp}
                              </div>
                              <div className="text-[11px] text-stone-500 dark:text-slate-400">
                                {comp.rightExample.en}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSpeakText(comp.rightExample.jp)}
                              aria-label={t3(lang, {
                                en: `Pronounce ${comp.rightExample.jp}`,
                                ko: `${comp.rightExample.jp} 발음 듣기`,
                                de: `${comp.rightExample.jp} anhören`,
                              })}
                              className="p-1.5 rounded-lg bg-stone-200/70 dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-rose-600 hover:text-white transition-colors shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Unit-by-Unit Grammar Lessons */}
          <section>
            <div className="mb-4">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: `Unit-by-Unit Grammar Reference (${filteredGrammarLessons.length})`,
                  ko: `단원별 문법 레퍼런스 (${filteredGrammarLessons.length})`,
                  de: `Grammatikreferenz nach Einheiten (${filteredGrammarLessons.length})`,
                })}
              </h2>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: 'Concise structural formulas, usage rules, and spoken examples for every curriculum unit.',
                  ko: '각 커리큘럼 단원의 핵심 문형 공식, 용법 규칙, 음성 예문을 한눈에 확인하세요.',
                  de: 'Prägnante Strukturformeln, Gebrauchsregeln und gesprochene Beispiele für jede Einheit.',
                })}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredGrammarLessons.map((lesson) => (
                <article
                  key={lesson.unitId}
                  className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-semibold text-rose-600 dark:text-rose-400">
                        {t3(lang, {
                          en: `${lesson.level} · Unit ${String(lesson.unitNumber).padStart(2, '0')}`,
                          ko: `${lesson.level} · 단원 ${String(lesson.unitNumber).padStart(2, '0')}`,
                          de: `${lesson.level} · Einheit ${String(lesson.unitNumber).padStart(2, '0')}`,
                        })}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onStartStudy({
                            mode: 'free_practice',
                            level: lesson.level,
                            unitId: lesson.unitId,
                          })
                        }
                        className="font-semibold text-stone-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                      >
                        {t3(lang, {
                          en: 'Practice Unit →',
                          ko: '단원 연습 →',
                          de: 'Einheit üben →',
                        })}
                      </button>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold text-stone-900 dark:text-white">
                      {lesson.title}
                    </h3>

                    <div
                      lang="ja"
                      className="mt-2.5 px-3 py-2 rounded-xl bg-stone-100/90 dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 font-jp text-xs font-semibold text-stone-900 dark:text-slate-100"
                    >
                      {t3(lang, { en: 'Formula: ', ko: '공식: ', de: 'Formel: ' })}
                      {lesson.patternFormula}
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                      {lesson.coreExplanation}
                    </p>

                    <div className="mt-2.5 text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-semibold text-stone-800 dark:text-slate-200">
                        {t3(lang, { en: 'Key Tip: ', ko: '핵심 팁: ', de: 'Wichtiger Tipp: ' })}
                      </span>
                      <span>{lesson.keyTip}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-stone-100 dark:border-slate-800 space-y-2">
                    {lesson.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div
                            lang="ja"
                            className="font-jp text-sm font-semibold text-stone-900 dark:text-white"
                          >
                            {ex.japanese}
                          </div>
                          <div className="text-[11px] text-stone-500 dark:text-slate-400">
                            {ex.reading} · {ex.english}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSpeakText(ex.japanese)}
                          aria-label={t3(lang, {
                            en: `Pronounce ${ex.japanese}`,
                            ko: `${ex.japanese} 발음 듣기`,
                            de: `${ex.japanese} anhören`,
                          })}
                          className="p-2 rounded-lg bg-stone-200/70 dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-rose-600 hover:text-white transition-colors shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: INTERACTIVE KANA & A1 KANJI MASTERY GRID */}
      {activeSubTab === 'kana_kanji' && (
        <div className="mt-6 space-y-6">
          {/* Script Switcher */}
          <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Interactive Japanese Script & Kanji Mastery Grid',
                  ko: '일본어 문자·한자 마스터 그리드',
                  de: 'Interaktives Schrift- & Kanji-Übersichtsraster',
                })}
              </h2>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: 'Click any A1 Kanji to inspect stroke counts, On/Kun readings, and corpus sentences, or click any Hiragana/Katakana character to hear native pronunciation.',
                  ko: 'A1 한자를 클릭해 획수, 음독·훈독, 예문을 확인하거나 히라가나·가타카나를 눌러 발음을 들어보세요.',
                  de: 'Klicken Sie auf ein A1-Kanji für Strichzahl, On-/Kun-Lesungen und Beispielsätze, oder auf ein Hiragana-/Katakana-Zeichen für die Aussprache.',
                })}
              </p>
            </div>

            <div className="inline-flex items-center p-1 bg-stone-100 dark:bg-slate-800 rounded-xl self-start">
              {(
                [
                  {
                    id: 'kanji',
                    label: t3(lang, {
                      en: `A1 Kanji (${kanjiStatsSummary.total})`,
                      ko: `A1 한자 (${kanjiStatsSummary.total})`,
                      de: `A1-Kanji (${kanjiStatsSummary.total})`,
                    }),
                  },
                  {
                    id: 'hiragana',
                    label: t3(lang, {
                      en: 'Hiragana (46)',
                      ko: '히라가나 (46)',
                      de: 'Hiragana (46)',
                    }),
                  },
                  {
                    id: 'katakana',
                    label: t3(lang, {
                      en: 'Katakana (46)',
                      ko: '가타카나 (46)',
                      de: 'Katakana (46)',
                    }),
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setScriptTab(tab.id);
                    if (tab.id === 'hiragana') setSelectedKanaCell(HIRAGANA_GOJUON[0]);
                    if (tab.id === 'katakana') setSelectedKanaCell(KATAKANA_GOJUON[0]);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    scriptTab === tab.id
                      ? 'bg-white dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* A1 KANJI MASTERY GRID */}
          {scriptTab === 'kanji' && (
            <div className="bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-100 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400 font-mono-tabular">
                <div>
                  <span>
                    {t3(lang, {
                      en: `Encountered in study: ${kanjiStatsSummary.encountered} / ${kanjiStatsSummary.total}`,
                      ko: `학습 출현 한자: ${kanjiStatsSummary.encountered} / ${kanjiStatsSummary.total}`,
                      de: `Im Lernen begegnet: ${kanjiStatsSummary.encountered} / ${kanjiStatsSummary.total}`,
                    })}
                  </span>
                  <span className="mx-2">·</span>
                  <span>
                    {t3(lang, {
                      en: `Mastered (14d+ interval): ${kanjiStatsSummary.mastered} / ${kanjiStatsSummary.total}`,
                      ko: `숙달 (14일+ 간격): ${kanjiStatsSummary.mastered} / ${kanjiStatsSummary.total}`,
                      de: `Gemeistert (14T+-Intervall): ${kanjiStatsSummary.mastered} / ${kanjiStatsSummary.total}`,
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" />
                    <span>{t3(lang, { en: 'Mastered', ko: '숙달', de: 'Gemeistert' })}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-rose-600 inline-block" />
                    <span>{t3(lang, { en: 'Studying', ko: '학습 중', de: 'Im Lernen' })}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-stone-300 dark:bg-slate-700 inline-block" />
                    <span>{t3(lang, { en: 'Unseen', ko: '미학습', de: 'Neu' })}</span>
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {kanjiGridItems.map((item) => {
                  const localizedItem = localizeKanjiMeta(item, lang);
                  let borderClass =
                    'border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900';
                  if (item.status === 'mastered') {
                    borderClass =
                      'border-emerald-500/80 bg-emerald-50/40 dark:bg-emerald-950/30';
                  } else if (item.status === 'studying') {
                    borderClass = 'border-rose-500/80 bg-rose-50/40 dark:bg-rose-950/30';
                  }

                  return (
                    <button
                      key={item.kanji}
                      type="button"
                      onClick={() => {
                        setSelectedShodoKanji(item.kanji);
                        const result = inspectTokenOrCharacter(
                          item.kanji,
                          item.kunyomi
                        );
                        setInspectorData(result);
                      }}
                      className={`p-3 rounded-xl border text-left transition-transform hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer ${borderClass}`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <span
                          lang="ja"
                          className="w-10 h-10 rounded-lg border border-stone-300/70 dark:border-slate-700 genko-cell inline-flex items-center justify-center font-jp-serif text-2xl font-bold text-stone-900 dark:text-white"
                        >
                          {item.kanji}
                        </span>
                        <span className="text-[10px] font-mono-tabular text-stone-400 dark:text-slate-500">
                          {t3(lang, {
                            en: `${item.strokes}画`,
                            ko: `${item.strokes}획`,
                            de: `${item.strokes} Str.`,
                          })}
                        </span>
                      </div>
                      <div className="mt-2">
                        <div className="text-xs font-semibold text-stone-800 dark:text-slate-200 truncate">
                          {localizedItem.coreMeaning}
                        </div>
                        <div className="text-[10px] font-mono-tabular text-stone-500 dark:text-slate-400 mt-0.5">
                          {t3(lang, {
                            en: `${item.studiedSentences}/${item.totalSentences} sent.`,
                            ko: `${item.studiedSentences}/${item.totalSentences}문장`,
                            de: `${item.studiedSentences}/${item.totalSentences} Sätze`,
                          })}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dedicated A1 Kanji Shodō Calligraphy Practice Bar */}
              <div className="mt-6 pt-6 border-t border-stone-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
                    {t3(lang, {
                      en: '書道道場 · Interactive Kanji Brush Studio',
                      ko: '書道道場 · 인터랙티브 한자 서예 연습',
                      de: '書道道場 · Interaktives Kanji-Pinselstudio',
                    })}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(lang, {
                      en: 'Practice Writing A1 Kanji with Sumi Ink',
                      ko: '먹물 붓으로 A1 한자 쓰기 연습',
                      de: 'A1-Kanji mit Sumi-Tusche schreiben üben',
                    })}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                    {t3(lang, {
                      en: 'Select any A1 Kanji below to practice stroke proportions on the Genkō Yōshi 4-quadrant calligraphy square, or click any Kanji card above to inspect its corpus sentences.',
                      ko: '아래 A1 한자를 선택해 원고지 4분할 격자 위에서 균형과 필획을 연습하거나, 위 카드를 눌러 코퍼스 예문을 살펴보세요.',
                      de: 'Wählen Sie unten ein A1-Kanji aus, um Proportionen im Genkō-Yōshi-Raster zu üben, oder klicken Sie oben auf eine Karte für Beispielsätze.',
                    })}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {kanjiGridItems.slice(0, 24).map((k) => (
                      <button
                        key={k.kanji}
                        type="button"
                        onClick={() => setSelectedShodoKanji(k.kanji)}
                        className={`w-9 h-9 rounded-lg font-jp-serif font-bold text-base border transition-colors cursor-pointer ${
                          selectedShodoKanji === k.kanji
                            ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
                            : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-stone-800 dark:text-slate-200 hover:border-[#C83E2B]'
                        }`}
                      >
                        {k.kanji}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-7">
                  {(() => {
                    const activeK = localizeKanjiMeta(
                      A1_KANJI_DICTIONARY[selectedShodoKanji] || A1_KANJI_DICTIONARY['日'],
                      lang
                    );
                    return (
                      <ShodoCanvas
                        character={activeK.kanji}
                        reading={`${activeK.onyomi} · ${activeK.kunyomi}`}
                        meaning={activeK.coreMeaning}
                        strokeCount={activeK.strokes}
                        audioSpeed={appState.settings.audioSpeed}
                        preferredVoiceURI={appState.settings.preferredVoiceURI}
                        soundEffectsEnabled={appState.settings.soundEffectsEnabled}
                        uiLanguage={lang}
                      />
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* HIRAGANA / KATAKANA GOJUON CHART */}
          {(scriptTab === 'hiragana' || scriptTab === 'katakana') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-100 dark:border-slate-800">
                  <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                    {scriptTab === 'hiragana'
                      ? t3(lang, {
                          en: 'Hiragana Gojūon Chart (ひらがな五十音)',
                          ko: '히라가나 오십음도 (ひらがな五十音)',
                          de: 'Hiragana-Gojūon-Tafel (ひらがな五十音)',
                        })
                      : t3(lang, {
                          en: 'Katakana Gojūon Chart (カタカナ五十音)',
                          ko: '가타카나 오십음도 (カタカナ五十音)',
                          de: 'Katakana-Gojūon-Tafel (カタカナ五十音)',
                        })}
                  </h3>
                  <span className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, {
                      en: 'Click any character to pronounce',
                      ko: '글자를 눌러 발음 듣기',
                      de: 'Zum Anhören Zeichen anklicken',
                    })}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2.5">
                  {(scriptTab === 'hiragana' ? HIRAGANA_GOJUON : KATAKANA_GOJUON).map((cell) => {
                    const isSelected = selectedKanaCell?.kana === cell.kana;
                    return (
                      <button
                        key={cell.kana}
                        type="button"
                        onClick={() => {
                          setSelectedKanaCell(cell);
                          handleSpeakText(cell.kana);
                        }}
                        className={`p-3 rounded-xl border text-center transition-colors genko-cell cursor-pointer ${
                          isSelected
                            ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/60 text-stone-900 dark:text-white'
                            : 'border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 hover:border-stone-400 dark:hover:border-slate-600'
                        }`}
                      >
                        <div
                          lang="ja"
                          className="font-jp-serif text-2xl font-bold text-stone-900 dark:text-white"
                        >
                          {cell.kana}
                        </div>
                        <div className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400 mt-0.5">
                          {cell.romaji}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Kana Detail Card */}
              <div className="lg:col-span-4 bg-white dark:bg-[#151A26] border border-stone-200 dark:border-slate-800 rounded-2xl p-6">
                {selectedKanaCell && (
                  <div>
                    <div className="text-xs text-stone-500 dark:text-slate-400">
                      {t3(lang, {
                        en: 'Selected Kana Character (原稿用紙)',
                        ko: '선택한 가나 문자 (原稿用紙)',
                        de: 'Ausgewähltes Kana-Zeichen (原稿用紙)',
                      })}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          lang="ja"
                          className="w-16 h-16 rounded-xl border border-stone-300 dark:border-slate-700 genko-cell inline-flex items-center justify-center font-jp-serif text-4xl font-bold text-stone-900 dark:text-white"
                        >
                          {selectedKanaCell.kana}
                        </span>
                        <span className="font-mono-tabular text-lg font-semibold text-[#C83E2B] dark:text-rose-400">
                          [{selectedKanaCell.romaji}]
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSpeakText(selectedKanaCell.kana)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {t3(lang, {
                            en: 'Speak Kana',
                            ko: '발음 듣기',
                            de: 'Kana anhören',
                          })}
                        </span>
                      </button>
                    </div>

                    <div className="mt-6 pt-5 border-t border-stone-100 dark:border-slate-800">
                      <div className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                        {t3(lang, {
                          en: 'A1 Vocabulary Example',
                          ko: 'A1 대표 어휘 예문',
                          de: 'A1-Wortschatzbeispiel',
                        })}
                      </div>
                      <div className="mt-2 p-4 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                        <div>
                          <div
                            lang="ja"
                            className="font-jp text-lg font-bold text-stone-900 dark:text-white"
                          >
                            {selectedKanaCell.exampleWord}
                          </div>
                          <div className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">
                            {selectedKanaCell.exampleMeaning}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeakText(selectedKanaCell.exampleWord.split(' ')[0])
                          }
                          aria-label={t3(lang, {
                            en: `Pronounce ${selectedKanaCell.exampleWord}`,
                            ko: `${selectedKanaCell.exampleWord} 발음 듣기`,
                            de: `${selectedKanaCell.exampleWord} anhören`,
                          })}
                          className="p-2.5 rounded-xl bg-stone-200/70 dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-5">
                      <ShodoCanvas
                        character={selectedKanaCell.kana}
                        reading={selectedKanaCell.romaji}
                        meaning={selectedKanaCell.exampleWord}
                        audioSpeed={appState.settings.audioSpeed}
                        preferredVoiceURI={appState.settings.preferredVoiceURI}
                        soundEffectsEnabled={appState.settings.soundEffectsEnabled}
                        uiLanguage={lang}
                        compact
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Character & Kanji Concordance Popover */}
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
