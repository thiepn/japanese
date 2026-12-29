/**
 * THIEPN Japanese — Common Pre-Convergence Contract V1.0
 * Framework-independent shared contract types for source-level consolidation
 * into Unified THIEPN Japanese (Foundations + Kotoba + Bunshō).
 *
 * Shared version declarations (do not independently alter):
 *  - UNIFIED_CONTRACT_VERSION = "2.0.0"
 *  - PREMERGE_PROFILE_VERSION = "1.0.1"
 */

import {UNIFIED_CONTRACT_VERSION, PREMERGE_PROFILE_VERSION} from '../../../t/src/convergence/sharedContract'
export {UNIFIED_CONTRACT_VERSION, PREMERGE_PROFILE_VERSION}
export * as Shared from '../../../t/src/convergence/sharedContract'
/**
 * Authoritative source application identities.
 * Integration identifiers only — existing standalone app IDs, database names,
 * and persisted identifiers remain intact via explicit legacy mappings.
 */
import type {SourceApp,Domain,EntityKind,EntityRef,LexicalSenseRef,LookupResult,LexicalLookupRequest,LexicalCandidate,LexicalLookupPort,SchedulerKind,DueDescriptor,ReviewRating,ReviewTargetEnvelope,EvidenceClass,LearningEvidenceEvent,UnifiedDestination,UiLanguage} from '../../../t/src/convergence/sharedContract'
export type {SourceApp,Domain,EntityKind,EntityRef,LexicalSenseRef,LookupResult,LexicalLookupRequest,LexicalCandidate,LexicalLookupPort,SchedulerKind,DueDescriptor,ReviewRating,ReviewTargetEnvelope,EvidenceClass,LearningEvidenceEvent,UnifiedDestination,UiLanguage}
export const LEGACY_APP_ID_TO_SOURCE_APP: Readonly<Record<string, SourceApp>> = {
  foundations: 'foundations',
  'thiepn-kana': 'foundations',
  'thiepn-japanese': 'foundations',
  kotoba: 'kotoba',
  'kotoba-academy': 'kotoba',
  bunsho: 'bunsho',
  bunshou: 'bunsho',
};

export function mapLegacyAppIdToSourceApp(legacyId: string): SourceApp | null {
  return LEGACY_APP_ID_TO_SOURCE_APP[legacyId.trim().toLowerCase()] ?? null;
}

// ---------------------------------------------------------------------------
// 5. Educational Ownership Declarations
// ---------------------------------------------------------------------------

export type OwnedAuthorityScope =
  | 'kana-curriculum'
  | 'script-acquisition'
  | 'foundational-pronunciation'
  | 'canonical-lexemes-and-senses'
  | 'canonical-kanji'
  | 'vocab-and-kanji-curricula'
  | 'lexical-dictionary-services'
  | 'lexical-morphology'
  | 'collocations-nuance-hanja'
  | 'vocab-and-kanji-evidence'
  | 'grammar-curriculum'
  | 'sentence-corpus'
  | 'grammar-explanations'
  | 'grammatical-transformations'
  | 'sentence-production'
  | 'protected-grammar-assessments';

export const KOTOBA_OWNED_AUTHORITY: readonly OwnedAuthorityScope[] = [
  'canonical-lexemes-and-senses',
  'canonical-kanji',
  'vocab-and-kanji-curricula',
  'lexical-dictionary-services',
  'lexical-morphology',
  'collocations-nuance-hanja',
  'vocab-and-kanji-evidence',
] as const;

// ---------------------------------------------------------------------------
// 6. Common Entity Reference
// ---------------------------------------------------------------------------

export function isSameEntityRef(a: EntityRef, b: EntityRef): boolean {
  return a.domain === b.domain && a.kind === b.kind && a.id === b.id;
}

// ---------------------------------------------------------------------------
// 7. Common Lookup Semantics
// ---------------------------------------------------------------------------

export interface ReviewIntervalPreview {
  rating: ReviewRating;
  due: DueDescriptor;
  intervalLabel: string;
  scheduledDays: number;
}

