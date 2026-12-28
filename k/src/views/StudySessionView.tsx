import { abilityLabel, contextReviewWords, kanjiSpecialReview } from "../engine/reviewExercises";
import { ReviewAnswerDetails } from "../components/ReviewAnswerDetails";
import { ReviewHandwritingPad } from "../components/ReviewHandwritingPad";
import "../components/reviewStudio.css";
import { buildLessonMix, buildPracticeMix } from "../engine/lessonMix";
import {useDisclosure,AssistanceNotice} from '../../../disclosure';
import {LessonMeter,ReturnToPlan} from "../../../Learning"
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArrowLeft,
  Check,
  Flag,
  HelpCircle,
  Maximize2,
  Mic,
  Minimize2,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Trash2,
  Undo2,
  Volume2,
} from 'lucide-react';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import {
  generateKanjiExercise,
  generateVocabExercise,
  selectExerciseFamilyForKanjiTarget,
  selectExerciseFamilyForVocabTarget,
} from '../engine/exerciseGenerator';
import { evaluateAnswer, resolveScopedPersonalAliases } from '../engine/evaluator';
import { classifyExerciseEvidence, buildMemoryTargetId } from '../engine/evidence';
import { createNewMemoryTarget, previewFSRSRatings, toLocalDateString } from '../engine/fsrsEngine';
import { convertRomajiImeLive, finalizeAutoImeSubmission } from '../engine/qolHelpers';
import { audioService, LocalSpokenRecorder } from '../services/audioService';
import { AudioButton } from '../components/AudioButton';
import { MascotCompanion } from '../components/MascotCompanion';
import type { EvaluationResult, ExerciseItem } from '../types/study';
import type { AssistanceFlags, FSRSRatingName, FuriganaMode, StudySessionCheckpoint } from '../types/learner';

// Audio is the prompt in listening exercises; it is an answer in reading,
 // production and cloze exercises, so never autoplay it there.
