import type { EvaluationResult, ExerciseItem } from '../types/study';
import type { PersonalCorrectionRecord } from '../types/learner';
import { deinflect } from './deinflect';
import {
  diagnoseKanaMismatch,
  isHiraganaOnly,
  isKatakanaOnly,
  normalizeMeaning,
  normalizeUnicode,
  stripJapanesePunctuation,
} from './normalize';

export interface ScopedAliasResolution {
  /** Personal aliases strictly eligible for this exact exercise prompt */
  eligibleAliases: string[];
  /** Preserved legacy records lacking explicit ability/evaluationMode scope (NEVER arbitrarily inferred) */
  unresolvedLegacyRecords: PersonalCorrectionRecord[];
  /** Records excluded because of lexeme, sense, language, Korean-restriction, ability, or mode mismatch */
  excludedRecords: { record: PersonalCorrectionRecord; reason: string }[];
}

/**
 * Enforces strict 5-dimensional scope on learner-owned personal accepted-answer aliases (§9):
 *  1. Canonical lexeme (`record.lexemeId === exercise.entityId`)
 *  2. Canonical sense (`record.senseIndex === (exercise.senseIndex ?? 0)` + compatible `senseKind`)
 *  3. Answer language (must be allowed for prompt & MUST NEVER bypass Korean reference-only restrictions!)
 *  4. Target ability (`record.ability === exercise.testedAbility`)
 *  5. Evaluation mode (`record.evaluationMode === exercise.evaluationMode`, restricted to `bilingual-meaning`)
 *
 * Legacy records missing explicit `ability` or `evaluationMode` are preserved in `unresolvedLegacyRecords`
 * and NEVER inferred arbitrarily.
 */
export function resolveScopedPersonalAliases(
  records: readonly PersonalCorrectionRecord[],
  exercise: Pick<
    ExerciseItem,
    'entityId' | 'senseIndex' | 'testedAbility' | 'evaluationMode' | 'koGradableWarning' | 'allowedMeaningAnswerLanguages'
  >,
  options?: {
    allowedAnswerLanguages?: ('en' | 'ko')[];
    koreanGradingAllowed?: boolean;
    currentSenseKind?: 'curated' | 'reference-aggregate';
  }
): ScopedAliasResolution {
  const eligibleAliases: string[] = [];
  const unresolvedLegacyRecords: PersonalCorrectionRecord[] = [];
  const excludedRecords: { record: PersonalCorrectionRecord; reason: string }[] = [];

  const targetSense = exercise.senseIndex ?? 0;
  const koreanAllowed =
    options?.koreanGradingAllowed !== undefined
      ? options.koreanGradingAllowed
      : !exercise.koGradableWarning;
  const allowedLangs = exercise.allowedMeaningAnswerLanguages ?? options?.allowedAnswerLanguages ?? (koreanAllowed ? ['en', 'ko'] : ['en']);

  for (const rec of records) {
    if (rec.kind !== 'accepted-answer') continue;
    if (rec.lexemeId !== exercise.entityId) continue;

    // Preserve legacy records without arbitrary scope inference
    if (!rec.ability || !rec.evaluationMode || rec.scopeStatus === 'legacy-unscoped') {
      unresolvedLegacyRecords.push(rec);
      continue;
    }

    // Never allow meaning aliases into non-meaning evaluation modes
    if (exercise.evaluationMode !== 'bilingual-meaning' || rec.evaluationMode !== exercise.evaluationMode) {
      excludedRecords.push({
        record: rec,
        reason: `Evaluation mode mismatch (record: ${rec.evaluationMode}, exercise: ${exercise.evaluationMode}).`,
      });
      continue;
    }

    if (rec.ability !== exercise.testedAbility) {
      excludedRecords.push({
        record: rec,
        reason: `Ability mismatch (record: ${rec.ability}, exercise: ${exercise.testedAbility}).`,
      });
      continue;
    }

    if (rec.senseIndex !== targetSense) {
      excludedRecords.push({
        record: rec,
        reason: `Sense index mismatch (record: s${rec.senseIndex}, exercise: s${targetSense}).`,
      });
      continue;
    }

    if (rec.senseKind && options?.currentSenseKind && rec.senseKind !== options.currentSenseKind) {
      excludedRecords.push({
        record: rec,
        reason: `Sense kind mismatch (record: ${rec.senseKind}, current: ${options.currentSenseKind}).`,
      });
      continue;
    }

    if (!allowedLangs.includes(rec.language)) {
      excludedRecords.push({
        record: rec,
        reason: `Answer language "${rec.language}" is not active for this prompt.`,
      });
      continue;
    }

    // Personal aliases MUST NEVER bypass Korean reference-only / non-gradable restrictions
    if (rec.language === 'ko' && !koreanAllowed) {
      excludedRecords.push({
        record: rec,
        reason: 'Korean alias blocked because this sense is reference-only / non-gradable in Korean.',
      });
      continue;
    }

    for (const alias of rec.acceptedAliases || []) {
      const trimmed = alias.trim();
      if (trimmed && !eligibleAliases.includes(trimmed)) {
        eligibleAliases.push(trimmed);
      }
    }
  }

  return { eligibleAliases, unresolvedLegacyRecords, excludedRecords };
}

