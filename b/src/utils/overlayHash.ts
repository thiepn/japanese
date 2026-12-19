/**
 * Deterministic, browser-safe 32-bit FNV-1a hex fingerprint for additive localization overlays.
 * Ensures an additive Korean translation overlay is only attached when the immutable source
 * Japanese + English text matches its exact expected fingerprint (Bunshō 2.2 §§37–41).
 */
export function computeOverlaySourceHash(japanese: string, english: string): string {
  const input = `${japanese.trim()}|${english.trim()}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export interface KoreanOverlayEntry {
  ko: string;
  sourceHash?: string;
}
