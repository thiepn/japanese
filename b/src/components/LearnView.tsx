import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileText,
  Layers,
  List,
  Play,
} from 'lucide-react';
import { localizeCourse, localizeUnit } from '../data/curriculumKoreanOverlay';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { GRAMMAR_TARGETS_BY_UNIT } from '../data/grammarTargetMap';
import { READING_ACADEMY_PASSAGES, ReadingPassage } from '../data/readings';
import { ALL_SENTENCES, SENTENCES_BY_UNIT } from '../data/sentences';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import {
  ALL_LEVELS,
  AcademyFocusState,
  LevelId,
  MinedSentenceItem,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  ProficiencyBand,
  ReadingFluencyRecord,
  ReadingWritingDraftRecord,
  ReviewGrade,
} from '../types/curriculum';
import { getIntlLocale, t3 } from '../utils/i18n';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import { classifyCardState, getLocalDateString } from '../utils/srs';
import { getUnitReadings } from '../utils/unitReadingMap';
import { GrammarHandbookView } from './GrammarHandbookView';
import { LibraryView } from './LibraryView';
import { ReadingAcademyView, ReadingAttemptMeta } from './ReadingAcademyView';
import { StudyLaunchConfig } from './StudyView';

export type LearnSectionId = 'courses' | 'sentences' | 'grammar' | 'reading';

