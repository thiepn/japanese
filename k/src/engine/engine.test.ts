import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeUnicode, diagnoseKanaMismatch } from './normalize';
import { deinflect, tokenizeJapaneseText, calculateVocabularyCoverage } from './deinflect';
import { evaluateAnswer } from './evaluator';
import { classifyExerciseEvidence, buildMemoryTargetId } from './evidence';
import {
  applyFSRSReview,
  createNewMemoryTarget,
  getKnowledgeState,
  isTargetDue,
  isTargetOverdue,
  previewFSRSRatings,
} from './fsrsEngine';
import { buildAdaptiveDailyPlan } from './planner';
import { validateBackupJson, parseVocabImportText, exportVocabToCsv } from './backup';
import { createDefaultPreferences } from '../storage/db';
import type { ExerciseItem } from '../types/study';

test('Unicode NFC normalization handles decomposed dakuten and full-width ASCII', () => {
  const decomposed = 'か\u3099っこう'; // がっこう with combining dakuten
  assert.equal(normalizeUnicode(decomposed), 'がっこう');
  assert.equal(normalizeUnicode('ＡＢＣ　１２３'), 'ABC 123');
});

test('diagnoseKanaMismatch distinguishes dakuten, small kana, vowel length, and script', () => {
  assert.equal(diagnoseKanaMismatch('かっこう', 'がっこう'), 'dakuten-handakuten');
  assert.equal(diagnoseKanaMismatch('きよう', 'きょう'), 'small-kana');
  assert.equal(diagnoseKanaMismatch('おばさん', 'おばあさん'), 'vowel-or-consonant-length');
  assert.equal(diagnoseKanaMismatch('ガッコウ', 'がっこう'), 'script-mismatch');
});

test('deinflector resolves polite, negative, past, progressive, and adjective inflections', () => {
  const lemmas = (s: string) => deinflect(s).map((c) => c.lemma);
  assert.ok(lemmas('食べました').includes('食べる'));
  assert.ok(lemmas('食べませんでした').includes('食べる'));
  assert.ok(lemmas('行かなかった').includes('行く'));
  assert.ok(lemmas('書いている').includes('書く'));
  assert.ok(lemmas('高かった').includes('高い'));
});

test('tokenizer and coverage calculator separate token coverage from unique lexeme coverage', () => {
  const lookup = new Map<string, { id: string; form: string; reading: string }[]>([
    ['毎日', [{ id: 'lex:1', form: '毎日', reading: 'まいにち' }]],
    ['食べる', [{ id: 'lex:2', form: '食べる', reading: 'たべる' }]],
  ]);
  const spans = tokenizeJapaneseText('毎日毎日食べました。未知語', lookup);
  const cov = calculateVocabularyCoverage(spans, new Set(['lex:1']), new Set(['lex:2']));
  assert.equal(cov.establishedTokens, 2); // 毎日 appears twice
  assert.equal(cov.uniqueEstablishedCount, 1); // 1 unique established lexeme
  assert.equal(cov.learningTokens, 1); // 食べました -> 食べる
  assert.ok(cov.unresolvedTokens > 0); // 未知語
});

test('evaluator enforces dictionary form vs inflected form and rejects wrong kana length', () => {
  const dictPrompt: ExerciseItem = {
    id: 'e1',
    family: 'production-typed',
    entityType: 'lexeme',
    entityId: 'lex:go',
    testedAbility: 'vocab-production',
    evaluationMode: 'japanese-dictionary-form',
    scheduledEligible: true,
    promptMain: 'to go',
    expectedAnswers: ['行く', 'いく'],
    acceptedKanjiAnswers: ['行く'],
    acceptedReadingAnswers: ['いく'],
    dictionaryFormRequired: true,
    hints: [],
    explanationEn: '行く (いく)',
    explanationKo: '가다',
  };
  assert.equal(evaluateAnswer(dictPrompt, '行く').status, 'correct');
  assert.equal(evaluateAnswer(dictPrompt, 'いく').status, 'correct');
  assert.equal(evaluateAnswer(dictPrompt, '行きます').status, 'wrong-form-right-lexeme');

  const readingPrompt: ExerciseItem = {
    ...dictPrompt,
    family: 'reading-typed',
    evaluationMode: 'japanese-reading',
    expectedAnswers: ['おばあさん'],
    acceptedReadingAnswers: ['おばあさん'],
    scriptRequired: 'hiragana',
  };
  assert.equal(evaluateAnswer(readingPrompt, 'おばあさん').status, 'correct');
  assert.equal(evaluateAnswer(readingPrompt, 'おばさん').status, 'incorrect');
  assert.equal(evaluateAnswer(readingPrompt, 'オバアサン').status, 'incorrect');
});

test('bilingual evaluator matches English and Korean senses and offers self-assess on partial overlap', () => {
  const prompt: ExerciseItem = {
    id: 'e2',
    family: 'meaning-typed',
    entityType: 'lexeme',
    entityId: 'lex:econ',
    testedAbility: 'vocab-meaning',
    evaluationMode: 'bilingual-meaning',
    scheduledEligible: true,
    promptMain: '経済',
    expectedAnswers: ['economy', 'economics', '경제'],
    hints: [],
    explanationEn: 'economy',
    explanationKo: '경제',
  };
  assert.equal(evaluateAnswer(prompt, 'economy').status, 'correct');
  assert.equal(evaluateAnswer(prompt, '경제').status, 'correct');
  assert.equal(evaluateAnswer(prompt, 'global economy').status, 'uncertain');
  assert.equal(evaluateAnswer(prompt, 'umbrella').status, 'incorrect');
});

test('evidence contract blocks exposure, MC->production, answer-leakage, and answer-disclosing hints', () => {
  const exp = classifyExerciseEvidence({
    family: 'vocab-discover',
    testedAbility: 'vocab-meaning',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    practiceOnly: false,
  });
  assert.equal(exp.scheduledEligible, false);
  assert.equal(exp.evidenceKind, 'exposure');

  const mcProd = classifyExerciseEvidence({
    family: 'production-mc',
    testedAbility: 'vocab-production',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    practiceOnly: false,
  });
  assert.equal(mcProd.scheduledEligible, false);

  const hintLeak = classifyExerciseEvidence({
    family: 'production-typed',
    testedAbility: 'vocab-production',
    outcome: 'correct',
    hintDisclosedAnswer: true,
    recentRelatedExposure: false,
    practiceOnly: false,
    requestedRating: 'Good',
  });
  assert.equal(hintLeak.eligibleRating, 'Again');

  const failAttempt = classifyExerciseEvidence({
    family: 'production-typed',
    testedAbility: 'vocab-production',
    outcome: 'incorrect',
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    practiceOnly: false,
    requestedRating: 'Hard',
  });
  assert.equal(failAttempt.eligibleRating, 'Again'); // Hard MUST NOT conceal failure
});

test('genuine ts-fsrs scheduler tracks elapsed time, intervals, overdue, and established criteria', () => {
  const t0 = new Date('2026-01-01T09:00:00Z');
  let target = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1358280',
    ability: 'vocab-meaning',
    now: t0,
  });
  assert.equal(buildMemoryTargetId('lexeme', 'lex:jmdict:1358280', 'vocab-meaning'), target.id);
  assert.equal(getKnowledgeState(target, t0), 'introduced');

  const previews = previewFSRSRatings(target, 0.9, t0);
  assert.ok(previews.Again.due && previews.Good.due && previews.Easy.due);

  // First Good review on Day 1
  const r1 = applyFSRSReview(target, 'Good', 0.9, t0);
  target = r1.updatedTarget;
  assert.equal(target.revision, 1);
  assert.notEqual(getKnowledgeState(target, t0), 'established'); // Same day cannot establish mastery!

  // Second Good review 10 days later -> real delayed recall
  const t10 = new Date('2026-01-11T09:00:00Z');
  assert.equal(isTargetDue(target, t10), true);
  assert.equal(isTargetOverdue(target, t10), true);

  const r2 = applyFSRSReview(target, 'Good', 0.9, t10);
  target = r2.updatedTarget;
  assert.equal(target.independentSuccessDays.length, 2);
  assert.ok(target.maxSuccessfulDelayDays >= 10);
  assert.ok(target.card.stability >= 7);
  assert.equal(getKnowledgeState(target, t10), 'established');
});

