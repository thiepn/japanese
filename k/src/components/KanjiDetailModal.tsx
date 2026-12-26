import {contextReviewWords,kanjiSpecialReview} from '../engine/reviewExercises';
import contextualWords from '../engine/kanjiR69Words.json';
import expandedContextualWords from '../engine/kanjiR76Words.json';
import completeContextualWords from '../engine/kanjiR78Words.json';
import { AudioButton } from './AudioButton';
import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, Plus, Sparkles, X, Columns2 } from 'lucide-react';
import { useKotoba } from '../context/KotobaContext';
import { contentService } from '../services/contentLoader';
import { HandwritingCanvas } from './HandwritingCanvas';
import { recommendVocabForKanji } from '../engine/planner';
import { getKnowledgeState } from '../engine/fsrsEngine';
import { exploreAttestedCompounds } from '../engine/lexicalIntelligence';
import { getKeiseiBreakdown, getVisualTwinsForKanji } from '../engine/kanjiRetention';

type ContextWord = { word: string; reading: string; en: string; ko: string; de: string; phrase?: string };
type ContextLanguage = 'en' | 'ko' | 'de';

function ContextWordSection({ words, language }: { words: ContextWord[]; language: ContextLanguage }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const copy = {
    en: { title: 'Readings in real words', instructions: 'Try reading each word aloud before revealing its full reading. Use the example phrase to see it in context.', reveal: 'Reveal reading', hide: 'Hide reading', context: 'In context', note: 'Reference practice only. Some examples are literary, formal, historical or specialized; they are not all everyday study priorities. Whole-word readings do not predict every use of a kanji. Review schedules are unchanged.' },
    ko: { title: '단어 속 실제 읽기', instructions: '독음을 확인하기 전에 단어를 소리 내어 읽어 보세요. 예시 표현으로 문맥도 익혀 보세요.', reveal: '읽기 확인', hide: '읽기 숨기기', context: '문맥', note: '참고 연습입니다. 문어·격식체·역사·전문 용어도 포함되므로 모두 일상 학습의 우선순위는 아닙니다. 단어 전체의 읽기를 모든 한자 용례에 적용할 수 없으며 복습 일정은 바뀌지 않습니다.' },
    de: { title: 'Lesungen im Wortkontext', instructions: 'Lies das Wort laut, bevor du die vollständige Lesung aufdeckst. Die Beispielphrase zeigt die Verwendung im Kontext.', reveal: 'Lesung aufdecken', hide: 'Lesung verbergen', context: 'Im Kontext', note: 'Nur Referenzübung. Manche Beispiele sind literarisch, formell, historisch oder fachsprachlich und nicht alle für den Alltag vorrangig. Ganzwortlesungen sind keine allgemeinen Kanji-Regeln. Der Wiederholungsplan bleibt unverändert.' },
  }[language];
  return (
    <section className="mt-5 space-y-2">
      <h3 className="text-sm font-semibold" style={{color:'var(--ink)'}}>{copy.title}</h3>
      <p className="text-xs" style={{color:'var(--muted)'}}>{copy.instructions}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {words.map(w => {
          const key = w.word + '|' + w.reading;
          const open = !!revealed[key];
          return <div key={key} className="rounded-xl border p-3 space-y-2" style={{background:'var(--card)',borderColor:'var(--stroke)'}}>
            <div lang="ja" className="font-jp text-xl font-semibold" style={{color:'var(--ink)'}}>{w.word}</div>
            <div className="text-sm" style={{color:'var(--ink)'}}>{w[language]}</div>
            {w.phrase && <div className="rounded-lg px-3 py-2" style={{background:'var(--paper)'}}>
              <span className="block text-[11px]" style={{color:'var(--muted)'}}>{copy.context}</span>
              <span lang="ja" className="font-jp text-sm" style={{color:'var(--ink)'}}>{w.phrase}</span>
            </div>}
            <div className="flex items-center flex-wrap gap-2">
              <button type="button" aria-expanded={open} onClick={() => setRevealed(prev => ({...prev,[key]:!open}))}
                className="rounded-lg border px-3 py-2 text-xs font-semibold" style={{borderColor:'var(--stroke)',color:'var(--ink)'}}>{open ? copy.hide : copy.reveal}</button>
              {open && <><span lang="ja" className="font-jp text-sm font-semibold" style={{color:'var(--ink)'}}>{w.reading}</span><AudioButton text={w.word} reading={w.reading} compact /></>}
            </div>
          </div>;
        })}
      </div>
      <p className="text-[11px]" style={{color:'var(--muted)'}}>{copy.note}</p>
    </section>
  );
}

