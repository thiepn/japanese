import { PracticeFormat } from '../types/curriculum';
import { AppScreenId, LearnSubView, PracticeSubView } from './navigation';

/**
 * Pure interaction-safety utilities for Bunshō 3.1 Interaction Maturity.
 * Decoupled from React/DOM globals so every edge case can be deterministically unit-tested.
 */

export interface KeyboardEventLike {
  key: string;
  code?: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  repeat?: boolean;
  isComposing?: boolean;
  keyCode?: number;
  defaultPrevented?: boolean;
  target?:
    | EventTarget
    | {
        tagName?: string;
        isContentEditable?: boolean;
        getAttribute?: (name: string) => string | null;
        closest?: (selector: string) => unknown;
      }
    | null;
}

export interface GlobalShortcutGuardContext {
  event: KeyboardEventLike;
  hasOpenOverlay?: boolean;
  /** Keys like Escape may still close an overlay via dedicated modal handlers, never via card shortcuts */
  allowWhenFocusedOnButton?: boolean;
}

const TEXT_INPUT_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT', 'OPTION']);
const INTERACTIVE_TAGS = new Set(['BUTTON', 'A', 'SUMMARY', 'DETAILS', 'LABEL']);
const INTERACTIVE_ROLES = new Set([
  'button',
  'link',
  'menuitem',
  'menuitemcheckbox',
  'menuitemradio',
  'tab',
  'option',
  'checkbox',
  'radio',
  'switch',
  'combobox',
  'listbox',
  'slider',
  'textbox',
  'searchbox',
]);

/**
 * Returns true if a global or study keyboard shortcut MUST ignore this event.
 * Protects:
 * - already defaultPrevented events
 * - IME composition (isComposing or key === 'Process' or keyCode === 229)
 * - modifier combinations (Ctrl / Meta / Alt)
 * - held-key auto-repeat (event.repeat)
 * - open modals, popovers, or drawers
 * - editable inputs, selects, textareas, contentEditable
 * - interactive buttons, links, tabs, menus, and controls
 */