test('adaptive planner respects backlog, excludes disabled handwriting and unavailable audio', () => {
  const prefs = createDefaultPreferences();
  prefs.handwritingEnabled = false;
  const now = new Date('2026-02-01T10:00:00Z');
  const overdueDue = new Date('2026-01-25T10:00:00Z').toISOString();

  const targets = Array.from({ length: 20 }, (_, i) => {
    const t = createNewMemoryTarget({
      entityType: 'lexeme',
      entityId: `lex:${i}`,
      ability: i === 0 ? 'vocab-listening' : 'vocab-meaning',
      now,
    });
    t.card.due = overdueDue;
    return t;
  });
  const hw = createNewMemoryTarget({
    entityType: 'kanji',
    entityId: 'kanji:U+5B66',
    ability: 'kanji-handwriting',
    now,
  });
  hw.card.due = overdueDue;
  targets.push(hw);

  const plan = buildAdaptiveDailyPlan({
    preferences: prefs,
    targets,
    confusions: [],
    lessonProgress: [],
    curriculum: null,
    audioAvailable: false,
    now,
  });

  assert.equal(plan.dueKanjiTargets.length, 0); // Handwriting excluded when disabled
  assert.equal(plan.dueVocabTargets.length, 19); // Listening excluded when audio unavailable
  assert.equal(plan.backlogReducedNewIntake, true);
  assert.ok(plan.recommendedNewVocabCount <= 3);
  assert.equal(plan.forecast7Days.length, 7);
});

test('backup validation rejects malformed/wrong-app/unsupported versions and parses CSV safely', () => {
  assert.equal(validateBackupJson('not json').valid, false);
  assert.equal(validateBackupJson(JSON.stringify({ meta: { appId: 'other' } })).valid, false);
  assert.equal(
    validateBackupJson(JSON.stringify({ meta: { appId: 'kotoba', backupFormatVersion: 99 }, data: {} })).valid,
    false
  );

  const good = validateBackupJson(
    JSON.stringify({
      meta: {
        appId: 'kotoba',
        backupFormatVersion: 1,
        learnerSchemaVersion: 1,
        contentVersion: '2026.11.1',
        schedulerVersion: 'ts-fsrs@6.0.0',
        exportedAt: '2026-01-01T00:00:00Z',
        includesVoiceRecordings: false,
      },
      data: { memoryTargets: [], reviewEvents: [] },
    })
  );
  assert.equal(good.valid, true);

  const imported = parseVocabImportText(
    'Japanese,Reading,English,Korean\n<b>猫</b>,ねこ,cat,고양이\n犬,いぬ,dog,개',
    new Map([['猫', 'lex:jmdict:cat']])
  );
  assert.equal(imported.length, 2);
  assert.equal(imported[0].form, '猫'); // HTML stripped
  assert.equal(imported[0].matchedCanonicalId, 'lex:jmdict:cat');

  const csv = exportVocabToCsv([{ form: '猫', reading: 'ねこ', en: 'cat', ko: '고양이' }]);
  assert.ok(csv.includes('"猫","ねこ","cat","고양이"'));
});

// ---------------------------------------------------------------------------
// Kotoba V2 Engine, Evidence, Planner, Migration & Ecosystem Contract Tests
// ---------------------------------------------------------------------------
import {
  blankExampleWithTargetSpans,
  generateVocabExercise,
  getGradableKoreanGlosses,
  selectExerciseFamilyForVocabTarget,
} from './exerciseGenerator';
import { getExerciseEvidenceDescriptor } from './evidence';
import { migrateLearnerStateForContentVersion } from './migration';
import { ingestCompanionModuleEvent } from '../contracts/ecosystemContract';
import type { LexicalEntry } from '../types/content';

test('V2 evidence descriptor classifies sentence-cloze strictly as recognition and blocks production advancement', () => {
  const desc = getExerciseEvidenceDescriptor('sentence-cloze');
  assert.equal(desc.evidenceClass, 'recognition');
  assert.equal(desc.isMultipleChoice, true);
  assert.equal(desc.canAdvanceProduction, false);

  const res = classifyExerciseEvidence({
    family: 'sentence-cloze',
    testedAbility: 'vocab-production',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    practiceOnly: false,
  });
  assert.equal(res.scheduledEligible, false);
  assert.equal(res.countsAsIndependent, false);
});

test('V2 Discover->Recall enrollment allows initial FSRS scheduling while blocking re-exposure double credit', () => {
  const initialEnroll = classifyExerciseEvidence({
    family: 'meaning-mc',
    testedAbility: 'vocab-meaning',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: true,
    isNewTargetEnrollment: true,
    practiceOnly: false,
    requestedRating: 'Easy',
  });
  assert.equal(initialEnroll.scheduledEligible, true);
  assert.equal(initialEnroll.eligibleRating, 'Good'); // Capped at Good on initial enrollment
  assert.equal(initialEnroll.countsAsIndependent, true);

  const duplicateInSameSession = classifyExerciseEvidence({
    family: 'meaning-mc',
    testedAbility: 'vocab-meaning',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: true,
    isNewTargetEnrollment: false,
    practiceOnly: false,
  });
  assert.equal(duplicateInSameSession.scheduledEligible, false);
  assert.equal(duplicateInSameSession.evidenceKind, 'supporting');
});

test('V2 AssistanceFlags invalidate independent recall on dictionary inspection and reading audio playback', () => {
  const dictOpened = classifyExerciseEvidence({
    family: 'meaning-typed',
    testedAbility: 'vocab-meaning',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    practiceOnly: false,
    assistance: { openedDictionary: true },
  });
  assert.equal(dictOpened.eligibleRating, 'Again');
  assert.equal(dictOpened.countsAsIndependent, false);

  const readingAudio = classifyExerciseEvidence({
    family: 'reading-typed',
    testedAbility: 'vocab-reading',
    outcome: 'correct',
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    practiceOnly: false,
    assistance: { playedReadingAudio: true },
  });
  assert.equal(readingAudio.eligibleRating, 'Again');
  assert.equal(readingAudio.countsAsIndependent, false);

  // Non-disclosing hint caps at Hard and NEVER increments independentSuccessDays in applyFSRSReview!
  const t0 = new Date('2026-03-01T10:00:00Z');
  const target = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1',
    ability: 'vocab-meaning',
    now: t0,
  });
  const assisted = applyFSRSReview(target, 'Hard', 0.9, t0, false);
  assert.equal(assisted.updatedTarget.independentSuccessDays.length, 0);
  assert.equal(assisted.updatedTarget.directSuccessCount, 0);
  assert.equal(assisted.updatedTarget.supportingEvidenceCount, 1);
});

