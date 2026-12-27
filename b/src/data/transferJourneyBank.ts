import rawTransfer from './transferR107.json';
import rawJourney from './journeysR108.json';
import index from '../../../path-index.generated.json';
import type {LevelId,PracticeActivityRecord,UiLanguage} from '../types/curriculum';
export type Local=Record<UiLanguage,string>;
export type Production={prompt:Local;model:string;criteria:Local};
export type Transfer=Production&{id:string;level:LevelId;title:Local;targetId:string};
type Objective={text:string;question:Local;options:Local[]};
export type Journey={id:string;level:LevelId;title:Local;context:Local;reading:Objective;listening:Objective;vocabulary:{text:string;options:Local[];explanation:Local};writing:Production;speaking:Production};
export const transferBank=rawTransfer as Transfer[],journeyBank=rawJourney as Journey[];
export const transferTargetById=new Map(index.grammar.map(g=>[g.id,g]));
export const journeySteps=['reading','listening','vocabulary','writing','speaking'] as const;
export type JourneyStep=typeof journeySteps[number];
export const journeyFormat=(step:JourneyStep)=>('journey_'+step) as PracticeActivityRecord['format'];
export type JourneyOutcome={step:JourneyStep;outcome:'correct'|'incorrect'|'self_assessed';assisted:boolean};
export function journeyRecords(id:string,seed:string,level:LevelId,results:JourneyOutcome[],completedAt:string):PracticeActivityRecord[]{
 if(results.length!==journeySteps.length||!journeySteps.every((s,i)=>results[i]?.step===s))return [];
 return results.map(r=>({id:seed+':'+id+':'+r.step,itemId:id+':'+r.step,level,format:journeyFormat(r.step),completedAt,totalItems:1,outcomes:{[r.outcome]:1},assistedCount:Number(r.assisted)}));
}
export function journeyCompletion(history:PracticeActivityRecord[],id:string){
 const runs=new Map<string,Set<string>>(),dates=new Map<string,string>();
 for(const r of history){
  const step=journeySteps.find(s=>r.itemId===id+':'+s&&r.format===journeyFormat(s));
  if(!step||r.totalItems!==1||!Number.isFinite(Date.parse(r.completedAt))||!r.id.endsWith(':'+id+':'+step))continue;
  if(['reading','listening','vocabulary'].includes(step)?(r.outcomes.correct??0)+(r.outcomes.incorrect??0)!==1:r.outcomes.self_assessed!==1)continue;
  const run=r.id.slice(0,-(':'+id+':'+step).length),set=runs.get(run)??new Set<string>();set.add(step);runs.set(run,set);
  if((dates.get(run)??'')<r.completedAt)dates.set(run,r.completedAt);
 }
 return [...runs].filter(([,s])=>s.size===5).map(([key])=>dates.get(key)!).sort().at(-1);
}
export function recentTransferTarget(history:PracticeActivityRecord[],now=new Date()){
 const recent=new Map<string,string>();
 for(const r of history){
  if(!['grammar_target_guided','grammar_target_application','grammar_cloze','grammar_contrast','grammar_error_correction','sentence_transformation'].includes(r.format)||!(r.outcomes.correct||r.outcomes.self_assessed))continue;
  const age=now.getTime()-Date.parse(r.completedAt);if(!Number.isFinite(age)||age<0||age>7*86400000)continue;
  for(const id of r.targetIds??[])if((recent.get(id)??'')<r.completedAt)recent.set(id,r.completedAt);
 }
 return recent;
}
