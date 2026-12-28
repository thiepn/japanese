import { chromium } from 'playwright';
import {preview} from 'vite';
import assert from 'node:assert/strict';
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:42842,strictPort:true}});
const base='http://127.0.0.1:42842';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});
const ctx=await b.newContext({viewport:{width:360,height:800},reducedMotion:'reduce'});
const p=await ctx.newPage();
p.setDefaultTimeout(30000);
const err=[];let failed=0;p.on('pageerror',e=>err.push(String(e)));p.on('dialog',d=>{console.log('dialog',d.message());d.dismiss()});
try{
 await p.goto(base+'/?view=settings');
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:60000});
 await p.getByTestId('resume-offline-download').waitFor({timeout:60000});
 console.log('SHELL_ACTIVE',await p.evaluate(()=>navigator.storage.estimate()));
 // start, interrupt, resume the actual UI download; no fake caches or fixture counts.
 await p.getByTestId('resume-offline-download').click();
 const pause=p.getByRole('button',{name:'Pause',exact:true});
 if(await pause.isVisible()){await p.waitForTimeout(800);if(await pause.isVisible()){await pause.click();await p.getByText(/Paused. Saved files are retained/).waitFor();console.log('PAUSED',await p.locator('main').innerText().then(s=>s.match(/\d+\/1110 cached files/)?.[0]));await p.getByTestId('resume-offline-download').click()}}
 await p.getByText('All offline files verified.',{exact:true}).waitFor({timeout:180000});
 const status=await p.locator('main').innerText();console.log('VERIFIED',status.match(/\d+\/1110 cached files[^\n]*/)?.[0],status.match(/\d+\/1110 last integrity check/)?.[0],await p.evaluate(()=>navigator.storage.estimate()));
 assert.ok(status.includes('1110/1110'));
 await p.evaluate(async()=>window.studyOptions.save({theme:'dark',lang:'en'}));
 await ctx.setOffline(true);
 for(const [name,path,marker] of [
 ['Today','/','YOUR NEXT STEP'],['Learn','/?view=learn','Curriculum explorer'],['Vocabulary','/?module=kotoba&section=vocabulary','A1'],['Kanji','/?module=kotoba&section=kanji','Kanji'],['Grammar','/?module=bunshou&section=grammar','Grammar Academy'],['Reading','/?module=bunshou&section=reading','Reading Academy'],['Listening','/?module=bunshou&section=reading&lab=1','Listening Lab'],['Kana','/?module=foundations&section=course#academy','Kana Curriculum'],['Practice','/?view=practice','Practice'],['Review','/?view=review','Review'],['Library','/?view=library','Library']
 ]){
  try{await p.goto(base+path,{waitUntil:'domcontentloaded'});await p.getByText(marker,{exact:false}).filter({visible:true}).first().waitFor({timeout:20000});await p.waitForFunction(()=>!document.querySelector('.route-progress:not([hidden])'));const m=await p.locator('main').filter({visible:true}).first().innerText();const alerts=await p.getByTestId('study-error-notice').count();assert.equal(alerts,0);console.log('OFFLINE_PASS',name,m.replace(/\n/g,' ').slice(0,130))}catch(e){failed++;console.log('OFFLINE_FAIL',name,String(e).slice(0,300),await p.locator('body').innerText().catch(()=>''));}
 }
 console.log('OFFLINE_PAGE_ERRORS',JSON.stringify(err));assert.equal(failed,0);assert.deepEqual(err,[]);
 await ctx.setOffline(false);
}finally{await b.close();server.httpServer.close()}
