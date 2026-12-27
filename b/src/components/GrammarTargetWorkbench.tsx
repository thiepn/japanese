import {AnswerComparison,FeedbackNote} from '../../../LessonFeedback';
import {getClozeFeedbackR96} from '../data/clozeFeedbackR96';
import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Dumbbell,
  Eye,
  EyeOff,
  HelpCircle,
  Languages,
  Lightbulb,
  MessageSquare,
  PenLine,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_TARGETS_BY_ID } from '../data/grammarTargetMap';
import { localizeReadingPassageMeta } from '../data/readingQuizzesKoreanOverlay';
import { READINGS_BY_ID } from '../data/readings';
import { SENTENCES_BY_ID, getSentenceTranslation } from '../data/sentences';
import { CONTEXTUAL_GRAMMAR_CLOZE_BANK } from '../data/supplementaryPractice';
import { GrammarTargetDetail } from '../types/grammarTargetDetail';
import { GrammarTargetProgressRecord, PracticeActivityRecord, TranslationLanguage, UiLanguage } from '../types/curriculum';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { getLanguageBridgeName, t3 } from '../utils/i18n';
import {
  getGrammarTargetDeOverlay,
  getMissingTranslationNotice,
  getPracticeDeOverlay,
} from '../utils/localePacks';
import {
  getGrammarTargetAttachmentRulesKo,
  getGrammarTargetConstraintKo,
  getGrammarTargetGuidedOptionsKo,
} from '../data/grammarTargetConstraintsKoreanOverlay';
import { permuteOptions } from '../utils/optionPermutation';
import { FuriganaText } from './FuriganaText';
import { JapaneseTextarea } from './JapaneseInput';
import { ContextualLexicalPanel } from '../convergence/ContextualLexicalLookup';

interface GrammarTargetWorkbenchProps {
  detail: GrammarTargetDetail;
  targetProgress?: GrammarTargetProgressRecord;
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  showKoreanBridge: boolean;
  showFurigana: boolean;
  translationLanguage: TranslationLanguage;
  uiLanguage?: UiLanguage;
  onSpeak: (text: string) => void;
  onJumpToTarget: (targetId: string) => void;
  onOpenConjugationDojo: () => void;
  onOpenUnitStory?: (unitId: string) => void;
}

