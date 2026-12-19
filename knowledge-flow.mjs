import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4271, strictPort: true },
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
  const ctx = await browser.newContext(),
    p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log("ERROR", e.stack.slice(0, 350));
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 180));
  });
  const url = "http://127.0.0.1:4271/";

  p.setDefaultTimeout(11000);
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
  const failures = [];
  p.on("requestfailed", (r) => {
    if (r.failure()?.errorText !== "net::ERR_ABORTED") failures.push(r.url());
  });
  p.on("dialog", async (d) => {
    console.log("dialog", d.message());
    await d.dismiss();
  });
  await p.goto(url);
  await visible("Next up");
  const shell = await p.getByTestId("top-nav-header").elementHandle();
  const check = async (n) => {
    assert.ok(
      await shell.evaluate(
        (el) => el === document.querySelector("[data-testid=top-nav-header]"),
      ),
    );
    await shot(n);
  };
  const open = async (section) => {
    await p
      .locator('.activities a[href*="section=' + section + '"]')
      .first()
      .click();
    await p.waitForTimeout(500);
  };
  const lookup = async (q, kind) => {
    await p.keyboard.press("Control+k");
    await p.locator(".finder input").fill(q);
    await p
      .locator(".match-line")
      .filter({ hasText: kind })
      .first()
      .locator(".inspect")
      .click();
    await p.getByTestId("reference").locator("h2").waitFor();
  };
  await open("vocabulary");
  await p.locator('[data-testid^="open-lesson-"]').first().click();
  const toggle = p.getByTestId("study-furigana-toggle");
  await toggle.click();
  const node = await toggle.elementHandle();
  const state = await toggle.evaluate((el) => [
    el.innerText,
    el.getAttribute("aria-pressed"),
  ]);
  await check("vocab-question");
  await lookup("です", "Grammar");
  await check("grammar-preview");
  await p.keyboard.press("Escape");
  await lookup("学", "Kanji");
  await check("kanji-preview");
  await p.keyboard.press("Escape");
  await open("kanji");
  await p.goBack();
  await toggle.waitFor();
  assert.ok(await node.evaluate((x) => x.isConnected));
  assert.deepEqual(
    await toggle.evaluate((el) => [
      el.innerText,
      el.getAttribute("aria-pressed"),
    ]),
    state,
  );
  console.log("Vocabulary study control and assistance state retained");
  await open("reading");
  await p.getByTestId("reading-shelf").locator("button").nth(2).click();
  await p.waitForTimeout(300);
  await p.evaluate(() => scrollTo(0, 480));
  const before = await p.evaluate(() => [history.state.passage, scrollY]);
  await lookup("食べる", "Vocabulary");
  await p.getByRole("button", { name: "Save word", exact: true }).click();
  await p.getByRole("button", { name: "Saved", exact: true }).waitFor();
  await check("saved");
  await p.keyboard.press("Escape");
  assert.deepEqual(
    await p.evaluate(() => [history.state.passage, scrollY]),
    before,
  );
  const stats = await p.evaluate(async () => {
    const s = await window.japaneseHost.K.loadFullState();
    return [
      s.personalDecks.find((d) => d.id === "study-reference").itemIds.length,
      s.reviewEvents.length,
    ];
  });
  console.log("Saved from passage", before, stats);
  assert.deepEqual(stats, [1, 0]);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
