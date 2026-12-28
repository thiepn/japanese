import { ReturnToPlan } from "../../../Learning";
import { normalizeListeningProgress } from '../utils/listeningProgress';
import { ListeningLab } from './ListeningLab';
import { ListeningDepthStudio } from './ListeningDepthStudio';
import { ReadingRecallLab } from './ReadingRecallLab';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FilePlus2,
  Headphones,
  Languages,
  Mic,
  PenLine,
  Pickaxe,
  Play,
  Square,
  Timer,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  READING_ACADEMY_PASSAGES,
  READING_COLLECTION_LABELS,
  ReadingBlock,
  ReadingGenre,
  ReadingPassage,
} from '../data/readings';
import {
  ALL_LEVELS,
  LearnerSettings,
  LevelId,
  MinedSentenceItem,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  ReadingCollection,
  ReadingFluencyRecord,
  ReadingMode,
  ReadingWritingDraftRecord,
  UiLanguage,
} from '../types/curriculum';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import {
  cancelSpeech,
  isAudioGenerationCurrent,
  playJapaneseChime,
  speakJapaneseSentence,
} from '../utils/audio';
import { isLanguageBridgeEnabled, t3 } from '../utils/i18n';
import {
  getMissingTranslationNotice,
  getReadingBlockDeOverlay,
  getReadingProductionDeOverlay,
} from '../utils/localePacks';
import { buildStableAttemptId } from '../utils/interactionSafety';
import { CharacterInspectorResult, inspectTokenOrCharacter } from '../utils/linguistics';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import { getLocalDateString } from '../utils/srs';
import { createAttemptSeed, permuteOptions } from '../utils/optionPermutation';
import { getReadingProductionPromptForPassage } from '../data/supplementaryPractice';
import { CopyButton } from './CopyButton';
import { JapaneseTextarea } from './JapaneseInput';
import { CharacterPopover } from './CharacterPopover';
import { FuriganaText } from './FuriganaText';
import { HankoSeal, WagaraPattern } from './JapaneseMotifs';
import {
  LocalRecordingController,
  isMicrophoneRecordingSupported,
  startLocalMicRecording,
} from '../utils/recorder';
import { parseAnnotatedJapanese } from '../utils/furigana';
import {
  localizeReadingDiscourseNote,
  localizeReadingGrammarHighlight,
  localizeReadingPassageMeta,
  localizeReadingQuestion,
  localizeReadingSpeaker,
} from '../data/readingQuizzesKoreanOverlay';
import { localizeRegister } from '../data/bilingualGlossary';

export interface ReadingAttemptMeta {
  translationRevealed: boolean;
  assistanceUsed: boolean;
  mode: ReadingMode;
  lastBlockIndex?: number;
}

interface ReadingAcademyViewProps {
  appState: PersistedAppState;
  initialReadingId?: string;
  initialBlockIndex?: number;
  embedded?: boolean;
  onUpdateReadingCourse: (level: LevelId) => void;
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
  onAddPersonalText?: (title: string, rawText: string) => void;
  onDeletePersonalText?: (id: string, removeMinedChildren: boolean) => void;
  onLogReadingFluency?: (record: ReadingFluencyRecord) => void;
  onSaveReadingPosition?: (readingId: string, blockIndex: number) => void;
  onSaveReadingWritingDraft?: (draft: ReadingWritingDraftRecord) => void;
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  onSaveCheckpoint?: (cp: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (checkpointId: string) => void;
  onUpdateSettings?: (partial: Partial<LearnerSettings>) => void;
}

const GENRE_LABELS: Record<'ALL' | ReadingGenre, { en: string; ko: string; de: string }> = {
  ALL: { en: 'All Genres', ko: '전체 장르', de: 'Alle Genres' },
  dialogue: { en: 'Dialogues', ko: '대화문', de: 'Dialoge' },
  everyday: { en: 'Everyday Texts', ko: '실생활 지문', de: 'Alltagstexte' },
  journal: { en: 'Journals', ko: '일기·에세이', de: 'Tagebücher' },
  workplace: { en: 'Workplace & Email', ko: '업무·이메일', de: 'Beruf & E-Mail' },
  essay: { en: 'Essays & News', ko: '칼럼·기사', de: 'Essays & Artikel' },
  literary: { en: 'Literary Prose', ko: '문학 산문', de: 'Literarische Prosa' },
};

function getBlockTranslation(
  readingId: string,
  block: ReadingBlock,
  targetLang: UiLanguage,
  suppressNotice = false
): string {
  if (targetLang === 'ko') {
    if (block.korean && block.korean.trim().length > 0) return block.korean;
    return suppressNotice ? '' : getMissingTranslationNotice('ko', 'readings');
  }
  if (targetLang === 'de') {
    const de = getReadingBlockDeOverlay(`${readingId}:${block.id}`) || block.german;
    if (de && de.trim().length > 0) return de;
    return suppressNotice ? '' : getMissingTranslationNotice('de', 'readings');
  }
  return block.english;
}

export const ReadingAcademyView: React.FC<ReadingAcademyViewProps> = ({
  appState,
  initialReadingId,
  initialBlockIndex,
  embedded = false,
  onUpdateReadingCourse,
  onCompleteReadingAssessment,
  onToggleSaveReading,
  onMineSentence,
  onRecordMistake,
  onOpenUnitGrammar,
  onAddPersonalText,
  onDeletePersonalText,
  onLogReadingFluency,
  onSaveReadingPosition,
  onSaveReadingWritingDraft,
  onRecordPracticeActivity,
  onSaveCheckpoint,
  onClearCheckpoint,
  onUpdateSettings,
}) => {
  const { comparisonLang, version: packVersion } = useLocale();
  useLocalePack('readings');

  const lang: UiLanguage = appState.settings.uiLanguage || 'en';
  const activeReadingCourse =
    appState.settings.academyFocus?.readingCourse || appState.settings.selectedLevel;
  const recallCheckpoint = appState.sessionCheckpoints?.['active-retell'] as ResumableSessionCheckpoint|undefined;
  const listeningRoute=useRef(new URLSearchParams(location.search).get("lab")==="1").current;
  const [showRecallLab,setShowRecallLab] = useState(()=> {
    const params=new URLSearchParams(location.search);
    return params.get('retell')==='1'||params.get('checkpoint')==='active-retell'||(!params.has('checkpoint')&&Boolean(initialReadingId&&recallCheckpoint?.readingId===initialReadingId));
  });
  const lastReadingRequest=useRef(initialReadingId);
  useEffect(()=>{
    if(lastReadingRequest.current===initialReadingId)return;
    lastReadingRequest.current=initialReadingId;
    if(initialReadingId && recallCheckpoint?.readingId===initialReadingId && new URLSearchParams(location.search).get('checkpoint')!=='active-reading')setShowRecallLab(true);
  },[initialReadingId]);
  const [showJapaneseQuizPrompts, setShowJapaneseQuizPrompts] = useState<boolean>(false);
  const [productionSavedNotice, setProductionSavedNotice] = useState<boolean>(false);

  const requestedLevel=READING_ACADEMY_PASSAGES.find(r=>r.level===new URLSearchParams(location.search).get('level'))?.level;
  const [levelFilter, setLevelFilter] = useState<'ALL' | LevelId>(requestedLevel??'ALL');
  const [genreFilter, setGenreFilter] = useState<'ALL' | ReadingGenre>('ALL');
  const [collectionFilter, setCollectionFilter] = useState<'ALL' | ReadingCollection>('ALL');
  const [selectedReadingId, setSelectedReadingId] = useState<string>(() => {
    if (!initialReadingId) return READING_ACADEMY_PASSAGES.find(r=>r.level===requestedLevel)?.id??READING_ACADEMY_PASSAGES[0].id;
    const matched = READING_ACADEMY_PASSAGES.find(
      (r) => r.id === initialReadingId || r.unitId === initialReadingId
    );
    return matched ? matched.id : READING_ACADEMY_PASSAGES[0].id;
  });
  useEffect(()=>{
    if(new URLSearchParams(location.search).get('section')==='reading'){
      history.replaceState({...history.state, passage:selectedReadingId},'')
    }
  },[selectedReadingId])
  const [mobileDetailOpen, setMobileDetailOpen] = useState<boolean>(() => Boolean(initialReadingId));
  const [readingMode, setReadingMode] = useState<ReadingMode>(
    appState.settings.preferredReadingMode || 'intensive'
  );
  const [showFurigana, setShowFurigana] = useState<boolean>(
    appState.settings.preferredReadingMode === 'extensive'
      ? false
      : appState.settings.furiganaMode !== 'always_off'
  );
  const translationPref = appState.settings.translationLanguage || 'en';
  const [showTranslations, setShowTranslations] = useState<boolean>(
    appState.settings.preferredReadingMode === 'extensive'
      ? false
      : translationPref !== 'hidden'
  );
  const [translationRevealedDuringAttempt, setTranslationRevealedDuringAttempt] = useState<boolean>(
    appState.settings.preferredReadingMode === 'extensive'
      ? false
      : translationPref !== 'hidden'
  );
  const [furiganaUsedDuringAttempt, setFuriganaUsedDuringAttempt] = useState(showFurigana);
  const quizSubmitLock = useRef(false);
  const [showKoreanNote, setShowKoreanNote] = useState<boolean>(
    isLanguageBridgeEnabled(appState.settings)
  );
  const [shadowingMode, setShadowingMode] = useState<boolean>(false);
  const [playingBlockIdx, setPlayingBlockIdx] = useState<number | null>(null);
  const [lastInteractedBlockIdx, setLastInteractedBlockIdx] = useState<number>(
    initialBlockIndex ?? 0
  );
  const [isPlayingFull, setIsPlayingFull] = useState<boolean>(false);
  const [audioErrorNotice, setAudioErrorNotice] = useState<string | null>(null);
  const playbackAbortRef = useRef<boolean>(false);
  const playbackTimerRef = useRef<number | null>(null);

  const [inspectedData, setInspectedData] = useState<CharacterInspectorResult | null>(null);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizSeed, setQuizSeed] = useState<string>(() => {
    const matched = initialReadingId
      ? READING_ACADEMY_PASSAGES.find(
          (r) => r.id === initialReadingId || r.unitId === initialReadingId
        )
      : undefined;
    return createAttemptSeed(`reading-${matched?.id || READING_ACADEMY_PASSAGES[0].id}`);
  });

