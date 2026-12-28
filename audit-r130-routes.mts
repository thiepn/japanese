import {chromium} from "playwright";
import {preview} from "vite";
import {practiceEntries} from "./practiceCatalogData.ts";
import fs from "node:fs";
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:42841,strictPort:true}});
const base='http://127.0.0.1:42841';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});
const ctx=await b.newContext({viewport:{width:360,height:800},serviceWorkers:'block',reducedMotion:'reduce'});
const p=await ctx.newPage();p.setDefaultTimeout(13000);
const results:any[]=[],err:string[]=[],net:string[]=[];
p.on('pageerror',e=>err.push(String(e)));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))net.push(r.status()+' '+r.url())});
const paths=[['today','/'],['learn','/?view=learn'],['practice','/?view=practice'],['review','/?view=review'],['library','/?view=library'],['settings','/?view=settings'],['vocabulary','/?module=kotoba&section=vocabulary'],['kanji','/?module=kotoba&section=kanji'],['grammar-academy','/?module=bunshou&section=grammar'],['sentence-academy','/?module=bunshou&section=sentences'],['reading-academy','/?module=bunshou&section=reading'],['dictionary','/?module=kotoba&section=dictionary'],['kana-course','/?module=foundations&section=course#academy'], ...practiceEntries.map(x=>[x.id,x.href])];
try{
 await p.goto(base);
 await p.locator('main').first().waitFor();
 for(const [id,path] of paths){
  const start=Date.now(),prev=err.length,n=net.length;
  try{
   await p.evaluate(path=>window.japaneseNavigate(path),path);
   await p.waitForFunction(()=>!document.querySelector('.route-progress:not([hidden])')&&!!document.querySelector('main'),{},{timeout:18000});
   await p.waitForTimeout(200);
   const measures=await p.evaluate(()=>({width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,headings:[...document.querySelectorAll('main h1,main h2')].filter(e=>e.getClientRects().length).slice(0,5).map(x=>x.textContent?.trim()),body:[...document.querySelectorAll('main')].filter(e=>e.getClientRects().length).map(x=>(x as HTMLElement).innerText).join(' ').slice(0,350),alert:document.querySelector('[data-testid="study-error-notice"]')?.textContent,active:document.documentElement.dataset.workspace}));
   const result={id,path,ms:Date.now()-start,...measures,errors:err.slice(prev),network:net.slice(n),actual:p.url()};results.push(result);console.log(JSON.stringify(result));
  }catch(e){const result={id,path,error:String(e),pageErrors:err.slice(prev),network:net.slice(n)};results.push(result);console.log(JSON.stringify(result))}
 }
 fs.mkdirSync('verification',{recursive:true});fs.writeFileSync('verification/audit-r130-routes.json',JSON.stringify(results,null,2));
 if(results.some(x=>x.error||x.alert||x.errors?.length||x.network?.length||x.overflow>1||!x.body))throw Error('Route audit found failures; see verification/audit-r130-routes.json');
}finally{await b.close();server.httpServer.close()}
