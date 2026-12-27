export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
export type UILanguage = 'en' | 'ko' | 'de';
export type LearningLanguageMode = 'en' | 'ko' | 'both' | 'ja';

export type ContentStatus =
  | 'source-imported'
  | 'originally-authored'
  | 'development-time-enriched'
  | 'structurally-validated'
  | 'linguistically-inspected'
  | 'curated'
  | 'flagged'
  | 'incomplete';

export type KoQualityStatus =
  | 'course-authored'
  | 'curated-override'
  | 'direct-wiktionary-pos-matched'
  | 'hanja-corroborated'
  | 'english-mediated-unverified'
  | 'quarantined'
  | 'missing';

export type HanjaRelationType =
  | 'strong-equivalent'
  | 'close-equivalent'
  | 'partial-equivalent'
  | 'divergent-meaning'
  | 'register-difference'
  | 'collocation-difference'
  | 'changed-meaning'
  | 'false-friend'
  | 'jp-specific'
  | 'character-only'
  | 'uncertain';

export interface ExampleTargetSpan {
  start: number;
  end: number;
  surface: string;
}

export interface ExampleSentence {
  editorialVersion?: string;
  referenceOnly?: boolean;
  de?: string;
  id: string;
  ja: string;
  reading?: string;
  en: string;
  ko: string;
  senseIndex?: number;
  source: 'tatoeba-jmdict' | 'tatoeba-corpus' | 'kotoba-authored';
  difficultyLevel?: CEFRLevel;
  targetSpans?: ExampleTargetSpan[];
  clozeEligible?: boolean;
}

export interface VocabSense {
  de?: string;
  index: number;
  koAnswers?: string[];
  teachingForm?: string;
  teachingReading?: string;
  senseKind?: 'curated' | 'reference-aggregate';
  en: string[];
  ko: string[];
  koQualityStatus?: KoQualityStatus;
  koGradable?: boolean;
  jaDef?: string;
  pos: string[];
  misc?: string[];
  appliesToKanji?: string[];
  appliesToKana?: string[];
  introLevel?: CEFRLevel;
  usageNoteEn?: string;
  usageNoteKo?: string;
}

export interface HanjaLink {
  hanja?: string;
  koreanWord?: string;
  koreanReading?: string;
  relation: HanjaRelationType;
  noteEn?: string;
  noteKo?: string;
  verified: boolean;
}

export interface LexicalRelation {
  targetId: string;
  type:
    | 'transitivity-pair'
    | 'near-synonym'
    | 'homophone'
    | 'false-friend'
    | 'same-kanji-family'
    | 'antonym'
    | 'register-pair';
  noteEn?: string;
  noteKo?: string;
}

export type SemanticDomainId =
  | 'food'
  | 'transportation'
  | 'travel'
  | 'family'
  | 'education'
  | 'employment'
  | 'relationships'
  | 'emotions'
  | 'health'
  | 'sports'
  | 'technology'
  | 'science'
  | 'mathematics'
  | 'economics'
  | 'politics'
  | 'religion'
  | 'culture'
  | 'academic'
  | 'professional';

export type SituationScenarioId =
  | 'travel'
  | 'dining'
  | 'shopping'
  | 'directions'
  | 'healthcare'
  | 'university'
  | 'workplace'
  | 'polite-requests'
  | 'opinions'
  | 'social-interaction'
  | 'emergencies'
  | 'daily-routines';

export interface CollocationItem {
  de?:string;
  exampleKo?:string;
  exampleDe?:string;
  naturalnessNoteDe?:string | null;
  ja: string;
  reading?: string;
  en: string;
  ko: string;
  senseIndex?: number;
  category?: string;
  register?: 'casual' | 'neutral' | 'polite' | 'formal';
  source?: 'kotoba-curated' | 'kotoba-curated-v4' | 'tatoeba-attested';
  attestationCount?: number;
  exampleJa?: string;
  exampleEn?: string;
  naturalnessNoteEn?: string | null;
  naturalnessNoteKo?: string | null;
}

