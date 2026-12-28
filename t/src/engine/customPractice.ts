import { ALL_CORPUS_ITEMS } from '../data/corpus';
import { CURATED_CONFUSION_GROUPS } from '../data/curriculum';
import {
  ALL_KANA_INVENTORY,
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  CORE_KANA_UNITS,
  ESSENTIAL_EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import type {
  ConfusionPairStat,
  ExampleWord,
  FlashcardFontMode,
  JapaneseFontStyle,
  KanaIdentity,
  LocalizedText,
  MemoryTargetState,
} from '../domain/types';
import { expandRomajiVariants, normalizeAnswer } from './evaluator';
import { createSeededRng, shuffleSeeded } from './exerciseEngine';
import { isTargetDue } from './fsrsEngine';
import { segmentMorae } from './mora';

export type CustomStudioMode = 'practice' | 'learn';

export type CustomExerciseType =
  | 'instant_typing'
  | 'multiple_choice'
  | 'audio_listening'
  | 'word_reading'
  | 'script_pair';

export type CustomSessionLength = 10 | 20 | 30 | 'endless';

export type CustomSmartFilterId =
  | 'weakest'
  | 'due'
  | 'confusables'
  | 'unlearned'
  | 'bookmarked'
  | 'basic_hiragana'
  | 'basic_katakana'
  | 'dakuten'
  | 'yoon'
  | 'extended';

export type KanaMasteryTier = 'unlearned' | 'learning' | 'due' | 'mastered';

export interface KanaMasteryInfo {
  kanaId: string;
  tier: KanaMasteryTier;
  weaknessScore: number;
  due: boolean;
  independentCount: number;
  errorCount: number;
  confusionCount: number;
}

export interface CustomStudioOptions {
  studioMode: CustomStudioMode;
  exerciseTypes: CustomExerciseType[];
  sessionLength: CustomSessionLength;
  fontMode: FlashcardFontMode;
  autoAdvanceTyping: boolean;
  autoplayAudio: boolean;
  syncFsrs: boolean;
}

export const DEFAULT_CUSTOM_STUDIO_OPTIONS: CustomStudioOptions = {
  studioMode: 'practice',
  exerciseTypes: ['instant_typing', 'multiple_choice'],
  sessionLength: 20,
  fontMode: 'sans',
  autoAdvanceTyping: true,
  autoplayAudio: true,
  syncFsrs: false,
};

export interface CustomPromptOption {
  id: string;
  label: string;
  subLabel?: string;
  kanaId?: string;
  isCorrect: boolean;
}

export interface CustomPracticePrompt {
  promptKey: string;
  type: CustomExerciseType;
  kanaId: string;
  word?: ExampleWord;
  promptMain: string;
  promptSub: LocalizedText;
  audioText: string;
  inputMode: 'typing' | 'choice';
  options?: CustomPromptOption[];
  acceptedAnswers: string[];
  displayAnswer: string;
  fontStyle: JapaneseFontStyle;
  isRequeue: boolean;
  counterpartDirection?: 'hira_to_kata' | 'kata_to_hira';
}

export interface CustomAttemptRecord {
  promptKey: string;
  type: CustomExerciseType;
  kanaId: string;
  wordId?: string;
  correct: boolean;
  revealed: boolean;
  responseTimeMs: number;
  userAnswer: string;
  confusedWithKanaId?: string;
  isRequeue: boolean;
  timestamp: string;
}

export interface RequeueItem {
  kanaId: string;
  remainingTurns: number;
  preferredType?: CustomExerciseType;
}

export interface CustomPracticeSession {
  sessionId: string;
  startedAt: string;
  options: CustomStudioOptions;
  selectedKanaIds: string[];
  audioAvailable: boolean;
  matchingWords: ExampleWord[];
  phase: 'learn_preview' | 'drilling' | 'summary';
  learnBatches: string[][];
  currentBatchIndex: number;
  batchDrillsRemaining: number;
  unlockedLearnKanaIds: string[];
  activePrompt: CustomPracticePrompt | null;
  promptIndex: number;
  targetPromptCount: number | null; // null in Endless Flow
  weightsByKanaId: Record<string, number>;
  cleanStreakByKanaId: Record<string, number>;
  requeueBuffer: RequeueItem[];
  history: CustomAttemptRecord[];
  currentStreak: number;
  bestStreak: number;
  lastKanaId: string | null;
  lastWordId: string | null;
  seedCounter: number;
}

export interface CustomMasteryContext {
  targets: Record<string, MemoryTargetState>;
  confusions: Record<string, ConfusionPairStat>;
  bookmarks: string[];
  now?: Date;
}

const FONT_STYLES: JapaneseFontStyle[] = ['sans', 'serif', 'brush'];
const LEARN_BATCH_SIZE = 4;

/**
 * Classifies every kana into a clear mastery tier + numeric weakness score
 * based on genuine FSRS-6 targets and active confusion pairs.
 */
export function computeKanaMasteryMap(
  ctx: CustomMasteryContext
): Record<string, KanaMasteryInfo> {
  const now = ctx.now ?? new Date();
  const targetsByKana = new Map<string, MemoryTargetState[]>();

  for (const target of Object.values(ctx.targets)) {
    if (target.suspended || target.skill === 'handwriting') continue;
    const list = targetsByKana.get(target.kanaId) ?? [];
    list.push(target);
    targetsByKana.set(target.kanaId, list);
  }

  const confusionCountByKana = new Map<string, number>();
  for (const stat of Object.values(ctx.confusions)) {
    if (stat.dismissed) continue;
    const activeErrors = Math.max(0, stat.errorCount - stat.resolvedCount);
    if (activeErrors <= 0) continue;
    confusionCountByKana.set(
      stat.expectedId,
      (confusionCountByKana.get(stat.expectedId) ?? 0) + activeErrors
    );
    confusionCountByKana.set(
      stat.chosenId,
      (confusionCountByKana.get(stat.chosenId) ?? 0) + activeErrors
    );
  }

  const result: Record<string, KanaMasteryInfo> = {};

  for (const unit of ALL_KANA_INVENTORY) {
    const tList = targetsByKana.get(unit.id) ?? [];
    const confusionCount = confusionCountByKana.get(unit.id) ?? 0;

    let due = false;
    let independentCount = 0;
    let errorCount = 0;
    let lapses = 0;
    let reps = 0;
    let exposureCount = 0;
    let maxStability = 0;

    for (const t of tList) {
      if (isTargetDue(t, now)) due = true;
      independentCount += t.independentCorrectCount;
      errorCount += t.incorrectCount;
      lapses += t.card.lapses;
      reps += t.card.reps;
      exposureCount += t.exposureCount;
      if (t.card.stability > maxStability) maxStability = t.card.stability;
    }

    let tier: KanaMasteryTier = 'unlearned';
    if (due) {
      tier = 'due';
    } else if (
      independentCount >= 2 ||
      (independentCount >= 1 && reps >= 2 && maxStability >= 1.5 && errorCount <= independentCount)
    ) {
      tier = 'mastered';
    } else if (reps > 0 || errorCount > 0 || exposureCount > 0 || confusionCount > 0) {
      tier = 'learning';
    }

    const weaknessScore =
      errorCount * 3 +
      lapses * 4 +
      confusionCount * 3.5 +
      (due ? 2 : 0) -
      Math.min(independentCount, 6) * 0.6;

    result[unit.id] = {
      kanaId: unit.id,
      tier,
      weaknessScore,
      due,
      independentCount,
      errorCount,
      confusionCount,
    };
  }

  return result;
}

/**
 * Resolves one-click smart filters & core presets into canonical kana IDs.
 */
export function resolveCustomSmartFilter(
  filterId: CustomSmartFilterId,
  ctx: CustomMasteryContext,
  masteryMap?: Record<string, KanaMasteryInfo>
): { kanaIds: string[]; usedFallback: boolean } {
  const map = masteryMap ?? computeKanaMasteryMap(ctx);

  switch (filterId) {
    case 'basic_hiragana':
      return { kanaIds: BASIC_HIRAGANA.map((k) => k.id), usedFallback: false };
    case 'basic_katakana':
      return { kanaIds: BASIC_KATAKANA.map((k) => k.id), usedFallback: false };
    case 'dakuten':
      return {
        kanaIds: [...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA].map((k) => k.id),
        usedFallback: false,
      };
    case 'yoon':
      return {
        kanaIds: [...YOON_HIRAGANA, ...YOON_KATAKANA].map((k) => k.id),
        usedFallback: false,
      };
    case 'extended':
      return { kanaIds: ESSENTIAL_EXTENDED_KATAKANA.map((k) => k.id), usedFallback: false };
    case 'bookmarked':
      return {
        kanaIds: ctx.bookmarks.filter((id) => Boolean(KANA_BY_ID[id])),
        usedFallback: false,
      };
    case 'due': {
      const dueIds = CORE_KANA_UNITS.filter((k) => map[k.id]?.due).map((k) => k.id);
      return { kanaIds: dueIds, usedFallback: false };
    }
    case 'weakest': {
      const candidates = CORE_KANA_UNITS.map((k) => map[k.id])
        .filter((info): info is KanaMasteryInfo =>
          Boolean(info && (info.errorCount > 0 || info.confusionCount > 0 || info.tier === 'learning'))
        )
        .sort((a, b) => b.weaknessScore - a.weaknessScore)
        .slice(0, 20)
        .map((info) => info.kanaId);
      return { kanaIds: candidates, usedFallback: false };
    }
    case 'confusables': {
      const activeIds = new Set<string>();
      for (const stat of Object.values(ctx.confusions)) {
        if (stat.dismissed || stat.errorCount <= stat.resolvedCount) continue;
        if (KANA_BY_ID[stat.expectedId]) activeIds.add(stat.expectedId);
        if (KANA_BY_ID[stat.chosenId]) activeIds.add(stat.chosenId);
      }
      if (activeIds.size > 0) {
        return { kanaIds: Array.from(activeIds), usedFallback: false };
      }
      // Helpful canonical fallback so brand-new learners can drill classic look-alikes immediately
      const curated = new Set<string>();
      for (const group of CURATED_CONFUSION_GROUPS) {
        for (const id of group.memberIds) {
          if (KANA_BY_ID[id]) curated.add(id);
        }
      }
      return { kanaIds: Array.from(curated).slice(0, 24), usedFallback: true };
    }
    case 'unlearned': {
      const unlearned = CORE_KANA_UNITS.filter((k) => map[k.id]?.tier === 'unlearned')
        .slice(0, 20)
        .map((k) => k.id);
      return { kanaIds: unlearned, usedFallback: false };
    }
  }
}

/**
 * Filters the 710-item Foundations corpus to real Japanese words whose every kana mora
 * is covered by the learner's selected kana pool.
 */
export function getMatchingCorpusWordsForKana(selectedKanaIds: readonly string[]): ExampleWord[] {
  if (selectedKanaIds.length === 0) return [];
  const selectedSet = new Set(selectedKanaIds);
  const selectedChars = new Set<string>();

  let hiraCount = 0;
  let kataCount = 0;
  for (const id of selectedKanaIds) {
    const unit = KANA_BY_ID[id];
    if (!unit) continue;
    selectedChars.add(unit.char);
    if (unit.script === 'hiragana') hiraCount += 1;
    if (unit.script === 'katakana') kataCount += 1;
  }

  // Allow geminate sokuon (っ/ッ) and long-vowel mark (ー) naturally once user picks >= 5 kana in that script
  const allowHiraSokuon = hiraCount >= 5 || selectedSet.has('hira:tsu');
  const allowKataSokuon = kataCount >= 5 || selectedSet.has('kata:tsu');
  const allowChoonpu = kataCount >= 5;

  const seenKana = new Set<string>();
  const matches: ExampleWord[] = [];

  for (const word of ALL_CORPUS_ITEMS) {
    // Keep clean single-word / short readable items (skip long multi-word sentences with spaces or punctuation)
    if (word.kana.length < 2 || word.kana.length > 9) continue;
    if (/[ ・、。？！?!\s]/.test(word.kana)) continue;
    if (seenKana.has(word.kana)) continue;

    const morae = segmentMorae(word.kana);
    if (morae.length < 2) continue;

    let allCovered = true;
    for (const m of morae) {
      if (selectedChars.has(m)) continue;
      if (m === 'っ' && allowHiraSokuon) continue;
      if (m === 'ッ' && allowKataSokuon) continue;
      if (m === 'ー' && allowChoonpu) continue;
      allCovered = false;
      break;
    }

    if (allCovered) {
      seenKana.add(word.kana);
      matches.push(word);
    }
  }

  return matches;
}

export interface InstantRomajiEval {
  status: 'empty' | 'exact_auto' | 'exact_wait_enter' | 'valid_prefix' | 'mismatch';
  normalized: string;
  matchedAnswer?: string;
}

/**
 * Expands all accepted romaji spellings for a prompt (single kana or word)
 * while preserving vowel length, geminates, and Hepburn/Kunrei aliases.
 */
export function buildAcceptedRomajiSet(rawAnswers: readonly string[]): string[] {
  const set = new Set<string>();
  for (const raw of rawAnswers) {
    const norm = normalizeAnswer(raw);
    if (!norm) continue;
    set.add(norm);
    for (const v of expandRomajiVariants(norm)) {
      if (v) set.add(v);
    }
  }
  return Array.from(set);
}

/**
 * Evaluates typed romaji on every keystroke for zero-Enter auto-advance.
 * - `exact_auto`: Exact match AND no longer accepted variant shares this prefix (e.g. "ka", "shi", "si", "nn", "yama").
 * - `exact_wait_enter`: Exact match, but a longer accepted variant also exists (e.g. "n" for ん while "nn" is also valid) — Enter submits immediately.
 * - `valid_prefix`: Not complete yet, still a valid prefix of an accepted reading (e.g. "s", "sh", "ts").
 * - `mismatch`: Does not start any accepted reading (shows immediate subtle error feedback).
 */
export function evaluateInstantRomajiTyping(
  rawInput: string,
  acceptedAnswers: readonly string[]
): InstantRomajiEval {
  const normalized = normalizeAnswer(rawInput);
  if (!normalized) {
    return { status: 'empty', normalized };
  }

  const expanded = buildAcceptedRomajiSet(acceptedAnswers);
  const compact = normalized.replace(/\s+/g, '');

  const exactMatch = expanded.find((ans) => ans === normalized || ans === compact);
  const hasLongerPrefix = expanded.some(
    (ans) => ans.length > compact.length && ans.startsWith(compact)
  );

  if (exactMatch) {
    return {
      status: hasLongerPrefix ? 'exact_wait_enter' : 'exact_auto',
      normalized,
      matchedAnswer: exactMatch,
    };
  }

  const isPrefix = expanded.some((ans) => ans.startsWith(compact));
  if (isPrefix) {
    return { status: 'valid_prefix', normalized };
  }

  return { status: 'mismatch', normalized };
}

function pickFontStyle(mode: FlashcardFontMode, rng: () => number): JapaneseFontStyle {
  if (mode === 'random') {
    return FONT_STYLES[Math.floor(rng() * FONT_STYLES.length)];
  }
  return mode;
}

/**
 * Picks visually confusable distractors with strictly unique soundId and romaji.
 */
function pickSmartDistractors(
  target: KanaIdentity,
  count: number,
  rng: () => number,
  preferredPoolIds: readonly string[],
  targetScript?: 'hiragana' | 'katakana'
): KanaIdentity[] {
  const chosen: KanaIdentity[] = [];
  const usedIds = new Set<string>([target.id]);
  const usedSounds = new Set<string>([target.soundId]);
  const usedRomaji = new Set<string>([target.romaji.toLowerCase()]);

  const canUse = (cand: KanaIdentity | undefined): cand is KanaIdentity =>
    Boolean(
      cand &&
        !usedIds.has(cand.id) &&
        !usedSounds.has(cand.soundId) &&
        !usedRomaji.has(cand.romaji.toLowerCase()) &&
        (!targetScript || cand.script === targetScript)
    );

  const accept = (cand: KanaIdentity) => {
    chosen.push(cand);
    usedIds.add(cand.id);
    usedSounds.add(cand.soundId);
    usedRomaji.add(cand.romaji.toLowerCase());
  };

  // 1. Prioritize direct visual confusables first!
  for (const cid of shuffleSeeded(target.confusedWith, rng)) {
    if (chosen.length >= count) break;
    const cand = KANA_BY_ID[cid];
    if (canUse(cand)) accept(cand);
  }

  // 2. Curated confusion group siblings
  for (const group of CURATED_CONFUSION_GROUPS) {
    if (!group.memberIds.includes(target.id)) continue;
    for (const cid of shuffleSeeded(group.memberIds, rng)) {
      if (chosen.length >= count) break;
      const cand = KANA_BY_ID[cid];
      if (canUse(cand)) accept(cand);
    }
  }

  // 3. Learner's own selected pool (keeps distractors relevant to what they're studying)
  for (const pid of shuffleSeeded(preferredPoolIds, rng)) {
    if (chosen.length >= count) break;
    const cand = KANA_BY_ID[pid];
    if (canUse(cand)) accept(cand);
  }

  // 4. Same category / script fallback
  const sameCategory = ALL_KANA_INVENTORY.filter((k) => k.category === target.category);
  for (const cand of shuffleSeeded(sameCategory, rng)) {
    if (chosen.length >= count) break;
    if (canUse(cand)) accept(cand);
  }

  if (chosen.length < count) {
    const fallback = (targetScript ?? target.script) === 'katakana' ? BASIC_KATAKANA : BASIC_HIRAGANA;
    for (const cand of shuffleSeeded(fallback, rng)) {
      if (chosen.length >= count) break;
      if (canUse(cand)) accept(cand);
    }
  }

  return chosen;
}

/**
 * Resolves which exercise types can actually run for a given kana & session context.
 */
export function resolveUsableExerciseTypes(
  requested: readonly CustomExerciseType[],
  params: {
    kana: KanaIdentity;
    audioAvailable: boolean;
    hasMatchingWords: boolean;
  }
): CustomExerciseType[] {
  const usable = requested.filter((type) => {
    if (type === 'audio_listening' && !params.audioAvailable) return false;
    if (type === 'word_reading' && !params.hasMatchingWords) return false;
    if (type === 'script_pair') {
      const cp = params.kana.counterpartId ? KANA_BY_ID[params.kana.counterpartId] : undefined;
      if (!cp) return false;
    }
    return true;
  });

  if (usable.length > 0) return usable;
  // Safe fallback if learner selected only e.g. script_pair on extended katakana without counterparts
  return ['instant_typing', 'multiple_choice'];
}

export function buildCustomPrompt(params: {
  kanaId: string;
  type: CustomExerciseType;
  selectedKanaIds: readonly string[];
  matchingWords: readonly ExampleWord[];
  fontMode: FlashcardFontMode;
  rng: () => number;
  promptIndex: number;
  isRequeue: boolean;
  lastWordId?: string | null;
}): CustomPracticePrompt {
  const {
    kanaId,
    type,
    selectedKanaIds,
    matchingWords,
    fontMode,
    rng,
    promptIndex,
    isRequeue,
    lastWordId,
  } = params;
  const kana = KANA_BY_ID[kanaId] ?? BASIC_HIRAGANA[0];
  const fontStyle = pickFontStyle(fontMode, rng);
  const promptKey = `cp:${promptIndex}:${type}:${kana.id}:${Math.floor(rng() * 1e6)}`;

  // 1. Word reading must actually exercise the chosen kana. Do not attribute
  // a word to its first character or silently replace a due retry target.
  if (type === 'word_reading' && matchingWords.some(w => segmentMorae(w.kana).includes(kana.char))) {
    const related = matchingWords.filter(w => segmentMorae(w.kana).includes(kana.char));
    const nonRepeated = related.filter(w => w.id !== lastWordId);
    const pool=nonRepeated.length ? nonRepeated : related;
    const word=pool[Math.floor(rng()*pool.length)];
    return {
      promptKey,
      type: 'word_reading',
      kanaId: kana.id,
      word,
      promptMain: word.kana,
      promptSub: {
        en: 'Type the reading for this Japanese word',
        ko: '이 일본어 단어의 발음(로마자)을 입력하세요',
        de: 'Tippe die Lesung für dieses japanische Wort',
      },
      audioText: word.kana,
      inputMode: 'typing',
      acceptedAnswers: buildAcceptedRomajiSet([word.romaji]),
      displayAnswer: word.romaji,
      fontStyle,
      isRequeue,
    };
  }

  // 2. Hiragana ↔ Katakana Counterpart Matching
  if (type === 'script_pair' && kana.counterpartId && KANA_BY_ID[kana.counterpartId]) {
    const counterpart = KANA_BY_ID[kana.counterpartId];
    const targetScript = counterpart.script === 'katakana' ? 'katakana' : 'hiragana';
    const distractors = pickSmartDistractors(counterpart, 3, rng, selectedKanaIds, targetScript);
    const options: CustomPromptOption[] = shuffleSeeded([counterpart, ...distractors], rng).map(
      (k) => ({
        id: k.id,
        label: k.char,
        kanaId: k.id,
        isCorrect: k.id === counterpart.id,
      })
    );
    const dir = kana.script === 'hiragana' ? 'hira_to_kata' : 'kata_to_hira';
    return {
      promptKey,
      type: 'script_pair',
      kanaId: kana.id,
      promptMain: kana.char,
      promptSub:
        dir === 'hira_to_kata'
          ? {
              en: 'Pick the matching Katakana counterpart',
              ko: '짝이 되는 가타카나를 고르세요',
              de: 'Wähle das passende Katakana-Gegenstück',
            }
          : {
              en: 'Pick the matching Hiragana counterpart',
              ko: '짝이 되는 히라가나를 고르세요',
              de: 'Wähle das passende Hiragana-Gegenstück',
            },
      audioText: kana.char,
      inputMode: 'choice',
      options,
      acceptedAnswers: [counterpart.char],
      displayAnswer: `${counterpart.char} (${counterpart.romaji})`,
      fontStyle,
      isRequeue,
      counterpartDirection: dir,
    };
  }

  // 3. Audio Listening & Sound-to-Kana
  if (type === 'audio_listening') {
    const targetScript = kana.script === 'katakana' ? 'katakana' : 'hiragana';
    const distractors = pickSmartDistractors(kana, 3, rng, selectedKanaIds, targetScript);
    const options: CustomPromptOption[] = shuffleSeeded([kana, ...distractors], rng).map((k) => ({
      id: k.id,
      label: k.char,
      kanaId: k.id,
      isCorrect: k.id === kana.id,
    }));
    return {
      promptKey,
      type: 'audio_listening',
      kanaId: kana.id,
      promptMain: kana.char,
      promptSub: {
        en: 'Listen and pick the matching kana',
        ko: '소리를 듣고 맞는 가나를 선택하세요',
        de: 'Höre zu und wähle das passende Kana',
      },
      audioText: kana.char,
      inputMode: 'choice',
      options,
      acceptedAnswers: [kana.char, kana.romaji, ...kana.aliases],
      displayAnswer: `${kana.char} (${kana.romaji})`,
      fontStyle,
      isRequeue,
    };
  }

  // 4. Multiple Choice with Visually Confusable Distractors
  if (type === 'multiple_choice') {
    const distractors = pickSmartDistractors(kana, 3, rng, selectedKanaIds);
    const options: CustomPromptOption[] = shuffleSeeded([kana, ...distractors], rng).map((k) => ({
      id: k.id,
      label: k.romaji,
      subLabel: k.hangulCue,
      kanaId: k.id,
      isCorrect: k.id === kana.id,
    }));
    return {
      promptKey,
      type: 'multiple_choice',
      kanaId: kana.id,
      promptMain: kana.char,
      promptSub: {
        en: 'Pick the matching reading',
        ko: '알맞은 발음을 선택하세요',
        de: 'Wähle die passende Lesung',
      },
      audioText: kana.char,
      inputMode: 'choice',
      options,
      acceptedAnswers: buildAcceptedRomajiSet([kana.romaji, ...kana.aliases]),
      displayAnswer: kana.romaji,
      fontStyle,
      isRequeue,
    };
  }

  // 5. Instant Romaji Typing (default & flagship kana.pro mode)
  const rawAccepted = [kana.romaji, ...kana.aliases];
  if (kana.id === 'hira:n' || kana.id === 'kata:n') {
    rawAccepted.push('nn', "n'");
  }
  return {
    promptKey,
    type: 'instant_typing',
    kanaId: kana.id,
    promptMain: kana.char,
    promptSub: {
      en: 'Type the romaji reading',
      ko: '로마자 발음을 바로 입력하세요',
      de: 'Tippe die Rōmaji-Lesung ein',
    },
    audioText: kana.char,
    inputMode: 'typing',
    acceptedAnswers: buildAcceptedRomajiSet(rawAccepted),
    displayAnswer: kana.romaji,
    fontStyle,
    isRequeue,
  };
}

function pickWeightedKanaId(
  poolIds: readonly string[],
  weights: Record<string, number>,
  lastKanaId: string | null,
  rng: () => number
): string {
  if (poolIds.length === 0) return BASIC_HIRAGANA[0].id;
  if (poolIds.length === 1) return poolIds[0];

  const eligible = poolIds.filter((id) => id !== lastKanaId);
  const candidates = eligible.length > 0 ? eligible : poolIds;

  let totalWeight = 0;
  for (const id of candidates) {
    totalWeight += Math.max(0.25, weights[id] ?? 1);
  }
  let roll = rng() * totalWeight;
  for (const id of candidates) {
    roll -= Math.max(0.25, weights[id] ?? 1);
    if (roll <= 0) return id;
  }
  return candidates[candidates.length - 1];
}

function generateNextPrompt(session: CustomPracticeSession): {
  prompt: CustomPracticePrompt;
  nextRequeueBuffer: RequeueItem[];
  nextSeedCounter: number;
} {
  const rng = createSeededRng((session.seedCounter * 2654435761 + 17) >>> 0);
  const activePool =
    session.options.studioMode === 'learn' && session.unlockedLearnKanaIds.length > 0
      ? session.unlockedLearnKanaIds
      : session.selectedKanaIds;

  // Decrement requeue timers and see if any missed kana is due right now
  const updatedBuffer = session.requeueBuffer.map((item) => ({
    ...item,
    remainingTurns: item.remainingTurns - 1,
  }));
  const readyIdx = updatedBuffer.findIndex(
    (item) => item.remainingTurns <= 0 && activePool.includes(item.kanaId)
  );

  let chosenKanaId: string;
  let isRequeue = false;
  let preferredType: CustomExerciseType | undefined;
  let nextRequeueBuffer = updatedBuffer;

  if (readyIdx >= 0) {
    const picked = updatedBuffer[readyIdx];
    chosenKanaId = picked.kanaId;
    preferredType = picked.preferredType;
    isRequeue = true;
    nextRequeueBuffer = [
      ...updatedBuffer.slice(0, readyIdx),
      ...updatedBuffer.slice(readyIdx + 1),
    ];
  } else {
    chosenKanaId = pickWeightedKanaId(activePool, session.weightsByKanaId, session.lastKanaId, rng);
  }

  const kana = KANA_BY_ID[chosenKanaId] ?? BASIC_HIRAGANA[0];
  const activeWords=session.options.studioMode==='learn'?getMatchingCorpusWordsForKana(activePool):session.matchingWords;
  const usableTypes = resolveUsableExerciseTypes(session.options.exerciseTypes, {
    kana,
    audioAvailable: session.audioAvailable,
    hasMatchingWords: activeWords.some(word=>segmentMorae(word.kana).includes(kana.char)),
  });

  const chosenType =
    preferredType && usableTypes.includes(preferredType)
      ? preferredType
      : usableTypes[Math.floor(rng() * usableTypes.length)];

  const prompt = buildCustomPrompt({
    kanaId: chosenKanaId,
    type: chosenType,
    selectedKanaIds: activePool,
    matchingWords: activeWords,
    fontMode: session.options.fontMode,
    rng,
    promptIndex: session.promptIndex,
    isRequeue,
    lastWordId: session.lastWordId,
  });

  return {
    prompt,
    nextRequeueBuffer,
    nextSeedCounter: session.seedCounter + 1,
  };
}

/**
 * Starts a new Custom Practice or Learn session.
 */
export function createCustomPracticeSession(params: {
  selectedKanaIds: readonly string[];
  options: CustomStudioOptions;
  masteryMap: Record<string, KanaMasteryInfo>;
  audioAvailable: boolean;
  seed?: number;
  now?: Date;
}): CustomPracticeSession {
  const now = params.now ?? new Date();
  const validIds = Array.from(
    new Set(params.selectedKanaIds.filter((id) => Boolean(KANA_BY_ID[id])))
  );
  const effectiveIds = validIds.length > 0 ? validIds : BASIC_HIRAGANA.slice(0, 5).map((k) => k.id);
  const matchingWords = getMatchingCorpusWordsForKana(effectiveIds);

  // Initial weights slightly favor weaker/due kana
  const weightsByKanaId: Record<string, number> = {};
  const cleanStreakByKanaId: Record<string, number> = {};
  for (const id of effectiveIds) {
    const info = params.masteryMap[id];
    const baseWeight =
      info?.tier === 'due'
        ? 1.5
        : info?.tier === 'learning'
          ? 1.35
          : info?.tier === 'unlearned'
            ? 1.2
            : 1.0;
    weightsByKanaId[id] = baseWeight;
    cleanStreakByKanaId[id] = 0;
  }

  const isLearn = params.options.studioMode === 'learn';
  let learnBatches: string[][] = [];
  if (isLearn) {
    const unfamiliar = effectiveIds.filter((id) => {
      const tier = params.masteryMap[id]?.tier;
      return tier === 'unlearned' || tier === 'learning';
    });
    const toIntroduce = unfamiliar.length > 0 ? unfamiliar : effectiveIds;
    for (let i = 0; i < toIntroduce.length; i += LEARN_BATCH_SIZE) {
      learnBatches.push(toIntroduce.slice(i, i + LEARN_BATCH_SIZE));
    }
  }

  const targetPromptCount =
    params.options.sessionLength === 'endless' ? null : params.options.sessionLength;

  const baseSession: CustomPracticeSession = {
    sessionId: `cprac_${now.getTime()}_${Math.floor((params.seed ?? Math.random()) * 1e5)}`,
    startedAt: now.toISOString(),
    options: {
      ...params.options,
      exerciseTypes:
        params.options.exerciseTypes.length > 0
          ? [...params.options.exerciseTypes]
          : ['instant_typing'],
    },
    selectedKanaIds: effectiveIds,
    audioAvailable: params.audioAvailable,
    matchingWords,
    phase: isLearn && learnBatches.length > 0 ? 'learn_preview' : 'drilling',
    learnBatches,
    currentBatchIndex: 0,
    batchDrillsRemaining: 0,
    unlockedLearnKanaIds: isLearn && learnBatches.length > 0 ? [...learnBatches[0]] : effectiveIds,
    activePrompt: null,
    promptIndex: 0,
    targetPromptCount,
    weightsByKanaId,
    cleanStreakByKanaId,
    requeueBuffer: [],
    history: [],
    currentStreak: 0,
    bestStreak: 0,
    lastKanaId: null,
    lastWordId: null,
    seedCounter: params.seed ?? (now.getTime() ^ Math.floor(Math.random() * 0x7fffffff)),
  };

  if (baseSession.phase === 'drilling') {
    const { prompt, nextRequeueBuffer, nextSeedCounter } = generateNextPrompt(baseSession);
    return {
      ...baseSession,
      activePrompt: prompt,
      requeueBuffer: nextRequeueBuffer,
      seedCounter: nextSeedCounter,
    };
  }

  return baseSession;
}

/**
 * Transitions from a Learn Mode preview batch into active drills on the unlocked kana.
 */
export function beginLearnBatchDrill(session: CustomPracticeSession): CustomPracticeSession {
  if (session.phase !== 'learn_preview') return session;
  const currentBatch = session.learnBatches[session.currentBatchIndex] ?? [];
  const unlockedSet = new Set([...session.unlockedLearnKanaIds, ...currentBatch]);
  const unlockedLearnKanaIds = Array.from(unlockedSet);

  // Give the newly previewed batch stronger weight so it is tested right away
  const nextWeights = { ...session.weightsByKanaId };
  for (const id of currentBatch) {
    nextWeights[id] = Math.max(nextWeights[id] ?? 1, 2.4);
  }

  const isLastBatch = session.currentBatchIndex >= session.learnBatches.length - 1;
  // Drill at least 2 prompts per newly introduced kana before unlocking the next batch
  const batchDrillsRemaining = isLastBatch ? 0 : Math.max(4, currentBatch.length * 2);

  const ready: CustomPracticeSession = {
    ...session,
    phase: 'drilling',
    unlockedLearnKanaIds,
    weightsByKanaId: nextWeights,
    batchDrillsRemaining,
  };

  const { prompt, nextRequeueBuffer, nextSeedCounter } = generateNextPrompt(ready);
  return {
    ...ready,
    activePrompt: prompt,
    requeueBuffer: nextRequeueBuffer,
    seedCounter: nextSeedCounter,
  };
}

/**
 * Records an attempt outcome, adjusts adaptive miss weights, schedules auto-requeue on misses,
 * and transitions to the next prompt, next Learn preview batch, or Summary.
 */
export function recordCustomPracticeOutcome(
  session: CustomPracticeSession,
  outcome: {
    correct: boolean;
    revealed?: boolean;
    responseTimeMs: number;
    userAnswer: string;
    confusedWithKanaId?: string;
    now?: Date;
  }
): CustomPracticeSession {
  if (session.phase !== 'drilling' || !session.activePrompt) return session;
  const prompt = session.activePrompt;
  const now = outcome.now ?? new Date();
  const revealed = Boolean(outcome.revealed);
  const cleanCorrect = outcome.correct && !revealed;

  const record: CustomAttemptRecord = {
    promptKey: prompt.promptKey,
    type: prompt.type,
    kanaId: prompt.kanaId,
    wordId: prompt.word?.id,
    correct: cleanCorrect,
    revealed,
    responseTimeMs: Math.max(0, Math.round(outcome.responseTimeMs)),
    userAnswer: outcome.userAnswer,
    confusedWithKanaId: outcome.confusedWithKanaId,
    isRequeue: prompt.isRequeue,
    timestamp: now.toISOString(),
  };

  const nextHistory = [...session.history, record];
  const nextStreak = cleanCorrect ? session.currentStreak + 1 : 0;
  const nextBestStreak = Math.max(session.bestStreak, nextStreak);

  // Adaptive weighting + auto-requeue on misses/reveals
  const nextWeights = { ...session.weightsByKanaId };
  const nextCleanStreaks = { ...session.cleanStreakByKanaId };
  let nextRequeueBuffer = [...session.requeueBuffer];

  if (cleanCorrect) {
    const kanaStreak = (nextCleanStreaks[prompt.kanaId] ?? 0) + 1;
    nextCleanStreaks[prompt.kanaId] = kanaStreak;
    const prevWeight = nextWeights[prompt.kanaId] ?? 1;
    // Decay elevated weight smoothly back down after clean recall
    nextWeights[prompt.kanaId] = kanaStreak >= 2 ? Math.max(0.65, prevWeight * 0.6) : Math.max(0.85, prevWeight * 0.8);
  } else {
    nextCleanStreaks[prompt.kanaId] = 0;
    const prevWeight = nextWeights[prompt.kanaId] ?? 1;
    nextWeights[prompt.kanaId] = Math.min(8, prevWeight + 3.2);

    // Queue for reinforcement 2–3 prompts later (avoid duplicate pending requeue for same kana)
    const alreadyQueued = nextRequeueBuffer.some((r) => r.kanaId === prompt.kanaId);
    if (!alreadyQueued) {
      const poolLen =
        session.options.studioMode === 'learn'
          ? session.unlockedLearnKanaIds.length
          : session.selectedKanaIds.length;
      const delay = poolLen <= 2 ? 1 : poolLen <= 4 ? 2 : 3;
      nextRequeueBuffer.push({
        kanaId: prompt.kanaId,
        remainingTurns: delay,
        preferredType: prompt.type,
      });
    }
  }

  const nextPromptIndex = session.promptIndex + 1;

  // Check if Learn mode should introduce the next batch of unfamiliar kana
  const hasMoreLearnBatches =
    session.options.studioMode === 'learn' &&
    session.currentBatchIndex < session.learnBatches.length - 1;
  const nextBatchDrillsRemaining = Math.max(0, session.batchDrillsRemaining - 1);

  if (hasMoreLearnBatches && nextBatchDrillsRemaining === 0 && nextRequeueBuffer.length === 0) {
    const nextBatchIdx = session.currentBatchIndex + 1;
    const nextUnlocked = Array.from(
      new Set([...session.unlockedLearnKanaIds, ...session.learnBatches[nextBatchIdx]])
    );
    return {
      ...session,
      phase: 'learn_preview',
      currentBatchIndex: nextBatchIdx,
      batchDrillsRemaining: 0,
      unlockedLearnKanaIds: nextUnlocked,
      activePrompt: null,
      promptIndex: nextPromptIndex,
      weightsByKanaId: nextWeights,
      cleanStreakByKanaId: nextCleanStreaks,
      requeueBuffer: nextRequeueBuffer,
      history: nextHistory,
      currentStreak: nextStreak,
      bestStreak: nextBestStreak,
      lastKanaId: prompt.kanaId,
      lastWordId: prompt.word?.id ?? session.lastWordId,
    };
  }

  // Check fixed round completion (only finish once all Learn batches have been introduced too)
  if (
    session.targetPromptCount !== null &&
    !hasMoreLearnBatches &&
    nextHistory.length >= session.targetPromptCount
  ) {
    return {
      ...session,
      phase: 'summary',
      activePrompt: null,
      promptIndex: nextPromptIndex,
      weightsByKanaId: nextWeights,
      cleanStreakByKanaId: nextCleanStreaks,
      requeueBuffer: nextRequeueBuffer,
      history: nextHistory,
      currentStreak: nextStreak,
      bestStreak: nextBestStreak,
      lastKanaId: prompt.kanaId,
      lastWordId: prompt.word?.id ?? session.lastWordId,
    };
  }

  const intermediate: CustomPracticeSession = {
    ...session,
    batchDrillsRemaining: nextBatchDrillsRemaining,
    promptIndex: nextPromptIndex,
    weightsByKanaId: nextWeights,
    cleanStreakByKanaId: nextCleanStreaks,
    requeueBuffer: nextRequeueBuffer,
    history: nextHistory,
    currentStreak: nextStreak,
    bestStreak: nextBestStreak,
    lastKanaId: prompt.kanaId,
    lastWordId: prompt.word?.id ?? session.lastWordId,
  };

  const { prompt: nextPrompt, nextRequeueBuffer: finalBuffer, nextSeedCounter } =
    generateNextPrompt(intermediate);

  return {
    ...intermediate,
    activePrompt: nextPrompt,
    requeueBuffer: finalBuffer,
    seedCounter: nextSeedCounter,
  };
}

/**
 * Ends an Endless Flow or in-progress fixed session cleanly and opens the Summary screen.
 */
export function finishCustomPracticeSession(session: CustomPracticeSession): CustomPracticeSession {
  return {
    ...session,
    phase: 'summary',
    activePrompt: null,
  };
}

export interface CustomSessionSummaryStats {
  totalAnswered: number;
  correctCount: number;
  accuracyPercent: number;
  avgResponseMs: number;
  bestStreak: number;
  missedKanaIds: string[];
  perKanaBreakdown: {
    kanaId: string;
    correct: number;
    missed: number;
    avgMs: number;
  }[];
}

export function summarizeCustomPracticeSession(
  session: CustomPracticeSession
): CustomSessionSummaryStats {
  const totalAnswered = session.history.length;
  const correctCount = session.history.filter((h) => h.correct).length;
  const accuracyPercent =
    totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 100;
  const avgResponseMs =
    totalAnswered > 0
      ? Math.round(
          session.history.reduce((sum, h) => sum + h.responseTimeMs, 0) / totalAnswered
        )
      : 0;

  const byKana = new Map<string, { correct: number; missed: number; totalMs: number }>();
  for (const h of session.history) {
    const entry = byKana.get(h.kanaId) ?? { correct: 0, missed: 0, totalMs: 0 };
    if (h.correct) entry.correct += 1;
    else entry.missed += 1;
    entry.totalMs += h.responseTimeMs;
    byKana.set(h.kanaId, entry);
  }

  const perKanaBreakdown = Array.from(byKana.entries())
    .map(([kanaId, stat]) => ({
      kanaId,
      correct: stat.correct,
      missed: stat.missed,
      avgMs: Math.round(stat.totalMs / Math.max(1, stat.correct + stat.missed)),
    }))
    .sort((a, b) => b.missed - a.missed || a.correct - b.correct);

  const missedKanaIds = perKanaBreakdown.filter((k) => k.missed > 0).map((k) => k.kanaId);

  return {
    totalAnswered,
    correctCount,
    accuracyPercent,
    avgResponseMs,
    bestStreak: session.bestStreak,
    missedKanaIds,
    perKanaBreakdown,
  };
}