/**
 * Rigorous Japanese-aware & Bilingual Answer Evaluator (§67–70).
 * Distinguishes:
 * - Exact reading / script requirements
 * - Dictionary form vs valid inflected form of the right lexeme (e.g. 行きます vs 行く)
 * - Meaningful Japanese phonetic contrasts (dakuten, small kana, vowel/consonant length)
 * - Bilingual EN/KO meaning equivalents + honest uncertain self-assessment fallback
 */
export function evaluateAnswer(
  exercise: ExerciseItem,
  rawSubmitted: string,
  hintDisclosedAnswer = false,
  personalAcceptedAliases: string[] = []
): EvaluationResult {
  const submitted = normalizeUnicode(rawSubmitted);
  if (!submitted) {
    return {
      status: 'incorrect',
      feedbackEn: 'No answer entered.',
      feedbackKo: '답을 입력하지 않았습니다.',
      feedbackDe: 'Keine Antwort eingegeben.',
      suggestedRating: 'Again',
      requiresSelfAssess: false,
    };
  }

  // 1. Multiple choice evaluation
  if (exercise.evaluationMode === 'multiple-choice') {
    const isCorrect = submitted === exercise.correctOptionId;
    const chosenOpt = exercise.options?.find((o) => o.id === submitted);
    if (isCorrect) {
      return {
        status: 'correct',
        matchedAnswer: chosenOpt?.label,
        feedbackEn: hintDisclosedAnswer ? 'Correct (with answer-disclosing hint).' : 'Correct!',
        feedbackKo: hintDisclosedAnswer ? '정답입니다 (정답 공개 힌트 사용).' : '정답입니다!',
        feedbackDe: hintDisclosedAnswer ? 'Richtig (mit Lösungs-Hinweis).' : 'Richtig!',
        suggestedRating: hintDisclosedAnswer ? 'Again' : 'Good',
        requiresSelfAssess: false,
      };
    }
    return {
      status: 'incorrect',
      confusedWithEntityId: chosenOpt?.entityId !== exercise.entityId ? chosenOpt?.entityId : undefined,
      feedbackEn: `Not quite. Expected: ${exercise.expectedAnswers[0]}`,
      feedbackKo: `아쉽습니다. 정답: ${exercise.expectedAnswers[0]}`,
      feedbackDe: `Nicht ganz. Erwartet: ${exercise.expectedAnswers[0]}`,
      suggestedRating: 'Again',
      requiresSelfAssess: false,
    };
  }

  // 2. Japanese Reading evaluation (strict kana, dakuten, small kana, vowel length, script)
  if (exercise.evaluationMode === 'japanese-reading') {
    const cleanSub = stripJapanesePunctuation(submitted);
    const accepted = (exercise.acceptedReadingAnswers || exercise.expectedAnswers).map(stripJapanesePunctuation);

    const kana = (s:string) => s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
    if (accepted.includes(cleanSub) || (exercise.scriptRequired !== 'kanji' && accepted.some(a=>kana(a)===kana(cleanSub)))) {
      // Check script constraint if explicitly required
      if (exercise.scriptRequired === 'hiragana' && !isHiraganaOnly(cleanSub)) {
        return {
          status: 'incorrect',
          feedbackEn: 'Please write the reading in Hiragana.',
          feedbackKo: '읽기를 히라가나로 입력해 주세요.',
        feedbackDe: 'Schreibe die Lesung in Hiragana.',
          suggestedRating: 'Again',
          requiresSelfAssess: false,
        };
      }
      if (exercise.scriptRequired === 'katakana' && !isKatakanaOnly(cleanSub)) {
        return {
          status: 'incorrect',
          feedbackEn: 'Please write the reading in Katakana.',
          feedbackKo: '읽기를 가타카나로 입력해 주세요.',
        feedbackDe: 'Schreibe die Lesung in Katakana.',
          suggestedRating: 'Again',
          requiresSelfAssess: false,
        };
      }
      return {
        status: 'correct',
        matchedAnswer: cleanSub,
        feedbackEn: hintDisclosedAnswer ? 'Reading matched (hint disclosed answer).' : 'Accurate Japanese reading!',
        feedbackKo: hintDisclosedAnswer ? '독음이 일치합니다 (정답 공개 힌트 사용).' : '정확한 일본어 독음입니다!',
        feedbackDe: hintDisclosedAnswer ? 'Lesung stimmt (Lösungshinweis genutzt).' : 'Lesung stimmt!',
        suggestedRating: hintDisclosedAnswer ? 'Again' : 'Good',
        requiresSelfAssess: false,
      };
    }

    const diag = diagnoseKanaMismatch(cleanSub, accepted[0] || '');
    if (diag === 'script-mismatch') {
      return {
        status: 'incorrect',
        feedbackEn: `Check kana script (Hiragana vs Katakana). Expected: ${accepted[0]}`,
        feedbackKo: `가나 문자 종류(히라가나/가타카나)를 확인하세요. 정답: ${accepted[0]}`,
        feedbackDe: `Prüfe Hiragana und Katakana. Erwartet: ${accepted[0]}`,
        suggestedRating: 'Again',
        requiresSelfAssess: false,
      };
    }
    if (diag === 'dakuten-handakuten') {
      return {
        status: 'incorrect',
        feedbackEn: `Watch dakuten/handakuten voicing marks (゛/゜). Expected: ${accepted[0]}`,
        feedbackKo: `탁음·반탁음(゛/゜) 표기를 확인하세요. 정답: ${accepted[0]}`,
        feedbackDe: `Prüfe die Stimmhaftigkeit (゛/゜). Erwartet: ${accepted[0]}`,
        suggestedRating: 'Again',
        requiresSelfAssess: false,
      };
    }
    if (diag === 'small-kana') {
      return {
        status: 'incorrect',
        feedbackEn: `Watch small kana (ゃ/ゅ/ょ/っ). Expected: ${accepted[0]}`,
        feedbackKo: `작은 가나(요음·촉음) 표기를 확인하세요. 정답: ${accepted[0]}`,
        feedbackDe: `Prüfe kleine Kana (ゃ/ゅ/ょ/っ). Erwartet: ${accepted[0]}`,
        suggestedRating: 'Again',
        requiresSelfAssess: false,
      };
    }
    if (diag === 'vowel-or-consonant-length') {
      return {
        status: 'incorrect',
        feedbackEn: `Check long vowel or double-consonant length. Expected: ${accepted[0]}`,
        feedbackKo: `장모음 또는 촉음 길이를 확인하세요. 정답: ${accepted[0]}`,
        feedbackDe: `Prüfe lange Vokale und Doppelkonsonanten. Erwartet: ${accepted[0]}`,
        suggestedRating: 'Again',
        requiresSelfAssess: false,
      };
    }

    return {
      status: 'incorrect',
      feedbackEn: `Expected reading: ${accepted.join(' / ')}`,
      feedbackKo: `정답 독음: ${accepted.join(' / ')}`,
        feedbackDe: `Erwartete Lesung: ${accepted.join(' / ')}`,
      suggestedRating: 'Again',
      requiresSelfAssess: false,
    };
  }

  // 3. Japanese Word / Dictionary-form Production evaluation
  if (
    exercise.evaluationMode === 'japanese-word' ||
    exercise.evaluationMode === 'japanese-dictionary-form' ||
    exercise.evaluationMode === 'kanji-character'
  ) {
    const cleanSub = stripJapanesePunctuation(submitted);
    const allAccepted = (exercise.scriptRequired === 'kanji'
      ? (exercise.acceptedKanjiAnswers?.length ? exercise.acceptedKanjiAnswers : exercise.expectedAnswers.filter(a => /[\u3400-\u9fff]/.test(a)))
      : [...exercise.expectedAnswers, ...(exercise.acceptedKanjiAnswers || []), ...(exercise.acceptedReadingAnswers || [])]
    ).map(stripJapanesePunctuation).filter(Boolean);

    if (allAccepted.includes(cleanSub)) {
      return {
        status: 'correct',
        matchedAnswer: cleanSub,
        feedbackEn: hintDisclosedAnswer ? 'Matched expected form (answer disclosed by hint).' : 'Accurate Japanese recall!',
        feedbackKo: hintDisclosedAnswer ? '정답과 일치합니다 (힌트 공개).' : '정확한 일본어 회상입니다!',
        feedbackDe: hintDisclosedAnswer ? 'Form stimmt (Lösungshinweis genutzt).' : 'Japanische Form stimmt!',
        suggestedRating: hintDisclosedAnswer ? 'Again' : 'Good',
        requiresSelfAssess: false,
      };
    }

    // Check if user submitted an inflected form of the right lexeme (e.g. 行きます when 行く was requested)
    if (exercise.evaluationMode === 'japanese-dictionary-form' || exercise.dictionaryFormRequired) {
      const candidates = deinflect(cleanSub);
      const matchedLemma = candidates.find((c) => c.lemma !== cleanSub && allAccepted.includes(c.lemma));
      if (matchedLemma) {
        return {
          status: 'wrong-form-right-lexeme',
          matchedAnswer: matchedLemma.lemma,
          feedbackEn: `Right lexeme (${matchedLemma.lemma}), but this prompt asked for the dictionary form rather than an inflected form (${matchedLemma.reasons[0]}).`,
          feedbackKo: `맞는 어휘(${matchedLemma.lemma})이지만 활용형이 아닌 기본형(사전형)을 입력해야 합니다.`,
        feedbackDe: `Richtiges Wort (${matchedLemma.lemma}), aber gefragt ist die Wörterbuchform statt einer flektierten Form.`,
          suggestedRating: 'Hard',
          requiresSelfAssess: false,
        };
      }
    }

    // Check subtle kana error against primary reading
    const primaryRead = (exercise.acceptedReadingAnswers || [])[0];
    if (primaryRead) {
      const diag = diagnoseKanaMismatch(cleanSub, primaryRead);
      if (diag === 'dakuten-handakuten' || diag === 'small-kana' || diag === 'vowel-or-consonant-length') {
        return {
          status: 'incorrect',
          feedbackEn: `Close kana spelling, but check ${diag.replace(/-/g, ' ')}. Expected: ${exercise.expectedAnswers[0]}`,
          feedbackKo: `가나 표기가 미세하게 다릅니다(${diag}). 정답: ${exercise.expectedAnswers[0]}`,
        feedbackDe: `Ähnliche Kana-Schreibweise. Prüfe ${diag==='dakuten-handakuten'?'Stimmhaftigkeit (゛/゜)':diag==='small-kana'?'kleine Kana (ゃ/ゅ/ょ/っ)':'Vokal- und Konsonantenlänge'}. Erwartet: ${exercise.expectedAnswers[0]}`,
          suggestedRating: 'Again',
          requiresSelfAssess: false,
        };
      }
    }

    return {
      status: 'incorrect',
      feedbackEn: `Expected: ${exercise.expectedAnswers[0]}${primaryRead && primaryRead !== exercise.expectedAnswers[0] ? ` (${primaryRead})` : ''}`,
      feedbackKo: `정답: ${exercise.expectedAnswers[0]}${primaryRead && primaryRead !== exercise.expectedAnswers[0] ? ` (${primaryRead})` : ''}`,
        feedbackDe: `Erwartet: ${exercise.expectedAnswers[0]}${primaryRead && primaryRead !== exercise.expectedAnswers[0] ? ` (${primaryRead})` : ''}`,
      suggestedRating: 'Again',
      requiresSelfAssess: false,
    };
  }

  // 4. Bilingual Meaning evaluation (English & Korean) — NO unrestricted fuzzy matching (§69)
  if (exercise.evaluationMode === 'bilingual-meaning') {
    const hangul = /[가-힣ㄱ-ㅎㅏ-ㅣᄀ-ᇿ]/;
    if (exercise.koGradableWarning && hangul.test(submitted)) {
      return {status:'incorrect',requiresSelfAssess:false,suggestedRating:'Again',
        feedbackKo:'이 의미의 한국어 풀이는 참고용입니다. 영어로 답하세요.',
        feedbackEn:'Korean is for reference here. Answer in English.',
        feedbackDe:'Die koreanische Übersetzung dient hier zur Orientierung. Antworte auf Englisch.'};
    }
    const clean = (s:string) => hangul.test(s)
      ? normalizeUnicode(s).replace(/^~+\s*/, '').replace(/[.!?。]+$/, '').trim()
      : normalizeMeaning(s);
    const qualified = !hangul.test(submitted) && /[()]/.test(submitted);
    const normSub = qualified ? submitted.toLowerCase() : clean(submitted);
    const expandedAccepted: string[] = [];
    for (const ans of exercise.expectedAnswers) {
      const norm = qualified ? normalizeUnicode(ans).toLowerCase() : clean(ans);
      if (norm) expandedAccepted.push(norm);
      // A comma, slash or semicolon can be inside a qualifying gloss.
      // Only whole glosses and separately scoped aliases are authoritative.
    }

    if (expandedAccepted.includes(normSub)) {
      return {
        status: 'correct',
        matchedAnswer: submitted,
        feedbackEn: hintDisclosedAnswer ? 'Matched sense (answer disclosed by hint).' : 'Accurate meaning!',
        feedbackKo: hintDisclosedAnswer ? '의미가 일치합니다 (힌트 공개).' : '정확한 의미입니다!',
        feedbackDe: hintDisclosedAnswer
          ? 'Bedeutung stimmt überein (Hinweis hat Lösung gezeigt).'
          : 'Korrekte Bedeutung!',
        suggestedRating: hintDisclosedAnswer ? 'Again' : 'Good',
        requiresSelfAssess: false,
      };
    }

    // Check learner-owned personal accepted aliases (kept strictly separate from canonical dictionary!)
    if (personalAcceptedAliases.length > 0) {
      const personalNorms = personalAcceptedAliases.map(clean).filter(Boolean);
      if (personalNorms.includes(normSub)) {
        return {
          status: 'correct',
          matchedAnswer: submitted,
          feedbackEn: hintDisclosedAnswer
            ? 'Matched your personal accepted alias (hint disclosed answer).'
            : 'Matched your saved personal accepted answer!',
          feedbackKo: hintDisclosedAnswer
            ? '개인 허용 답안과 일치합니다 (힌트 공개).'
            : '저장된 개인 허용 답안과 일치합니다!',
          feedbackDe: hintDisclosedAnswer
            ? 'Stimmt mit deinem persönlichen Alias überein (Hinweis hat Lösung gezeigt).'
            : 'Stimmt mit deinem gespeicherten persönlichen Alias überein!',
          suggestedRating: hintDisclosedAnswer ? 'Again' : 'Good',
          requiresSelfAssess: false,
        };
      }
    }

    // Korean spacing can be a harmless writing variant, but is not always
    // semantically interchangeable (못하다 vs 못 하다). Ask for self-assessment,
    // never automatically pass a changed canonical answer on this basis alone.
    if (hangul.test(submitted) && expandedAccepted.some(acc => hangul.test(acc) &&
        acc.replace(/\s+/g, '') === normSub.replace(/\s+/g, ''))) {
      return { status: 'uncertain', requiresSelfAssess: true, suggestedRating: null,
        feedbackEn: 'Only Korean spacing differs. Confirm that the meaning is the same.',
        feedbackKo: '띄어쓰기만 다릅니다. 뜻이 같은지 확인해 주세요.',
        feedbackDe: 'Nur die koreanische Worttrennung unterscheidet sich. Prüfe, ob die Bedeutung gleich ist.' };
    }

    // Check high-precision word-token overlap for multi-word glosses (offers honest self-assessment rather than blindly failing or blindly passing!)
    const subTokens = new Set(normSub.split(' ').filter((w) => w.length >= 2));
    let partialOverlap = false;
    for (const acc of expandedAccepted) {
      if (normSub.length >= 2 && (acc.includes(normSub) || normSub.includes(acc))) {
        partialOverlap = true;
        break;
      }
      const accTokens = acc.split(' ').filter((w) => w.length >= 2);
      if (accTokens.some((t) => subTokens.has(t))) {
        partialOverlap = true;
        break;
      }
    }

    if (partialOverlap && !qualified && !hangul.test(submitted)) {
      return {
        status: 'uncertain',
        feedbackEn: `Your answer overlaps with the reference sense ("${exercise.expectedAnswers.slice(0, 3).join('; ')}"). Compare carefully and self-assess honestly.`,
        feedbackKo: `입력한 답이 기준 어의("${exercise.expectedAnswers.slice(0, 3).join(', ')}")와 부분 일치합니다. 뜻이 같은지 직접 확인해 주세요.`,
        feedbackDe: `Deine Antwort überschneidet sich mit der Referenzbedeutung („${exercise.expectedAnswers.slice(0, 3).join('; ')}“). Bitte ehrlich vergleichen und selbst bewerten.`,
        suggestedRating: null,
        requiresSelfAssess: true,
      };
    }

    return {
      status: 'incorrect',
      feedbackEn: `Reference meaning: ${exercise.expectedAnswers.slice(0, 3).join('; ')}`,
      feedbackKo: `기준 의미: ${exercise.expectedAnswers.slice(0, 3).join(', ')}`,
      feedbackDe: `Referenzbedeutung: ${exercise.expectedAnswers.slice(0, 3).join('; ')}`,
      suggestedRating: 'Again',
      requiresSelfAssess: false,
    };
  }

  // 5. Self-assessment mode
  return {
    status: 'uncertain',
    feedbackEn: `Compare with reference: ${exercise.expectedAnswers[0]}`,
    feedbackKo: `기준 정답과 비교하세요: ${exercise.expectedAnswers[0]}`,
    feedbackDe: `Mit Referenz vergleichen: ${exercise.expectedAnswers[0]}`,
    suggestedRating: null,
    requiresSelfAssess: true,
  };
}
