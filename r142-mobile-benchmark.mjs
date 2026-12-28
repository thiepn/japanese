import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const dirs=process.env.COMPARE==='1'?[process.env.BASELINE_DIR||'../r141-baseline-dist','dist']:[process.env.BUILD_DIR||'../r141-baseline-dist'];
const names=dirs.length===2?['R141','R142']:[process.env.BUILD_NAME||'R141'];
const servers=[];for(let i=0;i<dirs.length;i++)servers.push(await preview({configFile:false,build:{outDir:dirs[i]},preview:{host:'127.0.0.1',port:42901+i,strictPort:true}}));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
try{
 for(let run=0;run<3;run++)for(const i of dirs.length===2&&run%2?[1,0]:dirs.map((_,i)=>i)){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  const p=await ctx.newPage();p.setDefaultTimeout(60000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  // Never allow R141/R142 speculative warming: model a mobile data-saving connection.
  await p.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true,effectiveType:'3g',type:'cellular'},configurable:true}));
  const cdp=await ctx.newCDPSession(p);
  await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:70,downloadThroughput:4*1024*1024,uploadThroughput:1024*1024,connectionType:'cellular3g'});
  await p.goto('http://127.0.0.1:'+(42901+i)+'/?view=practice&skill=words');
  const catalog=p.getByTestId('practice-catalog-r95');await catalog.waitFor();
  await p.evaluate(async()=>{const k=window.japaneseHost.K;await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true})});
  const card=catalog.locator('a.r95-card').filter({hasText:'Contextual vocabulary'}).first();
  await card.scrollIntoViewIfNeeded();
  await card.evaluate(el=>el.addEventListener('click',()=>window.__r142Start=performance.now(),{once:true,capture:true}));
  await card.tap();
  await p.getByTestId('context-r93-studio').waitFor();
  const result=await p.evaluate(()=>{
    const entries=performance.getEntriesByType('resource');
    const manifest=entries.find(e=>e.name.includes('/data/manifest.json'));
    const workspaces=entries.filter(e=>/\/assets\/Workspace-[^/]+\.js/.test(e.name));
    return {elapsed:Math.round(performance.now()-window.__r142Start),manifestStart:Math.round((manifest?.startTime??0)-window.__r142Start),workspaceEnd:Math.round(Math.max(...workspaces.map(e=>e.responseEnd))-window.__r142Start),dataRequests:entries.filter(e=>e.name.includes('/data/manifest.json')).length};
  });
  assert.deepEqual(errors,[]);console.log(JSON.stringify({run,build:names[i],...result}));await ctx.close();
 }
}finally{await browser.close();for(const server of servers)server.httpServer.close()}
