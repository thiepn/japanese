import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const s=await preview({configFile:false,preview:{host:'127.0.0.1',port:42849,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});const base='http://127.0.0.1:42849';p.setDefaultTimeout(15000);const errors=[];let failed=0;p.on('pageerror',e=>errors.push(String(e)));
const btn=(name)=>p.locator('main:visible').getByRole('button',{name,exact:false}).filter({visible:true}).first();
async function go(route){await p.goto(base+route);await p.locator('main:visible').first().waitFor();await p.waitForFunction(()=>!document.querySelector('.route-progress:not([hidden])'));await p.waitForTimeout(250)}
async function history(){return p.evaluate(()=>({log:window.japaneseHost.B.load().practiceHistory?.length??0,srs:Object.keys(window.japaneseHost.B.load().records??{}).length,grammar:Object.keys(window.japaneseHost.B.load().grammarRecords??{}).length}))}
async function check(name,fn){try{await fn();console.log('PASS',name)}catch(e){failed++;console.log('FAIL',name,String(e).slice(0,500));console.log('SCREEN',await p.locator('main:visible').first().innerText().catch(()=>''));}}
try{
 await check('actual AMOLED switching and persistence',async()=>{
  await go('/?view=settings');const group=p.getByRole('group',{name:'Display mode'});await group.getByRole('button',{name:'Dark',exact:true}).click();
  await p.getByRole('group',{name:'Theme library'}).getByRole('button',{name:'AMOLED',exact:true}).click();
  const accent=p.getByRole('group',{name:'Accent colors'});await accent.getByRole('button',{name:'Pink',exact:true}).click();
  await p.getByRole('group',{name:'Theme library'}).getByRole('button',{name:'Midnight',exact:true}).click();await p.getByRole('group',{name:'Theme library'}).getByRole('button',{name:'AMOLED',exact:true}).click();
  await p.reload();await p.getByRole('group',{name:'Theme library'}).waitFor();const a=await p.evaluate(()=>({mode:document.documentElement.dataset.appearanceMode,paper:getComputedStyle(document.documentElement).getPropertyValue('--paper').trim(),accent:getComputedStyle(document.documentElement).getPropertyValue('--appearance-accent').trim()}));assert.deepEqual(a,{mode:'dark',paper:'#000000',accent:'#ec4899'});
  for(const lang of ['de','ko','en']) {await p.evaluate(async lang=>window.studyOptions.save({lang}),lang);await p.reload();await p.locator('main:visible').waitFor();assert.equal(await p.evaluate(()=>document.documentElement.lang),lang)}
 });
 await check('grammar transfer self-review with no scheduler mutation',async()=>{
  await go('/?module=bunshou&section=practice&tab=transfer');const before=await history();
  await p.locator('main:visible textarea').fill('鍵はテーブルの上にあります。');await btn('Compare with model').click();await p.getByText(/Model response|Model answer|Compare your response/i).filter({visible:true}).first().waitFor();
  const after=await history();assert.equal(after.srs,before.srs);assert.equal(after.grammar,before.grammar);
 });
 await check('listening transcript rescue unlocks choices',async()=>{
  await go('/?module=bunshou&section=reading&lab=1');const answer=btn('Saturday');await answer.waitFor();assert.equal(await answer.isEnabled(),false);await btn('Reveal transcript (assisted)').click();assert.equal(await answer.isEnabled(),true);await answer.click();await p.waitForTimeout(300);console.log('LISTEN_FEEDBACK', (await p.locator('main:visible').innerText()).slice(-500));assert.equal(await p.getByTestId('study-error-notice').count(),0);
 });
 await check('retelling opens actual passage and starts comprehension',async()=>{
  await go('/?module=bunshou&section=reading&retell=1');await btn('Station Bakery Sign').click();await p.waitForTimeout(300);const content=await p.locator('main:visible').innerText();assert.ok(/えきまえ|Bakery/.test(content));console.log('RETELL_SCREEN',content.slice(-450));
 });
 await check('guided dialogue advances from first turn',async()=>{await go('/?module=bunshou&section=practice&tab=application&journeys=1');await p.getByTestId('dialogue-next-turn').filter({visible:true}).click();await p.getByText(/Turn 2\/5/).filter({visible:true}).first().waitFor()});
 await check('context practice opens real question',async()=>{await go('/?module=kotoba&section=practice&tab=context');await btn('Start (5)').click();await p.waitForTimeout(250);const content=await p.locator('main:visible').innerText();console.log('CONTEXT_SCREEN',content.slice(-450));assert.ok(content.includes('1/5')||content.includes('1 / 5'));});
 await check('empty kana recovery explicit',async()=>{await go('/?module=foundations&section=weakness');await p.getByText('No unresolved kana mistakes to practice.',{exact:true}).waitFor()});
 await check('pitch tab fits 320 CSS px',async()=>{await go('/?module=kotoba&section=practice&tab=listening');await p.setViewportSize({width:320,height:812});await p.getByTestId('lab-tab-pitch').click();await p.waitForTimeout(250);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)});
 console.log('PAGE_ERRORS',JSON.stringify(errors));assert.deepEqual(errors,[]);assert.equal(failed,0);
}finally{await b.close();s.httpServer.close()}
