import type {
  CEFRLevel,
  KanjiEntry,
  LexicalEntry,
  SemanticDomainId,
} from '../types/content';
import type {
  ConfusionRecord,
  KnowledgeState,
  LearnerPreferences,
  LearningGoalPreset,
  MemoryTarget,
  PersonalDeck,
  PersonalNote,
  ReviewEvent,
  SmartCollection,
  TargetAbility,
} from '../types/learner';
import { getKnowledgeState } from './fsrsEngine';
import type { CoverageStats, TokenizedSpan } from './deinflect';

// ---------------------------------------------------------------------------
// 1. Learning Goal Presets (12 structured goal modes)
// ---------------------------------------------------------------------------

export interface LearningGoalPresetMeta {
  id: LearningGoalPreset;
  labelEn: string;
  labelKo: string;
  descriptionEn: string;
  descriptionKo: string;
  preferredLevels: CEFRLevel[];
  preferredDomains: SemanticDomainId[];
  preferHanjaCognates?: boolean;
  preferCollocations?: boolean;
  preferSpoken?: boolean;
}

export const LEARNING_GOAL_PRESETS: LearningGoalPresetMeta[] = [
  {
    id: 'everyday-fluency',
    labelEn: 'Everyday Fluency',
    labelKo: '일상 유창성',
    descriptionEn: 'High-frequency daily spoken & practical life vocabulary.',
    descriptionKo: '일상 회화와 실생활에서 가장 자주 쓰는 핵심 어휘를 우선합니다.',
    preferredLevels: ['A1', 'A2', 'B1'],
    preferredDomains: ['food', 'family', 'relationships', 'emotions', 'transportation'],
    preferSpoken: true,
    preferCollocations: true,
  },
  {
    id: 'travel-japan',
    labelEn: 'Travel in Japan',
    labelKo: '일본 여행 실전',
    descriptionEn: 'Transit, dining, shopping, directions, and hotel vocabulary.',
    descriptionKo: '교통·식당·쇼핑·길 안내·숙박 중심의 실용 여행 어휘에 집중합니다.',
    preferredLevels: ['A1', 'A2'],
    preferredDomains: ['travel', 'transportation', 'food', 'health'],
    preferSpoken: true,
  },
  {
    id: 'reading-comprehension',
    labelEn: 'Reading Comprehension',
    labelKo: '독해력 확장',
    descriptionEn: 'Broad written vocabulary, compounds, and personal-text prep.',
    descriptionKo: '문어체·한자 복합어·개인 텍스트 독해 커버리지를 빠르게 넓힙니다.',
    preferredLevels: ['A2', 'B1', 'B2'],
    preferredDomains: ['culture', 'education', 'science', 'emotions', 'relationships'],
  },
  {
    id: 'anime-media',
    labelEn: 'Anime & Media Immersion',
    labelKo: '애니·미디어 몰입',
    descriptionEn: 'Colloquial verbs, emotions, social nuance, and mined subtitle words.',
    descriptionKo: '구어 표현·감정·사회적 뉘앙스·자막에서 채굴한 어휘를 우선합니다.',
    preferredLevels: ['A2', 'B1', 'B2'],
    preferredDomains: ['emotions', 'relationships', 'culture', 'sports'],
    preferSpoken: true,
  },
  {
    id: 'jlpt-n5-n4',
    labelEn: 'JLPT N5–N4 Foundation',
    labelKo: 'JLPT N5–N4 기초 완성',
    descriptionEn: 'Solid A1–A2 core vocabulary and foundational kanji compounds.',
    descriptionKo: 'A1–A2 핵심 어휘와 기초 상용한자 복합어를 체계적으로 다집니다.',
    preferredLevels: ['A1', 'A2'],
    preferredDomains: ['family', 'education', 'food', 'transportation', 'health'],
  },
  {
    id: 'jlpt-n3',
    labelEn: 'JLPT N3 Bridge',
    labelKo: 'JLPT N3 중급 도약',
    descriptionEn: 'Intermediate everyday-to-abstract lexical transition (B1).',
    descriptionKo: '일상에서 추상·사회 주제로 확장되는 B1 중급 어휘를 집중 강화합니다.',
    preferredLevels: ['B1', 'A2'],
    preferredDomains: ['employment', 'education', 'health', 'emotions', 'technology'],
    preferCollocations: true,
  },
  {
    id: 'jlpt-n2-n1',
    labelEn: 'JLPT N2–N1 Mastery',
    labelKo: 'JLPT N2–N1 고급 도약',
    descriptionEn: 'Upper-intermediate and advanced Sino-Japanese, academic, and formal lexemes.',
    descriptionKo: 'B2–C1 고급 한자어·사회·학술·격식 어휘와 뉘앙스를 정밀하게 다룹니다.',
    preferredLevels: ['B2', 'C1'],
    preferredDomains: ['politics', 'economics', 'academic', 'science', 'professional'],
    preferHanjaCognates: true,
  },
  {
    id: 'business-japanese',
    labelEn: 'Business & Workplace',
    labelKo: '비즈니스·직장 일본어',
    descriptionEn: 'Formal register, workplace verbs, meetings, and polite expressions.',
    descriptionKo: '직장·회의·이메일·경어와 격식 있는 연어를 우선적으로 학습합니다.',
    preferredLevels: ['B1', 'B2'],
    preferredDomains: ['employment', 'professional', 'economics', 'technology'],
    preferCollocations: true,
  },
  {
    id: 'academic-reading',
    labelEn: 'Academic & Research',
    labelKo: '학술·논문 독해',
    descriptionEn: 'Science, mathematics, economics, and structured academic prose.',
    descriptionKo: '과학·수학·경제·학술 논문에 빈출되는 고급 어휘를 중심으로 추천합니다.',
    preferredLevels: ['B2', 'C1'],
    preferredDomains: ['academic', 'science', 'mathematics', 'economics', 'politics'],
    preferHanjaCognates: true,
  },
  {
    id: 'hanja-accelerated',
    labelEn: 'Hanja-Accelerated (Korean)',
    labelKo: '한자어 가속 학습 (한국어권)',
    descriptionEn: 'Leverage verified Sino-Korean cognates while guarding against false friends.',
    descriptionKo: '검증된 한자 대응 어휘로 속도를 높이고 가짜 동족어 함정을 대비합니다.',
    preferredLevels: ['A2', 'B1', 'B2'],
    preferredDomains: ['education', 'economics', 'politics', 'academic', 'employment'],
    preferHanjaCognates: true,
  },
  {
    id: 'kanji-mastery',
    labelEn: 'Kanji-Led Vocabulary',
    labelKo: '한자 중심 어휘 확장',
    descriptionEn: 'Prioritize attested compounds built from kanji you already know.',
    descriptionKo: '이미 아는 한자로 이루어진 실제 복합어를 우선 연결해 효율을 높입니다.',
    preferredLevels: ['A1', 'A2', 'B1', 'B2'],
    preferredDomains: ['education', 'culture', 'science', 'employment'],
  },
  {
    id: 'active-speaking',
    labelEn: 'Active Speaking & Production',
    labelKo: '능동 말하기·산출 훈련',
    descriptionEn: 'High-utility collocations, verbs, and conversational expressions.',
    descriptionKo: '자연스러운 연어·핵심 동사·상황별 실용 표현의 능동 산출에 집중합니다.',
    preferredLevels: ['A1', 'A2', 'B1'],
    preferredDomains: ['food', 'travel', 'relationships', 'emotions', 'employment'],
    preferCollocations: true,
    preferSpoken: true,
  },
];

