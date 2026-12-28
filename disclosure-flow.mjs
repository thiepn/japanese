import { createMemoryTarget } from "./t/src/engine/fsrsEngine.ts";
import { createNewMemoryTarget } from "./k/src/engine/fsrsEngine.ts";
const now = new Date("2025-01-01T10:00:00Z");
const targets = [
  await createMemoryTarget("hira:a", "character_to_sound", now),
  {
    ...createNewMemoryTarget({
      entityType: "lexeme",
      entityId: "lex:jmdict:1358280",
      ability: "vocab-reading",
      senseIndex: 0,
      now,
    }),
    senseKind: "curated",
    directSuccessCount: 1,
  },
  {
    ...createNewMemoryTarget({
      entityType: "kanji",
      entityId: "kanji:U+65E5",
      ability: "kanji-meaning",
      now,
    }),
    directSuccessCount: 2,
  },
];
import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: Number(process.env.PORT||4264), strictPort: true },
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
  for (const mode of [
    "inspect",
    "pause",
    "unrelated",
    "snippet",
    "reload",
    "kanji",
  ].filter(m=>!process.env.ONLY||process.env.ONLY.split(",").includes(m))) {
    console.log(mode);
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
    const url = "http://127.0.0.1:"+(process.env.PORT||4264)+"/";

    p.setDefaultTimeout(60000);
    const visible = async (text) => p.getByText(text).first().waitFor();

    await p.goto(url);
    await visible("YOUR NEXT STEP");
    await p.evaluate(
      async ([kana, word, kanji]) => {
        const h = window.japaneseHost;
        const k = await h.K.loadFullState();
        await h.K.savePreferences({
          ...k.preferences,
          onboardingCompleted: true,
          hanjaBridgeEnabled: false,
        });
        await h.K.upsertMemoryTarget(word);
        await h.flush();
      },
      [null, targets[mode === "kanji" ? 2 : 1]],
    );
    await p.evaluate(() => window.japaneseNavigate("/?view=review"));
    await p.getByTestId("start-round").click();
    const input = p.getByTestId("study-typed-input");
    const day = p.getByRole("button", { name: /day.*sun/i }).first();
    await (mode === "kanji" ? day : input).waitFor();
    await p.keyboard.press("Control+k");
    const query =
      mode === "unrelated" ? "学校" : mode === "kanji" ? "日" : "食べる";
    await p.locator(".finder input").fill(query);
    const row = p
      .locator(".match-line")
      .filter({ hasText: mode === "kanji" ? "Kanji" : query })
      .first();
    await row.waitFor();
    if (mode !== "snippet") {
      await row.locator(".inspect").click();
      await p.getByTestId("reference").locator("h2").waitFor();
    }
    await p.keyboard.press("Escape");
    if (mode === "pause") {
      await p
        .getByTestId("round")
        .getByRole("button", { name: "Pause" })
        .click();
      await p.getByRole("button", { name: /Resume daily review/ }).click();
    }
    if (mode === "reload") {
      await p.reload();
      const resume = p.getByRole("button", { name: /Resume (daily review|session|saved session)/ }).filter({visible:true}).first();
      await input.or(resume).first().waitFor({timeout:60000}).catch(async e=>{console.log("RELOAD SCREEN",p.url(),(await p.locator("body").innerText()).slice(-1500));throw e});
      if (!(await input.isVisible()) && await resume.isVisible()) await resume.click();
    }
    if (mode === "kanji") await day.click();
    else {
      await input.fill("たべる");
      await p.getByTestId("study-check-btn").click();
    }
    await p.screenshot({ path: "verification/C05/" + mode + ".png" });
    console.log((await p.locator("body").innerText()).slice(-180));
    if (mode !== "unrelated")
      assert.equal(
        await p.getByRole("button", { name: /Good|Easy/ }).count(),
        0,
      );
    await p
      .getByRole("button", { name: mode === "unrelated" ? /Good/ : /Again/ })
      .first()
      .click();
    await p.waitForFunction(
      async () =>
        (await window.japaneseHost.K.loadFullState()).reviewEvents.length === 1,
    );
    await p.evaluate(() => window.japaneseHost.flush());
    await p.reload();
    await p.waitForFunction(() => !!window.japaneseHost);
    const saved = await p.evaluate(async () => {
      const k = await window.japaneseHost.K.loadFullState(),
        e = k.reviewEvents[0],
        t = k.memoryTargets[0];
      return [
        e.rating,
        e.countsAsIndependent,
        e.hintDisclosedAnswer,
        e.assistanceFlags.disclosedAnswer,
        t.card.reps,
        t.directSuccessCount,
      ];
    });
    console.log(saved);
    assert.deepEqual(
      saved.slice(0, 3),
      mode === "unrelated" ? ["Good", true, false] : ["Again", false, true],
    );
    if (mode !== "unrelated") {
      assert.ok(saved[3]);
      assert.ok(
        saved[5] <= targets[mode === "kanji" ? 2 : 1].directSuccessCount,
      );
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
