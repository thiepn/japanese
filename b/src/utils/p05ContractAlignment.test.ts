/**
 * THIEPN JAPANESE — P05 FINAL CONTRACT ALIGNMENT (Common Pre-Convergence Contract V1.0.1)
 * Deterministic Interoperability Fixture Checks (§13 & §14)
 *
 * Covers all 13 required contract alignment checks plus frozen sharedContract.ts
 * SHA-256 verification and PREMERGE_MANIFEST.json integrity.
 */

import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import {
  BUNSHO_ABILITY_MAPPINGS,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  adaptSharedLexicalLookupPortToInternal,
  buildSharedMigrationPackageEnvelope,
  buildSharedMigrationPackageEnvelopeFromRepository,
  buildStableEvidenceEventId,
  createOriginContextRegistry,
  createSharedLearningEvidenceEvent,
  createSharedLocalizationPort,
  createSharedNavigationPort,
  createSharedSchedulerAdapter,
  createUnavailableSharedLexicalLookupPort,
  evaluateSharedEvidencePolicy,
  fromSharedLocalizationProfile,
  lookupSharedEntity,
  normalizeSharedLexicalResult,
  readSharedReviewTargets,
  toSharedLocalizationProfile,
  toSharedNavigationRequest,
  type LearningEvidenceEvent,
  type LexicalCandidate,
  type LexicalLookupPort,
  type LookupResult,
  type NavigationPort,
  type ReviewTargetEnvelope,
} from '../convergence/shared';
import { createAsyncInMemoryRepository, createBunshoModule } from '../convergence/index';
import { PLACEMENT_QUESTIONS } from '../data/assessments';
import { scheduleGrammarFsrs } from './fsrs';
import { scheduleSentenceReview } from './srs';
import { createInitialAppState } from './storage';

const WORKSPACE_ROOT = path.resolve(import.meta.dirname, '../../');

