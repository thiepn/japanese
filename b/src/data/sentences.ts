import { ALL_LEVELS, LevelId, SentenceItem } from '../types/curriculum';
import { parseAnnotatedJapanese, validateFuriganaSegments } from '../utils/furigana';
import { SENTENCES_A11_PART1 } from './sentencesA11Part1';
import { SENTENCES_A11_PART2 } from './sentencesA11Part2';
import { SENTENCES_A12_PART1 } from './sentencesA12Part1';
import { SENTENCES_A12_PART2 } from './sentencesA12Part2';
import { SENTENCES_A2 } from './sentencesA2';
import { SENTENCES_A21_EXTRA } from './sentencesA21Extra';
import { SENTENCES_A21_B23_PART1 } from './sentencesA21B23Part1';
import { SENTENCES_A21_B23_PART2 } from './sentencesA21B23Part2';
import { SENTENCES_A22_EXTRA } from './sentencesA22Extra';
import { SENTENCES_A22_B23_PART1 } from './sentencesA22B23Part1';
import { SENTENCES_A22_B23_PART2 } from './sentencesA22B23Part2';
import { SENTENCES_B1 } from './sentencesB1';
import { SENTENCES_B11_EXTRA } from './sentencesB11Extra';
import { SENTENCES_B11_B23_PART1 } from './sentencesB11B23Part1';
import { SENTENCES_B11_B23_PART2 } from './sentencesB11B23Part2';
import { SENTENCES_B11_B23_PART3 } from './sentencesB11B23Part3';
import { SENTENCES_B12_EXTRA } from './sentencesB12Extra';
import { SENTENCES_B12_B23_PART1 } from './sentencesB12B23Part1';
import { SENTENCES_B12_B23_PART2 } from './sentencesB12B23Part2';
import { SENTENCES_B12_B23_PART3 } from './sentencesB12B23Part3';
import { SENTENCES_B2 } from './sentencesB2';
import { SENTENCES_B21_EXTRA } from './sentencesB21Extra';
import { SENTENCES_B21_B23_PART1 } from './sentencesB21B23Part1';
import { SENTENCES_B21_B23_PART2 } from './sentencesB21B23Part2';
import { SENTENCES_B21_B23_PART3 } from './sentencesB21B23Part3';
import { SENTENCES_B21_B23_PART4 } from './sentencesB21B23Part4';
import { SENTENCES_B22_EXTRA } from './sentencesB22Extra';
import { SENTENCES_B22_B23_PART1 } from './sentencesB22B23Part1';
import { SENTENCES_B22_B23_PART2 } from './sentencesB22B23Part2';
import { SENTENCES_B22_B23_PART3 } from './sentencesB22B23Part3';
import { SENTENCES_B22_B23_PART4 } from './sentencesB22B23Part4';
import { SENTENCES_C1 } from './sentencesC1';
import { SENTENCES_C11_EXTRA } from './sentencesC11Extra';
import { SENTENCES_C11_B23_PART1 } from './sentencesC11B23Part1';
import { SENTENCES_C11_B23_PART2 } from './sentencesC11B23Part2';
import { SENTENCES_C11_B23_PART3 } from './sentencesC11B23Part3';
import { SENTENCES_C11_B23_PART4 } from './sentencesC11B23Part4';
import { SENTENCES_C12_EXTRA } from './sentencesC12Extra';
import { SENTENCES_C12_B23_PART1 } from './sentencesC12B23Part1';
import { SENTENCES_C12_B23_PART2 } from './sentencesC12B23Part2';
import { SENTENCES_C12_B23_PART3 } from './sentencesC12B23Part3';
import { SENTENCES_C12_B23_PART4 } from './sentencesC12B23Part4';
import { CURRICULUM_UNITS, RawSentenceSeed } from './units';
import { UiLanguage } from '../types/curriculum';

// Preserved Bunshō 1.x A1 corpus remains at indices 0..619 verbatim.
const RAW_SEEDS: RawSentenceSeed[] = [
  ...SENTENCES_A11_PART1,
  ...SENTENCES_A11_PART2,
  ...SENTENCES_A12_PART1,
  ...SENTENCES_A12_PART2,
  ...SENTENCES_A2,
  ...SENTENCES_A21_EXTRA,
  ...SENTENCES_A22_EXTRA,
  ...SENTENCES_B1,
  ...SENTENCES_B11_EXTRA,
  ...SENTENCES_B12_EXTRA,
  ...SENTENCES_B2,
  ...SENTENCES_B21_EXTRA,
  ...SENTENCES_B22_EXTRA,
  ...SENTENCES_C1,
  ...SENTENCES_C11_EXTRA,
  ...SENTENCES_C12_EXTRA,
  // Bunshō 2.3 Full Sentence Corpus Completion batches (appended after preserved 2,232 records)
  ...SENTENCES_A21_B23_PART1,
  ...SENTENCES_A21_B23_PART2,
  ...SENTENCES_A22_B23_PART1,
  ...SENTENCES_A22_B23_PART2,
  ...SENTENCES_B11_B23_PART1,
  ...SENTENCES_B11_B23_PART2,
  ...SENTENCES_B11_B23_PART3,
  ...SENTENCES_B12_B23_PART1,
  ...SENTENCES_B12_B23_PART2,
  ...SENTENCES_B12_B23_PART3,
  ...SENTENCES_B21_B23_PART1,
  ...SENTENCES_B21_B23_PART2,
  ...SENTENCES_B21_B23_PART3,
  ...SENTENCES_B21_B23_PART4,
  ...SENTENCES_B22_B23_PART1,
  ...SENTENCES_B22_B23_PART2,
  ...SENTENCES_B22_B23_PART3,
  ...SENTENCES_B22_B23_PART4,
  ...SENTENCES_C11_B23_PART1,
  ...SENTENCES_C11_B23_PART2,
  ...SENTENCES_C11_B23_PART3,
  ...SENTENCES_C11_B23_PART4,
  ...SENTENCES_C12_B23_PART1,
  ...SENTENCES_C12_B23_PART2,
  ...SENTENCES_C12_B23_PART3,
  ...SENTENCES_C12_B23_PART4,
];

