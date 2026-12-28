import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42917,base='http://127.0.0.1:'+port,route='/?module=bunshou&section=practice&tab=mixed&assess=placement';
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});let p=await ctx.newPage();p.setDefaultTimeout(60000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
const step=()=>p.getByTestId('placement-stepper');
const options=()=>step().locator('xpath=following-sibling::div[1]').locator('button[aria-pressed]');
const attempts=()=>p.evaluate(()=>window.japaneseHost.B.load().assessmentAttempts.filter(x=>x.assessmentId==='multidimensional-placement'));
try{
 await p.goto(base+route);await step().waitFor();
 const initial=await p.evaluate(()=>{const b=window.japaneseHost.B.load();return [JSON.stringify(b.records),JSON.stringify(b.grammarRecords)]});
 assert.equal(await p.getByRole('button',{name:/Compute Suggested Starting Courses/}).isEnabled(),false);
 for(let i=0;i<25;i++){
  await options().first().click();await p.waitForFunction(n=>Number(document.querySelector('[data-testid=placement-stepper] progress')?.value)===n,i+1);
  if(i<24)await p.getByRole('button',{name:'Next',exact:true}).click();
  if(i===6){await p.evaluate(()=>window.japaneseHost.flush());await p.reload();await step().waitFor();assert.equal(await step().locator('progress').getAttribute('value'),'7');assert.match(await step().innerText(),/8\/25/);console.log('PLACEMENT RESUME 7 answers, question 8')}
 }
 await p.getByRole('button',{name:'Compute Suggested Starting Courses (25/25)',exact:true}).click();await p.getByTestId('placement-evidence').waitFor();
 await p.evaluate(()=>window.japaneseHost.flush());
 const result=await attempts();assert.equal(result.length,1);assert.equal(result[0].objectiveTotal,25);assert.ok(result[0].placementEvidence);assert.ok(result[0].suggestedGrammarCourse&&result[0].suggestedReadingCourse);
 const after=await p.evaluate(()=>{const b=window.japaneseHost.B.load();return [JSON.stringify(b.records),JSON.stringify(b.grammarRecords)]});assert.deepEqual(after,initial);
 await p.reload();await p.waitForFunction(()=>!!window.japaneseHost);assert.equal((await attempts()).length,1);
 console.log('PLACEMENT PASS 25 answers, independent recommendations, unchanged SRS, single saved attempt');
 assert.deepEqual(errors,[]);
}finally{await browser.close();server.httpServer.close()}
