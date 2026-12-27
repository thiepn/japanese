import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {inspectOffline,parseOfflineIndex} from './offlineInstall';
import {parseListeningManifest,downloadListeningPack,packInstalled,removeListeningPack,spokenTurn,type ListeningPack} from './b/src/utils/nativeListening';

const origin='https://japanese.example';
const absolute=(p:string)=>new URL(p,origin).href;
const digest=(value:string)=>createHash('sha256').update(value).digest('hex');
class MemoryCache {
 data=new Map<string,Response>();
 async put(k:string,r:Response){this.data.set(absolute(k),r.clone());}
 async match(k:string,o?:{ignoreSearch:boolean}){const find=o?.ignoreSearch?[...this.data.keys()].find(x=>x.split('?')[0]===absolute(k).split('?')[0]):absolute(k);return find?this.data.get(find)?.clone():undefined;}
 async delete(k:string){return this.data.delete(absolute(k));}
 async keys(){return [...this.data.keys()].map(url=>new Request(url));}
}
const names=new Map<string,MemoryCache>();
const storage={keys:async()=>[...names.keys()],open:async(n:string)=>{if(!names.has(n))names.set(n,new MemoryCache());return names.get(n)!;},delete:async(n:string)=>names.delete(n)};
Object.defineProperty(globalThis,'caches',{value:storage,configurable:true});
Object.defineProperty(globalThis,'location',{value:{origin},configurable:true});
Object.defineProperty(globalThis,'navigator',{value:{serviceWorker:{controller:{}}},configurable:true});
const asset={url:'a.json',revision:'v1',size:4,sha256:digest('data')};
const index={schema:1 as const,files:[asset]};
test('revision-aware cache status, verification and safe repair',async()=>{
 names.clear();const cache=await storage.open('workbox-precache-v2-'+origin+'/');
 await cache.put('/offline-index.json?__WB_REVISION__=index',new Response(JSON.stringify(index)));
 await cache.put('/a.json?__WB_REVISION__=old',new Response('data'));
 assert.equal((await inspectOffline()).present,0);
 await cache.put('/a.json?__WB_REVISION__=v1',new Response('bad!'));
 assert.equal((await inspectOffline(true)).verified,0);
 const original=globalThis.fetch;
 try{
  globalThis.fetch=async input=>new Response(String(input).startsWith('/offline-index')?JSON.stringify(index):'data');
  assert.equal((await inspectOffline(true,true)).verified,1);
  assert.equal(await (await cache.match('/a.json?__WB_REVISION__=old'))!.text(),'data');
  globalThis.fetch=async()=>new Response(JSON.stringify({...index,files:[{...asset,revision:'v2'}]}));
  await assert.rejects(inspectOffline(true,true),/Release changed/);
  assert.equal((await inspectOffline(true)).verified,1);
 }finally{globalThis.fetch=original;}
 assert.throws(()=>parseOfflineIndex({schema:1,files:[{...asset,url:'../private'}]}));
});
test('native recording downloads verify all clips, cancel cleanly, and do not touch core caches',async()=>{
 names.clear();await storage.open('core');
 const clip={path:'/native-audio/fixture.mp3',sha256:digest('test'),bytes:4,duration:1,speaker:'fixture',mime:'audio/mpeg' as const};
 const p:ListeningPack={id:'fixture',version:'1',locale:'ja-JP',kind:'human-native',title:{en:'Fixture',ko:'Fixture',de:'Fixture'},scriptSha256:digest('fixture'),license:'test-only fixture',attribution:'test',source:'test-only',full:clip,turns:[{...clip,path:'/native-audio/fixture-turn.mp3'}]};
 assert.equal(parseListeningManifest({schema:1,packs:[p]}).length,1);
 assert.throws(()=>parseListeningManifest({schema:1,packs:[{...p,license:''}]}));
 const original=globalThis.fetch;
 try{
  globalThis.fetch=async()=>new Response('nope');await assert.rejects(downloadListeningPack(p,new AbortController().signal,()=>{}),/integrity/);assert.equal(await packInstalled(p),false);
  const ac=new AbortController();globalThis.fetch=async()=>new Response('test');
  await assert.rejects(downloadListeningPack(p,ac.signal,(done)=>{if(done===4)ac.abort()}));assert.equal(await packInstalled(p),false);
  let done=0;await downloadListeningPack(p,new AbortController().signal,(n)=>done=n);
  assert.equal(done,8);assert.equal(await packInstalled(p),true);
  await removeListeningPack(p);assert.equal(await packInstalled(p),false);assert.deepEqual(await storage.keys(),['core']);
 }finally{globalThis.fetch=original;}
 assert.equal(spokenTurn('店員：いらっしゃいませ。'),'いらっしゃいませ。');
});
