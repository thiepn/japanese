import type {MistakeEntry,MistakeCategory} from "../types/curriculum";
export function trackedMistakeCategory(m:MistakeEntry):MistakeCategory {
  return m.category&&m.category!=="unknown"?m.category:m.academy==="conjugation"?"conjugation":"unknown";
}
export function matchesClinicScope(m:MistakeEntry,scope:{academy:string|null;level:string|null;category:string|null}){
  return (!scope.academy||m.academy===scope.academy)&&(!scope.level||m.level===scope.level)&&(!scope.category||trackedMistakeCategory(m)===scope.category);
}
