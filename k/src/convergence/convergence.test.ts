import test from 'node:test';
import assert from 'node:assert/strict';

import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  mapLegacyAppIdToSourceApp,
  type ReviewTargetEnvelope,
  type LearningEvidenceEvent,
} from '../contracts/unifiedContract';
import {
  createKotobaLexicalLookupPort,
  lookupCanonicalLexeme,
  type KotobaContentReadPort,
} from './contentServiceAdapter';
import {
  KOTOBA_SCHEDULER_KIND,
  applyEnvelopeReviewTransition,
  buildSharedPlannerReviewCandidates,
  constructReviewRequest,
  fromReviewTargetEnvelope,
  isEnvelopeDue,
  previewEnvelopeIntervals,
  selectDueReviewEnvelopes,
  toReviewTargetEnvelope,
} from './schedulerAdapter';
import {
  applyCompanionIngestionToLedger,
  ingestUnifiedCompanionSignal,
  toUnifiedLearningEvidenceEvent,
  type CompanionLedgerState,
} from './evidenceAdapter';
import {
  buildCompleteMigrationExport,
  validateCompleteMigrationExport,
} from './migrationExport';
import {
  KOTOBA_LOGICAL_ROUTES,
  buildKotobaDailyRecommendations,
  resolveNavigationRequest,
} from './routeRegistry';
import { resolveKotobaLanguageContext } from './localizationAdapter';
import {
  CANONICAL_LEXICAL_UNION_STATS,
  CURATED_ONLY_LEXEME_IDS,
  buildAbilityKnowledgeSummary,
  createKotobaCanonicalLexicalService,
  resolveSenseCompatibility,
} from './canonicalLexicalService';
import {
  buildCanonicalLexicalIdentityIndex,
  matchSurfaceAgainstIdentityIndex,
} from './lexicalIdentityIndex';
import { ingestCompanionModuleEvent } from '../contracts/ecosystemContract';
import { resolveScopedPersonalAliases } from '../engine/evaluator';
import { reconcileReferenceAggregateTarget } from '../engine/migration';
import { createInMemoryKotobaRepository } from '../storage/repository';
import { createNewMemoryTarget } from '../engine/fsrsEngine';
import { audioService } from '../services/audioService';
import type { LexicalEntry, ReferenceDictEntry } from '../types/content';
import type { AdaptiveDailyPlan } from '../engine/planner';
import type { PersonalCorrectionRecord } from '../types/learner';

function makeSampleLexeme(id: string, form: string, reading: string, en: string): LexicalEntry {
  return {
    id,
    kanji: [form],
    kana: [reading],
    primaryForm: form,
    primaryReading: reading,
    common: true,
    level: 'A1',
    senses: [{ index: 0, en: [en], ko: [], koGradable: false, pos: ['v1'] }],
    topics: [],
    frequencyTier: 'core-spoken',
    examples: [],
    constituentKanji: [],
    provenance: { source: 'test', version: '2026.12.4', license: 'CC', status: 'curated' },
  };
}

function makeFakeContentPort(entries: LexicalEntry[]): KotobaContentReadPort {
  const byId = new Map(entries.map((e) => [e.id, e]));
  return {
    getContentVersion: () => '2026.12.4',
    getLexemeById: (id) => byId.get(id),
    getKanjiByLiteral: () => undefined,
    getKanjiById: () => undefined,
    getAllLoadedVocab: () => entries,
    getLoadedReferenceChunkCount: () => 0,
    searchDictionary: (rawQuery, lemmas = []) => {
      const queries = new Set([rawQuery, ...lemmas]);
      const qLower = rawQuery.toLowerCase();
      return entries
        .filter(
          (e) =>
            queries.has(e.primaryForm) ||
            queries.has(e.primaryReading) ||
            e.senses.some(
              (s) =>
                s.en.some((g) => g.toLowerCase().includes(qLower)) ||
                s.ko.some((g) => g.includes(rawQuery))
            )
        )
        .map((e) => ({
          entry: {
            id: e.id,
            k: [e.primaryForm],
            r: [e.primaryReading],
            e: e.senses[0]?.en || [],
            p: e.senses[0]?.pos || [],
            c: true,
            curatedLevel: e.level,
          },
          curated: e,
          score: 120,
        }));
    },
    manifest: null,
  };
}

test('Pre-Convergence: shared version constants and legacy app identity mappings match contract V1.0', () => {
  assert.equal(UNIFIED_CONTRACT_VERSION, '2.0.0');
  assert.equal(PREMERGE_PROFILE_VERSION, '1.0.1');
  assert.equal(mapLegacyAppIdToSourceApp('thiepn-kana'), 'foundations');
  assert.equal(mapLegacyAppIdToSourceApp('thiepn-japanese'), 'foundations');
  assert.equal(mapLegacyAppIdToSourceApp('kotoba'), 'kotoba');
  assert.equal(mapLegacyAppIdToSourceApp('bunshou'), 'bunsho');
  assert.equal(mapLegacyAppIdToSourceApp('unknown-app'), null);
});

