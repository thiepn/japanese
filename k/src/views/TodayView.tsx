import { ReviewStudio } from "../components/ReviewStudio";
import { contextReviewWords } from "../engine/reviewExercises";
import type { MemoryTarget } from "../types/learner";
import { LessonStylePicker } from "../components/PracticeSprint";
import type { LessonStyle } from "../engine/lessonMix";
import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  ExternalLink,
  FileText,
  HeartPulse,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { useKotoba } from '../context/KotobaContext';
import { MascotCompanion } from '../components/MascotCompanion';
import { ECOSYSTEM_LINKS } from '../config/ecosystem';
import { contentService } from '../services/contentLoader';
import { LEARNING_GOAL_PRESETS, recommendNextVocabulary } from '../engine/lexicalIntelligence';
import { buildPathwayBlueprint, recommendNextDepthAction } from '../engine/fluencyPathways';
import { buildActiveLeechQueue } from '../engine/vocabRetention';
import { ReviewHeatmap } from '../components/qol/ReviewHeatmap';
import type { LearningGoalPreset } from '../types/learner';
import heroStudioImg from '../assets/images/hero_kotoba_studio_1795269971304.jpg';

export const TodayView: React.FC = () => {
  const {
    t,
    preferences,
    plan,
    analytics,
    sessions,
    curriculum,
    manifest,
    memoryTargets,
    reviewEvents,
    confusions,
    savedTexts,
    loadedLevels,
    launchStudy,
    activeStudy,
    setActiveTab,
    ensureLevelLoaded,
    audioAvailable,
    getLexemeById,
    setActiveGoalPreset,
    setInspectedWordId,
    openPracticeLab,
  } = useKotoba();

  const isKo = preferences.uiLanguage === 'ko';

  // Find most recent interrupted (uncompleted) session checkpoint
  const interruptedSession = useMemo(() => {
    const open = sessions
      .filter((s) => !s.completedAt && s.currentIndex < s.queue.length)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    const requested = new URLSearchParams(location.search).get("checkpoint");
    return requested ? open.find(x=>x.sessionId===requested) || null : open[0] || null;
  }, [sessions]);

  const activeGoalMeta = useMemo(
    () =>
      LEARNING_GOAL_PRESETS.find((g) => g.id === preferences.activeGoalPreset) ||
      LEARNING_GOAL_PRESETS[0],
    [preferences.activeGoalPreset]
  );

  // V3 Knowledge-aware, explainable next-vocabulary recommendations
  const recommendations = useMemo(() => {
    const loadedVocab = contentService.getAllLoadedVocab();
    if (loadedVocab.length === 0) return [];
    return recommendNextVocabulary({
      vocab: loadedVocab,
      targets: memoryTargets,
      confusions,
      preferences,
      limit: 6,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memoryTargets, confusions, preferences, loadedLevels.size]);

  const recentTexts = useMemo(() => {
    return [...savedTexts]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 3);
  }, [savedTexts]);

  const totalDue = plan.unifiedDueTargets.length;
  const maxForecast = Math.max(1, ...plan.forecast7Days.map((d) => d.totalDue));

  // V4 Actionable Learning Pathway Blueprint & Next Depth Action
  const activePathway = useMemo(
    () =>
      buildPathwayBlueprint({
        preset: preferences.activeGoalPreset || 'everyday-fluency',
        preferences,
        targets: memoryTargets,
        vocabById: contentService.vocabById,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [preferences, memoryTargets, loadedLevels.size]
  );

  const nextDepthAction = useMemo(
    () =>
      recommendNextDepthAction({
        dueCount: totalDue,
        targets: memoryTargets,
        pathway: activePathway,
      }),
    [totalDue, memoryTargets, activePathway]
  );

  const activeLeeches = useMemo(() => {
    void loadedLevels.size;
    return buildActiveLeechQueue({
      targets: memoryTargets,
      confusions,
      vocabById: contentService.vocabById,
      kanjiById: contentService.kanjiById,
      kanjiByLiteral: contentService.kanjiByLiteral,
    });
  }, [memoryTargets, confusions, loadedLevels.size]);

  const [unavailable, setUnavailable] = React.useState(false);
  const [loadingReview, setLoadingReview] = React.useState(false);
  const reviewLock=React.useRef(false);
  const [reviewNotice,setReviewNotice]=React.useState("");
  const [openingLesson,setOpeningLesson]=React.useState(false);
  const [lessonStyle,setLessonStyle]=React.useState<LessonStyle>("balanced");
  const [lessonError,setLessonError]=React.useState(false);
  const startReviewTargets=async(targets:MemoryTarget[])=>{
    if(reviewLock.current||activeStudy||!targets.length)return;
    reviewLock.current=true;setLoadingReview(true);setUnavailable(false);setReviewNotice("");
    const origin=location.href,loaded:MemoryTarget[]=[];
    try{
      for(const target of targets){
        if(location.href!==origin)return;
        if(target.entityType==="lexeme"){
          try{if(!getLexemeById(target.entityId))await window.japaneseLookup(target.entityId);}catch{}
          const word=getLexemeById(target.entityId);
          if(!word||!word.senses[target.senseIndex??0])continue;
          if(target.ability==="vocab-listening"&&!audioAvailable)continue;
        }else{
          const k=contentService.kanjiById.get(target.entityId)||contentService.kanjiByLiteral.get(target.entityId);
          if(!k)continue;
          if(target.ability==="kanji-context-reading"&&!contextReviewWords(k,contentService.getAllLoadedVocab()).length){
            for(const id of k.exampleVocabIds){
              try{if(!getLexemeById(id))await window.japaneseLookup(id);}catch{}
              if(location.href!==origin)return;
              if(contextReviewWords(k,contentService.getAllLoadedVocab()).length)break;
            }
            if(!contextReviewWords(k,contentService.getAllLoadedVocab()).length)continue;
          }
        }
        loaded.push(target);
      }
      if(location.href!==origin)return;
      const missing=targets.length-loaded.length;
      if(missing){
        setUnavailable(true);
        setReviewNotice(isKo?`${missing}개 항목 자료 없음 · 복습 일정 유지`:preferences.uiLanguage==='de'?`${missing} Ziele ohne Material · Wiederholungsplan bleibt erhalten`:`${missing} target(s) unavailable; their schedules remain unchanged.`);
      }
      if(!loaded.length)return;
      const words=loaded.filter(t=>t.entityType==="lexeme"),kanji=loaded.filter(t=>t.entityType==="kanji");
      launchStudy({mode:words.length&&kanji.length?"smart-daily":words.length?"vocab-review":"kanji-review",titleEn:words.length&&kanji.length?"Mixed scheduled reviews":words.length?"Scheduled vocabulary reviews":"Scheduled kanji reviews",titleKo:words.length&&kanji.length?"혼합 복습":words.length?"예정 어휘 복습":"예정 한자 복습",entityType:words.length&&kanji.length?"mixed":words.length?"lexeme":"kanji",entryIds:[...new Set(words.map(t=>t.entityId))],kanjiIds:[...new Set(kanji.map(t=>t.entityId))],targets:loaded});
    }catch{setReviewNotice(isKo?"복습 자료를 불러올 수 없습니다. 다시 시도하세요.":preferences.uiLanguage==='de'?"Material konnte nicht geladen werden. Erneut versuchen.":"Could not load review material. Try again.");}
    finally{reviewLock.current=false;setLoadingReview(false);}
  };
  const startSmartDaily=async()=>{
    if(!plan.unifiedDueTargets.length){await startRecommendedLesson();return;}
    await startReviewTargets(plan.unifiedDueTargets);
  };
  const startVocabReviews=()=>startReviewTargets(plan.dueVocabTargets);
  const startKanjiReviews=()=>startReviewTargets(plan.dueKanjiTargets);

  // A unified scheduled round retains its automatic launch. Manual review routes
  // now open the native review studio instead of launching a potentially huge queue.
  const requestedReview=React.useRef(new URLSearchParams(location.search).has("round")&&new URLSearchParams(location.search).get("section")==="review");
  React.useEffect(()=>{
    if(!requestedReview.current||!plan.unifiedDueTargets.length||interruptedSession||activeStudy)return;
    requestedReview.current=false;
    history.replaceState({...history.state,reviewLaunched:true},'');
    if((new URLSearchParams(location.search).get('kind')??plan.unifiedDueTargets[0].entityType)==='kanji')void startKanjiReviews();
    else void startVocabReviews();
  },[plan,interruptedSession,activeStudy]);

  const startRecommendedLesson = async () => {
    if (!curriculum || !plan.recommendedNextLessonId) {
      setActiveTab('academy');
      return;
    }
    const lvlData =
      curriculum.levels.find((l) => l.level === preferences.selectedLevel) || curriculum.levels[0];
    if (!lvlData) return;
    const origin=location.href;
    await ensureLevelLoaded(lvlData.level);
    if(location.href!==origin)return;
    for (const unit of lvlData.units) {
      const lesson = unit.lessons.find((l) => l.id === plan.recommendedNextLessonId);
      if (lesson) {
        launchStudy({
          mode: 'lesson',
          lessonStyle: lessonStyle==='listening'&&!audioAvailable?'balanced':lessonStyle,
          lessonId: lesson.id,
          titleEn: `${lesson.level} · ${lesson.titleEn}`,
          titleKo: `${lesson.level} · ${lesson.titleKo}`,
          entityType: 'lexeme',
          entryIds: lesson.entryIds,
        });
        return;
      }
    }
    setActiveTab('academy');
  };

  const startRecommendedSet = () => {
    if (recommendations.length === 0) return;
    launchStudy({
      mode: 'free-practice',
      titleEn: `Recommended · ${activeGoalMeta.labelEn}`,
      titleKo: `맞춤 추천 · ${activeGoalMeta.labelKo}`,
      entityType: 'lexeme',
      entryIds: recommendations.map((r) => r.entry.id),
    });
  };

  const resumeInterrupted = async () => {
    if (!interruptedSession) return;
    const origin=location.href;
    const targetIds=new Set(interruptedSession.lessonEntryIds??interruptedSession.queue);
    const levels=curriculum?.levels.filter(level=>level.units.some(unit=>unit.lessons.some(lesson=>lesson.id===interruptedSession.lessonId||lesson.entryIds.some(id=>targetIds.has(id))))).map(level=>level.level)??[];
    await Promise.all([...new Set([preferences.selectedLevel,...levels])].map(ensureLevelLoaded));
    if(location.href!==origin)return;
    launchStudy({
      mode: interruptedSession.mode,
      lessonId: interruptedSession.lessonId,
      titleEn: interruptedSession.title || 'Resumed Session',
      titleKo: interruptedSession.title || '이어하는 학습 세션',
      resumeSessionId: interruptedSession.sessionId,
      practiceOnly: interruptedSession.practiceOnly ?? interruptedSession.mode==="practice-no-schedule",
      lessonStyle: interruptedSession.lessonStyle,
      entryIds: interruptedSession.lessonEntryIds ?? [...new Set(interruptedSession.queue.filter((id) => !id.startsWith('kanji:')))],
      kanjiIds: [...new Set(interruptedSession.queue.filter((id) => id.startsWith('kanji:')))],
    });
  };

  const resumeOpened=React.useRef(false);
  React.useEffect(()=>{
    const params=new URLSearchParams(location.search);
    if(params.get("section")!=="resume"||resumeOpened.current||!interruptedSession||activeStudy)return;
    resumeOpened.current=true;
    void resumeInterrupted().catch(()=>{setLessonError(true);resumeOpened.current=false;});
  },[interruptedSession,activeStudy]);
  if(new URLSearchParams(location.search).get('section')==='review')return <ReviewStudio plan={plan} lang={preferences.uiLanguage} initialKind={new URLSearchParams(location.search).get("kind")} interrupted={interruptedSession} busy={loadingReview||openingLesson||Boolean(activeStudy)} notice={reviewNotice} audioAvailable={audioAvailable} onStart={targets=>void startReviewTargets(targets)} onResume={()=>{setOpeningLesson(true);void resumeInterrupted().catch(()=>setReviewNotice(isKo?"학습을 열 수 없습니다.":"Could not restore session.")).finally(()=>setOpeningLesson(false));}}/>;
  if(new URLSearchParams(location.search).get('section')!=='progress') {
    const l=(en:string,ko:string,de:string)=>isKo?ko:preferences.uiLanguage==='de'?de:en;
    if(new URLSearchParams(location.search).get("section")==="resume"&&!interruptedSession&&!activeStudy)return <div className="jp-page"><h2>{l("This session is no longer unfinished","중단된 학습 기록이 없습니다","Diese Sitzung ist nicht mehr offen")}</h2><button className="journey-main-action" onClick={()=>window.japaneseNavigate("/?view=today&unfinished=1")}>{l("View unfinished sessions","중단된 학습 보기","Offene Sitzungen ansehen")}</button></div>;
    const lesson=curriculum?.levels.flatMap(level=>level.units.flatMap(unit=>unit.lessons)).find(x=>x.id===plan.recommendedNextLessonId);
    const open=async(resume=false)=>{
      if(openingLesson)return;
      setOpeningLesson(true);setLessonError(false);
      try{if(resume)await resumeInterrupted();else await startRecommendedLesson();}
      catch(e){setLessonError(true);}
      finally{setOpeningLesson(false);}
    };
    return <div className="jp-page">
      <section className="r74-lesson-intro">
        <p className="journey-kicker"><BookOpen size={15}/>{l("VOCABULARY ACADEMY","어휘 아카데미","WORTSCHATZAKADEMIE")} · {preferences.selectedLevel}</p>
        <h2>{interruptedSession?l("Continue your session","학습 이어가기","Setze deine Sitzung fort"):lesson?(isKo?lesson.titleKo:lesson.titleEn):l("Choose your next lesson","다음 레슨 선택","Wähle deine nächste Lektion")}</h2>
        <p>{interruptedSession?l("Your previous position is saved. Pick up from the next card.","이전 진행 위치가 저장되어 있습니다. 다음 카드부터 계속하세요.","Deine Position ist gespeichert. Fahre mit der nächsten Karte fort."):lesson?
        l(`Work with ${lesson.entryIds.length} vocabulary entries through discovery and recall.`,`${lesson.entryIds.length}개 어휘를 발견하고 기억하는 연습을 하세요.`,`Entdecke und wiederhole ${lesson.entryIds.length} Wortschatzeinträge.`):l("Open the academy to select a unit or return to your daily plan.","아카데미에서 단원을 선택하거나 오늘 학습으로 돌아가세요.","Wähle eine Einheit in der Akademie oder kehre zum Tagesplan zurück.")}</p>
        {interruptedSession?<div className="r74-quiz-progress"><progress max={Math.max(1,interruptedSession.queue.length)} value={Math.min(interruptedSession.currentIndex,interruptedSession.queue.length)}/><span>{interruptedSession.currentIndex}/{interruptedSession.queue.length}</span></div>:lesson&&<div className="r74-intro-steps">
          <div>{l("01 Discover","01 발견","01 Entdecken")}<small>{l("Meet new words and meanings.","새로운 단어와 뜻을 익히세요.","Neue Wörter und Bedeutungen kennenlernen.")}</small></div>
          <div>{l("02 Recall","02 기억","02 Abrufen")}<small>{l("Try an answer before revealing it.","정답을 보기 전에 답해 보세요.","Versuche eine Antwort vor dem Aufdecken.")}</small></div>
          <div>{l("03 Review","03 복습","03 Wiederholen")}<small>{l("See feedback and revisit difficult items.","피드백을 보고 어려운 항목을 복습하세요.","Feedback ansehen und Schwieriges wiederholen.")}</small></div>
        </div>}
        {!interruptedSession&&lesson&&<><h3 className="font-semibold text-sm mt-5">{l("Choose today’s lesson style","오늘 학습 방식 선택","Wähle deinen heutigen Lernstil")}</h3><LessonStylePicker lang={preferences.uiLanguage} style={lessonStyle} select={setLessonStyle} audio={audioAvailable}/><p className="text-xs">{l("Core discovery and recall stay the same; a short extra challenge adapts to your chosen style.","기본 발견·회상은 유지되며 선택한 방식에 따라 추가 활동이 달라집니다.","Entdecken und Abrufen bleiben; eine kurze Zusatzrunde passt sich deinem Stil an.")}</p></>}
        {loadingReview&&<p role="status">{l("Loading review material…","복습 자료 불러오는 중…","Lernmaterial wird geladen…")}</p>}
        {unavailable&&<button className="r74-return" type="button" onClick={()=>void startVocabReviews()}>{l("Review content unavailable. Retry","복습 자료를 불러올 수 없습니다. 다시 시도","Lernmaterial fehlt. Erneut versuchen")}</button>}
        {lessonError&&<p role="alert">{l("Could not open this lesson. Try again.","레슨을 열 수 없습니다. 다시 시도하세요.","Lektion konnte nicht geöffnet werden. Erneut versuchen.")}</p>}
        <div className="flex flex-wrap gap-2 mt-5">
          {(interruptedSession||lesson)?<button className="journey-main-action" type="button" disabled={openingLesson||loadingReview} onClick={()=>void open(Boolean(interruptedSession))}>{openingLesson?l("Opening…","여는 중…","Wird geöffnet…"):interruptedSession?l("Resume session","학습 이어가기","Sitzung fortsetzen"):l("Start lesson","레슨 시작","Lektion starten")}<ArrowRight size={17}/></button>:<button className="journey-main-action" type="button" onClick={()=>setActiveTab('academy')}>{l("Browse academy","어휘 아카데미","Akademie öffnen")}<ArrowRight size={17}/></button>}
          <button className="r74-return" type="button" onClick={()=>window.japaneseNavigate('/?module=kotoba&section=review')}>{l("Reviews","복습","Wiederholungen")} · {plan.unifiedDueTargets.length}</button>
          <button className="r74-return" type="button" onClick={()=>window.japaneseNavigate('/')}>{l("Today’s plan","오늘 학습","Heutiger Lernplan")}</button>
        </div>
      </section>
    </div>;
  }
  return (
    <div className="space-y-8">
      {/* Quiet Active Leech Rescue Callout (only shown when stubborn unrescued leeches exist) */}
      {activeLeeches.length > 0 && (
        <section
          data-testid="today-leech-callout"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#C83E2B]/30 bg-white px-4 py-3.5 dark:border-[#E56A57]/35 dark:bg-[#1A1D24]"
        >
          <div className="flex items-center gap-3">
            <HeartPulse className="h-5 w-5 text-[#C83E2B] dark:text-[#E56A57]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo
                  ? `반복 오답 취약 항목 ${activeLeeches.length}건이 구조 대기 중입니다`
                  : `${activeLeeches.length} stubborn leech${activeLeeches.length === 1 ? '' : 'es'} ready for guided rescue`}
              </p>
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo
                  ? '혼동 대비 + 3단계 미니 드릴로 기억 고착을 풀어보세요.'
                  : 'Contrast confused twins and complete a 3-stage micro-drill to clear them.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openPracticeLab('leech')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#AE3120] whitespace-nowrap"
          >
            {isKo ? `취약 ${activeLeeches.length}건 구조하기` : `Rescue ${activeLeeches.length} Leeches`}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </section>
      )}

      {/* V3 Active Learning Goal Switcher & Knowledge-Aware Recommendations */}
      <section
        className="rounded-xl border border-[#E5E1D9] bg-white p-6 space-y-5 dark:border-[#2C313E] dark:bg-[#1A1D24]"
        data-testid="today-lexical-intelligence"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E1D9] pb-4 dark:border-[#2C313E]">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              <Compass className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
              {isKo ? '학습 목표 및 지식 기반 다음 추천 어휘' : 'Learning Goal & Knowledge-Aware Recommendations'}
            </h2>
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? activeGoalMeta.descriptionKo : activeGoalMeta.descriptionEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="goal-preset-select" className="sr-only">
              {isKo ? '학습 목표 선택' : 'Select Learning Goal'}
            </label>
            <select
              id="goal-preset-select"
              data-testid="today-goal-preset-select"
              value={preferences.activeGoalPreset || 'everyday-fluency'}
              onChange={(e) => setActiveGoalPreset(e.target.value as LearningGoalPreset)}
              className="rounded-lg border border-[#E5E1D9] bg-[#F9F8F6] px-3 py-2 text-xs font-medium text-[#1C1B19] dark:border-[#2C313E] dark:bg-[#222630] dark:text-[#F2F0EC]"
            >
              {LEARNING_GOAL_PRESETS.map((g) => (
                <option key={g.id} value={g.id}>
                  {isKo ? g.labelKo : g.labelEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={startRecommendedSet}
              disabled={recommendations.length === 0}
              data-testid="start-recommended-set-btn"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C83E2B] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#AE3120] disabled:opacity-45 whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {isKo ? `추천 ${recommendations.length}어휘 학습` : `Study ${recommendations.length} Recommended`}
            </button>
          </div>
        </div>

        {/* V4 Actionable Learning Pathway Blueprint & Next Depth Action */}
        <div
          className="grid gap-4 rounded-xl border border-[#E5E1D9] bg-[#F9F8F6] p-4 dark:border-[#2C313E] dark:bg-[#222630] lg:grid-cols-12"
          data-testid="v4-pathway-blueprint"
        >
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? '활성 학습 경로 로드맵' : 'Active Learning Pathway Milestones'}
              </p>
              <span className="font-mono-nums text-xs font-semibold text-[#2E7D5B] dark:text-[#4EA87E]">
                {activePathway.overallProgressPct}%
              </span>
            </div>
            <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              {isKo ? activePathway.focusSummaryKo : activePathway.focusSummaryEn}
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E1D9] dark:bg-[#2C313E]">
              <div
                className="h-full rounded-full bg-[#2E7D5B] transition-all dark:bg-[#4EA87E]"
                style={{ width: `${activePathway.overallProgressPct}%` }}
              />
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {activePathway.milestones.map((ms) => (
                <div
                  key={ms.id}
                  className="flex items-center justify-between gap-2 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]"
                >
                  <span className={ms.completed ? 'font-medium text-[#2E7D5B] dark:text-[#4EA87E]' : ''}>
                    {ms.completed ? '✓ ' : '· '}
                    {isKo ? ms.labelKo : ms.labelEn}
                  </span>
                  <span className="shrink-0 font-mono-nums">
                    {Math.min(ms.current, ms.target)}/{ms.target}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#E5E1D9] bg-white p-4 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C83E2B] dark:text-[#E86F5B]">
                {isKo ? '다음 심화 학습 추천' : 'Recommended Next Depth Action'}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {isKo ? nextDepthAction.titleKo : nextDepthAction.titleEn}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? nextDepthAction.detailKo : nextDepthAction.detailEn}
              </p>
            </div>
            <button
              type="button"
              data-testid="depth-rec-cta"
              onClick={() => {
                if (nextDepthAction.targetTab === 'today') {
                  startSmartDaily();
                } else {
                  setActiveTab(nextDepthAction.targetTab);
                }
              }}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#27496D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E3A57] dark:bg-[#6B9FD4] dark:text-[#111318]"
            >
              {isKo ? nextDepthAction.ctaLabelKo : nextDepthAction.ctaLabelEn}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {recommendations.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((rec) => {
              const primaryMeaning = isKo
                ? rec.entry.senses[0]?.ko?.[0] || rec.entry.senses[0]?.en?.[0] || '—'
                : rec.entry.senses[0]?.en?.[0] || '—';
              const reasons = isKo ? rec.reasonsKo : rec.reasonsEn;
              return (
                <button
                  key={rec.entry.id}
                  type="button"
                  onClick={() => setInspectedWordId(rec.entry.id)}
                  className="group flex flex-col justify-between rounded-lg border border-[#E5E1D9] bg-[#F9F8F6]/70 p-3.5 text-left transition-colors hover:border-[#27496D] hover:bg-white dark:border-[#2C313E] dark:bg-[#222630]/60 dark:hover:border-[#6B9FD4] dark:hover:bg-[#222630]"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-jp text-base font-semibold text-[#1C1B19] group-hover:text-[#C83E2B] dark:text-[#F2F0EC] dark:group-hover:text-[#E86F5B]">
                        {rec.entry.primaryForm}
                      </span>
                      <span className="font-mono-nums text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                        {rec.entry.level || 'Ref'}
                      </span>
                    </div>
                    <p className="font-jp text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                      {rec.entry.primaryReading}
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                      {primaryMeaning}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[11px] text-[#27496D] dark:text-[#6B9FD4]">
                    {reasons.join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? '현재 단계 어휘를 불러오면 아는 한자·독해 등장 빈도·목표 영역을 바탕으로 다음 학습 어휘를 제안합니다.'
              : 'Recommendations adapt automatically from your known kanji, personal reading encounters, and active goal preset.'}
          </p>
        )}

        {/* Quick Paths: Continuing Personal Reading & Familiarity Triage */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D9] pt-4 dark:border-[#2C313E]">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C5952] dark:text-[#A4A9B4]">
            <span className="flex items-center gap-1.5 font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
              <FileText className="h-3.5 w-3.5 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              {isKo ? '진행 중인 독해 텍스트:' : 'Personal reading projects:'}
            </span>
            {recentTexts.length > 0 ? (
              recentTexts.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setActiveTab('immersion')}
                  className="underline decoration-[#E5E1D9] underline-offset-4 hover:text-[#27496D] dark:hover:text-[#6B9FD4]"
                >
                  {doc.title}
                </button>
              ))
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('immersion')}
                className="text-[#27496D] hover:underline dark:text-[#6B9FD4]"
              >
                {isKo ? '텍스트 또는 자막(.srt/.vtt) 가져오기 →' : 'Import text or subtitles (.srt/.vtt) →'}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('academy')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4] whitespace-nowrap"
          >
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            {isKo ? '빠른 어휘 인지도 점검 (Familiarity Check) →' : 'Rapid Familiarity Check →'}
          </button>
        </div>
      </section>

      {/* Mascot Companion */}
      <MascotCompanion
        mood={totalDue > 0 ? 'due' : analytics.topConfusions.length > 0 ? 'tip' : 'welcome'}
      />

      {/* Analytics Snapshot & 7-Day Exact FSRS Forecast */}
      <section className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Honest Progress Snapshot */}
        <div className="min-w-0 rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-6">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <h2 className="min-w-0 [overflow-wrap:anywhere] font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              {t.today.progressSnapshot}
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="text-xs font-medium text-[#27496D] hover:underline dark:text-[#6B9FD4]"
            >
              {isKo ? '지식 맵 · 예측 분석 보기 →' : preferences.uiLanguage==='de'?'Wissenskarte & Prognose →':'Knowledge Map & Forecast →'}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="min-w-0 [overflow-wrap:anywhere] rounded-lg bg-[#F9F8F6] p-3.5 dark:bg-[#222630]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.today.establishedVocab}</p>
              <p className="mt-1 font-mono-nums text-2xl font-semibold text-[#2E7D5B] dark:text-[#4EA87E]">
                {analytics.vocabEstablishedCount}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                {t.today.introducedVocab}: {analytics.vocabIntroducedCount}
              </p>
            </div>
            <div className="min-w-0 [overflow-wrap:anywhere] rounded-lg bg-[#F9F8F6] p-3.5 dark:bg-[#222630]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.today.establishedKanji}</p>
              <p className="mt-1 font-mono-nums text-2xl font-semibold text-[#27496D] dark:text-[#6B9FD4]">
                {analytics.kanjiEstablishedCount}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '도입됨' : preferences.uiLanguage==='de'?'Eingeführt':'Introduced'}: {analytics.kanjiIntroducedCount} / 2,136
              </p>
            </div>
            <div className="min-w-0 [overflow-wrap:anywhere] rounded-lg bg-[#F9F8F6] p-3.5 dark:bg-[#222630]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">
                {isKo ? '최근 30일 실측 정답률' : preferences.uiLanguage==='de'?'Antwortgenauigkeit · 30 Tage':'30-Day Observed Accuracy'}
              </p>
              <p className="mt-1 font-mono-nums text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {analytics.observedAccuracy30d !== null ? `${analytics.observedAccuracy30d}%` : '—'}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4] font-mono-nums">
                {analytics.observedReviewCount30d > 0
                  ? `n = ${analytics.observedReviewCount30d}`
                  : t.common.unassessed}
              </p>
            </div>
            <div className="min-w-0 [overflow-wrap:anywhere] rounded-lg bg-[#F9F8F6] p-3.5 dark:bg-[#222630]">
              <p className="text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.today.streakLabel}</p>
              <p className="mt-1 font-mono-nums text-2xl font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
                {analytics.activeDays14d} / 14
              </p>
              <p className="mt-0.5 text-[11px] text-[#5C5952] dark:text-[#A4A9B4] font-mono-nums">
                {analytics.activeStudyMinutes14d} {t.common.minutes}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#5C5952] dark:text-[#A4A9B4]">
            {isKo
              ? '정착(Established) 판정 기준: 서로 다른 2일 이상 독립 회상 성공 + 7일 이상 지연 간격 + FSRS 안정도(Stability) ≥ 7일.'
              : preferences.uiLanguage==='de'?'Gefestigt: mindestens zwei unabhängige Abrufe an verschiedenen Tagen, mindestens sieben Tage verzögerter Abruf und FSRS-Stabilität von mindestens sieben Tagen.':'Established status requires ≥ 2 independent recalls on distinct days, ≥ 7-day delayed retrieval, and FSRS stability ≥ 7 days.'}
          </p>
        </div>

        {/* 7-Day Exact Scheduled FSRS Forecast */}
        <div className="min-w-0 rounded-xl border border-[#E5E1D9] bg-white p-6 dark:border-[#2C313E] dark:bg-[#1A1D24] lg:col-span-6">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <h2 className="flex min-w-0 items-center gap-2 font-display text-lg font-semibold text-[#1C1B19] dark:text-[#F2F0EC]">
              <Calendar className="h-4 w-4 shrink-0 text-[#27496D] dark:text-[#6B9FD4]" aria-hidden="true" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{t.today.forecastTitle}</span>
            </h2>
            <span className="font-mono-nums text-xs text-[#5C5952] dark:text-[#A4A9B4]">
              R = {Math.round(preferences.desiredRetention * 100)}%
            </span>
          </div>
          <p className="mt-1 text-xs text-[#5C5952] dark:text-[#A4A9B4]">{t.today.forecastNote}</p>

          <div className="mt-6 grid grid-cols-7 items-end gap-2 h-40">
            {plan.forecast7Days.map((day, idx) => {
              const pct = day.totalDue > 0 ? Math.max(12, Math.round((day.totalDue / maxForecast) * 100)) : 4;
              return (
                <div key={day.localDate} className="flex h-full flex-col items-center justify-end gap-1.5">
                  <span className="font-mono-nums text-xs font-medium text-[#1C1B19] dark:text-[#F2F0EC]">
                    {day.totalDue}
                  </span>
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      className={`w-full max-w-[34px] rounded-t-md transition-all ${
                        day.totalDue === 0
                          ? 'bg-[#E5E1D9] dark:bg-[#2C313E]'
                          : idx === 0
                            ? 'bg-[#C83E2B] dark:bg-[#E86F5B]'
                            : 'bg-[#27496D] dark:bg-[#6B9FD4]'
                      }`}
                      style={{ height: `${pct}%` }}
                      title={`${day.localDate}: ${day.dueVocab} vocab, ${day.dueKanji} kanji`}
                    />
                  </div>
                  <span className="text-[11px] text-[#5C5952] dark:text-[#A4A9B4]">
                    {idx === 0 ? (isKo ? '오늘' : preferences.uiLanguage==='de'?'Heute':'Today') : day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};
