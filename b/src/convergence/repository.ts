/**
 * Bunshō Pre-Convergence Persistence Repository Abstraction (§4, §11, §12)
 *
 * Isolates all learner state reads/writes behind an asynchronous-capable repository
 * interface (`AsyncBunshoLearnerRepository`) so the future unified host can inject
 * an IndexedDB repository while standalone Bunshō retains its proven `localStorage`
 * adapter (`bunsho_app_state_v1` and `bunsho_app_state_rollback_v1`, schema v3).
 *
 * Also includes an optional, strictly opt-in isolated Bunshō IndexedDB adapter (§12)
 * that never auto-replaces localStorage, never creates the final unified database,
 * and never performs destructive migrations.
 */

import type { PersistedAppState, UiLanguage } from '../types/curriculum';
import {
  BackupValidationResult,
  ROLLBACK_KEY,
  STORAGE_KEY,
  clearPersistedState,
  createInitialAppState,
  loadPersistedState,
  loadRollbackSnapshot,
  savePersistedState,
  saveRollbackSnapshot,
  validateAndNormalizeStateObject,
  validateAndParseBackupJson,
} from '../utils/storage';
import {
  BUNSHO_STANDALONE_VERSION,
  BUNSHO_STORAGE_SCHEMA_VERSION,
  type LegacyIdentityMapping,
  type StorageSourceDescriptor,
} from './contract';

export const BUNSHO_LEGACY_IDENTITY_MAPPING: LegacyIdentityMapping = {
  sourceApp: 'bunsho',
  legacyAppId: 'bunsho-3.1.1',
  standaloneVersion: BUNSHO_STANDALONE_VERSION,
  storageKeys: [STORAGE_KEY, ROLLBACK_KEY],
  schemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
};

/**
 * Synchronous standalone repository interface (legacy compatibility).
 */
export interface BunshoLearnerRepository {
  load(): PersistedAppState;
  save(state: PersistedAppState): { ok: boolean; error?: string };
  clear(): void;
  saveRollback(state: PersistedAppState): void;
  loadRollback(): PersistedAppState | null;
  readRawPersistedPayload(): unknown | null;
  readRawRollbackPayload(): unknown | null;
  validateState(raw: unknown, uiLanguage?: UiLanguage): BackupValidationResult;
  parseBackupJson(jsonString: string, uiLanguage?: UiLanguage): BackupValidationResult;
  getStorageSources(): StorageSourceDescriptor[];
}

/**
 * §11: Primary asynchronous-capable learner repository interface for future unified
 * host injection (IndexedDB or custom host persistence) without assuming sync localStorage.
 */
export interface AsyncBunshoLearnerRepository {
  readonly backendKind: 'localStorage' | 'indexedDB' | 'memory' | 'custom';
  load(): Promise<PersistedAppState>;
  save(state: PersistedAppState): Promise<{ ok: boolean; error?: string }>;
  clear(): Promise<void>;
  saveRollback(state: PersistedAppState): Promise<void>;
  loadRollback(): Promise<PersistedAppState | null>;
  /** Reads verbatim un-normalized persisted payload so unknown historical fields are never silently dropped */
  readRawPersistedPayload(): Promise<unknown | null>;
  /** Reads verbatim un-normalized rollback snapshot when present */
  readRawRollbackPayload(): Promise<unknown | null>;
  validateState(raw: unknown, uiLanguage?: UiLanguage): BackupValidationResult;
  parseBackupJson(jsonString: string, uiLanguage?: UiLanguage): BackupValidationResult;
  getStorageSources(): StorageSourceDescriptor[];
}

function safeReadLocalStorageJson(key: string): unknown | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Default standalone localStorage repository wrapping `src/utils/storage.ts`.
 * Preserves existing persisted learner data verbatim.
 */
