// A stale worker can still control a freshly fetched page. Compare the actual
// HTML entry bundle with the worker's index before reading mutable data files.
export function entryMatches(index:{files?:{url:string}[];releaseId?:string},entry:string|null,release?:string|null){
 return (!release||index.releaseId===release)&&(!entry||!!index.files?.some(a=>'/'+a.url===entry));
}
export function recoveryDestination(href:string,now=Date.now()){
 const url=new URL(href);url.searchParams.set('repair',String(now));return url.href;
}
export function currentEntry(){
 if(typeof document==='undefined')return null;
 const src=document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src;
 return src?new URL(src,location.href).pathname:null;
}
export function currentRelease(){
 if(typeof document==='undefined')return null;
 return document.querySelector<HTMLMetaElement>('meta[name="thiepn-release"]')?.content??null;
}
let checkedWorker:ServiceWorker|null|undefined,check:Promise<boolean>|undefined;
async function usingStaleWorker(){
 if(typeof document==='undefined'||document.documentElement.dataset.unified!=='true'||!navigator.serviceWorker?.controller)return false;
 const controller=navigator.serviceWorker.controller;
 if(controller!==checkedWorker||!check){
  checkedWorker=controller;
  check=fetch('/offline-index.json',{cache:'no-store'}).then(async r=>r.ok&&!entryMatches(await r.json(),currentEntry(),currentRelease())).catch(()=>false);
 }
 return check;
}
export async function fetchReleaseData(input:string,init?:RequestInit){
 if(await usingStaleWorker()){
  const url=new URL(input,location.href);
  if(url.origin===location.origin){url.searchParams.set('repair','release');return fetch(url.href,{...init,cache:'no-store'});}
 }
 return fetch(input,init);
}
export async function recoverCurrentApp(){
 // Do not reload a window with uncommitted learning data.
 await (window as Window & {japaneseHost?:{flush():Promise<unknown>}}).japaneseHost?.flush();
 location.replace(recoveryDestination(location.href));
}
export function isModuleLoadError(message:string){
 return /dynamically imported module|failed to fetch.*module|loading chunk|importing a module script failed|unable to preload css|error loading.*module/i.test(message);
}
