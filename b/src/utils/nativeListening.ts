import { primeRecordingElement, playVerifiedBlob } from '../../../t/src/services/recordingPlayback';
import manifest from '../data/nativeListeningR124.json';
import {advanceAudioGeneration,cancelSpeech,isAudioGenerationCurrent,speakJapaneseSentence} from './audio';
import type {UiLanguage} from '../types/curriculum';

export type Clip={path:string;sha256:string;bytes:number;duration:number;speaker:string;mime:'audio/mpeg'|'audio/ogg'|'audio/wav'};
export type ListeningPack={id:string;title:Record<UiLanguage,string>;scriptSha256:string;locale:'ja-JP';kind:'human-native';license:string;attribution:string;source:string;version:string;full:Clip;turns:Clip[]};
export function parseListeningManifest(value:unknown):ListeningPack[]{
 const m=value as {schema:number;packs:ListeningPack[]};
 if(m?.schema!==1||!Array.isArray(m.packs))throw Error('Invalid audio catalogue');
 const ids=new Set<string>();
 for(const p of m.packs){
  if(!p||!/^[-a-z0-9]+$/.test(p.id)||ids.has(p.id)||!/^[-a-z0-9.]+$/.test(p.version)||p.locale!=='ja-JP'||p.kind!=='human-native'||!p.license?.trim()||!p.attribution?.trim()||!p.source?.trim()||!['en','ko','de'].every(l=>typeof p.title?.[l as UiLanguage]==='string'&&p.title[l as UiLanguage].trim())||!(/^[a-f0-9]{64}$/).test(p.scriptSha256)||!Array.isArray(p.turns)||!p.turns.length)throw Error('Invalid recording provenance');
  const files=[p.full,...p.turns],paths=new Set<string>();
  for(const c of files){
   if(!c||!/^\/native-audio\/[a-z0-9./_-]+\.(mp3|ogg|wav)$/.test(c.path)||c.path.split('/').includes('..')||paths.has(c.path)||!(/^[a-f0-9]{64}$/).test(c.sha256)||!Number.isSafeInteger(c.bytes)||c.bytes<1||c.bytes>30*1024*1024||!Number.isFinite(c.duration)||c.duration<=0||!c.speaker?.trim()||!['audio/mpeg','audio/ogg','audio/wav'].includes(c.mime))throw Error('Invalid recording asset');
   paths.add(c.path);
  }
  ids.add(p.id);
 }
 return m.packs;
}
export const listeningPacks=parseListeningManifest(manifest);
const packName=(p:ListeningPack)=>'thiepn-native-listening-v1-'+p.id+'-'+p.version+'-'+p.scriptSha256.slice(0,16);
const marker='/native-audio/installed.json';
const files=(p:ListeningPack)=>[p.full,...p.turns];
export const packBytes=(p:ListeningPack)=>files(p).reduce((n,c)=>n+c.bytes,0);
const sha=async(b:ArrayBuffer)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
export async function packInstalled(p:ListeningPack){
 try{const name=packName(p);if(!(await caches.keys()).includes(name))return false;
 const cache=await caches.open(name);
 if(!(await cache.match(marker)))return false;
 return (await Promise.all(files(p).map(c=>cache.match(c.path)))).every(Boolean);
 }catch{return false;}
}
const pending=new Set<string>();
export async function downloadListeningPack(p:ListeningPack,signal:AbortSignal,progress:(done:number,total:number)=>void){
 const name=packName(p);if(pending.has(name))throw Error('Already downloading');pending.add(name);
 try{
  if(await packInstalled(p))return;
  const cache=await caches.open(name);await cache.delete(marker);
  let done=0; const total=packBytes(p);progress(done,total);
  for(const c of files(p)){
   signal.throwIfAborted();
   const response=await fetch(c.path,{signal,cache:'no-store'});
   if(!response.ok)throw Error('Audio download failed');
   const bytes=await response.arrayBuffer();
   if(bytes.byteLength!==c.bytes||await sha(bytes)!==c.sha256)throw Error('Audio integrity mismatch');
   signal.throwIfAborted();
   await cache.put(c.path,new Response(bytes,{headers:{'Content-Type':c.mime}}));
   done+=bytes.byteLength;progress(done,total);
  }
  signal.throwIfAborted();await cache.put(marker,new Response(p.version));
 }catch(e){await caches.delete(name).catch(()=>false);throw e;}
 finally{pending.delete(name);}
}
export async function removeListeningPack(p:ListeningPack){if(pending.has(packName(p)))throw Error('Download in progress');await caches.delete(packName(p));}
export async function recordingAvailable(p:ListeningPack,script:string){return p.turns.length===script.split('\n').length&&await sha(new TextEncoder().encode(script).buffer)===p.scriptSha256&&await packInstalled(p);}
export const findListeningPack=(id:string)=>listeningPacks.find(p=>p.id===id);
async function recording(p:ListeningPack,script:string,turn?:number){
 if(!await recordingAvailable(p,script))return undefined;
 const c=turn===undefined?p.full:p.turns[turn];if(!c)return undefined;
 const cache=await caches.open(packName(p));const response=await cache.match(c.path);if(!response)return undefined;
 const bytes=await response.arrayBuffer();if(bytes.byteLength!==c.bytes||await sha(bytes)!==c.sha256)return undefined;
 return new Blob([bytes],{type:c.mime});
}
export const spokenTurn=(line:string)=>line.replace(/^[^：:\n]{1,12}[：:]\s*/,'').trim();
export function playListening(id:string,script:string,turn:number|undefined,rate:number,lang:UiLanguage,voice:string|undefined,onStart:()=>void,onEnd:()=>void,onError:(s:string)=>void,onSource:(s:'recording'|'device')=>void){
 cancelSpeech();
 const token=advanceAudioGeneration();
 let cancelled=false,audio:HTMLAudioElement|undefined,cleanup:(()=>void)|undefined,speechToken:number|undefined;
 const active=()=>!cancelled&&isAudioGenerationCurrent(speechToken??token);
 const dispose=()=>{cleanup?.();cleanup=undefined;if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio=undefined;}};
 const fail=()=>{if(active())onError(lang==='ko'?'일본어 음성을 재생할 수 없습니다. 다시 시도하거나 대본을 사용하세요.':lang==='de'?'Japanische Wiedergabe nicht möglich. Erneut versuchen oder das Transkript nutzen.':'Japanese audio could not play. Retry or use the transcript.');};
 const fallback=()=>{
  if(!active())return;
  dispose();onSource('device');
  const lines=turn===undefined?script.split('\n').map(spokenTurn):[spokenTurn(script.split('\n')[turn]??'')];
  const say=(i:number)=>{
   if(!active())return;
   if(i===lines.length){onEnd();return;}
   speechToken=speakJapaneseSentence(lines[i],rate,()=>{if(i===0)onStart()},()=>say(i+1),onError,voice,lang);
  };
  say(0);
 };
 const pack=findListeningPack(id);
 if(!pack)fallback();
 else {
  audio=primeRecordingElement();
  void recording(pack,script,turn).then(blob=>{
   if(!active()){dispose();return;}
   if(!blob){fallback();return;}
   let started=false;
   onSource('recording');
   cleanup=playVerifiedBlob(audio!,blob,Math.max(.6,Math.min(1.4,rate)),1,
     ()=>{if(active()){started=true;onStart();}},
     ()=>{if(active()){dispose();onEnd();}},
     ()=>{if(active()){if(started){dispose();fail();}else fallback();}else dispose();});
  }).catch(()=>fallback());
 }
 return ()=>{cancelled=true;dispose();if(isAudioGenerationCurrent(speechToken??token))cancelSpeech();};
}
