/**
 * Bunshō Complete Legacy-State & Pre-Convergence Migration Export (§12, §13)
 *
 * Produces a lossless, self-describing, user-controlled migration bundle containing:
 * - All accessible Bunshō learner collections (settings, sentence/grammar records,
 *   favorites, daily logs, completed grammar/dialogues, saved grammar/readings,
 *   reading assessments, mined sentences, personal texts, mistakes, assessment attempts,
 *   exposed assessment IDs, committed review event IDs, conjugation stats, reading fluency,
 *   practice history, personal notes, session checkpoints, reading-writing drafts, dialogue history)
 * - Standardized `ReviewTargetEnvelope[]`
 * - Verbatim `rawState` + original un-normalized `originalRawPersistedPayload` (preserving
 *   any unknown historical fields without silently normalizing them away!)
 * - Verbatim `rollbackSnapshot` when present under `bunsho_app_state_rollback_v1`
 * - Explicit `recordDiagnostics` reporting unknown historical fields or invalid/unsupported records
 */

import type { PersistedAppState } from '../types/curriculum';
import { ROLLBACK_KEY, STORAGE_KEY, validateAndNormalizeStateObject } from '../utils/storage';
import {
  BUNSHO_CONTENT_VERSION,
  BUNSHO_STANDALONE_VERSION,
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type CompleteMigrationExportBundle,
  type MigrationExportManifest,
  type StorageSourceDescriptor,
} from './contract';
import type { AsyncBunshoLearnerRepository } from './repository';
import { readReviewTargets } from './schedulerAdapter';

const KNOWN_PERSISTED_TOP_LEVEL_KEYS = new Set<string>([
  'version',
  'settings',
  'records',
  'favorites',
  'dailyLogs',
  'completedDialogues',
  'lastOmikujiDate',
  'lastOmikujiId',
  'grammarRecords',
  'savedGrammarIds',
  'completedGrammarIds',
  'readingAssessments',
  'savedReadingIds',
  'minedSentences',
  'personalTexts',
  'mistakes',
  'assessmentAttempts',
  'exposedAssessmentItemIds',
  'committedReviewEventIds',
  'conjugationStats',
  'readingFluencyLogs',
  'practiceHistory',
  'grammarTargetProgress',
  'listeningProgress',
  'completedInteractiveDialogues',
  'personalNotes',
  'sessionCheckpoints',
  'readingWritingDrafts',
  'dialogueHistory',
]);

export interface MigrationRecordDiagnostic {
  path: string;
  kind: 'unknown-historical-field' | 'invalid-record' | 'unsupported-value';
  message: string;
}

export interface ExtendedMigrationExportBundle
  extends CompleteMigrationExportBundle<PersistedAppState> {
  /** Un-normalized raw JSON payload read directly from storage (preserves unknown historical fields) */
  originalRawPersistedPayload: unknown | null;
  /** Rollback snapshot preserved from `bunsho_app_state_rollback_v1` when present */
  rollbackSnapshot: unknown | null;
  /** Explicit diagnostics of any unknown historical fields or invalid/unsupported records */
  recordDiagnostics: MigrationRecordDiagnostic[];
}

export interface MigrationExportOptions {
  exportedAt?: string;
  storageSources?: StorageSourceDescriptor[];
  originalRawPersistedPayload?: unknown | null;
  rollbackSnapshot?: unknown | null;
}

/**
 * Inspects an arbitrary raw persisted object and reports unknown historical fields or
 * invalid/unsupported records explicitly without mutating or deleting them.
 */
export function auditRawPersistedPayload(raw: unknown): MigrationRecordDiagnostic[] {
  const diagnostics: MigrationRecordDiagnostic[] = [];
  if (raw === null || raw === undefined) return diagnostics;

  if (typeof raw !== 'object' || Array.isArray(raw)) {
    diagnostics.push({
      path: '$',
      kind: 'invalid-record',
      message: 'Raw persisted payload is not a JSON object.',
    });
    return diagnostics;
  }

  const obj = raw as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    if (!KNOWN_PERSISTED_TOP_LEVEL_KEYS.has(key)) {
      diagnostics.push({
        path: `$.${key}`,
        kind: 'unknown-historical-field',
        message: `Preserved unknown historical top-level field "${key}" verbatim in originalRawPersistedPayload.`,
      });
    }
  }

  if (obj.records && typeof obj.records === 'object' && !Array.isArray(obj.records)) {
    for (const [id, rec] of Object.entries(obj.records as Record<string, unknown>)) {
      if (
        !rec ||
        typeof rec !== 'object' ||
        typeof (rec as { dueDate?: unknown }).dueDate !== 'string'
      ) {
        diagnostics.push({
          path: `$.records.${id}`,
          kind: 'invalid-record',
          message: `Sentence review record "${id}" is missing a valid local-date dueDate string.`,
        });
      }
    }
  }

  if (obj.grammarRecords && typeof obj.grammarRecords === 'object' && !Array.isArray(obj.grammarRecords)) {
    for (const [id, rec] of Object.entries(obj.grammarRecords as Record<string, unknown>)) {
      if (
        !rec ||
        typeof rec !== 'object' ||
        typeof (rec as { dueDate?: unknown }).dueDate !== 'string'
      ) {
        diagnostics.push({
          path: `$.grammarRecords.${id}`,
          kind: 'invalid-record',
          message: `Grammar review record "${id}" is missing a valid local-date dueDate string.`,
        });
      }
    }
  }

  if (obj.version !== undefined && (typeof obj.version !== 'number' || obj.version > 3)) {
    diagnostics.push({
      path: '$.version',
      kind: 'unsupported-value',
      message: `Unexpected persisted schema version "${String(obj.version)}" (current Bunshō schema is v3).`,
    });
  }

  return diagnostics;
}

