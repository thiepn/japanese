import assert from 'node:assert/strict';
import test from 'node:test';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import {
  localizeCourseAssessmentBriefing,
  localizeCourseObjectiveItem,
  localizeCourseOpenTask,
  localizePlacementQuestion,
  localizeUnitQuickCheck,
} from '../data/assessmentsKoreanOverlay';
import {
  localizeDifficulty,
  localizeGenre,
  localizeRegister,
  localizeTopic,
} from '../data/bilingualGlossary';
import { localizeCourse, localizeUnit } from '../data/curriculumKoreanOverlay';
import { UNIT_DIALOGUES, localizeDialogue } from '../data/dialogues';
import { EXTENDED_GRAMMAR_COMPARISONS, GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import { localizeGrammarContrast } from '../data/grammarContrastsKoreanOverlay';
import { localizeGrammarLesson } from '../data/grammarLessonsKoreanOverlay';
import { GRAMMAR_TARGET_DETAILS_LIST } from '../data/grammarTargetDetails';
import { OMIKUJI_PROVERBS, localizeOmikuji } from '../data/japaneseCulture';
import {
  localizeReadingPassageMeta,
  localizeReadingQuestion,
} from '../data/readingQuizzesKoreanOverlay';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES, ALL_TOPICS } from '../data/sentences';
import { ALL_UNIT_QUICK_CHECKS } from '../data/unitAssessments';
import { COURSE_CATALOG, CURRICULUM_UNITS } from '../data/units';
import { createInitialAppState } from './storage';
import {
  CONJUGATION_ADJECTIVE_BANK,
  CONJUGATION_VERB_BANK,
  generateConjugationDrill,
  localizeAdjectiveFormMeta,
  localizeConjugationDrill,
  localizeVerbFormMeta,
} from './conjugation';
import {
  PARTICLE_REFERENCE,
  analyzeSentenceBreakdown,
  generateParticleCloze,
  getSentenceKoreanBridge,
  localizeClozeExplanation,
  localizeParticleGuide,
} from './linguistics';
import {
  getGradeIntervalPreview,
  getMilestoneBadges,
  getWeeklyGoalStats,
} from './srs';

const HANGUL_RE = /[가-힣]/;

function assertHangul(text: string | undefined, label: string) {
  assert.ok(
    typeof text === 'string' && text.trim().length > 0 && HANGUL_RE.test(text),
    `Expected Korean (Hangul) text for ${label}, got: ${JSON.stringify(text)}`
  );
}

test('Bunsho 2.6: protected canonical curriculum counts remain exact', () => {
  assert.equal(COURSE_CATALOG.length, 10);
  assert.equal(CURRICULUM_UNITS.length, 112);
  assert.equal(ALL_SENTENCES.length, 5420);
  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  assert.equal(GRAMMAR_TARGET_DETAILS_LIST.length, 420);
  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(EXTENDED_GRAMMAR_COMPARISONS.length, 40);
  assert.equal(UNIT_DIALOGUES.length, 20);
  assert.equal(ALL_UNIT_QUICK_CHECKS.length, 224);
  assert.equal(COURSE_ASSESSMENTS.length, 10);
  assert.equal(PLACEMENT_QUESTIONS.length, 25);
});

test('Bunsho 2.6: all 10 courses and 112 units localize cleanly to Korean while preserving English', () => {
  for (const course of COURSE_CATALOG) {
    const en = localizeCourse(course, 'en');
    const ko = localizeCourse(course, 'ko');
    assert.equal(en.title, course.title);
    assert.equal(en.objective, course.objective);
    assertHangul(ko.title, `course ${course.level} title`);
    assertHangul(ko.objective, `course ${course.level} objective`);
  }

  for (const unit of CURRICULUM_UNITS) {
    const en = localizeUnit(unit, 'en');
    const ko = localizeUnit(unit, 'ko');
    assert.equal(en.title, unit.title);
    assert.equal(en.description, unit.description);
    assertHangul(ko.title, `unit ${unit.id} title`);
    assertHangul(ko.description, `unit ${unit.id} description`);
    assert.ok(ko.grammarFocus.length > 0, `unit ${unit.id} missing grammarFocus`);
  }
});

