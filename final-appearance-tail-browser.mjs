import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';import {READING_ACADEMY_PASSAGES} from './b/src/data/readings.ts';
const port=42916,base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(60000);
try{
 await p.goto(base+'/?view=settings');const studio=p.getByTestId('appearance-studio');await studio.waitFor();
 await p.evaluate(async()=>{const original=window.studyOptions.read().appearance;await window.studyOptions.save({theme:'dark',appearance:{...original,dark:{preset:'amoled',colors:{}},japaneseFont:'mincho',readingScale:1.4}})});
 await p.locator('#appearance-tab-looks').click();await studio.getByRole('textbox',{name:'Look name'}).fill('Qualification look');await studio.getByRole('button',{name:'Save current look',exact:true}).click();
 assert.equal(await p.evaluate(()=>window.studyOptions.read().appearance.savedLooks.length),1);
 const passage=READING_ACADEMY_PASSAGES.find(x=>x.level==='A1.1');
 await p.goto(base+'/?module=bunshou&section=reading&entity='+encodeURIComponent(passage.id));
 const article=p.getByTestId('reading-detail-article');await article.waitFor();
 const content=article.locator('[lang=ja].leading-loose').first();if(!await content.isVisible()){const start=p.getByRole('button',{name:/Read|Start reading/i}).filter({visible:true}).first();if(await start.isVisible())await start.click();}await content.waitFor();
 const computed=await content.evaluate(el=>({size:parseFloat(getComputedStyle(el).fontSize),font:getComputedStyle(el).fontFamily,theme:getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()}));
 console.log('ACTUAL_READING',computed);assert.ok(Math.abs(computed.size-26.88)<.5);assert.match(computed.font,/Shippori Mincho/);assert.equal(computed.theme,'#000000');
 await p.goto(base+'/?view=settings');await studio.waitFor();await p.locator('#appearance-tab-looks').click();
 await studio.getByRole('button',{name:'Remove',exact:true}).click();await studio.getByRole('button',{name:'Confirm remove',exact:true}).click();await p.waitForFunction(()=>window.studyOptions.read().appearance.savedLooks.length===0);
 await p.reload();await studio.waitFor();assert.equal(await p.evaluate(()=>window.studyOptions.read().appearance.savedLooks.length),0);console.log('ACTUAL READING AND SAVED LOOK DELETE PASS');
}finally{await browser.close();server.httpServer.close()}
