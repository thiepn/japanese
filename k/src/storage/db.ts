import { prepareVocabularyImport, type VocabularyImportCommit } from './vocabImport';
import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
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
import { BACKUP_FORMAT_VERSION, LEARNER_SCHEMA_VERSION, type KotobaBackupPayload } from '../engine/backup';
import { SCHEDULER_VERSION } from '../engine/fsrsEngine';

export const KOTOBA_DB_NAME = 'kotoba-academy-db';
export const KOTOBA_DB_VERSION = 1;
const SYNC_CHANNEL_NAME = 'kotoba-academy-sync';

interface KotobaDBSchema extends DBSchema {
  preferences: { key: 'default'; value: LearnerPreferences };
  memoryTargets: {
    key: string;
    value: MemoryTarget;
    indexes: { 'by-entity': string; 'by-due': string; 'by-type': string };
  };
  reviewEvents: {
    key: string;
    value: ReviewEvent;
    indexes: { 'by-target': string; 'by-date': string; 'by-session': string };
  };
  exerciseAttempts: {
    key: string;
    value: ExerciseAttempt;
    indexes: { 'by-entity': string; 'by-date': string };
  };
  confusions: { key: string; value: ConfusionRecord };
  lessonProgress: { key: string; value: LessonProgressRecord; indexes: { 'by-level': string } };
  studySessions: { key: string; value: StudySessionCheckpoint };
  assessments: { key: string; value: AssessmentRecord };
  gameResults: { key: string; value: GameResultRecord };
  personalDecks: { key: string; value: PersonalDeck };
  personalNotes: { key: string; value: PersonalNote };
  customVocab: { key: string; value: CustomLexicalEntry };
  savedTexts: { key: string; value: SavedPersonalText };
  recordings: { key: string; value: SpokenRecording; indexes: { 'by-entity': string } };
  contentFlags: { key: string; value: ContentIssueFlag };
}

export function createDefaultPreferences(): LearnerPreferences {
  return {
    id: 'default',
    onboardingCompleted: false,
    uiLanguage: 'en',
    learningLanguage: 'both',
    theme: 'light',
    jpTextScale: 1.0,
    selectedLevel: 'A1',
    selectedKanjiBand: 'A1',
    learningProfile: 'balanced',
    dailyStudyMinutes: 15,
    maxNewVocabPerDay: 10,
    maxNewKanjiPerDay: 4,
    maxReviewsPerDay: 80,
    desiredRetention: 0.9,
    furiganaMode: 'unfamiliar',
    showRomaji: false,
    hanjaBridgeEnabled: true,
    hanjaAssistanceLevel: 'full',
    handwritingEnabled: false, // Disabled from required learning by default (§45)
    timedPracticeEnabled: false,
    audioAutoplay: false,
    audioSpeed: 1.0,
    audioVolume: 1.0,
    mascotEnabled: true,
    mascotAnimations: true,
    gamificationEnabled: true,
    soundEffectsEnabled: false,
    goals: [
      {
        id: 'goal-daily-15',
        kind: 'daily-minutes',
        title: '15 min daily honest recall',
        targetValue: 15,
        active: true,
      },
    ],
    restDays: [],
    autoImeEnabled: true,
    recentLookups: [],
    updatedAt: new Date().toISOString(),
  };
}

let dbPromise: Promise<IDBPDatabase<KotobaDBSchema>> | null = null;
let syncChannel: BroadcastChannel | null = null;

function getSyncChannel(): BroadcastChannel | null {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return null;
  if (!syncChannel) {
    syncChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
  }
  return syncChannel;
}

export function subscribeCrossTabUpdates(handler: (msg: { type: string; targetId?: string }) => void): () => void {
  const ch = getSyncChannel();
  if (!ch) return () => {};
  const listener = (ev: MessageEvent) => {
    if (ev.data && typeof ev.data.type === 'string') {
      handler(ev.data);
    }
  };
  ch.addEventListener('message', listener);
  return () => ch.removeEventListener('message', listener);
}

