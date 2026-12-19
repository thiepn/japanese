import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_KANA_INVENTORY,
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import { formatMeaning, getLocalizationKeys, pickLocalized, t, tr } from '../i18n';
import { runContentValidation } from './validator';
import { countMorae, segmentMorae } from './mora';
import { evaluateExerciseAnswer, normalizeAnswer } from './evaluator';
import {
  buildIndependentRetrievalExercise,
  buildLessonExerciseSequence,
  buildRecognitionExercise,
  buildSoundToScriptExercise,
  createSeededRng,
} from './exerciseEngine';
import {
  applyScheduledReview,
  createMemoryTarget,
  estimateRetrievability,
  evaluateSchedulingEligibility,
  formatIntervalDuration,
  isTargetDue,
  isTargetOverdue,
  previewTargetRatings,
  toLocalDateKey,
  undoScheduledReview,
} from './fsrsEngine';
import { buildAdaptiveSessionExercises, buildDailyRecommendation } from './planner';
import { computeObjectiveReadiness, generateAssessmentExercises } from './assessments';
import {
  createPortableBackup,
  mergeBackupIntoSnapshot,
  parseAndValidateBackup,
} from '../services/backup';
import { createEmptySnapshot, DEFAULT_SETTINGS } from '../services/storage';
import {
  buildCompanionDeepLink,
  buildCompanionQueryUrl,
  buildCompanionResumeUrl,
  buildCompanionUrl,
  DEFAULT_COMPANION_CONFIG,
  isSafeCompanionUrl,
  normalizeCompanionConfig,
  resolveCompanionBaseUrl,
  THIRD_PARTY_SOURCES,
} from '../data/ecosystem';
import {
  CURATED_CONFUSION_GROUPS,
  CURRICULUM_LESSONS,
  PRONUNCIATION_LESSONS,
  WRITING_INTRO_SECTIONS,
} from '../data/curriculum';
import {
  ALL_CORPUS_ITEMS,
  KATAKANA_THEMES,
  PRONUNCIATION_EXAMPLES,
} from '../data/corpus';
import {
  createFlashcardSession,
  flipCurrentFlashcard,
  getFlashcardSummary,
  gradeCurrentFlashcard,
  mergeFlashcardDecks,
  removeFlashcardDeckFromList,
  resolveFlashcardPresetIds,
  undoLastFlashcardAction,
  upsertFlashcardDeckInList,
} from './flashcards';
import {
  buildKanaRainPool,
  buildShiritoriChoices,
  buildWordleShareText,
  convertRomajiToKana,
  evaluateWordleGuess,
  extractShiritoriLinkMora,
  getDailyChallengeSeed,
  getGameHighStats,
  getShiritoriDictionary,
  getWordleWordPool,
  matchKanaRainInput,
  mergeWordleKeyboardStates,
  pickShiritoriPartnerMove,
  pickShiritoriStarter,
  pickWordleTarget,
  scoreKanaRainHit,
  validateShiritoriPlayerInput,
} from './arcadeGames';
import {
  computeLoggedMinutes,
  parseHashRoute,
  serializeHashRoute,
} from './router';
import {
  addCaptureItemToList,
  addLookupToHistory,
  clearCompletedCapturesFromList,
  MAX_RECENT_LOOKUPS,
  mergeHubWorkspaces,
  normalizeHubWidgets,
  removeCaptureItemFromList,
  selectDailySpotlight,
  toggleCaptureItemDoneInList,
} from './hubWorkspace';

test('1. Exact canonical kana inventory, corpus counts, KanjiVG coverage & EN/KO/DE localization parity', () => {
  const report = runContentValidation(getLocalizationKeys());
  assert.equal(report.valid, true, `Validation errors:\n${report.errors.join('\n')}`);
  assert.equal(report.inventoryCounts.basicHiragana, 46);
  assert.equal(report.inventoryCounts.basicKatakana, 46);
  assert.equal(report.inventoryCounts.modifiedHiragana, 25);
  assert.equal(report.inventoryCounts.modifiedKatakana, 25);
  assert.equal(report.inventoryCounts.yoonHiragana, 33);
  assert.equal(report.inventoryCounts.yoonKatakana, 33);
  assert.equal(report.inventoryCounts.totalCoreUnits, 208);
  assert.equal(report.inventoryCounts.essentialExtendedKatakana, 14);
  assert.equal(report.inventoryCounts.kanjiVgCovered, 161);

  assert.ok(report.corpusCounts.uniqueHiraganaWords >= 200, `Expected >=200 hiragana words, got ${report.corpusCounts.uniqueHiraganaWords}`);
  assert.ok(report.corpusCounts.uniqueKatakanaWords >= 200, `Expected >=200 katakana words, got ${report.corpusCounts.uniqueKatakanaWords}`);
  assert.ok(report.corpusCounts.pronunciationExamples >= 100);
  assert.ok(report.corpusCounts.shortExpressions >= 100);
  assert.ok(report.corpusCounts.mixedReadings >= 60);
  assert.ok(report.corpusCounts.practicalChallenges >= 30);
});

test('2. Japanese mora segmentation & counting handles yoon, sokuon, choonpu, nasal n & extended katakana', () => {
  assert.deepEqual(segmentMorae('きゃ'), ['きゃ']);
  assert.equal(countMorae('きゃ'), 1);

  assert.deepEqual(segmentMorae('きや'), ['き', 'や']);
  assert.equal(countMorae('きや'), 2);

  assert.deepEqual(segmentMorae('きって'), ['き', 'っ', 'て']);
  assert.equal(countMorae('きって'), 3);

  assert.deepEqual(segmentMorae('がっこう'), ['が', 'っ', 'こ', 'う']);
  assert.equal(countMorae('がっこう'), 4);

  assert.deepEqual(segmentMorae('スーパー'), ['ス', 'ー', 'パ', 'ー']);
  assert.equal(countMorae('スーパー'), 4);

  assert.equal(countMorae('びょういん'), 4);
  assert.equal(countMorae('びよういん'), 5);
  assert.equal(countMorae('パーティー'), 4);
  assert.equal(countMorae('コーヒー'), 4);
});

test('3. Answer evaluation handles NFC decomposed dakuten, Hepburn aliases, script sensitivity, vowel length & merged じ/ぢ', () => {
  const rng = createSeededRng(7);

  // Decomposed dakuten (か + combining dakuten \u3099) matches precomposed が
  const gaKana = KANA_BY_ID['hira:ga'];
  const gaEx = buildSoundToScriptExercise(gaKana, 'test', rng, 'typed_input');
  const decomposedGa = 'か\u3099';
  assert.equal(normalizeAnswer(decomposedGa), 'が');
  const gaRes = evaluateExerciseAnswer({ exercise: gaEx, rawInput: decomposedGa, hintsUsed: [] });
  assert.equal(gaRes.outcome, 'correct');

  // Script sensitivity: Katakana ガ must NOT pass when Hiragana が is required
  const wrongScriptRes = evaluateExerciseAnswer({ exercise: gaEx, rawInput: 'ガ', hintsUsed: [] });
  assert.equal(wrongScriptRes.outcome, 'incorrect');
  assert.equal(wrongScriptRes.confusedWithKanaId, 'kata:ga');

  // Accepted Hepburn / Kunrei aliases (shi & si, fu & hu, tsu & tu)
  const shiEx = buildIndependentRetrievalExercise(KANA_BY_ID['hira:shi'], 'test', rng);
  assert.equal(evaluateExerciseAnswer({ exercise: shiEx, rawInput: 'shi', hintsUsed: [] }).outcome, 'correct');
  assert.equal(evaluateExerciseAnswer({ exercise: shiEx, rawInput: 'si', hintsUsed: [] }).outcome, 'correct');

  const fuEx = buildIndependentRetrievalExercise(KANA_BY_ID['hira:fu'], 'test', rng);
  assert.equal(evaluateExerciseAnswer({ exercise: fuEx, rawInput: 'hu', hintsUsed: [] }).outcome, 'correct');

  // Long vowel strictness: 'obasan' MUST NOT match 'obāsan'
  const longVowelEx = {
    ...shiEx,
    expectedAnswers: ['obāsan'],
  };
  assert.equal(evaluateExerciseAnswer({ exercise: longVowelEx, rawInput: 'obaasan', hintsUsed: [] }).outcome, 'correct');
  assert.equal(evaluateExerciseAnswer({ exercise: longVowelEx, rawInput: 'obasan', hintsUsed: [] }).outcome, 'incorrect');

  // Ambiguous merged じ/ぢ accepted as alternative when sound->script has no word context
  const jiEx = buildSoundToScriptExercise(KANA_BY_ID['hira:ji'], 'test', rng, 'typed_input');
  const altRes = evaluateExerciseAnswer({ exercise: jiEx, rawInput: 'ぢ', hintsUsed: [] });
  assert.equal(altRes.outcome, 'alternative_valid');

  // Assisted answer with revealed hint is marked 'assisted', never unaided 'correct'
  const assistedRes = evaluateExerciseAnswer({
    exercise: shiEx,
    rawInput: 'shi',
    hintsUsed: ['reveal'],
    hintRevealedAnswer: true,
  });
  assert.equal(assistedRes.outcome, 'assisted');
});

