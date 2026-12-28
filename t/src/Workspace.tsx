import React from 'react';
import { VolumeX, X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { CharacterModal } from './components/CharacterModal';
import { CommandPalette } from './components/CommandPalette';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExerciseRunner, SessionSummaryCard } from './components/ExerciseRunner';
import { MobileNav } from './components/MobileNav';
import { OfflineAndUpdateBanners } from './components/PWAControls';
import { TopBar } from './components/TopBar';
import { AcademyView } from './views/AcademyView';
import { ChartsView } from './views/ChartsView';
import { GamesView } from './views/GamesView';
import { HubCaptureInboxCard, HubQuickLookupCard } from './components/HubWorkbenchWidgets';
import { ProgressView } from './views/ProgressView';
import { tr } from './i18n';

export const FoundationsWorkspace: React.FC<{section?:string}> = ({section}) => {
  const { state, loading, route, activeSession, lastSummary, audioNotice, clearAudioNotice } = useApp();
  const {startAdaptiveSession,resumeSavedCheckpoint,startLessonSession,dailyPlan}=useApp();
  const launched=React.useRef(false);
  const [pairUnavailable,setPairUnavailable]=React.useState(false);
  React.useEffect(()=>{
    if(loading||launched.current||activeSession)return;
    launched.current=true;
    const mode=section??new URLSearchParams(location.search).get('section');
    // A live checkpoint always takes precedence over starting a replacement session.
    if(state.activeCheckpoint&&['lesson','resume','review','weakness'].includes(mode??'')){
      const round=new URLSearchParams(location.search).has("round");
      if(!round||state.activeCheckpoint.purpose==="due_reviews")resumeSavedCheckpoint();
      return;
    }
    if(mode==='lesson'&&dailyPlan.recommendedNextLesson&&!state.activeCheckpoint)void startLessonSession(dailyPlan.recommendedNextLesson.id);
    else if(mode==='resume'&&state.activeCheckpoint)resumeSavedCheckpoint();
    else if(mode==='review'&&!state.activeCheckpoint)void startAdaptiveSession({purpose:'due_reviews'});
    else if(mode==='weakness'&&!state.activeCheckpoint){
      const requestedPair=new URLSearchParams(location.search).get('pair');
      const pairs=Object.values(state.confusions).filter(c=>!c.dismissed&&c.errorCount>c.resolvedCount&&(!requestedPair||c.pairKey===requestedPair)).sort((a,b)=>(b.errorCount-b.resolvedCount)-(a.errorCount-a.resolvedCount)||b.lastErrorAt.localeCompare(a.lastErrorAt)).slice(0,4);
      const ids=[...new Set(pairs.flatMap(c=>[c.expectedId,c.chosenId]))];
      if(ids.length)void startAdaptiveSession({purpose:'weakness',customKanaIds:ids,maxItems:8,modifySchedule:false});
      else setPairUnavailable(true);
    }
  },[loading,activeSession,state.activeCheckpoint]);
  const locale = state.settings.locale;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#0B0F17] dark:text-slate-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#254E8A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {tr(locale, 'Skip to content', '본문으로 건너뛰기', 'Zum Inhalt springen')}
      </a>

      <OfflineAndUpdateBanners />
      {pairUnavailable&&!activeSession&&<div className="jp-page"><p role="status">{(new URLSearchParams(location.search).has("pair")?tr(locale,"That kana pair no longer has an open error.","해당 가나 쌍의 미해결 오답이 없습니다.","Für dieses Kana-Paar liegt kein offener Fehler mehr vor."):tr(locale,"No unresolved kana mistakes to practice.","복습할 미해결 가나 오답이 없습니다.","Keine offenen Kana-Fehler zum Üben."))}</p><button type="button" className="r74-return" onClick={()=>window.japaneseNavigate("/?view=today")}>{tr(locale,"Back to today","오늘 학습으로","Zurück zu Heute")}</button></div>}


      {audioNotice && !activeSession && (
        <div
          role="status"
          className="border-b border-amber-200 bg-amber-50/95 px-4 py-2 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/50 dark:text-amber-200"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <VolumeX className="h-3.5 w-3.5 shrink-0" />
              <span>{audioNotice}</span>
            </span>
            <button
              type="button"
              onClick={clearAudioNotice}
              aria-label={tr(locale, 'Dismiss audio notice', '오디오 알림 닫기', 'Audiohinweis schließen')}
              className="rounded-lg p-1 text-amber-700 transition hover:bg-amber-200/60 dark:text-amber-300 dark:hover:bg-amber-900/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <main data-assessment={activeSession?.purpose==="assessment"||activeSession?.assessmentScope?"true":undefined} id="main-content" className="flex-1 pb-20 md:pb-10">
        {loading ? (
          <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-24 text-sm text-slate-500 dark:text-slate-400">
            {tr(locale, 'Loading…', '불러오는 중…', 'Wird geladen…')}
          </div>
        ) : activeSession ? (
          <ExerciseRunner />
        ) : lastSummary ? (
          <SessionSummaryCard />
        ) : route === 'hub' ? (
          new URLSearchParams(location.search).get('section')==='hub' ? <div className="jp-page"><HubQuickLookupCard/><HubCaptureInboxCard/></div> : <AcademyView />
        ) : route === 'academy' ? (
          <AcademyView />
        ) : route === 'charts' ? (
          <ChartsView />
        ) : route === 'games' ? (
          <GamesView />
        ) : (
          <ProgressView />
        )}
      </main>


      <CharacterModal />
      <CommandPalette />
    </div>
  );
};

