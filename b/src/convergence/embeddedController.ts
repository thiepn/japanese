import { updateListeningProgress, normalizeListeningProgress } from '../utils/listeningProgress';
import { updateGrammarTargetProgress } from '../utils/grammarTargetProgress';
/**
 * Bunshō Embedded State-Mutation Controller & Session Continuity Helpers (P05 §6, §7)
 *
 * Eliminates silent no-op callbacks when Bunshō views are mounted inside a unified host:
 * - Provides real, repository-backed learner state mutations preserving exact Bunshō
 *   semantics (SM-2 sentence grading, FSRS-4.5 grammar grading, undo stack, suspension,
 *   practice logging, favorites/collections, readings, assessments, mined sentences,
 *   mistakes, and session checkpoints).
 * - Resolves exact sentence or grammar target review launches and resumable checkpoints
 *   instead of silently defaulting to generic daily review.
 * - Never invents a successful write when persistence is unavailable.
 */

import type { StudyLaunchConfig } from '../components/StudyView';
import type { ReadingAttemptMeta } from '../components/ReadingAcademyView';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { getGrammarTargetDetail } from '../data/grammarTargetDetails';
import type { ReadingPassage } from '../data/readings';
import { SENTENCES_BY_ID } from '../data/sentences';
import type {
  AcademyFocusState,
  AssessmentAttemptRecord,
  LearnerSettings,
  LevelId,
  MinedSentenceItem,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  ReadingFluencyRecord,
  ReadingWritingDraftRecord,
  ReviewGrade,
  SentenceItem,
} from '../types/curriculum';
import { scheduleGrammarFsrs } from '../utils/fsrs';
import { popStackItem } from '../utils/interactionSafety';
import { getMinedStudyItems } from '../utils/minedSrs';
import type { ResumableSessionCheckpoint } from '../utils/navigation';
import { getLocalDateString, scheduleSentenceReview } from '../utils/srs';
import type { BunshoLearnerRepository } from './repository';
import {
  emitSharedAssessmentAttemptEvidence,
  emitSharedGrammarReviewEvidence,
  emitSharedSentenceReviewEvidence,
} from './evidenceAdapter';
import type { LearningEvidenceEvent as SharedLearningEvidenceEvent } from './sharedContract';

export interface MutationCommandResult {
  ok: boolean;
  persisted: boolean;
  reason?: string;
}

export interface EmbeddedSessionContinuitySnapshot {
  surface: 'study' | 'review' | 'assessments' | 'reading' | 'workout';
  sessionId?: string;
  targetEntityId?: string;
  targetDomain?: 'sentence' | 'grammar' | 'immersion' | 'assessment';
  mode?: string;
  unitId?: string;
  lessonId?: string;
  level?: LevelId;
  currentIndex?: number;
  queueIds?: string[];
  completedCount?: number;
  draftInput?: string;
  revealed?: boolean;
  assistedReasons: string[];
  checkpoint?: ResumableSessionCheckpoint;
  assessmentContext?: {
    tab?: string;
    assessmentId?: string;
    unitId?: string;
  };
}

export interface ResolveEmbeddedStudyLaunchParams {
  appState: PersistedAppState;
  studyLaunchConfig?: StudyLaunchConfig;
  targetSentenceId?: string;
  initialSentenceId?: string;
  initialLevel?: LevelId;
  initialUnitId?: string;
  sessionCheckpoint?: ResumableSessionCheckpoint;
}

/**
 * §7: Resolves the exact `StudyLaunchConfig` for embedded mounting so a host launching
 * a specific sentence target (canonical or mined) or resuming a checkpoint launches that
 * exact target/question with preserved unit, level, draft, reveal, and assistance state
 * instead of silently falling back to a generic daily review queue.
 */
