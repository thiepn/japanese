/**
 * Bunshō Pre-Convergence Authoritative Grammar & Sentence Content Service (§2, §5, §6, §7, §13, §14)
 *
 * Exposes read-only lookup, relationship traversal, and ordinary-learning search across
 * Bunshō's authoritative domains while strictly isolating protected held-out assessments
 * (zero assessment dataset imports live in this module — use `protectedAssessmentService.ts`
 * inside authorized assessment sessions).
 *
 * Preserves all canonical IDs:
 * - G001–G420 grammar targets & 112 grammar lessons
 * - 112 curriculum units & 10 courses (A1.1–C1.2)
 * - 5,420 canonical sentences
 * - 260 graded readings & 260 reading-writing prompts
 * - 20 unit dialogues & 100 interactive dialogue scenarios
 * - 439 sentence transformations, 440 contextual grammar cloze, 233 sentence variations
 */

import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import {
  ALL_SENTENCES,
  SENTENCES_BY_ID,
  SENTENCES_BY_LEVEL,
  SENTENCES_BY_UNIT,
  getSentenceTranslation,
} from '../data/sentences';
import {
  EXTENDED_GRAMMAR_COMPARISONS,
  GRAMMAR_ACADEMY_LESSONS,
  GRAMMAR_BY_ID,
} from '../data/grammarCatalog';
import {
  GRAMMAR_TARGET_DETAILS,
  GRAMMAR_TARGET_DETAILS_LIST,
  getGrammarTargetDetail,
} from '../data/grammarTargetDetails';
import {
  GRAMMAR_PREREQUISITE_EDGES,
  GRAMMAR_TARGETS_BY_ID,
  GRAMMAR_TARGETS_BY_UNIT,
  GRAMMAR_TARGET_INVENTORY,
  type GrammarTargetRecord,
  type PrerequisiteEdge,
} from '../data/grammarTargetMap';
import { READING_ACADEMY_PASSAGES, READINGS_BY_ID, READINGS_BY_LEVEL } from '../data/readings';
import { UNIT_DIALOGUES } from '../data/dialogues';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  SENTENCE_VARIATION_BANK,
} from '../data/supplementaryPractice';
import { getMissingTranslationNotice } from '../utils/localePacks';
import type { LearnerSettings, LevelId, PersistedAppState, SentenceItem } from '../types/curriculum';
import type {
  EducationalOwnershipEntry,
  EntityRef,
  LexicalCandidate,
  LexicalLookupPort,
  LexicalLookupRequest,
  LocalizationProfile,
  LookupResult,
  UiLanguage,
} from './contract';

