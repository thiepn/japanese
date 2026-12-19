import { ALL_LEVELS, LevelId } from '../types/curriculum';
import { CURRICULUM_UNITS } from './units';
import { UNIT_CHECKS_A1_B1, UnitQuickCheckItem } from './unitAssessmentsA1B1';
import { UNIT_CHECKS_B2_C1 } from './unitAssessmentsB2C1';
import {
  Bunsho27UnitCheckItem,
  UNIT_ASSESSMENTS_B27_A1_A2,
} from './unitAssessmentsB27A1A2';
import { UNIT_ASSESSMENTS_B27_B1 } from './unitAssessmentsB27B1';
import { UNIT_ASSESSMENTS_B27_B2 } from './unitAssessmentsB27B2';
import { UNIT_ASSESSMENTS_B27_C1 } from './unitAssessmentsB27C1';

export type { UnitQuickCheckItem, Bunsho27UnitCheckItem };

/**
 * Original Baseline Held-Out Unit Quick Checks Inventory (Bunshō 2.1).
 * 112 curriculum units × 2 unseen items = 224 strictly held-out items.
 * Preserved unchanged for historical attempt and regression-test continuity.
 */
export const ALL_UNIT_QUICK_CHECKS: UnitQuickCheckItem[] = [
  ...UNIT_CHECKS_A1_B1,
  ...UNIT_CHECKS_B2_C1,
];

/**
 * Bunshō 2.7 Additive Held-Out Unit Target Completion Items (198 items across A1.1–C1.2).
 * Completes direct held-out unit assessment coverage for every remaining target across G001–G420.
 */
export const EXTENDED_UNIT_TARGET_CHECKS: Bunsho27UnitCheckItem[] = [
  ...UNIT_ASSESSMENTS_B27_A1_A2,
  ...UNIT_ASSESSMENTS_B27_B1,
  ...UNIT_ASSESSMENTS_B27_B2,
  ...UNIT_ASSESSMENTS_B27_C1,
];

/**
 * Complete Held-Out Unit Assessment Inventory (224 baseline + 198 Bunshō 2.7 = 422 items).
 * Directly covers all 420 canonical grammar targets (G001–G420) across all 112 curriculum units.
 * Strictly isolated from ALL_SENTENCES, GRAMMAR_ACADEMY_LESSONS, READING_ACADEMY_PASSAGES, and Global Search.
 */
export const ALL_UNIT_ASSESSMENT_ITEMS: Array<UnitQuickCheckItem | Bunsho27UnitCheckItem> = [
  ...ALL_UNIT_QUICK_CHECKS,
  ...EXTENDED_UNIT_TARGET_CHECKS,
];

export const UNIT_CHECKS_BY_UNIT: Record<string, UnitQuickCheckItem[]> = CURRICULUM_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = ALL_UNIT_QUICK_CHECKS.filter((item) => item.unitId === unit.id);
    return acc;
  },
  {} as Record<string, UnitQuickCheckItem[]>
);

export const UNIT_COMPLETE_CHECKS_BY_UNIT: Record<
  string,
  Array<UnitQuickCheckItem | Bunsho27UnitCheckItem>
> = CURRICULUM_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = ALL_UNIT_ASSESSMENT_ITEMS.filter((item) => item.unitId === unit.id).sort(
      (a, b) => a.targetId.localeCompare(b.targetId)
    );
    return acc;
  },
  {} as Record<string, Array<UnitQuickCheckItem | Bunsho27UnitCheckItem>>
);

export const UNIT_CHECKS_BY_LEVEL: Record<LevelId, UnitQuickCheckItem[]> = ALL_LEVELS.reduce(
  (acc, level) => {
    acc[level] = ALL_UNIT_QUICK_CHECKS.filter((item) => item.level === level);
    return acc;
  },
  {} as Record<LevelId, UnitQuickCheckItem[]>
);

export const UNIT_COMPLETE_CHECKS_BY_LEVEL: Record<
  LevelId,
  Array<UnitQuickCheckItem | Bunsho27UnitCheckItem>
> = ALL_LEVELS.reduce(
  (acc, level) => {
    acc[level] = ALL_UNIT_ASSESSMENT_ITEMS.filter((item) => item.level === level);
    return acc;
  },
  {} as Record<LevelId, Array<UnitQuickCheckItem | Bunsho27UnitCheckItem>>
);
