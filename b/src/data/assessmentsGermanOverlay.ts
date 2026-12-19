import type { AssessmentItemGermanOverlay } from '../utils/localePacks';
import { ASSESSMENTS_GERMAN_PLACEMENT_AND_COURSE } from './assessmentsGermanOverlayPlacementAndCourse';
import { ASSESSMENTS_GERMAN_PROFICIENCY } from './assessmentsGermanOverlayProficiency';
import { ASSESSMENTS_GERMAN_UNIT_A1_B1 } from './assessmentsGermanOverlayUnitA1B1';
import { ASSESSMENTS_GERMAN_OVERLAY_UNIT_B2_C1 } from './assessmentsGermanOverlayUnitB2C1';

/**
 * Complete German localization overlay for all 602 held-out assessment items
 * plus 15 proficiency band briefing/passage/rubric metadata records (617 total keys):
 * - Placement assessment: 25 items
 * - Course assessments (A1.1–C1.2): 60 objective + 20 open + 20 constrained = 100 items
 * - Proficiency band assessments (A1–C1): 30 objective + 10 constrained + 5 open + 10 retake = 55 items (+ 15 metadata)
 * - Unit assessments (A1.1–C1.2): 224 baseline + 198 B27 target-completion = 422 items
 * Total assessment items covered: 25 + 100 + 55 + 422 = 602 / 602 (100%).
 */
export const ASSESSMENTS_GERMAN_OVERLAY: Record<string, AssessmentItemGermanOverlay> = {
  ...ASSESSMENTS_GERMAN_PLACEMENT_AND_COURSE,
  ...ASSESSMENTS_GERMAN_PROFICIENCY,
  ...ASSESSMENTS_GERMAN_UNIT_A1_B1,
  ...ASSESSMENTS_GERMAN_OVERLAY_UNIT_B2_C1,
};
