/**
 * Portable React UI entry point for mounting THIEPN Japanese Foundations
 * Kana Academy views inside a future Unified THIEPN Japanese host shell
 * (Contract Section 13; Foundations Requirement 2).
 *
 * Guarantees:
 * - Does NOT mount standalone App.tsx, HubView, TopBar, MobileNav, CommandPalette, or PWAControls.
 * - Zero dependency on `virtual:pwa-register` or standalone service-worker registration.
 * - Automatically enables `embeddedMode: true` so Foundations never mutates
 *   document.documentElement, global keyboard shortcuts, or browser hash history.
 * - Re-exports the complete Kana Academy views and specialized educational modules
 *   for direct composition inside a unified host.
 */

import React, { useEffect } from 'react';
import { CharacterModal } from '../components/CharacterModal';
import { CustomPracticePicker } from '../components/CustomPracticePicker';
import { CustomPracticeStage } from '../components/CustomPracticeStage';
import { CustomPracticeStudio } from '../components/CustomPracticeStudio';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ExerciseRunner, SessionSummaryCard } from '../components/ExerciseRunner';
import { HandwritingCanvas } from '../components/HandwritingCanvas';
import { StrokeOrderViewer } from '../components/StrokeOrderViewer';
import { KanaRainGame } from '../components/games/KanaRainGame';
import { KanaWordleGame } from '../components/games/KanaWordleGame';
import { ShiritoriGame } from '../components/games/ShiritoriGame';
import { AppProvider, useApp } from '../context/AppContext';
import type { AcademySubTab, ProgressSubTab } from '../engine/router';
import { AcademyView } from '../views/AcademyView';
import { ChartsView } from '../views/ChartsView';
import { FlashcardsView } from '../views/FlashcardsView';
import { GamesView } from '../views/GamesView';
import { ProgressView } from '../views/ProgressView';
import type { FoundationsHostBindings } from './hostBindings';

/**
 * Re-exported portable Kana Academy views & specialized educational primitives
 * decoupled from the standalone shell (App.tsx, HubView, TopBar, MobileNav, PWAControls).
 */
export {
  AcademyView,
  ChartsView,
  FlashcardsView,
  GamesView,
  ProgressView,
  ExerciseRunner,
  SessionSummaryCard,
  HandwritingCanvas,
  StrokeOrderViewer,
  CharacterModal,
  CustomPracticeStudio,
  CustomPracticePicker,
  CustomPracticeStage,
  KanaRainGame,
  ShiritoriGame,
  KanaWordleGame,
  AppProvider as FoundationsProvider,
  useApp as useFoundationsApp,
};

export type FoundationsEmbeddedViewId =
  | 'curriculum'
  | 'charts'
  | 'flashcards'
  | 'practice'
  | 'reading'
  | 'pronunciation'
  | 'handwriting'
  | 'progress:analytics'
  | 'progress:assessments'
  | 'progress:history';

export interface FoundationsEmbeddedRootProps {
  /** Which logical Foundations surface the unified host is mounting */
  reviewIds?:string[];resume?:boolean;lessonId?:string;
  view: FoundationsEmbeddedViewId;
  /** Host-injected persistence, audio, recorder, navigation, lexical lookup, localization, and evidence sink */
  hostBindings?: Omit<FoundationsHostBindings, 'embeddedMode'>;
  /** Hide internal sub-tab strip when the unified host provides its own sub-navigation */
  hideInternalSubNav?: boolean;
  className?: string;
}

function resolveViewRouting(view: FoundationsEmbeddedViewId): {
  route: 'academy' | 'progress';
  academyTab: AcademySubTab;
  progressTab: ProgressSubTab;
} {
  if (view.startsWith('progress:')) {
    const tab = view.slice('progress:'.length) as ProgressSubTab;
    return {
      route: 'progress',
      academyTab: 'curriculum',
      progressTab: tab === 'assessments' || tab === 'history' ? tab : 'analytics',
    };
  }
  return {
    route: 'academy',
    academyTab: view as AcademySubTab,
    progressTab: 'analytics',
  };
}

