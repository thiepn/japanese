import {test} from 'node:test';import assert from 'node:assert/strict';
import {exportVocabToCsv,parseDelimitedPreview,parseVocabImportWithMapping} from './backup';
const mapping={formCol:0,readingCol:1,enCol:2,koCol:3,notesCol:4,tagsCol:5,skipHeader:false},empty=new Map<string,string>();
test('exported CSV roundtrips quoted commas, escaped quotes, newlines, header and tags',()=>{
 const source={form:'監査語',reading:'かんさご',en:'hello, "world"',ko:'검사',notes:'line one\nline two',tags:['a','b'],level:'reference'};
 const csv=exportVocabToCsv([source]);const preview=parseDelimitedPreview(csv);
 assert.equal(preview.rows[1][2],source.en);assert.equal(preview.rows[1][4],source.notes);
 const rows=parseVocabImportWithMapping(csv,mapping,empty,new Set());
 assert.equal(rows.length,1);for(const key of ['form','reading','en','ko','notes','tags'] as const)assert.deepEqual(rows[0][key],source[key]);assert.equal(rows[0].error,undefined);
});
test('JSON advertised import accepts entries and preserves array meanings',()=>{
 const rows=parseVocabImportWithMapping(JSON.stringify({entries:[{primaryForm:'監査語',primaryReading:'かんさご',en:['one','two'],notes:'note',tags:['a']},{form:'監査語',en:'repeat'}]}),mapping,empty,new Set());
 assert.equal(rows.length,2);assert.equal(rows[0].form,'監査語');assert.equal(rows[0].en,'one; two');assert.equal(rows[0].isDuplicate,false);assert.equal(rows[1].isDuplicate,true);
});
test('invalid first row does not suppress later valid row; markup sanitized',()=>{
 const rows=parseVocabImportWithMapping('監査語,かんさご,\n監査語,かんさご,word <img src=x onerror=alert(1)>',mapping,empty,new Set());
 assert.ok(rows[0].error);assert.equal(rows[1].isDuplicate,false);assert.equal(rows[1].en,'word');
});
test('malformed JSON and malformed quote cannot silently produce a valid row',()=>{
 assert.ok(parseVocabImportWithMapping('[{"form":',mapping,empty,new Set()).every(x=>x.error));
 assert.ok(parseVocabImportWithMapping('監査語,かんさご,"unterminated',mapping,empty,new Set()).every(x=>x.error));
});

import {createInMemoryKotobaRepository} from '../storage/repository';
import {createNewMemoryTarget} from './fsrsEngine';
test('atomic import retains both deck memberships and existing scheduler target, rejects duplicate and invalid deck',async()=>{
 const repo=createInMemoryKotobaRepository();
 const mk=(id:string,primaryForm:string)=>({id,primaryForm,primaryReading:'かんさ',en:['audit'],ko:[],tags:[],createdAt:'2026-01-01T00:00:00Z'});
 const a=mk('custom:a','監査語一'),b=mk('custom:b','監査語二');
 const target=createNewMemoryTarget({entityType:'lexeme',entityId:'lex:old',ability:'vocab-meaning',senseIndex:0});
 await repo.upsertMemoryTarget(target);
 const newTarget=createNewMemoryTarget({entityType:'lexeme',entityId:a.id,ability:'vocab-meaning',senseIndex:0});
 const result=await repo.commitVocabularyImport({deckId:'deck-inbox',canonicalIds:['lex:old','lex:old'],customEntries:[a,b,mk('custom:c',a.primaryForm)],targets:[newTarget,{...target,revision:99}]});
 assert.deepEqual(result.deck.itemIds,['lex:old',a.id,b.id]);assert.equal(result.customEntries.length,2);
 const snapshot=await repo.loadFullState();assert.deepEqual(snapshot.memoryTargets.find(t=>t.id===target.id),target);
 assert.equal(snapshot.memoryTargets.length,2);assert.equal(snapshot.customVocab.length,2);
 await assert.rejects(()=>repo.commitVocabularyImport({deckId:'missing',canonicalIds:[],customEntries:[mk('custom:d','違う')],targets:[]}));
 assert.deepEqual(await repo.loadFullState(),snapshot);
});
