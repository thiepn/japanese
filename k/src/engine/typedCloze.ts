import type { LexicalEntry } from "../types/content";
export function validTypedClozeExamples(entry:LexicalEntry,senseIndex:number){
  return entry.examples.filter(example=>{
    if(example.senseIndex!==senseIndex||!example.clozeEligible||example.referenceOnly||example.targetSpans?.length!==1)return false;
    const span=example.targetSpans[0];
    if(!span.surface||span.surface.length>18||!/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(span.surface))return false;
    if(span.start<0||span.end>example.ja.length||span.end<=span.start||example.ja.slice(span.start,span.end)!==span.surface)return false;
    const rest=example.ja.slice(0,span.start)+"＿＿"+example.ja.slice(span.end);
    return !rest.includes(span.surface);
  });
}
