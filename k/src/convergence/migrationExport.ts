/**
 * Complete User-Controlled Pre-Convergence Migration Export
 *
 * Implements Section 12 of Common Pre-Convergence Contract V1.0:
 *  - Exports ALL accessible learner-owned records from all 15 IndexedDB object stores
 *    plus Kotoba-owned localStorage keys while preserving source identities and raw records.
 *  - Inventories binary audio recordings and supports optional inline base64 embedding.
 *  - Emits a complete MigrationExportManifest with record counts, storage sources,
 *    attachment inventory, and explicit exclusions.
 *  - Non-destructive and strictly user-initiated; never touches or creates a unified DB.
 */

import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type CompleteMigrationExport,
  type MigrationAttachmentEntry,
  type MigrationStorageSource,
} from '../contracts/unifiedContract';
import { KOTOBA_STORAGE_NAMESPACE } from '../contracts/ecosystemContract';
import { LEARNER_SCHEMA_VERSION } from '../engine/backup';
import { SCHEDULER_VERSION } from '../engine/fsrsEngine';
import { KOTOBA_DB_NAME, KOTOBA_DB_VERSION, type FullLearnerSnapshot } from '../storage/db';
import {
  createStandaloneIndexedDbRepository,
  type KotobaLearnerRepository,
} from '../storage/repository';
import { KOTOBA_SCHEDULER_KIND, toReviewTargetEnvelope } from './schedulerAdapter';
import { toUnifiedLearningEvidenceEvent } from './evidenceAdapter';

export interface KotobaRawMigrationStores extends FullLearnerSnapshot {
  recordingsMetadata: MigrationAttachmentEntry[];
}

export type KotobaMigrationBundle = CompleteMigrationExport<KotobaRawMigrationStores>;

const KOTOBA_LOCAL_STORAGE_KEYS = [
  'kotoba-content-version-v2',
  'kotoba-explicit-packs-v2',
] as const;

async function blobToBase64(blob: Blob): Promise<string | null> {
  try {
    if (typeof blob.arrayBuffer === 'function') {
      const buf = await blob.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let binary = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
      }
      if (typeof btoa === 'function') {
        return btoa(binary);
      }
      if (typeof Buffer !== 'undefined') {
        return Buffer.from(bytes).toString('base64');
      }
    }
    return null;
  } catch {
    return null;
  }
}

function readKotobaLocalStorage(): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof window === 'undefined' || !window.localStorage) return out;
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(KOTOBA_STORAGE_NAMESPACE.localStoragePrefix)) {
        const val = window.localStorage.getItem(key);
        if (val !== null) out[key] = val;
      }
    }
  } catch {
    // Ignore restricted localStorage contexts
  }
  return out;
}

/**
 * Builds a complete, lossless pre-convergence migration export for Kotoba.
 */
