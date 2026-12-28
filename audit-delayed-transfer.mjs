import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';import {createNewMemoryTarget,applyFSRSReview} from './k/src/engine/fsrsEngine.ts';
import fs from 'node:fs';
const port=42969,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(60000);
const old=new Date(Date.now()-7*86400000),next=new Date(Date.now()-5*86400000),book=JSON.parse(fs.readFileSync('k/public/data/vocab-a1.json','utf8')).find(w=>w.id==='lex:jmdict:1522150');
try{
 await p.goto('http://127.0.0.1:'+port+'/?module=kotoba&section=practice&tab=fluency');await p.waitForFunction(()=>!!window.japaneseHost?.K);
 let t=createNewMemoryTarget({entityType:'lexeme',entityId:book.id,ability:'vocab-meaning',senseIndex:0,now:old});t=applyFSRSReview(t,'Good',.9,old).updatedTarget;t=applyFSRSReview(t,'Good',.9,next).updatedTarget;
 await p.evaluate(async t=>{const k=window.japaneseHost.K;await k.upsertMemoryTarget(t);await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true,uiLanguage:'en'});await window.japaneseHost.flush()},t);await p.reload();
 await p.getByRole('button',{name:'Delayed Transfer',exact:true}).click();
 const reveal=p.getByRole('button',{name:'Check Meaning & Word',exact:true});await reveal.first().waitFor();
 const passage=await reveal.first().evaluate(e=>e.parentElement?.parentElement?.querySelector('[lang=ja]')?.textContent?.trim());assert.ok(passage);
 await reveal.first().click();const card=p.getByText(passage,{exact:true}).locator('xpath=..');const shown=await card.innerText();console.log('DELAYED_TRANSFER',passage,shown);
 const aligned=book.examples.some(e=>e.senseIndex===0&&!e.referenceOnly&&e.ja===passage);
 console.log('SENSE_ALIGNED',aligned);assert.equal(aligned,process.env.EXPECT_FIXED==='1');
 if(process.env.EXPECT_FIXED==='1'){assert.match(shown,/book/);assert.ok(book.examples.some(e=>e.senseIndex===0&&e.ja===passage&&shown.includes(e.en)));const a=await p.evaluate(()=>window.japaneseHost.K.loadFullState());assert.equal(a.reviewEvents.length,0);}
}finally{await b.close();s.httpServer.close()}