// ---------------------------------------------------------------------------
// 2. Smart Dynamic Collections (references canonical IDs, never duplicates FSRS)
// ---------------------------------------------------------------------------

export const DEFAULT_SMART_COLLECTIONS: SmartCollection[] = [
  {
    id: 'smart:high-lapse',
    nameEn: 'High-Lapse Rehabilitation',
    nameKo: '반복 오답 집중 재활',
    descriptionEn: 'Vocabulary with 2+ FSRS lapses that need fresh context or contrast.',
    descriptionKo: 'FSRS 오답(lapse)이 2회 이상 누적되어 새 문맥·대조 훈련이 필요한 어휘.',
    builtIn: true,
    rules: { minLapses: 2, excludeIgnored: true, limit: 120 },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'smart:reading-repeated',
    nameEn: 'Repeated in Personal Reading',
    nameKo: '내 독해에서 반복 등장한 어휘',
    descriptionEn: 'Words encountered 2+ times in your Personal Reader or subtitles not yet established.',
    descriptionKo: '개인 독해·자막에서 2회 이상 만났지만 아직 정착되지 않은 어휘.',
    builtIn: true,
    rules: {
      minReadingEncounters: 2,
      knowledgeStates: ['unseen', 'encountered', 'introduced', 'learning', 'relearning'],
      excludeIgnored: true,
      limit: 120,
    },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'smart:hanja-false-friends',
    nameEn: 'Korean–Japanese False Friends',
    nameKo: '한일 한자어 주의·가짜 동족어',
    descriptionEn: 'Verified Hanja pairs whose Japanese and Korean meanings diverge.',
    descriptionKo: '한자는 같지만 일본어와 한국어 뜻이 달라 주의해야 하는 검증된 어휘.',
    builtIn: true,
    rules: {
      hasHanjaRelation: ['false-friend', 'divergent-meaning', 'changed-meaning'],
      excludeIgnored: true,
      limit: 150,
    },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'smart:collocation-rich',
    nameEn: 'Collocation-Rich Core',
    nameKo: '핵심 연어 보유 어휘',
    descriptionEn: 'Curated entries paired with natural Japanese collocations and usage notes.',
    descriptionKo: '자연스러운 일본어 연어와 사용 노트가 수록된 핵심 어휘 모음.',
    builtIn: true,
    rules: { hasCollocations: true, excludeIgnored: true, limit: 300 },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'smart:bookmarked-review',
    nameEn: 'Bookmarked & Noted',
    nameKo: '북마크·개인 노트 어휘',
    descriptionEn: 'All canonical vocabulary you have bookmarked or annotated.',
    descriptionKo: '직접 북마크하거나 개인 노트를 남긴 어휘를 자동으로 모읍니다.',
    builtIn: true,
    rules: { bookmarkedOnly: true, excludeIgnored: true, limit: 200 },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

export function resolveLexemeAggregateState(
  lexemeId: string,
  targetsByEntity: Map<string, MemoryTarget[]>,
  now = new Date()
): KnowledgeState {
  const list = targetsByEntity.get(lexemeId);
  if (!list || list.length === 0) return 'unseen';
  const states = list.map((t) => getKnowledgeState(t, now));
  if (states.includes('maintenance')) return 'maintenance';
  if (states.includes('established')) return 'established';
  if (states.includes('relearning')) return 'relearning';
  if (states.includes('reviewing')) return 'reviewing';
  if (states.includes('learning')) return 'learning';
  if (states.includes('introduced')) return 'introduced';
  if (states.includes('encountered')) return 'encountered';
  return 'suspended';
}

export function evaluateSmartCollection(
  collection: SmartCollection,
  vocab: LexicalEntry[],
  targets: MemoryTarget[],
  notes: PersonalNote[],
  decks: PersonalDeck[],
  preferences: LearnerPreferences,
  now = new Date()
): LexicalEntry[] {
  const rules = collection.rules;
  const targetsByEntity = new Map<string, MemoryTarget[]>();
  const maxLapsesByEntity = new Map<string, number>();

  for (const t of targets) {
    if (t.entityType !== 'lexeme') continue;
    if (!targetsByEntity.has(t.entityId)) targetsByEntity.set(t.entityId, []);
    targetsByEntity.get(t.entityId)!.push(t);
    const prev = maxLapsesByEntity.get(t.entityId) ?? 0;
    if (t.card.lapses > prev) maxLapsesByEntity.set(t.entityId, t.card.lapses);
  }

  const bookmarkedIds = new Set(notes.filter((n) => n.bookmarked || n.favorite || n.note.trim()).map((n) => n.entityId));
  const deckItemIds = new Set(decks.flatMap((d) => d.itemIds));
  const ignoredIds = new Set(preferences.ignoredLexemeIds || []);
  const encounters = preferences.readingEncounterCounts || {};

  const out: LexicalEntry[] = [];
  const limit = rules.limit ?? 150;

  for (const entry of vocab) {
    if (rules.excludeIgnored && ignoredIds.has(entry.id)) continue;
    if (rules.levels && rules.levels.length > 0 && (!entry.level || !rules.levels.includes(entry.level))) continue;
    if (rules.domains && rules.domains.length > 0) {
      const eDomains = entry.domains || [];
      if (!rules.domains.some((d) => eDomains.includes(d as SemanticDomainId))) continue;
    }
    if (rules.posIncludes) {
      const needle = rules.posIncludes.toLowerCase();
      const hasPos = entry.senses.some((s) => s.pos.some((p) => p.toLowerCase().includes(needle)));
      if (!hasPos) continue;
    }
    if (rules.hasCollocations && (!entry.collocations || entry.collocations.length === 0)) continue;
    if (rules.hasHanjaRelation && rules.hasHanjaRelation.length > 0) {
      if (!entry.hanjaLink || !rules.hasHanjaRelation.includes(entry.hanjaLink.relation)) continue;
    }
    if (rules.bookmarkedOnly && !bookmarkedIds.has(entry.id)) continue;
    if (rules.inPersonalDeck && !deckItemIds.has(entry.id)) continue;
    if (rules.minLapses !== undefined && (maxLapsesByEntity.get(entry.id) ?? 0) < rules.minLapses) continue;
    if (rules.minReadingEncounters !== undefined && (encounters[entry.id] ?? 0) < rules.minReadingEncounters) continue;
    if (rules.knowledgeStates && rules.knowledgeStates.length > 0) {
      const state = resolveLexemeAggregateState(entry.id, targetsByEntity, now);
      if (!rules.knowledgeStates.includes(state)) continue;
    }
    out.push(entry);
    if (out.length >= limit) break;
  }
  return out;
}

// ---------------------------------------------------------------------------
// 3. Word Family Explorer (distinguishes linguistic relations vs incidental overlap)
// ---------------------------------------------------------------------------

export interface WordFamilyMember {
  entry: LexicalEntry;
  connectionKind:
    | 'curated-relation'
    | 'shared-prefix-kanji'
    | 'shared-suffix-kanji'
    | 'shared-kanji-compound'
    | 'same-reading-homophone'
    | 'shared-domain';
  relationLabelEn: string;
  relationLabelKo: string;
  isLinguistic: boolean; // true for curated/morphological/compound, false for incidental homophone/domain
  knowledgeState: KnowledgeState;
}

export interface WordFamilyGraph {
  root: LexicalEntry;
  curatedRelations: WordFamilyMember[];
  sharedKanjiCompounds: WordFamilyMember[];
  affixFamily: WordFamilyMember[];
  homophones: WordFamilyMember[];
  semanticNeighbors: WordFamilyMember[];
}

export function buildWordFamily(
  root: LexicalEntry,
  allVocab: LexicalEntry[],
  vocabById: Map<string, LexicalEntry>,
  targets: MemoryTarget[],
  now = new Date()
): WordFamilyGraph {
  const targetsByEntity = new Map<string, MemoryTarget[]>();
  for (const t of targets) {
    if (t.entityType !== 'lexeme') continue;
    if (!targetsByEntity.has(t.entityId)) targetsByEntity.set(t.entityId, []);
    targetsByEntity.get(t.entityId)!.push(t);
  }
  const getState = (id: string) => resolveLexemeAggregateState(id, targetsByEntity, now);

  const curatedRelations: WordFamilyMember[] = [];
  const seenCurated = new Set<string>([root.id]);

  if (root.relations) {
    const labelMap: Record<string, [string, string]> = {
      'transitivity-pair': ['Transitivity pair', '자·타동사 쌍'],
      'near-synonym': ['Near-synonym', '유의어'],
      antonym: ['Antonym', '반의어'],
      'register-pair': ['Register pair', '격식·문체 대조'],
      homophone: ['Homophone', '동음이의어'],
      'false-friend': ['False friend', '주의 어휘'],
      'same-kanji-family': ['Kanji family', '공통 한자 가족'],
    };
    for (const rel of root.relations) {
      const target = vocabById.get(rel.targetId);
      if (!target || seenCurated.has(target.id)) continue;
      seenCurated.add(target.id);
      const [en, ko] = labelMap[rel.type] || [rel.type, rel.type];
      curatedRelations.push({
        entry: target,
        connectionKind: 'curated-relation',
        relationLabelEn: rel.noteEn ? `${en} · ${rel.noteEn}` : en,
        relationLabelKo: rel.noteKo ? `${ko} · ${rel.noteKo}` : ko,
        isLinguistic: rel.type !== 'homophone',
        knowledgeState: getState(target.id),
      });
    }
  }

  const rootKanji = root.constituentKanji || [];
  const firstKanji = rootKanji[0];
  const lastKanji = rootKanji[rootKanji.length - 1];
  const rootDomains = new Set(root.domains || []);

  const affixFamily: WordFamilyMember[] = [];
  const sharedKanjiCompounds: WordFamilyMember[] = [];
  const homophones: WordFamilyMember[] = [];
  const semanticNeighbors: WordFamilyMember[] = [];

  for (const cand of allVocab) {
    if (cand.id === root.id) continue;

    // Exact reading homophone (incidental phonological overlap)
    if (cand.primaryReading === root.primaryReading && cand.primaryForm !== root.primaryForm && homophones.length < 10) {
      homophones.push({
        entry: cand,
        connectionKind: 'same-reading-homophone',
        relationLabelEn: `Same reading (${root.primaryReading}) — incidental overlap`,
        relationLabelKo: `동일 읽기 (${root.primaryReading}) — 동음이의어`,
        isLinguistic: false,
        knowledgeState: getState(cand.id),
      });
    }

    if (seenCurated.has(cand.id)) continue;

    // Prefix / Suffix morphological kanji family
    if (rootKanji.length >= 1 && cand.constituentKanji.length >= 2) {
      if (firstKanji && cand.primaryForm.startsWith(firstKanji) && affixFamily.length < 12) {
        affixFamily.push({
          entry: cand,
          connectionKind: 'shared-prefix-kanji',
          relationLabelEn: `Prefix kanji 「${firstKanji}〜」`,
          relationLabelKo: `공통 앞 한자 「${firstKanji}〜」`,
          isLinguistic: true,
          knowledgeState: getState(cand.id),
        });
        continue;
      }
      if (lastKanji && lastKanji !== firstKanji && cand.primaryForm.endsWith(lastKanji) && affixFamily.length < 12) {
        affixFamily.push({
          entry: cand,
          connectionKind: 'shared-suffix-kanji',
          relationLabelEn: `Suffix kanji 「〜${lastKanji}」`,
          relationLabelKo: `공통 뒤 한자 「〜${lastKanji}」`,
          isLinguistic: true,
          knowledgeState: getState(cand.id),
        });
        continue;
      }
      const overlap = rootKanji.filter((k) => cand.constituentKanji.includes(k));
      if (overlap.length > 0 && sharedKanjiCompounds.length < 14) {
        sharedKanjiCompounds.push({
          entry: cand,
          connectionKind: 'shared-kanji-compound',
          relationLabelEn: `Shares kanji 「${overlap.join('・')}」`,
          relationLabelKo: `공통 한자 「${overlap.join('・')}」`,
          isLinguistic: true,
          knowledgeState: getState(cand.id),
        });
        continue;
      }
    }

    // Semantic domain neighbor (only if sharing domain AND same CEFR level)
    if (
      semanticNeighbors.length < 10 &&
      rootDomains.size > 0 &&
      cand.level === root.level &&
      cand.domains &&
      cand.domains.some((d) => rootDomains.has(d))
    ) {
      const sharedDom = cand.domains.find((d) => rootDomains.has(d))!;
      semanticNeighbors.push({
        entry: cand,
        connectionKind: 'shared-domain',
        relationLabelEn: `Same domain (${sharedDom})`,
        relationLabelKo: `같은 의미 영역 (${sharedDom})`,
        isLinguistic: false,
        knowledgeState: getState(cand.id),
      });
    }
  }

  return {
    root,
    curatedRelations,
    sharedKanjiCompounds,
    affixFamily,
    homophones,
    semanticNeighbors,
  };
}

// ---------------------------------------------------------------------------
// 4. Kanji Compound Builder & Attested Compound Inference Lab
// ---------------------------------------------------------------------------

export interface AttestedCompoundResult {
  entry: LexicalEntry;
  matchedKanji: string[];
  knowledgeState: KnowledgeState;
  allConstituentsKnown: boolean;
}

/**
 * Strictly searches attested canonical vocabulary entries containing ALL selected kanji.
 * Never fabricates non-existent Japanese compounds.
 */
export function exploreAttestedCompounds(
  selectedKanji: string[],
  vocab: LexicalEntry[],
  targets: MemoryTarget[],
  knownKanjiLiterals: Set<string>,
  now = new Date()
): AttestedCompoundResult[] {
  const clean = selectedKanji.map((k) => k.trim()).filter(Boolean);
  if (clean.length === 0) return [];

  const targetsByEntity = new Map<string, MemoryTarget[]>();
  for (const t of targets) {
    if (t.entityType !== 'lexeme') continue;
    if (!targetsByEntity.has(t.entityId)) targetsByEntity.set(t.entityId, []);
    targetsByEntity.get(t.entityId)!.push(t);
  }

  const levelRank: Record<CEFRLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
  const matches: AttestedCompoundResult[] = [];

  for (const entry of vocab) {
    if (entry.constituentKanji.length < 2) continue;
    if (!clean.every((k) => entry.primaryForm.includes(k))) continue;
    const allConstituentsKnown = entry.constituentKanji.every((k) => knownKanjiLiterals.has(k));
    matches.push({
      entry,
      matchedKanji: clean,
      knowledgeState: resolveLexemeAggregateState(entry.id, targetsByEntity, now),
      allConstituentsKnown,
    });
  }

  matches.sort((a, b) => {
    const la = a.entry.level ? levelRank[a.entry.level] : 6;
    const lb = b.entry.level ? levelRank[b.entry.level] : 6;
    if (la !== lb) return la - lb;
    return a.entry.primaryForm.length - b.entry.primaryForm.length;
  });

  return matches.slice(0, 60);
}

export interface CompoundInferenceQuestion {
  entry: LexicalEntry;
  constituents: { literal: string; meaningsEn: string[]; meaningsKo: string[]; onYomi: string[]; koreanHangul: string[] }[];
  options: { lexemeId: string; meaningEn: string; meaningKo: string }[];
  correctLexemeId: string;
}

/**
 * Generates an attested compound-meaning inference challenge from canonical vocabulary.
 * NOTE: Inference success is tracked separately from FSRS independent recall mastery.
 */
export function buildCompoundInferenceChallenge(
  vocab: LexicalEntry[],
  kanjiByLiteral: Map<string, KanjiEntry>,
  preferredLevel: CEFRLevel,
  count = 8
): CompoundInferenceQuestion[] {
  const candidates = vocab.filter(
    (v) =>
      v.constituentKanji.length === 2 &&
      v.senses[v.instructionSense??0]?.en?.[0] &&
      v.constituentKanji.every((k) => kanjiByLiteral.has(k)) &&
      (v.level === preferredLevel || v.level === 'A2' || v.level === 'B1')
  );
  if (candidates.length < 4) return [];

  // Deterministic spread sampling across the candidate pool
  const step = Math.max(1, Math.floor(candidates.length / Math.max(1, count * 2)));
  const picked: LexicalEntry[] = [];
  for (let i = 0; i < candidates.length && picked.length < count; i += step) {
    picked.push(candidates[i]);
  }

  return picked.map((entry, idx) => {
    const distractors: LexicalEntry[] = [];
    for (let j = 1; distractors.length < 3 && j < candidates.length; j++) {
      const d = candidates[(idx * 17 + j * 13) % candidates.length];
      if (d.id !== entry.id && d.senses[d.instructionSense??0].en[0] !== entry.senses[entry.instructionSense??0].en[0] && !distractors.some((x) => x.id === d.id)) {
        distractors.push(d);
      }
    }
    const rawOpts = [entry, ...distractors].map((item) => ({
      lexemeId: item.id,
      meaningEn: item.senses[item.instructionSense??0].en.slice(0, 2).join('; '),
      meaningKo: item.senses[item.instructionSense??0].koGradable ? item.senses[item.instructionSense??0].ko.slice(0, 2).join(', ') : item.senses[item.instructionSense??0].en[0],
    }));
    // Deterministic rotation so correct option is not always index 0
    const shift = idx % rawOpts.length;
    const options = [...rawOpts.slice(shift), ...rawOpts.slice(0, shift)];

    return {
      entry,
      constituents: entry.constituentKanji.map((lit) => {
        const k = kanjiByLiteral.get(lit)!;
        return {
          literal: lit,
          meaningsEn: k.meaningsEn.slice(0, 2),
          meaningsKo: k.meaningsKo.slice(0, 2),
          onYomi: k.onYomi.slice(0, 2),
          koreanHangul: k.koreanHangul.slice(0, 2),
        };
      }),
      options,
      correctLexemeId: entry.id,
    };
  });
}

// ---------------------------------------------------------------------------
// 5. Knowledge-Aware Vocabulary Recommendation Engine (Deterministic & Explainable)
// ---------------------------------------------------------------------------

export interface RecommendedLexeme {
  entry: LexicalEntry;
  score: number;
  reasonsEn: string[];
  reasonsKo: string[];
}

export function recommendNextVocabulary(params: {
  vocab: LexicalEntry[];
  targets: MemoryTarget[];
  confusions: ConfusionRecord[];
  preferences: LearnerPreferences;
  limit?: number;
  now?: Date;
}): RecommendedLexeme[] {
  const { vocab, targets, confusions, preferences, limit = 10, now = new Date() } = params;

  const activeGoal =
    LEARNING_GOAL_PRESETS.find((g) => g.id === preferences.activeGoalPreset) || LEARNING_GOAL_PRESETS[0];
  const ignoredIds = new Set(preferences.ignoredLexemeIds || []);
  const familiarityMap = preferences.familiarityMap || {};
  const readingEncounters = preferences.readingEncounterCounts || {};

  // Build sets of already-studied lexemes & known kanji
  const studiedLexemeIds = new Set<string>();
  const knownKanji = new Set<string>();
  const confusedLexemeIds = new Set<string>();

  for (const t of targets) {
    const st = getKnowledgeState(t, now);
    if (t.entityType === 'lexeme') {
      if (st !== 'unseen') studiedLexemeIds.add(t.entityId);
    } else if (t.entityType === 'kanji') {
      if (st === 'reviewing' || st === 'established' || st === 'maintenance') {
        const lit = t.entityId.startsWith('kanji:U+')
          ? String.fromCodePoint(parseInt(t.entityId.slice(8), 16))
          : t.entityId;
        knownKanji.add(lit);
      }
    }
  }

  for (const c of confusions) {
    if (c.entityType === 'lexeme' && c.occurrences > c.resolvedCount) {
      confusedLexemeIds.add(c.targetEntityId);
      confusedLexemeIds.add(c.confusedWithEntityId);
    }
  }

  const levelRank: Record<CEFRLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
  const selectedRank = levelRank[preferences.selectedLevel] || 1;
  const preferredLevelSet = new Set(activeGoal.preferredLevels);
  const preferredDomainSet = new Set(activeGoal.preferredDomains);

  const scored: RecommendedLexeme[] = [];

  for (const entry of vocab) {
    if (studiedLexemeIds.has(entry.id)) continue;
    if (ignoredIds.has(entry.id)) continue;
    const fam = familiarityMap[entry.id];
    if (fam && (fam.level === 'ignore' || fam.level === 'can-use-actively')) continue;

    let score = 0;
    const reasonsEn: string[] = [];
    const reasonsKo: string[] = [];

    // 1. Level readiness
    const eRank = entry.level ? levelRank[entry.level] : 6;
    if (entry.level === preferences.selectedLevel) {
      score += 26;
      reasonsEn.push(`${entry.level} active level`);
      reasonsKo.push(`${entry.level} 현재 학습 단계`);
    } else if (preferredLevelSet.has(entry.level as CEFRLevel) && Math.abs(eRank - selectedRank) <= 1) {
      score += 18;
    } else if (eRank > selectedRank + 1) {
      continue; // Skip far-above-level entries to avoid overwhelm
    }

    // 2. Repeated in Personal Reader / Immersion
    const enc = readingEncounters[entry.id] || 0;
    if (enc > 0) {
      score += Math.min(36, enc * 14);
      reasonsEn.push(`Seen ${enc}× in your reading`);
      reasonsKo.push(`내 독해에서 ${enc}회 등장`);
    }

    // 3. Uses already-known kanji
    if (entry.constituentKanji.length > 0 && knownKanji.size > 0) {
      const knownCount = entry.constituentKanji.filter((k) => knownKanji.has(k)).length;
      if (knownCount === entry.constituentKanji.length) {
        score += 24;
        reasonsEn.push('All kanji known');
        reasonsKo.push('구성 한자 모두 학습됨');
      } else if (knownCount > 0) {
        score += 11;
        reasonsEn.push(`Uses known kanji 「${entry.constituentKanji.find((k) => knownKanji.has(k))}」`);
        reasonsKo.push(`아는 한자 「${entry.constituentKanji.find((k) => knownKanji.has(k))}」 포함`);
      }
    }

    // 4. Goal domain match
    const matchedDomain = (entry.domains || []).find((d) => preferredDomainSet.has(d));
    if (matchedDomain) {
      score += 16;
      reasonsEn.push(`Matches ${activeGoal.labelEn}`);
      reasonsKo.push(`${activeGoal.labelKo} 목표 일치`);
    }

    // 5. Collocation richness & frequency utility
    if (entry.collocations && entry.collocations.length > 0) {
      score += activeGoal.preferCollocations ? 14 : 7;
      if (reasonsEn.length < 2) {
        reasonsEn.push('High-utility collocations');
        reasonsKo.push('핵심 연어 수록');
      }
    }
    if (entry.frequencyTier === 'core-spoken' || entry.frequencyTier === 'high-common') {
      score += activeGoal.preferSpoken ? 12 : 6;
    }

    // 6. Hanja cognate acceleration (for Korean-mode / Hanja goal)
    if (
      (preferences.hanjaBridgeEnabled || activeGoal.preferHanjaCognates) &&
      entry.hanjaLink?.verified &&
      (entry.hanjaLink.relation === 'strong-equivalent' || entry.hanjaLink.relation === 'close-equivalent')
    ) {
      score += activeGoal.preferHanjaCognates ? 18 : 8;
      if (reasonsEn.length < 2) {
        reasonsEn.push(`Hanja bridge (${entry.hanjaLink.koreanWord || entry.hanjaLink.hanja})`);
        reasonsKo.push(`한자어 대응 (${entry.hanjaLink.koreanWord || entry.hanjaLink.hanja})`);
      }
    }

    // 7. Familiarity triage verification priority
    if (fam && fam.needsVerification) {
      score += 15;
      reasonsEn.push('Quick verification check');
      reasonsKo.push('인지도 빠른 검증 필요');
    }

    // 8. Confusion cluster penalty (avoid introducing two similar/confused words together)
    if (confusedLexemeIds.has(entry.id)) {
      score += 10;
    }

    if (score > 0) {
      if (reasonsEn.length === 0) {
        reasonsEn.push(`${entry.level || 'Core'} curriculum progression`);
        reasonsKo.push(`${entry.level || '핵심'} 커리큘럼 권장 어휘`);
      }
      scored.push({
        entry,
        score,
        reasonsEn: reasonsEn.slice(0, 2),
        reasonsKo: reasonsKo.slice(0, 2),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  // De-cluster: avoid picking two entries with the exact same reading or identical first kanji back-to-back
  const selected: RecommendedLexeme[] = [];
  const usedReadings = new Set<string>();
  const firstKanjiCounts = new Map<string, number>();

  for (const item of scored) {
    if (selected.length >= limit) break;
    if (usedReadings.has(item.entry.primaryReading)) continue;
    const fk = item.entry.constituentKanji[0];
    if (fk && (firstKanjiCounts.get(fk) || 0) >= 2) continue;
    usedReadings.add(item.entry.primaryReading);
    if (fk) firstKanjiCounts.set(fk, (firstKanjiCounts.get(fk) || 0) + 1);
    selected.push(item);
  }

  return selected;
}

// ---------------------------------------------------------------------------
// 6. Reading Difficulty Estimation & Reading Preparation Workflow
// ---------------------------------------------------------------------------

export interface ReadingDifficultyReport {
  coverage: CoverageStats;
  difficultyBand: 'accessible' | 'stretch' | 'challenging' | 'intensive';
  difficultyLabelEn: string;
  difficultyLabelKo: string;
  unknownKanjiCount: number;
  unknownKanjiSample: string[];
  repeatedUnknownWords: {
    lexemeId: string;
    form: string;
    reading: string;
    occurrences: number;
    level?: CEFRLevel;
  }[];
  levelDistribution: Record<CEFRLevel | 'reference', number>;
  disclaimerEn: string;
  disclaimerKo: string;
}

const KANJI_CHAR_RE = /[\u4e00-\u9faf]/;

export function computeReadingDifficulty(params: {
  rawText: string;
  spans: TokenizedSpan[];
  coverage: CoverageStats;
  vocabById: Map<string, LexicalEntry>;
  establishedLexemeIds: Set<string>;
  knownKanjiLiterals: Set<string>;
}): ReadingDifficultyReport {
  const { rawText, spans, coverage, vocabById, establishedLexemeIds, knownKanjiLiterals } = params;

  const uniqueUnknownKanji = new Set<string>();
  for (const ch of rawText) {
    if (KANJI_CHAR_RE.test(ch) && !knownKanjiLiterals.has(ch)) {
      uniqueUnknownKanji.add(ch);
    }
  }

  const unknownCounts = new Map<string, { form: string; reading: string; occurrences: number; level?: CEFRLevel }>();
  const levelDistribution: Record<CEFRLevel | 'reference', number> = {
    A1: 0,
    A2: 0,
    B1: 0,
    B2: 0,
    C1: 0,
    reference: 0,
  };

  for (const sp of spans) {
    if (sp.kind !== 'lexical' || !sp.matchedLexemeId) continue;
    const entry = vocabById.get(sp.matchedLexemeId);
    const lvl = entry?.level || 'reference';
    levelDistribution[lvl]++;

    if (!establishedLexemeIds.has(sp.matchedLexemeId)) {
      const prev = unknownCounts.get(sp.matchedLexemeId);
      if (prev) {
        prev.occurrences++;
      } else {
        unknownCounts.set(sp.matchedLexemeId, {
          form: sp.matchedForm || sp.surface,
          reading: sp.matchedReading || '',
          occurrences: 1,
          level: entry?.level,
        });
      }
    }
  }

  const repeatedUnknownWords = Array.from(unknownCounts.entries())
    .map(([lexemeId, v]) => ({ lexemeId, ...v }))
    .sort((a, b) => b.occurrences - a.occurrences)
    .slice(0, 30);

  const pct = coverage.tokenEstablishedPercent;
  let difficultyBand: ReadingDifficultyReport['difficultyBand'] = 'intensive';
  let difficultyLabelEn = 'Intensive Study Text';
  let difficultyLabelKo = '집중 정독 텍스트';

  if (pct >= 85) {
    difficultyBand = 'accessible';
    difficultyLabelEn = 'Comfortable Reading';
    difficultyLabelKo = '편안한 독해 수준';
  } else if (pct >= 65) {
    difficultyBand = 'stretch';
    difficultyLabelEn = 'Optimal Stretch';
    difficultyLabelKo = '적정 도전 수준';
  } else if (pct >= 40) {
    difficultyBand = 'challenging';
    difficultyLabelEn = 'Challenging (Prep Recommended)';
    difficultyLabelKo = '도전적 (사전 준비 권장)';
  }

  return {
    coverage,
    difficultyBand,
    difficultyLabelEn,
    difficultyLabelKo,
    unknownKanjiCount: uniqueUnknownKanji.size,
    unknownKanjiSample: Array.from(uniqueUnknownKanji).slice(0, 24),
    repeatedUnknownWords,
    levelDistribution,
    disclaimerEn:
      'Vocabulary-based estimate only; grammatical complexity, idioms, and discourse nuance are not scored here.',
    disclaimerKo:
      '어휘 인지도 기반 추정치이며, 문법 복잡도·관용 표현·문맥 난이도는 별도 평가되지 않습니다.',
  };
}

export function buildReadingPreparationSet(
  report: ReadingDifficultyReport,
  depth: 'light' | 'standard' | 'thorough'
): string[] {
  const maxItems = depth === 'light' ? 8 : depth === 'standard' ? 16 : 28;
  return report.repeatedUnknownWords.slice(0, maxItems).map((w) => w.lexemeId);
}

// ---------------------------------------------------------------------------
// 7. Difficult-Word Rehabilitation Workflow
// ---------------------------------------------------------------------------

export interface RehabilitationPlan {
  entityId: string;
  entry: LexicalEntry;
  lapses: number;
  failureRate: number;
  weakAbilities: TargetAbility[];
  confusedWith: LexicalEntry[];
  recommendationsEn: string[];
  recommendationsKo: string[];
}

export function buildRehabilitationPlans(
  targets: MemoryTarget[],
  confusions: ConfusionRecord[],
  vocabById: Map<string, LexicalEntry>
): RehabilitationPlan[] {
  const byEntity = new Map<string, MemoryTarget[]>();
  for (const t of targets) {
    if (t.entityType !== 'lexeme' || t.suspended) continue;
    if (!byEntity.has(t.entityId)) byEntity.set(t.entityId, []);
    byEntity.get(t.entityId)!.push(t);
  }

  const confByEntity = new Map<string, Set<string>>();
  for (const c of confusions) {
    if (c.entityType !== 'lexeme' || c.occurrences <= c.resolvedCount) continue;
    if (!confByEntity.has(c.targetEntityId)) confByEntity.set(c.targetEntityId, new Set());
    confByEntity.get(c.targetEntityId)!.add(c.confusedWithEntityId);
  }

  const plans: RehabilitationPlan[] = [];

  for (const [entityId, list] of byEntity.entries()) {
    const entry = vocabById.get(entityId);
    if (!entry) continue;
    const totalLapses = list.reduce((acc, t) => acc + t.card.lapses, 0);
    const totalFail = list.reduce((acc, t) => acc + t.directFailureCount, 0);
    const totalSucc = list.reduce((acc, t) => acc + t.directSuccessCount, 0);
    const totalAttempts = totalFail + totalSucc;
    const failureRate = totalAttempts > 0 ? totalFail / totalAttempts : 0;
    const confSet = confByEntity.get(entityId);

    if (totalLapses < 2 && totalFail < 2 && (!confSet || confSet.size === 0)) continue;

    const weakAbilities = list
      .filter((t) => t.card.lapses > 0 || t.directFailureCount > 0)
      .map((t) => t.ability);

    const confusedWith = Array.from(confSet || [])
      .map((id) => vocabById.get(id))
      .filter((x): x is LexicalEntry => Boolean(x));

    const recommendationsEn: string[] = [];
    const recommendationsKo: string[] = [];

    if (confusedWith.length > 0) {
      recommendationsEn.push(`Contrast directly with ${confusedWith.map((c) => c.primaryForm).join(', ')}`);
      recommendationsKo.push(`혼동 어휘(${confusedWith.map((c) => c.primaryForm).join(', ')})와 직접 대조 훈련`);
    }
    if (entry.collocations && entry.collocations.length > 0) {
      recommendationsEn.push(`Anchor via collocation: ${entry.collocations[0].ja}`);
      recommendationsKo.push(`자연스러운 연어로 기억 고정: ${entry.collocations[0].ja}`);
    }
    if (entry.hanjaLink?.verified) {
      recommendationsEn.push(`Use Hanja Bridge (${entry.hanjaLink.koreanWord || entry.hanjaLink.hanja})`);
      recommendationsKo.push(`한자어 브리지 활용 (${entry.hanjaLink.koreanWord || entry.hanjaLink.hanja})`);
    }
    if (entry.examples.length > 1) {
      recommendationsEn.push('Study with an alternative example sentence');
      recommendationsKo.push('다른 예문 문맥으로 재학습');
    }
    if (totalLapses >= 4) {
      recommendationsEn.push('Consider suspending briefly to break interference fatigue');
      recommendationsKo.push('간섭 피로를 줄이기 위해 잠시 보류(Suspend) 후 재도전 고려');
    }

    plans.push({
      entityId,
      entry,
      lapses: totalLapses,
      failureRate: Math.round(failureRate * 100),
      weakAbilities,
      confusedWith,
      recommendationsEn,
      recommendationsKo,
    });
  }

  plans.sort((a, b) => b.lapses - a.lapses || b.failureRate - a.failureRate);
  return plans.slice(0, 40);
}

// ---------------------------------------------------------------------------
// 8. Personal Lexical Knowledge Map, Breadth vs. Depth & Learning Efficiency
// ---------------------------------------------------------------------------

export interface KnowledgeMapReport {
  totalCurated: number;
  breadth: {
    establishedAny: number;
    reviewingAny: number;
    learningAny: number;
    unseen: number;
  };
  depthByAbility: {
    ability: TargetAbility;
    labelEn: string;
    labelKo: string;
    introduced: number;
    established: number;
    avgStabilityDays: number;
  }[];
  domainProgress: {
    domain: SemanticDomainId;
    total: number;
    introduced: number;
    established: number;
  }[];
  posProgress: {
    pos: string;
    labelEn: string;
    labelKo: string;
    total: number;
    established: number;
  }[];
  efficiencyInsights: {
    titleEn: string;
    titleKo: string;
    detailEn: string;
    detailKo: string;
    honestyNoteEn: string;
    honestyNoteKo: string;
  }[];
  timelineByMonth: {
    month: string; // YYYY-MM
    reviews: number;
    independentSuccessRate: number;
  }[];
}

export function computeKnowledgeMap(params: {
  vocab: LexicalEntry[];
  targets: MemoryTarget[];
  reviewEvents: ReviewEvent[];
  now?: Date;
}): KnowledgeMapReport {
  const { vocab, targets, reviewEvents, now = new Date() } = params;

  const targetsByEntity = new Map<string, MemoryTarget[]>();
  for (const t of targets) {
    if (!targetsByEntity.has(t.entityId)) targetsByEntity.set(t.entityId, []);
    targetsByEntity.get(t.entityId)!.push(t);
  }

  let establishedAny = 0;
  let reviewingAny = 0;
  let learningAny = 0;
  let unseen = 0;

  const domainMap = new Map<SemanticDomainId, { total: number; introduced: number; established: number }>();
  const posBuckets: Record<string, { labelEn: string; labelKo: string; total: number; established: number }> = {
    noun: { labelEn: 'Nouns', labelKo: '명사', total: 0, established: 0 },
    verb: { labelEn: 'Verbs', labelKo: '동사', total: 0, established: 0 },
    adj: { labelEn: 'Adjectives', labelKo: '형용사', total: 0, established: 0 },
    adv: { labelEn: 'Adverbs', labelKo: '부사', total: 0, established: 0 },
    expr: { labelEn: 'Expressions & Other', labelKo: '표현·기타', total: 0, established: 0 },
  };

  for (const entry of vocab) {
    const st = resolveLexemeAggregateState(entry.id, targetsByEntity, now);
    const isEst = st === 'established' || st === 'maintenance';
    const isIntro = st !== 'unseen';

    if (isEst) establishedAny++;
    else if (st === 'reviewing') reviewingAny++;
    else if (st === 'learning' || st === 'introduced' || st === 'relearning' || st === 'encountered') learningAny++;
    else unseen++;

    for (const d of entry.domains || []) {
      const cur = domainMap.get(d) || { total: 0, introduced: 0, established: 0 };
      cur.total++;
      if (isIntro) cur.introduced++;
      if (isEst) cur.established++;
      domainMap.set(d, cur);
    }

    const posStr = (entry.senses[entry.instructionSense??0]?.pos || []).join(' ').toLowerCase();
    let bucket = 'expr';
    if (posStr.includes('v5') || posStr.includes('v1') || posStr.includes('vs') || posStr.includes('verb')) bucket = 'verb';
    else if (posStr.includes('adj')) bucket = 'adj';
    else if (posStr.includes('adv')) bucket = 'adv';
    else if (posStr.includes('n')) bucket = 'noun';
    posBuckets[bucket].total++;
    if (isEst) posBuckets[bucket].established++;
  }

  const abilityMeta: [TargetAbility, string, string][] = [
    ['vocab-meaning', 'Receptive Meaning', '수용 의미 이해'],
    ['vocab-reading', 'Kanji Reading', '한자 읽기'],
    ['vocab-production', 'Active Production', '능동 산출'],
    ['vocab-listening', 'Listening Recall', '청해 회상'],
    ['kanji-meaning', 'Kanji Meaning', '한자 뜻'],
    ['kanji-context-reading', 'Kanji Context Reading', '한자 문맥 읽기'],
  ];

  const depthByAbility = abilityMeta.map(([ability, labelEn, labelKo]) => {
    const matching = targets.filter((t) => t.ability === ability);
    let est = 0;
    let stabSum = 0;
    for (const t of matching) {
      const st = getKnowledgeState(t, now);
      if (st === 'established' || st === 'maintenance') est++;
      stabSum += t.card.stability || 0;
    }
    return {
      ability,
      labelEn,
      labelKo,
      introduced: matching.length,
      established: est,
      avgStabilityDays: matching.length > 0 ? Math.round((stabSum / matching.length) * 10) / 10 : 0,
    };
  });

  // Transparent descriptive insights (never claiming unsupported causality)
  const efficiencyInsights: KnowledgeMapReport['efficiencyInsights'] = [];
  const activeEvents = reviewEvents.filter((e) => !e.undoneByEventId && !e.isUndoOfEventId);

  if (activeEvents.length >= 10) {
    const prod = depthByAbility.find((a) => a.ability === 'vocab-production');
    const mean = depthByAbility.find((a) => a.ability === 'vocab-meaning');
    if (mean && prod && mean.introduced > 0) {
      const ratio = Math.round((prod.established / Math.max(1, mean.established)) * 100);
      efficiencyInsights.push({
        titleEn: 'Receptive vs. Active Depth Gap',
        titleKo: '수용 이해 대 능동 산출 격차',
        detailEn: `${mean.established} established receptive meanings vs. ${prod.established} established active production targets (${Number.isFinite(ratio) ? ratio : 0}%).`,
        detailKo: `수용 의미 정착 ${mean.established}개 대비 능동 산출 정착 ${prod.established}개(${Number.isFinite(ratio) ? ratio : 0}%).`,
        honestyNoteEn: 'Observed directly from your separate ability memory targets.',
        honestyNoteKo: '능력별 독립 FSRS 기억 목표 기록에서 직접 집계한 관찰치입니다.',
      });
    }

    const totalGood = activeEvents.filter((e) => e.rating === 'Good' || e.rating === 'Easy').length;
    const rate = Math.round((totalGood / activeEvents.length) * 100);
    efficiencyInsights.push({
      titleEn: 'Observed Review Retention Rate',
      titleKo: '관찰된 복습 정답률',
      detailEn: `${rate}% of ${activeEvents.length} recorded reviews were rated Good or Easy.`,
      detailKo: `기록된 총 ${activeEvents.length}회 복습 중 ${rate}%가 Good 또는 Easy로 완료되었습니다.`,
      honestyNoteEn: 'Descriptive historical ratio; true long-term retention depends on interval spacing.',
      honestyNoteKo: '누적 복습 기록의 기술 통계이며, 실제 장기 파지율은 복습 간격에 따라 달라집니다.',
    });
  } else {
    efficiencyInsights.push({
      titleEn: 'Building Your Empirical Baseline',
      titleKo: '학습 데이터 축적 중',
      detailEn: 'Complete at least 10 scheduled reviews to unlock personal efficiency comparisons across abilities.',
      detailKo: '최소 10회 이상의 FSRS 복습을 완료하면 능력별 학습 효율 비교가 표시됩니다.',
      honestyNoteEn: 'Kotoba never fabricates analytics before sufficient personal evidence exists.',
      honestyNoteKo: 'Kotoba는 충분한 개인 학습 기록이 쌓이기 전에 추정 통계를 만들지 않습니다.',
    });
  }

  // Monthly progress timeline
  const monthBuckets = new Map<string, { reviews: number; good: number }>();
  for (const ev of activeEvents) {
    const m = (ev.localDate || ev.timestamp || '').slice(0, 7);
    if (!m || m.length !== 7) continue;
    const cur = monthBuckets.get(m) || { reviews: 0, good: 0 };
    cur.reviews++;
    if (ev.outcome === 'correct' && ev.countsAsIndependent) cur.good++;
    monthBuckets.set(m, cur);
  }
  const timelineByMonth = Array.from(monthBuckets.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12)
    .map(([month, v]) => ({
      month,
      reviews: v.reviews,
      independentSuccessRate: v.reviews > 0 ? Math.round((v.good / v.reviews) * 100) : 0,
    }));

  return {
    totalCurated: vocab.length,
    breadth: { establishedAny, reviewingAny, learningAny, unseen },
    depthByAbility,
    domainProgress: Array.from(domainMap.entries())
      .map(([domain, v]) => ({ domain, ...v }))
      .sort((a, b) => b.total - a.total),
    posProgress: Object.entries(posBuckets).map(([pos, v]) => ({ pos, ...v })),
    efficiencyInsights,
    timelineByMonth,
  };
}

// ---------------------------------------------------------------------------
// 9. Interactive Review Workload Forecaster (Honest Scheduled vs. Simulated Split)
// ---------------------------------------------------------------------------

export interface WorkloadForecastDay {
  dayOffset: number; // 0 = today, 1 = tomorrow, ...
  dateLabel: string;
  scheduledDueCount: number; // Exact count from existing FSRS due timestamps
  simulatedNewReviews: number; // Modeled repeat reviews generated by new intake + desired retention
  totalProjected: number;
  estimatedMinutes: number;
}

export interface WorkloadForecastSummary {
  horizonDays: number;
  dailyNewItems: number;
  desiredRetention: number;
  days: WorkloadForecastDay[];
  avgDailyTotal: number;
  peakDailyTotal: number;
  estimatedAvgMinutes: number;
  methodologyNoteEn: string;
  methodologyNoteKo: string;
}

/**
 * Separates exact known FSRS due counts from simulated future reviews generated by new daily intake.
 */
export function simulateReviewWorkload(params: {
  targets: MemoryTarget[];
  dailyNewItems: number;
  desiredRetention: number;
  horizonDays?: number;
  now?: Date;
}): WorkloadForecastSummary {
  const { targets, dailyNewItems, desiredRetention, horizonDays = 30, now = new Date() } = params;
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const msPerDay = 86_400_000;

  // 1. Exact known FSRS scheduled due counts per day bucket
  const knownDueByDay = new Array<number>(horizonDays).fill(0);
  for (const t of targets) {
    if (t.suspended) continue;
    const dueMs = Date.parse(t.card.due);
    if (!Number.isFinite(dueMs)) continue;
    const diffDays = Math.floor((dueMs - startOfToday) / msPerDay);
    if (diffDays <= 0) {
      knownDueByDay[0]++;
    } else if (diffDays < horizonDays) {
      knownDueByDay[diffDays]++;
    }
  }

  // 2. Transparent FSRS-like interval multiplier curve based on desiredRetention (0.75..0.97)
  // Higher retention -> shorter intervals -> more frequent reviews.
  const retentionPressure = Math.max(0.55, Math.min(2.1, (desiredRetention - 0.72) / 0.18));
  const reviewOffsets = [1, 3, 7, 15, 28].map((d) => Math.max(1, Math.round(d / retentionPressure)));

  const days: WorkloadForecastDay[] = [];
  let sumTotal = 0;
  let peakDailyTotal = 0;

  for (let d = 0; d < horizonDays; d++) {
    const dt = new Date(startOfToday + d * msPerDay);
    const dateLabel = `${dt.getMonth() + 1}/${dt.getDate()}`;
    const scheduledDueCount = knownDueByDay[d];

    // Count how many past simulated new-word cohorts trigger a review on day d
    let simulatedNewReviews = 0;
    if (dailyNewItems > 0) {
      // Initial learning exposure on day d itself + spaced echoes from earlier cohorts
      simulatedNewReviews += dailyNewItems;
      for (const offset of reviewOffsets) {
        if (d >= offset) {
          simulatedNewReviews += Math.round(dailyNewItems * (0.88 + (desiredRetention - 0.85) * 0.6));
        }
      }
    }

    const totalProjected = scheduledDueCount + simulatedNewReviews;
    const estimatedMinutes = Math.max(1, Math.round((totalProjected * 14) / 60)); // ~14 sec/review avg
    sumTotal += totalProjected;
    if (totalProjected > peakDailyTotal) peakDailyTotal = totalProjected;

    days.push({
      dayOffset: d,
      dateLabel,
      scheduledDueCount,
      simulatedNewReviews,
      totalProjected,
      estimatedMinutes,
    });
  }

  const avgDailyTotal = Math.round(sumTotal / Math.max(1, horizonDays));
  const estimatedAvgMinutes = Math.max(1, Math.round((avgDailyTotal * 14) / 60));

  return {
    horizonDays,
    dailyNewItems,
    desiredRetention,
    days,
    avgDailyTotal,
    peakDailyTotal,
    estimatedAvgMinutes,
    methodologyNoteEn:
      'Known scheduled bars show exact existing FSRS due dates; simulated bars model additional load from your chosen daily new-word intake and target retention.',
    methodologyNoteKo:
      '확정 복습은 실제 FSRS 예정일 기준이며, 시뮬레이션 복습은 설정한 일일 신규 어휘 수와 목표 기억 유지율에 따른 추가 부하 추정치입니다.',
  };
}
