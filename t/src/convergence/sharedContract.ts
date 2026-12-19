export const UNIFIED_CONTRACT_VERSION = "2.0.0" as const;
export const PREMERGE_PROFILE_VERSION = "1.0.1" as const;

export type SourceApp =
  | "foundations"
  | "kotoba"
  | "bunsho";

export type Domain =
  | "foundations"
  | "lexical"
  | "grammar"
  | "sentence"
  | "immersion"
  | "assessment";

export type EntityKind =
  | "kana"
  | "lexeme"
  | "kanji"
  | "grammar-target"
  | "sentence"
  | "reading"
  | "expression"
  | "collocation"
  | "personal-item"
  | "assessment-item";

export interface EntityRef {
  domain: Domain;
  kind: EntityKind;
  id: string;
}

export interface LexicalSenseRef {
  lexemeId: string;
  senseIndex: number;
  contentVersion: string;
  senseKind: "curated" | "reference-aggregate";
}

export type LookupResult<T> =
  | { status: "found"; value: T }
  | { status: "not-found" }
  | { status: "unavailable"; requiredPack?: string }
  | { status: "ambiguous"; candidates: T[] }
  | { status: "restricted" };

export type UiLanguage = "en" | "ko" | "de";

export interface LexicalLookupRequest {
  surface: string;
  reading?: string;
  contextJa?: string;
  sourceRef?: EntityRef;
  preferredLanguage?: UiLanguage;
  limit?: number;
}

export interface LexicalCandidate {
  lexemeId: string;
  senseRef?: LexicalSenseRef;
  writtenForm: string;
  reading: string;
  resolution: "confirmed" | "candidate" | "ambiguous";
  gloss?: string;
  glossLanguage?: UiLanguage;
  partOfSpeech?: string;
}

export interface LexicalLookupPort {
  lookupSurface(
    request: LexicalLookupRequest
  ): Promise<LookupResult<LexicalCandidate[]>>;
}

export type SchedulerKind =
  | "fsrs6-foundations"
  | "fsrs6-kotoba"
  | "fsrs6-unified"
  | "fsrs45-bunsho"
  | "sm2-bunsho";

export type DueDescriptor =
  | { precision: "instant"; dueAt: string }
  | { precision: "local-date"; dueDate: string };

export type ReviewRating =
  | "again"
  | "hard"
  | "good"
  | "easy";

export interface ReviewTargetEnvelope {
  sourceApp: SourceApp;
  sourceTargetId: string;
  entity: EntityRef;
  ability: string;
  senseRef?: LexicalSenseRef;
  schedulerKind: SchedulerKind;
  schedulerConfigId: string;
  due: DueDescriptor;
  rawState: unknown;
  revision?: number;
  suspended: boolean;
}

export type EvidenceClass =
  | "exposure"
  | "assisted-practice"
  | "recognition"
  | "independent-recall"
  | "independent-production"
  | "listening"
  | "handwriting"
  | "contextual-transfer"
  | "self-assessment"
  | "inference"
  | "assessment"
  | "non-learning";

export interface LearningEvidenceEvent {
  eventId: string;
  sourceApp: SourceApp;
  sourceModule: string;
  sessionId: string;
  exerciseId: string;
  occurredAt: string;
  localDate: string;
  timezone: string;
  entity: EntityRef;
  sourceTargetId?: string;
  senseRef?: LexicalSenseRef;
  ability: string;
  evidenceClass: EvidenceClass;
  evaluationMethod: string;
  outcome: string;
  assistance: {
    assisted: boolean;
    reasons: string[];
  };
  contentVersion: string;
  policyVersion: string;
  responseTimeMs?: number;
  rating?: ReviewRating;
  eligibleForScheduling?: boolean;
  appliedToSchedule?: boolean;
  metadata?: Record<string, unknown>;
}

export type UnifiedDestination =
  | "today"
  | "learn"
  | "practice"
  | "review"
  | "library";

export type NavigationRequest =
  | {
      type: "open-entity";
      entity: EntityRef;
      senseRef?: LexicalSenseRef;
      origin?: string;
    }
  | {
      type: "open-lesson";
      sourceApp: SourceApp;
      lessonId: string;
      origin?: string;
    }
  | {
      type: "open-practice";
      sourceApp: SourceApp;
      mode?: string;
      entityIds?: string[];
      origin?: string;
    }
  | {
      type: "open-review";
      sourceApp?: SourceApp;
      targetIds?: string[];
      origin?: string;
    }
  | {
      type: "open-dictionary";
      query: string;
      reading?: string;
      contextJa?: string;
      sourceRef?: EntityRef;
      origin?: string;
    }
  | {
      type: "return-origin";
      origin?: string;
    };

export interface NavigationResult {
  handled: boolean;
  strategy: "host" | "standalone" | "unhandled";
  reason?: string;
}

export interface NavigationPort {
  dispatch(
    request: NavigationRequest
  ): NavigationResult | Promise<NavigationResult>;
}

export interface LocalizationProfile {
  uiLanguage: UiLanguage;
  explanationLanguage: UiLanguage;
  answerLanguage: UiLanguage | "ja" | "romaji";
  comparisonLanguage: UiLanguage | null;
  translationHidden: boolean;
}

export interface LocalizationPort {
  getProfile(): LocalizationProfile;
  subscribe?(
    listener: (profile: LocalizationProfile) => void
  ): () => void;
}

export interface MigrationPackageEnvelope {
  unifiedContractVersion: "2.0.0";
  premergeProfileVersion: "1.0.1";
  sourceApp: SourceApp;
  sourceSchemaVersion: number;
  contentVersion: string;
  exportedAt: string;
  recordCounts: Record<string, number>;
  exclusions: string[];
  reviewTargets: ReviewTargetEnvelope[];
  evidenceEvents: LearningEvidenceEvent[];
  originalBundle: unknown;
}
