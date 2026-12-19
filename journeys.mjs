import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4237, strictPort: true },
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
  const url = "http://127.0.0.1:4237/";

  p.setDefaultTimeout(25000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

  const nav = async (name) =>
    p
      .locator(
        '[data-testid="desktop-primary-nav"]:visible,[data-testid="mobile-bottom-nav"]:visible',
      )
      .getByRole("button", { name: new RegExp(name, "i") })
      .first()
      .click();
  const shot = async (n) => {
    await p.waitForTimeout(500);
    assert.equal(
      await p.locator('[data-testid="top-nav-header"]:visible').count(),
      1,
      n + " has one header",
    );
    assert.ok(
      (await p.locator('[data-testid="mobile-bottom-nav"]:visible').count()) <=
        1,
    );
    await p.screenshot({
      path: "verification/R2/" + n + ".png",
      animations: "disabled",
    });
    console.log(
      n,
      p.url(),
      await p.evaluate(() => document.documentElement.scrollWidth),
    );
  };
  p.on("requestfailed", (r) =>
    console.log("FAILED", r.url(), r.failure()?.errorText),
  );
  p.on("dialog", async (d) => {
    console.log("dialog", d.message());
    await d.dismiss();
  });

  await p.goto(url);
  await visible("Next up");
  await p
    .getByRole("button", { name: "Start lesson", exact: true })
    .first()
    .click();
  await visible("New Character");
  console.log("First lesson launched from Today");
  await p.getByRole("button", { name: "Save & Exit" }).first().click();
  await nav("Today");
  await visible("Resume lesson");
  await p.locator(".jp-hero button").click();
  await visible("New Character");
  console.log("Resumed from Today");
  await nav("Practice");
  await visible("Kanji & Hanja");
  await p.getByText("Kanji & Hanja", { exact: true }).click();

  await p.getByTestId("practice-hanja-lab").waitFor();
  await p.getByTestId("ui-language-toggle").click();
  await p.getByTestId("ui-lang-option-ko").click();
  await p.locator("html[lang=ko]").waitFor();
  await p
    .getByTestId("practice-hanja-lab")
    .locator("input")
    .first()
    .fill("학교");
  await shot("hanja");
  await p.getByTestId("ui-language-toggle").click();
  await p.getByTestId("ui-lang-option-en").click();
  await p.locator("html[lang=en]").waitFor();
  await nav("Practice");
  await p.getByText("Grammar in use", { exact: true }).click();
  await p.getByTestId("practice-view").waitFor();
  await shot("grammar-training");
  await nav("Practice");
  await p.getByText("Mixed practice & level tests").click();
  await p.getByTestId("open-assessments-subtab").click();
  await p.locator("[data-assessment]").waitFor();
  await shot("assessment");
  const area = p.locator("[data-assessment]");
  await area
    .getByRole("button", { name: /^Start / })
    .first()
    .click();
  const items = area.getByText(/^Item [0-9]+\//);
  await items.first().waitFor();
  const total = await items.count();
  assert.ok(total > 0);
  for (let i = 0; i < total; i++)
    await items.nth(i).locator("..").getByRole("button").first().click();
  await area.getByRole("button", { name: "Submit Unit Quick Check" }).click();
  await p.waitForFunction(
    () => window.japaneseHost.B.load().assessmentAttempts?.length === 1,
  );
  await p.evaluate(() => window.japaneseHost.flush());
  await p.reload();
  await area.waitFor();
  const saved = await p.evaluate(() => {
    const s = window.japaneseHost.B.load();
    return [
      s.assessmentAttempts.length,
      s.exposedAssessmentItemIds.length,
      Object.keys(s.records).length,
    ];
  });
  assert.deepEqual(saved, [1, total, 0]);
  console.log(
    "Unit check saved and exposure restored without ordinary reviews",
    saved,
  );
  await nav("Library");
  await visible("Sentence library");
  await p.locator(".universal").click();await p.locator(".finder input").fill("食べる");
  await p.locator(".finder .matches button:has(strong)").filter({hasText:"食べる"}).first().click();
  await p.getByRole("dialog",{name:"食べる",exact:true}).waitFor();
  await shot("exact");
  const result = await p.evaluate(async () => {
    const h = window.japaneseHost,
      b = await h.backup(),
      raw = JSON.stringify(b);
    return [b.bundles.length, await h.ingest(raw), await h.ingest(raw)];
  });
  console.log("Backup roundtrip", result);
  assert.equal(result[2], "Already imported");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
