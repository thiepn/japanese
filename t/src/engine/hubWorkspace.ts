import { ALL_CORPUS_ITEMS, CORPUS_BY_ID } from '../data/corpus';
import { KANA_BY_ID } from '../data/kanaInventory';
import type {
  CompanionAppId,
  ExampleWord,
  HubCaptureItem,
  HubCaptureTarget,
  HubLookupEntry,
  HubWidgetVisibility,
  HubWorkspaceState,
} from '../domain/types';
import { segmentMorae } from './mora';
import { mergeFlashcardDecks, normalizeFlashcardDecks } from './flashcards';

export const MAX_RECENT_LOOKUPS = 12;
export const MAX_CAPTURE_ITEMS = 120;

export const DEFAULT_HUB_WIDGETS: HubWidgetVisibility = {
  quickLookup: true,
  captureInbox: true,
  dailySpotlight: true,
  todayRoutine: true,
};

export function normalizeHubWidgets(raw?: Partial<HubWidgetVisibility> | null): HubWidgetVisibility {
  return {
    quickLookup: raw?.quickLookup !== false,
    captureInbox: raw?.captureInbox !== false,
    dailySpotlight: raw?.dailySpotlight !== false,
    todayRoutine: raw?.todayRoutine !== false,
  };
}

export function createEmptyHubWorkspace(now = new Date()): HubWorkspaceState {
  return {
    recentLookups: [],
    captureItems: [],
    scratchpad: '',
    flashcardDecks: [],
    updatedAt: now.toISOString(),
  };
}

export function normalizeHubWorkspace(raw?: Partial<HubWorkspaceState> | null): HubWorkspaceState {
  const recentLookups: HubLookupEntry[] = Array.isArray(raw?.recentLookups)
    ? raw.recentLookups
        .filter(
          (entry): entry is HubLookupEntry =>
            Boolean(entry) &&
            typeof entry.id === 'string' &&
            typeof entry.query === 'string' &&
            entry.query.trim().length > 0 &&
            (entry.target === 'kotoba' || entry.target === 'bunshou') &&
            typeof entry.timestamp === 'string'
        )
        .slice(0, MAX_RECENT_LOOKUPS)
    : [];

  const captureItems: HubCaptureItem[] = Array.isArray(raw?.captureItems)
    ? raw.captureItems
        .filter(
          (item): item is HubCaptureItem =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0 &&
            (item.target === 'kotoba' || item.target === 'bunshou' || item.target === 'general') &&
            typeof item.done === 'boolean'
        )
        .map((item) => ({
          ...item,
          createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
          updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
        }))
        .slice(0, MAX_CAPTURE_ITEMS)
    : [];

  return {
    recentLookups,
    captureItems,
    scratchpad: typeof raw?.scratchpad === 'string' ? raw.scratchpad : '',
    flashcardDecks: normalizeFlashcardDecks(raw?.flashcardDecks),
    updatedAt: typeof raw?.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
  };
}

export function addLookupToHistory(
  list: HubLookupEntry[],
  rawQuery: string,
  target: CompanionAppId,
  now = new Date()
): HubLookupEntry[] {
  const query = rawQuery.trim();
  if (!query) return list;
  const normalized = query.toLowerCase();
  const filtered = list.filter((entry) => entry.query.trim().toLowerCase() !== normalized);
  const nextEntry: HubLookupEntry = {
    id: `lk-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    query,
    target,
    timestamp: now.toISOString(),
  };
  return [nextEntry, ...filtered].slice(0, MAX_RECENT_LOOKUPS);
}

export function addCaptureItemToList(
  list: HubCaptureItem[],
  rawText: string,
  target: HubCaptureTarget,
  rawNote?: string,
  now = new Date()
): HubCaptureItem[] {
  const text = rawText.trim();
  if (!text) return list;
  const note = rawNote?.trim() || undefined;
  const iso = now.toISOString();
  const nextItem: HubCaptureItem = {
    id: `cap-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    text,
    note,
    target,
    done: false,
    createdAt: iso,
    updatedAt: iso,
  };
  return [nextItem, ...list].slice(0, MAX_CAPTURE_ITEMS);
}

export function toggleCaptureItemDoneInList(
  list: HubCaptureItem[],
  id: string,
  now = new Date()
): HubCaptureItem[] {
  const iso = now.toISOString();
  return list.map((item) =>
    item.id === id ? { ...item, done: !item.done, updatedAt: iso } : item
  );
}

export function removeCaptureItemFromList(list: HubCaptureItem[], id: string): HubCaptureItem[] {
  return list.filter((item) => item.id !== id);
}

export function clearCompletedCapturesFromList(list: HubCaptureItem[]): HubCaptureItem[] {
  return list.filter((item) => !item.done);
}

