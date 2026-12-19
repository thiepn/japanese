import { normalizeCompanionConfig } from '../data/ecosystem';
import { CURRICULUM_VERSION, KANA_BY_ID } from '../data/kanaInventory';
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
  ReviewEvent,
} from '../domain/types';
import { FSRS_SCHEDULER_VERSION } from '../engine/fsrsEngine';
import {
  mergeHubWorkspaces,
  normalizeHubWidgets,
  normalizeHubWorkspace,
} from '../engine/hubWorkspace';
import {
  APP_IDENTITY,
  DEFAULT_SETTINGS,
  LEARNER_SCHEMA_VERSION,
  type LearnerStateSnapshot,
} from './storage';

export const BACKUP_FORMAT_VERSION = '1.0.0' as const;
const MAX_BACKUP_BYTES = 15 * 1024 * 1024; // 15 MB safety guard

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const VALID_SKILLS = new Set([
  'recognition',
  'character_to_sound',
  'sound_to_script',
  'audio_discrimination',
  'handwriting',
]);
const VALID_LOCALES = new Set(['en', 'ko', 'de']);
const VALID_TRANSLATION_DISPLAYS = new Set(['en', 'ko', 'de', 'both', 'hidden']);
const VALID_ROMANIZATION_PREFS = new Set(['always', 'new_only', 'on_demand', 'after_reveal', 'hidden']);
const VALID_PATHS = new Set(['hiragana-first', 'katakana-first', 'parallel']);
const VALID_THEMES = new Set(['light', 'dark', 'system']);
const VALID_TEXT_SIZES = new Set(['normal', 'large', 'xlarge']);
const VALID_MASCOT_MODES = new Set(['full', 'reduced', 'disabled']);

function isSafeRecordKey(key: string): boolean {
  return Boolean(key) && !DANGEROUS_KEYS.has(key);
}

function sanitizeRecordMap<T>(
  raw: unknown,
  valuePredicate?: (val: unknown) => val is T
): Record<string, T> {
  const out: Record<string, T> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!isSafeRecordKey(key)) continue;
    if (valuePredicate && !valuePredicate(val)) continue;
    out[key] = val as T;
  }
  return out;
}

function clampFinite(raw: unknown, fallback: number, min: number, max: number): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return fallback;
  return Math.min(max, Math.max(min, raw));
}

export function sanitizeSettings(raw?: Partial<LearnerSettings> | null): LearnerSettings {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Partial<LearnerSettings>;
  return {
    locale: typeof src.locale === 'string' && VALID_LOCALES.has(src.locale) ? src.locale : DEFAULT_SETTINGS.locale,
    translationDisplay:
      typeof src.translationDisplay === 'string' && VALID_TRANSLATION_DISPLAYS.has(src.translationDisplay)
        ? src.translationDisplay
        : DEFAULT_SETTINGS.translationDisplay,
    romanizationPreference:
      typeof src.romanizationPreference === 'string' && VALID_ROMANIZATION_PREFS.has(src.romanizationPreference)
        ? src.romanizationPreference
        : DEFAULT_SETTINGS.romanizationPreference,
    showHangulCues: typeof src.showHangulCues === 'boolean' ? src.showHangulCues : DEFAULT_SETTINGS.showHangulCues,
    preferredPath:
      typeof src.preferredPath === 'string' && VALID_PATHS.has(src.preferredPath)
        ? src.preferredPath
        : DEFAULT_SETTINGS.preferredPath,
    dailyGoalMinutes: Math.round(clampFinite(src.dailyGoalMinutes, DEFAULT_SETTINGS.dailyGoalMinutes, 5, 120)),
    newItemsPerSession: Math.round(clampFinite(src.newItemsPerSession, DEFAULT_SETTINGS.newItemsPerSession, 1, 20)),
    reviewLimitPerSession: Math.round(
      clampFinite(src.reviewLimitPerSession, DEFAULT_SETTINGS.reviewLimitPerSession, 5, 100)
    ),
    desiredRetention: Number(clampFinite(src.desiredRetention, DEFAULT_SETTINGS.desiredRetention, 0.75, 0.97).toFixed(2)),
    includeHandwriting:
      typeof src.includeHandwriting === 'boolean' ? src.includeHandwriting : DEFAULT_SETTINGS.includeHandwriting,
    enableTimedActivities:
      typeof src.enableTimedActivities === 'boolean'
        ? src.enableTimedActivities
        : DEFAULT_SETTINGS.enableTimedActivities,
    autoplayAudio: typeof src.autoplayAudio === 'boolean' ? src.autoplayAudio : DEFAULT_SETTINGS.autoplayAudio,
    audioSpeed: Number(clampFinite(src.audioSpeed, DEFAULT_SETTINGS.audioSpeed, 0.65, 1.2).toFixed(2)),
    audioVolume: Number(clampFinite(src.audioVolume, DEFAULT_SETTINGS.audioVolume, 0, 1).toFixed(2)),
    preferredVoiceUri:
      typeof src.preferredVoiceUri === 'string' ? src.preferredVoiceUri.slice(0, 200) : DEFAULT_SETTINGS.preferredVoiceUri,
    theme: typeof src.theme === 'string' && VALID_THEMES.has(src.theme) ? src.theme : DEFAULT_SETTINGS.theme,
    textSize:
      typeof src.textSize === 'string' && VALID_TEXT_SIZES.has(src.textSize) ? src.textSize : DEFAULT_SETTINGS.textSize,
    mascotMode:
      typeof src.mascotMode === 'string' && VALID_MASCOT_MODES.has(src.mascotMode)
        ? src.mascotMode
        : DEFAULT_SETTINGS.mascotMode,
    gamificationEnabled:
      typeof src.gamificationEnabled === 'boolean' ? src.gamificationEnabled : DEFAULT_SETTINGS.gamificationEnabled,
    soundEffectsEnabled:
      typeof src.soundEffectsEnabled === 'boolean' ? src.soundEffectsEnabled : DEFAULT_SETTINGS.soundEffectsEnabled,
    reducedMotion: typeof src.reducedMotion === 'boolean' ? src.reducedMotion : DEFAULT_SETTINGS.reducedMotion,
    onboardingCompleted:
      typeof src.onboardingCompleted === 'boolean' ? src.onboardingCompleted : DEFAULT_SETTINGS.onboardingCompleted,
    selectedGoalId:
      typeof src.selectedGoalId === 'string' && src.selectedGoalId.trim()
        ? src.selectedGoalId.trim().slice(0, 64)
        : DEFAULT_SETTINGS.selectedGoalId,
    companionConfig: normalizeCompanionConfig(src.companionConfig),
    hubWidgets: normalizeHubWidgets(src.hubWidgets),
  };
}

