import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AppHistorySnapshot,
  buildStableAttemptId,
  evaluateFlashcardSwipe,
  hasRecordWithId,
  historySnapshotsEqual,
  isFlashcardShortcutFormat,
  isValidAppHistorySnapshot,
  resolveFlashcardShortcutAction,
  shouldIgnoreGlobalShortcut,
} from './interactionSafety';
import {
  advanceAudioGeneration,
  getCurrentAudioGeneration,
  isAudioGenerationCurrent,
} from './audio';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';

test('shouldIgnoreGlobalShortcut blocks modifiers, repeats, IME composing, overlays, and text inputs', () => {
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: ' ', metaKey: true }, hasOpenOverlay: false }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: 'a', ctrlKey: true }, hasOpenOverlay: false }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: '1', altKey: true }, hasOpenOverlay: false }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: ' ', repeat: true }, hasOpenOverlay: false }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: 'Enter', isComposing: true }, hasOpenOverlay: false }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: 'Enter', keyCode: 229 }, hasOpenOverlay: false }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({ event: { key: '/' }, hasOpenOverlay: true }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: ' ', target: { tagName: 'INPUT' } },
      hasOpenOverlay: false,
    }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: ' ', target: { tagName: 'TEXTAREA' } },
      hasOpenOverlay: false,
    }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: ' ', target: { tagName: 'SELECT' } },
      hasOpenOverlay: false,
    }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: ' ', target: { tagName: 'DIV', isContentEditable: true } },
      hasOpenOverlay: false,
    }),
    true
  );
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: ' ', target: { tagName: 'BUTTON' } },
      hasOpenOverlay: false,
    }),
    true
  );
  // Plain non-interactive target allows shortcut
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: ' ', target: { tagName: 'BODY' } },
      hasOpenOverlay: false,
    }),
    false
  );
  // Explicit allowWhenFocusedOnButton flag permits non-Space/Enter letter keys when needed
  assert.equal(
    shouldIgnoreGlobalShortcut({
      event: { key: 'a', target: { tagName: 'BUTTON' } },
      hasOpenOverlay: false,
      allowWhenFocusedOnButton: true,
    }),
    false
  );
});

test('resolveFlashcardShortcutAction makes Space/Enter reveal-only and never auto-grades revealed cards', () => {
  assert.equal(isFlashcardShortcutFormat('flashcard'), true);
  assert.equal(isFlashcardShortcutFormat('listening_first'), true);
  assert.equal(isFlashcardShortcutFormat('typed_recall'), false);
  assert.equal(isFlashcardShortcutFormat('dictation'), false);

  // Unrevealed flashcard: Space/Enter reveals
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: ' ',
      format: 'flashcard',
      revealed: false,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'reveal' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: 'Enter',
      format: 'flashcard',
      revealed: false,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'reveal' }
  );

  // CRITICAL P0 SAFETY: Once revealed, repeated Space/Enter MUST return none (never auto-grade!)
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: ' ',
      format: 'flashcard',
      revealed: true,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'none' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: 'Enter',
      format: 'flashcard',
      revealed: true,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'none' }
  );

  // Explicit 1–4 keys only grade when card IS revealed
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '3',
      format: 'flashcard',
      revealed: false,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'none' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '1',
      format: 'flashcard',
      revealed: true,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'grade', grade: 'again' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '2',
      format: 'flashcard',
      revealed: true,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'grade', grade: 'hard' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '3',
      format: 'flashcard',
      revealed: true,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'grade', grade: 'good' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '4',
      format: 'flashcard',
      revealed: true,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'grade', grade: 'easy' }
  );

  // Non-flashcard formats ignore card grading shortcuts (except '?' and audio keys)
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '3',
      format: 'typed_recall',
      revealed: true,
      isReviewable: true,
      canUndo: true,
    }),
    { type: 'none' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: '?',
      format: 'typed_recall',
      revealed: false,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'open_help' }
  );

  // Audio, breakdown, furigana, favorite, undo work cleanly on flashcard formats
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: 'a',
      format: 'flashcard',
      revealed: false,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'play_normal' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: 's',
      format: 'flashcard',
      revealed: false,
      isReviewable: true,
      canUndo: false,
    }),
    { type: 'play_slow' }
  );
  assert.deepEqual(
    resolveFlashcardShortcutAction({
      key: 'u',
      format: 'flashcard',
      revealed: false,
      isReviewable: true,
      canUndo: true,
    }),
    { type: 'undo' }
  );
});

