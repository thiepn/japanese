/**
 * Bunshō Portable Module Factory (§2, §5, §6, §10, §11, §14, §15 + P05 V1.0.1)
 *
 * Single framework-independent entry point for the future Unified THIEPN Japanese host
 * to instantiate Bunshō's authoritative grammar/sentence content services, strictly
 * separated protected assessment service, lexical occurrence inventory, scheduler adapters,
 * evidence adapters, exercise/evaluation/linguistics engines, async persistence repository,
 * complete migration exporter, shared daily workload planner, route registry, audio/recording
 * ports, localization profile, offline manifest, and P05 V1.0.1 frozen shared adapters.
 *
 * Importing this module NEVER imports `src/App.tsx`, `src/main.tsx`, or `src/index.css`,
 * and NEVER triggers service-worker registration, speechSynthesis listeners, or storage writes.
 */

import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import {
  BUNSHO_CONTENT_VERSION,
  BUNSHO_POLICY_VERSION,
  BUNSHO_STANDALONE_VERSION,
  BUNSHO_STORAGE_SCHEMA_VERSION,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type HostServices,
} from './contract';
import { createStandaloneAudioPort, createStandaloneRecordingPort } from './audioPort';
import {
  EDUCATIONAL_OWNERSHIP_REGISTRY,
  createBunshoContentService,
  resolveLocalizationProfileFromSettings,
} from './contentService';
import {
  adaptAssessmentAttemptToEvidence,
  adaptDialogueTurnToEvidence,
  adaptEvaluationToEvidence,
  adaptGrammarReviewToEvidence,
  adaptLexicalEncounterToEvidence,
  adaptPassiveExposureToEvidence,
  adaptPracticeRecordToEvidence,
  adaptReadingAssessmentToEvidence,
  adaptSelfAssessmentToEvidence,
  adaptSentenceReviewToEvidence,
  emitSharedAssessmentAttemptEvidence,
  emitSharedEvaluationEvidence,
  emitSharedGrammarReviewEvidence,
  emitSharedLexicalEncounterEvidence,
  emitSharedSelfAssessmentEvidence,
  emitSharedSentenceReviewEvidence,
  evaluateEvidencePolicy,
} from './evidenceAdapter';
import {
  createBunshoEmbeddedController,
  resolveEmbeddedGrammarReviewTarget,
  resolveEmbeddedStudyLaunchConfig,
} from './embeddedController';
import {
  buildDailyRecommendationCandidates,
  buildSharedDailyWorkload,
  createBunshoEvaluationService,
  createBunshoExerciseService,
  createBunshoLinguisticsService,
} from './exerciseAdapter';
import {
  buildLexicalOccurrenceInventory,
  exportUnresolvedLexicalOccurrences,
  extractInteractiveDialogueLexicalOccurrences,
  extractReadingLexicalOccurrences,
  extractSentenceLexicalOccurrences,
  extractUnitDialogueLexicalOccurrences,
  resolveLexicalOccurrences,
  validateLexicalOccurrence,
} from './lexicalOccurrences';
import {
  auditRawPersistedPayload,
  buildCompleteMigrationExport,
  buildCompleteMigrationExportFromRepository,
  serializeCompleteMigrationExport,
  validateMigrationExportBundle,
} from './migrationExport';
import { createBunshoOfflineService } from './offlineManifest';
import { createProtectedAssessmentService } from './protectedAssessmentService';
import {
  type AsyncBunshoLearnerRepository,
  BUNSHO_LEGACY_IDENTITY_MAPPING,
  type BunshoLearnerRepository,
  createStandaloneLocalStorageRepository,
  toAsyncRepository,
} from './repository';
import { createBunshoNavigationAdapter } from './routeRegistry';
import { createBunshoSchedulerAdapter } from './schedulerAdapter';
import {
  BUNSHO_ABILITY_MAPPINGS,
  adaptInternalLexicalLookupPortToShared,
  adaptSharedLexicalLookupPortToInternal,
  auditHistoricalEvidenceEligibility,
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
  fromSharedEntityRef,
  fromSharedLocalizationProfile,
  fromSharedNavigationRequest,
  lookupSharedEntity,
  normalizeSharedLexicalResult,
  readSharedReviewTargets,
  resolveBunshoCurriculumLessonId,
  toSharedEntityRef,
  toSharedLearningEvidenceEvent,
  toSharedLocalizationProfile,
  toSharedNavigationRequest,
} from './sharedAdapters';
import type { EntityRef as SharedEntityRef } from './sharedContract';

