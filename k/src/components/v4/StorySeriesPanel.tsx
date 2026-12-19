import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Play } from 'lucide-react';
import type { CEFRLevel, ImmersionSeries, ReadingPassage } from '../../types/content';
import { contentService } from '../../services/contentLoader';

interface StorySeriesPanelProps {
  isKo: boolean;
  seriesList: ImmersionSeries[];
  passages: ReadingPassage[];
  completedSeriesEpisodes: Record<string, string[]>;
  onOpenEpisode: (passage: ReadingPassage) => void;
  onInspectWord: (lexemeId: string) => void;
}

export const StorySeriesPanel: React.FC<StorySeriesPanelProps> = ({
  isKo,
  seriesList,
  passages,
  completedSeriesEpisodes,
  onOpenEpisode,
  onInspectWord,
}) => {
  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'all'>('all');
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>(seriesList[0]?.id || '');

  const passageById = useMemo(() => new Map(passages.map((p) => [p.id, p])), [passages]);

  const filteredSeries = useMemo(
    () => (levelFilter === 'all' ? seriesList : seriesList.filter((s) => s.level === levelFilter)),
    [seriesList, levelFilter]
  );

  const activeSeries = useMemo(
    () => filteredSeries.find((s) => s.id === selectedSeriesId) || filteredSeries[0] || seriesList[0] || null,
    [filteredSeries, selectedSeriesId, seriesList]
  );

  const activeEpisodes = useMemo(() => {
    if (!activeSeries) return [];
    return activeSeries.episodeIds
      .map((id) => passageById.get(id))
      .filter(Boolean) as ReadingPassage[];
  }, [activeSeries, passageById]);

  const recurringVocabIds = useMemo(() => {
    if (!activeSeries) return [];
    if (activeSeries.recurringVocabIds && activeSeries.recurringVocabIds.length > 0) {
      return activeSeries.recurringVocabIds.slice(0, 12);
    }
    const counts = new Map<string, number>();
    for (const ep of activeEpisodes) {
      for (const s of ep.sentences) {
        for (const seg of s.rubySegments || []) {
          if (seg.lexemeId) counts.set(seg.lexemeId, (counts.get(seg.lexemeId) || 0) + 1);
        }
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([id]) => id);
  }, [activeSeries, activeEpisodes]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {isKo ? '연속 스토리 시리즈 (10개 시리즈 · 50편)' : 'Connected Story Series (10 Series · 50 Episodes)'}
          </h2>
          <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? '읽기 전 핵심 어휘 확인 → 읽기 중 후리가나·단어 채굴 → 읽기 후 이해 점검으로 이어지는 심화 몰입 코스.'
              : 'Structured Before-Reading vocabulary preview → During-Reading clickable furigana → After-Reading comprehension check.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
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

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          {filteredSeries.map((ser) => {
            const doneCount = (completedSeriesEpisodes[ser.id] || []).length;
            const total = ser.episodeIds.length || 5;
            const pct = Math.round((doneCount / total) * 100);
            const selected = activeSeries?.id === ser.id;
            return (
              <button
                key={ser.id}
                type="button"
                data-testid={`series-card-${ser.id}`}
                onClick={() => setSelectedSeriesId(ser.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  selected
                    ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:border-[#E86F5B] dark:bg-[#E86F5B]/10'
                    : 'border-[#E5E1D9] bg-white hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  <span>
                    CEFR {ser.level} · {ser.topic}
                  </span>
                  <span className="font-mono-nums">
                    {doneCount}/{total} {isKo ? '편 완료' : 'done'}
                  </span>
                </div>
                <p className="mt-1 text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? ser.titleKo : ser.titleEn}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? ser.titleEn : ser.titleKo}
                </p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E1D9] dark:bg-[#2C313E]">
                  <div
                    className="h-full rounded-full bg-[#2E7D5B] transition-all dark:bg-[#4EA87E]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {activeSeries && (
          <div className="space-y-5 rounded-2xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-7">
            <div className="border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                CEFR {activeSeries.level} · {activeSeries.topic} · {activeSeries.episodeIds.length}{' '}
                {isKo ? '편 연속 에피소드' : 'connected episodes'}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? activeSeries.titleKo : activeSeries.titleEn}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? activeSeries.descriptionKo : activeSeries.descriptionEn}
              </p>
            </div>

            {recurringVocabIds.length > 0 && (
              <div className="rounded-xl bg-[#F9F8F6] p-4 dark:bg-[#222630]">
                <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {isKo ? '1단계 · 읽기 전 핵심 어휘 미리보기' : 'Before Reading · Recurring Series Vocabulary'}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {recurringVocabIds.map((lid) => {
                    const lex = contentService.getAnyLexemeById(lid);
                    if (!lex) return null;
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => onInspectWord(lid)}
                        className="rounded-lg border border-[#E5E1D9] bg-white px-2.5 py-1 text-xs hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#1A1D24]"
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
              </div>
            )}

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '2~3단계 · 에피소드 읽기 & 이해 점검' : 'Episodes · Read with Clickable Furigana & Check Comprehension'}
              </p>
              {activeEpisodes.map((ep, idx) => {
                const isDone = (completedSeriesEpisodes[activeSeries.id] || []).includes(ep.id);
                return (
                  <div
                    key={ep.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6]/60 p-3.5 dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        <span className="font-mono-nums font-semibold">
                          EP {ep.episodeNumber ?? idx + 1}
                        </span>
                        <span>·</span>
                        <span className="font-mono-nums">{ep.sentences.length} lines</span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 font-medium text-[#2E7D5B] dark:text-[#4EA87E]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {isKo ? '완료' : 'Completed'}
                          </span>
                        )}
                      </div>
                      <p lang="ja" className="font-jp mt-0.5 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {ep.titleJa}
                      </p>
                      <p className="truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? ep.titleKo : ep.titleEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`open-episode-${ep.id}`}
                      onClick={() => onOpenEpisode(ep)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
                    >
                      {isDone ? <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                      {isDone ? (isKo ? '다시 읽기' : 'Re-read') : (isKo ? '에피소드 읽기' : 'Read Episode')}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
