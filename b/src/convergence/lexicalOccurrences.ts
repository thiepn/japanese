/**
 * Bunshō Pre-Convergence Lexical Occurrence Inventory & Resolution Engine (P05 §3, §4, §13)
 *
 * Extracts UTF-16-offset-validated lexical occurrences from Bunshō's ordinary-learning
 * corpora (canonical sentences, graded readings, unit dialogues, interactive dialogues)
 * using existing ruby segments, kana readings, vocabTags, and grammatical references.
 *
 * - Strictly excludes protected held-out assessments (§10).
 * - Consumes the exact frozen `SharedLexicalLookupPort` (`src/convergence/sharedContract.ts`).
 * - Never fabricates canonical Kotoba lexeme IDs, contextual sense indices, or glosses.
 * - Explicitly distinguishes all seven resolution states without classifying every
 *   `found` match as confirmed.
 */

import { UNIT_DIALOGUES, type UnitDialogueStory } from '../data/dialogues';
import { READING_ACADEMY_PASSAGES, type ReadingPassage } from '../data/readings';
import { ALL_SENTENCES } from '../data/sentences';
import {
  INTERACTIVE_DIALOGUE_SCENARIOS,
  type InteractiveDialogueScenario,
} from '../data/supplementaryPractice';
import type { LevelId, RubySegment, SentenceItem } from '../types/curriculum';
import { CONJUGATION_ADJECTIVE_BANK, CONJUGATION_VERB_BANK } from '../utils/conjugation';
import { A1_KANJI_DICTIONARY, PARTICLE_REFERENCE } from '../utils/linguistics';
import {
  BUNSHO_CONTENT_VERSION,
  type EntityRef,
  type UiLanguage,
} from './contract';
import { normalizeSharedLexicalResult, toSharedEntityRef } from './sharedAdapters';
import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
  type EntityRef as SharedEntityRef,
  type LexicalCandidate as SharedLexicalCandidate,
  type LexicalLookupPort as SharedLexicalLookupPort,
  type LexicalSenseRef as SharedLexicalSenseRef,
} from './sharedContract';

/**
 * §4: Granular seven-state lexical resolution classification.
 * Only `confirmed-sense` and `confirmed-identity` are confirmed; `unique-candidate`
 * is deliberately NOT classified as confirmed without supporting confirmation.
 */
export type LexicalResolutionStatus =
  | 'confirmed-sense'
  | 'confirmed-identity'
  | 'unique-candidate'
  | 'multiple-candidates'
  | 'unavailable'
  | 'restricted'
  | 'unresolved';

export interface LexicalOccurrenceRecord {
  occurrenceId: string;
  sourceEntity: EntityRef;
  sharedSourceEntity: SharedEntityRef;
  originalText: string;
  startOffset: number;
  endOffset: number;
  surface: string;
  reading?: string;
  dictionaryFormCandidate?: string;
  context: {
    unitId?: string;
    level?: LevelId;
    grammarTargetIds?: string[];
    vocabTags?: string[];
    blockId?: string;
    lineIndex?: number;
  };
  existingExplanation?: string;
  resolutionStatus: LexicalResolutionStatus;
  /** True ONLY for `confirmed-sense` and `confirmed-identity` — NEVER for `unique-candidate`. */
  isConfirmed: boolean;
  /** Preserved when a single candidate was returned (confirmed or unique form candidate). */
  resolvedCandidate?: SharedLexicalCandidate;
  /** Preserved contextual sense reference ONLY when explicitly confirmed by Kotoba (`contentVersion` + `senseKind`). */
  confirmedSenseRef?: SharedLexicalSenseRef;
  /** Preserved nested candidate groups when `ambiguous` was returned. */
  candidateGroups?: SharedLexicalCandidate[][];
  /** Flattened candidates when multiple candidates exist. */
  candidates?: SharedLexicalCandidate[];
  /** Optional pack name reported when `unavailable`. */
  requiredPack?: string;
}

export interface LexicalOccurrenceValidationResult {
  valid: boolean;
  error?: string;
}

export interface LexicalResolutionSummary {
  total: number;
  confirmedSense: number;
  confirmedIdentity: number;
  /** Sum of `confirmedSense + confirmedIdentity` (excludes `uniqueCandidate`). */
  confirmedTotal: number;
  uniqueCandidate: number;
  multipleCandidates: number;
  unavailable: number;
  restricted: number;
  unresolved: number;
  occurrences: LexicalOccurrenceRecord[];
}

