import type {
  AssessmentRecord,
  ConfusionRecord,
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
  StudySessionCheckpoint,
} from '../types/learner';

export const BACKUP_FORMAT_VERSION = 2;
export const LEARNER_SCHEMA_VERSION = 2;

export interface KotobaBackupPayload {
  meta: {
    appId: 'kotoba';
    backupFormatVersion: number;
    learnerSchemaVersion: number;
    contentVersion: string;
    schedulerVersion: string;
    exportedAt: string;
    includesVoiceRecordings: false;
  };
  data: {
    preferences: LearnerPreferences | null;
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
  };
}

export interface BackupValidationResult {
  valid: boolean;
  error?: string;
  warnings: string[];
  droppedRecords: {
    memoryTargets: number;
    reviewEvents: number;
    personalDecks: number;
    customVocab: number;
  };
  payload?: KotobaBackupPayload;
  summary?: {
    exportedAt: string;
    contentVersion: string;
    backupFormatVersion: number;
    memoryTargets: number;
    reviewEvents: number;
    lessonsTracked: number;
    personalDecks: number;
    customVocab: number;
    savedTexts: number;
  };
}

function isValidIsoTimestamp(val: unknown): val is string {
  if (typeof val !== 'string' || val.length < 10) return false;
  const ms = Date.parse(val);
  return Number.isFinite(ms);
}

function isFiniteNonNeg(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0;
}

function validateMemoryTargetRecord(raw: unknown): MemoryTarget | null {
  if (!raw || typeof raw !== 'object') return null;
  const t = raw as Partial<MemoryTarget>;
  if (typeof t.id !== 'string' || !t.id.trim()) return null;
  if (t.entityType !== 'lexeme' && t.entityType !== 'kanji') return null;
  if (typeof t.entityId !== 'string' || !t.entityId.trim()) return null;
  if (typeof t.ability !== 'string' || !t.ability.trim()) return null;
  if (!t.card || typeof t.card !== 'object') return null;
  const c = t.card;
  if (
    !isValidIsoTimestamp(c.due) ||
    !isFiniteNonNeg(c.stability) ||
    !isFiniteNonNeg(c.difficulty) ||
    !isFiniteNonNeg(c.scheduled_days) ||
    !isFiniteNonNeg(c.reps) ||
    !isFiniteNonNeg(c.lapses) ||
    typeof c.state !== 'number' ||
    c.state < 0 ||
    c.state > 3
  ) {
    return null;
  }
  if (c.last_review !== undefined && !isValidIsoTimestamp(c.last_review)) {
    return null;
  }
  const nowIso = new Date().toISOString();
  return {
    id: t.id,
    entityType: t.entityType,
    entityId: t.entityId,
    senseIndex: t.entityType === 'lexeme' ? (typeof t.senseIndex === 'number' ? t.senseIndex : 0) : undefined,
    ability: t.ability,
    card: {
      due: c.due,
      stability: c.stability,
      difficulty: c.difficulty,
      elapsed_days: isFiniteNonNeg(c.elapsed_days) ? c.elapsed_days : 0,
      scheduled_days: c.scheduled_days,
      learning_steps: isFiniteNonNeg(c.learning_steps) ? c.learning_steps : 0,
      reps: c.reps,
      lapses: c.lapses,
      state: c.state,
      last_review: c.last_review,
    },
    suspended: Boolean(t.suspended),
    revision: isFiniteNonNeg(t.revision) ? t.revision : 0,
    createdAt: isValidIsoTimestamp(t.createdAt) ? t.createdAt : nowIso,
    updatedAt: isValidIsoTimestamp(t.updatedAt) ? t.updatedAt : nowIso,
    independentSuccessDays: Array.isArray(t.independentSuccessDays)
      ? t.independentSuccessDays.filter((d): d is string => typeof d === 'string')
      : [],
    maxSuccessfulDelayDays: isFiniteNonNeg(t.maxSuccessfulDelayDays) ? t.maxSuccessfulDelayDays : 0,
    directSuccessCount: isFiniteNonNeg(t.directSuccessCount) ? t.directSuccessCount : 0,
    directFailureCount: isFiniteNonNeg(t.directFailureCount) ? t.directFailureCount : 0,
    supportingEvidenceCount: isFiniteNonNeg(t.supportingEvidenceCount) ? t.supportingEvidenceCount : 0,
    exposureCount: isFiniteNonNeg(t.exposureCount) ? t.exposureCount : 0,
    archivedReason: typeof t.archivedReason === 'string' ? t.archivedReason : undefined,
  };
}

