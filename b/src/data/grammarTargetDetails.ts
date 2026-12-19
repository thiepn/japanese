import {
  GrammarInstructionalStatus,
  GrammarReadingLink,
  GrammarTargetDetail,
  RawGrammarTargetSeed,
} from '../types/grammarTargetDetail';
import { GRAMMAR_TARGET_INVENTORY, GRAMMAR_TARGETS_BY_ID } from './grammarTargetMap';
import { RAW_GRAMMAR_DETAILS_A11_PART1 } from './grammarDetailsA11Part1';
import { RAW_GRAMMAR_DETAILS_A11_PART2 } from './grammarDetailsA11Part2';
import { RAW_GRAMMAR_DETAILS_A12_PART1 } from './grammarDetailsA12Part1';
import { RAW_GRAMMAR_DETAILS_A12_PART2 } from './grammarDetailsA12Part2';
import { RAW_GRAMMAR_DETAILS_A21_PART1 } from './grammarDetailsA21Part1';
import { RAW_GRAMMAR_DETAILS_A21_PART2 } from './grammarDetailsA21Part2';
import { RAW_GRAMMAR_DETAILS_A21_PART3 } from './grammarDetailsA21Part3';
import { RAW_GRAMMAR_DETAILS_A22_PART1 } from './grammarDetailsA22Part1';
import { RAW_GRAMMAR_DETAILS_A22_PART2 } from './grammarDetailsA22Part2';
import { RAW_GRAMMAR_DETAILS_A22_PART3 } from './grammarDetailsA22Part3';
import { RAW_GRAMMAR_DETAILS_B11_PART1 } from './grammarDetailsB11Part1';
import { RAW_GRAMMAR_DETAILS_B11_PART2 } from './grammarDetailsB11Part2';
import { RAW_GRAMMAR_DETAILS_B11_PART3 } from './grammarDetailsB11Part3';
import { RAW_GRAMMAR_DETAILS_B11_PART4 } from './grammarDetailsB11Part4';
import { RAW_GRAMMAR_DETAILS_B12_PART1 } from './grammarDetailsB12Part1';
import { RAW_GRAMMAR_DETAILS_B12_PART2 } from './grammarDetailsB12Part2';
import { RAW_GRAMMAR_DETAILS_B12_PART3 } from './grammarDetailsB12Part3';
import { RAW_GRAMMAR_DETAILS_B12_PART4 } from './grammarDetailsB12Part4';
import { RAW_GRAMMAR_DETAILS_B21_PART1 } from './grammarDetailsB21Part1';
import { RAW_GRAMMAR_DETAILS_B21_PART2 } from './grammarDetailsB21Part2';
import { RAW_GRAMMAR_DETAILS_B21_PART3 } from './grammarDetailsB21Part3';
import { RAW_GRAMMAR_DETAILS_B21_PART4 } from './grammarDetailsB21Part4';
import { RAW_GRAMMAR_DETAILS_B22_PART1 } from './grammarDetailsB22Part1';
import { RAW_GRAMMAR_DETAILS_B22_PART2 } from './grammarDetailsB22Part2';
import { RAW_GRAMMAR_DETAILS_B22_PART3 } from './grammarDetailsB22Part3';
import { RAW_GRAMMAR_DETAILS_B22_PART4 } from './grammarDetailsB22Part4';
import { RAW_GRAMMAR_DETAILS_C11_PART1 } from './grammarDetailsC11Part1';
import { RAW_GRAMMAR_DETAILS_C11_PART2 } from './grammarDetailsC11Part2';
import { RAW_GRAMMAR_DETAILS_C11_PART3 } from './grammarDetailsC11Part3';
import { RAW_GRAMMAR_DETAILS_C12_PART1 } from './grammarDetailsC12Part1';
import { RAW_GRAMMAR_DETAILS_C12_PART2 } from './grammarDetailsC12Part2';
import { RAW_GRAMMAR_DETAILS_C12_PART3 } from './grammarDetailsC12Part3';
import { READING_ACADEMY_PASSAGES, READINGS_BY_ID } from './readings';
import { ALL_SENTENCES, SENTENCES_BY_ID } from './sentences';

export const VALID_CONJUGATION_DOJO_FORMS = new Set<string>([
  // VerbFormKey
  'dictionary',
  'polite',
  'politeNegative',
  'politePast',
  'negative',
  'past',
  'teForm',
  'potential',
  'passive',
  'causative',
  'causativePassive',
  'volitional',
  'conditionalBa',
  'imperative',
  // AdjectiveFormKey
  'presentPlain',
  'presentPolite',
  'negativePlain',
  'negativePolite',
  'pastPlain',
  'pastPolite',
  'pastNegativePlain',
  'adverbial',
]);

