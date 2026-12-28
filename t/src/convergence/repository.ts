/**
 * Persistence boundary for THIEPN Japanese Foundations (Contract Section 10).
 *
 * Isolates all learner data access behind a replaceable FoundationsRepository
 * interface so a future unified host can supply a shared persistence engine
 * while standalone mode continues using the existing IndexedDB database
 * (`thiepn_japanese_db_v1`, v3, 16 object stores) untouched.
 */

import type {
  AssessmentRecord,
  AttemptEvidence,
  CompletedSessionRecord,
  ConfusionPairStat,
  DailyRoutineEntry,
  GameRecord,
  HubWorkspaceState,
  LearnerSettings,
  LessonProgressRecord,
  MemoryTargetState,
  PersonalRecording,
  ReviewEvent,
  SessionCheckpoint,
} from '../domain/types';
import {
  clearSelectiveData,
  commitReviewTransaction,
  commitUndoTransaction,
  completeSessionTx,
  createEmptySnapshot,
  DB_NAME,
  DB_VERSION,
  DEFAULT_SETTINGS,
  deleteRecordingTx,
  LEARNER_SCHEMA_VERSION,
  loadLearnerState,
  loadRecordings,
  replaceAllLearnerData,
  saveCheckpointTx,
  saveConfusionTx,
  saveGameRecordTx,
  saveHubWorkspaceTx,
  saveNoteTx,
  saveRecordingTx,
  saveRoutineEntryTx,
  saveSettingsTx,
  saveTargetTx,
  subscribeToTabSync,
  toggleBookmarkTx,
  type LearnerStateSnapshot,
} from '../services/storage';

export const FOUNDATIONS_STORAGE_METADATA = {
  indexedDbName: DB_NAME,
  indexedDbVersion: DB_VERSION,
  learnerSchemaVersion: LEARNER_SCHEMA_VERSION,
  objectStores: [
    'meta',
    'settings',
    'lessons',
    'targets',
    'reviewEvents',
    'attempts',
    'confusions',
    'sessions',
    'checkpoints',
    'assessments',
    'games',
    'bookmarks',
    'notes',
    'recordings',
    'routineLogs',
    'hubWorkspace',
  ] as const,
  sessionStorageKeys: [
    'thiepn_study_timer_v1',
    'thiepn_flashcard_prefs_v1',
    'thiepn_custom_practice_prefs_v1',
  ] as const,
  broadcastChannelName: 'thiepn-japanese-tab-sync-v1',
} as const;

export interface CommitReviewInput {
  target?: MemoryTargetState;
  reviewEvent?: ReviewEvent;
  attempt: AttemptEvidence;
  confusionUpdate?: ConfusionPairStat;
  checkpoint?: SessionCheckpoint;
}

export interface CommitReviewResult {
  committed: boolean;
  duplicateSkipped: boolean;
  revision: number;
}

export interface FoundationsRepository {
  readonly kind: 'standalone-indexeddb' | 'in-memory' | 'host-supplied' | 'host-unavailable';
  loadState(): Promise<LearnerStateSnapshot>;
  loadRecordings(): Promise<PersonalRecording[]>;
  saveSettings(settings: LearnerSettings): Promise<void>;
  saveRoutineEntry(entry: DailyRoutineEntry): Promise<void>;
  saveHubWorkspace(workspace: HubWorkspaceState): Promise<void>;
  commitReview(params: CommitReviewInput): Promise<CommitReviewResult>;
  commitUndo(params: {
    restoredTarget: MemoryTargetState;
    reversedEvent: ReviewEvent;
  }): Promise<void>;
  saveTarget(target: MemoryTargetState): Promise<void>;
  saveCheckpoint(
    checkpoint: SessionCheckpoint | null,
    removeSessionId?: string,
    clearOthers?: boolean
  ): Promise<void>;
  completeSession(params: {
    session: CompletedSessionRecord;
    lessonProgress?: LessonProgressRecord;
    assessment?: AssessmentRecord;
  }): Promise<void>;
  saveGameRecord(record: GameRecord): Promise<void>;
  toggleBookmark(kanaId: string, active: boolean): Promise<void>;
  saveNote(kanaId: string, text: string): Promise<void>;
  saveConfusion(stat: ConfusionPairStat): Promise<void>;
  saveRecording(recording: PersonalRecording): Promise<void>;
  deleteRecording(recordingId: string): Promise<void>;
  clearScope(scope: 'reviews' | 'games' | 'recordings' | 'all'): Promise<void>;
  replaceAll(snapshot: LearnerStateSnapshot): Promise<void>;
  subscribeExternalChanges(onChange: () => void): () => void;
}

export class HostRepositoryUnavailableError extends Error {
  readonly code = 'HOST_REPOSITORY_UNAVAILABLE' as const;
  constructor(
    message = 'Host learner-data repository is required in embedded mode but unavailable. Standalone IndexedDB access is disabled; persistent writes cannot be completed.'
  ) {
    super(message);
    this.name = 'HostRepositoryUnavailableError';
  }
}

