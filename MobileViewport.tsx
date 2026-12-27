import React,{useEffect} from "react";
import "./mobile-accessibility.css";

// Measure the real fixed chrome rather than assuming a fixed height at every
// language, text scale, orientation, safe area and browser zoom.
export function MobileViewport(){
  useEffect(()=>{
    const root=document.documentElement;
    const viewport=window.visualViewport;
    const coarse=window.matchMedia("(pointer: coarse)");
    let width=window.innerWidth, baseline=viewport?.height??window.innerHeight, frame=0;
    const editable=()=>{
      const node=document.activeElement;
      return node instanceof HTMLTextAreaElement&&!node.readOnly&&!node.disabled ||
        node instanceof HTMLInputElement&&!node.readOnly&&!node.disabled&&["text","search","email","password","tel","url","number"].includes(node.type) ||
        node instanceof HTMLElement&&node.isContentEditable;
    };
    const header=()=>document.querySelector<HTMLElement>('[data-testid="top-nav-header"]');
    const bottom=()=>document.querySelector<HTMLElement>('[data-testid="mobile-bottom-nav"]');
    let observed:HTMLElement[]=[];
    const sync=()=>{
      frame=0;
      const h=viewport?.height??window.innerHeight;
      if(Math.abs(window.innerWidth-width)>50){width=window.innerWidth;baseline=h;}
      const scale=viewport?.scale??1;
      if(!editable()&&scale<1.05)baseline=h;
      // Layout-resizing and overlay keyboards both work; pinch-zoom is not a keyboard.
      const obscured=Math.max(baseline-h,window.innerHeight-h);
      root.toggleAttribute("data-r89-keyboard",coarse.matches&&editable()&&scale<1.05&&obscured>125);
      root.style.setProperty("--r89-visual-height",Math.round(h)+"px");
      root.style.setProperty("--r89-header-height",Math.ceil(header()?.getBoundingClientRect().height??0)+"px");
      root.style.setProperty("--r89-bottom-height",Math.ceil(bottom()?.getBoundingClientRect().height??0)+"px");
      const nodes=[header(),bottom()].filter((el):el is HTMLElement=>!!el);
      if(nodes.length!==observed.length||nodes.some((el,i)=>el!==observed[i])){
        observer.disconnect();nodes.forEach(el=>observer.observe(el));observed=nodes;
      }
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)};
    const observer=new ResizeObserver(schedule);
    const mutations=new MutationObserver(schedule);
    // Watch shared chrome mounting/unmounting and focus-mode attributes only.
    const app=document.getElementById("root");
    if(app)mutations.observe(app,{childList:true,subtree:false});
    mutations.observe(root,{attributes:true,attributeFilter:["data-r74-focus","data-r74-lesson","data-appearance-scale"]});
    window.addEventListener("resize",schedule);
    viewport?.addEventListener("resize",schedule);
    document.addEventListener("focusin",schedule);
    document.addEventListener("focusout",schedule);
    coarse.addEventListener("change",schedule);
    schedule();
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();mutations.disconnect();
      window.removeEventListener("resize",schedule);viewport?.removeEventListener("resize",schedule);
      document.removeEventListener("focusin",schedule);document.removeEventListener("focusout",schedule);
      coarse.removeEventListener("change",schedule);
      root.removeAttribute("data-r89-keyboard");
      ["--r89-visual-height","--r89-header-height","--r89-bottom-height"].forEach(v=>root.style.removeProperty(v));
    };
  },[]);
  return null;
}

export function SkipToLearning({lang}:{lang:string}){
  const label=lang==="ko"?"학습 내용으로 건너뛰기":lang==="de"?"Zum Lerninhalt springen":"Skip to learning content";
  return <a className="r89-skip" href="#learning-content" onClick={e=>{
    const target=document.getElementById("learning-content");
    if(!target)return;e.preventDefault();target.focus({preventScroll:true});target.scrollIntoView({block:"start"});
  }}>{label}</a>;
}