export async function buildCompleteMigrationExport(options?: {
  repository?: KotobaLearnerRepository;
  contentVersion?: string;
  includeRecordingBlobs?: boolean;
  localStorageSnapshot?: Record<string, string>;
}): Promise<KotobaMigrationBundle> {
  const repo = options?.repository || createStandaloneIndexedDbRepository();
  const contentVersion = options?.contentVersion || '2026.12.4';
  const includeRecordingBlobs = Boolean(options?.includeRecordingBlobs);

  const [snap, recordings] = await Promise.all([
    repo.loadFullState(),
    repo.getAllRecordings(),
  ]);

  const localStorageData = options?.localStorageSnapshot ?? readKotobaLocalStorage();

  const attachmentInventory: MigrationAttachmentEntry[] = [];
  for (const rec of recordings) {
    const sizeBytes = rec.blob ? rec.blob.size : 0;
    let dataBase64: string | undefined;
    if (includeRecordingBlobs && rec.blob) {
      const encoded = await blobToBase64(rec.blob);
      if (encoded) dataBase64 = encoded;
    }
    attachmentInventory.push({
      id: rec.id,
      store: 'recordings',
      entityId: rec.entityId,
      mimeType: rec.mimeType || 'audio/webm',
      durationMs: rec.durationMs,
      sizeBytes,
      createdAt: rec.createdAt,
      embedded: Boolean(dataBase64),
      encoding: dataBase64 ? 'base64' : undefined,
      dataBase64,
    });
  }

  const targetById = new Map(snap.memoryTargets.map((t) => [t.id, t]));
  const reviewTargetEnvelopes = snap.memoryTargets.map((t) =>
    toReviewTargetEnvelope(t, contentVersion)
  );
  const recentEvidenceEvents = snap.reviewEvents.slice(-500).map((ev) =>
    toUnifiedLearningEvidenceEvent(ev, targetById.get(ev.targetId))
  );

  const allCorrections = snap.preferences.personalCorrections || [];
  const personalCorrectionsCount = allCorrections.length;
  const scopedPersonalAliasesCount = allCorrections.filter(
    (c) => c.kind === 'accepted-answer' && c.ability && c.evaluationMode && c.scopeStatus !== 'legacy-unscoped'
  ).length;
  const legacyUnscopedPersonalAliasesCount = allCorrections.filter(
    (c) => c.kind === 'accepted-answer' && (!c.ability || !c.evaluationMode || c.scopeStatus === 'legacy-unscoped')
  ).length;
  const editorialCorrectionsCount = allCorrections.filter((c) => c.kind === 'editorial-flag').length;
  const subtitleDocumentsCount = snap.savedTexts.filter(
    (t) => t.kind === 'subtitle-srt' || t.kind === 'subtitle-vtt' || (t.subtitleCues && t.subtitleCues.length > 0)
  ).length;
  const tokenOverridesCount = snap.savedTexts.reduce(
    (sum, t) => sum + (t.tokenOverrides?.length || 0),
    0
  );
  const companionExposuresCount = snap.preferences.companionExposureLedger?.length || 0;
  const companionBookmarkRequestsCount = snap.preferences.companionBookmarkRequests?.length || 0;
  const smartCollectionsCount = snap.preferences.smartCollections?.length || 0;
  const ignoredLexemesCount = snap.preferences.ignoredLexemeIds?.length || 0;
  const bookmarkedExpressionsCount = snap.preferences.bookmarkedExpressionIds?.length || 0;

  const storageSources: MigrationStorageSource[] = [
    {
      kind: 'indexeddb',
      name: repo.backendKind === 'standalone-indexeddb' ? KOTOBA_DB_NAME : repo.storageNamespace,
      version: KOTOBA_DB_VERSION,
      storesOrKeys: [
        'preferences',
        'memoryTargets',
        'reviewEvents',
        'exerciseAttempts',
        'confusions',
        'lessonProgress',
        'studySessions',
        'assessments',
        'gameResults',
        'personalDecks',
        'personalNotes',
        'customVocab',
        'savedTexts',
        'recordings',
        'contentFlags',
      ],
      authoritative: true,
      includedInExport: true,
    },
    {
      kind: 'localStorage',
      name: `${KOTOBA_STORAGE_NAMESPACE.localStoragePrefix}*`,
      storesOrKeys: Array.from(
        new Set([...KOTOBA_LOCAL_STORAGE_KEYS, ...Object.keys(localStorageData)])
      ),
      authoritative: false,
      includedInExport: true,
      notes: 'Tracks last migrated contentVersion and explicitly installed offline pack IDs.',
    },
    {
      kind: 'cacheStorage',
      name: `${KOTOBA_STORAGE_NAMESPACE.cachePrefix}*`,
      storesOrKeys: ['static JSON content packs'],
      authoritative: false,
      includedInExport: false,
      notes: 'Derived static asset caches; excluded because packs are deterministically re-installable.',
    },
  ];

  const explicitExclusions: string[] = [
    'Cache API static content packs (kotoba-content-packs-*) — reproducible static assets, not learner records.',
  ];
  if (!includeRecordingBlobs && recordings.length > 0) {
    explicitExclusions.push(
      `Binary audio blobs for ${recordings.length} local voice recording(s) — metadata preserved in attachmentInventory; re-export with includeRecordingBlobs=true to embed base64 audio.`
    );
  } else if (!includeRecordingBlobs) {
    explicitExclusions.push(
      'Binary audio recording blobs are omitted by default unless includeRecordingBlobs=true is selected.'
    );
  }

  return {
    manifest: {
      contractVersion: UNIFIED_CONTRACT_VERSION,
      premergeProfileVersion: PREMERGE_PROFILE_VERSION,
      sourceApp: 'kotoba',
      legacyAppId: 'kotoba',
      sourceSchemaVersion: LEARNER_SCHEMA_VERSION,
      indexedDbVersion: KOTOBA_DB_VERSION,
      contentVersion,
      schedulerKind: KOTOBA_SCHEDULER_KIND,
      schedulerVersion: SCHEDULER_VERSION,
      exportedAt: new Date().toISOString(),
      recordCounts: {
        preferences: 1,
        memoryTargets: snap.memoryTargets.length,
        reviewEvents: snap.reviewEvents.length,
        exerciseAttempts: snap.exerciseAttempts.length,
        confusions: snap.confusions.length,
        lessonProgress: snap.lessonProgress.length,
        studySessions: snap.studySessions.length,
        assessments: snap.assessments.length,
        gameResults: snap.gameResults.length,
        personalDecks: snap.personalDecks.length,
        personalNotes: snap.personalNotes.length,
        customVocab: snap.customVocab.length,
        savedTexts: snap.savedTexts.length,
        subtitleDocuments: subtitleDocumentsCount,
        tokenOverrides: tokenOverridesCount,
        contentFlags: snap.contentFlags.length,
        recordings: recordings.length,
        personalCorrections: personalCorrectionsCount,
        scopedPersonalAliases: scopedPersonalAliasesCount,
        legacyUnscopedPersonalAliases: legacyUnscopedPersonalAliasesCount,
        editorialCorrections: editorialCorrectionsCount,
        companionExposures: companionExposuresCount,
        companionBookmarkRequests: companionBookmarkRequestsCount,
        smartCollections: smartCollectionsCount,
        ignoredLexemes: ignoredLexemesCount,
        bookmarkedExpressions: bookmarkedExpressionsCount,
      },
      storageSources,
      attachmentInventory,
      explicitExclusions,
    },
    rawStorage: {
      indexedDb: {
        ...snap,
        recordingsMetadata: attachmentInventory,
      },
      localStorage: localStorageData,
    },
    interoperableEnvelopes: {
      reviewTargets: reviewTargetEnvelopes,
      recentEvidenceEvents,
    },
  };
}

