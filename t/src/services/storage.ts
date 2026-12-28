import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  CURRICULUM_VERSION,
  ESSENTIAL_EXTENDED_KATAKANA,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import { DEFAULT_COMPANION_CONFIG, normalizeCompanionConfig } from '../data/ecosystem';
import {
  createEmptyHubWorkspace,
  DEFAULT_HUB_WIDGETS,
  normalizeHubWidgets,
  normalizeHubWorkspace,
} from '../engine/hubWorkspace';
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
  ProgressSummaryContractV1,
  ReviewEvent,
  SessionCheckpoint,
} from '../domain/types';
import { computeObjectiveReadiness } from '../engine/assessments';
import { isTargetDue, isTargetOverdue } from '../engine/fsrsEngine';
import { buildDailyRecommendation } from '../engine/planner';

export const APP_IDENTITY = 'thiepn-japanese' as const;
export const DB_NAME = 'thiepn_japanese_db_v1';
export const DB_VERSION = 3;
export const LEARNER_SCHEMA_VERSION = 1;
const SYNC_CHANNEL_NAME = 'thiepn-japanese-tab-sync-v1';

export const DEFAULT_SETTINGS: LearnerSettings = {
  locale: 'en',
  translationDisplay: 'en',
  romanizationPreference: 'new_only',
  showHangulCues: false,
  preferredPath: 'hiragana-first',
  dailyGoalMinutes: 10,
  newItemsPerSession: 5,
  reviewLimitPerSession: 20,
  desiredRetention: 0.9,
  includeHandwriting: false,
  enableTimedActivities: true,
  autoplayAudio: false,
  audioSpeed: 0.9,
  audioVolume: 0.9,
  preferredVoiceUri: '',
  theme: 'system',
  textSize: 'normal',
  mascotMode: 'full',
  gamificationEnabled: true,
  soundEffectsEnabled: false,
  reducedMotion: false,
  onboardingCompleted: false,
  selectedGoalId: 'from_zero',
  companionConfig: DEFAULT_COMPANION_CONFIG,
  hubWidgets: DEFAULT_HUB_WIDGETS,
};

export interface LearnerStateSnapshot {
  revision: number;
  settings: LearnerSettings;
  lessons: Record<string, LessonProgressRecord>;
  targets: Record<string, MemoryTargetState>;
  reviewEvents: ReviewEvent[];
  attempts: AttemptEvidence[];
  confusions: Record<string, ConfusionPairStat>;
  sessions: CompletedSessionRecord[];
  activeCheckpoint: SessionCheckpoint | null;
  assessments: AssessmentRecord[];
  games: GameRecord[];
  bookmarks: string[];
  notes: Record<string, string>;
  dailyRoutineByDate: Record<string, DailyRoutineEntry>;
  hubWorkspace: HubWorkspaceState;
  storageStatus: 'indexeddb' | 'memory_fallback';
  storageError?: string;
}

interface ThiepnJapaneseDB extends DBSchema {
  meta: { key: string; value: { key: string; revision: number; schemaVersion: number; contentVersion: string; updatedAt: string } };
  settings: { key: string; value: LearnerSettings };
  lessons: { key: string; value: LessonProgressRecord };
  targets: { key: string; value: MemoryTargetState };
  reviewEvents: { key: string; value: ReviewEvent };
  attempts: { key: string; value: AttemptEvidence };
  confusions: { key: string; value: ConfusionPairStat };
  sessions: { key: string; value: CompletedSessionRecord };
  checkpoints: { key: string; value: SessionCheckpoint };
  assessments: { key: string; value: AssessmentRecord };
  games: { key: string; value: GameRecord };
  bookmarks: { key: string; value: { kanaId: string; createdAt: string } };
  notes: { key: string; value: { kanaId: string; text: string; updatedAt: string } };
  recordings: { key: string; value: PersonalRecording };
  routineLogs: { key: string; value: DailyRoutineEntry };
  hubWorkspace: { key: string; value: HubWorkspaceState };
}

let dbPromise: Promise<IDBPDatabase<ThiepnJapaneseDB>> | null = null;
let broadcastChannel: BroadcastChannel | null = null;

function getChannel(): BroadcastChannel | null {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return null;
  if (!broadcastChannel) {
    try {
      broadcastChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
    } catch {
      return null;
    }
  }
  return broadcastChannel;
}

