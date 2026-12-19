import { RubySegment } from '../types/curriculum';

export interface OmikujiProverbItem {
  id: string;
  blessing: '大吉' | '中吉' | '吉' | '末吉';
  blessingRomaji: string;
  blessingEnglish: string;
  japanese: string;
  segments: RubySegment[];
  romaji: string;
  literalEnglish: string;
  meaning: string;
  culturalNote: string;
  studyTip: string;
}

export const OMIKUJI_PROVERBS: OmikujiProverbItem[] = [
  {
    id: 'nanakorobi-yaoki',
    blessing: '大吉',
    blessingRomaji: 'Daikichi',
    blessingEnglish: 'Great Blessing',
    japanese: '七転び八起き',
    segments: [
      { text: '七転', reading: 'ななころ' },
      { text: 'び' },
      { text: '八起', reading: 'やお' },
      { text: 'き' },
    ],
    romaji: 'Nanakorobi yaoki',
    literalEnglish: 'Fall down seven times, stand up eight.',
    meaning: 'Perseverance through every mistake leads to true mastery.',
    culturalNote:
      'Associated with round red Daruma dolls from Takasaki that always tilt back upright when pushed over.',
    studyTip: 'Don’t fear pressing "Again" on a flashcard—every lapse strengthens your recall!',
  },
  {
    id: 'keizoku-wa-chikara',
    blessing: '大吉',
    blessingRomaji: 'Daikichi',
    blessingEnglish: 'Great Blessing',
    japanese: '継続は力なり',
    segments: [
      { text: '継続', reading: 'けいぞく' },
      { text: 'は' },
      { text: '力', reading: 'ちから' },
      { text: 'なり' },
    ],
    romaji: 'Keizoku wa chikara nari',
    literalEnglish: 'Continuation is power.',
    meaning: 'Consistent daily effort compounds into extraordinary ability.',
    culturalNote:
      'Inscribed in calligraphy scrolls across Japanese budō dojos and study halls.',
    studyTip: 'Even 10 sentences a day builds an unbreakable foundation across 20 units.',
  },
  {
    id: 'ichigo-ichie',
    blessing: '大吉',
    blessingRomaji: 'Daikichi',
    blessingEnglish: 'Great Blessing',
    japanese: '一期一会',
    segments: [
      { text: '一期', reading: 'いちご' },
      { text: '一会', reading: 'いちえ' },
    ],
    romaji: 'Ichigo ichie',
    literalEnglish: 'One time, one meeting.',
    meaning: 'Treasure every moment and encounter, for it will never recur in the exact same way.',
    culturalNote:
      'Rooted in the Kyoto tea ceremony philosophy of Sen no Rikyū—approaching each bowl of tea with full presence.',
    studyTip: 'Read each Japanese sentence aloud once with full attention to its rhythm.',
  },
  {
    id: 'chiri-mo-tsumoreba',
    blessing: '中吉',
    blessingRomaji: 'Chūkichi',
    blessingEnglish: 'Middle Blessing',
    japanese: '塵も積もれば山となる',
    segments: [
      { text: '塵', reading: 'ちり' },
      { text: 'も' },
      { text: '積', reading: 'つ' },
      { text: 'もれば' },
      { text: '山', reading: 'やま' },
      { text: 'となる' },
    ],
    romaji: 'Chiri mo tsumoreba yama to naru',
    literalEnglish: 'Even dust, when piled up, becomes a mountain.',
    meaning: 'Small daily sentences accumulate into fluent comprehension.',
    culturalNote:
      'Notice the particles も (even) and と (into/becomes) working together in this classic proverb.',
    studyTip: 'Master one particle contrast today in the Grammar Handbook.',
  },
  {
    id: 'nichinichi-kore-kojitsu',
    blessing: '大吉',
    blessingRomaji: 'Daikichi',
    blessingEnglish: 'Great Blessing',
    japanese: '日日是好日',
    segments: [
      { text: '日日', reading: 'にちにち' },
      { text: '是', reading: 'これ' },
      { text: '好日', reading: 'こうじつ' },
    ],
    romaji: 'Nichinichi kore kōjitsu',
    literalEnglish: 'Every single day is a good day.',
    meaning: 'Whether sunny or rainy, each day offers a fresh opportunity to learn and grow.',
    culturalNote:
      'A beloved Zen calligraphy phrase hanging in Kyoto temple alcoves (tokonoma).',
    studyTip: 'Try Listening-First mode today to tune your ear to natural Japanese cadence.',
  },
  {
    id: 'ishi-no-ue-ni-mo-sannen',
    blessing: '中吉',
    blessingRomaji: 'Chūkichi',
    blessingEnglish: 'Middle Blessing',
    japanese: '石の上にも三年',
    segments: [
      { text: '石', reading: 'いし' },
      { text: 'の' },
      { text: '上', reading: 'うえ' },
      { text: 'にも' },
      { text: '三年', reading: 'さんねん' },
    ],
    romaji: 'Ishi no ue ni mo sannen',
    literalEnglish: 'Three years even on a cold stone.',
    meaning: 'Patience and steady sitting eventually warm even the coldest rock.',
    culturalNote:
      'Uses the exact A1 location pattern [Noun] の 上 に (on top of [Noun]) taught in Unit 4!',
    studyTip: 'Review Unit 4 spatial words (上, 下, 中, 隣) if you spot them today.',
  },
  {
    id: 'senri-no-michi',
    blessing: '吉',
    blessingRomaji: 'Kichi',
    blessingEnglish: 'Blessing',
    japanese: '千里の道も一歩から',
    segments: [
      { text: '千里', reading: 'せんり' },
      { text: 'の' },
      { text: '道', reading: 'みち' },
      { text: 'も' },
      { text: '一歩', reading: 'いっぽ' },
      { text: 'から' },
    ],
    romaji: 'Senri no michi mo ippo kara',
    literalEnglish: 'Even a journey of a thousand ri begins from a single step.',
    meaning: 'Every grand achievement starts with today’s first step.',
    culturalNote:
      'Uses the A1 particle から (from / starting point) that you practice across Units 6 and 20.',
    studyTip: 'Complete Step 1, Step 2, and Step 3 for your current unit today.',
  },
  {
    id: 'narau-yori-narero',
    blessing: '中吉',
    blessingRomaji: 'Chūkichi',
    blessingEnglish: 'Middle Blessing',
    japanese: '習うより慣れろ',
    segments: [
      { text: '習', reading: 'なら' },
      { text: 'うより' },
      { text: '慣', reading: 'な' },
      { text: 'れろ' },
    ],
    romaji: 'Narau yori narero',
    literalEnglish: 'Rather than just being taught, get used to it by doing.',
    meaning: 'Active immersion and hands-on practice beat passive memorization.',
    culturalNote:
      'Captures the heart of Bunshō: reading real sentences in context rather than isolated word lists.',
    studyTip: 'Use Sentence Scramble mode to actively build Japanese syntax with your hands.',
  },
  {
    id: 'ashita-wa-ashita-no-kaze',
    blessing: '吉',
    blessingRomaji: 'Kichi',
    blessingEnglish: 'Blessing',
    japanese: '明日は明日の風が吹く',
    segments: [
      { text: '明日', reading: 'あした' },
      { text: 'は' },
      { text: '明日', reading: 'あした' },
      { text: 'の' },
      { text: '風', reading: 'かぜ' },
      { text: 'が' },
      { text: '吹', reading: 'ふ' },
      { text: 'く' },
    ],
    romaji: 'Ashita wa ashita no kaze ga fuku',
    literalEnglish: 'Tomorrow, tomorrow’s wind will blow.',
    meaning: 'Do your best today and greet tomorrow with a calm, refreshed mind.',
    culturalNote:
      'Notice the textbook contrast between は (topic: As for tomorrow) and が (subject: tomorrow’s wind blows)!',
    studyTip: 'Notice how は sets the topic while が marks the active subject on card backs.',
  },
  {
    id: 'warau-kado-ni-wa-fuku',
    blessing: '大吉',
    blessingRomaji: 'Daikichi',
    blessingEnglish: 'Great Blessing',
    japanese: '笑う門には福来る',
    segments: [
      { text: '笑', reading: 'わら' },
      { text: 'う' },
      { text: '門', reading: 'かど' },
      { text: 'には' },
      { text: '福', reading: 'ふく' },
      { text: '来', reading: 'きた' },
      { text: 'る' },
    ],
    romaji: 'Warau kado ni wa fuku kitaru',
    literalEnglish: 'Good fortune comes to the gate of those who smile.',
    meaning: 'A joyful, curious attitude invites good luck and effortless learning.',
    culturalNote:
      'Traditionally recited during Japanese New Year (Oshōgatsu) and painted on festive karuta cards.',
    studyTip: 'Read a Unit Mini-Dialogue story aloud and enjoy the characters’ conversation!',
  },
];