// ---------------------------------------------------------------------------
// §5. Authoritative Educational Ownership Registry
// ---------------------------------------------------------------------------
export const EDUCATIONAL_OWNERSHIP_REGISTRY: readonly EducationalOwnershipEntry[] = [
  {
    contentArea: 'Grammar targets (G001–G420), lessons (112) & contrasts (40)',
    domain: 'grammar',
    authoritativeOwner: 'bunsho',
    bunshoRole: 'authoritative',
    sourcePaths: [
      'src/data/grammarTargetDetails.ts',
      'src/data/grammarCatalog.ts',
      'src/data/grammarTargetMap.ts',
    ],
    notes: 'Bunshō owns canonical grammar targets, explanations, attachment rules, prerequisites, and contrasts.',
  },
  {
    contentArea: 'Canonical Japanese sentence corpus (5,420 sentences, A1.1–C1.2)',
    domain: 'sentence',
    authoritativeOwner: 'bunsho',
    bunshoRole: 'authoritative',
    sourcePaths: ['src/data/sentences.ts', 'src/data/units.ts'],
    notes: 'Bunshō owns the A1–C1 sentence corpus, ruby segments, and trilingual translations.',
  },
  {
    contentArea: 'Graded readings (260) & reading production prompts (260)',
    domain: 'reading',
    authoritativeOwner: 'bunsho',
    bunshoRole: 'authoritative',
    sourcePaths: ['src/data/readings.ts', 'src/data/readingProductionBank.ts'],
    notes: 'Bunshō owns connected-language reading passages, comprehension checks, and writing tasks.',
  },
  {
    contentArea: 'Transformations (439), contextual cloze (440), variations (233) & dialogues (120)',
    domain: 'expression',
    authoritativeOwner: 'bunsho',
    bunshoRole: 'authoritative',
    sourcePaths: ['src/data/supplementaryPractice.ts', 'src/data/dialogues.ts'],
    notes: 'Bunshō owns grammatical transformation drills and situational dialogue production.',
  },
  {
    contentArea: 'Protected held-out assessments (602 items: placement, unit, course, proficiency)',
    domain: 'assessment',
    authoritativeOwner: 'bunsho',
    bunshoRole: 'authoritative',
    sourcePaths: [
      'src/convergence/protectedAssessmentService.ts',
      'src/data/assessments.ts',
      'src/data/unitAssessments.ts',
      'src/data/constrainedProductionB27.ts',
      'src/data/proficiencyAssessments.ts',
    ],
    notes: 'Held-out assessment corpus is isolated in protectedAssessmentService and never returned in ordinary content search.',
  },
  {
    contentArea: 'Learner-mined sentences, personal texts & notes',
    domain: 'personal',
    authoritativeOwner: 'bunsho',
    bunshoRole: 'authoritative',
    sourcePaths: ['src/utils/minedSrs.ts', 'src/utils/storage.ts'],
    notes: 'Sentence-mining and personal reading texts authored inside Bunshō.',
  },
  {
    contentArea: 'Kana gojūon reference charts & script basics (non-authoritative standalone helper)',
    domain: 'kana',
    authoritativeOwner: 'foundations',
    bunshoRole: 'non-authoritative-overlap',
    sourcePaths: ['src/data/referenceData.ts'],
    notes:
      'Foundations is the authoritative owner of kana inventory, script acquisition, and kana handwriting. Retained in standalone Bunshō as a read-only reference chart only.',
  },
  {
    contentArea: 'A1 kanji reference chart & surface token inspector (non-authoritative standalone helper)',
    domain: 'kanji',
    authoritativeOwner: 'kotoba',
    bunshoRole: 'non-authoritative-overlap',
    sourcePaths: ['src/data/referenceData.ts', 'src/data/bilingualGlossary.ts'],
    notes:
      'Kotoba is the authoritative owner of canonical kanji, lexemes, senses, lexical dictionary, and Hanja. Bunshō never mints canonical Kotoba lexeme or kanji IDs.',
  },
  {
    contentArea: 'Canonical lexemes, dictionary lookup & lexical morphology',
    domain: 'lexeme',
    authoritativeOwner: 'kotoba',
    bunshoRole: 'non-authoritative-overlap',
    sourcePaths: ['src/convergence/contentService.ts', 'src/convergence/lexicalOccurrences.ts'],
    notes:
      'Consumed exclusively via injected LexicalLookupPort; degrades cleanly to { status: "unavailable", requiredPack: "kotoba-lexical" } in standalone mode.',
  },
] as const;

// ---------------------------------------------------------------------------
// §7. Default Unavailable LexicalLookupPort (Standalone Graceful Degradation)
// ---------------------------------------------------------------------------
export function createUnavailableLexicalLookupPort(
  requiredPack: string = 'kotoba-lexical'
): LexicalLookupPort {
  return {
    async lookupSurface(_request: LexicalLookupRequest): Promise<LookupResult<LexicalCandidate>> {
      return { status: 'unavailable', requiredPack };
    },
    async lookupById(_ref: EntityRef): Promise<LookupResult<LexicalCandidate>> {
      return { status: 'unavailable', requiredPack };
    },
  };
}

// ---------------------------------------------------------------------------
// Cached relationship indices (ordinary learning corpus ONLY — zero assessments)
// ---------------------------------------------------------------------------
const UNITS_BY_ID = Object.fromEntries(CURRICULUM_UNITS.map((u) => [u.id, u]));

