import {checkpointReadyToComplete} from '../engine/sessionCompletion';
import {normalizeKanaCardDraft} from '../engine/cardDraft';
import {useDisclosure,AssistanceNotice} from '../../../disclosure';
import {LessonMeter,ReturnToPlan,SessionAnchor} from "../../../Learning"
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  HelpCircle,
  Keyboard,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Undo2,
  Volume2,
  X,
} from 'lucide-react';
import { ALL_CORPUS_ITEMS } from '../data/corpus';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  SMALL_KANA,
} from '../data/kanaInventory';
import type {
  EvaluationOutcome,
  FsrsRatingValue,
  JapaneseFontStyle,
  SessionCheckpoint,
  KanaCardDraft,
} from '../domain/types';
import { evaluateExerciseAnswer, type EvaluationResult } from '../engine/evaluator';
import {
  createMemoryTarget,
  evaluateSchedulingEligibility,
  makeTargetId,
  previewTargetRatings,
  type IntervalPreview,
} from '../engine/fsrsEngine';
import { useApp } from '../context/AppContext';
import { formatMeaning, pickLocalized, t, tr } from '../i18n';
import { StrokeOrderViewer } from './StrokeOrderViewer';
import { ToriMascot } from './ToriMascot';
import { MilestoneCompanionBridge } from './CompanionBridge';
import { HanamaruStamp } from './JapaneseAccents';

const FONT_CLASS: Record<JapaneseFontStyle, string> = {
  sans: 'font-jp-sans',
  serif: 'font-jp-serif',
  brush: 'font-jp-brush',
};

