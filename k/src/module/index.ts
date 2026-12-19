/**
 * Kotoba Portable Module Entry Point (THIEPN Japanese Common Pre-Convergence Contract V1.0)
 *
 * Exposes Kotoba's canonical lexical & kanji authority, executable services, FSRS-6 scheduler
 * adapter, evidence & companion ingestion adapters, lexical identity index, migration export,
 * localization, audio/offline isolation boundaries, and host-mountable domain views + V4 studios
 * WITHOUT requiring `App.tsx`, standalone chrome, or Service Worker registration.
 */

import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  mapLegacyAppIdToSourceApp,
  type AudioPort,
  type LocalizationPreferences,
  type NavigationPort,
} from '../contracts/unifiedContract';
import {
  ECOSYSTEM_CONTRACT_VERSION,
  KOTOBA_SHARED_CAPABILITIES,
  KOTOBA_STORAGE_NAMESPACE,
  ingestCompanionModuleEvent,
  isValidCanonicalEntityId,
  resolveEntityKnowledgeState,
  toCanonicalKanjiRef,
  toCanonicalLexemeRef,
} from '../contracts/ecosystemContract';
import {
  contentService,
  promoteReferenceEntryToLexicalEntry,
} from '../services/contentLoader';
import {
  createStandaloneAudioPort,
  getActiveAudioPort,
  setHostAudioPort,
} from '../services/audioService';
import {
  KOTOBA_OFFLINE_BOUNDARY,
  describeKotobaOfflineRequirements,
  isStandaloneServiceWorkerActive,
} from '../services/offlineBoundary';
import {
  createInMemoryKotobaRepository,
  createStandaloneIndexedDbRepository,
  type KotobaLearnerRepository,
} from '../storage/repository';
import {
  buildKanjiEntityRef,
  buildLexicalEntityRef,
  buildLexicalSenseRef,
  createDefaultContentReadPort,
  createKotobaLexicalLookupPort,
  getKotobaOfflineRequirements,
  lookupCanonicalKanji,
  lookupCanonicalLexeme,
  lookupCanonicalSense,
  type KotobaContentReadPort,
} from '../convergence/contentServiceAdapter';
import {
  CANONICAL_LEXICAL_UNION_STATS,
  CURATED_ONLY_LEXEME_IDS,
  buildAbilityKnowledgeSummary,
  createKotobaCanonicalLexicalService,
  resolveSenseCompatibility,
  type KotobaCanonicalLexicalService,
} from '../convergence/canonicalLexicalService';
import {
  buildCanonicalLexicalIdentityIndex,
  matchSurfaceAgainstIdentityIndex,
} from '../convergence/lexicalIdentityIndex';
import {
  KOTOBA_SCHEDULER_CONFIG_ID,
  KOTOBA_SCHEDULER_KIND,
  applyEnvelopeReviewTransition,
  buildSharedPlannerReviewCandidates,
  constructReviewRequest,
  fromReviewTargetEnvelope,
  isEnvelopeDue,
  isEnvelopeOverdue,
  previewEnvelopeIntervals,
  selectDueReviewEnvelopes,
  toReviewTargetEnvelope,
} from '../convergence/schedulerAdapter';
import {
  KOTOBA_EVIDENCE_POLICY_VERSION,
  applyCompanionIngestionToLedger,
  attemptToUnifiedLearningEvidenceEvent,
  classifyAndBuildUnifiedEvidence,
  ingestUnifiedCompanionSignal,
  toUnifiedLearningEvidenceEvent,
} from '../convergence/evidenceAdapter';
import {
  buildCompleteMigrationExport,
  validateCompleteMigrationExport,
} from '../convergence/migrationExport';
import {
  KOTOBA_LOGICAL_ROUTES,
  buildKotobaDailyRecommendations,
  findLogicalRouteById,
  getRoutesForUnifiedDestination,
  resolveNavigationRequest,
} from '../convergence/routeRegistry';
import {
  DE_CHROME_LABELS,
  KOTOBA_LANGUAGE_CAPABILITIES,
  SUPPORTED_UI_LANGUAGES,
  resolveKotobaLanguageContext,
} from '../convergence/localizationAdapter';
import { evaluateAnswer, resolveScopedPersonalAliases } from '../engine/evaluator';
import { classifyExerciseEvidence, getExerciseEvidenceDescriptor } from '../engine/evidence';
import {
  generateKanjiExercise,
  generateVocabExercise,
  selectExerciseFamilyForKanjiTarget,
  selectExerciseFamilyForVocabTarget,
} from '../engine/exerciseGenerator';
import { buildAdaptiveDailyPlan } from '../engine/planner';
import { deinflect, conjugateLexeme, tokenizeJapaneseText, calculateVocabularyCoverage } from '../engine/deinflect';
import {
  buildReadingPreparationSet,
  buildWordFamily,
  computeReadingDifficulty,
} from '../engine/lexicalIntelligence';
import {
  migrateLearnerStateForContentVersion,
  reconcileReferenceAggregateTarget,
} from '../engine/migration';
import {
  buildActiveLeechQueue,
  buildSentenceScramblePuzzles,
  findIPlusOneSentences,
  selectRotatingExample,
} from '../engine/vocabRetention';
import { buildTransitivityDrills, findTransitivityPairForWord } from '../engine/transitivityPairs';
import {
  buildVisualTwinQuiz,
  getKeiseiBreakdown,
  getVisualTwinsForKanji,
} from '../engine/kanjiRetention';
import { validateDrawnStroke } from '../engine/strokeValidation';
import { KotobaProvider, useKotoba, type KotobaHostBindings } from '../context/KotobaContext';
import { KotobaEmbeddedSurface, type KotobaEmbeddedView } from './KotobaEmbeddedSurface';
import { TodayView } from '../views/TodayView';
import { AcademyView } from '../views/AcademyView';
import { DictionaryView } from '../views/DictionaryView';
import { ImmersionView } from '../views/ImmersionView';
import { PracticeView } from '../views/PracticeView';
import { StudySessionView } from '../views/StudySessionView';
import { WordDetailModal } from '../components/WordDetailModal';
import { KanjiDetailModal } from '../components/KanjiDetailModal';
import { V4FluencyStudio } from '../components/v4/V4FluencyStudio';
import { V4CollocationExplorer } from '../components/v4/V4CollocationExplorer';
import { BranchingScenarioPlayer } from '../components/v4/BranchingScenarioPlayer';
import { StorySeriesPanel } from '../components/v4/StorySeriesPanel';
import {
  CounterAcademyPanel,
  MimeticsIdiomsPanel,
  ProductiveAffixesPanel,
} from '../components/v4/SpecializedAcademyPanels';
import { MoraPitchLabPanel } from '../components/v4/MoraPitchLabPanel';
import {
  KeiseiPhoneticExplorer,
  StrokeRecallQuizPanel,
  VisualTwinsLab,
} from '../components/retention/KanjiRetentionLabs';
import {
  ActiveLeechRescueWorkshop,
  SentenceScrambleLab,
  TransitivityPairLab,
} from '../components/retention/VocabRetentionLabs';
import type { MemoryTarget, ReviewEvent } from '../types/learner';

