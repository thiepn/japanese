import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { MoraContrastDrill, PitchContrastGroup, PitchContrastItem } from '../../types/content';
import { segmentMorae } from '../../engine/deinflect';
import { AudioButton } from '../AudioButton';

interface MoraPitchLabPanelProps {
  isKo: boolean;
  moraDrills: MoraContrastDrill[];
  pitchGroups: PitchContrastGroup[];
}

function buildPitchSteps(reading: string, dropAfterMora: number) {
  const seg = segmentMorae(reading);
  return seg.morae.map((mora, idx) => {
    const pos = idx + 1;
    let high = false;
    if (dropAfterMora === 0) high = pos >= 2;
    else if (dropAfterMora === 1) high = pos === 1;
    else high = pos >= 2 && pos <= dropAfterMora;
    return { mora, high, dropAfter: dropAfterMora > 0 && pos === dropAfterMora };
  });
}

const MORA_CAT_LABELS: Record<string, { en: string; ko: string }> = {
  'long-vowel': { en: 'Long Vowels', ko: '장음 대조' },
  geminate: { en: 'Gemination (っ)', ko: '촉음 (っ) 대조' },
  palatal: { en: 'Palatal (ゃ/ゅ/ょ)', ko: '요음 대조' },
  'moraic-n': { en: 'Moraic N (ん)', ko: '발음(ん) 박자' },
  katakana: { en: 'Katakana Loanwords', ko: '가타카나 리듬' },
};

