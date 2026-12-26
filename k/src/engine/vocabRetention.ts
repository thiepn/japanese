import type { ExampleSentence, KanjiEntry, LexicalEntry } from '../types/content';
import type { ConfusionRecord, MemoryTarget } from '../types/learner';
import { getKnowledgeState } from './fsrsEngine';
import { createSeededRng, shuffleSeeded } from './exerciseGenerator';
import { getKeiseiBreakdown, getVisualTwinsForKanji } from './kanjiRetention';

// ---------------------------------------------------------------------------
// 1. Rotating Review Context Selector
// ---------------------------------------------------------------------------

/**
 * Deterministically rotates across an entry's verified Tatoeba example sentences
 * based on FSRS target revision so repeated reviews test fresh contexts instead of sentence #1.
 */
export function selectRotatingExample(params: {
  entry: LexicalEntry;
  senseIndex?: number;
  revision?: number;
  seed?: number;
  preferCloze?: boolean;
}): { example: ExampleSentence | undefined; index: number; total: number } {
  const { entry, senseIndex = params.entry.instructionSense??0, revision = 0, seed = 0, preferCloze = false } = params;
  const allExamples = entry.examples || [];
  if (allExamples.length === 0) {
    return { example: undefined, index: 0, total: 0 };
  }

  let pool = allExamples.filter((ex) => !ex.referenceOnly && ex.senseIndex === senseIndex);
  if (!pool.length) return { example:undefined,index:0,total:0 }
  const edited=pool.filter(x=>x.editorialVersion)
  if(edited.length && !preferCloze)pool=edited

  if (preferCloze) {
    const clozePool = pool.filter((ex) => ex.clozeEligible && ex.targetSpans && ex.targetSpans.length > 0);
    if (clozePool.length > 0) pool = clozePool;
  }

  const index = Math.abs(revision + seed) % pool.length;
  return { example: pool[index], index, total: pool.length };
}

// ---------------------------------------------------------------------------
// 2. Offline i+1 Sentence Finder
// ---------------------------------------------------------------------------

export interface IPlusOneMatch {
  sentenceJa: string;
  sentenceEn: string;
  sentenceKo: string;
  targetLexeme: LexicalEntry;
  unknownWords: { form: string; lexemeId: string }[];
  knownCount: number;
  unknownCount: number;
  isStrictIPlusOne: boolean; // unknownCount === 1 (only the target word is unknown)
  sourceLabel: string;
}

const STOP_PARTICLES_AND_AUX = new Set([
  'の', 'に', 'は', 'を', 'た', 'が', 'で', 'て', 'と', 'し', 'れ', 'さ', 'ある', 'いる', 'も',
  'する', 'から', 'な', 'こと', 'として', 'い', 'や', 'など', 'なっ', 'ない', 'この', 'ため',
  'その', 'あっ', 'よう', 'また', 'もの', 'という', 'あり', 'まで', 'られ', 'なる', 'へ', 'か',
  'だ', 'これ', 'によって', 'により', 'おり', 'より', 'による', 'ず', 'なり', 'られる', 'において',
  'ば', 'なかっ', 'なく', 'しかし', 'について', 'せ', 'だっ', 'その後', 'できる', 'それ', 'う',
  'ので', 'なお', 'のみ', 'でき', 'き', 'つ', 'における', 'および', 'いう', 'さらに', 'でも',
  'ら', 'たり', 'その他', 'に関する', 'たち', 'ます', 'ん', 'なら', 'に対して', '特に', 'せる',
  '及び', 'これら', 'とき', 'では', 'にて', 'ほか', 'ながら', 'うち', 'そして', 'とともに',
  'ただし', 'かつて', 'それぞれ', 'または', 'お', 'ほど', 'ものの', 'に対する', 'ほとんど',
  'と共に', 'といった', 'です', 'とも', 'ところ', 'ここ', '私', 'わたし', 'ぼく', 'あなた', '彼', '彼女',
  'ます', 'ました', 'ません', 'でした', 'ている', 'ています', 'ていた', 'ください', 'ましょう',
]);

/**
 * Scores a sentence against the learner's known/reviewing lexeme set using greedy longest-match
 * over the loaded vocabulary surface map.
 */
