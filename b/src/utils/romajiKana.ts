import { RomajiInputMode } from '../types/curriculum';

/**
 * Pure, deterministic Hepburn + Kunrei + Wapuro Romaji-to-Kana converter.
 * Supports Hiragana & Katakana output, yoon digraphs, sokuon (っ/ッ),
 * syllabic n (ん/ン), small kana (x/l prefixes), and Japanese punctuation,
 * while preserving exact caret positions and never interfering with native OS IMEs.
 */

const HIRAGANA_TABLE: Readonly<Record<string, string>> = {
  // 4-char sequences
  xtsu: 'っ',
  ltsu: 'っ',
  shyi: 'しぃ',
  chyi: 'ちぃ',

  // 3-char sequences
  kya: 'きゃ',
  kyi: 'きぃ',
  kyu: 'きゅ',
  kye: 'きぇ',
  kyo: 'きょ',
  kwa: 'くぁ',
  gya: 'ぎゃ',
  gyi: 'ぎぃ',
  gyu: 'ぎゅ',
  gye: 'ぎぇ',
  gyo: 'ぎょ',
  gwa: 'ぐぁ',
  sha: 'しゃ',
  shi: 'し',
  shu: 'しゅ',
  she: 'しぇ',
  sho: 'しょ',
  sya: 'しゃ',
  syi: 'しぃ',
  syu: 'しゅ',
  sye: 'しぇ',
  syo: 'しょ',
  swa: 'すぁ',
  swi: 'すぃ',
  swu: 'すぅ',
  swe: 'すぇ',
  swo: 'すぉ',
  zya: 'じゃ',
  zyi: 'じぃ',
  zyu: 'じゅ',
  zye: 'じぇ',
  zyo: 'じょ',
  jya: 'じゃ',
  jyi: 'じぃ',
  jyu: 'じゅ',
  jye: 'じぇ',
  jyo: 'じょ',
  cha: 'ちゃ',
  chi: 'ち',
  chu: 'ちゅ',
  che: 'ちぇ',
  cho: 'ちょ',
  tya: 'ちゃ',
  tyi: 'ちぃ',
  tyu: 'ちゅ',
  tye: 'ちぇ',
  tyo: 'ちょ',
  cya: 'ちゃ',
  cyi: 'ちぃ',
  cyu: 'ちゅ',
  cye: 'ちぇ',
  cyo: 'ちょ',
  tsu: 'つ',
  tsa: 'つぁ',
  tsi: 'つぃ',
  tse: 'つぇ',
  tso: 'つぉ',
  tha: 'てゃ',
  thi: 'てぃ',
  thu: 'てゅ',
  the: 'てぇ',
  tho: 'てょ',
  twa: 'とぁ',
  twi: 'とぃ',
  twu: 'とぅ',
  twe: 'とぇ',
  two: 'とぉ',
  dya: 'ぢゃ',
  dyi: 'ぢぃ',
  dyu: 'ぢゅ',
  dye: 'ぢぇ',
  dyo: 'ぢょ',
  dha: 'でゃ',
  dhi: 'でぃ',
  dhu: 'でゅ',
  dhe: 'でぇ',
  dho: 'でょ',
  dwa: 'どぁ',
  dwi: 'どぃ',
  dwu: 'どぅ',
  dwe: 'どぇ',
  dwo: 'どぉ',
  nya: 'にゃ',
  nyi: 'にぃ',
  nyu: 'にゅ',
  nye: 'にぇ',
  nyo: 'にょ',
  hya: 'ひゃ',
  hyi: 'ひぃ',
  hyu: 'ひゅ',
  hye: 'ひぇ',
  hyo: 'ひょ',
  fya: 'ふゃ',
  fyi: 'ふぃ',
  fyu: 'ふゅ',
  fye: 'ふぇ',
  fyo: 'ふょ',
  bya: 'びゃ',
  byi: 'びぃ',
  byu: 'びゅ',
  bye: 'びぇ',
  byo: 'びょ',
  pya: 'ぴゃ',
  pyi: 'ぴぃ',
  pyu: 'ぴゅ',
  pye: 'ぴぇ',
  pyo: 'ぴょ',
  mya: 'みゃ',
  myi: 'みぃ',
  myu: 'みゅ',
  mye: 'みぇ',
  myo: 'みょ',
  rya: 'りゃ',
  ryi: 'りぃ',
  ryu: 'りゅ',
  rye: 'りぇ',
  ryo: 'りょ',
  vya: 'ゔゃ',
  vyu: 'ゔゅ',
  vyo: 'ゔょ',
  wha: 'うぁ',
  whi: 'うぃ',
  whu: 'う',
  whe: 'うぇ',
  who: 'うぉ',
  xya: 'ゃ',
  xyu: 'ゅ',
  xyo: 'ょ',
  lya: 'ゃ',
  lyu: 'ゅ',
  lyo: 'ょ',
  xtu: 'っ',
  ltu: 'っ',
  xwa: 'ゎ',
  lwa: 'ゎ',
  xka: 'ヵ',
  lka: 'ヵ',
  xke: 'ヶ',
  lke: 'ヶ',

  // 2-char sequences
  ka: 'か',
  ki: 'き',
  ku: 'く',
  ke: 'け',
  ko: 'こ',
  ga: 'が',
  gi: 'ぎ',
  gu: 'ぐ',
  ge: 'げ',
  go: 'ご',
  sa: 'さ',
  si: 'し',
  su: 'す',
  se: 'せ',
  so: 'そ',
  za: 'ざ',
  zi: 'じ',
  zu: 'ず',
  ze: 'ぜ',
  zo: 'ぞ',
  ja: 'じゃ',
  ji: 'じ',
  ju: 'じゅ',
  je: 'じぇ',
  jo: 'じょ',
  ta: 'た',
  ti: 'ち',
  tu: 'つ',
  te: 'て',
  to: 'と',
  da: 'だ',
  di: 'ぢ',
  du: 'づ',
  de: 'で',
  do: 'ど',
  na: 'な',
  ni: 'に',
  nu: 'ぬ',
  ne: 'ね',
  no: 'の',
  ha: 'は',
  hi: 'ひ',
  hu: 'ふ',
  fu: 'ふ',
  he: 'へ',
  ho: 'ほ',
  fa: 'ふぁ',
  fi: 'ふぃ',
  fe: 'ふぇ',
  fo: 'ふぉ',
  ba: 'ば',
  bi: 'び',
  bu: 'ぶ',
  be: 'べ',
  bo: 'ぼ',
  pa: 'ぱ',
  pi: 'ぴ',
  pu: 'ぷ',
  pe: 'ぺ',
  po: 'ぽ',
  ma: 'ま',
  mi: 'み',
  mu: 'む',
  me: 'め',
  mo: 'も',
  ya: 'や',
  yi: 'い',
  yu: 'ゆ',
  ye: 'いぇ',
  yo: 'よ',
  ra: 'ら',
  ri: 'り',
  ru: 'る',
  re: 'れ',
  ro: 'ろ',
  wa: 'わ',
  wi: 'うぃ',
  wu: 'う',
  we: 'うぇ',
  wo: 'を',
  va: 'ゔぁ',
  vi: 'ゔぃ',
  vu: 'ゔ',
  ve: 'ゔぇ',
  vo: 'ゔぉ',
  xa: 'ぁ',
  xi: 'ぃ',
  xu: 'ぅ',
  xe: 'ぇ',
  xo: 'ぉ',
  la: 'ぁ',
  li: 'ぃ',
  lu: 'ぅ',
  le: 'ぇ',
  lo: 'ぉ',
  "n'": 'ん',

  // 1-char vowels & punctuation
  a: 'あ',
  i: 'い',
  u: 'う',
  e: 'え',
  o: 'お',
  '-': 'ー',
  '.': '。',
  ',': '、',
  '?': '？',
  '!': '！',
  '[': '「',
  ']': '」',
};