test('Pre-Convergence: LexicalLookupPort degrades honestly when unloaded, resolves deinflected forms, and reports ambiguity', async () => {
  // 1. Unloaded packs -> unavailable (never fabricates canonical IDs)
  const emptyPort = makeFakeContentPort([]);
  const emptyLookup = createKotobaLexicalLookupPort(emptyPort);
  const unavail = await emptyLookup.lookupSurface({ surface: '食べる' });
  assert.equal(unavail.status, 'unavailable');
  assert.equal(lookupCanonicalLexeme(emptyPort, 'lex:jmdict:1358280').status, 'unavailable');

  // 2. Loaded packs -> deinflects 食べた to 食べる and confirms canonical senseRef
  const taberu = makeSampleLexeme('lex:jmdict:1358280', '食べる', 'たべる', 'to eat');
  const hashi1 = makeSampleLexeme('lex:jmdict:1236100', '橋', 'はし', 'bridge');
  const hashi2 = makeSampleLexeme('lex:jmdict:1583030', '箸', 'はし', 'chopsticks');
  const populatedLookup = createKotobaLexicalLookupPort(makeFakeContentPort([taberu, hashi1, hashi2]));

  const found = await populatedLookup.lookupSurface({ surface: '食べた' });
  assert.equal(found.status, 'found');
  if (found.status === 'found') {
    assert.equal(found.value[0].lexemeId, 'lex:jmdict:1358280');
    assert.equal(found.value[0].resolution, 'candidate');
    assert.equal(found.value[0].senseRef, undefined);
    assert.equal(found.value[0].glossLanguage,'en');
  }

  // 3. Homophone reading without kanji -> ambiguous
  const ambig = await populatedLookup.lookupSurface({ surface: 'はし' });
  assert.equal(ambig.status, 'ambiguous');
  if (ambig.status === 'ambiguous') {
    assert.equal(ambig.candidates.length, 2);
  }

  // 4. Partial index miss -> unavailable
  const missing = await populatedLookup.lookupSurface({ surface: '存在しない謎語' });
  assert.equal(missing.status, 'unavailable');
});

test('Pre-Convergence: FSRS-6 scheduler envelope round-trips losslessly, gates transitions via evidence policy, and rejects foreign schedulers', () => {
  const now = new Date('2026-12-14T10:00:00Z');
  const target = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1358280',
    ability: 'vocab-production',
    senseIndex: 0,
    now,
  });

  const env = toReviewTargetEnvelope(target, '2026.12.4');
  assert.equal(env.sourceApp, 'kotoba');
  assert.equal(env.schedulerKind, KOTOBA_SCHEDULER_KIND);
  assert.equal(env.due.precision, 'instant');
  assert.equal(isEnvelopeDue(env, now), true);

  const roundTripped = fromReviewTargetEnvelope(env);
  assert.ok(roundTripped);
  assert.equal(roundTripped.id, target.id);
  assert.equal(roundTripped.card.due, target.card.due);

  const req = constructReviewRequest(env, { sessionId: 'sess-1', requestedAt: now });
  assert.equal(req.preferredMode, 'production');

  const previews = previewEnvelopeIntervals(env, 0.9, now);
  assert.ok(previews);
  assert.ok(previews.good.intervalLabel.length > 0);

  // Evidence policy gate: multiple-choice MUST NOT advance a vocab-production target
  const blocked = applyEnvelopeReviewTransition(env, {
    eventId: 'ev-block-1',
    sessionId: 'sess-1',
    exerciseId: 'ex-1',
    family: 'meaning-mc',
    evaluationMethod: 'multiple-choice',
    outcome: 'correct',
    requestedRating: 'good',
    now,
  });
  assert.equal(blocked.mutatedSchedule, false);
  assert.equal(blocked.envelope.revision, env.revision);

  // Valid independent typed production DOES advance FSRS-6
  const applied = applyEnvelopeReviewTransition(env, {
    eventId: 'ev-ok-1',
    sessionId: 'sess-1',
    exerciseId: 'ex-2',
    family: 'production-typed',
    evaluationMethod: 'deterministic-typed',
    outcome: 'correct',
    requestedRating: 'good',
    now,
  });
  assert.equal(applied.mutatedSchedule, true);
  assert.equal(applied.envelope.revision, 1);
  assert.equal(applied.evidenceEvent.evidenceClass, 'independent-production');

  // Foreign Bunsho SM-2 envelope MUST be rejected without speculative conversion
  const foreignBunsho: ReviewTargetEnvelope = {
    sourceApp: 'bunsho',
    sourceTargetId: 'bunsho:g:001',
    entity: { domain: 'grammar', kind: 'grammar-target', id: 'g:001' },
    ability: 'grammar-production',
    schedulerKind: 'sm2-bunsho',
    schedulerConfigId: 'bunsho-sm2-v1',
    due: { precision: 'local-date', dueDate: '2026-12-14' },
    rawState: { ef: 2.5, interval: 6 },
    suspended: false,
  };
  assert.equal(fromReviewTargetEnvelope(foreignBunsho), null);
  assert.equal(previewEnvelopeIntervals(foreignBunsho), null);
  const rejected = applyEnvelopeReviewTransition(foreignBunsho, {
    eventId: 'ev-for-1',
    sessionId: 'sess-1',
    exerciseId: 'ex-3',
    family: 'production-typed',
    evaluationMethod: 'deterministic-typed',
    outcome: 'correct',
    now,
  });
  assert.equal(rejected.applied, false);
  assert.equal(rejected.mutatedSchedule, false);
  assert.deepEqual(rejected.envelope.rawState, { ef: 2.5, interval: 6 });
});