test('V2 planner enforces unified maxReviewsPerDay across Vocabulary + Kanji combined', () => {
  const prefs = createDefaultPreferences();
  prefs.maxReviewsPerDay = 15;
  const now = new Date('2026-04-01T10:00:00Z');
  const overdueDue = new Date('2026-03-20T10:00:00Z').toISOString();

  const vocabTargets = Array.from({ length: 12 }, (_, i) => {
    const t = createNewMemoryTarget({ entityType: 'lexeme', entityId: `lex:${i}`, ability: 'vocab-meaning', now });
    t.card.due = overdueDue;
    return t;
  });
  const kanjiTargets = Array.from({ length: 12 }, (_, i) => {
    const t = createNewMemoryTarget({ entityType: 'kanji', entityId: `kanji:${i}`, ability: 'kanji-meaning', now });
    t.card.due = overdueDue;
    return t;
  });

  const plan = buildAdaptiveDailyPlan({
    preferences: prefs,
    targets: [...vocabTargets, ...kanjiTargets],
    confusions: [],
    lessonProgress: [],
    curriculum: null,
    audioAvailable: true,
    now,
  });

  assert.equal(plan.totalDueBeforeCap, 24);
  assert.equal(plan.unifiedDueTargets.length, 15);
  assert.equal(plan.dueVocabTargets.length + plan.dueKanjiTargets.length, 15);
});

test('V2 targetSpans cloze blanks inflected forms cleanly and excludes non-gradable Korean glosses', () => {
  const entry: LexicalEntry = {
    id: 'lex:jmdict:eat',
    kanji: ['食べる'],
    kana: ['たべる'],
    primaryForm: '食べる',
    primaryReading: 'たべる',
    common: true,
    senses: [
      {
        index: 0,
        en: ['to eat'],
        ko: ['먹다'],
        koQualityStatus: 'english-mediated-unverified',
        koGradable: false,
        pos: ['v1'],
      },
    ],
    level: 'A1',
    topics: ['food'],
    frequencyTier: 'core-spoken',
    verbClass: 'ichidan',
    examples: [
      {
        id: 'ex:1',
        ja: '毎朝パンを食べます。',
        en: 'I eat bread every morning.',
        ko: '',
        senseIndex: 0,
        source: 'tatoeba-jmdict',
        targetSpans: [{ start: 5, end: 9, surface: '食べます' }],
        clozeEligible: true,
      },
    ],
    constituentKanji: ['食'],
    provenance: { source: 'JMdict', version: '3.6.2', license: 'CC-BY-SA-4.0', status: 'structurally-validated' },
  };

  assert.deepEqual(getGradableKoreanGlosses(entry.senses[0]), []);
  const { blankedJa, didBlank } = blankExampleWithTargetSpans(entry.examples[0], entry);
  assert.equal(didBlank, true);
  assert.equal(blankedJa, '毎朝パンを（　　　）。');

  const typed = generateVocabExercise({
    entry,
    pool: [entry],
    family: 'meaning-typed',
    langMode: 'both',
    uiLang: 'ko',
    hanjaEnabled: true,
    seed: 42,
  });
  assert.ok(typed.expectedAnswers.includes('to eat'));
  assert.equal(typed.expectedAnswers.includes('먹다'), false); // Unverified Korean excluded from auto-grading!
  assert.equal(typed.koGradableWarning, true);

  // Exact-target family selection matches ability
  const readingTarget = createNewMemoryTarget({ entityType: 'lexeme', entityId: entry.id, ability: 'vocab-reading' });
  const fam = selectExerciseFamilyForVocabTarget({
    target: readingTarget,
    entry,
    profile: 'reading',
    audioAvailable: true,
    seed: 1,
  });
  assert.ok(fam === 'reading-typed' || fam === 'reading-mc');
});

test('V2 granular backup validation skips corrupt individual targets without 25MB cutoff and rejects fully corrupt payloads', () => {
  const validT = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:1', ability: 'vocab-meaning' });
  const corruptT = { id: 'bad', entityType: 'lexeme', entityId: 'lex:bad', ability: 'vocab-meaning', card: { due: 'not-a-date', stability: -5 } };

  const partial = validateBackupJson(
    JSON.stringify({
      meta: {
        appId: 'kotoba',
        backupFormatVersion: 2,
        learnerSchemaVersion: 2,
        contentVersion: '2026.12.2',
        schedulerVersion: 'ts-fsrs@6.0.0',
        exportedAt: '2026-12-06T00:00:00Z',
        includesVoiceRecordings: false,
      },
      data: { memoryTargets: [validT, corruptT], reviewEvents: [] },
    })
  );
  assert.equal(partial.valid, true);
  assert.equal(partial.droppedRecords.memoryTargets, 1);
  assert.equal(partial.payload?.data.memoryTargets.length, 1);

  const allBad = validateBackupJson(
    JSON.stringify({
      meta: { appId: 'kotoba', backupFormatVersion: 2 },
      data: { memoryTargets: [corruptT], reviewEvents: [] },
    })
  );
  assert.equal(allBad.valid, false);
});

test('V2 content migration remaps merged IDs and archives split senses without transferring mastery', () => {
  const tMerge = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:old', ability: 'vocab-meaning' });
  const tSplit = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:poly', ability: 'vocab-meaning', senseIndex: 0 });
  tSplit.directSuccessCount = 5;

  const rep = migrateLearnerStateForContentVersion({
    fromVersion: '2026.11.1',
    toVersion: '2026.12.2',
    targets: [tMerge, tSplit],
    decks: [{ id: 'd1', name: 'My Deck', tags: [], itemIds: ['lex:old'], createdAt: '', updatedAt: '' }],
    notes: [],
    rules: [
      { kind: 'merge-entity', fromEntityId: 'lex:old', toEntityId: 'lex:new', reason: 'JMdict merge' },
      { kind: 'split-sense', entityId: 'lex:poly', oldSenseIndex: 0, newSenseIndices: [0, 1], reason: 'Sense split' },
    ],
  });

  assert.equal(rep.summary.remappedCount, 1);
  assert.equal(rep.summary.archivedSplitCount, 1);
  const remapped = rep.migratedTargets.find((t) => t.entityId === 'lex:new');
  assert.ok(remapped);
  assert.equal(rep.migratedDecks[0].itemIds[0], 'lex:new');

  const archived = rep.migratedTargets.find((t) => t.entityId === 'lex:poly');
  assert.equal(archived?.suspended, true);
  assert.ok(archived?.archivedReason?.startsWith('sense-split:'));
});

test('V2 companion module integration records exposure only and never mutates FSRS schedules', () => {
  const t0 = new Date('2026-05-01T10:00:00Z');
  const existing = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:jmdict:1', ability: 'vocab-meaning', now: t0 });
  const beforeDue = existing.card.due;

  const res = ingestCompanionModuleEvent(
    {
      eventId: 'bunshou-ev-1',
      sourceApp: 'bunshou',
      timestamp: '2026-05-02T12:00:00Z',
      entityType: 'lexeme',
      entityId: 'lex:jmdict:1',
      signalKind: 'reading-encounter',
    },
    existing
  );

  assert.equal(res.accepted, true);
  assert.equal(res.recordedEvidenceKind, 'exposure');
  assert.equal(res.mutatedFSRSSchedule, false);
  assert.equal(res.updatedTarget?.exposureCount, 1);
  assert.equal(res.updatedTarget?.card.due, beforeDue);
  assert.equal(res.updatedTarget?.directSuccessCount, 0);
});

// ---------------------------------------------------------------------------
// Kotoba V3 Lexical Intelligence Unit Tests
// ---------------------------------------------------------------------------
import { conjugateLexeme, segmentMorae, parseSubtitleFile } from './deinflect';
import {
  buildWordFamily,
  exploreAttestedCompounds,
  recommendNextVocabulary,
  evaluateSmartCollection,
  DEFAULT_SMART_COLLECTIONS,
  computeReadingDifficulty,
  buildReadingPreparationSet,
  buildRehabilitationPlans,
  computeKnowledgeMap,
  simulateReviewWorkload,
} from './lexicalIntelligence';
import { parseVocabImportWithMapping } from './backup';

