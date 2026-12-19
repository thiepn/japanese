import * as wanakana from 'wanakana';
import type { KanjiEntry, LexicalEntry } from '../types/content';
import type { MemoryTarget, RecentLookupItem, ReviewEvent } from '../types/learner';
import { toLocalDateString } from './fsrsEngine';
import { deinflect } from './deinflect';
import { hasKanji, normalizeUnicode, stripJapanesePunctuation } from './normalize';

/**
 * Returns true if the target was intentionally buried for the current local day.
 * Burying never mutates FSRS stability, difficulty, due date, or lapses.
 */
export function isTargetBuriedToday(target: MemoryTarget, now: Date = new Date()): boolean {
  if (!target.buriedUntil) return false;
  return target.buriedUntil >= toLocalDateString(now);
}

/**
 * Deduplicates and prepends a lookup item into the learner's capped Recent Lookups list.
 */
export function appendRecentLookup(
  existing: RecentLookupItem[] | undefined,
  item: Omit<RecentLookupItem, 'viewedAt'> & { viewedAt?: string },
  maxItems = 30
): RecentLookupItem[] {
  const viewedAt = item.viewedAt || new Date().toISOString();
  const key = `${item.entityType}:${item.entityId}`;
  const filtered = (existing || []).filter((r) => `${r.entityType}:${r.entityId}` !== key);
  return [{ ...item, viewedAt }, ...filtered].slice(0, maxItems);
}

/**
 * Live Romaji-to-Kana Auto-IME helper safe alongside native OS Japanese IMEs.
 * Never converts while native OS IME composition is active (isComposing === true).
 */
export function convertRomajiImeLive(
  input: string,
  targetScript: 'hiragana' | 'katakana' = 'hiragana',
  isComposing = false
): string {
  if (isComposing || !input) return input;
  if (!/[a-zA-Z]/.test(input)) return input;
  return targetScript === 'katakana'
    ? wanakana.toKatakana(input, { IMEMode: true })
    : wanakana.toHiragana(input, { IMEMode: true });
}

/**
 * Finalizes any trailing single 'n' into 'ん'/'ン' when submitting an Auto-IME typed answer.
 */
export function finalizeAutoImeSubmission(
  input: string,
  targetScript: 'hiragana' | 'katakana' = 'hiragana'
): string {
  const trimmed = input.trim();
  if (!trimmed || !/[a-zA-Z]/.test(trimmed)) return trimmed;
  return targetScript === 'katakana'
    ? wanakana.toKatakana(trimmed, { IMEMode: false })
    : wanakana.toHiragana(trimmed, { IMEMode: false });
}

// ---------------------------------------------------------------------------
// 90-Day Review Activity Heatmap (Pure deterministic aggregation from real ReviewEvents)
// ---------------------------------------------------------------------------

export interface HeatmapCell {
  localDate: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  dayOfWeek: number; // 0 = Sun .. 6 = Sat
  monthLabel?: string;
}

export interface ReviewHeatmapData {
  cells: HeatmapCell[];
  weeks: (HeatmapCell | null)[][];
  totalReviews: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  maxDayCount: number;
}