function tryReadLocalStorageRaw(key: string): unknown | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const text = window.localStorage.getItem(key);
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

export function buildCompleteMigrationExport(
  state: PersistedAppState,
  options?: MigrationExportOptions
): ExtendedMigrationExportBundle {
  const exportedAt = options?.exportedAt || new Date().toISOString();
  const reviewTargets = readReviewTargets(state);

  const originalRawPersistedPayload =
    options?.originalRawPersistedPayload !== undefined
      ? structuredClone(options.originalRawPersistedPayload)
      : tryReadLocalStorageRaw(STORAGE_KEY);
  const rollbackSnapshot =
    options?.rollbackSnapshot !== undefined
      ? structuredClone(options.rollbackSnapshot)
      : tryReadLocalStorageRaw(ROLLBACK_KEY);

  const recordDiagnostics = auditRawPersistedPayload(
    originalRawPersistedPayload ?? state
  );

  const sentenceRecords = state.records || {};
  const grammarRecords = state.grammarRecords || {};
  const minedSentences = state.minedSentences || [];
  const activeMinedSrsTargets = minedSentences.filter((m) => Boolean(m.reviewActive)).length;
  const favorites = state.favorites || [];
  const dailyLogs = state.dailyLogs || {};
  const readingAssessments = state.readingAssessments || {};
  const readingFluencyLogs = state.readingFluencyLogs || [];
  const readingWritingDrafts = state.readingWritingDrafts || {};
  const practiceHistory = state.practiceHistory || [];
  const dialogueHistory = state.dialogueHistory || [];
  const completedDialogues = state.completedDialogues || [];
  const completedInteractiveDialogues = state.completedInteractiveDialogues || [];
  const completedGrammarIds = state.completedGrammarIds || [];
  const savedGrammarIds = state.savedGrammarIds || [];
  const savedReadingIds = state.savedReadingIds || [];
  const assessmentAttempts = state.assessmentAttempts || [];
  const exposedAssessmentItemIds = state.exposedAssessmentItemIds || [];
  const mistakes = state.mistakes || [];
  const personalTexts = state.personalTexts || [];
  const personalNotes = state.personalNotes || [];
  const sessionCheckpoints = state.sessionCheckpoints || {};
  const committedReviewEventIds = state.committedReviewEventIds || [];

  const storageSources: StorageSourceDescriptor[] = options?.storageSources || [
    {
      kind: 'localStorage',
      key: STORAGE_KEY,
      role: 'primary-state',
      schemaVersion: state.version,
    },
    {
      kind: 'localStorage',
      key: ROLLBACK_KEY,
      role: 'rollback-snapshot',
      schemaVersion: state.version,
    },
  ];

  const manifest: MigrationExportManifest = {
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    sourceApp: 'bunsho',
    legacyAppId: 'bunsho-3.1.1',
    standaloneVersion: BUNSHO_STANDALONE_VERSION,
    sourceSchemaVersion: state.version,
    contentVersion: BUNSHO_CONTENT_VERSION,
    exportedAt,
    storageSources,
    recordCounts: {
      sentenceReviewRecords: Object.keys(sentenceRecords).length,
      grammarReviewRecords: Object.keys(grammarRecords).length,
      minedSentences: minedSentences.length,
      activeMinedSrsTargets,
      favorites: favorites.length,
      dailyActivityLogs: Object.keys(dailyLogs).length,
      readingAssessments: Object.keys(readingAssessments).length,
      readingFluencyLogs: readingFluencyLogs.length,
      readingWritingDrafts: Object.keys(readingWritingDrafts).length,
      practiceHistory: practiceHistory.length,
      dialogueHistory: dialogueHistory.length,
      completedDialogues: completedDialogues.length,
      completedInteractiveDialogues: completedInteractiveDialogues.length,
      completedGrammarIds: completedGrammarIds.length,
      savedGrammarIds: savedGrammarIds.length,
      savedReadingIds: savedReadingIds.length,
      assessmentAttempts: assessmentAttempts.length,
      exposedAssessmentItemIds: exposedAssessmentItemIds.length,
      mistakes: mistakes.length,
      personalTexts: personalTexts.length,
      personalNotes: personalNotes.length,
      sessionCheckpoints: Object.keys(sessionCheckpoints).length,
      committedReviewEventIds: committedReviewEventIds.length,
      totalReviewTargetEnvelopes: reviewTargets.length,
    },
    attachmentInventory: [
      {
        kind: 'ephemeral-audio-recording',
        storageLocation: 'memory-object-url',
        persisted: false,
        count: 0,
        notes:
          'Speaking rehearsal recordings use temporary browser MediaRecorder object URLs and are never persisted to localStorage or IndexedDB.',
      },
    ],
    exclusions: [
      'Ephemeral browser MediaRecorder audio blobs/object URLs (session-memory only; never persisted).',
      'Transient UI undo stack and in-memory locale-pack caches (rebuilt deterministically on demand).',
      'PWA Workbox service-worker asset caches (managed by browser Cache Storage, not learner data).',
    ],
  };

  return {
    manifest,
    reviewTargets,
    sections: {
      memoryTargets: {
        sentenceRecords,
        grammarRecords,
        committedReviewEventIds,
      },
      reviewHistory: {
        dailyLogs,
        conjugationStats: state.conjugationStats,
      },
      evidenceAndAttempts: {
        practiceHistory,
        grammarTargetProgress: state.grammarTargetProgress || {},
        listeningProgress: state.listeningProgress || {},
        dialogueHistory,
        readingFluencyLogs,
      },
      lessonAndProgress: {
        completedGrammarIds,
        completedDialogues,
        completedInteractiveDialogues,
        readingAssessments,
        lastOmikujiDate: state.lastOmikujiDate,
        lastOmikujiId: state.lastOmikujiId,
      },
      checkpoints: sessionCheckpoints,
      assessments: {
        attempts: assessmentAttempts,
        exposedAssessmentItemIds,
      },
      personalContent: {
        minedSentences,
        personalTexts,
        readingWritingDrafts,
      },
      notesAndCollections: {
        personalNotes,
        favorites,
        savedGrammarIds,
        savedReadingIds,
      },
      correctionsAndExposure: {
        mistakes,
      },
      preferences: state.settings,
    },
    rawState: structuredClone(state),
    originalRawPersistedPayload,
    rollbackSnapshot,
    recordDiagnostics,
  };
}

