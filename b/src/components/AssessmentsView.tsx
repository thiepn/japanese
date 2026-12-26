import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GraduationCap,
  History,
  Info,
  ShieldAlert,
} from 'lucide-react';
import {
  COURSE_ASSESSMENTS,
  CourseAssessmentBlueprint,
  HeldOutOpenProductionItem,
  PLACEMENT_QUESTIONS,
  recommendPlacementCourses,
} from '../data/assessments';
import {
  ALL_UNIT_ASSESSMENT_ITEMS,
  UNIT_COMPLETE_CHECKS_BY_UNIT,
} from '../data/unitAssessments';
import { COURSE_CONSTRAINED_BY_LEVEL } from '../data/constrainedProductionB27';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import {
  localizeCourseAssessmentBriefing,
  localizeCourseObjectiveItem,
  localizeCourseOpenTask,
  localizePlacementQuestion,
  localizeUnitQuickCheck,
} from '../data/assessmentsKoreanOverlay';
import { localizeUnit } from '../data/curriculumKoreanOverlay';
import { CURRICULUM_UNITS } from '../data/units';
import {
  ALL_LEVELS,
  AcademyFocusState,
  AssessmentAttemptRecord,
  EvaluationOutcome,
  LevelId,
  PersistedAppState,
} from '../types/curriculum';
import { useLocalePack } from '../contexts/LocaleContext';
import { getUiStrings, t3 } from '../utils/i18n';
import { getAssessmentDeOverlay, getMissingTranslationNotice } from '../utils/localePacks';
import { JapaneseInput, JapaneseTextarea } from './JapaneseInput';
import {
  EvaluationResult,
  evaluateJapaneseResponse,
  isSafeToSubmitOnEnter,
} from '../utils/evaluation';
import { createAttemptSeed, permuteOptions } from '../utils/optionPermutation';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import {
  ProficiencyAssessmentsTab,
  getOutcomeBadgeStyle,
  getOutcomeLabel,
} from './ProficiencyAssessmentsTab';

export type AssessTab = 'units' | 'courses' | 'proficiency' | 'placement' | 'history';

