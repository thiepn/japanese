import {chromium} from 'playwright';
import {preview} from 'vite';
import {practiceEntries} from './practiceCatalogData.ts';
import fs from 'node:fs';
const out=process.env.AUDIT_DIR||'verification/deep-audit';fs.mkdirSync(out,{recursive:true});
const port=Number(process.env.QUAL_PORT||42958),server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
const routes=[['today','/'],['learn','/?view=learn'],['practice','/?view=practice'],['review','/?view=review'],['library','/?view=library'],['settings','/?view=settings'],['vocabulary','/?module=kotoba&section=vocabulary'],['kanji','/?module=kotoba&section=kanji'],['grammar-academy','/?module=bunshou&section=grammar'],['sentence-academy','/?module=bunshou&section=sentences'],['reading-academy','/?module=bunshou&section=reading'],['dictionary','/?module=kotoba&section=dictionary'],['kana-course','/?module=foundations&section=course#academy'],...practiceEntries.map(x=>[x.id,x.href]),
 ['progress','/?view=progress'],['kana-settings','/?module=foundations&section=settings#progress/settings'],['word-settings','/?module=kotoba&section=settings'],['sentence-settings','/?module=bunshou&section=settings'],['kana-progress','/?module=foundations&section=progress#progress'],['word-progress','/?module=kotoba&section=progress'],['sentence-progress','/?module=bunshou&section=progress'],['personal-reader','/?module=kotoba&section=immersion&tab=personal'],['sentence-library','/?module=bunshou&section=library'],['word-collections','/?module=kotoba&section=dictionary&tab=library'],['word-notes','/?module=kotoba&section=dictionary&tab=notebook'],['word-compare','/?module=kotoba&section=dictionary&tab=compare'],['kana-charts','/?module=foundations&section=charts#charts'],['capture','/?module=foundations&section=hub#hub'],['sentence-courses','/?module=bunshou&section=courses']];
