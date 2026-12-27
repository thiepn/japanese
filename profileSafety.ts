import {normalizeAppearance,type Appearance, type Mode, type Color} from "./Appearance";

// Apply only user-edited settings to the latest durable profile. Untouched
// fields and the other mode's palette must survive writes from older tabs.
export function mergeAppearanceChanges(durable:unknown,before:Appearance,after:Appearance):Appearance {
  const next=normalizeAppearance(durable);
  for(const mode of ["light","dark"] as Mode[]){
    if(before[mode].preset!==after[mode].preset){
      next[mode]={preset:after[mode].preset,colors:{...after[mode].colors}};
      continue;
    }
    // An explicit surface/palette edit uses the palette currently shown. If
    // another tab changed the preset, retain that preset and merge only fields.
    for(const key of new Set([...Object.keys(before[mode].colors),...Object.keys(after[mode].colors)]) as Set<Color>){
      if(before[mode].colors[key]===after[mode].colors[key])continue;
      const value=after[mode].colors[key];
      if(value===undefined)delete next[mode].colors[key];else next[mode].colors[key]=value;
    }
  }
  if(before.scale!==after.scale)next.scale=after.scale;
  if(before.radius!==after.radius)next.radius=after.radius;
  if(before.density!==after.density)next.density=after.density;
  return next;
}
export function mergeProfile<T extends {appearance:Appearance}>(durable:Partial<T>|undefined,defaults:T,patch:Partial<T>,before?:Appearance):T{
  const next={...defaults,...durable,...patch};
  if(patch.appearance&&before&&durable?.appearance)next.appearance=mergeAppearanceChanges(durable.appearance,before,patch.appearance);
  return next;
}