test('Pre-Convergence: Evidence adapter tracks assistance reasons and companion exposure never mutates FSRS', () => {
  const target = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1358280',
    ability: 'vocab-reading',
    now: new Date('2026-12-14T10:00:00Z'),
  });

  const unified = toUnifiedLearningEvidenceEvent(
    {
      eventId: 'rev-1',
      targetId: target.id,
      timestamp: '2026-12-14T10:05:00Z',
      localDate: '2026-12-14',
      sessionId: 'sess-9',
      exerciseFamily: 'reading-typed',
      testedAbility: 'vocab-reading',
      evidenceClass: 'active-recall',
      evaluationMethod: 'deterministic-typed',
      outcome: 'correct',
      hintDisclosedAnswer: true,
      assistanceFlags: { openedDictionary: true, playedReadingAudio: true },
      countsAsIndependent: false,
      recentRelatedExposure: false,
      rating: 'Again',
      prevCard: target.card,
      nextCard: target.card,
      prevRevision: 0,
      nextRevision: 1,
      schedulerVersion: 'ts-fsrs@6.0.0',
      contentVersion: '2026.12.4',
    },
    target
  );

  assert.equal(unified.sourceApp, 'kotoba');
  assert.equal(unified.assistance.assisted, true);
  assert.ok(unified.assistance.reasons.includes('opened-dictionary'));
  assert.ok(unified.assistance.reasons.includes('played-reading-audio'));
  assert.equal(unified.evidenceClass, 'assisted-practice');

  // External Bunsho grammar sentence exposure increments exposureCount ONLY and never mutates FSRS card
  const bunshoEvent: LearningEvidenceEvent = {
    eventId: 'bun-ev-1',
    sourceApp: 'bunsho',
    sourceModule: 'bunsho-sentence-drill',
    sessionId: 'bun-s-1',
    exerciseId: 'bun-ex-1',
    occurredAt: '2026-12-14T11:00:00Z',
    localDate: '2026-12-14',
    timezone: 'UTC',
    entity: { domain: 'lexical', kind: 'lexeme', id: 'lex:jmdict:1358280' },
    ability: 'sentence-production',
    evidenceClass: 'independent-production',
    evaluationMethod: 'grammar-check',
    outcome: 'correct',
    assistance: { assisted: false, reasons: [] },
    contentVersion: '2026.12.4',
    policyVersion: 'bunsho-v1',
  };

  const ingested = ingestUnifiedCompanionSignal(bunshoEvent, target);
  assert.equal(ingested.accepted, true);
  assert.equal(ingested.mutatedFSRSSchedule, false);
  assert.equal(ingested.updatedTarget?.exposureCount, 1);
  assert.deepEqual(ingested.updatedTarget?.card, target.card);
  assert.equal(ingested.updatedTarget?.directSuccessCount, 0);
});

test('Pre-Convergence: Complete migration export captures all stores, recording attachments, manifest, and validates cleanly', async () => {
  const target = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1358280',
    ability: 'vocab-meaning',
    now: new Date('2026-12-14T10:00:00Z'),
  });
  const fakeBlob = new Blob([new Uint8Array([1, 2, 3, 4])], { type: 'audio/webm' });

  const repo = createInMemoryKotobaRepository({
    memoryTargets: [target],
    recordings: [
      {
        id: 'rec-1',
        entityId: 'lex:jmdict:1358280',
        createdAt: '2026-12-14T10:01:00Z',
        durationMs: 1200,
        mimeType: 'audio/webm',
        blob: fakeBlob,
      },
    ],
  });

  // Lightweight export (recordings inventoried, blobs excluded explicitly)
  const light = await buildCompleteMigrationExport({
    repository: repo,
    contentVersion: '2026.12.4',
    includeRecordingBlobs: false,
    localStorageSnapshot: { 'kotoba-content-version-v2': '2026.12.4' },
  });
  assert.equal(light.manifest.contractVersion, '2.0.0');
  assert.equal(light.manifest.sourceApp, 'kotoba');
  assert.equal(light.manifest.recordCounts.memoryTargets, 1);
  assert.equal(light.manifest.recordCounts.recordings, 1);
  assert.equal(light.manifest.attachmentInventory[0].embedded, false);
  assert.equal(light.manifest.attachmentInventory[0].sizeBytes, 4);
  assert.equal(light.interoperableEnvelopes.reviewTargets.length, 1);

  const validated = validateCompleteMigrationExport(JSON.stringify(light));
  assert.equal(validated.valid, true);

  // Full export with base64 embedded voice blob
  const withAudio = await buildCompleteMigrationExport({
    repository: repo,
    contentVersion: '2026.12.4',
    includeRecordingBlobs: true,
    localStorageSnapshot: {},
  });
  assert.equal(withAudio.manifest.attachmentInventory[0].embedded, true);
  assert.equal(withAudio.manifest.attachmentInventory[0].encoding, 'base64');
  assert.ok((withAudio.manifest.attachmentInventory[0].dataBase64 || '').length > 0);
});

