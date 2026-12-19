import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  applyEligibleReview,
  areEntityRefsEqual,
  attemptToEvidenceEvent,
  buildCompleteMigrationExport,
  buildFoundationsPlanningContribution,
  buildLexicalOccurrenceExport,
  buildReviewRequest,
  buildStableEvidenceEventId,
  countMorae,
  createCoordinatedNavigationPort,
  createExposureEvidenceEvent,
  createFoundationsContentService,
  createFoundationsLocalizationPort,
  createFoundationsModule,
  createInMemoryFoundationsRepository,
  createOriginContextRegistry,
  createStandaloneNavigationPort,
  createUnavailableHostRepository,
  createUnavailableLexicalLookupPort,
  exportCompleteMigrationFromRepository,
  exportSharedMigrationPackageEnvelope,
  findRouteEntryByHash,
  FOUNDATIONS_ABILITY_MAPPING,
  FOUNDATIONS_FSRS6_PROFILE,
  FOUNDATIONS_LEGACY_APP_ID,
  FOUNDATIONS_LEGACY_IDENTITY,
  FOUNDATIONS_ROUTE_REGISTRY,
  FOUNDATIONS_SCHEDULER_KIND,
  FOUNDATIONS_SOURCE_APP,
  fromReviewTargetEnvelope,
  fromSharedLocalizationProfileToSettingsPatch,
  getMoraCategory,
  getTargetDueStatus,
  hasGuidedTracingAssistance,
  hasReferenceLookupAssistance,
  hiraganaToKatakana,
  HostRepositoryUnavailableError,
  inspectLexicalLookupResult,
  kanaToRomaji,
  katakanaToHiragana,
  makeKanaEntityRef,
  mapExerciseToEvidenceClass,
  markReferenceLookupAssistance,
  partitionReviewTargetEnvelopes,
  PREMERGE_PROFILE_VERSION,
  previewEnvelopeRatings,
  resolveCorpusLexicalOccurrences,
  resolveFoundationsEvidenceFacet,
  resolveLocalizationProfile,
  resolveLocalizedText,
  resolveSourceAppFromLegacyId,
  segmentMorae,
  serializeEntityRef,
  toQualifiedEvidenceEventFromAttempt,
  toQualifiedEvidenceEventFromReview,
  toReviewTargetEnvelope,
  toSharedNavigationRequest,
  UNIFIED_CONTRACT_VERSION,
  undoEnvelopeReview,
  validateCompleteMigrationExport,
  validateMigrationPackageEnvelope,
  validateSharedEvidenceEvent,
  wrapMigrationBundleToSharedEnvelope,
  type EntityRef,
  type LearningEvidenceEvent,
  type LexicalCandidate,
  type LexicalLookupPort,
  type LocalizationProfile,
  type LookupResult,
  type NavigationPort,
  type NavigationRequest,
  type ReviewTargetEnvelope,
} from './index';
import type { ExerciseItem, PersonalRecording, ReviewEvent } from '../domain/types';
import { DEFAULT_COMPANION_CONFIG } from '../data/ecosystem';
import { createMemoryTarget } from '../engine/fsrsEngine';
import { createEmptySnapshot, DEFAULT_SETTINGS } from '../services/storage';

const ROOT_DIR = path.resolve(path.resolve(import.meta.dirname, '../../'));

test('1. Shared contract versions, legacy identities, and entity reference isolation', () => {
  assert.equal(UNIFIED_CONTRACT_VERSION, '2.0.0');
  assert.equal(PREMERGE_PROFILE_VERSION, '1.0.1');
  assert.equal(FOUNDATIONS_SOURCE_APP, 'foundations');
  assert.equal(FOUNDATIONS_LEGACY_APP_ID, 'thiepn-japanese');
  assert.equal(resolveSourceAppFromLegacyId('thiepn-japanese'), 'foundations');
  assert.equal(resolveSourceAppFromLegacyId('kotoba'), 'kotoba');
  assert.equal(resolveSourceAppFromLegacyId('bunshou'), 'bunsho');
  assert.equal(resolveSourceAppFromLegacyId('unknown-app'), null);
  assert.ok(FOUNDATIONS_LEGACY_IDENTITY.legacyDatabaseNames.includes('thiepn_japanese_db_v1'));
  assert.equal(FOUNDATIONS_ABILITY_MAPPING.length, 5);

  const kanaRef: EntityRef = makeKanaEntityRef('hira:a');
  const lexemeRef: EntityRef = { domain: 'lexical', kind: 'lexeme', id: 'hira:a' };
  const kanjiRef: EntityRef = { domain: 'lexical', kind: 'kanji', id: 'hira:a' };

  assert.equal(areEntityRefsEqual(kanaRef, lexemeRef), false);
  assert.equal(areEntityRefsEqual(lexemeRef, kanjiRef), false);
  assert.equal(areEntityRefsEqual(kanaRef, { domain: 'foundations', kind: 'kana', id: 'hira:a' }), true);
  assert.notEqual(serializeEntityRef(kanaRef), serializeEntityRef(lexemeRef));
});

test('2. Canonical Foundations content service preserves exact counts, hira:/kata: IDs, readings, pathways, lesson requirements, and 13 diagnostics', () => {
  const content = createFoundationsContentService();
  const inv = content.getInventoryCounts();
  assert.equal(inv.coreUnits, 208);
  assert.equal(inv.extendedKatakana, 28);
  assert.equal(inv.strokeCoveredChars, 161);

  const corpus = content.getCorpusCounts();
  assert.equal(corpus.total, 710);

  assert.equal(content.getKanaById('hira:a')?.char, 'あ');
  assert.equal(content.getKanaById('kata:shi')?.char, 'シ');
  assert.equal(content.getKanaReading('hira:kya')?.moraCategory, 'yoon');
  assert.equal(content.getKanaReading('ツ')?.kanaId, 'kata:tsu');
  assert.ok(content.listKanaReadings({ coreOnly: true }).length === 208);

  assert.ok(content.getMoraCategories().length >= 8);
  assert.equal(content.classifyMora('っ'), 'sokuon');
  assert.equal(content.classifyMora('ー'), 'choonpu');
  assert.equal(content.classifyMora('ん'), 'moraic_nasal');
  assert.ok(content.getConfusedKanaFor('kata:shi').some((k) => k.id === 'kata:tsu'));

  assert.equal(content.listStrokeOrderRecords().length, 161);
  assert.ok(content.getStrokeData('hira:a'));

  const pathways = content.getCurriculumPathways();
  assert.equal(pathways.length, 3);
  assert.deepEqual(
    pathways.map((p) => p.id),
    ['hiragana-first', 'katakana-first', 'parallel']
  );
  const firstLessonId = pathways[0].lessonIds[0];
  const secondLessonId = pathways[0].lessonIds[1];
  const req1 = content.getLessonRequirements(firstLessonId);
  const req2 = content.getLessonRequirements(secondLessonId);
  assert.ok(req1 && req1.prerequisiteLessonId === null && req1.targetKanaIds.length > 0);
  assert.ok(req2 && req2.prerequisiteLessonId === firstLessonId);

  const diagnostics = content.getDiagnosticDefinitions();
  assert.equal(diagnostics.length, 13);
  assert.equal(content.getDiagnosticDefinitionById('placement')?.isPlacement, true);
});

