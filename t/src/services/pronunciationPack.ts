// All files are same-origin static assets. Cache name is deliberately isolated
// from curriculum, native recordings and learner storage.
export const pronunciationRoot='/pronunciation-v2/';
export const pronunciationCache='thiepn-pronunciation-v2';
export interface PackFile {name:string;decoded:string;bytes:number;sha256:string}
export interface PronunciationManifest {schema:1;version:string;files:PackFile[];bytes:number}
async function storage(){try{return await caches.open(pronunciationCache)}catch{return undefined}}
export async function pronunciationManifest(signal?:AbortSignal):Promise<PronunciationManifest>{
 const cache=await storage(),url=pronunciationRoot+'manifest.json';
 let response:Response|undefined;
 try{response=await fetch(url,{signal,cache:'no-cache'});if(!response.ok)throw Error('Audio pack unavailable')}catch(e){if(signal?.aborted)throw e;response=await cache?.match(url)}
 if(!response?.ok)throw Error('Audio pack unavailable');
 const manifest=await response.clone().json() as PronunciationManifest;
 if(manifest.schema!==1||!Array.isArray(manifest.files)||!manifest.files.length||!manifest.files.every(f=>/^[a-zA-Z0-9.-]+$/.test(f.name)&&/^[a-zA-Z0-9.-]+$/.test(f.decoded)&&/^[a-f0-9]{64}$/.test(f.sha256)&&f.bytes>0))throw Error('Invalid audio pack');
 try{await cache?.put(url,response)}catch{}
 return manifest;
}
async function digest(data:ArrayBuffer){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')}
export async function pronunciationFile(file:PackFile,signal?:AbortSignal,requiredStorage=false):Promise<ArrayBuffer>{
 const url=pronunciationRoot+file.name+'?v='+file.sha256,cache=await storage();
 if(requiredStorage&&!cache)throw Error('Offline storage unavailable');
 const check=async (r:Response)=>{if(!r.ok)throw Error('Audio asset unavailable');const data=await r.arrayBuffer();if(data.byteLength!==file.bytes||await digest(data)!==file.sha256)throw Error('Audio asset integrity mismatch');return data};
 const stored=await cache?.match(url);
 if(stored){try{return await check(stored)}catch{await cache?.delete(url)}}
 const data=await check(await fetch(url,{signal}));
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 try{await cache?.put(url,new Response(data))}catch(e){if(requiredStorage)throw e}
 return data;
}
export async function pronunciationProgress(manifest:PronunciationManifest){
 const cache=await storage();let bytes=0;
 if(cache)for(const f of manifest.files)if(await cache.match(pronunciationRoot+f.name+'?v='+f.sha256))bytes+=f.bytes;
 return bytes;
}
export async function downloadPronunciationPack(manifest:PronunciationManifest,signal:AbortSignal,progress:(bytes:number)=>void){
 let done=0;for(const f of manifest.files){await pronunciationFile(f,signal,true);progress(done+=f.bytes)}
}
export async function removePronunciationPack(){await caches.delete(pronunciationCache)}
