import { localizeGrammarTag, localizeRegister, localizeTopic } from '../data/bilingualGlossary';
import { SENTENCES_BY_ID, getSentenceTranslation } from '../data/sentences';
import {
  EvaluationOutcome,
  LevelId,
  MistakeCategory,
  MistakeEntry,
  PersistedAppState,
  SentenceItem,
  UiLanguage,
} from '../types/curriculum';
import { evaluateJapaneseResponse, normalizeJapaneseConservative } from './evaluation';
import { t3 } from './i18n';
import { getCombinedStudyPool } from './minedSrs';
import { getLeechAndDifficultSentences, getLocalDateString } from './srs';

export const CLINIC_CATEGORIES: readonly MistakeCategory[] = [
  'particle',
  'conjugation',
  'grammar',
  'word_order',
  'reading',
  'register',
] as const;

export interface ClinicMistakeItem {
  kind: 'mistake';
  id: string;
  mistake: MistakeEntry;
  category: MistakeCategory;
  level: LevelId;
  prompt: string;
  expectedAnswer: string;
  acceptedAnswers: string[];
  previousWrongAnswer: string;
  explanation: string;
  hintText: string;
}

export interface ClinicLeechItem {
  kind: 'leech';
  id: string;
  sentence: SentenceItem;
  category: MistakeCategory;
  level: LevelId;
  prompt: string;
  expectedAnswer: string;
  acceptedAnswers: string[];
  lapses: number;
  easeFactor: number;
  explanation: string;
  hintText: string;
}

export type ClinicDrillItem = ClinicMistakeItem | ClinicLeechItem;

export interface ClinicCategorySummary {
  category: MistakeCategory;
  total: number;
  mistakeCount: number;
  leechCount: number;
}

export interface WeaknessClinicSummary {
  items: ClinicDrillItem[];
  byCategory: Record<MistakeCategory, ClinicDrillItem[]>;
  categoriesWithCounts: ClinicCategorySummary[];
  totalOpenMistakes: number;
  totalLeeches: number;
  totalItems: number;
}

export interface CharacterDiffToken {
  char: string;
  status: 'match' | 'missing' | 'extra';
}

export interface ClinicEvaluationResult {
  passed: boolean;
  outcome: EvaluationOutcome;
  feedback: string;
  diff: CharacterDiffToken[];
  matchedAnswer?: string;
}

/**
 * Localizes a MistakeCategory cleanly in EN / KO / DE.
 */
export function localizeClinicCategory(category: MistakeCategory, lang: UiLanguage): string {
  switch (category) {
    case 'particle':
      return t3(lang, 'Particles', '조사', 'Partikeln');
    case 'conjugation':
      return t3(lang, 'Conjugation', '활용', 'Konjugation');
    case 'grammar':
      return t3(lang, 'Grammar', '문법', 'Grammatik');
    case 'word_order':
      return t3(lang, 'Word Order', '어순', 'Wortstellung');
    case 'reading':
      return t3(lang, 'Reading & Script', '읽기·표기', 'Lesung & Schrift');
    case 'register':
      return t3(lang, 'Register & Politeness', '경어·문체', 'Höflichkeit & Register');
    case 'unknown':
    default:
      return t3(lang, 'General', '일반', 'Allgemein');
  }
}

/**
 * Infers a linguistic MistakeCategory when an entry lacks an explicit category (e.g. legacy entries).
 */
export function inferMistakeCategory(mistake: MistakeEntry): MistakeCategory {
  if (mistake.category && mistake.category !== 'unknown') {
    return mistake.category;
  }
  if (mistake.academy === 'conjugation') {
    return 'conjugation';
  }
  const haystack = `${mistake.prompt} ${mistake.explanation} ${mistake.sourceId}`.toLowerCase();
  if (
    /particle|조사|partikel|は|が|を|に|で|へ|と|から|まで/.test(haystack) &&
    (mistake.expectedAnswer.length <= 3 || /particle|조사|partikel|cloze/.test(haystack))
  ) {
    return 'particle';
  }
  if (/scramble|word.?order|어순|wortstellung|reorder/.test(haystack)) {
    return 'word_order';
  }
  if (/conjugat|て-form|te-form|past|negative|활용|konjug/.test(haystack)) {
    return 'conjugation';
  }
  if (/register|polite|casual|keigo|존댓말|반말|경어|höflich/.test(haystack)) {
    return 'register';
  }
  if (/reading|dictation|furigana|kana|kanji|독해|읽기|받아쓰기|lesung|diktat/.test(haystack) || mistake.academy === 'reading') {
    return 'reading';
  }
  return 'grammar';
}