test('3. Lexical interoperability: found, ambiguous nested arrays, unavailable, restricted, and curated vs reference-aggregate senseRefs', async () => {
  // Fixture Check 3: Unavailable lexical content
  const unavailablePort = createUnavailableLexicalLookupPort();
  assert.deepEqual(await unavailablePort.lookupSurface({ surface: 'やま', reading: 'やま' }), {
    status: 'unavailable',
    requiredPack: 'kotoba-lexical-core',
  });
  assert.deepEqual(await unavailablePort.lookupSurface({ surface: '   ' }), {
    status: 'not-found',
  });

  // Fixture Check 1: Found lexical candidate array (unique match remains candidate; honest glossLanguage)
  const foundCandidateResult: LookupResult<LexicalCandidate[]> = {
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:yama',
        writtenForm: '山',
        reading: 'やま',
        resolution: 'candidate',
        gloss: 'mountain',
        glossLanguage: 'en',
        partOfSpeech: 'noun',
      },
    ],
  };
  const inspectedCandidate = inspectLexicalLookupResult(foundCandidateResult);
  assert.equal(inspectedCandidate.resolutionStatus, 'candidate'); // never auto-promoted to confirmed
  assert.equal(inspectedCandidate.candidates[0].senseRef, undefined); // never fabricates senseIndex 0
  assert.equal(inspectedCandidate.candidates[0].glossLanguage, 'en');

  // Fixture Check 5: Curated versus reference-aggregate sense references
  const curatedResult: LookupResult<LexicalCandidate[]> = {
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:hashi-bridge',
        senseRef: {
          lexemeId: 'kotoba:lex:hashi-bridge',
          senseIndex: 0,
          contentVersion: '4.0.0',
          senseKind: 'curated',
        },
        writtenForm: '橋',
        reading: 'はし',
        resolution: 'confirmed',
        gloss: 'bridge',
        glossLanguage: 'en',
      },
    ],
  };
  const refAggregateResult: LookupResult<LexicalCandidate[]> = {
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:ref-only',
        senseRef: {
          lexemeId: 'kotoba:lex:ref-only',
          senseIndex: 1,
          contentVersion: '4.0.0',
          senseKind: 'reference-aggregate',
        },
        writtenForm: '端',
        reading: 'はし',
        resolution: 'candidate',
        gloss: 'edge',
        glossLanguage: 'en',
      },
    ],
  };
  const inspectedCurated = inspectLexicalLookupResult(curatedResult);
  const inspectedAggregate = inspectLexicalLookupResult(refAggregateResult);
  assert.equal(inspectedCurated.resolutionStatus, 'confirmed');
  assert.equal(inspectedCurated.hasCuratedSense, true);
  assert.equal(inspectedCurated.hasReferenceAggregateSense, false);
  assert.equal(inspectedAggregate.resolutionStatus, 'candidate');
  assert.equal(inspectedAggregate.hasCuratedSense, false);
  assert.equal(inspectedAggregate.hasReferenceAggregateSense, true);

  // Fixture Check 2: Ambiguous nested candidate arrays (LexicalCandidate[][])
  const ambiguousNestedResult: LookupResult<LexicalCandidate[]> = {
    status: 'ambiguous',
    candidates: [
      [
        {
          lexemeId: 'kotoba:lex:ame-rain',
          writtenForm: '雨',
          reading: 'あめ',
          resolution: 'ambiguous',
          gloss: 'rain',
          glossLanguage: 'en',
        },
      ],
      [
        {
          lexemeId: 'kotoba:lex:ame-candy',
          writtenForm: '飴',
          reading: 'あめ',
          resolution: 'ambiguous',
          gloss: 'candy',
          glossLanguage: 'en',
        },
      ],
    ],
  };
  const inspectedAmbiguous = inspectLexicalLookupResult(ambiguousNestedResult);
  assert.equal(inspectedAmbiguous.resolutionStatus, 'ambiguous');
  assert.equal(inspectedAmbiguous.ambiguousCandidateGroups?.length, 2);
  assert.equal(inspectedAmbiguous.candidates.length, 2);

  // Fixture Check 4: Restricted content
  const restrictedResult: LookupResult<LexicalCandidate[]> = { status: 'restricted' };
  const inspectedRestricted = inspectLexicalLookupResult(restrictedResult);
  assert.equal(inspectedRestricted.resolutionStatus, 'restricted');
  assert.equal(inspectedRestricted.candidates.length, 0);

  // Deterministic 710-item export & host resolution
  const exportA = buildLexicalOccurrenceExport();
  const exportB = buildLexicalOccurrenceExport();
  assert.deepEqual(exportA, exportB);
  assert.equal(exportA.totalCorpusItems, 710);
  assert.equal(exportA.eligibleRecordCount, 710);
  assert.equal(exportA.premergeProfileVersion, '1.0.1');
  assert.equal(exportA.crosswalkCompleted, false);

  const mockKotobaPort: LexicalLookupPort = {
    async lookupSurface(req) {
      if (req.reading === exportA.records[0].kanaReading) {
        return {
          status: 'found',
          value: [
            {
              lexemeId: 'kotoba:lex:sample-1',
              senseRef: {
                lexemeId: 'kotoba:lex:sample-1',
                senseIndex: 0,
                contentVersion: '4.0.0',
                senseKind: 'curated',
              },
              writtenForm: req.surface,
              reading: req.reading ?? req.surface,
              resolution: 'confirmed',
              gloss: exportA.records[0].englishMeaning,
              glossLanguage: 'en',
            },
          ],
        };
      }
      if (req.reading === exportA.records[1].kanaReading) {
        return ambiguousNestedResult;
      }
      if (req.reading === exportA.records[2].kanaReading) {
        return { status: 'not-found' };
      }
      if (req.reading === exportA.records[3].kanaReading) {
        return { status: 'restricted' };
      }
      return { status: 'unavailable', requiredPack: 'kotoba-lexical-core' };
    },
  };

  const resolved = await resolveCorpusLexicalOccurrences(mockKotobaPort, { limit: 5 });
  assert.equal(resolved.records[0].resolutionStatus, 'confirmed');
  assert.equal(resolved.records[0].resolutionCertainty, 'confirmed-contextual-sense');
  assert.equal(resolved.records[1].resolutionStatus, 'ambiguous');
  assert.equal(resolved.records[1].resolutionCertainty, 'ambiguous-candidate');
  assert.equal(resolved.records[1].ambiguousCandidateGroups?.length, 2);
  assert.equal(resolved.records[2].resolutionStatus, 'not-found');
  assert.equal(resolved.records[2].resolutionCertainty, 'unresolved-occurrence');
  assert.equal(resolved.records[3].resolutionStatus, 'restricted');
  assert.equal(resolved.records[3].resolutionCertainty, 'unavailable-content');
  assert.equal(resolved.records[4].resolutionStatus, 'unavailable');
  assert.equal(resolved.records[4].resolutionCertainty, 'unavailable-content');
  assert.equal(resolved.records[4].requiredPack, 'kotoba-lexical-core');
});

