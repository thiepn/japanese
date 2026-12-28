import {normalizeAppearance,styleKeys,type Appearance, type Mode, type Color} from "./Appearance";

// Apply only user-edited settings to the latest durable profile. Untouched
// fields and the other mode's palette must survive writes from older tabs.
export function mergeAppearanceChanges(durable:unknown,before:Appearance,after:Appearance):Appearance {
  const next=normalizeAppearance(durable);
  for(const mode of ["light","dark"] as Mode[]){
    const was=new Set(before.favorites[mode]),now=new Set(after.favorites[mode]);
    next.favorites[mode]=[...new Set([...next.favorites[mode].filter(id=>!was.has(id)||now.has(id)),...after.favorites[mode].filter(id=>!was.has(id))])];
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
  if(before.keepAccent!==after.keepAccent)next.keepAccent=after.keepAccent;
  for(const key of styleKeys)if(before[key]!==after[key])Object.assign(next,{[key]:after[key]});
  const prior=new Map(before.savedLooks.map(x=>[x.id,x])),updated=new Map(after.savedLooks.map(x=>[x.id,x]));
  const removed=new Set([...prior.keys()].filter(id=>!updated.has(id)));
  const live=new Map(next.savedLooks.map(x=>[x.id,x]));
  const changes=after.savedLooks.filter(x=>JSON.stringify(prior.get(x.id))!==JSON.stringify(x)&&(!prior.has(x.id)||live.has(x.id))).map(x=>{
    const old=prior.get(x.id),latest=live.get(x.id);
    if(!old||!latest)return x;
    return {...latest,name:old.name===x.name?latest.name:x.name,theme:old.theme===x.theme?latest.theme:x.theme,style:JSON.stringify(old.style)===JSON.stringify(x.style)?latest.style:x.style};
  });
  const changedIds=new Set(changes.map(x=>x.id));
  next.savedLooks=[...changes,...next.savedLooks.filter(x=>!removed.has(x.id)&&!changedIds.has(x.id))];
  return normalizeAppearance(next);
}
export function mergeProfile<T extends {appearance:Appearance}>(durable:Partial<T>|undefined,defaults:T,patch:Partial<T>,before?:Appearance):T{
  const next={...defaults,...durable,...patch};
  if(patch.appearance&&before&&durable?.appearance)next.appearance=mergeAppearanceChanges(durable.appearance,before,patch.appearance);
  return next;
}