function getHeatmapLevel(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  const ceiling = Math.max(20, maxCount);
  const ratio = count / ceiling;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

export function buildReviewHeatmap(
  reviewEvents: ReviewEvent[],
  days = 90,
  now: Date = new Date()
): ReviewHeatmapData {
  const countsByDate = new Map<string, number>();
  for (const ev of reviewEvents) {
    if (!ev.localDate) continue;
    countsByDate.set(ev.localDate, (countsByDate.get(ev.localDate) || 0) + 1);
  }

  const anchor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
  const rawDays: { localDate: string; count: number; dayOfWeek: number; month: number }[] = [];
  let maxDayCount = 0;
  let totalReviews = 0;
  let activeDays = 0;

  for (let offset = days - 1; offset >= 0; offset--) {
    const d = new Date(anchor.getTime() - offset * 86_400_000);
    const localDate = toLocalDateString(d);
    const count = countsByDate.get(localDate) || 0;
    if (count > maxDayCount) maxDayCount = count;
    if (count > 0) activeDays++;
    totalReviews += count;
    rawDays.push({ localDate, count, dayOfWeek: d.getDay(), month: d.getMonth() });
  }

  const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let prevMonth = -1;
  const cells: HeatmapCell[] = rawDays.map((r, idx) => {
    const showMonth = idx === 0 || r.month !== prevMonth;
    prevMonth = r.month;
    return {
      localDate: r.localDate,
      count: r.count,
      level: getHeatmapLevel(r.count, maxDayCount),
      dayOfWeek: r.dayOfWeek,
      monthLabel: showMonth ? MONTH_SHORT[r.month] : undefined,
    };
  });

  // Pack cells into Sunday..Saturday week columns
  const weeks: (HeatmapCell | null)[][] = [];
  let currentWeek: (HeatmapCell | null)[] = Array(7).fill(null);
  for (const cell of cells) {
    if (cell.dayOfWeek === 0 && currentWeek.some(Boolean)) {
      weeks.push(currentWeek);
      currentWeek = Array(7).fill(null);
    }
    currentWeek[cell.dayOfWeek] = cell;
  }
  if (currentWeek.some(Boolean)) {
    weeks.push(currentWeek);
  }

  // Compute current & longest streak within the window
  let longestStreak = 0;
  let run = 0;
  for (const c of cells) {
    if (c.count > 0) {
      run++;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 0;
    }
  }

  let currentStreak = 0;
  for (let i = cells.length - 1; i >= 0; i--) {
    if (cells[i].count > 0) {
      currentStreak++;
    } else if (i === cells.length - 1) {
      // Allow today not yet studied if yesterday was active
      continue;
    } else {
      break;
    }
  }

  return {
    cells,
    weeks,
    totalReviews,
    activeDays,
    currentStreak,
    longestStreak,
    maxDayCount,
  };
}

// ---------------------------------------------------------------------------
// Offline Highlight-to-Peek Japanese Selection Resolver
// ---------------------------------------------------------------------------

export interface SelectionPeekResult {
  surface: string;
  matchType: 'lexeme' | 'kanji';
  lexeme?: LexicalEntry;
  kanji?: KanjiEntry;
  deinflectedNote?: string;
}

const JP_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3400-\u4DBF]/;

export function resolveJapaneseSelection(
  rawSelection: string,
  vocabList: LexicalEntry[],
  kanjiByLiteral: Map<string, KanjiEntry>
): SelectionPeekResult | null {
  const cleaned = stripJapanesePunctuation(normalizeUnicode(rawSelection));
  if (!cleaned || cleaned.length > 14 || !JP_CHAR_RE.test(cleaned)) {
    return null;
  }

  // Build quick lookup maps on first match pass (fast for 800-11,000 entries)
  const exactForm = vocabList.find(
    (e) =>
      e.primaryForm === cleaned ||
      e.primaryReading === cleaned ||
      e.kanji.includes(cleaned) ||
      e.kana.includes(cleaned)
  );
  if (exactForm) {
    return { surface: cleaned, matchType: 'lexeme', lexeme: exactForm };
  }

  // Try deterministic deinflection candidates
  const candidates = deinflect(cleaned);
  for (const cand of candidates) {
    if (cand.lemma === cleaned) continue;
    const matched = vocabList.find(
      (e) =>
        e.primaryForm === cand.lemma ||
        e.primaryReading === cand.lemma ||
        e.kanji.includes(cand.lemma) ||
        e.kana.includes(cand.lemma)
    );
    if (matched) {
      return {
        surface: cleaned,
        matchType: 'lexeme',
        lexeme: matched,
        deinflectedNote: cand.reasons.length > 0 ? cand.reasons.join(' ← ') : undefined,
      };
    }
  }

  // Single kanji fallback
  if (cleaned.length === 1 && hasKanji(cleaned)) {
    const k = kanjiByLiteral.get(cleaned);
    if (k) {
      return { surface: cleaned, matchType: 'kanji', kanji: k };
    }
  }

  // First kanji inside a short unknown compound fallback
  for (const ch of cleaned) {
    const k = kanjiByLiteral.get(ch);
    if (k) {
      return { surface: cleaned, matchType: 'kanji', kanji: k };
    }
  }

  return null;
}