export interface KotobaModuleFactoryOptions {
  /** Override base URL for Kotoba JSON content packs (e.g. "/kotoba/") */
  contentBaseUrl?: string;
  /** Disable Cache API writes/purges when host manages offline caching (defaults to true when embedded) */
  disableCacheManagement?: boolean;
  /** Optional custom content read port (useful for SSR/testing/host-provided loaders) */
  contentPort?: KotobaContentReadPort;
  /** Optional host-supplied persistence repository */
  repository?: KotobaLearnerRepository;
  /** Optional host-supplied audio port */
  audio?: AudioPort;
  /** Optional host-supplied navigation router */
  navigation?: NavigationPort;
  /** Optional host localization override */
  localization?: Partial<LocalizationPreferences>;
  /** Optional providers for headless learner knowledge queries without mounting KotobaContext */
  getMemoryTargets?: () => MemoryTarget[];
  getReviewEvents?: () => ReviewEvent[];
}

/**
 * Instantiates Kotoba's portable educational & lexical authority module without mounting
 * standalone UI chrome, global keyboard listeners, or Service Workers.
 */
export function createKotobaPortableModule(options: KotobaModuleFactoryOptions = {}) {
  if (options.contentBaseUrl !== undefined || options.disableCacheManagement !== undefined) {
    contentService.configure({
      baseUrl: options.contentBaseUrl,
      manageCaches: options.disableCacheManagement ? false : undefined,
    });
  }
  if (options.audio) {
    setHostAudioPort(options.audio);
  }

  const contentPort = options.contentPort ?? createDefaultContentReadPort();
  const repository = options.repository ?? createStandaloneIndexedDbRepository();
  const canonicalLexicalService = createKotobaCanonicalLexicalService({
    contentPort,
    contentBaseUrl: options.contentBaseUrl,
    disableCacheManagement: options.disableCacheManagement,
    getMemoryTargets: options.getMemoryTargets,
    getReviewEvents: options.getReviewEvents,
  });

  return {
    p05, identity: {
      sourceApp: 'kotoba' as const,
      legacyAppId: 'kotoba' as const,
      unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
      premergeProfileVersion: PREMERGE_PROFILE_VERSION,
      standaloneEcosystemContractVersion: ECOSYSTEM_CONTRACT_VERSION,
      storageNamespace: KOTOBA_STORAGE_NAMESPACE,
      capabilities: KOTOBA_SHARED_CAPABILITIES,
      unionStats: CANONICAL_LEXICAL_UNION_STATS,
      mapLegacyAppIdToSourceApp,
    },
    canonicalService: canonicalLexicalService,
    content: {
      service: contentService,
      readPort: contentPort,
      lexicalLookupPort: createKotobaLexicalLookupPort(contentPort),
      lookupLexeme: (id: string) => lookupCanonicalLexeme(contentPort, id),
      lookupSense: (id: string, senseIndex: number) =>
        lookupCanonicalSense(contentPort, id, senseIndex),
      resolveSenseCompatibility,
      lookupKanji: (literalOrId: string) => lookupCanonicalKanji(contentPort, literalOrId),
      toCanonicalLexemeRef,
      toCanonicalKanjiRef,
      buildLexicalEntityRef,
      buildKanjiEntityRef,
      buildLexicalSenseRef,
      promoteReferenceEntryToLexicalEntry,
      deinflect,
      conjugateLexeme,
      tokenizeJapaneseText,
      calculateVocabularyCoverage,
      buildWordFamily,
      computeReadingDifficulty,
      buildReadingPreparationSet,
      buildCanonicalLexicalIdentityIndex,
      matchSurfaceAgainstIdentityIndex,
      getContentAvailability: () => canonicalLexicalService.getContentAvailability(),
      loadRequiredPacks: (packIds: string[]) => canonicalLexicalService.loadRequiredPacks(packIds),
      getOfflineRequirements: () =>
        getKotobaOfflineRequirements(contentPort, options.contentBaseUrl || '/kotoba/'),
      describeOfflineRequirements: () =>
        describeKotobaOfflineRequirements(options.contentBaseUrl || '/kotoba/'),
      isStandaloneServiceWorkerActive,
      offlineBoundary: KOTOBA_OFFLINE_BOUNDARY,
    },
    exercises: {
      generateVocabExercise,
      generateKanjiExercise,
      selectExerciseFamilyForVocabTarget,
      selectExerciseFamilyForKanjiTarget,
      buildAdaptiveDailyPlan,
      selectRotatingExample,
      findIPlusOneSentences,
      buildSentenceScramblePuzzles,
      buildTransitivityDrills,
      findTransitivityPairForWord,
      buildVisualTwinQuiz,
      getKeiseiBreakdown,
      getVisualTwinsForKanji,
      validateDrawnStroke,
      buildActiveLeechQueue,
    },
    evaluation: {
      evaluateAnswer,
      resolveScopedPersonalAliases,
      classifyExerciseEvidence,
      getExerciseEvidenceDescriptor,
      classifyAndBuildUnifiedEvidence,
    },
    scheduler: {
      schedulerKind: KOTOBA_SCHEDULER_KIND,
      schedulerConfigId: KOTOBA_SCHEDULER_CONFIG_ID,
      toReviewTargetEnvelope,
      fromReviewTargetEnvelope,
      isEnvelopeDue,
      isEnvelopeOverdue,
      selectDueReviewEnvelopes,
      buildSharedPlannerReviewCandidates,
      constructReviewRequest,
      previewEnvelopeIntervals,
      applyEnvelopeReviewTransition,
      resolveEntityKnowledgeState,
      buildAbilityKnowledgeSummary,
    },
    evidence: {
      policyVersion: KOTOBA_EVIDENCE_POLICY_VERSION,
      isValidCanonicalEntityId,
      toUnifiedLearningEvidenceEvent,
      attemptToUnifiedLearningEvidenceEvent,
      classifyAndBuildUnifiedEvidence,
      ingestUnifiedCompanionSignal,
      ingestCompanionModuleEvent,
      applyCompanionIngestionToLedger,
    },
    persistence: {
      repository,
      createStandaloneIndexedDbRepository,
      createInMemoryKotobaRepository,
      migrateLearnerStateForContentVersion,
      reconcileReferenceAggregateTarget,
      buildCompleteMigrationExport: (exportOpts?: { includeRecordingBlobs?: boolean }) =>
        buildCompleteMigrationExport({
          repository,
          contentVersion: contentPort.getContentVersion(),
          includeRecordingBlobs: exportOpts?.includeRecordingBlobs,
        }),
      validateCompleteMigrationExport,
    },
    recommendations: {
      buildDailyCandidates: buildKotobaDailyRecommendations,
    },
    navigation: {
      routes: KOTOBA_LOGICAL_ROUTES,
      getRoutesForUnifiedDestination,
      findLogicalRouteById,
      resolveNavigationRequest,
    },
    localization: {
      supportedUiLanguages: SUPPORTED_UI_LANGUAGES,
      capabilities: KOTOBA_LANGUAGE_CAPABILITIES,
      deChromeLabels: DE_CHROME_LABELS,
      resolveLanguageContext: resolveKotobaLanguageContext,
    },
    audio: {
      createStandaloneAudioPort,
      getActiveAudioPort,
      setHostAudioPort,
    },
    views: {
      KotobaProvider,
      KotobaEmbeddedSurface,
      useKotoba,
      TodayView,
      AcademyView,
      DictionaryView,
      ImmersionView,
      PracticeView,
      StudySessionView,
      WordDetailModal,
      KanjiDetailModal,
      // V4 Fluency & Specialized-System Studios (§10)
      V4FluencyStudio,
      V4CollocationExplorer,
      BranchingScenarioPlayer,
      StorySeriesPanel,
      CounterAcademyPanel,
      MimeticsIdiomsPanel,
      ProductiveAffixesPanel,
      MoraPitchLabPanel,
      // Retention Labs
      KeiseiPhoneticExplorer,
      VisualTwinsLab,
      StrokeRecallQuizPanel,
      ActiveLeechRescueWorkshop,
      SentenceScrambleLab,
      TransitivityPairLab,
    },
  };
}

