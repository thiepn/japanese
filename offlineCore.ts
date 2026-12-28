export type Asset={url:string;revision:string|null;size:number;sha256:string};
export type PackedAsset={url:string;offset:number;size:number;sha256:string};
export type OfflinePack={url:string;size:number;sha256:string;entries:PackedAsset[]};
export type TransportPart={url:string;size:number;sha256:string};
export type ChunkedAsset={url:string;parts:TransportPart[]};
export type Index={schema:1|2;files:Asset[];shell?:string[];packs?:OfflinePack[];chunked?:ChunkedAsset[];codec?:"gzip-v1";releaseId?:string};
export const cacheNameR128='thiepn-japanese-offline-content-v2';
export const offlineIndexPath='/offline-index.json';
export const legacyKey=(a:Asset)=>a.revision?'/'+a.url+'?__WB_REVISION__='+encodeURIComponent(a.revision):'/'+a.url;
export const assetKey=(a:Asset)=>'/__thiepn_offline_v2__/'+a.sha256;
export const hex=async(bytes:ArrayBuffer)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
export function parseOfflineIndex(input:unknown):Index{
 const x=input as Index;
 if(x?.releaseId!==undefined&&!/^[a-f0-9]{64}$/.test(x.releaseId))throw Error('Invalid release identity');
 if(x?.codec!==undefined&&x.codec!=='gzip-v1')throw Error('Unsupported offline codec');
 if(![1,2].includes(x?.schema)||!Array.isArray(x.files)||!x.files.length||x.files.some(a=>!a||typeof a.url!=='string'||!/^[-\w./]+$/.test(a.url)||a.url.startsWith('/')||a.url.split('/').some(s=>!s||s==='..'||s==='.')||!(a.revision===null||typeof a.revision==='string')||!Number.isSafeInteger(a.size)||a.size<0||!(/^[a-f0-9]{64}$/).test(a.sha256))||new Set(x.files.map(a=>a.url)).size!==x.files.length)throw Error('Invalid offline index');
 if(x.shell!==undefined&&(!Array.isArray(x.shell)||!x.shell.includes("index.html")||x.shell.some(url=>!x.files.some(a=>a.url===url))))throw Error("Invalid offline shell");
 const packedUrls=new Set<string>();
 if(x.packs!==undefined){
  if(!Array.isArray(x.packs))throw Error("Invalid offline packs");
  const seen=new Set<string>(),assets=new Map(x.files.map(a=>[a.url,a]));
  for(const p of x.packs){
   if(!/^offline-packs\/[a-f0-9]{64}\.bin$/.test(p.url)||p.url!==('offline-packs/'+p.sha256+'.bin')||!Number.isSafeInteger(p.size)||p.size<1||p.size>5*1048576||!Array.isArray(p.entries)||!p.entries.length)throw Error("Invalid offline pack");
   let offset=0;
   for(const e of p.entries){const a=assets.get(e.url);if(!a||seen.has(e.url)||e.offset!==offset||e.size!==a.size||e.sha256!==a.sha256)throw Error("Invalid packed asset");seen.add(e.url);packedUrls.add(e.url);offset+=e.size}
   if(offset!==p.size)throw Error("Invalid offline pack length");
  }
 }
 if(x.chunked!==undefined){
  if(!Array.isArray(x.chunked))throw Error('Invalid split assets');
  const assets=new Map(x.files.map(a=>[a.url,a]));
  for(const entry of x.chunked){
   const a=assets.get(entry?.url);
   if(!a||packedUrls.has(entry.url)||!Array.isArray(entry.parts)||entry.parts.length<2||entry.parts.some(p=>!p||!(/^[a-f0-9]{64}$/).test(p.sha256)||p.url!=='offline-packs/'+p.sha256+'.bin'||!Number.isSafeInteger(p.size)||p.size<1||p.size>5*1048576)||entry.parts.reduce((n,p)=>n+p.size,0)!==a.size)throw Error('Invalid split asset');
   packedUrls.add(entry.url);
  }
 }
 return x;
}
// Cache Storage holds decoded HTTP response bodies, which makes large JSON/JS
// substantially larger than their transfer size. Store an internal gzip body
// with a private marker and reconstruct the original response before serving.
export const codecHeader='x-thiepn-offline-codec';
// Runtime checks focus on executable code and mutable structured data. Fonts
// and photos are checked during explicit offline qualification and on download.
export function runtimeIntegrityRequired(a:Asset){return /\.(html|js|css|json|webmanifest)$/.test(a.url)}
export async function pruneObsoleteContent(cache:Cache,index:Index,origin:string,mayPrune:()=>boolean|Promise<boolean>=()=>true,protectedHashes:readonly string[]=[]){
 const keys=new Set([...index.files.map(a=>a.sha256),...protectedHashes].map(sha=>new URL("/__thiepn_offline_v2__/"+sha,origin).href));
 let removed=0;
 for(const request of await cache.keys()){
  const url=new URL(request.url);
  // Never remove different origins, unexpected keys, or matching current bytes.
  // The caller opens only cacheNameR128 after worker activation.
  if(url.origin!==origin||url.search||url.hash||!/^\/__thiepn_offline_v2__\/[a-f0-9]{64}$/.test(url.pathname)||keys.has(url.href))continue;
  if(!await mayPrune())break;
  if(await cache.delete(request))removed++;
 }
 return removed;
}
export function canCompact(a:Asset){return a.size>=4096&&/\.(json|js|css|html|svg|txt|webmanifest)$/.test(a.url)&&typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined'}
export function decodedAsset(response:Response):Response{
 if(response.headers.get(codecHeader)!=='gzip-v1')return response;
 if(!response.body||typeof DecompressionStream==='undefined')throw Error('Cached compression unavailable');
 const headers=new Headers(response.headers);headers.delete(codecHeader);headers.delete('content-length');headers.delete('content-encoding');
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip')),{headers,status:response.status,statusText:response.statusText});
}
export async function cacheVerifiedAsset(cache:Cache,a:Asset,response:Response,compact=false){
 if(compact&&canCompact(a)&&response.headers.get(codecHeader)!=='gzip-v1'){
  const source=response.clone(),gzip=await new Response(source.body!.pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  if(gzip.byteLength<a.size*.95){
   const headers=new Headers(response.headers);headers.delete('content-length');headers.delete('content-encoding');headers.set(codecHeader,'gzip-v1');
   await cache.put(assetKey(a),new Response(gzip,{headers,status:response.status,statusText:response.statusText}));return;
  }
 }
 await cache.put(assetKey(a),response.clone());
}
export async function compactCachedAsset(cache:Cache,a:Asset,response:Response){
 if(!canCompact(a)||response.headers.has(codecHeader)||!await validAsset(response,a))return;
 await cacheVerifiedAsset(cache,a,response,true);
}
export async function validAsset(response:Response|undefined,a:Asset){
 if(!response?.ok||response.type==='opaque')return false;
 try{const data=await decodedAsset(response.clone()).arrayBuffer();return data.byteLength===a.size&&await hex(data)===a.sha256}catch{return false}
}
export async function legacyCache(){
 const name=(await caches.keys()).find(n=>n.startsWith('workbox-precache')&&n.endsWith(location.origin+'/'));
 return name?await caches.open(name):undefined;
}
// Runtime cache persistence must never prevent serving an already verified
// online response. Explicit downloads retain strict persistence semantics.
async function optionalMatch(cache:Cache|undefined,key:string,optional:boolean){
 try{return await cache?.match(key)}
 catch(e){if(!optional)throw e;return undefined}
}
export async function saveRuntimeAsset(cache:Cache|undefined,a:Asset,response:Response,compact=false,optionalSave=false){
 try{if(!cache)throw Error('Offline cache unavailable');await cacheVerifiedAsset(cache,a,response,compact)}
 catch(error){if(!optionalSave)throw error}
}
export async function acquireAsset(cache:Cache|undefined,a:Asset,legacy?:Cache,signal?:AbortSignal,compact=false,optionalSave=false){
 const key=assetKey(a);
 const existing=await optionalMatch(cache,key,optionalSave);
 if(await validAsset(existing,a))return decodedAsset(existing!);
 const previous=await optionalMatch(legacy,legacyKey(a),optionalSave);
 if(await validAsset(previous,a)){
  if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
  await saveRuntimeAsset(cache,a,previous!,compact,optionalSave);return decodedAsset(previous!);
 }
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 // Explicit query bypasses both legacy Workbox routing and the new worker.
 const fetched=await fetch('/'+a.url+'?offline-fetch='+a.sha256,{cache:'no-store',signal});
 if(!await validAsset(fetched,a))throw Error('Asset integrity or download failed: '+a.url);
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 // A verified response is committed independently, never as an all-or-nothing pack.
 await saveRuntimeAsset(cache,a,fetched,compact,optionalSave);return fetched;
}
export function shellAssets(index:Index){return index.shell?index.files.filter(a=>index.shell!.includes(a.url)):index.files.filter(a=>a.url==='index.html'||/\.(js|css|webmanifest)$/.test(a.url)||/^pwa-\d+x\d+\.png$/.test(a.url))}

export async function retrievePack(pack:OfflinePack,signal?:AbortSignal){
 const response=await fetch('/'+pack.url,{cache:'no-store',signal});
 if(!response.ok)throw Error('Offline pack unavailable');
 const bytes=await response.arrayBuffer();
 if(bytes.byteLength!==pack.size||await hex(bytes)!==pack.sha256)throw Error('Offline pack integrity mismatch');
 return bytes;
}
export function packedResponse(asset:PackedAsset,bytes:ArrayBuffer){
 const ext=asset.url.split('.').pop();
 const mime=({woff2:'font/woff2',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',png:'image/png',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',txt:'text/plain',webmanifest:'application/manifest+json',html:'text/html'} as Record<string,string>)[ext??'']??'application/octet-stream';
 return new Response(bytes.slice(asset.offset,asset.offset+asset.size),{headers:{'Content-Type':mime}});
}

// Fetch one immutable transport object without a query string, verify each
// part before assembly and verify the complete file before any cache write.
export async function acquireChunkedAsset(cache:Cache|undefined,a:Asset,entry:ChunkedAsset,legacy?:Cache,signal?:AbortSignal,compact=false,optionalSave=false){
 const key=assetKey(a);
 const current=await optionalMatch(cache,key,optionalSave);
 if(await validAsset(current,a))return decodedAsset(current!);
 const old=await optionalMatch(legacy,legacyKey(a),optionalSave);
 if(await validAsset(old,a)){
  if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
  await saveRuntimeAsset(cache,a,old!,compact,optionalSave);return decodedAsset(old!);
 }
 const bytes=new Uint8Array(a.size);let offset=0;
 for(const part of entry.parts){
  if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
  const r=await fetch('/'+part.url,{cache:'no-store',signal});
  if(!r.ok)throw Error('Split asset unavailable: '+a.url);
  const data=await r.arrayBuffer();
  if(data.byteLength!==part.size||await hex(data)!==part.sha256)throw Error('Split asset part integrity mismatch: '+a.url);
  bytes.set(new Uint8Array(data),offset);offset+=data.byteLength;
 }
 const response=packedResponse({url:a.url,offset:0,size:a.size,sha256:a.sha256},bytes.buffer);
 if(!await validAsset(response,a))throw Error('Split asset full integrity mismatch: '+a.url);
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 await saveRuntimeAsset(cache,a,response,compact,optionalSave);return response;
}