test('V3 deinflector handles colloquial contractions, conditionals, volitional, and causative-passive', () => {
  const lemmas = (s: string) => deinflect(s).map((c) => c.lemma);
  assert.ok(lemmas('食べてる').includes('食べる'));
  assert.ok(lemmas('食べちゃった').includes('食べる'));
  assert.ok(lemmas('行かなきゃ').includes('行く'));
  assert.ok(lemmas('書けば').includes('書く'));
  assert.ok(lemmas('飲もう').includes('飲む'));
  assert.ok(lemmas('食べさせられる').includes('食べる'));
});

test('V3 conjugateLexeme generates deterministic paradigms for ichidan, godan, suru, and i-adj', () => {
  const ichi = conjugateLexeme('食べる', 'たべる', ['v1']);
  assert.equal(ichi?.verbClass, 'ichidan');
  assert.equal(ichi?.forms.find((f) => f.key === 'te')?.form, '食べて');

  const godan = conjugateLexeme('書く', 'かく', ['v5k']);
  assert.equal(godan?.verbClass, 'godan');
  assert.equal(godan?.forms.find((f) => f.key === 'past')?.form, '書いた');
  assert.equal(godan?.forms.find((f) => f.key === 'volitional')?.form, '書こう');

  const adj = conjugateLexeme('高い', 'たかい', ['adj-i']);
  assert.equal(adj?.verbClass, 'i-adjective');
  assert.equal(adj?.forms.find((f) => f.key === 'past')?.form, '高かった');
});

test('V3 segmentMorae counts morae, long vowels, gemination, palatalization, and nasal morae accurately', () => {
  const m1 = segmentMorae('がっこう');
  assert.equal(m1.moraCount, 4);
  assert.equal(m1.hasGemination, true);
  assert.equal(m1.hasLongVowel, true);

  const m2 = segmentMorae('きょうしつ');
  assert.equal(m2.moraCount, 4);
  assert.equal(m2.hasPalatalizedMora, true);
  assert.deepEqual(m2.morae, ['きょ', 'う', 'し', 'つ']);
});

test('V3 parseSubtitleFile parses SRT and WebVTT cues cleanly and strips formatting tags', () => {
  const srt = `1\n00:00:01,500 --> 00:00:04,000\n<i>こんにちは</i>\n元気ですか。\n\n2\n00:00:05,000 --> 00:00:07,250\nありがとう！`;
  const parsedSrt = parseSubtitleFile(srt);
  assert.equal(parsedSrt.kind, 'subtitle-srt');
  assert.equal(parsedSrt.cues.length, 2);
  assert.equal(parsedSrt.cues[0].text, 'こんにちは 元気ですか。');
  assert.equal(parsedSrt.cues[0].startSec, 1.5);

  const vtt = `WEBVTT\n\n00:01:02.000 --> 00:01:05.500\n明日は雨です。`;
  const parsedVtt = parseSubtitleFile(vtt);
  assert.equal(parsedVtt.kind, 'subtitle-vtt');
  assert.equal(parsedVtt.cues.length, 1);
  assert.equal(parsedVtt.cues[0].startLabel, '01:02');
});

test('V3 tokenizer respects per-document manual token overrides', () => {
  const lookup = new Map<string, { id: string; form: string; reading: string }[]>([
    ['橋', [{ id: 'lex:bridge', form: '橋', reading: 'はし' }]],
    ['箸', [{ id: 'lex:chopsticks', form: '箸', reading: 'はし' }]],
  ]);
  const spans = tokenizeJapaneseText('はしを使う', lookup, 8, [
    { start: 0, end: 2, surface: 'はし', lexemeId: 'lex:chopsticks', form: '箸', reading: 'はし' },
  ]);
  assert.equal(spans[0].matchedLexemeId, 'lex:chopsticks');
  assert.equal(spans[0].userOverridden, true);
});

test('V3 lexical intelligence: word families, attested compounds, recommendations, smart collections, reading prep, rehab, knowledge map, workload forecast', () => {
  const makeEntry = (
    id: string,
    form: string,
    reading: string,
    kanji: string[],
    level: 'A1' | 'A2' | 'B1',
    domains: ('education' | 'food')[]
  ): LexicalEntry => ({
    id,
    kanji: [form],
    kana: [reading],
    primaryForm: form,
    primaryReading: reading,
    common: true,
    senses: [{ index: 0, en: [`gloss-${id}`], ko: [`뜻-${id}`], koGradable: true, pos: ['n'] }],
    level,
    topics: [],
    domains,
    frequencyTier: 'core-spoken',
    examples: [],
    collocations: [{ ja: `${form}を使う`, en: 'use', ko: '사용하다' }],
    constituentKanji: kanji,
    provenance: { source: 'test', version: '2026.12.3', license: 'CC', status: 'curated' },
  });

  const e1 = makeEntry('lex:1', '学校', 'がっこう', ['学', '校'], 'A1', ['education']);
  const e2 = makeEntry('lex:2', '学生', 'がくせい', ['学', '生'], 'A1', ['education']);
  const e3 = makeEntry('lex:3', '大学', 'だいがく', ['大', '学'], 'A1', ['education']);
  const e4 = makeEntry('lex:4', '食事', 'しょくじ', ['食', '事'], 'A2', ['food']);
  const all = [e1, e2, e3, e4];
  const byId = new Map(all.map((e) => [e.id, e]));

  // Word Family separates affix family from incidental homophones
  const fam = buildWordFamily(e1, all, byId, []);
  assert.ok(fam.affixFamily.some((m) => m.entry.id === 'lex:2' && m.isLinguistic));
  assert.ok(fam.sharedKanjiCompounds.some((m) => m.entry.id === 'lex:3') || fam.affixFamily.some((m) => m.entry.id === 'lex:3'));

  // Attested Compounds only returns real canonical entries containing all selected kanji
  const comp = exploreAttestedCompounds(['学', '生'], all, [], new Set(['学', '生']));
  assert.equal(comp.length, 1);
  assert.equal(comp[0].entry.id, 'lex:2');
  assert.equal(comp[0].allConstituentsKnown, true);

  // Recommendations prioritize reading encounters + known kanji + active goal
  const prefs = createDefaultPreferences();
  prefs.activeGoalPreset = 'everyday-fluency';
  prefs.readingEncounterCounts = { 'lex:4': 3 };
  const recs = recommendNextVocabulary({ vocab: all, targets: [], confusions: [], preferences: prefs, limit: 3 });
  assert.equal(recs[0].entry.id, 'lex:4');
  assert.ok(recs[0].reasonsEn.some((r) => r.includes('Seen 3×')));

  // Smart Collection dynamically filters without duplicating FSRS cards
  const repeatedCol = DEFAULT_SMART_COLLECTIONS.find((c) => c.id === 'smart:reading-repeated')!;
  const matched = evaluateSmartCollection(repeatedCol, all, [], [], [], prefs);
  assert.equal(matched.length, 1);
  assert.equal(matched[0].id, 'lex:4');

  // Reading Difficulty & Prep
  const lookup = new Map([
    ['学校', [{ id: 'lex:1', form: '学校', reading: 'がっこう' }]],
    ['食事', [{ id: 'lex:4', form: '食事', reading: 'しょくじ' }]],
  ]);
  const spans = tokenizeJapaneseText('学校で食事と食事をした', lookup);
  const cov = calculateVocabularyCoverage(spans, new Set(['lex:1']), new Set());
  const diff = computeReadingDifficulty({
    rawText: '学校で食事と食事をした',
    spans,
    coverage: cov,
    vocabById: byId,
    establishedLexemeIds: new Set(['lex:1']),
    knownKanjiLiterals: new Set(['学', '校']),
  });
  assert.equal(diff.repeatedUnknownWords[0].lexemeId, 'lex:4');
  assert.equal(diff.repeatedUnknownWords[0].occurrences, 2);
  assert.deepEqual(buildReadingPreparationSet(diff, 'light'), ['lex:4']);

  // Rehabilitation & Knowledge Map & Workload Forecast
  const hardTarget = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:1', ability: 'vocab-meaning' });
  hardTarget.card.lapses = 3;
  hardTarget.directFailureCount = 3;
  const rehab = buildRehabilitationPlans([hardTarget], [], byId);
  assert.equal(rehab.length, 1);
  assert.equal(rehab[0].lapses, 3);

  const kmap = computeKnowledgeMap({ vocab: all, targets: [hardTarget], reviewEvents: [] });
  assert.equal(kmap.totalCurated, 4);
  assert.ok(kmap.domainProgress.some((d) => d.domain === 'education' && d.total === 3));

  const forecast = simulateReviewWorkload({ targets: [hardTarget], dailyNewItems: 10, desiredRetention: 0.9, horizonDays: 14 });
  assert.equal(forecast.days.length, 14);
  assert.equal(forecast.days[0].scheduledDueCount, 1);
  assert.ok(forecast.days[7].simulatedNewReviews > 0);

  // CSV column-mapping & duplicate detection
  const mapped = parseVocabImportWithMapping(
    'Word,Kana,Meaning\n学校,がっこう,school\n学校,がっこう,school',
    { formCol: 0, readingCol: 1, enCol: 2, koCol: -1, notesCol: -1, tagsCol: -1, skipHeader: true },
    new Map([['学校', 'lex:1']]),
    new Set()
  );
  assert.equal(mapped.length, 2);
  assert.equal(mapped[0].isDuplicate, false);
  assert.equal(mapped[1].isDuplicate, true);
});