export interface UnifiedReviewRequest {
  sourceApp: SourceApp;
  targetEnvelope: ReviewTargetEnvelope;
  requestedAt: string;
  preferredMode?: 'recognition' | 'recall' | 'production' | 'listening' | 'handwriting';
  sessionId?: string;
}

export interface ReviewTransitionOutcome {
  applied: boolean;
  mutatedSchedule: boolean;
  envelope: ReviewTargetEnvelope;
  evidenceEvent: LearningEvidenceEvent;
  reason: string;
}

// ---------------------------------------------------------------------------
// 9. Common Evidence Events
// ---------------------------------------------------------------------------

export type EvidenceSink = (event: LearningEvidenceEvent) => void | Promise<void>;

// ---------------------------------------------------------------------------
// 11. Navigation Interoperability
// ---------------------------------------------------------------------------

export type NavigationRequest =
  | {
      type: 'open-entity';
      entity: EntityRef;
      senseRef?: LexicalSenseRef;
      origin?: NavigationOrigin;
    }
  | {
      type: 'open-lesson';
      sourceApp: SourceApp;
      lessonId: string;
      level?: string;
      origin?: NavigationOrigin;
    }
  | {
      type: 'open-practice';
      sourceApp: SourceApp;
      activityId: string;
      focusEntity?: EntityRef;
      origin?: NavigationOrigin;
    }
  | {
      type: 'open-review';
      sourceApp?: SourceApp;
      targetEnvelopes?: ReviewTargetEnvelope[];
      entityIds?: string[];
      practiceOnly?: boolean;
      origin?: NavigationOrigin;
    }
  | {
      type: 'open-dictionary-lookup';
      query: string;
      reading?: string;
      contextJa?: string;
      origin?: NavigationOrigin;
    }
  | {
      type: 'return-to-origin';
      origin?: NavigationOrigin;
    };

export interface NavigationOrigin {
  sourceApp: SourceApp;
  destination: UnifiedDestination;
  routeId?: string;
  label?: string;
}

export interface NavigationResult {
  handled: boolean;
  handledBy: 'host' | 'standalone' | 'fallback';
  reason?: string;
}

export interface NavigationPort {
  navigate(request: NavigationRequest): NavigationResult | Promise<NavigationResult>;
  canHandle?(request: NavigationRequest): boolean;
}

export interface LogicalRouteEntry {
  routeId: string;
  standaloneTab: string;
  standaloneSubTab?: string;
  standaloneHashPath: string;
  unifiedDestination: UnifiedDestination;
  titleEn: string;
  titleKo: string;
  titleDe: string;
  embeddable: boolean;
  owner: SourceApp;
  notes?: string;
}

// ---------------------------------------------------------------------------
// 12. Complete Migration Export Manifest
// ---------------------------------------------------------------------------

export interface MigrationAttachmentEntry {
  id: string;
  store: string;
  entityId: string;
  mimeType: string;
  durationMs: number;
  sizeBytes: number;
  createdAt: string;
  embedded: boolean;
  encoding?: 'base64';
  dataBase64?: string;
}

export interface MigrationStorageSource {
  kind: 'indexeddb' | 'localStorage' | 'cacheStorage';
  name: string;
  version?: number;
  storesOrKeys: string[];
  authoritative: boolean;
  includedInExport: boolean;
  notes?: string;
}

export interface MigrationExportManifest {
  contractVersion: typeof UNIFIED_CONTRACT_VERSION;
  premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;
  sourceApp: SourceApp;
  legacyAppId: string;
  sourceSchemaVersion: number;
  indexedDbVersion: number;
  contentVersion: string;
  schedulerKind: SchedulerKind;
  schedulerVersion: string;
  exportedAt: string;
  recordCounts: Record<string, number>;
  storageSources: MigrationStorageSource[];
  attachmentInventory: MigrationAttachmentEntry[];
  explicitExclusions: string[];
}

