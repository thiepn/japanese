import { prepareVocabularyImport, type VocabularyImportCommit, type VocabularyImportResult } from './vocabImport';
/**
 * Replaceable Persistence Repository Interface & Standalone Adapters
 *
 * Allows the future Unified THIEPN Japanese host to supply unified persistence
 * while preserving Kotoba's standalone IndexedDB (`kotoba-academy-db` v1)
 * and existing learner-data formats untouched.
 */

import type {
  AssessmentRecord,
  ConfusionRecord,
  ContentIssueFlag,
  CustomLexicalEntry,
  ExerciseAttempt,
  GameResultRecord,
  LearnerPreferences,
  LessonProgressRecord,
  MemoryTarget,
  PersonalDeck,
  PersonalNote,
  ReviewEvent,
  SavedPersonalText,
  SpokenRecording,
  StudySessionCheckpoint,
} from '../types/learner';
import {
  BACKUP_FORMAT_VERSION,
  LEARNER_SCHEMA_VERSION,
  type KotobaBackupPayload,
} from '../engine/backup';
import { SCHEDULER_VERSION } from '../engine/fsrsEngine';
import {
  clearAllRecordings,
  commitReviewTransaction,
  commitVocabularyImport,
  createDefaultPreferences,
  deletePersonalDeckOnly,
  deletePersonalText,
  deleteRecording,
  exportCompleteBackup,
  getAllRecordings,
  getRecordingsForEntity,
  loadFullLearnerState,
  recordAttemptOnly,
  resetAllKotobaData,
  restoreValidatedBackup,
  saveAssessment,
  saveContentFlag,
  saveCustomVocab,
  saveGameResult,
  saveLessonProgress,
  savePersonalDeck,
  savePersonalNote,
  savePersonalText,
  savePreferences,
  saveRecording,
  saveStudySession,
  subscribeCrossTabUpdates,
  undoReviewTransaction,
  upsertMemoryTarget,
  type FullLearnerSnapshot,
} from './db';

export interface CommitReviewTransactionInput {
  updatedTarget: MemoryTarget;
  expectedPrevRevision: number;
  reviewEvent: ReviewEvent;
  attempt: ExerciseAttempt;
  confusion?: ConfusionRecord;
  sessionCheckpoint?: StudySessionCheckpoint;
}

export interface CommitReviewTransactionResult {
  committed: boolean;
  duplicate?: boolean;
  staleConflict?: boolean;
}

export interface UndoReviewTransactionResult {
  undone: boolean;
  reason?: string;
}

export interface KotobaLearnerRepository {
  readonly backendKind: 'standalone-indexeddb' | 'in-memory' | 'host-supplied';
  readonly storageNamespace: string;

  loadFullState(): Promise<FullLearnerSnapshot>;
  savePreferences(prefs: LearnerPreferences): Promise<void>;
  commitReviewTransaction(params: CommitReviewTransactionInput): Promise<CommitReviewTransactionResult>;
  undoReviewTransaction(eventId: string): Promise<UndoReviewTransactionResult>;
  recordAttemptOnly(attempt: ExerciseAttempt, confusion?: ConfusionRecord): Promise<void>;
  upsertMemoryTarget(target: MemoryTarget): Promise<void>;
  saveLessonProgress(record: LessonProgressRecord): Promise<void>;
  saveStudySession(checkpoint: StudySessionCheckpoint): Promise<void>;
  saveAssessment(record: AssessmentRecord): Promise<void>;
  saveGameResult(record: GameResultRecord): Promise<void>;
  savePersonalDeck(deck: PersonalDeck): Promise<void>;
  deletePersonalDeckOnly(deckId: string): Promise<void>;
  savePersonalNote(note: PersonalNote): Promise<void>;
  saveCustomVocab(entry: CustomLexicalEntry): Promise<void>;
  commitVocabularyImport(input: VocabularyImportCommit): Promise<VocabularyImportResult>;
  savePersonalText(text: SavedPersonalText): Promise<void>;
  deletePersonalText(id: string): Promise<void>;
  saveContentFlag(flag: ContentIssueFlag): Promise<void>;
  saveRecording(rec: SpokenRecording): Promise<void>;
  getRecordingsForEntity(entityId: string): Promise<SpokenRecording[]>;
  getAllRecordings(): Promise<SpokenRecording[]>;
  deleteRecording(id: string): Promise<void>;
  clearAllRecordings(): Promise<void>;
  exportCompleteBackup(contentVersion: string): Promise<KotobaBackupPayload>;
  restoreValidatedBackup(payload: KotobaBackupPayload): Promise<void>;
  resetAllData(): Promise<void>;
  subscribeCrossTabUpdates(handler: (msg: { type: string; targetId?: string }) => void): () => void;
}