function broadcastUpdate(type: string, targetId?: string) {
  try {
    getSyncChannel()?.postMessage({ type, targetId, ts: Date.now() });
  } catch {
    // Ignore broadcast failures in restricted contexts
  }
}

export async function getKotobaDB(): Promise<IDBPDatabase<KotobaDBSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<KotobaDBSchema>(KOTOBA_DB_NAME, KOTOBA_DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('preferences')) {
          db.createObjectStore('preferences', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('memoryTargets')) {
          const store = db.createObjectStore('memoryTargets', { keyPath: 'id' });
          store.createIndex('by-entity', 'entityId');
          store.createIndex('by-due', 'card.due');
          store.createIndex('by-type', 'entityType');
        }
        if (!db.objectStoreNames.contains('reviewEvents')) {
          const store = db.createObjectStore('reviewEvents', { keyPath: 'eventId' });
          store.createIndex('by-target', 'targetId');
          store.createIndex('by-date', 'localDate');
          store.createIndex('by-session', 'sessionId');
        }
        if (!db.objectStoreNames.contains('exerciseAttempts')) {
          const store = db.createObjectStore('exerciseAttempts', { keyPath: 'id' });
          store.createIndex('by-entity', 'entityId');
          store.createIndex('by-date', 'localDate');
        }
        if (!db.objectStoreNames.contains('confusions')) {
          db.createObjectStore('confusions', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('lessonProgress')) {
          const store = db.createObjectStore('lessonProgress', { keyPath: 'lessonId' });
          store.createIndex('by-level', 'level');
        }
        if (!db.objectStoreNames.contains('studySessions')) {
          db.createObjectStore('studySessions', { keyPath: 'sessionId' });
        }
        if (!db.objectStoreNames.contains('assessments')) {
          db.createObjectStore('assessments', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('gameResults')) {
          db.createObjectStore('gameResults', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('personalDecks')) {
          db.createObjectStore('personalDecks', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('personalNotes')) {
          db.createObjectStore('personalNotes', { keyPath: 'entityId' });
        }
        if (!db.objectStoreNames.contains('customVocab')) {
          db.createObjectStore('customVocab', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('savedTexts')) {
          db.createObjectStore('savedTexts', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('recordings')) {
          const store = db.createObjectStore('recordings', { keyPath: 'id' });
          store.createIndex('by-entity', 'entityId');
        }
        if (!db.objectStoreNames.contains('contentFlags')) {
          db.createObjectStore('contentFlags', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export interface FullLearnerSnapshot {
  preferences: LearnerPreferences;
  memoryTargets: MemoryTarget[];
  reviewEvents: ReviewEvent[];
  exerciseAttempts: ExerciseAttempt[];
  confusions: ConfusionRecord[];
  lessonProgress: LessonProgressRecord[];
  studySessions: StudySessionCheckpoint[];
  assessments: AssessmentRecord[];
  gameResults: GameResultRecord[];
  personalDecks: PersonalDeck[];
  personalNotes: PersonalNote[];
  customVocab: CustomLexicalEntry[];
  savedTexts: SavedPersonalText[];
  contentFlags: ContentIssueFlag[];
}

export async function loadFullLearnerState(): Promise<FullLearnerSnapshot> {
  const db = await getKotobaDB();
  const [
    pref,
    memoryTargets,
    reviewEvents,
    exerciseAttempts,
    confusions,
    lessonProgress,
    studySessions,
    assessments,
    gameResults,
    personalDecks,
    personalNotes,
    customVocab,
    savedTexts,
    contentFlags,
  ] = await Promise.all([
    db.get('preferences', 'default'),
    db.getAll('memoryTargets'),
    db.getAll('reviewEvents'),
    db.getAll('exerciseAttempts'),
    db.getAll('confusions'),
    db.getAll('lessonProgress'),
    db.getAll('studySessions'),
    db.getAll('assessments'),
    db.getAll('gameResults'),
    db.getAll('personalDecks'),
    db.getAll('personalNotes'),
    db.getAll('customVocab'),
    db.getAll('savedTexts'),
    db.getAll('contentFlags'),
  ]);

  let preferences = pref;
  if (!preferences) {
    preferences = createDefaultPreferences();
    await db.put('preferences', preferences);
  }
  // Ensure default "Personal Inbox" deck exists
  let decks = personalDecks;
  if (decks.length === 0) {
    const inbox: PersonalDeck = {
      id: 'deck-inbox',
      name: 'Personal Inbox',
      description: 'Mined and bookmarked vocabulary saved for personal study.',
      tags: ['inbox'],
      itemIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await db.put('personalDecks', inbox);
    decks = [inbox];
  }

  return {
    preferences,
    memoryTargets,
    reviewEvents,
    exerciseAttempts,
    confusions,
    lessonProgress,
    studySessions,
    assessments,
    gameResults,
    personalDecks: decks,
    personalNotes,
    customVocab,
    savedTexts,
    contentFlags,
  };
}

export async function savePreferences(prefs: LearnerPreferences): Promise<void> {
  const db = await getKotobaDB();
  await db.put('preferences', { ...prefs, updatedAt: new Date().toISOString() });
  broadcastUpdate('preferences');
}

/**
 * Atomic, idempotent, optimistic-revision-checked transactional review commit (§124-125).
 * Prevents duplicate event submission, stale multi-tab overwrites, and partial writes.
 */
export async function commitReviewTransaction(params: {
  updatedTarget: MemoryTarget;
  expectedPrevRevision: number;
  reviewEvent: ReviewEvent;
  attempt: ExerciseAttempt;
  confusion?: ConfusionRecord;
  sessionCheckpoint?: StudySessionCheckpoint;
}): Promise<{ committed: boolean; duplicate?: boolean; staleConflict?: boolean }> {
  const db = await getKotobaDB();
  const storeNames: (keyof KotobaDBSchema)[] = [
    'memoryTargets',
    'reviewEvents',
    'exerciseAttempts',
    'confusions',
    'studySessions',
  ];
  const tx = db.transaction(storeNames as ('memoryTargets' | 'reviewEvents' | 'exerciseAttempts' | 'confusions' | 'studySessions')[], 'readwrite');

  // 1. Idempotency check via unique eventId
  const existingEvent = await tx.objectStore('reviewEvents').get(params.reviewEvent.eventId);
  if (existingEvent) {
    await tx.done;
    return { committed: false, duplicate: true };
  }

  // 2. Optimistic revision check for multi-tab safety
  const currentTarget = await tx.objectStore('memoryTargets').get(params.updatedTarget.id);
  if (currentTarget && currentTarget.revision !== params.expectedPrevRevision) {
    tx.abort();
    return { committed: false, staleConflict: true };
  }

  await tx.objectStore('memoryTargets').put(params.updatedTarget);
  await tx.objectStore('reviewEvents').put(params.reviewEvent);
  await tx.objectStore('exerciseAttempts').put(params.attempt);
  if (params.confusion) {
    await tx.objectStore('confusions').put(params.confusion);
  }
  if (params.sessionCheckpoint) {
    await tx.objectStore('studySessions').put(params.sessionCheckpoint);
  }

  await tx.done;
  broadcastUpdate('review-committed', params.updatedTarget.id);
  return { committed: true };
}

/**
 * Safe transactional undo (§66, §125).
 * Restores previous card state ONLY if no newer consequential event has superseded this target revision.
 */
export async function undoReviewTransaction(eventId: string): Promise<{ undone: boolean; reason?: string }> {
  const db = await getKotobaDB();
  const tx = db.transaction(['memoryTargets', 'reviewEvents'], 'readwrite');
  const ev = await tx.objectStore('reviewEvents').get(eventId);
  if (!ev) {
    await tx.done;
    return { undone: false, reason: 'Review event not found.' };
  }
  if (ev.undoneByEventId) {
    await tx.done;
    return { undone: false, reason: 'Review event was already undone.' };
  }
  const target = await tx.objectStore('memoryTargets').get(ev.targetId);
  if (!target) {
    await tx.done;
    return { undone: false, reason: 'Memory target not found.' };
  }
  if (target.revision !== ev.nextRevision) {
    await tx.done;
    return {
      undone: false,
      reason: 'A newer review event has already updated this target (possibly in another tab). Undo blocked to protect history.',
    };
  }

  const undoEventId = `undo-${eventId}-${Date.now()}`;
  const restoredTarget: MemoryTarget = {
    ...target,
    card: ev.prevCard,
    revision: target.revision + 1,
    updatedAt: new Date().toISOString(),
    directSuccessCount: Math.max(0, target.directSuccessCount - (ev.rating !== 'Again' ? 1 : 0)),
    directFailureCount: Math.max(0, target.directFailureCount - (ev.rating === 'Again' ? 1 : 0)),
  };

  await tx.objectStore('memoryTargets').put(restoredTarget);
  await tx.objectStore('reviewEvents').put({ ...ev, undoneByEventId: undoEventId });
  await tx.done;
  broadcastUpdate('review-undone', target.id);
  return { undone: true };
}

export async function recordAttemptOnly(attempt: ExerciseAttempt, confusion?: ConfusionRecord): Promise<void> {
  const db = await getKotobaDB();
  const tx = db.transaction(['exerciseAttempts', 'confusions'], 'readwrite');
  await tx.objectStore('exerciseAttempts').put(attempt);
  if (confusion) {
    await tx.objectStore('confusions').put(confusion);
  }
  await tx.done;
}

export async function upsertMemoryTarget(target: MemoryTarget): Promise<void> {
  const db = await getKotobaDB();
  await db.put('memoryTargets', target);
  broadcastUpdate('target-updated', target.id);
}

export async function saveLessonProgress(record: LessonProgressRecord): Promise<void> {
  const db = await getKotobaDB();
  await db.put('lessonProgress', record);
  broadcastUpdate('lesson-progress');
}

export async function saveStudySession(checkpoint: StudySessionCheckpoint): Promise<void> {
  const db = await getKotobaDB();
  await db.put('studySessions', checkpoint);
}

export async function saveAssessment(record: AssessmentRecord): Promise<void> {
  const db = await getKotobaDB();
  await db.put('assessments', record);
  broadcastUpdate('assessment');
}

export async function saveGameResult(record: GameResultRecord): Promise<void> {
  const db = await getKotobaDB();
  await db.put('gameResults', record);
}

export async function savePersonalDeck(deck: PersonalDeck): Promise<void> {
  const db = await getKotobaDB();
  await db.put('personalDecks', deck);
  broadcastUpdate('deck');
}

/**
 * Deletes only the deck membership container — NEVER deletes shared canonical review history (§108, §128).
 */
export async function deletePersonalDeckOnly(deckId: string): Promise<void> {
  const db = await getKotobaDB();
  await db.delete('personalDecks', deckId);
  broadcastUpdate('deck');
}

export async function savePersonalNote(note: PersonalNote): Promise<void> {
  const db = await getKotobaDB();
  await db.put('personalNotes', note);
}

export async function saveCustomVocab(entry: CustomLexicalEntry): Promise<void> {
  const db = await getKotobaDB();
  await db.put('customVocab', entry);
}

/** Commit the custom entries, membership and optional new review targets together. */
export async function commitVocabularyImport(input: VocabularyImportCommit) {
  const db = await getKotobaDB();
  const tx = db.transaction(['personalDecks','customVocab','memoryTargets'], 'readwrite');
  try {
    const [deck,custom,targets] = await Promise.all([tx.objectStore('personalDecks').get(input.deckId),tx.objectStore('customVocab').getAll(),tx.objectStore('memoryTargets').getAll()]);
    const result = prepareVocabularyImport(input,deck,custom,targets);
    await tx.objectStore('personalDecks').put(result.deck);
    for (const entry of result.customEntries) await tx.objectStore('customVocab').put(entry);
    for (const target of result.targets) await tx.objectStore('memoryTargets').put(target);
    await tx.done;
    broadcastUpdate('deck');
    return result;
  } catch (error) { try { tx.abort(); } catch {} await tx.done.catch(()=>{}); throw error; }
}

export async function savePersonalText(text: SavedPersonalText): Promise<void> {
  const db = await getKotobaDB();
  await db.put('savedTexts', text);
}

export async function deletePersonalText(id: string): Promise<void> {
  const db = await getKotobaDB();
  await db.delete('savedTexts', id);
}

export async function saveContentFlag(flag: ContentIssueFlag): Promise<void> {
  const db = await getKotobaDB();
  await db.put('contentFlags', flag);
}

export async function saveRecording(rec: SpokenRecording): Promise<void> {
  const db = await getKotobaDB();
  await db.put('recordings', rec);
}

export async function getRecordingsForEntity(entityId: string): Promise<SpokenRecording[]> {
  const db = await getKotobaDB();
  return db.getAllFromIndex('recordings', 'by-entity', entityId);
}

export async function getAllRecordings(): Promise<SpokenRecording[]> {
  const db = await getKotobaDB();
  return db.getAll('recordings');
}

export async function deleteRecording(id: string): Promise<void> {
  const db = await getKotobaDB();
  await db.delete('recordings', id);
}

export async function clearAllRecordings(): Promise<void> {
  const db = await getKotobaDB();
  await db.clear('recordings');
}

export async function exportCompleteBackup(contentVersion: string): Promise<KotobaBackupPayload> {
  const snap = await loadFullLearnerState();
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
}

/**
 * Atomic safe replacement restoration from a validated backup (§127).
 */
export async function restoreValidatedBackup(payload: KotobaBackupPayload): Promise<void> {
  const db = await getKotobaDB();
  const stores = [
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
  ] as const;

  const tx = db.transaction([...stores], 'readwrite');
  for (const s of stores) {
    await tx.objectStore(s).clear();
  }
  if (payload.data.preferences) {
    await tx.objectStore('preferences').put({ ...createDefaultPreferences(), ...payload.data.preferences, id: 'default' });
  }
  for (const x of payload.data.memoryTargets) await tx.objectStore('memoryTargets').put(x);
  for (const x of payload.data.reviewEvents) await tx.objectStore('reviewEvents').put(x);
  for (const x of payload.data.exerciseAttempts) await tx.objectStore('exerciseAttempts').put(x);
  for (const x of payload.data.confusions) await tx.objectStore('confusions').put(x);
  for (const x of payload.data.lessonProgress) await tx.objectStore('lessonProgress').put(x);
  for (const x of payload.data.studySessions) await tx.objectStore('studySessions').put(x);
  for (const x of payload.data.assessments) await tx.objectStore('assessments').put(x);
  for (const x of payload.data.gameResults) await tx.objectStore('gameResults').put(x);
  for (const x of payload.data.personalDecks) await tx.objectStore('personalDecks').put(x);
  for (const x of payload.data.personalNotes) await tx.objectStore('personalNotes').put(x);
  for (const x of payload.data.customVocab) await tx.objectStore('customVocab').put(x);
  for (const x of payload.data.savedTexts) await tx.objectStore('savedTexts').put(x);

  await tx.done;
  broadcastUpdate('backup-restored');
}

/**
 * Resets ONLY Kotoba's local IndexedDB database — never touches other THIEPN apps (§128).
 */
export async function resetAllKotobaData(): Promise<void> {
  const db = await getKotobaDB();
  const stores = [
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
  ] as const;
  const tx = db.transaction([...stores], 'readwrite');
  for (const s of stores) {
    await tx.objectStore(s).clear();
  }
  await tx.done;
  broadcastUpdate('reset');
}
