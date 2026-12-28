import {practiceEntries} from './practiceCatalogData';
export const shortcutsKey='thiepn:study-shortcuts:v1';
export const academyShortcuts=[
 {id:'learn-kana',glyph:'あ',title:'Kana Academy|가나 아카데미|Kana-Akademie',href:'/?module=foundations&section=course#academy'},
 {id:'learn-vocabulary',glyph:'言',title:'Vocabulary Academy|어휘 아카데미|Wortschatzakademie',href:'/?module=kotoba&section=vocabulary'},
 {id:'learn-kanji',glyph:'字',title:'Kanji Academy|한자 아카데미|Kanji-Akademie',href:'/?module=kotoba&section=kanji'},
 {id:'learn-grammar',glyph:'文',title:'Grammar Academy|문법 아카데미|Grammatikakademie',href:'/?module=bunshou&section=grammar'},
 {id:'learn-sentences',glyph:'話',title:'Sentence Academy|문장 아카데미|Satzakademie',href:'/?module=bunshou&section=sentences'},
 {id:'learn-reading',glyph:'読',title:'Reading Academy|독해 아카데미|Leseakademie',href:'/?module=bunshou&section=reading'},
 {id:'dictionary',glyph:'辞',title:'Dictionary|사전|Wörterbuch',href:'/?module=kotoba&section=dictionary'},
];
export const studyShortcuts=[...academyShortcuts,...practiceEntries];
const ids=new Set(studyShortcuts.map(x=>x.id));
export type Shortcuts={pinned:string[];recent:string[]};
export const maxPins=8,maxRecent=6;
export function normalizeShortcuts(raw:unknown):Shortcuts {
 const data=raw&&typeof raw==='object'?raw as Partial<Shortcuts>:{};
 const valid=(value:unknown,limit:number)=>Array.isArray(value)?[...new Set(value.filter(x=>typeof x==='string'&&ids.has(x)))].slice(0,limit):[];
 return {pinned:valid(data.pinned,maxPins),recent:valid(data.recent,maxRecent)};
}
export function shortcutForPath(path:string){
 const current=new URL(path,'https://app.invalid');
 if(current.pathname!=='/'||!current.searchParams.has('module'))return undefined;
 // Never save private queries, specific answers, session IDs or assessment content.
 // Canonical destinations only, with exact matching of all route selectors.
 const selectors=['module','section','tab','natural','writing','extended','lab','depth','shadowing','pragmatics','responseMode','journeys','minutes','assess','source','rescue','retell'];
 // Reading or practice submodes need their canonical qualifiers to match.
 return studyShortcuts.find(item=>{
  const target=new URL(item.href,'https://app.invalid');
  return selectors.every(k=>target.searchParams.get(k)===current.searchParams.get(k))&&
   (!target.hash||target.hash===current.hash);
 });
}
export function recordShortcut(state:Shortcuts,id:string):Shortcuts {
 return ids.has(id)?normalizeShortcuts({...state,recent:[id,...state.recent]}):state;
}
export function toggleShortcut(state:Shortcuts,id:string):Shortcuts {
 if(!ids.has(id))return state;
 if(state.pinned.includes(id))return {...state,pinned:state.pinned.filter(x=>x!==id)};
 if(state.pinned.length>=maxPins)return state;
 return {...state,pinned:[...state.pinned,id]};
}
export function readShortcuts():Shortcuts {
 try{return normalizeShortcuts(JSON.parse(localStorage.getItem(shortcutsKey)||'null'));}catch{return normalizeShortcuts(null);}
}
export function saveShortcuts(state:Shortcuts) {
 localStorage.setItem(shortcutsKey,JSON.stringify(normalizeShortcuts(state)));
 window.dispatchEvent(new Event('study-shortcuts-change'));
}
export function recordStudyVisit(path:string) {
 const entry=shortcutForPath(path);
 if(!entry)return;
 try{const state=readShortcuts();if(state.recent[0]!==entry.id)saveShortcuts(recordShortcut(state,entry.id));}catch{/* Nonessential navigation history must not prevent studying. */}
}
