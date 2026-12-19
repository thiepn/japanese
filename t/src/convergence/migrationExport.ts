/**
 * Complete user-controlled migration export & frozen shared MigrationPackageEnvelope
 * adapter for THIEPN Japanese Foundations (Common Pre-Convergence Contract V1.0.1 Section 11).
 *
 * Guarantees:
 * - Preserves the existing standalone PortableBackupEnvelope v1.0.0 separately.
 * - Preserves CompleteMigrationExportV1 verbatim inside `MigrationPackageEnvelope.originalBundle`.
 * - Never fabricates due dates for unscheduled targets or historical `exerciseId` /
 *   `sessionId` / timestamps for legacy records that never contained them.
 * - Explicitly reports every exclusion in `exclusions: string[]` while retaining all
 *   raw records, recordings, custom decks, workspace items, and unknown fields verbatim.
 */

import { CURRICULUM_VERSION } from '../data/kanaInventory';
import type { AttemptEvidence, PersonalRecording, ReviewEvent } from '../domain/types';
import { FSRS_SCHEDULER_VERSION } from '../engine/fsrsEngine';
import {
  APP_IDENTITY,
  buildProgressSummaryContract,
  DB_NAME,
  DB_VERSION,
  LEARNER_SCHEMA_VERSION,
  type LearnerStateSnapshot,
} from '../services/storage';
import {
  FOUNDATIONS_SOURCE_APP,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type AttachmentInventoryEntry,
  type CompleteMigrationExportV1,
  type LearningEvidenceEvent,
  type MigrationExclusionRecord,
  type MigrationPackageEnvelope,
  type MigrationStorageSourceDescriptor,
  type SerializedRecordingAttachment,
} from './contracts';
import {
  FOUNDATIONS_EVIDENCE_POLICY_VERSION,
  getLocalTimezone,
  toQualifiedEvidenceEventFromAttempt,
  toQualifiedEvidenceEventFromReview,
} from './evidenceAdapter';
import {
  FOUNDATIONS_STORAGE_METADATA,
  type FoundationsRepository,
} from './repository';
import { partitionReviewTargetEnvelopes } from './schedulerAdapter';

export interface SessionStorageMigrationSnapshot {
  studyTimer: unknown | null;
  flashcardPrefs: unknown | null;
  customPracticePrefs?: unknown | null;
}

export interface BuildMigrationExportOptions {
  state: LearnerStateSnapshot;
  recordings?: PersonalRecording[];
  includeRecordingBlobs?: boolean;
  now?: Date;
  timezone?: string;
  sessionStorageSnapshot?: SessionStorageMigrationSnapshot;
}