export interface OmikujiKoreanOverlay {
  blessingKo: string;
  literalKo: string;
  meaningKo: string;
  culturalNoteKo: string;
  studyTipKo: string;
}

export const OMIKUJI_KOREAN_OVERLAY: Record<string, OmikujiKoreanOverlay> = {
  'nanakorobi-yaoki': {
    blessingKo: '대길 (大吉)',
    literalKo: '일곱 번 넘어져도 여덟 번 일어난다.',
    meaningKo: '실수를 거듭해도 포기하지 않고 다시 일어서는 끈기가 진짜 실력을 만듭니다.',
    culturalNoteKo: '밀어도 늘 오뚝이처럼 다시 일어서는 다카사키의 붉은 다루마 인형과 함께 전해지는 격언입니다.',
    studyTipKo: '플래시카드에서 “다시”를 누르는 것을 두려워하지 마세요. 틀린 기억을 다시 꺼낼수록 기억이 단단해집니다.',
  },
  'keizoku-wa-chikara': {
    blessingKo: '대길 (大吉)',
    literalKo: '계속함이 곧 힘이다.',
    meaningKo: '매일 꾸준히 쌓아 올린 작은 노력이 모여 흔들리지 않는 실력이 됩니다.',
    culturalNoteKo: '일본의 무도 도장이나 서당의 족자에 자주 걸리는 대표적인 좌우명입니다.',
    studyTipKo: '하루 10문장만 꾸준히 읽고 복습해도 112개 단원의 탄탄한 토대가 완성됩니다.',
  },
  'ichigo-ichie': {
    blessingKo: '대길 (大吉)',
    literalKo: '평생에 단 한 번의 만남.',
    meaningKo: '지금 마주한 순간과 인연은 똑같이 다시 오지 않으므로 온 마음을 다해 소중히 대하라는 뜻입니다.',
    culturalNoteKo: '센노 리큐의 교토 다도 정신에서 유래하여, 차 한 잔에도 온전한 정성을 담는 태도를 일컫습니다.',
    studyTipKo: '일본어 문장을 만날 때마다 리듬을 느끼며 소리 내어 한 번씩 읽어 보세요.',
  },
  'chiri-mo-tsumoreba': {
    blessingKo: '중길 (中吉)',
    literalKo: '티끌도 모이면 산이 된다.',
    meaningKo: '하루의 짧은 문장 학습이 차곡차곡 쌓이면 유창한 독해력으로 이어집니다.',
    culturalNoteKo: '이 속담 속에는 조사 も(~도)와 と(~이/가 되다)의 쓰임이 자연스럽게 담겨 있습니다.',
    studyTipKo: '오늘 문법 아카데미에서 헷갈리는 조사 비교 카드 한 쌍만 확실히 익혀 보세요.',
  },
  'nichinichi-kore-kojitsu': {
    blessingKo: '대길 (大吉)',
    literalKo: '날마다 좋은 날이다.',
    meaningKo: '맑은 날이든 비 오는 날이든 매일이 배우고 성장할 새로운 기회가 됩니다.',
    culturalNoteKo: '교토 사찰의 도코노마(床の間)에 자주 걸리는 선종 서예 글귀입니다.',
    studyTipKo: '오늘은 듣기 우선 모드로 일본어 특유의 억양과 리듬에 귀를 기울여 보세요.',
  },
  'ishi-no-ue-ni-mo-sannen': {
    blessingKo: '중길 (中吉)',
    literalKo: '차가운 돌 위에서도 3년.',
    meaningKo: '인내심을 갖고 꾸준히 앉아 버티면 차가운 돌도 어느새 따뜻해진다는 뜻입니다.',
    culturalNoteKo: 'A1 단원에서 배우는 위치 표현 「[명사] の 上 に(~위에)」 구조가 그대로 들어 있습니다.',
    studyTipKo: '공간 위치 표현(上, 下, 中, 隣)이 나오면 장면을 머릿속에 그리며 복습해 보세요.',
  },
  'senri-no-michi': {
    blessingKo: '길 (吉)',
    literalKo: '천 리 길도 한 걸음부터.',
    meaningKo: '아무리 큰 성취라도 오늘 내딛는 첫 걸음에서 시작됩니다.',
    culturalNoteKo: '출발점을 나타내는 기초 조사 から(~부터)가 자연스럽게 쓰인 표현입니다.',
    studyTipKo: '오늘 현재 단원의 문법·문장·독해 3단계 흐름을 가볍게 완주해 보세요.',
  },
  'narau-yori-narero': {
    blessingKo: '중길 (中吉)',
    literalKo: '배우기보다 익숙해져라.',
    meaningKo: '이론만 외우기보다 직접 보고 듣고 써 보며 몸에 익히는 실천이 훨씬 효과적입니다.',
    culturalNoteKo: '단어장 암기 대신 실제 문장 속에서 익히는 Bunshō의 학습 철학과 맞닿아 있습니다.',
    studyTipKo: '문장 배열 연습으로 일본어 어순을 직접 손으로 조립해 보세요.',
  },
  'ashita-wa-ashita-no-kaze': {
    blessingKo: '길 (吉)',
    literalKo: '내일은 내일의 바람이 분다.',
    meaningKo: '오늘 최선을 다했다면 내일은 가볍고 차분한 마음으로 맞이하라는 격려입니다.',
    culturalNoteKo: '화제를 꺼내는 は(내일은)와 주어를 강조하는 が(내일의 바람이)의 대조가 선명하게 드러납니다.',
    studyTipKo: '카드 뒷면에서 は와 が가 어떤 역할 차이로 쓰였는지 주의 깊게 살펴보세요.',
  },
  'warau-kado-ni-wa-fuku': {
    blessingKo: '대길 (大吉)',
    literalKo: '웃는 문에는 복이 들어온다.',
    meaningKo: '즐겁고 호기심 어린 태도로 배우면 실력도 행운도 자연스럽게 따라옵니다.',
    culturalNoteKo: '일본 설날(お正月)에 즐겨 암송하며 전통 가루타 카드에도 자주 등장하는 길상 속담입니다.',
    studyTipKo: '독해 아카데미의 짧은 대화문을 소리 내어 읽으며 등장인물의 말투를 즐겨 보세요.',
  },
};

