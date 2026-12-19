import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertRomajiInputAtCaret,
  convertRomajiSegment,
  flushRomajiOnCommit,
  hiraganaToKatakana,
} from './romajiKana';
import { getKanaReadingFromSegments } from './clipboard';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';
import { validateUiDictionaries } from './i18n';

test('Romaji → Hiragana: vowels, gojuon, digraphs, and Kunrei variants', () => {
  assert.equal(convertRomajiSegment('aiueo', 'hiragana'), 'あいうえお');
  assert.equal(convertRomajiSegment('arigatou', 'hiragana'), 'ありがとう');
  assert.equal(convertRomajiSegment('shashin', 'hiragana', { flushTrailingN: true }), 'しゃしん');
  assert.equal(convertRomajiSegment('chotto', 'hiragana'), 'ちょっと');
  assert.equal(convertRomajiSegment('kyou', 'hiragana'), 'きょう');
  assert.equal(convertRomajiSegment('ryokou', 'hiragana'), 'りょこう');
  assert.equal(convertRomajiSegment('jisho', 'hiragana'), 'じしょ');
  assert.equal(convertRomajiSegment('tsukue', 'hiragana'), 'つくえ');
  assert.equal(convertRomajiSegment('fuyu', 'hiragana'), 'ふゆ');
  // Kunrei / Wapuro variants
  assert.equal(convertRomajiSegment('sitihuzin', 'hiragana', { flushTrailingN: true }), 'しちふじん');
  assert.equal(convertRomajiSegment('xya', 'hiragana'), 'ゃ');
  assert.equal(convertRomajiSegment('ltu', 'hiragana'), 'っ');
});

test('Romaji → Hiragana: sokuon double consonants & Hepburn tch', () => {
  assert.equal(convertRomajiSegment('kippu', 'hiragana'), 'きっぷ');
  assert.equal(convertRomajiSegment('zasshi', 'hiragana'), 'ざっし');
  assert.equal(convertRomajiSegment('gakkou', 'hiragana'), 'がっこう');
  assert.equal(convertRomajiSegment('matcha', 'hiragana'), 'まっちゃ');
  assert.equal(convertRomajiSegment('kitchin', 'hiragana', { flushTrailingN: true }), 'きっちん');
});

function simulateLiveTyping(keys: string, mode: 'hiragana' | 'katakana'): string {
  let value = '';
  for (const ch of keys) {
    const nextRaw = value + ch;
    const res = convertRomajiInputAtCaret(nextRaw, nextRaw.length, mode);
    value = res.value;
  }
  return flushRomajiOnCommit(value, mode);
}

test('Romaji → Hiragana: syllabic n (2-n Hepburn, 3-n IME, n apostrophe, before consonants, pending n)', () => {
  // Trailing single `n` stays pending while typing so user can type na/ni/nu/ne/no/nya
  assert.equal(convertRomajiSegment('kon', 'hiragana'), 'こn');
  assert.equal(convertRomajiSegment('konna', 'hiragana'), 'こんな');
  assert.equal(convertRomajiSegment('konnichiha', 'hiragana'), 'こんにちは');
  assert.equal(convertRomajiSegment('konnnichiha', 'hiragana'), 'こんにちは');
  assert.equal(convertRomajiSegment('konnichiwa', 'hiragana'), 'こんにちわ');
  assert.equal(convertRomajiSegment("kin'youbi", 'hiragana'), 'きんようび');
  assert.equal(convertRomajiSegment('kantan', 'hiragana'), 'かんたn');
  assert.equal(flushRomajiOnCommit('かんたn', 'hiragana'), 'かんたん');
  assert.equal(flushRomajiOnCommit('ほnn', 'hiragana'), 'ほん');
  assert.equal(convertRomajiSegment('honn.', 'hiragana'), 'ほん。');
  assert.equal(convertRomajiSegment('senpai', 'hiragana'), 'せんぱい');
  assert.equal(convertRomajiSegment('konbanha', 'hiragana'), 'こんばんは');
  // Pending ny stays pending for nya/nyu/nyo
  assert.equal(convertRomajiSegment('ny', 'hiragana'), 'ny');
  assert.equal(convertRomajiSegment('nyuugaku', 'hiragana'), 'にゅうがく');

  // Live keystroke-by-keystroke simulation
  assert.equal(simulateLiveTyping('konnichiha', 'hiragana'), 'こんにちは');
  assert.equal(simulateLiveTyping('konnnichiha', 'hiragana'), 'こんにちは');
  assert.equal(simulateLiveTyping('minna', 'hiragana'), 'みんな');
  assert.equal(simulateLiveTyping('minnna', 'hiragana'), 'みんな');
  assert.equal(simulateLiveTyping('honn', 'hiragana'), 'ほん');
  assert.equal(simulateLiveTyping('hon', 'hiragana'), 'ほん');
  assert.equal(simulateLiveTyping("tan'i", 'hiragana'), 'たんい');
});