test('4. Genuine ts-fsrs v6.0.0 FSRS-6 lifecycle, elapsed time, overdue, evidence contract & true undo', async () => {
  const t0 = new Date('2026-06-01T09:00:00.000Z');
  const target = await createMemoryTarget('hira:a', 'character_to_sound', t0, 0.9);
  assert.equal(target.targetId, 'hira:a::character_to_sound');
  assert.equal(target.card.reps, 0);
  assert.equal(isTargetDue(target, t0), true);

  // Interval previews cover all 4 ratings (Again, Hard, Good, Easy)
  const previews = await previewTargetRatings(target, t0, 0.9);
  assert.equal(previews.length, 4);

  // Evidence contract: skipped never schedules; practice_no_schedule never schedules; wrong cannot pass
  const rng = createSeededRng(11);
  const recEx = buildRecognitionExercise(KANA_BY_ID['hira:a'], 'test', rng);
  assert.equal(recEx.establishesIndependentRetrieval, false);
  assert.equal(
    evaluateSchedulingEligibility({ exercise: recEx, outcome: 'skipped', modifySchedule: true, hintsUsed: [] }).eligible,
    false
  );
  assert.equal(
    evaluateSchedulingEligibility({ exercise: recEx, outcome: 'correct', modifySchedule: false, hintsUsed: [] }).eligible,
    false
  );
  assert.equal(
    evaluateSchedulingEligibility({ exercise: recEx, outcome: 'incorrect', modifySchedule: true, hintsUsed: [] }).suggestedRating,
    1
  );

  // Apply Good review via ts-fsrs v6
  const { updatedTarget, reviewEvent } = await applyScheduledReview({
    target,
    rating: 3,
    now: t0,
    sessionId: 'sess-1',
    exerciseFamily: 'independent_retrieval',
    evaluationMethod: 'deterministic',
    hintsUsed: [],
    outcome: 'correct',
    eventId: 'ev-001',
    establishesIndependentRetrieval: true,
  });
  assert.equal(updatedTarget.card.reps, 1);
  assert.equal(updatedTarget.independentCorrectCount, 1);
  assert.ok(updatedTarget.card.stability > 0);
  assert.equal(new Date(updatedTarget.card.dueAt).getTime() > t0.getTime(), true);

  // Check retrievability & overdue after 5 days elapsed without review
  const t5Days = new Date(t0.getTime() + 5 * 24 * 60 * 60 * 1000);
  const r = await estimateRetrievability(updatedTarget, t5Days, 0.9);
  assert.ok(r !== null && r > 0 && r < 1);
  assert.equal(isTargetOverdue(updatedTarget, t5Days), true);

  // True Undo restores exact prior scheduling state!
  const { restoredTarget, reversedEvent } = undoScheduledReview(updatedTarget, reviewEvent, t0);
  assert.equal(restoredTarget.card.reps, 0);
  assert.equal(restoredTarget.card.stability, 0);
  assert.equal(restoredTarget.card.dueAt, target.card.dueAt);
  assert.equal(restoredTarget.independentCorrectCount, 0);
  assert.equal(reversedEvent.undone, true);

  // Timezone-safe local date formatting
  assert.match(toLocalDateKey(t0), /^\d{4}-\d{2}-\d{2}$/);
});

test('5. Adaptive planner respects backlog catch-up, audio unavailability, optional handwriting & session purpose', async () => {
  const now = new Date('2026-06-10T10:00:00.000Z');
  const past = new Date('2026-06-01T10:00:00.000Z');
  const overdueTargets = [];
  for (let i = 0; i < 18; i++) {
    const k = ALL_KANA_INVENTORY[i];
    const t = await createMemoryTarget(k.id, 'character_to_sound', past, 0.9);
    overdueTargets.push(t);
  }
  const hwTarget = await createMemoryTarget('hira:a', 'handwriting', past, 0.9);

  const rec = buildDailyRecommendation({
    targets: [...overdueTargets, hwTarget],
    lessonProgress: {},
    confusions: [],
    settings: { ...DEFAULT_SETTINGS, includeHandwriting: false },
    now,
  });
  assert.equal(rec.isBacklog, true);
  assert.equal(rec.primaryPurpose, 'due_reviews');
  assert.equal(rec.dueCount, 18); // Handwriting target excluded when includeHandwriting=false

  // Listening session returns empty cleanly when audio is unavailable
  const noAudioListening = buildAdaptiveSessionExercises({
    purpose: 'listening',
    targets: overdueTargets,
    confusions: [],
    settings: DEFAULT_SETTINGS,
    audioAvailable: false,
    now,
    seed: 1,
  });
  assert.equal(noAudioListening.length, 0);

  // Delayed retention readiness is NOT granted on same-day recall
  const readiness = computeObjectiveReadiness({
    targets: overdueTargets.map((t) => ({
      ...t,
      independentCorrectCount: 2,
      firstIndependentRecallAt: now.toISOString(),
      lastIndependentRecallAt: now.toISOString(),
    })),
    assessments: [],
    now,
  });
  assert.equal(readiness.retainedFluency.achieved, false);
  assert.equal(readiness.retainedFluency.requirements[0].current, 0);
});

test('6. Portable backup export, strict validation, invalid rejection & deduplicated merge round-trip', async () => {
  const snap = createEmptySnapshot();
  snap.bookmarks = ['hira:a', 'kata:shi'];
  snap.notes = { 'hira:a': 'Apple shape' };
  const t0 = new Date('2026-06-01T00:00:00.000Z');
  const target = await createMemoryTarget('hira:a', 'character_to_sound', t0);
  const { updatedTarget, reviewEvent } = await applyScheduledReview({
    target,
    rating: 3,
    now: t0,
    sessionId: 's1',
    exerciseFamily: 'independent_retrieval',
    evaluationMethod: 'deterministic',
    hintsUsed: [],
    outcome: 'correct',
    eventId: 'ev-unique-1',
    establishesIndependentRetrieval: true,
  });
  snap.targets[updatedTarget.targetId] = updatedTarget;
  snap.reviewEvents = [reviewEvent];

  const backup = createPortableBackup(snap, t0);
  assert.equal(backup.includesAudioRecordings, false);

  const json = JSON.stringify(backup);
  const valid = parseAndValidateBackup(json);
  assert.equal(valid.ok, true);
  assert.equal(valid.preview?.reviewEventsCount, 1);
  assert.equal(valid.preview?.bookmarksCount, 2);

  // Deduplicated merge does not duplicate reviewEvent
  const merged = mergeBackupIntoSnapshot(snap, valid.envelope!);
  assert.equal(merged.reviewEvents.length, 1);

  // Invalid / malicious / wrong-app backups are safely rejected
  assert.equal(parseAndValidateBackup('{not json').ok, false);
  assert.equal(parseAndValidateBackup(JSON.stringify({ appId: 'other-app' })).ok, false);
  assert.equal(
    parseAndValidateBackup(JSON.stringify({ ...backup, backupFormatVersion: '99.0.0' })).ok,
    false
  );
});

