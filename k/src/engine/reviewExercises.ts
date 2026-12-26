import authored69 from './kanjiR69Words.json';
import authored76 from './kanjiR76Words.json';
import authored78 from './kanjiR78Words.json';
import type { KanjiEntry, LexicalEntry, UILanguage } from '../types/content';
import type { MemoryTarget, TargetAbility } from '../types/learner';
import type { ExerciseItem } from '../types/study';
import { buildMemoryTargetId } from './evidence';

export type ReviewWord={word:string;reading:string;en:string;ko:string;de?:string;phrase?:string};
const banks=[authored69,authored76,authored78] as Record<string,ReviewWord[]>[];
export const authoredReviewWords=(literal:string)=>banks.flatMap(bank=>bank[literal]||[]);
export const reviewAbilityLabels:Record<TargetAbility,[string,string,string]>={
 'vocab-meaning':['Word meaning','단어 뜻','Wortbedeutung'],
 'vocab-production':['Japanese production','일본어 산출','Japanisch bilden'],
 'vocab-reading':['Word reading','단어 읽기','Wortlesung'],
 'vocab-listening':['Listening','듣기','Hören'],
 'kanji-meaning':['Kanji meaning','한자 뜻','Kanji-Bedeutung'],
 'kanji-recognition':['Character recognition','한자 인식','Zeichenerkennung'],
 'kanji-recall':['Meaning recall','뜻 회상','Bedeutung abrufen'],
 'kanji-context-reading':['Reading in a word','단어 속 한자 읽기','Lesung im Wort'],
 'kanji-handwriting':['Handwriting recall','한자 손글씨 회상','Schrift aus dem Gedächtnis'],
};
export const abilityLabel=(ability:TargetAbility,lang:UILanguage)=>reviewAbilityLabels[ability]?.[lang==='ko'?1:lang==='de'?2:0]??ability;
export function contextReviewWords(kanji:KanjiEntry,pool:LexicalEntry[]):ReviewWord[]{
 const linked=new Set(kanji.exampleVocabIds);
 const curated=pool.filter(e=>linked.has(e.id)&&!e.isReferencePromoted&&e.frequencyTier!=='reference').flatMap(e=>{
  const sense=e.senses.find(s=>s.index===(e.instructionSense??0))??e.senses[0];
  if(!sense||sense.senseKind==='reference-aggregate')return [];
  const word=sense.teachingForm||e.primaryForm,reading=sense.teachingReading||e.primaryReading;
  if(!word.includes(kanji.literal)||!/^[ぁ-ゖァ-ヺー・]+$/.test(reading))return [];
  if(sense.appliesToKanji?.length&&!sense.appliesToKanji.includes(word))return [];
  if(sense.appliesToKana?.length&&!sense.appliesToKana.includes(reading))return [];
  return [{word,reading,en:sense.en.slice(0,2).join(', '),ko:sense.koGradable?sense.ko.slice(0,2).join(', '):'',de:sense.de}];
 });
 const unique=new Map<string,ReviewWord>();
 for(const w of [...authoredReviewWords(kanji.literal),...curated])if(w.word.includes(kanji.literal)&&w.reading&&w.en&&!unique.has(w.word+'|'+w.reading))unique.set(w.word+'|'+w.reading,w);
 return [...unique.values()];
}
const local=(w:ReviewWord,lang:UILanguage)=>lang==='ko'?w.ko||'EN · '+w.en:lang==='de'?w.de||'EN · '+w.en:w.en;
export function kanjiSpecialReview(target:Pick<MemoryTarget,"ability"|"senseIndex">,kanji:KanjiEntry,pool:LexicalEntry[],lang:UILanguage,seed:number,preferredReading?:string):ExerciseItem|undefined {
 const base={ entityType:'kanji' as const,entityId:kanji.id,senseIndex:target.senseIndex??0,scheduledEligible:true,targetId:buildMemoryTargetId('kanji',kanji.id,target.ability,target.senseIndex??0),testedAbility:target.ability };
 if(target.ability==='kanji-context-reading'){
  const words=contextReviewWords(kanji,pool).filter(w=>!preferredReading||w.reading.normalize("NFKC")===preferredReading.normalize("NFKC"));
  if(!words.length)return;
  const w=words[Math.abs(seed)%words.length];
  return {...base,id:'ex-context-'+kanji.id+'-'+seed,family:'kanji-context-reading',evidenceClass:'active-recall',evaluationMode:'japanese-reading',promptMain:w.word,promptSub:local(w,lang),promptAudioText:w.word,promptAudioReading:w.reading,expectedAnswers:[w.reading],acceptedReadingAnswers:[w.reading],hints:[],explanationEn:w.word+' · '+w.reading+' · '+w.en,explanationKo:w.word+' · '+w.reading+' · '+(w.ko||w.en)};
 }
 if(target.ability==='kanji-handwriting'){
  const clue=lang==='ko'&&kanji.meaningsKo.length?kanji.meaningsKo.slice(0,2).join(', '):kanji.meaningsEn.slice(0,2).join(', ');
  if(!clue)return;
  const readings=[...kanji.onYomi.slice(0,2),...kanji.kunYomi.slice(0,2)].join('・');
  return {...base,id:'ex-handwriting-'+kanji.id+'-'+seed,family:'kanji-handwriting',evidenceClass:'handwriting',evaluationMode:'self-assessment',promptMain:clue,promptSub:readings||undefined,expectedAnswers:[kanji.literal],hints:[],explanationEn:kanji.literal+' · '+kanji.strokes+' strokes · '+kanji.meaningsEn.join(', '),explanationKo:kanji.literal+' · '+kanji.strokes+'획 · '+(kanji.meaningsKo.join(', ')||clue)};
 }
}