// ---------------------------------------------------------------------------
// Kotoba V4 Lexical Depth & Fluency Unit Tests
// ---------------------------------------------------------------------------
import {
  buildPathwayBlueprint,
  recommendNextDepthAction,
  PARAPHRASE_DRILLS,
  LEXICAL_ERROR_CORRECTION_DRILLS,
  buildCounterPracticeQuiz,
  buildDelayedTransferChallenges,
} from './fluencyPathways';
import type { CounterSpec } from '../types/content';

test('V4 evaluator accepts learner-owned personal aliases transparently without altering canonical answers', () => {
  const prompt: ExerciseItem = {
    id: 'v4-alias-1',
    family: 'meaning-typed',
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1',
    testedAbility: 'vocab-meaning',
    evaluationMode: 'bilingual-meaning',
    scheduledEligible: true,
    promptMain: '約束',
    expectedAnswers: ['promise', '약속'],
    hints: [],
    explanationEn: 'promise',
    explanationKo: '약속',
  };
  // Without personal alias, custom gloss fails
  assert.equal(evaluateAnswer(prompt, 'pledge', false, []).status, 'incorrect');
  // With learner-owned personal alias, accepted transparently
  const matched = evaluateAnswer(prompt, 'pledge', false, ['pledge']);
  assert.equal(matched.status, 'correct');
  assert.ok(matched.feedbackEn.toLowerCase().includes('personal'));
  // Canonical prompt answers remain untouched
  assert.equal(prompt.expectedAnswers.includes('pledge'), false);
});

test('V4 buildPathwayBlueprint tracks real learner evidence and recommendNextDepthAction prioritizes due reviews and gaps', () => {
  const prefs = createDefaultPreferences();
  prefs.activeGoalPreset = 'travel-japan';
  prefs.completedSeriesEpisodes = { 'ser:a1-kyoto-trip': ['p1', 'p2'] };
  prefs.completedBranchingIds = ['br:01'];

  const t0 = new Date('2026-06-01T09:00:00Z');
  const t10 = new Date('2026-06-11T09:00:00Z');
  const targets = Array.from({ length: 14 }, (_, i) => {
    let t = createNewMemoryTarget({
      entityType: 'lexeme',
      entityId: `lex:travel:${i}`,
      ability: 'vocab-meaning',
      now: t0,
    });
    t = applyFSRSReview(t, 'Good', 0.9, t0).updatedTarget;
    t = applyFSRSReview(t, 'Good', 0.9, t10).updatedTarget;
    return t;
  });

  const vocabById = new Map<string, LexicalEntry>(
    targets.map((t) => [
      t.entityId,
      {
        id: t.entityId,
        kanji: ['駅'],
        kana: ['えき'],
        primaryForm: '駅',
        primaryReading: 'えき',
        common: true,
        senses: [{ index: 0, en: ['station'], ko: ['역'], koGradable: true, pos: ['n'] }],
        level: 'A1',
        topics: ['travel'],
        frequencyTier: 'core-spoken',
        examples: [
          { id: 'ex1', ja: '駅へ行く。', en: 'Go to the station.', ko: '', senseIndex: 0, source: 'tatoeba-jmdict' },
          { id: 'ex2', ja: '次の駅で降ります。', en: 'I get off at the next station.', ko: '', senseIndex: 0, source: 'tatoeba-corpus' },
        ],
        constituentKanji: ['駅'],
        provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
      },
    ])
  );

  const bp = buildPathwayBlueprint({
    preset: 'travel-japan',
    preferences: prefs,
    targets,
    vocabById,
    now: t10,
  });
  assert.equal(bp.preset, 'travel-japan');
  assert.equal(bp.milestones.find((m) => m.id === 'ms:series-episodes')?.current, 2);
  assert.equal(bp.milestones.find((m) => m.id === 'ms:branching')?.current, 1);
  assert.equal(bp.milestones.find((m) => m.id === 'ms:vocab-established')?.current, 14);

  // Due reviews take top priority
  const recDue = recommendNextDepthAction({ dueCount: 8, targets, pathway: bp, now: t10 });
  assert.equal(recDue.kind, 'due-reviews');

  // With 0 due reviews and 14 receptive vs 0 productive -> activate-production
  const recGap = recommendNextDepthAction({ dueCount: 0, targets, pathway: bp, now: t10 });
  assert.equal(recGap.kind, 'activate-production');

  // Delayed transfer selects items reviewed >24h ago and picks secondary context
  const t15 = new Date('2026-06-15T09:00:00Z');
  const transfer = buildDelayedTransferChallenges(targets, vocabById, t15, 5);
  assert.equal(transfer.length, 5);
  assert.equal(transfer[0].exampleJa, '次の駅で降ります。');
  assert.ok(transfer[0].daysSinceLastReview >= 4);
});

test('V4 fluency studio drills, counter quiz generator, and 2026.12.3->2026.12.4 migration are valid and idempotent', () => {
  assert.ok(PARAPHRASE_DRILLS.length >= 12);
  assert.ok(LEXICAL_ERROR_CORRECTION_DRILLS.length >= 12);
  for (const d of LEXICAL_ERROR_CORRECTION_DRILLS) {
    assert.ok(d.options.includes(d.correctOption));
  }

  const sampleCounters: CounterSpec[] = [
    {
      id: 'ctr:hon',
      counter: '本',
      reading: 'ほん',
      level: 'A1',
      category: 'objects',
      meaningEn: 'Long cylindrical objects',
      meaningKo: '가늘고 긴 물건',
      koCounter: '자루 / 병 / 개',
      noteEn: 'Watch 1/6/8/10 gemination and 3 rendaku.',
      noteKo: '1·6·8·10 촉음화와 3 탁음화에 주의하세요.',
      example: {
        ja: 'ペンを三本買いました。',
        en: 'I bought three pens.',
        ko: '펜을 세 자루 샀습니다.',
      },
      forms: [
        { num: '1', kanji: '一本', reading: 'いっぽん', flag: 'gemination' },
        { num: '2', kanji: '二本', reading: 'にほん', flag: null },
        { num: '3', kanji: '三本', reading: 'さんぼん', flag: 'rendaku' },
      ],
    },
  ];
  const quiz = buildCounterPracticeQuiz(sampleCounters, 'all', 5);
  assert.equal(quiz.length, 1);
  assert.ok(quiz[0].options.includes(quiz[0].correctReading));
  assert.equal(quiz[0].flag, 'gemination');

  const t = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:jmdict:1358280', ability: 'vocab-meaning' });
  const mig = migrateLearnerStateForContentVersion({
    fromVersion: '2026.12.3',
    toVersion: '2026.12.4',
    targets: [t],
    decks: [],
    notes: [],
  });
  assert.equal(mig.migratedTargets.length, 1);
  assert.equal(mig.summary.remappedCount, 0);
  assert.equal(mig.summary.archivedSplitCount, 0);
});

