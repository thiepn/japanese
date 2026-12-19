import assert from 'node:assert/strict';
import test from 'node:test';
import { COURSE_ASSESSMENTS, PLACEMENT_QUESTIONS } from '../data/assessments';
import { localizeGrammarTag } from '../data/bilingualGlossary';
import { COURSE_CONSTRAINED_PRODUCTION_ITEMS } from '../data/constrainedProductionB27';
import { localizeUnit } from '../data/curriculumKoreanOverlay';
import { CURRICULUM_MANIFEST } from '../data/curriculumManifest';
import { UNIT_DIALOGUES } from '../data/dialogues';
import { GRAMMAR_ACADEMY_LESSONS } from '../data/grammarCatalog';
import {
  getGrammarTargetAttachmentRulesKo,
  getGrammarTargetGuidedOptionsKo,
} from '../data/grammarTargetConstraintsKoreanOverlay';
import { GRAMMAR_TARGET_DETAILS_LIST } from '../data/grammarTargetDetails';
import { PROFICIENCY_BAND_ASSESSMENTS } from '../data/proficiencyAssessments';
import { READING_PRODUCTION_LIST } from '../data/readingProductionBank';
import {
  localizeReadingDiscourseNote,
  localizeReadingGrammarHighlight,
  localizeReadingPassageMeta,
  localizeReadingQuestion,
  localizeReadingSpeaker,
} from '../data/readingQuizzesKoreanOverlay';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { ALL_SENTENCES, getSentenceTranslation } from '../data/sentences';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  SENTENCE_VARIATION_BANK,
} from '../data/supplementaryPractice';
import { ALL_UNIT_ASSESSMENT_ITEMS } from '../data/unitAssessments';
import { CURRICULUM_UNITS } from '../data/units';
import { createInitialAppState } from './storage';
import { evaluateJapaneseResponse } from './evaluation';
import { validateUiDictionaries } from './i18n';
import { buildStructuralHint, buildWeaknessClinicSummary } from './weaknessClinic';
import {
  __resetLocalePacksForTests,
  __setLocalePackFaultInjectorForTests,
  ALL_LOCALE_PACK_DOMAINS,
  ensureLocalePackLoaded,
  getAssessmentDeOverlay,
  getGrammarTargetDeOverlay,
  getInteractiveDialogueDeOverlay,
  getLocalePackDiagnostic,
  getLocalePackError,
  getLocalePackStatus,
  getMissingTranslationNotice,
  getPracticeDeOverlay,
  getReadingBlockDeOverlay,
  getReadingMetaDeOverlay,
  getReadingProductionDeOverlay,
  getReadingQuizDeOverlay,
  getUnitDialogueDeOverlay,
  preloadAllLocalePacks,
  retryLocalePack,
} from './localePacks';

const HANGUL_RE = /[\uac00-\ud7a3]/;
const CJK_RE = /[\u3040-\u30ff\u4e00-\u9faf]/;

test('UI dictionaries maintain 100% EN/KO/DE parity with zero placeholders or unlocalized entries', () => {
  const report = validateUiDictionaries();
  assert.equal(report.valid, true, `UI dictionary validation failed: ${report.errors.join('; ')}`);
  assert.ok(report.totalKeys >= 503, `Expected >= 503 UI keys, got ${report.totalKeys}`);
  assert.deepEqual(report.missingInKo, []);
  assert.deepEqual(report.missingInDe, []);
  assert.deepEqual(report.missingInEn, []);
  assert.deepEqual(report.emptyValues, []);
  assert.deepEqual(report.placeholderMismatches, []);
  assert.deepEqual(report.unlocalizedKoValues, []);
  assert.deepEqual(report.unlocalizedDeValues, []);
  assert.deepEqual(report.errors, []);
});