export function findIPlusOneSentences(params: {
  vocabList: LexicalEntry[];
  targets: MemoryTarget[];
  focusLexemeId?: string;
  maxResults?: number;
}): IPlusOneMatch[] {
  const { vocabList, targets, focusLexemeId, maxResults = 15 } = params;
  if (vocabList.length === 0) return [];

  // Build known/learning set from real FSRS MemoryTargets
  const knownLexemeIds = new Set<string>();
  for (const t of targets) {
    if (t.entityType !== 'lexeme') continue;
    const st = getKnowledgeState(t);
    if (st === 'established' || st === 'maintenance' || st === 'reviewing' || st === 'learning') {
      knownLexemeIds.add(t.entityId);
    }
  }

  // Build fast surface -> lexeme map (only entries with length >= 2 or single kanji words)
  const surfaceMap = new Map<string, LexicalEntry>();
  for (const v of vocabList) {
    if (v.primaryForm.length >= 2 || /[\u4E00-\u9FAF]/.test(v.primaryForm)) {
      if (!surfaceMap.has(v.primaryForm)) surfaceMap.set(v.primaryForm, v);
    }
    if (v.primaryReading.length >= 3 && !surfaceMap.has(v.primaryReading)) {
      surfaceMap.set(v.primaryReading, v);
    }
  }

  const candidateEntries = focusLexemeId
    ? vocabList.filter((v) => v.id === focusLexemeId)
    : vocabList.filter((v) => !knownLexemeIds.has(v.id) && v.examples.length > 0).slice(0, 450);

  const matches: IPlusOneMatch[] = [];
  const seenSentences = new Set<string>();

  for (const entry of candidateEntries) {
    for (const ex of entry.examples) {
      if(ex.referenceOnly)continue;
      const text = ex.ja?.trim();
      if (!text || text.length < 5 || text.length > 52 || seenSentences.has(text)) continue;

      const unknownMap = new Map<string, string>();
      const knownFound = new Set<string>();

      // Ensure the target entry itself is counted accurately
      if (!knownLexemeIds.has(entry.id)) {
        unknownMap.set(entry.id, entry.primaryForm);
      } else {
        knownFound.add(entry.id);
      }

      // Greedy longest-match scan (maxLen 5 down to 1)
      let pos = 0;
      while (pos < text.length) {
        let matchedEntry: LexicalEntry | undefined;
        let matchedLen = 0;
        const maxSpan = Math.min(5, text.length - pos);
        for (let len = maxSpan; len >= 1; len--) {
          const slice = text.slice(pos, pos + len);
          if (STOP_PARTICLES_AND_AUX.has(slice)) continue;
          const found = surfaceMap.get(slice);
          if (found) {
            matchedEntry = found;
            matchedLen = len;
            break;
          }
        }
        if (matchedEntry) {
          if (knownLexemeIds.has(matchedEntry.id)) {
            knownFound.add(matchedEntry.id);
          } else {
            unknownMap.set(matchedEntry.id, matchedEntry.primaryForm);
          }
          pos += matchedLen;
        } else {
          pos += 1;
        }
      }

      const unknownWords = Array.from(unknownMap.entries()).map(([lexemeId, form]) => ({ lexemeId, form }));
      const unknownCount = unknownWords.length;

      // Accept strict i+1 (1 unknown) or near i+1 (<= 2 unknowns, or up to 3 when inspecting a specific word)
      const maxAllowedUnknown = focusLexemeId ? 3 : 2;
      if (unknownCount <= maxAllowedUnknown) {
        seenSentences.add(text);
        matches.push({
          sentenceJa: text,
          sentenceEn: ex.en,
          sentenceKo: ex.ko || '',
          targetLexeme: entry,
          unknownWords,
          knownCount: knownFound.size,
          unknownCount,
          isStrictIPlusOne: unknownCount === 1,
          sourceLabel: entry.level ? `CEFR ${entry.level}` : 'Corpus',
        });
      }
    }
  }

  // Sort: strict i+1 first, then fewer unknown words, then more known context words
  matches.sort((a, b) => {
    if (a.isStrictIPlusOne !== b.isStrictIPlusOne) return a.isStrictIPlusOne ? -1 : 1;
    if (a.unknownCount !== b.unknownCount) return a.unknownCount - b.unknownCount;
    return b.knownCount - a.knownCount;
  });

  return matches.slice(0, maxResults);
}

// ---------------------------------------------------------------------------
// 3. Deterministic Bunsetsu Sentence-Scramble Builder
// ---------------------------------------------------------------------------

