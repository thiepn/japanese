export type Asset={url:string;revision:string|null;size:number;sha256:string};
export type Index={schema:1|2;files:Asset[];shell?:string[]};
export const cacheNameR128='thiepn-japanese-offline-content-v2';
export const offlineIndexPath='/offline-index.json';
export const legacyKey=(a:Asset)=>a.revision?'/'+a.url+'?__WB_REVISION__='+encodeURIComponent(a.revision):'/'+a.url;
export const assetKey=(a:Asset)=>'/__thiepn_offline_v2__/'+a.sha256;
export const hex=async(bytes:ArrayBuffer)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
export function parseOfflineIndex(input:unknown):Index{
 const x=input as Index;
 if(![1,2].includes(x?.schema)||!Array.isArray(x.files)||!x.files.length||x.files.some(a=>!a||typeof a.url!=='string'||!/^[-\w./]+$/.test(a.url)||a.url.startsWith('/')||a.url.split('/').some(s=>!s||s==='..'||s==='.')||!(a.revision===null||typeof a.revision==='string')||!Number.isSafeInteger(a.size)||a.size<0||!(/^[a-f0-9]{64}$/).test(a.sha256))||new Set(x.files.map(a=>a.url)).size!==x.files.length)throw Error('Invalid offline index');
 if(x.shell!==undefined&&(!Array.isArray(x.shell)||!x.shell.includes("index.html")||x.shell.some(url=>!x.files.some(a=>a.url===url))))throw Error("Invalid offline shell");
 return x;
}
export async function validAsset(response:Response|undefined,a:Asset){
 if(!response?.ok||response.type==='opaque')return false;
 try{const data=await response.clone().arrayBuffer();return data.byteLength===a.size&&await hex(data)===a.sha256}catch{return false}
}
export async function legacyCache(){
 const name=(await caches.keys()).find(n=>n.startsWith('workbox-precache')&&n.endsWith(location.origin+'/'));
 return name?await caches.open(name):undefined;
}
export async function acquireAsset(cache:Cache,a:Asset,legacy?:Cache,signal?:AbortSignal){
 const key=assetKey(a);
 const existing=await cache.match(key);
 if(await validAsset(existing,a))return existing!;
 const previous=await legacy?.match(legacyKey(a));
 if(await validAsset(previous,a)){
  if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
  await cache.put(key,previous!.clone());return previous!;
 }
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 // Explicit query bypasses both legacy Workbox routing and the new worker.
 const fetched=await fetch('/'+a.url+'?offline-fetch='+a.sha256,{cache:'no-store',signal});
 if(!await validAsset(fetched,a))throw Error('Asset integrity or download failed: '+a.url);
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 // A verified response is committed independently, never as an all-or-nothing pack.
 await cache.put(key,fetched.clone());return fetched;
}
export function shellAssets(index:Index){return index.shell?index.files.filter(a=>index.shell!.includes(a.url)):index.files.filter(a=>a.url==='index.html'||/\.(js|css|webmanifest)$/.test(a.url)||/^pwa-\d+x\d+\.png$/.test(a.url))}