describe('P05 Final Contract Alignment V1.0.1 — 13 Required Interoperability Fixture Checks', () => {
  it('1. Found lexical candidate array (LookupResult<LexicalCandidate[]>)', async () => {
    const mockKotobaPort: LexicalLookupPort = {
      async lookupSurface(req): Promise<LookupResult<LexicalCandidate[]>> {
        return {
          status: 'found',
          value: [
            {
              lexemeId: 'kotoba:lex:taberu',
              writtenForm: req.surface,
              reading: 'たべる',
              resolution: 'candidate',
              gloss: 'to eat',
              glossLanguage: 'en',
              partOfSpeech: 'ichidan-verb',
            },
          ],
        };
      },
    };

    const raw = await mockKotobaPort.lookupSurface({ surface: '食べる', preferredLanguage: 'en' });
    assert.equal(raw.status, 'found');
    const norm = normalizeSharedLexicalResult(raw);
    assert.equal(norm.status, 'found');
    assert.equal(norm.groups.length, 1);
    assert.equal(norm.candidates.length, 1);
    assert.equal(norm.candidates[0].resolution, 'candidate');
    assert.equal(norm.candidates[0].senseRef, undefined);
    assert.equal(norm.candidates[0].glossLanguage, 'en');

    // Verify internal adapter preserves optional senseRef without fabricating senseIndex 0
    const adapted = adaptSharedLexicalLookupPortToInternal(mockKotobaPort);
    const internalRes = await adapted.lookupSurface({ surface: '食べる' });
    assert.equal(internalRes.status, 'found');
    if (internalRes.status === 'found') {
      assert.equal(internalRes.value.senseRef, undefined);
      assert.equal(internalRes.value.ref.id, 'kotoba:lex:taberu');
    }
  });

  it('2. Ambiguous nested candidate arrays (LookupResult<LexicalCandidate[]> -> candidates: LexicalCandidate[][])', async () => {
    const mockAmbiguousPort: LexicalLookupPort = {
      async lookupSurface(): Promise<LookupResult<LexicalCandidate[]>> {
        return {
          status: 'ambiguous',
          candidates: [
            [
              {
                lexemeId: 'kotoba:lex:hashi-bridge',
                writtenForm: '橋',
                reading: 'はし',
                resolution: 'ambiguous',
                gloss: 'bridge',
                glossLanguage: 'en',
              },
            ],
            [
              {
                lexemeId: 'kotoba:lex:hashi-chopsticks',
                writtenForm: '箸',
                reading: 'はし',
                resolution: 'ambiguous',
                gloss: 'chopsticks',
                glossLanguage: 'en',
              },
              {
                lexemeId: 'kotoba:lex:hashi-edge',
                writtenForm: '端',
                reading: 'はし',
                resolution: 'ambiguous',
                gloss: 'edge',
                glossLanguage: 'en',
              },
            ],
          ],
        };
      },
    };

    const raw = await mockAmbiguousPort.lookupSurface({ surface: 'はし', preferredLanguage: 'en' });
    assert.equal(raw.status, 'ambiguous');
    const norm = normalizeSharedLexicalResult(raw);
    assert.equal(norm.status, 'ambiguous');
    assert.equal(norm.groups.length, 2);
    assert.equal(norm.candidates.length, 3);

    const adapted = adaptSharedLexicalLookupPortToInternal(mockAmbiguousPort);
    const internalRes = await adapted.lookupSurface({ surface: 'はし' });
    assert.equal(internalRes.status, 'ambiguous');
    if (internalRes.status === 'ambiguous') {
      assert.equal(internalRes.candidates.length, 3);
    }
  });

  it('3. Unavailable lexical content (honest degradation without fabricating IDs or German glosses)', async () => {
    const unavailablePort = createUnavailableSharedLexicalLookupPort();
    const res = await unavailablePort.lookupSurface({ surface: '食べる', preferredLanguage: 'de' });
    assert.equal(res.status, 'unavailable');
    if (res.status === 'unavailable') {
      assert.equal(res.requiredPack, 'kotoba-lexical');
    }

    const mod = createBunshoModule();
    const lexRes = lookupSharedEntity(mod.content, {
      domain: 'lexical',
      kind: 'lexeme',
      id: 'kotoba:lex:1',
    });
    assert.equal(lexRes.status, 'unavailable');
    if (lexRes.status === 'unavailable') {
      assert.equal(lexRes.requiredPack, 'kotoba-lexical');
    }

    const kanaRes = lookupSharedEntity(mod.content, {
      domain: 'foundations',
      kind: 'kana',
      id: 'あ',
    });
    assert.equal(kanaRes.status, 'unavailable');
    if (kanaRes.status === 'unavailable') {
      assert.equal(kanaRes.requiredPack, 'foundations-kana');
    }
  });

  it('4. Restricted content (protected held-out assessment item via shared ordinary lookup)', () => {
    const mod = createBunshoModule();
    const placementId = PLACEMENT_QUESTIONS[0].id;
    const res = mod.shared.lookupEntity({
      domain: 'assessment',
      kind: 'assessment-item',
      id: placementId,
    });
    assert.equal(res.status, 'restricted');
  });

  it('5. Curated versus reference-aggregate sense references (and honest glossLanguage)', () => {
    const curatedCandidate: LexicalCandidate = {
      lexemeId: 'kotoba:lex:miru',
      senseRef: {
        lexemeId: 'kotoba:lex:miru',
        senseIndex: 1,
        contentVersion: 'kotoba-4.0.0',
        senseKind: 'curated',
      },
      writtenForm: '見る',
      reading: 'みる',
      resolution: 'confirmed',
      gloss: 'sehen; ansehen',
      glossLanguage: 'de',
    };

    const refAggregateCandidate: LexicalCandidate = {
      lexemeId: 'kotoba:lex:kakeru',
      senseRef: {
        lexemeId: 'kotoba:lex:kakeru',
        senseIndex: 0,
        contentVersion: 'kotoba-4.0.0',
        senseKind: 'reference-aggregate',
      },
      writtenForm: 'かける',
      reading: 'かける',
      resolution: 'candidate',
      gloss: 'to hang; to spend; to call',
      glossLanguage: 'en',
    };

    const norm = normalizeSharedLexicalResult({
      status: 'found',
      value: [curatedCandidate, refAggregateCandidate],
    });
    assert.equal(norm.candidates[0].senseRef?.senseKind, 'curated');
    assert.equal(norm.candidates[0].glossLanguage, 'de');
    assert.equal(norm.candidates[1].senseRef?.senseKind, 'reference-aggregate');
    assert.equal(norm.candidates[1].glossLanguage, 'en');
    assert.notEqual(norm.candidates[0].senseRef?.senseKind, norm.candidates[1].senseRef?.senseKind);
  });

  it('6. Foreign scheduler rejection & strict target identity validation', () => {
    const scheduler = createSharedSchedulerAdapter();
    assert.equal(scheduler.deduplicationGuarantee, 'pure-calculation-only-host-ledger-required');

    const kotobaEnvelope: ReviewTargetEnvelope = {
      sourceApp: 'kotoba',
      sourceTargetId: 'kotoba:lex:1',
      entity: { domain: 'lexical', kind: 'lexeme', id: 'kotoba:lex:1' },
      ability: 'lexeme-recall',
      schedulerKind: 'fsrs6-kotoba',
      schedulerConfigId: 'kotoba-fsrs6-v1',
      due: { precision: 'instant', dueAt: '2026-06-15T00:00:00.000Z' },
      rawState: {},
      suspended: false,
    };
    const foreignRes = scheduler.applyTransition(kotobaEnvelope, 'good');
    assert.equal(foreignRes.applied, false);
    assert.equal(scheduler.isDue(kotobaEnvelope, '2026-06-15'), false);

    // Bunshō sourceApp with incompatible fsrs6-unified scheduler is rejected
    const wrongSchedulerEnv: ReviewTargetEnvelope = {
      sourceApp: 'bunsho',
      sourceTargetId: 'G001',
      entity: { domain: 'grammar', kind: 'grammar-target', id: 'G001' },
      ability: 'grammar-recall',
      schedulerKind: 'fsrs6-unified',
      schedulerConfigId: 'unified-fsrs6',
      due: { precision: 'local-date', dueDate: '2026-06-15' },
      rawState: {},
      suspended: false,
    };
    assert.equal(scheduler.applyTransition(wrongSchedulerEnv, 'good').applied, false);

    // Target identity mismatch (sourceTargetId vs rawState.sentenceId or expectedEntityId) is rejected
    const rawS = scheduleSentenceReview(undefined, 'a11-u01-s01', 'good', '2026-06-10');
    const mismatchedRawEnv: ReviewTargetEnvelope = {
      sourceApp: 'bunsho',
      sourceTargetId: 'a11-u01-s02',
      entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s02' },
      ability: 'sentence-recall',
      schedulerKind: 'sm2-bunsho',
      schedulerConfigId: 'bunsho-sm2-v1',
      due: { precision: 'local-date', dueDate: '2026-06-11' },
      rawState: rawS,
      suspended: false,
    };
    assert.equal(scheduler.applyTransition(mismatchedRawEnv, 'good').applied, false);

    const validEnv: ReviewTargetEnvelope = {
      sourceApp: 'bunsho',
      sourceTargetId: 'a11-u01-s01',
      entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s01' },
      ability: 'sentence-recall',
      schedulerKind: 'sm2-bunsho',
      schedulerConfigId: 'bunsho-sm2-v1',
      due: { precision: 'local-date', dueDate: rawS.dueDate },
      rawState: rawS,
      suspended: false,
    };
    const wrongExpected = scheduler.applyTransition(validEnv, 'good', {
      reviewedAtLocalDate: '2026-06-15',
      expectedEntityId: 'a11-u01-s99',
    });
    assert.equal(wrongExpected.applied, false);

    const okRes = scheduler.applyTransition(validEnv, 'good', {
      reviewedAtLocalDate: '2026-06-15',
      expectedEntityId: 'a11-u01-s01',
    });
    assert.equal(okRes.applied, true);
    assert.equal(okRes.nextEnvelope.due.precision, 'local-date');
  });

  it('7. Instant vs date-only due descriptors & unscheduled legacy targets reported without fabricating due dates', () => {
    const scheduler = createSharedSchedulerAdapter();
    const rawG = scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-10');

    // Instant due descriptor rejected for date-only Bunshō scheduler
    const instantBunshoEnv: ReviewTargetEnvelope = {
      sourceApp: 'bunsho',
      sourceTargetId: 'G001',
      entity: { domain: 'grammar', kind: 'grammar-target', id: 'G001' },
      ability: 'grammar-recall',
      schedulerKind: 'fsrs45-bunsho',
      schedulerConfigId: 'bunsho-fsrs45-default17-r90',
      due: { precision: 'instant', dueAt: '2026-06-15T12:00:00.000Z' },
      rawState: rawG,
      suspended: false,
    };
    assert.equal(scheduler.validateEnvelope(instantBunshoEnv).valid, false);
    assert.equal(scheduler.applyTransition(instantBunshoEnv, 'good').applied, false);

    // Legacy record missing a dueDate is reported in `unscheduled` — never given a fabricated date
    const state = createInitialAppState();
    state.records['a11-u01-s01'] = scheduleSentenceReview(
      undefined,
      'a11-u01-s01',
      'good',
      '2026-06-10'
    );
    state.records['a11-u01-legacy-undated'] = {
      ...scheduleSentenceReview(undefined, 'a11-u01-legacy-undated', 'good', '2026-06-10'),
      dueDate: '',
    };
    state.grammarRecords = { G001: rawG };

    const { scheduled, unscheduled } = readSharedReviewTargets(state);
    assert.equal(scheduled.length, 2);
    assert.ok(scheduled.every((e) => e.due.precision === 'local-date'));
    assert.equal(unscheduled.length, 1);
    assert.equal(unscheduled[0].sourceTargetId, 'a11-u01-legacy-undated');
  });

  it('8. Exposure without scheduler mutation (even when untrusted eligibleForScheduling=true is present)', () => {
    const exposureEv: LearningEvidenceEvent = createSharedLearningEvidenceEvent({
      sourceModule: 'reading-academy',
      sessionId: 'sess-read-1',
      exerciseId: 'r-a11-01:block-1',
      entity: { domain: 'immersion', kind: 'reading', id: 'r-a11-01' },
      ability: 'passive-exposure',
      evidenceClass: 'exposure',
      evaluationMethod: 'reading-view',
      outcome: 'observed',
      // Untrusted external transport hint MUST be ignored by authoritative domain policy
      eligibleForScheduling: true,
      appliedToSchedule: true,
    });

    const decision = evaluateSharedEvidencePolicy(exposureEv);
    assert.equal(decision.authorizesSchedulerUpdate, false);
    assert.equal(decision.authorizesMasteryPromotion, false);
    assert.equal(decision.scope, 'none');
  });

  it('9. Assisted practice and self-assessment without independent mastery', () => {
    const assistedEv = createSharedLearningEvidenceEvent({
      sourceModule: 'sentence-lab',
      sessionId: 'sess-lab-1',
      exerciseId: 'a11-u01-s01:typed',
      entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s01' },
      ability: 'sentence-recall',
      evidenceClass: 'assisted-practice',
      evaluationMethod: 'typed-recall',
      outcome: 'correct',
      assistance: { assisted: true, reasons: ['reference-lookup'] },
      eligibleForScheduling: true,
    });
    const d1 = evaluateSharedEvidencePolicy(assistedEv);
    assert.equal(d1.authorizesSchedulerUpdate, false);
    assert.equal(d1.authorizesMasteryPromotion, false);

    // Even if labeled independent-recall, assistance.assisted === true blocks mastery
    const compromisedEv = createSharedLearningEvidenceEvent({
      sourceModule: 'study-view',
      sessionId: 'sess-study-1',
      exerciseId: 'a11-u01-s01:card',
      entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s01' },
      ability: 'sentence-recall',
      evidenceClass: 'independent-recall',
      evaluationMethod: 'flashcard',
      outcome: 'good',
      assistance: { assisted: true, reasons: ['hint-used'] },
    });
    assert.equal(evaluateSharedEvidencePolicy(compromisedEv).authorizesSchedulerUpdate, false);

    // Self-assessment never authorizes automatic scheduler promotion
    const selfAssessEv = createSharedLearningEvidenceEvent({
      sourceModule: 'grammar-workbench',
      sessionId: 'sess-gw-1',
      exerciseId: 'G001:rubric',
      entity: { domain: 'grammar', kind: 'grammar-target', id: 'G001' },
      ability: 'grammar-production',
      evidenceClass: 'self-assessment',
      evaluationMethod: 'rubric-self-check',
      outcome: 'self_assessed',
    });
    assert.equal(evaluateSharedEvidencePolicy(selfAssessEv).authorizesSchedulerUpdate, false);
    assert.equal(evaluateSharedEvidencePolicy(selfAssessEv).authorizesMasteryPromotion, false);
  });

  it('10. Stable event identity across remounts while keeping separate encounters of the same lexeme distinct', () => {
    const idFirstMount = buildStableEvidenceEventId({
      sourceModule: 'contextual-lexical-lookup',
      sessionId: 'reading:r-a11-01',
      exerciseId: 'block-1:occ-0',
      entityId: 'kotoba:lex:taberu',
      actionKey: 'exposure-lookup',
    });
    const idRemount = buildStableEvidenceEventId({
      sourceModule: 'contextual-lexical-lookup',
      sessionId: 'reading:r-a11-01',
      exerciseId: 'block-1:occ-0',
      entityId: 'kotoba:lex:taberu',
      actionKey: 'exposure-lookup',
    });
    // Same occurrence / remount -> identical stable ID
    assert.equal(idFirstMount, idRemount);

    // Separate encounter with the exact same lexeme in another sentence/session -> distinct ID
    const idSeparateEncounter = buildStableEvidenceEventId({
      sourceModule: 'contextual-lexical-lookup',
      sessionId: 'reading:r-a11-02',
      exerciseId: 'block-3:occ-2',
      entityId: 'kotoba:lex:taberu',
      actionKey: 'exposure-lookup',
    });
    assert.notEqual(idFirstMount, idSeparateEncounter);
  });

  it('11. Shared navigation conversion, opaque origin context preservation, and host-handled suppression', async () => {
    const originRegistry = createOriginContextRegistry();
    const originToken = originRegistry.register({
      screenId: 'reading',
      readingId: 'r-a11-01',
      blockIndex: 2,
      unitId: 'a11-u01',
    });
    assert.ok(originToken.startsWith('bunsho:origin:'));
    assert.equal(originRegistry.resolve(originToken)?.blockIndex, 2);

    const sharedReq = toSharedNavigationRequest(
      {
        type: 'open-dictionary',
        surface: '食べる',
        reading: 'たべる',
        contextSentence: '毎日ご飯を食べます。',
        entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s01' },
      },
      originToken
    );
    assert.equal(sharedReq.type, 'open-dictionary');
    if (sharedReq.type === 'open-dictionary') {
      assert.equal(sharedReq.query, '食べる');
      assert.equal(sharedReq.contextJa, '毎日ご飯を食べます。');
      assert.equal(sharedReq.sourceRef?.domain, 'sentence');
      assert.equal(sharedReq.origin, originToken);
    }

    // When host handles navigation, standalone fallback MUST NOT also execute
    let standaloneCalled = 0;
    const dispatchedToHost: string[] = [];
    const mockHostNav: NavigationPort = {
      dispatch(req) {
        dispatchedToHost.push(req.type);
        return { handled: true, strategy: 'host' };
      },
    };
    const navPort = createSharedNavigationPort({
      hostPort: mockHostNav,
      standaloneHandler: () => {
        standaloneCalled += 1;
        return true;
      },
    });

    const hostRes = await navPort.dispatch(sharedReq);
    assert.equal(hostRes.handled, true);
    assert.equal(hostRes.strategy, 'host');
    assert.equal(standaloneCalled, 0);
    assert.deepEqual(dispatchedToHost, ['open-dictionary']);

    // Standalone open-dictionary degrades honestly as unhandled
    const standaloneNav = createSharedNavigationPort();
    const degraded = await standaloneNav.dispatch(sharedReq);
    assert.equal(degraded.handled, false);
    assert.equal(degraded.strategy, 'unhandled');
  });

  it('12. Localization conversion preserving EN/KO/DE, null/none, translationHidden, and answerLanguage without resetting progress', () => {
    const state = createInitialAppState();
    state.settings.uiLanguage = 'de';
    state.settings.translationLanguage = 'hidden';
    state.settings.comparisonLanguage = 'none';

    let currentSettings = state.settings;
    const listeners: Array<(s: typeof currentSettings) => void> = [];
    const locPort = createSharedLocalizationPort({
      getSettings: () => currentSettings,
      subscribeSettings: (cb) => {
        listeners.push(cb);
        return () => undefined;
      },
    });

    const profile1 = locPort.getProfile();
    assert.equal(profile1.uiLanguage, 'de');
    assert.equal(profile1.translationHidden, true);
    assert.equal(profile1.explanationLanguage, 'de');
    assert.equal(profile1.comparisonLanguage, null);
    assert.equal(profile1.answerLanguage, 'ja');

    const observed: Array<ReturnType<typeof toSharedLocalizationProfile>> = [];
    locPort.subscribe?.((p) => observed.push(p));

    currentSettings = {
      ...currentSettings,
      ...fromSharedLocalizationProfile({
        uiLanguage: 'ko',
        explanationLanguage: 'en',
        answerLanguage: 'ja',
        comparisonLanguage: 'de',
        translationHidden: false,
      }),
    };
    listeners.forEach((l) => l(currentSettings));

    assert.equal(observed.length, 1);
    assert.equal(observed[0].uiLanguage, 'ko');
    assert.equal(observed[0].explanationLanguage, 'en');
    assert.equal(observed[0].comparisonLanguage, 'de');
    assert.equal(observed[0].translationHidden, false);
    assert.equal(currentSettings.comparisonLanguage, 'de');
    assert.equal(currentSettings.translationLanguage, 'en');
  });

  it('13. MigrationPackageEnvelope preserves verbatim originalBundle, rollbackSnapshot, unknown fields, and explicit exclusions', async () => {
    const state = createInitialAppState();
    state.records['a11-u01-s01'] = scheduleSentenceReview(
      undefined,
      'a11-u01-s01',
      'good',
      '2026-06-10'
    );
    state.records['a11-u01-undated'] = {
      ...scheduleSentenceReview(undefined, 'a11-u01-undated', 'good', '2026-06-10'),
      dueDate: '',
    };
    state.grammarRecords = {
      G001: scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-10'),
    };
    state.favorites = ['a11-u01-s01'];

    const rawWithUnknown = {
      ...state,
      legacyExtraFieldV1: 'never-drop-this',
    };
    const rollbackSnapshot = { ...createInitialAppState(), favorites: ['a11-u01-s01'] };
    const asyncRepo = createAsyncInMemoryRepository(state, {
      rawPersistedOverride: rawWithUnknown,
      rawRollbackOverride: rollbackSnapshot,
    });

    const envelope = await buildSharedMigrationPackageEnvelopeFromRepository(asyncRepo, {
      exportedAt: '2026-06-15T12:00:00.000Z',
    });

    assert.equal(envelope.unifiedContractVersion, '2.0.0');
    assert.equal(envelope.premergeProfileVersion, '1.0.1');
    assert.equal(envelope.sourceApp, 'bunsho');
    assert.equal(envelope.sourceSchemaVersion, 3);
    assert.equal(envelope.reviewTargets.length, 2);
    assert.equal(envelope.recordCounts.unscheduledLegacyTargets, 1);
    // Historical date-only records never have fabricated timestamps/sessionIds
    assert.equal(envelope.evidenceEvents.length, 0);
    assert.ok(envelope.exclusions.some((e) => e.includes('unscheduled-target:a11-u01-undated')));
    assert.ok(envelope.exclusions.some((e) => e.includes('records (2)')));

    const orig = envelope.originalBundle as {
      originalRawPersistedPayload?: Record<string, unknown>;
      rollbackSnapshot?: unknown;
      rawState?: { favorites?: string[] };
    };
    assert.equal(orig.originalRawPersistedPayload?.legacyExtraFieldV1, 'never-drop-this');
    assert.ok(orig.rollbackSnapshot);
    assert.deepEqual(orig.rawState?.favorites, ['a11-u01-s01']);

    // Direct synchronous wrapper also produces identical envelope contract shape
    const syncEnvelope = buildSharedMigrationPackageEnvelope(state, {
      exportedAt: '2026-06-15T12:00:00.000Z',
    });
    assert.equal(syncEnvelope.premergeProfileVersion, '1.0.1');
    assert.equal(syncEnvelope.reviewTargets.length, 2);
  });

  it('§14: verifies frozen sharedContract.ts SHA-256 matches PREMERGE_MANIFEST.json and all ability mappings exist', () => {
    assert.equal(UNIFIED_CONTRACT_VERSION, '2.0.0');
    assert.equal(PREMERGE_PROFILE_VERSION, '1.0.1');
    assert.ok(BUNSHO_ABILITY_MAPPINGS.length >= 8);

    const sharedContractPath = path.join(WORKSPACE_ROOT, '../t/src/convergence/sharedContract.ts');
    const actualSha256 = crypto
      .createHash('sha256')
      .update(fs.readFileSync(sharedContractPath))
      .digest('hex');

    const manifestPath = path.join(WORKSPACE_ROOT, 'docs/convergence/PREMERGE_MANIFEST.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    assert.equal(manifest.unifiedContractVersion, '2.0.0');
    assert.equal(manifest.premergeProfileVersion, '1.0.1');
    assert.equal(manifest.sharedContract.filePath, 'src/convergence/sharedContract.ts');
    assert.equal(manifest.sharedContract.sha256, actualSha256);
    assert.equal(manifest.compatibilityChecksPerformed.length, 14);
  });
});

