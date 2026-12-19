import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4234, strictPort: true },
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
  const url = "http://127.0.0.1:4234/";

  p.setDefaultTimeout(25000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

  await p.goto(url+"");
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
  await p
    .getByRole("button", { name: /^Review/ })
    .first()
    .click();
  await visible("Next seven days");
  await p.getByText("Sentence & grammar review",{exact:true}).first().click();
  await visible("Grammar SRS Due");
  assert.equal(
    await p.evaluate(() => window.japaneseHost.B.load().personalTexts.length),
    3,
  );
  console.log(
    "Combined review count excludes suspended card and opens native Bunsho review. Kotoba and Foundations saves available.",
  );
  await p.goBack();
  await visible("Next seven days");
  await p.goBack();
  await visible("Next up");
  await p.locator('.activities a[href*="section=vocabulary"]').click();
  await p.locator('[data-testid^=cefr-level]').first().waitFor();
  await p.reload();
  await p.locator('[data-testid^=cefr-level]').first().waitFor();
  const check = await p.evaluate(async () => {
    const h = window.japaneseHost;
    await h.shareTexts("b");
    await h.shareTexts("k");
    return [
      (await h.K.loadFullState()).savedTexts.map((x) => x.text).sort(),
      h.B.load().personalTexts.length,
      (await h.workload(false)).map((x) => x.sourceTargetId),
    ];
  });
  assert.deepEqual(check, [
    ["あめ", "学校に行きます。", "おはよう。"].sort(),
    3,
    ["a11-u01-01"],
  ]);
  console.log(
    "Three source texts survive reload without duplicates or new reviews",
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
