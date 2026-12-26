import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4263, strictPort: true },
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
  const page = async (ctx = awaitContext()) => {
    const p = await (await ctx).newPage();
    await p.goto("http://127.0.0.1:4263/");
    await p.waitForFunction(() => !!window.japaneseHost);
    return p;
  };
  function awaitContext() {
    return browser.newContext({ serviceWorkers: "block" });
  }
  const save = (p, id) =>
    p.evaluate(async (id) => {
      const h = window.japaneseHost;
      const f = await h.T.loadState();
      await h.T.saveHubWorkspace({
        ...f.hubWorkspace,
        captureItems: [
          {
            id,
            text: "fixture",
            target: "general",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            done: false,
          },
        ],
      });
      await h.flush();
    }, id);
  const read = async (p) => {
    await p.reload();
    await p.waitForFunction(() => !!window.japaneseHost);
    return p.evaluate(
      async () =>
        (await window.japaneseHost.T.loadState()).hubWorkspace.captureItems[0]
          .id,
    );
  };
  const ingest = (p, text, preview = false) =>
    p.evaluate(
      ([text, preview]) => window.japaneseHost.ingest(text, preview),
      [text, preview],
    );
  const p = await page(),
    stale = await page(p.context());
  await save(p, "original");
  await assert.rejects(save(stale, "stale"), /Another tab|conflict/);
  assert.equal(await read(stale), "original");
  console.log("Stale-tab conflict preserved the original record");
  const data = await p.evaluate(() => window.japaneseHost.backup());
  assert.equal(data.format, "thiepn-2");
  const text = JSON.stringify(data);
  const fresh = await page();
  await assert.rejects(
    ingest(fresh, text.replace('"fixture"', '"forged"')),
    /integrity/,
  );
  assert.match(await ingest(fresh, text, true), /restore/);
  assert.equal(await ingest(fresh, text), "Import complete");
  assert.equal(await ingest(fresh, text), "Already imported");
  assert.equal(await read(fresh), "original");
  console.log(
    "Corruption rejected, preview non-mutating, clean restore and duplicate import passed",
  );
  const populated = await page();
  await save(populated, "current");
  assert.match(await ingest(populated, text, true), /archive incoming/);
  assert.match(await ingest(populated, text), /archived/);
  assert.equal(await read(populated), "current");
  assert.ok(
    (
      await populated.evaluate(() => window.japaneseHost.backup())
    ).originals.includes(text),
  );
  console.log(
    "Populated conflict retained active history and archived incoming backup",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
