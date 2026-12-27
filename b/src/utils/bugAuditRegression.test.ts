import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SENTENCES, SENTENCES_BY_ID } from '../data/sentences';
import {
  buildContrastiveGrammarDrills,
  buildMixedRetrievalSession,
  evaluatePracticeByObjective,
} from './activePractice';
import { setAudioUiLanguage, speakJapaneseSentence } from './audio';
import { validateUiDictionaries } from './i18n';
import {
  AppHistorySnapshot,
  decideStudyUndoAction,
  historySnapshotsEqual,
  mapPracticeTabToSubView,
  popStackItem,
  resolvePracticeTabFromHistory,
} from './interactionSafety';
import { isFocusedActivityScreen } from './navigation';
import { startLocalMicRecording } from './recorder';
import {
  classifyCardState,
  getLeechAndDifficultSentences,
  getMilestoneBadges,
  scheduleSentenceReview,
} from './srs';
import {
  createInitialAppState,
  validateAndNormalizeStateObject,
  validateAndParseBackupJson,
} from './storage';

describe('Full-App Bug Audit Regression Suite', () => {
  it('popStackItem pops cleanly without mutating the source array', () => {
    const stack = ['a', 'b', 'c'];
    const first = popStackItem(stack);
    assert.equal(first.popped, 'c');
    assert.deepEqual(first.remaining, ['a', 'b']);
    assert.deepEqual(stack, ['a', 'b', 'c']);

    const empty = popStackItem([]);
    assert.equal(empty.popped, null);
    assert.deepEqual(empty.remaining, []);
  });

  it('Free Practice undo steps back locally without touching global SRS undo stack', () => {
    const freeDecision = decideStudyUndoAction({
      currentIndex: 2,
      studyMode: 'free_practice',
      canUndoGlobalSrs: true,
      lastEntry: {
        queueIds: ['a11-u01-01', 'a11-u01-02', 'a11-u01-03'],
        index: 1,
        completed: 1,
        isSrsGrade: false,
      },
    });
    assert.equal(freeDecision.allowed, true);
    assert.equal(freeDecision.shouldUndoGlobalSrs, false);

    const srsDecision = decideStudyUndoAction({
      currentIndex: 1,
      studyMode: 'learn_new',
      canUndoGlobalSrs: true,
      lastEntry: {
        queueIds: ['a11-u01-01', 'a11-u01-02'],
        index: 0,
        completed: 0,
        isSrsGrade: true,
      },
    });
    assert.equal(srsDecision.allowed, true);
    assert.equal(srsDecision.shouldUndoGlobalSrs, true);

    const srsBlockedDecision = decideStudyUndoAction({
      currentIndex: 1,
      studyMode: 'daily_review',
      canUndoGlobalSrs: false,
      lastEntry: {
        queueIds: ['a11-u01-01', 'a11-u01-02'],
        index: 0,
        completed: 0,
        isSrsGrade: true,
      },
    });
    assert.equal(srsBlockedDecision.allowed, false);
    assert.equal(srsBlockedDecision.shouldUndoGlobalSrs, false);
  });

  it('Browser history snapshots preserve all Practice tabs and Mixed Retrieval focused mode', () => {
    const tabs = ['sentences', 'grammar', 'application', 'mixed'] as const;
    const snapshots: AppHistorySnapshot[] = tabs.map((tab) => ({
      screen: 'practice',
      learnSection: 'courses',
      practiceSubView: mapPracticeTabToSubView(tab),
      practiceTab: tab,
    }));

    // sentences and grammar must NOT collapse to equal snapshots
    assert.equal(historySnapshotsEqual(snapshots[0], snapshots[1]), false);

    for (let i = 0; i < tabs.length; i++) {
      assert.equal(resolvePracticeTabFromHistory(snapshots[i]), tabs[i]);
    }

    assert.equal(isFocusedActivityScreen('practice', mapPracticeTabToSubView('mixed')), true);
    assert.equal(isFocusedActivityScreen('practice', mapPracticeTabToSubView('sentences')), false);
  });

  it('evaluatePracticeByObjective enforces strictOrthography when comma omission is unsafe', () => {
    const multiCommaSentence = SENTENCES_BY_ID['a12-u03-01'];
    assert.ok(multiCommaSentence, 'Expected sentence a12-u03-01 to exist');

    const omittedResult = evaluatePracticeByObjective({
      policy: 'exact_recall',
      userInput: multiCommaSentence.japanese.replace(/、/g, ''),
      sentence: multiCommaSentence,
      uiLanguage: 'en',
    });
    assert.equal(omittedResult.commaOmissionSafe, false);
    assert.notEqual(
      omittedResult.outcome,
      'correct',
      'Unsafe comma omission must not silently pass as exact correct'
    );

    const exactResult = evaluatePracticeByObjective({
      policy: 'exact_recall',
      userInput: multiCommaSentence.japanese,
      sentence: multiCommaSentence,
      uiLanguage: 'en',
    });
    assert.equal(exactResult.outcome, 'correct');
  });

  it('buildMixedRetrievalSession penalizes recent sentence-based item IDs across consecutive runs', () => {
    const sess1 = buildMixedRetrievalSession({
      level: 'A1.1',
      sessionSize: 8,
      sessionSeed: 'reg-seed-1',
      todayIso: '2026-12-04',
    });
    assert.equal(sess1.length, 8);

    const sess2 = buildMixedRetrievalSession({
      level: 'A1.1',
      sessionSize: 8,
      sessionSeed: 'reg-seed-1',
      recentItemIds: sess1.map((item) => item.id),
      todayIso: '2026-12-04',
    });
    assert.equal(sess2.length, 8);

    const firstSentenceIds = new Set(
      sess1.map((i) => i.sentence?.id).filter((id): id is string => Boolean(id))
    );
    const repeatedSentenceIds = sess2
      .map((i) => i.sentence?.id)
      .filter((id): id is string => typeof id === 'string' && firstSentenceIds.has(id));

    assert.equal(
      repeatedSentenceIds.length,
      0,
      `Expected zero repeated sentence items across consecutive Mixed Retrieval sessions, got: ${repeatedSentenceIds.join(', ')}`
    );
  });

  it('Suspended sentence records are excluded from due state and Weakness Clinic leeches', () => {
    const sample = ALL_SENTENCES[0];
    const suspendedLeech = {
      sentenceId: sample.id,
      repetitions: 0,
      intervalDays: 1,
      easeFactor: 1.4,
      dueDate: '2026-01-01',
      lastReviewedDate: '2025-12-31',
      firstStudiedDate: '2025-12-20',
      totalReviews: 5,
      lapses: 3,
      lastGrade: 'again' as const,
      suspended: true,
      gradeHistory: [
        { date: '2025-12-30', grade: 'again' as const, intervalDays: 1 },
        { date: '2025-12-31', grade: 'again' as const, intervalDays: 1 },
      ],
    };

    assert.notEqual(classifyCardState(suspendedLeech, '2026-12-04'), 'due');

    const leeches = getLeechAndDifficultSentences(
      [sample],
      { [sample.id]: suspendedLeech },
      '2026-12-04'
    );
    assert.equal(leeches.length, 0);
  });

  it('Milestone badges ignore reading position-only stubs (attempts: 0) and stay consistent with unlock state', () => {
    const state = createInitialAppState();
    const readingAssessments = (state.readingAssessments = state.readingAssessments || {});
    for (let i = 1; i <= 10; i++) {
      readingAssessments[`stub-reading-${i}`] = {
        readingId: `stub-reading-${i}`,
        completedDate: '2026-12-04',
        score: 0,
        bestScore: 0,
        totalQuestions: 3,
        passed: false,
        attempts: 0,
        lastBlockIndex: 2,
      };
    }

    const badgesWithStubs = getMilestoneBadges(state, ALL_SENTENCES, '2026-12-04', 'en');
    const firstBadge = badgesWithStubs.find((b) => b.id === 'dialogue-reader-1')!;
    const tenBadge = badgesWithStubs.find((b) => b.id === 'dialogue-reader-10')!;

    assert.equal(firstBadge.unlocked, false);
    assert.equal(firstBadge.progressText, '0 / 1 reading');
    assert.equal(tenBadge.unlocked, false);
    assert.equal(tenBadge.progressText, '0 / 10 readings');

    // Now pass one real reading
    readingAssessments['real-reading-1'] = {
      readingId: 'real-reading-1',
      completedDate: '2026-12-04',
      score: 3,
      bestScore: 3,
      totalQuestions: 3,
      passed: true,
      attempts: 1,
    };
    const badgesAfterPass = getMilestoneBadges(state, ALL_SENTENCES, '2026-12-04', 'en');
    const firstAfter = badgesAfterPass.find((b) => b.id === 'dialogue-reader-1')!;
    assert.equal(firstAfter.unlocked, true);
    assert.equal(firstAfter.progressText, '1 / 1 reading');
  });

  it('scheduleSentenceReview records forwarded eventId for idempotency', () => {
    const rec = scheduleSentenceReview(undefined, 'a11-u01-01', 'good', '2026-12-04', 'sr::s1::a1');
    assert.equal(rec.lastEventId, 'sr::s1::a1');
  });

  it('Storage validation strips malformed checkpoints, rejects invalid calendar dates, preserves legacy bridge toggle, and localizes errors', () => {
    const legacyBackup = {
      version: 2,
      settings: {
        showKoreanBridge: false,
      },
      records: {},
      dailyLogs: {
        '2026-02-28': {
          date: '2026-02-28',
          newStudiedCount: 2,
          reviewsCompletedCount: 3,
          practiceCount: 1,
          grades: { again: 0, hard: 0, good: 5, easy: 0 },
        },
        '2026-99-99': {
          date: '2026-99-99',
          newStudiedCount: 9,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 9, easy: 0 },
        },
        '2026-02-30': {
          date: '2026-02-30',
          newStudiedCount: 1,
          reviewsCompletedCount: 0,
          practiceCount: 0,
          grades: { again: 0, hard: 0, good: 1, easy: 0 },
        },
      },
      sessionCheckpoints: {
        bad1: 'not-an-object',
        bad2: { id: 'bad2', kind: 'invalid_kind', titleEn: 'Nope', titleKo: 'Nope' },
        bad3: { id: 'bad3', kind: 'study' }, // missing titles
        good1: {
          id: 'active-study',
          kind: 'study',
          updatedAt: '2026-12-04T00:00:00.000Z',
          titleEn: 'A1.1 flashcard (1/5)',
          titleKo: 'A1.1 학습 세션 (1/5)',
          currentIndex: -3,
        },
      },
    };

    const res = validateAndNormalizeStateObject(legacyBackup, 'en');
    assert.equal(res.valid, true);
    assert.ok(res.state);
    assert.equal(res.state.settings.showKoreanBridge, false);
    assert.equal(res.state.settings.showLanguageBridge, false);

    assert.ok(res.state.dailyLogs['2026-02-28']);
    assert.equal(res.state.dailyLogs['2026-99-99'], undefined);
    assert.equal(res.state.dailyLogs['2026-02-30'], undefined);

    assert.equal(res.state.sessionCheckpoints?.['bad1'], undefined);
    assert.equal(res.state.sessionCheckpoints?.['bad2'], undefined);
    assert.equal(res.state.sessionCheckpoints?.['bad3'], undefined);
    const goodCp = res.state.sessionCheckpoints?.['good1'] as Record<string, unknown>;
    assert.ok(goodCp);
    assert.equal(goodCp.currentIndex, 0);

    const badJsonKo = validateAndParseBackupJson('{invalid', 'ko');
    assert.equal(badJsonKo.valid, false);
    assert.match(badJsonKo.error || '', /JSON 구문/);

    const badJsonDe = validateAndParseBackupJson('{invalid', 'de');
    assert.equal(badJsonDe.valid, false);
    assert.match(badJsonDe.error || '', /Ungültige JSON-Syntax/);
  });

  it('validateUiDictionaries passes cleanly with zero unlocalized DE/KO keys', () => {
    const check = validateUiDictionaries();
    assert.equal(
      check.valid,
      true,
      `Expected validateUiDictionaries() to pass, got errors: ${check.errors.join('; ')}`
    );
  });

  it('buildContrastiveGrammarDrills reacts to active locale (EN / KO / DE)', () => {
    const enDrills = buildContrastiveGrammarDrills('ALL', 'en');
    const koDrills = buildContrastiveGrammarDrills('ALL', 'ko');
    const deDrills = buildContrastiveGrammarDrills('ALL', 'de');

    assert.ok(enDrills.length > 0);
    assert.equal(enDrills.length, koDrills.length);
    assert.equal(enDrills.length, deDrills.length);
    assert.notEqual(enDrills[0].koreanContrast, koDrills[0].koreanContrast);
    assert.notEqual(enDrills[0].koreanContrast, deDrills[0].koreanContrast);
  });

  it('Audio and microphone recorder errors respect active EN / KO / DE language', async () => {
    let audioErrKo = '';
    setAudioUiLanguage('ko');
    speakJapaneseSentence('こんにちは', 1.0, undefined, undefined, (msg) => {
      audioErrKo = msg;
    });
    await Promise.resolve(); // Audio generation wrapper delivers callbacks asynchronously.
    assert.match(audioErrKo, /음성 합성/);

    let audioErrDe = '';
    speakJapaneseSentence(
      'こんにちは',
      1.0,
      undefined,
      undefined,
      (msg) => {
        audioErrDe = msg;
      },
      undefined,
      'de'
    );
    await Promise.resolve();
    assert.match(audioErrDe, /Sprachsynthese/);
    setAudioUiLanguage('en');

    let micErrKo = '';
    await startLocalMicRecording(
      () => {},
      (msg) => {
        micErrKo = msg;
      },
      'ko'
    );
    assert.match(micErrKo, /마이크 녹음/);

    let micErrDe = '';
    await startLocalMicRecording(
      () => {},
      (msg) => {
        micErrDe = msg;
      },
      'de'
    );
    assert.match(micErrDe, /Mikrofonaufnahme/);
  });
});