export function subscribeToTabSync(onChange: () => void): () => void {
  const ch = getChannel();
  if (!ch) return () => {};
  const handler = (ev: MessageEvent) => {
    if (ev.data?.appId === APP_IDENTITY) onChange();
  };
  ch.addEventListener('message', handler);
  return () => ch.removeEventListener('message', handler);
}

function notifyOtherTabs(revision: number) {
  const ch = getChannel();
  if (ch) {
    try {
      ch.postMessage({ appId: APP_IDENTITY, revision, at: Date.now() });
    } catch {
      // ignore closed channel
    }
  }
}

export async function getDatabase(): Promise<IDBPDatabase<ThiepnJapaneseDB>> {
  if (!dbPromise) {
    dbPromise = openDB<ThiepnJapaneseDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings');
        if (!db.objectStoreNames.contains('lessons')) db.createObjectStore('lessons', { keyPath: 'lessonId' });
        if (!db.objectStoreNames.contains('targets')) db.createObjectStore('targets', { keyPath: 'targetId' });
        if (!db.objectStoreNames.contains('reviewEvents')) db.createObjectStore('reviewEvents', { keyPath: 'eventId' });
        if (!db.objectStoreNames.contains('attempts')) db.createObjectStore('attempts', { keyPath: 'attemptId' });
        if (!db.objectStoreNames.contains('confusions')) db.createObjectStore('confusions', { keyPath: 'pairKey' });
        if (!db.objectStoreNames.contains('sessions')) db.createObjectStore('sessions', { keyPath: 'sessionId' });
        if (!db.objectStoreNames.contains('checkpoints')) db.createObjectStore('checkpoints', { keyPath: 'sessionId' });
        if (!db.objectStoreNames.contains('assessments')) db.createObjectStore('assessments', { keyPath: 'assessmentId' });
        if (!db.objectStoreNames.contains('games')) db.createObjectStore('games', { keyPath: 'recordId' });
        if (!db.objectStoreNames.contains('bookmarks')) db.createObjectStore('bookmarks', { keyPath: 'kanaId' });
        if (!db.objectStoreNames.contains('notes')) db.createObjectStore('notes', { keyPath: 'kanaId' });
        if (!db.objectStoreNames.contains('recordings')) db.createObjectStore('recordings', { keyPath: 'recordingId' });
        if (!db.objectStoreNames.contains('routineLogs')) db.createObjectStore('routineLogs', { keyPath: 'localDate' });
        if (!db.objectStoreNames.contains('hubWorkspace')) db.createObjectStore('hubWorkspace');
      },
    });
  }
  return dbPromise;
}

export function createEmptySnapshot(storageStatus: 'indexeddb' | 'memory_fallback' = 'indexeddb', storageError?: string): LearnerStateSnapshot {
  return {
    revision: 0,
    settings: {
      ...DEFAULT_SETTINGS,
      companionConfig: normalizeCompanionConfig(DEFAULT_SETTINGS.companionConfig),
      hubWidgets: normalizeHubWidgets(DEFAULT_SETTINGS.hubWidgets),
    },
    lessons: {},
    targets: {},
    reviewEvents: [],
    attempts: [],
    confusions: {},
    sessions: [],
    activeCheckpoint: null,
    assessments: [],
    games: [],
    bookmarks: [],
    notes: {},
    dailyRoutineByDate: {},
    hubWorkspace: createEmptyHubWorkspace(),
    storageStatus,
    storageError,
  };
}