function audioDiscloses(item:ExerciseItem|undefined) {
  return !!item && (item.testedAbility==="vocab-reading" || item.testedAbility==="kanji-context-reading" ||
    item.testedAbility==="vocab-production" || item.testedAbility==="kanji-recall" || item.family.includes("cloze"));
}
export const StudySessionView: React.FC = () => {
  const {
    activeStudy,
    closeStudy,
    preferences,
    updatePreferences,
    memoryTargets,
    sessions,
    kanjiList,
    t,
    getLexemeById,
    commitScheduledReview,
    recordNonScheduledAttempt,
    undoLastReview,
    markLessonProgress,
    saveSessionCheckpoint,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    audioAvailable,
    addPersonalCorrection,
    buryTargetForToday,
    zenMode,
    toggleZenMode,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';
  const lang=preferences.uiLanguage,l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
  const [sessionId] = useState(
    () => activeStudy?.resumeSessionId || `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  );
  const [startedAt, setStartedAt] = useState(() => new Date().toISOString());
  const [items, setItems] = useState<ExerciseItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [practiceOnly, setPracticeOnly] = useState(Boolean(activeStudy?.practiceOnly || activeStudy?.mode==="practice-no-schedule"));

  // QoL study ergonomics state
  const [wrapUpOpen, setWrapUpOpen] = useState(false);
  const [wrapUpApplied, setWrapUpApplied] = useState<number | null>(null);
  const [aliasSavedNotice, setAliasSavedNotice] = useState(false);
  const [contextCursor, setContextCursor] = useState(0);
  const typedInputRef = useRef<HTMLInputElement | null>(null);

  // Per-card interactive & assistance-leakage state
  const [typedInput, setTypedInput] = useState('');
  const [selectedOptionId,setSelectedOptionId]=useState<string|null>(null);
  const [selfAssessmentUsed,setSelfAssessmentUsed]=useState(false);
  const [handwritingPaths,setHandwritingPaths]=useState<string[]>([]);
  const handwritingDrawn=handwritingPaths.length>0;
  const restoredDraft=useRef<StudySessionCheckpoint["cardDraft"]>(undefined);
  const [savingAnswer,setSavingAnswer]=useState(false);
  const savingLock=useRef(false);
  const [saveError,setSaveError]=useState("");
  const completedCard=useRef("");
  const undoState=useRef<{index:number;checkpoint:StudySessionCheckpoint;eventId:string}|null>(null);
  const [omittedTargets,setOmittedTargets]=useState(0);
  const [kanaAssist, setKanaAssist] = useState(() => preferences.autoImeEnabled !== false);
  const [isComposing, setIsComposing] = useState(false);
  const [revealedHints, setRevealedHints] = useState<string[]>([]);
  const [hintDisclosed, setHintDisclosed] = useState(false);
  const [openedDictionaryOnCard, setOpenedDictionaryOnCard] = useState(false);
  const [playedReadingAudioOnCard, setPlayedReadingAudioOnCard] = useState(false);
  const [revealedWithoutAnswerOnCard, setRevealedWithoutAnswerOnCard] = useState(false);
  const [evalResult, setEvalResult] = useState<EvaluationResult | null>(null);
  const [revealedAnswer, setRevealedAnswer] = useState(false);
  const [committedEventId, setCommittedEventId] = useState<string | null>(null);
  const [lastUndoableEventId, setLastUndoableEventId] = useState<string | null>(null);
  const [undoBanner, setUndoBanner] = useState<string | null>(null);
  const [exposedEntitiesInSession, setExposedEntitiesInSession] = useState<Set<string>>(new Set());
  const [discoveredEntitiesInSession, setDiscoveredEntitiesInSession] = useState<Set<string>>(new Set());

  // Sync Auto-IME preference updates (e.g. if changed via Command Palette or Quick Display)
  useEffect(() => {
    setKanaAssist(preferences.autoImeEnabled !== false);
  }, [preferences.autoImeEnabled]);

  // Local spoken recall recorder
  const recorderRef = useRef<LocalSpokenRecorder | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  // Session counters
  const cardStartRef = useRef<number>(Date.now());
  const [stats, setStats] = useState({
    completedActivities: 0,
    newEntriesIntroduced: 0,
    independentSuccesses: 0,
    assistedResponses: 0,
    errors: 0,
    scheduledReviews: 0,
  });
  const [difficultIds, setDifficultIds] = useState<string[]>([]);
  const completedEventIds = React.useRef<string[]>([]);
  const lessonEntryIds = useRef<string[]>([]);
  const lessonRequired = useRef<number>(0);
  const missed = useRef<string[]>([]);
  const [queueReady,setQueueReady]=useState(false);
  const [finished, setFinished] = useState(false);

  // Activity reactivation re-runs effects. Keep the queue, assistance and draft.
  const initializedLaunch = useRef<typeof activeStudy>(null);
  const lastQuestion = useRef<string>('');
  // Build or restore session exercise queue once on launch
  useEffect(() => {
    if (!activeStudy) return;

    if(initializedLaunch.current===activeStudy)return ()=>{audioService.stop();recorderRef.current?.release()};
    initializedLaunch.current=activeStudy;
    // 1. Faithful checkpoint restoration if resuming an interrupted session (Defect #28)
    if (activeStudy.resumeSessionId) {
      const saved = sessions.find((s) => s.sessionId === activeStudy.resumeSessionId);
      if (saved && Array.isArray(saved.persistedItems) && saved.persistedItems.length > 0) {
        restoredDraft.current=saved.cardDraft;
        setItems(saved.persistedItems.map(item=>{
          const target=memoryTargets.find(t=>t.id===item.targetId);
          const incompatible=target&&(target.ability!==item.testedAbility||target.entityId!==item.entityId||(target.senseIndex??0)!==(item.senseIndex??0));
          return item.family==='hanja-bridge-mc'||incompatible?{...item,scheduledEligible:false}:item;
        }));
        setCurrentIndex(Math.min(saved.currentIndex, saved.persistedItems.length - 1));
        setStartedAt(saved.startedAt);
        setStats(saved.stats);
        setPracticeOnly(Boolean(saved.practiceOnly ?? (saved.mode==="practice-no-schedule" || activeStudy.practiceOnly)));
        lessonEntryIds.current=[...new Set(saved.lessonEntryIds??activeStudy.entryIds??[])];
        lessonRequired.current=saved.lessonRequiredItems??(saved.lessonId?lessonEntryIds.current.length*3:0);
        missed.current=saved.difficultEntityIds??[];
        setDifficultIds(missed.current);
        setQueueReady(true);
        completedEventIds.current = saved.completedEventIds || [];
        setExposedEntitiesInSession(new Set(saved.exposedEntityIds || []));
        setDiscoveredEntitiesInSession(new Set(saved.discoveredEntityIds || []));
        cardStartRef.current = Date.now();
        return () => {
          audioService.stop();
          recorderRef.current?.release();
        };
      }
    }

    const pool = contentService.getAllLoadedVocab();
    const queue: ExerciseItem[] = [];
    const seedBase = Date.now();

    // 2. Exact-target queue generation for scheduled due reviews (Defect #22)
    if (activeStudy.mode==='practice-no-schedule' && activeStudy.practiceItems?.length) {
      queue.push(...activeStudy.practiceItems.map(item=>({...item,scheduledEligible:false,targetId:undefined})));
    } else if (activeStudy.targets && activeStudy.targets.length > 0) {
      activeStudy.targets.forEach((target, idx) => {
        if (target.entityType === 'lexeme') {
          const entry = getLexemeById(target.entityId);
          if (!entry) return;
          const family = target.ability==='vocab-production'?'production-typed':selectExerciseFamilyForVocabTarget({
            target,
            entry,
            profile: preferences.learningProfile,
            audioAvailable,
            seed: seedBase + idx * 17,
          });
          const item = generateVocabExercise({
            entry,
            pool,
            family,
            langMode: preferences.learningLanguage,
            uiLang: preferences.uiLanguage,
            hanjaEnabled: preferences.hanjaBridgeEnabled,
            senseIndex: target.senseIndex ?? 0,
            revision: target.revision,
            seed: seedBase + idx * 17,
          });
          // A fallback family may not settle a different due skill or sense.
          if(item.testedAbility!==target.ability||(item.senseIndex??0)!==(target.senseIndex??0)||buildMemoryTargetId(item.entityType,item.entityId,item.testedAbility,item.senseIndex??0)!==target.id)return;
          item.targetId = target.id;
          queue.push(item);
        } else {
          const k = contentService.kanjiById.get(target.entityId) || contentService.kanjiByLiteral.get(target.entityId);
          if (!k) return;
          const seed=seedBase+idx*29;
          // Whole-word reading and freehand recall have their own native tasks;
          // Korean Hanja sound must not settle a Japanese meaning-review target.
          const special=target.ability==='kanji-context-reading'||target.ability==='kanji-handwriting';
          const item=special?kanjiSpecialReview(target,k,pool,preferences.uiLanguage,seed):generateKanjiExercise({
            kanji:k,pool:kanjiList,
            family:target.ability==='kanji-meaning'?'kanji-meaning-mc':selectExerciseFamilyForKanjiTarget({target,kanji:k,profile:preferences.learningProfile,hanjaEnabled:false,seed}),
            uiLang:preferences.uiLanguage,seed
          });
          if(!item||item.testedAbility!==target.ability||buildMemoryTargetId(item.entityType,item.entityId,item.testedAbility,item.senseIndex??0)!==target.id)return;
          item.targetId=target.id;
          queue.push(item);
        }
      });
    } else if (activeStudy.mode === 'lesson' && activeStudy.entryIds?.length) {
      // Native learning stages, plus bounded non-scheduled active challenges.
      const entries=activeStudy.entryIds.map(id=>getLexemeById(id)).filter((e):e is NonNullable<typeof e>=>Boolean(e));
      const mixed=buildLessonMix({entries,pool,style:activeStudy.lessonStyle??"balanced",langMode:preferences.learningLanguage,uiLang:preferences.uiLanguage,hanjaEnabled:preferences.hanjaBridgeEnabled,audioAvailable,seed:seedBase});
      queue.push(...mixed.items);
      lessonEntryIds.current=[...new Set(activeStudy.entryIds)];
      // If a pack was missing, don't mark the whole lesson complete.
      lessonRequired.current=mixed.entryIds.length===lessonEntryIds.current.length?mixed.required:lessonEntryIds.current.length*3+mixed.items.length;
    } else if(activeStudy.mode==="practice-no-schedule" && activeStudy.entryIds?.length){
      const entries=activeStudy.entryIds.map(id=>getLexemeById(id)).filter((e):e is NonNullable<typeof e>=>Boolean(e));
      queue.push(...buildPracticeMix({entries,pool,style:activeStudy.lessonStyle??"balanced",langMode:preferences.learningLanguage,uiLang:preferences.uiLanguage,hanjaEnabled:preferences.hanjaBridgeEnabled,audioAvailable,seed:seedBase}));
    } else if (activeStudy.entityType === 'kanji' && activeStudy.kanjiIds?.length) {
      const kObjs = activeStudy.kanjiIds
        .map((id) => contentService.kanjiById.get(id) || contentService.kanjiByLiteral.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
      kObjs.forEach((k, idx) => {
        queue.push(
          generateKanjiExercise({
            kanji: k,
            pool: kanjiList,
            family: idx % 3 === 0 ? 'kanji-meaning-mc' : idx % 3 === 1 ? 'kanji-visual-mc' : 'kanji-recall-typed',
            uiLang: preferences.uiLanguage,
            seed: seedBase + idx * 19,
          })
        );
        if (preferences.hanjaBridgeEnabled && k.koreanHangul.length > 0 && idx < 4) {
          queue.push(
            generateKanjiExercise({
              kanji: k,
              pool: kanjiList,
              family: 'hanja-bridge-mc',
              uiLang: preferences.uiLanguage,
              seed: seedBase + idx * 31 + 50,
            })
          );
        }
      });
    } else {
      // 4. Free Practice / Listening / Personal Deck / Weakness Lab
      const vIds = activeStudy.entryIds || [];
      const kIds = activeStudy.kanjiIds || [];
      vIds.forEach((id, idx) => {
        const entry = getLexemeById(id);
        if (!entry) return;
        const family =
          activeStudy.mode === 'listening' && audioAvailable
            ? idx % 2 === 0
              ? 'listening-mc'
              : 'listening-dictation'
            : idx % 4 === 0
              ? 'meaning-typed'
              : idx % 4 === 1
                ? 'production-typed'
                : idx % 4 === 2 && entry.constituentKanji.length > 0
                  ? 'reading-typed'
                  : 'sentence-cloze';
        queue.push(
          generateVocabExercise({
            entry,
            pool,
            family,
            langMode: preferences.learningLanguage,
            uiLang: preferences.uiLanguage,
            hanjaEnabled: preferences.hanjaBridgeEnabled,
            seed: seedBase + idx * 13,
          })
        );
      });
      kIds.forEach((id, idx) => {
        const k = contentService.kanjiById.get(id) || contentService.kanjiByLiteral.get(id);
        if (!k) return;
        queue.push(
          generateKanjiExercise({
            kanji: k,
            pool: kanjiList,
            family: idx % 2 === 0 ? 'kanji-meaning-mc' : 'kanji-visual-mc',
            uiLang: preferences.uiLanguage,
            seed: seedBase + idx * 29 + 500,
          })
        );
      });
    }

    setOmittedTargets(Math.max(0,(activeStudy.targets?.length??0)-queue.length));
    setItems(queue);
    setQueueReady(true);
    setCurrentIndex(0);
    cardStartRef.current = Date.now();

    if (activeStudy.lessonId) {
      markLessonProgress({
        lessonId: activeStudy.lessonId,
        level: preferences.selectedLevel,
        status: 'in-progress',
        introducedIds: activeStudy.entryIds || [],
        recalledIds: [],
        lastStepIndex: 0,
        startedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }).catch(() => {});
    }

    return () => {
      audioService.stop();
      recorderRef.current?.release();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStudy]);

  const current = items[currentIndex];

  // Reset per-card state & autoplay audio ONLY when safe (never auto-play on reading cards!)
  useEffect(() => {
    const key = JSON.stringify([sessionId,currentIndex,current?.id])
    if(!current||lastQuestion.current===key)return
    lastQuestion.current=key
    audioService.stop();
    setTypedInput('');
    setSelectedOptionId(null);
    setSelfAssessmentUsed(false);
    setHandwritingPaths([]);
    setSaveError("");
    setRevealedHints([]);
    setHintDisclosed(false);
    setOpenedDictionaryOnCard(false);
    setPlayedReadingAudioOnCard(false);
    setRevealedWithoutAnswerOnCard(false);
    setEvalResult(null);
    setRevealedAnswer(false);
    setCommittedEventId(null);
    setAliasSavedNotice(false);
    setMicError(null);
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }
    cardStartRef.current = Date.now();
    const draft=restoredDraft.current;
    if(draft?.itemId===current.id){
      restoredDraft.current=undefined;
      setTypedInput(typeof draft.input==="string"?draft.input.slice(0,4000):"");
      setSelectedOptionId(current.options?.some(x=>x.id===draft.optionId)?draft.optionId!:null);
      setRevealedHints(Array.isArray(draft.revealedHints)?draft.revealedHints.filter(id=>current.hints.some(h=>h.id===id)):[]);
      setHintDisclosed(Boolean(draft.hintDisclosed));
      setOpenedDictionaryOnCard(Boolean(draft.openedDictionary));
      setPlayedReadingAudioOnCard(Boolean(draft.playedReadingAudio));
      setRevealedWithoutAnswerOnCard(Boolean(draft.revealedWithoutAnswer));
      setSelfAssessmentUsed(Boolean(draft.selfAssessed));
      const validResult=draft.result&&["correct","incorrect","uncertain","wrong-form-right-lexeme"].includes(draft.result.status)&&typeof draft.result.requiresSelfAssess==="boolean";
      setRevealedAnswer(Boolean(draft.revealed&&validResult));
      setEvalResult(draft.revealed&&validResult?draft.result!:null);
      if(draft.revealed&&!validResult)setHintDisclosed(true);
      setHandwritingPaths(Array.isArray(draft.handwritingPaths)?draft.handwritingPaths.filter(p=>typeof p==="string"&&p.length<=20100&&/^M[\d .L-]+l[\d .L-]+$/.test(p)).slice(0,60):[]);
      return;
    }

    const isReadingCard = audioDiscloses(current);
    if (
      current &&
      audioAvailable &&
      current.promptAudioText &&
      !isReadingCard &&
      (preferences.audioAutoplay || current.family.startsWith('listening'))
    ) {
      audioService.speak(current.promptAudioText, {
        reading: current.promptAudioReading,
        rate: preferences.audioSpeed,
        volume: preferences.audioVolume,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, items.length]);

  const previewTarget = useMemo(() => {
    if (!current) return null;
    const tid =
      current.targetId ||
      buildMemoryTargetId(current.entityType, current.entityId, current.testedAbility, current.senseIndex ?? 0);
    const found = memoryTargets.find((m) => m.id === tid);
    return (
      found ||
      createNewMemoryTarget({
        entityType: current.entityType,
        entityId: current.entityId,
        ability: current.testedAbility,
        senseIndex: current.senseIndex ?? 0,
      })
    );
  }, [current, memoryTargets]);

  const intervalPreviews = useMemo(() => {
    if (!previewTarget) return null;
    return previewFSRSRatings(previewTarget, preferences.desiredRetention);
  }, [previewTarget, preferences.desiredRetention]);

  const aid=useDisclosure(current?.entityId??'',(current?.testedAbility??'')+':'+(current?.senseIndex??0),memoryTargets.find(t=>t.id===current?.targetId)?.revision??sessionId,[...(current?.expectedAnswers??[]),...(current?.testedAbility.includes('reading') ? current.acceptedReadingAnswers??[] : [])])
  if (!activeStudy) return null;

  const isReadingTarget = audioDiscloses(current);
  const existingTargetForCurrent = current
    ? memoryTargets.find(
        (m) =>
          m.id ===
          (current.targetId ||
            buildMemoryTargetId(current.entityType, current.entityId, current.testedAbility, current.senseIndex ?? 0))
      )
    : undefined;
  const isNewTargetEnrollment = Boolean(
    current &&
      current.family !== 'vocab-discover' && current.scheduledEligible && !practiceOnly &&
      (!existingTargetForCurrent || existingTargetForCurrent.revision === 0)
  );
  const isRecentLeakage = Boolean(
    current &&
      current.family !== 'vocab-discover' &&
      exposedEntitiesInSession.has(current.entityId) &&
      !isNewTargetEnrollment
  );
  const answerWasLeakedOnCard = Boolean(
    aid.seen || hintDisclosed ||
      openedDictionaryOnCard ||
      revealedWithoutAnswerOnCard ||
      (playedReadingAudioOnCard && isReadingTarget)
  );

  const buildCheckpoint = (
    nextIdx: number,
    nextStats: typeof stats,
    isDone = false,
    nextExposed?: Set<string>,
    nextDiscovered?: Set<string>
  ): StudySessionCheckpoint => ({
    sessionId,
    mode: activeStudy.mode,
    title: isKo ? activeStudy.titleKo : activeStudy.titleEn,
    lessonId: activeStudy.lessonId,
    startedAt,
    updatedAt: new Date().toISOString(),
    completedAt: isDone ? new Date().toISOString() : undefined,
    activeTimeMs: Math.max(1000, Date.now() - new Date(startedAt).getTime()),
    queue: items.map((x) => x.entityId),
    persistedItems: items,
    cardDraft: !isDone&&nextIdx===currentIndex&&current?{
      itemId:current.id,input:typedInput,optionId:selectedOptionId??undefined,revealedHints,
      hintDisclosed:hintDisclosed||aid.seen,openedDictionary:openedDictionaryOnCard,playedReadingAudio:playedReadingAudioOnCard,
      revealedWithoutAnswer:revealedWithoutAnswerOnCard,revealed:revealedAnswer,selfAssessed:selfAssessmentUsed,result:evalResult??undefined,handwritingPaths
    }:undefined,
    practiceOnly,
    lessonStyle: activeStudy.lessonStyle,
    lessonEntryIds: lessonEntryIds.current,
    lessonRequiredItems: lessonRequired.current,
    difficultEntityIds: missed.current,
    exposedEntityIds: Array.from(nextExposed || exposedEntitiesInSession),
    discoveredEntityIds: Array.from(nextDiscovered || discoveredEntitiesInSession),
    completedEventIds: completedEventIds.current,
    currentIndex: nextIdx,
    stats: nextStats,
  });

  // The first question must be recoverable even before the first grade.
  const savedLaunch = useRef(false)
  useEffect(()=>{
    if(savedLaunch.current || !items.length || activeStudy.resumeSessionId)return
    savedLaunch.current=true
    void saveSessionCheckpoint(buildCheckpoint(0,stats)).catch(()=>{savedLaunch.current=false;setCheckpointFailed(true)})
  },[items])
  const [checkpointFailed,setCheckpointFailed]=useState(false)
  // Persist the current unanswered/unrated card as well as the graded queue.
  // A tab close or device interruption must not discard typed work or erase
  // the fact that feedback, hints or the model answer were already shown.
  const draftSave=useRef({key:'',fingerprint:'',support:''});
  useEffect(()=>{
    if(!current||finished||savingAnswer||savingLock.current||isComposing)return;
    const key=sessionId+":"+currentIndex+":"+current.id;
    if(draftSave.current.key!==key){
      // This render can still contain the prior card's controlled input.
      // The card reset/restore effect runs first; wait for its next render.
      draftSave.current={key,fingerprint:'',support:''};return;
    }
    if(completedCard.current===key)return;
    const snapshot=buildCheckpoint(currentIndex,stats,false);
    const draft=snapshot.cardDraft;
    if(!draft)return;
    const meaningful=!!(draft.input||draft.optionId||draft.revealedHints?.length||draft.hintDisclosed||
      draft.openedDictionary||draft.playedReadingAudio||draft.revealedWithoutAnswer||draft.revealed||
      draft.selfAssessed||draft.result||draft.handwritingPaths?.length);
    if(!meaningful&&!draftSave.current.fingerprint)return;
    const fingerprint=JSON.stringify(draft);
    if(fingerprint===draftSave.current.fingerprint)return;
    const support=JSON.stringify([draft.revealedHints,draft.hintDisclosed,draft.openedDictionary,
      draft.playedReadingAudio,draft.revealedWithoutAnswer,draft.revealed,draft.selfAssessed,draft.result]);
    const disclosed=!!(draft.revealedHints?.length||draft.hintDisclosed||draft.openedDictionary||
      draft.playedReadingAudio||draft.revealedWithoutAnswer||draft.revealed||draft.selfAssessed||draft.result);
    const save=()=>{
      // The repository serializes writes. Never enqueue an old draft after a
      // grading transaction, navigation to the next card or an undo.
      if(draftSave.current.key!==key||draftSave.current.fingerprint===fingerprint||
        savingLock.current||completedCard.current===key)return;
      draftSave.current={key,fingerprint,support};
      void saveSessionCheckpoint({...snapshot,updatedAt:new Date().toISOString()}).catch(()=>{
        if(draftSave.current.key===key&&draftSave.current.fingerprint===fingerprint)
          draftSave.current={key,fingerprint:'',support:''};
        setCheckpointFailed(true);
      });
    };
    const timer=window.setTimeout(save,disclosed&&support!==draftSave.current.support?0:250);
    // Try to flush immediately when the browser backgrounds the page.
    const background=()=>{if(document.visibilityState==='hidden')save()};
    document.addEventListener('visibilitychange',background);
    return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',background)};
  },[sessionId,currentIndex,current?.id,typedInput,selectedOptionId,revealedHints,hintDisclosed,openedDictionaryOnCard,
    playedReadingAudioOnCard,revealedWithoutAnswerOnCard,revealedAnswer,selfAssessmentUsed,evalResult,handwritingPaths,
    aid.seen,finished,savingAnswer,isComposing,practiceOnly,items,stats,saveSessionCheckpoint]);
  const advanceCard = async (overrideStats?: typeof stats, isDiscoverCard = false) => {
    const useStats = overrideStats || stats;
    const nextExposed = new Set(exposedEntitiesInSession);
    const nextDiscovered = new Set(discoveredEntitiesInSession);
    if (current) {
      if (isDiscoverCard) {
        nextDiscovered.add(current.entityId);
      } else {
        nextExposed.add(current.entityId);
      }
      setExposedEntitiesInSession(nextExposed);
      setDiscoveredEntitiesInSession(nextDiscovered);
    }

    const nextIdx = currentIndex + 1;
    if (nextIdx >= items.length) {
      setFinished(true);
      await saveSessionCheckpoint(buildCheckpoint(nextIdx, useStats, true, nextExposed, nextDiscovered));
      // Release a finished scheduled batch before the next subject uses this provider.
      // An interrupted session must remain mounted and resumable.
      if (new URLSearchParams(location.search).has('round') && (activeStudy.targets?.length || activeStudy.resumeSessionId)) {
        closeStudy();
        return;
      }
      if (activeStudy.lessonId) {
        const coreComplete=nextIdx>=lessonRequired.current && lessonEntryIds.current.every(id=>nextDiscovered.has(id));
        await markLessonProgress({
          lessonId: activeStudy.lessonId,
          level: preferences.selectedLevel,
          status: coreComplete ? 'completed' : 'in-progress',
          introducedIds: [...nextDiscovered].filter(id=>lessonEntryIds.current.includes(id)),
          recalledIds: lessonEntryIds.current.filter(id=>nextExposed.has(id) && !missed.current.includes(id)),
          lastStepIndex: nextIdx,
          startedAt,
          completedAt: coreComplete ? new Date().toISOString() : undefined,
          updatedAt: new Date().toISOString(),
        });
      }
    } else {
      setCurrentIndex(nextIdx);
      await saveSessionCheckpoint(buildCheckpoint(nextIdx, useStats, false, nextExposed, nextDiscovered));
    }
  };

  const isJapaneseTypedMode = Boolean(
    current &&
      (current.evaluationMode === 'japanese-reading' ||
        current.evaluationMode === 'japanese-word' ||
        current.evaluationMode === 'japanese-dictionary-form')
  );

  const expectedUsesKatakana = Boolean(
    current?.expectedAnswers?.[0] && /^[\u30A0-\u30FFー・]+$/.test(current.expectedAnswers[0].trim())
  );

  const handleCheckTyped = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!current || isComposing || revealedAnswer || savingLock.current || !typedInput.trim()) return;
    const finalizedInput =
      kanaAssist && isJapaneseTypedMode
        ? finalizeAutoImeSubmission(typedInput, expectedUsesKatakana ? 'katakana' : 'hiragana')
        : typedInput;
    if (finalizedInput !== typedInput) {
      setTypedInput(finalizedInput);
    }
    const allowedAnswerLanguages: ('en' | 'ko')[] =
      current.allowedMeaningAnswerLanguages ??
      (current.koGradableWarning ? ['en'] :
        preferences.learningLanguage === 'ko' ? ['ko'] :
        preferences.learningLanguage === 'en' ? ['en'] : ['en', 'ko']);
    const currentLexeme = current.entityType === 'lexeme' ? getLexemeById(current.entityId) : undefined;
    const currentSenseKind: 'curated' | 'reference-aggregate' = (currentLexeme?.isReferencePromoted || currentLexeme?.senses[current.senseIndex??0]?.senseKind==='reference-aggregate')
      ? 'reference-aggregate'
      : 'curated';
    const { eligibleAliases } = resolveScopedPersonalAliases(
      preferences.personalCorrections ?? [],
      current,
      {
        allowedAnswerLanguages,
        koreanGradingAllowed: !current.koGradableWarning,
        currentSenseKind,
      }
    );
    const res = evaluateAnswer(current, finalizedInput, answerWasLeakedOnCard, eligibleAliases);
    setEvalResult(res);
    setRevealedAnswer(true);
  };

  const handleTypoRetry = () => {
    if (!current || committedEventId || savingLock.current) return;
    // The feedback has already shown the expected answer. Retyping cannot
    // retroactively become unassisted recall.
    setHintDisclosed(true);
    setEvalResult(null);
    setRevealedAnswer(false);
    setTypedInput('');
    setAliasSavedNotice(false);
    window.setTimeout(() => typedInputRef.current?.focus(), 20);
  };

  const handleSavePersonalAliasForFuture = async () => {
    if (!current || committedEventId || !typedInput.trim()) return;
    const trimmed = typedInput.trim();
    const aliasLang: 'ko' | 'en' = /[\uac00-\ud7a3]/.test(trimmed)
      ? 'ko'
      : 'en';
    const currentLexeme = current.entityType === 'lexeme' ? getLexemeById(current.entityId) : undefined;
    const currentSenseKind: 'curated' | 'reference-aggregate' = (currentLexeme?.isReferencePromoted || currentLexeme?.senses[current.senseIndex??0]?.senseKind==='reference-aggregate')
      ? 'reference-aggregate'
      : 'curated';

    await addPersonalCorrection({
      lexemeId: current.entityId,
      primaryForm: current.promptMain,
      senseIndex: current.senseIndex ?? 0,
      senseKind: currentSenseKind,
      kind: 'accepted-answer',
      language: aliasLang,
      ability: current.testedAbility,
      evaluationMode: current.evaluationMode,
      scopeStatus: 'scoped',
      createdDuringIncorrectOrAssistedAttempt: true,
      acceptedAliases: [trimmed],
      note: isKo
        ? '학습 세션 중 개인 허용 답안으로 추가 (향후 독립 회상부터 적용)'
        : 'Added as scoped personal alias during study (applies to future unassisted recalls only)',
    });
    // §9 Invariant: Creating an alias during an incorrect or assisted attempt MUST NOT
    // retroactively flip the current attempt into independent recall evidence!
    setAliasSavedNotice(true);
  };

  const handleApplyWrapUp = async (remainingLimit: number) => {
    const capEnd = Math.min(items.length, currentIndex + remainingLimit);
    const trimmedItems = items.slice(0, capEnd);
    setItems(trimmedItems);
    setWrapUpApplied(remainingLimit);
    setWrapUpOpen(false);
    setUndoBanner(
      isKo
        ? `마무리 모드 설정: 앞으로 ${capEnd - currentIndex}장 후 세션을 깔끔하게 종료합니다.`
        : `Wrap-up active: session will finish cleanly after ${capEnd - currentIndex} card(s).`
    );
    await saveSessionCheckpoint({
      ...buildCheckpoint(currentIndex, stats, false),
      queue: trimmedItems.map((x) => x.entityId),
      persistedItems: trimmedItems,
    });
  };

  const handleBuryCard = async () => {
    if (!current || committedEventId || savingLock.current || practiceOnly || !current.scheduledEligible || !existingTargetForCurrent) return;
    undoState.current=null;setLastUndoableEventId(null);
    const tid =
      current.targetId ||
      buildMemoryTargetId(current.entityType, current.entityId, current.testedAbility, current.senseIndex ?? 0);
    await buryTargetForToday(tid);
    setUndoBanner(
      isKo
        ? '이 카드를 내일까지 미뤘습니다. (FSRS 간격·실패 횟수 불이익 없음)'
        : 'Card buried until tomorrow (FSRS interval and lapse count untouched).'
    );
    await advanceCard(undefined, false);
  };

  const cycleFuriganaMode = () => {
    const order: FuriganaMode[] = ['always', 'unfamiliar', 'on-demand', 'never'];
    const idx = order.indexOf(preferences.furiganaMode);
    const next = order[(idx + 1) % order.length];
    void updatePreferences({ furiganaMode: next });
  };

  const cycleAudioSpeed = () => {
    const speeds = [0.75, 1.0, 1.15];
    const currentIdx = speeds.findIndex((s) => Math.abs((preferences.audioSpeed || 1) - s) < 0.05);
    const next = speeds[(currentIdx + 1) % speeds.length];
    void updatePreferences({ audioSpeed: next });
  };

  const handleSelectOption = (optionId: string) => {
    if (!current || evalResult || savingLock.current) return;
    setSelectedOptionId(optionId);
    const res = evaluateAnswer(current, optionId, answerWasLeakedOnCard);
    setEvalResult(res);
    setRevealedAnswer(true);
  };

  const handleRevealWithoutAnswer = () => {
    if (!current) return;
    setRevealedWithoutAnswerOnCard(true);
    setRevealedAnswer(true);
    setEvalResult({
      status: 'incorrect',
      feedbackEn: `Answer revealed: ${current.expectedAnswers[0]}`,
      feedbackKo: `정답 공개: ${current.expectedAnswers[0]}`,
      suggestedRating: 'Again',
      requiresSelfAssess: false,
    });
  };

  const handleSelfAssessReveal = () => {
    if (!current || savingLock.current || (current.family==='kanji-handwriting'&&!handwritingDrawn)) return;
    setSelfAssessmentUsed(true);
    setRevealedAnswer(true);
    setEvalResult({
      status: 'uncertain',
      feedbackEn: `Target form: ${current.expectedAnswers[0]}`,
      feedbackKo: `목표 표현: ${current.expectedAnswers[0]}`,
      suggestedRating: 'Good',
      requiresSelfAssess: true,
    });
  };

  const responseOutcome=():'correct'|'assisted'|'incorrect'|'revealed' =>
      revealedWithoutAnswerOnCard
        ? 'revealed'
        : evalResult?.status === 'correct'
          ? (revealedHints.length > 0 || answerWasLeakedOnCard || aid.check() || selfAssessmentUsed || current?.evaluationMode==='self-assessment')
            ? 'assisted'
            : 'correct'
          : evalResult?.status === 'wrong-form-right-lexeme'
            ? 'assisted'
            : 'incorrect';

  const responseAssistance=():AssistanceFlags=>({
      openedDictionary: openedDictionaryOnCard || undefined,
      playedReadingAudio: playedReadingAudioOnCard || undefined,
      usedHint: revealedHints.length > 0 || undefined,
      disclosedAnswer: aid.check() || hintDisclosed || undefined,
      revealedAnswer: revealedWithoutAnswerOnCard || undefined,
    });
  const policyFor=(rating:FSRSRatingName)=>classifyExerciseEvidence({
      family:current!.family,testedAbility:current!.testedAbility,outcome:responseOutcome(),
      hintDisclosedAnswer:aid.check()||hintDisclosed,recentRelatedExposure:isRecentLeakage,
      practiceOnly:practiceOnly||!current!.scheduledEligible,requestedRating:rating,
      assistance:responseAssistance(),isNewTargetEnrollment
    });
  const handleCommitOutcome = async (rating: FSRSRatingName) => {
    if (!current || committedEventId || savingLock.current || !revealedAnswer || !evalResult || evalResult.requiresSelfAssess) return;
    const cardKey=sessionId+":"+currentIndex+":"+current.id;
    if(completedCard.current===cardKey)return;
    savingLock.current=true;setSavingAnswer(true);setSaveError("");
    try{
    const durationMs = Math.max(300, Date.now() - cardStartRef.current);
    const outcome=responseOutcome();
    const assistanceFlags=responseAssistance();
    const policy = classifyExerciseEvidence({
      family: current.family,
      testedAbility: current.testedAbility,
      outcome,
      hintDisclosedAnswer: aid.check() || hintDisclosed,
      recentRelatedExposure: isRecentLeakage,
      practiceOnly: practiceOnly || !current.scheduledEligible,
      requestedRating: rating,
      assistance: assistanceFlags,
      isNewTargetEnrollment,
    });

    const nextStats = {
      ...stats,
      completedActivities: stats.completedActivities + 1,
      independentSuccesses: stats.independentSuccesses + (policy.countsAsIndependent ? 1 : 0),
      assistedResponses:
        stats.assistedResponses +
        (!policy.countsAsIndependent && (outcome === 'assisted' || answerWasLeakedOnCard) ? 1 : 0),
      errors: stats.errors + (outcome === 'incorrect' || outcome === 'revealed' ? 1 : 0),
      scheduledReviews: stats.scheduledReviews + (policy.scheduledEligible ? 1 : 0),
    };
    const nextMissed=(outcome==='incorrect'||outcome==='revealed')?[...new Set([...missed.current,current.entityId])]:missed.current;
    const nextExposed = new Set(exposedEntitiesInSession).add(current.entityId);

    if (policy.scheduledEligible && policy.eligibleRating) {
      const before=buildCheckpoint(currentIndex,stats);
      const res = await commitScheduledReview({
        entityType: current.entityType,
        entityId: current.entityId,
        ability: current.testedAbility,
        senseIndex: current.senseIndex,
        rating: policy.eligibleRating,
        countsAsIndependent: policy.countsAsIndependent,
        evidenceClass: policy.evidenceClass,
        assistanceFlags,
        sessionId,
        exerciseFamily: current.family,
        evaluationMethod:
          selfAssessmentUsed ? 'self-assessed' :
          current.evaluationMode === 'multiple-choice'
            ? 'multiple-choice'
            : current.evaluationMode === 'self-assessment'
              ? 'self-assessed'
              : 'deterministic-typed',
        outcome,
        hintUsed: revealedHints.join(',') || undefined,
        hintDisclosedAnswer: aid.check() || answerWasLeakedOnCard,
        recentRelatedExposure: isRecentLeakage,
        submittedAnswer: selectedOptionId?current.options?.find(x=>x.id===selectedOptionId)?.label:typedInput || undefined,
        expectedAnswer: current.expectedAnswers[0],
        confusedWithEntityId: evalResult?.confusedWithEntityId,
        durationMs,
        sessionCheckpoint: {...buildCheckpoint(currentIndex + 1, nextStats, false, nextExposed),difficultEntityIds:nextMissed},
      });
      if (!res.committed) {setSaveError(l("Review not saved. Retry or reload if another tab changed progress.","복습 저장 실패. 다른 탭에서 진도가 변경되었다면 다시 불러오세요.","Wiederholung nicht gespeichert. Erneut versuchen oder bei Änderung in anderem Tab neu laden."));return;}
      if (res.eventId) {
        undoState.current={index:currentIndex,checkpoint:before,eventId:res.eventId};
        setCommittedEventId(res.eventId);
        setLastUndoableEventId(res.eventId);
        completedEventIds.current = [...completedEventIds.current, res.eventId];
      }
    } else {
      undoState.current=null;setLastUndoableEventId(null);
      await recordNonScheduledAttempt(
        {
          id: `att-practice-${sessionId}-${currentIndex}-${current.id}`,
          timestamp: new Date().toISOString(),
          localDate: toLocalDateString(),
          sessionId,
          entityType: current.entityType,
          entityId: current.entityId,
          exerciseFamily: current.family,
          senseIndex: current.senseIndex,
          recoveryPractice: current.recoveryPractice || undefined,
          independentPractice: outcome==='correct'&&!isRecentLeakage&&!Object.values(assistanceFlags).some(Boolean)&&current.evaluationMode!=='self-assessment'&&!selfAssessmentUsed,
          testedAbility: current.testedAbility,
          evidenceKind: policy.evidenceKind,
          evidenceClass: policy.evidenceClass,
          scheduledEligible: false,
          outcome,
          submittedAnswer: selectedOptionId?current.options?.find(x=>x.id===selectedOptionId)?.label:typedInput || undefined,
          expectedAnswer: current.expectedAnswers[0],
          hintUsed: revealedHints.join(',') || undefined,
          assistanceFlags,
          durationMs,
        },
        evalResult?.confusedWithEntityId,true
      );
      await window.japaneseHost?.flush();
    }

    completedCard.current=cardKey;
    setStats(nextStats);
    missed.current=nextMissed;setDifficultIds(nextMissed);
    aid.finish();
    await advanceCard(nextStats, false);
    }catch(e){setCheckpointFailed(true);setSaveError(l("Could not finish saving. Reload before retrying if progress changed.","저장 완료 실패. 진도가 변경된 경우 다시 불러오세요.","Speichern nicht abgeschlossen. Bei geändertem Fortschritt neu laden."));}
    finally{savingLock.current=false;setSavingAnswer(false);}
  };

  const handleDiscoverNext = async () => {
    if (!current || savingLock.current) return;
    undoState.current=null;setLastUndoableEventId(null);
    const nextStats = {
      ...stats,
      completedActivities: stats.completedActivities + 1,
      newEntriesIntroduced: stats.newEntriesIntroduced + 1,
    };
    setStats(nextStats);
    await recordNonScheduledAttempt({
      id: `att-exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      localDate: toLocalDateString(),
      sessionId,
      entityType: current.entityType,
      entityId: current.entityId,
      exerciseFamily: 'vocab-discover',
      testedAbility: current.testedAbility,
      evidenceKind: 'exposure',
      evidenceClass: 'exposure',
      scheduledEligible: false,
      outcome: 'correct',
      durationMs: Math.max(200, Date.now() - cardStartRef.current),
    });
    await advanceCard(nextStats, true);
  };

  const handleSkip = async () => {
    if (!current || savingLock.current) return;
    undoState.current=null;setLastUndoableEventId(null);
    await recordNonScheduledAttempt({
      id: `att-skip-${Date.now()}`,
      timestamp: new Date().toISOString(),
      localDate: toLocalDateString(),
      sessionId,
      entityType: current.entityType,
      entityId: current.entityId,
      exerciseFamily: current.family,
      testedAbility: current.testedAbility,
      evidenceKind: 'exposure',
      evidenceClass: current.evidenceClass,
      scheduledEligible: false,
      outcome: 'skipped',
      durationMs: Math.max(200, Date.now() - cardStartRef.current),
    });
    await advanceCard(undefined, false);
  };

  const handleUndo = async () => {
    const prior=undoState.current;
    if (!lastUndoableEventId || savingLock.current || !prior || prior.eventId!==lastUndoableEventId || prior.index!==currentIndex-1) return;
    savingLock.current=true;setSavingAnswer(true);
    try{
      const res = await undoLastReview(lastUndoableEventId);
      if (res.undone) {
        const cp={...prior.checkpoint,updatedAt:new Date().toISOString()};
        completedCard.current="";undoState.current=null;setLastUndoableEventId(null);
        restoredDraft.current=cp.cardDraft;setStats(cp.stats);
        completedEventIds.current=[...cp.completedEventIds];
        missed.current=[...(cp.difficultEntityIds??[])];setDifficultIds(missed.current);
        setExposedEntitiesInSession(new Set(cp.exposedEntityIds??[]));
        setDiscoveredEntitiesInSession(new Set(cp.discoveredEntityIds??[]));
        setCurrentIndex(prior.index);
        await saveSessionCheckpoint(cp);
        setUndoBanner(l("Previous review undone. Re-rate the original response.","직전 복습 취소. 원래 응답을 다시 평가하세요.","Vorherige Wiederholung rückgängig. Bewerte die ursprüngliche Antwort erneut."));
      } else setUndoBanner(res.reason || l("Unable to undo.","취소할 수 없습니다.","Rückgängig nicht möglich."));
    }catch{setCheckpointFailed(true);}
    finally{savingLock.current=false;setSavingAnswer(false);}
  };

  const toggleRecording = async () => {
    setMicError(null);
    if (!recorderRef.current) recorderRef.current = new LocalSpokenRecorder();
    if (recording) {
      try {
        const res = await recorderRef.current.stop();
        setRecording(false);
        const url = URL.createObjectURL(res.blob);
        setRecordedAudioUrl(url);
      } catch (err) {
        setRecording(false);
        setMicError(err instanceof Error ? err.message : 'Recording stopped.');
      }
    } else {
      try {
        await recorderRef.current.start();
        setRecording(true);
      } catch (err) {
        setRecording(false);
        setMicError(
          err instanceof Error
            ? err.message
            : isKo
              ? '마이크 권한이 거부되었거나 지원되지 않습니다.'
              : 'Microphone permission denied or unavailable.'
        );
      }
    }
  };

  // The keyboard must offer the same actual rating choices as the visible row.
  const allowedRatings=current&&revealedAnswer&&evalResult&&!evalResult.requiresSelfAssess?[...new Set((['Again','Hard','Good','Easy'] as FSRSRatingName[]).flatMap(r=>{const p=policyFor(r);return p.scheduledEligible&&p.eligibleRating?[p.eligibleRating]:[]}))]:[];
  // Full Study-Session Keyboard Shortcuts
  const keyboardHandlersRef = useRef({
    current,
    finished,
    revealedAnswer,
    evalResult,
    answerWasLeakedOnCard,
    isReadingTarget,
    revealedHints,
    lastUndoableEventId,
    isComposing,
    preferences,
    handleDiscoverNext,
    handleSelfAssessReveal,
    handleSelectOption,
    handleCommitOutcome,
    allowedRatings,
    handleBuryCard,
    handleUndo,
    cycleFuriganaMode,
    toggleZenMode,
  });

  keyboardHandlersRef.current = {
    current,
    finished,
    revealedAnswer,
    evalResult,
    answerWasLeakedOnCard,
    isReadingTarget,
    revealedHints,
    lastUndoableEventId,
    isComposing,
    preferences,
    handleDiscoverNext,
    handleSelfAssessReveal,
    handleSelectOption,
    handleCommitOutcome,
    allowedRatings,
    handleBuryCard,
    handleUndo,
    cycleFuriganaMode,
    toggleZenMode,
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const h = keyboardHandlersRef.current;
      if (!h.current || h.finished || h.isComposing || savingLock.current || e.repeat) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.defaultPrevented || e.isComposing || document.querySelector('dialog[open],[role="dialog"]')) return;

      const target = e.target as HTMLElement | null;
      const inEditable = Boolean(
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)
      );

      if (inEditable) {
        if (e.key === 'Escape') {
          target?.blur();
        }
        return;
      }

      // Let native focused buttons handle Enter/Space themselves.
      if((e.key==='Enter'||e.key===' ')&&target?.closest('button,a,summary'))return;
      const key = e.key;
      const lower = key.toLowerCase();

      if (e.shiftKey && lower === 'z') {
        e.preventDefault();
        h.toggleZenMode();
        return;
      }

      if (key === ' ' || key === 'Enter') {
        if (h.current.family === 'vocab-discover') {
          e.preventDefault();
          void h.handleDiscoverNext();
          return;
        }
        if (!h.revealedAnswer && h.current.evaluationMode === 'self-assessment') {
          e.preventDefault();
          h.handleSelfAssessReveal();
          return;
        }
        if (h.revealedAnswer && h.evalResult && !h.evalResult.requiresSelfAssess) {
          e.preventDefault();
          void h.handleCommitOutcome(h.allowedRatings.includes('Good')?'Good':h.allowedRatings.includes('Hard')?'Hard':h.allowedRatings[0]??'Good');
          return;
        }
      }

      if (['1', '2', '3', '4'].includes(key)) {
        const idx = Number(key) - 1;
        if (!h.revealedAnswer && h.current.evaluationMode === 'multiple-choice' && h.current.options?.[idx]) {
          e.preventDefault();
          h.handleSelectOption(h.current.options[idx].id);
          return;
        }
        if (h.revealedAnswer && h.evalResult && !h.evalResult.requiresSelfAssess) {
          e.preventDefault();
          const rating=h.allowedRatings[idx];
          if(rating)void h.handleCommitOutcome(rating);
          else if(!h.allowedRatings.length&&idx===0)void h.handleCommitOutcome('Good');
          return;
        }
      }

      if (lower === 'r' && h.current.promptAudioText) {
        e.preventDefault();
        if (!h.revealedAnswer && h.isReadingTarget) {
          setPlayedReadingAudioOnCard(true);
        }
        audioService.speak(h.current.promptAudioText, {
          reading: h.current.promptAudioReading,
          rate: h.preferences.audioSpeed,
          volume: h.preferences.audioVolume,
        });
        return;
      }

      if (lower === 'h' && !h.revealedAnswer && h.current.family !== 'vocab-discover') {
        const nextHint = h.current.hints.find((hint) => !h.revealedHints.includes(hint.id));
        if (nextHint) {
          e.preventDefault();
          setRevealedHints((prev) => [...prev, nextHint.id]);
          if (nextHint.disclosesAnswer) setHintDisclosed(true);
        }
        return;
      }

      if (lower === 'b' && h.current.family !== 'vocab-discover') {
        e.preventDefault();
        void h.handleBuryCard();
        return;
      }

      if (lower === 'z' && !e.shiftKey && h.lastUndoableEventId) {
        e.preventDefault();
        void h.handleUndo();
        return;
      }

      if (lower === 'f') {
        e.preventDefault();
        h.cycleFuriganaMode();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setContextCursor(0);
  }, [currentIndex]);

  if(!queueReady)return <div className="jp-page" role="status">{isKo?"학습 준비 중…":preferences.uiLanguage==="de"?"Übung wird vorbereitet…":"Preparing your activities…"}</div>;
  if(items.length===0)return <div className="jp-page">{omittedTargets>0&&<p role="status">{l("No compatible exercise material; due targets remain unchanged.","일치하는 복습 자료 없음 · 복습 일정 유지","Kein passendes Material · fällige Ziele bleiben unverändert")}</p>}<p role="status">{isKo?"사용할 수 있는 문항이 없습니다.":preferences.uiLanguage==="de"?"Keine geeigneten Aufgaben verfügbar.":"No eligible activities available."}</p><button className="r74-return" type="button" onClick={closeStudy}>{t.study.returnToAcademy}</button></div>;
  if (finished) {
    const minutesSpent = Math.max(1, Math.round((Date.now() - new Date(startedAt).getTime()) / 60000));
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] sm:p-8">
          <p className="text-xs font-semibold text-[#2E7D5B] dark:text-[#4FB286]">
            {isKo ? activeStudy.titleKo : activeStudy.titleEn}
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {t.study.sessionSummaryTitle}
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              [t.study.completedActivities, stats.completedActivities],
              [t.study.newIntroduced, stats.newEntriesIntroduced],
              [t.study.independentSuccess, stats.independentSuccesses],
              [t.study.assistedCount, stats.assistedResponses],
              [t.study.scheduledCount, stats.scheduledReviews],
              [l("Missed / revealed","오답·정답 공개","Fehler / aufgedeckt"), stats.errors],
              [t.study.timeSpent, `${minutesSpent} ${t.common.minutes}`],
            ].map(([label, val]) => (
              <div key={String(label)} className="rounded-lg bg-[#F9F8F6] p-3.5 dark:bg-[#222630]">
                <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{label}</div>
                <div className="font-mono-nums mt-1 text-xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {val}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? '참고: 완료한 연습 활동 수는 장기 기억으로 정착된 단어 수와 다릅니다. 정착 판정은 여러 날에 걸친 지연 독립 회상을 기준으로 합니다.'
              : 'Note: Completed activities measure practice volume, not permanent mastery. Established status requires verified delayed recall across multiple days.'}
          </p>

          <div className="mt-5">
            <MascotCompanion mood={stats.errors === 0 ? 'happy' : 'encourage'} compact />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={closeStudy}
              className="rounded-lg bg-[#C83E2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#AE3120]"
            >
              {t.study.returnToAcademy}
            </button>
            <ReturnToPlan onLeave={closeStudy}/>
            {missed.current.length>0 && <button type="button" className="r74-return" onClick={()=>{closeStudy();window.japaneseNavigate('/?module=kotoba&section=practice&tab=sprint&source=recovery')}}>{isKo?"오답 집중 연습":preferences.uiLanguage==="de"?"Fehler gezielt üben":"Practice missed words"}</button>}
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + 1) / items.length) * 100);

  const furiganaShortLabel: Record<FuriganaMode, string> = {
    always: isKo ? '루비:항상' : 'Ruby: All',
    unfamiliar: isKo ? '루비:자동' : 'Ruby: Smart',
    'on-demand': isKo ? '루비:클릭' : 'Ruby: Click',
    never: isKo ? '루비:숨김' : 'Ruby: Off',
  };

  const remainingCards = Math.max(0, items.length - currentIndex);

  return (
    <div className={`study-task r89-kotoba-session mx-auto px-4 py-6 ${zenMode ? 'max-w-2xl py-10' : 'max-w-3xl'}`}>
      {aid.seen && <AssistanceNotice/>}
      {omittedTargets>0&&<p role="status" className="r84-note">{omittedTargets} {l("unavailable targets were omitted without changing their schedule.","자료 없는 항목은 일정 변경 없이 제외했습니다.","nicht verfügbare Lernziele ohne Planänderung ausgelassen.")}</p>}
      {saveError&&<p role="alert" className="r84-note">{saveError}</p>}
      {checkpointFailed && <p role="alert">{isKo?'저장 실패. 페이지를 닫지 마세요.':preferences.uiLanguage==='de'?'Speichern fehlgeschlagen. Seite offen lassen.':'Checkpoint failed. Keep this page open.'}</p>}
      <div className="r89-study-tools mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          disabled={savingAnswer}
          onClick={async () => {
            if(savingLock.current)return;
            await saveSessionCheckpoint(buildCheckpoint(currentIndex, stats, false));
            closeStudy();
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.study.pauseExit}
        </button>

        <div className="flex items-center gap-2.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          {!zenMode && <span className="hidden sm:inline">{isKo ? activeStudy.titleKo : activeStudy.titleEn}</span>}
          {!zenMode && <span className="hidden sm:inline" aria-hidden="true">·</span>}
          <span className="font-mono-nums font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {currentIndex + 1} / {items.length}
          </span>
          {wrapUpApplied !== null && (
            <span className="font-mono-nums text-[11px] font-medium text-[#C83E2B] dark:text-[#E86F5B]">
              · {isKo ? `마무리 ${remainingCards}장 남음` : `Wrap-up: ${remainingCards} left`}
            </span>
          )}
        </div>

        {/* In-Session Quick Toggles */}
        <div className="r89-study-tools flex flex-wrap items-center gap-1.5">
          {lastUndoableEventId && (
            <button
              type="button"
              onClick={handleUndo}
              disabled={savingAnswer}
              aria-label={t.study.undoLast}
              title={isKo ? '직전 FSRS 복습 되돌리기 (Z)' : 'Undo previous FSRS review (Z)'}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-2 py-1 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC]"
            >
              <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.study.undoLast}</span>
            </button>
          )}

          {/* Audio Speed Quick Toggle */}
          <button
            type="button"
            onClick={cycleAudioSpeed}
            data-testid="study-speed-toggle"
            aria-label={l("Audio speed","음성 속도","Sprechtempo")+" "+(preferences.audioSpeed||1)+"×"}
            title={isKo ? '재생 속도 전환' : 'Cycle audio speed'}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] bg-white px-2 py-1 font-mono-nums text-xs text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]"
          >
            <Volume2 className="h-3 w-3" aria-hidden="true" />
            {(preferences.audioSpeed || 1).toFixed(2).replace(/\.00$/, '')}×
          </button>

          {/* Furigana Quick Toggle */}
          <button
            type="button"
            onClick={cycleFuriganaMode}
            data-testid="study-furigana-toggle"
            aria-label={l("Furigana mode","후리가나 모드","Furigana-Modus")+" · "+furiganaShortLabel[preferences.furiganaMode]}
            title={isKo ? '후리가나 표시 순환 (F)' : 'Cycle furigana mode (F)'}
            className="rounded-lg border border-[#E5E1D9] bg-white px-2 py-1 text-xs text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4] dark:hover:text-[#F2F0EC]"
          >
            {furiganaShortLabel[preferences.furiganaMode]}
          </button>

          {/* Wrap-Up Queue Cap */}
          {remainingCards > 1 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setWrapUpOpen((o) => !o)}
                data-testid="study-wrapup-btn"
                aria-expanded={wrapUpOpen}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-medium ${
                  wrapUpApplied !== null
                    ? 'border-[#C83E2B]/40 bg-[#C83E2B]/10 text-[#C83E2B] dark:text-[#E86F5B]'
                    : 'border-[#E5E1D9] bg-white text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                }`}
              >
                <Flag className="h-3 w-3" aria-hidden="true" />
                {isKo ? '마무리' : 'Wrap Up'}
              </button>
              {wrapUpOpen && (
                <div className="absolute right-0 top-9 z-30 w-44 rounded-xl border border-[#E5E1D9] bg-white p-1.5 shadow-lg dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <p className="px-2 py-1 text-[11px] font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '남은 카드 제한' : 'Cap remaining queue'}
                  </p>
                  {[3, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      data-testid={`study-wrapup-${n}`}
                      onClick={() => void handleApplyWrapUp(n)}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-[#1C1B19] hover:bg-[#F2EFEA] dark:text-[#F2F0EC] dark:hover:bg-[#222630]"
                    >
                      <span>{isKo ? `${n}장 후 종료` : `Finish in ${n} cards`}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Zen Focus Mode Toggle */}
          <button
            type="button"
            onClick={toggleZenMode}
            data-testid="study-zen-toggle"
            aria-label={l("Focus mode","집중 모드","Fokusmodus")}
            aria-pressed={zenMode}
            title={isKo ? '젠 집중 모드 (Shift+Z)' : 'Toggle Zen Focus Mode (Shift+Z)'}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-medium ${
              zenMode
                ? 'border-[#27496D] bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border-[#E5E1D9] bg-white text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {zenMode ? <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />}
            <span className="hidden sm:inline">{isKo ? '집중' : 'Zen'}</span>
          </button>

          {!zenMode && (
            <label className="r89-no-schedule hidden cursor-pointer items-center gap-1.5 pl-1 text-xs text-[#5C5952] dark:text-[#A4A9B4] md:inline-flex">
              <input
                type="checkbox"
                checked={practiceOnly}
                disabled={activeStudy.mode==="practice-no-schedule"}
                onChange={(e) => {const value=e.target.checked;setPracticeOnly(value);void saveSessionCheckpoint({...buildCheckpoint(currentIndex,stats),practiceOnly:value}).catch(()=>setCheckpointFailed(true));}}
                className="accent-[#27496D]"
              />
              {isKo ? '일정 미반영' : 'No-schedule'}
            </label>
          )}
        </div>
      </div>

      <LessonMeter index={currentIndex} total={items.length} />
      {undoBanner && (
        <div className="mb-4 rounded-lg border border-[#E5E1D9] bg-[#F2EFEA] px-3.5 py-2 text-xs font-medium text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]">
          {undoBanner}
        </div>
      )}

      {/* Main Study Card */}
      <div className="rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] sm:p-8">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          <span>
            {current.family==="vocab-discover"?t.study.discoverStage:current.family==="sentence-cloze-typed"?(isKo?"문맥 직접 완성":preferences.uiLanguage==="de"?"Lückentext eintippen":"Type in context"):current.family.includes("listening")?(isKo?"듣기":preferences.uiLanguage==="de"?"Hören":"Listen"):current.family.includes("reading")?(isKo?"독음 회상":preferences.uiLanguage==="de"?"Lesung abrufen":"Reading recall"):current.family.includes("production")?(isKo?"일본어 산출":preferences.uiLanguage==="de"?"Japanisch bilden":"Japanese production"):current.family.includes("cloze")?t.study.contextStage:t.study.recallStage}
            {current.family!=="vocab-discover"&&<span className="ml-2 text-xs">· {abilityLabel(current.testedAbility,lang)}</span>}
            {!current.scheduledEligible&&current.family!=="vocab-discover"&&<span className="ml-2 text-xs">· {isKo?"보조 연습":preferences.uiLanguage==="de"?"Zusatzübung":"Supporting practice"}</span>}
          </span>
          <div className="flex items-center gap-2">
            {current.promptAudioText && (
              <AudioButton
                text={current.promptAudioText}
                reading={current.promptAudioReading}
                size="sm"
                onPlay={() => {
                  if (!revealedAnswer && isReadingTarget) {
                    setPlayedReadingAudioOnCard(true);
                  }
                }}
              />
            )}
            <button
              type="button"
              onClick={() => {
                if (!revealedAnswer && current.family !== 'vocab-discover') {
                  setOpenedDictionaryOnCard(true);
                }
                if (current.entityType === 'lexeme') {
                  setInspectedWordId(current.entityId);
                } else {
                  setInspectedKanjiLiteral(contentService.kanjiById.get(current.entityId)?.literal || null);
                }
              }}
              className="text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
            >
              {isKo ? '상세 보기' : 'Inspect'}
            </button>
          </div>
        </div>

        {/* Assistance leakage live warning banner if triggered pre-answer */}
        {!revealedAnswer && (openedDictionaryOnCard || (playedReadingAudioOnCard && isReadingTarget)) && (
          <div className="mt-3 rounded-lg border border-[#B57A1A]/35 bg-[#B57A1A]/10 px-3 py-2 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
            {openedDictionaryOnCard
              ? isKo
                ? '활성 카드 중 사전 상세를 확인하여 정답이 공개되었습니다. 독립 회상으로 기록되지 않습니다.'
                : 'Dictionary inspection disclosed the answer. This cannot count as independent recall.'
              : isKo
                ? '정답 음성을 재생하여 답이 공개되었습니다. 독립 회상으로 기록되지 않습니다.'
                : 'Playing the answer audio during this prompt disclosed the answer. It cannot count as independent recall.'}
          </div>
        )}

        {/* Prompt Display */}
        <div className="mt-6 text-center">
          <div
            lang={current.family.startsWith('production') || current.family === 'spoken-self-assess' ? preferences.uiLanguage : 'ja'}
            data-study-prompt={current.promptMain.length > 14 ? "word-long" : "word-short"}
            className={`font-jp jp-scaled font-bold text-[#1C1B19] dark:text-[#F2F0EC] ${
              current.promptMain.length > 14 ? 'text-2xl leading-relaxed' : 'text-4xl sm:text-5xl'
            }`}
          >
            {current.promptMain}
          </div>
          {current.promptSub && current.promptSub !== current.promptMain && (
            <p className="mt-2 text-base text-[#5C5952] dark:text-[#A4A9B4]">{current.promptSub}</p>
          )}
          {current.promptContextJa && (
            <p
              lang="ja"
              className="font-jp mt-4 rounded-lg bg-[#F9F8F6] px-4 py-2.5 text-base text-[#1C1B19] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              {current.promptContextJa}
            </p>
          )}
          {current.koGradableWarning && current.evaluationMode === 'bilingual-meaning' && (
            <p className="mt-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '참고: 이 항목의 한국어 뜻은 미검증 참고용이므로 영어 뜻 또는 자가 판정으로 평가됩니다.'
                : 'Note: Korean gloss for this entry is reference-only (unverified); automatic grading uses English glosses.'}
            </p>
          )}
        </div>

        {/* STAGE A: Discover (Exposure Only) */}
        {current.family === 'vocab-discover' ? (
          <div className="r89-lesson-actions mt-6 space-y-4">
            <div className="rounded-lg bg-[#F9F8F6] p-4 text-center dark:bg-[#222630]">
              <p className="text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {current.expectedAnswers[0]}
              </p>
              {current.promptContextTranslation && (
                <p className="mt-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {current.promptContextTranslation}
                </p>
              )}
              {current.hanjaHint && preferences.hanjaBridgeEnabled && (
                <p className="mt-2 text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
                  {t.dictionary.hanjaBridgeTitle}: {current.hanjaHint}
                </p>
              )}
            </div>

            {current.relatedKanji && current.relatedKanji.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {current.relatedKanji.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setInspectedKanjiLiteral(k)}
                    className="rounded-lg border border-[#E5E1D9] px-2.5 py-1 text-sm font-medium hover:border-[#27496D] dark:border-[#2C313E]"
                  >
                    <span lang="ja" className="font-jp">{k}</span>
                  </button>
                ))}
              </div>
            )}

            <p className="text-center text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.study.exposureNotice}</p>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleDiscoverNext}
                className="rounded-lg bg-[#C83E2B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#AE3120]"
              >
                {t.study.nextCard}
              </button>
            </div>
          </div>
        ) : (
          /* STAGE B/C: Active Recall / Recognition / Cloze / Dictation / Spoken Self-Assess */
          <div className="r89-lesson-actions mt-6 space-y-4">
            {/* Multiple Choice Options */}
            {current.evaluationMode === 'multiple-choice' && current.options && (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {current.options.map((opt, idx) => {
                  const isCorrect = opt.id === current.correctOptionId;
                  const chosenWrong = evalResult && !isCorrect && selectedOptionId===opt.id;
                  let cls =
                    'border-[#E5E1D9] bg-white text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]';
                  if (revealedAnswer) {
                    if (isCorrect) {
                      cls = 'border-[#2E7D5B] bg-[#2E7D5B]/12 text-[#2E7D5B] dark:text-[#4FB286]';
                    } else if (chosenWrong) {
                      cls = 'border-[#C83E2B] bg-[#C83E2B]/12 text-[#C83E2B] dark:text-[#E45A45]';
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealedAnswer}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`rounded-lg border p-3.5 text-left transition-colors ${cls}`}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">{idx + 1}.</span>
                        <span className="text-base font-medium">{opt.label}</span>
                      </div>
                      {opt.subLabel && revealedAnswer && (
                        <div lang="ja" className="font-jp mt-0.5 pl-5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {opt.subLabel}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Spoken Self-Assessment Pre-Reveal Gate */}
            {current.family==='kanji-handwriting'&&<ReviewHandwritingPad key={current.id} lang={lang} revealed={revealedAnswer} answer={current.expectedAnswers[0]} paths={handwritingPaths} onPaths={setHandwritingPaths}/>}
            {current.evaluationMode === 'self-assessment' && !revealedAnswer && (
              <div className="flex flex-col items-center gap-3 rounded-lg bg-[#F9F8F6] p-5 text-center dark:bg-[#222630]">
                <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {current.family==='kanji-handwriting'?l("Draw the character before revealing the model.","예시를 보기 전에 기억으로 한자를 쓰세요.","Schreibe das Zeichen, bevor du die Vorlage aufdeckst."):l("Say the Japanese word aloud before comparing with the answer.","정답 확인 전에 일본어로 말하세요.","Sprich das japanische Wort vor dem Vergleich laut aus.")}
                </p>
                <button
                  type="button"
                  onClick={handleSelfAssessReveal}
                  disabled={current.family==='kanji-handwriting'&&!handwritingDrawn}
                  className="rounded-lg bg-[#C83E2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#AE3120]"
                >
                  {isKo ? '정답 확인 및 자가 판정' : 'Reveal Target & Self-Assess'}
                </button>
              </div>
            )}

            {/* Typed Answer Form (IME Composition Safe) */}
            {current.evaluationMode !== 'multiple-choice' && current.evaluationMode !== 'self-assessment' && (
              <form onSubmit={handleCheckTyped} className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    ref={typedInputRef}
                    type="text"
                    value={typedInput}
                    disabled={revealedAnswer}
                    data-testid="study-typed-input"
                    aria-label={current.evaluationMode === "bilingual-meaning"?t.study.typeMeaning:t.study.typeJapanese}
                    lang={isJapaneseTypedMode?"ja":undefined}
                    autoCapitalize={isJapaneseTypedMode?"none":undefined}
                    autoCorrect={isJapaneseTypedMode?"off":undefined}
                    spellCheck={isJapaneseTypedMode?false:undefined}
                    onCompositionStart={() => setIsComposing(true)}
                    onCompositionEnd={(e) => {
                      setIsComposing(false);
                      setTypedInput(e.currentTarget.value);
                    }}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (kanaAssist && isJapaneseTypedMode) {
                        setTypedInput(
                          convertRomajiImeLive(
                            val,
                            expectedUsesKatakana ? 'katakana' : 'hiragana',
                            isComposing
                          )
                        );
                      } else {
                        setTypedInput(val);
                      }
                    }}
                    placeholder={
                      current.evaluationMode === 'bilingual-meaning'
                        ? t.study.typeMeaning
                        : kanaAssist
                          ? isKo
                            ? '로마자를 입력하면 가나로 자동 변환됩니다 (예: taberu → たべる)'
                            : 'Type Romaji for live Kana (e.g. taberu → たべる)'
                          : t.study.typeJapanese
                    }
                    className="font-jp flex-1 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-4 py-3 text-base text-[#1C1B19] focus:border-[#C83E2B] focus:outline-none dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
                  />
                  {!revealedAnswer && (
                    <button
                      type="submit"
                      data-testid="study-check-btn"
                      className="rounded-lg bg-[#C83E2B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#AE3120] whitespace-nowrap shrink-0"
                    >
                      {t.study.checkAnswer}
                    </button>
                  )}
                </div>

                {isJapaneseTypedMode && !revealedAnswer && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    <span>
                      {kanaAssist
                        ? isKo
                          ? '내장 자동 IME 켜짐 · OS 일본어 키보드도 그대로 지원됩니다.'
                          : 'Built-in Romaji → Kana IME active · OS Japanese IME also supported.'
                        : t.study.imeHint}
                    </span>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                      <input
                        type="checkbox"
                        checked={kanaAssist}
                        data-testid="study-auto-ime-toggle"
                        onChange={(e) => {
                          const enabled = e.target.checked;
                          setKanaAssist(enabled);
                          void updatePreferences({ autoImeEnabled: enabled });
                        }}
                        className="accent-[#27496D]"
                      />
                      {isKo ? 'あ 자동 가나 IME' : 'あ Auto-IME'}
                    </label>
                  </div>
                )}
              </form>
            )}

            {/* Hints & Pre-Reveal Controls */}
            {!revealedAnswer && (
              <div className="space-y-2.5 pt-2">
                {revealedHints.length > 0 && (
                  <div className="space-y-1.5 rounded-lg bg-[#F9F8F6] p-3 text-xs dark:bg-[#222630]">
                    {current.hints
                      .filter((h) => revealedHints.includes(h.id))
                      .map((h) => (
                        <div key={h.id}>
                          <span className="font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                            {isKo ? h.labelKo : h.labelEn}:{' '}
                          </span>
                          <span className="text-[#1C1B19] dark:text-[#F2F0EC]">{h.content}</span>
                        </div>
                      ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {current.hints
                      .filter((h) => !revealedHints.includes(h.id))
                      .slice(0, 2)
                      .map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => {
                            setRevealedHints((prev) => [...prev, h.id]);
                            if (h.disclosesAnswer) setHintDisclosed(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#5C5952] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4]"
                        >
                          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {isKo ? h.labelKo : h.labelEn}
                        </button>
                      ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {current.evaluationMode !== 'self-assessment' && (
                      <button
                        type="button"
                        onClick={handleRevealWithoutAnswer}
                        className="rounded-lg border border-[#E5E1D9] px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC]"
                      >
                        {t.study.revealAnswer}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleBuryCard()}
                      data-testid="study-bury-btn"
                      title={isKo ? 'FSRS 간격 변경 없이 내일까지 미루기 (B)' : 'Bury until tomorrow without FSRS penalty (B)'}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-2.5 py-1.5 text-xs font-medium text-[#5C5952] hover:bg-[#F2EFEA] hover:text-[#1C1B19] dark:border-[#2C313E] dark:text-[#A4A9B4] dark:hover:bg-[#222630]"
                    >
                      <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                      {isKo ? '내일로 미루기' : 'Bury'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSkip}
                      disabled={savingAnswer}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-[#5C5952] hover:text-[#1C1B19] dark:text-[#A4A9B4]"
                    >
                      <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.common.skip}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Post-Evaluation Feedback & FSRS Rating Bar */}
            {revealedAnswer && evalResult && (
              <div className="space-y-4 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
                <div
                  className={`rounded-lg p-4 ${
                    responseOutcome() === 'correct' && !evalResult.requiresSelfAssess
                      ? 'bg-[#2E7D5B]/10 text-[#1C1B19] dark:text-[#F2F0EC]'
                      : evalResult.requiresSelfAssess || responseOutcome() === 'assisted'
                        ? 'bg-[#B57A1A]/12 text-[#1C1B19] dark:text-[#F2F0EC]'
                        : 'bg-[#C83E2B]/10 text-[#1C1B19] dark:text-[#F2F0EC]'
                  }`}
                >
                  <div className="text-sm font-semibold" role="status">
                    {evalResult.requiresSelfAssess?'△ ':responseOutcome()==='correct'?'✓ ':responseOutcome()==='assisted'?'△ ':'✕ '}
                    {isKo
                      ? evalResult.feedbackKo
                      : preferences.uiLanguage === 'de'
                        ? evalResult.feedbackDe || evalResult.feedbackEn
                        : evalResult.feedbackEn}
                  </div>
                  {responseOutcome()==='assisted'&&<p className="mt-1.5 text-sm">{l('Assisted response · not independent recall','보조 응답 · 독립 회상 아님','Unterstützte Antwort · kein unabhängiger Abruf')}</p>}
                  {evalResult.requiresSelfAssess&&<p className="mt-1.5 text-sm">{l('Compare with the reference before rating; automatic grading is inconclusive.','평가하기 전에 기준 답안과 비교하세요. 자동 채점으로 확정할 수 없습니다.','Vergleiche vor der Bewertung mit der Lösung; die automatische Prüfung ist nicht eindeutig.')}</p>}
                  {(current.entityType!=='lexeme'||current.family==='sentence-cloze-typed')&&<p className="mt-1.5 text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? current.explanationKo : lang==='de'?'EN · '+current.explanationEn:current.explanationEn}
                  </p>}
                  {isRecentLeakage && (
                    <p className="mt-1.5 text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
                      {t.study.leakageNotice}
                    </p>
                  )}
                  {!existingTargetForCurrent && isNewTargetEnrollment && !answerWasLeakedOnCard && evalResult.status === 'correct' && (
                    <p className="mt-1.5 text-xs font-medium text-[#2E7D5B] dark:text-[#4FB286]">
                      {isKo
                        ? '첫 독립 회상에 성공하여 FSRS 복습 일정에 정식 등록됩니다.'
                        : preferences.uiLanguage === 'de'
                          ? 'Erster unabhängiger Abruf nimmt dieses Ziel in deinen FSRS-Plan auf.'
                          : 'First independent recall will enroll this target into your FSRS schedule.'}
                    </p>
                  )}
                  {aliasSavedNotice && (
                    <p className="mt-1.5 text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]" data-testid="alias-saved-future-only-notice">
                      {isKo
                        ? '범위가 지정된 개인 허용 답안으로 저장되었습니다. 향후 독립 복습부터 적용되며, 이번 시도의 정직한 오답·보조 기록은 유지됩니다.'
                        : preferences.uiLanguage === 'de'
                          ? 'Als zielgebundener persönlicher Alias für zukünftige unabhängige Abrufe gespeichert. Dieser Versuch bleibt unverändert.'
                          : 'Saved as a scoped personal alias for future unassisted reviews. This attempt stays honestly recorded without retroactive independent-recall credit.'}
                    </p>
                  )}

                  {/* Typo Rescue & One-Click Scoped Personal Alias (pre-commit; never retroactively upgrades evidence) */}
                  {!committedEventId &&
                    evalResult.status === 'incorrect' &&
                    !answerWasLeakedOnCard &&
                    current.evaluationMode !== 'multiple-choice' &&
                    current.evaluationMode !== 'self-assessment' && (
                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#C83E2B]/20 pt-2.5">
                        <button
                          type="button"
                          onClick={handleTypoRetry}
                          data-testid="study-typo-retry-btn"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          {l("Re-type (assisted)","다시 입력 (보조)","Neu eingeben (unterstützt)")}
                        </button>
                        {current.evaluationMode === 'bilingual-meaning' &&
                          current.entityType === 'lexeme' &&
                          !(current.koGradableWarning && /[가-힣]/.test(typedInput)) &&
                          !getLexemeById(current.entityId)?.senses.some(s=>s.index!==current.senseIndex && s.koGradable && s.ko.includes(typedInput.trim())) &&
                          typedInput.trim().length > 0 &&
                          !aliasSavedNotice && (
                            <button
                              type="button"
                              onClick={() => void handleSavePersonalAliasForFuture()}
                              data-testid="study-save-alias-btn"
                              className="inline-flex items-center gap-1 rounded-lg border border-[#27496D]/40 bg-white px-2.5 py-1 text-xs font-medium text-[#27496D] hover:bg-[#27496D]/10 dark:bg-[#1A1D24] dark:text-[#6B9FD4]"
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              {isKo
                                ? `「${typedInput.trim()}」 향후 개인 허용 답안으로 저장`
                                : preferences.uiLanguage === 'de'
                                  ? `„${typedInput.trim()}“ für künftige Reviews speichern`
                                  : `Save "${typedInput.trim()}" for Future Reviews`}
                            </button>
                          )}
                      </div>
                    )}
                </div>

                <ReviewAnswerDetails item={current} matched={evalResult.status==='correct'?evalResult.matchedAnswer:undefined} confused={evalResult.confusedWithEntityId?getLexemeById(evalResult.confusedWithEntityId):undefined} answer={selectedOptionId?current.options?.find(o=>o.id===selectedOptionId)?.label||"":typedInput} lang={lang} entry={current.entityType==='lexeme'?getLexemeById(current.entityId):undefined} kanji={current.entityType==='kanji'?contentService.kanjiById.get(current.entityId)||contentService.kanjiByLiteral.get(current.entityId):undefined}/>
                {/* Post-Reveal Rotating Example Context Switcher */}
                {current.entityType === 'lexeme' && (() => {
                  const source = getLexemeById(current.entityId);
                  const exact = source?.examples.filter(e=>!e.referenceOnly && e.senseIndex===(current.senseIndex??0))??[];
                  const authored = exact.filter(e=>e.editorialVersion);
                  const lex = {examples:authored.length ? authored : exact};
                  if (!lex || lex.examples.length === 0) return null;
                  const activeIdx = contextCursor % lex.examples.length;
                  const activeEx = lex.examples[activeIdx];
                  return (
                    <div className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3.5 py-2.5 dark:border-[#2C313E] dark:bg-[#222630]">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p lang="ja" className="font-jp text-sm text-[#1C1B19] dark:text-[#F2F0EC]">
                            {activeEx.ja}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            {preferences.learningLanguage==='ko'||(isKo && preferences.learningLanguage!=='en') ? activeEx.ko || 'EN · '+activeEx.en : preferences.uiLanguage==='de' ? activeEx.de || 'EN · '+activeEx.en : activeEx.en}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <AudioButton text={activeEx.ja} compact />
                          {lex.examples.length > 1 && (
                            <button
                              type="button"
                              data-testid="study-rotate-context-btn"
                              onClick={() => setContextCursor((c) => (c + 1) % lex.examples.length)}
                              className="rounded border border-[#E5E1D9] bg-white px-2 py-1 font-mono-nums text-[11px] font-medium text-[#27496D] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#6B9FD4] whitespace-nowrap"
                            >
                              {isKo
                                ? `예문 ${activeIdx + 1}/${lex.examples.length} · 다음`
                                : `Context ${activeIdx + 1}/${lex.examples.length} · Next`}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Optional Local Spoken Recall Comparison */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3.5 py-2.5 text-xs dark:border-[#2C313E] dark:bg-[#222630]">
                  <span className="text-[#5C5952] dark:text-[#A4A9B4]">{t.study.spokenRecordTitle}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleRecording}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium ${
                        recording
                          ? 'bg-[#C83E2B] text-white'
                          : 'border border-[#E5E1D9] bg-white dark:border-[#2C313E] dark:bg-[#1A1D24]'
                      }`}
                    >
                      {recording ? <Square className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                      {recording ? t.study.stopRecording : t.study.startRecording}
                    </button>
                    {recordedAudioUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => new Audio(recordedAudioUrl).play().catch(() => {})}
                          className="inline-flex items-center gap-1 rounded border border-[#E5E1D9] bg-white px-2.5 py-1 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                        >
                          <Play className="h-3 w-3" />
                          {t.study.playRecording}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(recordedAudioUrl);
                            setRecordedAudioUrl(null);
                          }}
                          aria-label={t.study.deleteRecording}
                          className="rounded p-1 text-[#C83E2B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                  {micError && <span className="w-full text-[#C83E2B]">{micError}</span>}
                </div>

                {/* Uncertain Meaning Self-Assessment Gate */}
                {evalResult.requiresSelfAssess && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5E1D9] p-3 dark:border-[#2C313E]">
                    <span className="text-xs font-medium">{t.study.selfAssessPrompt} · {l("Self-check does not count as independent recall.","자가 평가는 독립 회상으로 기록되지 않습니다.","Selbstbewertung zählt nicht als selbstständiger Abruf.")}</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={()=>{setSelfAssessmentUsed(true);setEvalResult({...evalResult,status:'correct',suggestedRating:'Hard',requiresSelfAssess:false});}}
                        className="inline-flex items-center gap-1 rounded bg-[#2E7D5B] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {t.study.markCorrect}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEvalResult({
                            ...evalResult,
                            status: 'incorrect',
                            suggestedRating: 'Again',
                            requiresSelfAssess: false,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded bg-[#C83E2B] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        {t.study.markIncorrect}
                      </button>
                    </div>
                  </div>
                )}

                {/* Preview only the ratings that the actual evidence policy will commit. */}
                {!evalResult.requiresSelfAssess && (()=>{
                  const policies=(['Again','Hard','Good','Easy'] as FSRSRatingName[]).map(r=>policyFor(r));
                  const actual=[...new Set(policies.flatMap(p=>p.scheduledEligible&&p.eligibleRating?[p.eligibleRating]:[]))];
                  const policy=policyFor('Good');
                  const note=!actual.length?l("Practice recorded; review schedule unchanged.","연습 기록 · 복습 일정 유지","Übung erfasst; Wiederholungsplan unverändert."):actual.length===1&&actual[0]==='Again'?l("Incorrect or disclosed answer: Again.","오답 또는 정답 공개: Again","Falsch oder aufgedeckt: Again."):policy.countsAsIndependent?l("Choose how difficult the recall was.","회상 난이도를 선택하세요.","Wähle, wie schwierig der Abruf war."):l("Assisted or self-checked; no independent recall credit.","보조 또는 자가 평가 · 독립 회상으로 기록되지 않음","Unterstützt oder selbstbewertet; kein selbstständiger Abruf.");
                  const labels={Again:t.study.again,Hard:t.study.hard,Good:t.study.good,Easy:t.study.easy};
                  return <div className="space-y-2"><p className="r84-rating-note">{note}</p>
                    {!actual.length?<button type="button" disabled={savingAnswer} className="journey-main-action w-full" onClick={()=>void handleCommitOutcome("Good")}>{savingAnswer?l("Saving…","저장 중…","Speichert…"):l("Continue","다음 활동","Weiter")}</button>:<div className="r84-rating-grid">
                      {actual.map(r=><button key={r} type="button" data-rating={r} disabled={savingAnswer} onClick={()=>void handleCommitOutcome(r)}><span>{labels[r]}</span>{intervalPreviews&&<small>{intervalPreviews[r].intervalLabel}</small>}</button>)}
                    </div>}
                  </div>;
                })()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
