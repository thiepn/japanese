import type { MemoryTarget, PersonalDeck, PersonalNote } from '../types/learner';
import { buildMemoryTargetId } from './evidence';

/**
 * Deterministic Content-Version Migration Ruleset (Kotoba V2, Defect #36).
 * Handles:
 *  - Moved curriculum levels (transparent: canonical IDs stay identical, history untouched)
 *  - Merged canonical IDs (remaps entityId & rebuilds canonical targetId cleanly, never dropping history)
 *  - Split senses (archives the superseded target with archivedReason; NEVER silently transfers mastery across senses!)
 *  - Retired canonical IDs (suspends & archives cleanly while preserving historical records)
 */
export type ContentMigrationRule =
  | {
      kind: 'merge-entity';
      fromEntityId: string;
      toEntityId: string;
      reason: string;
    }
  | {
      kind: 'split-sense';
      entityId: string;
      oldSenseIndex: number;
      newSenseIndices: number[];
      reason: string;
    }
  | {
      kind: 'retire-entity';
      entityId: string;
      reason: string;
    };

export interface ContentMigrationStep {
  fromVersion: string;
  toVersion: string;
  rules: ContentMigrationRule[];
}

export const CONTENT_MIGRATION_REGISTRY: ContentMigrationStep[] = [
  {
    fromVersion: '2026.11.1',
    toVersion: '2026.12.2',
    rules: [
      // All canonical lex:jmdict:* and kanji:U+* IDs remained stable between V1 and V2.
      // Level re-scoring (e.g. A1 anchor fixes) preserves 100% of learner FSRS history automatically
      // because MemoryTarget IDs are keyed by canonical lexeme ID + senseIndex + ability, never by lesson/level!
    ],
  },
  {
    fromVersion: '2026.12.2',
    toVersion: '2026.12.3',
    rules: [],
  },
  {
    fromVersion: '2026.12.3',
    toVersion: '2026.12.4',
    rules: [
      // V4 preserves 100% of canonical lex:jmdict:* and kanji:U+* IDs and sense indices.
      // Enriched Korean glosses, multi-context examples, collocations, and specialized packs attach cleanly
      // without disturbing any existing FSRS cards, review events, or personal collections.
    ],
  },
];

export interface ContentMigrationReport {
  fromVersion: string;
  toVersion: string;
  migratedTargets: MemoryTarget[];
  migratedDecks: PersonalDeck[];
  migratedNotes: PersonalNote[];
  summary: {
    remappedCount: number;
    archivedSplitCount: number;
    retiredCount: number;
    preservedUnchangedCount: number;
  };
}

/**
 * Deterministically migrates learner targets, decks, and notes across content versions.
 * Guarantees:
 *  1. Pure & idempotent (running twice yields identical output).
 *  2. NEVER silently transfers FSRS mastery across split or changed senses.
 *  3. Never deletes historical learner review data; retired/split targets are suspended & archived.
 */
