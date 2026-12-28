import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { UiLanguage } from "./t/src/convergence/sharedContract";

export type Mode = "light" | "dark";
export type Color = "canvas" | "card" | "subtle" | "ink" | "muted" | "border" | "accent";
type Palette = Record<Color, string>;
type Preset = { id: string; name: string; palette: Palette; collection: "classic"|"nature"|"atmosphere" };
type Choice = { preset: string; colors: Partial<Palette> };
export type AppearanceStyle = {
  light: Choice; dark: Choice; scale: number; radius: number; density: "compact" | "comfortable" | "spacious";
  uiFont:"default"|"modern"|"editorial"|"system"|"mono";
  japaneseFont:"default"|"mincho"|"handwritten";
  readingScale:number; exerciseScale:number; responseScale:number; readingSpacing:"default"|"compact"|"relaxed"; readingMeasure:"default"|"focused"; width:"default"|"focus"|"wide"|"full";
  elevation:"default"|"flat"|"soft"|"raised"; borders:"default"|"strong";
  background:"plain"|"glow"|"dots"|"grid"|"washi";
};
export type SavedLook = {id:string;name:string;theme:"light"|"dark"|"system";style:AppearanceStyle};
export type Appearance = AppearanceStyle & {savedLooks:SavedLook[];favorites:Record<Mode,string[]>;keepAccent:boolean};
export const styleKeys=["scale","radius","density","uiFont","japaneseFont","readingScale","exerciseScale","responseScale","readingSpacing","readingMeasure","width","elevation","borders","background"] as const;
export const LOOK_LIMIT=12;
const fields: Color[] = ["canvas", "card", "subtle", "ink", "muted", "border", "accent"];
const palette = (canvas:string, card:string, subtle:string, ink:string, muted:string, border:string, accent:string):Palette =>
  ({canvas, card, subtle, ink, muted, border, accent});