export async function loadLearnerState(): Promise<LearnerStateSnapshot> {
  if (typeof indexedDB === 'undefined') {
    return createEmptySnapshot('memory_fallback', 'IndexedDB is unavailable in this environment.');
  }
  try {
    const db = await getDatabase();
    const tx = db.transaction(
      ['meta', 'settings', 'lessons', 'targets', 'reviewEvents', 'attempts', 'confusions', 'sessions', 'checkpoints', 'assessments', 'games', 'bookmarks', 'notes', 'routineLogs', 'hubWorkspace'],
      'readonly'
    );
    const [
      metaRow,
      settingsRow,
      lessonsArr,
      targetsArr,
      reviewEvents,
      attempts,
      confusionsArr,
      sessions,
      checkpoints,
      assessments,
      games,
      bookmarksArr,
      notesArr,
      routineArr,
      hubWorkspaceRow,
    ] = await Promise.all([
      tx.objectStore('meta').get('root'),
      tx.objectStore('settings').get('current'),
      tx.objectStore('lessons').getAll(),
      tx.objectStore('targets').getAll(),
      tx.objectStore('reviewEvents').getAll(),
      tx.objectStore('attempts').getAll(),
      tx.objectStore('confusions').getAll(),
      tx.objectStore('sessions').getAll(),
      tx.objectStore('checkpoints').getAll(),
      tx.objectStore('assessments').getAll(),
      tx.objectStore('games').getAll(),
      tx.objectStore('bookmarks').getAll(),
      tx.objectStore('notes').getAll(),
      tx.objectStore('routineLogs').getAll(),
      tx.objectStore('hubWorkspace').get('current'),
    ]);
    await tx.done;

    const latestCheckpoint = checkpoints.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? null;

    return {
      revision: metaRow?.revision ?? 0,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(settingsRow ?? {}),
        companionConfig: normalizeCompanionConfig(settingsRow?.companionConfig),
        hubWidgets: normalizeHubWidgets(settingsRow?.hubWidgets),
      },
      lessons: Object.fromEntries(lessonsArr.map((l) => [l.lessonId, l])),
      targets: Object.fromEntries(targetsArr.map((t) => [t.targetId, t])),
      reviewEvents: reviewEvents.sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt)),
      attempts: attempts.sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, 1500),
      confusions: Object.fromEntries(confusionsArr.map((c) => [c.pairKey, c])),
      sessions: sessions.sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
      activeCheckpoint: latestCheckpoint,
      assessments: assessments.sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
      games: games.sort((a, b) => b.playedAt.localeCompare(a.playedAt)),
      bookmarks: bookmarksArr.map((b) => b.kanaId),
      notes: Object.fromEntries(notesArr.map((n) => [n.kanaId, n.text])),
      dailyRoutineByDate: Object.fromEntries(routineArr.map((r) => [r.localDate, r])),
      hubWorkspace: normalizeHubWorkspace(hubWorkspaceRow),
      storageStatus: 'indexeddb',
    };
  } catch (err) {
    return createEmptySnapshot(
      'memory_fallback',
      err instanceof Error ? err.message : 'Local browser storage could not be opened.'
    );
  }
}

async function bumpMeta(tx: { objectStore: (name: 'meta') => { get: (k: string) => Promise<{ revision: number } | undefined>; put: (v: unknown) => Promise<unknown> } }): Promise<number> {
  const store = tx.objectStore('meta');
  const prev = await store.get('root');
  const nextRev = (prev?.revision ?? 0) + 1;
  await store.put({
    key: 'root',
    revision: nextRev,
    schemaVersion: LEARNER_SCHEMA_VERSION,
    contentVersion: CURRICULUM_VERSION,
    updatedAt: new Date().toISOString(),
  });
  return nextRev;
}

export async function saveSettingsTx(settings: LearnerSettings): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['settings', 'meta'], 'readwrite');
  await tx.objectStore('settings').put(settings, 'current');
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveRoutineEntryTx(entry: DailyRoutineEntry): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['routineLogs', 'meta'], 'readwrite');
  await tx.objectStore('routineLogs').put(entry);
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveHubWorkspaceTx(workspace: HubWorkspaceState): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['hubWorkspace', 'meta'], 'readwrite');
  await tx.objectStore('hubWorkspace').put(workspace, 'current');
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

/**
 * Transactional review commit (Section 54):
 * Atomically writes target state, review event (with duplicate eventId protection),
 * attempt evidence, confusion pair update, and session checkpoint in ONE IndexedDB transaction.
 */
export async function commitReviewTransaction(params: {
  target?: MemoryTargetState;
  reviewEvent?: ReviewEvent;
  attempt: AttemptEvidence;
  confusionUpdate?: ConfusionPairStat;
  checkpoint?: SessionCheckpoint;
}): Promise<{ committed: boolean; duplicateSkipped: boolean; revision: number }> {
  const db = await getDatabase();
  const tx = db.transaction(
    ['targets', 'reviewEvents', 'attempts', 'confusions', 'checkpoints', 'meta'],
    'readwrite'
  );

  // Duplicate protection: if this logical review eventId was already committed, do not apply twice!
  if (params.reviewEvent) {
    const existing = await tx.objectStore('reviewEvents').get(params.reviewEvent.eventId);
    if (existing) {
      await tx.done;
      return { committed: false, duplicateSkipped: true, revision: 0 };
    }
    await tx.objectStore('reviewEvents').put(params.reviewEvent);
  }

  if (params.target) {
    await tx.objectStore('targets').put(params.target);
  }
  await tx.objectStore('attempts').put(params.attempt);

  if (params.confusionUpdate) {
    await tx.objectStore('confusions').put(params.confusionUpdate);
  }
  if (params.checkpoint) {
    await tx.objectStore('checkpoints').put(params.checkpoint);
  }

  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
  return { committed: true, duplicateSkipped: false, revision: rev };
}

