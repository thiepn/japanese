import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42975,s=await preview({configFile:false,build:{outDir:process.env.PREVIOUS_GAME_BUILD||'dist'},preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(45000);
const base='http://127.0.0.1:'+port+'/?module=foundations&section=games#games';
try{
 await p.goto(base);await p.getByRole('button',{name:'Start Quiz',exact:true}).click();
 const options=p.locator('main button[class*="min-h-[54px]"]:visible');await options.first().waitFor();
 if(process.env.INJECT==='1')await p.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,key){if(this.name==='state'&&key==='t'&&value?.data?.state?.games?.length){window.__kanaGameFault=true;throw new DOMException('Injected write failure','QuotaExceededError')}return put.apply(this,arguments)}});
 let count=0;
 while(!await p.getByText(/^(Game Complete|Game result could not be saved|Saving result…)$/).filter({visible:true}).first().isVisible()&&count<30){
  await options.first().waitFor();await options.first().click();count++;await p.waitForTimeout(650);
 }
 const finished=await p.getByText('Game Complete',{exact:true}).filter({visible:true}).first().isVisible();console.log('KANA_GAME_COMPLETE',finished,'answers',count,'fault',await p.evaluate(()=>window.__kanaGameFault??false));
 if(process.env.INJECT==='1'){await p.waitForFunction(()=>window.__kanaGameFault===true);if(process.env.EXPECT_FIXED==='1'){await p.getByText('Game result could not be saved',{exact:true}).waitFor();assert.equal(await p.getByText('Game Complete',{exact:true}).count(),0);console.log('KANA_GAME_FAILURE_TRUTHFUL')}await p.reload();await p.getByRole('button',{name:'Start Quiz',exact:true}).waitFor();assert.equal((await p.evaluate(()=>window.japaneseHost.T.loadState())).games.length,0);console.log('KANA_RESULT_NOT_PERSISTED');}
 else {await p.getByText('Game Complete',{exact:true}).waitFor();await p.waitForFunction(async()=> (await window.japaneseHost.T.loadState()).games.length===1);const result=(await p.evaluate(()=>window.japaneseHost.T.loadState())).games[0];console.log('KANA_GAME_RECORD',result);assert.equal(result.total,count)}
}finally{await b.close();s.httpServer.close()}
