import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42904,base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:320,height:800},isMobile:true,hasTouch:true,serviceWorkers:'block'});
const p=await ctx.newPage();p.setDefaultTimeout(20000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true,effectiveType:'3g',type:'cellular'},configurable:true}));
let manifests=0;
await p.route('**/data/manifest.json*',async route=>{manifests++;await new Promise(r=>setTimeout(r,2000));await route.continue()});
await p.route('**/assets/Workspace-*.js',async route=>{await new Promise(r=>setTimeout(r,750));await route.continue()});
try{
 await p.goto(base+'/?view=practice&skill=words');
 const catalog=p.getByTestId('practice-catalog-r95');await catalog.waitFor();
 await p.evaluate(async()=>{await window.studyOptions.save({theme:'dark',lang:'en'});const k=window.japaneseHost.K;await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true})});
 const card=catalog.locator('a.r95-card').filter({hasText:'Contextual vocabulary'}).first();
 await card.scrollIntoViewIfNeeded();
 const originalLength=await p.evaluate(()=>history.length);await card.tap();
 await p.locator('.r142-route-status').waitFor();assert.equal(await p.locator('#learning-content').getAttribute('aria-busy'),'true');
 assert.equal(await p.locator('.r142-route-status').innerText(),'Opening activity…');
 // Duplicate taps target the same pending URL and must not enqueue another transition.
 await p.evaluate(()=>window.japaneseNavigate('/?module=kotoba&section=practice&tab=context'));
 assert.equal(await p.evaluate(()=>history.length),originalLength+1);
 const loading=p.locator('main.r142-word-loading:visible');await loading.waitFor();
 assert.equal(await loading.getByRole('heading',{name:'Contextual vocabulary'}).count(),1);
 assert.equal(await loading.getAttribute('aria-busy'),'true');
 assert.equal(await loading.getByRole('status').innerText(),'Loading learning material…');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await p.screenshot({path:'verification/r142-mobile-loading.png',fullPage:false});
 // Switch to Today before the delayed content finishes. The old target must not
 // replace the newest route after its network requests resolve.
 await p.evaluate(()=>window.japaneseNavigate('/'));
 await p.locator('.journey-main-action:visible').first().waitFor();
 await p.waitForTimeout(2800);
 assert.equal(await p.evaluate(()=>location.pathname+location.search),'/');
 assert.equal(await p.locator('.r142-route-status:visible').count(),0);
 assert.equal(await p.locator('#learning-content').getAttribute('aria-busy'),null);
 await p.evaluate(()=>window.japaneseNavigate('/?module=kotoba&section=practice&tab=context'));
 await p.getByTestId('context-r93-studio').waitFor();
 assert.equal(await p.locator('main.r142-word-loading:visible').count(),0);
 assert.equal(manifests,1,'manifest request must be coalesced');
 assert.deepEqual(errors,[]);
 const backContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 try{
  const back=await backContext.newPage();back.setDefaultTimeout(20000);
  await back.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true,effectiveType:'3g',type:'cellular'},configurable:true}));
  await back.route('**/assets/Workspace-*.js',async route=>{await new Promise(r=>setTimeout(r,1600));await route.continue()});
  await back.goto(base+'/?view=practice&skill=words');
  const backCatalog=back.getByTestId('practice-catalog-r95');await backCatalog.waitFor();
  await backCatalog.locator('a.r95-card').filter({hasText:'Contextual vocabulary'}).first().tap();
  await back.locator('.r142-route-status').waitFor();
  await back.goBack();await backCatalog.waitFor();
  await back.waitForTimeout(2300);
  assert.equal(await back.evaluate(()=>location.search),'?view=practice&skill=words');
  assert.equal(await back.evaluate(()=>document.documentElement.dataset.workspace),'home');
  assert.equal(await back.locator('.r142-route-status:visible').count(),0);
  assert.equal(await back.locator('#learning-content').getAttribute('aria-busy'),null);
  console.log('Browser Back cancels an unresolved module navigation without resurrecting the destination');
 }finally{await backContext.close()}
 console.log('R142 PASS: visible status and themed content loader, duplicate taps, canceled navigation, retry, coalesced required fetch, no overflow');
}finally{await ctx.close();await browser.close();server.httpServer.close()}
