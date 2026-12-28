import {currentEntry,currentRelease,entryMatches} from './releaseRecovery';
import {assetKey,cacheNameR128,legacyKey,legacyCache,validAsset,acquireAsset,acquireChunkedAsset,cacheVerifiedAsset,compactCachedAsset,canCompact,codecHeader,retrievePack,packedResponse,parseOfflineIndex,offlineIndexPath,type Index} from './offlineCore';
export {parseOfflineIndex,offlineIndexPath} from './offlineCore';
let registration:Promise<ServiceWorkerRegistration|undefined>|undefined;
export function registerOffline(){
 if(!import.meta.env.PROD||!('serviceWorker' in navigator))return Promise.resolve(undefined);
 return registration??=navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>{
  delete document.documentElement.dataset.offlineInstallError;
  const watch=(worker:ServiceWorker|null)=>worker?.addEventListener('statechange',()=>{if(worker.state==='redundant'&&!reg.active)document.documentElement.dataset.offlineInstallError='true'});
  watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing),{once:true});return reg;
 }).catch(error=>{document.documentElement.dataset.offlineInstallError='true';console.warn('Offline registration failed',error);return undefined;}).finally(()=>{registration=undefined;});
}
async function loadIndex(legacy:Cache|undefined){
 // R128 returns the immutable index from its active worker. Keep old-worker
 // inspection safe while an update is waiting; never write a mixed release.
 const current=await legacy?.match(offlineIndexPath,{ignoreSearch:true});
 if(current){
  try{
   const response=await fetch(offlineIndexPath,{cache:'no-store'});
   if(response.ok){const raw=await response.text();const index=parseOfflineIndex(JSON.parse(raw));if(index.schema===2)return {index,raw,cached:!!navigator.serviceWorker.controller}}
  }catch{}
  const raw=await current.text();return {index:parseOfflineIndex(JSON.parse(raw)),raw,cached:true};
 }
 const response=await fetch(offlineIndexPath,{cache:'no-store'});
 if(!response.ok)throw Error('Offline manifest unavailable');
 const raw=await response.text();return {index:parseOfflineIndex(JSON.parse(raw)),raw,cached:!!navigator.serviceWorker.controller};
}
export type OfflineInventory={total:number;present:number;totalBytes:number;presentBytes:number;verified?:number;cachedIndex:boolean;resumable?:boolean;failed?:number;cancelled?:boolean;release?:string;failureReason?:"quota"|"download";failureDetail?:string};
export async function inspectOffline(verify=false,repair=false,onProgress?:(value:OfflineInventory)=>void,signal?:AbortSignal):Promise<OfflineInventory>{
 const legacy=await legacyCache(),{index,raw,cached}=await loadIndex(legacy),modern=index.schema===2,compact=modern&&index.codec==="gzip-v1";
 if(typeof document!=="undefined"&&!entryMatches(index,currentEntry(),currentRelease()))throw Error("Release changed; finish session and reopen");
 const cache=modern?await caches.open(cacheNameR128):legacy;
 const key=modern?assetKey:legacyKey;
 const state:OfflineInventory={total:index.files.length,present:0,totalBytes:index.files.reduce((n,a)=>n+a.size,0),presentBytes:0,cachedIndex:cached,resumable:modern,release:index.files.find(a=>a.url==='index.html')?.sha256,...(verify?{verified:0}:{})};
 if(repair){
  if(!cache||!cached||!navigator.serviceWorker.controller)throw Error('No active cache to repair');
  const latest=await fetch(offlineIndexPath+'?repair='+Date.now(),{cache:'no-store'});
  if(!latest.ok||await latest.text()!==raw)throw Error('Release changed; finish session and reopen');
 }
 if(!verify&&!repair){
  const keys=new Set((await cache?.keys()??[]).map(r=>r.url));
  for(const a of index.files)if(keys.has(new URL(key(a),location.origin).href)){state.present++;state.presentBytes+=a.size;}
  return state;
 }
 let inspected=0,cursor=0,failed=0,consecutive=0;
 const recordFailure=(error:unknown)=>{
  const detail=String(error);
  const quota=/quota|storage.*(full|limit)|disk.*full/i.test(detail);
  if(quota||!state.failureReason){state.failureReason=quota?"quota":"download";state.failureDetail=detail.slice(0,350);}
 };

 // Keep saved counts distinct from verification progress, including on resume.
 const initial=new Set((await cache?.keys()??[]).map(r=>r.url));
 const keys=new Set(index.files.filter(a=>initial.has(new URL(key(a),location.origin).href)).map(a=>a.url));
 const recalc=()=>{state.present=keys.size;state.presentBytes=index.files.filter(a=>keys.has(a.url)).reduce((n,a)=>n+a.size,0)};
 recalc();
 // Compress existing verified text first. This frees space for the rest of
 // an interrupted uncompressed install. Never delete verified cached data.
 if(repair&&compact&&cache){
  const candidates=index.files.filter(a=>keys.has(a.url)&&canCompact(a)).sort((a,b)=>b.size-a.size);
  for(const a of candidates){
   if(signal?.aborted)break;
   try{const response=await cache.match(key(a));if(response&&!response.headers.has(codecHeader))await compactCachedAsset(cache,a,response)}
   catch(error){recordFailure(error)}
  }
 }
 // Fetch small files in bounded, integrity-checked transport bundles instead of
 // hundreds of separate network requests. An interrupted bundle is resumable.
 const packed=new Set<string>();
 const chunked=new Map(index.chunked?.map(a=>[a.url,a])??[]);
 if(modern&&repair&&index.packs){
  for(const pack of index.packs){
   if(signal?.aborted)break;
   let bytes:ArrayBuffer|undefined,packFailed=false;
   for(const e of pack.entries){
    if(signal?.aborted)break;
    const a=index.files.find(x=>x.url===e.url)!;
    try{
     if(await validAsset(await cache!.match(key(a)),a))continue;
     // Reuse verified legacy data before downloading the bundle when possible.
     const old=await legacy?.match(legacyKey(a));
     if(await validAsset(old,a)){await cacheVerifiedAsset(cache!,a,old!,compact);keys.add(a.url);continue}
     if(packFailed)throw Error("Pack unavailable");
     try{bytes??=await retrievePack(pack,signal)}catch(e){packFailed=true;throw e}
     const response=packedResponse(e,bytes);
     if(!await validAsset(response,a))throw Error('Packed file integrity mismatch');
     if(signal?.aborted)break;
     await cacheVerifiedAsset(cache!,a,response,compact);keys.add(a.url);
    }catch(error){if(signal?.aborted)break;recordFailure(error);failed++;packed.add(a.url);continue}
   }
   recalc();onProgress?.({...state});
  }
 }

 async function inspect(){
  while(cursor<index.files.length&&!signal?.aborted){
   const a=index.files[cursor++];let response=await cache?.match(key(a));
   let valid=await validAsset(response,a);
   if(repair&&!valid&&!packed.has(a.url)&&consecutive<8){
    try{
     if(modern){const parts=chunked.get(a.url);response=parts?await acquireChunkedAsset(cache!,a,parts,legacy,signal,compact):await acquireAsset(cache!,a,legacy,signal,compact);valid=true}
     else{
      const fetched=await fetch('/'+a.url+'?repair='+Date.now(),{cache:'no-store'});
      if(!await validAsset(fetched,a))throw Error('Asset does not match current release');
      await cache!.put(key(a),fetched.clone());response=fetched;valid=true;
     }
     consecutive=0;
    }catch(e){if(!modern)throw e;if(!signal?.aborted){recordFailure(e);failed++;consecutive++}}
   }
   if(response)keys.add(a.url);
   if(++inspected%10===0){recalc();onProgress?.({...state});}
   if(valid&&state.verified!==undefined)state.verified++;

  }
 }
 await Promise.all(Array.from({length:modern?3:1},inspect));
 recalc();
 if(signal?.aborted)state.cancelled=true;
 if(repair&&state.verified!==undefined&&state.verified<index.files.length&&!signal?.aborted)state.failed=index.files.length-state.verified;
 else if(failed||cursor<index.files.length)state.failed=failed+index.files.length-cursor;
 // Recount actual saved keys after interruption; verification count reports this pass only.
 if(modern&&(state.failed||state.cancelled)){
  const keys=new Set((await cache!.keys()).map(r=>r.url));
  const present=index.files.filter(a=>keys.has(new URL(key(a),location.origin).href));
  state.present=present.length;state.presentBytes=present.reduce((n,a)=>n+a.size,0);
 }
 return state;
}