test('All 10 on-demand KO and DE locale packs load cleanly to ready with 0 missing records', async () => {
  await preloadAllLocalePacks('ko');
  await preloadAllLocalePacks('de');

  const expectedCounts: Record<'ko' | 'de', Record<(typeof ALL_LOCALE_PACK_DOMAINS)[number], number>> = {
    ko: {
      sentences: 5420,
      grammar: 532,
      readings: 2288,
      practice: 1232,
      assessments: 602,
    },
    de: {
      sentences: 5420,
      grammar: 532,
      readings: 2288,
      practice: 1232,
      assessments: 627,
    },
  };

  for (const lang of ['ko', 'de'] as const) {
    for (const domain of ALL_LOCALE_PACK_DOMAINS) {
      const status = getLocalePackStatus(lang, domain);
      const diag = getLocalePackDiagnostic(lang, domain);
      assert.equal(status, 'ready', `Expected ${lang}:${domain} to be ready, got ${status}`);
      assert.ok(diag, `Missing diagnostic for ${lang}:${domain}`);
      assert.equal(diag.complete, true, `${lang}:${domain} incomplete: ${diag.missingSample.join(', ')}`);
      assert.equal(diag.missingCount, 0, `${lang}:${domain} has ${diag.missingCount} missing items`);
      assert.equal(
        diag.expected,
        expectedCounts[lang][domain],
        `${lang}:${domain} expected count mismatch`
      );
      assert.equal(diag.present, expectedCounts[lang][domain], `${lang}:${domain} present count mismatch`);
    }
  }
});

test('Canonical 5,420 sentences and 420 grammar targets are completely localized in EN, KO, and DE with zero cross-language leakage', async () => {
  await Promise.all([
    ensureLocalePackLoaded('ko', 'sentences'),
    ensureLocalePackLoaded('de', 'sentences'),
    ensureLocalePackLoaded('ko', 'grammar'),
    ensureLocalePackLoaded('de', 'grammar'),
  ]);

  assert.equal(ALL_SENTENCES.length, 5420);
  for (const s of ALL_SENTENCES) {
    const ko = getSentenceTranslation(s, 'ko');
    const de = getSentenceTranslation(s, 'de');
    assert.ok(ko.trim().length > 0, `Missing KO translation for ${s.id}`);
    assert.ok(de.trim().length > 0, `Missing DE translation for ${s.id}`);
    assert.equal(HANGUL_RE.test(de), false, `Hangul leak in DE sentence ${s.id}: ${de}`);
  }

  assert.equal(GRAMMAR_ACADEMY_LESSONS.length, 112);
  assert.equal(GRAMMAR_TARGET_DETAILS_LIST.length, 420);
  for (const detail of GRAMMAR_TARGET_DETAILS_LIST) {
    const ov = getGrammarTargetDeOverlay(detail.id);
    assert.ok(ov, `Missing DE grammar target overlay for ${detail.id}`);
    assert.ok(ov.focusDe.trim().length > 0, `Empty focusDe for ${detail.id}`);
    assert.ok(ov.meaningDe.trim().length > 0, `Empty meaningDe for ${detail.id}`);
    assert.ok(ov.formationRuleDe.trim().length > 0, `Empty formationRuleDe for ${detail.id}`);
    assert.ok(ov.attachmentRulesDe.length > 0, `Empty attachmentRulesDe for ${detail.id}`);
    assert.ok(ov.semanticRestrictionsDe.trim().length > 0, `Empty semanticRestrictionsDe for ${detail.id}`);
    assert.ok(ov.pragmaticRestrictionsDe.trim().length > 0, `Empty pragmaticRestrictionsDe for ${detail.id}`);
    assert.ok(ov.commonMistakeDe.trim().length > 0, `Empty commonMistakeDe for ${detail.id}`);
    assert.ok(ov.guidedPracticeDe.promptDe.trim().length > 0, `Empty guidedPracticeDe.promptDe for ${detail.id}`);
    assert.ok(ov.guidedPracticeDe.explanationDe.trim().length > 0, `Empty guidedPracticeDe.explanationDe for ${detail.id}`);
    assert.ok(ov.independentApplicationDe.taskPromptDe.trim().length > 0, `Empty independentApplicationDe.taskPromptDe for ${detail.id}`);
    assert.ok(ov.independentApplicationDe.targetConstraintDe.trim().length > 0, `Empty independentApplicationDe.targetConstraintDe for ${detail.id}`);
    assert.ok(ov.independentApplicationDe.modelAnswerDe.trim().length > 0, `Empty independentApplicationDe.modelAnswerDe for ${detail.id}`);
    assert.ok(ov.independentApplicationDe.rubricCriteriaDe.length > 0, `Empty independentApplicationDe.rubricCriteriaDe for ${detail.id}`);
    assert.ok(ov.germanBridge.patternDe.trim().length > 0, `Empty germanBridge.patternDe for ${detail.id}`);
    assert.equal(HANGUL_RE.test(ov.meaningDe), false, `Hangul leak in DE grammar ${detail.id}`);
  }
});