const MAX_KEY_LENGTH = 4;

// Precompute all valid strict prefixes of keys in HIRAGANA_TABLE (e.g. 'k', 'sh', 'ky', 'ts', 'xt')
const VALID_PREFIXES: ReadonlySet<string> = (() => {
  const set = new Set<string>();
  for (const key of Object.keys(HIRAGANA_TABLE)) {
    for (let len = 1; len < key.length; len++) {
      set.add(key.slice(0, len));
    }
  }
  return set;
})();

const SOKUON_CONSONANTS = new Set([
  'b',
  'c',
  'd',
  'f',
  'g',
  'h',
  'j',
  'k',
  'm',
  'p',
  'q',
  'r',
  's',
  't',
  'v',
  'w',
  'y',
  'z',
]);

const VOWELS_AND_Y_N = new Set(['a', 'i', 'u', 'e', 'o', 'y', 'n', "'"]);
const VOWELS_AND_Y = new Set(['a', 'i', 'u', 'e', 'o', 'y']);

/**
 * Converts Hiragana characters in a string to Katakana (leaving punctuation & other chars intact).
 */
export function hiraganaToKatakana(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 0x3041 && code <= 0x3096) {
      out += String.fromCharCode(code + 0x60);
    } else {
      out += text[i];
    }
  }
  return out;
}