function inferLeechCategory(sentence: SentenceItem): MistakeCategory {
  const gp = (sentence.grammarTags || []).join(' ').toLowerCase();
  if (/particle|は|が|を|に|で|へ|と/.test(gp)) return 'particle';
  if (/te-form|ta-form|nai-form|masu|potential|passive|causative|conjugat/.test(gp)) return 'conjugation';
  if (/keigo|polite|casual|honorific|humble/.test(gp)) return 'register';
  return 'grammar';
}

/**
 * Builds a gentle structural hint without revealing the entire expected answer.
 */
export function buildStructuralHint(
  expected: string,
  explanation?: string,
  lang: UiLanguage = 'en'
): string {
  const clean = expected.trim();
  if (!clean) return explanation || '';
  if (clean.length <= 2) {
    return (
      explanation?.trim() ||
      t3(lang, `${clean.length} char(s)`, `${clean.length}글자`, `${clean.length} Zeichen`)
    );
  }
  const chars = Array.from(clean);
  const revealCount = Math.max(1, Math.min(3, Math.ceil(chars.length * 0.35)));
  const masked = chars
    .map((ch, idx) => (idx < revealCount || /[。、？！?!]/.test(ch) ? ch : '○'))
    .join('');
  return explanation?.trim() ? `${masked} · ${explanation.trim()}` : masked;
}

/**
 * Builds accepted answers for a MistakeEntry (including canonical readingKana if linked to a sentence).
 */
function buildAcceptedAnswersForMistake(mistake: MistakeEntry): string[] {
  const set = new Set<string>();
  if (mistake.expectedAnswer.trim()) {
    set.add(mistake.expectedAnswer.trim());
  }
  const linkedSentence = mistake.sourceId ? SENTENCES_BY_ID[mistake.sourceId] : undefined;
  if (linkedSentence) {
    const normExpected = normalizeJapaneseConservative(mistake.expectedAnswer);
    if (normExpected === normalizeJapaneseConservative(linkedSentence.japanese)) {
      if (linkedSentence.readingKana) set.add(linkedSentence.readingKana);
    }
  }
  return Array.from(set);
}

/**
 * Builds the complete Smart Weakness Clinic summary grouping all open mistakes and leech sentences
 * (including active mined leeches) by linguistic category.
 */
