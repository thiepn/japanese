import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42964,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:320,height:450},serviceWorkers:'block',acceptDownloads:true});p.setDefaultTimeout(60000);
const state=()=>p.evaluate(()=>window.japaneseHost.K.loadFullState());
try{
 await p.goto('http://127.0.0.1:'+port+'/?module=kotoba&section=dictionary&tab=import');const area=p.locator('main textarea:visible').first();await area.waitFor();
 const before=await state();const unique='監査専用架空語';const second='監査専用架空語二';const payload='qualification meaning <img src=x onerror=window.__auditXss=1>';await area.fill(unique+',かんさせんようかくうご,'+payload+',,test note,tag\n'+unique+',かんさせんようかくうご,test duplicate,,note,tag\n'+second+',かんさせんようかくうごに,second meaning,,second note,tag2');
 await p.getByRole('button',{name:'Preview & Match',exact:true}).click();console.log('PREVIEW',await p.locator('main table').innerText());
 const commit=p.getByRole('button',{name:/Import \d+ New Valid Rows/});await commit.waitFor();
 // two genuine click events through the same UI handler in the same task model the rapid repeated activation path.
 await commit.evaluate(e=>{e.click();e.click()});
 await p.getByText(/Imported cleanly/).waitFor();
 await p.waitForTimeout(500);const after=await state();const newWords=after.customVocab.filter(x=>[unique,second].includes(x.primaryForm));
 console.log('IMPORT_RESULT',{newWords:newWords.length,deckEntries:after.personalDecks.flatMap(x=>x.itemIds).filter(x=>newWords.some(y=>y.id===x)).length,targetsBefore:before.memoryTargets.length,targetsAfter:after.memoryTargets.length,xss:await p.evaluate(()=>window.__auditXss??null),pageOverflow:await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)});
 assert.equal(await p.evaluate(()=>window.__auditXss??null),null);assert.equal(after.memoryTargets.length,before.memoryTargets.length);
 const [download]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:'Download CSV'}).click()]);const path=await download.path();const fs=await import('node:fs/promises');const csv=await fs.readFile(path,'utf8');console.log('CSV',csv.slice(0,300));assert.ok(csv.includes(unique));
 if(process.env.EXPECT_FIXED==='1'){assert.equal(newWords.length,2);assert.equal(after.personalDecks.flatMap(d=>d.itemIds).filter(x=>newWords.some(y=>y.id===x)).length,2);assert.ok(csv.includes(second)&&csv.includes('test note')&&csv.includes('tag2'));await p.reload();await p.locator('main textarea:visible').first().waitFor();const reloaded=await state();assert.equal(reloaded.customVocab.filter(x=>[unique,second].includes(x.primaryForm)).length,2);console.log('ATOMIC_IMPORT_EXPORT_RELOAD PASS');
 const jsonWord='監査用JSON語';await p.locator('main textarea:visible').first().fill(JSON.stringify({entries:[{primaryForm:jsonWord,primaryReading:'かんさ',en:['json meaning','alternative'],notes:'JSON note',tags:['json']}]}));
 await p.getByRole('button',{name:'Preview & Match'}).click();await p.getByRole('button',{name:/Import 1 New Valid Rows/}).waitFor();
 await p.getByRole('checkbox',{name:'Also enroll imported words into FSRS study'}).check();await p.getByRole('button',{name:/Import 1 New Valid Rows/}).click();await p.getByText(/Imported cleanly/).waitFor();
 const withJson=await state(),entry=withJson.customVocab.find(x=>x.primaryForm===jsonWord);assert.ok(entry);assert.equal(entry.notes,'JSON note');assert.deepEqual(entry.en,['json meaning; alternative']);assert.ok(withJson.memoryTargets.some(x=>x.entityId===entry.id));assert.equal(new Set(withJson.memoryTargets.map(x=>x.id)).size,withJson.memoryTargets.length);
 console.log('JSON_IMPORT_OPT_IN_FSRS PASS');
 }
}finally{await b.close();s.httpServer.close()}
