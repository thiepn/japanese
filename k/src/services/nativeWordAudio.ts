import manifest from '../data/nativeWordR127.json';

export const levels = ['A1','A2','B1','B2','C1'] as const;
export type WordLevel = typeof levels[number];
export type NativeWord = { level:WordLevel; id:string; form:string; reading:string; file:string; bytes:number; hash:string };
const base='https://media.kanjialive.com/examples_audio/audio-mp3/';
export const nativeWordCache='thiepn-japanese-native-words-r127-v1';
export const nativeWords:NativeWord[]=manifest.map(([level,id,form,reading,file,bytes,hash])=>({
 level:level as WordLevel,id:String(id),form:String(form),reading:String(reading),file:String(file),bytes:Number(bytes),hash:String(hash)
}));
const exact=new Map(nativeWords.map(w=>[JSON.stringify([w.form,w.reading]),w]));
export function findNativeWord(form:string,reading?:string){
 return reading?exact.get(JSON.stringify([form,reading])):undefined;
}
export function nativeWordUrl(word:NativeWord){return base+encodeURIComponent(word.file)}
export const wordPack=(level:WordLevel)=>nativeWords.filter(w=>w.level===level);
export async function verifiedAudio(word:NativeWord,response:Response){
 if(!response.ok || response.type==='opaque')throw new Error('Audio unavailable');
 const data=await response.arrayBuffer();
 if(data.byteLength!==word.bytes)throw new Error('Audio size mismatch');
 const hash=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',data))));
 if(hash!==word.hash)throw new Error('Audio checksum mismatch');
 return new Blob([data],{type:'audio/mpeg'});
}
async function cacheOpen(){return await caches.open(nativeWordCache)}
export async function loadNativeWord(word:NativeWord,signal?:AbortSignal,save=false){
 const url=nativeWordUrl(word);
 let cache:Cache|undefined;
 try{cache=await cacheOpen()}catch(e){if(save)throw e}
 const stored=await cache?.match(url);
 if(stored){
  try{return await verifiedAudio(word,stored)}
  catch{await cache?.delete(url)}
 }
 const response=await fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal});
 const blob=await verifiedAudio(word,response);
 if(save){
  if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
  if(!cache)throw new Error('Offline storage unavailable');
  await cache.put(url,new Response(blob,{headers:{'Content-Type':'audio/mpeg'}}));
 }
 return blob;
}
export async function packProgress(level:WordLevel){
 const cache=await cacheOpen();
 const keys=new Set((await cache.keys()).map(r=>r.url));
 return wordPack(level).filter(w=>keys.has(nativeWordUrl(w))).length;
}
export async function downloadWordPack(level:WordLevel,signal:AbortSignal,onProgress:(n:number,total:number)=>void){
 const words=wordPack(level);let cursor=0,completed=0,failed=0;
 // A bounded queue; verified completed clips remain for retries. No learner storage touched.
 await Promise.all(Array.from({length:4},async()=>{
  while(!signal.aborted && failed<8){
   const word=words[cursor++];if(!word)return;
   try{await loadNativeWord(word,signal,true);completed++}
   catch{if(!signal.aborted)failed++}
   onProgress(completed,words.length);
  }
 }));
 if(signal.aborted)throw new DOMException('Cancelled','AbortError');
 if(failed)throw new Error(failed+' recordings could not be downloaded');
 return completed;
}
export async function removeWordPack(level:WordLevel){
 const cache=await cacheOpen();
 await Promise.all(wordPack(level).map(w=>cache.delete(nativeWordUrl(w))));
}
let active:{cancel:()=>void}|null=null;
export function stopNativeWord(){active?.cancel()}
export async function playNativeWord(word:NativeWord,rate:number,volume:number,onEnd:()=>void,onError:()=>void){
 stopNativeWord();
 const abort=new AbortController(),audio=new Audio();
 let objectUrl:string|undefined,finished=false;
 const finish=(error=false)=>{
  if(finished)return;finished=true;abort.abort();audio.pause();audio.removeAttribute('src');
  if(objectUrl)URL.revokeObjectURL(objectUrl);
  if(active===owner)active=null;
  error?onError():onEnd();
 };
 const owner={cancel:()=>finish()};active=owner;
 try{
  const blob=await loadNativeWord(word,abort.signal);
  if(finished)return;
  objectUrl=URL.createObjectURL(blob);audio.src=objectUrl;
  audio.playbackRate=Math.min(2,Math.max(0.5,rate||1));audio.volume=Math.max(0,Math.min(1,volume));
  audio.onended=()=>finish();audio.onerror=()=>finish(true);
  await audio.play();
 }catch{if(!finished)finish(true)}
}
