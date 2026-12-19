import React, { useRef, useState } from 'react';
import { CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import {
  PROFICIENCY_BAND_ASSESSMENTS,
  ProficiencyBandAssessment,
} from '../data/proficiencyAssessments';
import {
  AssessmentAttemptRecord,
  EvaluationOutcome,
  PersistedAppState,
  UiLanguage,
} from '../types/curriculum';
import { useLocalePack } from '../contexts/LocaleContext';
import { t3 } from '../utils/i18n';
import { getAssessmentDeOverlay, getMissingTranslationNotice } from '../utils/localePacks';
import {
  EvaluationResult,
  evaluateJapaneseResponse,
  isSafeToSubmitOnEnter,
} from '../utils/evaluation';
import { createAttemptSeed, permuteOptions } from '../utils/optionPermutation';
import { JapaneseInput, JapaneseTextarea } from './JapaneseInput';

interface ProficiencyAssessmentsTabProps {
  appState: PersistedAppState;
  lang: UiLanguage;
  exposedSet: Set<string>;
  unseenBadge: string;
  familiarRetakeBadge: string;
  objectiveScoreLabel: string;
  selfAssessedLabel: string;
  notOfficialCefr: string;
  onSaveAssessmentAttempt: (
    attempt: AssessmentAttemptRecord,
    newlyExposedIds: string[]
  ) => void;
}

export function getOutcomeBadgeStyle(outcome: EvaluationOutcome): string {
  switch (outcome) {
    case 'correct':
      return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
    case 'partial':
      return 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800';
    case 'incorrect':
      return 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800';
    case 'unrecognized':
      return 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border-sky-300 dark:border-sky-800';
    case 'self_assessed':
      return 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800';
    case 'skipped':
      return 'bg-stone-200 dark:bg-slate-800 text-stone-700 dark:text-slate-300 border-stone-300 dark:border-slate-700';
  }
}

export function getOutcomeLabel(
  outcome: EvaluationOutcome,
  langOrIsKo: UiLanguage | boolean
): string {
  const lang: UiLanguage =
    typeof langOrIsKo === 'boolean' ? (langOrIsKo ? 'ko' : 'en') : langOrIsKo;
  if (lang === 'ko') {
    switch (outcome) {
      case 'correct':
        return '정답';
      case 'partial':
        return '부분 일치';
      case 'incorrect':
        return '오답';
      case 'unrecognized':
        return '미인식 — 자가 확인 필요';
      case 'self_assessed':
        return '자가 점검';
      case 'skipped':
        return '건너뜀';
    }
  }
  if (lang === 'de') {
    switch (outcome) {
      case 'correct':
        return 'Richtig';
      case 'partial':
        return 'Teilweise richtig';
      case 'incorrect':
        return 'Falsch';
      case 'unrecognized':
        return 'Nicht erkannt — Selbstprüfung';
      case 'self_assessed':
        return 'Selbstbewertet';
      case 'skipped':
        return 'Übersprungen';
    }
  }
  switch (outcome) {
    case 'correct':
      return 'Correct';
    case 'partial':
      return 'Partial';
    case 'incorrect':
      return 'Incorrect';
    case 'unrecognized':
      return 'Unrecognized — Self-Check';
    case 'self_assessed':
      return 'Self-Assessed';
    case 'skipped':
      return 'Skipped';
  }
}

export const ProficiencyAssessmentsTab: React.FC<ProficiencyAssessmentsTabProps> = ({
  appState,
  lang,
  exposedSet,
  unseenBadge,
  familiarRetakeBadge,
  objectiveScoreLabel,
  selfAssessedLabel,
  notOfficialCefr,
  onSaveAssessmentAttempt,
}) => {
  useLocalePack('assessments');

  const [selectedBand, setSelectedBand] = useState<ProficiencyBandAssessment | null>(null);
  const [useRetakeVariant, setUseRetakeVariant] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState<string>(() => createAttemptSeed('prof-init'));
  const [phase, setPhase] = useState<'briefing' | 'taking' | 'results'>('briefing');
  const [objAnswers, setObjAnswers] = useState<Record<string, number>>({});
  const [constrainedInputs, setConstrainedInputs] = useState<Record<string, string>>({});
  const [constrainedResults, setConstrainedResults] = useState<Record<string, EvaluationResult>>({});
  const [openDraft, setOpenDraft] = useState('');
  const [rubricChecked, setRubricChecked] = useState<Record<string, boolean>>({});
  const [lastAttempt, setLastAttempt] = useState<AssessmentAttemptRecord | null>(null);

  const pickBandTitle = (bp: ProficiencyBandAssessment) => {
    if (lang === 'ko') return bp.titleKo;
    if (lang === 'de') {
      const ov = getAssessmentDeOverlay(bp.id);
      return ov?.promptDe || getMissingTranslationNotice('de', 'assessments');
    }
    return bp.titleEn;
  };

  const pickBandSkills = (bp: ProficiencyBandAssessment) => {
    if (lang === 'ko') return bp.measuredSkillsKo;
    if (lang === 'de') {
      const ov = getAssessmentDeOverlay(bp.id);
      return ov?.rubricCriteriaDe?.length
        ? ov.rubricCriteriaDe
        : [getMissingTranslationNotice('de', 'assessments')];
    }
    return bp.measuredSkillsEn;
  };

  const handleOpenBand = (bp: ProficiencyBandAssessment, retakeMode = false) => {
    setSelectedBand(bp);
    setUseRetakeVariant(retakeMode);
    setAttemptSeed(createAttemptSeed(`prof-${bp.id}-${retakeMode ? 'retake' : 'main'}`));
    setPhase('briefing');
    setObjAnswers({});
    setConstrainedInputs({});
    setConstrainedResults({});
    setOpenDraft('');
    setRubricChecked({});
    setLastAttempt(null);
  };

  const submittedAttemptSeedsRef = useRef<Set<string>>(new Set());

  const handleSubmit = () => {
    if (!selectedBand || phase === 'results') return;
    if (submittedAttemptSeedsRef.current.has(attemptSeed)) return;
    submittedAttemptSeedsRef.current.add(attemptSeed);
    const activeObjectives = useRetakeVariant
      ? selectedBand.retakeObjectiveItems
      : selectedBand.objectiveItems;
    const activeConstrained = useRetakeVariant ? [] : selectedBand.constrainedProductionItems;

    const isFamiliarRetake =
      activeObjectives.some((i) => exposedSet.has(i.id)) ||
      activeConstrained.some((i) => exposedSet.has(i.id));
    const objCorrect = activeObjectives.filter((i) => objAnswers[i.id] === i.correctIndex).length;

    const cResults: Record<string, EvaluationResult> = {};
    const outcomeCounts: Partial<Record<EvaluationOutcome, number>> = {};
    const targetOutcomes: Record<string, EvaluationOutcome> = {};

    for (const item of activeObjectives) {
      const out: EvaluationOutcome =
        objAnswers[item.id] === undefined
          ? 'skipped'
          : objAnswers[item.id] === item.correctIndex
            ? 'correct'
            : 'incorrect';
      for (const tid of item.targetIds) {
        targetOutcomes[tid] = out;
      }
    }

    let constrainedCorrect = 0;
    for (const cp of activeConstrained) {
      const cpDe = lang === 'de' ? getAssessmentDeOverlay(cp.id) : undefined;
      const res = evaluateJapaneseResponse({
        userInput: constrainedInputs[cp.id] || '',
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
      for (const tid of cp.targetIds) {
        targetOutcomes[tid] = res.outcome;
      }
    }

    const openTask = selectedBand.openProductionTask;
    const hasOpenDraft = !useRetakeVariant && openDraft.trim().length > 0;
    const rubricScore = Object.values(rubricChecked).filter(Boolean).length;
    const rubricMax = openTask.rubricCriteriaEn.length;
    if (hasOpenDraft) {
      outcomeCounts.self_assessed = (outcomeCounts.self_assessed || 0) + 1;
    }

    const attempt: AssessmentAttemptRecord = {
      id: `prof-${selectedBand.band.toLowerCase()}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      assessmentId: useRetakeVariant ? `${selectedBand.id}-retake` : selectedBand.id,
      level: selectedBand.band,
      assessmentKind: 'proficiency',
      revision: selectedBand.revision,
      title: useRetakeVariant
        ? `${selectedBand.band} Held-Out Retake Transfer Check`
        : selectedBand.titleEn,
      completedAt: new Date().toISOString(),
      isFamiliarRetake,
      objectiveCorrect: objCorrect + constrainedCorrect,
      objectiveTotal: activeObjectives.length + activeConstrained.length,
      selfAssessedScore: hasOpenDraft ? rubricScore : undefined,
      selfAssessedMax: hasOpenDraft ? rubricMax : undefined,
      constrainedOutcomeCounts: outcomeCounts,
      targetOutcomes,
      attemptSeed,
      assistanceUsed: ['Unassisted held-out proficiency band transfer check (no furigana/translation)'],
    };

    const newlyExposed = [
      ...activeObjectives.map((i) => i.id),
      ...activeConstrained.map((i) => i.id),
      ...(useRetakeVariant ? [] : [openTask.id]),
    ];

    setConstrainedResults(cResults);
    setLastAttempt(attempt);
    onSaveAssessmentAttempt(attempt, newlyExposed);
    setPhase('results');
  };

  if (!selectedBand) {
    return (
      <section className="space-y-4">
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 space-y-1.5">
          <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            {t3(lang, {
              en: 'Cumulative Proficiency Band Assessments (A1–C1 · 5 Bands)',
              ko: '누적 숙달도 단계 평가 (A1–C1 · 5개 밴드)',
              de: 'Kumulative Stufenprüfungen (A1–C1 · 5 Stufen)',
            })}
          </h2>
          <p className="text-xs text-stone-600 dark:text-slate-400">
            {t3(lang, {
              en: 'Each band check pairs an assessment-local unseen reading passage (strictly excluded from the 260 canonical readings), 6 objective items, 2 deterministic Japanese constrained-production items, 1 rubric-guided open task, and fresh held-out retake items.',
              ko: '각 숙달도 평가는 미공개 평가 전용 독해 지문(260편 정규 독해 말뭉치와 분리), 객관식 6문항, 일본어 결정적 채점 제한 작문 2문항, 루브릭 자유 작문 1과제, 그리고 별도 미공개 재응시 문항으로 구성됩니다.',
              de: 'Jede Stufenprüfung kombiniert einen ungesehenen prüfungseigenen Lesetext (strikt getrennt von den 260 Kernlesetexten), 6 objektive Aufgaben, 2 deterministisch geprüfte Schreibaufgaben, 1 freie Rubrik-Aufgabe sowie frische Wiederholungsaufgaben.',
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROFICIENCY_BAND_ASSESSMENTS.map((bp) => {
            const primaryExposed = bp.objectiveItems.some((i) => exposedSet.has(i.id));
            const retakeExposed = bp.retakeObjectiveItems.some((i) => exposedSet.has(i.id));
            const prior = (appState.assessmentAttempts || []).find(
              (a) => a.assessmentId === bp.id || a.assessmentId === `${bp.id}-retake`
            );
            return (
              <div
                key={bp.id}
                className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#C83E2B] dark:text-rose-400">
                      {t3(lang, {
                        en: `${bp.band} Band (${bp.scopeCourses[0]}–${bp.scopeCourses[1]})`,
                        ko: `${bp.band} 밴드 (${bp.scopeCourses[0]}–${bp.scopeCourses[1]})`,
                        de: `Stufe ${bp.band} (${bp.scopeCourses[0]}–${bp.scopeCourses[1]})`,
                      })}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                        primaryExposed
                          ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      }`}
                    >
                      {primaryExposed ? familiarRetakeBadge : unseenBadge}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-stone-900 dark:text-white">
                    {pickBandTitle(bp)}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pickBandSkills(bp).map((sk) => (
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
                        en: `Last attempt: Deterministic ${prior.objectiveCorrect}/${prior.objectiveTotal}${
                          typeof prior.selfAssessedScore === 'number'
                            ? ` · Self-assessed ${prior.selfAssessedScore}/${prior.selfAssessedMax}`
                            : ''
                        }`,
                        ko: `최근 응시: 객관·제한 채점 ${prior.objectiveCorrect}/${prior.objectiveTotal}${
                          typeof prior.selfAssessedScore === 'number'
                            ? ` · 자가 점검 ${prior.selfAssessedScore}/${prior.selfAssessedMax}`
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

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#ECE4D4] dark:border-slate-800">
                  <span className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, {
                      en: `~${bp.estimatedMinutes} min · 6 obj + 2 constrained + 1 rubric`,
                      ko: `약 ${bp.estimatedMinutes}분 · 객관식 6 + 제한 작문 2 + 루브릭 1`,
                      de: `ca. ${bp.estimatedMinutes} Min. · 6 Obj. + 2 gebunden + 1 Rubrik`,
                    })}
                  </span>
                  <div className="flex items-center gap-2">
                    {primaryExposed && (
                      <button
                        type="button"
                        onClick={() => handleOpenBand(bp, true)}
                        className="px-3 py-1.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-200 hover:bg-[#EFE9DC] cursor-pointer"
                      >
                        {retakeExposed
                          ? t3(lang, {
                              en: 'Retake Variant',
                              ko: '재응시 세트 다시 풀기',
                              de: 'Wiederholungsset',
                            })
                          : t3(lang, {
                              en: 'Fresh Unseen Retake (2)',
                              ko: '미공개 재응시 세트 (2문항)',
                              de: 'Neues Wiederholungsset (2)',
                            })}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleOpenBand(bp, false)}
                      className="px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold hover:bg-stone-800 cursor-pointer"
                    >
                      {t3(lang, {
                        en: 'Open Band Check →',
                        ko: '평가 열기 →',
                        de: 'Prüfung öffnen →',
                      })}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  const activeObjectives = useRetakeVariant
    ? selectedBand.retakeObjectiveItems
    : selectedBand.objectiveItems;
  const activeConstrained = useRetakeVariant ? [] : selectedBand.constrainedProductionItems;
  const bandDe = lang === 'de' ? getAssessmentDeOverlay(selectedBand.id) : undefined;
  const passageDe =
    lang === 'de' ? getAssessmentDeOverlay(`${selectedBand.id}:passage`) : undefined;
  const openDe =
    lang === 'de' ? getAssessmentDeOverlay(selectedBand.openProductionTask.id) : undefined;

  return (
    <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7DEC8] dark:border-slate-800">
        <div>
          <span className="font-mono-tabular text-xs font-bold text-[#C83E2B] dark:text-rose-400">
            {t3(lang, {
              en: `${selectedBand.band} Proficiency Transfer Check${useRetakeVariant ? ' (Fresh Retake Variant)' : ''}`,
              ko: `${selectedBand.band} 숙달도 전이 평가${useRetakeVariant ? ' (미공개 재응시 세트)' : ''}`,
              de: `Stufe ${selectedBand.band} Transferprüfung${useRetakeVariant ? ' (Wiederholungsvariante)' : ''}`,
            })}
          </span>
          <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
            {pickBandTitle(selectedBand)}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setSelectedBand(null)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:bg-[#F3ECE0] cursor-pointer"
        >
          {t3(lang, {
            en: 'Back to Proficiency Bands',
            ko: '숙달도 목록으로',
            de: 'Zurück zu den Stufenprüfungen',
          })}
        </button>
      </div>

      {phase === 'briefing' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-xs text-stone-700 dark:text-slate-300 flex items-start gap-2">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
            <span>{notOfficialCefr}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
              <div className="font-bold text-stone-900 dark:text-white mb-1">
                {t3(lang, { en: 'Measured Skills', ko: '평가 역량', de: 'Geprüfte Kompetenzen' })}
              </div>
              <p className="text-stone-600 dark:text-slate-300">
                {pickBandSkills(selectedBand).join(' · ')}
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
                {lang === 'ko'
                  ? selectedBand.permittedAssistanceKo
                  : lang === 'de'
                    ? bandDe?.constraintsDe || getMissingTranslationNotice('de', 'assessments')
                    : selectedBand.permittedAssistanceEn}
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
                {lang === 'ko'
                  ? selectedBand.scoringLimitsKo
                  : lang === 'de'
                    ? bandDe?.explanationDe || getMissingTranslationNotice('de', 'assessments')
                    : selectedBand.scoringLimitsEn}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPhase('taking')}
            className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] text-white text-sm font-semibold cursor-pointer"
          >
            {t3(lang, {
              en: 'Begin Formal Proficiency Attempt',
              ko: '공식 숙달도 평가 시작',
              de: 'Formelle Stufenprüfung starten',
            })}
          </button>
        </div>
      )}

      {phase === 'taking' && (
        <div className="space-y-6">
          {!useRetakeVariant && (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular text-stone-500">
                <span>
                  {t3(lang, {
                    en: `Assessment-Local Unseen Passage · ${selectedBand.assessmentLocalPassage.genreEn}`,
                    ko: `미공개 평가 전용 지문 · ${selectedBand.assessmentLocalPassage.genreKo}`,
                    de: `Ungesehener Prüfungstext · ${passageDe?.constraintsDe || getMissingTranslationNotice('de', 'assessments')}`,
                  })}
                </span>
                <span>
                  {t3(lang, {
                    en: 'Strictly isolated from the 260 canonical readings',
                    ko: '260편 정규 독해 말뭉치와 엄격 분리',
                    de: 'Strikt getrennt von den 260 Kernlesetexten',
                  })}
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                {lang === 'ko'
                  ? selectedBand.assessmentLocalPassage.titleKo
                  : lang === 'de'
                    ? passageDe?.promptDe || getMissingTranslationNotice('de', 'assessments')
                    : selectedBand.assessmentLocalPassage.titleEn}
              </h3>
              <p
                lang="ja"
                className="font-jp text-base leading-relaxed text-stone-900 dark:text-slate-100"
              >
                {selectedBand.assessmentLocalPassage.bodyJa}
              </p>
            </div>
          )}

          {/* Objective Items */}
          <div className="space-y-4">
            {activeObjectives.map((item, idx) => {
              const itemDe = lang === 'de' ? getAssessmentDeOverlay(item.id) : undefined;
              const opts =
                lang === 'ko' && item.optionsKo
                  ? item.optionsKo
                  : lang === 'de' && itemDe?.optionsDe?.length === item.options.length
                  ? itemDe.optionsDe
                  : item.options;
              const prompt =
                lang === 'ko'
                  ? item.promptKo
                  : lang === 'de'
                    ? itemDe?.promptDe || getMissingTranslationNotice('de', 'assessments')
                    : item.promptEn;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#F6F1E6]/70 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-3"
                >
                  <div className="text-[11px] font-mono-tabular text-stone-500">
                    {t3(lang, {
                      en: `Objective Item ${idx + 1}/${activeObjectives.length} · ${item.targetIds.join(', ')}`,
                      ko: `객관식 문항 ${idx + 1}/${activeObjectives.length} · ${item.targetIds.join(', ')}`,
                      de: `Objektive Aufgabe ${idx + 1}/${activeObjectives.length} · ${item.targetIds.join(', ')}`,
                    })}
                  </div>
                  <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                    {prompt}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {permuteOptions(opts, attemptSeed, item.id).map((opt) => (
                      <button
                        key={`${item.id}-o-${opt.logicalIndex}`}
                        type="button"
                        onClick={() =>
                          setObjAnswers((prev) => ({ ...prev, [item.id]: opt.logicalIndex }))
                        }
                        className={`p-3 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                          objAnswers[item.id] === opt.logicalIndex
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
          </div>

          {/* Constrained Japanese Production Items (Deterministic Japanese-aware grading) */}
          {activeConstrained.length > 0 && (
            <div className="space-y-4">
              {activeConstrained.map((cp, idx) => {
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
                        en: `Constrained Japanese Production ${idx + 1}/${activeConstrained.length} · Deterministic Grading · ${cp.targetIds.join(', ')}`,
                        ko: `일본어 제한 작문 ${idx + 1}/${activeConstrained.length} · 결정적 일본어 채점 · ${cp.targetIds.join(', ')}`,
                        de: `Gebundene japanische Schreibaufgabe ${idx + 1}/${activeConstrained.length} · Deterministische Prüfung · ${cp.targetIds.join(', ')}`,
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
                      value={constrainedInputs[cp.id] || ''}
                      onValueChange={(nextVal) =>
                        setConstrainedInputs((prev) => ({ ...prev, [cp.id]: nextVal }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !isSafeToSubmitOnEnter(e)) {
                          e.preventDefault();
                        }
                      }}
                      placeholder={t3(lang, {
                        en: 'Type your Japanese sentence (leave blank to record as skipped)...',
                        ko: '일본어 문장을 직접 입력하세요 (비워 두면 건너뜀으로 기록)...',
                        de: 'Japanischen Satz eingeben (leer lassen, um als übersprungen zu werten)...',
                      })}
                      className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* Open Production Task */}
          {!useRetakeVariant && (() => {
            const openPrompt =
              lang === 'ko'
                ? selectedBand.openProductionTask.promptKo
                : lang === 'de'
                  ? openDe?.promptDe || getMissingTranslationNotice('de', 'assessments')
                  : selectedBand.openProductionTask.promptEn;
            const openConstraints =
              lang === 'ko'
                ? selectedBand.openProductionTask.constraintsKo
                : lang === 'de'
                  ? openDe?.constraintsDe || getMissingTranslationNotice('de', 'assessments')
                  : selectedBand.openProductionTask.constraintsEn;
            const openRubric =
              lang === 'ko'
                ? selectedBand.openProductionTask.rubricCriteriaKo
                : lang === 'de'
                  ? openDe?.rubricCriteriaDe?.length
                    ? openDe.rubricCriteriaDe
                    : [getMissingTranslationNotice('de', 'assessments')]
                  : selectedBand.openProductionTask.rubricCriteriaEn;
            return (
              <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900 space-y-3">
                <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                  {t3(lang, {
                    en: 'Open Production Task (Rubric Self-Assessed — Strictly Separate from Objective Score)',
                    ko: '자유 작문 과제 (루브릭 자가 점검 — 객관식·제한 작문 채점과 엄격 분리)',
                    de: 'Freie Schreibaufgabe (Rubrik-Selbstbewertung — strikt getrennt vom objektiven Ergebnis)',
                  })}
                </div>
                <div lang={lang} className="text-sm font-semibold text-stone-900 dark:text-white">
                  {openPrompt}
                </div>
                <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                  {t3(lang, {
                    en: `Constraints: ${openConstraints}`,
                    ko: `조건: ${openConstraints}`,
                    de: `Vorgaben: ${openConstraints}`,
                  })}
                </div>
                <JapaneseTextarea
                  lang="ja"
                  rows={4}
                  aria-label={openPrompt}
                  value={openDraft}
                  onValueChange={setOpenDraft}
                  placeholder={t3(lang, {
                    en: 'Write your Japanese open response here (IME safe)...',
                    ko: '여기에 일본어 작문 초안을 작성하세요 (IME 입력 지원)...',
                    de: 'Schreibe hier deine freie japanische Antwort (IME-sicher)...',
                  })}
                  className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                />
                <div className="space-y-1.5 pt-1">
                  <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                    {t3(lang, {
                      en: 'Self-Assessment Rubric (check criteria met in your draft):',
                      ko: '자가 점검 체크리스트 (충족한 기준 선택):',
                      de: 'Selbstbewertungs-Rubrik (zutreffende Kriterien ankreuzen):',
                    })}
                  </div>
                  {openRubric.map((crit, cIdx) => {
                    const key = `prof-r-${cIdx}`;
                    return (
                      <label
                        key={key}
                        className="flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(rubricChecked[key])}
                          onChange={(e) =>
                            setRubricChecked((prev) => ({ ...prev, [key]: e.target.checked }))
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
          })()}

          <div className="flex items-center justify-end">
            <button
              type="button"
              disabled={Object.keys(objAnswers).length < activeObjectives.length}
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
            >
              {t3(lang, {
                en: 'Submit Attempt & Reveal Grading',
                ko: '답안 제출 및 채점 결과 확인',
                de: 'Abgeben & Auswertung anzeigen',
              })}
            </button>
          </div>
        </div>
      )}

      {phase === 'results' && lastAttempt && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800">
              <div className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                {objectiveScoreLabel}
              </div>
              <div className="mt-1 font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                {lastAttempt.objectiveCorrect} / {lastAttempt.objectiveTotal}
              </div>
              <div className="mt-1 text-xs text-stone-500">
                {lastAttempt.isFamiliarRetake ? familiarRetakeBadge : unseenBadge}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900">
              <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                {selfAssessedLabel}
              </div>
              <div className="mt-1 font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                {typeof lastAttempt.selfAssessedScore === 'number'
                  ? `${lastAttempt.selfAssessedScore} / ${lastAttempt.selfAssessedMax}`
                  : t3(lang, {
                      en: 'Not attempted',
                      ko: '미작성',
                      de: 'Nicht bearbeitet',
                    })}
              </div>
              <div className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: 'Kept strictly separate from deterministic scoring.',
                  ko: '객관식·제한 작문 채점과 엄격히 분리되어 기록됩니다.',
                  de: 'Wird strikt getrennt von der deterministischen Bewertung geführt.',
                })}
              </div>
            </div>
          </div>

          {/* Objective explanations */}
          <div className="space-y-3">
            {activeObjectives.map((item) => {
              const itemDe = lang === 'de' ? getAssessmentDeOverlay(item.id) : undefined;
              const opts =
                lang === 'ko' && item.optionsKo
                  ? item.optionsKo
                  : lang === 'de' && itemDe?.optionsDe?.length === item.options.length
                  ? itemDe.optionsDe
                  : item.options;
              const ok = objAnswers[item.id] === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                    ok
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800'
                  }`}
                >
                  <div className="font-bold text-stone-900 dark:text-white">
                    {ok
                      ? t3(lang, { en: '✓ Correct', ko: '✓ 정답', de: '✓ Richtig' })
                      : t3(lang, { en: '✗ Incorrect', ko: '✗ 오답', de: '✗ Falsch' })}{' '}
                    — {item.targetIds.join(', ')}
                  </div>
                  <div>
                    {t3(lang, { en: 'Your answer: ', ko: '내 선택: ', de: 'Deine Antwort: ' })}
                    <strong className="font-jp">{opts[objAnswers[item.id]]}</strong> ·{' '}
                    {t3(lang, { en: 'Key: ', ko: '정답: ', de: 'Lösung: ' })}
                    <strong className="font-jp">{opts[item.correctIndex]}</strong>
                  </div>
                  <p lang={lang} className="text-stone-700 dark:text-slate-300">
                    {lang === 'ko'
                      ? item.explanationKo
                      : lang === 'de'
                        ? itemDe?.explanationDe || getMissingTranslationNotice('de', 'assessments')
                        : item.explanationEn}
                  </p>
                </div>
              );
            })}

            {/* Constrained production deterministic evaluation */}
            {activeConstrained.map((cp) => {
              const res = constrainedResults[cp.id];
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
                  {constrainedInputs[cp.id] && (
                    <div>
                      <span className="text-stone-500">
                        {t3(lang, { en: 'Your response: ', ko: '내 입력: ', de: 'Deine Eingabe: ' })}
                      </span>
                      <span className="font-jp font-medium text-stone-900 dark:text-white">
                        {constrainedInputs[cp.id]}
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
                        ? cpDe?.explanationDe || getMissingTranslationNotice('de', 'assessments')
                        : cp.explanationEn}
                  </p>
                </div>
              );
            })}

            {/* Open production post-submission model & rubric guidance */}
            {!useRetakeVariant && (() => {
              const openMetaDe =
                lang === 'de'
                  ? getAssessmentDeOverlay(`${selectedBand.openProductionTask.id}:notes`)
                  : undefined;
              return (
                <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-stone-900 dark:text-white">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>
                      {t3(lang, {
                        en: 'Open Production Model Response & Rubric Guide',
                        ko: '자유 작문 모범 답안 및 평가 가이드',
                        de: 'Musterantwort & Bewertungsleitfaden (Freie Aufgabe)',
                      })}
                    </span>
                  </div>
                  {openDraft.trim() && (
                    <div>
                      <span className="text-stone-500">
                        {t3(lang, { en: 'Your draft: ', ko: '내 초안: ', de: 'Dein Entwurf: ' })}
                      </span>
                      <span className="font-jp text-stone-900 dark:text-white">{openDraft}</span>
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
                      {selectedBand.openProductionTask.modelAnswerJa}
                    </span>
                  </div>
                  <div lang={lang} className="text-stone-600 dark:text-slate-400">
                    {lang === 'ko'
                      ? selectedBand.openProductionTask.modelAnswerKo
                      : lang === 'de'
                        ? openDe?.modelAnswerDe || getMissingTranslationNotice('de', 'assessments')
                        : selectedBand.openProductionTask.modelAnswerEn}
                  </div>
                  <div className="pt-1 border-t border-[#DFD6C7] dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <strong className="text-stone-800 dark:text-slate-200">
                        {t3(lang, {
                          en: 'Acceptable variations: ',
                          ko: '인정 가능한 변형: ',
                          de: 'Akzeptable Varianten: ',
                        })}
                      </strong>
                      <span lang={lang} className="text-stone-600 dark:text-slate-400">
                        {lang === 'ko'
                          ? selectedBand.openProductionTask.acceptableVariationsKo
                          : lang === 'de'
                            ? openMetaDe?.explanationDe ||
                              getMissingTranslationNotice('de', 'assessments')
                            : selectedBand.openProductionTask.acceptableVariationsEn}
                      </span>
                    </div>
                    <div className="flex items-start gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
                      <span>
                        <strong className="text-stone-800 dark:text-slate-200">
                          {t3(lang, {
                            en: 'Common errors: ',
                            ko: '자주 발생하는 오류: ',
                            de: 'Häufige Fehler: ',
                          })}
                        </strong>
                        <span lang={lang} className="text-stone-600 dark:text-slate-400">
                          {lang === 'ko'
                            ? selectedBand.openProductionTask.commonErrorsKo
                            : lang === 'de'
                              ? openMetaDe?.constraintsDe ||
                                getMissingTranslationNotice('de', 'assessments')
                              : selectedBand.openProductionTask.commonErrorsEn}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
};
