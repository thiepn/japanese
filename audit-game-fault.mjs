import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42974,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(45000);
const base='http://127.0.0.1:'+port+'/?module=kotoba&section=practice&tab=games';
try{
 await p.goto(base);await p.getByTestId('play-game-recall-challenge').click();const options=p.locator('main button[class*="p-3.5 text-left"]:visible');
 const next=p.getByRole('button',{name:'Next',exact:true}).filter({visible:true}).first();
 await options.first().waitFor();
 // Inject failure on the actual durable result transaction; unrelated reads remain available.
 await p.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,key){if(this.name==='state'&&key==='k'&&value?.data?.gameResults?.length){window.__gameFault=true;throw new DOMException('Injected game write failure','QuotaExceededError')}return put.apply(this,arguments)}});
 for(let i=0;i<6;i++){await options.first().click();await next.click()}
 await p.waitForFunction(()=>window.__gameFault===true);
 const complete=await p.getByText('Completed',{exact:true}).filter({visible:true}).first().isVisible();console.log('GAME_FALSE_SUCCESS',complete);
 if(process.env.EXPECT_FIXED==='1'){assert.equal(complete,false);await p.getByText(/Game result could not be saved/).waitFor()}else assert.equal(complete,true);
 await p.reload();await p.getByTestId('play-game-recall-challenge').waitFor();assert.equal((await p.evaluate(()=>window.japaneseHost.K.loadFullState())).gameResults.length,0);
 console.log('NO_PERSISTED_RESULT');
}finally{await b.close();s.httpServer.close()}
