import {test} from "node:test";
import assert from "node:assert/strict";
import {applyAppearance,getPalette,normalizeAppearance,presets,resolvedMode,selectPreset,setPaletteColor,accents,contrast,saveLook,applyLook,serializeLook,parseLook,LOOK_LIMIT} from "./Appearance";

test("all preset IDs remain selectable with independent light and dark accents",()=>{
  let a=normalizeAppearance(null);
  for(const mode of ["light","dark"] as const){
    a=setPaletteColor(a,mode,"accent","#EC4899");
    for(const p of presets[mode]){
      a=selectPreset(a,mode,p.id);
      assert.equal(getPalette(a,mode).canvas,p.palette.canvas);
      assert.equal(getPalette(a,mode).accent,"#ec4899");
    }
    a=setPaletteColor(a,mode,"accent");
    assert.equal(getPalette(a,mode).accent,presets[mode].at(-1)!.palette.accent);
  }
  assert.equal(a.light.preset,presets.light.at(-1)!.id);
  assert.equal(a.dark.preset,presets.dark.at(-1)!.id);
});
test("custom colors persist independently and same preset does not reset them",()=>{
  let a=normalizeAppearance({dark:{preset:"amoled",colors:{card:"#222222",accent:"#000000"}},light:{preset:"paper",colors:{accent:"#00aabb"}}});
  a=selectPreset(a,"dark","amoled");
  assert.equal(getPalette(a,"dark").card,"#222222");
  a=selectPreset(a,"dark","midnight");
  assert.equal(getPalette(a,"dark").card,"#111b2b");
  assert.equal(getPalette(a,"dark").accent,"#000000");
  assert.equal(getPalette(a,"light").accent,"#00aabb");
  assert.deepEqual(normalizeAppearance(JSON.parse(JSON.stringify(a))),a);
});
test("invalid values normalize and cannot corrupt the active palette",()=>{
  const a=normalizeAppearance({light:{preset:"nonexistent",colors:{canvas:"red",accent:"#123456"}},scale:9,radius:-2,density:"bad"});
  assert.equal(a.light.preset,"original");
  assert.equal(getPalette(a,"light").canvas,"#f6f6f2");
  assert.equal(a.scale,1.3);assert.equal(a.radius,0);assert.equal(a.density,"comfortable");
  assert.equal(setPaletteColor(a,"light","accent","oops"),a);
});
test("applying themes updates root class and removes stale surface/accent overrides",()=>{
  const vars=new Map<string,string>(), classes=new Set<string>(),attrs=new Set<string>();
  const root={dataset:{} as Record<string,string>,style:{colorScheme:"",setProperty:(k:string,v:string)=>vars.set(k,v),removeProperty:(k:string)=>vars.delete(k)},classList:{toggle:(k:string,on:boolean)=>on?classes.add(k):classes.delete(k)},toggleAttribute:(k:string,on:boolean)=>on?attrs.add(k):attrs.delete(k),hasAttribute:(k:string)=>attrs.has(k)};
  const orig=globalThis.document;
  Object.defineProperty(globalThis,"document",{value:{documentElement:root},configurable:true});
  try {
    let a=normalizeAppearance({dark:{preset:"midnight",colors:{accent:"#ec4899"}},light:{preset:"paper",colors:{accent:"#00aabb"}}});
    applyAppearance(a,"dark");
    assert(classes.has("dark"));assert.equal(root.style.colorScheme,"dark");
    assert.equal(vars.get("--paper"),"#080e19");assert.equal(vars.get("--appearance-accent"),"#ec4899");
    applyAppearance(a,"light");
    assert(!classes.has("dark"));assert.equal(root.dataset.appearanceMode,"light");
    assert.equal(vars.get("--paper"),"#f7f2e8");assert.equal(vars.get("--appearance-accent"),"#00aabb");
    a=normalizeAppearance(null);applyAppearance(a,"light");
    assert(!attrs.has("data-appearance-accent"));assert(!vars.has("--paper"));assert(!vars.has("--accent-indigo-hover"));assert(!vars.has("--color-gray-950"));
    applyAppearance(a,"dark");assert.equal(vars.get("--paper"),"#000000");assert.equal(vars.get("--color-zinc-950"),"#000000");assert.equal(vars.get("--appearance-radius"),"16px");
  } finally { Object.defineProperty(globalThis,"document",{value:orig,configurable:true}); }
});
test("system follows current OS without overwriting explicit mode",()=>{
  let dark=true;const original=globalThis.matchMedia;
  Object.defineProperty(globalThis,"matchMedia",{value:()=>({matches:dark}),configurable:true});
  try {assert.equal(resolvedMode("system"),"dark");assert.equal(resolvedMode("light"),"light");dark=false;assert.equal(resolvedMode("system"),"light");assert.equal(resolvedMode("dark"),"dark");}
  finally {Object.defineProperty(globalThis,"matchMedia",{value:original,configurable:true});}
});

