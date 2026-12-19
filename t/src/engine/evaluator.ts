import { KANA_BY_CHAR, KANA_BY_ID } from '../data/kanaInventory';
import type { EvaluationOutcome, ExerciseItem, LocalizedText } from '../domain/types';

export interface EvaluationResult {
  outcome: EvaluationOutcome;
  isPass: boolean;
  normalizedInput: string;
  confusedWithKanaId?: string;
  feedback: LocalizedText;
}

/** Normalize fullwidth ASCII letters/digits/spaces to standard ASCII */
function toHalfWidthAscii(str: string): string {
  return str.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  ).replace(/\u3000/g, ' ');
}

/** Convert half-width katakana to full-width only when explicitly allowed */
function normalizeHalfWidthKatakana(str: string): string {
  return str.normalize('NFKC');
}

/**
 * Normalizes learner input carefully:
 * - Always applies Unicode NFC so decomposed dakuten/handakuten (e.g. か + ゛) matches precomposed が.
 * - Does NOT merge Hiragana and Katakana!
 * - Preserves vowel length and geminate consonants strictly.
 */
export function normalizeAnswer(
  raw: string,
  options?: { allowHalfWidthKatakana?: boolean; lowercaseAscii?: boolean }
): string {
  let s = raw.trim();
  if (options?.allowHalfWidthKatakana) {
    s = normalizeHalfWidthKatakana(s);
  }
  s = s.normalize('NFC');
  s = toHalfWidthAscii(s).replace(/\s+/g, ' ').trim();
  if (options?.lowercaseAscii !== false) {
    s = s.toLowerCase();
  }
  return s;
}

/**
 * Expands acceptable romaji spellings while strictly preserving vowel length and geminate consonants!
 * For example:
 * - 'ō' can be typed as 'ou', 'oo', or 'oh' (for pronunciation exercises), NEVER as short 'o'
 * - 'ū' can be typed as 'uu', NEVER as short 'u'
 * - 'ā' can be typed as 'aa', NEVER as short 'a'
 * - 'ī' can be typed as 'ii', NEVER as short 'i'
 * - 'ē' can be typed as 'ee' or 'ei', NEVER as short 'e'
 */
export function expandRomajiVariants(romaji: string): string[] {
  const base = normalizeAnswer(romaji);
  const results = new Set<string>([base]);

  const macronMap: Record<string, string[]> = {
    'ā': ['aa', 'a-'],
    'ī': ['ii', 'i-'],
    'ū': ['uu', 'u-'],
    'ē': ['ee', 'ei', 'e-'],
    'ō': ['ou', 'oo', 'oh', 'o-'],
  };

  let frontier = [base];
  for (const [macron, replacements] of Object.entries(macronMap)) {
    const next: string[] = [];
    for (const item of frontier) {
      if (item.includes(macron)) {
        next.push(item);
        for (const rep of replacements) {
          next.push(item.split(macron).join(rep));
        }
      } else {
        next.push(item);
      }
    }
    frontier = next;
  }
  for (const f of frontier) results.add(f);

  // Common Kunrei-shiki / Hepburn equivalences on single-unit and multi-syllable word level
  const aliasPairs: [RegExp, string][] = [
    [/sha/g, 'sya'],
    [/shu/g, 'syu'],
    [/sho/g, 'syo'],
    [/cha/g, 'tya'],
    [/chu/g, 'tyu'],
    [/cho/g, 'tyo'],
    [/ja/g, 'zya'],
    [/ju/g, 'zyu'],
    [/jo/g, 'zyo'],
    [/shi/g, 'si'],
    [/chi/g, 'ti'],
    [/tsu/g, 'tu'],
    [/fu/g, 'hu'],
    [/ji/g, 'zi'],
  ];

  // Expand combinations iteratively (capped to keep memory & CPU strictly bounded)
  const MAX_VARIANTS = 64;
  let aliasFrontier = Array.from(results);
  for (const [re, rep] of aliasPairs) {
    const nextWave: string[] = [];
    for (const item of aliasFrontier) {
      if (re.test(item)) {
        const replaced = item.replace(re, rep);
        if (!results.has(replaced) && results.size < MAX_VARIANTS) {
          results.add(replaced);
          nextWave.push(replaced);
        }
      }
    }
    if (nextWave.length > 0) {
      aliasFrontier = [...aliasFrontier, ...nextWave];
    }
  }

  // Always include the full-Kunrei variant even if MAX_VARIANTS was reached
  for (const item of frontier) {
    let fullKunrei = item;
    for (const [re, rep] of aliasPairs) {
      fullKunrei = fullKunrei.replace(re, rep);
    }
    results.add(fullKunrei);
  }

  // Strip spaces for multi-word phrase comparison if learner omits space
  for (const item of Array.from(results)) {
    if (item.includes(' ')) {
      results.add(item.replace(/\s+/g, ''));
    }
  }

  return Array.from(results);
}

