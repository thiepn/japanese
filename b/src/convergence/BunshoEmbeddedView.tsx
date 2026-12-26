/**
 * Bunshō Portable Embedded View Host Binding (P05 §6, §7, §11)
 *
 * Mounts all 13 specialized Bunshō instructional modules (plus Review & Progress hubs)
 * inside a future unified THIEPN host WITHOUT importing `src/App.tsx`, `src/main.tsx`,
 * `src/index.css`, standalone sidebars, root headers, bottom navigation bars, or global
 * settings chrome.
 *
 * §6 Guarantees:
 * - Zero silent no-op callbacks (`noop` eliminated).
 * - Every learner-state mutation wires either to an explicit host callback OR a real
 *   repository-backed `BunshoEmbeddedController` preserving undo, suspension, practice
 *   logging, collections, assessments, and session checkpoints.
 * - If a host omits both a callback and a repository for a persistent action, the view
 *   disables the control where supported and displays an honest explanation rather than
 *   inventing a successful write.
 *
 * §7 Guarantees:
 * - Launching `surface="study"` with `targetSentenceId` / `initialSentenceId` or
 *   `sessionCheckpoint` launches that exact target or checkpoint with unit, level, draft,
 *   reveal, and assistance state preserved.
 * - Launching `surface="review"` with `targetGrammarId` / `initialGrammarTargetId` opens
 *   directly on that exact grammar target.
 */

import React, { useCallback, useMemo, useState } from 'react';
import { AssessmentsView, type AssessTab } from '../components/AssessmentsView';
import { ConjugationDojoPanel } from '../components/ConjugationDojoPanel';
import { CurriculumView } from '../components/CurriculumView';
import { GrammarHandbookView } from '../components/GrammarHandbookView';
import { GrammarTargetWorkbench } from '../components/GrammarTargetWorkbench';
import { GuidedWorkoutView } from '../components/GuidedWorkoutView';
import { LearnView, type LearnSectionId } from '../components/LearnView';
import { LibraryView, type LibraryTabId } from '../components/LibraryView';
import { ProgressView } from '../components/ProgressView';
import { ReadingAcademyView, type ReadingAttemptMeta } from '../components/ReadingAcademyView';
import { ReviewHubView } from '../components/ReviewHubView';
import { SentenceLabPanel } from '../components/SentenceLabPanel';
import { StudyView, type StudyLaunchConfig } from '../components/StudyView';
import { UnitWorkspaceView } from '../components/UnitWorkspaceView';
import { WeaknessClinicPanel } from '../components/WeaknessClinicPanel';
import { LocaleProvider } from '../contexts/LocaleContext';
import { RomajiInputProvider } from '../contexts/RomajiInputContext';
import { ToastProvider } from '../contexts/ToastContext';
import { getGrammarTargetDetail } from '../data/grammarTargetDetails';
import type { ReadingPassage } from '../data/readings';
import { ALL_SENTENCES, SENTENCES_BY_ID } from '../data/sentences';
import { CURRICULUM_UNITS } from '../data/units';
import type {
  AcademyFocusState,
  AssessmentAttemptRecord,
  CurriculumSubTab,
  FuriganaMode,
  LearnerSettings,
  LevelId,
  MinedSentenceItem,
  MistakeEntry,
  PersistedAppState,
  PracticeActivityRecord,
  ReadingFluencyRecord,
  ReadingWritingDraftRecord,
  ReviewGrade,
} from '../types/curriculum';
import { speakJapaneseSentence } from '../utils/audio';
import type { WorkoutDurationMinutes } from '../utils/dailyWorkout';
import { t3 } from '../utils/i18n';
import type { ResumableSessionCheckpoint } from '../utils/navigation';
import { createInitialAppState } from '../utils/storage';
import { BunshoHostProvider } from './BunshoHostContext';
import type { HostServices, NavigationRequest as InternalNavigationRequest } from './contract';
import {
  type BunshoEmbeddedController,
  createBunshoEmbeddedController,
  resolveEmbeddedGrammarReviewTarget,
  resolveEmbeddedStudyLaunchConfig,
} from './embeddedController';
import type { BunshoLearnerRepository } from './repository';
import {
  createOriginContextRegistry,
  toSharedNavigationRequest,
} from './sharedAdapters';

/**
 * All 13 required portable instructional modules plus overview hubs.
 */
export type BunshoEmbeddedSurface =
  | 'learn'
  | 'unit'
  | 'curriculum'
  | 'grammar'
  | 'grammar-target'
  | 'study'
  | 'reading'
  | 'workout'
  | 'conjugation'
  | 'sentence-lab'
  | 'weakness-clinic'
  | 'assessments'
  | 'library'
  | 'review'
  | 'progress';

