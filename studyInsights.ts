import type { LearnerStateSnapshot } from "./t/src/services/storage";
import type { FullLearnerSnapshot } from "./k/src/storage/db";
import type { PersistedAppState, PracticeActivityRecord } from "./b/src/types/curriculum";
import type { PathKind } from "./learningPath";
import { dateKey } from "./daily";
import {normalizeSessionLength,type SessionLength} from "./sessionPlan";
import {contextById,kanjiById} from './contextualPracticeEvidence';

export const insightAreas:PathKind[]=["kana","vocabulary","kanji","grammar","sentences","reading","listening"];
export const goalsKey="study-goals-r83";
export const pathways=["balanced","conversation","reading","exam","travel"] as const;
export type StudyPathway=typeof pathways[number];
export type StudyGoals={days:number;areas:number;pathway?:StudyPathway;priority?:PathKind|"none";sessionMinutes?:SessionLength};
export function normalizeStudyGoals(raw:unknown):StudyGoals {
  const r=raw&&typeof raw==="object"?raw as Partial<StudyGoals>:{};
  const bound=(n:unknown,f:number)=>typeof n==="number"&&Number.isInteger(n)&&n>=1&&n<=7?n:f;
  return {days:bound(r.days,5),areas:bound(r.areas,5),
    pathway:pathways.includes(r.pathway as StudyPathway)?r.pathway:"balanced",
    priority:insightAreas.includes(r.priority as PathKind)?r.priority:"none",sessionMinutes:normalizeSessionLength(r.sessionMinutes)};
}
type Outcome={independent:number;otherCorrect:number;assisted:number;incorrect:number;other:number};
export type InsightDay={
  date:string;active:boolean;recordedMs:number;reviews:[number,number,number];
  kanaSessions:number;wordResponses:number;bunshoActivities:number;
  areas:PathKind[];kana:Outcome;word:Outcome;course:{correct:number;incorrect:number;other:number;assisted:number;records:number};
};
const count=(x:unknown)=>typeof x==="number"&&Number.isFinite(x)&&x>0?Math.floor(x):0;
const outcome=():Outcome=>({independent:0,otherCorrect:0,assisted:0,incorrect:0,other:0});
const newDay=(date:string):InsightDay=>({date,active:false,recordedMs:0,reviews:[0,0,0],kanaSessions:0,wordResponses:0,bunshoActivities:0,areas:[],kana:outcome(),word:outcome(),course:{correct:0,incorrect:0,other:0,assisted:0,records:0}});
const date=(stamp?:string)=>{
  if(!stamp)return "";
  if(/^\d{4}-\d{2}-\d{2}$/.test(stamp)){
    const parsed=new Date(stamp+"T12:00:00");return Number.isFinite(parsed.getTime())&&dateKey(parsed)===stamp?stamp:"";
  }
  const parsed=new Date(stamp);return Number.isFinite(parsed.getTime())?dateKey(parsed):"";
};
function offset(now:Date,delta:number){const d=new Date(now);d.setHours(12,0,0,0);d.setDate(d.getDate()+delta);return dateKey(d);}
function practiceArea(r:PracticeActivityRecord):PathKind{
  if(["dictation","listening_comprehension","listening_first","passage_listening","listen_response","journey_listening","checkpoint_listening","listening_depth"].includes(r.format))return "listening";
  if(["grammar_target_guided","grammar_target_application","grammar_cloze","grammar_contrast","grammar_error_correction","sentence_transformation","grammar_transfer","checkpoint_grammar"].includes(r.format))return "grammar";
  if(r.format==="checkpoint_kanji")return "kanji";
  if(r.format==="journey_vocabulary"||r.format==="checkpoint_vocabulary")return "vocabulary";
  if(["reading_production","reading_evidence","journey_reading","checkpoint_reading"].includes(r.format))return "reading";
  return "sentences";
}
export function studyInsights(t:LearnerStateSnapshot,k:FullLearnerSnapshot,b:PersistedAppState,now=new Date()){
  const today=dateKey(now),days=Array.from({length:30},(_,i)=>newDay(offset(now,i-29)));
  const lookup=new Map(days.map(d=>[d.date,d]));
  // Keep all recorded active dates for the streak, but only materialize 30 display rows.
  const activeDates=new Set<string>();
  const mark=(stamp:string|undefined,area?:PathKind)=>{
    const key=date(stamp);if(!key||key>today)return;
    activeDates.add(key);
    const day=lookup.get(key);
    if(day){day.active=true;if(area&&!day.areas.includes(area))day.areas.push(area);}
    return day;
  };
  const unique=<T,>(rows:T[],id:(row:T)=>string)=>[...new Map(rows.map(row=>[id(row),row])).values()];
  for(const s of unique(t.sessions,x=>x.sessionId)){
    if(!count(s.totalItems)&&!count(s.activeMs))continue;
    const d=mark(s.localDate||s.completedAt,"kana");if(!d)continue;
    d.kanaSessions++;d.recordedMs+=count(s.activeMs);
    d.kana.independent+=count(s.independentCorrect);d.kana.assisted+=count(s.assistedCorrect);
    d.kana.incorrect+=count(s.incorrect);d.kana.other+=count(s.skipped);
  }
  for(const r of unique(t.reviewEvents,x=>x.eventId)){
    if(r.undone)continue;const d=mark(r.localDate||r.reviewedAt,"kana");if(d)d.reviews[0]++;
  }
  for(const a of t.attempts)if(a.outcome!=="skipped")mark(a.localDate||a.timestamp,"kana");
  for(const g of t.games)if(count(g.total))mark(g.localDate||g.playedAt,"kana");
  for(const r of Object.values(t.lessons))if(r.status==="completed")mark(r.completedAt,"kana");
  const reviewByAttempt=new Map(k.reviewEvents.map(r=>["att-"+r.eventId,r]));
  for(const r of unique(k.reviewEvents,x=>x.eventId)){
    if(r.undoneByEventId||r.isUndoOfEventId)continue;
    const area=r.testedAbility==="vocab-listening"?"listening":r.testedAbility.startsWith("kanji-")?"kanji":"vocabulary";
    const d=mark(r.localDate||r.timestamp,area);if(d)d.reviews[1]++;
  }
  for(const a of unique(k.exerciseAttempts,x=>x.id)){
    const review=reviewByAttempt.get(a.id),undone=Boolean(review?.undoneByEventId||review?.isUndoOfEventId);
    const key=date(a.localDate||a.timestamp);
    // Recorded time was spent even if a grade was later undone. Exposure is study time too.
    const time=lookup.get(key);if(time)time.recordedMs+=count(a.durationMs);
    if(undone||a.outcome==="skipped")continue;
    const area=a.testedAbility==="vocab-listening"?"listening":a.entityType==="kanji"?"kanji":"vocabulary";
    const d=mark(a.localDate||a.timestamp,area);if(!d||a.evidenceKind==="exposure")continue;
    d.wordResponses++;
    if(a.outcome==="incorrect"||a.outcome==="revealed")d.word.incorrect++;
    else if(a.outcome==="assisted"||(a.outcome==="correct"&&Boolean(a.hintUsed||Object.values(a.assistanceFlags??{}).some(Boolean)||review?.hintDisclosedAnswer||review?.recentRelatedExposure)))d.word.assisted++;
    else if(a.outcome==="correct"){
      if((review?review.countsAsIndependent===true&&review.evaluationMethod!=="self-assessed":a.independentPractice===true))d.word.independent++;
      else d.word.otherCorrect++;
    }else d.word.other++;
  }
  for(const r of k.lessonProgress)if(r.status==="completed")mark(r.completedAt,"vocabulary");
  for(const g of unique(k.gameResults,x=>x.id)){
    if(!count(g.totalCount))continue;
    const bank=g.gameId==='context-puzzle'?contextById:g.gameId==='active-kanji'?kanjiById:undefined;
    const items=bank&&Array.isArray(g.contextItemResults)?unique(g.contextItemResults.filter(x=>x&&bank.has(x.itemId)&&typeof x.correct==='boolean'),x=>x.itemId):[];
    const d=mark(g.localDate||g.timestamp,items.length?(g.gameId==='active-kanji'?'kanji':'vocabulary'):undefined);
    if(d&&items.length){d.wordResponses+=items.length;d.word.otherCorrect+=items.filter(x=>x.correct).length;d.word.incorrect+=items.filter(x=>!x.correct).length;}
  } // Other games lack reliable area/item evidence.
  for(const [key,log] of Object.entries(b.dailyLogs)){
    const reviews=count(log.reviewsCompletedCount),practice=count(log.practiceCount),introduced=count(log.newStudiedCount);
    if(!reviews&&!practice&&!introduced)continue;
    const d=mark(key);if(d){d.reviews[2]+=reviews;d.bunshoActivities+=practice;}
  }
  // Detailed course records have finite retention; do not infer missing days from them.
  for(const x of unique(b.practiceHistory??[],x=>x.id)){
    const total=count(x.totalItems),correct=count(x.outcomes?.correct),incorrect=count(x.outcomes?.incorrect)+count(x.outcomes?.partial);
    const self=count(x.outcomes?.self_assessed)+count(x.outcomes?.unrecognized);
    if(!total||!correct&&!incorrect&&!self)continue;
    const d=mark(x.completedAt,practiceArea(x));if(!d)continue;
    d.course.records++;d.course.correct+=correct;d.course.incorrect+=incorrect;d.course.other+=self;
    d.course.assisted+=Math.min(total,count(x.assistedCount));
  }
  for(const x of Object.values(b.records))if(count(x.totalReviews))mark(x.lastReviewedDate,"sentences");
  for(const x of Object.values(b.grammarRecords??{}))if(count(x.totalReviews))mark(x.lastReviewedDate,"grammar");
  for(const x of Object.values(b.readingAssessments??{}))if(count(x.attempts))mark(x.completedDate,"reading");
  for(const x of b.readingFluencyLogs??[])if(count(x.charCount))mark(x.completedAt,"reading");
  for(const x of Object.values(b.listeningProgress??{}))if(count(x.attempts))mark(x.lastCompletedAt,"listening");
  for(const x of b.dialogueHistory??[])if(x.turnRole!=="partner"&&x.outcome!=="skipped")mark(x.timestamp,"sentences");
  let streak=0;
  const start=activeDates.has(today)?0:-1;
  while(streak<activeDates.size&&activeDates.has(offset(now,start-streak)))streak++;
  return {days,streak,areaCoverage:insightAreas.map(kind=>({kind,days:days.slice(-7).filter(d=>d.areas.includes(kind)).length})),
    detailedCourseRecords:b.practiceHistory?.length??0};
}
