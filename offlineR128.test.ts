import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {assetKey,cacheNameR128,legacyKey,shellAssets,acquireAsset,type Asset} from './offlineCore';
import {inspectOffline} from './offlineInstall';
const origin='https://japanese.example';
const absolute=(p:string)=>new URL(p,origin).href;
const digest=(v:string)=>createHash('sha256').update(v).digest('hex');
class MemoryCache {
 data=new Map<string,Response>();
 async put(k:string,r:Response){this.data.set(absolute(k),r.clone())}
 async match(k:string,o?:{ignoreSearch:boolean}){const find=o?.ignoreSearch?[...this.data.keys()].find(x=>x.split('?')[0]===absolute(k).split('?')[0]):absolute(k);return find?this.data.get(find)?.clone():undefined}
 async keys(){return [...this.data.keys()].map(url=>new Request(url))}
}
const names=new Map<string,MemoryCache>();
const storage={keys:async()=>[...names.keys()],open:async(n:string)=>{if(!names.has(n))names.set(n,new MemoryCache());return names.get(n)!}};
Object.defineProperty(globalThis,'caches',{value:storage,configurable:true});
Object.defineProperty(globalThis,'location',{value:{origin},configurable:true});
Object.defineProperty(globalThis,'navigator',{value:{serviceWorker:{controller:{}}},configurable:true});
const assets=Array.from({length:30},(_,i):Asset=>({url:i===0?'index.html':i===1?'assets/app.js':'data/'+i+'.json',revision:'r1',size:('body'+i).length,sha256:digest('body'+i)}));
const index={schema:2 as const,files:assets,shell:['index.html','assets/app.js']};
test('shell activation excludes large data, fonts and optional recordings',()=>assert.deepEqual(shellAssets(index).map(a=>a.url),['index.html','assets/app.js']));
test('partial install survives interruption, resumes and verifies content without refetching valid bytes',async()=>{
 names.clear();const cache=await storage.open(cacheNameR128);
 const legacy=await storage.open('workbox-precache-v2-'+origin+'/');
 await legacy.put(legacyKey(assets[3]),new Response('body3'));
 await cache.put(assetKey(assets[2]),new Response('bad!!'));
 const original=globalThis.fetch;let calls=0;
 const controller=new AbortController();
 try{
 globalThis.fetch=async input=>{
  const url=String(input);if(url.startsWith('/offline-index'))return new Response(JSON.stringify(index));
  const i=assets.findIndex(a=>url.startsWith('/'+a.url+'?'));assert.ok(i>=0);calls++;
  if(calls===5)controller.abort();
  return new Response('body'+i);
 };
 const partial=await inspectOffline(true,true,undefined,controller.signal);
 assert.equal(partial.cancelled,true);assert.ok(partial.present>0&&partial.present<30);
 const before=calls;
 globalThis.fetch=async input=>{
  const url=String(input);if(url.startsWith('/offline-index'))return new Response(JSON.stringify(index));
  const i=assets.findIndex(a=>url.startsWith('/'+a.url+'?'));assert.ok(i>=0);calls++;return new Response('body'+i);
 };
 const finished=await inspectOffline(true,true);
 assert.equal(finished.verified,30);assert.equal(finished.present,30);assert.ok(calls-before<30);
 assert.equal(await (await cache.match(assetKey(assets[2])))!.text(),'body2');
 assert.equal(await (await legacy.match(legacyKey(assets[3])))!.text(),'body3');
 const cachedCalls=calls;await inspectOffline(true,true);assert.equal(calls,cachedCalls);
 }finally{globalThis.fetch=original}
});
test('wrong release and mismatched bytes are not installed, distinct native and learner storage stay untouched',async()=>{
 names.clear();const cache=await storage.open(cacheNameR128);await storage.open('thiepn-japanese-native-words-r127-v1');await storage.open('unrelated');
 const original=globalThis.fetch;
 try{
 globalThis.fetch=async input=>new Response(String(input).includes('?repair=')?JSON.stringify({...index,files:assets.slice(1),shell:['assets/app.js']}):JSON.stringify(index));
 await assert.rejects(inspectOffline(true,true),/Release changed/);
 globalThis.fetch=async()=>new Response('not expected');
 await assert.rejects(acquireAsset(cache as unknown as Cache,assets[0]),/integrity/);
 assert.equal((await cache.keys()).length,0);
 assert.equal(names.size,3);
 }finally{globalThis.fetch=original}
});

