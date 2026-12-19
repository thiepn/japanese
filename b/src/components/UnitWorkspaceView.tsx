import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Dumbbell,
  Ear,
  FileText,
  Keyboard,
  MessageSquare,
  Play,
  Puzzle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { localizeCourse, localizeUnit } from '../data/curriculumKoreanOverlay';
import { UNIT_DIALOGUES, localizeDialogue } from '../data/dialogues';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import { GRAMMAR_TARGETS_BY_UNIT } from '../data/grammarTargetMap';
import { localizeReadingPassageMeta } from '../data/readingQuizzesKoreanOverlay';
import { SENTENCES_BY_UNIT, getSentenceTranslation } from '../data/sentences';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  SENTENCE_VARIATION_BANK,
} from '../data/supplementaryPractice';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { LevelId, PersistedAppState, PracticeFormat } from '../types/curriculum';
import { speakJapaneseSentence } from '../utils/audio';
import { t3 } from '../utils/i18n';
import { getInteractiveDialogueDeOverlay, getMissingTranslationNotice } from '../utils/localePacks';
import { classifyCardState, getLocalDateString } from '../utils/srs';
import { getUnitReadings } from '../utils/unitReadingMap';
import { FuriganaText } from './FuriganaText';
import { StudyLaunchConfig } from './StudyView';

interface UnitWorkspaceViewProps {
  unitId: string;
  appState: PersistedAppState;
  onBackToCourses: () => void;
  onSelectUnit: (unitId: string) => void;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onOpenGrammarLesson: (unitId: string, targetId?: string) => void;
  onOpenReading: (readingId: string) => void;
  onOpenUnitAssessment: (unitId: string) => void;
  onOpenPracticeTab: (tab: 'application' | 'mixed', unitId?: string, level?: LevelId) => void;
  onInspectUnitSentences: (unitId: string, level: LevelId) => void;
}