const ALL_RAW_GRAMMAR_SEEDS: RawGrammarTargetSeed[] = [
  ...RAW_GRAMMAR_DETAILS_A11_PART1,
  ...RAW_GRAMMAR_DETAILS_A11_PART2,
  ...RAW_GRAMMAR_DETAILS_A12_PART1,
  ...RAW_GRAMMAR_DETAILS_A12_PART2,
  ...RAW_GRAMMAR_DETAILS_A21_PART1,
  ...RAW_GRAMMAR_DETAILS_A21_PART2,
  ...RAW_GRAMMAR_DETAILS_A21_PART3,
  ...RAW_GRAMMAR_DETAILS_A22_PART1,
  ...RAW_GRAMMAR_DETAILS_A22_PART2,
  ...RAW_GRAMMAR_DETAILS_A22_PART3,
  ...RAW_GRAMMAR_DETAILS_B11_PART1,
  ...RAW_GRAMMAR_DETAILS_B11_PART2,
  ...RAW_GRAMMAR_DETAILS_B11_PART3,
  ...RAW_GRAMMAR_DETAILS_B11_PART4,
  ...RAW_GRAMMAR_DETAILS_B12_PART1,
  ...RAW_GRAMMAR_DETAILS_B12_PART2,
  ...RAW_GRAMMAR_DETAILS_B12_PART3,
  ...RAW_GRAMMAR_DETAILS_B12_PART4,
  ...RAW_GRAMMAR_DETAILS_B21_PART1,
  ...RAW_GRAMMAR_DETAILS_B21_PART2,
  ...RAW_GRAMMAR_DETAILS_B21_PART3,
  ...RAW_GRAMMAR_DETAILS_B21_PART4,
  ...RAW_GRAMMAR_DETAILS_B22_PART1,
  ...RAW_GRAMMAR_DETAILS_B22_PART2,
  ...RAW_GRAMMAR_DETAILS_B22_PART3,
  ...RAW_GRAMMAR_DETAILS_B22_PART4,
  ...RAW_GRAMMAR_DETAILS_C11_PART1,
  ...RAW_GRAMMAR_DETAILS_C11_PART2,
  ...RAW_GRAMMAR_DETAILS_C11_PART3,
  ...RAW_GRAMMAR_DETAILS_C12_PART1,
  ...RAW_GRAMMAR_DETAILS_C12_PART2,
  ...RAW_GRAMMAR_DETAILS_C12_PART3,
];

interface CompiledPatternMatcher {
  pattern: string;
  find: (text: string) => { start: number; end: number; matched: string } | null;
}

function compileMatchers(patterns: string[]): CompiledPatternMatcher[] {
  return patterns
    .map((p) => p.trim())
    .filter(Boolean)
    .map((pattern) => {
      try {
        const re = new RegExp(pattern);
        return {
          pattern,
          find: (text: string) => {
            const m = re.exec(text);
            if (!m || m.index === undefined || !m[0]) return null;
            return { start: m.index, end: m.index + m[0].length, matched: m[0] };
          },
        };
      } catch {
        return {
          pattern,
          find: (text: string) => {
            const idx = text.indexOf(pattern);
            if (idx < 0) return null;
            return { start: idx, end: idx + pattern.length, matched: pattern };
          },
        };
      }
    });
}

function inspectPatternMatches(
  text: string,
  matchers: CompiledPatternMatcher[]
): { hits: number; firstMatch: { start: number; end: number; matched: string } | null } {
  let hits = 0;
  let firstMatch: { start: number; end: number; matched: string } | null = null;
  for (const m of matchers) {
    const found = m.find(text);
    if (found) {
      hits++;
      if (!firstMatch) firstMatch = found;
    }
  }
  return { hits, firstMatch };
}

function resolveLinkedSentences(
  targetId: string,
  unitId: string,
  level: string,
  matchers: CompiledPatternMatcher[]
): { ids: string[]; meta: import('../types/grammarTargetDetail').GrammarSentenceLink[] } {
  const scored = ALL_SENTENCES.map((s) => {
    let score = 0;
    const hasExplicitTargetTag = Boolean(s.grammarTargetIds?.includes(targetId));
    if (hasExplicitTargetTag) score += 110;
    if (s.unitId === unitId) score += 45;
    if (s.level === level) score += 20;
    const jpMatch = inspectPatternMatches(s.japanese, matchers);
    const kanaMatch = jpMatch.hits > 0 ? jpMatch : inspectPatternMatches(s.readingKana, matchers);
    const hits = kanaMatch.hits;
    const firstMatch = kanaMatch.firstMatch;
    if (hits > 0) score += Math.min(95, hits * 36);
    if (s.isAnchor) score += 4;
    const isVerified = hits > 0 && Boolean(firstMatch?.matched);
    // Strongly prioritize genuine verified occurrences ahead of contextual-only unit sentences
    if (isVerified) score += 140;
    return { id: s.id, score, isVerified, firstMatch };
  });

  scored.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  const ids: string[] = [];
  const meta: import('../types/grammarTargetDetail').GrammarSentenceLink[] = [];
  const seen = new Set<string>();
  const desiredCount = scored[4] && scored[4].isVerified ? 5 : 4;
  for (const item of scored) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    ids.push(item.id);
    meta.push({
      sentenceId: item.id,
      verificationStatus: item.isVerified ? 'verified_occurrence' : 'contextual_related',
      matchedForm: item.isVerified ? item.firstMatch?.matched : undefined,
      matchedSpan:
        item.isVerified && item.firstMatch
          ? { start: item.firstMatch.start, end: item.firstMatch.end }
          : undefined,
    });
    if (ids.length >= desiredCount) break;
  }
  return { ids, meta };
}

