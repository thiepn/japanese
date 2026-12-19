import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4233, strictPort: true },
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
  const url = "http://127.0.0.1:4233/";

  p.setDefaultTimeout(25000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();
  let loads = 0;
  p.on("request", r=>{if(r.isNavigationRequest())loads++});
  await p.goto(url);
  await visible('Next up')
  const visit=async section=>p.locator('.activities a[href*="section='+section+'"]').first().click()
  await visit('vocabulary');await p.getByTestId('cefr-level-A1').waitFor()
  await visit('kanji');await p.getByTestId('start-kanji-drill-btn').waitFor()
  await visit('grammar');await p.getByTestId('learn-view').waitFor()
  assert.equal(loads,1,"switching workspaces must retain the original document");
  console.log("Foundations, Kotoba, Kanji and Bunshō share one document");
  await p
    .getByRole("button", { name: /^Review/ })
    .first()
    .click();
  await visible("Next seven days");
  await p.getByText("Sentence & grammar review",{exact:true}).first().click();
  await visible('Grammar SRS Due')
  await visible('0 explicitly activated')
  console.log('Empty profile shows original review hub without a fabricated target')
  await p.goto(url)
  await p.getByRole("button",{name:"Start lesson",exact:true}).first().click()
  await visible("New Character");
  await p
    .getByRole("button", { name: "Continue", exact: true })
    .first()
    .click();
  await visible("2 / 20");
  await p.getByRole("button", { name: "Save & Exit" }).first().click();
  await p.waitForTimeout(600);
  await p.goto(url);
  await visible("Next up");
  await visible("Resume");
  console.log("Kana checkpoint OK");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