export const UnitWorkspaceView: React.FC<UnitWorkspaceViewProps> = ({
  unitId,
  appState,
  onBackToCourses,
  onSelectUnit,
  onStartStudy,
  onOpenGrammarLesson,
  onOpenReading,
  onOpenUnitAssessment,
  onOpenPracticeTab,
  onInspectUnitSentences,
}) => {
  const lang = appState.settings.uiLanguage || 'en';
  const { comparisonLang, version: localeVersion } = useLocale();
  useLocalePack('sentences');
  useLocalePack('readings');
  useLocalePack('practice');
  const todayStr = getLocalDateString();
  const showFurigana = appState.settings.furiganaMode !== 'always_off';
  const hideTranslations = appState.settings.translationLanguage === 'hidden';

  const unitIndex = useMemo(
    () => CURRICULUM_UNITS.findIndex((u) => u.id === unitId),
    [unitId]
  );
  const rawUnit = unitIndex >= 0 ? CURRICULUM_UNITS[unitIndex] : CURRICULUM_UNITS[0];
  const unit = useMemo(() => localizeUnit(rawUnit, lang), [rawUnit, lang]);
  const rawCourse = useMemo(
    () => COURSE_CATALOG.find((c) => c.level === rawUnit.level) || COURSE_CATALOG[0],
    [rawUnit.level]
  );
  const course = useMemo(() => localizeCourse(rawCourse, lang), [rawCourse, lang]);

  const prevUnit = unitIndex > 0 ? CURRICULUM_UNITS[unitIndex - 1] : null;
  const nextUnit =
    unitIndex >= 0 && unitIndex < CURRICULUM_UNITS.length - 1
      ? CURRICULUM_UNITS[unitIndex + 1]
      : null;

  const sentences = useMemo(() => SENTENCES_BY_UNIT[rawUnit.id] || [], [rawUnit.id]);
  const grammarLessonRaw = useMemo(
    () => GRAMMAR_ACADEMY_LESSONS.find((g) => g.unitId === rawUnit.id),
    [rawUnit.id]
  );
  const grammarLesson = useMemo(
    () => (grammarLessonRaw ? localizeGrammarLesson(grammarLessonRaw, lang) : null),
    [grammarLessonRaw, lang]
  );
  const grammarTargets = useMemo(() => GRAMMAR_TARGETS_BY_UNIT[rawUnit.id] || [], [rawUnit.id]);
  const readingMapping = useMemo(() => getUnitReadings(rawUnit), [rawUnit]);
  const legacyDialogueRaw = useMemo(
    () => UNIT_DIALOGUES.find((d) => d.unitId === rawUnit.id),
    [rawUnit.id]
  );
  const legacyDialogue = useMemo(
    () => (legacyDialogueRaw ? localizeDialogue(legacyDialogueRaw, lang) : undefined),
    [legacyDialogueRaw, lang, localeVersion]
  );
  const courseInteractiveDialogues = useMemo(
    () => INTERACTIVE_DIALOGUE_SCENARIOS.filter((s) => s.level === rawUnit.level),
    [rawUnit.level]
  );
  const courseInteractiveDialogue = useMemo(
    () =>
      courseInteractiveDialogues.find((s) => s.unitId === rawUnit.id) ||
      courseInteractiveDialogues[(rawUnit.unitNumber - 1) % Math.max(1, courseInteractiveDialogues.length)],
    [courseInteractiveDialogues, rawUnit.id, rawUnit.unitNumber]
  );
  const unitSupplementaryStats = useMemo(() => {
    const targetIdSet = new Set(grammarTargets.map((t) => t.id));
    const clozeCount = CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter(
      (c) => c.unitId === rawUnit.id || targetIdSet.has(c.targetId)
    ).length;
    const transformCount = ALL_SENTENCE_TRANSFORMATIONS.filter(
      (t) => t.unitId === rawUnit.id || t.level === rawUnit.level
    ).length;
    const variationCount = SENTENCE_VARIATION_BANK.filter(
      (v) => v.unitId === rawUnit.id || v.level === rawUnit.level
    ).length;
    return {
      clozeCount,
      transformCount,
      variationCount,
      dialogueCount: courseInteractiveDialogues.length,
    };
  }, [grammarTargets, rawUnit.id, rawUnit.level, courseInteractiveDialogues.length]);

  // Honest, evidence-separated unit metrics
  const sentenceMetrics = useMemo(() => {
    let studied = 0;
    let mastered = 0;
    for (const s of sentences) {
      const state = classifyCardState(appState.records[s.id], todayStr);
      if (state !== 'unseen') studied++;
      if (state === 'mastered') mastered++;
    }
    return { studied, mastered, total: sentences.length };
  }, [sentences, appState.records, todayStr]);

  const grammarRec = grammarLessonRaw ? appState.grammarRecords?.[grammarLessonRaw.id] : undefined;
  const latestUnitCheck = useMemo(
    () =>
      (appState.assessmentAttempts || []).find(
        (a) => a.assessmentId === `unit-check-${rawUnit.id}`
      ),
    [appState.assessmentAttempts, rawUnit.id]
  );

  const directReadingsPassed = useMemo(
    () =>
      readingMapping.directReadings.filter(
        (r) =>
          Boolean(appState.readingAssessments?.[r.id]?.passed) ||
          (appState.completedDialogues || []).includes(r.id)
      ).length,
    [readingMapping.directReadings, appState.readingAssessments, appState.completedDialogues]
  );

  const launchUnitPractice = (format: PracticeFormat) => {
    onStartStudy({
      mode: 'free_practice',
      practiceFormat: format,
      level: rawUnit.level,
      unitId: rawUnit.id,
      customSet: sentences,
    });
  };

  return (
    <div
      data-testid="unit-workspace-view"
      data-unit-id={rawUnit.id}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-7 md:py-9 pb-24 md:pb-16 space-y-6"
    >
      {/* Top Breadcrumb & Prev/Next */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCourses}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t3(lang, 'Back to Courses & Units', '과정 및 단원 목록으로', 'Zurück zu Kursen & Einheiten')}</span>
        </button>

        <div className="flex items-center gap-2">
          {prevUnit && (
            <button
              type="button"
              onClick={() => onSelectUnit(prevUnit.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-900 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:border-[#C83E2B] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {prevUnit.level} {t3(lang, 'U', 'U', 'E')}
                {String(prevUnit.unitNumber).padStart(2, '0')}
              </span>
            </button>
          )}
          {nextUnit && (
            <button
              type="button"
              onClick={() => onSelectUnit(nextUnit.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-900 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:border-[#C83E2B] cursor-pointer"
            >
              <span>
                {nextUnit.level} {t3(lang, 'U', 'U', 'E')}
                {String(nextUnit.unitNumber).padStart(2, '0')}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Unit Header Card */}
      <header className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
              <span className="px-2 py-0.5 rounded bg-[#C83E2B] text-white font-bold">
                {rawUnit.level} ·{' '}
                {t3(
                  lang,
                  `Unit ${String(rawUnit.unitNumber).padStart(2, '0')}`,
                  `단원 ${String(rawUnit.unitNumber).padStart(2, '0')}`,
                  `Einheit ${String(rawUnit.unitNumber).padStart(2, '0')}`
                )}
              </span>
              <span className="text-stone-500 dark:text-slate-400">{course.title}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
              {unit.title}
            </h1>
            <p className="text-sm text-stone-600 dark:text-slate-300 max-w-3xl">
              {unit.canDoObjective}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onStartStudy({
                  mode: 'learn_new',
                  level: rawUnit.level,
                  unitId: rawUnit.id,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{t3(lang, 'Study New Sentences', '새 문장 학습', 'Neue Sätze lernen')}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenUnitAssessment(rawUnit.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>{t3(lang, 'Unit Transfer Check', '비공개 단원 평가', 'Einheits-Transfercheck')}</span>
            </button>
          </div>
        </div>

        {/* Honest Evidence-Separated Unit Readiness Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#E6DEC8] dark:border-slate-800 text-xs">
          <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900">
            <div className="text-stone-500 dark:text-slate-400">
              {t3(
                lang,
                'Sentences (Studied / Mastered)',
                '단원 문장 (학습 / 숙달)',
                'Sätze (Gelernt / Beherrscht)'
              )}
            </div>
            <div className="mt-1 font-mono-tabular text-base font-bold text-stone-900 dark:text-white">
              {sentenceMetrics.studied} / {sentenceMetrics.total}{' '}
              <span className="text-xs font-normal text-emerald-700 dark:text-emerald-400">
                ({sentenceMetrics.mastered} {t3(lang, 'mastered', '숙달', 'beherrscht')})
              </span>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900">
            <div className="text-stone-500 dark:text-slate-400">
              {t3(lang, 'Grammar Targets (FSRS)', '문법 목표 (FSRS 상태)', 'Grammatikziele (FSRS)')}
            </div>
            <div className="mt-1 font-mono-tabular text-base font-bold text-stone-900 dark:text-white">
              {grammarTargets.length}{' '}
              <span className="text-xs font-normal text-stone-600 dark:text-slate-400">
                {grammarRec
                  ? t3(lang, '· FSRS active', '· FSRS 활성', '· FSRS aktiv')
                  : t3(lang, '· not activated', '· 미활성', '· nicht aktiviert')}
              </span>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900">
            <div className="text-stone-500 dark:text-slate-400">
              {t3(lang, 'Readings (Direct / Shared)', '독해 지문 (직접 / 연계)', 'Lesetexte (Direkt / Geteilt)')}
            </div>
            <div className="mt-1 font-mono-tabular text-base font-bold text-stone-900 dark:text-white">
              {directReadingsPassed}/{readingMapping.directReadings.length}{' '}
              <span className="text-xs font-normal text-stone-600 dark:text-slate-400">
                (+{readingMapping.sharedRelatedReadings.length} {t3(lang, 'shared', '연계', 'geteilt')})
              </span>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900">
            <div className="text-stone-500 dark:text-slate-400">
              {t3(lang, 'Held-Out Check Evidence', '비공개 전이 평가 근거', 'Nachweis (Transfercheck)')}
            </div>
            <div className="mt-1 font-mono-tabular text-base font-bold text-stone-900 dark:text-white">
              {latestUnitCheck
                ? `${latestUnitCheck.objectiveCorrect}/${latestUnitCheck.objectiveTotal}`
                : t3(lang, 'Not assessed', '미응시', 'Nicht geprüft')}
            </div>
          </div>
        </div>
      </header>

      {/* Active Practice Launchers for this Unit */}
      <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
            <span>
              {t3(lang, 'Active Practice for This Unit', '이 단원의 능동 연습 활동', 'Aktives Training für diese Einheit')}
            </span>
          </h2>
          <span className="text-[11px] text-stone-500 dark:text-slate-400">
            {t3(
              lang,
              'Practice runs freely and stays separate from held-out assessment evidence.',
              '연습은 자유롭게 수행되며 비공개 평가 점수와 분리됩니다.',
              'Übungen laufen frei und bleiben strikt von offiziellen Prüfungsnachweisen getrennt.'
            )}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            {
              format: 'typed_recall' as PracticeFormat,
              icon: Keyboard,
              en: 'Typed Recall',
              ko: '직접 입력 회상',
              de: 'Abruf eintippen',
            },
            {
              format: 'dictation' as PracticeFormat,
              icon: Ear,
              en: 'Dictation',
              ko: '듣고 받아쓰기',
              de: 'Diktat',
            },
            {
              format: 'particle_cloze' as PracticeFormat,
              icon: Sparkles,
              en: 'Particle Cloze',
              ko: '조사 빈칸',
              de: 'Partikel-Lücke',
            },
            {
              format: 'sentence_scramble' as PracticeFormat,
              icon: Puzzle,
              en: 'Scramble',
              ko: '어순 배열',
              de: 'Satzbau',
            },
            {
              format: 'grammar_cloze' as PracticeFormat,
              icon: FileText,
              en: 'Grammar Cloze',
              ko: '문법 빈칸',
              de: 'Grammatik-Lücke',
            },
            {
              format: 'sentence_transformation' as PracticeFormat,
              icon: ArrowRight,
              en: 'Transform',
              ko: '문장 변환',
              de: 'Umformung',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.format}
                type="button"
                onClick={() => launchUnitPractice(item.format)}
                className="flex flex-col items-start gap-1.5 p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 hover:border-[#C83E2B] text-left transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
                <span className="text-xs font-bold text-stone-900 dark:text-white">
                  {t3(lang, item.en, item.ko, item.de)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Content: Grammar + Readings/Dialogue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Unit Grammar Targets & Lesson */}
        <section className="lg:col-span-6 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
              <span>
                {t3(
                  lang,
                  `Unit Grammar Targets (${grammarTargets.length})`,
                  `단원 문법 목표 (${grammarTargets.length})`,
                  `Grammatikziele der Einheit (${grammarTargets.length})`
                )}
              </span>
            </h2>
            <button
              type="button"
              onClick={() => onOpenGrammarLesson(rawUnit.id)}
              className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
            >
              {t3(lang, 'Full Grammar Lesson →', '전체 문법 강의 →', 'Vollständige Grammatiklektion →')}
            </button>
          </div>

          {grammarLesson && (
            <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-1">
              <div className="font-jp text-sm font-bold text-stone-900 dark:text-white">
                {grammarLesson.patternFormula}
              </div>
              <p className="text-xs text-stone-600 dark:text-slate-300 line-clamp-2">
                {grammarLesson.coreExplanation}
              </p>
            </div>
          )}

          <div className="space-y-2">
            {grammarTargets.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onOpenGrammarLesson(rawUnit.id, t.id)}
                className="w-full text-left p-3 rounded-xl bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 hover:border-[#C83E2B] flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                      {t.id}
                    </span>
                    <span className="font-jp font-semibold text-stone-900 dark:text-white truncate">
                      {t.canonicalForm}
                    </span>
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-slate-400 truncate mt-0.5">
                    {unit.title}
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300 shrink-0">
                  {t.expectation === 'P'
                    ? t3(lang, 'Prod', '산출', 'Prod.')
                    : t3(lang, 'Recog', '이해', 'Verst.')}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Right: Readings (Direct + Shared-Related) & Dialogue / Conversation */}
        <section className="lg:col-span-6 space-y-5">
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
                <span>{t3(lang, 'Unit & Shared Readings', '연계 독해 지문', 'Einheits- & Kurslesetexte')}</span>
              </h2>
              <span className="text-[11px] font-mono-tabular text-stone-500">
                {t3(
                  lang,
                  `${readingMapping.directReadings.length} direct · ${readingMapping.sharedRelatedReadings.length} shared`,
                  `직접 ${readingMapping.directReadings.length} · 공유 ${readingMapping.sharedRelatedReadings.length}`,
                  `${readingMapping.directReadings.length} direkt · ${readingMapping.sharedRelatedReadings.length} geteilt`
                )}
              </span>
            </div>

            <div className="space-y-2">
              {readingMapping.directReadings.map((r) => {
                const meta = localizeReadingPassageMeta(r, lang);
                const passed = Boolean(appState.readingAssessments?.[r.id]?.passed);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onOpenReading(r.id)}
                    className="w-full text-left p-3 rounded-xl bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 hover:border-[#C83E2B] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
                          {t3(lang, 'Direct Unit Reading', '직접 배정', 'Direkter Einheitstext')}
                        </span>
                        <span className="text-stone-500">{r.level}</span>
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-stone-900 dark:text-white truncate">
                        {meta.title}
                      </div>
                    </div>
                    {passed && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}

              {readingMapping.sharedRelatedReadings.map((sharedItem) => {
                const r = sharedItem.reading;
                const meta = localizeReadingPassageMeta(r, lang);
                return (
                  <button
                    key={`shared-${r.id}`}
                    type="button"
                    onClick={() => onOpenReading(r.id)}
                    className="w-full text-left p-3 rounded-xl bg-[#F6F1E6]/70 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 hover:border-[#C83E2B] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                        <span className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300">
                          {t3(lang, 'Shared Course Reading', '과정 공유 연계', 'Geteilter Kurstext')}
                        </span>
                        <span className="text-stone-500">{r.level}</span>
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-stone-900 dark:text-white truncate">
                        {meta.title}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Dialogue & Mixed Retrieval Quick Card */}
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
              <span>
                {t3(
                  lang,
                  'Dialogue Application & Mixed Retrieval',
                  '대화 응용 및 통합 복습',
                  'Dialoganwendung & Gemischter Abruf'
                )}
              </span>
            </h2>
            <p className="text-xs text-stone-600 dark:text-slate-400">
              {legacyDialogue
                ? t3(
                    lang,
                    `Rehearse the preserved A1 unit dialogue ("${legacyDialogue.title}") or ${unitSupplementaryStats.dialogueCount} ${rawUnit.level} interactive branching scenarios.`,
                    `A1 단원 회화('${legacyDialogue.title}')와 ${rawUnit.level} 대화형 시나리오 ${unitSupplementaryStats.dialogueCount}종으로 실제 발화를 연습하세요.`,
                    `Übe den A1-Einheitsdialog („${legacyDialogue.title}“) oder ${unitSupplementaryStats.dialogueCount} interaktive ${rawUnit.level}-Dialog-Szenarien.`
                  )
                : courseInteractiveDialogue
                  ? (() => {
                      const deDlg = getInteractiveDialogueDeOverlay(courseInteractiveDialogue.id);
                      const dlgTitleDe = deDlg?.titleDe || getMissingTranslationNotice('de', 'practice');
                      return t3(
                        lang,
                        `Launch "${courseInteractiveDialogue.titleEn}" (${unitSupplementaryStats.dialogueCount} ${rawUnit.level} scenarios), ${unitSupplementaryStats.clozeCount} unit cloze items, and ${unitSupplementaryStats.transformCount} transformations.`,
                        `${rawUnit.level} 대화 시나리오 '${courseInteractiveDialogue.titleKo}'(총 ${unitSupplementaryStats.dialogueCount}종) · 문맥 빈칸 ${unitSupplementaryStats.clozeCount}문항 · 변환 ${unitSupplementaryStats.transformCount}문항을 실행할 수 있습니다.`,
                        `Starte „${dlgTitleDe}“ (${unitSupplementaryStats.dialogueCount} ${rawUnit.level}-Szenarien), ${unitSupplementaryStats.clozeCount} Lückentext-Aufgaben und ${unitSupplementaryStats.transformCount} Satzumformungen.`
                      );
                    })()
                  : ''}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenPracticeTab('application', rawUnit.id, rawUnit.level)}
                className="px-3.5 py-2 rounded-xl bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-xs font-semibold text-stone-900 dark:text-white cursor-pointer"
              >
                {t3(lang, 'Open Interactive Dialogue →', '대화형 시나리오 열기 →', 'Interaktiven Dialog öffnen →')}
              </button>
              <button
                type="button"
                onClick={() => onOpenPracticeTab('mixed', rawUnit.id, rawUnit.level)}
                className="px-3.5 py-2 rounded-xl bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-xs font-semibold text-stone-900 dark:text-white cursor-pointer"
              >
                {t3(lang, 'Mixed Retrieval Session →', '통합 인출 세션 →', 'Gemischte Abrufübung →')}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Canonical Unit Sentences Preview */}
      <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-stone-900 dark:text-white">
            {t3(
              lang,
              `Canonical Unit Sentences (${sentences.length})`,
              `단원 정규 문장 (${sentences.length})`,
              `Kanonische Einheitssätze (${sentences.length})`
            )}
          </h2>
          <button
            type="button"
            onClick={() => onInspectUnitSentences(rawUnit.id, rawUnit.level)}
            className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
          >
            {t3(lang, 'View All in Sentence Explorer →', '서재에서 전체 보기 →', 'Alle im Satz-Explorer ansehen →')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {sentences.slice(0, 8).map((s) => (
            <div
              key={s.id}
              className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div lang="ja" className="font-jp text-sm font-semibold text-stone-900 dark:text-white">
                  <FuriganaText segments={s.segments} showFurigana={showFurigana} />
                </div>
                {!hideTranslations && (
                  <div className="text-xs text-stone-500 dark:text-slate-400 truncate mt-0.5">
                    {getSentenceTranslation(s, lang)}
                    {comparisonLang && (
                      <span className="ml-2 text-stone-400 dark:text-slate-500">
                        · {getSentenceTranslation(s, comparisonLang)}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  speakJapaneseSentence(
                    s.japanese,
                    appState.settings.audioSpeed,
                    undefined,
                    undefined,
                    undefined,
                    appState.settings.preferredVoiceURI
                  )
                }
                aria-label={t3(
                  lang,
                  `Listen to ${s.japanese}`,
                  `${s.japanese} 듣기`,
                  `${s.japanese} anhören`
                )}
                className="p-2 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
