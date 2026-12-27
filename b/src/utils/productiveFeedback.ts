import {rewriteReadings} from '../data/productionR125';
export const normalizeProduction=(s:string)=>s.normalize('NFKC').replace(/\s/g,'').replace(/[。！？!?]$/u,'').replace(/、/g,'');
export function acceptedRewriteForms(id:string,model:string,alternatives:readonly string[]=[]):string[]{
 let forms=[model];
 for(const [written,reading] of rewriteReadings[id]??[]) forms=[...forms,...forms.filter(f=>f.includes(written)).map(f=>f.replace(written,reading))];
 return [...new Set([...forms,...alternatives].map(normalizeProduction))];
}
export function matchesProduction(id:string,answer:string,model:string,alternatives:readonly string[]=[]){
 return acceptedRewriteForms(id,model,alternatives).includes(normalizeProduction(answer));
}
// Exact shared prefix/suffix only: highlight the region that differs, not an inferred error.
export function comparisonParts(answer:string,model:string){
 const a=[...answer],b=[...model];let start=0,end=0;
 while(start<Math.min(a.length,b.length)&&a[start]===b[start])start++;
 while(end<Math.min(a.length,b.length)-start&&a[a.length-1-end]===b[b.length-1-end])end++;
 const split=(chars:string[])=>[chars.slice(0,start).join(''),chars.slice(start,chars.length-end).join(''),chars.slice(chars.length-end).join('')] as const;
 return {answer:split(a),model:split(b)};
}
export type WritingReflection={original:string;revision:string;checked:number[]};
export function normalizeWritingReflection(value:unknown):WritingReflection|undefined{
 if(!value||typeof value!=='object')return undefined;
 const v=value as WritingReflection;
 if(typeof v.original!=='string'||typeof v.revision!=='string'||!v.original.trim()||!v.revision.trim()||!Array.isArray(v.checked))return undefined;
 return {original:v.original.slice(0,1500),revision:v.revision.slice(0,1500),checked:[...new Set(v.checked.filter(n=>Number.isInteger(n)&&n>=0&&n<12))]};
}
