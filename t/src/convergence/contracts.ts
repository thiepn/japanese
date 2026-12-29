/**
 * THIEPN JAPANESE FOUNDATIONS — PRE-CONVERGENCE CONTRACT & EXTENSIONS (V1.0.1)
 *
 * Re-exports the frozen external shared contract from `./sharedContract.ts`
 * verbatim and defines Foundations-specific internal extensions separately.
 *
 * Zero React, DOM, browser, or service-worker dependencies.
 */

export * from "./sharedContract";

import type {
  Domain,
  EntityKind,
  EntityRef,
  LearningEvidenceEvent,
  LexicalCandidate,
  LexicalLookupRequest,
  NavigationRequest,
  NavigationResult,
  PREMERGE_PROFILE_VERSION,
  ReviewTargetEnvelope,
  SourceApp,
  UiLanguage,
  UNIFIED_CONTRACT_VERSION,
  UnifiedDestination,
} from "./sharedContract";

// ---------------------------------------------------------------------------
// Foundations legacy identity mappings
// ---------------------------------------------------------------------------

export const FOUNDATIONS_SOURCE_APP: SourceApp = "foundations";
export const FOUNDATIONS_LEGACY_APP_ID = "thiepn-japanese" as const;

export interface LegacyIdentityMapping {
  sourceApp: SourceApp;
  legacyAppId: string;
  legacyCompanionKeys: readonly string[];
  legacyDatabaseNames: readonly string[];
  legacyStorageKeys: readonly string[];
  legacyBroadcastChannels: readonly string[];
}

export const FOUNDATIONS_LEGACY_IDENTITY: LegacyIdentityMapping = {
  sourceApp: "foundations",
  legacyAppId: FOUNDATIONS_LEGACY_APP_ID,
  legacyCompanionKeys: ["kana", "foundations", "thiepn-japanese"],
  legacyDatabaseNames: ["thiepn_japanese_db_v1"],
  legacyStorageKeys: ["thiepn_study_timer_v1", "thiepn_flashcard_prefs_v1"],
  legacyBroadcastChannels: ["thiepn-japanese-tab-sync-v1"],
} as const;

export const LEGACY_APP_IDENTITY_MAP: Readonly<Record<string, SourceApp>> = {
  "thiepn-japanese": "foundations",
  foundations: "foundations",
  kana: "foundations",
  kotoba: "kotoba",
  "thiepn-kotoba": "kotoba",
  bunsho: "bunsho",
  bunshou: "bunsho",
  "thiepn-bunsho": "bunsho",
  "thiepn-bunshou": "bunsho",
};

export function resolveSourceAppFromLegacyId(id: string): SourceApp | null {
  const normalized = id.trim().toLowerCase();
  return LEGACY_APP_IDENTITY_MAP[normalized] ?? null;
}

// ---------------------------------------------------------------------------
// Educational ownership declarations
// ---------------------------------------------------------------------------

export type OwnershipRole =
  | "authoritative"
  | "pedagogical-projection"
  | "external-reference";

export interface EducationalOwnershipRecord {
  artifactKey: string;
  ownerApp: SourceApp;
  currentRoleInFoundations: OwnershipRole;
  domain: Domain;
  entityKind: EntityKind;
  notes: string;
}

// ---------------------------------------------------------------------------
// EntityRef helper utilities
// ---------------------------------------------------------------------------

/**
 * Stable composite key that preserves domain + kind + id so distinct entity
 * types with overlapping raw IDs are never equated.
 */
export function serializeEntityRef(ref: EntityRef): string {
  return `${ref.domain}::${ref.kind}::${ref.id}`;
}

export function areEntityRefsEqual(a: EntityRef, b: EntityRef): boolean {
  return a.domain === b.domain && a.kind === b.kind && a.id === b.id;
}

export function makeKanaEntityRef(kanaId: string): EntityRef {
  return {
    domain: "foundations",
    kind: "kana",
    id: kanaId,
  };
}

// ---------------------------------------------------------------------------
// Foundations-specific evidence sink & facet metadata
// ---------------------------------------------------------------------------

export interface EvidenceSinkPort {
  emit(event: LearningEvidenceEvent): void | Promise<void>;
}

export type FoundationsEvidenceFacet =
  | "visual_recognition"
  | "character_to_sound_recall"
  | "sound_to_script_retrieval"
  | "audio_discrimination"
  | "handwriting_freehand"
  | "handwriting_guided_trace"
  | "guided_practice"
  | "font_recognition"
  | "reading_practice"
  | "exposure"
  | "assessment"
  | "non_learning";

