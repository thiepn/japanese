import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
import {createMemoryTarget} from './t/src/engine/fsrsEngine.ts';
const port=42879,base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
const p=await ctx.newPage();p.setDefaultTimeout(60000);
const studio=p.getByTestId('appearance-studio');const state=()=>p.evaluate(()=>window.studyOptions.read().appearance);
const open=async()=>{await p.goto(base+'/?view=settings');await studio.waitFor();await p.locator('#appearance-tab-style').click()};
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<.6,actual+' versus '+expected);
const size=async el=>Number(await el.evaluate(e=>parseFloat(getComputedStyle(e).fontSize)));
try{
 await open();await studio.getByRole('button',{name:'Large print',exact:true}).click();
 let a=await state();assert.equal(a.exerciseScale,1.3);assert.equal(a.responseScale,1.3);assert.equal(a.readingScale,1.35);assert.equal(a.readingSpacing,'relaxed');assert.equal(a.readingMeasure,'focused');
 assert.equal(await studio.getByRole('button',{name:'Reading',exact:true}).getAttribute('aria-pressed'),'true');
 await studio.getByRole('slider',{name:'Exercise prompt size'}).fill('1.4');await studio.getByRole('slider',{name:'Answer input size'}).fill('1.5');
 assert.equal(await studio.getByRole('button',{name:'Exercise',exact:true}).getAttribute('aria-pressed'),'true');
 near(await size(studio.locator('.appearance-response-sample')),24);
 for(const width of [320,390,768,1440]){
  await p.setViewportSize({width,height:844});await p.waitForTimeout(100);
  const widths=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,document.querySelector('[data-testid=appearance-studio]').scrollWidth,document.querySelector('[data-testid=appearance-studio]').clientWidth]);
  assert.ok(widths[1]<=width+1 && widths[2]<=widths[3]+1,JSON.stringify(widths));
 }
 await p.setViewportSize({width:390,height:844});await p.screenshot({path:'/tmp/r136-study-settings.png'});
 await p.locator('#appearance-tab-looks').click();await studio.getByRole('textbox',{name:'Look name'}).fill('Large study');await studio.getByRole('button',{name:'Save current look'}).click();
 await p.waitForTimeout(800);await p.reload();await studio.waitFor();a=await state();assert.equal(a.exerciseScale,1.4);assert.equal(a.responseScale,1.5);assert.equal(a.savedLooks[0].style.readingMeasure,'focused');
 // A real kana review, in a disposable browser context.
 const target=await createMemoryTarget('hira:a','character_to_sound',new Date('2025-01-01T10:00:00Z'));
 await p.evaluate(async t=>{await window.japaneseHost.T.saveTarget(t);await window.japaneseHost.flush()},target);
 await p.evaluate(()=>window.japaneseNavigate('/?view=review'));await p.getByTestId('start-round').click();
 const glyph=p.locator('[data-study-prompt]').first();await glyph.waitFor();let g=await size(glyph);near(g,84);
 const input=p.locator('[data-study-response]').first();await input.waitFor();near(await size(input),24);
 await input.fill('a');await p.getByRole('button',{name:/Check Answer/i}).first().click();await p.getByRole('button',{name:/^Good/i}).filter({visible:true}).first().waitFor();
 console.log('KANA',g,24,'graded feedback shown');
 // Real contextual vocabulary prompt.
 await p.goto(base+'/?module=kotoba&section=practice&tab=context');const context=p.getByTestId('context-r93-studio');await context.waitFor();
 await context.getByRole('button',{name:/^Start \(/}).click();const prompt=p.getByTestId('context-r93-question').locator('p[lang=ja]').first();await prompt.waitFor();near(await size(prompt),28);
 console.log('CONTEXT',await size(prompt));
 // Real reading article, with its exact responsive text style.
 await p.setViewportSize({width:1440,height:1000});
 await p.goto(base+'/?module=bunshou&section=reading');await p.getByTestId('reading-shelf').waitFor();await p.getByTestId('reading-shelf').locator('button').nth(2).click();
 const article=p.getByTestId('reading-detail-article');await article.waitFor();const passage=article.locator('[lang=ja].leading-loose').first();if(!await passage.isVisible()){const start=p.getByRole('button',{name:/Read|Start reading/i}).filter({visible:true}).first();if(await start.isVisible())await start.click();}
 await passage.waitFor();const metrics=await passage.evaluate(e=>({size:parseFloat(getComputedStyle(e).fontSize),line:parseFloat(getComputedStyle(e).lineHeight),measure:getComputedStyle(e.closest('[data-r74-reading-section="text"]')).maxWidth}));
 near(metrics.size,25.92);near(metrics.line,metrics.size*2.35);assert.equal(metrics.measure,'672px');console.log('READING',metrics);
 await open();await studio.getByRole('button',{name:'Standard',exact:true}).click();a=await state();assert.equal(a.exerciseScale,1);assert.equal(a.responseScale,1);assert.equal(a.readingSpacing,'default');assert.equal(a.readingMeasure,'default');
 await p.locator('#appearance-tab-looks').click();await studio.getByRole('button',{name:'Apply',exact:true}).click();assert.equal((await state()).exerciseScale,1.4);assert.equal((await state()).responseScale,1.5);
 console.log('R136 PASS: real review, contextual vocabulary, reading, previews, persistence, saved looks, responsive settings');
}finally{await b.close();server.httpServer.close()}
