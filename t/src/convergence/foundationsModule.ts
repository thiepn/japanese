/**
 * Portable headless domain module entry point for THIEPN Japanese Foundations
 * (Common Pre-Convergence Contract V1.0.1; Foundations Requirements 2–11).
 *
 * Can be imported and instantiated by a future Unified THIEPN Japanese host
 * WITHOUT mounting `src/App.tsx`, WITHOUT registering any service worker, and
 * WITHOUT triggering global audio, microphone, or DOM side effects.
 */

import { ASSESSMENT_SCOPES, computeObjectiveReadiness, generateAssessmentExercises } from '../engine/assessments';
import { evaluateExerciseAnswer, normalizeAnswer } from '../engine/evaluator';
import { buildLessonExerciseSequence } from '../engine/exerciseEngine';
import { buildAdaptiveSessionExercises, buildDailyRecommendation } from '../engine/planner';
import { buildProgressSummaryContract, DEFAULT_SETTINGS } from '../services/storage';
import {
  FOUNDATIONS_LEGACY_APP_ID,
  FOUNDATIONS_LEGACY_IDENTITY,
  FOUNDATIONS_SOURCE_APP,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type AudioPort,
  type EvidenceSinkPort,
  type LexicalLookupPort,
  type LocalizationPort,
  type NavigationPort,
  type RecorderPort,
} from './contracts';
import {
  createFoundationsContentService,
  FOUNDATIONS_CONTENT_VERSION,
  FOUNDATIONS_OFFLINE_MANIFEST,
  FOUNDATIONS_OWNERSHIP_REGISTRY,
  type FoundationsContentService,
} from './contentService';
import {
  attemptToEvidenceEvent,
  buildStableEvidenceEventId,
  createExposureEvidenceEvent,
  FOUNDATIONS_ABILITY_MAPPING,
  FOUNDATIONS_EVIDENCE_POLICY_VERSION,
  hasGuidedTracingAssistance,
  mapExerciseToEvidenceClass,
  markReferenceLookupAssistance,
  resolveFoundationsEvidenceFacet,
  reviewEventToEvidenceEvent,
  toQualifiedEvidenceEventFromAttempt,
  toQualifiedEvidenceEventFromReview,
  validateSharedEvidenceEvent,
} from './evidenceAdapter';
import type { FoundationsHostBindings } from './hostBindings';
import {
  createFoundationsLocalizationPort,
  createStandaloneAudioPort,
  createStandaloneRecorderPort,
  createUnavailableLexicalLookupPort,
  fromSharedLocalizationProfileToSettingsPatch,
  resolveLocalizationProfile,
} from './hostPorts';
import {
  buildLexicalLookupRequestForCorpusItem,
  buildLexicalOccurrenceExport,
  corpusItemToLexicalOccurrence,
  inspectLexicalLookupResult,
  makeCorpusEntityRef,
  resolveCorpusLexicalOccurrences,
  resolveOccurrenceGranularity,
} from './lexicalInterop';
import {
  buildCompleteMigrationExport,
  exportCompleteMigrationFromRepository,
  exportSharedMigrationPackageEnvelope,
  validateCompleteMigrationExport,
  validateMigrationPackageEnvelope,
  wrapMigrationBundleToSharedEnvelope,
} from './migrationExport';
import {
  createCoordinatedNavigationPort,
  createOriginContextRegistry,
  findRouteEntryByHash,
  FOUNDATIONS_ROUTE_REGISTRY,
  resolveStandaloneExternalUrl,
  toSharedNavigationRequest,
  toSharedNavigationResult,
} from './navigation';
import {
  countMorae,
  extractTargetKanaIds,
  getMoraCategory,
  hiraganaToKatakana,
  kanaToRomaji,
  katakanaToHiragana,
  MORA_CATEGORY_DEFINITIONS,
  segmentMorae,
} from './phonetics';
import { buildFoundationsPlanningContribution } from './planningAdapter';
import {
  createInMemoryFoundationsRepository,
  createStandaloneIndexedDbRepository,
  createUnavailableHostRepository,
  FOUNDATIONS_STORAGE_METADATA,
  resolveEmbeddedPersistenceStatus,
  type FoundationsPersistenceStatus,
  type FoundationsRepository,
} from './repository';
import {
  createFoundationsSchedulerAdapter,
  FOUNDATIONS_FSRS6_PROFILE,
  FOUNDATIONS_SCHEDULER_KIND,
} from './schedulerAdapter';