export interface LexicalEntry {
  instructionSense?: number;
  grammarLinks?: string[];
  readingAlternatives?: string[];
  id: string; // Stable canonical ID e.g. lex:jmdict:1358280
  jmdictId?: string;
  isExpression?: boolean;
  isReferencePromoted?: boolean;
  kanji: string[];
  kana: string[];
  primaryForm: string;
  primaryReading: string;
  common: boolean;
  senses: VocabSense[];
  level?: CEFRLevel;
  unitId?: string;
  chapterIndex?: number;
  lessonId?: string;
  jlptEstimate?: JLPTLevel;
  topics: string[];
  domains?: SemanticDomainId[];
  frequencyTier: 'core-spoken' | 'high-common' | 'standard' | 'upper-intermediate' | 'advanced' | 'reference';
  register?: 'casual' | 'neutral' | 'formal' | 'polite' | 'honorific' | 'humble' | 'literary';
  transitivity?: 'transitive' | 'intransitive' | 'both';
  verbClass?: string;
  examples: ExampleSentence[];
  collocations?: CollocationItem[] | null;
  relations?: LexicalRelation[] | null;
  constituentKanji: string[];
  irregularReading?: boolean;
  hanjaLink?: HanjaLink;
  relatedIds?: string[] | null;
  provenance: {
    source: string;
    version: string;
    license: string;
    status: ContentStatus;
    koSource?: string;
  };
}

export interface ReferenceDictEntry {
  id: string;
  k: string[]; // kanji forms
  r: string[]; // kana readings
  e: string[]; // English glosses
  ko?: string[]; // Korean glosses where lawfully sourced
  p: string[]; // part of speech codes
  c?: boolean; // common flag
  curatedLevel?: CEFRLevel;
}

export interface KanjiEntry {
  id: string; // Stable canonical ID e.g. kanji:U+5B66
  literal: string;
  unicode: string;
  isJoyo: boolean;
  band: CEFRLevel; // Internal pedagogical band A1..C1
  grade: number | null; // 1-6 kyōiku, 8 secondary jōyō
  strokes: number;
  freq: number | null;
  jlptEstimate: JLPTLevel | null;
  radicalNumber: number;
  components: string[]; // From KRADFILE
  onYomi: string[];
  kunYomi: string[];
  nanori?: string[];
  meaningsEn: string[];
  meaningsKo: string[];
  koreanHangul: string[]; // 음
  koreanHanjaTraditional?: string; // Traditional Korean Hanja counterpart if different from Shinjitai
  similarKanji: string[];
  exampleVocabIds: string[];
  mnemonicEn?: string;
  mnemonicKo?: string;
  mnemonicIsAidOnly?: boolean;
  hasStrokeOrder: boolean;
  provenance: {
    source: string;
    version: string;
    license: string;
    status: ContentStatus;
  };
}

export interface CurriculumLesson {
  priorEntryIds?: string[];
  id: string;
  level: CEFRLevel;
  unitId: string;
  chapterIndex: number;
  lessonIndex: number;
  titleEn: string;
  titleKo: string;
  entryIds: string[];
  kanjiFocus: string[];
}

export interface CurriculumUnit {
  id: string;
  level: CEFRLevel;
  unitIndex: number;
  titleEn: string;
  titleKo: string;
  descriptionEn: string;
  descriptionKo: string;
  targetEntries: number;
  actualEntries: number;
  lessons: CurriculumLesson[];
}

export interface CurriculumData {
  version: string;
  levels: {
    level: CEFRLevel;
    titleEn: string;
    titleKo: string;
    descriptionEn: string;
    descriptionKo: string;
    entryCount: number;
    cumulativeCount: number;
    units: CurriculumUnit[];
  }[];
  topics: { id: string; labelEn: string; labelKo: string; count: number }[];
  jlptCounts: Record<JLPTLevel, number>;
}

export interface ReadingPassage {
  id: string;
  level: CEFRLevel;
  kind: 'graded-reading' | 'dialogue' | 'practical-text' | 'graded' | 'narrative';
  topic: string;
  seriesId?: string;
  episodeNumber?: number;
  titleJa: string;
  titleEn: string;
  titleKo: string;
  sentences: {
    ja: string;
    furiganaHtml?: string;
    rubySegments: { text: string; reading?: string; lexemeId?: string }[];
    en: string;
    ko: string;
    speaker?: string;
  }[];
  targetVocabIds: string[];
  comprehensionCheck: {
    promptEn: string;
    promptKo: string;
    optionsEn: string[];
    optionsKo: string[];
    correctIndex: number;
    explanationEn: string;
    explanationKo: string;
  };
  provenance?: {
    source: string;
    status: ContentStatus;
  };
}