// ---------------------------------------------------------------------------
// Kotoba V4 Quality-of-Life & Study Ergonomics Unit Tests
// ---------------------------------------------------------------------------
import {
  appendRecentLookup,
  buildReviewHeatmap,
  convertRomajiImeLive,
  finalizeAutoImeSubmission,
  isTargetBuriedToday,
  resolveJapaneseSelection,
} from './qolHelpers';
import { toLocalDateString } from './fsrsEngine';
import type { KanjiEntry } from '../types/content';
import type { ReviewEvent } from '../types/learner';

test('QoL bury skips due target for today only without mutating FSRS intervals or lapses', () => {
  const today = new Date('2026-07-10T10:00:00Z');
  const tomorrow = new Date('2026-07-11T10:00:00Z');
  const t = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:bury:1',
    ability: 'vocab-meaning',
    now: new Date('2026-07-01T10:00:00Z'),
  });
  const beforeStability = t.card.stability;
  const beforeLapses = t.card.lapses;
  const buriedTarget = { ...t, buriedUntil: toLocalDateString(today) };

  assert.equal(isTargetBuriedToday(buriedTarget, today), true);
  assert.equal(isTargetBuriedToday(buriedTarget, tomorrow), false);
  assert.equal(buriedTarget.card.stability, beforeStability);
  assert.equal(buriedTarget.card.lapses, beforeLapses);

  const prefs = createDefaultPreferences();
  const planToday = buildAdaptiveDailyPlan({
    targets: [buriedTarget],
    confusions: [],
    lessonProgress: [],
    preferences: prefs,
    curriculum: null,
    audioAvailable: false,
    now: today,
  });
  assert.equal(planToday.dueVocabTargets.length, 0);

  const planTomorrow = buildAdaptiveDailyPlan({
    targets: [buriedTarget],
    confusions: [],
    lessonProgress: [],
    preferences: prefs,
    curriculum: null,
    audioAvailable: false,
    now: tomorrow,
  });
  assert.equal(planTomorrow.dueVocabTargets.length, 1);
});

test('QoL Auto-IME converts Romaji live with OS-IME composition guard and finalizes trailing n', () => {
  assert.equal(convertRomajiImeLive('taberu', 'hiragana', false), 'たべる');
  assert.equal(convertRomajiImeLive('ko-hi-', 'katakana', false), 'コーヒー');
  // Composition guard leaves raw text untouched while native OS IME is composing
  assert.equal(convertRomajiImeLive('taberu', 'hiragana', true), 'taberu');
  // Live IME preserves pending single trailing 'n' while typing; submission finalizes it to 'ん'
  const liveN = convertRomajiImeLive('hon', 'hiragana', false);
  assert.equal(liveN, 'ほn');
  assert.equal(finalizeAutoImeSubmission(liveN, 'hiragana'), 'ほん');
});

test('QoL buildReviewHeatmap aggregates 90 days of real ReviewEvents with accurate streaks and levels', () => {
  const anchor = new Date('2026-07-10T12:00:00');
  const baseCard = createNewMemoryTarget({ entityType: 'lexeme', entityId: 'lex:1', ability: 'vocab-meaning' }).card;
  const mkEvent = (localDate: string, idx: number): ReviewEvent => ({
    eventId: `ev-${localDate}-${idx}`,
    targetId: 't:1',
    timestamp: `${localDate}T10:00:00.000Z`,
    localDate,
    sessionId: 'sess-1',
    exerciseFamily: 'meaning-typed',
    testedAbility: 'vocab-meaning',
    evaluationMethod: 'deterministic-typed',
    outcome: 'correct',
    rating: 'Good',
    countsAsIndependent: true,
    hintDisclosedAnswer: false,
    recentRelatedExposure: false,
    prevCard: baseCard,
    nextCard: baseCard,
    prevRevision: 0,
    nextRevision: 1,
    schedulerVersion: 'fsrs-6',
    contentVersion: '2026.12.4',
  });

  const events: ReviewEvent[] = [
    ...Array.from({ length: 5 }, (_, i) => mkEvent('2026-07-08', i)),
    ...Array.from({ length: 12 }, (_, i) => mkEvent('2026-07-09', i)),
    ...Array.from({ length: 24 }, (_, i) => mkEvent('2026-07-10', i)),
  ];

  const hm = buildReviewHeatmap(events, 90, anchor);
  assert.equal(hm.cells.length, 90);
  assert.equal(hm.activeDays, 3);
  assert.equal(hm.totalReviews, 41);
  assert.equal(hm.currentStreak, 3);
  assert.equal(hm.longestStreak, 3);
  assert.equal(hm.maxDayCount, 24);
  assert.equal(hm.cells[hm.cells.length - 1].level, 4);
  assert.equal(hm.cells[0].level, 0);
});

test('QoL appendRecentLookup deduplicates and caps at 30, and resolveJapaneseSelection deinflects verbs and kanji', () => {
  let list = appendRecentLookup([], {
    entityType: 'lexeme',
    entityId: 'lex:0',
    label: '食べる',
    sublabel: 'たべる',
  });
  for (let i = 1; i <= 35; i++) {
    list = appendRecentLookup(list, {
      entityType: 'lexeme',
      entityId: `lex:${i}`,
      label: `語${i}`,
      sublabel: `ご${i}`,
    });
  }
  assert.equal(list.length, 30);
  // Re-viewing an existing entry moves it to index 0 without duplicating
  list = appendRecentLookup(list, {
    entityType: 'lexeme',
    entityId: 'lex:10',
    label: '語10',
    sublabel: 'ご10',
  });
  assert.equal(list.length, 30);
  assert.equal(list[0].entityId, 'lex:10');

  const taberu: LexicalEntry = {
    id: 'lex:taberu',
    kanji: ['食べる'],
    kana: ['たべる'],
    primaryForm: '食べる',
    primaryReading: 'たべる',
    common: true,
    senses: [{ index: 0, en: ['to eat'], ko: ['먹다'], koGradable: true, pos: ['v1'] }],
    level: 'A1',
    topics: [],
    frequencyTier: 'core-spoken',
    examples: [],
    constituentKanji: ['食'],
    provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
  };
  const shokuKanji: KanjiEntry = {
    id: 'kanji:U+98DF',
    literal: '食',
    unicode: 'U+98DF',
    isJoyo: true,
    band: 'A1',
    grade: 2,
    strokes: 9,
    freq: 300,
    jlptEstimate: 'N5',
    radicalNumber: 184,
    components: ['人', '良'],
    onYomi: ['ショク'],
    kunYomi: ['た.べる'],
    meaningsEn: ['eat', 'food'],
    meaningsKo: ['먹을 식'],
    koreanHangul: ['식'],
    similarKanji: [],
    exampleVocabIds: ['lex:taberu'],
    hasStrokeOrder: true,
    provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
  };
  const kanjiMap = new Map<string, KanjiEntry>([['食', shokuKanji]]);

  // Direct match
  const direct = resolveJapaneseSelection('食べる', [taberu], kanjiMap);
  assert.equal(direct?.matchType, 'lexeme');
  assert.equal(direct?.lexeme?.id, 'lex:taberu');

  // Inflected verb match (食べました -> 食べる)
  const inflected = resolveJapaneseSelection('食べました。', [taberu], kanjiMap);
  assert.equal(inflected?.matchType, 'lexeme');
  assert.equal(inflected?.lexeme?.id, 'lex:taberu');

  // Single kanji fallback
  const kanjiRes = resolveJapaneseSelection('食', [taberu], kanjiMap);
  assert.equal(kanjiRes?.matchType, 'kanji');
  assert.equal(kanjiRes?.kanji?.literal, '食');
});

