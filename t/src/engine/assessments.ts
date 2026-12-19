import { HIRAGANA_WORDS, KATAKANA_WORDS, MIXED_SCRIPT_READINGS, PRONUNCIATION_EXAMPLES } from '../data/corpus';
import {
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  ESSENTIAL_EXTENDED_KATAKANA,
  KANA_BY_ID,
  MODIFIED_HIRAGANA,
  MODIFIED_KATAKANA,
  YOON_HIRAGANA,
  YOON_KATAKANA,
} from '../data/kanaInventory';
import type {
  AssessmentRecord,
  AssessmentScopeId,
  ExerciseItem,
  KanaIdentity,
  LocalizedText,
  MemoryTargetState,
} from '../domain/types';
import {
  buildAudioRecognitionExercise,
  buildIndependentRetrievalExercise,
  buildMoraCountExercise,
  buildRecognitionExercise,
  buildScriptCorrespondenceExercise,
  buildWordReadingExercise,
  createSeededRng,
  shuffleSeeded,
} from './exerciseEngine';

export interface AssessmentScopeDefinition {
  id: AssessmentScopeId;
  title: LocalizedText;
  description: LocalizedText;
  questionCount: number;
  requiresAudio?: boolean;
}

export const ASSESSMENT_SCOPES: AssessmentScopeDefinition[] = [
  {
    id: 'placement',
    title: { en: 'Adaptive Placement Check', ko: '맞춤 레벨 배치 진단', de: 'Adaptiver Einstufungstest' },
    description: {
      en: 'Samples hiragana, katakana, modified forms, yōon, extended katakana, and word decoding to suggest your ideal starting lesson.',
      ko: '히라가나·가타카나·탁음·요음·확장 가타카나·단어 읽기를 진단해 가장 알맞은 시작 지점을 추천합니다.',
      de: 'Prüft Hiragana, Katakana, modifizierte Formen, Yōon, erweiterte Katakana und Wortlesen für deinen idealen Einstieg.',
    },
    questionCount: 16,
  },
  {
    id: 'basic_hiragana',
    title: { en: 'Basic Hiragana (46 Forms)', ko: '기본 히라가나 종합 평가 (46자)', de: 'Grund-Hiragana (46 Zeichen)' },
    description: {
      en: 'Independent recognition and typed recall across the 46 modern basic hiragana.',
      ko: '현대 기본 히라가나 46자의 인식 및 독립 회상을 평가합니다.',
      de: 'Unabhängiges Erkennen und Tippen aller 46 modernen Grund-Hiragana.',
    },
    questionCount: 20,
  },
  {
    id: 'basic_katakana',
    title: { en: 'Basic Katakana (46 Forms)', ko: '기본 가타카나 종합 평가 (46자)', de: 'Grund-Katakana (46 Zeichen)' },
    description: {
      en: 'Independent recognition and typed recall across the 46 modern basic katakana.',
      ko: '현대 기본 가타카나 46자의 인식 및 독립 회상을 평가합니다.',
      de: 'Unabhängiges Erkennen und Tippen aller 46 modernen Grund-Katakana.',
    },
    questionCount: 20,
  },
  {
    id: 'modified_kana',
    title: { en: 'Modified Kana (Dakuten & Handakuten)', ko: '탁음·반탁음 평가 (50자)', de: 'Modifizierte Kana (Dakuten & Handakuten)' },
    description: {
      en: 'Tests voiced (゛) and p-row (゜) forms in both hiragana and katakana.',
      ko: '히라가나와 가타카나의 탁음·반탁음 50자를 점검합니다.',
      de: 'Prüft stimmhafte (゛) und P-Reihe-Formen (゜) in Hiragana und Katakana.',
    },
    questionCount: 16,
  },
  {
    id: 'conventional_yoon',
    title: { en: 'Contracted Combinations (Yōon)', ko: '요음 조합 평가 (66조합)', de: 'Yōon-Kombinationen (66 Formen)' },
    description: {
      en: 'Tests single-mora contracted combinations (きゃ〜りょ / キャ〜リョ).',
      ko: '표준 요음 66조합의 정확한 읽기와 구분을 평가합니다.',
      de: 'Prüft einmorige Yōon-Kombinationen (きゃ〜りょ / キャ〜リョ).',
    },
    questionCount: 16,
  },
  {
    id: 'extended_katakana',
    title: { en: 'Extended Katakana (Modern Loanwords)', ko: '현대 확장 가타카나 평가', de: 'Erweiterte Katakana (Lehnwörter)' },
    description: {
      en: 'Tests the 14 essential modern combinations (ファ・ティ・シェ・ウィ・ヴァ etc.).',
      ko: '실생활 필수 확장 가타카나 14조합(ファ·ティ·シェ 등)을 평가합니다.',
      de: 'Prüft die 14 wichtigsten modernen Kombinationen (ファ・ティ・シェ・ウィ・ヴァ usw.).',
    },
    questionCount: 14,
  },
  {
    id: 'discrimination',
    title: { en: 'Visual Confusion Discrimination', ko: '혼동 문자 정밀 구별 평가', de: 'Verwechslungs-Unterscheidung' },
    description: {
      en: 'Targets classic look-alikes (シ/ツ, ソ/ン, ぬ/め, れ/ね/わ, る/ろ, ク/ケ/タ) across multiple fonts.',
      ko: 'シ/ツ, ソ/ン, ぬ/め, れ/ね/わ 등 대표 혼동 문자를 멀티 폰트로 평가합니다.',
      de: 'Trainiert klassische Doppelgänger (シ/ツ, ソ/ン, ぬ/め, れ/ね/わ, る/ろ, ク/ケ/タ) in mehreren Schriftarten.',
    },
    questionCount: 14,
  },
  {
    id: 'cross_script',
    title: { en: 'Cross-Script Correspondence', ko: '히라가나↔가타카나 교차 변환 평가', de: 'Hiragana↔Katakana-Zuordnung' },
    description: {
      en: 'Tests smooth switching between hiragana and katakana counterparts.',
      ko: '히라가나와 가타카나 대응 글자 간 전환 능력을 평가합니다.',
      de: 'Prüft den sicheren Wechsel zwischen Hiragana- und Katakana-Gegenstücken.',
    },
    questionCount: 14,
  },
  {
    id: 'listening',
    title: { en: 'Audio Listening Discrimination', ko: '듣기 발음 식별 평가', de: 'Hörverständnis-Test' },
    description: {
      en: 'Audio-only recognition excluding ambiguous merged forms (requires device Japanese voice).',
      ko: '소리만 듣고 가나를 구별하는 청해 평가입니다 (기기 일본어 음성 필요).',
      de: 'Reine Hörerkennung ohne mehrdeutige Formen (erfordert japanische Gerätestimme).',
    },
    questionCount: 12,
    requiresAudio: true,
  },
  {
    id: 'pronunciation_rules',
    title: { en: 'Mora, Sound Length & Particle Rules', ko: '모라·장음·촉음·조사 규칙 평가', de: 'Moren, Vokallänge & Partikelregeln' },
    description: {
      en: 'Evaluates mora counting, short vs. long vowels, small っ, and contextual particles.',
      ko: '모라 세기, 장단음, 촉음(っ), 문맥 조사 규칙 이해도를 평가합니다.',
      de: 'Prüft Morenzählen, kurze vs. lange Vokale, kleines っ und Kontextpartikel.',
    },
    questionCount: 12,
  },
  {
    id: 'word_reading',
    title: { en: 'Unfamiliar Word Decoding', ko: '미학습 단어 해독 평가', de: 'Unbekannte Wörter lesen' },
    description: {
      en: 'Tests genuine kana decoding on real Japanese words without romaji.',
      ko: '로마자 없이 실제 일본어 단어를 독립적으로 읽는 능력을 평가합니다.',
      de: 'Prüft echtes Kana-Dekodieren an japanischen Wörtern ohne Rōmaji.',
    },
    questionCount: 14,
  },
  {
    id: 'mixed_script',
    title: { en: 'Mixed-Script Reading Fluency', ko: '혼합 문자 읽기 유창성 평가', de: 'Gemischter Lesefluss' },
    description: {
      en: 'Reads natural hiragana + katakana phrases across sans, serif, and brush typography.',
      ko: '히라가나와 가타카나가 섞인 문장을 다양한 폰트로 읽습니다.',
      de: 'Lies natürliche Hiragana- und Katakana-Ausdrücke in Sans-, Serif- und Pinselschrift.',
    },
    questionCount: 12,
  },
  {
    id: 'complete_kana_academy',
    title: { en: 'Complete Kana Academy Readiness Check', ko: 'Kana Academy 종합 완성도 평가', de: 'Kana-Academy-Gesamtprüfung' },
    description: {
      en: 'Comprehensive transfer check across basic, modified, yōon, extended katakana, mora rules, and word decoding.',
      ko: '기본·탁음·요음·확장 가타카나·모라 규칙·단어 읽기를 아우르는 종합 평가입니다.',
      de: 'Umfassender Check über Grund-Kana, Dakuten, Yōon, erweiterte Katakana, Moren-Regeln und Wortlesen.',
    },
    questionCount: 24,
  },
];