function resolveLinkedReadingRefs(
  targetId: string,
  unitId: string,
  level: string,
  canonicalForm: string,
  matchers: CompiledPatternMatcher[],
  seedDiscourseEn?: string,
  seedDiscourseKo?: string
): GrammarReadingLink[] {
  const bestPerReading: Array<{
    readingId: string;
    readingTitle: string;
    blockId: string;
    score: number;
    hits: number;
    isVerified: boolean;
    matchedForm?: string;
  }> = [];

  for (const reading of READING_ACADEMY_PASSAGES) {
    if (!reading.blocks || reading.blocks.length === 0) continue;
    let baseScore = 0;
    const hasExplicitTarget = Boolean(reading.grammarTargetIds?.includes(targetId));
    if (hasExplicitTarget) baseScore += 100;
    if (reading.unitId === unitId) baseScore += 50;
    if (reading.level === level) baseScore += 22;

    let bestBlock = reading.blocks[0];
    let bestHits = -1;
    let bestMatchedForm: string | undefined;
    for (const block of reading.blocks) {
      const { hits, firstMatch } = inspectPatternMatches(block.japanese, matchers);
      if (hits > bestHits) {
        bestHits = hits;
        bestBlock = block;
        bestMatchedForm = firstMatch?.matched;
      }
    }

    const isVerified = bestHits > 0 && Boolean(bestMatchedForm);
    const totalScore =
      baseScore + Math.min(120, Math.max(0, bestHits) * 42) + (isVerified ? 140 : 0);
    bestPerReading.push({
      readingId: reading.id,
      readingTitle: reading.title,
      blockId: bestBlock.id,
      score: totalScore,
      hits: Math.max(0, bestHits),
      isVerified,
      matchedForm: bestMatchedForm,
    });
  }

  bestPerReading.sort((a, b) => b.score - a.score || a.readingId.localeCompare(b.readingId));
  const selected = bestPerReading.slice(0, 2);

  return selected.map((entry, idx) => ({
    readingId: entry.readingId,
    blockId: entry.blockId,
    verificationStatus: entry.isVerified ? 'verified_occurrence' : 'contextual_related',
    matchedForm: entry.matchedForm,
    discourseNoteEn: entry.isVerified
      ? idx === 0 && seedDiscourseEn?.trim()
        ? seedDiscourseEn.trim()
        : `Verified occurrence: observe how ${canonicalForm} (${targetId}) functions in ${level} discourse inside "${entry.readingTitle}".`
      : `Related ${level} reading context ("${entry.readingTitle}") from the same unit/course progression; see the verified grammar-local example for an exact target pattern.`,
    discourseNoteKo: entry.isVerified
      ? idx === 0 && seedDiscourseKo?.trim()
        ? seedDiscourseKo.trim()
        : `검증된 출현 예: 「${entry.readingTitle}」 지문 속에서 ${canonicalForm}(${targetId}) 표현이 ${level} 담화에 쓰이는 방식을 확인하세요.`
      : `관련 ${level} 독해 문맥(「${entry.readingTitle}」)입니다. 정확한 목표 구문 예시는 아래 문법 전용 예문을 함께 확인하세요.`,
  }));
}

