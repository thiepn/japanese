import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBackup, sealBackup, recordings } from "./backupSafety.ts";
const legacy = {
  format: "thiepn-1",
  bundles: [{}, {}, {}],
  commitKeys: ["commit/b/id"],
  "review-round-1": {
    id: "round",
    date: "2026-01-01",
    targets: [{ id: "id", group: 3, count: 0 }],
  },
};
test("legacy snapshot and sealed C05 snapshot retain round and commit identity", async () => {
  for (const data of [legacy, await sealBackup(legacy)]) {
    assert.deepEqual((await parseBackup(JSON.stringify(data))).raw, data);
  }
});
test("reject altered round before restoration", async () => {
  await assert.rejects(
    parseBackup(
      JSON.stringify(await sealBackup(legacy)).replace(
        '"count":0',
        '"count":1',
      ),
    ),
    /integrity/,
  );
});
test("reject unsafe keys, unknown versions and malformed ledgers", async () => {
  await assert.rejects(parseBackup('{"a":{"__proto__":{}}}'), /Unsafe/);
  await assert.rejects(parseBackup('{"format":"thiepn-3"}'), /version/);
  await assert.rejects(
    parseBackup(JSON.stringify({ ...legacy, commitKeys: ["events"] })),
    /ledger/,
  );
  await assert.rejects(
    parseBackup(JSON.stringify({ ...legacy, events: [{}] })),
    /evidence/,
  );
});
test("restore validated attachment bytes without synthesizing absent audio", async () => {
  const audio = {
    id: "voice",
    mimeType: "audio/webm",
    sizeBytes: 4,
    dataBase64: "YWJjZA==",
  };
  assert.equal(await recordings([audio])[0].blob.text(), "abcd");
  assert.deepEqual(recordings([{ embedded: false }]), []);
  assert.throws(() => recordings([{ ...audio, sizeBytes: 5 }]), /length/);
  assert.throws(() => recordings([audio, audio]), /metadata/);
  assert.throws(
    () => recordings([{ ...audio, mimeType: "text/html" }]),
    /metadata/,
  );
});