export const MoraPitchLabPanel: React.FC<MoraPitchLabPanelProps> = ({
  isKo,
  moraDrills,
  pitchGroups,
}) => {
  const [section, setSection] = useState<'mora' | 'pitch'>('mora');
  const [moraCat, setMoraCat] = useState<string>('all');
  const [pitchQuery, setPitchQuery] = useState('');

  const filteredMora = useMemo(
    () => (moraCat === 'all' ? moraDrills : moraDrills.filter((d) => d.category === moraCat)),
    [moraDrills, moraCat]
  );

  const filteredPitch = useMemo(() => {
    const q = pitchQuery.trim().toLowerCase();
    if (!q) return pitchGroups;
    return pitchGroups.filter(
      (g) =>
        g.reading.includes(q) ||
        g.noteEn.toLowerCase().includes(q) ||
        g.noteKo.includes(q) ||
        g.items.some(
          (it) =>
            it.form.includes(q) ||
            it.en.toLowerCase().includes(q) ||
            it.ko.includes(q)
        )
    );
  }, [pitchGroups, pitchQuery]);

  const renderPitchItem = (it: PitchContrastItem, groupReading: string) => {
    const drop = it.dropAfterMora ?? it.accentDrop ?? 0;
    const pattern = it.patternType ?? it.pattern ?? (drop === 0 ? 'heiban' : drop === 1 ? 'atamadaka' : 'nakadaka');
    const itemReading = it.reading || groupReading;
    const steps = buildPitchSteps(itemReading, drop);
    return (
      <div
        key={`${it.form}-${itemReading}-${drop}`}
        className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F9F8F6] px-3 py-2 dark:bg-[#222630]"
      >
        <div>
          <div className="flex items-baseline gap-2">
            <span lang="ja" className="font-jp text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
              {it.form}
            </span>
            <span className="font-mono-nums text-[11px] text-[#C83E2B] dark:text-[#E86F5B]">
              {pattern} · ↓{drop}
            </span>
          </div>
          <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo ? it.ko : it.en}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-end gap-0.5 font-jp text-xs" aria-label={`Pitch ${pattern}`}>
            {steps.map((s, idx) => (
              <span
                key={idx}
                className={`px-1 ${
                  s.high
                    ? 'border-t-2 border-[#C83E2B] pt-0.5 font-semibold text-[#1C1B19] dark:border-[#E86F5B] dark:text-[#F2F0EC]'
                    : 'border-b border-[#5C5952]/50 pb-0.5 text-[#5C5952] dark:text-[#A4A9B4]'
                }`}
              >
                {s.mora}
                {s.dropAfter ? '┐' : ''}
              </span>
            ))}
          </div>
          <AudioButton text={it.form} reading={itemReading} compact />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="lab-tab-mora"
            onClick={() => setSection('mora')}
            className={`max-w-full whitespace-normal rounded-lg px-3.5 py-2 text-xs font-medium ${
              section === 'mora'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo ? `모라·장단음 대조 (${moraDrills.length})` : `Mora Contrast Drills (${moraDrills.length})`}
          </button>
          <button
            type="button"
            data-testid="lab-tab-pitch"
            onClick={() => setSection('pitch')}
            className={`max-w-full whitespace-normal rounded-lg px-3.5 py-2 text-xs font-medium ${
              section === 'pitch'
                ? 'bg-[#27496D] text-white dark:bg-[#6B9FD4] dark:text-[#111318]'
                : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
            }`}
          >
            {isKo
              ? `도쿄 표준어 피치 참고 (${pitchGroups.length})`
              : `Tokyo pitch reference (${pitchGroups.length})`}
          </button>
        </div>

        <p className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
          {isKo
            ? '도쿄 표준어 피치 참고 자료입니다. 외부 전문가 검증을 거치지 않았습니다.'
            : 'Curated Tokyo pitch references; not independently verified.'}
        </p>
      </div>

      {section === 'mora' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMoraCat('all')}
              className={`rounded-lg px-3 py-1 text-xs font-medium ${
                moraCat === 'all'
                  ? 'bg-[#C83E2B] text-white'
                  : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
              }`}
            >
              {isKo ? '전체' : 'All'} ({moraDrills.length})
            </button>
            {Object.keys(MORA_CAT_LABELS).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setMoraCat(cat)}
                className={`rounded-lg px-3 py-1 text-xs font-medium ${
                  moraCat === cat
                    ? 'bg-[#C83E2B] text-white'
                    : 'border border-[#E5E1D9] bg-white text-[#5C5952] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#A4A9B4]'
                }`}
              >
                {isKo ? MORA_CAT_LABELS[cat].ko : MORA_CAT_LABELS[cat].en}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredMora.map((d) => {
              const mA = segmentMorae(d.pairA.reading);
              const mB = segmentMorae(d.pairB.reading);
              const catMeta = MORA_CAT_LABELS[d.category];
              return (
                <div
                  key={d.id}
                  className="rounded-xl border border-[#E5E1D9] bg-white p-4 space-y-3 dark:border-[#2C313E] dark:bg-[#1A1D24]"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    <span>{catMeta ? (isKo ? catMeta.ko : catMeta.en) : d.category}</span>
                    <span className="font-mono-nums">
                      {mA.moraCount} vs {mB.moraCount} {isKo ? '모라' : 'morae'}
                    </span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      { p: d.pairA, m: mA },
                      { p: d.pairB, m: mB },
                    ].map(({ p, m }, idx) => (
                      <div key={idx} className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-[#222630]">
                        <div className="flex items-start justify-between gap-1">
                          <div>
                            <p lang="ja" className="font-jp text-base font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                              {p.form}
                            </p>
                            <p lang="ja" className="font-jp text-xs text-[#27496D] dark:text-[#6B9FD4]">
                              {m.morae.join(' · ')}
                            </p>
                          </div>
                          <AudioButton text={p.form} reading={p.reading} compact />
                        </div>
                        <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                          {isKo ? p.ko : p.en}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? d.tipKo : d.tipEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {section === 'pitch' && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5952]" aria-hidden="true" />
            <input
              type="search"
              value={pitchQuery}
              onChange={(e) => setPitchQuery(e.target.value)}
              placeholder={isKo ? '읽기, 한자, 뜻 검색 (예: はし, あめ)...' : 'Search reading, kanji, gloss (e.g. はし, あめ)...'}
              className="w-full rounded-lg border border-[#E5E1D9] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
            />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredPitch.slice(0, 60).map((g) => (
              <div
                key={g.id}
                className="rounded-xl border border-[#E5E1D9] bg-white p-4 space-y-2.5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
              >
                <div className="flex items-center justify-between text-xs">
                  <span lang="ja" className="font-jp font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {g.reading}
                  </span>
                  <span className="font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {g.items.length} {isKo ? '대조어' : 'contrasts'}
                  </span>
                </div>
                <div className="space-y-1.5">{g.items.map((it) => renderPitchItem(it, g.reading))}</div>
                <p className="text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? g.noteKo : g.noteEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