export function buildWeaknessClinicSummary(
  appState: PersistedAppState,
  todayStr: string = getLocalDateString(),
  lang: UiLanguage = 'en'
): WeaknessClinicSummary {
  const byCategory: Record<MistakeCategory, ClinicDrillItem[]> = {
    particle: [],
    conjugation: [],
    grammar: [],
    word_order: [],
    reading: [],
    register: [],
    unknown: [],
  };

  const openMistakes = (appState.mistakes || []).filter((m) => !m.resolved && !m.dismissed && m.academy!=='assessment' && m.prompt?.trim() && m.expectedAnswer?.trim());
  const repetitionKey=(m:MistakeEntry)=>[m.academy,m.sourceId,m.prompt,m.expectedAnswer].join('|');
  const frequencies=new Map<string,number>();
  for(const m of openMistakes){const key=repetitionKey(m);frequencies.set(key,(frequencies.get(key)||0)+1);}
  openMistakes.sort((a,b)=>(frequencies.get(repetitionKey(b))||0)-(frequencies.get(repetitionKey(a))||0)||b.timestamp.localeCompare(a.timestamp));
  const combinedPool = getCombinedStudyPool(appState.minedSentences, true);
  const leeches = getLeechAndDifficultSentences(combinedPool, appState.records, todayStr);

  const items: ClinicDrillItem[] = [];

  for (const mistake of openMistakes) {
    const category = inferMistakeCategory(mistake);
    const item: ClinicMistakeItem = {
      kind: 'mistake',
      id: `clinic-m-${mistake.id}`,
      mistake,
      category,
      level: mistake.level,
      prompt: mistake.prompt,
      expectedAnswer: mistake.expectedAnswer,
      acceptedAnswers: buildAcceptedAnswersForMistake(mistake),
      previousWrongAnswer: mistake.userAnswer,
      explanation: mistake.explanation,
      hintText: buildStructuralHint(mistake.expectedAnswer, mistake.explanation, lang),
    };
    items.push(item);
    byCategory[category].push(item);
  }

  for (const sentence of leeches) {
    const rec = appState.records[sentence.id];
    const category = inferLeechCategory(sentence);
    const accepted = [sentence.japanese];
    if (sentence.readingKana && sentence.readingKana !== sentence.japanese) {
      accepted.push(sentence.readingKana);
    }
    const localizedContext =
      lang === 'en'
        ? sentence.situation || (sentence.grammarTags || []).join(' · ')
        : [
            sentence.topic ? localizeTopic(sentence.topic, lang) : '',
            sentence.register ? localizeRegister(sentence.register, lang) : '',
            ...(sentence.grammarTags || []).slice(0, 2).map((g) => localizeGrammarTag(g, lang)),
          ]
            .filter(Boolean)
            .join(' · ');
    const item: ClinicLeechItem = {
      kind: 'leech',
      id: `clinic-l-${sentence.id}`,
      sentence,
      category,
      level: sentence.level,
      prompt: getSentenceTranslation(sentence, lang),
      expectedAnswer: sentence.japanese,
      acceptedAnswers: accepted,
      lapses: rec?.lapses ?? 0,
      easeFactor: rec?.easeFactor ?? 2.5,
      explanation: localizedContext,
      hintText: buildStructuralHint(
        sentence.japanese,
        sentence.readingKana || localizedContext,
        lang
      ),
    };
    items.push(item);
    byCategory[category].push(item);
  }

  const categoriesWithCounts: ClinicCategorySummary[] = CLINIC_CATEGORIES.map((category) => {
    const catItems = byCategory[category];
    const mistakeCount = catItems.filter((i) => i.kind === 'mistake').length;
    const leechCount = catItems.filter((i) => i.kind === 'leech').length;
    return {
      category,
      total: catItems.length,
      mistakeCount,
      leechCount,
    };
  })
    .filter((c) => c.total > 0)
    .sort((a, b) => b.total - a.total);

  return {
    items,
    byCategory,
    categoriesWithCounts,
    totalOpenMistakes: openMistakes.length,
    totalLeeches: leeches.length,
    totalItems: items.length,
  };
}

/**
 * Computes a deterministic LCS character diff between learner's normalized Japanese input
 * and the expected Japanese answer so mismatched particles or kana stand out immediately.
 */
export function computeCharacterDiff(actual: string, expected: string): CharacterDiffToken[] {
  const a = Array.from(normalizeJapaneseConservative(actual));
  const b = Array.from(normalizeJapaneseConservative(expected));
  const m = a.length;
  const n = b.length;

  // Guard against extremely long inputs
  if (m > 120 || n > 120) {
    return b.map((char) => ({ char, status: 'missing' as const }));
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens: CharacterDiffToken[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      tokens.push({ char: b[j], status: 'match' });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ char: a[i], status: 'extra' });
      i++;
    } else {
      tokens.push({ char: b[j], status: 'missing' });
      j++;
    }
  }
  while (i < m) {
    tokens.push({ char: a[i], status: 'extra' });
    i++;
  }
  while (j < n) {
    tokens.push({ char: b[j], status: 'missing' });
    j++;
  }

  return tokens;
}

/**
 * Evaluates a learner's active retry in the Smart Weakness Clinic.
 */
export function evaluateClinicAttempt(
  item: ClinicDrillItem,
  userInput: string,
  lang: UiLanguage = 'en'
): ClinicEvaluationResult {
  const evalRes = evaluateJapaneseResponse({
    userInput,
    expectedAnswers: item.acceptedAnswers,
    uiLanguage: lang,
  });

  const diff = computeCharacterDiff(userInput, item.expectedAnswer);

  return {
    passed: evalRes.outcome === 'correct',
    outcome: evalRes.outcome,
    feedback: evalRes.feedback,
    diff,
    matchedAnswer: evalRes.matchedAnswer,
  };
}
