import assert from 'node:assert/strict';
import {chromium} from 'playwright';import {preview} from 'vite';
const baseline=process.env.BASELINE==='1',port=42961,base='http://127.0.0.1:'+port;
const server=await preview({configFile:false,build:{outDir:baseline?'../r142-fq11-baseline-dist':'dist'},preview:{host:'127.0.0.1',port,strictPort:true}});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(60000);
try{
 await p.goto(base+'/?module=kotoba&section=dictionary');
 const search=async(q,prefix)=>{await p.getByTestId('global-search-trigger').filter({visible:true}).first().click();await p.locator('dialog.finder[open] input').fill(q);await p.locator('dialog.finder [data-reference-id^="'+prefix+'"] button').first().click();return p.locator('[data-reference-detail][data-reference-id^="'+prefix+'"]:visible').first()};
 let w=await search('食べる','lex:');await w.waitFor();await w.getByRole('button',{name:'Close',exact:true}).click();await w.waitFor({state:'hidden'});
 let k=await search('学','kanji:');await k.waitFor();await k.getByRole('button',{name:'Close',exact:true}).click();await k.waitFor({state:'hidden'});
 w=await search('食べる','lex:');
 const returned=await w.waitFor({timeout:10000}).then(()=>true,()=>false);
 console.log('REVISIT_CACHED_ENTITY',returned,await p.url());assert.equal(returned,!baseline);
 if(!baseline){await p.keyboard.press('Escape');await w.waitFor({state:'hidden'});w=await search('食べる','lex:');await w.waitFor();console.log('REOPEN_SAME_URL',true);await w.getByRole('button',{name:'Close',exact:true}).click();await w.waitFor({state:'hidden'});}
}finally{await browser.close();server.httpServer.close()}