// ---------------------------------------------------------------------------
// Kotoba Kanji & Vocabulary Retention Engines Unit Tests
// ---------------------------------------------------------------------------
import {
  VISUAL_TWIN_CLUSTERS,
  buildVisualTwinQuiz,
  computeVisualTwinDiff,
  getAllKeiseiSeriesHydrated,
  getKeiseiBreakdown,
} from './kanjiRetention';
import {
  getStrokeStartGuide,
  parseSvgPathToPoints,
  validateDrawnStroke,
} from './strokeValidation';
import {
  TRANSITIVITY_PAIRS,
  buildTransitivityDrills,
  findTransitivityPairForWord,
} from './transitivityPairs';
import {
  buildActiveLeechQueue,
  buildSentenceScramblePuzzles,
  chunkJapaneseIntoBunsetsu,
  findIPlusOneSentences,
  selectRotatingExample,
} from './vocabRetention';

function makeTestKanji(
  literal: string,
  onYomi: string[],
  kunYomi: string[],
  components: string[],
  meaningsEn: string[],
  meaningsKo: string[] = []
): KanjiEntry {
  return {
    id: `kanji:${literal}`,
    literal,
    unicode: `U+${literal.codePointAt(0)?.toString(16).toUpperCase()}`,
    isJoyo: true,
    band: 'A2',
    grade: 3,
    strokes: 10,
    freq: 400,
    jlptEstimate: 'N4',
    radicalNumber: 1,
    components,
    onYomi,
    kunYomi,
    meaningsEn,
    meaningsKo,
    koreanHangul: [],
    similarKanji: [],
    exampleVocabIds: [],
    hasStrokeOrder: true,
    provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
  };
}

test('Retention: Keisei phonetic families identify regular sound siblings vs exceptions', () => {
  const map = new Map<string, KanjiEntry>([
    ['青', makeTestKanji('青', ['セイ', 'ショウ'], ['あお'], ['青'], ['blue'], ['푸를 청'])],
    ['晴', makeTestKanji('晴', ['セイ'], ['は.れる'], ['日', '青'], ['clear up'], ['갤 청'])],
    ['清', makeTestKanji('清', ['セイ', 'ショウ'], ['きよ.い'], ['氵', '青'], ['pure'], ['맑을 청'])],
    ['寺', makeTestKanji('寺', ['ジ'], ['てら'], ['土', '寸'], ['temple'], ['절 사'])],
    ['時', makeTestKanji('時', ['ジ'], ['とき'], ['日', '寺'], ['time'], ['때 시'])],
    ['持', makeTestKanji('持', ['ジ'], ['も.つ'], ['扌', '寺'], ['hold'], ['가질 지'])],
    ['待', makeTestKanji('待', ['タイ'], ['ま.つ'], ['彳', '寺'], ['wait'], ['기다릴 대'])],
    ['特', makeTestKanji('特', ['トク'], [], ['牛', '寺'], ['special'], ['특별할 특'])],
  ]);

  const seiBreakdown = getKeiseiBreakdown(map.get('晴')!, map);
  assert.ok(seiBreakdown);
  assert.equal(seiBreakdown.series.phonetic, '青');
  assert.equal(seiBreakdown.isRegular, true);
  assert.equal(seiBreakdown.matchedOnYomi, 'セイ');
  assert.ok(seiBreakdown.semanticComponents.includes('日'));
  assert.ok(seiBreakdown.regularSiblings.some((s) => s.kanji.literal === '清'));

  const tokuBreakdown = getKeiseiBreakdown(map.get('特')!, map);
  assert.ok(tokuBreakdown);
  assert.equal(tokuBreakdown.series.phonetic, '寺');
  assert.equal(tokuBreakdown.isRegular, false);
  assert.ok(tokuBreakdown.regularSiblings.some((s) => s.kanji.literal === '時'));
  assert.ok(tokuBreakdown.exceptionSiblings.some((s) => s.kanji.literal === '待'));

  const hydrated = getAllKeiseiSeriesHydrated(map);
  assert.ok(hydrated.length >= 2);
  assert.ok(hydrated.some((h) => h.series.phonetic === '青' && h.regularityPct === 100));
});

test('Retention: Visual Twin diff separates shared vs unique components and builds valid quiz questions', () => {
  const map = new Map<string, KanjiEntry>([
    ['待', makeTestKanji('待', ['タイ'], ['ま.つ'], ['彳', '寺'], ['wait'], ['기다리다'])],
    ['持', makeTestKanji('持', ['ジ'], ['も.つ'], ['扌', '寺'], ['hold'], ['가지다'])],
    ['特', makeTestKanji('特', ['トク'], [], ['牛', '寺'], ['special'], ['특별'])],
    ['時', makeTestKanji('時', ['ジ'], ['とき'], ['日', '寺'], ['time'], ['시간'])],
  ]);

  const cluster = VISUAL_TWIN_CLUSTERS.find((c) => c.id === 'twin:teru-series');
  assert.ok(cluster);

  const diffs = computeVisualTwinDiff(cluster, map);
  assert.equal(diffs.length, 4);
  for (const d of diffs) {
    assert.ok(d.sharedComponents.includes('寺'));
    assert.equal(d.uniqueComponents.length, 1);
  }
  assert.deepEqual(diffs.find((d) => d.kanji.literal === '待')?.uniqueComponents, ['彳']);
  assert.deepEqual(diffs.find((d) => d.kanji.literal === '持')?.uniqueComponents, ['扌']);

  const quiz = buildVisualTwinQuiz(map, 'twin:teru-series', 99, 4);
  assert.equal(quiz.length, 4);
  for (const q of quiz) {
    assert.equal(q.options.length, 4);
    assert.ok(q.options.some((o) => o.literal === q.correctLiteral));
    assert.ok(q.cueEn.length > 0 && q.cueKo.length > 0);
  }
});

test('Retention: KanjiVG stroke validator accepts clean forward stroke and rejects reversed or off-start strokes', () => {
  // Horizontal left-to-right stroke in KanjiVG 0..109 space
  const pathD = 'M15,55 C38,54 70,53 94,55';
  const parsed = parseSvgPathToPoints(pathD, 12);
  assert.ok(parsed.length >= 10);

  const guide = getStrokeStartGuide(pathD);
  assert.ok(guide);
  assert.ok(guide.start.x < 20 && guide.arrowTip.x > guide.start.x);

  const canvasSize = 218; // 2x KanjiVG 109 space
  const forwardUser = [
    { x: 32, y: 110 },
    { x: 90, y: 109 },
    { x: 145, y: 108 },
    { x: 186, y: 110 },
  ];
  const okRes = validateDrawnStroke({
    userPoints: forwardUser,
    canvasSize,
    expectedPathD: pathD,
  });
  assert.equal(okRes.accepted, true);
  assert.ok(okRes.score >= 80);

  // Reversed direction (right-to-left) must be rejected as wrong-direction
  const reversedUser = [...forwardUser].reverse();
  const revRes = validateDrawnStroke({
    userPoints: reversedUser,
    canvasSize,
    expectedPathD: pathD,
  });
  assert.equal(revRes.accepted, false);
  assert.equal(revRes.reason, 'wrong-direction');

  // Far start point must be rejected as wrong-start
  const badStartUser = [
    { x: 32, y: 20 },
    { x: 100, y: 60 },
    { x: 186, y: 110 },
  ];
  const startRes = validateDrawnStroke({
    userPoints: badStartUser,
    canvasSize,
    expectedPathD: pathD,
  });
  assert.equal(startRes.accepted, false);
  assert.equal(startRes.reason, 'wrong-start');
});