test("curated palettes have unique IDs and readable primary and secondary text on card and canvas",()=>{
 assert.equal(presets.light.length,18);assert.equal(presets.dark.length,18);assert.equal(accents.length,36);
 for(const mode of ["light","dark"] as const){assert.equal(new Set(presets[mode].map(x=>x.id)).size,18);for(const p of presets[mode]){for(const bg of [p.palette.canvas,p.palette.card])for(const ink of [p.palette.ink,p.palette.muted])assert.ok(contrast(ink,bg)>=4.5,p.id+" "+contrast(ink,bg));}}
 assert.equal(presets.dark.filter(x=>x.palette.canvas==="#000000").length,6);
});
test("legacy preferences retain original layout and invalid style settings are bounded",()=>{
 const a=normalizeAppearance({dark:{preset:"amoled",colors:{accent:"#123456"}},scale:1.15,uiFont:"bad",japaneseFont:"bad",readingScale:20,width:"bad",background:"bad",elevation:"bad",borders:"bad"});
 assert.equal(a.scale,1.15);assert.equal(a.dark.colors.accent,"#123456");
 assert.equal(a.uiFont,"default");assert.equal(a.japaneseFont,"default");assert.equal(a.readingScale,1.6);assert.equal(a.width,"default");assert.equal(a.background,"plain");assert.equal(a.elevation,"default");assert.equal(a.borders,"default");
 assert.equal(a.savedLooks.length,0);
});
test("save, switch, and restore a full look without losing other looks; bounded library and theme-only transfer",()=>{
 let a=normalizeAppearance({dark:{preset:"neon-black"},light:{preset:"kyoto"},uiFont:"editorial",japaneseFont:"mincho",readingScale:1.4,width:"wide",background:"glow"});
 a=saveLook(a,"dark","Night reader","first");
 const saved=a.savedLooks[0];
 a=saveLook(normalizeAppearance({...a,width:"focus",background:"dots"}),"light","Day reader","second");
 const restored=applyLook(a,saved);
 assert.equal(restored.width,"wide");assert.equal(restored.background,"glow");assert.equal(restored.japaneseFont,"mincho");
 assert.equal(restored.light.preset,"kyoto");assert.equal(restored.dark.preset,"neon-black");assert.equal(restored.savedLooks.length,2);
 const transfer=parseLook(serializeLook(restored,"dark"));assert.deepEqual(transfer.style,saved.style);assert.equal(transfer.theme,"dark");assert.ok(!("savedLooks" in transfer.style));
 assert.throws(()=>parseLook('{"format":"other"}'));assert.throws(()=>parseLook(" ".repeat(64001)));
 for(let i=0;i<20;i++)a=saveLook(a,"system","Look "+i,"id-"+i);
 assert.equal(a.savedLooks.length,LOOK_LIMIT);assert.deepEqual(normalizeAppearance(JSON.parse(JSON.stringify(a))),a);
});
