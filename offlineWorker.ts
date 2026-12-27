/// <reference lib="webworker" />
import {assetKey,cacheNameR128,offlineIndexPath,legacyCache,shellAssets,acquireAsset,acquireChunkedAsset,decodedAsset,type Index} from './offlineCore';
import {mayActivateWaitingWorker} from './offlineUpdate';
declare const __OFFLINE_INDEX__:Index;
// Bundled by the post-build step, with an immutable index for this exact deployment.
const index=__OFFLINE_INDEX__,byPath=new Map(index.files.map(a=>['/'+a.url,a]));
const worker=self as unknown as ServiceWorkerGlobalScope;
const chunked=new Map(index.chunked?.map(a=>[a.url,a])??[]);
worker.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheNameR128),legacy=await legacyCache();
  // Only the executable shell prevents activation; data and fonts are resumable.
  const files=shellAssets(index);let cursor=0;
  await Promise.all(Array.from({length:3},async()=>{while(cursor<files.length)await acquireAsset(cache,files[cursor++],legacy)}));
 })());
});
worker.addEventListener('activate',event=>event.waitUntil(worker.clients.claim()));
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
  try{
   const cache=await caches.open(cacheNameR128);
   const hit=await cache.match(assetKey(asset));
   // Only verified data are written under content-addressed keys. Explicit
   // repair rechecks all bytes; avoid hashing every font request at runtime.
   if(hit)return decodedAsset(hit);
   const legacy=await legacyCache();
   const parts=chunked.get(asset.url);
   return parts?await acquireChunkedAsset(cache,asset,parts,legacy,undefined,true):await acquireAsset(cache,asset,legacy,undefined,true);
  }catch{return new Response('Offline asset unavailable. Reconnect and resume offline download.',{status:503,headers:{'Content-Type':'text/plain'}})}
 })());
});
