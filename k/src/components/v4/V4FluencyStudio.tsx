import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import type { LexicalEntry, PracticalExpression, SituationalScenario } from '../../types/content';
import type { MemoryTarget } from '../../types/learner';
import {
  buildContextualProductionDrills,
  buildDelayedTransferChallenges,
  LEXICAL_ERROR_CORRECTION_DRILLS,
  PARAPHRASE_DRILLS,
} from '../../engine/fluencyPathways';
import { convertRomajiImeLive, finalizeAutoImeSubmission } from '../../engine/qolHelpers';
import { useKotoba } from '../../context/KotobaContext';
import { AudioButton } from '../AudioButton';

interface V4FluencyStudioProps {
  isKo: boolean;
  expressions: PracticalExpression[];
  scenarios: SituationalScenario[];
  targets: MemoryTarget[];
  vocabById: Map<string, LexicalEntry>;
  onInspectWord: (lexemeId: string) => void;
}

type StudioMode = 'production' | 'paraphrase' | 'error-correction' | 'delayed-transfer';

export const V4FluencyStudio: React.FC<V4FluencyStudioProps> = ({
  isKo,
  expressions,
  scenarios,
  targets,
  vocabById,
  onInspectWord,
}) => {
  const { preferences, updatePreferences } = useKotoba();
  const [mode, setMode] = useState<StudioMode>('production');
  const [autoIme, setAutoIme] = useState(() => preferences.autoImeEnabled !== false);
  const [isComposing, setIsComposing] = useState(false);

  useEffect(() => {
    setAutoIme(preferences.autoImeEnabled !== false);
  }, [preferences.autoImeEnabled]);

  // 1. Contextual Production
  const prodItems = useMemo(
    () => buildContextualProductionDrills(expressions, scenarios, 'all', 12),
    [expressions, scenarios]
  );
  const [prodIdx, setProdIdx] = useState(0);
  const [prodInput, setProdInput] = useState('');
  const [prodRevealed, setProdRevealed] = useState(false);

  // 2. Controlled Paraphrase
  const [paraIdx, setParaIdx] = useState(0);
  const [paraDraft, setParaDraft] = useState('');
  const [paraRevealed, setParaRevealed] = useState(false);

  // 3. Lexical Error Correction
  const [errIdx, setErrIdx] = useState(0);
  const [errPicked, setErrPicked] = useState<string | null>(null);
  const [errScore, setErrScore] = useState(0);

  // 4. Delayed Transfer
  const transferItems = useMemo(
    () => buildDelayedTransferChallenges(targets, vocabById, new Date(), 10),
    [targets, vocabById]
  );
  const [revealedTransfer, setRevealedTransfer] = useState<Set<string>>(new Set());

  const currentProd = prodItems[prodIdx % Math.max(1, prodItems.length)];
  const currentPara = PARAPHRASE_DRILLS[paraIdx % PARAPHRASE_DRILLS.length];
  const currentErr = LEXICAL_ERROR_CORRECTION_DRILLS[errIdx % LEXICAL_ERROR_CORRECTION_DRILLS.length];

  const prodMatched = useMemo(() => {
    if (!currentProd || !prodInput.trim()) return false;
    const norm = prodInput.trim().replace(/[。、！!？?\s]/g, '');
    return currentProd.acceptedForms.some(
      (f) => f.replace(/[。、！!？?\s]/g, '') === norm
    );
  }, [currentProd, prodInput]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['production', isKo ? '상황 산출 훈련' : 'Contextual Production'],
              ['paraphrase', isKo ? '문체·연어 바꿔쓰기' : 'Controlled Paraphrase'],
              ['error-correction', isKo ? '어휘·연어 오류 교정' : 'Error Correction'],
              ['delayed-transfer', isKo ? '지연 문맥 전이' : 'Delayed Transfer'],
            ] as [StudioMode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-testid={`fluency-mode-${id}`}
              onClick={() => setMode(id)}
              className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium ${
                mode === id
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
          {isKo
            ? '능동 유창성 스튜디오는 자가 비교·산출 연습으로 FSRS 독립 회상 정착을 왜곡하지 않습니다.'
            : 'Active Fluency drills support productive fluency without corrupting FSRS independent recall.'}
        </p>
      </div>

      {/* 1. Contextual Production */}
      {mode === 'production' && currentProd && (
        <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
          <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span>
              CEFR {currentProd.expression.level} · {currentProd.expression.register}
            </span>
            <span className="font-mono-nums">
              {(prodIdx % prodItems.length) + 1} / {prodItems.length}
            </span>
          </div>
          <div className="rounded-xl bg-[#F9F8F6] p-4 dark:bg-[#222630]">
            <p className="text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
              {isKo ? currentProd.scenarioTitleKo : currentProd.scenarioTitleEn}
            </p>
            <p className="mt-1.5 text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? currentProd.expression.meaningKo : currentProd.expression.meaningEn}
            </p>
            <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? currentProd.expression.meaningEn : currentProd.expression.meaningKo}
            </p>
          </div>

          <div className="space-y-1.5">
            <input
              type="text"
              value={prodInput}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={(e) => {
                setIsComposing(false);
                setProdInput(e.currentTarget.value);
              }}
              onChange={(e) =>
                setProdInput(
                  autoIme ? convertRomajiImeLive(e.target.value, 'hiragana', isComposing) : e.target.value
                )
              }
              placeholder={
                autoIme
                  ? isKo
                    ? '로마자를 입력하면 히라가나로 자동 변환됩니다...'
                    : 'Type Romaji for live Hiragana or use Japanese IME...'
                  : isKo
                    ? '일본어 표현을 직접 입력해 보세요...'
                    : 'Type the natural Japanese expression...'
              }
              className="font-jp w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3.5 py-2.5 text-base text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            />
            <div className="flex justify-end">
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <input
                  type="checkbox"
                  checked={autoIme}
                  onChange={(e) => {
                    const next = e.target.checked;
                    setAutoIme(next);
                    void updatePreferences({ autoImeEnabled: next });
                  }}
                  className="accent-[#27496D]"
                />
                {isKo ? 'あ 자동 가나 IME' : 'あ Auto-IME'}
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (autoIme) setProdInput((v) => finalizeAutoImeSubmission(v, 'hiragana'));
                setProdRevealed(true);
              }}
              className="rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57]"
            >
              {isKo ? '모범 표현 확인' : 'Check Model Expression'}
            </button>
            <button
              type="button"
              onClick={() => {
                setProdIdx((i) => i + 1);
                setProdInput('');
                setProdRevealed(false);
              }}
              className="rounded-lg border border-[#E5E1D9] px-4 py-2 text-xs font-medium text-[#1C1B19] dark:border-[#2C313E] dark:text-[#F2F0EC]"
            >
              {isKo ? '다음 상황' : 'Next Situation'}
            </button>
          </div>

          {prodRevealed && (
            <div className="space-y-2 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className={`text-xs font-semibold ${prodMatched ? 'text-[#2E7D5B]' : 'text-[#27496D] dark:text-[#6B9FD4]'}`}>
                    {prodMatched
                      ? isKo ? '정확히 일치합니다!' : 'Exact match!'
                      : isKo ? '모범 일본어 표현과 비교해 보세요' : 'Compare against the natural Japanese model'}
                  </p>
                  <p lang="ja" className="font-jp mt-1 text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {currentProd.expression.ja}
                  </p>
                  <p lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {currentProd.expression.reading}
                  </p>
                </div>
                <AudioButton
                  text={currentProd.expression.ja}
                  reading={currentProd.expression.reading}
                  compact
                />
              </div>
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? currentProd.expression.usageNoteKo : currentProd.expression.usageNoteEn}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. Controlled Paraphrasing */}
      {mode === 'paraphrase' && (
        <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
          <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span>
              CEFR {currentPara.level} · {currentPara.direction}
            </span>
            <span className="font-mono-nums">
              {(paraIdx % PARAPHRASE_DRILLS.length) + 1} / {PARAPHRASE_DRILLS.length}
            </span>
          </div>

          <div className="rounded-xl bg-[#F9F8F6] p-4 dark:bg-[#222630]">
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '원문' : 'Source sentence'}
            </p>
            <p lang="ja" className="font-jp mt-1 text-xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
              {currentPara.sourceJa}
            </p>
            <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? currentPara.sourceKo : currentPara.sourceEn}
            </p>
            <p className="mt-2.5 text-sm font-semibold text-[#C83E2B] dark:text-[#E86F5B]">
              {isKo ? currentPara.goalKo : currentPara.goalEn}
            </p>
          </div>

          <div className="space-y-1.5">
            <textarea
              rows={2}
              value={paraDraft}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={(e) => {
                setIsComposing(false);
                setParaDraft(e.currentTarget.value);
              }}
              onChange={(e) =>
                setParaDraft(
                  autoIme ? convertRomajiImeLive(e.target.value, 'hiragana', isComposing) : e.target.value
                )
              }
              placeholder={
                autoIme
                  ? isKo
                    ? '로마자 자동 가나 변환 켜짐 · 자연스럽게 바꿔 써 보세요...'
                    : 'Auto-IME active · draft your rephrased Japanese sentence...'
                  : isKo
                    ? '더 자연스럽거나 격식에 맞는 일본어로 바꿔 써 보세요...'
                    : 'Draft your rephrased Japanese sentence...'
              }
              className="font-jp w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] p-3 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            />
            <div className="flex justify-end">
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <input
                  type="checkbox"
                  checked={autoIme}
                  onChange={(e) => {
                    const next = e.target.checked;
                    setAutoIme(next);
                    void updatePreferences({ autoImeEnabled: next });
                  }}
                  className="accent-[#27496D]"
                />
                {isKo ? 'あ 자동 가나 IME' : 'あ Auto-IME'}
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                if (autoIme) setParaDraft((v) => finalizeAutoImeSubmission(v, 'hiragana'));
                setParaRevealed(true);
              }}
              className="rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57]"
            >
              {isKo ? '모범 답안과 비교 (자가 평가)' : 'Reveal Model Paraphrase (Self-Assess)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setParaIdx((i) => i + 1);
                setParaDraft('');
                setParaRevealed(false);
              }}
              className="rounded-lg border border-[#E5E1D9] px-4 py-2 text-xs font-medium text-[#1C1B19] dark:border-[#2C313E] dark:text-[#F2F0EC]"
            >
              {isKo ? '다음 과제' : 'Next Prompt'}
            </button>
          </div>

          {paraRevealed && (
            <div className="space-y-2.5 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
              {currentPara.modelAnswers.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p lang="ja" className="font-jp text-base font-bold text-[#2E7D5B] dark:text-[#4EA87E]">
                        {m.ja}
                      </p>
                      <p lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {m.reading}
                      </p>
                    </div>
                    <AudioButton text={m.ja} reading={m.reading} compact />
                  </div>
                  <p className="text-xs text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? m.noteKo : m.noteEn}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. Deterministic Lexical Error Correction */}
      {mode === 'error-correction' && (
        <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
          <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span>
              CEFR {currentErr.level} · {currentErr.errorType}
            </span>
            <span className="font-mono-nums">
              {(errIdx % LEXICAL_ERROR_CORRECTION_DRILLS.length) + 1} / {LEXICAL_ERROR_CORRECTION_DRILLS.length} ·{' '}
              {isKo ? `정답 ${errScore}` : `Score ${errScore}`}
            </span>
          </div>

          <div className="rounded-xl bg-[#F9F8F6] p-4 dark:bg-[#222630]">
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? currentErr.contextKo : currentErr.contextEn}
            </p>
            <p lang="ja" className="font-jp mt-2 text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {currentErr.flawedSentenceJa}
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#C83E2B] dark:text-[#E86F5B]">
              {isKo
                ? `오류 부분 「${currentErr.flawedPart}」을 가장 자연스럽게 고치세요:`
                : `Fix "${currentErr.flawedPart}" with the natural Japanese wording:`}
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {currentErr.options.map((opt) => {
              const picked = errPicked === opt;
              const correct = opt === currentErr.correctOption;
              let tone =
                'border-[#E5E1D9] bg-white text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]';
              if (errPicked) {
                if (correct) tone = 'border-[#2E7D5B] bg-[#2E7D5B]/10 text-[#2E7D5B] dark:text-[#4EA87E]';
                else if (picked) tone = 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={errPicked !== null}
                  onClick={() => {
                    setErrPicked(opt);
                    if (opt === currentErr.correctOption) setErrScore((s) => s + 1);
                  }}
                  className={`font-jp rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${tone}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {errPicked && (
            <div className="space-y-3 rounded-xl bg-[#F9F8F6] p-4 text-xs dark:bg-[#222630]">
              <p className="leading-relaxed text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? currentErr.explanationKo : currentErr.explanationEn}
              </p>
              <button
                type="button"
                onClick={() => {
                  setErrIdx((i) => i + 1);
                  setErrPicked(null);
                }}
                className="w-full rounded-lg bg-[#27496D] py-2 font-medium text-white hover:bg-[#1E3A57]"
              >
                {isKo ? '다음 교정 문제' : 'Next Error-Correction Item'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. Delayed Transfer (Alternative Contexts >24h later) */}
      {mode === 'delayed-transfer' && (
        <div className="space-y-4">
          {transferItems.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E1D9] bg-white p-6 text-center dark:border-[#2C313E] dark:bg-[#1A1D24]">
              <Sparkles className="mx-auto h-8 w-8 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              <h4 className="mt-2 font-display text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '아직 24시간 이상 경과한 복습 어휘가 없습니다' : 'No Delayed Transfer Items Ready Yet'}
              </h4>
              <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? 'FSRS로 학습한 어휘가 24시간 이상 지난 뒤, 학습한 의미에 맞는 예문 문맥에서 전이 이해력을 점검합니다.'
                  : 'Once your studied vocabulary has aged >24 hours in FSRS, eligible alternate contexts for the studied sense appear here to practice transfer.'}
              </p>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {transferItems.map((item) => {
                const isOpen = revealedTransfer.has(item.entry.id);
                const sense=item.entry.senses.find(s=>s.index===item.senseIndex);
                const german=preferences.uiLanguage==='de';
                return (
                  <div
                    key={item.entry.id}
                    className="rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      <span>{item.entry.level || 'Ref'}</span>
                      <span className="font-mono-nums">
                        {item.daysSinceLastReview}d {isKo ? '전 복습' : 'since last review'}
                      </span>
                    </div>
                    <p lang="ja" className="font-jp mt-2 text-base font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                      {item.exampleJa}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedTransfer((prev) => {
                            const next = new Set(prev);
                            if (next.has(item.entry.id)) next.delete(item.entry.id);
                            else next.add(item.entry.id);
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                      >
                        <RefreshCw className="h-3 w-3" aria-hidden="true" />
                        {isOpen ? (isKo ? '해석 숨기기' : 'Hide Answer') : (isKo ? '뜻·어휘 확인' : 'Check Meaning & Word')}
                      </button>
                      <AudioButton text={item.exampleJa} compact />
                    </div>
                    {isOpen && (
                      <div className="mt-2.5 space-y-1 border-t border-[#E5E1D9] pt-2.5 text-xs dark:border-[#2C313E]">
                        <p className="text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? item.exampleKo || item.exampleEn : german ? item.exampleDe || item.exampleEn : item.exampleEn}</p>
                        <button
                          type="button"
                          onClick={() => onInspectWord(item.entry.id)}
                          className="inline-flex items-center gap-1 font-semibold text-[#C83E2B] hover:underline dark:text-[#E86F5B]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.entry.primaryForm} ({item.entry.primaryReading}) —{' '}
                          {isKo
                            ? sense?.ko?.[0] || sense?.en?.[0]
                            : german ? sense?.de || sense?.en?.[0] : sense?.en?.[0]}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
