import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const s=await preview({configFile:false,preview:{host:'127.0.0.1',port:42852,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:800}});const base='http://127.0.0.1:42852';p.setDefaultTimeout(20000);const errs=[];p.on('pageerror',e=>errs.push(String(e)));
try{
 await p.goto(base);await p.getByText('YOUR NEXT STEP',{exact:false}).filter({visible:true}).first().waitFor();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const data=await p.evaluate(async()=>{const index=await(await fetch('/offline-index.json')).json();const asset=index.files.find(x=>x.url.startsWith('assets/learningPath-'));const cache=await caches.open('thiepn-japanese-offline-content-v2');const key='/__thiepn_offline_v2__/'+asset.sha256;const exists=!!(await cache.match(key));await cache.put(key,new Response('throw Error("CORRUPTED AUDIT ASSET")',{headers:{'Content-Type':'application/javascript'}}));return{asset,exists}});
 assert.equal(data.exists,true);console.log('CORRUPTED',data.asset.url);
 await p.reload();await p.getByText("YOUR NEXT STEP",{exact:false}).filter({visible:true}).first().waitFor({timeout:30000});
 const repaired=await p.evaluate(async({asset})=>{const cache=await caches.open('thiepn-japanese-offline-content-v2'),hit=await cache.match('/__thiepn_offline_v2__/'+asset.sha256);if(!hit)return false;const response=hit.headers.get('x-thiepn-offline-codec')==='gzip-v1'?new Response(hit.body.pipeThrough(new DecompressionStream('gzip'))):hit;const bytes=await response.arrayBuffer();const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');return hash===asset.sha256},data);
 const today=await p.getByText('YOUR NEXT STEP',{exact:false}).filter({visible:true}).first().isVisible();
 console.log('REPAIRED',repaired,'TODAY',today,'ERRORS',errs,'VISIBLE', (await p.locator('body').innerText()).slice(0,500));
 assert.equal(repaired,true);assert.equal(today,true);assert.deepEqual(errs,[]);
}finally{await b.close();s.httpServer.close()}