let cachedSentencesByGrammarTarget: Map<string, SentenceItem[]> | null = null;
function getSentencesByGrammarTargetIndex(): Map<string, SentenceItem[]> {
  if (cachedSentencesByGrammarTarget) return cachedSentencesByGrammarTarget;
  const map = new Map<string, SentenceItem[]>();
  const push = (targetId: string, sentence: SentenceItem) => {
    const arr = map.get(targetId);
    if (arr) arr.push(sentence);
    else map.set(targetId, [sentence]);
  };
  for (const s of ALL_SENTENCES) {
    if (s.grammarTargetIds && s.grammarTargetIds.length > 0) {
      for (const tid of s.grammarTargetIds) {
        push(tid, s);
      }
    } else {
      // Fallback via unit's registered G001–G420 targets when sentence doesn't list explicit targetIds
      const unitTargets = GRAMMAR_TARGETS_BY_UNIT[s.unitId] || [];
      for (const t of unitTargets) {
        push(t.id, s);
      }
    }
  }
  cachedSentencesByGrammarTarget = map;
  return map;
}

// ---------------------------------------------------------------------------
// §13. Localization Profile Helpers
// ---------------------------------------------------------------------------
export function resolveLocalizationProfileFromSettings(
  settings: Partial<LearnerSettings> | undefined
): LocalizationProfile {
  const uiLanguage: UiLanguage = settings?.uiLanguage || 'en';
  const translationHidden = settings?.translationLanguage === 'hidden';
  const explanationLanguage: UiLanguage =
    settings?.translationLanguage === 'en' ||
    settings?.translationLanguage === 'ko' ||
    settings?.translationLanguage === 'de'
      ? settings.translationLanguage
      : uiLanguage;
  const comparisonLanguage: UiLanguage | 'none' =
    settings?.comparisonLanguage &&
    settings.comparisonLanguage !== 'none' &&
    settings.comparisonLanguage !== uiLanguage
      ? settings.comparisonLanguage
      : 'none';

  return {
    uiLanguage,
    explanationLanguage,
    answerLanguage: 'ja',
    comparisonLanguage,
    translationHidden,
  };
}

// ---------------------------------------------------------------------------
// Ordinary-Learning Content Search Types (§2, §14)
// ---------------------------------------------------------------------------
export interface OrdinarySearchResultItem {
  ref: EntityRef;
  category: 'grammar-target' | 'grammar-lesson' | 'unit' | 'sentence' | 'reading' | 'dialogue' | 'personal';
  title: string;
  subtitle?: string;
  level?: LevelId;
  unitId?: string;
}

export interface OrdinarySearchOptions {
  language?: UiLanguage;
  level?: LevelId;
  limit?: number;
  learnerState?: PersistedAppState;
}

export interface EntityLookupOptions {
  /** Optional learner state to resolve personal-item references (mined sentences & personal texts) */
  learnerState?: PersistedAppState;
}

export interface GrammarPrerequisiteSummary {
  id: string;
  prerequisiteEdges: PrerequisiteEdge[];
  dependentEdges: PrerequisiteEdge[];
  relatedTargetIds: string[];
  unitPrerequisitesText?: string;
}

export interface BunshoContentService {
  readonly ownershipRegistry: readonly EducationalOwnershipEntry[];
  readonly manifest: typeof CURRICULUM_MANIFEST;
  lookupEntity(ref: EntityRef, options?: EntityLookupOptions): LookupResult<unknown>;
  lookupLexicalSurface(request: LexicalLookupRequest): Promise<LookupResult<LexicalCandidate>>;
  lookupLexicalById(ref: EntityRef): Promise<LookupResult<LexicalCandidate>>;

  // Courses & Curriculum Units
  getCourses(): typeof COURSE_CATALOG;
  getUnits(): typeof CURRICULUM_UNITS;
  getUnitById(unitId: string): (typeof CURRICULUM_UNITS)[number] | undefined;
  getUnitsByLevel(level: LevelId): (typeof CURRICULUM_UNITS)[number][];

  // Canonical Sentences
  getSentenceById(id: string): SentenceItem | undefined;
  getSentencesByUnit(unitId: string): SentenceItem[];
  getSentencesByLevel(level: LevelId): SentenceItem[];
  getLocalizedSentenceTranslation(sentenceId: string, lang: UiLanguage): string;