export function generateAssessmentExercises(params: {
  scope: AssessmentScopeId;
  audioAvailable: boolean;
  weakKanaIds?: string[];
  seed?: number;
}): ExerciseItem[] {
  const { scope, audioAvailable, weakKanaIds, seed = Date.now() % 100000 } = params;
  const rng = createSeededRng(seed);
  const items: ExerciseItem[] = [];

  const markDiagnostic = (ex: ExerciseItem): ExerciseItem => ({
    ...ex,
    isDiagnostic: true,
    eligibleForFsrs: false, // Diagnostic assessments record separately unless learner explicitly turns on schedule sync
  });

  if (weakKanaIds && weakKanaIds.length > 0) {
    const pool = weakKanaIds.map((id) => KANA_BY_ID[id]).filter((k): k is KanaIdentity => Boolean(k));
    for (const k of shuffleSeeded(pool, rng)) {
      items.push(markDiagnostic(buildIndependentRetrievalExercise(k, `retest:${scope}`, rng, 'sans')));
    }
    return items;
  }

  switch (scope) {
    case 'placement': {
      const hiraSample = shuffleSeeded(BASIC_HIRAGANA, rng).slice(0, 4);
      const kataSample = shuffleSeeded(BASIC_KATAKANA, rng).slice(0, 4);
      const modSample = shuffleSeeded([...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA], rng).slice(0, 3);
      const yoonSample = shuffleSeeded([...YOON_HIRAGANA, ...YOON_KATAKANA], rng).slice(0, 2);
      const extSample = shuffleSeeded(ESSENTIAL_EXTENDED_KATAKANA, rng).slice(0, 2);
      for (const k of [...hiraSample, ...kataSample]) {
        items.push(markDiagnostic(buildIndependentRetrievalExercise(k, 'place', rng, 'sans')));
      }
      for (const k of [...modSample, ...yoonSample, ...extSample]) {
        items.push(markDiagnostic(buildRecognitionExercise(k, 'place', rng, 'sans', true)));
      }
      const w = shuffleSeeded(MIXED_SCRIPT_READINGS, rng)[0];
      if (w) items.push(markDiagnostic(buildWordReadingExercise(w, 'place', rng, 'sans', false)));
      return items;
    }
    case 'basic_hiragana': {
      const picked = shuffleSeeded(BASIC_HIRAGANA, rng).slice(0, 20);
      return picked.map((k, i) =>
        markDiagnostic(
          i < 10
            ? buildRecognitionExercise(k, scope, rng, i % 3 === 0 ? 'serif' : 'sans', true)
            : buildIndependentRetrievalExercise(k, scope, rng, 'sans')
        )
      );
    }
    case 'basic_katakana': {
      const picked = shuffleSeeded(BASIC_KATAKANA, rng).slice(0, 20);
      return picked.map((k, i) =>
        markDiagnostic(
          i < 10
            ? buildRecognitionExercise(k, scope, rng, i % 3 === 0 ? 'serif' : 'sans', true)
            : buildIndependentRetrievalExercise(k, scope, rng, 'sans')
        )
      );
    }
    case 'modified_kana': {
      const picked = shuffleSeeded([...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA], rng).slice(0, 16);
      return picked.map((k, i) =>
        markDiagnostic(
          i % 2 === 0
            ? buildRecognitionExercise(k, scope, rng, 'sans', true)
            : buildIndependentRetrievalExercise(k, scope, rng, 'sans')
        )
      );
    }
    case 'conventional_yoon': {
      const picked = shuffleSeeded([...YOON_HIRAGANA, ...YOON_KATAKANA], rng).slice(0, 16);
      return picked.map((k, i) =>
        markDiagnostic(
          i % 2 === 0
            ? buildRecognitionExercise(k, scope, rng, 'sans', false)
            : buildIndependentRetrievalExercise(k, scope, rng, 'sans')
        )
      );
    }
    case 'extended_katakana': {
      return shuffleSeeded(ESSENTIAL_EXTENDED_KATAKANA, rng).map((k, i) =>
        markDiagnostic(
          i % 2 === 0
            ? buildRecognitionExercise(k, scope, rng, 'sans', false)
            : buildIndependentRetrievalExercise(k, scope, rng, 'sans')
        )
      );
    }
    case 'discrimination': {
      const confIds = [
        'kata:shi', 'kata:tsu', 'kata:so', 'kata:n', 'hira:nu', 'hira:me',
        'hira:re', 'hira:ne', 'hira:wa', 'hira:ru', 'hira:ro', 'hira:ha', 'hira:ho', 'kata:ku', 'kata:ke', 'kata:ta',
      ];
      const pool = shuffleSeeded(confIds, rng)
        .slice(0, 14)
        .map((id) => KANA_BY_ID[id])
        .filter((k): k is KanaIdentity => Boolean(k));
      const fonts: ('sans' | 'serif' | 'brush')[] = ['sans', 'serif', 'brush'];
      return pool.map((k, i) => markDiagnostic(buildRecognitionExercise(k, scope, rng, fonts[i % 3], true)));
    }
    case 'cross_script': {
      const pool = shuffleSeeded([...BASIC_HIRAGANA, ...BASIC_KATAKANA], rng).slice(0, 14);
      return pool
        .map((k) => buildScriptCorrespondenceExercise(k, scope, rng))
        .filter((x): x is ExerciseItem => Boolean(x))
        .map(markDiagnostic);
    }
    case 'listening': {
      if (!audioAvailable) return [];
      const ambiguousAudioIds = new Set(['hira:wo', 'kata:wo', 'hira:di', 'hira:du', 'kata:di', 'kata:du']);
      const listeningPool = [...BASIC_HIRAGANA, ...BASIC_KATAKANA].filter((k) => !ambiguousAudioIds.has(k.id));
      const pool = shuffleSeeded(listeningPool, rng).slice(0, 12);
      return pool.map((k) => markDiagnostic(buildAudioRecognitionExercise(k, scope, rng)));
    }
    case 'pronunciation_rules': {
      const pool = shuffleSeeded(PRONUNCIATION_EXAMPLES, rng).slice(0, 12);
      return pool.map((w, i) =>
        markDiagnostic(
          i < 8 ? buildMoraCountExercise(w, scope, rng) : buildWordReadingExercise(w, scope, rng, 'sans', true)
        )
      );
    }
    case 'word_reading': {
      const pool = shuffleSeeded([...HIRAGANA_WORDS, ...KATAKANA_WORDS], rng).slice(0, 14);
      return pool.map((w, i) => markDiagnostic(buildWordReadingExercise(w, scope, rng, i % 2 === 0 ? 'sans' : 'serif', true)));
    }
    case 'mixed_script':
    case 'reading_fluency': {
      const pool = shuffleSeeded(MIXED_SCRIPT_READINGS, rng).slice(0, 12);
      const fonts: ('sans' | 'serif' | 'brush')[] = ['sans', 'serif', 'brush'];
      return pool.map((w, i) => markDiagnostic(buildWordReadingExercise(w, scope, rng, fonts[i % 3], false)));
    }
    case 'complete_kana_academy':
    default: {
      const hira = shuffleSeeded(BASIC_HIRAGANA, rng).slice(0, 5).map((k) => buildIndependentRetrievalExercise(k, scope, rng, 'sans'));
      const kata = shuffleSeeded(BASIC_KATAKANA, rng).slice(0, 5).map((k) => buildIndependentRetrievalExercise(k, scope, rng, 'serif'));
      const mod = shuffleSeeded([...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA], rng).slice(0, 4).map((k) => buildIndependentRetrievalExercise(k, scope, rng, 'sans'));
      const yoon = shuffleSeeded([...YOON_HIRAGANA, ...YOON_KATAKANA], rng).slice(0, 4).map((k) => buildIndependentRetrievalExercise(k, scope, rng, 'sans'));
      const ext = shuffleSeeded(ESSENTIAL_EXTENDED_KATAKANA, rng).slice(0, 2).map((k) => buildRecognitionExercise(k, scope, rng, 'sans', false));
      const mora = shuffleSeeded(PRONUNCIATION_EXAMPLES, rng).slice(0, 2).map((w) => buildMoraCountExercise(w, scope, rng));
      const words = shuffleSeeded(MIXED_SCRIPT_READINGS, rng).slice(0, 2).map((w) => buildWordReadingExercise(w, scope, rng, 'brush', false));
      return [...hira, ...kata, ...mod, ...yoon, ...ext, ...mora, ...words].map(markDiagnostic);
    }
  }
}