// Re-export key types & standalone entry helpers for direct tree-shakable imports
export * from '../../../t/src/convergence/sharedContract'
export * as KotobaInternal from '../contracts/unifiedContract'
export {mapLegacyAppIdToSourceApp,isSameEntityRef,KOTOBA_OWNED_AUTHORITY} from '../contracts/unifiedContract'
export {
  KotobaProvider,
  useKotoba,
  KotobaEmbeddedSurface,
  createKotobaCanonicalLexicalService,
  CANONICAL_LEXICAL_UNION_STATS,
  CURATED_ONLY_LEXEME_IDS,
  resolveSenseCompatibility,
  buildAbilityKnowledgeSummary,
  buildCanonicalLexicalIdentityIndex,
  matchSurfaceAgainstIdentityIndex,
  resolveScopedPersonalAliases,
  selectDueReviewEnvelopes,
  buildSharedPlannerReviewCandidates,
  applyCompanionIngestionToLedger,
  isValidCanonicalEntityId,
  reconcileReferenceAggregateTarget,
  createStandaloneIndexedDbRepository,
  createInMemoryKotobaRepository,
  createKotobaLexicalLookupPort,
  describeKotobaOfflineRequirements,
  buildCompleteMigrationExport,
  validateCompleteMigrationExport,
  KOTOBA_LOGICAL_ROUTES,
  type KotobaCanonicalLexicalService,
  type KotobaHostBindings,
  type KotobaEmbeddedView,
  type KotobaLearnerRepository,
};
import {p05} from '../convergence/p05'; export {p05};