function readSafeSessionJson(key: string): unknown | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function blobToBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function buildCompleteMigrationExport(
  options: BuildMigrationExportOptions
): Promise<CompleteMigrationExportV1> {
  const {
    state,
    recordings = [],
    includeRecordingBlobs = false,
    now = new Date(),
    timezone = getLocalTimezone(),
  } = options;

  const sessionState: SessionStorageMigrationSnapshot =
    options.sessionStorageSnapshot ?? {
      studyTimer: readSafeSessionJson('thiepn_study_timer_v1'),
      flashcardPrefs: readSafeSessionJson('thiepn_flashcard_prefs_v1'),
      customPracticePrefs: readSafeSessionJson('thiepn_custom_practice_prefs_v1'),
    };

  const attachmentInventory: AttachmentInventoryEntry[] = [];
  const serializedRecordings: SerializedRecordingAttachment[] = [];
  const exclusions: MigrationExclusionRecord[] = [];

  for (const rec of recordings) {
    const baseEntry: AttachmentInventoryEntry = {
      attachmentId: rec.recordingId,
      kind: 'voice-recording',
      label: rec.label,
      kanaText: rec.kanaText,
      mimeType: rec.mimeType,
      byteLength: rec.blob?.size ?? 0,
      durationMs: rec.durationMs,
      createdAt: rec.createdAt,
      includedInPayload: false,
    };

    if (includeRecordingBlobs && rec.blob) {
      try {
        const dataBase64 = await blobToBase64(rec.blob);
        const includedEntry: SerializedRecordingAttachment = {
          ...baseEntry,
          includedInPayload: true,
          encoding: 'base64',
          dataBase64,
        };
        attachmentInventory.push({ ...baseEntry, includedInPayload: true });
        serializedRecordings.push(includedEntry);
      } catch {
        attachmentInventory.push(baseEntry);
        exclusions.push({
          category: `recording:${rec.recordingId}`,
          reason: 'Audio recording binary could not be read from local storage during export.',
          recoverable: true,
        });
      }
    } else {
      attachmentInventory.push(baseEntry);
    }
  }

  if (recordings.length > 0 && !includeRecordingBlobs) {
    exclusions.push({
      category: 'voice-recording-blobs',
      reason:
        `Migration is intentionally incomplete for ${recordings.length} voice recording binary blob(s): metadata inventory is preserved, while audio binary payloads were omitted by user choice (enable "Include voice recordings" to export full base64 audio payloads).`,
      recoverable: true,
    });
  }

  const recordingsPayloadComplete =
    recordings.length === 0 || serializedRecordings.length === recordings.length;

  // Partition targets cleanly without fabricating due dates for unscheduled targets
  const { envelopes: reviewTargets, unscheduledTargets } = partitionReviewTargetEnvelopes(
    Object.values(state.targets),
    {
      desiredRetention: state.settings.desiredRetention,
      revision: state.revision,
    }
  );

  if (unscheduledTargets.length > 0) {
    exclusions.push({
      category: 'unscheduled-review-targets',
      reason: `${unscheduledTargets.length} target(s) lacked a valid instant dueAt and were retained verbatim in rawRecords/originalBundle without fabricating a shared due date (${unscheduledTargets.map((t) => t.targetId).join(', ')}).`,
      recoverable: true,
    });
  }

  // Convert ONLY qualified review events & non-scheduled attempts into shared LearningEvidenceEvents
  // without inventing historical exerciseId, sessionId, or timestamps.
  const qualifiedEvidence: LearningEvidenceEvent[] = [];
  let unqualifiedReviewCount = 0;
  let unqualifiedAttemptCount = 0;

  for (const ev of state.reviewEvents as ReviewEvent[]) {
    const res = toQualifiedEvidenceEventFromReview(ev, { timezone });
    if (res.ok) {
      qualifiedEvidence.push(res.event);
    } else {
      unqualifiedReviewCount += 1;
    }
  }

  for (const att of state.attempts as AttemptEvidence[]) {
    if (att.scheduledReviewApplied) continue;
    const res = toQualifiedEvidenceEventFromAttempt(att, { timezone });
    if (res.ok) {
      qualifiedEvidence.push(res.event);
    } else {
      unqualifiedAttemptCount += 1;
    }
  }

  if (unqualifiedReviewCount > 0) {
    exclusions.push({
      category: 'historical-review-events-unqualified',
      reason: `${unqualifiedReviewCount} historical ReviewEvent record(s) lacked explicit exerciseId, sessionId, or valid timestamp; retained verbatim in rawRecords/originalBundle without fabricating metadata.`,
      recoverable: true,
    });
  }

  if (unqualifiedAttemptCount > 0) {
    exclusions.push({
      category: 'historical-attempts-unqualified',
      reason: `${unqualifiedAttemptCount} historical AttemptEvidence record(s) lacked explicit exerciseId, sessionId, or valid timestamp; retained verbatim in rawRecords/originalBundle without fabricating metadata.`,
      recoverable: true,
    });
  }

  exclusions.push(
    {
      category: 'service-worker-and-http-caches',
      reason: 'Ephemeral offline asset caches are rebuilt automatically and contain no learner data.',
      recoverable: true,
    },
    {
      category: 'companion-app-databases',
      reason: 'Kotoba and Bunshō maintain separate application storages outside Foundations.',
      recoverable: true,
    }
  );

  const evidenceEvents = qualifiedEvidence.sort((a, b) =>
    b.occurredAt.localeCompare(a.occurredAt)
  );

  const storageSources: MigrationStorageSourceDescriptor[] = [
    {
      kind: 'indexeddb',
      name: DB_NAME,
      version: DB_VERSION,
      storesOrKeys: FOUNDATIONS_STORAGE_METADATA.objectStores,
      exported: true,
      notes: recordingsPayloadComplete
        ? 'All 15 learner record stores exported in rawRecords; all voice recordings (if any) included in attachments.recordings.'
        : `All 15 learner record stores exported in rawRecords; voice recording binary payloads were intentionally omitted (${serializedRecordings.length}/${recordings.length} embedded) and listed in exclusions.`,
    },
    {
      kind: 'sessionStorage',
      name: 'window.sessionStorage',
      storesOrKeys: FOUNDATIONS_STORAGE_METADATA.sessionStorageKeys,
      exported: true,
      notes: 'Current tab study timer and flashcard preference state when accessible.',
    },
    {
      kind: 'broadcastChannel',
      name: FOUNDATIONS_STORAGE_METADATA.broadcastChannelName,
      storesOrKeys: [],
      exported: false,
      notes: 'Transient cross-tab invalidation channel (no persistent records).',
    },
  ];

  const recordCounts: Record<string, number> = {
    meta: 1,
    settings: 1,
    lessons: Object.keys(state.lessons).length,
    targets: Object.keys(state.targets).length,
    reviewTargetEnvelopes: reviewTargets.length,
    unscheduledTargets: unscheduledTargets.length,
    reviewEvents: state.reviewEvents.length,
    attempts: state.attempts.length,
    evidenceEvents: evidenceEvents.length,
    unqualifiedHistoricalReviews: unqualifiedReviewCount,
    unqualifiedHistoricalAttempts: unqualifiedAttemptCount,
    confusions: Object.keys(state.confusions).length,
    sessions: state.sessions.length,
    activeCheckpoint: state.activeCheckpoint ? 1 : 0,
    assessments: state.assessments.length,
    games: state.games.length,
    bookmarks: state.bookmarks.length,
    notes: Object.keys(state.notes).length,
    dailyRoutineDays: Object.keys(state.dailyRoutineByDate ?? {}).length,
    hubRecentLookups: state.hubWorkspace?.recentLookups?.length ?? 0,
    hubCaptureItems: state.hubWorkspace?.captureItems?.length ?? 0,
    flashcardDecks: state.hubWorkspace?.flashcardDecks?.length ?? 0,
    recordingsInventory: attachmentInventory.length,
    recordingsEmbedded: serializedRecordings.length,
  };

  return {
    manifest: {
      unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
      premergeProfileVersion: PREMERGE_PROFILE_VERSION,
      sourceApp: FOUNDATIONS_SOURCE_APP,
      legacyAppId: APP_IDENTITY,
      sourceSchemaVersion: LEARNER_SCHEMA_VERSION,
      indexedDbVersion: DB_VERSION,
      contentVersion: CURRICULUM_VERSION,
      schedulerVersion: FSRS_SCHEDULER_VERSION,
      evidencePolicyVersion: FOUNDATIONS_EVIDENCE_POLICY_VERSION,
      exportedAt: now.toISOString(),
      timezone,
      recordCounts,
      storageSources,
      attachmentInventory,
      recordingsPayloadComplete,
      exclusions,
    },
    rawRecords: {
      meta: {
        schemaVersion: LEARNER_SCHEMA_VERSION,
        revision: state.revision,
        storageMode: state.storageStatus,
      },
      revision: state.revision,
      settings: state.settings,
      lessons: state.lessons,
      targets: state.targets,
      reviewEvents: state.reviewEvents,
      attempts: state.attempts,
      confusions: state.confusions,
      sessions: state.sessions,
      activeCheckpoint: state.activeCheckpoint,
      assessments: state.assessments,
      games: state.games,
      bookmarks: state.bookmarks,
      notes: state.notes,
      dailyRoutineByDate: state.dailyRoutineByDate ?? {},
      hubWorkspace: state.hubWorkspace,
      sessionState,
    },
    interoperableEnvelopes: {
      reviewTargets,
      evidenceEvents,
      progressSummary: buildProgressSummaryContract(state, now),
    },
    attachments: {
      recordings: serializedRecordings,
    },
  };
}