test('4. Scheduler compatibility: foreign scheduler rejection, entity validation, instant & date-only due, exposure & assisted guardrails', async () => {
  assert.equal(FOUNDATIONS_FSRS6_PROFILE.desiredRetentionDefault, 0.9);
  assert.equal(FOUNDATIONS_FSRS6_PROFILE.enableFuzz, false);
  assert.equal(FOUNDATIONS_FSRS6_PROFILE.enableShortTerm, true);
  assert.equal(FOUNDATIONS_FSRS6_PROFILE.ownsPersistentEventDeduplication, false);

  const now = new Date('2026-04-10T10:00:00.000Z');
  const target = await createMemoryTarget('hira:a', 'character_to_sound', now);
  const envelope = toReviewTargetEnvelope(target, { desiredRetention: 0.9, revision: 4 });

  // Fixture Check 6: Foreign scheduler rejection & entity-identity mismatch rejection
  const incompatibleSchedulers: ReviewTargetEnvelope['schedulerKind'][] = [
    'fsrs6-kotoba',
    'fsrs6-unified',
    'fsrs45-bunsho',
    'sm2-bunsho',
  ];
  for (const kind of incompatibleSchedulers) {
    assert.deepEqual(fromReviewTargetEnvelope({ ...envelope, schedulerKind: kind }), {
      ok: false,
      reason: 'incompatible_scheduler',
    });
  }
  assert.deepEqual(fromReviewTargetEnvelope({ ...envelope, sourceApp: 'kotoba' }), {
    ok: false,
    reason: 'incompatible_source_app',
  });
  assert.deepEqual(
    fromReviewTargetEnvelope({
      ...envelope,
      entity: { domain: 'lexical', kind: 'lexeme', id: 'hira:a' },
    }),
    { ok: false, reason: 'invalid_entity_ref' }
  );
  assert.deepEqual(
    fromReviewTargetEnvelope({
      ...envelope,
      sourceTargetId: 'hira:ka::character_to_sound',
    }),
    { ok: false, reason: 'entity_mismatch' }
  );

  // Fixture Check 7: Instant and date-only due descriptors + unscheduled target reporting
  assert.equal(getTargetDueStatus(envelope, now).due, true);
  assert.equal(getTargetDueStatus(envelope, new Date(now.getTime() + 48 * 3600_000)).overdue, true);

  const bunshoDateOnlyEnvelope: ReviewTargetEnvelope = {
    sourceApp: 'bunsho',
    sourceTargetId: 'bunsho:g01::production',
    entity: { domain: 'grammar', kind: 'grammar-target', id: 'g01' },
    ability: 'sentence_production',
    schedulerKind: 'fsrs45-bunsho',
    schedulerConfigId: 'fsrs45-bunsho:default',
    due: { precision: 'local-date', dueDate: '2026-04-10' },
    rawState: {},
    suspended: false,
  };
  assert.equal(
    getTargetDueStatus(bunshoDateOnlyEnvelope, now, { localDateOverride: '2026-04-09' }).due,
    false
  );
  assert.equal(
    getTargetDueStatus(bunshoDateOnlyEnvelope, now, { localDateOverride: '2026-04-10' }).due,
    true
  );
  assert.equal(
    getTargetDueStatus(bunshoDateOnlyEnvelope, now, { localDateOverride: '2026-04-10' }).overdue,
    false
  );
  assert.equal(
    getTargetDueStatus(bunshoDateOnlyEnvelope, now, { localDateOverride: '2026-04-12' }).overdue,
    true
  );

  const unscheduledTarget = {
    ...target,
    targetId: 'hira:i::recognition',
    kanaId: 'hira:i',
    card: { ...target.card, dueAt: '' },
  };
  const partitioned = partitionReviewTargetEnvelopes([target, unscheduledTarget]);
  assert.equal(partitioned.envelopes.length, 1);
  assert.equal(partitioned.unscheduledTargets.length, 1);
  assert.equal(partitioned.unscheduledTargets[0].targetId, 'hira:i::recognition');

  // Entity mismatch guard on applyEligibleReview: cannot mutate hira:a with a hira:ka exercise
  const wrongEntityExercise: ExerciseItem = {
    id: 'ex-wrong-kana',
    family: 'independent_retrieval',
    skill: 'character_to_sound',
    kanaId: 'hira:ka',
    answerInterface: 'typed_input',
    promptType: 'kana',
    promptMain: 'か',
    expectedAnswers: ['ka'],
    fontStyle: 'sans',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: true,
    hints: [],
    explanation: { en: 'か is ka', ko: 'か는 ka' },
  };
  const mismatchRes = await applyEligibleReview(
    buildReviewRequest({
      target,
      exercise: wrongEntityExercise,
      outcome: 'correct',
      modifySchedule: true,
      hintsUsed: [],
      sessionId: 'sess-mismatch',
      eventId: 'ev-mismatch',
      now,
    })
  );
  assert.deepEqual(mismatchRes, { applied: false, reason: 'entity_mismatch' });

  // Preview ratings
  const previews = await previewEnvelopeRatings(envelope, now, 0.9);
  assert.deepEqual(previews?.map((p) => p.rating), ['again', 'hard', 'good', 'easy']);

  // Fixture Check 8: Exposure without scheduler mutation
  const discoveryExercise: ExerciseItem = {
    id: 'ex-disc-1',
    family: 'discovery',
    skill: 'recognition',
    kanaId: 'hira:a',
    answerInterface: 'discovery_ack',
    promptType: 'kana',
    promptMain: 'あ',
    expectedAnswers: ['a'],
    fontStyle: 'sans',
    eligibleForFsrs: false,
    establishesIndependentRetrieval: false,
    hints: [],
    explanation: { en: 'あ is read "a".', ko: 'あ는 "a"로 읽습니다.' },
  };
  const discRes = await applyEligibleReview(
    buildReviewRequest({
      target,
      exercise: discoveryExercise,
      outcome: 'correct',
      modifySchedule: true,
      hintsUsed: [],
      sessionId: 'sess-1',
      eventId: 'ev-disc-1',
      now,
    })
  );
  assert.equal(discRes.applied, false);
  if ('updatedTarget' in discRes) {
    assert.equal(discRes.updatedTarget.exposureCount, 1);
    assert.equal(discRes.updatedTarget.card.reps, 0);
  }

  // Independent recall + undo
  const recallExercise: ExerciseItem = {
    id: 'ex-rec-1',
    family: 'independent_retrieval',
    skill: 'character_to_sound',
    kanaId: 'hira:a',
    answerInterface: 'typed_input',
    promptType: 'kana',
    promptMain: 'あ',
    expectedAnswers: ['a'],
    fontStyle: 'sans',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: true,
    hints: [],
    explanation: { en: 'あ is read "a".', ko: 'あ는 "a"로 읽습니다.' },
  };
  const independentRes = await applyEligibleReview(
    buildReviewRequest({
      target,
      exercise: recallExercise,
      outcome: 'correct',
      modifySchedule: true,
      hintsUsed: [],
      sessionId: 'sess-1',
      eventId: 'ev-ind-1',
      now,
    })
  );
  assert.equal(independentRes.applied, true);
  assert.ok('reviewEvent' in independentRes && independentRes.reviewEvent);
  assert.equal(independentRes.reviewEvent.exerciseId, 'ex-rec-1');
  const undone = undoEnvelopeReview(
    independentRes.updatedTarget,
    independentRes.reviewEvent,
    new Date(now.getTime() + 5000)
  );
  assert.deepEqual(undone.restoredTarget.card, target.card);
  assert.equal(undone.reversedEvent.undone, true);

  // Fixture Check 9: Assisted practice without independent mastery (guided tracing, reference lookup, answer reveal)
  const hwTarget = await createMemoryTarget('hira:a', 'handwriting', now);
  const hwExercise: ExerciseItem = {
    id: 'ex-hw-1',
    family: 'handwriting_self_compare',
    skill: 'handwriting',
    kanaId: 'hira:a',
    answerInterface: 'handwriting',
    promptType: 'kana',
    promptMain: 'あ',
    expectedAnswers: ['あ'],
    fontStyle: 'brush',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: false,
    hints: [],
    explanation: { en: 'Trace あ', ko: 'あ 쓰기' },
  };
  const guidedHwRes = await applyEligibleReview(
    buildReviewRequest({
      target: hwTarget,
      exercise: hwExercise,
      outcome: 'self_assessed',
      modifySchedule: true,
      hintsUsed: ['guided_trace'],
      ratingOverride: 'easy',
      sessionId: 'sess-hw',
      eventId: 'ev-hw-guided',
      now,
    })
  );
  assert.equal(guidedHwRes.applied, true);
  assert.ok('reviewEvent' in guidedHwRes && guidedHwRes.reviewEvent);
  assert.ok('evidenceEvent' in guidedHwRes && guidedHwRes.evidenceEvent);
  assert.equal(guidedHwRes.reviewEvent.rating, 2);
  assert.equal(guidedHwRes.evidenceEvent.evidenceClass, 'assisted-practice');
  assert.equal(guidedHwRes.evidenceEvent.metadata?.grantsHandwritingMastery, false);

  const hintsWithLookup = markReferenceLookupAssistance([], 'dictionary:やま');
  assert.equal(hasReferenceLookupAssistance(hintsWithLookup), true);
  const lookupRes = await applyEligibleReview(
    buildReviewRequest({
      target,
      exercise: recallExercise,
      outcome: 'correct',
      modifySchedule: true,
      hintsUsed: hintsWithLookup,
      ratingOverride: 'easy',
      sessionId: 'sess-1',
      eventId: 'ev-lookup-1',
      now,
    })
  );
  assert.equal(lookupRes.applied, true);
  assert.ok('reviewEvent' in lookupRes && lookupRes.reviewEvent);
  assert.equal(lookupRes.reviewEvent.rating, 2);
  assert.equal(lookupRes.updatedTarget.independentCorrectCount, 0);
});

