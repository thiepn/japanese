/**
 * Deterministic Per-Attempt Option Permutation (Bunshō 3.0 §74)
 *
 * Eliminates visual answer-position bias across Unit checks, Course checks,
 * Proficiency benchmarks, Placement diagnostics, and Reading quizzes without
 * mutating canonical item data or breaking historical attempt grading.
 *
 * Key invariants:
 * - Given an attemptSeed + itemId + optionCount, produces a deterministic
 *   bijection `displayToLogical: number[]` where `displayToLogical[visualIdx] = logicalIdx`.
 * - Survives React rerenders, session resume, and EN <-> KO language switching.
 * - Grading ALWAYS evaluates against the logical option index, never display position.
 */

export interface PermutedOption<T = string> {
  visualIndex: number;
  logicalIndex: number;
  value: T;
  label: T;
}

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Create a fresh, unique attempt seed string for a new assessment or quiz attempt.
 */
export function createAttemptSeed(prefix: string): string {
  const rand = Math.floor(Math.random() * 0xffffffff)
    .toString(36)
    .padStart(6, '0');
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

/**
 * Deterministic Fisher-Yates permutation of `[0, 1, ..., optionCount - 1]`
 * keyed strictly by `(attemptSeed, itemId)`.
 */
export function getOptionPermutation(
  attemptSeed: string,
  itemId: string,
  optionCount: number
): number[] {
  const count = Math.max(0, Math.floor(optionCount));
  const indices = Array.from({ length: count }, (_, i) => i);
  if (count <= 1) return indices;

  const seed = fnv1a32(`${attemptSeed}::${itemId}::v3`);
  const rng = mulberry32(seed);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  return indices;
}

/**
 * Map an array of localized options (EN or KO) into stable permuted display order.
 * Switching UI language passes a different `options` array of identical length,
 * yielding the EXACT SAME `logicalIndex` at every `visualIndex`.
 */
export function permuteOptions<T>(
  options: T[],
  attemptSeed: string,
  itemId: string
): PermutedOption<T>[] {
  const order = getOptionPermutation(attemptSeed, itemId, options.length);
  return order.map((logicalIndex, visualIndex) => ({
    visualIndex,
    logicalIndex,
    value: options[logicalIndex],
    label: options[logicalIndex],
  }));
}

/**
 * Evaluate whether a selected logical option index matches the item's logical correctIndex.
 * Explicitly independent of display order.
 */
export function isLogicalOptionCorrect(
  selectedLogicalIndex: number | undefined,
  correctLogicalIndex: number
): boolean {
  return typeof selectedLogicalIndex === 'number' && selectedLogicalIndex === correctLogicalIndex;
}