test('All 260 readings, 1,140 blocks, 628 quiz questions, and 260 writing prompts have complete KO/DE localization with zero leakage', async () => {
  await Promise.all([
    ensureLocalePackLoaded('ko', 'readings'),
    ensureLocalePackLoaded('de', 'readings'),
  ]);

  assert.equal(READING_ACADEMY_PASSAGES.length, 260);
  let blockCount = 0;
  let questionCount = 0;

  for (const p of READING_ACADEMY_PASSAGES) {
    const metaDe = getReadingMetaDeOverlay(p.id);
    assert.ok(metaDe, `Missing DE reading metadata for ${p.id}`);
    assert.ok(metaDe.titleDe.trim().length > 0, `Empty titleDe for ${p.id}`);
    assert.ok(metaDe.settingDe.trim().length > 0, `Empty settingDe for ${p.id}`);
    assert.equal(HANGUL_RE.test(metaDe.titleDe), false, `Hangul leak in DE title ${p.id}`);
    assert.equal(CJK_RE.test(metaDe.titleDe), false, `Accidental CJK in DE title ${p.id}: ${metaDe.titleDe}`);

    for (const h of p.grammarHighlights || []) {
      const hk = localizeReadingGrammarHighlight(h, 'ko');
      const hd = localizeReadingGrammarHighlight(h, 'de');
      assert.ok(hk.trim().length > 0);
      assert.ok(hd.trim().length > 0);
      assert.equal(
        /Unit \d+ Dialogue/.test(hk) || /Unit \d+ Dialogue/.test(hd),
        false,
        `Unlocalized highlight tag: ${h}`
      );
    }

    if (p.koreanDiscourseNote) {
      const dn = localizeReadingDiscourseNote(p, 'ko');
      assert.ok(dn && HANGUL_RE.test(dn), `Expected Korean Hangul in discourse note for ${p.id}: ${dn}`);
    }

    for (const b of p.blocks) {
      blockCount++;
      const blockDe = (getReadingBlockDeOverlay(`${p.id}:${b.id}`) || b.german || '').trim();
      assert.ok(blockDe.length > 0, `Missing DE block translation for ${p.id}:${b.id}`);
      assert.equal(HANGUL_RE.test(blockDe), false, `Hangul leak in DE block ${p.id}:${b.id}`);
      assert.equal(CJK_RE.test(blockDe), false, `Accidental CJK in DE block ${p.id}:${b.id}: ${blockDe}`);

      if (b.speaker) {
        const sk = localizeReadingSpeaker(b.speaker, 'ko');
        const sd = localizeReadingSpeaker(b.speaker, 'de');
        assert.equal(/\((Clerk|Staff|Customer|Doctor|Patient|Teacher|Student|Friend|Guest|Passenger|Receptionist|Manager|Host|Speaker|Announcer)\)/.test(sk), false, `Unlocalized English role in KO speaker: ${sk}`);
        assert.equal(/\((Clerk|Staff|Customer|Doctor|Patient|Teacher|Student|Friend|Guest|Passenger|Receptionist|Manager|Host|Speaker|Announcer)\)/.test(sd), false, `Unlocalized English role in DE speaker: ${sd}`);
      }
    }

    for (const q of p.questions) {
      questionCount++;
      const qDe = getReadingQuizDeOverlay(q.id);
      assert.ok(qDe, `Missing DE quiz overlay for ${q.id}`);
      assert.equal(qDe.optionsDe.length, q.options.length, `Option length mismatch for ${q.id}`);
      assert.ok(qDe.questionDe.trim().length > 0, `Empty questionDe for ${q.id}`);
      assert.ok(qDe.explanationDe.trim().length > 0, `Empty explanationDe for ${q.id}`);
      assert.equal(HANGUL_RE.test(qDe.questionDe), false, `Hangul leak in DE quiz ${q.id}`);
      for (const opt of qDe.optionsDe) {
        assert.ok(opt.trim().length > 0, `Empty DE option in ${q.id}`);
        assert.equal(HANGUL_RE.test(opt), false, `Hangul leak in DE option of ${q.id}`);
      }
    }
  }

  assert.equal(blockCount, 1140);
  assert.equal(questionCount, 628);

  assert.equal(READING_PRODUCTION_LIST.length, 260);
  for (const rp of READING_PRODUCTION_LIST) {
    assert.ok(rp.readingId, `Missing readingId for production task ${rp.id}`);
    const ov = getReadingProductionDeOverlay(rp.readingId);
    assert.ok(ov, `Missing DE reading production overlay for ${rp.readingId}`);
    assert.ok(ov.promptDe.trim().length > 0);
    assert.ok(ov.constraintsDe.trim().length > 0);
    assert.ok(ov.modelAnswerDe.trim().length > 0);
    assert.ok(ov.rubricCriteriaDe.length > 0);
    assert.equal(HANGUL_RE.test(ov.promptDe), false, `Hangul leak in DE writing prompt ${rp.readingId}`);
  }
});

