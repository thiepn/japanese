import {LessonMeter,SessionAnchor} from '../../../Learning';
import {useDisclosure,AssistanceNotice} from '../../../disclosure';
import React, { useMemo, useState, useRef, useEffect } from 'react';
import { ResumableSessionCheckpoint } from '../utils/navigation';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Eye,
  PauseCircle,
  Play,
  PlayCircle,
  RotateCcw,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { SENTENCES_BY_ID } from '../data/sentences';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { ALL_LEVELS, LevelId, PersistedAppState, PracticeActivityRecord, ReviewGrade } from '../types/curriculum';
import { StudyLaunchConfig } from './StudyView';
import {
  getDueGrammarIds,
  getLeechAndDifficultSentences,
  getLocalDateString,
  getOverdueGrammarCount,
  getOverdueSentenceCount,
} from '../utils/srs';
import {
  getCombinedStudyPool,
  getDueReviewQueueWithMined,
  getMinedSrsStats,
  getMinedStudyItems,
  getReadyMinedDeck,
} from '../utils/minedSrs';
import { getGrammarFsrsIntervalPreview } from '../utils/fsrs';
import { speakJapaneseSentence } from '../utils/audio';
import { getSentenceTranslation, getUiStrings, t3 } from '../utils/i18n';
import { buildStableAttemptId } from '../utils/interactionSafety';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { WeaknessClinicPanel } from './WeaknessClinicPanel';