test('Retention: Rotating review contexts cycle across examples by revision and i+1 finder ranks strict i+1 first', () => {
  const mkLex = (
    id: string,
    form: string,
    reading: string,
    examples: { id: string; ja: string; en: string; ko: string }[]
  ): LexicalEntry => ({
    id,
    kanji: [form],
    kana: [reading],
    primaryForm: form,
    primaryReading: reading,
    common: true,
    senses: [{ index: 0, en: ['meaning'], ko: ['뜻'], koGradable: true, pos: ['n'] }],
    level: 'A1',
    topics: [],
    frequencyTier: 'core-spoken',
    examples: examples.map((e) => {
      const idx = Math.max(0, e.ja.indexOf(form));
      return {
        ...e,
        senseIndex: 0,
        clozeEligible: true,
        targetSpans: [{ surface: form, start: idx, end: idx + form.length }],
        source: 'kotoba-authored' as const,
      };
    }),
    constituentKanji: [],
    provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
  });

  const knownWord = mkLex('lex:mizu', '水', 'みず', []);
  const unknownExtra = mkLex('lex:yama', '山', 'やま', []);
  const targetWord = mkLex('lex:nomu', '飲む', 'のむ', [
    { id: 'ex1', ja: '冷たい水を飲む。', en: 'Drink cold water.', ko: '찬 물을 마시다.' },
    { id: 'ex2', ja: '山で水を飲む。', en: 'Drink water on the mountain.', ko: '산에서 물을 마시다.' },
    { id: 'ex3', ja: '毎朝、水を飲む。', en: 'Drink water every morning.', ko: '매일 아침 물을 마시다.' },
  ]);

  const r0 = selectRotatingExample({ entry: targetWord, revision: 0 });
  const r1 = selectRotatingExample({ entry: targetWord, revision: 1 });
  const r2 = selectRotatingExample({ entry: targetWord, revision: 2 });
  assert.equal(r0.total, 3);
  assert.equal(r0.example?.id, 'ex1');
  assert.equal(r1.example?.id, 'ex2');
  assert.equal(r2.example?.id, 'ex3');

  // Learner knows 水 (established) but not 飲む or 山
  const knownTarget = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:mizu',
    ability: 'vocab-meaning',
  });
  knownTarget.card.reps = 5;
  knownTarget.card.state = 2; // Review
  knownTarget.card.stability = 30;
  knownTarget.directSuccessCount = 3;
  knownTarget.independentSuccessDays = ['2026-07-01', '2026-07-09'];
  knownTarget.maxSuccessfulDelayDays = 8;

  const matches = findIPlusOneSentences({
    vocabList: [knownWord, unknownExtra, targetWord],
    targets: [knownTarget],
    focusLexemeId: 'lex:nomu',
  });
  assert.ok(matches.length >= 2);
  // Strict i+1 (only 飲む unknown) must rank ahead of 2-unknown sentence containing 山
  assert.equal(matches[0].isStrictIPlusOne, true);
  assert.equal(matches[0].unknownCount, 1);
  const twoUnknown = matches.find((m) => m.sentenceJa.includes('山'));
  assert.ok(twoUnknown);
  assert.equal(twoUnknown.isStrictIPlusOne, false);
  assert.equal(twoUnknown.unknownCount, 2);
});

test('Retention: Bunsetsu scramble, transitivity pairs, and active leech rescue respect graduation semantics', () => {
  // 1. Bunsetsu chunking produces 3..7 natural chunks with particles attached
  const chunks = chunkJapaneseIntoBunsetsu('私は昨日図書館で日本語の本を読みました。');
  assert.ok(chunks.length >= 3 && chunks.length <= 7);
  assert.ok(chunks.some((c) => c.endsWith('は')));
  assert.ok(chunks.some((c) => c.endsWith('で')));
  assert.ok(chunks.some((c) => c.endsWith('を')));

  const sampleLex: LexicalEntry = {
    id: 'lex:hon',
    kanji: ['本'],
    kana: ['ほん'],
    primaryForm: '本',
    primaryReading: 'ほん',
    common: true,
    senses: [{ index: 0, en: ['book'], ko: ['책'], koGradable: true, pos: ['n'] }],
    level: 'A1',
    topics: [],
    frequencyTier: 'core-spoken',
    examples: [
      {
        id: 'e1',
        ja: '私は昨日図書館で本を読みました。',
        en: 'I read a book at the library yesterday.',
        ko: '어제 도서관에서 책을 읽었습니다.',
        senseIndex: 0,
        clozeEligible: true,
        targetSpans: [{ surface: '本', start: 9, end: 10 }],
        source: 'kotoba-authored',
      },
    ],
    constituentKanji: ['本'],
    provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
  };
  const puzzles = buildSentenceScramblePuzzles({ vocabList: [sampleLex], seed: 12, limit: 5 });
  assert.equal(puzzles.length, 1);
  assert.ok(puzzles[0].correctTiles.length >= 3);
  assert.equal(puzzles[0].shuffledTiles.length, puzzles[0].correctTiles.length);

  // 2. Transitivity pair lookup and drill generation
  assert.ok(TRANSITIVITY_PAIRS.length >= 35);
  const foundOpen = findTransitivityPairForWord('開ける', 'あける');
  assert.ok(foundOpen);
  assert.equal(foundOpen.side, 'transitive');
  assert.equal(foundOpen.pair.intransitive.form, '開く');

  const drills = buildTransitivityDrills({ pattern: 'aru-eru', seed: 7, limit: 5 });
  assert.equal(drills.length, 5);
  for (const d of drills) {
    assert.equal(d.options.length, 2);
    assert.equal(d.particleCue, d.targetSide === 'intransitive' ? 'が' : 'を');
  }

  // 3. Active Leech Rescue queue surfaces stubborn items and hides them once rescued until re-lapsed
  const leechTarget = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:hon',
    ability: 'vocab-reading',
    now: new Date('2026-07-01T10:00:00Z'),
  });
  leechTarget.card.lapses = 3;
  leechTarget.updatedAt = '2026-07-05T10:00:00.000Z';

  const vocabById = new Map<string, LexicalEntry>([['lex:hon', sampleLex]]);
  const qBefore = buildActiveLeechQueue({
    targets: [leechTarget],
    confusions: [],
    vocabById,
    kanjiById: new Map(),
    kanjiByLiteral: new Map(),
  });
  assert.equal(qBefore.length, 1);
  assert.equal(qBefore[0].lapses, 3);

  // Marking rescued AFTER updatedAt graduates it out of active queue without touching FSRS card
  const rescuedTarget = { ...leechTarget, leechRescuedAt: '2026-07-06T10:00:00.000Z' };
  const qAfterRescue = buildActiveLeechQueue({
    targets: [rescuedTarget],
    confusions: [],
    vocabById,
    kanjiById: new Map(),
    kanjiByLiteral: new Map(),
  });
  assert.equal(qAfterRescue.length, 0);

  // If the learner lapses again AFTER rescue, it re-surfaces cleanly
  const relapsedTarget = { ...rescuedTarget, updatedAt: '2026-07-08T10:00:00.000Z' };
  const qRelapsed = buildActiveLeechQueue({
    targets: [relapsedTarget],
    confusions: [],
    vocabById,
    kanjiById: new Map(),
    kanjiByLiteral: new Map(),
  });
  assert.equal(qRelapsed.length, 1);
});