// ---------------------------------------------------------------------------
// Foundations-specific navigation extensions & route registry
// ---------------------------------------------------------------------------

/** Backwards-compatible alias for UnifiedDestination */
export type UnifiedLogicalDestination = UnifiedDestination;

/**
 * Richer Foundations-internal navigation request supporting standalone
 * companion deep-link sections and richer origin metadata before adaptation
 * to the frozen shared NavigationRequest.
 */
export interface FoundationsOriginContext {
  token: string;
  route: string;
  academyTab?: string;
  progressTab?: string;
  lessonId?: string;
  exerciseId?: string;
  entityRef?: EntityRef;
}

export type FoundationsNavigationRequest =
  | NavigationRequest
  | {
      type: "open-practice";
      sourceApp: SourceApp;
      mode?: string;
      section?: string;
      entityIds?: string[];
      origin?: string;
      originContext?: FoundationsOriginContext;
    }
  | {
      type: "open-dictionary";
      query: string;
      reading?: string;
      contextJa?: string;
      sourceRef?: EntityRef;
      targetApp?: "kotoba" | "bunsho";
      origin?: string;
      originContext?: FoundationsOriginContext;
    };

/**
 * Foundations-internal dispatch result extending the frozen NavigationResult
 * with optional resolved external URL for standalone link previews.
 */
export interface NavigationDispatchResult extends NavigationResult {
  resolvedUrl?: string;
}

export interface RouteRegistryEntry {
  id: string;
  standaloneHash: string;
  aliases: readonly string[];
  logicalDestination: UnifiedDestination;
  sourceApp: SourceApp;
  moduleViewId: string;
  supportsEmbeddedMount: boolean;
  description: string;
}

// ---------------------------------------------------------------------------
// Foundations-specific localization resolution & audio/recorder ports
// ---------------------------------------------------------------------------

export interface LocalizedResolution {
  text: string;
  requestedLanguage: UiLanguage;
  resolvedLanguage: UiLanguage;
  isFallback: boolean;
}

export interface AudioSpeakRequest {
  text: string;
  lang?: "ja-JP";
  rate?: number;
  volume?: number;
  preferredVoiceUri?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
  onCancel?: () => void;
}

export interface AudioCapabilitySnapshot {
  supported: boolean;
  hasJapaneseVoice: boolean;
  japaneseVoices: { voiceURI: string; name: string; lang: string; localService: boolean }[];
  sourceLabel: "independent_audio" | "device_tts" | "host_audio" | "unavailable";
}

export interface AudioPort {
  inspectCapabilities(): AudioCapabilitySnapshot;
  speak(request: AudioSpeakRequest): boolean;
  stop(): void;
  playEffect?(effect: "tap" | "hit" | "combo" | "miss" | "victory", volume?: number): void;
  subscribeCapabilitiesChanged?(listener: () => void): () => void;
}

export interface RecorderSessionHandle {
  stop(): Promise<{ blob: Blob; mimeType: string; durationMs: number } | null>;
  cancel(): void;
}

export interface RecorderPort {
  isSupported(): boolean;
  startRecording(): Promise<
    { ok: true; session: RecorderSessionHandle } | { ok: false; reason: string }
  >;
}

// ---------------------------------------------------------------------------
// Foundations lexical occurrence inventory & offline manifest types
// ---------------------------------------------------------------------------

export type LexicalResolutionStatus =
  | "unresolved"
  | "confirmed"
  | "candidate"
  | "ambiguous"
  | "not-found"
  | "unavailable"
  | "restricted";

/**
 * Explicit 6-way lexical resolution certainty taxonomy (Foundations P05 Section 3).
 * Prevents inferring confirmed contextual mappings merely from a single matching
 * written form or reading, a missing senseRef, or a reference-aggregate sense.
 */
export type LexicalResolutionCertainty =
  | "unique-form-candidate"
  | "confirmed-lexical-identity"
  | "confirmed-contextual-sense"
  | "ambiguous-candidate"
  | "unavailable-content"
  | "unresolved-occurrence";

export type LexicalOccurrenceGranularity =
  | "single-item"
  | "multi-occurrence-passage";

