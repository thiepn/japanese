import {chromium} from 'playwright';import {createServer} from 'node:http';import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
if(!process.env.PREVIOUS_DIST)throw Error('Set PREVIOUS_DIST to the built previous release directory');
const roots=[path.resolve(process.env.PREVIOUS_DIST),path.resolve(process.env.CURRENT_DIST||'dist')];let live=0;
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');const p=path.resolve(roots[live],'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!p.startsWith(roots[live]+'/'))throw Error('bad');const bytes=await fs.readFile(p);res.writeHead(200,{'Content-Type':mime[path.extname(p)]??'application/octet-stream','Cache-Control':'no-store'});res.end(bytes)}catch{res.writeHead(404);res.end('missing')}});
const port=Number(process.env.TEST_PORT||42851);await new Promise(r=>server.listen(port,'127.0.0.1',r));const base='http://127.0.0.1:'+port;
const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});const ctx=await b.newContext({viewport:{width:360,height:800}});const p=await ctx.newPage();p.setDefaultTimeout(60000);const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('dialog',d=>{errs.push(d.message());d.dismiss()});
const quota=Number(process.env.QUOTA_MIB||55)*1024*1024,cacheName='thiepn-japanese-offline-content-v2';
const estimate=()=>p.evaluate(()=>navigator.storage.estimate());
const status=()=>p.locator('main').innerText().then(t=>t.split('\n').filter(x=>x.includes('cached files')||x.includes('integrity check')||x.includes('storage')||x.includes('could not be saved')||x.includes('offline files verified')).slice(0,10));
const finish=()=>p.waitForFunction(()=>!document.querySelector('[data-testid="resume-offline-download"]')?.disabled,{},{timeout:180000});
try{
 await p.goto(base+'/?view=settings');await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await p.getByTestId('resume-offline-download').waitFor();
 const cdp=await ctx.newCDPSession(p);await cdp.send('Storage.overrideQuotaForOrigin',{origin:base,quotaSize:quota});console.log('QUOTA',await cdp.send('Storage.getUsageAndQuota',{origin:base}),await estimate());
 await p.getByTestId('resume-offline-download').click();await p.getByText('All offline files verified.',{exact:true}).waitFor({timeout:180000});console.log('OLD COMPLETE',await status(),await estimate());
 // Seed distinct app-independent caches and learner records, as a deletion safety check.
 await p.evaluate(async()=>{for(const name of ['thiepn-japanese-native-words-r127-v1','unrelated-audit-cache']){const c=await caches.open(name);await c.put('/audit-sentinel',new Response('keep'))}const h=window.japaneseHost,s=await h.T.loadState();await h.T.saveSettings({...s.settings,dailyGoalMinutes:30});await h.flush()});
 const other=await ctx.newPage();await other.goto(base+'/');await other.getByText('YOUR NEXT STEP',{exact:false}).filter({visible:true}).first().waitFor();
 const old=await p.evaluate(async()=>{const idx=await (await fetch('/offline-index.json')).json();return {keys:await (await caches.open('thiepn-japanese-offline-content-v2')).keys().then(l=>l.length),release:idx.releaseId??'old'}});
 live=1;await p.goto(base+'/?view=settings&repair=stress');await p.getByText(/offline worker belongs to an older release/).waitFor({timeout:60000});
 await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.waiting,{},{timeout:60000});
 await p.getByRole('button',{name:'Apply update',exact:true}).waitFor();console.log('WAITING',await p.evaluate(async()=>({active:(await navigator.serviceWorker.getRegistration())?.active?.state,waiting:(await navigator.serviceWorker.getRegistration())?.waiting?.state,controller:navigator.serviceWorker.controller?.state})));await p.getByRole('button',{name:'Apply update',exact:true}).click();
 await p.getByText(/Close all other Japanese app tabs/).waitFor();assert.ok(await other.getByText('YOUR NEXT STEP',{exact:false}).filter({visible:true}).first().isVisible());
 const oldRetained=await other.evaluate(async()=>{const idx=await(await fetch('/offline-index.json')).json(),cache=await caches.open('thiepn-japanese-offline-content-v2'),keys=new Set((await cache.keys()).map(r=>r.url));return idx.files.every(a=>keys.has(location.origin+'/__thiepn_offline_v2__/'+a.sha256))});assert.equal(oldRetained,true);console.log('OTHER TAB PROTECTED AND OLD CONTENT RETAINED');
 await other.close();await p.getByRole('button',{name:'Apply update',exact:true}).click();
 await p.waitForFunction(async()=>{const r=await fetch('/offline-index.json');const j=await r.json();return j.releaseId===document.querySelector('meta[name=thiepn-release]')?.content},{},{timeout:60000});
 await p.getByTestId('resume-offline-download').waitFor({timeout:45000}).catch(async e=>{console.log('UPDATE STUCK',await p.locator('main').innerText(),await p.evaluate(async()=>({active:(await navigator.serviceWorker.getRegistration())?.active?.state,waiting:(await navigator.serviceWorker.getRegistration())?.waiting?.state,controller:navigator.serviceWorker.controller?.state})), await cdp.send('Storage.getUsageAndQuota',{origin:base}));throw e});
 console.log('AFTER UPDATE',await status(),await estimate());
 await p.getByTestId('resume-offline-download').click();await p.getByText('All offline files verified.',{exact:true}).waitFor({timeout:180000});await finish();
 const result=await status();console.log('NEW RESULT',result,await estimate());
 const cache=await p.evaluate(async()=>{const idx=await (await fetch('/offline-index.json')).json(),keys=await (await caches.open('thiepn-japanese-offline-content-v2')).keys(),valid=new Set(idx.files.map(a=>location.origin+'/__thiepn_offline_v2__/'+a.sha256));const h=window.japaneseHost;return{keys:keys.length,obsolete:keys.filter(k=>!valid.has(k.url)).length,budget:(await h.T.loadState()).settings.dailyGoalMinutes,native:await (await caches.open('thiepn-japanese-native-words-r127-v1')).match('/audit-sentinel').then(r=>r?.text()),unrelated:await(await caches.open('unrelated-audit-cache')).match('/audit-sentinel').then(r=>r?.text())}});
 console.log('CACHE',cache,old);assert.equal(cache.budget,30);assert.equal(cache.native,'keep');assert.equal(cache.unrelated,'keep');
 const complete=result.some(x=>x.includes('All offline files verified.'));
 // Some UI state wraps the status in a distinct element, use exact locator too.
 const verified=complete||await p.getByText('All offline files verified.',{exact:true}).count()>0;
 console.log('VERIFIED',verified,'pageErrors',errs,'ENFORCED_QUOTA',await cdp.send('Storage.getUsageAndQuota',{origin:base}));
 assert.equal(verified,true);assert.equal(cache.obsolete,0);assert.deepEqual(errs,[]);
}finally{await b.close();server.close()}
