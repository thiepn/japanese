import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';import {createMemoryTarget} from './t/src/engine/fsrsEngine.ts';
const port=Number(process.env.PORT||42873),base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:360,height:800},serviceWorkers:'block'});
let p=await ctx.newPage();p.setDefaultTimeout(15000);
const target=await createMemoryTarget('hira:a','character_to_sound',new Date('2025-01-01T10:00:00Z'));
const expected=process.env.EXPECT_COMPLETE==='yes';
const state=()=>p.evaluate(async()=>{const s=await window.japaneseHost!.T.loadState();return {checkpoint:s.activeCheckpoint,events:s.reviewEvents.length,sessions:s.sessions.length,attempts:s.attempts.length}});
try{
 await p.goto(base);await p.getByText('YOUR NEXT STEP',{exact:false}).first().waitFor();
 await p.evaluate(async t=>{await window.japaneseHost!.T.saveTarget(t);await window.japaneseHost!.flush()},target);
 await p.evaluate(()=>window.japaneseNavigate('/?view=review'));await p.getByTestId('start-round').click();
 await p.locator('main input:visible').first().fill('u');await p.getByRole('button',{name:/Check Answer/i}).first().click();
 const again=p.getByRole('button',{name:/^Again/i}).filter({visible:true}).first();await again.waitFor();
 await p.waitForTimeout(600);
 const route=p.url();
 assert.equal((await state()).checkpoint?.items.length,1);
 // Reject only final completion writes. Final review transaction is allowed to persist.
 await p.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(v,k){if(this.name==='state'&&k==='t'&&v?.data?.state?.sessions?.length>0){(window as any).__completionFault=true;throw new DOMException('Injected completion storage failure','QuotaExceededError')}return put.call(this,v,k)}});
 await again.click();
 await p.waitForFunction(()=>Boolean((window as any).__completionFault));
 await p.waitForTimeout(400);
 const faultUi=await p.locator('body').innerText();console.log('FAULT_UI',faultUi.slice(-480));if(expected){assert.ok(!faultUi.includes('Session Complete'),'must not display completion before durable save');assert.ok(faultUi.includes('All answers recorded')||faultUi.includes('Reload'),'must show recovery status');}
 await p.close();p=await ctx.newPage();p.setDefaultTimeout(15000);
 await p.goto(route);await p.waitForFunction(()=>Boolean(window.japaneseHost));await p.waitForTimeout(1600);
 const after=await state();console.log('AFTER_REOPEN',{completed:after.checkpoint?.completedItemIds.length,events:after.events,attempts:after.attempts,sessions:after.sessions});
 assert.equal(after.events,1);assert.equal(after.attempts,1);
 if(expected){await p.waitForFunction(async()=>{const s=await window.japaneseHost!.T.loadState();return s.sessions.length===1&&!s.activeCheckpoint});await p.reload();await p.waitForFunction(()=>Boolean(window.japaneseHost));const final=await state();assert.equal(final.events,1);assert.equal(final.attempts,1);assert.equal(final.sessions,1);assert.equal(final.checkpoint,null);console.log('EXACTLY_ONCE_RECOVERY',final.events,final.sessions)}
 else {assert.equal(after.checkpoint?.completedItemIds.length,1);assert.equal(after.sessions,0);console.log('BASELINE_STUCK_FINAL_CARD')}
}finally{await b.close();server.httpServer.close()}
