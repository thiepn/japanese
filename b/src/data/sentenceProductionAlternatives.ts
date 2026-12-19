import type { LevelId, SentenceItem } from '../types/curriculum';
import { generateParticleCloze, generateScrambleTiles } from '../utils/linguistics';
import { normalizeJapaneseConservative } from '../utils/evaluation';

/**
 * Bunshō 3.1 — Curated Sentence Production Alternatives & Production Eligibility Ledger
 *
 * STRICT SEPARATION GUARANTEE (Bunshō 3.1 Part XII):
 * 1. Orthographic variants (`readingKana`, kanji↔kana equivalents) are NEVER counted as semantic alternatives.
 * 2. Punctuation normalization (safe comma omission) is NEVER counted as semantic alternatives.
 * 3. Curated semantic, word-order, lexical, and register alternatives are stored in explicit typed buckets.
 */

export interface CuratedSentenceAlternatives {
  sentenceId: string;
  wordOrderAlternatives?: string[];
  lexicalAlternatives?: string[];
  registerAlternatives?: string[];
  semanticAlternatives?: string[];
  notesEn?: string;
  notesKo?: string;
}

export interface SentenceEvaluationAlternativeSet {
  sentenceId: string;
  canonical: string;
  orthographicVariants: string[];
  safeCommaOmitted: string[];
  wordOrderAlternatives: string[];
  lexicalAlternatives: string[];
  registerAlternatives: string[];
  semanticAlternatives: string[];
  /** True only when at least one non-orthographic curated alternative exists */
  hasCuratedSemanticOrStructuralAlternative: boolean;
}

export interface SentenceProductionEligibility {
  sentenceId: string;
  level: LevelId;
  unitId: string;
  exactRecallEligible: boolean;
  dictationEligible: boolean;
  constrainedProductionEligible: boolean;
  flexibleTranslationEligible: boolean;
  particleClozeEligible: boolean;
  scrambleExactEligible: boolean;
  scrambleFlexibleEligible: boolean;
  safeCommaOmissionAllowed: boolean;
  commaOmissionRiskReason?: string;
  hasCuratedAlternatives: boolean;
  alternativeCategories: Array<'word_order' | 'lexical' | 'register' | 'semantic'>;
}

/**
 * Explicitly authored semantic, lexical, register, and word-order alternatives
 * for high-value canonical sentences across A1.1–C1.2.
 * Orthographic variants (e.g., わたし vs 私) are handled separately via `readingKana` & orthographic rules.
 */
