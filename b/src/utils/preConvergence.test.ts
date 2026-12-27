/**
 * THIEPN Japanese Common Pre-Convergence Contract v1.0 — Bunshō Compatibility Test Suite
 *
 * Verifies shared contract constants, zero side-effect portable imports, domain content
 * ownership & held-out assessment protection, graceful lexical lookup degradation,
 * SM-2 & FSRS-4.5 scheduler adapters, strict §9 evidence-policy gates, replaceable
 * repository & lossless migration export, logical route registry, offline manifest,
 * and PREMERGE_MANIFEST.json integrity.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import {
  BUNSHO_FSRS45_CONFIG_ID,
  BUNSHO_LEGACY_IDENTITY_MAPPING,
  BUNSHO_LOGICAL_ROUTE_REGISTRY,
  BUNSHO_OFFLINE_MANIFEST,
  BUNSHO_OPTIONAL_IDB_NAME,
  BUNSHO_SM2_CONFIG_ID,
  EDUCATIONAL_OWNERSHIP_REGISTRY,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  adaptAssessmentAttemptToEvidence,
  adaptEvaluationToEvidence,
  adaptLexicalEncounterToEvidence,
  adaptPassiveExposureToEvidence,
  adaptSelfAssessmentToEvidence,
  adaptSentenceReviewToEvidence,
  applyReviewTransition,
  applyReviewTransitionToState,
  auditRawPersistedPayload,
  buildCompleteMigrationExport,
  buildCompleteMigrationExportFromRepository,
  buildDailyRecommendationCandidates,
  buildLexicalOccurrenceInventory,
  buildReviewRequest,
  buildSharedDailyWorkload,
  createAsyncInMemoryRepository,
  createBunshoIndexedDbRepository,
  createBunshoModule,
  createInMemoryRepository,
  createUnavailableLexicalLookupPort,
  createUnavailableSharedLexicalLookupPort,
  evaluateEvidencePolicy,
  exportUnresolvedLexicalOccurrences,
  getProtectedAssessmentItemIds,
  grammarRecordToEnvelope,
  isTargetDue,
  makeGrammarTargetKey,
  makeSentenceTargetKey,
  previewReviewIntervals,
  readReviewTargets,
  resolveLexicalOccurrences,
  reviewExactTarget,
  sentenceRecordToEnvelope,
  serializeCompleteMigrationExport,
  validateLexicalOccurrence,
  validateMigrationExportBundle,
  type AudioServicePort,
  type LearningEvidenceEvent,
  type LexicalLookupPort,
  type NavigationHostPort,
  type ReviewTargetEnvelope,
} from '../convergence/index';
import {
  cancelSpeech,
  getAudioStatus,
  getHostAudioDelegate,
  playJapaneseChime,
  setHostAudioDelegate,
  speakJapaneseSentence,
} from './audio';
import { createInitialAppState } from './storage';
import { scheduleSentenceReview } from './srs';
import { scheduleGrammarFsrs } from './fsrs';
import { evaluateJapaneseResponse } from './evaluation';
import { PLACEMENT_QUESTIONS } from '../data/assessments';

const WORKSPACE_ROOT = process.cwd();

describe('Pre-Convergence Contract v1.0: Versions, Identity & Side-Effect Isolation', () => {
  it('declares exact shared integration versions and preserves legacy Bunshō storage identities', () => {
    assert.equal(UNIFIED_CONTRACT_VERSION, '2.0.0');
    assert.equal(PREMERGE_PROFILE_VERSION, '1.0.1');
    assert.equal(BUNSHO_LEGACY_IDENTITY_MAPPING.sourceApp, 'bunsho');
    assert.equal(BUNSHO_LEGACY_IDENTITY_MAPPING.schemaVersion, 3);
    assert.deepEqual(BUNSHO_LEGACY_IDENTITY_MAPPING.storageKeys, [
      'bunsho_app_state_v1',
      'bunsho_app_state_rollback_v1',
    ]);
  });

  it('portable core entry has zero dependency on App.tsx, main.tsx, index.css, or service workers', () => {
    const coreFiles = [
      'src/convergence/index.ts',
      'src/convergence/contract.ts',
      'src/convergence/createBunshoModule.ts',
      'src/convergence/contentService.ts',
      'src/convergence/protectedAssessmentService.ts',
      'src/convergence/lexicalOccurrences.ts',
      'src/convergence/schedulerAdapter.ts',
      'src/convergence/evidenceAdapter.ts',
      'src/convergence/exerciseAdapter.ts',
      'src/convergence/repository.ts',
      'src/convergence/migrationExport.ts',
      'src/convergence/routeRegistry.ts',
      'src/convergence/audioPort.ts',
      'src/convergence/offlineManifest.ts',
    ];
    for (const rel of coreFiles) {
      const src = fs.readFileSync(path.join(WORKSPACE_ROOT, rel), 'utf8');
      assert.equal(
        /^\s*(?:import|export)\b[^;]*\bfrom\s+['"][^'"]*\/App(?:\.tsx)?['"]/m.test(src),
        false,
        `${rel} must not import App.tsx`
      );
      assert.equal(
        /^\s*(?:import|export)\b[^;]*\bfrom\s+['"][^'"]*\/main(?:\.tsx)?['"]/m.test(src),
        false,
        `${rel} must not import main.tsx`
      );
      assert.equal(
        /^\s*import\s+['"][^'"]*index\.css['"]/m.test(src),
        false,
        `${rel} must not import index.css`
      );
      assert.equal(
        src.includes('navigator.serviceWorker'),
        false,
        `${rel} must not touch navigator.serviceWorker`
      );
    }
    // Verify src/utils/audio.ts no longer assigns window.speechSynthesis.onvoiceschanged at top level
    const audioSrc = fs.readFileSync(path.join(WORKSPACE_ROOT, 'src/utils/audio.ts'), 'utf8');
    assert.equal(
      /^if \(typeof window !== 'undefined' && 'speechSynthesis' in window\)/m.test(audioSrc),
      false,
      'src/utils/audio.ts must not register speechSynthesis listeners at module top level'
    );
  });
});

describe('Pre-Convergence Contract v1.0: Domain Content Service, Ownership & Lexical Port', () => {
  it('resolves Bunshō-owned entities and protects held-out assessment items by default', () => {
    const mod = createBunshoModule();

    const sampleSentenceId = mod.content.getSentencesByLevel('A1.1')[0].id;
    const sFound = mod.content.lookupEntity({
      domain: 'sentence',
      kind: 'sentence',
      id: sampleSentenceId,
    });
    assert.equal(sFound.status, 'found');
    if (sFound.status === 'found') {
      assert.equal(sFound.sourceApp, 'bunsho');
    }

    const gFound = mod.content.lookupEntity({
      domain: 'grammar',
      kind: 'grammar-target',
      id: 'G001',
    });
    assert.equal(gFound.status, 'found');

    const rFound = mod.content.lookupEntity({
      domain: 'reading',
      kind: 'reading',
      id: mod.content.getAllReadings()[0].id,
    });
    assert.equal(rFound.status, 'found');

    // §14 Strict Isolation: Ordinary contentService NEVER resolves held-out assessment items
    const placementId = PLACEMENT_QUESTIONS[0].id;
    const restricted = mod.content.lookupEntity({
      domain: 'assessment',
      kind: 'assessment-item',
      id: placementId,
    });
    assert.equal(restricted.status, 'restricted');

    // Authorized held-out assessment lookup works ONLY via the isolated protectedAssessmentService
    const stateForSession = createInitialAppState();
    const session = mod.protectedAssessments.createSession({
      sessionId: 'test-session-1',
      purpose: 'placement',
      learnerState: stateForSession,
    });
    const authorized = session.lookupItem({
      domain: 'assessment',
      kind: 'assessment-item',
      id: placementId,
    });
    assert.equal(authorized.status, 'found');
    assert.equal(session.isFamiliarRetake([placementId]), false);
    const updatedExposed = session.computeUpdatedExposureIds([placementId]);
    assert.deepEqual(updatedExposed, [placementId]);

    const retakeSession = mod.protectedAssessments.createSession({
      sessionId: 'test-session-2',
      purpose: 'placement',
      learnerState: { ...stateForSession, exposedAssessmentItemIds: updatedExposed },
    });
    assert.equal(retakeSession.isFamiliarRetake([placementId]), true);

    // Non-authoritative companion domains degrade honestly without fabricating IDs
    const kanaLookup = mod.content.lookupEntity({
      domain: 'kana',
      kind: 'kana-grapheme',
      id: 'あ',
    });
    assert.equal(kanaLookup.status, 'unavailable');
    if (kanaLookup.status === 'unavailable') {
      assert.equal(kanaLookup.requiredPack, 'foundations-kana');
    }

    const lexemeLookup = mod.content.lookupEntity({
      domain: 'lexeme',
      kind: 'lexeme',
      id: 'kotoba:123',
    });
    assert.equal(lexemeLookup.status, 'unavailable');
    if (lexemeLookup.status === 'unavailable') {
      assert.equal(lexemeLookup.requiredPack, 'kotoba-lexical');
    }
  });

  it('degrades LexicalLookupPort gracefully when standalone and delegates when host supplies Kotoba port', async () => {
    const standalonePort = createUnavailableLexicalLookupPort();
    const res1 = await standalonePort.lookupSurface({ surface: '食べる' });
    assert.equal(res1.status, 'unavailable');
    if (res1.status === 'unavailable') {
      assert.equal(res1.requiredPack, 'kotoba-lexical');
    }

    const mockHostLexicalPort: LexicalLookupPort = {
      async lookupSurface(req) {
        return {
          status: 'found',
          sourceApp: 'kotoba',
          value: {
            ref: { domain: 'lexeme', kind: 'lexeme', id: 'kotoba-lex-taberu' },
            senseRef: { lexemeId: 'kotoba-lex-taberu', senseIndex: 0 },
            surface: req.surface,
            reading: 'たべる',
            gloss: 'to eat',
          },
        };
      },
      async lookupById(ref) {
        return {
          status: 'found',
          sourceApp: 'kotoba',
          value: { ref, surface: '食べる', reading: 'たべる', gloss: 'to eat' },
        };
      },
    };

    const hostedMod = createBunshoModule({ lexicalLookup: mockHostLexicalPort });
    const res2 = await hostedMod.content.lookupLexicalSurface({ surface: '食べる' });
    assert.equal(res2.status, 'found');
    if (res2.status === 'found') {
      assert.equal(res2.sourceApp, 'kotoba');
      assert.equal(res2.value.ref.id, 'kotoba-lex-taberu');
    }
  });

  it('explicitly classifies Bunshō ownership vs Foundations and Kotoba overlap', () => {
    const grammarEntry = EDUCATIONAL_OWNERSHIP_REGISTRY.find((e) => e.domain === 'grammar');
    const kanaEntry = EDUCATIONAL_OWNERSHIP_REGISTRY.find((e) => e.domain === 'kana');
    const lexemeEntry = EDUCATIONAL_OWNERSHIP_REGISTRY.find((e) => e.domain === 'lexeme');
    assert.equal(grammarEntry?.authoritativeOwner, 'bunsho');
    assert.equal(grammarEntry?.bunshoRole, 'authoritative');
    assert.equal(kanaEntry?.authoritativeOwner, 'foundations');
    assert.equal(kanaEntry?.bunshoRole, 'non-authoritative-overlap');
    assert.equal(lexemeEntry?.authoritativeOwner, 'kotoba');
    assert.equal(lexemeEntry?.bunshoRole, 'non-authoritative-overlap');
  });
});

describe('Pre-Convergence Contract v1.0: Scheduler Adapters (SM-2 & FSRS-4.5)', () => {
  it('matches scheduleSentenceReview and scheduleGrammarFsrs bit-for-bit and preserves rawState', () => {
    const today = '2026-06-15';
    const rawSentence = scheduleSentenceReview(undefined, 'a11-u01-s01', 'good', '2026-06-10', 'ev-1');
    const rawGrammar = scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-10', 'ev-g1');

    const state = createInitialAppState();
    state.records[rawSentence.sentenceId] = rawSentence;
    state.grammarRecords = { [rawGrammar.grammarId]: rawGrammar };

    const envelopes = readReviewTargets(state);
    assert.equal(envelopes.length, 2);

    const sEnv = envelopes.find((e) => e.schedulerKind === 'sm2-bunsho')!;
    const gEnv = envelopes.find((e) => e.schedulerKind === 'fsrs45-bunsho')!;

    assert.equal(sEnv.schedulerConfigId, BUNSHO_SM2_CONFIG_ID);
    assert.equal(gEnv.schedulerConfigId, BUNSHO_FSRS45_CONFIG_ID);
    assert.deepEqual(sEnv.rawState, rawSentence);
    assert.deepEqual(gEnv.rawState, rawGrammar);
    assert.equal(isTargetDue(sEnv, today), true);
    assert.equal(isTargetDue(gEnv, today), true);

    const req = buildReviewRequest(sEnv, 'good', { reviewedAtLocalDate: today, eventId: 'ev-2' });
    assert.equal(req.targetKey, sEnv.targetKey);

    const sPreview = previewReviewIntervals(sEnv, today, 'en');
    const gPreview = previewReviewIntervals(gEnv, today, 'en');
    assert.ok(sPreview.good.length > 0 && gPreview.good.length > 0);

    // Exact transition parity with standalone schedulers
    const directSentenceNext = scheduleSentenceReview(rawSentence, 'a11-u01-s01', 'good', today, 'ev-2');
    const adaptedSentenceRes = applyReviewTransition(sEnv, 'good', {
      reviewedAtLocalDate: today,
      eventId: 'ev-2',
    });
    assert.equal(adaptedSentenceRes.applied, true);
    assert.deepEqual(adaptedSentenceRes.nextRawState, directSentenceNext);
    assert.equal(adaptedSentenceRes.evidenceEvent?.evidenceClass, 'independent-recall');

    const directGrammarNext = scheduleGrammarFsrs(rawGrammar, 'G001', 'hard', today, 'ev-g2');
    const adaptedGrammarRes = applyReviewTransition(gEnv, 'hard', {
      reviewedAtLocalDate: today,
      eventId: 'ev-g2',
    });
    assert.equal(adaptedGrammarRes.applied, true);
    assert.deepEqual(adaptedGrammarRes.nextRawState, directGrammarNext);

    // Idempotent duplicate eventId is ignored without mutating schedule
    const dupRes = applyReviewTransition(adaptedSentenceRes.nextEnvelope, 'good', {
      reviewedAtLocalDate: today,
      eventId: 'ev-2',
    });
    assert.equal(dupRes.applied, false);
    assert.deepEqual(dupRes.nextRawState, directSentenceNext);
  });

  it('refuses transitions on suspended targets, assisted attempts, and incompatible companion schedulers', () => {
    const today = '2026-06-15';
    const rawSentence = scheduleSentenceReview(undefined, 'a11-u01-s02', 'good', '2026-06-10');
    const suspendedEnv = sentenceRecordToEnvelope({ ...rawSentence, suspended: true });
    assert.equal(isTargetDue(suspendedEnv, today), false);
    const susRes = applyReviewTransition(suspendedEnv, 'good', { reviewedAtLocalDate: today });
    assert.equal(susRes.applied, false);

    // Assisted attempt emits evidence without mutating SRS state
    const activeEnv = sentenceRecordToEnvelope(rawSentence);
    const assistedRes = applyReviewTransition(activeEnv, 'good', {
      reviewedAtLocalDate: today,
      assisted: true,
      assistanceReasons: ['reference-lookup'],
    });
    assert.equal(assistedRes.applied, false);
    assert.equal(assistedRes.evidenceEvent?.evidenceClass, 'assisted-practice');
    assert.deepEqual(assistedRes.nextRawState, rawSentence);

    // Foreign scheduler envelope is never speculatively converted
    const foreignEnv: ReviewTargetEnvelope = {
      targetKey: 'kotoba:fsrs-kotoba:lexeme:123',
      sourceApp: 'kotoba',
      sourceTargetId: '123',
      entity: { domain: 'lexeme', kind: 'lexeme', id: '123' },
      ability: 'lexeme-recall',
      schedulerKind: 'fsrs-kotoba',
      schedulerConfigId: 'kotoba-fsrs-v1',
      due: { precision: 'timestamp', dueAt: '2026-06-15T00:00:00Z' },
      suspended: false,
      rawState: {},
    };
    const foreignRes = applyReviewTransition(foreignEnv, 'good');
    assert.equal(foreignRes.applied, false);
  });
});

describe('Pre-Convergence Contract v1.0: Evidence Adapters & Domain Policy Gate (§9)', () => {
  it('blocks passive exposure, assisted reference lookups, skipped outcomes, and foreign events from mutating SRS', () => {
    const exposure = adaptPassiveExposureToEvidence({
      entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s01' },
      mode: 'reading-browse',
    });
    assert.equal(evaluateEvidencePolicy(exposure).authorizesSchedulerUpdate, false);

    const evalCorrect = evaluateJapaneseResponse({
      userInput: '私は学生です。',
      expectedAnswers: ['私は学生です。'],
    });
    const compromised = adaptEvaluationToEvidence({
      entity: { domain: 'grammar', kind: 'grammar-target', id: 'G001' },
      ability: 'grammar-production',
      mode: 'typed-recall',
      result: evalCorrect,
      referenceLookupUsed: true,
    });
    assert.equal(compromised.assistance?.assisted, true);
    assert.ok(compromised.assistance?.reasons.includes('reference-lookup'));
    assert.equal(evaluateEvidencePolicy(compromised).authorizesSchedulerUpdate, false);

    const unassistedGrammar = adaptEvaluationToEvidence({
      entity: { domain: 'grammar', kind: 'grammar-target', id: 'G001' },
      ability: 'grammar-production',
      mode: 'typed-recall',
      result: evalCorrect,
      referenceLookupUsed: false,
    });
    const decision = evaluateEvidencePolicy(unassistedGrammar);
    assert.equal(decision.authorizesSchedulerUpdate, true);
    assert.equal(decision.scope, 'target-only');

    const skippedEval = evaluateJapaneseResponse({
      userInput: '',
      expectedAnswers: ['私は学生です。'],
    });
    const skippedEvent = adaptEvaluationToEvidence({
      entity: { domain: 'sentence', kind: 'sentence', id: 'a11-u01-s01' },
      ability: 'sentence-recall',
      mode: 'typed-recall',
      result: skippedEval,
    });
    assert.equal(skippedEvent.outcome, 'skipped');
    assert.equal(evaluateEvidencePolicy(skippedEvent).authorizesSchedulerUpdate, false);

    const assessmentEv = adaptAssessmentAttemptToEvidence({
      id: 'att-1',
      assessmentId: 'course-A1.1',
      level: 'A1.1',
      title: 'A1.1 Check',
      completedAt: '2026-06-15T10:00:00Z',
      isFamiliarRetake: false,
      objectiveCorrect: 6,
      objectiveTotal: 6,
      assistanceUsed: [],
      assessmentKind: 'course',
    });
    assert.equal(assessmentEv.evidenceClass, 'assessment');
    assert.equal(evaluateEvidencePolicy(assessmentEv).authorizesSchedulerUpdate, false);

    const foreignEvent: LearningEvidenceEvent = {
      ...adaptSentenceReviewToEvidence({ sentenceId: 'a11-u01-s01', rating: 'good' }),
      sourceApp: 'kotoba',
    };
    assert.equal(evaluateEvidencePolicy(foreignEvent).authorizesSchedulerUpdate, false);
  });
});

describe('Pre-Convergence Contract v1.0: Repository & Complete Migration Export (§12)', () => {
  it('exports all learner-owned state losslessly with manifest, ReviewTargetEnvelopes, and exclusions', () => {
    const repo = createInMemoryRepository();
    const state = repo.load();
    const sRec = scheduleSentenceReview(undefined, 'a11-u01-s01', 'good', '2026-06-15');
    const gRec = scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-15');
    state.records[sRec.sentenceId] = sRec;
    state.grammarRecords = { [gRec.grammarId]: gRec };
    state.favorites = ['a11-u01-s01'];
    state.minedSentences = [
      {
        id: 'mined-1',
        sourceReadingId: 'r-a11-01',
        sourceTitle: 'Sample Reading',
        level: 'A1.1',
        japanese: '毎日日本語を勉強します。',
        segments: [{ text: '毎日', reading: 'まいにち' }, { text: '日本語を勉強します。' }],
        english: 'I study Japanese every day.',
        savedDate: '2026-06-15',
        reviewActive: true,
      },
    ];
    state.personalNotes = [
      { id: 'note-1', title: 'Wa vs Ga', body: 'Topic vs focus', updatedDate: '2026-06-15' },
    ];
    state.exposedAssessmentItemIds = ['pl-01'];
    repo.save(state);

    const loaded = repo.load();
    const bundle = buildCompleteMigrationExport(loaded, {
      exportedAt: '2026-06-15T12:00:00.000Z',
    });

    assert.equal(bundle.manifest.sourceApp, 'bunsho');
    assert.equal(bundle.manifest.unifiedContractVersion, '2.0.0');
    assert.equal(bundle.manifest.premergeProfileVersion, '1.0.1');
    assert.equal(bundle.manifest.sourceSchemaVersion, 3);
    assert.equal(bundle.manifest.recordCounts.sentenceReviewRecords, 1);
    assert.equal(bundle.manifest.recordCounts.grammarReviewRecords, 1);
    assert.equal(bundle.manifest.recordCounts.minedSentences, 1);
    assert.equal(bundle.manifest.recordCounts.activeMinedSrsTargets, 1);
    assert.equal(bundle.manifest.recordCounts.personalNotes, 1);
    assert.equal(bundle.manifest.recordCounts.exposedAssessmentItemIds, 1);
    assert.equal(bundle.manifest.recordCounts.totalReviewTargetEnvelopes, 2);
    assert.ok(bundle.manifest.exclusions.length >= 2);
    assert.ok(bundle.manifest.attachmentInventory.length >= 1);

    const serialized = serializeCompleteMigrationExport(loaded);
    const validated = validateMigrationExportBundle(serialized);
    assert.equal(validated.valid, true);
    assert.equal(validated.bundle?.reviewTargets.length, 2);
    assert.deepEqual(
      validated.bundle?.rawState.records[sRec.sentenceId],
      JSON.parse(JSON.stringify(sRec))
    );
    assert.deepEqual(
      validated.bundle?.rawState.grammarRecords?.['G001'],
      JSON.parse(JSON.stringify(gRec))
    );
  });
});

describe('Pre-Convergence Contract v1.0: Route Registry, Offline Manifest & PREMERGE_MANIFEST.json', () => {
  it('maps every Bunshō screen to the 5 unified destinations and delegates/degrades navigation requests', async () => {
    const allowed = new Set(['today', 'learn', 'practice', 'review', 'library']);
    assert.ok(BUNSHO_LOGICAL_ROUTE_REGISTRY.length >= 10);
    for (const entry of BUNSHO_LOGICAL_ROUTE_REGISTRY) {
      assert.ok(
        allowed.has(entry.unifiedDestination),
        `Route ${entry.screenId} maps to valid unified destination`
      );
    }

    // Standalone navigation degrades open-dictionary honestly when Kotoba is absent
    const standaloneMod = createBunshoModule();
    const dictRes = await standaloneMod.navigation.navigate({
      type: 'open-dictionary',
      surface: '食べる',
    });
    assert.equal(dictRes.handled, false);
    assert.equal(dictRes.degradedReason, 'kotoba-dictionary-unavailable');

    const lessonRes = await standaloneMod.navigation.navigate({
      type: 'open-lesson',
      unitId: 'a11-u01',
    });
    assert.equal(lessonRes.handled, true);
    assert.equal(lessonRes.destination, 'learn');
    assert.equal(lessonRes.standaloneRoute, '/learn/unit/a11-u01');

    // Host-delegated navigation intercepts open-dictionary cleanly
    const delegatedRequests: string[] = [];
    const hostNav: NavigationHostPort = {
      navigate(req) {
        delegatedRequests.push(req.type);
        return { handled: true, delegatedToHost: true, destination: 'library' };
      },
    };
    const hostedMod = createBunshoModule({ navigation: hostNav });
    const hostedDict = await hostedMod.navigation.navigate({
      type: 'open-dictionary',
      surface: '食べる',
    });
    assert.equal(hostedDict.handled, true);
    assert.equal(hostedDict.delegatedToHost, true);
    assert.deepEqual(delegatedRequests, ['open-dictionary']);
  });

  it('produces host-consumable daily recommendation candidates and a valid offline manifest', () => {
    const mod = createBunshoModule();
    const realSentenceId = mod.content.getSentencesByLevel('A1.1')[0].id;
    const state = createInitialAppState();
    const sRec = scheduleSentenceReview(undefined, realSentenceId, 'good', '2026-06-01');
    const gRec = scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-01');
    state.records[sRec.sentenceId] = sRec;
    state.grammarRecords = { [gRec.grammarId]: gRec };

    const candidates = buildDailyRecommendationCandidates(state, '2026-06-15');
    assert.ok(candidates.length >= 3);
    assert.equal(candidates[0].kind, 'sentence-review');
    assert.equal(candidates[1].kind, 'grammar-review');
    assert.equal(BUNSHO_OFFLINE_MANIFEST.autoRegistersServiceWorkerOnModuleImport, false);
    assert.equal(BUNSHO_OFFLINE_MANIFEST.packs.length, 15);
  });

  it('validates docs/convergence/PREMERGE_MANIFEST.json and confirms every referenced source path exists', () => {
    const manifestPath = path.join(WORKSPACE_ROOT, 'docs/convergence/PREMERGE_MANIFEST.json');
    assert.equal(fs.existsSync(manifestPath), true, 'PREMERGE_MANIFEST.json must exist');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    assert.equal(manifest.unifiedContractVersion, '2.0.0');
    assert.equal(manifest.premergeProfileVersion, '1.0.1');
    assert.equal(manifest.sourceApp, 'bunsho');
    assert.equal(manifest.standaloneVersion, '3.1.1');
    assert.equal(manifest.offlineRequirements.autoRegistersServiceWorkerOnModuleImport, false);

    const allPaths: string[] = [
      ...Object.values(manifest.exportedEntryPoints as Record<string, string>),
      ...Object.values(manifest.sourceModules as Record<string, string>),
      ...manifest.educationalOwnership.authoritative.flatMap(
        (x: { sourcePaths: string[] }) => x.sourcePaths
      ),
      ...manifest.educationalOwnership.nonAuthoritativeOverlap.flatMap(
        (x: { sourcePaths: string[] }) => x.sourcePaths
      ),
      ...manifest.schedulerProfiles.map((p: { sourcePath: string }) => p.sourcePath),
      ...manifest.portableInstructionalModules.map((m: { path: string }) => m.path),
      manifest.offlineRequirements.standaloneServiceWorkerEntry,
    ];

    assert.equal(manifest.portableInstructionalModules.length, 13);

    for (const relPath of allPaths) {
      assert.equal(
        fs.existsSync(path.join(WORKSPACE_ROOT, relPath)),
        true,
        `Manifest source path must exist on disk: ${relPath}`
      );
    }
  });
});

describe('Bunshō v3.1.1 Compatibility Edition (§2, §5, §6, §9–§17)', () => {
  it('§2 & §14: exposes authoritative grammar/sentence/unit/reading/dialogue/search services and keeps contentService free of assessment imports', () => {
    const mod = createBunshoModule();

    // Verify zero assessment data imports in ordinary contentService.ts
    const contentServiceSrc = fs.readFileSync(
      path.join(WORKSPACE_ROOT, 'src/convergence/contentService.ts'),
      'utf8'
    );
    assert.equal(contentServiceSrc.includes('../data/assessments'), false);
    assert.equal(contentServiceSrc.includes('../data/unitAssessments'), false);
    assert.equal(contentServiceSrc.includes('../data/proficiencyAssessments'), false);
    assert.equal(contentServiceSrc.includes('../data/constrainedProductionB27'), false);

    // Authoritative counts & preserved IDs
    assert.equal(mod.content.getAllGrammarTargetInventory().length, 420);
    assert.equal(mod.content.getUnits().length, 112);
    assert.equal(mod.content.getAllReadings().length, 260);
    assert.equal(mod.content.getInteractiveDialogues().length, 120);
    assert.equal(mod.protectedAssessments.getTotalProtectedItemCount(), 602);

    const u1 = mod.content.getUnitById(mod.content.getUnits()[0].id);
    assert.ok(u1);
    const unitTargets = mod.content.getGrammarTargetsForUnit(u1.id);
    assert.ok(unitTargets.length > 0);
    assert.equal(unitTargets[0].id, 'G001');

    // Grammar-to-sentence & prerequisite relationships
    const linkedSentences = mod.content.getSentencesForGrammarTarget('G001');
    assert.ok(linkedSentences.length > 0);
    const backTargetIds = mod.content.getGrammarTargetsForSentence(linkedSentences[0].id);
    assert.ok(backTargetIds.includes('G001'));

    const prereqTarget = mod.content.getAllGrammarTargetInventory().find((t) => {
      const d = mod.content.getGrammarTargetById(t.id);
      return d && d.prerequisiteTargetIds.length > 0;
    });
    assert.ok(prereqTarget);
    const prereqs = mod.content.getGrammarPrerequisites(prereqTarget.id);
    assert.ok(prereqs.relatedTargetIds.length > 0 || prereqs.prerequisiteEdges.length > 0);

    // Ordinary search returns grammar/sentences/readings/dialogues and NEVER returns protected assessment IDs
    const protectedIds = getProtectedAssessmentItemIds();
    const searchHits = mod.content.searchOrdinaryContent('学生', { limit: 40 });
    assert.ok(searchHits.length > 0);
    for (const hit of searchHits) {
      assert.equal(protectedIds.has(hit.ref.id), false);
      assert.notEqual(hit.ref.domain, 'assessment');
    }
  });

  it('§5: builds UTF-16-validated lexical occurrence inventory (excluding assessments) and resolves/exports unresolved items', async () => {
    const inventory = buildLexicalOccurrenceInventory({
      level: 'A1.1',
      maxSentences: 5,
      maxReadings: 2,
      includeDialogues: true,
    });

    assert.ok(inventory.length > 20);
    const protectedIds = getProtectedAssessmentItemIds();

    for (const occ of inventory) {
      assert.equal(
        validateLexicalOccurrence(occ).valid,
        true,
        `Invalid UTF-16 offset for ${occ.occurrenceId}`
      );
      assert.equal(occ.originalText.slice(occ.startOffset, occ.endOffset), occ.surface);
      assert.equal(protectedIds.has(occ.sourceEntity.id), false);
      assert.notEqual(occ.sourceEntity.domain, 'assessment');
      assert.equal(occ.resolvedCandidate, undefined);
    }

    // Standalone resolution without Kotoba port keeps items unavailable without fabricating Kotoba IDs
    const standaloneReport = await resolveLexicalOccurrences(
      inventory.slice(0, 10),
      createUnavailableSharedLexicalLookupPort()
    );
    assert.equal(standaloneReport.confirmedTotal, 0);
    assert.equal(standaloneReport.unavailable, 10);

    // Host-injected frozen SharedLexicalLookupPort exercises confirmed-sense, unique-candidate, ambiguous nested arrays, and not-found
    let callIdx = 0;
    const mockKotobaPort: import('../convergence/sharedContract').LexicalLookupPort = {
      async lookupSurface(req) {
        callIdx += 1;
        if (callIdx === 1) {
          return {
            status: 'found',
            value: [
              {
                lexemeId: 'kotoba-lex-001',
                senseRef: {
                  lexemeId: 'kotoba-lex-001',
                  senseIndex: 0,
                  contentVersion: 'kotoba-4.0.0',
                  senseKind: 'curated',
                },
                writtenForm: req.surface,
                reading: req.reading || 'がくせい',
                resolution: 'confirmed',
                gloss: 'student',
                glossLanguage: 'en',
              },
            ],
          };
        }
        if (callIdx === 2) {
          return {
            status: 'ambiguous',
            candidates: [
              [
                {
                  lexemeId: 'kotoba-lex-a',
                  writtenForm: req.surface,
                  reading: req.reading || 'はし',
                  resolution: 'ambiguous',
                },
              ],
              [
                {
                  lexemeId: 'kotoba-lex-b',
                  writtenForm: req.surface,
                  reading: req.reading || 'はし',
                  resolution: 'ambiguous',
                },
              ],
            ],
          };
        }
        return { status: 'not-found' };
      },
    };

    const resolvedReport = await resolveLexicalOccurrences(inventory.slice(0, 4), mockKotobaPort);
    assert.equal(resolvedReport.confirmedSense, 1);
    assert.equal(resolvedReport.confirmedTotal, 1);
    assert.equal(resolvedReport.multipleCandidates, 1);
    assert.equal(resolvedReport.unresolved, 2);

    const codexHandoff = exportUnresolvedLexicalOccurrences(resolvedReport.occurrences);
    assert.equal(codexHandoff.unresolvedCount, 2);
    assert.equal(codexHandoff.multipleCandidatesCount, 1);
    assert.equal(codexHandoff.items.length, 3);
    assert.ok(codexHandoff.items.every((i) => !i.isConfirmed));
  });

  it('§6, §9 & §10: exposes specialized linguistics helpers, pure state review transitions, and conservative lexical encounter evidence', () => {
    const mod = createBunshoModule();
    const verb = mod.linguistics.getConjugationVerbBank()[0];
    const conjugated = mod.linguistics.conjugateVerb(verb.dictionary, verb.group);
    assert.ok(conjugated.teForm.length > 0 && conjugated.polite.length > 0);

    const parsed = mod.linguistics.parseAnnotatedJapanese('{日本語|にほんご}を{勉強|べんきょう}します。');
    assert.equal(parsed.japanese, '日本語を勉強します。');
    assert.equal(mod.linguistics.validateFuriganaSegments(parsed.segments).valid, true);

    // Pure state transition via reviewExactTarget decoupled from localStorage
    const state = createInitialAppState();
    const sRec = scheduleSentenceReview(undefined, 'a11-u01-s01', 'good', '2026-06-01');
    const gRec = scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-01');
    state.records[sRec.sentenceId] = sRec;
    state.grammarRecords = { [gRec.grammarId]: gRec };

    const sKey = makeSentenceTargetKey('a11-u01-s01');
    const gKey = makeGrammarTargetKey('G001');

    const { state: next1, transition: t1 } = reviewExactTarget(state, sKey, 'good', {
      reviewedAtLocalDate: '2026-06-15',
      eventId: 'pure-ev-1',
    });
    assert.equal(t1.applied, true);
    assert.ok(next1.committedReviewEventIds?.includes('pure-ev-1'));
    assert.notEqual(next1.records['a11-u01-s01'].dueDate, state.records['a11-u01-s01'].dueDate);

    // Duplicate eventId blocked purely via committedReviewEventIds
    const dup = applyReviewTransitionToState(next1, t1.nextEnvelope, 'good', {
      reviewedAtLocalDate: '2026-06-15',
      eventId: 'pure-ev-1',
    });
    assert.equal(dup.transition.applied, false);

    const { state: next2, transition: t2 } = reviewExactTarget(next1, gKey, 'easy', {
      reviewedAtLocalDate: '2026-06-15',
      eventId: 'pure-ev-g1',
    });
    assert.equal(t2.applied, true);
    assert.notEqual(next2.grammarRecords?.['G001'].dueDate, state.grammarRecords['G001'].dueDate);

    // §10: Lexical encounters & self-assessments NEVER authorize lexical or SRS mastery
    const lexEv = adaptLexicalEncounterToEvidence({
      lexicalRef: { domain: 'lexeme', kind: 'lexeme', id: 'kotoba-lex-001' },
      surface: '食べる',
      assistedDuringExercise: false,
    });
    assert.equal(lexEv.evidenceClass, 'exposure');
    assert.equal(evaluateEvidencePolicy(lexEv).authorizesSchedulerUpdate, false);

    const assistedLexEv = adaptLexicalEncounterToEvidence({
      lexicalRef: { domain: 'lexeme', kind: 'lexeme', id: 'kotoba-lex-001' },
      surface: '食べる',
      assistedDuringExercise: true,
    });
    assert.equal(assistedLexEv.evidenceClass, 'assisted-practice');
    assert.equal(evaluateEvidencePolicy(assistedLexEv).authorizesSchedulerUpdate, false);

    const selfEv = adaptSelfAssessmentToEvidence({
      entity: { domain: 'grammar', kind: 'grammar-target', id: 'G001' },
      ability: 'grammar-production',
      mode: 'grammar-self-check',
      checkedCriteria: 3,
      totalCriteria: 3,
    });
    assert.equal(selfEv.outcome, 'self_assessed');
    assert.equal(evaluateEvidencePolicy(selfEv).authorizesSchedulerUpdate, false);
  });

  it('§11–§13: supports async repository, isolated opt-in IndexedDB metadata, and raw payload/unknown field diagnostics in migration export', async () => {
    const rawWithLegacy = {
      ...createInitialAppState(),
      legacyHistoricalField1x: { note: 'preserve-me-losslessly' },
      records: {
        'a11-u01-s01': scheduleSentenceReview(undefined, 'a11-u01-s01', 'good', '2026-06-15'),
        'corrupt-rec': { broken: true },
      },
    };
    const rollbackRaw = {
      ...createInitialAppState(),
      favorites: ['a11-u01-s01'],
    };

    const diag = auditRawPersistedPayload(rawWithLegacy);
    assert.ok(
      diag.some(
        (d) => d.kind === 'unknown-historical-field' && d.path === '$.legacyHistoricalField1x'
      )
    );
    assert.ok(
      diag.some((d) => d.kind === 'invalid-record' && d.path === '$.records.corrupt-rec')
    );

    const asyncRepo = createAsyncInMemoryRepository(createInitialAppState(), {
      rawPersistedOverride: rawWithLegacy,
      rawRollbackOverride: rollbackRaw,
    });

    const bundle = await buildCompleteMigrationExportFromRepository(asyncRepo, {
      exportedAt: '2026-06-15T12:00:00.000Z',
    });
    assert.deepEqual(
      (bundle.originalRawPersistedPayload as Record<string, unknown>)?.legacyHistoricalField1x,
      { note: 'preserve-me-losslessly' }
    );
    assert.ok(bundle.rollbackSnapshot);
    assert.ok(
      bundle.recordDiagnostics.some(
        (d) => d.kind === 'unknown-historical-field' && d.path === '$.legacyHistoricalField1x'
      )
    );
    assert.ok(bundle.recordDiagnostics.some((d) => d.kind === 'invalid-record'));

    // Optional isolated IndexedDB adapter uses isolated Bunshō DB name (never unified DB, never replaces localStorage)
    const idbRepo = createBunshoIndexedDbRepository();
    assert.equal(idbRepo.backendKind, 'indexedDB');
    assert.equal(BUNSHO_OPTIONAL_IDB_NAME, 'bunsho_compat_isolated_v1');
    // In Node without window.indexedDB, load() honestly rejects rather than silently touching localStorage
    await assert.rejects(() => idbRepo.load(), /IndexedDB is unavailable/);
  });

  it('§15 & §17: builds host-budget-aware shared daily workload and routes audio through host delegate cleanly', () => {
    const mod = createBunshoModule();
    const state = createInitialAppState();
    const firstSentenceId = mod.content.getSentencesByLevel('A1.1')[0].id;
    state.records[firstSentenceId] = scheduleSentenceReview(undefined, firstSentenceId, 'good', '2026-06-01');
    state.grammarRecords = { G001: scheduleGrammarFsrs(undefined, 'G001', 'good', '2026-06-01') };

    const workload = buildSharedDailyWorkload(state, {
      todayDate: '2026-06-15',
      hostBudgetMinutes: 6,
    });
    assert.equal(workload.sourceApp, 'bunsho');
    assert.ok(workload.dueSentenceIds.includes(firstSentenceId));
    assert.ok(workload.dueGrammarTargetIds.includes('G001'));
    assert.ok(workload.unfinishedUnitReferences.length > 0);
    assert.ok(workload.readingRecommendations.length > 0);
    assert.ok(workload.recommendedPractice.length > 0);
    assert.equal(workload.hostBudgetMinutes, 6);
    assert.ok(workload.budgetAdjustedMinutes <= 6);
    assert.equal(workload.guidedWorkoutPreview.durationMinutes, 5);

    // Verify reading recommendations strictly exclude protected assessment IDs
    const protectedIds = new Set(getProtectedAssessmentItemIds());
    for (const r of workload.readingRecommendations) {
      assert.equal(protectedIds.has(r.readingId), false);
    }

    // §17 Host-replaceable audio delegate
    const spoken: string[] = [];
    const chimes: string[] = [];
    let cancelledCount = 0;
    const mockHostAudio: AudioServicePort = {
      speak(opts) {
        spoken.push(opts.text);
        return 42;
      },
      cancel() {
        cancelledCount += 1;
        return 43;
      },
      playFeedbackChime(kind) {
        chimes.push(kind);
      },
      getStatus() {
        return {
          supported: true,
          hasJapaneseVoice: true,
          voiceName: 'Unified Host Voice',
          availableVoices: [],
        };
      },
      setUiLanguage() {
        // noop
      },
    };

    try {
      setHostAudioDelegate(mockHostAudio);
      assert.equal(getHostAudioDelegate(), mockHostAudio);
      const firstToken=speakJapaneseSentence('こんにちは。');
      assert.ok(Number.isSafeInteger(firstToken)&&firstToken>0);
      assert.deepEqual(spoken, ['こんにちは。']);
      playJapaneseChime('good', true);
      assert.deepEqual(chimes, ['good']);
      assert.ok(cancelSpeech()>firstToken);
      assert.equal(cancelledCount, 1);
      assert.equal(getAudioStatus().voiceName, 'Unified Host Voice');
    } finally {
      setHostAudioDelegate(null);
    }
    assert.equal(getHostAudioDelegate(), null);
  });
});
