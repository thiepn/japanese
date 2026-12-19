import { EvaluationOutcome, MistakeCategory, UiLanguage } from '../types/curriculum';

export interface KnownErrorPattern {
  pattern: string;
  reason: string;
  reasonKo?: string;
  reasonDe?: string;
  category?: MistakeCategory;
  /** If true, checks substring inclusion rather than full normalized equality */
  matchMode?: 'exact' | 'includes';
}

export interface EvaluationRequest {
  userInput: string;
  expectedAnswers: string[];
  /** Optional known register/constraint mismatch patterns (grammatical Japanese that fails prompt constraint) */
  constraintMismatchPatterns?: Array<{
    pattern: string;
    reason: string;
    reasonKo?: string;
    reasonDe?: string;
    category?: MistakeCategory;
  }>;
  /** Optional known incorrect error patterns (wrong particle, wrong conjugation, reversed polarity, wrong perspective) */
  knownErrorPatterns?: KnownErrorPattern[];
  /** Optional partial-credit required substrings */
  requiredKeyComponents?: string[];
  /** Whether empty input should return 'skipped' */
  allowSkip?: boolean;
  /** Skill description for honest feedback */
  intendedSkill?: string;
  /** Optional UI language for localized feedback ('en' default) */
  uiLanguage?: UiLanguage;
  /** Optional orthography strictness flag (when true, ignores comma/full-width-digit relaxation) */
  strictOrthography?: boolean;
}

export interface EvaluationResult {
  outcome: EvaluationOutcome;
  normalizedInput: string;
  matchedAnswer?: string;
  feedback: string;
  isGrammaticalConstraintViolation?: boolean;
  suggestedCategory?: MistakeCategory;
  needsSelfAssessment?: boolean;
}

/**
 * Conservative Unicode NFC normalization for Japanese responses.
 * Preserves all semantic distinctions: never strips particles, never flattens small kana
 * (っ/ゃ/ゅ/ょ), never drops long vowels (ー) or dakuten/handakuten, and never conflates
 * negation, tense, or politeness markers.
 * Normalizes whitespace/full-width spaces, full-width ASCII digits/letters, and optional
 * trailing Japanese/ASCII terminal punctuation.
 */