export interface ComparisonGroup {
  id: string;
  category:
    | 'near-synonym'
    | 'transitivity'
    | 'homophone'
    | 'false-friend'
    | 'register'
    | 'collocation'
    | 'onomatopoeia'
    | 'counter'
    | 'rendaku'
    | 'hanja-sound-pattern';
  titleEn: string;
  titleKo: string;
  summaryEn: string;
  summaryKo: string;
  items: {
    form: string;
    reading: string;
    lexemeId?: string;
    koreanCognate?: string;
    roleEn: string;
    roleKo: string;
    exampleJa: string;
    exampleEn: string;
    exampleKo: string;
  }[];
}

export interface ContentPackMeta {
  id: string;
  labelEn: string;
  labelKo: string;
  path: string;
  sizeBytes: number;
  sha256: string;
  entryCount: number;
  tier: 'core' | 'optional' | 'v4' | 'reference';
}

export interface PracticalExpression {
  id: string;
  ja: string;
  reading: string;
  meaningEn: string;
  meaningKo: string;
  level: CEFRLevel;
  situation: string;
  register: 'casual' | 'neutral' | 'polite' | 'formal' | 'academic';
  communicativeFunction: string;
  variations: string[];
  usageNoteEn: string;
  usageNoteKo: string;
  example: {
    ja: string;
    en: string;
    ko: string;
  };
  lexemeId: string | null;
}

export interface PitchContrastItem {
  form: string;
  reading?: string;
  dropAfterMora?: number;
  accentDrop?: number;
  patternType?: 'heiban' | 'atamadaka' | 'nakadaka' | 'odaka';
  pattern?: 'heiban' | 'atamadaka' | 'nakadaka' | 'odaka';
  en: string;
  ko: string;
  lexemeId: string | null;
}

export interface PitchContrastGroup {
  id: string;
  reading: string;
  moraCount: number;
  source: 'curated-tokyo-contrast';
  items: PitchContrastItem[];
  noteEn: string;
  noteKo: string;
}

export interface SemanticDomainSummary {
  id: SemanticDomainId;
  labelEn: string;
  labelKo: string;
  count: number;
}

export interface CollocationCatalogItem {
  de?:string;
  senseIndex?:number;
  exampleKo?:string;
  exampleDe?:string;
  naturalnessNoteDe?:string | null;
  id: string;
  headword: string;
  headwordId: string;
  level: CEFRLevel;
  ja: string;
  reading?: string;
  en: string;
  ko: string;
  category: string;
  register: 'casual' | 'neutral' | 'polite' | 'formal';
  source?: 'kotoba-curated' | 'kotoba-curated-v4' | 'tatoeba-attested';
  attestationCount?: number;
  exampleJa?: string;
  exampleEn?: string;
  naturalnessNoteEn?: string | null;
  naturalnessNoteKo?: string | null;
}

export interface IntelligencePack {
  version: string;
  expressions: PracticalExpression[];
  pitchContrasts: PitchContrastGroup[];
  semanticDomains: SemanticDomainSummary[];
  collocationCatalog: CollocationCatalogItem[];
}

export interface V4CollocationPack {
  version: string;
  curatedCount: number;
  attestedCount: number;
  totalCount: number;
  items: CollocationCatalogItem[];
}

export type ScenarioDomain = 'everyday' | 'travel' | 'social' | 'academic' | 'professional';

export interface SituationalScenario {
  id: string;
  domain: ScenarioDomain;
  level: CEFRLevel;
  titleEn: string;
  titleKo: string;
  summaryEn: string;
  summaryKo: string;
  keyFunctions: string[];
  expressionIds: string[];
}

export interface BranchingOption {
  ja: string;
  reading: string;
  quality: 'optimal' | 'awkward' | 'impolite';
  feedbackEn: string;
  feedbackKo: string;
  replyJa: string;
}

export interface BranchingTurn {
  speaker: string;
  promptJa: string;
  promptEn: string;
  promptKo: string;
  options: BranchingOption[];
}

export interface BranchingScenario {
  id: string;
  scenarioId: string;
  level: CEFRLevel;
  domain: ScenarioDomain;
  deterministic: true;
  titleEn: string;
  titleKo: string;
  setupEn: string;
  setupKo: string;
  turns: BranchingTurn[];
}

export interface V4ScenarioPack {
  version: string;
  scenarios: SituationalScenario[];
  branchingScenarios: BranchingScenario[];
}

export interface CounterFormRow {
  num: string;
  kanji: string;
  reading: string;
  flag: 'irregular' | 'rendaku' | 'gemination' | null;
}