export function createStandaloneLocalStorageRepository(): BunshoLearnerRepository {
  return {
    load: () => loadPersistedState(),
    save: (state) => savePersistedState(state),
    clear: () => clearPersistedState(),
    saveRollback: (state) => saveRollbackSnapshot(state),
    loadRollback: () => loadRollbackSnapshot(),
    readRawPersistedPayload: () => safeReadLocalStorageJson(STORAGE_KEY),
    readRawRollbackPayload: () => safeReadLocalStorageJson(ROLLBACK_KEY),
    validateState: (raw, uiLanguage = 'en') => validateAndNormalizeStateObject(raw, uiLanguage),
    parseBackupJson: (jsonString, uiLanguage = 'en') =>
      validateAndParseBackupJson(jsonString, uiLanguage),
    getStorageSources: () => [
      {
        kind: 'localStorage',
        key: STORAGE_KEY,
        role: 'primary-state',
        schemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
      },
      {
        kind: 'localStorage',
        key: ROLLBACK_KEY,
        role: 'rollback-snapshot',
        schemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
      },
    ],
  };
}

/**
 * Adapts any synchronous `BunshoLearnerRepository` to the async-capable repository contract.
 */
export function toAsyncRepository(
  syncRepo: BunshoLearnerRepository,
  backendKind: AsyncBunshoLearnerRepository['backendKind'] = 'localStorage'
): AsyncBunshoLearnerRepository {
  return {
    backendKind,
    load: async () => syncRepo.load(),
    save: async (state) => syncRepo.save(state),
    clear: async () => syncRepo.clear(),
    saveRollback: async (state) => syncRepo.saveRollback(state),
    loadRollback: async () => syncRepo.loadRollback(),
    readRawPersistedPayload: async () => syncRepo.readRawPersistedPayload(),
    readRawRollbackPayload: async () => syncRepo.readRawRollbackPayload(),
    validateState: (raw, uiLanguage = 'en') => syncRepo.validateState(raw, uiLanguage),
    parseBackupJson: (jsonString, uiLanguage = 'en') =>
      syncRepo.parseBackupJson(jsonString, uiLanguage),
    getStorageSources: () => syncRepo.getStorageSources(),
  };
}

export function createStandaloneAsyncLocalStorageRepository(): AsyncBunshoLearnerRepository {
  return toAsyncRepository(createStandaloneLocalStorageRepository(), 'localStorage');
}

/**
 * Pure in-memory repository for host injection, preview harnesses, and tests.
 */
export function createInMemoryRepository(
  initialState?: PersistedAppState,
  options?: { rawPersistedOverride?: unknown; rawRollbackOverride?: unknown }
): BunshoLearnerRepository {
  let current: PersistedAppState = initialState
    ? structuredClone(initialState)
    : createInitialAppState();
  let rollback: PersistedAppState | null = null;
  let rawPersisted: unknown | null =
    options?.rawPersistedOverride !== undefined
      ? structuredClone(options.rawPersistedOverride)
      : structuredClone(current);
  let rawRollback: unknown | null =
    options?.rawRollbackOverride !== undefined
      ? structuredClone(options.rawRollbackOverride)
      : null;

  return {
    load: () => structuredClone(current),
    save: (state) => {
      current = structuredClone(state);
      rawPersisted = structuredClone(state);
      return { ok: true };
    },
    clear: () => {
      current = createInitialAppState();
      rollback = null;
      rawPersisted = null;
      rawRollback = null;
    },
    saveRollback: (state) => {
      rollback = structuredClone(state);
      rawRollback = structuredClone(state);
    },
    loadRollback: () => (rollback ? structuredClone(rollback) : null),
    readRawPersistedPayload: () => (rawPersisted !== null ? structuredClone(rawPersisted) : null),
    readRawRollbackPayload: () => (rawRollback !== null ? structuredClone(rawRollback) : null),
    validateState: (raw, uiLanguage = 'en') => validateAndNormalizeStateObject(raw, uiLanguage),
    parseBackupJson: (jsonString, uiLanguage = 'en') =>
      validateAndParseBackupJson(jsonString, uiLanguage),
    getStorageSources: () => [
      {
        kind: 'memory',
        key: 'bunsho:in-memory-primary',
        role: 'primary-state',
        schemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
      },
    ],
  };
}

export function createAsyncInMemoryRepository(
  initialState?: PersistedAppState,
  options?: { rawPersistedOverride?: unknown; rawRollbackOverride?: unknown }
): AsyncBunshoLearnerRepository {
  return toAsyncRepository(createInMemoryRepository(initialState, options), 'memory');
}

