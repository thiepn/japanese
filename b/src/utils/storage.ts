import {normalizeWritingReflection} from "./productiveFeedback";
import { normalizeListeningProgress } from './listeningProgress';
import { normalizeGrammarTargetProgress } from './grammarTargetProgress';
import { SENTENCE_DIRECTORY_BY_ID } from '../data/sentenceDirectory';
import {
  ALL_LEVELS,
  AcademyFocusState,
  AssessmentAttemptRecord,
  ComparisonLanguage,
  DailyActivityLog,
  DialogueTurnHistoryEntry,
  EvaluationOutcome,
  FsrsCardState,
  GrammarReviewRecord,
  LearnerSettings,
  LevelId,
  MinedSentenceItem,
  MistakeCategory,
  MistakeEntry,
  PersistedAppState,
  PersonalImportedText,
  PersonalStudyNote,
  PracticeActivityRecord,
  ProficiencyBand,
  ReadingAssessmentRecord,
  ReadingFluencyRecord,
  ReadingMode,
  ReadingWritingDraftRecord,
  ReviewGrade,
  RubySegment,
  SentenceReviewRecord,
  TranslationLanguage,
  UiLanguage,
} from '../types/curriculum';
import { parseAnnotatedJapanese } from './furigana';
import { ensureFsrsSnapshot } from './fsrs';
import { t3 } from './i18n';

export const STORAGE_KEY = 'bunsho_app_state_v1';
export const ROLLBACK_KEY = 'bunsho_app_state_rollback_v1';
const VALID_LEVELS = new Set<LevelId>(ALL_LEVELS);
const VALID_PROFICIENCY_BANDS = new Set<ProficiencyBand>(['A1', 'A2', 'B1', 'B2', 'C1']);
const VALID_EVALUATION_OUTCOMES = new Set<EvaluationOutcome>([
  'correct',
  'incorrect',
  'partial',
  'unrecognized',
  'self_assessed',
  'skipped',
]);
const VALID_GRADES = new Set<ReviewGrade>(['again', 'hard', 'good', 'easy']);
const VALID_FSRS_STATES = new Set<FsrsCardState>(['new', 'learning', 'review', 'relearning']);
const VALID_MISTAKE_CATEGORIES = new Set<MistakeCategory>([
  'particle',
  'conjugation',
  'grammar',
  'word_order',
  'register',
  'reading',
  'unknown',
]);

export const DEFAULT_ACADEMY_FOCUS: AcademyFocusState = {
  sentenceCourse: 'A1.1',
  grammarCourse: 'A1.1',
  readingCourse: 'A1.1',
};

export const DEFAULT_SETTINGS: LearnerSettings = {
  furiganaMode: 'always_on',
  autoPlayAudio: false,
  audioSpeed: 1.0,
  preferredVoiceURI: '',
  theme: 'light',
  seasonalTheme: 'classic',
  dailyNewTarget: 10,
  dailyReviewCap: 50,
  weeklyDaysTarget: 5,
  autoExpandBreakdown: true,
  selectedLevel: 'A1.1',
  soundEffectsEnabled: true,
  emaWishText:
    '毎日少しずつ、日本語の文章を楽しく学びます！ (Step by step every day, I will master Japanese sentences!)',
  showKoreanBridge: false,
  showLanguageBridge: true,
  anchorSentencesOnlyForSrs: false,
  uiLanguage: 'en',
  translationLanguage: 'en',
  comparisonLanguage: 'none',
  academyFocus: { ...DEFAULT_ACADEMY_FOCUS },
};

export function createInitialAppState(): PersistedAppState {
  return {
    version: 3,
    settings: {
      ...DEFAULT_SETTINGS,
      academyFocus: { ...DEFAULT_ACADEMY_FOCUS },
    },
    records: {},
    favorites: [],
    dailyLogs: {},
    completedDialogues: [],
    grammarRecords: {},
    savedGrammarIds: [],
    completedGrammarIds: [],
    readingAssessments: {},
    savedReadingIds: [],
    minedSentences: [],
    personalTexts: [],
    mistakes: [],
    assessmentAttempts: [],
    exposedAssessmentItemIds: [],
    committedReviewEventIds: [],
    conjugationStats: { attempts: 0, correct: 0 },
    readingFluencyLogs: [],
    practiceHistory: [],
    grammarTargetProgress: {},
    listeningProgress: {},
    completedInteractiveDialogues: [],
    personalNotes: [],
    sessionCheckpoints: {},
    readingWritingDrafts: {},
    dialogueHistory: [],
  };
}

export function loadPersistedState(): PersistedAppState {
  if (typeof window === 'undefined') {
    return createInitialAppState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialAppState();
    }
    const parsed = JSON.parse(raw);
    const validated = validateAndNormalizeStateObject(parsed);
    return validated.valid && validated.state ? validated.state : createInitialAppState();
  } catch {
    return createInitialAppState();
  }
}

export function savePersistedState(state: PersistedAppState): { ok: boolean; error?: string } {
  if (typeof window === 'undefined') return { ok: true };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Browser localStorage quota exceeded or unavailable.';
    console.warn('Failed to save learning state to localStorage:', err);
    return { ok: false, error: message };
  }
}

/**
 * Saves an atomic rollback snapshot before applying a backup restore (Spec §79).
 */
export function saveRollbackSnapshot(currentState: PersistedAppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ROLLBACK_KEY, JSON.stringify(currentState));
  } catch {
    // non-fatal if quota is tight
  }
}

export function loadRollbackSnapshot(): PersistedAppState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ROLLBACK_KEY);
    if (!raw) return null;
    const validated = validateAndNormalizeStateObject(JSON.parse(raw));
    return validated.valid && validated.state ? validated.state : null;
  } catch {
    return null;
  }
}

export function clearPersistedState(): PersistedAppState {
  const fresh = createInitialAppState();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }
  return fresh;
}

export interface BackupValidationResult {
  valid: boolean;
  state?: PersistedAppState;
  error?: string;
  sourceVersion?: number;
  importedRecordCount?: number;
  importedFavoriteCount?: number;
  importedGrammarCount?: number;
  importedReadingCount?: number;
  importedMinedCount?: number;
  importedPersonalTextCount?: number;
  warnings?: string[];
}