export const GrammarTargetWorkbench: React.FC<GrammarTargetWorkbenchProps> = ({
  detail,
  targetProgress,
  onRecordPracticeActivity,
  showKoreanBridge,
  showFurigana,
  uiLanguage = 'en',
  onSpeak,
  onJumpToTarget,
  onOpenConjugationDojo,
  onOpenUnitStory,
}) => {
  const { comparisonLang } = useLocale();
  useLocalePack('grammar');
  useLocalePack('sentences');
  useLocalePack('readings');
  useLocalePack('practice');

  const lang = uiLanguage;
  const [showHintByExercise, setShowHintByExercise] = useState<Record<string, boolean>>({});
  const [selectedOptionByExercise, setSelectedOptionByExercise] = useState<Record<string, number>>({});
  const [draftResponse, setDraftResponse] = useState<string>('');
  const [checkedRubric, setCheckedRubric] = useState<Record<number, boolean>>({});
  const [showModelAnswer, setShowModelAnswer] = useState<boolean>(false);

  const answered = useRef(new Set<string>());
  const hintsUsed = useRef(new Set<string>());
  const revealed = useRef(false);
  const submitted = useRef(false);
  const [attemptedBeforeReveal, setAttemptedBeforeReveal] = useState(false);
  const recordActivity = (itemId: string, format: PracticeActivityRecord['format'], outcome: 'correct' | 'incorrect' | 'self_assessed', assisted: boolean) => {
    onRecordPracticeActivity?.({
      id: globalThis.crypto?.randomUUID?.() || `grammar-${Date.now()}-${Math.random()}`,
      format, completedAt: new Date().toISOString(), level: detail.level, unitId: detail.unitId,
      targetIds: [detail.id], itemId, outcomes: { [outcome]: 1 }, assistedCount: assisted ? 1 : 0, totalItems: 1,
    });
  };
  // Reset per-target ephemeral practice state when switching targets
  useEffect(() => {
    setShowHintByExercise({});
    setSelectedOptionByExercise({});
    setDraftResponse('');
    setCheckedRubric({});
    setShowModelAnswer(false);
    answered.current.clear(); hintsUsed.current.clear(); revealed.current = false; submitted.current = false;
    setAttemptedBeforeReveal(false);
  }, [detail.id]);

  const deOverlay = getGrammarTargetDeOverlay(detail.id);

  // Helper to resolve a trilingual field strictly for the requested language without silent English leakage
  const pickLang = (
    targetLang: UiLanguage,
    en: string,
    ko?: string,
    de?: string,
    domain: 'grammar' | 'practice' = 'grammar',
    suppressNotice = false
  ): string => {
    if (targetLang === 'ko') {
      if (ko && ko.trim().length > 0) return ko;
      return suppressNotice ? '' : getMissingTranslationNotice('ko', domain);
    }
    if (targetLang === 'de') {
      if (de && de.trim().length > 0) return de;
      return suppressNotice ? '' : getMissingTranslationNotice('de', domain);
    }
    return en;
  };

  const renderDualText = (
    en: string,
    ko: string,
    de?: string,
    primaryClass = 'text-xs sm:text-sm text-stone-800 dark:text-slate-200 leading-relaxed',
    compareClass = 'text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed mt-0.5',
    domain: 'grammar' | 'practice' = 'grammar'
  ) => {
    const primary = pickLang(lang, en, ko, de, domain);
    const secondary = comparisonLang
      ? pickLang(comparisonLang, en, ko, de, domain, true) || null
      : null;
    return (
      <>
        <p lang={lang} className={primaryClass}>
          {primary}
        </p>
        {secondary && secondary !== primary && comparisonLang && (
          <p lang={comparisonLang} className={compareClass}>
            {secondary}
          </p>
        )}
      </>
    );
  };

  const invRecord = GRAMMAR_TARGETS_BY_ID[detail.id];
  const norm = (value: string) => value.normalize('NFKC').replace(/[\s。！？、,.!?]/g, '');
  const applicationAnswers = new Set([detail.independentApplication.modelAnswerJa, ...detail.independentApplication.acceptableVariations].map(norm));
  const linkedSentences = detail.linkedSentenceIds
    .map((sid) => SENTENCES_BY_ID[sid])
    .filter(s => s && !applicationAnswers.has(norm(s.japanese)));
  const targetClozeItems = CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter(
    (c) => c.targetId === detail.id
  ).slice(0, 2);

  const attachmentRules =
    lang === 'de'
      ? deOverlay?.attachmentRulesDe && deOverlay.attachmentRulesDe.length > 0
        ? deOverlay.attachmentRulesDe
        : [getMissingTranslationNotice('de', 'grammar')]
      : lang === 'ko'
      ? getGrammarTargetAttachmentRulesKo(detail.id, detail.attachmentRules)
      : detail.attachmentRules;

  const targetConstraintText =
    lang === 'de'
      ? deOverlay?.independentApplicationDe?.targetConstraintDe ||
        getMissingTranslationNotice('de', 'grammar')
      : lang === 'ko'
      ? getGrammarTargetConstraintKo(detail.id) ||
        getMissingTranslationNotice('ko', 'grammar')
      : detail.independentApplication.targetConstraint;

  const focusHeading =
    lang === 'de'
      ? deOverlay?.focusDe || detail.canonicalForm
      : lang === 'ko'
      ? detail.koreanBridge.patternKo || detail.canonicalForm
      : detail.refinedFocusLabel;

  // Language Bridge content isolated strictly to active language
  const bridgeName = getLanguageBridgeName(lang);
  const bridgePattern =
    lang === 'ko'
      ? detail.koreanBridge.patternKo
      : lang === 'de'
      ? deOverlay?.germanBridge.patternDe || detail.canonicalForm
      : deOverlay?.englishBridge.patternEn || detail.canonicalForm;
  const bridgeComparison =
    lang === 'ko'
      ? detail.koreanBridge.comparisonKo
      : lang === 'de'
      ? deOverlay?.germanBridge.comparisonDe ||
        deOverlay?.contrastiveNoteDe ||
        getMissingTranslationNotice('de', 'grammar')
      : deOverlay?.englishBridge.comparisonEn || detail.contrastiveNoteEn;
  const bridgeWarning =
    lang === 'ko'
      ? detail.koreanBridge.falseFriendWarningKo
      : lang === 'de'
      ? deOverlay?.germanBridge.falseFriendWarningDe ||
        deOverlay?.commonMistakeDe ||
        getMissingTranslationNotice('de', 'grammar')
      : deOverlay?.englishBridge.falseFriendWarningEn || detail.commonMistake.explanationEn;

  const rubricItems =
    lang === 'de'
      ? deOverlay?.independentApplicationDe?.rubricCriteriaDe?.length
        ? deOverlay.independentApplicationDe.rubricCriteriaDe
        : [getMissingTranslationNotice('de', 'grammar')]
      : lang === 'ko'
      ? detail.independentApplication.rubricCriteriaKo
      : detail.independentApplication.rubricCriteriaEn;

  const compareRubricItems =
    comparisonLang === 'de'
      ? deOverlay?.independentApplicationDe?.rubricCriteriaDe
      : comparisonLang === 'ko'
      ? detail.independentApplication.rubricCriteriaKo
      : comparisonLang === 'en'
      ? detail.independentApplication.rubricCriteriaEn
      : undefined;

  return (
    <div
      data-testid="grammar-target-workbench"
      data-target-id={detail.id}
      className="mt-5 pt-5 border-t border-[#E6DEC8] dark:border-slate-800 space-y-5 scroll-mt-20"
    >
      {/* Target Header */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F6F1E6] dark:bg-slate-900/90 border border-[#DFD6C7] dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-md bg-[#C83E2B] text-white font-mono-tabular font-bold">
              {detail.id}
            </span>
            <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
              {detail.level}
            </span>
            {invRecord && (
              <span className="px-2 py-0.5 rounded-md bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300 font-medium">
                {invRecord.expectation === 'P'
                  ? t3(lang, {
                      en: 'Production Target',
                      ko: '표현(산출) 목표',
                      de: 'Produktionsziel',
                    })
                  : t3(lang, {
                      en: 'Recognition Target',
                      ko: '이해(인식) 목표',
                      de: 'Verständnisziel',
                    })}
              </span>
            )}
            {lang === 'ko' && (
              <span
                className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-200 font-mono-tabular font-semibold"
                title="한국어 구조 비교 전이 등급"
              >
                {`한국어 브리지 ${detail.koreanBridge.tier}`}
              </span>
            )}
          </div>

          {detail.conjugationApplicable && (
            <button
              type="button"
              onClick={onOpenConjugationDojo}
              data-testid="target-open-conjugation-dojo"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-xs font-semibold text-stone-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <Dumbbell className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
              <span>
                {t3(lang, {
                  en: 'Open Conjugation Dojo',
                  ko: '활용 도장 열기',
                  de: 'Konjugations-Dōjō öffnen',
                })}
              </span>
            </button>
          )}
        </div>

        <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white">
          {focusHeading}
        </h3>
        <div className="mt-0.5 text-xs font-jp text-stone-500 dark:text-slate-400">
          {t3(lang, {
            en: 'Canonical Form: ',
            ko: '표준 형태: ',
            de: 'Standardform: ',
          })}
          <span className="font-semibold text-stone-800 dark:text-slate-200">
            {detail.canonicalForm}
          </span>
        </div>

        <div className="mt-3 space-y-1.5">
          {renderDualText(
            detail.meaningEn,
            detail.meaningKo,
            deOverlay?.meaningDe,
            'text-sm text-stone-800 dark:text-slate-200 leading-relaxed font-medium',
            'text-sm text-indigo-950 dark:text-indigo-200 leading-relaxed'
          )}
        </div>

        <ContextualLexicalPanel
          compact
          surface={detail.canonicalForm}
          contextSentence={linkedSentences[0]?.japanese}
          uiLanguage={lang}
          unitId={detail.unitId}
        />

        {/* Prerequisites */}
        {detail.prerequisiteTargetIds.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-[#E2D9C5] dark:border-slate-800 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-stone-500 dark:text-slate-400 mr-1">
              {t3(lang, {
                en: 'Prerequisites:',
                ko: '선수 문법:',
                de: 'Voraussetzungen:',
              })}
            </span>
            {detail.prerequisiteTargetIds.map((preId) => {
              const preInv = GRAMMAR_TARGETS_BY_ID[preId];
              return (
                <button
                  key={preId}
                  type="button"
                  onClick={() => onJumpToTarget(preId)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-stone-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                    {preId}
                  </span>
                  {preInv && <span className="font-jp">{preInv.canonicalForm}</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Formation, Attachment & Conjugation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="p-4 rounded-xl bg-[#FCFBF7] dark:bg-slate-900/70 border border-[#E2D9C5] dark:border-slate-800 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#C83E2B] dark:text-rose-400">
            {t3(lang, {
              en: 'Formation & Attachment',
              ko: '접속 및 형태 규칙',
              de: 'Bildung & Anschluss',
            })}
          </div>
          {renderDualText(
            detail.formationRuleEn,
            detail.formationRuleKo,
            deOverlay?.formationRuleDe
          )}
          <div className="pt-1.5 flex flex-wrap gap-1.5">
            {attachmentRules.map((rule, idx) => (
              <span
                key={idx}
                className="px-2 py-1 rounded-md bg-[#F6F1E6] dark:bg-slate-800 border border-[#E2D9C5] dark:border-slate-700 text-[11px] font-jp font-medium text-stone-800 dark:text-slate-200"
              >
                {rule}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FCFBF7] dark:bg-slate-900/70 border border-[#E2D9C5] dark:border-slate-800 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-slate-400">
            {t3(lang, {
              en: 'Register, Nuance & Restrictions',
              ko: '문체·뉘앙스 및 사용 제약',
              de: 'Stilebene, Nuance & Einschränkungen',
            })}
          </div>
          <div className="space-y-1.5 text-xs leading-relaxed">
            <div>
              <span className="font-semibold text-stone-900 dark:text-white">
                {t3(lang, { en: 'Register: ', ko: '문체: ', de: 'Stilebene: ' })}
              </span>
              <span lang={lang} className="text-stone-700 dark:text-slate-300">
                {pickLang(lang, detail.registerEn, detail.registerKo, deOverlay?.registerDe)}
              </span>
              {comparisonLang && (
                <div lang={comparisonLang} className="mt-0.5 text-indigo-900 dark:text-indigo-200">
                  {pickLang(
                    comparisonLang,
                    detail.registerEn,
                    detail.registerKo,
                    deOverlay?.registerDe
                  )}
                </div>
              )}
            </div>
            <div>
              <span className="font-semibold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Semantic Limits: ',
                  ko: '의미 제약: ',
                  de: 'Bedeutungsgrenzen: ',
                })}
              </span>
              <span lang={lang} className="text-stone-700 dark:text-slate-300">
                {pickLang(
                  lang,
                  detail.semanticRestrictionsEn,
                  detail.semanticRestrictionsKo,
                  deOverlay?.semanticRestrictionsDe
                )}
              </span>
              {comparisonLang && (
                <div lang={comparisonLang} className="mt-0.5 text-indigo-900 dark:text-indigo-200">
                  {pickLang(
                    comparisonLang,
                    detail.semanticRestrictionsEn,
                    detail.semanticRestrictionsKo,
                    deOverlay?.semanticRestrictionsDe
                  )}
                </div>
              )}
            </div>
            <div>
              <span className="font-semibold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Pragmatics: ',
                  ko: '화용·상황 제약: ',
                  de: 'Pragmatik: ',
                })}
              </span>
              <span lang={lang} className="text-stone-700 dark:text-slate-300">
                {pickLang(
                  lang,
                  detail.pragmaticRestrictionsEn,
                  detail.pragmaticRestrictionsKo,
                  deOverlay?.pragmaticRestrictionsDe
                )}
              </span>
              {comparisonLang && (
                <div lang={comparisonLang} className="mt-0.5 text-indigo-900 dark:text-indigo-200">
                  {pickLang(
                    comparisonLang,
                    detail.pragmaticRestrictionsEn,
                    detail.pragmaticRestrictionsKo,
                    deOverlay?.pragmaticRestrictionsDe
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Conjugation Notes (when applicable) */}
      {detail.conjugationApplicable &&
        (detail.conjugationNotesEn || detail.conjugationNotesKo || deOverlay?.conjugationNotesDe) && (
          <div className="p-4 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                {t3(lang, {
                  en: 'Conjugation & Morphology Notes',
                  ko: '활용·형태 변화 노트',
                  de: 'Konjugations- & Morphologiehinweise',
                })}
                {detail.conjugationDojoForm && (
                  <span className="ml-2 font-mono-tabular text-[#C83E2B] dark:text-rose-400">
                    ({detail.conjugationDojoForm})
                  </span>
                )}
              </div>
              {renderDualText(
                detail.conjugationNotesEn || '',
                detail.conjugationNotesKo || '',
                deOverlay?.conjugationNotesDe
              )}
            </div>
            <button
              type="button"
              onClick={onOpenConjugationDojo}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold shrink-0 cursor-pointer self-start sm:self-center"
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>
                {t3(lang, {
                  en: 'Drill Inflection',
                  ko: '활용 훈련',
                  de: 'Beugung üben',
                })}
              </span>
            </button>
          </div>
        )}

      {/* Contrastive Analysis & Common Learner Mistake */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="p-4 rounded-xl bg-[#FCFBF7] dark:bg-slate-900/70 border border-[#E2D9C5] dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-slate-400">
            <Compass className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
            <span>
              {t3(lang, {
                en: 'Contrastive Grammar Note',
                ko: '대조 문법 노트',
                de: 'Kontrastiver Grammatikhinweis',
              })}
            </span>
          </div>
          {renderDualText(
            detail.contrastiveNoteEn,
            detail.contrastiveNoteKo,
            deOverlay?.contrastiveNoteDe
          )}
          {detail.contrastedWithIds && detail.contrastedWithIds.length > 0 && (
            <div className="pt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                {t3(lang, { en: 'Compare:', ko: '비교 대상:', de: 'Vergleich:' })}
              </span>
              {detail.contrastedWithIds.map((cid) => {
                const cInv = GRAMMAR_TARGETS_BY_ID[cid];
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => onJumpToTarget(cid)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-[11px] text-stone-800 dark:text-slate-200 cursor-pointer"
                  >
                    <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                      {cid}
                    </span>
                    {cInv && <span className="font-jp">{cInv.canonicalForm}</span>}
                    <ArrowRight className="w-3 h-3 opacity-60" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-rose-50/55 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/60 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>
              {t3(lang, {
                en: 'Common Learner Mistake',
                ko: '자주 하는 학습자 실수',
                de: 'Häufiger Lernfehler',
              })}
            </span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm font-jp">
            <div className="flex items-start gap-2 text-rose-800 dark:text-rose-300">
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="line-through decoration-rose-400/70">
                {detail.commonMistake.incorrectJa}
              </span>
            </div>
            <div className="flex items-start gap-2 text-emerald-800 dark:text-emerald-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{detail.commonMistake.correctedJa}</span>
            </div>
          </div>
          {renderDualText(
            detail.commonMistake.explanationEn,
            detail.commonMistake.explanationKo,
            deOverlay?.commonMistakeDe,
            'text-xs text-stone-700 dark:text-slate-300 leading-relaxed',
            'text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed mt-0.5'
          )}
        </div>
      </div>

      {/* Generalized Target-Specific Language Bridge (Strict Active-Language Isolation) */}
      {showKoreanBridge && (
        <div
          data-testid="target-language-bridge"
          className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 space-y-1.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-300">
            <span className="inline-flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" />
              <span>{`${bridgeName} (${detail.id})`}</span>
            </span>
            {lang === 'ko' && (
              <span className="text-[10px] font-mono-tabular px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-200">
                {`등급 ${detail.koreanBridge.tier}`}
              </span>
            )}
          </div>
          <div lang={lang} className="text-sm font-bold text-indigo-950 dark:text-white">
            {bridgePattern}
          </div>
          <p lang={lang} className="text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed">
            {bridgeComparison}
          </p>
          <div lang={lang} className="pt-1 text-xs text-rose-700 dark:text-rose-300 font-medium">
            {t3(lang, {
              en: `Watch-out: ${bridgeWarning}`,
              ko: `주의: ${bridgeWarning}`,
              de: `Achtung: ${bridgeWarning}`,
            })}
          </div>
        </div>
      )}

      {/* Aligned Canonical Sentences & Reading Occurrences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-stone-900 dark:text-white">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
              <span>
                {t3(lang, {
                  en: `Aligned Corpus Sentences (${linkedSentences.length})`,
                  ko: `연계 코퍼스 예문 (${linkedSentences.length})`,
                  de: `Verknüpfte Korpussätze (${linkedSentences.length})`,
                })}
              </span>
            </span>
          </div>
          <div className="space-y-2">
            {linkedSentences.map((s) => {
              const meta = detail.linkedSentenceMeta?.find((m) => m.sentenceId === s.id);
              const isVerified = meta?.verificationStatus === 'verified_occurrence';
              const primaryTr = getSentenceTranslation(s, lang);
              const compareTr = comparisonLang
                ? getSentenceTranslation(s, comparisonLang)
                : null;
              return (
                <div
                  key={s.id}
                  data-verification-status={meta?.verificationStatus || 'contextual_related'}
                  className="p-3 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                      <span
                        className={`px-1.5 py-0.5 rounded border ${
                          isVerified
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {isVerified
                          ? t3(lang, {
                              en: 'Pattern match',
                              ko: '형태 일치',
                              de: 'Musterübereinstimmung',
                            })
                          : t3(lang, {
                              en: 'Related Context',
                              ko: '관련 문맥',
                              de: 'Verwandter Kontext',
                            })}
                      </span>
                      {isVerified && meta?.matchedForm && (
                        <span className="font-jp text-stone-600 dark:text-slate-400">
                          {t3(lang, {
                            en: `Matched: ${meta.matchedForm}`,
                            ko: `일치 형태: ${meta.matchedForm}`,
                            de: `Treffer: ${meta.matchedForm}`,
                          })}
                        </span>
                      )}
                    </div>
                    <div
                      lang="ja"
                      className="font-jp text-xs sm:text-sm font-semibold text-stone-900 dark:text-white"
                    >
                      <FuriganaText
                        segments={s.segments}
                        showFurigana={showFurigana}
                        highlightParticles={true}
                      />
                    </div>
                    <div lang={lang} className="text-[11px] text-stone-600 dark:text-slate-400 mt-0.5">
                      {primaryTr}
                    </div>
                    {compareTr && compareTr !== primaryTr && comparisonLang && (
                      <div
                        lang={comparisonLang}
                        className="text-[11px] text-indigo-800 dark:text-indigo-300 mt-0.5"
                      >
                        {compareTr}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(s.japanese)}
                    aria-label={t3(lang, {
                      en: `Pronounce ${s.japanese}`,
                      ko: `${s.japanese} 발음 듣기`,
                      de: `${s.japanese} anhören`,
                    })}
                    className="p-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {detail.grammarLocalExamples && detail.grammarLocalExamples.length > 0 && (
            <div className="pt-2 space-y-1.5">
              <div className="text-[11px] font-bold text-stone-600 dark:text-slate-400">
                {t3(lang, {
                  en: 'Grammar-Local Examples (Outside the 5,420 Canonical Corpus)',
                  ko: '문법 전용 보강 예문 (정규 5,420 코퍼스 외)',
                  de: 'Grammatik-Zusatzbeispiele (außerhalb des 5.420-Korpus)',
                })}
              </div>
              {detail.grammarLocalExamples.map((ex, idx) => {
                const exDe = ex.german;
                const exPrimary = pickLang(lang, ex.english, ex.korean, exDe, 'grammar');
                const exCompare = comparisonLang
                  ? pickLang(comparisonLang, ex.english, ex.korean, exDe, 'grammar', true) || null
                  : null;
                return (
                  <div
                    key={`${detail.id}-local-${idx}`}
                    data-example-source="grammar_detail_local"
                    className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <span className="inline-block mb-1 px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-[10px] font-semibold text-indigo-800 dark:text-indigo-300">
                        {t3(lang, {
                          en: 'Grammar-Local Example',
                          ko: '문법 전용 예문',
                          de: 'Grammatikbeispiel',
                        })}
                      </span>
                      <div
                        lang="ja"
                        className="font-jp text-xs sm:text-sm font-semibold text-stone-900 dark:text-white"
                      >
                        {ex.japanese}
                      </div>
                      {showFurigana && <div lang="ja" className="font-jp text-[11px] text-stone-500 dark:text-slate-400">{ex.readingKana}</div>}
                      <div
                        lang={lang}
                        className="text-[11px] text-stone-600 dark:text-slate-400 mt-0.5"
                      >
                        {exPrimary}
                      </div>
                      {exCompare && exCompare !== exPrimary && comparisonLang && (
                        <div
                          lang={comparisonLang}
                          className="text-[11px] text-indigo-900 dark:text-indigo-300 mt-0.5"
                        >
                          {exCompare}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeak(ex.japanese)}
                      aria-label={t3(lang, {
                        en: `Pronounce ${ex.japanese}`,
                        ko: `${ex.japanese} 발음 듣기`,
                        de: `${ex.japanese} anhören`,
                      })}
                      className="p-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-stone-900 dark:text-white flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
            <span>
              {t3(lang, {
                en: `Reading Discourse Links (${detail.linkedReadingRefs.length})`,
                ko: `독해 지문 연계 예 (${detail.linkedReadingRefs.length})`,
                de: `Verknüpfte Lesetextstellen (${detail.linkedReadingRefs.length})`,
              })}
            </span>
          </div>
          <div className="space-y-2">
            {detail.linkedReadingRefs.map((ref) => {
              const readingRaw = READINGS_BY_ID[ref.readingId];
              const block = readingRaw?.blocks.find((b) => b.id === ref.blockId);
              if (!readingRaw || !block) return null;
              const readingMeta = localizeReadingPassageMeta(readingRaw, lang);
              const isVerifiedReading = ref.verificationStatus === 'verified_occurrence';
              return (
                <div
                  key={`${ref.readingId}-${ref.blockId}`}
                  data-verification-status={ref.verificationStatus || 'contextual_related'}
                  className="p-3.5 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${
                          isVerifiedReading
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {isVerifiedReading
                          ? t3(lang, {
                              en: 'Pattern match',
                              ko: '형태 일치',
                              de: 'Musterübereinstimmung',
                            })
                          : t3(lang, {
                              en: 'Related Context',
                              ko: '관련 문맥',
                              de: 'Verwandter Kontext',
                            })}
                      </span>
                      <div className="text-xs font-bold text-stone-900 dark:text-white">
                        {readingRaw.level} · {readingMeta.title}
                      </div>
                    </div>
                    {onOpenUnitStory && (
                      <button
                        type="button"
                        onClick={() => onOpenUnitStory(readingRaw.id)}
                        className="text-[11px] font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline shrink-0 cursor-pointer"
                      >
                        {t3(lang, {
                          en: 'Open Reading →',
                          ko: '독해 열기 →',
                          de: 'Text öffnen →',
                        })}
                      </button>
                    )}
                  </div>
                  <div lang="ja" className="font-jp text-xs text-stone-800 dark:text-slate-200 line-clamp-2">
                    {block.japanese}
                  </div>
                  {renderDualText(
                    ref.discourseNoteEn,
                    ref.discourseNoteKo,
                    deOverlay?.discourseNoteDe,
                    'text-[11px] text-stone-600 dark:text-slate-400 leading-relaxed',
                    'text-[11px] text-indigo-900 dark:text-indigo-200 leading-relaxed mt-0.5'
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Guided Practice (Non-FSRS Practice Check) */}
      <div
        data-testid="target-guided-practice"
        className="p-4 sm:p-5 rounded-2xl bg-[#FCFBF7] dark:bg-slate-900/80 border border-[#DFD6C7] dark:border-slate-800 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900 dark:text-white">
            <HelpCircle className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
            <span>
              {t3(lang, {
                en: `Guided Practice (${detail.id})`,
                ko: `가이드 연습 (${detail.id})`,
                de: `Geführte Übung (${detail.id})`,
              })}
            </span>
          </div>
          <span className="text-[11px] text-stone-500 dark:text-slate-400">
            {t3(lang, {
              en: 'Immediate instructional feedback · Does not alter SRS schedule',
              ko: '즉시 학습 피드백 · SRS 복습 일정에 영향 없음',
              de: 'Direktes Lernfeedback · Beeinflusst den SRS-Zeitplan nicht',
            })}
          </span>
        </div>

        {targetProgress && <p className="text-xs text-stone-500 dark:text-slate-400">{detail.guidedPractice.filter(gp => targetProgress.guided[gp.id]).length}/{detail.guidedPractice.length} {t3(lang, {en:'guided items answered correctly (with or without hints)', ko:'유도 연습 정답 (힌트 사용 포함)', de:'Übungsaufgaben richtig beantwortet (auch mit Hinweisen)'})}</p>}
        {detail.guidedPractice.map((gp) => {
          const picked = selectedOptionByExercise[gp.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === gp.correctIndex;
          const hintVisible = Boolean(showHintByExercise[gp.id]);
          const koGuidedOptions =
            lang === 'ko' ? getGrammarTargetGuidedOptionsKo(gp.id) : undefined;
          const gpOptions =
            lang === 'de' && gp.id.endsWith('-gp-1') && deOverlay?.guidedPracticeDe?.optionsDe?.length === gp.options.length
              ? deOverlay.guidedPracticeDe.optionsDe
              : lang === 'ko' && koGuidedOptions?.length === gp.options.length
              ? koGuidedOptions
              : gp.options;

          return (
            <div key={gp.id} className="space-y-3">
              <div className="space-y-1">
                {renderDualText(
                  gp.promptEn,
                  gp.promptKo,
                  gp.promptDe || (gp.id.endsWith('-gp-1') ? deOverlay?.guidedPracticeDe?.promptDe : undefined),
                  'text-sm font-medium text-stone-900 dark:text-white',
                  'text-xs sm:text-sm text-indigo-950 dark:text-indigo-200'
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    hintsUsed.current.add(gp.id);
                    setShowHintByExercise((prev) => ({ ...prev, [gp.id]: !prev[gp.id] }));
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:border-[#C83E2B] cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>
                    {hintVisible
                      ? t3(lang, {
                          en: 'Hide Hint',
                          ko: '힌트 숨기기',
                          de: 'Hinweis ausblenden',
                        })
                      : t3(lang, {
                          en: 'Show Hint',
                          ko: '힌트 보기',
                          de: 'Hinweis anzeigen',
                        })}
                  </span>
                </button>
              </div>

              {hintVisible && (
                <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs space-y-1">
                  {renderDualText(
                    gp.hintEn,
                    gp.hintKo,
                    gp.hintDe || (gp.id.endsWith('-gp-1') ? deOverlay?.guidedPracticeDe?.hintDe : undefined),
                    'text-stone-800 dark:text-slate-200',
                    'text-indigo-900 dark:text-indigo-200'
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {permuteOptions(gpOptions, `gp-${detail.id}`, gp.id).map((opt) => {
                  const isSelected = picked === opt.logicalIndex;
                  const isRightOption = opt.logicalIndex === gp.correctIndex;
                  let btnStyle =
                    'bg-[#F6F1E6] dark:bg-slate-800/90 border-[#DFD6C7] dark:border-slate-700 text-stone-900 dark:text-slate-100 hover:border-[#C83E2B]';
                  if (isAnswered) {
                    if (isRightOption) {
                      btnStyle =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-200';
                    } else if (isSelected && !isRightOption) {
                      btnStyle =
                        'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-200';
                    } else {
                      btnStyle =
                        'bg-[#F6F1E6]/60 dark:bg-slate-900 border-[#E2D9C5] dark:border-slate-800 text-stone-500 dark:text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={opt.logicalIndex}
                      type="button"
                      data-testid={`gp-option-${opt.logicalIndex}`}
                      disabled={isAnswered}
                      onClick={() => {
                        if (answered.current.has(gp.id)) return;
                        answered.current.add(gp.id);
                        setSelectedOptionByExercise((prev) => ({ ...prev, [gp.id]: opt.logicalIndex }));
                        recordActivity(gp.id, 'grammar_target_guided', opt.logicalIndex === gp.correctIndex ? 'correct' : 'incorrect', hintsUsed.current.has(gp.id) || targetProgress?.guided[gp.id] !== undefined);
                      }}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-jp font-medium transition-colors cursor-pointer ${btnStyle}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  data-testid="gp-feedback"
                  className={`p-3.5 rounded-xl border text-sm space-y-2 ${
                    isCorrect
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                      : 'bg-rose-50/80 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-200'
                  }`}
                >
                  <div className="font-bold">
                    {isCorrect
                      ? t3(lang, {
                          en: 'Correct!',
                          ko: '정답입니다!',
                          de: 'Richtig!',
                        })
                      : t3(lang, {
                          en: 'Not quite — review the grammar cue:',
                          ko: '아쉽습니다 — 문법 단서를 다시 확인해 보세요:',
                          de: 'Nicht ganz — prüfe den Grammatikhinweis:',
                        })}
                  </div>
                  <AnswerComparison lang={lang} response={gpOptions[picked]} model={gpOptions[gp.correctIndex]}/>
                  {hintsUsed.current.has(gp.id)&&<p>{t3(lang,{en:'Hint used — assisted practice',ko:'힌트 사용 — 보조 연습',de:'Hinweis genutzt — unterstützte Übung'})}</p>}
                  {renderDualText(
                    gp.explanationEn,
                    gp.explanationKo,
                    gp.explanationDe || (gp.id.endsWith('-gp-1') ? deOverlay?.guidedPracticeDe?.explanationDe : undefined),
                    'leading-relaxed',
                    'leading-relaxed opacity-90'
                  )}
                  {!isCorrect&&<details className="r96-feedback-note"><summary>{t3(lang,{en:'Related common mistake',ko:'관련된 흔한 실수',de:'Verwandter häufiger Fehler'})}</summary><p lang="ja">{detail.commonMistake.incorrectJa} → {detail.commonMistake.correctedJa}</p>{renderDualText(detail.commonMistake.explanationEn,detail.commonMistake.explanationKo,deOverlay?.commonMistakeDe,'leading-relaxed','leading-relaxed')}</details>}
                </div>
              )}
            </div>
          );
        })}

        {targetClozeItems.length > 0 && (
          <div className="pt-3 border-t border-[#E6DEC8] dark:border-slate-800 space-y-3">
            <div className="text-xs font-bold text-stone-700 dark:text-slate-300">
              {t3(lang, {
                en: `Contextual Cloze Reinforcement (${detail.id})`,
                ko: `문맥 문법 빈칸 보강 연습 (${detail.id})`,
                de: `Kontext-Lückentext zur Vertiefung (${detail.id})`,
              })}
            </div>
            {targetClozeItems.map((cloze) => {
              const picked = selectedOptionByExercise[cloze.id];
              const answered = picked !== undefined;
              const isRight = picked === cloze.correctIndex;
              const clozeDe = getPracticeDeOverlay(cloze.id);
              return (
                <div
                  key={cloze.id}
                  data-testid="target-contextual-cloze"
                  className="p-3.5 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2.5"
                >
                  <div lang="ja" className="font-jp text-sm font-bold text-stone-900 dark:text-white">
                    {cloze.beforeBlank}
                    <span className="inline-block mx-1 px-2 py-0.5 rounded bg-amber-100/80 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 border border-amber-300/80 dark:border-amber-700/60">
                      ＿＿
                    </span>
                    {cloze.afterBlank}
                  </div>
                  <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                    {pickLang(
                      lang,
                      cloze.meaningEn,
                      cloze.meaningKo,
                      clozeDe?.translationDe,
                      'practice'
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {permuteOptions(cloze.options, `wb-cloze-${detail.id}`, cloze.id).map((opt) => {
                      const isSelected = picked === opt.logicalIndex;
                      const isRightOpt = opt.logicalIndex === cloze.correctIndex;
                      let cls =
                        'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700 text-stone-900 dark:text-slate-100 hover:border-[#C83E2B]';
                      if (answered) {
                        if (isRightOpt) {
                          cls =
                            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-200';
                        } else if (isSelected) {
                          cls =
                            'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={`${cloze.id}-${opt.logicalIndex}`}
                          type="button"
                          onClick={() =>
                            setSelectedOptionByExercise((prev) => ({
                              ...prev,
                              [cloze.id]: opt.logicalIndex,
                            }))
                          }
                          className={`text-left px-3 py-2 rounded-lg border text-xs font-jp font-medium cursor-pointer ${cls}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="text-sm text-stone-700 dark:text-slate-300 space-y-2">
                      <AnswerComparison lang={lang} japanese response={cloze.beforeBlank+cloze.options[picked]+cloze.afterBlank} model={cloze.beforeBlank+cloze.options[cloze.correctIndex]+cloze.afterBlank}/>
                      {getClozeFeedbackR96(cloze.id,lang)&&<FeedbackNote lang={lang} title={["Why this fits","이 답이 알맞은 이유","Warum diese Lösung passt"]}>{getClozeFeedbackR96(cloze.id,lang)}</FeedbackNote>}
                      <strong
                        className={
                          isRight
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }
                      >
                        {isRight
                          ? t3(lang, { en: 'Correct: ', ko: '정답: ', de: 'Richtig: ' })
                          : t3(lang, { en: 'Answer: ', ko: '정답 확인: ', de: 'Lösung: ' })}
                      </strong>
                      <span className="font-jp font-semibold">
                        {cloze.beforeBlank}
                        {cloze.options[cloze.correctIndex]}
                        {cloze.afterBlank}
                      </span>{' '}
                      —{' '}
                      <span lang={lang}>
                        {pickLang(
                          lang,
                          cloze.explanationEn,
                          cloze.explanationKo,
                          clozeDe?.explanationDe,
                          'practice'
                        )}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Independent Application Task (Unseen Scenario) */}
      <div
        data-testid="target-independent-application"
        className="p-4 sm:p-5 rounded-2xl bg-[#FCFBF7] dark:bg-slate-900/80 border border-[#DFD6C7] dark:border-slate-800 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900 dark:text-white">
            <PenLine className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
            <span>
              {t3(lang, {
                en: `Independent Application · Unseen Scenario (${detail.id})`,
                ko: `독립 응용 과제 · 새로운 상황 (${detail.id})`,
                de: `Freie Anwendung · Neues Szenario (${detail.id})`,
              })}
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-[11px] font-medium text-stone-700 dark:text-slate-300">
            {t3(lang, { en: 'Constraint: ', ko: '제약 조건: ', de: 'Vorgabe: ' })}
            {targetConstraintText}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-1.5 text-xs sm:text-sm">
          <div lang={lang} className="text-stone-600 dark:text-slate-400">
            <strong className="text-stone-900 dark:text-white">
              {t3(lang, { en: 'Scenario: ', ko: '상황: ', de: 'Szenario: ' })}
            </strong>
            {pickLang(
              lang,
              detail.independentApplication.scenarioEn,
              detail.independentApplication.scenarioKo,
              deOverlay?.independentApplicationDe?.scenarioDe
            )}
          </div>
          <div lang={lang} className="font-semibold text-stone-900 dark:text-white">
            {pickLang(
              lang,
              detail.independentApplication.taskPromptEn,
              detail.independentApplication.taskPromptKo,
              deOverlay?.independentApplicationDe?.taskPromptDe
            )}
          </div>
          {comparisonLang && (
            <div
              lang={comparisonLang}
              className="space-y-0.5 text-xs text-indigo-900 dark:text-indigo-200 pt-1"
            >
              <div>
                <strong>
                  {t3(comparisonLang, { en: 'Scenario: ', ko: '상황: ', de: 'Szenario: ' })}
                </strong>
                {pickLang(
                  comparisonLang,
                  detail.independentApplication.scenarioEn,
                  detail.independentApplication.scenarioKo,
                  deOverlay?.independentApplicationDe?.scenarioDe
                )}
              </div>
              <div className="font-semibold">
                {pickLang(
                  comparisonLang,
                  detail.independentApplication.taskPromptEn,
                  detail.independentApplication.taskPromptKo,
                  deOverlay?.independentApplicationDe?.taskPromptDe
                )}
              </div>
            </div>
          )}
        </div>

        <JapaneseTextarea
          aria-label={t3(lang, {
            en: `Draft your Japanese response for ${detail.id}`,
            ko: `${detail.id} 일본어 문장 직접 작성`,
            de: `Japanischen Satz für ${detail.id} verfassen`,
          })}
          rows={2}
          lang="ja"
          value={draftResponse}
          onValueChange={setDraftResponse}
          placeholder={t3(lang, {
            en: 'Write your own Japanese sentence applying this grammar target...',
            ko: '이 문법 목표를 적용해 직접 일본어 문장을 작성해 보세요...',
            de: 'Schreibe deinen eigenen japanischen Satz mit diesem Grammatikziel...',
          })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F1E6]/60 dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-700 text-sm font-jp text-stone-900 dark:text-white placeholder:text-stone-400"
        />

        {/* Self-check Rubric */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400">
            {t3(lang, {
              en: 'Self-Check Rubric',
              ko: '자가 점검 루브릭',
              de: 'Selbstbewertungs-Checkliste',
            })}
          </div>
          {rubricItems.map((crit, idx) => {
            const compareCrit = compareRubricItems?.[idx];
            const isChecked = Boolean(checkedRubric[idx]);
            return (
              <label
                key={idx}
                className="flex items-start gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() =>
                    setCheckedRubric((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                  className="mt-0.5 accent-[#C83E2B]"
                />
                <span>
                  <span lang={lang}>{crit}</span>
                  {compareCrit && compareCrit !== crit && comparisonLang && (
                    <span
                      lang={comparisonLang}
                      className="block text-indigo-800 dark:text-indigo-300"
                    >
                      {compareCrit}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>

        <button
          type="button"
          data-testid="toggle-model-answer"
          onClick={() => {
            if (!revealed.current) {
              revealed.current = true;
              setAttemptedBeforeReveal(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(draftResponse));
            }
            setShowModelAnswer(v => !v);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#C83E2B] hover:text-white text-stone-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
        >
          {showModelAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>
            {showModelAnswer
              ? t3(lang, {
                  en: 'Hide Model Answer & Variations',
                  ko: '모범 답안·변형 숨기기',
                  de: 'Musterlösung & Varianten ausblenden',
                })
              : t3(lang, {
                  en: 'Reveal Model Answer & Variations',
                  ko: '모범 답안·변형 보기',
                  de: 'Musterlösung & Varianten anzeigen',
                })}
          </span>
        </button>

        {onRecordPracticeActivity && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button type="button" disabled={Boolean(targetProgress?.applicationReviewed) || !attemptedBeforeReveal || !showModelAnswer || (lang === 'de' && !deOverlay?.independentApplicationDe?.rubricCriteriaDe?.length) || !rubricItems.length || !rubricItems.every((_, i) => checkedRubric[i])}
              onClick={() => {
                if (submitted.current) return;
                submitted.current = true;
                recordActivity(detail.independentApplication.id, 'grammar_target_application', 'self_assessed', true);
              }} className="px-3 py-2 rounded-lg border border-[#DFD6C7] bg-[#EFE9DC] text-stone-900 disabled:opacity-50">
              {t3(lang, {en: targetProgress?.applicationReviewed ? 'Self-review saved' : 'Save self-review', ko: targetProgress?.applicationReviewed ? '자가 점검 저장됨' : '자가 점검 저장', de: targetProgress?.applicationReviewed ? 'Selbstprüfung gespeichert' : 'Selbstprüfung speichern'})}
            </button>
            <span className="text-stone-500 dark:text-slate-400">{t3(lang, {en: 'Write before revealing, then compare and check the rubric. Not an automatic grade.', ko: '답안 공개 전에 작성한 뒤 비교하고 기준을 점검하세요. 자동 채점은 아닙니다.', de: 'Vor dem Aufdecken schreiben, dann vergleichen und Kriterien abhaken. Keine automatische Bewertung.'})}</span>
          </div>
        )}
        {showModelAnswer && (
          <div
            data-testid="model-answer-panel"
            className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div
                  lang="ja"
                  className="font-jp text-sm sm:text-base font-bold text-stone-900 dark:text-white"
                >
                  {detail.independentApplication.modelAnswerJa}
                </div>
                <div lang="ja" className="font-jp text-xs text-stone-500 dark:text-slate-400">
                  {detail.independentApplication.modelAnswerReading}
                </div>
                <div lang={lang} className="text-xs text-stone-700 dark:text-slate-300 mt-1">
                  {pickLang(
                    lang,
                    detail.independentApplication.modelAnswerEn,
                    detail.independentApplication.modelAnswerKo,
                    deOverlay?.independentApplicationDe?.modelAnswerDe
                  )}
                </div>
                {comparisonLang && (
                  <div
                    lang={comparisonLang}
                    className="text-xs text-indigo-900 dark:text-indigo-200 mt-0.5"
                  >
                    {pickLang(
                      comparisonLang,
                      detail.independentApplication.modelAnswerEn,
                      detail.independentApplication.modelAnswerKo,
                      deOverlay?.independentApplicationDe?.modelAnswerDe
                    )}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => onSpeak(detail.independentApplication.modelAnswerJa)}
                aria-label={t3(lang, {
                  en: 'Pronounce model answer',
                  ko: '모범 답안 발음 듣기',
                  de: 'Musterlösung anhören',
                })}
                className="p-2 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {detail.independentApplication.acceptableVariations.length > 0 && (
              <div className="pt-2 border-t border-emerald-200/80 dark:border-emerald-800/70">
                <div className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300 mb-1">
                  {t3(lang, {
                    en: 'Acceptable Variations:',
                    ko: '허용되는 변형 표현:',
                    de: 'Akzeptierte Varianten:',
                  })}
                </div>
                <ul className="space-y-1 text-xs font-jp text-stone-800 dark:text-slate-200">
                  {detail.independentApplication.acceptableVariations.map((v, i) => (
                    <li key={i} className="flex items-center justify-between gap-2">
                      <span>• {v}</span>
                      <button
                        type="button"
                        onClick={() => onSpeak(v)}
                        aria-label={t3(lang, {
                          en: `Pronounce variation ${i + 1}`,
                          ko: `변형 표현 ${i + 1} 발음 듣기`,
                          de: `Variante ${i + 1} anhören`,
                        })}
                        className="p-1 rounded text-stone-500 hover:text-[#C83E2B] cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
