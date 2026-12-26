import { createNewMemoryTarget } from './k/src/engine/fsrsEngine.ts'
import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const server = await preview({configFile:false,preview:{host:'127.0.0.1',port:4269,strictPort:true}})
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],headless:true})
const url='http://127.0.0.1:4269/'
const errors=[]
const output='verification/C051-R1'
fs.mkdirSync(output,{recursive:true})
try {
 const ctx=await browser.newContext({viewport:{width:390,height:844}})
 const p=await ctx.newPage();p.setDefaultTimeout(30000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url)
 await p.evaluate(async()=>{await navigator.serviceWorker.ready})
 await p.reload()
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller)
 await p.evaluate(()=>window.studyOptions.save({lang:'ko',explanation:'ko'}))
 await ctx.setOffline(true)
 await p.goto(url+'?module=kotoba&section=dictionary&entity=lex%3Ajmdict%3A1548200')
 const modal=p.getByRole('dialog',{name:'来日',exact:true})
 await modal.getByText('일본 방문',{exact:false}).first().waitFor()
 assert.ok((await modal.innerText()).includes('일본 방문'))
 await p.screenshot({path:output+'/offline-dictionary.png'})
 console.log('Offline A2 dictionary: 来日 Korean correction visible')
 await ctx.close()
 for(const [id,sense,answer,correct] of [[2772730,0,'하기 어렵다',true],[1245280,0,'하늘',false],[1200840,1,'개찰구',true]]){
   const ctx=await browser.newContext({serviceWorkers:'block'})
   const page=await ctx.newPage();page.setDefaultTimeout(20000);page.on('pageerror',e=>errors.push(e.message))
   await page.goto(url)
   await page.getByText('Next up').first().waitFor()
   const target={...createNewMemoryTarget({entityType:'lexeme',entityId:'lex:jmdict:'+id,ability:'vocab-meaning',senseIndex:sense,now:new Date('2025-01-01T10:00:00Z')}),senseKind:'curated',directSuccessCount:2}
   await page.evaluate(async word=>{
     const h=window.japaneseHost,k=await h.K.loadFullState()
     await h.K.savePreferences({...k.preferences,onboardingCompleted:true,hanjaBridgeEnabled:false,learningLanguage:'ko',learningProfile:'production'})
     await h.K.upsertMemoryTarget(word);await h.flush()
   },target)
   await page.evaluate(()=>window.japaneseNavigate('/?view=review'))
   await page.getByTestId('start-round').click()
   await page.getByTestId('study-typed-input').fill(answer)
   await page.getByTestId('study-check-btn').click()
   const good=page.getByRole('button',{name:/Good/}).first()
   if(!correct)assert.equal(await good.count(),0)
   await (correct?good:page.getByRole('button',{name:/Again/}).first()).click()
   await page.waitForFunction(async()=>(await window.japaneseHost.K.loadFullState()).reviewEvents.length===1)
   const result=await page.evaluate(async()=>{const k=await window.japaneseHost.K.loadFullState();return [k.reviewEvents[0].targetId,k.reviewEvents[0].rating]})
   assert.deepEqual(result,[target.id,correct?'Good':'Again'])
   console.log('Review:',id,sense,answer,result[1])
   await ctx.close()
 }
 assert.deepEqual(errors,[])
 console.log('All offline and three exact-target grading journeys passed')
}finally{await browser.close();server.httpServer.close()}
