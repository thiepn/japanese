import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4268, strictPort: true },
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  const p = await browser.newPage({
    serviceWorkers: "block",
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(60000);
  await p.goto("http://127.0.0.1:4268/?view=library");
  await p.getByText("Personal reader", { exact: true }).first().waitFor();

  await p.getByText("Personal reader", { exact: true }).first().click();
  const pick = p.getByTestId("import-text-subtitle-input");
  const upload = (name, text) =>
    pick.setInputFiles({
      name,
      mimeType: "text/plain",
      buffer: Buffer.from(text),
    });
  const save = p.getByRole("button", { name: "Save Locally" });
  const doc = p.getByTestId("personal-reader-textarea");
  const text = "a".repeat(60002) + "終わり";
  await upload("complete.txt", text);
  await p.getByText(/Save keeps/).waitFor();
  assert.equal(await doc.inputValue(), text);
  await save.click();
  await p.waitForFunction(
    async () =>
      (await window.japaneseHost.K.loadFullState()).savedTexts.length === 1,
  );
  await upload("bad.srt", "not subtitles");
  await p.getByText(/Cannot read file/).waitFor();
  assert.equal(await doc.inputValue(), text);
  await upload(
    "story.srt",
    "1\n00:00:01,000 --> 00:00:03,000\n学校です。\n\n2\n00:00:04,000 --> 00:00:06,000\n食べます。\n",
  );
  await p
    .getByRole("button", { name: /食べます。/ })
    .first()
    .click();
  await p.waitForFunction(
    () =>
      document
        .querySelector("[data-testid=tokenized-reader-output]")
        ?.textContent.includes("食べます") &&
      !document
        .querySelector("[data-testid=tokenized-reader-output]")
        .textContent.includes("学校"),
  );
  await save.click();
  await p.waitForFunction(
    async () =>
      (await window.japaneseHost.K.loadFullState()).savedTexts.length === 2,
  );
  await p.evaluate(() => window.japaneseHost.flush());
  await p.reload();
  await p.waitForFunction(() => !!window.japaneseHost);
  const result = await p.evaluate(async () => {
    const k = await window.japaneseHost.K.loadFullState();
    return [
      k.savedTexts.find((x) => x.title === "complete").text.endsWith("終わり"),
      k.savedTexts
        .find((x) => x.title === "story")
        .subtitleCues.map((c) => c.startSec),
      k.memoryTargets.length,
    ];
  });
  console.log(result);
  assert.deepEqual(result, [true, [1, 4], 0]);
} finally {
  await browser.close();
  server.httpServer.close();
}
