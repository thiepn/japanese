import React, {useEffect,useRef,useState} from "react";
import { Maximize2, Minimize2, ArrowRight } from "lucide-react";
import "./journey.css";
let mounted=0;
const localized=(lang:string,en:string,ko:string,de:string)=>lang==="ko"?ko:lang==="de"?de:en;
export function LessonMeter({index,total,focusState,onToggleFocus,toggleTestId}:{index:number;total:number;focusState?:boolean;onToggleFocus?:()=>void;toggleTestId?:string}) {
  const lang=document.documentElement.lang;
  const ongoing=total>0&&index<total;
  const [localFocus,setFocus]=useState(false);
  const focus=focusState??localFocus;
  useEffect(()=>{
    if(!ongoing)return;
    mounted++;
    document.documentElement.toggleAttribute("data-r74-lesson",true);
    return ()=>{
      if(--mounted<=0){mounted=0;document.documentElement.removeAttribute("data-r74-lesson");document.documentElement.removeAttribute("data-r74-focus");}
    };
  },[ongoing]);
  useEffect(()=>{
    if(!ongoing||!focus)return;
    document.documentElement.setAttribute("data-r74-focus","");
    return ()=>document.documentElement.removeAttribute("data-r74-focus");
  },[ongoing,focus]);
  if(!ongoing)return null;
  const current=Math.max(1,Math.min(index+1,total));
  const completed=Math.max(0,Math.min(index,total));
  return <div className="r74-lesson-chrome">
    <div className="r74-lesson-row">
      <div aria-live="polite" aria-atomic="true"><strong>{localized(lang,"Question","문항","Aufgabe")} {current} / {total}</strong></div>
      <button className="r74-lesson-toggle" type="button" aria-pressed={focus} data-testid={toggleTestId} aria-label={focus?localized(lang,"Exit focus","집중 모드 종료","Fokus beenden"):localized(lang,"Focus mode","집중 모드","Fokusmodus")} onClick={()=>onToggleFocus?onToggleFocus():setFocus(v=>!v)}>{focus?<Minimize2 size={14}/>:<Maximize2 size={14}/>} {focus?localized(lang,"Exit focus","집중 모드 종료","Fokus beenden"):localized(lang,"Focus mode","집중 모드","Fokusmodus")}</button>
    </div>
    <progress className="lesson-meter" aria-label={localized(lang,"Questions completed","완료 문항","Abgeschlossene Aufgaben")} max={total} value={completed}/>
  </div>;
}
export function ReturnToPlan({onLeave}:{onLeave?:()=>void}={}){
  const [busy,setBusy]=useState(false);
  // Only in the unified host, and never interrupt an active round's native progression.
  if(!window.japaneseHost||typeof window.japaneseNavigate!=="function"||new URLSearchParams(location.search).has("round"))return null;
  const lang=document.documentElement.lang;
  const go=async()=>{if(busy)return;setBusy(true);try{await window.japaneseHost!.flush();onLeave?.();window.japaneseNavigate("/");}catch(e){window.dispatchEvent(new CustomEvent("storageError",{detail:String(e)}));}finally{setBusy(false);}};
  return <button type="button" className="r74-return" disabled={busy} onClick={()=>void go()}>{localized(lang,"Continue today’s plan","오늘의 학습 계속","Heutigen Lernplan fortsetzen")}<ArrowRight size={15}/></button>;
}

/** Bring the newly revealed answer into view on small screens without moving focus or changing the answer state. */
export function SessionAnchor({stageKey,kind="feedback"}:{stageKey:string|number;kind?:"question"|"feedback"}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   if(!matchMedia("(max-width:650px)").matches)return;
   const frame=requestAnimationFrame(()=>{
     const anchor=ref.current;if(!anchor?.getClientRects().length)return;
     const top=anchor.getBoundingClientRect().top;
     const header=Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--r89-header-height"))||0;
     const h=window.visualViewport?.height??innerHeight;
     // Exclude keyboard/pinch states; never focus a field or trigger the keyboard.
     if(window.visualViewport&&window.visualViewport.scale>1.05)return;
     if(document.documentElement.hasAttribute("data-r89-keyboard"))return;
     if(top<header+8||top>h-(kind==="feedback"?330:300))anchor.scrollIntoView({block:"start",behavior:"instant"});
   });
   return ()=>cancelAnimationFrame(frame);
 },[stageKey,kind]);
 return <div aria-hidden="true" ref={ref} className="r138-session-anchor" data-session-anchor={kind}/>;
}
