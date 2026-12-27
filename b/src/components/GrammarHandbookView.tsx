import { isGrammarTargetPracticed, nextGrammarTarget } from '../utils/grammarTargetProgress';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Columns,
  Dumbbell,
  FileText,
  HelpCircle,
  Languages,
  MessageSquare,
  Play,
  RefreshCw,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import {
  EXTENDED_GRAMMAR_COMPARISONS,
  GRAMMAR_ACADEMY_LESSONS,
  GRAMMAR_BY_ID,
} from '../data/grammarCatalog';
import { localizeGrammarContrast } from '../data/grammarContrastsKoreanOverlay';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import {
  GRAMMAR_TARGET_DETAILS,
  GRAMMAR_TARGET_DETAILS_LIST,
  getGrammarTargetDetailsForUnit,
} from '../data/grammarTargetDetails';
import {
  GRAMMAR_TARGET_INVENTORY,
  GRAMMAR_TARGETS_BY_UNIT,
  GRAMMAR_TARGETS_BY_ID,
} from '../data/grammarTargetMap';
import { ALL_SENTENCES, SENTENCES_BY_UNIT, getSentenceTranslation } from '../data/sentences';
import {
  ALL_LEVELS,
  LevelId,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  ReviewGrade,
  SentenceItem,
  UiLanguage,
} from '../types/curriculum';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { playJapaneseChime, speakJapaneseSentence } from '../utils/audio';
import { CopyButton } from './CopyButton';
import {
  getLanguageBridgeName,
  isLanguageBridgeEnabled,
  t3,
} from '../utils/i18n';
import { getGrammarTargetDeOverlay } from '../utils/localePacks';
import {
  classifyCardState,
  getDueGrammarIds,
  getLocalDateString,
} from '../utils/srs';
import { ConjugationDojoPanel } from './ConjugationDojoPanel';
import { FuriganaText, HighlightedJapaneseText } from './FuriganaText';
import { GrammarTargetWorkbench } from './GrammarTargetWorkbench';
import { StudyLaunchConfig } from './StudyView';

interface GrammarHandbookViewProps {
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  appState: PersistedAppState;
  initialUnitId?: string;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onInspectUnitInLibrary: (unitId: string, level: LevelId) => void;
  onOpenUnitStory?: (unitId: string) => void;
  onUpdateGrammarCourse?: (level: LevelId) => void;
  onToggleKoreanBridge?: (enabled: boolean) => void;
  onToggleSaveGrammar?: (grammarId: string) => void;
  onGradeGrammar?: (grammarId: string, grade: ReviewGrade) => void;
  onRecordConjugationAttempt?: (correct: boolean) => void;
  onRecordMistake?: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
}

const QUICK_CONCEPT_FILTERS: Array<{
  label: string;
  labelKo: string;
  labelDe: string;
  query: string;
}> = [
  { label: 'All Concepts', labelKo: '전체 개념', labelDe: 'Alle Konzepte', query: '' },
  { label: 'は vs. が', labelKo: 'は vs. が', labelDe: 'は vs. が', query: 'は' },
  { label: 'に vs. で', labelKo: 'に vs. で', labelDe: 'に vs. で', query: 'に' },
  { label: 'て-Form', labelKo: 'て형', labelDe: 'て-Form', query: 'て' },
  { label: 'Conditionals', labelKo: '조건 표현', labelDe: 'Bedingungssätze', query: 'たら' },
  { label: 'Passive / Causative', labelKo: '수동 / 사역', labelDe: 'Passiv / Kausativ', query: '受身' },
  { label: 'Keigo (敬語)', labelKo: '경어 (敬語)', labelDe: 'Keigo (敬語)', query: '敬語' },
  { label: 'B2/C1 Formal', labelKo: 'B2/C1 문어', labelDe: 'B2/C1 Formell', query: 'ざる' },
];