export async function commitUndoTransaction(params: {
  restoredTarget: MemoryTargetState;
  reversedEvent: ReviewEvent;
}): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['targets', 'reviewEvents', 'meta'], 'readwrite');
  await tx.objectStore('targets').put(params.restoredTarget);
  await tx.objectStore('reviewEvents').put(params.reversedEvent);
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveTargetTx(target: MemoryTargetState): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['targets', 'meta'], 'readwrite');
  await tx.objectStore('targets').put(target);
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveCheckpointTx(
  checkpoint: SessionCheckpoint | null,
  removeSessionId?: string,
  clearOthers = false
): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['checkpoints', 'meta'], 'readwrite');
  if (clearOthers) {
    await tx.objectStore('checkpoints').clear();
  } else if (removeSessionId) {
    await tx.objectStore('checkpoints').delete(removeSessionId);
  }
  if (checkpoint) {
    await tx.objectStore('checkpoints').put(checkpoint);
  }
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function completeSessionTx(params: {
  session: CompletedSessionRecord;
  lessonProgress?: LessonProgressRecord;
  assessment?: AssessmentRecord;
}): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['sessions', 'lessons', 'assessments', 'checkpoints', 'meta'], 'readwrite');
  const alreadyCompleted=await tx.objectStore('sessions').get(params.session.sessionId);
  await tx.objectStore('checkpoints').delete(params.session.sessionId);
  if (!alreadyCompleted) await tx.objectStore('sessions').put(params.session);
  if (!alreadyCompleted && params.lessonProgress) {
    await tx.objectStore('lessons').put(params.lessonProgress);
  }
  if (!alreadyCompleted && params.assessment) {
    await tx.objectStore('assessments').put(params.assessment);
  }
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveGameRecordTx(record: GameRecord): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['games', 'meta'], 'readwrite');
  await tx.objectStore('games').put(record);
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function toggleBookmarkTx(kanaId: string, active: boolean): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['bookmarks', 'meta'], 'readwrite');
  if (active) {
    await tx.objectStore('bookmarks').put({ kanaId, createdAt: new Date().toISOString() });
  } else {
    await tx.objectStore('bookmarks').delete(kanaId);
  }
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveNoteTx(kanaId: string, text: string): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['notes', 'meta'], 'readwrite');
  if (text.trim()) {
    await tx.objectStore('notes').put({ kanaId, text: text.trim(), updatedAt: new Date().toISOString() });
  } else {
    await tx.objectStore('notes').delete(kanaId);
  }
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveConfusionTx(stat: ConfusionPairStat): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(['confusions', 'meta'], 'readwrite');
  await tx.objectStore('confusions').put(stat);
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function saveRecordingTx(rec: PersonalRecording): Promise<void> {
  const db = await getDatabase();
  await db.put('recordings', rec);
}

