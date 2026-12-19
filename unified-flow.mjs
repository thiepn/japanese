import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4260, strictPort: true },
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
  const url = "http://127.0.0.1:4260/";

  p.setDefaultTimeout(5500);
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
  for (const area of ["vocabulary", "grammar", "kanji", "reading"]) {
    await open(area);
    await check(area);
  }
  await p.getByTestId("reading-shelf").locator("button").nth(2).click();
  await p.waitForTimeout(300);
  const passage = await p.evaluate(() => {
    window.scrollTo(0, 420);
    return history.state.passage;
  });
  assert.ok(passage);
  await p.keyboard.press("Control+k");
  await p.locator(".finder input").fill("です");
  await p
    .locator(".matches button")
    .filter({ hasText: "Grammar" })
    .first()
    .click();
  await p
    .getByTestId("learn-view")
    .getByText("Grammar Academy", { exact: true })
    .filter({ visible: true })
    .first()
    .waitFor();
  await p.goBack();
  await p.getByTestId("reading-detail-article").waitFor();
  await p.waitForTimeout(400);
  const restored = await p.evaluate(() => [history.state.passage, scrollY]);
  console.log("Reading return", passage, restored);
  assert.equal(restored[0], passage);
  assert.ok(Math.abs(restored[1] - 420) < 10);
  await p.keyboard.press("Control+k");
  await p.locator(".finder input").fill("食べる");
  await p.waitForTimeout(850);
  console.log(
    await p
      .locator(".finder")
      .innerText()
      .then((s) => s.slice(0, 200)),
  );
  await check("finder");
  await p.locator(".matches button").first().click();
  await p.waitForTimeout(750);
  await check("word");
  await p.getByRole("dialog", { name: "食べる" }).waitFor();
  await p.goBack();
  await check("back");
  await open("practice");
  await p.getByTestId("practice-view").first().waitFor();
  await check("sentence");
  await p.getByTestId("settings-utility-button").click();
  await p.locator(".prefs select").nth(2).selectOption("dark");
  await p.locator(".prefs select").first().selectOption("de");
  await check("settings");
  await p.setViewportSize({ width: 390, height: 844 });
  for (const area of ["course", "vocabulary", "grammar", "kanji", "reading"]) {
    await open(area);
    await check("mobile-" + area);
    assert.ok(
      await p.evaluate(
        () =>
          document.documentElement.lang === "de" &&
          document.documentElement.classList.contains("dark"),
      ),
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
