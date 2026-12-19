/**
 * Kotoba Embedded Domain Surface (Host-Controlled View Container)
 *
 * Implements Sections 10 & 15 of Common Pre-Convergence Contract V1.0:
 *  - Renders Kotoba educational views without Kotoba's standalone header,
 *    mobile bottom navigation, standalone settings page, or duplicate global
 *    window keyboard shortcut listeners.
 *  - Respects host-controlled theme, localization, audio, navigation, and persistence.
 */

import React, { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  KotobaProvider,
  useKotoba,
  type KotobaHostBindings,
  type NavTab,
} from '../context/KotobaContext';
import { TodayView } from '../views/TodayView';
import { AcademyView } from '../views/AcademyView';
import { DictionaryView } from '../views/DictionaryView';
import { ImmersionView } from '../views/ImmersionView';
import { PracticeView } from '../views/PracticeView';
import { StudySessionView } from '../views/StudySessionView';
import { WordDetailModal } from '../components/WordDetailModal';
import { KanjiDetailModal } from '../components/KanjiDetailModal';

export type KotobaEmbeddedView = Exclude<NavTab, 'settings'> | 'study';

export interface KotobaEmbeddedSurfaceProps {
  /** Which Kotoba domain view to render inside the host container */
  resume?:boolean;onStudyChange?:(active:boolean)=>void;
  reviewIds?:string[];
  view: KotobaEmbeddedView;
  /** Optional host bindings (repository, audio, navigation, localization, theme, evidenceSink) */
  host?: KotobaHostBindings;
  /** Optional className applied to the embedded wrapper */
  className?: string;
}

const KotobaEmbeddedInner: React.FC<{
  resume?:boolean;onStudyChange?:(active:boolean)=>void;
  reviewIds?:string[];
  view: KotobaEmbeddedView;
  className?: string;
}> = ({ view, className, reviewIds,resume,onStudyChange }) => {
  const {
    memoryTargets, launchStudy, ready,sessions,
    loadError,
    activeTab,
    setActiveTab,
    activeStudy,
    languageFallbackNotice,
  } = useKotoba();

  useEffect(() => {
    if (view !== 'study' && activeTab !== view) {
      setActiveTab(view);
    }
  }, [view]);

  useEffect(()=>{onStudyChange?.(!!activeStudy);return ()=>onStudyChange?.(false)},[!!activeStudy,onStudyChange])
  const launched=React.useRef(false)
  useEffect(()=>{
   if(!resume||!ready||activeStudy||launched.current)return
   const cp=sessions.filter(s=>!s.completedAt&&s.currentIndex<s.queue.length).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))[0]
   if(!cp)return
   launched.current=true
   launchStudy({mode:cp.mode,lessonId:cp.lessonId,titleEn:'Resumed session',titleKo:'이어하는 학습 세션',resumeSessionId:cp.sessionId,entryIds:cp.queue.filter(id=>!id.startsWith('kanji:')),kanjiIds:cp.queue.filter(id=>id.startsWith('kanji:'))})
  },[resume,ready,activeStudy,sessions,launchStudy])
  useEffect(()=>{
    if(ready&&reviewIds?.length&&!activeStudy&&!launched.current){
     const targets=memoryTargets.filter(m=>reviewIds.includes(m.id)&&!m.suspended)
     if(targets.length){launched.current=true;launchStudy({mode:'smart-daily',titleEn:'Review',titleKo:'복습',entityType:'mixed',targets})}
    }
  },[ready,reviewIds,activeStudy,memoryTargets,launchStudy])
  if (!ready) {
    return (
      <div className={`flex min-h-[240px] items-center justify-center p-6 text-sm text-[#5C5952] dark:text-[#A4A9B4] ${className || ''}`}>
        Loading Kotoba lexical &amp; kanji module…
      </div>
    );
  }

  if (loadError) {
    return (
      <div className={`rounded-xl border border-[#C83E2B]/40 bg-white p-5 text-sm dark:bg-[#1A1D24] ${className || ''}`}>
        <div className="flex items-center gap-2 font-semibold text-[#C83E2B]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Unable to load Kotoba content packs</span>
        </div>
        <p className="mt-1.5 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{loadError}</p>
      </div>
    );
  }

  return (
    <div className={`w-full ${className || ''}`} data-testid="kotoba-embedded-surface">
      {languageFallbackNotice && (
        <div
          role="note"
          className="mb-4 rounded-lg border border-[#E5E1D9] bg-[#F2EFEA] px-3.5 py-2 text-xs text-[#5C5952] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#A4A9B4]"
        >
          {languageFallbackNotice}
        </div>
      )}

      {activeStudy || view === 'study' ? (
        activeStudy ? (
          <StudySessionView />
        ) : (
          <TodayView />
        )
      ) : (
        <>
          {activeTab === 'today' && <TodayView />}
          {activeTab === 'academy' && <AcademyView />}
          {activeTab === 'dictionary' && <DictionaryView />}
          {activeTab === 'immersion' && <ImmersionView />}
          {activeTab === 'practice' && <PracticeView />}
        </>
      )}

      <WordDetailModal />
      <KanjiDetailModal />
    </div>
  );
};

/**
 * Mounts any Kotoba domain view inside a host application without mounting App.tsx,
 * standalone chrome, or global keyboard listeners.
 */
export const KotobaEmbeddedSurface: React.FC<KotobaEmbeddedSurfaceProps> = ({
  view,
  host, reviewIds,resume,onStudyChange,
  className,
}) => {
  const effectiveHost: KotobaHostBindings = {
    ...host,
    embedded: true,
    disableDocumentSideEffects: host?.disableDocumentSideEffects ?? true,
    disableCacheManagement: host?.disableCacheManagement ?? true,
    initialTab: view === 'study' ? 'today' : view,
  };

  return (
    <KotobaProvider host={effectiveHost}>
      <KotobaEmbeddedInner resume={resume} onStudyChange={onStudyChange} reviewIds={reviewIds} view={view} className={className} />
    </KotobaProvider>
  );
};