export function shouldIgnoreGlobalShortcut(ctx: GlobalShortcutGuardContext): boolean {
  const { event, hasOpenOverlay = false, allowWhenFocusedOnButton = false } = ctx;

  if (event.defaultPrevented) return true;
  if (hasOpenOverlay) return true;

  // IME composition safety (critical for Japanese Kana/Kanji conversion!)
  if (event.isComposing || event.key === 'Process' || event.keyCode === 229) {
    return true;
  }

  // Never hijack browser/OS modifier shortcuts (Ctrl+R, Cmd+C, Alt+Left, etc.)
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return true;
  }

  // Prevent held-key repeat from accidentally grading multiple flashcards
  if (event.repeat) {
    return true;
  }

  const target = event.target as {
    tagName?: string;
    isContentEditable?: boolean;
    getAttribute?: (name: string) => string | null;
    closest?: (selector: string) => unknown;
  } | null | undefined;
  if (target) {
    const tag = (target.tagName || '').toUpperCase();
    if (TEXT_INPUT_TAGS.has(tag) || target.isContentEditable) {
      return true;
    }

    const role = target.getAttribute?.('role')?.toLowerCase() ?? '';
    if (role === 'textbox' || role === 'searchbox' || role === 'combobox') {
      return true;
    }

    if (!allowWhenFocusedOnButton) {
      if (INTERACTIVE_TAGS.has(tag) || INTERACTIVE_ROLES.has(role)) {
        return true;
      }
      if (
        typeof target.closest === 'function' &&
        target.closest(
          'button, a[href], input, textarea, select, [contenteditable="true"], [role="button"], [role="tab"], [role="link"], [role="menuitem"], [role="dialog"], [aria-modal="true"]'
        )
      ) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Determines whether card-level flashcard shortcuts (Space reveal, 1-4 rating, A/S audio, F favorite)
 * are appropriate for the active practice format.
 * Only passive recognition/audio-first card formats use card-level grading shortcuts directly.
 * Typed/interactive formats require explicit form submission or dedicated controls.
 */
export function isFlashcardShortcutFormat(format: PracticeFormat): boolean {
  return format === 'flashcard' || format === 'listening_first';
}

export type FlashcardShortcutAction =
  | { type: 'reveal' }
  | { type: 'grade'; grade: 'again' | 'hard' | 'good' | 'easy' }
  | { type: 'play_normal' }
  | { type: 'play_slow' }
  | { type: 'toggle_breakdown' }
  | { type: 'toggle_furigana' }
  | { type: 'toggle_favorite' }
  | { type: 'undo' }
  | { type: 'open_help' }
  | { type: 'none' };

/**
 * Resolves a safe flashcard keyboard shortcut action.
 * CRITICAL P0 RULE:
 * - Space / Enter ONLY reveals an unrevealed card; NEVER grades an already-revealed card!
 * - Grading requires explicit 1 (Again), 2 (Hard), 3 (Good), 4 (Easy) after reveal.
 * - ArrowRight / ArrowLeft NEVER auto-grade flashcards.
 */
export function resolveFlashcardShortcutAction(params: {
  key: string;
  format: PracticeFormat;
  revealed: boolean;
  isReviewable: boolean;
  canUndo: boolean;
}): FlashcardShortcutAction {
  const { key, format, revealed, isReviewable, canUndo } = params;
  const lower = key.toLowerCase();

  if (key === '?') {
    return { type: 'open_help' };
  }

  if (lower === 'a') return { type: 'play_normal' };
  if (lower === 's') return { type: 'play_slow' };

  if (!isFlashcardShortcutFormat(format)) {
    return { type: 'none' };
  }

  if (key === ' ' || key === 'Enter') {
    if (!revealed) {
      return { type: 'reveal' };
    }
    // Strictly never auto-grade on Space or Enter after reveal
    return { type: 'none' };
  }

  if (lower === 'b' && revealed) return { type: 'toggle_breakdown' };
  if (lower === 'k') return { type: 'toggle_furigana' };
  if (lower === 'f') return { type: 'toggle_favorite' };
  if (lower === 'u' && canUndo) return { type: 'undo' };

  if (revealed && isReviewable) {
    if (key === '1') return { type: 'grade', grade: 'again' };
    if (key === '2') return { type: 'grade', grade: 'hard' };
    if (key === '3') return { type: 'grade', grade: 'good' };
    if (key === '4') return { type: 'grade', grade: 'easy' };
  }

  return { type: 'none' };
}

/**
 * Touch swipe safety evaluation for flashcard grading.
 */
export interface SwipeGestureInput {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  elapsedMs: number;
  touchCount: number;
  hasTextSelection: boolean;
  startedInInteractiveOrScrollable: boolean;
  format: PracticeFormat;
  revealed: boolean;
  isReviewable: boolean;
  swipeGradingEnabled?: boolean;
}

export type SwipeDecision =
  | { action: 'grade'; grade: 'again' | 'good' }
  | { action: 'ignore'; reason: string };

export const MIN_SWIPE_HORIZONTAL_PX = 96;
export const MAX_SWIPE_VERTICAL_RATIO = 0.45;
export const MAX_SWIPE_DURATION_MS = 900;

/**
 * Strictly gates horizontal touch swipes so vertical scrolling, text selection,
 * multi-touch gestures, slow drags, non-flashcard formats, or touches inside
 * interactive/scrollable containers NEVER accidentally grade a card.
 */
export function evaluateFlashcardSwipe(input: SwipeGestureInput): SwipeDecision {
  if (!input.swipeGradingEnabled) {
    return { action: 'ignore', reason: 'swipe_disabled' };
  }
  if (!isFlashcardShortcutFormat(input.format)) {
    return { action: 'ignore', reason: 'non_flashcard_format' };
  }
  if (!input.revealed || !input.isReviewable) {
    return { action: 'ignore', reason: 'not_ready_for_grading' };
  }
  if (input.touchCount > 1) {
    return { action: 'ignore', reason: 'multi_touch' };
  }
  if (input.hasTextSelection) {
    return { action: 'ignore', reason: 'text_selection_active' };
  }
  if (input.startedInInteractiveOrScrollable) {
    return { action: 'ignore', reason: 'interactive_or_scrollable_origin' };
  }
  if (input.elapsedMs <= 0 || input.elapsedMs > MAX_SWIPE_DURATION_MS) {
    return { action: 'ignore', reason: 'duration_out_of_bounds' };
  }

  const dx = input.endX - input.startX;
  const dy = input.endY - input.startY;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  if (absX < MIN_SWIPE_HORIZONTAL_PX) {
    return { action: 'ignore', reason: 'horizontal_threshold_not_met' };
  }
  if (absY > absX * MAX_SWIPE_VERTICAL_RATIO) {
    return { action: 'ignore', reason: 'vertical_scroll_dominant' };
  }

  return dx > 0 ? { action: 'grade', grade: 'good' } : { action: 'grade', grade: 'again' };
}

/**
 * Deterministic stable attempt ID generator for idempotent submissions.
 * Repeated clicks or retries on the same (session, item, attemptNumber) produce
 * the exact same ID, preventing duplicate history records, daily log double-counting,
 * and duplicate mistake entries.
 */
export function buildStableAttemptId(
  namespace: string,
  sessionId: string,
  itemId: string,
  attemptNumber: number
): string {
  const safeNs = namespace.replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeSession = sessionId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeItem = itemId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeAttempt = Math.max(1, Math.floor(attemptNumber));
  return `${safeNs}::${safeSession}::${safeItem}::a${safeAttempt}`;
}

/**
 * Checks whether an ID already exists in an array of keyed records.
 */
export function hasRecordWithId<T extends { id: string }>(
  records: readonly T[] | undefined,
  id: string
): boolean {
  if (!records || !id) return false;
  return records.some((item) => item.id === id);
}

/**
 * Checks whether a touch target element is inside an interactive control or horizontally scrollable region.
 */
export function isTargetInsideInteractiveOrScrollable(target: EventTarget | null): boolean {
  if (!target || typeof (target as HTMLElement).closest !== 'function') return false;
  const el = target as HTMLElement;
  if (
    el.closest(
      'button, a, input, textarea, select, label, [role="button"], [role="tab"], [contenteditable="true"], [data-no-swipe="true"]'
    )
  ) {
    return true;
  }
  // Walk up to detect horizontally scrollable containers
  let cur: HTMLElement | null = el;
  while (cur && cur !== document.body) {
    if (cur.scrollWidth > cur.clientWidth + 4) {
      const style = window.getComputedStyle?.(cur);
      if (style && (style.overflowX === 'auto' || style.overflowX === 'scroll')) {
        return true;
      }
    }
    cur = cur.parentElement;
  }
  return false;
}

/**
 * Checks whether the browser currently has an active non-collapsed text selection.
 */
export function hasActiveBrowserSelection(): boolean {
  if (typeof window === 'undefined' || typeof window.getSelection !== 'function') {
    return false;
  }
  const sel = window.getSelection();
  return Boolean(sel && !sel.isCollapsed && sel.toString().trim().length > 0);
}

/**
 * Focusable element selector for accessible modal focus trapping.
 */
export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Handles Tab / Shift+Tab cycling inside a modal container.
 */
export function trapFocusInContainer(container: HTMLElement | null, event: KeyboardEvent): void {
  if (!container || event.key !== 'Tab') return;
  const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (event.shiftKey) {
    if (!active || active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else {
    if (!active || active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }
}

/**
 * Serializable browser history state for coherent Back/Forward navigation across Bunshō views.
 */
export type HistoryPracticeTab = 'sentences' | 'grammar' | 'application' | 'mixed' | 'listening' | 'forge' | 'speaking' | 'register' | 'listenrespond' | 'transfer' | 'journey' | 'checkpoint';

export interface AppHistorySnapshot {
  screen: AppScreenId;
  learnSection: LearnSubView;
  practiceSubView: PracticeSubView;
  practiceTab?: HistoryPracticeTab;
  activeUnitId?: string;
  activeGrammarTargetId?: string;
  activeReadingId?: string;
  activePersonalTextId?: string;
  highlightedSentenceId?: string;
}

export function mapPracticeTabToSubView(tab: HistoryPracticeTab): PracticeSubView {
  if (tab === 'mixed') return 'mixed';
  if (tab === 'application' || tab === 'speaking' || tab === 'register' || tab === 'listenrespond' || tab === 'journey') return 'dialogue_speaking';
  if (tab === 'grammar' || tab === 'forge' || tab === 'transfer') return 'grammar_app';
  return 'hub';
}

export function resolvePracticeTabFromHistory(snap: AppHistorySnapshot): HistoryPracticeTab {
  if (
    snap.practiceTab === 'sentences' ||
    snap.practiceTab === 'grammar' ||
    snap.practiceTab === 'application' ||
    snap.practiceTab === 'mixed' ||
    snap.practiceTab === 'listening' ||
    snap.practiceTab === 'forge' ||
    snap.practiceTab === 'speaking' ||
    snap.practiceTab === 'register' ||
    snap.practiceTab === 'listenrespond' ||
    snap.practiceTab === 'transfer' ||
    snap.practiceTab === 'journey' ||
    snap.practiceTab === 'checkpoint'
  ) {
    return snap.practiceTab;
  }
  if (snap.practiceSubView === 'mixed') return 'mixed';
  if (snap.practiceSubView === 'dialogue_speaking') return 'application';
  if (snap.practiceSubView === 'grammar_app') return 'grammar';
  return 'sentences';
}

export function isValidAppHistorySnapshot(value: unknown): value is AppHistorySnapshot {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.screen === 'string' &&
    typeof v.learnSection === 'string' &&
    typeof v.practiceSubView === 'string'
  );
}

export function historySnapshotsEqual(a: AppHistorySnapshot, b: AppHistorySnapshot): boolean {
  return (
    a.screen === b.screen &&
    a.learnSection === b.learnSection &&
    a.practiceSubView === b.practiceSubView &&
    a.practiceTab === b.practiceTab &&
    a.activeUnitId === b.activeUnitId &&
    a.activeGrammarTargetId === b.activeGrammarTargetId &&
    a.activeReadingId === b.activeReadingId &&
    a.activePersonalTextId === b.activePersonalTextId &&
    a.highlightedSentenceId === b.highlightedSentenceId
  );
}

/**
 * Pure stack pop helper avoiding impure nested setState calls inside React updaters.
 */
export function popStackItem<T>(stack: readonly T[]): { popped: T | null; remaining: T[] } {
  if (stack.length === 0) {
    return { popped: null, remaining: [] };
  }
  return {
    popped: stack[stack.length - 1],
    remaining: stack.slice(0, -1),
  };
}

export interface StudyHistoryEntry {
  queueIds: string[];
  index: number;
  completed: number;
  isSrsGrade: boolean;
}

/**
 * Determines whether undoing in StudyView should revert an SRS grade in global App state
 * versus stepping back locally in Free Practice mode without mutating SRS undo history.
 */
export function decideStudyUndoAction(params: {
  currentIndex: number;
  studyMode: 'learn_new' | 'daily_review' | 'free_practice';
  canUndoGlobalSrs: boolean;
  lastEntry?: StudyHistoryEntry;
}): { allowed: boolean; shouldUndoGlobalSrs: boolean } {
  if (params.currentIndex <= 0) {
    return { allowed: false, shouldUndoGlobalSrs: false };
  }
  const isSrsStep = params.lastEntry
    ? params.lastEntry.isSrsGrade
    : params.studyMode !== 'free_practice';

  if (isSrsStep) {
    return {
      allowed: params.canUndoGlobalSrs,
      shouldUndoGlobalSrs: params.canUndoGlobalSrs,
    };
  }
  return {
    allowed: Boolean(params.lastEntry),
    shouldUndoGlobalSrs: false,
  };
}