test('7. Companion URL resolver, deep-links, UTF-8 query bridges & daily routine backup compatibility', () => {
  // Production hostname resolves root-relative paths cleanly
  assert.equal(
    resolveCompanionBaseUrl('kotoba', DEFAULT_COMPANION_CONFIG, 'japanese.thiepn.dev'),
    '/kotoba'
  );
  assert.equal(
    resolveCompanionBaseUrl('bunshou', DEFAULT_COMPANION_CONFIG, 'japanese.thiepn.dev'),
    '/bunshou'
  );

  // Non-production hostname falls back to full canonical production URL
  assert.equal(
    resolveCompanionBaseUrl('kotoba', DEFAULT_COMPANION_CONFIG, 'localhost'),
    'https://japanese.thiepn.dev/kotoba'
  );

  // Custom URL override works & unsafe protocols are rejected back to safe default
  const customCfg = normalizeCompanionConfig({
    kotobaBaseUrl: 'http://localhost:4100/kotoba/',
    bunshouBaseUrl: 'javascript:alert(1)',
    openMode: 'new_tab',
  });
  assert.equal(
    resolveCompanionBaseUrl('kotoba', customCfg, 'localhost'),
    'http://localhost:4100/kotoba'
  );
  assert.equal(
    resolveCompanionBaseUrl('bunshou', customCfg, 'localhost'),
    'https://japanese.thiepn.dev/bunshou'
  );

  // Deep-links & Japanese UTF-8 query URLs
  assert.equal(
    buildCompanionDeepLink('kotoba', 'kanji', DEFAULT_COMPANION_CONFIG, 'japanese.thiepn.dev'),
    '/kotoba/kanji'
  );
  assert.equal(
    buildCompanionQueryUrl('kotoba', 'あめ', DEFAULT_COMPANION_CONFIG, 'localhost'),
    'https://japanese.thiepn.dev/kotoba/dictionary?q=%E3%81%82%E3%82%81'
  );
  assert.equal(
    buildCompanionQueryUrl('bunshou', 'ありがとう', DEFAULT_COMPANION_CONFIG, 'japanese.thiepn.dev'),
    '/bunshou/sentences?q=%E3%81%82%E3%82%8A%E3%81%8C%E3%81%A8%E3%81%86'
  );

  // Daily routine logs & companionConfig round-trip + merge + v1 backup backward compatibility
  const baseSnap = createEmptySnapshot();
  baseSnap.dailyRoutineByDate['2026-06-10'] = {
    localDate: '2026-06-10',
    kotobaDone: true,
    kotobaMinutes: 15,
    kotobaLastLaunchedAt: '2026-06-10T08:00:00.000Z',
    bunshouDone: false,
    bunshouMinutes: 0,
    updatedAt: '2026-06-10T08:00:00.000Z',
  };
  baseSnap.settings.companionConfig = customCfg;

  const exported = createPortableBackup(baseSnap, new Date('2026-06-10T09:00:00.000Z'));
  const parsed = parseAndValidateBackup(JSON.stringify(exported));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.dailyRoutineByDate?.['2026-06-10']?.kotobaMinutes, 15);
  assert.equal(parsed.envelope?.data.settings.companionConfig?.openMode, 'new_tab');

  // Merging with a local snapshot that has Bunshō logged on the same day keeps both
  const localSnap = createEmptySnapshot();
  localSnap.dailyRoutineByDate['2026-06-10'] = {
    localDate: '2026-06-10',
    kotobaDone: false,
    kotobaMinutes: 0,
    bunshouDone: true,
    bunshouMinutes: 20,
    bunshouLastLaunchedAt: '2026-06-10T09:30:00.000Z',
    updatedAt: '2026-06-10T09:30:00.000Z',
  };
  const merged = mergeBackupIntoSnapshot(localSnap, parsed.envelope!);
  assert.equal(merged.dailyRoutineByDate['2026-06-10'].kotobaDone, true);
  assert.equal(merged.dailyRoutineByDate['2026-06-10'].kotobaMinutes, 15);
  assert.equal(merged.dailyRoutineByDate['2026-06-10'].bunshouDone, true);
  assert.equal(merged.dailyRoutineByDate['2026-06-10'].bunshouMinutes, 20);

  // Legacy v1 backup without dailyRoutineByDate or companionConfig still parses & hydrates cleanly
  const legacyRaw = JSON.parse(JSON.stringify(exported));
  delete legacyRaw.data.dailyRoutineByDate;
  delete legacyRaw.data.settings.companionConfig;
  const parsedLegacy = parseAndValidateBackup(JSON.stringify(legacyRaw));
  assert.equal(parsedLegacy.ok, true);
  assert.equal(parsedLegacy.envelope?.data.settings.companionConfig.openMode, 'same_tab');
});

test('8. Hash router round-trip, legacy normalization, resume-last-section persistence & study timer rounding', () => {
  // Canonical hash parsing & serialization
  assert.deepEqual(parseHashRoute(''), { route: 'hub', academyTab: 'curriculum', progressTab: 'analytics' });
  assert.deepEqual(parseHashRoute('#hub'), { route: 'hub', academyTab: 'curriculum', progressTab: 'analytics' });
  assert.deepEqual(parseHashRoute('#kana/practice'), {
    route: 'academy',
    academyTab: 'practice',
    progressTab: 'analytics',
  });
  assert.deepEqual(parseHashRoute('#progress/settings'), {
    route: 'progress',
    academyTab: 'curriculum',
    progressTab: 'settings',
  });

  assert.equal(serializeHashRoute('hub', 'curriculum', 'analytics'), '#hub');
  assert.equal(serializeHashRoute('academy', 'practice', 'analytics'), '#kana/practice');
  assert.equal(serializeHashRoute('academy', 'reading', 'analytics'), '#kana/reading');
  assert.equal(serializeHashRoute('progress', 'curriculum', 'settings'), '#progress/settings');
  assert.equal(serializeHashRoute('charts', 'curriculum', 'analytics'), '#kana/charts');
  assert.equal(serializeHashRoute('games', 'curriculum', 'analytics'), '#kana/practice');

  // Legacy route normalization preserves deep-link intent
  assert.equal(parseHashRoute('#charts').academyTab, 'charts');
  assert.equal(parseHashRoute('#games').academyTab, 'practice');
  assert.equal(parseHashRoute('#kana/games').academyTab, 'practice');

  const katakanaLabRoute = parseHashRoute('#kana/katakana_lab');
  assert.equal(katakanaLabRoute.route, 'academy');
  assert.equal(katakanaLabRoute.academyTab, 'reading');
  assert.equal(katakanaLabRoute.readingHint, 'katakana_lab');

  const introRoute = parseHashRoute('#kana/intro');
  assert.equal(introRoute.route, 'academy');
  assert.equal(introRoute.academyTab, 'curriculum');
  assert.equal(introRoute.openWritingGuide, true);

  // Resume-last-section normalization & URL building
  const resumedCfg = normalizeCompanionConfig({
    lastKotobaSection: 'kanji',
    lastBunshouSection: 'grammar',
  });
  assert.equal(resumedCfg.lastKotobaSection, 'kanji');
  assert.equal(resumedCfg.lastBunshouSection, 'grammar');
  assert.equal(
    buildCompanionResumeUrl('kotoba', resumedCfg, 'japanese.thiepn.dev'),
    '/kotoba/kanji'
  );
  assert.equal(
    buildCompanionResumeUrl('bunshou', resumedCfg, 'localhost'),
    'https://japanese.thiepn.dev/bunshou/grammar'
  );

  // Invalid section keys are safely stripped
  const sanitizedCfg = normalizeCompanionConfig({
    lastKotobaSection: 'nonexistent' as unknown as 'kanji',
    lastBunshouSection: 'invalid' as unknown as 'grammar',
  });
  assert.equal(sanitizedCfg.lastKotobaSection, undefined);
  assert.equal(sanitizedCfg.lastBunshouSection, undefined);
  assert.equal(
    buildCompanionResumeUrl('kotoba', sanitizedCfg, 'japanese.thiepn.dev'),
    '/kotoba'
  );

  // Backup export/import preserves lastKotobaSection & lastBunshouSection
  const snap = createEmptySnapshot();
  snap.settings.companionConfig = resumedCfg;
  const exported = createPortableBackup(snap, new Date('2026-06-12T10:00:00.000Z'));
  const parsed = parseAndValidateBackup(JSON.stringify(exported));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.settings.companionConfig.lastKotobaSection, 'kanji');
  assert.equal(parsed.envelope?.data.settings.companionConfig.lastBunshouSection, 'grammar');

  // Study timer minute rounding: 0 -> 0, any >0 -> at least 1, standard nearest-minute rounding above 1 min
  assert.equal(computeLoggedMinutes(0), 0);
  assert.equal(computeLoggedMinutes(5_000), 1);
  assert.equal(computeLoggedMinutes(89_000), 1);
  assert.equal(computeLoggedMinutes(90_000), 2);
  assert.equal(computeLoggedMinutes(900_000), 15);
});

