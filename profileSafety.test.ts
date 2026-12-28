import assert from "node:assert/strict";
import {test} from "node:test";
import {normalizeAppearance,setPaletteColor,selectPreset,saveLook,toggleFavorite,renameLook,updateLook} from "./Appearance";
import {mergeProfile} from "./profileSafety";
test("stale tab language or audio save cannot reset appearance",()=>{
 const base={appearance:normalizeAppearance(null),theme:"system",uiLanguage:"en",voiceURI:""};
 const fresh={...base,theme:"dark",appearance:selectPreset(base.appearance,"dark","midnight")};
 const merged=mergeProfile(fresh,base,{uiLanguage:"de"});
 assert.equal(merged.theme,"dark");assert.equal(merged.appearance.dark.preset,"midnight");assert.equal(merged.uiLanguage,"de");
});
test("editing one accent leaves other tab's changed mode and layout intact",()=>{
 const base={appearance:normalizeAppearance(null),theme:"system"};
 const fresh={...base,appearance:{...setPaletteColor(base.appearance,"dark","accent","#ff0000"),scale:1.2}};
 const changed=setPaletteColor(base.appearance,"light","accent","#123456");
 const merged=mergeProfile(fresh,base,{appearance:changed},base.appearance);
 assert.equal(merged.appearance.dark.colors.accent,"#ff0000");assert.equal(merged.appearance.light.colors.accent,"#123456");assert.equal(merged.appearance.scale,1.2);
});
test("explicit reset can restore the full default palette; old snapshots cannot reset unrelated values",()=>{
 const base={appearance:normalizeAppearance(null),theme:"system",uiLanguage:"en"};
 const fresh={...base,theme:"dark",uiLanguage:"ko",appearance:setPaletteColor(base.appearance,"dark","accent","#ff0000")};
 const reset=mergeProfile(fresh,base,{appearance:base.appearance,theme:"system"});
 assert.deepEqual(reset.appearance,base.appearance);assert.equal(reset.uiLanguage,"ko");assert.equal(reset.theme,"system");
});

test("independent advanced settings and saved look changes merge across tabs",()=>{
 const base={appearance:normalizeAppearance(null),theme:"system"};
 const fresh={...base,appearance:saveLook({...base.appearance,width:"wide"},"dark","A","a")};
 const changed=saveLook({...base.appearance,background:"dots",japaneseFont:"mincho"},"light","B","b");
 const merged=mergeProfile(fresh,base,{appearance:changed},base.appearance);
 assert.equal(merged.appearance.width,"wide");assert.equal(merged.appearance.background,"dots");assert.equal(merged.appearance.japaneseFont,"mincho");assert.deepEqual(new Set(merged.appearance.savedLooks.map(x=>x.id)),new Set(["a","b"]));
 const removed=mergeProfile(merged,base,{appearance:{...fresh.appearance,savedLooks:[]}},fresh.appearance);
 assert.deepEqual(removed.appearance.savedLooks.map(x=>x.id),["b"]);
});

test("stale independent favorite edits and accent policy merge without replacing either mode",()=>{
 const base={appearance:normalizeAppearance(null),theme:"system"};
 const a=toggleFavorite(base.appearance,"dark","neon-black"),b=toggleFavorite(base.appearance,"light","kyoto");
 const merged=mergeProfile({...base,appearance:a},base,{appearance:{...b,keepAccent:false}},base.appearance);
 assert.deepEqual(merged.appearance.favorites,{dark:["neon-black"],light:["kyoto"]});assert.equal(merged.appearance.keepAccent,false);
 const removed=mergeProfile(merged,base,{appearance:toggleFavorite(a,"dark","neon-black")},a);
 assert.deepEqual(removed.appearance.favorites,{dark:[],light:["kyoto"]});assert.equal(removed.appearance.keepAccent,false);
});

test("renaming and replacing the same saved look merge while a deleted look cannot reappear",()=>{
 const base={appearance:saveLook(normalizeAppearance(null),"light","Reader","reader"),theme:"light"};
 const newer={...base,appearance:renameLook(base.appearance,"reader","Night reader")};
 const changed=updateLook({...base.appearance,width:"wide"},"reader","dark");
 const combined=mergeProfile(newer,base,{appearance:changed},base.appearance);
 assert.equal(combined.appearance.savedLooks[0].name,"Night reader");assert.equal(combined.appearance.savedLooks[0].style.width,"wide");assert.equal(combined.appearance.savedLooks[0].theme,"dark");
 const deleted={...base,appearance:{...base.appearance,savedLooks:[]}};
 const stale=mergeProfile(deleted,base,{appearance:changed},base.appearance);assert.equal(stale.appearance.savedLooks.length,0);
});

test("concurrent study readability edits preserve independently changed preferences",()=>{
 const base={appearance:normalizeAppearance(null),theme:"system"};
 const fresh={...base,appearance:{...base.appearance,exerciseScale:1.3,readingSpacing:"relaxed" as const}};
 const merged=mergeProfile(fresh,base,{appearance:{...base.appearance,responseScale:1.4,readingMeasure:"focused"}},base.appearance);
 assert.equal(merged.appearance.exerciseScale,1.3);assert.equal(merged.appearance.responseScale,1.4);
 assert.equal(merged.appearance.readingSpacing,"relaxed");assert.equal(merged.appearance.readingMeasure,"focused");
});