test('Bunsho 2.6: all 5,420 core sentences have complete Korean translations and Korean Bridge notes', async () => {
  const { ensureLocalePackLoaded } = await import('./localePacks');
  await ensureLocalePackLoaded('ko', 'sentences');
  for (const s of ALL_SENTENCES) {
    assert.ok(s.english.trim().length > 0, `sentence ${s.id} missing English`);
    assertHangul(s.korean, `sentence ${s.id} korean`);
    const koBridge = getSentenceKoreanBridge(s, 'ko');
    assertHangul(koBridge, `sentence ${s.id} ko bridge`);
  }

  const sample = ALL_SENTENCES[0];
  const breakdownKo = analyzeSentenceBreakdown(sample, 'ko');
  const particleToken = breakdownKo.tokens.find((t) => t.kind === 'particle');
  if (particleToken) {
    assertHangul(particleToken.note, `sample particle token note (${particleToken.surface})`);
  }
  const cloze = generateParticleCloze(sample);
  assertHangul(localizeClozeExplanation(cloze, 'ko'), 'cloze explanation ko');
  assert.ok(!HANGUL_RE.test(localizeClozeExplanation(cloze, 'en')) || cloze.explanation.length > 0);
});

test('Bunsho 2.6: all 112 grammar lessons, 40 grammar contrasts, and 420 targets have full Korean localization & Korean Bridge', () => {
  for (const lesson of GRAMMAR_ACADEMY_LESSONS) {
    const en = localizeGrammarLesson(lesson, 'en');
    const ko = localizeGrammarLesson(lesson, 'ko');
    assert.equal(en.title, lesson.title);
    assertHangul(ko.title, `lesson ${lesson.id} title`);
    assert.ok(ko.formationRule.trim().length > 0, `lesson ${lesson.id} formationRule`);
    assertHangul(ko.coreExplanation, `lesson ${lesson.id} coreExplanation`);
    assertHangul(ko.keyTip, `lesson ${lesson.id} keyTip`);
    assertHangul(ko.koreanBridge.pattern, `lesson ${lesson.id} bridge pattern`);
    assertHangul(ko.koreanBridge.comparison, `lesson ${lesson.id} bridge comparison`);
  }

  for (const comp of EXTENDED_GRAMMAR_COMPARISONS) {
    const en = localizeGrammarContrast(comp, 'en');
    const ko = localizeGrammarContrast(comp, 'ko');
    assert.equal(en.title, comp.title);
    assert.equal(en.leftExampleTranslation, comp.leftExample.en);
    assert.equal(en.rightExampleTranslation, comp.rightExample.en);
    assertHangul(ko.title, `contrast ${comp.id} title`);
    assertHangul(ko.summary, `contrast ${comp.id} summary`);
    assertHangul(ko.leftRule, `contrast ${comp.id} leftRule`);
    assertHangul(ko.rightRule, `contrast ${comp.id} rightRule`);
    assertHangul(ko.leftExampleTranslation, `contrast ${comp.id} leftExampleTranslation`);
    assertHangul(ko.rightExampleTranslation, `contrast ${comp.id} rightExampleTranslation`);
    assertHangul(ko.koreanContrast, `contrast ${comp.id} koreanContrast`);
  }

  for (const detail of GRAMMAR_TARGET_DETAILS_LIST) {
    assertHangul(detail.koreanBridge.patternKo, `target ${detail.id} patternKo`);
    assertHangul(detail.koreanBridge.comparisonKo, `target ${detail.id} comparisonKo`);
    assertHangul(detail.koreanBridge.falseFriendWarningKo, `target ${detail.id} falseFriendWarningKo`);
    for (const ex of detail.guidedPractice) {
      assertHangul(ex.promptKo, `target ${detail.id} exercise ${ex.id} promptKo`);
      assertHangul(ex.explanationKo, `target ${detail.id} exercise ${ex.id} explanationKo`);
    }
    assertHangul(detail.independentApplication.taskPromptKo, `target ${detail.id} taskPromptKo`);
    assertHangul(detail.independentApplication.modelAnswerKo, `target ${detail.id} modelAnswerKo`);
  }
});