export interface BunshoEmbeddedViewProps {
  surface: BunshoEmbeddedSurface;
  appState?: PersistedAppState;
  hostServices?: HostServices;
  /** Optional repository enabling real standalone-compatible persistence when individual callbacks are omitted (§6) */
  repository?: BunshoLearnerRepository;
  /** Optional pre-created embedded command controller (§6) */
  controller?: BunshoEmbeddedController;
  initialUnitId?: string;
  initialLevel?: LevelId;
  initialLearnSection?: LearnSectionId;
  initialCurriculumSubTab?: CurriculumSubTab;
  initialGrammarTargetId?: string;
  /** Explicit exact grammar target or lesson ID for targeted review launch (§7) */
  targetGrammarId?: string;
  initialSentenceId?: string;
  /** Explicit exact sentence target ID (canonical or mined) for targeted study/review launch (§7) */
  targetSentenceId?: string;
  initialReadingId?: string;
  initialBlockIndex?: number;
  initialAssessmentTab?: AssessTab;
  initialLibraryTab?: LibraryTabId;
  studyLaunchConfig?: StudyLaunchConfig;
  /** Resumable session checkpoint for interrupted session continuity (§7) */
  sessionCheckpoint?: ResumableSessionCheckpoint;
  workoutDurationMinutes?: WorkoutDurationMinutes;
  onStartStudy?: (config: StudyLaunchConfig) => void;
  onGradeCard?: (
    sentenceId: string,
    grade: ReviewGrade,
    isNewCard: boolean,
    eventId?: string,
    assistanceReasons?: string[]
  ) => void;
  onGradeGrammar?: (grammarId: string, grade: ReviewGrade, eventId?: string) => void;
  onLogPracticeCard?: () => void;
  onUndoLastGrade?: () => void;
  canUndo?: boolean;
  onToggleSuspendSentence?: (sentenceId: string) => void;
  onToggleSuspendGrammar?: (grammarId: string) => void;
  onUpdateSettings?: (partial: Partial<LearnerSettings>) => void;
  onUpdateAcademyFocus?: (partial: Partial<AcademyFocusState>) => void;
  onToggleFavorite?: (sentenceId: string) => void;
  onToggleSaveGrammar?: (grammarId: string) => void;
  onToggleSaveReading?: (readingId: string) => void;
  onCompleteDialogue?: (unitId: string) => void;
  onRecordConjugationAttempt?: (correct: boolean) => void;
  onCompleteReadingAssessment?: (
    reading: ReadingPassage,
    score: number,
    totalQuestions: number,
    meta?: ReadingAttemptMeta
  ) => void;
  onSaveAssessmentAttempt?: (
    attempt: AssessmentAttemptRecord,
    newlyExposedIds: string[]
  ) => void;
  onMineSentence?: (item: Omit<MinedSentenceItem, 'id' | 'savedDate'>) => void;
  onRecordMistake?: (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => void;
  onResolveMistake?: (mistakeId: string) => void;
  onDismissMistake?: (mistakeId: string) => void;
  onRecordPracticeActivity?: (record: PracticeActivityRecord) => void;
  onLogReadingFluency?: (record: ReadingFluencyRecord) => void;
  onSaveReadingWritingDraft?: (draft: ReadingWritingDraftRecord) => void;
  onSaveCheckpoint?: (checkpoint: ResumableSessionCheckpoint) => void;
  onClearCheckpoint?: (checkpointId: string) => void;
  onReferenceAssistanceChange?: (reasons: string[]) => void;
  onUnsupportedAction?: (actionName: string, reason: string) => void;
  onExitSurface?: () => void;
}

export const BunshoEmbeddedView: React.FC<BunshoEmbeddedViewProps> = ({
  surface,
  appState,
  hostServices,
  repository,
  controller: externalController,
  initialUnitId,
  initialLevel,
  initialLearnSection = 'courses',
  initialCurriculumSubTab = 'units',
  initialGrammarTargetId = 'G001',
  targetGrammarId,
  initialSentenceId,
  targetSentenceId,
  initialReadingId,
  initialBlockIndex,
  initialAssessmentTab = 'units',
  initialLibraryTab = 'sentences',
  studyLaunchConfig,
  sessionCheckpoint,
  workoutDurationMinutes = 10,
  onStartStudy,
  onGradeCard,
  onGradeGrammar,
  onLogPracticeCard,
  onUndoLastGrade,
  canUndo: propCanUndo,
  onToggleSuspendSentence,
  onToggleSuspendGrammar,
  onUpdateSettings,
  onUpdateAcademyFocus,
  onToggleFavorite,
  onToggleSaveGrammar,
  onToggleSaveReading,
  onCompleteDialogue,
  onRecordConjugationAttempt,
  onCompleteReadingAssessment,
  onSaveAssessmentAttempt,
  onMineSentence,
  onRecordMistake,
  onResolveMistake,
  onDismissMistake,
  onRecordPracticeActivity,
  onLogReadingFluency,
  onSaveReadingWritingDraft,
  onSaveCheckpoint,
  onClearCheckpoint,
  onReferenceAssistanceChange,
  onUnsupportedAction,
  onExitSurface,
}) => {
  const [learnSection, setLearnSection] = useState<LearnSectionId>(initialLearnSection);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialUnitId || CURRICULUM_UNITS[0].id
  );
  const [selectedTargetId, setSelectedTargetId] = useState<string>(
    targetGrammarId || initialGrammarTargetId
  );
  const [unsupportedNotice, setUnsupportedNotice] = useState<string | null>(null);
  const [repoState, setRepoState] = useState<PersistedAppState | null>(() =>
    repository ? repository.load() : externalController ? externalController.getState() : null
  );