export interface FoundationsPersistenceStatus {
  mode: FoundationsRepository['kind'];
  persistent: boolean;
  embeddedMode: boolean;
  usesStandaloneDatabase: boolean;
  limitationReason: string | null;
}

/**
 * Explicit fail-honest repository used in embedded mode when a host repository
 * is required (`requireHostRepository: true`) but unavailable. Never silently
 * accesses standalone IndexedDB and rejects persistent writes with
 * `HostRepositoryUnavailableError` rather than reporting false success.
 */
export function createUnavailableHostRepository(
  reason = 'Host learner-data repository is required in embedded mode but unavailable. Standalone IndexedDB access is disabled; persistent writes cannot be completed.'
): FoundationsRepository {
  const rejectWrite = async (): Promise<never> => {
    throw new HostRepositoryUnavailableError(reason);
  };

  return {
    kind: 'host-unavailable',
    async loadState() {
      return createEmptySnapshot('memory_fallback');
    },
    async loadRecordings() {
      return [];
    },
    saveSettings: rejectWrite,
    saveRoutineEntry: rejectWrite,
    saveHubWorkspace: rejectWrite,
    commitReview: rejectWrite,
    commitUndo: rejectWrite,
    saveTarget: rejectWrite,
    saveCheckpoint: rejectWrite,
    completeSession: rejectWrite,
    saveGameRecord: rejectWrite,
    toggleBookmark: rejectWrite,
    saveNote: rejectWrite,
    saveConfusion: rejectWrite,
    saveRecording: rejectWrite,
    deleteRecording: rejectWrite,
    clearScope: rejectWrite,
    replaceAll: rejectWrite,
    subscribeExternalChanges: () => () => {},
  };
}

export function resolveEmbeddedPersistenceStatus(params: {
  embeddedMode: boolean;
  requireHostRepository?: boolean;
  repository: FoundationsRepository;
}): FoundationsPersistenceStatus {
  const { embeddedMode, requireHostRepository, repository } = params;
  if (repository.kind === 'host-unavailable') {
    return {
      mode: 'host-unavailable',
      persistent: false,
      embeddedMode,
      usesStandaloneDatabase: false,
      limitationReason:
        'Host learner-data repository is required in embedded mode but unavailable; standalone IndexedDB is disabled and persistent saves are blocked.',
    };
  }
  if (embeddedMode && repository.kind === 'in-memory') {
    return {
      mode: 'in-memory',
      persistent: false,
      embeddedMode: true,
      usesStandaloneDatabase: false,
      limitationReason: requireHostRepository
        ? 'Host learner-data repository is unavailable; operating without persistent host storage.'
        : 'No host repository was provided in embedded mode; running in ephemeral memory only (standalone IndexedDB is not accessed).',
    };
  }
  return {
    mode: repository.kind,
    persistent: repository.kind === 'standalone-indexeddb' || repository.kind === 'host-supplied',
    embeddedMode,
    usesStandaloneDatabase: repository.kind === 'standalone-indexeddb',
    limitationReason: null,
  };
}

/**
 * Default standalone repository delegating directly to the existing IndexedDB
 * storage engine without altering DB name, store keys, or schema version.
 */
export function createStandaloneIndexedDbRepository(): FoundationsRepository {
  return {
    kind: 'standalone-indexeddb',
    loadState: loadLearnerState,
    loadRecordings,
    saveSettings: saveSettingsTx,
    saveRoutineEntry: saveRoutineEntryTx,
    saveHubWorkspace: saveHubWorkspaceTx,
    commitReview: commitReviewTransaction,
    commitUndo: commitUndoTransaction,
    saveTarget: saveTargetTx,
    saveCheckpoint: saveCheckpointTx,
    completeSession: completeSessionTx,
    saveGameRecord: saveGameRecordTx,
    toggleBookmark: toggleBookmarkTx,
    saveNote: saveNoteTx,
    saveConfusion: saveConfusionTx,
    saveRecording: saveRecordingTx,
    deleteRecording: deleteRecordingTx,
    clearScope: clearSelectiveData,
    replaceAll: replaceAllLearnerData,
    subscribeExternalChanges: subscribeToTabSync,
  };
}

/**
 * Pure in-memory repository for future host adapters, SSR/Node execution,
 * and deterministic automated tests without touching browser IndexedDB.
 */