export interface ScramblePuzzle {
  id: string;
  sourceLexemeId?: string;
  targetWord?: string;
  fullSentenceJa: string;
  meaningEn: string;
  meaningKo: string;
  correctTiles: string[];
  shuffledTiles: { id: string; text: string }[];
  levelLabel: string;
}

const BUNSETSU_BOUNDARY_RE =
  /(は|が|を|に|で|へ|と|から|まで|より|も|ので|のに|けど|けれど|ながら|、|。)/g;

/**
 * Splits a natural Japanese sentence into 4–7 meaningful bunsetsu (phrasal + particle) tiles.
 * Never produces chaotic single-character fragments.
 */
export function chunkJapaneseIntoBunsetsu(sentence: string): string[] {
  const cleaned = sentence.trim().replace(/[。．.!！?？]+$/, '');
  if (!cleaned) return [];

  // Split right AFTER particles / clause boundaries so particles attach naturally to their noun phrase
  const rawParts = cleaned
    .split(BUNSETSU_BOUNDARY_RE)
    .filter((p) => p.length > 0);

  const merged: string[] = [];
  let leadingPrefix = '';
  for (const part of rawParts) {
    if (part === '、' || part === '。') {
      if (merged.length > 0) merged[merged.length - 1] += part;
      continue;
    }
    const isParticle = /^(は|が|を|に|で|へ|と|から|まで|より|も|ので|のに|けど|けれど|ながら)$/.test(part);
    if (isParticle && merged.length > 0) {
      merged[merged.length - 1] += part;
    } else if (isParticle && merged.length === 0) {
      // Sentence-initial kana matching a particle (e.g. で in できる, も in もし) belongs to the start of the first word
      leadingPrefix += part;
    } else {
      merged.push(leadingPrefix + part);
      leadingPrefix = '';
    }
  }
  if (leadingPrefix) {
    if (merged.length > 0) merged[0] = leadingPrefix + merged[0];
    else merged.push(leadingPrefix);
  }

  // Consolidate tiny trailing/leading fragments (< 2 chars) into adjacent chunks
  const compact: string[] = [];
  for (const chunk of merged) {
    if (compact.length === 1 && compact[0].length <= 1) {
      compact[0] = compact[0] + chunk;
    } else if (compact.length > 0 && chunk.length <= 1) {
      compact[compact.length - 1] += chunk;
    } else {
      compact.push(chunk);
    }
  }

  // If too few chunks (< 3), split the longest chunk cleanly near its midpoint
  while (compact.length < 3 && compact.some((c) => c.length >= 6)) {
    let longestIdx = 0;
    for (let i = 1; i < compact.length; i++) {
      if (compact[i].length > compact[longestIdx].length) longestIdx = i;
    }
    const target = compact[longestIdx];
    const mid = Math.floor(target.length / 2);
    compact.splice(longestIdx, 1, target.slice(0, mid), target.slice(mid));
  }

  // If too many chunks (> 7), merge the shortest adjacent pair
  while (compact.length > 7) {
    let minIdx = 0;
    let minLen = Infinity;
    for (let i = 0; i < compact.length - 1; i++) {
      const pairLen = compact[i].length + compact[i + 1].length;
      if (pairLen < minLen) {
        minLen = pairLen;
        minIdx = i;
      }
    }
    compact.splice(minIdx, 2, compact[minIdx] + compact[minIdx + 1]);
  }

  return compact;
}