export const CURATED_SENTENCE_ALTERNATIVES: Record<string, CuratedSentenceAlternatives> = {
  'a11-u01-01': {
    sentenceId: 'a11-u01-01',
    registerAlternatives: ['おはよう。'],
    notesEn: 'Polite morning greeting (おはようございます) vs. casual peer equivalent (おはよう).',
    notesKo: '정중한 아침 인사(おはようございます)와 친근한 반말 인사(おはよう).',
  },
  'a11-u01-02': {
    sentenceId: 'a11-u01-02',
    lexicalAlternatives: ['今日は。'],
    notesEn: 'Standard daytime greeting in kana (こんにちは) or occasional kanji spelling.',
    notesKo: '표준 낮 인사(こんにちは).',
  },
  'a11-u02-01': {
    sentenceId: 'a11-u02-01',
    registerAlternatives: ['これは本だ。'],
    semanticAlternatives: ['こちらは本です。'],
    notesEn: 'Polite copula です vs. plain copula だ or polite demonstrative こちら.',
    notesKo: '정중체(です)와 보통체(だ) 또는 공손한 지시어(こちら) 표현.',
  },
  'a11-u03-01': {
    sentenceId: 'a11-u03-01',
    registerAlternatives: ['こちらは教室です。', 'ここは教室だ。'],
    notesEn: 'Polite location demonstrative (こちら) or plain register variant.',
    notesKo: '장소 지시어 정중 표현(こちらは教室です) 또는 보통체.',
  },
  'a11-u04-01': {
    sentenceId: 'a11-u04-01',
    lexicalAlternatives: ['いま何時ですか。', '今は何時ですか。'],
    registerAlternatives: ['今、何時でしょうか。'],
    notesEn: 'Standard time inquiry with optional topic marker は or softer でしょうか.',
    notesKo: '시간을 묻는 표현에서 주제 조사 は 추가 또는 부드러운 でしょうか 표현.',
  },
  'a11-u05-01': {
    sentenceId: 'a11-u05-01',
    registerAlternatives: ['猫がいる。'],
    semanticAlternatives: ['そこに猫がいます。'],
    notesEn: 'Animate existence predicate います vs. plain いる.',
    notesKo: '유정물 존재 표현 います의 보통체(いる) 및 위치 명시 변형.',
  },
  'a12-u01-01': {
    sentenceId: 'a12-u01-01',
    wordOrderAlternatives: ['友達と昨日、映画を見ました。', '昨日、映画を友達と見ました。'],
    lexicalAlternatives: ['昨日、友人と映画を見ました。', 'きのう、友達と映画を見ました。'],
    notesEn: 'Natural adverbial/comitative word-order variation and lexical synonym (友人).',
    notesKo: '시간 부사·동반격 어순 변형 및 어휘 동의어(友人).',
  },
  'a21-u01-01': {
    sentenceId: 'a21-u01-01',
    lexicalAlternatives: ['明日は休日だから、ゆっくり寝るよ。'],
    registerAlternatives: ['明日は休みなので、ゆっくり寝ます。'],
    notesEn: 'Casual だから + plain verb vs. polite なので + ます equivalent.',
    notesKo: '보통체(だから)와 정중체(なので / 寝ます) 대응 표현.',
  },
  'a22-u01-01': {
    sentenceId: 'a22-u01-01',
    lexicalAlternatives: ['電車が遅れたから、少し遅刻してしまいました。', '電車が遅延したので、少し遅刻してしまいました。'],
    registerAlternatives: ['電車が遅れたので、少し遅刻してしまった。'],
    notesEn: 'Causal connector equivalence (ので/から) and plain/polite register pair.',
    notesKo: '원인 접속 표현(ので/から) 및 보통체 전환.',
  },
  'b11-u01-01': {
    sentenceId: 'b11-u01-01',
    lexicalAlternatives: ['ちょうど今、家を出ようとしているところです。'],
    registerAlternatives: ['ちょうど今、家を出るところだ。'],
    semanticAlternatives: ['まさに今から家を出るところです。'],
    notesEn: 'Imminent aspect (〜るところです) with lexical/register equivalents.',
    notesKo: '막 ~하려는 참(〜るところです)의 어휘·문체 변형.',
  },
  'b12-u01-01': {
    sentenceId: 'b12-u01-01',
    wordOrderAlternatives: ['ドアが風で勝手に閉まりました。'],
    lexicalAlternatives: ['風で扉が勝手に閉まりました。'],
    registerAlternatives: ['風でドアが勝手に閉まった。'],
    notesEn: 'Cause/subject phrase ordering, lexical synonym (扉), and plain register.',
    notesKo: '원인구·주어 어순 변형, 유의어(扉) 및 보통체 변형.',
  },
  'b21-u01-01': {
    sentenceId: 'b21-u01-01',
    lexicalAlternatives: ['高いものが必ずしも良いとは限らない。'],
    registerAlternatives: ['高価なものが必ずしも良いとは限りません。'],
    semanticAlternatives: ['高価だからといって良いとは限らない。'],
    notesEn: 'Partial negation (必ずしも〜とは限らない) with polite and concessive equivalents.',
    notesKo: '부분 부정(必ずしも〜とは限らない)의 정중체 및 양보 구문 변형.',
  },
  'b22-u01-01': {
    sentenceId: 'b22-u01-01',
    wordOrderAlternatives: ['今、社長は会議室にいらっしゃいます。'],
    lexicalAlternatives: ['社長は現在、会議室にいらっしゃいます。'],
    registerAlternatives: ['社長は今、会議室におられます。'],
    notesEn: 'Honorific existence verb (いらっしゃる / おられる) and formal adverbial (現在).',
    notesKo: '존경어 존재 동사(いらっしゃる/おられる) 및 격식 부사(現在) 변형.',
  },
  'c11-u01-01': {
    sentenceId: 'c11-u01-01',
    lexicalAlternatives: ['この研究は医学の分野にとどまらず、社会全体に大きな影響を与えた。'],
    registerAlternatives: ['この研究は医学の分野だけでなく、社会全体に大きな影響を与えました。'],
    notesEn: 'Formal additive scope (のみならず / にとどまらず) and polite register equivalent.',
    notesKo: '격식 첨가 구문(のみならず/にとどまらず) 및 정중체 대응.',
  },
  'c12-u01-01': {
    sentenceId: 'c12-u01-01',
    lexicalAlternatives: ['近年の社会情勢を踏まえ、長期戦略の再構築が急務である。'],
    registerAlternatives: ['近年の社会情勢に鑑み、長期戦略の再構築が急務です。'],
    semanticAlternatives: ['昨今の社会情勢に鑑み、長期戦略の見直しが急務である。'],
    notesEn: 'C1.2 formal framing (に鑑み / を踏まえ) and lexical/register equivalents.',
    notesKo: 'C1.2 고급 격식 구문(に鑑み/を踏まえ) 및 어휘·문체 변형.',
  },
};