export interface LexicalOccurrenceRecord {
  corpusItemId: string;
  entityRef: EntityRef;
  category: string;
  scriptFocus: "hiragana" | "katakana" | "mixed";
  occurrenceGranularity: LexicalOccurrenceGranularity;
  mayRequireMultipleOccurrences: boolean;
  writtenForm: string;
  kanaReading: string;
  romaji: string;
  englishMeaning: string;
  koreanMeaning?: string;
  germanMeaning?: string;
  exampleContext: {
    kana: string;
    conventional?: string;
    theme?: string;
    noteEn?: string;
    originNoteEn?: string;
    difficulty: 1 | 2 | 3;
    moraCount: number;
    targetKanaIds: string[];
  };
  lookupRequest: LexicalLookupRequest;
  resolutionStatus: LexicalResolutionStatus;
  resolutionCertainty: LexicalResolutionCertainty;
  resolvedCandidates: LexicalCandidate[];
  /** Preserves nested candidate groups explicitly when LookupResult.status === "ambiguous" */
  ambiguousCandidateGroups?: LexicalCandidate[][];
  requiredPack?: string;
}

export interface LexicalOccurrenceExportV1 {
  unifiedContractVersion: typeof UNIFIED_CONTRACT_VERSION;
  premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;
  sourceApp: SourceApp;
  contentVersion: string;
  canonicalLexicalAuthority: "kotoba";
  crosswalkCompleted: false;
  totalCorpusItems: number;
  eligibleRecordCount: number;
  uniqueSurfaceReadingPairs: number;
  categoryCounts: Record<string, number>;
  resolutionCounts: Record<LexicalResolutionStatus, number>;
  certaintyCounts: Record<LexicalResolutionCertainty, number>;
  records: LexicalOccurrenceRecord[];
}

export interface OfflinePackRequirement {
  packId: string;
  ownerApp: SourceApp;
  category: "curriculum" | "strokes" | "corpus" | "fonts" | "audio" | "icons";
  requiredForCoreOffline: boolean;
  bundledInModule: boolean;
  estimatedBytes?: number;
  license: string;
  notes: string;
}

export interface OfflineRequirementsManifest {
  sourceApp: SourceApp;
  contentVersion: string;
  serviceWorkerIsolatedFromPortableExports: true;
  packs: readonly OfflinePackRequirement[];
}

// ---------------------------------------------------------------------------
// Foundations application-specific complete migration bundle
// (wrapped verbatim inside shared MigrationPackageEnvelope.originalBundle)
// ---------------------------------------------------------------------------

export interface AttachmentInventoryEntry {
  attachmentId: string;
  kind: "voice-recording";
  label: string;
  kanaText: string;
  mimeType: string;
  byteLength: number;
  durationMs: number;
  createdAt: string;
  includedInPayload: boolean;
}

export interface SerializedRecordingAttachment extends AttachmentInventoryEntry {
  includedInPayload: true;
  encoding: "base64";
  dataBase64: string;
}

export interface MigrationExclusionRecord {
  category: string;
  reason: string;
  recoverable: boolean;
}

export interface MigrationStorageSourceDescriptor {
  kind: "indexeddb" | "sessionStorage" | "broadcastChannel";
  name: string;
  version?: number;
  storesOrKeys: readonly string[];
  exported: boolean;
  notes?: string;
}

export interface MigrationExportManifest {
  unifiedContractVersion: typeof UNIFIED_CONTRACT_VERSION;
  premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;
  sourceApp: SourceApp;
  legacyAppId: string;
  sourceSchemaVersion: number;
  indexedDbVersion: number;
  contentVersion: string;
  schedulerVersion: string;
  evidencePolicyVersion: string;
  exportedAt: string;
  timezone: string;
  recordCounts: Record<string, number>;
  storageSources: readonly MigrationStorageSourceDescriptor[];
  attachmentInventory: readonly AttachmentInventoryEntry[];
  recordingsPayloadComplete?: boolean;
  exclusions: readonly MigrationExclusionRecord[];
}

export interface CompleteMigrationExportV1 {
  manifest: MigrationExportManifest;
  rawRecords: {
    meta: {
      schemaVersion: number;
      revision: number;
      storageMode: string;
    };
    revision: number;
    settings: unknown;
    lessons: Record<string, unknown>;
    targets: Record<string, unknown>;
    reviewEvents: unknown[];
    attempts: unknown[];
    confusions: Record<string, unknown>;
    sessions: unknown[];
    activeCheckpoint: unknown | null;
    assessments: unknown[];
    games: unknown[];
    bookmarks: string[];
    notes: Record<string, string>;
    dailyRoutineByDate: Record<string, unknown>;
    hubWorkspace: unknown;
    sessionState: {
      studyTimer: unknown | null;
      flashcardPrefs: unknown | null;
      customPracticePrefs?: unknown | null;
    };
  };
  interoperableEnvelopes: {
    reviewTargets: ReviewTargetEnvelope[];
    evidenceEvents: LearningEvidenceEvent[];
    progressSummary: unknown;
  };
  attachments: {
    recordings: SerializedRecordingAttachment[];
  };
}
