import {chromium} from 'playwright';import {preview} from 'vite';import assert from 'node:assert/strict';
const port=42973,s=await preview({configFile:false,preview:{host:'127.0.0.1',port,strictPort:true}});const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});p.setDefaultTimeout(60000);
const games=['recall-challenge','word-matching','sound-detective','confusion-challenge','compound-builder','context-puzzle','collocation-challenge','hanja-bridge-game','kanji-detective','homophone-challenge','word-hunt','practical-travel'];
const base='http://127.0.0.1:'+port;
const rows=[];const fs=await import('node:fs');const expressions=JSON.parse(fs.readFileSync('k/public/data/intelligence.json','utf8')).expressions;const travel=new Set(['travel','dining','shopping','directions','healthcare','emergencies','polite-requests','scn:conv-store','scn:cafe','scn:hotel-checkin','scn:izakaya','scn:restaurant-order','scn:clothing-shop','scn:clinic-visit','scn:pharmacy','scn:airport-checkin','scn:immigration','scn:train-transfer','scn:shinkansen','scn:directions','scn:taxi-ride','scn:sightseeing','scn:souvenirs','scn:lost-item']);
try{
 await p.addInitScript(()=>{let a=142;Math.random=()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296}});
 await p.goto(base+'/?module=kotoba&section=practice&tab=games');
 await p.getByTestId('play-game-recall-challenge').filter({visible:true}).first().waitFor();
 const before=await p.evaluate(()=>window.japaneseHost.K.loadFullState());
 for(const id of games){
  const launch=p.getByTestId('play-game-'+id).filter({visible:true}).first();console.log('LAUNCH',id);await launch.click();
  if(id==='context-puzzle'){
   await p.getByTestId('context-r93-studio').filter({visible:true}).first().waitFor();console.log('CONTEXT_LAUNCH PASS');await p.getByTestId('r137-kotoba-practice-picker').filter({visible:true}).first().selectOption('games');await p.getByTestId('play-game-recall-challenge').filter({visible:true}).first().waitFor();continue;
  }
  let answered=0,duplicateLabels=0,correct=0,firstPrompt='';const prompts=[];
  const completed=p.getByText('Completed',{exact:true}).filter({visible:true}).first();
  while(true){
   const available=p.locator('main button[class*="p-3.5 text-left"]:not(:disabled):visible');
   await completed.or(available.first()).first().waitFor({timeout:30000});
   if(await completed.isVisible())break;
   if(answered>=20)throw Error(id+' failed to complete');
   const options=p.locator('main button[class*="p-3.5 text-left"]:visible');
   const labels=await options.allTextContents();if(new Set(labels.map(x=>x.trim().toLowerCase())).size!==labels.length){duplicateLabels++;console.log('DUPLICATE_CHOICE',id,labels)}
   const prompt=await options.first().evaluate(e=>e.parentElement?.previousElementSibling?.querySelector('p')?.textContent?.trim()??'');if(!firstPrompt)firstPrompt=prompt;prompts.push(prompt);if(process.env.EXPECT_FIXED==='1'){if(id==='compound-builder')assert.ok(['図書館','手紙','勉強','花火','大丈夫'].includes(prompt),prompt);if(id==='practical-travel')assert.ok(expressions.some(x=>x.meaningEn===prompt&&travel.has(x.situation)),prompt);if(id==='homophone-challenge')assert.equal(new Set(labels.map(x=>x.trim().match(/\(([^)]+)\)$/)?.[1])).size,1,JSON.stringify(labels));}
   await options.first().click();if(await options.first().evaluate(e=>e.className.includes('border-[#2E7D5B]')))correct++;
   await p.getByRole('button',{name:'Next',exact:true}).filter({visible:true}).first().click();answered++;
  }
  await p.waitForFunction(async id=> (await window.japaneseHost.K.loadFullState()).gameResults.some(x=>x.gameId===id),id);
  const record=(await p.evaluate(()=>window.japaneseHost.K.loadFullState())).gameResults.find(x=>x.gameId===id);
  const row={id,answered,correct,record,duplicateLabels,firstPrompt,prompts};console.log('ROUND',JSON.stringify(row));rows.push(row);
  assert.equal(record.totalCount,answered);assert.equal(record.correctCount,correct);
  await p.getByRole('button',{name:'Back',exact:true}).filter({visible:true}).last().click();await p.getByTestId('play-game-recall-challenge').filter({visible:true}).first().waitFor();
 }
 const after=await p.evaluate(()=>window.japaneseHost.K.loadFullState());assert.equal(after.reviewEvents.length,before.reviewEvents.length);assert.equal(after.memoryTargets.length,before.memoryTargets.length);assert.equal(after.gameResults.length-before.gameResults.length,11);
 console.log('VOCAB_GAMES_COMPLETE',rows.length,'DUPLICATE_LABEL_ROUNDS',rows.reduce((n,r)=>n+r.duplicateLabels,0));
 if(process.env.EXPECT_FIXED==='1')assert.equal(rows.reduce((n,r)=>n+r.duplicateLabels,0),0);
}finally{await b.close();s.httpServer.close()}
