import assert from 'node:assert/strict';
import test from 'node:test';
import { BASIC_HIRAGANA, BASIC_KATAKANA } from '../data/kanaInventory';
import { createMemoryTarget } from './fsrsEngine';
import { segmentMorae } from './mora';
import {
  beginLearnBatchDrill,
  computeKanaMasteryMap,
  createCustomPracticeSession,
  DEFAULT_CUSTOM_STUDIO_OPTIONS,
  evaluateInstantRomajiTyping,
  finishCustomPracticeSession,
  getMatchingCorpusWordsForKana,
  recordCustomPracticeOutcome,
  resolveCustomSmartFilter,
  summarizeCustomPracticeSession,
} from './customPractice';

test('1. Mastery heatmap classifier & one-click smart filters (weakest, due, confusables, unlearned)', async () => {
  const now = new Date('2026-12-15T10:00:00.000Z');
  const dueTarget = await createMemoryTarget('hira:a', 'recognition', new Date(now.getTime() - 3600_000));
  const masteredTarget = await createMemoryTarget('hira:i', 'character_to_sound', now);
  masteredTarget.independentCorrectCount = 3;
  masteredTarget.card.reps = 3;
  masteredTarget.card.stability = 5;
  masteredTarget.card.dueAt = new Date(now.getTime() + 72 * 3600_000).toISOString();

  const learningTarget = await createMemoryTarget('hira:u', 'recognition', now);
  learningTarget.incorrectCount = 2;
  learningTarget.card.lapses = 1;
  learningTarget.card.dueAt = new Date(now.getTime() + 4 * 3600_000).toISOString();

  const ctx = {
    targets: {
      [dueTarget.targetId]: dueTarget,
      [masteredTarget.targetId]: masteredTarget,
      [learningTarget.targetId]: learningTarget,
    },
    confusions: {},
    bookmarks: ['hira:ka'],
    now,
  };

  const map = computeKanaMasteryMap(ctx);
  assert.equal(map['hira:a'].tier, 'due');
  assert.equal(map['hira:i'].tier, 'mastered');
  assert.equal(map['hira:u'].tier, 'learning');
  assert.equal(map['hira:e'].tier, 'unlearned');

  assert.deepEqual(resolveCustomSmartFilter('due', ctx, map).kanaIds, ['hira:a']);
  assert.ok(resolveCustomSmartFilter('weakest', ctx, map).kanaIds.includes('hira:u'));
  assert.deepEqual(resolveCustomSmartFilter('bookmarked', ctx, map).kanaIds, ['hira:ka']);

  // Confusables falls back cleanly to curated look-alike pairs when user has 0 error history
  const conf = resolveCustomSmartFilter('confusables', ctx, map);
  assert.equal(conf.usedFallback, true);
  assert.ok(conf.kanaIds.length >= 10);
});

test('2. Real Word Reading corpus filter strictly matches selected kana pool', () => {
  const firstTwoRows = BASIC_HIRAGANA.slice(0, 10); // a-row + ka-row
  const ids = firstTwoRows.map((k) => k.id);
  const allowedChars = new Set([...firstTwoRows.map((k) => k.char), 'っ']);
  const words = getMatchingCorpusWordsForKana(ids);

  assert.ok(words.length > 0, 'Expected real Japanese words from a-row + ka-row (e.g. あか, いけ, かお)');
  for (const w of words) {
    for (const mora of segmentMorae(w.kana)) {
      assert.ok(allowedChars.has(mora), `Word ${w.kana} contained unselected mora ${mora}`);
    }
  }

  // Katakana pool unlocks katakana words cleanly
  const kataWords = getMatchingCorpusWordsForKana(BASIC_KATAKANA.map((k) => k.id));
  assert.ok(kataWords.length >= 15);
});

