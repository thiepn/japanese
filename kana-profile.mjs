import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4266, strictPort: true },
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  const p = await browser.newPage({ serviceWorkers: "block" });
  p.on("pageerror", console.error);
  await p.goto("http://127.0.0.1:4266/");
  await p.waitForFunction(() => window.japaneseHost);
  await p.evaluate(async () => {
    let k = window.japaneseHost.K;
    await k.savePreferences({
      ...(await k.loadFullState()).preferences,
      onboardingCompleted: true,
    });
  });
  const c = await p.context().newCDPSession(p);
  await c.send("Profiler.enable");
  await c.send("Profiler.start");
  for (let i = 0; i < 1; i++)
    for (let [path, sel] of [
      ["foundations&section=course#academy", "main h1"],
      ["kotoba&section=vocabulary", "[data-testid^=cefr-level]"],
      ["bunshou&section=grammar", "[data-testid=learn-view]"],
      ["kotoba&section=kanji", "[data-testid^=kanji-tab]"],
      ["library", ".jp-grid"],
    ]) {
      const result = await p.evaluate(
        async ([path, sel]) => {
          let t = performance.now();
          window.japaneseNavigate(
            path === "library" ? "/?view=library" : "/?module=" + path,
          );
          const frame = () => new Promise((r) => requestAnimationFrame(r));
          do {
            await frame();
          } while (
            ![...document.querySelectorAll(sel)].some(
              (x) => x.getClientRects().length,
            ) &&
            performance.now() - t < 9000
          );
          await frame();
          return Math.round(performance.now() - t);
        },
        [path, sel],
      );
      console.log(i, path, result);
      if (result >= 9000) {
        console.log((await p.locator("body").innerText()).slice(0, 350));
        throw Error(path);
      }
      if (path.includes("foundations")) {
        const { profile } = await c.send("Profiler.stop");
        console.log(
          profile.nodes
            .sort((a, b) => b.hitCount - a.hitCount)
            .slice(0, 14)
            .map(({ hitCount, callFrame: f }) => [
              hitCount,
              f.functionName,
              f.url.split("/").pop(),
              f.lineNumber,
              f.columnNumber,
            ]),
        );
        console.log(await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>r.name.includes('Workspace')||r.name.includes('locator')||r.name.includes('.json')).map(r=>[r.name.split('/').pop(),Math.round(r.duration)])))
        break;
      }
    }
} finally {
  await browser.close();
  server.httpServer.close();
}