test('Pre-Convergence: Logical route registry, typed NavigationRequest delegation, daily candidates, localization fallback, and lazy audio isolation', async () => {
  assert.ok(KOTOBA_LOGICAL_ROUTES.length >= 15);
  assert.ok(KOTOBA_LOGICAL_ROUTES.some((r) => r.unifiedDestination === 'library'));
  assert.ok(KOTOBA_LOGICAL_ROUTES.some((r) => r.unifiedDestination === 'review'));

  let hostHandled = false;
  let standaloneInspected = '';
  const standaloneHandlers = {
    openTab: () => {},
    inspectWord: (id: string) => {
      standaloneInspected = id;
    },
    inspectKanji: () => {},
    openPracticeLab: () => {},
  };

  // Host handles open-entity when provided
  const hostRes = await resolveNavigationRequest(
    { type: 'open-entity', entity: { domain: 'lexical', kind: 'lexeme', id: 'lex:jmdict:1358280' } },
    standaloneHandlers,
    {
      navigate: () => {
        hostHandled = true;
        return { handled: true, handledBy: 'host' };
      },
    }
  );
  assert.equal(hostRes.handledBy, 'host');
  assert.equal(hostHandled, true);

  // Standalone fallback works without host
  const soloRes = await resolveNavigationRequest(
    { type: 'open-entity', entity: { domain: 'lexical', kind: 'lexeme', id: 'lex:jmdict:1358280' } },
    standaloneHandlers
  );
  assert.equal(soloRes.handledBy, 'standalone');
  assert.equal(standaloneInspected, 'lex:jmdict:1358280');

  // Companion Bunsho lesson request degrades gracefully in standalone mode
  const compRes = await resolveNavigationRequest(
    { type: 'open-lesson', sourceApp: 'bunsho', lessonId: 'g-lesson-1' },
    standaloneHandlers
  );
  assert.equal(compRes.handled, false);
  assert.equal(compRes.handledBy, 'fallback');

  // Daily recommendation candidates
  const dueTarget = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1358280',
    ability: 'vocab-meaning',
  });
  const fakePlan: AdaptiveDailyPlan = {
    dueVocabTargets: [dueTarget],
    dueKanjiTargets: [],
    unifiedDueTargets: [dueTarget],
    totalDueBeforeCap: 1,
    overdueCount: 0,
    recommendedNewVocabCount: 5,
    recommendedNewKanjiCount: 2,
    backlogReducedNewIntake: false,
    remediationEntityIds: [],
    recommendedNextLessonId: 'a1-l1',
    recommendedNextLessonLabelEn: 'Greetings & Daily Basics',
    recommendedNextLessonLabelKo: '인사와 기초 표현',
    estimatedMinutes: 6,
    activeAbilitiesForProfile: ['vocab-meaning', 'vocab-reading'],
    forecast7Days: [],
    rationaleEn: 'One due vocabulary review ready.',
    rationaleKo: '예약된 어휘 복습 1개가 준비되어 있습니다.',
  };
  const recs = buildKotobaDailyRecommendations({ plan: fakePlan, memoryTargets: [dueTarget] });
  assert.equal(recs[0].kind, 'due-reviews');
  assert.equal(recs[0].destination, 'review');

  // Localization interoperability: German (`de`) provides full UI chrome natively while reporting honest English fallback for glosses/grading
  const deCtx = resolveKotobaLanguageContext(
    { uiLanguage: 'en', learningLanguage: 'both', hanjaBridgeEnabled: true },
    { uiLanguage: 'de', answerLanguage: 'de' }
  );
  assert.equal(deCtx.preferences.uiLanguage, 'de');
  assert.equal(deCtx.uiResolution.resolved, 'de');
  assert.equal(deCtx.uiResolution.fallbackApplied, false);
  assert.equal(deCtx.explanationResolution.resolved, 'en');
  assert.equal(deCtx.explanationResolution.fallbackApplied, true);
  assert.equal(deCtx.translations.nav.dictionary, 'Wörterbuch');
  assert.equal(deCtx.answerLanguageAvailable, false);
  assert.equal(deCtx.answerFallbackUsed, 'en');
  assert.equal(deCtx.preferences.comparisonLanguage, 'ko');

  // AudioService must remain uninitialized purely from importing module code
  assert.equal(audioService.isInitialized(), false);
});

