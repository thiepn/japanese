/// <reference lib="webworker" />
import {assetKey,cacheNameR128,offlineIndexPath,legacyCache,shellAssets,acquireAsset,acquireChunkedAsset,decodedAsset,compactCachedAsset,canCompact,codecHeader,type Index} from './offlineCore';
import {onlineDocument} from './offlineNavigation';
import {mayActivateWaitingWorker} from './offlineUpdate';
declare const __OFFLINE_INDEX__:Index;
// Bundled by the post-build step, with an immutable index for this exact deployment.
const index=__OFFLINE_INDEX__,byPath=new Map(index.files.map(a=>['/'+a.url,a]));
const worker=self as unknown as ServiceWorkerGlobalScope;
const chunked=new Map(index.chunked?.map(a=>[a.url,a])??[]);
worker.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheNameR128),legacy=await legacyCache();
  // A first install needs a persisted shell. An upgrade must not get stuck
  // behind a full older cache: verify the new shell online, then recover its
  // storage once the old worker has relinquished its clients.
  const files=shellAssets(index),upgrade=!!worker.registration.active;let cursor=0;
  await Promise.all(Array.from({length:3},async()=>{while(cursor<files.length)await acquireAsset(cache,files[cursor++],legacy,undefined,true,upgrade)}));
 })());
});
worker.addEventListener('activate',event=>event.waitUntil((async()=>{
 try{
  const cache=await caches.open(cacheNameR128),files=shellAssets(index);
  const missing:typeof files=[];for(const a of files)if(!await cache.match(assetKey(a)))missing.push(a);
  if(missing.length){
   // The older worker is no longer active. Compact matching existing content
   // in place, without deleting caches or touching progress, then save the shell.
   for(const a of index.files.filter(canCompact).sort((a,b)=>b.size-a.size)){
    try{const hit=await cache.match(assetKey(a));if(hit&&!hit.headers.has(codecHeader))await compactCachedAsset(cache,a,hit)}catch{}
   }
   const legacy=await legacyCache();
   for(const a of missing)try{await acquireAsset(cache,a,legacy,undefined,true,true)}catch{}
  }
 }finally{await worker.clients.claim()}
})()));
worker.addEventListener('message',event=>{
 if(event.data?.type!=='THIEPN_ACTIVATE_WHEN_ALONE'||!event.ports[0])return;
 const reply=event.ports[0];
 event.waitUntil((async()=>{
  const clients=await worker.clients.matchAll({type:'window',includeUncontrolled:true});
  const source=event.source;
  if(!mayActivateWaitingWorker(source&&'id' in source?source.id:undefined,clients)){reply.postMessage('other-tabs');return;}
  reply.postMessage('activating');
  await worker.skipWaiting();
 })().catch(()=>reply.postMessage('unsupported')));
});
worker.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==location.origin||url.searchParams.has('offline-fetch')||url.searchParams.has('repair'))return;
 if(url.pathname===offlineIndexPath){
  event.respondWith(Promise.resolve(new Response(JSON.stringify(index),{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})));return;
 }
 const asset=byPath.get(request.mode==='navigate'?'/index.html':url.pathname);
 if(!asset)return;
 event.respondWith((async()=>{
  if(request.mode==='navigate'){const live=await onlineDocument(request);if(live)return live;}
  try{
   const cache=await caches.open(cacheNameR128);
   const hit=await cache.match(assetKey(asset));
   // Only verified data are written under content-addressed keys. Explicit
   // repair rechecks all bytes; avoid hashing every font request at runtime.
   if(hit)return decodedAsset(hit);
   const legacy=await legacyCache();
   const parts=chunked.get(asset.url);
   return parts?await acquireChunkedAsset(cache,asset,parts,legacy,undefined,true,true):await acquireAsset(cache,asset,legacy,undefined,true,true);
  }catch{return new Response('Offline asset unavailable. Reconnect and resume offline download.',{status:503,headers:{'Content-Type':'text/plain'}})}
 })());
});