const preset = (id:string, name:string, p:Palette,collection:Preset["collection"]="classic"):Preset => ({ id, name, palette:p,collection });
export const presets: Record<Mode, Preset[]> = {
  light: [
    preset("original","Original",palette("#f6f6f2","#ffffff","#e1f1e9","#172e2c","#526563","#dbe2dd","#12665b")),
    preset("snow","Snow",palette("#ffffff","#f8f8f8","#ededed","#171717","#525252","#dedede","#425ab2")),
    preset("paper","Paper",palette("#f7f2e8","#fffaf0","#ede4d3","#302b23","#6a5c4a","#d9cdb9","#93602d")),
    preset("sakura","Sakura",palette("#fdf2f5","#fffafa","#f9dce6","#492a38","#795166","#e8c6d2","#b42b69"),"nature"),
    preset("mist","Ocean Mist",palette("#eff6ff","#ffffff","#dcecff","#18314c","#4e6683","#c2d5eb","#275ca1"),"nature"),
    preset("matcha","Matcha",palette("#f1f6ed","#fcfef9","#e0ebd5","#293f27","#536a4d","#c7d8be","#3f702f"),"nature"),
    preset("lavender","Lavender",palette("#f5f1fb","#fffaff","#e9dff8","#392c4e","#6b5b82","#d9cceb","#7148aa"),"nature"),
    preset("peach","Peach",palette("#fff2e9","#fffaf6","#fbe0d0","#4d2d22","#815948","#eac9b6","#b34e2d"),"nature"),
    preset("kyoto","Kyoto Linen",palette("#f3efdf","#fffcf2","#e8dfc5","#302d20","#625a45","#d4c7a8","#8c4c24"),"nature"),
    preset("fuji","Mount Fuji",palette("#eaf1f7","#fafdff","#d7e3f1","#22344b","#4d6078","#bed0e0","#3156aa"),"nature"),
    preset("yuzu","Yuzu",palette("#fff8d9","#fffdf1","#f7e9a8","#3f3214","#6a5425","#e8d396","#885509"),"nature"),
    preset("wisteria","Wisteria",palette("#eeeafb","#fcfaff","#e0d5f5","#362950","#67547f","#cfc0e8","#7045ad"),"nature"),
    preset("shibui","Shibui",palette("#eaeae6","#fbfbf8","#dedfd6","#323730","#535a50","#bfc4b9","#4f6250"),"nature"),
    preset("aqua","Aqua Glass",palette("#e9f8f8","#f9ffff","#d2eeed","#173b40","#406368","#b7dcda","#087c86"),"atmosphere"),
    preset("apricot","Apricot Sunrise",palette("#fff0e3","#fffcf8","#fcd9bd","#422b26","#744c39","#e9bd9d","#a6462b"),"atmosphere"),
    preset("cobalt","Cobalt Studio",palette("#e8ecfa","#ffffff","#dbe2ff","#202743","#505e7b","#b8c4e7","#304aba"),"atmosphere"),
    preset("rosewood","Rosewood",palette("#f8eae8","#fffbfa","#edd1ce","#482c33","#78535b","#dfb8b6","#962f50"),"atmosphere"),
    preset("highcontrast","High Contrast",palette("#ffffff","#ffffff","#eeeeee","#000000","#333333","#777777","#0039a6"),"classic"),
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
    preset("neon-black","AMOLED Neon",palette("#000000","#101014","#1b1b21","#f6f6ff","#b9b9cf","#343443","#55ffe2"),"atmosphere"),
    preset("sakura-night","AMOLED Sakura",palette("#000000","#170f16","#261a25","#fff3fa","#d6b4ca","#493344","#ff9ccf"),"nature"),
    preset("royal-black","AMOLED Royal",palette("#000000","#11101b","#201d32","#f5f2ff","#c0b9e4","#373451","#b5a2ff"),"atmosphere"),
    preset("gold-black","AMOLED Gold",palette("#000000","#16120b","#241c11","#fff5df","#d2bfa1","#493c25","#ffd17b"),"classic"),
    preset("aurora","Aurora",palette("#08111a","#10222b","#173341","#eafffa","#a5c9cc","#31505b","#7fe3bf"),"atmosphere"),
    preset("moonstone","Moonstone",palette("#0c0d13","#181b26","#292d40","#f0f2ff","#b9c1da","#444b64","#a8c3ff"),"atmosphere"),
    preset("indigo-night","Indigo Night",palette("#0b0a19","#17132a","#282044","#f6efff","#c5b7e1","#46375d","#b59dff"),"atmosphere"),
    preset("kintsugi","Kintsugi",palette("#120c14","#211626","#33243b","#fff0e9","#d4bacd","#503c58","#efbc70"),"nature"),
    preset("autumn","Autumn Lantern",palette("#160e0b","#261913","#3d291d","#fff4e9","#d8bca8","#624435","#ffb276"),"nature"),
    preset("mono-contrast","High Contrast Dark",palette("#000000","#000000","#191919","#ffffff","#e5e5e5","#888888","#ffff66"),"classic"),
  ],
};
export const accents = [
  ["Sky","#60a5fa"],["Royal","#4263eb"],["Indigo","#6366f1"],["Lavender","#a78bfa"],
  ["Violet","#9333ea"],["Pink","#ec4899"],["Rose","#e11d48"],["Coral","#f87171"],
  ["Red","#dc2626"],["Orange","#f97316"],["Amber","#eab308"],["Gold","#b88932"],
  ["Lime","#84cc16"],["Forest","#16a34a"],["Mint","#34d399"],["Teal","#0d9488"],
  ["Cyan","#06b6d4"],["Slate","#64748b"],["Silver","#b9b9b9"],["Black","#000000"],
  ["Ice","#a5f3fc"],["Sapphire","#1d4ed8"],["Periwinkle","#818cf8"],["Plum","#a21caf"],
  ["Sakura","#f9a8d4"],["Berry","#be185d"],["Terracotta","#c2410c"],["Copper","#b45309"],
  ["Sunflower","#facc15"],["Champagne","#f5deb3"],["Sage","#84a98c"],["Jade","#10b981"],
  ["Emerald","#047857"],["Electric mint","#55ffe2"],["White","#ffffff"],["Charcoal","#27272a"],
] as const;
const isHex = (x:unknown):x is string => typeof x === "string" && /^#[0-9a-f]{6}$/i.test(x);
const bounded = (x:unknown, min:number, max:number, fallback:number) => typeof x === "number" && Number.isFinite(x) ? Math.min(max,Math.max(min,x)) : fallback;
const oneOf=<T extends string>(v:unknown,values:readonly T[],fallback:T):T=>values.includes(v as T)?v as T:fallback;
function normalizeStyle(raw:unknown):AppearanceStyle {
  const v = raw && typeof raw === "object" ? raw as Partial<AppearanceStyle> : {};
  const choice = (mode:Mode):Choice => {
    const c = v[mode];
    const selected = presets[mode].find(p => p.id === c?.preset) ?? presets[mode][0];
    const colors:Partial<Palette> = {};
    for (const field of fields) if (isHex(c?.colors?.[field])) colors[field]=c!.colors[field]!;
    return {preset:selected.id,colors};
  };
  return {light:choice("light"),dark:choice("dark"),scale:bounded(v.scale,0.85,1.3,1),radius:bounded(v.radius,0,2,1),density:oneOf(v.density,["compact","comfortable","spacious"],"comfortable"),
  uiFont:oneOf(v.uiFont,["default","modern","editorial","system","mono"],"default"),
  japaneseFont:oneOf(v.japaneseFont,["default","mincho","handwritten"],"default"),
  readingScale:bounded(v.readingScale,.85,1.6,1),exerciseScale:bounded(v.exerciseScale,.9,1.4,1),responseScale:bounded(v.responseScale,1,1.5,1),readingSpacing:oneOf(v.readingSpacing,["default","compact","relaxed"],"default"),readingMeasure:oneOf(v.readingMeasure,["default","focused"],"default"),width:oneOf(v.width,["default","focus","wide","full"],"default"),
  elevation:oneOf(v.elevation,["default","flat","soft","raised"],"default"),
  borders:oneOf(v.borders,["default","strong"],"default"),background:oneOf(v.background,["plain","glow","dots","grid","washi"],"plain")};
}
export function normalizeAppearance(raw:unknown): Appearance {
 const s=normalizeStyle(raw),v=raw&&typeof raw==="object"?raw as Partial<Appearance>:{};
 const savedLooks:SavedLook[]=[];
 if(Array.isArray(v.savedLooks))for(const item of v.savedLooks.slice(0,LOOK_LIMIT*2)){
  if(!item||typeof item.id!=="string"||!/^[-a-zA-Z0-9_]{1,80}$/.test(item.id)||savedLooks.some(x=>x.id===item.id)||typeof item.name!=="string"||!item.name.trim()||!item.style||typeof item.style!=="object")continue;
  savedLooks.push({id:item.id,name:item.name.trim().slice(0,48),theme:oneOf(item.theme,["light","dark","system"],"system"),style:normalizeStyle(item.style)});
  if(savedLooks.length===LOOK_LIMIT)break;
 }
 const favorites:Record<Mode,string[]>={light:[],dark:[]};
 for(const mode of ["light","dark"] as const){const values=v.favorites?.[mode];if(Array.isArray(values))favorites[mode]=[...new Set(values.filter(id=>typeof id==="string"&&presets[mode].some(p=>p.id===id)))];}
 return {...s,savedLooks,favorites,keepAccent:v.keepAccent!==false};
}
export function saveLook(a:Appearance,theme:string,name:string,id:string):Appearance{
 const title=name.trim().slice(0,48);if(!title||!/^[-a-zA-Z0-9_]{1,80}$/.test(id)||a.savedLooks.length>=LOOK_LIMIT||a.savedLooks.some(x=>x.id===id))return a;
 return {...a,savedLooks:[{id,name:title,theme:oneOf(theme,["light","dark","system"],"system"),style:normalizeStyle(a)},...a.savedLooks]};
}
export function withStyle(a:Appearance,style:unknown):Appearance{return {...normalizeStyle(style),savedLooks:a.savedLooks,favorites:a.favorites,keepAccent:a.keepAccent};}
export function applyLook(a:Appearance,look:SavedLook):Appearance{return withStyle(a,look.style);}
export function toggleFavorite(a:Appearance,mode:Mode,id:string):Appearance{
 if(!presets[mode].some(p=>p.id===id))return a;
 const list=a.favorites[mode],next=list.includes(id)?list.filter(x=>x!==id):[...list,id];return {...a,favorites:{...a.favorites,[mode]:next}};
}
export function renameLook(a:Appearance,id:string,name:string):Appearance{
 const next=name.trim().slice(0,48);if(!next||!a.savedLooks.some(x=>x.id===id))return a;
 return {...a,savedLooks:a.savedLooks.map(x=>x.id===id?{...x,name:next}:x)};
}
export function updateLook(a:Appearance,id:string,theme:string):Appearance{
 if(!a.savedLooks.some(x=>x.id===id))return a;
 return {...a,savedLooks:a.savedLooks.map(x=>x.id===id?{...x,theme:oneOf(theme,["light","dark","system"],"system"),style:normalizeStyle(a)}:x)};
}
export function serializeLook(a:Appearance,theme:string):string{return JSON.stringify({format:"thiepn-japanese-appearance",version:1,theme:oneOf(theme,["light","dark","system"],"system"),style:normalizeStyle(a)},null,2);}
export function parseLook(text:string):{theme:SavedLook["theme"];style:AppearanceStyle}{
 if(text.length>64000)throw Error("Theme file too large");
 const data=JSON.parse(text);
 if(data?.format!=="thiepn-japanese-appearance"||data.version!==1||!data.style||typeof data.style!=="object"||!data.style.light||!data.style.dark||!["light","dark","system"].includes(data.theme))throw Error("Unsupported theme file");
 return {theme:data.theme,style:normalizeStyle(data.style)};
}
export function resolvedMode(theme:string):Mode {
  return theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
export function getPalette(a:AppearanceStyle, mode:Mode):Palette {
  return {...(presets[mode].find(x=>x.id===a[mode].preset)??presets[mode][0]).palette,...a[mode].colors};
}
function rgb(hex:string) { return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)); }
function mix(a:string,b:string,t:number) { return "#"+rgb(a).map((v,i)=>Math.round(v*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,"0")).join(""); }
function luminance(hex:string) { const v=rgb(hex).map(x=>{const s=x/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]; }
export function contrast(a:string,b:string) {const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function readable(accent:string, bg:string) {
  if(contrast(accent,bg)>=4.5)return accent;
  const destination=contrast("#ffffff",bg)>contrast("#000000",bg)?"#ffffff":"#000000";
  for(let i=1;i<=20;i++){ const value=mix(accent,destination,i/20);if(contrast(value,bg)>=4.5)return value; }
  return destination;
}
export function textForSurfaces(ink:string,backgrounds:string[]):string|null{
 if(backgrounds.every(bg=>contrast(ink,bg)>=4.5))return ink;
 for(let i=1;i<=100;i++)for(const end of ["#000000","#ffffff"]){const color=mix(ink,end,i/100);if(backgrounds.every(bg=>contrast(color,bg)>=4.5))return color;}
 return null;
}
export function applyAppearance(a:Appearance, mode:Mode) {
  const root=document.documentElement, p=getPalette(a,mode), custom=a[mode].preset!==presets[mode][0].id||Object.keys(a[mode].colors).some(x=>x!=="accent");
  const accent=textForSurfaces(p.accent,[p.card,p.canvas])??readable(p.accent,p.card), buttonInk=contrast("#ffffff",p.accent)>contrast("#000000",p.accent)?"#ffffff":"#000000";
  root.classList.toggle("dark",mode==="dark");
  root.dataset.appearanceMode=mode;
  root.style.colorScheme=mode;
  root.toggleAttribute("data-appearance-surface",custom);
  root.toggleAttribute("data-appearance-accent",!!a[mode].colors.accent||a[mode].preset!==presets[mode][0].id);
  root.dataset.appearanceDensity=a.density;
  root.dataset.appearanceUiFont=a.uiFont;
  root.dataset.appearanceJapaneseFont=a.japaneseFont;
  root.dataset.appearanceWidth=a.width;
  root.dataset.appearanceElevation=a.elevation;
  root.dataset.appearanceBorders=a.borders;
  root.dataset.appearanceBackground=a.background;
  root.dataset.appearanceReadingSpacing=a.readingSpacing;
  root.dataset.appearanceReadingMeasure=a.readingMeasure;
  root.toggleAttribute("data-appearance-exercise-scale",a.exerciseScale!==1);
  root.style.setProperty("--appearance-exercise-scale",String(a.exerciseScale));
  root.toggleAttribute("data-appearance-response-scale",a.responseScale!==1);
  root.style.setProperty("--appearance-response-scale",String(a.responseScale));
  root.toggleAttribute("data-appearance-reading-scale",a.readingScale!==1);
  root.style.setProperty("--appearance-reading-scale",String(a.readingScale));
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
  set("--appearance-texture",textureFor(a.background,p.accent));
  set("--appearance-card-shadow",shadowFor(a.elevation,mode)??"none");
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
  const accent=a.keepAccent?a[mode].colors.accent:undefined;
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
function HexEditor({value,label,onChange}:{value:string;label:string;onChange:(v:string)=>void}){
 const [draft,setDraft]=useState(value.toUpperCase());
 useEffect(()=>setDraft(value.toUpperCase()),[value]);
 const commit=()=>{const next=draft.trim().startsWith("#")?draft.trim():"#"+draft.trim();if(isHex(next)){if(next.toLowerCase()!==value.toLowerCase())onChange(next);setDraft(next.toUpperCase())}else setDraft(value.toUpperCase())};
 return <input className="appearance-hex" type="text" aria-label={label} inputMode="text" spellCheck={false} maxLength={7} value={draft} onChange={e=>setDraft(e.target.value)} onBlur={commit} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();e.currentTarget.blur()}}}/>;
}
type SelectKey="readingSpacing"|"readingMeasure"|"density"|"uiFont"|"japaneseFont"|"width"|"elevation"|"borders"|"background";
const layoutOptions:Record<SelectKey,{label:string;options:ReadonlyArray<readonly[string,string]>}>={
 readingSpacing:{label:"Passage line spacing|지문 줄 간격|Zeilenabstand im Lesetext",options:[["default","Original|기본|Original"],["compact","Compact|좁게|Kompakt"],["relaxed","Relaxed|넓게|Großzügig"]]},
 readingMeasure:{label:"Reading column|읽기 너비|Lesespalte",options:[["default","Original|기본|Original"],["focused","Focused|집중|Fokussiert"]]},
 density:{label:"Layout density|배치 밀도|Layoutdichte",options:[["compact","Compact|좁게|Kompakt"],["comfortable","Comfortable|기본|Komfortabel"],["spacious","Spacious|넓게|Großzügig"]]},
 uiFont:{label:"Interface typeface|인터페이스 글꼴|Oberflächenschrift",options:[["default","Original|기본|Original"],["modern","Modern sans|모던 고딕|Moderne Sans"],["editorial","Editorial serif|세리프|Editorial Serif"],["system","System|시스템|System"],["mono","Monospace|고정폭|Festbreit"]]},
 japaneseFont:{label:"Japanese typeface|일본어 글꼴|Japanische Schrift",options:[["default","Sans / Gothic|고딕|Sans / Gothic"],["mincho","Mincho / Serif|명조|Mincho / Serif"],["handwritten","Handwritten / Klee|손글씨|Handschrift / Klee"]]},
 width:{label:"Content width|콘텐츠 너비|Inhaltsbreite",options:[["default","Original|기본|Original"],["focus","Focused|집중|Fokussiert"],["wide","Wide|넓게|Breit"],["full","Full width|전체 너비|Volle Breite"]]},
 elevation:{label:"Card depth|카드 깊이|Kartenschatten",options:[["default","Original|기본|Original"],["flat","Flat|평면|Flach"],["soft","Soft shadow|은은한 그림자|Sanfter Schatten"],["raised","Raised|강한 그림자|Erhaben"]]},
 borders:{label:"Card outlines|카드 테두리|Kartenumrandung",options:[["default","Standard|기본|Standard"],["strong","Stronger outlines|선명한 테두리|Starke Umrandung"]]},
 background:{label:"Canvas texture|배경 질감|Hintergrundtextur",options:[["plain","Solid|단색|Einfarbig"],["glow","Ambient glow|빛 번짐|Sanftes Leuchten"],["dots","Dot grid|점무늬|Punktraster"],["grid","Graph paper|격자|Karopapier"],["washi","Washi weave|화지|Washi-Gewebe"]]}
};
export function AppearancePanel({lang,theme,appearance,onSave}:{lang:UiLanguage;theme:string;appearance:Appearance;onSave:(p:{theme?:string;appearance?:Appearance})=>Promise<void>}) {
  const l=(s:string)=>s.split("|")[lang==="ko"?1:lang==="de"?2:0]??s.split("|")[0];
  const prefersDark=useSyncExternalStore(subscribeSystem,systemDark);
  const edit:Mode=theme==="dark"||(theme==="system"&&prefersDark)?"dark":"light";
  const current=()=>window.studyOptions.read().appearance;
  const change=(next:Appearance)=>void onSave({appearance:next});
  const active=getPalette(appearance,edit);
  const selected=presets[edit].find(p=>p.id===appearance[edit].preset)??presets[edit][0];
  const color=(key:Color,value:string)=>change(setPaletteColor(current(),edit,key,value));
  const displayLabel=(v:string)=>l(v==="light"?"Light|라이트|Hell":v==="dark"?"Dark|다크|Dunkel":"System|시스템|System");
  const override=appearance[edit].colors.accent;
  const [collection,setCollection]=useState<"all"|"favorites"|Preset["collection"]>("all");
  const [query,setQuery]=useState("");
  const [tab,setTab]=useState<"themes"|"style"|"looks">("themes");
  const tabs=[["themes","Themes|테마|Themen"],["style","Style & layout|스타일과 배치|Stil & Layout"],["looks","My looks|나만의 테마|Meine Looks"]] as const;
  const [previewKind,setPreviewKind]=useState<"lesson"|"exercise"|"reading">("lesson");
  const [rename,setRename]=useState<{id:string;name:string}|null>(null);
  const [updateId,setUpdateId]=useState<string|null>(null);
  const [resetPending,setResetPending]=useState(false);
  const favoriteIds=appearance.favorites[edit];
  const shown=presets[edit].filter(p=>(collection==="all"||collection==="favorites"&&favoriteIds.includes(p.id)||p.collection===collection)&&(!query.trim()||p.name.toLowerCase().includes(query.trim().toLowerCase())||p.id.includes(query.trim().toLowerCase())));
  const fixInk=textForSurfaces(active.ink,[active.canvas,active.card,active.subtle]),fixMuted=textForSurfaces(active.muted,[active.canvas,active.card,active.subtle]);
  const lowContrast=fixInk!==active.ink||fixMuted!==active.muted;
  const activateLook=(look:SavedLook)=>{setCollection("all");setQuery("");void onSave({theme:look.theme,appearance:applyLook(current(),look)});};
  const [name,setName]=useState("");
  const [notice,setNotice]=useState("");
  const [removeId,setRemoveId]=useState<string|null>(null);
  const fileInput=useRef<HTMLInputElement>(null);

  const swatch=(p:Palette)=><span className="appearance-swatch appearance-mini" aria-hidden="true" style={{background:p.canvas,borderColor:p.border,color:p.ink}}><span className="appearance-mini-top" style={{color:p.muted}}><b>日本語</b><i style={{background:p.accent}}/></span><span className="appearance-mini-card" style={{background:p.card,borderColor:p.border}}><b>あ · 文</b><span style={{background:p.subtle}}><i style={{background:p.accent}}/></span></span><span className="appearance-mini-palette"><i style={{background:p.canvas,borderColor:p.border}}/><i style={{background:p.subtle}}/><i style={{background:p.accent}}/></span></span>;
  const reset=()=>{setResetPending(false);void onSave({appearance:withStyle(current(),null),theme:"system"});setNotice(l("Style reset. Saved looks kept.|설정을 초기화했습니다. 저장한 테마는 유지됩니다.|Design zurückgesetzt. Gespeicherte Looks bleiben erhalten."));};
  const exportCurrent=()=>{
    const url=URL.createObjectURL(new Blob([serializeLook(current(),window.studyOptions.read().theme)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="thiepn-japanese-theme.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const importCurrent=async(file:File|undefined)=>{
    if(!file)return;
    try{if(file.size>64000)throw Error("too large");const v=parseLook(await file.text());await onSave({appearance:withStyle(current(),v.style),theme:v.theme});setNotice(l("Theme imported.|테마를 가져왔습니다.|Thema importiert."));}
    catch{setNotice(l("This is not a valid THIEPN Japanese theme file.|올바른 THIEPN Japanese 테마 파일이 아닙니다.|Keine gültige THIEPN-Japanese-Themendatei."));}
    finally{if(fileInput.current)fileInput.current.value="";}
  };
  const settingsSelect=(key:SelectKey)=><label key={key} className="appearance-setting"><span>{l(layoutOptions[key].label)}</span><select aria-label={l(layoutOptions[key].label)} value={appearance[key]} onChange={e=>{if(key==="readingSpacing"||key==="readingMeasure")setPreviewKind("reading");change({...current(),[key]:e.target.value} as Appearance)}}>{layoutOptions[key].options.map(([id,label])=><option key={id} value={id}>{l(label)}</option>)}</select></label>;
  const slider=(key:"scale"|"radius"|"readingScale"|"exerciseScale"|"responseScale",label:string,min:number,max:number,step:number)=><label className="appearance-setting"><span>{l(label)} <output>{Math.round(appearance[key]*100)}%</output></span><input type="range" aria-label={l(label)} min={min} max={max} step={step} value={appearance[key]} onChange={e=>{if(key==="readingScale")setPreviewKind("reading");if(key==="exerciseScale"||key==="responseScale")setPreviewKind("exercise");change({...current(),[key]:Number(e.target.value)})}}/></label>;
  return <section className="appearance-panel" data-testid="appearance-studio" aria-label={l("Appearance Studio|테마 설정|Design-Studio")}>
    <div className="appearance-heading"><div><h2>{l("Appearance Studio|테마 설정|Design-Studio")}</h2></div><button type="button" className="appearance-reset" onClick={()=>setResetPending(x=>!x)}>{l("Reset style|스타일 초기화|Design zurücksetzen")}</button></div>
    {resetPending&&<div className="appearance-reset-confirm" role="group" aria-label={l("Confirm style reset|스타일 초기화 확인|Design zurücksetzen bestätigen")}><p>{l("Restore the original display style? Your saved looks and favorites stay.|기본 스타일로 되돌릴까요? 저장한 테마와 즐겨찾기는 유지됩니다.|Originaldesign wiederherstellen? Looks und Favoriten bleiben erhalten.")}</p><button type="button" className="appearance-reset" onClick={reset}>{l("Confirm reset|초기화 확인|Zurücksetzen bestätigen")}</button><button type="button" className="appearance-reset" onClick={()=>setResetPending(false)}>{l("Cancel|취소|Abbrechen")}</button></div>}
    <div className="appearance-tabbar" role="tablist" aria-label={l("Appearance sections|테마 설정 탭|Designbereiche")}>{tabs.map(([id,label],i)=><button type="button" key={id} id={"appearance-tab-"+id} role="tab" aria-selected={tab===id} aria-controls={"appearance-panel-"+id} tabIndex={tab===id?0:-1} onClick={()=>setTab(id)} onKeyDown={e=>{const next=e.key==="ArrowRight"?(i+1)%tabs.length:e.key==="ArrowLeft"?(i+tabs.length-1)%tabs.length:e.key==="Home"?0:e.key==="End"?tabs.length-1:-1;if(next>=0){e.preventDefault();setTab(tabs[next][0]);document.getElementById("appearance-tab-"+tabs[next][0])?.focus()}}}>{l(label)}{id==="looks"&&appearance.savedLooks.length>0&&<small>{appearance.savedLooks.length}</small>}</button>)}</div>
    <div className="appearance-studio-body"><aside className="appearance-sidebar">
    <div className="appearance-mode" role="group" aria-label={l("Display mode|화면 모드|Anzeigemodus")}>
      {(["light","dark","system"] as const).map(v=><button type="button" key={v} aria-pressed={theme===v} onClick={()=>{setCollection("all");setQuery("");void onSave({theme:v});}}>{displayLabel(v)}</button>)}
    </div>
    <div className="appearance-preview appearance-hero-preview" style={{backgroundColor:active.canvas,color:active.ink,borderColor:active.border,backgroundImage:textureFor(appearance.background,active.accent)}}>
      <div className="appearance-preview-top"><span style={{color:active.muted}}>{l("Live preview|미리보기|Vorschau")}</span><strong>{selected.name}</strong></div>
      <div className="appearance-preview-switch" role="group" aria-label={l("Preview type|미리보기 종류|Vorschautyp")}>{([["lesson","Lesson|학습|Lektion"],["exercise","Exercise|연습|Übung"],["reading","Reading|읽기|Lesen"]] as const).map(([id,label])=><button type="button" key={id} aria-pressed={previewKind===id} onClick={()=>setPreviewKind(id)}>{l(label)}</button>)}</div>
      <article style={{background:active.card,borderColor:active.border,borderRadius:16*appearance.radius,boxShadow:shadowFor(appearance.elevation,edit)}}>
        {previewKind==="exercise"?<><small style={{color:active.muted}}>{l("Translate into Japanese|일본어로 번역|Ins Japanische übersetzen")}</small><h4 className="appearance-exercise-sample" style={{fontSize:24*appearance.exerciseScale}}>{l("I study every day.|매일 공부합니다.|Ich lerne jeden Tag.")}</h4><div className="appearance-response-sample" lang="ja" style={{fontSize:16*appearance.responseScale,background:active.subtle,borderColor:active.border}}>毎日勉強します。</div><span className="appearance-preview-action" style={{background:active.accent,color:contrast("#ffffff",active.accent)>contrast("#000000",active.accent)?"#ffffff":"#000000",borderRadius:10*appearance.radius}}>{l("Check answer|답안 확인|Antwort prüfen")}</span></>:previewKind==="reading"?<><small style={{color:active.muted}}>{l("Reading passage|읽기 지문|Lesetext")}</small><p lang="ja" className="appearance-reading-sample" style={{fontSize:19.2*appearance.readingScale,lineHeight:appearance.readingSpacing==="compact"?1.65:appearance.readingSpacing==="relaxed"?2.35:1.85,maxWidth:appearance.readingMeasure==="focused"?"14em":undefined,color:active.ink}}>朝早く起きて、駅まで歩きました。今日は友達と京都へ行きます。</p></>:<><small style={{color:active.muted}}>{l("Today's lesson|오늘의 학습|Heutige Lektion")} · A2</small>
        <h4 className="appearance-japanese-sample" style={{fontSize:24*appearance.readingScale}}>日本語を勉強しています。</h4>
        <p style={{color:active.muted}}>{l("I'm studying Japanese.|일본어를 공부하고 있어요.|Ich lerne Japanisch.")}</p>
        <div className="appearance-preview-progress"><span style={{background:active.subtle}}><i style={{background:active.accent}}/></span><b>60%</b></div>
        <span className="appearance-preview-action" style={{background:active.accent,color:contrast("#ffffff",active.accent)>contrast("#000000",active.accent)?"#ffffff":"#000000",borderRadius:10*appearance.radius}}>{l("Continue|계속|Weiter")}</span>
      </>}
      </article>
    </div>
    <div className="appearance-status-card"><div><span>{l("Active palette|현재 팔레트|Aktive Palette")}</span><b>{selected.name} · {displayLabel(edit)}</b></div><div><span>{l("Text contrast|텍스트 대비|Textkontrast")}</span><b>{Math.min(contrast(active.ink,active.canvas),contrast(active.ink,active.card),contrast(active.muted,active.canvas),contrast(active.muted,active.card),contrast(active.muted,active.subtle),contrast(active.ink,active.subtle)).toFixed(1)}:1</b></div>{lowContrast&&fixInk&&fixMuted&&<button type="button" className="appearance-reset" onClick={()=>{const a=current();const p=getPalette(a,edit),ink=textForSurfaces(p.ink,[p.canvas,p.card,p.subtle]),muted=textForSurfaces(p.muted,[p.canvas,p.card,p.subtle]);if(ink&&muted)change(setPaletteColor(setPaletteColor(a,edit,"ink",ink),edit,"muted",muted))}}>{l("Improve text contrast|텍스트 대비 개선|Textkontrast verbessern")}</button>}{lowContrast&&(!fixInk||!fixMuted)&&<p role="status">{l("These surfaces need more similar brightness for a single readable text color.|하나의 텍스트 색을 쓰려면 배경 밝기를 비슷하게 맞추세요.|Die Flächen benötigen ähnlichere Helligkeiten für eine gemeinsame lesbare Schriftfarbe.")}</p>}</div>
    {!!appearance.savedLooks.length&&<div className="appearance-quick"><h3>{l("Quick switch|빠른 전환|Schnellwechsel")}</h3>{appearance.savedLooks.slice(0,3).map(look=><button className="appearance-quick-look" type="button" key={look.id} onClick={()=>activateLook(look)}><span style={{background:getPalette(look.style,look.theme==="system"?edit:look.theme).accent}} aria-hidden="true"/>{look.name}</button>)}<button type="button" className="appearance-reset" onClick={()=>setTab("looks")}>{l("Manage looks|테마 관리|Looks verwalten")}</button></div>}
    </aside><div className="appearance-workbench">
    <div id="appearance-panel-themes" role="tabpanel" aria-labelledby="appearance-tab-themes" hidden={tab!=="themes"}>
        <div className="appearance-subheading"><h3>{l("Theme library|테마 모음|Themenbibliothek")}</h3><span className="appearance-current">{selected.name}{theme==="system"?" · "+displayLabel(edit):""}</span></div>
    <div className="appearance-search"><input aria-label={l("Search themes|테마 검색|Themen suchen")} type="search" value={query} placeholder={l("Find a theme…|테마 검색…|Thema finden…")} onChange={e=>setQuery(e.target.value)}/><span role="status">{shown.length}/{presets[edit].length}</span></div>
    <div className="appearance-collections" role="group" aria-label={l("Theme collections|테마 컬렉션|Themensammlungen")}>{([["all","All|전체|Alle"],["classic","Classic|클래식|Klassisch"],["nature","Nature|자연|Natur"],["atmosphere","Atmosphere|분위기|Atmosphäre"],["favorites","Favorites|즐겨찾기|Favoriten"]] as const).map(([id,label])=><button type="button" key={id} aria-pressed={collection===id} onClick={()=>setCollection(id)}>{l(label)}</button>)}</div>
    <div className="appearance-grid" role="group" aria-label={l("Theme library|테마 모음|Themenbibliothek")}>{shown.map(p=><div key={p.id} className="appearance-theme-card"><button type="button" data-testid={"theme-"+p.id} className="appearance-preset" aria-pressed={appearance[edit].preset===p.id} onClick={()=>change(selectPreset(current(),edit,p.id))}>
        {swatch(p.palette)}<span className="appearance-preset-name">{p.name}{appearance[edit].preset===p.id&&<span aria-hidden="true">✓</span>}</span>
      </button><button type="button" className="appearance-favorite" aria-label={l("Favorite theme|즐겨찾기|Lieblingsthema")+" "+p.name} aria-pressed={favoriteIds.includes(p.id)} title={l("Favorite theme|즐겨찾기|Lieblingsthema")+" "+p.name} onClick={()=>change(toggleFavorite(current(),edit,p.id))}>{favoriteIds.includes(p.id)?"★":"☆"}</button></div>)}</div>
    {!shown.length&&<div className="appearance-empty"><p>{l(collection==="favorites"&&!query?"Star any theme to keep it here.|별표를 눌러 테마를 저장하세요.|Markiere ein Thema mit einem Stern.":"No themes match this search.|검색 결과가 없습니다.|Keine passenden Themen.")}</p><button type="button" className="appearance-reset" onClick={()=>{setCollection("all");setQuery("")}}>{l("Show all themes|모든 테마 보기|Alle Themen anzeigen")}</button></div>}
    <label className="appearance-keep-accent"><span>{l("Keep my accent when switching themes|테마를 바꿔도 강조색 유지|Eigenen Akzent beim Wechsel behalten")}</span><input type="checkbox" checked={appearance.keepAccent} onChange={e=>change({...current(),keepAccent:e.target.checked})}/></label>
    {override&&<p className="appearance-hint">{l("Custom accent active. Theme default restores the preset's original color.|직접 선택한 강조색을 사용 중입니다. 테마 기본색을 눌러 원래 색을 사용하세요.|Eigener Akzent aktiv. Themenstandard nutzt die Originalfarbe.")}</p>}
    <div className="appearance-subheading"><h3>{l("Accent color|강조색|Akzentfarbe")}</h3><button type="button" className="appearance-reset" disabled={!override} onClick={()=>change(setPaletteColor(current(),edit,"accent"))}>{l("Theme default|테마 기본색|Themenstandard")}</button></div>
    <div className="appearance-accents" role="group" aria-label={l("Accent colors|강조색|Akzentfarben")}>{accents.map(([label,value])=><button type="button" key={label} title={label} aria-label={label} aria-pressed={active.accent.toLowerCase()===value} onClick={()=>color("accent",value)}><span aria-hidden="true" style={{background:value,color:contrast("#ffffff",value)>contrast("#000000",value)?"#ffffff":"#000000"}}>{active.accent.toLowerCase()===value?"✓":""}</span></button>)}</div>
    <div className="appearance-color-row"><span>{l("Custom accent|직접 선택|Eigener Akzent")}</span><HexEditor label={l("Accent HEX|강조색 HEX|Akzent HEX")} value={active.accent} onChange={v=>color("accent",v)}/><input type="color" aria-label={l("Custom accent|직접 선택|Eigener Akzent")} value={active.accent} onChange={e=>color("accent",e.target.value)}/></div>
    <details className="appearance-custom"><summary>{l("Fine-tune your palette|색상 세부 설정|Palette feinabstimmen")}</summary>
      <div className="appearance-colors">{fields.filter(key=>key!=="accent").map(key=><div key={key} className="appearance-color-row"><span>{l(names[key])}</span><HexEditor label={l(names[key])+" HEX"} value={active[key]} onChange={v=>color(key,v)}/><input type="color" aria-label={l(names[key])} value={active[key]} onChange={e=>color(key,e.target.value)}/></div>)}</div>
      <p className="appearance-contrast" role="status">{contrast(active.ink,active.canvas)<4.5||contrast(active.ink,active.card)<4.5||contrast(active.muted,active.card)<4.5||contrast(active.muted,active.canvas)<4.5?l("Low text contrast. Choose a more readable text color.|글자 대비가 낮습니다. 더 읽기 쉬운 색상을 선택하세요.|Geringer Textkontrast. Wähle eine besser lesbare Farbe."):l("Canvas and card text contrast is at least 4.5:1.|배경과 카드의 텍스트 대비가 4.5:1 이상입니다.|Textkontrast auf Hintergrund und Karten mindestens 4,5:1.")}</p>
      <button type="button" className="appearance-reset" onClick={()=>{const a=current();change({...a,[edit]:{...a[edit],colors:{}}})}}>{l("Reset palette colors|색상 초기화|Palettenfarben zurücksetzen")}</button>
    </details>
    </div><div id="appearance-panel-style" role="tabpanel" aria-labelledby="appearance-tab-style" hidden={tab!=="style"}><details className="appearance-custom" open><summary>{l("Typography & reading|글꼴 및 읽기|Typografie & Lesen")}</summary>
      <div className="appearance-layout">{slider("scale","Text size|글자 크기|Textgröße",.85,1.3,.05)}{settingsSelect("uiFont")}{settingsSelect("japaneseFont")}{slider("readingScale","Japanese passage size|일본어 지문 크기|Japanische Textgröße",.85,1.6,.05)}</div>
    </details>
    <details className="appearance-custom" open><summary>{l("Study readability|학습 가독성|Lesbarkeit beim Lernen")}</summary>
      <div className="appearance-study-presets" role="group" aria-label={l("Study display presets|학습 화면 프리셋|Lernanzeige-Vorlagen")}>{([["Standard|기본|Standard",1,1,1,"default","default"],["Large print|큰 글씨|Große Schrift",1.3,1.35,1.3,"relaxed","focused"],["Compact reader|간결한 읽기|Kompakter Lesemodus",1,.95,1,"compact","default"]] as const).map(([label,exerciseScale,readingScale,responseScale,readingSpacing,readingMeasure])=><button key={label} type="button" className="appearance-reset" aria-pressed={appearance.exerciseScale===exerciseScale&&appearance.readingScale===readingScale&&appearance.responseScale===responseScale&&appearance.readingSpacing===readingSpacing&&appearance.readingMeasure===readingMeasure} onClick={()=>{setPreviewKind("reading");change({...current(),exerciseScale,readingScale,responseScale,readingSpacing,readingMeasure})}}>{l(label)}</button>)}</div>
      <div className="appearance-layout">{slider("exerciseScale","Exercise prompt size|연습 문항 크기|Aufgabentextgröße",.9,1.4,.05)}{slider("responseScale","Answer input size|답안 입력 글자 크기|Antwortschriftgröße",1,1.5,.05)}{settingsSelect("readingSpacing")}{settingsSelect("readingMeasure")}</div>
    </details>
    <details className="appearance-custom" open><summary>{l("Layout & atmosphere|배치 및 분위기|Layout & Atmosphäre")}</summary>
      <div className="appearance-layout">{slider("radius","Corner roundness|모서리 둥글기|Eckenradius",0,2,.25)}{settingsSelect("density")}{settingsSelect("width")}{settingsSelect("elevation")}{settingsSelect("borders")}{settingsSelect("background")}</div>
    </details>
    </div><section id="appearance-panel-looks" role="tabpanel" aria-labelledby="appearance-tab-looks" hidden={tab!=="looks"} className="appearance-saved"><div className="appearance-subheading"><h3>{l("My looks|나만의 테마|Meine Looks")}</h3><small>{appearance.savedLooks.length}/{LOOK_LIMIT}</small></div>
      <p>{l("Save your entire light and dark style, including typography and layout. No study data is included.|라이트·다크 테마와 글꼴, 배치를 함께 저장하세요. 학습 데이터는 포함되지 않습니다.|Speichere Hell- und Dunkeldesign samt Schrift und Layout. Keine Lerndaten enthalten.")}</p>
      <div className="appearance-save-row"><input type="text" aria-label={l("Look name|테마 이름|Look-Name")} placeholder={l("e.g. Midnight study|예: 밤 공부|z. B. Nachtlernen")} maxLength={48} value={name} onChange={e=>setName(e.target.value)}/><button type="button" className="appearance-reset" disabled={!name.trim()||appearance.savedLooks.length>=LOOK_LIMIT} onClick={()=>{change(saveLook(current(),window.studyOptions.read().theme,name,crypto.randomUUID()));setName("");}}>{l("Save current look|현재 테마 저장|Aktuellen Look speichern")}</button></div>
      <div className="appearance-saved-grid">{appearance.savedLooks.map(look=><div className="appearance-saved-card" key={look.id}>{swatch(getPalette(look.style,look.theme==="system"?edit:look.theme))}<strong>{look.name}</strong><small>{displayLabel(look.theme)} · {presets[look.theme==="dark"?"dark":look.theme==="light"?"light":edit].find(p=>p.id===look.style[look.theme==="dark"?"dark":look.theme==="light"?"light":edit].preset)?.name}</small><div><button type="button" className="appearance-reset" onClick={()=>activateLook(look)}>{l("Apply|적용|Anwenden")}</button><button type="button" className="appearance-reset" onClick={()=>{setRename({id:look.id,name:look.name});setUpdateId(null);setRemoveId(null)}}>{l("Rename|이름 변경|Umbenennen")}</button><button type="button" className="appearance-reset" onClick={()=>{setUpdateId(look.id);setRename(null);setRemoveId(null)}}>{l("Update from current|현재 설정으로 갱신|Mit aktuellem Design aktualisieren")}</button><button type="button" className="appearance-reset" onClick={()=>setRemoveId(removeId===look.id?null:look.id)}>{l("Remove|삭제|Entfernen")}</button></div>{rename?.id===look.id&&<div className="appearance-confirm"><input aria-label={l("New look name|새 테마 이름|Neuer Look-Name")} maxLength={48} value={rename.name} onChange={e=>setRename({...rename,name:e.target.value})}/><button type="button" className="appearance-reset" disabled={!rename.name.trim()} onClick={()=>{change(renameLook(current(),look.id,rename.name));setRename(null)}}>{l("Save name|이름 저장|Name speichern")}</button><button type="button" className="appearance-reset" onClick={()=>setRename(null)}>{l("Cancel|취소|Abbrechen")}</button></div>}{updateId===look.id&&<div className="appearance-confirm"><p>{l("Replace this look with the current appearance?|이 테마를 현재 설정으로 교체할까요?|Diesen Look mit dem aktuellen Design ersetzen?")}</p><button type="button" className="appearance-reset" onClick={()=>{change(updateLook(current(),look.id,window.studyOptions.read().theme));setUpdateId(null)}}>{l("Confirm update|갱신 확인|Aktualisierung bestätigen")}</button><button type="button" className="appearance-reset" onClick={()=>setUpdateId(null)}>{l("Cancel|취소|Abbrechen")}</button></div>}{removeId===look.id&&<div role="group" className="appearance-confirm"><button type="button" className="appearance-reset" onClick={()=>{const a=current();change({...a,savedLooks:a.savedLooks.filter(x=>x.id!==look.id)});setRemoveId(null)}}>{l("Confirm remove|삭제 확인|Entfernen bestätigen")}</button><button type="button" className="appearance-reset" onClick={()=>setRemoveId(null)}>{l("Cancel|취소|Abbrechen")}</button></div>}</div>)}</div>
      <div className="appearance-transfer"><button type="button" className="appearance-reset" onClick={exportCurrent}>{l("Export theme|테마 내보내기|Thema exportieren")}</button><button type="button" className="appearance-reset" onClick={()=>fileInput.current?.click()}>{l("Import theme|테마 가져오기|Thema importieren")}</button><input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={e=>void importCurrent(e.target.files?.[0])}/></div>
    </section>
    </div></div>
    {notice&&<p role="status" className="appearance-notice">{notice}</p>}
  </section>;
}
function textureFor(background:AppearanceStyle["background"],accent:string){switch(background){
 case "glow":return `radial-gradient(ellipse at 18% 0%, ${accent}26, transparent 72%),radial-gradient(ellipse at 100% 85%, ${accent}18, transparent 64%)`;
 case "dots":return `radial-gradient(${accent}25 1px, transparent 1px)`;
 case "grid":return `linear-gradient(${accent}18 1px,transparent 1px),linear-gradient(90deg,${accent}18 1px,transparent 1px)`;
 case "washi":return `repeating-linear-gradient(35deg,transparent 0 5px,${accent}0d 5px 6px)`;
 default:return "none";
}}
function shadowFor(elevation:AppearanceStyle["elevation"],mode:Mode){const color=mode==="dark"?"#0008":"#16263724";return elevation==="flat"?"none":elevation==="raised"?`0 8px 24px ${color}`:elevation==="soft"?`0 3px 12px ${color}`:undefined;}
