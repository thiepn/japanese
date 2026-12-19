import { ALL_SENTENCES } from '../data/sentences';
import {
  DifficultyTier,
  LevelId,
  MinedSentenceItem,
  SentenceItem,
  SentenceReviewRecord,
} from '../types/curriculum';
import { classifyCardState, getDueReviewQueue, getLocalDateString, isSentenceDue } from './srs';

export const MINED_UNIT_ID = 'mined';

/**
 * Derives a plain hiragana/kana reading string from RubySegments when present.
 */
export function deriveReadingKanaFromSegments(
  segments: MinedSentenceItem['segments'],
  fallbackJapanese: string
): string {
  if (!Array.isArray(segments) || segments.length === 0) {
    return fallbackJapanese;
  }
  const joined = segments
    .map((seg) => (seg.reading && seg.reading.trim().length > 0 ? seg.reading.trim() : seg.text))
    .join('')
    .trim();
  return joined || fallbackJapanese;
}

function inferDifficultyFromLevel(level: LevelId): DifficultyTier {
  if (level.startsWith('A1')) return 'foundational';
  if (level.startsWith('A2') || level.startsWith('B1')) return 'developing';
  return 'confident';
}

/**
 * Adapts a learner-mined sentence into a SentenceItem compatible with StudyView,
 * SM-2 spaced repetition, Flashcards, Typed Recall, Listening, and Dictation
 * WITHOUT mutating or appending to the canonical 5,420-sentence corpus.
 */
export function minedSentenceToStudyItem(
  mined: MinedSentenceItem,
  index: number = 0
): SentenceItem {
  const readingKana = deriveReadingKanaFromSegments(mined.segments, mined.japanese);
  const sourceLabel = mined.sourceTitle?.trim() || 'Mined Reading';
  const tags = mined.tags && mined.tags.length > 0 ? mined.tags : [sourceLabel];
  const noteLine = mined.note?.trim()
    ? `${mined.note.trim()} — ${sourceLabel}`
    : `Mined from ${sourceLabel}`;
  const segments =
    mined.segments && mined.segments.length > 0
      ? mined.segments
      : [{ text: mined.japanese }];
  const annotatedJapanese = segments
    .map((seg) => (seg.reading ? `{${seg.text}|${seg.reading}}` : seg.text))
    .join('');

  return {
    id: mined.id,
    unitId: MINED_UNIT_ID,
    level: mined.level,
    order: 900_000 + index,
    annotatedJapanese,
    japanese: mined.japanese,
    readingKana,
    english: mined.english?.trim() || mined.note?.trim() || sourceLabel,
    segments,
    topic: sourceLabel,
    difficulty: inferDifficultyFromLevel(mined.level),
    grammarTags: tags,
    vocabTags: [],
    situation: noteLine,
    isAnchor: true,
  };
}

/**
 * Returns SentenceItem adapters for mined sentences.
 * When `activeOnly` is true (default), only sentences with `reviewActive === true` are returned.
 */
export function getMinedStudyItems(
  minedSentences: MinedSentenceItem[] | undefined,
  activeOnly: boolean = true
): SentenceItem[] {
  if (!Array.isArray(minedSentences) || minedSentences.length === 0) {
    return [];
  }
  const filtered = activeOnly
    ? minedSentences.filter((m) => Boolean(m.reviewActive))
    : minedSentences;
  return filtered.map((m, idx) => minedSentenceToStudyItem(m, idx));
}

/**
 * Returns a read-only combined study pool of canonical sentences + active (or all) mined sentences.
 * Never mutates `ALL_SENTENCES`.
 */
export function getCombinedStudyPool(
  minedSentences: MinedSentenceItem[] | undefined,
  activeOnly: boolean = true
): SentenceItem[] {
  const minedItems = getMinedStudyItems(minedSentences, activeOnly);
  if (minedItems.length === 0) return ALL_SENTENCES;
  return [...ALL_SENTENCES, ...minedItems];
}

/**
 * Returns the full SM-2 due review queue combining canonical studied sentences
 * AND active mined sentences that have been scheduled (or are due today).
 */
export function getDueReviewQueueWithMined(
  records: Record<string, SentenceReviewRecord>,
  minedSentences: MinedSentenceItem[] | undefined,
  todayStr: string = getLocalDateString(),
  cap?: number
): SentenceItem[] {
  const pool = getCombinedStudyPool(minedSentences, true);
  return getDueReviewQueue(pool, records, todayStr, cap);
}

/**
 * Returns active mined sentences that are either due for SM-2 review today OR unseen (newly activated)
 * so learners can immediately study their mined deck.
 */
export function getReadyMinedDeck(
  minedSentences: MinedSentenceItem[] | undefined,
  records: Record<string, SentenceReviewRecord>,
  todayStr: string = getLocalDateString()
): SentenceItem[] {
  const active = getMinedStudyItems(minedSentences, true);
  const due: SentenceItem[] = [];
  const unseen: SentenceItem[] = [];

  for (const item of active) {
    const rec = records[item.id];
    if (!rec) {
      unseen.push(item);
    } else if (isSentenceDue(rec, todayStr)) {
      due.push(item);
    }
  }

  due.sort((a, b) => {
    const rA = records[a.id]!;
    const rB = records[b.id]!;
    if (rA.dueDate !== rB.dueDate) return rA.dueDate.localeCompare(rB.dueDate);
    return rA.intervalDays - rB.intervalDays;
  });

  return [...due, ...unseen];
}

export interface MinedSrsStats {
  total: number;
  activeCount: number;
  dueCount: number;
  newActiveCount: number;
  masteredCount: number;
  readyCount: number;
}

/**
 * Computes honest live statistics for the learner's Mined Sentences SRS bank.
 */
export function getMinedSrsStats(
  minedSentences: MinedSentenceItem[] | undefined,
  records: Record<string, SentenceReviewRecord>,
  todayStr: string = getLocalDateString()
): MinedSrsStats {
  const list = Array.isArray(minedSentences) ? minedSentences : [];
  let activeCount = 0;
  let dueCount = 0;
  let newActiveCount = 0;
  let masteredCount = 0;

  for (const m of list) {
    const rec = records[m.id];
    if (m.reviewActive) {
      activeCount++;
      if (!rec) {
        newActiveCount++;
      } else if (isSentenceDue(rec, todayStr)) {
        dueCount++;
      }
    }
    if (rec && classifyCardState(rec, todayStr) === 'mastered') {
      masteredCount++;
    }
  }

  return {
    total: list.length,
    activeCount,
    dueCount,
    newActiveCount,
    masteredCount,
    readyCount: dueCount + newActiveCount,
  };
}

/**
 * Splits a Personal Imported Japanese Text into clean, mineable individual sentences.
 * Preserves terminal Japanese/ASCII punctuation (。！？!?) and skips empty lines or tiny noise.
 */
export function splitPersonalTextIntoSentences(rawText: string, maxSentences: number = 80): string[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const results: string[] = [];
  const seen = new Set<string>();

  const paragraphs = normalized.split(/\n+/);
  for (const para of paragraphs) {
    const trimmedPara = para.trim();
    if (!trimmedPara) continue;

    // Split after sentence-ending punctuation while keeping punctuation attached
    const parts = trimmedPara
      .split(/(?<=[。！？!?」』])/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);

    for (const part of parts) {
      if (results.length >= maxSentences) break;
      // Ignore pure punctuation fragments
      if (/^[。！？!?、,.\s「」『』（）()]+$/.test(part)) continue;
      if (seen.has(part)) continue;
      seen.add(part);
      results.push(part);
    }
    if (results.length >= maxSentences) break;
  }

  return results;
}
