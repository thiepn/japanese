import React from 'react';
import type {ExerciseItem} from '../types/study';
import type {UILanguage,LexicalEntry,KanjiEntry} from '../types/content';
import {abilityLabel,contextReviewWords} from '../engine/reviewExercises';
import {contentService} from '../services/contentLoader';
import {AudioButton} from './AudioButton';

export function ReviewAnswerDetails({item,answer,lang,entry,kanji}:{item:ExerciseItem;answer:string;lang:UILanguage;entry?:LexicalEntry;kanji?:KanjiEntry}){
 const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const correctOption=item.options?.find(x=>x.id===item.correctOptionId);
 const expected=correctOption?[correctOption.label]:[...new Set(item.expectedAnswers.filter(Boolean))];
 const sense=entry?.senses.find(s=>s.index===(item.senseIndex??0));
 const form=sense?.teachingForm||entry?.primaryForm,reading=sense?.teachingReading||entry?.primaryReading;
 const context=kanji?contextReviewWords(kanji,contentService.getAllLoadedVocab()).slice(0,2):[];
 return <section className="r84-feedback-details" aria-label={l("Answer comparison","정답 비교","Antwortvergleich")}>
  <h3>{abilityLabel(item.testedAbility,lang)}</h3>
  <div className="r84-feedback-forms"><div><small>{l("Your response","내 응답","Deine Antwort")}</small><strong>{answer||l(item.evaluationMode==='self-assessment'?"Self-assessment":"No typed answer",item.evaluationMode==='self-assessment'?"자가 평가":"입력 응답 없음",item.evaluationMode==='self-assessment'?"Selbstbewertung":"Keine eingegebene Antwort")}</strong></div><div><small>{l("Expected answer","기대 정답","Erwartete Antwort")}</small><strong>{expected.slice(0,4).join(' · ')}</strong>{expected.length>4&&<details><summary>{l("More accepted forms","추가 허용 답안","Weitere akzeptierte Formen")}</summary><p>{expected.slice(4).join(' · ')}</p></details>}</div></div>
  {entry&&form&&reading&&<div className="r84-context-word"><div><strong lang="ja" className="font-jp">{form}</strong> <span lang="ja">{reading}</span>{sense&&<p>{lang==='ko'&&sense.koGradable?sense.ko.slice(0,2).join(', '):lang==='de'&&sense.de?sense.de:sense.en.slice(0,2).join(', ')}</p>}</div><AudioButton text={form} reading={reading} compact/></div>}
  {kanji&&<div className="r84-feedback-context"><div className="r84-context-word"><div><strong lang="ja" className="font-jp">{kanji.literal}</strong> <span>{kanji.strokes} {l("strokes","획","Striche")}</span><p>{kanji.onYomi.length>0?l("On","음독","On")+": "+kanji.onYomi.slice(0,3).join('・'):""} {kanji.kunYomi.length>0?l("Kun","훈독","Kun")+": "+kanji.kunYomi.slice(0,3).join('・'):""}</p></div></div>
   {context.map(w=><div className="r84-context-word" key={w.word+'|'+w.reading}><div><strong lang="ja" className="font-jp">{w.word}</strong> <span lang="ja">{w.reading}</span><p>{lang==='ko'?w.ko||"EN · "+w.en:lang==='de'?w.de||"EN · "+w.en:w.en}</p>{w.phrase&&<span lang="ja">{w.phrase}</span>}</div><AudioButton text={w.word} reading={w.reading} compact/></div>)}
  </div>}
 </section>;
}
