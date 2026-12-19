import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4270, strictPort: true },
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
  const url = "http://127.0.0.1:4270/";

  p.setDefaultTimeout(25000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

  await p.goto(url + "");
  await visible("Next up");
  await p.evaluate(async () => {
    const h = window.japaneseHost,
      s = h.B.load(),
      f = await h.T.loadState();
    const date = "2025-01-01",
      now = date + "T00:00:00.000Z";
    const record = {
      sentenceId: "a11-u01-01",
      dueDate: date,
      lastReviewedDate: date,
      firstStudiedDate: date,
      totalReviews: 1,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 1,
      lapses: 0,
      lastGrade: "good",
      gradeHistory: [],
    };
    h.B.save({
      ...s,
      grammarRecords: {
        "gram-a11-u01": { ...record, grammarId: "gram-a11-u01" },
      },
      records: {
        "a11-u01-01": record,
        "a11-u01-02": { ...record, sentenceId: "a11-u01-02", suspended: true },
      },
      personalTexts: [
        {
          id: "p1",
          title: "Reading fixture",
          rawText: "学校に行きます。",
          createdDate: date,
        },
      ],
    });
    await h.T.saveHubWorkspace({
      ...f.hubWorkspace,
      captureItems: [
        {
          id: "c1",
          text: "あめ",
          target: "general",
          createdAt: now,
          updatedAt: now,
          done: false,
        },
      ],
    });
    const k = await h.K.loadFullState();
    await h.K.savePreferences({ ...k.preferences, onboardingCompleted: true });
    await h.K.savePersonalText({
      id: "doc1",
      title: "Kotoba fixture",
      text: "おはよう。",
      scrollPosition: 0,
      minedIds: [],
      createdAt: now,
      updatedAt: now,
    });
    await h.flush();
  });
  const goto = async (path) =>
    p.evaluate((u) => window.japaneseNavigate(u), path);
  const button = (name) => p.getByRole("button", { name }).first();
  await goto("/?view=review");
  await visible("Next seven days");
  await p.getByTestId("start-round").click();
  await p.locator("[data-testid=round][data-round]").waitFor();
  const run = await p.getByTestId("round").getAttribute("data-round");
  assert.ok(run);
  await button(/^Pause$/).click();
  await button(/Resume daily review/).click();
  assert.equal(await p.getByTestId("round").getAttribute("data-round"), run);
  await button(/Reveal Pattern/).click();
  await button(/Good/).click();
  await p.waitForFunction(
    () =>
      window.japaneseHost.B.load().grammarRecords["gram-a11-u01"]
        .totalReviews === 2,
  );
  await p.waitForURL(/kind=sentence/);
  assert.equal(await p.getByTestId("round").getAttribute("data-round"), run);
  await p.screenshot({ path: "verification/R2/review-next.png" });
  await button(/Reveal (Translation|Japanese)/).click();
  await button(/Good/).click();
  await p.waitForFunction(
    () => window.japaneseHost.B.load().records["a11-u01-01"].totalReviews === 2,
  );
  await p.waitForURL(/summary=/);
  await visible("Session summary");
  const summary = await p.getByTestId("round").innerText();
  console.log(run, summary);
  assert.ok(summary.includes("2 / 2"));
  await p.screenshot({ path: "verification/R2/review-summary.png" });
  await p.evaluate(() => window.japaneseHost.flush());
  await p.goto(url);
  await visible("Next up");
  const bundle = await p.evaluate(() => window.japaneseHost.backup());
  const b = bundle.bundles.find((x) => x.sourceApp === "bunsho").originalBundle
    .rawState;
  assert.equal(b.grammarRecords["gram-a11-u01"].totalReviews, 2);
  assert.equal(b.records["a11-u01-01"].totalReviews, 2);
  assert.equal(b.records["a11-u01-02"].totalReviews, 1);
  assert.equal(new Set(b.committedReviewEventIds).size, 2);
  console.log(
    "Grammar and sentence graded from Review. Two event IDs persisted, suspended card unchanged.",
    bundle.events.length,
  );
  const clean = await browser.newContext({ serviceWorkers: "block" }),
    other = await clean.newPage();
  await other.goto(url);
  await other.waitForFunction(() => !!window.japaneseHost);
  const raw = JSON.stringify(bundle);
  const msg = await other.evaluate(
    async (raw) => [
      await window.japaneseHost.ingest(raw),
      await window.japaneseHost.ingest(raw),
    ],
    raw,
  );
  console.log("New profile", msg);
  assert.equal(msg[0], "Import complete");
  assert.equal(msg[1], "Already imported");
  await other.reload();
  await other.waitForFunction(() => !!window.japaneseHost);
  const check = await other.evaluate(async () => {
    const h = window.japaneseHost;
    return [
      h.B.load().records["a11-u01-01"].totalReviews,
      (await h.K.loadFullState()).savedTexts.length,
      (await h.T.loadState()).hubWorkspace.captureItems.length,
    ];
  });
  assert.deepEqual(check, [2, 1, 1]);
  console.log("Three domains restored on reload", check);
  await clean.close();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