/**
 * Wraps the complete Foundations migration bundle (`CompleteMigrationExportV1`)
 * into the exact frozen shared `MigrationPackageEnvelope` (Contract v2.0.0,
 * profile v1.0.1) while retaining the complete original bundle verbatim inside
 * `originalBundle`.
 */
export function wrapMigrationBundleToSharedEnvelope(
  bundle: CompleteMigrationExportV1
): MigrationPackageEnvelope {
  return {
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    sourceApp: FOUNDATIONS_SOURCE_APP,
    sourceSchemaVersion: bundle.manifest.sourceSchemaVersion,
    contentVersion: bundle.manifest.contentVersion,
    exportedAt: bundle.manifest.exportedAt,
    recordCounts: { ...bundle.manifest.recordCounts },
    exclusions: bundle.manifest.exclusions.map(
      (ex) => `${ex.category}: ${ex.reason}`
    ),
    reviewTargets: [...bundle.interoperableEnvelopes.reviewTargets],
    evidenceEvents: [...bundle.interoperableEnvelopes.evidenceEvents],
    originalBundle: bundle,
  };
}

/**
 * Loads BOTH the learner state snapshot AND separately persisted voice recordings
 * directly from the repository so migration export never assumes recordings live
 * inside the ordinary learner snapshot.
 */