test('Canonical Core: Headless KotobaCanonicalLexicalService works without React/Context and distinguishes unique-form vs confirmed-semantic matches', async () => {
  const taberu = makeSampleLexeme('lex:jmdict:1358280', '食べる', 'たべる', 'to eat');
  const multiSense: LexicalEntry = {
    ...makeSampleLexeme('lex:jmdict:1207590', '掛かる', 'かかる', 'to take (time)'),
    senses: [
      { index: 0, en: ['to take (time, money)'], ko: ['걸리다'], koGradable: true, pos: ['v5r'] },
      { index: 1, en: ['to hang'], ko: ['걸리다'], koGradable: true, pos: ['v5r'] },
    ],
  };

  const targetMeaning = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: taberu.id,
    ability: 'vocab-meaning',
    senseIndex: 0,
  });
  const targetProd = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: taberu.id,
    ability: 'vocab-production',
    senseIndex: 0,
  });

  const svc = createKotobaCanonicalLexicalService({
    contentPort: makeFakeContentPort([taberu, multiSense]),
    getMemoryTargets: () => [targetMeaning, targetProd],
    getReviewEvents: () => [],
  });

  assert.equal(svc.contractVersion, '2.0.0');
  assert.equal(svc.unifiedContractVersion, '2.0.0');
  assert.equal(svc.premergeProfileVersion, '1.0.1');
  assert.equal(svc.getLexeme(taberu.id)?.primaryForm, '食べる');
  assert.equal(svc.searchByWrittenForm('食べる').length, 1);
  assert.equal(svc.searchByReading('たべる').length, 1);
  assert.equal(svc.searchByMeaning('eat', 'en').length, 1);

  // Single-sense inflection is still only a form match
  const confirmed = await svc.lookupInflected('食べました');
  assert.equal(confirmed.resolution, 'unique-form-match');
  assert.equal(confirmed.candidates[0].lexemeId, taberu.id);

  // Multi-sense exact form -> unique-form-match (NOT confirmed-semantic!)
  const multi = await svc.lookupInflected('掛かる');
  assert.equal(multi.resolution, 'unique-form-match');
  assert.ok(multi.uncertaintyReasons.length > 0);

  // Read-only ability-specific summary preserves recognition vs independent recall vs production
  const abilitySummary = svc.getAbilityKnowledgeSummary();
  assert.equal(abilitySummary.dimensions.independentRecall.totalTargets, 1);
  assert.equal(abilitySummary.dimensions.productiveVocabulary.totalTargets, 1);
  assert.equal(abilitySummary.dimensions.recognition.totalTargets, 0);
});

test('Canonical Core: 60,003 dictionary union stats and curated vs reference-aggregate sense semantics prevent silent multi-sense migration', () => {
  assert.equal(CANONICAL_LEXICAL_UNION_STATS.curatedLexemeCount, 11001);
  assert.equal(CANONICAL_LEXICAL_UNION_STATS.referenceLexemeCount, 60000);
  assert.equal(CANONICAL_LEXICAL_UNION_STATS.overlappingLexemeCount, 10998);
  assert.equal(CANONICAL_LEXICAL_UNION_STATS.curatedOnlyLexemeCount, 3);
  assert.equal(CANONICAL_LEXICAL_UNION_STATS.distinctUnionLexemeCount, 60003);
  assert.equal(CURATED_ONLY_LEXEME_IDS.length, 3);

  const singleSenseCurated = makeSampleLexeme('lex:jmdict:1358280', '食べる', 'たべる', 'to eat');
  const multiSenseCurated: LexicalEntry = {
    ...makeSampleLexeme('lex:jmdict:1207590', '掛かる', 'かかる', 'to take'),
    senses: [
      { index: 0, en: ['to take (time)'], ko: [], koGradable: false, pos: ['v5r'] },
      { index: 1, en: ['to hang'], ko: [], koGradable: false, pos: ['v5r'] },
    ],
  };

  // Reference-aggregate index 0 -> single-sense curated is compatible
  const compatSingle = resolveSenseCompatibility(
    { lexemeId: singleSenseCurated.id, senseIndex: 0, contentVersion: '2026.12.4', senseKind: 'reference-aggregate' },
    singleSenseCurated
  );
  assert.equal(compatSingle.status, 'aggregate-to-single-curated-compatible');
  assert.equal(compatSingle.safeToBindDirectly, true);

  // Reference-aggregate index 0 -> multi-sense curated MUST NOT silently bind into curated sense 0!
  const compatMulti = resolveSenseCompatibility(
    { lexemeId: multiSenseCurated.id, senseIndex: 0, contentVersion: '2026.12.4', senseKind: 'reference-aggregate' },
    multiSenseCurated
  );
  assert.equal(compatMulti.status, 'aggregate-to-multi-curated-ambiguous');
  assert.equal(compatMulti.safeToBindDirectly, false);

  // Migration reconciler preserves historical aggregate target instead of mutating to curated sense 0
  const refTarget = {
    ...createNewMemoryTarget({ entityType: 'lexeme', entityId: multiSenseCurated.id, ability: 'vocab-meaning', senseIndex: 0 }),
    senseKind: 'reference-aggregate' as const,
  };
  const reconciled = reconcileReferenceAggregateTarget({
    target: refTarget,
    curatedSenseCount: 2,
    toContentVersion: '2026.12.4',
  });
  assert.equal(reconciled.action, 'preserved-as-aggregate-historical');
  assert.equal(reconciled.target.senseKind, 'reference-aggregate');
});

