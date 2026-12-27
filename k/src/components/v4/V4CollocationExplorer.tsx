import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { CEFRLevel, UILanguage, V4CollocationPack } from '../../types/content';
import { AudioButton } from '../AudioButton';

interface V4CollocationExplorerProps {
  isKo: boolean;
  lang?:UILanguage;
  pack: V4CollocationPack;
  onInspectWord: (lexemeId: string, level:CEFRLevel) => void;
}

export const V4CollocationExplorer: React.FC<V4CollocationExplorerProps> = ({
  isKo,
  lang=isKo?'ko':'en',
  pack,
  onInspectWord,
}) => {
  const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<CEFRLevel | 'all'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'curated' | 'tatoeba-attested'>('all');
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 36;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pack.items.filter((item) => {
      if (level !== 'all' && item.level !== level) return false;
      if (sourceFilter === 'curated' && item.source === 'tatoeba-attested') return false;
      if (sourceFilter === 'tatoeba-attested' && item.source !== 'tatoeba-attested') return false;
      if (!q) return true;
      return (
        item.ja.includes(q) ||
        item.headword.includes(q) ||
        (item.reading ? item.reading.includes(q) : false) ||
        item.en.toLowerCase().includes(q) ||
        item.ko.includes(q) || (item.de?.toLowerCase().includes(q)??false) ||
        (item.exampleJa ? item.exampleJa.includes(q) : false)
      );
    });
  }, [pack.items, query, level, sourceFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const slice = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="space-y-4 rounded-2xl border border-[#E5E1D9] bg-white p-5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {isKo
              ? `V4 통합 연어 사전 (${pack.totalCount.toLocaleString()}개)`
              : `V4 Full Collocation Library (${pack.totalCount.toLocaleString()})`}
          </h3>
          <p className="mt-0.5 font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? `큐레이션 ${pack.curatedCount.toLocaleString()} · Tatoeba 코퍼스 검증 ${pack.attestedCount.toLocaleString()}`
              : `Curated: ${pack.curatedCount.toLocaleString()} · Tatoeba-attested: ${pack.attestedCount.toLocaleString()}`}
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            data-testid="v4-collocation-search"
            placeholder={isKo ? '연어, 표제어, 뜻 검색...' : 'Search collocation, headword, meaning...'}
            className="w-full rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] py-1.5 pl-9 pr-3 text-xs text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevel(lvl);
                setPage(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                level === lvl
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]'
              }`}
            >
              {lvl === 'all' ? (isKo ? '전체' : 'All') : lvl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', isKo ? '전체 출처' : 'All Sources'],
              ['curated', isKo ? '큐레이션' : 'Curated'],
              ['tatoeba-attested', isKo ? '예문 검증' : 'Tatoeba-attested'],
            ] as const
          ).map(([src, label]) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setSourceFilter(src);
                setPage(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                sourceFilter === src
                  ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
        {filtered.length.toLocaleString()} {isKo ? '개 연어 일치' : 'matching collocations'}
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-[#E5E1D9] bg-[#F9F8F6]/70 p-3.5 dark:border-[#2C313E] dark:bg-[#222630]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p lang="ja" className="font-jp text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {item.ja}
                  </p>
                  <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {item.level} · {item.source === 'tatoeba-attested' ? (isKo ? 'Tatoeba 검증' : 'Tatoeba-attested') : (isKo ? '큐레이션' : 'Curated')}
                    {item.register && item.register !== 'neutral' ? ` · ${item.register}` : ''}
                  </p>
                </div>
                <AudioButton text={item.ja} reading={item.reading} compact />
              </div>

              {(item.en || item.ko) && (
                <p className="mt-1.5 text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                  {l(item.en||item.ko,item.ko||item.en,item.de||item.en)}
                </p>
              )}

              {item.senseIndex!==undefined&&<p className="mt-1 text-sm">{l('Linked sense','연결 의미','Verknüpfte Bedeutung')} {item.senseIndex+1}</p>}
              {item.exampleJa && (
                <div className="mt-2 border-t border-[#E5E1D9] pt-2 text-[11px] dark:border-[#2C313E]">
                  <p lang="ja" className="font-jp text-[#1C1B19] dark:text-[#F2F0EC]">
                    {item.exampleJa}
                  </p>
                  {item.exampleEn && (
                    <p className="mt-0.5 text-[#5C5952] dark:text-[#A4A9B4]">{l(item.exampleEn,item.exampleKo||item.exampleEn,item.exampleDe||item.exampleEn)}</p>
                  )}
                </div>
              )}
              {item.naturalnessNoteEn&&<p className="mt-2 text-sm leading-relaxed">{l(item.naturalnessNoteEn,item.naturalnessNoteKo||item.naturalnessNoteEn,item.naturalnessNoteDe||item.naturalnessNoteEn)}</p>}
            </div>

            {item.headwordId && (
              <button
                type="button"
                onClick={() => onInspectWord(item.headwordId,item.level)}
                className="mt-2.5 self-start text-[11px] font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
              >
                {l(`Inspect "${item.headword}" →`,`표제어 「${item.headword}」 보기 →`,`Wörterbucheintrag „${item.headword}“ →`)}
              </button>
            )}
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded-lg border border-[#E5E1D9] px-3 py-1 text-xs font-medium disabled:opacity-40 dark:border-[#2C313E]"
          >
            {isKo ? '이전' : 'Prev'}
          </button>
          <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="rounded-lg border border-[#E5E1D9] px-3 py-1 text-xs font-medium disabled:opacity-40 dark:border-[#2C313E]"
          >
            {isKo ? '다음' : 'Next'}
          </button>
        </div>
      )}
    </div>
  );
};