import generated from './links.generated.json'
type Entry = ReturnType<typeof resolveLinkedSentences> & {refs:ReturnType<typeof resolveLinkedReadingRefs>}
const links = generated as unknown as Record<string,Entry>
function compileGrammarTargetDetails(): {
  list: GrammarTargetDetail[];
  byId: Record<string, GrammarTargetDetail>;
  rawDuplicates: string[];
  rawUnknownIds: string[];
} {
  const rawDuplicates: string[] = [];
  const rawUnknownIds: string[] = [];
  const seen = new Set<string>();
  const seedById = new Map<string, RawGrammarTargetSeed>();

  for (const seed of ALL_RAW_GRAMMAR_SEEDS) {
    if (seen.has(seed.id)) {
      rawDuplicates.push(seed.id);
    }
    seen.add(seed.id);
    if (!GRAMMAR_TARGETS_BY_ID[seed.id]) {
      rawUnknownIds.push(seed.id);
    }
    seedById.set(seed.id, seed);
  }

  const list: GrammarTargetDetail[] = [];
  const byId: Record<string, GrammarTargetDetail> = {};

  for (const inv of GRAMMAR_TARGET_INVENTORY) {
    const seed = seedById.get(inv.id);
    if (!seed) continue;

    const matchers = compileMatchers(seed.matchPatterns);
    const prepared = typeof window !== 'undefined' ? links[inv.id] : undefined
    const { ids: linkedSentenceIds, meta: linkedSentenceMeta } = prepared ?? resolveLinkedSentences(
      inv.id,
      inv.unitId,
      inv.level,
      matchers
    );
    const linkedReadingRefs = prepared?.refs ?? resolveLinkedReadingRefs(
      inv.id,
      inv.unitId,
      inv.level,
      inv.canonicalForm,
      matchers,
      seed.discourseNoteEn,
      seed.discourseNoteKo
    );

    const verifiedCount = linkedSentenceMeta.filter(
      (m) => m.verificationStatus === 'verified_occurrence'
    ).length;

    const grammarLocalExamples: import('../types/grammarTargetDetail').GrammarLocalExample[] = [
      {
        id: `${inv.id}-local-1`,
        japanese: seed.independentApplication.modelAnswerJa,
        readingKana: seed.independentApplication.modelAnswerReading,
        english: seed.independentApplication.modelAnswerEn,
        korean: seed.independentApplication.modelAnswerKo,
        matchedForm: inspectPatternMatches(seed.independentApplication.modelAnswerJa, matchers)
          .firstMatch?.matched,
        verificationStatus: 'grammar_local_example',
        source: 'grammar_detail_local',
      },
    ];

    if (verifiedCount < 2 && seed.commonMistake.correctedJa !== seed.independentApplication.modelAnswerJa) {
      grammarLocalExamples.push({
        id: `${inv.id}-local-2`,
        japanese: seed.commonMistake.correctedJa,
        readingKana: seed.commonMistake.correctedJa,
        english: seed.commonMistake.explanationEn,
        korean: seed.commonMistake.explanationKo,
        matchedForm: inspectPatternMatches(seed.commonMistake.correctedJa, matchers).firstMatch
          ?.matched,
        verificationStatus: 'grammar_local_example',
        source: 'grammar_detail_local',
      });
    }

    const detail: GrammarTargetDetail = {
      id: inv.id,
      unitId: inv.unitId,
      lessonId: `gram-${inv.unitId}`,
      level: inv.level,
      canonicalForm: inv.canonicalForm,
      refinedFocusLabel: seed.refinedFocusLabel,
      meaningEn: seed.meaningEn,
      meaningKo: seed.meaningKo,
      formationRuleEn: seed.formationRuleEn,
      formationRuleKo: seed.formationRuleKo,
      attachmentRules: seed.attachmentRules,
      conjugationApplicable: seed.conjugationApplicable,
      conjugationNotesEn: seed.conjugationNotesEn,
      conjugationNotesKo: seed.conjugationNotesKo,
      conjugationDojoForm: seed.conjugationDojoForm,
      semanticRestrictionsEn: seed.semanticRestrictionsEn,
      semanticRestrictionsKo: seed.semanticRestrictionsKo,
      pragmaticRestrictionsEn: seed.pragmaticRestrictionsEn,
      pragmaticRestrictionsKo: seed.pragmaticRestrictionsKo,
      registerEn: seed.registerEn,
      registerKo: seed.registerKo,
      contrastiveNoteEn: seed.contrastiveNoteEn,
      contrastiveNoteKo: seed.contrastiveNoteKo,
      contrastedWithIds: seed.contrastedWithIds,
      commonMistake: seed.commonMistake,
      koreanBridge: {
        tier: inv.koreanBridgeTier,
        ...seed.koreanBridge,
      },
      prerequisiteTargetIds: seed.prerequisiteTargetIds,
      linkedSentenceIds,
      linkedSentenceMeta,
      grammarLocalExamples,
      linkedReadingRefs,
      guidedPractice: seed.guidedPractice.map((gp, idx) => ({
        id: `${inv.id}-gp-${idx + 1}`,
        ...gp,
      })),
      independentApplication: {
        id: `${inv.id}-app`,
        ...seed.independentApplication,
      },
      provenance: 'bunsho_25_authored',
      editorialReviewMethod: 'model_assisted_structural_and_editorial_review',
    };

    list.push(detail);
    byId[detail.id] = detail;
  }

  return { list, byId, rawDuplicates, rawUnknownIds };
}

