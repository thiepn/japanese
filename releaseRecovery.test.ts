import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {entryMatches,recoveryDestination,isModuleLoadError,fetchReleaseData} from './releaseRecovery';
import {onlineDocument} from './offlineNavigation';
import {acquireAsset,acquireChunkedAsset,assetKey} from './offlineCore';
test('a cached HTML entry is recognized and a fresh build is not confused with it',()=>{
 assert.equal(entryMatches({files:[{url:'assets/index-old.js'}]},'/assets/index-old.js'),true);
 assert.equal(entryMatches({files:[{url:'assets/index-old.js'}]},'/assets/index-new.js'),false);
 const sameEntry={files:[{url:'assets/index-old.js'}],releaseId:'a'.repeat(64)};
 assert.equal(entryMatches(sameEntry,'/assets/index-old.js','a'.repeat(64)),true);
 assert.equal(entryMatches(sameEntry,'/assets/index-old.js','b'.repeat(64)),false);
 assert.equal(entryMatches({files:sameEntry.files},'/assets/index-old.js','a'.repeat(64)),false);
 const url=new URL(recoveryDestination('https://japanese.thiepn.dev/?view=review#saved',123));
 assert.equal(url.origin,'https://japanese.thiepn.dev');
 assert.equal(url.searchParams.get('repair'),'123');
 assert.equal(url.searchParams.get('view'),'review');
 assert.equal(url.hash,'#saved');
 assert.ok(isModuleLoadError('TypeError: error loading dynamically imported module: https://japanese.thiepn.dev/assets/learningPath-DNbHEVpN.js'));
});
test('online navigation gets the new document and returns no fallback for a missing or non-HTML response',async()=>{
 const original=globalThis.fetch;
 try{
  globalThis.fetch=async(_request,init)=>{assert.equal(init?.cache,'no-store');return new Response('<html>new</html>',{headers:{'Content-Type':'text/html'}})};
  const request=new Request('https://japanese.thiepn.dev/');
  assert.equal(await (await onlineDocument(request))?.text(),'<html>new</html>');
  globalThis.fetch=async()=>new Response('missing',{status:404});
  assert.equal(await onlineDocument(request),undefined);
  globalThis.fetch=async()=>{throw new TypeError('offline')};
  assert.equal(await onlineDocument(request),undefined);
 }finally{globalThis.fetch=original}
});
test('a storage write failure does not turn verified online JavaScript into a 503; explicit download is strict',async()=>{
 const original=globalThis.fetch;
 const body='export const value = 42;',sha256=createHash('sha256').update(body).digest('hex');
 const asset={url:'assets/index-current.js',size:body.length,sha256,revision:null};
 const cache={match:async()=>undefined,put:async()=>{throw new DOMException('Quota exceeded','QuotaExceededError')}} as unknown as Cache;
 try{
  globalThis.fetch=async()=>new Response(body,{headers:{'Content-Type':'text/javascript'}});
  assert.equal(await (await acquireAsset(cache,asset,undefined,undefined,true,true)).text(),body);
  await assert.rejects(acquireAsset(cache,asset),/Quota exceeded/);
  globalThis.fetch=async()=>new Response('wrong');
  await assert.rejects(acquireAsset(cache,asset,undefined,undefined,true,true),/integrity/);
 }finally{globalThis.fetch=original}
});
test('new app data requests bypass a stale controller without clearing learner storage',async()=>{
 const original=globalThis.fetch, nav=Object.getOwnPropertyDescriptor(globalThis,'navigator'),doc=Object.getOwnPropertyDescriptor(globalThis,'document'),loc=Object.getOwnPropertyDescriptor(globalThis,'location');
 try{
  Object.defineProperty(globalThis,'navigator',{value:{serviceWorker:{controller:{}}},configurable:true});
  Object.defineProperty(globalThis,'document',{value:{documentElement:{dataset:{unified:'true'}},querySelector:()=>({src:'https://japanese.thiepn.dev/assets/index-new.js'})},configurable:true});
  Object.defineProperty(globalThis,'location',{value:new URL('https://japanese.thiepn.dev/'),configurable:true});
  const calls:string[]=[];
  globalThis.fetch=async(input)=>{calls.push(String(input));return String(input)==='/offline-index.json'?Response.json({files:[{url:'assets/index-old.js'}]}):Response.json({data:'current'});};
  assert.deepEqual(await (await fetchReleaseData('/data/manifest.json?v=7')).json(),{data:'current'});
  assert.deepEqual(calls,['/offline-index.json','https://japanese.thiepn.dev/data/manifest.json?v=7&repair=release']);
  Object.defineProperty(globalThis,'navigator',{value:{serviceWorker:{controller:{}}},configurable:true});
  calls.length=0;globalThis.fetch=async(input)=>{calls.push(String(input));return String(input)==='/offline-index.json'?Response.json({files:[{url:'assets/index-new.js'}]}):Response.json({data:'cached'});};
  assert.deepEqual(await (await fetchReleaseData('/data/manifest.json?v=7')).json(),{data:'cached'});
  assert.deepEqual(calls,['/offline-index.json','/data/manifest.json?v=7']);
 }finally{globalThis.fetch=original;for(const [k,d] of [['navigator',nav],['document',doc],['location',loc]] as const){if(d)Object.defineProperty(globalThis,k,d);else Reflect.deleteProperty(globalThis,k);}}
});