export function buildSentenceScramblePuzzles(params: {
  vocabList: LexicalEntry[];
  focusLexemeId?: string;
  levelFilter?: string;
  seed?: number;
  limit?: number;
}): ScramblePuzzle[] {
  const { vocabList, focusLexemeId, levelFilter = 'all', seed = 77, limit = 15 } = params;
  const rng = createSeededRng(seed);

  const sourceEntries = focusLexemeId
    ? vocabList.filter((v) => v.id === focusLexemeId)
    : shuffleSeeded(
        vocabList.filter(
          (v) =>
            v.examples.length > 0 &&
            (levelFilter === 'all' || v.level === levelFilter)
        ),
        rng
      ).slice(0, 200);

  const puzzles: ScramblePuzzle[] = [];
  const seen = new Set<string>();

  for (const entry of sourceEntries) {
    if (puzzles.length >= limit) break;
    for (const ex of entry.examples) {
      if(ex.referenceOnly)continue;
      if (puzzles.length >= limit) break;
      const ja = ex.ja?.trim();
      if (!ja || ja.length < 9 || ja.length > 34 || seen.has(ja)) continue;
      const tiles = chunkJapaneseIntoBunsetsu(ja);
      if (tiles.length < 3 || tiles.length > 7) continue;

      let shuffled = shuffleSeeded(
        tiles.map((text, idx) => ({ id: `${entry.id}-${idx}-${text}`, text })),
        rng
      );
      // Guarantee shuffled order differs from original order
      if (shuffled.every((t, idx) => t.text === tiles[idx]) && shuffled.length >= 2) {
        [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
      }

      seen.add(ja);
      puzzles.push({
        id: `scr:${entry.id}:${ex.id || puzzles.length}`,
        sourceLexemeId: entry.id,
        targetWord: entry.primaryForm,
        fullSentenceJa: ja,
        meaningEn: ex.en,
        meaningKo: ex.ko || '',
        correctTiles: tiles,
        shuffledTiles: shuffled,
        levelLabel: entry.level ? `CEFR ${entry.level}` : 'Corpus',
      });
      if (!focusLexemeId) break; // One sentence per entry for variety unless focusing on a single word
    }
  }

  return puzzles;
}

// ---------------------------------------------------------------------------
// 4. Active Leech Rescue Workshop Engine
// ---------------------------------------------------------------------------

export interface ActiveLeechItem {
  target: MemoryTarget;
  entityType: 'lexeme' | 'kanji';
  primaryForm: string;
  reading: string;
  meaningEn: string;
  meaningKo: string;
  lapses: number;
  directFailures: number;
  confusedPartner?: {
    entityId: string;
    form: string;
    reading: string;
    meaningEn: string;
    meaningKo: string;
    confusionCount: number;
  };
  visualTwinForms: string[];
  phoneticHint?: string;
  freshCloze?: {
    blankedJa: string;
    fullJa: string;
    meaningEn: string;
    expectedAnswer: string;
  };
  contrastOptions: { label: string; isCorrect: boolean }[];
}

/**
 * Identifies active unrescued FSRS leeches (lapses >= 2 or directFailureCount >= 3)
 * and enriches each with contrast partners, visual twins, phonetic clues, and a 3-step micro-drill.
 */
export function buildActiveLeechQueue(params: {
  targets: MemoryTarget[];
  confusions: ConfusionRecord[];
  vocabById: Map<string, LexicalEntry>;
  kanjiById: Map<string, KanjiEntry>;
  kanjiByLiteral: Map<string, KanjiEntry>;
}): ActiveLeechItem[] {
  const { targets, confusions, vocabById, kanjiById, kanjiByLiteral } = params;

  const isEligibleLeech = (t: MemoryTarget): boolean => {
    if (t.suspended) return false;
    const isStubborn = t.card.lapses >= 2 || t.directFailureCount >= 3;
    if (!isStubborn) return false;
    // If previously rescued, only re-surface if the target was updated/lapsed AFTER rescue
    if (t.leechRescuedAt && t.updatedAt <= t.leechRescuedAt) return false;
    return true;
  };

  const candidates = targets
    .filter(isEligibleLeech)
    .sort((a, b) => b.card.lapses * 2 + b.directFailureCount - (a.card.lapses * 2 + a.directFailureCount));

  const out: ActiveLeechItem[] = [];
  const seenEntities = new Set<string>();

  for (const target of candidates) {
    if (seenEntities.has(target.entityId)) continue;
    seenEntities.add(target.entityId);

    // Check recorded confusion partner
    const conf = confusions
      .filter((c) => c.targetEntityId === target.entityId || c.confusedWithEntityId === target.entityId)
      .sort((a, b) => b.occurrences - a.occurrences)[0];
    const partnerId = conf
      ? conf.targetEntityId === target.entityId
        ? conf.confusedWithEntityId
        : conf.targetEntityId
      : undefined;

    if (target.entityType === 'lexeme') {
      const entry = vocabById.get(target.entityId);
      if (!entry) continue;
      const partnerEntry = partnerId ? vocabById.get(partnerId) : undefined;
      const sense = entry.senses[target.senseIndex ?? 0];
      if (!sense) continue;
      const meaningEn = sense?.en.slice(0, 2).join('; ') || '';
      const meaningKo = sense.koGradable ? sense.ko.slice(0,2).join(', ') : meaningEn;

      const rot = selectRotatingExample({ entry, senseIndex:target.senseIndex??0, revision: target.revision + 1, preferCloze: true });
      const freshCloze = rot.example
        ? {
            blankedJa: rot.example.ja.includes(entry.primaryForm)
              ? rot.example.ja.replace(entry.primaryForm, '（　　　）')
              : rot.example.ja.replace(entry.primaryReading, '（　　　）'),
            fullJa: rot.example.ja,
            meaningEn: rot.example.en,
            expectedAnswer: entry.primaryReading,
          }
        : undefined;

      const contrastOptions: { label: string; isCorrect: boolean }[] = [
        { label: `${entry.primaryForm} (${entry.primaryReading})`, isCorrect: true },
      ];
      if (partnerEntry) {
        contrastOptions.push({
          label: `${partnerEntry.primaryForm} (${partnerEntry.primaryReading})`,
          isCorrect: false,
        });
      }

      out.push({
        target,
        entityType: 'lexeme',
        primaryForm: entry.primaryForm,
        reading: entry.primaryReading,
        meaningEn,
        meaningKo,
        lapses: target.card.lapses,
        directFailures: target.directFailureCount,
        confusedPartner: partnerEntry
          ? {
              entityId: partnerEntry.id,
              form: partnerEntry.primaryForm,
              reading: partnerEntry.primaryReading,
              meaningEn: partnerEntry.senses[partnerEntry.instructionSense??0]?.en.slice(0, 2).join('; ') || '',
              meaningKo: partnerEntry.senses[partnerEntry.instructionSense??0]?.koGradable ? partnerEntry.senses[partnerEntry.instructionSense??0].ko.slice(0, 2).join(', ') : partnerEntry.senses[partnerEntry.instructionSense??0]?.en[0] || '',
              confusionCount: conf?.occurrences || 1,
            }
          : undefined,
        visualTwinForms: [],
        freshCloze,
        contrastOptions,
      });
    } else {
      const k = kanjiById.get(target.entityId) || kanjiByLiteral.get(target.entityId);
      if (!k) continue;
      const partnerK = partnerId ? kanjiById.get(partnerId) || kanjiByLiteral.get(partnerId) : undefined;
      const twins = getVisualTwinsForKanji(k.literal, kanjiByLiteral);
      const twinForms = twins[0]?.cluster.kanji.filter((lit) => lit !== k.literal) || [];
      const keisei = getKeiseiBreakdown(k, kanjiByLiteral);

      const contrastOptions: { label: string; isCorrect: boolean }[] = [
        { label: `${k.literal} · ${k.meaningsEn[0] || ''}`, isCorrect: true },
      ];
      if (partnerK) {
        contrastOptions.push({ label: `${partnerK.literal} · ${partnerK.meaningsEn[0] || ''}`, isCorrect: false });
      } else if (twinForms[0] && kanjiByLiteral.has(twinForms[0])) {
        const tw = kanjiByLiteral.get(twinForms[0])!;
        contrastOptions.push({ label: `${tw.literal} · ${tw.meaningsEn[0] || ''}`, isCorrect: false });
      }

      out.push({
        target,
        entityType: 'kanji',
        primaryForm: k.literal,
        reading: [...k.onYomi.slice(0, 2), ...k.kunYomi.slice(0, 1)].join(' / '),
        meaningEn: k.meaningsEn.slice(0, 2).join(', '),
        meaningKo: (k.meaningsKo.length > 0 ? k.meaningsKo : k.meaningsEn).slice(0, 2).join(', '),
        lapses: target.card.lapses,
        directFailures: target.directFailureCount,
        confusedPartner: partnerK
          ? {
              entityId: partnerK.id,
              form: partnerK.literal,
              reading: partnerK.onYomi.slice(0, 2).join('・'),
              meaningEn: partnerK.meaningsEn.slice(0, 2).join(', '),
              meaningKo: partnerK.meaningsKo.slice(0, 2).join(', ') || partnerK.meaningsEn[0] || '',
              confusionCount: conf?.occurrences || 1,
            }
          : undefined,
        visualTwinForms: twinForms,
        phoneticHint: keisei
          ? `${keisei.series.phonetic} → ${keisei.series.primaryOnYomi.join('・')}`
          : undefined,
        contrastOptions,
      });
    }
  }

  return out;
}