  // Reading Fluency Timer state (honest timed fluency log, never faking comprehension)
  const [fluencyStartMs, setFluencyStartMs] = useState<number | null>(null);
  const [fluencyElapsedSec, setFluencyElapsedSec] = useState<number>(0);

  // Reading-Based Production Panel state
  const [productionDraft, setProductionDraft] = useState<string>('');
  const [productionRubric, setProductionRubric] = useState<Record<number, boolean>>({});
  const [showProductionModel, setShowProductionModel] = useState<boolean>(false);

  // Spec §53: Personal Text Import state
  const [showPersonalImport, setShowPersonalImport] = useState<boolean>(false);
  const [importTitle, setImportTitle] = useState<string>('');
  const [importBody, setImportBody] = useState<string>('');
  const [activePersonalId, setActivePersonalId] = useState<string | null>(null);

  // Spec §57: Optional Local Microphone Shadowing Recorder
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedDurationSec, setRecordedDurationSec] = useState<number>(0);
  const [recorderError, setRecorderError] = useState<string | null>(null);
  const recorderCtrlRef = useRef<LocalRecordingController | null>(null);

  useEffect(() => {
    if (initialReadingId) {
      const matched = READING_ACADEMY_PASSAGES.find(
        (r) => r.id === initialReadingId || r.unitId === initialReadingId
      );
      if (matched) {
        setSelectedReadingId(matched.id);
        setActivePersonalId(null);
        setLevelFilter('ALL');
        setGenreFilter('ALL');
        setCollectionFilter('ALL');
        setMobileDetailOpen(true);
      }
    }
  }, [initialReadingId]);

  const recordedAudioUrlRef = useRef<string | null>(null);
  useEffect(() => {
    recordedAudioUrlRef.current = recordedAudioUrl;
  }, [recordedAudioUrl]);

  useEffect(() => {
    return () => {
      playbackAbortRef.current = true;
      if (playbackTimerRef.current !== null) {
        window.clearTimeout(playbackTimerRef.current);
        playbackTimerRef.current = null;
      }
      cancelSpeech();
      recorderCtrlRef.current?.stop();
      if (recordedAudioUrlRef.current) {
        URL.revokeObjectURL(recordedAudioUrlRef.current);
        recordedAudioUrlRef.current = null;
      }
    };
  }, []);

  const handleToggleMicRecord = async () => {
    setRecorderError(null);
    if (isRecording) {
      recorderCtrlRef.current?.stop();
      recorderCtrlRef.current = null;
      setIsRecording(false);
      return;
    }
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }
    const ctrl = await startLocalMicRecording(
      (url, sec) => {
        setRecordedAudioUrl(url);
        setRecordedDurationSec(sec);
        setIsRecording(false);
      },
      (msg) => {
        setRecorderError(msg);
        setIsRecording(false);
      },
      lang
    );
    if (ctrl) {
      recorderCtrlRef.current = ctrl;
      setIsRecording(true);
    }
  };

  const personalTexts = appState.personalTexts || [];
  const activePersonalText = activePersonalId
    ? personalTexts.find((p) => p.id === activePersonalId) || null
    : null;

  const filteredPassages = useMemo(() => {
    return READING_ACADEMY_PASSAGES.filter((p) => {
      if (levelFilter !== 'ALL' && p.level !== levelFilter) return false;
      if (genreFilter !== 'ALL' && p.genre !== genreFilter) return false;
      if (collectionFilter !== 'ALL' && p.collection !== collectionFilter) return false;
      return true;
    });
  }, [levelFilter, genreFilter, collectionFilter]);

  // Honest empty-filter semantics: never silently substitute an unrelated passage when filteredPassages is empty
  const activePassageRaw = useMemo(() => {
    const found = filteredPassages.find((p) => p.id === selectedReadingId);
    if (found) return found;
    return filteredPassages[0] || null;
  }, [filteredPassages, selectedReadingId]);

  const activePassage = useMemo(
    () => (activePassageRaw ? localizeReadingPassageMeta(activePassageRaw, lang) : null),
    [activePassageRaw, lang, packVersion]
  );

  const activePassageId = activePassage?.id || null;

  useEffect(() => {
    playbackAbortRef.current = true;
    if (playbackTimerRef.current !== null) {
      window.clearTimeout(playbackTimerRef.current);
      playbackTimerRef.current = null;
    }
    cancelSpeech();
    setIsPlayingFull(false);
    setPlayingBlockIdx(null);
    setAudioErrorNotice(null);
    if (!activePassage) return;
    const savedCp = appState.sessionCheckpoints?.['active-reading'] as
      | ResumableSessionCheckpoint
      | undefined;
    const restoredSelections =
      savedCp && savedCp.readingId === activePassage.id && savedCp.readingQuizSelections
        ? savedCp.readingQuizSelections
        : {};
    setSelectedAnswers(restoredSelections);
    setQuizSubmitted(false);
    quizSubmitLock.current = false;
    setQuizSeed(createAttemptSeed(`reading-${activePassage.id}`));
    const resumed = savedCp?.readingId === activePassage.id;
    setTranslationRevealedDuringAttempt(showTranslations || (resumed && savedCp?.readingTranslationAssisted === true));
    setFuriganaUsedDuringAttempt(showFurigana || (resumed && savedCp?.readingFuriganaAssisted === true));
    setFluencyStartMs(null);
    setFluencyElapsedSec(0);
    setProductionSavedNotice(false);
    const persistedDraft = appState.readingWritingDrafts?.[activePassage.id];
    setProductionDraft(persistedDraft?.draft || '');
    const rubricMap: Record<number, boolean> = {};
    if (persistedDraft?.checkedRubric) {
      for (const idx of persistedDraft.checkedRubric) rubricMap[idx] = true;
    }
    setProductionRubric(rubricMap);
    setShowProductionModel(Boolean(persistedDraft?.modelRevealed));
    const savedBlock = (appState.readingAssessments || {})[activePassage.id]?.lastBlockIndex;
    setLastInteractedBlockIdx(
      typeof initialBlockIndex === 'number'
        ? initialBlockIndex
        : savedCp && savedCp.readingId === activePassage.id && typeof savedCp.readingBlockIndex === 'number'
          ? savedCp.readingBlockIndex
          : savedBlock ?? 0
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePassageId]);

  // Persist reading session checkpoint for seamless continuity
  useEffect(() => {
    if (listeningRoute || showRecallLab || !onSaveCheckpoint || !activePassage) return;
    if (
      lastInteractedBlockIdx > 0 ||
      Object.keys(selectedAnswers).length > 0 ||
      productionDraft.trim().length > 0
    ) {
      onSaveCheckpoint({
        id: 'active-reading',
        kind: 'reading',
        updatedAt: new Date().toISOString(),
        titleEn: `${activePassage.level} Reading: ${activePassage.title}`,
        titleKo: `${activePassage.level} 독해: ${activePassage.title}`,
        titleDe: `${activePassage.level} Lesen: ${activePassage.title}`,
        level: activePassage.level,
        unitId: activePassage.unitId,
        readingId: activePassage.id,
        readingBlockIndex: lastInteractedBlockIdx,
        readingMode,
        readingTranslationAssisted: translationRevealedDuringAttempt || showTranslations,
        readingFuriganaAssisted: furiganaUsedDuringAttempt || showFurigana,
        readingQuizSelections: Object.keys(selectedAnswers).length > 0 ? selectedAnswers : undefined,
      });
    }
  }, [
    showRecallLab,
    activePassage,
    lastInteractedBlockIdx,
    readingMode,
    selectedAnswers,
    productionDraft,
    translationRevealedDuringAttempt, showTranslations, furiganaUsedDuringAttempt, showFurigana,
    onSaveCheckpoint,
  ]);

  useEffect(() => {
    if (showTranslations) {
      setTranslationRevealedDuringAttempt(true);
    }
  }, [showTranslations]);
  useEffect(() => { if (showFurigana) setFuriganaUsedDuringAttempt(true); }, [showFurigana]);

  useEffect(() => {
    if (fluencyStartMs === null) return;
    const id = window.setInterval(() => {
      setFluencyElapsedSec(Math.max(1, Math.round((Date.now() - fluencyStartMs) / 1000)));
    }, 500);
    return () => window.clearInterval(id);
  }, [fluencyStartMs]);

  const handleToggleReadingMode = (nextMode: ReadingMode) => {
    setReadingMode(nextMode);
    onUpdateSettings?.({ preferredReadingMode: nextMode });
    if (nextMode === 'extensive') {
      setShowTranslations(false);
      setShowFurigana(false);
    } else {
      setShowFurigana(appState.settings.furiganaMode !== 'always_off');
      if (translationPref !== 'hidden') {
        setShowTranslations(true);
      }
    }
  };

  const passageCharCount = useMemo(
    () =>
      activePassage
        ? activePassage.blocks.reduce(
            (sum, b) => sum + b.japanese.replace(/[\s。、「」！？・]/g, '').length,
            0
          )
        : 0,
    [activePassage]
  );

  const passageFluencyLogs = useMemo(
    () =>
      activePassage
        ? (appState.readingFluencyLogs || []).filter((l) => l.readingId === activePassage.id)
        : [],
    [appState.readingFluencyLogs, activePassage]
  );

  const productionPrompt = useMemo(
    () => (activePassageRaw ? getReadingProductionPromptForPassage(activePassageRaw) : null),
    [activePassageRaw]
  );

  const productionPromptDe = useMemo(
    () => (lang === 'de' && activePassage ? getReadingProductionDeOverlay(activePassage.id) : undefined),
    [lang, activePassage, packVersion]
  );

  const handleFinishFluencyTimer = () => {
    if (fluencyStartMs === null || !activePassage) return;
    const elapsedSeconds = Math.max(2, Math.round((Date.now() - fluencyStartMs) / 1000));
    const charsPerMinute = Math.round((passageCharCount / elapsedSeconds) * 60);
    const record: ReadingFluencyRecord = {
      id: `fl-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      readingId: activePassage.id,
      level: activePassage.level,
      mode: readingMode,
      elapsedSeconds,
      charCount: passageCharCount,
      charsPerMinute,
      assisted: translationRevealedDuringAttempt || showFurigana,
      rereadNumber: passageFluencyLogs.length + 1,
      completedAt: new Date().toISOString(),
    };
    onLogReadingFluency?.(record);
    setFluencyStartMs(null);
    setFluencyElapsedSec(elapsedSeconds);
  };

  const isSaved = activePassage ? (appState.savedReadingIds || []).includes(activePassage.id) : false;
  const existingAssessment = activePassage
    ? (appState.readingAssessments || {})[activePassage.id]
    : undefined;
  const isLegacyCompleted = activePassage
    ? (appState.completedDialogues || []).includes(activePassage.id)
    : false;
  const isCompleted = Boolean(existingAssessment?.passed || isLegacyCompleted);

  const minedJapaneseSet = useMemo(
    () => new Set((appState.minedSentences || []).map((m) => m.japanese)),
    [appState.minedSentences]
  );

  const stopPlayback = () => {
    playbackAbortRef.current = true;
    if (playbackTimerRef.current !== null) {
      window.clearTimeout(playbackTimerRef.current);
      playbackTimerRef.current = null;
    }
    cancelSpeech();
    setIsPlayingFull(false);
    setPlayingBlockIdx(null);
  };

  const playBlock = (block: ReadingBlock, idx: number) => {
    if (!activePassage) return;
    stopPlayback();
    setAudioErrorNotice(null);
    setPlayingBlockIdx(idx);
    setLastInteractedBlockIdx(idx);
    onSaveReadingPosition?.(activePassage.id, idx);
    const token = speakJapaneseSentence(
      block.japanese,
      appState.settings.audioSpeed,
      undefined,
      () => {
        if (!isAudioGenerationCurrent(token)) return;
        setPlayingBlockIdx(null);
      },
      () => {
        if (!isAudioGenerationCurrent(token)) return;
        setPlayingBlockIdx(null);
        setAudioErrorNotice(
          t3(
            lang,
            'Japanese audio playback was unavailable on this browser/voice.',
            '이 기기에서 일본어 음성 재생에 실패했습니다. 설정에서 음성을 확인해 주세요.',
            'Die japanische Audiowiedergabe ist in diesem Browser/mit dieser Stimme nicht verfügbar.'
          )
        );
      },
      appState.settings.preferredVoiceURI
    );
  };

  const playFullPassage = () => {
    if (!activePassage) return;
    if (isPlayingFull) {
      stopPlayback();
      return;
    }
    stopPlayback();
    setAudioErrorNotice(null);
    playbackAbortRef.current = false;
    setIsPlayingFull(true);

    const speakNext = (idx: number) => {
      if (playbackAbortRef.current || idx >= activePassage.blocks.length) {
        setIsPlayingFull(false);
        setPlayingBlockIdx(null);
        return;
      }
      setPlayingBlockIdx(idx);
      const token = speakJapaneseSentence(
        activePassage.blocks[idx].japanese,
        appState.settings.audioSpeed,
        undefined,
        () => {
          if (playbackAbortRef.current || !isAudioGenerationCurrent(token)) return;
          const pauseMs = shadowingMode ? 2400 : 450;
          playbackTimerRef.current = window.setTimeout(() => {
            playbackTimerRef.current = null;
            if (playbackAbortRef.current || !isAudioGenerationCurrent(token)) return;
            speakNext(idx + 1);
          }, pauseMs);
        },
        () => {
          if (!isAudioGenerationCurrent(token)) return;
          setIsPlayingFull(false);
          setPlayingBlockIdx(null);
          setAudioErrorNotice(
            t3(
              lang,
              'Audio synthesis encountered an error and stopped sequential playback.',
              '음성 합성에 오류가 발생해 전체 재생을 멈췄습니다.',
              'Fehler bei der Sprachsynthese; die fortlaufende Wiedergabe wurde angehalten.'
            )
          );
        },
        appState.settings.preferredVoiceURI
      );
    };

    speakNext(0);
  };

  const handleSubmitQuiz = () => {
    if (quizSubmitted || quizSubmitLock.current || !activePassage || !activePassage.questions.every(q => typeof selectedAnswers[q.id] === 'number')) return;
    quizSubmitLock.current = true;
    let correctCount = 0;
    for (const q of activePassage.questions) {
      const chosen = selectedAnswers[q.id];
      if (chosen === q.correctIndex) {
        correctCount++;
      } else {
        const locQ = localizeReadingQuestion(q, lang);
        onRecordMistake({
          academy: 'reading',
          level: activePassage.level,
          sourceId: activePassage.id,
          prompt: `[${activePassage.title}] ${locQ.question}`,
          userAnswer:
            typeof chosen === 'number'
              ? locQ.options[chosen]
              : t3(lang, '(Unanswered)', '(미응답)', '(Unbeantwortet)'),
          expectedAnswer: locQ.options[q.correctIndex],
          explanation: locQ.explanation,
        });
      }
    }
    setQuizSubmitted(true);
    const passed =
      activePassage.questions.length > 0 &&
      correctCount / activePassage.questions.length >= 0.6;
    playJapaneseChime(
      passed ? 'complete' : 'again',
      appState.settings.soundEffectsEnabled
    );
    onCompleteReadingAssessment(activePassage, correctCount, activePassage.questions.length, {
      translationRevealed: translationRevealedDuringAttempt || showTranslations,
      assistanceUsed: translationRevealedDuringAttempt || showTranslations || showFurigana || furiganaUsedDuringAttempt,
      mode: readingMode,
      lastBlockIndex: lastInteractedBlockIdx,
    });
    onClearCheckpoint?.('active-reading');
  };

  const allQuestionsAnswered = activePassage
    ? activePassage.questions.every((q) => typeof selectedAnswers[q.id] === 'number')
    : false;

  const completedCount = useMemo(() => {
    const set = new Set<string>(appState.completedDialogues || []);
    for (const [id, rec] of Object.entries(appState.readingAssessments || {})) {
      if (rec.passed) set.add(id);
    }
    return set.size;
  }, [appState.completedDialogues, appState.readingAssessments]);

  if(listeningRoute&&new URLSearchParams(location.search).get('depth')==='1')return <div className="jp-page space-y-4"><button type="button" className="r74-return" onClick={()=>window.japaneseNavigate('/?module=bunshou&section=reading&lab=1')}>{t3(lang,'Listening Lab','듣기 연습','Hörlabor')}</button><ListeningDepthStudio onSave={onSaveCheckpoint} onClear={onClearCheckpoint} appState={appState} lang={lang} level={activeReadingCourse} onRecord={onRecordPracticeActivity}/><ReturnToPlan/></div>;
  if(listeningRoute)return <div className="jp-page space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold">{t3(lang,"Listening Lab","듣기 연습","Hörlabor")}</h1><button type="button" className="r74-return" onClick={()=>window.japaneseNavigate("/?module=bunshou&section=reading")}>{t3(lang,"Reading Academy","독해 아카데미","Leseakademie")}</button></div><ListeningLab checkpoint={appState.sessionCheckpoints?.['active-listening-lab'] as ResumableSessionCheckpoint|undefined} onSave={onSaveCheckpoint} onClear={onClearCheckpoint} lang={lang} level={activeReadingCourse} rate={appState.settings.audioSpeed} voice={appState.settings.preferredVoiceURI} progress={normalizeListeningProgress(appState.listeningProgress,appState.practiceHistory)} onRecord={onRecordPracticeActivity}/><ReturnToPlan/></div>;
  if(showRecallLab)return <ReadingRecallLab appState={appState} lang={lang} level={activeReadingCourse} onExit={()=>{
    const params=new URLSearchParams(location.search);
    if(params.get("section")==="resume")window.japaneseNavigate("/?view=today&unfinished=1");
    else if(params.has("retell"))window.japaneseNavigate("/?module=bunshou&section=reading");
    else setShowRecallLab(false);
  }} onRecord={onRecordPracticeActivity} onSave={onSaveCheckpoint} onClear={onClearCheckpoint}/>;

  return (
    <div
      className={
        embedded
          ? 'space-y-6'
          : 'max-w-6xl mx-auto px-4 sm:px-6 py-7 md:py-10 pb-24 md:pb-16 space-y-6'
      }
    >
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DFD6C7] dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
              {t3(
                lang,
                '読解道場 · Reading Academy (A1.1 – C1.2)',
                '読解道場 · 독해 아카데미 (A1.1 – C1.2)',
                '読解道場 · Leseakademie (A1.1 – C1.2)'
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {t3(
                lang,
                `${READING_ACADEMY_PASSAGES.length} Graded Passages & Dialogues · ${completedCount} Passed`,
                `단계별 지문·대화 ${READING_ACADEMY_PASSAGES.length}편 · ${completedCount}편 통과`,
                `${READING_ACADEMY_PASSAGES.length} abgestufte Texte & Dialoge · ${completedCount} bestanden`
              )}
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-white">
            {t3(lang, 'Reading Academy', '독해 아카데미', 'Leseakademie')}
          </h1>
          <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
            {t3(
              lang,
              'Read connected Japanese dialogues, journals, workplace emails, essays, and literary prose across all 10 courses. Click any word to inspect kanji, shadow aloud with timed pauses, or mine sentences into your personal deck.',
              '10개 전 과정의 일본어 대화, 일기, 업무 이메일, 에세이, 문학 산문을 읽어 보세요. 단어를 클릭해 한자·조사를 분석하고, 섀도잉 음성으로 따라 읽거나 마음에 드는 문장을 개인 서재로 채굴할 수 있습니다.',
              'Lies zusammenhängende japanische Dialoge, Tagebücher, Berufs-E-Mails, Essays und literarische Prosa in allen 10 Kursen. Klicke auf ein Wort, um Kanji zu untersuchen, sprich im Shadowing laut nach oder sammle Sätze in dein persönliches Deck.'
            )}
          </p>
        </div>

        {/* Independent Reading Course Focus Selector & Personal Import Trigger */}
        <div className="flex flex-wrap items-center gap-2 self-start lg:self-end">
          {onAddPersonalText && (
            <button
              type="button"
              onClick={() => setShowPersonalImport((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:border-[#C83E2B] cursor-pointer"
            >
              <FilePlus2 className="w-3.5 h-3.5 text-[#C83E2B]" />
              <span>
                {t3(
                  lang,
                  `Import Text (${personalTexts.length})`,
                  `개인 지문 가져오기 (${personalTexts.length})`,
                  `Text importieren (${personalTexts.length})`
                )}
              </span>
            </button>
          )}
          <label
            htmlFor="reading-focus-select"
            className="text-xs font-semibold text-stone-600 dark:text-slate-400"
          >
            {t3(lang, 'Reading Focus:', '독해 집중 과정:', 'Lesefokus:')}
          </label>
          <select
            id="reading-focus-select"
            value={activeReadingCourse}
            onChange={(e) => {
              const lvl = e.target.value as LevelId;
              onUpdateReadingCourse(lvl);
              setLevelFilter(lvl);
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
      </header>

      <section className="rounded-2xl border p-4 sm:p-6 space-y-3" style={{background:'var(--card)',borderColor:'var(--stroke)',color:'var(--ink)'}}><h2 className="text-xl font-bold">{t3(lang,'Read & Retell','읽고 다시 말하기','Lesen & Nacherzählen')}</h2><p className="text-sm">{t3(lang,'30 guided passages. Locate textual evidence, close the passage and retell it in your own words.','가이드 지문 30개. 근거를 찾고 지문을 닫아 자신의 말로 다시 이야기하세요.','30 geführte Texte. Belege finden, Text schließen und in eigenen Worten nacherzählen.')}</p><button type="button" className="rounded-xl border px-4 py-2 text-sm font-semibold" style={{background:'var(--ink)',color:'var(--paper)',borderColor:'var(--ink)'}} onClick={()=>{stopPlayback();setShowRecallLab(true);}}>{recallCheckpoint?t3(lang,'Resume reading recall','독해 회상 이어가기','Leseabruf fortsetzen'):t3(lang,'Start reading recall','독해 회상 시작','Leseabruf starten')}</button></section>
      <ListeningLab checkpoint={appState.sessionCheckpoints?.['active-listening-lab'] as ResumableSessionCheckpoint|undefined} onSave={onSaveCheckpoint} onClear={onClearCheckpoint} lang={lang} level={activeReadingCourse} rate={appState.settings.audioSpeed} voice={appState.settings.preferredVoiceURI} progress={normalizeListeningProgress(appState.listeningProgress,appState.practiceHistory)} onRecord={onRecordPracticeActivity} />
      {/* Personal Text Import Drawer (Spec §53) */}
      {showPersonalImport && onAddPersonalText && (
        <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                {t3(
                  lang,
                  'Personal Japanese Text Import (Private Local Reader)',
                  '개인 일본어 지문 가져오기 (로컬 전용 리더)',
                  'Persönlicher Japanisch-Textimport (Privater lokaler Reader)'
                )}
              </h2>
              <p className="text-xs text-stone-600 dark:text-slate-400">
                {t3(
                  lang,
                  'Paste any Japanese article, dialogue, or note for safe plain-text reading and sentence mining. Imported text is clearly marked unverified and never alters curated corpus stats.',
                  '원하는 일본어 기사·대화·메모를 붙여 넣어 안전하게 읽고 문장을 채굴하세요. 가져온 지문은 비검증 개인 자료로 구분되며 정규 커리큘럼 통계에는 영향을 주지 않습니다.',
                  'Füge beliebige japanische Artikel, Dialoge oder Notizen zum sicheren Lesen und Satz-Mining ein. Importierte Texte sind klar als ungeprüft markiert und verändern niemals deine kuratierten Lernstatistiken.'
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <input
                type="text"
                value={importTitle}
                onChange={(e) => setImportTitle(e.target.value)}
                placeholder={t3(
                  lang,
                  'Optional title (e.g. Kyoto Travel Article)',
                  '제목 (선택, 예: 교토 여행 기사)',
                  'Optionaler Titel (z. B. Reiseartikel Kyoto)'
                )}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-stone-900 dark:text-white"
              />
              <textarea
                lang="ja"
                rows={4}
                value={importBody}
                onChange={(e) => setImportBody(e.target.value)}
                placeholder={t3(
                  lang,
                  'Paste Japanese text here (split sentences with 。 or line breaks)...',
                  '일본어 본문을 붙여 넣으세요 (마침표 。 또는 줄바꿈으로 문장이 나뉩니다)...',
                  'Japanischen Text hier einfügen (Sätze werden an 。 oder Zeilenumbrüchen getrennt)...'
                )}
                className="w-full px-3 py-2 text-sm font-jp rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-stone-900 dark:text-white"
              />
              <button
                type="button"
                disabled={!importBody.trim()}
                onClick={() => {
                  onAddPersonalText(importTitle, importBody);
                  setImportTitle('');
                  setImportBody('');
                }}
                className="px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
              >
                {t3(
                  lang,
                  'Save to Local Personal Shelf',
                  '로컬 개인 서재에 저장',
                  'Im lokalen persönlichen Regal speichern'
                )}
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-stone-700 dark:text-slate-300">
                {t3(
                  lang,
                  `Your Local Imported Texts (${personalTexts.length})`,
                  `가져온 개인 지문 (${personalTexts.length})`,
                  `Deine lokal importierten Texte (${personalTexts.length})`
                )}
              </div>
              {personalTexts.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-xs text-stone-500">
                  {t3(
                    lang,
                    'No personal texts imported yet.',
                    '아직 가져온 개인 지문이 없습니다.',
                    'Noch keine persönlichen Texte importiert.'
                  )}
                </div>
              ) : (
                <div className="space-y-2 max-h-44 overflow-y-auto">
                  {personalTexts.map((pt) => (
                    <div
                      key={pt.id}
                      className="p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => setActivePersonalId(pt.id)}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <div className="text-xs font-bold text-stone-900 dark:text-white truncate">
                          {pt.title}
                        </div>
                        <div className="text-[11px] text-stone-500 truncate">
                          {t3(
                            lang,
                            `Unverified Local Import · ${pt.createdDate}`,
                            `비검증 로컬 자료 · ${pt.createdDate}`,
                            `Ungeprüfter lokaler Import · ${pt.createdDate}`
                          )}
                        </div>
                      </button>
                      {onDeletePersonalText && (
                        <button
                          type="button"
                          onClick={() => {
                            if (activePersonalId === pt.id) setActivePersonalId(null);
                            onDeletePersonalText(pt.id, false);
                          }}
                          title={t3(
                            lang,
                            'Delete imported text (keeps previously mined sentences)',
                            '가져온 지문 삭제 (이미 채굴한 문장은 유지)',
                            'Importierten Text löschen (gesammelte Sätze bleiben erhalten)'
                          )}
                          className="p-1.5 rounded-lg text-stone-500 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {activePersonalText && (
            <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-[#DFD6C7] dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    {t3(
                      lang,
                      'Unverified Local Import · No Curated Furigana Claimed',
                      '비검증 로컬 자료 · 자동 후리가나 미검수',
                      'Ungeprüfter lokaler Import · Keine kuratierte Furigana'
                    )}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-stone-900 dark:text-white">
                    {activePersonalText.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePersonalId(null)}
                  className="text-xs font-semibold text-stone-500 hover:text-stone-900 cursor-pointer"
                >
                  {t3(lang, 'Close Reader', '리더 닫기', 'Reader schließen')}
                </button>
              </div>
              <div className="space-y-2">
                {activePersonalText.rawText
                  .split(/(?<=。)|\n+/)
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((line, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-2.5 rounded-lg bg-[#F6F1E6]/60 dark:bg-slate-900"
                    >
                      <p lang="ja" className="font-jp text-base text-stone-900 dark:text-white leading-relaxed">
                        {line}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onMineSentence({
                            sourceReadingId: activePersonalText.id,
                            sourceTitle: `${activePersonalText.title} (${t3(lang, 'Local Import', '로컬 자료', 'Lokaler Import')})`,
                            level: activeReadingCourse,
                            japanese: line,
                            segments: parseAnnotatedJapanese(line).segments,
                            english: t3(
                              lang,
                              '(Personal imported sentence — add translation note in Library)',
                              '(개인 가져오기 문장 — 서재에서 번역 메모를 추가하세요)',
                              '(Persönlich importierter Satz — Übersetzungsnotiz in der Bibliothek ergänzen)'
                            ),
                          })
                        }
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:border-[#C83E2B] cursor-pointer"
                      >
                        <Pickaxe className="w-3 h-3" />
                        <span>{t3(lang, 'Mine', '채굴', 'Sammeln')}</span>
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Course & Genre Filter Bar */}
      <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setLevelFilter('ALL')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              levelFilter === 'ALL'
                ? 'bg-[#C83E2B] text-white'
                : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-[#EFE9DC]'
            }`}
          >
            {t3(
              lang,
              `All Courses (${READING_ACADEMY_PASSAGES.length})`,
              `전체 과정 (${READING_ACADEMY_PASSAGES.length})`,
              `Alle Kurse (${READING_ACADEMY_PASSAGES.length})`
            )}
          </button>
          {ALL_LEVELS.map((lvl) => {
            const count = READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl).length;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#C83E2B] text-white'
                    : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-[#EFE9DC]'
                }`}
              >
                {lvl} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCollectionFilter('ALL')}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              collectionFilter === 'ALL'
                ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300'
                : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300'
            }`}
          >
            {t3(
              lang,
              `All 8 Collections (${READING_ACADEMY_PASSAGES.length})`,
              `8개 컬렉션 전체 (${READING_ACADEMY_PASSAGES.length})`,
              `Alle 8 Sammlungen (${READING_ACADEMY_PASSAGES.length})`
            )}
          </button>
          {(Object.keys(READING_COLLECTION_LABELS) as ReadingCollection[]).map((col) => {
            const meta = READING_COLLECTION_LABELS[col];
            const count = READING_ACADEMY_PASSAGES.filter((p) => p.collection === col).length;
            return (
              <button
                key={col}
                type="button"
                onClick={() => setCollectionFilter(col)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  collectionFilter === col
                    ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300'
                    : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300'
                }`}
              >
                {meta[lang]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(Object.keys(GENRE_LABELS) as Array<'ALL' | ReadingGenre>).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenreFilter(g)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                genreFilter === g
                  ? 'border-stone-900 dark:border-white bg-stone-900 dark:bg-white text-white dark:text-stone-900'
                  : 'border-[#DFD6C7] dark:border-slate-700 text-stone-600 dark:text-slate-300'
              }`}
            >
              {GENRE_LABELS[g][lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Reader Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Passage Shelf */}
        <aside
          data-testid="reading-shelf"
          className={`${mobileDetailOpen && activePassage ? 'hidden lg:block' : 'block'} lg:col-span-4 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-4`}
        >
          <div className="pb-3 mb-3 border-b border-[#E6DEC8] dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-stone-900 dark:text-white">
              {t3(
                lang,
                `Reading Shelf (${filteredPassages.length})`,
                `독해 서가 (${filteredPassages.length})`,
                `Leseregal (${filteredPassages.length})`
              )}
            </h2>
            <span className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
              {t3(lang, `${completedCount} passed`, `${completedCount}편 통과`, `${completedCount} bestanden`)}
            </span>
          </div>

          {filteredPassages.length === 0 ? (
            <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-center space-y-2.5">
              <p className="text-xs text-stone-600 dark:text-slate-300">
                {t3(
                  lang,
                  'No passages match the selected course, collection, and genre filters.',
                  '선택한 과정·컬렉션·장르 조합에 해당하는 지문이 없습니다.',
                  'Keine Texte passen zur gewählten Kombination aus Kurs, Sammlung und Genre.'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLevelFilter('ALL');
                  setGenreFilter('ALL');
                  setCollectionFilter('ALL');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
              >
                {t3(lang, 'Reset Reading Filters', '독해 필터 초기화', 'Lesefilter zurücksetzen')}
              </button>
            </div>
          ) : (
            <div className="space-y-1.5 max-h-[680px] overflow-y-auto pr-1">
              {filteredPassages.map((pRaw) => {
                const p = localizeReadingPassageMeta(pRaw, lang);
                const selected = Boolean(activePassage && p.id === activePassage.id);
                const passed =
                  Boolean((appState.readingAssessments || {})[p.id]?.passed) ||
                  (appState.completedDialogues || []).includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    data-reading-shelf-item={p.id}
                    onClick={() => {
                      setSelectedReadingId(p.id);
                      setMobileDetailOpen(true);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                      selected
                        ? 'bg-[#C83E2B] text-white'
                        : 'hover:bg-[#EFE9DC] dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className={`text-[11px] font-mono-tabular ${selected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'}`}>
                        {p.level} · {GENRE_LABELS[p.genre][lang]}
                      </div>
                      <div className="text-xs font-bold truncate mt-0.5">{p.title}</div>
                      <div lang="ja" className={`font-jp-serif text-[11px] truncate ${selected ? 'text-rose-100' : 'text-stone-500 dark:text-slate-400'}`}>
                        {p.japaneseTitle}
                      </div>
                    </div>
                    {passed && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${selected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Interactive Passage Reader */}
        {!activePassage ? (
          <section
            data-testid="reading-empty-state"
            className="lg:col-span-8 bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-8 text-center space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
              {t3(
                lang,
                'No Reading Passages Match Your Filters',
                '일치하는 독해 지문이 없습니다',
                'Keine Lesetexte entsprechen deinen Filtern'
              )}
            </h2>
            <p className="text-sm text-stone-600 dark:text-slate-400 max-w-md mx-auto">
              {t3(
                lang,
                'Your current course, collection, and genre combination has 0 matching passages. Reset filters to browse all 260 passages.',
                '현재 선택한 과정, 컬렉션, 장르 조합에는 해당하는 지문이 없습니다. 필터를 초기화해 전체 260개 지문을 확인하세요.',
                'Für deine aktuelle Kombination aus Kurs, Sammlung und Genre gibt es 0 Treffer. Setze die Filter zurück, um alle 260 Texte anzuzeigen.'
              )}
            </p>
            <button
              type="button"
              data-testid="reset-reading-filters-btn"
              onClick={() => {
                setLevelFilter('ALL');
                setGenreFilter('ALL');
                setCollectionFilter('ALL');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
            >
              {t3(lang, 'Reset Reading Filters', '독해 필터 초기화', 'Lesefilter zurücksetzen')}
            </button>
          </section>
        ) : (
        <article
          data-testid="reading-detail-article"
          className={`${!mobileDetailOpen ? 'hidden lg:block' : 'block'} lg:col-span-8 relative overflow-hidden bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6`}
        >
          <WagaraPattern pattern="asanoha" opacity={0.03} className="text-stone-900 dark:text-slate-200" />

          {/* Mobile Back to Reading Shelf */}
          <div className="lg:hidden relative z-10">
            <button
              type="button"
              data-testid="mobile-back-to-shelf"
              onClick={() => setMobileDetailOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-[#F6F1E6] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-xs font-semibold text-stone-800 dark:text-slate-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t3(lang, 'Back to Reading Shelf', '독해 서가로 돌아가기', 'Zurück zum Leseregal')}</span>
            </button>
          </div>

          {audioErrorNotice && (
            <div
              role="status"
              className="relative z-10 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2"
            >
              <span>{audioErrorNotice}</span>
              <button
                type="button"
                onClick={() => setAudioErrorNotice(null)}
                className="font-semibold underline cursor-pointer"
              >
                {t3(lang, 'Dismiss', '닫기', 'Schließen')}
              </button>
            </div>
          )}

          {/* Passage Title & Audio / Display Controls */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E6DEC8] dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
                <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                  {activePassage.level}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-stone-700 dark:text-slate-200">
                  {READING_COLLECTION_LABELS[activePassage.collection]?.[lang] || GENRE_LABELS[activePassage.genre][lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'en'
                    ? `${activePassage.register} register`
                    : localizeRegister(activePassage.register, lang)}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t3(
                    lang,
                    `~${activePassage.estimatedMinutes} min read`,
                    `약 ${activePassage.estimatedMinutes}분`,
                    `ca. ${activePassage.estimatedMinutes} Min.`
                  )}
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 dark:text-white">
                {activePassage.title}
              </h2>
              <div lang="ja" className="mt-0.5 font-jp-serif text-base text-stone-600 dark:text-slate-300">
                {activePassage.japaneseTitle}
              </div>
              <p className="mt-2 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                {activePassage.setting}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isCompleted && (
                <HankoSeal text="完読" size="sm" shape="circle" variant="vermilion" />
              )}
              <button
                type="button"
                onClick={() => onToggleSaveReading(activePassage.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/50 text-[#C83E2B] dark:text-rose-300'
                    : 'border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:border-[#C83E2B]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>
                  {isSaved
                    ? t3(lang, 'Saved', '저장됨', 'Gespeichert')
                    : t3(lang, 'Save', '저장', 'Speichern')}
                </span>
              </button>
            </div>
          </div>

          <nav className="r74-reading-nav" aria-label={t3(lang,"Reading steps","독해 단계","Leseschritte")}>
            {[
              ["text",t3(lang,"1. Read / listen","1. 읽기 / 듣기","1. Lesen / hören")],
              ["quiz",t3(lang,"2. Check comprehension","2. 이해도 확인","2. Verständnis prüfen")],
              ...(productionPrompt?[["production",t3(lang,"3. Write in Japanese","3. 일본어로 쓰기","3. Auf Japanisch schreiben")]]:[])
            ].map(([section,label])=><button type="button" key={section} onClick={()=>{
              const target=Array.from(document.querySelectorAll<HTMLElement>('[data-r74-reading-section="'+section+'"]')).find(x=>x.getClientRects().length>0);
              if(target){target.scrollIntoView({behavior:document.documentElement.hasAttribute("data-reduced")?"instant":"smooth",block:"start"});target.focus({preventScroll:true});}
            }}>{label}</button>)}
          </nav>

          {/* Reader Toolbar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={playFullPassage}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {isPlayingFull ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>
                  {isPlayingFull
                    ? t3(lang, 'Stop Audio', '재생 정지', 'Audio stoppen')
                    : shadowingMode
                    ? t3(lang, 'Start Shadowing', '섀도잉 시작', 'Shadowing starten')
                    : t3(lang, 'Listen Full Text', '전체 듣기', 'Gesamten Text anhören')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShadowingMode((s) => !s)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  shadowingMode
                    ? 'border-[#C83E2B] bg-rose-50 dark:bg-rose-950/60 text-[#C83E2B] dark:text-rose-300'
                    : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>
                  {shadowingMode
                    ? t3(lang, 'Shadowing ON (2.4s pause)', '섀도잉 ON (2.4초 간격)', 'Shadowing AN (2,4 s Pause)')
                    : t3(lang, 'Shadowing OFF', '섀도잉 OFF', 'Shadowing AUS')}
                </span>
              </button>

              {isMicrophoneRecordingSupported() && (
                <button
                  type="button"
                  onClick={handleToggleMicRecord}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    isRecording
                      ? 'border-rose-600 bg-rose-600 text-white'
                      : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:border-[#C83E2B]'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>
                    {isRecording
                      ? t3(lang, 'Stop Local Mic', '녹음 중지', 'Aufnahme stoppen')
                      : t3(lang, 'Record Self (Local)', '내 발음 녹음 (로컬)', 'Selbst aufnehmen (Lokal)')}
                  </span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Intensive vs Extensive Mode Switch */}
              <div
                role="group"
                aria-label={t3(lang, 'Reading mode', '읽기 모드', 'Lesemodus')}
                className="inline-flex rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-800 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => handleToggleReadingMode('intensive')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md cursor-pointer ${
                    readingMode === 'intensive'
                      ? 'bg-[#C83E2B] text-white'
                      : 'text-stone-600 dark:text-slate-300'
                  }`}
                >
                  {t3(lang, 'Intensive', '정독', 'Intensiv')}
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleReadingMode('extensive')}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md cursor-pointer ${
                    readingMode === 'extensive'
                      ? 'bg-[#C83E2B] text-white'
                      : 'text-stone-600 dark:text-slate-300'
                  }`}
                >
                  {t3(lang, 'Extensive', '다독', 'Extensiv')}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowFurigana((f) => !f)}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 cursor-pointer"
              >
                {t3(
                  lang,
                  `Furigana: ${showFurigana ? 'ON' : 'OFF'}`,
                  `후리가나: ${showFurigana ? 'ON' : 'OFF'}`,
                  `Furigana: ${showFurigana ? 'AN' : 'AUS'}`
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowTranslations((t) => !t)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 cursor-pointer"
              >
                {showTranslations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{t3(lang, 'Translation', '번역', 'Übersetzung')}</span>
              </button>
              {lang === 'ko' && activePassage.koreanDiscourseNote && (
                <button
                  type="button"
                  onClick={() => setShowKoreanNote((k) => !k)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                    showKoreanNote
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200'
                      : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-200'
                  }`}
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>한국어 비교</span>
                </button>
              )}
            </div>
          </div>

          {/* Reading Fluency Tracker (Honest timed reread fluency, separate from comprehension) */}
          <div className="relative z-10 p-3 rounded-xl bg-[#FCFBF7] dark:bg-slate-900/70 border border-[#E2D9C5] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-stone-700 dark:text-slate-300">
              <Timer className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
              <span className="font-semibold">
                {t3(lang, 'Reading Fluency Timer', '유창성 읽기 측정', 'Leseflüssigkeits-Timer')}
              </span>
              <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(lang, `${passageCharCount} chars`, `${passageCharCount}자`, `${passageCharCount} Zeichen`)}
                {passageFluencyLogs.length > 0 &&
                  ` · ${t3(
                    lang,
                    `Last ${passageFluencyLogs[0].charsPerMinute} chars/min (${passageFluencyLogs.length}×)`,
                    `최근 ${passageFluencyLogs[0].charsPerMinute}자/분 (${passageFluencyLogs.length}회)`,
                    `Zuletzt ${passageFluencyLogs[0].charsPerMinute} Z./Min. (${passageFluencyLogs.length}×)`
                  )}`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {fluencyStartMs === null ? (
                <button
                  type="button"
                  onClick={() => {
                    setFluencyStartMs(Date.now());
                    setFluencyElapsedSec(0);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
                >
                  {t3(lang, 'Start Timed Read', '타이머 시작', 'Zeitmessung starten')}
                </button>
              ) : (
                <>
                  <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                    {fluencyElapsedSec}s
                  </span>
                  <button
                    type="button"
                    onClick={handleFinishFluencyTimer}
                    className="px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, 'Finish & Log Pace', '완독 기록', 'Beenden & Tempo speichern')}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Local Mic Playback / Error Notice (Spec §57: private, never uploaded, never auto-scored) */}
          {(recorderError || recordedAudioUrl) && (
            <div className="relative z-10 p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              {recorderError ? (
                <span className="text-amber-800 dark:text-amber-300">{recorderError}</span>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-800 dark:text-slate-200">
                      {t3(
                        lang,
                        `Local Shadowing Recording (${recordedDurationSec}s · private browser memory only)`,
                        `로컬 섀도잉 녹음 (${recordedDurationSec}초 · 브라우저 메모리에만 임시 저장)`,
                        `Lokale Shadowing-Aufnahme (${recordedDurationSec} s · nur privat im Browser)`
                      )}
                    </span>
                    <audio controls src={recordedAudioUrl || undefined} className="h-8" />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (recordedAudioUrl) URL.revokeObjectURL(recordedAudioUrl);
                      setRecordedAudioUrl(null);
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                  >
                    {t3(lang, 'Delete Recording', '녹음 삭제', 'Aufnahme löschen')}
                  </button>
                </>
              )}
            </div>
          )}

          {/* Grammar Highlights & Korean Discourse Note */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-stone-600 dark:text-slate-400">
              <span className="font-semibold text-stone-800 dark:text-slate-200">
                {t3(lang, 'Target Structures:', '핵심 목표 문형:', 'Zielstrukturen:')}
              </span>
              <span>
                {activePassage.grammarHighlights
                  .map((h) => localizeReadingGrammarHighlight(h, lang))
                  .join(' · ')}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenUnitGrammar(activePassage.unitId, activePassage.id, lastInteractedBlockIdx)
              }
              className="inline-flex items-center gap-1 font-semibold text-[#C83E2B] dark:text-rose-400 hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {t3(
                  lang,
                  'Open Linked Grammar Lesson →',
                  '연계 문법 강의 열기 →',
                  'Verknüpfte Grammatiklektion öffnen →'
                )}
              </span>
            </button>
          </div>

          {lang === 'ko' && showKoreanNote && activePassage.koreanDiscourseNote && (
            <div className="relative z-10 p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-950 dark:text-indigo-200">
              <strong>한국어 담화 비교:</strong> {localizeReadingDiscourseNote(activePassage, lang)}
            </div>
          )}

          {/* Passage Text Blocks with Clickable Token Inspection & Sentence Mining */}
          <div className="relative z-10 space-y-3.5" data-r74-reading-section="text" tabIndex={-1}>
            <div className="text-[11px] text-stone-500 dark:text-slate-400">
              {lang === 'ko' ? (
                <>
                  도움말: 아래 일본어 단어를 클릭하면 한자·조사 분석기가 열리며, <strong>채굴</strong>을 누르면 개인 서재에 문장이 저장됩니다.
                </>
              ) : lang === 'de' ? (
                <>
                  Tipp: Klicke auf ein japanisches Wort, um den Kanji- & Partikel-Inspektor zu öffnen, oder klicke auf <strong>Sammeln</strong>, um einen Satz in deiner Bibliothek zu speichern.
                </>
              ) : (
                <>
                  Tip: Click any Japanese word below to open the Kanji & Particle Inspector, or click <strong>Mine</strong> to save a sentence to your Personal Library.
                </>
              )}
            </div>
            {activePassage.blocks.map((block, idx) => {
              const isPlayingThis = playingBlockIdx === idx;
              const alreadyMined = minedJapaneseSet.has(block.japanese);
              const primaryTranslation = getBlockTranslation(activePassage.id, block, lang);
              const secondaryTranslation =
                comparisonLang && comparisonLang !== lang
                  ? getBlockTranslation(activePassage.id, block, comparisonLang)
                  : undefined;
              return (
                <div
                  key={block.id}
                  className={`p-4 rounded-xl border transition-colors ${
                    isPlayingThis
                      ? 'bg-rose-50/70 dark:bg-rose-950/30 border-[#C83E2B]'
                      : 'bg-[#F6F1E6]/65 dark:bg-slate-900/80 border-[#E2D9C5] dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      {block.speaker && (
                        <div className="text-xs font-bold text-[#C83E2B] dark:text-rose-400 mb-1">
                          {localizeReadingSpeaker(block.speaker, lang)}
                        </div>
                      )}
                      <div
                        lang="ja"
                        className="font-jp text-lg sm:text-xl leading-loose text-stone-900 dark:text-white"
                      >
                        <FuriganaText
                          segments={block.segments}
                          showFurigana={showFurigana}
                          highlightParticles={true}
                          onSelectSegment={(seg) =>
                            setInspectedData(inspectTokenOrCharacter(seg.text, seg.reading))
                          }
                        />
                      </div>
                      {showTranslations && (
                        <div className="mt-2 space-y-1">
                          {primaryTranslation && (
                            <p
                              lang={lang}
                              className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 leading-relaxed"
                            >
                              {primaryTranslation}
                            </p>
                          )}
                          {comparisonLang && secondaryTranslation && secondaryTranslation !== primaryTranslation && (
                            <p
                              lang={comparisonLang}
                              className="text-xs sm:text-sm text-indigo-900/90 dark:text-indigo-200 leading-relaxed"
                            >
                              {secondaryTranslation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => playBlock(block, idx)}
                        aria-label={t3(
                          lang,
                          `Play line ${idx + 1}`,
                          `${idx + 1}번째 문장 듣기`,
                          `Zeile ${idx + 1} abspielen`
                        )}
                        className="p-2 rounded-lg bg-[#FCFBF7] dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white hover:border-[#C83E2B] transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <CopyButton
                        text={block.japanese}
                        size="xs"
                        ariaLabel={t3(
                          lang,
                          `Copy line ${idx + 1}`,
                          `${idx + 1}번째 문장 복사`,
                          `Zeile ${idx + 1} kopieren`
                        )}
                        toastMessage={t3(
                          lang,
                          'Copied Japanese line',
                          '일본어 문장을 복사했습니다',
                          'Japanische Zeile kopiert'
                        )}
                      />
                      <button
                        type="button"
                        disabled={alreadyMined}
                        onClick={() => {
                          onMineSentence({
                            sourceReadingId: activePassage.id,
                            sourceTitle: activePassage.title,
                            level: activePassage.level,
                            japanese: block.japanese,
                            segments: block.segments,
                            english: block.english,
                          });
                          playJapaneseChime('correct', appState.settings.soundEffectsEnabled);
                        }}
                        title={t3(
                          lang,
                          'Mine sentence into your Personal Library',
                          '개인 서재로 문장 채굴',
                          'Satz in deine persönliche Bibliothek sammeln'
                        )}
                        className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer disabled:cursor-default ${
                          alreadyMined
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                            : 'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:border-[#C83E2B] hover:text-[#C83E2B]'
                        }`}
                      >
                        <Pickaxe className="w-3 h-3" />
                        <span>
                          {alreadyMined
                            ? t3(lang, 'Mined', '채굴됨', 'Gesammelt')
                            : t3(lang, 'Mine', '채굴', 'Sammeln')}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comprehension Check */}
          <div className="relative z-10 pt-5 border-t border-[#E6DEC8] dark:border-slate-800 space-y-4" data-r74-reading-section="quiz" tabIndex={-1}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(
                    lang,
                    `Comprehension Check (${activePassage.questions.length} ${activePassage.questions.length === 1 ? 'Question' : 'Questions'})`,
                    `독해 이해력 점검 (${activePassage.questions.length}문항)`,
                    `Leseverständnis-Test (${activePassage.questions.length} ${activePassage.questions.length === 1 ? 'Frage' : 'Fragen'})`
                  )}
                </h3>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t3(
                    lang,
                    `Score at least 60% to Pass (${activePassage.level} reading record); 100% is distinguished as Perfect.`,
                    `60% 이상 정답 시 통과(${activePassage.level} 독해력 기록 반영), 100% 정답 시 만점(Perfect)으로 별도 표시됩니다.`,
                    `Ab 60 % bestanden (zählt für dein ${activePassage.level}-Lesekonto); 100 % werden als Perfekt hervorgehoben.`
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activePassage.questions.some((q) => Boolean(q.questionJa)) && (
                  <button
                    type="button"
                    data-testid="toggle-reading-ja-prompts"
                    onClick={() => setShowJapaneseQuizPrompts((v) => !v)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                      showJapaneseQuizPrompts
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : 'bg-[#F6F1E6] dark:bg-slate-800 border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300'
                    }`}
                  >
                    {showJapaneseQuizPrompts
                      ? t3(
                          lang,
                          'Japanese Prompts: ON (日本語)',
                          '일본어 설문 표시 중 (日本語)',
                          'Japanische Fragen: AN (日本語)'
                        )
                      : t3(
                          lang,
                          'Show Japanese Prompts (日本語)',
                          '일본어 설문 보기 (日本語)',
                          'Japanische Fragen anzeigen (日本語)'
                        )}
                  </button>
                )}
                {existingAssessment && existingAssessment.attempts > 0 && (
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-stone-600 dark:text-slate-400">
                    <span>
                      {t3(lang, 'Best:', '최고 기록:', 'Bestwert:')} {existingAssessment.bestScore ?? existingAssessment.score}/{existingAssessment.totalQuestions} ({existingAssessment.completedDate || getLocalDateString()})
                    </span>
                    {existingAssessment.perfectScore && (
                      <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold">
                        {t3(lang, 'Perfect', '만점', 'Perfekt')}
                      </span>
                    )}
                    {existingAssessment.translationRevealed && (
                      <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-semibold">
                        {t3(lang, 'Translation Assisted', '번역 보조 사용', 'Mit Übersetzungshilfe')}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="r74-quiz-progress" aria-live="polite">
              <progress max={Math.max(1,activePassage.questions.length)} value={activePassage.questions.filter(q=>typeof selectedAnswers[q.id]==="number").length} aria-label={t3(lang,"Questions answered","답변한 문항","Beantwortete Fragen")}/>
              <span>{activePassage.questions.filter(q=>typeof selectedAnswers[q.id]==="number").length}/{activePassage.questions.length} {t3(lang,"answered","답변 완료","beantwortet")}</span>
            </div>
            <div className="space-y-4">
              {activePassage.questions.map((q, qIdx) => {
                const locQ = localizeReadingQuestion(q, lang);
                const chosen = selectedAnswers[q.id];
                const permuted = permuteOptions(locQ.options, quizSeed, q.id);
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-[#F6F1E6]/75 dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 space-y-2.5"
                  >
                    <div className="text-sm font-bold text-stone-900 dark:text-white">
                      {qIdx + 1}. {locQ.question}
                    </div>
                    {showJapaneseQuizPrompts && q.questionJa && (
                      <div
                        lang="ja"
                        data-testid="reading-question-ja"
                        className="font-jp text-xs sm:text-sm text-indigo-900 dark:text-indigo-200 bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-lg px-3 py-1.5"
                      >
                        {q.questionJa}
                      </div>
                    )}
                    <div className="space-y-2">
                      {permuted.map((opt) => {
                        const isPicked = chosen === opt.logicalIndex;
                        const isRight = opt.logicalIndex === q.correctIndex;
                        let cls =
                          'border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-[#141923] text-stone-800 dark:text-slate-200 hover:border-[#C83E2B]';
                        if (quizSubmitted) {
                          if (isRight) {
                            cls =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isPicked) {
                            cls =
                              'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                          }
                        } else if (isPicked) {
                          cls =
                            'border-[#C83E2B] bg-rose-50/70 dark:bg-rose-950/40 text-stone-900 dark:text-white font-semibold';
                        }
                        return (
                          <button
                            key={`${q.id}-opt-${opt.logicalIndex}`}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [q.id]: opt.logicalIndex,
                              }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                          >
                            <span>{opt.label}</span>
                            {quizSubmitted && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {quizSubmitted && isPicked && !isRight && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs text-stone-600 dark:text-slate-300 pt-1">
                        <strong>{t3(lang, 'Explanation:', '해설:', 'Erklärung:')}</strong> {locQ.explanation}
                        {Boolean(q.evidenceBlockIndices?.length) && <div className="mt-2 space-y-1 border-l-2 border-[#C83E2B] pl-2">
                          <strong>{t3(lang, 'Evidence in text', '지문 근거', 'Textbeleg')}</strong>
                          {q.evidenceBlockIndices?.map(idx => activePassage.blocks[idx] && <p key={idx} lang="ja" className="font-jp text-xs">{idx+1}. {activePassage.blocks[idx].japanese}</p>)}
                        </div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={!allQuestionsAnswered}
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {t3(lang, 'Submit Comprehension Check', '독해 점검 제출하기', 'Verständnistest abgeben')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnswers({});
                    setQuizSubmitted(false);
                    quizSubmitLock.current = false;
                    setFuriganaUsedDuringAttempt(showFurigana);
                    setQuizSeed(createAttemptSeed(`reading-${activePassage.id}`));
                    setTranslationRevealedDuringAttempt(showTranslations);
                  }}
                  className="px-4 py-2 bg-[#EFE9DC] dark:bg-slate-800 hover:bg-[#E5DEC9] text-stone-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  {t3(lang, 'Retake Comprehension Check', '이해력 점검 다시 풀기', 'Verständnistest wiederholen')}
                </button>
              )}
              {quizSubmitted && <ReturnToPlan/>}
            </div>
          </div>

          {/* Reading-Based Production Panel (Persisted per passage, rubric self-assessed, model hidden until attempt/reveal) */}
          {productionPrompt && (
          <div
            data-testid="reading-production-panel"
            data-r74-reading-section="production"
            tabIndex={-1}
            className="relative z-10 pt-5 border-t border-[#E6DEC8] dark:border-slate-800 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-stone-900 dark:text-white">
                <PenLine className="w-4 h-4 text-[#C83E2B] dark:text-rose-400" />
                <span>
                  {t3(
                    lang,
                    'Reading-Based Japanese Production (Self-Assessed · Auto-Saved)',
                    '지문 기반 일본어 산출 연습 (자가 점검 · 자동 저장)',
                    'Textbasierte Japanisch-Produktion (Selbstbewertet · Automatisch gespeichert)'
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-stone-500 dark:text-slate-400">
                <span className="px-2 py-0.5 rounded bg-[#F6F1E6] dark:bg-slate-800 font-mono-tabular">
                  {productionPrompt.taskKind.replace(/_/g, ' ')}
                </span>
                <span>
                  {t3(
                    lang,
                    'Separate from objective reading score',
                    '객관식 독해 점수와 분리',
                    'Getrennt vom objektiven Leseergebnis'
                  )}
                </span>
              </div>
            </div>
            <p lang={lang} className="text-xs sm:text-sm text-stone-800 dark:text-slate-200 font-medium">
              {t3(
                lang,
                productionPrompt.promptEn,
                productionPrompt.promptKo,
                productionPromptDe?.promptDe || getMissingTranslationNotice('de', 'readings')
              )}
            </p>
            {(productionPrompt.constraintsEn || productionPrompt.constraintsKo || productionPromptDe?.constraintsDe) && (
              <p lang={lang} className="text-xs text-stone-600 dark:text-slate-400">
                <strong>{t3(lang, 'Constraints: ', '작성 조건: ', 'Vorgaben: ')}</strong>
                {t3(
                  lang,
                  productionPrompt.constraintsEn || '',
                  productionPrompt.constraintsKo || '',
                  productionPromptDe?.constraintsDe || getMissingTranslationNotice('de', 'readings')
                )}
              </p>
            )}
            <JapaneseTextarea
              lang="ja"
              rows={3}
              data-testid="reading-production-input"
              value={productionDraft}
              onValueChange={(nextDraft) => {
                setProductionDraft(nextDraft);
                setProductionSavedNotice(false);
                const checkedList = Object.entries(productionRubric)
                  .filter(([, checked]) => checked)
                  .map(([idx]) => Number(idx));
                onSaveReadingWritingDraft?.({
                  readingId: activePassage.id,
                  draft: nextDraft,
                  checkedRubric: checkedList,
                  modelRevealed: showProductionModel,
                  submitted: Boolean(appState.readingWritingDrafts?.[activePassage.id]?.submitted),
                  updatedAt: new Date().toISOString(),
                });
              }}
              placeholder={t3(
                lang,
                'Write your Japanese summary, paraphrase, or response based on the passage...',
                '지문의 내용을 바탕으로 일본어 요약이나 응답을 직접 작성해 보세요...',
                'Schreibe deine japanische Zusammenfassung, Paraphrase oder Antwort auf Basis des Textes...'
              )}
              className="w-full rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 font-jp text-sm text-stone-900 dark:text-white"
            />
            <div className="space-y-1.5">
              {(lang === 'ko'
                ? productionPrompt.rubricKo
                : lang === 'de'
                  ? productionPromptDe?.rubricCriteriaDe?.length
                    ? productionPromptDe.rubricCriteriaDe
                    : [getMissingTranslationNotice('de', 'readings')]
                  : productionPrompt.rubricEn
              ).map((crit, idx) => (
                <label
                  key={idx}
                  className="flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(productionRubric[idx])}
                    onChange={(e) => {
                      const nextRubric = { ...productionRubric, [idx]: e.target.checked };
                      setProductionRubric(nextRubric);
                      const checkedList = Object.entries(nextRubric)
                        .filter(([, checked]) => checked)
                        .map(([k]) => Number(k));
                      onSaveReadingWritingDraft?.({
                        readingId: activePassage.id,
                        draft: productionDraft,
                        checkedRubric: checkedList,
                        modelRevealed: showProductionModel,
                        submitted: Boolean(appState.readingWritingDrafts?.[activePassage.id]?.submitted),
                        updatedAt: new Date().toISOString(),
                      });
                    }}
                    className="accent-[#C83E2B]"
                  />
                  <span>{crit}</span>
                </label>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="reading-production-submit"
                disabled={productionDraft.trim().length === 0}
                onClick={() => {
                  const checkedList = Object.entries(productionRubric)
                    .filter(([, checked]) => checked)
                    .map(([k]) => Number(k));
                  const revealedBeforeSubmit = showProductionModel;
                  setShowProductionModel(true);
                  setProductionSavedNotice(true);
                  onSaveReadingWritingDraft?.({
                    readingId: activePassage.id,
                    draft: productionDraft,
                    checkedRubric: checkedList,
                    modelRevealed: true,
                    submitted: true,
                    updatedAt: new Date().toISOString(),
                  });
                  onRecordPracticeActivity?.({
                    id: buildStableAttemptId('rw', activePassage.id, productionDraft.trim().slice(0, 64) || 'draft', 1),
                    format: 'reading_production',
                    completedAt: new Date().toISOString(),
                    level: activePassage.level,
                    unitId: activePassage.unitId,
                    itemId: activePassage.id,
                    outcomes: { self_assessed: 1 },
                    assistedCount: revealedBeforeSubmit ? 1 : 0,
                    totalItems: 1,
                  });
                }}
                className="px-4 py-1.5 rounded-lg bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
              >
                {t3(
                  lang,
                  'Save Draft & Record Self-Assessment',
                  '작문 저장 및 자가 점검 완료',
                  'Entwurf speichern & Selbstbewertung erfassen'
                )}
              </button>
              <button
                type="button"
                data-testid="reading-production-toggle-model"
                onClick={() => {
                  const nextReveal = !showProductionModel;
                  setShowProductionModel(nextReveal);
                  const checkedList = Object.entries(productionRubric)
                    .filter(([, checked]) => checked)
                    .map(([k]) => Number(k));
                  onSaveReadingWritingDraft?.({
                    readingId: activePassage.id,
                    draft: productionDraft,
                    checkedRubric: checkedList,
                    modelRevealed: nextReveal,
                    submitted: Boolean(appState.readingWritingDrafts?.[activePassage.id]?.submitted),
                    updatedAt: new Date().toISOString(),
                  });
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-xs font-semibold text-stone-800 dark:text-slate-200 cursor-pointer"
              >
                {showProductionModel
                  ? t3(lang, 'Hide Reference Model', '참고 예문 숨기기', 'Musterlösung ausblenden')
                  : t3(lang, 'Reveal Reference Model', '참고 예문 보기', 'Musterlösung anzeigen')}
              </button>
              {productionSavedNotice && (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {t3(
                    lang,
                    '✓ Self-assessed writing saved locally.',
                    '✓ 자가 점검 작문이 로컬에 저장되었습니다.',
                    '✓ Selbstbewerteter Text lokal gespeichert.'
                  )}
                </span>
              )}
            </div>
            {showProductionModel && (
              <div
                data-testid="reading-production-model"
                className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1.5"
              >
                <div className="font-bold text-emerald-800 dark:text-emerald-300">
                  {t3(lang, 'Reference Model Response', '참고 모범 예문', 'Musterantwort')}
                </div>
                <div lang="ja" className="font-jp font-semibold text-stone-900 dark:text-white">
                  {productionPrompt.modelAnswerJa}
                </div>
                <div lang={lang} className="text-stone-600 dark:text-slate-300">
                  {t3(
                    lang,
                    productionPrompt.modelAnswerEn,
                    productionPrompt.modelAnswerKo,
                    productionPromptDe?.modelAnswerDe || getMissingTranslationNotice('de', 'readings')
                  )}
                </div>
              </div>
            )}
          </div>
          )}
        </article>
        )}
      </div>

      <CharacterPopover
        data={inspectedData}
        audioSpeed={appState.settings.audioSpeed}
        preferredVoiceURI={appState.settings.preferredVoiceURI}
        uiLanguage={lang}
        onClose={() => setInspectedData(null)}
      />
    </div>
  );
};