  const originRegistry = useMemo(() => createOriginContextRegistry(), []);

  const activeController = useMemo<BunshoEmbeddedController | null>(() => {
    if (externalController) return externalController;
    if (!repository) return null;
    return createBunshoEmbeddedController({
      repository,
      onStateChange: (next) => setRepoState(next),
      onSharedEvidence: hostServices?.onSharedEvidence,
    });
  }, [externalController, repository, hostServices?.onSharedEvidence]);

  const effectiveState = useMemo(() => {
    const base = appState ?? repoState ?? createInitialAppState();
    const sharedLoc = hostServices?.sharedLocalization?.getProfile();
    if (sharedLoc) {
      return {
        ...base,
        settings: {
          ...base.settings,
          uiLanguage: sharedLoc.uiLanguage,
          translationLanguage: sharedLoc.translationHidden
            ? 'hidden'
            : sharedLoc.explanationLanguage,
          comparisonLanguage: sharedLoc.comparisonLanguage ?? 'none',
        },
      } as PersistedAppState;
    }
    const loc = hostServices?.localization?.getProfile();
    if (!loc) return base;
    return {
      ...base,
      settings: {
        ...base.settings,
        uiLanguage: loc.uiLanguage,
        translationLanguage: loc.translationHidden ? 'hidden' : loc.explanationLanguage,
        comparisonLanguage: loc.comparisonLanguage,
      },
    } as PersistedAppState;
  }, [appState, repoState, hostServices?.localization, hostServices?.sharedLocalization]);

  const mergedHostServices = useMemo<HostServices>(
    () => ({
      ...hostServices,
      embedded: true,
    }),
    [hostServices]
  );

  const uiLang = effectiveState.settings.uiLanguage || 'en';
  const showFurigana = effectiveState.settings.furiganaMode !== 'always_off';

  const dispatchEmbeddedNavigation = useCallback(
    (req: InternalNavigationRequest) => {
      if (hostServices?.sharedNavigation) {
        void hostServices.sharedNavigation.dispatch(
          toSharedNavigationRequest(req, undefined, originRegistry)
        );
        return;
      }
      void hostServices?.navigation?.navigate(req);
    },
    [hostServices?.sharedNavigation, hostServices?.navigation, originRegistry]
  );

  const reportUnsupported = useCallback(
    (actionName: string) => {
      const reason = t3(
        uiLang,
        `Action "${actionName}" was not saved because the host has not wired a callback or repository.`,
        `호스트에 저장 콜백이나 저장소가 연결되지 않아 "${actionName}" 작업이 저장되지 않았습니다.`,
        `Aktion „${actionName}“ wurde nicht gespeichert, da der Host keinen Callback oder kein Repository bereitgestellt hat.`
      );
      setUnsupportedNotice(reason);
      onUnsupportedAction?.(actionName, reason);
    },
    [uiLang, onUnsupportedAction]
  );

  // §6: Real mutation wiring — host callback > repository controller > honest unsupported notice
  const wiredGradeCard = useCallback(
    (
      sentenceId: string,
      grade: ReviewGrade,
      isNewCard: boolean,
      eventId?: string,
      assistanceReasons?: string[]
    ) => {
      if (onGradeCard) {
        onGradeCard(sentenceId, grade, isNewCard, eventId, assistanceReasons);
        return;
      }
      if (activeController) {
        activeController.gradeCard(sentenceId, grade, isNewCard, eventId, assistanceReasons);
        return;
      }
      reportUnsupported('gradeCard');
    },
    [onGradeCard, activeController, reportUnsupported]
  );

  const wiredGradeGrammar = useCallback(
    (grammarId: string, grade: ReviewGrade, eventId?: string) => {
      if (onGradeGrammar) {
        onGradeGrammar(grammarId, grade, eventId);
        return;
      }
      if (activeController) {
        activeController.gradeGrammar(grammarId, grade, eventId);
        return;
      }
      reportUnsupported('gradeGrammar');
    },
    [onGradeGrammar, activeController, reportUnsupported]
  );

  const wiredLogPracticeCard = useCallback(() => {
    if (onLogPracticeCard) {
      onLogPracticeCard();
      return;
    }
    if (activeController) {
      activeController.logPracticeCard();
      return;
    }
    reportUnsupported('logPracticeCard');
  }, [onLogPracticeCard, activeController, reportUnsupported]);

