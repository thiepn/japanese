import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4273, strictPort: true },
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
  const url = "http://127.0.0.1:4273/";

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
  await nav("Practice");
  await p.getByText("Vocabulary lab", { exact: true }).click();
  await p.getByTestId("practice-tab-scenarios").click();
  await p.getByTestId("scenarios-mode-branching").click();
  for (const [i, width] of [1280, 390].entries()) {
    await p.setViewportSize({ width, height: 844 });
    const item = p.locator('[data-testid^="branching-item-"]').nth(i);
    const id = (await item.getAttribute("data-testid")).slice(15);
    await item.click();
    for (let j = 0; j < 20; j++) {
      await p.getByTestId("branching-choice-0").click();
      await p.getByTestId("branching-next-turn-btn").click();
      await p.waitForTimeout(100);
      if (!(await p.getByTestId("branching-choice-0").isVisible())) break;
    }
    await check("scenario-" + width);
    const state = await p.evaluate(async () => {
      await window.japaneseHost.flush();
      const s = await window.japaneseHost.K.loadFullState();
      return [s.preferences.completedBranchingIds, s.reviewEvents.length];
    });
    console.log(id, state);
    assert.ok(state[0].includes(id));
    assert.equal(state[1], 0);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