function validateReviewEventRecord(raw: unknown): ReviewEvent | null {
  if (!raw || typeof raw !== 'object') return null;
  const ev = raw as Partial<ReviewEvent>;
  if (typeof ev.eventId !== 'string' || !ev.eventId.trim()) return null;
  if (typeof ev.targetId !== 'string' || !ev.targetId.trim()) return null;
  if (!isValidIsoTimestamp(ev.timestamp)) return null;
  if (!ev.prevCard || !ev.nextCard) return null;
  if (!['Again', 'Hard', 'Good', 'Easy'].includes(String(ev.rating))) return null;
  return ev as ReviewEvent;
}

/**
 * Validates an uploaded JSON backup safely with granular per-record schema & FSRS checks.
 * Supports multi-year backups of arbitrary size (no arbitrary 25 MB cutoff, Defect #35)
 * and backward-compatibly accepts backupFormatVersion 1 and 2.
 */
export function validateBackupJson(rawText: string): BackupValidationResult {
  const emptyDropped = { memoryTargets: 0, reviewEvents: 0, personalDecks: 0, customVocab: 0 };

  if (!rawText || typeof rawText !== 'string') {
    return { valid: false, error: 'Backup file is empty.', warnings: [], droppedRecords: emptyDropped };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      valid: false,
      error: 'Malformed JSON file. Existing learner data was not modified.',
      warnings: [],
      droppedRecords: emptyDropped,
    };
  }
  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, error: 'Invalid backup root object.', warnings: [], droppedRecords: emptyDropped };
  }
  const obj = parsed as Partial<KotobaBackupPayload>;
  if (!obj.meta || obj.meta.appId !== 'kotoba') {
    return {
      valid: false,
      error: 'Incompatible application identity (expected appId: "kotoba").',
      warnings: [],
      droppedRecords: emptyDropped,
    };
  }
  if (
    typeof obj.meta.backupFormatVersion !== 'number' ||
    obj.meta.backupFormatVersion > BACKUP_FORMAT_VERSION ||
    obj.meta.backupFormatVersion < 1
  ) {
    return {
      valid: false,
      error: `Unsupported backup format version (${String(obj.meta.backupFormatVersion)}).`,
      warnings: [],
      droppedRecords: emptyDropped,
    };
  }
  if (!obj.data || typeof obj.data !== 'object') {
    return { valid: false, error: 'Missing backup data payload.', warnings: [], droppedRecords: emptyDropped };
  }
  const d = obj.data;
  if (!Array.isArray(d.memoryTargets) || !Array.isArray(d.reviewEvents)) {
    return {
      valid: false,
      error: 'Backup is missing required memoryTargets or reviewEvents arrays.',
      warnings: [],
      droppedRecords: emptyDropped,
    };
  }

  const warnings: string[] = [];
  const droppedRecords = { memoryTargets: 0, reviewEvents: 0, personalDecks: 0, customVocab: 0 };

  // Granular MemoryTarget validation & deduplication by id (keep highest revision)
  const validTargetsMap = new Map<string, MemoryTarget>();
  for (const rawT of d.memoryTargets) {
    const clean = validateMemoryTargetRecord(rawT);
    if (!clean) {
      droppedRecords.memoryTargets++;
      continue;
    }
    const existing = validTargetsMap.get(clean.id);
    if (!existing || clean.revision >= existing.revision) {
      validTargetsMap.set(clean.id, clean);
    }
  }
  if (droppedRecords.memoryTargets > 0) {
    warnings.push(`Skipped ${droppedRecords.memoryTargets} malformed memoryTarget record(s).`);
  }

  // Granular ReviewEvent validation & deduplication by eventId
  const seenEventIds = new Set<string>();
  const dedupedEvents: ReviewEvent[] = [];
  for (const rawEv of d.reviewEvents) {
    const clean = validateReviewEventRecord(rawEv);
    if (!clean) {
      droppedRecords.reviewEvents++;
      continue;
    }
    if (!seenEventIds.has(clean.eventId)) {
      seenEventIds.add(clean.eventId);
      dedupedEvents.push(clean);
    }
  }
  if (droppedRecords.reviewEvents > 0) {
    warnings.push(`Skipped ${droppedRecords.reviewEvents} malformed reviewEvent record(s).`);
  }

  // Validate personal decks & custom vocab
  const cleanDecks: PersonalDeck[] = [];
  if (Array.isArray(d.personalDecks)) {
    for (const dk of d.personalDecks) {
      if (dk && typeof dk.id === 'string' && typeof dk.name === 'string' && Array.isArray(dk.itemIds)) {
        cleanDecks.push(dk);
      } else {
        droppedRecords.personalDecks++;
      }
    }
  }
  const cleanCustomVocab: CustomLexicalEntry[] = [];
  if (Array.isArray(d.customVocab)) {
    for (const cv of d.customVocab) {
      if (cv && typeof cv.id === 'string' && typeof cv.primaryForm === 'string' && typeof cv.primaryReading === 'string') {
        cleanCustomVocab.push(cv);
      } else {
        droppedRecords.customVocab++;
      }
    }
  }

  // Reject backup if EVERY target was corrupt when targets were non-empty
  if (d.memoryTargets.length > 0 && validTargetsMap.size === 0) {
    return {
      valid: false,
      error: 'All memoryTargets in the backup failed schema/FSRS validation. Existing data was not modified.',
      warnings,
      droppedRecords,
    };
  }

  const cleanTargets = Array.from(validTargetsMap.values());

  const cleanPayload: KotobaBackupPayload = {
    meta: {
      appId: 'kotoba',
      backupFormatVersion: obj.meta.backupFormatVersion,
      learnerSchemaVersion: obj.meta.learnerSchemaVersion ?? LEARNER_SCHEMA_VERSION,
      contentVersion: obj.meta.contentVersion || 'unknown',
      schedulerVersion: obj.meta.schedulerVersion || 'ts-fsrs',
      exportedAt: isValidIsoTimestamp(obj.meta.exportedAt) ? obj.meta.exportedAt : new Date().toISOString(),
      includesVoiceRecordings: false,
    },
    data: {
      preferences: d.preferences || null,
      memoryTargets: cleanTargets,
      reviewEvents: dedupedEvents,
      exerciseAttempts: Array.isArray(d.exerciseAttempts) ? d.exerciseAttempts : [],
      confusions: Array.isArray(d.confusions) ? d.confusions : [],
      lessonProgress: Array.isArray(d.lessonProgress) ? d.lessonProgress : [],
      studySessions: Array.isArray(d.studySessions) ? d.studySessions : [],
      assessments: Array.isArray(d.assessments) ? d.assessments : [],
      gameResults: Array.isArray(d.gameResults) ? d.gameResults : [],
      personalDecks: cleanDecks,
      personalNotes: Array.isArray(d.personalNotes) ? d.personalNotes : [],
      customVocab: cleanCustomVocab,
      savedTexts: Array.isArray(d.savedTexts) ? d.savedTexts : [],
    },
  };

  return {
    valid: true,
    warnings,
    droppedRecords,
    payload: cleanPayload,
    summary: {
      exportedAt: cleanPayload.meta.exportedAt,
      contentVersion: cleanPayload.meta.contentVersion,
      backupFormatVersion: cleanPayload.meta.backupFormatVersion,
      memoryTargets: cleanPayload.data.memoryTargets.length,
      reviewEvents: cleanPayload.data.reviewEvents.length,
      lessonsTracked: cleanPayload.data.lessonProgress.length,
      personalDecks: cleanPayload.data.personalDecks.length,
      customVocab: cleanPayload.data.customVocab.length,
      savedTexts: cleanPayload.data.savedTexts.length,
    },
  };
}