export interface UnresolvedLexicalOccurrencesExport {
  unifiedContractVersion: typeof UNIFIED_CONTRACT_VERSION;
  premergeProfileVersion: typeof PREMERGE_PROFILE_VERSION;
  sourceApp: 'bunsho';
  contentVersion: typeof BUNSHO_CONTENT_VERSION;
  exportedAt: string;
  protectedAssessmentsExcluded: true;
  totalInspected: number;
  confirmedSenseCount: number;
  confirmedIdentityCount: number;
  uniqueCandidateCount: number;
  multipleCandidatesCount: number;
  unavailableCount: number;
  restrictedCount: number;
  unresolvedCount: number;
  corpusBreakdown: {
    sentences: number;
    readings: number;
    unitDialogues: number;
    interactiveDialogues: number;
  };
  notes: string;
  items: LexicalOccurrenceRecord[];
}

// Fast lookup maps for conservative local dictionary-form hints & existing glosses
const KNOWN_DICT_FORMS_BY_STEM = (() => {
  const map = new Map<string, string>();
  for (const v of CONJUGATION_VERB_BANK) {
    map.set(v.dictionary, v.dictionary);
    if (v.dictionary.length >= 2) {
      map.set(v.dictionary.slice(0, -1), v.dictionary);
    }
  }
  for (const a of CONJUGATION_ADJECTIVE_BANK) {
    map.set(a.dictionary, a.dictionary);
    if (a.dictionary.length >= 2) {
      map.set(a.dictionary.slice(0, -1), a.dictionary);
    }
  }
  return map;
})();

const PUNCTUATION_ONLY = /^[\s\u3000。、！？「」『』（）()・…〜―,.!?\-:;]+$/;
const HAS_KANJI_OR_KATAKANA = /[\u4E00-\u9FFF\u30A0-\u30FF]/;

/**
 * Validates exact UTF-16 offset integrity against the original Japanese string.
 */
export function validateLexicalOccurrence(
  occ: LexicalOccurrenceRecord
): LexicalOccurrenceValidationResult {
  if (!occ.surface || occ.surface.length === 0) {
    return { valid: false, error: 'Occurrence surface must be non-empty.' };
  }
  if (
    !Number.isInteger(occ.startOffset) ||
    !Number.isInteger(occ.endOffset) ||
    occ.startOffset < 0 ||
    occ.endOffset <= occ.startOffset ||
    occ.endOffset > occ.originalText.length
  ) {
    return {
      valid: false,
      error: `Invalid UTF-16 offset range [${occ.startOffset}, ${occ.endOffset}) for text length ${occ.originalText.length}.`,
    };
  }
  const actualSlice = occ.originalText.slice(occ.startOffset, occ.endOffset);
  if (actualSlice !== occ.surface) {
    return {
      valid: false,
      error: `Offset slice "${actualSlice}" does not match surface "${occ.surface}".`,
    };
  }
  return { valid: true };
}

function deriveLocalExplanation(surface: string): string | undefined {
  const particle = PARTICLE_REFERENCE[surface];
  if (particle) {
    return `${particle.roleTitle}: ${particle.explanation}`;
  }
  const kanjiHints: string[] = [];
  for (const ch of Array.from(surface)) {
    const meta = A1_KANJI_DICTIONARY[ch];
    if (meta) {
      kanjiHints.push(`${ch} (${meta.coreMeaning})`);
    }
  }
  return kanjiHints.length > 0 ? kanjiHints.join('; ') : undefined;
}

function deriveDictionaryFormCandidate(
  surface: string,
  vocabTags?: string[]
): string | undefined {
  if (KNOWN_DICT_FORMS_BY_STEM.has(surface)) {
    return KNOWN_DICT_FORMS_BY_STEM.get(surface);
  }
  if (surface.length >= 2 && KNOWN_DICT_FORMS_BY_STEM.has(surface.slice(0, -1))) {
    return KNOWN_DICT_FORMS_BY_STEM.get(surface.slice(0, -1));
  }
  if (vocabTags && vocabTags.length > 0) {
    const exact = vocabTags.find((tag) => tag === surface || tag.startsWith(surface));
    if (exact) return exact;
  }
  return undefined;
}

