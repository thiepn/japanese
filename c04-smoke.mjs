import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4236, strictPort: true },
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
  const url = "http://127.0.0.1:4236/";

  p.setDefaultTimeout(45000);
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
  await shot("today");
  console.log(
    "JS before study",
    await p.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter((x) => x.name.match(/\.js$/) && x.initiatorType !== "other")
        .reduce((n, x) => n + x.decodedBodySize, 0),
    ),
  );
  await nav("Learn");
  await visible("Hiragana, katakana");
  await shot("learn");
  await p.getByText("Hiragana, katakana").first().click();
  await p.waitForSelector("#main-content");
  await shot("kana");
  await nav("Practice");
  await visible("Vocabulary lab");
  await shot("practice");
  await nav("Review");
  await visible("Next seven days");
  await shot("review");
  await nav("Library");
  await visible("Personal reader");
  await shot("library");
  await p.locator(".universal").click();await p.locator(".finder input").fill("食べる");
  await p.locator(".finder .matches button:has(strong)").filter({hasText:"食べる"}).first().click();

  await p.getByRole("dialog",{name:"食べる",exact:true}).waitFor();
  await shot("dictionary");
  await p.goBack();
  await visible("Personal reader");
  await p.setViewportSize({ width: 390, height: 844 });
  await shot("mobile");
  await nav("Today");
  await visible("Next up");
  await shot("mobile-today");
  await p.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await ctx.setOffline(true);
  await p.reload();
  await visible("Next up");
  await p.getByTestId("settings-utility-button").click()
  await p.getByTestId("check-installed").click()
  await visible("19 / 19")
  console.log("Verified all 19 cached pack SHA-256 digests offline")
  await nav("Learn");
  await visible("Hiragana, katakana");
  await shot("offline");
  await p.getByText("Hiragana, katakana").first().click();
  await p.waitForSelector("#main-content");
  await shot("offline-kana");
  assert.deepEqual(failures, []);
  console.log("Offline reload and mobile navigation, no failed requests");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
