import { chromium, devices } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:42912,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
try{
 for(const name of ['Pixel 7','iPhone 13']){
  const ctx=await browser.newContext({...devices[name],serviceWorkers:'allow'});
  try{
   const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    Object.defineProperty(window,'Worker',{value:undefined,configurable:true});
    const calls=[];window.audioFixture={voices:[],calls,mode:'success'};
    const speech=Object.assign(new EventTarget(),{
      getVoices:()=>window.audioFixture.voices,paused:false,pending:false,speaking:false,cancel(){},resume(){},
      speak(u){calls.push({voice:u.voice?.voiceURI,lang:u.lang,text:u.text,activation:navigator.userActivation.isActive});
        if(window.audioFixture.mode==='success'){setTimeout(()=>{u.onstart?.();u.onend?.()},40);}
        else if(window.audioFixture.mode==='blocked')setTimeout(()=>u.onerror?.({error:'not-allowed'}),40);
      }
    });
    Object.defineProperty(window,'speechSynthesis',{value:speech,configurable:true});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text;}},configurable:true});
   });
   await page.goto('http://127.0.0.1:42912/?view=settings');
   const test=page.getByRole('button',{name:'Test Japanese audio'});await test.waitFor();
   await test.tap();await page.getByText(/No Japanese voice detected\. Install/).waitFor();
   await page.evaluate(()=>{window.audioFixture.voices=[{voiceURI:'en',name:'English',lang:'en-US',localService:true},{voiceURI:'ja',name:'Japanese test',lang:'ja-JP',localService:true}];});
   await page.getByRole('option',{name:'Japanese test'}).waitFor({state:'attached'});
   await test.tap();await page.getByText('Playback ended',{exact:true}).waitFor();
   const calls=await page.evaluate(()=>window.audioFixture.calls);assert.equal(calls.length,1);assert.equal(calls[0].voice,'ja');assert.equal(calls[0].lang,'ja-JP');assert.equal(calls[0].activation,true);
   await page.evaluate(()=>{window.audioFixture.mode='blocked'});await test.tap();await page.getByText(/Japanese speech failed \(not-allowed\)/).waitFor();
   await page.evaluate(()=>{window.audioFixture.mode='success'});await test.tap();await page.getByText('Playback ended',{exact:true}).waitFor();
   await page.evaluate(()=>{window.audioFixture.voices=[];window.dispatchEvent(new Event('pageshow'));});await page.getByText(/No fallback device voice detected/).waitFor();
   assert.deepEqual(errors,[]);
   console.log(name+': Chromium touch emulation PASS (mocked device speech; delayed enumeration, activation, error, retry, pageshow).');
  }finally{await ctx.close();}
 }
}finally{await browser.close();server.httpServer.close();}