const SUPPORTED_MAX_SCHEMA_VERSION = 3;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isValidIsoDateString(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const VALID_CHECKPOINT_KINDS = new Set([
  'study',
  'study_session',
  'mixed',
  'mixed_retrieval',
  'reading',
  'reading_passage',
  'dialogue',
  'interactive_dialogue',
  'assessment',
  'grammar_practice',
  'grammar_review',
]);

function sanitizeSessionCheckpoint(
  fallbackId: string,
  val: unknown
): Record<string, unknown> | null {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return null;
  const cp = val as Record<string, unknown>;
  if (typeof cp.kind !== 'string' || !VALID_CHECKPOINT_KINDS.has(cp.kind)) return null;
  const id = typeof cp.id === 'string' && cp.id.trim().length > 0 ? cp.id.slice(0, 120) : fallbackId;
  const updatedAt = typeof cp.updatedAt === 'string' ? cp.updatedAt.slice(0, 64) : '';
  const titleEn = typeof cp.titleEn === 'string' ? cp.titleEn.slice(0, 200) : '';
  const titleKo = typeof cp.titleKo === 'string' ? cp.titleKo.slice(0, 200) : '';
  if (!titleEn && !titleKo) return null;

  const clean: Record<string, unknown> = {
    ...cp,
    id,
    kind: cp.kind,
    updatedAt,
    titleEn: titleEn || titleKo,
    titleKo: titleKo || titleEn,
  };
  if (typeof cp.titleDe === 'string') {
    clean.titleDe = cp.titleDe.slice(0, 200);
  } else {
    delete clean.titleDe;
  }
  if (cp.level !== undefined) {
    if (typeof cp.level === 'string' && VALID_LEVELS.has(cp.level as LevelId)) {
      clean.level = cp.level;
    } else {
      delete clean.level;
    }
  }
  if (cp.currentIndex !== undefined) {
    clean.currentIndex =
      isFiniteNumber(cp.currentIndex) && cp.currentIndex >= 0
        ? Math.floor(cp.currentIndex)
        : 0;
  }
  if (cp.studyQuestionSeed!==undefined) {
    if(typeof cp.studyQuestionSeed==="string")clean.studyQuestionSeed=cp.studyQuestionSeed.slice(0,200);
    else delete clean.studyQuestionSeed;
  }
  if(cp.studyPromptLanguage!==undefined && !["en","ko","de"].includes(String(cp.studyPromptLanguage)))delete clean.studyPromptLanguage;
  for(const flag of ["studyTranscriptRevealed","studyHintUsed","studyVariationRevealed"]) {
    if(cp[flag]!==undefined && typeof cp[flag]!=="boolean")delete clean[flag];
  }
  if(cp.attemptNumber!==undefined)clean.attemptNumber=isFiniteNumber(cp.attemptNumber)?Math.max(1,Math.floor(cp.attemptNumber)):1;
  if (cp.completedCount !== undefined) {
    clean.completedCount =
      isFiniteNumber(cp.completedCount) && cp.completedCount >= 0
        ? Math.floor(cp.completedCount)
        : 0;
  }
  if (cp.sentenceIds !== undefined) {
    clean.sentenceIds = Array.isArray(cp.sentenceIds)
      ? cp.sentenceIds.filter((s): s is string => typeof s === 'string').slice(0, 500)
      : [];
  }
  if(cp.kind==='assessment'&&cp.assessmentKind==='placement'){
    if(id!=='active-placement'||typeof cp.assessmentSeed!=='string')return null;
    clean.assessmentSeed=cp.assessmentSeed.slice(0,200);
    clean.assessmentAnswers=cp.assessmentAnswers&&typeof cp.assessmentAnswers==='object'?Object.fromEntries(Object.entries(cp.assessmentAnswers).filter(([key,value])=>key.length<=120&&Number.isInteger(value)&&Number(value)>=0&&Number(value)<20).slice(0,25)):{};
    clean.exposedItemIds=Array.isArray(cp.exposedItemIds)?cp.exposedItemIds.filter((value):value is string=>typeof value==='string'&&value.length<=120).slice(0,25):[];
    clean.currentIndex=isFiniteNumber(cp.currentIndex)?Math.max(0,Math.min(24,Math.floor(cp.currentIndex))):0;
  }
  if(cp.kind==='grammar_review'){
    if(!Array.isArray(cp.grammarReviewIds)||!cp.grammarReviewRevisions||typeof cp.grammarReviewRevisions!=='object')return null;
    const ids=[...new Set(cp.grammarReviewIds.filter((s):s is string=>typeof s==='string'&&s.length<=120))].slice(0,500);
    const revisions=cp.grammarReviewRevisions as Record<string,unknown>;
    clean.grammarReviewIds=ids.filter(id=>isFiniteNumber(revisions[id])&&Number(revisions[id])>=0);
    clean.grammarReviewRevisions=Object.fromEntries((clean.grammarReviewIds as string[]).map(id=>[id,Math.floor(Number(revisions[id]))]));
    clean.grammarReviewSkipped=isFiniteNumber(cp.grammarReviewSkipped)?Math.max(0,Math.floor(cp.grammarReviewSkipped)):0;
    clean.draftInput=typeof cp.draftInput==='string'?cp.draftInput.slice(0,2000):'';
    clean.revealed=cp.revealed===true;
  }
  if (cp.mixedItemIds !== undefined) {
    clean.mixedItemIds = Array.isArray(cp.mixedItemIds)
      ? cp.mixedItemIds.filter((s): s is string => typeof s === 'string').slice(0, 50)
      : [];
  }
  return clean;
}

export function validateAndNormalizeStateObject(
  input: unknown,
  uiLanguage: UiLanguage = 'en'
): BackupValidationResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      valid: false,
      error: t3(uiLanguage, {
        en: 'Backup file must be a valid JSON object.',
        ko: '백업 파일은 올바른 JSON 객체 형식이어야 합니다.',
        de: 'Die Backup-Datei muss ein gültiges JSON-Objekt sein.',
      }),
    };
  }

  const obj = input as Record<string, unknown>;
  const warnings: string[] = [];

  if (
    !isFiniteNumber(obj.version) ||
    !Number.isInteger(obj.version) ||
    obj.version < 1 ||
    obj.version > SUPPORTED_MAX_SCHEMA_VERSION
  ) {
    return {
      valid: false,
      error: t3(uiLanguage, {
        en: `Missing or unsupported backup schema version (supported: 1–${SUPPORTED_MAX_SCHEMA_VERSION}).`,
        ko: `백업 스키마 버전이 없거나 지원되지 않습니다 (지원 버전: 1–${SUPPORTED_MAX_SCHEMA_VERSION}).`,
        de: `Fehlende oder nicht unterstützte Backup-Schemaversion (unterstützt: 1–${SUPPORTED_MAX_SCHEMA_VERSION}).`,
      }),
    };
  }

  if (!obj.records || typeof obj.records !== 'object' || Array.isArray(obj.records)) {
    return {
      valid: false,
      error: t3(uiLanguage, {
        en: 'Backup is missing a valid "records" dictionary.',
        ko: '백업 파일에 올바른 "records" 항목이 없습니다.',
        de: 'Im Backup fehlt ein gültiger "records"-Abschnitt.',
      }),
    };
  }

  const normalizedSettings: LearnerSettings = {
    ...DEFAULT_SETTINGS,
    academyFocus: { ...DEFAULT_ACADEMY_FOCUS },
  };

  if (obj.settings && typeof obj.settings === 'object' && !Array.isArray(obj.settings)) {
    const s = obj.settings as Record<string, unknown>;
    if (
      s.furiganaMode === 'always_on' ||
      s.furiganaMode === 'always_off' ||
      s.furiganaMode === 'reveal_on_demand'
    ) {
      normalizedSettings.furiganaMode = s.furiganaMode;
    }
    if (typeof s.autoPlayAudio === 'boolean') {
      normalizedSettings.autoPlayAudio = s.autoPlayAudio;
    }
    if (typeof s.audioSpeed === 'number' && s.audioSpeed >= 0.5 && s.audioSpeed <= 1.5) {
      normalizedSettings.audioSpeed = s.audioSpeed;
    }
    if (typeof s.preferredVoiceURI === 'string') {
      normalizedSettings.preferredVoiceURI = s.preferredVoiceURI;
    }
    if (s.theme === 'light' || s.theme === 'dark') {
      normalizedSettings.theme = s.theme;
    }
    if (
      s.seasonalTheme === 'classic' ||
      s.seasonalTheme === 'sakura' ||
      s.seasonalTheme === 'momiji' ||
      s.seasonalTheme === 'yuki'
    ) {
      normalizedSettings.seasonalTheme = s.seasonalTheme;
    }
    if (typeof s.dailyNewTarget === 'number' && s.dailyNewTarget >= 1 && s.dailyNewTarget <= 100) {
      normalizedSettings.dailyNewTarget = Math.round(s.dailyNewTarget);
    }
    if (typeof s.dailyReviewCap === 'number' && s.dailyReviewCap >= 5 && s.dailyReviewCap <= 999) {
      normalizedSettings.dailyReviewCap = Math.round(s.dailyReviewCap);
    }
    if (typeof s.weeklyDaysTarget === 'number' && s.weeklyDaysTarget >= 1 && s.weeklyDaysTarget <= 7) {
      normalizedSettings.weeklyDaysTarget = Math.round(s.weeklyDaysTarget);
    }
    if (typeof s.autoExpandBreakdown === 'boolean') {
      normalizedSettings.autoExpandBreakdown = s.autoExpandBreakdown;
    }
    if (typeof s.selectedLevel === 'string' && VALID_LEVELS.has(s.selectedLevel as LevelId)) {
      normalizedSettings.selectedLevel = s.selectedLevel as LevelId;
      normalizedSettings.academyFocus = {
        sentenceCourse: s.selectedLevel as LevelId,
        grammarCourse: s.selectedLevel as LevelId,
        readingCourse: s.selectedLevel as LevelId,
      };
    }
    if (typeof s.soundEffectsEnabled === 'boolean') {
      normalizedSettings.soundEffectsEnabled = s.soundEffectsEnabled;
    }
    if (typeof s.emaWishText === 'string' && s.emaWishText.trim().length > 0) {
      normalizedSettings.emaWishText = s.emaWishText.slice(0, 220);
    }
    if (typeof s.showKoreanBridge === 'boolean') {
      normalizedSettings.showKoreanBridge = s.showKoreanBridge;
    }
    if (typeof s.showLanguageBridge === 'boolean') {
      normalizedSettings.showLanguageBridge = s.showLanguageBridge;
    } else if (typeof s.showKoreanBridge === 'boolean') {
      normalizedSettings.showLanguageBridge = s.showKoreanBridge;
    }
    if (typeof s.anchorSentencesOnlyForSrs === 'boolean') {
      normalizedSettings.anchorSentencesOnlyForSrs = s.anchorSentencesOnlyForSrs;
    }
    if (s.uiLanguage === 'en' || s.uiLanguage === 'ko' || s.uiLanguage === 'de') {
      normalizedSettings.uiLanguage = s.uiLanguage as UiLanguage;
    }
    if (
      s.translationLanguage === 'en' ||
      s.translationLanguage === 'ko' ||
      s.translationLanguage === 'de' ||
      s.translationLanguage === 'both' ||
      s.translationLanguage === 'hidden'
    ) {
      normalizedSettings.translationLanguage = s.translationLanguage as TranslationLanguage;
    }
    if (
      s.comparisonLanguage === 'none' ||
      s.comparisonLanguage === 'en' ||
      s.comparisonLanguage === 'ko' ||
      s.comparisonLanguage === 'de'
    ) {
      normalizedSettings.comparisonLanguage = s.comparisonLanguage as ComparisonLanguage;
    }
    if (s.academyFocus && typeof s.academyFocus === 'object' && !Array.isArray(s.academyFocus)) {
      const af = s.academyFocus as Record<string, unknown>;
      normalizedSettings.academyFocus = {
        sentenceCourse:
          typeof af.sentenceCourse === 'string' && VALID_LEVELS.has(af.sentenceCourse as LevelId)
            ? (af.sentenceCourse as LevelId)
            : normalizedSettings.selectedLevel,
        grammarCourse:
          typeof af.grammarCourse === 'string' && VALID_LEVELS.has(af.grammarCourse as LevelId)
            ? (af.grammarCourse as LevelId)
            : normalizedSettings.selectedLevel,
        readingCourse:
          typeof af.readingCourse === 'string' && VALID_LEVELS.has(af.readingCourse as LevelId)
            ? (af.readingCourse as LevelId)
            : normalizedSettings.selectedLevel,
      };
    }
    if (s.preferredBidirDirection === 'jp_to_ui' || s.preferredBidirDirection === 'ui_to_jp') {
      normalizedSettings.preferredBidirDirection = s.preferredBidirDirection;
    }
    if (s.preferredScrambleMode === 'flexible' || s.preferredScrambleMode === 'exact') {
      normalizedSettings.preferredScrambleMode = s.preferredScrambleMode;
    }
    if (s.preferredReadingMode === 'intensive' || s.preferredReadingMode === 'extensive') {
      normalizedSettings.preferredReadingMode = s.preferredReadingMode;
    }
    if (
      typeof s.preferredMixedSessionSize === 'number' &&
      Number.isInteger(s.preferredMixedSessionSize) &&
      s.preferredMixedSessionSize >= 4 &&
      s.preferredMixedSessionSize <= 30
    ) {
      normalizedSettings.preferredMixedSessionSize = s.preferredMixedSessionSize;
    }
    if (
      typeof s.preferredPracticeFormat === 'string' &&
      [
        'flashcard',
        'listening_first',
        'particle_cloze',
        'sentence_scramble',
        'typed_recall',
        'bidirectional_translation',
        'dictation',
        'listening_comprehension',
        'grammar_cloze',
        'sentence_transformation',
        'sentence_variation',
      ].includes(s.preferredPracticeFormat)
    ) {
      normalizedSettings.preferredPracticeFormat = s.preferredPracticeFormat as LearnerSettings['preferredPracticeFormat'];
    }
    if (typeof s.preferredDictationStrictKanji === 'boolean') {
      normalizedSettings.preferredDictationStrictKanji = s.preferredDictationStrictKanji;
    }
    if (typeof s.swipeGradingEnabled === 'boolean') {
      normalizedSettings.swipeGradingEnabled = s.swipeGradingEnabled;
    }
    if (
      s.romajiInputMode === 'off' ||
      s.romajiInputMode === 'hiragana' ||
      s.romajiInputMode === 'katakana'
    ) {
      normalizedSettings.romajiInputMode = s.romajiInputMode;
    }
  }

  const normalizedMinedSentences: MinedSentenceItem[] = [];
  const validMinedIds = new Set<string>();
  if (Array.isArray(obj.minedSentences)) {
    for (const item of obj.minedSentences) {
      if (!item || typeof item !== 'object') continue;
      const m = item as Record<string, unknown>;
      if (typeof m.id === 'string' && typeof m.japanese === 'string' && typeof m.english === 'string') {
        const fallbackTitle =
          typeof m.sourceTitle === 'string'
            ? m.sourceTitle
            : typeof m.sourceReadingTitle === 'string'
            ? m.sourceReadingTitle
            : 'Reading Passage';
        let segments: RubySegment[];
        if (Array.isArray(m.segments) && m.segments.length > 0) {
          segments = m.segments.filter(
            (seg): seg is RubySegment =>
              Boolean(seg) && typeof seg === 'object' && typeof (seg as RubySegment).text === 'string'
          );
        } else {
          const annotated =
            typeof m.annotatedJapanese === 'string' ? m.annotatedJapanese : m.japanese;
          segments = parseAnnotatedJapanese(annotated).segments;
        }
        normalizedMinedSentences.push({
          id: m.id,
          sourceReadingId: typeof m.sourceReadingId === 'string' ? m.sourceReadingId : '',
          sourceTitle: fallbackTitle,
          level:
            typeof m.level === 'string' && VALID_LEVELS.has(m.level as LevelId)
              ? (m.level as LevelId)
              : 'A1.1',
          japanese: m.japanese,
          segments,
          english: m.english,
          savedDate: typeof m.savedDate === 'string' ? m.savedDate : '',
          note: typeof m.note === 'string' ? m.note.slice(0, 400) : undefined,
          reviewActive: Boolean(m.reviewActive),
          tags: Array.isArray(m.tags)
            ? m.tags.filter((t): t is string => typeof t === 'string').slice(0, 8)
            : undefined,
        });
        validMinedIds.add(m.id);
      }
    }
  }

  const normalizedRecords: Record<string, SentenceReviewRecord> = {};
  const rawRecords = obj.records as Record<string, unknown>;
  let importedRecordCount = 0;
  let skippedUnknownRecords = 0;

  for (const [sentenceId, recVal] of Object.entries(rawRecords)) {
    if (!SENTENCE_DIRECTORY_BY_ID[sentenceId] && !validMinedIds.has(sentenceId)) {
      skippedUnknownRecords++;
      continue;
    }
    if (!recVal || typeof recVal !== 'object' || Array.isArray(recVal)) {
      return {
        valid: false,
        error: t3(uiLanguage, {
          en: `Invalid review record format for ${sentenceId}.`,
          ko: `문장 복습 기록 형식이 올바르지 않습니다 (${sentenceId}).`,
          de: `Ungültiges Wiederholungsformat für Satz ${sentenceId}.`,
        }),
      };
    }
    const r = recVal as Record<string, unknown>;
    if (
      !isFiniteNumber(r.repetitions) ||
      !isFiniteNumber(r.intervalDays) ||
      !isFiniteNumber(r.easeFactor) ||
      !isValidIsoDateString(r.dueDate) ||
      !isValidIsoDateString(r.lastReviewedDate) ||
      !isValidIsoDateString(r.firstStudiedDate) ||
      !isFiniteNumber(r.totalReviews) ||
      !isFiniteNumber(r.lapses) ||
      typeof r.lastGrade !== 'string' ||
      !VALID_GRADES.has(r.lastGrade as ReviewGrade)
    ) {
      return {
        valid: false,
        error: t3(uiLanguage, {
          en: `Corrupted fields in review record ${sentenceId}.`,
          ko: `문장 복습 기록에 손상된 필드가 있습니다 (${sentenceId}).`,
          de: `Beschädigte Felder im Wiederholungseintrag ${sentenceId}.`,
        }),
      };
    }

    normalizedRecords[sentenceId] = {
      sentenceId,
      repetitions: Math.max(0, Math.floor(r.repetitions)),
      intervalDays: Math.max(0, Math.floor(r.intervalDays)),
      easeFactor: Math.max(1.3, Math.min(3.5, Number(r.easeFactor))),
      dueDate: r.dueDate,
      lastReviewedDate: r.lastReviewedDate,
      firstStudiedDate: r.firstStudiedDate,
      totalReviews: Math.max(1, Math.floor(r.totalReviews)),
      lapses: Math.max(0, Math.floor(r.lapses)),
      lastGrade: r.lastGrade as ReviewGrade,
      suspended: Boolean(r.suspended),
      lastEventId: typeof r.lastEventId === 'string' ? r.lastEventId : undefined,
      gradeHistory: Array.isArray(r.gradeHistory) ? (r.gradeHistory as SentenceReviewRecord['gradeHistory']) : [],
    };
    importedRecordCount++;
  }

  if (skippedUnknownRecords > 0) {
    warnings.push(
      t3(uiLanguage, {
        en: `Skipped ${skippedUnknownRecords} unknown sentence record ID(s) not present in this corpus version.`,
        ko: `현재 말뭉치 버전에 없는 알 수 없는 문장 기록 ${skippedUnknownRecords}개를 건너뛰었습니다.`,
        de: `${skippedUnknownRecords} unbekannte Satzeinträge außerhalb dieser Korpusversion wurden übersprungen.`,
      })
    );
  }

  const normalizedFavorites: string[] = [];
  if (Array.isArray(obj.favorites)) {
    for (const favId of obj.favorites) {
      if (
        typeof favId === 'string' &&
        (SENTENCE_DIRECTORY_BY_ID[favId] || validMinedIds.has(favId)) &&
        !normalizedFavorites.includes(favId)
      ) {
        normalizedFavorites.push(favId);
      }
    }
  }

  const normalizedCompletedDialogues: string[] = [];
  if (Array.isArray(obj.completedDialogues)) {
    for (const unitId of obj.completedDialogues) {
      if (typeof unitId === 'string' && !normalizedCompletedDialogues.includes(unitId)) {
        normalizedCompletedDialogues.push(unitId);
      }
    }
  }

  const normalizedLogs: Record<string, DailyActivityLog> = {};
  if (obj.dailyLogs && typeof obj.dailyLogs === 'object' && !Array.isArray(obj.dailyLogs)) {
    for (const [dateKey, logVal] of Object.entries(obj.dailyLogs as Record<string, unknown>)) {
      if (!isValidIsoDateString(dateKey) || !logVal || typeof logVal !== 'object') {
        continue;
      }
      const l = logVal as Record<string, unknown>;
      const g = (l.grades && typeof l.grades === 'object' ? l.grades : {}) as Record<string, unknown>;
      normalizedLogs[dateKey] = {
        date: dateKey,
        newStudiedCount: typeof l.newStudiedCount === 'number' ? Math.max(0, l.newStudiedCount) : 0,
        reviewsCompletedCount:
          typeof l.reviewsCompletedCount === 'number' ? Math.max(0, l.reviewsCompletedCount) : 0,
        practiceCount: typeof l.practiceCount === 'number' ? Math.max(0, l.practiceCount) : 0,
        grades: {
          again: typeof g.again === 'number' ? Math.max(0, g.again) : 0,
          hard: typeof g.hard === 'number' ? Math.max(0, g.hard) : 0,
          good: typeof g.good === 'number' ? Math.max(0, g.good) : 0,
          easy: typeof g.easy === 'number' ? Math.max(0, g.easy) : 0,
        },
      };
    }
  }

  const normalizedGrammarRecords: Record<string, GrammarReviewRecord> = {};
  if (obj.grammarRecords && typeof obj.grammarRecords === 'object' && !Array.isArray(obj.grammarRecords)) {
    for (const [gId, val] of Object.entries(obj.grammarRecords as Record<string, unknown>)) {
      if (!val || typeof val !== 'object' || Array.isArray(val)) {
        return {
          valid: false,
          error: t3(uiLanguage, {
            en: `Invalid grammar review record format for ${gId}.`,
            ko: `문법 복습 기록 형식이 올바르지 않습니다 (${gId}).`,
            de: `Ungültiges Grammatik-Wiederholungsformat für ${gId}.`,
          }),
        };
      }
      const r = val as Record<string, unknown>;
      if (
        !isFiniteNumber(r.repetitions) ||
        !isFiniteNumber(r.intervalDays) ||
        !isFiniteNumber(r.easeFactor) ||
        !isValidIsoDateString(r.dueDate) ||
        !isValidIsoDateString(r.lastReviewedDate) ||
        !isValidIsoDateString(r.firstStudiedDate) ||
        !isFiniteNumber(r.totalReviews) ||
        !isFiniteNumber(r.lapses) ||
        typeof r.lastGrade !== 'string' ||
        !VALID_GRADES.has(r.lastGrade as ReviewGrade)
      ) {
        return {
          valid: false,
          error: t3(uiLanguage, {
            en: `Corrupted fields in grammar review record ${gId}.`,
            ko: `문법 복습 기록에 손상된 필드가 있습니다 (${gId}).`,
            de: `Beschädigte Felder im Grammatik-Wiederholungseintrag ${gId}.`,
          }),
        };
      }
      {
        let fsrs: GrammarReviewRecord['fsrs'];
        if (r.fsrs && typeof r.fsrs === 'object' && !Array.isArray(r.fsrs)) {
          const f = r.fsrs as Record<string, unknown>;
          if (
            f.algorithm === 'fsrs-4.5' &&
            isFiniteNumber(f.stability) &&
            isFiniteNumber(f.difficulty) &&
            typeof f.state === 'string' &&
            VALID_FSRS_STATES.has(f.state as FsrsCardState)
          ) {
            fsrs = {
              algorithm: 'fsrs-4.5',
              stability: Math.max(0.1, f.stability),
              difficulty: Math.min(10, Math.max(1, f.difficulty)),
              elapsedDays: isFiniteNumber(f.elapsedDays) ? Math.max(0, f.elapsedDays) : 0,
              scheduledDays: isFiniteNumber(f.scheduledDays) ? Math.max(0, f.scheduledDays) : 0,
              state: f.state as FsrsCardState,
            };
          }
        }
        const baseGrammarRecord: GrammarReviewRecord = {
          grammarId: gId,
          repetitions: Math.max(0, Math.floor(r.repetitions)),
          intervalDays: Math.max(0, Math.floor(r.intervalDays)),
          easeFactor: Math.max(1.3, Math.min(3.5, Number(r.easeFactor))),
          dueDate: r.dueDate,
          lastReviewedDate: r.lastReviewedDate,
          firstStudiedDate: r.firstStudiedDate,
          totalReviews: Math.max(1, Math.floor(r.totalReviews)),
          lapses: Math.max(0, Math.floor(r.lapses)),
          lastGrade: r.lastGrade as ReviewGrade,
          suspended: Boolean(r.suspended),
          lastEventId: typeof r.lastEventId === 'string' ? r.lastEventId : undefined,
          fsrs,
        };
        if (!baseGrammarRecord.fsrs) {
          baseGrammarRecord.fsrs = ensureFsrsSnapshot(baseGrammarRecord) ?? undefined;
        }
        normalizedGrammarRecords[gId] = baseGrammarRecord;
      }
    }
  }

  const normalizedSavedGrammarIds: string[] = Array.isArray(obj.savedGrammarIds)
    ? Array.from(new Set(obj.savedGrammarIds.filter((x): x is string => typeof x === 'string')))
    : [];

  const normalizedCompletedGrammarIds: string[] = Array.isArray(obj.completedGrammarIds)
    ? Array.from(new Set(obj.completedGrammarIds.filter((x): x is string => typeof x === 'string')))
    : [];

  const normalizedReadingAssessments: Record<string, ReadingAssessmentRecord> = {};
  if (obj.readingAssessments && typeof obj.readingAssessments === 'object' && !Array.isArray(obj.readingAssessments)) {
    for (const [rId, val] of Object.entries(obj.readingAssessments as Record<string, unknown>)) {
      if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
      const r = val as Record<string, unknown>;
      if (typeof r.score === 'number' && typeof r.totalQuestions === 'number') {
        const cleanScore = Math.max(0, Math.floor(r.score));
        const cleanBest =
          typeof r.bestScore === 'number'
            ? Math.max(cleanScore, Math.floor(r.bestScore))
            : cleanScore;
        const cleanAttempts =
          typeof r.attempts === 'number'
            ? Math.max(0, Math.floor(r.attempts))
            : r.passed ||
                cleanScore > 0 ||
                (typeof r.completedDate === 'string' && r.completedDate.length > 0)
              ? 1
              : 0;
        const cleanTotalQuestions =
          cleanAttempts > 0
            ? Math.max(1, Math.floor(r.totalQuestions))
            : Math.max(0, Math.floor(r.totalQuestions));
        normalizedReadingAssessments[rId] = {
          readingId: rId,
          completedDate: typeof r.completedDate === 'string' ? r.completedDate : '',
          score: cleanScore,
          bestScore: cleanBest,
          totalQuestions: cleanTotalQuestions,
          passed: Boolean(r.passed),
          perfectScore:
            typeof r.perfectScore === 'boolean'
              ? r.perfectScore
              : cleanAttempts > 0 && cleanTotalQuestions > 0 && cleanBest >= cleanTotalQuestions,
          attempts: cleanAttempts,
          lastBlockIndex:
            typeof r.lastBlockIndex === 'number' ? Math.max(0, Math.floor(r.lastBlockIndex)) : undefined,
          lastMode:
            r.lastMode === 'intensive' || r.lastMode === 'extensive'
              ? (r.lastMode as ReadingMode)
              : undefined,
          translationRevealed:
            typeof r.translationRevealed === 'boolean' ? r.translationRevealed : undefined,
          assistanceUsed: Array.isArray(r.assistanceUsed)
            ? r.assistanceUsed.filter((x): x is string => typeof x === 'string')
            : undefined,
        };
      }
    }
  }

  const normalizedSavedReadingIds: string[] = Array.isArray(obj.savedReadingIds)
    ? Array.from(new Set(obj.savedReadingIds.filter((x): x is string => typeof x === 'string')))
    : [];

  // normalizedMinedSentences already normalized above so SM-2 records & favorites retain mined IDs.

  const normalizedPersonalTexts: PersonalImportedText[] = [];
  if (Array.isArray(obj.personalTexts)) {
    for (const item of obj.personalTexts) {
      if (!item || typeof item !== 'object') continue;
      const p = item as Record<string, unknown>;
      if (typeof p.id === 'string' && typeof p.rawText === 'string' && p.rawText.trim().length > 0) {
        normalizedPersonalTexts.push({
          id: p.id,
          title:
            typeof p.title === 'string' && p.title.trim().length > 0
              ? p.title.slice(0, 140)
              : 'Imported Japanese Text',
          rawText: p.rawText.slice(0, 20_000),
          createdDate: typeof p.createdDate === 'string' ? p.createdDate : '',
          note: typeof p.note === 'string' ? p.note.slice(0, 500) : undefined,
          bookmarked: Boolean(p.bookmarked),
          lastParagraphIndex:
            typeof p.lastParagraphIndex === 'number' ? Math.max(0, Math.floor(p.lastParagraphIndex)) : 0,
        });
      }
    }
  }

  const normalizedMistakes: MistakeEntry[] = [];
  if (Array.isArray(obj.mistakes)) {
    for (const item of obj.mistakes) {
      if (!item || typeof item !== 'object') continue;
      const m = item as Record<string, unknown>;
      if (
        typeof m.id === 'string' &&
        (m.academy === 'sentence' ||
          m.academy === 'grammar' ||
          m.academy === 'reading' ||
          m.academy === 'conjugation' ||
          m.academy === 'assessment') &&
        typeof m.prompt === 'string' &&
        typeof m.expectedAnswer === 'string'
      ) {
        normalizedMistakes.push({
          id: m.id,
          academy: m.academy,
          level:
            typeof m.level === 'string' && VALID_LEVELS.has(m.level as LevelId)
              ? (m.level as LevelId)
              : 'A1.1',
          sourceId: typeof m.sourceId === 'string' ? m.sourceId : '',
          prompt: m.prompt,
          userAnswer: typeof m.userAnswer === 'string' ? m.userAnswer : '',
          expectedAnswer: m.expectedAnswer,
          explanation: typeof m.explanation === 'string' ? m.explanation : '',
          timestamp: typeof m.timestamp === 'string' ? m.timestamp : '',
          resolved: Boolean(m.resolved),
          dismissed: Boolean(m.dismissed),
          category:
            typeof m.category === 'string' && VALID_MISTAKE_CATEGORIES.has(m.category as MistakeCategory)
              ? (m.category as MistakeCategory)
              : undefined,
          reassessedAt: typeof m.reassessedAt === 'string' ? m.reassessedAt : undefined,
        });
      }
    }
  }

  const normalizedAssessmentAttempts: AssessmentAttemptRecord[] = [];
  if (Array.isArray(obj.assessmentAttempts)) {
    for (const item of obj.assessmentAttempts) {
      if (!item || typeof item !== 'object') continue;
      const a = item as Record<string, unknown>;
      if (
        typeof a.id === 'string' &&
        typeof a.assessmentId === 'string' &&
        typeof a.objectiveCorrect === 'number' &&
        typeof a.objectiveTotal === 'number'
      ) {
        const normalizedConstrainedCounts: Partial<Record<EvaluationOutcome, number>> | undefined =
          a.constrainedOutcomeCounts &&
          typeof a.constrainedOutcomeCounts === 'object' &&
          !Array.isArray(a.constrainedOutcomeCounts)
            ? Object.entries(a.constrainedOutcomeCounts as Record<string, unknown>).reduce<
                Partial<Record<EvaluationOutcome, number>>
              >((acc, [k, v]) => {
                if (VALID_EVALUATION_OUTCOMES.has(k as EvaluationOutcome) && typeof v === 'number' && v >= 0) {
                  acc[k as EvaluationOutcome] = Math.floor(v);
                }
                return acc;
              }, {})
            : undefined;
        const normalizedTargetOutcomes: Record<string, EvaluationOutcome> | undefined =
          a.targetOutcomes && typeof a.targetOutcomes === 'object' && !Array.isArray(a.targetOutcomes)
            ? Object.entries(a.targetOutcomes as Record<string, unknown>).reduce<
                Record<string, EvaluationOutcome>
              >((acc, [k, v]) => {
                if (typeof v === 'string' && VALID_EVALUATION_OUTCOMES.has(v as EvaluationOutcome)) {
                  acc[k] = v as EvaluationOutcome;
                }
                return acc;
              }, {})
            : undefined;
        normalizedAssessmentAttempts.push({
          id: a.id,
          assessmentId: a.assessmentId,
          level:
            a.level === 'PLACEMENT' ||
            (typeof a.level === 'string' && VALID_LEVELS.has(a.level as LevelId)) ||
            (typeof a.level === 'string' && VALID_PROFICIENCY_BANDS.has(a.level as ProficiencyBand))
              ? (a.level as LevelId | ProficiencyBand | 'PLACEMENT')
              : 'A1.1',
          assessmentKind:
            a.assessmentKind === 'unit' ||
            a.assessmentKind === 'course' ||
            a.assessmentKind === 'proficiency' ||
            a.assessmentKind === 'placement'
              ? a.assessmentKind
              : undefined,
          revision: typeof a.revision === 'string' ? a.revision : undefined,
          title: typeof a.title === 'string' ? a.title : a.assessmentId,
          completedAt: typeof a.completedAt === 'string' ? a.completedAt : '',
          isFamiliarRetake: Boolean(a.isFamiliarRetake),
          objectiveCorrect: Math.max(0, Math.floor(a.objectiveCorrect)),
          objectiveTotal: Math.max(1, Math.floor(a.objectiveTotal)),
          selfAssessedScore:
            typeof a.selfAssessedScore === 'number' ? Math.max(0, Math.floor(a.selfAssessedScore)) : undefined,
          selfAssessedMax:
            typeof a.selfAssessedMax === 'number' ? Math.max(1, Math.floor(a.selfAssessedMax)) : undefined,
          constrainedOutcomeCounts:
            normalizedConstrainedCounts && Object.keys(normalizedConstrainedCounts).length > 0
              ? normalizedConstrainedCounts
              : undefined,
          targetOutcomes:
            normalizedTargetOutcomes && Object.keys(normalizedTargetOutcomes).length > 0
              ? normalizedTargetOutcomes
              : undefined,
          assistanceUsed: Array.isArray(a.assistanceUsed)
            ? a.assistanceUsed.filter((x): x is string => typeof x === 'string')
            : [],
          suggestedSentenceCourse:
            typeof a.suggestedSentenceCourse === 'string' &&
            VALID_LEVELS.has(a.suggestedSentenceCourse as LevelId)
              ? (a.suggestedSentenceCourse as LevelId)
              : undefined,
          suggestedGrammarCourse:
            typeof a.suggestedGrammarCourse === 'string' &&
            VALID_LEVELS.has(a.suggestedGrammarCourse as LevelId)
              ? (a.suggestedGrammarCourse as LevelId)
              : undefined,
          suggestedReadingCourse:
            typeof a.suggestedReadingCourse === 'string' &&
            VALID_LEVELS.has(a.suggestedReadingCourse as LevelId)
              ? (a.suggestedReadingCourse as LevelId)
              : undefined,
          placementEvidence: a.assessmentKind==='placement' && a.placementEvidence && typeof a.placementEvidence==='object' ? (() => {
            const e=a.placementEvidence as Record<string,unknown>;
            const axis=(value:unknown)=>{
              if(!Array.isArray(value))return [];
              const seen=new Set<string>();
              return value.filter((row):row is {level:LevelId;total:number;answered:number;correct:number}=>{
                if(!row||typeof row!=='object'||!VALID_LEVELS.has(row.level)||seen.has(row.level)||![row.total,row.answered,row.correct].every(Number.isInteger)||row.correct<0||row.answered<row.correct||row.total<row.answered||row.total>25)return false;
                seen.add(row.level);return true;
              }).slice(0,10).map(({level,total,answered,correct})=>({level,total,answered,correct}));
            };
            const grammar=axis(e.grammar),reading=axis(e.reading);
            return grammar.length&&reading.length?{grammar,reading}:undefined;
          })():undefined,
          attemptSeed: typeof a.attemptSeed === 'string' ? a.attemptSeed : undefined,
        });
      }
    }
  }

  const normalizedExposedAssessmentIds: string[] = Array.isArray(obj.exposedAssessmentItemIds)
    ? Array.from(new Set(obj.exposedAssessmentItemIds.filter((x): x is string => typeof x === 'string')))
    : [];

  const normalizedCommittedEventIds: string[] = Array.isArray(obj.committedReviewEventIds)
    ? Array.from(new Set(obj.committedReviewEventIds.filter((x): x is string => typeof x === 'string'))).slice(-200)
    : [];

  const rawConj = obj.conjugationStats as Record<string, unknown> | undefined;
  const normalizedConjugationStats =
    rawConj && typeof rawConj === 'object' && !Array.isArray(rawConj)
      ? {
          attempts: typeof rawConj.attempts === 'number' ? Math.max(0, Math.floor(rawConj.attempts)) : 0,
          correct: typeof rawConj.correct === 'number' ? Math.max(0, Math.floor(rawConj.correct)) : 0,
        }
      : { attempts: 0, correct: 0 };

  const normalizedReadingFluencyLogs: ReadingFluencyRecord[] = [];
  if (Array.isArray(obj.readingFluencyLogs)) {
    for (const item of obj.readingFluencyLogs) {
      if (!item || typeof item !== 'object') continue;
      const f = item as Record<string, unknown>;
      if (
        typeof f.readingId === 'string' &&
        isFiniteNumber(f.elapsedSeconds) &&
        isFiniteNumber(f.charCount) &&
        isFiniteNumber(f.charsPerMinute)
      ) {
        normalizedReadingFluencyLogs.push({
          id: typeof f.id === 'string' ? f.id : undefined,
          readingId: f.readingId,
          level:
            typeof f.level === 'string' && VALID_LEVELS.has(f.level as LevelId)
              ? (f.level as LevelId)
              : undefined,
          completedAt: typeof f.completedAt === 'string' ? f.completedAt : '',
          elapsedSeconds: Math.max(1, Math.round(f.elapsedSeconds)),
          charCount: Math.max(1, Math.round(f.charCount)),
          charsPerMinute: Math.max(1, Math.round(f.charsPerMinute)),
          mode: f.mode === 'extensive' ? 'extensive' : 'intensive',
          assisted: Boolean(f.assisted),
          rereadNumber: isFiniteNumber(f.rereadNumber) ? Math.max(1, Math.floor(f.rereadNumber)) : 1,
        });
      }
    }
  }

  const normalizedPracticeHistory: PracticeActivityRecord[] = [];
  if (Array.isArray(obj.practiceHistory)) {
    for (const item of obj.practiceHistory) {
      if (!item || typeof item !== 'object') continue;
      const p = item as Record<string, unknown>;
      if (typeof p.id === 'string' && typeof p.format === 'string' && isFiniteNumber(p.totalItems)) {
        const outcomes: Partial<Record<EvaluationOutcome, number>> = {};
        if (p.outcomes && typeof p.outcomes === 'object' && !Array.isArray(p.outcomes)) {
          for (const [k, v] of Object.entries(p.outcomes as Record<string, unknown>)) {
            if (VALID_EVALUATION_OUTCOMES.has(k as EvaluationOutcome) && isFiniteNumber(v) && v >= 0) {
              outcomes[k as EvaluationOutcome] = Math.floor(v);
            }
          }
        }
        normalizedPracticeHistory.push({
          id: p.id,
          format: p.format as PracticeActivityRecord['format'],
          completedAt: typeof p.completedAt === 'string' ? p.completedAt : '',
          level:
            typeof p.level === 'string' && VALID_LEVELS.has(p.level as LevelId)
              ? (p.level as LevelId)
              : undefined,
          unitId: typeof p.unitId === 'string' ? p.unitId : undefined,
          targetIds: Array.isArray(p.targetIds)
            ? p.targetIds.filter((t): t is string => typeof t === 'string').slice(0, 12)
            : undefined,
          writingReflection: (p.format === "extended_writing" || p.format === "sentence_variation") && outcomes.self_assessed ? normalizeWritingReflection(p.writingReflection) : undefined,
          itemId: typeof p.itemId === 'string' ? p.itemId : undefined,
          outcomes,
          assistedCount: isFiniteNumber(p.assistedCount) ? Math.max(0, Math.floor(p.assistedCount)) : 0,
          totalItems: Math.max(0, Math.floor(p.totalItems)),
        });
      }
    }
  }

  const normalizedCompletedInteractiveDialogues: string[] = Array.isArray(
    obj.completedInteractiveDialogues
  )
    ? Array.from(
        new Set(obj.completedInteractiveDialogues.filter((x): x is string => typeof x === 'string'))
      )
    : [];

  const normalizedPersonalNotes: PersonalStudyNote[] = [];
  if (Array.isArray(obj.personalNotes)) {
    for (const item of obj.personalNotes) {
      if (!item || typeof item !== 'object') continue;
      const n = item as Record<string, unknown>;
      if (typeof n.id === 'string' && typeof n.body === 'string' && n.body.trim().length > 0) {
        normalizedPersonalNotes.push({
          id: n.id,
          title: typeof n.title === 'string' && n.title.trim().length > 0 ? n.title.slice(0, 160) : 'Study Note',
          body: n.body.slice(0, 5000),
          updatedDate: typeof n.updatedDate === 'string' ? n.updatedDate : '',
        });
      }
    }
  } else if (obj.personalNotes && typeof obj.personalNotes === 'object') {
    for (const [k, v] of Object.entries(obj.personalNotes as Record<string, unknown>)) {
      if (typeof v === 'string' && v.trim().length > 0) {
        normalizedPersonalNotes.push({
          id: k,
          title: k,
          body: v.slice(0, 5000),
          updatedDate: '',
        });
      }
    }
  }

  const normalizedSessionCheckpoints: Record<string, unknown> = {};
  if (
    obj.sessionCheckpoints &&
    typeof obj.sessionCheckpoints === 'object' &&
    !Array.isArray(obj.sessionCheckpoints)
  ) {
    for (const [cpKey, cpVal] of Object.entries(obj.sessionCheckpoints as Record<string, unknown>)) {
      const sanitized = sanitizeSessionCheckpoint(cpKey, cpVal);
      if (sanitized) {
        normalizedSessionCheckpoints[cpKey] = sanitized;
      }
    }
  }

  const normalizedReadingWritingDrafts: Record<string, ReadingWritingDraftRecord> = {};
  if (
    obj.readingWritingDrafts &&
    typeof obj.readingWritingDrafts === 'object' &&
    !Array.isArray(obj.readingWritingDrafts)
  ) {
    for (const [rId, val] of Object.entries(obj.readingWritingDrafts as Record<string, unknown>)) {
      if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
      const d = val as Record<string, unknown>;
      if (typeof d.draft === 'string') {
        normalizedReadingWritingDrafts[rId] = {
          readingId: typeof d.readingId === 'string' ? d.readingId : rId,
          draft: d.draft.slice(0, 4000),
          modelRevealed: Boolean(d.modelRevealed),
          checkedRubric: Array.isArray(d.checkedRubric)
            ? d.checkedRubric.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0)
            : [],
          submitted: Boolean(d.submitted),
          updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : '',
        };
      }
    }
  }

  const normalizedDialogueHistory: DialogueTurnHistoryEntry[] = [];
  if (Array.isArray(obj.dialogueHistory)) {
    for (const item of obj.dialogueHistory) {
      if (!item || typeof item !== 'object') continue;
      const h = item as Record<string, unknown>;
      if (
        typeof h.id === 'string' &&
        typeof h.scenarioId === 'string' &&
        typeof h.turnId === 'string' &&
        typeof h.learnerInput === 'string' &&
        typeof h.outcome === 'string' &&
        VALID_EVALUATION_OUTCOMES.has(h.outcome as EvaluationOutcome)
      ) {
        normalizedDialogueHistory.push({
          id: h.id,
          scenarioId: h.scenarioId,
          level:
            typeof h.level === 'string' && VALID_LEVELS.has(h.level as LevelId)
              ? (h.level as LevelId)
              : 'A1.1',
          turnId: h.turnId,
          turnRole:
            h.turnRole === 'partner' ||
            h.turnRole === 'learner_cloze' ||
            h.turnRole === 'learner_branch' ||
            h.turnRole === 'learner_produce'
              ? h.turnRole
              : 'learner_produce',
          learnerInput: h.learnerInput.slice(0, 1500),
          modelAnswerJa: typeof h.modelAnswerJa === 'string' ? h.modelAnswerJa.slice(0, 1500) : undefined,
          modelRevealed: Boolean(h.modelRevealed),
          outcome: h.outcome as EvaluationOutcome,
          timestamp: typeof h.timestamp === 'string' ? h.timestamp : '',
        });
      }
    }
  }

  return {
    valid: true,
    sourceVersion: obj.version,
    warnings,
    state: {
      version: 3,
      settings: normalizedSettings,
      records: normalizedRecords,
      favorites: normalizedFavorites,
      dailyLogs: normalizedLogs,
      completedDialogues: normalizedCompletedDialogues,
      lastOmikujiDate:
        typeof obj.lastOmikujiDate === 'string' ? obj.lastOmikujiDate : undefined,
      lastOmikujiId:
        typeof obj.lastOmikujiId === 'string' ? obj.lastOmikujiId : undefined,
      grammarRecords: normalizedGrammarRecords,
      savedGrammarIds: normalizedSavedGrammarIds,
      completedGrammarIds: normalizedCompletedGrammarIds,
      readingAssessments: normalizedReadingAssessments,
      savedReadingIds: normalizedSavedReadingIds,
      minedSentences: normalizedMinedSentences,
      personalTexts: normalizedPersonalTexts,
      mistakes: normalizedMistakes,
      assessmentAttempts: normalizedAssessmentAttempts,
      exposedAssessmentItemIds: normalizedExposedAssessmentIds,
      committedReviewEventIds: normalizedCommittedEventIds,
      conjugationStats: normalizedConjugationStats,
      readingFluencyLogs: normalizedReadingFluencyLogs.slice(0, 300),
      practiceHistory: normalizedPracticeHistory.slice(0, 1200),
      grammarTargetProgress: normalizeGrammarTargetProgress(obj.grammarTargetProgress),
      listeningProgress: normalizeListeningProgress(obj.listeningProgress, normalizedPracticeHistory),
      completedInteractiveDialogues: normalizedCompletedInteractiveDialogues,
      personalNotes: normalizedPersonalNotes,
      sessionCheckpoints: normalizedSessionCheckpoints,
      readingWritingDrafts: normalizedReadingWritingDrafts,
      dialogueHistory: normalizedDialogueHistory.slice(0, 500),
    },
    importedRecordCount,
    importedFavoriteCount: normalizedFavorites.length,
    importedGrammarCount: Object.keys(normalizedGrammarRecords).length,
    importedReadingCount: Object.keys(normalizedReadingAssessments).length,
    importedMinedCount: normalizedMinedSentences.length,
    importedPersonalTextCount: normalizedPersonalTexts.length,
  };
}

export function validateAndParseBackupJson(
  rawText: string,
  uiLanguage: UiLanguage = 'en'
): BackupValidationResult {
  try {
    const parsed = JSON.parse(rawText);
    return validateAndNormalizeStateObject(parsed, uiLanguage);
  } catch {
    return {
      valid: false,
      error: t3(uiLanguage, {
        en: 'Invalid JSON syntax. Please select a valid Bunshō progress backup file.',
        ko: 'JSON 구문이 올바르지 않습니다. 유효한 Bunshō 학습 백업 파일을 선택해 주세요.',
        de: 'Ungültige JSON-Syntax. Bitte wähle eine gültige Bunshō-Backup-Datei aus.',
      }),
    };
  }
}