/**
 * Async helper that pulls both normalized state and verbatim raw persisted + rollback
 * snapshots directly from an `AsyncBunshoLearnerRepository`.
 */
export async function buildCompleteMigrationExportFromRepository(
  repository: AsyncBunshoLearnerRepository,
  options?: { exportedAt?: string }
): Promise<ExtendedMigrationExportBundle> {
  const [state, rawPersisted, rawRollback] = await Promise.all([
    repository.load(),
    repository.readRawPersistedPayload(),
    repository.readRawRollbackPayload(),
  ]);

  return buildCompleteMigrationExport(state, {
    exportedAt: options?.exportedAt,
    storageSources: repository.getStorageSources(),
    originalRawPersistedPayload: rawPersisted,
    rollbackSnapshot: rawRollback,
  });
}

export function serializeCompleteMigrationExport(
  state: PersistedAppState,
  options?: MigrationExportOptions
): string {
  return JSON.stringify(buildCompleteMigrationExport(state, options), null, 2);
}

export interface MigrationExportValidationResult {
  valid: boolean;
  error?: string;
  bundle?: ExtendedMigrationExportBundle;
}

/**
 * Validates an exported migration bundle JSON string or object and verifies that its
 * embedded `rawState` passes Bunshō's lossless state validator.
 */
export function validateMigrationExportBundle(
  input: string | unknown
): MigrationExportValidationResult {
  let parsed: unknown = input;
  if (typeof input === 'string') {
    try {
      parsed = JSON.parse(input);
    } catch {
      return { valid: false, error: 'Migration bundle is not valid JSON.' };
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, error: 'Migration bundle must be a JSON object.' };
  }

  const obj = parsed as Partial<ExtendedMigrationExportBundle>;
  if (!obj.manifest || typeof obj.manifest !== 'object') {
    return { valid: false, error: 'Missing required migration export manifest.' };
  }
  if (obj.manifest.sourceApp !== 'bunsho') {
    return {
      valid: false,
      error: `Unexpected sourceApp "${String(obj.manifest.sourceApp)}"; expected "bunsho".`,
    };
  }
  if (obj.manifest.unifiedContractVersion !== UNIFIED_CONTRACT_VERSION) {
    return {
      valid: false,
      error: `Unsupported unifiedContractVersion "${String(obj.manifest.unifiedContractVersion)}".`,
    };
  }
  if (!Array.isArray(obj.reviewTargets)) {
    return { valid: false, error: 'Missing reviewTargets array in migration bundle.' };
  }
  if (!obj.rawState) {
    return { valid: false, error: 'Missing rawState snapshot in migration bundle.' };
  }

  const rawValidation = validateAndNormalizeStateObject(obj.rawState);
  if (!rawValidation.valid) {
    return {
      valid: false,
      error: `Embedded rawState failed validation: ${rawValidation.error || 'unknown error'}`,
    };
  }

  return {
    valid: true,
    bundle: obj as ExtendedMigrationExportBundle,
  };
}
