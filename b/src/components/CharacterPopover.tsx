import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Brush, Volume2, X } from 'lucide-react';
import { UiLanguage } from '../types/curriculum';
import { useLocalePack } from '../contexts/LocaleContext';
import { getSentenceTranslation } from '../data/sentences';
import { t3 } from '../utils/i18n';
import { cancelSpeech, speakJapaneseSentence } from '../utils/audio';
import { trapFocusInContainer } from '../utils/interactionSafety';
import {
  CharacterInspectorResult,
  localizeKanjiMeta,
  localizeParticleGuide,
} from '../utils/linguistics';
import { FuriganaText } from './FuriganaText';
import { ShodoCanvas } from './ShodoCanvas';
import {
  ContextualLexicalPanel,
  type ReferenceAccessNotice,
} from '../convergence/ContextualLexicalLookup';

interface CharacterPopoverProps {
  data: CharacterInspectorResult | null;
  onClose: () => void;
  audioSpeed: number;
  preferredVoiceURI?: string;
  uiLanguage?: UiLanguage;
  contextSentence?: string;
  assistedDuringExercise?: boolean;
  sessionId?: string;
  occurrenceKey?: string;
  onReferenceAccess?: (notice: ReferenceAccessNotice) => void;
}

export const CharacterPopover: React.FC<CharacterPopoverProps> = ({
  data,
  onClose,
  audioSpeed,
  preferredVoiceURI,
  uiLanguage = 'en',
  contextSentence,
  assistedDuringExercise = false,
  sessionId,
  occurrenceKey,
  onReferenceAccess,
}) => {
  const [showBrushStudio, setShowBrushStudio] = useState<boolean>(false);
  const [selectedBrushChar, setSelectedBrushChar] = useState<string>('');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  useLocalePack('sentences');

  useEffect(() => {
    setSelectedBrushChar('');
  }, [data?.query]);

  useEffect(() => {
    if (!data) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        cancelSpeech();
        onClose();
        return;
      }
      trapFocusInContainer(dialogRef.current, e);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      previousFocusRef.current?.focus?.();
    };
  }, [data, onClose]);

  if (!data) return null;

  const localizedParticle = data.particleInfo
    ? localizeParticleGuide(data.particleInfo, uiLanguage)
    : undefined;

  const localizedKanjiDetails = data.kanjiDetails.map((k) =>
    localizeKanjiMeta(k, uiLanguage)
  );

  const activePracticeChar =
    selectedBrushChar ||
    (localizedKanjiDetails.length > 0
      ? localizedKanjiDetails[0].kanji
      : Array.from(data.query)[0] || data.query);

  const activeKanjiDetail = localizedKanjiDetails.find(
    (k) => k.kanji === activePracticeChar
  );

  const handlePlayWord = (text: string) => {
    speakJapaneseSentence(text, audioSpeed, undefined, undefined, undefined, preferredVoiceURI);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t3(
        uiLanguage,
        `Character and vocabulary reference for ${data.query}`,
        `${data.query} 문자 및 어휘 분석`,
        `Zeichen- und Vokabelanalyse für ${data.query}`
      )}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={() => {
        cancelSpeech();
        onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="min-w-0 w-full max-w-lg bg-[#FCFBF7] dark:bg-[#141923] border border-[#DFD6C7] dark:border-slate-800 rounded-2xl shadow-xl p-4 sm:p-6 max-h-[calc(100dvh-2rem)] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap min-w-0 items-start justify-between gap-3 pb-4 border-b border-[#E6DEC8] dark:border-slate-800">
          <div>
            <div className="text-xs text-stone-500 dark:text-slate-400">
              <span>
                {t3(
                  uiLanguage,
                  '原稿用紙・文字解剖 · Kanji, Kana & Corpus Inspector',
                  '原稿用紙・文字解剖 · 한자·가나·코퍼스 분석기',
                  '原稿用紙・文字解剖 · Kanji-, Kana- & Korpus-Inspektor'
                )}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap min-w-0 items-baseline gap-3">
              <h2
                lang="ja"
                className="font-jp-serif text-3xl font-bold text-stone-900 dark:text-white"
              >
                {data.query}
              </h2>
              {data.reading && (
                <span
                  lang="ja"
                  className="font-jp text-base font-medium text-[#C83E2B] dark:text-rose-400"
                >
                  {data.reading}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setShowBrushStudio((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                showBrushStudio
                  ? 'bg-[#C83E2B] text-white'
                  : 'bg-[#EFE9DC] dark:bg-stone-800 hover:bg-[#E5DEC9] dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100'
              }`}
            >
              <Brush className="w-3.5 h-3.5" />
              <span>{t3(uiLanguage, '書道 Brush', '書道 붓글씨', '書道 Pinsel')}</span>
            </button>
            <button
              type="button"
              onClick={() => handlePlayWord(data.query)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EFE9DC] dark:bg-stone-800 hover:bg-[#E5DEC9] dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{t3(uiLanguage, 'Pronounce', '발음 듣기', 'Vorlesen')}</span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label={t3(uiLanguage, 'Close inspector', '분석기 닫기', 'Inspektor schließen')}
              onClick={() => {
                cancelSpeech();
                onClose();
              }}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-stone-500 hover:text-stone-800 dark:hover:text-slate-200 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Shodō Brush Practice Drawer */}
        {showBrushStudio && (
          <div className="mt-4">
            {localizedKanjiDetails.length > 1 && (
              <div className="mb-2 flex flex-wrap min-w-0 items-center gap-1.5 text-xs text-stone-500">
                <span>
                  {t3(
                    uiLanguage,
                    'Select character to trace:',
                    '따라 쓸 글자 선택:',
                    'Zeichen zum Nachzeichnen wählen:'
                  )}
                </span>
                {localizedKanjiDetails.map((k) => (
                  <button
                    key={k.kanji}
                    type="button"
                    onClick={() => setSelectedBrushChar(k.kanji)}
                    className={`px-2.5 py-1 rounded-md font-jp-serif font-bold cursor-pointer ${
                      activePracticeChar === k.kanji
                        ? 'bg-[#C83E2B] text-white'
                        : 'bg-stone-200/70 dark:bg-slate-800 text-stone-800 dark:text-slate-200'
                    }`}
                  >
                    {k.kanji}
                  </button>
                ))}
              </div>
            )}
            <ShodoCanvas
              character={activePracticeChar}
              reading={
                activeKanjiDetail
                  ? `${activeKanjiDetail.onyomi} / ${activeKanjiDetail.kunyomi}`
                  : data.reading
              }
              meaning={activeKanjiDetail?.coreMeaning}
              strokeCount={activeKanjiDetail?.strokes}
              audioSpeed={audioSpeed}
              preferredVoiceURI={preferredVoiceURI}
              uiLanguage={uiLanguage}
              compact
            />
          </div>
        )}

        {/* Shared Kotoba Lexical Reference when supplied by unified host (§4, §5) */}
        <ContextualLexicalPanel
          surface={data.query}
          reading={data.reading}
          contextSentence={contextSentence || data.matchingSentences[0]?.japanese}
          uiLanguage={uiLanguage}
          lookupTrigger="deliberate-lookup"
          assistedDuringExercise={assistedDuringExercise}
          sessionId={sessionId}
          occurrenceKey={occurrenceKey}
          onReferenceAccess={onReferenceAccess}
        />

        {/* Particle Note if applicable */}
        {localizedParticle && (
          <div className="mt-4 p-3.5 bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 rounded-xl">
            <div className="text-xs font-bold text-[#C83E2B] dark:text-rose-400">
              {t3(uiLanguage, 'Particle Role', '조사 역할', 'Partikelfunktion')}: {localizedParticle.roleTitle}
            </div>
            <p className="mt-1 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
              {localizedParticle.explanation}
            </p>
          </div>
        )}

        {/* Kanji Breakdown Cards */}
        {localizedKanjiDetails.length > 0 && (
          <div className="mt-4">
            <div className="text-xs font-semibold text-stone-600 dark:text-slate-400 mb-2">
              {t3(
                uiLanguage,
                'Kanji Character Reference (原稿用紙バランス)',
                '한자 자형 참고 (원고지 균형)',
                'Kanji-Zeichenübersicht (原稿用紙バランス)'
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {localizedKanjiDetails.map((k) => (
                <div
                  key={k.kanji}
                  className="p-3.5 bg-[#F6F1E6] dark:bg-slate-900 border border-[#E2D9C5] dark:border-slate-800 rounded-xl flex items-start gap-3"
                >
                  <button
                    type="button"
                    title={t3(
                      uiLanguage,
                      'Click to practice brush calligraphy',
                      '클릭하여 서예 쓰기 연습',
                      'Klicken zum Üben der Pinselkalligrafie'
                    )}
                    onClick={() => {
                      setSelectedBrushChar(k.kanji);
                      setShowBrushStudio(true);
                    }}
                    lang="ja"
                    className="genko-cell w-12 h-12 rounded-lg bg-[#FCFBF7] dark:bg-[#141923] border border-[#C83E2B]/40 dark:border-rose-500/40 flex items-center justify-center font-jp-serif text-2xl font-bold text-stone-900 dark:text-white shrink-0 hover:border-[#C83E2B] cursor-pointer"
                  >
                    {k.kanji}
                  </button>
                  <div className="text-xs space-y-0.5 min-w-0">
                    <div className="font-semibold text-stone-900 dark:text-white truncate">
                      {k.coreMeaning}
                    </div>
                    {k.strokes > 0 && (
                      <div className="text-stone-500 dark:text-slate-400 font-mono-tabular">
                        {t3(
                          uiLanguage,
                          `Strokes: ${k.strokes}画`,
                          `획수: ${k.strokes}획`,
                          `Striche: ${k.strokes}画`
                        )}
                      </div>
                    )}
                    <div className="text-stone-500 dark:text-slate-400 truncate">
                      {t3(
                        uiLanguage,
                        `On: ${k.onyomi} · Kun: ${k.kunyomi}`,
                        `음독: ${k.onyomi} · 훈독: ${k.kunyomi}`,
                        `On: ${k.onyomi} · Kun: ${k.kunyomi}`
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Corpus Concordance Examples */}
        <div className="mt-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-slate-400 mb-2.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              {t3(
                uiLanguage,
                `Related Sentences in Corpus (${data.matchingSentences.length})`,
                `코퍼스 연관 문장 (${data.matchingSentences.length})`,
                `Verwandte Sätze im Korpus (${data.matchingSentences.length})`
              )}
            </span>
          </div>

          {data.matchingSentences.length === 0 ? (
            <div className="text-xs text-stone-400 dark:text-slate-500 py-3">
              {t3(
                uiLanguage,
                'No additional matching sentences found in the corpus.',
                '코퍼스에 추가로 일치하는 문장이 없습니다.',
                'Keine weiteren passenden Sätze im Korpus gefunden.'
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {data.matchingSentences.map((s) => (
                <div
                  key={s.id}
                  className="p-3 bg-stone-50 dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 rounded-xl flex items-center justify-between gap-3"
                >
                  <div>
                    <div lang="ja" className="text-sm font-semibold text-stone-900 dark:text-white">
                      <FuriganaText segments={s.segments} showFurigana={true} />
                    </div>
                    <div className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">
                      {getSentenceTranslation(s, uiLanguage)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlayWord(s.japanese)}
                    aria-label={t3(
                      uiLanguage,
                      `Play audio for ${s.japanese}`,
                      `${s.japanese} 음성 재생`,
                      `Audio abspielen für ${s.japanese}`
                    )}
                    className="p-2 rounded-lg bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-700 transition-colors shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