  const wiredUndoLastGrade = useCallback(() => {
    if (onUndoLastGrade) {
      onUndoLastGrade();
      return;
    }
    if (activeController) {
      activeController.undoLastGrade();
      return;
    }
    reportUnsupported('undoLastGrade');
  }, [onUndoLastGrade, activeController, reportUnsupported]);

  const wiredCanUndo =
    propCanUndo !== undefined
      ? propCanUndo
      : activeController
      ? activeController.canUndo()
      : false;

  const wiredToggleSuspendSentence = useCallback(
    (sentenceId: string) => {
      if (onToggleSuspendSentence) {
        onToggleSuspendSentence(sentenceId);
        return;
      }
      if (activeController) {
        activeController.toggleSuspendSentence(sentenceId);
        return;
      }
      reportUnsupported('toggleSuspendSentence');
    },
    [onToggleSuspendSentence, activeController, reportUnsupported]
  );

  const wiredToggleSuspendGrammar = useCallback(
    (grammarId: string) => {
      if (onToggleSuspendGrammar) {
        onToggleSuspendGrammar(grammarId);
        return;
      }
      if (activeController) {
        activeController.toggleSuspendGrammar(grammarId);
        return;
      }
      reportUnsupported('toggleSuspendGrammar');
    },
    [onToggleSuspendGrammar, activeController, reportUnsupported]
  );

  const suspendDisabled =
    !onToggleSuspendSentence && !onToggleSuspendGrammar && !activeController;

  const wiredUpdateSettings = useCallback(
    (partial: Partial<LearnerSettings>) => {
      if (onUpdateSettings) {
        onUpdateSettings(partial);
        return;
      }
      if (activeController) {
        activeController.updateSettings(partial);
        return;
      }
      reportUnsupported('updateSettings');
    },
    [onUpdateSettings, activeController, reportUnsupported]
  );

  const wiredUpdateAcademyFocus = useCallback(
    (partial: Partial<AcademyFocusState>) => {
      if (onUpdateAcademyFocus) {
        onUpdateAcademyFocus(partial);
        return;
      }
      if (activeController) {
        activeController.updateAcademyFocus(partial);
        return;
      }
      reportUnsupported('updateAcademyFocus');
    },
    [onUpdateAcademyFocus, activeController, reportUnsupported]
  );

  const wiredToggleFavorite = useCallback(
    (sentenceId: string) => {
      if (onToggleFavorite) {
        onToggleFavorite(sentenceId);
        return;
      }
      if (activeController) {
        activeController.toggleFavorite(sentenceId);
        return;
      }
      reportUnsupported('toggleFavorite');
    },
    [onToggleFavorite, activeController, reportUnsupported]
  );

  const wiredToggleSaveGrammar = useCallback(
    (grammarId: string) => {
      if (onToggleSaveGrammar) {
        onToggleSaveGrammar(grammarId);
        return;
      }
      if (activeController) {
        activeController.toggleSaveGrammar(grammarId);
        return;
      }
      reportUnsupported('toggleSaveGrammar');
    },
    [onToggleSaveGrammar, activeController, reportUnsupported]
  );

  const wiredToggleSaveReading = useCallback(
    (readingId: string) => {
      if (onToggleSaveReading) {
        onToggleSaveReading(readingId);
        return;
      }
      if (activeController) {
        activeController.toggleSaveReading(readingId);
        return;
      }
      reportUnsupported('toggleSaveReading');
    },
    [onToggleSaveReading, activeController, reportUnsupported]
  );

  const wiredCompleteDialogue = useCallback(
    (unitId: string) => {
      if (onCompleteDialogue) {
        onCompleteDialogue(unitId);
        return;
      }
      if (activeController) {
        activeController.completeDialogue(unitId);
        return;
      }
      reportUnsupported('completeDialogue');
    },
    [onCompleteDialogue, activeController, reportUnsupported]
  );

  const wiredRecordConjugationAttempt = useCallback(
    (correct: boolean) => {
      if (onRecordConjugationAttempt) {
        onRecordConjugationAttempt(correct);
        return;
      }
      if (activeController) {
        activeController.recordConjugationAttempt(correct);
        return;
      }
      reportUnsupported('recordConjugationAttempt');
    },
    [onRecordConjugationAttempt, activeController, reportUnsupported]
  );

  const wiredCompleteReadingAssessment = useCallback(
    (
      reading: ReadingPassage,
      score: number,
      totalQuestions: number,
      meta?: ReadingAttemptMeta
    ) => {
      if (onCompleteReadingAssessment) {
        onCompleteReadingAssessment(reading, score, totalQuestions, meta);
        return;
      }
      if (activeController) {
        activeController.completeReadingAssessment(reading, score, totalQuestions, meta);
        return;
      }
      reportUnsupported('completeReadingAssessment');
    },
    [onCompleteReadingAssessment, activeController, reportUnsupported]
  );

