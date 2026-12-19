import {
  HIRAGANA_WORDS,
  KATAKANA_WORDS,
  PRONUNCIATION_EXAMPLES,
} from '../data/corpus';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  EXTENDED_KATAKANA,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import type {
  ExampleWord,
  GameId,
  GameRecord,
  KanaIdentity,
  LocalizedText,
} from '../domain/types';
import { createSeededRng, shuffleSeeded } from './exerciseEngine';
import { toLocalDateKey } from './fsrsEngine';
import { segmentMorae } from './mora';

// ---------------------------------------------------------------------------
// 1. SHARED DAILY CHALLENGE & STATS HELPERS
// ---------------------------------------------------------------------------

export function getTodayDateKey(now = new Date()): string {
  return toLocalDateKey(now);
}

/** Deterministic positive integer seed per (gameId, YYYY-MM-DD) for Daily Challenges */
export function getDailyChallengeSeed(gameId: GameId, localDateKey: string): number {
  const key = `thiepn_daily::${gameId}::${localDateKey}`;
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % 2147483647 || 1337;
}

export interface GameHighStats {
  bestScore: number;
  bestCombo: number;
  playsCount: number;
  dailyClearedToday: boolean;
}

export function getGameHighStats(
  games: readonly GameRecord[],
  gameId: GameId,
  todayKey = getTodayDateKey()
): GameHighStats {
  let bestScore = 0;
  let bestCombo = 0;
  let playsCount = 0;
  let dailyClearedToday = false;

  for (const r of games) {
    if (r.gameId !== gameId) continue;
    playsCount += 1;
    if (r.score > bestScore) bestScore = r.score;
    if ((r.maxCombo ?? 0) > bestCombo) bestCombo = r.maxCombo ?? 0;
    if (r.isDailyChallenge && (r.dailyDateKey === todayKey || r.localDate === todayKey) && r.correct > 0) {
      dailyClearedToday = true;
    }
  }

  return { bestScore, bestCombo, playsCount, dailyClearedToday };
}

// ---------------------------------------------------------------------------
// 2. ROMAJI-TO-KANA LIVE CONVERTER (ZERO-IME FRICTION)
// ---------------------------------------------------------------------------

const ROMAJI_TO_HIRA: Record<string, string> = {
  // 3-char yōon & Hepburn/Kunrei variants
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
  dya: 'ぢゃ', dyu: 'ぢゅ', dyo: 'ぢょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  shi: 'し', chi: 'ち', tsu: 'つ',
  xtu: 'っ', ltu: 'っ', xtsu: 'っ', ltsu: 'っ',
  xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
  // 2-char standard & extended
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
  ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', hu: 'ふ', fu: 'ふ', he: 'へ', ho: 'ほ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wi: 'ゐ', we: 'ゑ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
  nn: 'ん', "n'": 'ん',
  // 1-char vowels & chōonpu
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  '-': 'ー',
};

const ROMAJI_EXT_KATA: Record<string, string> = {
  fa: 'ファ', fi: 'フィ', fe: 'フェ', fo: 'フォ', fyu: 'フュ',
  ti: 'ティ', di: 'ディ', tu: 'トゥ', du: 'ドゥ',
  tyu: 'テュ', dyu: 'デュ',
  she: 'シェ', je: 'ジェ', che: 'チェ',
  wi: 'ウィ', we: 'ウェ', wo: 'ウォ',
  va: 'ヴァ', vi: 'ヴィ', vu: 'ヴ', ve: 'ヴェ', vo: 'ヴォ',
  tsa: 'ツァ', tsi: 'ツィ', tse: 'ツェ', tso: 'ツォ',
};

export function hiraganaToKatakana(str: string): string {
  let out = '';
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    if (code >= 0x3041 && code <= 0x3096) {
      out += String.fromCharCode(code + 0x60);
    } else {
      out += ch;
    }
  }
  return out;
}

export function katakanaToHiragana(str: string): string {
  let out = '';
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += ch;
    }
  }
  return out;
}

const DOUBLE_CONSONANTS = new Set([
  'b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'm', 'p', 'r', 's', 't', 'v', 'w', 'z',
]);
const VOWELS = new Set(['a', 'i', 'u', 'e', 'o']);

/**
 * Converts a mixed romaji + kana string into pure target-script kana plus any trailing
 * uncommitted romaji buffer (when `flushTrailingN` is false, trailing 'n' stays pending
 * so typing "na" doesn't prematurely turn into "んa").
 */