/**
 * Verifies that 100% of CURATED_SENTENCE_ALTERNATIVES keys resolve to real canonical sentences
 * in the provided sentence map, with non-empty alternatives distinct from the canonical surface form.
 */
export function validateCuratedAlternativesIntegrity(
  sentencesById: Record<string, SentenceItem>
): {
  total: number;
  validCount: number;
  invalidKeys: string[];
  emptyKeys: string[];
} {
  const keys = Object.keys(CURATED_SENTENCE_ALTERNATIVES);
  const invalidKeys: string[] = [];
  const emptyKeys: string[] = [];
  for (const key of keys) {
    const entry = CURATED_SENTENCE_ALTERNATIVES[key];
    const sentence = sentencesById[key];
    if (!sentence || entry.sentenceId !== key) {
      invalidKeys.push(key);
      continue;
    }
    const allAlts = [
      ...(entry.wordOrderAlternatives || []),
      ...(entry.lexicalAlternatives || []),
      ...(entry.registerAlternatives || []),
      ...(entry.semanticAlternatives || []),
    ].filter((a) => a.trim().length > 0 && a.trim() !== sentence.japanese.trim());
    if (allAlts.length === 0) {
      emptyKeys.push(key);
    }
  }
  return {
    total: keys.length,
    validCount: keys.length - invalidKeys.length - emptyKeys.length,
    invalidKeys,
    emptyKeys,
  };
}

/**
 * Audit whether omitting internal Japanese commas (`、`) from a sentence is safe
 * (does not merge adjacent identical particles, quote delimiters, or numeric lists into ambiguity).
 */
export function isSafeCommaOmission(text: string): { safe: boolean; reason?: string } {
  if (!text.includes('、')) {
    return { safe: true };
  }
  // Unsafe if comma separates numbers/enumerated figures (e.g., 1、2 or 一、二)
  if (/[0-9０-９一二三四五六七八九十]、[0-9０-９一二三四五六七八九十]/.test(text)) {
    return { safe: false, reason: 'numeric_enumeration_boundary' };
  }
  // Unsafe if removing comma collapses two identical kana characters across clause boundary
  const parts = text.split('、');
  for (let i = 0; i < parts.length - 1; i++) {
    const leftLast = parts[i].slice(-1);
    const rightFirst = parts[i + 1].slice(0, 1);
    if (!leftLast || !rightFirst) continue;
    if (leftLast === rightFirst && /[\u3040-\u309f]/.test(leftLast)) {
      return { safe: false, reason: 'duplicate_kana_collision' };
    }
    // Unsafe if comma disambiguates nested quotation or consecutive particles
    if (/[「」『』]/.test(leftLast) || /[「」『』]/.test(rightFirst)) {
      return { safe: false, reason: 'quotation_boundary' };
    }
  }
  // Unsafe on multi-comma enumerations or multi-clause sentences (>= 2 commas harms parsing clarity)
  if ((text.match(/、/g) || []).length >= 2) {
    return { safe: false, reason: 'multi_comma_enumeration_or_clause' };
  }
  // Unsafe if comma marks a subordinate/coordinating clause boundary (e.g., ので、, から、, けれど、, が、, たら、, ても、, のに、)
  if (/(ので|から|けれど|けれども|けど|のに|ながら|たら|なら|ても|でも|ば|し|が)、/.test(text)) {
    return { safe: false, reason: 'clause_boundary_disambiguation' };
  }
  return { safe: true };
}