const COMPILED = compileGrammarTargetDetails();

export const GRAMMAR_TARGET_DETAILS_LIST: GrammarTargetDetail[] = COMPILED.list;
export const GRAMMAR_TARGET_DETAILS: Record<string, GrammarTargetDetail> = COMPILED.byId;
export const RAW_GRAMMAR_DETAIL_DUPLICATES: string[] = COMPILED.rawDuplicates;
export const RAW_GRAMMAR_DETAIL_UNKNOWN_IDS: string[] = COMPILED.rawUnknownIds;

export function getGrammarTargetDetail(targetId: string): GrammarTargetDetail | undefined {
  return GRAMMAR_TARGET_DETAILS[targetId];
}

export function getGrammarTargetDetailsForUnit(unitId: string): GrammarTargetDetail[] {
  return GRAMMAR_TARGET_DETAILS_LIST.filter((d) => d.unitId === unitId);
}

export function getGrammarTargetDetailsForLesson(lessonId: string): GrammarTargetDetail[] {
  return GRAMMAR_TARGET_DETAILS_LIST.filter((d) => d.lessonId === lessonId);
}

function hasHangul(text?: string): boolean {
  return Boolean(text && /[\uAC00-\uD7A3]/.test(text));
}

function hasPlaceholder(text?: string): boolean {
  return Boolean(text && /\b(TODO|TBD|FIXME|placeholder|untranslated)\b/i.test(text));
}

function normalizeJaForOverlap(text: string): string {
  return text
    .replace(/\{([^|{}]+)\|[^|{}]+\}/g, '$1')
    .replace(/[\s　「」『』【】（）()・、。！？!?.,:;\-—]/g, '')
    .trim();
}

export interface GrammarTargetValidationOptions {
  heldOutClosedTexts?: string[];
  heldOutOpenTexts?: string[];
  checkRawCompileDuplicates?: boolean;
}

export interface GrammarTargetValidationResult {
  valid: boolean;
  totalTargets: number;
  completeTargets: number;
  errors: string[];
  cyclePath?: string[];
}

export function classifyGrammarTargetInstructionalStatus(
  detail: GrammarTargetDetail | undefined,
  hasUnitLesson: boolean
): GrammarInstructionalStatus {
  if (!hasUnitLesson) return 'MISSING';
  if (!detail) return 'CATALOG_ONLY';

  const hasCoreInstruction =
    Boolean(detail.meaningEn?.trim()) &&
    hasHangul(detail.meaningKo) &&
    Boolean(detail.formationRuleEn?.trim()) &&
    hasHangul(detail.formationRuleKo) &&
    detail.attachmentRules.length > 0 &&
    Boolean(detail.semanticRestrictionsEn?.trim()) &&
    hasHangul(detail.semanticRestrictionsKo) &&
    Boolean(detail.pragmaticRestrictionsEn?.trim()) &&
    hasHangul(detail.pragmaticRestrictionsKo) &&
    Boolean(detail.registerEn?.trim()) &&
    hasHangul(detail.registerKo) &&
    Boolean(detail.contrastiveNoteEn?.trim()) &&
    hasHangul(detail.contrastiveNoteKo) &&
    Boolean(detail.commonMistake?.incorrectJa?.trim()) &&
    Boolean(detail.commonMistake?.correctedJa?.trim()) &&
    hasHangul(detail.commonMistake?.explanationKo) &&
    hasHangul(detail.koreanBridge?.patternKo) &&
    hasHangul(detail.koreanBridge?.comparisonKo) &&
    hasHangul(detail.koreanBridge?.falseFriendWarningKo);

  const hasVerifiedExamples =
    detail.linkedSentenceIds.length >= 3 &&
    detail.linkedSentenceIds.every((sid) => Boolean(SENTENCES_BY_ID[sid])) &&
    detail.linkedReadingRefs.length >= 1 &&
    detail.linkedReadingRefs.every((ref) => {
      const r = READINGS_BY_ID[ref.readingId];
      return Boolean(r && r.blocks.some((b) => b.id === ref.blockId));
    });

  const hasGuidedPractice =
    detail.guidedPractice.length >= 1 &&
    detail.guidedPractice.every(
      (gp) =>
        Boolean(gp.promptEn?.trim()) &&
        hasHangul(gp.promptKo) &&
        gp.options.length >= 3 &&
        Number.isInteger(gp.correctIndex) &&
        gp.correctIndex >= 0 &&
        gp.correctIndex < gp.options.length &&
        Boolean(gp.hintEn?.trim()) &&
        hasHangul(gp.hintKo) &&
        Boolean(gp.explanationEn?.trim()) &&
        hasHangul(gp.explanationKo)
    );

  const app = detail.independentApplication;
  const hasIndependentApplication = Boolean(
    app &&
      app.scenarioEn?.trim() &&
      hasHangul(app.scenarioKo) &&
      app.taskPromptEn?.trim() &&
      hasHangul(app.taskPromptKo) &&
      app.targetConstraint?.trim() &&
      app.modelAnswerJa?.trim() &&
      app.modelAnswerReading?.trim() &&
      app.modelAnswerEn?.trim() &&
      hasHangul(app.modelAnswerKo) &&
      app.acceptableVariations.length >= 1 &&
      app.rubricCriteriaEn.length >= 2 &&
      app.rubricCriteriaKo.length >= 2 &&
      app.rubricCriteriaKo.every((r) => hasHangul(r))
  );

  if (!hasCoreInstruction && hasVerifiedExamples) return 'EXAMPLE_ONLY';
  if (!hasCoreInstruction) return 'PARTIAL_INSTRUCTION';
  if (!hasGuidedPractice) return 'TAUGHT';
  if (!hasIndependentApplication) return 'PRACTICED';
  if (!hasVerifiedExamples) return 'APPLICATION_READY';
  return 'COMPLETE';
}