export interface PortableBackupEnvelope {
  appId: typeof APP_IDENTITY;
  backupFormatVersion: typeof BACKUP_FORMAT_VERSION;
  learnerDataSchemaVersion: number;
  curriculumVersion: string;
  schedulerVersion: string;
  exportedAt: string;
  includesAudioRecordings: false;
  omissionNote: string;
  data: {
    settings: LearnerSettings;
    lessons: Record<string, LessonProgressRecord>;
    targets: Record<string, MemoryTargetState>;
    reviewEvents: ReviewEvent[];
    attempts: AttemptEvidence[];
    confusions: Record<string, ConfusionPairStat>;
    sessions: CompletedSessionRecord[];
    assessments: AssessmentRecord[];
    games: GameRecord[];
    bookmarks: string[];
    notes: Record<string, string>;
    dailyRoutineByDate?: Record<string, DailyRoutineEntry>;
    hubWorkspace?: HubWorkspaceState;
  };
}

export interface BackupValidationResult {
  ok: boolean;
  error?: string;
  warnings: string[];
  envelope?: PortableBackupEnvelope;
  preview?: {
    exportedAt: string;
    curriculumVersion: string;
    lessonsCount: number;
    targetsCount: number;
    reviewEventsCount: number;
    sessionsCount: number;
    assessmentsCount: number;
    gamesCount: number;
    bookmarksCount: number;
  };
}

export function createPortableBackup(state: LearnerStateSnapshot, now = new Date()): PortableBackupEnvelope {
  return {
    appId: APP_IDENTITY,
    backupFormatVersion: BACKUP_FORMAT_VERSION,
    learnerDataSchemaVersion: LEARNER_SCHEMA_VERSION,
    curriculumVersion: CURRICULUM_VERSION,
    schedulerVersion: FSRS_SCHEDULER_VERSION,
    exportedAt: now.toISOString(),
    includesAudioRecordings: false,
    omissionNote:
      'Optional microphone voice recordings stored locally in IndexedDB are excluded from portable JSON exports to keep files compact and private.',
    data: {
      settings: state.settings,
      lessons: state.lessons,
      targets: state.targets,
      reviewEvents: state.reviewEvents,
      attempts: state.attempts,
      confusions: state.confusions,
      sessions: state.sessions,
      assessments: state.assessments,
      games: state.games,
      bookmarks: state.bookmarks,
      notes: state.notes,
      dailyRoutineByDate: state.dailyRoutineByDate,
      hubWorkspace: state.hubWorkspace,
    },
  };
}