export interface ReadinessTierStatus {
  achieved: boolean;
  summary: LocalizedText;
  requirements: {
    label: LocalizedText;
    current: number;
    target: number;
    met: boolean;
  }[];
}

export interface ObjectiveReadinessReport {
  recognitionReadiness: ReadinessTierStatus;
  independentReadingReadiness: ReadinessTierStatus;
  retainedFluency: ReadinessTierStatus;
  unassessedCoreCount: number;
  weakKanaIds: string[];
  disclaimer: LocalizedText;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const SEVEN_DAYS_MS = 7 * ONE_DAY_MS;

/**
 * Evaluates objective 3-tier Kana Readiness strictly from genuine learner evidence (Section 42).
 * Never awards delayed retention before actual time has elapsed. Handwriting remains strictly optional.
 */
export function computeObjectiveReadiness(params: {
  targets: MemoryTargetState[];
  assessments: AssessmentRecord[];
  now: Date;
}): ObjectiveReadinessReport {
  const { targets, assessments } = params;

  const byKana = new Map<string, MemoryTargetState[]>();
  for (const t of targets) {
    if (t.skill === 'handwriting') continue; // Handwriting is optional and never gates reading readiness
    const list = byKana.get(t.kanaId) ?? [];
    list.push(t);
    byKana.set(t.kanaId, list);
  }

  const basicIds = [...BASIC_HIRAGANA, ...BASIC_KATAKANA].map((k) => k.id);
  const modIds = [...MODIFIED_HIRAGANA, ...MODIFIED_KATAKANA].map((k) => k.id);
  const yoonIds = [...YOON_HIRAGANA, ...YOON_KATAKANA].map((k) => k.id);
  const extEssentialIds = ESSENTIAL_EXTENDED_KATAKANA.map((k) => k.id);

  const countRecognized = (ids: string[]) =>
    ids.filter((id) => {
      const ts = byKana.get(id) ?? [];
      return ts.some((t) => t.assistedCorrectCount + t.independentCorrectCount >= 1);
    }).length;

  const countIndependent = (ids: string[]) =>
    ids.filter((id) => {
      const ts = byKana.get(id) ?? [];
      return ts.some((t) => t.independentCorrectCount >= 1);
    }).length;

  const countDelayedRetained = (ids: string[], minDelayMs: number) =>
    ids.filter((id) => {
      const ts = byKana.get(id) ?? [];
      return ts.some((t) => {
        if (!t.firstIndependentRecallAt || !t.lastIndependentRecallAt) return false;
        const delta =
          new Date(t.lastIndependentRecallAt).getTime() -
          new Date(t.firstIndependentRecallAt).getTime();
        return delta >= minDelayMs && t.independentCorrectCount >= 2;
      });
    }).length;

  const countMultiFont = (ids: string[]) =>
    ids.filter((id) => {
      const ts = byKana.get(id) ?? [];
      const fonts = new Set(ts.flatMap((t) => t.fontsRecognized));
      return fonts.size >= 2;
    }).length;

  const basicRecognized = countRecognized(basicIds);
  const basicIndependent = countIndependent(basicIds);
  const modIndependent = countIndependent(modIds);
  const yoonIndependent = countIndependent(yoonIds);
  const extCovered = countRecognized(extEssentialIds);
  const basicNextDay = countDelayedRetained(basicIds, ONE_DAY_MS);
  const basicWeekRetained = countDelayedRetained(basicIds, SEVEN_DAYS_MS);
  const basicMultiFont = countMultiFont(basicIds);

  const passedWordDecoding = assessments.some(
    (a) => (a.scope === 'word_reading' || a.scope === 'mixed_script' || a.scope === 'complete_kana_academy') && (a.accuracyPercent ?? 0) >= 85
  );
  const passedPronRules = assessments.some(
    (a) => a.scope === 'pronunciation_rules' && (a.accuracyPercent ?? 0) >= 85
  );

  const allCoreIds = [...basicIds, ...modIds, ...yoonIds];
  const unassessedCoreCount = allCoreIds.filter((id) => !(byKana.get(id)?.length)).length;
  const weakKanaIds = allCoreIds.filter((id) => {
    const ts = byKana.get(id) ?? [];
    const inc = ts.reduce((s, t) => s + t.incorrectCount, 0);
    const cor = ts.reduce((s, t) => s + t.independentCorrectCount, 0);
    return inc >= 2 && inc >= cor;
  });

  const recReqs = [
    { label: { en: 'Basic hiragana & katakana recognized (92 forms)', ko: '기본 히라가나·가타카나 인식 (92자)', de: 'Grund-Hiragana & -Katakana erkannt (92 Zeichen)' }, current: basicRecognized, target: 92, met: basicRecognized >= 92 },
    { label: { en: 'Modified kana recognized (50 forms)', ko: '탁음·반탁음 인식 (50자)', de: 'Modifizierte Kana erkannt (50 Zeichen)' }, current: countRecognized(modIds), target: 45, met: countRecognized(modIds) >= 45 },
    { label: { en: 'Conventional yōon recognized (66 combinations)', ko: '표준 요음 인식 (66조합)', de: 'Standard-Yōon erkannt (66 Kombinationen)' }, current: countRecognized(yoonIds), target: 55, met: countRecognized(yoonIds) >= 55 },
  ];

  const indReqs = [
    { label: { en: 'Independent recall of basic kana (≥83/92 = 90%)', ko: '기본 가나 독립 회상 (92자 중 83자 이상)', de: 'Freier Abruf der Grund-Kana (≥83/92 = 90%)' }, current: basicIndependent, target: 83, met: basicIndependent >= 83 },
    { label: { en: 'Modified & yōon independent recall', ko: '탁음·요음 독립 회상', de: 'Freier Abruf von Dakuten & Yōon' }, current: modIndependent + yoonIndependent, target: 90, met: modIndependent + yoonIndependent >= 90 },
    { label: { en: 'Essential extended katakana covered (14 forms)', ko: '필수 확장 가타카나 학습 (14조합)', de: 'Wichtige erweiterte Katakana abgedeckt (14 Formen)' }, current: extCovered, target: 12, met: extCovered >= 12 },
    { label: { en: 'Word decoding & pronunciation rules assessment (≥85%)', ko: '단어 해독 & 발음 규칙 평가 통과 (85% 이상)', de: 'Wortlesen- & Aussprache-Test bestanden (≥85%)' }, current: (passedWordDecoding ? 1 : 0) + (passedPronRules ? 1 : 0), target: 2, met: passedWordDecoding && passedPronRules },
  ];

  const retReqs = [
    { label: { en: 'Next-day delayed recall (≥24h elapsed)', ko: '익일 지연 회상 검증 (24시간 이상 경과)', de: 'Verzögerter Abruf am Folgetag (≥24 Std.)' }, current: basicNextDay, target: 80, met: basicNextDay >= 80 },
    { label: { en: 'Multi-day retained recall (≥7d elapsed)', ko: '장기 기억 유지 검증 (7일 이상 경과)', de: 'Langzeit-Abruf nach ≥7 Tagen' }, current: basicWeekRetained, target: 65, met: basicWeekRetained >= 65 },
    { label: { en: 'Multi-font recognition across ≥2 Japanese fonts', ko: '2종 이상 일본어 폰트 교차 인식', de: 'Schriftarten-Erkennung in ≥2 japanischen Fonts' }, current: basicMultiFont, target: 60, met: basicMultiFont >= 60 },
  ];

  return {
    recognitionReadiness: {
      achieved: recReqs.every((r) => r.met),
      summary: {
        en: 'Identify readings for all 92 basic kana plus modified & contracted forms.',
        ko: '기본 가나 92자와 탁음·요음의 발음을 안정적으로 식별할 수 있는 단계입니다.',
        de: 'Erkenne sicher die Lesungen aller 92 Grund-Kana sowie modifizierter und Yōon-Formen.',
      },
      requirements: recReqs,
    },
    independentReadingReadiness: {
      achieved: indReqs.every((r) => r.met),
      summary: {
        en: 'Decode unfamiliar kana words without romaji, including sound length & essential extended katakana.',
        ko: '로마자 없이 낯선 가나 단어, 장음·촉음, 필수 확장 가타카나를 독립적으로 읽는 단계입니다.',
        de: 'Lies unbekannte Kana-Wörter ohne Rōmaji, inkl. Vokallänge und wichtiger erweiterter Katakana.',
      },
      requirements: indReqs,
    },
    retainedFluency: {
      achieved: retReqs.every((r) => r.met),
      summary: {
        en: 'Demonstrate genuine delayed retention across days and visual generalization across fonts.',
        ko: '시간이 지난 뒤에도 기억을 유지하고 여러 서체에서 자연스럽게 읽는 단계입니다.',
        de: 'Zeige echtes Langzeit-Behalten über Tage hinweg sowie sicheres Lesen in mehreren Schriftarten.',
      },
      requirements: retReqs,
    },
    unassessedCoreCount,
    weakKanaIds,
    disclaimer: {
      en: 'Internal Kana Academy standards measure kana recognition, reading decoding, and sound foundations only—not JLPT, CEFR A1, or conversational Japanese proficiency. Handwriting is optional.',
      ko: '이 기준은 가나 인식·읽기 해독·발음 기초를 측정하는 자체 학습 지표이며 JLPT나 회화 숙달 인증이 아닙니다. 필기(손글씨)는 선택 사항입니다.',
      de: 'Diese internen Kana-Academy-Standards messen ausschließlich Kana-Erkennung, Lesedekodierung und Lautgrundlagen – kein JLPT-, GER-A1- oder Konversationsniveau. Handschrift ist optional.',
    },
  };
}