  const wiredSaveAssessmentAttempt = useCallback(
    (attempt: AssessmentAttemptRecord, newlyExposedIds: string[]) => {
      if (onSaveAssessmentAttempt) {
        onSaveAssessmentAttempt(attempt, newlyExposedIds);
        return;
      }
      if (activeController) {
        activeController.saveAssessmentAttempt(attempt, newlyExposedIds);
        return;
      }
      reportUnsupported('saveAssessmentAttempt');
    },
    [onSaveAssessmentAttempt, activeController, reportUnsupported]
  );

  const wiredMineSentence = useCallback(
    (item: Omit<MinedSentenceItem, 'id' | 'savedDate'>) => {
      if (onMineSentence) {
        onMineSentence(item);
        return;
      }
      if (activeController) {
        activeController.mineSentence(item);
        return;
      }
      reportUnsupported('mineSentence');
    },
    [onMineSentence, activeController, reportUnsupported]
  );

  const wiredRecordMistake = useCallback(
    (mistake: Omit<MistakeEntry, 'id' | 'timestamp' | 'resolved'>) => {
      if (onRecordMistake) {
        onRecordMistake(mistake);
        return;
      }
      if (activeController) {
        activeController.recordMistake(mistake);
        return;
      }
      reportUnsupported('recordMistake');
    },
    [onRecordMistake, activeController, reportUnsupported]
  );

  const wiredResolveMistake = useCallback(
    (mistakeId: string) => {
      if (onResolveMistake) {
        onResolveMistake(mistakeId);
        return;
      }
      if (activeController) {
        activeController.resolveMistake(mistakeId);
        return;
      }
      reportUnsupported('resolveMistake');
    },
    [onResolveMistake, activeController, reportUnsupported]
  );

  const wiredDismissMistake = useCallback(
    (mistakeId: string) => {
      if (onDismissMistake) {
        onDismissMistake(mistakeId);
        return;
      }
      if (activeController) {
        activeController.dismissMistake(mistakeId);
        return;
      }
      reportUnsupported('dismissMistake');
    },
    [onDismissMistake, activeController, reportUnsupported]
  );

  const wiredRecordPracticeActivity = useCallback(
    (record: PracticeActivityRecord) => {
      if (onRecordPracticeActivity) {
        onRecordPracticeActivity(record);
        return;
      }
      if (activeController) {
        activeController.recordPracticeActivity(record);
        return;
      }
      reportUnsupported('recordPracticeActivity');
    },
    [onRecordPracticeActivity, activeController, reportUnsupported]
  );

  const wiredLogReadingFluency = useCallback(
    (record: ReadingFluencyRecord) => {
      if (onLogReadingFluency) {
        onLogReadingFluency(record);
        return;
      }
      if (activeController) {
        activeController.logReadingFluency(record);
        return;
      }
      reportUnsupported('logReadingFluency');
    },
    [onLogReadingFluency, activeController, reportUnsupported]
  );

  const wiredSaveReadingWritingDraft = useCallback(
    (draft: ReadingWritingDraftRecord) => {
      if (onSaveReadingWritingDraft) {
        onSaveReadingWritingDraft(draft);
        return;
      }
      if (activeController) {
        activeController.saveReadingWritingDraft(draft);
        return;
      }
      reportUnsupported('saveReadingWritingDraft');
    },
    [onSaveReadingWritingDraft, activeController, reportUnsupported]
  );

  const wiredSaveCheckpoint = useMemo(() => {
    if (onSaveCheckpoint) return onSaveCheckpoint;
    if (activeController) {
      return (cp: ResumableSessionCheckpoint) => {
        activeController.saveCheckpoint(cp);
      };
    }
    return undefined;
  }, [onSaveCheckpoint, activeController]);

  const wiredClearCheckpoint = useMemo(() => {
    if (onClearCheckpoint) return onClearCheckpoint;
    if (activeController) {
      return (id: string) => {
        activeController.clearCheckpoint(id);
      };
    }
    return undefined;
  }, [onClearCheckpoint, activeController]);

  const defaultStartStudy = useCallback(
    (cfg: StudyLaunchConfig) => {
      if (onStartStudy) {
        onStartStudy(cfg);
        return;
      }
      dispatchEmbeddedNavigation({
        type: 'open-review',
        scope: 'sentences',
        level: cfg.level,
        unitId: cfg.targetSentenceId || cfg.unitId,
      });
    },
    [onStartStudy, dispatchEmbeddedNavigation]
  );

  const targetDetail = useMemo(
    () => getGrammarTargetDetail(selectedTargetId) ?? getGrammarTargetDetail('G001'),
    [selectedTargetId]
  );

