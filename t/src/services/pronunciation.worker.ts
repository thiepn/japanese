import { gunzipSync } from 'fflate';
import { pronunciationManifest, pronunciationFile } from './pronunciationPack';
type EmscriptenModule={FS:{mkdir:(path:string)=>void;writeFile:(path:string,data:Uint8Array|string)=>void;readFile:(path:string)=>Uint8Array;unlink:(path:string)=>void};callMain:(args:string[])=>void};
let engine:Promise<EmscriptenModule>|undefined;
const scope=self as unknown as {Module:unknown;importScripts:(url:string)=>void;onmessage:(event:MessageEvent)=>void;postMessage:(value:unknown,transfer?:Transferable[])=>void};
async function init(){
 const manifest=await pronunciationManifest();
 const find=(name:string)=>{const f=manifest.files.find(f=>f.decoded===name);if(!f)throw Error('Incomplete audio pack');return f};
 for(const license of manifest.files.filter(f=>f.name.endsWith('-LICENSE.txt')))await pronunciationFile(license);
 const js=await pronunciationFile(find('engine.js')), wasm=await pronunciationFile(find('engine.wasm'));
 const url=URL.createObjectURL(new Blob([js],{type:'text/javascript'}));
 const mod=await new Promise<EmscriptenModule>((resolve,reject)=>{
  scope.Module={noInitialRun:true,noExitRuntime:true,wasmBinary:new Uint8Array(wasm),print:()=>{},printErr:()=>{},onAbort:reject,onRuntimeInitialized:()=>resolve(scope.Module as EmscriptenModule)};
  try{scope.importScripts(url)}catch(e){reject(e)}
 }).finally(()=>URL.revokeObjectURL(url));
 mod.FS.mkdir('/dic');
 // Load files sequentially to limit peak memory on mobile Safari.
 for(const name of ['char.bin','matrix.bin','sys.dic','unk.dic']){
  const data=await pronunciationFile(find(name));
  const decoded=typeof DecompressionStream==='function'?new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):gunzipSync(new Uint8Array(data));
  mod.FS.writeFile('/dic/'+name,decoded);
 }
 mod.FS.writeFile('/mei.htsvoice',new Uint8Array(await pronunciationFile(find('mei.htsvoice'))));
 return mod;
}
// Open JTalk CLI processes bounded input lines. Split long readings at natural
// punctuation and join the real PCM samples, never silently truncate a passage.
export function splitInput(text:string):string[]{
 const parts:string[]=[];let current='';
 for(const char of text.replace(/[\r\n]+/g,'。')){
  current+=char;
  if(/[。！？!?]/.test(char)||current.length>=200){if(current.trim())parts.push(current);current=''}
 }
 if(current.trim())parts.push(current);return parts;
}
function joinWave(clips:Uint8Array[]){
 if(clips.length===1)return clips[0];
 const chunks:Uint8Array[]=[];let header:Uint8Array|undefined,total=0;
 for(const clip of clips){
  const d=new DataView(clip.buffer,clip.byteOffset,clip.byteLength);
  let i=12,found=false;
  while(i+8<=clip.length){
   const size=d.getUint32(i+4,true),name=String.fromCharCode(...clip.subarray(i,i+4));
   if(name==='data'){
    if(!header)header=clip.slice(0,i+8);
    const chunk=clip.slice(i+8,i+8+size);chunks.push(chunk);total+=chunk.length;found=true;break;
   }
   i+=8+size+(size%2);
  }
  if(!found)throw Error('Invalid generated waveform');
 }
 if(!header)throw Error('No pronunciation generated');
 const output=new Uint8Array(header.length+total);output.set(header);
 const h=new DataView(output.buffer);h.setUint32(4,output.length-8,true);h.setUint32(header.length-4,total,true);
 let offset=header.length;for(const chunk of chunks){output.set(chunk,offset);offset+=chunk.length}return output;
}
let queue=Promise.resolve();
scope.onmessage=({data})=>{
 const {id,text}=data as {id:number;text:string};
 queue=queue.then(async()=>{
  try{
   if(!engine)engine=init().catch(e=>{engine=undefined;throw e});
   const mod=await engine;
   const clips:Uint8Array[]=[];
   for(const part of splitInput(text)){
    mod.FS.writeFile('/text.txt',part+'\n');
    try{mod.FS.unlink('/output.wav')}catch{}
    mod.callMain(['-x','/dic','-m','/mei.htsvoice','-ow','/output.wav','-s','24000','/text.txt']);
    const wav=mod.FS.readFile('/output.wav').slice();
    if(wav.length<100||String.fromCharCode(...wav.subarray(0,4))!=='RIFF')throw Error('Japanese synthesis returned no audio');
    mod.FS.unlink('/output.wav');mod.FS.unlink('/text.txt');clips.push(wav);
   }
   const wav=joinWave(clips);
   scope.postMessage({id,wav:wav.buffer},[wav.buffer]);
  }catch(e){scope.postMessage({id,error:e instanceof Error?e.message:'Independent speech generation failed'})}
 });
};
