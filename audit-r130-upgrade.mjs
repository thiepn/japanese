import {chromium} from 'playwright';import {createServer} from 'node:http';import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
if(!process.env.PREVIOUS_DIST)throw Error('Set PREVIOUS_DIST to your built R129.5 dist folder');
const roots=[path.resolve(process.env.PREVIOUS_DIST),path.resolve('dist')];let live=0;
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');const p=path.resolve(roots[live],'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!p.startsWith(roots[live]+'/'))throw Error('bad');const bytes=await fs.readFile(p);res.writeHead(200,{'Content-Type':mime[path.extname(p)]??'application/octet-stream','Cache-Control':'no-store'});res.end(bytes)}catch{res.writeHead(404);res.end('missing')}});
await new Promise(r=>server.listen(42846,'127.0.0.1',r));const base='http://127.0.0.1:42846';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});const ctx=await browser.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.setDefaultTimeout(30000);const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('dialog',d=>{errors.push(d.message());d.dismiss()});
try{
 await p.goto(base+'/?view=settings');await p.getByText('C05.1 R129.5',{exact:false}).filter({visible:true}).first().waitFor();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const old=await p.evaluate(()=>document.querySelector('script[type=module][src]').src);console.log('OLD',old);
 await p.evaluate(async()=>{await window.studyOptions.save({theme:'dark',lang:'en'});const h=window.japaneseHost,s=await h.T.loadState();await h.T.saveSettings({...s.settings,dailyGoalMinutes:30});await h.flush()});
 const oldWorker=await p.evaluate(()=>navigator.serviceWorker.controller.scriptURL);
 const other=await ctx.newPage();await other.goto(base+'/?view=settings');await other.getByText('C05.1 R129.5',{exact:false}).filter({visible:true}).first().waitFor();
 live=1;await p.goto(base+'/');await p.getByText('YOUR NEXT STEP').filter({visible:true}).first().waitFor();
 const current=await p.evaluate(()=>({entry:document.querySelector('script[type=module][src]').src,marker:document.querySelector('meta[name=thiepn-release]')?.content,theme:window.studyOptions.read().theme}));
 assert.ok(current.marker);assert.notEqual(current.entry,old);assert.equal(current.theme,'dark');assert.equal(await p.evaluate(async()=> (await window.japaneseHost.T.loadState()).settings.dailyGoalMinutes),30);
 console.log('NEW_NAV_FROM_OLD_WORKER',current,'budget preserved');
 await p.evaluate(()=>window.japaneseNavigate('/?view=settings'));
 await p.getByText('C05.1 R130',{exact:false}).filter({visible:true}).first().waitFor();
 await p.getByText(/offline worker belongs to an older release/).waitFor();
 await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});
 await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.waiting,{},{timeout:60000});
 await p.getByRole('button',{name:'Apply update',exact:true}).waitFor();
 await p.getByRole('button',{name:'Apply update',exact:true}).click();
 await p.getByText(/Close all other Japanese app tabs/).waitFor();
 console.log('OTHER_TAB_PROTECTED');
 await other.close();
 await p.getByRole('button',{name:'Apply update',exact:true}).click();
 await p.waitForFunction(async()=>{const r=await fetch('/offline-index.json');const j=await r.json();return j.releaseId===document.querySelector('meta[name=thiepn-release]')?.content},{},{timeout:60000});
 await p.getByText('C05.1 R130',{exact:false}).filter({visible:true}).first().waitFor();
 assert.equal(await p.evaluate(()=>window.studyOptions.read().theme),'dark');assert.equal(await p.evaluate(async()=> (await window.japaneseHost.T.loadState()).settings.dailyGoalMinutes),30);
 assert.deepEqual(errors,[]);console.log('PASS real two-deployment update, old client protected, active release reconciled, data kept',oldWorker)
}finally{await browser.close();server.close()}