const EmbeddedViewport: React.FC<{
  reviewIds?:string[];resume?:boolean;lessonId?:string;
  view: FoundationsEmbeddedViewId;
  hideInternalSubNav: boolean;
}> = ({ view, hideInternalSubNav, reviewIds, resume, lessonId }) => {
  const {
    resumeSavedCheckpoint, startLessonSession, startAdaptiveSession, loading,
    activeSession,
    lastSummary,
    persistenceLimitation,
    setRoute,
    setAcademyTab,
    setProgressTab,
  } = useApp();

  useEffect(() => {
    const resolved = resolveViewRouting(view);
    setRoute(resolved.route);
    if (resolved.route === 'academy') {
      setAcademyTab(resolved.academyTab);
    } else {
      setProgressTab(resolved.progressTab);
    }
  }, [view, setRoute, setAcademyTab, setProgressTab]);

  const launched=React.useRef(false)
  useEffect(()=>{
    if(!loading&&!activeSession&&!launched.current){
     launched.current=true
     if(resume)resumeSavedCheckpoint()
     else if(lessonId)void startLessonSession(lessonId)
     else if(reviewIds?.length)void startAdaptiveSession({purpose:'due_reviews',exactTargetIds:reviewIds})
    }
  },[loading,reviewIds,resume,lessonId,activeSession,startAdaptiveSession])
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-slate-500 dark:text-slate-400">
        Loading…
      </div>
    );
  }

  return (
    <div className="thiepn-foundations-scope">
      {persistenceLimitation && (
        <div
          role="status"
          className="mb-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
        >
          {persistenceLimitation}
        </div>
      )}
      {activeSession ? (
        <ExerciseRunner />
      ) : lastSummary ? (
        <SessionSummaryCard />
      ) : view.startsWith('progress:') ? (
        <ProgressView embedded hideSubNav={hideInternalSubNav} />
      ) : (
        <AcademyView embedded hideSubNav={hideInternalSubNav} />
      )}
      <CharacterModal />
    </div>
  );
};

export const FoundationsEmbeddedRoot: React.FC<FoundationsEmbeddedRootProps> = ({
  view,
  hostBindings, reviewIds,resume,lessonId,
  hideInternalSubNav = false,
  className,
}) => {
  const resolved = resolveViewRouting(view);
  const mergedBindings: FoundationsHostBindings = {
    ...hostBindings,
    embeddedMode: true,
    initialRoute: resolved.route,
    initialAcademyTab: resolved.academyTab,
    initialProgressTab: resolved.progressTab,
  };

  return (
    <ErrorBoundary>
      <AppProvider hostBindings={mergedBindings}>
        <div className={className}>
          <EmbeddedViewport reviewIds={reviewIds} resume={resume} lessonId={lessonId} view={view} hideInternalSubNav={hideInternalSubNav} />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
};

export interface KanaAcademyPortalProps {
  /** Initial Kana Academy section to mount */
  initialTab?: AcademySubTab;
  /** Host-injected persistence, audio, recorder, navigation, lexical lookup, localization, and evidence sink */
  hostBindings?: Omit<FoundationsHostBindings, 'embeddedMode'>;
  hideInternalSubNav?: boolean;
  className?: string;
}

/**
 * Semantic alias for mounting the portable Kana Academy inside Unified THIEPN Japanese.
 */
export const KanaAcademyPortal: React.FC<KanaAcademyPortalProps> = ({
  initialTab = 'curriculum',
  hostBindings,
  hideInternalSubNav = false,
  className,
}) => (
  <FoundationsEmbeddedRoot
    view={initialTab}
    hostBindings={hostBindings}
    hideInternalSubNav={hideInternalSubNav}
    className={className}
  />
);