export interface OmikujiGermanOverlay {
  blessingDe: string;
  literalDe: string;
  meaningDe: string;
  culturalNoteDe: string;
  studyTipDe: string;
}

export const OMIKUJI_GERMAN_OVERLAY: Record<string, OmikujiGermanOverlay> = {
  'nanakorobi-yaoki': {
    blessingDe: 'Großes Glück (大吉)',
    literalDe: 'Siebenmal hinfallen, achtmal aufstehen.',
    meaningDe: 'Ausdauer nach jedem Fehler führt zu echter Sprachbeherrschung.',
    culturalNoteDe: 'Verbunden mit den roten Daruma-Figuren aus Takasaki, die sich immer wieder aufrichten, wenn man sie anstößt.',
    studyTipDe: 'Scheue dich nicht, bei einer Karte auf „Nochmal“ zu drücken — jeder Rückfall stärkt den späteren Abruf.',
  },
  'keizoku-wa-chikara': {
    blessingDe: 'Großes Glück (大吉)',
    literalDe: 'Dranbleiben ist Kraft.',
    meaningDe: 'Regelmäßiges tägliches Üben summiert sich zu außergewöhnlicher Sicherheit.',
    culturalNoteDe: 'Ein klassisches Kalligrafie-Motto in japanischen Budō-Dōjōs und Studierzimmern.',
    studyTipDe: 'Schon 10 Sätze am Tag bauen über alle 112 Lektionen ein tragfähiges Fundament auf.',
  },
  'ichigo-ichie': {
    blessingDe: 'Großes Glück (大吉)',
    literalDe: 'Einmal im Leben, eine einzige Begegnung.',
    meaningDe: 'Schätze jeden Augenblick und jede Begegnung, denn sie kehren nie in derselben Form zurück.',
    culturalNoteDe: 'Wurzelt in der Teeweg-Philosophie von Sen no Rikyū in Kyōto — jeder Schale Tee volle Aufmerksamkeit schenken.',
    studyTipDe: 'Sprich jeden japanischen Satz einmal bewusst laut mit und achte auf seinen Rhythmus.',
  },
  'chiri-mo-tsumoreba': {
    blessingDe: 'Mittleres Glück (中吉)',
    literalDe: 'Selbst Staub wird, wenn er sich häuft, zu einem Berg.',
    meaningDe: 'Kleine tägliche Lerneinheiten wachsen zu flüssigem Sprachverständnis zusammen.',
    culturalNoteDe: 'Achte auf das Zusammenspiel der Partikeln も („sogar/auch“) und と („zu etwas werden“) in diesem Sprichwort.',
    studyTipDe: 'Festige heute ein häufig verwechseltes Partikelpaar im kontrastiven Grammatiklabor.',
  },
  'nichinichi-kore-kojitsu': {
    blessingDe: 'Großes Glück (大吉)',
    literalDe: 'Jeder einzelne Tag ist ein guter Tag.',
    meaningDe: 'Ob Sonne oder Regen — jeder Tag bietet eine neue Chance zum Lernen und Wachsen.',
    culturalNoteDe: 'Ein beliebter Zen-Spruch auf Hängerollen in den Bildnischen (Tokonoma) von Tempeln in Kyōto.',
    studyTipDe: 'Probiere heute den Modus „Hören zuerst“, um dein Gehör für natürliche japanische Satzmelodie zu schärfen.',
  },
  'ishi-no-ue-ni-mo-sannen': {
    blessingDe: 'Mittleres Glück (中吉)',
    literalDe: 'Selbst auf einem kalten Stein drei Jahre lang.',
    meaningDe: 'Mit Geduld und Beständigkeit wird selbst der kälteste Stein irgendwann warm.',
    culturalNoteDe: 'Verwendet genau das A1-Ortsmuster [Nomen] の 上 に („auf [Nomen]“), das du in den Grundlagen lernst.',
    studyTipDe: 'Wiederhole heute Ortswörter wie 上, 下, 中 und 隣 mit konkreten Bildern im Kopf.',
  },
  'senri-no-michi': {
    blessingDe: 'Glück (吉)',
    literalDe: 'Auch ein Weg von tausend Meilen beginnt mit dem ersten Schritt.',
    meaningDe: 'Jedes große Ziel beginnt mit dem ersten Schritt, den du heute machst.',
    culturalNoteDe: 'Zeigt die Partikel から („von / ab“ als Ausgangspunkt), die im Alltag unverzichtbar ist.',
    studyTipDe: 'Durchlaufe heute in deiner aktuellen Lektion ruhig Grammatik, Sätze und einen kurzen Lesetext.',
  },
  'narau-yori-narero': {
    blessingDe: 'Mittleres Glück (中吉)',
    literalDe: 'Lieber durch Praxis vertraut werden, als nur Theorie lernen.',
    meaningDe: 'Aktives Anwenden und regelmäßiger Kontakt schlagen reines Auswendiglernen.',
    culturalNoteDe: 'Spiegelt das Kernprinzip von Bunshō wider: echtes Japanisch im Satzkontext statt isolierter Vokabellisten.',
    studyTipDe: 'Nutze die Satzbau-Übung, um die japanische Wortstellung aktiv zusammenzusetzen.',
  },
  'ashita-wa-ashita-no-kaze': {
    blessingDe: 'Glück (吉)',
    literalDe: 'Morgen weht der Wind von morgen.',
    meaningDe: 'Gib heute dein Bestes und begegne dem morgigen Tag mit ruhigem, frischem Kopf.',
    culturalNoteDe: 'Ein Lehrbuchbeispiel für den Kontrast zwischen は (Thema: „was morgen betrifft“) und が (Subjekt: „der Wind weht“).',
    studyTipDe: 'Achte auf der Kartenrückseite bewusst darauf, wie は das Thema setzt und が das Subjekt markiert.',
  },
  'warau-kado-ni-wa-fuku': {
    blessingDe: 'Großes Glück (大吉)',
    literalDe: 'Durch ein lachendes Tor tritt das Glück ein.',
    meaningDe: 'Eine fröhliche, neugierige Haltung zieht Glück an und macht das Lernen spürbar leichter.',
    culturalNoteDe: 'Wird traditionell zum japanischen Neujahrsfest (Oshōgatsu) zitiert und ziert festliche Karuta-Spielkarten.',
    studyTipDe: 'Lies heute einen kurzen Alltagsdialog laut mit und achte auf Tonfall und Höflichkeit.',
  },
};