test('9. German (de) localization parity, helpers, FSRS duration formatting & backup persistence', () => {
  const keys = getLocalizationKeys();
  assert.equal(keys.deKeys.length, keys.enKeys.length);
  assert.equal(keys.koKeys.length, keys.enKeys.length);

  assert.equal(t('de', 'hub.headline'), 'Japanisch Lern-Hub');
  assert.equal(tr('de', 'Start', '시작', 'Starten'), 'Starten');
  assert.equal(pickLocalized('de', { en: 'Hello', ko: '안녕', de: 'Hallo' }), 'Hallo');
  assert.equal(pickLocalized('de', { en: 'Fallback', ko: '대체' }), 'Fallback');
  assert.equal(formatMeaning({ en: 'rain', ko: '비', de: 'Regen' }, 'de'), 'Regen');
  assert.equal(formatMeaning({ en: 'rain', ko: '비' }, 'de'), 'rain');

  const baseNow = new Date('2026-06-15T10:00:00.000Z');
  const dMin = formatIntervalDuration(baseNow, new Date(baseNow.getTime() + 600_000));
  assert.equal(dMin.de, '10 Min.');
  const dDay = formatIntervalDuration(baseNow, new Date(baseNow.getTime() + 3 * 24 * 60 * 60 * 1000));
  assert.equal(dDay.de, '3 T.');

  // Backup round-trip preserves locale='de' & translationDisplay='de'
  const snap = createEmptySnapshot();
  snap.settings.locale = 'de';
  snap.settings.translationDisplay = 'de';
  const exported = createPortableBackup(snap, new Date('2026-06-15T10:00:00.000Z'));
  const parsed = parseAndValidateBackup(JSON.stringify(exported));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.settings.locale, 'de');
  assert.equal(parsed.envelope?.data.settings.translationDisplay, 'de');
});

test('10. Hub workbench: lookup history cap/dedupe, capture inbox CRUD, deterministic spotlight & backup merge', () => {
  // Deterministic spotlight + German gloss + shuffle
  const spotA1 = selectDailySpotlight('2026-11-20', 0);
  const spotA2 = selectDailySpotlight('2026-11-20', 0);
  const spotNext = selectDailySpotlight('2026-11-20', 1);
  assert.equal(spotA1.word.id, spotA2.word.id);
  assert.notEqual(spotA1.word.id, spotNext.word.id);
  assert.ok(spotA1.meaningDe.length > 0);
  assert.ok(spotA1.morae.length >= 1);

  // Lookup history deduplication & cap
  let lookups = addLookupToHistory([], 'あめ', 'kotoba', new Date('2026-11-20T10:00:00Z'));
  lookups = addLookupToHistory(lookups, '食べる', 'bunshou', new Date('2026-11-20T10:01:00Z'));
  lookups = addLookupToHistory(lookups, 'あめ', 'bunshou', new Date('2026-11-20T10:02:00Z'));
  assert.equal(lookups.length, 2);
  assert.equal(lookups[0].query, 'あめ');
  assert.equal(lookups[0].target, 'bunshou');

  for (let i = 0; i < 20; i++) {
    lookups = addLookupToHistory(lookups, `word-${i}`, 'kotoba', new Date(2026, 10, 20, 10, i));
  }
  assert.equal(lookups.length, MAX_RECENT_LOOKUPS);

  // Capture inbox CRUD
  let captures = addCaptureItemToList([], '天気予報', 'kotoba', 'weather forecast', new Date('2026-11-20T10:00:00Z'));
  captures = addCaptureItemToList(captures, '〜てみる', 'bunshou', undefined, new Date('2026-11-20T10:01:00Z'));
  assert.equal(captures.length, 2);
  assert.equal(captures[0].done, false);

  captures = toggleCaptureItemDoneInList(captures, captures[0].id, new Date('2026-11-20T10:02:00Z'));
  assert.equal(captures[0].done, true);
  captures = clearCompletedCapturesFromList(captures);
  assert.equal(captures.length, 1);
  assert.equal(captures[0].text, '天気予報');
  captures = removeCaptureItemFromList(captures, captures[0].id);
  assert.equal(captures.length, 0);

  // Widget visibility normalization
  const widgets = normalizeHubWidgets({ dailySpotlight: false });
  assert.equal(widgets.quickLookup, true);
  assert.equal(widgets.captureInbox, true);
  assert.equal(widgets.dailySpotlight, false);
  assert.equal(widgets.todayRoutine, true);

  // Portable backup round-trip & merge with hubWorkspace + hubWidgets
  const snapA = createEmptySnapshot();
  snapA.settings.hubWidgets = normalizeHubWidgets({ todayRoutine: false });
  snapA.hubWorkspace.recentLookups = addLookupToHistory([], '桜', 'kotoba', new Date('2026-11-20T09:00:00Z'));
  snapA.hubWorkspace.captureItems = addCaptureItemToList([], '頑張る', 'kotoba', undefined, new Date('2026-11-20T09:00:00Z'));
  snapA.hubWorkspace.scratchpad = '明日は雨です。';

  const exported = createPortableBackup(snapA, new Date('2026-11-20T12:00:00Z'));
  const parsed = parseAndValidateBackup(JSON.stringify(exported));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.settings.hubWidgets?.todayRoutine, false);
  assert.equal(parsed.envelope?.data.hubWorkspace?.captureItems[0]?.text, '頑張る');
  assert.equal(parsed.envelope?.data.hubWorkspace?.scratchpad, '明日は雨です。');

  const snapB = createEmptySnapshot();
  snapB.hubWorkspace.captureItems = addCaptureItemToList([], '図書館', 'kotoba', undefined, new Date('2026-11-20T08:00:00Z'));
  const merged = mergeBackupIntoSnapshot(snapB, parsed.envelope!);
  assert.equal(merged.hubWorkspace.captureItems.length, 2);
  assert.equal(merged.hubWorkspace.recentLookups.length, 1);
  assert.equal(merged.hubWorkspace.scratchpad, '明日は雨です。');

  // Direct merge helper preserves non-empty current scratchpad
  const directMerged = mergeHubWorkspaces(
    { ...snapA.hubWorkspace, scratchpad: 'Local note' },
    { ...snapA.hubWorkspace, scratchpad: 'Incoming note' }
  );
  assert.equal(directMerged.scratchpad, 'Local note');
});