test('small asset bundle downloads once and stores verified individual files',async()=>{
 names.clear();const cache=await storage.open(cacheNameR128),original=globalThis.fetch;
 const body=assets.map((_,i)=>'body'+i).join('');
 let offset=0;
 const pack={url:'offline-packs/'+digest(body)+'.bin',sha256:digest(body),size:body.length,entries:assets.map(a=>{const e={url:a.url,sha256:a.sha256,size:a.size,offset};offset+=a.size;return e})};
 const packedIndex={...index,packs:[pack]};let requests=0;
 try{
 globalThis.fetch=async input=>{const u=String(input);if(u.startsWith('/offline-index'))return new Response(JSON.stringify(packedIndex));assert.equal(u,'/'+pack.url);requests++;return new Response(body)};
 const result=await inspectOffline(true,true);
 assert.equal(result.verified,30);assert.equal(result.present,30);assert.equal(requests,1);
 assert.equal(await (await cache.match(assetKey(assets[15])))!.text(),'body15');
 await inspectOffline(true,true);assert.equal(requests,1);
 }finally{globalThis.fetch=original}
});

test('split large assets are verified across every transport part and committed only after full assembly',async()=>{
 const {acquireChunkedAsset,parseOfflineIndex}=await import('./offlineCore');
 names.clear();const cache=await storage.open(cacheNameR128),original=globalThis.fetch;
 const a={url:'data/large.json',size:12,sha256:digest('abcdef123456'),revision:'r2'};
 const first={url:'offline-packs/'+digest('abcdef')+'.bin',size:6,sha256:digest('abcdef')};
 const second={url:'offline-packs/'+digest('123456')+'.bin',size:6,sha256:digest('123456')};
 const chunks={url:a.url,parts:[first,second]};
 const manifest={...index,files:[...assets,a],chunked:[chunks]};
 assert.deepEqual(parseOfflineIndex(manifest).chunked,[chunks]);
 assert.throws(()=>parseOfflineIndex({...manifest,chunked:[{url:a.url,parts:[first]}]}),/Invalid split asset/);
 try{
  let calls=0;
  globalThis.fetch=async input=>{calls++;return new Response(String(input).includes(first.sha256)?'abcdef':'badbad')};
  await assert.rejects(acquireChunkedAsset(cache as unknown as Cache,a,chunks),/part integrity/);
  assert.equal((await cache.keys()).length,0);
  globalThis.fetch=async input=>{calls++;return new Response(String(input).includes(first.sha256)?'abcdef':'123456')};
  const saved=await acquireChunkedAsset(cache as unknown as Cache,a,chunks);
  assert.equal(await saved.text(),'abcdef123456');
  assert.equal((await cache.keys()).length,1);
  const before=calls;await acquireChunkedAsset(cache as unknown as Cache,a,chunks);assert.equal(calls,before);
 }finally{globalThis.fetch=original}
});

