import type { LexicalEntry, LearningLanguageMode, UILanguage } from "../types/content";
import type { ExerciseFamily, ExerciseItem } from "../types/study";
import { generateVocabExercise } from "./exerciseGenerator";
import { validTypedClozeExamples } from "./typedCloze";

export type LessonStyle="balanced"|"recall"|"context"|"listening";
export const LESSON_STYLES:LessonStyle[]=["balanced","recall","context","listening"];
type MixParams={
  entries:LexicalEntry[];pool:LexicalEntry[];style:LessonStyle;langMode:LearningLanguageMode;
  uiLang:UILanguage;hanjaEnabled:boolean;audioAvailable:boolean;seed:number;
};
const contextEligible=(entry:LexicalEntry)=>validTypedClozeExamples(entry,entry.instructionSense??0).length>0;
export function drillFamily(entry:LexicalEntry,style:LessonStyle,index:number,audio:boolean):ExerciseFamily {
  if(style==="context")return contextEligible(entry)?"sentence-cloze-typed":"production-typed";
  if(style==="listening")return audio?(index%2===0?"listening-mc":"listening-dictation"):"reading-typed";
  if(style==="recall")return index%2===0?"meaning-typed":"production-typed";
  if(index%4===0&&contextEligible(entry))return "sentence-cloze-typed";
  if(index%4===1&&audio)return "listening-dictation";
  if(index%4===2&&entry.constituentKanji.length)return "reading-typed";
  return index%2===0?"meaning-typed":"production-typed";
}
function card(p:MixParams,entry:LexicalEntry,family:ExerciseFamily,seed:number,practice=false):ExerciseItem {
  const item=generateVocabExercise({entry,pool:p.pool,family,langMode:p.langMode,uiLang:p.uiLang,hanjaEnabled:p.hanjaEnabled,seed});
  return practice?{...item,scheduledEligible:false,targetId:undefined}:item;
}
export function buildLessonMix(p:MixParams) {
  const entries=[...new Map(p.entries.map(e=>[e.id,e])).values()];
  // Core three phases retain enrollment and production semantics, with variety
  // introduced without replacing a due target or repeatedly grading it.
  const discovery=entries.map((e,i)=>card(p,e,"vocab-discover",p.seed+i*11));
  const meaning=entries.map((e,i)=>card(p,e,p.style==="recall"||i%3===2?"meaning-typed":"meaning-mc",p.seed+100+i*17));
  const output=entries.map((e,i)=>card(p,e,e.constituentKanji.length&&i%2===1?"reading-typed":"production-typed",p.seed+200+i*23));
  // One supplementary round (up to six) uses verified context/audio and is
  // never counted as an independent due review. Rotate the subset each launch.
  const rotated=entries.length?[...entries.slice(p.seed%entries.length),...entries.slice(0,p.seed%entries.length)]:[];
  const challengeCandidates=p.style==="context"?rotated.filter(contextEligible):rotated;
  const challenge=challengeCandidates.slice(0,6).map((e,i)=>card(p,e,drillFamily(e,p.style,i,p.audioAvailable),p.seed+400+i*37,true));
  return {items:[...discovery,...meaning,...output,...challenge],required:discovery.length+meaning.length+output.length,entryIds:entries.map(e=>e.id)};
}
export function buildPracticeMix(p:MixParams) {
  return p.entries.map((e,i)=>card(p,e,drillFamily(e,p.style,i,p.audioAvailable),p.seed+i*19,true));
}
