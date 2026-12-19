import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4239, strictPort: true },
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
  const url = "http://127.0.0.1:4239/";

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

  await p.goto(url + "?module=kotoba&section=immersion");

  await p.getByTestId("immersion-tab-personal").click();
  const input = p.getByTestId("personal-reader-textarea");
  await input.fill("学校で先生と日本語を勉強します。ご飯を食べる。");
  await p.getByTestId("analyze-personal-text-btn").click();
  const words = p.getByTestId("tokenized-reader-output").locator("button");
  await words.first().waitFor();
  const mine = p.getByTestId("mine-selected-token-btn");
  for (let i = 0; i < (await words.count()); i++) {
    await words.nth(i).click();
    await mine.waitFor();
    if (await mine.isEnabled()) break;
  }
  await mine.click();
  await visible("Saved to deck");
  const baseline = await p.evaluate(async () => {
    const s = await window.japaneseHost.K.loadFullState();
    return [
      s.personalNotes.length,
      s.memoryTargets.length,
      s.reviewEvents.length,
    ];
  });
  console.log("Read and mined without FSRS", baseline);
  assert.equal(baseline[1], 0);
  assert.equal(baseline[2], 0);
  await p.getByLabel("Enroll FSRS").check();
  const meaning = p.getByLabel("Meaning to study");
  if (await meaning.count()) await meaning.selectOption({ index: 1 });
  await mine.click();
  let targets=[];
  for(let i=0;i<100;i++){
    await p.evaluate(()=>window.japaneseHost.flush());
    targets=await p.evaluate(async ()=>(await window.japaneseHost.K.loadFullState()).memoryTargets);
    if(targets.length===3)break;
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  assert.equal(targets.length,3);
  assert.ok(
    targets.every((x) => x.senseKind && x.independentSuccessDays.length === 0),
  );
  assert.equal(new Set(targets.map((x) => x.id)).size, targets.length);
  console.log(
    "Opt-in targets",
    targets.map((x) => x.ability),
  );
  await shot("reader");
  await nav("Practice");
  await p.getByText("Grammar in use", { exact: true }).click();
  await p
    .getByRole("button", { name: /Transformations/ })
    .first()
    .click();
  const field = p
    .locator("[data-testid=practice-view] input[lang=ja]:visible")
    .first();
  await field.fill("学校です。");
  await field.press("Enter");
  await shot("transform");
  await nav("Library");
  await p.locator(".jp-grid").getByText("Personal reader").waitFor();
  await p.getByTestId("ui-language-toggle").filter({ visible: true }).click();
  await p.getByTestId("ui-lang-option-de").click();
  await p
    .locator(".jp-grid")
    .getByText("Wörterbuch", { exact: true })
    .waitFor();
  await p.reload();
  await p
    .locator(".jp-grid")
    .getByText("Wörterbuch", { exact: true })
    .waitFor();
  await shot("german");
  const download = async (id) => {
    const [dl] = await Promise.all([
      p.waitForEvent("download"),
      p.getByTestId(id).filter({ visible: true }).click(),
    ]);
    return JSON.parse(fs.readFileSync(await dl.path(), "utf8"));
  };
  await p.evaluate(() =>
    window.japaneseNavigate("/?module=kotoba&section=settings"),
  );
  const kb = await download("export-backup-btn");
  const current = await p.evaluate(
    async () => (await window.japaneseHost.K.loadFullState()).memoryTargets,
  );
  const ids = (rows) => rows.map((x) => x.id).sort();
  console.log(
    "Current export targets",
    current.map((x) => x.ability),
  );
  assert.deepEqual(ids(targets), ids(current));
  assert.deepEqual(ids(kb.data.memoryTargets), ids(current));
  const km = await download("export-migration-bundle-btn");
  assert.deepEqual(ids(km.rawStorage.indexedDb.memoryTargets), ids(current));
  await p.evaluate(() =>
    window.japaneseNavigate("/?module=bunshou&section=settings"),
  );
  const bm = await download("export-migration-bundle");
  assert.ok(bm.rawState.settings);
  console.log(
    "Verified three downloads",
    await p.evaluate(async () =>
      (await indexedDB.databases()).map((x) => x.name),
    ),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
