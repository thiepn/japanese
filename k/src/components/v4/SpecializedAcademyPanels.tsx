import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Search, Sparkles } from 'lucide-react';
import type { AffixPattern, CEFRLevel, CounterSpec, IdiomEntry, MimeticEntry } from '../../types/content';
import { AudioButton } from '../AudioButton';
import { buildCounterPracticeQuiz } from '../../engine/fluencyPathways';
import { contentService } from '../../services/contentLoader';

interface SpecializedPanelsProps {
  isKo: boolean;
  onInspectWord: (lexemeId: string) => void;
}

// ---------------------------------------------------------------------------
// 1. Japanese Counter Academy (30 Counters + Irregular/Rendaku Grid + Quiz)
// ---------------------------------------------------------------------------

export const CounterAcademyPanel: React.FC<
  SpecializedPanelsProps & { counters: CounterSpec[] }
> = ({ isKo, counters }) => {
  const [mode, setMode] = useState<'browse' | 'quiz'>('browse');
  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(counters[0]?.id || '');

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return counters.filter((c) => {
      if (levelFilter !== 'all' && c.level !== levelFilter) return false;
      if (!q) return true;
      return (
        c.counter.includes(q) ||
        c.reading.includes(q) ||
        c.meaningEn.toLowerCase().includes(q) ||
        c.meaningKo.includes(q) ||
        c.koCounter.includes(q)
      );
    });
  }, [counters, levelFilter, query]);

  const activeCounter = useMemo(
    () => filtered.find((c) => c.id === selectedId) || filtered[0] || counters[0] || null,
    [filtered, selectedId, counters]
  );

  const quizQuestions = useMemo(
    () => buildCounterPracticeQuiz(counters, levelFilter, 10),
    [counters, levelFilter]
  );
  const currentQ = quizQuestions[quizIndex];

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setQuizDone(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('browse')}
            data-testid="counter-mode-browse"
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium ${
              mode === 'browse'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? `조수사 도감 (${counters.length})` : `Counter Reference (${counters.length})`}
          </button>
          <button
            type="button"
            onClick={() => {
              resetQuiz();
              setMode('quiz');
            }}
            data-testid="counter-mode-quiz"
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium ${
              mode === 'quiz'
                ? 'bg-[#C83E2B] text-white'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? '불규칙·음운변화 퀴즈' : 'Sound-Change Quiz'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                resetQuiz();
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                levelFilter === lvl
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {lvl === 'all' ? (isKo ? '전체' : 'All') : lvl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'browse' ? (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isKo ? '조수사, 용도, 한국어 대응 검색 (예: 本, 책, 명)...' : 'Search counter, usage, Korean parallel...'}
                className="w-full rounded-lg border border-[#E5E1D9] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
              />
            </div>

            <div className="grid max-h-[540px] gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
              {filtered.map((c) => {
                const selected = activeCounter?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                      selected
                        ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:border-[#E86F5B] dark:bg-[#E86F5B]/10'
                        : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span lang="ja" className="font-jp text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                          〜{c.counter}
                        </span>
                        <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {c.reading}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? c.meaningKo : c.meaningEn}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {c.level}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeCounter && (
            <div className="space-y-4 rounded-xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
                <div>
                  <div className="flex items-baseline gap-3">
                    <h3 lang="ja" className="font-jp text-3xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      〜{activeCounter.counter}
                    </h3>
                    <span lang="ja" className="font-jp text-base text-[#5C5952] dark:text-[#A4A9B4]">
                      {activeCounter.reading}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? activeCounter.meaningKo : activeCounter.meaningEn}
                  </p>
                  <p className="mt-1 text-xs text-[#27496D] dark:text-[#6B9FD4]">
                    {isKo ? `한국어 대응 조수사: ${activeCounter.koCounter}` : `Korean parallel: ${activeCounter.koCounter}`}
                  </p>
                </div>
                <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  CEFR {activeCounter.level} · {activeCounter.category}
                </span>
              </div>

              <p className="rounded-lg bg-[#F9F8F6] px-3.5 py-2.5 text-xs leading-relaxed text-[#5C5952] dark:bg-[#222630] dark:text-[#A4A9B4]">
                {isKo ? activeCounter.noteKo : activeCounter.noteEn}
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {activeCounter.forms.map((f) => {
                  const hasChange = f.flag !== null;
                  return (
                    <div
                      key={f.num}
                      className={`rounded-lg border p-2.5 ${
                        hasChange
                          ? 'border-[#C83E2B]/40 bg-[#C83E2B]/5 dark:border-[#E86F5B]/40 dark:bg-[#E86F5B]/10'
                          : 'border-[#E5E1D9] bg-[#F9F8F6]/60 dark:border-[#2C313E] dark:bg-[#222630]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono-nums text-[11px] font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
                          {f.num === '?' ? (isKo ? '의문 (몇)' : 'How many?') : f.num}
                        </span>
                        <AudioButton text={f.kanji} reading={f.reading.split(' / ')[0]} compact />
                      </div>
                      <p lang="ja" className="font-jp mt-1 text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {f.kanji}
                      </p>
                      <p lang="ja" className="font-jp text-xs text-[#27496D] dark:text-[#6B9FD4]">
                        {f.reading}
                      </p>
                      {f.flag && (
                        <p className="mt-0.5 text-[10px] font-medium text-[#C83E2B] dark:text-[#E86F5B]">
                          {f.flag === 'irregular'
                            ? isKo ? '불규칙 독음' : 'irregular'
                            : f.flag === 'rendaku'
                              ? isKo ? '탁음화(연탁)' : 'rendaku'
                              : isKo ? '촉음화(っ)' : 'gemination'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeCounter.example && (
                <div className="rounded-lg border border-[#E5E1D9] p-3 text-xs dark:border-[#2C313E]">
                  <div className="flex items-start justify-between gap-2">
                    <p lang="ja" className="font-jp text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                      {activeCounter.example.ja}
                    </p>
                    <AudioButton text={activeCounter.example.ja} compact />
                  </div>
                  <p className="mt-1 text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? activeCounter.example.ko : activeCounter.example.en}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mx-auto max-w-xl rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24]">
          {quizDone || !currentQ ? (
            <div className="space-y-4 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E7D5B]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '조수사 음운변화 퀴즈 완료' : 'Counter Quiz Complete'}
              </h3>
              <p className="font-mono-nums text-2xl font-bold text-[#C83E2B] dark:text-[#E86F5B]">
                {score} / {quizQuestions.length}
              </p>
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '조수사 연습은 독립적인 전문 훈련으로, FSRS 핵심 기억 스케줄을 임의로 변경하지 않습니다.'
                  : 'Counter drills are dedicated skill practice and never distort FSRS core memory schedules.'}
              </p>
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E3A57]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {isKo ? '다시 풀기' : 'Retry Quiz'}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <span className="font-mono-nums">
                  {quizIndex + 1} / {quizQuestions.length}
                </span>
                <span>
                  〜{currentQ.counterSpec.counter} ({isKo ? currentQ.counterSpec.meaningKo : currentQ.counterSpec.meaningEn})
                </span>
              </div>

              <div className="text-center">
                <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? '올바른 일본어 읽기를 고르세요' : 'Select the correct Japanese counter reading'}
                </p>
                <p lang="ja" className="font-jp mt-2 text-4xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {currentQ.kanjiForm}
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {currentQ.options.map((opt) => {
                  const chosen = selectedOpt === opt;
                  const isCorrect = opt === currentQ.correctReading;
                  let style =
                    'border-[#E5E1D9] bg-white text-[#1C1B19] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]';
                  if (selectedOpt) {
                    if (isCorrect) style = 'border-[#2E7D5B] bg-[#2E7D5B]/12 text-[#2E7D5B] dark:text-[#4EA87E]';
                    else if (chosen) style = 'border-[#C83E2B] bg-[#C83E2B]/12 text-[#C83E2B] dark:text-[#E86F5B]';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => {
                        setSelectedOpt(opt);
                        if (opt === currentQ.correctReading) setScore((s) => s + 1);
                      }}
                      className={`font-jp rounded-lg border px-4 py-3 text-base font-medium transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt && (
                <div className="space-y-3 rounded-lg bg-[#F9F8F6] p-3.5 text-xs dark:bg-[#222630]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {currentQ.kanjiForm} = {currentQ.correctReading}
                    </span>
                    <AudioButton text={currentQ.kanjiForm} reading={currentQ.correctReading} compact />
                  </div>
                  <p className="text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? currentQ.counterSpec.noteKo : currentQ.counterSpec.noteEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (quizIndex + 1 >= quizQuestions.length) setQuizDone(true);
                      else {
                        setQuizIndex((i) => i + 1);
                        setSelectedOpt(null);
                      }
                    }}
                    className="w-full rounded-lg bg-[#27496D] py-2 text-xs font-medium text-white hover:bg-[#1E3A57]"
                  >
                    {quizIndex + 1 >= quizQuestions.length
                      ? isKo ? '결과 보기' : 'See Results'
                      : isKo ? '다음 문제' : 'Next Question'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. Mimetics (130) & Idioms (100) Academy
// ---------------------------------------------------------------------------

export const MimeticsIdiomsPanel: React.FC<
  SpecializedPanelsProps & { mimetics: MimeticEntry[]; idioms: IdiomEntry[] }
> = ({ isKo, mimetics, idioms, onInspectWord }) => {
  const [section, setSection] = useState<'mimetics' | 'idioms'>('mimetics');
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const mimeticCategories = useMemo(
    () => Array.from(new Set(mimetics.map((m) => m.category))).sort(),
    [mimetics]
  );

  const filteredMimetics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mimetics.filter((m) => {
      if (category !== 'all' && m.category !== category) return false;
      if (!q) return true;
      return (
        m.form.includes(q) ||
        m.reading.includes(q) ||
        m.meaningEn.toLowerCase().includes(q) ||
        m.meaningKo.includes(q) ||
        m.example.ja.includes(q)
      );
    });
  }, [mimetics, category, query]);

  const filteredIdioms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return idioms.filter((id) => {
      if (!q) return true;
      return (
        id.form.includes(q) ||
        id.reading.includes(q) ||
        id.meaningEn.toLowerCase().includes(q) ||
        id.meaningKo.includes(q) ||
        id.literalEn.toLowerCase().includes(q)
      );
    });
  }, [idioms, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSection('mimetics');
              setCategory('all');
            }}
            data-testid="specialized-tab-mimetics"
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium ${
              section === 'mimetics'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? `의성어·의태어 (${mimetics.length})` : `Mimetics & Onomatopoeia (${mimetics.length})`}
          </button>
          <button
            type="button"
            onClick={() => setSection('idioms')}
            data-testid="specialized-tab-idioms"
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium ${
              section === 'idioms'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? `관용구·고정 표현 (${idioms.length})` : `Idioms & Fixed Expressions (${idioms.length})`}
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isKo ? '표현, 의미, 예문 검색...' : 'Search expression, meaning, example...'}
            className="w-full rounded-lg border border-[#E5E1D9] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
          />
        </div>
      </div>

      {section === 'mimetics' && (
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`rounded-lg px-3 py-1 text-xs font-medium ${
                category === 'all'
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {isKo ? '전체' : 'All'} ({mimetics.length})
            </button>
            {mimeticCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1 text-xs font-medium capitalize ${
                  category === cat
                    ? 'bg-[#C83E2B] text-white'
                    : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMimetics.slice(0, 90).map((m) => (
              <div
                key={m.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p lang="ja" className="font-jp text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {m.form}
                      </p>
                      <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {m.level} · {m.category} · {m.grammarFrame}
                      </p>
                    </div>
                    <AudioButton text={m.form} reading={m.reading} compact />
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? m.meaningKo : m.meaningEn}
                  </p>
                  <p className="mt-0.5 font-jp text-xs text-[#27496D] dark:text-[#6B9FD4]">
                    {m.commonPattern}
                  </p>
                </div>

                <div className="mt-3 border-t border-[#E5E1D9] pt-2.5 text-xs dark:border-[#2C313E]">
                  <p lang="ja" className="font-jp text-[#1C1B19] dark:text-[#F2F0EC]">
                    {m.example.ja}
                  </p>
                  <p className="mt-0.5 text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? m.example.ko : m.example.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {section === 'idioms' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredIdioms.slice(0, 80).map((id) => (
            <div
              key={id.id}
              className="rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  {id.lexemeId ? (
                    <button
                      type="button"
                      onClick={() => onInspectWord(id.lexemeId!)}
                      className="font-jp text-lg font-bold text-[#1C1B19] hover:text-[#C83E2B] dark:text-[#F2F0EC]"
                    >
                      {id.form}
                    </button>
                  ) : (
                    <p lang="ja" className="font-jp text-lg font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {id.form}
                    </p>
                  )}
                  <p lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {id.reading} · {id.level} · {id.domain}
                  </p>
                </div>
                <AudioButton text={id.form} reading={id.reading} compact />
              </div>

              <div className="mt-2.5 space-y-1 text-xs">
                <p className="text-[#5C5952] dark:text-[#A4A9B4]">
                  <span className="font-semibold">{isKo ? '직역: ' : 'Literal: '}</span>
                  {id.literalEn}
                </p>
                <p className="text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                  <span className="text-xs font-semibold text-[#C83E2B] dark:text-[#E86F5B]">
                    {isKo ? '관용 의미: ' : 'Figurative: '}
                  </span>
                  {isKo ? id.meaningKo : id.meaningEn}
                </p>
                {id.koParallel && (
                  <p lang="ko" className="font-ko text-[#27496D] dark:text-[#6B9FD4]">
                    {isKo ? `한국어 대응: ${id.koParallel}` : `Korean parallel: ${id.koParallel}`}
                  </p>
                )}
              </div>

              <div className="mt-3 border-t border-[#E5E1D9] pt-2.5 text-xs dark:border-[#2C313E]">
                <p lang="ja" className="font-jp text-[#1C1B19] dark:text-[#F2F0EC]">
                  {id.example.ja}
                </p>
                <p className="mt-0.5 text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? id.example.ko : id.example.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. Productive Affixes & Morphological Expansion (18 Patterns -> Canonical Words)
// ---------------------------------------------------------------------------

export const ProductiveAffixesPanel: React.FC<
  SpecializedPanelsProps & { affixes: AffixPattern[] }
> = ({ isKo, affixes, onInspectWord }) => {
  const [posFilter, setPosFilter] = useState<'all' | 'prefix' | 'suffix'>('all');

  const filtered = useMemo(
    () => (posFilter === 'all' ? affixes : affixes.filter((a) => a.position === posFilter)),
    [affixes, posFilter]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['all', 'prefix', 'suffix'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPosFilter(k)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium ${
                posFilter === k
                  ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {k === 'all'
                ? isKo ? `전체 (${affixes.length})` : `All (${affixes.length})`
                : k === 'prefix'
                  ? isKo ? '접두사 (Prefix)' : 'Prefixes'
                  : isKo ? '접미사 (Suffix)' : 'Suffixes'}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
          <Sparkles className="h-3.5 w-3.5 text-[#C83E2B]" aria-hidden="true" />
          {isKo
            ? '실제 정규 어휘 사전에 등재된 파생어만 연결합니다.'
            : 'Links strictly to attested canonical curriculum entries.'}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((a) => (
          <div
            key={a.id}
            className="rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span lang="ja" className="font-jp text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {a.position === 'prefix' ? `${a.affix}〜` : `〜${a.affix}`}
                </span>
                <span lang="ja" className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {a.reading}
                </span>
              </div>
              <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {a.level} · {a.position}
              </span>
            </div>

            <p className="mt-1.5 text-sm font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              {isKo ? a.meaningKo : a.meaningEn}
            </p>
            <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? a.effectKo : a.effectEn}
            </p>
            <p lang="ko" className="font-ko mt-1 text-xs text-[#27496D] dark:text-[#6B9FD4]">
              {isKo ? `한국어 한자 접사 대응: ${a.koParallel}` : `Korean parallel: ${a.koParallel}`}
            </p>

            {a.attestedLexemeIds.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E5E1D9] pt-2.5 dark:border-[#2C313E]">
                {a.attestedLexemeIds.slice(0, 10).map((lid) => {
                  const lex = contentService.getAnyLexemeById(lid);
                  if (!lex) return null;
                  return (
                    <button
                      key={lid}
                      type="button"
                      data-testid={`affix-word-${lid}`}
                      onClick={() => onInspectWord(lid)}
                      className="rounded border border-[#E5E1D9] bg-[#F9F8F6] px-2 py-1 text-xs hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]"
                    >
                      <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {lex.primaryForm}
                      </span>
                      <span className="ml-1 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo
                          ? lex.senses[0]?.ko?.[0] || lex.senses[0]?.en?.[0] || ''
                          : lex.senses[0]?.en?.[0] || ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
