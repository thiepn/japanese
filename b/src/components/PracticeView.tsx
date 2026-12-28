import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Dumbbell,
  Ear,
  FileText,
  Headphones,
  Keyboard,
  Languages,
  MessageSquare,
  Mic,
  Play,
  Puzzle,
  RefreshCw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { localizeRegister } from '../data/bilingualGlossary';
import { UNIT_DIALOGUES, localizeDialogue } from '../data/dialogues';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  MORPHOLOGICAL_TRANSFORMATION_BANK,
  PRAGMATIC_TRANSFORMATION_BANK,
  SENTENCE_VARIATION_BANK,
} from '../data/supplementaryPractice';
import { ALL_SENTENCES, getSentenceTranslation } from '../data/sentences';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import {
  ALL_LEVELS,
  AcademyFocusState,
  AssessmentAttemptRecord,
  DialogueTurnHistoryEntry,
  EvaluationOutcome,
  LearnerSettings,
  LevelId,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  PracticeFormat,
} from '../types/curriculum';
import {
  GRAMMAR_ERROR_CORRECTION_BANK,
  MixedSessionItem,
  buildContrastiveGrammarDrills,
  buildMixedRetrievalSession,
  buildSentenceMeaningMcq,
  evaluateJapaneseDictation,
  evaluatePracticeByObjective,
  reconstructMixedSessionFromIds,
} from '../utils/activePractice';
import { cancelSpeech, playJapaneseChime, speakJapaneseSentence } from '../utils/audio';
import { EvaluationResult, evaluateJapaneseResponse, isSafeToSubmitOnEnter } from '../utils/evaluation';
import { isLanguageBridgeEnabled, t3 } from '../utils/i18n';
import { buildStableAttemptId } from '../utils/interactionSafety';
import { generateParticleCloze, localizeClozeExplanation } from '../utils/linguistics';
import {
  getInteractiveDialogueDeOverlay,
  getMissingTranslationNotice,
  getPracticeDeOverlay,
} from '../utils/localePacks';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import { JapaneseInput, JapaneseTextarea } from './JapaneseInput';
import { createAttemptSeed, permuteOptions } from '../utils/optionPermutation';
import {
  LocalRecordingController,
  isMicrophoneRecordingSupported,
  startLocalMicRecording,
} from '../utils/recorder';
import { AssessmentsView, AssessTab } from './AssessmentsView';
import { ConjugationDojoPanel } from './ConjugationDojoPanel';
import { getOutcomeBadgeStyle, getOutcomeLabel } from './ProficiencyAssessmentsTab';
import { StudyLaunchConfig } from './StudyView';

import { SentenceForge } from './SentenceForge';
import { SpeakingStudio } from './SpeakingStudio';
import { RegisterStudio } from './RegisterStudio';
import { PragmaticsStudio } from './PragmaticsStudio';
import { ShadowingStudio } from './ShadowingStudio';
import { TransferJourneyStudio } from './TransferJourneyStudio';
import { CheckpointStudio } from './CheckpointStudio';
import { ListenRespondStudio } from './ListenRespondStudio';

export type PracticeHubTab = 'sentences' | 'grammar' | 'listening' | 'application' | 'mixed' | 'forge' | 'speaking' | 'register' | 'listenrespond' | 'transfer' | 'journey' | 'checkpoint';

