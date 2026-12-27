import React, { useSyncExternalStore } from "react";
import type { UiLanguage } from "./t/src/convergence/sharedContract";

export type Mode = "light" | "dark";
export type Color = "canvas" | "card" | "subtle" | "ink" | "muted" | "border" | "accent";
type Palette = Record<Color, string>;
type Preset = { id: string; name: string; palette: Palette };
type Choice = { preset: string; colors: Partial<Palette> };
export type Appearance = { light: Choice; dark: Choice; scale: number; radius: number; density: "compact" | "comfortable" | "spacious" };
const fields: Color[] = ["canvas", "card", "subtle", "ink", "muted", "border", "accent"];
const palette = (canvas:string, card:string, subtle:string, ink:string, muted:string, border:string, accent:string):Palette =>
  ({canvas, card, subtle, ink, muted, border, accent});
const preset = (id:string, name:string, p:Palette):Preset => ({ id, name, palette:p });
export const presets: Record<Mode, Preset[]> = {
  light: [
    preset("original","Original",palette("#f6f6f2","#ffffff","#e1f1e9","#172e2c","#526563","#dbe2dd","#12665b")),
    preset("snow","Snow",palette("#ffffff","#f8f8f8","#ededed","#171717","#525252","#dedede","#425ab2")),
    preset("paper","Paper",palette("#f7f2e8","#fffaf0","#ede4d3","#302b23","#6a5c4a","#d9cdb9","#93602d")),
    preset("sakura","Sakura",palette("#fdf2f5","#fffafa","#f9dce6","#492a38","#795166","#e8c6d2","#b42b69")),
    preset("mist","Ocean Mist",palette("#eff6ff","#ffffff","#dcecff","#18314c","#4e6683","#c2d5eb","#275ca1")),
    preset("matcha","Matcha",palette("#f1f6ed","#fcfef9","#e0ebd5","#293f27","#536a4d","#c7d8be","#3f702f")),
    preset("lavender","Lavender",palette("#f5f1fb","#fffaff","#e9dff8","#392c4e","#6b5b82","#d9cceb","#7148aa")),
    preset("peach","Peach",palette("#fff2e9","#fffaf6","#fbe0d0","#4d2d22","#815948","#eac9b6","#b34e2d")),
  ],
  dark: [
    preset("amoled","AMOLED",palette("#000000","#101010","#1b1b1b","#f3f3f3","#b5b5b5","#303030","#a9c7fa")),
    preset("graphite","Graphite",palette("#151515","#202020","#2c2c2c","#f1f1f1","#b9b9b9","#454545","#bbc7df")),
    preset("midnight","Midnight",palette("#080e19","#111b2b","#1a2a40","#e8f2ff","#a9bddc","#344963","#8ab9ff")),
    preset("obsidian","Obsidian Violet",palette("#100b16","#1c1426","#281e35","#f4eafb","#c5b3d6","#443253","#c0a4ff")),
    preset("coffee","Coffee",palette("#140d09","#21170f","#332319","#f8ede0","#c8b2a0","#513d30","#e5b77e")),
    preset("ember","Ember",palette("#170b0c","#251317","#3a1e24","#fff0ed","#dab4b5","#593339","#ff9b91")),
    preset("ocean","Deep Ocean",palette("#061319","#0d222c","#16333f","#e9faff","#a8cbd7","#305361","#7ed6f1")),
    preset("ink","E-Ink Dark",palette("#080808","#181818","#282828","#ffffff","#c3c3c3","#515151","#dddddd")),
  ],
};
const accents = [
  ["Sky","#60a5fa"],["Royal","#4263eb"],["Indigo","#6366f1"],["Lavender","#a78bfa"],
  ["Violet","#9333ea"],["Pink","#ec4899"],["Rose","#e11d48"],["Coral","#f87171"],
  ["Red","#dc2626"],["Orange","#f97316"],["Amber","#eab308"],["Gold","#b88932"],
  ["Lime","#84cc16"],["Forest","#16a34a"],["Mint","#34d399"],["Teal","#0d9488"],
  ["Cyan","#06b6d4"],["Slate","#64748b"],["Silver","#b9b9b9"],["Black","#000000"],
] as const;
const isHex = (x:unknown):x is string => typeof x === "string" && /^#[0-9a-f]{6}$/i.test(x);
const bounded = (x:unknown, min:number, max:number, fallback:number) => typeof x === "number" && Number.isFinite(x) ? Math.min(max,Math.max(min,x)) : fallback;
export function normalizeAppearance(raw:unknown): Appearance {
  const v = raw && typeof raw === "object" ? raw as Partial<Appearance> : {};
  const choice = (mode:Mode):Choice => {
    const c = v[mode];
    const selected = presets[mode].find(p => p.id === c?.preset) ?? presets[mode][0];
    const colors:Partial<Palette> = {};
    for (const field of fields) if (isHex(c?.colors?.[field])) colors[field]=c!.colors[field]!;
    return {preset:selected.id,colors};
  };
  return {light:choice("light"),dark:choice("dark"),scale:bounded(v.scale,0.85,1.3,1),radius:bounded(v.radius,0,2,1),density:v.density==="compact"||v.density==="spacious"?v.density:"comfortable"};
}
export function resolvedMode(theme:string):Mode {
  return theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
export function getPalette(a:Appearance, mode:Mode):Palette {
  return {...(presets[mode].find(x=>x.id===a[mode].preset)??presets[mode][0]).palette,...a[mode].colors};
}
function rgb(hex:string) { return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)); }
function mix(a:string,b:string,t:number) { return "#"+rgb(a).map((v,i)=>Math.round(v*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,"0")).join(""); }
function luminance(hex:string) { const v=rgb(hex).map(x=>{const s=x/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]; }
function contrast(a:string,b:string) {const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function readable(accent:string, bg:string) {
  if(contrast(accent,bg)>=4.5)return accent;
  const destination=contrast("#ffffff",bg)>contrast("#000000",bg)?"#ffffff":"#000000";
  for(let i=1;i<=20;i++){ const value=mix(accent,destination,i/20);if(contrast(value,bg)>=4.5)return value; }
  return destination;
}
export function applyAppearance(a:Appearance, mode:Mode) {
  const root=document.documentElement, p=getPalette(a,mode), custom=a[mode].preset!==presets[mode][0].id||Object.keys(a[mode].colors).some(x=>x!=="accent");
  const accent=readable(p.accent,p.card), buttonInk=contrast("#ffffff",p.accent)>contrast("#000000",p.accent)?"#ffffff":"#000000";
  root.classList.toggle("dark",mode==="dark");
  root.dataset.appearanceMode=mode;
  root.style.colorScheme=mode;
  root.toggleAttribute("data-appearance-surface",custom);
  root.toggleAttribute("data-appearance-accent",!!a[mode].colors.accent||a[mode].preset!==presets[mode][0].id);
  root.dataset.appearanceDensity=a.density;
  root.toggleAttribute("data-appearance-roundness",a.radius!==1);
  root.toggleAttribute("data-appearance-scale",a.scale!==1);
  root.style.setProperty("--appearance-scale",String(a.scale));
  root.style.setProperty("--appearance-radius-factor",String(a.radius));
  root.style.setProperty("--appearance-radius",String(16*a.radius)+"px");
  const set=(key:string,value:string)=>root.style.setProperty(key,value);
  for(const [k,v] of Object.entries(p))set("--appearance-"+k,v);
  set("--appearance-accent-text",accent);
  set("--appearance-button-ink",buttonInk);
  set("--appearance-tint",mix(p.card,p.accent,.14));
  const lightDefault=mode==="light"&&!custom;
  // Preserve the legacy light surface palette unless the learner selects another theme.
  const surfaces:Record<string,string>={"--paper":p.canvas,"--card":p.card,"--stroke":p.border,"--ink":p.ink,"--muted":p.muted,
    "--surface-canvas":p.canvas,"--surface-card":p.card,"--surface-subtle":p.subtle,"--border-hairline":p.border,"--ink-primary":p.ink,"--ink-secondary":p.muted,"--ink-muted":p.muted,
    "--thiepn-canvas":p.canvas,"--thiepn-surface":p.card,"--thiepn-surface-muted":p.subtle,"--thiepn-border":p.border,"--thiepn-ink":p.ink,"--thiepn-ink-muted":p.muted};
  for(const [k,v] of Object.entries(surfaces)){if(lightDefault)root.style.removeProperty(k);else set(k,v);}
  if(root.hasAttribute("data-appearance-accent")){set("--vermilion",accent);set("--tint",mix(p.card,p.accent,.14));set("--thiepn-accent-primary",accent);set("--thiepn-accent-primary-hover",readable(mix(accent,p.ink,.15),p.canvas));set("--thiepn-accent-secondary",accent);set("--accent-indigo",accent);set("--accent-indigo-hover",readable(mix(accent,p.ink,.15),p.canvas));}
  else for(const key of ["--vermilion","--tint","--thiepn-accent-primary","--thiepn-accent-primary-hover","--thiepn-accent-secondary","--accent-indigo","--accent-indigo-hover"]) root.style.removeProperty(key);
  const shades:Record<number,string>=mode==="dark"?{950:p.canvas,900:p.card,800:p.subtle,700:p.border,600:mix(p.border,p.muted,.45),500:mix(p.border,p.muted,.75),400:p.muted,300:mix(p.muted,p.ink,.5),200:mix(p.muted,p.ink,.75),100:p.ink,50:p.ink}:{50:p.canvas,100:p.subtle,200:p.border,300:mix(p.border,p.muted,.25),400:mix(p.border,p.muted,.65),500:p.muted,600:p.muted,700:mix(p.muted,p.ink,.5),800:p.ink,900:p.ink,950:p.ink};
  for(const prefix of ["slate","stone","gray","zinc","neutral"]) for(const [n,v] of Object.entries(shades)){const key="--color-"+prefix+"-"+n;if(custom||mode==="dark")set(key,v);else root.style.removeProperty(key);}
}
const names:Record<Color,string>={canvas:"Background|배경|Hintergrund",card:"Cards|카드|Karten",subtle:"Elevated surfaces|보조 배경|Sekundäre Flächen",ink:"Main text|본문|Haupttext",muted:"Secondary text|보조 텍스트|Sekundärtext",border:"Borders|테두리|Rahmen",accent:"Accent|강조색|Akzent"};
// Each button changes the active device appearance directly. System follows
// the current OS palette; the two explicit modes retain independent settings.
export function selectPreset(a:Appearance, mode:Mode, id:string):Appearance {
  if(!presets[mode].some(p=>p.id===id))return a;
  if(a[mode].preset===id)return a;
  const accent=a[mode].colors.accent;
  return {...a,[mode]:{preset:id,colors:accent?{accent}:{}}};
}
export function setPaletteColor(a:Appearance,mode:Mode,key:Color,value?:string):Appearance {
  const colors={...a[mode].colors};
  if(value===undefined)delete colors[key];
  else if(isHex(value))colors[key]=value.toLowerCase();
  else return a;
  return {...a,[mode]:{...a[mode],colors}};
}
const subscribeSystem=(notify:()=>void)=>{
  const mq=matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change",notify);
  return ()=>mq.removeEventListener("change",notify);
};
const systemDark=()=>matchMedia("(prefers-color-scheme: dark)").matches;
export function AppearancePanel({lang,theme,appearance,onSave}:{lang:UiLanguage;theme:string;appearance:Appearance;onSave:(p:{theme?:string;appearance?:Appearance})=>Promise<void>}) {
  const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]??s.split("|")[0];
  const prefersDark=useSyncExternalStore(subscribeSystem,systemDark);
  const edit:Mode=theme==="dark"||(theme==="system"&&prefersDark)?"dark":"light";
  // Read canonical state at the moment of each input rather than an old render
  // or a previous asynchronous save's snapshot (especially native color drags).
  const current=()=>window.studyOptions.read().appearance;
  const change=(next:Appearance)=>void onSave({appearance:next});
  const active=getPalette(appearance,edit);
  const selected=presets[edit].find(p=>p.id===appearance[edit].preset)??presets[edit][0];
  const color=(key:Color,value:string)=>change(setPaletteColor(current(),edit,key,value));
  const displayLabel=(v:string)=>l(v==="light"?"Light|라이트|Hell":v==="dark"?"Dark|다크|Dunkel":"System|시스템|System");
  const override=appearance[edit].colors.accent;
  return <section className="appearance-panel" data-testid="appearance-studio" aria-label={l("Appearance Studio|테마 설정|Design-Studio")}>
    <div className="appearance-heading"><h2>{l("Appearance Studio|테마 설정|Design-Studio")}</h2><button type="button" className="appearance-reset" onClick={()=>void onSave({appearance:normalizeAppearance(null),theme:"system"})}>{l("Reset all|모두 초기화|Alles zurücksetzen")}</button></div>
    <div className="appearance-mode" role="group" aria-label={l("Display mode|화면 모드|Anzeigemodus")}>
      {(["light","dark","system"] as const).map(v=><button type="button" key={v} aria-pressed={theme===v} onClick={()=>void onSave({theme:v})}>{displayLabel(v)}</button>)}
    </div>
    <div className="appearance-subheading"><h3>{l("Theme|테마|Thema")}</h3><span className="appearance-current">{selected.name}{theme==="system"?" · "+displayLabel(edit):""}</span></div>
    <div className="appearance-grid" role="group" aria-label={l("Theme library|테마 모음|Themenbibliothek")}>{presets[edit].map(p=><button type="button" key={p.id} className="appearance-preset" aria-pressed={appearance[edit].preset===p.id} onClick={()=>change(selectPreset(current(),edit,p.id))}>
        <span className="appearance-swatch" aria-hidden="true" style={{background:p.palette.canvas,borderColor:p.palette.border,color:p.palette.ink}}><span style={{background:p.palette.card,borderColor:p.palette.border}}>日本語<i style={{background:override??p.palette.accent}} /></span><span style={{background:p.palette.subtle}}/></span><span className="appearance-preset-name">{p.name}{appearance[edit].preset===p.id&&<span aria-hidden="true">✓</span>}</span>
      </button>)}</div>
    <div className="appearance-subheading"><h3>{l("Accent color|강조색|Akzentfarbe")}</h3><button type="button" className="appearance-reset" disabled={!override} onClick={()=>change(setPaletteColor(current(),edit,"accent"))}>{l("Theme default|테마 기본색|Themenstandard")}</button></div>
    <div className="appearance-accents" role="group" aria-label={l("Accent colors|강조색|Akzentfarben")}>{accents.map(([name,value])=><button type="button" key={name} title={name} aria-label={name} aria-pressed={active.accent.toLowerCase()===value} onClick={()=>color("accent",value)}><span aria-hidden="true" style={{background:value,color:contrast("#ffffff",value)>contrast("#000000",value)?"#ffffff":"#000000"}}>{active.accent.toLowerCase()===value?"✓":""}</span></button>)}</div>
    <label className="appearance-accent-custom"><span>{l("Custom accent|직접 선택|Eigener Akzent")} <small>{active.accent.toUpperCase()}</small></span><input type="color" aria-label={l("Custom accent|직접 선택|Eigener Akzent")} value={active.accent} onChange={e=>color("accent",e.target.value)}/></label>
    <div className="appearance-preview" style={{background:active.canvas,color:active.ink,borderColor:active.border}}><span style={{color:active.muted}}>{l("Live preview|미리보기|Vorschau")}</span><div style={{background:active.card,borderColor:active.border}}><strong>日本語 · Japanese</strong><small style={{color:active.muted}}>{l("Today's lesson|오늘의 학습|Heutige Lektion")}</small><span style={{background:active.accent,color:contrast("#ffffff",active.accent)>contrast("#000000",active.accent)?"#ffffff":"#000000"}}>{l("Continue|계속|Weiter")}</span></div></div>
    <details className="appearance-custom"><summary>{l("Custom colors & layout|직접 색상 및 배치 설정|Eigene Farben & Layout")}</summary>
      <div className="appearance-colors">{fields.filter(key=>key!=="accent").map(key=><label key={key}><span>{l(names[key])}<small>{active[key].toUpperCase()}</small></span><input type="color" aria-label={l(names[key])} value={active[key]} onChange={e=>color(key,e.target.value)}/></label>)}</div>
      {(contrast(active.ink,active.canvas)<4.5||contrast(active.ink,active.card)<4.5||contrast(active.muted,active.card)<4.5)&&<p role="status">{l("Low text contrast. Choose a more readable text color.|글자 대비가 낮습니다. 더 읽기 쉬운 색상을 선택하세요.|Geringer Textkontrast. Wähle eine besser lesbare Farbe.")}</p>}
      <button type="button" className="appearance-reset" onClick={()=>{const a=current();change({...a,[edit]:{...a[edit],colors:{}}})}}>{l("Reset palette colors|색상 초기화|Palettenfarben zurücksetzen")}</button>
      <div className="appearance-layout"><label>{l("Text size|글자 크기|Textgröße")} <output>{Math.round(appearance.scale*100)}%</output><input type="range" min=".85" max="1.3" step=".05" value={appearance.scale} onChange={e=>change({...current(),scale:Number(e.target.value)})}/></label>
      <label>{l("Corner roundness|모서리 둥글기|Eckenradius")} <output>{Math.round(appearance.radius*100)}%</output><input type="range" min="0" max="2" step=".25" value={appearance.radius} onChange={e=>change({...current(),radius:Number(e.target.value)})}/></label>
      <label>{l("Layout density|배치 밀도|Layoutdichte")}<select value={appearance.density} onChange={e=>change({...current(),density:e.target.value as Appearance["density"]})}><option value="compact">{l("Compact|좁게|Kompakt")}</option><option value="comfortable">{l("Comfortable|기본|Komfortabel")}</option><option value="spacious">{l("Spacious|넓게|Großzügig")}</option></select></label></div>
    </details>
  </section>;
}
