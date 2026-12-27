import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {nativeWords,levels,wordPack,findNativeWord,nativeWordUrl,verifiedAudio} from './k/src/services/nativeWordAudio';
test('all 2980 native recordings match exact course form, reading and id',()=>{
 const counts=[444,249,616,800,871];
 assert.equal(nativeWords.length,2980);
 assert.equal(new Set(nativeWords.map(w=>w.file)).size,2980);
 for(const [i,level] of levels.entries()){
  const course=JSON.parse(readFileSync('k/public/data/vocab-'+level.toLowerCase()+'.json','utf8'));
  const entries=new Map(course.map((w:any)=>[w.id,w]));
  assert.equal(wordPack(level).length,counts[i]);
  for(const w of wordPack(level)){
   const entry:any=entries.get(w.id);assert.ok(entry);
   assert.equal(w.form,entry.primaryForm);assert.equal(w.reading,entry.primaryReading);
   assert.equal(findNativeWord(w.form,w.reading)?.id,w.id);
   assert.equal(findNativeWord(w.form),undefined);
   assert.equal(findNativeWord(w.form,w.reading+'違'),undefined);
   assert.ok(w.bytes>0);assert.match(w.hash,/^[A-Za-z0-9+/]{43}=$/);
   assert.equal(new URL(nativeWordUrl(w)).origin,'https://media.kanjialive.com');
  }
 }
});
test('byte integrity checks accept exact data and reject changed content or lengths',async()=>{
 const data=new Uint8Array([1,2,3,4]);
 const word={...nativeWords[0],bytes:data.length,hash:createHash('sha256').update(data).digest('base64')};
 assert.equal((await verifiedAudio(word,new Response(data))).size,4);
 await assert.rejects(verifiedAudio(word,new Response(new Uint8Array([1,2,3,5]))),/checksum/);
 await assert.rejects(verifiedAudio(word,new Response(new Uint8Array([1]))),/size/);
 await assert.rejects(verifiedAudio(word,new Response(null,{status:404})),/unavailable/);
});