export async function loadRecordings(): Promise<PersonalRecording[]> {
  try {
    const db = await getDatabase();
    const list = await db.getAll('recordings');
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function deleteRecordingTx(recordingId: string): Promise<void> {
  const db = await getDatabase();
  await db.delete('recordings', recordingId);
}

export async function clearSelectiveData(scope: 'reviews' | 'games' | 'recordings' | 'all'): Promise<void> {
  const db = await getDatabase();
  if (scope === 'recordings') {
    await db.clear('recordings');
    return;
  }
  if (scope === 'games') {
    const tx = db.transaction(['games', 'meta'], 'readwrite');
    await tx.objectStore('games').clear();
    const rev = await bumpMeta(tx as never);
    await tx.done;
    notifyOtherTabs(rev);
    return;
  }
  if (scope === 'reviews') {
    const tx = db.transaction(['targets', 'reviewEvents', 'attempts', 'confusions', 'checkpoints', 'meta'], 'readwrite');
    await Promise.all([
      tx.objectStore('targets').clear(),
      tx.objectStore('reviewEvents').clear(),
      tx.objectStore('attempts').clear(),
      tx.objectStore('confusions').clear(),
      tx.objectStore('checkpoints').clear(),
    ]);
    const rev = await bumpMeta(tx as never);
    await tx.done;
    notifyOtherTabs(rev);
    return;
  }
  // Complete reset (preserves nothing in this app's namespace, never touches other origin databases)
  const storeNames = [
    'settings', 'lessons', 'targets', 'reviewEvents', 'attempts', 'confusions',
    'sessions', 'checkpoints', 'assessments', 'games', 'bookmarks', 'notes', 'recordings', 'routineLogs', 'hubWorkspace', 'meta',
  ] as const;
  const tx = db.transaction([...storeNames], 'readwrite');
  for (const s of storeNames) {
    if (s !== 'meta') await tx.objectStore(s).clear();
  }
  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function replaceAllLearnerData(snapshot: LearnerStateSnapshot): Promise<void> {
  const db = await getDatabase();
  const tx = db.transaction(
    ['settings', 'lessons', 'targets', 'reviewEvents', 'attempts', 'confusions', 'sessions', 'checkpoints', 'assessments', 'games', 'bookmarks', 'notes', 'routineLogs', 'hubWorkspace', 'meta'],
    'readwrite'
  );
  await Promise.all([
    tx.objectStore('settings').clear(),
    tx.objectStore('lessons').clear(),
    tx.objectStore('targets').clear(),
    tx.objectStore('reviewEvents').clear(),
    tx.objectStore('attempts').clear(),
    tx.objectStore('confusions').clear(),
    tx.objectStore('sessions').clear(),
    tx.objectStore('checkpoints').clear(),
    tx.objectStore('assessments').clear(),
    tx.objectStore('games').clear(),
    tx.objectStore('bookmarks').clear(),
    tx.objectStore('notes').clear(),
    tx.objectStore('routineLogs').clear(),
    tx.objectStore('hubWorkspace').clear(),
  ]);

  await tx.objectStore('settings').put(
    {
      ...DEFAULT_SETTINGS,
      ...snapshot.settings,
      companionConfig: normalizeCompanionConfig(snapshot.settings.companionConfig),
      hubWidgets: normalizeHubWidgets(snapshot.settings.hubWidgets),
    },
    'current'
  );
  for (const l of Object.values(snapshot.lessons)) await tx.objectStore('lessons').put(l);
  for (const t of Object.values(snapshot.targets)) await tx.objectStore('targets').put(t);
  for (const e of snapshot.reviewEvents) await tx.objectStore('reviewEvents').put(e);
  for (const a of snapshot.attempts) await tx.objectStore('attempts').put(a);
  for (const c of Object.values(snapshot.confusions)) await tx.objectStore('confusions').put(c);
  for (const s of snapshot.sessions) await tx.objectStore('sessions').put(s);
  if (snapshot.activeCheckpoint) await tx.objectStore('checkpoints').put(snapshot.activeCheckpoint);
  for (const asmt of snapshot.assessments) await tx.objectStore('assessments').put(asmt);
  for (const g of snapshot.games) await tx.objectStore('games').put(g);
  for (const b of snapshot.bookmarks) await tx.objectStore('bookmarks').put({ kanaId: b, createdAt: new Date().toISOString() });
  for (const [kanaId, text] of Object.entries(snapshot.notes)) {
    await tx.objectStore('notes').put({ kanaId, text, updatedAt: new Date().toISOString() });
  }
  for (const r of Object.values(snapshot.dailyRoutineByDate ?? {})) {
    await tx.objectStore('routineLogs').put(r);
  }
  await tx.objectStore('hubWorkspace').put(normalizeHubWorkspace(snapshot.hubWorkspace), 'current');

  const rev = await bumpMeta(tx as never);
  await tx.done;
  notifyOtherTabs(rev);
}

export async function getStorageInfo(): Promise<{
  persisted: boolean | null;
  usageBytes: number | null;
  quotaBytes: number | null;
}> {
  if (typeof navigator === 'undefined' || !navigator.storage) {
    return { persisted: null, usageBytes: null, quotaBytes: null };
  }
  try {
    const [persisted, est] = await Promise.all([
      navigator.storage.persisted ? navigator.storage.persisted() : Promise.resolve(null),
      navigator.storage.estimate ? navigator.storage.estimate() : Promise.resolve({} as StorageEstimate),
    ]);
    return {
      persisted,
      usageBytes: typeof est.usage === 'number' ? est.usage : null,
      quotaBytes: typeof est.quota === 'number' ? est.quota : null,
    };
  } catch {
    return { persisted: null, usageBytes: null, quotaBytes: null };
  }
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return false;
  try {
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

/**
 * Generates the versioned Progress Summary Contract for future THIEPN Account / Codex integration (Section 46).
 * Exposes clean aggregate milestones without unnecessarily leaking full private review logs.
 */
export function buildProgressSummaryContract(
  state: LearnerStateSnapshot,
  now: Date
): ProgressSummaryContractV1 {
  const targetList = Object.values(state.targets);
  const byKana = new Map<string, MemoryTargetState[]>();
  for (const t of targetList) {
    if (t.skill === 'handwriting') continue;
    const arr = byKana.get(t.kanaId) ?? [];
    arr.push(t);
    byKana.set(t.kanaId, arr);
  }

  const summarizeGroup = (ids: string[]) => {
    let introduced = 0;
    let independentlyRecalled = 0;
    let delayedRetained = 0;
    for (const id of ids) {
      const ts = byKana.get(id) ?? [];
      if (ts.length > 0) introduced++;
      if (ts.some((t) => t.independentCorrectCount >= 1)) independentlyRecalled++;
      if (
        ts.some((t) => {
          if (!t.firstIndependentRecallAt || !t.lastIndependentRecallAt) return false;
          return (
            new Date(t.lastIndependentRecallAt).getTime() -
              new Date(t.firstIndependentRecallAt).getTime() >=
            24 * 60 * 60 * 1000
          );
        })
      ) {
        delayedRetained++;
      }
    }
    return { total: ids.length, introduced, independentlyRecalled, delayedRetained };
  };

  const activityByDate: Record<string, { sessions: number; activeMs: number; reviews: number }> = {};
  for (const s of state.sessions) {
    const slot = activityByDate[s.localDate] ?? { sessions: 0, activeMs: 0, reviews: 0 };
    slot.sessions += 1;
    slot.activeMs += s.activeMs;
    activityByDate[s.localDate] = slot;
  }
  for (const ev of state.reviewEvents.filter((e) => !e.undone)) {
    const slot = activityByDate[ev.localDate] ?? { sessions: 0, activeMs: 0, reviews: 0 };
    slot.reviews += 1;
    activityByDate[ev.localDate] = slot;
  }

  const readiness = computeObjectiveReadiness({
    targets: targetList,
    assessments: state.assessments,
    now,
  });
  const plan = buildDailyRecommendation({
    targets: targetList,
    lessonProgress: state.lessons,
    confusions: Object.values(state.confusions),
    settings: state.settings,
    now,
  });

  return {
    appId: 'thiepn-japanese',
    summarySchemaVersion: '1.0.0',
    curriculumVersion: CURRICULUM_VERSION,
    learnerDataSchemaVersion: LEARNER_SCHEMA_VERSION,
    generatedAt: now.toISOString(),
    categories: {
      basicHiragana: summarizeGroup(BASIC_HIRAGANA.map((k) => k.id)),
      basicKatakana: summarizeGroup(BASIC_KATAKANA.map((k) => k.id)),
      modifiedKana: summarizeGroup([...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA].map((k) => k.id)),
      conventionalYoon: summarizeGroup([...YOON_HIRAGANA, ...YOON_KATAKANA].map((k) => k.id)),
      extendedKatakanaEssential: summarizeGroup(ESSENTIAL_EXTENDED_KATAKANA.map((k) => k.id)),
    },
    reviews: {
      activeTargets: targetList.filter((t) => !t.suspended).length,
      dueCount: targetList.filter((t) => isTargetDue(t, now)).length,
      overdueCount: targetList.filter((t) => isTargetOverdue(t, now)).length,
      totalReviewEvents: state.reviewEvents.filter((e) => !e.undone).length,
    },
    activityByDate,
    readiness: {
      recognitionReady: readiness.recognitionReadiness.achieved,
      independentReadingReady: readiness.independentReadingReadiness.achieved,
      retainedFluencyReady: readiness.retainedFluency.achieved,
    },
    recommendedNextRoute: plan.primaryPurpose === 'lesson' ? '/academy' : '/study',
    recommendedNextLessonId: plan.recommendedNextLesson?.id ?? null,
  };
}