test('Bunsho 2.6: all 260 readings, comprehension quizzes, and 20 dialogues localize completely to Korean', () => {
  let totalQuestions = 0;
  for (const passage of READING_ACADEMY_PASSAGES) {
    const enMeta = localizeReadingPassageMeta(passage, 'en');
    const koMeta = localizeReadingPassageMeta(passage, 'ko');
    assert.equal(enMeta.title, passage.title);
    assertHangul(koMeta.title, `reading ${passage.id} title`);
    assertHangul(koMeta.setting, `reading ${passage.id} setting`);

    for (const block of passage.blocks) {
      assert.ok(block.english.trim().length > 0, `reading ${passage.id} block missing English`);
      assertHangul(block.korean, `reading ${passage.id} block ${block.id} korean`);
    }

    for (const q of passage.questions) {
      totalQuestions++;
      const enQ = localizeReadingQuestion(q, 'en');
      const koQ = localizeReadingQuestion(q, 'ko');
      assert.equal(enQ.question, q.question);
      assert.equal(koQ.options.length, q.options.length, `reading ${passage.id} question ${q.id} option count mismatch`);
      assertHangul(koQ.question, `reading ${passage.id} question ${q.id} questionKo`);
      assertHangul(koQ.explanation, `reading ${passage.id} question ${q.id} explanationKo`);
    }
  }
  assert.ok(totalQuestions >= 600, `Expected >= 600 reading quiz questions, got ${totalQuestions}`);

  for (const d of UNIT_DIALOGUES) {
    const en = localizeDialogue(d, 'en');
    const ko = localizeDialogue(d, 'ko');
    assert.equal(en.title, d.title);
    assertHangul(ko.title, `dialogue ${d.unitId} title`);
    assertHangul(ko.setting, `dialogue ${d.unitId} setting`);
  }
});

test('Bunsho 2.6: held-out assessments (224 unit checks, 10 course exams, 25 placement items) localize cleanly without changing option count', () => {
  for (const item of ALL_UNIT_QUICK_CHECKS) {
    const en = localizeUnitQuickCheck(item, 'en');
    const ko = localizeUnitQuickCheck(item, 'ko');
    assert.equal(en.prompt, item.prompt);
    assert.equal(ko.options.length, item.options.length);
    assertHangul(ko.prompt, `unit check ${item.id} promptKo`);
    assertHangul(ko.explanation, `unit check ${item.id} explanationKo`);
  }

  for (const bp of COURSE_ASSESSMENTS) {
    const koBrief = localizeCourseAssessmentBriefing(bp, 'ko');
    assertHangul(koBrief.title, `assessment ${bp.id} title`);
    assertHangul(koBrief.permittedAssistance, `assessment ${bp.id} permittedAssistance`);
    assertHangul(koBrief.scoringLimits, `assessment ${bp.id} scoringLimits`);
    assert.ok(koBrief.measuredSkills.every((s: string) => HANGUL_RE.test(s)), `assessment ${bp.id} measuredSkillsKo`);

    for (const obj of bp.objectiveItems) {
      const koObj = localizeCourseObjectiveItem(obj, 'ko');
      assert.equal(koObj.options.length, obj.options.length);
      assertHangul(koObj.prompt, `course obj ${obj.id} promptKo`);
      assertHangul(koObj.explanation, `course obj ${obj.id} explanationKo`);
    }

    const openTasks = bp.openProductionTasks || [bp.openProduction];
    for (const task of openTasks) {
      const koTask = localizeCourseOpenTask(task, 'ko');
      assertHangul(koTask.prompt, `course open ${task.id} promptKo`);
      assertHangul(koTask.constraints, `course open ${task.id} constraintsKo`);
      assertHangul(koTask.modelAnswerTranslation, `course open ${task.id} modelAnswerKo`);
      assert.ok(koTask.rubricCriteria.every((r: string) => HANGUL_RE.test(r)), `course open ${task.id} rubricCriteriaKo`);
    }
  }

  for (const pq of PLACEMENT_QUESTIONS) {
    const koPq = localizePlacementQuestion(pq, 'ko');
    assert.equal(koPq.options.length, pq.options.length);
    assertHangul(koPq.prompt, `placement ${pq.id} promptKo`);
    assertHangul(koPq.explanation, `placement ${pq.id} explanationKo`);
  }
});