export function resolveEmbeddedStudyLaunchConfig(
  params: ResolveEmbeddedStudyLaunchParams
): {
  config: StudyLaunchConfig;
  matchedExactTarget: boolean;
  resolvedTargetId?: string;
  restoredFromCheckpoint: boolean;
} {
  if (params.studyLaunchConfig) {
    const cfg = params.studyLaunchConfig;
    // If targetSentenceId is specified on launchConfig without customSet, resolve it verbatim
    if (cfg.targetSentenceId && (!cfg.customSet || cfg.customSet.length === 0)) {
      const exact = findSentenceOrMinedById(params.appState, cfg.targetSentenceId);
      if (exact) {
        return {
          config: {
            ...cfg,
            level: cfg.level ?? exact.level,
            unitId: cfg.unitId ?? exact.unitId,
            customSet: [exact],
          },
          matchedExactTarget: true,
          resolvedTargetId: exact.id,
          restoredFromCheckpoint: Boolean(cfg.resumeSentenceIds?.length),
        };
      }
    }
    return {
      config: cfg,
      matchedExactTarget: Boolean(cfg.targetSentenceId || cfg.customSet?.length === 1),
      resolvedTargetId: cfg.targetSentenceId ?? cfg.customSet?.[0]?.id,
      restoredFromCheckpoint: Boolean(cfg.resumeSentenceIds?.length),
    };
  }

  // Resume interrupted study checkpoint preserving queue, index, draft, reveal & assistance state
  if (
    params.sessionCheckpoint &&
    params.sessionCheckpoint.kind === 'study' &&
    params.sessionCheckpoint.sentenceIds &&
    params.sessionCheckpoint.sentenceIds.length > 0
  ) {
    const cp = params.sessionCheckpoint;
    const cpSentenceIds = [...(cp.sentenceIds ?? [])];
    return {
      config: {
        mode: cp.studyMode || 'daily_review',
        practiceFormat: cp.practiceFormat,
        level: cp.level ?? params.initialLevel ?? params.appState.settings.selectedLevel,
        unitId: cp.unitId ?? params.initialUnitId,
        targetSentenceId: cp.targetSentenceId,
        resumeSentenceIds: cpSentenceIds,
        resumeIndex: cp.currentIndex ?? 0,
        resumeCompletedCount: cp.completedCount ?? 0,
        resumeDraftInput: cp.draftInput,
        resumeRevealed: cp.revealed,
        resumeAssistedReasons: cp.assistedReasons ? [...cp.assistedReasons] : undefined,
      },
      matchedExactTarget: Boolean(cp.targetSentenceId),
      resolvedTargetId: cp.targetSentenceId ?? cpSentenceIds[cp.currentIndex ?? 0],
      restoredFromCheckpoint: true,
    };
  }

  const exactId = params.targetSentenceId || params.initialSentenceId;
  if (exactId) {
    const exact = findSentenceOrMinedById(params.appState, exactId);
    if (exact) {
      const isReviewed = Boolean(params.appState.records[exact.id]);
      return {
        config: {
          mode: isReviewed ? 'daily_review' : 'learn_new',
          level: params.initialLevel ?? exact.level,
          unitId: params.initialUnitId ?? exact.unitId,
          targetSentenceId: exact.id,
          customSet: [exact],
        },
        matchedExactTarget: true,
        resolvedTargetId: exact.id,
        restoredFromCheckpoint: false,
      };
    }
  }

  return {
    config: {
      mode: 'daily_review',
      level: params.initialLevel ?? params.appState.settings.selectedLevel,
      unitId: params.initialUnitId,
    },
    matchedExactTarget: false,
    restoredFromCheckpoint: false,
  };
}

function findSentenceOrMinedById(
  state: PersistedAppState,
  sentenceId: string
): SentenceItem | undefined {
  if (SENTENCES_BY_ID[sentenceId]) {
    return SENTENCES_BY_ID[sentenceId];
  }
  return getMinedStudyItems(state.minedSentences, false).find((m) => m.id === sentenceId);
}

/**
 * §7: Resolves an exact grammar lesson ID or canonical grammar target ID (`G001`–`G420`)
 * to its ReviewHub grammar lesson identity and unit context for exact embedded review launch.
 */
export function resolveEmbeddedGrammarReviewTarget(grammarIdOrTargetId?: string): {
  lessonId?: string;
  grammarTargetId?: string;
  unitId?: string;
  level?: LevelId;
  found: boolean;
} {
  if (!grammarIdOrTargetId) {
    return { found: false };
  }
  const directLesson = GRAMMAR_ACADEMY_LESSONS.find((l) => l.id === grammarIdOrTargetId);
  if (directLesson) {
    return {
      lessonId: directLesson.id,
      grammarTargetId: directLesson.grammarTargetIds?.[0],
      unitId: directLesson.unitId,
      level: directLesson.level,
      found: true,
    };
  }
  const byTarget = GRAMMAR_ACADEMY_LESSONS.find((l) =>
    l.grammarTargetIds?.includes(grammarIdOrTargetId)
  );
  if (byTarget) {
    return {
      lessonId: byTarget.id,
      grammarTargetId: grammarIdOrTargetId,
      unitId: byTarget.unitId,
      level: byTarget.level,
      found: true,
    };
  }
  const detail = getGrammarTargetDetail(grammarIdOrTargetId);
  if (detail) {
    const unitLesson = GRAMMAR_ACADEMY_LESSONS.find((l) => l.unitId === detail.unitId);
    return {
      lessonId: unitLesson?.id,
      grammarTargetId: detail.id,
      unitId: detail.unitId,
      level: detail.level,
      found: Boolean(unitLesson),
    };
  }
  return { found: false };
}