export interface ImportedVocabRow {
  form: string;
  reading: string;
  en: string;
  ko: string;
  notes?: string;
  tags?: string[];
  matchedCanonicalId?: string;
  error?: string;
}

/**
 * Parses safe CSV, TSV, JSON, or plain-text vocabulary lists.
 * Strips HTML tags and never executes imported markup.
 */
export function parseVocabImportText(
  rawText: string,
  canonicalFormLookup: Map<string, string>
): ImportedVocabRow[] {
  const sanitized = rawText.replace(/<[^>]*>/g, '').trim();
  if (!sanitized) return [];

  if (sanitized.startsWith('[') || sanitized.startsWith('{')) {
    try {
      const parsed = JSON.parse(sanitized);
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.entries) ? parsed.entries : [];
      return arr
        .slice(0, 5000)
        .map((item: Record<string, unknown>) => {
          const form = String(item.form || item.primaryForm || item.japanese || '').trim();
          const reading = String(item.reading || item.primaryReading || item.kana || form).trim();
          const en = String(item.en || item.english || item.meaning || '').trim();
          const ko = String(item.ko || item.korean || '').trim();
          const notes = item.notes ? String(item.notes).trim() : undefined;
          const tags = Array.isArray(item.tags) ? item.tags.map(String) : [];
          return {
            form,
            reading,
            en,
            ko,
            notes,
            tags,
            matchedCanonicalId: canonicalFormLookup.get(form),
            error: !form || (!en && !ko) ? 'Missing Japanese form or meaning' : undefined,
          };
        });
    } catch {
      // Fall through to CSV/TSV
    }
  }

  const lines = sanitized.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rows: ImportedVocabRow[] = [];
  for (let i = 0; i < Math.min(lines.length, 5000); i++) {
    const line = lines[i];
    const sep = line.includes('\t') ? '\t' : ',';
    const cols = line.split(sep).map((c) => c.replace(/^"|"$/g, '').trim());
    if (i === 0 && /^(japanese|form|word|kanji)$/i.test(cols[0])) continue;
    const form = cols[0] || '';
    const reading = cols[1] || form;
    const en = cols[2] || '';
    const ko = cols[3] || '';
    const notes = cols[4] || undefined;
    const tags = cols[5] ? cols[5].split(';').map((t) => t.trim()).filter(Boolean) : [];
    rows.push({
      form,
      reading,
      en,
      ko,
      notes,
      tags,
      matchedCanonicalId: canonicalFormLookup.get(form),
      error: !form || (!en && !ko) ? 'Requires Japanese form and English or Korean meaning' : undefined,
    });
  }
  return rows;
}

