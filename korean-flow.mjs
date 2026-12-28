import { createNewMemoryTarget } from "./k/src/engine/fsrsEngine.ts";
const now = new Date("2025-01-01T10:00:00Z");
import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4267, strictPort: true },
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

    [1463520,1,'육류',true,'A1'],
    [1283190,1,'높다',false,'A1'],
    [1577980,0,'있다',false,'A1'],
    [1577980,1,'있다',true,'A1'],
    [1189130,1,'그러세요',true,'A1'],
  ]) {
    const target = {
      ...createNewMemoryTarget({
        entityType: "lexeme",
        entityId: "lex:jmdict:" + id,
        ability: "vocab-meaning",
        senseIndex: sense,
        now,
      }),
      senseKind: id===1577980 && sense===0?'reference-aggregate':'curated',
      directSuccessCount: 2,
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
    const url = "http://127.0.0.1:4267/";

    p.setDefaultTimeout(8500);
    const visible = async (text) => p.getByText(text).first().waitFor();

    await p.goto(url);
    await visible("YOUR NEXT STEP");
    await p.evaluate(async (word) => {
      const h = window.japaneseHost;
      const k = await h.K.loadFullState();
      await h.K.savePreferences({
        ...k.preferences,
        onboardingCompleted: true,
        hanjaBridgeEnabled: false, learningLanguage:'ko',learningProfile:'production',
      });
      await h.K.upsertMemoryTarget(word);
      await h.flush();
    }, target);
    await p.evaluate(() => window.japaneseNavigate("/?view=review"));
    await p.getByTestId("start-round").click();
    const input = p.getByTestId("study-typed-input");
    await input.fill(reading).catch(async (e) => {
      console.log((await p.locator("body").innerText()).slice(-400));
      throw e;
    });
    await p.getByTestId("study-check-btn").click();
    await p.waitForTimeout(300);
    console.log((await p.locator('body').innerText()).slice(-450))
    await p.screenshot({path:'verification/C051/grading-'+id+'-'+sense+'.png'})
    if(!correct) assert.equal(await p.getByTestId('study-save-alias-btn').count(),0)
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