export interface CreateBunshoEmbeddedControllerOptions {
  repository: BunshoLearnerRepository;
  onStateChange?: (nextState: PersistedAppState) => void;
  onSharedEvidence?: (event: SharedLearningEvidenceEvent) => void;
  getTodayDate?: () => string;
}

/**
 * §6: Standalone-compatible, repository-backed command controller for embedded Bunshō views.
 * Every mutation preserves original Bunshō semantics, persists via `repository.save()`,
 * maintains a real bounded undo stack, and returns an explicit `MutationCommandResult`.
 */
export function createBunshoEmbeddedController(options: CreateBunshoEmbeddedControllerOptions) {
  let currentState: PersistedAppState = options.repository.load();
  let undoStack: PersistedAppState[] = [];

  const today = () => (options.getTodayDate ? options.getTodayDate() : getLocalDateString());

  const commit = (
    nextState: PersistedAppState,
    pushUndo = false
  ): MutationCommandResult => {
    if (pushUndo) {
      undoStack = [...undoStack, currentState].slice(-20);
    }
    const saved = options.repository.save(nextState);
    if (!saved.ok) {
      if (pushUndo) {
        undoStack = popStackItem(undoStack).remaining;
      }
      return {
        ok: false,
        persisted: false,
        reason: 'Repository failed to persist Bunshō learner state.',
      };
    }
    currentState = nextState;
    options.onStateChange?.(currentState);
    return { ok: true, persisted: true };
  };

  return {
    getState(): PersistedAppState {
      return currentState;
    },

    canUndo(): boolean {
      return undoStack.length > 0;
    },

    gradeCard(
      sentenceId: string,
      grade: ReviewGrade,
      isNewCard: boolean,
      eventId?: string,
      assistanceReasons?: string[]
    ): MutationCommandResult {
      eventId ??= 'bunsho:'+crypto.randomUUID()
      if (eventId && currentState.committedReviewEventIds?.includes(eventId)) {
        return { ok: false, persisted: false, reason: `Duplicate eventId "${eventId}" ignored.` };
      }
      const existing = currentState.records[sentenceId];
      if (existing?.suspended) {
        return { ok: false, persisted: false, reason: 'Sentence target is suspended.' };
      }

      const reasons = assistanceReasons?.filter(Boolean) || [];
      const assisted = reasons.length > 0;
      const dateStr = today();

      // §5: Assisted attempts emit evidence without mutating independent SM-2 recall schedule
      if (assisted) {
        options.onSharedEvidence?.(
          emitSharedSentenceReviewEvidence({
            sourceModule: 'study-view',
            sessionId: `embedded-study:${dateStr}`,
            exerciseId: sentenceId,
            sentenceId,
            isMined: (currentState.minedSentences || []).some((m) => m.id === sentenceId),
            rating: grade,
            assisted: true,
            assistanceReasons: reasons,
            appliedToSchedule: false,
            eventId,
            localDate: dateStr,
          })
        );
        return {
          ok: true,
          persisted: false,
          reason: 'Assisted attempt recorded as evidence only; independent SRS schedule preserved.',
        };
      }

      const nextRecord = scheduleSentenceReview(existing, sentenceId, grade, dateStr, eventId);
      const prevDay = currentState.dailyLogs[dateStr] || {
        date: dateStr,
        newStudiedCount: 0,
        reviewsCompletedCount: 0,
        practiceCount: 0,
        grades: { again: 0, hard: 0, good: 0, easy: 0 },
      };

      const nextCommitted = eventId
        ? [...(currentState.committedReviewEventIds || []), eventId]
        : currentState.committedReviewEventIds;

      const res = commit(
        {
          ...currentState,
          records: {
            ...currentState.records,
            [sentenceId]: nextRecord,
          },
          dailyLogs: {
            ...currentState.dailyLogs,
            [dateStr]: {
              ...prevDay,
              newStudiedCount: prevDay.newStudiedCount + (isNewCard ? 1 : 0),
              reviewsCompletedCount: prevDay.reviewsCompletedCount + (isNewCard ? 0 : 1),
              grades: {
                ...prevDay.grades,
                [grade]: prevDay.grades[grade] + 1,
              },
            },
          },
          committedReviewEventIds: nextCommitted,
        },
        true
      );

      if (res.ok) {
        options.onSharedEvidence?.(
          emitSharedSentenceReviewEvidence({
            sourceModule: 'study-view',
            sessionId: `embedded-study:${dateStr}`,
            exerciseId: sentenceId,
            sentenceId,
            isMined: (currentState.minedSentences || []).some((m) => m.id === sentenceId),
            rating: grade,
            appliedToSchedule: true,
            eventId,
            localDate: dateStr,
          })
        );
      }
      return res;
    },

    gradeGrammar(
      grammarId: string,
      grade: ReviewGrade,
      eventId?: string,
      assistanceReasons?: string[]
    ): MutationCommandResult {
      eventId ??= 'bunsho:'+crypto.randomUUID()
      if (eventId && currentState.committedReviewEventIds?.includes(eventId)) {
        return { ok: false, persisted: false, reason: `Duplicate eventId "${eventId}" ignored.` };
      }
      const existing = currentState.grammarRecords?.[grammarId];
      if (existing?.suspended) {
        return { ok: false, persisted: false, reason: 'Grammar target is suspended.' };
      }

      const reasons = assistanceReasons?.filter(Boolean) || [];
      const assisted = reasons.length > 0;
      const dateStr = today();

      if (assisted) {
        options.onSharedEvidence?.(
          emitSharedGrammarReviewEvidence({
            sourceModule: 'review-hub',
            sessionId: `embedded-grammar:${dateStr}`,
            exerciseId: grammarId,
            grammarId,
            rating: grade,
            assisted: true,
            assistanceReasons: reasons,
            appliedToSchedule: false,
            eventId,
            localDate: dateStr,
          })
        );
        return {
          ok: true,
          persisted: false,
          reason: 'Assisted grammar attempt recorded as evidence only; FSRS schedule preserved.',
        };
      }

      const nextRecord = scheduleGrammarFsrs(existing, grammarId, grade, dateStr, eventId);
      const nextCommitted = eventId
        ? [...(currentState.committedReviewEventIds || []), eventId]
        : currentState.committedReviewEventIds;
      const prevCompleted = currentState.completedGrammarIds || [];
      const nextCompleted =
        grade !== 'again' && !prevCompleted.includes(grammarId)
          ? [...prevCompleted, grammarId]
          : prevCompleted;

      const res = commit(
        {
          ...currentState,
          grammarRecords: {
            ...(currentState.grammarRecords || {}),
            [grammarId]: nextRecord,
          },
          completedGrammarIds: nextCompleted,
          committedReviewEventIds: nextCommitted,
        },
        true
      );

      if (res.ok) {
        options.onSharedEvidence?.(
          emitSharedGrammarReviewEvidence({
            sourceModule: 'review-hub',
            sessionId: `embedded-grammar:${dateStr}`,
            exerciseId: grammarId,
            grammarId,
            rating: grade,
            appliedToSchedule: true,
            eventId,
            localDate: dateStr,
          })
        );
      }
      return res;
    },

    logPracticeCard(): MutationCommandResult {
      const dateStr = today();
      const prevDay = currentState.dailyLogs[dateStr] || {
        date: dateStr,
        newStudiedCount: 0,
        reviewsCompletedCount: 0,
        practiceCount: 0,
        grades: { again: 0, hard: 0, good: 0, easy: 0 },
      };
      return commit({
        ...currentState,
        dailyLogs: {
          ...currentState.dailyLogs,
          [dateStr]: {
            ...prevDay,
            practiceCount: prevDay.practiceCount + 1,
          },
        },
      });
    },

    undoLastGrade(): MutationCommandResult {
      const { popped, remaining } = popStackItem(undoStack);
      if (!popped) {
        return { ok: false, persisted: false, reason: 'No review grade available to undo.' };
      }
      popped.committedReviewEventIds = currentState.committedReviewEventIds;
      const saved = options.repository.save(popped);
      if (!saved.ok) {
        return { ok: false, persisted: false, reason: 'Repository failed to persist undo state.' };
      }
      undoStack = remaining;
      currentState = popped;
      options.onStateChange?.(currentState);
      return { ok: true, persisted: true };
    },

    toggleSuspendSentence(sentenceId: string): MutationCommandResult {
      const existing = currentState.records[sentenceId];
      if (!existing) {
        return {
          ok: false,
          persisted: false,
          reason: `Sentence record "${sentenceId}" does not exist yet.`,
        };
      }
      return commit(
        {
          ...currentState,
          records: {
            ...currentState.records,
            [sentenceId]: { ...existing, suspended: !existing.suspended },
          },
        },
        true
      );
    },

    toggleSuspendGrammar(grammarId: string): MutationCommandResult {
      const existing = currentState.grammarRecords?.[grammarId];
      if (!existing) {
        return {
          ok: false,
          persisted: false,
          reason: `Grammar record "${grammarId}" does not exist yet.`,
        };
      }
      return commit(
        {
          ...currentState,
          grammarRecords: {
            ...(currentState.grammarRecords || {}),
            [grammarId]: { ...existing, suspended: !existing.suspended },
          },
        },
        true
      );
    },

    toggleFavorite(sentenceId: string): MutationCommandResult {
      const exists = currentState.favorites.includes(sentenceId);
      return commit({
        ...currentState,
        favorites: exists
          ? currentState.favorites.filter((id) => id !== sentenceId)
          : [...currentState.favorites, sentenceId],
      });
    },

    toggleSaveGrammar(grammarId: string): MutationCommandResult {
      const existing = currentState.savedGrammarIds || [];
      const exists = existing.includes(grammarId);
      return commit({
        ...currentState,
        savedGrammarIds: exists
          ? existing.filter((id) => id !== grammarId)
          : [...existing, grammarId],
      });
    },

    toggleSaveReading(readingId: string): MutationCommandResult {
      const existing = currentState.savedReadingIds || [];
      const exists = existing.includes(readingId);
      return commit({
        ...currentState,
        savedReadingIds: exists
          ? existing.filter((id) => id !== readingId)
          : [...existing, readingId],
      });
    },

    updateSettings(partial: Partial<LearnerSettings>): MutationCommandResult {
      return commit({
        ...currentState,
        settings: {
          ...currentState.settings,
          ...partial,
        },
      });
    },

    updateAcademyFocus(partial: Partial<AcademyFocusState>): MutationCommandResult {
      const prevFocus = currentState.settings.academyFocus || {
        sentenceCourse: currentState.settings.selectedLevel,
        grammarCourse: currentState.settings.selectedLevel,
        readingCourse: currentState.settings.selectedLevel,
      };
      return commit({
        ...currentState,
        settings: {
          ...currentState.settings,
          academyFocus: { ...prevFocus, ...partial },
        },
      });
    },

    completeDialogue(unitId: string): MutationCommandResult {
      const existing = currentState.completedDialogues || [];
      if (existing.includes(unitId)) {
        return { ok: true, persisted: true };
      }
      return commit({
        ...currentState,
        completedDialogues: [...existing, unitId],
      });
    },

    recordConjugationAttempt(correct: boolean): MutationCommandResult {
      const prev = currentState.conjugationStats || { attempts: 0, correct: 0 };
      return commit({
        ...currentState,
        conjugationStats: {
          attempts: prev.attempts + 1,
          correct: prev.correct + (correct ? 1 : 0),
        },
      });
    },

    completeReadingAssessment(
      reading: ReadingPassage,
      score: number,
      totalQuestions: number,
      meta?: ReadingAttemptMeta
    ): MutationCommandResult {
      const existing = currentState.readingAssessments?.[reading.id];
      const passed = totalQuestions > 0 && score / totalQuestions >= 0.7;
      const nextBest = Math.max(existing?.bestScore ?? 0, score);
      const assistanceUsed =
        meta?.assistanceUsed !== undefined
          ? Array.isArray(meta.assistanceUsed)
            ? meta.assistanceUsed
            : meta.assistanceUsed
            ? ['translation-revealed']
            : []
          : existing?.assistanceUsed;
      return commit({
        ...currentState,
        readingAssessments: {
          ...(currentState.readingAssessments || {}),
          [reading.id]: {
            readingId: reading.id,
            score,
            bestScore: nextBest,
            totalQuestions,
            passed: Boolean(existing?.passed || passed),
            completedDate: today(),
            attempts: (existing?.attempts ?? 0) + 1,
            lastMode: meta?.mode ?? existing?.lastMode,
            translationRevealed: meta?.translationRevealed ?? existing?.translationRevealed,
            assistanceUsed,
          },
        },
      });
    },

    saveAssessmentAttempt(
      attempt: AssessmentAttemptRecord,
      newlyExposedIds: string[]
    ): MutationCommandResult {
      const exposedSet = new Set([
        ...(currentState.exposedAssessmentItemIds || []),
        ...newlyExposedIds,
      ]);
      const res = commit({
        ...currentState,
        assessmentAttempts: [attempt, ...(currentState.assessmentAttempts || [])].slice(0, 200),
        exposedAssessmentItemIds: Array.from(exposedSet),
      });
      if (res.ok) {
        options.onSharedEvidence?.(
          emitSharedAssessmentAttemptEvidence({
            sourceModule: 'assessments-view',
            sessionId: attempt.id,
            exerciseId: attempt.assessmentId,
            attempt,
            localDate: today(),
          })
        );
      }
      return res;
    },

    mineSentence(item: Omit<MinedSentenceItem, 'id' | 'savedDate'>): MutationCommandResult {
      const dateStr = today();
      const newItem: MinedSentenceItem = {
        ...item,
        id: `mined-${Date.now()}-${(currentState.minedSentences?.length ?? 0) + 1}`,
        savedDate: dateStr,
      };
      return commit({
        ...currentState,
        minedSentences: [newItem, ...(currentState.minedSentences || [])],
      });
    },

    recordMistake(
      mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>
    ): MutationCommandResult {
      const entry: MistakeEntry = {
        ...mistake,
        id: `mistake-${Date.now()}-${(currentState.mistakes?.length ?? 0) + 1}`,
        timestamp: new Date().toISOString(),
        resolved: false,
      };
      return commit({
        ...currentState,
        mistakes: [entry, ...(currentState.mistakes || [])].slice(0, 500),
      });
    },

    resolveMistake(mistakeId: string): MutationCommandResult {
      return commit({
        ...currentState,
        mistakes: (currentState.mistakes || []).map((m) =>
          m.id === mistakeId ? { ...m, resolved: true } : m
        ),
      });
    },

    dismissMistake(mistakeId: string): MutationCommandResult {
      return commit({
        ...currentState,
        mistakes: (currentState.mistakes || []).map((m) =>
          m.id === mistakeId ? { ...m, dismissed: true } : m
        ),
      });
    },

    recordPracticeActivity(record: PracticeActivityRecord): MutationCommandResult {
      if (currentState.practiceHistory?.some(p => p.id === record.id)) return { ok: true, persisted: true };
      return commit({
        ...currentState,
        practiceHistory: [record, ...(currentState.practiceHistory || [])].slice(0, 1200),
        grammarTargetProgress: updateGrammarTargetProgress(currentState.grammarTargetProgress, record),
        listeningProgress: updateListeningProgress(normalizeListeningProgress(currentState.listeningProgress,currentState.practiceHistory), record),
      });
    },

    logReadingFluency(record: ReadingFluencyRecord): MutationCommandResult {
      return commit({
        ...currentState,
        readingFluencyLogs: [record, ...(currentState.readingFluencyLogs || [])].slice(0, 500),
      });
    },

    saveReadingWritingDraft(draft: ReadingWritingDraftRecord): MutationCommandResult {
      return commit({
        ...currentState,
        readingWritingDrafts: {
          ...(currentState.readingWritingDrafts || {}),
          [draft.readingId]: draft,
        },
      });
    },

    saveCheckpoint(checkpoint: ResumableSessionCheckpoint): MutationCommandResult {
      return commit({
        ...currentState,
        sessionCheckpoints: {
          ...(currentState.sessionCheckpoints || {}),
          [checkpoint.id]: checkpoint,
        },
      });
    },

    clearCheckpoint(checkpointId: string): MutationCommandResult {
      const next = { ...(currentState.sessionCheckpoints || {}) };
      delete next[checkpointId];
      return commit({
        ...currentState,
        sessionCheckpoints: next,
      });
    },
  };
}

export type BunshoEmbeddedController = ReturnType<typeof createBunshoEmbeddedController>;
