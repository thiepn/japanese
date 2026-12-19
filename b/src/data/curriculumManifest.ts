import { ALL_LEVELS, LevelId, ReadingCollection } from '../types/curriculum';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from './assessments';
import { EXTENDED_GRAMMAR_COMPARISONS, GRAMMAR_ACADEMY_LESSONS } from './grammarCatalog';
import {
  classifyGrammarTargetInstructionalStatus,
  GRAMMAR_TARGET_DETAILS,
} from './grammarTargetDetails';
import {
  getGrammarInventoryCoverageReport,
  GRAMMAR_TARGET_INVENTORY,
} from './grammarTargetMap';
import { READING_ACADEMY_PASSAGES, READING_COLLECTION_LABELS } from './readings';
import { ALL_SENTENCES, SENTENCES_BY_LEVEL, SENTENCES_BY_UNIT } from './sentences';
import {
  ALL_UNIT_ASSESSMENT_ITEMS,
  ALL_UNIT_QUICK_CHECKS,
  UNIT_CHECKS_BY_LEVEL,
  UNIT_CHECKS_BY_UNIT,
  UNIT_COMPLETE_CHECKS_BY_LEVEL,
  UNIT_COMPLETE_CHECKS_BY_UNIT,
} from './unitAssessments';
import { COURSE_CONSTRAINED_PRODUCTION_ITEMS } from './constrainedProductionB27';
import { PROFICIENCY_BAND_ASSESSMENTS } from './proficiencyAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from './units';

export interface CourseReconciliationRow {
  level: LevelId;
  band: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  title: string;
  plannedUnits: number;
  authoredUnits: number;
  plannedSentences: number;
  authoredSentences: number;
  sentenceCompletionPct: number;
  plannedGrammarTargets: number;
  catalogedGrammarTargets: number;
  substantiveGrammarTargets: number;
  authoredGrammarLessons: number;
  plannedReadings: number;
  authoredReadings: number;
  unitCheckItems: number;
  completeUnitAssessmentItems: number;
  courseObjectiveItems: number;
  courseConstrainedItems: number;
  courseOpenTasks: number;
  koreanSentenceCount: number;
}

export interface ReadingCollectionSummary {
  collection: ReadingCollection;
  labelEn: string;
  labelKo: string;
  labelJa: string;
  count: number;
  plannedTarget: number | null;
  targetStatus: 'SOURCE_UNAVAILABLE';
  levelsCovered: LevelId[];
}

export interface UnitCoverageSummary {
  unitId: string;
  level: LevelId;
  title: string;
  authoredSentences: number;
  plannedSentences: number;
  hasGrammarLesson: boolean;
  unitCheckCount: number;
  completeUnitAssessmentCount: number;
  koreanSentenceCount: number;
}

export interface CurriculumManifestSnapshot {
  totalCourses: number;
  totalUnits: number;
  totalSentences: number;
  totalPlannedSentences: number;
  totalKoreanSentences: number;
  totalGrammarLessons: number;
  totalGrammarContrasts: number;
  totalGrammarTargets: number;
  totalSubstantiveGrammarTargets: number;
  totalReadings: number;
  totalPlannedReadings: number;
  totalKoreanReadings: number;
  totalUnitQuickCheckUnits: number;
  totalUnitQuickCheckItems: number;
  totalUnitAssessmentItems: number;
  totalGrammarTargetsAssessedHeldOut: number;
  totalCourseObjectiveItems: number;
  totalCourseConstrainedItems: number;
  totalCourseOpenTasks: number;
  totalProficiencyBandAssessments: number;
  totalProficiencyObjectiveItems: number;
  totalProficiencyConstrainedItems: number;
  totalProficiencyOpenTasks: number;
  totalProficiencyRetakeItems: number;
  totalPlacementItems: number;
  totalHeldOutAssessmentItems: number;
  courses: CourseReconciliationRow[];
  readingCollections: ReadingCollectionSummary[];
  units: UnitCoverageSummary[];
}