export const KanjiDetailModal: React.FC = () => {
  const {
    inspectedKanjiLiteral,
    setInspectedKanjiLiteral,
    setInspectedWordId,
    preferences,
    memoryTargets,
    t,
    activateEntityForStudy,
    recordNonScheduledAttempt,
    launchStudy,
    activeStudy,
  } = useKotoba();

  const [strokes, setStrokes] = useState<string[]>([]);
  const [strokesLoading, setStrokesLoading] = useState(false);
  const [loadingWords, setLoadingWords] = useState(false);
  const [wordRevision, setWordRevision] = useState(0);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const kanji = inspectedKanjiLiteral ? contentService.kanjiByLiteral.get(inspectedKanjiLiteral) : undefined;

  useEffect(() => {
    setAddedNotice(null);
    if (!inspectedKanjiLiteral) return;
    let active = true;
    setStrokesLoading(true);
    contentService
      .loadKanjiStrokes()
      .then((all) => {
        if (!active) return;
        setStrokes(all[inspectedKanjiLiteral] || []);
        setStrokesLoading(false);
      })
      .catch(() => {
        if (active) setStrokesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [inspectedKanjiLiteral]);

  const attestedCompounds = useMemo(() => {
    if (!kanji) return [];
    const knownK = new Set<string>();
    for (const mt of memoryTargets) {
      if (mt.entityType !== 'kanji') continue;
      const st = getKnowledgeState(mt);
      if (st === 'established' || st === 'maintenance' || st === 'reviewing') {
        const lit = mt.entityId.startsWith('kanji:U+')
          ? String.fromCodePoint(parseInt(mt.entityId.slice(8), 16))
          : mt.entityId;
        knownK.add(lit);
      }
    }
    return exploreAttestedCompounds(
      [kanji.literal],
      contentService.getAllLoadedVocab(),
      memoryTargets,
      knownK
    ).slice(0, 8);
  }, [kanji, memoryTargets, wordRevision]);

  const keisei = useMemo(
    () => (kanji ? getKeiseiBreakdown(kanji, contentService.kanjiByLiteral) : null),
    [kanji]
  );

  const visualTwins = useMemo(
    () => (kanji ? getVisualTwinsForKanji(kanji.literal, contentService.kanjiByLiteral) : []),
    [kanji]
  );

  if (!inspectedKanjiLiteral || !kanji) return null;

  const isKo = preferences.uiLanguage === 'ko';
  const wordExamples = [...(contextualWords as Record<string, ContextWord[]>)[kanji.literal] || [], ...(expandedContextualWords as Record<string, ContextWord[]>)[kanji.literal] || [], ...(completeContextualWords as Record<string, ContextWord[]>)[kanji.literal] || []];
  const relatedVocab = recommendVocabForKanji(kanji, contentService.vocabById, preferences.selectedLevel);
  const kanjiTargets = memoryTargets.filter((m) => m.entityId === kanji.id);

  const handleAddKanji = async () => {
    await activateEntityForStudy('kanji', kanji.id);
    setAddedNotice(isKo ? '한자 FSRS 복습 목록에 추가되었습니다.' : 'Added to Kanji Academy FSRS study.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog" data-reference-detail="" data-reference-id={kanji.id}
      aria-modal="true"
      aria-label={`Kanji ${kanji.literal}`}
      onClick={() => setInspectedKanjiLiteral(null)}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#E5E1D9] bg-white p-6 shadow-2xl dark:border-[#2C313E] dark:bg-[#1A1D24]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] dark:border-[#2C313E] dark:bg-[#222630]">
              <span lang="ja" className="font-jp text-5xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                {kanji.literal}
              </span>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo && kanji.meaningsKo.length
                  ? `${kanji.meaningsKo.join(', ')}`
                  : kanji.meaningsEn.join(', ')}
              </h2>
              {isKo && (
                <p className="mt-0.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                  EN: {kanji.meaningsEn.join(', ')}
                </p>
              )}
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                <span>Band {kanji.band}</span>
                <span aria-hidden="true">·</span>
                <span>{kanji.grade === 8 ? (isKo ? '중학 상용' : 'Secondary Jōyō') : `Grade ${kanji.grade}`}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-nums">{kanji.strokes} {isKo ? '획' : 'strokes'}</span>
                {kanji.jlptEstimate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Est. {kanji.jlptEstimate}</span>
                  </>
                )}
                {kanji.freq && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-nums">Freq #{kanji.freq}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setInspectedKanjiLiteral(null)}
            aria-label={t.common.close}
            className="rounded-lg border border-[#E5E1D9] p-2 text-[#5C5952] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#A4A9B4]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {addedNotice && (
          <div className="mt-4 rounded-lg bg-[#2E7D5B]/12 px-3 py-2 text-xs font-medium text-[#2E7D5B] dark:text-[#4FB286]">
            {addedNotice}
          </div>
        )}

        {/* Readings & Hanja Bridge */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-[#F9F8F6] p-4 dark:bg-[#222630]">
            <h3 className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '일본어 음독 · 훈독 (문맥 우선)' : "Japanese On'yomi & Kun'yomi"}
            </h3>
            <div className="mt-2 space-y-1.5 text-sm">
              <div>
                <span className="font-medium text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? '음독: ' : 'On: '}</span>
                <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {kanji.onYomi.join('・') || '—'}
                </span>
              </div>
              <div>
                <span className="font-medium text-[#5C5952] dark:text-[#A4A9B4]">{isKo ? '훈독: ' : 'Kun: '}</span>
                <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                  {kanji.kunYomi.join('・') || '—'}
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo
                ? '모든 독음을 고립 암기하기보다 아래 실용 어휘 문맥으로 익히세요.'
                : 'Acquire active readings through actual vocabulary below rather than memorizing isolated lists.'}
            </p>
          </div>

          {preferences.hanjaBridgeEnabled && (
            <div className="rounded-lg bg-[#F9F8F6] p-4 dark:bg-[#222630]">
              <h3 className="text-xs font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                {t.dictionary.hanjaBridgeTitle}
              </h3>
              <div className="mt-2 space-y-1 text-sm">
                <div>
                  <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '한국 한자음: ' : 'Korean Hanja Reading: '}
                  </span>
                  <span lang="ko" className="font-ko font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {kanji.koreanHangul.join(', ') || (isKo ? '국자/미등재' : 'Japanese kokuji / N/A')}
                  </span>
                </div>
                {kanji.koreanHanjaTraditional && (
                  <div>
                    <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? '대응 정자체(한국 한자): ' : 'Traditional Korean Hanja form: '}
                    </span>
                    <span lang="ko" className="font-jp text-lg font-bold text-[#27496D] dark:text-[#6B9FD4]">
                      {kanji.koreanHanjaTraditional}
                    </span>
                  </div>
                )}
                {kanji.meaningsKo.length > 0 && (
                  <p lang="ko" className="font-ko text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '훈: ' : 'Korean meaning: '}
                    {kanji.meaningsKo.join(', ')}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {wordExamples.length > 0 && <ContextWordSection key={kanji.literal} words={wordExamples} language={preferences.uiLanguage} />}
        {!activeStudy&&contextReviewWords(kanji,contentService.getAllLoadedVocab()).length>0&&<button type="button" className="r74-return mt-3" onClick={()=>{
          const pool=contentService.getAllLoadedVocab();
          const count=Math.min(4,contextReviewWords(kanji,pool).length);
          const items=Array.from({length:count},(_,i)=>kanjiSpecialReview({ability:'kanji-context-reading',senseIndex:0},kanji,pool,preferences.uiLanguage,i))
            .filter((x):x is NonNullable<typeof x>=>Boolean(x)).map(x=>({...x,scheduledEligible:false,targetId:undefined}));
          if(!items.length)return;
          setInspectedKanjiLiteral(null);
          launchStudy({mode:'practice-no-schedule',practiceOnly:true,entityType:'kanji',titleEn:'Kanji word readings · '+kanji.literal,titleKo:'단어 속 한자 읽기 · '+kanji.literal,practiceItems:items});
        }}>{isKo?'단어 읽기 연습 (일정 유지)':preferences.uiLanguage==='de'?'Wortlesungen üben (Plan unverändert)':'Practice word readings (no schedule)'}</button>}
        {/* Keisei Phonetic-Semantic Breakdown */}
        {keisei && (() => {
          const totalFamily = keisei.regularSiblings.length + keisei.exceptionSiblings.length;
          const regularityPct = totalFamily > 0 ? Math.round((keisei.regularSiblings.length / totalFamily) * 100) : 100;
          const otherRegular = keisei.regularSiblings.filter((s) => s.kanji.literal !== kanji.literal);
          const otherExceptions = keisei.exceptionSiblings.filter((s) => s.kanji.literal !== kanji.literal);
          return (
            <div
              data-testid="kanji-keisei-section"
              className="mt-4 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
                  <h3 className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? '형성자 음부 패밀리 (Keisei)' : 'Keisei Phonetic-Semantic Breakdown'}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 text-xs font-medium">
                    {keisei.isRegular ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D5B] dark:text-[#4FB286]" aria-hidden="true" />
                        <span className="text-[#2E7D5B] dark:text-[#4FB286]">
                          {isKo ? '규칙 음독 일치' : 'Regular Sound Match'}
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5 text-[#C83E2B] dark:text-[#E56A57]" aria-hidden="true" />
                        <span className="text-[#C83E2B] dark:text-[#E56A57]">
                          {isKo ? '예외 음독 주의' : 'Sound Exception'}
                        </span>
                      </>
                    )}
                  </span>
                  <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? `계열 규칙률 ${regularityPct}%` : `${regularityPct}% family match`}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-2.5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <div className="text-[11px] font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '음부 (소리 신호)' : 'Phonetic Cue'}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span lang="ja" className="font-jp text-xl font-bold text-[#27496D] dark:text-[#6B9FD4]">
                      {keisei.series.phonetic}
                    </span>
                    <span lang="ja" className="font-jp text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      → {keisei.series.primaryOnYomi.join('・')}
                    </span>
                  </div>
                  {preferences.hanjaBridgeEnabled && keisei.series.koreanHangul.length > 0 && (
                    <div className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo
                        ? `한국 한자음 계열: ${keisei.series.koreanHangul.join(', ')}`
                        : `Korean Hanja: ${keisei.series.koreanHangul.join(', ')}`}
                    </div>
                  )}
                </div>

                <div className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-2.5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <div className="text-[11px] font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '의부 (의미 부수)' : 'Semantic Radical(s)'}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    {keisei.semanticComponents.length > 0 ? (
                      keisei.semanticComponents.map((cp) => (
                        <span
                          key={cp}
                          lang="ja"
                          className="font-jp inline-flex h-7 w-7 items-center justify-center rounded border border-[#E5E1D9] bg-[#F9F8F6] text-base font-semibold dark:border-[#2C313E] dark:bg-[#222630]"
                        >
                          {cp}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? '음부 자체가 기본 한자' : 'Base phonetic glyph'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="rounded-lg border border-[#E5E1D9] bg-white px-3 py-2.5 dark:border-[#2C313E] dark:bg-[#1A1D24]">
                  <div className="text-[11px] font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? '계열 해설' : 'Series Insight'}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#1C1B19] dark:text-[#F2F0EC]">
                    {isKo ? keisei.series.noteKo : keisei.series.noteEn}
                  </p>
                </div>
              </div>

              {(otherRegular.length > 0 || otherExceptions.length > 0) && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E1D9] pt-3 dark:border-[#2C313E]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-medium text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? '소리 형제:' : 'Sound siblings:'}
                    </span>
                    {otherRegular.map((sib) => (
                      <button
                        key={sib.kanji.literal}
                        type="button"
                        onClick={() => setInspectedKanjiLiteral(sib.kanji.literal)}
                        title={`${sib.kanji.literal} (${sib.kanji.onYomi.join('・')})`}
                        className="font-jp inline-flex items-center gap-1 rounded border border-[#2E7D5B]/40 bg-white px-2 py-1 text-xs font-semibold text-[#1C1B19] hover:border-[#C83E2B] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                      >
                        <span>{sib.kanji.literal}</span>
                        <span className="text-[10px] font-normal text-[#2E7D5B] dark:text-[#4FB286]">
                          {sib.matchedOnYomi || sib.kanji.onYomi[0] || ''}
                        </span>
                      </button>
                    ))}
                    {otherExceptions.map((sib) => (
                      <button
                        key={sib.kanji.literal}
                        type="button"
                        onClick={() => setInspectedKanjiLiteral(sib.kanji.literal)}
                        title={`${sib.kanji.literal} (${sib.kanji.onYomi.join('・')})`}
                        className="font-jp inline-flex items-center gap-1 rounded border border-[#C83E2B]/40 bg-white px-2 py-1 text-xs font-semibold text-[#1C1B19] hover:border-[#C83E2B] dark:bg-[#1A1D24] dark:text-[#F2F0EC]"
                      >
                        <span>{sib.kanji.literal}</span>
                        <span className="text-[10px] font-normal text-[#C83E2B] dark:text-[#E56A57]">
                          {sib.kanji.onYomi[0] || ''}
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const familyIds = [
                        kanji.id,
                        ...otherRegular.map((s) => s.kanji.id),
                        ...otherExceptions.map((s) => s.kanji.id),
                      ].slice(0, 12);
                      setInspectedKanjiLiteral(null);
                      launchStudy({
                        mode: 'kanji-lesson',
                        titleEn: `Sound Family: ${keisei.series.phonetic} (${keisei.series.primaryOnYomi.join('・')})`,
                        titleKo: `형성자 음부 계열: ${keisei.series.phonetic} (${keisei.series.primaryOnYomi.join('・')})`,
                        entityType: 'kanji',
                        kanjiIds: familyIds,
                        practiceOnly: true,
                      });
                    }}
                    className="text-xs font-semibold text-[#27496D] hover:underline dark:text-[#6B9FD4] whitespace-nowrap"
                  >
                    {isKo ? '이 음부 패밀리 훈련 →' : 'Drill Sound Family →'}
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {/* Visual Twins ("Doppelgängers") Side-by-Side Diff */}
        {visualTwins.length > 0 && (
          <div
            data-testid="kanji-twins-section"
            className="mt-4 rounded-xl border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24]"
          >
            {visualTwins.slice(0, 1).map(({ cluster, diffs }) => {
              const allShared = Array.from(new Set(diffs.flatMap((d) => d.sharedComponents)));
              return (
                <div key={cluster.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Columns2 className="h-4 w-4 text-[#C83E2B] dark:text-[#E56A57]" aria-hidden="true" />
                      <h3 className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                        {isKo ? `혼동 쌍둥이 비교 · ${cluster.titleKo}` : `Visual Twins Diff · ${cluster.titleEn}`}
                      </h3>
                    </div>
                    {allShared.length > 0 && (
                      <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                        {isKo ? '공통 부품: ' : 'Shared: '}
                        <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                          {allShared.join(' ')}
                        </span>
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                    {isKo ? cluster.focusTipKo : cluster.focusTipEn}
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-4">
                    {diffs.map((item) => {
                      const isCurrent = item.kanji.literal === kanji.literal;
                      return (
                        <button
                          key={item.kanji.literal}
                          type="button"
                          onClick={() => setInspectedKanjiLiteral(item.kanji.literal)}
                          className={`rounded-lg border p-2.5 text-left transition-colors ${
                            isCurrent
                              ? 'border-[#C83E2B] bg-[#C83E2B]/5 dark:bg-[#C83E2B]/10'
                              : 'border-[#E5E1D9] bg-[#F9F8F6] hover:border-[#27496D] dark:border-[#2C313E] dark:bg-[#222630]'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-1">
                            <span lang="ja" className="font-jp text-2xl font-bold text-[#1C1B19] dark:text-[#F2F0EC]">
                              {item.kanji.literal}
                            </span>
                            <span className="font-mono-nums text-[10px] text-[#5C5952] dark:text-[#A4A9B4]">
                              {item.kanji.strokes}{isKo ? '획' : 'st'}
                            </span>
                          </div>
                          <div className="mt-1 truncate text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                            {isKo ? item.kanji.meaningsKo[0] || item.kanji.meaningsEn[0] : item.kanji.meaningsEn[0]}
                          </div>
                          <div className="mt-1 text-[11px] text-[#C83E2B] dark:text-[#E56A57]">
                            {item.uniqueComponents.length > 0 ? (
                              <>
                                {isKo ? '차이: ' : 'Unique: '}
                                <span lang="ja" className="font-jp font-semibold">
                                  {item.uniqueComponents.join(' ')}
                                </span>
                              </>
                            ) : (
                              <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                                {isKo ? '획 위치·비율 주의' : 'Check stroke shape'}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Components & Visually Similar Kanji */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#E5E1D9] p-3.5 dark:border-[#2C313E]">
            <h3 className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '시각 구성요소 (KRADFILE)' : 'Visible Components (KRADFILE)'}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {kanji.components.map((cp) => (
                <span
                  key={cp}
                  lang="ja"
                  className="font-jp inline-flex h-8 w-8 items-center justify-center rounded border border-[#E5E1D9] bg-[#F9F8F6] text-base font-medium dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  {cp}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#E5E1D9] p-3.5 dark:border-[#2C313E]">
            <h3 className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? '유사 형태 한자 비교' : 'Visually Similar Kanji'}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {kanji.similarKanji.length > 0 ? (
                kanji.similarKanji.map((sim) => (
                  <button
                    key={sim}
                    type="button"
                    onClick={() => setInspectedKanjiLiteral(sim)}
                    className="font-jp inline-flex h-8 w-8 items-center justify-center rounded border border-[#E5E1D9] bg-white text-base font-semibold hover:border-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630]"
                  >
                    {sim}
                  </button>
                ))
              ) : (
                <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">—</span>
              )}
            </div>
          </div>
        </div>

        {/* Connected Vocabulary */}
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
            {isKo ? '연결된 실용 어휘 (문맥 독음 학습)' : 'Connected Practical Vocabulary'}
          </h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {relatedVocab.length > 0 ? (
              relatedVocab.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setInspectedKanjiLiteral(null);
                    setInspectedWordId(v.id);
                  }}
                  className="flex items-center justify-between rounded-lg border border-[#E5E1D9] bg-white px-3 py-2 text-left hover:border-[#C83E2B] dark:border-[#2C313E] dark:bg-[#222630]"
                >
                  <div>
                    <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {v.primaryForm}
                    </span>
                    <span lang="ja" className="font-jp ml-2 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {v.primaryReading}
                    </span>
                    <div className="mt-0.5 truncate text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {isKo ? (v.senses.find(s => s.index === (v.instructionSense ?? 0)) || v.senses[0])?.ko[0] || (v.senses.find(s => s.index === (v.instructionSense ?? 0)) || v.senses[0])?.en[0] : preferences.uiLanguage === "de" ? (v.senses.find(s => s.index === (v.instructionSense ?? 0)) || v.senses[0])?.de || (v.senses.find(s => s.index === (v.instructionSense ?? 0)) || v.senses[0])?.en[0] : (v.senses.find(s => s.index === (v.instructionSense ?? 0)) || v.senses[0])?.en[0]}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#27496D] dark:text-[#6B9FD4]">{v.level}</span>
                </button>
              ))
            ) : (
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '현재 불러온 어휘에서 연결된 단어가 없습니다.'
                  : 'No matching word in the loaded courses.'}
              </p>
            )}
          </div>
          {kanji.exampleVocabIds.some(id => !contentService.vocabById.has(id)) && <button type="button" disabled={loadingWords} onClick={async () => {
            setLoadingWords(true); try { await contentService.loadAllCuratedVocab(); setWordRevision(v => v+1); } catch { setAddedNotice(isKo ? '어휘를 불러올 수 없습니다.' : preferences.uiLanguage === 'de' ? 'Wortschatz konnte nicht geladen werden.' : 'Unable to load vocabulary.'); } finally { setLoadingWords(false); }
          }} className="mt-2 text-xs px-3 py-2 rounded-lg border border-[#E5E1D9] dark:border-[#2C313E] disabled:opacity-50">{loadingWords ? (isKo ? '불러오는 중…' : preferences.uiLanguage === 'de' ? 'Laden…' : 'Loading…') : (isKo ? '모든 과정의 연결 어휘 보기' : preferences.uiLanguage === 'de' ? 'Verknüpfte Wörter aller Kurse laden' : 'Load linked words from all courses')}</button>}
          {attestedCompounds.length > 0 && (
            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-semibold text-[#5C5952] dark:text-[#A4A9B4]">
                  {isKo ? '실제 복합어 네트워크 (인지 상태 연동)' : 'Attested Kanji Compounds (Live Familiarity)'}
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    const ids = attestedCompounds.map((c) => c.entry.id);
                    setInspectedKanjiLiteral(null);
                    launchStudy({
                      mode: 'free-practice',
                      titleEn: `Compounds with ${kanji.literal}`,
                      titleKo: `「${kanji.literal}」 포함 복합어 훈련`,
                      entityType: 'lexeme',
                      entryIds: ids,
                    });
                  }}
                  className="text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
                >
                  {isKo ? '복합어 연습' : 'Practice Compounds'}
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {attestedCompounds.map((c) => (
                  <button
                    key={c.entry.id}
                    type="button"
                    onClick={() => {
                      setInspectedKanjiLiteral(null);
                      setInspectedWordId(c.entry.id);
                    }}
                    className={`rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors hover:border-[#C83E2B] ${
                      c.knowledgeState === 'established' || c.knowledgeState === 'maintenance'
                        ? 'border-[#2E7D5B]/50 bg-[#2E7D5B]/5 dark:bg-[#4EA87E]/10'
                        : 'border-[#E5E1D9] bg-[#F9F8F6] dark:border-[#2C313E] dark:bg-[#222630]'
                    }`}
                  >
                    <span lang="ja" className="font-jp font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                      {c.entry.primaryForm}
                    </span>{' '}
                    <span className="text-[#5C5952] dark:text-[#A4A9B4]">
                      {c.entry.primaryReading} · {c.knowledgeState}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Optional Handwriting & Stroke-Order Studio */}
        <div className="mt-6 border-t border-[#E5E1D9] pt-5 dark:border-[#2C313E]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.academy.kanjiHandwriting}
            </h3>
            <span className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">KanjiVG r20260714 (CC-BY-SA 3.0)</span>
          </div>
          {strokesLoading ? (
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.common.loading}</p>
          ) : (
            <HandwritingCanvas
              literal={kanji.literal}
              strokePaths={strokes}
              onSelfAssess={(matched) => {
                recordNonScheduledAttempt({
                  id: `att-hw-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  localDate: new Date().toISOString().slice(0, 10),
                  sessionId: 'handwriting-studio',
                  entityType: 'kanji',
                  entityId: kanji.id,
                  exerciseFamily: 'kanji-handwriting',
                  testedAbility: 'kanji-handwriting',
                  evidenceKind: 'direct',
                  scheduledEligible: false,
                  outcome: matched ? 'correct' : 'incorrect',
                  durationMs: 0,
                });
                setAddedNotice(
                  matched
                    ? isKo
                      ? '자유 쓰기 자기평가가 기록되었습니다.'
                      : 'Freehand self-assessment recorded.'
                    : isKo
                      ? '다시 연습 필요로 기록되었습니다.'
                      : 'Logged for additional writing practice.'
                );
              }}
            />
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddKanji}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A57]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.addToStudy}
            </button>
            <button
              type="button"
              onClick={() => {
                const kid = kanji.id;
                setInspectedKanjiLiteral(null);
                launchStudy({
                  mode: 'kanji-lesson',
                  titleEn: `Kanji Practice: ${kanji.literal}`,
                  titleKo: `한자 집중 훈련: ${kanji.literal}`,
                  entityType: 'kanji',
                  kanjiIds: [kid],
                  practiceOnly: false,
                });
              }}
              className="rounded-lg border border-[#E5E1D9] px-3.5 py-2 text-xs font-medium text-[#1C1B19] hover:bg-[#F2EFEA] dark:border-[#2C313E] dark:text-[#F2F0EC]"
            >
              {t.academy.kanjiStudyQuiz}
            </button>
          </div>
          <div className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {kanjiTargets.length > 0
              ? kanjiTargets.map((mt) => `${mt.ability}: ${getKnowledgeState(mt)}`).join(' · ')
              : isKo
                ? '미학습 한자'
                : 'Not yet scheduled'}
          </div>
        </div>
      </div>
    </div>
  );
};
