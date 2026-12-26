import { validTypedClozeExamples } from "./typedCloze";
import type {
  ExampleSentence,
  KanjiEntry,
  LearningLanguageMode,
  LexicalEntry,
  UILanguage,
  VocabSense,
} from '../types/content';
import type { LearningProfile, MemoryTarget } from '../types/learner';
import type { ExerciseFamily, ExerciseHint, ExerciseItem } from '../types/study';
import { buildMemoryTargetId, getExerciseEvidenceDescriptor } from './evidence';
import { hasKanji, normalizeMeaning, normalizeUnicode, normalizeForSearch, toRomajiSafe } from './normalize';
import { selectRotatingExample } from './vocabRetention';

/**
 * Deterministic seeded PRNG (Mulberry32) for reproducible exercise generation & testing.
 */
export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleSeeded<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Returns ONLY verified/gradable Korean glosses for automatic grading (Defect #13 & #15).
 * Unverified English-mediated Korean glosses (koGradable === false) are never used in auto-grading.
 */
export function getGradableKoreanGlosses(sense: VocabSense | undefined): string[] {
  if (!sense) return [];
  if (sense.koGradable !== true || sense.senseKind==='reference-aggregate' || (sense.koQualityStatus && !['course-authored','curated-override'].includes(sense.koQualityStatus))) return [];
  return [...new Set([...(sense.ko || []), ...(sense.koAnswers??[])].map(value => value.trim()).filter(Boolean))];
}

export function formatSenseMeaning(
  entry: LexicalEntry,
  senseIndex: number,
  langMode: LearningLanguageMode,
  uiLang: UILanguage
): string {
  const sense = entry.senses[senseIndex];
  if (!sense) return '';
  const en = sense.en.slice(0, 2).join('; ');
  const verifiedKo = getGradableKoreanGlosses(sense);
  const ko = (verifiedKo.length ? (sense.ko.length ? sense.ko : verifiedKo) : []).slice(0, 2).join(', ');
  // UI language and answer language are independent. A German interface must
  // not silently replace the selected English/Korean learning mode.
  if (langMode === 'ko') return ko || en;
  if (langMode === 'en') return en || ko;
  if (langMode === 'ja' && sense.jaDef) return sense.jaDef;
  if (langMode === 'both') {
    if (ko && en) return uiLang === 'ko' ? `${ko} · ${en}` : `${en} · ${ko}`;
    return en || ko;
  }
  return uiLang === 'ko' ? ko || en : en || ko;
}

/**
 * Blanks the exact target occurrence(s) in an example sentence using verified targetSpans
 * (handles conjugated verb/adjective forms cleanly without leaking or breaking, Defect #19).
 */
export function blankExampleWithTargetSpans(
  example: ExampleSentence | undefined,
  entry: LexicalEntry,
  blankToken = '（　　　）'
): { blankedJa: string; didBlank: boolean } {
  if (!example) return { blankedJa: '', didBlank: false };
  const spans = example.targetSpans;
  if (Array.isArray(spans) && spans.length > 0) {
    const sorted = [...spans].sort((a, b) => b.start - a.start);
    let out = example.ja;
    let applied = false;
    for (const sp of sorted) {
      if (sp.start >= 0 && sp.end <= out.length && out.slice(sp.start, sp.end) === sp.surface) {
        out = out.slice(0, sp.start) + blankToken + out.slice(sp.end);
        applied = true;
      }
    }
    if (applied) return { blankedJa: out, didBlank: true };
  }
  if (example.ja.includes(entry.primaryForm)) {
    return { blankedJa: example.ja.replace(entry.primaryForm, blankToken), didBlank: true };
  }
  if (example.ja.includes(entry.primaryReading)) {
    return { blankedJa: example.ja.replace(entry.primaryReading, blankToken), didBlank: true };
  }
  return { blankedJa: example.ja, didBlank: false };
}

/**
 * Selects the exact ExerciseFamily matching a specific due Vocabulary MemoryTarget's ability,
 * learner profile, and available audio/cloze data (Fixes Defect #22 — no more idx % 4!).
 */
export function selectExerciseFamilyForVocabTarget(params: {
  target: MemoryTarget;
  entry: LexicalEntry;
  profile: LearningProfile;
  audioAvailable: boolean;
  seed?: number;
}): ExerciseFamily {
  const { target, entry, profile, audioAvailable, seed = 0 } = params;
  // Context cloze is recognition-only and cannot settle a due meaning target.

  switch (target.ability) {
    case 'vocab-production':
      return profile === 'conversation' && seed % 3 === 2 ? 'spoken-self-assess' : 'production-typed';
    case 'vocab-reading':
      // Require kanji or non-trivial reading; prefer typed active reading recall
      return target.directSuccessCount === 0 && seed % 2 === 0 ? 'reading-mc' : 'reading-typed';
    case 'vocab-listening':
      if (!audioAvailable) return 'meaning-mc';
      return target.directSuccessCount >= 2 || profile === 'production'
        ? 'listening-dictation'
        : 'listening-mc';
    case 'vocab-meaning':
    default:
      if (profile === 'production' || target.directSuccessCount >= 2) return 'meaning-typed';
      return 'meaning-mc';
  }
}

/**
 * Selects the exact ExerciseFamily matching a specific due Kanji MemoryTarget's ability.
 */
export function selectExerciseFamilyForKanjiTarget(params: {
  target: MemoryTarget;
  kanji: KanjiEntry;
  profile: LearningProfile;
  hanjaEnabled: boolean;
  seed?: number;
}): 'kanji-meaning-mc' | 'kanji-visual-mc' | 'kanji-component-mc' | 'kanji-recall-typed' | 'hanja-bridge-mc' {
  const { target, kanji, profile, hanjaEnabled, seed = 0 } = params;
  switch (target.ability) {
    case 'kanji-recognition':
      return 'kanji-visual-mc';
    case 'kanji-recall':
      return 'kanji-recall-typed';
    case 'kanji-meaning':
    default:
      if ((profile === 'hanja-focus' || hanjaEnabled) && kanji.koreanHangul.length > 0 && seed % 3 === 2) {
        return 'hanja-bridge-mc';
      }
      // Writing the character tests a different target from reading its meaning.
      return 'kanji-meaning-mc';
  }
}

function buildVocabHints(entry: LexicalEntry, senseIndex: number, family: ExerciseFamily, hanjaEnabled: boolean): ExerciseHint[] {
  const hints: ExerciseHint[] = [];
  const firstMora = entry.primaryReading.slice(0, 1);
  if (family === 'production-typed' || family === 'reading-typed' || family === 'listening-dictation') {
    hints.push({
      id: 'first-mora',
      labelEn: 'First kana',
      labelKo: '첫 글자(가나)',
      content: `${firstMora}… (${entry.primaryReading.length} kana)`,
      disclosesAnswer: false,
    });
  }
  if (entry.senses[senseIndex]?.pos?.length) {
    hints.push({
      id: 'pos',
      labelEn: 'Word class',
      labelKo: '품사 힌트',
      content: entry.senses[senseIndex].pos.slice(0, 2).join(', '),
      disclosesAnswer: false,
    });
  }
  const ex0 = entry.examples.find(e=>e.senseIndex===senseIndex && !e.referenceOnly);
  if (ex0) {
    const { blankedJa, didBlank } = blankExampleWithTargetSpans(ex0, entry, '＿＿');
    if (didBlank) {
      hints.push({
        id: 'context',
        labelEn: 'Context sentence',
        labelKo: '문맥 예문',
        content: blankedJa,
        disclosesAnswer: false,
      });
    }
  }
  if (hanjaEnabled && entry.hanjaLink?.koreanWord) {
    hints.push({
      id: 'hanja',
      labelEn: 'Hanja Bridge',
      labelKo: '한자 브리지',
      content: `${entry.hanjaLink.koreanWord} (${entry.hanjaLink.hanja || ''})`,
      disclosesAnswer: false,
    });
  }
  hints.push({
    id: 'full-reveal',
    labelEn: 'Reveal full form & reading',
    labelKo: '정답 형태·독음 보기',
    content: `${entry.primaryForm} (${entry.primaryReading})`,
    disclosesAnswer: true,
  });
  return hints;
}

// Sense-specific readings/forms must control both visible prompts and accepted answers.
function sensePresentation(source: LexicalEntry, senseIndex: number) {
  const sense = source.senses[senseIndex];
  if (!sense || sense.index !== senseIndex) throw new RangeError('Unknown lexical sense for '+source.id);
  const unique = (values: string[]) => [...new Set(values.filter(Boolean))];
  const allowedReadings = sense.appliesToKana?.length
    ? unique(sense.appliesToKana)
    : unique([source.primaryReading, ...(source.readingAlternatives ?? [])]);
  const readings = sense.teachingReading
    ? [sense.teachingReading]
    : unique([allowedReadings.includes(source.primaryReading) ? source.primaryReading : allowedReadings[0], ...allowedReadings]);
  const primaryReading = readings[0] ?? source.primaryReading;
  const isKana = /^[ぁ-ゖァ-ヺー・]+$/.test(source.primaryForm);
  const restrictedForms = sense.appliesToKanji ?? [];
  const primaryForm = sense.teachingForm ??
    (isKana && sense.appliesToKana?.length && !sense.appliesToKana.includes(source.primaryForm)
      ? primaryReading
      : !isKana && restrictedForms.length && !restrictedForms.includes(source.primaryForm)
        ? restrictedForms[0]
        : source.primaryForm);
  const forms = sense.teachingForm
    ? [sense.teachingForm]
    : restrictedForms.length
      ? unique([primaryForm, ...restrictedForms])
      : unique([primaryForm, ...source.kanji.filter(k => k === primaryForm || source.kanji.length === 1)]);
  return {
    entry: { ...source, instructionSense: senseIndex, primaryForm, primaryReading, readingAlternatives: readings.slice(1) },
    readings: unique([primaryReading, ...readings]),
    forms,
  };
}

type DistractorMode = 'meaning' | 'reading' | 'form';
function pickDistractors(
  target: LexicalEntry,
  pool: LexicalEntry[],
  count: number,
  rng: () => number,
  mode: DistractorMode,
  label: (entry: LexicalEntry) => string,
  targetAnswers: string[],
  eligible: (entry: LexicalEntry) => boolean = () => true,
): LexicalEntry[] {
  const key = mode === 'meaning' ? normalizeMeaning : normalizeForSearch;
  const targetSense = target.senses[target.instructionSense ?? 0];
  // Conservatively exclude synonyms even when formatting or capitalization differs.
  const targetEn = new Set(targetSense.en.map(normalizeMeaning));
  const targetKo = new Set(getGradableKoreanGlosses(targetSense).map(normalizeMeaning));
  const usedLabels = new Set([label(target), ...targetAnswers].map(key));
  const usedIds = new Set([target.id]);
  const actualTargetReading = normalizeForSearch(target.primaryReading);
  const candidates = pool.flatMap(raw => {
    if (raw.id === target.id) return [];
    const sense = raw.senses[raw.instructionSense ?? 0];
    if (!sense || sense.index !== (raw.instructionSense ?? 0) || !eligible(raw)) return [];
    const p = sensePresentation(raw, raw.instructionSense ?? 0).entry;
    if (normalizeUnicode(p.primaryForm) === normalizeUnicode(target.primaryForm) ||
        normalizeForSearch(p.primaryReading) === actualTargetReading) return [];
    if (sense.en.some(e => targetEn.has(normalizeMeaning(e)))) return [];
    if (getGradableKoreanGlosses(sense).some(k => targetKo.has(normalizeMeaning(k)))) return [];
    return [p];
  });
  const chosen: LexicalEntry[] = [];
  // Prefer same-level distractors but supplement from other levels if collisions reduce the pool.
  const ordered = [...shuffleSeeded(candidates.filter(p => p.level === target.level), rng),
                   ...shuffleSeeded(candidates.filter(p => p.level !== target.level), rng)];
  for (const p of ordered) {
    const labelKey = key(label(p));
    if (!labelKey || usedIds.has(p.id) || usedLabels.has(labelKey)) continue;
    usedIds.add(p.id);
    usedLabels.add(labelKey);
    chosen.push(p);
    if (chosen.length === count) break;
  }
  return chosen;
}

/**
 * Generates a concrete ExerciseItem from canonical vocabulary content.
 */
export function generateVocabExercise(params: {
  entry: LexicalEntry;
  pool: LexicalEntry[];
  family: ExerciseFamily;
  langMode: LearningLanguageMode;
  uiLang: UILanguage;
  hanjaEnabled: boolean;
  senseIndex?: number;
  revision?: number;
  seed?: number;
}): ExerciseItem {
  const { entry: source, pool, langMode, uiLang, hanjaEnabled, senseIndex = params.entry.instructionSense ?? 0, revision = 0, seed = Date.now() } = params;
  const rng = createSeededRng(seed);
  const sense = source.senses[senseIndex];
  if (!sense || sense.index!==senseIndex) throw new RangeError('Unknown lexical sense for '+source.id)
  const {entry, readings, forms} = sensePresentation(source, senseIndex);
  const instructionalKo = getGradableKoreanGlosses(sense);
  const effectiveMode = langMode === 'ko' && !instructionalKo.length ? 'en' : langMode;
  const allowedMeaningAnswerLanguages: ('en' | 'ko')[] =
    effectiveMode === 'ko' ? ['ko'] : effectiveMode === 'en' || !instructionalKo.length ? ['en'] : ['en', 'ko'];
  const answers = [...new Set(allowedMeaningAnswerLanguages.flatMap(language => language === 'ko' ? instructionalKo : sense.en))];
  const meaningDisplay = formatSenseMeaning(entry, senseIndex, effectiveMode, uiLang);
  const gradableKo = getGradableKoreanGlosses(sense);
  const koGradableWarning = !gradableKo.length;

  // Deterministically rotate verified Tatoeba examples across FSRS revisions
  const rotatingCloze = selectRotatingExample({
    entry,
    senseIndex,
    revision,
    seed: Math.floor(seed % 997),
    preferCloze: true,
  });
  const clozeEx =
    rotatingCloze.example?.senseIndex === senseIndex && rotatingCloze.example.clozeEligible ? rotatingCloze.example : undefined;
  const rotatingGeneral = selectRotatingExample({
    entry,
    senseIndex,
    revision,
    seed: Math.floor(seed % 997),
    preferCloze: false,
  });
  const ex0 = rotatingGeneral.example?.senseIndex === senseIndex ? rotatingGeneral.example : undefined;

  // New exact-source-form context reconstruction, using a single validated
  // occurrence only; no generated answer or claim of exhaustive alternatives.
  if (params.family === 'sentence-cloze-typed') {
    const valid=validTypedClozeExamples(entry,senseIndex);
    const example=valid.length?valid[Math.abs(seed)%valid.length]:undefined;
    if(example){
      const span=example.targetSpans![0];
      const blanked=example.ja.slice(0,span.start)+'＿＿'+example.ja.slice(span.end);
      const instruction=uiLang==='ko'?'원문의 빈칸을 일본어로 입력하세요':uiLang==='de'?'Ergänze die Lücke mit der japanischen Originalform':'Type the missing Japanese form from the source sentence';
      const translation=uiLang==='ko'?example.ko||example.en:uiLang==='de'?example.de||example.en:example.en;
      return {
        id:`ex-typed-cloze-${entry.id}-s${senseIndex}-${seed}`,
        family:'sentence-cloze-typed',evidenceClass:'production',entityType:'lexeme',entityId:entry.id,senseIndex,
        testedAbility:'vocab-production',evaluationMode:'japanese-word',scheduledEligible:false,
        promptMain:blanked,promptSub:[instruction,translation].filter(Boolean).join(' · '),
        promptAudioText:example.ja,expectedAnswers:[span.surface],acceptedKanjiAnswers:[span.surface],
        hints:[{id:'full-reveal',labelEn:'Reveal source form',labelKo:'원문 형태 보기',content:span.surface,disclosesAnswer:true}],
        explanationEn:`${example.ja} — ${example.en??''} · Source form: ${span.surface}. Other natural completions may be possible.`,
        explanationKo:`${example.ja} — ${example.ko||example.en||''} · 원문 형태: ${span.surface}. 다른 자연스러운 답도 가능할 수 있습니다.`
      };
    }
  }
  // If sentence-cloze was requested but no clean clozeEligible example exists, fall back cleanly to meaning-mc!
  let family: ExerciseFamily =
    params.family === 'sentence-cloze-typed' ? 'meaning-typed' : params.family === 'sentence-cloze' && !clozeEx ? 'meaning-mc' : params.family;
  let distractors: LexicalEntry[] = [];
  if (family === 'meaning-mc' || family === 'listening-mc') {
    distractors = pickDistractors(entry, pool, 3, rng, 'meaning',
      d => formatSenseMeaning(d, d.instructionSense ?? 0, effectiveMode, uiLang),
      answers,
      d => effectiveMode !== 'ko' || getGradableKoreanGlosses(d.senses[d.instructionSense ?? 0]).length > 0);
    // A single correct choice is not a meaningful graded multiple-choice question.
    if (!distractors.length) family = family === 'listening-mc' ? 'listening-dictation' : 'meaning-typed';
  } else if (family === 'reading-mc') {
    distractors = pickDistractors(entry, pool, 3, rng, 'reading', d => d.primaryReading, readings);
    if (!distractors.length) family = 'reading-typed';
  } else if (family === 'sentence-cloze') {
    distractors = pickDistractors(entry, pool, 3, rng, 'form', d => d.primaryForm, [...forms, ...readings, ...(clozeEx?.targetSpans ?? []).map(span => span.surface)]);
    if (!distractors.length || !blankExampleWithTargetSpans(clozeEx, entry).didBlank) family = 'meaning-typed';
  }

  const descriptor = getExerciseEvidenceDescriptor(family);
  const hints = buildVocabHints(entry, senseIndex, family, hanjaEnabled);

  const baseExplanationEn = `${entry.primaryForm} (${entry.primaryReading} · ${toRomajiSafe(entry.primaryReading)}) — ${sense.en.slice(0, 3).join('; ')}`;
  const koPart = instructionalKo.length ? sense.ko.slice(0,3).join(', ') : 'EN · '+sense.en.slice(0,2).join('; ');
  const baseExplanationKo = `${entry.primaryForm} (${entry.primaryReading}) — ${koPart}`;

  if (family === 'vocab-discover') {
    return {
      id: `ex-disc-${entry.id}-s${senseIndex}-${seed}`,
      family: 'vocab-discover',
      evidenceClass: descriptor.evidenceClass,
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: 'vocab-meaning',
      evaluationMode: 'exposure',
      scheduledEligible: false,
      promptMain: entry.primaryForm,
      promptSub: [entry.primaryReading,...(entry.readingAlternatives??[])].join(' / '),
      promptContextJa: ex0?.ja,
      promptContextTranslation: uiLang === 'ko' ? ex0?.ko || ex0?.en : uiLang==='de' ? ex0?.de || ex0?.en : ex0?.en,
      promptAudioText: entry.primaryForm,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: [meaningDisplay],
      hints: [],
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
      relatedKanji: entry.constituentKanji,
      hanjaHint: entry.hanjaLink?.koreanWord ? `${entry.hanjaLink.koreanWord} (${entry.hanjaLink.hanja})` : undefined,
      koGradableWarning,
    };
  }

  if (family === 'meaning-mc' || family === 'listening-mc') {
    const options = shuffleSeeded(
      [
        { id: entry.id, label: meaningDisplay, entityId: entry.id },
        ...distractors.map((d) => ({
          id: d.id,
          label: formatSenseMeaning(d, d.instructionSense??0, effectiveMode, uiLang),
          entityId: d.id,
        })),
      ],
      rng
    );
    const isListening = family === 'listening-mc';
    const ability = isListening ? 'vocab-listening' : 'vocab-meaning';
    return {
      id: `ex-${family}-${entry.id}-s${senseIndex}-${seed}`,
      family,
      evidenceClass: descriptor.evidenceClass,
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: ability,
      evaluationMode: 'multiple-choice',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('lexeme', entry.id, ability, senseIndex),
      promptMain: isListening ? '🔊' : entry.primaryForm,
      promptSub: isListening ? undefined : entry.primaryForm !== entry.primaryReading ? entry.primaryReading : undefined,
      promptContextJa: isListening ? undefined : ex0?.ja,
      promptAudioText: entry.primaryForm,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: answers,
      options,
      correctOptionId: entry.id,
      hints,
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
      relatedKanji: entry.constituentKanji,
      koGradableWarning,
    };
  }

  if (family === 'meaning-typed') {
    // Only grade against English + VERIFIED gradable Korean glosses (Defect #13 & #15)
    return {
      id: `ex-mt-${entry.id}-s${senseIndex}-${seed}`,
      family: 'meaning-typed',
      evidenceClass: descriptor.evidenceClass,
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: 'vocab-meaning',
      evaluationMode: 'bilingual-meaning',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-meaning', senseIndex),
      promptMain: entry.primaryForm,
      promptSub: [entry.primaryForm !== entry.primaryReading ? entry.primaryReading : '',langMode==='ko' && koGradableWarning ? (uiLang==='ko' ? '영어로 답하세요 · 한국어는 참고용' : uiLang==='de' ? 'Antworte auf Englisch · Koreanisch nur zur Orientierung' : 'Answer in English · Korean is reference only') : ''].filter(Boolean).join(' · ') || undefined,
      promptContextJa: ex0?.ja,
      promptAudioText: entry.primaryForm,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: answers,
      allowedMeaningAnswerLanguages,
      hints,
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
      relatedKanji: entry.constituentKanji,
      koGradableWarning,
    };
  }

  if (family === 'reading-typed' || family === 'reading-mc') {
    if (family === 'reading-mc') {
      const options = shuffleSeeded(
        [
          { id: entry.id, label: entry.primaryReading, entityId: entry.id },
          ...distractors.map((d) => ({ id: d.id, label: d.primaryReading, entityId: d.id })),
        ],
        rng
      );
      return {
        id: `ex-rmc-${entry.id}-s${senseIndex}-${seed}`,
        family: 'reading-mc',
        evidenceClass: descriptor.evidenceClass,
        entityType: 'lexeme',
        entityId: entry.id,
        senseIndex,
        testedAbility: 'vocab-reading',
        evaluationMode: 'multiple-choice',
        scheduledEligible: true,
        targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-reading', senseIndex),
        promptMain: entry.primaryForm,
        promptSub: meaningDisplay,
        promptAudioText: entry.primaryForm,
        promptAudioReading: entry.primaryReading,
        expectedAnswers: readings,
        acceptedReadingAnswers: readings,
        options,
        correctOptionId: entry.id,
        hints,
        explanationEn: baseExplanationEn,
        explanationKo: baseExplanationKo,
        relatedKanji: entry.constituentKanji,
      };
    }

    return {
      id: `ex-rt-${entry.id}-s${senseIndex}-${seed}`,
      family: 'reading-typed',
      evidenceClass: descriptor.evidenceClass,
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: 'vocab-reading',
      evaluationMode: 'japanese-reading',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-reading', senseIndex),
      promptMain: entry.primaryForm,
      promptSub: meaningDisplay,
      promptContextJa: ex0?.ja,
      promptAudioText: entry.primaryForm,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: readings,
      acceptedReadingAnswers: readings,
      hints,
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
      relatedKanji: entry.constituentKanji,
    };
  }

  if (family === 'sentence-cloze' && clozeEx) {
    const { blankedJa } = blankExampleWithTargetSpans(clozeEx, entry, '（　　　）');
    const options = shuffleSeeded(
      [
        { id: entry.id, label: (clozeEx.targetSpans ?? []).map(span => span.surface).join(' / ') || entry.primaryForm, subLabel: entry.primaryReading, entityId: entry.id },
        ...distractors.map((d) => ({ id: d.id, label: d.primaryForm, subLabel: d.primaryReading, entityId: d.id })),
      ],
      rng
    );
    return {
      id: `ex-cloze-${entry.id}-s${senseIndex}-${seed}`,
      family: 'sentence-cloze',
      evidenceClass: 'recognition',
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: 'vocab-meaning',
      evaluationMode: 'multiple-choice',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-meaning', senseIndex),
      promptMain: blankedJa,
      promptSub: uiLang === 'ko' ? clozeEx.ko || clozeEx.en || meaningDisplay : uiLang === 'de' ? clozeEx.de || clozeEx.en || meaningDisplay : clozeEx.en || meaningDisplay,
      promptAudioText: clozeEx.ja,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: [(clozeEx.targetSpans ?? []).map(span => span.surface).join(' / ') || entry.primaryForm],
      options,
      correctOptionId: entry.id,
      hints,
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
      relatedKanji: entry.constituentKanji,
    };
  }

  if (family === 'listening-dictation') {
    return {
      id: `ex-ldict-${entry.id}-s${senseIndex}-${seed}`,
      family: 'listening-dictation',
      evidenceClass: descriptor.evidenceClass,
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: 'vocab-listening',
      evaluationMode: 'japanese-word',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-listening', senseIndex),
      promptMain: '🔊',
      promptSub: meaningDisplay,
      promptAudioText: entry.primaryForm,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: [...forms, ...readings],
      acceptedKanjiAnswers: forms,
      acceptedReadingAnswers: readings,
      hints,
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
    };
  }

  if (family === 'spoken-self-assess') {
    const blanked = ex0 ? blankExampleWithTargetSpans(ex0, entry, '＿＿') : { blankedJa: '', didBlank: false };
    return {
      id: `ex-spoken-${entry.id}-s${senseIndex}-${seed}`,
      family: 'spoken-self-assess',
      evidenceClass: descriptor.evidenceClass,
      entityType: 'lexeme',
      entityId: entry.id,
      senseIndex,
      testedAbility: 'vocab-production',
      evaluationMode: 'self-assessment',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-production', senseIndex),
      promptMain: meaningDisplay,
      promptSub: entry.transitivity ? `${entry.transitivity}` : sense.pos[0],
      promptContextJa: blanked.didBlank ? blanked.blankedJa : undefined,
      promptAudioText: entry.primaryForm,
      promptAudioReading: entry.primaryReading,
      expectedAnswers: [entry.primaryForm, entry.primaryReading],
      hints,
      explanationEn: baseExplanationEn,
      explanationKo: baseExplanationKo,
    };
  }

  // Default: Active Japanese Production (Typed, dictionary form)
  const isVerb = Boolean(sense.teachingForm?.endsWith('する') || sense.pos.some(p => /^v(?:1|2|4|5|k|s-i|s-s|z)/.test(p)));
  const disambig = [
    entry.transitivity ? `${entry.transitivity}` : null,
    entry.register && entry.register !== 'neutral' ? entry.register : null,
    sense.pos[0] || null,
  ]
    .filter(Boolean)
    .join(' · ');

  const blanked = ex0 ? blankExampleWithTargetSpans(ex0, entry, '＿＿') : { blankedJa: '', didBlank: false };

  return {
    id: `ex-prod-${entry.id}-s${senseIndex}-${seed}`,
    family: 'production-typed',
    evidenceClass: 'production',
    entityType: 'lexeme',
    entityId: entry.id,
    senseIndex,
    testedAbility: 'vocab-production',
    evaluationMode: isVerb ? 'japanese-dictionary-form' : 'japanese-word',
    scheduledEligible: true,
    targetId: buildMemoryTargetId('lexeme', entry.id, 'vocab-production', senseIndex),
    promptMain: meaningDisplay,
    promptSub: disambig || undefined,
    promptContextJa: blanked.didBlank ? blanked.blankedJa : undefined,
    promptAudioText: entry.primaryForm,
    promptAudioReading: entry.primaryReading,
    expectedAnswers: [...forms, ...readings],
    acceptedKanjiAnswers: forms,
    acceptedReadingAnswers: readings,
    dictionaryFormRequired: isVerb,
    hints,
    explanationEn: baseExplanationEn,
    explanationKo: baseExplanationKo,
    relatedKanji: entry.constituentKanji,
    hanjaHint: entry.hanjaLink?.koreanWord ? `${entry.hanjaLink.koreanWord} (${entry.hanjaLink.hanja})` : undefined,
  };
}

/**
 * Generates an independent Kanji Academy exercise.
 */
export function generateKanjiExercise(params: {
  kanji: KanjiEntry;
  pool: KanjiEntry[];
  family: 'kanji-meaning-mc' | 'kanji-visual-mc' | 'kanji-component-mc' | 'kanji-recall-typed' | 'hanja-bridge-mc';
  uiLang: UILanguage;
  seed?: number;
}): ExerciseItem {
  const { kanji, pool, family, uiLang, seed = Date.now() } = params;
  const rng = createSeededRng(seed);
  const meaningEn = kanji.meaningsEn.slice(0, 2).join(', ');
  const meaningKo = kanji.meaningsKo.slice(0, 2).join(', ');
  const meaningDisp = uiLang === 'ko' && meaningKo ? `${meaningKo} (${meaningEn})` : meaningEn;
  const normKanjiAnswer = (v:string) => v.normalize('NFKC').toLowerCase().replace(/[\s、,;·・]+/g,' ').trim();
  const meaningKeys = (p:KanjiEntry) => new Set([...p.meaningsEn,...p.meaningsKo].flatMap(x=>[x,...x.split(/[,;、]/)]).map(normKanjiAnswer).filter(Boolean));
  const ownMeaningKeys = meaningKeys(kanji);
  const overlapsMeaning = (p:KanjiEntry) => [...meaningKeys(p)].some(x=>ownMeaningKeys.has(x));
  const uniqueBy = (entries:KanjiEntry[], label:(p:KanjiEntry)=>string, excluded:string[]) => {
    const seen=new Set(excluded.map(normKanjiAnswer));
    return entries.filter(p=>{const key=normKanjiAnswer(label(p));if(!key||seen.has(key))return false;seen.add(key);return true;});
  };

  const baseExpEn = `${kanji.literal} — ${meaningEn} | On: ${kanji.onYomi.slice(0, 3).join('・') || '—'} | Kun: ${kanji.kunYomi.slice(0, 3).join('・') || '—'}`;
  const baseExpKo = `${kanji.literal} — ${meaningKo || meaningEn} | 음독: ${kanji.onYomi.slice(0, 3).join('・') || '—'} | 훈독: ${kanji.kunYomi.slice(0, 3).join('・') || '—'}${kanji.koreanHangul.length ? ` | 한국 한자음: ${kanji.koreanHangul.join(', ')}` : ''}`;

  if (family === 'kanji-visual-mc') {
    const similarObjs = kanji.similarKanji
      .map((lit) => pool.find((p) => p.literal === lit))
      .filter((x): x is KanjiEntry => Boolean(x));
    const others = shuffleSeeded(
      pool.filter((p) => p.literal !== kanji.literal && !similarObjs.some((s) => s.literal === p.literal)),
      rng
    );
    const distractors = uniqueBy([...similarObjs, ...others].filter(p => !overlapsMeaning(p)), p=>p.literal,[kanji.literal]).slice(0, 3);
    const options = shuffleSeeded(
      [
        { id: kanji.id, label: kanji.literal, entityId: kanji.id },
        ...distractors.map((d) => ({ id: d.id, label: d.literal, entityId: d.id })),
      ],
      rng
    );
    return {
      id: `ex-kvis-${kanji.id}-${seed}`,
      family: 'kanji-visual-mc',
      evidenceClass: 'recognition',
      entityType: 'kanji',
      entityId: kanji.id,
      testedAbility: 'kanji-recognition',
      evaluationMode: 'multiple-choice',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('kanji', kanji.id, 'kanji-recognition'),
      promptMain: meaningDisp,
      promptSub: kanji.onYomi[0] ? `On: ${kanji.onYomi[0]}` : undefined,
      expectedAnswers: [kanji.literal],
      options,
      correctOptionId: kanji.id,
      hints: [
        {
          id: 'strokes',
          labelEn: 'Stroke count',
          labelKo: '획수 힌트',
          content: `${kanji.strokes} strokes`,
          disclosesAnswer: false,
        },
      ],
      explanationEn: baseExpEn,
      explanationKo: baseExpKo,
    };
  }

  if (family === 'hanja-bridge-mc' && kanji.koreanHangul.length > 0) {
    const distractors = uniqueBy(shuffleSeeded(
      pool.filter(p => p.literal !== kanji.literal && p.koreanHangul.length > 0 &&
        !p.koreanHangul.some(h=>kanji.koreanHangul.includes(h))),
      rng
    ), p=>p.koreanHangul[0],kanji.koreanHangul).slice(0, 3);
    const options = shuffleSeeded(
      [
        { id: kanji.id, label: `${kanji.koreanHangul[0]}${kanji.koreanHanjaTraditional ? ` (${kanji.koreanHanjaTraditional})` : ''}`, entityId: kanji.id },
        ...distractors.map((d) => ({
          id: d.id,
          label: `${d.koreanHangul[0]}${d.koreanHanjaTraditional ? ` (${d.koreanHanjaTraditional})` : ''}`,
          entityId: d.id,
        })),
      ],
      rng
    );
    return {
      id: `ex-khanja-${kanji.id}-${seed}`,
      family: 'hanja-bridge-mc',
      evidenceClass: 'recognition',
      entityType: 'kanji',
      entityId: kanji.id,
      testedAbility: 'kanji-meaning',
      evaluationMode: 'multiple-choice',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('kanji', kanji.id, 'kanji-meaning'),
      promptMain: kanji.literal,
      promptSub: meaningDisp,
      expectedAnswers: kanji.koreanHangul,
      options,
      correctOptionId: kanji.id,
      hints: [
        {
          id: 'onyomi',
          labelEn: "Japanese on'yomi clue",
          labelKo: '일본어 음독 단서',
          content: kanji.onYomi.slice(0, 2).join('・') || '—',
          disclosesAnswer: false,
        },
      ],
      explanationEn: baseExpEn,
      explanationKo: baseExpKo,
    };
  }

  if (family === 'kanji-recall-typed') {
    return {
      id: `ex-krec-${kanji.id}-${seed}`,
      family: 'kanji-recall-typed',
      evidenceClass: 'active-recall',
      entityType: 'kanji',
      entityId: kanji.id,
      testedAbility: 'kanji-recall',
      evaluationMode: 'bilingual-meaning',
      scheduledEligible: true,
      targetId: buildMemoryTargetId('kanji', kanji.id, 'kanji-recall'),
      promptMain: kanji.literal,
      promptSub: kanji.onYomi.length ? `On: ${kanji.onYomi.slice(0, 2).join('・')}` : undefined,
      expectedAnswers: [...kanji.meaningsEn, ...kanji.meaningsKo],
      hints: [
        {
          id: 'components',
          labelEn: 'Visible components',
          labelKo: '구성 요소',
          content: kanji.components.join(' + ') || `${kanji.strokes} strokes`,
          disclosesAnswer: false,
        },
      ],
      explanationEn: baseExpEn,
      explanationKo: baseExpKo,
    };
  }

  // Default: kanji-meaning-mc
  const kanjiLabel = (p:KanjiEntry) => uiLang === 'ko' && p.meaningsKo[0] ? `${p.meaningsKo[0]} (${p.meaningsEn[0]})` : p.meaningsEn.slice(0, 2).join(', ');
  const distractors = uniqueBy(shuffleSeeded(
    pool.filter(p=>p.literal!==kanji.literal && !overlapsMeaning(p)),rng
  ),kanjiLabel,[meaningDisp]).slice(0,3);
  const options = shuffleSeeded(
    [
      { id: kanji.id, label: meaningDisp, entityId: kanji.id },
      ...distractors.map((d) => ({
        id: d.id,
        label: kanjiLabel(d),
        entityId: d.id,
      })),
    ],
    rng
  );

  return {
    id: `ex-kmc-${kanji.id}-${seed}`,
    family: 'kanji-meaning-mc',
    evidenceClass: 'recognition',
    entityType: 'kanji',
    entityId: kanji.id,
    testedAbility: 'kanji-meaning',
    evaluationMode: 'multiple-choice',
    scheduledEligible: true,
    targetId: buildMemoryTargetId('kanji', kanji.id, 'kanji-meaning'),
    promptMain: kanji.literal,
    promptSub: hasKanji(kanji.literal) && kanji.strokes ? `${kanji.strokes} strokes` : undefined,
    expectedAnswers: [...kanji.meaningsEn, ...kanji.meaningsKo],
    options,
    correctOptionId: kanji.id,
    hints: [
      {
        id: 'readings',
        labelEn: 'Readings',
        labelKo: '음독·훈독',
        content: [...kanji.onYomi.slice(0, 2), ...kanji.kunYomi.slice(0, 2)].join('・') || '—',
        disclosesAnswer: false,
      },
    ],
    explanationEn: baseExpEn,
    explanationKo: baseExpKo,
  };
}