test('11. Weakness drill honors customKanaIds, Reading has no duplicate words & Listening excludes homophones (wo/di/du)', async () => {
  const now = new Date('2026-06-20T10:00:00.000Z');
  const customGroup = ['kata:shi', 'kata:tsu', 'kata:so', 'kata:n'];

  // Weakness session with customKanaIds only drills the requested confusion group
  const weaknessItems = buildAdaptiveSessionExercises({
    purpose: 'weakness',
    targets: [],
    confusions: [],
    settings: DEFAULT_SETTINGS,
    audioAvailable: true,
    customKanaIds: customGroup,
    maxItems: 12,
    now,
    seed: 42,
  });
  assert.ok(weaknessItems.length > 0);
  for (const item of weaknessItems) {
    assert.ok(
      customGroup.includes(item.kanaId),
      `Expected custom weakness item to be in ${customGroup.join(',')}, got ${item.kanaId}`
    );
  }

  // Reading session never duplicates the same word prompt within one run
  const readingItems = buildAdaptiveSessionExercises({
    purpose: 'reading',
    targets: [],
    confusions: [],
    settings: DEFAULT_SETTINGS,
    audioAvailable: true,
    maxItems: 15,
    now,
    seed: 99,
  });
  const readingPrompts = readingItems.map((i) => i.promptMain);
  assert.equal(new Set(readingPrompts).size, readingPrompts.length);

  // Listening session & listening assessment never prompt ambiguous homophones (wo, di, du)
  const homophoneIds = new Set(['hira:wo', 'kata:wo', 'hira:di', 'hira:du', 'kata:di', 'kata:du']);
  const allTargets = await Promise.all(
    ['hira:wo', 'kata:wo', 'hira:di', 'hira:du', 'kata:di', 'kata:du', 'hira:a', 'hira:i', 'hira:u', 'hira:e', 'hira:o'].map(
      (id) => createMemoryTarget(id, 'character_to_sound', now)
    )
  );
  const listeningItems = buildAdaptiveSessionExercises({
    purpose: 'listening',
    targets: allTargets,
    confusions: [],
    settings: DEFAULT_SETTINGS,
    audioAvailable: true,
    maxItems: 12,
    now,
    seed: 7,
  });
  assert.ok(listeningItems.length > 0);
  for (const item of listeningItems) {
    assert.equal(homophoneIds.has(item.kanaId), false, `Homophone ${item.kanaId} should not appear in listening`);
  }

  const listeningAssessment = generateAssessmentExercises({
    scope: 'listening',
    audioAvailable: true,
    seed: 7,
  });
  assert.ok(listeningAssessment.length > 0);
  for (const item of listeningAssessment) {
    assert.equal(homophoneIds.has(item.kanaId), false, `Homophone ${item.kanaId} should not appear in listening assessment`);
  }
});

test('12. Large lessons (Dakuten 25, Yoon 33) smart-rotate unlearned units first across runs', () => {
  const dakutenLesson = CURRICULUM_LESSONS.find((l) => l.introducedUnitIds.length === 25);
  assert.ok(dakutenLesson);

  // First run: introduces the first 10 unlearned units
  const run1 = buildLessonExerciseSequence({
    lessonId: dakutenLesson.id,
    introducedUnitIds: dakutenLesson.introducedUnitIds,
    reinforcementUnitIds: dakutenLesson.reinforcementUnitIds,
    exampleWordIds: dakutenLesson.exampleWordIds,
    knownKanaIds: new Set<string>(),
    audioAvailable: true,
    seed: 101,
  });
  const run1IntroIds = run1.filter((e) => e.family === 'discovery').map((e) => e.kanaId);
  assert.equal(run1IntroIds.length, 10);
  assert.deepEqual(run1IntroIds, dakutenLesson.introducedUnitIds.slice(0, 10));

  // Mark those 10 units as known; second run must pick the next 10 unlearned units
  const run2 = buildLessonExerciseSequence({
    lessonId: dakutenLesson.id,
    introducedUnitIds: dakutenLesson.introducedUnitIds,
    reinforcementUnitIds: dakutenLesson.reinforcementUnitIds,
    exampleWordIds: dakutenLesson.exampleWordIds,
    knownKanaIds: new Set<string>(run1IntroIds),
    audioAvailable: true,
    seed: 102,
  });
  const run2IntroIds = run2.filter((e) => e.family === 'discovery').map((e) => e.kanaId);
  assert.equal(run2IntroIds.length, 10);
  for (const id of run2IntroIds) {
    assert.equal(run1IntroIds.includes(id), false, `Run 2 should prioritize unlearned units, got already-learned ${id}`);
  }
});

test('13. Multi-syllable Kunrei/Hepburn romaji combinations & FSRS recognition undo safety', async () => {
  const rng = createSeededRng(15);
  const baseEx = buildIndependentRetrievalExercise(KANA_BY_ID['hira:shi'], 'test', rng);

  // Multi-syllable Kunrei variants: shichi -> siti, tsuchi -> tuti, chizu -> tizu
  const shichiEx = { ...baseEx, expectedAnswers: ['shichi'] };
  assert.equal(evaluateExerciseAnswer({ exercise: shichiEx, rawInput: 'siti', hintsUsed: [] }).outcome, 'correct');
  assert.equal(evaluateExerciseAnswer({ exercise: shichiEx, rawInput: 'sichi', hintsUsed: [] }).outcome, 'correct');

  const tsuchiEx = { ...baseEx, expectedAnswers: ['tsuchi'] };
  assert.equal(evaluateExerciseAnswer({ exercise: tsuchiEx, rawInput: 'tuti', hintsUsed: [] }).outcome, 'correct');

  // FSRS undo of a non-independent recognition review must NOT decrement prior independentCorrectCount
  const t0 = new Date('2026-06-01T09:00:00.000Z');
  const t1 = new Date('2026-06-02T09:00:00.000Z');
  const target = await createMemoryTarget('hira:a', 'character_to_sound', t0, 0.9);
  const first = await applyScheduledReview({
    target,
    rating: 3,
    now: t0,
    sessionId: 's1',
    exerciseFamily: 'independent_retrieval',
    evaluationMethod: 'deterministic',
    hintsUsed: [],
    outcome: 'correct',
    eventId: 'ev-ind-1',
    establishesIndependentRetrieval: true,
  });
  assert.equal(first.updatedTarget.independentCorrectCount, 1);

  const second = await applyScheduledReview({
    target: first.updatedTarget,
    rating: 3,
    now: t1,
    sessionId: 's2',
    exerciseFamily: 'character_recognition',
    evaluationMethod: 'deterministic',
    hintsUsed: [],
    outcome: 'correct',
    eventId: 'ev-rec-2',
    establishesIndependentRetrieval: false,
  });
  assert.equal(second.updatedTarget.independentCorrectCount, 1);
  assert.equal(second.reviewEvent.establishesIndependentRetrieval, false);

  const { restoredTarget } = undoScheduledReview(second.updatedTarget, second.reviewEvent, t1);
  assert.equal(restoredTarget.independentCorrectCount, 1);
});