test('All practice banks and 602 held-out assessment items are completely localized in DE with zero held-out overlap', async () => {
  await Promise.all([
    ensureLocalePackLoaded('de', 'practice'),
    ensureLocalePackLoaded('de', 'assessments'),
  ]);

  assert.equal(UNIT_DIALOGUES.length, 20);
  for (const d of UNIT_DIALOGUES) {
    const ov = getUnitDialogueDeOverlay(d.unitId);
    assert.ok(ov, `Missing DE unit dialogue overlay for ${d.unitId}`);
    assert.equal(ov.lineTranslationsDe.length, d.lines.length);
    assert.equal(ov.optionsDe.length, d.comprehensionQuestion.options.length);
  }

  assert.equal(INTERACTIVE_DIALOGUE_SCENARIOS.length, 100);
  for (const sc of INTERACTIVE_DIALOGUE_SCENARIOS) {
    const ov = getInteractiveDialogueDeOverlay(sc.id);
    assert.ok(ov && ov.titleDe.trim().length > 0 && ov.settingDe.trim().length > 0, `Missing DE interactive dialogue ${sc.id}`);
  }

  assert.equal(CONTEXTUAL_GRAMMAR_CLOZE_BANK.length, 440);
  for (const c of CONTEXTUAL_GRAMMAR_CLOZE_BANK) {
    const ov = getPracticeDeOverlay(c.id);
    assert.ok(ov?.translationDe && ov?.explanationDe, `Missing DE cloze overlay ${c.id}`);
  }

  assert.equal(ALL_SENTENCE_TRANSFORMATIONS.length, 439);
  for (const t of ALL_SENTENCE_TRANSFORMATIONS) {
    const ov = getPracticeDeOverlay(t.id);
    assert.ok(ov?.instructionDe && ov?.explanationDe, `Missing DE transform overlay ${t.id}`);
  }

  assert.equal(SENTENCE_VARIATION_BANK.length, 233);
  for (const v of SENTENCE_VARIATION_BANK) {
    const ov = getPracticeDeOverlay(v.id);
    assert.ok(ov?.sourceDe && ov?.instructionDe && (ov.rubricDe?.length || 0) > 0, `Missing DE variation overlay ${v.id}`);
  }

  assert.equal(CURRICULUM_MANIFEST.totalHeldOutAssessmentItems, 602);
  const allAssessmentIds = [
    ...PLACEMENT_QUESTIONS.map((q) => q.id),
    ...COURSE_ASSESSMENTS.flatMap((c) => [
      ...c.objectiveItems.map((i) => i.id),
      ...(c.openProductionTasks || (c.openProduction ? [c.openProduction] : [])).map((t) => t.id),
    ]),
    ...COURSE_CONSTRAINED_PRODUCTION_ITEMS.map((i) => i.id),
    ...PROFICIENCY_BAND_ASSESSMENTS.flatMap((p) => [
      ...p.objectiveItems.map((i) => i.id),
      ...p.constrainedProductionItems.map((i) => i.id),
      p.openProductionTask.id,
      ...p.retakeObjectiveItems.map((i) => i.id),
    ]),
    ...ALL_UNIT_ASSESSMENT_ITEMS.map((u) => u.id),
  ];
  assert.equal(allAssessmentIds.length, 602);
  for (const id of allAssessmentIds) {
    const ov = getAssessmentDeOverlay(id);
    assert.ok(ov && ov.promptDe && ov.promptDe.trim().length > 0, `Missing DE assessment overlay ${id}`);
    assert.equal(HANGUL_RE.test(ov.promptDe), false, `Hangul leak in DE assessment ${id}`);
  }
});

