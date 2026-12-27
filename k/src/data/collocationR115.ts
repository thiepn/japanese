import raw from './contextR115.json';
import corrections from './collocationCorrectionsR115.json';
import type {CollocationCatalogItem,CollocationItem,IntelligencePack,LexicalEntry,V4CollocationPack} from '../types/content';
export const naturalUsageBank=raw;
export const naturalUsageIds=new Set(raw.map(r=>r.id));
const byWord=new Map<string,typeof raw>();
for(const item of raw){const entries=byWord.get(item.lexemeId)??[];entries.push(item);byWord.set(item.lexemeId,entries);}
export const usageForLexeme=(id:string)=>byWord.get(id)??[];
const excluded=new Map(corrections.exclusions.map(x=>[x.lexemeId,new Set(x.phrases)]));
const fixes=new Map(corrections.corrections.map(x=>[x.lexemeId+'|'+x.ja,x]));
const noteFields=(fix:typeof corrections.corrections[number])=>fix.naturalnessNoteEn?{naturalnessNoteEn:fix.naturalnessNoteEn,naturalnessNoteKo:fix.naturalnessNoteKo,naturalnessNoteDe:fix.naturalnessNoteDe}:{};
const isExcluded=(wordId:string,ja:string)=>excluded.get(wordId)?.has(ja)??false;
export function applyNaturalCollocations(e:LexicalEntry):LexicalEntry{
 const usage=usageForLexeme(e.id),removals=excluded.get(e.id);
 if(!usage.length&&!removals&&!corrections.corrections.some(c=>c.lexemeId===e.id))return e;
 const merged=new Map<string,CollocationItem>();
 for(const c of e.collocations??[]){if(isExcluded(e.id,c.ja))continue;const fix=fixes.get(e.id+'|'+c.ja);merged.set(c.ja,fix?{...c,en:fix.en,ko:fix.ko,senseIndex:fix.senseIndex,...noteFields(fix)}:c);}
 for(const u of usage){if(!e.senses.some(s=>s.index===u.senseIndex))continue;merged.set(u.collocation,{ja:u.collocation,reading:u.collocationReading,en:u.collocationMeaning.en,ko:u.collocationMeaning.ko,de:u.collocationMeaning.de,senseIndex:u.senseIndex,category:'contextual-usage',register:u.register as CollocationItem['register'],source:'kotoba-curated',exampleJa:u.model,exampleEn:u.translation.en,exampleKo:u.translation.ko,exampleDe:u.translation.de,naturalnessNoteEn:u.explanation.en,naturalnessNoteKo:u.explanation.ko,naturalnessNoteDe:u.explanation.de});}
 return {...e,collocations:[...merged.values()]};
}
const catalogItems:CollocationCatalogItem[]=raw.map(u=>({id:'col-r115:'+u.id,headword:u.lemma,headwordId:u.lexemeId,level:u.level as CollocationCatalogItem['level'],ja:u.collocation,reading:u.collocationReading,en:u.collocationMeaning.en,ko:u.collocationMeaning.ko,de:u.collocationMeaning.de,senseIndex:u.senseIndex,category:'contextual-usage',register:u.register as CollocationCatalogItem['register'],source:'kotoba-curated',exampleJa:u.model,exampleEn:u.translation.en,exampleKo:u.translation.ko,exampleDe:u.translation.de,naturalnessNoteEn:u.explanation.en,naturalnessNoteKo:u.explanation.ko,naturalnessNoteDe:u.explanation.de}));
export function applyCatalog(items:CollocationCatalogItem[]):CollocationCatalogItem[]{
 const result=new Map<string,CollocationCatalogItem>();
 for(const c of items){if(isExcluded(c.headwordId,c.ja))continue;const fix=fixes.get(c.headwordId+'|'+c.ja);result.set(c.headwordId+'|'+c.ja,fix?{...c,en:fix.en,ko:fix.ko,...noteFields(fix)}:c);}
 for(const u of catalogItems){const key=u.headwordId+'|'+u.ja;const previous=result.get(key);result.set(key,previous?{...previous,...u,id:previous.id}:u);}
 return [...result.values()];
}
export function enrichCollocationPack(pack:V4CollocationPack):V4CollocationPack{
 const items=applyCatalog(pack.items);const attestedCount=items.filter(c=>c.source==='tatoeba-attested').length;
 return {...pack,items,totalCount:items.length,attestedCount,curatedCount:items.length-attestedCount};
}
export function enrichIntelligence(pack:IntelligencePack):IntelligencePack{return {...pack,collocationCatalog:applyCatalog(pack.collocationCatalog)};}