test('14. Hardened backup sanitization strips prototype keys, drops corrupt targets & clamps settings, and companion URL blocks protocol-relative paths', () => {
  const snap = createEmptySnapshot();
  const backup = createPortableBackup(snap, new Date('2026-06-20T10:00:00.000Z'));

  // Craft malicious payload with __proto__ keys, corrupt target card, and out-of-range settings
  const rawObj = JSON.parse(JSON.stringify(backup));
  rawObj.data.settings.desiredRetention = 99;
  rawObj.data.settings.audioSpeed = -5;
  rawObj.data.settings.audioVolume = 4;
  rawObj.data.settings.locale = 'evil_locale';
  rawObj.data.targets['corrupt::bad'] = {
    targetId: 'corrupt::bad',
    kanaId: 'hira:a',
    skill: 'character_to_sound',
    card: { dueAt: 'not-a-date', stability: NaN, difficulty: 'bad', reps: -1 },
  };
  const poisonedJson = JSON.stringify(rawObj).replace(
    '"notes":{}',
    '"notes":{"__proto__":{"polluted":true},"hira:a":"Safe note"}'
  );

  const parsed = parseAndValidateBackup(poisonedJson);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.settings.desiredRetention, 0.97);
  assert.equal(parsed.envelope?.data.settings.audioSpeed, 0.65);
  assert.equal(parsed.envelope?.data.settings.audioVolume, 1);
  assert.equal(parsed.envelope?.data.settings.locale, 'en');
  assert.equal(parsed.envelope?.data.targets['corrupt::bad'], undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(parsed.envelope?.data.notes, '__proto__'), false);
  assert.equal(parsed.envelope?.data.notes['hira:a'], 'Safe note');

  // Companion URL validation & protocol-relative normalization
  assert.equal(isSafeCompanionUrl('https://japanese.thiepn.dev/kotoba'), true);
  assert.equal(isSafeCompanionUrl('/kotoba'), true);
  assert.equal(isSafeCompanionUrl('//evil.example.com'), false);
  assert.equal(isSafeCompanionUrl('javascript:alert(1)'), false);
  assert.equal(
    buildCompanionUrl('kotoba', DEFAULT_COMPANION_CONFIG, '//evil.com/path', 'japanese.thiepn.dev'),
    '/kotoba/evil.com/path'
  );
  assert.equal(
    buildCompanionUrl('kotoba', { ...DEFAULT_COMPANION_CONFIG, kotobaBaseUrl: '/' }, '/kanji', 'localhost'),
    '/kanji'
  );
});

test('15. Trilingual EN/KO/DE isolation has full coverage and zero Hangul leakage in English or German', () => {
  const HANGUL_RE = /[\uAC00-\uD7A3]/;

  // 1. Dictionary keys: EN and DE must never contain Hangul
  for (const key of getLocalizationKeys().enKeys as Parameters<typeof t>[1][]) {
    const enVal = t('en', key);
    const koVal = t('ko', key);
    const deVal = t('de', key);
    assert.ok(enVal.trim().length > 0, `Missing EN key: ${key}`);
    assert.ok(koVal.trim().length > 0, `Missing KO key: ${key}`);
    assert.ok(deVal.trim().length > 0, `Missing DE key: ${key}`);
    assert.equal(HANGUL_RE.test(enVal), false, `Hangul leaked into EN key ${key}: ${enVal}`);
    assert.equal(HANGUL_RE.test(deVal), false, `Hangul leaked into DE key ${key}: ${deVal}`);
  }

  // 2. Kana inventory: every unit has EN/KO/DE pronunciationNote, mnemonic, and sampleWord.meaning without Hangul in EN/DE
  for (const k of ALL_KANA_INVENTORY) {
    const locList = [k.pronunciationNote, k.mnemonic];
    if (k.sampleWord) locList.push(k.sampleWord.meaning);
    for (const locObj of locList) {
      assert.ok(locObj.en.trim().length > 0, `Missing EN text on kana ${k.id}`);
      assert.ok(locObj.ko.trim().length > 0, `Missing KO text on kana ${k.id}`);
      assert.ok((locObj.de ?? '').trim().length > 0, `Missing DE text on kana ${k.id}`);
      assert.equal(HANGUL_RE.test(locObj.en), false, `Hangul leaked into EN on kana ${k.id}`);
      assert.equal(HANGUL_RE.test(locObj.de ?? ''), false, `Hangul leaked into DE on kana ${k.id}`);
    }
  }

  // 3. Corpus items & katakana themes: 100% EN/KO/DE coverage, zero Hangul in EN/DE, and Korean pron notes actually localized
  for (const item of ALL_CORPUS_ITEMS) {
    assert.ok(item.meaning.en.trim().length > 0, `Missing EN meaning on ${item.id}`);
    assert.ok(item.meaning.ko.trim().length > 0, `Missing KO meaning on ${item.id}`);
    assert.ok((item.meaning.de ?? '').trim().length > 0, `Missing DE meaning on ${item.id}`);
    assert.equal(HANGUL_RE.test(item.meaning.en), false, `Hangul in EN meaning ${item.id}`);
    assert.equal(HANGUL_RE.test(item.meaning.de ?? ''), false, `Hangul in DE meaning ${item.id}`);
    if (item.note) {
      assert.ok((item.note.de ?? '').trim().length > 0, `Missing DE note on ${item.id}`);
      assert.equal(HANGUL_RE.test(item.note.en), false, `Hangul in EN note ${item.id}`);
      assert.equal(HANGUL_RE.test(item.note.de ?? ''), false, `Hangul in DE note ${item.id}`);
    }
  }
  for (const pe of PRONUNCIATION_EXAMPLES) {
    assert.ok(pe.note && HANGUL_RE.test(pe.note.ko), `Expected Korean pronunciation note on ${pe.id}`);
  }
  for (const theme of KATAKANA_THEMES) {
    assert.ok((theme.label.de ?? '').trim().length > 0, `Missing DE katakana theme ${theme.id}`);
  }

  // 4. Curriculum, pronunciation lessons, writing intro, confusion groups & provenance
  for (const l of CURRICULUM_LESSONS) {
    assert.ok((l.title.de ?? '').trim().length > 0);
    assert.ok((l.objective.de ?? '').trim().length > 0);
  }
  for (const pl of PRONUNCIATION_LESSONS) {
    assert.ok((pl.title.de ?? '').trim().length > 0);
    assert.ok(pl.deGuidance.trim().length > 0);
    assert.equal(HANGUL_RE.test(pl.enGuidance), false);
    assert.equal(HANGUL_RE.test(pl.deGuidance), false);
  }
  for (const sec of WRITING_INTRO_SECTIONS) {
    assert.ok((sec.title.de ?? '').trim().length > 0);
    assert.ok((sec.body.de ?? '').trim().length > 0);
  }
  for (const g of CURATED_CONFUSION_GROUPS) {
    assert.ok((g.title.de ?? '').trim().length > 0);
    assert.ok((g.distinctionTip.de ?? '').trim().length > 0);
  }
  for (const src of THIRD_PARTY_SOURCES) {
    assert.ok((src.usage.de ?? '').trim().length > 0);
  }

  // 5. formatMeaning strictly isolates EN, KO, and DE even when translationDisplay === 'both'
  const sampleMeaning = { en: 'sky', ko: '하늘', de: 'Himmel' };
  assert.equal(formatMeaning(sampleMeaning, 'both', 'en'), 'sky');
  assert.equal(formatMeaning(sampleMeaning, 'both', 'de'), 'Himmel');
  assert.equal(formatMeaning(sampleMeaning, 'both', 'ko'), '하늘');
  assert.equal(pickLocalized('de', sampleMeaning), 'Himmel');
  assert.equal(tr('de', 'Yes', '네', 'Ja'), 'Ja');
});