test('5. Evidence adapter: 8 ability distinctions, stable occurrence IDs, and strict non-fabrication of historical metadata', () => {
  assert.equal(hasGuidedTracingAssistance(['guided_trace']), true);
  assert.equal(hasGuidedTracingAssistance([]), false);

  assert.equal(
    resolveFoundationsEvidenceFacet({
      exerciseFamily: 'character_recognition',
      skill: 'recognition',
      outcome: 'correct',
      hintsUsed: [],
      fontStyle: 'brush',
    }),
    'font_recognition'
  );
  assert.equal(
    mapExerciseToEvidenceClass({
      exerciseFamily: 'handwriting_self_compare',
      skill: 'handwriting',
      outcome: 'self_assessed',
      hintsUsed: ['guided_trace'],
    }),
    'assisted-practice'
  );

  // Fixture Check 10: Stable event identity (idempotent on remount, distinct on separate occurrence)
  const entity = makeKanaEntityRef('hira:a');
  const remountA = buildStableEvidenceEventId({
    kind: 'exposure',
    sessionId: 'sess-42',
    exerciseId: 'ex-intro-1',
    entity,
    occurrenceKey: 0,
  });
  const remountB = buildStableEvidenceEventId({
    kind: 'exposure',
    sessionId: 'sess-42',
    exerciseId: 'ex-intro-1',
    entity,
    occurrenceKey: 0,
  });
  const secondEncounter = buildStableEvidenceEventId({
    kind: 'exposure',
    sessionId: 'sess-43',
    exerciseId: 'ex-intro-1',
    entity,
    occurrenceKey: 0,
  });
  assert.equal(remountA, remountB);
  assert.notEqual(remountA, secondEncounter);

  const exp1 = createExposureEvidenceEvent({
    sessionId: 'sess-42',
    exerciseId: 'ex-intro-1',
    kanaId: 'hira:a',
    occurrenceKey: 0,
  });
  const exp2 = createExposureEvidenceEvent({
    sessionId: 'sess-42',
    exerciseId: 'ex-intro-1',
    kanaId: 'hira:a',
    occurrenceKey: 0,
  });
  assert.equal(exp1.eventId, exp2.eventId);
  assert.equal(exp1.evidenceClass, 'exposure');
  assert.equal(exp1.eligibleForScheduling, false);
  assert.equal(exp1.appliedToSchedule, false);

  // Strict qualification: legacy attempt missing exerciseId is NOT fabricated
  const legacyAttempt = {
    attemptId: 'att-legacy-1',
    sessionId: 'sess-legacy',
    kanaId: 'hira:ka',
    skill: 'character_to_sound' as const,
    exerciseFamily: 'independent_retrieval' as const,
    outcome: 'correct' as const,
    userAnswer: 'ka',
    expectedAnswers: ['ka'],
    hintsUsed: [],
    responseTimeMs: 920,
    fontStyle: 'serif' as const,
    timestamp: '2026-04-10T10:00:00.000Z',
    localDate: '2026-04-10',
    isFirstAttempt: true,
    scheduledReviewApplied: false,
  };
  assert.deepEqual(toQualifiedEvidenceEventFromAttempt(legacyAttempt), {
    ok: false,
    reason: 'missing_exercise_id',
  });

  const qualifiedAttempt = toQualifiedEvidenceEventFromAttempt({
    ...legacyAttempt,
    exerciseId: 'ex-ka-1',
  });
  assert.equal(qualifiedAttempt.ok, true);
  if (qualifiedAttempt.ok) {
    assert.equal(qualifiedAttempt.event.eventId, 'att-legacy-1');
    assert.equal(qualifiedAttempt.event.exerciseId, 'ex-ka-1');
    assert.equal(qualifiedAttempt.event.evidenceClass, 'independent-recall');
  }

  const runtimeAttemptEv = attemptToEvidenceEvent({ ...legacyAttempt, exerciseId: 'ex-ka-1' });
  assert.equal(runtimeAttemptEv.sourceTargetId, 'hira:ka::character_to_sound');
});

