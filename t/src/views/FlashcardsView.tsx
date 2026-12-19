import React, { useCallback, useEffect, useState } from 'react';
import { BASIC_HIRAGANA, KANA_BY_ID } from '../data/kanaInventory';
import type { FlashcardDeck, FlashcardStudyOptions } from '../domain/types';
import {
  createFlashcardSession,
  flipCurrentFlashcard,
  gradeCurrentFlashcard,
  undoLastFlashcardAction,
  type FlashcardSessionState,
} from '../engine/flashcards';
import { useApp } from '../context/AppContext';
import { tr } from '../i18n';
import { FlashcardDeckBuilder } from '../components/FlashcardDeckBuilder';
import { FlashcardStudyStage } from '../components/FlashcardStudyStage';

const FLASHCARD_PREFS_STORAGE_KEY = 'thiepn_flashcard_prefs_v1';

interface StoredFlashcardPrefs {
  selectedIds: string[];
  options: FlashcardStudyOptions;
  activeDeckId: string | null;
  activeDeckName: string;
}

function loadInitialPrefs(
  defaultAutoplay: boolean,
  embeddedMode = false
): StoredFlashcardPrefs {
  const fallback: StoredFlashcardPrefs = {
    selectedIds: BASIC_HIRAGANA.map((k) => k.id),
    options: {
      direction: 'kana_to_sound',
      fontMode: 'sans',
      shuffle: true,
      autoplayAudio: defaultAutoplay,
      syncFsrs: false,
    },
    activeDeckId: null,
    activeDeckName: '',
  };

  if (embeddedMode || typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(FLASHCARD_PREFS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredFlashcardPrefs>;
    const validIds = Array.isArray(parsed.selectedIds)
      ? parsed.selectedIds.filter((id): id is string => typeof id === 'string' && Boolean(KANA_BY_ID[id]))
      : fallback.selectedIds;
    return {
      selectedIds: validIds.length > 0 ? validIds : fallback.selectedIds,
      options: {
        ...fallback.options,
        ...(parsed.options ?? {}),
      },
      activeDeckId: typeof parsed.activeDeckId === 'string' ? parsed.activeDeckId : null,
      activeDeckName: typeof parsed.activeDeckName === 'string' ? parsed.activeDeckName : '',
    };
  } catch {
    return fallback;
  }
}

export const FlashcardsView: React.FC = () => {
  const {
    state,
    embeddedMode,
    audioCapabilities,
    recordFlashcardFsrsReview,
    undoReviewEvent,
  } = useApp();

  const locale = state.settings.locale;

  const [prefs, setPrefs] = useState<StoredFlashcardPrefs>(() =>
    loadInitialPrefs(state.settings.autoplayAudio, embeddedMode)
  );
  const [session, setSession] = useState<FlashcardSessionState | null>(null);

  useEffect(() => {
    if (embeddedMode) return;
    try {
      window.sessionStorage.setItem(FLASHCARD_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
  }, [prefs, embeddedMode]);

  const handleChangeSelectedIds = useCallback((nextIds: string[]) => {
    setPrefs((prev) => ({ ...prev, selectedIds: nextIds }));
  }, []);

  const handleChangeOptions = useCallback((patch: Partial<FlashcardStudyOptions>) => {
    setPrefs((prev) => ({
      ...prev,
      options: { ...prev.options, ...patch },
    }));
  }, []);

  const handleSelectSavedDeck = useCallback((deck: FlashcardDeck) => {
    setPrefs((prev) => ({
      ...prev,
      selectedIds: [...deck.kanaIds],
      activeDeckId: deck.id,
      activeDeckName: deck.name,
      options: {
        ...prev.options,
        direction: deck.direction,
        fontMode: deck.fontMode,
      },
    }));
  }, []);

  const handleClearActiveDeck = useCallback(() => {
    setPrefs((prev) => ({ ...prev, activeDeckId: null, activeDeckName: '' }));
  }, []);

  const launchSession = useCallback(
    (kanaIds: string[], titleOverride?: string, optionsOverride?: FlashcardStudyOptions) => {
      if (kanaIds.length === 0) return;
      const effectiveOptions = optionsOverride ?? prefs.options;
      const fallbackTitle = tr(
        locale,
        `Custom Deck (${kanaIds.length} cards)`,
        `맞춤 덱 (${kanaIds.length}장)`,
        `Eigenes Deck (${kanaIds.length} Karten)`
      );
      const created = createFlashcardSession({
        kanaIds,
        deckTitle: titleOverride || prefs.activeDeckName || fallbackTitle,
        options: effectiveOptions,
        audioAvailable: audioCapabilities.hasJapaneseVoice,
      });
      setSession(created);
    },
    [prefs.options, prefs.activeDeckName, locale, audioCapabilities.hasJapaneseVoice]
  );

  const handleStartSession = useCallback(() => {
    launchSession(prefs.selectedIds);
  }, [launchSession, prefs.selectedIds]);

  const handleFlip = useCallback(() => {
    setSession((prev) => (prev ? flipCurrentFlashcard(prev) : prev));
  }, []);

  const handleGrade = useCallback(
    (result: 'know' | 'learning') => {
      if (!session || session.queue.length === 0) return;
      const current = session.queue[0];

      if (session.options.syncFsrs) {
        void (async () => {
          const eventId = await recordFlashcardFsrsReview({
            kanaId: current.kanaId,
            direction: current.direction,
            knew: result === 'know',
            fontStyle: current.fontStyle,
          });
          setSession((prev) => {
            if (!prev || prev.queue[0]?.cardKey !== current.cardKey) return prev;
            return gradeCurrentFlashcard(prev, result, eventId);
          });
        })();
        return;
      }

      setSession((prev) => (prev ? gradeCurrentFlashcard(prev, result) : prev));
    },
    [session, recordFlashcardFsrsReview]
  );

  const handleUndo = useCallback(() => {
    if (!session || session.undoStack.length === 0) return;
    const { session: restored, undoneFsrsEventId } = undoLastFlashcardAction(session);
    setSession(restored);
    if (undoneFsrsEventId) {
      void undoReviewEvent(undoneFsrsEventId);
    }
  }, [session, undoReviewEvent]);

  const handleRestartShuffled = useCallback(() => {
    if (!session) return;
    launchSession(
      session.initialKanaIds,
      session.deckTitle,
      { ...session.options, shuffle: true }
    );
  }, [session, launchSession]);

  const handlePracticeTricky = useCallback(
    (trickyIds: string[]) => {
      if (!session || trickyIds.length === 0) return;
      launchSession(
        trickyIds,
        tr(
          locale,
          `Tricky Review (${trickyIds.length})`,
          `헷갈린 카드 집중 (${trickyIds.length}장)`,
          `Knifflige Wiederholung (${trickyIds.length})`
        ),
        { ...session.options, shuffle: true }
      );
    },
    [session, launchSession, locale]
  );

  const handleSwitchDirectionToKanaToSound = useCallback(() => {
    handleChangeOptions({ direction: 'kana_to_sound' });
    if (!session) return;
    const nextOptions: FlashcardStudyOptions = {
      ...session.options,
      direction: 'kana_to_sound',
    };
    launchSession(session.initialKanaIds, session.deckTitle, nextOptions);
  }, [handleChangeOptions, session, launchSession]);

  if (session) {
    return (
      <FlashcardStudyStage
        session={session}
        onFlip={handleFlip}
        onGrade={handleGrade}
        onUndo={handleUndo}
        onBackToBuilder={() => setSession(null)}
        onRestartShuffled={handleRestartShuffled}
        onPracticeTricky={handlePracticeTricky}
        onSwitchDirectionToKanaToSound={handleSwitchDirectionToKanaToSound}
      />
    );
  }

  return (
    <FlashcardDeckBuilder
      selectedIds={prefs.selectedIds}
      onChangeSelectedIds={handleChangeSelectedIds}
      options={prefs.options}
      onChangeOptions={handleChangeOptions}
      activeDeckId={prefs.activeDeckId}
      activeDeckName={prefs.activeDeckName}
      onSelectSavedDeck={handleSelectSavedDeck}
      onClearActiveDeck={handleClearActiveDeck}
      onStartSession={handleStartSession}
    />
  );
};