test('16. Flashcard engine, preset resolution, smart re-queue, undo, saved deck backup/merge & routing', () => {
  // 1. Routing
  assert.deepEqual(parseHashRoute('#kana/flashcards'), {
    route: 'academy',
    academyTab: 'flashcards',
    progressTab: 'analytics',
  });
  assert.deepEqual(parseHashRoute('#flashcards'), {
    route: 'academy',
    academyTab: 'flashcards',
    progressTab: 'analytics',
  });
  assert.equal(serializeHashRoute('academy', 'flashcards', 'analytics'), '#kana/flashcards');

  // 2. Presets & Smart Filters
  assert.equal(
    resolveFlashcardPresetIds('basic_hiragana', { bookmarks: [], targets: {}, confusions: {} }).length,
    46
  );
  assert.equal(
    resolveFlashcardPresetIds('all_core', { bookmarks: [], targets: {}, confusions: {} }).length,
    208
  );
  assert.deepEqual(
    resolveFlashcardPresetIds('bookmarked', {
      bookmarks: ['hira:a', 'invalid:id', 'kata:shi'],
      targets: {},
      confusions: {},
    }),
    ['hira:a', 'kata:shi']
  );

  // 3. Extended Katakana gracefully adapts when Hira->Kata is requested
  const extSession = createFlashcardSession({
    kanaIds: [EXTENDED_KATAKANA[0].id],
    deckTitle: 'Ext Test',
    options: {
      direction: 'hira_to_kata',
      fontMode: 'random',
      shuffle: false,
      autoplayAudio: false,
      syncFsrs: false,
    },
    audioAvailable: true,
    seed: 7,
    nowMs: 1000,
  });
  assert.equal(extSession.queue.length, 1);
  assert.equal(extSession.queue[0].direction, 'kana_to_sound');
  assert.equal(extSession.queue[0].adaptedFromRequested, true);
  assert.ok(['sans', 'serif', 'brush'].includes(extSession.queue[0].fontStyle));

  // 4. Flip, Still Learning smart re-queue (2-4 ahead), Undo with FSRS event ID, and Mastery Summary
  let sess = createFlashcardSession({
    kanaIds: ['hira:a', 'hira:i', 'hira:u', 'hira:e', 'hira:o'],
    deckTitle: 'Vowels',
    options: {
      direction: 'kana_to_sound',
      fontMode: 'sans',
      shuffle: false,
      autoplayAudio: false,
      syncFsrs: true,
    },
    audioAvailable: true,
    seed: 42,
    nowMs: 10_000,
  });
  assert.equal(sess.isFlipped, false);
  sess = flipCurrentFlashcard(sess);
  assert.equal(sess.isFlipped, true);
  assert.equal(sess.totalFlips, 1);

  // Mark hira:a as Still Learning -> should re-queue 2 cards ahead (after i and u, at index 2)
  sess = gradeCurrentFlashcard(sess, 'learning', 'rev_fc_1');
  assert.equal(sess.isFlipped, false);
  assert.deepEqual(sess.missedIds, ['hira:a']);
  assert.equal(sess.queue.length, 5);
  assert.equal(sess.queue[0].kanaId, 'hira:i');
  assert.equal(sess.queue[2].kanaId, 'hira:a');
  assert.equal(sess.queue[2].missCount, 1);

  // Undo restores queue and surfaces the FSRS event ID for rollback
  const undone = undoLastFlashcardAction(sess);
  assert.equal(undone.undoneFsrsEventId, 'rev_fc_1');
  assert.equal(undone.session.queue[0].kanaId, 'hira:a');
  assert.deepEqual(undone.session.missedIds, []);

  // Now complete full run with 1 miss on hira:a, then Know all remaining
  sess = gradeCurrentFlashcard(undone.session, 'learning');
  while (sess.queue.length > 0) {
    sess = flipCurrentFlashcard(sess);
    sess = gradeCurrentFlashcard(sess, 'know');
  }
  const summary = getFlashcardSummary(sess, 40_000);
  assert.equal(summary.totalCards, 5);
  assert.equal(summary.masteredCount, 5);
  assert.equal(summary.firstPassCorrectCount, 4);
  assert.equal(summary.firstPassAccuracyPercent, 80);
  assert.deepEqual(summary.trickyKanaIds, ['hira:a']);
  assert.equal(summary.elapsedMs, 30_000);

  // 5. Saved Deck CRUD + Backup export/import/merge round-trip
  const created = upsertFlashcardDeckInList(
    [],
    {
      name: 'Vowels Drill',
      kanaIds: ['hira:a', 'hira:i', 'hira:u', 'hira:e', 'hira:o'],
      direction: 'kana_to_sound',
      fontMode: 'random',
    },
    new Date('2026-07-01T10:00:00.000Z')
  );
  assert.ok(created);
  assert.equal(created.decks.length, 1);

  const snapA = createEmptySnapshot();
  snapA.hubWorkspace.flashcardDecks = created.decks;
  const backup = createPortableBackup(snapA, new Date('2026-07-01T10:05:00.000Z'));
  const parsed = parseAndValidateBackup(JSON.stringify(backup));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.hubWorkspace?.flashcardDecks?.length, 1);
  assert.equal(parsed.envelope?.data.hubWorkspace?.flashcardDecks?.[0].name, 'Vowels Drill');

  const otherDeck = upsertFlashcardDeckInList(
    [],
    {
      name: 'Tricky Kata',
      kanaIds: ['kata:shi', 'kata:tsu', 'kata:so', 'kata:n'],
      direction: 'mixed',
      fontMode: 'brush',
    },
    new Date('2026-07-02T10:00:00.000Z')
  )!;
  const snapB = createEmptySnapshot();
  snapB.hubWorkspace.flashcardDecks = otherDeck.decks;
  const merged = mergeBackupIntoSnapshot(snapB, parsed.envelope!);
  assert.equal(merged.hubWorkspace.flashcardDecks?.length, 2);

  // Merge deduplication by ID prefers newer updatedAt
  const mergedDecks = mergeFlashcardDecks(created.decks, [
    { ...created.saved, name: 'Vowels Drill v2', updatedAt: '2026-07-03T00:00:00.000Z' },
  ]);
  assert.equal(mergedDecks.length, 1);
  assert.equal(mergedDecks[0].name, 'Vowels Drill v2');
  assert.equal(removeFlashcardDeckFromList(mergedDecks, created.saved.id).length, 0);
});

