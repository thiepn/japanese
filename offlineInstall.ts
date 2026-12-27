type Asset = {url:string;revision:string|null;size:number;sha256:string};
type Index = {schema:1;files:Asset[]};
export const offlineIndexPath='/offline-index.json';
const indexKey=(a:Asset)=>a.revision?'/'+a.url+'?__WB_REVISION__='+encodeURIComponent(a.revision):'/'+a.url;
const hex=async(bytes:ArrayBuffer)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
export function parseOfflineIndex(input:unknown):Index {
 const x=input as Index;
 if(x?.schema!==1||!Array.isArray(x.files)||!x.files.length||x.files.some(a=>!a||typeof a.url!=='string'||!/^[-\w./]+$/.test(a.url)||a.url.startsWith('/')||a.url.split('/').includes('..')||!(a.revision===null||typeof a.revision==='string')||!Number.isSafeInteger(a.size)||a.size<0||!(/^[a-f0-9]{64}$/).test(a.sha256))||new Set(x.files.map(a=>a.url)).size!==x.files.length)throw Error('Invalid offline index');
 return x;
}
let registration:Promise<ServiceWorkerRegistration|undefined>|undefined;
export function registerOffline(){
 if(!import.meta.env.PROD||!('serviceWorker' in navigator))return Promise.resolve(undefined);
 return registration??=navigator.serviceWorker.register('/sw.js').then(reg=>{delete document.documentElement.dataset.offlineInstallError;return reg;}).catch(error=>{document.documentElement.dataset.offlineInstallError='true';console.warn('Offline registration failed',error);return undefined;}).finally(()=>{registration=undefined;});
}
async function cacheName(){
 return (await caches.keys()).find(n=>n.startsWith('workbox-precache')&&n.endsWith(location.origin+'/'));
}
async function loadIndex(cache:Cache|undefined){
 // Prefer the active worker's exact cached index, including revisions.
 const current=await cache?.match(offlineIndexPath,{ignoreSearch:true});
 if(current){const raw=await current.text();return {index:parseOfflineIndex(JSON.parse(raw)),raw,cached:true};}
 const response=await fetch(offlineIndexPath,{cache:'no-store'});
 if(!response.ok)throw Error('Offline manifest unavailable');
 const raw=await response.text();return {index:parseOfflineIndex(JSON.parse(raw)),raw,cached:false};
}
export type OfflineInventory={total:number;present:number;totalBytes:number;presentBytes:number;verified?:number;cachedIndex:boolean};
export async function inspectOffline(verify=false,repair=false,onProgress?:(value:OfflineInventory)=>void):Promise<OfflineInventory>{
 const name=await cacheName(),cache=name?await caches.open(name):undefined;
 const {index,raw,cached}=await loadIndex(cache);
 const state:OfflineInventory={total:index.files.length,present:0,totalBytes:index.files.reduce((n,a)=>n+a.size,0),presentBytes:0,cachedIndex:cached,...(verify?{verified:0}:{})};
 if(repair){
  if(!cache||!cached||!navigator.serviceWorker.controller)throw Error('No active cache to repair');
  const latest=await fetch(offlineIndexPath+'?repair='+Date.now(),{cache:'no-store'});
  if(!latest.ok||await latest.text()!==raw)throw Error('Release changed; finish session and reopen');
 }
 if(!verify&&!repair){
  const keys=new Set((await cache?.keys()??[]).map(r=>r.url));
  for(const a of index.files)if(keys.has(new URL(indexKey(a),location.origin).href)){state.present++;state.presentBytes+=a.size;}
  return state;
 }
 let inspected=0;
 for(const a of index.files){
  const key=indexKey(a);
  let response=await cache?.match(key);
  let valid=false;
  if(response&&verify){const data=await response.arrayBuffer();valid=data.byteLength===a.size&&await hex(data)===a.sha256;}
  if(repair&&!valid){
   const fetched=await fetch('/'+a.url+'?repair='+Date.now(),{cache:'no-store'});
   if(!fetched.ok)throw Error('Unable to retrieve '+a.url);
   const data=await fetched.clone().arrayBuffer();
   if(data.byteLength!==a.size||await hex(data)!==a.sha256)throw Error('Asset does not match current release');
   await cache!.put(key,fetched);response=fetched;valid=true;
  }
  if(response){state.present++;state.presentBytes+=a.size;}
  if(valid&&state.verified!==undefined)state.verified++;
  if(verify&&++inspected%10===0)onProgress?.({...state});
 }
 return state;
}
