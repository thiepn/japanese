import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Columns2,
  Eye,
  PenTool,
  Play,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import type { CEFRLevel, KanjiEntry } from '../../types/content';
import { useKotoba } from '../../context/KotobaContext';
import { contentService } from '../../services/contentLoader';
import {
  VISUAL_TWIN_CLUSTERS,
  buildVisualTwinQuiz,
  computeVisualTwinDiff,
  getAllKeiseiSeriesHydrated,
} from '../../engine/kanjiRetention';
import { HandwritingCanvas } from '../HandwritingCanvas';

const BANDS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

/* =========================================================================
 * 1. Keisei Phonetic Sound-Sibling Explorer
 * ========================================================================= */
export const KeiseiPhoneticExplorer: React.FC = () => {
  const { preferences, setInspectedKanjiLiteral, launchStudy } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';
  const [query, setQuery] = useState('');

  const allSeries = useMemo(
    () => getAllKeiseiSeriesHydrated(contentService.kanjiByLiteral),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [contentService.kanjiByLiteral.size]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSeries;
    return allSeries.filter(
      (item) =>
        item.series.phonetic.includes(q) ||
        item.series.primaryOnYomi.some((o) => o.toLowerCase().includes(q)) ||
        item.series.koreanHangul.some((h) => h.includes(q)) ||
        item.series.coreMeaningEn.toLowerCase().includes(q) ||
        item.series.coreMeaningKo.includes(q) ||
        item.siblings.some((s) => s.kanji.literal.includes(q))
    );
  }, [allSeries, query]);

  const [selectedPhonetic, setSelectedPhonetic] = useState<string>(allSeries[0]?.series.phonetic || '青');
  const active = useMemo(
    () => filtered.find((s) => s.series.phonetic === selectedPhonetic) || filtered[0] || null,
    [filtered, selectedPhonetic]
  );

  const regularMembers = useMemo(() => active?.siblings.filter((s) => s.regular) || [], [active]);
  const exceptionMembers = useMemo(() => active?.siblings.filter((s) => !s.regular) || [], [active]);

  return (
    <div data-testid="keisei-explorer" className="grid gap-5 lg:grid-cols-[310px_1fr]">
      {/* Left: Filterable Series Index */}
      <div className="flex flex-col rounded-xl border border-[#E5E1D9] bg-white p-3.5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5C5952]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isKo ? '성부, 음독(セイ), 한자음 검색...' : 'Filter phonetic, On’yomi, kanji...'}
            className="w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] py-2 pl-8 pr-3 text-xs text-[#1C1B19] placeholder:text-[#5C5952] focus:border-[#27496D] focus:outline-none dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
          <span className="font-mono-nums">
            {isKo ? `${filtered.length}개 성부 계열` : `${filtered.length} phonetic series`}
          </span>
          <span>{isKo ? '규칙률 순/규모 순' : 'Sorted by yield'}</span>
        </div>
        <div className="mt-2 max-h-[480px] space-y-1.5 overflow-y-auto pr-1">
          {filtered.map((item) => {
            const isSelected = active?.series.phonetic === item.series.phonetic;
            return (
              <button
                key={item.series.phonetic}
                type="button"
                onClick={() => setSelectedPhonetic(item.series.phonetic)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? 'border-[#27496D] bg-[#27496D]/8 dark:border-[#6B9FD4] dark:bg-[#6B9FD4]/12'
                    : 'border-transparent bg-[#F9F8F6] hover:border-[#E5E1D9] dark:bg-[#222630] dark:hover:border-[#2C313E]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span lang="ja" className="font-jp text-xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {item.series.phonetic}
                  </span>
                  <div className="min-w-0">
                    <div lang="ja" className="font-jp truncate text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                      {item.series.primaryOnYomi.join('・')}
                    </div>
                    <div className="truncate text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo
                        ? `${item.series.coreMeaningKo}${preferences.hanjaBridgeEnabled && item.series.koreanHangul.length ? ` · ${item.series.koreanHangul.join('/')}` : ''}`
                        : item.series.coreMeaningEn}
                    </div>
                  </div>
                </div>
                <div className="shrink-0 text-right font-mono-nums">
                  <div className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">{item.siblings.length}</div>
                  <div className={`text-[10px] ${item.regularityPct >= 80 ? 'text-[#2E7D5B] dark:text-[#4FB286]' : 'text-[#5C5952] dark:text-[#A4A9B4]'}`}>
                    {item.regularityPct}%
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Interactive Sound-Sibling Workbench */}
      {active ? (
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] dark:border-[#2C313E] dark:bg-[#222630]">
                <span lang="ja" className="font-jp text-4xl font-bold text-[#27496D] dark:text-[#6B9FD4]">
                  {active.series.phonetic}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h3 lang="ja" className="font-jp text-xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {active.series.primaryOnYomi.join('・')}
                  </h3>
                  <span className="font-mono-nums text-xs font-semibold text-[#2E7D5B] dark:text-[#4FB286]">
                    {active.regularCount}/{active.siblings.length} ({active.regularityPct}% {isKo ? '규칙 일치' : 'regular'})
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? active.series.noteKo : active.series.noteEn}
                </p>
                {preferences.hanjaBridgeEnabled && active.series.koreanHangul.length > 0 && (
                  <p className="mt-1 text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">
                    {isKo
                      ? `한국 한자음 대응: ${active.series.koreanHangul.join(', ')}`
                      : `Korean Hanja counterpart: ${active.series.koreanHangul.join(', ')}`}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                launchStudy({
                  mode: 'kanji-lesson',
                  titleEn: `Phonetic Family: ${active.series.phonetic} (${active.series.primaryOnYomi.join('・')})`,
                  titleKo: `성부 계열 훈련: ${active.series.phonetic} (${active.series.primaryOnYomi.join('・')})`,
                  entityType: 'kanji',
                  kanjiIds: active.siblings.map((s) => s.kanji.id).slice(0, 12),
                  practiceOnly: true,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318] whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {isKo ? '이 계열 집중 훈련' : 'Drill Sound Family'}
            </button>
          </div>

          {/* Regular Siblings */}
          <div className="mt-5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2E7D5B] dark:text-[#4FB286]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isKo
                  ? `규칙 음독 형제 (${regularMembers.length}자)`
                  : `Regular Sound Siblings (${regularMembers.length})`}
              </span>
            </div>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {regularMembers.map(({ kanji, matchedOnYomi }) => {
                const semantics = kanji.components.filter((c) => c !== active.series.phonetic && c !== kanji.literal);
                return (
                  <button
                    key={kanji.literal}
                    type="button"
                    onClick={() => setInspectedKanjiLiteral(kanji.literal)}
                    className="flex items-start gap-3 rounded-xl border border-[#2E7D5B]/35 bg-[#2E7D5B]/5 p-3 text-left transition-colors hover:border-[#C83E2B] dark:bg-[#4EA87E]/10"
                  >
                    <span lang="ja" className="font-jp text-3xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {kanji.literal}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-1">
                        <span lang="ja" className="font-jp text-xs font-bold text-[#2E7D5B] dark:text-[#4FB286]">
                          {matchedOnYomi || kanji.onYomi[0]}
                        </span>
                        <span className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {kanji.band}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                        {isKo ? kanji.meaningsKo[0] || kanji.meaningsEn[0] : kanji.meaningsEn[0]}
                      </div>
                      {semantics.length > 0 && (
                        <div className="mt-1 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? '의부: ' : 'Meaning part: '}
                          <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                            {semantics.slice(0, 3).join(' ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exception Siblings */}
          {exceptionMembers.length > 0 && (
            <div className="mt-5 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C83E2B] dark:text-[#E56A57]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isKo
                    ? `음독 예외 — 별도 주의 (${exceptionMembers.length}자)`
                    : `Reading Exceptions to Watch (${exceptionMembers.length})`}
                </span>
              </div>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {exceptionMembers.map(({ kanji }) => (
                  <button
                    key={kanji.literal}
                    type="button"
                    onClick={() => setInspectedKanjiLiteral(kanji.literal)}
                    className="flex items-start gap-3 rounded-xl border border-[#C83E2B]/35 bg-[#C83E2B]/5 p-3 text-left transition-colors hover:border-[#27496D] dark:bg-[#C83E2B]/10"
                  >
                    <span lang="ja" className="font-jp text-3xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {kanji.literal}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-1">
                        <span lang="ja" className="font-jp text-xs font-bold text-[#C83E2B] dark:text-[#E56A57]">
                          {kanji.onYomi.slice(0, 2).join('・') || '—'}
                        </span>
                        <span className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {kanji.band}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                        {isKo ? kanji.meaningsKo[0] || kanji.meaningsEn[0] : kanji.meaningsEn[0]}
                      </div>
                      {kanji.kunYomi.length > 0 && (
                        <div lang="ja" className="font-jp mt-0.5 truncate text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {kanji.kunYomi.slice(0, 2).join('・')}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-sm text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]">
          {isKo ? '일치하는 성부 계열이 없습니다.' : 'No phonetic series matched your filter.'}
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * 2. Visual Twin ("Doppelgänger") Kanji Contrast Lab & Discrimination Quiz
 * ========================================================================= */
export const VisualTwinsLab: React.FC = () => {
  const { preferences, setInspectedKanjiLiteral } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';

  const [selectedClusterId, setSelectedClusterId] = useState<string>(VISUAL_TWIN_CLUSTERS[0].id);
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [quizScopeCluster, setQuizScopeCluster] = useState<string | undefined>(undefined);
  const [quizSeed, setQuizSeed] = useState<number>(17);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });

  const activeCluster = useMemo(
    () => VISUAL_TWIN_CLUSTERS.find((c) => c.id === selectedClusterId) || VISUAL_TWIN_CLUSTERS[0],
    [selectedClusterId]
  );

  const diffs = useMemo(
    () => computeVisualTwinDiff(activeCluster, contentService.kanjiByLiteral),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeCluster, contentService.kanjiByLiteral.size]
  );

  const sharedComponents = useMemo(
    () => Array.from(new Set(diffs.flatMap((d) => d.sharedComponents))),
    [diffs]
  );

  const quizQuestions = useMemo(
    () => buildVisualTwinQuiz(contentService.kanjiByLiteral, quizScopeCluster, quizSeed, 10),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quizScopeCluster, quizSeed, contentService.kanjiByLiteral.size]
  );

  const currentQuestion = quizQuestions[quizIdx] || null;

  const startQuiz = (clusterId?: string) => {
    setQuizScopeCluster(clusterId);
    setQuizSeed((s) => s + 13);
    setQuizIdx(0);
    setSelectedAnswer(null);
    setScore({ correct: 0, total: 0 });
    setQuizActive(true);
  };

  const handleChoose = (lit: string) => {
    if (!currentQuestion || selectedAnswer !== null) return;
    setSelectedAnswer(lit);
    setScore((prev) => ({
      correct: prev.correct + (lit === currentQuestion.correctLiteral ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNext = () => {
    if (quizIdx + 1 < quizQuestions.length) {
      setQuizIdx((i) => i + 1);
      setSelectedAnswer(null);
    } else {
      setQuizSeed((s) => s + 19);
      setQuizIdx(0);
      setSelectedAnswer(null);
      setScore({ correct: 0, total: 0 });
    }
  };

  useEffect(() => {
    if (!quizActive || !currentQuestion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (selectedAnswer === null && e.key >= '1' && e.key <= String(currentQuestion.options.length)) {
        const opt = currentQuestion.options[Number(e.key) - 1];
        if (opt) handleChoose(opt.literal);
      } else if (selectedAnswer !== null && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div data-testid="visual-twins-lab" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white px-4 py-3 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="flex items-center gap-2">
          <Columns2 className="h-4 w-4 text-[#C83E2B] dark:text-[#E56A57]" aria-hidden="true" />
          <p className="text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
            {isKo
              ? `${VISUAL_TWIN_CLUSTERS.length}개 핵심 유사 한자 그룹 · 공통 부품 vs 결정적 차이 부품 대조`
              : `${VISUAL_TWIN_CLUSTERS.length} high-confusion look-alike clusters · Shared vs. Unique component diff`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQuizActive(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              !quizActive
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? '부품 대조표' : 'Side-by-Side Lab'}
          </button>
          <button
            type="button"
            data-testid="visual-twins-quiz-btn"
            onClick={() => startQuiz(undefined)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              quizActive
                ? 'bg-[#C83E2B] text-white'
                : 'border border-[#E5E1D9] bg-white text-[#1C1B19] hover:border-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
            }`}
          >
            {isKo ? '순간 구별 퀴즈' : 'Discrimination Quiz'}
          </button>
        </div>
      </div>

      {!quizActive ? (
        <div className="grid gap-5 lg:grid-cols-[290px_1fr]">
          {/* Cluster picker */}
          <div className="max-h-[500px] space-y-1.5 overflow-y-auto rounded-xl border border-[#E5E1D9] bg-white p-3 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            {VISUAL_TWIN_CLUSTERS.map((c) => {
              const isSelected = c.id === activeCluster.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedClusterId(c.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#C83E2B] bg-[#C83E2B]/8 dark:bg-[#C83E2B]/14'
                      : 'border-transparent bg-[#F9F8F6] hover:border-[#E5E1D9] dark:bg-[#222630]'
                  }`}
                >
                  <div className="min-w-0">
                    <div lang="ja" className="font-jp text-base font-bold tracking-wider text-[#1C1B19] dark:text-[#F2F0EC]">
                      {c.kanji.join(' · ')}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? c.titleKo : c.titleEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Side-by-Side Component Diff Stage */}
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
              <div>
                <h3 className="text-base font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? activeCluster.titleKo : activeCluster.titleEn}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? activeCluster.focusTipKo : activeCluster.focusTipEn}
                </p>
                {sharedComponents.length > 0 && (
                  <div className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '공통 시각 요소: ' : 'Shared visual skeleton: '}
                    <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {sharedComponents.join('  ')}
                    </span>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => startQuiz(activeCluster.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#AE3120] whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '이 그룹만 퀴즈' : 'Quiz This Cluster'}
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {diffs.map((item) => (
                <button
                  key={item.kanji.literal}
                  type="button"
                  onClick={() => setInspectedKanjiLiteral(item.kanji.literal)}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 text-left transition-colors hover:border-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span lang="ja" className="font-jp text-5xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {item.kanji.literal}
                    </span>
                    <div className="text-right">
                      <div className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {item.kanji.band} · {item.kanji.strokes}{isKo ? '획' : ' strokes'}
                      </div>
                      <div lang="ja" className="font-jp mt-1 text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                        {item.kanji.onYomi.slice(0, 2).join('・') || '—'}
                      </div>
                      {item.kanji.kunYomi.length > 0 && (
                        <div lang="ja" className="font-jp mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                          {item.kanji.kunYomi.slice(0, 2).join('・')}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {isKo ? item.kanji.meaningsKo.join(', ') || item.kanji.meaningsEn.join(', ') : item.kanji.meaningsEn.join(', ')}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-[#E5E1D9] pt-2 text-xs dark:border-[#2C313E]">
                      <span className="font-semibold text-[#C83E2B] dark:text-[#E56A57]">
                        {isKo ? '결정적 차이:' : 'Unique cue:'}
                      </span>
                      {item.uniqueComponents.length > 0 ? (
                        item.uniqueComponents.map((cp) => (
                          <span
                            key={cp}
                            lang="ja"
                            className="font-jp inline-flex h-6 min-w-[24px] items-center justify-center rounded border border-[#C83E2B]/40 bg-white px-1.5 text-sm font-bold text-[#C83E2B] dark:bg-[#1A1D24] dark:text-[#E56A57]"
                          >
                            {cp}
                          </span>
                        ))
                      ) : (
                        <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? '획 길이·위치로 구별' : 'Distinguish stroke length/angle'}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : currentQuestion ? (
        <div
          data-testid="visual-twins-quiz-stage"
          className="mx-auto max-w-2xl rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]"
        >
          <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span className="font-mono-nums">
              {isKo
                ? `문항 ${quizIdx + 1} / ${quizQuestions.length}`
                : `Question ${quizIdx + 1} / ${quizQuestions.length}`}
            </span>
            <span className="font-mono-nums font-semibold text-[#2E7D5B] dark:text-[#4FB286]">
              {isKo ? `정답 ${score.correct} / ${score.total}` : `Score ${score.correct} / ${score.total}`}
            </span>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs font-medium text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '아래 뜻과 독음에 정확히 일치하는 한자를 고르세요 (단축키 1–4)' : 'Pick the exact kanji matching this meaning & reading (keys 1–4)'}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? currentQuestion.cueKo : currentQuestion.cueEn}
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {currentQuestion.options.map((opt, idx) => {
              const isPicked = selectedAnswer === opt.literal;
              const isCorrect = opt.literal === currentQuestion.correctLiteral;
              let tone =
                'border-[#E5E1D9] bg-[#F9F8F6] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]';
              if (selectedAnswer !== null) {
                if (isCorrect) {
                  tone = 'border-[#2E7D5B] bg-[#2E7D5B]/12 text-[#2E7D5B] dark:text-[#4FB286]';
                } else if (isPicked) {
                  tone = 'border-[#C83E2B] bg-[#C83E2B]/12 text-[#C83E2B] dark:text-[#E56A57]';
                } else {
                  tone = 'border-[#E5E1D9] opacity-50 dark:border-[#2C313E]';
                }
              }
              return (
                <button
                  key={opt.literal}
                  type="button"
                  disabled={selectedAnswer !== null}
                  onClick={() => handleChoose(opt.literal)}
                  className={`relative flex flex-col items-center justify-center rounded-xl border p-4 transition-colors ${tone}`}
                >
                  <span className="font-mono-nums absolute left-2 top-1.5 text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {idx + 1}
                  </span>
                  <span lang="ja" className="font-jp text-5xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {opt.literal}
                  </span>
                  {selectedAnswer !== null && (
                    <span className="mt-1.5 truncate text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? opt.meaningsKo[0] || opt.meaningsEn[0] : opt.meaningsEn[0]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div className="mt-5 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]">
              <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {selectedAnswer === currentQuestion.correctLiteral
                  ? isKo
                    ? '정확하게 구별했습니다!'
                    : 'Spot on!'
                  : isKo
                    ? `정답은 「${currentQuestion.correctLiteral}」입니다.`
                    : `Correct kanji: ${currentQuestion.correctLiteral}`}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? currentQuestion.diffHintKo : currentQuestion.diffHintEn}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setInspectedKanjiLiteral(currentQuestion.correctLiteral)}
                  className="text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                >
                  {isKo ? `「${currentQuestion.correctLiteral}」 상세 보기` : `Inspect ${currentQuestion.correctLiteral}`}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
                >
                  {quizIdx + 1 < quizQuestions.length
                    ? isKo
                      ? '다음 문항 (Enter)'
                      : 'Next (Enter)'
                    : isKo
                      ? '새 라운드 시작'
                      : 'New Round'}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

/* =========================================================================
 * 3. Stroke-by-Stroke Validated Kanji Recall Quiz
 * ========================================================================= */
export const StrokeRecallQuizPanel: React.FC = () => {
  const { preferences, kanjiList, memoryTargets, setInspectedKanjiLiteral } = useKotoba();
  const isKo = preferences.uiLanguage === 'ko';

  const [band, setBand] = useState<CEFRLevel | 'studied'>(preferences.selectedKanjiBand);
  const [strokeMap, setStrokeMap] = useState<Record<string, string[]> | null>(null);
  const [index, setIndex] = useState<number>(0);
  const [revealGlyph, setRevealGlyph] = useState<boolean>(false);
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [cleanCount, setCleanCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    contentService
      .loadKanjiStrokes()
      .then((m) => {
        if (active) setStrokeMap(m);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const studiedKanjiIds = useMemo(() => {
    const s = new Set<string>();
    for (const mt of memoryTargets) {
      if (mt.entityType === 'kanji') s.add(mt.entityId);
    }
    return s;
  }, [memoryTargets]);

  const pool: KanjiEntry[] = useMemo(() => {
    if (!strokeMap) return [];
    const base =
      band === 'studied'
        ? kanjiList.filter((k) => studiedKanjiIds.has(k.id))
        : kanjiList.filter((k) => k.band === band);
    return base.filter((k) => (strokeMap[k.literal]?.length || 0) > 0);
  }, [band, kanjiList, strokeMap, studiedKanjiIds]);

  const currentKanji = pool[index % Math.max(1, pool.length)] || null;
  const currentStrokes = currentKanji && strokeMap ? strokeMap[currentKanji.literal] || [] : [];

  const handleAdvance = () => {
    setRevealGlyph(false);
    setIndex((i) => i + 1);
  };

  return (
    <div data-testid="stroke-recall-quiz" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-white px-4 py-3 dark:border-[#2C313E] dark:bg-[#1A1D24]">
        <div className="flex flex-wrap items-center gap-1.5">
          {studiedKanjiIds.size > 0 && (
            <button
              type="button"
              onClick={() => {
                setBand('studied');
                setIndex(0);
                setRevealGlyph(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                band === 'studied'
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
              }`}
            >
              {isKo ? `학습 중 (${studiedKanjiIds.size})` : `Studied (${studiedKanjiIds.size})`}
            </button>
          )}
          {BANDS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => {
                setBand(b);
                setIndex(0);
                setRevealGlyph(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                band === b
                  ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                  : 'border border-[#E5E1D9] bg-[#F9F8F6] text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          <span>
            {isKo ? `완료 ${completedCount}자` : `Completed ${completedCount}`}
          </span>
          <span className="text-[#2E7D5B] dark:text-[#4FB286]">
            {isKo ? `무오류 ${cleanCount}자` : `Clean ${cleanCount}`}
          </span>
        </div>
      </div>

      {!strokeMap ? (
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-sm text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24]">
          {isKo ? 'KanjiVG 필순 데이터를 불러오는 중...' : 'Loading KanjiVG stroke vectors...'}
        </div>
      ) : currentKanji ? (
        <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
          {/* Cue Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <div>
              <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <PenTool className="h-3.5 w-3.5 text-[#C83E2B]" aria-hidden="true" />
                  {isKo ? '필순 회상 퀴즈' : 'Stroke Recall Cue'}
                </span>
                <span className="font-mono-nums">
                  {currentKanji.band} · {currentStrokes.length}{isKo ? '획' : ' strokes'}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo
                  ? currentKanji.meaningsKo.slice(0, 3).join(', ') || currentKanji.meaningsEn.slice(0, 3).join(', ')
                  : currentKanji.meaningsEn.slice(0, 3).join(', ')}
              </h3>
              {isKo && (
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  EN: {currentKanji.meaningsEn.slice(0, 3).join(', ')}
                </p>
              )}

              <div className="mt-4 space-y-1.5 rounded-lg bg-[#F9F8F6] p-3 text-xs dark:bg-[#222630]">
                <div>
                  <span className="text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? '음독: ' : 'On: '}</span>
                  <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {currentKanji.onYomi.slice(0, 3).join('・') || '—'}
                  </span>
                </div>
                <div>
                  <span className="text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? '훈독: ' : 'Kun: '}</span>
                  <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {currentKanji.kunYomi.slice(0, 2).join('・') || '—'}
                  </span>
                </div>
                {preferences.hanjaBridgeEnabled && currentKanji.koreanHangul.length > 0 && (
                  <div>
                    <span className="text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? '한국 한자음: ' : 'Hanja: '}</span>
                    <span className="font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                      {currentKanji.koreanHangul.join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {revealGlyph && (
                <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-4 py-3 dark:border-[#2C313E] dark:bg-[#222630]">
                  <span lang="ja" className="font-jp text-5xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {currentKanji.literal}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspectedKanjiLiteral(currentKanji.literal)}
                    className="text-xs font-semibold text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                  >
                    {isKo ? '상세 보기 →' : 'Inspect →'}
                  </button>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRevealGlyph((r) => !r)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC] whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                {revealGlyph ? (isKo ? '한자 숨기기' : 'Hide Answer') : isKo ? '정답 보기' : 'Peek Kanji'}
              </button>
              <button
                type="button"
                onClick={handleAdvance}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#27496D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57] whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {isKo ? '다음 한자' : 'Next Kanji'}
              </button>
            </div>
          </div>

          {/* Interactive Guided Stroke Check Canvas */}
          <div className="rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
            <HandwritingCanvas
              key={currentKanji.literal}
              literal={currentKanji.literal}
              strokePaths={currentStrokes}
              initialMode="guided"
              hideOutlineUntilHint
              onGuidedComplete={({ mistakes }) => {
                setRevealGlyph(true);
                setCompletedCount((c) => c + 1);
                if (mistakes === 0) setCleanCount((c) => c + 1);
              }}
            />
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5E1D9] bg-white p-8 text-center text-sm text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24]">
          {isKo ? '선택한 그룹에 필순 데이터가 있는 한자가 없습니다.' : 'No kanji with stroke vectors in this filter.'}
        </div>
      )}
    </div>
  );
};