test('17. Arcade Games engine: Daily seeding, Romaji->Kana, Kana Rain, Shiritori, Kana Wordle & backup round-trip', () => {
  // 1. Daily Challenge seed determinism & game/date isolation
  const sRain1 = getDailyChallengeSeed('kana_rain', '2026-11-25');
  const sRain2 = getDailyChallengeSeed('kana_rain', '2026-11-25');
  const sRainNextDay = getDailyChallengeSeed('kana_rain', '2026-11-26');
  const sWordle = getDailyChallengeSeed('kana_wordle', '2026-11-25');
  assert.equal(sRain1, sRain2);
  assert.notEqual(sRain1, sRainNextDay);
  assert.notEqual(sRain1, sWordle);

  // 2. Live Romaji -> Kana converter (Hiragana, Katakana, yoon, sokuon, syllabic n, choonpu, extended)
  assert.equal(convertRomajiToKana('sakura', 'hiragana', true).kana, 'さくら');
  assert.equal(convertRomajiToKana('kitte', 'hiragana', true).kana, 'きって');
  assert.equal(convertRomajiToKana('kantan', 'hiragana', true).kana, 'かんたん');
  assert.equal(convertRomajiToKana('kya', 'hiragana', true).kana, 'きゃ');
  assert.equal(convertRomajiToKana('ko-hi-', 'katakana', true).kana, 'コーヒー');
  assert.equal(convertRomajiToKana('fan', 'katakana', true).kana, 'ファン');
  // Without flushTrailingN, trailing 'n' remains pending so typing 'na' works live
  assert.deepEqual(convertRomajiToKana('kan', 'hiragana', false), { kana: 'か', pending: 'n' });

  // 3. Kana Rain pool, alias matching & combo multiplier scoring
  const rainPool = buildKanaRainPool({
    script: 'hiragana',
    tiers: { basic: true, dakuten: true, yoon: false, extended: false },
    difficulty: 'standard',
    daily: false,
  });
  assert.ok(rainPool.length >= 70);
  const shi = KANA_BY_ID['hira:shi'];
  assert.equal(matchKanaRainInput(shi, 'shi'), 'exact');
  assert.equal(matchKanaRainInput(shi, 'si'), 'exact');
  assert.equal(matchKanaRainInput(shi, 's'), 'prefix');
  assert.equal(matchKanaRainInput(shi, 'k'), 'none');
  const hitCombo1 = scoreKanaRainHit(1, 'standard');
  const hitCombo10 = scoreKanaRainHit(10, 'challenge');
  assert.ok(hitCombo10 > hitCombo1);

  // 4. Shiritori link mora extraction (including trailing choonpu ー and ん foul), choices & partner turn
  const coffeeLink = extractShiritoriLinkMora(segmentMorae('コーヒー'));
  assert.equal(coffeeLink.endsWithN, false);
  assert.equal(coffeeLink.endMora, 'ヒ');
  assert.equal(coffeeLink.endKey, 'ひ');

  const ramenLink = extractShiritoriLinkMora(segmentMorae('らーめん'));
  assert.equal(ramenLink.endsWithN, true);

  const dict = getShiritoriDictionary('both');
  assert.ok(dict.length >= 200);
  const starter = pickShiritoriStarter(dict, 20261125);
  assert.ok(starter);
  assert.equal(starter.endsWithN, false);

  const rng = createSeededRng(42);
  const choices = buildShiritoriChoices(dict, starter.endKey, new Set([starter.id]), rng);
  assert.equal(choices.length, 4);
  const validChoices = choices.filter((c) => !c.endsWithN && c.startKey === starter.endKey);
  assert.ok(validChoices.length >= 1);

  const validPick = validChoices[0];
  const checkValid = validateShiritoriPlayerInput(
    validPick.kana,
    dict,
    starter.endKey,
    new Set([starter.id]),
    'both'
  );
  assert.equal(checkValid.ok, true);

  // Foul word ending in ん is caught
  const checkFoul = validateShiritoriPlayerInput('らーめん', dict, 'ら', new Set(), 'both');
  assert.equal(checkFoul.ok, false);
  if (!checkFoul.ok) assert.equal(checkFoul.reason, 'ends_with_n');

  const partnerMove = pickShiritoriPartnerMove(
    dict,
    validPick.endKey,
    new Set([starter.id, validPick.id]),
    createSeededRng(99)
  );
  assert.ok(partnerMove === null || !partnerMove.endsWithN);

  // 5. Kana Wordle word pools, 100% on-screen keypad solvability, exact two-pass duplicate mora evaluation, keyboard state merge & share text
  const hiraKeypadSet = new Set([
    ...BASIC_HIRAGANA.map((k) => k.char),
    'っ',
    'ー',
    ...MODIFIED_HIRAGANA.map((k) => k.char),
    ...YOON_HIRAGANA.map((k) => k.char),
  ]);
  const kataKeypadSet = new Set([
    ...BASIC_KATAKANA.map((k) => k.char),
    'ッ',
    'ー',
    ...MODIFIED_KATAKANA.map((k) => k.char),
    ...YOON_KATAKANA.map((k) => k.char),
    ...EXTENDED_KATAKANA.map((k) => k.char),
  ]);
  for (const script of ['hiragana', 'katakana'] as const) {
    const keypadSet = script === 'hiragana' ? hiraKeypadSet : kataKeypadSet;
    for (const len of [3, 4] as const) {
      const pool = getWordleWordPool(script, len);
      assert.ok(pool.length >= 40, `Expected >=40 Wordle words for ${script} ${len}-mora, got ${pool.length}`);
      for (const word of pool) {
        for (const mora of word.morae) {
          assert.ok(
            keypadSet.has(mora),
            `Wordle ${script} word "${word.kana}" contains mora "${mora}" missing from on-screen keyboard`
          );
        }
      }
    }
  }
  const target = pickWordleTarget('hiragana', 3, getDailyChallengeSeed('kana_wordle', '2026-11-25'));
  assert.ok(target);
  assert.equal(target.morae.length, 3);

  // Duplicate mora edge case: target さくら vs guess さささ -> [exact, absent, absent] (NOT present on extra さ)
  const dupEval = evaluateWordleGuess(['さ', 'さ', 'さ'], ['さ', 'く', 'ら']);
  assert.deepEqual(dupEval, ['exact', 'absent', 'absent']);

  // Present + exact edge case: target さくら vs guess らささ -> [present, present, absent]
  const mixedEval = evaluateWordleGuess(['ら', 'さ', 'さ'], ['さ', 'く', 'ら']);
  assert.deepEqual(mixedEval, ['present', 'present', 'absent']);

  // Keyboard merge never downgrades exact -> present or present -> absent
  const ks1 = mergeWordleKeyboardStates({}, ['さ', 'く', 'ら'], ['exact', 'present', 'absent']);
  const ks2 = mergeWordleKeyboardStates(ks1, ['さ', 'く', 'ら'], ['present', 'absent', 'present']);
  assert.equal(ks2['さ'], 'exact');
  assert.equal(ks2['く'], 'present');
  assert.equal(ks2['ら'], 'present');

  const shareText = buildWordleShareText(
    [
      ['present', 'present', 'absent'],
      ['exact', 'exact', 'exact'],
    ],
    'Kana Wordle 2026-11-25',
    true,
    6
  );
  assert.ok(shareText.includes('2026-11-25'));
  assert.ok(shareText.includes('2/6'));
  assert.ok(shareText.includes('🟩🟩🟩'));

  // 6. GameHighStats & Backup round-trip for the 3 new GameIds
  const snap = createEmptySnapshot();
  snap.games = [
    {
      recordId: 'g-rain-1',
      gameId: 'kana_rain',
      playedAt: '2026-11-25T10:00:00.000Z',
      localDate: '2026-11-25',
      score: 480,
      correct: 18,
      total: 20,
      durationMs: 45_000,
      timed: true,
      difficulty: 'standard',
      maxCombo: 12,
      isDailyChallenge: true,
      dailyDateKey: '2026-11-25',
    },
    {
      recordId: 'g-shiri-1',
      gameId: 'shiritori_chain',
      playedAt: '2026-11-25T10:05:00.000Z',
      localDate: '2026-11-25',
      score: 320,
      correct: 8,
      total: 8,
      durationMs: 60_000,
      timed: false,
      difficulty: 'relaxed',
      maxCombo: 8,
    },
    {
      recordId: 'g-wordle-1',
      gameId: 'kana_wordle',
      playedAt: '2026-11-25T10:10:00.000Z',
      localDate: '2026-11-25',
      score: 300,
      correct: 1,
      total: 3,
      durationMs: 30_000,
      timed: false,
      difficulty: 'standard',
      maxCombo: 1,
      isDailyChallenge: true,
      dailyDateKey: '2026-11-25',
    },
  ];
  const rainStats = getGameHighStats(snap.games, 'kana_rain', '2026-11-25');
  assert.equal(rainStats.bestScore, 480);
  assert.equal(rainStats.bestCombo, 12);
  assert.equal(rainStats.dailyClearedToday, true);

  const backup = createPortableBackup(snap, new Date('2026-11-25T10:15:00.000Z'));
  const parsed = parseAndValidateBackup(JSON.stringify(backup));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.envelope?.data.games.length, 3);
  assert.equal(parsed.envelope?.data.games[0].maxCombo, 12);
  assert.equal(parsed.envelope?.data.games[0].dailyDateKey, '2026-11-25');
});







