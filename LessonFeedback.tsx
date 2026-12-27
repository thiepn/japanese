import React from 'react';
import './lesson-feedback.css';

type Lang='en'|'ko'|'de';
export const feedbackText=(lang:Lang,en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
export function AnswerComparison({lang,response,model,matched,reading,japanese=false,modelLabel}:{lang:Lang;response:string;model:string;matched?:string;reading?:string;japanese?:boolean;modelLabel?:string}){
 const l=(en:string,ko:string,de:string)=>feedbackText(lang,en,ko,de);
 return <div className="r96-answer-comparison" data-testid="lesson-answer-comparison">
  <div><span>{l('Your answer','내 답안','Deine Antwort')}</span><strong lang={japanese?'ja':undefined}>{response||l('No answer entered','입력한 답안 없음','Keine Antwort eingegeben')}</strong></div>
  <div><span>{modelLabel||l('Model answer','모범 답안','Musterlösung')}</span><strong lang={japanese?'ja':undefined}>{model}</strong>{reading&&reading!==model&&<small lang="ja">{reading}</small>}</div>
  {matched&&matched!==model&&<p className="r96-feedback-wide">{l('Accepted form:','인정된 표현:','Akzeptierte Form:')} <strong lang={japanese?'ja':undefined}>{matched}</strong></p>}
 </div>;
}

export function FeedbackNote({lang,title,children}:{lang:Lang;title:[string,string,string];children:React.ReactNode}){
 return <div className="r96-feedback-note"><strong>{feedbackText(lang,...title)}</strong><div>{children}</div></div>;
}