  // Grammar Targets (G001–G420), Explanations, Prerequisites & Relationships
  getGrammarLessonById(lessonId: string): (typeof GRAMMAR_ACADEMY_LESSONS)[number] | undefined;
  getGrammarTargetById(targetId: string): (typeof GRAMMAR_TARGET_DETAILS_LIST)[number] | undefined;
  getGrammarTargetInventoryRecord(targetId: string): GrammarTargetRecord | undefined;
  getAllGrammarTargets(): typeof GRAMMAR_TARGET_DETAILS_LIST;
  getAllGrammarTargetInventory(): typeof GRAMMAR_TARGET_INVENTORY;
  getGrammarTargetsForUnit(unitId: string): GrammarTargetRecord[];
  getGrammarContrasts(): typeof EXTENDED_GRAMMAR_COMPARISONS;
  getSentencesForGrammarTarget(targetId: string): SentenceItem[];
  getGrammarTargetsForSentence(sentenceId: string): string[];
  getGrammarPrerequisites(targetOrLessonId: string): GrammarPrerequisiteSummary;

  // Relevant Variations, Transformations & Contextual Cloze
  getSentenceTransformations(): typeof ALL_SENTENCE_TRANSFORMATIONS;
  getTransformationsForTarget(targetId: string): typeof ALL_SENTENCE_TRANSFORMATIONS;
  getContextualGrammarClozeBank(): typeof CONTEXTUAL_GRAMMAR_CLOZE_BANK;
  getClozeItemsForTarget(targetId: string): typeof CONTEXTUAL_GRAMMAR_CLOZE_BANK;
  getSentenceVariationBank(): typeof SENTENCE_VARIATION_BANK;
  getSentenceVariationsForTarget(targetId: string): typeof SENTENCE_VARIATION_BANK;
  getSentenceVariationsForUnit(unitId: string): typeof SENTENCE_VARIATION_BANK;

  // Readings & Dialogues
  getReadingById(readingId: string): (typeof READING_ACADEMY_PASSAGES)[number] | undefined;
  getReadingsByLevel(level: LevelId): (typeof READING_ACADEMY_PASSAGES)[number][];
  getReadingsForUnit(unitId: string): (typeof READING_ACADEMY_PASSAGES)[number][];
  getAllReadings(): typeof READING_ACADEMY_PASSAGES;
  getUnitDialogues(): typeof UNIT_DIALOGUES;
  getUnitDialogueByUnitId(unitId: string): (typeof UNIT_DIALOGUES)[number] | undefined;
  getInteractiveDialogues(): typeof INTERACTIVE_DIALOGUE_SCENARIOS;
  getInteractiveDialogueById(id: string): (typeof INTERACTIVE_DIALOGUE_SCENARIOS)[number] | undefined;
  getInteractiveDialoguesByLevel(level: LevelId): typeof INTERACTIVE_DIALOGUE_SCENARIOS;

  // Ordinary-Learning Search (STRICTLY excludes protected held-out assessments)
  searchOrdinaryContent(query: string, options?: OrdinarySearchOptions): OrdinarySearchResultItem[];

  getMissingTranslationNotice(
    lang: UiLanguage,
    domain?: 'sentences' | 'grammar' | 'readings' | 'practice' | 'assessments'
  ): string;
}

