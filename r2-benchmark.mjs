import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import os from "node:os";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4272, strictPort: true },
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
const url = "http://127.0.0.1:4272/";
const results = [];
try {
  console.log(
    browser.version(),
    os.platform(),
    os.release(),
    os.cpus()[0].model,
  );
  const ctx = await browser.newContext();
  const install = await ctx.newPage();
  await install.goto(url);
  await install.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await ctx.setOffline(true);
  for (let run = 0; run < 5; run++) {
    const p = await ctx.newPage();
    await p.goto(url);
    await p.getByTestId("top-nav-header").waitFor();
    await p.evaluate(() => {
      if (!navigator.serviceWorker.controller) throw Error("No active worker");
    });
    const steps = [
      ["course", 'html[data-workspace="t"] #main-content h1'],
      ["vocabulary", '[data-testid^="cefr-level"]'],
      ["kanji", '[data-testid^="kanji-tab"]'],
      ["grammar", '[data-testid="learn-view"]'],
      ["sentences", '[data-testid="learn-sentences-explorer"]'],
      ["library", ".jp-grid"],
    ];
    for (let pass = 0; pass < 3; pass++)
      for (const [area, selector] of steps) {
        const r = await p.evaluate(
          async ([area, selector]) => {
            const frame = () => new Promise((r) => requestAnimationFrame(r));
            const trigger =
              area === "library"
                ? [
                    ...document.querySelectorAll(
                      '[data-testid="desktop-primary-nav"] button',
                    ),
                  ].find((x) => x.textContent.includes("Library"))
                : document.querySelector(
                    '.activities a[href*="section=' + area + '"]',
                  );
            const start = performance.now();
            trigger.click();
            let control, visible;
            do {
              await frame();
              const root = [...document.querySelectorAll(selector)].find(
                (e) => e.getClientRects().length,
              );
              if (root) {
                visible ??= performance.now() - start;
                const panel = root.closest("main") || root;
                control = [
                  ...panel.querySelectorAll(
                    "button:not([disabled]),input:not([disabled]),a[href]",
                  ),
                ].find((el) => el.getClientRects().length);
              }
              if (performance.now() - start > 5000)
                throw Error("Not ready " + area);
              if(control){
                await frame()
                if(!control.isConnected||!control.getClientRects().length){control=null;continue}
                control.focus({preventScroll:true})
                if(document.activeElement!==control)control=null
              }
            } while (!control);
            return [start, visible];
          },
          [area, selector],
        );
        const focused=await p.evaluateHandle(()=>document.activeElement)
        await p.keyboard.press("Tab");
        if(!await focused.evaluate(el=>document.activeElement!==el))throw Error("Tab did not advance on "+area)
        await focused.dispose()
        const ready = await p.evaluate(() => performance.now());
        results.push({
          area,
          condition: pass ? "warm" : "first",
          run,
          paint: Math.round(r[1]),
          keyboard: Math.round(ready - r[0]),
        });
        await p.waitForTimeout(100);
      }
    await p.close();
  }
  for (let i = 0; i < 5; i++) {
    const p = await ctx.newPage();
    await p.goto(url);
    await p.getByTestId("top-nav-header").waitFor();
    for (const condition of ["first", "warm"]) {
      await p.keyboard.press("Control+k");
      const start = await p.evaluate(() => performance.now());
      await p.locator(".finder input").fill("食べる");
      const entry = p
        .locator(".match-line")
        .filter({ hasText: "食べる" })
        .first()
        .locator(".inspect");
      await entry.evaluate((el) => el.focus());
      const paint = await p.evaluate(() => performance.now());
      await p.keyboard.press("Enter");
      await p.getByTestId("reference").locator("h2").waitFor();
      const ready = await p.evaluate(() => performance.now());
      results.push({
        area: "search",
        condition,
        run: i,
        paint: Math.round(paint - start),
        keyboard: Math.round(ready - start),
      });
      await p.locator(".finder input").fill("");
      await p.keyboard.press("Escape");
    }
    await p.close();
  }
  for (const area of [
    "navigation",
    "course",
    "vocabulary",
    "grammar",
    "kanji",
    "sentences",
    "library",
    "search",
  ])
    for (const condition of ["first", "warm"]) {
      const rows = results.filter(
        (r) =>
          r.condition === condition &&
          (area === "navigation" ? r.area !== "search" : r.area === area),
      );
      const stats = (k) => {
        const a = rows.map((r) => r[k]).sort((a, b) => a - b);
        return [0.5, 0.95].map((q) => a[Math.ceil(a.length * q) - 1]);
      };
      console.log(
        area,
        condition,
        rows.length,
        "visible",
        stats("paint"),
        "keyboard",
        stats("keyboard"),
      );
    }
} finally {
  fs.writeFileSync(
    "verification/R2/measurements.json",
    JSON.stringify(results, null, 2),
  );
  await browser.close();
  server.httpServer.close();
}