export function convertRomajiToKana(
  raw: string,
  targetScript: 'hiragana' | 'katakana',
  flushTrailingN = false
): { kana: string; pending: string } {
  const input = raw.trim().toLowerCase();
  let kana = '';
  let i = 0;

  const emit = (hiraOrKata: string, alreadyKata = false) => {
    if (alreadyKata) {
      kana += targetScript === 'katakana' ? hiraOrKata : katakanaToHiragana(hiraOrKata);
    } else {
      kana += targetScript === 'katakana' ? hiraganaToKatakana(hiraOrKata) : hiraOrKata;
    }
  };

  while (i < input.length) {
    const ch = input[i];

    // Preserve Japanese kana & chōonpu directly (normalized to targetScript)
    const code = ch.charCodeAt(0);
    if ((code >= 0x3041 && code <= 0x3096) || (code >= 0x30a1 && code <= 0x30fa) || ch === 'ー') {
      if (ch === 'ー') {
        kana += 'ー';
      } else {
        kana += targetScript === 'katakana' ? hiraganaToKatakana(ch) : katakanaToHiragana(ch);
      }
      i += 1;
      continue;
    }

    // Ignore spaces / punctuation other than hyphen and apostrophe
    if (!/[a-z'-]/.test(ch)) {
      i += 1;
      continue;
    }

    // Handle double consonant sokuon (e.g. "tt" -> っ + t, "tch" -> っ + ch)
    if (
      i + 1 < input.length &&
      ((ch === input[i + 1] && DOUBLE_CONSONANTS.has(ch)) ||
        (ch === 't' && input.slice(i + 1, i + 3) === 'ch'))
    ) {
      emit('っ');
      i += 1;
      continue;
    }

    // Try 4, 3, 2, 1-char lookups (check extended katakana first when targetScript === 'katakana')
    let matched = false;
    for (const len of [4, 3, 2, 1]) {
      if (i + len > input.length) continue;
      const slice = input.slice(i, i + len);
      if (targetScript === 'katakana' && ROMAJI_EXT_KATA[slice]) {
        emit(ROMAJI_EXT_KATA[slice], true);
        i += len;
        matched = true;
        break;
      }
      if (ROMAJI_TO_HIRA[slice]) {
        emit(ROMAJI_TO_HIRA[slice], false);
        i += len;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Handle standalone 'n' before a non-vowel/non-y consonant (e.g. "kantan" -> かんたん)
    if (ch === 'n') {
      const next = input[i + 1];
      if (!next) {
        if (flushTrailingN) {
          emit('ん');
          i += 1;
          continue;
        }
        return { kana, pending: input.slice(i) };
      }
      if (!VOWELS.has(next) && next !== 'y' && next !== 'n' && next !== "'") {
        emit('ん');
        i += 1;
        continue;
      }
    }

    // Keep incomplete valid prefix as pending buffer (if at end of string)
    const rest = input.slice(i);
    if (rest.length <= 3) {
      return { kana, pending: rest };
    }
    // Skip unrecognized character
    i += 1;
  }

  return { kana, pending: '' };
}

// ---------------------------------------------------------------------------
// 3. GAME 1: KANA RAIN (FALLING KANA TYPING ARCADE)
// ---------------------------------------------------------------------------

export interface KanaRainTiers {
  basic: boolean;
  dakuten: boolean;
  yoon: boolean;
  extended: boolean;
}

export interface KanaRainConfig {
  script: 'hiragana' | 'katakana' | 'both';
  tiers: KanaRainTiers;
  difficulty: 'relaxed' | 'standard' | 'challenge';
  daily: boolean;
}

export function buildKanaRainPool(config: KanaRainConfig): KanaIdentity[] {
  const pool: KanaIdentity[] = [];
  const includeHira = config.script === 'hiragana' || config.script === 'both';
  const includeKata = config.script === 'katakana' || config.script === 'both';

  if (config.tiers.basic) {
    if (includeHira) pool.push(...BASIC_HIRAGANA);
    if (includeKata) pool.push(...BASIC_KATAKANA);
  }
  if (config.tiers.dakuten) {
    if (includeHira) pool.push(...MODIFIED_HIRAGANA);
    if (includeKata) pool.push(...MODIFIED_KATAKANA);
  }
  if (config.tiers.yoon) {
    if (includeHira) pool.push(...YOON_HIRAGANA);
    if (includeKata) pool.push(...YOON_KATAKANA);
  }
  if (config.tiers.extended && includeKata) {
    pool.push(...EXTENDED_KATAKANA);
  }

  // Always guarantee a non-empty fallback pool
  if (pool.length === 0) {
    return includeHira ? [...BASIC_HIRAGANA] : [...BASIC_KATAKANA];
  }
  return pool;
}

export function getKanaRainAcceptedRomaji(unit: KanaIdentity): string[] {
  const set = new Set<string>();
  set.add(unit.romaji.toLowerCase());
  for (const a of unit.aliases) {
    const clean = a.trim().toLowerCase();
    if (clean) set.add(clean);
  }
  // Allow natural 'o' or 'wo' for を/ヲ and 'n' or 'nn' for ん/ン
  if (unit.romaji === 'wo') set.add('o');
  if (unit.romaji === 'n') set.add('nn');
  return Array.from(set);
}

export function matchKanaRainInput(
  unit: KanaIdentity,
  rawInput: string
): 'exact' | 'prefix' | 'none' {
  const clean = rawInput.trim().toLowerCase();
  if (!clean) return 'none';
  if (clean === unit.char) return 'exact';

  const accepted = getKanaRainAcceptedRomaji(unit);
  if (accepted.includes(clean)) return 'exact';
  if (accepted.some((a) => a.startsWith(clean))) return 'prefix';
  return 'none';
}

export function getKanaRainWaveParams(
  wave: number,
  difficulty: 'relaxed' | 'standard' | 'challenge'
): { speedPctPerSec: number; spawnIntervalMs: number; maxConcurrent: number } {
  const w = Math.max(1, wave);
  if (difficulty === 'relaxed') {
    return {
      speedPctPerSec: Math.min(11, 5.8 + (w - 1) * 0.45),
      spawnIntervalMs: Math.max(1650, 2500 - (w - 1) * 75),
      maxConcurrent: 5,
    };
  }
  if (difficulty === 'challenge') {
    return {
      speedPctPerSec: Math.min(24, 11.5 + (w - 1) * 1.35),
      spawnIntervalMs: Math.max(820, 1650 - (w - 1) * 110),
      maxConcurrent: 8,
    };
  }
  return {
    speedPctPerSec: Math.min(18, 8.2 + (w - 1) * 0.95),
    spawnIntervalMs: Math.max(1080, 2050 - (w - 1) * 95),
    maxConcurrent: 6,
  };
}

export function scoreKanaRainHit(
  nextCombo: number,
  difficulty: 'relaxed' | 'standard' | 'challenge'
): number {
  const base = difficulty === 'challenge' ? 15 : difficulty === 'standard' ? 10 : 8;
  const multiplier = Math.min(4, 1 + Math.floor(Math.max(0, nextCombo - 1) / 5) * 0.5);
  return Math.round(base * multiplier);
}

// ---------------------------------------------------------------------------
// 4. GAME 2: SHIRITORI WORD CHAIN (しりとり)
// ---------------------------------------------------------------------------

export type ShiritoriScript = 'hiragana' | 'katakana' | 'both';

export interface ShiritoriWord {
  id: string;
  kana: string;
  romaji: string;
  meaning: LocalizedText;
  script: 'hiragana' | 'katakana';
  morae: string[];
  startMora: string;
  endMora: string;
  /** Hiragana-normalized keys so cross-script mode links cleanly on sound */
  startKey: string;
  endKey: string;
  endsWithN: boolean;
}

/**
 * Extracts authentic Shiritori start & end morae:
 * - Walks backward past trailing chōonpu (ー) so コーヒー links on ヒ (ひ)
 * - Flags words ending in ん / ン as classic Shiritori fouls
 */
export function extractShiritoriLinkMora(morae: string[]): {
  startMora: string;
  endMora: string;
  startKey: string;
  endKey: string;
  endsWithN: boolean;
} {
  const startMora = morae[0] ?? '';
  let endIdx = morae.length - 1;
  while (endIdx > 0 && morae[endIdx] === 'ー') {
    endIdx -= 1;
  }
  const endMora = morae[endIdx] ?? startMora;
  const startKey = katakanaToHiragana(startMora);
  const endKey = katakanaToHiragana(endMora);
  const endsWithN = endKey === 'ん';
  return { startMora, endMora, startKey, endKey, endsWithN };
}

const SMALL_YOON_FALLBACK: Record<string, string> = {
  ゃ: 'や',
  ゅ: 'ゆ',
  ょ: 'よ',
  ぁ: 'あ',
  ぃ: 'い',
  ぅ: 'う',
  ぇ: 'え',
  ぉ: 'お',
};

const PURE_HIRA_RE = /^[\u3041-\u3096ー]+$/;
const PURE_KATA_RE = /^[\u30A1-\u30FAー]+$/;

let cachedShiritoriAll: ShiritoriWord[] | null = null;

function getAllShiritoriWords(): ShiritoriWord[] {
  if (cachedShiritoriAll) return cachedShiritoriAll;

  const rawPool: ExampleWord[] = [
    ...HIRAGANA_WORDS,
    ...KATAKANA_WORDS,
    ...PRONUNCIATION_EXAMPLES,
  ];
  const seenKana = new Set<string>();
  const out: ShiritoriWord[] = [];

  for (const w of rawPool) {
    const cleanKana = w.kana.trim();
    if (!cleanKana || seenKana.has(cleanKana)) continue;
    const isHira = PURE_HIRA_RE.test(cleanKana);
    const isKata = PURE_KATA_RE.test(cleanKana);
    if (!isHira && !isKata) continue;

    const morae = segmentMorae(cleanKana);
    if (morae.length < 2) continue;

    const link = extractShiritoriLinkMora(morae);
    seenKana.add(cleanKana);
    out.push({
      id: w.id,
      kana: cleanKana,
      romaji: w.romaji,
      meaning: w.meaning,
      script: isHira ? 'hiragana' : 'katakana',
      morae,
      ...link,
    });
  }

  cachedShiritoriAll = out;
  return out;
}

export function getShiritoriDictionary(script: ShiritoriScript): ShiritoriWord[] {
  const all = getAllShiritoriWords();
  if (script === 'both') return all;
  return all.filter((w) => w.script === script);
}

/** Returns acceptable next starting keys (exact endKey, plus base glide vowel if endKey is a compound yōon) */
export function getAcceptedShiritoriStartKeys(endKey: string): string[] {
  const keys = [endKey];
  if (endKey.length >= 2) {
    const tail = endKey[endKey.length - 1];
    if (SMALL_YOON_FALLBACK[tail]) {
      keys.push(SMALL_YOON_FALLBACK[tail]);
    }
  }
  return keys;
}

export function findValidShiritoriContinuations(
  dict: readonly ShiritoriWord[],
  requiredEndKey: string,
  usedIds: ReadonlySet<string>
): ShiritoriWord[] {
  const accepted = new Set(getAcceptedShiritoriStartKeys(requiredEndKey));
  const exact = dict.filter(
    (w) => !usedIds.has(w.id) && !w.endsWithN && w.startKey === requiredEndKey
  );
  if (exact.length > 0) return exact;
  return dict.filter((w) => !usedIds.has(w.id) && !w.endsWithN && accepted.has(w.startKey));
}

export function pickShiritoriStarter(
  dict: readonly ShiritoriWord[],
  seed: number
): ShiritoriWord {
  const rng = createSeededRng(seed);
  const emptyUsed = new Set<string>();
  const strongStarters = dict.filter((w) => {
    if (w.endsWithN) return false;
    const nexts = findValidShiritoriContinuations(dict, w.endKey, new Set([w.id]));
    return nexts.length >= 3;
  });
  const candidates = strongStarters.length > 0 ? strongStarters : dict.filter((w) => !w.endsWithN);
  const shuffled = shuffleSeeded(candidates, rng);
  return shuffled[0] ?? dict[0] ?? {
    id: 'fallback:sakura',
    kana: 'さくら',
    romaji: 'sakura',
    meaning: { en: 'cherry blossom', ko: '벚꽃', de: 'Kirschblüte' },
    script: 'hiragana',
    morae: ['さ', 'く', 'ら'],
    startMora: 'さ',
    endMora: 'ら',
    startKey: 'さ',
    endKey: 'ら',
    endsWithN: false,
  };
}

export function pickShiritoriPartnerMove(
  dict: readonly ShiritoriWord[],
  requiredEndKey: string,
  usedIds: ReadonlySet<string>,
  rng: () => number
): ShiritoriWord | null {
  const valid = findValidShiritoriContinuations(dict, requiredEndKey, usedIds);
  if (valid.length === 0) return null;

  // Prefer words that leave >= 2 valid continuations for the player so chains stay rewarding
  const generous = valid.filter((w) => {
    const nextUsed = new Set(usedIds);
    nextUsed.add(w.id);
    return findValidShiritoriContinuations(dict, w.endKey, nextUsed).length >= 2;
  });
  const pool = generous.length > 0 ? generous : valid;
  return shuffleSeeded(pool, rng)[0] ?? valid[0];
}

export function buildShiritoriChoices(
  dict: readonly ShiritoriWord[],
  requiredEndKey: string,
  usedIds: ReadonlySet<string>,
  rng: () => number
): ShiritoriWord[] {
  const valid = findValidShiritoriContinuations(dict, requiredEndKey, usedIds);
  if (valid.length === 0) return [];

  // Pick 1 primary valid continuation that keeps the chain alive
  const sortedValid = shuffleSeeded(valid, rng).sort((a, b) => {
    const aNext = findValidShiritoriContinuations(dict, a.endKey, new Set([...usedIds, a.id])).length;
    const bNext = findValidShiritoriContinuations(dict, b.endKey, new Set([...usedIds, b.id])).length;
    return bNext - aNext;
  });

  const chosen: ShiritoriWord[] = [sortedValid[0]];
  const chosenIds = new Set<string>([sortedValid[0].id]);

  // Add 1 classic ん-ending trap starting with the right mora if available!
  const nTraps = shuffleSeeded(
    dict.filter(
      (w) =>
        !usedIds.has(w.id) &&
        !chosenIds.has(w.id) &&
        w.endsWithN &&
        w.startKey === requiredEndKey
    ),
    rng
  );
  if (nTraps.length > 0) {
    chosen.push(nTraps[0]);
    chosenIds.add(nTraps[0].id);
  }

  // Fill remaining slots up to 4 with wrong-starting-mora decoys
  const wrongStart = shuffleSeeded(
    dict.filter(
      (w) =>
        !usedIds.has(w.id) &&
        !chosenIds.has(w.id) &&
        w.startKey !== requiredEndKey &&
        !getAcceptedShiritoriStartKeys(requiredEndKey).includes(w.startKey)
    ),
    rng
  );
  for (const d of wrongStart) {
    if (chosen.length >= 4) break;
    chosen.push(d);
    chosenIds.add(d.id);
  }

  return shuffleSeeded(chosen, rng);
}

export type ShiritoriValidationResult =
  | { ok: true; word: ShiritoriWord }
  | {
      ok: false;
      reason: 'empty' | 'ends_with_n' | 'already_used' | 'wrong_start' | 'not_in_dictionary';
      word?: ShiritoriWord;
    };

export function validateShiritoriPlayerInput(
  rawInput: string,
  dict: readonly ShiritoriWord[],
  requiredEndKey: string,
  usedIds: ReadonlySet<string>,
  preferredScript: ShiritoriScript
): ShiritoriValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) return { ok: false, reason: 'empty' };

  const targetScript = preferredScript === 'katakana' ? 'katakana' : 'hiragana';
  const converted = convertRomajiToKana(trimmed, targetScript, true);
  const candidateKana = converted.kana;
  const candidateNorm = katakanaToHiragana(candidateKana);

  // Look up by exact kana or normalized reading in dictionary
  const found =
    dict.find((w) => w.kana === trimmed || w.kana === candidateKana) ??
    dict.find((w) => katakanaToHiragana(w.kana) === candidateNorm);

  if (!found) {
    // Even if not in corpus, catch obvious ん foul or wrong start so feedback feels smart
    const morae = segmentMorae(candidateKana);
    if (morae.length >= 2) {
      const link = extractShiritoriLinkMora(morae);
      if (link.endsWithN) return { ok: false, reason: 'ends_with_n' };
      const acceptedStarts = getAcceptedShiritoriStartKeys(requiredEndKey);
      if (!acceptedStarts.includes(link.startKey)) {
        return { ok: false, reason: 'wrong_start' };
      }
    }
    return { ok: false, reason: 'not_in_dictionary' };
  }

  if (usedIds.has(found.id)) {
    return { ok: false, reason: 'already_used', word: found };
  }
  const acceptedStarts = getAcceptedShiritoriStartKeys(requiredEndKey);
  if (!acceptedStarts.includes(found.startKey)) {
    return { ok: false, reason: 'wrong_start', word: found };
  }
  if (found.endsWithN) {
    return { ok: false, reason: 'ends_with_n', word: found };
  }
  return { ok: true, word: found };
}

// ---------------------------------------------------------------------------
// 5. GAME 3: KANA WORDLE (MORA WORD DEDUCTION)
// ---------------------------------------------------------------------------

export type WordleScript = 'hiragana' | 'katakana';
export type WordleLength = 3 | 4;
export type WordleTileStatus = 'exact' | 'present' | 'absent';

export interface WordleWord {
  id: string;
  kana: string;
  romaji: string;
  meaning: LocalizedText;
  morae: string[];
  script: WordleScript;
}

const wordlePoolCache = new Map<string, WordleWord[]>();

export function getWordleWordPool(script: WordleScript, moraLength: WordleLength): WordleWord[] {
  const key = `${script}:${moraLength}`;
  const cached = wordlePoolCache.get(key);
  if (cached) return cached;

  const source =
    script === 'hiragana'
      ? [...HIRAGANA_WORDS, ...PRONUNCIATION_EXAMPLES]
      : [...KATAKANA_WORDS, ...PRONUNCIATION_EXAMPLES];
  const re = script === 'hiragana' ? PURE_HIRA_RE : PURE_KATA_RE;
  const seen = new Set<string>();
  const out: WordleWord[] = [];

  for (const w of source) {
    const clean = w.kana.trim();
    if (!re.test(clean) || seen.has(clean)) continue;
    const morae = segmentMorae(clean);
    if (morae.length !== moraLength) continue;
    seen.add(clean);
    out.push({
      id: w.id,
      kana: clean,
      romaji: w.romaji,
      meaning: w.meaning,
      morae,
      script,
    });
  }

  wordlePoolCache.set(key, out);
  return out;
}

export function pickWordleTarget(
  script: WordleScript,
  moraLength: WordleLength,
  seed: number
): WordleWord {
  const pool = getWordleWordPool(script, moraLength);
  const rng = createSeededRng(seed);
  const idx = Math.floor(rng() * pool.length) % pool.length;
  return pool[idx];
}

/**
 * Exact two-pass Wordle frequency evaluator over Japanese morae.
 * Pass 1 awards 'exact' matches and decrements available target counts.
 * Pass 2 awards 'present' only while remaining target count > 0.
 */
export function evaluateWordleGuess(
  guessMorae: readonly string[],
  targetMorae: readonly string[]
): WordleTileStatus[] {
  const len = targetMorae.length;
  const statuses: WordleTileStatus[] = Array(len).fill('absent');
  const remaining = new Map<string, number>();

  for (let i = 0; i < len; i++) {
    if (guessMorae[i] === targetMorae[i]) {
      statuses[i] = 'exact';
    } else {
      const t = targetMorae[i];
      remaining.set(t, (remaining.get(t) ?? 0) + 1);
    }
  }

  for (let i = 0; i < len; i++) {
    if (statuses[i] === 'exact') continue;
    const g = guessMorae[i];
    const count = remaining.get(g) ?? 0;
    if (count > 0) {
      statuses[i] = 'present';
      remaining.set(g, count - 1);
    }
  }

  return statuses;
}

const STATUS_RANK: Record<WordleTileStatus, number> = {
  absent: 1,
  present: 2,
  exact: 3,
};

export function mergeWordleKeyboardStates(
  prev: Record<string, WordleTileStatus>,
  guessMorae: readonly string[],
  statuses: readonly WordleTileStatus[]
): Record<string, WordleTileStatus> {
  const next = { ...prev };
  for (let i = 0; i < guessMorae.length; i++) {
    const mora = guessMorae[i];
    const st = statuses[i];
    const existing = next[mora];
    if (!existing || STATUS_RANK[st] > STATUS_RANK[existing]) {
      next[mora] = st;
    }
  }
  return next;
}

export function buildWordleShareText(
  rows: readonly WordleTileStatus[][],
  label: string,
  won: boolean,
  maxAttempts: number | null
): string {
  const scorePart = won
    ? `${rows.length}/${maxAttempts ?? '∞'}`
    : `X/${maxAttempts ?? '∞'}`;
  const grid = rows
    .map((r) => r.map((s) => (s === 'exact' ? '🟩' : s === 'present' ? '🟨' : '⬜')).join(''))
    .join('\n');
  return `${label} ${scorePart}\n${grid}`;
}