export function createInMemoryFoundationsRepository(
  initialSnapshot?: Partial<LearnerStateSnapshot>,
  initialRecordings: PersonalRecording[] = []
): FoundationsRepository & { getSnapshot(): LearnerStateSnapshot } {
  let snapshot: LearnerStateSnapshot = {
    ...createEmptySnapshot('memory_fallback'),
    ...initialSnapshot,
  };
  let recordings: PersonalRecording[] = [...initialRecordings];
  const listeners = new Set<() => void>();

  const bump = (): number => {
    snapshot = { ...snapshot, revision: snapshot.revision + 1 };
    return snapshot.revision;
  };

  return {
    kind: 'in-memory',

    getSnapshot() {
      return snapshot;
    },

    async loadState() {
      return { ...snapshot };
    },

    async loadRecordings() {
      return [...recordings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },

    async saveSettings(settings) {
      snapshot = { ...snapshot, settings: { ...settings } };
      bump();
    },

    async saveRoutineEntry(entry) {
      snapshot = {
        ...snapshot,
        dailyRoutineByDate: { ...snapshot.dailyRoutineByDate, [entry.localDate]: entry },
      };
      bump();
    },

    async saveHubWorkspace(workspace) {
      snapshot = { ...snapshot, hubWorkspace: { ...workspace } };
      bump();
    },

    async commitReview(params) {
      if (
        params.reviewEvent &&
        snapshot.reviewEvents.some((e) => e.eventId === params.reviewEvent!.eventId)
      ) {
        return { committed: false, duplicateSkipped: true, revision: 0 };
      }
      snapshot = {
        ...snapshot,
        targets: params.target
          ? { ...snapshot.targets, [params.target.targetId]: params.target }
          : snapshot.targets,
        reviewEvents: params.reviewEvent
          ? [params.reviewEvent, ...snapshot.reviewEvents]
          : snapshot.reviewEvents,
        attempts: [params.attempt, ...snapshot.attempts],
        confusions: params.confusionUpdate
          ? { ...snapshot.confusions, [params.confusionUpdate.pairKey]: params.confusionUpdate }
          : snapshot.confusions,
        activeCheckpoint: params.checkpoint ?? snapshot.activeCheckpoint,
      };
      const revision = bump();
      return { committed: true, duplicateSkipped: false, revision };
    },

    async commitUndo({ restoredTarget, reversedEvent }) {
      snapshot = {
        ...snapshot,
        targets: { ...snapshot.targets, [restoredTarget.targetId]: restoredTarget },
        reviewEvents: snapshot.reviewEvents.map((e) =>
          e.eventId === reversedEvent.eventId ? reversedEvent : e
        ),
      };
      bump();
    },

    async saveTarget(target) {
      snapshot = {
        ...snapshot,
        targets: { ...snapshot.targets, [target.targetId]: target },
      };
      bump();
    },

    async saveCheckpoint(checkpoint, removeSessionId, clearOthers) {
      if (checkpoint) {
        snapshot = { ...snapshot, activeCheckpoint: checkpoint };
      } else if (clearOthers || (removeSessionId && snapshot.activeCheckpoint?.sessionId === removeSessionId)) {
        snapshot = { ...snapshot, activeCheckpoint: null };
      }
      bump();
    },

    async completeSession({ session, lessonProgress, assessment }) {
      if(snapshot.sessions.some(s=>s.sessionId===session.sessionId)){
        if(snapshot.activeCheckpoint?.sessionId===session.sessionId){snapshot={...snapshot,activeCheckpoint:null};bump()}
        return;
      }
      snapshot = {
        ...snapshot,
        activeCheckpoint:
          snapshot.activeCheckpoint?.sessionId === session.sessionId
            ? null
            : snapshot.activeCheckpoint,
        sessions: [session, ...snapshot.sessions],
        lessons: lessonProgress
          ? { ...snapshot.lessons, [lessonProgress.lessonId]: lessonProgress }
          : snapshot.lessons,
        assessments: assessment
          ? [assessment, ...snapshot.assessments]
          : snapshot.assessments,
      };
      bump();
    },

    async saveGameRecord(record) {
      snapshot = { ...snapshot, games: [record, ...snapshot.games] };
      bump();
    },

    async toggleBookmark(kanaId, active) {
      const set = new Set(snapshot.bookmarks);
      if (active) set.add(kanaId);
      else set.delete(kanaId);
      snapshot = { ...snapshot, bookmarks: Array.from(set) };
      bump();
    },

    async saveNote(kanaId, text) {
      const notes = { ...snapshot.notes };
      if (text.trim()) notes[kanaId] = text.trim();
      else delete notes[kanaId];
      snapshot = { ...snapshot, notes };
      bump();
    },

    async saveConfusion(stat) {
      snapshot = {
        ...snapshot,
        confusions: { ...snapshot.confusions, [stat.pairKey]: stat },
      };
      bump();
    },

    async saveRecording(rec) {
      recordings = [rec, ...recordings.filter((r) => r.recordingId !== rec.recordingId)];
    },

    async deleteRecording(recordingId) {
      recordings = recordings.filter((r) => r.recordingId !== recordingId);
    },

    async clearScope(scope) {
      if (scope === 'recordings') {
        recordings = [];
        return;
      }
      if (scope === 'games') {
        snapshot = { ...snapshot, games: [] };
        bump();
        return;
      }
      if (scope === 'reviews') {
        snapshot = {
          ...snapshot,
          targets: {},
          reviewEvents: [],
          attempts: [],
          confusions: {},
          activeCheckpoint: null,
        };
        bump();
        return;
      }
      recordings = [];
      snapshot = { ...createEmptySnapshot('memory_fallback'), settings: { ...DEFAULT_SETTINGS } };
      bump();
    },

    async replaceAll(next) {
      snapshot = { ...next };
      bump();
    },

    subscribeExternalChanges(onChange) {
      listeners.add(onChange);
      return () => {
        listeners.delete(onChange);
      };
    },
  };
}