/**
 * Default standalone repository delegating directly to Kotoba's existing
 * `kotoba-academy-db` IndexedDB database without altering schemas or keys.
 */
export function createStandaloneIndexedDbRepository(): KotobaLearnerRepository {
  return {
    backendKind: 'standalone-indexeddb',
    storageNamespace: 'kotoba-academy-db',
    loadFullState: loadFullLearnerState,
    savePreferences,
    commitReviewTransaction,
    undoReviewTransaction,
    recordAttemptOnly,
    upsertMemoryTarget,
    saveLessonProgress,
    saveStudySession,
    saveAssessment,
    saveGameResult,
    savePersonalDeck,
    deletePersonalDeckOnly,
    savePersonalNote,
    saveCustomVocab,
    commitVocabularyImport,
    savePersonalText,
    deletePersonalText,
    saveContentFlag,
    saveRecording,
    getRecordingsForEntity,
    getAllRecordings,
    deleteRecording,
    clearAllRecordings,
    exportCompleteBackup,
    restoreValidatedBackup,
    resetAllData: resetAllKotobaData,
    subscribeCrossTabUpdates,
  };
}

/**
 * Isolated in-memory repository for host previews, sandboxed embedding,
 * and deterministic automated integration tests (never touches IndexedDB).
 */
export function createInMemoryKotobaRepository(
  seed?: Partial<FullLearnerSnapshot> & { recordings?: SpokenRecording[] }
): KotobaLearnerRepository {
  let preferences: LearnerPreferences = seed?.preferences
    ? { ...createDefaultPreferences(), ...seed.preferences }
    : createDefaultPreferences();
  const memoryTargets = new Map<string, MemoryTarget>((seed?.memoryTargets || []).map((x) => [x.id, { ...x }]));
  const reviewEvents = new Map<string, ReviewEvent>((seed?.reviewEvents || []).map((x) => [x.eventId, { ...x }]));
  const exerciseAttempts = new Map<string, ExerciseAttempt>((seed?.exerciseAttempts || []).map((x) => [x.id, { ...x }]));
  const confusions = new Map<string, ConfusionRecord>((seed?.confusions || []).map((x) => [x.id, { ...x }]));
  const lessonProgress = new Map<string, LessonProgressRecord>((seed?.lessonProgress || []).map((x) => [x.lessonId, { ...x }]));
  const studySessions = new Map<string, StudySessionCheckpoint>((seed?.studySessions || []).map((x) => [x.sessionId, { ...x }]));
  const assessments = new Map<string, AssessmentRecord>((seed?.assessments || []).map((x) => [x.id, { ...x }]));
  const gameResults = new Map<string, GameResultRecord>((seed?.gameResults || []).map((x) => [x.id, { ...x }]));
  const personalDecks = new Map<string, PersonalDeck>((seed?.personalDecks || []).map((x) => [x.id, { ...x }]));
  const personalNotes = new Map<string, PersonalNote>((seed?.personalNotes || []).map((x) => [x.entityId, { ...x }]));
  const customVocab = new Map<string, CustomLexicalEntry>((seed?.customVocab || []).map((x) => [x.id, { ...x }]));
  const savedTexts = new Map<string, SavedPersonalText>((seed?.savedTexts || []).map((x) => [x.id, { ...x }]));
  const contentFlags = new Map<string, ContentIssueFlag>((seed?.contentFlags || []).map((x) => [x.id, { ...x }]));
  const recordings = new Map<string, SpokenRecording>((seed?.recordings || []).map((x) => [x.id, { ...x }]));

  if (personalDecks.size === 0) {
    const nowIso = new Date().toISOString();
    personalDecks.set('deck-inbox', {
      id: 'deck-inbox',
      name: 'Personal Inbox',
      description: 'Mined and bookmarked vocabulary saved for personal study.',
      tags: ['inbox'],
      itemIds: [],
      createdAt: nowIso,
      updatedAt: nowIso,
    });
  }

  const listeners = new Set<(msg: { type: string; targetId?: string }) => void>();
  const notify = (type: string, targetId?: string) => {
    for (const cb of listeners) cb({ type, targetId });
  };

  return {
    backendKind: 'in-memory',
    storageNamespace: 'kotoba-in-memory',

    async loadFullState(): Promise<FullLearnerSnapshot> {
      return {
        preferences: { ...preferences },
        memoryTargets: Array.from(memoryTargets.values()),
        reviewEvents: Array.from(reviewEvents.values()),
        exerciseAttempts: Array.from(exerciseAttempts.values()),
        confusions: Array.from(confusions.values()),
        lessonProgress: Array.from(lessonProgress.values()),
        studySessions: Array.from(studySessions.values()),
        assessments: Array.from(assessments.values()),
        gameResults: Array.from(gameResults.values()),
        personalDecks: Array.from(personalDecks.values()),
        personalNotes: Array.from(personalNotes.values()),
        customVocab: Array.from(customVocab.values()),
        savedTexts: Array.from(savedTexts.values()),
        contentFlags: Array.from(contentFlags.values()),
      };
    },

    async savePreferences(prefs) {
      preferences = { ...prefs, updatedAt: new Date().toISOString() };
      notify('preferences');
    },

    async commitReviewTransaction(params) {
      if (reviewEvents.has(params.reviewEvent.eventId)) {
        return { committed: false, duplicate: true };
      }
      const existing = memoryTargets.get(params.updatedTarget.id);
      if (existing && existing.revision !== params.expectedPrevRevision) {
        return { committed: false, staleConflict: true };
      }
      memoryTargets.set(params.updatedTarget.id, { ...params.updatedTarget });
      reviewEvents.set(params.reviewEvent.eventId, { ...params.reviewEvent });
      exerciseAttempts.set(params.attempt.id, { ...params.attempt });
      if (params.confusion) confusions.set(params.confusion.id, { ...params.confusion });
      if (params.sessionCheckpoint) studySessions.set(params.sessionCheckpoint.sessionId, { ...params.sessionCheckpoint });
      notify('review-committed', params.updatedTarget.id);
      return { committed: true };
    },

    async undoReviewTransaction(eventId) {
      const ev = reviewEvents.get(eventId);
      if (!ev) return { undone: false, reason: 'Review event not found.' };
      if (ev.undoneByEventId) return { undone: false, reason: 'Review event was already undone.' };
      const target = memoryTargets.get(ev.targetId);
      if (!target) return { undone: false, reason: 'Memory target not found.' };
      if (target.revision !== ev.nextRevision) {
        return { undone: false, reason: 'A newer review event has already updated this target.' };
      }
      const undoEventId = `undo-${eventId}-${Date.now()}`;
      memoryTargets.set(target.id, {
        ...target,
        card: ev.prevCard,
        revision: target.revision + 1,
        updatedAt: new Date().toISOString(),
        directSuccessCount: Math.max(0, target.directSuccessCount - (ev.rating !== 'Again' ? 1 : 0)),
        directFailureCount: Math.max(0, target.directFailureCount - (ev.rating === 'Again' ? 1 : 0)),
      });
      reviewEvents.set(eventId, { ...ev, undoneByEventId: undoEventId });
      notify('review-undone', target.id);
      return { undone: true };
    },

    async recordAttemptOnly(attempt, confusion) {
      exerciseAttempts.set(attempt.id, { ...attempt });
      if (confusion) confusions.set(confusion.id, { ...confusion });
    },

    async upsertMemoryTarget(target) {
      memoryTargets.set(target.id, { ...target });
      notify('target-updated', target.id);
    },

    async saveLessonProgress(record) {
      lessonProgress.set(record.lessonId, { ...record });
      notify('lesson-progress');
    },

    async saveStudySession(checkpoint) {
      studySessions.set(checkpoint.sessionId, { ...checkpoint });
    },

    async saveAssessment(record) {
      assessments.set(record.id, { ...record });
      notify('assessment');
    },

    async saveGameResult(record) {
      gameResults.set(record.id, { ...record });
    },

    async savePersonalDeck(deck) {
      personalDecks.set(deck.id, { ...deck });
      notify('deck');
    },

    async deletePersonalDeckOnly(deckId) {
      personalDecks.delete(deckId);
      notify('deck');
    },

    async savePersonalNote(note) {
      personalNotes.set(note.entityId, { ...note });
    },

    async saveCustomVocab(entry) {
      customVocab.set(entry.id, { ...entry });
    },

    async commitVocabularyImport(input) {
      const result=prepareVocabularyImport(input,personalDecks.get(input.deckId),[...customVocab.values()],[...memoryTargets.values()]);
      personalDecks.set(result.deck.id,result.deck);
      for(const entry of result.customEntries)customVocab.set(entry.id,entry);
      for(const target of result.targets)memoryTargets.set(target.id,target);
      notify('deck');
      return result;
    },

    async savePersonalText(text) {
      savedTexts.set(text.id, { ...text });
    },

    async deletePersonalText(id) {
      savedTexts.delete(id);
    },

    async saveContentFlag(flag) {
      contentFlags.set(flag.id, { ...flag });
    },

    async saveRecording(rec) {
      recordings.set(rec.id, { ...rec });
    },

    async getRecordingsForEntity(entityId) {
      return Array.from(recordings.values()).filter((r) => r.entityId === entityId);
    },

    async getAllRecordings() {
      return Array.from(recordings.values());
    },

    async deleteRecording(id) {
      recordings.delete(id);
    },

    async clearAllRecordings() {
      recordings.clear();
    },

    async exportCompleteBackup(contentVersion) {
      const snap = await this.loadFullState();
      return {
        meta: {
          appId: 'kotoba',
          backupFormatVersion: BACKUP_FORMAT_VERSION,
          learnerSchemaVersion: LEARNER_SCHEMA_VERSION,
          contentVersion,
          schedulerVersion: SCHEDULER_VERSION,
          exportedAt: new Date().toISOString(),
          includesVoiceRecordings: false,
        },
        data: {
          preferences: snap.preferences,
          memoryTargets: snap.memoryTargets,
          reviewEvents: snap.reviewEvents,
          exerciseAttempts: snap.exerciseAttempts,
          confusions: snap.confusions,
          lessonProgress: snap.lessonProgress,
          studySessions: snap.studySessions,
          assessments: snap.assessments,
          gameResults: snap.gameResults,
          personalDecks: snap.personalDecks,
          personalNotes: snap.personalNotes,
          customVocab: snap.customVocab,
          savedTexts: snap.savedTexts,
        },
      };
    },

    async restoreValidatedBackup(payload) {
      memoryTargets.clear();
      reviewEvents.clear();
      exerciseAttempts.clear();
      confusions.clear();
      lessonProgress.clear();
      studySessions.clear();
      assessments.clear();
      gameResults.clear();
      personalDecks.clear();
      personalNotes.clear();
      customVocab.clear();
      savedTexts.clear();
      if (payload.data.preferences) {
        preferences = { ...createDefaultPreferences(), ...payload.data.preferences, id: 'default' };
      }
      for (const x of payload.data.memoryTargets) memoryTargets.set(x.id, x);
      for (const x of payload.data.reviewEvents) reviewEvents.set(x.eventId, x);
      for (const x of payload.data.exerciseAttempts) exerciseAttempts.set(x.id, x);
      for (const x of payload.data.confusions) confusions.set(x.id, x);
      for (const x of payload.data.lessonProgress) lessonProgress.set(x.lessonId, x);
      for (const x of payload.data.studySessions) studySessions.set(x.sessionId, x);
      for (const x of payload.data.assessments) assessments.set(x.id, x);
      for (const x of payload.data.gameResults) gameResults.set(x.id, x);
      for (const x of payload.data.personalDecks) personalDecks.set(x.id, x);
      for (const x of payload.data.personalNotes) personalNotes.set(x.entityId, x);
      for (const x of payload.data.customVocab) customVocab.set(x.id, x);
      for (const x of payload.data.savedTexts) savedTexts.set(x.id, x);
      notify('backup-restored');
    },

    async resetAllData() {
      preferences = createDefaultPreferences();
      memoryTargets.clear();
      reviewEvents.clear();
      exerciseAttempts.clear();
      confusions.clear();
      lessonProgress.clear();
      studySessions.clear();
      assessments.clear();
      gameResults.clear();
      personalDecks.clear();
      personalNotes.clear();
      customVocab.clear();
      savedTexts.clear();
      contentFlags.clear();
      recordings.clear();
      notify('reset');
    },

    subscribeCrossTabUpdates(handler) {
      listeners.add(handler);
      return () => {
        listeners.delete(handler);
      };
    },
  };
}
