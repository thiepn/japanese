import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42968,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(60000);
const base='http://127.0.0.1:'+port+'/?module=kotoba&section=dictionary&tab=import';const term='監査失敗試験語';
try{
 await p.goto(base);await p.locator('main textarea:visible').first().waitFor();
 await p.locator('main textarea:visible').first().fill(term+',かんさしっぱい,test failure,,note,tag');await p.getByRole('button',{name:'Preview & Match'}).click();
 await p.evaluate(term=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,key){if(this.name==='state'&&key==='k'&&value?.data?.customVocab?.some(x=>x.primaryForm===term)){window.__importFault=true;throw new DOMException('Injected quota failure','QuotaExceededError')}return put.apply(this,arguments)}},term);
 await p.getByRole('button',{name:/Import 1 New Valid Rows/}).click();await p.getByText('Import could not be saved. Reload and retry.',{exact:true}).waitFor();
 assert.equal(await p.evaluate(()=>window.__importFault),true);assert.equal(await p.getByText(/Imported cleanly/).count(),0);
 await p.reload();await p.locator('main textarea:visible').first().waitFor();
 let snap=await p.evaluate(()=>window.japaneseHost.K.loadFullState());assert.equal(snap.customVocab.some(x=>x.primaryForm===term),false);
 await p.locator('main textarea:visible').first().fill(term+',かんさしっぱい,test retry,,note,tag');await p.getByRole('button',{name:'Preview & Match'}).click();await p.getByRole('button',{name:/Import 1 New Valid Rows/}).click();await p.getByText(/Imported cleanly/).waitFor();
 snap=await p.evaluate(()=>window.japaneseHost.K.loadFullState());const saved=snap.customVocab.filter(x=>x.primaryForm===term);assert.equal(saved.length,1);assert.equal(snap.personalDecks.flatMap(d=>d.itemIds).filter(id=>id===saved[0].id).length,1);
 console.log('IMPORT_FAILURE_ATOMIC_RETRY PASS');
}finally{await b.close();s.httpServer.close()}
