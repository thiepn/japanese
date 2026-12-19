import {
  ALL_KANA_INVENTORY,
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  CORE_KANA_UNITS,
  ESSENTIAL_EXTENDED_KATAKANA,
  EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import type {
  ConfusionPairStat,
  FlashcardDeck,
  FlashcardDirection,
  FlashcardFontMode,
  FlashcardStudyOptions,
  JapaneseFontStyle,
  KanaIdentity,
  KanaRow,
  LocalizedText,
  MemoryTargetState,
} from '../domain/types';
import { createSeededRng, shuffleSeeded } from './exerciseEngine';
import { isTargetDue } from './fsrsEngine';

export const MAX_SAVED_FLASHCARD_DECKS = 30;
const VALID_DIRECTIONS = new Set<FlashcardDirection>([
  'kana_to_sound',
  'audio_to_kana',
  'hira_to_kata',
  'kata_to_hira',
  'mixed',
]);
const VALID_FONT_MODES = new Set<FlashcardFontMode>(['sans', 'serif', 'brush', 'random']);
const FONT_STYLES: JapaneseFontStyle[] = ['sans', 'serif', 'brush'];

export type FlashcardPresetId =
  | 'basic_hiragana'
  | 'basic_katakana'
  | 'modified_hiragana'
  | 'modified_katakana'
  | 'yoon_hiragana'
  | 'yoon_katakana'
  | 'extended_katakana'
  | 'all_core'
  | 'bookmarked'
  | 'confused'
  | 'due_or_weak';

export interface FlashcardPresetDef {
  id: FlashcardPresetId;
  group: 'core' | 'smart';
  label: LocalizedText;
}

export const FLASHCARD_PRESETS: FlashcardPresetDef[] = [
  {
    id: 'basic_hiragana',
    group: 'core',
    label: { en: 'Basic Hiragana (46)', ko: '기본 히라가나 (46)', de: 'Basis-Hiragana (46)' },
  },
  {
    id: 'basic_katakana',
    group: 'core',
    label: { en: 'Basic Katakana (46)', ko: '기본 가타카나 (46)', de: 'Basis-Katakana (46)' },
  },
  {
    id: 'modified_hiragana',
    group: 'core',
    label: { en: 'Hiragana Dakuten (25)', ko: '히라가나 탁음·반탁음 (25)', de: 'Hiragana-Dakuten (25)' },
  },
  {
    id: 'modified_katakana',
    group: 'core',
    label: { en: 'Katakana Dakuten (25)', ko: '가타카나 탁음·반탁음 (25)', de: 'Katakana-Dakuten (25)' },
  },
  {
    id: 'yoon_hiragana',
    group: 'core',
    label: { en: 'Hiragana Yōon (33)', ko: '히라가나 요음 (33)', de: 'Hiragana-Yōon (33)' },
  },
  {
    id: 'yoon_katakana',
    group: 'core',
    label: { en: 'Katakana Yōon (33)', ko: '가타카나 요음 (33)', de: 'Katakana-Yōon (33)' },
  },
  {
    id: 'extended_katakana',
    group: 'core',
    label: { en: 'Essential Extended Katakana (14)', ko: '필수 확장 가타카나 (14)', de: 'Erweiterte Katakana (14)' },
  },
  {
    id: 'all_core',
    group: 'core',
    label: { en: 'All Core Kana (208)', ko: '전체 핵심 가나 (208)', de: 'Alle Kern-Kana (208)' },
  },
  {
    id: 'bookmarked',
    group: 'smart',
    label: { en: 'Bookmarked', ko: '북마크', de: 'Gespeichert' },
  },
  {
    id: 'confused',
    group: 'smart',
    label: { en: 'Confused Pairs', ko: '혼동 문자', de: 'Verwechselte Paare' },
  },
  {
    id: 'due_or_weak',
    group: 'smart',
    label: { en: 'Weak & Due', ko: '취약·복습 예정', de: 'Schwach & Fällig' },
  },
];

export interface FlashcardPresetContext {
  bookmarks: string[];
  targets: Record<string, MemoryTargetState>;
  confusions: Record<string, ConfusionPairStat>;
  now?: Date;
}

export function resolveFlashcardPresetIds(
  presetId: FlashcardPresetId,
  ctx: FlashcardPresetContext
): string[] {
  const now = ctx.now ?? new Date();
  switch (presetId) {
    case 'basic_hiragana':
      return BASIC_HIRAGANA.map((k) => k.id);
    case 'basic_katakana':
      return BASIC_KATAKANA.map((k) => k.id);
    case 'modified_hiragana':
      return MODIFIED_HIRAGANA.map((k) => k.id);
    case 'modified_katakana':
      return MODIFIED_KATAKANA.map((k) => k.id);
    case 'yoon_hiragana':
      return YOON_HIRAGANA.map((k) => k.id);
    case 'yoon_katakana':
      return YOON_KATAKANA.map((k) => k.id);
    case 'extended_katakana':
      return ESSENTIAL_EXTENDED_KATAKANA.map((k) => k.id);
    case 'all_core':
      return CORE_KANA_UNITS.map((k) => k.id);
    case 'bookmarked':
      return ctx.bookmarks.filter((id) => Boolean(KANA_BY_ID[id]));
    case 'confused': {
      const ids = new Set<string>();
      for (const c of Object.values(ctx.confusions)) {
        if (c.dismissed || c.errorCount <= c.resolvedCount) continue;
        if (KANA_BY_ID[c.expectedId]) ids.add(c.expectedId);
        if (KANA_BY_ID[c.chosenId]) ids.add(c.chosenId);
      }
      return Array.from(ids);
    }
    case 'due_or_weak': {
      const ids = new Set<string>();
      for (const t of Object.values(ctx.targets)) {
        if (t.suspended || !KANA_BY_ID[t.kanaId]) continue;
        const isWeak =
          t.incorrectCount > t.independentCorrectCount ||
          t.card.lapses > 0 ||
          isTargetDue(t, now);
        if (isWeak) ids.add(t.kanaId);
      }
      return Array.from(ids);
    }
  }
}

export interface PickerRowGroup {
  id: string;
  section: 'basic' | 'modified' | 'yoon' | 'extended';
  script: 'hiragana' | 'katakana';
  rowKey: KanaRow | 'wa_n';
  label: LocalizedText;
  items: KanaIdentity[];
}

const BASIC_ROW_META: { row: KanaRow; hira: string; kata: string }[] = [
  { row: 'a', hira: 'あ', kata: 'ア' },
  { row: 'ka', hira: 'か', kata: 'カ' },
  { row: 'sa', hira: 'さ', kata: 'サ' },
  { row: 'ta', hira: 'た', kata: 'タ' },
  { row: 'na', hira: 'な', kata: 'ナ' },
  { row: 'ha', hira: 'は', kata: 'ハ' },
  { row: 'ma', hira: 'ま', kata: 'マ' },
  { row: 'ya', hira: 'や', kata: 'ヤ' },
  { row: 'ra', hira: 'ら', kata: 'ラ' },
];

const MODIFIED_ROW_META: { row: KanaRow; hira: string; kata: string }[] = [
  { row: 'ga', hira: 'が', kata: 'ガ' },
  { row: 'za', hira: 'ざ', kata: 'ザ' },
  { row: 'da', hira: 'だ', kata: 'ダ' },
  { row: 'ba', hira: 'ば', kata: 'バ' },
  { row: 'pa', hira: 'ぱ', kata: 'パ' },
];

export function getPickerRowGroups(script: 'hiragana' | 'katakana'): PickerRowGroup[] {
  const basicPool = script === 'hiragana' ? BASIC_HIRAGANA : BASIC_KATAKANA;
  const modPool = script === 'hiragana' ? MODIFIED_HIRAGANA : MODIFIED_KATAKANA;
  const yoonPool = script === 'hiragana' ? YOON_HIRAGANA : YOON_KATAKANA;
  const groups: PickerRowGroup[] = [];

  for (const m of BASIC_ROW_META) {
    const ch = script === 'hiragana' ? m.hira : m.kata;
    groups.push({
      id: `${script}:basic:${m.row}`,
      section: 'basic',
      script,
      rowKey: m.row,
      label: { en: `${ch}-row`, ko: `${ch}행`, de: `${ch}-Reihe` },
      items: basicPool.filter((k) => k.row === m.row),
    });
  }

  // Group wa + wo + n cleanly into one compact final basic row
  const waNItems = basicPool.filter((k) => k.row === 'wa' || k.row === 'n');
  const waChar = script === 'hiragana' ? 'わ・ん' : 'ワ・ン';
  groups.push({
    id: `${script}:basic:wa_n`,
    section: 'basic',
    script,
    rowKey: 'wa_n',
    label: { en: `${waChar} row`, ko: `${waChar}행`, de: `${waChar}-Reihe` },
    items: waNItems,
  });

  for (const m of MODIFIED_ROW_META) {
    const ch = script === 'hiragana' ? m.hira : m.kata;
    groups.push({
      id: `${script}:modified:${m.row}`,
      section: 'modified',
      script,
      rowKey: m.row,
      label: { en: `${ch}-row`, ko: `${ch}행`, de: `${ch}-Reihe` },
      items: modPool.filter((k) => k.row === m.row),
    });
  }

  groups.push({
    id: `${script}:yoon`,
    section: 'yoon',
    script,
    rowKey: 'yoon',
    label: {
      en: script === 'hiragana' ? 'Hiragana Yōon (きゃ〜りょ)' : 'Katakana Yōon (キャ〜リョ)',
      ko: script === 'hiragana' ? '히라가나 요음 (きゃ~りょ)' : '가타카나 요음 (キャ~リョ)',
      de: script === 'hiragana' ? 'Hiragana-Yōon (きゃ–りょ)' : 'Katakana-Yōon (キャ–リョ)',
    },
    items: yoonPool,
  });

  if (script === 'katakana') {
    groups.push({
      id: 'katakana:extended',
      section: 'extended',
      script: 'katakana',
      rowKey: 'extended',
      label: {
        en: 'Extended Katakana (ファ・ティ・シェ…)',
        ko: '확장 가타카나 (ファ·ティ·シェ…)',
        de: 'Erweiterte Katakana (ファ・ティ・シェ…)',
      },
      items: EXTENDED_KATAKANA,
    });
  }

  return groups;
}

export function normalizeFlashcardDecks(raw?: unknown): FlashcardDeck[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: FlashcardDeck[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const d = item as Partial<FlashcardDeck>;
    if (typeof d.id !== 'string' || !d.id.trim() || seen.has(d.id)) continue;
    if (typeof d.name !== 'string' || !d.name.trim()) continue;
    const kanaIds = Array.isArray(d.kanaIds)
      ? Array.from(new Set(d.kanaIds.filter((id): id is string => typeof id === 'string' && Boolean(KANA_BY_ID[id]))))
      : [];
    if (kanaIds.length === 0) continue;
    seen.add(d.id);
    const nowIso = new Date().toISOString();
    out.push({
      id: d.id.trim().slice(0, 80),
      name: d.name.trim().slice(0, 60),
      kanaIds,
      direction:
        typeof d.direction === 'string' && VALID_DIRECTIONS.has(d.direction as FlashcardDirection)
          ? (d.direction as FlashcardDirection)
          : 'kana_to_sound',
      fontMode:
        typeof d.fontMode === 'string' && VALID_FONT_MODES.has(d.fontMode as FlashcardFontMode)
          ? (d.fontMode as FlashcardFontMode)
          : 'sans',
      createdAt: typeof d.createdAt === 'string' ? d.createdAt : nowIso,
      updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : nowIso,
    });
    if (out.length >= MAX_SAVED_FLASHCARD_DECKS) break;
  }
  return out;
}

export function upsertFlashcardDeckInList(
  decks: FlashcardDeck[],
  params: {
    id?: string;
    name: string;
    kanaIds: string[];
    direction: FlashcardDirection;
    fontMode: FlashcardFontMode;
  },
  now = new Date()
): { decks: FlashcardDeck[]; saved: FlashcardDeck } | null {
  const cleanName = params.name.trim().slice(0, 60);
  const cleanIds = Array.from(new Set(params.kanaIds.filter((id) => Boolean(KANA_BY_ID[id]))));
  if (!cleanName || cleanIds.length === 0) return null;

  const iso = now.toISOString();
  const existing = params.id ? decks.find((d) => d.id === params.id) : undefined;
  const saved: FlashcardDeck = existing
    ? {
        ...existing,
        name: cleanName,
        kanaIds: cleanIds,
        direction: params.direction,
        fontMode: params.fontMode,
        updatedAt: iso,
      }
    : {
        id: `fcd-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
        name: cleanName,
        kanaIds: cleanIds,
        direction: params.direction,
        fontMode: params.fontMode,
        createdAt: iso,
        updatedAt: iso,
      };

  const next = [saved, ...decks.filter((d) => d.id !== saved.id)].slice(0, MAX_SAVED_FLASHCARD_DECKS);
  return { decks: next, saved };
}

export function removeFlashcardDeckFromList(decks: FlashcardDeck[], id: string): FlashcardDeck[] {
  return decks.filter((d) => d.id !== id);
}

export function mergeFlashcardDecks(
  currentRaw?: FlashcardDeck[],
  incomingRaw?: FlashcardDeck[]
): FlashcardDeck[] {
  const cur = normalizeFlashcardDecks(currentRaw);
  const inc = normalizeFlashcardDecks(incomingRaw);
  const map = new Map<string, FlashcardDeck>();
  for (const d of [...cur, ...inc]) {
    const existing = map.get(d.id);
    if (!existing || d.updatedAt > existing.updatedAt) {
      map.set(d.id, d);
    }
  }
  return Array.from(map.values())
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, MAX_SAVED_FLASHCARD_DECKS);
}

export type ResolvedCardDirection = 'kana_to_sound' | 'audio_to_kana' | 'hira_to_kata' | 'kata_to_hira';

export interface FlashcardCardState {
  cardKey: string;
  kanaId: string;
  direction: ResolvedCardDirection;
  adaptedFromRequested?: boolean;
  fontStyle: JapaneseFontStyle;
  missCount: number;
}

export interface FlashcardUndoSnapshot {
  queue: FlashcardCardState[];
  masteredIds: string[];
  missedIds: string[];
  totalFlips: number;
  totalRatings: number;
  fsrsEventId?: string;
}

export interface FlashcardSessionState {
  sessionId: string;
  deckTitle: string;
  options: FlashcardStudyOptions;
  initialKanaIds: string[];
  queue: FlashcardCardState[];
  masteredIds: string[];
  missedIds: string[];
  isFlipped: boolean;
  totalFlips: number;
  totalRatings: number;
  startedAtMs: number;
  seed: number;
  undoStack: FlashcardUndoSnapshot[];
}

export interface FlashcardSessionSummary {
  totalCards: number;
  masteredCount: number;
  firstPassCorrectCount: number;
  firstPassAccuracyPercent: number;
  trickyKanaIds: string[];
  totalFlips: number;
  totalRatings: number;
  elapsedMs: number;
}

function pickFont(fontMode: FlashcardFontMode, rng: () => number): JapaneseFontStyle {
  if (fontMode !== 'random') return fontMode;
  return FONT_STYLES[Math.floor(rng() * FONT_STYLES.length) % FONT_STYLES.length];
}

function resolveCardForDirection(
  rawId: string,
  requested: FlashcardDirection,
  audioAvailable: boolean,
  rng: () => number
): { kanaId: string; direction: ResolvedCardDirection; adaptedFromRequested?: boolean } | null {
  const unit = KANA_BY_ID[rawId];
  if (!unit) return null;

  const resolveSingle = (
    dir: Exclude<FlashcardDirection, 'mixed'>
  ): { kanaId: string; direction: ResolvedCardDirection; adaptedFromRequested?: boolean } => {
    if (dir === 'kana_to_sound') {
      return { kanaId: unit.id, direction: 'kana_to_sound' };
    }
    if (dir === 'audio_to_kana') {
      return { kanaId: unit.id, direction: 'audio_to_kana' };
    }
    if (dir === 'hira_to_kata') {
      if (unit.script === 'hiragana' && unit.counterpartId && KANA_BY_ID[unit.counterpartId]) {
        return { kanaId: unit.id, direction: 'hira_to_kata' };
      }
      if (unit.script === 'katakana' && unit.counterpartId && KANA_BY_ID[unit.counterpartId]) {
        return { kanaId: unit.counterpartId, direction: 'hira_to_kata' };
      }
      return { kanaId: unit.id, direction: 'kana_to_sound', adaptedFromRequested: true };
    }
    // kata_to_hira
    if (unit.script === 'katakana' && unit.counterpartId && KANA_BY_ID[unit.counterpartId]) {
      return { kanaId: unit.id, direction: 'kata_to_hira' };
    }
    if (unit.script === 'hiragana' && unit.counterpartId && KANA_BY_ID[unit.counterpartId]) {
      return { kanaId: unit.counterpartId, direction: 'kata_to_hira' };
    }
    return { kanaId: unit.id, direction: 'kana_to_sound', adaptedFromRequested: true };
  };

  if (requested !== 'mixed') {
    return resolveSingle(requested);
  }

  const pool: Exclude<FlashcardDirection, 'mixed'>[] = ['kana_to_sound'];
  if (audioAvailable) pool.push('audio_to_kana');
  if (unit.counterpartId && KANA_BY_ID[unit.counterpartId]) {
    pool.push(unit.script === 'hiragana' ? 'hira_to_kata' : 'kata_to_hira');
  }
  const chosen = pool[Math.floor(rng() * pool.length) % pool.length];
  return resolveSingle(chosen);
}

export function createFlashcardSession(params: {
  kanaIds: string[];
  deckTitle: string;
  options: FlashcardStudyOptions;
  audioAvailable: boolean;
  seed?: number;
  nowMs?: number;
}): FlashcardSessionState {
  const seed = params.seed ?? (Date.now() % 100000);
  const rng = createSeededRng(seed);
  const nowMs = params.nowMs ?? Date.now();

  const validUnique = Array.from(new Set(params.kanaIds.filter((id) => Boolean(KANA_BY_ID[id]))));
  const ordered = params.options.shuffle ? shuffleSeeded(validUnique, rng) : validUnique;

  const seenEffective = new Set<string>();
  const queue: FlashcardCardState[] = [];
  for (let i = 0; i < ordered.length; i++) {
    const resolved = resolveCardForDirection(ordered[i], params.options.direction, params.audioAvailable, rng);
    if (!resolved) continue;
    // Avoid duplicating the same effective kana+direction when Both scripts were selected with Hira->Kata
    const dedupeKey = `${resolved.kanaId}::${resolved.direction}`;
    if (seenEffective.has(dedupeKey)) continue;
    seenEffective.add(dedupeKey);
    queue.push({
      cardKey: `${dedupeKey}::${i}`,
      kanaId: resolved.kanaId,
      direction: resolved.direction,
      adaptedFromRequested: resolved.adaptedFromRequested,
      fontStyle: pickFont(params.options.fontMode, rng),
      missCount: 0,
    });
  }

  return {
    sessionId: `fc_${nowMs}_${seed}`,
    deckTitle: params.deckTitle,
    options: { ...params.options },
    initialKanaIds: queue.map((c) => c.kanaId),
    queue,
    masteredIds: [],
    missedIds: [],
    isFlipped: false,
    totalFlips: 0,
    totalRatings: 0,
    startedAtMs: nowMs,
    seed,
    undoStack: [],
  };
}

export function flipCurrentFlashcard(session: FlashcardSessionState): FlashcardSessionState {
  if (session.queue.length === 0) return session;
  return {
    ...session,
    isFlipped: !session.isFlipped,
    totalFlips: session.isFlipped ? session.totalFlips : session.totalFlips + 1,
  };
}

export function gradeCurrentFlashcard(
  session: FlashcardSessionState,
  result: 'know' | 'learning',
  fsrsEventId?: string
): FlashcardSessionState {
  if (session.queue.length === 0) return session;

  const [current, ...rest] = session.queue;
  const undoEntry: FlashcardUndoSnapshot = {
    queue: session.queue.map((c) => ({ ...c })),
    masteredIds: [...session.masteredIds],
    missedIds: [...session.missedIds],
    totalFlips: session.totalFlips,
    totalRatings: session.totalRatings,
    fsrsEventId,
  };
  const nextUndoStack = [...session.undoStack.slice(-49), undoEntry];

  if (result === 'know') {
    const nextMastered = session.masteredIds.includes(current.kanaId)
      ? session.masteredIds
      : [...session.masteredIds, current.kanaId];
    return {
      ...session,
      queue: rest,
      masteredIds: nextMastered,
      isFlipped: false,
      totalRatings: session.totalRatings + 1,
      undoStack: nextUndoStack,
    };
  }

  // Still Learning: re-queue 2–4 cards ahead so learner retrieves after a short spacing gap
  const nextMissCount = current.missCount + 1;
  const nextMissed = session.missedIds.includes(current.kanaId)
    ? session.missedIds
    : [...session.missedIds, current.kanaId];

  const nextFont: JapaneseFontStyle =
    session.options.fontMode === 'random'
      ? FONT_STYLES[(FONT_STYLES.indexOf(current.fontStyle) + 1) % FONT_STYLES.length]
      : current.fontStyle;

  const requeuedCard: FlashcardCardState = {
    ...current,
    missCount: nextMissCount,
    fontStyle: nextFont,
  };

  const spacingGap = 2 + ((nextMissCount - 1) % 3); // 2, 3, or 4 cards ahead
  const insertAt = Math.min(rest.length, spacingGap);
  const nextQueue = [...rest.slice(0, insertAt), requeuedCard, ...rest.slice(insertAt)];

  return {
    ...session,
    queue: nextQueue,
    missedIds: nextMissed,
    isFlipped: false,
    totalRatings: session.totalRatings + 1,
    undoStack: nextUndoStack,
  };
}

export function undoLastFlashcardAction(session: FlashcardSessionState): {
  session: FlashcardSessionState;
  undoneFsrsEventId?: string;
} {
  if (session.undoStack.length === 0) {
    return { session };
  }
  const previous = session.undoStack[session.undoStack.length - 1];
  return {
    session: {
      ...session,
      queue: previous.queue.map((c) => ({ ...c })),
      masteredIds: [...previous.masteredIds],
      missedIds: [...previous.missedIds],
      totalFlips: previous.totalFlips,
      totalRatings: previous.totalRatings,
      isFlipped: false,
      undoStack: session.undoStack.slice(0, -1),
    },
    undoneFsrsEventId: previous.fsrsEventId,
  };
}

export function getFlashcardSummary(
  session: FlashcardSessionState,
  nowMs = Date.now()
): FlashcardSessionSummary {
  const totalCards = session.initialKanaIds.length;
  const missedSet = new Set(session.missedIds);
  const firstPassCorrectCount = session.initialKanaIds.filter((id) => !missedSet.has(id)).length;
  const firstPassAccuracyPercent =
    totalCards > 0 ? Math.round((firstPassCorrectCount / totalCards) * 100) : 100;

  return {
    totalCards,
    masteredCount: session.masteredIds.length,
    firstPassCorrectCount,
    firstPassAccuracyPercent,
    trickyKanaIds: [...session.missedIds],
    totalFlips: session.totalFlips,
    totalRatings: session.totalRatings,
    elapsedMs: Math.max(0, nowMs - session.startedAtMs),
  };
}

export function getAllSelectableKanaIds(): string[] {
  return ALL_KANA_INVENTORY.filter(
    (k) => k.isCore || k.row === 'extended'
  ).map((k) => k.id);
}
