import type { PersistedAppState } from "../types/curriculum";
import type {
  EntityRef as SharedEntityRef,
  ReviewTargetEnvelope as SharedReviewTargetEnvelope,
} from "./sharedContract";
import {
  BUNSHO_SM2_CONFIG_ID,
  BUNSHO_FSRS45_CONFIG_ID,
} from "./schedulerAdapter";
const LOCAL_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function isValidLocalDateString(value: unknown): value is string {
  if (typeof value !== "string" || !LOCAL_DATE_REGEX.test(value)) return false;
  const d = new Date(value + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

export interface UnscheduledLegacyTarget {
  sourceApp: "bunsho";
  sourceTargetId: string;
  entity: SharedEntityRef;
  ability: string;
  schedulerKind: "sm2-bunsho" | "fsrs45-bunsho";
  reason: string;
  rawState: unknown;
}

export interface SharedReviewTargetsReadResult {
  scheduled: SharedReviewTargetEnvelope[];
  unscheduled: UnscheduledLegacyTarget[];
}

/**
 * Reads all Bunshō sentence (`sm2-bunsho`) and grammar (`fsrs45-bunsho`) review targets
 * into frozen `SharedReviewTargetEnvelope`s.
 *
 * §6: Never fabricates a due date for legacy records missing a valid `YYYY-MM-DD` `dueDate`;
 * reports them separately in `unscheduled`.
 */
export function readSharedReviewTargets(
  state: PersistedAppState,
): SharedReviewTargetsReadResult {
  const scheduled: SharedReviewTargetEnvelope[] = [];
  const unscheduled: UnscheduledLegacyTarget[] = [];
  const minedIds = new Set((state.minedSentences || []).map((m) => m.id));

  for (const [key, record] of Object.entries(state.records || {})) {
    const targetId = record?.sentenceId || key;
    const isMined = minedIds.has(targetId);
    const entity: SharedEntityRef = isMined
      ? { domain: "sentence", kind: "personal-item", id: targetId }
      : { domain: "sentence", kind: "sentence", id: targetId };

    if (!record || !isValidLocalDateString(record.dueDate)) {
      unscheduled.push({
        sourceApp: "bunsho",
        sourceTargetId: targetId,
        entity,
        ability: "sentence-recall",
        schedulerKind: "sm2-bunsho",
        reason:
          "Legacy sentence review record has no valid YYYY-MM-DD dueDate; due date not fabricated.",
        rawState: record,
      });
      continue;
    }

    scheduled.push({
      sourceApp: "bunsho",
      sourceTargetId: targetId,
      entity,
      ability: "sentence-recall",
      schedulerKind: "sm2-bunsho",
      schedulerConfigId: BUNSHO_SM2_CONFIG_ID,
      due: { precision: "local-date", dueDate: record.dueDate },
      rawState: record,
      suspended: Boolean(record.suspended),
    });
  }

  for (const [key, gRecord] of Object.entries(state.grammarRecords || {})) {
    const targetId = gRecord?.grammarId || key;
    const entity: SharedEntityRef = {
      domain: "grammar",
      kind: "grammar-target",
      id: targetId,
    };

    if (!gRecord || !isValidLocalDateString(gRecord.dueDate)) {
      unscheduled.push({
        sourceApp: "bunsho",
        sourceTargetId: targetId,
        entity,
        ability: "grammar-recall",
        schedulerKind: "fsrs45-bunsho",
        reason:
          "Legacy grammar review record has no valid YYYY-MM-DD dueDate; due date not fabricated.",
        rawState: gRecord,
      });
      continue;
    }

    scheduled.push({
      sourceApp: "bunsho",
      sourceTargetId: targetId,
      entity,
      ability: "grammar-recall",
      schedulerKind: "fsrs45-bunsho",
      schedulerConfigId: BUNSHO_FSRS45_CONFIG_ID,
      due: { precision: "local-date", dueDate: gRecord.dueDate },
      rawState: gRecord,
      suspended: Boolean(gRecord.suspended),
    });
  }

  return { scheduled, unscheduled };
}
