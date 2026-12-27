/** Advisory time allocation. No scheduler writes, timers or synthetic completion. */
export const sessionLengths=[5,10,15,20,25,30,45,60] as const;
export type SessionLength=0|typeof sessionLengths[number];
export type SessionCandidate={key:string;kind:"resume"|"review"|"repair"|"learn"|"practice";href?:string;estimatedMinutes:number};
export type SessionBlock=SessionCandidate&{minutes:number};
export function normalizeSessionLength(value:unknown):SessionLength{
 return sessionLengths.includes(value as typeof sessionLengths[number])?value as SessionLength:0;
}
export function availableMinutes(preference:SessionLength,goal:number,recorded:number){
 return preference||Math.max(5,Math.min(120,Math.ceil(goal-recorded)));
}
export function allocateSession(minutes:number,candidates:SessionCandidate[]):SessionBlock[]{
 let remaining=Math.max(0,Math.floor(minutes));
 const blocks:SessionBlock[]=[],seen=new Set<string>();
 for(const item of candidates){
  if(remaining<1||blocks.length>=6)break;
  const identity=item.href||item.key;
  if(seen.has(identity))continue;
  // Give recovery and learning enough time to begin; short review/resume windows
  // are permissible because the native flows can be paused.
  if(remaining<3&&blocks.length&&item.kind!=="review"&&item.kind!=="resume")continue;
  const amount=Math.min(remaining,Math.max(1,Math.ceil(item.estimatedMinutes)));
  blocks.push({...item,minutes:amount});
  remaining-=amount;seen.add(identity);
 }
 return blocks;
}