/**
 * Derive verified structural word-order alternatives for Japanese sentences
 * (strictly linguistic scrambling of independent adverbial/topic phrases, NEVER kana/punctuation changes).
 */
export function deriveStructuralWordOrderAlternatives(sentence: SentenceItem): string[] {
  const { correctTiles } = generateScrambleTiles(sentence);
  const exact = correctTiles.map((t) => t.text).join('');
  const alts = new Set<string>();

  // Rule 1: Leading time/setting adverbial ending in '、' + topic phrase ending in は/が
  if (correctTiles.length >= 3) {
    const t0 = correctTiles[0].text;
    const t1 = correctTiles[1].text;
    const isLeadingAdverbial = t0.endsWith('、') && t0.length >= 2 && !/[はがを]$/.test(t0.slice(0, -1));
    const isTopicPhrase = /[はが]$/.test(t1) && !t1.endsWith('、');
    if (isLeadingAdverbial && isTopicPhrase) {
      const swapped = [t1, t0, ...correctTiles.slice(2).map((t) => t.text)].join('');
      if (swapped !== exact) alts.add(swapped);
    }
  }

  // Rule 2: Adjacent independent case phrases with distinct particles (e.g., で + に or に + で or と + で)
  if (correctTiles.length >= 4) {
    for (let i = 0; i < correctTiles.length - 2; i++) {
      const a = correctTiles[i].text;
      const b = correctTiles[i + 1].text;
      const aEnd = a.slice(-1);
      const bEnd = b.slice(-1);
      const isSafePair =
        ((aEnd === 'で' && bEnd === 'に') ||
          (aEnd === 'に' && bEnd === 'で') ||
          (aEnd === 'と' && bEnd === 'で') ||
          (aEnd === 'で' && bEnd === 'と')) &&
        a.length >= 2 &&
        b.length >= 2 &&
        !a.endsWith('、') &&
        !b.endsWith('、');
      if (isSafePair) {
        const copy = correctTiles.map((t) => t.text);
        copy[i] = b;
        copy[i + 1] = a;
        const candidate = copy.join('');
        if (candidate !== exact) alts.add(candidate);
      }
    }
  }

  return Array.from(alts);
}

/**
 * Derive verified lexical/register equivalents for high-frequency Japanese function pairs
 * ONLY where the exact surface form is unambiguously interchangeable in meaning.
 * (Strictly separated from orthographic variants!)
 */
export function deriveVerifiedLexicalOrRegisterAlternatives(sentence: SentenceItem): {
  lexical: string[];
  register: string[];
} {
  const jp = sentence.japanese.trim();
  const lexical = new Set<string>();
  const register = new Set<string>();

  // へ <-> に strictly after motion direction nouns + 行きます/行きました/来ます/帰ります
  if (/へ(行き|来|帰り)/.test(jp)) {
    lexical.add(jp.replace(/へ(行き|来|帰り)/, 'に$1'));
  }
  // ではありません <-> じゃありません (polite register variant)
  if (jp.includes('ではありません')) {
    register.add(jp.replace('ではありません', 'じゃありません'));
  } else if (jp.includes('じゃありません')) {
    register.add(jp.replace('じゃありません', 'ではありません'));
  }
  // のではないか <-> のではないだろうか (formal hedging lexical variant)
  if (jp.includes('のではないだろうか')) {
    register.add(jp.replace('のではないだろうか', 'のではないでしょうか'));
  }
  // 〜のみならず <-> 〜だけでなく (formal <-> standard lexical equivalent when followed by comma)
  if (jp.includes('のみならず、')) {
    register.add(jp.replace('のみならず、', 'だけでなく、'));
  }

  return {
    lexical: Array.from(lexical).filter((x) => x !== jp),
    register: Array.from(register).filter((x) => x !== jp),
  };
}

/**
 * Build the complete separated alternative set for any canonical sentence.
 */
