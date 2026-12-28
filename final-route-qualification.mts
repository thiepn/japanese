import {chromium} from 'playwright';
import {preview} from 'vite';
import {practiceEntries} from './practiceCatalogData.ts';
import fs from 'node:fs';
const port=Number(process.env.QUAL_PORT||42911),base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
const routes=[['today','/'],['learn','/?view=learn'],['practice','/?view=practice'],['review','/?view=review'],['library','/?view=library'],['settings','/?view=settings'],['vocabulary','/?module=kotoba&section=vocabulary'],['kanji','/?module=kotoba&section=kanji'],['grammar-academy','/?module=bunshou&section=grammar'],['sentence-academy','/?module=bunshou&section=sentences'],['reading-academy','/?module=bunshou&section=reading'],['dictionary','/?module=kotoba&section=dictionary'],['kana-course','/?module=foundations&section=course#academy'],...practiceEntries.map(x=>[x.id,x.href]),
['progress','/?view=progress'],['kana-settings','/?module=foundations&section=settings#progress/settings'],['word-settings','/?module=kotoba&section=settings'],['sentence-settings','/?module=bunshou&section=settings'],['kana-progress','/?module=foundations&section=progress#progress'],['word-progress','/?module=kotoba&section=progress'],['sentence-progress','/?module=bunshou&section=progress'],['personal-reader','/?module=kotoba&section=immersion&tab=personal'],['sentence-library','/?module=bunshou&section=library'],['word-collections','/?module=kotoba&section=dictionary&tab=library'],['word-notes','/?module=kotoba&section=dictionary&tab=notebook'],['word-compare','/?module=kotoba&section=dictionary&tab=compare'],['kana-charts','/?module=foundations&section=charts#charts'],['capture','/?module=foundations&section=hub#hub'],['sentence-courses','/?module=bunshou&section=courses']];
const rows:any[]=[],errors:string[]=[];
const expected=(path:string)=>{const module=new URL(path,base).searchParams.get('module');return module==='kotoba'?'k':module==='bunshou'?'b':module==='foundations'?'t':'home'};
try{
 for(const lang of (process.env.LANGS||'en,de,ko').split(',')){
  // A new disposable profile for each locale prevents stale retained views hiding failures.
  const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(60000);await p.addInitScript({content:"globalThis.__name=function(x){return x}"});
  p.on('pageerror',e=>errors.push(lang+': '+String(e)));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))errors.push(lang+': '+r.status()+' '+r.url())});
  await p.goto(base);await p.waitForFunction(()=>!!window.studyOptions&&!!window.japaneseNavigate);
  await p.evaluate(async lang=>{await window.studyOptions.save({lang});const k=window.japaneseHost!.K;await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true})},lang);
  for(const mode of (process.env.MODES|| (lang==='de'?'light':'dark')).split(',')){
   await p.evaluate(async mode=>{await window.studyOptions.save({theme:mode})},mode as 'light'|'dark');
   for(const [id,path] of routes){
    if(process.env.ONLY&&!process.env.ONLY.split(',').includes(id))continue;
    const start=Date.now(),err=errors.length;
    try{
     await p.evaluate(path=>window.japaneseNavigate(path),path);
     await p.waitForFunction(([path,key])=>location.search===new URL(path,location.href).search&&document.documentElement.dataset.workspace===key&&!document.querySelector('.route-progress:not([hidden])')&&Array.from(document.querySelectorAll('main')).some(x=>x.getClientRects().length&&x.innerText.trim()),[path,expected(path)],{timeout:60000});
     const elapsed=Date.now()-start;
     for(const width of [320,1440]){
      await p.setViewportSize({width,height:844});await p.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      const measurement=await p.evaluate(()=>{
       const shown=(x:Element)=>!!x.getClientRects().length&&!x.closest('[hidden],[aria-hidden=true]')&&getComputedStyle(x).visibility!=='hidden';
       const main=[...document.querySelectorAll('main')].filter(shown);
       const overflow=document.documentElement.scrollWidth-innerWidth;
       const off=overflow>1?[...document.querySelectorAll('main *')].filter(e=>shown(e)&&e.getBoundingClientRect().right>innerWidth+2&&!e.closest('[class*="overflow-x-auto"],[class*="overflow-auto"]')).slice(0,6).map(e=>({cls:String(e.className).slice(0,120),text:e.textContent?.trim().slice(0,70),right:Math.round(e.getBoundingClientRect().right)})):[];
       const unnamed=main.flatMap(m=>[...m.querySelectorAll('button,a')].filter(e=>shown(e)&&!e.textContent?.trim()&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.getAttribute('title')).map(e=>({cls:String(e.className).slice(0,100),tag:e.tagName}))).slice(0,8);
       return {overflow,off,unnamed,heading:main.flatMap(m=>[...m.querySelectorAll('h1,h2')].filter(shown).map(e=>e.textContent?.trim())).slice(0,3),lang:document.documentElement.lang,mode:document.documentElement.dataset.appearanceMode,alert:!!document.querySelector('[data-testid=study-error-notice]')};
      });
      const row={expectedLang:lang,expectedMode:mode,lang,mode,id,path,width,elapsed,...measurement,errors:errors.slice(err)};rows.push(row);
      // Keep incremental findings if the environment interrupts long runs.
      fs.appendFileSync('verification/final/route-matrix.jsonl',JSON.stringify(row)+'\n');
      if(measurement.overflow>1||measurement.alert||measurement.lang!==lang||measurement.mode!==mode||errors.length!==err)console.log('FAIL',JSON.stringify(row));
     }
    }catch(e){const row={lang,mode,id,path,error:String(e),errors:errors.slice(err)};rows.push(row);fs.appendFileSync('verification/final/route-matrix.jsonl',JSON.stringify(row)+'\n');console.log('FAIL',JSON.stringify(row));}
   }
   console.log('PASS_COMPLETE',lang,mode,rows.length);
  }
  await ctx.close();
 }
 const failures=rows.filter(x=>x.error||x.alert||x.overflow>1||x.errors?.length||x.unnamed?.length||x.expectedLang!==x.lang||x.expectedMode!==x.mode);
 console.log(JSON.stringify({routes:routes.length,rows:rows.length,failures:failures.length,errors,unnamed:rows.filter(x=>x.unnamed?.length).length}));
 if(failures.length||errors.length)process.exitCode=1;
}finally{await browser.close();server.httpServer.close()}
