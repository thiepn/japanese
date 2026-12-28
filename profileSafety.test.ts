import assert from "node:assert/strict";
import {test} from "node:test";
import {normalizeAppearance,setPaletteColor,selectPreset,saveLook} from "./Appearance";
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