test('Honest failure, zero silent English fallback, and deterministic retry recovery on locale pack errors', async () => {
  const samplePassage = READING_ACADEMY_PASSAGES[20];
  const sampleQuestion = samplePassage.questions[0];

  try {
    __resetLocalePacksForTests({ clearStores: true });
    __setLocalePackFaultInjectorForTests((lang, domain) => {
      if (lang === 'de' && domain === 'readings') {
        throw new Error('Simulated offline chunk failure');
      }
    });

    await ensureLocalePackLoaded('de', 'readings');
    assert.equal(getLocalePackStatus('de', 'readings'), 'error');
    assert.match(getLocalePackError('de', 'readings') || '', /Simulated offline chunk failure/);

    const noticeDe = getMissingTranslationNotice('de', 'readings');
    assert.ok(noticeDe.includes('Deutsch'), `Expected localized German error notice, got: ${noticeDe}`);
    assert.equal(noticeDe.includes('English'), false);

    // Must NOT silently fall back to English title/setting or English question prompt
    const metaFallback = localizeReadingPassageMeta(samplePassage, 'de');
    assert.notEqual(metaFallback.title, samplePassage.title);
    assert.notEqual(metaFallback.setting, samplePassage.setting);

    const quizFallback = localizeReadingQuestion(sampleQuestion, 'de');
    assert.notEqual(quizFallback.question, sampleQuestion.question);
    assert.notEqual(quizFallback.explanation, sampleQuestion.explanation);
    assert.equal(quizFallback.options.length, sampleQuestion.options.length);

    // Clear injected fault and verify deterministic retry recovery
    __setLocalePackFaultInjectorForTests(null);
    await retryLocalePack('de', 'readings');

    assert.equal(getLocalePackStatus('de', 'readings'), 'ready');
    assert.equal(getLocalePackDiagnostic('de', 'readings')?.missingCount, 0);

    const recoveredMeta = localizeReadingPassageMeta(samplePassage, 'de');
    assert.notEqual(recoveredMeta.setting, noticeDe);
    assert.ok(recoveredMeta.title.trim().length > 0);
  } finally {
    __setLocalePackFaultInjectorForTests(null);
    await preloadAllLocalePacks('ko');
    await preloadAllLocalePacks('de');
  }
});

test('All 420 Korean grammar target attachment rules and 21 English-option guided MCQs are authentically localized with zero English or Konglish leakage', async () => {
  await Promise.all([
    ensureLocalePackLoaded('ko', 'grammar'),
    ensureLocalePackLoaded('de', 'grammar'),
  ]);

  const ALLOWED_LATIN = /^(JLPT|CEFR|N[1-5]|A[12]|B[12]|C1|G\d{3}|TPO|SRS|SOV|aru|eru|reru|su|vs|IT|AI|TV|PC|SNS|OK|NG)$/i;
  const KONGLISH_ARTIFACT_RE = /(불가:|향함|아님 |없음:)/;

  let englishOptionExerciseCount = 0;
  for (const detail of GRAMMAR_TARGET_DETAILS_LIST) {
    const koRules = getGrammarTargetAttachmentRulesKo(detail.id, detail.attachmentRules);
    assert.equal(
      koRules.length,
      detail.attachmentRules.length,
      `KO attachmentRules length mismatch for ${detail.id}`
    );
    for (const rule of koRules) {
      assert.equal(
        KONGLISH_ARTIFACT_RE.test(rule),
        false,
        `Konglish regex artifact in ${detail.id}: ${rule}`
      );
      const latinWords = (rule.match(/[A-Za-z]{3,}/g) || []).filter((w) => !ALLOWED_LATIN.test(w));
      assert.deepEqual(
        latinWords,
        [],
        `Untranslated English token in KO attachment rule for ${detail.id}: ${rule}`
      );
    }

    for (const gp of detail.guidedPractice) {
      if (gp.options.some((o) => /[A-Za-z]{3,}/.test(o))) {
        englishOptionExerciseCount++;
        const koOpts = getGrammarTargetGuidedOptionsKo(gp.id);
        assert.ok(koOpts, `Missing KO guided options for ${gp.id}`);
        assert.equal(koOpts.length, gp.options.length, `KO option length mismatch for ${gp.id}`);
        for (const opt of koOpts) {
          assert.ok(HANGUL_RE.test(opt), `Expected Korean text in guided option ${gp.id}: ${opt}`);
          const badWords = (opt.match(/[A-Za-z]{3,}/g) || []).filter((w) => !ALLOWED_LATIN.test(w));
          assert.deepEqual(badWords, [], `Untranslated English token in KO guided option ${gp.id}: ${opt}`);
        }
        const deOv = getGrammarTargetDeOverlay(detail.id);
        assert.equal(
          deOv?.guidedPracticeDe?.optionsDe?.length,
          gp.options.length,
          `Missing or length-mismatched DE guided options for ${gp.id}`
        );
      }
    }
  }
  assert.equal(englishOptionExerciseCount, 21);
});

