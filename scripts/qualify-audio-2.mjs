import {chromium,webkit,devices} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
const base=process.env.AUDIO_BASE_URL||'http://127.0.0.1:42920';
const staticRoot=resolve('dist');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.woff2':'font/woff2','.wasm':'application/wasm','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=process.env.AUDIO_BASE_URL?null:createServer(async(req,res)=>{
 try{
  const path=resolve(staticRoot,'.'+new URL(req.url,base).pathname);
  if(path!==staticRoot&&!path.startsWith(staticRoot+'/'))throw Error('Invalid path');
  const file=path===staticRoot?resolve(staticRoot,'index.html'):path;
  const bytes=await readFile(file);res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(bytes);
 }catch{res.statusCode=404;res.end()}
});
if(server)await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(42920,'127.0.0.1',resolve)});
const useWebKit=process.env.AUDIO_WEBKIT==='1';
const browser=await (useWebKit?webkit:chromium).launch(useWebKit?{}:{executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 for(const name of useWebKit?['iPhone 13']:['Pixel 7','iPhone 13']){
  const context=await browser.newContext({...devices[name],serviceWorkers:'allow'});
  try{
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    // Do not mock media playback, AudioContext, WASM, or the worker.
    const speech=Object.assign(new EventTarget(),{getVoices:()=>[],cancel(){},speak(){throw Error('Device TTS must not be invoked')}});
    Object.defineProperty(window,'speechSynthesis',{value:speech,configurable:true});
   });
   await page.goto(base+'/?view=settings',{waitUntil:'domcontentloaded'});
   const test=page.getByRole('button',{name:'Test Japanese audio'});
   await test.waitFor();
   const start=Date.now();await test.tap();await page.getByText('Playback ended',{exact:true}).waitFor({timeout:120000});
   console.log(name+': real generated settings playback completed, cold '+(Date.now()-start)+' ms');
   const download=page.getByRole('button',{name:'Download / resume pronunciation pack'});if(await download.isVisible())await download.click();
   await page.getByRole('button',{name:'Remove pronunciation download'}).waitFor({timeout:120000});
   await page.evaluate(async()=>{await navigator.serviceWorker.ready});
   await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,{},{timeout:120000}).catch(async()=>{await page.reload();await page.waitForFunction(()=>navigator.serviceWorker.controller!==null)});
   await context.setOffline(true);
   await page.reload();await test.waitFor({timeout:60000});
   await test.tap();await page.getByText('Playback ended',{exact:true}).waitFor({timeout:90000});
   console.log(name+': offline reload and real generated playback completed');
   // Repeated and extended source text checks are run with actual WASM and
   // cached pack bytes, not browser TTS or artificial waveforms.
   const samples=await page.evaluate(async()=>{
    const w=new Worker('/pronunciation-worker-v2.js');
    const texts=['カ','しんぶん','東京で友達と会いました。','この本を読み終わったら、図書館に返してください。','今日は日本語の勉強をします。'.repeat(20)];
    try{
     const output=[];
     for(let id=0;id<texts.length;id++){
      const wav=await new Promise((resolve,reject)=>{w.onmessage=e=>e.data.error?reject(Error(e.data.error)):resolve(e.data.wav);w.onerror=reject;w.postMessage({id,text:texts[id]})});
      const d=new DataView(wav),bytes=new Uint8Array(wav);let peak=0,pcm=0;
      for(let i=12;i+8<=bytes.length;){const size=d.getUint32(i+4,true);if(String.fromCharCode(...bytes.subarray(i,i+4))==='data'){pcm=size;for(let n=i+8;n+1<i+8+size;n+=2)peak=Math.max(peak,Math.abs(d.getInt16(n,true)));break}i+=8+size+(size%2)}
      output.push({chars:texts[id].length,bytes:bytes.length,pcm,peak});
     }
     return output;
    }finally{w.terminate()}
   });
   assert.ok(samples.every(s=>s.pcm>0&&s.peak>200));assert.ok(samples.at(-1).pcm>samples[2].pcm*10);
   assert.deepEqual(errors,[]);
   console.log(name+': offline kana, word, sentences and long passage actual waveforms:',JSON.stringify(samples));
  }finally{await context.close()}
 }
}finally{await browser.close();server?.close()}
