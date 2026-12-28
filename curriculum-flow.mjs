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

  p.setDefaultTimeout(60000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

const shot = name=>p.screenshot({path:'verification/C051/'+name+'.png',animations:'disabled'})
  try{
    await p.goto(url)
    await visible('YOUR NEXT STEP')
    const db=JSON.parse(fs.readFileSync('k/public/data/vocab-a1.json'))
    const rows=db.filter(x=>x.lessonId==='a1-u1-l2')
    const state=()=>p.evaluate(async()=>window.japaneseHost.K.loadFullState())
    const previous=JSON.parse(fs.readFileSync('k/public/data/curriculum.json')).levels[0].units[0].lessons[1].priorEntryIds
    await p.evaluate(async ids=>{
      const h=window.japaneseHost, date='2025-01-01T10:00:00Z'
      await h.K.saveLessonProgress({lessonId:'a1-u1-l2',status:'completed',level:'A1',introducedIds:ids,recalledIds:[],startedAt:date,updatedAt:date,completedAt:date,lastStepIndex:24})
      await h.flush()
    },previous)
    await p.evaluate(()=>window.japaneseNavigate('/?module=kotoba&section=vocabulary&level=A1&lesson=a1-u1-l2'))
    await p.getByTestId('open-lesson-a1-u1-l2').click()
    await p.getByTestId('study-furigana-toggle').waitFor()
    await shot('meeting')
    const btn=name=>p.getByRole('button',{name}).first()
    // R75+ mixes discovery, typed recall and recognition within one lesson.
    // Exercise actual rendered cards instead of assuming the old MC-first queue.
    const meter=p.locator('.r74-lesson-row strong:visible').first(),summary=p.getByRole('heading',{name:'Session Summary',exact:true});
    let cards=0,typed=0,choices=0,discovery=0;
    while(!await summary.isVisible()){
      await meter.or(summary).first().waitFor({timeout:60000});
      if(await summary.isVisible())break;
      if(cards>=100)throw Error('Lesson did not complete within the bounded queue');
      const question=await meter.innerText();
      const actions=p.locator('.r89-lesson-actions:visible');
      const input=p.getByTestId('study-typed-input').filter({visible:true});
      const first=actions.getByRole('button',{name:/^1\./}).first();
      const reveal=actions.getByRole('button',{name:/Reveal Target & Self-Assess|Reveal Answer/}).first();
      if(await input.isVisible()&&await input.isEnabled()){
        await input.fill('qualification wrong answer');await p.getByTestId('study-check-btn').click();typed++;
      }else if(await first.isVisible()&&await first.isEnabled()){
        await first.click();choices++;
      }else if(await reveal.isVisible()){
        await reveal.click();
      }else{
        const next=p.getByRole('button',{name:'Continue',exact:true}).filter({visible:true}).first();
        await next.click();discovery++;cards++;
        await p.waitForFunction(q=>document.querySelector('.r74-lesson-row strong')?.textContent!==q,question);
        continue;
      }
      const missed=p.getByRole('button',{name:'Missed / Different Sense',exact:true}).filter({visible:true}).first();
      const feedback=actions.locator('.r84-rating-note');
      await feedback.or(missed).first().waitFor({timeout:60000});
      if(await missed.isVisible())await missed.click();
      const rating=actions.locator('[data-review-rating="again"],[data-review-rating="good"]').filter({visible:true}).first();
      const continueAction=actions.getByRole('button',{name:'Continue',exact:true}).filter({visible:true}).first();
      await rating.or(continueAction).first().click();
      cards++;
      await p.waitForFunction(q=>document.querySelector('.r74-lesson-row strong')?.textContent!==q,question);
    }
    await summary.waitFor();console.log('COMPLETE ACTUAL LESSON',cards,'discovery',discovery,'typed',typed,'choice',choices);
    assert.ok(typed>0&&choices>0&&discovery>0);
    await p.waitForFunction(async()=> (await window.japaneseHost.K.loadFullState()).lessonProgress.some(x=>x.lessonId==='a1-u1-l2'&&x.status==='completed'))
    const k=await state()
    const done=k.lessonProgress.find(x=>x.lessonId==='a1-u1-l2')
    assert.deepEqual(done.previousVersions[0].introducedIds,previous)
    assert.deepEqual(done.introducedIds,rows.map(x=>x.id))
    console.log('Completed actual mixed lesson with deliberate errors',done,k.reviewEvents.length)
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
