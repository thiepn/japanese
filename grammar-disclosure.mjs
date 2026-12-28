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

  p.setDefaultTimeout(60000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

  await p.goto(url + "");
  await visible("YOUR NEXT STEP");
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
  await button(/Reveal Pattern/).waitFor();
  await p.keyboard.press("Control+k");
  await p.locator(".finder input").fill("です / ではありません");
  await p.locator("[data-reference-id=G002] .inspect").click();
  await p.keyboard.press("Escape");
  await p.locator(".aid-notice:visible").first().waitFor();
  await button(/Reveal Pattern/).click();
  const runner=p.getByTestId("r138-grammar-session");
  await runner.locator('[data-review-rating="again"]').waitFor();
  assert.equal(await runner.locator('[data-review-rating="good"],[data-review-rating="easy"],[data-review-rating="hard"]').count(),0,"disclosed grammar target must not offer independent recall grades");
  await runner.locator('[data-review-rating="again"]').click();
  await p.waitForFunction(
    () =>
      window.japaneseHost.B.load().grammarRecords["gram-a11-u01"]
        .totalReviews === 2,
  );
  await p.evaluate(() => window.japaneseHost.flush());
  await p.reload();
  await p.waitForFunction(() => !!window.japaneseHost);
  const record = await p.evaluate(
    () => window.japaneseHost.B.load().grammarRecords["gram-a11-u01"],
  );
  console.log(record.lastGrade, record.totalReviews);
  assert.equal(record.lastGrade, "again");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
