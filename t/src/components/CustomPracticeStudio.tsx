import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BASIC_HIRAGANA, KANA_BY_ID } from '../data/kanaInventory';
import {
  beginLearnBatchDrill,
  computeKanaMasteryMap,
  createCustomPracticeSession,
  DEFAULT_CUSTOM_STUDIO_OPTIONS,
  finishCustomPracticeSession,
  recordCustomPracticeOutcome,
  resolveCustomSmartFilter,
  type CustomExerciseType,
  type CustomPracticeSession,
  type CustomSmartFilterId,
  type CustomStudioMode,
  type CustomStudioOptions,
} from '../engine/customPractice';
import { useApp } from '../context/AppContext';
import { CustomPracticePicker } from './CustomPracticePicker';
import { CustomPracticeStage } from './CustomPracticeStage';

const CUSTOM_STUDIO_PREFS_KEY = 'thiepn_custom_practice_prefs_v1';

export interface PendingCustomPracticeLaunch {
  filterId?: CustomSmartFilterId;
  kanaIds?: string[];
  studioMode?: CustomStudioMode;
  exerciseTypes?: CustomExerciseType[];
  autoStart: boolean;
}

interface StoredCustomStudioPrefs {
  selectedIds: string[];
  options: CustomStudioOptions;
}

