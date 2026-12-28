import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {preview} from 'vite';

const baseline = process.env.BASELINE === '1';
const local = !process.env.BASE_URL;
const server = local ? await preview({configFile:false,preview:{host:'127.0.0.1',port:42955,strictPort:true}}) : null;
const base = process.env.BASE_URL || 'http://127.0.0.1:42955';
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
const errors=[];
try {
  const context=await browser.newContext({viewport:{width:1138,height:364},serviceWorkers:'block',reducedMotion:'reduce'});
  const page=await context.newPage();
  page.setDefaultTimeout(60000);
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(base+'/?module=foundations&section=course#academy',{waitUntil:'domcontentloaded'});
  const nav=page.locator('header [data-testid="pwa-install-guide-button"]:visible').first();
  await nav.waitFor();
  await nav.click();
  const dialog=page.getByRole('dialog',{name:/install|설치/i});
  await dialog.waitFor();
  const geometry=()=>dialog.evaluate(e=>{
    const rect=e.getBoundingClientRect();
    const heading=e.querySelector('h3').getBoundingClientRect();
    return {top:rect.top,bottom:rect.bottom,left:rect.left,right:rect.right,headingTop:heading.top,
      height:innerHeight,width:innerWidth,modal:e.matches(':modal'),scrollHeight:e.scrollHeight,clientHeight:e.clientHeight};
  });
  const original=await geometry();
  console.log(baseline?'BASELINE':'DESKTOP',original);
  if(baseline){assert.ok(original.headingTop<0,'expected to reproduce clipped heading');} else {
  assert.equal(original.modal,true);
  assert.ok(original.top>=0 && original.bottom<=original.height && original.headingTop>=0);
  assert.ok((await dialog.innerText()).includes('THIEPN Japanese'));
  assert.ok(!(await dialog.innerText()).includes('Bunshō'));
  await dialog.getByRole('button',{name:/close install/i}).click();
  await dialog.waitFor({state:'hidden'});
  assert.equal(await nav.evaluate(e=>document.activeElement===e),true);
  // User's cropped screenshot dimensions, plus tall and landscape desktop.
  for(const lang of ['en','ko','de']){
    await page.evaluate(lang=>window.studyOptions.save({lang}),lang);
    for(const mode of ['light','dark']){
      await page.evaluate(theme=>window.studyOptions.save({theme}),mode);
      for(const [width,height] of [[1138,364],[1440,900],[720,300]]){
        await page.setViewportSize({width,height});
        await nav.click();
        const g=await geometry();
        assert.ok(g.modal&&g.top>=0&&g.bottom<=height+1&&g.left>=0&&g.right<=width+1&&g.headingTop>=0,JSON.stringify({lang,mode,...g}));
        await dialog.locator('button').last().scrollIntoViewIfNeeded();
        await dialog.locator('button').last().click();
        await dialog.waitFor({state:'hidden'});
        console.log('PASS',lang,mode,width,height,g.scrollHeight,g.clientHeight);
      }
    }
  }
  await nav.click();await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  await nav.click();await page.mouse.click(3,3);await dialog.waitFor({state:'hidden'});
  console.log('PASS native Escape and backdrop dismissal');
  // Native install events are single-use. A dismissed prompt must not be re-used.
  await page.evaluate(()=>{
    const e=new Event('beforeinstallprompt',{cancelable:true});
    window.__installCalls=0;
    e.prompt=async()=>{window.__installCalls++};
    e.userChoice=Promise.resolve({outcome:'dismissed',platform:'web'});
    window.dispatchEvent(e);
  });
  const nativeButton=page.locator('header [data-testid="pwa-install-button"]:visible').first();
  await nativeButton.click();
  await nav.waitFor();
  assert.equal(await page.evaluate(()=>window.__installCalls),1);
  await nav.click();await dialog.waitFor();await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  console.log('PASS native event dismissal returns to manual guide');
  // Test manual guide from settings on a narrow phone viewport.
  await page.setViewportSize({width:320,height:450});
  await page.evaluate(()=>window.japaneseNavigate('/?module=bunshou&section=settings'));
  const settings=page.locator('main [data-testid="pwa-install-guide-button"]:visible').first();
  await settings.waitFor();
  await settings.click();
  const g=await geometry();
  assert.ok(g.modal&&g.top>=0&&g.bottom<=450&&g.left>=0&&g.right<=320&&g.headingTop>=0,JSON.stringify(g));
  await dialog.locator('button').last().scrollIntoViewIfNeeded();await dialog.locator('button').last().click();await dialog.waitFor({state:'hidden'});
  console.log('PASS mobile settings',g);
  assert.deepEqual(errors,[]);
  }
} finally {await browser.close();server?.httpServer.close();}