test('Romaji → Katakana: prolonged sound mark, loanwords, and Japanese punctuation', () => {
  assert.equal(convertRomajiSegment('ko-hi-', 'katakana'), 'コーヒー');
  assert.equal(convertRomajiSegment('ra-men', 'katakana', { flushTrailingN: true }), 'ラーメン');
  assert.equal(convertRomajiSegment('konpyu-ta-', 'katakana'), 'コンピューター');
  assert.equal(convertRomajiSegment('vaiorin', 'katakana', { flushTrailingN: true }), 'ヴァイオリン');
  assert.equal(convertRomajiSegment('hai.', 'hiragana'), 'はい。');
  assert.equal(convertRomajiSegment('sou,desuka?', 'hiragana'), 'そう、ですか？');
  assert.equal(convertRomajiSegment('[neko]!', 'hiragana'), '「ねこ」！');
  assert.equal(hiraganaToKatakana('あいうえお。'), 'アイウエオ。');
});

test('Caret-preserving conversion edits only prefix before caret and leaves suffix intact', () => {
  // User inserts "ka" in the middle of "わたしはです。" right after "わたしは" (caret at 6 after typing "ka")
  const res = convertRomajiInputAtCaret('わたしはkaです。', 6, 'hiragana');
  assert.equal(res.changed, true);
  assert.equal(res.value, 'わたしはかです。');
  assert.equal(res.caret, 5);

  // Off mode never mutates input
  const offRes = convertRomajiInputAtCaret('konnichiwa', 10, 'off');
  assert.equal(offRes.changed, false);
  assert.equal(offRes.value, 'konnichiwa');
  assert.equal(offRes.caret, 10);
});

test('Storage normalization preserves valid romajiInputMode and stays backwards-compatible', () => {
  const base = createInitialAppState();
  const withHira = {
    ...base,
    settings: {
      ...base.settings,
      romajiInputMode: 'hiragana',
    },
  };
  const validRes = validateAndNormalizeStateObject(withHira);
  assert.equal(validRes.valid, true);
  assert.equal(validRes.state?.settings.romajiInputMode, 'hiragana');

  const withInvalid = {
    ...base,
    settings: {
      ...base.settings,
      romajiInputMode: 'romaji_invalid',
    },
  };
  const invalidRes = validateAndNormalizeStateObject(withInvalid);
  assert.equal(invalidRes.valid, true);
  assert.equal(invalidRes.state?.settings.romajiInputMode, undefined);
});

test('Clipboard helper extracts clean kana reading from RubySegment[]', () => {
  const reading = getKanaReadingFromSegments([
    { text: '日本語', reading: 'にほんご' },
    { text: 'を' },
    { text: '勉強', reading: 'べんきょう' },
    { text: 'します。' },
  ]);
  assert.equal(reading, 'にほんごをべんきょうします。');
});

test('Trilingual UI dictionaries (EN / KO / DE) remain 100% valid after QoL additions', () => {
  const report = validateUiDictionaries();
  assert.equal(report.valid, true);
  assert.deepEqual(report.errors, []);
});