test('3. Prefix-safe instant romaji auto-advance evaluator handles Hepburn/Kunrei, ん/nn, and long vowels', () => {
  // 'し' accepts shi / si
  assert.equal(evaluateInstantRomajiTyping('s', ['shi', 'si']).status, 'valid_prefix');
  assert.equal(evaluateInstantRomajiTyping('sh', ['shi', 'si']).status, 'valid_prefix');
  assert.equal(evaluateInstantRomajiTyping('shi', ['shi', 'si']).status, 'exact_auto');
  assert.equal(evaluateInstantRomajiTyping('si', ['shi', 'si']).status, 'exact_auto');
  assert.equal(evaluateInstantRomajiTyping('sa', ['shi', 'si']).status, 'mismatch');

  // 'ん' accepts n / nn / n' — 'n' waits for Enter or second 'n', 'nn' auto-advances
  assert.equal(evaluateInstantRomajiTyping('n', ['n', 'nn', "n'"]).status, 'exact_wait_enter');
  assert.equal(evaluateInstantRomajiTyping('nn', ['n', 'nn', "n'"]).status, 'exact_auto');

  // Multi-mora word with long vowels
  assert.equal(evaluateInstantRomajiTyping('kooh', ['kōhī']).status, 'valid_prefix');
  assert.equal(evaluateInstantRomajiTyping('koohii', ['kōhī']).status, 'exact_auto');
  assert.equal(evaluateInstantRomajiTyping('yama', ['yama']).status, 'exact_auto');
});

test('4. Learn mode batches unfamiliar kana before drilling, and Practice mode auto-requeues misses + supports Endless Flow', () => {
  const pool = BASIC_HIRAGANA.slice(0, 6).map((k) => k.id); // 6 kana -> 2 learn batches (4 + 2)
  const emptyMap = computeKanaMasteryMap({ targets: {}, confusions: {}, bookmarks: [] });

  // Learn Mode starts in learn_preview
  const learnSession = createCustomPracticeSession({
    selectedKanaIds: pool,
    options: {
      ...DEFAULT_CUSTOM_STUDIO_OPTIONS,
      studioMode: 'learn',
      exerciseTypes: ['instant_typing', 'multiple_choice', 'script_pair'],
      sessionLength: 10,
    },
    masteryMap: emptyMap,
    audioAvailable: true,
    seed: 42,
  });
  assert.equal(learnSession.phase, 'learn_preview');
  assert.equal(learnSession.learnBatches.length, 2);
  assert.equal(learnSession.learnBatches[0].length, 4);
  assert.equal(learnSession.learnBatches[1].length, 2);

  const drillingLearn = beginLearnBatchDrill(learnSession);
  assert.equal(drillingLearn.phase, 'drilling');
  assert.ok(drillingLearn.activePrompt);
  assert.ok(learnSession.learnBatches[0].includes(drillingLearn.activePrompt.kanaId));

  // Practice Mode with Endless Flow + adaptive miss re-queueing
  let endless = createCustomPracticeSession({
    selectedKanaIds: pool,
    options: {
      ...DEFAULT_CUSTOM_STUDIO_OPTIONS,
      studioMode: 'practice',
      exerciseTypes: ['instant_typing', 'multiple_choice', 'word_reading', 'script_pair'],
      sessionLength: 'endless',
    },
    masteryMap: emptyMap,
    audioAvailable: false,
    seed: 99,
  });
  assert.equal(endless.phase, 'drilling');
  assert.equal(endless.targetPromptCount, null);
  assert.ok(endless.activePrompt);

  // Miss the first prompt -> should increase weight & schedule requeue
  const missedKanaId = endless.activePrompt.kanaId;
  const weightBefore = endless.weightsByKanaId[missedKanaId];
  endless = recordCustomPracticeOutcome(endless, {
    correct: false,
    revealed: false,
    responseTimeMs: 1400,
    userAnswer: 'zz',
  });
  assert.ok(endless.weightsByKanaId[missedKanaId] > weightBefore);
  assert.ok(endless.requeueBuffer.some((r) => r.kanaId === missedKanaId));

  // Advance 4 prompts -> missed kana must resurface as an adaptive retry
  let sawRequeue = false;
  for (let i = 0; i < 4; i++) {
    assert.ok(endless.activePrompt);
    if (endless.activePrompt.kanaId === missedKanaId && endless.activePrompt.isRequeue) {
      sawRequeue = true;
    }
    endless = recordCustomPracticeOutcome(endless, {
      correct: true,
      responseTimeMs: 750,
      userAnswer: endless.activePrompt.displayAnswer,
    });
  }
  assert.equal(sawRequeue, true, 'Missed kana should be automatically re-queued within 2-4 prompts');
  assert.equal(endless.phase, 'drilling'); // Endless never auto-stops

  const finished = finishCustomPracticeSession(endless);
  assert.equal(finished.phase, 'summary');
  const summary = summarizeCustomPracticeSession(finished);
  assert.equal(summary.totalAnswered, 5);
  assert.equal(summary.correctCount, 4);
  assert.equal(summary.accuracyPercent, 80);
  assert.ok(summary.missedKanaIds.includes(missedKanaId));
});