function extractFromSegments(params: {
  sourceEntity: EntityRef;
  originalText: string;
  segments: RubySegment[];
  idPrefix: string;
  context: LexicalOccurrenceRecord['context'];
}): LexicalOccurrenceRecord[] {
  const out: LexicalOccurrenceRecord[] = [];
  const sharedSourceEntity = toSharedEntityRef(params.sourceEntity);
  let cursor = 0;
  let occIdx = 0;

  for (const seg of params.segments) {
    const segText = seg.text;
    if (!segText) continue;

    // Locate segment verbatim from current UTF-16 cursor in originalText
    const foundAt = params.originalText.indexOf(segText, cursor);
    if (foundAt === -1) {
      continue;
    }
    const segEnd = foundAt + segText.length;
    cursor = segEnd;

    if (PUNCTUATION_ONLY.test(segText)) {
      continue;
    }

    // 1. Ruby-annotated kanji/word segment or katakana loanword segment
    if (seg.reading || HAS_KANJI_OR_KATAKANA.test(segText)) {
      const cleaned = segText.replace(/^[\s\u3000「『（(]+|[\s\u3000」』）)。、！？]+$/g, '');
      if (cleaned.length > 0 && !PUNCTUATION_ONLY.test(cleaned)) {
        const innerOffset = segText.indexOf(cleaned);
        const startOffset = foundAt + innerOffset;
        const endOffset = startOffset + cleaned.length;
        const candidate: LexicalOccurrenceRecord = {
          occurrenceId: `${params.idPrefix}:occ-${++occIdx}`,
          sourceEntity: params.sourceEntity,
          sharedSourceEntity,
          originalText: params.originalText,
          startOffset,
          endOffset,
          surface: cleaned,
          reading: seg.reading,
          dictionaryFormCandidate: deriveDictionaryFormCandidate(cleaned, params.context.vocabTags),
          context: { ...params.context },
          existingExplanation: deriveLocalExplanation(cleaned),
          resolutionStatus: 'unresolved',
          isConfirmed: false,
        };
        if (validateLexicalOccurrence(candidate).valid) {
          out.push(candidate);
        }
      }
    }
  }

  return out;
}

export function extractSentenceLexicalOccurrences(
  sentence: SentenceItem
): LexicalOccurrenceRecord[] {
  const sourceEntity: EntityRef = {
    domain: 'sentence',
    kind: 'sentence',
    id: sentence.id,
  };
  return extractFromSegments({
    sourceEntity,
    originalText: sentence.japanese,
    segments: sentence.segments,
    idPrefix: `sentence:${sentence.id}`,
    context: {
      unitId: sentence.unitId,
      level: sentence.level,
      grammarTargetIds: sentence.grammarTargetIds ? [...sentence.grammarTargetIds] : undefined,
      vocabTags: sentence.vocabTags ? [...sentence.vocabTags] : undefined,
    },
  });
}

export function extractReadingLexicalOccurrences(
  passage: ReadingPassage
): LexicalOccurrenceRecord[] {
  const results: LexicalOccurrenceRecord[] = [];
  for (const block of passage.blocks) {
    const sourceEntity: EntityRef = {
      domain: 'reading',
      kind: 'reading',
      id: passage.id,
      subId: block.id,
    };
    results.push(
      ...extractFromSegments({
        sourceEntity,
        originalText: block.japanese,
        segments: block.segments,
        idPrefix: `reading:${passage.id}:${block.id}`,
        context: {
          unitId: passage.unitId,
          level: passage.level,
          blockId: block.id,
        },
      })
    );
  }
  return results;
}

export function extractUnitDialogueLexicalOccurrences(
  dialogue: UnitDialogueStory
): LexicalOccurrenceRecord[] {
  const results: LexicalOccurrenceRecord[] = [];
  dialogue.lines.forEach((line, idx) => {
    const sourceEntity: EntityRef = {
      domain: 'expression',
      kind: 'expression',
      id: dialogue.unitId,
      subId: `line-${idx}`,
    };
    results.push(
      ...extractFromSegments({
        sourceEntity,
        originalText: line.japanese,
        segments: line.segments,
        idPrefix: `dialogue:${dialogue.unitId}:l${idx}`,
        context: {
          unitId: dialogue.unitId,
          level: dialogue.level,
          lineIndex: idx,
        },
      })
    );
  });
  return results;
}

