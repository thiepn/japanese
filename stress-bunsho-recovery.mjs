import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=Number(process.env.PORT||42861),base='http://127.0.0.1:'+port;const s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});let p=await ctx.newPage();p.setDefaultTimeout(60000);let failed=0;
const btn=name=>p.getByRole('button',{name,exact:false}).filter({visible:true}).first();
const expected=process.env.EXPECT_COMPLETE==='yes';
async function open(route){await p.goto(base+route);await p.locator('main:visible').first().waitFor();await p.waitForFunction(()=>!document.querySelector('.route-progress:not([hidden])'));await p.waitForTimeout(250);}
async function reopen(route){await p.waitForTimeout(650);await p.close();p=await ctx.newPage();p.setDefaultTimeout(60000);await open(route)}
async function check(name,fn){if(process.env.ONLY&&!name.includes(process.env.ONLY))return;try{await fn();console.log('PASS',name)}catch(e){failed++;console.log('FAIL',name,String(e).slice(0,400));console.log('SCREEN',await p.locator('body').innerText().then(t=>t.slice(-1100)).catch(()=>''));}}
try{
 await check('grammar transfer draft, hint and revealed model on force close',async()=>{
  const route='/?module=bunshou&section=practice&tab=transfer';await open(route);await btn('Grammar hint (supported)').click();const a=p.getByTestId('transfer-production').locator('textarea');await a.fill('鍵は机の上にあります。');await reopen(route);
  const after=await p.getByTestId('transfer-production').locator('textarea').inputValue();console.log('TRANSFER_REOPEN',after);assert.equal(after,expected?'鍵は机の上にあります。':'');
  if(!expected){await p.getByTestId('transfer-production').locator('textarea').fill('鍵は机の上にあります。');await btn('Grammar hint (supported)').click()}
  await btn('Compare with model').click();await p.getByText('Model response',{exact:true}).waitFor();await reopen(route);
  const revealed=await p.getByText('Model response',{exact:true}).count();console.log('TRANSFER_FEEDBACK',revealed);assert.equal(revealed,expected?1:0);
  if(expected){await btn('Finish self-review').click();await p.getByText('Practice saved',{exact:true}).waitFor();await p.waitForTimeout(400);const history=await p.evaluate(()=>window.japaneseHost.B.load().practiceHistory.filter(x=>x.format==='grammar_transfer'));assert.equal(history.length,1);assert.equal(history[0].assistedCount,1);console.log('TRANSFER_RECORD',history[0].assistedCount);}
 });
 await check('integrated journey step and transcript interruption',async()=>{
  const route='/?module=bunshou&section=practice&tab=journey';await open(route);
  const obj=p.getByTestId('journey-reading');await obj.waitFor();await obj.locator('button').first().click();await obj.getByRole('button',{name:'Continue',exact:true}).click();await p.getByTestId('journey-listening').waitFor();await btn('Show transcript (supported)').click();await reopen(route);
  const listen=await p.getByTestId('journey-listening').count();console.log('JOURNEY_REOPEN_LISTENING',listen);assert.equal(listen,expected?1:0);
  if(expected){const obj=p.getByTestId('journey-listening');assert.equal(await obj.locator('p[lang=ja]').count(),1);assert.equal(await obj.getByRole('button',{name:'Show transcript (supported)'}).count(),0);}
 });
 await check('real-world writing draft and model restore',async()=>{
  const route='/?module=bunshou&section=practice&tab=forge&writing=1';await open(route);await btn('Where are the keys?').click();const textarea=p.locator('main:visible textarea').first();await textarea.fill('鍵は机の上です。');await reopen(route);
  console.log('WRITING_REOPEN',await p.locator('main:visible textarea').first().inputValue());assert.equal(await p.locator('main:visible textarea').first().inputValue(),'鍵は机の上です。');
 });
 await check('retell selected paragraph and translation assistance restore',async()=>{
  const route='/?module=bunshou&section=reading&retell=1';await open(route);await btn('Station Bakery Sign').click();await btn('Show translation').click();await btn('Find the evidence').click();await p.getByRole('button',{name:/Paragraph 1/}).filter({visible:true}).first().click();await reopen(route);
  const selected=await p.getByRole('button',{name:/Paragraph 1/}).filter({visible:true}).first().getAttribute('aria-pressed');console.log('READING_REOPEN_SELECTED',selected);assert.equal(selected,'true');
 });
 await check('listening transcript after closing app',async()=>{
  const route='/?module=bunshou&section=reading&lab=1';await open(route);await btn('Reveal transcript (assisted)').click();await reopen(route);const visible=await btn('Saturday').isEnabled();console.log('LISTENING_REOPEN_UNLOCKED',visible);assert.equal(visible,expected);
 });
 await check('listening depth notes, transcript and exact question restore',async()=>{
 const route='/?module=bunshou&section=reading&lab=1&depth=1';await open(route);await btn('Start listening round').click();await btn('Reveal transcript (supported)').click();const depth=p.getByTestId('listening-depth-r112');await depth.locator('textarea').fill('聞き取りメモ');await depth.locator('button[aria-pressed=false]').last().click();await btn('Submit answer').click();await reopen(route);
 assert.equal(await p.getByTestId('listening-depth-r112').locator('textarea').inputValue(),'聞き取りメモ');assert.equal(await p.getByTestId('listening-depth-r112').locator('progress').getAttribute('value'),'1');assert.equal(await p.getByTestId('listening-depth-r112').locator('[lang=ja]').count(),1);console.log('DEPTH_REOPEN_QUESTION_2');
 });
 assert.equal(failed,0);
}finally{await b.close();s.httpServer.close()}