/**
 * Checks whether an incorrect answer reliably maps to another canonical kana identity
 * (useful for genuine confusion tracking, while ignoring random keyboard typos).
 */
export function detectConfusedKanaId(
  userInput: string,
  expectedKanaId: string,
  selectedOptionKanaId?: string
): string | undefined {
  if (selectedOptionKanaId && selectedOptionKanaId !== expectedKanaId) {
    return selectedOptionKanaId;
  }
  const norm = normalizeAnswer(userInput);
  if (!norm) return undefined;

  const exactCharMatch = KANA_BY_CHAR[norm];
  if (exactCharMatch && exactCharMatch.id !== expectedKanaId) {
    return exactCharMatch.id;
  }

  const expected = KANA_BY_ID[expectedKanaId];
  if (!expected) return undefined;

  // Match romaji to same-script kana if user typed a clean different kana reading
  const sameScriptMatch = Object.values(KANA_BY_ID).find(
    (k) =>
      k.script === expected.script &&
      k.id !== expectedKanaId &&
      k.isCore &&
      (k.romaji === norm || k.aliases.includes(norm))
  );
  return sameScriptMatch?.id;
}

/**
 * Evaluates a learner's answer against an ExerciseItem with full Japanese orthographic awareness.
 */
export function evaluateExerciseAnswer(params: {
  exercise: ExerciseItem;
  rawInput: string;
  selectedOptionKanaId?: string;
  hintsUsed: string[];
  hintRevealedAnswer?: boolean;
  allowHalfWidthKatakana?: boolean;
}): EvaluationResult {
  const { exercise, rawInput, selectedOptionKanaId, hintsUsed, hintRevealedAnswer, allowHalfWidthKatakana } = params;
  const normalizedInput = normalizeAnswer(rawInput, { allowHalfWidthKatakana });

  if (!normalizedInput) {
    return {
      outcome: 'incorrect',
      isPass: false,
      normalizedInput,
      feedback: {
        en: 'Please enter or select an answer before checking.',
        ko: '정답을 입력하거나 선택한 뒤 확인해 주세요.',
        de: 'Bitte gib zuerst eine Antwort ein oder wähle eine Option.',
      },
    };
  }

  // Mora counter exact integer check
  if (exercise.answerInterface === 'mora_counter' && exercise.expectedMoraCount !== undefined) {
    const parsed = Number(normalizedInput);
    if (parsed === exercise.expectedMoraCount) {
      const outcome: EvaluationOutcome = hintRevealedAnswer ? 'assisted' : 'correct';
      return {
        outcome,
        isPass: true,
        normalizedInput,
        feedback: {
          en: `Correct! ${exercise.promptMain} has exactly ${exercise.expectedMoraCount} morae.`,
          ko: `정답입니다! ${exercise.promptMain}은(는) 정확히 ${exercise.expectedMoraCount}모라입니다.`,
          de: `Richtig! ${exercise.promptMain} hat genau ${exercise.expectedMoraCount} ${exercise.expectedMoraCount === 1 ? 'More' : 'Moren'}.`,
        },
      };
    }
    return {
      outcome: 'incorrect',
      isPass: false,
      normalizedInput,
      feedback: {
        en: `Not quite — ${exercise.promptMain} has ${exercise.expectedMoraCount} morae (remember: small っ, ー, and ん each take 1 beat, while yōon like きゃ take 1 beat total).`,
        ko: `아쉽습니다 — ${exercise.promptMain}은(는) ${exercise.expectedMoraCount}모라입니다 (작은 っ·ー·ん은 각 1박, 요음 きゃ는 합쳐서 1박입니다).`,
        de: `Nicht ganz — ${exercise.promptMain} hat ${exercise.expectedMoraCount} Moren (kleines っ, ー und ん zählen jeweils 1 Takt; Yōon wie きゃ zusammen 1 Takt).`,
      },
    };
  }

  // Build normalized expected set
  const expectedSet = new Set<string>();
  const isRomajiTarget = exercise.expectedAnswers.every((a) => /^[a-zāīūēō'\-\s]+$/i.test(a));

  for (const exp of exercise.expectedAnswers) {
    const n = normalizeAnswer(exp);
    expectedSet.add(n);
    if (isRomajiTarget) {
      for (const v of expandRomajiVariants(n)) expectedSet.add(v);
    }
  }

  const altSet = new Set<string>();
  for (const alt of exercise.acceptableAlternatives ?? []) {
    const n = normalizeAnswer(alt);
    altSet.add(n);
    if (isRomajiTarget) {
      for (const v of expandRomajiVariants(n)) altSet.add(v);
    }
  }

  const compactInput = normalizedInput.replace(/\s+/g, '');
  const isDirectMatch =
    expectedSet.has(normalizedInput) || (isRomajiTarget && expectedSet.has(compactInput));
  const isAltMatch =
    !isDirectMatch && (altSet.has(normalizedInput) || (isRomajiTarget && altSet.has(compactInput)));

  if (isDirectMatch) {
    const usedHeavyHint = Boolean(hintRevealedAnswer) || hintsUsed.includes('reveal');
    const outcome: EvaluationOutcome = usedHeavyHint ? 'assisted' : 'correct';
    return {
      outcome,
      isPass: true,
      normalizedInput,
      feedback: usedHeavyHint
        ? {
            en: 'Correct with assistance. Try recalling it without hints next time.',
            ko: '힌트 도움으로 맞혔습니다. 다음에는 힌트 없이 떠올려 보세요.',
            de: 'Mit Hilfe richtig. Versuche es beim nächsten Mal ohne Hinweis.',
          }
        : {
            en: 'Accurate!',
            ko: '정확합니다!',
            de: 'Genau richtig!',
          },
    };
  }

  if (isAltMatch) {
    return {
      outcome: 'alternative_valid',
      isPass: true,
      normalizedInput,
      feedback: {
        en: `Valid alternative! Standard target here is "${exercise.expectedAnswers[0]}".`,
        ko: `허용되는 대안 정답입니다! 표준 목표 표기는 "${exercise.expectedAnswers[0]}"입니다.`,
        de: `Gültige Alternative! Die Standard-Zielform lautet „${exercise.expectedAnswers[0]}“.`,
      },
    };
  }

  // Helpful specific diagnostic feedback when wrong script was used!
  const expectedKana = KANA_BY_ID[exercise.kanaId];
  const typedKana = KANA_BY_CHAR[normalizedInput];
  if (
    exercise.requiredScript &&
    expectedKana &&
    typedKana &&
    expectedKana.counterpartId === typedKana.id
  ) {
    return {
      outcome: 'incorrect',
      isPass: false,
      normalizedInput,
      confusedWithKanaId: typedKana.id,
      feedback: {
        en: `Right sound (${typedKana.romaji}), wrong script! This prompt asked for ${exercise.requiredScript} (${expectedKana.char}), not ${typedKana.script} (${typedKana.char}).`,
        ko: `발음(${typedKana.romaji})은 맞지만 문자가 다릅니다! 이 문제는 ${exercise.requiredScript === 'hiragana' ? '히라가나' : '가타카나'}(${expectedKana.char})를 요구합니다.`,
        de: `Richtiger Laut (${typedKana.romaji}), falsche Schriftart! Gefragt war ${exercise.requiredScript === 'hiragana' ? 'Hiragana' : 'Katakana'} (${expectedKana.char}), nicht ${typedKana.script === 'hiragana' ? 'Hiragana' : 'Katakana'} (${typedKana.char}).`,
      },
    };
  }

  // Specific vowel-length diagnostic when learner drops a long vowel
  if (isRomajiTarget) {
    const strippedExpected = exercise.expectedAnswers.map((e) =>
      normalizeAnswer(e)
        .replace(/ā/g, 'a')
        .replace(/ī/g, 'i')
        .replace(/ū/g, 'u')
        .replace(/ē/g, 'e')
        .replace(/ō/g, 'o')
        .replace(/aa/g, 'a')
        .replace(/ii/g, 'i')
        .replace(/uu/g, 'u')
        .replace(/ee/g, 'e')
        .replace(/oo/g, 'o')
        .replace(/ou/g, 'o')
    );
    if (strippedExpected.includes(normalizedInput)) {
      return {
        outcome: 'incorrect',
        isPass: false,
        normalizedInput,
        feedback: {
          en: `Watch vowel length! Expected "${exercise.expectedAnswers[0]}" — shortening a long vowel changes meaning in Japanese.`,
          ko: `장음 길이에 주의하세요! 정답은 "${exercise.expectedAnswers[0]}"입니다. 일본어에서는 장·단음 차이로 뜻이 달라집니다.`,
          de: `Achte auf die Vokallänge! Erwartet: „${exercise.expectedAnswers[0]}“ – verkürzte Langvokale ändern im Japanischen die Bedeutung.`,
        },
      };
    }
  }

  const confusedWithKanaId = detectConfusedKanaId(
    normalizedInput,
    exercise.kanaId,
    selectedOptionKanaId
  );

  return {
    outcome: 'incorrect',
    isPass: false,
    normalizedInput,
    confusedWithKanaId,
    feedback: {
      en: `Expected "${exercise.expectedAnswers[0]}". ${exercise.explanation.en}`,
      ko: `정답은 "${exercise.expectedAnswers[0]}"입니다. ${exercise.explanation.ko}`,
      de: `Erwartet: „${exercise.expectedAnswers[0]}“. ${exercise.explanation.de ?? exercise.explanation.en}`,
    },
  };
}
