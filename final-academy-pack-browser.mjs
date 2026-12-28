import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42914,base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:760,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(60000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
try{
 await p.goto(base+'/?module=kotoba&section=vocabulary');await p.getByTestId('cefr-level-A1').waitFor();
 let failed=true,attempts=0;const pattern='**/data/v4-specialized.json*';
 await p.route(pattern,r=>{attempts++;return failed?r.fulfill({status:503,body:'Injected outage'}):r.continue()});
 await p.getByTestId('academy-tab-counters').click();
 const specialized=p.getByTestId('pack-load-notice').filter({has:p.getByRole('button',{name:'Retry',exact:true})});await specialized.waitFor();
 failed=false;await specialized.getByRole('button',{name:'Retry',exact:true}).click();await p.getByTestId('pack-load-notice').filter({visible:true}).waitFor({state:'hidden'});assert.ok(attempts>=2);
 console.log('SPECIALIZED ACADEMY RECOVERY',attempts);await p.unroute(pattern);
 await p.goto(base+'/?module=kotoba&section=vocabulary');await p.getByTestId('cefr-level-A1').waitFor();
 let failLevel=true,levelRequests=0;const levelPattern='**/data/vocab-b2.json*';
 await p.route(levelPattern,r=>{levelRequests++;return failLevel?r.fulfill({status:503,body:'Injected level outage'}):r.continue()});
 await p.getByTestId('cefr-level-B2').click();const level=p.getByTestId('pack-load-notice').filter({hasText:'B2'});await level.getByRole('button',{name:'Retry'}).waitFor();
 failLevel=false;await level.getByRole('button',{name:'Retry'}).click();await level.waitFor({state:'hidden'});assert.ok(levelRequests>=2);
 console.log('LEVEL RECOVERY',levelRequests);await p.unroute(levelPattern);
 let failReading=true,readingRequests=0;const passagePattern='**/data/immersion.json*';
 await p.route(passagePattern,r=>{readingRequests++;return failReading?r.fulfill({status:503,body:'Injected reading outage'}):r.continue()});
 await p.goto(base+'/?module=kotoba&section=immersion');
 const reading=p.getByTestId('pack-load-notice').filter({hasText:'Reading passages'});
 await reading.getByRole('button',{name:'Retry'}).waitFor();
 failReading=false;await reading.getByRole('button',{name:'Retry'}).click();await p.locator('[data-testid^=series-card-]').first().waitFor();assert.ok(readingRequests>=2);
 console.log('READING CORPUS RECOVERY',readingRequests);
 assert.deepEqual(errors,[]);
}finally{await browser.close();server.httpServer.close()}