export function extractInteractiveDialogueLexicalOccurrences(
  scenario: InteractiveDialogueScenario
): LexicalOccurrenceRecord[] {
  const results: LexicalOccurrenceRecord[] = [];
  scenario.turns.forEach((turn, idx) => {
    const text = turn.japanese || turn.modelAnswerJa;
    if (!text) return;
    // Extract contiguous kanji/katakana runs with exact UTF-16 offsets when ruby segments aren't pre-split
    const regex = /[\u4E00-\u9FFF\u30A0-\u30FF]{1,12}/g;
    let match: RegExpExecArray | null;
    let occIdx = 0;
    while ((match = regex.exec(text)) !== null) {
      const surface = match[0];
      const startOffset = match.index;
      const endOffset = startOffset + surface.length;
      const sourceEntity: EntityRef = {
        domain: 'expression',
        kind: 'expression',
        id: scenario.id,
        subId: turn.id,
      };
      const record: LexicalOccurrenceRecord = {
        occurrenceId: `idlg:${scenario.id}:${turn.id}:occ-${++occIdx}`,
        sourceEntity,
        sharedSourceEntity: toSharedEntityRef(sourceEntity),
        originalText: text,
        startOffset,
        endOffset,
        surface,
        dictionaryFormCandidate: deriveDictionaryFormCandidate(surface),
        context: {
          level: scenario.level,
          lineIndex: idx,
        },
        existingExplanation: deriveLocalExplanation(surface),
        resolutionStatus: 'unresolved',
        isConfirmed: false,
      };
      if (validateLexicalOccurrence(record).valid) {
        results.push(record);
      }
    }
  });
  return results;
}

export interface LexicalInventoryOptions {
  level?: LevelId;
  unitId?: string;
  includeSentences?: boolean;
  includeReadings?: boolean;
  includeDialogues?: boolean;
  maxSentences?: number;
  maxReadings?: number;
}

/**
 * Builds a validated lexical occurrence inventory across Bunshō's ordinary-learning
 * corpora (strictly excluding protected held-out assessments).
 */
export function buildLexicalOccurrenceInventory(
  options: LexicalInventoryOptions = {}
): LexicalOccurrenceRecord[] {
  const includeSentences = options.includeSentences !== false;
  const includeReadings = options.includeReadings !== false;
  const includeDialogues = options.includeDialogues !== false;
  const out: LexicalOccurrenceRecord[] = [];

  if (includeSentences) {
    let sentences = ALL_SENTENCES;
    if (options.level) sentences = sentences.filter((s) => s.level === options.level);
    if (options.unitId) sentences = sentences.filter((s) => s.unitId === options.unitId);
    if (options.maxSentences !== undefined) sentences = sentences.slice(0, options.maxSentences);
    for (const s of sentences) {
      out.push(...extractSentenceLexicalOccurrences(s));
    }
  }

  if (includeReadings) {
    let readings = READING_ACADEMY_PASSAGES;
    if (options.level) readings = readings.filter((r) => r.level === options.level);
    if (options.unitId) readings = readings.filter((r) => r.unitId === options.unitId);
    if (options.maxReadings !== undefined) readings = readings.slice(0, options.maxReadings);
    for (const r of readings) {
      out.push(...extractReadingLexicalOccurrences(r));
    }
  }

  if (includeDialogues) {
    let uDlgs = UNIT_DIALOGUES;
    if (options.level) uDlgs = uDlgs.filter((d) => d.level === options.level);
    if (options.unitId) uDlgs = uDlgs.filter((d) => d.unitId === options.unitId);
    for (const d of uDlgs) {
      out.push(...extractUnitDialogueLexicalOccurrences(d));
    }

    if (!options.unitId) {
      let iDlgs = INTERACTIVE_DIALOGUE_SCENARIOS;
      if (options.level) iDlgs = iDlgs.filter((d) => d.level === options.level);
      for (const sc of iDlgs) {
        out.push(...extractInteractiveDialogueLexicalOccurrences(sc));
      }
    }
  }

  return out;
}

