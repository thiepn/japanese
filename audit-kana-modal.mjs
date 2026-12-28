import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42966,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:320,height:450},serviceWorkers:'block'});p.setDefaultTimeout(45000);
try{
 await p.goto('http://127.0.0.1:'+port+'/?module=foundations&section=charts#charts');
 const tile=p.locator('main button').filter({has:p.locator('span[lang=ja]',{hasText:/^あ$/})}).first();await tile.click();const d=p.locator('[role=dialog][aria-labelledby=char-modal-title]');await d.waitFor();
 await p.waitForTimeout(120);const stats=await d.evaluate(e=>{const panel=e.firstElementChild,r=panel.getBoundingClientRect();return {focus:e.contains(document.activeElement),width:panel.clientWidth,scroll:panel.scrollWidth,right:r.right,off:[...panel.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width&&x.getBoundingClientRect().right>r.right+1).map(x=>[x.getAttribute('aria-label')||x.textContent?.trim(),Math.round(x.getBoundingClientRect().right)])}});
 console.log('KANA_MODAL',stats);
 await d.getByRole('button',{name:/Next character/}).click();console.log('NEXT_CHAR',await d.locator('#char-modal-title').innerText());
 await d.getByRole('button',{name:/Previous character/}).click();console.log('PREV_CHAR',await d.locator('#char-modal-title').innerText());
 await d.locator('textarea').fill('qualification kana note');await d.getByRole('button',{name:'Save',exact:true}).click();await p.waitForFunction(async()=> (await window.japaneseHost.T.loadState()).notes['hira:a']==='qualification kana note');console.log('KANA_NOTE_PERSISTED');
 await p.keyboard.press('Escape');await d.waitFor({state:'hidden'});console.log('KANA_ESCAPE_FOCUS',await tile.evaluate(e=>e===document.activeElement));
 if(process.env.EXPECT_FIXED==='1'){assert.equal(stats.focus,true);assert.equal(stats.scroll,stats.width);assert.deepEqual(stats.off,[]);assert.equal(await tile.evaluate(e=>e===document.activeElement),true)}
}finally{await b.close();s.httpServer.close()}