test('resumable download uses immutable split-file paths rather than direct large file requests',async()=>{
 names.clear();const cache=await storage.open(cacheNameR128),original=globalThis.fetch;
 const a={url:'data/large.json',size:12,sha256:digest('abcdef123456'),revision:'r2'};
 const values=['abcdef','123456'],parts=values.map(body=>({url:'offline-packs/'+digest(body)+'.bin',sha256:digest(body),size:body.length}));
 const manifest={...index,files:[...assets,a],chunked:[{url:a.url,parts}]};let calls=0;
 try {
  globalThis.fetch=async input=>{
   const url=String(input);
   if(url.startsWith('/offline-index'))return new Response(JSON.stringify(manifest));
   if(url.startsWith('/offline-packs/')){calls++;return new Response(values[parts.findIndex(p=>'/'+p.url===url)])}
   const i=assets.findIndex(x=>url.startsWith('/'+x.url+'?'));assert.ok(i>=0,'Unexpected direct large-file request: '+url);
   return new Response('body'+i);
  };
  const result=await inspectOffline(true,true);assert.equal(result.verified,31);assert.equal(result.present,31);assert.equal(calls,2);
  assert.equal(await (await cache.match(assetKey(a)))!.text(),'abcdef123456');
 }finally{globalThis.fetch=original}
});

test('cache compression preserves the exact original response, integrity and readable MIME type',async()=>{
 const {cacheVerifiedAsset,decodedAsset,validAsset,codecHeader,compactCachedAsset}=await import('./offlineCore');
 names.clear();const cache=await storage.open(cacheNameR128);
 const text='{"message":"Japanese language"}\n'.repeat(1000);
 const a={url:'data/large-text.json',size:new TextEncoder().encode(text).length,sha256:digest(text),revision:'r4'};
 const original=new Response(text,{headers:{'Content-Type':'application/json','Content-Encoding':'br'}});
 await cacheVerifiedAsset(cache as unknown as Cache,a,original,true);
 const compressed=(await cache.match(assetKey(a)))!;
 assert.equal(compressed.headers.get(codecHeader),'gzip-v1');
 assert.ok((await compressed.clone().arrayBuffer()).byteLength<a.size/5);
 assert.equal(await validAsset(compressed,a),true);
 const decoded=decodedAsset(compressed);
 assert.equal(decoded.headers.get('Content-Type'),'application/json');
 assert.equal(decoded.headers.get('Content-Encoding'),null);
 assert.equal(await decoded.text(),text);
 await cache.put(assetKey(a),original);
 await compactCachedAsset(cache as unknown as Cache,a,(await cache.match(assetKey(a)))!);
 assert.equal((await cache.match(assetKey(a)))!.headers.get(codecHeader),'gzip-v1');
});

test('offline installation compacts old verified text and fits compressed content under a simulated storage budget',async()=>{
 names.clear();const cache=await storage.open(cacheNameR128),original=globalThis.fetch;
 const texts=['a'.repeat(16000),'b'.repeat(16000)];
 const rows=texts.map((body,i)=>({url:'data/text-'+i+'.json',size:body.length,sha256:digest(body),revision:'r4'}));
 const manifest={schema:2 as const,codec:'gzip-v1' as const,files:rows,shell:[]};
 await cache.put(assetKey(rows[0]),new Response(texts[0]));
 const put=cache.put.bind(cache);
 cache.put=async(k,r)=>{
  let used=0;
  for(const [key,value] of cache.data)if(key!==absolute(k))used+=(await value.clone().arrayBuffer()).byteLength;
  if(used+(await r.clone().arrayBuffer()).byteLength>18000)throw new DOMException('Quota exceeded','QuotaExceededError');
  await put(k,r);
 };
 try{
  globalThis.fetch=async input=>String(input).startsWith('/offline-index')?new Response(JSON.stringify({...manifest,shell:undefined})):new Response(texts[String(input).includes('text-0')?0:1]);
  const done=await inspectOffline(true,true);
  assert.equal(done.verified,2);assert.equal(done.present,2);assert.equal(done.failed,undefined);
  const bytes=await Promise.all([...cache.data.values()].map(async r=>(await r.clone().arrayBuffer()).byteLength));
  assert.ok(bytes.reduce((n,v)=>n+v,0)<1000);
 }finally{globalThis.fetch=original}
});
