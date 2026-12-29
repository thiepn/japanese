import type {
  AudioAssetManifestEntry,
  BunshouSectionKey,
  CompanionAppId,
  CompanionConfig,
  CompanionOpenMode,
  KotobaSectionKey,
  LocalizedText,
} from '../domain/types';

export const KOTOBA_SECTION_KEYS: readonly KotobaSectionKey[] = [
  'vocabulary',
  'kanji',
  'dictionary',
  'hanja',
] as const;

export const BUNSHOU_SECTION_KEYS: readonly BunshouSectionKey[] = [
  'grammar',
  'sentences',
  'dialogues',
  'reading',
] as const;

export function isKotobaSectionKey(val: unknown): val is KotobaSectionKey {
  return typeof val === 'string' && (KOTOBA_SECTION_KEYS as readonly string[]).includes(val);
}

export function isBunshouSectionKey(val: unknown): val is BunshouSectionKey {
  return typeof val === 'string' && (BUNSHOU_SECTION_KEYS as readonly string[]).includes(val);
}

export interface CompanionDeepLinkDef {
  key: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface CompanionAppConfig {
  id: CompanionAppId;
  name: string;
  japaneseName: string;
  url: string;
  pathPrefix: string;
  tagline: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  statusNote: LocalizedText;
  deepLinks: CompanionDeepLinkDef[];
}

/**
 * Centralized companion application URL configuration.
 * Defaults to https://japanese.thiepn.dev/kotoba and /bunshou, with full
 * user customization for relative paths, staging, or local development servers.
 */
export const ECOSYSTEM_ORIGIN = 'https://japanese.thiepn.dev';

export const DEFAULT_COMPANION_CONFIG: CompanionConfig = {
  kotobaBaseUrl: '',
  bunshouBaseUrl: '',
  openMode: 'same_tab',
  deepLinks: {
    kotoba: {
      vocabulary: '/vocabulary',
      kanji: '/kanji',
      dictionary: '/dictionary',
      hanja: '/hanja',
      dictionaryQueryParam: 'q',
    },
    bunshou: {
      grammar: '/grammar',
      sentences: '/sentences',
      dialogues: '/dialogues',
      reading: '/reading',
      searchQueryParam: 'q',
    },
  },
};

export function normalizeCompanionConfig(
  raw?: Partial<CompanionConfig> | null
): CompanionConfig {
  const kotobaLinks = raw?.deepLinks?.kotoba;
  const bunshouLinks = raw?.deepLinks?.bunshou;
  const lastKotobaSection = isKotobaSectionKey(raw?.lastKotobaSection)
    ? raw.lastKotobaSection
    : undefined;
  const lastBunshouSection = isBunshouSectionKey(raw?.lastBunshouSection)
    ? raw.lastBunshouSection
    : undefined;

  return {
    kotobaBaseUrl: typeof raw?.kotobaBaseUrl === 'string' ? raw.kotobaBaseUrl.trim() : '',
    bunshouBaseUrl: typeof raw?.bunshouBaseUrl === 'string' ? raw.bunshouBaseUrl.trim() : '',
    openMode: raw?.openMode === 'new_tab' ? 'new_tab' : 'same_tab',
    deepLinks: {
      kotoba: {
        vocabulary: kotobaLinks?.vocabulary?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.kotoba.vocabulary,
        kanji: kotobaLinks?.kanji?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.kotoba.kanji,
        dictionary: kotobaLinks?.dictionary?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.kotoba.dictionary,
        hanja: kotobaLinks?.hanja?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.kotoba.hanja,
        dictionaryQueryParam:
          kotobaLinks?.dictionaryQueryParam?.trim() ||
          DEFAULT_COMPANION_CONFIG.deepLinks.kotoba.dictionaryQueryParam,
      },
      bunshou: {
        grammar: bunshouLinks?.grammar?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.bunshou.grammar,
        sentences: bunshouLinks?.sentences?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.bunshou.sentences,
        dialogues: bunshouLinks?.dialogues?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.bunshou.dialogues,
        reading: bunshouLinks?.reading?.trim() || DEFAULT_COMPANION_CONFIG.deepLinks.bunshou.reading,
        searchQueryParam:
          bunshouLinks?.searchQueryParam?.trim() ||
          DEFAULT_COMPANION_CONFIG.deepLinks.bunshou.searchQueryParam,
      },
    },
    ...(lastKotobaSection ? { lastKotobaSection } : {}),
    ...(lastBunshouSection ? { lastBunshouSection } : {}),
  };
}

export function isSafeCompanionUrl(raw: string): boolean {
  if (!raw) return false;
  if (raw.startsWith('/') && !raw.startsWith('//')) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function stripTrailingSlash(url: string): string {
  return url.length > 1 ? url.replace(/\/+$/, '') : url;
}

function ensureLeadingSlash(subpath: string): string {
  const trimmed = subpath.trim().replace(/^\/+/, '');
  if (!trimmed) return '';
  return `/${trimmed}`;
}

export function resolveCompanionBaseUrl(
  appId: CompanionAppId,
  config?: CompanionConfig | null,
  currentHostname?: string
): string {
  const normalized = normalizeCompanionConfig(config);
  const custom = appId === 'kotoba' ? normalized.kotobaBaseUrl : normalized.bunshouBaseUrl;
  if (custom && isSafeCompanionUrl(custom)) {
    return stripTrailingSlash(custom);
  }
  const host =
    currentHostname ??
    (typeof window !== 'undefined' ? window.location.hostname : '');
  const prefix = appId === 'kotoba' ? '/kotoba' : '/bunshou';
  if (host === 'japanese.thiepn.dev') {
    return prefix;
  }
  return `${ECOSYSTEM_ORIGIN}${prefix}`;
}

export function buildCompanionUrl(
  appId: CompanionAppId,
  config?: CompanionConfig | null,
  subpath?: string,
  currentHostname?: string
): string {
  if(typeof window!=='undefined'&&document.documentElement.hasAttribute('data-unified')){
    const section=subpath?.replace(/^\//,'').split(/[?#]/)[0]??''
    return '/?module='+appId+(section?'&section='+encodeURIComponent(section):'')
  }
  const base = resolveCompanionBaseUrl(appId, config, currentHostname);
  if (!subpath) return base;
  const cleanSub = ensureLeadingSlash(subpath);
  if (!cleanSub) return base;
  return base === '/' ? cleanSub : `${base}${cleanSub}`;
}

export function buildCompanionDeepLink(
  appId: CompanionAppId,
  sectionKey: string,
  config?: CompanionConfig | null,
  currentHostname?: string
): string {
  const normalized = normalizeCompanionConfig(config);
  const sectionMap =
    appId === 'kotoba'
      ? (normalized.deepLinks.kotoba as Record<string, string>)
      : (normalized.deepLinks.bunshou as Record<string, string>);
  const subpath = sectionMap[sectionKey] ?? '';
  return buildCompanionUrl(appId, normalized, subpath, currentHostname);
}

export function buildCompanionResumeUrl(
  appId: CompanionAppId,
  config?: CompanionConfig | null,
  currentHostname?: string
): string {
  const normalized = normalizeCompanionConfig(config);
  const lastSection =
    appId === 'kotoba' ? normalized.lastKotobaSection : normalized.lastBunshouSection;
  if (lastSection) {
    return buildCompanionDeepLink(appId, lastSection, normalized, currentHostname);
  }
  return buildCompanionUrl(appId, normalized, undefined, currentHostname);
}

export function getCompanionDeepLinkDef(
  appId: CompanionAppId,
  sectionKey?: string | null
): CompanionDeepLinkDef | undefined {
  if (!sectionKey) return undefined;
  return COMPANION_APPS[appId].deepLinks.find((d) => d.key === sectionKey);
}

export function buildCompanionQueryUrl(
  appId: CompanionAppId,
  query: string,
  config?: CompanionConfig | null,
  currentHostname?: string
): string {
  const normalized = normalizeCompanionConfig(config);
  const subpath =
    appId === 'kotoba'
      ? normalized.deepLinks.kotoba.dictionary
      : normalized.deepLinks.bunshou.sentences;
  const param =
    appId === 'kotoba'
      ? normalized.deepLinks.kotoba.dictionaryQueryParam
      : normalized.deepLinks.bunshou.searchQueryParam;
  const base = buildCompanionUrl(appId, normalized, subpath, currentHostname);
  const q = query.trim();
  if (!q) return base;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}${encodeURIComponent(param)}=${encodeURIComponent(q)}`;
}

export function getCompanionLinkProps(openMode: CompanionOpenMode): {
  target?: '_blank';
  rel?: 'noopener noreferrer';
} {
  if(typeof window!=='undefined'&&document.documentElement.hasAttribute('data-unified'))return {}
  return openMode === 'new_tab' ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export const COMPANION_APPS: Record<CompanionAppId, CompanionAppConfig> = {
  kotoba: {
    id: 'kotoba',
    name: 'Kotoba',
    japaneseName: '言葉',
    url: `${ECOSYSTEM_ORIGIN}/kotoba`,
    pathPrefix: '/kotoba',
    tagline: {
      en: 'Vocabulary, Kanji Academy & Japanese Dictionary',
      ko: '어휘, 한자 아카데미 및 일본어 사전',
      de: 'Vokabeln, Kanji-Akademie & Japanisch-Wörterbuch',
    },
    description: {
      en: 'Your primary home for Japanese words and kanji: A1–C1 vocabulary, all 2,136 Jōyō kanji, Hanja Bridge for Korean learners, spaced repetition, and an integrated dictionary.',
      ko: '일본어 어휘와 한자 학습의 중심 앱입니다. A1–C1 어휘, 상용한자 2,136자 한자 아카데미, 한국어 화자용 한자 브리지, 간격 반복과 통합 사전을 제공합니다.',
      de: 'Dein zentrales Zuhause für japanische Wörter und Kanji: A1–C1-Wortschatz, alle 2.136 Jōyō-Kanji, Hanja-Brücke, Spaced Repetition und ein integriertes Wörterbuch.',
    },
    highlights: [
      {
        en: 'A1–C1 vocabulary & 2,136 Jōyō Kanji Academy',
        ko: 'A1–C1 어휘 및 상용한자 2,136자 한자 아카데미',
        de: 'A1–C1-Vokabeln & 2.136 Jōyō-Kanji-Akademie',
      },
      {
        en: 'Hanja Bridge for Korean-speaking learners',
        ko: '한국어 화자 전용 한자 브리지(Hanja Bridge)',
        de: 'Hanja-Brücke für koreanischsprachige Lernende',
      },
      {
        en: 'Japanese dictionary & vocabulary mining',
        ko: '일본어 사전 및 어휘 마이닝',
        de: 'Japanisch-Wörterbuch & Vokabel-Mining',
      },
    ],
    statusNote: {
      en: 'Independent companion app (/kotoba) — customize URL in Settings anytime.',
      ko: '독립 연동 앱(/kotoba) — 설정에서 언제든 접속 주소를 변경할 수 있습니다.',
      de: 'Eigenständige Begleit-App (/kotoba) — URL jederzeit in den Einstellungen anpassbar.',
    },
    deepLinks: [
      {
        key: 'vocabulary',
        label: { en: 'Vocabulary', ko: '어휘 학습', de: 'Vokabeln' },
        description: { en: 'A1–C1 core deck', ko: 'A1–C1 핵심 어휘', de: 'A1–C1 Grundwortschatz' },
      },
      {
        key: 'kanji',
        label: { en: 'Kanji Academy', ko: '한자 아카데미', de: 'Kanji-Akademie' },
        description: { en: '2,136 Jōyō kanji', ko: '상용한자 2,136자', de: '2.136 Jōyō-Kanji' },
      },
      {
        key: 'dictionary',
        label: { en: 'Dictionary', ko: '일본어 사전', de: 'Wörterbuch' },
        description: { en: 'Lookup & mining', ko: '검색·마이닝', de: 'Nachschlagen & Mining' },
      },
      {
        key: 'hanja',
        label: { en: 'Hanja Bridge', ko: '한자 브리지', de: 'Hanja-Brücke' },
        description: { en: 'Korean ↔ Kanji', ko: '한국어 한자 연계', de: 'Koreanisch ↔ Kanji' },
      },
    ],
  },
  bunshou: {
    id: 'bunshou',
    name: 'Bunshō',
    japaneseName: '文章',
    url: `${ECOSYSTEM_ORIGIN}/bunshou`,
    pathPrefix: '/bunshou',
    tagline: {
      en: 'Grammar, Sentence Patterns & Reading Comprehension',
      ko: '문법, 문형 구성 및 독해 학습',
      de: 'Grammatik, Satzmuster & Leseverständnis',
    },
    description: {
      en: 'Your primary home for real Japanese in context: structured grammar patterns, guided sentence construction, natural dialogues, and connected reading comprehension.',
      ko: '실제 문장 속 일본어 학습의 중심 앱입니다. 체계적인 문법과 문형, 문장 구성 훈련, 자연스러운 대화 및 맥락 독해를 제공합니다.',
      de: 'Dein Zuhause für echtes Japanisch im Kontext: strukturierte Grammatikmuster, geführter Satzbau, natürliche Dialoge und zusammenhängendes Leseverständnis.',
    },
    highlights: [
      {
        en: 'Structured grammar & sentence construction',
        ko: '체계적 문법 및 문장 구성 훈련',
        de: 'Strukturierte Grammatik & Satzbau',
      },
      {
        en: 'Connected dialogues & reading comprehension',
        ko: '실용 대화 및 문맥 독해',
        de: 'Alltagsdialoge & Leseverständnis',
      },
      {
        en: 'Practical sentence-level language use',
        ko: '실생활 문장 단위 일본어 활용',
        de: 'Praktische Sprachanwendung im Satz',
      },
    ],
    statusNote: {
      en: 'Independent companion app (/bunshou) — customize URL in Settings anytime.',
      ko: '독립 연동 앱(/bunshou) — 설정에서 언제든 접속 주소를 변경할 수 있습니다.',
      de: 'Eigenständige Begleit-App (/bunshou) — URL jederzeit in den Einstellungen anpassbar.',
    },
    deepLinks: [
      {
        key: 'grammar',
        label: { en: 'Grammar', ko: '문법·문형', de: 'Grammatik' },
        description: { en: 'Structured patterns', ko: '체계적 문형', de: 'Strukturierte Muster' },
      },
      {
        key: 'sentences',
        label: { en: 'Sentence Builder', ko: '문장 만들기', de: 'Satzbau' },
        description: { en: 'Guided construction', ko: '문장 구성 훈련', de: 'Geführter Satzbau' },
      },
      {
        key: 'dialogues',
        label: { en: 'Dialogues', ko: '실전 대화', de: 'Dialoge' },
        description: { en: 'Natural exchanges', ko: '자연스러운 회화', de: 'Natürliche Gespräche' },
      },
      {
        key: 'reading',
        label: { en: 'Reading', ko: '문맥 독해', de: 'Lesetexte' },
        description: { en: 'Connected passages', ko: '긴 글 독해', de: 'Zusammenhängende Texte' },
      },
    ],
  },
};

export interface LearningGoalRoadmap {
  id: string;
  label: LocalizedText;
  summary: LocalizedText;
  kanaFocus: LocalizedText;
  ecosystemPlan: LocalizedText;
  recommendedPath: 'hiragana-first' | 'katakana-first' | 'parallel';
  primaryCompanion: 'kotoba' | 'bunshou' | 'both';
  suggestedTabs: string[];
}

export const LEARNING_ROADMAPS: LearningGoalRoadmap[] = [
  {
    id: 'from_zero',
    label: {
      en: 'Learn Japanese from zero',
      ko: '완전 초보에서 일본어 시작',
      de: 'Japanisch von Grund auf lernen',
    },
    summary: {
      en: 'Build rock-solid kana reading & pronunciation foundations first, then layer in core vocabulary and simple sentences in parallel.',
      ko: '가나 읽기와 발음 기초를 탄탄히 세운 뒤, 기초 어휘와 짧은 문장을 자연스럽게 병행합니다.',
      de: 'Baue zuerst ein solides Fundament für Kana-Lesen und Aussprache auf und kombiniere dann Grundwortschatz und einfache Sätze.',
    },
    kanaFocus: {
      en: 'Start Hiragana-First (vowels -> basic rows -> dakuten -> yōon), then move into Katakana & Pronunciation Academy.',
      ko: '히라가나 우선 경로(모음 -> 기본 행 -> 탁음 -> 요음)로 시작해 가타카나와 발음 아카데미로 이어가세요.',
      de: 'Starte mit Hiragana zuerst (Vokale → Grundreihen → Dakuten → Yōon) und gehe dann zu Katakana & der Aussprache-Akademie über.',
    },
    ecosystemPlan: {
      en: 'Once comfortable reading basic hiragana, begin A1 words in Kotoba and starter sentences in Bunshō alongside Katakana.',
      ko: '기본 히라가나를 읽게 되면 가타카나 학습과 함께 Kotoba A1 어휘 및 Bunshō 기초 문장을 병행해도 좋습니다.',
      de: 'Sobald du Grund-Hiragana sicher liest, starte parallel zu Katakana mit A1-Vokabeln in Kotoba und ersten Sätzen in Bunshō.',
    },
    recommendedPath: 'hiragana-first',
    primaryCompanion: 'both',
    suggestedTabs: ['curriculum', 'pronunciation', 'reading'],
  },
  {
    id: 'travel',
    label: {
      en: 'Travel in Japan',
      ko: '일본 여행 준비',
      de: 'Reisen in Japan',
    },
    summary: {
      en: 'Prioritize katakana menus, signs, stations, and essential travel expressions immediately.',
      ko: '식당 메뉴, 역 표지판, 호텔·편의점 가타카나와 실용 여행 표현을 빠르게 익힙니다.',
      de: 'Lerne direkt Katakana für Speisekarten, Schilder, Bahnhöfe und wichtige Reiseausdrücke.',
    },
    kanaFocus: {
      en: 'Try Katakana-First or Parallel path, focus heavily on the Katakana Laboratory and Street Sign Challenge.',
      ko: '가타카나 우선 또는 병행 경로를 선택하고, 가타카나 연구소와 실전 표지판 읽기를 집중 연습하세요.',
      de: 'Wähle den Katakana-zuerst- oder Parallel-Pfad und nutze intensiv das Katakana-Labor und die Straßenschild-Challenge.',
    },
    ecosystemPlan: {
      en: 'Pair Katakana decoding with travel vocabulary in Kotoba and practical polite requests in Bunshō.',
      ko: '가타카나 해독과 함께 Kotoba 여행 어휘, Bunshō 실용 회화 문장을 함께 학습하세요.',
      de: 'Kombiniere Katakana-Dekodierung mit Reisevokabeln in Kotoba und höflichen Alltagsfragen in Bunshō.',
    },
    recommendedPath: 'katakana-first',
    primaryCompanion: 'both',
    suggestedTabs: ['katakana_lab', 'reading', 'curriculum'],
  },
  {
    id: 'conversation',
    label: {
      en: 'Everyday conversation',
      ko: '일상 회화 실력 향상',
      de: 'Alltagskonversation',
    },
    summary: {
      en: 'Master accurate mora rhythm, vowel/consonant length distinctions, and listening comprehension early.',
      ko: '정확한 모라 리듬, 장음·촉음 구별, 듣기 감각을 초반부터 확실히 다집니다.',
      de: 'Beherrsche früh den präzisen Moren-Rhythmus, Vokal-/Konsonantenlängen und das Hörverständnis.',
    },
    kanaFocus: {
      en: 'Use Pronunciation Academy, Listening & Dictation exercises, and Optional Speech Shadowing.',
      ko: '발음 아카데미, 듣기·받아쓰기 연습, 선택적 음성 녹음 섀도잉을 적극 활용하세요.',
      de: 'Nutze die Aussprache-Akademie, Hör- & Diktatübungen sowie optionales Sprach-Shadowing.',
    },
    ecosystemPlan: {
      en: 'Move quickly into Bunshō dialogues & sentence patterns while building active spoken vocabulary in Kotoba.',
      ko: 'Bunshō 대화·문형 학습으로 자연스럽게 확장하면서 Kotoba로 핵심 회화 어휘를 넓히세요.',
      de: 'Wechsle früh zu Dialogen und Satzmustern in Bunshō und baue gleichzeitig deinen aktiven Wortschatz in Kotoba auf.',
    },
    recommendedPath: 'hiragana-first',
    primaryCompanion: 'bunshou',
    suggestedTabs: ['pronunciation', 'curriculum', 'reading'],
  },
  {
    id: 'manga',
    label: {
      en: 'Read manga & light media',
      ko: '만화·웹툰 및 콘텐츠 읽기',
      de: 'Manga & leichte Medien lesen',
    },
    summary: {
      en: 'Build rapid mixed-script decoding across fonts, sound effects (onomatopoeia), and furigana reading speed.',
      ko: '다양한 폰트, 의성어·의태어 가타카나, 후리가나를 빠르게 읽는 혼합 문자 유창성을 기릅니다.',
      de: 'Trainiere schnelles Lesen gemischter Schriften in verschiedenen Fonts, Lautmalerei und Furigana.',
    },
    kanaFocus: {
      en: 'Train Mixed-Script Reading, Multi-Font recognition, and Rapid Recognition / Confusion Duel games.',
      ko: '혼합 문자 읽기, 멀티 폰트 인식, 빠른 인식 및 혼동 문자 챌린지를 집중 훈련하세요.',
      de: 'Übe gemischtes Lesen, Schriftarten-Erkennung sowie Schnellerkennung und das Verwechslungsduell.',
    },
    ecosystemPlan: {
      en: 'Use Kotoba for kanji & vocabulary mining and Bunshō for casual/dialogue sentence structures.',
      ko: 'Kotoba에서 한자·어휘를 익히고 Bunshō에서 구어체·대화 문장을 학습하세요.',
      de: 'Nutze Kotoba für Kanji- & Vokabel-Mining und Bunshō für umgangssprachliche Dialogstrukturen.',
    },
    recommendedPath: 'parallel',
    primaryCompanion: 'both',
    suggestedTabs: ['reading', 'katakana_lab', 'curriculum'],
  },
  {
    id: 'media',
    label: {
      en: 'Watch anime, drama & YouTube',
      ko: '애니·드라마·영상 시청',
      de: 'Anime, Serien & YouTube schauen',
    },
    summary: {
      en: 'Connect spoken Japanese sounds directly to written kana without relying on romanization.',
      ko: '로마자 의존 없이 들리는 일본어 소리를 가나와 즉시 연결하는 청해 기반을 만듭니다.',
      de: 'Verknüpfe gesprochene japanische Laute direkt mit geschriebenen Kana – ganz ohne Rōmaji.',
    },
    kanaFocus: {
      en: 'Focus on Pronunciation Academy (devoicing, mora rhythm, nasal ん) and Sound Detective / Listening practice.',
      ko: '발음 아카데미(모라 리듬·모음 무성화·ん 발음)와 사운드 탐정·듣기 연습에 집중하세요.',
      de: 'Konzentriere dich auf die Aussprache-Akademie (Stimmlosigkeit, Moren-Rhythmus, nasales ん) sowie Klang-Detektiv und Hörtraining.',
    },
    ecosystemPlan: {
      en: 'Continue into Kotoba lexical immersion and Bunshō dialogue comprehension.',
      ko: 'Kotoba 어휘 몰입과 Bunshō 대화 이해로 이어가세요.',
      de: 'Gehe weiter zu Wortschatz-Immersion in Kotoba und Dialogverständnis in Bunshō.',
    },
    recommendedPath: 'hiragana-first',
    primaryCompanion: 'both',
    suggestedTabs: ['pronunciation', 'reading', 'curriculum'],
  },
  {
    id: 'vocab_kanji',
    label: {
      en: 'Learn vocabulary & kanji',
      ko: '어휘와 한자 집중 학습',
      de: 'Vokabeln & Kanji lernen',
    },
    summary: {
      en: 'Verify your kana readiness quickly via Placement, then transition seamlessly into Kotoba.',
      ko: '레벨 진단으로 가나 기초를 빠르게 확인한 뒤 Kotoba로 자연스럽게 진입합니다.',
      de: 'Prüfe deine Kana-Sicherheit kurz im Einstufungstest und wechsle dann nahtlos zu Kotoba.',
    },
    kanaFocus: {
      en: 'Take the Placement Assessment to skip already-known kana and patch only weak confusion pairs.',
      ko: '배치 진단을 통해 이미 아는 가나는 건너뛰고 취약한 혼동 문자만 보강하세요.',
      de: 'Nutze den Einstufungstest, um bekannte Kana zu überspringen und gezielt Verwechslungspaare zu schließen.',
    },
    ecosystemPlan: {
      en: 'Kotoba is the dedicated home for A1–C1 vocabulary, all 2,136 Jōyō kanji, and Hanja Bridge.',
      ko: 'A1–C1 어휘, 상용한자 2,136자, 한자 브리지는 Kotoba에서 전문적으로 제공합니다.',
      de: 'Kotoba ist dein Bereich für A1–C1-Vokabeln, alle 2.136 Jōyō-Kanji und die Hanja-Brücke.',
    },
    recommendedPath: 'parallel',
    primaryCompanion: 'kotoba',
    suggestedTabs: ['curriculum', 'reading'],
  },
  {
    id: 'jlpt',
    label: {
      en: 'Prepare for JLPT (N5–N1)',
      ko: 'JLPT 시험 대비 (N5–N1)',
      de: 'JLPT-Vorbereitung (N5–N1)',
    },
    summary: {
      en: 'Eliminate kana decoding hesitation and orthographic mistakes (long vowels, じ/ぢ, っ) early.',
      ko: '초반부터 가나 읽기 지연과 장음·촉음·표기 실수를 완전히 제거합니다.',
      de: 'Beseitige früh Zögern beim Kana-Lesen und Schreibfehler bei Langvokalen, じ/ぢ und っ.',
    },
    kanaFocus: {
      en: 'Target Independent Reading Readiness & Retained Fluency across all 208 core units + essential extended katakana.',
      ko: '핵심 208단위와 필수 확장 가타카나에서 독립 읽기 및 장기 기억 유창성을 달성하세요.',
      de: 'Erreiche eigenständiges Lesen und Langzeit-Flüssigkeit für alle 208 Kerneinheiten plus wichtige erweiterte Katakana.',
    },
    ecosystemPlan: {
      en: 'Pair Kotoba for structured vocabulary/kanji SRS with Bunshō for JLPT grammar and reading passages.',
      ko: 'Kotoba로 체계적 어휘·한자 SRS를, Bunshō로 JLPT 문법과 독해를 병행하세요.',
      de: 'Kombiniere strukturiertes Vokabel-/Kanji-SRS in Kotoba mit JLPT-Grammatik und Lesetexten in Bunshō.',
    },
    recommendedPath: 'hiragana-first',
    primaryCompanion: 'both',
    suggestedTabs: ['curriculum', 'pronunciation', 'reading'],
  },
  {
    id: 'reading_fluency',
    label: {
      en: 'Read faster without romaji',
      ko: '로마자 없이 빠르게 읽기',
      de: 'Schneller lesen ohne Rōmaji',
    },
    summary: {
      en: 'Already know kana? Jump directly into untimed/timed fluency drills, unseen katakana decoding, and multi-font practice.',
      ko: '가나를 이미 알고 계신가요? 바로 유창성 훈련, 미학습 가타카나 해독, 멀티 폰트 연습으로 시작하세요.',
      de: 'Kana schon bekannt? Starte direkt mit Lesefluss-Drills, unbekannten Katakana-Wörtern und Schriftarten-Training.',
    },
    kanaFocus: {
      en: 'Set Romanization to Hidden or After Reveal, and train in Reading Academy, Multi-Font Charts, and Confusion Trainer.',
      ko: '로마자 표시를 숨김으로 바꾸고 읽기 아카데미, 멀티 폰트 차트, 혼동 문자 트레이너를 활용하세요.',
      de: 'Stelle Rōmaji auf „Ausgeblendet“ oder „Nach Aufdecken“ und nutze Lese-Akademie, Schriftarten-Tabellen und Verwechslungstrainer.',
    },
    ecosystemPlan: {
      en: 'Access Bunshō directly for full-sentence reading comprehension and Kotoba for kanji recognition.',
      ko: '문장 독해는 Bunshō에서, 한자 인식은 Kotoba에서 바로 이어서 학습할 수 있습니다.',
      de: 'Wechsle direkt zu Bunshō für Satz-Leseverständnis und zu Kotoba für Kanji-Erkennung.',
    },
    recommendedPath: 'parallel',
    primaryCompanion: 'bunshou',
    suggestedTabs: ['reading', 'katakana_lab'],
  },
  {
    id: 'advanced_hub',
    label: {
      en: 'Already fluent in kana (Hub)',
      ko: '이미 가나 숙달 — 바로 다음 단계로',
      de: 'Kana bereits sicher (Hub)',
    },
    summary: {
      en: 'No gating required. Head straight into Kotoba for kanji/vocabulary or Bunshō for grammar/sentences anytime.',
      ko: '가나 수료 조건 없이 언제든 Kotoba(어휘·한자)와 Bunshō(문법·문장)로 바로 이동할 수 있습니다.',
      de: 'Keine Sperren nötig. Gehe jederzeit direkt zu Kotoba für Kanji/Vokabeln oder zu Bunshō für Grammatik/Sätze.',
    },
    kanaFocus: {
      en: 'Optional: Use Extended Katakana reference or quick Multi-Font/Confusion checks whenever helpful.',
      ko: '필요할 때만 확장 가타카나 참고표나 혼동 문자 점검 도구로 활용하세요.',
      de: 'Optional: Nutze bei Bedarf die Übersicht für erweiterte Katakana oder kurze Schriftarten-/Verwechslungschecks.',
    },
    ecosystemPlan: {
      en: 'Direct entry to both Kotoba and Bunshō is permanently open on the Hub.',
      ko: '허브 화면에서 Kotoba와 Bunshō로 즉시 이동할 수 있습니다.',
      de: 'Der direkte Einstieg in Kotoba und Bunshō steht im Hub jederzeit offen.',
    },
    recommendedPath: 'parallel',
    primaryCompanion: 'both',
    suggestedTabs: ['katakana_lab', 'reading'],
  },
];

export const AUDIO_PROVENANCE_MANIFEST: AudioAssetManifestEntry[] = [
  {
    assetId: 'audio-strategy-independent-v2',
    kanaOrText: 'Japanese curriculum and custom Japanese text',
    intendedPronunciation: 'Generated Japanese reference speech via Open JTalk / HTS',
    source: 'On-device WebAssembly synthesis with optional offline dictionary and voice pack',
    sourceType: 'generated_reference',
    license: 'Open JTalk / HTS BSD; WASM glue MIT; dictionary BSD; Mei CC BY 3.0',
    attribution: 'MMDAgent Project Team, Nagoya Institute of Technology (2009–2013); Open JTalk and HTS contributors',
    offlineEligible: true,
    verificationStatus: 'device_dependent',
  },
  {
    assetId: 'audio-strategy-device-tts',
    kanaOrText: 'All 208 core kana, 28 extended katakana & practice corpus',
    intendedPronunciation: 'Japanese (ja-JP) speech synthesis via Web Speech API',
    source: 'Local browser / OS Web Speech API (ja-JP voice)',
    sourceType: 'device_tts',
    license: 'Platform / OS built-in voice engine',
    attribution: 'User device Japanese speech synthesis engine',
    offlineEligible: false, // Depends on whether user OS has local offline ja-JP voice installed
    verificationStatus: 'device_dependent',
  },
];

export const THIRD_PARTY_SOURCES: {
  name: string;
  url: string;
  license: string;
  usage: LocalizedText;
  attribution: string;
}[] = [
  {
    name: 'KanjiVG',
    url: 'https://kanjivg.tagaini.net/',
    license: 'Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)',
    usage: {
      en: 'Authentic verified SVG stroke-order paths and stroke number coordinates for all 161 individual kana & marks (46 basic hiragana, 46 basic katakana, 25 modified hiragana, 25 modified katakana, 18 small kana, and ー).',
      ko: '161개 개별 가나 및 기호(기본 히라가나 46, 기본 가타카나 46, 탁음·반탁음 히라가나 25, 탁음·반탁음 가타카나 25, 작은 가나 18, 장음 기호 ー)의 검증된 SVG 획순 경로와 번호 좌표 데이터.',
      de: 'Geprüfte SVG-Strichfolgen und Strichnummern für alle 161 einzelnen Kana & Zeichen (46 Grund-Hiragana, 46 Grund-Katakana, 25 modifizierte Hiragana, 25 modifizierte Katakana, 18 kleine Kana und ー).',
    },
    attribution: 'KanjiVG © 2009–2024 Ulrich Apel (github.com/KanjiVG/kanjivg).',
  },
  {
    name: 'ts-fsrs (v6.0.0)',
    url: 'https://open-spaced-repetition.github.io/ts-fsrs/',
    license: 'MIT License',
    usage: {
      en: 'Genuine Free Spaced Repetition Scheduler (FSRS-6) memory-state modeling, forgetting curve retrievability, and interval scheduling.',
      ko: 'FSRS-6 간격 반복 스케줄러 기반 기억 상태 모델링, 망각 곡선 회상 확률 계산 및 복습 간격 스케줄링.',
      de: 'Echte FSRS-6-Gedächtnismodellierung (Free Spaced Repetition Scheduler), Vergessenskurven-Abrufbarkeit und Intervallplanung.',
    },
    attribution: 'Open Spaced Repetition / ts-fsrs contributors.',
  },
  {
    name: 'Japanese Agency for Cultural Affairs (文化庁) — Gairaigo no Hyōki',
    url: 'https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairai/',
    license: 'Linguistic reference guideline',
    usage: {
      en: 'Orthographic classification reference distinguishing Table 1 essential/common extended katakana combinations from Table 2 specialized loanword spellings.',
      ko: '필수·일반 확장 가타카나 조합(제1표)과 특수 외래어 표기(제2표)를 구분하는 일본 문화청 외래어 표기 기준 참고.',
      de: 'Orthografische Referenz zur Unterscheidung wichtiger/geläufiger erweiterter Katakana-Kombinationen (Tabelle 1) von speziellen Lehnwort-Schreibweisen (Tabelle 2).',
    },
    attribution: 'Agency for Cultural Affairs, Government of Japan (Cabinet Notification No. 2, 1991).',
  },
  {
    name: 'TUFS Japanese Pronunciation Modules (東京外国語大学)',
    url: 'https://www.coelang.tufs.ac.jp/ja/en/pmod/',
    license: 'Methodological linguistic reference',
    usage: {
      en: 'Pedagogical methodology reference for mora timing, consonant length (sokuon), vowel length, and nasal ん conditioning.',
      ko: '모라 박자, 촉음(자음 길이), 장음(모음 길이), 비음 ん의 음운 변화 지도를 위한 도쿄외국어대학 발음 모듈 참고.',
      de: 'Sprachdidaktische Referenz für Moren-Timing, Konsonantenlänge (Sokuon), Vokallänge und die Aussprachevarianten des nasalen ん.',
    },
    attribution: 'Tokyo University of Foreign Studies.',
  },
  {
    name: 'Google Fonts (Plus Jakarta Sans, DM Sans, IBM Plex Mono, Noto Sans JP, Shippori Mincho, Klee One, Noto Sans KR)',
    url: 'https://fonts.google.com/',
    license: 'SIL Open Font License 1.1 (OFL)',
    usage: {
      en: 'Japanese multi-font generalization (gothic sans, mincho serif, textbook brush Klee One) and multilingual UI typography with system font offline fallbacks.',
      ko: '일본어 다중 서체 학습(고딕, 명조, 교과서 손글씨체) 및 다국어 인터페이스 타이포그래피와 오프라인 시스템 서체 폴백.',
      de: 'Japanische Mehrschrift-Erkennung (Sans/Gothic, Mincho-Serif, Schulbuch-Pinsel Klee One) und mehrsprachige UI-Typografie mit Offline-Systemschrift-Fallback.',
    },
    attribution: 'Google Fonts & respective SIL OFL font authors.',
  },
];