function loadInitialCustomPrefs(
  defaultAutoplay: boolean,
  embeddedMode = false
): StoredCustomStudioPrefs {
  const fallback: StoredCustomStudioPrefs = {
    selectedIds: BASIC_HIRAGANA.slice(0, 15).map((k) => k.id), // First 3 rows (a, ka, sa) ready for 1-click start
    options: {
      ...DEFAULT_CUSTOM_STUDIO_OPTIONS,
      autoplayAudio: defaultAutoplay,
    },
  };

  if (embeddedMode || typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(CUSTOM_STUDIO_PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredCustomStudioPrefs>;
    const validIds = Array.isArray(parsed.selectedIds)
      ? parsed.selectedIds.filter((id): id is string => typeof id === 'string' && Boolean(KANA_BY_ID[id]))
      : fallback.selectedIds;
    const validTypes = Array.isArray(parsed.options?.exerciseTypes)
      ? parsed.options.exerciseTypes.filter((t): t is CustomExerciseType =>
          ['instant_typing', 'multiple_choice', 'audio_listening', 'word_reading', 'script_pair'].includes(
            String(t)
          )
        )
      : fallback.options.exerciseTypes;

    return {
      selectedIds: validIds.length > 0 ? validIds : fallback.selectedIds,
      options: {
        ...fallback.options,
        ...(parsed.options ?? {}),
        exerciseTypes: validTypes.length > 0 ? validTypes : fallback.options.exerciseTypes,
      },
    };
  } catch {
    return fallback;
  }
}

export const CustomPracticeStudio: React.FC<{
  onSessionActiveChange?: (active: boolean) => void;
}> = ({ onSessionActiveChange }) => {
  const {
    state,
    embeddedMode,
    audioCapabilities,
    pendingCustomLaunch,
    clearPendingCustomLaunch,
    recordCustomPracticeAttempt,
  } = useApp();

  const [prefs, setPrefs] = useState<StoredCustomStudioPrefs>(() =>
    loadInitialCustomPrefs(state.settings.autoplayAudio, embeddedMode)
  );
  const [session, setSession] = useState<CustomPracticeSession | null>(null);

  const masteryCtx = useMemo(
    () => ({
      targets: state.targets,
      confusions: state.confusions,
      bookmarks: state.bookmarks,
    }),
    [state.targets, state.confusions, state.bookmarks]
  );

  const masteryMap = useMemo(() => computeKanaMasteryMap(masteryCtx), [masteryCtx]);

  // Persist builder preferences in sessionStorage (standalone only)
  useEffect(() => {
    if (embeddedMode) return;
    try {
      window.sessionStorage.setItem(CUSTOM_STUDIO_PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
  }, [prefs, embeddedMode]);

  // Notify parent view when an active session/summary takes over the stage
  useEffect(() => {
    onSessionActiveChange?.(Boolean(session));
    return () => {
      onSessionActiveChange?.(false);
    };
  }, [session, onSessionActiveChange]);

  const launchWith = useCallback(
    (kanaIds: string[], optionsOverride?: CustomStudioOptions) => {
      if (kanaIds.length === 0) return;
      const effectiveOptions = optionsOverride ?? prefs.options;
      const created = createCustomPracticeSession({
        selectedKanaIds: kanaIds,
        options: effectiveOptions,
        masteryMap,
        audioAvailable: audioCapabilities.hasJapaneseVoice,
      });
      setSession(created);
    },
    [prefs.options, masteryMap, audioCapabilities.hasJapaneseVoice]
  );

  // Consume one-click Quick-Launch requests coming from HubView
  useEffect(() => {
    if (!pendingCustomLaunch) return;

    let nextIds = prefs.selectedIds;
    if (pendingCustomLaunch.kanaIds && pendingCustomLaunch.kanaIds.length > 0) {
      nextIds = pendingCustomLaunch.kanaIds;
    } else if (pendingCustomLaunch.filterId) {
      const resolved = resolveCustomSmartFilter(
        pendingCustomLaunch.filterId,
        masteryCtx,
        masteryMap
      );
      if (resolved.kanaIds.length > 0) {
        nextIds = resolved.kanaIds;
      }
    }

    const nextOptions: CustomStudioOptions = {
      ...prefs.options,
      ...(pendingCustomLaunch.studioMode ? { studioMode: pendingCustomLaunch.studioMode } : {}),
      ...(pendingCustomLaunch.exerciseTypes && pendingCustomLaunch.exerciseTypes.length > 0
        ? { exerciseTypes: pendingCustomLaunch.exerciseTypes }
        : {}),
    };

    setPrefs({ selectedIds: nextIds, options: nextOptions });
    clearPendingCustomLaunch();

    if (pendingCustomLaunch.autoStart && nextIds.length > 0) {
      const created = createCustomPracticeSession({
        selectedKanaIds: nextIds,
        options: nextOptions,
        masteryMap,
        audioAvailable: audioCapabilities.hasJapaneseVoice,
      });
      setSession(created);
    }
  }, [
    pendingCustomLaunch,
    prefs.selectedIds,
    prefs.options,
    masteryCtx,
    masteryMap,
    audioCapabilities.hasJapaneseVoice,
    clearPendingCustomLaunch,
  ]);

  const handleChangeSelectedIds = useCallback((nextIds: string[]) => {
    setPrefs((prev) => ({ ...prev, selectedIds: nextIds }));
  }, []);

  const handleChangeOptions = useCallback((patch: Partial<CustomStudioOptions>) => {
    setPrefs((prev) => ({
      ...prev,
      options: { ...prev.options, ...patch },
    }));
  }, []);

  const handleStart = useCallback(() => {
    launchWith(prefs.selectedIds, prefs.options);
  }, [launchWith, prefs.selectedIds, prefs.options]);

  const handleBeginLearnBatch = useCallback(() => {
    setSession((prev) => (prev ? beginLearnBatchDrill(prev) : prev));
  }, []);

  const handleSubmitOutcome = useCallback(
    (outcome: {
      correct: boolean;
      revealed?: boolean;
      responseTimeMs: number;
      userAnswer: string;
      confusedWithKanaId?: string;
    }) => {
      if (!session || !session.activePrompt) return;
      const currentPrompt = session.activePrompt;

      // Optionally sync genuine FSRS-6 & confusion evidence through AppContext
      if (session.options.syncFsrs) {
        void recordCustomPracticeAttempt({
          sessionId: session.sessionId,
          kanaId: currentPrompt.kanaId,
          exerciseType: currentPrompt.type,
          correct: outcome.correct,
          revealed: Boolean(outcome.revealed),
          userAnswer: outcome.userAnswer,
          expectedAnswers: currentPrompt.acceptedAnswers,
          fontStyle: currentPrompt.fontStyle,
          responseTimeMs: outcome.responseTimeMs,
          confusedWithKanaId: outcome.confusedWithKanaId,
        });
      }

      setSession((prev) => (prev ? recordCustomPracticeOutcome(prev, outcome) : prev));
    },
    [session, recordCustomPracticeAttempt]
  );

  const handleFinishSession = useCallback(() => {
    setSession((prev) => (prev ? finishCustomPracticeSession(prev) : prev));
  }, []);

  const handleExitToPicker = useCallback(() => {
    setSession(null);
  }, []);

  const handleRetryMissed = useCallback(
    (missedKanaIds: string[]) => {
      const retryOpts: CustomStudioOptions = {
        ...prefs.options,
        studioMode: 'practice',
        sessionLength: Math.max(10, Math.min(20, missedKanaIds.length * 3)) as 10 | 20,
      };
      launchWith(missedKanaIds, retryOpts);
    },
    [prefs.options, launchWith]
  );

  const handleRestartSame = useCallback(() => {
    launchWith(prefs.selectedIds, prefs.options);
  }, [launchWith, prefs.selectedIds, prefs.options]);

  if (session) {
    return (
      <CustomPracticeStage
        session={session}
        onBeginLearnBatch={handleBeginLearnBatch}
        onSubmitOutcome={handleSubmitOutcome}
        onFinishSession={handleFinishSession}
        onExitToPicker={handleExitToPicker}
        onRetryMissed={handleRetryMissed}
        onRestartSame={handleRestartSame}
      />
    );
  }

  return (
    <CustomPracticePicker
      selectedIds={prefs.selectedIds}
      onChangeSelectedIds={handleChangeSelectedIds}
      options={prefs.options}
      onChangeOptions={handleChangeOptions}
      onStart={handleStart}
    />
  );
};