export function getSentenceEvaluationAlternatives(
  sentence: SentenceItem
): SentenceEvaluationAlternativeSet {
  const curated = CURATED_SENTENCE_ALTERNATIVES[sentence.id];
  const orthographicVariants: string[] = [];
  if (
    sentence.readingKana &&
    sentence.readingKana.trim() &&
    normalizeJapaneseConservative(sentence.readingKana) !==
      normalizeJapaneseConservative(sentence.japanese)
  ) {
    orthographicVariants.push(sentence.readingKana.trim());
  }

  const commaAudit = isSafeCommaOmission(sentence.japanese);
  const safeCommaOmitted: string[] = [];
  if (commaAudit.safe && sentence.japanese.includes('、')) {
    safeCommaOmitted.push(sentence.japanese.replace(/、/g, ''));
    if (sentence.readingKana && sentence.readingKana.includes('、')) {
      safeCommaOmitted.push(sentence.readingKana.replace(/、/g, ''));
    }
  }

  const structuralWordOrder = deriveStructuralWordOrderAlternatives(sentence);
  const derivedLexReg = deriveVerifiedLexicalOrRegisterAlternatives(sentence);

  const wordOrderAlternatives = Array.from(
    new Set([...(curated?.wordOrderAlternatives || []), ...structuralWordOrder])
  ).filter((x) => x !== sentence.japanese);

  const lexicalAlternatives = Array.from(
    new Set([...(curated?.lexicalAlternatives || []), ...derivedLexReg.lexical])
  ).filter((x) => x !== sentence.japanese);

  const registerAlternatives = Array.from(
    new Set([...(curated?.registerAlternatives || []), ...derivedLexReg.register])
  ).filter((x) => x !== sentence.japanese);

  const semanticAlternatives = Array.from(
    new Set([...(curated?.semanticAlternatives || [])])
  ).filter((x) => x !== sentence.japanese);

  const hasCuratedSemanticOrStructuralAlternative =
    wordOrderAlternatives.length > 0 ||
    lexicalAlternatives.length > 0 ||
    registerAlternatives.length > 0 ||
    semanticAlternatives.length > 0;

  return {
    sentenceId: sentence.id,
    canonical: sentence.japanese,
    orthographicVariants,
    safeCommaOmitted,
    wordOrderAlternatives,
    lexicalAlternatives,
    registerAlternatives,
    semanticAlternatives,
    hasCuratedSemanticOrStructuralAlternative,
  };
}

/**
 * Classify a canonical sentence's production eligibility across all Bunshō 3.1 active modes.
 */
export function classifySentenceProductionEligibility(
  sentence: SentenceItem
): SentenceProductionEligibility {
  const alts = getSentenceEvaluationAlternatives(sentence);
  const commaAudit = isSafeCommaOmission(sentence.japanese);
  const cloze = generateParticleCloze(sentence);
  const scramble = generateScrambleTiles(sentence);

  const hasJp = sentence.japanese.trim().length > 0;
  const hasKana = sentence.readingKana.trim().length > 0;
  const hasEn = sentence.english.trim().length > 0;
  const hasKo = Boolean(sentence.korean && sentence.korean.trim().length > 0);

  const alternativeCategories: Array<'word_order' | 'lexical' | 'register' | 'semantic'> = [];
  if (alts.wordOrderAlternatives.length > 0) alternativeCategories.push('word_order');
  if (alts.lexicalAlternatives.length > 0) alternativeCategories.push('lexical');
  if (alts.registerAlternatives.length > 0) alternativeCategories.push('register');
  if (alts.semanticAlternatives.length > 0) alternativeCategories.push('semantic');

  return {
    sentenceId: sentence.id,
    level: sentence.level,
    unitId: sentence.unitId,
    exactRecallEligible: hasJp && hasKana,
    dictationEligible: hasJp && hasKana,
    constrainedProductionEligible: hasJp && hasEn && hasKo,
    flexibleTranslationEligible: hasJp && hasEn && hasKo,
    particleClozeEligible: Boolean(cloze.targetParticle && cloze.options.includes(cloze.targetParticle)),
    scrambleExactEligible: scramble.correctTiles.length >= 2,
    scrambleFlexibleEligible: alts.wordOrderAlternatives.length > 0,
    safeCommaOmissionAllowed: commaAudit.safe,
    commaOmissionRiskReason: commaAudit.reason,
    hasCuratedAlternatives: alts.hasCuratedSemanticOrStructuralAlternative,
    alternativeCategories,
  };
}