export function mergeHubWorkspaces(
  current: HubWorkspaceState,
  incomingRaw?: Partial<HubWorkspaceState> | null
): HubWorkspaceState {
  if (!incomingRaw) return normalizeHubWorkspace(current);
  const cur = normalizeHubWorkspace(current);
  const inc = normalizeHubWorkspace(incomingRaw);

  // Merge lookups deduplicated by lowercase query, newest timestamp wins
  const lookupMap = new Map<string, HubLookupEntry>();
  for (const entry of [...cur.recentLookups, ...inc.recentLookups]) {
    const key = entry.query.trim().toLowerCase();
    const existing = lookupMap.get(key);
    if (!existing || entry.timestamp > existing.timestamp) {
      lookupMap.set(key, entry);
    }
  }
  const mergedLookups = Array.from(lookupMap.values())
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, MAX_RECENT_LOOKUPS);

  // Merge capture items by ID, newest updatedAt wins
  const captureMap = new Map<string, HubCaptureItem>();
  for (const item of [...cur.captureItems, ...inc.captureItems]) {
    const existing = captureMap.get(item.id);
    if (!existing || item.updatedAt > existing.updatedAt) {
      captureMap.set(item.id, item);
    }
  }
  const mergedCaptures = Array.from(captureMap.values())
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, MAX_CAPTURE_ITEMS);

  // Scratchpad: prefer non-empty current, fall back to incoming if current is empty
  const scratchpad = cur.scratchpad.trim().length > 0 ? cur.scratchpad : inc.scratchpad;

  return {
    recentLookups: mergedLookups,
    captureItems: mergedCaptures,
    scratchpad,
    flashcardDecks: mergeFlashcardDecks(cur.flashcardDecks, inc.flashcardDecks),
    updatedAt: cur.updatedAt > inc.updatedAt ? cur.updatedAt : inc.updatedAt,
  };
}

/**
 * Curated spotlight pool: authentic everyday hiragana, katakana & short expressions
 * from the verified corpus, paired with natural German glosses so EN / KO / DE all shine.
 */
const SPOTLIGHT_GERMAN_GLOSSES: Record<string, string> = {
  'hw-001': 'Liebe',
  'hw-003': 'Haus',
  'hw-006': 'Herbst',
  'hw-008': 'Bahnhof',
  'hw-011': 'Morgen',
  'hw-014': 'Sushi',
  'hw-015': 'Regenschirm',
  'hw-016': 'Lied',
  'hw-018': 'Mond',
  'hw-021': 'Hund',
  'hw-022': 'Katze',
  'hw-023': 'Sommer',
  'hw-025': 'Blume',
  'hw-028': 'Stern',
  'hw-029': 'Meer',
  'hw-030': 'Regen',
  'hw-033': 'Berg',
  'hw-034': 'Schnee',
  'hw-035': 'Nacht',
  'hw-036': 'Vogel',
  'hw-037': 'Fluss',
  'hw-038': 'Buch',
  'hw-039': 'Himmel',
  'hw-040': 'Wald',
  'hw-041': 'Stimme',
  'hw-043': 'Fisch',
  'hw-044': 'Welt',
  'hw-049': 'Winter',
  'hw-050': 'Frühling',
  'hw-051': 'Zimmer',
  'hw-052': 'Garten',
  'hw-054': 'Wolke',
  'hw-055': 'Brücke',
  'hw-056': 'Stadt',
  'hw-057': 'Weg / Straße',
  'hw-063': 'Name',
  'hw-065': 'Japan',
  'hw-066': 'Schule',
  'hw-067': 'Bank',
  'hw-068': 'gesund / munter',
  'kw-001': 'Eis / Eiscreme',
  'kw-004': 'Kamera',
  'kw-005': 'Kuchen',
  'kw-006': 'Kaffee',
  'kw-010': 'Supermarkt',
  'kw-012': 'Taxi',
  'kw-017': 'Notizbuch',
  'kw-019': 'Hotel',
  'kw-023': 'Speisekarte / Menü',
  'kw-025': 'Ramen',
  'kw-026': 'Restaurant',
  'kw-030': 'Konbini (Minimarkt)',
  'kw-031': 'Brot',
  'kw-033': 'Bier',
  'ex-001': 'Guten Morgen (locker)',
  'ex-003': 'Guten Tag / Hallo',
  'ex-004': 'Guten Abend',
  'ex-005': 'Gute Nacht',
  'ex-009': 'Danke (locker)',
  'ex-012': 'Entschuldigung',
  'ex-015': 'Freut mich, dich kennenzulernen',
  'ex-016': 'Auf gute Zusammenarbeit',
  'ex-031': 'Danke für das Essen (vor dem Essen)',
  'ex-039': 'Willkommen zu Hause',
};

export interface DailySpotlightData {
  word: ExampleWord;
  meaningDe: string;
  morae: string[];
  clickableKana: { kanaId: string; char: string; romaji: string }[];
  index: number;
  total: number;
}

function getSpotlightPool(): ExampleWord[] {
  const curated = Object.keys(SPOTLIGHT_GERMAN_GLOSSES)
    .map((id) => CORPUS_BY_ID[id])
    .filter((w): w is ExampleWord => Boolean(w));
  return curated.length > 0 ? curated : ALL_CORPUS_ITEMS.slice(0, 48);
}

function hashDateKey(dateKey: string): number {
  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export function selectDailySpotlight(dateKey: string, shuffleOffset = 0): DailySpotlightData {
  const pool = getSpotlightPool();
  const baseIdx = hashDateKey(dateKey) % pool.length;
  const normalizedOffset = ((shuffleOffset % pool.length) + pool.length) % pool.length;
  const index = (baseIdx + normalizedOffset) % pool.length;
  const word = pool[index];

  const morae = segmentMorae(word.kana);
  const seenKana = new Set<string>();
  const clickableKana: { kanaId: string; char: string; romaji: string }[] = [];
  for (const id of word.targetKanaIds) {
    if (seenKana.has(id)) continue;
    const unit = KANA_BY_ID[id];
    if (!unit) continue;
    seenKana.add(id);
    clickableKana.push({ kanaId: unit.id, char: unit.char, romaji: unit.romaji });
  }

  const meaningDe = SPOTLIGHT_GERMAN_GLOSSES[word.id] ?? word.meaning.de ?? word.meaning.en;

  return {
    word,
    meaningDe,
    morae,
    clickableKana,
    index,
    total: pool.length,
  };
}