function isValidSenseRef(senseRef: SharedLexicalSenseRef | undefined): senseRef is SharedLexicalSenseRef {
  return Boolean(
    senseRef &&
      typeof senseRef.lexemeId === 'string' &&
      senseRef.lexemeId.length > 0 &&
      Number.isInteger(senseRef.senseIndex) &&
      senseRef.senseIndex >= 0 &&
      typeof senseRef.contentVersion === 'string' &&
      senseRef.contentVersion.length > 0 &&
      (senseRef.senseKind === 'curated' || senseRef.senseKind === 'reference-aggregate')
  );
}

/**
 * Executable resolver consuming the exact frozen `SharedLexicalLookupPort` (P05 §3 & §4).
 *
 * - Reads `found` candidates from `result.value` as an array.
 * - Flattens `ambiguous` nested candidate groups (`LexicalCandidate[][]`) deliberately.
 * - Uses `contextJa` and `sourceRef` from the frozen request shape without requiring `lookupById`.
 * - Preserves `lexemeId`, `writtenForm`, `reading`, optional `senseRef` (`contentVersion` + `senseKind`),
 *   and missing glosses without fabricating translations or auto-selecting index `0`.
 * - Classifies every occurrence into one of seven explicit states:
 *   `confirmed-sense` | `confirmed-identity` | `unique-candidate` | `multiple-candidates` |
 *   `unavailable` | `restricted` | `unresolved`.
 */
export async function resolveLexicalOccurrences(
  occurrences: readonly LexicalOccurrenceRecord[],
  lexicalPort: SharedLexicalLookupPort,
  options?: { preferredLanguage?: UiLanguage; limitPerLookup?: number }
): Promise<LexicalResolutionSummary> {
  const resolvedList: LexicalOccurrenceRecord[] = [];
  let confirmedSense = 0;
  let confirmedIdentity = 0;
  let uniqueCandidate = 0;
  let multipleCandidates = 0;
  let unavailable = 0;
  let restricted = 0;
  let unresolved = 0;

  for (const occ of occurrences) {
    const rawLookup = await lexicalPort.lookupSurface({
      surface: occ.dictionaryFormCandidate || occ.surface,
      reading: occ.reading,
      contextJa: occ.originalText,
      sourceRef: occ.sharedSourceEntity,
      preferredLanguage: options?.preferredLanguage || 'en',
      limit: options?.limitPerLookup ?? 5,
    });

    const normalized = normalizeSharedLexicalResult(rawLookup);

    if (normalized.status === 'unavailable') {
      unavailable++;
      resolvedList.push({
        ...occ,
        resolutionStatus: 'unavailable',
        isConfirmed: false,
        resolvedCandidate: undefined,
        confirmedSenseRef: undefined,
        candidateGroups: undefined,
        candidates: undefined,
        requiredPack: normalized.requiredPack,
      });
      continue;
    }

    if (normalized.status === 'restricted') {
      restricted++;
      resolvedList.push({
        ...occ,
        resolutionStatus: 'restricted',
        isConfirmed: false,
        resolvedCandidate: undefined,
        confirmedSenseRef: undefined,
        candidateGroups: undefined,
        candidates: undefined,
      });
      continue;
    }

    if (normalized.status === 'not-found' || normalized.candidates.length === 0) {
      unresolved++;
      resolvedList.push({
        ...occ,
        resolutionStatus: 'unresolved',
        isConfirmed: false,
        resolvedCandidate: undefined,
        confirmedSenseRef: undefined,
        candidateGroups: undefined,
        candidates: undefined,
      });
      continue;
    }

    if (normalized.status === 'ambiguous' || normalized.candidates.length > 1) {
      multipleCandidates++;
      resolvedList.push({
        ...occ,
        resolutionStatus: 'multiple-candidates',
        isConfirmed: false,
        resolvedCandidate: undefined,
        confirmedSenseRef: undefined,
        candidateGroups: normalized.groups,
        candidates: normalized.candidates,
      });
      continue;
    }

    // Single candidate in `found` array
    const single = normalized.candidates[0];
    if (single.resolution === 'ambiguous') {
      multipleCandidates++;
      resolvedList.push({
        ...occ,
        resolutionStatus: 'multiple-candidates',
        isConfirmed: false,
        resolvedCandidate: undefined,
        confirmedSenseRef: undefined,
        candidateGroups: [[single]],
        candidates: [single],
      });
      continue;
    }

    if (single.resolution === 'confirmed') {
      if (isValidSenseRef(single.senseRef)) {
        confirmedSense++;
        resolvedList.push({
          ...occ,
          resolutionStatus: 'confirmed-sense',
          isConfirmed: true,
          resolvedCandidate: single,
          confirmedSenseRef: single.senseRef,
          candidateGroups: undefined,
          candidates: [single],
        });
      } else {
        confirmedIdentity++;
        resolvedList.push({
          ...occ,
          resolutionStatus: 'confirmed-identity',
          isConfirmed: true,
          resolvedCandidate: single,
          confirmedSenseRef: undefined,
          candidateGroups: undefined,
          candidates: [single],
        });
      }
      continue;
    }

    // `resolution === 'candidate'`: unique written-form/reading match, NOT confirmed
    uniqueCandidate++;
    resolvedList.push({
      ...occ,
      resolutionStatus: 'unique-candidate',
      isConfirmed: false,
      resolvedCandidate: single,
      confirmedSenseRef: undefined,
      candidateGroups: undefined,
      candidates: [single],
    });
  }

  return {
    total: resolvedList.length,
    confirmedSense,
    confirmedIdentity,
    confirmedTotal: confirmedSense + confirmedIdentity,
    uniqueCandidate,
    multipleCandidates,
    unavailable,
    restricted,
    unresolved,
    occurrences: resolvedList,
  };
}