export function localizeOmikuji(item: OmikujiProverbItem, lang: 'en' | 'ko' | 'de') {
  if (lang === 'en') {
    return {
      ...item,
      blessingLabel: `${item.blessingRomaji} · ${item.blessingEnglish}`,
      literal: item.literalEnglish,
      meaning: item.meaning,
      culturalNote: item.culturalNote,
      studyTip: item.studyTip,
    };
  }
  if (lang === 'de') {
    const ov = OMIKUJI_GERMAN_OVERLAY[item.id];
    return {
      ...item,
      blessingLabel: ov?.blessingDe ?? item.blessingEnglish,
      literal: ov?.literalDe ?? item.literalEnglish,
      literalEnglish: ov?.literalDe ?? item.literalEnglish,
      meaning: ov?.meaningDe ?? item.meaning,
      culturalNote: ov?.culturalNoteDe ?? item.culturalNote,
      studyTip: ov?.studyTipDe ?? item.studyTip,
    };
  }
  const ov = OMIKUJI_KOREAN_OVERLAY[item.id];
  return {
    ...item,
    blessingLabel: ov?.blessingKo ?? item.blessingEnglish,
    literal: ov?.literalKo ?? item.literalEnglish,
    literalEnglish: ov?.literalKo ?? item.literalEnglish,
    meaning: ov?.meaningKo ?? item.meaning,
    culturalNote: ov?.culturalNoteKo ?? item.culturalNote,
    studyTip: ov?.studyTipKo ?? item.studyTip,
  };
}