export interface MigrationExportValidationResult {
  valid: boolean;
  error?: string;
  bundle?: KotobaMigrationBundle;
}

export function validateCompleteMigrationExport(rawJson: string): MigrationExportValidationResult {
  try {
    const parsed = JSON.parse(rawJson) as Partial<KotobaMigrationBundle>;
    if (!parsed || typeof parsed !== 'object' || !parsed.manifest || !parsed.rawStorage) {
      return { valid: false, error: 'Missing required manifest or rawStorage sections.' };
    }
    if (parsed.manifest.contractVersion !== UNIFIED_CONTRACT_VERSION) {
      return {
        valid: false,
        error: `Unsupported unified contractVersion: ${String(parsed.manifest.contractVersion)}.`,
      };
    }
    if (parsed.manifest.sourceApp !== 'kotoba') {
      return {
        valid: false,
        error: `Unexpected sourceApp: ${String(parsed.manifest.sourceApp)} (expected "kotoba").`,
      };
    }
    if (!parsed.rawStorage.indexedDb || !Array.isArray(parsed.rawStorage.indexedDb.memoryTargets)) {
      return { valid: false, error: 'Missing raw IndexedDB memoryTargets array.' };
    }
    return { valid: true, bundle: parsed as KotobaMigrationBundle };
  } catch {
    return { valid: false, error: 'Malformed JSON in migration export bundle.' };
  }
}