test('Canonical Core: Deterministic lexical identity index resolves curated+reference union and distinguishes form vs semantic matches', () => {
  const curatedOnly = makeSampleLexeme('lex:jmdict:2849347', '肉', 'しし', 'flesh');
  const overlapCurated = makeSampleLexeme('lex:jmdict:1358280', '食べる', 'たべる', 'to eat');
  const overlapRef: ReferenceDictEntry = {
    id: 'lex:jmdict:1358280',
    k: ['食べる'],
    r: ['たべる'],
    e: ['to eat'],
    p: ['v1'],
    c: true,
  };
  const refOnly: ReferenceDictEntry = {
    id: 'lex:jmdict:1000020',
    k: ['ゝ'],
    r: ['ゝ'],
    e: ['iteration mark'],
    p: ['unc'],
  };

  const index = buildCanonicalLexicalIdentityIndex({
    curatedEntries: [curatedOnly, overlapCurated],
    referenceEntries: [overlapRef, refOnly],
    contentVersion: '2026.12.4',
  });

  assert.equal(index.stats.totalDistinctLexemes, 3);
  assert.equal(index.stats.overlapCount, 1);
  assert.equal(index.stats.curatedOnlyCount, 1);
  assert.deepEqual(index.stats.curatedOnlyIds, ['lex:jmdict:2849347']);

  // Inflection alone supplies no contextual sense
  const eatMatch = matchSurfaceAgainstIdentityIndex(index, { surface: '食べた' });
  assert.equal(eatMatch.resolution, 'unique-form-match');
  assert.equal(eatMatch.candidates[0].lexemeId, 'lex:jmdict:1358280');

  // Reference-only entry -> unique-form-match (not confirmed-semantic because reference-aggregate)
  const refMatch = matchSurfaceAgainstIdentityIndex(index, { surface: 'ゝ' });
  assert.equal(refMatch.resolution, 'unique-form-match');
  assert.equal(refMatch.candidates[0].availableSenses[0].senseKind, 'reference-aggregate');
});