export interface FoundationsModuleMetadata {
  readonly sourceApp: typeof FOUNDATIONS_SOURCE_APP;
  readonly legacyAppId: typeof FOUNDATIONS_LEGACY_APP_ID;
  readonly legacyIdentity: typeof FOUNDATIONS_LEGACY_IDENTITY;
  readonly unifiedContractVersion: typeof UNIFIED_CONTRACT_VERSION;
  readonly premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;
  readonly contentVersion: string;
  readonly schedulerKind: typeof FOUNDATIONS_SCHEDULER_KIND;
  readonly schedulerProfile: typeof FOUNDATIONS_FSRS6_PROFILE;
  readonly evidencePolicyVersion: typeof FOUNDATIONS_EVIDENCE_POLICY_VERSION;
  readonly abilityMapping: typeof FOUNDATIONS_ABILITY_MAPPING;
  readonly storageMetadata: typeof FOUNDATIONS_STORAGE_METADATA;
}

export interface FoundationsModule {
  readonly metadata: FoundationsModuleMetadata;
  readonly content: FoundationsContentService;
  readonly ownership: typeof FOUNDATIONS_OWNERSHIP_REGISTRY;
  readonly offlineManifest: typeof FOUNDATIONS_OFFLINE_MANIFEST;
  readonly routes: typeof FOUNDATIONS_ROUTE_REGISTRY;
  readonly scheduler: ReturnType<typeof createFoundationsSchedulerAdapter>;
  readonly evidence: {
    readonly policyVersion: typeof FOUNDATIONS_EVIDENCE_POLICY_VERSION;
    readonly abilityMapping: typeof FOUNDATIONS_ABILITY_MAPPING;
    readonly buildStableEvidenceEventId: typeof buildStableEvidenceEventId;
    readonly mapExerciseToEvidenceClass: typeof mapExerciseToEvidenceClass;
    readonly resolveFoundationsEvidenceFacet: typeof resolveFoundationsEvidenceFacet;
    readonly hasGuidedTracingAssistance: typeof hasGuidedTracingAssistance;
    readonly markReferenceLookupAssistance: typeof markReferenceLookupAssistance;
    readonly reviewEventToEvidenceEvent: typeof reviewEventToEvidenceEvent;
    readonly attemptToEvidenceEvent: typeof attemptToEvidenceEvent;
    readonly toQualifiedEvidenceEventFromReview: typeof toQualifiedEvidenceEventFromReview;
    readonly toQualifiedEvidenceEventFromAttempt: typeof toQualifiedEvidenceEventFromAttempt;
    readonly createExposureEvidenceEvent: typeof createExposureEvidenceEvent;
    readonly validateSharedEvidenceEvent: typeof validateSharedEvidenceEvent;
  };
  readonly evaluator: {
    readonly evaluateExerciseAnswer: typeof evaluateExerciseAnswer;
    readonly normalizeAnswer: typeof normalizeAnswer;
  };
  readonly exercises: {
    readonly buildLessonExerciseSequence: typeof buildLessonExerciseSequence;
    readonly buildAdaptiveSessionExercises: typeof buildAdaptiveSessionExercises;
  };
  readonly planner: {
    readonly buildDailyRecommendation: typeof buildDailyRecommendation;
    readonly buildFoundationsPlanningContribution: typeof buildFoundationsPlanningContribution;
    readonly computeObjectiveReadiness: typeof computeObjectiveReadiness;
    readonly buildProgressSummaryContract: typeof buildProgressSummaryContract;
  };
  readonly lexical: {
    readonly makeCorpusEntityRef: typeof makeCorpusEntityRef;
    readonly resolveOccurrenceGranularity: typeof resolveOccurrenceGranularity;
    readonly buildLookupRequest: typeof buildLexicalLookupRequestForCorpusItem;
    readonly inspectLookupResult: typeof inspectLexicalLookupResult;
    readonly corpusItemToOccurrence: typeof corpusItemToLexicalOccurrence;
    readonly buildOccurrenceExport: typeof buildLexicalOccurrenceExport;
    readonly resolveOccurrences: typeof resolveCorpusLexicalOccurrences;
  };
  readonly phonetics: {
    readonly moraCategories: typeof MORA_CATEGORY_DEFINITIONS;
    readonly segmentMorae: typeof segmentMorae;
    readonly countMorae: typeof countMorae;
    readonly extractTargetKanaIds: typeof extractTargetKanaIds;
    readonly getMoraCategory: typeof getMoraCategory;
    readonly hiraganaToKatakana: typeof hiraganaToKatakana;
    readonly katakanaToHiragana: typeof katakanaToHiragana;
    readonly kanaToRomaji: typeof kanaToRomaji;
  };
  readonly assessments: {
    readonly scopes: typeof ASSESSMENT_SCOPES;
    readonly generateAssessmentExercises: typeof generateAssessmentExercises;
  };
  readonly migration: {
    readonly buildCompleteMigrationExport: typeof buildCompleteMigrationExport;
    readonly exportFromRepository: typeof exportCompleteMigrationFromRepository;
    readonly wrapToSharedEnvelope: typeof wrapMigrationBundleToSharedEnvelope;
    readonly exportSharedEnvelope: typeof exportSharedMigrationPackageEnvelope;
    readonly validateCompleteMigrationExport: typeof validateCompleteMigrationExport;
    readonly validateMigrationPackageEnvelope: typeof validateMigrationPackageEnvelope;
  };
  readonly navigationHelpers: {
    readonly findRouteEntryByHash: typeof findRouteEntryByHash;
    readonly resolveStandaloneExternalUrl: typeof resolveStandaloneExternalUrl;
    readonly createOriginContextRegistry: typeof createOriginContextRegistry;
    readonly toSharedNavigationRequest: typeof toSharedNavigationRequest;
    readonly toSharedNavigationResult: typeof toSharedNavigationResult;
    readonly createCoordinatedNavigationPort: typeof createCoordinatedNavigationPort;
  };
  readonly localization: {
    readonly resolveLocalizationProfile: typeof resolveLocalizationProfile;
    readonly fromSharedLocalizationProfileToSettingsPatch: typeof fromSharedLocalizationProfileToSettingsPatch;
    readonly createLocalizationPort: typeof createFoundationsLocalizationPort;
  };
  readonly persistenceStatus: FoundationsPersistenceStatus;
  readonly ports: {
    readonly repository: FoundationsRepository;
    readonly audio: AudioPort;
    readonly recorder: RecorderPort;
    readonly lexicalLookup: LexicalLookupPort;
    readonly localization: LocalizationPort;
    readonly navigation?: NavigationPort;
    readonly evidenceSink?: EvidenceSinkPort;
  };
}

