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

/** Parse delimited records rather than splitting physical lines or quoted fields. */
function parseDelimitedRecords(rawText: string, limit = 5001): { delimiter: string; rows: string[][]; malformed: boolean } {
  const source = rawText.replace(/^\uFEFF/, '');
  let inQuote = false, delimiter = ',';
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === '"') {
      if (inQuote && source[i + 1] === '"') i++;
      else inQuote = !inQuote;
    } else if (!inQuote && c === '\t') { delimiter = '\t'; break; }
    else if (!inQuote && (c === '\r' || c === '\n')) break;
  }
  const rows: string[][] = [];
  let row: string[] = [], cell = '', quoted = false, afterQuote = false, malformed = false;
  const clean = (v: string) => v.replace(/<[^>]*>/g, '').trim();
  const endCell = () => { row.push(clean(cell)); cell = ''; afterQuote = false; };
  const endRow = () => { endCell(); if (row.some(Boolean)) rows.push(row); row = []; };
  for (let i = 0; i < source.length && rows.length < limit; i++) {
    const c = source[i];
    if (quoted) {
      if (c === '"' && source[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') { quoted = false; afterQuote = true; }
      else cell += c;
      continue;
    }
    if (c === delimiter) endCell();
    else if (c === '\r' || c === '\n') { if (c === '\r' && source[i+1] === '\n') i++; endRow(); }
    else if (c === '"' && !cell.trim() && !afterQuote) { cell = ''; quoted = true; }
    else if (afterQuote && /\s/.test(c)) continue;
    else if (afterQuote || c === '"') { malformed = true; break; }
    else cell += c;
  }
  if (quoted) malformed = true;
  if (!malformed && rows.length < limit && (row.length || cell)) endRow();
  return { delimiter, rows, malformed };
}

export interface CsvColumnMapping {
  formCol: number; readingCol: number; enCol: number; koCol: number; notesCol: number; tagsCol: number; skipHeader: boolean;
}
export interface MappedVocabImportRow extends ImportedVocabRow { isDuplicate: boolean; }

const DEFAULT_VOCAB_MAPPING: CsvColumnMapping = {formCol:0,readingCol:1,enCol:2,koCol:3,notesCol:4,tagsCol:5,skipHeader:false};
const importClean = (value: unknown): string => {
  if (Array.isArray(value)) return value.map(importClean).filter(Boolean).join('; ');
  return typeof value === 'string' || typeof value === 'number' ? String(value).replace(/<[^>]*>/g, '').trim() : '';
};
const invalidImport = (error: string): ImportedVocabRow => ({ form:'', reading:'', en:'', ko:'', error });
function isJsonImport(raw: string) { return /^[\[{]/.test(raw.trim()); }
function jsonImport(raw: string): ImportedVocabRow[] {
  try {
    const parsed = JSON.parse(raw);
    const arr = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.entries) ? parsed.entries : null;
    if (!arr) return [invalidImport('JSON must be an array or an object with entries')];
    return arr.slice(0,5000).map((item: unknown) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return invalidImport('Invalid JSON vocabulary entry');
      const v = item as Record<string,unknown>;
      const form = importClean(v.form ?? v.primaryForm ?? v.japanese), reading = importClean(v.reading ?? v.primaryReading ?? v.kana) || form;
      const en = importClean(v.en ?? v.english ?? v.meaning), ko = importClean(v.ko ?? v.korean);
      const notes = importClean(v.notes) || undefined;
      const tags = Array.isArray(v.tags) ? v.tags.map(importClean).filter(Boolean) : importClean(v.tags).split(';').map(x=>x.trim()).filter(Boolean);
      return {form,reading,en,ko,notes,tags,error:!form||(!en&&!ko)?'Requires Japanese form and English or Korean meaning':undefined};
    });
  } catch { return [invalidImport('Invalid JSON vocabulary list')]; }
}

/** Interactive column mapping displays the same logical records the importer uses. */
export function parseDelimitedPreview(rawText: string, maxRows = 6): { delimiter: string; rows: string[][] } {
  if (isJsonImport(rawText)) return {delimiter:',',rows:[]};
  const parsed = parseDelimitedRecords(rawText,maxRows);
  return {delimiter:parsed.delimiter,rows:parsed.malformed?[]:parsed.rows};
}

export function parseVocabImportWithMapping(rawText: string, mapping: CsvColumnMapping, canonicalFormLookup: Map<string,string>, existingForms: Set<string>): MappedVocabImportRow[] {
  let source: ImportedVocabRow[];
  if (!rawText.trim()) return [];
  if (isJsonImport(rawText)) source = jsonImport(rawText);
  else {
    const parsed = parseDelimitedRecords(rawText);
    if (parsed.malformed) source = [invalidImport('Malformed quoted CSV/TSV field')];
    else {
      const header = parsed.rows[0]?.map(v=>v.toLowerCase()) ?? [];
      const ownHeader = header[0]==='japanese' && header[1]==='reading' && header[2]==='english' && header[3]==='korean';
      source = parsed.rows.slice(mapping.skipHeader||ownHeader?1:0,5001).slice(0,5000).map(cols=>{
        const form = mapping.formCol>=0?cols[mapping.formCol]||'':'';
        const reading = (mapping.readingCol>=0?cols[mapping.readingCol]:'')||form;
        const en = mapping.enCol>=0?cols[mapping.enCol]||'':'', ko = mapping.koCol>=0?cols[mapping.koCol]||'':'';
        const notes = mapping.notesCol>=0?cols[mapping.notesCol]||undefined:undefined;
        const tags = mapping.tagsCol>=0?(cols[mapping.tagsCol]||'').split(';').map(t=>t.trim()).filter(Boolean):[];
        return {form,reading,en,ko,notes,tags,error:!form||(!en&&!ko)?'Requires Japanese form and English or Korean meaning':undefined};
      });
    }
  }
  const seen = new Set<string>();
  return source.map(row=>{
    const isDuplicate = !row.error && !!row.form && (existingForms.has(row.form)||seen.has(row.form));
    if (!row.error && row.form) seen.add(row.form);
    return {...row,matchedCanonicalId:canonicalFormLookup.get(row.form),isDuplicate};
  });
}

/** Safe CSV/TSV/JSON import with standard column order. */
export function parseVocabImportText(rawText:string, canonicalFormLookup:Map<string,string>): ImportedVocabRow[] {
  const header = parseDelimitedPreview(rawText,1).rows[0];
  return parseVocabImportWithMapping(rawText,{...DEFAULT_VOCAB_MAPPING,skipHeader:!!header&&/^(japanese|form|word|kanji)$/i.test(header[0]||'')},canonicalFormLookup,new Set()).map(({isDuplicate,...row})=>row);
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
