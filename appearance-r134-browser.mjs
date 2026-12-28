import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';import fs from 'node:fs/promises';
const port=Number(process.env.PORT||42878),base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1440,height:1000},serviceWorkers:'block',acceptDownloads:true});
const p=await ctx.newPage();p.setDefaultTimeout(15000);
const path='/?view=settings',studio=p.getByTestId('appearance-studio');
const btn=(name)=>studio.getByRole('button',{name,exact:true});
const select=(name,value)=>studio.getByRole('combobox',{name,exact:true}).selectOption(value);
const state=()=>p.evaluate(()=>window.studyOptions.read());
async function open(){await p.goto(base+path);await studio.waitFor();}
async function theme(id){await p.getByTestId('theme-'+id).click();await p.waitForFunction(id=>{const s=window.studyOptions.read();return s.appearance[s.theme==='dark'?'dark':'light'].preset===id},id);}
async function checkBounds(width){await p.setViewportSize({width,height:844});await p.waitForTimeout(200);const bounds=await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,studio:document.querySelector('[data-testid=appearance-studio]').scrollWidth,client:document.querySelector('[data-testid=appearance-studio]').clientWidth}));console.log('BOUNDS',bounds);assert.ok(bounds.scroll<=width+1);assert.ok(bounds.studio<=bounds.client+1)}
try{
 await open();
 for(const mode of ['Light','Dark']){
  await btn(mode).click();
  const ids=await studio.locator('[data-testid^=theme-]').evaluateAll(els=>els.map(e=>e.dataset.testid.slice(6)));
  assert.equal(ids.length,18);
  for(const id of ids){await theme(id);const pressed=await p.getByTestId('theme-'+id).getAttribute('aria-pressed');assert.equal(pressed,'true');}
  console.log('THEMES',mode,ids.length);
 }
 await theme('neon-black');assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()),'#000000');
 await btn('Electric mint').click();assert.equal((await state()).appearance.dark.colors.accent,'#55ffe2');
 const hex=studio.getByRole('textbox',{name:'Accent HEX'});await hex.fill('#ED8CFF');await hex.press('Enter');assert.equal((await state()).appearance.dark.colors.accent,'#ed8cff');
 await select('Interface typeface','editorial');await select('Japanese typeface','mincho');await select('Content width','wide');await select('Card depth','raised');await select('Card outlines','strong');await select('Canvas texture','glow');await select('Layout density','spacious');
 const range=studio.getByRole('slider',{name:'Japanese passage size'});await range.fill('1.4');
 const root=await p.evaluate(()=>({font:document.documentElement.dataset.appearanceUiFont,jp:document.documentElement.dataset.appearanceJapaneseFont,width:document.documentElement.dataset.appearanceWidth,background:document.documentElement.dataset.appearanceBackground,scale:document.documentElement.style.getPropertyValue('--appearance-reading-scale'),preview:getComputedStyle(document.querySelector('.appearance-japanese-sample')).fontFamily,texture:getComputedStyle(document.querySelector('.appearance-hero-preview')).backgroundImage}));console.log('APPLIED',root);
 assert.equal(root.font,'editorial');assert.equal(root.jp,'mincho');assert.equal(root.width,'wide');assert.equal(root.background,'glow');assert.equal(root.scale,'1.4');assert.match(root.preview,/Shippori Mincho/);assert.match(root.texture,/radial-gradient/);
 await studio.getByRole('textbox',{name:'Look name'}).fill('Midnight · custom');await btn('Save current look').click();assert.equal((await state()).appearance.savedLooks.length,1);
 await p.waitForTimeout(750);await p.reload();await studio.waitFor();
 assert.equal((await state()).appearance.dark.preset,'neon-black');assert.equal((await state()).appearance.savedLooks.length,1);assert.equal((await state()).appearance.readingScale,1.4);
 // file includes only appearance settings.
 const promise=p.waitForEvent('download');await btn('Export theme').click();const download=await promise;const exported=await fs.readFile(await download.path(),'utf8');const data=JSON.parse(exported);assert.equal(data.format,'thiepn-japanese-appearance');assert.equal(data.style.width,'wide');assert.ok(!('savedLooks' in data.style));assert.ok(!('progress' in data));console.log('EXPORTED_THEME',download.suggestedFilename());
 await btn('Light').click();await theme('kyoto');await select('Canvas texture','washi');await select('Interface typeface','system');await studio.getByRole('button',{name:'Apply',exact:true}).click();assert.equal((await state()).theme,'dark');assert.equal((await state()).appearance.dark.preset,'neon-black');
 await btn('Light').click();await theme('kyoto');await studio.locator('input[type=file]').setInputFiles({name:'theme.json',mimeType:'application/json',buffer:Buffer.from(exported)});await p.waitForFunction(()=>window.studyOptions.read().theme==='dark');assert.equal((await state()).appearance.dark.colors.accent,'#ed8cff');assert.equal((await state()).appearance.savedLooks.length,1);
 await studio.screenshot({path:'/tmp/r134-dark.png'});
 await btn('Light').click();await theme('kyoto');await select('Canvas texture','washi');await studio.getByText('Fine-tune your palette',{exact:true}).click();await studio.getByRole('textbox',{name:'Background HEX'}).fill('#F3EFDF');await studio.getByRole('textbox',{name:'Background HEX'}).press('Enter');await studio.screenshot({path:'/tmp/r134-light.png'});
 for(const width of [320,390,768,1440])await checkBounds(width);
 await btn('Reset style').click();await p.waitForTimeout(500);assert.equal((await state()).appearance.savedLooks.length,1);assert.equal((await state()).appearance.background,'plain');assert.equal((await state()).appearance.uiFont,'default');
 // Apply the saved reader and check the real reading academy, not only the mock preview.
 await studio.getByRole('button',{name:'Apply',exact:true}).click();await p.waitForTimeout(400);
 await p.goto(base+'/?module=bunshou&section=reading');await p.getByTestId('reading-shelf').waitFor();await p.getByTestId('reading-shelf').locator('button').nth(2).click();
 const article=p.getByTestId('reading-detail-article');await article.waitFor();
 const passage=article.locator('[lang=ja].leading-loose').first();if(!await passage.isVisible()){const start=p.getByRole('button',{name:/Read|Start reading/i}).filter({visible:true}).first();if(await start.isVisible())await start.click();}
 await passage.waitFor();const computed=await passage.evaluate(el=>({size:parseFloat(getComputedStyle(el).fontSize),font:getComputedStyle(el).fontFamily,theme:getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()}));
 console.log('ACTUAL_READING',computed);assert.ok(Math.abs(computed.size-26.88)<.5);assert.match(computed.font,/Shippori Mincho/);assert.equal(computed.theme,'#000000');
 await open();
  await studio.getByRole('button',{name:'Remove',exact:true}).click();await studio.getByRole('button',{name:'Confirm remove',exact:true}).click();await p.waitForTimeout(700);await p.reload();await studio.waitFor();assert.equal((await state()).appearance.savedLooks.length,0);
 console.log('PASS all 36 theme buttons, customization, saved look, export/import, reload, reset and responsive settings');
}finally{await b.close();server.httpServer.close()}