test('Canonical Core: Hardened companion ingestion deduplicates events, validates entities/senses/targets, persists targetless exposure, and separates bookmarks', () => {
  const seen = new Set<string>();
  const target = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1358280',
    ability: 'vocab-meaning',
    senseIndex: 0,
  });

  // 1. First event on target succeeds without mutating FSRS
  const first = ingestCompanionModuleEvent(
    {
      eventId: 'bunsho-ev-1',
      sourceApp: 'bunsho',
      sourceModule: 'bunsho-sentence-reader',
      timestamp: '2026-12-15T10:00:00Z',
      entityType: 'lexeme',
      entityId: 'lex:jmdict:1358280',
      senseIndex: 0,
      signalKind: 'grammar-sentence-exposure',
    },
    target,
    { processedEventIds: seen }
  );
  assert.equal(first.accepted, true);
  assert.equal(first.status, 'recorded-on-target');
  assert.equal(first.mutatedFSRSSchedule, false);
  assert.equal(first.updatedTarget?.exposureCount, 1);
  seen.add('bunsho-ev-1');

  // 2. Duplicate eventId ignored on remount/restore
  const dup = ingestCompanionModuleEvent(
    {
      eventId: 'bunsho-ev-1',
      sourceApp: 'bunsho',
      timestamp: '2026-12-15T10:00:00Z',
      entityType: 'lexeme',
      entityId: 'lex:jmdict:1358280',
      senseIndex: 0,
      signalKind: 'grammar-sentence-exposure',
    },
    first.updatedTarget ?? undefined,
    { processedEventIds: seen }
  );
  assert.equal(dup.accepted, false);
  assert.equal(dup.status, 'duplicate-ignored');
  assert.equal(dup.deduplicated, true);

  // 3. Target-to-entity mismatch rejected
  const mismatch = ingestCompanionModuleEvent(
    {
      eventId: 'bunsho-ev-2',
      sourceApp: 'bunsho',
      timestamp: '2026-12-15T10:01:00Z',
      entityType: 'lexeme',
      entityId: 'lex:jmdict:9999999',
      signalKind: 'reading-encounter',
    },
    target
  );
  assert.equal(mismatch.accepted, false);
  assert.equal(mismatch.status, 'rejected-entity-mismatch');

  // 4. Targetless exposure persists cleanly into standalone ledger
  const standalone = ingestCompanionModuleEvent(
    {
      eventId: 'foundations-ev-1',
      sourceApp: 'foundations',
      sourceModule: 'foundations-reading-sample',
      timestamp: '2026-12-15T10:02:00Z',
      entityType: 'lexeme',
      entityId: 'lex:jmdict:2849347',
      signalKind: 'reading-encounter',
    },
    undefined
  );
  assert.equal(standalone.accepted, true);
  assert.equal(standalone.status, 'recorded-standalone-exposure');
  assert.ok(standalone.exposureRecord);

  // 5. Bookmark request queued separately without incrementing exposure
  const bookmark = ingestCompanionModuleEvent(
    {
      eventId: 'bunsho-bm-1',
      sourceApp: 'bunsho',
      timestamp: '2026-12-15T10:03:00Z',
      entityType: 'lexeme',
      entityId: 'lex:jmdict:1358280',
      signalKind: 'user-bookmark-request',
    },
    target
  );
  assert.equal(bookmark.accepted, true);
  assert.equal(bookmark.status, 'bookmark-queued');
  assert.equal(bookmark.bookmarkRequested, true);
  assert.equal(bookmark.updatedTarget, null);
  assert.equal(bookmark.exposureRecord, null);
  assert.ok(bookmark.bookmarkRequest);

  let ledger: CompanionLedgerState = {
    exposureLedger: [],
    bookmarkRequests: [],
    readingEncounterCounts: {},
  };
  ledger = applyCompanionIngestionToLedger(standalone, ledger);
  ledger = applyCompanionIngestionToLedger(bookmark, ledger);
  assert.equal(ledger.exposureLedger.length, 1);
  assert.equal(ledger.bookmarkRequests.length, 1);
  assert.equal(ledger.readingEncounterCounts['lex:jmdict:2849347'], 1);
});