  const sentenceForLab = useMemo(
    () =>
      (targetSentenceId ? SENTENCES_BY_ID[targetSentenceId] : undefined) ??
      (initialSentenceId ? SENTENCES_BY_ID[initialSentenceId] : undefined) ??
      ALL_SENTENCES[0],
    [targetSentenceId, initialSentenceId]
  );

  // §7: Resolve exact sentence target or checkpoint instead of silently defaulting to generic daily review
  const effectiveStudyLaunch = useMemo<StudyLaunchConfig>(
    () =>
      resolveEmbeddedStudyLaunchConfig({
        appState: effectiveState,
        studyLaunchConfig,
        targetSentenceId,
        initialSentenceId,
        initialLevel,
        initialUnitId,
        sessionCheckpoint,
      }).config,
    [
      effectiveState,
      studyLaunchConfig,
      targetSentenceId,
      initialSentenceId,
      initialLevel,
      initialUnitId,
      sessionCheckpoint,
    ]
  );

  // §7: Resolve exact grammar target for ReviewHub inline FSRS review
  const resolvedReviewGrammarLessonId = useMemo(() => {
    const requested = targetGrammarId || (surface === 'review' ? initialGrammarTargetId : undefined);
    if (!requested) return undefined;
    return resolveEmbeddedGrammarReviewTarget(requested).lessonId ?? requested;
  }, [targetGrammarId, initialGrammarTargetId, surface]);