test('evaluateFlashcardSwipe is disabled by default and rejects diagonal, short, multi-touch, interactive, and text-selection gestures', () => {
  const validSwipe = {
    swipeGradingEnabled: true,
    format: 'flashcard' as const,
    revealed: true,
    isReviewable: true,
    startX: 200,
    startY: 300,
    endX: 360,
    endY: 310,
    elapsedMs: 250,
    touchCount: 1,
    startedInInteractiveOrScrollable: false,
    hasTextSelection: false,
  };

  // Default disabled returns ignore
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, swipeGradingEnabled: false }).action, 'ignore');
  // Valid right swipe -> good, left swipe -> again
  assert.deepEqual(evaluateFlashcardSwipe(validSwipe), { action: 'grade', grade: 'good' });
  assert.deepEqual(evaluateFlashcardSwipe({ ...validSwipe, endX: 40 }), { action: 'grade', grade: 'again' });
  // Unrevealed card rejected
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, revealed: false }).action, 'ignore');
  // Non-flashcard format rejected
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, format: 'typed_recall' }).action, 'ignore');
  // Short swipe rejected (< 96px)
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, endX: 260 }).action, 'ignore');
  // Vertical/diagonal scroll rejected
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, endY: 390 }).action, 'ignore');
  // Multi-touch rejected
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, touchCount: 2 }).action, 'ignore');
  // Started inside interactive or scrollable element rejected
  assert.equal(
    evaluateFlashcardSwipe({ ...validSwipe, startedInInteractiveOrScrollable: true }).action,
    'ignore'
  );
  // Active text selection rejected
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, hasTextSelection: true }).action, 'ignore');
  // Too slow (> 900ms) rejected
  assert.equal(evaluateFlashcardSwipe({ ...validSwipe, elapsedMs: 1100 }).action, 'ignore');
});

test('buildStableAttemptId and hasRecordWithId enforce idempotent activity recording', () => {
  const idA = buildStableAttemptId('prac-typed', 'seed-1', 'a11-u01-01', 1);
  const idB = buildStableAttemptId('prac-typed', 'seed-1', 'a11-u01-01', 1);
  const idC = buildStableAttemptId('prac-typed', 'seed-1', 'a11-u01-02', 2);
  assert.equal(idA, idB);
  assert.notEqual(idA, idC);

  const history = [{ id: idA }, { id: idC }];
  assert.equal(hasRecordWithId(history, idA), true);
  assert.equal(hasRecordWithId(history, 'missing-id'), false);
});

test('audio generation token monotonically invalidates stale callbacks', () => {
  const g1 = advanceAudioGeneration();
  assert.equal(getCurrentAudioGeneration(), g1);
  assert.equal(isAudioGenerationCurrent(g1), true);

  const g2 = advanceAudioGeneration();
  assert.ok(g2 > g1);
  assert.equal(isAudioGenerationCurrent(g1), false);
  assert.equal(isAudioGenerationCurrent(g2), true);
});

test('AppHistorySnapshot validation and equality work accurately', () => {
  const snapA: AppHistorySnapshot = {
    screen: 'learn',
    learnSection: 'reading',
    practiceSubView: 'hub',
    activeUnitId: 'a11-u01',
    activeReadingId: 'read-a11-01',
  };
  const snapB: AppHistorySnapshot = {
    screen: 'learn',
    learnSection: 'reading',
    practiceSubView: 'hub',
    activeUnitId: 'a11-u01',
    activeReadingId: 'read-a11-01',
  };
  const snapC: AppHistorySnapshot = {
    screen: 'learn',
    learnSection: 'grammar',
    practiceSubView: 'hub',
    activeUnitId: 'a11-u01',
  };

  assert.equal(isValidAppHistorySnapshot(snapA), true);
  assert.equal(isValidAppHistorySnapshot(null), false);
  assert.equal(isValidAppHistorySnapshot({ screen: 'learn' }), false);
  assert.equal(historySnapshotsEqual(snapA, snapB), true);
  assert.equal(historySnapshotsEqual(snapA, snapC), false);
});

test('validateAndNormalizeStateObject persists durable UI preferences and defaults swipeGradingEnabled off', () => {
  const base = createInitialAppState();
  const resDefault = validateAndNormalizeStateObject(base);
  assert.equal(resDefault.valid, true);
  assert.equal(Boolean(resDefault.state?.settings.swipeGradingEnabled), false);

  const customized = {
    ...base,
    settings: {
      ...base.settings,
      preferredBidirDirection: 'ui_to_jp' as const,
      preferredScrambleMode: 'exact' as const,
      preferredReadingMode: 'extensive' as const,
      preferredMixedSessionSize: 12 as const,
      preferredPracticeFormat: 'typed_recall' as const,
      preferredDictationStrictKanji: true,
      swipeGradingEnabled: true,
    },
  };
  const resCustom = validateAndNormalizeStateObject(customized);
  assert.equal(resCustom.valid, true);
  assert.equal(resCustom.state?.settings.preferredBidirDirection, 'ui_to_jp');
  assert.equal(resCustom.state?.settings.preferredScrambleMode, 'exact');
  assert.equal(resCustom.state?.settings.preferredReadingMode, 'extensive');
  assert.equal(resCustom.state?.settings.preferredMixedSessionSize, 12);
  assert.equal(resCustom.state?.settings.preferredPracticeFormat, 'typed_recall');
  assert.equal(resCustom.state?.settings.preferredDictationStrictKanji, true);
  assert.equal(resCustom.state?.settings.swipeGradingEnabled, true);
});
