import { EXTENDED_GRAMMAR_COMPARISONS } from '../data/grammarCatalog';
import { localizeGrammarContrast } from '../data/grammarContrastsKoreanOverlay';
import { GRAMMAR_TARGET_DETAILS_LIST } from '../data/grammarTargetDetails';
import { READING_ACADEMY_PASSAGES } from '../data/readings';
import { READING_PRODUCTION_BANK } from '../data/readingProductionBank';
import {
  classifySentenceProductionEligibility,
  getSentenceEvaluationAlternatives,
  isSafeCommaOmission,
} from '../data/sentenceProductionAlternatives';
import { ALL_SENTENCES } from '../data/sentences';
import {
  ALL_SENTENCE_TRANSFORMATIONS,
  CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  ContextualGrammarClozeItem,
  INTERACTIVE_DIALOGUE_SCENARIOS,
  MORPHOLOGICAL_TRANSFORMATION_BANK,
  PRAGMATIC_TRANSFORMATION_BANK,
  SENTENCE_VARIATION_BANK,
  SentenceTransformationItem,
} from '../data/supplementaryPractice';
import { CURRICULUM_UNITS } from '../data/units';
import {
  ALL_LEVELS,
  EvaluationOutcome,
  GrammarReviewRecord,
  LevelId,
  MistakeEntry,
  PracticeActivityRecord,
  SentenceItem,
  SentenceReviewRecord,
  UiLanguage,
} from '../types/curriculum';
import {
  CONJUGATION_VERB_BANK,
  conjugateVerb,
  localizeVerbFormMeta,
  VerbFormKey,
} from './conjugation';
import {
  evaluateJapaneseResponse,
  EvaluationResult,
  normalizeJapaneseConservative,
} from './evaluation';
import { generateParticleCloze, generateScrambleTiles, ScrambleTile } from './linguistics';
import { getLocalDateString } from './srs';
import { permuteOptions, PermutedOption } from './optionPermutation';
import { getSentenceTranslation, t3 } from './i18n';

export interface DiffSegment {
  text: string;
  status: 'match' | 'missing' | 'extra' | 'mismatch';
}

export interface DictationEvaluationResult extends EvaluationResult {
  diffSegments: DiffSegment[];
  expectedJapanese: string;
  expectedKana: string;
  transcriptRevealed: boolean;
  kanaOnlyAccepted: boolean;
}

export interface ListeningOrTranslationMcq {
  id: string;
  sentence: SentenceItem;
  promptText: string;
  permutedOptions: PermutedOption<string>[];
  correctLogicalIndex: number;
  logicalOptions: string[];
}

export interface ScrambleGradeResult {
  outcome: EvaluationOutcome;
  mode: 'exact' | 'flexible';
  matchedForm: 'exact' | 'curated_alternative' | 'mismatch';
  userSentence: string;
  expectedSentence: string;
  feedbackEn: string;
  feedbackKo: string;
  feedbackDe: string;
}

export interface GrammarErrorCorrectionItem {
  id: string;
  targetId: string;
  unitId: string;
  level: LevelId;
  incorrectJa: string;
  correctedJa: string;
  explanationEn: string;
  explanationKo: string;
  canonicalForm: string;
  provenance: 'grammar_detail_common_mistake';
}

export interface ContrastiveGrammarDrillItem {
  id: string;
  contrastId: string;
  level: LevelId;
  titleEn: string;
  titleKo: string;
  titleDe: string;
  promptJa: string;
  meaningEn: string;
  meaningKo: string;
  meaningDe: string;
  options: [string, string];
  correctIndex: 0 | 1;
  explanationEn: string;
  explanationKo: string;
  explanationDe: string;
  koreanContrast: string;
}

export type MixedSessionItemKind =
  | 'typed_recall'
  | 'dictation'
  | 'listening_comprehension'
  | 'grammar_cloze'
  | 'particle_cloze'
  | 'transformation'
  | 'error_correction';

export interface MixedSessionItem {
  id: string;
  kind: MixedSessionItemKind;
  level: LevelId;
  unitId?: string;
  targetId?: string;
  sentence?: SentenceItem;
  grammarCloze?: ContextualGrammarClozeItem;
  transformation?: SentenceTransformationItem;
  errorCorrection?: GrammarErrorCorrectionItem;
}

/**
 * Compute conservative character-level diff between learner input and target Japanese
 * for Typed Dictation and Typed Recall feedback.
 */
