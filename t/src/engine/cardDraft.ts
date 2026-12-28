import type {ExerciseItem,KanaCardDraft,EvaluationOutcome} from '../domain/types';
const outcomes:EvaluationOutcome[]=['correct','incorrect','alternative_valid','assisted','skipped','revealed','self_assessed'];
export function normalizeKanaCardDraft(input:unknown,item:ExerciseItem):KanaCardDraft|undefined{
 const d=input as KanaCardDraft|undefined;
 if(!d||d.itemId!==item.id)return undefined;
 const r=d.result,validResult=!!r&&outcomes.includes(r.outcome)&&typeof r.isPass==='boolean'&&typeof r.normalizedInput==='string'&&r.feedback&&typeof r.feedback.en==='string'&&typeof r.feedback.ko==='string';
 const hints=Number.isInteger(d.hintsShown)?Math.max(0,Math.min(item.hints.length,d.hintsShown)):0;
 const selectedTiles=Array.isArray(d.selectedTiles)?[...new Set(d.selectedTiles.filter(n=>Number.isInteger(n)&&n>=0&&n<(item.tiles?.length??0)))]:[];
 const result=validResult?{outcome:r!.outcome,isPass:r!.isPass,normalizedInput:r!.normalizedInput.slice(0,2000),confusedWithKanaId:typeof r!.confusedWithKanaId==='string'?r!.confusedWithKanaId:undefined,feedback:{en:r!.feedback.en.slice(0,2000),ko:r!.feedback.ko.slice(0,2000),de:typeof r!.feedback.de==='string'?r!.feedback.de.slice(0,2000):undefined}}:undefined;
 // A damaged feedback payload must never reset a previously revealed answer
 // into an independent success; reveal outcome is safe and conservative.
 const disclosed=d.revealed===true||Boolean(d.result&&!validResult);
 return {itemId:item.id,typedInput:typeof d.typedInput==='string'?d.typedInput.slice(0,2000):'',selectedTiles,hintsShown:hints,revealed:disclosed,awaitingRating:d.awaitingRating===true,hasAttempted:d.hasAttempted===true,result:result??(disclosed&&item.answerInterface!=='self_assessment'?{outcome:'revealed',isPass:false,normalizedInput:'',feedback:item.explanation}:undefined)};
}