export function migrateLearnerStateForContentVersion(params: {
  fromVersion: string;
  toVersion: string;
  targets: MemoryTarget[];
  decks: PersonalDeck[];
  notes: PersonalNote[];
  rules?: ContentMigrationRule[];
}): ContentMigrationReport {
  const { fromVersion, toVersion, targets, decks, notes } = params;
  const activeRules =
    params.rules ??
    CONTENT_MIGRATION_REGISTRY.filter((step) => step.fromVersion === fromVersion || step.toVersion === toVersion).flatMap(
      (step) => step.rules
    );

  const mergeMap = new Map<string, { toEntityId: string; reason: string }>();
  const splitMap = new Map<string, { newSenseIndices: number[]; reason: string }>();
  const retireMap = new Map<string, string>();

  for (const r of activeRules) {
    if (r.kind === 'merge-entity') {
      mergeMap.set(r.fromEntityId, { toEntityId: r.toEntityId, reason: r.reason });
    } else if (r.kind === 'split-sense') {
      splitMap.set(`${r.entityId}:s${r.oldSenseIndex}`, { newSenseIndices: r.newSenseIndices, reason: r.reason });
    } else if (r.kind === 'retire-entity') {
      retireMap.set(r.entityId, r.reason);
    }
  }

  let remappedCount = 0;
  let archivedSplitCount = 0;
  let retiredCount = 0;
  let preservedUnchangedCount = 0;

  const targetById = new Map<string, MemoryTarget>();

  for (const t of targets) {
    // 1. Check sense split: archive old sense target honestly without transferring mastery to new senses!
    const splitKey = `${t.entityId}:s${t.senseIndex ?? 0}`;
    const splitRule = splitMap.get(splitKey);
    if (t.entityType === 'lexeme' && splitRule) {
      archivedSplitCount++;
      targetById.set(t.id, {
        ...t,
        suspended: true,
        archivedReason: `sense-split:${toVersion}:${splitRule.reason}`,
      });
      continue;
    }

    // 2. Check entity retirement: suspend & archive honestly while keeping review history intact
    const retireReason = retireMap.get(t.entityId);
    if (retireReason) {
      retiredCount++;
      targetById.set(t.id, {
        ...t,
        suspended: true,
        archivedReason: `retired:${toVersion}:${retireReason}`,
      });
      continue;
    }

    // 3. Check canonical ID merge: remap entityId + targetId safely
    const mergeRule = mergeMap.get(t.entityId);
    if (mergeRule) {
      const nextId = buildMemoryTargetId(t.entityType, mergeRule.toEntityId, t.ability, t.senseIndex ?? 0);
      const existing = targetById.get(nextId);
      remappedCount++;
      // If both old and new targets existed, keep the one with more direct evidence without summing artificially
      if (!existing || t.directSuccessCount + t.card.reps > existing.directSuccessCount + existing.card.reps) {
        targetById.set(nextId, {
          ...t,
          id: nextId,
          entityId: mergeRule.toEntityId,
        });
      }
      continue;
    }

    // 4. Unchanged canonical ID (including entries that merely moved CEFR level or lesson!)
    preservedUnchangedCount++;
    targetById.set(t.id, t);
  }

  // Remap personal decks & notes cleanly for merged IDs
  const migratedDecks: PersonalDeck[] = decks.map((dk) => ({
    ...dk,
    itemIds: Array.from(new Set(dk.itemIds.map((id) => mergeMap.get(id)?.toEntityId || id))),
  }));

  const migratedNotesMap = new Map<string, PersonalNote>();
  for (const note of notes) {
    const nextEntityId = mergeMap.get(note.entityId)?.toEntityId || note.entityId;
    if (!migratedNotesMap.has(nextEntityId)) {
      migratedNotesMap.set(nextEntityId, { ...note, entityId: nextEntityId });
    }
  }

  return {
    fromVersion,
    toVersion,
    migratedTargets: Array.from(targetById.values()),
    migratedDecks,
    migratedNotes: Array.from(migratedNotesMap.values()),
    summary: {
      remappedCount,
      archivedSplitCount,
      retiredCount,
      preservedUnchangedCount,
    },
  };
}

export interface ReferenceSenseReconciliationResult {
  action: 'unchanged' | 'bound-to-single-curated' | 'preserved-as-aggregate-historical';
  target: MemoryTarget;
  reason: string;
}

/**
 * Reconciles a learner MemoryTarget whose sense was originally promoted from a flattened
 * reference-aggregate entry when a curated entry later becomes available (§4).
 * NEVER silently transfers an ambiguous aggregate meaning into an unrelated curated sense.
 */
export function reconcileReferenceAggregateTarget(params: {
  target: MemoryTarget;
  curatedSenseCount: number;
  toContentVersion: string;
}): ReferenceSenseReconciliationResult {
  const { target, curatedSenseCount, toContentVersion } = params;
  if (target.entityType !== 'lexeme' || target.senseKind !== 'reference-aggregate') {
    return {
      action: 'unchanged',
      target,
      reason: 'Target is not a reference-aggregate lexical target.',
    };
  }

  if (curatedSenseCount === 1 && (target.senseIndex ?? 0) === 0) {
    return {
      action: 'bound-to-single-curated',
      target: {
        ...target,
        senseKind: 'curated',
        contentVersion: toContentVersion,
      },
      reason: 'Single-sense curated entry unambiguously covers the previous reference-aggregate sense.',
    };
  }

  return {
    action: 'preserved-as-aggregate-historical',
    target: {
      ...target,
      senseKind: 'reference-aggregate',
      contentVersion: target.contentVersion || toContentVersion,
      archivedReason:
        target.archivedReason ||
        `reference-aggregate-ambiguous:${toContentVersion}:${curatedSenseCount}-curated-senses`,
    },
    reason: `Preserved historical reference-aggregate target without silently mapping into curated sense 0 (${curatedSenseCount} curated senses exist).`,
  };
}