export interface CsvColumnMapping {
  formCol: number;
  readingCol: number;
  enCol: number;
  koCol: number;
  notesCol: number;
  tagsCol: number;
  skipHeader: boolean;
}

export interface MappedVocabImportRow extends ImportedVocabRow {
  isDuplicate: boolean;
}

/**
 * Splits a delimited CSV/TSV text safely into raw columns for interactive column-mapping preview.
 */
export function parseDelimitedPreview(rawText: string, maxRows = 6): { delimiter: string; rows: string[][] } {
  const sanitized = rawText.replace(/<[^>]*>/g, '').trim();
  if (!sanitized) return { delimiter: ',', rows: [] };
  const lines = sanitized.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const delimiter = lines[0]?.includes('\t') ? '\t' : ',';
  const rows = lines.slice(0, maxRows).map((line) =>
    line.split(delimiter).map((c) => c.replace(/^"|"$/g, '').trim())
  );
  return { delimiter, rows };
}

/**
 * Parses CSV/TSV with user-selected column indices and detects duplicates against existing library + batch.
 */
export function parseVocabImportWithMapping(
  rawText: string,
  mapping: CsvColumnMapping,
  canonicalFormLookup: Map<string, string>,
  existingForms: Set<string>
): MappedVocabImportRow[] {
  const sanitized = rawText.replace(/<[^>]*>/g, '').trim();
  if (!sanitized) return [];
  const lines = sanitized.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const sep = lines[0]?.includes('\t') ? '\t' : ',';
  const startIdx = mapping.skipHeader ? 1 : 0;
  const seenInBatch = new Set<string>();
  const out: MappedVocabImportRow[] = [];

  for (let i = startIdx; i < Math.min(lines.length, 5000); i++) {
    const cols = lines[i].split(sep).map((c) => c.replace(/^"|"$/g, '').trim());
    const form = mapping.formCol >= 0 ? cols[mapping.formCol] || '' : '';
    const reading = (mapping.readingCol >= 0 ? cols[mapping.readingCol] : '') || form;
    const en = mapping.enCol >= 0 ? cols[mapping.enCol] || '' : '';
    const ko = mapping.koCol >= 0 ? cols[mapping.koCol] || '' : '';
    const notes = mapping.notesCol >= 0 && cols[mapping.notesCol] ? cols[mapping.notesCol] : undefined;
    const tags =
      mapping.tagsCol >= 0 && cols[mapping.tagsCol]
        ? cols[mapping.tagsCol].split(';').map((t) => t.trim()).filter(Boolean)
        : [];
    const matchedCanonicalId = canonicalFormLookup.get(form);
    const isDuplicate = Boolean(form && (existingForms.has(form) || seenInBatch.has(form)));
    if (form) seenInBatch.add(form);

    out.push({
      form,
      reading,
      en,
      ko,
      notes,
      tags,
      matchedCanonicalId,
      isDuplicate,
      error: !form || (!en && !ko) ? 'Requires Japanese form and English or Korean meaning' : undefined,
    });
  }
  return out;
}

export function exportVocabToCsv(
  rows: { form: string; reading: string; en: string; ko: string; notes?: string; tags?: string[]; level?: string }[]
): string {
  const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
  const header = ['Japanese', 'Reading', 'English', 'Korean', 'Notes', 'Tags', 'Level'].join(',');
  const body = rows.map((r) =>
    [
      esc(r.form),
      esc(r.reading),
      esc(r.en),
      esc(r.ko),
      esc(r.notes || ''),
      esc((r.tags || []).join(';')),
      esc(r.level || ''),
    ].join(',')
  );
  return [header, ...body].join('\n');
}
