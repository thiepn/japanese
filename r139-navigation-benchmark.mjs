import { chromium } from 'playwright';
import { preview } from 'vite';
const server=await preview({configFile:false,build:{outDir:process.env.BUILD_DIR||'dist'},preview:{host:'127.0.0.1',port:42895,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
try {
 const results=[];
 for(let i=0;i<3;i++){
  const p=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const start=Date.now();await p.goto('http://127.0.0.1:42895/');
  await p.locator('.journey-main-action:visible').first().waitFor();
  const today=Date.now()-start;
  // Explicitly give the page the same reading time before each cold academy visit.
  await p.waitForTimeout(2200);
  const rows=[];
  for(const [path,selector] of [
   ['/?module=kotoba&section=vocabulary','[data-testid^=cefr-level]'],
   ['/?module=bunshou&section=grammar','[data-testid=learn-view]'],
   ['/?module=foundations&section=course#academy','main h1'],
   ['/?view=library','.jp-grid'],
   ['/?module=kotoba&section=vocabulary','[data-testid^=cefr-level]'],
   ['/?module=bunshou&section=grammar','[data-testid=learn-view]'],
  ]){
   await p.evaluate(path=>{window.__navStart=performance.now();window.japaneseNavigate(path)},path);
   await p.waitForFunction(([path,selector])=>{const u=new URL(path,location.href);return location.search===u.search&&!document.querySelector('.route-progress:not([hidden])')&&Array.from(document.querySelectorAll(selector)).some(x=>x.getClientRects().length)},[path,selector]);
   rows.push(Math.round(await p.evaluate(()=>performance.now()-window.__navStart)));
   await p.waitForTimeout(2200);
  }
  results.push({today,rows,errors});await p.close();
 }
 console.log(JSON.stringify(results));
}finally{await browser.close();server.httpServer.close()}
