import {
  HIRAGANA_WORDS,
  KATAKANA_WORDS,
  MIXED_SCRIPT_READINGS,
  PRACTICAL_CHALLENGES,
  PRONUNCIATION_EXAMPLES,
  SHORT_EXPRESSIONS,
} from '../data/corpus';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import {
  ALL_KANA_INVENTORY,
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  CORE_KANA_UNITS,
  ESSENTIAL_EXTENDED_KATAKANA,
  EXPECTED_CANONICAL_SETS,
  EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  SUPPLEMENTARY_KANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import { KANJIVG_META, KANJIVG_STROKES } from '../data/kanjivgStrokes';

export interface ValidationReport {
  valid: boolean;
  errors: string[];
  warnings: string[];
  inventoryCounts: {
    basicHiragana: number;
    basicKatakana: number;
    modifiedHiragana: number;
    modifiedKatakana: number;
    yoonHiragana: number;
    yoonKatakana: number;
    totalCoreUnits: number;
    essentialExtendedKatakana: number;
    totalExtendedKatakana: number;
    supplementaryForms: number;
    kanjiVgCovered: number;
  };
  corpusCounts: {
    hiraganaWords: number;
    uniqueHiraganaWords: number;
    katakanaWords: number;
    uniqueKatakanaWords: number;
    pronunciationExamples: number;
    shortExpressions: number;
    mixedReadings: number;
    practicalChallenges: number;
  };
  missingExpectedIdentities: string[];
  duplicateIds: string[];
}

function compareExactSet(label: string, actualChars: string[], expectedChars: readonly string[]): string[] {
  const errs: string[] = [];
  const actualSet = new Set(actualChars);
  const expectedSet = new Set(expectedChars);

  if (actualChars.length !== actualSet.size) {
    errs.push(`${label}: contains duplicate entries (${actualChars.length} total vs ${actualSet.size} unique)`);
  }
  for (const exp of expectedSet) {
    if (!actualSet.has(exp)) errs.push(`${label}: missing expected character "${exp}"`);
  }
  for (const act of actualSet) {
    if (!expectedSet.has(act)) errs.push(`${label}: unexpected extra character "${act}"`);
  }
  return errs;
}

/**
 * Automated structural validation pipeline (Section 60).
 * Verifies exact canonical sets (not merely counts), relationships, curriculum references,
 * corpus uniqueness, and stroke-order asset linkage.
 */
export function runContentValidation(localeParity?: {
  enKeys: string[];
  koKeys: string[];
  deKeys?: string[];
}): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const missingExpectedIdentities: string[] = [];

  // 1. Exact canonical inventory checks
  const checks: [string, string[], readonly string[]][] = [
    ['basic_hiragana', BASIC_HIRAGANA.map((k) => k.char), EXPECTED_CANONICAL_SETS.basic_hiragana],
    ['basic_katakana', BASIC_KATAKANA.map((k) => k.char), EXPECTED_CANONICAL_SETS.basic_katakana],
    ['modified_hiragana', MODIFIED_HIRAGANA.map((k) => k.char), EXPECTED_CANONICAL_SETS.modified_hiragana],
    ['modified_katakana', MODIFIED_KATAKANA.map((k) => k.char), EXPECTED_CANONICAL_SETS.modified_katakana],
    ['yoon_hiragana', YOON_HIRAGANA.map((k) => k.char), EXPECTED_CANONICAL_SETS.yoon_hiragana],
    ['yoon_katakana', YOON_KATAKANA.map((k) => k.char), EXPECTED_CANONICAL_SETS.yoon_katakana],
    [
      'extended_katakana_essential',
      ESSENTIAL_EXTENDED_KATAKANA.map((k) => k.char),
      EXPECTED_CANONICAL_SETS.extended_katakana_essential,
    ],
  ];

  for (const [label, actual, expected] of checks) {
    const res = compareExactSet(label, actual, expected);
    for (const e of res) {
      errors.push(e);
      if (e.includes('missing expected')) missingExpectedIdentities.push(e);
    }
  }

  // 2. Duplicate ID & NFC check
  const idSeen = new Set<string>();
  const duplicateIds: string[] = [];
  for (const k of ALL_KANA_INVENTORY) {
    if (idSeen.has(k.id)) {
      duplicateIds.push(k.id);
      errors.push(`Duplicate canonical ID: ${k.id}`);
    }
    idSeen.add(k.id);
    if (k.char !== k.char.normalize('NFC')) {
      errors.push(`Non-NFC character in inventory: ${k.id}`);
    }
    if (k.counterpartId && !KANA_BY_ID[k.counterpartId]) {
      errors.push(`Broken counterpartId "${k.counterpartId}" on ${k.id}`);
    }
    if (k.baseId && !KANA_BY_ID[k.baseId]) {
      errors.push(`Broken baseId "${k.baseId}" on ${k.id}`);
    }
    for (const cid of k.confusedWith) {
      if (!KANA_BY_ID[cid]) {
        errors.push(`Broken confusedWith "${cid}" on ${k.id}`);
      }
    }
  }

  // 3. Verify all 142 individual basic+modified kana have genuine KanjiVG stroke data
  for (const k of [...BASIC_HIRAGANA, ...BASIC_KATAKANA, ...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA]) {
    const strokeEntry = KANJIVG_STROKES[k.char];
    if (!strokeEntry || strokeEntry.strokes.length === 0) {
      errors.push(`Missing KanjiVG stroke data for ${k.id} (${k.char})`);
    }
  }

  // 4. Curriculum reference & reachability checks (for all 3 paths)
  const lessonIds = new Set<string>();
  for (const l of CURRICULUM_LESSONS) {
    if (lessonIds.has(l.id)) errors.push(`Duplicate lesson ID: ${l.id}`);
    lessonIds.add(l.id);
    for (const uid of [...l.introducedUnitIds, ...l.reinforcementUnitIds]) {
      if (!KANA_BY_ID[uid]) {
        errors.push(`Lesson ${l.id} references unknown kana ID "${uid}"`);
      }
      if (KANA_BY_ID[uid]?.category === 'supplementary_historical') {
        errors.push(`Lesson ${l.id} accidentally requires historical kana "${uid}"`);
      }
    }
  }

  for (const pathId of ['hiragana-first', 'katakana-first', 'parallel'] as const) {
    const covered = new Set<string>();
    for (const l of CURRICULUM_LESSONS.filter((x) => x.pathIds.includes(pathId))) {
      for (const uid of l.introducedUnitIds) covered.add(uid);
    }
    for (const core of CORE_KANA_UNITS) {
      if (!covered.has(core.id)) {
        errors.push(`Path "${pathId}" does not cover required core unit ${core.id} (${core.char})`);
      }
    }
  }

  // 5. Corpus uniqueness & completeness checks
  const uniqueHira = new Set(HIRAGANA_WORDS.map((w) => `${w.kana}|${w.conventional ?? ''}`)).size;
  const uniqueKata = new Set(KATAKANA_WORDS.map((w) => w.kana)).size;
  const uniquePron = new Set(PRONUNCIATION_EXAMPLES.map((w) => w.kana)).size;
  const uniqueExpr = new Set(SHORT_EXPRESSIONS.map((w) => w.kana)).size;
  const uniqueMixed = new Set(MIXED_SCRIPT_READINGS.map((w) => w.kana)).size;
  const uniquePractical = new Set(PRACTICAL_CHALLENGES.map((w) => w.kana)).size;

  if (uniqueHira < 200) warnings.push(`Unique hiragana words (${uniqueHira}) below target 200`);
  if (uniqueKata < 200) warnings.push(`Unique katakana words (${uniqueKata}) below target 200`);
  if (uniquePron < 100) warnings.push(`Unique pronunciation examples (${uniquePron}) below target 100`);
  if (uniqueExpr < 100) warnings.push(`Unique expressions (${uniqueExpr}) below target 100`);
  if (uniqueMixed < 60) warnings.push(`Unique mixed-script readings (${uniqueMixed}) below target 60`);
  if (uniquePractical < 30) warnings.push(`Unique practical challenges (${uniquePractical}) below target 30`);

  // 6. Localization key parity check (if provided)
  if (localeParity) {
    const enSet = new Set(localeParity.enKeys);
    const koSet = new Set(localeParity.koKeys);
    for (const k of enSet) {
      if (!koSet.has(k)) errors.push(`Missing Korean localization key: "${k}"`);
    }
    for (const k of koSet) {
      if (!enSet.has(k)) errors.push(`Missing English localization key: "${k}"`);
    }
    if (localeParity.deKeys) {
      const deSet = new Set(localeParity.deKeys);
      for (const k of enSet) {
        if (!deSet.has(k)) errors.push(`Missing German localization key: "${k}"`);
      }
      for (const k of deSet) {
        if (!enSet.has(k)) errors.push(`Extra German localization key not in English: "${k}"`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    inventoryCounts: {
      basicHiragana: BASIC_HIRAGANA.length,
      basicKatakana: BASIC_KATAKANA.length,
      modifiedHiragana: MODIFIED_HIRAGANA.length,
      modifiedKatakana: MODIFIED_KATAKANA.length,
      yoonHiragana: YOON_HIRAGANA.length,
      yoonKatakana: YOON_KATAKANA.length,
      totalCoreUnits: CORE_KANA_UNITS.length,
      essentialExtendedKatakana: ESSENTIAL_EXTENDED_KATAKANA.length,
      totalExtendedKatakana: EXTENDED_KATAKANA.length,
      supplementaryForms: SUPPLEMENTARY_KANA.length,
      kanjiVgCovered: KANJIVG_META.coveredCount,
    },
    corpusCounts: {
      hiraganaWords: HIRAGANA_WORDS.length,
      uniqueHiraganaWords: uniqueHira,
      katakanaWords: KATAKANA_WORDS.length,
      uniqueKatakanaWords: uniqueKata,
      pronunciationExamples: uniquePron,
      shortExpressions: uniqueExpr,
      mixedReadings: uniqueMixed,
      practicalChallenges: uniquePractical,
    },
    missingExpectedIdentities,
    duplicateIds,
  };
}
