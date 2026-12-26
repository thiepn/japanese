import React,{useRef,useState} from 'react';
import type {UILanguage} from '../types/content';

export function ReviewHandwritingPad({lang,revealed,answer,paths,onPaths}:{lang:UILanguage;revealed:boolean;answer:string;paths:string[];onPaths:(paths:string[])=>void}){
 const l=(en:string,ko:string,de:string)=>lang==='ko'?ko:lang==='de'?de:en;
 const [active,setActive]=useState('');
 const stroke=useRef(''),pointer=useRef<number|null>(null);
 const position=(e:React.PointerEvent<SVGSVGElement>)=>{const b=e.currentTarget.getBoundingClientRect();return [Math.round((e.clientX-b.left)*260/b.width),Math.round((e.clientY-b.top)*260/b.height)];};
 return <div className="r84-handwriting">
  <svg viewBox="0 0 260 260" role="img" aria-label={l("Draw kanji from memory","기억으로 한자 쓰기","Kanji aus dem Gedächtnis zeichnen")} onPointerDown={e=>{
    if(revealed||pointer.current!==null)return;e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);pointer.current=e.pointerId;
    const [x,y]=position(e);stroke.current=`M${x} ${y} l0.1 0.1`;setActive(stroke.current);
  }} onPointerMove={e=>{if(pointer.current!==e.pointerId||revealed||stroke.current.length>20000)return;const [x,y]=position(e);stroke.current+=` L${x} ${y}`;setActive(stroke.current);}} onPointerUp={e=>{
    if(pointer.current!==e.pointerId)return;pointer.current=null;if(stroke.current&&paths.length<60)onPaths([...paths,stroke.current]);stroke.current='';setActive('');
  }} onPointerCancel={()=>{pointer.current=null;stroke.current='';setActive('');}}>
   <path d="M130 0V260M0 130H260" stroke="currentColor" opacity=".18" strokeDasharray="5 5" fill="none"/>
   {[...paths,active].map((p,i)=><path key={i} d={p} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>)}
  </svg>
  {!revealed&&<div className="r84-handwriting-actions"><button type="button" className="r74-return" disabled={!paths.length} onClick={()=>{onPaths(paths.slice(0,-1));}}>{l("Undo stroke","획 취소","Strich rückgängig")}</button><button type="button" className="r74-return" disabled={!paths.length} onClick={()=>{onPaths([])}}>{l("Clear","지우기","Löschen")}</button></div>}
  {revealed&&<div className="r84-feedback-details"><h3>{l("Compare your writing with the model","쓴 한자와 예시를 비교하세요","Vergleiche deine Schrift mit dem Modell")}</h3><strong lang="ja" className="font-jp text-5xl text-center">{answer}</strong><p className="r84-note">{l("Self-check only; no automatic stroke grading.","자가 점검입니다. 자동 획 채점은 하지 않습니다.","Nur Selbstprüfung; keine automatische Strichbewertung.")}</p></div>}
 </div>;
}
