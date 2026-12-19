import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  RotateCcw,
  Save,
  Shuffle,
  Sparkles,
  Undo2,
  XCircle,
} from 'lucide-react';
import type { CEFRLevel, LexicalEntry } from '../../types/content';
import { useKotoba } from '../../context/KotobaContext';
import { contentService } from '../../services/contentLoader';
import { AudioButton } from '../AudioButton';
import { convertRomajiImeLive, finalizeAutoImeSubmission } from '../../engine/qolHelpers';
import { normalizeForSearch } from '../../engine/normalize';
import {
  TRANSITIVITY_PAIRS,
  TRANSITIVITY_PATTERN_META,
  buildTransitivityDrills,
  type TransitivityPatternId,
} from '../../engine/transitivityPairs';
import {
  buildActiveLeechQueue,
  buildSentenceScramblePuzzles,
  type ActiveLeechItem,
} from '../../engine/vocabRetention';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

/* =========================================================================
 * 1. Active Leech Rescue Workshop (3-Step Guided Loop)
 * ========================================================================= */
export const ActiveLeechRescueWorkshop: React.FC = () => {
  const {
    preferences,
    memoryTargets,
    confusions,
    personalNotes,
    upsertPersonalNote,
    markLeechRescued,
    setInspectedWordId,
    setInspectedKanjiLiteral,
    loadedLevels,
  } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';

  const liveQueue = useMemo(() => {
    void loadedLevels.size;
    return buildActiveLeechQueue({
      targets: memoryTargets,
      confusions,
      vocabById: contentService.vocabById,
      kanjiById: contentService.kanjiById,
      kanjiByLiteral: contentService.kanjiByLiteral,
    });
  }, [memoryTargets, confusions, loadedLevels.size]);

  const [demoMode, setDemoMode] = useState(false);

  // Sample realistic leech item for exploration when learner has 0 live leeches
  const demoItem: ActiveLeechItem | null = useMemo(() => {
    if (!demoMode) return null;
    const sample =
      contentService.getAllLoadedVocab().find((v) => v.examples.length > 0 && v.constituentKanji.length > 0) ||
      contentService.getAllLoadedVocab()[0];
    if (!sample) return null;
    const alt =
      contentService.getAllLoadedVocab().find((v) => v.id !== sample.id && v.level === sample.level) || sample;
    const ex = sample.examples[0];
    return {
      target: {
        id: `demo-leech:${sample.id}`,
        entityType: 'lexeme',
        entityId: sample.id,
        ability: 'vocab-meaning',
        card: {
          due: new Date().toISOString(),
          stability: 1.2,
          difficulty: 7.8,
          elapsed_days: 1,
          scheduled_days: 1,
          reps: 4,
          lapses: 3,
          state: 3,
        },
        suspended: false,
        revision: 4,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        independentSuccessDays: [],
        maxSuccessfulDelayDays: 0,
        directSuccessCount: 1,
        directFailureCount: 3,
        supportingEvidenceCount: 0,
        exposureCount: 2,
      },
      entityType: 'lexeme',
      primaryForm: sample.primaryForm,
      reading: sample.primaryReading,
      meaningEn: sample.senses[0]?.en.slice(0, 2).join('; ') || '',
      meaningKo: sample.senses[0]?.ko?.slice(0, 2).join(', ') || sample.senses[0]?.en[0] || '',
      lapses: 3,
      directFailures: 3,
      confusedPartner:
        alt.id !== sample.id
          ? {
              entityId: alt.id,
              form: alt.primaryForm,
              reading: alt.primaryReading,
              meaningEn: alt.senses[0]?.en[0] || '',
              meaningKo: alt.senses[0]?.ko?.[0] || alt.senses[0]?.en[0] || '',
              confusionCount: 2,
            }
          : undefined,
      visualTwinForms: [],
      freshCloze: ex
        ? {
            blankedJa: ex.ja.includes(sample.primaryForm)
              ? ex.ja.replace(sample.primaryForm, '（　　　）')
              : ex.ja.replace(sample.primaryReading, '（　　　）'),
            fullJa: ex.ja,
            meaningEn: ex.en,
            expectedAnswer: sample.primaryReading,
          }
        : undefined,
      contrastOptions: [
        { label: `${sample.primaryForm} (${sample.primaryReading})`, isCorrect: true },
        { label: `${alt.primaryForm} (${alt.primaryReading})`, isCorrect: false },
      ],
    };
  }, [demoMode, loadedLevels.size]);

  const queue = liveQueue.length > 0 ? liveQueue : demoItem ? [demoItem] : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = queue[activeIdx] || queue[0] || null;

  // 3-step workshop state: 1 = Diagnose, 2 = Micro-Drill (stage 0, 1, 2), 3 = Graduate
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [drillStage, setDrillStage] = useState<0 | 1 | 2>(0);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [stagePicked, setStagePicked] = useState<number | null>(null);
  const [typedRecall, setTypedRecall] = useState('');
  const [typedStatus, setTypedStatus] = useState<'idle' | 'ok' | 'retry'>('idle');
  const [graduatedCount, setGraduatedCount] = useState(0);

  const existingNote = useMemo(
    () => (current ? personalNotes.find((n) => n.entityId === current.target.entityId) : undefined),
    [current, personalNotes]
  );

  useEffect(() => {
    setStep(1);
    setDrillStage(0);
    setNoteDraft(existingNote?.note || '');
    setNoteSaved(false);
    setStagePicked(null);
    setTypedRecall('');
    setTypedStatus('idle');
  }, [current?.target.id, existingNote?.note]);

  // Build reliable 2-choice contrast options even if no confusion partner was recorded yet
  const contrastChoices = useMemo(() => {
    if (!current) return [];
    if (current.contrastOptions.length >= 2) {
      return current.contrastOptions;
    }
    const fallback = contentService
      .getAllLoadedVocab()
      .find((v) => v.primaryForm !== current.primaryForm && v.primaryReading !== current.reading);
    return [
      { label: `${current.primaryForm} (${current.reading})`, isCorrect: true },
      {
        label: fallback ? `${fallback.primaryForm} (${fallback.primaryReading})` : '—',
        isCorrect: false,
      },
    ];
  }, [current]);

  const handleSaveAnchorNote = async () => {
    if (!current || demoMode) {
      setNoteSaved(true);
      return;
    }
    await upsertPersonalNote({
      entityId: current.target.entityId,
      entityType: current.entityType,
      note: noteDraft,
      bookmarked: existingNote?.bookmarked ?? true,
      favorite: existingNote?.favorite ?? false,
      tags: Array.from(new Set([...(existingNote?.tags || []), 'leech-rescue'])),
      encounterContexts: existingNote?.encounterContexts || [],
      updatedAt: new Date().toISOString(),
    });
    setNoteSaved(true);
  };

  const handleCheckTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (!current) return;
    const finalized = finalizeAutoImeSubmission(typedRecall, 'hiragana');
    const normInput = normalizeForSearch(finalized);
    const accepted = [
      normalizeForSearch(current.primaryForm),
      normalizeForSearch(current.reading),
      ...current.reading.split(/[・/\s,]+/).map((r) => normalizeForSearch(r)),
    ].filter(Boolean);
    if (normInput && accepted.includes(normInput)) {
      setTypedStatus('ok');
    } else {
      setTypedStatus('retry');
    }
  };

  const handleGraduate = async () => {
    if (!current) return;
    if (!demoMode) {
      await markLeechRescued(current.target.id);
    } else {
      setDemoMode(false);
    }
    setGraduatedCount((c) => c + 1);
    setActiveIdx(0);
  };

  return (
    <div data-testid="leech-rescue-workshop" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="flex items-start gap-3">
          <HeartPulse className="mt-0.5 h-5 w-5 text-[#C83E2B] dark:text-[#E56A57]" aria-hidden="true" />
          <div>
            <h2 className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? '취약 어휘·한자 집중 구조실 (Leech Rescue)' : 'Active Leech Rescue Workshop'}
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '반복 오답(FSRS 망각 2회 이상 또는 오답 3회 이상) 항목을 원인 진단 → 3단계 미니 훈련 → 구조 완료로 돌파합니다. FSRS 숙련도를 임의로 조작하지 않습니다.'
                : 'Breaks stubborn FSRS leeches (2+ lapses or 3+ failures) through Diagnose → 3-Stage Micro-Drill → Graduate without inflating FSRS mastery.'}
            </p>
          </div>
        </div>
        <div className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          {isKo
            ? `대기 중 ${liveQueue.length}건 · 구조 완료 ${graduatedCount}건`
            : `${liveQueue.length} active · ${graduatedCount} graduated`}
        </div>
      </div>

      {!current ? (
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center dark:border-[#2C313E] dark:bg-[#1A1D24]">
          <CheckCircle2 className="mx-auto h-8 w-8 text-[#2E7D5B] dark:text-[#4FB286]" aria-hidden="true" />
          <h3 className="mt-3 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {isKo ? '현재 구조가 필요한 취약 항목이 없습니다.' : 'Zero active leeches right now.'}
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? 'FSRS 복습 중 2회 이상 잊어버린 항목이 생기면 자동으로 이곳에 모여 집중 처방을 제공합니다.'
              : 'Whenever an FSRS card lapses twice or hits three failures, it automatically queues here for guided contrast and micro-drilling.'}
          </p>
          <button
            type="button"
            data-testid="leech-demo-btn"
            onClick={() => setDemoMode(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-4 py-2 text-xs font-semibold text-[#27496D] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#6B9FD4]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {isKo ? '샘플 구조 워크플로 체험하기' : 'Preview 3-Step Rescue Flow'}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[270px_1fr]">
          {/* Left Queue */}
          <div className="space-y-2 rounded-xl border border-[#E5E1D9] bg-white p-3.5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              <span>{demoMode ? (isKo ? '체험 샘플' : 'Sample Preview') : isKo ? '구조 대기열' : 'Rescue Queue'}</span>
              {demoMode && (
                <button
                  type="button"
                  onClick={() => setDemoMode(false)}
                  className="text-[11px] font-medium text-[#C83E2B] hover:underline"
                >
                  {isKo ? '종료' : 'Exit'}
                </button>
              )}
            </div>
            {queue.map((item, idx) => (
              <button
                key={item.target.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  idx === activeIdx
                    ? 'border-[#C83E2B] bg-[#C83E2B]/8 dark:bg-[#C83E2B]/14'
                    : 'border-transparent bg-[#F9F8F6] hover:border-[#E5E1D9] dark:bg-[#222630]'
                }`}
              >
                <div className="min-w-0">
                  <div lang="ja" className="font-jp truncate text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {item.primaryForm}
                  </div>
                  <div className="truncate text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? item.meaningKo : item.meaningEn}
                  </div>
                </div>
                <span className="shrink-0 font-mono-nums text-[11px] font-semibold text-[#C83E2B] dark:text-[#E56A57]">
                  {item.lapses}L / {item.directFailures}F
                </span>
              </button>
            ))}
          </div>

          {/* Right 3-Step Interactive Rescue Stage */}
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            {/* Step Progress Indicator */}
            <div className="flex flex-wrap items-center gap-3 border-b border-[#E5E1D9] pb-3.5 text-xs dark:border-[#2C313E]">
              {[
                [1, isKo ? '1. 원인 진단 · 대비' : '1. Diagnose & Contrast'],
                [2, isKo ? '2. 3단계 집중 드릴' : '2. 3-Stage Micro-Drill'],
                [3, isKo ? '3. 구조 완료' : '3. Graduate'],
              ].map(([s, label]) => (
                <span
                  key={s as number}
                  className={`font-semibold ${
                    step === s
                      ? 'text-[#C83E2B] dark:text-[#E56A57]'
                      : step > (s as number)
                        ? 'text-[#2E7D5B] dark:text-[#4FB286]'
                        : 'text-[#5C5952] dark:text-[#A4A9B4]'
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>

            {step === 1 && (
              <div className="mt-5 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-[#C83E2B]/35 bg-[#C83E2B]/5 p-4 dark:bg-[#C83E2B]/10">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#C83E2B] dark:text-[#E56A57]">
                        {isKo ? `반복 망각 대상 · ${current.lapses}회 망각` : `Target Leech · ${current.lapses} lapses`}
                      </span>
                      <AudioButton text={current.primaryForm} reading={current.reading} compact />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2.5">
                      <span lang="ja" className="font-jp text-3xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {current.primaryForm}
                      </span>
                      <span lang="ja" className="font-jp text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                        {current.reading}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? current.meaningKo : current.meaningEn}
                    </p>
                    {current.phoneticHint && (
                      <p className="mt-2 text-xs text-[#27496D] dark:text-[#6B9FD4]">
                        {isKo ? `성부 힌트: ${current.phoneticHint}` : `Phonetic cue: ${current.phoneticHint}`}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        current.entityType === 'lexeme'
                          ? setInspectedWordId(current.target.entityId)
                          : setInspectedKanjiLiteral(current.primaryForm)
                      }
                      className="mt-2 text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                    >
                      {isKo ? '전체 사전 정보 보기 →' : 'Open full details →'}
                    </button>
                  </div>

                  <div className="rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
                    <span className="text-[11px] font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                      {isKo ? '혼동 대비 파트너' : 'Contrast Partner'}
                    </span>
                    {current.confusedPartner ? (
                      <div className="mt-2">
                        <div className="flex items-baseline gap-2">
                          <span lang="ja" className="font-jp text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {current.confusedPartner.form}
                          </span>
                          <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            {current.confusedPartner.reading}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                          {isKo ? current.confusedPartner.meaningKo : current.confusedPartner.meaningEn}
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo
                            ? `최근 ${current.confusedPartner.confusionCount}회 혼동 기록됨 — 두 단어의 차이를 아래 메모에 적어 고정하세요.`
                            : `Confused ${current.confusedPartner.confusionCount}x — jot down the key contrast below to lock it in.`}
                        </p>
                      </div>
                    ) : current.visualTwinForms.length > 0 ? (
                      <div className="mt-2">
                        <div className="flex flex-wrap gap-2">
                          {current.visualTwinForms.map((tw) => (
                            <span
                              key={tw}
                              lang="ja"
                              className="font-jp inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E1D9] bg-white text-xl font-bold dark:border-[#2C313E] dark:bg-[#1A1D24]"
                            >
                              {tw}
                            </span>
                          ))}
                        </div>
                        <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? '유사 형태 한자들과 왼쪽/오른쪽 부수를 대조하세요.' : 'Contrast the differing radical against these visual twins.'}
                        </p>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo
                          ? '기록된 직접 혼동 짝은 없습니다. 아래 개인 구별 메모를 남긴 뒤 3단계 미니 드릴로 인출 경로를 새로 만드세요.'
                          : 'No single confusion twin recorded. Add a quick personal memory cue below, then complete the 3-stage retrieval micro-drill.'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Personal Memory Cue Editor */}
                <div className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3.5 dark:border-[#2C313E] dark:bg-[#222630]">
                  <label className="block text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '나만의 구별 메모 (선택)' : 'Personal Contrast Note (optional)'}
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={noteDraft}
                      onChange={(e) => {
                        setNoteDraft(e.target.value);
                        setNoteSaved(false);
                      }}
                      placeholder={
                        isKo
                          ? '예: 혼동되는 단어와의 결정적 차이 한 줄...'
                          : 'e.g. Key visual cue or phrase that distinguishes this item...'
                      }
                      className="flex-1 rounded-lg border border-[#E5E1D9] bg-white px-3 py-1.5 text-xs text-[#1C1B19] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                    />
                    <button
                      type="button"
                      onClick={() => void handleSaveAnchorNote()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC] whitespace-nowrap"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      {noteSaved ? (isKo ? '저장됨' : 'Saved') : isKo ? '저장' : 'Save'}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    data-testid="leech-start-drill-btn"
                    onClick={() => {
                      setStep(2);
                      setDrillStage(0);
                      setStagePicked(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#AE3120]"
                  >
                    {isKo ? '3단계 미니 드릴 시작' : 'Start 3-Stage Micro-Drill'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  <span className="font-mono-nums font-semibold">
                    {isKo ? `미니 드릴 ${drillStage + 1} / 3` : `Micro-Drill Stage ${drillStage + 1} / 3`}
                  </span>
                  <span>
                    {drillStage === 0
                      ? isKo ? '문맥 확인' : 'Fresh Context'
                      : drillStage === 1
                        ? isKo ? '혼동 구별' : 'Contrast Choice'
                        : isKo ? '능동 타이핑 회상' : 'Active Typed Recall'}
                  </span>
                </div>

                {drillStage === 0 && (
                  <div className="space-y-3 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
                    {current.freshCloze ? (
                      <>
                        <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? '새로운 예문 문맥 속에서 이 단어의 쓰임을 확인하세요:' : 'Anchor the word inside a fresh natural context:'}
                        </p>
                        <p lang="ja" className="font-jp text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {current.freshCloze.fullJa}
                        </p>
                        <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{current.freshCloze.meaningEn}</p>
                      </>
                    ) : (
                      <>
                        <p lang="ja" className="font-jp text-3xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {current.primaryForm} <span className="text-base font-normal text-[#5C5952]">({current.reading})</span>
                        </p>
                        <p className="text-sm text-[#1C1B19] dark:text-[#F2F0EC]">
                          {isKo ? current.meaningKo : current.meaningEn}
                        </p>
                      </>
                    )}
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setDrillStage(1);
                          setStagePicked(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                      >
                        {isKo ? '다음: 혼동 구별' : 'Next: Contrast Check'}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {drillStage === 1 && (
                  <div className="space-y-3 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
                    <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? '아래 뜻에 정확히 해당하는 항목을 선택하세요:' : 'Choose the exact form matching this meaning:'}
                    </p>
                    <p className="text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? current.meaningKo : current.meaningEn}
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {contrastChoices.map((opt, idx) => {
                        const chosen = stagePicked === idx;
                        let style =
                          'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]';
                        if (stagePicked !== null) {
                          if (opt.isCorrect) style = 'border-[#2E7D5B] bg-[#2E7D5B]/12 text-[#2E7D5B] dark:text-[#4FB286]';
                          else if (chosen) style = 'border-[#C83E2B] bg-[#C83E2B]/12 text-[#C83E2B] dark:text-[#E56A57]';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setStagePicked(idx)}
                            className={`rounded-lg border px-4 py-3 text-left font-jp text-sm font-semibold transition-colors ${style}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                    {stagePicked !== null && contrastChoices[stagePicked]?.isCorrect && (
                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setDrillStage(2);
                            setTypedRecall('');
                            setTypedStatus('idle');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                        >
                          {isKo ? '마지막: 직접 입력 회상' : 'Final Stage: Typed Recall'}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {drillStage === 2 && (
                  <form
                    onSubmit={handleCheckTyped}
                    className="space-y-3 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo
                        ? '로마자 자동 가나 변환(IME) 지원 — 아래 뜻의 일본어 표기 또는 읽기를 직접 입력하세요:'
                        : 'Auto-IME enabled — type the Japanese form or reading for this meaning:'}
                    </p>
                    <p className="text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? current.meaningKo : current.meaningEn}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={typedRecall}
                        onChange={(e) => {
                          setTypedRecall(convertRomajiImeLive(e.target.value));
                          setTypedStatus('idle');
                        }}
                        placeholder={isKo ? '가나 또는 한자 입력...' : 'Type kana or kanji (romaji auto-converts)...'}
                        className="font-jp flex-1 rounded-lg border border-[#E5E1D9] bg-white px-3.5 py-2 text-base text-[#1C1B19] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#27496D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                      >
                        {isKo ? '확인' : 'Check'}
                      </button>
                    </div>
                    {typedStatus === 'retry' && (
                      <p className="text-xs text-[#C83E2B] dark:text-[#E56A57]">
                        {isKo
                          ? `힌트: ${current.primaryForm} (${current.reading}) — 다시 한 번 직접 입력해 보세요.`
                          : `Target: ${current.primaryForm} (${current.reading}) — type it once cleanly to lock in memory.`}
                      </p>
                    )}
                    {typedStatus === 'ok' && (
                      <div className="flex items-center justify-between pt-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D5B] dark:text-[#4FB286]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          {isKo ? '정확히 회상했습니다!' : 'Clean active recall!'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2E7D5B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#246649]"
                        >
                          {isKo ? '구조 완료 단계로' : 'Proceed to Graduation'}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="mt-5 rounded-xl border border-[#2E7D5B]/35 bg-[#2E7D5B]/8 p-5 text-center dark:bg-[#4EA87E]/12">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#2E7D5B] dark:text-[#4FB286]" aria-hidden="true" />
                <h3 className="mt-2 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo
                    ? `「${current.primaryForm}」 집중 구조 완료 준비`
                    : `Ready to graduate "${current.primaryForm}"`}
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo
                    ? '구조 완료를 누르면 이 항목은 취약 대기열에서 해제되며, 다음 FSRS 정식 복습에서 독립 인출을 다시 검증합니다.'
                    : 'Graduating clears this card from the rescue queue while keeping its genuine FSRS stability honest for your next scheduled review.'}
                </p>
                <button
                  type="button"
                  data-testid="leech-graduate-btn"
                  onClick={() => void handleGraduate()}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2E7D5B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#246649]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isKo ? '구조 완료 기록하기' : 'Graduate from Leech Queue'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 2. Interactive Sentence-Scramble Collocation Builder
 * ========================================================================= */
export const SentenceScrambleLab: React.FC<{
  focusLexemeId?: string;
  onClearFocus?: () => void;
}> = ({ focusLexemeId, onClearFocus }) => {
  const { preferences, loadedLevels, setInspectedWordId } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';

  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'all'>('all');
  const [seed, setSeed] = useState<number>(77);
  const [puzzleIdx, setPuzzleIdx] = useState<number>(0);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [stats, setStats] = useState({ solved: 0, attempted: 0 });

  const puzzles = useMemo(() => {
    void loadedLevels.size;
    return buildSentenceScramblePuzzles({
      vocabList: contentService.getAllLoadedVocab(),
      focusLexemeId,
      levelFilter: focusLexemeId ? 'all' : levelFilter,
      seed,
      limit: 15,
    });
  }, [loadedLevels.size, focusLexemeId, levelFilter, seed]);

  const current = puzzles[puzzleIdx] || null;

  useEffect(() => {
    setPlacedIds([]);
    setChecked('idle');
  }, [current?.id]);

  const remainingTiles = useMemo(() => {
    if (!current) return [];
    const placedSet = new Set(placedIds);
    return current.shuffledTiles.filter((t) => !placedSet.has(t.id));
  }, [current, placedIds]);

  const placedTiles = useMemo(() => {
    if (!current) return [];
    const byId = new Map(current.shuffledTiles.map((t) => [t.id, t]));
    return placedIds.map((id) => byId.get(id)).filter((x): x is { id: string; text: string } => Boolean(x));
  }, [current, placedIds]);

  const handlePlaceTile = (id: string) => {
    if (checked !== 'idle') return;
    setPlacedIds((prev) => [...prev, id]);
  };

  const handleRemoveTile = (id: string) => {
    if (checked !== 'idle') return;
    setPlacedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleCheck = () => {
    if (!current || placedTiles.length !== current.correctTiles.length) return;
    const built = placedTiles.map((t) => t.text).join('');
    const target = current.correctTiles.join('');
    const ok = built === target;
    setChecked(ok ? 'correct' : 'wrong');
    setStats((s) => ({ solved: s.solved + (ok ? 1 : 0), attempted: s.attempted + 1 }));
  };

  const handleNext = () => {
    if (puzzleIdx + 1 < puzzles.length) {
      setPuzzleIdx((i) => i + 1);
    } else {
      setSeed((s) => s + 23);
      setPuzzleIdx(0);
    }
  };

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (checked === 'idle' && e.key >= '1' && e.key <= '9') {
        const idx = Number(e.key) - 1;
        if (remainingTiles[idx]) {
          e.preventDefault();
          handlePlaceTile(remainingTiles[idx].id);
        }
      } else if (checked === 'idle' && e.key === 'Backspace' && placedIds.length > 0) {
        e.preventDefault();
        setPlacedIds((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter') {
        if (checked === 'idle' && placedIds.length === current.correctTiles.length) {
          e.preventDefault();
          handleCheck();
        } else if (checked !== 'idle') {
          e.preventDefault();
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div data-testid="sentence-scramble-lab" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white px-4 py-3 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="flex flex-wrap items-center gap-2">
          <Shuffle className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
          {focusLexemeId ? (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '선택 어휘 예문 집중 모드' : 'Focused Word Sentences'}
              </span>
              {onClearFocus && (
                <button
                  type="button"
                  onClick={onClearFocus}
                  className="text-xs font-medium text-[#C83E2B] hover:underline"
                >
                  {isKo ? '전체 코퍼스로 전환' : 'Switch to All'}
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1">
              {(['all', ...LEVELS] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    setPuzzleIdx(0);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                    levelFilter === lvl
                      ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                      : 'border border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
                  }`}
                >
                  {lvl === 'all' ? (isKo ? '전체' : 'All') : lvl}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          <span>
            {isKo ? `해결 ${stats.solved} / ${stats.attempted}` : `Solved ${stats.solved} / ${stats.attempted}`}
          </span>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 31);
              setPuzzleIdx(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E5E1D9] px-2.5 py-1 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            {isKo ? '새 문제 세트' : 'New Set'}
          </button>
        </div>
      </div>

      {!current ? (
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-sm text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24]">
          {isKo ? '이 조건에 맞는 문장 조립 예문이 아직 로드되지 않았습니다.' : 'No scramble sentences available for this filter yet.'}
        </div>
      ) : (
        <div className="mx-auto max-w-3xl rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
          <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span className="font-mono-nums">
              {current.levelLabel} · {puzzleIdx + 1} / {puzzles.length}
            </span>
            <span>
              {isKo ? '단축키: 1–9 타일 선택 · Backspace 취소 · Enter 확인' : 'Keys: 1–9 pick tile · Backspace undo · Enter check'}
            </span>
          </div>

          <div className="mt-4">
            <p className="text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '자연스러운 일본어 어순과 조사 결합에 맞게 문절 타일을 조립하세요:' : 'Assemble the Japanese bunsetsu tiles in natural word & particle order:'}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? current.meaningKo || current.meaningEn : current.meaningEn}
            </h3>
            {isKo && current.meaningKo && (
              <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{current.meaningEn}</p>
            )}
          </div>

          {/* Assembled Answer Tray */}
          <div
            data-testid="scramble-answer-tray"
            className={`mt-5 min-h-[68px] rounded-xl border-2 border-dashed p-3 transition-colors ${
              checked === 'correct'
                ? 'border-[#2E7D5B] bg-[#2E7D5B]/8 dark:bg-[#4EA87E]/12'
                : checked === 'wrong'
                  ? 'border-[#C83E2B] bg-[#C83E2B]/8 dark:bg-[#C83E2B]/12'
                  : 'border-[#E5E1D9] bg-[#F9F8F6] dark:border-[#2C313E] dark:bg-[#222630]'
            }`}
          >
            {placedTiles.length === 0 ? (
              <p className="py-2 text-center text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '아래 문절 타일을 클릭하거나 숫자 키(1–9)를 눌러 문장을 완성하세요.' : 'Click tiles below or press keys 1–9 to assemble the sentence.'}
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {placedTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    disabled={checked !== 'idle'}
                    onClick={() => handleRemoveTile(tile.id)}
                    lang="ja"
                    className="font-jp rounded-lg border border-[#27496D] bg-white px-3 py-2 text-base font-semibold text-[#1C1B19] shadow-xs hover:border-[#C83E2B] dark:border-[#6B9FD4] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                  >
                    {tile.text}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Available Tile Bank */}
          <div data-testid="scramble-tile-bank" className="mt-4 flex flex-wrap gap-2">
            {remainingTiles.map((tile, idx) => (
              <button
                key={tile.id}
                type="button"
                disabled={checked !== 'idle'}
                onClick={() => handlePlaceTile(tile.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3.5 py-2 text-base font-medium text-[#1C1B19] transition-colors hover:border-[#27496D] hover:bg-white dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
              >
                <span className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">{idx + 1}</span>
                <span lang="ja" className="font-jp">{tile.text}</span>
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
            {checked === 'idle' ? (
              <>
                <button
                  type="button"
                  disabled={placedIds.length === 0}
                  onClick={() => setPlacedIds((prev) => prev.slice(0, -1))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D9] px-3 py-2 text-xs font-medium text-[#1C1B19] disabled:opacity-40 dark:border-[#2C313E] dark:text-[#F2F0EC]"
                >
                  <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isKo ? '마지막 타일 취소' : 'Undo Tile'}
                </button>
                <button
                  type="button"
                  data-testid="scramble-check-btn"
                  disabled={placedIds.length !== current.correctTiles.length}
                  onClick={handleCheck}
                  className="rounded-lg bg-[#C83E2B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#AE3120] disabled:opacity-40"
                >
                  {isKo ? '어순 확인 (Enter)' : 'Check Order (Enter)'}
                </button>
              </>
            ) : (
              <div className="flex w-full flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {checked === 'correct' ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#2E7D5B] dark:text-[#4FB286]" aria-hidden="true" />
                        <span className="text-[#2E7D5B] dark:text-[#4FB286]">
                          {isKo ? '자연스러운 일본어 어순입니다!' : 'Natural Japanese order!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-[#C83E2B] dark:text-[#E56A57]" aria-hidden="true" />
                        <span className="text-[#C83E2B] dark:text-[#E56A57]">
                          {isKo ? '자연스러운 표준 어순을 확인하세요:' : 'Compare with the natural sentence order:'}
                        </span>
                      </>
                    )}
                  </div>
                  <AudioButton text={current.fullSentenceJa} compact />
                </div>

                <div className="rounded-lg bg-[#F9F8F6] px-3.5 py-2.5 dark:bg-[#222630]">
                  <p lang="ja" className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {current.correctTiles.join(' · ')}
                  </p>
                  <p lang="ja" className="font-jp mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {current.fullSentenceJa}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  {current.sourceLexemeId ? (
                    <button
                      type="button"
                      onClick={() => setInspectedWordId(current.sourceLexemeId!)}
                      className="text-xs font-semibold text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                    >
                      {isKo ? `핵심 단어 「${current.targetWord}」 상세 보기` : `Inspect "${current.targetWord}"`}
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    data-testid="scramble-next-btn"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                  >
                    {isKo ? '다음 문장 (Enter)' : 'Next Sentence (Enter)'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 3. Transitivity & Verb-Pair Contrast Lab (Intransitive が ↔ Transitive を)
 * ========================================================================= */
export const TransitivityPairLab: React.FC = () => {
  const { preferences } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';

  const [mode, setMode] = useState<'drill' | 'table'>('drill');
  const [pattern, setPattern] = useState<TransitivityPatternId | 'all'>('all');
  const [level, setLevel] = useState<CEFRLevel | 'all'>('all');
  const [seed, setSeed] = useState<number>(101);
  const [drillIdx, setDrillIdx] = useState<number>(0);
  const [pickedForm, setPickedForm] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const drills = useMemo(
    () => buildTransitivityDrills({ pattern, level, seed, limit: 15 }),
    [pattern, level, seed]
  );

  const current = drills[drillIdx] || null;

  const filteredPairs = useMemo(
    () =>
      TRANSITIVITY_PAIRS.filter(
        (p) => (pattern === 'all' || p.pattern === pattern) && (level === 'all' || p.level === level)
      ),
    [pattern, level]
  );

  const handleChoose = (form: string) => {
    if (!current || pickedForm !== null) return;
    setPickedForm(form);
    setScore((s) => ({
      correct: s.correct + (form === current.correctForm ? 1 : 0),
      total: s.total + 1,
    }));
  };

  const handleNext = () => {
    if (drillIdx + 1 < drills.length) {
      setDrillIdx((i) => i + 1);
      setPickedForm(null);
    } else {
      setSeed((s) => s + 17);
      setDrillIdx(0);
      setPickedForm(null);
    }
  };

  useEffect(() => {
    if (mode !== 'drill' || !current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (pickedForm === null && (e.key === '1' || e.key === '2')) {
        const opt = current.options[Number(e.key) - 1];
        if (opt) handleChoose(opt.form);
      } else if (pickedForm !== null && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div data-testid="transitivity-pair-lab" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="flex items-start gap-2.5">
          <ArrowLeftRight className="mt-0.5 h-5 w-5 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
          <div>
            <h2 className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo
                ? `자동사(が) ↔ 타동사(を) 짝 대조 훈련 (${TRANSITIVITY_PAIRS.length}쌍)`
                : `Transitivity Verb-Pair Contrast Lab (${TRANSITIVITY_PAIRS.length} Pairs)`}
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '어미 패턴(-aru/-eru, -eru/-asu 등)과 조사 단서(が vs を)로 자·타동사를 즉각 구별합니다.'
                : 'Master morphological endings (-aru/-eru, -eru/-asu) and が vs. を particle cues in real sentences.'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('drill')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              mode === 'drill'
                ? 'bg-[#C83E2B] text-white'
                : 'border border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
            }`}
          >
            {isKo ? '문맥 빈칸 훈련' : 'Interactive Drill'}
          </button>
          <button
            type="button"
            data-testid="transitivity-table-btn"
            onClick={() => setMode('table')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              mode === 'table'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
            }`}
          >
            {isKo ? `전체 대조표 (${filteredPairs.length})` : `Pair Reference (${filteredPairs.length})`}
          </button>
        </div>
      </div>

      {/* Pattern & CEFR Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPattern('all');
              setDrillIdx(0);
              setPickedForm(null);
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
              pattern === 'all'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? '모든 어미 패턴' : 'All Patterns'}
          </button>
          {(Object.keys(TRANSITIVITY_PATTERN_META) as TransitivityPatternId[]).map((pid) => (
            <button
              key={pid}
              type="button"
              onClick={() => {
                setPattern(pid);
                setDrillIdx(0);
                setPickedForm(null);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                pattern === pid
                  ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {isKo ? TRANSITIVITY_PATTERN_META[pid].labelKo : TRANSITIVITY_PATTERN_META[pid].labelEn}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {(['all', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevel(lvl);
                setDrillIdx(0);
                setPickedForm(null);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                level === lvl
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]'
              }`}
            >
              {lvl === 'all' ? (isKo ? '전체' : 'All') : lvl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'drill' ? (
        current ? (
          <div className="mx-auto max-w-2xl rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              <span className="font-mono-nums">
                {current.pair.level} · {drillIdx + 1} / {drills.length}
              </span>
              <span className="font-mono-nums font-semibold text-[#2E7D5B] dark:text-[#4FB286]">
                {isKo ? `정답 ${score.correct} / ${score.total}` : `Score ${score.correct} / ${score.total}`}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '문장의 조사 단서(が / を)와 의미를 보고 알맞은 동사를 고르세요 (단축키 1·2):'
                  : 'Look at the particle cue (が / を) and pick the natural verb (keys 1·2):'}
              </p>
              <p lang="ja" className="font-jp mt-3 text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                {current.sentenceBlankJa}
              </p>
              <p className="mt-2 text-sm text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? current.meaningKo : current.meaningEn}
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {current.options.map((opt, idx) => {
                const isPicked = pickedForm === opt.form;
                const isRight = opt.form === current.correctForm;
                let cls =
                  'border-[#E5E1D9] bg-[#F9F8F6] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]';
                if (pickedForm !== null) {
                  if (isRight) cls = 'border-[#2E7D5B] bg-[#2E7D5B]/12 text-[#2E7D5B] dark:text-[#4FB286]';
                  else if (isPicked) cls = 'border-[#C83E2B] bg-[#C83E2B]/12 text-[#C83E2B] dark:text-[#E56A57]';
                  else cls = 'border-[#E5E1D9] opacity-55 dark:border-[#2C313E]';
                }
                return (
                  <button
                    key={opt.form}
                    type="button"
                    data-testid={`transitivity-option-${idx}`}
                    disabled={pickedForm !== null}
                    onClick={() => handleChoose(opt.form)}
                    className={`relative rounded-xl border p-4 text-left transition-colors ${cls}`}
                  >
                    <span className="font-mono-nums absolute right-3 top-2 text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {idx + 1}
                    </span>
                    <div lang="ja" className="font-jp text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {opt.form}
                    </div>
                    <div lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {opt.reading}
                    </div>
                    {pickedForm !== null && (
                      <div className="mt-1.5 text-[11px] font-semibold">
                        {opt.side === 'intransitive'
                          ? isKo ? '자동사 (〜が)' : 'Intransitive (〜が)'
                          : isKo ? '타동사 (〜を)' : 'Transitive (〜を)'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {pickedForm !== null && (
              <div className="mt-5 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {pickedForm === current.correctForm
                        ? isKo ? '정확합니다!' : 'Correct!'
                        : isKo
                          ? `정답은 「${current.correctForm} (${current.correctReading})」입니다.`
                          : `Correct verb: ${current.correctForm} (${current.correctReading})`}
                    </p>
                    <p lang="ja" className="font-jp mt-1 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {current.sentenceFullJa}
                    </p>
                  </div>
                  <AudioButton text={current.sentenceFullJa} compact />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? current.pair.noteKo : current.pair.noteEn}
                </p>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    data-testid="transitivity-next-btn"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                  >
                    {isKo ? '다음 문제 (Enter)' : 'Next Pair (Enter)'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-sm text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24]">
            {isKo ? '선택한 필터에 해당하는 동사 짝이 없습니다.' : 'No verb pairs matched this filter.'}
          </div>
        )
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredPairs.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
            >
              <div className="flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                <span className="font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                  {isKo ? TRANSITIVITY_PATTERN_META[p.pattern].labelKo : TRANSITIVITY_PATTERN_META[p.pattern].labelEn}
                </span>
                <span className="font-mono-nums">{p.level}</span>
              </div>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-lg bg-[#F9F8F6] p-2.5 dark:bg-[#222630]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                      {isKo ? '자동사 · 〜が' : 'Intrans. · 〜が'}
                    </span>
                    <AudioButton text={p.intransitive.exampleJa} compact />
                  </div>
                  <div lang="ja" className="font-jp mt-1 text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {p.intransitive.form}{' '}
                    <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                      {p.intransitive.reading}
                    </span>
                  </div>
                  <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? p.intransitive.meaningKo : p.intransitive.meaningEn}
                  </div>
                  <div lang="ja" className="font-jp mt-1 text-[11px] text-[#1C1B19] dark:text-[#F2F0EC]">
                    {p.intransitive.exampleJa}
                  </div>
                </div>
                <div className="rounded-lg bg-[#F9F8F6] p-2.5 dark:bg-[#222630]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-[#C83E2B] dark:text-[#E56A57]">
                      {isKo ? '타동사 · 〜を' : 'Trans. · 〜を'}
                    </span>
                    <AudioButton text={p.transitive.exampleJa} compact />
                  </div>
                  <div lang="ja" className="font-jp mt-1 text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {p.transitive.form}{' '}
                    <span className="text-xs font-normal text-[#5C5952] dark:text-[#A4A9B4]">
                      {p.transitive.reading}
                    </span>
                  </div>
                  <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? p.transitive.meaningKo : p.transitive.meaningEn}
                  </div>
                  <div lang="ja" className="font-jp mt-1 text-[11px] text-[#1C1B19] dark:text-[#F2F0EC]">
                    {p.transitive.exampleJa}
                  </div>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? p.noteKo : p.noteEn}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