export const GrammarHandbookView: React.FC<GrammarHandbookViewProps> = ({
  appState,
  onRecordPracticeActivity,
  initialUnitId,
  onStartStudy,
  onInspectUnitInLibrary,
  onOpenUnitStory,
  onUpdateGrammarCourse,
  onToggleKoreanBridge,
  onToggleSaveGrammar,
  onGradeGrammar,
  onRecordConjugationAttempt,
  onRecordMistake,
}) => {
  const { comparisonLang, version: packVersion } = useLocale();
  useLocalePack('grammar');
  useLocalePack('sentences');

  const lang: UiLanguage = appState.settings.uiLanguage || 'en';
  const bridgeName = getLanguageBridgeName(lang);
  const showLanguageBridge = isLanguageBridgeEnabled(appState.settings);

  const [activeTab, setActiveTab] = useState<'explorer' | 'comparisons' | 'conjugation' | 'review'>(
    'explorer'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const requestedLevel = GRAMMAR_ACADEMY_LESSONS.find(g=>g.level===new URLSearchParams(location.search).get('level'))?.level;
  const [levelFilter, setLevelFilter] = useState<'ALL' | LevelId>(requestedLevel??'ALL');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    if (initialUnitId) {
      const byUnit = GRAMMAR_ACADEMY_LESSONS.find(
        (g) => g.unitId === initialUnitId || g.id === initialUnitId
      );
      if (byUnit) return byUnit.id;
    }
    return GRAMMAR_ACADEMY_LESSONS.find(g=>g.level===requestedLevel)?.id??GRAMMAR_ACADEMY_LESSONS[0].id;
  });
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(()=>new URLSearchParams(location.search).get('entity'));
  const [expandedComparisonIds, setExpandedComparisonIds] = useState<Record<string, boolean>>({
    'wa-vs-ga': true,
    'kara-vs-node': true,
  });

  // Independent Grammar Review SRS state
  const [reviewRevealed, setReviewRevealed] = useState<boolean>(false);

  const activeGrammarCourse =
    appState.settings.academyFocus?.grammarCourse || appState.settings.selectedLevel;

  useEffect(() => {
    if (initialUnitId) {
      const matched = GRAMMAR_ACADEMY_LESSONS.find(
        (g) => g.unitId === initialUnitId || g.id === initialUnitId
      );
      if (matched) {
        setSelectedLessonId(matched.id);
        setLevelFilter('ALL');
        setActiveTab('explorer');
      } else {
        const prefix = initialUnitId.slice(0, 3);
        const levelMap: Record<string, LevelId> = {
          a11: 'A1.1',
          a12: 'A1.2',
          a21: 'A2.1',
          a22: 'A2.2',
          b11: 'B1.1',
          b12: 'B1.2',
          b21: 'B2.1',
          b22: 'B2.2',
          c11: 'C1.1',
          c12: 'C1.2',
        };
        const lvl = levelMap[prefix];
        if (lvl) {
          setLevelFilter(lvl);
          const firstInLevel = GRAMMAR_ACADEMY_LESSONS.find((g) => g.level === lvl);
          if (firstInLevel) setSelectedLessonId(firstInLevel.id);
          setActiveTab('explorer');
        }
      }
    }
  }, [initialUnitId]);

  const todayStr = getLocalDateString();
  const showFurigana = appState.settings.furiganaMode !== 'always_off';

  const handleSpeak = (text: string) => {
    speakJapaneseSentence(
      text,
      appState.settings.audioSpeed,
      undefined,
      undefined,
      undefined,
      appState.settings.preferredVoiceURI
    );
  };

  const pickExampleTranslation = (
    ex: { english: string; korean?: string; german?: string },
    targetLang: UiLanguage
  ): string => {
    if (targetLang === 'ko') return ex.korean || ex.english;
    if (targetLang === 'de') return ex.german || ex.english;
    return ex.english;
  };

  const localizedLessons = useMemo(
    () => GRAMMAR_ACADEMY_LESSONS.map((entry) => localizeGrammarLesson(entry, lang)),
    [lang, packVersion]
  );

  const dueGrammarIds = useMemo(
    () =>
      getDueGrammarIds(
        GRAMMAR_ACADEMY_LESSONS.map((g) => g.id),
        appState.grammarRecords || {},
        todayStr
      ),
    [appState.grammarRecords, todayStr]
  );

  // Build Grammar SRS queue: due items first, then unseen items from active grammarCourse
  const grammarReviewQueue = useMemo(() => {
    const dueLessons = dueGrammarIds
      .map((id) => GRAMMAR_BY_ID[id])
      .filter(Boolean)
      .map((entry) => localizeGrammarLesson(entry, lang));
    if (dueLessons.length > 0) return dueLessons;

    const records = appState.grammarRecords || {};
    const unseenInCourse = localizedLessons.filter(
      (g) => g.level === activeGrammarCourse && !records[g.id]
    );
    if (unseenInCourse.length > 0) return unseenInCourse;
    return localizedLessons.filter((g) => !records[g.id]).slice(0, 8);
  }, [dueGrammarIds, appState.grammarRecords, activeGrammarCourse, localizedLessons, lang]);

  const currentReviewLesson = grammarReviewQueue[0] || null;

  const filteredComparisons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXTENDED_GRAMMAR_COMPARISONS.filter((comp) => {
      if (levelFilter !== 'ALL' && comp.level !== levelFilter) return false;
      if (!q) return true;
      const loc = localizeGrammarContrast(comp, lang);
      const matchPrimary =
        comp.leftPattern.toLowerCase().includes(q) ||
        comp.rightPattern.toLowerCase().includes(q) ||
        loc.title.toLowerCase().includes(q) ||
        loc.summary.toLowerCase().includes(q) ||
        loc.leftRule.toLowerCase().includes(q) ||
        loc.rightRule.toLowerCase().includes(q) ||
        loc.languageContrast.toLowerCase().includes(q);
      if (matchPrimary) return true;
      if (comparisonLang) {
        const compLoc = localizeGrammarContrast(comp, comparisonLang);
        return (
          compLoc.title.toLowerCase().includes(q) ||
          compLoc.summary.toLowerCase().includes(q)
        );
      }
      return false;
    });
  }, [searchQuery, levelFilter, lang, comparisonLang, packVersion]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedLessons.filter((entry) => {
      if (levelFilter !== 'ALL' && entry.level !== levelFilter) return false;
      if (!q) return true;
      if (
        entry.title.toLowerCase().includes(q) ||
        entry.patternFormula.toLowerCase().includes(q) ||
        entry.formationRule.toLowerCase().includes(q) ||
        entry.coreExplanation.toLowerCase().includes(q) ||
        entry.keyTip.toLowerCase().includes(q) ||
        entry.koreanBridge.pattern.toLowerCase().includes(q)
      ) {
        return true;
      }
      const unitDetails = getGrammarTargetDetailsForUnit(entry.unitId);
      return unitDetails.some((t) => {
        const deOv = lang === 'de' || comparisonLang === 'de' ? getGrammarTargetDeOverlay(t.id) : undefined;
        if (
          t.id.toLowerCase().includes(q) ||
          t.canonicalForm.toLowerCase().includes(q)
        ) {
          return true;
        }
        if (lang === 'en' || comparisonLang === 'en') {
          if (
            t.refinedFocusLabel.toLowerCase().includes(q) ||
            t.meaningEn.toLowerCase().includes(q)
          ) {
            return true;
          }
        }
        if (lang === 'ko' || comparisonLang === 'ko') {
          if (
            t.meaningKo.toLowerCase().includes(q) ||
            t.koreanBridge.patternKo.toLowerCase().includes(q)
          ) {
            return true;
          }
        }
        if (lang === 'de' || comparisonLang === 'de') {
          if (
            (deOv?.focusDe || '').toLowerCase().includes(q) ||
            (deOv?.meaningDe || '').toLowerCase().includes(q) ||
            (deOv?.germanBridge.patternDe || '').toLowerCase().includes(q)
          ) {
            return true;
          }
        }
        return false;
      });
    });
  }, [searchQuery, levelFilter, localizedLessons, lang, comparisonLang, packVersion]);

  const matchingTargetResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return GRAMMAR_TARGET_DETAILS_LIST.filter((t) => {
      if (levelFilter !== 'ALL' && t.level !== levelFilter) return false;
      if (t.id.toLowerCase().includes(q) || t.canonicalForm.toLowerCase().includes(q)) {
        return true;
      }
      if (lang === 'en' || comparisonLang === 'en') {
        if (
          t.refinedFocusLabel.toLowerCase().includes(q) ||
          t.meaningEn.toLowerCase().includes(q)
        ) {
          return true;
        }
      }
      if (lang === 'ko' || comparisonLang === 'ko') {
        if (
          t.meaningKo.toLowerCase().includes(q) ||
          t.koreanBridge.patternKo.toLowerCase().includes(q)
        ) {
          return true;
        }
      }
      if (lang === 'de' || comparisonLang === 'de') {
        const deOv = getGrammarTargetDeOverlay(t.id);
        if (
          (deOv?.focusDe || '').toLowerCase().includes(q) ||
          (deOv?.meaningDe || '').toLowerCase().includes(q)
        ) {
          return true;
        }
      }
      return false;
    }).slice(0, 8);
  }, [searchQuery, levelFilter, lang, comparisonLang, packVersion]);

  const activeLesson = useMemo(() => {
    const inFiltered = filteredLessons.find((l) => l.id === selectedLessonId);
    if (inFiltered) return inFiltered;
    return filteredLessons[0] || localizedLessons[0];
  }, [filteredLessons, selectedLessonId, localizedLessons]);

  const activeUnitTargetDetails = useMemo(
    () => getGrammarTargetDetailsForUnit(activeLesson.unitId),
    [activeLesson.unitId]
  );

  const activeTargetDetail = useMemo(() => {
    if (selectedTargetId) {
      const match = activeUnitTargetDetails.find((t) => t.id === selectedTargetId);
      if (match) return match;
    }
    return activeUnitTargetDetails[0] || null;
  }, [activeUnitTargetDetails, selectedTargetId]);

  const expectation = (id: string) => GRAMMAR_TARGETS_BY_ID[id]?.expectation || 'P';
  const courseTargets = GRAMMAR_TARGET_DETAILS_LIST.filter(t => t.level === activeGrammarCourse);
  const practiced = (t: typeof GRAMMAR_TARGET_DETAILS_LIST[number]) => isGrammarTargetPracticed(t, expectation(t.id), appState.grammarTargetProgress);
  const practicedCount = courseTargets.filter(practiced).length;
  const recommended = nextGrammarTarget(courseTargets, GRAMMAR_TARGET_DETAILS, expectation, appState.grammarTargetProgress);

  const handleJumpToTarget = (targetId: string) => {
    const target = GRAMMAR_TARGET_DETAILS[targetId];
    if (!target) return;
    setActiveTab('explorer');
    setLevelFilter('ALL');
    setSearchQuery('');
    setSelectedLessonId(target.lessonId);
    setSelectedTargetId(target.id);
  };

  const relatedComparisonsForActiveUnit = useMemo(
    () =>
      EXTENDED_GRAMMAR_COMPARISONS.filter((c) =>
        (c.relatedUnitIds || []).includes(activeLesson.unitId)
      ),
    [activeLesson.unitId]
  );

  const getSentencesForComparison = (relatedUnitIds: string[]): SentenceItem[] => {
    const unitSet = new Set(relatedUnitIds);
    return ALL_SENTENCES.filter((s) => unitSet.has(s.unitId));
  };

  const activeUnitSentences = SENTENCES_BY_UNIT[activeLesson.unitId] || [];
  const activeUnitStudied = activeUnitSentences.filter((s) =>
    Boolean(appState.records[s.id])
  ).length;
  const activeUnitMastered = activeUnitSentences.filter(
    (s) => classifyCardState(appState.records[s.id], todayStr) === 'mastered'
  ).length;

  const isSavedGrammar = (appState.savedGrammarIds || []).includes(activeLesson.id);
  const grammarRecord = (appState.grammarRecords || {})[activeLesson.id];

  const handleGradeCurrentGrammar = (grade: ReviewGrade) => {
    if (!currentReviewLesson || !onGradeGrammar) return;
    playJapaneseChime(
      grade === 'again' ? 'again' : 'correct',
      appState.settings.soundEffectsEnabled
    );
    onGradeGrammar(currentReviewLesson.id, grade);
    setReviewRevealed(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 md:py-10 pb-24 md:pb-16">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#DFD6C7] dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
              {t3(lang, {
                en: '文法道場 · Grammar Academy (A1.1 – C1.2)',
                ko: '文法道場 · 문법 아카데미 (A1.1 – C1.2)',
                de: '文法道場 · Grammatik-Akademie (A1.1 – C1.2)',
              })}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t3(lang, {
                en: `${GRAMMAR_ACADEMY_LESSONS.length} Core Lessons · ${GRAMMAR_TARGET_INVENTORY.length} Targets (G001–G420) · ${EXTENDED_GRAMMAR_COMPARISONS.length} Contrasts · Grammar SRS`,
                ko: `핵심 레슨 ${GRAMMAR_ACADEMY_LESSONS.length}개 · 문법 항목 ${GRAMMAR_TARGET_INVENTORY.length}개 (G001–G420) · 대조 문법 ${EXTENDED_GRAMMAR_COMPARISONS.length}종 · 문법 SRS`,
                de: `${GRAMMAR_ACADEMY_LESSONS.length} Kernlektionen · ${GRAMMAR_TARGET_INVENTORY.length} Ziele (G001–G420) · ${EXTENDED_GRAMMAR_COMPARISONS.length} Vergleiche · Grammatik-SRS`,
              })}
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-white">
            {t3(lang, {
              en: 'Grammar Academy',
              ko: '문법 아카데미',
              de: 'Grammatik-Akademie',
            })}
          </h1>
          <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
            {t3(lang, {
              en: 'Master Japanese syntax systematically from A1 foundations to C1 discourse nuance, compare tricky grammar pairs, drill verb/adjective inflections, and review grammar with independent SRS.',
              ko: 'A1 기초 문형부터 C1 고급 담화 뉘앙스까지 일본어 문법을 체계적으로 익히고, 혼동되는 문법 쌍을 대조하며, 동사·형용사 활용과 독립 문법 SRS 복습을 훈련하세요.',
              de: 'Beherrsche japanische Grammatik systematisch von A1-Grundlagen bis zu C1-Diskursnuancen, vergleiche knifflige Musterpaare, trainiere Konjugationen und wiederhole mit eigenständigem Grammatik-SRS.',
            })}
          </p>
        </div>

        {/* Generalized Language Bridge Toggle & Grammar Course Focus */}
        <div className="flex flex-wrap items-center gap-2 self-start lg:self-end">
          {onToggleKoreanBridge && (
            <button
              type="button"
              onClick={() => onToggleKoreanBridge(!showLanguageBridge)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                showLanguageBridge
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200'
                  : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-900 text-stone-700 dark:text-slate-300'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>
                {bridgeName} {showLanguageBridge ? 'ON' : 'OFF'}
              </span>
            </button>
          )}

          {onUpdateGrammarCourse && (
            <select
              aria-label={t3(lang, {
                en: 'Active Grammar Academy course focus',
                ko: '활성 문법 아카데미 과정 선택',
                de: 'Aktiver Kursfokus der Grammatik-Akademie',
              })}
              value={activeGrammarCourse}
              onChange={(e) => {
                const lvl = e.target.value as LevelId;
                onUpdateGrammarCourse(lvl);
                setLevelFilter(lvl);
              }}
              className="bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 text-stone-900 dark:text-white text-xs font-semibold rounded-xl px-3 py-2 cursor-pointer"
            >
              {ALL_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {t3(lang, {
                    en: `Focus: ${lvl}`,
                    ko: `학습 과정: ${lvl}`,
                    de: `Fokus: ${lvl}`,
                  })}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* 4-Tab Academy Navigation */}
      <div
        role="tablist"
        aria-label={t3(lang, {
          en: 'Grammar Academy sections',
          ko: '문법 아카데미 섹션',
          de: 'Bereiche der Grammatik-Akademie',
        })}
        className="mt-5 inline-flex items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl gap-1 max-w-full overflow-x-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'explorer'}
          onClick={() => setActiveTab('explorer')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'explorer'
              ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
              : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>
            {t3(lang, {
              en: `Grammar Explorer (${filteredLessons.length})`,
              ko: `문법 탐색기 (${filteredLessons.length})`,
              de: `Grammatik-Explorer (${filteredLessons.length})`,
            })}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'comparisons'}
          onClick={() => setActiveTab('comparisons')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'comparisons'
              ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
              : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
          }`}
        >
          <Columns className="w-3.5 h-3.5" />
          <span>
            {t3(lang, {
              en: `Contrastive Grammar (${filteredComparisons.length})`,
              ko: `대조 문법 (${filteredComparisons.length})`,
              de: `Kontrastive Grammatik (${filteredComparisons.length})`,
            })}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'conjugation'}
          onClick={() => setActiveTab('conjugation')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'conjugation'
              ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
              : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
          }`}
        >
          <Dumbbell className="w-3.5 h-3.5" />
          <span>
            {t3(lang, {
              en: 'Conjugation Dojo',
              ko: '활용 도장',
              de: 'Konjugations-Dōjō',
            })}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'review'}
          onClick={() => {
            setActiveTab('review');
            setReviewRevealed(false);
          }}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'review'
              ? 'bg-[#C83E2B] text-white shadow-xs'
              : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>
            {t3(lang, {
              en: `Grammar Review SRS${dueGrammarIds.length > 0 ? ` (${dueGrammarIds.length} Due)` : ''}`,
              ko: `문법 SRS 복습${dueGrammarIds.length > 0 ? ` (${dueGrammarIds.length}건 예정)` : ''}`,
              de: `Grammatik-SRS${dueGrammarIds.length > 0 ? ` (${dueGrammarIds.length} fällig)` : ''}`,
            })}
          </span>
        </button>
      </div>

      {/* Shared Search & Course Filter Bar for Explorer & Comparisons */}
      {(activeTab === 'explorer' || activeTab === 'comparisons') && (
        <div className="mt-5 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label={t3(lang, {
                  en: 'Search grammar points, particles, or English meanings',
                  ko: '문법 항목, 조사 또는 한국어 대응 표현 검색',
                  de: 'Grammatikpunkte, Partikeln oder deutsche Bedeutungen suchen',
                })}
                placeholder={t3(lang, {
                  en: 'Search A1–C1 patterns (は, ので, たら, 尊敬語, ざるを得ない, English)...',
                  ko: 'A1–C1 문형 검색 (は, ので, たら, 尊敬語, ざるを得ない, 한국어 뜻)...',
                  de: 'A1–C1 Muster suchen (は, ので, たら, 尊敬語, ざるを得ない, Deutsch)...',
                })}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-white placeholder:text-stone-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label={t3(lang, {
                    en: 'Clear search query',
                    ko: '검색어 지우기',
                    de: 'Suche leeren',
                  })}
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setLevelFilter('ALL')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === 'ALL'
                    ? 'bg-[#C83E2B] text-white'
                    : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                }`}
              >
                {t3(lang, {
                  en: 'All (A1–C1)',
                  ko: '전체 (A1–C1)',
                  de: 'Alle (A1–C1)',
                })}
              </button>
              {ALL_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[#C83E2B] text-white'
                      : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-stone-500 dark:text-slate-400 mr-1 whitespace-nowrap shrink-0">
              {t3(lang, {
                en: 'Quick Filter:',
                ko: '빠른 필터:',
                de: 'Schnellfilter:',
              })}
            </span>
            {QUICK_CONCEPT_FILTERS.map((chip) => {
              const isActive = searchQuery === chip.query;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSearchQuery(chip.query)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#C83E2B] bg-[#C83E2B] text-white'
                      : 'border-[#DFD6C7] dark:border-slate-800 bg-[#F6F1E6] dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:border-stone-400'
                  }`}
                >
                  {t3(lang, { en: chip.label, ko: chip.labelKo, de: chip.labelDe })}
                </button>
              );
            })}
          </div>

          {activeTab === 'explorer' && matchingTargetResults.length > 0 && (
            <div
              data-testid="target-search-matches"
              className="pt-2.5 border-t border-[#E6DEC8] dark:border-slate-800 flex flex-wrap items-center gap-1.5 text-xs"
            >
              <span className="font-semibold text-stone-500 dark:text-slate-400 mr-1">
                {t3(lang, {
                  en: 'Direct Targets:',
                  ko: '직접 문법 항목:',
                  de: 'Direkte Ziele:',
                })}
              </span>
              {matchingTargetResults.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`search-target-hit-${t.id}`}
                  onClick={() => handleJumpToTarget(t.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-stone-800 dark:text-slate-200 cursor-pointer"
                >
                  <strong className="font-mono-tabular text-[#C83E2B] dark:text-rose-400">
                    {t.id}
                  </strong>
                  <span className="font-jp">{t.canonicalForm}</span>
                  <span className="text-[10px] opacity-70">({t.level})</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 1: GRAMMAR EXPLORER */}
      {activeTab === 'explorer' && (
        <section className="mt-6">
          <div className="mb-4 p-3 rounded-xl border border-[#DFD6C7] dark:border-slate-800 bg-[#FCFBF7] dark:bg-[#141923] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium">{activeGrammarCourse} · {practicedCount}/{courseTargets.length} {t3(lang, {en: 'targets practiced', ko: '항목 연습 완료', de: 'Ziele geübt'})}</span>
            {recommended && <button type="button" onClick={() => handleJumpToTarget(recommended.id)} className="px-3 py-2 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold">
              {t3(lang, {en: 'Continue', ko: '이어서 학습', de: 'Weiterlernen'})}: {recommended.id} · {recommended.canonicalForm}
            </button>}
          </div>
          {filteredLessons.length === 0 ? (
            <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: `No grammar lessons match “${searchQuery}”. Try clearing the search filter or switching courses.`,
                ko: `“${searchQuery}”에 일치하는 문법 레슨이 없습니다. 검색어를 지우거나 다른 과정을 선택해 보세요.`,
                de: `Keine Grammatiklektionen entsprechen „${searchQuery}“. Lösche den Suchfilter oder wähle einen anderen Kurs.`,
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Master List */}
              <div className="lg:col-span-4 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4">
                <div className="pb-3 mb-3 border-b border-[#E6DEC8] dark:border-slate-800">
                  <h2 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                    {t3(lang, {
                      en: `A1–C1 Grammar Index (${filteredLessons.length})`,
                      ko: `A1–C1 문법 색인 (${filteredLessons.length})`,
                      de: `A1–C1 Grammatik-Index (${filteredLessons.length})`,
                    })}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, {
                      en: `Select any grammar lesson for formation rules, ${bridgeName}, and linked sentences`,
                      ko: '문법 단원을 선택해 접속 규칙, 한국어 구조 비교, 연계 문장을 확인하세요',
                      de: `Wähle eine Grammatiklektion für Bildungsregeln, ${bridgeName} und verknüpfte Sätze`,
                    })}
                  </p>
                </div>

                <div className="space-y-1.5 max-h-[680px] overflow-y-auto pr-1">
                  {filteredLessons.map((lesson) => {
                    const isSelected = lesson.id === activeLesson.id;
                    const isReviewed = Boolean((appState.grammarRecords || {})[lesson.id]);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? 'bg-[#C83E2B] text-white'
                            : 'hover:bg-[#EFE9DC] dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200'
                        }`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`text-[11px] font-mono-tabular ${
                              isSelected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'
                            }`}
                          >
                            {t3(lang, {
                              en: `${lesson.level} · Unit ${String(lesson.unitNumber).padStart(2, '0')}`,
                              ko: `${lesson.level} · ${String(lesson.unitNumber).padStart(2, '0')}단원`,
                              de: `${lesson.level} · Einheit ${String(lesson.unitNumber).padStart(2, '0')}`,
                            })}
                          </div>
                          <div className="text-xs font-semibold truncate">{lesson.title}</div>
                        </div>
                        {isReviewed && (
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Detail Pane */}
              <div className="lg:col-span-8 space-y-5">
                <article className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E6DEC8] dark:border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                        <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
                          {t3(lang, {
                            en: `${activeLesson.level} · Unit ${String(activeLesson.unitNumber).padStart(2, '0')}`,
                            ko: `${activeLesson.level} · ${String(activeLesson.unitNumber).padStart(2, '0')}단원`,
                            de: `${activeLesson.level} · Einheit ${String(activeLesson.unitNumber).padStart(2, '0')}`,
                          })}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {t3(lang, {
                            en: `${activeUnitStudied}/${activeUnitSentences.length} sentences studied · ${activeUnitMastered} mastered`,
                            ko: `${activeUnitStudied}/${activeUnitSentences.length}문장 학습 · ${activeUnitMastered} 숙달`,
                            de: `${activeUnitStudied}/${activeUnitSentences.length} Sätze gelernt · ${activeUnitMastered} gemeistert`,
                          })}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 dark:text-white">
                        {activeLesson.title}
                      </h2>
                      <div className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                        {activeLesson.registerNote}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {onToggleSaveGrammar && (
                        <button
                          type="button"
                          onClick={() => onToggleSaveGrammar(activeLesson.id)}
                          className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                            isSavedGrammar
                              ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300'
                              : 'border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>
                            {isSavedGrammar
                              ? t3(lang, { en: 'Saved', ko: '저장됨', de: 'Gespeichert' })
                              : t3(lang, { en: 'Save', ko: '저장', de: 'Speichern' })}
                          </span>
                        </button>
                      )}
                      {onGradeGrammar && (
                        <button
                          type="button"
                          disabled={Boolean(grammarRecord)}
                          onClick={() => {
                            if (grammarRecord) return;
                            onGradeGrammar(activeLesson.id, 'good');
                            playJapaneseChime('correct', appState.settings.soundEffectsEnabled);
                          }}
                          className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl transition-colors ${
                            grammarRecord
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 cursor-default'
                              : 'bg-[#EFE9DC] dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-stone-800 dark:text-slate-200 cursor-pointer'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {grammarRecord
                              ? t3(lang, {
                                  en: `In SRS (${grammarRecord.intervalDays}d)`,
                                  ko: `SRS 복습 중 (${grammarRecord.intervalDays}일)`,
                                  de: `Im SRS (${grammarRecord.intervalDays}T)`,
                                })
                              : t3(lang, {
                                  en: 'Add to Grammar SRS',
                                  ko: '문법 SRS 추가',
                                  de: 'Zum Grammatik-SRS',
                                })}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onStartStudy({
                            mode: 'free_practice',
                            practiceFormat: 'flashcard',
                            level: activeLesson.level,
                            unitId: activeLesson.unitId,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>
                          {t3(lang, {
                            en: `Practice (${activeUnitSentences.length})`,
                            ko: `연습하기 (${activeUnitSentences.length})`,
                            de: `Üben (${activeUnitSentences.length})`,
                          })}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Formula & Formation Rule */}
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400 mb-1">
                        {t3(lang, {
                          en: 'Pattern Formula',
                          ko: '문형 공식',
                          de: 'Musterformel',
                        })}
                      </div>
                      <div className="text-sm font-semibold text-stone-900 dark:text-white">
                        <HighlightedJapaneseText text={activeLesson.patternFormula} />
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400 mb-1">
                        {t3(lang, {
                          en: 'Formation Rule',
                          ko: '접속 규칙',
                          de: 'Bildungsregel',
                        })}
                      </div>
                      <div lang={lang} className="text-xs sm:text-sm text-stone-800 dark:text-slate-200 leading-relaxed">
                        {activeLesson.formationRule}
                      </div>
                    </div>
                  </div>

                  {/* Explanation & Tip */}
                  <div className="mt-5 space-y-3">
                    <p lang={lang} className="text-sm text-stone-700 dark:text-slate-200 leading-relaxed">
                      {activeLesson.coreExplanation}
                    </p>
                    <div className="p-3.5 rounded-xl bg-amber-50/75 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/70 text-xs text-stone-700 dark:text-slate-200 leading-relaxed">
                      <strong className="text-amber-800 dark:text-amber-300">
                        {t3(lang, {
                          en: 'Key Usage Tip: ',
                          ko: '핵심 활용 팁: ',
                          de: 'Wichtiger Anwendungstipp: ',
                        })}
                      </strong>
                      <span lang={lang}>{activeLesson.keyTip}</span>
                    </div>
                  </div>

                  {/* Mapped G001-G420 Inventory Targets for This Unit (Interactive Workbench Selector) */}
                  {(() => {
                    const unitTargets = GRAMMAR_TARGETS_BY_UNIT[activeLesson.unitId] || [];
                    if (unitTargets.length === 0) return null;
                    return (
                      <div className="mt-4 space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="font-semibold text-stone-500 dark:text-slate-400 mr-1">
                            {t3(lang, {
                              en: 'Syllabus Targets (Select to inspect):',
                              ko: '커리큘럼 목표 항목 (선택하여 학습):',
                              de: 'Lehrplanziele (zum Prüfen wählen):',
                            })}
                          </span>
                          {unitTargets.map((t) => {
                            const isSelectedTarget = activeTargetDetail?.id === t.id;
                            return (
                              <button
                                key={t.id}
                                type="button"
                                data-testid={`syllabus-target-chip-${t.id}`}
                                aria-pressed={isSelectedTarget}
                                onClick={() => setSelectedTargetId(t.id)}
                                title={t3(lang, {
                                  en: `${t.id} · ${t.canonicalForm} (${t.expectation === 'P' ? 'Production' : 'Recognition'}${t.isSpec22Replacement ? ' · §22 Replacement' : ''})`,
                                  ko: `${t.id} · ${t.canonicalForm} (${t.expectation === 'P' ? '표현(산출)' : '이해(인지)'}${t.isSpec22Replacement ? ' · §22 대체 항목' : ''})`,
                                  de: `${t.id} · ${t.canonicalForm} (${t.expectation === 'P' ? 'Produktion' : 'Verständnis'}${t.isSpec22Replacement ? ' · §22 Ersatz' : ''})`,
                                })}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border font-mono-tabular transition-colors cursor-pointer ${
                                  isSelectedTarget
                                    ? 'bg-[#C83E2B] border-[#C83E2B] text-white shadow-xs'
                                    : 'bg-[#F6F1E6] dark:bg-slate-800 border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:border-[#C83E2B]'
                                }`}
                              >
                                <strong
                                  className={
                                    isSelectedTarget
                                      ? 'text-white'
                                      : 'text-[#C83E2B] dark:text-rose-400'
                                  }
                                >
                                  {t.id}
                                </strong>
                                <span className="font-sans">{t.canonicalForm}</span>
                                {GRAMMAR_TARGET_DETAILS[t.id] && practiced(GRAMMAR_TARGET_DETAILS[t.id]) && <CheckCircle2 className="w-3 h-3" aria-label={t3(lang, {en:'Practiced', ko:'연습 완료', de:'Geübt'})} />}
                                <span className="text-[10px] opacity-75">
                                  [
                                  {t.expectation === 'P'
                                    ? t3(lang, { en: 'Prod', ko: '표현', de: 'Prod' })
                                    : t3(lang, { en: 'Rec', ko: '이해', de: 'Verst' })}
                                  ]
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Per-Target Instructional Workbench (G001-G420) */}
                  {activeTargetDetail && (
                    <GrammarTargetWorkbench
                      key={activeTargetDetail.id}
                      detail={activeTargetDetail}
                      targetProgress={appState.grammarTargetProgress?.[activeTargetDetail.id]}
                      onRecordPracticeActivity={onRecordPracticeActivity}
                      showKoreanBridge={showLanguageBridge}
                      showFurigana={showFurigana}
                      translationLanguage={appState.settings.translationLanguage || 'en'}
                      uiLanguage={lang}
                      onSpeak={handleSpeak}
                      onJumpToTarget={handleJumpToTarget}
                      onOpenConjugationDojo={() => setActiveTab('conjugation')}
                      onOpenUnitStory={onOpenUnitStory}
                    />
                  )}

                  {/* Generalized Language Bridge (Isolated Strictly to Active Language) */}
                  {showLanguageBridge && activeLesson.koreanBridge?.comparison && (
                    <div
                      data-testid="lesson-language-bridge"
                      className="mt-4 p-4 rounded-xl bg-indigo-50/75 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Languages className="w-3.5 h-3.5" />
                          <span>{bridgeName}</span>
                        </span>
                        {lang === 'ko' && activeLesson.koreanBridge.tier && (
                          <span className="text-[10px] font-mono-tabular px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-200">
                            {activeLesson.koreanBridge.tier}
                          </span>
                        )}
                      </div>
                      <div lang={lang} className="text-sm font-bold text-indigo-950 dark:text-white">
                        {activeLesson.koreanBridge.pattern}
                      </div>
                      <p lang={lang} className="text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed">
                        {activeLesson.koreanBridge.comparison}
                      </p>
                      {activeLesson.koreanBridge.warning && (
                        <p lang={lang} className="text-xs text-rose-700 dark:text-rose-300 font-medium pt-0.5">
                          {t3(lang, {
                            en: `Watch-out: ${activeLesson.koreanBridge.warning}`,
                            ko: `주의: ${activeLesson.koreanBridge.warning}`,
                            de: `Achtung: ${activeLesson.koreanBridge.warning}`,
                          })}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Spiral Links */}
                  {activeLesson.spiralLinks && activeLesson.spiralLinks.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-stone-500 dark:text-slate-400">
                        {t3(lang, {
                          en: 'Spiral Connections:',
                          ko: '나선형 연계 문법:',
                          de: 'Spiralverknüpfungen:',
                        })}
                      </span>
                      {activeLesson.spiralLinks.map((linkId) => {
                        const rawTarget = GRAMMAR_BY_ID[linkId];
                        if (!rawTarget) return null;
                        const target = localizeGrammarLesson(rawTarget, lang);
                        return (
                          <button
                            key={linkId}
                            type="button"
                            onClick={() => {
                              setLevelFilter('ALL');
                              setSelectedLessonId(linkId);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 hover:border-[#C83E2B] text-xs font-medium cursor-pointer"
                          >
                            {target.level}: {target.title} →
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Core Examples */}
                  <div className="mt-6">
                    <div className="text-xs font-bold text-stone-900 dark:text-white mb-2.5">
                      {t3(lang, {
                        en: 'Core Pattern Examples',
                        ko: '핵심 문형 예문',
                        de: 'Kernbeispiele zum Muster',
                      })}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeLesson.examples.map((ex, idx) => {
                        const primaryTr = pickExampleTranslation(ex, lang);
                        const compareTr = comparisonLang
                          ? pickExampleTranslation(ex, comparisonLang)
                          : null;
                        return (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl bg-[#F6F1E6]/75 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-sm font-semibold text-stone-900 dark:text-white">
                                <HighlightedJapaneseText text={ex.japanese} />
                              </div>
                              <div className="mt-0.5 text-xs text-stone-500 dark:text-slate-400 font-jp">
                                {ex.reading}
                              </div>
                              <div
                                lang={lang}
                                className="mt-0.5 text-xs font-medium text-stone-700 dark:text-slate-200"
                              >
                                {primaryTr}
                              </div>
                              {compareTr && compareTr !== primaryTr && comparisonLang && (
                                <div
                                  lang={comparisonLang}
                                  className="mt-0.5 text-[11px] text-indigo-800 dark:text-indigo-300"
                                >
                                  {compareTr}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleSpeak(ex.japanese)}
                                aria-label={t3(lang, {
                                  en: `Pronounce ${ex.japanese}`,
                                  ko: `${ex.japanese} 발음 듣기`,
                                  de: `${ex.japanese} anhören`,
                                })}
                                className="p-2 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white transition-colors shrink-0 cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                              <CopyButton
                                text={ex.japanese}
                                size="xs"
                                ariaLabel={t3(lang, {
                                  en: `Copy ${ex.japanese}`,
                                  ko: `${ex.japanese} 복사`,
                                  de: `${ex.japanese} kopieren`,
                                })}
                                toastMessage={t3(lang, {
                                  en: 'Copied grammar example',
                                  ko: '문법 예문을 복사했습니다',
                                  de: 'Grammatikbeispiel kopiert',
                                })}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Related Contrastive Grammar */}
                  {relatedComparisonsForActiveUnit.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#E6DEC8] dark:border-slate-800">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-stone-900 dark:text-white">
                          {t3(lang, {
                            en: 'Related Contrastive Grammar',
                            ko: '관련 대조 문법',
                            de: 'Verwandte Grammatikvergleiche',
                          })}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTab('comparisons')}
                          className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
                        >
                          {t3(lang, {
                            en: `View All ${EXTENDED_GRAMMAR_COMPARISONS.length} Contrasts →`,
                            ko: `대조 문법 ${EXTENDED_GRAMMAR_COMPARISONS.length}개 모두 보기 →`,
                            de: `Alle ${EXTENDED_GRAMMAR_COMPARISONS.length} Vergleiche ansehen →`,
                          })}
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {relatedComparisonsForActiveUnit.map((comp) => {
                          const loc = localizeGrammarContrast(comp, lang);
                          return (
                            <div
                              key={comp.id}
                              className="p-4 rounded-xl bg-[#F6F1E6]/80 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800"
                            >
                              <div className="text-xs font-bold text-stone-900 dark:text-white">
                                {loc.title}
                              </div>
                              <p className="mt-0.5 text-xs text-stone-600 dark:text-slate-400">
                                {loc.summary}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Linked Unit Sentences & Story Jump */}
                  <div className="mt-6 pt-5 border-t border-[#E6DEC8] dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-xs font-bold text-stone-900 dark:text-white">
                        {t3(lang, {
                          en: `Linked Unit ${activeLesson.unitNumber} Sentences (${activeUnitSentences.length})`,
                          ko: `연결된 단원 ${activeLesson.unitNumber} 예문 (${activeUnitSentences.length})`,
                          de: `Verknüpfte Sätze aus Einheit ${activeLesson.unitNumber} (${activeUnitSentences.length})`,
                        })}
                      </h3>
                      <div className="flex items-center gap-3">
                        {onOpenUnitStory && (
                          <button
                            type="button"
                            onClick={() => onOpenUnitStory(activeLesson.unitId)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700 dark:text-slate-300 hover:text-[#C83E2B] cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>
                              {t3(lang, {
                                en: 'Reading Academy →',
                                ko: '읽기 아카데미 →',
                                de: 'Lese-Akademie →',
                              })}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            onInspectUnitInLibrary(activeLesson.unitId, activeLesson.level)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>
                            {t3(lang, {
                              en: 'Browse in Library →',
                              ko: '문장 서재에서 보기 →',
                              de: 'In der Bibliothek ansehen →',
                            })}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeUnitSentences.slice(0, 6).map((s) => {
                        const primaryTr = getSentenceTranslation(s, lang);
                        const compareTr = comparisonLang
                          ? getSentenceTranslation(s, comparisonLang)
                          : null;
                        return (
                          <div
                            key={s.id}
                            className="p-3 rounded-xl bg-[#F6F1E6]/75 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-3"
                          >
                            <div>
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
                              <div
                                lang={lang}
                                className="text-[11px] text-stone-600 dark:text-slate-300 mt-0.5"
                              >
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
                              onClick={() => handleSpeak(s.japanese)}
                              aria-label={t3(lang, {
                                en: `Pronounce ${s.japanese}`,
                                ko: `${s.japanese} 발음 듣기`,
                                de: `${s.japanese} anhören`,
                              })}
                              className="p-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white transition-colors shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: CONTRASTIVE GRAMMAR (40 COMPARISONS A1-C1) */}
      {activeTab === 'comparisons' && (
        <section className="mt-6">
          <div className="mb-4">
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
              {t3(lang, {
                en: `Contrastive Grammar Reference (${filteredComparisons.length})`,
                ko: `대조 문법 레퍼런스 (${filteredComparisons.length})`,
                de: `Kontrastive Grammatikreferenz (${filteredComparisons.length})`,
              })}
            </h2>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: 'Side-by-side contrasts spanning A1 particles through C1 formal literary nuances.',
                ko: 'A1 핵심 조사부터 C1 격식·문어 뉘앙스까지 헷갈리기 쉬운 표현을 나란히 비교합니다.',
                de: 'Direkte Gegenüberstellungen von A1-Partikeln bis zu formellen C1-Schriftstil-Nuancen.',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredComparisons.map((comp) => {
              const loc = localizeGrammarContrast(comp, lang);
              const associatedSentences = getSentencesForComparison(comp.relatedUnitIds);
              const isExpanded = Boolean(expandedComparisonIds[comp.id]);
              return (
                <article
                  key={comp.id}
                  className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                      <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                        {t3(lang, {
                          en: `${comp.level} Contrast`,
                          ko: `${comp.level} 대조`,
                          de: `${comp.level} Vergleich`,
                        })}
                      </span>
                      <span className="font-mono-tabular">
                        {t3(lang, {
                          en: `${associatedSentences.length} sentences linked`,
                          ko: `연결 예문 ${associatedSentences.length}개`,
                          de: `${associatedSentences.length} verknüpfte Sätze`,
                        })}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-stone-900 dark:text-white">
                      {loc.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                      {loc.summary}
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-bold text-[#C83E2B] dark:text-rose-400 font-jp">
                            {loc.leftPattern}
                          </div>
                          <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                            {loc.leftRule}
                          </p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-xs font-semibold text-stone-900 dark:text-white">
                              <HighlightedJapaneseText text={comp.leftExample.jp} />
                            </div>
                            <div lang={lang} className="text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                              {loc.leftExampleTranslation}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(comp.leftExample.jp)}
                            aria-label={t3(lang, {
                              en: `Pronounce ${comp.leftExample.jp}`,
                              ko: `${comp.leftExample.jp} 발음 듣기`,
                              de: `${comp.leftExample.jp} anhören`,
                            })}
                            className="p-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-bold text-stone-900 dark:text-white font-jp">
                            {loc.rightPattern}
                          </div>
                          <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                            {loc.rightRule}
                          </p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-xs font-semibold text-stone-900 dark:text-white">
                              <HighlightedJapaneseText text={comp.rightExample.jp} />
                            </div>
                            <div lang={lang} className="text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                              {loc.rightExampleTranslation}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(comp.rightExample.jp)}
                            aria-label={t3(lang, {
                              en: `Pronounce ${comp.rightExample.jp}`,
                              ko: `${comp.rightExample.jp} 발음 듣기`,
                              de: `${comp.rightExample.jp} anhören`,
                            })}
                            className="p-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {showLanguageBridge && loc.languageContrast && (
                      <div
                        lang={lang}
                        className="mt-3 p-3 rounded-xl bg-indigo-50/75 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-950 dark:text-indigo-200"
                      >
                        <strong>{bridgeName}:</strong> {loc.languageContrast}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E6DEC8] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {associatedSentences.length > 0 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              onStartStudy({
                                mode: 'free_practice',
                                practiceFormat: 'flashcard',
                                customSet: associatedSentences,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg cursor-pointer"
                          >
                            <Play className="w-3 h-3" />
                            <span>
                              {t3(lang, {
                                en: `Practice (${associatedSentences.length})`,
                                ko: `연습하기 (${associatedSentences.length})`,
                                de: `Üben (${associatedSentences.length})`,
                              })}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onStartStudy({
                                mode: 'free_practice',
                                practiceFormat: 'particle_cloze',
                                customSet: associatedSentences,
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                          >
                            <HelpCircle className="w-3 h-3" />
                            <span>
                              {t3(lang, { en: 'Drill', ko: '조사 드릴', de: 'Partikel-Übung' })}
                            </span>
                          </button>
                        </>
                      )}
                    </div>

                    {associatedSentences.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedComparisonIds((prev) => ({
                            ...prev,
                            [comp.id]: !prev[comp.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
                      >
                        <span>
                          {isExpanded
                            ? t3(lang, { en: 'Hide', ko: '접기', de: 'Ausblenden' })
                            : t3(lang, { en: 'Preview', ko: '예문 미리보기', de: 'Vorschau' })}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {isExpanded && associatedSentences.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#E6DEC8] dark:border-slate-800 space-y-2">
                      {associatedSentences.slice(0, 3).map((s) => (
                        <div
                          key={s.id}
                          className="p-2.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div>
                            <div
                              lang="ja"
                              className="font-jp text-xs font-semibold text-stone-900 dark:text-white"
                            >
                              <FuriganaText
                                segments={s.segments}
                                showFurigana={showFurigana}
                                highlightParticles={true}
                              />
                            </div>
                            <div lang={lang} className="text-[11px] text-stone-500 dark:text-slate-400">
                              {getSentenceTranslation(s, lang)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(s.japanese)}
                            aria-label={t3(lang, {
                              en: `Pronounce ${s.japanese}`,
                              ko: `${s.japanese} 발음 듣기`,
                              de: `${s.japanese} anhören`,
                            })}
                            className="p-1.5 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: CONJUGATION DOJO */}
      {activeTab === 'conjugation' && (
        <ConjugationDojoPanel
          appState={appState}
          showKoreanBridge={showLanguageBridge}
          onRecordAttempt={(correct) => onRecordConjugationAttempt?.(correct)}
          onRecordMistake={(m) => onRecordMistake?.(m)}
        />
      )}

      {/* TAB 4: INDEPENDENT GRAMMAR SRS REVIEW */}
      {activeTab === 'review' && (
        <section className="mt-6 max-w-3xl mx-auto">
          <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
              <div>
                <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
                  {t3(lang, {
                    en: '独立文法復習 · Independent Grammar Spaced Repetition',
                    ko: '独立文法復習 · 독립 문법 간격 반복',
                    de: '独立文法復習 · Eigenständiges Grammatik-SRS',
                  })}
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white">
                  {dueGrammarIds.length > 0
                    ? t3(lang, {
                        en: `${dueGrammarIds.length} Grammar Targets Due Today`,
                        ko: `오늘 복습할 문법 항목 ${dueGrammarIds.length}개`,
                        de: `${dueGrammarIds.length} Grammatikziele heute fällig`,
                      })
                    : t3(lang, {
                        en: `Introduce New ${activeGrammarCourse} Grammar Targets`,
                        ko: `새 ${activeGrammarCourse} 문법 항목 시작`,
                        de: `Neue ${activeGrammarCourse}-Grammatikziele einführen`,
                      })}
                </h2>
              </div>
              <div className="text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: `${Object.keys(appState.grammarRecords || {}).length} / ${GRAMMAR_ACADEMY_LESSONS.length} in SRS`,
                  ko: `SRS 등록 ${Object.keys(appState.grammarRecords || {}).length} / ${GRAMMAR_ACADEMY_LESSONS.length}`,
                  de: `${Object.keys(appState.grammarRecords || {}).length} / ${GRAMMAR_ACADEMY_LESSONS.length} im SRS`,
                })}
              </div>
            </div>

            {!currentReviewLesson ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: 'All Grammar Academy Targets Reviewed!',
                    ko: '모든 문법 아카데미 복습을 마쳤습니다!',
                    de: 'Alle Grammatikziele wiederholt!',
                  })}
                </div>
                <p className="text-sm text-stone-600 dark:text-slate-400">
                  {t3(lang, {
                    en: 'Come back tomorrow for your next SM-2 grammar review interval, or drill inflections in the Conjugation Dojo.',
                    ko: '내일 다음 SM-2 문법 복습 주기에 다시 돌아오거나, 활용 도장에서 동사·형용사 활용을 연습해 보세요.',
                    de: 'Komm morgen für dein nächstes Grammatik-Intervall zurück oder trainiere Beugungen im Konjugations-Dōjō.',
                  })}
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="p-6 rounded-2xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 text-center space-y-3">
                  <div className="text-xs font-mono-tabular font-semibold text-[#C83E2B] dark:text-rose-400">
                    {currentReviewLesson.level} ·{' '}
                    {t3(lang, {
                      en: `Unit ${currentReviewLesson.unitNumber}`,
                      ko: `단원 ${currentReviewLesson.unitNumber}`,
                      de: `Einheit ${currentReviewLesson.unitNumber}`,
                    })}
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white">
                    <HighlightedJapaneseText text={currentReviewLesson.patternFormula} />
                  </div>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {t3(lang, {
                      en: 'Recall the formation rule, usage meaning, and an example sentence before revealing.',
                      ko: '정답을 확인하기 전에 접속 규칙, 쓰임의 의미, 그리고 예문을 스스로 떠올려 보세요.',
                      de: 'Rufe Bildungsregel, Bedeutung und einen Beispielsatz vor dem Aufdecken ins Gedächtnis.',
                    })}
                  </p>
                </div>

                {!reviewRevealed ? (
                  <button
                    type="button"
                    onClick={() => setReviewRevealed(true)}
                    className="w-full py-3.5 bg-[#C83E2B] hover:bg-[#B03221] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {t3(lang, {
                      en: 'Reveal Formation Rule & Examples',
                      ko: '접속 규칙 및 예문 보기',
                      de: 'Bildungsregel & Beispiele anzeigen',
                    })}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-[#FCFBF7] dark:bg-slate-900/70 border border-[#DFD6C7] dark:border-slate-800 space-y-3">
                      <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                        {currentReviewLesson.title}
                      </h3>
                      <p lang={lang} className="text-xs sm:text-sm text-stone-700 dark:text-slate-200 leading-relaxed">
                        <strong>
                          {t3(lang, {
                            en: 'Formation:',
                            ko: '접속 규칙:',
                            de: 'Bildung:',
                          })}
                        </strong>{' '}
                        {currentReviewLesson.formationRule}
                      </p>
                      <p lang={lang} className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
                        {currentReviewLesson.coreExplanation}
                      </p>
                      {showLanguageBridge && currentReviewLesson.koreanBridge?.comparison && (
                        <div
                          lang={lang}
                          className="p-3 rounded-lg bg-indigo-50/75 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-950 dark:text-indigo-200"
                        >
                          <strong>{bridgeName}:</strong> {currentReviewLesson.koreanBridge.pattern} —{' '}
                          {currentReviewLesson.koreanBridge.comparison}
                        </div>
                      )}
                      {currentReviewLesson.examples[0] && (
                        <div className="p-3 rounded-lg bg-[#F6F1E6] dark:bg-slate-800 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold text-stone-900 dark:text-white">
                              <HighlightedJapaneseText
                                text={currentReviewLesson.examples[0].japanese}
                              />
                            </div>
                            <div lang={lang} className="text-xs text-stone-600 dark:text-slate-300">
                              {pickExampleTranslation(currentReviewLesson.examples[0], lang)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(currentReviewLesson.examples[0].japanese)}
                            aria-label={t3(lang, {
                              en: 'Hear example sentence',
                              ko: '예문 발음 듣기',
                              de: 'Beispielsatz anhören',
                            })}
                            className="p-2 rounded-lg bg-[#FCFBF7] dark:bg-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(
                        [
                          {
                            grade: 'again',
                            label: t3(lang, { en: 'Again', ko: '다시', de: 'Nochmal' }),
                            sub: t3(lang, { en: 'Today', ko: '오늘', de: 'Heute' }),
                            cls: 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200',
                          },
                          {
                            grade: 'hard',
                            label: t3(lang, { en: 'Hard', ko: '어려움', de: 'Schwer' }),
                            sub: t3(lang, { en: '1d', ko: '1일', de: '1T' }),
                            cls: 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200',
                          },
                          {
                            grade: 'good',
                            label: t3(lang, { en: 'Good', ko: '좋음', de: 'Gut' }),
                            sub: t3(lang, { en: '2d+', ko: '2일+', de: '2T+' }),
                            cls: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200',
                          },
                          {
                            grade: 'easy',
                            label: t3(lang, { en: 'Easy', ko: '쉬움', de: 'Leicht' }),
                            sub: t3(lang, { en: '5d+', ko: '5일+', de: '5T+' }),
                            cls: 'bg-sky-50 dark:bg-sky-950/60 border-sky-300 dark:border-sky-800 text-sky-800 dark:text-sky-200',
                          },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.grade}
                          type="button"
                          onClick={() => handleGradeCurrentGrammar(btn.grade)}
                          className={`p-3 rounded-xl border text-center transition-colors cursor-pointer hover:opacity-90 ${btn.cls}`}
                        >
                          <div className="text-sm font-bold">{btn.label}</div>
                          <div className="text-[11px] opacity-80">{btn.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