export async function exportCompleteMigrationFromRepository(
  repository: FoundationsRepository,
  options?: {
    includeRecordingBlobs?: boolean;
    now?: Date;
    timezone?: string;
    sessionStorageSnapshot?: SessionStorageMigrationSnapshot;
  }
): Promise<CompleteMigrationExportV1> {
  const [state, recordings] = await Promise.all([
    repository.loadState(),
    repository.loadRecordings(),
  ]);
  return buildCompleteMigrationExport({
    state,
    recordings,
    includeRecordingBlobs: options?.includeRecordingBlobs,
    now: options?.now,
    timezone: options?.timezone,
    sessionStorageSnapshot: options?.sessionStorageSnapshot,
  });
}

/**
 * Authoritative P05 shared MigrationPackageEnvelope exporter for the future
 * Unified THIEPN Japanese Codex migration runner.
 */
export async function exportSharedMigrationPackageEnvelope(
  repository: FoundationsRepository,
  options?: {
    includeRecordingBlobs?: boolean;
    now?: Date;
    timezone?: string;
    sessionStorageSnapshot?: SessionStorageMigrationSnapshot;
  }
): Promise<MigrationPackageEnvelope> {
  const bundle = await exportCompleteMigrationFromRepository(repository, options);
  return wrapMigrationBundleToSharedEnvelope(bundle);
}

export function validateCompleteMigrationExport(
  candidate: unknown
): { ok: true; exportPackage: CompleteMigrationExportV1 } | { ok: false; error: string } {
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
    return { ok: false, error: 'Migration export must be a JSON object.' };
  }
  const obj = candidate as Partial<CompleteMigrationExportV1>;
  const m = obj.manifest;
  if (!m || typeof m !== 'object') {
    return { ok: false, error: 'Migration export is missing its manifest.' };
  }
  if (m.unifiedContractVersion !== UNIFIED_CONTRACT_VERSION) {
    return {
      ok: false,
      error: `Unsupported unifiedContractVersion "${String(m.unifiedContractVersion)}".`,
    };
  }
  if (m.premergeProfileVersion !== PREMERGE_PROFILE_VERSION) {
    return {
      ok: false,
      error: `Unsupported premergeProfileVersion "${String(m.premergeProfileVersion)}".`,
    };
  }
  if (m.sourceApp !== FOUNDATIONS_SOURCE_APP) {
    return {
      ok: false,
      error: `Expected sourceApp "${FOUNDATIONS_SOURCE_APP}", received "${String(m.sourceApp)}".`,
    };
  }
  if (!obj.rawRecords || !obj.interoperableEnvelopes || !obj.attachments) {
    return { ok: false, error: 'Migration export is missing required data sections.' };
  }
  return { ok: true, exportPackage: obj as CompleteMigrationExportV1 };
}

export function validateMigrationPackageEnvelope(
  candidate: unknown
): { ok: true; envelope: MigrationPackageEnvelope } | { ok: false; error: string } {
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
    return { ok: false, error: 'MigrationPackageEnvelope must be a JSON object.' };
  }
  const obj = candidate as Partial<MigrationPackageEnvelope>;
  if (obj.unifiedContractVersion !== UNIFIED_CONTRACT_VERSION) {
    return {
      ok: false,
      error: `Unsupported unifiedContractVersion "${String(obj.unifiedContractVersion)}".`,
    };
  }
  if (obj.premergeProfileVersion !== PREMERGE_PROFILE_VERSION) {
    return {
      ok: false,
      error: `Unsupported premergeProfileVersion "${String(obj.premergeProfileVersion)}".`,
    };
  }
  if (obj.sourceApp !== FOUNDATIONS_SOURCE_APP) {
    return {
      ok: false,
      error: `Expected sourceApp "${FOUNDATIONS_SOURCE_APP}", received "${String(obj.sourceApp)}".`,
    };
  }
  if (
    typeof obj.sourceSchemaVersion !== 'number' ||
    typeof obj.contentVersion !== 'string' ||
    typeof obj.exportedAt !== 'string' ||
    !obj.recordCounts ||
    !Array.isArray(obj.exclusions) ||
    !Array.isArray(obj.reviewTargets) ||
    !Array.isArray(obj.evidenceEvents) ||
    obj.originalBundle === undefined
  ) {
    return { ok: false, error: 'MigrationPackageEnvelope is missing required fields.' };
  }
  return { ok: true, envelope: obj as MigrationPackageEnvelope };
}