test('6. MigrationPackageEnvelope preserves complete originalBundle verbatim and reports exclusions without fabricating metadata', async () => {
  const now = new Date('2026-04-10T10:00:00.000Z');
  const state = createEmptySnapshot('memory_fallback');
  const target = await createMemoryTarget('hira:a', 'recognition', now);
  state.targets[target.targetId] = target;
  state.bookmarks = ['hira:a'];
  state.notes = { 'hira:a': 'Apple with a cross' };
  state.hubWorkspace.flashcardDecks = [
    {
      id: 'deck-custom-1',
      name: 'My Confusables',
      kanaIds: ['kata:shi', 'kata:tsu', 'kata:so', 'kata:n'],
      direction: 'kana_to_sound',
      fontMode: 'random',
      createdAt: '2026-04-10T09:00:00.000Z',
      updatedAt: '2026-04-10T09:00:00.000Z',
    },
  ];

  // Mix of 1 qualified ReviewEvent (has exerciseId) + 1 legacy ReviewEvent (missing exerciseId)
  const qualifiedReview: ReviewEvent = {
    eventId: 'rev-qualified-1',
    targetId: target.targetId,
    kanaId: 'hira:a',
    skill: 'recognition',
    reviewedAt: '2026-04-10T09:50:00.000Z',
    localDate: '2026-04-10',
    exerciseFamily: 'character_recognition',
    exerciseId: 'ex-a-rec-1',
    evaluationMethod: 'deterministic',
    hintsUsed: [],
    outcome: 'correct',
    rating: 3,
    previousCard: target.card,
    resultingCard: target.card,
    schedulerVersion: 'ts-fsrs@6.0.0/FSRS-6',
    sessionId: 'sess-100',
  };
  const legacyReviewWithoutExerciseId: ReviewEvent = {
    ...qualifiedReview,
    eventId: 'rev-legacy-no-ex',
    exerciseId: undefined,
  };
  state.reviewEvents = [qualifiedReview, legacyReviewWithoutExerciseId];
  assert.equal(toQualifiedEvidenceEventFromReview(qualifiedReview).ok, true);
  assert.deepEqual(toQualifiedEvidenceEventFromReview(legacyReviewWithoutExerciseId), {
    ok: false,
    reason: 'missing_exercise_id',
  });

  const fakeRecording: PersonalRecording = {
    recordingId: 'rec-001',
    label: 'Practice あ',
    kanaText: 'あ',
    mimeType: 'audio/webm',
    blob: new Blob(['hello-foundations-audio'], { type: 'audio/webm' }),
    durationMs: 1200,
    createdAt: '2026-04-10T09:55:00.000Z',
  };

  const repo = createInMemoryFoundationsRepository(state, [fakeRecording]);

  const legacyBundle = await exportCompleteMigrationFromRepository(repo, {
    includeRecordingBlobs: false,
    now,
    timezone: 'UTC',
    sessionStorageSnapshot: { studyTimer: { elapsedSec: 120 }, flashcardPrefs: null },
  });
  assert.equal(validateCompleteMigrationExport(legacyBundle).ok, true);

  // Fixture Check 13: Shared MigrationPackageEnvelope preserving originalBundle verbatim
  const sharedEnvelope = await exportSharedMigrationPackageEnvelope(repo, {
    includeRecordingBlobs: true,
    now,
    timezone: 'UTC',
    sessionStorageSnapshot: { studyTimer: { elapsedSec: 120 }, flashcardPrefs: null },
  });
  assert.equal(validateMigrationPackageEnvelope(sharedEnvelope).ok, true);
  assert.equal(sharedEnvelope.unifiedContractVersion, '2.0.0');
  assert.equal(sharedEnvelope.premergeProfileVersion, '1.0.1');
  assert.equal(sharedEnvelope.sourceApp, 'foundations');
  assert.equal(sharedEnvelope.sourceSchemaVersion, 1);
  assert.equal(sharedEnvelope.reviewTargets.length, 1);
  assert.equal(sharedEnvelope.evidenceEvents.length, 1); // Only the qualified event!
  assert.equal(sharedEnvelope.evidenceEvents[0].eventId, 'rev-qualified-1');
  assert.ok(
    sharedEnvelope.exclusions.some((ex) => ex.includes('historical-review-events-unqualified'))
  );

  // Verify originalBundle retains EVERYTHING verbatim (including legacy review without exerciseId & recordings)
  const unwrapped = sharedEnvelope.originalBundle as typeof legacyBundle;
  assert.equal(unwrapped.rawRecords.reviewEvents.length, 2);
  assert.equal(unwrapped.attachments.recordings.length, 1);
  assert.equal(
    Buffer.from(unwrapped.attachments.recordings[0].dataBase64, 'base64').toString('utf8'),
    'hello-foundations-audio'
  );
  assert.deepEqual(wrapMigrationBundleToSharedEnvelope(unwrapped).originalBundle, unwrapped);
});

test('7. Shared daily planning exposes host-coordinated candidates without claiming global budget', async () => {
  const now = new Date('2026-04-10T10:00:00.000Z');
  const dueTarget = await createMemoryTarget('hira:a', 'recognition', new Date(now.getTime() - 2 * 3600_000));
  const overdueTarget = await createMemoryTarget('kata:shi', 'character_to_sound', new Date(now.getTime() - 48 * 3600_000));

  const contribution = buildFoundationsPlanningContribution({
    targets: [dueTarget, overdueTarget],
    lessonProgress: {},
    confusions: [
      {
        pairKey: 'kata:shi<>kata:tsu',
        expectedId: 'kata:shi',
        chosenId: 'kata:tsu',
        errorCount: 3,
        resolvedCount: 0,
        lastErrorAt: now.toISOString(),
        dismissed: false,
      },
    ],
    settings: DEFAULT_SETTINGS,
    now,
  });

  assert.equal(contribution.sourceApp, 'foundations');
  assert.equal(contribution.budgetOwnership, 'host-coordinated');
  assert.equal(contribution.dueSummary.dueCount, 2);
  assert.equal(contribution.dueSummary.overdueCount, 1);
  assert.ok(contribution.recommendedCandidates.some((c) => c.kind === 'due_reviews'));
});

