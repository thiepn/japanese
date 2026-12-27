// Derived exact identity and course metadata; rebuilt and verified by prepare.mjs.
// Each segment describes a contiguous run of actual canonical IDs, not inferred IDs.
import directory from "./sentence-directory.generated.json";
import type {LevelId} from "../types/curriculum";
type Identity={id:string;level:LevelId;unitId:string};
type Segment=[LevelId,string,string,number,number,number];
export const SENTENCE_DIRECTORY:Identity[]=(directory as Segment[]).flatMap(([level,unitId,prefix,width,start,end])=>
 Array.from({length:end-start+1},(_,i)=>({id:unitId+"-"+prefix+String(start+i).padStart(width,"0"),level,unitId})));
export const SENTENCE_DIRECTORY_BY_ID=Object.assign(Object.create(null),Object.fromEntries(SENTENCE_DIRECTORY.map(x=>[x.id,x]))) as Record<string,Identity>;
