import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {preview} from 'vite';
import fs from 'node:fs';
const out=process.env.AUDIT_DIR||'verification/deep-audit';fs.mkdirSync(out,{recursive:true});
const baseline=process.env.BASELINE==='1';
const server=await preview({configFile:false,build:{outDir:baseline?'../r142-fq11-baseline-dist':'dist'},preview:{host:'127.0.0.1',port:42956,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
const p=await browser.newPage({viewport:{width:320,height:450},serviceWorkers:'block',reducedMotion:'reduce'});p.setDefaultTimeout(60000);
const errors=[];const rows=[];p.on('pageerror',e=>errors.push(String(e)));
async function open(q,prefix){
 await p.locator('[data-testid=global-search-trigger]:visible').first().click();
 const search=p.locator('dialog.finder[open] input');await search.fill(q);
 const result=p.locator('dialog.finder [data-reference-id^="'+prefix+'"] button').first();
 await result.waitFor();const target=await result.evaluate(e=>e.parentElement?.getAttribute('data-reference-id'));console.log('OPEN_TARGET',q,target,await p.url());await result.click();
 const d=p.locator('[role=dialog][data-reference-detail][data-reference-id^="'+prefix+'"]:visible').first();try{await d.waitFor({timeout:20000})}catch(e){console.log('OPEN_FAILURE',await p.url(),await p.locator('body').innerText().then(s=>s.slice(-2000)),await p.locator('dialog').count(),await p.locator('[data-reference-detail]').count());await p.screenshot({path:out+'/reference-open-failure.png'});throw e}
 return d;
}
async function metrics(d){
 return d.evaluate(e=>{const panel=e.matches('dialog')?e:e.firstElementChild,r=panel.getBoundingClientRect();return{
  rect:[r.left,r.top,r.right,r.bottom],vw:innerWidth,vh:innerHeight,scrollWidth:panel.scrollWidth,clientWidth:panel.clientWidth,
  focusInside:e.contains(document.activeElement),active:document.activeElement?.getAttribute('aria-label')??document.activeElement?.tagName,modal:e.matches(':modal'),
  overflowControls:[...e.querySelectorAll('button,input,select,textarea,a[href]')].filter(x=>{const a=x.getBoundingClientRect();return a.width&&a.height&&(a.right>r.right+1||a.left<r.left-1)}).map(x=>[x.textContent?.trim(),x.getBoundingClientRect().right])
 }})
}
try{
 await p.goto('http://127.0.0.1:42956/?module=kotoba&section=dictionary');await p.waitForFunction(()=>!!window.studyOptions);
 for(const lang of (baseline?['en']:['en','ko','de'])){
  await p.evaluate(lang=>window.studyOptions.save({lang}),lang);
  for(const mode of (baseline?['light']:['light','dark'])){
   await p.evaluate(theme=>window.studyOptions.save({theme}),mode);
   for(const size of (baseline?[[320,450]]:[[320,450],[1138,364],[1440,900]])){
    await p.setViewportSize({width:size[0],height:size[1]});
    await p.evaluate(()=>window.japaneseNavigate('/?module=kotoba&section=dictionary'));await p.waitForFunction(()=>location.search==='?module=kotoba&section=dictionary'&&!document.querySelector('.route-progress:not([hidden])'));
    for(const [q,prefix] of [['食べる','lex:'],['学','kanji:']]){
     const d=await open(q,prefix),opened=await metrics(d);
     await p.keyboard.press('Tab');const tab=await metrics(d);
     await p.keyboard.press('Shift+Tab');const shift=await metrics(d);
     const row={lang,mode,size,q,opened,tab,shift};
     if(!baseline&&prefix==='lex:'&&lang==='en'&&mode==='light'&&size[0]===320){
      const alias=d.getByTestId('personal-alias-input');await alias.fill('qualification synonym');
      await d.getByTestId('add-personal-alias-btn').click();
      await p.waitForFunction(async()=> (await window.japaneseHost.K.loadFullState()).preferences.personalCorrections?.some(c=>c.acceptedAliases.includes('qualification synonym')));
      row.persistedAlias=true;
      // An unbroken custom alias also cannot cause a nested horizontal overflow.
      await alias.fill('long-'.repeat(55));await d.getByTestId('add-personal-alias-btn').click();
      await p.waitForFunction(async()=> (await window.japaneseHost.K.loadFullState()).preferences.personalCorrections?.some(c=>c.acceptedAliases.includes('long-'.repeat(55))));
      row.afterSave=await metrics(d);
     }
     await p.keyboard.press('Escape');
     await p.waitForTimeout(100);row.escapeClosed=!await d.isVisible();
     rows.push(row);console.log(JSON.stringify(row));
     if(baseline){assert.equal(opened.focusInside,false);assert.equal(tab.focusInside,false);assert.equal(row.escapeClosed,false);if(prefix==='lex:')assert.ok(opened.scrollWidth>opened.clientWidth);await p.mouse.click(2,2)}
     else {
      for(const m of [opened,tab,shift,row.afterSave].filter(Boolean)){assert.ok(m.modal&&m.rect[0]>=0&&m.rect[1]>=0&&m.rect[2]<=m.vw+1&&m.rect[3]<=m.vh+1,JSON.stringify(m));assert.ok(m.scrollWidth<=m.clientWidth+1,JSON.stringify(m));assert.ok(m.focusInside,JSON.stringify(m))}
      assert.ok(row.escapeClosed,'Escape failed');const restored=await p.evaluate(()=>document.activeElement?.getAttribute('data-testid'));assert.equal(restored,'global-search-trigger');
     }
    }
   }
  }
 }
 if(!baseline){
  const d=await open('食べる','lex:');await p.mouse.click(2,2);await d.waitFor({state:'hidden'});assert.equal(await p.evaluate(()=>document.activeElement?.getAttribute('data-testid')),'global-search-trigger');
  const k=await open('学','kanji:');await k.locator('[data-reference-close]').click();await k.waitFor({state:'hidden'});
  assert.deepEqual(errors,[]);
 }
}finally{fs.writeFileSync(out+'/'+(baseline?'reference-baseline':'reference-candidate')+'.json',JSON.stringify({rows,errors},null,2));await browser.close();server.httpServer.close()}