export const ALL_SENTENCES: SentenceItem[] = RAW_SEEDS.map((seed, index) => {
  const { japanese, readingKana, segments } = parseAnnotatedJapanese(seed.annotatedJapanese);
  const isOriginalA1 = seed.level === 'A1.1' || seed.level === 'A1.2';
  const resolvedKorean = seed.korean && seed.korean.trim() ? seed.korean : undefined;
  return {
    id: seed.id,
    level: seed.level,
    unitId: seed.unitId,
    order: index + 1,
    annotatedJapanese: seed.annotatedJapanese,
    japanese,
    readingKana,
    segments,
    english: seed.english,
    korean: resolvedKorean,
    german: undefined,
    difficulty: seed.difficulty,
    grammarTags: seed.grammarTags,
    grammarTargetIds: seed.grammarTargetIds,
    vocabTags: seed.vocabTags,
    topic: seed.topic,
    situation: seed.situation,
    isAnchor: seed.isAnchor ?? isOriginalA1,
    register: seed.register ?? (isOriginalA1 ? 'polite' : 'neutral'),
    koreanNote: seed.koreanNote,
    editorialStatus: seed.editorialStatus ?? (isOriginalA1 ? 'preserved_original' : 'structurally_validated'),
    provenance: seed.provenance ?? (isOriginalA1 ? 'bunsho_1x_preserved' : 'bunsho_20_authored'),
  };
});

const loadedSentenceLocales = new Set<UiLanguage>(['en']);

export function applySentenceLocaleOverlay(
  lang: 'ko' | 'de',
  overlay: Record<string, string>
): number {
  let applied = 0;
  for (const item of ALL_SENTENCES) {
    const translated = overlay[item.id];
    if (translated && translated.trim()) {
      if (lang === 'ko') {
        if (!item.korean || !item.korean.trim()) {
          item.korean = translated;
        }
        applied++;
      } else {
        item.german = translated;
        applied++;
      }
    }
  }
  loadedSentenceLocales.add(lang);
  return applied;
}

export function isSentenceLocaleLoaded(lang: UiLanguage): boolean {
  return loadedSentenceLocales.has(lang);
}

export function getSentenceTranslation(
  item: Pick<SentenceItem, 'english' | 'korean' | 'german'>,
  lang: UiLanguage = 'en'
): string {
  if (lang === 'ko') {
    const ko = item.korean?.trim();
    if (ko) return ko;
    return loadedSentenceLocales.has('ko')
      ? '이 문장의 한국어 번역이 아직 준비되지 않았습니다.'
      : '한국어 번역을 불러오는 중입니다…';
  }
  if (lang === 'de') {
    const de = item.german?.trim();
    if (de) return de;
    return loadedSentenceLocales.has('de')
      ? 'Deutsche Übersetzung für diesen Satz ist derzeit nicht verfügbar.'
      : 'Deutsche Übersetzung wird geladen…';
  }
  return item.english;
}

export const SENTENCES_BY_ID: Record<string, SentenceItem> = Object.fromEntries(
  ALL_SENTENCES.map((s) => [s.id, s])
);

export const SENTENCES_BY_UNIT: Record<string, SentenceItem[]> = CURRICULUM_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = ALL_SENTENCES.filter((s) => s.unitId === unit.id);
    return acc;
  },
  {} as Record<string, SentenceItem[]>
);

export const SENTENCES_BY_LEVEL: Record<LevelId, SentenceItem[]> = ALL_LEVELS.reduce(
  (acc, level) => {
    acc[level] = ALL_SENTENCES.filter((s) => s.level === level);
    return acc;
  },
  {} as Record<LevelId, SentenceItem[]>
);

export const ANCHOR_SENTENCES: SentenceItem[] = ALL_SENTENCES.filter((s) => s.isAnchor);

export const ALL_TOPICS: string[] = Array.from(
  new Set(ALL_SENTENCES.map((s) => s.topic))
);

export interface NearDuplicatePair {
  idA: string;
  idB: string;
  unitId: string;
  similarity: number;
}

