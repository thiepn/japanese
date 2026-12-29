import { primeRecordingElement, playVerifiedBlob } from './recordingPlayback';
import type {SpeakOptions} from './audio';
export function independentSupported(){return typeof window!=='undefined'&&typeof Worker==='function'&&typeof WebAssembly==='object'&&typeof Audio==='function'&&typeof crypto?.subtle!=='undefined'}
let worker:Worker|undefined,seq=0,idle:ReturnType<typeof setTimeout>|undefined;
const pending=new Map<number,{resolve:(b:Blob)=>void;reject:(e:Error)=>void}>();
function resetWorker(reason:string){clearTimeout(idle);worker?.terminate();worker=undefined;for(const p of pending.values())p.reject(Error(reason));pending.clear()}
function render(text:string){
 clearTimeout(idle);
 if(!worker){
  worker=new Worker('/pronunciation-worker-v2.js');
  worker.onmessage=({data})=>{const p=pending.get(data.id);if(!p)return;pending.delete(data.id);if(!pending.size)idle=setTimeout(()=>resetWorker('Idle engine released'),180000);data.error?p.reject(Error(data.error)):p.resolve(new Blob([data.wav],{type:'audio/wav'}))};
  worker.onerror=()=>resetWorker('Independent pronunciation engine could not start');
 }
 const id=++seq;
 return new Promise<Blob>((resolve,reject)=>{pending.set(id,{resolve,reject});worker!.postMessage({id,text})});
}
let retry:{text:string;blob:Blob}|undefined;
let context:AudioContext|undefined;
export function unlockIndependentAudio(){
 try{const C=window.AudioContext??(window as unknown as {webkitAudioContext?:typeof AudioContext}).webkitAudioContext;if(!C)return;context??=new C();if(context.state!=='running')void context.resume().catch(()=>{});return context}catch{return undefined}
}
export function startIndependent(text:string,opts:SpeakOptions,finish:(kind:'end'|'error'|'cancel',reason?:string)=>void){
 const element=primeRecordingElement(),ctx=unlockIndependentAudio();
 let closed=false,started=false,dispose:(()=>void)|undefined,source:AudioBufferSourceNode|undefined,gain:GainNode|undefined;
 const rate=Math.min(opts.rateBounds?.[1]??1.2,Math.max(opts.rateBounds?.[0]??.65,opts.rate??.9));
 const volume=Math.min(1,Math.max(0,opts.volume??.9));
 const timer=setTimeout(()=>{resetWorker('Japanese audio download timed out');settle('error','Independent audio download timed out. Connect to the internet or download the pronunciation pack.')},90000);
 const settle=(kind:'end'|'error'|'cancel',reason?:string)=>{if(closed)return;closed=true;clearTimeout(timer);dispose?.();if(source){source.onended=null;try{source.stop()}catch{}source.disconnect()}gain?.disconnect();element.pause();element.removeAttribute('src');element.load();finish(kind,reason)};
 const play=(blob:Blob)=>{
  if(closed)return;clearTimeout(timer);retry={text,blob};
  dispose=playVerifiedBlob(element,blob,rate,volume,()=>{started=true;opts.onStart?.()},()=>settle('end'),async(error)=>{
   if(closed)return;
   // Web Audio is unlocked synchronously by the original tap. It also covers
   // installed iOS PWAs that reject an asynchronous HTMLMediaElement play.
   if(!started&&ctx?.state==='running')try{
    const buffer=await ctx.decodeAudioData(await blob.arrayBuffer());if(closed)return;
    source=ctx.createBufferSource();gain=ctx.createGain();source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=volume;source.connect(gain);gain.connect(ctx.destination);source.onended=()=>settle('end');source.start();opts.onStart?.();return;
   }catch{}
   settle('error',(error as Error)?.name==='NotAllowedError'?'Playback blocked. Tap audio again.':'Independent audio playback failed. Tap to retry.');
  });
 };
 if(retry?.text===text)play(retry.blob);
 else render(text).then(play,()=>settle('error','Independent Japanese audio unavailable. Connect to the internet or download the pronunciation pack.'));
 return ()=>settle('cancel');
}
