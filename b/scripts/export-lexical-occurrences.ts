/**
 * Materializes Bunshō V3.1.1's ordinary-learning lexical occurrence handover artifact
 * under `docs/convergence/bunsho-lexical-occurrences.json` (P05 §13).
 *
 * - Preserves every original Japanese source text verbatim in `sourceTexts` (deduplicated
 *   by `sourceTextKey` to keep the export compact and Codex-friendly).
 * - Validates every UTF-16 `[startOffset, endOffset)` slice against `sourceTexts[sourceTextKey]`.
 * - Strictly excludes all 602 protected held-out assessment items.
 * - Fabricates ZERO Kotoba lexeme IDs, senses, or glosses.
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  buildLexicalOccurrenceInventory,
  validateLexicalOccurrence,
} from '../src/convergence/lexicalOccurrences';
import { getProtectedAssessmentItemIds } from '../src/convergence/protectedAssessmentService';
import { BUNSHO_CONTENT_VERSION } from '../src/convergence/contract';
import {
  PREMERGE_PROFILE_VERSION,
  UNIFIED_CONTRACT_VERSION,
} from '../src/convergence/sharedContract';

const outPath = path.resolve(process.cwd(), 'docs/convergence/bunsho-lexical-occurrences.json');

const inventory = buildLexicalOccurrenceInventory({
  includeSentences: true,
  includeReadings: true,
  includeDialogues: true,
});

const protectedIds = getProtectedAssessmentItemIds();
const sourceTexts: Record<string, string> = {};
const uniqueSurfaceSet = new Set<string>();

let sentences = 0;
let readings = 0;
let unitDialogues = 0;
let interactiveDialogues = 0;

const occurrences = inventory.map((occ) => {
  if (!validateLexicalOccurrence(occ).valid) {
    throw new Error(`Invalid UTF-16 offset for ${occ.occurrenceId}`);
  }
  if (
    occ.sourceEntity.domain === 'assessment' ||
    occ.sharedSourceEntity.domain === 'assessment' ||
    protectedIds.has(occ.sourceEntity.id)
  ) {
    throw new Error(`Protected assessment leaked into lexical inventory: ${occ.occurrenceId}`);
  }

  const sourceTextKey = occ.sourceEntity.subId
    ? `${occ.sourceEntity.domain}:${occ.sourceEntity.id}:${occ.sourceEntity.subId}`
    : `${occ.sourceEntity.domain}:${occ.sourceEntity.id}`;

  if (sourceTexts[sourceTextKey] === undefined) {
    sourceTexts[sourceTextKey] = occ.originalText;
  } else if (sourceTexts[sourceTextKey] !== occ.originalText) {
    throw new Error(`Source text mismatch for key ${sourceTextKey}`);
  }

  if (sourceTexts[sourceTextKey].slice(occ.startOffset, occ.endOffset) !== occ.surface) {
    throw new Error(`Deduplicated offset check failed for ${occ.occurrenceId}`);
  }

  uniqueSurfaceSet.add(occ.surface);
  if (occ.occurrenceId.startsWith('sentence:')) sentences++;
  else if (occ.occurrenceId.startsWith('reading:')) readings++;
  else if (occ.occurrenceId.startsWith('dialogue:')) unitDialogues++;
  else if (occ.occurrenceId.startsWith('idlg:')) interactiveDialogues++;

  return {
    id: occ.occurrenceId,
    sourceTextKey,
    sourceEntity: occ.sharedSourceEntity,
    startOffset: occ.startOffset,
    endOffset: occ.endOffset,
    surface: occ.surface,
    ...(occ.reading ? { reading: occ.reading } : {}),
    ...(occ.dictionaryFormCandidate ? { dictCandidate: occ.dictionaryFormCandidate } : {}),
    ...(occ.context.unitId ? { unitId: occ.context.unitId } : {}),
    ...(occ.context.level ? { level: occ.context.level } : {}),
    ...(occ.context.grammarTargetIds?.length
      ? { grammarTargetIds: occ.context.grammarTargetIds }
      : {}),
    resolutionStatus: occ.resolutionStatus,
  };
});

const artifact = {
  unifiedContractVersion: UNIFIED_CONTRACT_VERSION,
  premergeProfileVersion: PREMERGE_PROFILE_VERSION,
  sourceApp: 'bunsho' as const,
  contentVersion: BUNSHO_CONTENT_VERSION,
  exportedAt: new Date().toISOString(),
  protectedAssessmentsExcluded: true as const,
  protectedAssessmentItemCountExcluded: protectedIds.size,
  counts: {
    totalOccurrences: occurrences.length,
    uniqueSourceTexts: Object.keys(sourceTexts).length,
    uniqueSurfaces: uniqueSurfaceSet.size,
    unresolved: occurrences.length,
    confirmed: 0,
    corpusBreakdown: {
      sentences,
      readings,
      unitDialogues,
      interactiveDialogues,
    },
  },
  notes:
    'Authoritative Bunshō V3.1.1 ordinary-learning lexical occurrence handover with validated UTF-16 offsets against verbatim sourceTexts. Zero Kotoba lexeme IDs, contextual senses, or glosses fabricated. All 602 protected held-out assessment items strictly excluded.',
  sourceTexts,
  occurrences,
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(artifact), 'utf8');

const sizeBytes = fs.statSync(outPath).size;
console.log(
  JSON.stringify(
    {
      output: 'docs/convergence/bunsho-lexical-occurrences.json',
      contentVersion: artifact.contentVersion,
      counts: artifact.counts,
      protectedAssessmentItemCountExcluded: artifact.protectedAssessmentItemCountExcluded,
      sizeBytes,
    },
    null,
    2
  )
);