interface AssessmentsViewProps {
  appState: PersistedAppState;
  initialTab?: AssessTab;
  initialUnitId?: string;
  embedded?: boolean;
  onSaveAssessmentAttempt: (
    attempt: AssessmentAttemptRecord,
    newlyExposedIds: string[]
  ) => void;
  onApplyAcademyFocus: (partial: Partial<AcademyFocusState>) => void;
  onSaveCheckpoint?: (cp: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (checkpointId: string) => void;
}

export const AssessmentsView: React.FC<AssessmentsViewProps> = ({
  appState,
  initialTab,
  initialUnitId,
  embedded = false,
  onSaveAssessmentAttempt,
  onApplyAcademyFocus,
  onSaveCheckpoint,
  onClearCheckpoint,
}) => {
  const lang = appState.settings.uiLanguage || 'en';
  const ui = getUiStrings(lang);
  useLocalePack('assessments');

  const savedAssessmentCp = appState.sessionCheckpoints?.['active-assessment'] as
    | ResumableSessionCheckpoint
    | undefined;
  const restoredBlueprint =
    !initialUnitId && savedAssessmentCp?.assessmentId
      ? COURSE_ASSESSMENTS.find((b) => b.id === savedAssessmentCp.assessmentId) || null
      : null;

  const [activeTab, setActiveTab] = useState<AssessTab>(
    initialUnitId ? 'units' : initialTab || 'courses'
  );

  // Unit Quick Check runner state (112 units, 420 canonical grammar targets)
  const [unitLevelFilter, setUnitLevelFilter] = useState<LevelId>(
    appState.settings.selectedLevel || 'A1.1'
  );
  const [selectedUnitCheckId, setSelectedUnitCheckId] = useState<string | null>(
    initialUnitId || null
  );
  const [unitAnswers, setUnitAnswers] = useState<Record<string, number>>({});
  const [unitSubmitted, setUnitSubmitted] = useState<boolean>(false);
  const [unitAttemptSeed, setUnitAttemptSeed] = useState<string>(() =>
    createAttemptSeed(`unit-${initialUnitId || 'init'}`)
  );

  // Course Transfer Assessment runner state (with resumable checkpoint continuity)
  const [selectedAssessment, setSelectedAssessment] = useState<CourseAssessmentBlueprint | null>(
    restoredBlueprint
  );
  const [courseAttemptSeed, setCourseAttemptSeed] = useState<string>(() =>
    restoredBlueprint && savedAssessmentCp?.assessmentSeed
      ? savedAssessmentCp.assessmentSeed
      : createAttemptSeed('course-init')
  );
  const [phase, setPhase] = useState<'briefing' | 'taking' | 'results'>(
    restoredBlueprint ? 'taking' : 'briefing'
  );
  const [answers, setAnswers] = useState<Record<string, number>>(
    restoredBlueprint && savedAssessmentCp?.assessmentAnswers
      ? savedAssessmentCp.assessmentAnswers
      : {}
  );
  const [courseConstrainedInputs, setCourseConstrainedInputs] = useState<Record<string, string>>(
    restoredBlueprint && savedAssessmentCp?.assessmentConstrainedInputs
      ? savedAssessmentCp.assessmentConstrainedInputs
      : {}
  );
  const [courseConstrainedResults, setCourseConstrainedResults] = useState<
    Record<string, EvaluationResult>
  >({});
  const [openResponses, setOpenResponses] = useState<Record<string, string>>(
    restoredBlueprint && savedAssessmentCp?.assessmentOpenResponses
      ? savedAssessmentCp.assessmentOpenResponses
      : {}
  );
  const [rubricChecked, setRubricChecked] = useState<Record<string, boolean>>(
    restoredBlueprint && savedAssessmentCp?.assessmentRubricChecked
      ? savedAssessmentCp.assessmentRubricChecked
      : {}
  );
  const [lastSubmittedAttempt, setLastSubmittedAttempt] = useState<AssessmentAttemptRecord | null>(
    null
  );

  // Multidimensional Placement state (25 held-out items)
  const storedPlacement=appState.sessionCheckpoints?.['active-placement'] as ResumableSessionCheckpoint|undefined;
  const savedPlacement=storedPlacement?.assessmentSeed&&!appState.assessmentAttempts?.some(a=>a.assessmentId==='multidimensional-placement'&&a.attemptSeed===storedPlacement.assessmentSeed)?storedPlacement:undefined;
  const [placementAnswers, setPlacementAnswers] = useState<Record<string, number>>(()=>{
    const values=savedPlacement?.assessmentAnswers||{};
    return Object.fromEntries(PLACEMENT_QUESTIONS.filter(q=>Number.isInteger(values[q.id])&&values[q.id]>=0&&values[q.id]<q.options.length).map(q=>[q.id,values[q.id]]));
  });
  // Interleave grammar and reading from the lowest tested level upward.
  const placementOrder=useMemo(()=>[...PLACEMENT_QUESTIONS].sort((a,b)=>a.bandLevel.localeCompare(b.bandLevel)||a.dimension.localeCompare(b.dimension)),[]);
  const [placementIndex,setPlacementIndex]=useState(()=>Math.max(0,Math.min(PLACEMENT_QUESTIONS.length-1,savedPlacement?.currentIndex||0)));
  const [placementSeen,setPlacementSeen]=useState<string[]>(()=>savedPlacement?.exposedItemIds?.filter(id=>PLACEMENT_QUESTIONS.some(q=>q.id===id))||[]);
  const currentPlacement=placementOrder[placementIndex];
  const [placementSubmitted, setPlacementSubmitted] = useState(false);
  const [placementFamiliar,setPlacementFamiliar]=useState(false);
  const [placementAttemptSeed, setPlacementAttemptSeed] = useState<string>(() =>
    savedPlacement?.assessmentSeed||createAttemptSeed('placement')
  );
  const [appliedToast, setAppliedToast] = useState(false);
  const submittedAttemptSeedsRef = useRef<Set<string>>(new Set());
  useEffect(()=>{
    if(activeTab!=="placement"||placementSubmitted)return;
    setPlacementSeen(prev=>prev.includes(currentPlacement.id)?prev:[...prev,currentPlacement.id]);
  },[activeTab,placementSubmitted,currentPlacement.id]);
  useEffect(()=>{
    if(activeTab!=="placement"||placementSubmitted||!onSaveCheckpoint)return;
    if(storedPlacement&&!savedPlacement&&!Object.keys(placementAnswers).length&&!placementIndex){onClearCheckpoint?.('active-placement');return;}
    if(!Object.keys(placementAnswers).length&&!placementIndex)return;
    if(appState.assessmentAttempts?.some(x=>x.assessmentId==="multidimensional-placement"&&x.attemptSeed===placementAttemptSeed)){
      onClearCheckpoint?.("active-placement");return;
    }
    const n=Object.keys(placementAnswers).length;
    onSaveCheckpoint({id:"active-placement",kind:"assessment",assessmentKind:"placement",updatedAt:new Date().toISOString(),
      titleEn:`Placement diagnostic (${n}/${PLACEMENT_QUESTIONS.length})`,titleKo:`레벨 진단 (${n}/${PLACEMENT_QUESTIONS.length})`,titleDe:`Einstufung (${n}/${PLACEMENT_QUESTIONS.length})`,
      assessmentSeed:placementAttemptSeed,assessmentAnswers:placementAnswers,currentIndex:placementIndex,exposedItemIds:placementSeen});
  },[activeTab,placementSubmitted,placementAnswers,placementIndex,placementAttemptSeed,placementSeen,onSaveCheckpoint,onClearCheckpoint]);

  useEffect(() => {
    if (!onSaveCheckpoint || activeTab !== 'courses' || !selectedAssessment || phase !== 'taking') {
      return;
    }
    const hasProgress =
      Object.keys(answers).length > 0 ||
      Object.values(courseConstrainedInputs).some((v) => v.trim().length > 0) ||
      Object.values(openResponses).some((v) => v.trim().length > 0);
    if (hasProgress) {
      onSaveCheckpoint({
        id: 'active-assessment',
        kind: 'assessment',
        updatedAt: new Date().toISOString(),
        titleEn: `${selectedAssessment.level} Transfer Check (${Object.keys(answers).length}/${selectedAssessment.objectiveItems.length})`,
        titleKo: `${selectedAssessment.level} 전이 평가 진행 중 (${Object.keys(answers).length}/${selectedAssessment.objectiveItems.length})`,
        titleDe: `${selectedAssessment.level}-Transferprüfung (${Object.keys(answers).length}/${selectedAssessment.objectiveItems.length})`,
        level: selectedAssessment.level,
        assessmentId: selectedAssessment.id,
        assessmentSeed: courseAttemptSeed,
        assessmentAnswers: answers,
        assessmentConstrainedInputs: courseConstrainedInputs,
        assessmentOpenResponses: openResponses,
        assessmentRubricChecked: rubricChecked,
      });
    }
  }, [
    activeTab,
    selectedAssessment,
    phase,
    courseAttemptSeed,
    answers,
    courseConstrainedInputs,
    openResponses,
    rubricChecked,
    onSaveCheckpoint,
  ]);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (initialUnitId) {
      const unitMeta = CURRICULUM_UNITS.find((u) => u.id === initialUnitId);
      if (unitMeta) {
        setUnitLevelFilter(unitMeta.level);
        setActiveTab('units');
        setSelectedUnitCheckId(initialUnitId);
        setUnitAnswers({});
        setUnitSubmitted(false);
        setUnitAttemptSeed(createAttemptSeed(`unit-${initialUnitId}`));
      }
    }
  }, [initialUnitId]);

  const exposedSet = useMemo(
    () => new Set(appState.exposedAssessmentItemIds || []),
    [appState.exposedAssessmentItemIds]
  );

  const placementRec = useMemo(
    () => recommendPlacementCourses(placementAnswers),
    [placementAnswers]
  );

  const getOpenTasks = (bp: CourseAssessmentBlueprint): HeldOutOpenProductionItem[] =>
    bp.openProductionTasks && bp.openProductionTasks.length > 0
      ? bp.openProductionTasks
      : [bp.openProduction];

  const handleStartCourseAssessment = (bp: CourseAssessmentBlueprint) => {
    setSelectedAssessment(bp);
    setCourseAttemptSeed(createAttemptSeed(`course-${bp.id}`));
    setPhase('briefing');
    setAnswers({});
    setCourseConstrainedInputs({});
    setCourseConstrainedResults({});
    setOpenResponses({});
    setRubricChecked({});
    setLastSubmittedAttempt(null);
  };

  const handleSubmitCourseAssessment = () => {
    if (!selectedAssessment) return;
    if (phase === 'results' || submittedAttemptSeedsRef.current.has(courseAttemptSeed)) return;
    submittedAttemptSeedsRef.current.add(courseAttemptSeed);
    const tasks = getOpenTasks(selectedAssessment);
    const constrainedItems = COURSE_CONSTRAINED_BY_LEVEL[selectedAssessment.level] || [];
    const isFamiliarRetake =
      selectedAssessment.objectiveItems.some((item) => exposedSet.has(item.id)) ||
      constrainedItems.some((cp) => exposedSet.has(cp.id));
    const objectiveCorrect = selectedAssessment.objectiveItems.filter(
      (item) => answers[item.id] === item.correctIndex
    ).length;

    const cResults: Record<string, EvaluationResult> = {};
    const outcomeCounts: Partial<Record<EvaluationOutcome, number>> = {};
    const targetOutcomes: Record<string, EvaluationOutcome> = {};

    for (const item of selectedAssessment.objectiveItems) {
      const out: EvaluationOutcome =
        answers[item.id] === item.correctIndex ? 'correct' : 'incorrect';
      const ids = item.targetConcept.match(/G\d{3}/g) || [];
      for (const tid of ids) targetOutcomes[tid] = out;
    }

    let constrainedCorrect = 0;
    for (const cp of constrainedItems) {
      const cpDe = lang === 'de' ? getAssessmentDeOverlay(cp.id) : undefined;
      const res = evaluateJapaneseResponse({
        userInput: courseConstrainedInputs[cp.id] || '',
        expectedAnswers: cp.expectedAnswers,
        constraintMismatchPatterns: cp.constraintMismatchPatterns?.map((m, idx) => ({
          ...m,
          reasonDe: m.reasonDe || cpDe?.constraintMismatchReasonsDe?.[idx],
        })),
        knownErrorPatterns: cp.knownErrorPatterns?.map((e, idx) => ({
          ...e,
          reasonDe: e.reasonDe || cpDe?.knownErrorReasonsDe?.[idx],
        })),
        requiredKeyComponents: cp.requiredKeyComponents,
        uiLanguage: lang,
      });
      cResults[cp.id] = res;
      outcomeCounts[res.outcome] = (outcomeCounts[res.outcome] || 0) + 1;
      if (res.outcome === 'correct') constrainedCorrect++;
      for (const tid of cp.targetIds) targetOutcomes[tid] = res.outcome;
    }

    const anyOpenDraft = tasks.some((t) => (openResponses[t.id] || '').trim().length > 0);
    const rubricScore = Object.values(rubricChecked).filter(Boolean).length;
    const rubricMax = tasks.reduce((sum, t) => sum + t.rubricCriteria.length, 0);
    if (anyOpenDraft) {
      outcomeCounts.self_assessed = (outcomeCounts.self_assessed || 0) + 1;
    }

    const attempt: AssessmentAttemptRecord = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      assessmentId: selectedAssessment.id,
      level: selectedAssessment.level,
      assessmentKind: 'course',
      revision: '2.7.0',
      title: selectedAssessment.title,
      completedAt: new Date().toISOString(),
      isFamiliarRetake,
      objectiveCorrect: objectiveCorrect + constrainedCorrect,
      objectiveTotal: selectedAssessment.objectiveItems.length + constrainedItems.length,
      selfAssessedScore: anyOpenDraft ? rubricScore : undefined,
      selfAssessedMax: anyOpenDraft ? rubricMax : undefined,
      constrainedOutcomeCounts: outcomeCounts,
      targetOutcomes,
      attemptSeed: courseAttemptSeed,
      assistanceUsed: ['Original Japanese prompt only (no furigana/translation)'],
    };

    const newlyExposed = [
      ...selectedAssessment.objectiveItems.map((i) => i.id),
      ...constrainedItems.map((cp) => cp.id),
      ...tasks.map((t) => t.id),
    ];

    setCourseConstrainedResults(cResults);
    onSaveAssessmentAttempt(attempt, newlyExposed);
    onClearCheckpoint?.('active-assessment');
    setLastSubmittedAttempt(attempt);
    setPhase('results');
  };

  const handleSubmitUnitQuickCheck = (unitId: string) => {
    const unitMeta = CURRICULUM_UNITS.find((u) => u.id === unitId);
    const items = UNIT_COMPLETE_CHECKS_BY_UNIT[unitId] || [];
    if (!unitMeta || items.length === 0) return;
    if (unitSubmitted || submittedAttemptSeedsRef.current.has(unitAttemptSeed)) return;
    submittedAttemptSeedsRef.current.add(unitAttemptSeed);
    const isFamiliarRetake = items.some((i) => exposedSet.has(i.id));
    const correct = items.filter((i) => unitAnswers[i.id] === i.correctIndex).length;
    const targetOutcomes: Record<string, EvaluationOutcome> = {};
    for (const item of items) {
      targetOutcomes[item.targetId] =
        unitAnswers[item.id] === item.correctIndex ? 'correct' : 'incorrect';
    }
    const attempt: AssessmentAttemptRecord = {
      id: `uqc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      assessmentId: `unit-check-${unitId}`,
      level: unitMeta.level,
      assessmentKind: 'unit',
      revision: '2.7.0',
      title: `${unitMeta.level} Unit ${String(unitMeta.unitNumber).padStart(2, '0')} Transfer Check — ${unitMeta.title}`,
      completedAt: new Date().toISOString(),
      isFamiliarRetake,
      objectiveCorrect: correct,
      objectiveTotal: items.length,
      targetOutcomes,
      attemptSeed: unitAttemptSeed,
      assistanceUsed: ['Unseen full-target unit assessment'],
    };
    onSaveAssessmentAttempt(
      attempt,
      items.map((i) => i.id)
    );
    setUnitSubmitted(true);
  };

  const handleSubmitPlacement = () => {
    if (placementSubmitted || placementRec.insufficientEvidence || submittedAttemptSeedsRef.current.has(placementAttemptSeed) || appState.assessmentAttempts?.some(x=>x.assessmentId==='multidimensional-placement'&&x.attemptSeed===placementAttemptSeed)) return;
    submittedAttemptSeedsRef.current.add(placementAttemptSeed);
    const answeredIds = PLACEMENT_QUESTIONS.filter(
      (q) => placementAnswers[q.id] !== undefined
    ).map((q) => q.id);
    const viewedIds=[...new Set([...placementSeen,...answeredIds,currentPlacement.id])];
    const isFamiliarRetake = viewedIds.some((id) => exposedSet.has(id));setPlacementFamiliar(isFamiliarRetake);
    const totalCorrect = placementRec.grammarScore + placementRec.readingScore;
    const attempt: AssessmentAttemptRecord = {
      id: `pl-${placementAttemptSeed}`,
      assessmentKind:'placement',revision:'R86',
      assessmentId: 'multidimensional-placement',
      level: 'PLACEMENT',
      title: placementRec.insufficientEvidence
        ? 'Placement Diagnostic (Insufficient Evidence)'
        : 'Optional Multidimensional Placement Diagnostic',
      completedAt: new Date().toISOString(),
      isFamiliarRetake,
      objectiveCorrect: totalCorrect,
      objectiveTotal: placementRec.answeredCount,
      assistanceUsed: [
        `Unassisted ${PLACEMENT_QUESTIONS.length}-item diagnostic (${placementRec.answeredCount} answered)`,
      ],
      suggestedSentenceCourse: placementRec.insufficientEvidence
        ? undefined
        : placementRec.sentenceCourse,
      suggestedGrammarCourse: placementRec.insufficientEvidence
        ? undefined
        : placementRec.grammarCourse,
      suggestedReadingCourse: placementRec.insufficientEvidence
        ? undefined
        : placementRec.readingCourse,
      attemptSeed: placementAttemptSeed,
      placementEvidence:{grammar:placementRec.grammarProbes,reading:placementRec.readingProbes},
    };
    onSaveAssessmentAttempt(attempt, viewedIds);
    setPlacementSubmitted(true);onClearCheckpoint?.('active-placement');
  };

  return (
    <div
      className={
        embedded
          ? 'space-y-6'
          : 'max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10 pb-24 md:pb-16 space-y-6'
      }
    >
      {/* Page Header */}
      <header className="flex flex-col gap-4 pb-6 border-b border-[#DFD6C7] dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
            非公開転移評価 · {ui.assessments.title}
          </div>
          <h1 className="mt-1.5 font-display text-3xl font-bold text-stone-900 dark:text-white">
            {ui.assessments.title}
          </h1>
          <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400 max-w-3xl">
            {ui.assessments.subtitle}
          </p>
        </div>

        {/* 5-Tab Switcher */}
        <div
          role="tablist"
          aria-label={t3(lang, {
            en: 'Assessment sections',
            ko: '평가 섹션',
            de: 'Prüfungsbereiche',
          })}
          className="inline-flex flex-wrap items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl self-start gap-1"
        >
          {[
            {
              id: 'courses' as AssessTab,
              label: `${ui.assessments.courseTab} (10)`,
              icon: ClipboardCheck,
            },
            {
              id: 'units' as AssessTab,
              label: t3(lang, {
                en: `Unit Checks (112 · ${ALL_UNIT_ASSESSMENT_ITEMS.length})`,
                ko: `단원 평가 (112 · ${ALL_UNIT_ASSESSMENT_ITEMS.length})`,
                de: `Einheitstests (112 · ${ALL_UNIT_ASSESSMENT_ITEMS.length})`,
              }),
              icon: CheckCircle2,
            },
            {
              id: 'proficiency' as AssessTab,
              label: t3(lang, {
                en: `Proficiency (A1–C1 · ${PROFICIENCY_BAND_ASSESSMENTS.length})`,
                ko: `숙달도 평가 (A1–C1 · ${PROFICIENCY_BAND_ASSESSMENTS.length})`,
                de: `Stufenprüfungen (A1–C1 · ${PROFICIENCY_BAND_ASSESSMENTS.length})`,
              }),
              icon: GraduationCap,
            },
            {
              id: 'placement' as AssessTab,
              label: `${ui.assessments.placementTab} (${PLACEMENT_QUESTIONS.length})`,
              icon: Compass,
            },
            {
              id: 'history' as AssessTab,
              label: `${ui.assessments.historyTab} (${(appState.assessmentAttempts || []).length})`,
              icon: History,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Held-Out Transparency Notice */}
      <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900/70 border border-[#DFD6C7] dark:border-slate-800 flex items-start gap-2.5 text-xs text-stone-600 dark:text-slate-300">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#C83E2B] dark:text-rose-400" />
        <div>
          {ui.assessments.heldOutNotice} <strong>{ui.common.notOfficialCefr}</strong>
        </div>
      </div>

      {/* TAB 1: COURSE TRANSFER CHECKS (A1.1–C1.2) */}
      {activeTab === 'courses' && !selectedAssessment && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COURSE_ASSESSMENTS.map((bp) => {
            const brief = localizeCourseAssessmentBriefing(bp, lang);
            const exposed = bp.objectiveItems.some((i) => exposedSet.has(i.id));
            const prior = (appState.assessmentAttempts || []).find((a) => a.assessmentId === bp.id);
            return (
              <div
                key={bp.id}
                className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#C83E2B] dark:text-rose-400">
                      {t3(lang, {
                        en: `Course ${bp.level}`,
                        ko: `코스 ${bp.level}`,
                        de: `Kurs ${bp.level}`,
                      })}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                        exposed
                          ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      }`}
                    >
                      {exposed ? ui.assessments.familiarRetakeBadge : ui.assessments.unseenBadge}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-stone-900 dark:text-white">
                    {brief.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {brief.measuredSkills.map((sk) => (
                      <span
                        key={sk}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-[#F6F1E6] dark:bg-slate-800 text-stone-600 dark:text-slate-300"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                  {prior && (
                    <div className="mt-3 text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                      {t3(lang, {
                        en: `Last attempt: Objective ${prior.objectiveCorrect}/${prior.objectiveTotal}${
                          typeof prior.selfAssessedScore === 'number'
                            ? ` · Self-assessed rubric ${prior.selfAssessedScore}/${prior.selfAssessedMax}`
                            : ''
                        }`,
                        ko: `최근 응시: 객관식 ${prior.objectiveCorrect}/${prior.objectiveTotal}${
                          typeof prior.selfAssessedScore === 'number'
                            ? ` · 자가 점검 루브릭 ${prior.selfAssessedScore}/${prior.selfAssessedMax}`
                            : ''
                        }`,
                        de: `Letzter Versuch: Objektiv ${prior.objectiveCorrect}/${prior.objectiveTotal}${
                          typeof prior.selfAssessedScore === 'number'
                            ? ` · Selbstbewertung ${prior.selfAssessedScore}/${prior.selfAssessedMax}`
                            : ''
                        }`,
                      })}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#ECE4D4] dark:border-slate-800">
                  <span className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, {
                      en: `~${bp.estimatedMinutes} min · ${bp.objectiveItems.length} obj + ${(COURSE_CONSTRAINED_BY_LEVEL[bp.level] || []).length} constrained + ${getOpenTasks(bp).length} rubric`,
                      ko: `약 ${bp.estimatedMinutes}분 · 객관식 ${bp.objectiveItems.length} + 제한 작문 ${(COURSE_CONSTRAINED_BY_LEVEL[bp.level] || []).length} + 루브릭 ${getOpenTasks(bp).length}`,
                      de: `ca. ${bp.estimatedMinutes} Min. · ${bp.objectiveItems.length} Obj. + ${(COURSE_CONSTRAINED_BY_LEVEL[bp.level] || []).length} gebunden + ${getOpenTasks(bp).length} Rubrik`,
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStartCourseAssessment(bp)}
                    className="px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Open Check →',
                      ko: '평가 열기 →',
                      de: 'Prüfung öffnen →',
                    })}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ACTIVE COURSE ASSESSMENT FLOW */}
      {activeTab === 'courses' && selectedAssessment && (() => {
        const activeBrief = localizeCourseAssessmentBriefing(selectedAssessment, lang);
        const openTasks = getOpenTasks(selectedAssessment);
        return (
          <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7DEC8] dark:border-slate-800">
              <div>
                <span className="font-mono-tabular text-xs font-bold text-[#C83E2B] dark:text-rose-400">
                  {t3(lang, {
                    en: `${selectedAssessment.level} Transfer Check`,
                    ko: `${selectedAssessment.level} 전이 평가`,
                    de: `${selectedAssessment.level}-Transferprüfung`,
                  })}
                </span>
                <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                  {activeBrief.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAssessment(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:bg-[#F3ECE0] cursor-pointer"
              >
                {t3(lang, {
                  en: 'Back to All Checks',
                  ko: '모든 평가로 돌아가기',
                  de: 'Zurück zu allen Prüfungen',
                })}
              </button>
            </div>

            {phase === 'briefing' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                    <div className="font-bold text-stone-900 dark:text-white mb-1">
                      {t3(lang, {
                        en: 'Measured Skills',
                        ko: '평가 역량',
                        de: 'Geprüfte Kompetenzen',
                      })}
                    </div>
                    <p className="text-stone-600 dark:text-slate-300">
                      {activeBrief.measuredSkills.join(' · ')}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                    <div className="font-bold text-stone-900 dark:text-white mb-1">
                      {t3(lang, {
                        en: 'Permitted Assistance',
                        ko: '허용 보조 범위',
                        de: 'Zulässige Hilfsmittel',
                      })}
                    </div>
                    <p className="text-stone-600 dark:text-slate-300">
                      {activeBrief.permittedAssistance}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                    <div className="font-bold text-stone-900 dark:text-white mb-1">
                      {t3(lang, {
                        en: 'Scoring Limits',
                        ko: '채점 기준 및 한계',
                        de: 'Bewertungsgrenzen',
                      })}
                    </div>
                    <p className="text-stone-600 dark:text-slate-300">
                      {activeBrief.scoringLimits}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPhase('taking')}
                  className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] text-white text-sm font-semibold cursor-pointer"
                >
                  {t3(lang, {
                    en: 'Begin Formal Attempt',
                    ko: '공식 평가 시작',
                    de: 'Formellen Versuch starten',
                  })}
                </button>
              </div>
            )}

            {phase === 'taking' && (
              <div className="space-y-6">
                {selectedAssessment.objectiveItems.map((item, idx) => {
                  const locItem = localizeCourseObjectiveItem(item, lang);
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#F6F1E6]/70 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-3"
                    >
                      <div className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                        {t3(lang, {
                          en: `Objective Item ${idx + 1} · ${item.targetConcept}`,
                          ko: `객관식 문항 ${idx + 1} · ${item.targetConcept}`,
                          de: `Objektive Aufgabe ${idx + 1} · ${item.targetConcept}`,
                        })}
                      </div>
                      {item.passageJa && (
                        <div
                          lang="ja"
                          className="p-3.5 rounded-lg bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 font-jp text-base leading-relaxed text-stone-900 dark:text-white"
                        >
                          {item.passageJa}
                        </div>
                      )}
                      <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                        {locItem.prompt}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {permuteOptions(locItem.options, courseAttemptSeed, item.id).map((opt) => {
                          const picked = answers[item.id] === opt.logicalIndex;
                          return (
                            <button
                              key={`${item.id}-opt-${opt.logicalIndex}`}
                              type="button"
                              onClick={() =>
                                setAnswers((prev) => ({ ...prev, [item.id]: opt.logicalIndex }))
                              }
                              className={`p-3 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                                picked
                                  ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                                  : 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:bg-[#EFE9DC]'
                              }`}
                            >
                              <span className="font-jp">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Constrained Japanese Production Items (Deterministic Japanese-aware grading) */}
                {(COURSE_CONSTRAINED_BY_LEVEL[selectedAssessment.level] || []).length > 0 && (
                  <div className="space-y-4">
                    {(COURSE_CONSTRAINED_BY_LEVEL[selectedAssessment.level] || []).map((cp, cIdx) => {
                      const cpDe = lang === 'de' ? getAssessmentDeOverlay(cp.id) : undefined;
                      const cpPrompt =
                        lang === 'ko'
                          ? cp.promptKo
                          : lang === 'de'
                            ? cpDe?.promptDe || getMissingTranslationNotice('de', 'assessments')
                            : cp.promptEn;
                      const cpConstraints =
                        lang === 'ko'
                          ? cp.constraintsKo
                          : lang === 'de'
                            ? cpDe?.constraintsDe || getMissingTranslationNotice('de', 'assessments')
                            : cp.constraintsEn;
                      return (
                        <div
                          key={cp.id}
                          className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/15 border border-amber-200 dark:border-amber-900 space-y-2.5"
                        >
                          <div className="text-[11px] font-mono-tabular font-bold text-amber-900 dark:text-amber-300">
                            {t3(lang, {
                              en: `Constrained Japanese Production ${cIdx + 1} · Deterministic Grading · ${cp.targetIds.join(', ')}`,
                              ko: `일본어 제한 작문 ${cIdx + 1} · 결정적 일본어 채점 · ${cp.targetIds.join(', ')}`,
                              de: `Gebundene japanische Schreibaufgabe ${cIdx + 1} · Deterministische Prüfung · ${cp.targetIds.join(', ')}`,
                            })}
                          </div>
                          <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                            {cpPrompt}
                          </div>
                          <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                            {t3(lang, {
                              en: `Constraints: ${cpConstraints}`,
                              ko: `조건: ${cpConstraints}`,
                              de: `Vorgaben: ${cpConstraints}`,
                            })}
                          </div>
                          <JapaneseInput
                            type="text"
                            lang="ja"
                            aria-label={cpPrompt}
                            value={courseConstrainedInputs[cp.id] || ''}
                            onValueChange={(nextVal) =>
                              setCourseConstrainedInputs((prev) => ({
                                ...prev,
                                [cp.id]: nextVal,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !isSafeToSubmitOnEnter(e)) {
                                e.preventDefault();
                              }
                            }}
                            placeholder={t3(lang, {
                              en: 'Type your Japanese response (leave blank to record as skipped)...',
                              ko: '일본어 문장을 직접 입력하세요 (비워 두면 건너뜀으로 기록)...',
                              de: 'Japanische Antwort eingeben (leer lassen, um als übersprungen zu werten)...',
                            })}
                            className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                          />
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Open Production Tasks (Rubric Self-Assessed, never auto-faked) */}
                <div className="space-y-4">
                  {openTasks.map((task, tIdx) => {
                    const locTask = localizeCourseOpenTask(task, lang);
                    return (
                      <div
                        key={task.id}
                        className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                            {t3(lang, {
                              en: `Open Production Task ${tIdx + 1} of ${openTasks.length} (Rubric Self-Assessed — Separate from Objective Score)`,
                              ko: `자유 작문 과제 ${tIdx + 1} / ${openTasks.length} (루브릭 자가 점검 — 객관식 점수와 분리)`,
                              de: `Freie Schreibaufgabe ${tIdx + 1} von ${openTasks.length} (Rubrik-Selbstbewertung — getrennt vom objektiven Ergebnis)`,
                            })}
                          </span>
                        </div>
                        <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                          {locTask.prompt}
                        </div>
                        <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                          {t3(lang, { en: 'Constraints: ', ko: '조건: ', de: 'Vorgaben: ' })}
                          {locTask.constraints}
                        </div>
                        <JapaneseTextarea
                          lang="ja"
                          rows={3}
                          value={openResponses[task.id] || ''}
                          onValueChange={(nextVal) =>
                            setOpenResponses((prev) => ({ ...prev, [task.id]: nextVal }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !isSafeToSubmitOnEnter(e)) {
                              return;
                            }
                          }}
                          placeholder={t3(lang, {
                            en: 'Write your Japanese response here (IME safe)...',
                            ko: '여기에 일본어 답안을 작성하세요 (IME 입력 지원)...',
                            de: 'Schreibe hier deine japanische Antwort (IME-sicher)...',
                          })}
                          className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                        />
                        <div className="space-y-1.5 pt-1">
                          <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                            {t3(lang, {
                              en: 'Self-Assessment Checklist (check criteria met in your draft):',
                              ko: '자가 점검 체크리스트 (작성한 답안에서 충족한 기준을 선택하세요):',
                              de: 'Selbstbewertungs-Checkliste (erfüllte Kriterien ankreuzen):',
                            })}
                          </div>
                          {locTask.rubricCriteria.map((crit, cIdx) => {
                            const rKey = `${task.id}-${cIdx}`;
                            return (
                              <label
                                key={rKey}
                                className="flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(rubricChecked[rKey])}
                                  onChange={(e) =>
                                    setRubricChecked((prev) => ({
                                      ...prev,
                                      [rKey]: e.target.checked,
                                    }))
                                  }
                                  className="rounded border-stone-300"
                                />
                                <span lang={lang}>{crit}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleSubmitCourseAssessment}
                    disabled={
                      Object.keys(answers).length < selectedAssessment.objectiveItems.length
                    }
                    className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Submit Attempt & Reveal Explanations',
                      ko: '답안 제출 및 해설 확인',
                      de: 'Abgeben & Erklärungen anzeigen',
                    })}
                  </button>
                </div>
              </div>
            )}

            {phase === 'results' && lastSubmittedAttempt && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                    <div className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                      {ui.assessments.objectiveScoreLabel}
                    </div>
                    <div className="mt-1 font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                      {lastSubmittedAttempt.objectiveCorrect} / {lastSubmittedAttempt.objectiveTotal}
                    </div>
                    <div className="mt-1 text-xs text-stone-500">
                      {lastSubmittedAttempt.isFamiliarRetake
                        ? ui.assessments.familiarRetakeBadge
                        : ui.assessments.unseenBadge}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900">
                    <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                      {ui.assessments.selfAssessedLabel}
                    </div>
                    <div className="mt-1 font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                      {typeof lastSubmittedAttempt.selfAssessedScore === 'number'
                        ? `${lastSubmittedAttempt.selfAssessedScore} / ${lastSubmittedAttempt.selfAssessedMax}`
                        : t3(lang, {
                            en: 'Not attempted',
                            ko: '미작성',
                            de: 'Nicht bearbeitet',
                          })}
                    </div>
                    <div className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                      {t3(lang, {
                        en: 'Kept strictly separate from objective scoring.',
                        ko: '객관식 채점 점수와 엄격히 분리되어 기록됩니다.',
                        de: 'Wird strikt getrennt von der objektiven Bewertung geführt.',
                      })}
                    </div>
                  </div>
                </div>

                {/* Explanations */}
                <div className="space-y-3">
                  {selectedAssessment.objectiveItems.map((item) => {
                    const locItem = localizeCourseObjectiveItem(item, lang);
                    const correct = answers[item.id] === item.correctIndex;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                          correct
                            ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                            : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        <div className="font-bold text-stone-900 dark:text-white">
                          {correct
                            ? t3(lang, { en: '✓ Correct', ko: '✓ 정답', de: '✓ Richtig' })
                            : t3(lang, { en: '✗ Incorrect', ko: '✗ 오답', de: '✗ Falsch' })}{' '}
                          — {item.targetConcept}
                        </div>
                        <div>
                          {t3(lang, {
                            en: 'Your answer: ',
                            ko: '내 선택: ',
                            de: 'Deine Antwort: ',
                          })}
                          <strong className="font-jp">{locItem.options[answers[item.id]]}</strong> ·{' '}
                          {t3(lang, { en: 'Key: ', ko: '정답: ', de: 'Lösung: ' })}
                          <strong className="font-jp">{locItem.options[item.correctIndex]}</strong>
                        </div>
                        <p lang={lang} className="text-stone-700 dark:text-slate-300">
                          {locItem.explanation}
                        </p>
                      </div>
                    );
                  })}

                  {(COURSE_CONSTRAINED_BY_LEVEL[selectedAssessment.level] || []).map((cp) => {
                    const res = courseConstrainedResults[cp.id];
                    if (!res) return null;
                    const cpDe = lang === 'de' ? getAssessmentDeOverlay(cp.id) : undefined;
                    return (
                      <div
                        key={cp.id}
                        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-xs space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-stone-900 dark:text-white">
                            {t3(lang, {
                              en: `Constrained Production · ${cp.targetIds.join(', ')}`,
                              ko: `제한 작문 · ${cp.targetIds.join(', ')}`,
                              de: `Gebundene Produktion · ${cp.targetIds.join(', ')}`,
                            })}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getOutcomeBadgeStyle(res.outcome)}`}
                          >
                            {getOutcomeLabel(res.outcome, lang)}
                          </span>
                        </div>
                        {courseConstrainedInputs[cp.id] && (
                          <div>
                            <span className="text-stone-500">
                              {t3(lang, {
                                en: 'Your response: ',
                                ko: '내 입력: ',
                                de: 'Deine Eingabe: ',
                              })}
                            </span>
                            <span className="font-jp font-medium text-stone-900 dark:text-white">
                              {courseConstrainedInputs[cp.id]}
                            </span>
                          </div>
                        )}
                        <div className="text-stone-700 dark:text-slate-300">{res.feedback}</div>
                        <div>
                          <span className="text-stone-500">
                            {t3(lang, {
                              en: 'Reference & accepted variants: ',
                              ko: '기준 정답 및 인정 대안: ',
                              de: 'Referenz & akzeptierte Varianten: ',
                            })}
                          </span>
                          <span className="font-jp font-semibold text-stone-900 dark:text-white">
                            {cp.expectedAnswers.slice(0, 3).join(' / ')}
                          </span>
                        </div>
                        <p lang={lang} className="text-stone-600 dark:text-slate-400">
                          {lang === 'ko'
                            ? cp.explanationKo
                            : lang === 'de'
                              ? cpDe?.explanationDe ||
                                getMissingTranslationNotice('de', 'assessments')
                              : cp.explanationEn}
                        </p>
                      </div>
                    );
                  })}

                  {openTasks.map((task, tIdx) => {
                    const locTask = localizeCourseOpenTask(task, lang);
                    return (
                      <div
                        key={task.id}
                        className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-xs space-y-2"
                      >
                        <div className="font-bold text-stone-900 dark:text-white">
                          {t3(lang, {
                            en: `Model Response Comparison — Open Production Task ${tIdx + 1}`,
                            ko: `모범 답안 비교 — 자유 작문 과제 ${tIdx + 1}`,
                            de: `Musterantwort-Vergleich — Freie Aufgabe ${tIdx + 1}`,
                          })}
                        </div>
                        {openResponses[task.id] && (
                          <div>
                            <span className="text-stone-500">
                              {t3(lang, {
                                en: 'Your draft: ',
                                ko: '작성한 초안: ',
                                de: 'Dein Entwurf: ',
                              })}
                            </span>
                            <span className="font-jp text-stone-900 dark:text-white">
                              {openResponses[task.id]}
                            </span>
                          </div>
                        )}
                        <div>
                          <span className="text-stone-500">
                            {t3(lang, {
                              en: 'Model Japanese: ',
                              ko: '모범 일본어 답안: ',
                              de: 'Japanische Musterantwort: ',
                            })}
                          </span>
                          <span className="font-jp font-semibold text-stone-900 dark:text-white">
                            {task.modelAnswerJa}
                          </span>
                        </div>
                        <div lang={lang} className="text-stone-600 dark:text-slate-400">
                          {locTask.modelAnswerTranslation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        );
      })()}

      {/* TAB 2: HELD-OUT UNIT QUICK CHECKS */}
      {activeTab === 'units' && (
        <section className="space-y-5">
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: `112 Held-Out Unit Assessments (${ALL_UNIT_ASSESSMENT_ITEMS.length} Unseen Items · 420/420 Grammar Targets)`,
                    ko: `112개 비공개 단원 평가 (${ALL_UNIT_ASSESSMENT_ITEMS.length}개 미공개 문항 · 문법 목표 420/420)`,
                    de: `112 unabhängige Einheitstests (${ALL_UNIT_ASSESSMENT_ITEMS.length} ungesehene Aufgaben · 420/420 Grammatikziele)`,
                  })}
                </h2>
                <p className="text-xs text-stone-600 dark:text-slate-400">
                  {t3(lang, {
                    en: 'Every curriculum unit from A1.1 Unit 01 through C1.2 Unit 10 assesses all assigned canonical grammar targets (G001–G420) with unseen transfer items strictly isolated from study corpora and Global Search.',
                    ko: 'A1.1 단원 01부터 C1.2 단원 10까지 모든 커리큘럼 단원의 정규 문법 목표(G001–G420)가 학습 말뭉치 및 전체 검색과 엄격히 분리된 비공개 전이 문항으로 100% 평가됩니다.',
                    de: 'Jede Einheit von A1.1 Einheit 01 bis C1.2 Einheit 10 prüft alle zugeordneten Grammatikziele (G001–G420) mit ungesehenen Transferaufgaben, strikt isoliert von Lernkorpus und Suche.',
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {ALL_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setUnitLevelFilter(lvl);
                    setSelectedUnitCheckId(null);
                    setUnitAnswers({});
                    setUnitSubmitted(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                    unitLevelFilter === lvl
                      ? 'bg-[#C83E2B] text-white'
                      : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {!selectedUnitCheckId ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CURRICULUM_UNITS.filter((u) => u.level === unitLevelFilter).map((rawUnit) => {
                const unit = localizeUnit(rawUnit, lang);
                const items = UNIT_COMPLETE_CHECKS_BY_UNIT[unit.id] || [];
                const exposed = items.some((i) => exposedSet.has(i.id));
                const prior = (appState.assessmentAttempts || []).find(
                  (a) => a.assessmentId === `unit-check-${unit.id}`
                );
                return (
                  <div
                    key={unit.id}
                    className="p-4 rounded-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono-tabular">
                        <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                          {t3(lang, {
                            en: `${unit.level} · Unit ${String(unit.unitNumber).padStart(2, '0')}`,
                            ko: `${unit.level} · 단원 ${String(unit.unitNumber).padStart(2, '0')}`,
                            de: `${unit.level} · Einheit ${String(unit.unitNumber).padStart(2, '0')}`,
                          })}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            exposed
                              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          {exposed
                            ? t3(lang, { en: 'Retake', ko: '재응시', de: 'Wiederholung' })
                            : t3(lang, { en: 'Unseen', ko: '미공개', de: 'Ungesehen' })}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-bold text-stone-900 dark:text-white truncate">
                        {unit.title}
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-slate-400">
                        {t3(lang, {
                          en: `${items.length} held-out items (${Array.from(new Set(items.map((i) => i.targetId))).join(', ')})${prior ? ` · Last: ${prior.objectiveCorrect}/${prior.objectiveTotal}` : ''}`,
                          ko: `비공개 ${items.length}문항 (${Array.from(new Set(items.map((i) => i.targetId))).join(', ')})${prior ? ` · 최근: ${prior.objectiveCorrect}/${prior.objectiveTotal}` : ''}`,
                          de: `${items.length} Testaufgaben (${Array.from(new Set(items.map((i) => i.targetId))).join(', ')})${prior ? ` · Zuletzt: ${prior.objectiveCorrect}/${prior.objectiveTotal}` : ''}`,
                        })}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedUnitCheckId(unit.id);
                        setUnitAnswers({});
                        setUnitSubmitted(false);
                        setUnitAttemptSeed(createAttemptSeed(`unit-${unit.id}`));
                      }}
                      className="shrink-0 px-3 py-1.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, { en: 'Start →', ko: '시작 →', de: 'Starten →' })}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (() => {
            const rawUnitMeta = CURRICULUM_UNITS.find((u) => u.id === selectedUnitCheckId);
            const items = UNIT_COMPLETE_CHECKS_BY_UNIT[selectedUnitCheckId] || [];
            if (!rawUnitMeta) return null;
            const unitMeta = localizeUnit(rawUnitMeta, lang);
            return (
              <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7DEC8] dark:border-slate-800">
                  <div>
                    <div className="text-xs font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                      {t3(lang, {
                        en: `${unitMeta.level} · Unit ${String(unitMeta.unitNumber).padStart(2, '0')} Quick Check`,
                        ko: `${unitMeta.level} · 단원 ${String(unitMeta.unitNumber).padStart(2, '0')} 퀵 체크`,
                        de: `${unitMeta.level} · Einheit ${String(unitMeta.unitNumber).padStart(2, '0')} Kurztest`,
                      })}
                    </div>
                    <h3 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                      {unitMeta.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedUnitCheckId(null)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300 cursor-pointer"
                  >
                    {t3(lang, {
                      en: `Back to ${unitLevelFilter} Units`,
                      ko: `${unitLevelFilter} 단원 목록으로`,
                      de: `Zurück zu ${unitLevelFilter}-Einheiten`,
                    })}
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item, idx) => {
                    const locItem = localizeUnitQuickCheck(item, lang);
                    const picked = unitAnswers[item.id];
                    const isRight = picked === item.correctIndex;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl bg-[#F6F1E6]/70 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-3"
                      >
                        <div className="text-[11px] font-mono-tabular text-stone-500">
                          {t3(lang, {
                            en: `Item ${idx + 1}/${items.length} · Target ${item.targetId}`,
                            ko: `문항 ${idx + 1}/${items.length} · 목표 ${item.targetId}`,
                            de: `Aufgabe ${idx + 1}/${items.length} · Ziel ${item.targetId}`,
                          })}
                        </div>
                        <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                          {locItem.prompt}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {permuteOptions(locItem.options, unitAttemptSeed, item.id).map((opt) => {
                            let cls =
                              'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:bg-[#EFE9DC]';
                            if (unitSubmitted) {
                              if (opt.logicalIndex === item.correctIndex) {
                                cls = 'bg-emerald-600 text-white border-emerald-600 font-semibold';
                              } else if (picked === opt.logicalIndex) {
                                cls = 'bg-rose-600 text-white border-rose-600';
                              }
                            } else if (picked === opt.logicalIndex) {
                              cls = 'bg-[#C83E2B] text-white border-[#C83E2B]';
                            }
                            return (
                              <button
                                key={`${item.id}-o-${opt.logicalIndex}`}
                                type="button"
                                disabled={unitSubmitted}
                                onClick={() =>
                                  setUnitAnswers((prev) => ({
                                    ...prev,
                                    [item.id]: opt.logicalIndex,
                                  }))
                                }
                                className={`p-3 rounded-xl border text-left text-xs font-medium cursor-pointer disabled:cursor-default ${cls}`}
                              >
                                <span className="font-jp">{opt.label}</span>
                              </button>
                            );
                          })}
                        </div>
                        {unitSubmitted && (
                          <div
                            className={`text-xs pt-1 ${
                              isRight
                                ? 'text-emerald-800 dark:text-emerald-300'
                                : 'text-rose-800 dark:text-rose-300'
                            }`}
                          >
                            <strong>
                              {isRight
                                ? t3(lang, {
                                    en: '✓ Correct:',
                                    ko: '✓ 정답:',
                                    de: '✓ Richtig:',
                                  })
                                : t3(lang, {
                                    en: '✗ Explanation:',
                                    ko: '✗ 해설:',
                                    de: '✗ Erklärung:',
                                  })}
                            </strong>{' '}
                            <span lang={lang}>{locItem.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!unitSubmitted ? (
                  <button
                    type="button"
                    disabled={items.some((i) => unitAnswers[i.id] === undefined)}
                    onClick={() => handleSubmitUnitQuickCheck(unitMeta.id)}
                    className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Submit Unit Quick Check',
                      ko: '단원 퀵 체크 제출',
                      de: 'Einheitstest abgeben',
                    })}
                  </button>
                ) : (
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-bold text-stone-900 dark:text-white">
                      {t3(lang, { en: 'Score: ', ko: '점수: ', de: 'Ergebnis: ' })}
                      {items.filter((i) => unitAnswers[i.id] === i.correctIndex).length} /{' '}
                      {items.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedUnitCheckId(null)}
                      className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, {
                        en: 'Done — Back to Units',
                        ko: '완료 — 단원 목록으로',
                        de: 'Fertig — Zurück zu den Einheiten',
                      })}
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </section>
      )}

      {/* TAB 2.5: CUMULATIVE PROFICIENCY BAND ASSESSMENTS (A1–C1) */}
      {activeTab === 'proficiency' && (
        <ProficiencyAssessmentsTab
          appState={appState}
          lang={lang}
          exposedSet={exposedSet}
          unseenBadge={ui.assessments.unseenBadge}
          familiarRetakeBadge={ui.assessments.familiarRetakeBadge}
          objectiveScoreLabel={ui.assessments.objectiveScoreLabel}
          selfAssessedLabel={ui.assessments.selfAssessedLabel}
          notOfficialCefr={ui.common.notOfficialCefr}
          onSaveAssessmentAttempt={onSaveAssessmentAttempt}
        />
      )}

      {/* TAB 3: OPTIONAL MULTIDIMENSIONAL PLACEMENT (25 HELD-OUT ITEMS) */}
      {activeTab === 'placement' && (
        <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-[#C83E2B] dark:text-rose-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: `Optional Multidimensional Starting-Course Diagnostic (${PLACEMENT_QUESTIONS.length} Items)`,
                  ko: `선택형 다차원 시작 코스 진단 (${PLACEMENT_QUESTIONS.length}문항)`,
                  de: `Optionale mehrdimensionale Einstufungsdiagnose (${PLACEMENT_QUESTIONS.length} Aufgaben)`,
                })}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(lang, {
                  en: `${PLACEMENT_QUESTIONS.length} held-out items spanning A1.1–C1.2 probing Grammar/Syntax (${placementRec.grammarTotal}) and Reading Comprehension (${placementRec.readingTotal}) separately. Answer at least five, including two per dimension. Unanswered probes are not wrong answers. Never locks access to any course and never certifies official CEFR or JLPT level.`,
                  ko: `A1.1–C1.2 전 범위에 걸친 ${PLACEMENT_QUESTIONS.length}개 비공개 문항으로 문법·구문(${placementRec.grammarTotal}문항)과 독해력(${placementRec.readingTotal}문항)을 분리 진단합니다. 영역별 최소 2문항, 총 최소 5문항에 답하세요. 미응답은 오답이 아닙니다. 어떤 코스도 잠그지 않으며 공식 CEFR·JLPT 인증이 아닙니다.`,
                  de: `${PLACEMENT_QUESTIONS.length} unabhängige Aufgaben über A1.1–C1.2, die Grammatik/Syntax (${placementRec.grammarTotal}) und Leseverständnis (${placementRec.readingTotal}) getrennt prüfen. Beantworte mindestens fünf Aufgaben, davon zwei je Bereich. Ausgelassene Aufgaben zählen nicht als falsch. Kein Kurs wird gesperrt und es handelt sich nicht um ein offizielles GER-/JLPT-Zertifikat.`,
                })}
              </p>
            </div>
          </div>

          {!placementSubmitted ? (
            <div className="space-y-4">
              <div className="space-y-2" data-testid="placement-stepper">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm"><strong>{placementIndex+1}/{PLACEMENT_QUESTIONS.length}</strong><span>{t3(lang,'Answered','응답','Beantwortet')} {placementRec.answeredCount}/{PLACEMENT_QUESTIONS.length}</span></div>
                <progress className="w-full h-2 accent-[var(--appearance-accent)]" max={PLACEMENT_QUESTIONS.length} value={placementRec.answeredCount} aria-label={t3(lang,'Answered questions','응답한 문항','Beantwortete Aufgaben')}/>
              </div>
              {[currentPlacement].map((q) => {const idx=placementIndex;
                const locQ = localizePlacementQuestion(q, lang);
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-[#F6F1E6]/70 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2.5"
                  >
                    <div className="text-[11px] font-mono-tabular text-stone-500">
                      {t3(lang, {
                        en: `Q${idx + 1}/${PLACEMENT_QUESTIONS.length} · ${
                          q.dimension === 'grammar' ? 'Grammar & Syntax' : 'Reading Comprehension'
                        } (${q.bandLevel} probe)`,
                        ko: `문항 ${idx + 1}/${PLACEMENT_QUESTIONS.length} · ${
                          q.dimension === 'grammar' ? '문법·구문' : '독해력'
                        } (${q.bandLevel} 진단)`,
                        de: `Frage ${idx + 1}/${PLACEMENT_QUESTIONS.length} · ${
                          q.dimension === 'grammar' ? 'Grammatik & Syntax' : 'Leseverständnis'
                        } (${q.bandLevel})`,
                      })}
                    </div>
                    {q.passageJa && (
                      <div
                        lang="ja"
                        className="p-3 rounded-lg bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 font-jp text-sm leading-relaxed text-stone-900 dark:text-white"
                      >
                        {q.passageJa}
                      </div>
                    )}
                    <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                      {locQ.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {permuteOptions(locQ.options, placementAttemptSeed, q.id).map((opt) => (
                        <button
                          key={`${q.id}-o-${opt.logicalIndex}`}
                          type="button"
                          onClick={() =>
                            setPlacementAnswers((prev) => ({
                              ...prev,
                              [q.id]: opt.logicalIndex,
                            }))
                          }
                          aria-pressed={placementAnswers[q.id]===opt.logicalIndex}
                          className={`min-h-12 p-3 rounded-xl border text-left text-sm font-medium cursor-pointer ${
                            placementAnswers[q.id] === opt.logicalIndex
                              ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                              : 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:bg-[#EFE9DC]'
                          }`}
                        >
                          <span className="font-jp">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" disabled={placementIndex===0} onClick={()=>setPlacementIndex(n=>n-1)} className="px-4 min-h-11 rounded-xl border border-[var(--stroke)] disabled:opacity-40">{t3(lang,'Previous','이전','Zurück')}</button>
                <button type="button" disabled={placementIndex===PLACEMENT_QUESTIONS.length-1} onClick={()=>setPlacementIndex(n=>n+1)} className="px-4 min-h-11 rounded-xl border border-[var(--stroke)] disabled:opacity-40">{placementAnswers[currentPlacement.id]===undefined?t3(lang,'Skip for now','일단 건너뛰기','Vorerst überspringen'):t3(lang,'Next','다음','Weiter')}</button>
                {placementAnswers[currentPlacement.id]!==undefined&&<button type="button" className="min-h-11 px-3 text-[var(--muted)]" onClick={()=>setPlacementAnswers(prev=>{const next={...prev};delete next[currentPlacement.id];return next;})}>{t3(lang,'Clear answer','답변 지우기','Antwort löschen')}</button>}
              </div>
              <div className="flex flex-wrap gap-1" aria-label={t3(lang,'Question navigation','문항 이동','Aufgabennavigation')}>
                {placementOrder.map((q,i)=><button type="button" aria-label={`${t3(lang,'Question','문항','Frage')} ${i+1} · ${q.bandLevel} · ${q.dimension==='grammar'?t3(lang,'Grammar','문법','Grammatik'):t3(lang,'Reading','독해','Lesen')} ${placementAnswers[q.id]!==undefined?t3(lang,'answered','응답함','beantwortet'):t3(lang,'unanswered','미응답','offen')}`} aria-current={i===placementIndex?'step':undefined} key={q.id} onClick={()=>setPlacementIndex(i)} className={`w-10 h-10 rounded-lg border ${i===placementIndex?'border-[var(--appearance-accent)] ring-1 ring-[var(--appearance-accent)]':'border-[var(--stroke)]'} ${placementAnswers[q.id]!==undefined?'bg-[var(--tint)] font-bold':'bg-[var(--paper)]'}`}>{i+1}</button>)}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={placementRec.insufficientEvidence}
                  onClick={handleSubmitPlacement}
                  className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] text-white text-sm font-semibold cursor-pointer disabled:opacity-45"
                >
                  {t3(lang, {
                    en: `Compute Suggested Starting Courses (${placementRec.answeredCount}/${PLACEMENT_QUESTIONS.length})`,
                    ko: `추천 시작 코스 계산 (${placementRec.answeredCount}/${PLACEMENT_QUESTIONS.length})`,
                    de: `Empfohlene Startkurse berechnen (${placementRec.answeredCount}/${PLACEMENT_QUESTIONS.length})`,
                  })}
                </button>
                {placementRec.insufficientEvidence && (
                  <span className="text-xs text-amber-800 dark:text-amber-300">
                    {t3(lang, {
                      en: 'Answer at least five items, with at least two grammar and two reading answers.',
                      ko: '최소 문법 2문항, 독해 2문항 포함 총 5문항 이상 응답하세요.',
                      de: 'Mindestens fünf Antworten, davon zwei Grammatik- und zwei Leseaufgaben.',
                    })}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {placementRec.insufficientEvidence ? (
                <div
                  data-testid="placement-insufficient-evidence"
                  className="p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 space-y-3"
                >
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-sm">
                    <ShieldAlert className="w-4 h-4" />
                    <span>
                      {t3(lang, {
                        en: 'Insufficient Evidence for Starting-Course Placement',
                        ko: '시작 코스 배치를 위한 근거 부족',
                        de: 'Unzureichende Daten für eine Startkursempfehlung',
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-stone-700 dark:text-slate-300">
                    {t3(lang, {
                      en: placementRec.summary,
                      ko: `현재 ${PLACEMENT_QUESTIONS.length}문항 중 ${placementRec.answeredCount}문항만 응답하여 유효한 시작 코스 추천을 산출하기에 근거가 부족합니다. 최소 5문항 이상 응답해 주세요.`,
                      de: `Du hast nur ${placementRec.answeredCount} von ${PLACEMENT_QUESTIONS.length} Aufgaben beantwortet. Bitte beantworte mindestens 5 Aufgaben für eine belastbare Startkursempfehlung.`,
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPlacementSubmitted(false);
                      setAppliedToast(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Continue Answering Diagnostic',
                      ko: '진단 계속 풀기',
                      de: 'Diagnose fortsetzen',
                    })}
                  </button>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {t3(lang, {
                        en: 'Multidimensional Placement Suggestion Ready',
                        ko: '다차원 시작 코스 추천 준비 완료',
                        de: 'Mehrdimensionale Einstufungsempfehlung bereit',
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-stone-700 dark:text-slate-300">
                    {t3(lang, {
                      en: placementRec.summary,
                      ko: '오답 또는 미응답 진단 항목이 처음 나타나는 과정부터 시작하도록 보수적으로 추천합니다. 소수 문항으로 능력 수준을 인증할 수 없습니다.',
                      de: 'Empfohlen wird konservativ die erste Stufe mit einer falschen oder unbeantworteten Probe. Wenige Aufgaben belegen kein Sprachniveau.',
                    })}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                      <div className="text-[11px] text-stone-500">
                        {t3(lang, {
                          en: 'Sentence Focus',
                          ko: '문장 집중',
                          de: 'Satzfokus',
                        })}
                      </div>
                      <div className="font-mono-tabular text-xl font-bold text-[#C83E2B] dark:text-rose-400">
                        {placementRec.sentenceCourse}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                      <div className="text-[11px] text-stone-500">
                        {t3(lang, {
                          en: `Grammar Focus (${placementRec.grammarScore}/${placementRec.grammarAnswered} correct)`,
                          ko: `문법 집중 (${placementRec.grammarScore}/${placementRec.grammarAnswered} 정답)`,
                          de: `Grammatikfokus (${placementRec.grammarScore}/${placementRec.grammarAnswered} richtig)`,
                        })}
                      </div>
                      <div className="font-mono-tabular text-xl font-bold text-[#C83E2B] dark:text-rose-400">
                        {placementRec.grammarCourse}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
                      <div className="text-[11px] text-stone-500">
                        {t3(lang, {
                          en: `Reading Focus (${placementRec.readingScore}/${placementRec.readingAnswered} correct)`,
                          ko: `독해 집중 (${placementRec.readingScore}/${placementRec.readingAnswered} 정답)`,
                          de: `Lesefokus (${placementRec.readingScore}/${placementRec.readingAnswered} richtig)`,
                        })}
                      </div>
                      <div className="font-mono-tabular text-xl font-bold text-[#C83E2B] dark:text-rose-400">
                        {placementRec.readingCourse}
                      </div>
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[var(--stroke)]" data-testid="placement-evidence">
                    <table className="w-full text-sm text-left"><thead><tr><th className="p-2">{t3(lang,'Course','과정','Kurs')}</th><th className="p-2">{t3(lang,'Grammar','문법','Grammatik')}</th><th className="p-2">{t3(lang,'Reading','독해','Lesen')}</th></tr></thead>
                      <tbody>{placementRec.grammarProbes.map((g,i)=>{const r=placementRec.readingProbes[i];return <tr key={g.level} className="border-t border-[var(--stroke)]"><th className="p-2">{g.level}</th>{[g,r].map((p,j)=><td key={j} className="p-2">{p.answered?`${p.correct}/${p.answered} ${t3(lang,'correct','정답','richtig')}`:t3(lang,'Not tested','미진단','Nicht geprüft')} {p.answered<p.total&&<span className="text-[var(--muted)]">· {p.total-p.answered} {t3(lang,'unanswered','미응답','offen')}</span>}</td>)}</tr>})}</tbody>
                    </table>
                  </div>
                  <p className="text-sm text-[var(--muted)]">{t3(lang,'Sentence focus is inferred from the lower grammar/reading recommendation. Kana, vocabulary, kanji, speaking and listening were not independently measured.','문장 단계는 문법·독해 중 낮은 추천을 기준으로 합니다. 가나, 어휘, 한자, 말하기, 듣기는 별도 측정하지 않았습니다.','Das Satzniveau folgt der niedrigeren Empfehlung aus Grammatik/Lesen. Kana, Wortschatz, Kanji, Sprechen und Hören wurden nicht eigenständig gemessen.')}</p>
                  {placementFamiliar&&<p className="text-sm text-[var(--muted)]">{t3(lang,'Previously seen questions may inflate the estimate.','기존에 본 문항은 추정치를 높일 수 있습니다.','Bereits bekannte Aufgaben können die Empfehlung verzerren.')}</p>}
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onApplyAcademyFocus({
                          sentenceCourse: placementRec.sentenceCourse,
                          grammarCourse: placementRec.grammarCourse,
                          readingCourse: placementRec.readingCourse,
                        });
                        setAppliedToast(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, {
                        en: 'Apply Suggested Focus Courses',
                        ko: '추천 집중 코스 적용',
                        de: 'Empfohlene Fokuskurse übernehmen',
                      })}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlacementSubmitted(false);
                        setPlacementAnswers({});setPlacementSeen([]);setPlacementIndex(0);
                        setPlacementAttemptSeed(createAttemptSeed('placement'));
                        setAppliedToast(false);
                      }}
                      className="px-4 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-300 cursor-pointer"
                    >
                      {t3(lang, {
                        en: 'Retake Diagnostic',
                        ko: '진단 다시 풀기',
                        de: 'Diagnose wiederholen',
                      })}
                    </button>
                    {appliedToast && (
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        {t3(lang, {
                          en: '✓ Focus courses updated without activating any new SRS backlog.',
                          ko: '✓ 새 복습 대기열을 추가하지 않고 집중 코스가 업데이트되었습니다.',
                          de: '✓ Fokuskurse aktualisiert, ohne neuen SRS-Rückstand zu erzeugen.',
                        })}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: ATTEMPT HISTORY */}
      {activeTab === 'history' && (
        <section className="space-y-3">
          {(appState.assessmentAttempts || []).length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 text-center text-sm text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: 'No assessment attempts recorded yet. Try the Optional Placement Diagnostic or any A1–C1 Course Transfer Check.',
                ko: '아직 기록된 평가 응시 내역이 없습니다. 선택형 배치 진단이나 A1–C1 코스 전이 평가를 먼저 시도해 보세요.',
                de: 'Noch keine Prüfungsversuche gespeichert. Probiere die Einstufungsdiagnose oder eine A1–C1 Kurstransferprüfung aus.',
              })}
            </div>
          ) : (
            (appState.assessmentAttempts || []).map((att) => {
              const matchedCourse = COURSE_ASSESSMENTS.find((c) => c.id === att.assessmentId);
              const matchedProf = PROFICIENCY_BAND_ASSESSMENTS.find(
                (p) => p.id === att.assessmentId || `${p.id}-retake` === att.assessmentId
              );
              const matchedUnit = att.assessmentId.startsWith('unit-check-')
                ? CURRICULUM_UNITS.find((u) => `unit-check-${u.id}` === att.assessmentId)
                : undefined;
              let displayTitle = att.title;
              if (matchedCourse) {
                displayTitle = localizeCourseAssessmentBriefing(matchedCourse, lang).title;
              } else if (matchedProf) {
                const profDe =
                  lang === 'de' ? getAssessmentDeOverlay(matchedProf.id) : undefined;
                displayTitle = att.assessmentId.endsWith('-retake')
                  ? t3(lang, {
                      en: `${matchedProf.band} Held-Out Retake Transfer Check`,
                      ko: `${matchedProf.band} 미공개 재응시 전이 평가`,
                      de: `Stufe ${matchedProf.band} Wiederholungs-Transferprüfung`,
                    })
                  : lang === 'ko'
                  ? matchedProf.titleKo
                  : lang === 'de'
                  ? profDe?.promptDe || getMissingTranslationNotice('de', 'assessments')
                  : matchedProf.titleEn;
              } else if (matchedUnit) {
                const lu = localizeUnit(matchedUnit, lang);
                displayTitle = t3(lang, {
                  en: `${lu.level} Unit ${String(lu.unitNumber).padStart(2, '0')} Transfer Check — ${lu.title}`,
                  ko: `${lu.level} 단원 ${String(lu.unitNumber).padStart(2, '0')} 평가 — ${lu.title}`,
                  de: `${lu.level} Einheit ${String(lu.unitNumber).padStart(2, '0')} Test — ${lu.title}`,
                });
              } else if (att.assessmentId === 'multidimensional-placement') {
                displayTitle = att.suggestedSentenceCourse
                  ? t3(lang, {
                      en: 'Optional Multidimensional Placement Diagnostic',
                      ko: '선택형 다차원 배치 진단',
                      de: 'Optionale mehrdimensionale Einstufungsdiagnose',
                    })
                  : t3(lang, {
                      en: 'Placement Diagnostic (Insufficient Evidence)',
                      ko: '배치 진단 (근거 부족)',
                      de: 'Einstufungsdiagnose (Unzureichende Daten)',
                    });
              }
              const outcomeEntries = Object.entries(att.constrainedOutcomeCounts || {}).filter(
                ([, count]) => typeof count === 'number' && count > 0
              ) as Array<[EvaluationOutcome, number]>;
              return (
                <div
                  key={att.id}
                  className="p-4 rounded-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                          {att.level === 'PLACEMENT'
                            ? t3(lang, {
                                en: 'PLACEMENT',
                                ko: '배치 진단',
                                de: 'EINSTUFUNG',
                              })
                            : att.level}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="text-stone-500">{att.completedAt.slice(0, 10)}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                            att.isFamiliarRetake
                              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          {att.isFamiliarRetake
                            ? ui.assessments.familiarRetakeBadge
                            : ui.assessments.unseenBadge}
                        </span>
                      </div>
                      <div className="mt-1 font-semibold text-sm text-stone-900 dark:text-white">
                        {displayTitle}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono-tabular">
                      <div className="flex items-center gap-1 text-stone-800 dark:text-slate-200">
                        <Award className="w-3.5 h-3.5 text-[#C83E2B]" />
                        <span>
                          {t3(lang, {
                            en: 'Deterministic: ',
                            ko: '결정 채점: ',
                            de: 'Objektiv: ',
                          })}
                          {att.objectiveCorrect}/{att.objectiveTotal}
                        </span>
                      </div>
                      {typeof att.selfAssessedScore === 'number' && (
                        <div className="flex items-center gap-1 text-indigo-700 dark:text-indigo-300">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>
                            {t3(lang, {
                              en: 'Self-Assessed: ',
                              ko: '자가 평가: ',
                              de: 'Selbstbewertung: ',
                            })}
                            {att.selfAssessedScore}/{att.selfAssessedMax}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  {outcomeEntries.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#ECE4D4] dark:border-slate-800">
                      {outcomeEntries.map(([outcome, count]) => (
                        <span
                          key={outcome}
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${getOutcomeBadgeStyle(outcome)}`}
                        >
                          {getOutcomeLabel(outcome, lang)} × {count}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>
      )}
    </div>
  );
};