export interface CounterSpec {
  id: string;
  counter: string;
  reading: string;
  level: CEFRLevel;
  category: string;
  meaningEn: string;
  meaningKo: string;
  koCounter: string;
  noteEn: string;
  noteKo: string;
  forms: CounterFormRow[];
  example: { ja: string; en: string; ko: string };
}

export interface MimeticEntry {
  id: string;
  form: string;
  reading: string;
  level: CEFRLevel;
  category: 'emotion' | 'sound' | 'texture' | 'manner' | 'appearance' | 'body' | string;
  grammarFrame: string;
  meaningEn: string;
  meaningKo: string;
  commonPattern: string;
  noteEn: string;
  noteKo: string;
  example: { ja: string; en: string; ko: string };
  lexemeId: string | null;
}

export interface IdiomEntry {
  id: string;
  form: string;
  reading: string;
  level: CEFRLevel;
  domain: string;
  literalEn: string;
  meaningEn: string;
  meaningKo: string;
  koParallel: string;
  noteEn: string;
  noteKo: string;
  example: { ja: string; en: string; ko: string };
  lexemeId: string | null;
}

export interface AffixPattern {
  id: string;
  affix: string;
  reading: string;
  position: 'prefix' | 'suffix';
  level: CEFRLevel;
  meaningEn: string;
  meaningKo: string;
  effectEn: string;
  effectKo: string;
  koParallel: string;
  attestedLexemeIds: string[];
}

export interface MoraContrastPairSide {
  form: string;
  reading: string;
  moraCount: number;
  en: string;
  ko: string;
  lexemeId: string | null;
}

export interface MoraContrastDrill {
  id: string;
  category: 'long-vowel' | 'geminate' | 'palatal' | 'moraic-n' | 'katakana' | string;
  pairA: MoraContrastPairSide;
  pairB: MoraContrastPairSide;
  tipEn: string;
  tipKo: string;
}

export interface V4SpecializedPack {
  version: string;
  counters: CounterSpec[];
  mimetics: MimeticEntry[];
  idioms: IdiomEntry[];
  affixes: AffixPattern[];
  moraDrills: MoraContrastDrill[];
}

export interface ImmersionSeries {
  id: string;
  level: CEFRLevel;
  topic: string;
  titleEn: string;
  titleKo: string;
  descriptionEn: string;
  descriptionKo: string;
  episodeIds: string[];
  recurringVocabIds: string[];
}

export interface V4ImmersionSeriesPack {
  version: string;
  series: ImmersionSeries[];
}

export interface ContentManifest {
  contentVersion: string;
  builtAt: string;
  counts: {
    curatedVocabTotal: number;
    curatedByLevel: Record<CEFRLevel, number>;
    singleWords: number;
    multiwordExpressions: number;
    totalSenses: number;
    totalExamples: number;
    totalLessons: number;
    joyoKanji: number;
    kanjiWithStrokeOrder: number;
    kanjiWithKoreanHangul: number;
    kanjiWithKoreanMeaning: number;
    referenceDictionaryTotal: number;
    referenceDictionaryWithKorean: number;
    immersionPassages: number;
    immersionSeries?: number;
    comparisonGroups: number;
    practicalExpressions?: number;
    situationalScenarios?: number;
    branchingScenarios?: number;
    curatedPitchContrasts?: number;
    moraContrastDrills?: number;
    counters?: number;
    mimetics?: number;
    idioms?: number;
    affixes?: number;
    semanticDomains?: number;
    collocationCatalogItems?: number;
    curatedCollocations?: number;
    tatoebaAttestedCollocations?: number;
  };
  qualityStats?: {
    a1AnchorsMatched: number;
    a1AnchorsTotal: number;
    koreanQualityBreakdown: Record<string, number>;
    koreanGradableEntries: number;
    koreanGradableByLevel?: Record<CEFRLevel, number>;
    koreanFullSenseGradableEntries?: number;
    koreanFullSenseGradableByLevel?: Record<CEFRLevel, number>;
    koreanGradableSensesTotal?: number;
    entriesWithExamples: number;
    entriesWithMultiExamples?: number;
    clozeEligibleExamples: number;
    authoredBilingualExamples: number;
    tatoebaDirectExamples: number;
    tatoebaCorpusExamples: number;
    syntheticTemplateExamples: number;
    entriesWithCollocations: number;
    entriesWithTypedRelations: number;
    totalTypedRelationLinks: number;
    coherentImmersionPassages: number;
  };
  packs: ContentPackMeta[];
  attributions: {
    name: string;
    version: string;
    license: string;
    url: string;
  }[];
}