export function validateGrammarTargetDetails(
  detailsList: GrammarTargetDetail[] = GRAMMAR_TARGET_DETAILS_LIST,
  options: GrammarTargetValidationOptions = {}
): GrammarTargetValidationResult {
  const errors: string[] = [];

  if (options.checkRawCompileDuplicates !== false && detailsList === GRAMMAR_TARGET_DETAILS_LIST) {
    for (const dup of RAW_GRAMMAR_DETAIL_DUPLICATES) {
      errors.push(`Duplicate raw grammar target seed ID: ${dup}`);
    }
    for (const unk of RAW_GRAMMAR_DETAIL_UNKNOWN_IDS) {
      errors.push(`Unknown raw grammar target seed ID outside G001-G420: ${unk}`);
    }
  }

  const seenIds = new Set<string>();
  const byId = new Map<string, GrammarTargetDetail>();

  for (const d of detailsList) {
    if (seenIds.has(d.id)) {
      errors.push(`Duplicate grammar target detail ID: ${d.id}`);
    }
    seenIds.add(d.id);
    byId.set(d.id, d);

    const inv = GRAMMAR_TARGETS_BY_ID[d.id];
    if (!inv) {
      errors.push(`${d.id}: Not found in canonical GRAMMAR_TARGET_INVENTORY (G001-G420)`);
      continue;
    }

    if (d.unitId !== inv.unitId) {
      errors.push(`${d.id}: unitId mismatch (${d.unitId} !== ${inv.unitId})`);
    }
    if (d.lessonId !== `gram-${inv.unitId}`) {
      errors.push(`${d.id}: lessonId mismatch (${d.lessonId} !== gram-${inv.unitId})`);
    }
    if (d.level !== inv.level) {
      errors.push(`${d.id}: level mismatch (${d.level} !== ${inv.level})`);
    }
    if (d.canonicalForm !== inv.canonicalForm) {
      errors.push(`${d.id}: canonicalForm mismatch (${d.canonicalForm} !== ${inv.canonicalForm})`);
    }

    const requireEnKo = (label: string, en?: string, ko?: string) => {
      if (!en || !en.trim()) errors.push(`${d.id}: Missing ${label} EN`);
      if (!ko || !ko.trim()) errors.push(`${d.id}: Missing ${label} KO`);
      else if (!hasHangul(ko)) errors.push(`${d.id}: ${label} KO lacks Hangul characters`);
      if (hasPlaceholder(en) || hasPlaceholder(ko)) {
        errors.push(`${d.id}: Placeholder text detected in ${label}`);
      }
    };

    if (!d.refinedFocusLabel?.trim()) errors.push(`${d.id}: Missing refinedFocusLabel`);
    requireEnKo('meaning', d.meaningEn, d.meaningKo);
    requireEnKo('formationRule', d.formationRuleEn, d.formationRuleKo);
    requireEnKo('semanticRestrictions', d.semanticRestrictionsEn, d.semanticRestrictionsKo);
    requireEnKo('pragmaticRestrictions', d.pragmaticRestrictionsEn, d.pragmaticRestrictionsKo);
    requireEnKo('register', d.registerEn, d.registerKo);
    requireEnKo('contrastiveNote', d.contrastiveNoteEn, d.contrastiveNoteKo);

    if (!d.attachmentRules || d.attachmentRules.length === 0) {
      errors.push(`${d.id}: attachmentRules must contain at least 1 entry`);
    }

    if (d.conjugationApplicable) {
      requireEnKo('conjugationNotes', d.conjugationNotesEn, d.conjugationNotesKo);
      if (d.conjugationDojoForm && !VALID_CONJUGATION_DOJO_FORMS.has(d.conjugationDojoForm)) {
        errors.push(`${d.id}: Invalid conjugationDojoForm "${d.conjugationDojoForm}"`);
      }
    }

    if (!d.commonMistake?.incorrectJa?.trim() || !d.commonMistake?.correctedJa?.trim()) {
      errors.push(`${d.id}: commonMistake requires both incorrectJa and correctedJa`);
    }
    requireEnKo(
      'commonMistake.explanation',
      d.commonMistake?.explanationEn,
      d.commonMistake?.explanationKo
    );

    if (!d.koreanBridge?.patternKo?.trim() || !hasHangul(d.koreanBridge?.patternKo)) {
      errors.push(`${d.id}: koreanBridge.patternKo must contain Hangul`);
    }
    requireEnKo(
      'koreanBridge.comparison',
      d.koreanBridge?.comparisonEn,
      d.koreanBridge?.comparisonKo
    );
    requireEnKo(
      'koreanBridge.falseFriendWarning',
      d.koreanBridge?.falseFriendWarningEn,
      d.koreanBridge?.falseFriendWarningKo
    );

    for (const preId of d.prerequisiteTargetIds || []) {
      if (!GRAMMAR_TARGETS_BY_ID[preId]) {
        errors.push(`${d.id}: Invalid prerequisiteTargetId "${preId}"`);
      }
      if (preId === d.id) {
        errors.push(`${d.id}: Self-referential prerequisiteTargetId "${preId}"`);
      }
    }

    for (const conId of d.contrastedWithIds || []) {
      if (!GRAMMAR_TARGETS_BY_ID[conId]) {
        errors.push(`${d.id}: Invalid contrastedWithId "${conId}"`);
      }
      if (conId === d.id) {
        errors.push(`${d.id}: Self-referential contrastedWithId "${conId}"`);
      }
    }

    if (!d.linkedSentenceIds || d.linkedSentenceIds.length < 3) {
      errors.push(`${d.id}: linkedSentenceIds must have at least 3 verified canonical sentence IDs`);
    } else {
      const sSeen = new Set<string>();
      for (const sid of d.linkedSentenceIds) {
        if (sSeen.has(sid)) errors.push(`${d.id}: Duplicate linkedSentenceId "${sid}"`);
        sSeen.add(sid);
        if (!SENTENCES_BY_ID[sid]) {
          errors.push(`${d.id}: Invalid linkedSentenceId "${sid}" (not in 5,420 sentence corpus)`);
        }
      }
    }

    if (!d.linkedReadingRefs || d.linkedReadingRefs.length < 1) {
      errors.push(`${d.id}: linkedReadingRefs must have at least 1 verified reading link`);
    } else {
      for (const ref of d.linkedReadingRefs) {
        const reading = READINGS_BY_ID[ref.readingId];
        if (!reading) {
          errors.push(`${d.id}: Invalid linkedReadingRef readingId "${ref.readingId}"`);
        } else if (!reading.blocks.some((b) => b.id === ref.blockId)) {
          errors.push(
            `${d.id}: Invalid linkedReadingRef blockId "${ref.blockId}" in reading "${ref.readingId}"`
          );
        }
        requireEnKo(`linkedReadingRef(${ref.readingId}).discourseNote`, ref.discourseNoteEn, ref.discourseNoteKo);
      }
    }

    if (!d.guidedPractice || d.guidedPractice.length < 1) {
      errors.push(`${d.id}: guidedPractice must have at least 1 exercise`);
    } else {
      for (const gp of d.guidedPractice) {
        requireEnKo(`guidedPractice(${gp.id}).prompt`, gp.promptEn, gp.promptKo);
        requireEnKo(`guidedPractice(${gp.id}).hint`, gp.hintEn, gp.hintKo);
        requireEnKo(`guidedPractice(${gp.id}).explanation`, gp.explanationEn, gp.explanationKo);
        if (!gp.options || gp.options.length < 3) {
          errors.push(`${d.id}: guidedPractice(${gp.id}) must have at least 3 options`);
        } else if (
          !Number.isInteger(gp.correctIndex) ||
          gp.correctIndex < 0 ||
          gp.correctIndex >= gp.options.length
        ) {
          errors.push(`${d.id}: guidedPractice(${gp.id}) has invalid correctIndex ${gp.correctIndex}`);
        }
      }
    }

    const app = d.independentApplication;
    if (!app) {
      errors.push(`${d.id}: Missing independentApplication`);
    } else {
      requireEnKo('independentApplication.scenario', app.scenarioEn, app.scenarioKo);
      requireEnKo('independentApplication.taskPrompt', app.taskPromptEn, app.taskPromptKo);
      if (!app.targetConstraint?.trim()) {
        errors.push(`${d.id}: Missing independentApplication.targetConstraint`);
      }
      if (!app.modelAnswerJa?.trim() || !app.modelAnswerReading?.trim()) {
        errors.push(`${d.id}: Missing independentApplication modelAnswerJa or modelAnswerReading`);
      }
      requireEnKo('independentApplication.modelAnswer', app.modelAnswerEn, app.modelAnswerKo);
      if (!app.acceptableVariations || app.acceptableVariations.length < 1) {
        errors.push(`${d.id}: independentApplication.acceptableVariations must have at least 1 item`);
      }
      if (!app.rubricCriteriaEn || app.rubricCriteriaEn.length < 2) {
        errors.push(`${d.id}: independentApplication.rubricCriteriaEn must have at least 2 criteria`);
      }
      if (
        !app.rubricCriteriaKo ||
        app.rubricCriteriaKo.length < 2 ||
        app.rubricCriteriaKo.some((c) => !hasHangul(c))
      ) {
        errors.push(
          `${d.id}: independentApplication.rubricCriteriaKo must have at least 2 Hangul criteria`
        );
      }
    }
  }

  // Exact G001-G420 coverage check
  for (const inv of GRAMMAR_TARGET_INVENTORY) {
    if (!byId.has(inv.id)) {
      errors.push(`Missing grammar target detail for canonical inventory ID: ${inv.id}`);
    }
  }

  // DFS 3-color cycle detection on prerequisiteTargetIds
  const color = new Map<string, 0 | 1 | 2>();
  const stack: string[] = [];
  let cyclePath: string[] | undefined;

  const dfs = (nodeId: string): boolean => {
    color.set(nodeId, 1);
    stack.push(nodeId);
    const detail = byId.get(nodeId);
    for (const preId of detail?.prerequisiteTargetIds || []) {
      if (!byId.has(preId)) continue;
      const state = color.get(preId) || 0;
      if (state === 1) {
        const idx = stack.indexOf(preId);
        cyclePath = [...stack.slice(idx), preId];
        return true;
      }
      if (state === 0 && dfs(preId)) {
        return true;
      }
    }
    stack.pop();
    color.set(nodeId, 2);
    return false;
  };

  for (const id of byId.keys()) {
    if ((color.get(id) || 0) === 0 && dfs(id)) {
      errors.push(`Prerequisite cycle detected: ${cyclePath?.join(' -> ')}`);
      break;
    }
  }

  // Optional held-out contamination check against closed items & open tasks
  const closedNormSet = new Set(
    (options.heldOutClosedTexts || [])
      .map((t) => normalizeJaForOverlap(t))
      .filter((t) => t.length >= 8)
  );
  const openNormSet = new Set(
    (options.heldOutOpenTexts || [])
      .map((t) => normalizeJaForOverlap(t))
      .filter((t) => t.length >= 8)
  );

  if (closedNormSet.size > 0 || openNormSet.size > 0) {
    for (const d of detailsList) {
      const candidateFields: Array<{ label: string; text: string }> = [];
      for (const gp of d.guidedPractice || []) {
        candidateFields.push({ label: `${gp.id}.promptEn`, text: gp.promptEn });
        gp.options.forEach((o, i) =>
          candidateFields.push({ label: `${gp.id}.options[${i}]`, text: o })
        );
      }
      if (d.independentApplication) {
        candidateFields.push({
          label: `${d.independentApplication.id}.modelAnswerJa`,
          text: d.independentApplication.modelAnswerJa,
        });
        d.independentApplication.acceptableVariations.forEach((v, i) =>
          candidateFields.push({
            label: `${d.independentApplication.id}.acceptableVariations[${i}]`,
            text: v,
          })
        );
      }

      for (const field of candidateFields) {
        const norm = normalizeJaForOverlap(field.text);
        if (norm.length < 8) continue;
        if (closedNormSet.has(norm)) {
          errors.push(
            `${d.id}: Held-out CLOSED assessment contamination detected in ${field.label}`
          );
        }
        if (openNormSet.has(norm)) {
          errors.push(
            `${d.id}: Held-out OPEN assessment contamination detected in ${field.label}`
          );
        }
      }
    }
  }

  const completeTargets = detailsList.filter(
    (d) => classifyGrammarTargetInstructionalStatus(d, true) === 'COMPLETE'
  ).length;

  return {
    valid: errors.length === 0 && detailsList.length === GRAMMAR_TARGET_INVENTORY.length,
    totalTargets: detailsList.length,
    completeTargets,
    errors,
    cyclePath,
  };
}
