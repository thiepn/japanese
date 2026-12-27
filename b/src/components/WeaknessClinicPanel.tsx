import {matchesClinicScope} from '../utils/weaknessScope';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { getSentenceTranslation } from '../data/sentences';
import { MistakeCategory, PersistedAppState, PracticeActivityRecord, ReviewGrade } from '../types/curriculum';
import { useLocale, useLocalePack } from '../contexts/LocaleContext';
import { speakJapaneseSentence } from '../utils/audio';
import { isSafeToSubmitOnEnter } from '../utils/evaluation';
import { t3 } from '../utils/i18n';
import { createAttemptSeed } from '../utils/optionPermutation';
import { buildStableAttemptId } from '../utils/interactionSafety';
import { getLocalDateString } from '../utils/srs';
import {
  ClinicDrillItem,
  ClinicEvaluationResult,
  buildWeaknessClinicSummary,
  evaluateClinicAttempt,
  localizeClinicCategory,
} from '../utils/weaknessClinic';
import { JapaneseInput } from './JapaneseInput';

interface WeaknessClinicPanelProps {
  appState: PersistedAppState;
  onResolveMistake?: (mistakeId: string) => void;
  onRecordPracticeActivity?: (record:PracticeActivityRecord)=>void;
  onGradeCard?: (sentenceId: string, grade: ReviewGrade, isNewCard: boolean, eventId?: string) => void;
  onOpenUnitGrammar?: (unitId: string) => void;
}