/**
 * Exports all non-confirmed lexical occurrences (unresolved, unique-candidate,
 * multiple-candidates, unavailable, restricted) into a clean handoff payload for later
 * Codex cross-app resolution against Kotoba without fabricating Kotoba mappings.
 */
export function exportUnresolvedLexicalOccurrences(
  occurrences: readonly LexicalOccurrenceRecord[],
  options?: { exportedAt?: string; includeConfirmed?: boolean }
): UnresolvedLexicalOccurrencesExport {
  const confirmedSenseCount = occurrences.filter(
    (o) => o.resolutionStatus === 'confirmed-sense'
  ).length;
  const confirmedIdentityCount = occurrences.filter(
    (o) => o.resolutionStatus === 'confirmed-identity'
  ).length;
  const uniqueCandidateCount = occurrences.filter(
    (o) => o.resolutionStatus === 'unique-candidate'
  ).length;
  const multipleCandidatesCount = occurrences.filter(
    (o) => o.resolutionStatus === 'multiple-candidates'
  ).length;
  const unavailableCount = occurrences.filter((o) => o.resolutionStatus === 'unavailable').length;
  const restrictedCount = occurrences.filter((o) => o.resolutionStatus === 'restricted').length;
  const unresolvedCount = occurrences.filter((o) => o.resolutionStatus === 'unresolved').length;

  const items = options?.includeConfirmed
    ? [...occurrences]
    : occurrences.filter((o) => !o.isConfirmed);

  let sentences = 0;
  let readings = 0;
  let unitDialogues = 0;
  let interactiveDialogues = 0;
  for (const occ of items) {
    if (occ.occurrenceId.startsWith('sentence:')) sentences++;
    else if (occ.occurrenceId.startsWith('reading:')) readings++;
    else if (occ.occurrenceId.startsWith('dialogue:')) unitDialogues++;
    else if (occ.occurrenceId.startsWith('idlg:')) interactiveDialogues++;
  }

  return {
    unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
    premergeProfileVersion: PREMERGE_PROFILE_VERSION,
    sourceApp: 'bunsho',
    contentVersion: BUNSHO_CONTENT_VERSION,
    exportedAt: options?.exportedAt || new Date().toISOString(),
    protectedAssessmentsExcluded: true,
    totalInspected: occurrences.length,
    confirmedSenseCount,
    confirmedIdentityCount,
    uniqueCandidateCount,
    multipleCandidatesCount,
    unavailableCount,
    restrictedCount,
    unresolvedCount,
    corpusBreakdown: {
      sentences,
      readings,
      unitDialogues,
      interactiveDialogues,
    },
    notes:
      'Contains Bunshō ordinary-learning lexical occurrences with validated UTF-16 offsets awaiting canonical Kotoba lexeme/sense resolution during unified convergence. Zero Kotoba mappings fabricated. Protected held-out assessments are strictly excluded.',
    items,
  };
}