  return (
    <BunshoHostProvider services={mergedHostServices}>
      <LocaleProvider
        lang={uiLang}
        comparisonLanguage={effectiveState.settings.comparisonLanguage || 'none'}
        hostLocalization={hostServices?.localization}
        sharedLocalization={hostServices?.sharedLocalization}
        embedded={true}
      >
        <ToastProvider uiLanguage={uiLang}>
          <RomajiInputProvider
            mode={effectiveState.settings.romajiInputMode || 'off'}
            onChangeMode={(mode) => wiredUpdateSettings({ romajiInputMode: mode })}
          >
            {unsupportedNotice && (
              <div
                role="status"
                data-testid="bunsho-embedded-unsupported-notice"
                className="mb-3 px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3"
              >
                <span>{unsupportedNotice}</span>
                <button
                  type="button"
                  onClick={() => setUnsupportedNotice(null)}
                  className="text-[11px] font-semibold underline cursor-pointer shrink-0"
                >
                  {t3(uiLang, 'Dismiss', '닫기', 'Schließen')}
                </button>
              </div>
            )}

            {surface === 'learn' && (
              <LearnView
                appState={effectiveState}
                activeSection={learnSection}
                onChangeSection={setLearnSection}
                grammarInitialUnitId={initialUnitId}
                readingInitialId={initialReadingId}
                readingInitialBlockIndex={initialBlockIndex}
                sentenceInitialUnitId={initialUnitId}
                sentenceInitialLevel={initialLevel}
                sentenceHighlightedId={targetSentenceId ?? initialSentenceId}
                onOpenUnitWorkspace={(unitId) => {
                  setSelectedUnitId(unitId);
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'unit' });
                }}
                onStartStudy={defaultStartStudy}
                onUpdateAcademyFocus={wiredUpdateAcademyFocus}
                onUpdateSettings={wiredUpdateSettings}
                onToggleFavorite={wiredToggleFavorite}
                onToggleKoreanBridge={(enabled) =>
                  wiredUpdateSettings({ showKoreanBridge: enabled })
                }
                onToggleSaveGrammar={wiredToggleSaveGrammar}
                onGradeGrammar={wiredGradeGrammar}
                onRecordConjugationAttempt={wiredRecordConjugationAttempt}
                onCompleteReadingAssessment={wiredCompleteReadingAssessment}
                onToggleSaveReading={wiredToggleSaveReading}
                onMineSentence={wiredMineSentence}
                onRecordMistake={wiredRecordMistake}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
                onOpenReadingAcademy={(readingId) => {
                  dispatchEmbeddedNavigation(
                    readingId
                      ? { type: 'open-entity', entity: { domain: 'reading', kind: 'reading', id: readingId } }
                      : { type: 'open-lesson', section: 'reading' }
                  );
                }}
                onOpenUnitAssessment={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-practice', mode: 'assessments', unitId });
                }}
                onLogReadingFluency={wiredLogReadingFluency}
                onSaveReadingWritingDraft={wiredSaveReadingWritingDraft}
                onRecordPracticeActivity={wiredRecordPracticeActivity}
              />
            )}

            {surface === 'unit' && (
              <UnitWorkspaceView
                unitId={selectedUnitId}
                appState={effectiveState}
                onBackToCourses={() => {
                  onExitSurface?.();
                  dispatchEmbeddedNavigation({ type: 'return-context', fallbackDestination: 'learn' });
                }}
                onSelectUnit={setSelectedUnitId}
                onStartStudy={defaultStartStudy}
                onOpenGrammarLesson={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
                onOpenReading={(readingId) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-entity',
                    entity: { domain: 'reading', kind: 'reading', id: readingId },
                  });
                }}
                onOpenUnitAssessment={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-practice', mode: 'assessments', unitId });
                }}
                onOpenPracticeTab={(tab, unitId, level) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-practice',
                    mode: tab === 'application' ? 'cloze' : 'mixed',
                    unitId,
                    level,
                  });
                }}
                onInspectUnitSentences={(unitId, level) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-lesson',
                    unitId,
                    level,
                    section: 'sentences',
                  });
                }}
              />
            )}

            {surface === 'curriculum' && (
              <CurriculumView
                appState={effectiveState}
                initialSubTab={initialCurriculumSubTab}
                initialDialogueUnitId={initialUnitId}
                onStartStudy={defaultStartStudy}
                onInspectUnitInLibrary={(unitId, level) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-lesson',
                    unitId,
                    level,
                    section: 'unit',
                  });
                }}
                onCompleteDialogue={wiredCompleteDialogue}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
                onOpenReadingAcademy={(readingId) => {
                  dispatchEmbeddedNavigation(
                    readingId
                      ? { type: 'open-entity', entity: { domain: 'reading', kind: 'reading', id: readingId } }
                      : { type: 'open-lesson', section: 'reading' }
                  );
                }}
              />
            )}

            {surface === 'grammar' && (
              <GrammarHandbookView
                appState={effectiveState}
                onRecordPracticeActivity={wiredRecordPracticeActivity}
                initialUnitId={initialUnitId}
                onStartStudy={defaultStartStudy}
                onInspectUnitInLibrary={(unitId, level) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-lesson',
                    unitId,
                    level,
                    section: 'unit',
                  });
                }}
                onGradeGrammar={wiredGradeGrammar}
                onRecordMistake={wiredRecordMistake}
              />
            )}

            {surface === 'grammar-target' && targetDetail && (
              <GrammarTargetWorkbench
                key={targetDetail.id}
                detail={targetDetail}
                targetProgress={effectiveState.grammarTargetProgress?.[targetDetail.id]}
                onRecordPracticeActivity={wiredRecordPracticeActivity}
                showKoreanBridge={Boolean(effectiveState.settings.showKoreanBridge)}
                showFurigana={showFurigana}
                translationLanguage={effectiveState.settings.translationLanguage || 'en'}
                uiLanguage={uiLang}
                onSpeak={(text) => {
                  speakJapaneseSentence(
                    text,
                    effectiveState.settings.audioSpeed,
                    undefined,
                    undefined,
                    undefined,
                    effectiveState.settings.preferredVoiceURI,
                    uiLang
                  );
                }}
                onJumpToTarget={setSelectedTargetId}
                onOpenConjugationDojo={() => {
                  dispatchEmbeddedNavigation({ type: 'open-practice', mode: 'conjugation' });
                }}
                onOpenUnitStory={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'reading' });
                }}
              />
            )}

            {surface === 'study' && (
              <StudyView
                appState={effectiveState}
                launchConfig={effectiveStudyLaunch}
                onGradeCard={wiredGradeCard}
                onLogPracticeCard={wiredLogPracticeCard}
                onUndoLastGrade={wiredUndoLastGrade}
                canUndo={wiredCanUndo}
                onToggleFavorite={wiredToggleFavorite}
                onUpdateFuriganaMode={(mode: FuriganaMode) =>
                  wiredUpdateSettings({ furiganaMode: mode })
                }
                onUpdateDailyTarget={(dailyNewTarget) => wiredUpdateSettings({ dailyNewTarget })}
                onToggleSoundEffects={(soundEffectsEnabled) =>
                  wiredUpdateSettings({ soundEffectsEnabled })
                }
                onUpdateSettings={wiredUpdateSettings}
                onNavigateToCurriculum={() => {
                  onExitSurface?.();
                  dispatchEmbeddedNavigation({ type: 'return-context', fallbackDestination: 'learn' });
                }}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
                onOpenUnitStory={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'reading' });
                }}
                onRecordMistake={wiredRecordMistake}
                onSaveCheckpoint={wiredSaveCheckpoint}
                onClearCheckpoint={wiredClearCheckpoint}
                onRecordPracticeActivity={wiredRecordPracticeActivity}
                onReferenceAssistanceChange={onReferenceAssistanceChange}
              />
            )}

            {surface === 'reading' && (
              <ReadingAcademyView
                appState={effectiveState}
                initialReadingId={initialReadingId}
                initialBlockIndex={initialBlockIndex}
                embedded={true}
                onUpdateReadingCourse={(level: LevelId) =>
                  wiredUpdateAcademyFocus({ readingCourse: level })
                }
                onCompleteReadingAssessment={wiredCompleteReadingAssessment}
                onToggleSaveReading={wiredToggleSaveReading}
                onMineSentence={wiredMineSentence}
                onRecordMistake={wiredRecordMistake}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-lesson',
                    unitId,
                    section: 'grammar',
                  });
                }}
                onLogReadingFluency={wiredLogReadingFluency}
                onSaveReadingWritingDraft={wiredSaveReadingWritingDraft}
                onRecordPracticeActivity={wiredRecordPracticeActivity}
              />
            )}

            {surface === 'workout' && (
              <GuidedWorkoutView
                appState={effectiveState}
                durationMinutes={workoutDurationMinutes}
                onExit={() => {
                  onExitSurface?.();
                  dispatchEmbeddedNavigation({ type: 'return-context', fallbackDestination: 'today' });
                }}
                onGradeCard={wiredGradeCard}
                onGradeGrammar={wiredGradeGrammar}
                onResolveMistake={wiredResolveMistake}
                onRecordMistake={wiredRecordMistake}
                onRecordPracticeActivity={wiredRecordPracticeActivity}
              />
            )}

            {surface === 'conjugation' && (
              <ConjugationDojoPanel
                appState={effectiveState}
                showKoreanBridge={Boolean(effectiveState.settings.showKoreanBridge)}
                onRecordAttempt={wiredRecordConjugationAttempt}
                onRecordMistake={wiredRecordMistake}
              />
            )}

            {surface === 'sentence-lab' && sentenceForLab && (
              <SentenceLabPanel
                sentence={sentenceForLab}
                showFurigana={showFurigana}
                uiLanguage={uiLang}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
              />
            )}

            {surface === 'weakness-clinic' && (
              <WeaknessClinicPanel
                appState={effectiveState}
                onResolveMistake={wiredResolveMistake}
                onGradeCard={wiredGradeCard}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
              />
            )}

            {surface === 'assessments' && (
              <AssessmentsView
                appState={effectiveState}
                initialTab={initialAssessmentTab}
                initialUnitId={initialUnitId}
                embedded={true}
                onSaveAssessmentAttempt={wiredSaveAssessmentAttempt}
                onApplyAcademyFocus={wiredUpdateAcademyFocus}
              />
            )}

            {surface === 'library' && (
              <LibraryView
                appState={effectiveState}
                embedded={true}
                initialUnitId={initialUnitId}
                initialLevel={initialLevel}
                initialTab={initialLibraryTab}
                highlightedSentenceId={targetSentenceId ?? initialSentenceId}
                onToggleFavorite={wiredToggleFavorite}
                onStartStudy={defaultStartStudy}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({ type: 'open-lesson', unitId, section: 'grammar' });
                }}
                onOpenReadingAcademy={(readingId) => {
                  dispatchEmbeddedNavigation(
                    readingId
                      ? { type: 'open-entity', entity: { domain: 'reading', kind: 'reading', id: readingId } }
                      : { type: 'open-lesson', section: 'reading' }
                  );
                }}
                onToggleSaveGrammar={wiredToggleSaveGrammar}
                onToggleSaveReading={wiredToggleSaveReading}
                onMineSentence={wiredMineSentence}
                onResolveMistake={wiredResolveMistake}
              />
            )}

            {surface === 'review' && (
              <ReviewHubView
                appState={effectiveState}
            onRecordPracticeActivity={wiredRecordPracticeActivity}
                onStartStudy={defaultStartStudy}
                onGradeCard={wiredGradeCard}
                onGradeGrammar={wiredGradeGrammar}
                onUndoLastGrade={wiredUndoLastGrade}
                canUndo={wiredCanUndo}
                onToggleSuspendSentence={wiredToggleSuspendSentence}
                onToggleSuspendGrammar={wiredToggleSuspendGrammar}
                suspendDisabled={suspendDisabled}
                initialGrammarTargetId={resolvedReviewGrammarLessonId}
                onOpenUnitGrammar={(unitId) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-lesson',
                    unitId,
                    section: 'grammar',
                  });
                }}
                onOpenLibraryMistakes={() => {
                  dispatchEmbeddedNavigation({
                    type: 'open-practice',
                    mode: 'clinic',
                  });
                }}
                onResolveMistake={wiredResolveMistake}
                onDismissMistake={wiredDismissMistake}
                onOpenReadingAcademy={(readingId) => {
                  dispatchEmbeddedNavigation(
                    readingId
                      ? { type: 'open-entity', entity: { domain: 'reading', kind: 'reading', id: readingId } }
                      : { type: 'open-lesson', section: 'reading' }
                  );
                }}
                onOpenPracticeTool={(tab, level) => {
                  dispatchEmbeddedNavigation({
                    type: 'open-practice',
                    mode: tab,
                    level,
                  });
                }}
              />
            )}

            {surface === 'progress' && (
              <ProgressView
                appState={effectiveState}
                onStartStudy={defaultStartStudy}
                onUpdateSettings={wiredUpdateSettings}
              />
            )}
          </RomajiInputProvider>
        </ToastProvider>
      </LocaleProvider>
    </BunshoHostProvider>
  );
};