const ALL_READING_COLLECTIONS: ReadingCollection[] = [
  'everyday_japanese',
  'conversations',
  'stories_and_literature',
  'travel_and_culture',
  'messages_and_correspondence',
  'informational_articles',
  'academic_and_professional',
  'opinions_and_arguments',
];

export function buildCurriculumManifest(): CurriculumManifestSnapshot {
  const lessonByUnit = new Set(GRAMMAR_ACADEMY_LESSONS.map((l) => l.unitId));
  const assessedTargetIds = new Set(ALL_UNIT_ASSESSMENT_ITEMS.map((i) => i.targetId));

  const courses: CourseReconciliationRow[] = COURSE_CATALOG.map((meta) => {
    const level = meta.level;
    const unitsInCourse = CURRICULUM_UNITS.filter((u) => u.level === level);
    const sentences = SENTENCES_BY_LEVEL[level] || [];
    const authoredGrammarLessons = GRAMMAR_ACADEMY_LESSONS.filter((l) => l.level === level).length;
    const levelTargets = GRAMMAR_TARGET_INVENTORY.filter((t) => t.level === level);
    const catalogedGrammarTargets = levelTargets.length;
    const substantiveGrammarTargets = levelTargets.filter(
      (t) =>
        classifyGrammarTargetInstructionalStatus(
          GRAMMAR_TARGET_DETAILS[t.id],
          lessonByUnit.has(t.unitId)
        ) === 'COMPLETE'
    ).length;
    const authoredReadings = READING_ACADEMY_PASSAGES.filter((p) => p.level === level).length;
    const unitCheckItems = (UNIT_CHECKS_BY_LEVEL[level] || []).length;
    const completeUnitAssessmentItems = (UNIT_COMPLETE_CHECKS_BY_LEVEL[level] || []).length;
    const courseAssess = COURSE_ASSESSMENTS.find((a) => a.level === level);
    const courseConstrainedItems = COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter(
      (i) => i.level === level
    ).length;
    const koreanSentenceCount = sentences.filter((s) => Boolean(s.korean?.trim())).length;

    return {
      level,
      band: meta.band,
      title: meta.title,
      plannedUnits: meta.plannedUnits,
      authoredUnits: unitsInCourse.length,
      plannedSentences: meta.plannedSentences,
      authoredSentences: sentences.length,
      sentenceCompletionPct: Math.round((sentences.length / Math.max(1, meta.plannedSentences)) * 100),
      plannedGrammarTargets: meta.plannedGrammarTargets,
      catalogedGrammarTargets,
      substantiveGrammarTargets,
      authoredGrammarLessons,
      plannedReadings: meta.plannedReadingTexts,
      authoredReadings,
      unitCheckItems,
      completeUnitAssessmentItems,
      courseObjectiveItems: courseAssess?.objectiveItems.length || 0,
      courseConstrainedItems,
      courseOpenTasks: courseAssess?.openProductionTasks?.length || (courseAssess?.openProduction ? 1 : 0),
      koreanSentenceCount,
    };
  });

  const readingCollections: ReadingCollectionSummary[] = ALL_READING_COLLECTIONS.map((col) => {
    const matching = READING_ACADEMY_PASSAGES.filter((p) => p.collection === col);
    const levelsCovered = ALL_LEVELS.filter((lvl) => matching.some((p) => p.level === lvl));
    const meta = READING_COLLECTION_LABELS[col];
    return {
      collection: col,
      labelEn: meta.en,
      labelKo: meta.ko,
      labelJa: meta.ja,
      count: matching.length,
      plannedTarget: meta.plannedTarget,
      targetStatus: meta.targetStatus,
      levelsCovered,
    };
  });

  const units: UnitCoverageSummary[] = CURRICULUM_UNITS.map((u) => {
    const sList = SENTENCES_BY_UNIT[u.id] || [];
    return {
      unitId: u.id,
      level: u.level,
      title: u.title,
      authoredSentences: sList.length,
      plannedSentences: u.plannedSentenceBudget ?? sList.length,
      hasGrammarLesson: lessonByUnit.has(u.id),
      unitCheckCount: (UNIT_CHECKS_BY_UNIT[u.id] || []).length,
      completeUnitAssessmentCount: (UNIT_COMPLETE_CHECKS_BY_UNIT[u.id] || []).length,
      koreanSentenceCount: sList.filter((s) => Boolean(s.korean?.trim())).length,
    };
  });

  const totalKoreanReadings = READING_ACADEMY_PASSAGES.filter((p) =>
    p.blocks.every((b) => Boolean(b.korean?.trim()))
  ).length;

  return {
    totalCourses: COURSE_CATALOG.length,
    totalUnits: CURRICULUM_UNITS.length,
    totalSentences: ALL_SENTENCES.length,
    totalPlannedSentences: courses.reduce((s, c) => s + c.plannedSentences, 0),
    totalKoreanSentences: ALL_SENTENCES.filter((s) => Boolean(s.korean?.trim())).length,
    totalGrammarLessons: GRAMMAR_ACADEMY_LESSONS.length,
    totalGrammarContrasts: EXTENDED_GRAMMAR_COMPARISONS.length,
    totalGrammarTargets: GRAMMAR_TARGET_INVENTORY.length,
    totalSubstantiveGrammarTargets: courses.reduce((s, c) => s + c.substantiveGrammarTargets, 0),
    totalReadings: READING_ACADEMY_PASSAGES.length,
    totalPlannedReadings: courses.reduce((s, c) => s + c.plannedReadings, 0),
    totalKoreanReadings,
    totalUnitQuickCheckUnits: units.filter((u) => u.unitCheckCount > 0).length,
    totalUnitQuickCheckItems: ALL_UNIT_QUICK_CHECKS.length,
    totalUnitAssessmentItems: ALL_UNIT_ASSESSMENT_ITEMS.length,
    totalGrammarTargetsAssessedHeldOut: GRAMMAR_TARGET_INVENTORY.filter((t) =>
      assessedTargetIds.has(t.id)
    ).length,
    totalCourseObjectiveItems: courses.reduce((s, c) => s + c.courseObjectiveItems, 0),
    totalCourseConstrainedItems: COURSE_CONSTRAINED_PRODUCTION_ITEMS.length,
    totalCourseOpenTasks: courses.reduce((s, c) => s + c.courseOpenTasks, 0),
    totalProficiencyBandAssessments: PROFICIENCY_BAND_ASSESSMENTS.length,
    totalProficiencyObjectiveItems: PROFICIENCY_BAND_ASSESSMENTS.reduce(
      (s, p) => s + p.objectiveItems.length,
      0
    ),
    totalProficiencyConstrainedItems: PROFICIENCY_BAND_ASSESSMENTS.reduce(
      (s, p) => s + p.constrainedProductionItems.length,
      0
    ),
    totalProficiencyOpenTasks: PROFICIENCY_BAND_ASSESSMENTS.length,
    totalProficiencyRetakeItems: PROFICIENCY_BAND_ASSESSMENTS.reduce(
      (s, p) => s + p.retakeObjectiveItems.length,
      0
    ),
    totalPlacementItems: PLACEMENT_QUESTIONS.length,
    totalHeldOutAssessmentItems:
      ALL_UNIT_ASSESSMENT_ITEMS.length +
      courses.reduce((s, c) => s + c.courseObjectiveItems, 0) +
      COURSE_CONSTRAINED_PRODUCTION_ITEMS.length +
      courses.reduce((s, c) => s + c.courseOpenTasks, 0) +
      PROFICIENCY_BAND_ASSESSMENTS.reduce(
        (s, p) =>
          s +
          p.objectiveItems.length +
          p.constrainedProductionItems.length +
          1 +
          p.retakeObjectiveItems.length,
        0
      ) +
      PLACEMENT_QUESTIONS.length,
    courses,
    readingCollections,
    units,
  };
}

export const CURRICULUM_MANIFEST = buildCurriculumManifest();
export const GRAMMAR_COVERAGE_REPORT = getGrammarInventoryCoverageReport();
