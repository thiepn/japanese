import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4266, strictPort: true },
});
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    (!fs.existsSync(chromium.executablePath()) &&
    fs.existsSync(
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    )
      ? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
      : undefined),
});
try {
  const ctx = await browser.newContext({serviceWorkers:"block"}),
    p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log("ERROR", e.stack.slice(0, 350));
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 180));
  });
  const url = "http://127.0.0.1:4266/";

  p.setDefaultTimeout(7000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

const shot = name=>p.screenshot({path:'verification/C051/'+name+'.png',animations:'disabled'})
  try{
    await p.goto(url)
    await visible('Next up')
    const db=JSON.parse(fs.readFileSync('k/public/data/vocab-a1.json'))
    const rows=db.filter(x=>x.lessonId==='a1-u1-l2')
    const state=()=>p.evaluate(async()=>window.japaneseHost.K.loadFullState())
    const previous=JSON.parse(fs.readFileSync('k/public/data/curriculum.json')).levels[0].units[0].lessons[1].priorEntryIds
    await p.evaluate(async ids=>{
      const h=window.japaneseHost, date='2025-01-01T10:00:00Z'
      await h.K.saveLessonProgress({lessonId:'a1-u1-l2',status:'completed',level:'A1',introducedIds:ids,recalledIds:[],startedAt:date,updatedAt:date,completedAt:date,lastStepIndex:24})
      await h.flush()
    },previous)
    await p.locator('.activities a[href*="section=vocabulary"]').first().click()
    await p.getByTestId('open-lesson-a1-u1-l2').click()
    await p.getByTestId('study-furigana-toggle').waitFor()
    await shot('meeting')
    const btn=name=>p.getByRole('button',{name}).first()
    for(const entry of rows){
      await visible(entry.primaryForm)
      await p.keyboard.press('Enter')
      await p.waitForTimeout(170)
    }
    for (let i=0;i<rows.length*2;i++){
      const entry=rows[i%rows.length]
      const input=p.getByTestId('study-typed-input')
      if(i<rows.length){
        await btn(/^1\./).click()
      }else{
        await input.fill((i-rows.length)%2===1&&entry.constituentKanji.length ? entry.primaryReading:entry.primaryForm)
        await p.getByTestId('study-check-btn').click()
      }
      await btn(/^Again/).waitFor()
      await (await btn(/^Good/).isVisible()?btn(/^Good/):btn(/^Again/)).click()
      await p.waitForTimeout(220)
    }
    await p.waitForFunction(async()=> (await window.japaneseHost.K.loadFullState()).lessonProgress.some(x=>x.lessonId==='a1-u1-l2'&&x.status==='completed'))
    const k=await state()
    const done=k.lessonProgress.find(x=>x.lessonId==='a1-u1-l2')
    assert.deepEqual(done.previousVersions[0].introducedIds,previous)
    assert.deepEqual(done.introducedIds,rows.map(x=>x.id))
    console.log('Completed 27 prompts, including deliberate errors on multiple choice',done,k.reviewEvents.length)
    await shot('meeting-completed')
    for(const [w,r] of [['肉','にく'],['眼鏡','めがね'],['嫌い','きらい'],['日本','にっぽん'],['食べました','たべる']]){
      await p.keyboard.press('Control+k')
      await p.locator('.finder input').fill(w)
      const form=w==='食べました'?'食べる':w
      const x=db.find(a=>a.primaryForm===form)
      await p.locator('[data-reference-id="'+x.id+'"] button').first().click()
      const modal=p.getByRole('dialog',{name:form,exact:true})
      await modal.getByText(r,{exact:false}).first().waitFor()
      assert.doesNotMatch((await modal.innerText()).split('Hanja Bridge')[0],/[가-힣]/)
      await shot('dictionary-'+x.jmdictId)
      console.log(w,form,r, (await modal.innerText()).slice(0,115))
      if(w==='肉'){
        await modal.locator('#word-personal-note').fill('food sense')
        await modal.getByRole('button',{name:'Save Note'}).click()
        await modal.getByTestId('personal-alias-input').fill('edible meat')
        await modal.getByTestId('add-personal-alias-btn').click()
        await p.waitForFunction(async()=> (await window.japaneseHost.K.loadFullState()).preferences.personalCorrections?.some(c=>c.senseIndex===1&&c.acceptedAliases.includes('edible meat')))
        assert.ok((await state()).personalNotes.some(n=>n.note==='food sense'))
        console.log('Persisted note and course-sense alias')
      }
      if(w==='食べました'){
        await modal.getByText('Related grammar · G016').click()
        await p.getByTestId('learn-view').waitFor()
        await visible('を (direct object)')
        await shot('grammar-link')
      }else{
        await p.mouse.click(10,10)
        await modal.waitFor({state:'hidden'})
      }
    }
    assert.deepEqual(errors,[])
  }catch(e){console.log((await p.locator('body').innerText()).slice(-900));await shot('debug');throw e}
} finally {
  await browser.close()
  server.httpServer.close()
}
