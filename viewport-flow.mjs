import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4266, strictPort: true },
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  const p = await browser.newPage({
    serviceWorkers: "block",
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(8000);
  await p.goto("http://127.0.0.1:4266/?view=library");
  await p.getByText("Personal reader", { exact: true }).first().waitFor();
  const widths = [320, 360, 390, 412, 768, 820, 1024, 1280, 1440, 1920];
  const problems = [];
  async function check(view) {
    for (const width of widths) {
      await p.setViewportSize({ width, height: width > 820 ? 720 : 812 });
      await p.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow > 1) problems.push([view, width, overflow]);
      if(view==='personal')assert.ok(await p.getByTestId('immersion-tab-personal').evaluate(e=>e.getBoundingClientRect().right<=innerWidth))
    if ([320, 1280].includes(width))
        await p.screenshot({
          path: "verification/C05/" + view + width + ".png",
        });
    }
    console.log(view, problems);
  }
  await check("library");
  await p.getByText("Personal reader", { exact: true }).first().click();
  await p.getByTestId("personal-reader-textarea").waitFor();
  await check("personal");
  for (const query of [
    "食べました",
    "肉",
    "眼鏡",
    "嫌い",
    "はし",
    "학교",
    "food",
    "Bahnhof",
  ]) {
    await p.keyboard.press("Control+k");
    const field = p.locator(".finder input");
    await field.fill(query);
    await p.waitForTimeout(700);
    const rows = await p.locator(".match-line").allInnerTexts();
    console.log(query, rows.length, rows[0]?.slice(0, 90));
    if (query === "肉") assert.match(rows[0], /にく/);
    if (query === "Bahnhof") assert.match(rows.join(" "), /Bahnhof/i);
    if (["食べました", "肉", "眼鏡", "嫌い"].includes(query))
      assert.match(
        rows.join(" "),
        new RegExp(
          { 食べました: "食べる", 肉: "にく", 眼鏡: "めがね", 嫌い: "きらい" }[
            query
          ],
        ),
      );
    await p.keyboard.press("Escape");
    await p.locator(".finder").waitFor({ state: "hidden" });
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
