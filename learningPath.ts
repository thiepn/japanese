import type { StudyGoals,StudyPathway } from "./studyInsights";
import { adaptiveRecovery } from './adaptiveRecovery';
import {practiceRecommendations} from './practicePlan';
import {contextEvidence,kanjiEvidence} from './contextualPracticeEvidence';
import { normalizeListeningProgress } from './b/src/utils/listeningProgress';
import index from "./path-index.generated.json";
import { ALL_LEVELS, PROFICIENCY_BANDS, type PersistedAppState, type LevelId } from "./b/src/types/curriculum";
import type { FullLearnerSnapshot } from "./k/src/storage/db";
import type { createInMemoryFoundationsRepository } from "./t/src/convergence/repository";
import { isGrammarTargetPracticed, nextGrammarTarget } from "./b/src/utils/grammarTargetProgress";
import { SENTENCES_BY_ID } from "./b/src/data/sentences";
import { getLessonsForPath } from "./t/src/data/curriculum";
import { dateKey } from "./daily";

type Foundations = ReturnType<ReturnType<typeof createInMemoryFoundationsRepository>["getSnapshot"]>;
export type PathKind = "kana"|"vocabulary"|"kanji"|"grammar"|"sentences"|"reading"|"listening";
export type PathLane = {kind:PathKind; level?:string; today:number; last:string; done?:number; total?:number; next?:string; href:string; available:boolean; recommend:boolean};
const K="/?module=kotoba&section=", B="/?module=bunshou&section=", T="/?module=foundations&section=";
const grammar=index.grammar.map(g=>({...g,expectation:g.expectation as "P"|"R"}));
const grammarById=Object.fromEntries(grammar.map(g=>[g.id,g]));
const goals=["kana","vocabulary","kanji","grammar","sentences","reading","listening"] as const;
const date=(value?:string)=>{if(!value)return ""; if(/^\d{4}-\d{2}-\d{2}$/.test(value))return value;const parsed=new Date(value);return Number.isFinite(parsed.getTime())?dateKey(parsed):""};
const matches=(a:string[],b:string[])=>{const members=new Set(b);return a.length===members.size&&a.every(x=>members.has(x));};
export const pathwayWeights:Record<StudyPathway,Partial<Record<PathKind,number>>>={
  balanced:{},
  conversation:{sentences:5,listening:5,vocabulary:3,grammar:2},
  reading:{reading:6,kanji:5,vocabulary:3,grammar:2},
  exam:{grammar:5,reading:4,vocabulary:4,kanji:3,listening:3},
  travel:{listening:5,sentences:5,vocabulary:4,kana:2},
};
export type PathReason="priority"|"goal"|"foundation"|"recovery"|"coverage";
export function learningPath(t:Foundations,k:FullLearnerSnapshot,b:PersistedAppState,audio:boolean,now=new Date(),preferences:StudyGoals={days:5,areas:5}) {
  const day=dateKey(now);
  const activity=Object.fromEntries(goals.map(g=>[g,new Map<string,string>()])) as Record<PathKind,Map<string,string>>;
  const add=(kind:PathKind,id:string,when?:string)=>{
    const stamp=date(when);if(!stamp||stamp>day)return;
    const map=activity[kind];if(!map.has(id)||(map.get(id) || "")<stamp)map.set(id,stamp);
  };
  // Each count is a count of recorded activities / items on that day, not mastery.
  for(const x of t.sessions) if(x.independentCorrect+x.assistedCorrect+x.incorrect>0 && (!x.reviewedTargetIds.length || x.introducedKanaIds.length>0))add("kana",x.sessionId,x.localDate);
  for(const x of t.reviewEvents) if(!x.undone)add("kana",x.eventId,x.localDate);
  for(const x of k.exerciseAttempts) {
    if(!["correct","assisted","incorrect"].includes(x.outcome)||x.evidenceKind==="exposure")continue;
    add(x.testedAbility==="vocab-listening"?"listening":x.entityType==="kanji"?"kanji":"vocabulary",x.id,x.localDate);
  }
  for(const e of contextEvidence(k.gameResults,now).values())add('vocabulary',e.id,e.last);
  for(const e of kanjiEvidence(k.gameResults,now).values())add('kanji',e.id,e.last);
  for(const x of k.lessonProgress) if(x.status==="completed")add("vocabulary",x.lessonId,x.completedAt);
  for(const [id,x] of Object.entries(b.records))if(x.totalReviews>0)add("sentences",id,x.lastReviewedDate);
  for(const [id,x] of Object.entries(b.grammarRecords||{}))if(x.totalReviews>0)add("grammar",id,x.lastReviewedDate);
  for(const [id,x] of Object.entries(b.readingAssessments||{}))if(x.attempts>0)add("reading",id,x.completedDate);
  for(const x of b.practiceHistory||[]) {
    if(!x.totalItems || !Object.entries(x.outcomes||{}).some(([key,value])=>key!=="skipped" && Number(value)>0))continue;
    const group=(["dictation","listening_comprehension","listening_first","passage_listening","listen_response","journey_listening","checkpoint_listening","listening_depth"].includes(x.format)?"listening":
      ["grammar_target_guided","grammar_target_application","grammar_cloze","grammar_contrast","grammar_error_correction","grammar_transfer","checkpoint_grammar"].includes(x.format)?"grammar":
      ["reading_production","reading_evidence","journey_reading","checkpoint_reading"].includes(x.format)?"reading":x.format==="checkpoint_kanji"?"kanji":x.format==="journey_vocabulary"||x.format==="checkpoint_vocabulary"?"vocabulary":"sentences") as PathKind;
    add(group,x.format==="passage_listening"&&x.itemId?x.itemId:x.id,x.completedAt);
  }
  const focus=b.settings.academyFocus||{sentenceCourse:b.settings.selectedLevel,grammarCourse:b.settings.selectedLevel,readingCourse:b.settings.selectedLevel};
  const wordLevel=k.preferences.selectedLevel, kanjiLevel=k.preferences.selectedKanjiBand;
  const v=index.vocabulary.filter(x=>x.level===wordLevel);
  const lp=new Map(k.lessonProgress.map(x=>[x.lessonId,x]));
  const doneLesson=(l:typeof v[number])=>{const p=lp.get(l.id);return p?.status==="completed"&&(!l.entryIds||matches(l.entryIds,p.introducedIds||[]));};
  const vDone=v.filter(doneLesson).length;
  const kanji=index.kanji.filter(x=>x.level===kanjiLevel);
  const kanjiIds=new Set(kanji.map(x=>x.id));
  const kanjiDone=new Set(k.memoryTargets.filter(x=>x.entityType==="kanji"&&!x.archivedReason&&x.directSuccessCount>0&&kanjiIds.has(x.entityId)).map(x=>x.entityId)).size;
  const gs=grammar.filter(x=>x.level===focus.grammarCourse);
  const expectation=(id:string)=>grammarById[id]?.expectation||"P";
  const gDone=gs.filter(g=>isGrammarTargetPracticed(g,g.expectation,b.grammarTargetProgress)).length;
  const gNext=nextGrammarTarget(gs,grammarById,expectation,b.grammarTargetProgress);
  const rs=index.reading.filter(x=>x.level===focus.readingCourse);
  // Older shorter quizzes remain in history; count only the latest result with current question count.
  const currentPass=(x:typeof rs[number])=>{
    const p=b.readingAssessments?.[x.id];return Boolean(p&&p.totalQuestions===x.questionCount&&p.score/x.questionCount>=.6);
  };
  const rDone=rs.filter(currentPass).length;
  const rNext=rs.find(x=>!currentPass(x)&&(b.readingAssessments?.[x.id]?.attempts??0)>0)||rs.find(x=>!currentPass(x));
  const ss=Object.values(SENTENCES_BY_ID).filter(x=>x.level===focus.sentenceCourse);
  const sDone=ss.filter(x=>(b.records[x.id]?.totalReviews||0)>0).length;
  const ls=index.listening.filter(x=>x.level===focus.readingCourse);
  const listening=normalizeListeningProgress(b.listeningProgress,b.practiceHistory);
  const heard=new Set(Object.entries(listening).filter(([,x])=>x.independentCorrect).map(([id])=>id));
  for(const [id,x] of Object.entries(listening))add("listening",id,x.lastCompletedAt);
  const lDone=ls.filter(x=>heard.has(x.id)).length;
  const lNext=ls.find(x=>!heard.has(x.id));
  const make=(kind:PathKind,rest:Omit<PathLane,"kind"|"today"|"last">):PathLane=>{
    const dates=[...activity[kind].values()];return {kind,today:dates.filter(x=>x===day).length,last:dates.sort().at(-1)||"",...rest};
  };
  const kanaLessons=getLessonsForPath(t.settings.preferredPath);
  const kanaDone=kanaLessons.filter(x=>t.lessons[x.id]?.status==="completed").length;
  const lanes=[
    make("kana",{href:T+"lesson#academy",done:kanaDone,total:kanaLessons.length,available:true,recommend:focus.sentenceCourse.startsWith("A1")&&kanaDone<kanaLessons.length}),
    make("vocabulary",{level:wordLevel,done:vDone,total:v.length,next:v.find(x=>!doneLesson(x))?.id,href:K+"today&path=1",available:true,recommend:vDone<v.length}),
    make("kanji",{level:kanjiLevel,done:kanjiDone,total:kanji.length,href:K+"kanji",available:true,recommend:kanjiDone<kanji.length}),
    make("grammar",{level:focus.grammarCourse,done:gDone,total:gs.length,next:gNext?gNext.level+" · "+gNext.id+" · "+gNext.form:undefined,href:B+"grammar"+(gNext?"&entity="+encodeURIComponent(gNext.id):""),available:true,recommend:gDone<gs.length}),
    make("sentences",{level:focus.sentenceCourse,done:sDone,total:ss.length,href:B+"courses",available:true,recommend:sDone<ss.length}),
    make("reading",{level:focus.readingCourse,done:rDone,total:rs.length,next:rNext?.title,href:B+"reading"+(rNext?"&entity="+encodeURIComponent(rNext.id):""),available:true,recommend:rDone<rs.length}),
    make("listening",{level:focus.readingCourse,done:lDone,total:ls.length,next:lNext?.id,href:B+"reading&lab=1"+(lNext?"&listen="+encodeURIComponent(lNext.id):""),available:audio,recommend:lDone<ls.length}),
  ];
  const eligible=lanes.filter(x=>x.available&&x.recommend);
  // When there is no review or resume, prefer a field that hasn't been touched today;
  // ties use longest time since recorded practice, then rotate in a stable pedagogical order.
  const recovery=adaptiveRecovery(t,k,b,audio,now);
  const practice=practiceRecommendations(t,k,b,audio,now,preferences);
  // Maintain coverage across untouched skills; among similarly neglected lanes
  // prefer areas with observed recent errors, without redefining mastery.
  const pressure=(kind:PathKind)=>Math.min(8,Math.max(0,...recovery.recommendations.filter(g=>g.kind===kind&&g.ready).map(g=>g.priority)));
  const age=(lane:PathLane)=>lane.last?Math.max(0,Math.floor((now.getTime()-Date.parse(lane.last+'T00:00:00'))/86400000)):365;
  const pathway=preferences.pathway??"balanced";
  const weights=pathwayWeights[pathway]??{};
  const foundationPriority=(lane:PathLane)=>lane.kind==="kana"&&focus.sentenceCourse.startsWith("A1")&&kanaDone<kanaLessons.length;
  // Never-practiced and neglected lanes gain weight over time, while the chosen
  // goal and priority influence the order without excluding other subjects.
  const score=(lane:PathLane)=>Math.min(30,age(lane))*1.2+(weights[lane.kind]||0)+(preferences.priority===lane.kind?9:0)+(foundationPriority(lane)?7:0)+pressure(lane.kind)*.6;
  const reason=(lane:PathLane):PathReason=>preferences.priority===lane.kind?"priority":foundationPriority(lane)?"foundation":pressure(lane.kind)>0?"recovery":weights[lane.kind]?"goal":"coverage";
  const recommendations=eligible.filter(x=>!x.today).sort((a,b)=>score(b)-score(a)||a.last.localeCompare(b.last)||goals.indexOf(a.kind)-goals.indexOf(b.kind)).map(lane=>({lane,reason:reason(lane)}));
  const next=recommendations[0]?.lane;
  const aligned=focus.sentenceCourse===focus.grammarCourse&&focus.sentenceCourse===focus.readingCourse&&focus.sentenceCourse.slice(0,2)===wordLevel&&wordLevel===kanjiLevel;
  // Browse all courses without changing the learner's independent focus settings.
  const knownCharacters=new Set(k.memoryTargets.filter(x=>x.entityType==="kanji"&&!x.archivedReason&&x.directSuccessCount>0).map(x=>x.entityId));
  const catalogBands=PROFICIENCY_BANDS.map(level=>{
    const words=index.vocabulary.filter(x=>x.level===level);
    const characters=index.kanji.filter(x=>x.level===level);
    const nextWord=words.find(x=>!doneLesson(x));
    return {level,vocabulary:{done:words.filter(doneLesson).length,total:words.length,
      href:K+"vocabulary&level="+level,nextHref:nextWord?K+"vocabulary&level="+level+"&lesson="+encodeURIComponent(nextWord.id):undefined},
      kanji:{done:characters.filter(x=>knownCharacters.has(x.id)).length,total:characters.length,href:K+"kanji&level="+level}};
  });
  const sentenceGroups=new Map<string,{done:number;total:number}>();
  for(const x of Object.values(SENTENCES_BY_ID)){
    const group=sentenceGroups.get(x.unitId)||{done:0,total:0};
    group.total++;if((b.records[x.id]?.totalReviews||0)>0)group.done++;
    sentenceGroups.set(x.unitId,group);
  }
  const catalogCourses=ALL_LEVELS.map(level=>{
    const grammarItems=grammar.filter(x=>x.level===level), readingItems=index.reading.filter(x=>x.level===level);
    const sentenceItems=Object.values(SENTENCES_BY_ID).filter(x=>x.level===level);
    const listeningItems=index.listening.filter(x=>x.level===level);
    const remainingGrammar=grammarItems.find(x=>!isGrammarTargetPracticed(x,x.expectation,b.grammarTargetProgress));
    const remainingReading=readingItems.find(x=>!currentPass(x));
    const remainingListening=listeningItems.find(x=>!heard.has(x.id));
    return {level,
      grammar:{done:grammarItems.filter(x=>isGrammarTargetPracticed(x,x.expectation,b.grammarTargetProgress)).length,total:grammarItems.length,href:B+"grammar&level="+level,nextHref:remainingGrammar?B+"grammar&entity="+encodeURIComponent(remainingGrammar.id):undefined},
      sentences:{done:sentenceItems.filter(x=>(b.records[x.id]?.totalReviews||0)>0).length,total:sentenceItems.length,href:B+"courses&level="+level},
      reading:{done:readingItems.filter(currentPass).length,total:readingItems.length,href:B+"reading&level="+level,nextHref:remainingReading?B+"reading&entity="+encodeURIComponent(remainingReading.id):undefined},
      listening:{done:listeningItems.filter(x=>heard.has(x.id)).length,total:listeningItems.length,href:B+"reading&lab=1&level="+level,nextHref:remainingListening?B+"reading&lab=1&listen="+encodeURIComponent(remainingListening.id):undefined}
    };
  });
  const catalog={bands:catalogBands,courses:catalogCourses,units:Object.fromEntries(sentenceGroups)};
  return {lanes,next,recommendations,recovery,practice,aligned,catalog,focus:focus.sentenceCourse,academyFocus:focus,eligible:eligible.length,practiced:eligible.filter(x=>x.today>0).length};
}
