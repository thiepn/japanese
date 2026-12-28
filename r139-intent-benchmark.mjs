import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const ports=[42897,42898],dirs=[process.env.BASELINE_DIR||'../r138-benchmark-dist','dist'];
const servers=[];for(let i=0;i<2;i++)servers.push(await preview({configFile:false,build:{outDir:dirs[i]},preview:{host:'127.0.0.1',port:ports[i],strictPort:true}}));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
try {
 for(let run=0;run<3;run++)for(const i of run%2?[1,0]:[0,1]){
  const p=await browser.newPage({viewport:{width:768,height:900},serviceWorkers:'block'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+ports[i]+'/?view=practice');
  const catalog=p.getByTestId('practice-catalog-r95');await catalog.waitFor();
  await p.evaluate(async()=>{const k=window.japaneseHost.K;await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true})});
  const timings=[];
  for(const [name,ready] of [['Contextual vocabulary','context-r93-studio'],['Grammar transfer','grammar-transfer-r107']]){
   const card=catalog.locator('a.r95-card').filter({hasText:name}).first();await card.hover();await p.waitForTimeout(1400);
   await card.evaluate(el=>el.addEventListener('click',()=>window.__r139Start=performance.now(),{once:true,capture:true}));
   await card.click();await p.getByTestId(ready).waitFor();timings.push(Math.round(await p.evaluate(()=>performance.now()-window.__r139Start)));
   await p.locator('.r82-context-nav:visible').getByRole('button',{name:'Practice catalog',exact:true}).click();await catalog.waitFor();
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify({run,build:i?'R141':'R138',timings}));await p.close();
 }
}finally{await browser.close();for(const server of servers)server.httpServer.close()}
