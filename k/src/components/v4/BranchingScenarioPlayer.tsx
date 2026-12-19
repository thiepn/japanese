import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, MessageSquare, RotateCcw, Search } from 'lucide-react';
import type {
  BranchingScenario,
  PracticalExpression,
  ScenarioDomain,
  SituationalScenario,
} from '../../types/content';
import { AudioButton } from '../AudioButton';

interface BranchingScenarioPlayerProps {
  isKo: boolean;
  scenarios: SituationalScenario[];
  branchingScenarios: BranchingScenario[];
  expressions: PracticalExpression[];
  completedBranchingIds: string[];
  bookmarkedExpressionIds: string[];
  onCompleteBranching: (id: string) => void;
  onToggleBookmark: (expressionId: string) => void;
}

const DOMAIN_META: Record<ScenarioDomain, { en: string; ko: string }> = {
  everyday: { en: 'Everyday Life', ko: '일상 생활' },
  travel: { en: 'Travel & Transit', ko: '여행·교통' },
  social: { en: 'Social & Dining', ko: '사교·식당' },
  academic: { en: 'Academic & Campus', ko: '학업·대학' },
  professional: { en: 'Workplace & Business', ko: '직장·비즈니스' },
};

export const BranchingScenarioPlayer: React.FC<BranchingScenarioPlayerProps> = ({
  isKo,
  scenarios,
  branchingScenarios,
  expressions,
  completedBranchingIds,
  bookmarkedExpressionIds,
  onCompleteBranching,
  onToggleBookmark,
}) => {
  const [mode, setMode] = useState<'branching' | 'scenarios'>('branching');
  const [domainFilter, setDomainFilter] = useState<ScenarioDomain | 'all'>('all');
  const [query, setQuery] = useState('');

  const [activeBrId, setActiveBrId] = useState<string>(branchingScenarios[0]?.id || '');
  const [turnIndex, setTurnIndex] = useState(0);
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState<number | null>(null);
  const [optimalCount, setOptimalCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const [activeScnId, setActiveScnId] = useState<string>(scenarios[0]?.id || '');

  const filteredBranching = useMemo(
    () =>
      domainFilter === 'all'
        ? branchingScenarios
        : branchingScenarios.filter((b) => b.domain === domainFilter),
    [branchingScenarios, domainFilter]
  );

  const activeBr = useMemo(
    () => filteredBranching.find((b) => b.id === activeBrId) || filteredBranching[0] || branchingScenarios[0] || null,
    [filteredBranching, activeBrId, branchingScenarios]
  );

  const filteredScenarios = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scenarios.filter((s) => {
      if (domainFilter !== 'all' && s.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        s.titleEn.toLowerCase().includes(q) ||
        s.titleKo.includes(q) ||
        s.summaryEn.toLowerCase().includes(q) ||
        s.summaryKo.includes(q)
      );
    });
  }, [scenarios, domainFilter, query]);

  const activeScn = useMemo(
    () => filteredScenarios.find((s) => s.id === activeScnId) || filteredScenarios[0] || null,
    [filteredScenarios, activeScnId]
  );

  const expressionsById = useMemo(
    () => new Map(expressions.map((e) => [e.id, e])),
    [expressions]
  );

  const selectBranching = (id: string) => {
    setActiveBrId(id);
    setTurnIndex(0);
    setSelectedChoiceIdx(null);
    setOptimalCount(0);
    setFinished(false);
  };

  const currentTurn = activeBr?.turns[turnIndex] || null;
  const chosenOption =
    currentTurn && selectedChoiceIdx !== null ? currentTurn.options[selectedChoiceIdx] : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('branching')}
            data-testid="scenarios-mode-branching"
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium ${
              mode === 'branching'
                ? 'bg-[#C83E2B] text-white'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo
              ? `실전 분기 대화 (${branchingScenarios.length})`
              : `Branching Dialogues (${branchingScenarios.length})`}
          </button>
          <button
            type="button"
            onClick={() => setMode('scenarios')}
            data-testid="scenarios-mode-directory"
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium ${
              mode === 'scenarios'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo
              ? `상황별 실전 시나리오 (${scenarios.length})`
              : `Situational Scenarios (${scenarios.length})`}
          </button>
        </div>

        <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          {isKo
            ? '결정론적 집필 대화 엔진 · 런타임 AI 미사용'
            : 'Deterministic authored dialogue — no runtime AI'}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setDomainFilter('all')}
          className={`rounded-lg px-3 py-1 text-xs font-medium ${
            domainFilter === 'all'
              ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
              : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
          }`}
        >
          {isKo ? '전체 영역' : 'All Domains'}
        </button>
        {(Object.keys(DOMAIN_META) as ScenarioDomain[]).map((dom) => (
          <button
            key={dom}
            type="button"
            onClick={() => setDomainFilter(dom)}
            className={`rounded-lg px-3 py-1 text-xs font-medium ${
              domainFilter === dom
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? DOMAIN_META[dom].ko : DOMAIN_META[dom].en}
          </button>
        ))}
      </div>

      {mode === 'branching' ? (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1 lg:col-span-5">
            {filteredBranching.map((br) => {
              const selected = activeBr?.id === br.id;
              const isDone = completedBranchingIds.includes(br.id);
              return (
                <button
                  key={br.id}
                  type="button"
                  data-testid={`branching-item-${br.id}`}
                  onClick={() => selectBranching(br.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:border-[#E86F5B] dark:bg-[#E86F5B]/10'
                      : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    <span>
                      CEFR {br.level} · {isKo ? DOMAIN_META[br.domain].ko : DOMAIN_META[br.domain].en}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 font-medium text-[#2E7D5B] dark:text-[#4EA87E]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {isKo ? '완료' : 'Done'}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? br.titleKo : br.titleEn}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? br.setupKo : br.setupEn}
                  </p>
                </button>
              );
            })}
          </div>

          {activeBr && (
            <div className="space-y-4 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
                <div>
                  <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    CEFR {activeBr.level} · {isKo ? DOMAIN_META[activeBr.domain].ko : DOMAIN_META[activeBr.domain].en}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? activeBr.titleKo : activeBr.titleEn}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? activeBr.setupKo : activeBr.setupEn}
                  </p>
                </div>
                <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? `턴 ${Math.min(turnIndex + 1, activeBr.turns.length)}/${activeBr.turns.length}` : `Turn ${Math.min(turnIndex + 1, activeBr.turns.length)}/${activeBr.turns.length}`}
                </span>
              </div>

              {finished || !currentTurn ? (
                <div className="space-y-4 py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E7D5B]" aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '실전 시나리오 완료' : 'Dialogue Complete'}
                  </h4>
                  <p className="font-mono-nums text-xl font-bold text-[#2E7D5B] dark:text-[#4EA87E]">
                    {optimalCount} / {activeBr.turns.length} {isKo ? '최적 응답 선택' : 'optimal choices'}
                  </p>
                  <button
                    type="button"
                    onClick={() => selectBranching(activeBr.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A57]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {isKo ? '처음부터 다시 연습' : 'Replay Dialogue'}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl bg-[#F9F8F6] p-4 dark:bg-[#222630]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                          {currentTurn.speaker}
                        </p>
                        <p lang="ja" className="font-jp mt-1.5 text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {currentTurn.promptJa}
                        </p>
                      </div>
                      <AudioButton text={currentTurn.promptJa} compact />
                    </div>
                    <p className="mt-2 border-t border-[#E5E1D9] pt-2 text-xs text-[#5C5952] dark:border-[#2C313E] dark:text-[#A4A9B4]">
                      {isKo ? currentTurn.promptKo : currentTurn.promptEn}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? '상황과 격식에 가장 알맞은 일본어 응답을 선택하세요:' : 'Choose the most natural, register-appropriate response:'}
                    </p>
                    {currentTurn.options.map((ch, idx) => {
                      const picked = selectedChoiceIdx === idx;
                      let tone =
                        'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]';
                      if (selectedChoiceIdx !== null) {
                        if (ch.quality === 'optimal') tone = 'border-[#2E7D5B] bg-[#2E7D5B]/10';
                        else if (picked) tone = 'border-[#C83E2B] bg-[#C83E2B]/10';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={selectedChoiceIdx !== null}
                          data-testid={`branching-choice-${idx}`}
                          onClick={() => {
                            setSelectedChoiceIdx(idx);
                            if (ch.quality === 'optimal') setOptimalCount((c) => c + 1);
                          }}
                          className={`w-full rounded-xl border p-3.5 text-left transition-colors ${tone}`}
                        >
                          <p lang="ja" className="font-jp text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {ch.ja}
                          </p>
                          <p lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            {ch.reading}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {chosenOption && (
                    <div className="space-y-3 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 text-xs dark:border-[#2C313E] dark:bg-[#222630]">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-semibold ${
                            chosenOption.quality === 'optimal'
                              ? 'text-[#2E7D5B] dark:text-[#4EA87E]'
                              : 'text-[#C83E2B] dark:text-[#E86F5B]'
                          }`}
                        >
                          {chosenOption.quality === 'optimal'
                            ? isKo ? '최적 응답 (자연스럽고 격식에 맞음)' : 'Optimal choice (natural & appropriate)'
                            : chosenOption.quality === 'awkward'
                              ? isKo ? '어색한 표현 (주의 필요)' : 'Awkward in this context'
                              : isKo ? '격식 부적절 (실례될 수 있음)' : 'Impolite / wrong register'}
                        </span>
                        <AudioButton text={chosenOption.ja} reading={chosenOption.reading} compact />
                      </div>
                      <p className="leading-relaxed text-[#1C1B19] dark:text-[#F2F0EC]">
                        {isKo ? chosenOption.feedbackKo : chosenOption.feedbackEn}
                      </p>
                      {chosenOption.replyJa && (
                        <p lang="ja" className="font-jp rounded bg-white px-3 py-2 text-xs text-[#27496D] dark:bg-[#1A1D24] dark:text-[#6B9FD4]">
                          {currentTurn.speaker}: 「{chosenOption.replyJa}」
                        </p>
                      )}
                      <button
                        type="button"
                        data-testid="branching-next-turn-btn"
                        onClick={() => {
                          if (turnIndex + 1 >= activeBr.turns.length) {
                            setFinished(true);
                            onCompleteBranching(activeBr.id);
                          } else {
                            setTurnIndex((i) => i + 1);
                            setSelectedChoiceIdx(null);
                          }
                        }}
                        className="w-full rounded-lg bg-[#27496D] py-2 font-medium text-white hover:bg-[#1E3A57]"
                      >
                        {turnIndex + 1 >= activeBr.turns.length
                          ? isKo ? '시나리오 완료' : 'Finish Scenario'
                          : isKo ? '다음 턴으로' : 'Next Turn'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isKo ? '60개 실전 상황 검색...' : 'Search 60 situational scenarios...'}
                className="w-full rounded-lg border border-[#E5E1D9] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              />
            </div>

            <div className="max-h-[520px] space-y-2 overflow-y-auto pr-1">
              {filteredScenarios.map((scn) => {
                const selected = activeScn?.id === scn.id;
                return (
                  <button
                    key={scn.id}
                    type="button"
                    onClick={() => setActiveScnId(scn.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      selected
                        ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:border-[#E86F5B] dark:bg-[#E86F5B]/10'
                        : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      <span>{isKo ? DOMAIN_META[scn.domain].ko : DOMAIN_META[scn.domain].en}</span>
                      <span className="font-mono-nums">{scn.level}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? scn.titleKo : scn.titleEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {activeScn && (
            <div className="space-y-4 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-7">
              <div className="border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
                <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  CEFR {activeScn.level} · {isKo ? DOMAIN_META[activeScn.domain].ko : DOMAIN_META[activeScn.domain].en} ·{' '}
                  {activeScn.keyFunctions.join(' · ')}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? activeScn.titleKo : activeScn.titleEn}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? activeScn.summaryKo : activeScn.summaryEn}
                </p>
              </div>

              {activeScn.expressionIds.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '연결된 실용 표현 (북마크 가능)' : 'Linked Practical Expressions'}
                  </p>
                  {activeScn.expressionIds.map((eid) => {
                    const exp = expressionsById.get(eid);
                    if (!exp) return null;
                    const saved = bookmarkedExpressionIds.includes(exp.id);
                    return (
                      <div
                        key={eid}
                        className="flex items-start justify-between gap-3 rounded-xl bg-[#F9F8F6] p-3.5 dark:bg-[#222630]"
                      >
                        <div>
                          <p lang="ja" className="font-jp text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {exp.ja}
                          </p>
                          <p lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                            {exp.reading} · {exp.register}
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                            {isKo ? exp.meaningKo : exp.meaningEn}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                            {isKo ? exp.usageNoteKo : exp.usageNoteEn}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <AudioButton text={exp.ja} reading={exp.reading} compact />
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(exp.id)}
                            aria-label={isKo ? '북마크' : 'Bookmark'}
                            className={`rounded border p-1.5 ${
                              saved
                                ? 'border-[#C83E2B] bg-[#C83E2B]/10 text-[#C83E2B]'
                                : 'border-[#E5E1D9] text-[#5C5952] dark:border-[#2C313E] dark:text-[#A4A9B4]'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
