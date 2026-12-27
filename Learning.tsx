import React, {useEffect,useState} from "react";
import { Maximize2, Minimize2, ArrowRight } from "lucide-react";
import "./journey.css";
let mounted=0;
const localized=(lang:string,en:string,ko:string,de:string)=>lang==="ko"?ko:lang==="de"?de:en;
export function LessonMeter({index,total}:{index:number;total:number}) {
  const lang=document.documentElement.lang;
  const ongoing=total>0&&index<total;
  const [focus,setFocus]=useState(false);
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
  return <div className="r74-lesson-chrome">
    <div className="r74-lesson-row">
      <div aria-live="polite" aria-atomic="true"><strong>{localized(lang,"Question","문항","Aufgabe")} {current} / {total}</strong><small>{total-current>0?`${total-current} ${localized(lang,"after this","문항 남음","danach offen")}`:localized(lang,"Last question","마지막 문항","Letzte Aufgabe")}</small></div>
      <button className="r74-lesson-toggle" type="button" aria-pressed={focus} onClick={()=>setFocus(v=>!v)}>{focus?<Minimize2 size={14}/>:<Maximize2 size={14}/>} {focus?localized(lang,"Exit focus","집중 모드 종료","Fokus beenden"):localized(lang,"Focus mode","집중 모드","Fokusmodus")}</button>
    </div>
    <progress className="lesson-meter" aria-label={localized(lang,"Current question position","현재 문항 위치","Aktuelle Aufgabenposition")} max={total} value={current}/>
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
