import {chromium} from 'playwright';
import {preview} from 'vite';
import assert from 'node:assert/strict';
const port=42912,base='http://127.0.0.1:'+port,baseline=process.env.BASELINE==='1';
const server=await preview({configFile:false,build:{outDir:process.env.BUILD_DIR||'dist'},preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
const p=await context.newPage();p.setDefaultTimeout(60000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true,effectiveType:'3g',type:'cellular'},configurable:true}));
const go=async path=>{
 await p.evaluate(path=>window.japaneseNavigate(path),path);
 await p.waitForFunction(path=>location.search===new URL(path,location.href).search&&!document.querySelector('.route-progress:not([hidden])')&&document.documentElement.dataset.workspace==='k',path);
};
try{
 await p.goto(base);await p.waitForFunction(()=>!!window.japaneseHost&&!!window.japaneseNavigate);
 await p.evaluate(async()=>{const k=window.japaneseHost.K;await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true})});
 for(const [path,pattern,marker] of [
  ['/?module=kotoba&section=practice&tab=scenarios','**/data/v4-scenarios.json*','practice-v4-scenarios'],
  ['/?module=kotoba&section=practice&tab=listening','**/data/v4-specialized.json*','mora'],
  ['/?module=kotoba&section=practice&tab=collocations','**/data/v4-collocations.json*','practice-collocations-studio'],
  ['/?module=kotoba&section=immersion','**/data/v4-immersion-series.json*','series'],
 ]){
  let fail=true,count=0;
  await p.route(pattern,async r=>{count++;if(fail)await r.fulfill({status:503,contentType:'text/plain',body:'Injected optional pack outage'});else await r.continue()});
  const failure=p.waitForResponse(r=>r.url().includes(pattern.split('/').at(-1).replace('*',''))&&r.status()===503);
  await go(path);await failure;
  if(baseline){
   await p.waitForTimeout(700);assert.equal(await p.getByTestId('pack-load-notice').count(),0);
   console.log('BASELINE SILENT_FAILURE',marker,await p.locator('main:visible').innerText().then(t=>t.slice(-160)));
  }else{
   const notice=p.getByTestId('pack-load-notice').filter({has:p.getByRole('button',{name:'Retry',exact:true})});await notice.waitFor();
   assert.ok((await notice.innerText()).includes('Unavailable'));fail=false;await notice.getByRole('button',{name:'Retry',exact:true}).click();
   await notice.waitFor({state:'hidden'});
   await p.getByTestId('pack-load-notice').filter({visible:true}).waitFor({state:'hidden'});
   const ready={'practice-v4-scenarios':'[data-testid=scenarios-mode-branching]','mora':'[data-testid=lab-tab-mora]','practice-collocations-studio':'[data-testid=v4-collocation-search]','series':'[data-testid^=series-card-]'}[marker];await p.locator(ready).first().waitFor();
   assert.ok(count>=2,'retry must request failed pack');assert.equal(await p.getByTestId('study-error-notice').count(),0);
   console.log('RECOVERY PASS',marker,count);
  }
  await p.unroute(pattern);await go('/?module=kotoba&section=vocabulary');
 }
 // A missing advanced vocabulary pack must never mark the full tokenizer ready.
 let failB2=true,requests=0;
 await p.route('**/data/vocab-b2.json*',async r=>{requests++;if(failB2)await r.fulfill({status:503,body:'Injected incomplete tokenizer'});else await r.continue()});
 // Use a cold document reload to make sure Immersion's initial tab is personal.
 const response=p.waitForResponse(r=>r.url().includes('/data/vocab-b2.json')&&r.status()===503);
 await p.goto(base+'/?module=kotoba&section=immersion&tab=personal');await response;
 const analyze=p.getByTestId('analyze-personal-text-btn');await analyze.waitFor();
 if(baseline){await p.waitForTimeout(600);assert.equal(await analyze.isEnabled(),true);console.log('BASELINE PARTIAL TOKENIZER accepted analysis');}
 else{
  const notice=p.getByTestId('pack-load-notice').filter({hasText:'Vocabulary analysis'});await notice.getByRole('button',{name:'Retry'}).waitFor();assert.equal(await analyze.isEnabled(),false);
  failB2=false;await notice.getByRole('button',{name:'Retry'}).click();await p.waitForFunction(()=>!document.querySelector('[data-testid=analyze-personal-text-btn]')?.hasAttribute('disabled'));await analyze.click();await p.getByTestId('tokenized-reader-output').waitFor();assert.ok(requests>=2);console.log('TOKENIZER RECOVERY PASS');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();server.httpServer.close()}
