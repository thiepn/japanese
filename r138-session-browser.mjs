import { createMemoryTarget } from "./t/src/engine/fsrsEngine.ts";
import { createNewMemoryTarget } from "./k/src/engine/fsrsEngine.ts";
const now = new Date("2025-01-01T10:00:00Z");
const targets = [
  await createMemoryTarget("hira:a", "character_to_sound", now),
  {
    ...createNewMemoryTarget({
      entityType: "lexeme",
      entityId: "lex:jmdict:1358280",
      ability: "vocab-reading",
      senseIndex: 0,
      now,
    }),
    senseKind: "curated",
    directSuccessCount: 1,
  },
  {
    ...createNewMemoryTarget({
      entityType: "kanji",
      entityId: "kanji:U+65E5",
      ability: "kanji-meaning",
      now,
    }),
    directSuccessCount: 2,
  },
];
import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 4276, strictPort: true },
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
  const ctx = await browser.newContext({ serviceWorkers: "block", viewport:{width:390,height:844}, reducedMotion:"reduce" }),
    p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log("ERROR", e.stack.slice(0, 350));
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 180));
  });
  const url = "http://127.0.0.1:4276/";

  p.setDefaultTimeout(30000);
  const visible = async (text) => p.getByText(text).first().waitFor();

  await p.goto(url);
  await visible("YOUR NEXT STEP");
  if(process.env.R138_DARK==="1")await p.evaluate(async()=>window.studyOptions.save({theme:"dark"}));
  await p.evaluate(async ([kana, word, kanji]) => {
    const h = window.japaneseHost,
      s = h.B.load(),
      f = await h.T.loadState();
    const date = "2025-01-01",
      now = date + "T00:00:00.000Z";
    const record = {
      sentenceId: "a11-u01-01",
      dueDate: date,
      lastReviewedDate: date,
      firstStudiedDate: date,
      totalReviews: 1,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 1,
      lapses: 0,
      lastGrade: "good",
      gradeHistory: [],
    };
    h.B.save({
      ...s,
      grammarRecords: {
        "gram-a11-u02": { ...record, grammarId: "gram-a11-u02" },
        "gram-a11-u01": { ...record, grammarId: "gram-a11-u01" },
      },
      records: {
        "a11-u01-01": record,
        "a11-u01-03": { ...record, sentenceId: "a11-u01-03" },
        "a11-u01-02": { ...record, sentenceId: "a11-u01-02", suspended: true },
      },
    });
    const k = await h.K.loadFullState();
    await h.K.savePreferences({
      ...k.preferences,
      onboardingCompleted: true,
      hanjaBridgeEnabled: false,
    });
    await h.T.saveTarget(kana);
    await h.K.upsertMemoryTarget(word);
    await h.K.upsertMemoryTarget(kanji);
    await h.flush();
  }, targets);
  const round = p.getByTestId("round");
  const shot=async name=>{await p.waitForTimeout(120);for(const width of [320,390,768]){await p.setViewportSize({width,height:844});await p.waitForTimeout(70);const bounds=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);assert.ok(bounds[1]<=bounds[0]+1,name+" "+JSON.stringify(bounds));}await p.setViewportSize({width:390,height:844});await p.screenshot({path:"/tmp/r138-final-"+(process.env.R138_DARK==="1"?"dark-":"")+name+".png",fullPage:false});};
  const check = async (done) => {
    await p.waitForFunction(
      (n) =>
        document.querySelector("[data-testid=round] progress")?.value === n,
      done,
    );
    assert.equal(await round.getAttribute("data-round"), run);
    console.log(p.url(), await round.innerText());
  };
  assert.equal(
    await p.evaluate(
      async () => (await window.japaneseHost.workload(false)).length,
    ),
    7,
  );
  const goto = async (path) =>
    p.evaluate((u) => window.japaneseNavigate(u), path);
  const button = (name) => p.getByRole("button", { name }).first();
  await goto("/?view=review");
  await visible("Next seven days");
  await p.getByTestId("start-round").click();
  await p.locator("[data-testid=round][data-round]").waitFor();
  const run = await p.getByTestId("round").getAttribute("data-round");
  assert.ok(run);
  await check(0);await p.locator('.r89-foundations-session [data-study-prompt]:visible').waitFor();assert.equal(await p.locator('.r89-foundations-session .lesson-meter:visible').evaluate(e=>e.value),0);assert.equal(await p.getByTestId('mobile-bottom-nav').isVisible(),false);await shot("kana-q");
  await p.locator("main input:visible").first().fill("a");
  await button(/Check Answer/).click();await p.locator('.r89-foundations-session [data-review-rating=good]:visible').waitFor();assert.equal(await p.locator('.r138-answer-pair:visible').count(),1);await shot("kana-feedback");
  await button(/Good/).click();
  await p.waitForURL(/batch=1/);
  await check(1);await p.getByTestId("study-typed-input").waitFor();const prompt=p.locator('.r89-kotoba-session [data-study-prompt]:visible').first();assert.ok(await prompt.evaluate(e=>parseFloat(getComputedStyle(e).fontSize)>=35));assert.equal(await p.locator('.r89-kotoba-session .r74-lesson-toggle:visible').count(),1);await shot("vocab-q");
  const input = p.getByTestId("study-typed-input");
  await input.fill("たべる");
  await p.getByTestId("round").getByRole("button", { name: "Pause" }).click();
  await button(/Resume daily review/).click();
  await input.waitFor();
  await check(1);
  console.log("resumed:", await input.inputValue());
  assert.equal(await input.inputValue(), "たべる");
  await p.getByTestId("study-check-btn").click();await p.locator('.r89-kotoba-session [data-review-rating=good]:visible').waitFor();assert.ok(await p.evaluate(()=>{const r=document.querySelector('.r89-kotoba-session .r138-ratings'),e=document.querySelector('.r89-kotoba-session .r138-context-example');return !!r&&!!e&&Boolean(r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)}));await shot("vocab-feedback");
  await button(/Good/).click();
  await p.waitForURL(/batch=2/);
  await check(2);await button(/day.*sun/i).waitFor();await shot("kanji-q");
  await button(/day.*sun/i).click();await shot("kanji-feedback");

  await button(/Good/).click();
  await p.waitForURL(/batch=3/);
  await check(3);await p.getByTestId("r138-grammar-session").waitFor();assert.equal(await p.getByTestId("bunsho-review-studio").isVisible(),false);await shot("grammar-q");
  p.on("dialog", (d) => d.accept());
  await button(/^Suspend$/i).click();
  await p.waitForFunction(
    () =>
      Object.values(window.japaneseHost.B.load().grammarRecords).filter(
        (r) => r.suspended,
      ).length === 1,
  );
  await button(/Reveal Pattern/).click();await p.locator("[data-testid=r138-grammar-session] [data-review-rating=good]:visible").waitFor();await shot("grammar-feedback");
  await button(/Good/).click();
  await p.waitForURL(/batch=4/);
  await check(4);await p.getByTestId("flashcard-surface").waitFor();await shot("sentence-q");
  const sentence = async () => {
    await button(/Reveal (Translation|Japanese)/).click();await p.locator(".r89-sentence-session [data-review-rating=good]:visible").waitFor();const layout=await p.evaluate(()=>{const section=document.querySelector('.r89-sentence-session .r138-ratings'),details=document.querySelector('.r89-sentence-session .r138-breakdown');return !!section&&!!details&&Boolean(section.compareDocumentPosition(details)&Node.DOCUMENT_POSITION_FOLLOWING)});assert.ok(layout);await shot("sentence-feedback");
    await button(/Good/).click();
  };
  await sentence();
  await check(5);
  const counts = () =>
    p.evaluate(() =>
      Object.values(window.japaneseHost.B.load().records)
        .map((r) => r.totalReviews)
        .sort(),
    );
  assert.deepEqual(await counts(), [1, 1, 2]);
  await button(/^Undo$/i).click();
  await check(4);
  assert.deepEqual(await counts(), [1, 1, 1]);
  await sentence();
  await sentence();
  await p.waitForURL(/summary=/);
  await visible("Session summary");
  await check(6);
  await p.getByRole("button",{name:"Continue today’s plan",exact:true}).waitFor();await shot("summary");
  await p.evaluate(() => window.japaneseHost.flush());
  await p.reload();
  await visible("Session summary");
  await check(6);
  assert.equal(new URL(p.url()).searchParams.get("summary"), run);
  assert.match(await round.innerText(), /6 \/ 7 · 0 remaining · 1 deferred/);
  assert.match(
    await round.innerText(),
    /Kana 1 · Vocabulary 1 · Kanji 1 · Grammar 1 · Sentences 2/,
  );
  const state = await p.evaluate(async () => {
    const h = window.japaneseHost,
      b = h.B.load(),
      k = await h.K.loadFullState(),
      bundle = await h.backup();
    return {
      ids: b.committedReviewEventIds,
      events: bundle.events.map((e) => e.eventId),
      lexical: k.memoryTargets.map((t) => [t.entityId, t.ability, t.card.reps]),
      kana: Object.values((await h.T.loadState()).targets).map(
        (t) => t.card.reps,
      ),
      grammar: Object.values(b.grammarRecords)
        .map((t) => [!!t.suspended, t.totalReviews])
        .sort(),
      sentences: ["01", "02", "03"]
        .map((n) => b.records["a11-u01-" + n])
        .map((t) => [!!t.suspended, t.totalReviews]),
      due: (await h.workload(false)).length,
    };
  });
  console.log(state);
  assert.equal(state.events.length, 7);
  assert.equal(new Set(state.events).size, 7);
  assert.equal(new Set(state.ids).size, 4);
  assert.deepEqual(state.grammar, [
    [false, 2],
    [true, 1],
  ]);
  assert.deepEqual(state.sentences, [
    [false, 2],
    [true, 1],
    [false, 2],
  ]);
  assert.deepEqual(state.kana, [1]);
  assert.deepEqual(
    state.lexical.sort(),
    targets
      .slice(1)
      .map((t) => [t.entityId, t.ability, 1])
      .sort(),
  );
  assert.equal(state.due, 0);
  assert.deepEqual(errors, []);
  console.log(
    "PASS five subjects, pause, draft resume, automatic transitions, suspension, undo, regrade and reload",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
