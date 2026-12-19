import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Eye,
  FlipHorizontal2,
  PencilLine,
  RotateCcw,
  Shuffle,
  Undo2,
  Volume2,
} from 'lucide-react';
import { KANA_BY_ID } from '../data/kanaInventory';
import type { JapaneseFontStyle } from '../domain/types';
import {
  getFlashcardSummary,
  type FlashcardSessionState,
  type ResolvedCardDirection,
} from '../engine/flashcards';
import { useApp } from '../context/AppContext';
import { formatMeaning, pickLocalized, tr } from '../i18n';
import { HanamaruStamp } from './JapaneseAccents';

interface FlashcardStudyStageProps {
  session: FlashcardSessionState;
  onFlip: () => void;
  onGrade: (result: 'know' | 'learning') => void;
  onUndo: () => void;
  onBackToBuilder: () => void;
  onRestartShuffled: () => void;
  onPracticeTricky: (trickyIds: string[]) => void;
  onSwitchDirectionToKanaToSound: () => void;
}

const SWIPE_COMMIT_PX = 90;

function fontClassFor(style: JapaneseFontStyle): string {
  if (style === 'serif') return 'font-jp-serif';
  if (style === 'brush') return 'font-jp-brush';
  return 'font-jp-sans';
}

function formatElapsed(ms: number): string {
  const totalSec = Math.max(1, Math.round(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return mins > 0 ? `${mins}m ${secs.toString().padStart(2, '0')}s` : `${secs}s`;
}

export const FlashcardStudyStage: React.FC<FlashcardStudyStageProps> = ({
  session,
  onFlip,
  onGrade,
  onUndo,
  onBackToBuilder,
  onRestartShuffled,
  onPracticeTricky,
  onSwitchDirectionToKanaToSound,
}) => {
  const {
    state,
    commandPaletteOpen,
    inspectedKanaId,
    audioCapabilities,
    playAudio,
    toggleBookmark,
    openCharacterModal,
  } = useApp();

  const locale = state.settings.locale;
  const showHangul = locale === 'ko' && state.settings.showHangulCues;
  const currentCard = session.queue[0] ?? null;
  const unit = currentCard ? KANA_BY_ID[currentCard.kanaId] : null;
  const counterpart =
    unit && unit.counterpartId ? KANA_BY_ID[unit.counterpartId] ?? null : null;

  const isCompleted = session.queue.length === 0;
  const [completedAtMs, setCompletedAtMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (isCompleted) {
      setCompletedAtMs(Date.now());
    }
  }, [isCompleted]);

  // Swipe drag state
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  // Auto-play audio when card changes
  const lastAutoplayedCardRef = useRef<string | null>(null);
  useEffect(() => {
    if (!currentCard || !unit) return;
    const key = `${currentCard.cardKey}:${currentCard.missCount}`;
    if (lastAutoplayedCardRef.current === key) return;
    lastAutoplayedCardRef.current = key;

    const shouldPlay =
      (currentCard.direction === 'audio_to_kana' || session.options.autoplayAudio) &&
      audioCapabilities.hasJapaneseVoice;
    if (shouldPlay) {
      playAudio(unit.char);
    }
  }, [currentCard, unit, session.options.autoplayAudio, audioCapabilities.hasJapaneseVoice, playAudio]);

  // Keyboard shortcuts
  useEffect(() => {
    if (isCompleted || !currentCard || !unit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (commandPaletteOpen || inspectedKanaId) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onFlip();
      } else if (e.key === 'ArrowLeft' || e.key === '1') {
        e.preventDefault();
        onGrade('learning');
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        e.preventDefault();
        onGrade('know');
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        playAudio(unit.char);
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        void toggleBookmark(unit.id);
      } else if ((e.key === 'z' || e.key === 'Z') && !e.metaKey && !e.ctrlKey) {
        if (session.undoStack.length > 0) {
          e.preventDefault();
          onUndo();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isCompleted,
    currentCard,
    unit,
    commandPaletteOpen,
    inspectedKanaId,
    onFlip,
    onGrade,
    onUndo,
    playAudio,
    toggleBookmark,
    session.undoStack.length,
  ]);

  const summary = useMemo(
    () => (isCompleted ? getFlashcardSummary(session, completedAtMs) : null),
    [isCompleted, session, completedAtMs]
  );

  const fontLabel = (style: JapaneseFontStyle): string => {
    if (style === 'serif') return tr(locale, 'Mincho', '명조', 'Mincho');
    if (style === 'brush') return tr(locale, 'Brush', '필기', 'Pinsel');
    return tr(locale, 'Sans', '고딕', 'Sans');
  };

  const directionLabel = (dir: ResolvedCardDirection): string => {
    switch (dir) {
      case 'kana_to_sound':
        return tr(locale, 'Kana → Sound', '가나 → 발음', 'Kana → Laut');
      case 'audio_to_kana':
        return tr(locale, 'Audio → Kana', '음성 → 가나', 'Audio → Kana');
      case 'hira_to_kata':
        return tr(locale, 'Hiragana → Katakana', '히라가나 → 가타카나', 'Hiragana → Katakana');
      case 'kata_to_hira':
        return tr(locale, 'Katakana → Hiragana', '가타카나 → 히라가나', 'Katakana → Hiragana');
    }
  };

  // SUMMARY SCREEN
  if (isCompleted && summary) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="app-card space-y-6 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F7A54] dark:text-[#4FD19B]">
                {tr(locale, 'Deck Mastered', '덱 학습 완료', 'Deck gemeistert')}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                {session.deckTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {tr(
                  locale,
                  'Every card in this deck was cleared. Review any tricky kana below or jump right into another round.',
                  '이 덱의 모든 카드를 완료했습니다. 헷갈렸던 글자만 다시 연습하거나 새 라운드를 시작하세요.',
                  'Alle Karten dieses Decks wurden gemeistert. Wiederhole knifflige Zeichen oder starte eine neue Runde.'
                )}
              </p>
            </div>
            {state.settings.gamificationEnabled && (
              <div className="shrink-0">
                <HanamaruStamp size="md" />
              </div>
            )}
          </div>

          {/* Unboxed Metrics Strip */}
          <dl className="grid grid-cols-2 gap-4 border-y border-slate-100 py-4 sm:grid-cols-4 dark:border-slate-800">
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Mastered', '완료 카드', 'Gemeistert')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {summary.masteredCount} / {summary.totalCards}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'First-pass', '첫 시도 정답', 'Erstdurchgang')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-[#1F7A54] dark:text-[#4FD19B] tabular-nums">
                {summary.firstPassAccuracyPercent}%
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Card Flips', '카드 뒤집기', 'Umdrehungen')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {summary.totalFlips}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {tr(locale, 'Duration', '소요 시간', 'Dauer')}
              </dt>
              <dd className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {formatElapsed(summary.elapsedMs)}
              </dd>
            </div>
          </dl>

          {/* Tricky Kana */}
          {summary.trickyKanaIds.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {tr(
                  locale,
                  `Tricky Characters (${summary.trickyKanaIds.length}) — tap to inspect strokes`,
                  `헷갈렸던 글자 (${summary.trickyKanaIds.length}) — 눌러서 획순 보기`,
                  `Knifflige Zeichen (${summary.trickyKanaIds.length}) — zum Prüfen antippen`
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {summary.trickyKanaIds.map((id) => {
                  const k = KANA_BY_ID[id];
                  if (!k) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => openCharacterModal(id)}
                      className="flex items-center gap-2 rounded-xl border border-[#D14334]/25 bg-[#FEF2F2]/70 px-3 py-1.5 text-left transition-colors hover:border-[#D14334] dark:border-[#F27B6D]/30 dark:bg-[#F27B6D]/10 dark:hover:border-[#F27B6D]"
                    >
                      <span lang="ja" className="font-jp-sans text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {k.char}
                      </span>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                        {k.romaji}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Completion Actions */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {summary.trickyKanaIds.length > 0 && (
              <button
                type="button"
                onClick={() => onPracticeTricky(summary.trickyKanaIds)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#254E8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {tr(
                  locale,
                  `Practice Tricky Only (${summary.trickyKanaIds.length})`,
                  `헷갈린 카드만 다시 연습 (${summary.trickyKanaIds.length}장)`,
                  `Nur knifflige üben (${summary.trickyKanaIds.length})`
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onRestartShuffled}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                summary.trickyKanaIds.length === 0
                  ? 'bg-[#254E8A] text-white hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]'
                  : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
              {tr(locale, 'Restart Shuffled', '섞어서 다시 시작', 'Gemischt neu starten')}
            </button>
            <button
              type="button"
              onClick={onBackToBuilder}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-[#1A2232]"
            >
              <PencilLine className="h-3.5 w-3.5" />
              {tr(locale, 'Edit Selection', '덱 편집으로 돌아가기', 'Auswahl bearbeiten')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentCard || !unit) return null;

  const isBookmarked = state.bookmarks.includes(unit.id);
  const totalCards = session.initialKanaIds.length;
  const masteredCount = session.masteredIds.length;
  const learningCount = session.queue.filter((c) => c.missCount > 0).length;
  const progressPct = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;

  // Pointer swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input')) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current?.active || dragRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
      // Vertical scroll intent; cancel horizontal drag
      dragRef.current.active = false;
      setIsDragging(false);
      setDragOffsetX(0);
      return;
    }
    if (Math.abs(dx) > 8) {
      dragRef.current.moved = true;
    }
    setDragOffsetX(Math.max(-180, Math.min(180, dx)));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current?.active || dragRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragRef.current.startX;
    const wasMoved = dragRef.current.moved;
    dragRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);

    if (dx >= SWIPE_COMMIT_PX) {
      suppressClickRef.current = true;
      onGrade('know');
      return;
    }
    if (dx <= -SWIPE_COMMIT_PX) {
      suppressClickRef.current = true;
      onGrade('learning');
      return;
    }
    if (wasMoved && Math.abs(dx) > 14) {
      suppressClickRef.current = true;
    }
  };

  const handleCardSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input')) return;
    onFlip();
  };

  const swipeDirection: 'know' | 'learning' | null =
    dragOffsetX > 28 ? 'know' : dragOffsetX < -28 ? 'learning' : null;
  const swipeRotation = dragOffsetX * 0.035;

  const glyphFontClass = fontClassFor(currentCard.fontStyle);
  const scriptLabel =
    unit.script === 'hiragana'
      ? tr(locale, 'Hiragana', '히라가나', 'Hiragana')
      : tr(locale, 'Katakana', '가타카나', 'Katakana');

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Study Top Bar */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackToBuilder}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-[#1A2232]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {tr(locale, 'Deck', '덱 설정', 'Deck')}
            </button>
            <h2 className="truncate font-display text-base font-bold text-slate-900 dark:text-slate-50">
              {session.deckTitle}
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {masteredCount} / {totalCards}
              </strong>{' '}
              {tr(locale, 'mastered', '완료', 'gemeistert')}
              {learningCount > 0 && (
                <>
                  {' '}
                  ·{' '}
                  <span className="font-medium text-[#D14334] dark:text-[#F27B6D]">
                    {learningCount} {tr(locale, 'learning', '재복습', 'wiederholen')}
                  </span>
                </>
              )}
            </span>

            <button
              type="button"
              disabled={session.undoStack.length === 0}
              onClick={onUndo}
              title={tr(locale, 'Undo last card (Z)', '마지막 카드 되돌리기 (Z)', 'Letzte Karte rückgängig (Z)')}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-[#1A2232]"
            >
              <Undo2 className="h-3.5 w-3.5" />
              <span>{tr(locale, 'Undo', '실행 취소', 'Rückgängig')}</span>
            </button>
          </div>
        </div>

        {/* Hairline Progress Bar */}
        <div
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={tr(locale, 'Flashcard deck progress', '플래시카드 진행률', 'Lernkarten-Fortschritt')}
          className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
        >
          <div
            className="h-full rounded-full bg-[#254E8A] transition-[width] duration-300 dark:bg-[#6EA3F2]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Quiet Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span>
            {directionLabel(currentCard.direction)} · {fontLabel(currentCard.fontStyle)}
            {currentCard.adaptedFromRequested && (
              <>
                {' '}
                · {tr(locale, 'No counterpart — reading mode', '대응 문자 없음 — 읽기 모드', 'Kein Gegenstück — Lesemodus')}
              </>
            )}
          </span>
          {session.options.syncFsrs && (
            <span className="font-medium text-[#1F7A54] dark:text-[#4FD19B]">
              {tr(locale, 'FSRS sync active', 'FSRS 연동 켜짐', 'FSRS-Sync aktiv')}
            </span>
          )}
        </div>
      </div>

      {/* Interactive 3D Flip + Swipe Card */}
      <div
        className="fc-perspective relative select-none"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClick={handleCardSurfaceClick}
      >
        {/* Dual-Coded Swipe Feedback Overlay */}
        {swipeDirection && (
          <div
            aria-live="polite"
            className={`pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-sm ${
              swipeDirection === 'know'
                ? 'border-[#1F7A54] bg-[#ECFDF5] text-[#1F7A54] dark:border-[#4FD19B] dark:bg-[#0B291E] dark:text-[#4FD19B]'
                : 'border-[#D14334] bg-[#FEF2F2] text-[#D14334] dark:border-[#F27B6D] dark:bg-[#2E1311] dark:text-[#F27B6D]'
            }`}
          >
            {swipeDirection === 'know' ? (
              <>
                <Check className="h-4 w-4" />
                <span>{tr(locale, 'Know — release to clear', '알아요 — 놓으면 완료', 'Gewusst — loslassen')}</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                <span>{tr(locale, 'Still Learning — release to re-queue', '다시 연습 — 놓으면 뒤로 이동', 'Noch üben — loslassen')}</span>
              </>
            )}
          </div>
        )}

        <div
          style={{
            transform: `translate3d(${dragOffsetX}px, 0, 0) rotate(${swipeRotation}deg)`,
            transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className={`fc-card-inner ${session.isFlipped ? 'fc-flipped' : ''}`}>
            {/* FRONT FACE */}
            <div
              className={`fc-card-face fc-card-front app-card flex min-h-[340px] cursor-pointer flex-col justify-between p-6 sm:min-h-[380px] sm:p-8 ${
                swipeDirection === 'know'
                  ? 'border-[#1F7A54]/70 dark:border-[#4FD19B]/70'
                  : swipeDirection === 'learning'
                    ? 'border-[#D14334]/70 dark:border-[#F27B6D]/70'
                    : ''
              }`}
            >
              {/* Front Header */}
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {scriptLabel}
                  {currentCard.missCount > 0 && (
                    <>
                      {' '}
                      ·{' '}
                      <span className="font-semibold text-[#D14334] dark:text-[#F27B6D]">
                        {tr(locale, 'Re-queued', '재출제', 'Wiederholung')}
                      </span>
                    </>
                  )}
                </span>
                <div className="flex items-center gap-1">
                  {currentCard.direction !== 'audio_to_kana' && (
                    <button
                      type="button"
                      onClick={() => playAudio(unit.char)}
                      aria-label={tr(locale, 'Play pronunciation', '발음 듣기', 'Aussprache anhören')}
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#254E8A] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-[#6EA3F2]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    aria-pressed={isBookmarked}
                    onClick={() => void toggleBookmark(unit.id)}
                    aria-label={tr(locale, 'Bookmark character', '북마크', 'Zeichen speichern')}
                    className={`rounded-lg p-1.5 transition-colors ${
                      isBookmarked
                        ? 'text-[#D14334] hover:bg-[#FEF2F2] dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Front Center Content */}
              <div className="my-6 flex flex-col items-center justify-center text-center">
                {currentCard.direction === 'audio_to_kana' ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => playAudio(unit.char)}
                        className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-[#254E8A] text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#1D3F73] dark:bg-[#6EA3F2] dark:text-[#0B0F17] dark:hover:bg-[#86B4F6]"
                        aria-label={tr(locale, 'Play audio cue', '음성 듣기', 'Audio abspielen')}
                      >
                        <Volume2 className="h-9 w-9" />
                      </button>
                      <button
                        type="button"
                        onClick={() => playAudio(unit.char, { rate: 0.7 })}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        0.7×
                      </button>
                    </div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {tr(
                        locale,
                        `Listen and picture the ${scriptLabel} character`,
                        `소리를 듣고 ${scriptLabel} 글자를 떠올려 보세요`,
                        `Höre zu und stelle dir das ${scriptLabel}-Zeichen vor`
                      )}
                    </p>
                    {!audioCapabilities.hasJapaneseVoice && (
                      <div className="mx-auto max-w-sm rounded-xl border border-[#D14334]/25 bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#D14334] dark:border-[#F27B6D]/30 dark:bg-[#F27B6D]/10 dark:text-[#F27B6D]">
                        <p>
                          {tr(
                            locale,
                            'No Japanese TTS voice is available in this browser.',
                            '이 브라우저에서 일본어 음성을 사용할 수 없습니다.',
                            'In diesem Browser ist keine japanische Stimme verfügbar.'
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={onSwitchDirectionToKanaToSound}
                          className="mt-2 font-semibold underline"
                        >
                          {tr(locale, 'Switch to Kana → Sound', '가나 → 발음 모드로 전환', 'Zu Kana → Laut wechseln')}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <span
                      lang="ja"
                      className={`${glyphFontClass} select-none text-7xl font-normal leading-none text-slate-900 sm:text-8xl dark:text-slate-50`}
                    >
                      {unit.char}
                    </span>
                    <p className="mt-5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {currentCard.direction === 'hira_to_kata'
                        ? tr(locale, 'Recall the Katakana counterpart', '대응하는 가타카나를 떠올려 보세요', 'Rufe das Katakana-Gegenstück ab')
                        : currentCard.direction === 'kata_to_hira'
                          ? tr(locale, 'Recall the Hiragana counterpart', '대응하는 히라가나를 떠올려 보세요', 'Rufe das Hiragana-Gegenstück ab')
                          : tr(locale, 'Recall the sound and pronunciation', '발음을 떠올려 보세요', 'Rufe Laut und Aussprache ab')}
                    </p>
                  </>
                )}
              </div>

              {/* Front Footer Prompt */}
              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                <span>
                  {tr(
                    locale,
                    'Tap card or press Space to reveal',
                    '카드를 누르거나 Space 키로 정답 보기',
                    'Tippen oder Leertaste zum Aufdecken'
                  )}
                </span>
              </div>
            </div>

            {/* BACK FACE (Rich Card Back) */}
            <div className="fc-card-face fc-card-back app-card flex min-h-[340px] cursor-pointer flex-col justify-between p-6 sm:min-h-[380px] sm:p-8">
              {/* Back Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {scriptLabel} · {fontLabel(currentCard.fontStyle)}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openCharacterModal(unit.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#254E8A] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2] dark:hover:text-[#6EA3F2]"
                  >
                    <Eye className="h-3 w-3" />
                    {tr(locale, 'Inspect Strokes', '획순 · 상세', 'Strichfolge')}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isBookmarked}
                    onClick={() => void toggleBookmark(unit.id)}
                    aria-label={tr(locale, 'Bookmark character', '북마크', 'Zeichen speichern')}
                    className={`rounded-lg p-1.5 transition-colors ${
                      isBookmarked
                        ? 'text-[#D14334] hover:bg-[#FEF2F2] dark:text-[#F27B6D] dark:hover:bg-[#F27B6D]/15'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Primary Answer Reveal */}
              <div className="my-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-baseline gap-4">
                    {(currentCard.direction === 'hira_to_kata' || currentCard.direction === 'kata_to_hira') &&
                    counterpart ? (
                      <>
                        <span
                          lang="ja"
                          className={`${glyphFontClass} text-5xl font-normal text-[#254E8A] sm:text-6xl dark:text-[#6EA3F2]`}
                        >
                          {counterpart.char}
                        </span>
                        <div>
                          <p className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-50">
                            {unit.romaji}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            <span lang="ja">{unit.char}</span> → <span lang="ja">{counterpart.char}</span>
                            {showHangul && unit.hangulCue ? ` · ${unit.hangulCue}` : ''}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <span
                          lang="ja"
                          className={`${glyphFontClass} text-5xl font-normal text-slate-900 sm:text-6xl dark:text-slate-50`}
                        >
                          {unit.char}
                        </span>
                        <div>
                          <p className="font-mono text-3xl font-bold text-[#254E8A] dark:text-[#6EA3F2]">
                            {unit.romaji}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            {showHangul && unit.hangulCue && (
                              <span className="font-medium text-slate-700 dark:text-slate-200">
                                {unit.hangulCue}
                              </span>
                            )}
                            {counterpart && (
                              <span>
                                {counterpart.script === 'katakana'
                                  ? tr(locale, 'Katakana', '가타카나', 'Katakana')
                                  : tr(locale, 'Hiragana', '히라가나', 'Hiragana')}
                                :{' '}
                                <strong lang="ja" className="font-jp-sans text-slate-800 dark:text-slate-100">
                                  {counterpart.char}
                                </strong>
                              </span>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => playAudio(unit.char)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#254E8A] hover:text-[#254E8A] dark:border-slate-700/80 dark:bg-[#1A2232] dark:text-slate-200 dark:hover:border-[#6EA3F2] dark:hover:text-[#6EA3F2]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {tr(locale, 'Listen', '듣기', 'Anhören')}
                    </button>
                  </div>
                </div>

                {/* Pronunciation Note & Mnemonic */}
                <div className="space-y-2.5 text-xs leading-relaxed">
                  <div>
                    <p className="font-semibold text-slate-500 dark:text-slate-400">
                      {tr(locale, 'Pronunciation', '발음 포인트', 'Aussprache')}
                    </p>
                    <p className="mt-0.5 text-slate-800 dark:text-slate-100">
                      {pickLocalized(locale, unit.pronunciationNote)}
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-500 dark:text-slate-400">
                      {tr(locale, 'Memory Cue', '연상 기억법', 'Eselsbrücke')}
                    </p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-200">
                      {pickLocalized(locale, unit.mnemonic)}
                    </p>
                  </div>

                  {/* Sample Word */}
                  {unit.sampleWord && (
                    <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-[#1A2232]">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {tr(locale, 'Example Word', '예시 단어', 'Beispielwort')}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-baseline gap-2">
                          <span lang="ja" className="font-jp-sans text-base font-semibold text-slate-900 dark:text-slate-50">
                            {unit.sampleWord.kana}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {unit.sampleWord.romaji}
                          </span>
                          <span className="text-xs text-slate-700 dark:text-slate-200">
                            — {formatMeaning(unit.sampleWord.meaning, state.settings.translationDisplay, locale)}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playAudio(unit.sampleWord!.kana)}
                        aria-label={tr(locale, `Play ${unit.sampleWord.kana}`, `${unit.sampleWord.kana} 듣기`, `${unit.sampleWord.kana} anhören`)}
                        className="shrink-0 rounded-lg p-1.5 text-[#254E8A] hover:bg-[#EFF5FF] dark:text-[#6EA3F2] dark:hover:bg-[#6EA3F2]/15"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center text-[11px] text-slate-400 dark:text-slate-500">
                {tr(
                  locale,
                  'Swipe right or press → if you knew it · Swipe left or press ← to practice again',
                  '알고 있었다면 오른쪽 스와이프(→) · 다시 연습하려면 왼쪽 스와이프(←)',
                  'Nach rechts wischen (→) für Gewusst · Nach links (←) für Noch üben'
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Controls */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onGrade('learning')}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D14334]/40 bg-[#FEF2F2] px-4 py-3 text-xs font-semibold text-[#D14334] transition-colors hover:bg-[#D14334] hover:text-white sm:text-sm dark:border-[#F27B6D]/40 dark:bg-[#F27B6D]/12 dark:text-[#F27B6D] dark:hover:bg-[#F27B6D] dark:hover:text-[#0B0F17]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{tr(locale, 'Still Learning', '다시 연습', 'Noch üben')}</span>
          <span className="hidden font-mono text-[11px] opacity-75 sm:inline">←</span>
        </button>

        <button
          type="button"
          onClick={onFlip}
          className="order-last col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:order-none sm:col-span-1 sm:text-sm dark:border-slate-700/80 dark:bg-[#131924] dark:text-slate-200 dark:hover:bg-[#1A2232]"
        >
          <FlipHorizontal2 className="h-4 w-4" />
          <span>
            {session.isFlipped
              ? tr(locale, 'Show Front', '앞면 보기', 'Vorderseite')
              : tr(locale, 'Flip Card', '정답 보기', 'Umdrehen')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onGrade('know')}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F7A54]/40 bg-[#ECFDF5] px-4 py-3 text-xs font-semibold text-[#1F7A54] transition-colors hover:bg-[#1F7A54] hover:text-white sm:text-sm dark:border-[#4FD19B]/40 dark:bg-[#4FD19B]/12 dark:text-[#4FD19B] dark:hover:bg-[#4FD19B] dark:hover:text-[#0B0F17]"
        >
          <Check className="h-4 w-4" />
          <span>{tr(locale, 'Know', '알아요', 'Gewusst')}</span>
          <span className="hidden font-mono text-[11px] opacity-75 sm:inline">→</span>
        </button>
      </div>

      {/* Quiet Keyboard Shortcut Legend */}
      <p className="text-center font-mono text-[11px] text-slate-400 dark:text-slate-500">
        {tr(
          locale,
          'Space Flip · ←/1 Learning · →/2 Know · A Audio · B Bookmark · Z Undo',
          'Space 뒤집기 · ←/1 다시 연습 · →/2 알아요 · A 듣기 · B 북마크 · Z 취소',
          'Leertaste Umdrehen · ←/1 Üben · →/2 Gewusst · A Audio · B Merken · Z Rückgängig'
        )}
      </p>
    </div>
  );
};