test('8. Shared navigation conversion, localization port, phonetics, portable module, and manifest SHA-256 verification', async () => {
  // Phonetics
  assert.deepEqual(segmentMorae('きゃべつ'), ['きゃ', 'べ', 'つ']);
  assert.equal(countMorae('きって'), 3);
  assert.equal(getMoraCategory('きゃ'), 'yoon');
  assert.equal(getMoraCategory('ファ'), 'extended_katakana');
  assert.equal(hiraganaToKatakana('あいうえお'), 'アイウエオ');
  assert.equal(katakanaToHiragana('コーヒー'), 'こーひー');
  assert.equal(kanaToRomaji('きって'), 'kitte');
  assert.equal(kanaToRomaji('コーヒー'), 'koohii');

  // Fixture Check 11: Shared navigation conversion + OriginContextRegistry + host-handled prevents external fallback
  const validDestinations = new Set(['today', 'learn', 'practice', 'review', 'library']);
  for (const entry of FOUNDATIONS_ROUTE_REGISTRY) {
    assert.ok(validDestinations.has(entry.logicalDestination));
    assert.equal(entry.sourceApp, 'foundations');
  }
  assert.equal(findRouteEntryByHash('#kana/flashcards')?.logicalDestination, 'review');

  const originRegistry = createOriginContextRegistry();
  const sharedReq = toSharedNavigationRequest(
    {
      type: 'open-practice',
      sourceApp: 'bunsho',
      section: 'sentences',
      entityIds: ['やま'],
      originContext: {
        token: 'foundations:lesson:hira_vowels:ex_3',
        route: 'academy',
        academyTab: 'reading',
        lessonId: 'hira_vowels',
        exerciseId: 'ex_3',
      },
    },
    originRegistry
  );
  assert.deepEqual(sharedReq, {
    type: 'open-practice',
    sourceApp: 'bunsho',
    mode: 'sentences',
    entityIds: ['やま'],
    origin: 'foundations:lesson:hira_vowels:ex_3',
  });
  assert.equal('section' in sharedReq, false); // No internal-only fields leaked
  assert.equal(originRegistry.resolve(sharedReq.origin)?.lessonId, 'hira_vowels');

  const externalLaunches: string[] = [];
  const standaloneNav = createStandaloneNavigationPort({
    getCompanionConfig: () => DEFAULT_COMPANION_CONFIG,
    navigateInternal: () => {},
    openKanaEntity: () => {},
    startLesson: () => {},
    startDueReviews: () => {},
    onExternalLaunch: (app, sec) => {
      externalLaunches.push(`${app}:${sec ?? ''}`);
    },
    originRegistry,
  });

  // Standalone dispatch returns frozen NavigationResult strategy='standalone'
  assert.equal(
    (await standaloneNav.dispatch({ type: 'open-entity', entity: makeKanaEntityRef('hira:a') })).strategy,
    'standalone'
  );
  assert.equal(
    (await standaloneNav.dispatch({ type: 'open-dictionary', query: 'やま' })).strategy,
    'standalone'
  );
  assert.equal(externalLaunches.length, 1);

  // When a host NavigationPort handles navigation, standalone external fallback MUST NOT fire
  const hostCaptured: NavigationRequest[] = [];
  const hostPort: NavigationPort = {
    dispatch(req) {
      hostCaptured.push(req);
      return { handled: true, strategy: 'host' };
    },
  };
  const coordinated = createCoordinatedNavigationPort({
    hostPort,
    standalonePort: standaloneNav,
    originRegistry,
  });
  const hostRes = await coordinated.dispatch({
    type: 'open-dictionary',
    query: 'さくら',
    reading: 'さくら',
    origin: 'foundations:academy:reading',
  });
  assert.deepEqual(hostRes, { handled: true, strategy: 'host' });
  assert.equal(hostCaptured.length, 1);
  assert.equal(externalLaunches.length, 1); // Unchanged — no duplicate external launch!

  // Fixture Check 12: LocalizationPort & translationHidden <-> translationDisplay conversion
  const fallbackRes = resolveLocalizedText({ en: 'Hello', ko: '안녕' }, 'de');
  assert.equal(fallbackRes.isFallback, true);
  assert.equal(fallbackRes.resolvedLanguage, 'en');

  let currentSettings: typeof DEFAULT_SETTINGS = {
    ...DEFAULT_SETTINGS,
    locale: 'ko',
    showHangulCues: true,
    translationDisplay: 'hidden',
  };
  const listeners = new Set<() => void>();
  const locPort = createFoundationsLocalizationPort({
    getSettings: () => currentSettings,
    subscribeSettings: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  });
  const seenProfiles: LocalizationProfile[] = [];
  const unsub = locPort.subscribe?.((p) => seenProfiles.push(p));

  const initialProfile = locPort.getProfile();
  assert.equal(initialProfile.uiLanguage, 'ko');
  assert.equal(initialProfile.comparisonLanguage, 'ko');
  assert.equal(initialProfile.translationHidden, true);

  currentSettings = {
    ...currentSettings,
    locale: 'de',
    showHangulCues: false,
    translationDisplay: 'de',
  };
  listeners.forEach((fn) => fn());
  unsub?.();

  assert.equal(seenProfiles.length, 1);
  assert.equal(seenProfiles[0].uiLanguage, 'de');
  assert.equal(seenProfiles[0].comparisonLanguage, null);
  assert.equal(seenProfiles[0].translationHidden, false);

  assert.deepEqual(fromSharedLocalizationProfileToSettingsPatch(initialProfile), {
    locale: 'ko',
    translationDisplay: 'hidden',
    showHangulCues: true,
  });
  assert.equal(
    resolveLocalizationProfile(DEFAULT_SETTINGS, { translationHidden: true }).translationHidden,
    true
  );

  // Headless module instantiation in pure Node.js
  const mod = createFoundationsModule({
    embeddedMode: true,
    repository: createInMemoryFoundationsRepository(),
    localizationPort: locPort,
  });
  assert.equal(mod.metadata.premergeProfileVersion, '1.0.1');
  assert.equal(mod.ports.localization.getProfile().uiLanguage, 'de');
  assert.equal(mod.ports.recorder.isSupported(), false);

  // Verify PREMERGE_MANIFEST.json, LEXICAL_OCCURRENCE_INVENTORY.json, and frozen sharedContract.ts SHA-256
  const manifestPath = path.join(ROOT_DIR, 'docs/convergence/PREMERGE_MANIFEST.json');
  const inventoryPath = path.join(ROOT_DIR, 'docs/convergence/LEXICAL_OCCURRENCE_INVENTORY.json');
  const sharedContractPath = path.join(ROOT_DIR, 'src/convergence/sharedContract.ts');
  assert.equal(fs.existsSync(manifestPath), true);
  assert.equal(fs.existsSync(inventoryPath), true);
  assert.equal(fs.existsSync(sharedContractPath), true);

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
  const actualSha256 = crypto
    .createHash('sha256')
    .update(fs.readFileSync(sharedContractPath))
    .digest('hex');

  assert.equal(manifest.unifiedContractVersion, '2.0.0');
  assert.equal(manifest.premergeProfileVersion, '1.0.1');
  assert.equal(manifest.sharedContract.path, 'src/convergence/sharedContract.ts');
  assert.equal(manifest.sharedContract.sha256, actualSha256);
  assert.equal(inventory.premergeProfileVersion, '1.0.1');
  assert.equal(inventory.eligibleRecordCount, 710);

  const pathsToCheck: string[] = [
    manifest.sharedContract.path,
    manifest.entryPoints.headlessDomainModule.path,
    manifest.entryPoints.embeddedReactRoot.path,
    manifest.entryPoints.standaloneAppShell.path,
    manifest.entryPoints.standaloneAppShell.serviceWorkerRegistrationPath,
    ...Object.values(manifest.convergenceModules as Record<string, string>),
    ...Object.values(manifest.convergenceArtifacts as Record<string, string>),
    ...manifest.sourceInventory.data,
    ...manifest.sourceInventory.engine,
    ...manifest.sourceInventory.services,
    ...manifest.sourceInventory.contextAndViews,
  ];
  for (const relPath of pathsToCheck) {
    assert.equal(fs.existsSync(path.join(ROOT_DIR, relPath)), true, `Manifest path missing: ${relPath}`);
  }

  // Guard: no runtime file under src/convergence/ may import virtual:pwa-register
  const convDir = path.join(ROOT_DIR, 'src/convergence');
  for (const file of fs.readdirSync(convDir)) {
    if ((!file.endsWith('.ts') && !file.endsWith('.tsx')) || file.endsWith('.test.ts')) continue;
    const text = fs.readFileSync(path.join(convDir, file), 'utf8');
    assert.equal(
      /['"]virtual:pwa-register['"]/.test(text),
      false,
      `Portable convergence file ${file} must not import virtual:pwa-register`
    );
  }
});

test('9. Lexical certainty taxonomy: 6-way distinction, non-inference from single form match, missing senseRef, reference-aggregate rejection, and multi-occurrence passages', async () => {
  // 1) Unique lexical form candidate (single candidate without confirmed authority)
  const uniqueCandidate = inspectLexicalLookupResult({
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:sakura',
        writtenForm: '桜',
        reading: 'さくら',
        resolution: 'candidate',
        gloss: 'cherry blossom',
        glossLanguage: 'en',
      },
    ],
  });
  assert.equal(uniqueCandidate.resolutionCertainty, 'unique-form-candidate');
  assert.equal(uniqueCandidate.confirmedLexicalIdentity, false);
  assert.equal(uniqueCandidate.confirmedContextualSense, false);
  assert.equal(uniqueCandidate.curatedSenseIndex, undefined);

  // 2) Single surface/reading match with surfaceMatchOnly=true NEVER infers confirmed mapping
  const surfaceOnlyConfirmed = inspectLexicalLookupResult(
    {
      status: 'found',
      value: [
        {
          lexemeId: 'kotoba:lex:hashi-bridge',
          senseRef: {
            lexemeId: 'kotoba:lex:hashi-bridge',
            senseIndex: 0,
            contentVersion: '4.0.0',
            senseKind: 'curated',
          },
          writtenForm: '橋',
          reading: 'はし',
          resolution: 'confirmed',
        },
      ],
    },
    { surfaceMatchOnly: true }
  );
  assert.equal(surfaceOnlyConfirmed.resolutionCertainty, 'unique-form-candidate');
  assert.equal(surfaceOnlyConfirmed.resolutionStatus, 'candidate');
  assert.equal(surfaceOnlyConfirmed.confirmedLexicalIdentity, false);
  assert.equal(surfaceOnlyConfirmed.confirmedContextualSense, false);

  // 3) Confirmed lexical identity WITHOUT senseRef NEVER fabricates senseIndex 0 or confirmed contextual sense
  const confirmedIdentityMissingSense = inspectLexicalLookupResult({
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:kawa',
        writtenForm: '川',
        reading: 'かわ',
        resolution: 'confirmed',
      },
    ],
  });
  assert.equal(confirmedIdentityMissingSense.resolutionCertainty, 'confirmed-lexical-identity');
  assert.equal(confirmedIdentityMissingSense.resolutionStatus, 'candidate');
  assert.equal(confirmedIdentityMissingSense.confirmedLexicalIdentity, true);
  assert.equal(confirmedIdentityMissingSense.confirmedContextualSense, false);
  assert.equal(confirmedIdentityMissingSense.curatedSenseIndex, undefined);
  assert.equal(confirmedIdentityMissingSense.hasCuratedSense, false);

  // 4) Unqualified reference-aggregate sense is NEVER accepted as a confirmed curated sense
  const confirmedIdentityRefAggregate = inspectLexicalLookupResult({
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:kawa',
        senseRef: {
          lexemeId: 'kotoba:lex:kawa',
          senseIndex: 0,
          contentVersion: '4.0.0',
          senseKind: 'reference-aggregate',
        },
        writtenForm: '川',
        reading: 'かわ',
        resolution: 'confirmed',
      },
    ],
  });
  assert.equal(confirmedIdentityRefAggregate.resolutionCertainty, 'confirmed-lexical-identity');
  assert.equal(confirmedIdentityRefAggregate.resolutionStatus, 'candidate');
  assert.equal(confirmedIdentityRefAggregate.confirmedLexicalIdentity, true);
  assert.equal(confirmedIdentityRefAggregate.confirmedContextualSense, false);
  assert.equal(confirmedIdentityRefAggregate.hasCuratedSense, false);
  assert.equal(confirmedIdentityRefAggregate.hasReferenceAggregateSense, true);
  assert.equal(confirmedIdentityRefAggregate.curatedSenseIndex, undefined);

  // 5) Confirmed contextual sense requires confirmed lexemeId + matching curated senseRef
  const confirmedSense = inspectLexicalLookupResult({
    status: 'found',
    value: [
      {
        lexemeId: 'kotoba:lex:kawa',
        senseRef: {
          lexemeId: 'kotoba:lex:kawa',
          senseIndex: 2,
          contentVersion: '4.0.0',
          senseKind: 'curated',
        },
        writtenForm: '川',
        reading: 'かわ',
        resolution: 'confirmed',
      },
    ],
  });
  assert.equal(confirmedSense.resolutionCertainty, 'confirmed-contextual-sense');
  assert.equal(confirmedSense.resolutionStatus, 'confirmed');
  assert.equal(confirmedSense.confirmedLexicalIdentity, true);
  assert.equal(confirmedSense.confirmedContextualSense, true);
  assert.equal(confirmedSense.curatedSenseIndex, 2);

  // 6) Ambiguous, Unavailable, and Unresolved states
  assert.equal(
    inspectLexicalLookupResult({ status: 'ambiguous', candidates: [[], []] }).resolutionCertainty,
    'ambiguous-candidate'
  );
  assert.equal(
    inspectLexicalLookupResult({ status: 'unavailable', requiredPack: 'kotoba-lexical-core' }).resolutionCertainty,
    'unavailable-content'
  );
  assert.equal(
    inspectLexicalLookupResult({ status: 'not-found' }).resolutionCertainty,
    'unresolved-occurrence'
  );

  // Mixed-reading passages (62) and practical signs (32) are marked multi-occurrence and never auto-confirmed
  const fullExport = buildLexicalOccurrenceExport();
  const multiOccRecords = fullExport.records.filter((r) => r.mayRequireMultipleOccurrences);
  assert.equal(multiOccRecords.length, 94);
  assert.ok(multiOccRecords.every((r) => r.occurrenceGranularity === 'multi-occurrence-passage'));
  assert.equal(fullExport.certaintyCounts['unresolved-occurrence'], 710);

  const mockSingleConfirmPort: LexicalLookupPort = {
    async lookupSurface(req) {
      return {
        status: 'found',
        value: [
          {
            lexemeId: 'kotoba:lex:any',
            senseRef: {
              lexemeId: 'kotoba:lex:any',
              senseIndex: 0,
              contentVersion: '4.0.0',
              senseKind: 'curated',
            },
            writtenForm: req.surface,
            reading: req.reading ?? req.surface,
            resolution: 'confirmed',
          },
        ],
      };
    },
  };
  const resolvedMixed = await resolveCorpusLexicalOccurrences(mockSingleConfirmPort, {
    categories: ['mixed_reading', 'practical_sign'],
    limit: 3,
  });
  for (const rec of resolvedMixed.records) {
    assert.equal(rec.mayRequireMultipleOccurrences, true);
    assert.equal(rec.resolutionCertainty, 'unique-form-candidate');
    assert.equal(rec.resolutionStatus, 'candidate');
  }
});