function charBigrams(text: string): Set<string> {
  const clean = text.replace(/[。、！？「」『』・\s]/g, '');
  const set = new Set<string>();
  for (let i = 0; i < clean.length - 1; i++) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

export function findNearDuplicateSentences(threshold = 0.85): NearDuplicatePair[] {
  const pairs: NearDuplicatePair[] = [];
  for (const unit of CURRICULUM_UNITS) {
    const list = SENTENCES_BY_UNIT[unit.id] || [];
    const grams = list.map((s) => charBigrams(s.japanese));
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = grams[i];
        const b = grams[j];
        if (a.size === 0 || b.size === 0) continue;
        let inter = 0;
        for (const g of a) if (b.has(g)) inter++;
        const union = a.size + b.size - inter;
        const sim = union > 0 ? inter / union : 0;
        if (sim >= threshold) {
          pairs.push({ idA: list[i].id, idB: list[j].id, unitId: unit.id, similarity: Number(sim.toFixed(3)) });
        }
      }
    }
  }
  return pairs;
}

export interface CorpusValidationReport {
  valid: boolean;
  totalCount: number;
  a11Count: number;
  a12Count: number;
  levelCounts: Record<LevelId, number>;
  unitCounts: Record<string, number>;
  koreanTranslationCount: number;
  germanTranslationCount: number;
  errors: string[];
}

export function validateSentenceCorpus(): CorpusValidationReport {
  const errors: string[] = [];
  const validLevels = new Set<LevelId>(ALL_LEVELS);
  const unitIds = new Set(CURRICULUM_UNITS.map((u) => u.id));
  const seenIds = new Set<string>();
  const seenJapanese = new Map<string, string>();
  const unitCounts: Record<string, number> = {};
  const levelCounts = Object.fromEntries(ALL_LEVELS.map((l) => [l, 0])) as Record<LevelId, number>;
  let koreanTranslationCount = 0;
  let germanTranslationCount = 0;

  for (const u of CURRICULUM_UNITS) {
    unitCounts[u.id] = 0;
  }

  for (const item of ALL_SENTENCES) {
    if (validLevels.has(item.level)) {
      levelCounts[item.level]++;
    } else {
      errors.push(`Invalid level for ${item.id}: ${item.level}`);
    }

    if (item.korean && item.korean.trim()) {
      koreanTranslationCount++;
    }
    if (item.german && item.german.trim()) {
      germanTranslationCount++;
    }

    if (seenIds.has(item.id)) {
      errors.push(`Duplicate sentence ID: ${item.id}`);
    }
    seenIds.add(item.id);

    if (!unitIds.has(item.unitId)) {
      errors.push(`Invalid unitId "${item.unitId}" on sentence ${item.id}`);
    } else {
      unitCounts[item.unitId] = (unitCounts[item.unitId] || 0) + 1;
    }

    if (!item.japanese || !item.japanese.trim()) {
      errors.push(`Empty Japanese text on ${item.id}`);
    }

    if (/[{}]/.test(item.japanese)) {
      errors.push(`Unparsed furigana brace in Japanese text on ${item.id}: ${item.japanese}`);
    }

    if (!item.english || !item.english.trim()) {
      errors.push(`Empty English translation on ${item.id}`);
    }

    const prevId = seenJapanese.get(item.japanese);
    if (prevId) {
      errors.push(`Duplicate Japanese sentence "${item.japanese}" in ${item.id} and ${prevId}`);
    } else {
      seenJapanese.set(item.japanese, item.id);
    }

    const furiganaCheck = validateFuriganaSegments(item.segments);
    if (!furiganaCheck.valid) {
      for (const err of furiganaCheck.errors) {
        errors.push(`[${item.id}] ${err}`);
      }
    }

    if (!item.grammarTags || item.grammarTags.length === 0) {
      errors.push(`Missing grammarTags on ${item.id}`);
    }
    if (!item.vocabTags || item.vocabTags.length === 0) {
      errors.push(`Missing vocabTags on ${item.id}`);
    }
  }

  if (ALL_SENTENCES.length < 2200) {
    errors.push(`Total sentences (${ALL_SENTENCES.length}) is below Bunshō 2.1 minimum 2200`);
  }
  if (levelCounts['A1.1'] !== 310) {
    errors.push(`A1.1 sentences (${levelCounts['A1.1']}) must remain exactly 310`);
  }
  if (levelCounts['A1.2'] !== 310) {
    errors.push(`A1.2 sentences (${levelCounts['A1.2']}) must remain exactly 310`);
  }

  for (const unit of CURRICULUM_UNITS) {
    if ((unitCounts[unit.id] || 0) < 15) {
      errors.push(`Unit ${unit.id} has only ${unitCounts[unit.id] || 0} authored sentences (minimum 15)`);
    }
  }

  return {
    valid: errors.length === 0,
    totalCount: ALL_SENTENCES.length,
    a11Count: levelCounts['A1.1'],
    a12Count: levelCounts['A1.2'],
    levelCounts,
    unitCounts,
    koreanTranslationCount,
    germanTranslationCount,
    errors,
  };
}

