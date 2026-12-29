import test from 'node:test';
import assert from 'node:assert/strict';
import { japaneseVoices, inspectAudioCapabilities, speakJapanese, stopJapaneseAudio, subscribeJapaneseVoices } from './t/src/services/audio';
import { playNativeWord, stopNativeWord, nativeWords } from './k/src/services/nativeWordAudio';
import { createHash } from 'node:crypto';

function mockSpeech() {
 const originalWindow=globalThis.window, originalUtter=globalThis.SpeechSynthesisUtterance;
 const utterances:any[]=[];
 let voices:any[]=[];
 const speech=Object.assign(new EventTarget(),{
  paused:true,resume(){this.paused=false},cancel(){},
  getVoices:()=>voices,speak(u:any){utterances.push(u)}
 });
 Object.defineProperty(globalThis,'window',{configurable:true,value:Object.assign(new EventTarget(),{speechSynthesis:speech})});
 Object.defineProperty(globalThis,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(public text:string){}}});
 return {speech,utterances,voices:(items:any[])=>{voices=items},restore(){stopJapaneseAudio();Object.defineProperty(globalThis,'window',{configurable:true,value:originalWindow});Object.defineProperty(globalThis,'SpeechSynthesisUtterance',{configurable:true,value:originalUtter});}};
}
const ja={voiceURI:'ja-device',name:'Japanese',lang:'ja-JP',localService:true};
const en={voiceURI:'en',name:'English',lang:'en-US',localService:true};
test('delayed Japanese discovery without voiceschanged; refresh on PWA resume and unsubscribe',async()=>{
 const m=mockSpeech();let changes=0;const unsub=subscribeJapaneseVoices(()=>changes++);
 try{
  assert.equal(inspectAudioCapabilities().hasJapaneseVoice,false);
  m.voices([en]);assert.equal(japaneseVoices().length,0);
  m.voices([en,ja]);await new Promise(r=>setTimeout(r,850));
  assert.equal(changes,1);assert.equal(inspectAudioCapabilities().hasJapaneseVoice,true);
  m.voices([en]);window.dispatchEvent(new Event('pageshow'));assert.equal(changes,2);
  unsub();m.voices([ja]);window.dispatchEvent(new Event('focus'));assert.equal(changes,2);
 }finally{unsub();m.restore();}
});
test('never uses non-Japanese voice; stale desktop preference selects Japanese local voice; synchronous speak and resume',()=>{
 const m=mockSpeech();try{
  let error='';m.voices([en]);assert.equal(speakJapanese('日本語',{onError:e=>error=e}),false);assert.match(error,/No Japanese/);assert.equal(m.utterances.length,0);
  m.voices([en,ja]);let started=0,completed=0;
  assert.equal(speakJapanese('日本語',{preferredVoiceUri:'stale-desktop',rate:1.1,volume:.5,onStart:()=>started++,onEnd:()=>completed++}),true);
  const u=m.utterances[0];assert.equal(u.voice,ja);assert.equal(u.lang,'ja-JP');assert.equal(u.rate,1.1);assert.equal(u.volume,.5);assert.equal(m.speech.paused,false);
  u.onstart();u.onend();assert.equal(started,1);assert.equal(completed,1);
 }finally{m.restore();}
});
test('cancel and interruption settle once; stale callbacks cannot end a newer request',()=>{
 const m=mockSpeech();try{
  m.voices([ja]);let cancelled=0,completed=0,errors=0;
  speakJapanese('一',{onCancel:()=>cancelled++,onEnd:()=>completed++});
  const stale=m.utterances[0].onend;
  speakJapanese('二',{onError:()=>errors++,onEnd:()=>completed++});stale();
  assert.equal(cancelled,1);assert.equal(completed,0);
  const u=m.utterances[1];u.onerror({error:'interrupted'});assert.equal(errors,1);assert.equal(u.onend,null);
 }finally{m.restore();}
});
test('silent mobile engine produces a bounded error, not a fake completion',async(t)=>{
 const m=mockSpeech();t.mock.timers.enable({apis:['setTimeout']});try{
  m.voices([ja]);let error='';speakJapanese('日本語',{onError:e=>error=e});
  t.mock.timers.tick(6000);assert.match(error,/did not start/);
 }finally{m.restore();t.mock.timers.reset();}
});
test('blocked native recording retries verified bytes in a fresh tap; no second download',async()=>{
 const oldAudio=globalThis.Audio,oldFetch=globalThis.fetch;
 const originalCaches=globalThis.caches;
 const bytes=new Uint8Array([1,2,3]);const word={...nativeWords[0],bytes:3,hash:createHash('sha256').update(bytes).digest('base64')};
 let fetches=0,plays=0,blocked=true,error='',ends=0;const elements:any[]=[];
 class Media {
  src:string;onplaying:any;onended:any;onerror:any;
  constructor(src=''){this.src=src;elements.push(this)}
  pause(){} load(){} removeAttribute(){this.src=''}
  play(){if(this.src.startsWith('data:'))return Promise.resolve();plays++;if(blocked)return Promise.reject(new DOMException('blocked','NotAllowedError'));this.onplaying?.();return Promise.resolve();}
 }
 Object.defineProperty(globalThis,'Audio',{configurable:true,value:Media});
 Object.defineProperty(globalThis,'caches',{configurable:true,value:{open:async()=>({match:async()=>undefined})}});
 globalThis.fetch=async()=>{fetches++;return new Response(bytes)};
 try{
  await playNativeWord(word,1,1,()=>ends++,e=>error=e??'');
  await new Promise(r=>setImmediate(r));assert.match(error,/Tap Native again/);assert.equal(fetches,1);
  blocked=false;const pending=playNativeWord(word,1,1,()=>ends++,()=>assert.fail('retry failed'));
  assert.equal(plays,2); // play called synchronously before any await.
  await pending;elements.at(-1).onended();assert.equal(fetches,1);assert.equal(ends,1);
 }finally{stopNativeWord();Object.defineProperty(globalThis,'Audio',{configurable:true,value:oldAudio});Object.defineProperty(globalThis,'caches',{configurable:true,value:originalCaches});globalThis.fetch=oldFetch;}
});