export interface CompleteMigrationExport<TRawStores = Record<string, unknown>> {
  manifest: MigrationExportManifest;
  rawStorage: {
    indexedDb: TRawStores;
    localStorage: Record<string, string>;
  };
  interoperableEnvelopes: {
    reviewTargets: ReviewTargetEnvelope[];
    recentEvidenceEvents: LearningEvidenceEvent[];
  };
}

// ---------------------------------------------------------------------------
// 13. Localization Interoperability
// ---------------------------------------------------------------------------

export type ContentLanguageCode = 'en' | 'ko' | 'de' | 'ja' | 'both';

export interface LanguageResolutionInfo {
  requested: UiLanguage;
  resolved: UiLanguage;
  fallbackApplied: boolean;
  reason?: string;
}

export interface LocalizationPreferences {
  uiLanguage: UiLanguage;
  explanationLanguage: UiLanguage;
  answerLanguage: ContentLanguageCode;
  comparisonLanguage: 'ko' | 'en' | 'de' | 'none';
}

export interface LocalizationPort {
  getUiLanguage(): UiLanguage;
  getPreferences?(): Partial<LocalizationPreferences>;
  subscribe?(cb: (lang: UiLanguage) => void): () => void;
}

// ---------------------------------------------------------------------------
// 14. Audio & Offline Pack Boundaries
// ---------------------------------------------------------------------------

export interface AudioCapabilitySnapshot {
  status: 'ja-voice-ready' | 'voices-loading' | 'no-ja-voice' | 'unsupported';
  hasJapaneseVoice: boolean;
  voiceName: string | null;
  voiceCount: number;
  sourceKind: 'independent-audio' | 'device-tts' | 'host-audio' | 'unavailable';
}

export interface AudioSpeakRequest {
  text: string;
  reading?: string;
  rate?: number;
  volume?: number;
  lang?: 'ja-JP' | 'en-US' | 'ko-KR' | 'de-DE';
  onEnd?: () => void;
  onError?: () => void;
  onCancel?: () => void;
}

export interface AudioPort {
  isSpeechSupported(): boolean;
  hasJapaneseVoice(): boolean;
  getStatus(): AudioCapabilitySnapshot;
  getJapaneseVoices(): { voiceURI: string; name: string; lang: string; localService: boolean }[];
  setPreferredVoiceURI(uri?: string): void;
  subscribeVoiceChanges(cb: (status: AudioCapabilitySnapshot) => void): () => void;
  speak(text: string, options?: Omit<AudioSpeakRequest, 'text'>): boolean;
  speakAsync(text: string, lang?: 'ja-JP' | 'en-US' | 'ko-KR', rate?: number, volume?: number): Promise<boolean>;
  stop(): void;
}

export interface OfflinePackRequirement {
  packId: string;
  relativePath: string;
  tier: 'core' | 'optional' | 'v4' | 'reference';
  requiredForCoreOperation: boolean;
  estimatedBytes?: number;
  sha256?: string;
}

export interface OfflineModuleRequirements {
  sourceApp: SourceApp;
  contentVersion: string;
  cacheNamespacePrefix: string;
  managesServiceWorkerWhenEmbedded: false;
  assetBasePathDefault: string;
  packs: OfflinePackRequirement[];
}

// ---------------------------------------------------------------------------
// 10 & 15. Daily Recommendation Candidates & Host Bindings
// ---------------------------------------------------------------------------

export interface DailyRecommendationCandidate {
  id: string;
  sourceApp: SourceApp;
  destination: UnifiedDestination;
  priority: number; // Higher = more urgent
  kind: 'due-reviews' | 'leech-rescue' | 'lesson' | 'immersion' | 'fluency-practice';
  titleEn: string;
  titleKo: string;
  titleDe: string;
  subtitleEn: string;
  subtitleKo: string;
  subtitleDe: string;
  dueCount?: number;
  estimatedMinutes?: number;
  navigationRequest: NavigationRequest;
}

export type HostThemeMode = 'light' | 'sepia' | 'dark' | 'high-contrast' | 'system';

export interface HostThemeBinding {
  mode: HostThemeMode;
  jpTextScale?: number;
  cssVariables?: Record<string, string>;
}