export function normalizeJapaneseConservative(raw: string): string {
  return raw
    .normalize('NFC')
    .replace(/[０-９Ａ-Ｚａ-ｚ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[\u3000\s]+/g, '')
    .replace(/[。．\.？\?！!、,]+$/g, '')
    .trim();
}

/**
 * Punctuation-tolerant comparison key that removes ONLY non-semantic internal pause commas (、/,)
 * and quotation brackets while keeping every kana, kanji, particle, small kana, long vowel,
 * and inflection intact.
 */
function normalizeInternalPausePunctuation(norm: string): string {
  return norm.replace(/[、,「」『』（）()]/g, '');
}

/**
 * Evaluates a learner's Japanese response under the six-outcome evidence contract:
 * - correct: matches expected canonical answer or authored valid variant (orthography/word-order/register)
 * - incorrect: violates an explicit task constraint, matches a known error pattern, or fails short/non-JP check
 * - partial: contains core target structure with incomplete/mismatched surrounding components
 * - unrecognized: novel Japanese input that cannot be reliably judged by finite rules (offered model + self-assessment)
 * - self_assessed: produced explicitly via recordSelfAssessedOutcome() after learner compares against rubric/model
 * - skipped: empty / unattempted submission
 */
export function evaluateJapaneseResponse(req: EvaluationRequest): EvaluationResult {
  const lang: UiLanguage = req.uiLanguage || 'en';
  const raw = req.userInput.trim();
  if (!raw) {
    return {
      outcome: 'skipped',
      normalizedInput: '',
      feedback:
        lang === 'ko'
          ? '답안이 입력되지 않아 건너뜀으로 기록되었습니다. 오답이나 복습 실패로 처리되지 않습니다.'
          : lang === 'de'
          ? 'Keine Antwort eingegeben — als übersprungen gewertet (nicht als Fehler oder Wiederholungsrückfall).'
          : 'No response submitted — recorded as skipped (not graded as a review failure).',
    };
  }

  const normUser = normalizeJapaneseConservative(raw);
  const pauseNormUser = req.strictOrthography
    ? normUser
    : normalizeInternalPausePunctuation(normUser);

  const normalizedExpected = req.expectedAnswers.map((a) => {
    const norm = normalizeJapaneseConservative(a);
    return {
      raw: a,
      norm,
      pauseNorm: req.strictOrthography ? norm : normalizeInternalPausePunctuation(norm),
    };
  });

  // 1. Exact or authored valid alternative match (preserving all particles/kana/inflections)
  for (const cand of normalizedExpected) {
    if (normUser === cand.norm || pauseNormUser === cand.pauseNorm) {
      return {
        outcome: 'correct',
        normalizedInput: normUser,
        matchedAnswer: cand.raw,
        feedback:
          lang === 'ko'
            ? `정답으로 확인되었습니다 (${cand.raw}).`
            : lang === 'de'
            ? `Als richtig bestätigt (${cand.raw}).`
            : `Verified match (${cand.raw}).`,
      };
    }
  }

  // 2. Explicit task-constraint violation (grammatical Japanese that fails requested register/form)
  if (req.constraintMismatchPatterns) {
    for (const mismatch of req.constraintMismatchPatterns) {
      const mNorm = normalizeJapaneseConservative(mismatch.pattern);
      const mPause = req.strictOrthography ? mNorm : normalizeInternalPausePunctuation(mNorm);
      if (normUser === mNorm || pauseNormUser === mPause) {
        return {
          outcome: 'incorrect',
          normalizedInput: normUser,
          isGrammaticalConstraintViolation: true,
          suggestedCategory: mismatch.category || 'register',
          feedback:
            lang === 'ko'
              ? mismatch.reasonKo
                ? `문법적으로는 가능할 수 있으나 과제 조건에 맞지 않습니다: ${mismatch.reasonKo}`
                : '문법적으로는 가능할 수 있으나 과제에서 요구한 형식·말투 조건에 맞지 않습니다.'
              : lang === 'de'
              ? mismatch.reasonDe
                ? `Grammatikalisch mögliches Japanisch, erfüllt aber die Aufgabenvorgabe nicht: ${mismatch.reasonDe}`
                : 'Grammatikalisch mögliches Japanisch, erfüllt aber die geforderte Aufgaben- oder Registervorgabe nicht.'
              : `Grammatically possible Japanese, but it does not satisfy the task constraint: ${mismatch.reason}`,
        };
      }
    }
  }

  // 3. Explicit known-error pattern match (wrong particle, conjugation, attachment, polarity, perspective)
  if (req.knownErrorPatterns) {
    for (const err of req.knownErrorPatterns) {
      const eNorm = normalizeJapaneseConservative(err.pattern);
      const ePause = req.strictOrthography ? eNorm : normalizeInternalPausePunctuation(eNorm);
      const matched =
        err.matchMode === 'includes'
          ? pauseNormUser.includes(ePause)
          : normUser === eNorm || pauseNormUser === ePause;
      if (matched) {
        return {
          outcome: 'incorrect',
          normalizedInput: normUser,
          suggestedCategory: err.category || 'grammar',
          feedback:
            lang === 'ko'
              ? err.reasonKo
                ? `오답: ${err.reasonKo}`
                : '오답입니다. 조사·활용·문형을 다시 확인해 보세요.'
              : lang === 'de'
              ? err.reasonDe
                ? `Nicht korrekt: ${err.reasonDe}`
                : 'Nicht korrekt. Prüfe Partikeln, Konjugation und Satzstruktur noch einmal.'
              : `Incorrect: ${err.reason}`,
        };
      }
    }
  }

  // 4. Partial match when required key components are partially satisfied
  if (req.requiredKeyComponents && req.requiredKeyComponents.length > 0) {
    const hits = req.requiredKeyComponents.filter((comp) => {
      const cNorm = normalizeJapaneseConservative(comp);
      return pauseNormUser.includes(req.strictOrthography ? cNorm : normalizeInternalPausePunctuation(cNorm));
    });
    if (hits.length > 0 && hits.length < req.requiredKeyComponents.length) {
      const missing = req.requiredKeyComponents.filter((c) => !hits.includes(c));
      return {
        outcome: 'partial',
        normalizedInput: normUser,
        suggestedCategory: 'grammar',
        feedback:
          lang === 'ko'
            ? `부분 일치: ${hits.join('・')} 요소는 포함되었으나 필수 요소(${missing.join('・')})가 누락되었습니다. 모범 답안과 비교해 보세요.`
            : lang === 'de'
            ? `Teilweise richtig: ${hits.join('・')} ist enthalten, aber Pflichtbestandteile fehlen (${missing.join('・')}). Vergleiche mit der Musterlösung.`
            : `Partial match: included ${hits.join('・')}, but missing required elements (${missing.join('・')}). Compare with the model answer.`,
      };
    }
  }

  // 5. Unrecognized Japanese: do not falsely mark grammatical alternate Japanese as wrong if input contains Japanese script
  const hasJapaneseScript = /[\u3040-\u30FF\u4E00-\u9FFF]/.test(normUser);
  if (hasJapaneseScript && normUser.length >= 4) {
    return {
      outcome: 'unrecognized',
      normalizedInput: normUser,
      needsSelfAssessment: true,
      suggestedCategory: 'unknown',
      feedback:
        lang === 'ko'
          ? '입력하신 일본어 답안이 유한 정답 키와 일치하지 않습니다. 아래 모범 답안과 비교한 뒤 정직하게 자가 점검을 기록하세요.'
          : lang === 'de'
          ? 'Deine japanische Antwort weicht vom hinterlegten Lösungsschlüssel ab. Vergleiche sie mit der Musterlösung unten und bewerte dich ehrlich selbst.'
          : 'Your Japanese response differs from the finite answer key. Compare it with the model answer below and record an honest self-assessment rather than trusting a rigid string check.',
    };
  }

  return {
    outcome: 'incorrect',
    normalizedInput: normUser,
    suggestedCategory: 'grammar',
    feedback:
      lang === 'ko'
        ? `모범 답안 예: ${req.expectedAnswers[0] || ''}. 문형을 다시 확인해 보세요.`
        : lang === 'de'
        ? `Erwartetes Beispiel: ${req.expectedAnswers[0] || ''}. Prüfe die Struktur und versuche es noch einmal.`
        : `Expected: ${req.expectedAnswers[0] || ''}. Review the pattern and try again.`,
  };
}

/**
 * Produces an explicit 'self_assessed' evaluation record for rubric-guided open production
 * or learner-resolved unrecognized responses. Never promotes self-assessment into objective 'correct'.
 */
export function recordSelfAssessedOutcome(
  userInput: string,
  checkedCriteria: number,
  totalCriteria: number,
  uiLanguage: UiLanguage = 'en'
): EvaluationResult {
  const normUser = normalizeJapaneseConservative(userInput.trim());
  if (!normUser) {
    return {
      outcome: 'skipped',
      normalizedInput: '',
      feedback:
        uiLanguage === 'ko'
          ? '자유 작문 초안이 비어 있어 건너뜀으로 기록되었습니다.'
          : uiLanguage === 'de'
          ? 'Der Entwurf für die freie Antwort ist leer — als übersprungen gewertet.'
          : 'Open response draft is empty — recorded as skipped.',
    };
  }
  return {
    outcome: 'self_assessed',
    normalizedInput: normUser,
    feedback:
      uiLanguage === 'ko'
        ? `루브릭 자가 점검 기록됨 (${checkedCriteria}/${totalCriteria}). 객관식 채점과 엄격히 분리됩니다.`
        : uiLanguage === 'de'
        ? `Kriterien-Selbstbewertung gespeichert (${checkedCriteria}/${totalCriteria}). Strikt getrennt von der objektiven Auswertung.`
        : `Self-assessed via rubric (${checkedCriteria}/${totalCriteria}). Kept strictly separate from objective grading.`,
  };
}

/**
 * Safe Enter-key handler guard for Japanese IME composition (Spec §72).
 * Returns true ONLY when the user is NOT actively composing kana/kanji via IME.
 */
export function isSafeToSubmitOnEnter(event: {
  key: string;
  isComposing?: boolean;
  keyCode?: number;
  nativeEvent?: { isComposing?: boolean; keyCode?: number };
}): boolean {
  if (event.key !== 'Enter') return false;
  if (event.isComposing || event.nativeEvent?.isComposing) return false;
  // Standard IME composition keyCode is 229 in Chrome/Safari/Firefox
  if (event.keyCode === 229 || event.nativeEvent?.keyCode === 229) return false;
  return true;
}
