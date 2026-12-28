import { createNewMemoryTarget } from "./k/src/engine/fsrsEngine.ts";
const now = new Date("2025-01-01T10:00:00Z");
import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4269, strictPort: true },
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
  for (const [id, sense, reading, correct, level] of [
    [1463520, 1, "にく", true, "A1"],
    [1004690, 0, "このあいだ", true, "A2"],
    [1577670, 0, "めがね", true, "A1"],
    [1257240, 0, "きらい", true, "A1"],
    [1463520, 1, "しし", false, "A1"],
    [2849347, 0, "しし", true, "B2"],
  ]) {
    const target = {
      ...createNewMemoryTarget({
        entityType: "lexeme",
        entityId: "lex:jmdict:" + id,
        ability: "vocab-reading",
        senseIndex: sense,
        now,
      }),
      senseKind: "curated",
      directSuccessCount: 1,
    };
    console.log(target.id, reading);
    const ctx = await browser.newContext({ serviceWorkers: "block" }),
      p = await ctx.newPage(),
      errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log("ERROR", e.stack.slice(0, 350));
    });
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 180));
    });
    const url = "http://127.0.0.1:4269/";

    p.setDefaultTimeout(60000);
    const visible = async (text) => p.getByText(text).first().waitFor();

    if(level==='B2')await p.route('**/vocab-b2.json*',r=>r.fulfill({status:503,body:'Unavailable'}))
    await p.goto(url);
    await visible("YOUR NEXT STEP");
    await p.evaluate(async (word) => {
      const h = window.japaneseHost;
      const k = await h.K.loadFullState();
      await h.K.savePreferences({
        ...k.preferences,
        onboardingCompleted: true,
        hanjaBridgeEnabled: false,
      });
      await h.K.upsertMemoryTarget(word);
      await h.flush();
    }, target);
    await p.evaluate(() => window.japaneseNavigate("/?view=review"));
    await p.getByTestId("start-round").click();
    if(level==='B2'){
      const retry=p.getByRole('button',{name:/Start review batch/})
      await retry.waitFor()
      await retry.isEnabled() || await p.waitForFunction(() => [...document.querySelectorAll('main button')].some(b=>b.textContent.includes('Start review batch')&&!b.disabled))
      assert.equal(await p.evaluate(async()=> (await window.japaneseHost.K.loadFullState()).reviewEvents.length),0)
      await p.unroute('**/vocab-b2.json*')
      await retry.click()
      console.log('Retry after simulated missing B2 pack; zero early events')
    }
    const input = p.getByTestId("study-typed-input");
    await input.fill(reading).catch(async (e) => {
      console.log((await p.locator("body").innerText()).slice(-400));
      throw e;
    });
    await p.getByTestId("study-check-btn").click();
    const good = p.getByRole("button", { name: /Good/ }).first();
    if (!correct) assert.equal(await good.count(), 0);
    await (
      correct ? good : p.getByRole("button", { name: /Again/ }).first()
    ).click();
    await p.waitForFunction(
      async () =>
        (await window.japaneseHost.K.loadFullState()).reviewEvents.length === 1,
    );
    const result = await p.evaluate(async () => {
      const k = await window.japaneseHost.K.loadFullState();
      const e = k.reviewEvents[0];
      return [e.targetId, e.rating, k.memoryTargets[0].directSuccessCount];
    });
    console.log(result);
    assert.equal(result[0], target.id);
    assert.equal(result[1], correct ? "Good" : "Again");
    assert.equal(errors.length, 0);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