export interface UnitGoshuinMeta {
  unitId: string;
  ordinalKanji: string;
  calligraphyKanji: string;
  shrineTitle: string;
  sealStamp: string;
}

export const UNIT_GOSHUIN_STAMPS: Record<string, UnitGoshuinMeta> = {
  'a11-u01': {
    unitId: 'a11-u01',
    ordinalKanji: '第一番',
    calligraphyKanji: '礼節',
    shrineTitle: '初対面・挨拶之印',
    sealStamp: '挨拶達成',
  },
  'a11-u02': {
    unitId: 'a11-u02',
    ordinalKanji: '第二番',
    calligraphyKanji: '名乗',
    shrineTitle: '自己紹介・所属之印',
    sealStamp: '自己達成',
  },
  'a11-u03': {
    unitId: 'a11-u03',
    ordinalKanji: '第三番',
    calligraphyKanji: '指示',
    shrineTitle: 'これ・それ・所有之印',
    sealStamp: '指示達成',
  },
  'a11-u04': {
    unitId: 'a11-u04',
    ordinalKanji: '第四番',
    calligraphyKanji: '方位',
    shrineTitle: '場所・道案内之印',
    sealStamp: '場所達成',
  },
  'a11-u05': {
    unitId: 'a11-u05',
    ordinalKanji: '第五番',
    calligraphyKanji: '数理',
    shrineTitle: '数字・買物勘定之印',
    sealStamp: '数理達成',
  },
  'a11-u06': {
    unitId: 'a11-u06',
    ordinalKanji: '第六番',
    calligraphyKanji: '刻限',
    shrineTitle: '時間・曜日予定之印',
    sealStamp: '時間達成',
  },
  'a11-u07': {
    unitId: 'a11-u07',
    ordinalKanji: '第七番',
    calligraphyKanji: '存在',
    shrineTitle: '有情・無情存在之印',
    sealStamp: '存在達成',
  },
  'a11-u08': {
    unitId: 'a11-u08',
    ordinalKanji: '第八番',
    calligraphyKanji: '言動',
    shrineTitle: '日常動詞・行動之印',
    sealStamp: '動詞達成',
  },
  'a11-u09': {
    unitId: 'a11-u09',
    ordinalKanji: '第九番',
    calligraphyKanji: '風雅',
    shrineTitle: '形容詞・描写之印',
    sealStamp: '描写達成',
  },
  'a11-u10': {
    unitId: 'a11-u10',
    ordinalKanji: '第十番',
    calligraphyKanji: '好悪',
    shrineTitle: '嗜好・家族紹介之印',
    sealStamp: '嗜好達成',
  },
  'a12-u11': {
    unitId: 'a12-u11',
    ordinalKanji: '第十一番',
    calligraphyKanji: '追憶',
    shrineTitle: '過去形・旅の記憶之印',
    sealStamp: '過去達成',
  },
  'a12-u12': {
    unitId: 'a12-u12',
    ordinalKanji: '第十二番',
    calligraphyKanji: '感想',
    shrineTitle: '過去形容・天候之印',
    sealStamp: '感想達成',
  },
  'a12-u13': {
    unitId: 'a12-u13',
    ordinalKanji: '第十三番',
    calligraphyKanji: '連繋',
    shrineTitle: 'て形・日常順序之印',
    sealStamp: '順序達成',
  },
  'a12-u14': {
    unitId: 'a12-u14',
    ordinalKanji: '第十四番',
    calligraphyKanji: '懇願',
    shrineTitle: '依頼・許可礼儀之印',
    sealStamp: '礼儀達成',
  },
  'a12-u15': {
    unitId: 'a12-u15',
    ordinalKanji: '第十五番',
    calligraphyKanji: '勧誘',
    shrineTitle: '誘い・週末計画之印',
    sealStamp: '勧誘達成',
  },
  'a12-u16': {
    unitId: 'a12-u16',
    ordinalKanji: '第十六番',
    calligraphyKanji: '饗宴',
    shrineTitle: '茶屋・料理注文之印',
    sealStamp: '注文達成',
  },
  'a12-u17': {
    unitId: 'a12-u17',
    ordinalKanji: '第十七番',
    calligraphyKanji: '旅路',
    shrineTitle: '鉄道・乗換案内之印',
    sealStamp: '旅路達成',
  },
  'a12-u18': {
    unitId: 'a12-u18',
    ordinalKanji: '第十八番',
    calligraphyKanji: '躍動',
    shrineTitle: '進行・習慣状態之印',
    sealStamp: '進行達成',
  },
  'a12-u19': {
    unitId: 'a12-u19',
    ordinalKanji: '第十九番',
    calligraphyKanji: '志望',
    shrineTitle: '願望・将来計画之印',
    sealStamp: '願望達成',
  },
  'a12-u20': {
    unitId: 'a12-u20',
    ordinalKanji: '第二十番',
    calligraphyKanji: '結実',
    shrineTitle: '理由・意見表明之印',
    sealStamp: '大願成就',
  },
};
