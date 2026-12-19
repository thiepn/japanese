import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4235, strictPort: true },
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
  const url = "http://127.0.0.1:4235/";

  p.setDefaultTimeout(25000);
  const visible = async (text) => p.getByText(text).first().waitFor();
  const link = async (name) =>
    p.getByRole("link", { name, exact: true }).first().click();

  await p.goto(url + "?module=bunshou");
  await p.getByTestId("learn-view").waitFor();
  await p
    .getByRole("button", { name: /^Review/ })
    .first()
    .click();
  await visible("Next seven days");
  await p.getByText("Sentence & grammar review",{exact:true}).first().click();
  await visible("Grammar SRS Due");
  let loads = 0;
  p.on("request", (r) => {
    if (r.isNavigationRequest()) loads++;
  });
  await p.evaluate(() =>
    window.japaneseNavigate(
      "/?module=kotoba&section=dictionary&entity=lex%3Ajmdict%3A1358280",
    ),
  );

  await p.getByRole("dialog", { name: "食べる", exact: true }).waitFor();
  await p.goBack();
  await visible("Grammar SRS Due");
  assert.equal(loads, 0);
  assert.deepEqual(errors, []);
  console.log(
    "Exact lexical ID opened the original word modal. Back restored Bunsho Review without a reload.",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
