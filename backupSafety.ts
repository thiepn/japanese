export const limit = 256 * 1024 * 1024;
const invalid = (message: string): never => {
  throw Error(message);
};
const object = (x: any) => x && typeof x === "object" && !Array.isArray(x);
export async function checksum(text: string) {
  const bytes = new TextEncoder().encode(text);
  if (bytes.length > limit) invalid("Backup exceeds 256 MiB");
  return Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
  ).join("-");
}
export async function sealBackup<T extends object>(payload: T) {
  const data = { ...payload, format: "thiepn-2", contentVersion: "C05" };
  const result = { ...data, checksum: await checksum(JSON.stringify(data)) };
  if (new Blob([JSON.stringify(result)]).size > limit)
    invalid("Backup exceeds 256 MiB");
  return result;
}
export async function parseBackup(text: string) {
  if (text.length > limit) invalid("Backup exceeds 256 MiB");
  const hash = await checksum(text);
  const raw = JSON.parse(text, (key, value) => {
    if (["__proto__", "prototype", "constructor"].includes(key))
      invalid("Unsafe backup key");
    return value;
  });
  if (!object(raw)) invalid("Expected backup object");
  if (raw.format === "thiepn-2") {
    const { checksum: expected, ...data } = raw;
    if (
      data.contentVersion !== "C05" ||
      (await checksum(JSON.stringify(data))) !== expected
    )
      invalid("Backup version or integrity check failed");
  } else if (
    String(raw.format).startsWith("thiepn-") &&
    raw.format !== "thiepn-1"
  )
    invalid("Unsupported backup version");
  const unified = ["thiepn-1", "thiepn-2"].includes(raw.format);
  if (unified) {
    if (!Array.isArray(raw.bundles) || raw.bundles.length !== 3)
      invalid("Expected three domain bundles");
    for (const key of [
      "shared-texts/b",
      "shared-texts/k",
      "collection",
      "events",
      "originals",
      "commitKeys",
    ]) {
      if (raw[key] !== undefined && !Array.isArray(raw[key]))
        invalid("Invalid backup section " + key);
    }
    if (raw.profile !== undefined && !object(raw.profile))
      invalid("Invalid profile");
    if (raw.collection?.some((x: any) => !object(x)))
      invalid("Invalid collection");
    const seen = new Set<string>();
    for (const e of raw.events ?? []) {
      if (
        !object(e) ||
        typeof e.eventId !== "string" ||
        !e.eventId.trim() ||
        !["kotoba", "bunsho", "foundations"].includes(e.sourceApp) ||
        !e.entity?.id
      )
        invalid("Invalid evidence event");
      const id = e.sourceApp + "/" + e.eventId;
      if (seen.has(id)) invalid("Duplicate evidence event");
      seen.add(id);
    }
    if (
      raw.commitKeys?.some(
        (k: any) => typeof k !== "string" || !/^commit\/[bkt]\/.+/.test(k),
      )
    )
      invalid("Invalid commit ledger");
    const r = raw["review-round-1"];
    if (
      r &&
      (!r.id ||
        typeof r.date !== "string" ||
        !Array.isArray(r.targets) ||
        r.targets.some(
          (t: any) =>
            typeof t?.id !== "string" ||
            ![0, 1, 2, 3, 4].includes(t.group) ||
            !Number.isSafeInteger(t.count) ||
            t.count < 0,
        ))
    )
      invalid("Invalid review round");
  }
  return { raw, hash, unified };
}
export function recordings(a: any[]) {
  const seen = new Set<string>();
  return a.flatMap((x) => {
    const recordingId = x.attachmentId ?? x.id;
    if (!x.dataBase64 && !x.embedded && !x.includedInPayload) return [];
    if (
      typeof recordingId !== "string" ||
      !recordingId ||
      seen.has(recordingId) ||
      typeof x.dataBase64 !== "string" ||
      !/^audio\//i.test(x.mimeType)
    )
      invalid("Invalid recording metadata");
    seen.add(recordingId);
    const bytes = Uint8Array.from(atob(x.dataBase64), (c) => c.charCodeAt(0));
    const size = x.byteLength ?? x.sizeBytes;
    if (size != null && size !== bytes.length)
      invalid("Recording length mismatch");
    return [
      { ...x, recordingId, blob: new Blob([bytes], { type: x.mimeType }) },
    ];
  });
}