test('10. Foreign evidence producers omitting optional transport fields & domain policy decision metadata on assisted reviews', async () => {
  // Foreign Kotoba & Bunsho evidence events WITHOUT eligibleForScheduling / appliedToSchedule / Foundations metadata
  const kotobaEvent: LearningEvidenceEvent = {
    eventId: 'kotoba:ev:1',
    sourceApp: 'kotoba',
    sourceModule: 'kotoba:vocab-review',
    sessionId: 'ksess-1',
    exerciseId: 'kex-1',
    occurredAt: '2026-04-01T10:00:00.000Z',
    localDate: '2026-04-01',
    timezone: 'UTC',
    entity: { domain: 'lexical', kind: 'lexeme', id: 'kotoba:lex:neko' },
    ability: 'meaning_recall',
    evidenceClass: 'independent-recall',
    evaluationMethod: 'deterministic',
    outcome: 'correct',
    assistance: { assisted: false, reasons: [] },
    contentVersion: '4.0.0',
    policyVersion: '1.0.0',
  };
  const bunshoEvent: LearningEvidenceEvent = {
    eventId: 'bunsho:ev:1',
    sourceApp: 'bunsho',
    sourceModule: 'bunsho:grammar-drill',
    sessionId: 'bsess-1',
    exerciseId: 'bex-1',
    occurredAt: '2026-04-01T10:05:00.000Z',
    localDate: '2026-04-01',
    timezone: 'UTC',
    entity: { domain: 'grammar', kind: 'grammar-target', id: 'bunsho:g:te-form' },
    ability: 'sentence_production',
    evidenceClass: 'independent-production',
    evaluationMethod: 'deterministic',
    outcome: 'correct',
    assistance: { assisted: false, reasons: [] },
    contentVersion: '3.1.1',
    policyVersion: '1.0.0',
  };

  assert.deepEqual(validateSharedEvidenceEvent(kotobaEvent), { ok: true });
  assert.deepEqual(validateSharedEvidenceEvent(bunshoEvent), { ok: true });

  // Assisted review retains established FSRS-6 scheduling behavior (capped at Hard)
  // while NEVER incrementing independentCorrectCount and exposing domain policy metadata
  const now = new Date('2026-04-01T10:10:00.000Z');
  const target = await createMemoryTarget('hira:ki', 'character_to_sound', now);
  const recallEx: ExerciseItem = {
    id: 'ex-assisted-policy',
    kanaId: 'hira:ki',
    skill: 'character_to_sound',
    family: 'independent_retrieval',
    answerInterface: 'typed_input',
    promptType: 'kana',
    promptMain: 'き',
    expectedAnswers: ['ki'],
    establishesIndependentRetrieval: true,
    eligibleForFsrs: true,
    fontStyle: 'sans',
    hints: [],
    explanation: { en: 'ki', ko: 'ki', de: 'ki' },
  };
  const assistedRes = await applyEligibleReview(
    buildReviewRequest({
      target,
      exercise: recallEx,
      outcome: 'correct',
      modifySchedule: true,
      hintsUsed: ['reference_lookup:kotoba'],
      sessionId: 'sess-policy',
      eventId: 'ev-policy-1',
      ratingOverride: 'easy',
      now,
    })
  );
  assert.equal(assistedRes.applied, true);
  if ('updatedTarget' in assistedRes) {
    assert.equal(assistedRes.updatedTarget.independentCorrectCount, 0);
    assert.equal(assistedRes.updatedTarget.firstIndependentRecallAt, null);
    assert.equal(assistedRes.updatedTarget.assistedCorrectCount, 1);
    assert.equal(assistedRes.reviewEvent?.rating, 2); // capped at Hard
    assert.equal(assistedRes.evidenceEvent?.evidenceClass, 'assisted-practice');
    assert.equal(assistedRes.evidenceEvent?.metadata?.grantsIndependentMastery, false);
    assert.equal(assistedRes.evidenceEvent?.metadata?.assistedCapApplied, true);
    assert.equal(
      assistedRes.evidenceEvent?.metadata?.schedulingPolicyReason,
      'reference_lookup_assisted'
    );
  }
});

