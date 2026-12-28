import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
import {READING_ACADEMY_PASSAGES} from './b/src/data/readings.ts';
import {checkpointBank} from './b/src/data/checkpointR110.ts';
import {journeyBank} from './b/src/data/transferJourneyBank.ts';
const port=42915,base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
let p=await ctx.newPage();p.setDefaultTimeout(60000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
const go=async(path)=>{await p.evaluate(path=>window.japaneseNavigate(path),path);await p.waitForFunction(path=>location.search===new URL(path,location.href).search&&!document.querySelector('.route-progress:not([hidden])')&&document.documentElement.dataset.workspace==='b',path)};
const bState=()=>p.evaluate(()=>window.japaneseHost.B.load());
const save=()=>p.evaluate(()=>window.japaneseHost.flush());
try{
 const passage=READING_ACADEMY_PASSAGES.find(x=>x.level==='A1.1'&&x.questions.length>=2);assert.ok(passage);
 await p.goto(base+'/?module=bunshou&section=reading&entity='+encodeURIComponent(passage.id));
 const article=p.getByTestId('reading-detail-article');await article.waitFor();
 const quiz=article.locator('[data-r74-reading-section=quiz]');await quiz.waitFor();
 for(const [i,q] of passage.questions.entries()){const answer=i===0?(q.correctIndex+1)%q.options.length:q.correctIndex;await quiz.getByRole('button',{name:q.options[answer],exact:true}).first().click()}
 await quiz.getByRole('button',{name:'Submit Comprehension Check'}).click();await save();
 const record=(await bState()).readingAssessments[passage.id];assert.equal(record.score,passage.questions.length-1);assert.equal(record.totalQuestions,passage.questions.length);
 console.log('READING QUIZ',passage.id,record.score,record.totalQuestions);
 await p.reload();await article.waitFor();assert.equal((await bState()).readingAssessments[passage.id].score,record.score);
 console.log('READING SCORE RELOAD PASS');
 const srsBefore=await p.evaluate(()=>{const b=window.japaneseHost.B.load();return [JSON.stringify(b.records),JSON.stringify(b.grammarRecords)]});
 await go('/?module=bunshou&section=practice&tab=checkpoint&level=A1.1');
 const checkpoint=p.getByTestId('checkpoint-r110');await checkpoint.getByRole('button',{name:'Start checkpoint',exact:true}).click();
 const items=checkpointBank.filter(x=>x.level==='A1.1');
 for(const [i,item] of items.entries()){
  if(item.skill==='listening')await checkpoint.getByRole('button',{name:'Use transcript (supported)',exact:true}).click();
  await checkpoint.getByRole('button',{name:item.options[i===0?1:0],exact:true}).click();
  await checkpoint.getByRole('button',{name:'Submit answer',exact:true}).click();
 }
 await p.getByTestId('checkpoint-results').waitFor();await save();
 const cp=(await bState()).practiceHistory.filter(r=>items.some(i=>i.id===r.itemId));assert.equal(cp.length,items.length);
 assert.equal(cp.filter(r=>r.outcomes.incorrect===1).length,1);
 assert.equal(cp.filter(r=>r.assistedCount===1).length,items.filter(i=>i.skill==='listening').length);
 console.log('CHECKPOINT PASS',cp.length,'incorrect',cp.filter(r=>r.outcomes.incorrect===1).length,'assisted',cp.filter(r=>r.assistedCount).length);
 const journey=journeyBank.find(i=>i.level==='A1.1');assert.ok(journey);
 await go('/?module=bunshou&section=practice&tab=journey&level=A1.1&journeyItem='+journey.id);
 const studio=p.getByTestId('integrated-journey-r108');
 for(const step of ['reading','listening','vocabulary']){
  const section=p.getByTestId('journey-'+step);await section.waitFor();
  if(step==='listening')await section.getByRole('button',{name:'Show transcript (supported)',exact:true}).click();
  const task=journey[step];await section.getByRole('button',{name:task.options[step==='reading'?1:0].en,exact:true}).click();
  await section.getByRole('button',{name:'Continue',exact:true}).click();
 }
 for(const step of ['writing','speaking']){
  const produce=p.getByTestId('transfer-production');await produce.locator('textarea').fill(journey[step].model);
  await produce.getByRole('button',{name:'Compare with model',exact:true}).click();await produce.getByRole('button',{name:'Finish self-review',exact:true}).click();
 }
 await p.getByTestId('transfer-journey-summary').waitFor();await save();
 const records=(await bState()).practiceHistory.filter(r=>r.itemId?.startsWith(journey.id+':'));
 assert.equal(records.length,5);assert.equal(records.filter(r=>r.outcomes.self_assessed===1).length,2);assert.equal(records.filter(r=>r.outcomes.incorrect===1).length,1);assert.equal(records.filter(r=>r.assistedCount===1).length,1);
 console.log('INTEGRATED JOURNEY PASS',records.length,'objective wrong',1,'self reviewed',2,'assisted',1);
 const srsAfter=await p.evaluate(()=>{const b=window.japaneseHost.B.load();return [JSON.stringify(b.records),JSON.stringify(b.grammarRecords)]});assert.deepEqual(srsAfter,srsBefore);
 await go('/?module=bunshou&section=practice&tab=application&journeys=1');await p.getByTestId('dialogue-next-turn').filter({visible:true}).click();await p.getByText(/Turn 2\/5/).filter({visible:true}).first().waitFor();console.log('GUIDED DIALOGUE ADVANCED');
 assert.deepEqual(errors,[]);
}finally{await browser.close();server.httpServer.close()}
