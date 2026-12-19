/**
 * Domain content service for THIEPN Japanese Foundations.
 *
 * Exposes kana inventory, curriculum, pronunciation guides, confusion groups,
 * KanjiVG stroke data, pedagogical reading corpus, ownership metadata, and
 * offline pack requirements without React or DOM dependencies.
 */

import {
  ALL_CORPUS_ITEMS,
  CORPUS_BY_ID,
  HIRAGANA_WORDS,
  KATAKANA_THEMES,
  KATAKANA_WORDS,
  MIXED_SCRIPT_READINGS,
  PRACTICAL_CHALLENGES,
  PRONUNCIATION_EXAMPLES,
  SHORT_EXPRESSIONS,
} from '../data/corpus';
import {
  CURATED_CONFUSION_GROUPS,
  CURRICULUM_LESSONS,
  getLessonById,
  getLessonsForPath,
  PRONUNCIATION_LESSONS,
  WRITING_INTRO_SECTIONS,
} from '../data/curriculum';
import { AUDIO_PROVENANCE_MANIFEST, THIRD_PARTY_SOURCES } from '../data/ecosystem';
import {
  ALL_KANA_INVENTORY,
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  CORE_KANA_UNITS,
  CURRICULUM_VERSION,
  ESSENTIAL_EXTENDED_KATAKANA,
  EXTENDED_KATAKANA,
  KANA_BY_CHAR,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import { KANJIVG_META, KANJIVG_STROKES, type KanaStrokeData } from '../data/kanjivgStrokes';
import type {
  AssessmentScopeId,
  ConfusionGroup,
  CurriculumPathId,
  ExampleWord,
  KanaCategory,
  KanaIdentity,
  KanaScript,
  LessonDefinition,
  LocalizedText,
  PronunciationLesson,
} from '../domain/types';
import { ASSESSMENT_SCOPES } from '../engine/assessments';
import {
  FOUNDATIONS_SOURCE_APP,
  makeKanaEntityRef,
  type EducationalOwnershipRecord,
  type EntityRef,
  type LocalizedResolution,
  type OfflineRequirementsManifest,
  type UiLanguage,
} from './contracts';
import {
  getMoraCategory,
  MORA_CATEGORY_DEFINITIONS,
  type MoraCategory,
  type MoraCategoryDefinition,
} from './phonetics';

export const FOUNDATIONS_CONTENT_VERSION = CURRICULUM_VERSION;

/**
 * Explicit educational ownership registry (Contract Section 5).
 * Clarifies which datasets Foundations owns authoritatively versus pedagogical
 * reading examples that reference Kotoba's canonical lexical domain.
 */
export const FOUNDATIONS_OWNERSHIP_REGISTRY: readonly EducationalOwnershipRecord[] = [
  {
    artifactKey: 'kanaInventory',
    ownerApp: 'foundations',
    currentRoleInFoundations: 'authoritative',
    domain: 'foundations',
    entityKind: 'kana',
    notes: 'Authoritative 208 core modern kana units, 28 extended katakana combinations, small/historical/mark references.',
  },
  {
    artifactKey: 'curriculumLessons',
    ownerApp: 'foundations',
    currentRoleInFoundations: 'authoritative',
    domain: 'foundations',
    entityKind: 'kana',
    notes: 'Authoritative Hiragana-First, Katakana-First, and Parallel script acquisition paths.',
  },
  {
    artifactKey: 'pronunciationLessons',
    ownerApp: 'foundations',
    currentRoleInFoundations: 'authoritative',
    domain: 'foundations',
    entityKind: 'reading',
    notes: 'Authoritative mora rhythm, sokuon, long vowel, devoicing, and nasal ん foundational pronunciation guides.',
  },
  {
    artifactKey: 'kanjivgStrokes',
    ownerApp: 'foundations',
    currentRoleInFoundations: 'authoritative',
    domain: 'foundations',
    entityKind: 'kana',
    notes: '161 verified KanjiVG SVG stroke-order paths and stroke-number coordinates for kana & orthographic marks (CC BY-SA 3.0).',
  },
  {
    artifactKey: 'pedagogicalReadingCorpus',
    ownerApp: 'kotoba',
    currentRoleInFoundations: 'pedagogical-projection',
    domain: 'foundations',
    entityKind: 'reading',
    notes:
      'Pedagogical kana-decoding examples and signs owned locally for Foundations script reading. Canonical lexeme/kanji authority belongs to Kotoba; no canonical Kotoba lexemeIds are invented here.',
  },
  {
    artifactKey: 'shortExpressions',
    ownerApp: 'bunsho',
    currentRoleInFoundations: 'pedagogical-projection',
    domain: 'foundations',
    entityKind: 'expression',
    notes:
      'Introductory kana-script greeting/expression cards for script transfer. Canonical grammar and sentence curriculum belong to Bunshō.',
  },
] as const;

export const FOUNDATIONS_OFFLINE_MANIFEST: OfflineRequirementsManifest = {
  sourceApp: FOUNDATIONS_SOURCE_APP,
  contentVersion: FOUNDATIONS_CONTENT_VERSION,
  serviceWorkerIsolatedFromPortableExports: true,
  packs: [
    {
      packId: 'foundations-kana-curriculum',
      ownerApp: 'foundations',
      category: 'curriculum',
      requiredForCoreOffline: true,
      bundledInModule: true,
      license: 'Application curriculum data',
      notes: 'All 208 core kana, 28 extended katakana, curriculum paths, confusion groups, and pronunciation modules bundled as static TS modules.',
    },
    {
      packId: 'foundations-kanjivg-strokes',
      ownerApp: 'foundations',
      category: 'strokes',
      requiredForCoreOffline: true,
      bundledInModule: true,
      estimatedBytes: 65_056,
      license: KANJIVG_META.license,
      notes: `161 verified SVG kana stroke guides (${KANJIVG_META.attribution}).`,
    },
    {
      packId: 'foundations-reading-corpus',
      ownerApp: 'foundations',
      category: 'corpus',
      requiredForCoreOffline: true,
      bundledInModule: true,
      license: 'Application pedagogical reading corpus',
      notes: 'Hiragana/katakana decoding words, pronunciation minimal pairs, short expressions, mixed-script readings, and practical sign challenges.',
    },
    {
      packId: 'foundations-typography',
      ownerApp: 'foundations',
      category: 'fonts',
      requiredForCoreOffline: false,
      bundledInModule: false,
      license: 'SIL Open Font License 1.1',
      notes: 'Optional Google Fonts (Noto Sans JP, Shippori Mincho, Klee One, Plus Jakarta Sans, Noto Sans KR) with deterministic system font offline fallbacks.',
    },
    {
      packId: 'foundations-device-tts',
      ownerApp: 'foundations',
      category: 'audio',
      requiredForCoreOffline: false,
      bundledInModule: false,
      license: 'OS / Browser Web Speech API',
      notes: 'Uses local device ja-JP Web Speech voice when present; offline availability depends on installed OS voices. All visual/reading lessons work without audio.',
    },
    {
      packId: 'foundations-pwa-icons',
      ownerApp: 'foundations',
      category: 'icons',
      requiredForCoreOffline: false,
      bundledInModule: false,
      license: 'Application assets',
      notes: 'Standalone PWA icons in /public/icons (icon-192.svg, icon-512.svg); replaced by unified host manifest icons after merge.',
    },
  ],
};

export interface AnnotatedPedagogicalReading {
  word: ExampleWord;
  entity: EntityRef;
  canonicalLexicalAuthority: 'kotoba';
  resolvedLexemeId: null;
  targetKanaRefs: EntityRef[];
}

/**
 * Resolves LocalizedText honestly for a requested UI/explanation language.
 * Reports when German (or another optional field) falls back to English rather
 * than hiding fallback behavior.
 */
export function resolveLocalizedText(
  text: LocalizedText,
  requestedLanguage: UiLanguage
): LocalizedResolution {
  if (requestedLanguage === 'ko') {
    return {
      text: text.ko,
      requestedLanguage,
      resolvedLanguage: 'ko',
      isFallback: false,
    };
  }
  if (requestedLanguage === 'de') {
    if (text.de && text.de.trim().length > 0) {
      return {
        text: text.de,
        requestedLanguage,
        resolvedLanguage: 'de',
        isFallback: false,
      };
    }
    return {
      text: text.en,
      requestedLanguage,
      resolvedLanguage: 'en',
      isFallback: true,
    };
  }
  return {
    text: text.en,
    requestedLanguage,
    resolvedLanguage: 'en',
    isFallback: false,
  };
}

export interface KanaReadingRecord {
  kanaId: string;
  entityRef: EntityRef;
  char: string;
  script: KanaScript;
  romaji: string;
  aliases: readonly string[];
  soundId: string;
  moraCategory: MoraCategory;
  counterpartId?: string;
}

export interface CurriculumPathwayInfo {
  id: CurriculumPathId;
  lessonCount: number;
  lessonIds: string[];
  totalEstimatedMinutes: number;
}

export interface LessonRequirementSpec {
  lessonId: string;
  pathIds: readonly CurriculumPathId[];
  order: number;
  estimatedMinutes: number;
  introducedUnitIds: readonly string[];
  reinforcementUnitIds: readonly string[];
  targetKanaIds: readonly string[];
  targetKanaRefs: EntityRef[];
  recommendedPrereqIds: readonly string[];
  prerequisiteLessonId: string | null;
  activityCount: number;
}

export interface DiagnosticDefinition {
  id: AssessmentScopeId;
  title: LocalizedText;
  description: LocalizedText;
  questionCount: number;
  requiresAudio: boolean;
  isPlacement: boolean;
}

export interface KanaQueryFilter {
  script?: KanaScript;
  category?: KanaCategory;
  coreOnly?: boolean;
  row?: KanaIdentity['row'];
}

export interface FoundationsContentService {
  readonly sourceApp: typeof FOUNDATIONS_SOURCE_APP;
  readonly contentVersion: string;
  readonly ownershipRegistry: readonly EducationalOwnershipRecord[];
  readonly offlineManifest: OfflineRequirementsManifest;
  readonly audioProvenance: typeof AUDIO_PROVENANCE_MANIFEST;
  readonly thirdPartySources: typeof THIRD_PARTY_SOURCES;
  readonly strokeMeta: typeof KANJIVG_META;

  getKanaById(kanaId: string): KanaIdentity | undefined;
  getKanaByChar(char: string): KanaIdentity | undefined;
  getKanaEntityRef(kanaId: string): EntityRef | null;
  getKanaReading(kanaIdOrChar: string): KanaReadingRecord | undefined;
  listKanaReadings(filter?: KanaQueryFilter): KanaReadingRecord[];
  listKana(filter?: KanaQueryFilter): readonly KanaIdentity[];
  listCoreKana(): readonly KanaIdentity[];
  getMoraCategories(): readonly MoraCategoryDefinition[];
  classifyMora(mora: string): MoraCategory;
  getInventoryCounts(): {
    totalUnits: number;
    coreUnits: number;
    basicHiragana: number;
    basicKatakana: number;
    modifiedHiragana: number;
    modifiedKatakana: number;
    yoonHiragana: number;
    yoonKatakana: number;
    extendedKatakana: number;
    essentialExtendedKatakana: number;
    strokeCoveredChars: number;
  };

  getCurriculumPathways(): readonly CurriculumPathwayInfo[];
  getLessons(pathId?: CurriculumPathId): readonly LessonDefinition[];
  getLessonById(lessonId: string): LessonDefinition | undefined;
  getLessonRequirements(lessonId: string, pathId?: CurriculumPathId): LessonRequirementSpec | undefined;
  getPronunciationLessons(): readonly PronunciationLesson[];
  getConfusionGroups(): readonly ConfusionGroup[];
  getConfusedKanaFor(kanaId: string): KanaIdentity[];
  getWritingIntroSections(): typeof WRITING_INTRO_SECTIONS;

  getDiagnosticDefinitions(): readonly DiagnosticDefinition[];
  getDiagnosticDefinitionById(scopeId: AssessmentScopeId): DiagnosticDefinition | undefined;

  getStrokeData(charOrKanaId: string): KanaStrokeData | undefined;
  listStrokeOrderRecords(): readonly { char: string; kanaId?: string; strokeData: KanaStrokeData }[];

  getReadingItemById(wordId: string): AnnotatedPedagogicalReading | undefined;
  listReadingItems(category?: ExampleWord['category']): AnnotatedPedagogicalReading[];
  getKatakanaThemes(): typeof KATAKANA_THEMES;
  getCorpusCounts(): {
    total: number;
    hiraganaWords: number;
    katakanaWords: number;
    pronunciationExamples: number;
    shortExpressions: number;
    mixedReadings: number;
    practicalChallenges: number;
  };

  resolveText(text: LocalizedText, language: UiLanguage): LocalizedResolution;
}

function toKanaReadingRecord(unit: KanaIdentity): KanaReadingRecord {
  return {
    kanaId: unit.id,
    entityRef: makeKanaEntityRef(unit.id),
    char: unit.char,
    script: unit.script,
    romaji: unit.romaji,
    aliases: [...unit.aliases],
    soundId: unit.soundId,
    moraCategory: getMoraCategory(unit.char),
    ...(unit.counterpartId ? { counterpartId: unit.counterpartId } : {}),
  };
}

function annotateWord(word: ExampleWord): AnnotatedPedagogicalReading {
  return {
    word,
    entity: {
      domain: 'foundations',
      kind: word.category === 'expression' ? 'expression' : 'reading',
      id: word.id,
    },
    canonicalLexicalAuthority: 'kotoba',
    // Foundations never fabricates canonical Kotoba lexeme IDs.
    resolvedLexemeId: null,
    targetKanaRefs: word.targetKanaIds.map((id) => makeKanaEntityRef(id)),
  };
}

export function createFoundationsContentService(): FoundationsContentService {
  return {
    sourceApp: FOUNDATIONS_SOURCE_APP,
    contentVersion: FOUNDATIONS_CONTENT_VERSION,
    ownershipRegistry: FOUNDATIONS_OWNERSHIP_REGISTRY,
    offlineManifest: FOUNDATIONS_OFFLINE_MANIFEST,
    audioProvenance: AUDIO_PROVENANCE_MANIFEST,
    thirdPartySources: THIRD_PARTY_SOURCES,
    strokeMeta: KANJIVG_META,

    getKanaById(kanaId: string) {
      return KANA_BY_ID[kanaId];
    },

    getKanaByChar(char: string) {
      return KANA_BY_CHAR[char.normalize('NFC')];
    },

    getKanaEntityRef(kanaId: string) {
      return KANA_BY_ID[kanaId] ? makeKanaEntityRef(kanaId) : null;
    },

    getKanaReading(kanaIdOrChar: string) {
      const unit = KANA_BY_ID[kanaIdOrChar] ?? KANA_BY_CHAR[kanaIdOrChar.normalize('NFC')];
      return unit ? toKanaReadingRecord(unit) : undefined;
    },

    listKanaReadings(filter?: KanaQueryFilter) {
      const units = !filter
        ? ALL_KANA_INVENTORY
        : ALL_KANA_INVENTORY.filter((unit) => {
            if (filter.coreOnly && !unit.isCore) return false;
            if (filter.script && unit.script !== filter.script) return false;
            if (filter.category && unit.category !== filter.category) return false;
            if (filter.row && unit.row !== filter.row) return false;
            return true;
          });
      return units.map(toKanaReadingRecord);
    },

    listKana(filter?: KanaQueryFilter) {
      if (!filter) return ALL_KANA_INVENTORY;
      return ALL_KANA_INVENTORY.filter((unit) => {
        if (filter.coreOnly && !unit.isCore) return false;
        if (filter.script && unit.script !== filter.script) return false;
        if (filter.category && unit.category !== filter.category) return false;
        if (filter.row && unit.row !== filter.row) return false;
        return true;
      });
    },

    listCoreKana() {
      return CORE_KANA_UNITS;
    },

    getMoraCategories() {
      return MORA_CATEGORY_DEFINITIONS;
    },

    classifyMora(mora: string) {
      return getMoraCategory(mora);
    },

    getInventoryCounts() {
      return {
        totalUnits: ALL_KANA_INVENTORY.length,
        coreUnits: CORE_KANA_UNITS.length,
        basicHiragana: BASIC_HIRAGANA.length,
        basicKatakana: BASIC_KATAKANA.length,
        modifiedHiragana: MODIFIED_HIRAGANA.length,
        modifiedKatakana: MODIFIED_KATAKANA.length,
        yoonHiragana: YOON_HIRAGANA.length,
        yoonKatakana: YOON_KATAKANA.length,
        extendedKatakana: EXTENDED_KATAKANA.length,
        essentialExtendedKatakana: ESSENTIAL_EXTENDED_KATAKANA.length,
        strokeCoveredChars: KANJIVG_META.coveredCount,
      };
    },

    getCurriculumPathways() {
      const pathIds: CurriculumPathId[] = ['hiragana-first', 'katakana-first', 'parallel'];
      return pathIds.map((id) => {
        const lessons = getLessonsForPath(id);
        return {
          id,
          lessonCount: lessons.length,
          lessonIds: lessons.map((l) => l.id),
          totalEstimatedMinutes: lessons.reduce((sum, l) => sum + l.estimatedMinutes, 0),
        };
      });
    },

    getLessons(pathId?: CurriculumPathId) {
      return pathId ? getLessonsForPath(pathId) : CURRICULUM_LESSONS;
    },

    getLessonById(lessonId: string) {
      return getLessonById(lessonId);
    },

    getLessonRequirements(lessonId: string, pathId?: CurriculumPathId) {
      const lesson = getLessonById(lessonId);
      if (!lesson) return undefined;
      const activePath = pathId ?? lesson.pathIds[0] ?? 'hiragana-first';
      const pathLessons = getLessonsForPath(activePath);
      const idx = pathLessons.findIndex((l) => l.id === lesson.id);
      const prerequisiteLessonId =
        lesson.recommendedPrereqIds[0] ?? (idx > 0 ? pathLessons[idx - 1].id : null);
      const combinedIds = Array.from(
        new Set([...lesson.introducedUnitIds, ...lesson.reinforcementUnitIds])
      );
      return {
        lessonId: lesson.id,
        pathIds: [...lesson.pathIds],
        order: lesson.orderByPath[activePath] ?? (idx >= 0 ? idx + 1 : 0),
        estimatedMinutes: lesson.estimatedMinutes,
        introducedUnitIds: [...lesson.introducedUnitIds],
        reinforcementUnitIds: [...lesson.reinforcementUnitIds],
        targetKanaIds: combinedIds,
        targetKanaRefs: combinedIds.map((id) => makeKanaEntityRef(id)),
        recommendedPrereqIds: [...lesson.recommendedPrereqIds],
        prerequisiteLessonId,
        activityCount: lesson.activityTypes.length,
      };
    },

    getPronunciationLessons() {
      return PRONUNCIATION_LESSONS;
    },

    getConfusionGroups() {
      return CURATED_CONFUSION_GROUPS;
    },

    getConfusedKanaFor(kanaId: string) {
      const unit = KANA_BY_ID[kanaId];
      if (!unit) return [];
      const relatedIds = new Set<string>(unit.confusedWith);
      for (const group of CURATED_CONFUSION_GROUPS) {
        if (group.memberIds.includes(kanaId)) {
          for (const id of group.memberIds) {
            if (id !== kanaId) relatedIds.add(id);
          }
        }
      }
      return Array.from(relatedIds)
        .map((id) => KANA_BY_ID[id])
        .filter((k): k is KanaIdentity => Boolean(k));
    },

    getWritingIntroSections() {
      return WRITING_INTRO_SECTIONS;
    },

    getDiagnosticDefinitions() {
      return ASSESSMENT_SCOPES.map((s) => ({
        id: s.id,
        title: s.title,
        description: s.description,
        questionCount: s.questionCount,
        requiresAudio: Boolean(s.requiresAudio),
        isPlacement: s.id === 'placement',
      }));
    },

    getDiagnosticDefinitionById(scopeId: AssessmentScopeId) {
      const s = ASSESSMENT_SCOPES.find((item) => item.id === scopeId);
      if (!s) return undefined;
      return {
        id: s.id,
        title: s.title,
        description: s.description,
        questionCount: s.questionCount,
        requiresAudio: Boolean(s.requiresAudio),
        isPlacement: s.id === 'placement',
      };
    },

    getStrokeData(charOrKanaId: string) {
      const normalized = charOrKanaId.normalize('NFC');
      if (KANJIVG_STROKES[normalized]) return KANJIVG_STROKES[normalized];
      const byId = KANA_BY_ID[charOrKanaId];
      if (byId && KANJIVG_STROKES[byId.char]) return KANJIVG_STROKES[byId.char];
      return undefined;
    },

    listStrokeOrderRecords() {
      return Object.entries(KANJIVG_STROKES).map(([char, strokeData]) => ({
        char,
        ...(KANA_BY_CHAR[char] ? { kanaId: KANA_BY_CHAR[char].id } : {}),
        strokeData,
      }));
    },

    getReadingItemById(wordId: string) {
      const word = CORPUS_BY_ID[wordId];
      return word ? annotateWord(word) : undefined;
    },

    listReadingItems(category?: ExampleWord['category']) {
      const source = category
        ? ALL_CORPUS_ITEMS.filter((w) => w.category === category)
        : ALL_CORPUS_ITEMS;
      return source.map(annotateWord);
    },

    getKatakanaThemes() {
      return KATAKANA_THEMES;
    },

    getCorpusCounts() {
      return {
        total: ALL_CORPUS_ITEMS.length,
        hiraganaWords: HIRAGANA_WORDS.length,
        katakanaWords: KATAKANA_WORDS.length,
        pronunciationExamples: PRONUNCIATION_EXAMPLES.length,
        shortExpressions: SHORT_EXPRESSIONS.length,
        mixedReadings: MIXED_SCRIPT_READINGS.length,
        practicalChallenges: PRACTICAL_CHALLENGES.length,
      };
    },

    resolveText(text: LocalizedText, language: UiLanguage) {
      return resolveLocalizedText(text, language);
    },
  };
}