function applyScript(hiragana: string, mode: 'hiragana' | 'katakana'): string {
  return mode === 'katakana' ? hiraganaToKatakana(hiragana) : hiragana;
}

function isAsciiLetter(ch: string): boolean {
  const c = ch.charCodeAt(0);
  return (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
}

/**
 * Converts a Romaji string (typically the prefix before the caret) into Hiragana or Katakana.
 * Incomplete trailing romaji (such as `k`, `sh`, `ky`, `n`, `nn`) is preserved at the end unless
 * `flushTrailingN` is true (which turns trailing `n` or `nn` into `ん` / `ン`).
 */
export function convertRomajiSegment(
  input: string,
  mode: RomajiInputMode,
  options?: { flushTrailingN?: boolean }
): string {
  if (mode === 'off' || input.length === 0) {
    return input;
  }

  const flushTrailingN = Boolean(options?.flushTrailingN);
  let out = '';
  let i = 0;
  const len = input.length;

  while (i < len) {
    const remaining = len - i;
    const rawChar = input[i];
    const lowerChar = rawChar.toLowerCase();

    // 1. Check longest exact match first (up to MAX_KEY_LENGTH)
    let matched = false;
    const maxTry = Math.min(MAX_KEY_LENGTH, remaining);
    for (let l = maxTry; l >= 1; l--) {
      const sliceLower = input.slice(i, i + l).toLowerCase();
      const mapped = HIRAGANA_TABLE[sliceLower];
      if (mapped !== undefined) {
        out += applyScript(mapped, mode);
        i += l;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // 2. Special Hepburn sokuon: `tch` -> っ + `ch` (e.g. matcha -> まっちゃ)
    if (
      remaining >= 3 &&
      input.slice(i, i + 3).toLowerCase() === 'tch'
    ) {
      out += applyScript('っ', mode);
      i += 1;
      continue;
    }

    // 3. Double-consonant sokuon (kk, tt, pp, ss, etc., excluding nn and vowels)
    if (
      remaining >= 2 &&
      SOKUON_CONSONANTS.has(lowerChar) &&
      input[i + 1].toLowerCase() === lowerChar
    ) {
      out += applyScript('っ', mode);
      i += 1;
      continue;
    }

    // 4. Smart Syllabic `n` / `nn` handling:
    //    Supports BOTH 2-n Hepburn typing (`konnichiwa` -> こんにちは, `minna` -> みんな)
    //    AND Japanese IME `nn`/`nnn` habits (`konnnichiwa` -> こんにちは, `honn`+Enter -> ほん).
    if (lowerChar === 'n') {
      if (remaining === 1) {
        out += flushTrailingN ? applyScript('ん', mode) : rawChar;
        i += 1;
        continue;
      }
      const nextLower = input[i + 1].toLowerCase();
      if (nextLower === 'n') {
        // `nn` at end of input: flush to single ん on commit; keep pending while typing
        // so typing `a`/`i`/`u`/`e`/`o`/`y` next resolves cleanly to んな/んに/etc.
        if (remaining === 2) {
          out += flushTrailingN ? applyScript('ん', mode) : input.slice(i, i + 2);
          i += 2;
          continue;
        }
        const thirdLower = input[i + 2].toLowerCase();
        if (VOWELS_AND_Y.has(thirdLower)) {
          // `nn` + vowel/y (e.g. `konna`, `konnichiwa`) -> emit ん, keep 2nd `n` for `na`/`ni`/`ny`
          out += applyScript('ん', mode);
          i += 1;
          continue;
        }
        // `nn` + 3rd `n` (e.g. `konnnichiwa`), consonant, space, or punctuation -> consume `nn` as ん
        out += applyScript('ん', mode);
        i += 2;
        continue;
      }
      if (!VOWELS_AND_Y_N.has(nextLower)) {
        // `n` followed by another consonant (e.g. kantan, senpai) or space/punctuation -> ん/ン
        out += applyScript('ん', mode);
        i += 1;
        continue;
      }
      // `n` + `y` at end of input (e.g. `ny` pending `nya/nyu/nyo`) -> keep pending
      if (nextLower === 'y' && remaining === 2) {
        out += input.slice(i);
        break;
      }
    }

    // 5. If the remaining tail is a valid incomplete prefix of a kana sequence (e.g. `k`, `sh`, `ky`, `ts`, `xt`),
    // keep it untouched so the user can finish typing the syllable cleanly.
    if (remaining <= MAX_KEY_LENGTH - 1) {
      const tailLower = input.slice(i).toLowerCase();
      if (VALID_PREFIXES.has(tailLower)) {
        out += input.slice(i);
        break;
      }
    }

    // 6. If current char is a partial ASCII sequence that didn't match (e.g. invalid consonant cluster `kr`),
    // pass through the single character and continue converting the rest.
    if (isAsciiLetter(rawChar)) {
      out += rawChar;
      i += 1;
      continue;
    }

    // 7. Non-ASCII / digits / spaces / already-kana characters pass through verbatim.
    out += rawChar;
    i += 1;
  }

  return out;
}

export interface RomajiCaretResult {
  value: string;
  caret: number;
  changed: boolean;
}

/**
 * Caret-preserving Romaji-to-Kana conversion for controlled `<input>` and `<textarea>` elements.
 * Converts only the prefix up to `caret` so mid-string edits never jump the cursor or corrupt the suffix.
 */
export function convertRomajiInputAtCaret(
  value: string,
  caret: number,
  mode: RomajiInputMode,
  options?: { flushTrailingN?: boolean }
): RomajiCaretResult {
  if (mode === 'off') {
    return { value, caret, changed: false };
  }
  const safeCaret = Math.max(0, Math.min(value.length, Number.isFinite(caret) ? caret : value.length));
  const prefix = value.slice(0, safeCaret);
  const suffix = value.slice(safeCaret);
  const convertedPrefix = convertRomajiSegment(prefix, mode, options);
  const nextValue = convertedPrefix + suffix;
  const nextCaret = convertedPrefix.length;
  return {
    value: nextValue,
    caret: nextCaret,
    changed: nextValue !== value || nextCaret !== safeCaret,
  };
}

/**
 * Flushes any trailing standalone `n` (e.g., `hon` -> `ほん`) when submitting or leaving an input.
 */
export function flushRomajiOnCommit(value: string, mode: RomajiInputMode): string {
  if (mode === 'off' || value.length === 0) return value;
  return convertRomajiSegment(value, mode, { flushTrailingN: true });
}
