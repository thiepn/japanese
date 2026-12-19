import { GRAMMAR_TARGET_INVENTORY } from '../data/grammarTargetMap';
import { READING_ACADEMY_PASSAGES, ReadingPassage } from '../data/readings';
import { CURRICULUM_UNITS } from '../data/units';
import { CurriculumUnit } from '../types/curriculum';

export interface UnitReadingAllocationEntry {
  unitId: string;
  plannedBudget: number;
  directReadings: ReadingPassage[];
  sharedRelatedReadings: Array<{
    reading: ReadingPassage;
    sharedTargetIds: string[];
    reason: 'grammar_target_overlap' | 'course_progression_adjacent';
  }>;
  budgetGapDirect: number;
}

const TARGETS_BY_UNIT: Record<string, Set<string>> = {};
for (const target of GRAMMAR_TARGET_INVENTORY) {
  if (!TARGETS_BY_UNIT[target.unitId]) {
    TARGETS_BY_UNIT[target.unitId] = new Set();
  }
  TARGETS_BY_UNIT[target.unitId].add(target.id);
}

/**
 * Reconciles unit-level reading relationships across all 112 curriculum units (Bunshō 3.0 §76).
 *
 * Rules preserved:
 * - Never alters the 260 canonical reading count or duplicates canonical passages.
 * - Never lowers `unit.plannedReadingBudget`.
 * - Explicitly distinguishes `directReadings` (`reading.unitId === unit.id`) from
 *   `sharedRelatedReadings` (same-course passages sharing canonical grammar targets
 *   or adjacent progression context so every unified unit workspace provides complete
 *   reading continuity even for the 30 units with a direct unit-budget gap).
 */
export function buildUnitReadingAllocationMap(): Record<string, UnitReadingAllocationEntry> {
  const map: Record<string, UnitReadingAllocationEntry> = {};

  for (const unit of CURRICULUM_UNITS) {
    const directReadings = READING_ACADEMY_PASSAGES.filter((r) => r.unitId === unit.id);
    const plannedBudget = unit.plannedReadingBudget ?? directReadings.length;
    const budgetGapDirect = Math.max(0, plannedBudget - directReadings.length);

    const unitTargets = TARGETS_BY_UNIT[unit.id] || new Set<string>();
    const directIds = new Set(directReadings.map((r) => r.id));

    const candidates: Array<{
      reading: ReadingPassage;
      sharedTargetIds: string[];
      score: number;
      reason: 'grammar_target_overlap' | 'course_progression_adjacent';
    }> = [];

    for (const r of READING_ACADEMY_PASSAGES) {
      if (r.level !== unit.level || directIds.has(r.id)) continue;
      const sharedTargetIds = (r.grammarTargetIds || []).filter((gid) => unitTargets.has(gid));
      if (sharedTargetIds.length > 0) {
        candidates.push({
          reading: r,
          sharedTargetIds,
          score: 100 + sharedTargetIds.length * 25,
          reason: 'grammar_target_overlap',
        });
      } else {
        // Check unit proximity within the same course
        const otherUnit = CURRICULUM_UNITS.find((u) => u.id === r.unitId);
        const dist = otherUnit ? Math.abs(otherUnit.unitNumber - unit.unitNumber) : 99;
        if (dist <= 2) {
          candidates.push({
            reading: r,
            sharedTargetIds: [],
            score: 30 - dist * 8,
            reason: 'course_progression_adjacent',
          });
        }
      }
    }

    candidates.sort((a, b) => b.score - a.score || a.reading.id.localeCompare(b.reading.id));
    const desiredShared = Math.max(budgetGapDirect, directReadings.length === 0 ? 1 : 0);
    const sharedRelatedReadings = candidates.slice(0, Math.min(3, Math.max(1, desiredShared))).map(
      ({ reading, sharedTargetIds, reason }) => ({
        reading,
        sharedTargetIds,
        reason,
      })
    );

    map[unit.id] = {
      unitId: unit.id,
      plannedBudget,
      directReadings,
      sharedRelatedReadings,
      budgetGapDirect,
    };
  }

  return map;
}

export const UNIT_READING_ALLOCATION_MAP: Record<string, UnitReadingAllocationEntry> =
  buildUnitReadingAllocationMap();

export function getUnitReadings(unit: CurriculumUnit): UnitReadingAllocationEntry {
  return (
    UNIT_READING_ALLOCATION_MAP[unit.id] || {
      unitId: unit.id,
      plannedBudget: unit.plannedReadingBudget ?? 0,
      directReadings: [],
      sharedRelatedReadings: [],
      budgetGapDirect: 0,
    }
  );
}