interface PracticeViewProps {
  appState: PersistedAppState;
  initialTab?: PracticeHubTab;
  initialAssessmentTab?: AssessTab;
  initialAssessmentUnitId?: string;
  initialLevel?: LevelId;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  onRecordConjugationAttempt: (correct: boolean) => void;
  onRecordMistake: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
  onCompleteInteractiveDialogue?: (scenarioId: string) => void;
  onRecordDialogueTurn?: (entry: DialogueTurnHistoryEntry) => void;
  onCompleteLegacyDialogue: (unitId: string) => void;
  onSaveAssessmentAttempt: (
    attempt: AssessmentAttemptRecord,
    newlyExposedIds: string[]
  ) => void;
  onApplyAcademyFocus: (partial: Partial<AcademyFocusState>) => void;
  onSaveCheckpoint?: (cp: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (checkpointId: string) => void;
  onUpdateSettings?: (partial: Partial<LearnerSettings>) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  appState,
  initialTab = 'sentences',
  initialAssessmentTab,
  initialAssessmentUnitId,
  initialLevel,
  onStartStudy,
  onRecordPracticeActivity,
  onRecordConjugationAttempt,
  onRecordMistake,
  onCompleteInteractiveDialogue,
  onRecordDialogueTurn,
  onCompleteLegacyDialogue,
  onSaveAssessmentAttempt,
  onApplyAcademyFocus,
  onSaveCheckpoint,
  onClearCheckpoint,
  onUpdateSettings,
}) => {
  const { lang, packRevision } = useLocale();
  useLocalePack('practice');
  useLocalePack('sentences');
  useLocalePack('grammar');

  const savedMixedCp = appState.sessionCheckpoints?.['active-mixed'] as
    | ResumableSessionCheckpoint
    | undefined;
  const savedDialogueCp = appState.sessionCheckpoints?.['active-dialogue'] as
    | ResumableSessionCheckpoint
    | undefined;
  const savedGrammarCp = appState.sessionCheckpoints?.['active-grammar'] as
    | ResumableSessionCheckpoint
    | undefined;

  const [targetedPractice]=useState(()=>{
    const p=new URLSearchParams(location.search),id=p.get('focusSentence'),format=p.get('format');
    const sentence=id?ALL_SENTENCES.find(s=>s.id===id):undefined;
    return sentence&&(format==='typed_recall'||format==='dictation')?{sentence,format}:undefined;
  });
  const [activeTab, setActiveTab] = useState<PracticeHubTab>(
    initialAssessmentUnitId ? 'mixed' : initialTab
  );
  const [scopeLevel, setScopeLevel] = useState<LevelId>(
    targetedPractice?.sentence.level || initialLevel || (ALL_LEVELS.find(l=>l===new URLSearchParams(location.search).get('level'))) ||
      appState.settings.academyFocus?.sentenceCourse ||
      appState.settings.selectedLevel ||
      'A1.1'
  );
  const [grammarShowAllLevels, setGrammarShowAllLevels] = useState(false);

  // Grammar Studio sub-mode (expanded for Bunshō 3.1: 440 Cloze, 439 Transformations, 233 Variations)
  const [grammarTool, setGrammarTool] = useState<
    | 'conjugation'
    | 'contrasts'
    | 'error_correction'
    | 'grammar_cloze'
    | 'transformations'
    | 'variations'
  >(savedGrammarCp?.grammarTool || 'error_correction');
  const [contrastIdx, setContrastIdx] = useState(
    savedGrammarCp?.grammarTool === 'contrasts' && typeof savedGrammarCp.currentIndex === 'number'
      ? savedGrammarCp.currentIndex
      : 0
  );
  const [contrastPicked, setContrastPicked] = useState<number | null>(
    savedGrammarCp?.grammarTool === 'contrasts' &&
      typeof savedGrammarCp.grammarSelectedOptionIndex === 'number'
      ? savedGrammarCp.grammarSelectedOptionIndex
      : null
  );
  const [contrastSeed, setContrastSeed] = useState(() => createAttemptSeed('contrast'));

  const [errIdx, setErrIdx] = useState(
    savedGrammarCp?.grammarTool === 'error_correction' && typeof savedGrammarCp.currentIndex === 'number'
      ? savedGrammarCp.currentIndex
      : 0
  );
  const [errInput, setErrInput] = useState(
    savedGrammarCp?.grammarTool === 'error_correction' && savedGrammarCp.draftInput
      ? savedGrammarCp.draftInput
      : ''
  );
  const [errResult, setErrResult] = useState<ReturnType<typeof evaluateJapaneseResponse> | null>(
    savedGrammarCp?.grammarTool === 'error_correction' && savedGrammarCp.grammarEval
      ? {
          outcome: savedGrammarCp.grammarEval.outcome,
          feedback: savedGrammarCp.grammarEval.feedback,
          normalizedInput: savedGrammarCp.grammarEval.normalizedInput || '',
        }
      : null
  );

  const [clozeIdx, setClozeIdx] = useState(
    savedGrammarCp?.grammarTool === 'grammar_cloze' && typeof savedGrammarCp.currentIndex === 'number'
      ? savedGrammarCp.currentIndex
      : 0
  );
  const [clozePicked, setClozePicked] = useState<number | null>(
    savedGrammarCp?.grammarTool === 'grammar_cloze' &&
      typeof savedGrammarCp.grammarSelectedOptionIndex === 'number'
      ? savedGrammarCp.grammarSelectedOptionIndex
      : null
  );
  const [clozeSeed, setClozeSeed] = useState(() => createAttemptSeed('gcloze'));
  const [clozeQuery, setClozeQuery] = useState('');

  const [transformFilter, setTransformFilter] = useState<'all' | 'authored' | 'morphological'>(
    savedGrammarCp?.transformFilter || 'all'
  );
  const [transformIdx, setTransformIdx] = useState(
    savedGrammarCp?.grammarTool === 'transformations' && typeof savedGrammarCp.currentIndex === 'number'
      ? savedGrammarCp.currentIndex
      : 0
  );
  const [transformInput, setTransformInput] = useState(
    savedGrammarCp?.grammarTool === 'transformations' && savedGrammarCp.draftInput
      ? savedGrammarCp.draftInput
      : ''
  );
  const [transformResult, setTransformResult] = useState<EvaluationResult | null>(
    savedGrammarCp?.grammarTool === 'transformations' && savedGrammarCp.grammarEval
      ? {
          outcome: savedGrammarCp.grammarEval.outcome,
          feedback: savedGrammarCp.grammarEval.feedback,
          normalizedInput: savedGrammarCp.grammarEval.normalizedInput || '',
        }
      : null
  );

  const [variationIdx, setVariationIdx] = useState(
    savedGrammarCp?.grammarTool === 'variations' && typeof savedGrammarCp.currentIndex === 'number'
      ? savedGrammarCp.currentIndex
      : 0
  );
  const [variationInput, setVariationInput] = useState(
    savedGrammarCp?.grammarTool === 'variations' && savedGrammarCp.draftInput
      ? savedGrammarCp.draftInput
      : ''
  );
  const [variationRevealed, setVariationRevealed] = useState(
    savedGrammarCp?.grammarTool === 'variations' && Boolean(savedGrammarCp.grammarRevealed)
  );

  // Application (100 Interactive Dialogues + 20 Preserved A1 Dialogues + Speaking Rehearsal)
  const [dialogueMode, setDialogueMode] = useState<'interactive' | 'a1_classics'>('interactive');
  const [dialogueLevelFilter, setDialogueLevelFilter] = useState<'ALL' | LevelId>(
    savedDialogueCp?.level || 'ALL'
  );
  const [dialogueSearch, setDialogueSearch] = useState('');
  const newJourneyRoute = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('journeys') === '1';
  const [guidedOnly, setGuidedOnly] = useState(!savedDialogueCp && newJourneyRoute);
  const [scenarioSeed, setScenarioSeed] = useState(savedDialogueCp?.sessionId || savedDialogueCp?.dialogueId || createAttemptSeed('dialogue'));
  const [scenarioStarted, setScenarioStarted] = useState(Boolean(savedDialogueCp) || newJourneyRoute);
  const advancingDialogue = useRef('');
  const [showDialogueTranslations, setShowDialogueTranslations] = useState(savedDialogueCp?.dialogueShowTranslations !== false);
  const [dialogueTranslationUsed, setDialogueTranslationUsed] = useState(savedDialogueCp?.dialogueTranslationUsed ?? (savedDialogueCp?.dialogueShowTranslations !== false));
  const [produceAssisted, setProduceAssisted] = useState(Boolean(savedDialogueCp?.dialogueAssisted ?? savedDialogueCp?.dialogueModelRevealed));
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    savedDialogueCp?.dialogueId &&
      INTERACTIVE_DIALOGUE_SCENARIOS.some((s) => s.id === savedDialogueCp.dialogueId)
      ? savedDialogueCp.dialogueId
      : (typeof window!=='undefined'?INTERACTIVE_DIALOGUE_SCENARIOS.find(sc=>sc.id===new URLSearchParams(location.search).get('dialogue'))?.id:undefined) || (newJourneyRoute ? INTERACTIVE_DIALOGUE_SCENARIOS.find(sc=>sc.id.startsWith('r79-dialogue-'))?.id : undefined) || INTERACTIVE_DIALOGUE_SCENARIOS[0].id
  );
  const [scenarioTurnIdx, setScenarioTurnIdx] = useState(savedDialogueCp?.dialogueStepIndex || 0);
  const [scenarioPickedOpt, setScenarioPickedOpt] = useState<string | null>(
    savedDialogueCp?.dialogueSelectedBranchId || null
  );
  const [produceInput, setProduceInput] = useState(savedDialogueCp?.draftInput || '');
  const [produceSubmitted, setProduceSubmitted] = useState(
    Boolean(savedDialogueCp?.dialogueSubmitted)
  );
  const [produceSpokenDone, setProduceSpokenDone] = useState(Boolean(savedDialogueCp?.dialogueSpokenDone));
  const [produceModelRevealed, setProduceModelRevealed] = useState(
    Boolean(savedDialogueCp?.dialogueModelRevealed)
  );
  const [produceEval, setProduceEval] = useState<EvaluationResult | null>(
    savedDialogueCp?.dialogueEval
      ? {
          outcome: savedDialogueCp.dialogueEval.outcome,
          feedback:
            lang === 'ko'
              ? savedDialogueCp.dialogueEval.messageKo
              : lang === 'de'
                ? savedDialogueCp.dialogueEval.messageDe || savedDialogueCp.dialogueEval.messageEn
                : savedDialogueCp.dialogueEval.messageEn,
          normalizedInput: savedDialogueCp.draftInput || '',
        }
      : null
  );
  const [scenarioLog, setScenarioLog] = useState<
    Array<{
      partner: string;
      reply?: string;
      learnerResponse: string;
      modelAnswer?: string;
      modelRevealed?: boolean;
      outcome: string;
    }>
  >(savedDialogueCp?.dialogueLog || []);
  const [speakingRubric, setSpeakingRubric] = useState<Record<number, boolean>>({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordedSec, setRecordedSec] = useState(0);
  const [recorderErr, setRecorderErr] = useState<string | null>(null);
  const recorderRef = useRef<LocalRecordingController | null>(null);

  const [selectedA1DialogueId, setSelectedA1DialogueId] = useState(UNIT_DIALOGUES[0].unitId);

  // History-Aware Mixed Retrieval Session Runner with Exact-Order Checkpoint Continuity
  const [mixedSubView, setMixedSubView] = useState<'mixed_runner' | 'assessments'>(
    initialAssessmentUnitId || initialAssessmentTab ? 'assessments' : 'mixed_runner'
  );
  const [mixedSessionSize, setMixedSessionSize] = useState<number>(
    savedMixedCp?.mixedSessionSize && [6, 8, 10, 12].includes(savedMixedCp.mixedSessionSize)
      ? savedMixedCp.mixedSessionSize
      : appState.settings.preferredMixedSessionSize || 8
  );
  const [mixedSeed, setMixedSeed] = useState(
    () => savedMixedCp?.mixedSeed || createAttemptSeed('mixed')
  );
  const recentMixedIdsRef = useRef<string[]>([]);
  const [mixedItems, setMixedItems] = useState<MixedSessionItem[]>(() => {
    if (savedMixedCp?.mixedItemIds && savedMixedCp.mixedItemIds.length > 0) {
      const reconstructed = reconstructMixedSessionFromIds(savedMixedCp.mixedItemIds);
      if (reconstructed.length > 0) {
        return reconstructed;
      }
    }
    return buildMixedRetrievalSession({
      level: scopeLevel,
      sessionSize: appState.settings.preferredMixedSessionSize || 8,
      practiceHistory: appState.practiceHistory,
      mistakes: appState.mistakes,
      records: appState.records,
      grammarRecords: appState.grammarRecords,
      sessionSeed: 'initial-mixed',
    });
  });
  const [mixedIndex, setMixedIndex] = useState(savedMixedCp?.currentIndex || 0);
  const [mixedInput, setMixedInput] = useState(savedMixedCp?.draftInput || '');
  const [mixedOptionPicked, setMixedOptionPicked] = useState<number | null>(
    typeof savedMixedCp?.mixedOptionPicked === 'number' ? savedMixedCp.mixedOptionPicked : null
  );
  const [mixedChecked, setMixedChecked] = useState<{
    outcome: EvaluationOutcome;
    feedback: string;
    expected: string;
  } | null>(savedMixedCp?.mixedChecked || null);
  const [mixedScore, setMixedScore] = useState(
    savedMixedCp?.mixedScore || { correct: 0, completed: 0 }
  );

  // React Activity reconnects effects after a reference visit; only actual new
  // launch props may reset the inner tab or runner.
  const previousTabRequest=useRef<PracticeHubTab|undefined>(initialTab);
  useEffect(() => {
    if(previousTabRequest.current===initialTab)return;
    previousTabRequest.current=initialTab;
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const previousAssessmentRequest=useRef<string|null>(null);
  useEffect(() => {
    const request=JSON.stringify([initialAssessmentUnitId,initialAssessmentTab,initialTab]);
    if(previousAssessmentRequest.current===request)return;
    previousAssessmentRequest.current=request;
    if (initialAssessmentUnitId || initialAssessmentTab) {
      setActiveTab('mixed');
      setMixedSubView('assessments');
    } else if (initialTab === 'mixed') {
      setMixedSubView('mixed_runner');
    }
  }, [initialAssessmentUnitId, initialAssessmentTab, initialTab]);

  useEffect(() => {
    cancelSpeech();
  }, [activeTab, grammarTool, selectedScenarioId]);

  const recordedUrlRef = useRef<string | null>(null);
  useEffect(() => {
    recordedUrlRef.current = recordedUrl;
  }, [recordedUrl]);

  useEffect(() => {
    return () => {
      cancelSpeech();
      recorderRef.current?.stop();
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
        recordedUrlRef.current = null;
      }
    };
  }, []);

  const scopedSentences = useMemo(
    () => ALL_SENTENCES.filter((s) => s.level === scopeLevel),
    [scopeLevel]
  );

  const contrastiveDrills = useMemo(
    () => buildContrastiveGrammarDrills('ALL', lang),
    [lang, packRevision]
  );
  // Honest empty-filter semantics: never silently substitute unrelated levels when empty
  const scopedErrors = useMemo(() => {
    if (grammarShowAllLevels) return GRAMMAR_ERROR_CORRECTION_BANK;
    return GRAMMAR_ERROR_CORRECTION_BANK.filter((e) => e.level === scopeLevel);
  }, [scopeLevel, grammarShowAllLevels]);

  const scopedGrammarCloze = useMemo(() => {
    const q = clozeQuery.trim().toLowerCase();
    return CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter((c) => {
      if (q) {
        const deOverlay = getPracticeDeOverlay(c.id);
        return (
          c.targetId.toLowerCase().includes(q) ||
          c.level.toLowerCase().includes(q) ||
          c.beforeBlank.includes(q) ||
          c.afterBlank.includes(q) ||
          c.meaningEn.toLowerCase().includes(q) ||
          c.meaningKo.toLowerCase().includes(q) ||
          (deOverlay?.translationDe?.toLowerCase().includes(q) ?? false) ||
          (deOverlay?.promptDe?.toLowerCase().includes(q) ?? false)
        );
      }
      return grammarShowAllLevels || c.level === scopeLevel;
    });
  }, [scopeLevel, clozeQuery, grammarShowAllLevels, packRevision]);

  const scopedTransformations = useMemo(() => {
    const sourcePool =
      transformFilter === 'authored'
        ? PRAGMATIC_TRANSFORMATION_BANK
        : transformFilter === 'morphological'
          ? MORPHOLOGICAL_TRANSFORMATION_BANK
          : ALL_SENTENCE_TRANSFORMATIONS;
    if (grammarShowAllLevels) return sourcePool;
    return sourcePool.filter((t) => t.level === scopeLevel);
  }, [scopeLevel, transformFilter, grammarShowAllLevels]);

  const scopedVariations = useMemo(() => {
    if (grammarShowAllLevels) return SENTENCE_VARIATION_BANK;
    return SENTENCE_VARIATION_BANK.filter((v) => v.level === scopeLevel);
  }, [scopeLevel, grammarShowAllLevels]);

  const filteredScenarios = useMemo(() => {
    const q = dialogueSearch.trim().toLowerCase();
    return [...INTERACTIVE_DIALOGUE_SCENARIOS].sort((a,b)=>Number(b.id.startsWith('r79-dialogue-'))-Number(a.id.startsWith('r79-dialogue-'))).filter((sc) => {
      if (guidedOnly && !sc.id.startsWith('r79-dialogue-')) return false;
      if (dialogueLevelFilter !== 'ALL' && sc.level !== dialogueLevelFilter) return false;
      if (q) {
        const deOverlay = getInteractiveDialogueDeOverlay(sc.id);
        return (
          sc.titleJa.toLowerCase().includes(q) ||
          sc.titleEn.toLowerCase().includes(q) ||
          sc.titleKo.toLowerCase().includes(q) ||
          sc.settingEn.toLowerCase().includes(q) ||
          sc.settingKo.toLowerCase().includes(q) ||
          (deOverlay?.titleDe?.toLowerCase().includes(q) ?? false) ||
          (deOverlay?.settingDe?.toLowerCase().includes(q) ?? false) ||
          sc.level.toLowerCase().includes(q) ||
          sc.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [dialogueLevelFilter, dialogueSearch, packRevision, guidedOnly]);

  const activeContrast = contrastiveDrills[contrastIdx % contrastiveDrills.length];
  const activeError =
    scopedErrors.length > 0 ? scopedErrors[errIdx % scopedErrors.length] : undefined;
  const activeCloze =
    scopedGrammarCloze.length > 0
      ? scopedGrammarCloze[clozeIdx % scopedGrammarCloze.length]
      : undefined;
  const activeTransform =
    scopedTransformations.length > 0
      ? scopedTransformations[transformIdx % scopedTransformations.length]
      : undefined;
  const activeVariation =
    scopedVariations.length > 0
      ? scopedVariations[variationIdx % scopedVariations.length]
      : undefined;

  const activeScenario = useMemo(
    () =>
      INTERACTIVE_DIALOGUE_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
      INTERACTIVE_DIALOGUE_SCENARIOS[0],
    [selectedScenarioId]
  );
  const activeTurn = activeScenario.turns[scenarioTurnIdx];

  // Persist standalone Grammar Practice checkpoint for seamless continuity (including item-0 selections & evaluations)
  useEffect(() => {
    if (activeTab !== 'grammar') return;
    const currentIdx =
      grammarTool === 'error_correction'
        ? errIdx
        : grammarTool === 'grammar_cloze'
          ? clozeIdx
          : grammarTool === 'transformations'
            ? transformIdx
            : grammarTool === 'variations'
              ? variationIdx
              : grammarTool === 'contrasts'
                ? contrastIdx
                : 0;
    const currentDraft =
      grammarTool === 'error_correction'
        ? errInput
        : grammarTool === 'transformations'
          ? transformInput
          : grammarTool === 'variations'
            ? variationInput
            : '';
    const currentSelectedOpt =
      grammarTool === 'grammar_cloze'
        ? clozePicked
        : grammarTool === 'contrasts'
          ? contrastPicked
          : null;
    const currentEval =
      grammarTool === 'error_correction'
        ? errResult
        : grammarTool === 'transformations'
          ? transformResult
          : null;
    const currentRevealed = grammarTool === 'variations' ? variationRevealed : false;

    if (
      currentIdx > 0 ||
      currentDraft.trim().length > 0 ||
      currentSelectedOpt !== null ||
      Boolean(currentEval) ||
      currentRevealed
    ) {
      onSaveCheckpoint?.({
        id: 'active-grammar',
        kind: 'grammar_practice',
        updatedAt: new Date().toISOString(),
        titleEn: `${scopeLevel} Grammar Practice (${grammarTool.replace('_', ' ')})`,
        titleKo: `${scopeLevel} 문법 응용 연습`,
        titleDe: `${scopeLevel} Grammatikübung`,
        level: scopeLevel,
        grammarTool,
        currentIndex: currentIdx,
        draftInput: currentDraft || undefined,
        grammarSelectedOptionIndex: currentSelectedOpt,
        grammarRevealed: currentRevealed || undefined,
        grammarEval: currentEval
          ? {
              outcome: currentEval.outcome,
              feedback: currentEval.feedback,
              normalizedInput: currentEval.normalizedInput,
            }
          : undefined,
        transformFilter: grammarTool === 'transformations' ? transformFilter : undefined,
        responseLanguage: lang,
      });
    }
  }, [
    activeTab,
    scopeLevel,
    grammarTool,
    errIdx,
    errInput,
    errResult,
    clozeIdx,
    clozePicked,
    transformIdx,
    transformInput,
    transformResult,
    transformFilter,
    variationIdx,
    variationInput,
    variationRevealed,
    contrastIdx,
    contrastPicked,
    lang,
    onSaveCheckpoint,
  ]);

  // Persist Mixed Retrieval checkpoint from session start for exact-order resume across reload
  useEffect(() => {
    if (activeTab !== 'mixed' || mixedSubView !== 'mixed_runner' || mixedItems.length === 0) return;
    if (mixedIndex >= mixedItems.length) {
      onClearCheckpoint?.('active-mixed');
      return;
    }
    onSaveCheckpoint?.({
      id: 'active-mixed',
      kind: 'mixed',
      updatedAt: new Date().toISOString(),
      titleEn: `${scopeLevel} Mixed Retrieval (${mixedIndex + 1}/${mixedItems.length})`,
      titleKo: `${scopeLevel} 통합 인출 세션 (${mixedIndex + 1}/${mixedItems.length})`,
      titleDe: `${scopeLevel} Gemischtes Training (${mixedIndex + 1}/${mixedItems.length})`,
      level: scopeLevel,
      currentIndex: mixedIndex,
      completedCount: mixedScore.completed,
      draftInput: mixedInput || undefined,
      mixedItemIds: mixedItems.map((i) => i.id),
      mixedSessionSize,
      mixedSeed,
      mixedScore,
      mixedOptionPicked: mixedOptionPicked ?? undefined,
      mixedChecked: mixedChecked || undefined,
      responseLanguage: lang,
    });
  }, [
    activeTab,
    mixedSubView,
    mixedItems,
    mixedIndex,
    mixedScore,
    mixedInput,
    mixedOptionPicked,
    mixedChecked,
    mixedSessionSize,
    mixedSeed,
    scopeLevel,
    lang,
    onSaveCheckpoint,
    onClearCheckpoint,
  ]);

  // Persist Interactive Dialogue checkpoint whenever learner interacts (including evaluated feedback on turn 0)
  useEffect(() => {
    if (activeTab !== 'application' || dialogueMode !== 'interactive') return;
    if (scenarioTurnIdx >= activeScenario.turns.length) {
      onClearCheckpoint?.('active-dialogue');
      return;
    }
    if (
      scenarioStarted || scenarioTurnIdx > 0 ||
      produceInput.trim().length > 0 ||
      produceModelRevealed ||
      scenarioPickedOpt !== null ||
      produceSubmitted ||
      Boolean(produceEval)
    ) {
      const scenarioTitleDe =
        getInteractiveDialogueDeOverlay(activeScenario.id)?.titleDe ||
        `${activeScenario.level} Dialog`;
      onSaveCheckpoint?.({
        id: 'active-dialogue',
        kind: 'dialogue',
        updatedAt: new Date().toISOString(),
        titleEn: `${activeScenario.level} Dialogue: ${activeScenario.titleEn}`,
        titleKo: `${activeScenario.level} 대화: ${activeScenario.titleKo}`,
        titleDe: `${activeScenario.level} Dialog: ${scenarioTitleDe}`,
        level: activeScenario.level,
        dialogueId: activeScenario.id,
        sessionId: scenarioSeed,
        dialogueAssisted: produceAssisted,
        dialogueSpokenDone: produceSpokenDone,
        dialogueShowTranslations: showDialogueTranslations,
        dialogueTranslationUsed,
        dialogueStepIndex: scenarioTurnIdx,
        draftInput: produceInput || undefined,
        dialogueModelRevealed: produceModelRevealed || undefined,
        dialogueSelectedBranchId: scenarioPickedOpt || undefined,
        dialogueSubmitted: produceSubmitted || undefined,
        dialogueEval: produceEval
          ? {
              outcome: produceEval.outcome,
              messageEn: produceEval.feedback,
              messageKo: produceEval.feedback,
              messageDe: produceEval.feedback,
            }
          : undefined,
        dialogueLog: scenarioLog.length > 0 ? scenarioLog : undefined,
        responseLanguage: lang,
      });
    }
  }, [
    activeTab,
    dialogueMode,
    activeScenario.id,
    activeScenario.level,
    activeScenario.titleEn,
    activeScenario.titleKo,
    activeScenario.turns.length,
    scenarioTurnIdx,
    scenarioSeed, scenarioStarted, produceAssisted, produceSpokenDone, showDialogueTranslations, dialogueTranslationUsed,
    produceInput,
    produceModelRevealed,
    scenarioPickedOpt,
    produceSubmitted,
    produceEval,
    scenarioLog,
    lang,
    onSaveCheckpoint,
    onClearCheckpoint,
  ]);

  const launchSentenceFormat = (format: PracticeFormat) => {
    onStartStudy({
      mode: 'free_practice',
      practiceFormat: format,
      level: scopeLevel,
      customSet: scopedSentences.slice(0, 20),
    });
  };

  const handleToggleMic = async () => {
    setRecorderErr(null);
    if (isRecording) {
      recorderRef.current?.stop();
      recorderRef.current = null;
      setIsRecording(false);
      return;
    }
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }
    const ctrl = await startLocalMicRecording(
      (url, sec) => {
        setRecordedUrl(url);
        setRecordedSec(sec);
        setIsRecording(false);
      },
      (msg) => {
        setRecorderErr(msg);
        setIsRecording(false);
      },
      lang
    );
    if (ctrl) {
      recorderRef.current = ctrl;
      setIsRecording(true);
    }
  };

  const handleStartFreshMixed = (lvl: LevelId = scopeLevel, size: number = mixedSessionSize) => {
    const prevIds = mixedItems.map((item) => item.id);
    recentMixedIdsRef.current = Array.from(new Set([...prevIds, ...recentMixedIdsRef.current])).slice(
      0,
      36
    );
    const nextSeed = createAttemptSeed(`mixed-${lvl}-${size}`);
    setMixedSeed(nextSeed);
    setMixedSessionSize(size);
    if (size === 6 || size === 8 || size === 10 || size === 12) {
      onUpdateSettings?.({ preferredMixedSessionSize: size });
    }
    setMixedItems(
      buildMixedRetrievalSession({
        level: lvl,
        sessionSize: size,
        sessionSeed: nextSeed,
        recentItemIds: recentMixedIdsRef.current,
        practiceHistory: appState.practiceHistory,
        mistakes: appState.mistakes,
        records: appState.records,
        grammarRecords: appState.grammarRecords,
      })
    );
    setMixedIndex(0);
    setMixedInput('');
    setMixedOptionPicked(null);
    setMixedChecked(null);
    setMixedScore({ correct: 0, completed: 0 });
    onClearCheckpoint?.('active-mixed');
  };

  const currentMixedRaw = mixedItems[mixedIndex];

  const currentMixed = useMemo(() => {
    if (!currentMixedRaw) return null;
    if (currentMixedRaw.kind === 'typed_recall' && currentMixedRaw.sentence) {
      const s = currentMixedRaw.sentence;
      const tr = getSentenceTranslation(s, lang);
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: t3(
          lang,
          `Type in Japanese: "${tr}"`,
          `일본어로 입력해 보세요: "${tr}"`,
          `Auf Japanisch eingeben: „${tr}“`
        ),
        audioJa: undefined as string | undefined,
        options: undefined as string[] | undefined,
        correctOptionIndex: undefined as number | undefined,
        expectedJa: s.japanese,
        expectedKana: s.readingKana,
        explanation: `${s.japanese} (${s.readingKana}) — ${tr}`,
      };
    }
    if (currentMixedRaw.kind === 'dictation' && currentMixedRaw.sentence) {
      const s = currentMixedRaw.sentence;
      const tr = getSentenceTranslation(s, lang);
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: t3(
          lang,
          'Listen to the Japanese audio and transcribe what you hear (no transcript shown).',
          '일본어 음성을 듣고 들리는 대로 받아쓰세요 (원문 비공개).',
          'Höre das japanische Audio und schreibe auf, was du hörst (ohne Transkript).'
        ),
        audioJa: s.japanese,
        options: undefined,
        correctOptionIndex: undefined,
        expectedJa: s.japanese,
        expectedKana: s.readingKana,
        explanation: `${s.japanese} (${s.readingKana}) — ${tr}`,
      };
    }
    if (currentMixedRaw.kind === 'listening_comprehension' && currentMixedRaw.sentence) {
      const s = currentMixedRaw.sentence;
      const tr = getSentenceTranslation(s, lang);
      const mcq = buildSentenceMeaningMcq(s, ALL_SENTENCES, mixedSeed, lang);
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: t3(
          lang,
          'Listen carefully and choose the matching meaning.',
          '음성을 잘 듣고 알맞은 뜻을 고르세요.',
          'Höre genau zu und wähle die passende Bedeutung.'
        ),
        audioJa: s.japanese,
        options: mcq.logicalOptions,
        correctOptionIndex: mcq.correctLogicalIndex,
        expectedJa: s.japanese,
        expectedKana: s.readingKana,
        explanation: `${s.japanese} — ${tr}`,
      };
    }
    if (currentMixedRaw.kind === 'particle_cloze' && currentMixedRaw.sentence) {
      const s = currentMixedRaw.sentence;
      const tr = getSentenceTranslation(s, lang);
      const cloze = generateParticleCloze(s);
      const before = cloze.beforeSegments.map((seg) => seg.text).join('');
      const after = cloze.afterSegments.map((seg) => seg.text).join('');
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: t3(
          lang,
          `Choose the right particle: ${before} [ ___ ] ${after} (${tr})`,
          `알맞은 조사를 고르세요: ${before} [ ___ ] ${after} (${tr})`,
          `Wähle die passende Partikel: ${before} [ ___ ] ${after} (${tr})`
        ),
        audioJa: undefined,
        options: cloze.options,
        correctOptionIndex: Math.max(0, cloze.options.indexOf(cloze.targetParticle)),
        expectedJa: cloze.targetParticle,
        expectedKana: cloze.targetParticle,
        explanation: `${s.japanese} — ${localizeClozeExplanation(cloze, lang)}`,
      };
    }
    if (currentMixedRaw.kind === 'grammar_cloze' && currentMixedRaw.grammarCloze) {
      const gc = currentMixedRaw.grammarCloze;
      const deOverlay = lang === 'de' ? getPracticeDeOverlay(gc.id) : undefined;
      const meaning = t3(
        lang,
        gc.meaningEn,
        gc.meaningKo,
        deOverlay?.translationDe || getMissingTranslationNotice('de', 'practice')
      );
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: `${gc.beforeBlank} [ ___ ] ${gc.afterBlank} — ${meaning}`,
        audioJa: undefined,
        options: gc.options,
        correctOptionIndex: gc.correctIndex,
        expectedJa: gc.options[gc.correctIndex],
        expectedKana: gc.options[gc.correctIndex],
        explanation: t3(
          lang,
          gc.explanationEn,
          gc.explanationKo,
          deOverlay?.explanationDe || getMissingTranslationNotice('de', 'practice')
        ),
      };
    }
    if (currentMixedRaw.kind === 'transformation' && currentMixedRaw.transformation) {
      const tr = currentMixedRaw.transformation;
      const deOverlay = lang === 'de' ? getPracticeDeOverlay(tr.id) : undefined;
      const instruction = t3(
        lang,
        tr.instructionEn,
        tr.instructionKo,
        deOverlay?.instructionDe || getMissingTranslationNotice('de', 'practice')
      );
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: `${tr.sourceJa} — ${instruction}`,
        audioJa: undefined,
        options: undefined,
        correctOptionIndex: undefined,
        expectedJa: tr.expectedAnswers[0],
        expectedKana: tr.expectedAnswers[1] || tr.expectedAnswers[0],
        explanation: t3(
          lang,
          tr.explanationEn,
          tr.explanationKo,
          deOverlay?.explanationDe || getMissingTranslationNotice('de', 'practice')
        ),
      };
    }
    if (currentMixedRaw.kind === 'error_correction' && currentMixedRaw.errorCorrection) {
      const ec = currentMixedRaw.errorCorrection;
      const deOverlay = lang === 'de' ? getPracticeDeOverlay(ec.id) : undefined;
      return {
        raw: currentMixedRaw,
        id: currentMixedRaw.id,
        kind: currentMixedRaw.kind,
        level: currentMixedRaw.level,
        prompt: t3(
          lang,
          `Correct the Japanese error: 「${ec.incorrectJa}」`,
          `다음 일본어 문장의 오류를 바르게 고치세요: 「${ec.incorrectJa}」`,
          `Korrigiere den japanischen Fehler: 「${ec.incorrectJa}」`
        ),
        audioJa: undefined,
        options: undefined,
        correctOptionIndex: undefined,
        expectedJa: ec.correctedJa,
        expectedKana: ec.correctedJa,
        explanation: t3(
          lang,
          ec.explanationEn,
          ec.explanationKo,
          deOverlay?.explanationDe || getMissingTranslationNotice('de', 'practice')
        ),
      };
    }
    return null;
  }, [currentMixedRaw, mixedSeed, lang, packRevision]);

  const handleCheckMixedItem = (overrideInput?: string) => {
    if (!currentMixed || mixedChecked) return;
    if (currentMixed.options && typeof currentMixed.correctOptionIndex === 'number') {
      const ok = mixedOptionPicked === currentMixed.correctOptionIndex;
      setMixedChecked({
        outcome: ok ? 'correct' : 'incorrect',
        feedback: currentMixed.explanation,
        expected: currentMixed.expectedJa || currentMixed.options[currentMixed.correctOptionIndex],
      });
      setMixedScore((prev) => ({
        correct: prev.correct + (ok ? 1 : 0),
        completed: prev.completed + 1,
      }));
      onRecordPracticeActivity?.({
        id: buildStableAttemptId('prac-mixed', mixedSeed, currentMixed.id, mixedIndex),
        format: 'mixed_retrieval',
        completedAt: new Date().toISOString(),
        level: currentMixed.level,
        itemId: currentMixed.id,
        outcomes: { [ok ? 'correct' : 'incorrect']: 1 },
        assistedCount: 0,
        totalItems: 1,
      });
      playJapaneseChime(ok ? 'good' : 'again', appState.settings.soundEffectsEnabled);
      return;
    }

    const inputToCheck = typeof overrideInput === 'string' ? overrideInput : mixedInput;
    const expected = currentMixed.expectedJa || '';
    const expectedList = [
      expected,
      ...(currentMixed.expectedKana ? [currentMixed.expectedKana] : []),
    ];
    const evalRes =
      currentMixed.kind === 'dictation' && currentMixed.raw.sentence
        ? evaluateJapaneseDictation(inputToCheck, currentMixed.raw.sentence, { uiLanguage: lang })
        : evaluatePracticeByObjective({
            policy:
              currentMixed.kind === 'typed_recall'
                ? 'exact_recall'
                : 'constrained_production',
            userInput: inputToCheck,
            expectedAnswers: expectedList,
            sentence: currentMixed.raw.sentence,
            uiLanguage: lang,
          });
    const ok = evalRes.outcome === 'correct';
    setMixedChecked({
      outcome: evalRes.outcome,
      feedback: evalRes.feedback,
      expected,
    });
    setMixedScore((prev) => ({
      correct: prev.correct + (ok ? 1 : 0),
      completed: prev.completed + 1,
    }));
    onRecordPracticeActivity?.({
      id: buildStableAttemptId('prac-mixed', mixedSeed, currentMixed.id, mixedIndex),
      format: 'mixed_retrieval',
      completedAt: new Date().toISOString(),
      level: currentMixed.level,
      itemId: currentMixed.id,
      outcomes: { [evalRes.outcome]: 1 },
      assistedCount: 0,
      totalItems: 1,
    });
    playJapaneseChime(ok ? 'correct' : 'again', appState.settings.soundEffectsEnabled);
  };

  const handleSkipMixedItem = () => {
    if (!currentMixed || mixedChecked) return;
    const expected =
      currentMixed.expectedJa ||
      (currentMixed.options && typeof currentMixed.correctOptionIndex === 'number'
        ? currentMixed.options[currentMixed.correctOptionIndex]
        : '');
    setMixedChecked({
      outcome: 'skipped',
      feedback: t3(
        lang,
        'Skipped item. (Never counted as correct.)',
        '문항을 건너뛰었습니다. (정답으로 집계되지 않습니다)',
        'Übersprungen. (Wird nicht als richtig gewertet.)'
      ),
      expected,
    });
    setMixedScore((prev) => ({
      correct: prev.correct,
      completed: prev.completed + 1,
    }));
    onRecordPracticeActivity?.({
      id: buildStableAttemptId('prac-mixed-skip', mixedSeed, currentMixed.id, mixedIndex),
      format: 'mixed_retrieval',
      completedAt: new Date().toISOString(),
      level: currentMixed.level,
      itemId: currentMixed.id,
      outcomes: { skipped: 1 },
      assistedCount: 0,
      totalItems: 1,
    });
  };

  const practiceTabs = [
              { id: 'sentences' as PracticeHubTab, icon: Keyboard, en: 'Sentences', ko: '문장 생산', de: 'Sätze' },
              { id: 'grammar' as PracticeHubTab, icon: FileText, en: 'Grammar', ko: '문법 응용', de: 'Grammatik' },
              { id: 'transfer' as PracticeHubTab, icon: FileText, en: 'Grammar transfer', ko: '문법 전이', de: 'Grammatiktransfer' },
              { id: 'checkpoint' as PracticeHubTab, icon: ClipboardCheck, en: 'Checkpoints', ko: '실력 점검', de: 'Checkpoints' },
              { id: 'journey' as PracticeHubTab, icon: Puzzle, en: 'Integrated journeys', ko: '통합 상황', de: 'Integrierte Situationen' },
              { id: 'forge' as PracticeHubTab, icon: Puzzle, en: 'Sentence Forge', ko: '문장 제작소', de: 'Satzwerkstatt' },
              { id: 'listening' as PracticeHubTab, icon: Ear, en: 'Listening', ko: '듣기·받아쓰기', de: 'Hören & Diktat' },
              { id: 'speaking' as PracticeHubTab, icon: Mic, en: 'Speaking', ko: '말하기', de: 'Sprechen' },
              { id: 'register' as PracticeHubTab, icon: MessageSquare, en: 'Register', ko: '문체·경어', de: 'Register' },
              { id: 'listenrespond' as PracticeHubTab, icon: Ear, en: 'Listen & Respond', ko: '듣고 응답', de: 'Hören & Antworten' },
              { id: 'application' as PracticeHubTab, icon: MessageSquare, en: 'Application', ko: '대화·발화', de: 'Dialoge & Sprechen' },
              { id: 'mixed' as PracticeHubTab, icon: ClipboardCheck, en: 'Mixed & Assessments', ko: '통합 & 평가', de: 'Gemischt & Tests' },
            ] as const;
  const choosePracticeTab=(id:PracticeHubTab)=>{
    if(id===activeTab)return;
    if(document.documentElement.hasAttribute("data-unified"))window.japaneseNavigate('/?module=bunshou&section=practice&tab='+id+'&level='+encodeURIComponent(scopeLevel));
    else setActiveTab(id);
  };
  return (
    <div
      data-testid="practice-view"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-7 md:py-9 pb-24 md:pb-16 space-y-6"
    >
      {/* Header & Skill-Group Switcher */}
      <header className="flex flex-col gap-4 pb-5 border-b border-[#DFD6C7] dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
              {t3(
                lang,
                '実践練習 · Active Japanese Practice & Assessments',
                '実践練習 · 능동 일본어 훈련 & 비공개 평가',
                '実践練習 · Aktives Japanisch-Training & Tests'
              )}
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold text-stone-900 dark:text-white">
              {t3(lang, 'Practice', '연습', 'Üben')}
            </h1>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
              {t3(
                lang,
                'Train active Japanese recall, dictation, grammar application, interactive dialogues, mixed retrieval sessions, and held-out transfer assessments.',
                '직접 입력 회상, 받아쓰기, 문법 오류 수정, 대화형 시나리오, 통합 인출 세션, 그리고 비공개 전이 평가를 한곳에서 수행하세요.',
                'Trainiere aktives Schreiben, Diktat, Grammatikanwendung, interaktive Dialoge, gemischte Abrufsitzungen und unabhängige Prüfungen an einem Ort.'
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <label
              htmlFor="practice-course-scope"
              className="text-xs font-semibold text-stone-600 dark:text-slate-400"
            >
              {t3(lang, 'Scope:', '연습 과정:', 'Kursstufe:')}
            </label>
            <select
              id="practice-course-scope"
              value={scopeLevel}
              onChange={(e) => {
                const lvl = e.target.value as LevelId;
                setScopeLevel(lvl);
                setErrIdx(0);
                setErrInput('');
                setErrResult(null);
                setClozeIdx(0);
                setClozePicked(null);
                setTransformIdx(0);
                setTransformInput('');
                setTransformResult(null);
                setVariationIdx(0);
                setVariationInput('');
                setVariationRevealed(false);
                if (activeTab !== 'forge' && activeTab !== 'application' && activeTab !== 'speaking' && activeTab !== 'register' && activeTab !== 'listenrespond' && activeTab !== 'transfer' && activeTab !== 'journey' && activeTab !== 'checkpoint') handleStartFreshMixed(lvl);
              }}
              className="bg-[#FCFBF7] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 text-stone-900 dark:text-white text-xs font-semibold rounded-xl px-3 py-2 cursor-pointer"
            >
              {ALL_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {t3(lang, `${lvl} Course`, `${lvl} 과정`, `Kurs ${lvl}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="r137-section-picker"><label>{t3(lang,"Practice area","연습 영역","Übungsbereich")}<select data-testid="r137-bunshou-practice-picker" value={activeTab} onChange={e=>choosePracticeTab(e.target.value as PracticeHubTab)}>{practiceTabs.map(t=><option key={t.id} value={t.id}>{t3(lang,t.en,t.ko,t.de)}</option>)}</select></label></div>
        {/* Desktop skill tabs */}
        <div
          role="tablist"
          aria-label={t3(lang, 'Practice skill groups', '연습 영역', 'Übungsbereiche')}
          className="r137-practice-tabs inline-flex flex-wrap items-center p-1 bg-[#EFE9DC] dark:bg-slate-800 rounded-xl self-start gap-1"
        >
          {practiceTabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                data-practice-tab={t.id}
                aria-selected={active}
                onClick={() => choosePracticeTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t3(lang, t.en, t.ko, t.de)}</span>
              </button>
            );
          })}
        </div>
      </header>

      {targetedPractice&&activeTab==='sentences'&&<section data-testid="targeted-sentence-r90" className="border border-[var(--stroke)] rounded-2xl p-4 bg-[var(--card)] text-[var(--ink)] space-y-3">
        <h2 className="font-semibold text-lg">{targetedPractice.sentence.level} · {targetedPractice.format==='dictation'?t3(lang,'Retry sentence dictation','문장 받아쓰기 다시 풀기','Satzdiktat wiederholen'):t3(lang,'Retry sentence production','문장 산출 다시 풀기','Satzproduktion wiederholen')}</h2>
        <p className="text-sm">{t3(lang,'Practice the recorded sentence again without changing its review schedule.','기록된 문장을 복습 일정 변경 없이 다시 연습하세요.','Übe den protokollierten Satz erneut, ohne den Wiederholungsplan zu ändern.')}</p>
        {appState.sessionCheckpoints?.['active-study']?<button type="button" className="r74-return" onClick={()=>window.japaneseNavigate('/?view=today&unfinished=1')}>{t3(lang,'Resume the unfinished study session first','먼저 중단한 학습 이어가기','Zuerst offene Lernsitzung fortsetzen')}</button>:<button type="button" className="journey-main-action" onClick={()=>onStartStudy({mode:'free_practice',practiceFormat:targetedPractice.format as PracticeFormat,level:targetedPractice.sentence.level,customSet:[targetedPractice.sentence]})}>{t3(lang,'Start exact practice','해당 연습 시작','Gezielt üben')}</button>}
      </section>}
      {activeTab==='checkpoint'&&<CheckpointStudio key={scopeLevel} appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity}/>}
      {(activeTab==='transfer'||activeTab==='journey')&&<TransferJourneyStudio key={activeTab+scopeLevel} mode={activeTab} appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity} onSave={onSaveCheckpoint} onClear={onClearCheckpoint}/> }
      {activeTab === 'listenrespond' && <ListenRespondStudio key={scopeLevel} appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity} />}
      {activeTab === 'register' && (new URLSearchParams(location.search).get('pragmatics')==='1'?<PragmaticsStudio key={scopeLevel} appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity}/>:<RegisterStudio key={scopeLevel} appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity} />)}
      {activeTab === 'speaking' && (new URLSearchParams(location.search).get('shadowing')==='1'?<ShadowingStudio key={scopeLevel} appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity}/>:<SpeakingStudio appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity} />)}
      {activeTab === 'forge' && <SentenceForge appState={appState} lang={lang} level={scopeLevel} onRecord={onRecordPracticeActivity} onSave={onSaveCheckpoint} onClear={onClearCheckpoint} />}

      {/* TAB 1: SENTENCE ACTIVE PRODUCTION LAUNCHER */}
      {activeTab === 'sentences' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              format: 'typed_recall' as PracticeFormat,
              icon: Keyboard,
              titleEn: 'Typed Active Recall',
              titleKo: '직접 입력 회상 (Typed Recall)',
              titleDe: 'Aktives Schreiben',
              descEn: 'See the English meaning and type the Japanese sentence with deterministic Japanese-aware grading.',
              descKo: '한국어 뜻을 보고 일본어 문장을 직접 입력하며 결정적 일본어 채점을 받습니다.',
              descDe: 'Sieh die deutsche Bedeutung und gib den japanischen Satz mit präziser japanischer Auswertung ein.',
            },
            {
              format: 'bidirectional_translation' as PracticeFormat,
              icon: Languages,
              titleEn: 'Bidirectional Translation',
              titleKo: '양방향 번역 훈련',
              titleDe: 'Zwei-Wege-Übersetzung',
              descEn: 'Alternate between JP → EN comprehension choices and EN → JP typed production.',
              descKo: '일본어→한국어 이해와 한국어→일본어 산출을 번갈아 연습합니다.',
              descDe: 'Wechsle zwischen Japanisch→Deutsch-Verständnis und Deutsch→Japanisch-Produktion.',
            },
            {
              format: 'particle_cloze' as PracticeFormat,
              icon: Sparkles,
              titleEn: 'Particle Cloze Drill',
              titleKo: '조사 빈칸 채우기',
              titleDe: 'Partikel-Lückentext',
              descEn: 'Select the grammatically accurate Japanese particle in authentic sentence context.',
              descKo: '실제 문장 문맥에서 정확한 일본어 조사를 선택합니다.',
              descDe: 'Wähle die grammatikalisch passende japanische Partikel im authentischen Satzkontext.',
            },
            {
              format: 'sentence_scramble' as PracticeFormat,
              icon: Puzzle,
              titleEn: 'Sentence Scramble (Exact & Flexible)',
              titleKo: '어순 배열 (정확 / 유연 모드)',
              titleDe: 'Satzbau-Puzzle (Exakt & Flexibel)',
              descEn: 'Reconstruct Japanese word order with optional curated flexible adverb/modifier order acceptance.',
              descKo: '일본어 문장 어순을 조립합니다. 부사·수식어 유연 어순 모드를 지원합니다.',
              descDe: 'Setze die japanische Wortstellung zusammen — mit optionaler flexibler Adverb- und Modifikator-Toleranz.',
            },
            {
              format: 'sentence_transformation' as PracticeFormat,
              icon: RefreshCw,
              titleEn: 'Sentence Transformation',
              titleKo: '문장·문체 변환',
              titleDe: 'Satzumformung',
              descEn: 'Convert between polite/plain, negative, past, potential, passive, and formal registers.',
              descKo: '정중체/반말, 부정, 과거, 가능, 수동, 격식체 변환을 직접 작성해 확인합니다.',
              descDe: 'Wandle Sätze gezielt zwischen Höflichkeit, Verneinung, Vergangenheit, Potential, Passiv und formellem Stil um.',
            },
            {
              format: 'sentence_variation' as PracticeFormat,
              icon: Dumbbell,
              titleEn: 'Guided Sentence Variation',
              titleKo: '패턴 변형 작문',
              titleDe: 'Geführte Satzvariation',
              descEn: 'Adapt a target construction to a fresh scenario with a self-assessment rubric and model answer.',
              descKo: '목표 문형을 새 상황에 적용해 직접 변형 문장을 작성하고 루브릭으로 점검합니다.',
              descDe: 'Übertrage eine Zielstruktur auf eine neue Situation mit Selbstprüfungs-Checkliste und Musterlösung.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.format}
                className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#F6F1E6] dark:bg-slate-800 flex items-center justify-center text-[#C83E2B] dark:text-rose-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="mt-3 font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(lang, card.titleEn, card.titleKo, card.titleDe)}
                  </h2>
                  <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                    {t3(lang, card.descEn, card.descKo, card.descDe)}
                  </p>
                </div>
                <button
                  type="button"
                  data-launch-format={card.format}
                  onClick={() => launchSentenceFormat(card.format)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{t3(lang, `Launch ${scopeLevel}`, `${scopeLevel} 시작`, `${scopeLevel} starten`)}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: GRAMMAR APPLICATION STUDIO */}
      {activeTab === 'grammar' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {[
              {
                id: 'error_correction' as const,
                en: `Error Correction (${GRAMMAR_ERROR_CORRECTION_BANK.length})`,
                ko: `오류 수정 (${GRAMMAR_ERROR_CORRECTION_BANK.length})`,
                de: `Fehlerkorrektur (${GRAMMAR_ERROR_CORRECTION_BANK.length})`,
              },
              {
                id: 'contrasts' as const,
                en: `Contrastive Drills (${contrastiveDrills.length})`,
                ko: `대조 문법 (${contrastiveDrills.length})`,
                de: `Kontrastübungen (${contrastiveDrills.length})`,
              },
              {
                id: 'grammar_cloze' as const,
                en: `Grammar Cloze (${CONTEXTUAL_GRAMMAR_CLOZE_BANK.length})`,
                ko: `문법 빈칸 (${CONTEXTUAL_GRAMMAR_CLOZE_BANK.length})`,
                de: `Grammatik-Lücken (${CONTEXTUAL_GRAMMAR_CLOZE_BANK.length})`,
              },
              {
                id: 'transformations' as const,
                en: `Transformations (${ALL_SENTENCE_TRANSFORMATIONS.length})`,
                ko: `문장 변환 (${ALL_SENTENCE_TRANSFORMATIONS.length})`,
                de: `Umformungen (${ALL_SENTENCE_TRANSFORMATIONS.length})`,
              },
              {
                id: 'variations' as const,
                en: `Variations (${SENTENCE_VARIATION_BANK.length})`,
                ko: `표현 변형 (${SENTENCE_VARIATION_BANK.length})`,
                de: `Variationen (${SENTENCE_VARIATION_BANK.length})`,
              },
              {
                id: 'conjugation' as const,
                en: 'Conjugation Dojo',
                ko: '활용 도장',
                de: 'Konjugations-Dojo',
              },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                data-grammar-tool={m.id}
                onClick={() => setGrammarTool(m.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  grammarTool === m.id
                    ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-950 border-stone-900 dark:border-white'
                    : 'bg-[#FCFBF7] dark:bg-[#141923] border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300'
                }`}
              >
                {t3(lang, m.en, m.ko, m.de)}
              </button>
            ))}
          </div>

          {grammarTool === 'conjugation' && (
            <ConjugationDojoPanel
              appState={appState}
              showKoreanBridge={isLanguageBridgeEnabled(appState.settings)}
              onRecordAttempt={onRecordConjugationAttempt}
              onRecordMistake={onRecordMistake}
            />
          )}

          {grammarTool === 'error_correction' && !activeError && (
            <section
              data-testid="practice-empty-state"
              className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 text-center space-y-3"
            >
              <p className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                {t3(
                  lang,
                  `No error correction items match the ${scopeLevel} course filter.`,
                  `${scopeLevel} 과정에 해당하는 오류 수정 문항이 없습니다.`,
                  `Keine Fehlerkorrektur-Aufgaben für die Kursstufe ${scopeLevel} gefunden.`
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setGrammarShowAllLevels(true);
                  setErrIdx(0);
                  setErrInput('');
                  setErrResult(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
              >
                {t3(lang, 'Show All Levels', '전체 과정 문항 보기', 'Alle Stufen anzeigen')}
              </button>
            </section>
          )}

          {grammarTool === 'error_correction' && activeError && (
            <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                    {activeError.level} · {activeError.targetId} ({activeError.canonicalForm})
                  </span>
                  {grammarShowAllLevels && (
                    <button
                      type="button"
                      onClick={() => {
                        setGrammarShowAllLevels(false);
                        setErrIdx(0);
                      }}
                      className="px-2 py-0.5 rounded bg-[#EFE9DC] dark:bg-slate-800 text-[10px] font-semibold text-stone-700 dark:text-slate-300 cursor-pointer"
                    >
                      {t3(lang, `Filter to ${scopeLevel}`, `${scopeLevel}만 보기`, `Auf ${scopeLevel} filtern`)}
                    </button>
                  )}
                </div>
                <span className="text-stone-500">
                  {(errIdx % scopedErrors.length) + 1} / {scopedErrors.length}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 space-y-1">
                <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                  {t3(
                    lang,
                    'Correct the grammatical error in this Japanese sentence:',
                    '오류가 포함된 문장을 자연스럽게 고쳐 쓰세요:',
                    'Korrigiere den Grammatikfehler in diesem japanischen Satz:'
                  )}
                </div>
                <div lang="ja" className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                  {activeError.incorrectJa}
                </div>
              </div>
              <JapaneseInput
                type="text"
                lang="ja"
                value={errInput}
                onValueChange={(nextVal) => {
                  setErrInput(nextVal);
                  if (errResult) setErrResult(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && isSafeToSubmitOnEnter(e) && !errResult) {
                    const submitted = e.currentTarget.value;
                    const res = evaluateJapaneseResponse({
                      userInput: submitted,
                      expectedAnswers: [activeError.correctedJa],
                      uiLanguage: lang,
                    });
                    setErrResult(res);
                    onRecordPracticeActivity?.({
                      id: buildStableAttemptId('errfix', activeError.id, submitted.trim().slice(0, 40) || 'empty', errIdx + 1),
                      format: 'grammar_error_correction',
                      completedAt: new Date().toISOString(),
                      level: activeError.level,
                      itemId: activeError.id,
                      outcomes: { [res.outcome]: 1 },
                      assistedCount: 0,
                      totalItems: 1,
                    });
                    playJapaneseChime(
                      res.outcome === 'correct' ? 'correct' : 'again',
                      appState.settings.soundEffectsEnabled
                    );
                  }
                }}
                placeholder={t3(
                  lang,
                  'Type the corrected Japanese sentence...',
                  '올바른 일본어 문장을 입력하세요...',
                  'Korrigierten japanischen Satz eingeben...'
                )}
                className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={Boolean(errResult)}
                  onClick={() => {
                    if (errResult) return;
                    const res = evaluateJapaneseResponse({
                      userInput: errInput,
                      expectedAnswers: [activeError.correctedJa],
                      uiLanguage: lang,
                    });
                    setErrResult(res);
                    onRecordPracticeActivity?.({
                      id: buildStableAttemptId('errfix', activeError.id, errInput.trim().slice(0, 40) || 'empty', errIdx + 1),
                      format: 'grammar_error_correction',
                      completedAt: new Date().toISOString(),
                      level: activeError.level,
                      itemId: activeError.id,
                      outcomes: { [res.outcome]: 1 },
                      assistedCount: 0,
                      totalItems: 1,
                    });
                    playJapaneseChime(
                      res.outcome === 'correct' ? 'correct' : 'again',
                      appState.settings.soundEffectsEnabled
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-[#C83E2B] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
                >
                  {t3(lang, 'Check Correction', '정답 확인', 'Korrektur prüfen')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setErrIdx((i) => (i + 1) % scopedErrors.length);
                    setErrInput('');
                    setErrResult(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-200 cursor-pointer"
                >
                  {t3(lang, 'Next Item →', '다음 문항 →', 'Nächste Aufgabe →')}
                </button>
              </div>
              {errResult && (
                <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded border font-semibold ${getOutcomeBadgeStyle(errResult.outcome)}`}>
                      {getOutcomeLabel(errResult.outcome, lang)}
                    </span>
                    <span className="text-stone-700 dark:text-slate-300">{errResult.feedback}</span>
                  </div>
                  <div className="font-jp text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    {t3(lang, 'Corrected: ', '모범 교정: ', 'Korrigiert: ')} {activeError.correctedJa}
                  </div>
                  <p lang={lang} className="text-stone-600 dark:text-slate-300">
                    {t3(
                      lang,
                      activeError.explanationEn,
                      activeError.explanationKo,
                      getPracticeDeOverlay(activeError.id)?.explanationDe ||
                        getMissingTranslationNotice('de', 'practice')
                    )}
                  </p>
                </div>
              )}
            </section>
          )}

          {grammarTool === 'contrasts' && activeContrast && (
            <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono-tabular">
                <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                  {t3(
                    lang,
                    activeContrast.titleEn,
                    activeContrast.titleKo,
                    getPracticeDeOverlay(activeContrast.id)?.promptDe ||
                      getMissingTranslationNotice('de', 'practice')
                  )}
                </span>
                <span className="text-stone-500">
                  {(contrastIdx % contrastiveDrills.length) + 1} / {contrastiveDrills.length}
                </span>
              </div>
              <div className="space-y-1">
                <div lang="ja" className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                  {activeContrast.promptJa}
                </div>
                <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                  {t3(
                    lang,
                    activeContrast.meaningEn,
                    activeContrast.meaningKo,
                    getPracticeDeOverlay(activeContrast.id)?.translationDe ||
                      getMissingTranslationNotice('de', 'practice')
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {permuteOptions(activeContrast.options, contrastSeed, activeContrast.id).map((opt) => {
                  const picked = contrastPicked === opt.logicalIndex;
                  const right = opt.logicalIndex === activeContrast.correctIndex;
                  let cls = 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700';
                  if (contrastPicked !== null) {
                    if (right) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 font-semibold';
                    else if (picked) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500';
                  }
                  return (
                    <button
                      key={opt.logicalIndex}
                      type="button"
                      disabled={contrastPicked !== null}
                      onClick={() => {
                        setContrastPicked(opt.logicalIndex);
                        playJapaneseChime(
                          right ? 'correct' : 'again',
                          appState.settings.soundEffectsEnabled
                        );
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('prac-contrast', contrastSeed, activeContrast.id, contrastIdx + 1),
                          format: 'grammar_contrast',
                          completedAt: new Date().toISOString(),
                          level: scopeLevel,
                          itemId: activeContrast.id,
                          outcomes: { [right ? 'correct' : 'incorrect']: 1 },
                          assistedCount: 0,
                          totalItems: 1,
                        });
                      }}
                      className={`p-3.5 rounded-xl border text-left font-jp text-sm cursor-pointer ${cls}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {contrastPicked !== null && (
                <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-xs text-stone-700 dark:text-slate-300 space-y-2">
                  <p lang={lang}>
                    {t3(
                      lang,
                      activeContrast.explanationEn,
                      activeContrast.explanationKo,
                      getPracticeDeOverlay(activeContrast.id)?.explanationDe ||
                        getMissingTranslationNotice('de', 'practice')
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContrastIdx((i) => (i + 1) % contrastiveDrills.length);
                      setContrastPicked(null);
                      setContrastSeed(createAttemptSeed('contrast'));
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-stone-950 font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Next Contrast →', '다음 대조 문제 →', 'Nächster Kontrast →')}
                  </button>
                </div>
              )}
            </section>
          )}

          {grammarTool === 'grammar_cloze' && (
            <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
                <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                  {activeCloze ? `${activeCloze.level} · ${activeCloze.targetId}` : scopeLevel}
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    data-testid="grammar-cloze-search"
                    value={clozeQuery}
                    onChange={(e) => {
                      setClozeQuery(e.target.value);
                      setClozeIdx(0);
                      setClozePicked(null);
                    }}
                    placeholder={t3(
                      lang,
                      'Filter target ID (G001) or text...',
                      '목표 ID(G001) 또는 키워드 검색...',
                      'Ziel-ID (G001) oder Text filtern...'
                    )}
                    className="px-2.5 py-1 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-stone-900 dark:text-white w-48 sm:w-56"
                  />
                  <span className="text-stone-500">
                    {scopedGrammarCloze.length > 0
                      ? `${(clozeIdx % scopedGrammarCloze.length) + 1} / ${scopedGrammarCloze.length}`
                      : '0 / 0'}
                  </span>
                </div>
              </div>
              {!activeCloze ? (
                <div
                  data-testid="practice-empty-state"
                  className="p-6 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-center space-y-3"
                >
                  <p className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                    {t3(
                      lang,
                      'No grammar cloze items match the current search or course filter.',
                      '현재 필터 조건에 일치하는 문법 빈칸 문항이 없습니다.',
                      'Keine Grammatik-Lückentexte passen zum aktuellen Such- oder Kursfilter.'
                    )}
                  </p>
                  <button
                    type="button"
                    data-testid="reset-practice-filter-btn"
                    onClick={() => {
                      setClozeQuery('');
                      setGrammarShowAllLevels(true);
                      setClozeIdx(0);
                      setClozePicked(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Reset Filter', '필터 초기화', 'Filter zurücksetzen')}
                  </button>
                </div>
              ) : (
                <>
                  <div lang="ja" className="font-jp text-xl font-bold text-stone-900 dark:text-white">
                    {activeCloze.beforeBlank}
                    <span className="mx-1.5 px-2 py-0.5 rounded-lg border border-dashed border-[#C83E2B] text-[#C83E2B]">
                      {clozePicked !== null ? activeCloze.options[clozePicked] : '＿＿'}
                    </span>
                    {activeCloze.afterBlank}
                  </div>
                  <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                    {t3(
                      lang,
                      activeCloze.meaningEn,
                      activeCloze.meaningKo,
                      getPracticeDeOverlay(activeCloze.id)?.translationDe ||
                        getMissingTranslationNotice('de', 'practice')
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {permuteOptions(activeCloze.options, clozeSeed, activeCloze.id).map((opt) => {
                      const picked = clozePicked === opt.logicalIndex;
                      const right = opt.logicalIndex === activeCloze.correctIndex;
                      let cls = 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700';
                      if (clozePicked !== null) {
                        if (right) cls = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 font-semibold';
                        else if (picked) cls = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500';
                      }
                      return (
                        <button
                          key={opt.logicalIndex}
                          type="button"
                          disabled={clozePicked !== null}
                          onClick={() => {
                            setClozePicked(opt.logicalIndex);
                            playJapaneseChime(
                              right ? 'correct' : 'again',
                              appState.settings.soundEffectsEnabled
                            );
                            onRecordPracticeActivity?.({
                              id: buildStableAttemptId('prac-gcloze', clozeSeed, activeCloze.id, clozeIdx + 1),
                              format: 'grammar_cloze',
                              completedAt: new Date().toISOString(),
                              level: activeCloze.level,
                              unitId: activeCloze.unitId,
                              itemId: activeCloze.id,
                              outcomes: { [right ? 'correct' : 'incorrect']: 1 },
                              assistedCount: 0,
                              totalItems: 1,
                            });
                          }}
                          className={`p-3 rounded-xl border text-left font-jp text-sm cursor-pointer ${cls}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {clozePicked !== null && (
                    <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-xs space-y-2">
                      <div lang="ja" className="font-jp font-bold text-stone-900 dark:text-white">
                        {activeCloze.beforeBlank}
                        {activeCloze.options[activeCloze.correctIndex]}
                        {activeCloze.afterBlank}
                      </div>
                      <p lang={lang} className="text-stone-600 dark:text-slate-300">
                        {t3(
                          lang,
                          activeCloze.explanationEn,
                          activeCloze.explanationKo,
                          getPracticeDeOverlay(activeCloze.id)?.explanationDe ||
                            getMissingTranslationNotice('de', 'practice')
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setClozeIdx((i) => (i + 1) % scopedGrammarCloze.length);
                          setClozePicked(null);
                          setClozeSeed(createAttemptSeed('gcloze'));
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-stone-950 font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Next Cloze →', '다음 빈칸 →', 'Nächste Lücke →')}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {grammarTool === 'transformations' && (
            <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      {
                        id: 'all' as const,
                        en: `All (${ALL_SENTENCE_TRANSFORMATIONS.length})`,
                        ko: `전체 (${ALL_SENTENCE_TRANSFORMATIONS.length})`,
                        de: `Alle (${ALL_SENTENCE_TRANSFORMATIONS.length})`,
                      },
                      {
                        id: 'authored' as const,
                        en: `Authored Contextual (${PRAGMATIC_TRANSFORMATION_BANK.length})`,
                        ko: `문맥 변환 (${PRAGMATIC_TRANSFORMATION_BANK.length})`,
                        de: `Kontext-Umformung (${PRAGMATIC_TRANSFORMATION_BANK.length})`,
                      },
                      {
                        id: 'morphological' as const,
                        en: `Verified Morphological (${MORPHOLOGICAL_TRANSFORMATION_BANK.length})`,
                        ko: `활용 변환 (${MORPHOLOGICAL_TRANSFORMATION_BANK.length})`,
                        de: `Flexions-Umformung (${MORPHOLOGICAL_TRANSFORMATION_BANK.length})`,
                      },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setTransformFilter(f.id);
                        setTransformIdx(0);
                        setTransformInput('');
                        setTransformResult(null);
                      }}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                        transformFilter === f.id
                          ? 'bg-[#C83E2B] text-white'
                          : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                      }`}
                    >
                      {t3(lang, f.en, f.ko, f.de)}
                    </button>
                  ))}
                </div>
                <span className="font-mono-tabular text-stone-500">
                  {scopedTransformations.length > 0
                    ? `${(transformIdx % scopedTransformations.length) + 1} / ${scopedTransformations.length}`
                    : '0 / 0'}
                </span>
              </div>
              {!activeTransform ? (
                <div
                  data-testid="practice-empty-state"
                  className="p-6 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-center space-y-3"
                >
                  <p className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                    {t3(
                      lang,
                      `No transformation items match ${scopeLevel} with the selected filter.`,
                      `${scopeLevel} 과정에 해당하는 선택한 유형의 문장 변환 문항이 없습니다.`,
                      `Keine Umformungsaufgaben für ${scopeLevel} mit dem gewählten Filter gefunden.`
                    )}
                  </p>
                  <button
                    type="button"
                    data-testid="reset-practice-filter-btn"
                    onClick={() => {
                      setTransformFilter('all');
                      setGrammarShowAllLevels(true);
                      setTransformIdx(0);
                      setTransformInput('');
                      setTransformResult(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t3(
                      lang,
                      'Reset Filter (Show All Levels)',
                      '필터 초기화 (전체 과정 보기)',
                      'Filter zurücksetzen (Alle Stufen)'
                    )}
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px] font-mono-tabular text-[#C83E2B] dark:text-rose-400 font-bold">
                      <span>{activeTransform.level} · {activeTransform.kind}</span>
                      <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 text-stone-600 dark:text-slate-300">
                        {activeTransform.derivationKind === 'verified_morphological'
                          ? t3(lang, 'Verified Morphological', '검증된 형태 변환', 'Geprüfte Flexion')
                          : t3(lang, 'Authored Contextual', '문맥 저작 변환', 'Kontext-Umformung')}
                      </span>
                    </div>
                    <div lang="ja" className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                      {activeTransform.sourceJa}
                    </div>
                    <div lang={lang} className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                      {t3(
                        lang,
                        activeTransform.instructionEn,
                        activeTransform.instructionKo,
                        getPracticeDeOverlay(activeTransform.id)?.instructionDe ||
                          getMissingTranslationNotice('de', 'practice')
                      )}
                    </div>
                  </div>
                  <JapaneseInput
                    type="text"
                    lang="ja"
                    value={transformInput}
                    onValueChange={(nextVal) => {
                      setTransformInput(nextVal);
                      if (transformResult) setTransformResult(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && isSafeToSubmitOnEnter(e) && !transformResult) {
                        const submitted = e.currentTarget.value;
                        const res = evaluatePracticeByObjective({
                          policy: 'constrained_production',
                          userInput: submitted,
                          expectedAnswers: activeTransform.expectedAnswers,
                          uiLanguage: lang,
                        });
                        setTransformResult(res);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('tr', activeTransform.id, submitted.trim().slice(0, 40) || 'empty', transformIdx + 1),
                          format: 'sentence_transformation',
                          completedAt: new Date().toISOString(),
                          level: activeTransform.level,
                          itemId: activeTransform.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: 0,
                          totalItems: 1,
                        });
                      }
                    }}
                    placeholder={t3(
                      lang,
                      'Type the transformed Japanese sentence...',
                      '변환한 일본어 문장을 입력하세요...',
                      'Umgeformten japanischen Satz eingeben...'
                    )}
                    className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={Boolean(transformResult)}
                      onClick={() => {
                        if (transformResult) return;
                        const res = evaluatePracticeByObjective({
                          policy: 'constrained_production',
                          userInput: transformInput,
                          expectedAnswers: activeTransform.expectedAnswers,
                          uiLanguage: lang,
                        });
                        setTransformResult(res);
                        onRecordPracticeActivity?.({
                          id: buildStableAttemptId('tr', activeTransform.id, transformInput.trim().slice(0, 40) || 'empty', transformIdx + 1),
                          format: 'sentence_transformation',
                          completedAt: new Date().toISOString(),
                          level: activeTransform.level,
                          itemId: activeTransform.id,
                          outcomes: { [res.outcome]: 1 },
                          assistedCount: 0,
                          totalItems: 1,
                        });
                      }}
                      className="px-4 py-2 rounded-xl bg-[#C83E2B] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, 'Check Transformation', '변환 확인', 'Umformung prüfen')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTransformIdx((i) => (i + 1) % scopedTransformations.length);
                        setTransformInput('');
                        setTransformResult(null);
                      }}
                      className="px-4 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, 'Next Transformation →', '다음 변환 →', 'Nächste Umformung →')}
                    </button>
                  </div>
                  {transformResult && (
                    <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded border font-semibold ${getOutcomeBadgeStyle(transformResult.outcome)}`}>
                          {getOutcomeLabel(transformResult.outcome, lang)}
                        </span>
                        <span className="text-stone-700 dark:text-slate-300">{transformResult.feedback}</span>
                      </div>
                      <div lang="ja" className="font-jp font-bold text-emerald-800 dark:text-emerald-300">
                        {activeTransform.expectedAnswers[0]}
                      </div>
                      <p lang={lang} className="text-stone-600 dark:text-slate-300">
                        {t3(
                          lang,
                          activeTransform.explanationEn,
                          activeTransform.explanationKo,
                          getPracticeDeOverlay(activeTransform.id)?.explanationDe ||
                            getMissingTranslationNotice('de', 'practice')
                        )}
                      </p>
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {grammarTool === 'variations' && !activeVariation && (
            <section
              data-testid="practice-empty-state"
              className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 text-center space-y-3"
            >
              <p className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                {t3(
                  lang,
                  `No sentence variation prompts match ${scopeLevel}.`,
                  `${scopeLevel} 과정에 해당하는 표현 변형 문항이 없습니다.`,
                  `Keine Satzvariationen für ${scopeLevel} gefunden.`
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setGrammarShowAllLevels(true);
                  setVariationIdx(0);
                  setVariationInput('');
                  setVariationRevealed(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
              >
                {t3(lang, 'Show All Levels', '전체 과정 문항 보기', 'Alle Stufen anzeigen')}
              </button>
            </section>
          )}

          {grammarTool === 'variations' && activeVariation && (
            <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono-tabular">
                <span className="font-bold text-[#C83E2B] dark:text-rose-400">
                  {activeVariation.level} · {activeVariation.unitId}
                </span>
                <span className="text-stone-500">
                  {(variationIdx % scopedVariations.length) + 1} / {scopedVariations.length}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-1.5">
                <div lang="ja" className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                  {activeVariation.baseJa}
                </div>
                <div lang={lang} className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                  {t3(
                    lang,
                    activeVariation.variationGoalEn,
                    activeVariation.variationGoalKo,
                    getPracticeDeOverlay(activeVariation.id)?.promptDe ||
                      getMissingTranslationNotice('de', 'practice')
                  )}
                </div>
              </div>
              <JapaneseTextarea
                lang="ja"
                rows={2}
                value={variationInput}
                onValueChange={setVariationInput}
                placeholder={t3(
                  lang,
                  'Draft your adapted Japanese sentence...',
                  '새 맥락에 맞게 문장을 변형해 직접 작성해 보세요...',
                  'Schreibe deinen angepassten japanischen Satz...'
                )}
                className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVariationRevealed((v) => !v)}
                  className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                >
                  {variationRevealed
                    ? t3(lang, 'Hide Model Variation', '모범 변형 숨기기', 'Musterlösung ausblenden')
                    : t3(lang, 'Reveal Model Variation', '모범 변형 비교하기', 'Musterlösung zeigen')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVariationIdx((i) => (i + 1) % scopedVariations.length);
                    setVariationInput('');
                    setVariationRevealed(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  {t3(lang, 'Next Variation →', '다음 변형 →', 'Nächste Variation →')}
                </button>
              </div>
              {variationRevealed && (
                <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 space-y-1 text-xs">
                  <div lang="ja" className="font-jp text-sm font-bold text-stone-900 dark:text-white">
                    {activeVariation.modelAnswerJa}
                  </div>
                  <div lang={lang} className="text-stone-600 dark:text-slate-300">
                    {(lang === 'ko'
                      ? activeVariation.rubricKo
                      : lang === 'de'
                        ? getPracticeDeOverlay(activeVariation.id)?.rubricDe || [
                            getMissingTranslationNotice('de', 'practice'),
                          ]
                        : activeVariation.rubricEn
                    ).join(' · ')}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* TAB 3: LISTENING & DICTATION */}
      {activeTab === 'listening' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              format: 'dictation' as PracticeFormat,
              icon: Ear,
              titleEn: 'Audio-Only Dictation',
              titleKo: '일본어 듣고 받아쓰기',
              titleDe: 'Hördiktat (nur Audio)',
              descEn: 'Listen without a visible transcript, type what you hear, and inspect character-level diffs (long vowels, geminates, voiced sounds preserved).',
              descKo: '대본 없이 음성을 듣고 직접 받아쓰기합니다. 장음·촉음·탁음 차이를 정확히 비교합니다.',
              descDe: 'Höre ohne Transkript zu, tippe das Gehörte ein und prüfe zeichengenaue Abweichungen (Langvokale, Doppelkonsonanten, Stimmhaftigkeit).',
            },
            {
              format: 'listening_comprehension' as PracticeFormat,
              icon: Headphones,
              titleEn: 'Listening Comprehension Check',
              titleKo: '듣기 이해 점검',
              titleDe: 'Hörverständnis-Check',
              descEn: 'Hear Japanese audio only and select the matching meaning from randomized choices before revealing the script.',
              descKo: '음성만 듣고 무작위 선택지 중 정확한 의미를 고른 뒤 대본을 확인합니다.',
              descDe: 'Höre nur die japanische Aufnahme und wähle die passende Bedeutung aus gemischten Optionen, bevor der Text erscheint.',
            },
            {
              format: 'listening_first' as PracticeFormat,
              icon: Volume2,
              titleEn: 'Listening-First Recall',
              titleKo: '듣기 우선 회상 카드',
              titleDe: 'Hör-zuerst-Karteikarten',
              descEn: 'Classic audio-first card flow with slow playback and transcript-on-demand.',
              descKo: '음성을 먼저 듣고 대본을 필요할 때 확인하는 듣기 우선 학습입니다.',
              descDe: 'Klassische Audio-zuerst-Karten mit langsamer Wiedergabe und Text auf Abruf.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.format}
                className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#F6F1E6] dark:bg-slate-800 flex items-center justify-center text-[#C83E2B] dark:text-rose-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="mt-3 font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(lang, item.titleEn, item.titleKo, item.titleDe)}
                  </h2>
                  <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                    {t3(lang, item.descEn, item.descKo, item.descDe)}
                  </p>
                </div>
                <button
                  type="button"
                  data-launch-format={item.format}
                  onClick={() => launchSentenceFormat(item.format)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{t3(lang, `Launch ${scopeLevel}`, `${scopeLevel} 시작`, `${scopeLevel} starten`)}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: INTERACTIVE DIALOGUES & SPEAKING REHEARSAL */}
      {activeTab === 'application' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 gap-1">
              <button
                type="button"
                onClick={() => setDialogueMode('interactive')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  dialogueMode === 'interactive'
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white'
                    : 'text-stone-600 dark:text-slate-400'
                }`}
              >
                {t3(
                  lang,
                  `Interactive Scenarios (A1–C1 · ${INTERACTIVE_DIALOGUE_SCENARIOS.length})`,
                  `대화형 시나리오 (A1–C1 · ${INTERACTIVE_DIALOGUE_SCENARIOS.length})`,
                  `Interaktive Szenarien (A1–C1 · ${INTERACTIVE_DIALOGUE_SCENARIOS.length})`
                )}
              </button>
              <button
                type="button"
                onClick={() => setDialogueMode('a1_classics')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  dialogueMode === 'a1_classics'
                    ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white'
                    : 'text-stone-600 dark:text-slate-400'
                }`}
              >
                {t3(
                  lang,
                  `Canonical A1 Dialogues (${UNIT_DIALOGUES.length})`,
                  `정규 A1 단원 회화 (${UNIT_DIALOGUES.length})`,
                  `A1-Lektionsdialoge (${UNIT_DIALOGUES.length})`
                )}
              </button>
            </div>
          </div>

          {dialogueMode === 'interactive' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <aside className="lg:col-span-4 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="space-y-2">
                  <input
                    type="search"
                    value={dialogueSearch}
                    onChange={(e) => setDialogueSearch(e.target.value)}
                    placeholder={t3(
                      lang,
                      `Search ${INTERACTIVE_DIALOGUE_SCENARIOS.length} scenarios...`,
                      `${INTERACTIVE_DIALOGUE_SCENARIOS.length}개 시나리오 검색...`,
                      `${INTERACTIVE_DIALOGUE_SCENARIOS.length} Szenarien durchsuchen...`
                    )}
                    className="w-full px-3 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-stone-900 dark:text-white"
                  />
                  <button type="button" aria-pressed={guidedOnly} onClick={()=>{setGuidedOnly(v=>!v);setDialogueSearch('');setDialogueLevelFilter('ALL');}} className="px-3 py-2 rounded-lg border text-xs font-semibold" style={{background:guidedOnly?'var(--ink)':'var(--paper)',color:guidedOnly?'var(--paper)':'var(--ink)',borderColor:'var(--stroke)'}}>{t3(lang,'New guided journeys (20)','새 가이드 대화 (20)','Neue geführte Dialoge (20)')}</button>
                  <div className="flex flex-wrap items-center gap-1">
                    {(['ALL', ...ALL_LEVELS] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setDialogueLevelFilter(lvl)}
                        className={`px-2 py-1 rounded text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                          dialogueLevelFilter === lvl
                            ? 'bg-[#C83E2B] text-white'
                            : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-600 dark:text-slate-300'
                        }`}
                      >
                        {lvl === 'ALL' ? t3(lang, 'All', '전체', 'Alle') : lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
                  {filteredScenarios.length === 0 ? (
                    <div
                      data-testid="dialogue-empty-state"
                      className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-center space-y-2.5"
                    >
                      <p className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                        {t3(
                          lang,
                          'No dialogue scenarios match your search or level filter.',
                          '조건에 맞는 대화 시나리오가 없습니다.',
                          'Keine Dialogszenarien passen zur Suche oder Stufenauswahl.'
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setDialogueSearch('');
                          setDialogueLevelFilter('ALL');
                          setGuidedOnly(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Reset Dialogue Filters', '대화 필터 초기화', 'Dialogfilter zurücksetzen')}
                      </button>
                    </div>
                  ) : (
                    filteredScenarios.map((sc) => {
                      const selected = sc.id === activeScenario.id;
                      const done = (appState.completedInteractiveDialogues || []).includes(sc.id);
                      const scDe = lang === 'de' ? getInteractiveDialogueDeOverlay(sc.id) : undefined;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => {
                            setSelectedScenarioId(sc.id);
                            setScenarioSeed(createAttemptSeed('dialogue'));
                            setScenarioStarted(true);
                            advancingDialogue.current='';
                            setProduceAssisted(false);
                            setDialogueTranslationUsed(showDialogueTranslations);
                            setScenarioTurnIdx(0);
                            setScenarioPickedOpt(null);
                            setProduceInput('');
                            setProduceSubmitted(false);
                            setProduceSpokenDone(false);
                            setProduceModelRevealed(false);
                            setProduceEval(null);
                            setScenarioLog([]);
                            setSpeakingRubric({});
                          }}
                          className={`w-full text-left p-3 rounded-xl flex items-center justify-between gap-2 cursor-pointer ${
                            selected
                              ? 'bg-[#C83E2B] text-white'
                              : 'hover:bg-[#EFE9DC] dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className={`text-[11px] font-mono-tabular ${selected ? 'text-rose-100' : 'text-stone-500'}`}>
                              {sc.level} · {sc.register}
                            </div>
                            <div lang={lang} className="text-xs font-bold truncate">
                              {t3(
                                lang,
                                sc.titleEn,
                                sc.titleKo,
                                scDe?.titleDe || getMissingTranslationNotice('de', 'practice')
                              )}
                            </div>
                          </div>
                          {done && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              {(() => {
                const activeScenarioDe =
                  lang === 'de' ? getInteractiveDialogueDeOverlay(activeScenario.id) : undefined;
                const activeTurnDe = activeTurn
                  ? activeScenarioDe?.turnsDe?.[activeTurn.id]
                  : undefined;
                return (
              <section className="lg:col-span-8 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-5">
                <div>
                  <div className="text-xs font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                    {activeScenario.level} · {localizeRegister(activeScenario.register, lang)}
                  </div>
                  <h2 lang={lang} className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white">
                    {t3(
                      lang,
                      activeScenario.titleEn,
                      activeScenario.titleKo,
                      activeScenarioDe?.titleDe || getMissingTranslationNotice('de', 'practice')
                    )}
                  </h2>
                  <p lang={lang} className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                    {t3(
                      lang,
                      activeScenario.settingEn,
                      activeScenario.settingKo,
                      activeScenarioDe?.settingDe || getMissingTranslationNotice('de', 'practice')
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-3 rounded-xl border p-3" style={{borderColor:'var(--stroke)',background:'var(--paper)',color:'var(--ink)'}}>
                  <p className="text-xs max-w-lg">{t3(lang,'Scripted role-play. Your choices receive different replies; further turns follow the guided script, not live AI.','가이드 역할극입니다. 선택에 따라 다른 응답을 받으며 이후에는 실시간 AI가 아닌 정해진 대화가 이어집니다.','Geführtes Rollenspiel. Die Auswahl verändert die Antwort; weitere Schritte folgen dem Drehbuch, keiner Live-KI.')}</p>
                  <button type="button" aria-pressed={showDialogueTranslations} onClick={()=>{if(!showDialogueTranslations)setDialogueTranslationUsed(true);setShowDialogueTranslations(v=>!v);}} className="rounded-lg border px-3 py-2 text-xs font-semibold" style={{borderColor:'var(--stroke)',color:'var(--ink)'}}>{showDialogueTranslations?t3(lang,'Hide translations','번역 숨기기','Übersetzungen ausblenden'):t3(lang,'Show translations','번역 보기','Übersetzungen anzeigen')}</button>
                </div>
                {/* Conversation Log (strictly separates learner response from reference model) */}
                {scenarioLog.length > 0 && (
                  <div
                    data-testid="dialogue-conversation-log"
                    className="space-y-2 border-b border-[#E6DEC8] dark:border-slate-800 pb-4"
                  >
                    {scenarioLog.map((entry, idx) => (
                      <div key={idx} className="space-y-1 text-xs">
                        {entry.partner && (
                          <div className="p-2.5 rounded-lg bg-[#F6F1E6] dark:bg-slate-900 font-jp text-stone-800 dark:text-slate-200">
                            {entry.partner}
                          </div>
                        )}
                        {(entry.learnerResponse || entry.outcome === 'skipped' || entry.modelAnswer) && <div className="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 font-jp text-emerald-950 dark:text-emerald-200 ml-6 space-y-1">
                          <div>
                            <span className="font-sans text-[10px] font-bold uppercase mr-1.5 opacity-75">
                              {t3(lang, 'Your Response', '내 응답', 'Deine Antwort')} ({entry.outcome}):
                            </span>
                            <span>
                              {entry.learnerResponse ||
                                t3(lang, '(Skipped)', '(건너뜀)', '(Übersprungen)')}
                            </span>
                          </div>
                          {entry.modelRevealed && entry.modelAnswer && (
                            <div className="text-[11px] text-stone-600 dark:text-slate-300 border-t border-emerald-200/70 dark:border-emerald-800/70 pt-1">
                              <span className="font-sans font-semibold mr-1">
                                {t3(lang, 'Model:', '참고 모범:', 'Muster:')}
                              </span>
                              <span>{entry.modelAnswer}</span>
                            </div>
                          )}
                        </div>}
                        {entry.reply && <div lang="ja" className="p-2.5 rounded-lg bg-[#F6F1E6] dark:bg-slate-900 font-jp">{entry.reply}</div>}
                      </div>
                    ))}
                  </div>
                )}

                {activeTurn ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold text-[#C83E2B] dark:text-rose-400">
                          {t3(
                            lang,
                            activeTurn.speakerEn,
                            activeTurn.speakerKo,
                            activeTurnDe?.speakerDe || activeTurn.speakerJa
                          )}{' '}
                          ({activeTurn.speakerJa}) ·{' '}
                          {t3(
                            lang,
                            `Turn ${scenarioTurnIdx + 1}/${activeScenario.turns.length}`,
                            `턴 ${scenarioTurnIdx + 1}/${activeScenario.turns.length}`,
                            `Schritt ${scenarioTurnIdx + 1}/${activeScenario.turns.length}`
                          )}
                        </div>

                        {/* STRICT Bunshō 3.1 learner_produce hiding: NEVER display model text or model audio before attempt/reveal */}
                        {activeTurn.role === 'learner_produce' ? (
                          <>
                            <div
                              data-testid="dialogue-produce-prompt"
                              lang={lang}
                              className="text-sm sm:text-base font-bold text-stone-900 dark:text-white"
                            >
                              {t3(
                                lang,
                                activeTurn.productionPromptEn || 'Compose or speak your own Japanese response for this turn.',
                                activeTurn.productionPromptKo || '이 상황에 맞는 일본어 응답을 직접 작성하거나 발화해 보세요.',
                                activeTurnDe?.promptDe ||
                                  getMissingTranslationNotice('de', 'practice')
                              )}
                            </div>
                            {(activeTurn.constraintsEn || activeTurn.constraintsKo || activeTurnDe?.hintDe || activeTurnDe?.constraintsDe) && (
                              <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                                <strong>{t3(lang, 'Constraints: ', '조건: ', 'Vorgaben: ')}</strong>
                                {t3(
                                  lang,
                                  activeTurn.constraintsEn || '',
                                  activeTurn.constraintsKo || '',
                                  activeTurnDe?.constraintsDe ||
                                    activeTurnDe?.hintDe ||
                                    getMissingTranslationNotice('de', 'practice')
                                )}
                              </div>
                            )}
                            <div className="text-[11px] text-amber-800 dark:text-amber-300 font-medium">
                              {t3(
                                lang,
                                'Model answer and model audio remain hidden until you submit your own response or explicitly reveal the model.',
                                '모범 답안과 모범 음성은 직접 응답을 제출하거나 명시적으로 공개하기 전까지 숨겨집니다.',
                                'Musterantwort und Audio bleiben verborgen, bis du deine Antwort abgibst oder das Muster einblendest.'
                              )}
                            </div>
                          </>
                        ) : activeTurn.role === 'learner_branch' ? (
                          <div lang={lang} className="text-sm sm:text-base font-bold text-stone-900 dark:text-white">{t3(lang,activeTurn.branchPromptEn || 'Choose your response.',activeTurn.branchPromptKo || '응답을 선택하세요.',activeTurnDe?.promptDe || 'Wähle deine Antwort.')}</div>
                        ) : (
                          <>
                            <div lang="ja" className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                              {activeTurn.role === 'learner_cloze'
                                ? `${activeTurn.blankBefore || ''}［＿＿］${activeTurn.blankAfter || ''}`
                                : activeTurn.japanese}
                            </div>
                            {showDialogueTranslations && <div lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                              {t3(
                                lang,
                                activeTurn.english,
                                activeTurn.korean,
                                activeTurnDe?.partnerDe ||
                                  getMissingTranslationNotice('de', 'practice')
                              )}
                            </div>}
                            {activeTurn.branchPromptEn && (
                              <div lang={lang} className="text-xs font-semibold text-stone-800 dark:text-slate-200 pt-1">
                                {t3(
                                  lang,
                                  activeTurn.branchPromptEn,
                                  activeTurn.branchPromptKo ||
                                    getMissingTranslationNotice('ko', 'practice'),
                                  activeTurnDe?.promptDe ||
                                    getMissingTranslationNotice('de', 'practice')
                                )}
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {activeTurn.role === 'partner' && (
                        <button
                          type="button"
                          onClick={() =>
                            speakJapaneseSentence(
                              activeTurn.japanese,
                              appState.settings.audioSpeed,
                              undefined,
                              undefined,
                              undefined,
                              appState.settings.preferredVoiceURI
                            )
                          }
                          aria-label={t3(lang, 'Play dialogue line', '대화 발화 듣기', 'Dialogzeile abspielen')}
                          className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:bg-[#C83E2B] hover:text-white cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {activeTurn.role === 'learner_branch' && activeTurn.branches && (
                      <div className="space-y-2">
                        {permuteOptions(activeTurn.branches, scenarioSeed, activeTurn.id).map(({value:opt}) => {
                          const picked = scenarioPickedOpt === opt.id;
                          const appropriatenessLabel =
                            opt.appropriateness === 'natural'
                              ? t3(lang, 'Natural', '자연스러움', 'Natürlich')
                              : opt.appropriateness === 'awkward_register'
                                ? t3(lang, 'Register mismatch', '문체 어색함', 'Register unpassend')
                                : t3(lang, 'Unnatural / Off-topic', '부적절함', 'Unpassend');
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {if(!scenarioPickedOpt)setScenarioPickedOpt(opt.id);}}
                              disabled={scenarioPickedOpt !== null}
                              className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                                picked
                                  ? 'border-[#C83E2B] bg-rose-50/70 dark:bg-rose-950/35'
                                  : 'border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-[#C83E2B]'
                              }`}
                            >
                              <div lang="ja" className="font-jp text-sm font-bold text-stone-900 dark:text-white">
                                {opt.labelJa}
                              </div>
                              {showDialogueTranslations && <div lang={lang} className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                                {t3(
                                  lang,
                                  opt.labelEn,
                                  opt.labelKo,
                                  activeTurnDe?.branchLabelsDe?.[opt.id] ||
                                    getMissingTranslationNotice('de', 'practice')
                                )}
                              </div>}
                              {picked && (
                                <div className="mt-2 pt-2 border-t border-[#E6DEC8] dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300 space-y-1">
                                  <div>
                                    <span
                                      className={`inline-block mr-2 px-1.5 py-0.5 rounded font-semibold ${
                                        opt.appropriateness === 'natural'
                                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                          : opt.appropriateness === 'awkward_register'
                                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                      }`}
                                    >
                                      {appropriatenessLabel}
                                    </span>
                                    <span lang={lang}>
                                      {t3(
                                        lang,
                                        opt.feedbackEn,
                                        opt.feedbackKo,
                                        activeTurnDe?.branchFeedbackDe?.[opt.id] ||
                                          getMissingTranslationNotice('de', 'practice')
                                      )}
                                    </span>
                                  </div>
                                  <div lang="ja" className="font-jp font-semibold text-stone-900 dark:text-white">
                                    {opt.replySpeakerJa}: {opt.replyJa}
                                  </div>
                                  {showDialogueTranslations && <p lang={lang} className="text-xs">{t3(lang,opt.replyEn,opt.replyKo,activeTurnDe?.branchRepliesDe?.[opt.id] || getMissingTranslationNotice('de','practice'))}</p>}
                                </div>
                              )}
                            </button>
                          );
                        })}
                        {scenarioPickedOpt && activeTurn.branches.find(b=>b.id===scenarioPickedOpt) && <button type="button" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold" style={{color:'var(--ink)',borderColor:'var(--stroke)'}} onClick={()=>speakJapaneseSentence(activeTurn.branches!.find(b=>b.id===scenarioPickedOpt)!.replyJa,appState.settings.audioSpeed,undefined,undefined,undefined,appState.settings.preferredVoiceURI)}><Volume2 size={15}/>{t3(lang,'Listen to the reply','상대 응답 듣기','Antwort anhören')}</button>}
                      </div>
                    )}

                    {activeTurn.role === 'learner_cloze' && activeTurn.clozeOptions && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeTurn.clozeOptions.map((optText, optIdx) => {
                          const key = `cloze-${optIdx}`;
                          const picked = scenarioPickedOpt === key;
                          const isRight = optIdx === activeTurn.clozeCorrectIndex;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => {if(!scenarioPickedOpt)setScenarioPickedOpt(key);}}
                              disabled={scenarioPickedOpt !== null}
                              className={`p-3 rounded-xl border text-left font-jp text-sm cursor-pointer ${
                                picked
                                  ? isRight
                                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold'
                                    : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                                  : 'border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-[#C83E2B]'
                              }`}
                            >
                              {optText}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {activeTurn.role === 'learner_produce' && (
                      <div className="space-y-3">
                        <JapaneseTextarea
                          lang="ja"
                          rows={2}
                          data-testid="dialogue-produce-input"
                          value={produceInput}
                          disabled={produceSubmitted}
                          onValueChange={(nextVal) => {
                            setProduceInput(nextVal);
                            if (produceEval || produceSubmitted) {
                              setProduceEval(null);
                              setProduceSubmitted(false);
                            }
                          }}
                          onKeyDown={(e) => {
                            const currentVal = e.currentTarget.value;
                            if (
                              e.key === 'Enter' &&
                              !e.shiftKey &&
                              isSafeToSubmitOnEnter(e) &&
                              currentVal.trim().length > 0 &&
                              !produceSubmitted
                            ) {
                              e.preventDefault();
                              const expectedPool = [
                                activeTurn.modelAnswerJa || activeTurn.japanese,
                                ...(activeTurn.expectedAnswers || []),
                              ].filter(Boolean);
                              const res = evaluatePracticeByObjective({
                                policy: 'open_application',
                                userInput: currentVal,
                                expectedAnswers: expectedPool,
                                uiLanguage: lang,
                              });
                              setProduceEval(res);
                              setProduceSubmitted(true);
                            }
                          }}
                          placeholder={t3(
                            lang,
                            'Type your own Japanese response here (IME-safe)...',
                            '여기에 직접 일본어 응답을 입력해 보세요 (IME 안전)...',
                            'Schreibe hier deine eigene japanische Antwort (IME-sicher)...'
                          )}
                          className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                        />

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            data-testid="dialogue-produce-submit"
                            disabled={produceInput.trim().length === 0 || produceSubmitted}
                            onClick={() => {
                              const expectedPool = [
                                activeTurn.modelAnswerJa || activeTurn.japanese,
                                ...(activeTurn.expectedAnswers || []),
                              ].filter(Boolean);
                              const res = evaluatePracticeByObjective({
                                policy: 'open_application',
                                userInput: produceInput,
                                expectedAnswers: expectedPool,
                                uiLanguage: lang,
                              });
                              setProduceEval(res);
                              setProduceSubmitted(true);
                            }}
                            className="px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
                          >
                            {t3(lang, 'Submit My Response', '내 응답 제출', 'Antwort absenden')}
                          </button>

                          <button
                            type="button"
                            data-testid="dialogue-produce-spoken"
                            disabled={produceSubmitted}
                            onClick={() => {
                              setProduceSpokenDone(true);
                              setProduceSubmitted(true);
                              setProduceEval(null);
                            }}
                            className="px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-[#F6F1E6] dark:bg-slate-800 text-xs font-semibold text-stone-800 dark:text-slate-200 cursor-pointer"
                          >
                            {t3(
                              lang,
                              'Mark Spoken Rehearsal Done',
                              '말하기 리허설 완료 (자가 점검)',
                              'Mündliche Probe erledigt'
                            )}
                          </button>

                          <button
                            type="button"
                            data-testid="dialogue-produce-reveal"
                            onClick={() => {if (!produceSubmitted && !produceModelRevealed)setProduceAssisted(true);setProduceModelRevealed(v=>!v);}}
                            className="px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-700 dark:text-slate-300 cursor-pointer"
                          >
                            {produceModelRevealed
                              ? t3(lang, 'Hide Model Answer', '모범 답안 숨기기', 'Musterantwort ausblenden')
                              : t3(lang, 'Reveal Model Answer', '모범 답안 보기', 'Musterantwort zeigen')}
                          </button>

                          <button
                            type="button"
                            data-testid="dialogue-produce-skip"
                            disabled={produceSubmitted}
                            onClick={() => {
                              const advanceKey=scenarioSeed+':'+activeTurn.id;
                              if(advancingDialogue.current===advanceKey)return;
                              advancingDialogue.current=advanceKey;
                              const modelText = activeTurn.modelAnswerJa || activeTurn.japanese;
                              setScenarioLog((prev) => [
                                ...prev,
                                {
                                  partner: '',
                                  learnerResponse: '',
                                  modelAnswer: modelText,
                                  modelRevealed: produceModelRevealed,
                                  outcome: 'skipped',
                                },
                              ]);
                              onRecordDialogueTurn?.({
                                id: buildStableAttemptId('dlgt', scenarioSeed, `${activeTurn.id}-skip`, scenarioTurnIdx + 1),
                                scenarioId: activeScenario.id,
                                level: activeScenario.level,
                                turnId: activeTurn.id,
                                turnRole: 'learner_produce',
                                learnerInput: '',
                                modelAnswerJa: modelText,
                                modelRevealed: produceModelRevealed,
                                outcome: 'skipped',
                                timestamp: new Date().toISOString(),
                              });
                              onRecordPracticeActivity?.({
                                id: buildStableAttemptId('dlgp', scenarioSeed, `${activeTurn.id}-skip`, scenarioTurnIdx + 1),
                                format: 'interactive_dialogue',
                                completedAt: new Date().toISOString(),
                                level: activeScenario.level,
                                itemId: `${activeScenario.id}:${activeTurn.id}`,
                                outcomes: { skipped: 1 },
                                assistedCount: produceAssisted || produceModelRevealed ? 1 : 0,
                                totalItems: 1,
                              });
                              if (scenarioTurnIdx + 1 >= activeScenario.turns.length) {
                                onCompleteInteractiveDialogue?.(activeScenario.id);
                              }
                              setScenarioTurnIdx((t) => t + 1);
                              setProduceAssisted(false);
                              setDialogueTranslationUsed(showDialogueTranslations);
                              setProduceInput('');
                              setProduceSubmitted(false);
                              setProduceSpokenDone(false);
                              setProduceModelRevealed(false);
                              setProduceEval(null);
                            }}
                            className="px-3 py-2 rounded-xl text-xs font-semibold text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
                          >
                            {t3(lang, 'Skip Turn', '턴 건너뛰기', 'Schritt überspringen')}
                          </button>
                        </div>

                        {produceEval && (
                          <div
                            data-testid="dialogue-produce-feedback"
                            className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-xs space-y-1.5"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2 py-0.5 rounded border font-semibold ${getOutcomeBadgeStyle(produceEval.outcome)}`}
                              >
                                {getOutcomeLabel(produceEval.outcome, lang)}
                              </span>
                              <span className="text-stone-700 dark:text-slate-300">
                                {produceEval.feedback}
                              </span>
                            </div>
                          </div>
                        )}

                        {produceSpokenDone && !produceEval && (
                          <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200">
                            {t3(
                              lang,
                              'Marked for self-assessed spoken rehearsal. Compare with the reference model below if desired.',
                              '말하기 자가 점검(self_assessed)으로 기록 준비되었습니다. 아래 모범 발화와 비교해 보세요.',
                              'Als mündliche Selbstprüfung markiert. Vergleiche bei Bedarf mit dem Referenzmodell unten.'
                            )}
                          </div>
                        )}

                        {/* Model comparison & model audio are shown ONLY after explicit reveal or after learner submits */}
                        {(produceModelRevealed || produceSubmitted) &&
                          (activeTurn.modelAnswerJa || activeTurn.japanese) && (
                            <div
                              data-testid="dialogue-produce-model"
                              className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 text-xs flex items-start justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <div className="font-semibold text-emerald-900 dark:text-emerald-200">
                                  {t3(
                                    lang,
                                    'Reference Model Response (For Comparison)',
                                    '참고 모범 발화 (비교용)',
                                    'Referenz-Musterantwort (zum Vergleich)'
                                  )}
                                </div>
                                <div lang="ja" className="font-jp text-sm font-bold text-stone-900 dark:text-white">
                                  {activeTurn.modelAnswerJa || activeTurn.japanese}
                                </div>
                                <div lang={lang} className="text-stone-600 dark:text-slate-300">
                                  {t3(
                                    lang,
                                    activeTurn.modelAnswerEn || activeTurn.english,
                                    activeTurn.modelAnswerKo || activeTurn.korean,
                                    activeTurnDe?.modelAnswerDe ||
                                      activeTurnDe?.partnerDe ||
                                      getMissingTranslationNotice('de', 'practice')
                                  )}
                                </div>
                                <ul className="list-disc pl-4 text-xs leading-relaxed">
                                  {(lang==='ko'?activeTurn.rubricKo:lang==='de'?activeTurnDe?.rubricDe:activeTurn.rubricEn)?.map((criterion,i)=><li key={i}>{criterion}</li>)}
                                </ul>
                              </div>
                              <button
                                type="button"
                                data-testid="dialogue-produce-model-audio"
                                onClick={() =>
                                  speakJapaneseSentence(
                                    activeTurn.modelAnswerJa || activeTurn.japanese,
                                    appState.settings.audioSpeed,
                                    undefined,
                                    undefined,
                                    undefined,
                                    appState.settings.preferredVoiceURI
                                  )
                                }
                                aria-label={t3(
                                  lang,
                                  'Play model response audio',
                                  '모범 발화 듣기',
                                  'Musterantwort abspielen'
                                )}
                                className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-700 hover:bg-[#C83E2B] hover:text-white shrink-0 cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                      </div>
                    )}

                    {(activeTurn.role === 'partner' ||
                      (activeTurn.role === 'learner_produce' && produceSubmitted) ||
                      (activeTurn.role !== 'learner_produce' && scenarioPickedOpt !== null)) && (
                      <button
                        type="button"
                        data-testid="dialogue-next-turn"
                        onClick={() => {
                          const advanceKey=scenarioSeed+':'+activeTurn.id;
                          if(advancingDialogue.current===advanceKey)return;
                          advancingDialogue.current=advanceKey;
                          const modelText = activeTurn.modelAnswerJa || activeTurn.japanese;
                          let learnerResponse = '';
                          let turnOutcome: EvaluationOutcome = 'self_assessed';
                          let partnerLine = activeTurn.role==='partner' ? `${activeTurn.speakerJa}: ${activeTurn.japanese}` : '';
                          let replyLine: string | undefined;

                          if (activeTurn.role === 'partner') {
                            learnerResponse = '';
                            turnOutcome = 'self_assessed';
                          } else if (activeTurn.role === 'learner_branch' && activeTurn.branches) {
                            const chosen = activeTurn.branches.find((o) => o.id === scenarioPickedOpt);
                            if (chosen) {
                              learnerResponse = chosen.labelJa;
                              replyLine = `${chosen.replySpeakerJa}: ${chosen.replyJa}`;
                              turnOutcome =
                                chosen.appropriateness === 'natural'
                                  ? 'correct'
                                  : chosen.appropriateness === 'awkward_register'
                                    ? 'partial'
                                    : 'incorrect';
                            }
                          } else if (activeTurn.role === 'learner_cloze' && activeTurn.clozeOptions && scenarioPickedOpt) {
                            const pickedIdx = Number(scenarioPickedOpt.replace('cloze-', ''));
                            const pickedText = activeTurn.clozeOptions[pickedIdx] || '';
                            learnerResponse = `${activeTurn.blankBefore || ''}${pickedText}${activeTurn.blankAfter || ''}`;
                            turnOutcome = pickedIdx === activeTurn.clozeCorrectIndex ? 'correct' : 'incorrect';
                          } else if (activeTurn.role === 'learner_produce') {
                            partnerLine = '';
                            // STRICT: log ACTUAL learner input (never overwrite with modelAnswerJa!)
                            learnerResponse = produceInput.trim()
                              ? produceInput.trim()
                              : produceSpokenDone
                                ? t3(lang, '[Spoken rehearsal]', '[말하기 리허설 완료]', '[Mündliche Probe]')
                                : '';
                            turnOutcome = produceEval ? produceEval.outcome : 'self_assessed';
                          }

                          setScenarioLog((prev) => [
                            ...prev,
                            {
                              partner: partnerLine,
                              reply: replyLine,
                              learnerResponse,
                              modelAnswer: activeTurn.role === 'learner_produce' ? modelText : undefined,
                              modelRevealed: produceModelRevealed || produceSubmitted,
                              outcome: turnOutcome,
                            },
                          ]);

                          if (activeTurn.role !== 'partner') {
                            onRecordDialogueTurn?.({
                              id: buildStableAttemptId('dlgt', scenarioSeed, activeTurn.id, scenarioTurnIdx),
                              scenarioId: activeScenario.id,
                              level: activeScenario.level,
                              turnId: activeTurn.id,
                              turnRole: activeTurn.role,
                              learnerInput: learnerResponse,
                              modelAnswerJa: modelText,
                              modelRevealed: activeTurn.role==='learner_produce' && (produceModelRevealed || produceSubmitted),
                              outcome: turnOutcome,
                              timestamp: new Date().toISOString(),
                            });
                            onRecordPracticeActivity?.({
                              id: buildStableAttemptId('dlgp', scenarioSeed, activeTurn.id, scenarioTurnIdx),
                              format: 'interactive_dialogue',
                              completedAt: new Date().toISOString(),
                              level: activeScenario.level,
                              itemId: `${activeScenario.id}:${activeTurn.id}`,
                              outcomes: { [turnOutcome]: 1 },
                              assistedCount: (produceAssisted || (activeTurn.role==='learner_branch' && dialogueTranslationUsed)) ? 1 : 0,
                              totalItems: 1,
                            });
                          }

                          if (scenarioTurnIdx + 1 >= activeScenario.turns.length) {
                            onCompleteInteractiveDialogue?.(activeScenario.id);
                          }
                          setScenarioTurnIdx((t) => t + 1);
                          setProduceAssisted(false);
                          setDialogueTranslationUsed(showDialogueTranslations);
                          setScenarioPickedOpt(null);
                          setProduceInput('');
                          setProduceSubmitted(false);
                          setProduceSpokenDone(false);
                          setProduceModelRevealed(false);
                          setProduceEval(null);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                      >
                        {scenarioTurnIdx + 1 >= activeScenario.turns.length
                          ? t3(lang, 'Complete Scenario', '시나리오 완료', 'Szenario abschließen')
                          : t3(lang, 'Next Turn →', '다음 대화 턴 →', 'Nächster Schritt →')}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3">
                    <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                      {t3(
                        lang,
                        'Guided conversation completed! Completion records practice, not fluency.',
                        '가이드 대화를 마쳤습니다! 완료는 연습 기록이며 유창성 인증이 아닙니다.',
                        'Geführter Dialog abgeschlossen! Der Abschluss dokumentiert Übung, keine Sprachkompetenz.'
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setScenarioSeed(createAttemptSeed('dialogue'));
                        setScenarioStarted(true);
                        advancingDialogue.current='';
                        setProduceAssisted(false);
                        setDialogueTranslationUsed(showDialogueTranslations);
                        setScenarioTurnIdx(0);
                        setScenarioPickedOpt(null);
                        setProduceInput('');
                        setProduceSubmitted(false);
                        setProduceSpokenDone(false);
                        setProduceModelRevealed(false);
                        setProduceEval(null);
                        setScenarioLog([]);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, 'Replay', '다시 연습', 'Wiederholen')}
                    </button>
                  </div>
                )}

                {/* Honest Speaking Rehearsal & Local Mic Replay (No fake pronunciation score) */}
                <div className="pt-4 border-t border-[#E6DEC8] dark:border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-bold text-stone-900 dark:text-white flex items-center gap-1.5">
                      <Mic className="w-4 h-4 text-[#C83E2B]" />
                      <span>
                        {t3(
                          lang,
                          'Speaking Rehearsal & Self-Check (Local Only · No Automated Pronunciation Score)',
                          '발화 리허설 & 자가 점검 (로컬 전용 · 자동 발음 점수 없음)',
                          'Sprechprobe & Selbstprüfung (nur lokal · ohne automatische Aussprachewertung)'
                        )}
                      </span>
                    </div>
                    {isMicrophoneRecordingSupported() && (
                      <button
                        type="button"
                        onClick={handleToggleMic}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                          isRecording
                            ? 'bg-rose-600 text-white'
                            : 'bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200'
                        }`}
                      >
                        {isRecording
                          ? t3(lang, 'Stop Recording', '녹음 중지', 'Aufnahme stoppen')
                          : t3(lang, 'Record Local Rehearsal', '내 발화 녹음', 'Lokal aufnehmen')}
                      </button>
                    )}
                  </div>
                  {recorderErr && <div className="text-xs text-amber-700">{recorderErr}</div>}
                  {recordedUrl && (
                    <div className="flex items-center gap-2 text-xs">
                      <span>{recordedSec}s</span>
                      <audio controls src={recordedUrl} className="h-8" />
                    </div>
                  )}
                  <div className="space-y-1">
                    {(() => {
                      const rubricTurn = activeScenario.turns.find(
                        (t) => (t.rubricEn?.length || t.rubricKo?.length)
                      );
                      const defaultRubric =
                        lang === 'ko'
                          ? [
                              '상황과 상대방에 맞는 경어/말투를 유지했는지 확인했습니다.',
                              '핵심 일본어 문장을 소리 내어 또박또박 발화했습니다.',
                              '장음과 촉음의 리듬을 주의해 다시 한 번 따라 읽었습니다.',
                            ]
                          : lang === 'de'
                            ? [
                                'Passende Höflichkeitsstufe für die Gesprächssituation eingehalten.',
                                'Den japanischen Kernsatz laut und deutlich im natürlichen Tempo gesprochen.',
                                'Langvokale und Doppelkonsonanten sauber artikuliert.',
                              ]
                            : [
                                'Maintained appropriate politeness register for the setting.',
                                'Spoke the core Japanese response aloud clearly at natural pace.',
                                'Rehearsed long vowels and doubled consonants cleanly.',
                              ];
                      const deTurnRubric = rubricTurn
                        ? activeScenarioDe?.turnsDe?.[rubricTurn.id]?.rubricDe
                        : undefined;
                      const rubricItems =
                        lang === 'ko'
                          ? rubricTurn?.rubricKo || defaultRubric
                          : lang === 'de'
                            ? deTurnRubric && deTurnRubric.length > 0
                              ? deTurnRubric
                              : defaultRubric
                            : rubricTurn?.rubricEn || defaultRubric;
                      return rubricItems.map((crit: string, idx: number) => (
                        <label
                          key={idx}
                          className="flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={Boolean(speakingRubric[idx])}
                            onChange={(e) =>
                              setSpeakingRubric((prev) => ({ ...prev, [idx]: e.target.checked }))
                            }
                            className="accent-[#C83E2B]"
                          />
                          <span>{crit}</span>
                        </label>
                      ));
                    })()}
                  </div>
                </div>
              </section>
                );
              })()}
            </div>
          ) : (
            /* Preserved 20 Canonical A1 Dialogues */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <aside className="lg:col-span-4 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 space-y-1.5 max-h-[540px] overflow-y-auto">
                {UNIT_DIALOGUES.map((rawD) => {
                  const d = localizeDialogue(rawD, lang);
                  const selected = rawD.unitId === selectedA1DialogueId;
                  return (
                    <button
                      key={rawD.unitId}
                      type="button"
                      onClick={() => setSelectedA1DialogueId(rawD.unitId)}
                      className={`w-full text-left p-3 rounded-xl cursor-pointer ${
                        selected
                          ? 'bg-[#C83E2B] text-white'
                          : 'hover:bg-[#EFE9DC] dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200'
                      }`}
                    >
                      <div className={`text-[11px] font-mono-tabular ${selected ? 'text-rose-100' : 'text-stone-500'}`}>
                        {rawD.level} · {rawD.unitId}
                      </div>
                      <div className="text-xs font-bold truncate">{d.title}</div>
                    </button>
                  );
                })}
              </aside>
              {(() => {
                const rawD =
                  UNIT_DIALOGUES.find((d) => d.unitId === selectedA1DialogueId) || UNIT_DIALOGUES[0];
                const d = localizeDialogue(rawD, lang);
                return (
                  <section className="lg:col-span-8 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                          {d.title}
                        </h3>
                        <p className="text-xs text-stone-500">{d.setting}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onCompleteLegacyDialogue(rawD.unitId)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Mark Rehearsed', '대화 완료 표시', 'Als geübt markieren')}
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {d.lines.map((line, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 flex items-start justify-between gap-2"
                        >
                          <div>
                            <div className="text-[11px] font-bold text-[#C83E2B]">{line.speaker}</div>
                            <div lang="ja" className="font-jp text-sm font-semibold text-stone-900 dark:text-white">
                              {line.japanese}
                            </div>
                            <div className="text-xs text-stone-600 dark:text-slate-400">
                              {line.english}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              speakJapaneseSentence(
                                line.japanese,
                                appState.settings.audioSpeed,
                                undefined,
                                undefined,
                                undefined,
                                appState.settings.preferredVoiceURI
                              )
                            }
                            aria-label={t3(lang, 'Play line', '대사 듣기', 'Zeile abspielen')}
                            className="p-2 rounded-lg bg-white dark:bg-slate-800 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: INTEGRATED MIXED RETRIEVAL & HELD-OUT ASSESSMENTS */}
      {activeTab === 'mixed' && (
        <div className="space-y-5">
          <div className="inline-flex p-1 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 gap-1">
            <button
              type="button"
              onClick={() => setMixedSubView('mixed_runner')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                mixedSubView === 'mixed_runner'
                  ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white'
                  : 'text-stone-600 dark:text-slate-400'
              }`}
            >
              {t3(lang, 'Mixed Retrieval Session', '통합 인출 세션 (Mixed Retrieval)', 'Gemischte Abrufsitzung')}
            </button>
            <button
              type="button"
              data-testid="open-assessments-subtab"
              onClick={() => setMixedSubView('assessments')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                mixedSubView === 'assessments'
                  ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white'
                  : 'text-stone-600 dark:text-slate-400'
              }`}
            >
              {t3(lang, 'Held-Out Assessments (602 Items)', '비공개 전이 평가 (602문항)', 'Unabhängige Tests (602 Aufgaben)')}
            </button>
          </div>

          {mixedSubView === 'mixed_runner' ? (
            <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
                <div>
                  <div className="text-xs font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                    {t3(
                      lang,
                      `${scopeLevel} Mixed Retrieval Session · Zero Held-Out Leakage`,
                      `${scopeLevel} 통합 인출 세션 · 비공개 평가 문항 완전 분리`,
                      `${scopeLevel} Gemischte Abrufsitzung · strikt getrennt von Prüfungen`
                    )}
                  </div>
                  <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(
                      lang,
                      `Item ${Math.min(mixedIndex + 1, mixedItems.length)} of ${mixedItems.length} · Correct ${mixedScore.correct}/${mixedScore.completed}`,
                      `진행: ${Math.min(mixedIndex + 1, mixedItems.length)} / ${mixedItems.length} · 정답 ${mixedScore.correct}/${mixedScore.completed}`,
                      `Aufgabe ${Math.min(mixedIndex + 1, mixedItems.length)} von ${mixedItems.length} · Richtig ${mixedScore.correct}/${mixedScore.completed}`
                    )}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label={t3(lang, 'Session item count', '세션 문항 수 선택', 'Aufgabenanzahl pro Sitzung')}
                    className="inline-flex items-center p-0.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 gap-0.5 text-[11px]"
                  >
                    {[6, 8, 10, 12].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        data-mixed-size={sz}
                        onClick={() => handleStartFreshMixed(scopeLevel, sz)}
                        className={`px-2 py-1 rounded-md font-mono-tabular font-semibold cursor-pointer ${
                          mixedSessionSize === sz
                            ? 'bg-[#FCFBF7] dark:bg-slate-900 text-stone-900 dark:text-white'
                            : 'text-stone-600 dark:text-slate-400'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    data-testid="new-varied-mixed-session"
                    onClick={() => handleStartFreshMixed(scopeLevel, mixedSessionSize)}
                    className="px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'New Varied Session', '새 변형 세션 시작', 'Neue gemischte Sitzung')}
                  </button>
                </div>
              </div>

              {currentMixed ? (
                <div className="space-y-4" data-mixed-item-id={currentMixed.id}>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-[#F6F1E6] dark:bg-slate-800 font-mono-tabular font-semibold uppercase">
                      {currentMixed.kind === 'typed_recall'
                        ? t3(lang, 'Typed Recall', '직접 입력', 'Schreiben')
                        : currentMixed.kind === 'dictation'
                          ? t3(lang, 'Dictation', '받아쓰기', 'Diktat')
                          : currentMixed.kind === 'listening_comprehension'
                            ? t3(lang, 'Listening', '듣기 이해', 'Hörverständnis')
                            : currentMixed.kind === 'particle_cloze'
                              ? t3(lang, 'Particle Cloze', '조사 빈칸', 'Partikel-Lücke')
                              : currentMixed.kind === 'grammar_cloze'
                                ? t3(lang, 'Grammar Cloze', '문법 빈칸', 'Grammatik-Lücke')
                                : currentMixed.kind === 'transformation'
                                  ? t3(lang, 'Transformation', '문장 변환', 'Umformung')
                                  : t3(lang, 'Error Correction', '오류 수정', 'Fehlerkorrektur')}
                    </span>
                    <span className="text-stone-500">{currentMixed.level}</span>
                  </div>

                  <div className="text-sm sm:text-base font-bold text-stone-900 dark:text-white">
                    {currentMixed.prompt}
                  </div>

                  {currentMixed.audioJa && (
                    <button
                      type="button"
                      onClick={() =>
                        speakJapaneseSentence(
                          currentMixed.audioJa!,
                          appState.settings.audioSpeed,
                          undefined,
                          undefined,
                          undefined,
                          appState.settings.preferredVoiceURI
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{t3(lang, 'Play Japanese Audio', '일본어 음성 듣기', 'Japanisches Audio abspielen')}</span>
                    </button>
                  )}

                  {currentMixed.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {permuteOptions(currentMixed.options, mixedSeed, currentMixed.id).map((opt) => (
                        <button
                          key={opt.logicalIndex}
                          type="button"
                          disabled={Boolean(mixedChecked)}
                          onClick={() => setMixedOptionPicked(opt.logicalIndex)}
                          className={`p-3 rounded-xl border text-left font-jp text-sm cursor-pointer ${
                            mixedOptionPicked === opt.logicalIndex
                              ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                              : 'bg-white dark:bg-slate-950 border-[#DFD6C7] dark:border-slate-700'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <JapaneseInput
                      type="text"
                      lang="ja"
                      disabled={Boolean(mixedChecked)}
                      value={mixedInput}
                      onValueChange={setMixedInput}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && isSafeToSubmitOnEnter(e)) {
                          handleCheckMixedItem(e.currentTarget.value);
                        }
                      }}
                      placeholder={t3(
                        lang,
                        'Type your Japanese answer...',
                        '일본어 답안을 입력하세요...',
                        'Japanische Antwort eingeben...'
                      )}
                      className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
                    />
                  )}

                  <div className="flex items-center gap-3">
                    {!mixedChecked ? (
                      <>
                        <button
                          type="button"
                          data-testid="mixed-check-btn"
                          onClick={() => handleCheckMixedItem()}
                          className="px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                        >
                          {t3(lang, 'Check Answer', '확인', 'Antwort prüfen')}
                        </button>
                        <button
                          type="button"
                          data-testid="mixed-skip-btn"
                          onClick={handleSkipMixedItem}
                          className="px-3.5 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-600 dark:text-slate-300 cursor-pointer"
                        >
                          {t3(lang, 'Skip', '건너뛰기', 'Überspringen')}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        data-testid="mixed-next-btn"
                        onClick={() => {
                          setMixedIndex((i) => i + 1);
                          setMixedInput('');
                          setMixedOptionPicked(null);
                          setMixedChecked(null);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                      >
                        {t3(lang, 'Next Item →', '다음 문항 →', 'Nächste Aufgabe →')}
                      </button>
                    )}
                  </div>

                  {mixedChecked && (
                    <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 text-xs space-y-1.5">
                      <div className="flex items-center gap-2 font-bold">
                        <span
                          className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getOutcomeBadgeStyle(mixedChecked.outcome)}`}
                        >
                          {getOutcomeLabel(mixedChecked.outcome, lang)}
                        </span>
                        <span className="font-jp">{mixedChecked.expected}</span>
                      </div>
                      <p className="text-stone-600 dark:text-slate-300">{mixedChecked.feedback}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                  <div className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    {t3(
                      lang,
                      `Mixed Retrieval Session Complete! (${mixedScore.correct} / ${mixedScore.completed})`,
                      `통합 인출 세션 완료! (${mixedScore.correct} / ${mixedScore.completed})`,
                      `Gemischte Abrufsitzung abgeschlossen! (${mixedScore.correct} / ${mixedScore.completed})`
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleStartFreshMixed(scopeLevel)}
                    className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Start Another Mixed Session', '새 세션 다시 시작', 'Neue Sitzung starten')}
                  </button>
                </div>
              )}
            </section>
          ) : (
            <div data-assessment=""><AssessmentsView
              appState={appState}
              embedded
              initialTab={initialAssessmentTab}
              initialUnitId={initialAssessmentUnitId}
              onSaveAssessmentAttempt={onSaveAssessmentAttempt}
              onApplyAcademyFocus={onApplyAcademyFocus}
              onSaveCheckpoint={onSaveCheckpoint}
              onClearCheckpoint={onClearCheckpoint}
            /></div>
          )}
        </div>
      )}
    </div>
  );
};
