import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';import {createMemoryTarget} from './t/src/engine/fsrsEngine.ts';
const port=Number(process.env.PORT||42860),base='http://127.0.0.1:'+port;const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:360,height:800},serviceWorkers:'block'});let p=await ctx.newPage();p.setDefaultTimeout(16000);
const expected=process.env.EXPECT_COMPLETE==='yes';const target=await createMemoryTarget('hira:a','character_to_sound',new Date('2025-01-01T10:00:00Z'));
const input=()=>p.locator('main input:visible').first();
async function resume(route:string){await p.close();p=await ctx.newPage();p.setDefaultTimeout(16000);await p.goto(route);await p.waitForTimeout(300);await (input().waitFor({timeout:12000}).catch(async()=>{const r=p.getByRole('button',{name:/Resume (saved session|session|daily review)|Continue learning/i}).filter({visible:true}).first();if(await r.isVisible())await r.click()}));}
try{
 await p.goto(base);await p.getByText('YOUR NEXT STEP',{exact:false}).first().waitFor();
 await p.evaluate(async t=>{await window.japaneseHost!.T.saveTarget(t);await window.japaneseHost!.flush()},target);await p.evaluate(()=>window.japaneseNavigate('/?view=review'));await p.getByTestId('start-round').click();
 await input().fill('u');await p.waitForTimeout(800);const route=p.url();console.log('TYPED',await input().inputValue(),route);
 await resume(route);const after=await input().inputValue();console.log('REOPEN_DRAFT',after);assert.equal(after,expected?'u':'');
 await input().fill('u');await p.getByRole('button',{name:/Check Answer/i}).first().click();await p.getByRole('button',{name:/^Again/i}).filter({visible:true}).first().waitFor();await p.waitForTimeout(500);
 console.log('WRONG_FEEDBACK', (await p.locator('body').innerText()).slice(-240));await p.close();p=await ctx.newPage();p.setDefaultTimeout(30000);await p.goto(route);await p.waitForFunction(()=>!!window.japaneseHost&&!document.querySelector(".route-progress:not([hidden])"));
 const again=p.getByRole('button',{name:/^Again/i}).filter({visible:true}).first();await again.or(input()).first().waitFor({timeout:30000});const feedback=await again.isVisible();console.log('REOPEN_FEEDBACK',feedback,'input',await input().isVisible().catch(()=>false));assert.equal(feedback,expected);
 if(expected){const before=await p.evaluate(async()=> (await window.japaneseHost!.T.loadState()).reviewEvents.length);assert.equal(before,0);await again.click();await p.waitForFunction(async()=> (await window.japaneseHost!.T.loadState()).reviewEvents.length===1);console.log('ONE_REVIEW',await p.evaluate(async()=> (await window.japaneseHost!.T.loadState()).reviewEvents.length));}
}finally{await b.close();server.httpServer.close()}
