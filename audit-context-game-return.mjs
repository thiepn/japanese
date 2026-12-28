import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42977,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(30000);
try{
 await p.goto('http://127.0.0.1:'+port+'/?module=kotoba&section=practice&tab=games');
 await p.getByTestId('play-game-context-puzzle').filter({visible:true}).first().click();await p.getByTestId('context-r93-studio').filter({visible:true}).first().waitFor();
 console.log('CONTEXT_ROUTE',await p.url());
 await p.getByTestId('r137-kotoba-practice-picker').filter({visible:true}).first().selectOption('games');const returned=await p.getByTestId('play-game-recall-challenge').filter({visible:true}).first().waitFor({timeout:5000}).then(()=>true,()=>false);
 console.log('PICKER_RETURN',returned,await p.url());assert.equal(returned,process.env.EXPECT_FIXED==='1');
 if(process.env.EXPECT_FIXED==='1')assert.match(await p.url(),/tab=games/);
}finally{await b.close();s.httpServer.close()}