export const WeaknessClinicPanel: React.FC<WeaknessClinicPanelProps> = ({
  appState,
  onResolveMistake,
  onRecordPracticeActivity,
  onGradeCard,
}) => {
  const { lang, packRevision } = useLocale();
  useLocalePack('sentences');
  const todayStr = getLocalDateString();
  const focused = typeof window!=='undefined'&&new URLSearchParams(location.search).get('rescue')==='1';
  const [clinicSeed,setClinicSeed]=useState(()=>createAttemptSeed('clinic'));
  const checkedAttempts=useRef(new Set<string>());
  const [previousSeen,setPreviousSeen]=useState(false);
  useEffect(()=>{if(focused)requestAnimationFrame(()=>document.querySelector('[data-testid="weakness-clinic-panel"]')?.scrollIntoView({block:'start'}));},[focused]);

  const [scope]=useState(()=>{const p=new URLSearchParams(location.search);return {academy:p.get('mistakeAcademy'),level:p.get('mistakeLevel'),category:p.get('mistakeCategory')}});
  const scoped=focused&&Boolean(scope.academy||scope.level||scope.category);
  const summary = useMemo(()=>{
    const base=buildWeaknessClinicSummary(appState,todayStr,lang);
    if(!scoped)return base;
    const items=base.items.filter(item=>item.kind==='mistake'&&matchesClinicScope(item.mistake,scope));
    const byCategory=Object.fromEntries(Object.entries(base.byCategory).map(([cat,list])=>[cat,list.filter(item=>items.includes(item))])) as typeof base.byCategory;
    const categoriesWithCounts=base.categoriesWithCounts.map(cat=>({...cat,total:byCategory[cat.category].length,mistakeCount:byCategory[cat.category].length,leechCount:0})).filter(cat=>cat.total>0);
    return {items,byCategory,categoriesWithCounts,totalOpenMistakes:items.length,totalLeeches:0,totalItems:items.length};
  },[appState,todayStr,lang,packRevision,scoped,scope]);


  // Active inline drill state
  const [activeCategory, setActiveCategory] = useState<MistakeCategory | 'ALL' | null>(null);
  const [drillQueue, setDrillQueue] = useState<ClinicDrillItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [requeuedIds, setRequeuedIds] = useState<Set<string>>(new Set());

  // Per-card interactive state
  const [inputValue, setInputValue] = useState<string>('');
  const [showPreviousMistake, setShowPreviousMistake] = useState<boolean>(false);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [evalResult, setEvalResult] = useState<ClinicEvaluationResult | null>(null);
  const [autoResolvedCurrent, setAutoResolvedCurrent] = useState<boolean>(false);

  // Session completion stats
  const [sessionStats, setSessionStats] = useState<{
    drilled: number;
    mistakesResolved: number;
    leechesReinforced: number;
    passedClean: number;
  }>({ drilled: 0, mistakesResolved: 0, leechesReinforced: 0, passedClean: 0 });
  const [sessionFinished, setSessionFinished] = useState<boolean>(false);

  const focusedCount=new Set(summary.items.filter(x=>x.kind==='mistake').map(x=>x.kind==='mistake'?[x.mistake.academy,x.mistake.sourceId,x.prompt,x.expectedAnswer].join('|'):x.id)).size;
  const resetCardState = () => {
    setInputValue('');
    setShowPreviousMistake(false);
    setPreviousSeen(false);
    setHintLevel(0);
    setEvalResult(null);
    setAutoResolvedCurrent(false);
  };

  const startClinic = (category: MistakeCategory | 'ALL') => {
    const pool=category === 'ALL'?summary.items:(summary.byCategory[category]||[]);
    const unique=new Map<string,ClinicDrillItem>();
    for(const item of pool){
      if(focused&&item.kind!=='mistake')continue;
      const key=item.kind==='mistake'?[item.mistake.academy,item.mistake.sourceId,item.prompt,item.expectedAnswer].join('|'):item.id;
      if(!unique.has(key))unique.set(key,item);
    }
    const items=[...unique.values()].slice(0,focused?8:15);
    if (items.length === 0) return;
    setClinicSeed(createAttemptSeed('clinic'));checkedAttempts.current.clear();
    setActiveCategory(category);
    setDrillQueue(items);
    setCurrentIndex(0);
    setRequeuedIds(new Set());
    setSessionStats({ drilled: 0, mistakesResolved: 0, leechesReinforced: 0, passedClean: 0 });
    setSessionFinished(false);
    resetCardState();
  };

  const exitClinic = () => {
    setActiveCategory(null);
    setDrillQueue([]);
    setCurrentIndex(0);
    setSessionFinished(false);
    resetCardState();
  };

  const currentItem: ClinicDrillItem | undefined = drillQueue[currentIndex];

  const handlePlayExpected = (text: string) => {
    speakJapaneseSentence(
      text,
      appState.settings.audioSpeed,
      undefined,
      undefined,
      undefined,
      appState.settings.preferredVoiceURI
    );
  };

  const commitPassForItem = (item: ClinicDrillItem, unassisted: boolean) => {
    let resolvedNow = false;
    let leechNow = false;

    if (item.kind === 'mistake' && unassisted && onResolveMistake) {
      onResolveMistake(item.mistake.id);
      resolvedNow = true;
    } else if (item.kind === 'leech' && unassisted && onGradeCard) {
      const rec = appState.records[item.sentence.id];
      const eventId = buildStableAttemptId(
        'clinic-leech',
        todayStr,
        item.sentence.id,
        (rec?.totalReviews ?? 0) + 1
      );
      if(!focused)onGradeCard(item.sentence.id, 'good', false, eventId);
      leechNow = true;
    }

    setAutoResolvedCurrent(resolvedNow || leechNow);
    setSessionStats((prev) => ({
      drilled: prev.drilled + 1,
      mistakesResolved: prev.mistakesResolved + (resolvedNow ? 1 : 0),
      leechesReinforced: prev.leechesReinforced + (leechNow ? 1 : 0),
      passedClean: prev.passedClean + (unassisted ? 1 : 0),
    }));
  };

  const handleCheckAnswer = () => {
    if (!currentItem || evalResult) return;
    if (!inputValue.trim()) return;

    const attemptId=buildStableAttemptId('clinic-recovery',clinicSeed,currentItem.id,currentIndex+1);
    if(checkedAttempts.current.has(attemptId))return;
    checkedAttempts.current.add(attemptId);
    const result = evaluateClinicAttempt(currentItem, inputValue, lang);
    setEvalResult(result);

    const unassisted = hintLevel === 0 && !previousSeen && !requeuedIds.has(currentItem.id);
    if(currentItem.kind==='mistake')onRecordPracticeActivity?.({id:attemptId,format:'mistake_recovery',itemId:currentItem.mistake.id,level:currentItem.level,completedAt:new Date().toISOString(),outcomes:{[result.outcome]:1},assistedCount:unassisted?0:1,totalItems:1});
    if (result.passed) {
      commitPassForItem(currentItem, unassisted);
    } else {
      setSessionStats((prev) => ({
        ...prev,
        drilled: prev.drilled + 1,
      }));
      // Re-queue missed item once at the end of the mini-drill for immediate reinforcement
      if (!requeuedIds.has(currentItem.id)) {
        setRequeuedIds((prev) => {
          const next = new Set(prev);
          next.add(currentItem.id);
          return next;
        });
        setDrillQueue((prev) => [...prev, currentItem]);
      }
    }
  };

  const handleSelfConfirmCorrect = () => {
    if (!currentItem || !evalResult || evalResult.outcome !== 'unrecognized') return;
    // The model was already shown; this is a personal comparison, not independent evidence.
    // Keep the item unresolved for a future independent attempt and leave schedules unchanged.
    handleAdvance();
  };

  const handleAdvance = () => {
    if (currentIndex + 1 >= drillQueue.length) {
      setSessionFinished(true);
      resetCardState();
    } else {
      setCurrentIndex((i) => i + 1);
      resetCardState();
    }
  };

  const handleManualResolveAfterHint = () => {
    if (!currentItem || currentItem.kind !== 'mistake' || !onResolveMistake) return;
    onResolveMistake(currentItem.mistake.id);
    setAutoResolvedCurrent(true);
    setSessionStats((prev) => ({
      ...prev,
      mistakesResolved: prev.mistakesResolved + 1,
    }));
  };

  if (summary.totalItems === 0 && !activeCategory) {
    return (
      <section
        data-testid="weakness-clinic-panel"
        className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 sm:p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-white">
              {t3(lang, {
                en: scoped?'No matching open mistakes':'Smart Weakness Clinic — All Clear',
                ko: scoped?'해당 미해결 오답 없음':'스마트 취약점 클리닉 — 모두 교정됨',
                de: scoped?'Keine passenden offenen Fehler':'Smarte Schwächen-Klinik — Alles behoben',
              })}
            </h2>
            {!scoped&&<p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
              {t3(lang, {
                en: 'No open mistakes or leech cards right now. Missed drill answers and high-lapse cards will automatically group here by error type for targeted remediation.',
                ko: '현재 미해결 오답이나 반복 취약 문장이 없습니다. 연습 중 틀린 문제나 반복 실패 카드는 오류 유형별로 자동 분류되어 집중 교정할 수 있습니다.',
                de: 'Derzeit keine offenen Fehler oder Problemkarten. Verfehlte Übungen und häufig vergessene Karten werden hier automatisch nach Fehlerart gruppiert.',
              })}
            </p>}
            {scoped&&<button type="button" className="r74-return mt-2" onClick={()=>window.japaneseNavigate('/?module=bunshou&section=review&rescue=1')}>{t3(lang,'View all open mistakes','전체 미해결 오답 보기','Alle offenen Fehler ansehen')}</button>}
          </div>
        </div>
      </section>
    );
  }

  // Session Finished Summary
  if (activeCategory && sessionFinished) {
    return (
      <section
        data-testid="weakness-clinic-summary"
        className="bg-[#FCFBF7] dark:bg-[#141923] border border-emerald-300 dark:border-emerald-800 rounded-2xl p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                {t3(lang, {
                  en: 'Weakness Clinic Complete',
                  ko: '취약점 집중 교정 완료',
                  de: 'Schwächen-Klinik abgeschlossen',
                })}
              </h2>
              <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                {t3(lang, {
                  en: 'Unassisted passes automatically resolved matching mistakes and reinforced leech schedules.',
                  ko: '힌트 없이 정확히 맞힌 오답은 자동 해결 처리되었고, 취약 문장의 복습 간격이 갱신되었습니다.',
                  de: 'Ohne Hilfe bestandene Aufgaben wurden automatisch als gelöst markiert und Problemkarten neu geplant.',
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={exitClinic}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer"
            aria-label={t3(lang, { en: 'Close clinic', ko: '클리닉 닫기', de: 'Klinik schließen' })}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
            <div className="text-[11px] text-stone-500 dark:text-slate-400">
              {t3(lang, { en: 'Attempts Drilled', ko: '교정 시도', de: 'Geübte Versuche' })}
            </div>
            <div className="mt-1 font-mono-tabular text-2xl font-bold text-stone-900 dark:text-white">
              {sessionStats.drilled}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
            <div className="text-[11px] text-stone-500 dark:text-slate-400">
              {t3(lang, { en: 'Mistakes Resolved', ko: '자동 해결 오답', de: 'Gelöste Fehler' })}
            </div>
            <div className="mt-1 font-mono-tabular text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {sessionStats.mistakesResolved}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
            <div className="text-[11px] text-stone-500 dark:text-slate-400">
              {t3(lang, { en: 'Leeches Reinforced', ko: '보강된 취약 문장', de: 'Gefestigte Karten' })}
            </div>
            <div className="mt-1 font-mono-tabular text-2xl font-bold text-stone-900 dark:text-white">
              {sessionStats.leechesReinforced}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={exitClinic}
            className="px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold cursor-pointer"
          >
            {t3(lang, { en: 'Back to Clinic Overview', ko: '클리닉 개요로 돌아가기', de: 'Zurück zur Übersicht' })}
          </button>
          {summary.totalItems > 0 && (
            <button
              type="button"
              onClick={() => startClinic('ALL')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DFD6C7] dark:border-slate-700 text-stone-800 dark:text-slate-200 text-xs font-semibold hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>
                {t3(lang, {
                  en: `Drill Remaining (${summary.totalItems})`,
                  ko: `남은 항목 계속 교정 (${summary.totalItems})`,
                  de: `Verbleibende üben (${summary.totalItems})`,
                })}
              </span>
            </button>
          )}
        </div>
      </section>
    );
  }

  // Active Interactive Remediation Drill
  if (activeCategory && currentItem) {
    const isRequeuedPass = requeuedIds.has(currentItem.id) && currentIndex > 0;
    const catLabel = localizeClinicCategory(currentItem.category, lang);

    return (
      <section
        data-testid="weakness-clinic-runner"
        className="bg-[#FCFBF7] dark:bg-[#141923] border-2 border-[#C83E2B]/40 dark:border-rose-700/50 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs"
      >
        {/* Top progress header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E7DEC8] dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-bold text-[#C83E2B] dark:text-rose-400">
              {t3(lang, { en: 'Smart Weakness Clinic', ko: '스마트 취약점 클리닉', de: 'Smarte Schwächen-Klinik' })}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-stone-700 dark:text-slate-200">{catLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-stone-500 dark:text-slate-400">
              {currentItem.level}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular font-semibold text-stone-700 dark:text-slate-300">
              {currentIndex + 1} / {drillQueue.length}
            </span>
            {isRequeuedPass && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-amber-700 dark:text-amber-400 font-semibold">
                  {t3(lang, { en: 'Reinforcement Retry', ko: '재도전 보강', de: 'Wiederholung' })}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={exitClinic}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 dark:text-slate-300 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{t3(lang, { en: 'Exit Clinic', ko: '종료', de: 'Beenden' })}</span>
          </button>
        </div>

        {/* Prompt */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            {currentItem.kind === 'mistake'
              ? t3(lang, {
                  en: 'Type the corrected Japanese answer cleanly to auto-resolve this mistake',
                  ko: '올바른 일본어 정답을 직접 입력해 이 오답을 자동 해결하세요',
                  de: 'Gib die korrigierte japanische Antwort ein, um diesen Fehler automatisch zu lösen',
                })
              : t3(lang, {
                  en: `Leech reinforcement (${currentItem.lapses} lapses) — produce the Japanese sentence`,
                  ko: `반복 취약 문장 (${currentItem.lapses}회 실수) — 일본어 문장을 직접 산출하세요`,
                  de: `Problemkarte (${currentItem.lapses} Rückfälle) — bilde den japanischen Satz`,
                })}
          </div>
          <div className="p-4 rounded-xl bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800">
            <div className="text-base sm:text-lg font-semibold text-stone-900 dark:text-white leading-relaxed">
              {currentItem.kind === 'leech'
                ? getSentenceTranslation(currentItem.sentence, lang)
                : currentItem.prompt}
            </div>
            {currentItem.kind === 'mistake' && currentItem.previousWrongAnswer && (
              <div className="mt-2.5 pt-2 border-t border-[#E2D9C5] dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {if(!showPreviousMistake)setPreviousSeen(true);setShowPreviousMistake(v=>!v);}}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400 hover:text-stone-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>
                    {showPreviousMistake
                      ? t3(lang, { en: 'Hide previous miss', ko: '이전 오답 숨기기', de: 'Vorherigen Fehler ausblenden' })
                      : t3(lang, { en: 'What tripped me up before?', ko: '이전에 무엇을 틀렸나요?', de: 'Was war mein vorheriger Fehler?' })}
                  </span>
                </button>
                {showPreviousMistake && (
                  <div className="mt-1.5 text-xs text-rose-700 dark:text-rose-400 font-jp">
                    {t3(lang, { en: 'Previous answer: ', ko: '이전 입력: ', de: 'Vorherige Antwort: ' })}
                    <span className="line-through">{currentItem.previousWrongAnswer}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Input & Hint Ladder */}
        <div className="space-y-3">
          <JapaneseInput
            value={inputValue}
            onValueChange={setInputValue}
            disabled={Boolean(evalResult)}
            autoFocus
            placeholder={t3(lang, {
              en: 'Type corrected Japanese (supports Romaji → Kana)...',
              ko: '정답 일본어를 입력하세요 (로마자→가나 변환 지원)...',
              de: 'Korrigiertes Japanisch eingeben (Romaji → Kana unterstützt)...',
            })}
            onKeyDown={(e) => {
              if (isSafeToSubmitOnEnter(e)) {
                e.preventDefault();
                if (!evalResult) {
                  handleCheckAnswer();
                } else {
                  handleAdvance();
                }
              }
            }}
            className="w-full px-4 py-3 rounded-xl border border-[#DFD6C7] dark:border-slate-700 bg-white dark:bg-slate-950 text-base font-jp text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C83E2B]/40"
          />

          {/* Hint Stepper */}
          {!evalResult && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHintLevel((h) => (h === 0 ? 1 : h === 1 ? 2 : 2))}
                  disabled={hintLevel === 2}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-300 hover:bg-[#F3ECE0] dark:hover:bg-slate-800 disabled:opacity-45 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>
                    {hintLevel === 0
                      ? t3(lang, { en: 'Hint 1 · Structure', ko: '힌트 1 · 구조 보기', de: 'Hinweis 1 · Struktur' })
                      : t3(lang, { en: 'Hint 2 · Model Answer', ko: '힌트 2 · 모범 답안 보기', de: 'Hinweis 2 · Musterlösung' })}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlayExpected(currentItem.expectedAnswer)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#F3ECE0] dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-[#E7DEC8] dark:hover:bg-slate-700 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{t3(lang, { en: 'Listen', ko: '듣기', de: 'Anhören' })}</span>
                </button>
              </div>

              <button
                type="button"
                disabled={!inputValue.trim()}
                onClick={handleCheckAnswer}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
              >
                <span>{t3(lang, { en: 'Check Answer', ko: '정답 확인', de: 'Antwort prüfen' })}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Active Hint Display */}
          {hintLevel >= 1 && !evalResult && (
            <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-200 space-y-1">
              <div className="font-semibold">
                {hintLevel === 1
                  ? t3(lang, { en: 'Structural Hint (hinted passes do not auto-resolve):', ko: '구조 힌트 (힌트 사용 시 자동 해결되지 않음):', de: 'Strukturhinweis (mit Hilfe kein Auto-Lösen):' })
                  : t3(lang, { en: 'Model Answer:', ko: '모범 답안:', de: 'Musterlösung:' })}
              </div>
              <div lang="ja" className="font-jp text-sm font-medium">
                {hintLevel === 1 ? currentItem.hintText : currentItem.expectedAnswer}
              </div>
              {hintLevel === 2 && currentItem.explanation && (
                <div className="text-amber-900/90 dark:text-amber-300/90">{currentItem.explanation}</div>
              )}
            </div>
          )}
        </div>

        {/* Evaluation Feedback & Character Diff */}
        {evalResult && (
          <div
            data-testid="clinic-eval-feedback"
            className={`p-4 rounded-xl border space-y-3 ${
              evalResult.passed
                ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {evalResult.passed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="text-sm font-bold text-stone-900 dark:text-white">
                    {evalResult.passed
                      ? autoResolvedCurrent
                        ? t3(lang, {
                            en: 'Clean pass — automatically resolved!',
                            ko: '정확히 해결했습니다 — 자동 완료 처리됨!',
                            de: 'Sauber bestanden — automatisch als gelöst markiert!',
                          })
                        : t3(lang, {
                            en: 'Correct (with hint)',
                            ko: '정답입니다 (힌트 사용)',
                            de: 'Richtig (mit Hinweis)',
                          })
                      : evalResult.outcome === 'unrecognized'
                        ? t3(lang, {
                            en: 'Alternate Japanese phrasing — compare with model',
                            ko: '다른 일본어 표현 — 모범 답안과 비교해 보세요',
                            de: 'Alternative Formulierung — mit Musterlösung vergleichen',
                          })
                        : t3(lang, {
                            en: 'Not quite yet — re-queued once at end of drill',
                            ko: '아직 정확하지 않습니다 — 훈련 마지막에 한 번 더 출제됩니다',
                            de: 'Noch nicht ganz — am Ende der Übung erneut eingereiht',
                          })}
                  </div>
                  <p className="text-xs text-stone-700 dark:text-slate-300">{evalResult.feedback}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handlePlayExpected(currentItem.expectedAnswer)}
                aria-label={t3(lang, { en: 'Play model answer', ko: '모범 답안 듣기', de: 'Musterlösung anhören' })}
                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-[#DFD6C7] dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:bg-[#C83E2B] hover:text-white cursor-pointer shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Inline Character Diff on misses */}
            {!evalResult.passed && evalResult.diff.length > 0 && (
              <div className="p-3 rounded-lg bg-white/85 dark:bg-slate-900/85 border border-stone-200 dark:border-slate-800 space-y-1.5">
                <div className="text-[11px] font-semibold text-stone-500 dark:text-slate-400">
                  {t3(lang, {
                    en: 'Character comparison (green = match · red strike = extra · amber = expected)',
                    ko: '글자별 비교 (초록=일치 · 빨강 취소선=불필요 · 주황=누락/정답)',
                    de: 'Zeichenvergleich (grün = Treffer · rot = überflüssig · gelb = erwartet)',
                  })}
                </div>
                <div lang="ja" className="font-jp text-base leading-relaxed flex flex-wrap gap-0.5">
                  {evalResult.diff.map((tok, i) => (
                    <span
                      key={i}
                      className={
                        tok.status === 'match'
                          ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                          : tok.status === 'extra'
                            ? 'text-rose-600 dark:text-rose-400 line-through bg-rose-100/70 dark:bg-rose-950/60 px-0.5 rounded'
                            : 'text-amber-800 dark:text-amber-300 underline decoration-2 bg-amber-100/70 dark:bg-amber-950/60 px-0.5 rounded font-semibold'
                      }
                    >
                      {tok.char}
                    </span>
                  ))}
                </div>
                <div lang="ja" className="text-xs text-stone-700 dark:text-slate-300 pt-1">
                  <strong>{t3(lang, { en: 'Target: ', ko: '정답: ', de: 'Ziel: ' })}</strong>
                  {currentItem.expectedAnswer}
                </div>
              </div>
            )}

            {currentItem.explanation && (
              <div className="text-xs text-stone-700 dark:text-slate-300">
                <strong>{t3(lang, { en: 'Note: ', ko: '해설: ', de: 'Hinweis: ' })}</strong>
                {currentItem.explanation}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              {evalResult.passed && !autoResolvedCurrent && currentItem.kind === 'mistake' && onResolveMistake && !focused && (
                <button
                  type="button"
                  onClick={handleManualResolveAfterHint}
                  className="px-3.5 py-2 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 text-xs font-semibold text-emerald-800 dark:text-emerald-300 cursor-pointer"
                >
                  {t3(lang, { en: 'Mark Resolved Anyway', ko: '그래도 해결로 표시', de: 'Trotzdem als gelöst markieren' })}
                </button>
              )}
              {evalResult.outcome === 'unrecognized' && (
                <button
                  type="button"
                  onClick={handleSelfConfirmCorrect}
                  className="px-3.5 py-2 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 text-xs font-semibold text-emerald-800 dark:text-emerald-300 cursor-pointer"
                >
                  {t3(lang, {
                    en: 'I compared my alternative (self-review)',
                    ko: '다른 표현과 비교했습니다 (자가 점검)',
                    de: 'Ich habe meine Alternative verglichen (Selbstprüfung)',
                  })}
                </button>
              )}
              <button
                type="button"
                onClick={handleAdvance}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-950 text-xs font-semibold cursor-pointer"
              >
                <span>
                  {currentIndex + 1 >= drillQueue.length
                    ? t3(lang, { en: 'Finish Clinic', ko: '클리닉 마침', de: 'Klinik abschließen' })
                    : t3(lang, { en: 'Next Item', ko: '다음 항목', de: 'Weiter' })}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>
    );
  }

  // Clinic Overview Mode: Grouped by Error Category
  return (
    <section
      data-testid="weakness-clinic-panel"
      className="bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ECE4D4] dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span className="font-semibold text-[#C83E2B] dark:text-rose-400">
              {t3(lang, { en: 'Smart Weakness Clinic', ko: '스마트 취약점 클리닉', de: 'Smarte Schwächen-Klinik' })}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {t3(lang, {
                en: `${summary.totalOpenMistakes} open mistakes · ${summary.totalLeeches} leeches`,
                ko: `미해결 오답 ${summary.totalOpenMistakes} · 취약 문장 ${summary.totalLeeches}`,
                de: `${summary.totalOpenMistakes} offene Fehler · ${summary.totalLeeches} Problemkarten`,
              })}
            </span>
          </div>
          {scoped&&<p className="text-sm">{scope.level} · {scope.category&&localizeClinicCategory(scope.category as MistakeCategory,lang)} <button type="button" className="r74-return" onClick={()=>window.japaneseNavigate("/?module=bunshou&section=review&rescue=1")}>{t3(lang,"View all mistakes","전체 오답 보기","Alle Fehler ansehen")}</button></p>}
          <h2 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-white">
            {t3(lang, {
              en: 'Targeted Remediation by Error Type',
              ko: '오류 유형별 맞춤형 집중 교정',
              de: 'Gezielte Korrektur nach Fehlerart',
            })}
          </h2>
          <p className="text-xs text-stone-600 dark:text-slate-400">
            {t3(lang, {
              en: 'Retry mistakes actively with Romaji-to-Kana and instant character diffs. Clean unassisted passes auto-resolve entries.',
              ko: '로마자→가나 입력과 글자 비교로 오답을 직접 교정하세요. 힌트 없이 맞히면 자동 해결 처리됩니다.',
              de: 'Wiederhole Fehler aktiv mit Romaji-zu-Kana und Zeichenvergleich. Saubere Durchgänge lösen Einträge automatisch.',
            })}
          </p>
        </div>
        <button
          type="button"
          disabled={focused&&!summary.totalOpenMistakes} data-testid="clinic-start-mixed-btn"
          onClick={() => startClinic('ALL')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B03221] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {t3(lang, {
              en: `Start Mixed Clinic (${Math.min(focused?8:15, focused?focusedCount:summary.totalItems)})`,
              ko: `통합 클리닉 시작 (${Math.min(focused?8:15, focused?focusedCount:summary.totalItems)})`,
              de: `Gemischte Klinik starten (${Math.min(focused?8:15, focused?focusedCount:summary.totalItems)})`,
            })}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {summary.categoriesWithCounts.filter(cat=>!focused||cat.mistakeCount>0).map((cat) => (
          <div
            key={cat.category}
            className="p-4 rounded-xl bg-[#F6F1E6]/85 dark:bg-slate-900/80 border border-[#E2D9C5] dark:border-slate-800 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-sm font-bold text-stone-900 dark:text-white truncate">
                {localizeClinicCategory(cat.category, lang)}
              </div>
              <div className="mt-0.5 text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                {t3(lang, {
                  en: `${cat.mistakeCount} mistakes · ${cat.leechCount} leeches`,
                  ko: `오답 ${cat.mistakeCount} · 취약 ${cat.leechCount}`,
                  de: `${cat.mistakeCount} Fehler · ${cat.leechCount} Problemkarten`,
                })}
              </div>
            </div>
            <button
              type="button"
              onClick={() => startClinic(cat.category)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#DFD6C7] dark:border-slate-700 hover:border-[#C83E2B] text-xs font-semibold text-stone-800 dark:text-slate-200 cursor-pointer shrink-0"
            >
              <Play className="w-3 h-3 text-[#C83E2B] dark:text-rose-400" />
              <span className="font-mono-tabular">{focused?cat.mistakeCount:cat.total}</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
