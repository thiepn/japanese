import { ALL_CORPUS_ITEMS, HIRAGANA_WORDS, KATAKANA_WORDS, MIXED_SCRIPT_READINGS, PRACTICAL_CHALLENGES, PRONUNCIATION_EXAMPLES } from '../data/corpus';
import {
  ALL_KANA_INVENTORY,
  BASIC_HIRAGANA,
  BASIC_KATAKANA,
  KANA_BY_ID,
} from '../data/kanaInventory';
import type {
  ExampleWord,
  ExerciseItem,
  JapaneseFontStyle,
  KanaIdentity,
} from '../domain/types';
import { segmentMorae } from './mora';

/** Deterministic seeded PRNG (Mulberry32) for reproducible testing and varied distractor ordering */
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

export function shuffleSeeded<T>(arr: readonly T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Picks unambiguous distractors from the same category/script, ensuring:
 * - No duplicate soundId (so merged じ/ぢ or お/を never create two right answers!)
 * - Prefer visually confusing pairs when discrimination=true
 */
function pickDistractors(
  target: KanaIdentity,
  count: number,
  rng: () => number,
  preferConfused = false
): KanaIdentity[] {
  const chosen: KanaIdentity[] = [];
  const usedSounds = new Set<string>([target.soundId]);
  const usedRomaji = new Set<string>([target.romaji.toLowerCase()]);
  const usedIds = new Set<string>([target.id]);

  const canUse = (cand: KanaIdentity | undefined): cand is KanaIdentity =>
    Boolean(
      cand &&
        !usedIds.has(cand.id) &&
        !usedSounds.has(cand.soundId) &&
        !usedRomaji.has(cand.romaji.toLowerCase())
    );

  const accept = (cand: KanaIdentity) => {
    chosen.push(cand);
    usedIds.add(cand.id);
    usedSounds.add(cand.soundId);
    usedRomaji.add(cand.romaji.toLowerCase());
  };

  if (preferConfused && target.confusedWith.length > 0) {
    for (const cid of shuffleSeeded(target.confusedWith, rng)) {
      if (chosen.length >= count) break;
      const cand = KANA_BY_ID[cid];
      if (canUse(cand)) accept(cand);
    }
  }

  const sameCatPool = ALL_KANA_INVENTORY.filter((k) => k.category === target.category);
  for (const cand of shuffleSeeded(sameCatPool, rng)) {
    if (chosen.length >= count) break;
    if (canUse(cand)) accept(cand);
  }

  // Fallback to same script basic forms if category is small
  if (chosen.length < count) {
    const fallback = target.script === 'katakana' ? BASIC_KATAKANA : BASIC_HIRAGANA;
    for (const cand of shuffleSeeded(fallback, rng)) {
      if (chosen.length >= count) break;
      if (canUse(cand)) accept(cand);
    }
  }

  return chosen;
}

export function buildDiscoveryExercise(kana: KanaIdentity, idPrefix: string): ExerciseItem {
  return {
    id: `${idPrefix}:disc:${kana.id}`,
    family: 'discovery',
    skill: 'recognition',
    kanaId: kana.id,
    answerInterface: 'discovery_ack',
    promptType: 'kana',
    promptMain: kana.char,
    promptSub: {
      en: `Read as "${kana.romaji}" — listen, inspect the stroke shape, and notice the example word.`,
      ko: `"${kana.romaji}"로 읽습니다 — 소리를 듣고 글자 모양과 예문 단어를 익혀 보세요.`,
      de: `Wird „${kana.romaji}“ gelesen — höre zu, sieh dir die Strichform an und beachte das Beispielwort.`,
    },
    audioText: kana.sampleWord ? kana.sampleWord.kana : kana.char,
    expectedAnswers: [kana.romaji],
    fontStyle: 'sans',
    eligibleForFsrs: false,
    establishesIndependentRetrieval: false,
    hints: [kana.mnemonic],
    explanation: kana.pronunciationNote,
  };
}

export function buildRecognitionExercise(
  kana: KanaIdentity,
  idPrefix: string,
  rng: () => number,
  fontStyle: JapaneseFontStyle = 'sans',
  preferConfused = false
): ExerciseItem {
  const distractors = pickDistractors(kana, 3, rng, preferConfused);
  const options = shuffleSeeded([kana, ...distractors], rng).map((k) => ({
    id: k.id,
    label: k.romaji,
    subLabel: k.hangulCue,
    kanaId: k.id,
  }));

  const scriptDe = kana.script === 'hiragana' ? 'Hiragana' : kana.script === 'katakana' ? 'Katakana' : 'Symbol';

  return {
    id: `${idPrefix}:rec:${kana.id}:${Math.floor(rng() * 1e6)}`,
    family: preferConfused ? 'character_discrimination' : 'character_recognition',
    skill: 'recognition',
    kanaId: kana.id,
    answerInterface: 'multiple_choice',
    promptType: 'kana',
    promptMain: kana.char,
    promptSub: {
      en: 'Select the matching reading for this kana.',
      ko: '이 가나에 맞는 발음을 선택하세요.',
      de: 'Wähle die passende Lesung für dieses Kana.',
    },
    audioText: kana.char,
    options,
    expectedAnswers: [kana.romaji, ...kana.aliases],
    fontStyle,
    eligibleForFsrs: true,
    establishesIndependentRetrieval: false, // Multiple choice recognition != independent production
    hints: [
      {
        en: `Row family: ${kana.row.toUpperCase()}-row (${kana.script}).`,
        ko: `행 분류: ${kana.row.toUpperCase()}행 (${kana.script === 'hiragana' ? '히라가나' : '가타카나'}).`,
        de: `Reihe: ${kana.row.toUpperCase()}-Reihe (${scriptDe}).`,
      },
      kana.mnemonic,
      kana.pronunciationNote,
    ],
    explanation: kana.pronunciationNote,
  };
}

export function buildIndependentRetrievalExercise(
  kana: KanaIdentity,
  idPrefix: string,
  rng: () => number,
  fontStyle: JapaneseFontStyle = 'sans'
): ExerciseItem {
  return {
    id: `${idPrefix}:ret:${kana.id}:${Math.floor(rng() * 1e6)}`,
    family: 'independent_retrieval',
    skill: 'character_to_sound',
    kanaId: kana.id,
    answerInterface: 'typed_input',
    promptType: 'kana',
    promptMain: kana.char,
    promptSub: {
      en: 'Type the romanization (e.g. "ka", "shi") from memory without peeking.',
      ko: '보기를 보지 않고 이 가나의 로마자 발음(예: ka, shi)을 직접 입력하세요.',
      de: 'Tippe die Rōmaji-Lesung (z. B. „ka“, „shi“) frei aus dem Gedächtnis ein.',
    },
    audioText: kana.char,
    expectedAnswers: [kana.romaji, ...kana.aliases],
    fontStyle,
    eligibleForFsrs: true,
    establishesIndependentRetrieval: true,
    hints: [
      {
        en: `Starts with "${kana.romaji[0]}" (${kana.row.toUpperCase()}-row).`,
        ko: `"${kana.romaji[0]}"(으)로 시작하는 ${kana.row.toUpperCase()}행 글자입니다.`,
        de: `Beginnt mit „${kana.romaji[0]}“ (${kana.row.toUpperCase()}-Reihe).`,
      },
      kana.mnemonic,
      {
        en: kana.pronunciationNote.en,
        ko: `참고 발음 힌트(근사치): ${kana.hangulCue}`,
        de: kana.pronunciationNote.de ?? kana.pronunciationNote.en,
      },
    ],
    explanation: kana.pronunciationNote,
  };
}

export function buildSoundToScriptExercise(
  kana: KanaIdentity,
  idPrefix: string,
  rng: () => number,
  mode: 'multiple_choice' | 'typed_input' = 'multiple_choice'
): ExerciseItem {
  const distractors = pickDistractors(kana, 3, rng, true);
  const options = shuffleSeeded([kana, ...distractors], rng).map((k) => ({
    id: k.id,
    label: k.char,
    kanaId: k.id,
  }));

  const scriptLabelEn = kana.script === 'hiragana' ? 'Hiragana' : 'Katakana';
  const scriptLabelKo = kana.script === 'hiragana' ? '히라가나' : '가타카나';
  const scriptLabelDe = kana.script === 'hiragana' ? 'Hiragana' : 'Katakana';

  // Handle merged sounds honestly when asking sound -> script without word context
  const acceptableAlternatives: string[] = [];
  if (kana.id === 'hira:ji') acceptableAlternatives.push('ぢ');
  if (kana.id === 'hira:di') acceptableAlternatives.push('じ');
  if (kana.id === 'hira:zu') acceptableAlternatives.push('づ');
  if (kana.id === 'hira:du') acceptableAlternatives.push('ず');

  return {
    id: `${idPrefix}:s2s:${kana.id}:${Math.floor(rng() * 1e6)}`,
    family: 'independent_retrieval',
    skill: 'sound_to_script',
    kanaId: kana.id,
    answerInterface: mode,
    promptType: 'romaji',
    promptMain: kana.romaji,
    promptSub: {
      en: mode === 'typed_input'
        ? `Type the ${scriptLabelEn} character for "${kana.romaji}" (using Japanese IME or the kana pad).`
        : `Choose the ${scriptLabelEn} character for "${kana.romaji}".`,
      ko: mode === 'typed_input'
        ? `"${kana.romaji}"에 해당하는 ${scriptLabelKo} 글자를 직접 입력하세요.`
        : `"${kana.romaji}"에 해당하는 ${scriptLabelKo} 글자를 고르세요.`,
      de: mode === 'typed_input'
        ? `Gib das ${scriptLabelDe}-Zeichen für „${kana.romaji}“ ein (über japanische Tastatur oder Kana-Pad).`
        : `Wähle das ${scriptLabelDe}-Zeichen für „${kana.romaji}“.`,
    },
    requiredScript: kana.script === 'symbol' ? undefined : kana.script,
    audioText: kana.char,
    options: mode === 'multiple_choice' ? options : undefined,
    expectedAnswers: [kana.char],
    acceptableAlternatives: mode === 'typed_input' ? acceptableAlternatives : undefined,
    fontStyle: 'sans',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: mode === 'typed_input',
    hints: [
      kana.mnemonic,
      kana.counterpartId && KANA_BY_ID[kana.counterpartId]
        ? {
            en: `Opposite script counterpart is ${KANA_BY_ID[kana.counterpartId].char}.`,
            ko: `반대 문자 대응 글자는 ${KANA_BY_ID[kana.counterpartId].char}입니다.`,
            de: `Das Gegenstück in der anderen Schrift ist ${KANA_BY_ID[kana.counterpartId].char}.`,
          }
        : kana.pronunciationNote,
    ],
    explanation: kana.pronunciationNote,
  };
}

export function buildScriptCorrespondenceExercise(
  kana: KanaIdentity,
  idPrefix: string,
  rng: () => number
): ExerciseItem | null {
  if (!kana.counterpartId || !KANA_BY_ID[kana.counterpartId]) return null;
  const targetCounterpart = KANA_BY_ID[kana.counterpartId];
  const distractors = pickDistractors(targetCounterpart, 3, rng, true);
  const options = shuffleSeeded([targetCounterpart, ...distractors], rng).map((k) => ({
    id: k.id,
    label: k.char,
    kanaId: k.id,
  }));

  const targetScriptEn = targetCounterpart.script === 'katakana' ? 'Katakana' : 'Hiragana';
  const targetScriptKo = targetCounterpart.script === 'katakana' ? '가타카나' : '히라가나';
  const targetScriptDe = targetCounterpart.script === 'katakana' ? 'Katakana' : 'Hiragana';
  const sourceScriptDe = kana.script === 'katakana' ? 'Katakana' : 'Hiragana';

  return {
    id: `${idPrefix}:pair:${kana.id}:${Math.floor(rng() * 1e6)}`,
    family: 'script_correspondence',
    skill: 'recognition',
    kanaId: targetCounterpart.id,
    relatedKanaIds: [kana.id],
    answerInterface: 'multiple_choice',
    promptType: 'script_pair',
    promptMain: kana.char,
    promptSub: {
      en: `Select the matching ${targetScriptEn} form for ${kana.char}.`,
      ko: `${kana.char}에 대응하는 ${targetScriptKo} 글자를 선택하세요.`,
      de: `Wähle die passende ${targetScriptDe}-Form zu ${kana.char}.`,
    },
    requiredScript: targetCounterpart.script === 'symbol' ? undefined : targetCounterpart.script,
    audioText: kana.char,
    options,
    expectedAnswers: [targetCounterpart.char],
    fontStyle: 'sans',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: false,
    hints: [
      {
        en: `Both characters represent the sound "${kana.romaji}".`,
        ko: `두 글자 모두 "${kana.romaji}" 발음을 나타냅니다.`,
        de: `Beide Zeichen stehen für den Laut „${kana.romaji}“.`,
      },
      targetCounterpart.mnemonic,
    ],
    explanation: {
      en: `${kana.char} (${kana.script}) corresponds to ${targetCounterpart.char} (${targetCounterpart.script}), both read "${kana.romaji}".`,
      ko: `${kana.char}와 ${targetCounterpart.char}는 서로 대응하며 둘 다 "${kana.romaji}"로 읽습니다.`,
      de: `${kana.char} (${sourceScriptDe}) entspricht ${targetCounterpart.char} (${targetScriptDe}) – beide werden „${kana.romaji}“ gelesen.`,
    },
  };
}

export function buildAudioRecognitionExercise(
  kana: KanaIdentity,
  idPrefix: string,
  rng: () => number
): ExerciseItem {
  const distractors = pickDistractors(kana, 3, rng, false);
  const options = shuffleSeeded([kana, ...distractors], rng).map((k) => ({
    id: k.id,
    label: k.char,
    kanaId: k.id,
  }));

  return {
    id: `${idPrefix}:aud:${kana.id}:${Math.floor(rng() * 1e6)}`,
    family: 'audio_recognition',
    skill: 'audio_discrimination',
    kanaId: kana.id,
    answerInterface: 'multiple_choice',
    promptType: 'audio',
    promptMain: kana.sampleWord ? kana.sampleWord.kana : kana.char,
    promptSub: {
      en: `Listen carefully and select the ${kana.script === 'hiragana' ? 'hiragana' : 'katakana'} matching the sound.`,
      ko: `소리를 잘 듣고 해당하는 ${kana.script === 'hiragana' ? '히라가나' : '가타카나'}를 선택하세요.`,
      de: `Höre genau zu und wähle das passende ${kana.script === 'hiragana' ? 'Hiragana' : 'Katakana'}-Zeichen.`,
    },
    audioText: kana.char,
    options,
    expectedAnswers: [kana.char],
    fontStyle: 'sans',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: false,
    hints: [
      {
        en: `Look closely at the ${kana.row.toUpperCase()}-row shapes.`,
        ko: `${kana.row.toUpperCase()}행 글자 모양을 떠올려 보세요.`,
        de: `Achte genau auf die Formen der ${kana.row.toUpperCase()}-Reihe.`,
      },
      kana.mnemonic,
    ],
    explanation: kana.pronunciationNote,
  };
}

export function buildWordConstructionExercise(
  word: ExampleWord,
  idPrefix: string,
  rng: () => number
): ExerciseItem {
  const morae = segmentMorae(word.kana);
  const targetKanaId = word.targetKanaIds[0] ?? 'hira:a';
  const sampleKana = KANA_BY_ID[targetKanaId];
  const decoyPool = sampleKana?.script === 'katakana' ? BASIC_KATAKANA : BASIC_HIRAGANA;
  const decoys = shuffleSeeded(
    decoyPool.filter((k) => !morae.includes(k.char)),
    rng
  )
    .slice(0, Math.min(3, Math.max(2, 6 - morae.length)))
    .map((k) => k.char);

  const tiles = shuffleSeeded([...morae, ...decoys], rng);
  const meaningDe = word.meaning.de ?? word.meaning.en;

  return {
    id: `${idPrefix}:word:${word.id}:${Math.floor(rng() * 1e6)}`,
    family: 'word_construction',
    skill: 'sound_to_script',
    kanaId: targetKanaId,
    relatedKanaIds: word.targetKanaIds,
    wordId: word.id,
    answerInterface: 'tile_assembly',
    promptType: 'word',
    promptMain: word.romaji,
    promptSub: {
      en: `Assemble the kana for "${word.meaning.en}" (${word.romaji}).`,
      ko: `"${word.meaning.ko}" (${word.romaji})에 맞는 가나를 순서대로 조립하세요.`,
      de: `Setze die Kana für „${meaningDe}“ (${word.romaji}) zusammen.`,
    },
    audioText: word.kana,
    tiles,
    expectedAnswers: [word.kana],
    fontStyle: 'sans',
    eligibleForFsrs: false, // Word assembly is supporting contextual evidence, not single-kana FSRS
    establishesIndependentRetrieval: false,
    hints: [
      {
        en: `This word has ${morae.length} morae and starts with "${morae[0]}".`,
        ko: `이 단어는 ${morae.length}모라이며 "${morae[0]}"(으)로 시작합니다.`,
        de: `Dieses Wort hat ${morae.length} Moren und beginnt mit „${morae[0]}“.`,
      },
      {
        en: `Mora breakdown: ${morae.length} beats (${word.romaji}).`,
        ko: `모라 구성: 총 ${morae.length}박 (${word.romaji}).`,
        de: `Moren-Aufteilung: ${morae.length} Takte (${word.romaji}).`,
      },
    ],
    explanation: {
      en: `${word.kana}${word.conventional ? ` (${word.conventional})` : ''} — "${word.meaning.en}" (${morae.join(' · ')}).`,
      ko: `${word.kana}${word.conventional ? ` (${word.conventional})` : ''} — "${word.meaning.ko}" (${morae.join(' · ')}).`,
      de: `${word.kana}${word.conventional ? ` (${word.conventional})` : ''} — „${meaningDe}“ (${morae.join(' · ')}).`,
    },
  };
}

export function buildMoraCountExercise(
  word: ExampleWord,
  idPrefix: string,
  rng: () => number
): ExerciseItem {
  const morae = segmentMorae(word.kana);
  const meaningDe = word.meaning.de ?? word.meaning.en;
  return {
    id: `${idPrefix}:mora:${word.id}:${Math.floor(rng() * 1e6)}`,
    family: 'mora_pronunciation',
    skill: 'recognition',
    kanaId: word.targetKanaIds[0] ?? 'hira:a',
    wordId: word.id,
    answerInterface: 'mora_counter',
    promptType: 'mora',
    promptMain: word.kana,
    promptSub: {
      en: `How many Japanese morae (equal rhythmic beats) are in "${word.kana}"?`,
      ko: `"${word.kana}"은(는) 몇 개의 모라(일본어 박자)로 이루어져 있나요?`,
      de: `Wie viele japanische Moren (gleichmäßige Takte) hat „${word.kana}“?`,
    },
    audioText: word.kana,
    expectedAnswers: [String(morae.length)],
    expectedMoraCount: morae.length,
    fontStyle: 'sans',
    eligibleForFsrs: false,
    establishesIndependentRetrieval: false,
    hints: [
      {
        en: 'Remember: contracted yōon (きゃ, シャ) = 1 beat; small っ, ー, and ん = 1 beat each.',
        ko: '기억하세요: 요음(きゃ, シャ)은 1박, 작은 っ·장음 ー·받침 ん은 각각 독립된 1박입니다.',
        de: 'Merke: Yōon (きゃ, シャ) = 1 Takt; kleines っ, ー und ん = jeweils 1 eigener Takt.',
      },
      {
        en: `First beat is "${morae[0]}", last beat is "${morae[morae.length - 1]}".`,
        ko: `첫 박은 "${morae[0]}", 마지막 박은 "${morae[morae.length - 1]}"입니다.`,
        de: `Erster Takt ist „${morae[0]}“, letzter Takt ist „${morae[morae.length - 1]}“.`,
      },
    ],
    explanation: {
      en: `${word.kana} segments into ${morae.length} morae: ${morae.join(' · ')} (${word.meaning.en}).`,
      ko: `${word.kana}의 모라 분해: ${morae.join(' · ')} — 총 ${morae.length}모라 (${word.meaning.ko}).`,
      de: `${word.kana} besteht aus ${morae.length} Moren: ${morae.join(' · ')} (${meaningDe}).`,
    },
  };
}

export function buildWordReadingExercise(
  word: ExampleWord,
  idPrefix: string,
  rng: () => number,
  fontStyle: JapaneseFontStyle = 'sans',
  useTyped = true
): ExerciseItem {
  const sameCatPool = ALL_CORPUS_ITEMS.filter(
    (w) => w.category === word.category && w.id !== word.id && w.romaji !== word.romaji
  );
  const distractors = shuffleSeeded(sameCatPool, rng).slice(0, 3);
  const options = shuffleSeeded([word, ...distractors], rng).map((w) => ({
    id: w.id,
    label: w.romaji,
    subLabelLocalized: w.meaning,
  }));
  const meaningDe = word.meaning.de ?? word.meaning.en;

  return {
    id: `${idPrefix}:read:${word.id}:${Math.floor(rng() * 1e6)}`,
    family: word.category === 'practical_sign' ? 'contextual_application' : 'reading_fluency',
    skill: 'character_to_sound',
    kanaId: word.targetKanaIds[0] ?? 'hira:a',
    relatedKanaIds: word.targetKanaIds,
    wordId: word.id,
    answerInterface: useTyped ? 'typed_input' : 'multiple_choice',
    promptType: word.category === 'practical_sign' ? 'sign' : 'word',
    promptMain: word.kana,
    promptSub: {
      en: useTyped
        ? 'Decode this Japanese word and type its reading in romanization.'
        : 'Select the accurate reading for this Japanese text.',
      ko: useTyped
        ? '이 일본어 단어를 읽고 로마자 발음을 입력하세요.'
        : '이 일본어 표기에 맞는 읽기를 선택하세요.',
      de: useTyped
        ? 'Lies dieses japanische Wort und tippe die Rōmaji-Lesung ein.'
        : 'Wähle die richtige Lesung für diesen japanischen Ausdruck.',
    },
    audioText: word.kana,
    options: useTyped ? undefined : options,
    expectedAnswers: [word.romaji],
    fontStyle,
    eligibleForFsrs: false,
    establishesIndependentRetrieval: false,
    hints: [
      {
        en: `Meaning: "${word.meaning.en}" (${word.moraCount} morae).`,
        ko: `뜻: "${word.meaning.ko}" (${word.moraCount}모라).`,
        de: `Bedeutung: „${meaningDe}“ (${word.moraCount} Moren).`,
      },
      {
        en: `Starts with "${word.romaji.slice(0, 2)}..."`,
        ko: `"${word.romaji.slice(0, 2)}..."(으)로 시작합니다.`,
        de: `Beginnt mit „${word.romaji.slice(0, 2)}…“`,
      },
    ],
    explanation: {
      en: `${word.kana}${word.conventional ? ` (${word.conventional})` : ''} = ${word.romaji} ("${word.meaning.en}").`,
      ko: `${word.kana}${word.conventional ? ` (${word.conventional})` : ''} = ${word.romaji} ("${word.meaning.ko}").`,
      de: `${word.kana}${word.conventional ? ` (${word.conventional})` : ''} = ${word.romaji} („${meaningDe}“).`,
    },
  };
}

export function buildMentalRecallExercise(
  kana: KanaIdentity,
  idPrefix: string,
  rng: () => number
): ExerciseItem {
  return {
    id: `${idPrefix}:self:${kana.id}:${Math.floor(rng() * 1e6)}`,
    family: 'independent_retrieval',
    skill: 'character_to_sound',
    kanaId: kana.id,
    answerInterface: 'self_assessment',
    promptType: 'kana',
    promptMain: kana.char,
    promptSub: {
      en: 'Recall the pronunciation silently or aloud, then reveal and grade yourself honestly.',
      ko: '발음을 머릿속이나 소리 내어 떠올린 뒤 정답을 확인하고 솔직하게 자기 평가를 선택하세요.',
      de: 'Rufe die Aussprache leise oder laut ab, decke auf und bewerte dich ehrlich.',
    },
    audioText: kana.char,
    expectedAnswers: [kana.romaji],
    fontStyle: 'sans',
    eligibleForFsrs: true,
    establishesIndependentRetrieval: true,
    hints: [kana.mnemonic],
    explanation: kana.pronunciationNote,
  };
}

export function buildLessonExerciseSequence(params: {
  lessonId: string;
  introducedUnitIds: string[];
  reinforcementUnitIds: string[];
  exampleWordIds: string[];
  knownKanaIds: Set<string>;
  audioAvailable: boolean;
  seed?: number;
}): ExerciseItem[] {
  const {
    lessonId,
    introducedUnitIds,
    reinforcementUnitIds,
    exampleWordIds,
    knownKanaIds,
    audioAvailable,
    seed = 42,
  } = params;
  const rng = createSeededRng(seed);
  const items: ExerciseItem[] = [];

  // Smart rotation for large lessons (e.g. Dakuten 25, Yōon 33): prioritize unlearned units first,
  // then fill any remaining slots up to 10 from shuffled learned units so every character is taught.
  const activeUnits = introducedUnitIds
    .map((id) => KANA_BY_ID[id])
    .filter((k): k is KanaIdentity => Boolean(k));
  const MAX_LESSON_BATCH = 10;
  let batchUnits: KanaIdentity[];
  if (activeUnits.length <= MAX_LESSON_BATCH) {
    batchUnits = activeUnits;
  } else {
    const unlearned = activeUnits.filter((u) => !knownKanaIds.has(u.id));
    const learned = activeUnits.filter((u) => knownKanaIds.has(u.id));
    if (unlearned.length >= MAX_LESSON_BATCH) {
      batchUnits = unlearned.slice(0, MAX_LESSON_BATCH);
    } else if (unlearned.length > 0) {
      const needed = MAX_LESSON_BATCH - unlearned.length;
      batchUnits = [...unlearned, ...shuffleSeeded(learned, rng).slice(0, needed)];
    } else {
      batchUnits = shuffleSeeded(activeUnits, rng).slice(0, MAX_LESSON_BATCH);
    }
  }

  // 1. Discovery for unfamiliar characters (adaptive: skip discovery if learner already knows them!)
  for (const unit of batchUnits) {
    if (!knownKanaIds.has(unit.id)) {
      items.push(buildDiscoveryExercise(unit, lessonId));
    }
  }

  // 2. Guided recognition (shuffled so order differs from discovery to prevent answer leakage)
  for (const unit of shuffleSeeded(batchUnits, rng)) {
    items.push(buildRecognitionExercise(unit, lessonId, rng, 'sans', false));
  }

  // 3. Optional audio recognition if device audio is available
  if (audioAvailable) {
    const ambiguousAudioIds = new Set(['hira:di', 'hira:du', 'kata:di', 'kata:du', 'hira:wo', 'kata:wo']);
    for (const unit of shuffleSeeded(batchUnits, rng).slice(0, Math.min(3, batchUnits.length))) {
      // Avoid isolated audio prompts for homophonous じ/ぢ, ず/づ, お/を
      if (ambiguousAudioIds.has(unit.id)) {
        continue;
      }
      items.push(buildAudioRecognitionExercise(unit, lessonId, rng));
    }
  }

  // 4. Independent typed retrieval (removes choices so genuine recall is tested)
  for (const unit of shuffleSeeded(batchUnits, rng)) {
    items.push(buildIndependentRetrievalExercise(unit, lessonId, rng, 'sans'));
  }

  // 5. Discrimination / Reinforcement from prior or confused characters
  const reinforceUnits = reinforcementUnitIds
    .map((id) => KANA_BY_ID[id])
    .filter((k): k is KanaIdentity => Boolean(k));
  for (const unit of shuffleSeeded(reinforceUnits, rng).slice(0, 2)) {
    items.push(buildRecognitionExercise(unit, lessonId, rng, 'serif', true));
  }

  // 6. Contextual word construction & reading from authentic Japanese corpus
  const words = exampleWordIds
    .map((id) => ALL_CORPUS_ITEMS.find((w) => w.id === id))
    .filter((w): w is ExampleWord => Boolean(w));
  for (const word of words.slice(0, 2)) {
    items.push(buildWordConstructionExercise(word, lessonId, rng));
  }

  // 7. Mora check for pronunciation/yoon lessons
  if (lessonId.includes('yoon') || lessonId.includes('sound-rules')) {
    const moraCandidates = PRONUNCIATION_EXAMPLES.slice(0, 8);
    for (const w of shuffleSeeded(moraCandidates, rng).slice(0, 2)) {
      items.push(buildMoraCountExercise(w, lessonId, rng));
    }
  }

  if (lessonId.includes('mixed-fluency')) {
    for (const w of shuffleSeeded(MIXED_SCRIPT_READINGS, rng).slice(0, 3)) {
      items.push(buildWordReadingExercise(w, lessonId, rng, 'sans', false));
    }
    for (const p of shuffleSeeded(PRACTICAL_CHALLENGES, rng).slice(0, 2)) {
      items.push(buildWordReadingExercise(p, lessonId, rng, 'sans', false));
    }
  }

  return items;
}

export function getWordsForKana(kanaId: string, limit = 6): ExampleWord[] {
  const pool = [...HIRAGANA_WORDS, ...KATAKANA_WORDS, ...PRONUNCIATION_EXAMPLES];
  return pool.filter((w) => w.targetKanaIds.includes(kanaId)).slice(0, limit);
}