const resultFile=out+'/interactive-'+(process.env.LANGS||'en,de,ko').replaceAll(',','-')+'.jsonl';fs.writeFileSync(resultFile,'');
let failures=0;const record=(row:any)=>{if(row.status==='FAIL'||row.status==='UNVERIFIED'||(row.status==='INVENTORY'&&(row.layout.pageOverflow>1||row.layout.off.length||row.layout.error)))failures++;fs.appendFileSync(resultFile,JSON.stringify(row)+'\n');if(row.status!=='PASS'&&row.status!=='INVENTORY')console.log(JSON.stringify(row))};
const allControls='button:not(:disabled),a[href],input:not(:disabled),textarea:not(:disabled),select:not(:disabled),summary,[role=button],[role=tab],[role=menuitemradio]';
try{
 for(const lang of (process.env.LANGS||'en,de,ko').split(',')){
 const ctx=await browser.newContext({viewport:{width:320,height:450},serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(12000);const errors:string[]=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto('http://127.0.0.1:'+port);await p.waitForFunction(()=>!!window.studyOptions&&!!window.japaneseNavigate);
 await p.evaluate(async lang=>{await window.studyOptions.save({lang,theme:lang==='de'?'light':'dark'});const k=window.japaneseHost!.K;await k.savePreferences({...((await k.loadFullState()).preferences),onboardingCompleted:true})},lang);
 const go=async(path:string)=>{await p.evaluate(path=>window.japaneseNavigate(path),path);await p.waitForFunction(path=>location.search===new URL(path,location.href).search&&!document.querySelector('.route-progress:not([hidden])')&&Array.from(document.querySelectorAll('main')).some(x=>x.getClientRects().length&&x.innerText.trim()),path,{timeout:60000})};
 const collect=()=>p.evaluate(selector=>Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(e=>e.getClientRects().length&&!e.closest('[hidden],[inert],[aria-hidden=true]')).map(e=>({tag:e.tagName,role:e.getAttribute('role'),testId:e.getAttribute('data-testid'),label:e.getAttribute('aria-label')||e.getAttribute('title')||e.innerText?.trim().replace(/\s+/g,' ').slice(0,100)||e.getAttribute('placeholder'),expanded:e.getAttribute('aria-expanded'),selected:e.getAttribute('aria-selected'),href:e.getAttribute('href'),type:e.getAttribute('type')})),allControls);
 const layout=()=>p.evaluate(selector=>{let off:any[]=[];for(const e of document.querySelectorAll<HTMLElement>(selector)){if(!e.getClientRects().length||e.closest('[hidden],[inert],[aria-hidden=true]'))continue;const r=e.getBoundingClientRect();if(r.right<=innerWidth+2&&r.left>=-2)continue;let scroller=false;for(let parent=e.parentElement;parent&&parent!==document.body;parent=parent.parentElement){const css=getComputedStyle(parent);if(/auto|scroll/.test(css.overflowX)&&parent.scrollWidth>parent.clientWidth+1){scroller=true;break}}if(!scroller)off.push({label:e.getAttribute('aria-label')||e.innerText?.slice(0,70),right:Math.round(r.right),left:Math.round(r.left)})}
 return{pageOverflow:document.documentElement.scrollWidth-innerWidth,off:off.slice(0,10),error:!!document.querySelector('[data-testid=study-error-notice]')};},allControls);
 for(const [id,path] of routes){
 if(process.env.ONLY&&!process.env.ONLY.split(',').includes(id))continue;
 try{
 await go(path);await p.waitForTimeout(100);
 record({lang,id,path,status:'INVENTORY',controls:await collect(),layout:await layout()});
 // Click actual interactive disclosures. Re-query after each state to include newly exposed children.
 const done=new Set<string>();let actions=0;
 for(let pass=0;pass<4;pass++){
  let discovered=0;
  const controls=p.locator('main summary:visible, main button[aria-expanded]:visible');
  const count=await controls.count();
  for(let i=0;i<count;i++){
   const c=controls.nth(i);
   if(!await c.isVisible().catch(()=>false)||!await c.isEnabled().catch(()=>false))continue;
   const key=await c.evaluate(e=>e.tagName+'|'+(e.getAttribute('data-testid')||e.getAttribute('aria-label')||e.textContent?.trim())+'|'+(e.getAttribute('aria-controls')||''));
   if(done.has(key))continue;done.add(key);discovered++;actions++;
   const before=await c.evaluate(e=>e.tagName==='SUMMARY'?String(e.closest('details')!.open):e.getAttribute('aria-expanded'));
   try{
    await c.click({timeout:4000});
    await p.waitForTimeout(90);
    const after=await c.evaluate(e=>e.tagName==='SUMMARY'?String(e.closest('details')!.open):e.getAttribute('aria-expanded')).catch(()=>null);
    const measured=await layout();
    const status=after!==null&&before!==after&&!measured.error&&measured.pageOverflow<=1&&measured.off.length===0?'PASS':after===null?'UNVERIFIED':'FAIL';
    record({lang,id,path,action:'disclosure',key,before,after,layout:measured,status,controls:await collect()});
    if(locationChanged(path,await p.url())){await go(path);break}
   }catch(e){record({lang,id,path,action:'disclosure',key,status:'FAIL',error:String(e).slice(0,400)});}
  }
  if(!discovered)break;
 }
 // Visit actual tabs belonging to tablists. Assert selection and visible aria-controls where present.
 const tabs=p.locator('main [role=tab]:visible');const seen=new Set<string>();
 for(let i=0;i<await tabs.count()&&i<40;i++){
  const t=tabs.nth(i);if(!await t.isEnabled().catch(()=>false))continue;
  const key=await t.evaluate(e=>e.getAttribute('id')||e.getAttribute('data-testid')||e.textContent?.trim()||'');
  if(seen.has(key))continue;seen.add(key);
  try{await t.click({timeout:4000});await p.waitForTimeout(100);const state=await t.evaluate(e=>({selected:e.getAttribute('aria-selected'),panel:e.getAttribute('aria-controls'),shown:e.getAttribute('aria-controls')?!!document.getElementById(e.getAttribute('aria-controls')!)?.getClientRects().length:null})).catch(()=>null);const measured=await layout();
    record({lang,id,path,action:'tab',key,state,layout:measured,controls:await collect(),status:state?.selected==='true'&&state.shown!==false&&!measured.error&&measured.pageOverflow<=1&&!measured.off.length?'PASS':state===null?'UNVERIFIED':'FAIL'});
   if(locationChanged(path,await p.url())){await go(path);break}
  }catch(e){record({lang,id,path,action:'tab',key,status:'FAIL',error:String(e).slice(0,400)})}
 }
 record({lang,id,path,status:errors.length?'FAIL':'PASS',action:'route-interactions-finished',disclosures:actions,tabs:seen.size,errors:[...errors]});errors.length=0;
 }catch(e){record({lang,id,path,status:'FAIL',action:'route',error:String(e).slice(0,400),errors:[...errors]});errors.length=0}
 }
 console.log('FINISHED',lang);await ctx.close();
 }
}finally{await browser.close();server.httpServer.close()}
console.log('INTERACTION_GATE_FAILURES',failures);if(failures)process.exitCode=1;
function locationChanged(path:string,url:string){return new URL(path,'http://localhost').search!==new URL(url).search}
