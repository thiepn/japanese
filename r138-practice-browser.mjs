import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42894,base='http://127.0.0.1:'+port;const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(18000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
const go=async path=>{await p.goto(base+path);await p.waitForFunction(()=>!!window.studyOptions&&!document.querySelector('.route-progress:not([hidden])')&&!!document.querySelector('main'));};
const anchor=async()=>{await p.locator('main:visible [data-session-anchor=feedback]').first().waitFor({state:'attached'});const bounds=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);assert.ok(bounds[1]<=bounds[0]+1)};
try{
 await go('/?module=kotoba&section=practice&tab=context');await p.getByTestId('context-r93-studio').getByRole('button',{name:/^Start \(/}).click();
 const question=p.getByTestId('context-r93-question');await question.waitFor();await question.locator('button[disabled]:visible').count();await question.locator('button.min-h-12:visible').first().click();await anchor();await question.getByRole('button',{name:'Next question',exact:true}).click();assert.ok(await question.isVisible());console.log('Contextual vocabulary answered and advanced');
 await go('/?module=bunshou&section=practice&tab=forge&writing=1');const catalog=p.getByTestId('writing-r91-catalog');await catalog.waitFor();await catalog.locator('button').first().click();
 const activity=p.getByRole('region',{name:'Sentence Forge'});await activity.waitFor();await activity.locator('textarea').first().fill('ありがとうございます。');await activity.getByRole('button',{name:/Compare with model/}).click();await anchor();await activity.getByRole('button',{name:/Finish self-review|Record self-review/}).first().waitFor();console.log('Writing model and self-review surfaced');
 await p.evaluate(async()=>window.studyOptions.save({theme:'dark'}));
 await go('/?module=bunshou&section=reading&lab=1');const lab=p.getByTestId('listening-r87');await lab.waitFor();const answer=lab.getByRole('button',{name:'Saturday',exact:true});await answer.waitFor();assert.equal(await answer.isEnabled(),false);await lab.getByRole('button',{name:'Reveal transcript (assisted)',exact:true}).click();assert.equal(await answer.isEnabled(),true);await answer.click();await anchor();await lab.locator('[data-feedback-result=correct]').waitFor();assert.equal(await lab.locator('[data-feedback-result=correct]').count(),1);await lab.getByRole('button',{name:'Continue',exact:true}).click();console.log('Listening assisted answer and next situation verified');
 assert.deepEqual(errors,[]);console.log('R138 PRACTICE PASS');
}finally{await b.close();server.httpServer.close()}