export function computeJapaneseDiffSegments(
  userInput: string,
  expectedTarget: string
): DiffSegment[] {
  const normUser = normalizeJapaneseConservative(userInput);
  const normExp = normalizeJapaneseConservative(expectedTarget);
  if (!normUser) {
    return [{ text: normExp, status: 'missing' }];
  }
  if (normUser === normExp) {
    return [{ text: normExp, status: 'match' }];
  }

  const uChars = Array.from(normUser);
  const eChars = Array.from(normExp);
  const m = uChars.length;
  const n = eChars.length;

  // Classic LCS DP over short Japanese sentence lengths (<= 120 chars)
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (uChars[i] === eChars[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const segments: DiffSegment[] = [];
  const push = (text: string, status: DiffSegment['status']) => {
    const last = segments[segments.length - 1];
    if (last && last.status === status) {
      last.text += text;
    } else {
      segments.push({ text, status });
    }
  };

  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (uChars[i] === eChars[j]) {
      push(uChars[i], 'match');
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      push(uChars[i], 'extra');
      i++;
    } else {
      push(eChars[j], 'missing');
      j++;
    }
  }
  while (i < m) {
    push(uChars[i], 'extra');
    i++;
  }
  while (j < n) {
    push(eChars[j], 'missing');
    j++;
  }
  return segments;
}

/**
 * Five explicit objective-specific evaluation policies (Bunshō 3.1 Part XII):
 * 1. `exact_recall`           — Exact canonical phrasing or orthographic kana variant (strict wording; safe comma only).
 * 2. `constrained_production` — Target grammar/transformation form with explicit key components & constraint checks.
 * 3. `dictation`              — Audio-first spelling fidelity (strictKanji optional; long vowel/small kana/voicing preserved).
 * 4. `flexible_translation`   — Accepts canonical, orthographic kana, safe comma omission, AND curated word-order/lexical/register/semantic alternatives.
 * 5. `open_application`       — Open-ended production (dialogues/variations/reading writing) requiring explicit rubric self-assessment (never auto-marked correct without explicit match).
 */
export type PracticeEvaluationPolicy =
  | 'exact_recall'
  | 'constrained_production'
  | 'dictation'
  | 'flexible_translation'
  | 'open_application';

export interface PolicyEvaluationResult extends EvaluationResult {
  policy: PracticeEvaluationPolicy;
  matchedAlternativeCategory?:
    | 'canonical'
    | 'orthographic'
    | 'safe_comma_omitted'
    | 'word_order'
    | 'lexical'
    | 'register'
    | 'semantic'
    | 'none';
  commaOmissionSafe: boolean;
}

/**
 * Build valid expected Japanese surface + orthographic kana forms for a canonical sentence.
 * Respects `isSafeCommaOmission()` so commas are NEVER stripped when omission risks ambiguity or list collapse.
 */
export function getExpectedFormsForSentence(
  sentence: SentenceItem,
  options: { includeCuratedAlternatives?: boolean; strictKanji?: boolean } = {}
): string[] {
  const alts = getSentenceEvaluationAlternatives(sentence);
  const forms = new Set<string>();
  forms.add(alts.canonical);
  if (!options.strictKanji) {
    for (const ortho of alts.orthographicVariants) {
      forms.add(ortho);
    }
  }
  for (const commaForm of alts.safeCommaOmitted) {
    if (options.strictKanji && commaForm !== alts.canonical.replace(/、/g, '')) {
      continue;
    }
    forms.add(commaForm);
  }
  if (options.includeCuratedAlternatives) {
    for (const w of alts.wordOrderAlternatives) forms.add(w);
    for (const l of alts.lexicalAlternatives) forms.add(l);
    for (const r of alts.registerAlternatives) forms.add(r);
    for (const s of alts.semanticAlternatives) forms.add(s);
  }
  return Array.from(forms);
}

/**
 * Objective-specific evaluation dispatcher enforcing all 5 Bunshō 3.1 policies
 * while preserving the exact 6-outcome evaluation contract (`evaluation.ts`).
 */
export function evaluatePracticeByObjective(params: {
  policy: PracticeEvaluationPolicy;
  userInput: string;
  sentence?: SentenceItem;
  expectedAnswers?: string[];
  requiredKeyComponents?: string[];
  uiLanguage?: UiLanguage;
  strictKanji?: boolean;
  selfAssessedConfirmed?: boolean;
}): PolicyEvaluationResult {
  const lang = params.uiLanguage || 'en';
  const trimmed = params.userInput.trim();

  if (params.policy === 'open_application') {
    if (!trimmed) {
      const skipped = evaluateJapaneseResponse({
        userInput: '',
        expectedAnswers: params.expectedAnswers || [''],
        uiLanguage: lang,
      });
      return {
        ...skipped,
        policy: 'open_application',
        matchedAlternativeCategory: 'none',
        commaOmissionSafe: true,
      };
    }
    if (params.selfAssessedConfirmed) {
      return {
        outcome: 'self_assessed',
        normalizedInput: normalizeJapaneseConservative(trimmed),
        matchedAnswer: undefined,
        feedback: t3(lang, {
          en: 'Recorded as self-assessed using the activity rubric.',
          ko: '루브릭 기준에 따라 자가 평가로 기록되었습니다.',
          de: 'Anhand der Kriterienliste als Selbstbewertung gespeichert.',
        }),
        policy: 'open_application',
        matchedAlternativeCategory: 'none',
        commaOmissionSafe: true,
      };
    }
    // Check if learner typed an explicit expected model/alternative verbatim
    if (params.expectedAnswers && params.expectedAnswers.length > 0) {
      const direct = evaluateJapaneseResponse({
        userInput: trimmed,
        expectedAnswers: params.expectedAnswers,
        requiredKeyComponents: params.requiredKeyComponents,
        uiLanguage: lang,
      });
      if (direct.outcome === 'correct') {
        return {
          ...direct,
          policy: 'open_application',
          matchedAlternativeCategory: 'canonical',
          commaOmissionSafe: true,
        };
      }
      // For open application, non-matching non-empty Japanese stays `unrecognized` until learner self-assesses against rubric
      return {
        ...direct,
        outcome: direct.outcome === 'partial' ? 'partial' : 'unrecognized',
        feedback: t3(lang, {
          en: 'Open production response recorded. Compare with the model answer and rubric to self-assess.',
          ko: '자유 작문 응답입니다. 모범 답안과 루브릭을 확인한 뒤 자가 평가로 완료하세요.',
          de: 'Freie Antwort erfasst. Vergleiche sie mit der Musterlösung und den Kriterien zur Selbstbewertung.',
        }),
        policy: 'open_application',
        matchedAlternativeCategory: 'none',
        commaOmissionSafe: true,
      };
    }
    return {
      outcome: 'unrecognized',
      normalizedInput: normalizeJapaneseConservative(trimmed),
      feedback: t3(lang, {
        en: 'Response recorded. Use the rubric to complete self-assessment.',
        ko: '응답을 입력했습니다. 루브릭으로 자가 평가를 완료하세요.',
        de: 'Antwort erfasst. Schließe die Selbstbewertung anhand der Kriterien ab.',
      }),
      policy: 'open_application',
      matchedAlternativeCategory: 'none',
      commaOmissionSafe: true,
    };
  }

  const sentence = params.sentence;
  const alts = sentence ? getSentenceEvaluationAlternatives(sentence) : null;
  const commaAudit = sentence ? isSafeCommaOmission(sentence.japanese) : { safe: true };

  const expectedAnswers =
    params.expectedAnswers && params.expectedAnswers.length > 0
      ? params.expectedAnswers
      : sentence
      ? getExpectedFormsForSentence(sentence, {
          includeCuratedAlternatives: params.policy === 'flexible_translation',
          strictKanji: Boolean(params.strictKanji),
        })
      : [];

  const keySegments =
    params.requiredKeyComponents ||
    (sentence
      ? sentence.segments
          .map((seg) => seg.text.replace(/[。、！？「」]/g, '').trim())
          .filter((t) => t.length >= 2)
          .slice(0, 3)
      : []);

  const base = evaluateJapaneseResponse({
    userInput: params.userInput,
    expectedAnswers,
    requiredKeyComponents: keySegments,
    strictOrthography: !commaAudit.safe,
    uiLanguage: lang,
  });

  let matchedAlternativeCategory: PolicyEvaluationResult['matchedAlternativeCategory'] = 'none';
  if (base.outcome === 'correct' && alts) {
    const normIn = normalizeJapaneseConservative(params.userInput);
    if (normIn === normalizeJapaneseConservative(alts.canonical)) {
      matchedAlternativeCategory = 'canonical';
    } else if (alts.orthographicVariants.some((v) => normalizeJapaneseConservative(v) === normIn)) {
      matchedAlternativeCategory = 'orthographic';
    } else if (alts.safeCommaOmitted.some((v) => normalizeJapaneseConservative(v) === normIn)) {
      matchedAlternativeCategory = 'safe_comma_omitted';
    } else if (alts.wordOrderAlternatives.some((v) => normalizeJapaneseConservative(v) === normIn)) {
      matchedAlternativeCategory = 'word_order';
    } else if (alts.lexicalAlternatives.some((v) => normalizeJapaneseConservative(v) === normIn)) {
      matchedAlternativeCategory = 'lexical';
    } else if (alts.registerAlternatives.some((v) => normalizeJapaneseConservative(v) === normIn)) {
      matchedAlternativeCategory = 'register';
    } else if (alts.semanticAlternatives.some((v) => normalizeJapaneseConservative(v) === normIn)) {
      matchedAlternativeCategory = 'semantic';
    }
  } else if (base.outcome === 'correct') {
    matchedAlternativeCategory = 'canonical';
  }

  return {
    ...base,
    policy: params.policy,
    matchedAlternativeCategory,
    commaOmissionSafe: commaAudit.safe,
  };
}

/**
 * Evaluate Typed Japanese Recall or EN/KO -> JP Active Translation.
 * Uses `flexible_translation` policy when translating from EN/KO, or `exact_recall` when specified.
 * Preserves the exact 6-outcome evaluation contract from `evaluation.ts`.
 */
export function evaluateTypedRecall(
  userInput: string,
  sentence: SentenceItem,
  uiLanguage: UiLanguage = 'en',
  policy: 'exact_recall' | 'flexible_translation' = 'flexible_translation'
): PolicyEvaluationResult {
  return evaluatePracticeByObjective({
    policy,
    userInput,
    sentence,
    uiLanguage,
  });
}

/**
 * Evaluate Typed Japanese Dictation (audio-first, no visible transcript).
 * Accepts canonical kanji+kana OR exact readingKana (unless strictKanji is true),
 * respects safe comma omission, and strictly preserves long vowels, small kana (っ/ゃ/ゅ/ょ), and voicing (は/ば/ぱ).
 */
export function evaluateJapaneseDictation(
  userInput: string,
  sentence: SentenceItem,
  options: {
    uiLanguage?: UiLanguage;
    strictKanji?: boolean;
    transcriptRevealed?: boolean;
  } = {}
): DictationEvaluationResult {
  const lang = options.uiLanguage || 'en';
  const base = evaluatePracticeByObjective({
    policy: 'dictation',
    userInput,
    sentence,
    uiLanguage: lang,
    strictKanji: options.strictKanji,
  });

  const normUser = normalizeJapaneseConservative(userInput);
  const normJp = normalizeJapaneseConservative(sentence.japanese);
  const normKana = normalizeJapaneseConservative(sentence.readingKana);
  const kanaOnlyAccepted = !options.strictKanji && normUser === normKana && normUser !== normJp;

  // Compare against kana if user typed purely hiragana/katakana, otherwise kanji sentence
  const hasKanjiInUser = /[\u4e00-\u9faf]/.test(normUser);
  const diffTarget = !hasKanjiInUser && normKana ? sentence.readingKana : sentence.japanese;
  const diffSegments = computeJapaneseDiffSegments(userInput, diffTarget);

  return {
    ...base,
    diffSegments,
    expectedJapanese: sentence.japanese,
    expectedKana: sentence.readingKana,
    transcriptRevealed: Boolean(options.transcriptRevealed),
    kanaOnlyAccepted,
  };
}

/**
 * Build deterministic Listening Comprehension or JP -> EN/KO Meaning Selection MCQ
 * with seeded per-attempt option permutation.
 */
export function buildSentenceMeaningMcq(
  sentence: SentenceItem,
  pool: SentenceItem[],
  attemptSeed: string,
  lang: UiLanguage
): ListeningOrTranslationMcq {
  const getMeaning = (s: SentenceItem) => getSentenceTranslation(s, lang);
  const correctMeaning = getMeaning(sentence);

  // Pick 3 deterministic plausible distractors from the same course/topic without duplicating text
  const sameLevel = pool.filter(
    (cand) =>
      cand.id !== sentence.id &&
      cand.level === sentence.level &&
      getMeaning(cand).trim() !== correctMeaning.trim()
  );
  const fallbackPool =
    sameLevel.length >= 3
      ? sameLevel
      : pool.filter(
          (cand) =>
            cand.id !== sentence.id && getMeaning(cand).trim() !== correctMeaning.trim()
        );

  // Deterministic offset from sentence id
  let hash = 0;
  for (let i = 0; i < sentence.id.length; i++) {
    hash = (hash * 31 + sentence.id.charCodeAt(i)) >>> 0;
  }

  const distractors: string[] = [];
  const seen = new Set<string>([correctMeaning.trim()]);
  if (fallbackPool.length > 0) {
    const step = Math.max(1, Math.floor(fallbackPool.length / 5));
    for (let k = 0; k < fallbackPool.length && distractors.length < 3; k++) {
      const cand = fallbackPool[(hash + k * step) % fallbackPool.length];
      const text = getMeaning(cand).trim();
      if (text && !seen.has(text)) {
        seen.add(text);
        distractors.push(text);
      }
    }
  }

  const logicalOptions = [correctMeaning, ...distractors];
  const permutedOptions = permuteOptions(logicalOptions, attemptSeed, `mcq-${sentence.id}`);

  return {
    id: `mcq-${sentence.id}`,
    sentence,
    promptText: sentence.japanese,
    logicalOptions,
    correctLogicalIndex: 0,
    permutedOptions,
  };
}

/**
 * Flexible & Exact Sentence Reconstruction grading (Bunshō 3.0 §44).
 *
 * - Always preserves lossless tile text (including commas) and canonical exact reconstruction.
 * - In `flexible` mode, also accepts curated safe word-order alternatives where a
 *   sentence has two independent topical/adverbial phrases (e.g., `毎日、` / `図書館で`
 *   before the main predicate) without ever accepting broken particle attachment!
 */
export function buildCuratedFlexibleScrambleAlternatives(sentence: SentenceItem): string[] {
  const { correctTiles } = generateScrambleTiles(sentence);
  const exact = correctTiles.map((t) => t.text).join('');
  const alts = new Set<string>([exact]);

  // Safe Japanese scrambling rule: if tile 0 ends with '、' (time/setting adverbial)
  // and tile 1 is a topic/subject phrase ending with 'は' or 'が' (and there are >= 3 tiles),
  // swapping tile 0 and tile 1 (e.g. 毎朝、私は... <-> 私は毎朝、...) preserves grammar & meaning.
  if (correctTiles.length >= 3) {
    const t0 = correctTiles[0].text;
    const t1 = correctTiles[1].text;
    const isLeadingAdverbial = t0.endsWith('、') && t0.length >= 2;
    const isTopicPhrase = /[はが]$/.test(t1) && !t1.endsWith('、');
    if (isLeadingAdverbial && isTopicPhrase) {
      const swapped = [
        t1,
        t0,
        ...correctTiles.slice(2).map((t) => t.text),
      ].join('');
      alts.add(swapped);
    }
  }

  // Also allow swapping two adjacent adverbial/modifier phrases separated by '、' when both end in 'で'/'に'/'から'
  if (correctTiles.length >= 4) {
    for (let i = 0; i < correctTiles.length - 2; i++) {
      const a = correctTiles[i].text;
      const b = correctTiles[i + 1].text;
      if (
        (a.endsWith('で') || a.endsWith('に')) &&
        (b.endsWith('で') || b.endsWith('に')) &&
        a[a.length - 1] !== b[b.length - 1]
      ) {
        const copy = correctTiles.map((t) => t.text);
        const tmp = copy[i];
        copy[i] = copy[i + 1];
        copy[i + 1] = tmp;
        alts.add(copy.join(''));
      }
    }
  }

  return Array.from(alts);
}

export function evaluateScrambleOrder(
  selectedTiles: ScrambleTile[],
  sentence: SentenceItem,
  mode: 'exact' | 'flexible' = 'flexible'
): ScrambleGradeResult {
  const { correctTiles } = generateScrambleTiles(sentence);
  const expectedSentence = correctTiles.map((t) => t.text).join('');
  const userSentence = selectedTiles.map((t) => t.text).join('');

  if (selectedTiles.length === 0) {
    return {
      outcome: 'skipped',
      mode,
      matchedForm: 'mismatch',
      userSentence,
      expectedSentence,
      feedbackEn: 'Select tiles to build the Japanese sentence.',
      feedbackKo: '조각을 순서대로 선택해 일본어 문장을 완성하세요.',
      feedbackDe: 'Wähle die Bausteine in der passenden Reihenfolge aus, um den japanischen Satz zu bilden.',
    };
  }

  if (userSentence === expectedSentence) {
    return {
      outcome: 'correct',
      mode,
      matchedForm: 'exact',
      userSentence,
      expectedSentence,
      feedbackEn: 'Exact canonical Japanese word order!',
      feedbackKo: '정확한 표준 일본어 어순입니다!',
      feedbackDe: 'Exakte kanonische japanische Wortstellung!',
    };
  }

  if (mode === 'flexible') {
    const validAlternatives = buildCuratedFlexibleScrambleAlternatives(sentence);
    if (validAlternatives.includes(userSentence)) {
      return {
        outcome: 'correct',
        mode,
        matchedForm: 'curated_alternative',
        userSentence,
        expectedSentence,
        feedbackEn: `Natural alternative Japanese word order accepted! Canonical phrasing: ${expectedSentence}`,
        feedbackKo: `자연스러운 허용 어순으로 정답 처리되었습니다! 표준 문장: ${expectedSentence}`,
        feedbackDe: `Natürliche alternative japanische Wortstellung akzeptiert! Kanonische Form: ${expectedSentence}`,
      };
    }
  }

  return {
    outcome: 'incorrect',
    mode,
    matchedForm: 'mismatch',
    userSentence,
    expectedSentence,
    feedbackEn: `Check particle attachment and clause order. Expected: ${expectedSentence}`,
    feedbackKo: `조사의 결합 위치와 절의 순서를 다시 확인하세요. 기준 문장: ${expectedSentence}`,
    feedbackDe: `Prüfe Partikelanschluss und Satzstellung. Erwartet: ${expectedSentence}`,
  };
}

/**
 * Compile all 420 Japanese Error Correction items from `GRAMMAR_TARGET_DETAILS_LIST`
 * commonMistake records (strictly outside canonical correct sentence corpus).
 */
export const GRAMMAR_ERROR_CORRECTION_BANK: GrammarErrorCorrectionItem[] =
  GRAMMAR_TARGET_DETAILS_LIST.map((d) => ({
    id: `errcorr-${d.id}`,
    targetId: d.id,
    unitId: d.unitId,
    level: d.level,
    incorrectJa: d.commonMistake.incorrectJa,
    correctedJa: d.commonMistake.correctedJa,
    explanationEn: d.commonMistake.explanationEn,
    explanationKo: d.commonMistake.explanationKo,
    canonicalForm: d.canonicalForm,
    provenance: 'grammar_detail_common_mistake',
  }));

/**
 * Build interactive Contrastive Grammar Selection drills across all 40 contrasts.
 */
export function buildContrastiveGrammarDrills(
  levelFilter: LevelId | 'ALL' = 'ALL',
  lang: UiLanguage = 'en'
): ContrastiveGrammarDrillItem[] {
  const list =
    levelFilter === 'ALL'
      ? EXTENDED_GRAMMAR_COMPARISONS
      : EXTENDED_GRAMMAR_COMPARISONS.filter((c) => c.level === levelFilter);

  return list.flatMap((comp) => {
    const loc = localizeGrammarContrast(comp, lang);
    const locKo = localizeGrammarContrast(comp, 'ko');
    const locDe = localizeGrammarContrast(comp, 'de');
    const items: ContrastiveGrammarDrillItem[] = [
      {
        id: `cd-${comp.id}-L`,
        contrastId: comp.id,
        level: comp.level,
        titleEn: comp.title,
        titleKo: locKo.title,
        titleDe: locDe.title,
        promptJa: comp.leftExample.jp,
        meaningEn: comp.leftExample.en,
        meaningKo: locKo.leftExampleTranslation,
        meaningDe: locDe.leftExampleTranslation,
        options: [comp.leftPattern, comp.rightPattern],
        correctIndex: 0,
        explanationEn: `${comp.leftPattern}: ${comp.leftRule}`,
        explanationKo: `${comp.leftPattern}: ${locKo.leftRule}`,
        explanationDe: `${comp.leftPattern}: ${locDe.leftRule}`,
        koreanContrast: loc.koreanContrast,
      },
      {
        id: `cd-${comp.id}-R`,
        contrastId: comp.id,
        level: comp.level,
        titleEn: comp.title,
        titleKo: locKo.title,
        titleDe: locDe.title,
        promptJa: comp.rightExample.jp,
        meaningEn: comp.rightExample.en,
        meaningKo: locKo.rightExampleTranslation,
        meaningDe: locDe.rightExampleTranslation,
        options: [comp.leftPattern, comp.rightPattern],
        correctIndex: 1,
        explanationEn: `${comp.rightPattern}: ${comp.rightRule}`,
        explanationKo: `${comp.rightPattern}: ${locKo.rightRule}`,
        explanationDe: `${comp.rightPattern}: ${locDe.rightRule}`,
        koreanContrast: loc.koreanContrast,
      },
    ];
    return items;
  });
}

/**
 * Build deterministic verb conjugation transformation items directly from `conjugation.ts`.
 */
export function buildDeterministicConjugationTransformations(
  level: LevelId | 'ALL' = 'ALL'
): SentenceTransformationItem[] {
  const formsByLevel: Record<LevelId, VerbFormKey[]> = {
    'A1.1': ['polite', 'politeNegative'],
    'A1.2': ['politePast', 'politeNegative'],
    'A2.1': ['teForm', 'negative'],
    'A2.2': ['past', 'potential'],
    'B1.1': ['passive', 'volitional'],
    'B1.2': ['causative', 'conditionalBa'],
    'B2.1': ['causativePassive', 'imperative'],
    'B2.2': ['passive', 'causative'],
    'C1.1': ['causativePassive', 'conditionalBa'],
    'C1.2': ['causativePassive', 'volitional'],
  };

  const targetLevels = level === 'ALL' ? ALL_LEVELS : [level];
  const results: SentenceTransformationItem[] = [];

  for (const lvl of targetLevels) {
    const forms = formsByLevel[lvl];
    const directVerbs = CONJUGATION_VERB_BANK.filter((v) => v.level === lvl);
    const verbs =
      directVerbs.length >= 3
        ? directVerbs.slice(0, 3)
        : [
            ...directVerbs,
            ...CONJUGATION_VERB_BANK.slice()
              .reverse()
              .filter((v) => !directVerbs.some((d) => d.id === v.id)),
          ].slice(0, 3);
    for (let i = 0; i < verbs.length; i++) {
      const verb = verbs[i];
      const formKey = forms[i % forms.length];
      const kanjiForms = conjugateVerb(verb.dictionary, verb.group);
      const kanaForms = conjugateVerb(verb.reading, verb.group);
      const expectedKanji = kanjiForms[formKey];
      const expectedKana = kanaForms[formKey];
      const metaEn = localizeVerbFormMeta(formKey, 'en');
      const metaKo = localizeVerbFormMeta(formKey, 'ko');
      const groupKo =
        verb.group === 'godan'
          ? '5단 동사'
          : verb.group === 'ichidan'
          ? '1단 동사'
          : '불규칙 동사';
      results.push({
        id: `dconj-${lvl}-${verb.id}-${formKey}`,
        level: lvl,
        unitId: `${lvl.toLowerCase().replace('.', '')}-u01`,
        targetId: 'G015',
        kind: 'conjugation',
        sourceJa: `${verb.dictionary}（${verb.reading}）`,
        sourceEn: `${verb.meaning} (${verb.group})`,
        sourceKo: `${verb.koreanEquivalent} (${groupKo})`,
        instructionEn: `Transform into ${metaEn.label} (${metaEn.jpLabel}).`,
        instructionKo: `${metaKo.label}(${metaKo.jpLabel}) 형태로 활용하세요.`,
        expectedAnswers: Array.from(new Set([expectedKanji, expectedKana])),
        requiredKeyComponents: [expectedKana.slice(0, 2)],
        explanationEn: `${verb.dictionary} → ${expectedKanji} (${expectedKana})`,
        explanationKo: `${verb.dictionary} → ${expectedKanji} (${expectedKana})`,
        provenance: 'bunsho_30_supplementary',
      });
    }
  }
  return results;
}

function deterministicHashScore(seed: string, id: string): number {
  const combined = `${seed}::${id}`;
  let h = 2166136261;
  for (let i = 0; i < combined.length; i++) {
    h ^= combined.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

/**
 * Reconstruct a previously saved Mixed Retrieval session in exact item order (for resume continuity).
 */
export function reconstructMixedSessionFromIds(itemIds: string[]): MixedSessionItem[] {
  const sentenceById = new Map(ALL_SENTENCES.map((s) => [s.id, s]));
  const clozeById = new Map(CONTEXTUAL_GRAMMAR_CLOZE_BANK.map((c) => [c.id, c]));
  const transById = new Map(ALL_SENTENCE_TRANSFORMATIONS.map((t) => [t.id, t]));
  const errById = new Map(GRAMMAR_ERROR_CORRECTION_BANK.map((e) => [e.id, e]));

  const restored: MixedSessionItem[] = [];
  for (const id of itemIds) {
    if (id.startsWith('mix-recall-')) {
      const s = sentenceById.get(id.slice('mix-recall-'.length));
      if (s) restored.push({ id, kind: 'typed_recall', level: s.level, unitId: s.unitId, sentence: s });
    } else if (id.startsWith('mix-dict-')) {
      const s = sentenceById.get(id.slice('mix-dict-'.length));
      if (s) restored.push({ id, kind: 'dictation', level: s.level, unitId: s.unitId, sentence: s });
    } else if (id.startsWith('mix-listen-')) {
      const s = sentenceById.get(id.slice('mix-listen-'.length));
      if (s) restored.push({ id, kind: 'listening_comprehension', level: s.level, unitId: s.unitId, sentence: s });
    } else if (id.startsWith('mix-pcloze-')) {
      const s = sentenceById.get(id.slice('mix-pcloze-'.length));
      if (s) restored.push({ id, kind: 'particle_cloze', level: s.level, unitId: s.unitId, sentence: s });
    } else if (id.startsWith('mix-gcloze-')) {
      const gc = clozeById.get(id.slice('mix-gcloze-'.length));
      if (gc) restored.push({ id, kind: 'grammar_cloze', level: gc.level, unitId: gc.unitId, targetId: gc.targetId, grammarCloze: gc });
    } else if (id.startsWith('mix-trans-')) {
      const tr = transById.get(id.slice('mix-trans-'.length));
      if (tr) restored.push({ id, kind: 'transformation', level: tr.level, unitId: tr.unitId, targetId: tr.targetId, transformation: tr });
    } else if (id.startsWith('mix-err-')) {
      const ec = errById.get(id.slice('mix-err-'.length));
      if (ec) restored.push({ id, kind: 'error_correction', level: ec.level, unitId: ec.unitId, targetId: ec.targetId, errorCorrection: ec });
    }
  }
  return restored;
}

/**
 * History-Aware Mixed Retrieval Session Builder (Bunshō 3.1 Part XIV).
 *
 * - Draws across all expanded banks (5,420 sentences, 440 contextual cloze, 439 transformations,
 *   420 grammar error corrections) and NEVER touches any of the 602 held-out assessment items.
 * - Honors exact requested `sessionSize` (6, 8, 10, or 12, clamped 4..12).
 * - Prioritizes weak/unresolved mistakes, due/low-ease SM-2 sentences & FSRS grammar targets,
 *   then unseen items, while penalizing recently completed `recentItemIds` and `practiceHistory` items
 *   and varying deterministically by `sessionSeed` so consecutive sessions never repeat the same static slice.
 */
export function buildMixedRetrievalSession(params: {
  level: LevelId;
  unitId?: string;
  weakSentenceIds?: string[];
  sessionSize?: number;
  sessionSeed?: string | number;
  recentItemIds?: string[];
  practiceHistory?: PracticeActivityRecord[];
  mistakes?: MistakeEntry[];
  records?: Record<string, SentenceReviewRecord>;
  grammarRecords?: Record<string, GrammarReviewRecord>;
  todayIso?: string;
}): MixedSessionItem[] {
  const size = Math.max(4, Math.min(12, params.sessionSize ?? 8));
  const seedStr = String(params.sessionSeed ?? 'default');
  const todayIso = params.todayIso || getLocalDateString();

  const recentSet = new Set<string>(params.recentItemIds || []);
  const historyList = params.practiceHistory || [];
  const recentHistory =
    historyList.length <= 30
      ? historyList
      : [...historyList]
          .sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''))
          .slice(0, 30);
  for (const hist of recentHistory) {
    if (hist.itemId) recentSet.add(hist.itemId);
  }

  const weakSentenceSet = new Set<string>(params.weakSentenceIds || []);
  const weakTargetSet = new Set<string>();
  for (const m of params.mistakes || []) {
    if (m.resolved || m.dismissed) continue;
    if (m.academy === 'sentence') weakSentenceSet.add(m.sourceId);
    if (m.academy === 'grammar' || m.academy === 'conjugation') weakTargetSet.add(m.sourceId);
  }

  const dueSentenceSet = new Set<string>();
  const studiedSentenceSet = new Set<string>();
  for (const [sid, rec] of Object.entries(params.records || {})) {
    studiedSentenceSet.add(sid);
    if (!rec.suspended && (rec.dueDate <= todayIso || rec.lapses > 0 || rec.lastGrade === 'again')) {
      dueSentenceSet.add(sid);
    }
  }

  const dueGrammarSet = new Set<string>();
  for (const [gid, rec] of Object.entries(params.grammarRecords || {})) {
    if (!rec.suspended && (rec.dueDate <= todayIso || rec.lapses > 0 || rec.lastGrade === 'again')) {
      dueGrammarSet.add(gid);
    }
  }

  const rankItems = <T extends { id: string; unitId?: string; targetId?: string }>(
    pool: T[],
    isWeak: (item: T) => boolean,
    isDue: (item: T) => boolean,
    isStudied: (item: T) => boolean,
    idPrefix: string | string[]
  ): T[] => {
    const prefixes = Array.isArray(idPrefix) ? idPrefix : [idPrefix];
    return [...pool].sort((a, b) => {
      const score = (x: T) => {
        let s = 0;
        if (recentSet.has(x.id) || prefixes.some((p) => recentSet.has(`${p}${x.id}`))) s += 500; // push recent down
        if (params.unitId && x.unitId === params.unitId) s -= 60;
        if (isWeak(x)) s -= 120;
        if (isDue(x)) s -= 90;
        if (!isStudied(x)) s -= 30; // prefer fresh unseen over already well-known
        return s;
      };
      const diff = score(a) - score(b);
      if (diff !== 0) return diff;
      return deterministicHashScore(seedStr, a.id) - deterministicHashScore(seedStr, b.id);
    });
  };

  const levelSentences = ALL_SENTENCES.filter((s) => s.level === params.level);
  const sentencePool = rankItems(
    levelSentences,
    (s) => weakSentenceSet.has(s.id),
    (s) => dueSentenceSet.has(s.id),
    (s) => studiedSentenceSet.has(s.id),
    ['mix-recall-', 'mix-dict-', 'mix-listen-', 'mix-pcloze-', 'mix-']
  );
  const particleEligibleSentences = sentencePool.filter((s) => {
    const c = generateParticleCloze(s);
    return Boolean(c.targetParticle && c.options.includes(c.targetParticle));
  });

  const grammarClozePool = rankItems(
    CONTEXTUAL_GRAMMAR_CLOZE_BANK.filter((g) => g.level === params.level),
    (g) => weakTargetSet.has(g.targetId) || weakTargetSet.has(g.id),
    (g) => dueGrammarSet.has(g.targetId),
    (g) => Boolean(params.grammarRecords?.[g.targetId]),
    'mix-gcloze-'
  );

  const levelTransforms = ALL_SENTENCE_TRANSFORMATIONS.filter((t) => t.level === params.level);
  const transformPool = rankItems(
    levelTransforms.length > 0 ? levelTransforms : ALL_SENTENCE_TRANSFORMATIONS,
    (t) => weakTargetSet.has(t.targetId) || weakTargetSet.has(t.id),
    (t) => dueGrammarSet.has(t.targetId),
    (t) => Boolean(params.grammarRecords?.[t.targetId]),
    'mix-trans-'
  );

  const errorPool = rankItems(
    GRAMMAR_ERROR_CORRECTION_BANK.filter((e) => e.level === params.level),
    (e) => weakTargetSet.has(e.targetId) || weakTargetSet.has(e.id),
    (e) => dueGrammarSet.has(e.targetId),
    (e) => Boolean(params.grammarRecords?.[e.targetId]),
    'mix-err-'
  );

  // Interleaved modality cycle supporting 6, 8, 10, 12 items cleanly without duplicate IDs
  const modalityCycle: MixedSessionItemKind[] = [
    'typed_recall',
    'grammar_cloze',
    'dictation',
    'transformation',
    'error_correction',
    'listening_comprehension',
    'particle_cloze',
    'grammar_cloze',
    'transformation',
    'typed_recall',
    'error_correction',
    'dictation',
  ];

  const items: MixedSessionItem[] = [];
  const usedSentenceIds = new Set<string>();
  const usedClozeIds = new Set<string>();
  const usedTransIds = new Set<string>();
  const usedErrIds = new Set<string>();

  const nextUnusedSentence = (preferParticle = false): SentenceItem | undefined => {
    const pool = preferParticle && particleEligibleSentences.length > 0 ? particleEligibleSentences : sentencePool;
    const found = pool.find((s) => !usedSentenceIds.has(s.id));
    if (found) {
      usedSentenceIds.add(found.id);
      return found;
    }
    return undefined;
  };

  for (let slot = 0; slot < modalityCycle.length && items.length < size; slot++) {
    const kind = modalityCycle[slot];
    if (kind === 'typed_recall' || kind === 'dictation' || kind === 'listening_comprehension' || kind === 'particle_cloze') {
      const s = nextUnusedSentence(kind === 'particle_cloze');
      if (!s) continue;
      const prefix =
        kind === 'typed_recall'
          ? 'mix-recall-'
          : kind === 'dictation'
          ? 'mix-dict-'
          : kind === 'listening_comprehension'
          ? 'mix-listen-'
          : 'mix-pcloze-';
      items.push({
        id: `${prefix}${s.id}`,
        kind,
        level: s.level,
        unitId: s.unitId,
        sentence: s,
      });
    } else if (kind === 'grammar_cloze') {
      const gc = grammarClozePool.find((g) => !usedClozeIds.has(g.id));
      if (!gc) continue;
      usedClozeIds.add(gc.id);
      items.push({
        id: `mix-gcloze-${gc.id}`,
        kind: 'grammar_cloze',
        level: gc.level,
        unitId: gc.unitId,
        targetId: gc.targetId,
        grammarCloze: gc,
      });
    } else if (kind === 'transformation') {
      const tr = transformPool.find((t) => !usedTransIds.has(t.id));
      if (!tr) continue;
      usedTransIds.add(tr.id);
      items.push({
        id: `mix-trans-${tr.id}`,
        kind: 'transformation',
        level: tr.level,
        unitId: tr.unitId,
        targetId: tr.targetId,
        transformation: tr,
      });
    } else if (kind === 'error_correction') {
      const ec = errorPool.find((e) => !usedErrIds.has(e.id));
      if (!ec) continue;
      usedErrIds.add(ec.id);
      items.push({
        id: `mix-err-${ec.id}`,
        kind: 'error_correction',
        level: ec.level,
        unitId: ec.unitId,
        targetId: ec.targetId,
        errorCorrection: ec,
      });
    }
  }

  return items.slice(0, size);
}

export interface ActivityEligibilityMatrix {
  canonicalTotals: {
    sentences: number;
    grammarTargets: number;
    readings: number;
    units: number;
    courses: number;
  };
  sentenceFormatEligibility: Record<string, { eligible: number; total: number; pct: number }>;
  sentenceProductionEligibility: {
    totalSentences: number;
    safeCommaOmissionEligible: number;
    commaOmissionBlockedCount: number;
    curatedNonOrthographicAlternativeCount: number;
  };
  grammarActivityCoverage: {
    guidedPracticeTargets: number;
    errorCorrectionTargets: number;
    contrastiveDrillsCount: number;
    contextualGrammarClozeItems: number;
    grammarClozeDistinctTargets: number;
    coursesCoveredByGrammarCloze: number;
    pragmaticTransformations: number;
    authoredContextualTransformations: number;
    verifiedMorphologicalTransformations: number;
    totalTransformations: number;
    sentenceVariations: number;
    interactiveDialogueScenarios: number;
    coursesCoveredByInteractiveDialogues: number;
  };
  readingActivityCoverage: {
    intensiveAndExtensivePassages: number;
    comprehensionQuizPassages: number;
    productionTaskPassages: number;
    persistedPassageSpecificProductionPassages: number;
    advancedB2C1Passages: number;
    advancedB2C1WithAtLeast2Questions: number;
  };
  unitWorkspaceCoverage: {
    totalUnits: number;
    unitsWithCanonicalSentences: number;
    unitsWithGrammarTargets: number;
    unitsWithDirectReadings: number;
    unitsWithDirectOrSharedReadings: number;
  };
}

/**
 * Programmatic Eligibility & Coverage Matrix across the entire Bunshō 3.1 application.
 */
export function computeActivityEligibilityMatrix(): ActivityEligibilityMatrix {
  const totalS = ALL_SENTENCES.length;
  let particleClozeEligible = 0;
  let scrambleEligible = 0;
  let flexibleScrambleAltCount = 0;
  let typedRecallEligible = 0;
  let dictationEligible = 0;
  let bidirectionalEligible = 0;
  let safeCommaOmissionEligible = 0;
  let commaOmissionBlockedCount = 0;
  let curatedNonOrthographicAlternativeCount = 0;

  for (const s of ALL_SENTENCES) {
    const elig = classifySentenceProductionEligibility(s);
    if (elig.particleClozeEligible) particleClozeEligible++;
    if (elig.scrambleExactEligible) scrambleEligible++;
    if (elig.scrambleFlexibleEligible) flexibleScrambleAltCount++;
    if (elig.exactRecallEligible) typedRecallEligible++;
    if (elig.dictationEligible) dictationEligible++;
    if (elig.flexibleTranslationEligible) bidirectionalEligible++;
    if (elig.safeCommaOmissionAllowed) {
      safeCommaOmissionEligible++;
    } else {
      commaOmissionBlockedCount++;
    }
    if (elig.hasCuratedAlternatives) {
      curatedNonOrthographicAlternativeCount++;
    }
  }

  const pct = (n: number, d: number) => (d > 0 ? Number(((n / d) * 100).toFixed(1)) : 0);

  const unitsWithDirectReadings = CURRICULUM_UNITS.filter((u) =>
    READING_ACADEMY_PASSAGES.some((r) => r.unitId === u.id)
  ).length;
  const unitsWithCourseReadings = CURRICULUM_UNITS.filter((u) =>
    READING_ACADEMY_PASSAGES.some((r) => r.level === u.level)
  ).length;
  const advancedReadings = READING_ACADEMY_PASSAGES.filter((r) =>
    ['B2.1', 'B2.2', 'C1.1', 'C1.2'].includes(r.level)
  );
  const persistedReadingProdCount = READING_ACADEMY_PASSAGES.filter((r) =>
    Boolean(READING_PRODUCTION_BANK[r.id])
  ).length;

  return {
    canonicalTotals: {
      sentences: totalS,
      grammarTargets: GRAMMAR_TARGET_DETAILS_LIST.length,
      readings: READING_ACADEMY_PASSAGES.length,
      units: CURRICULUM_UNITS.length,
      courses: ALL_LEVELS.length,
    },
    sentenceFormatEligibility: {
      flashcard: { eligible: totalS, total: totalS, pct: 100 },
      listening_first: { eligible: totalS, total: totalS, pct: 100 },
      particle_cloze: { eligible: particleClozeEligible, total: totalS, pct: pct(particleClozeEligible, totalS) },
      sentence_scramble: { eligible: scrambleEligible, total: totalS, pct: pct(scrambleEligible, totalS) },
      scramble_with_curated_flexible_alt: {
        eligible: flexibleScrambleAltCount,
        total: totalS,
        pct: pct(flexibleScrambleAltCount, totalS),
      },
      typed_recall: { eligible: typedRecallEligible, total: totalS, pct: pct(typedRecallEligible, totalS) },
      dictation: { eligible: dictationEligible, total: totalS, pct: pct(dictationEligible, totalS) },
      bidirectional_translation: {
        eligible: bidirectionalEligible,
        total: totalS,
        pct: pct(bidirectionalEligible, totalS),
      },
      listening_comprehension: {
        eligible: bidirectionalEligible,
        total: totalS,
        pct: pct(bidirectionalEligible, totalS),
      },
    },
    sentenceProductionEligibility: {
      totalSentences: totalS,
      safeCommaOmissionEligible,
      commaOmissionBlockedCount,
      curatedNonOrthographicAlternativeCount,
    },
    grammarActivityCoverage: {
      guidedPracticeTargets: GRAMMAR_TARGET_DETAILS_LIST.filter((d) => d.guidedPractice.length > 0).length,
      errorCorrectionTargets: GRAMMAR_ERROR_CORRECTION_BANK.length,
      contrastiveDrillsCount: buildContrastiveGrammarDrills('ALL', 'en').length,
      contextualGrammarClozeItems: CONTEXTUAL_GRAMMAR_CLOZE_BANK.length,
      grammarClozeDistinctTargets: new Set(CONTEXTUAL_GRAMMAR_CLOZE_BANK.map((i) => i.targetId)).size,
      coursesCoveredByGrammarCloze: new Set(CONTEXTUAL_GRAMMAR_CLOZE_BANK.map((i) => i.level)).size,
      pragmaticTransformations: PRAGMATIC_TRANSFORMATION_BANK.length,
      authoredContextualTransformations: PRAGMATIC_TRANSFORMATION_BANK.length,
      verifiedMorphologicalTransformations: MORPHOLOGICAL_TRANSFORMATION_BANK.length,
      totalTransformations: ALL_SENTENCE_TRANSFORMATIONS.length,
      sentenceVariations: SENTENCE_VARIATION_BANK.length,
      interactiveDialogueScenarios: INTERACTIVE_DIALOGUE_SCENARIOS.length,
      coursesCoveredByInteractiveDialogues: new Set(INTERACTIVE_DIALOGUE_SCENARIOS.map((d) => d.level)).size,
    },
    readingActivityCoverage: {
      intensiveAndExtensivePassages: READING_ACADEMY_PASSAGES.length,
      comprehensionQuizPassages: READING_ACADEMY_PASSAGES.filter((r) => r.questions.length > 0).length,
      productionTaskPassages: persistedReadingProdCount,
      persistedPassageSpecificProductionPassages: persistedReadingProdCount,
      advancedB2C1Passages: advancedReadings.length,
      advancedB2C1WithAtLeast2Questions: advancedReadings.filter((r) => r.questions.length >= 2).length,
    },
    unitWorkspaceCoverage: {
      totalUnits: CURRICULUM_UNITS.length,
      unitsWithCanonicalSentences: CURRICULUM_UNITS.filter((u) =>
        ALL_SENTENCES.some((s) => s.unitId === u.id)
      ).length,
      unitsWithGrammarTargets: CURRICULUM_UNITS.filter((u) =>
        GRAMMAR_TARGET_DETAILS_LIST.some((d) => d.unitId === u.id)
      ).length,
      unitsWithDirectReadings,
      unitsWithDirectOrSharedReadings: unitsWithCourseReadings,
    },
  };
}