test('11. Embedded learner-data ownership: host-repository routing, fail-honest unavailable repository, and omitted-recording migration honesty', async () => {
  // 1) Embedded module with host-supplied repository uses host repository for transactional commit, undo, checkpoint
  const hostRepo = createInMemoryFoundationsRepository();
  const hostWrappedRepo = { ...hostRepo, kind: 'host-supplied' as const };
  const embeddedWithHost = createFoundationsModule({
    embeddedMode: true,
    repository: hostWrappedRepo,
  });
  assert.equal(embeddedWithHost.persistenceStatus.mode, 'host-supplied');
  assert.equal(embeddedWithHost.persistenceStatus.persistent, true);
  assert.equal(embeddedWithHost.persistenceStatus.usesStandaloneDatabase, false);
  assert.equal(embeddedWithHost.persistenceStatus.limitationReason, null);

  // 2) Embedded module requiring host repository when none is supplied reports limitation and blocks false-success writes
  const embeddedMissingRequired = createFoundationsModule({
    embeddedMode: true,
    requireHostRepository: true,
  });
  assert.equal(embeddedMissingRequired.persistenceStatus.mode, 'host-unavailable');
  assert.equal(embeddedMissingRequired.persistenceStatus.persistent, false);
  assert.equal(embeddedMissingRequired.persistenceStatus.usesStandaloneDatabase, false);
  assert.ok(embeddedMissingRequired.persistenceStatus.limitationReason);
  await assert.rejects(
    () => embeddedMissingRequired.ports.repository.saveSettings(DEFAULT_SETTINGS),
    (err: unknown) => err instanceof HostRepositoryUnavailableError && err.code === 'HOST_REPOSITORY_UNAVAILABLE'
  );

  // Direct unavailable repository helper also rejects transactional mutations
  const unavailableRepo = createUnavailableHostRepository();
  await assert.rejects(
    () => unavailableRepo.toggleBookmark('hira:a', true),
    (err: unknown) => err instanceof HostRepositoryUnavailableError
  );

  // 3) Migration wrapper honestly reports omitted voice recordings as incomplete rather than claiming completeness
  const now = new Date('2026-04-02T12:00:00.000Z');
  const rec: PersonalRecording = {
    recordingId: 'rec-omitted-1',
    label: 'Pronunciation check',
    kanaText: 'あいう',
    blob: new Blob(['audio-data'], { type: 'audio/webm' }),
    mimeType: 'audio/webm',
    durationMs: 900,
    createdAt: now.toISOString(),
  };
  const repoWithRec = createInMemoryFoundationsRepository(createEmptySnapshot('memory_fallback'), [rec]);
  const envOmitted = await exportSharedMigrationPackageEnvelope(repoWithRec, {
    includeRecordingBlobs: false,
    now,
    sessionStorageSnapshot: { studyTimer: null, flashcardPrefs: null, customPracticePrefs: null },
  });
  assert.equal(validateMigrationPackageEnvelope(envOmitted).ok, true);
  const originalOmitted = envOmitted.originalBundle as {
    manifest: { recordingsPayloadComplete?: boolean };
  };
  assert.equal(originalOmitted.manifest.recordingsPayloadComplete, false);
  assert.ok(
    envOmitted.exclusions.some(
      (ex) => ex.includes('voice-recording-blobs') && ex.includes('intentionally incomplete')
    )
  );

  const envIncluded = await exportSharedMigrationPackageEnvelope(repoWithRec, {
    includeRecordingBlobs: true,
    now,
    sessionStorageSnapshot: { studyTimer: null, flashcardPrefs: null, customPracticePrefs: null },
  });
  const originalIncluded = envIncluded.originalBundle as {
    manifest: { recordingsPayloadComplete?: boolean };
  };
  assert.equal(originalIncluded.manifest.recordingsPayloadComplete, true);
  assert.equal(envIncluded.recordCounts.recordingsEmbedded, 1);
});