// ---------------------------------------------------------------------------
// §12. Optional Additive Isolated Bunshō IndexedDB Adapter (Opt-In Only)
// ---------------------------------------------------------------------------
export const BUNSHO_OPTIONAL_IDB_NAME = 'bunsho_compat_isolated_v1' as const;
const IDB_STORE_NAME = 'learner_records' as const;
const IDB_PRIMARY_RECORD_KEY = 'primary_state' as const;
const IDB_ROLLBACK_RECORD_KEY = 'rollback_state' as const;

/**
 * Optional, opt-in isolated Bunshō IndexedDB repository adapter (§12).
 * - Never auto-replaces standalone `localStorage` (`bunsho_app_state_v1`).
 * - Never creates the final unified THIEPN IndexedDB database (owned by Codex).
 * - Never modifies or deletes existing `localStorage` data.
 */
export function createBunshoIndexedDbRepository(options?: {
  dbName?: string;
}): AsyncBunshoLearnerRepository {
  const dbName = options?.dbName || BUNSHO_OPTIONAL_IDB_NAME;

  const openDb = (): Promise<IDBDatabase> => {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(
        new Error('IndexedDB is unavailable in this environment; use localStorage or in-memory repository.')
      );
    }
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
          db.createObjectStore(IDB_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Failed to open isolated Bunshō IndexedDB.'));
    });
  };

  const idbGet = async (key: string): Promise<unknown | null> => {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const req = tx.objectStore(IDB_STORE_NAME).get(key);
      req.onsuccess = () => {
        db.close();
        resolve(req.result ?? null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  };

  const idbPut = async (key: string, value: unknown): Promise<void> => {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const req = tx.objectStore(IDB_STORE_NAME).put(value, key);
      req.onsuccess = () => {
        db.close();
        resolve();
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  };

  const idbDelete = async (key: string): Promise<void> => {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const req = tx.objectStore(IDB_STORE_NAME).delete(key);
      req.onsuccess = () => {
        db.close();
        resolve();
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  };

  return {
    backendKind: 'indexedDB',
    async load(): Promise<PersistedAppState> {
      const raw = await idbGet(IDB_PRIMARY_RECORD_KEY);
      if (!raw) return createInitialAppState();
      const validated = validateAndNormalizeStateObject(raw);
      return validated.valid && validated.state ? validated.state : createInitialAppState();
    },
    async save(state: PersistedAppState): Promise<{ ok: boolean; error?: string }> {
      try {
        await idbPut(IDB_PRIMARY_RECORD_KEY, structuredClone(state));
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'IndexedDB save failed.',
        };
      }
    },
    async clear(): Promise<void> {
      await idbDelete(IDB_PRIMARY_RECORD_KEY);
      await idbDelete(IDB_ROLLBACK_RECORD_KEY);
    },
    async saveRollback(state: PersistedAppState): Promise<void> {
      await idbPut(IDB_ROLLBACK_RECORD_KEY, structuredClone(state));
    },
    async loadRollback(): Promise<PersistedAppState | null> {
      const raw = await idbGet(IDB_ROLLBACK_RECORD_KEY);
      if (!raw) return null;
      const validated = validateAndNormalizeStateObject(raw);
      return validated.valid && validated.state ? validated.state : null;
    },
    readRawPersistedPayload: () => idbGet(IDB_PRIMARY_RECORD_KEY),
    readRawRollbackPayload: () => idbGet(IDB_ROLLBACK_RECORD_KEY),
    validateState: (raw, uiLanguage = 'en') => validateAndNormalizeStateObject(raw, uiLanguage),
    parseBackupJson: (jsonString, uiLanguage = 'en') =>
      validateAndParseBackupJson(jsonString, uiLanguage),
    getStorageSources: () => [
      {
        kind: 'indexedDB',
        key: `${dbName}:${IDB_STORE_NAME}:${IDB_PRIMARY_RECORD_KEY}`,
        role: 'primary-state',
        schemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
      },
      {
        kind: 'indexedDB',
        key: `${dbName}:${IDB_STORE_NAME}:${IDB_ROLLBACK_RECORD_KEY}`,
        role: 'rollback-snapshot',
        schemaVersion: BUNSHO_STORAGE_SCHEMA_VERSION,
      },
    ],
  };
}