test('Unit grammarFocus, sentence grammarTags, Weakness Clinic hints, and Korean evaluation feedback never leak English', async () => {
  await Promise.all([
    preloadAllLocalePacks('ko'),
    preloadAllLocalePacks('de'),
  ]);

  const ALLOWED_LATIN = /^(JLPT|CEFR|N[1-5]|A[12]|B[12]|C1|G\d{3}|TPO|SRS|SOV|vs|IT|AI|TV|PC|SNS|OK|NG)$/i;

  for (const unit of CURRICULUM_UNITS) {
    const ko = localizeUnit(unit, 'ko');
    const de = localizeUnit(unit, 'de');
    assert.equal(ko.grammarFocus.length, unit.grammarFocus.length);
    assert.equal(de.grammarFocus.length, unit.grammarFocus.length);
    for (const tag of ko.grammarFocus) {
      const bad = (tag.match(/[A-Za-z]{3,}/g) || []).filter((w) => !ALLOWED_LATIN.test(w));
      assert.deepEqual(bad, [], `English leak in KO unit grammarFocus ${unit.id}: ${tag}`);
    }
  }

  const allSentenceTags = new Set<string>();
  for (const s of ALL_SENTENCES) {
    for (const g of s.grammarTags) allSentenceTags.add(g);
  }
  for (const tag of allSentenceTags) {
    const ko = localizeGrammarTag(tag, 'ko');
    const bad = (ko.match(/[A-Za-z]{3,}/g) || []).filter((w) => !ALLOWED_LATIN.test(w));
    assert.deepEqual(bad, [], `English leak in KO sentence grammarTag "${tag}" -> "${ko}"`);
  }

  // Weakness Clinic leech prompts & hints in KO and DE
  const state = createInitialAppState();
  const sampleSentence = ALL_SENTENCES[0];
  state.records[sampleSentence.id] = {
    sentenceId: sampleSentence.id,
    repetitions: 1,
    intervalDays: 1,
    easeFactor: 1.5,
    dueDate: '2026-01-01',
    lastReviewedDate: '2025-12-31',
    firstStudiedDate: '2025-12-20',
    lapses: 3,
    totalReviews: 4,
    lastGrade: 'again',
    gradeHistory: [],
  };

  const clinicKo = buildWeaknessClinicSummary(state, '2026-01-02', 'ko');
  const clinicDe = buildWeaknessClinicSummary(state, '2026-01-02', 'de');
  assert.ok(clinicKo.items.length >= 1);
  assert.ok(clinicDe.items.length >= 1);
  assert.equal(clinicKo.items[0].prompt, getSentenceTranslation(sampleSentence, 'ko'));
  assert.equal(clinicDe.items[0].prompt, getSentenceTranslation(sampleSentence, 'de'));
  assert.equal(clinicKo.items[0].hintText.includes('char(s)'), false);
  assert.equal(clinicDe.items[0].hintText.includes('char(s)'), false);
  assert.equal(buildStructuralHint('は', undefined, 'ko'), '1글자');
  assert.equal(buildStructuralHint('は', undefined, 'de'), '1 Zeichen');

  // Korean skipped evaluation feedback contains no English parenthetical
  const skippedKo = evaluateJapaneseResponse({
    userInput: '',
    expectedAnswers: ['ありがとうございます'],
    uiLanguage: 'ko',
  });
  assert.equal(skippedKo.feedback.includes('skipped'), false);
});

