/**
 * Bunshō Protected Held-Out Assessment Service (§14)
 *
 * Strictly separated from ordinary-learning content services (`contentService.ts`),
 * global search, lexical occurrence exports, practice generation, and reading
 * recommendations so held-out assessment items cannot leak into ordinary study.
 *
 * Note: Client-side separation prevents accidental educational/search leakage,
 * not deliberate source inspection.
 */

import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import { COURSE_CONSTRAINED_PRODUCTION_ITEMS } from '../data/constrainedProductionB27';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import { ALL_UNIT_ASSESSMENT_ITEMS } from '../data/unitAssessments';
import type { LevelId, PersistedAppState, ProficiencyBand } from '../types/curriculum';
import type { EntityRef, LookupResult } from './contract';

export type ProtectedAssessmentKind =
  | 'placement'
  | 'unit'
  | 'course-objective'
  | 'course-constrained'
  | 'course-open'
  | 'proficiency-objective'
  | 'proficiency-constrained'
  | 'proficiency-open'
  | 'proficiency-retake';

export interface ProtectedAssessmentRecord {
  id: string;
  kind: ProtectedAssessmentKind;
  item: unknown;
}

export interface ProtectedAssessmentSession {
  readonly sessionId: string;
  readonly authorizedAt: string;
  readonly purpose: 'placement' | 'unit-check' | 'course-exam' | 'proficiency-exam';
  readonly clientSideIsolationNote: string;
  lookupItem(ref: EntityRef): LookupResult<ProtectedAssessmentRecord>;
  getPlacementQuestions(): typeof PLACEMENT_QUESTIONS;
  getUnitAssessmentItems(unitId: string): typeof ALL_UNIT_ASSESSMENT_ITEMS;
  getCourseAssessment(level: LevelId): (typeof COURSE_ASSESSMENTS)[number] | undefined;
  getCourseConstrainedItems(level: LevelId): typeof COURSE_CONSTRAINED_PRODUCTION_ITEMS;
  getProficiencyBandAssessment(band: ProficiencyBand): (typeof PROFICIENCY_BAND_ASSESSMENTS)[number] | undefined;
  isItemExposed(itemId: string): boolean;
  isFamiliarRetake(itemIds: string[]): boolean;
  getExposedItemIds(): string[];
  computeUpdatedExposureIds(newlyExposedIds: string[]): string[];
}

let cachedProtectedIndex: Map<string, ProtectedAssessmentRecord> | null = null;

function getProtectedIndex(): Map<string, ProtectedAssessmentRecord> {
  if (cachedProtectedIndex) return cachedProtectedIndex;
  const index = new Map<string, ProtectedAssessmentRecord>();

  for (const q of PLACEMENT_QUESTIONS) {
    index.set(q.id, { id: q.id, kind: 'placement', item: q });
  }
  for (const u of ALL_UNIT_ASSESSMENT_ITEMS) {
    index.set(u.id, { id: u.id, kind: 'unit', item: u });
  }
  for (const ca of COURSE_ASSESSMENTS) {
    for (const oi of ca.objectiveItems) {
      index.set(oi.id, { id: oi.id, kind: 'course-objective', item: oi });
    }
    const opens = ca.openProductionTasks || (ca.openProduction ? [ca.openProduction] : []);
    for (const ot of opens) {
      index.set(ot.id, { id: ot.id, kind: 'course-open', item: ot });
    }
  }
  for (const cp of COURSE_CONSTRAINED_PRODUCTION_ITEMS) {
    index.set(cp.id, { id: cp.id, kind: 'course-constrained', item: cp });
  }
  for (const pb of PROFICIENCY_BAND_ASSESSMENTS) {
    for (const oi of pb.objectiveItems) {
      index.set(oi.id, { id: oi.id, kind: 'proficiency-objective', item: oi });
    }
    for (const cp of pb.constrainedProductionItems) {
      index.set(cp.id, { id: cp.id, kind: 'proficiency-constrained', item: cp });
    }
    index.set(pb.openProductionTask.id, {
      id: pb.openProductionTask.id,
      kind: 'proficiency-open',
      item: pb.openProductionTask,
    });
    for (const ro of pb.retakeObjectiveItems) {
      index.set(ro.id, { id: ro.id, kind: 'proficiency-retake', item: ro });
    }
  }

  cachedProtectedIndex = index;
  return index;
}

/**
 * Returns the canonical set of held-out assessment item IDs (IDs only, no prompts/answers)
 * so ordinary-learning leak audits can verify zero overlap.
 */
export function getProtectedAssessmentItemIds(): ReadonlySet<string> {
  return new Set(getProtectedIndex().keys());
}

/**
 * Creates an authorized assessment session for reading held-out assessment items
 * while preserving exposure tracking and retake semantics.
 */
export function createProtectedAssessmentSession(params: {
  sessionId: string;
  purpose: 'placement' | 'unit-check' | 'course-exam' | 'proficiency-exam';
  learnerState?: PersistedAppState;
}): ProtectedAssessmentSession {
  const exposedSet = new Set<string>(params.learnerState?.exposedAssessmentItemIds || []);
  const authorizedAt = new Date().toISOString();

  return {
    sessionId: params.sessionId,
    authorizedAt,
    purpose: params.purpose,
    clientSideIsolationNote:
      'Protected assessment separation prevents leakage into ordinary search, lexical indexes, and practice banks; it is not cryptographic DRM against deliberate source inspection.',

    lookupItem(ref: EntityRef): LookupResult<ProtectedAssessmentRecord> {
      if (ref.domain !== 'assessment' || ref.kind !== 'assessment-item') {
        return { status: 'not-found' };
      }
      const entry = getProtectedIndex().get(ref.id);
      if (!entry) return { status: 'not-found' };
      return { status: 'found', value: entry, sourceApp: 'bunsho' };
    },

    getPlacementQuestions: () => PLACEMENT_QUESTIONS,
    getUnitAssessmentItems: (unitId) =>
      ALL_UNIT_ASSESSMENT_ITEMS.filter((item) => item.unitId === unitId),
    getCourseAssessment: (level) => COURSE_ASSESSMENTS.find((c) => c.level === level),
    getCourseConstrainedItems: (level) =>
      COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((item) => item.level === level),
    getProficiencyBandAssessment: (band) =>
      PROFICIENCY_BAND_ASSESSMENTS.find((p) => p.band === band),

    isItemExposed: (itemId) => exposedSet.has(itemId),
    isFamiliarRetake: (itemIds) => itemIds.some((id) => exposedSet.has(id)),
    getExposedItemIds: () => Array.from(exposedSet),
    computeUpdatedExposureIds: (newlyExposedIds) => {
      const merged = new Set(exposedSet);
      for (const id of newlyExposedIds) {
        if (id) merged.add(id);
      }
      return Array.from(merged);
    },
  };
}

export function createProtectedAssessmentService() {
  return {
    getProtectedItemIds: getProtectedAssessmentItemIds,
    getTotalProtectedItemCount: () => getProtectedIndex().size,
    createSession: createProtectedAssessmentSession,
  };
}