test('Bunsho 2.6: bilingual glossary, conjugation dojo, particle reference, omikuji, and SRS helpers localize cleanly', () => {
  for (const diff of ['foundational', 'developing', 'confident'] as const) {
    assertHangul(localizeDifficulty(diff, 'ko'), `difficulty ${diff}`);
  }
  for (const reg of ['polite', 'plain', 'neutral', 'formal', 'written', 'academic', 'keigo', 'literary'] as const) {
    assertHangul(localizeRegister(reg, 'ko'), `register ${reg}`);
  }
  for (const genre of ['dialogue', 'email', 'diary', 'notice', 'essay', 'article', 'report', 'editorial'] as const) {
    assertHangul(localizeGenre(genre, 'ko'), `genre ${genre}`);
  }
  for (const topic of ALL_TOPICS.slice(0, 20)) {
    assertHangul(localizeTopic(topic, 'ko'), `topic ${topic}`);
  }

  for (const [p, guide] of Object.entries(PARTICLE_REFERENCE)) {
    const ko = localizeParticleGuide(guide, 'ko');
    assertHangul(ko.roleTitle, `particle ${p} roleTitle`);
    assertHangul(ko.explanation, `particle ${p} explanation`);
  }

  const drill = generateConjugationDrill(CONJUGATION_VERB_BANK[0], 'teForm', 1);
  const koDrill = localizeConjugationDrill(drill, 'ko');
  assertHangul(koDrill.targetLabel, 'conjugation drill label');
  assertHangul(koDrill.explanation, 'conjugation drill explanation');
  assertHangul(localizeVerbFormMeta('passive', 'ko').label, 'verb form passive');
  assertHangul(localizeAdjectiveFormMeta('pastNegativePlain', 'ko').label, 'adj form pastNegativePlain');
  assert.ok(CONJUGATION_ADJECTIVE_BANK.length > 0);

  for (const fortune of OMIKUJI_PROVERBS) {
    const ko = localizeOmikuji(fortune, 'ko');
    assertHangul(ko.meaning, `omikuji ${fortune.id} meaning`);
    assertHangul(ko.studyTip, `omikuji ${fortune.id} studyTip`);
  }

  const defaultState = createInitialAppState();
  const previewsKo = getGradeIntervalPreview(undefined, '2026-11-27', 'ko');
  assertHangul(previewsKo.again, 'SRS preview again ko');
  assertHangul(previewsKo.good, 'SRS preview good ko');

  const weeklyKo = getWeeklyGoalStats(defaultState.dailyLogs, 5, '2026-11-27', 'ko');
  assert.equal(weeklyKo.days.length, 7);
  assert.ok(weeklyKo.days.every((d) => HANGUL_RE.test(d.shortLabel)), 'weekly day labels ko');

  const badgesKo = getMilestoneBadges(defaultState, ALL_SENTENCES, '2026-11-27', 'ko');
  assert.ok(badgesKo.length > 0);
  assert.ok(badgesKo.every((b) => HANGUL_RE.test(b.title) && HANGUL_RE.test(b.description)), 'badges ko');
});
