import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({
  configFile: false, build:{outDir:process.argv[2]==="before"?"work-notes/R-c04/unified/dist":"dist"},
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
  for (let i = 0; i < 3; i++)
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
      await p.waitForTimeout(200);
    }
  for(let i=0;i<2;i++) console.log("Exact term lookup",i,await p.evaluate(async()=>{
    const start=performance.now();const result=await window.japaneseLookup('食べる')
    return [result.status,Math.round(performance.now()-start)]
  }))
} finally {
  await browser.close();
  server.httpServer.close();
}
