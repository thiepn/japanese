import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4265, strictPort: true },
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
  const ctx = await browser.newContext({viewport:{width:390,height:844}}),
    p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log("ERROR", e.stack.slice(0, 350));
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 180));
  });
  const url = "http://127.0.0.1:4265/";

  p.setDefaultTimeout(12000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

await p.goto(url)
  await p.evaluate(async()=>navigator.serviceWorker.ready.then(()=>true))
  await ctx.setOffline(true)
  await p.reload()
  await visible('Next up')
  for (const [lang,expected] of [['ko','고기'],['de','Fleisch']]){
   await p.evaluate(async lang=>window.studyOptions.save({lang,explanation:lang}),lang)
   await p.goto(url+'?module=kotoba&section=dictionary&entity=lex%3Ajmdict%3A1463520')
   const modal=p.getByRole('dialog',{name:'肉',exact:true})
   await modal.getByText(expected,{exact:false}).first().waitFor()
   console.log(lang,(await modal.innerText()).slice(0,255))
   await p.screenshot({path:'verification/C051/offline-'+lang+'.png'})
   if(lang==='ko'){
    await modal.locator('button').filter({hasText:'肉'}).first().click()
    await p.getByRole('dialog',{name:'Kanji 肉'}).waitFor()
    console.log('Opened linked kanji offline')
    await p.goto(url)
    await p.getByTestId('top-nav-header').waitFor()
   }
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  server.httpServer.close()
}
