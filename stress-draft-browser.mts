import {chromium} from 'playwright';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';import {createNewMemoryTarget} from './k/src/engine/fsrsEngine.ts';
const root=path.resolve(process.env.CURRENT_DIST||'dist'),port=Number(process.env.TEST_PORT||42855),base='http://127.0.0.1:'+port;
const mime:any={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{const u=new URL(req.url||'/',base),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+'/'))throw Error('bad');const bytes=await readFile(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]??'application/octet-stream','Cache-Control':'no-store'});res.end(bytes)}catch{res.writeHead(404);res.end('missing')}});
await new Promise<void>(r=>server.listen(port,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});const ctx=await browser.newContext({viewport:{width:360,height:800},serviceWorkers:'block'});let p=await ctx.newPage();p.setDefaultTimeout(10000);
const target={...createNewMemoryTarget({entityType:'lexeme',entityId:'lex:jmdict:1358280',ability:'vocab-reading',senseIndex:0,now:new Date('2025-01-01T10:00:00Z')}),senseKind:'curated',directSuccessCount:1};
try{
 await p.goto(base);await p.getByText('YOUR NEXT STEP',{exact:false}).filter({visible:true}).first().waitFor();
 await p.evaluate(async(t)=>{const h=window.japaneseHost!,s=await h.K.loadFullState();await h.K.savePreferences({...s.preferences,onboardingCompleted:true,hanjaBridgeEnabled:false});await h.K.upsertMemoryTarget(t as any);await h.flush()},target);
 await p.evaluate(()=>window.japaneseNavigate('/?view=review'));await p.getByTestId('start-round').click();const input=()=>p.getByTestId('study-typed-input');
 await input().fill('たべ');await p.waitForTimeout(900);console.log('BEFORE_CLOSE',await input().inputValue());const savedRoute=p.url();
 await p.close();p=await ctx.newPage();p.setDefaultTimeout(12000);await p.goto(savedRoute);
 const resume=async()=>{
   if(!await input().isVisible()){
    const buttons=p.getByRole('button',{name:/Resume (saved session|session|daily review)|Continue (session|review)/i}).filter({visible:true});
    await Promise.race([input().waitFor({timeout:10000}),buttons.first().waitFor({timeout:10000})]).catch(()=>{});if(await buttons.first().isVisible())await buttons.first().click();
   }
   await input().waitFor({timeout:12000})
 };
 try{await resume()}catch(e){console.log('RESUME VIEW',await p.locator('body').innerText());throw e}
 const draft=await input().inputValue();console.log('AFTER_CLOSE',draft);
 const expected=process.env.EXPECT_COMPLETE!=='no';assert.equal(draft,expected?'たべ':'');
 // A revealed correct answer cannot become independently correct by closing.
 await input().fill('しし');await p.getByTestId('study-check-btn').click();
 await p.waitForTimeout(900);console.log('FEEDBACK BEFORE',await p.locator('body').innerText().then(x=>x.slice(-350)));
 const route2=p.url();await p.close();p=await ctx.newPage();await p.goto(route2);await resume();await p.waitForTimeout(200);
 const disabled=!(await input().isEnabled());const evt=await p.evaluate(async()=> (await window.japaneseHost!.K.loadFullState()).reviewEvents.length);
 console.log('FEEDBACK_RESTORED',disabled,'draft',await input().inputValue(),'events',evt);assert.equal(evt,0);
 if(expected){assert.equal(disabled,true);assert.equal(await input().inputValue(),'しし');await p.getByRole('button',{name:/^Again/}).filter({visible:true}).first().click();await p.waitForFunction(async()=> (await window.japaneseHost!.K.loadFullState()).reviewEvents.length===1);const e=await p.evaluate(async()=> (await window.japaneseHost!.K.loadFullState()).reviewEvents[0]);assert.equal(e.rating,'Again');console.log('RECOVERED WRONG ANSWER RATED AGAIN')}
 else assert.equal(disabled,false);
}finally{await browser.close();server.close()}