/**
 * Instantiates the portable THIEPN Japanese Foundations domain module with
 * optional host-injected infrastructure bindings.
 *
 * Safe to invoke in pure Node.js, headless tests, or a future unified host
 * with zero DOM, audio, microphone, or service-worker side effects.
 */
export function createFoundationsModule(
  bindings: FoundationsHostBindings = {}
): FoundationsModule {
  const embeddedMode = Boolean(bindings.embeddedMode);
  const repository =
    bindings.repository ??
    (embeddedMode
      ? bindings.requireHostRepository
        ? createUnavailableHostRepository()
        : createInMemoryFoundationsRepository()
      : typeof indexedDB !== 'undefined'
        ? createStandaloneIndexedDbRepository()
        : createInMemoryFoundationsRepository());

  const persistenceStatus = resolveEmbeddedPersistenceStatus({
    embeddedMode,
    requireHostRepository: bindings.requireHostRepository,
    repository,
  });

  const audio = bindings.audioPort ?? createStandaloneAudioPort();
  const recorder = bindings.recorderPort ?? createStandaloneRecorderPort();
  const lexicalLookup =
    bindings.lexicalLookupPort ?? createUnavailableLexicalLookupPort();
  const localization =
    bindings.localizationPort ??
    createFoundationsLocalizationPort({
      getSettings: () => DEFAULT_SETTINGS,
      hostOverride: bindings.localizationOverride,
    });

  return {
    metadata: {
      sourceApp: FOUNDATIONS_SOURCE_APP,
      legacyAppId: FOUNDATIONS_LEGACY_APP_ID,
      legacyIdentity: FOUNDATIONS_LEGACY_IDENTITY,
      unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
      premergeProfileVersion: PREMERGE_PROFILE_VERSION,
      contentVersion: FOUNDATIONS_CONTENT_VERSION,
      schedulerKind: FOUNDATIONS_SCHEDULER_KIND,
      schedulerProfile: FOUNDATIONS_FSRS6_PROFILE,
      evidencePolicyVersion: FOUNDATIONS_EVIDENCE_POLICY_VERSION,
      abilityMapping: FOUNDATIONS_ABILITY_MAPPING,
      storageMetadata: FOUNDATIONS_STORAGE_METADATA,
    },
    content: createFoundationsContentService(),
    ownership: FOUNDATIONS_OWNERSHIP_REGISTRY,
    offlineManifest: FOUNDATIONS_OFFLINE_MANIFEST,
    routes: FOUNDATIONS_ROUTE_REGISTRY,
    scheduler: createFoundationsSchedulerAdapter(),
    evidence: {
      policyVersion: FOUNDATIONS_EVIDENCE_POLICY_VERSION,
      abilityMapping: FOUNDATIONS_ABILITY_MAPPING,
      buildStableEvidenceEventId,
      mapExerciseToEvidenceClass,
      resolveFoundationsEvidenceFacet,
      hasGuidedTracingAssistance,
      markReferenceLookupAssistance,
      reviewEventToEvidenceEvent,
      attemptToEvidenceEvent,
      toQualifiedEvidenceEventFromReview,
      toQualifiedEvidenceEventFromAttempt,
      createExposureEvidenceEvent,
      validateSharedEvidenceEvent,
    },
    evaluator: {
      evaluateExerciseAnswer,
      normalizeAnswer,
    },
    exercises: {
      buildLessonExerciseSequence,
      buildAdaptiveSessionExercises,
    },
    planner: {
      buildDailyRecommendation,
      buildFoundationsPlanningContribution,
      computeObjectiveReadiness,
      buildProgressSummaryContract,
    },
    lexical: {
      makeCorpusEntityRef,
      resolveOccurrenceGranularity,
      buildLookupRequest: buildLexicalLookupRequestForCorpusItem,
      inspectLookupResult: inspectLexicalLookupResult,
      corpusItemToOccurrence: corpusItemToLexicalOccurrence,
      buildOccurrenceExport: buildLexicalOccurrenceExport,
      resolveOccurrences: resolveCorpusLexicalOccurrences,
    },
    phonetics: {
      moraCategories: MORA_CATEGORY_DEFINITIONS,
      segmentMorae,
      countMorae,
      extractTargetKanaIds,
      getMoraCategory,
      hiraganaToKatakana,
      katakanaToHiragana,
      kanaToRomaji,
    },
    assessments: {
      scopes: ASSESSMENT_SCOPES,
      generateAssessmentExercises,
    },
    migration: {
      buildCompleteMigrationExport,
      exportFromRepository: exportCompleteMigrationFromRepository,
      wrapToSharedEnvelope: wrapMigrationBundleToSharedEnvelope,
      exportSharedEnvelope: exportSharedMigrationPackageEnvelope,
      validateCompleteMigrationExport,
      validateMigrationPackageEnvelope,
    },
    navigationHelpers: {
      findRouteEntryByHash,
      resolveStandaloneExternalUrl,
      createOriginContextRegistry,
      toSharedNavigationRequest,
      toSharedNavigationResult,
      createCoordinatedNavigationPort,
    },
    localization: {
      resolveLocalizationProfile,
      fromSharedLocalizationProfileToSettingsPatch,
      createLocalizationPort: createFoundationsLocalizationPort,
    },
    persistenceStatus,
    ports: {
      repository,
      audio,
      recorder,
      lexicalLookup,
      localization,
      navigation: bindings.navigationPort,
      evidenceSink: bindings.evidenceSink,
    },
  };
}