export interface CreateBunshoModuleOptions {
  repository?: BunshoLearnerRepository;
  asyncRepository?: AsyncBunshoLearnerRepository;
  standaloneNavigationHandler?: (
    request: import('./contract').NavigationRequest,
    resolvedRoute: string
  ) => void;
}

export function createBunshoModule(
  hostServices?: HostServices,
  options?: CreateBunshoModuleOptions
) {
  const effectiveInternalLexicalPort = hostServices?.sharedLexicalLookup
    ? adaptSharedLexicalLookupPortToInternal(hostServices.sharedLexicalLookup)
    : hostServices?.lexicalLookup;

  const effectiveSharedLexicalPort =
    hostServices?.sharedLexicalLookup ??
    (hostServices?.lexicalLookup
      ? adaptInternalLexicalLookupPortToShared(hostServices.lexicalLookup)
      : createUnavailableSharedLexicalLookupPort());

  const content = createBunshoContentService({
    lexicalLookup: effectiveInternalLexicalPort,
  });
  const protectedAssessments = createProtectedAssessmentService();
  const scheduler = createBunshoSchedulerAdapter();
  const sharedScheduler = createSharedSchedulerAdapter();
  const exercises = createBunshoExerciseService();
  const evaluation = createBunshoEvaluationService();
  const linguistics = createBunshoLinguisticsService();
  const repository = options?.repository ?? createStandaloneLocalStorageRepository();
  const asyncRepository = options?.asyncRepository ?? toAsyncRepository(repository);
  const navigation = createBunshoNavigationAdapter({
    hostPort: hostServices?.navigation,
    standaloneHandler: options?.standaloneNavigationHandler,
  });
  const sharedNavigation = createSharedNavigationPort({
    hostPort: hostServices?.sharedNavigation,
  });
  const originRegistry = createOriginContextRegistry();
  const audio = hostServices?.audio ?? createStandaloneAudioPort();
  const recording = hostServices?.recording ?? createStandaloneRecordingPort();
  const offline = createBunshoOfflineService();

  return {
    identity: {
      sourceApp: 'bunsho' as const,
      unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
      premergeProfileVersion: PREMERGE_PROFILE_VERSION,
      standaloneVersion: BUNSHO_STANDALONE_VERSION,
      storageSchemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
      contentVersion: BUNSHO_CONTENT_VERSION,
      policyVersion: BUNSHO_POLICY_VERSION,
      legacyIdentity: BUNSHO_LEGACY_IDENTITY_MAPPING,
    },
    ownership: EDUCATIONAL_OWNERSHIP_REGISTRY,
    curriculumManifest: CURRICULUM_MANIFEST,
    content,
    protectedAssessments,
    lexicalOccurrences: {
      buildInventory: buildLexicalOccurrenceInventory,
      extractSentence: extractSentenceLexicalOccurrences,
      extractReading: extractReadingLexicalOccurrences,
      extractUnitDialogue: extractUnitDialogueLexicalOccurrences,
      extractInteractiveDialogue: extractInteractiveDialogueLexicalOccurrences,
      validateOccurrence: validateLexicalOccurrence,
      resolveOccurrences: resolveLexicalOccurrences,
      exportUnresolved: exportUnresolvedLexicalOccurrences,
    },
    scheduler,
    evidence: {
      evaluatePolicy: evaluateEvidencePolicy,
      adaptSentenceReview: adaptSentenceReviewToEvidence,
      adaptGrammarReview: adaptGrammarReviewToEvidence,
      adaptEvaluation: adaptEvaluationToEvidence,
      adaptPracticeRecord: adaptPracticeRecordToEvidence,
      adaptAssessmentAttempt: adaptAssessmentAttemptToEvidence,
      adaptReadingAssessment: adaptReadingAssessmentToEvidence,
      adaptDialogueTurn: adaptDialogueTurnToEvidence,
      adaptPassiveExposure: adaptPassiveExposureToEvidence,
      adaptLexicalEncounter: adaptLexicalEncounterToEvidence,
      adaptSelfAssessment: adaptSelfAssessmentToEvidence,
    },
    exercises,
    evaluation,
    linguistics,
    recommendations: {
      buildDailyCandidates: buildDailyRecommendationCandidates,
      buildDailyWorkload: buildSharedDailyWorkload,
    },
    repository,
    asyncRepository,
    migration: {
      auditRawPayload: auditRawPersistedPayload,
      buildCompleteExport: buildCompleteMigrationExport,
      buildCompleteExportFromRepository: buildCompleteMigrationExportFromRepository,
      buildSharedEnvelope: buildSharedMigrationPackageEnvelope,
      buildSharedEnvelopeFromRepository: buildSharedMigrationPackageEnvelopeFromRepository,
      serializeCompleteExport: serializeCompleteMigrationExport,
      validateExportBundle: validateMigrationExportBundle,
    },
    navigation,
    localization: {
      resolveProfileFromSettings: resolveLocalizationProfileFromSettings,
      hostPort: hostServices?.localization,
      sharedHostPort: hostServices?.sharedLocalization,
    },
    /** Authoritative P05 V1.0.1 external contract surface (`src/convergence/sharedContract.ts`) */
    shared: {
      unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
      premergeProfileVersion: PREMERGE_PROFILE_VERSION,
      abilities: BUNSHO_ABILITY_MAPPINGS,
      toSharedEntityRef,
      fromSharedEntityRef,
      lookupEntity: (ref: SharedEntityRef) => lookupSharedEntity(content, ref),
      lexicalLookup: effectiveSharedLexicalPort,
      normalizeLexicalResult: normalizeSharedLexicalResult,
      scheduler: sharedScheduler,
      readReviewTargets: readSharedReviewTargets,
      evidence: {
        buildStableEventId: buildStableEvidenceEventId,
        createEvent: createSharedLearningEvidenceEvent,
        toSharedEvent: toSharedLearningEvidenceEvent,
        emitSentenceReview: emitSharedSentenceReviewEvidence,
        emitGrammarReview: emitSharedGrammarReviewEvidence,
        emitEvaluation: emitSharedEvaluationEvidence,
        emitLexicalEncounter: emitSharedLexicalEncounterEvidence,
        emitSelfAssessment: emitSharedSelfAssessmentEvidence,
        emitAssessmentAttempt: emitSharedAssessmentAttemptEvidence,
        evaluatePolicy: evaluateSharedEvidencePolicy,
        auditHistoricalEligibility: auditHistoricalEvidenceEligibility,
      },
      embedded: {
        createController: createBunshoEmbeddedController,
        resolveStudyLaunchConfig: resolveEmbeddedStudyLaunchConfig,
        resolveGrammarReviewTarget: resolveEmbeddedGrammarReviewTarget,
      },
      navigation: sharedNavigation,
      originRegistry,
      resolveCurriculumLessonId: resolveBunshoCurriculumLessonId,
      toSharedNavigationRequest,
      fromSharedNavigationRequest,
      localization: {
        toSharedProfile: toSharedLocalizationProfile,
        fromSharedProfile: fromSharedLocalizationProfile,
        createPort: createSharedLocalizationPort,
        hostPort: hostServices?.sharedLocalization,
      },
      migration: {
        buildEnvelope: buildSharedMigrationPackageEnvelope,
        buildEnvelopeFromRepository: buildSharedMigrationPackageEnvelopeFromRepository,
      },
    },
    audio,
    recording,
    offline,
  };
}

export type BunshoModuleInstance = ReturnType<typeof createBunshoModule>;