interface ReviewHubViewProps {
  appState: PersistedAppState;
  onStartStudy: (config: StudyLaunchConfig) => void;
  onGradeCard?: (
    sentenceId: string,
    grade: ReviewGrade,
    isNewCard: boolean,
    eventId?: string,
    assistanceReasons?: string[]
  ) => void;
  onGradeGrammar: (grammarId: string, grade: ReviewGrade, eventId?: string) => void | boolean;
  onSaveCheckpoint?: (checkpoint: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (id: string) => void;
  onUndoLastGrade: () => void;
  canUndo: boolean;
  onToggleSuspendSentence: (sentenceId: string) => void;
  onToggleSuspendGrammar: (grammarId: string) => void;
  /** When true, disables suspend/resume buttons honestly when host has not wired persistence (§6) */
  suspendDisabled?: boolean;
  /** Exact grammar lesson or target ID to launch directly in inline FSRS review (§7) */
  initialGrammarTargetId?: string;
  onOpenUnitGrammar: (unitId: string) => void;
  onOpenLibraryMistakes: () => void;
  onResolveMistake?: (mistakeId: string) => void;
  onRecordPracticeActivity?: (record:PracticeActivityRecord)=>void;
  onDismissMistake?: (mistakeId: string) => void;
  onOpenReadingAcademy?: (readingId?: string) => void;
  onOpenPracticeTool?: (tab: 'grammar' | 'application' | 'mixed', level?: LevelId) => void;
}

export const ReviewHubView: React.FC<ReviewHubViewProps> = ({
  appState,
  onStartStudy,
  onGradeCard,
  onGradeGrammar,
  onSaveCheckpoint,
  onClearCheckpoint,
  onUndoLastGrade,
  canUndo,
  onToggleSuspendSentence,
  onToggleSuspendGrammar,
  suspendDisabled = false,
  initialGrammarTargetId,
  onOpenUnitGrammar,
  onOpenLibraryMistakes,
  onResolveMistake,
  onRecordPracticeActivity,
  onDismissMistake,
  onOpenReadingAcademy,
  onOpenPracticeTool,
}) => {
  const { lang, comparisonLang } = useLocale();
  const { revision: grammarPackRev } = useLocalePack('grammar');
  useLocalePack('sentences');
  const ui = getUiStrings(lang);
  const todayStr = getLocalDateString();
  const [showResolvedMistakes, setShowResolvedMistakes] = useState(false);
  const [mistakeSearch, setMistakeSearch] = useState('');
  const [mistakeAcademyFilter, setMistakeAcademyFilter] = useState<
    'ALL' | 'sentence' | 'grammar' | 'conjugation' | 'reading'
  >('ALL');
  const [mistakeVisibleLimit, setMistakeVisibleLimit] = useState<number>(20);

  const combinedStudyPool = useMemo(
    () => getCombinedStudyPool(appState.minedSentences, true),
    [appState.minedSentences]
  );

  const dueSentencesAll = useMemo(
    () => getDueReviewQueueWithMined(appState.records, appState.minedSentences, todayStr),
    [appState.records, appState.minedSentences, todayStr]
  );

  const minedStats = useMemo(
    () => getMinedSrsStats(appState.minedSentences, appState.records, todayStr),
    [appState.minedSentences, appState.records, todayStr]
  );

  const readyMinedDeck = useMemo(
    () => getReadyMinedDeck(appState.minedSentences, appState.records, todayStr),
    [appState.minedSentences, appState.records, todayStr]
  );

  const overdueSentences = useMemo(
    () => getOverdueSentenceCount(appState.records, todayStr),
    [appState.records, todayStr]
  );

  const grammarById = useMemo(
    () => new Map(GRAMMAR_ACADEMY_LESSONS.map((g) => [g.id, g])),
    []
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

  const overdueGrammar = useMemo(
    () => getOverdueGrammarCount(appState.grammarRecords || {}, todayStr),
    [appState.grammarRecords, todayStr]
  );

  const leechSentences = useMemo(
    () => getLeechAndDifficultSentences(combinedStudyPool, appState.records, todayStr),
    [combinedStudyPool, appState.records, todayStr]
  );
  const leechCount = leechSentences.length;

  const openMistakesCount = useMemo(
    () => (appState.mistakes || []).filter((m) => !m.resolved && !m.dismissed).length,
    [appState.mistakes]
  );

  const minedLookup = useMemo(
    () => new Map(getMinedStudyItems(appState.minedSentences, false).map((m) => [m.id, m])),
    [appState.minedSentences]
  );

  const suspendedSentences = useMemo(
    () =>
      Object.values(appState.records)
        .filter((r) => r.suspended)
        .map((r) => SENTENCES_BY_ID[r.sentenceId] || minedLookup.get(r.sentenceId))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [appState.records, minedLookup]
  );

  const suspendedGrammar = useMemo(
    () =>
      Object.values(appState.grammarRecords || {})
        .filter((r) => r.suspended)
        .map((r) => grammarById.get(r.grammarId))
        .filter(Boolean),
    [appState.grammarRecords, grammarById]
  );

  const resolvedTargetLessonId = useMemo(() => {
    if (!initialGrammarTargetId) return undefined;
    if (grammarById.has(initialGrammarTargetId)) return initialGrammarTargetId;
    const match = GRAMMAR_ACADEMY_LESSONS.find((g) =>
      g.grammarTargetIds?.includes(initialGrammarTargetId)
    );
    return match?.id;
  }, [initialGrammarTargetId, grammarById]);

  // Review Studio: native queues, not new scheduling rules.
  const [reviewLevel, setReviewLevel] = useState<LevelId | 'all'>('all');
  const [batchSize, setBatchSize] = useState(20);
  const [sentenceFormat, setSentenceFormat] = useState<'flashcard'|'typed_recall'|'dictation'>('flashcard');
  const sentenceBatch = dueSentencesAll.filter(s=>reviewLevel==='all'||s.level===reviewLevel);
  const grammarBatch = dueGrammarIds.filter(id=>reviewLevel==='all'||grammarById.get(id)?.level===reviewLevel);
  const sentenceLimit = Math.min(batchSize, appState.settings.dailyReviewCap,500);
  const grammarLimit = Math.min(batchSize,appState.settings.dailyReviewCap);
  const savedGrammar = appState.sessionCheckpoints?.['active-grammar-review'] as ResumableSessionCheckpoint|undefined;
  const initialQueue = savedGrammar?.kind==='grammar_review' ? savedGrammar.grammarReviewIds || [] :
    resolvedTargetLessonId && !appState.grammarRecords?.[resolvedTargetLessonId]?.suspended ?
      [resolvedTargetLessonId,...dueGrammarIds.filter(id=>id!==resolvedTargetLessonId)] : [];
  const revisionOf = (id:string)=>appState.grammarRecords?.[id]?.totalReviews??0;
  const [queue, setQueue] = useState<string[]>(initialQueue);
  const [revisions,setRevisions] = useState<Record<string,number>>(()=>savedGrammar?.grammarReviewRevisions||Object.fromEntries(initialQueue.map(id=>[id,revisionOf(id)])));
  const [gradedCount,setGradedCount] = useState(savedGrammar?.completedCount||0);
  const [skippedCount,setSkippedCount] = useState(savedGrammar?.grammarReviewSkipped||0);
  const [grammarDraft,setGrammarDraft] = useState(savedGrammar?.draftInput||'');
  const [sessionId,setSessionId] = useState(savedGrammar?.sessionId||crypto.randomUUID());
  const [grammarSessionActive, setGrammarSessionActive] = useState(initialQueue.length>0);
  const [revealed, setRevealed] = useState(Boolean(savedGrammar?.revealed));
  const [showManageSuspended, setShowManageSuspended] = useState(false);
  const [error,setError] = useState(false);
  const commitLock = useRef<string|null>(null);
  const runnerRef = useRef<HTMLElement|null>(null);

  const activeGrammarQueue = queue.filter(id=>grammarById.has(id)&&!appState.grammarRecords?.[id]?.suspended&&revisions[id]===revisionOf(id));
  const currentGrammarId = activeGrammarQueue[0];
  const [draftCard,setDraftCard] = useState(initialQueue[0]);
  const lastCard = useRef(initialQueue[0]);
  useEffect(()=>{
    if(lastCard.current!==currentGrammarId){
      lastCard.current=currentGrammarId;setDraftCard(currentGrammarId);
      setGrammarDraft('');setRevealed(false);setError(false);commitLock.current=null;
    }
  },[currentGrammarId]);
  const startGrammar = (ids:string[])=>{
    if(!ids.length)return;
    setQueue(ids);setRevisions(Object.fromEntries(ids.map(id=>[id,revisionOf(id)])));
    setSessionId(crypto.randomUUID());setGradedCount(0);setSkippedCount(0);
    setGrammarDraft('');setRevealed(false);setError(false);commitLock.current=null;
    lastCard.current=ids[0];setDraftCard(ids[0]);setGrammarSessionActive(true);
  };
  const remainingKey=activeGrammarQueue.join('|');
  useEffect(()=>{
    if(!grammarSessionActive)return;
    if(!activeGrammarQueue.length){onClearCheckpoint?.('active-grammar-review');return;}
    const sameCard=draftCard===currentGrammarId;
    onSaveCheckpoint?.({
      id:'active-grammar-review',kind:'grammar_review',updatedAt:new Date().toISOString(),
      titleEn:`Grammar review · ${activeGrammarQueue.length} remaining`,
      titleKo:`문법 복습 · ${activeGrammarQueue.length}개 남음`,
      titleDe:`Grammatik-Wiederholung · ${activeGrammarQueue.length} verbleibend`,
      sessionId,grammarReviewIds:activeGrammarQueue,grammarReviewRevisions:revisions,
      completedCount:gradedCount,grammarReviewSkipped:skippedCount,
      draftInput:sameCard?grammarDraft:undefined,revealed:sameCard&&revealed
    });
  },[grammarSessionActive,remainingKey,sessionId,revisions,gradedCount,skippedCount,grammarDraft,revealed,draftCard,onSaveCheckpoint,onClearCheckpoint]);
  const currentGrammarRaw = currentGrammarId ? grammarById.get(currentGrammarId) : undefined;
  const currentGrammar = useMemo(
    () => (currentGrammarRaw ? localizeGrammarLesson(currentGrammarRaw, lang) : undefined),
    [currentGrammarRaw, lang, grammarPackRev]
  );
  const aid=useDisclosure(grammarSessionActive?currentGrammarId??'':'','grammar',appState.grammarRecords?.[currentGrammarId]?.totalReviews??0,[currentGrammar?.patternFormula??''],currentGrammar?.grammarTargetIds)
  const currentGrammarRec = currentGrammarId
    ? appState.grammarRecords?.[currentGrammarId]
    : undefined;

  const fsrsPreview = useMemo(
    () => getGrammarFsrsIntervalPreview(currentGrammarRec, todayStr, lang),
    [currentGrammarRec, todayStr, lang]
  );

  React.useEffect(()=>{
    const params=new URLSearchParams(location.search);
    if(params.get('section')!=='review'||history.state?.launched)return;
    const kind=params.get('kind');
    if(!kind)return;
    history.replaceState({...history.state,launched:true},'');
    if(kind==='sentence'&&dueSentencesAll.length)onStartStudy({mode:'daily_review',level:appState.settings.academyFocus?.sentenceCourse||appState.settings.selectedLevel});
    if(kind==='grammar'&&dueGrammarIds.length&&!savedGrammar)startGrammar(dueGrammarIds);
  },[]);
  const totalDue = dueSentencesAll.length + dueGrammarIds.length;
  const reviewCap = appState.settings.dailyReviewCap;
  const cappedSentenceSessionCount =
    reviewCap < 999 ? Math.min(dueSentencesAll.length, reviewCap) : dueSentencesAll.length;

  const handleCommitGrammarGrade = (grade: ReviewGrade) => {
    if (!currentGrammarId || !revealed || draftCard!==currentGrammarId || commitLock.current===currentGrammarId) return;
    commitLock.current=currentGrammarId;
    const eventId = buildStableAttemptId('gr-'+(appState.committedReviewEventIds?.length??0),sessionId,currentGrammarId,(currentGrammarRec?.totalReviews??0)+1);
    const result=onGradeGrammar(currentGrammarId, aid.check()?'again':grade, eventId);
    if(result===false){commitLock.current=null;setError(true);return;}
    aid.finish();
    setQueue(prev=>prev.filter(id=>id!==currentGrammarId));
    setGradedCount(n=>n+1);setGrammarDraft('');setRevealed(false);
  };
  const handleSkipGrammar = () => {
    if (!currentGrammarId) return;
    aid.finish();setQueue(prev=>prev.filter(id=>id!==currentGrammarId));
    setSkippedCount(n=>n+1);setGrammarDraft('');setRevealed(false);
  };
  const localizeMistakeAcademy = (academy: string) => {
    if (academy === 'sentence') return t3(lang, { en: 'Sentence', ko: '문장', de: 'Satz' });
    if (academy === 'grammar') return t3(lang, { en: 'Grammar', ko: '문법', de: 'Grammatik' });
    if (academy === 'conjugation') return t3(lang, { en: 'Conjugation', ko: '활용', de: 'Konjugation' });
    if (academy === 'reading') return t3(lang, { en: 'Reading', ko: '독해', de: 'Lesen' });
    return academy;
  };

  return (
    <div className={grammarSessionActive?"r138-grammar-session max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4":"max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10 pb-24 md:pb-16 space-y-7"}>
      {!grammarSessionActive&&<>
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFD6C7] dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
              統合復習道場 · {ui.reviewHub.title}
            </span>
            <span aria-hidden="true">·</span>
            <span>{ui.reviewHub.sm2Badge} + {ui.reviewHub.fsrsBadge}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-stone-900 dark:text-white">
            {ui.reviewHub.title}
          </h1>
          <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400 max-w-2xl">
            {ui.reviewHub.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canUndo && !grammarSessionActive && (
            <button
              type="button"
              onClick={() => {
                onUndoLastGrade();
                setRevealed(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:bg-[#F3ECE0] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{ui.common.undo}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowManageSuspended((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 bg-[#FCFBF7] dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:bg-[#F3ECE0] cursor-pointer"
          >
            <PauseCircle className="w-3.5 h-3.5" />
            <span>
              {t3(lang, { en: 'Suspended', ko: '보류됨', de: 'Pausiert' })} ({suspendedSentences.length + suspendedGrammar.length})
            </span>
          </button>
        </div>
      </header>

      {/* Backlog Advisory (non-locking, Spec §65) */}
      {totalDue > reviewCap && reviewCap < 999 && (
        <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3 text-xs text-amber-950 dark:text-amber-200">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <div>
            {lang === 'ko' ? (
              <>
                <strong>복습 적체 안내:</strong> 현재 복습 대기 항목이 총 <strong>{totalDue}</strong>개(지연{' '}
                {overdueSentences + overdueGrammar}개)입니다. 세션 상한({reviewCap}개)은 한 번의 학습량만 조절하며 실제 지연 수를 숨기지 않습니다. 새 문장을 많이 추가하기 전에 밀린 복습을 먼저 정리해 보세요 — 모든 과정은 자유롭게 열려 있습니다.
              </>
            ) : lang === 'de' ? (
              <>
                <strong>Hinweis zum Wiederholungsrückstand:</strong> Du hast insgesamt <strong>{totalDue}</strong> fällige Einträge
                ({overdueSentences + overdueGrammar} überfällig). Dein Sitzungslimit ({reviewCap}) begrenzt nur die einzelne Sitzung, ohne den tatsächlichen Rückstand zu verbergen. Arbeite am besten zuerst fällige Wiederholungen ab, bevor du viele neue Sätze hinzufügst — alle Kurse bleiben frei zugänglich.
              </>
            ) : (
              <>
                <strong>Backlog Advisory:</strong> You have <strong>{totalDue}</strong> total due items
                ({overdueSentences + overdueGrammar} overdue). Your session cap ({reviewCap}) limits one
                sitting without hiding your true overdue total. Consider clearing due reviews before
                adding many new sentences today — all courses remain freely open.
              </>
            )}
          </div>
        </div>
      )}

      {/* Native due-only Review Studio */}
      <section className="rounded-2xl p-4 sm:p-5 border border-[var(--stroke)] bg-[var(--card)] space-y-4" data-testid="bunsho-review-studio">
        <div>
          <h2 className="font-display text-xl font-bold">{t3(lang,'Review Studio','복습 스튜디오','Wiederholungsstudio')}</h2>
          <p className="text-sm text-[var(--muted)]">{t3(lang,'Choose a focused batch of due cards. Skipped and unselected cards remain due.','예정된 복습 중 원하는 학습량을 선택하세요. 건너뛴 항목은 계속 복습 대기 상태로 남습니다.','Wähle eine gezielte Auswahl fälliger Karten. Übersprungene und nicht ausgewählte Karten bleiben fällig.')}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="grid gap-1 text-xs font-semibold">{t3(lang,'Course level','과정 레벨','Kursniveau')}
            <select className="min-h-11 p-2 rounded-xl bg-[var(--paper)] border border-[var(--stroke)]" value={reviewLevel} onChange={e=>setReviewLevel(e.target.value as LevelId|'all')}>
              <option value="all">{t3(lang,'All levels','모든 레벨','Alle Niveaus')}</option>
              {ALL_LEVELS.map(level=><option key={level}>{level}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-xs font-semibold">{t3(lang,'Batch size','복습 분량','Sitzungsgröße')}
            <select className="min-h-11 p-2 rounded-xl bg-[var(--paper)] border border-[var(--stroke)]" value={batchSize} onChange={e=>setBatchSize(Number(e.target.value))}>
              {[10,20,40,999].map(n=><option key={n} value={n}>{n===999?t3(lang,'All due (up to 500)','전체 (최대 500개)','Alle (bis zu 500)'):n}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-xs font-semibold">{t3(lang,'Sentence format','문장 복습 방식','Satzformat')}
            <select className="min-h-11 p-2 rounded-xl bg-[var(--paper)] border border-[var(--stroke)]" value={sentenceFormat} onChange={e=>setSentenceFormat(e.target.value as typeof sentenceFormat)}>
              <option value="flashcard">{t3(lang,'Meaning recall','뜻 회상','Bedeutung abrufen')}</option>
              <option value="typed_recall">{t3(lang,'Japanese production','일본어 직접 입력','Japanisch schreiben')}</option>
              <option value="dictation">{t3(lang,'Audio dictation','받아쓰기','Hördiktat')}</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button type="button" disabled={!sentenceBatch.length} onClick={()=>onStartStudy({mode:'daily_review',level:reviewLevel==='all'?appState.settings.selectedLevel:reviewLevel,practiceFormat:sentenceFormat,customSet:sentenceBatch.slice(0,sentenceLimit)})}
            className="min-h-12 rounded-xl px-4 py-2 font-semibold bg-[var(--appearance-accent)] text-[var(--appearance-button-ink)] disabled:opacity-45">
            {t3(lang,'Review sentences','문장 복습','Sätze wiederholen')} · {Math.min(sentenceBatch.length,sentenceLimit)}/{sentenceBatch.length}
          </button>
          <button type="button" disabled={!grammarBatch.length||queue.length>0&&activeGrammarQueue.length>0} onClick={()=>startGrammar(grammarBatch.slice(0,grammarLimit))}
            className="min-h-12 rounded-xl px-4 py-2 font-semibold border border-[var(--stroke)] bg-[var(--paper)] disabled:opacity-45">
            {t3(lang,'Review grammar','문법 복습','Grammatik wiederholen')} · {Math.min(grammarBatch.length,grammarLimit)}/{grammarBatch.length}
          </button>
        </div>
        {!grammarSessionActive&&activeGrammarQueue.length>0&&<div className="flex flex-wrap gap-2 items-center">
          <button type="button" className="rounded-xl px-4 py-2 border border-[var(--stroke)] font-semibold" onClick={()=>setGrammarSessionActive(true)}>{t3(lang,'Resume grammar batch','문법 복습 이어서','Grammatik fortsetzen')} · {activeGrammarQueue.length}</button>
          <button type="button" className="rounded-xl px-4 py-2 text-[var(--muted)]" onClick={()=>{setQueue([]);onClearCheckpoint?.('active-grammar-review');}}>{t3(lang,'End batch without grading remaining cards','남은 항목은 평가하지 않고 종료','Sitzung ohne weitere Bewertungen beenden')}</button>
        </div>}
      </section>
      {/* Two Authoritative SRS Engine Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Sentence SM-2 */}
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                {ui.reviewHub.sentenceQueueLabel}
              </span>
              <span className="text-[11px] font-mono-tabular px-2 py-0.5 rounded-md bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300 whitespace-nowrap shrink-0">
                {ui.reviewHub.sm2Badge}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                {dueSentencesAll.length}
              </span>
              {overdueSentences > 0 && (
                <span className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
                  ({overdueSentences} {ui.reviewHub.overdueLabel})
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: `${Object.keys(appState.records).length} studied · session cap ${reviewCap >= 999 ? 'Unlimited' : reviewCap} (${cappedSentenceSessionCount} ready)`,
                ko: `${Object.keys(appState.records).length}개 학습 · 세션 상한 ${reviewCap >= 999 ? '무제한' : reviewCap} (${cappedSentenceSessionCount}개 대기)`,
                de: `${Object.keys(appState.records).length} gelernt · Sitzungslimit ${reviewCap >= 999 ? 'Unbegrenzt' : reviewCap} (${cappedSentenceSessionCount} bereit)`,
              })}
            </p>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              disabled={dueSentencesAll.length === 0}
              onClick={() =>
                onStartStudy({
                  mode: 'daily_review',
                  level:
                    appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel,
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#C83E2B] hover:bg-[#B13524] disabled:opacity-45 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{ui.reviewHub.sentencesOnly}</span>
            </button>
            {minedStats.readyCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  onStartStudy({
                    mode: 'daily_review',
                    customSet: readyMinedDeck,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#F3ECE0] dark:bg-slate-800 hover:bg-[#E7DEC8] dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C83E2B] dark:text-rose-400" />
                <span>
                  {t3(lang, {
                    en: `Study Mined SRS Deck (${minedStats.readyCount})`,
                    ko: `채집 SRS 덱 복습 (${minedStats.readyCount})`,
                    de: `Gesammeltes SRS-Deck (${minedStats.readyCount})`,
                  })}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Card 2: Grammar FSRS-4.5 */}
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                {ui.reviewHub.grammarQueueLabel}
              </span>
              <span className="text-[11px] font-mono-tabular px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 whitespace-nowrap shrink-0">
                {ui.reviewHub.fsrsBadge}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                {dueGrammarIds.length}
              </span>
              {overdueGrammar > 0 && (
                <span className="text-xs font-semibold text-[#C83E2B] dark:text-rose-400">
                  ({overdueGrammar} {ui.reviewHub.overdueLabel})
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: `${Object.keys(appState.grammarRecords || {}).length} explicitly activated · target retention 90%`,
                ko: `${Object.keys(appState.grammarRecords || {}).length}개 직접 활성화 · 목표 기억 유지율 90%`,
                de: `${Object.keys(appState.grammarRecords || {}).length} aktiv verfolgt · Ziel-Behaltensrate 90 %`,
              })}
            </p>
          </div>
          <button
            type="button"
            disabled={dueGrammarIds.length === 0 || activeGrammarQueue.length>0}
            onClick={() => startGrammar(dueGrammarIds)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-stone-900 dark:bg-white text-white dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-stone-200 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{ui.reviewHub.grammarOnly}</span>
          </button>
        </div>

        {/* Card 3: Mistake & Leech Targeted Clinic */}
        <div className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                {ui.reviewHub.weaknessClinic}
              </span>
              <span className="text-[11px] font-mono-tabular px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 whitespace-nowrap shrink-0">
                {t3(lang, { en: 'Evidence-driven', ko: '학습 근거 기반', de: 'Evidenzbasiert' })}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-mono-tabular text-3xl font-bold text-stone-900 dark:text-white">
                {leechCount + openMistakesCount}
              </span>
              <span className="text-xs text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: `${leechCount} leeches · ${openMistakesCount} open mistakes`,
                  ko: `취약 문장 ${leechCount}개 · 미해결 오답 ${openMistakesCount}개`,
                  de: `${leechCount} Problemkarten · ${openMistakesCount} offene Fehler`,
                })}
              </span>
            </div>
            <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: 'Reading passages track comprehension separately and never force a third SRS queue.',
                ko: '독해 지문은 별도의 이해력 평가로 추적되며 제3의 SRS 대기열을 강제하지 않습니다.',
                de: 'Lesetexte erfassen das Textverständnis separat und erzwingen keine dritte SRS-Warteschlange.',
              })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={leechCount === 0}
              onClick={() =>
                onStartStudy({
                  mode: 'free_practice',
                  customSet: leechSentences,
                })
              }
              className="flex-1 px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#F3ECE0] dark:bg-slate-800 text-stone-800 dark:text-slate-200 hover:bg-[#E7DEC8] disabled:opacity-45 cursor-pointer"
            >
              {t3(lang, {
                en: `Drill Leeches (${leechCount})`,
                ko: `취약 문장 훈련 (${leechCount})`,
                de: `Problemkarten üben (${leechCount})`,
              })}
            </button>
            <button
              type="button"
              onClick={onOpenLibraryMistakes}
              className="flex-1 px-3 py-2.5 rounded-xl text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer"
            >
              {t3(lang, { en: 'Mistake Notebook', ko: '오답 노트', de: 'Fehlerheft' })}
            </button>
          </div>
        </div>
      </section>

      </>}
      {/* Inline FSRS-4.5 Grammar Review Runner */}
      {grammarSessionActive && currentGrammar && (
        <section ref={runnerRef} data-testid="r138-grammar-session" className="r138-question-card scroll-mt-20 bg-[var(--card)] border border-[var(--stroke)] rounded-2xl p-4 sm:p-6 space-y-4">
          <LessonMeter index={gradedCount+skippedCount} total={gradedCount+skippedCount+activeGrammarQueue.length}/>
          {!revealed&&<SessionAnchor kind="question" stageKey={currentGrammar.id}/>}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7DEC8] dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono-tabular font-bold text-[#C83E2B] dark:text-rose-400">
                {t3(lang, {
                  en: 'FSRS-4.5 Grammar Review',
                  ko: 'FSRS-4.5 문법 복습',
                  de: 'FSRS-4.5 Grammatik-Wiederholung',
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: `${gradedCount} rated · ${activeGrammarQueue.length} remaining · ${currentGrammar.level}`,
                  ko: `${gradedCount}개 평가 · ${activeGrammarQueue.length}개 남음 · ${currentGrammar.level}`,
                  de: `${gradedCount} bewertet · ${activeGrammarQueue.length} verbleibend · ${currentGrammar.level}`,
                })}
              </span>

            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--stroke)]" onClick={()=>setGrammarSessionActive(false)}><PauseCircle className="w-4 h-4" />{t3(lang,'Pause batch','복습 일시정지','Sitzung pausieren')}</button>
              <button
                type="button"
                onClick={handleSkipGrammar}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 dark:text-slate-300 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>
                  {t3(lang, { en: 'Skip (No Grade)', ko: '건너뛰기 (평가 안 함)', de: 'Überspringen (ohne Bewertung)' })}
                </span>
              </button>
              <button
                type="button"
                disabled={suspendDisabled}
                title={
                  suspendDisabled
                    ? t3(lang, {
                        en: 'Suspension persistence is not enabled by the current host.',
                        ko: '현재 호스트에서 카드 일시중지 저장 기능이 연결되지 않았습니다.',
                        de: 'Pausieren ist im aktuellen Host nicht an die Persistenz angebunden.',
                      })
                    : undefined
                }
                onClick={() => {
                  if (suspendDisabled) return;
                  onToggleSuspendGrammar(currentGrammar.id);
                  handleSkipGrammar();
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                  suspendDisabled
                    ? 'text-stone-400 dark:text-slate-600 cursor-not-allowed opacity-60'
                    : 'text-stone-600 dark:text-slate-300 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer'
                }`}
              >
                <PauseCircle className="w-3.5 h-3.5" />
                <span>{ui.common.suspend}</span>
              </button>
            </div>
          </div>

          {/* Prompt side */}
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: revealed?'Pattern, formation & usage':'Recall pattern, formation & usage',
                ko: revealed?'문형·접속 규칙·용법':'문형·접속 규칙·용법 떠올리기',
                de: revealed?'Muster, Bildung und Gebrauch':'Muster, Bildung und Gebrauch abrufen',
              })}
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-white">
              {currentGrammar.title}{aid.seen && <AssistanceNotice/>}
            </h2>
            {!revealed&&<p className="text-sm text-stone-600 dark:text-slate-300">
              {t3(lang, {
                en: 'Before revealing, mentally recall the Japanese structure, attachment rule, and an example sentence.',
                ko: '정답을 확인하기 전에 일본어 문형, 접속 규칙, 그리고 예문 한 문장을 머릿속으로 떠올려 보세요.',
                de: 'Rufe dir vor dem Aufdecken die japanische Struktur, die Bildungsregel und einen Beispielsatz im Kopf ab.',
              })}
            </p>}
          </div>

          {!revealed || draftCard!==currentGrammarId ? (
            <div className="pt-2 space-y-3">
              <label className="block text-xs font-semibold text-[var(--muted)]">{t3(lang,'Optional recall: write the pattern or your own example before revealing','선택: 정답을 보기 전에 문형이나 자신의 예문을 입력하세요','Optional: Notiere vor dem Aufdecken das Muster oder ein eigenes Beispiel')}
                <textarea value={draftCard===currentGrammarId?grammarDraft:''} onChange={e=>setGrammarDraft(e.target.value.slice(0,2000))} rows={3} className="mt-1 w-full rounded-xl p-3 border border-[var(--stroke)] bg-[var(--paper)] text-[var(--ink)]" lang="ja" />
              </label>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="r138-reveal inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-sm font-semibold hover:bg-stone-800 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>
                  {t3(lang, {
                    en: 'Reveal Pattern & Examples',
                    ko: '문형 및 예문 보기',
                    de: 'Muster & Beispiele zeigen',
                  })}
                </span>
              </button>
            </div>
          ) : (
            <div className="r138-feedback space-y-4">
              <SessionAnchor stageKey={currentGrammar.id}/>
              {grammarDraft.trim()&&<div className="rounded-xl border border-[var(--stroke)] p-3 space-y-1"><div className="text-xs text-[var(--muted)] font-semibold">{t3(lang,'Your recall (self-check, not automatically graded)','나의 답안 (자동 채점이 아닌 자기 평가)','Dein Abruf (Selbstprüfung, keine automatische Bewertung)')}</div><p className="whitespace-pre-wrap break-words" lang="ja">{grammarDraft}</p></div>}
              <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-800 space-y-2">
                <div className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                  {currentGrammar.patternFormula}
                </div>
                <div className="text-xs text-stone-600 dark:text-slate-300">
                  <strong>{t3(lang, { en: 'Formation:', ko: '접속 규칙:', de: 'Bildung:' })}</strong>{' '}
                  {currentGrammar.formationRule}
                </div>
                <p className="text-sm text-stone-700 dark:text-slate-200 leading-relaxed">
                  {currentGrammar.coreExplanation}
                </p>
                <p className="text-sm text-[var(--muted)]">{currentGrammar.keyTip}</p>
                {currentGrammar.examples.slice(0,3).map((example,i)=>(
                  <div key={i} className="pt-2 mt-2 border-t border-[#DFD6C7] dark:border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-jp text-base font-medium text-stone-900 dark:text-white">
                        {example.japanese}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-slate-400">
                        {getSentenceTranslation(example, lang)}
                      </div>
                      {comparisonLang && (
                        <div className="text-[11px] text-stone-400 dark:text-slate-500 mt-0.5">
                          {getSentenceTranslation(example, comparisonLang)}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakJapaneseSentence(
                          example.japanese,
                          appState.settings.audioSpeed,
                          undefined,
                          undefined,
                          undefined,
                          appState.settings.preferredVoiceURI
                        )
                      }
                      aria-label={t3(lang, {
                        en: 'Play example audio',
                        ko: '예문 발음 듣기',
                        de: 'Beispiel-Audio abspielen',
                      })}
                      className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Honest FSRS-4.5 Rating Controls (Spec §64) */}
              <div className="space-y-2">
                {error&&<p role="alert" className="text-sm text-red-600">{t3(lang,'Review could not be saved. Please retry.','복습을 저장하지 못했습니다. 다시 시도하세요.','Wiederholung konnte nicht gespeichert werden. Erneut versuchen.')}</p>}
                <div className="text-[11px] text-stone-500 dark:text-slate-400">
                  {lang === 'ko' ? (
                    <>
                      FSRS-4.5 평가 원칙: 기억하지 못했으면 <strong>다시</strong>, 힘겹게라도 맞혔을 때만{' '}
                      <strong>어려움</strong>을 선택하세요.
                    </>
                  ) : lang === 'de' ? (
                    <>
                      FSRS-4.5-Bewertungsregel: Wähle <strong>Nochmal</strong> bei misslungenem Abruf; wähle{' '}
                      <strong>Schwer</strong> nur, wenn du dich mit Mühe korrekt erinnert hast.
                    </>
                  ) : (
                    <>
                      FSRS-4.5 rating rule: Choose <strong>Again</strong> for failed recall; choose{' '}
                      <strong>Hard</strong> only if you recalled successfully with effort.
                    </>
                  )}
                </div>
                <div className="r138-ratings grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(
                    [
                      {
                        grade: 'again' as ReviewGrade,
                        label: t3(lang, { en: 'Again · 再', ko: '다시 · 再', de: 'Nochmal · 再' }),
                        desc: t3(lang, { en: 'Failed recall', ko: '기억 실패', de: 'Abruf fehlgeschlagen' }),
                        cls: 'border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40',
                      },
                      {
                        grade: 'hard' as ReviewGrade,
                        label: t3(lang, { en: 'Hard · 難', ko: '어려움 · 難', de: 'Schwer · 難' }),
                        desc: t3(lang, { en: 'Recalled with effort', ko: '어렵게 떠올림', de: 'Mit Mühe erinnert' }),
                        cls: 'border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40',
                      },
                      {
                        grade: 'good' as ReviewGrade,
                        label: t3(lang, { en: 'Good · 良', ko: '좋음 · 良', de: 'Gut · 良' }),
                        desc: t3(lang, { en: 'Normal recall', ko: '자연스럽게 기억', de: 'Sicher erinnert' }),
                        cls: 'border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40',
                      },
                      {
                        grade: 'easy' as ReviewGrade,
                        label: t3(lang, { en: 'Easy · 優', ko: '쉬움 · 優', de: 'Leicht · 優' }),
                        desc: t3(lang, { en: 'Effortless recall', ko: '즉시 완벽히 기억', de: 'Mühelos erinnert' }),
                        cls: 'border-sky-300 dark:border-sky-800 text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/40',
                      },
                    ]
                  ).filter(btn=>!aid.seen||btn.grade==='again').map((btn) => (
                    <button
                      key={btn.grade}
                      data-review-rating={btn.grade}
                      type="button"
                      onClick={() => handleCommitGrammarGrade(btn.grade)}
                      className={`p-3 rounded-xl border bg-white dark:bg-slate-900 text-left transition-colors cursor-pointer ${btn.cls}`}
                    >
                      <div className="text-xs font-bold">{btn.label}</div>
                      <div className="text-[11px] opacity-80">{btn.desc}</div>
                      <div className="mt-1 font-mono-tabular text-[11px] font-semibold">
                        {t3(lang, {
                          en: `Next: ${fsrsPreview[btn.grade]}`,
                          ko: `다음: ${fsrsPreview[btn.grade]}`,
                          de: `Nächste: ${fsrsPreview[btn.grade]}`,
                        })}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {grammarSessionActive && !currentGrammar && (
        <section className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <div className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                {t3(lang, {
                  en: 'Grammar FSRS-4.5 queue finished!',
                  ko: '문법 FSRS-4.5 복습 대기열을 완료했습니다!',
                  de: 'FSRS-4.5 Grammatik-Warteschlange abgeschlossen!',
                })}
              </div>
              <div className="text-xs text-emerald-800 dark:text-emerald-300">
                {t3(lang, {
                  en: `${gradedCount} rated · ${skippedCount} skipped. Unrated items retain their existing schedule.`,
                  ko: `${gradedCount}개 평가 · ${skippedCount}개 건너뜀. 미평가 항목은 기존 일정을 유지합니다.`,
                  de: `${gradedCount} bewertet · ${skippedCount} übersprungen. Nicht bewertete Karten behalten ihren Zeitplan.`,
                })}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setGrammarSessionActive(false)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 cursor-pointer"
          >
            {ui.common.done}
          </button>
        </section>
      )}

      {!grammarSessionActive&&<>
      {/* Clear State */}
      {totalDue === 0 && !grammarSessionActive && (
        <section className="p-8 rounded-2xl bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 text-center space-y-3">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
            {ui.reviewHub.noDueTitle}
          </h2>
          <p className="text-sm text-stone-600 dark:text-slate-400 max-w-lg mx-auto">
            {ui.reviewHub.noDueBody}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                onStartStudy({
                  mode: 'learn_new',
                  level:
                    appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel,
                })
              }
              className="px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B13524] text-white text-xs font-semibold cursor-pointer"
            >
              {t3(lang, {
                en: `Study New Sentences (${appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel})`,
                ko: `새 문장 학습하기 (${appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel})`,
                de: `Neue Sätze lernen (${appState.settings.academyFocus?.sentenceCourse || appState.settings.selectedLevel})`,
              })}
            </button>
            <button
              type="button"
              onClick={() => onOpenUnitGrammar('a11-u01')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-stone-800 dark:text-slate-200 hover:bg-[#F3ECE0] cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {t3(lang, {
                  en: 'Activate Grammar Targets',
                  ko: '문법 복습 항목 활성화하기',
                  de: 'Grammatikziele aktivieren',
                })}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* 7-Day Review Forecast (SM-2 Sentences + FSRS-4.5 Grammar) */}
      {(() => {
        const days: Array<{ date: string; label: string; sentenceDue: number; grammarDue: number }> = [];
        const base = new Date(`${todayStr}T12:00:00`);
        for (let offset = 0; offset < 7; offset++) {
          const d = new Date(base);
          d.setDate(base.getDate() + offset);
          const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const sentenceDue = Object.values(appState.records).filter((r) => {
            if (r.suspended) return false;
            return offset === 0 ? r.dueDate <= iso : r.dueDate === iso;
          }).length;
          const grammarDue = Object.values(appState.grammarRecords || {}).filter((r) => {
            if (r.suspended) return false;
            return offset === 0 ? r.dueDate <= iso : r.dueDate === iso;
          }).length;
          days.push({
            date: iso,
            label:
              offset === 0
                ? t3(lang, { en: 'Today', ko: '오늘', de: 'Heute' })
                : lang === 'de'
                  ? `${d.getDate()}.${d.getMonth() + 1}.`
                  : `${d.getMonth() + 1}/${d.getDate()}`,
            sentenceDue,
            grammarDue,
          });
        }
        const maxCount = Math.max(1, ...days.map((d) => d.sentenceDue + d.grammarDue));

        return (
          <section
            data-testid="review-forecast-section"
            className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-3"
          >
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <Calendar className="w-4 h-4 shrink-0 text-[#C83E2B] dark:text-rose-400" />
                <h2 className="min-w-0 break-words font-display text-base font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: '7-Day Review Forecast',
                    ko: '7일 복습 예정 분포',
                    de: '7-Tage-Wiederholungsprognose',
                  })}
                </h2>
              </div>
              <span className="min-w-0 max-w-full whitespace-normal break-words text-xs font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: 'Vermilion: SM-2 · Indigo: FSRS',
                  ko: '주홍: 문장 SM-2 · 남색: 문법 FSRS',
                  de: 'Zinnober: Satz-SM-2 · Indigo: Grammatik-FSRS',
                })}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end pt-2">
              {days.map((day) => {
                const total = day.sentenceDue + day.grammarDue;
                const sPct = Math.round((day.sentenceDue / maxCount) * 100);
                const gPct = Math.round((day.grammarDue / maxCount) * 100);
                return (
                  <div key={day.date} className="flex flex-col items-center gap-1.5">
                    <span className="text-[11px] font-mono-tabular font-semibold text-stone-700 dark:text-slate-300">
                      {total}
                    </span>
                    <div className="w-full h-16 rounded-lg bg-[#EFE9DC] dark:bg-slate-800 flex flex-col justify-end overflow-hidden p-0.5 gap-0.5">
                      {day.grammarDue > 0 && (
                        <div
                          style={{ height: `${Math.max(12, gPct)}%` }}
                          className="w-full rounded-sm bg-indigo-500"
                        />
                      )}
                      {day.sentenceDue > 0 && (
                        <div
                          style={{ height: `${Math.max(12, sPct)}%` }}
                          className="w-full rounded-sm bg-[#C83E2B]"
                        />
                      )}
                    </div>
                    <span className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* Smart Weakness Clinic Remediation Drills */}
      <WeaknessClinicPanel
        appState={appState}
        onRecordPracticeActivity={onRecordPracticeActivity}
        onResolveMistake={onResolveMistake}
        onGradeCard={onGradeCard}
        onOpenUnitGrammar={onOpenUnitGrammar}
      />

      {/* Primary Mistake History & Remediation Workspace (Moved into Review per Bunshō 3.0 §28) */}
      {(() => {
        const allMistakes = appState.mistakes || [];
        const q = mistakeSearch.trim().toLowerCase();
        const visibleMistakes = allMistakes.filter((m) => {
          if (!showResolvedMistakes && (m.resolved || m.dismissed)) return false;
          if (mistakeAcademyFilter !== 'ALL' && m.academy !== mistakeAcademyFilter) return false;
          if (q) {
            return (
              m.prompt.toLowerCase().includes(q) ||
              m.userAnswer.toLowerCase().includes(q) ||
              m.expectedAnswer.toLowerCase().includes(q) ||
              m.explanation.toLowerCase().includes(q) ||
              m.level.toLowerCase().includes(q) ||
              m.sourceId.toLowerCase().includes(q)
            );
          }
          return true;
        });
        const shownMistakes = visibleMistakes.slice(0, mistakeVisibleLimit);

        return (
          <section
            data-testid="review-mistakes-section"
            className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#ECE4D4] dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t3(lang, {
                    en: `Mistake History & Remediation (${openMistakesCount} open)`,
                    ko: `오답 이력 및 집중 교정 (${openMistakesCount}개 미해결)`,
                    de: `Fehlerverlauf & Korrektur (${openMistakesCount} offen)`,
                  })}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {t3(lang, {
                    en: 'Search, filter, and browse your full mistake log from drills, conjugation, grammar, and reading quizzes.',
                    ko: '능동 연습, 조사·어순, 동사 활용, 독해 퀴즈에서 기록된 모든 오답을 검색·필터링하고 해당 영역으로 이동해 교정하세요.',
                    de: 'Durchsuche und filtere alle erfassten Fehler aus Übungen, Konjugation, Grammatik und Lesequizzen und korrigiere sie gezielt.',
                  })}
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showResolvedMistakes}
                  onChange={(e) => {
                    setShowResolvedMistakes(e.target.checked);
                    setMistakeVisibleLimit(20);
                  }}
                  className="rounded border-stone-300 text-[#C83E2B] focus:ring-rose-500"
                />
                <span>
                  {t3(lang, {
                    en: `Include resolved & archived (${allMistakes.length})`,
                    ko: `해결·보관 항목 포함 (${allMistakes.length})`,
                    de: `Gelöste & archivierte einschließen (${allMistakes.length})`,
                  })}
                </span>
              </label>
            </div>

            {/* Search & Academy Filters */}
            {allMistakes.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'ALL' as const, en: 'All', ko: '전체', de: 'Alle' },
                      { id: 'sentence' as const, en: 'Sentence', ko: '문장', de: 'Satz' },
                      { id: 'grammar' as const, en: 'Grammar', ko: '문법', de: 'Grammatik' },
                      { id: 'conjugation' as const, en: 'Conjugation', ko: '활용', de: 'Konjugation' },
                      { id: 'reading' as const, en: 'Reading', ko: '독해', de: 'Lesen' },
                    ] as const
                  ).map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => {
                        setMistakeAcademyFilter(chip.id);
                        setMistakeVisibleLimit(20);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        mistakeAcademyFilter === chip.id
                          ? 'bg-[#C83E2B] text-white'
                          : 'bg-[#F6F1E6] dark:bg-slate-800 text-stone-700 dark:text-slate-300'
                      }`}
                    >
                      {t3(lang, { en: chip.en, ko: chip.ko, de: chip.de })}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    data-testid="mistake-search-input"
                    value={mistakeSearch}
                    onChange={(e) => {
                      setMistakeSearch(e.target.value);
                      setMistakeVisibleLimit(20);
                    }}
                    placeholder={t3(lang, {
                      en: 'Search mistakes...',
                      ko: '오답 검색...',
                      de: 'Fehler durchsuchen...',
                    })}
                    className="px-3 py-1.5 rounded-lg border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-stone-900 dark:text-white w-full sm:w-52"
                  />
                  <span
                    data-testid="mistake-count-label"
                    className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400 whitespace-nowrap"
                  >
                    {shownMistakes.length} / {visibleMistakes.length}
                  </span>
                </div>
              </div>
            )}

            {visibleMistakes.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 text-center text-xs text-stone-600 dark:text-slate-400 space-y-2">
                <div>
                  {allMistakes.length === 0
                    ? t3(lang, {
                        en: 'No open mistakes right now. Missed drill, grammar, and reading items are logged here automatically.',
                        ko: '현재 기록된 미해결 오답이 없습니다. 연습 중 틀린 문항은 해설과 함께 이곳에 모입니다.',
                        de: 'Derzeit gibt es keine offenen Fehler. Falsch beantwortete Übungs-, Grammatik- und Lesefragen werden hier automatisch gesammelt.',
                      })
                    : q || mistakeAcademyFilter !== 'ALL'
                      ? t3(lang, {
                          en: 'No mistakes match the current search or academy filter.',
                          ko: '현재 검색/필터 조건과 일치하는 오답이 없습니다.',
                          de: 'Keine Fehler entsprechen der aktuellen Suche oder dem Bereichsfilter.',
                        })
                      : t3(lang, {
                          en: 'All logged mistakes are resolved or archived.',
                          ko: '기록된 오답을 모두 해결했습니다.',
                          de: 'Alle erfassten Fehler wurden gelöst oder archiviert.',
                        })}
                </div>
                {(q || mistakeAcademyFilter !== 'ALL') && (
                  <button
                    type="button"
                    onClick={() => {
                      setMistakeSearch('');
                      setMistakeAcademyFilter('ALL');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#C83E2B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t3(lang, { en: 'Reset Filters', ko: '필터 초기화', de: 'Filter zurücksetzen' })}
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {shownMistakes.map((entry) => (
                  <article
                    key={entry.id}
                    data-mistake-row={entry.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                      entry.resolved
                        ? 'bg-stone-50/70 dark:bg-slate-900/50 border-stone-200 dark:border-slate-800 opacity-75'
                        : 'bg-white dark:bg-slate-900 border-amber-300/80 dark:border-amber-900/60'
                    }`}
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                        <span className="uppercase font-bold text-[#C83E2B] dark:text-rose-400">
                          {localizeMistakeAcademy(entry.academy)}
                        </span>
                        <span>·</span>
                        <span>{entry.level}</span>
                        <span>·</span>
                        <span>{entry.timestamp.slice(0, 10)}</span>
                        {entry.resolved && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            · {t3(lang, { en: 'Resolved ✓', ko: '해결됨 ✓', de: 'Gelöst ✓' })}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold font-jp text-stone-900 dark:text-white">
                        {entry.prompt}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="text-rose-700 dark:text-rose-400">
                          {t3(lang, { en: 'Yours: ', ko: '내 답안: ', de: 'Deine Antwort: ' })}
                          <strong className="font-jp">{entry.userAnswer}</strong>
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {t3(lang, { en: 'Expected: ', ko: '기준 답안: ', de: 'Erwartet: ' })}
                          <strong className="font-jp">{entry.expectedAnswer}</strong>
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-slate-300">
                        {entry.explanation}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {!entry.resolved && onResolveMistake && (
                        <button
                          type="button"
                          onClick={() => onResolveMistake(entry.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t3(lang, { en: 'Resolve', ko: '해결 표시', de: 'Als gelöst markieren' })}</span>
                        </button>
                      )}
                      {onDismissMistake && (
                        <button
                          type="button"
                          onClick={() => onDismissMistake(entry.id)}
                          className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                        >
                          {entry.dismissed
                            ? t3(lang, { en: 'Restore', ko: '복원', de: 'Wiederherstellen' })
                            : t3(lang, { en: 'Archive', ko: '보관', de: 'Archivieren' })}
                        </button>
                      )}
                      {entry.academy === 'sentence' && SENTENCES_BY_ID[entry.sourceId] && (
                        <button
                          type="button"
                          onClick={() => {
                            const target = SENTENCES_BY_ID[entry.sourceId];
                            if (target) {
                              onStartStudy({ mode: 'free_practice', customSet: [target] });
                            }
                          }}
                          className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                        >
                          {t3(lang, { en: 'Practice Card', ko: '카드 연습', de: 'Karte üben' })}
                        </button>
                      )}
                      {entry.academy === 'reading' && onOpenReadingAcademy && (
                        <button
                          type="button"
                          onClick={() => onOpenReadingAcademy(entry.sourceId)}
                          className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                        >
                          {t3(lang, { en: 'Open Text', ko: '지문 열기', de: 'Text öffnen' })}
                        </button>
                      )}
                      {entry.academy === 'grammar' && (
                        <button
                          type="button"
                          onClick={() => {
                            if (entry.sourceId.includes('-u') || grammarById.has(entry.sourceId)) {
                              onOpenUnitGrammar(entry.sourceId);
                            } else if (onOpenPracticeTool) {
                              onOpenPracticeTool('grammar', entry.level);
                            } else {
                              onOpenUnitGrammar('a11-u01');
                            }
                          }}
                          className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                        >
                          {t3(lang, { en: 'Practice Grammar', ko: '문법 연습 열기', de: 'Grammatik üben' })}
                        </button>
                      )}
                      {entry.academy === 'conjugation' && onOpenPracticeTool && (
                        <button
                          type="button"
                          onClick={() => onOpenPracticeTool('grammar', entry.level)}
                          className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                        >
                          {t3(lang, { en: 'Practice Conjugation', ko: '활용 도장 열기', de: 'Konjugation üben' })}
                        </button>
                      )}
                    </div>
                  </article>
                ))}

                {visibleMistakes.length > mistakeVisibleLimit && (
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      data-testid="mistakes-load-more-btn"
                      onClick={() => setMistakeVisibleLimit((lim) => lim + 20)}
                      className="px-4 py-2 rounded-xl bg-[#EFE9DC] dark:bg-slate-800 text-stone-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, {
                        en: `Load More (+20) · ${visibleMistakes.length - mistakeVisibleLimit} remaining`,
                        ko: `더 보기 (+20) · 남은 항목 ${visibleMistakes.length - mistakeVisibleLimit}개`,
                        de: `Mehr laden (+20) · ${visibleMistakes.length - mistakeVisibleLimit} verbleibend`,
                      })}
                    </button>
                    <button
                      type="button"
                      data-testid="mistakes-show-all-btn"
                      onClick={() => setMistakeVisibleLimit(visibleMistakes.length)}
                      className="px-3.5 py-2 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                    >
                      {t3(lang, {
                        en: `Show All (${visibleMistakes.length})`,
                        ko: `전체 보기 (${visibleMistakes.length})`,
                        de: `Alle anzeigen (${visibleMistakes.length})`,
                      })}
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })()}

      {/* Suspended Targets Management Drawer */}
      {showManageSuspended && (
        <section className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 space-y-4">
          <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
            {t3(lang, {
              en: 'Suspended Review Targets (History Preserved)',
              ko: '보류된 복습 항목 (기록 보존)',
              de: 'Pausierte Wiederholungsziele (Verlauf bleibt erhalten)',
            })}
          </h3>
          {suspendedSentences.length === 0 && suspendedGrammar.length === 0 ? (
            <p className="text-xs text-stone-500 dark:text-slate-400">
              {t3(lang, {
                en: 'No suspended sentences or grammar targets. Suspending pauses scheduling without erasing review history.',
                ko: '보류된 문장이나 문법 항목이 없습니다. 항목을 보류해도 복습 기록은 삭제되지 않고 일정만 일시 정지됩니다.',
                de: 'Keine pausierten Sätze oder Grammatikziele. Durch Pausieren wird die Planung angehalten, ohne den Lernverlauf zu löschen.',
              })}
            </p>
          ) : (
            <div className="space-y-2">
              {suspendedSentences.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono-tabular text-stone-500">
                      {t3(lang, {
                        en: `Sentence · ${s.level}`,
                        ko: `문장 · ${s.level}`,
                        de: `Satz · ${s.level}`,
                      })}
                    </div>
                    <div className="font-jp text-sm font-semibold text-stone-900 dark:text-white truncate">
                      {s.japanese}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={suspendDisabled}
                    onClick={() => !suspendDisabled && onToggleSuspendSentence(s.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 ${
                      suspendDisabled
                        ? 'text-stone-400 dark:text-slate-600 cursor-not-allowed opacity-60'
                        : 'text-stone-800 dark:text-slate-200 cursor-pointer'
                    }`}
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>{ui.common.resume}</span>
                  </button>
                </div>
              ))}
              {suspendedGrammar.map((g) => {
                const locG = localizeGrammarLesson(g!, lang);
                return (
                  <div
                    key={g!.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400">
                        {t3(lang, {
                          en: `Grammar FSRS · ${g!.level}`,
                          ko: `문법 FSRS · ${g!.level}`,
                          de: `Grammatik FSRS · ${g!.level}`,
                        })}
                      </div>
                      <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                        {locG.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={suspendDisabled}
                      onClick={() => !suspendDisabled && onToggleSuspendGrammar(g!.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 ${
                        suspendDisabled
                          ? 'text-stone-400 dark:text-slate-600 cursor-not-allowed opacity-60'
                          : 'text-stone-800 dark:text-slate-200 cursor-pointer'
                      }`}
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>{ui.common.resume}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
      </>}
    </div>
  );
};