interface LearnViewProps {
  appState: PersistedAppState;
  activeSection: LearnSectionId;
  onChangeSection: (section: LearnSectionId) => void;
  grammarInitialUnitId?: string;
  readingInitialId?: string;
  readingInitialBlockIndex?: number;
  sentenceInitialUnitId?: string;
  sentenceInitialLevel?: LevelId;
  sentenceHighlightedId?: string;
  onOpenUnitWorkspace: (unitId: string) => void;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onUpdateAcademyFocus: (partial: Partial<AcademyFocusState>) => void;
  onUpdateSettings?: (partial: Partial<PersistedAppState['settings']>) => void;
  onToggleFavorite: (sentenceId: string) => void;
  onToggleKoreanBridge: (enabled: boolean) => void;
  onToggleSaveGrammar: (grammarId: string) => void;
  onGradeGrammar: (grammarId: string, grade: ReviewGrade, eventId?: string) => void;
  onRecordConjugationAttempt: (correct: boolean) => void;
  onCompleteReadingAssessment: (
    reading: ReadingPassage,
    score: number,
    totalQuestions: number,
    meta?: ReadingAttemptMeta
  ) => void;
  onToggleSaveReading: (readingId: string) => void;
  onMineSentence: (item: Omit<MinedSentenceItem, 'id' | 'savedDate'>) => void;
  onRecordMistake: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
  onOpenUnitGrammar: (unitId: string, fromReadingId?: string, fromBlockIndex?: number) => void;
  onOpenReadingAcademy: (readingId?: string) => void;
  onOpenUnitAssessment: (unitId: string) => void;
  onAddPersonalText?: (title: string, rawText: string) => void;
  onDeletePersonalText?: (id: string, removeMinedChildren: boolean) => void;
  onLogReadingFluency?: (record: ReadingFluencyRecord) => void;
  onSaveReadingPosition?: (readingId: string, blockIndex: number) => void;
  onSaveReadingWritingDraft?: (draft: ReadingWritingDraftRecord) => void;
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  onSaveCheckpoint?: (cp: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (checkpointId: string) => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  appState,
  activeSection,
  onChangeSection,
  grammarInitialUnitId,
  readingInitialId,
  readingInitialBlockIndex,
  sentenceInitialUnitId,
  sentenceInitialLevel,
  sentenceHighlightedId,
  onOpenUnitWorkspace,
  onStartStudy,
  onUpdateAcademyFocus,
  onUpdateSettings,
  onToggleFavorite,
  onToggleKoreanBridge,
  onToggleSaveGrammar,
  onGradeGrammar,
  onRecordConjugationAttempt,
  onCompleteReadingAssessment,
  onToggleSaveReading,
  onMineSentence,
  onRecordMistake,
  onOpenUnitGrammar,
  onOpenReadingAcademy,
  onOpenUnitAssessment,
  onAddPersonalText,
  onDeletePersonalText,
  onLogReadingFluency,
  onSaveReadingPosition,
  onSaveReadingWritingDraft,
  onRecordPracticeActivity,
  onSaveCheckpoint,
  onClearCheckpoint,
}) => {
  const lang = appState.settings.uiLanguage || 'en';
  const intlLocale = getIntlLocale(lang);
  const todayStr = getLocalDateString();

  const [requestedCourse]=useState(()=>ALL_LEVELS.find(level=>level===new URLSearchParams(location.search).get('level')));
  const [bandFilter, setBandFilter] = useState<'ALL' | ProficiencyBand>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(
    sentenceInitialLevel || requestedCourse || appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel || 'A1.1'
  );
  useEffect(()=>{if(!requestedCourse&&!sentenceInitialLevel)setSelectedLevel(appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel)},[appState.settings.academyFocus?.sentenceCourse,appState.settings.selectedLevel,requestedCourse,sentenceInitialLevel]);


  useEffect(() => {
    if (sentenceInitialLevel) {
      setSelectedLevel(sentenceInitialLevel);
    }
  }, [sentenceInitialLevel]);

  const visibleCourses = useMemo(
    () =>
      COURSE_CATALOG.filter((c) => bandFilter === 'ALL' || c.band === bandFilter),
    [bandFilter]
  );

  const unitsInSelectedCourse = useMemo(
    () => CURRICULUM_UNITS.filter((u) => u.level === selectedLevel),
    [selectedLevel]
  );

  const selectedCourseRaw = useMemo(
    () => COURSE_CATALOG.find((c) => c.level === selectedLevel) || COURSE_CATALOG[0],
    [selectedLevel]
  );
  const selectedCourse = useMemo(
    () => localizeCourse(selectedCourseRaw, lang),
    [selectedCourseRaw, lang]
  );

  return (
    <div
      data-testid="learn-view"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-7 md:py-9 pb-24 md:pb-16 space-y-6"
    >

      {(activeSection==="sentences"||activeSection==="courses")&&<h1>{activeSection==="sentences"?t3(lang,"Sentence Academy","문장 아카데미","Satz-Akademie"):t3(lang,"Courses","과정","Kurse")}</h1>}
      {/* SECTION 1: COURSES & 112 UNIT WORKSPACES */}
      {activeSection === 'courses' && (
        <div className="space-y-6">
          {/* Band Filter + Course Selector */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setBandFilter(b);
                    if (b !== 'ALL') {
                      const first = COURSE_CATALOG.find((c) => c.band === b);
                      if (first) setSelectedLevel(first.level);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    bandFilter === b
                      ? 'bg-[#C83E2B] text-white'
                      : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                  }`}
                >
                  {b === 'ALL' ? t3(lang, 'All A1–C1', '전체 A1–C1', 'Alle A1–C1') : b}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {visibleCourses.map((rawC) => {
                const c = localizeCourse(rawC, lang);
                const selected = rawC.level === selectedLevel;
                const courseUnits = CURRICULUM_UNITS.filter((u) => u.level === rawC.level);
                return (
                  <button
                    key={rawC.level}
                    type="button"
                    onClick={() => setSelectedLevel(rawC.level)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : 'bg-[#FCFBF7] dark:bg-[#141923] border-[#DFD6C7] dark:border-slate-800 text-stone-900 dark:text-white hover:border-[#C83E2B]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tabular">
                      <span className="font-bold">{rawC.level}</span>
                      <span className={selected ? 'text-rose-100' : 'text-stone-500'}>
                        {courseUnits.length} {t3(lang, 'units', '단원', 'Einh.')}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-semibold truncate">{c.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Course Banner */}
          <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                {selectedCourseRaw.level} · {selectedCourseRaw.band}
              </div>
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {selectedCourse.title}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 max-w-2xl">
                {selectedCourse.objective}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onUpdateAcademyFocus({ sentenceCourse: selectedLevel });
                  onStartStudy({ mode: 'learn_new', level: selectedLevel });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>
                  {t3(lang, `Study ${selectedLevel}`, `${selectedLevel} 문장 학습`, `${selectedLevel} lernen`)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateAcademyFocus({
                    sentenceCourse: selectedLevel,
                    grammarCourse: selectedLevel,
                    readingCourse: selectedLevel,
                  });
                }}
                className="px-3.5 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-200 hover:border-[#C83E2B] cursor-pointer"
              >
                {t3(lang, 'Set as Focus Course', '집중 과정으로 설정', 'Als Fokuskurs festlegen')}
              </button>
            </div>
          </section>

          {/* Unit Cards opening Unified Unit Workspace */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {unitsInSelectedCourse.map((rawU) => {
              const u = localizeUnit(rawU, lang);
              const unitSentences = SENTENCES_BY_UNIT[rawU.id] || [];
              const studied = unitSentences.filter(
                (s) => classifyCardState(appState.records[s.id], todayStr) !== 'unseen'
              ).length;
              const targets = GRAMMAR_TARGETS_BY_UNIT[rawU.id] || [];
              const readings = getUnitReadings(rawU);
              const latestCheck = (appState.assessmentAttempts || []).find(
                (a) => a.assessmentId === `unit-check-${rawU.id}`
              );

              return (
                <article
                  key={rawU.id}
                  data-unit-card={rawU.id}
                  className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                        {rawU.level} ·{' '}
                        {t3(
                          lang,
                          `Unit ${String(rawU.unitNumber).padStart(2, '0')}`,
                          `단원 ${String(rawU.unitNumber).padStart(2, '0')}`,
                          `Einheit ${String(rawU.unitNumber).padStart(2, '0')}`
                        )}
                      </span>
                      <span className="text-stone-500 dark:text-slate-400">
                        {studied}/{unitSentences.length} {t3(lang, 'sent', '문장', 'Sätze')} · {targets.length}{' '}
                        {t3(lang, 'gram', '문법', 'Gram.')} ·{' '}
                        {readings.directReadings.length + readings.sharedRelatedReadings.length}{' '}
                        {t3(lang, 'read', '독해', 'Lesen')}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-stone-900 dark:text-white">
                      {u.title}
                    </h3>
                    <p className="mt-1 text-xs text-stone-600 dark:text-slate-400 line-clamp-2">
                      {u.canDoObjective}
                    </p>
                    {latestCheck && (
                      <div className="mt-2 text-[11px] font-mono-tabular text-emerald-700 dark:text-emerald-400 font-semibold">
                        {t3(
                          lang,
                          `Unit Check: ${latestCheck.objectiveCorrect}/${latestCheck.objectiveTotal}`,
                          `단원 평가 기록: ${latestCheck.objectiveCorrect}/${latestCheck.objectiveTotal}`,
                          `Einheitsprüfung: ${latestCheck.objectiveCorrect}/${latestCheck.objectiveTotal}`
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#ECE4D4] dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenUnitGrammar(rawU.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 text-[11px] font-semibold text-stone-700 dark:text-slate-300 hover:text-[#C83E2B] cursor-pointer"
                      >
                        {t3(lang, 'Grammar', '문법', 'Grammatik')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenUnitAssessment(rawU.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 text-[11px] font-semibold text-stone-700 dark:text-slate-300 hover:text-[#C83E2B] cursor-pointer"
                      >
                        <ClipboardCheck className="w-3 h-3" />
                        <span>{t3(lang, 'Check', '평가', 'Prüfung')}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenUnitWorkspace(rawU.id)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                    >
                      <span>{t3(lang, 'Open Unit', '단원 열기', 'Einheit öffnen')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: SENTENCES CORPUS EXPLORER */}
      {activeSection === 'sentences' && (
        <LibraryView
          appState={appState}
          embedded
          corpusOnly
          initialUnitId={sentenceInitialUnitId}
          initialLevel={sentenceInitialLevel}
          highlightedSentenceId={sentenceHighlightedId}
          initialTab="sentences"
          onToggleFavorite={onToggleFavorite}
          onStartStudy={onStartStudy}
          onOpenUnitGrammar={(uId) => onOpenUnitGrammar(uId)}
          onOpenReadingAcademy={onOpenReadingAcademy}
        />
      )}

      {/* SECTION 3: GRAMMAR ACADEMY */}
      {activeSection === 'grammar' && (
        <GrammarHandbookView
          appState={appState}
          onRecordPracticeActivity={onRecordPracticeActivity}
          initialUnitId={grammarInitialUnitId}
          onStartStudy={onStartStudy}
          onInspectUnitInLibrary={(uId, lvl) => {
            setSelectedLevel(lvl);
            onOpenUnitWorkspace(uId);
          }}
          onOpenUnitStory={(rId) => onOpenReadingAcademy(rId)}
          onUpdateGrammarCourse={(lvl) => onUpdateAcademyFocus({ grammarCourse: lvl })}
          onToggleKoreanBridge={onToggleKoreanBridge}
          onToggleSaveGrammar={onToggleSaveGrammar}
          onGradeGrammar={onGradeGrammar}
          onRecordConjugationAttempt={onRecordConjugationAttempt}
          onRecordMistake={onRecordMistake}
        />
      )}

      {/* SECTION 4: READING ACADEMY */}
      {activeSection === 'reading' && (
        <ReadingAcademyView
          appState={appState}
          embedded
          initialReadingId={readingInitialId}
          initialBlockIndex={readingInitialBlockIndex}
          onUpdateReadingCourse={(lvl) => onUpdateAcademyFocus({ readingCourse: lvl })}
          onCompleteReadingAssessment={onCompleteReadingAssessment}
          onToggleSaveReading={onToggleSaveReading}
          onMineSentence={onMineSentence}
          onRecordMistake={onRecordMistake}
          onOpenUnitGrammar={onOpenUnitGrammar}
          onAddPersonalText={onAddPersonalText}
          onDeletePersonalText={onDeletePersonalText}
          onLogReadingFluency={onLogReadingFluency}
          onSaveReadingPosition={onSaveReadingPosition}
          onSaveReadingWritingDraft={onSaveReadingWritingDraft}
          onRecordPracticeActivity={onRecordPracticeActivity}
          onSaveCheckpoint={onSaveCheckpoint}
          onClearCheckpoint={onClearCheckpoint}
          onUpdateSettings={onUpdateSettings}
        />
      )}
    </div>
  );
};