export function createBunshoContentService(options?: {
  lexicalLookup?: LexicalLookupPort;
}): BunshoContentService {
  const lexicalPort: LexicalLookupPort =
    options?.lexicalLookup ?? createUnavailableLexicalLookupPort();

  return {
    ownershipRegistry: EDUCATIONAL_OWNERSHIP_REGISTRY,
    manifest: CURRICULUM_MANIFEST,

    lookupEntity(ref: EntityRef, lookupOptions?: EntityLookupOptions): LookupResult<unknown> {
      // Non-authoritative companion domains degrade honestly
      if (ref.domain === 'kana' || ref.kind === 'kana-grapheme') {
        return { status: 'unavailable', requiredPack: 'foundations-kana' };
      }
      if (
        ref.domain === 'lexeme' ||
        ref.domain === 'kanji' ||
        ref.kind === 'lexeme' ||
        ref.kind === 'lexeme-sense' ||
        ref.kind === 'kanji'
      ) {
        return { status: 'unavailable', requiredPack: 'kotoba-lexical' };
      }

      // §14: Protected held-out assessments are NEVER served through ordinary content lookup
      if (ref.domain === 'assessment' || ref.kind === 'assessment-item') {
        return {
          status: 'restricted',
          reason:
            'Held-out assessment content is strictly separated from ordinary learning services. Open an authorized session via protectedAssessmentService.',
        };
      }

      if (ref.domain === 'sentence' && ref.kind === 'sentence') {
        const sentence = SENTENCES_BY_ID[ref.id];
        if (sentence) {
          return { status: 'found', value: sentence, sourceApp: 'bunsho' };
        }
        return { status: 'not-found' };
      }

      if (ref.domain === 'grammar' && ref.kind === 'grammar-target') {
        const target = getGrammarTargetDetail(ref.id) || GRAMMAR_TARGET_DETAILS[ref.id];
        if (target) {
          return { status: 'found', value: target, sourceApp: 'bunsho' };
        }
        const lesson = GRAMMAR_BY_ID[ref.id];
        if (lesson) {
          return { status: 'found', value: lesson, sourceApp: 'bunsho' };
        }
        return { status: 'not-found' };
      }

      if (ref.domain === 'reading' && ref.kind === 'reading') {
        const passage = READINGS_BY_ID[ref.id];
        if (passage) {
          return { status: 'found', value: passage, sourceApp: 'bunsho' };
        }
        return { status: 'not-found' };
      }

      if (ref.domain === 'expression' && ref.kind === 'expression') {
        const unitDlg = UNIT_DIALOGUES.find((d) => d.unitId === ref.id);
        if (unitDlg) {
          return { status: 'found', value: unitDlg, sourceApp: 'bunsho' };
        }
        const interactive = INTERACTIVE_DIALOGUE_SCENARIOS.find((s) => s.id === ref.id);
        if (interactive) {
          return { status: 'found', value: interactive, sourceApp: 'bunsho' };
        }
        const transform = ALL_SENTENCE_TRANSFORMATIONS.find((t) => t.id === ref.id);
        if (transform) {
          return { status: 'found', value: transform, sourceApp: 'bunsho' };
        }
        const cloze = CONTEXTUAL_GRAMMAR_CLOZE_BANK.find((c) => c.id === ref.id);
        if (cloze) {
          return { status: 'found', value: cloze, sourceApp: 'bunsho' };
        }
        const variation = SENTENCE_VARIATION_BANK.find((v) => v.id === ref.id);
        if (variation) {
          return { status: 'found', value: variation, sourceApp: 'bunsho' };
        }
        return { status: 'not-found' };
      }

      if (ref.domain === 'personal' && ref.kind === 'personal-item') {
        const state = lookupOptions?.learnerState;
        if (!state) {
          return { status: 'not-found' };
        }
        const mined = (state.minedSentences || []).find((m) => m.id === ref.id);
        if (mined) {
          return { status: 'found', value: mined, sourceApp: 'bunsho' };
        }
        const text = (state.personalTexts || []).find((t) => t.id === ref.id);
        if (text) {
          return { status: 'found', value: text, sourceApp: 'bunsho' };
        }
        const note = (state.personalNotes || []).find((n) => n.id === ref.id);
        if (note) {
          return { status: 'found', value: note, sourceApp: 'bunsho' };
        }
        return { status: 'not-found' };
      }

      return { status: 'not-found' };
    },

    lookupLexicalSurface(request: LexicalLookupRequest): Promise<LookupResult<LexicalCandidate>> {
      return lexicalPort.lookupSurface(request);
    },

    lookupLexicalById(ref: EntityRef): Promise<LookupResult<LexicalCandidate>> {
      return lexicalPort.lookupById(ref);
    },

    getCourses: () => COURSE_CATALOG,
    getUnits: () => CURRICULUM_UNITS,
    getUnitById: (unitId) => UNITS_BY_ID[unitId],
    getUnitsByLevel: (level) => CURRICULUM_UNITS.filter((u) => u.level === level),

    getSentenceById: (id) => SENTENCES_BY_ID[id],
    getSentencesByUnit: (unitId) => SENTENCES_BY_UNIT[unitId] || [],
    getSentencesByLevel: (level) => SENTENCES_BY_LEVEL[level] || [],
    getLocalizedSentenceTranslation: (sentenceId, lang) => {
      const sentence = SENTENCES_BY_ID[sentenceId];
      if (!sentence) return getMissingTranslationNotice(lang, 'sentences');
      return getSentenceTranslation(sentence, lang);
    },

    getGrammarLessonById: (lessonId) => GRAMMAR_BY_ID[lessonId],
    getGrammarTargetById: (targetId) => getGrammarTargetDetail(targetId),
    getGrammarTargetInventoryRecord: (targetId) => GRAMMAR_TARGETS_BY_ID[targetId],
    getAllGrammarTargets: () => GRAMMAR_TARGET_DETAILS_LIST,
    getAllGrammarTargetInventory: () => GRAMMAR_TARGET_INVENTORY,
    getGrammarTargetsForUnit: (unitId) => GRAMMAR_TARGETS_BY_UNIT[unitId] || [],
    getGrammarContrasts: () => EXTENDED_GRAMMAR_COMPARISONS,

    getSentencesForGrammarTarget: (targetId) => {
      return getSentencesByGrammarTargetIndex().get(targetId) || [];
    },

    getGrammarTargetsForSentence: (sentenceId) => {
      const sentence = SENTENCES_BY_ID[sentenceId];
      if (!sentence) return [];
      if (sentence.grammarTargetIds && sentence.grammarTargetIds.length > 0) {
        return [...sentence.grammarTargetIds];
      }
      return (GRAMMAR_TARGETS_BY_UNIT[sentence.unitId] || []).map((t) => t.id);
    },

    getGrammarPrerequisites: (targetOrLessonId) => {
      const targetDetail = getGrammarTargetDetail(targetOrLessonId);
      const targetRec = GRAMMAR_TARGETS_BY_ID[targetOrLessonId];
      const unitId = targetDetail?.unitId || targetRec?.unitId;
      const lesson =
        GRAMMAR_BY_ID[targetOrLessonId] ||
        (unitId ? GRAMMAR_ACADEMY_LESSONS.find((l) => l.unitId === unitId) : undefined);
      const lessonId = lesson?.id || targetOrLessonId;
      const unit = unitId ? UNITS_BY_ID[unitId] : undefined;

      const prerequisiteEdges = GRAMMAR_PREREQUISITE_EDGES.filter(
        (e) => e.to === lessonId || e.to === targetOrLessonId
      );
      const dependentEdges = GRAMMAR_PREREQUISITE_EDGES.filter(
        (e) => e.from === lessonId || e.from === targetOrLessonId
      );
      const relatedTargetIds = targetDetail?.prerequisiteTargetIds
        ? [...targetDetail.prerequisiteTargetIds]
        : [];

      return {
        id: targetOrLessonId,
        prerequisiteEdges,
        dependentEdges,
        relatedTargetIds,
        unitPrerequisitesText: unit?.prerequisites,
      };
    },

    getSentenceTransformations: () => ALL_SENTENCE_TRANSFORMATIONS,
    getTransformationsForTarget: (targetId) =>
      ALL_SENTENCE_TRANSFORMATIONS.filter((t) => t.targetId === targetId),

    getContextualGrammarClozeBank: () => CONTEXTUAL_GRAMMAR_CLOZE_BANK,
    getClozeItemsForTarget: (targetId) =>
      CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter((c) => c.targetId === targetId),

    getSentenceVariationBank: () => SENTENCE_VARIATION_BANK,
    getSentenceVariationsForTarget: (targetId) => {
      const target = GRAMMAR_TARGETS_BY_ID[targetId];
      return SENTENCE_VARIATION_BANK.filter(
        (v) =>
          v.targetId === targetId ||
          (target ? v.unitId === target.unitId : false)
      );
    },
    getSentenceVariationsForUnit: (unitId) =>
      SENTENCE_VARIATION_BANK.filter((v) => v.unitId === unitId),

    getReadingById: (readingId) => READINGS_BY_ID[readingId],
    getReadingsByLevel: (level) => READINGS_BY_LEVEL[level] || [],
    getReadingsForUnit: (unitId) =>
      READING_ACADEMY_PASSAGES.filter((r) => r.unitId === unitId),
    getAllReadings: () => READING_ACADEMY_PASSAGES,

    getUnitDialogues: () => UNIT_DIALOGUES,
    getUnitDialogueByUnitId: (unitId) => UNIT_DIALOGUES.find((d) => d.unitId === unitId),
    getInteractiveDialogues: () => INTERACTIVE_DIALOGUE_SCENARIOS,
    getInteractiveDialogueById: (id) =>
      INTERACTIVE_DIALOGUE_SCENARIOS.find((d) => d.id === id),
    getInteractiveDialoguesByLevel: (level) =>
      INTERACTIVE_DIALOGUE_SCENARIOS.filter((d) => d.level === level),

    searchOrdinaryContent(
      query: string,
      searchOptions?: OrdinarySearchOptions
    ): OrdinarySearchResultItem[] {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      const limit = searchOptions?.limit ?? 30;
      const levelFilter = searchOptions?.level;
      const lang: UiLanguage = searchOptions?.language || 'en';
      const results: OrdinarySearchResultItem[] = [];

      // 1. Grammar targets (G001–G420)
      for (const target of GRAMMAR_TARGET_DETAILS_LIST) {
        if (results.length >= limit) break;
        if (levelFilter && target.level !== levelFilter) continue;
        const haystack = [
          target.id,
          target.canonicalForm,
          target.meaningEn,
          target.meaningKo,
          target.unitId,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            ref: { domain: 'grammar', kind: 'grammar-target', id: target.id },
            category: 'grammar-target',
            title: `${target.id} · ${target.canonicalForm}`,
            subtitle: lang === 'ko' ? target.meaningKo || target.meaningEn : target.meaningEn,
            level: target.level,
            unitId: target.unitId,
          });
        }
      }

      // 2. Curriculum units (112)
      for (const unit of CURRICULUM_UNITS) {
        if (results.length >= limit) break;
        if (levelFilter && unit.level !== levelFilter) continue;
        const haystack = `${unit.id} ${unit.title} ${unit.japaneseSubtitle} ${unit.topic} ${unit.grammarFocus.join(' ')}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            ref: { domain: 'grammar', kind: 'grammar-target', id: unit.id },
            category: 'unit',
            title: `${unit.level} U${unit.unitNumber}: ${unit.title}`,
            subtitle: unit.japaneseSubtitle,
            level: unit.level,
            unitId: unit.id,
          });
        }
      }

      // 3. Canonical sentences (5,420)
      for (const s of ALL_SENTENCES) {
        if (results.length >= limit) break;
        if (levelFilter && s.level !== levelFilter) continue;
        const tr = getSentenceTranslation(s, lang);
        const haystack = `${s.id} ${s.japanese} ${s.readingKana} ${s.english} ${tr} ${s.topic}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            ref: { domain: 'sentence', kind: 'sentence', id: s.id },
            category: 'sentence',
            title: s.japanese,
            subtitle: tr,
            level: s.level,
            unitId: s.unitId,
          });
        }
      }

      // 4. Readings (260)
      for (const r of READING_ACADEMY_PASSAGES) {
        if (results.length >= limit) break;
        if (levelFilter && r.level !== levelFilter) continue;
        const haystack = `${r.id} ${r.title} ${r.japaneseTitle} ${r.setting}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            ref: { domain: 'reading', kind: 'reading', id: r.id },
            category: 'reading',
            title: `${r.japaneseTitle} — ${r.title}`,
            subtitle: r.setting,
            level: r.level,
            unitId: r.unitId,
          });
        }
      }

      // 5. Dialogues (unit + interactive)
      for (const d of INTERACTIVE_DIALOGUE_SCENARIOS) {
        if (results.length >= limit) break;
        if (levelFilter && d.level !== levelFilter) continue;
        const haystack = `${d.id} ${d.titleEn} ${d.titleKo} ${d.settingEn}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            ref: { domain: 'expression', kind: 'expression', id: d.id },
            category: 'dialogue',
            title: lang === 'ko' ? d.titleKo || d.titleEn : d.titleEn,
            subtitle: lang === 'ko' ? d.settingKo || d.settingEn : d.settingEn,
            level: d.level,
          });
        }
      }

      // 6. Optional personal texts
      if (searchOptions?.learnerState?.personalTexts) {
        for (const pt of searchOptions.learnerState.personalTexts) {
          if (results.length >= limit) break;
          if (`${pt.title} ${pt.rawText}`.toLowerCase().includes(q)) {
            results.push({
              ref: { domain: 'personal', kind: 'personal-item', id: pt.id },
              category: 'personal',
              title: pt.title,
              subtitle: pt.rawText.slice(0, 80),
            });
          }
        }
      }

      return results;
    },

    getMissingTranslationNotice,
  };
}