export const ExerciseRunner: React.FC = () => {
  const {
    state,
    activeSession,
    setLiveSessionActiveMs,
    saveActiveCardDraft,
    commandPaletteOpen,
    inspectedKanaId,
    audioCapabilities,
    audioNotice,
    clearAudioNotice,
    playAudio,
    pauseAndExitSession,
    commitExerciseAttempt,
    completeCurrentSession,
    undoReviewEvent,
  } = useApp();

  const locale = state.settings.locale;
  const [paused, setPaused] = useState(false);
  const [typedInput, setTypedInput] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [showKanaPad, setShowKanaPad] = useState(false);
  const [kanaPadTab, setKanaPadTab] = useState<'basic' | 'modified' | 'small'>('basic');
  const [selectedTiles, setSelectedTiles] = useState<number[]>([]);
  const [hintsShown, setHintsShown] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [evalResult, setEvalResult] = useState<EvaluationResult | null>(null);
  const [previews, setPreviews] = useState<IntervalPreview[]>([]);
  const [awaitingRating, setAwaitingRating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lastCommittedEventId, setLastCommittedEventId] = useState<string | null>(null);
  const [undoBanner, setUndoBanner] = useState<string | null>(null);
  const [hasAttemptedCurrent, setHasAttemptedCurrent] = useState(false);
  const [questionStartMs, setQuestionStartMs] = useState(() => Date.now());
  const activeMsRef = useRef(activeSession?.activeMs ?? 0);
  const isSubmittingRef = useRef(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [saveFailed,setSaveFailed]=useState(false);

  const currentItem = activeSession ? activeSession.items[activeSession.currentIndex] : null;
  const currentKana = currentItem ? KANA_BY_ID[currentItem.kanaId] : null;
  const currentWord = currentItem?.wordId
    ? ALL_CORPUS_ITEMS.find((w) => w.id === currentItem.wordId)
    : null;

  // Keep active timer accurate while unpaused and mirrored to AppContext for auto-pause
  useEffect(() => {
    if (!activeSession || paused) return;
    activeMsRef.current = activeSession.activeMs;
    setLiveSessionActiveMs(activeMsRef.current);
    const id = window.setInterval(() => {
      activeMsRef.current += 1000;
      setLiveSessionActiveMs(activeMsRef.current);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeSession?.sessionId, paused, setLiveSessionActiveMs]);

  const lastQuestion = useRef('')
  // Reset per-question local UI cleanly when advancing
  useEffect(() => {
    const key = JSON.stringify([activeSession?.sessionId,activeSession?.currentIndex])
    if(lastQuestion.current===key)return
    lastQuestion.current=key
    setTypedInput('');
    setSelectedTiles([]);
    setHintsShown(0);
    setRevealed(false);
    setEvalResult(null);
    setPreviews([]);
    setAwaitingRating(false);
    setSubmitting(false);
    isSubmittingRef.current = false;
    setHasAttemptedCurrent(false);
    setQuestionStartMs(Date.now());
    setUndoBanner(null);
    const saved=currentItem&&normalizeKanaCardDraft(activeSession?.cardDraft,currentItem);
    if(saved){
      setTypedInput(saved.typedInput);setSelectedTiles(saved.selectedTiles);setHintsShown(saved.hintsShown);
      setRevealed(saved.revealed);setHasAttemptedCurrent(saved.hasAttempted);setEvalResult(saved.result??null);
      if(saved.awaitingRating){setAwaitingRating(true);void loadPreviews()}
      return;
    }

    if (currentItem && currentItem.answerInterface === 'typed_input') {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }

    if (
      currentItem &&
      audioCapabilities.hasJapaneseVoice &&
      (currentItem.promptType === 'audio' || (state.settings.autoplayAudio && currentItem.audioText))
    ) {
      playAudio(currentItem.audioText ?? currentItem.promptMain);
    }
  }, [activeSession?.sessionId, activeSession?.currentIndex]);

  const loadPreviews = async () => {
    if (!currentItem || !activeSession) return;
    const tid = makeTargetId(currentItem.kanaId, currentItem.skill);
    const now = new Date();
    const target =
      state.targets[tid] ??
      (await createMemoryTarget(currentItem.kanaId, currentItem.skill, now, state.settings.desiredRetention));
    const list = await previewTargetRatings(target, now, state.settings.desiredRetention);
    setPreviews(list);
  };

  const hintsUsedLabels = useMemo(() => {
    const arr: string[] = [];
    for (let i = 0; i < hintsShown; i++) arr.push(`hint_${i + 1}`);
    if (revealed) arr.push('reveal');
    return arr;
  }, [hintsShown, revealed]);

  const aid=useDisclosure(currentItem?.kanaId??'',currentItem?.skill??'',activeSession?.sessionId??'',currentItem?.expectedAnswers??[])
  const makeDraft=():KanaCardDraft|undefined=>currentItem?{itemId:currentItem.id,typedInput,selectedTiles,hintsShown,revealed,awaitingRating,hasAttempted:hasAttemptedCurrent,result:evalResult??undefined}:undefined;
  const draftState=useRef({key:'',fingerprint:'',support:''});
  useEffect(()=>{
    if(!activeSession||!currentItem||isSubmittingRef.current||submitting||isComposing)return;
    const key=activeSession.sessionId+':'+activeSession.currentIndex+':'+currentItem.id,draft=makeDraft()!;
    if(draftState.current.key!==key){draftState.current={key,fingerprint:'',support:''};return}
    if(activeSession.completedItemIds.includes(currentItem.id))return;
    if(!draft.typedInput&&!draft.selectedTiles.length&&!draft.hintsShown&&!draft.revealed&&!draft.result&&!draftState.current.fingerprint)return;
    const fingerprint=JSON.stringify(draft),support=JSON.stringify([draft.hintsShown,draft.revealed,draft.result,draft.awaitingRating]);
    const save=()=>{
      if(isSubmittingRef.current||draftState.current.key!==key||draftState.current.fingerprint===fingerprint)return;
      draftState.current={key,fingerprint,support};
      void saveActiveCardDraft(activeSession.sessionId,activeSession.currentIndex,draft).catch(()=>{setSaveFailed(true);if(draftState.current.key===key)draftState.current.fingerprint=''});
    };
    const timer=window.setTimeout(save,(draft.revealed||draft.hintsShown||draft.result)&&support!==draftState.current.support?0:250);
    const hide=()=>{if(document.visibilityState==='hidden')save()};
    document.addEventListener('visibilitychange',hide);
    return()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',hide)};
  },[activeSession?.sessionId,activeSession?.currentIndex,currentItem?.id,typedInput,selectedTiles,hintsShown,revealed,awaitingRating,hasAttemptedCurrent,evalResult,submitting,isComposing,saveActiveCardDraft]);
  const allCommitted=checkpointReadyToComplete(activeSession);
  const completionAttempt=useRef<string|null>(null);
  useEffect(()=>{
    if(!allCommitted||!activeSession||submitting||isSubmittingRef.current||completionAttempt.current===activeSession.sessionId)return;
    completionAttempt.current=activeSession.sessionId;
    void completeCurrentSession(activeSession).catch(()=>setSaveFailed(true));
  },[allCommitted,activeSession,submitting,completeCurrentSession]);
  if (!activeSession || !currentItem) return null;
  const exitWithDraft=async()=>{
    if(isSubmittingRef.current)return;
    try{await pauseAndExitSession({...activeSession,activeMs:activeMsRef.current,cardDraft:makeDraft()})}catch{setSaveFailed(true)}
  };

  const progressPct = Math.round(((activeSession.currentIndex + 1) / activeSession.items.length) * 100);

  const advanceWithRecord = async (params: {
    outcome: EvaluationOutcome;
    userAnswer: string;
    ratingOverride?: FsrsRatingValue;
    confusedWithKanaId?: string;
  }) => {
    if (isSubmittingRef.current||activeSession.completedItemIds.includes(currentItem.id)) return;
    isSubmittingRef.current = true;
    setSubmitting(true);
    try {
      if(aid.check()){params.outcome='assisted';params.ratingOverride=1}
      const nextIndex = activeSession.currentIndex + 1;
      const isFinished = nextIndex >= activeSession.items.length;

      const nextCheckpoint: SessionCheckpoint = {
        ...activeSession,
        cardDraft:undefined,
        activeMs: activeMsRef.current,
        currentIndex: isFinished ? activeSession.currentIndex : nextIndex,
        completedItemIds: [...activeSession.completedItemIds, currentItem.id],
        results: [
          ...activeSession.results,
          {
            itemId: currentItem.id,
            kanaId: currentItem.kanaId,
            outcome: params.outcome,
            hintsUsed: hintsUsedLabels,
            isFirstAttempt: !hasAttemptedCurrent,
          },
        ],
      };

      const { reviewEvent } = await commitExerciseAttempt({
        exercise: currentItem,
        outcome: params.outcome,
        userAnswer: params.userAnswer,
        hintsUsed: aid.check()?[...hintsUsedLabels,'reference']:hintsUsedLabels,
        isFirstAttempt: !hasAttemptedCurrent,
        ratingOverride: params.ratingOverride,
        confusedWithKanaId: params.confusedWithKanaId,
        responseTimeMs: Date.now() - questionStartMs,
        nextCheckpoint,
      });

      aid.finish();
      if (reviewEvent) {
        setLastCommittedEventId(reviewEvent.eventId);
      }

    }catch{setSaveFailed(true)}
    finally {
      isSubmittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleEvaluateSubmission = async (rawAnswer: string, selectedOptionKanaId?: string) => {
    if (isSubmittingRef.current || evalResult) return;
    isSubmittingRef.current = true;
    setSubmitting(true);
    try {
      const res = evaluateExerciseAnswer({
        exercise: currentItem,
        rawInput: rawAnswer,
        selectedOptionKanaId,
        hintsUsed: hintsUsedLabels,
        hintRevealedAnswer: revealed,
      });
      setEvalResult(res);
      setHasAttemptedCurrent(true);

      const sched = evaluateSchedulingEligibility({
        exercise: currentItem,
        outcome: res.outcome,
        modifySchedule: activeSession.modifySchedule,
        hintsUsed: hintsUsedLabels,
      });

      if (sched.eligible) {
        await loadPreviews();
        setAwaitingRating(true);
      } else {
        setAwaitingRating(false);
      }
    } finally {
      isSubmittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleSelfReveal = async () => {
    if (isSubmittingRef.current || revealed) return;
    setRevealed(true);
    await loadPreviews();
    setAwaitingRating(true);
  };

  const handleUndoLast = async () => {
    if (!lastCommittedEventId) return;
    const ok = await undoReviewEvent(lastCommittedEventId);
    if (ok) {
      setLastCommittedEventId(null);
      setUndoBanner(
        tr(
          locale,
          'Last review reversed cleanly — previous FSRS card state restored.',
          '직전 복습 기록이 정확히 이전 FSRS 상태로 되돌려졌습니다.',
          'Letzte Wiederholung sauber rückgängig gemacht — vorheriger FSRS-Zustand wiederhergestellt.'
        )
      );
    }
  };

  const isKatakanaPad = currentItem.requiredScript === 'katakana';
  const padKana =
    kanaPadTab === 'basic'
      ? isKatakanaPad
        ? BASIC_KATAKANA
        : BASIC_HIRAGANA
      : kanaPadTab === 'modified'
        ? isKatakanaPad
          ? MODIFIED_KATAKANA
          : MODIFIED_HIRAGANA
        : SMALL_KANA.filter((k) =>
            isKatakanaPad ? k.script === 'katakana' || k.script === 'symbol' : k.script === 'hiragana'
          );
  const assembledWord =
    currentItem.tiles && selectedTiles.length > 0
      ? selectedTiles.map((idx) => currentItem.tiles![idx]).join('')
      : '';

  const confusedKana = evalResult?.confusedWithKanaId ? KANA_BY_ID[evalResult.confusedWithKanaId] : null;

  // Scoped keyboard shortcuts via stable ref (disabled inside inputs/IME and whenever overlays are open)
  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
    if (allCommitted || paused || commandPaletteOpen || inspectedKanaId || isSubmittingRef.current) return;
    if (e.metaKey || e.ctrlKey || e.altKey || isComposing) return;
    const tag = (document.activeElement?.tagName ?? '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const key = e.key;
      const lower = key.toLowerCase();

      // Replay audio
      if (lower === 'r' && (currentItem.audioText || currentItem.promptMain)) {
        e.preventDefault();
        playAudio(currentItem.audioText ?? currentItem.promptMain);
        return;
      }

      // Reveal next hint
      if (
        lower === 'h' &&
        !evalResult &&
        currentItem.family !== 'discovery' &&
        currentItem.answerInterface !== 'self_assessment' &&
        hintsShown < currentItem.hints.length
      ) {
        e.preventDefault();
        setHintsShown((h) => h + 1);
        return;
      }

      // Undo last committed review
      if (lower === 'z' && lastCommittedEventId) {
        e.preventDefault();
        void handleUndoLast();
        return;
      }

      // Numeric keys 1-4: either FSRS rating or multiple-choice option
      if (/^[1-4]$/.test(key)) {
        const idx = Number(key) - 1;
        if (awaitingRating && previews.length > 0) {
          const preview = previews.find((p) => p.rating === idx + 1);
          if (preview) {
            const isErrorLocked = evalResult && !evalResult.isPass && preview.rating > 1;
            const isHintCapped = hintsUsedLabels.length > 0 && preview.rating > 2;
            if (!isErrorLocked && !isHintCapped) {
              e.preventDefault();
              void advanceWithRecord({
                outcome:
                  evalResult?.outcome ?? (preview.rating === 1 ? 'incorrect' : 'self_assessed'),
                userAnswer: evalResult?.normalizedInput ?? `self:${preview.rating}`,
                ratingOverride: preview.rating,
                confusedWithKanaId: evalResult?.confusedWithKanaId,
              });
            }
          }
          return;
        }

        if (
          !evalResult &&
          currentItem.answerInterface === 'multiple_choice' &&
          currentItem.options &&
          currentItem.options[idx]
        ) {
          e.preventDefault();
          const opt = currentItem.options[idx];
          void handleEvaluateSubmission(opt.label, opt.kanaId);
          return;
        }
      }

      // Enter: advance discovery, reveal self-assessment, or continue after non-FSRS feedback
      if (key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') {
        if (currentItem.answerInterface === 'discovery_ack') {
          e.preventDefault();
          void advanceWithRecord({ outcome: 'correct', userAnswer: 'discovered' });
          return;
        }
        if (currentItem.answerInterface === 'self_assessment' && !revealed) {
          e.preventDefault();
          void handleSelfReveal();
          return;
        }
        if (evalResult && !awaitingRating) {
          e.preventDefault();
          void advanceWithRecord({
            outcome: evalResult.outcome,
            userAnswer: evalResult.normalizedInput,
            confusedWithKanaId: evalResult.confusedWithKanaId,
          });
        }
      }
    };

  useEffect(() => {
    const listener = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  if(allCommitted)return <section data-testid="kana-finalizing" className="mx-auto max-w-3xl px-4 py-8 space-y-4">
    <h2 className="text-xl font-bold">{tr(locale,"All answers recorded","모든 답변이 저장됨","Alle Antworten erfasst")}</h2>
    {saveFailed?<><p role="alert">{tr(locale,"Answers are retained. The session summary could not be saved; reopen to finish without grading again.","답변은 보존되었습니다. 완료 기록을 저장하지 못했습니다. 다시 열면 재채점 없이 완료됩니다.","Antworten bleiben erhalten. Abschluss konnte nicht gespeichert werden; öffne die Sitzung erneut, ohne nochmals zu bewerten.")}</p><button className="min-h-11 rounded-xl border px-4 py-2" onClick={()=>location.reload()}>{tr(locale,"Reopen and finish","다시 열고 완료","Erneut öffnen und abschließen")}</button></>:<p role="status">{tr(locale,"Saving session summary…","완료 기록 저장 중…","Sitzungsabschluss wird gespeichert…")}</p>}
  </section>;
  return (
    <div className="r89-foundations-session mx-auto max-w-3xl px-4 py-6 sm:px-6">
      {aid.seen && <AssistanceNotice/>}{saveFailed&&<p role="alert">{tr(locale,"Progress was not saved. Reload saved progress before continuing.","진도가 저장되지 않았습니다. 계속하기 전에 저장된 진도를 다시 불러오세요.","Fortschritt wurde nicht gespeichert. Lade den gespeicherten Stand vor dem Weiterlernen.")}</p>}
      <div className="r89-study-tools flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {pickLocalized(locale, activeSession.title)} ·{' '}
            {activeSession.modifySchedule ? t(locale, 'session.scheduleOn') : t(locale, 'session.scheduleOff')}
          </p>

        </div>

        <div className="r89-study-tools flex flex-wrap items-center gap-2">
          {lastCommittedEventId && (
            <button
              type="button"
              onClick={() => void handleUndoLast()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Undo2 className="h-3.5 w-3.5" />
              {t(locale, 'common.undo')}
            </button>
          )}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused?t(locale,'common.resume'):new URLSearchParams(location.search).has('round')?tr(locale,'Pause card','문항 일시 정지','Karte pausieren'):t(locale,'session.pause')}
          </button>
          <button
            type="button"
            onClick={() =>
              void exitWithDraft()
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-3.5 w-3.5" />
            {t(locale, 'session.exit')}
          </button>
        </div>
      </div>

      <LessonMeter index={activeSession.currentIndex} total={activeSession.items.length} />
      {undoBanner && (
        <div className="mt-3 rounded-xl border border-[#1F7A54]/25 bg-[#ECFDF5] px-4 py-2 text-xs text-[#1F7A54] dark:border-[#4FD19B]/25 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]">
          {undoBanner}
        </div>
      )}

      {audioNotice && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
          <span>{audioNotice}</span>
          <button
            type="button"
            onClick={clearAudioNotice}
            aria-label={t(locale, 'common.close')}
            className="rounded-lg p-0.5 text-amber-700 hover:bg-amber-200/60 dark:text-amber-200 dark:hover:bg-amber-500/20"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {paused ? (
        <div className="app-card mt-8 p-8 text-center">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            {t(locale, 'session.pausedTitle')}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {t(locale, 'session.pausedBody')}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setPaused(false)}
              className="rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
            >
              {t(locale, 'common.resume')}
            </button>
            <button
              type="button"
              onClick={() =>
                void exitWithDraft()
              }
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t(locale, 'session.exit')}
            </button>
          </div>
        </div>
      ) : (
        <div className="app-card r138-question-card mt-6 p-6 sm:p-8">
          {!evalResult&&!revealed&&<SessionAnchor kind="question" stageKey={activeSession.currentIndex}/>}
          {/* Exercise Instruction */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold">
              {(() => {
                const labels: Record<string, { en: string; ko: string; de: string }> = {
                  discovery: { en: 'New Character', ko: '신규 문자 탐색', de: 'Neues Zeichen' },
                  character_recognition: { en: 'Character Recognition', ko: '문자 인식', de: 'Zeichenerkennung' },
                  independent_retrieval: { en: 'Independent Recall', ko: '독립 회상 · 입력', de: 'Freier Abruf · Eingabe' },
                  script_correspondence: { en: 'Cross-Script Match', ko: '히라가나↔가타카나 대응', de: 'Hiragana↔Katakana-Zuordnung' },
                  audio_recognition: { en: 'Listening Recognition', ko: '음성 듣기 식별', de: 'Hörerkennung' },
                  dictation: { en: 'Audio Dictation', ko: '듣기 받아쓰기', de: 'Hördiktat' },
                  character_discrimination: { en: 'Visual Discrimination', ko: '혼동 문자 구별', de: 'Visuelle Unterscheidung' },
                  word_construction: { en: 'Word Construction', ko: '단어 타일 조합', de: 'Wortbildung' },
                  mora_pronunciation: { en: 'Mora Rhythm', ko: '모라 박자', de: 'Moren-Rhythmus' },
                  reading_fluency: { en: 'Word Reading', ko: '단어 읽기 해독', de: 'Wortlesen' },
                  contextual_application: { en: 'Practical Reading', ko: '실전 표지판 읽기', de: 'Alltags-Schilder lesen' },
                  handwriting_self_compare: { en: 'Handwriting Practice', ko: '손글씨 연습', de: 'Handschrift-Übung' },
                };
                const entry = labels[currentItem.family];
                return entry ? entry[locale] : currentItem.family.replace(/_/g, ' ');
              })()}
            </span>
            {currentItem.fontStyle !== 'sans' && (
              <span>
                {tr(locale, 'Font', '서체', 'Schrift')}:{' '}
                {currentItem.fontStyle === 'serif'
                  ? tr(locale, 'Mincho', '명조', 'Mincho')
                  : tr(locale, 'Brush', '손글씨', 'Pinsel')}
              </span>
            )}
          </div>

          {currentItem.promptSub && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {pickLocalized(locale, currentItem.promptSub)}
            </p>
          )}

          {/* DISCOVERY CARD */}
          {currentItem.answerInterface === 'discovery_ack' && currentKana ? (
            <div className="mt-6 space-y-6">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-5">
                  <div
                    lang="ja"
                    className="flex h-28 w-28 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-6xl font-medium text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 font-jp-sans"
                  >
                    {currentKana.char}
                  </div>
                  <div>
                    <p className="font-display text-4xl font-bold text-[#254E8A] dark:text-[#6EA3F2]">
                      {currentKana.romaji}
                    </p>
                    {locale === 'ko' && state.settings.showHangulCues && (
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {currentKana.hangulCue}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => playAudio(currentKana.char)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {t(locale, 'common.listen')}
                    </button>
                  </div>
                </div>

                <StrokeOrderViewer
                  char={currentKana.char}
                  locale={locale}
                  size={104}
                  reducedMotion={state.settings.reducedMotion}
                />
              </div>

              <div className="space-y-2 rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
                <p className="text-sm text-slate-900 dark:text-slate-50">
                  {pickLocalized(locale, currentKana.pronunciationNote)}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {pickLocalized(locale, currentKana.mnemonic)}
                </p>
                {currentKana.sampleWord && (
                  <p className="pt-1 text-xs text-[#254E8A] dark:text-[#6EA3F2]">
                    {tr(locale, 'Example: ', '예시 단어: ', 'Beispiel: ')}
                    <span lang="ja" className="text-sm font-semibold">
                      {currentKana.sampleWord.kana}
                    </span>{' '}
                    ({currentKana.sampleWord.romaji}) —{' '}
                    {formatMeaning(currentKana.sampleWord.meaning, state.settings.translationDisplay, locale) ??
                      pickLocalized(locale, currentKana.sampleWord.meaning)}
                  </p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() =>
                    void advanceWithRecord({ outcome: 'correct', userAnswer: 'discovered' })
                  }
                  className="rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                >
                  {t(locale, 'common.continue')}
                </button>
              </div>
            </div>
          ) : (
            /* ACTIVE EXERCISE PROMPT */
            <div className="mt-6 space-y-6">
              {/* Prompt Display */}
              <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 px-6 py-8 text-center dark:bg-[#1A2232]">
                {currentItem.promptType === 'audio' ? (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => playAudio(currentItem.audioText ?? currentItem.promptMain)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                    >
                      <Volume2 className="h-5 w-5" />
                      {t(locale, 'common.listen')}
                    </button>
                    {!audioCapabilities.hasJapaneseVoice && (
                      <p className="text-xs text-[#D14334] dark:text-[#F27B6D]">
                        {t(locale, 'session.audioUnavailable')}
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    {currentItem.promptType === 'kana' || currentItem.promptType === 'script_pair' ? (
                      <div
                        lang="ja"
                        data-study-prompt="kana-glyph"
                        className={`flex h-32 w-32 items-center justify-center rounded-2xl border border-slate-200 bg-white text-6xl font-medium tracking-wide text-slate-900 shadow-xs sm:h-36 sm:w-36 sm:text-7xl dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-50 ${FONT_CLASS[currentItem.fontStyle]}`}
                      >
                        {currentItem.promptMain}
                      </div>
                    ) : (
                      <div
                        lang={currentItem.promptType === 'romaji' ? undefined : 'ja'}
                        data-study-prompt="kana-text"
                        className={`text-3xl font-medium tracking-wide text-slate-900 sm:text-4xl dark:text-slate-50 ${
                          currentItem.promptType === 'romaji'
                            ? 'font-display'
                            : FONT_CLASS[currentItem.fontStyle]
                        }`}
                      >
                        {currentItem.promptMain}
                      </div>
                    )}
                    {currentWord && (
                      <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                        {formatMeaning(currentWord.meaning, state.settings.translationDisplay, locale)}
                      </p>
                    )}
                    {currentItem.audioText && currentItem.promptType !== 'kana' && (
                      <button
                        type="button"
                        onClick={() => playAudio(currentItem.audioText!)}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        {t(locale, 'common.listen')}
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Progressive Hint Ladder */}
              {hintsShown > 0 && currentItem.hints.length > 0 && (
                <div className="space-y-1.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                  {currentItem.hints.slice(0, hintsShown).map((h, i) => (
                    <p key={i}>
                      {tr(locale, `Hint ${i + 1}: `, `힌트 ${i + 1}: `, `Hinweis ${i + 1}: `)}
                      {pickLocalized(locale, h)}
                    </p>
                  ))}
                </div>
              )}

              {/* INTERFACE 1: MULTIPLE CHOICE */}
              {currentItem.answerInterface === 'multiple_choice' && currentItem.options && !evalResult && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {currentItem.options.map((opt) => {
                    const localizedSub = opt.subLabelLocalized
                      ? formatMeaning(opt.subLabelLocalized, state.settings.translationDisplay, locale)
                      : locale === 'ko' && state.settings.showHangulCues
                        ? opt.subLabel
                        : null;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={submitting}
                        onClick={() => void handleEvaluateSubmission(opt.label, opt.kanaId)}
                        className="flex min-h-[56px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-all hover:border-[#254E8A] hover:bg-[#EFF5FF] disabled:opacity-50 dark:border-slate-700/80 dark:bg-[#1A2232] dark:hover:border-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                      >
                        <span
                          lang={/[\u3040-\u30FF]/.test(opt.label) ? 'ja' : undefined}
                          className="text-xl font-semibold text-slate-900 dark:text-slate-50"
                        >
                          {opt.label}
                        </span>
                        {localizedSub && (
                          <span className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {localizedSub}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* INTERFACE 2: TYPED INPUT */}
              {currentItem.answerInterface === 'typed_input' && !evalResult && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (isComposing) return;
                    void handleEvaluateSubmission(typedInput);
                  }}
                  className="space-y-3"
                >
                  <div className="flex gap-2">
                    <input
                      data-study-response="true"
                      ref={inputRef}
                      type="text"
                      value={typedInput}
                      onChange={(e) => setTypedInput(e.target.value)}
                      onCompositionStart={() => setIsComposing(true)}
                      onCompositionEnd={() => setIsComposing(false)}
                      placeholder={t(locale, 'session.typePlaceholder')}
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#254E8A] focus:outline-none dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-[#6EA3F2]"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-xl bg-[#254E8A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                    >
                      {t(locale, 'session.check')}
                    </button>
                  </div>

                  {currentItem.requiredScript && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowKanaPad((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                      >
                        <Keyboard className="h-3.5 w-3.5" />
                        {t(locale, 'session.kanaPadToggle')}
                      </button>
                      {showKanaPad && (
                        <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#1A2232]">
                          <div className="flex flex-wrap items-center gap-1">
                            {(
                              [
                                { id: 'basic', label: tr(locale, 'Basic', '기본', 'Grund') },
                                { id: 'modified', label: tr(locale, 'Dakuten / ゛゜', '탁음 · 반탁음', 'Dakuten / ゛゜') },
                                { id: 'small', label: tr(locale, 'Small / ー', '작은 가나 · ー', 'Klein / ー') },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setKanaPadTab(tab.id)}
                                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                                  kanaPadTab === tab.id
                                    ? 'bg-[#254E8A] text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]'
                                    : 'bg-white text-slate-600 hover:text-slate-900 dark:bg-[#131924] dark:text-slate-300'
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>
                          <div className="grid grid-cols-8 gap-1 sm:grid-cols-10">
                            {padKana.map((k) => (
                              <button
                                key={k.id}
                                type="button"
                                lang="ja"
                                onClick={() => setTypedInput((prev) => prev + k.char)}
                                className="rounded-lg border border-slate-200 bg-white py-1.5 text-sm font-medium text-slate-900 hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-100 dark:hover:border-[#6EA3F2]"
                              >
                                {k.char}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </form>
              )}

              {/* INTERFACE 3: TILE ASSEMBLY */}
              {currentItem.answerInterface === 'tile_assembly' && currentItem.tiles && !evalResult && (
                <div className="space-y-4">
                  <div className="flex min-h-[58px] flex-wrap items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-[#1A2232]">
                    {selectedTiles.length === 0 ? (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {tr(locale, 'Tap kana tiles below in order', '아래 가나 타일을 순서대로 클릭하세요', 'Kana-Kacheln unten in der richtigen Reihenfolge antippen')}
                      </span>
                    ) : (
                      selectedTiles.map((tileIdx, orderIdx) => (
                        <button
                          key={`${tileIdx}-${orderIdx}`}
                          type="button"
                          lang="ja"
                          onClick={() =>
                            setSelectedTiles((prev) => prev.filter((_, i) => i !== orderIdx))
                          }
                          className="rounded-xl bg-[#254E8A] px-3.5 py-1.5 text-xl font-medium text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                        >
                          {currentItem.tiles![tileIdx]}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap justify-center gap-2">
                    {currentItem.tiles.map((tile, idx) => {
                      const used = selectedTiles.includes(idx);
                      return (
                        <button
                          key={`${tile}-${idx}`}
                          type="button"
                          lang="ja"
                          disabled={used}
                          onClick={() => setSelectedTiles((prev) => [...prev, idx])}
                          className="min-w-[52px] rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xl font-medium text-slate-900 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] disabled:opacity-30 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2]"
                        >
                          {tile}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTiles([])}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {t(locale, 'common.clear')}
                    </button>
                    <button
                      type="button"
                      disabled={selectedTiles.length === 0}
                      onClick={() => void handleEvaluateSubmission(assembledWord)}
                      className="rounded-xl bg-[#254E8A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] disabled:opacity-40 dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                    >
                      {t(locale, 'session.check')}
                    </button>
                  </div>
                </div>
              )}

              {/* INTERFACE 4: MORA COUNTER */}
              {currentItem.answerInterface === 'mora_counter' && !evalResult && (
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => void handleEvaluateSubmission(String(n))}
                      className="min-h-[48px] rounded-xl border border-slate-200 bg-white text-base font-semibold text-slate-900 transition-colors hover:border-[#254E8A] hover:bg-[#EFF5FF] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-50 dark:hover:border-[#6EA3F2] tabular-nums"
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}

              {/* INTERFACE 5: MENTAL RECALL SELF-ASSESSMENT */}
              {currentItem.answerInterface === 'self_assessment' && !revealed && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => void handleSelfReveal()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                  >
                    <Eye className="h-4 w-4" />
                    {t(locale, 'common.reveal')}
                  </button>
                </div>
              )}

              {/* Support Action Row (Hint, Reveal, Skip) while unanswered */}
              {!evalResult && currentItem.answerInterface !== 'self_assessment' && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    {hintsShown < currentItem.hints.length && (
                      <button
                        type="button"
                        onClick={() => setHintsShown((h) => h + 1)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        {t(locale, 'common.hint')} ({hintsShown}/{currentItem.hints.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setRevealed(true);
                        setEvalResult({
                          outcome: 'revealed',
                          isPass: false,
                          normalizedInput: '',
                          feedback: {
                            en: `Answer: "${currentItem.expectedAnswers[0]}". ${currentItem.explanation.en}`,
                            ko: `정답: "${currentItem.expectedAnswers[0]}". ${currentItem.explanation.ko}`,
                            de: `Antwort: „${currentItem.expectedAnswers[0]}“. ${currentItem.explanation.de ?? currentItem.explanation.en}`,
                          },
                        });
                        if (activeSession.modifySchedule && currentItem.eligibleForFsrs) {
                          void loadPreviews();
                          setAwaitingRating(true);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {t(locale, 'common.reveal')}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      void advanceWithRecord({ outcome: 'skipped', userAnswer: '' })
                    }
                    className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                    {t(locale, 'common.skip')}
                  </button>
                </div>
              )}

              {/* FEEDBACK & ADAPTIVE REMEDIATION PANEL */}
              {(evalResult || (currentItem.answerInterface === 'self_assessment' && revealed)) && (
                <div className="r138-feedback space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <SessionAnchor stageKey={activeSession.currentIndex}/>
                  {evalResult && (
                    <div
                      className={`rounded-xl border p-4 ${
                        evalResult.isPass
                          ? 'border-[#1F7A54]/25 bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B]/25 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]'
                          : 'border-[#D14334]/25 bg-[#FEF2F2] text-[#D14334] dark:border-[#F27B6D]/25 dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {evalResult.isPass ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                        )}
                        <div className="space-y-1">
                          <p role="status" className="text-sm font-semibold">
                            {pickLocalized(locale, evalResult.feedback)}
                          </p>
                          <p className="text-xs opacity-90">
                            {pickLocalized(locale, currentItem.explanation)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {evalResult&&currentItem.answerInterface==='typed_input'&&<div className="r138-answer-pair"><div><span>{tr(locale,"Your answer","내 답안","Deine Antwort")}</span><strong>{evalResult.normalizedInput||"—"}</strong></div><div><span>{tr(locale,"Expected answer","기대 정답","Erwartete Antwort")}</span><strong>{[...new Set(currentItem.expectedAnswers)].slice(0,4).join(" · ")}</strong></div></div>}
                  {currentItem.answerInterface === 'self_assessment' && revealed && (
                    <div className="rounded-xl border border-[#254E8A]/20 bg-[#EFF5FF] p-4 text-center dark:border-[#6EA3F2]/25 dark:bg-[#6EA3F2]/15">
                      <p className="font-display text-2xl font-bold text-[#254E8A] dark:text-[#6EA3F2]">
                        {currentItem.expectedAnswers[0]}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {pickLocalized(locale, currentItem.explanation)}
                      </p>
                    </div>
                  )}

                  {/* Adaptive Visual Confusion Remediation on Error */}
                  {evalResult && !evalResult.isPass && currentKana && (
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {t(locale, 'session.remediationTitle')}
                        </h4>
                        <button
                          type="button"
                          onClick={() => playAudio(currentKana.char)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#254E8A] hover:underline dark:text-[#6EA3F2]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          {t(locale, 'common.replay')}
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <div className="rounded-xl border border-[#1F7A54]/30 bg-white px-4 py-2 text-center dark:border-[#4FD19B]/35 dark:bg-[#131924]">
                          <p lang="ja" className="text-3xl font-medium text-slate-900 dark:text-slate-50">
                            {currentKana.char}
                          </p>
                          <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                            {currentKana.romaji}
                          </p>
                        </div>
                        {confusedKana && (
                          <div className="rounded-xl border border-[#D14334]/30 bg-white px-4 py-2 text-center dark:border-[#F27B6D]/35 dark:bg-[#131924]">
                            <p lang="ja" className="text-3xl font-medium text-slate-900 dark:text-slate-50">
                              {confusedKana.char}
                            </p>
                            <p className="text-xs font-semibold text-[#D14334] dark:text-[#F27B6D]">
                              {confusedKana.romaji}
                            </p>
                          </div>
                        )}
                        <p className="flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {pickLocalized(locale, currentKana.mnemonic)}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Interval Preview Rating Bar OR Simple Next */}
                  {awaitingRating && previews.length===0 ? <p role="status">{tr(locale,"Loading review intervals…","복습 간격 불러오는 중…","Wiederholungsintervalle werden geladen…")}</p> : awaitingRating && previews.length > 0 ? (
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t(locale, 'session.ratingPrompt')}
                      </p>
                      <div className="r138-ratings grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {previews.map((p) => {
                          const isErrorLocked =
                            evalResult && !evalResult.isPass && p.rating > 1;
                          const isHintCapped =
                            hintsUsedLabels.length > 0 && p.rating > 2;
                          const disabled = Boolean(isErrorLocked || isHintCapped);
                          const labelKey =
                            p.rating === 1
                              ? 'session.rating.again'
                              : p.rating === 2
                                ? 'session.rating.hard'
                                : p.rating === 3
                                  ? 'session.rating.good'
                                  : 'session.rating.easy';
                          return (
                            <button
                              key={p.rating}
                              data-review-rating={["","again","hard","good","easy"][p.rating]}
                              type="button"
                              disabled={disabled}
                              onClick={() =>
                                void advanceWithRecord({
                                  outcome:
                                    evalResult?.outcome ??
                                    (p.rating === 1 ? 'incorrect' : 'self_assessed'),
                                  userAnswer: evalResult?.normalizedInput ?? `self:${p.rating}`,
                                  ratingOverride: p.rating,
                                  confusedWithKanaId: evalResult?.confusedWithKanaId,
                                })
                              }
                              className={`flex flex-col items-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                                p.rating === 1
                                  ? 'border-[#D14334]/30 bg-[#FEF2F2] text-[#D14334] hover:bg-[#FEE2E2] dark:border-[#F27B6D]/30 dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]'
                                  : p.rating === 2
                                    ? 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-400'
                                    : p.rating === 3
                                      ? 'border-[#1F7A54]/30 bg-[#ECFDF5] text-[#1F7A54] hover:bg-[#D1FAE5] dark:border-[#4FD19B]/30 dark:bg-[#4FD19B]/15 dark:text-[#4FD19B]'
                                      : 'border-[#254E8A]/30 bg-[#EFF5FF] text-[#254E8A] hover:bg-[#DBEAFE] dark:border-[#6EA3F2]/30 dark:bg-[#6EA3F2]/15 dark:text-[#6EA3F2]'
                              }`}
                            >
                              <span>{t(locale, labelKey)}</span>
                              <span className="mt-0.5 font-mono text-[11px] opacity-80 tabular-nums">
                                {tr(locale, p.labelEn, p.labelKo, p.labelDe)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <ToriMascot
                        mode={state.settings.mascotMode}
                        reducedMotion={state.settings.reducedMotion}
                        size="sm"
                        mood={evalResult?.isPass ? 'happy' : 'encouraging'}
                        message={
                          evalResult?.isPass
                            ? t(locale, 'mascot.correct')
                            : t(locale, 'mascot.encourage')
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          void advanceWithRecord({
                            outcome: evalResult?.outcome ?? 'correct',
                            userAnswer: evalResult?.normalizedInput ?? '',
                            confusedWithKanaId: evalResult?.confusedWithKanaId,
                          })
                        }
                        className="shrink-0 rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                      >
                        {activeSession.currentIndex + 1 >= activeSession.items.length
                          ? t(locale, 'common.finish')
                          : t(locale, 'common.next')}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const SessionSummaryCard: React.FC = () => {
  const { state, lastSummary, clearLastSummary, setRoute, startAdaptiveSession, startLessonSession } =
    useApp();
  if (!lastSummary) return null;

  const locale = state.settings.locale;
  const { session, title, missedKanaIds, assessment } = lastSummary;
  const mins = Math.max(1, Math.round(session.activeMs / 60000));
  const isPerfect = session.incorrect === 0 && session.totalItems > 0;
  const accuracyRatio =
    session.totalItems > 0 ? session.independentCorrect / session.totalItems : 1;
  const cheerJa = isPerfect
    ? '完璧！'
    : accuracyRatio >= 0.75
      ? 'よくできました！'
      : 'いい調子！';
  const cheerSub = isPerfect
    ? tr(locale, 'Flawless!', '완벽해요!', 'Fehlerfrei!')
    : accuracyRatio >= 0.75
      ? tr(locale, 'Well done!', '잘했어요!', 'Gut gemacht!')
      : tr(locale, 'Great effort!', '좋은 흐름이에요!', 'Weiter so!');

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="app-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="flex items-center gap-3.5">
            {state.settings.gamificationEnabled && (
              <HanamaruStamp
                size="md"
                perfect={isPerfect}
                animate
                label={cheerJa}
              />
            )}
            <div>
              <p className="text-xs font-semibold text-[#1F7A54] dark:text-[#4FD19B]">
                {t(locale, 'session.summaryTitle')}
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                {pickLocalized(locale, title)}
              </h2>
            </div>
          </div>
          <ToriMascot
            mode={state.settings.mascotMode}
            reducedMotion={state.settings.reducedMotion}
            mood="celebrating"
            size="sm"
            cheerJa={state.settings.gamificationEnabled ? cheerJa : undefined}
            cheerSub={state.settings.gamificationEnabled ? cheerSub : undefined}
          />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-[#1A2232]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{t(locale, 'session.summaryCompleted')}</dt>
            <dd className="mt-1 font-sans text-2xl font-bold text-slate-900 dark:text-slate-50">
              {session.totalItems}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-[#1A2232]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{t(locale, 'session.summaryIndependent')}</dt>
            <dd className="mt-1 font-sans text-2xl font-bold text-[#1F7A54] dark:text-[#4FD19B]">
              {session.independentCorrect}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-[#1A2232]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{t(locale, 'session.summaryErrors')}</dt>
            <dd className="mt-1 font-sans text-2xl font-bold text-[#D14334] dark:text-[#F27B6D]">
              {session.incorrect}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-[#1A2232]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{t(locale, 'session.summaryDuration')}</dt>
            <dd className="mt-1 font-sans text-2xl font-bold text-slate-900 dark:text-slate-50">
              {mins} {t(locale, 'curriculum.minutes')}
            </dd>
          </div>
        </dl>

        {assessment && (
          <div className="mt-5 rounded-xl border border-[#254E8A]/20 bg-[#EFF5FF] p-4 dark:border-[#6EA3F2]/25 dark:bg-[#6EA3F2]/15">
            <p className="text-sm font-semibold text-[#254E8A] dark:text-[#6EA3F2]">
              {tr(
                locale,
                `Accuracy (first attempt): ${assessment.accuracyPercent ?? 0}%`,
                `진단 정확도 (첫 시도 기준): ${assessment.accuracyPercent ?? 0}%`,
                `Diagnose-Genauigkeit (Erstversuch): ${assessment.accuracyPercent ?? 0}%`
              )}
            </p>
            {assessment.recommendedLessonId && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {tr(
                    locale,
                    'Jump straight into your recommended starting lesson.',
                    '추천 시작 레슨으로 바로 이동할 수 있습니다.',
                    'Starte direkt mit deiner empfohlenen Lektion.'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clearLastSummary();
                    void startLessonSession(assessment.recommendedLessonId!);
                  }}
                  className="rounded-xl bg-[#254E8A] px-3 py-1.5 text-xs font-semibold text-white dark:bg-[#6EA3F2] dark:text-[#0B0F17]"
                >
                  {t(locale, 'curriculum.startLesson')}
                </button>
              </div>
            )}
          </div>
        )}

        {missedKanaIds.length > 0 && (
          <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-[#1A2232]">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {tr(locale, 'Characters to Reinforce', '다시 복습하면 좋은 글자', 'Zeichen zum Festigen')}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {missedKanaIds.map((id) => {
                const k = KANA_BY_ID[id];
                if (!k) return null;
                return (
                  <span
                    key={id}
                    className="inline-flex items-baseline gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-sm dark:border-slate-700/80 dark:bg-[#131924]"
                  >
                    <span lang="ja" className="font-medium text-slate-900 dark:text-slate-50">
                      {k.char}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{k.romaji}</span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Contextual Companion Next-Step Bridge */}
        <div className="mt-5">
          <MilestoneCompanionBridge
            title={tr(
              locale,
              'Continue with Kotoba or Bunshō',
              'Kotoba · Bunshō로 학습 이어가기',
              'Weiter mit Kotoba oder Bunshō'
            )}
            description={tr(
              locale,
              'Practice vocabulary & kanji in Kotoba or read sentences in Bunshō.',
              'Kotoba에서 단어·한자를, Bunshō에서 문장·문법을 이어서 학습하세요.',
              'Übe Vokabeln & Kanji in Kotoba oder lies Sätze in Bunshō.'
            )}
            kotobaSection={assessment ? 'vocabulary' : 'dictionary'}
            bunshouSection={assessment ? 'grammar' : 'sentences'}
          />
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          {missedKanaIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearLastSummary();
                void startAdaptiveSession({
                  purpose: 'weakness',
                  customKanaIds: missedKanaIds,
                  maxItems: Math.min(12, missedKanaIds.length * 2),
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D14334]/35 bg-[#FEF2F2] px-4 py-2.5 text-sm font-semibold text-[#D14334] transition-colors hover:bg-[#FEE2E2] dark:border-[#F27B6D]/35 dark:bg-[#F27B6D]/15 dark:text-[#F27B6D]"
            >
              <RotateCcw className="h-4 w-4" />
              {t(locale, 'session.summaryPracticeWeak')}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              clearLastSummary();
              setRoute('hub');
            }}
            className="rounded-xl bg-[#254E8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
          >
            {t(locale, 'session.summaryBackHub')}
          </button>
          <ReturnToPlan onLeave={clearLastSummary}/>
        </div>
      </div>
    </div>
  );
};