export function parseAndValidateBackup(rawText: string): BackupValidationResult {
  const warnings: string[] = [];

  if (!rawText || typeof rawText !== 'string') {
    return { ok: false, error: 'Backup file is empty.', warnings };
  }
  if (rawText.length > MAX_BACKUP_BYTES) {
    return { ok: false, error: 'Backup file exceeds the 15 MB safety limit.', warnings };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Invalid JSON syntax — file could not be parsed.', warnings };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Backup root must be a JSON object.', warnings };
  }

  const obj = parsed as Record<string, unknown>;
  if (obj.appId !== APP_IDENTITY) {
    return {
      ok: false,
      error: `Unexpected application identity "${String(obj.appId ?? 'missing')}". Expected "${APP_IDENTITY}".`,
      warnings,
    };
  }

  if (obj.backupFormatVersion !== BACKUP_FORMAT_VERSION) {
    return {
      ok: false,
      error: `Unsupported backup format version "${String(obj.backupFormatVersion ?? 'missing')}".`,
      warnings,
    };
  }

  if (typeof obj.learnerDataSchemaVersion !== 'number' || obj.learnerDataSchemaVersion > LEARNER_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Incompatible learner schema version "${String(obj.learnerDataSchemaVersion)}".`,
      warnings,
    };
  }

  if (!obj.data || typeof obj.data !== 'object' || Array.isArray(obj.data)) {
    return { ok: false, error: 'Backup is missing its required "data" section.', warnings };
  }

  const data = obj.data as Record<string, unknown>;
  if (!data.settings || typeof data.settings !== 'object') {
    return { ok: false, error: 'Backup is missing required learner settings.', warnings };
  }
  if (!data.targets || typeof data.targets !== 'object' || Array.isArray(data.targets)) {
    return { ok: false, error: 'Backup is missing valid learning target records.', warnings };
  }
  if (!Array.isArray(data.reviewEvents)) {
    return { ok: false, error: 'Backup is missing valid reviewEvents array.', warnings };
  }

  // Deduplicate review events & reject malformed event entries safely
  const seenEvents = new Set<string>();
  const cleanEvents: ReviewEvent[] = [];
  let dupCount = 0;
  for (const ev of data.reviewEvents) {
    if (!ev || typeof ev !== 'object') continue;
    const e = ev as Partial<ReviewEvent>;
    if (typeof e.eventId !== 'string' || typeof e.targetId !== 'string' || typeof e.reviewedAt !== 'string') {
      return { ok: false, error: 'Backup contains a malformed review event record.', warnings };
    }
    if (seenEvents.has(e.eventId)) {
      dupCount++;
      continue;
    }
    seenEvents.add(e.eventId);
    cleanEvents.push(e as ReviewEvent);
  }
  if (dupCount > 0) {
    warnings.push(`Deduplicated ${dupCount} repeated review event record(s).`);
  }

  // Validate target canonical IDs, FSRS card integrity, and prototype-safe keys
  const cleanTargets: Record<string, MemoryTargetState> = {};
  let unknownKanaTargets = 0;
  let invalidCardTargets = 0;
  for (const [tid, rawT] of Object.entries(data.targets as Record<string, unknown>)) {
    if (!isSafeRecordKey(tid) || !rawT || typeof rawT !== 'object' || Array.isArray(rawT)) continue;
    const t = rawT as Partial<MemoryTargetState>;
    if (!t.kanaId || !t.targetId || !isSafeRecordKey(t.targetId) || !t.card || typeof t.card !== 'object') {
      return { ok: false, error: `Malformed learning target entry "${tid}".`, warnings };
    }
    if (!KANA_BY_ID[t.kanaId]) {
      unknownKanaTargets++;
      continue;
    }
    if (!t.skill || !VALID_SKILLS.has(t.skill)) {
      invalidCardTargets++;
      continue;
    }
    const card = t.card;
    const validDue = typeof card.dueAt === 'string' && !Number.isNaN(Date.parse(card.dueAt));
    const validNumbers =
      typeof card.stability === 'number' &&
      Number.isFinite(card.stability) &&
      typeof card.difficulty === 'number' &&
      Number.isFinite(card.difficulty) &&
      typeof card.reps === 'number' &&
      Number.isFinite(card.reps) &&
      typeof card.lapses === 'number' &&
      Number.isFinite(card.lapses);
    if (!validDue || !validNumbers) {
      invalidCardTargets++;
      continue;
    }
    cleanTargets[t.targetId] = t as MemoryTargetState;
  }
  if (unknownKanaTargets > 0) {
    warnings.push(`Skipped ${unknownKanaTargets} target(s) referencing unknown kana IDs.`);
  }
  if (invalidCardTargets > 0) {
    warnings.push(`Skipped ${invalidCardTargets} target(s) with invalid FSRS card fields.`);
  }

  const envelope: PortableBackupEnvelope = {
    appId: APP_IDENTITY,
    backupFormatVersion: BACKUP_FORMAT_VERSION,
    learnerDataSchemaVersion: obj.learnerDataSchemaVersion as number,
    curriculumVersion: typeof obj.curriculumVersion === 'string' ? obj.curriculumVersion : CURRICULUM_VERSION,
    schedulerVersion: typeof obj.schedulerVersion === 'string' ? obj.schedulerVersion : FSRS_SCHEDULER_VERSION,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    includesAudioRecordings: false,
    omissionNote: typeof obj.omissionNote === 'string' ? obj.omissionNote : '',
    data: {
      settings: sanitizeSettings(data.settings as Partial<LearnerSettings>),
      lessons: sanitizeRecordMap<LessonProgressRecord>(
        data.lessons,
        (v): v is LessonProgressRecord => Boolean(v && typeof v === 'object' && !Array.isArray(v))
      ),
      targets: cleanTargets,
      reviewEvents: cleanEvents,
      attempts: Array.isArray(data.attempts) ? (data.attempts as AttemptEvidence[]) : [],
      confusions: sanitizeRecordMap<ConfusionPairStat>(
        data.confusions,
        (v): v is ConfusionPairStat => Boolean(v && typeof v === 'object' && !Array.isArray(v))
      ),
      sessions: Array.isArray(data.sessions) ? (data.sessions as CompletedSessionRecord[]) : [],
      assessments: Array.isArray(data.assessments) ? (data.assessments as AssessmentRecord[]) : [],
      games: Array.isArray(data.games) ? (data.games as GameRecord[]) : [],
      bookmarks: Array.isArray(data.bookmarks) ? data.bookmarks.filter((b): b is string => typeof b === 'string' && Boolean(KANA_BY_ID[b])) : [],
      notes: sanitizeRecordMap<string>(data.notes, (v): v is string => typeof v === 'string'),
      dailyRoutineByDate: sanitizeRecordMap<DailyRoutineEntry>(
        data.dailyRoutineByDate,
        (v): v is DailyRoutineEntry => Boolean(v && typeof v === 'object' && !Array.isArray(v))
      ),
      hubWorkspace: normalizeHubWorkspace(
        data.hubWorkspace && typeof data.hubWorkspace === 'object'
          ? (data.hubWorkspace as Partial<HubWorkspaceState>)
          : undefined
      ),
    },
  };

  return {
    ok: true,
    warnings,
    envelope,
    preview: {
      exportedAt: envelope.exportedAt,
      curriculumVersion: envelope.curriculumVersion,
      lessonsCount: Object.keys(envelope.data.lessons).length,
      targetsCount: Object.keys(envelope.data.targets).length,
      reviewEventsCount: envelope.data.reviewEvents.length,
      sessionsCount: envelope.data.sessions.length,
      assessmentsCount: envelope.data.assessments.length,
      gamesCount: envelope.data.games.length,
      bookmarksCount: envelope.data.bookmarks.length,
    },
  };
}

export function envelopeToSnapshot(envelope: PortableBackupEnvelope): LearnerStateSnapshot {
  return {
    revision: 0,
    settings: sanitizeSettings(envelope.data.settings),
    lessons: envelope.data.lessons,
    targets: envelope.data.targets,
    reviewEvents: envelope.data.reviewEvents,
    attempts: envelope.data.attempts,
    confusions: envelope.data.confusions,
    sessions: envelope.data.sessions,
    activeCheckpoint: null,
    assessments: envelope.data.assessments,
    games: envelope.data.games,
    bookmarks: envelope.data.bookmarks,
    notes: envelope.data.notes,
    dailyRoutineByDate: envelope.data.dailyRoutineByDate ?? {},
    hubWorkspace: normalizeHubWorkspace(envelope.data.hubWorkspace),
    storageStatus: 'indexeddb',
  };
}

/**
 * Safe deduplicated merge: combines imported review events, sessions, assessments, games,
 * bookmarks, notes, and newer target states without duplicating event IDs or losing history.
 */
export function mergeBackupIntoSnapshot(
  current: LearnerStateSnapshot,
  envelope: PortableBackupEnvelope
): LearnerStateSnapshot {
  const eventMap = new Map<string, ReviewEvent>();
  for (const e of current.reviewEvents) eventMap.set(e.eventId, e);
  for (const e of envelope.data.reviewEvents) {
    if (!eventMap.has(e.eventId)) eventMap.set(e.eventId, e);
  }

  const targetMap: Record<string, MemoryTargetState> = { ...current.targets };
  for (const [id, inc] of Object.entries(envelope.data.targets)) {
    const cur = targetMap[id];
    if (!cur) {
      targetMap[id] = inc;
    } else {
      const curTime = cur.card.lastReviewAt ? new Date(cur.card.lastReviewAt).getTime() : 0;
      const incTime = inc.card.lastReviewAt ? new Date(inc.card.lastReviewAt).getTime() : 0;
      targetMap[id] = incTime > curTime ? inc : cur;
    }
  }

  const lessonsMap: Record<string, LessonProgressRecord> = { ...current.lessons };
  for (const [id, inc] of Object.entries(envelope.data.lessons)) {
    const cur = lessonsMap[id];
    if (!cur || (inc.status === 'completed' && cur.status !== 'completed')) {
      lessonsMap[id] = inc;
    }
  }

  const sessionMap = new Map<string, CompletedSessionRecord>();
  for (const s of current.sessions) sessionMap.set(s.sessionId, s);
  for (const s of envelope.data.sessions) if (!sessionMap.has(s.sessionId)) sessionMap.set(s.sessionId, s);

  const asmtMap = new Map<string, AssessmentRecord>();
  for (const a of current.assessments) asmtMap.set(a.assessmentId, a);
  for (const a of envelope.data.assessments) if (!asmtMap.has(a.assessmentId)) asmtMap.set(a.assessmentId, a);

  const gameMap = new Map<string, GameRecord>();
  for (const g of current.games) gameMap.set(g.recordId, g);
  for (const g of envelope.data.games) if (!gameMap.has(g.recordId)) gameMap.set(g.recordId, g);

  const attemptMap = new Map<string, AttemptEvidence>();
  for (const a of current.attempts) attemptMap.set(a.attemptId, a);
  for (const a of envelope.data.attempts) if (!attemptMap.has(a.attemptId)) attemptMap.set(a.attemptId, a);

  const confMap: Record<string, ConfusionPairStat> = { ...current.confusions };
  for (const [k, v] of Object.entries(envelope.data.confusions)) {
    if (!confMap[k] || v.errorCount > confMap[k].errorCount) confMap[k] = v;
  }

  const routineMap: Record<string, DailyRoutineEntry> = { ...(current.dailyRoutineByDate ?? {}) };
  for (const [dateKey, inc] of Object.entries(envelope.data.dailyRoutineByDate ?? {})) {
    const cur = routineMap[dateKey];
    if (!cur) {
      routineMap[dateKey] = inc;
    } else {
      routineMap[dateKey] = {
        localDate: dateKey,
        kotobaDone: cur.kotobaDone || inc.kotobaDone,
        kotobaMinutes: Math.max(cur.kotobaMinutes, inc.kotobaMinutes),
        kotobaLastLaunchedAt: cur.kotobaLastLaunchedAt ?? inc.kotobaLastLaunchedAt,
        bunshouDone: cur.bunshouDone || inc.bunshouDone,
        bunshouMinutes: Math.max(cur.bunshouMinutes, inc.bunshouMinutes),
        bunshouLastLaunchedAt: cur.bunshouLastLaunchedAt ?? inc.bunshouLastLaunchedAt,
        updatedAt: cur.updatedAt > inc.updatedAt ? cur.updatedAt : inc.updatedAt,
      };
    }
  }

  return {
    ...current,
    lessons: lessonsMap,
    targets: targetMap,
    reviewEvents: Array.from(eventMap.values()).sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt)),
    attempts: Array.from(attemptMap.values()).sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, 1500),
    confusions: confMap,
    sessions: Array.from(sessionMap.values()).sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
    assessments: Array.from(asmtMap.values()).sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
    games: Array.from(gameMap.values()).sort((a, b) => b.playedAt.localeCompare(a.playedAt)),
    bookmarks: Array.from(new Set([...current.bookmarks, ...envelope.data.bookmarks])),
    notes: { ...envelope.data.notes, ...current.notes },
    dailyRoutineByDate: routineMap,
    hubWorkspace: mergeHubWorkspaces(current.hubWorkspace, envelope.data.hubWorkspace),
  };
}