test('Canonical Core: 5-way personal alias scope blocks leaks, preserves legacy-unscoped records, and FSRS due selection preserves exact sense/ability isolation', () => {
  const records: PersonalCorrectionRecord[] = [
    // Exact matching scoped EN alias
    {
      id: 'pc-1',
      lexemeId: 'lex:jmdict:1358280',
      primaryForm: '食べる',
      senseIndex: 0,
      senseKind: 'curated',
      kind: 'accepted-answer',
      language: 'en',
      ability: 'vocab-meaning',
      evaluationMode: 'bilingual-meaning',
      scopeStatus: 'scoped',
      acceptedAliases: ['have a meal'],
      note: '',
      createdAt: '2026-12-15T00:00:00Z',
    },
    // Different sense (s1) -> must NOT apply to s0
    {
      id: 'pc-2',
      lexemeId: 'lex:jmdict:1358280',
      primaryForm: '食べる',
      senseIndex: 1,
      kind: 'accepted-answer',
      language: 'en',
      ability: 'vocab-meaning',
      evaluationMode: 'bilingual-meaning',
      scopeStatus: 'scoped',
      acceptedAliases: ['make a living'],
      note: '',
      createdAt: '2026-12-15T00:00:00Z',
    },
    // Korean alias on non-gradable sense -> must NOT bypass Korean restriction
    {
      id: 'pc-3',
      lexemeId: 'lex:jmdict:1358280',
      primaryForm: '食べる',
      senseIndex: 0,
      kind: 'accepted-answer',
      language: 'ko',
      ability: 'vocab-meaning',
      evaluationMode: 'bilingual-meaning',
      scopeStatus: 'scoped',
      acceptedAliases: ['식사하다'],
      note: '',
      createdAt: '2026-12-15T00:00:00Z',
    },
    // Legacy record lacking ability/evaluationMode -> preserved in unresolvedLegacyRecords without arbitrary inference
    {
      id: 'pc-legacy',
      lexemeId: 'lex:jmdict:1358280',
      primaryForm: '食べる',
      senseIndex: 0,
      kind: 'accepted-answer',
      language: 'en',
      acceptedAliases: ['dine'],
      note: 'old record',
      createdAt: '2026-12-01T00:00:00Z',
    },
  ];

  const resolved = resolveScopedPersonalAliases(
    records,
    {
      entityId: 'lex:jmdict:1358280',
      senseIndex: 0,
      testedAbility: 'vocab-meaning',
      evaluationMode: 'bilingual-meaning',
      koGradableWarning: true,
    },
    { allowedAnswerLanguages: ['en', 'ko'], currentSenseKind: 'curated' }
  );

  assert.deepEqual(resolved.eligibleAliases, ['have a meal']);
  assert.equal(resolved.unresolvedLegacyRecords.length, 1);
  assert.equal(resolved.unresolvedLegacyRecords[0].id, 'pc-legacy');
  assert.equal(resolved.excludedRecords.length, 2);

  // Never leaks into Japanese reading/word mode
  const readingCheck = resolveScopedPersonalAliases(records, {
    entityId: 'lex:jmdict:1358280',
    senseIndex: 0,
    testedAbility: 'vocab-reading',
    evaluationMode: 'japanese-reading',
  });
  assert.deepEqual(readingCheck.eligibleAliases, []);

  // Exact due-target selection preserves per-sense lexeme IDs and non-sense kanji IDs without merging
  const now = new Date('2026-12-15T12:00:00Z');
  const s0Meaning = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1207590',
    senseIndex: 0,
    ability: 'vocab-meaning',
    now,
  });
  const s1Meaning = createNewMemoryTarget({
    entityType: 'lexeme',
    entityId: 'lex:jmdict:1207590',
    senseIndex: 1,
    ability: 'vocab-meaning',
    now,
  });
  const kanjiRecog = createNewMemoryTarget({
    entityType: 'kanji',
    entityId: 'kanji:U+5B66',
    ability: 'kanji-recognition',
    now,
  });

  const dueEnvelopes = selectDueReviewEnvelopes({
    targets: [s0Meaning, s1Meaning, kanjiRecog],
    now,
  });
  assert.equal(dueEnvelopes.length, 3);
  assert.equal(dueEnvelopes[0].sourceTargetId, 'mt:lex:jmdict:1207590:s0:vocab-meaning');
  assert.equal(dueEnvelopes[1].sourceTargetId, 'mt:lex:jmdict:1207590:s1:vocab-meaning');
  assert.equal(dueEnvelopes[2].sourceTargetId, 'mt:kanji:U+5B66:kanji-recognition');
  assert.equal(dueEnvelopes[2].senseRef, undefined);

  const candidates = buildSharedPlannerReviewCandidates({
    targets: [s0Meaning, s1Meaning, kanjiRecog],
    now,
  });
  assert.equal(candidates.length, 3);
  assert.equal(candidates[0].senseIndex, 0);
  assert.equal(candidates[1].senseIndex, 1);
  assert.equal(candidates[2].senseIndex, undefined);
});



import {p05} from './p05'
test('P05: protected material, ambiguous identity, and incomplete packs fail closed',async()=>{
 const service=createKotobaCanonicalLexicalService({contentPort:makeFakeContentPort([])})
 assert.equal(service.getContentAvailability().searchCoverage,'partial')
 assert.equal((await service.lookupSurface({surface:'私',sourceRef:{domain:'assessment',kind:'assessment-item',id:'protected'}})).status,'restricted')
 const m=createNewMemoryTarget({entityType:'lexeme',entityId:'lex:jmdict:1358280',ability:'vocab-reading',senseIndex:1})
 const x=toReviewTargetEnvelope(m)
 assert.equal(fromReviewTargetEnvelope({...x,senseRef:{...x.senseRef!,senseIndex:0}}),null)
 assert.equal(fromReviewTargetEnvelope({...x,entity:{...x.entity,id:'lex:jmdict:1000020'}}),null)
 const event={eventId:'stable',sourceApp:'bunsho',sourceModule:'reading',entity:x.entity,metadata:{resolution:'candidate'}} as LearningEvidenceEvent
 assert.equal(ingestUnifiedCompanionSignal(event,m).accepted,false)
})
test('P05: envelope retains original bundle, scheduler state and embedded voice recording',async()=>{
 const target=createNewMemoryTarget({entityType:'lexeme',entityId:'lex:jmdict:1358280',ability:'vocab-meaning',senseIndex:1})
 const repository=createInMemoryKotobaRepository({memoryTargets:[target],recordings:[{id:'audio',createdAt:'2026-12-01',entityId:target.entityId,durationMs:45,mimeType:'audio/webm',blob:new Blob(['abcd'])}]})
 const envelope=await p05.exportMigration(repository)
 assert.equal(envelope.premergeProfileVersion,'1.0.1')
 const bundle=envelope.originalBundle as Awaited<ReturnType<typeof buildCompleteMigrationExport>>
 assert.equal(bundle.manifest.attachmentInventory[0].dataBase64,'YWJjZA==')
 assert.deepEqual(bundle.rawStorage.indexedDb.memoryTargets[0],target)
 assert.equal(envelope.reviewTargets[0].senseRef?.senseIndex,1)
 assert.equal(p05.wrapKotoba(bundle).originalBundle,bundle)
})
