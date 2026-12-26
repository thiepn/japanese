import * as wanakana from 'wanakana';

/**
 * Unicode NFC normalization & Japanese orthographic helpers (§68).
 * Handles decomposed dakuten/handakuten, full-width ASCII, and whitespace
 * WITHOUT erasing meaningful kana distinctions (dakuten, small kana, vowel/consonant length).
 */
export function normalizeUnicode(input: string): string {
  return input
    .replace(/[｡-ﾟ]+/g, part => part.normalize('NFKC'))
    .normalize('NFC')
    .replace(/\u3000/g, ' ') // ideographic space -> regular space
    .replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripJapanesePunctuation(input: string): string {
  return normalizeUnicode(input).replace(/[。、.,!?！？「」『』（）()・\s]/g, '');
}

export function isHiraganaOnly(input: string): boolean {
  const s = stripJapanesePunctuation(input);
  return s.length > 0 && /^[\u3041-\u3096\u30FC]+$/.test(s);
}

export function isKatakanaOnly(input: string): boolean {
  const s = stripJapanesePunctuation(input);
  return s.length > 0 && /^[\u30A1-\u30FA\u30FC]+$/.test(s);
}

export function hasKanji(input: string): boolean {
  return /[\u4E00-\u9FAF\u3400-\u4DBF]/.test(input);
}

export function toHiraganaStrict(input: string): string {
  const norm = normalizeUnicode(input);
  return wanakana.toHiragana(norm, { passRomaji: false });
}

export function toKatakanaStrict(input: string): string {
  const norm = normalizeUnicode(input);
  return wanakana.toKatakana(norm, { passRomaji: false });
}

export function toRomajiSafe(input: string): string {
  return wanakana.toRomaji(normalizeUnicode(input));
}

/**
 * Converts ASCII romaji input into Hiragana for beginner assistance while preserving existing Japanese characters.
 */
export function romajiInputToKana(input: string, targetScript: 'hiragana' | 'katakana' = 'hiragana'): string {
  const norm = input.normalize('NFC');
  if (/[a-zA-Z]/.test(norm)) {
    return targetScript === 'katakana'
      ? wanakana.toKatakana(norm, { IMEMode: true })
      : wanakana.toHiragana(norm, { IMEMode: true });
  }
  return norm;
}

/**
 * Search-only permissive normalization (collapses katakana -> hiragana and lowercases Latin).
 * MUST NOT be used directly as the sole grading rule (§68).
 */
export function normalizeForSearch(input: string): string {
  const norm = normalizeUnicode(input).toLowerCase();
  if (/^[a-z0-9\s'-]+$/.test(norm)) {
    return norm;
  }
  return wanakana.toHiragana(norm, { passRomaji: true });
}

/**
 * Normalize English or Korean meaning string for deterministic comparison.
 */
export function normalizeMeaning(input: string): string {
  return normalizeUnicode(input)
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/^to\s+/, '')
    .replace(/^(a|an|the)\s+/, '')
    .replace(/[.,!?;:'"~·\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Diagnoses specific Japanese orthographic differences (dakuten, small kana, vowel length, script mismatch)
 * so learners get honest, actionable feedback instead of vague failure messages.
 */
export function diagnoseKanaMismatch(submitted: string, expected: string): string | null {
  const sub = stripJapanesePunctuation(submitted);
  const exp = stripJapanesePunctuation(expected);
  if (!sub || !exp || sub === exp) return null;

  // Script mismatch (hiragana vs katakana when reading matches)
  const subHira = wanakana.toHiragana(sub);
  const expHira = wanakana.toHiragana(exp);
  if (subHira === expHira && sub !== exp) {
    return 'script-mismatch';
  }

  // Small vs full-size kana mismatch
  const smallMap: Record<string, string> = {
    'ぁ': 'あ', 'ぃ': 'い', 'ぅ': 'う', 'ぇ': 'え', 'ぉ': 'お',
    'ゃ': 'や', 'ゅ': 'ゆ', 'ょ': 'よ', 'っ': 'つ',
    'ァ': 'ア', 'ィ': 'イ', 'ゥ': 'ウ', 'ェ': 'エ', 'ォ': 'オ',
    'ャ': 'ヤ', 'ュ': 'ユ', 'ョ': 'ヨ', 'ッ': 'ツ',
  };
  const widen = (s: string) => s.replace(/[ぁぃぅぇぉゃゅょっァィゥェォャュョッ]/g, (c) => smallMap[c] || c);
  if (widen(subHira) === widen(expHira)) {
    return 'small-kana';
  }

  // Long vowel / geminate consonant difference (あ/い/う/え/お/ー/っ)
  const stripLong = (s: string) => s.replace(/[あいうえおーっ]/g, '');
  if (stripLong(subHira) === stripLong(expHira)) {
    return 'vowel-or-consonant-length';
  }

  // Dakuten / handakuten difference (compare NFD base characters)
  const stripVoicing = (s: string) => s.normalize('NFD').replace(/[\u3099\u309A]/g, '');
  if (stripVoicing(subHira) === stripVoicing(expHira)) {
    return 'dakuten-handakuten';
  }

  return null;
}
