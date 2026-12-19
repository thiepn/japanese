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
  await p.getByTestId("top-nav-header").waitFor();
  for (const word of ['食べる','食べる','図書館']) {
    await p.keyboard.press('Control+k')
    const start=Date.now()
    await p.locator('.finder input').fill(word)
    await p.locator('.matches strong').filter({hasText:word}).first().waitFor({timeout:8000})
    console.log(word,'ms to visible search match',Date.now()-start)
    await p.locator('.finder input').fill('');await p.keyboard.press('Escape')
  }
} finally {await browser.close();server.httpServer.close()}
