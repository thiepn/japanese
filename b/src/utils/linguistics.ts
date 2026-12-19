import { ALL_SENTENCES } from '../data/sentences';
import { CURRICULUM_UNITS } from '../data/units';
import { localizeGrammarTag } from '../data/bilingualGlossary';
import { RubySegment, SentenceItem, UiLanguage } from '../types/curriculum';

export interface ParticleGuideItem {
  particle: string;
  roleTitle: string;
  explanation: string;
}

export const PARTICLE_REFERENCE: Record<string, ParticleGuideItem> = {
  は: {
    particle: 'は',
    roleTitle: 'Topic Marker (pronounced "wa")',
    explanation: 'Introduces the main topic of the sentence ("As for X...").',
  },
  が: {
    particle: 'が',
    roleTitle: 'Subject / Existence / Preference Marker',
    explanation: 'Marks the grammatical subject, things that exist (あります/います), or liked items (好き).',
  },
  を: {
    particle: 'を',
    roleTitle: 'Direct Object Marker (pronounced "o")',
    explanation: 'Marks the direct object receiving an action (e.g., ご飯を食べます).',
  },
  に: {
    particle: 'に',
    roleTitle: 'Time / Destination / Location of Existence',
    explanation: 'Marks specific clock times (七時に), destinations (学校に行きます), or where things exist.',
  },
  で: {
    particle: 'で',
    roleTitle: 'Location of Action / Means & Transport',
    explanation: 'Marks where an active event happens (家で勉強します) or the tool/transport used (電車で行きます).',
  },
  も: {
    particle: 'も',
    roleTitle: 'Inclusion Marker ("also / too")',
    explanation: 'Replaces は, が, or を to mean "also" or "too" (私も学生です).',
  },
  の: {
    particle: 'の',
    roleTitle: 'Possession & Noun Modification ("of / \'s")',
    explanation: 'Connects two nouns to show possession or category (私の本, 日本語の先生).',
  },
  と: {
    particle: 'と',
    roleTitle: 'Companion ("with") & Exhaustive "and"',
    explanation: 'Connects nouns ("A and B") or marks who you do an action with (友達と行きます).',
  },
  か: {
    particle: 'か',
    roleTitle: 'Question Particle',
    explanation: 'Placed at the end of a polite statement to turn it into a question.',
  },
  から: {
    particle: 'から',
    roleTitle: 'Starting Point ("from") & Reason ("because")',
    explanation: 'Marks a starting time/place (九時から) or follows a clause to state a reason ("because / so").',
  },
  へ: {
    particle: 'へ',
    roleTitle: 'Direction Marker (pronounced "e")',
    explanation: 'Highlights the direction of movement toward a destination.',
  },
  まで: {
    particle: 'まで',
    roleTitle: 'Endpoint / Limit ("until / as far as")',
    explanation: 'Marks the temporal or spatial limit of an action (五時まで, 駅まで).',
  },
  より: {
    particle: 'より',
    roleTitle: 'Comparison Standard ("than")',
    explanation: 'Marks the baseline item being compared against (電車より速い).',
  },
  ので: {
    particle: 'ので',
    roleTitle: 'Objective Cause / Reason ("since / because")',
    explanation: 'Connects a softer, objective reason to a natural consequence (雨なので中止します).',
  },
  のに: {
    particle: 'のに',
    roleTitle: 'Unexpected Contrast ("even though / despite")',
    explanation: 'Expresses surprise, regret, or frustration when the outcome defies expectation.',
  },
  ながら: {
    particle: 'ながら',
    roleTitle: 'Simultaneous Action ("while doing")',
    explanation: 'Attaches to a verb masu-stem to show two actions performed at once (音楽を聴きながら).',
  },
  しか: {
    particle: 'しか',
    roleTitle: 'Exclusive Limit ("only / nothing but" + negative)',
    explanation: 'Always pairs with a negative predicate to emphasize scarcity (少ししかない).',
  },
  ばかり: {
    particle: 'ばかり',
    roleTitle: 'Excess / Just Completed ("nothing but / just")',
    explanation: 'Marks repeated excess with nouns/て-form, or recent completion after た-form.',
  },
  ほど: {
    particle: 'ほど',
    roleTitle: 'Degree / Extent ("to the extent that / as much as")',
    explanation: 'Expresses approximate degree or negative comparison (昨日ほど寒くない).',
  },
};

export const PARTICLE_REFERENCE_KO: Record<string, { roleTitle: string; explanation: string }> = {
  は: {
    roleTitle: '주제 조사 (발음 "wa" · 은/는)',
    explanation: '문장의 주제나 대조 대상을 제시합니다 ("~은/는").',
  },
  が: {
    roleTitle: '주격·존재·선호 조사 (이/가)',
    explanation: '문법적 주어, 존재 대상(あります/います), 선호·능력 대상(好き/上手)을 표시합니다.',
  },
  を: {
    roleTitle: '목적격 조사 (발음 "o" · 을/를)',
    explanation: '동작의 직접 목적어를 표시합니다 (예: ご飯を食べます).',
  },
  に: {
    roleTitle: '시각·도착점·존재 위치 조사 (에/에게)',
    explanation: '구체적 시각(七時に), 이동 도착점(学校に行きます), 존재 위치나 대상을 표시합니다.',
  },
  で: {
    roleTitle: '동작 장소·수단/교통 조사 (에서/(으)로)',
    explanation: '행위가 이루어지는 장소(家で勉強します)나 수단·교통편(電車で行きます)을 표시합니다.',
  },
  も: {
    roleTitle: '포함 조사 (도 / 역시)',
    explanation: 'は·が·を를 대신하여 "~도"라는 추가·포함의 뜻을 나타냅니다 (私も学生です).',
  },
  の: {
    roleTitle: '소유·명사 수식 조사 (의)',
    explanation: '두 명사를 연결해 소유·소속·범주를 나타냅니다 (私の本, 日本語の先生).',
  },
  と: {
    roleTitle: '동반("와/과 함께") 및 열거("와/과") 조사',
    explanation: '명사를 나열("A와 B")하거나 행동을 함께하는 상대를 표시합니다 (友達と行きます).',
  },
  か: {
    roleTitle: '의문 종조사 (~까?)',
    explanation: '정중형 문장 끝에 붙어 의문문을 만듭니다.',
  },
  から: {
    roleTitle: '기점("부터") 및 이유("~(으)니까") 조사',
    explanation: '시간·장소의 시작점(九時から)을 나타내거나 절 뒤에 붙어 이유·원인을 제시합니다.',
  },
  へ: {
    roleTitle: '방향 조사 (발음 "e" · (으)로)',
    explanation: '이동이 향하는 방향을 강조해 나타냅니다.',
  },
  まで: {
    roleTitle: '종점·한계 조사 (까지)',
    explanation: '시간이나 공간의 끝 지점·한계를 표시합니다 (五時まで, 駅まで).',
  },
  より: {
    roleTitle: '비교 기준 조사 (~보다)',
    explanation: '비교의 기준이 되는 대상을 표시합니다 (電車より速い).',
  },
  ので: {
    roleTitle: '객관적 원인·이유 접속 조사 (~아서/어서·~므로)',
    explanation: '객관적이고 부드러운 이유와 자연스러운 결과를 연결합니다 (雨なので中止します).',
  },
  のに: {
    roleTitle: '예상 밖의 역접 조사 (~는데도)',
    explanation: '기대와 어긋난 결과에 대한 놀람·아쉬움·불만을 나타냅니다.',
  },
  ながら: {
    roleTitle: '동시 동작 조사 (~(으)면서)',
    explanation: '동사 ます형 어간에 붙어 두 동작을 동시에 행함을 나타냅니다 (音楽を聴きながら).',
  },
  しか: {
    roleTitle: '한정 조사 (~밖에 + 부정)',
    explanation: '항상 부정 서술어와 호응하여 수량·범위가 적음을 강조합니다 (少ししかない).',
  },
  ばかり: {
    roleTitle: '편중·방금 완료 (~만 / 막 ~했다)',
    explanation: '명사·て형 뒤에서는 반복·편중을, た형 뒤에서는 방금 완료된 동작을 나타냅니다.',
  },
  ほど: {
    roleTitle: '정도·비교 조사 (~정도 / ~만큼)',
    explanation: '대략적 정도를 나타내거나 부정 비교에서 기준을 표시합니다 (昨日ほど寒くない).',
  },
};

export const PARTICLE_REFERENCE_DE: Record<string, { roleTitle: string; explanation: string }> = {
  は: {
    roleTitle: 'Themapartikel (Aussprache „wa“)',
    explanation: 'Markiert das Gesprächsthema („was X betrifft …“) oder einen Kontrast — im Unterschied zum reinen Subjekt.',
  },
  が: {
    roleTitle: 'Subjekt-, Existenz- & Vorliebenpartikel',
    explanation: 'Kennzeichnet das grammatische Subjekt, neue Informationen, Vorhandensein (あります/います) oder Vorlieben/Fähigkeiten (好き/上手).',
  },
  を: {
    roleTitle: 'Akkusativ- / Objektpartikel (Aussprache „o“)',
    explanation: 'Markiert das direkte Objekt einer Handlung (z. B. ご飯を食べます — „eine Mahlzeit essen“).',
  },
  に: {
    roleTitle: 'Zeit-, Ziel- & Dativ-/Ortspartikel',
    explanation: 'Bezeichnet genaue Zeitpunkte (七時に), Bewegungsziele (学校に行きます), Empfänger (Dativ) oder den Ort des Vorhandenseins.',
  },
  で: {
    roleTitle: 'Handlungsort- & Mittelpartikel',
    explanation: 'Markiert den Ort, an dem eine Handlung stattfindet (家で勉強します), oder das Mittel/Verkehrsmittel (電車で行きます).',
  },
  も: {
    roleTitle: 'Einschlusspartikel („auch / ebenfalls“)',
    explanation: 'Ersetzt は, が oder を und drückt „auch / ebenfalls“ aus (私も学生です — „Ich bin auch Student“).',
  },
  の: {
    roleTitle: 'Genitiv- & Attributpartikel („von / Zugehörigkeit“)',
    explanation: 'Verbindet zwei Nomen zur Angabe von Besitz, Zugehörigkeit oder näherer Bestimmung (私の本, 日本語の先生).',
  },
  と: {
    roleTitle: 'Begleitungs- („mit“) & Aufzählungspartikel („und“)',
    explanation: 'Verknüpft Nomen vollständig („A und B“) oder nennt die Person, mit der man etwas tut (友達と行きます).',
  },
  か: {
    roleTitle: 'Fragepartikel',
    explanation: 'Steht am Ende eines Aussagesatzes und verwandelt ihn ohne Umstellung der Wortfolge in eine Frage.',
  },
  から: {
    roleTitle: 'Ausgangspunkt („von / ab“) & Grund („weil / da“)',
    explanation: 'Nennt den Beginn in Zeit/Raum (九時から) oder folgt einem Nebensatz zur Begründung („weil / da“).',
  },
  へ: {
    roleTitle: 'Richtungspartikel (Aussprache „e“)',
    explanation: 'Betont die Richtung einer Bewegung hin zu einem Ziel („nach / in Richtung“).',
  },
  まで: {
    roleTitle: 'Endpunkt- & Grenzpartikel („bis / bis nach“)',
    explanation: 'Markiert die zeitliche oder räumliche Obergrenze einer Handlung (五時まで, 駅まで).',
  },
  より: {
    roleTitle: 'Vergleichspartikel („als“)',
    explanation: 'Markiert die Bezugsgröße in Vergleichen (電車より速い — „schneller als der Zug“).',
  },
  ので: {
    roleTitle: 'Sachliche Begründungspartikel („da / weil“)',
    explanation: 'Verknüpft einen objektiven, höflich-sachlichen Grund mit einer natürlichen Folge (雨なので中止します).',
  },
  のに: {
    roleTitle: 'Konzessive Kontrastpartikel („obwohl / trotzdem“)',
    explanation: 'Drückt Überraschung, Bedauern oder Unzufriedenheit aus, wenn das Ergebnis der Erwartung widerspricht.',
  },
  ながら: {
    roleTitle: 'Gleichzeitigkeitspartikel („während“)',
    explanation: 'Folgt dem ます-Stamm eines Verbs für zwei parallele Handlungen derselben Person (音楽を聴きながら).',
  },
  しか: {
    roleTitle: 'Ausschluss- & Begrenzungspartikel („nur“ + Verneinung)',
    explanation: 'Steht immer mit einem verneinten Prädikat und hebt Knappheit hervor (少ししかない — „es gibt nur wenig“).',
  },
  ばかり: {
    roleTitle: 'Übermaß / gerade erst („nur noch / gerade eben“)',
    explanation: 'Zeigt nach Nomen oder て-Form ständige Wiederholung an, nach der た-Form eine soeben abgeschlossene Handlung.',
  },
  ほど: {
    roleTitle: 'Grad- & Vergleichspartikel („so sehr wie / in dem Maße“)',
    explanation: 'Gibt einen ungefähren Grad an oder dient in verneinten Vergleichen als Maßstab (昨日ほど寒くない).',
  },
};

export function localizeParticleGuide(
  item: ParticleGuideItem,
  lang: 'en' | 'ko' | 'de' = 'en'
): ParticleGuideItem {
  if (lang === 'ko') {
    const ko = PARTICLE_REFERENCE_KO[item.particle];
    if (!ko) return item;
    return { particle: item.particle, roleTitle: ko.roleTitle, explanation: ko.explanation };
  }
  if (lang === 'de') {
    const de = PARTICLE_REFERENCE_DE[item.particle];
    if (!de) return item;
    return { particle: item.particle, roleTitle: de.roleTitle, explanation: de.explanation };
  }
  return item;
}

export interface KanjiCharacterMeta {
  kanji: string;
  strokes: number;
  onyomi: string;
  kunyomi: string;
  coreMeaning: string;
}

export const A1_KANJI_DICTIONARY: Record<string, KanjiCharacterMeta> = {
  私: { kanji: '私', strokes: 7, onyomi: 'シ', kunyomi: 'わたし', coreMeaning: 'I, private, self' },
  学: { kanji: '学', strokes: 8, onyomi: 'ガク', kunyomi: 'まな(ぶ)', coreMeaning: 'study, learning, school' },
  生: { kanji: '生', strokes: 5, onyomi: 'セイ・ショウ', kunyomi: 'い(きる)・う(まれる)', coreMeaning: 'life, birth, student' },
  先: { kanji: '先', strokes: 6, onyomi: 'セン', kunyomi: 'さき', coreMeaning: 'ahead, previous, teacher' },
  日: { kanji: '日', strokes: 4, onyomi: 'ニチ・ジツ', kunyomi: 'ひ・び・か', coreMeaning: 'day, sun, Japan' },
  本: { kanji: '本', strokes: 5, onyomi: 'ホン', kunyomi: 'もと', coreMeaning: 'book, origin, main' },
  人: { kanji: '人', strokes: 2, onyomi: 'ジン・ニン', kunyomi: 'ひと', coreMeaning: 'person, human' },
  語: { kanji: '語', strokes: 14, onyomi: 'ゴ', kunyomi: 'かた(る)', coreMeaning: 'language, word' },
  友: { kanji: '友', strokes: 4, onyomi: 'ユウ', kunyomi: 'とも', coreMeaning: 'friend, companion' },
  達: { kanji: '達', strokes: 12, onyomi: 'タツ', kunyomi: 'たち', coreMeaning: 'plural suffix, reach' },
  今: { kanji: '今', strokes: 4, onyomi: 'コン・キン', kunyomi: 'いま', coreMeaning: 'now, present' },
  朝: { kanji: '朝', strokes: 12, onyomi: 'チョウ', kunyomi: 'あさ', coreMeaning: 'morning' },
  昼: { kanji: '昼', strokes: 9, onyomi: 'チュウ', kunyomi: 'ひる', coreMeaning: 'daytime, noon' },
  夜: { kanji: '夜', strokes: 8, onyomi: 'ヤ', kunyomi: 'よる・よ', coreMeaning: 'night, evening' },
  毎: { kanji: '毎', strokes: 6, onyomi: 'マイ', kunyomi: 'ごと', coreMeaning: 'every, each' },
  時: { kanji: '時', strokes: 10, onyomi: 'ジ', kunyomi: 'とき', coreMeaning: 'time, hour, o\'clock' },
  分: { kanji: '分', strokes: 4, onyomi: 'ふん・ぷん・ブン', kunyomi: 'わ(かる)', coreMeaning: 'minute, part, understand' },
  行: { kanji: '行', strokes: 6, onyomi: 'コウ・ギョウ', kunyomi: 'い(く)・おこな(う)', coreMeaning: 'go, travel, line' },
  来: { kanji: '来', strokes: 7, onyomi: 'ライ', kunyomi: 'く(る)・き', coreMeaning: 'come, next' },
  帰: { kanji: '帰', strokes: 10, onyomi: 'キ', kunyomi: 'かえ(る)', coreMeaning: 'return home' },
  食: { kanji: '食', strokes: 9, onyomi: 'ショク', kunyomi: 'た(べる)', coreMeaning: 'eat, food, meal' },
  飲: { kanji: '飲', strokes: 12, onyomi: 'イン', kunyomi: 'の(む)', coreMeaning: 'drink' },
  見: { kanji: '見', strokes: 7, onyomi: 'ケン', kunyomi: 'み(る)', coreMeaning: 'see, look, watch' },
  聞: { kanji: '聞', strokes: 14, onyomi: 'ブン・モン', kunyomi: 'き(く)', coreMeaning: 'hear, listen, ask' },
  読: { kanji: '読', strokes: 14, onyomi: 'ドク', kunyomi: 'よ(む)', coreMeaning: 'read' },
  書: { kanji: '書', strokes: 10, onyomi: 'ショ', kunyomi: 'か(く)', coreMeaning: 'write' },
  話: { kanji: '話', strokes: 13, onyomi: 'ワ', kunyomi: 'はな(す)・はなし', coreMeaning: 'speak, talk, story' },
  買: { kanji: '買', strokes: 12, onyomi: 'バイ', kunyomi: 'か(う)', coreMeaning: 'buy, purchase' },
  起: { kanji: '起', strokes: 10, onyomi: 'キ', kunyomi: 'お(きる)', coreMeaning: 'wake up, get up' },
  寝: { kanji: '寝', strokes: 13, onyomi: 'シン', kunyomi: 'ね(る)', coreMeaning: 'sleep, lie down' },
  電: { kanji: '電', strokes: 13, onyomi: 'デン', kunyomi: 'いなずま', coreMeaning: 'electricity, train/phone' },
  車: { kanji: '車', strokes: 7, onyomi: 'シャ', kunyomi: 'くるま', coreMeaning: 'car, vehicle, wheel' },
  駅: { kanji: '駅', strokes: 14, onyomi: 'エキ', kunyomi: '—', coreMeaning: 'train station' },
  家: { kanji: '家', strokes: 10, onyomi: 'カ・ケ', kunyomi: 'いえ・うち', coreMeaning: 'house, home, family' },
  校: { kanji: '校', strokes: 10, onyomi: 'コウ', kunyomi: '—', coreMeaning: 'school' },
  店: { kanji: '店', strokes: 8, onyomi: 'テン', kunyomi: 'みせ', coreMeaning: 'shop, store, restaurant' },
  水: { kanji: '水', strokes: 4, onyomi: 'スイ', kunyomi: 'みず', coreMeaning: 'water' },
  茶: { kanji: '茶', strokes: 9, onyomi: 'チャ・サ', kunyomi: '—', coreMeaning: 'tea' },
  好: { kanji: '好', strokes: 6, onyomi: 'コウ', kunyomi: 'す(き)・この(む)', coreMeaning: 'like, fond of' },
  大: { kanji: '大', strokes: 3, onyomi: 'ダイ・タイ', kunyomi: 'おお(きい)', coreMeaning: 'big, large, university' },
  小: { kanji: '小', strokes: 3, onyomi: 'ショウ', kunyomi: 'ちい(さい)・こ', coreMeaning: 'small, little' },
  新: { kanji: '新', strokes: 13, onyomi: 'シン', kunyomi: 'あたら(しい)', coreMeaning: 'new, fresh' },
  古: { kanji: '古', strokes: 5, onyomi: 'コ', kunyomi: 'ふる(い)', coreMeaning: 'old (things)' },
  高: { kanji: '高', strokes: 10, onyomi: 'コウ', kunyomi: 'たか(い)', coreMeaning: 'high, tall, expensive' },
  安: { kanji: '安', strokes: 6, onyomi: 'アン', kunyomi: 'やす(い)', coreMeaning: 'cheap, peaceful, safe' },
  暑: { kanji: '暑', strokes: 12, onyomi: 'ショ', kunyomi: 'あつ(い)', coreMeaning: 'hot (weather)' },
  寒: { kanji: '寒', strokes: 12, onyomi: 'カン', kunyomi: 'さむ(い)', coreMeaning: 'cold (weather)' },
  父: { kanji: '父', strokes: 4, onyomi: 'フ', kunyomi: 'ちち・とう', coreMeaning: 'father' },
  母: { kanji: '母', strokes: 5, onyomi: 'ボ', kunyomi: 'はは・かあ', coreMeaning: 'mother' },
  兄: { kanji: '兄', strokes: 5, onyomi: 'ケイ・キョウ', kunyomi: 'あに・にい', coreMeaning: 'older brother' },
  姉: { kanji: '姉', strokes: 8, onyomi: 'シ', kunyomi: 'あね・ねえ', coreMeaning: 'older sister' },
  犬: { kanji: '犬', strokes: 4, onyomi: 'ケン', kunyomi: 'いぬ', coreMeaning: 'dog' },
  猫: { kanji: '猫', strokes: 11, onyomi: 'ビョウ', kunyomi: 'ねこ', coreMeaning: 'cat' },
  映: { kanji: '映', strokes: 9, onyomi: 'エイ', kunyomi: 'うつ(る)', coreMeaning: 'project, reflect, movie' },
  画: { kanji: '画', strokes: 8, onyomi: 'ガ・カク', kunyomi: '—', coreMeaning: 'picture, stroke' },
  勉: { kanji: '勉', strokes: 10, onyomi: 'ベン', kunyomi: 'つと(める)', coreMeaning: 'exertion, study' },
  強: { kanji: '強', strokes: 11, onyomi: 'キョウ・ゴウ', kunyomi: 'つよ(い)', coreMeaning: 'strong, study' },
  仕: { kanji: '仕', strokes: 5, onyomi: 'シ', kunyomi: 'つか(える)', coreMeaning: 'serve, work' },
  事: { kanji: '事', strokes: 8, onyomi: 'ジ', kunyomi: 'こと', coreMeaning: 'matter, thing, work' },
  休: { kanji: '休', strokes: 6, onyomi: 'キュウ', kunyomi: 'やす(む)', coreMeaning: 'rest, holiday' },
  待: { kanji: '待', strokes: 9, onyomi: 'タイ', kunyomi: 'ま(つ)', coreMeaning: 'wait' },
  立: { kanji: '立', strokes: 5, onyomi: 'リツ', kunyomi: 'た(つ)', coreMeaning: 'stand' },
  座: { kanji: '座', strokes: 10, onyomi: 'ザ', kunyomi: 'すわ(る)', coreMeaning: 'sit, seat' },
  使: { kanji: '使', strokes: 8, onyomi: 'シ', kunyomi: 'つか(う)', coreMeaning: 'use' },
  作: { kanji: '作', strokes: 7, onyomi: 'サク・サ', kunyomi: 'つく(る)', coreMeaning: 'make, prepare' },
  雨: { kanji: '雨', strokes: 8, onyomi: 'ウ', kunyomi: 'あめ', coreMeaning: 'rain' },
  天: { kanji: '天', strokes: 4, onyomi: 'テン', kunyomi: 'あめ・あま', coreMeaning: 'heaven, sky, weather' },
  気: { kanji: '気', strokes: 6, onyomi: 'キ・ケ', kunyomi: '—', coreMeaning: 'spirit, mood, weather' },
};

const KANA_STEM_PRONOUNS = [
  'これ',
  'それ',
  'あれ',
  'どれ',
  'ここ',
  'そこ',
  'あそこ',
  'どこ',
  'だれ',
  'なに',
  'いつ',
  'わたし',
  'あなた',
];

const FIXED_GREETING_PREFIXES = [
  'おはよう',
  'こんにちは',
  'こんばんは',
  'ありがとう',
  'すみません',
  'ごめんなさい',
  'はじめまして',
  'よろしく',
  'さようなら',
  'いただきます',
  'ごちそうさま',
];

export interface BreakdownToken {
  surface: string;
  reading?: string;
  kind: 'word' | 'particle' | 'grammar';
  note?: string;
}

export interface SentenceBreakdownAnalysis {
  tokens: BreakdownToken[];
  particlesFound: ParticleGuideItem[];
  unitGrammarSummary: string[];
  vocabHighlights: string[];
}

/**
 * Splits a SentenceItem into interactive tokens and extracts particle & grammar explanations.
 */
export function analyzeSentenceBreakdown(
  sentence: SentenceItem,
  lang: UiLanguage = 'en'
): SentenceBreakdownAnalysis {
  const unit = CURRICULUM_UNITS.find((u) => u.id === sentence.unitId);
  const tokens: BreakdownToken[] = [];
  const particleSet = new Set<string>();
  const getParticleRole = (p: string) => {
    if (lang === 'ko' && PARTICLE_REFERENCE_KO[p]) {
      return PARTICLE_REFERENCE_KO[p].roleTitle;
    }
    if (lang === 'de' && PARTICLE_REFERENCE_DE[p]) {
      return PARTICLE_REFERENCE_DE[p].roleTitle;
    }
    return PARTICLE_REFERENCE[p].roleTitle;
  };

  sentence.segments.forEach((seg, segIdx) => {
    const prevWasKanji = segIdx > 0 && Boolean(sentence.segments[segIdx - 1]?.reading);

    if (seg.reading) {
      const matchingVocab = sentence.vocabTags.find((v) => v.includes(seg.text));
      tokens.push({
        surface: seg.text,
        reading: seg.reading,
        kind: 'word',
        note: matchingVocab || `${seg.text} (${seg.reading})`,
      });
    } else {
      const cleaned = seg.text.replace(/[。、！？]/g, ' ').trim();
      if (!cleaned) return;

      // If this kana segment immediately follows a Kanji segment and starts with a grammatical particle
      if (prevWasKanji) {
        if (cleaned.startsWith('から') && PARTICLE_REFERENCE['から']) {
          particleSet.add('から');
          tokens.push({
            surface: 'から',
            kind: 'particle',
            note: getParticleRole('から'),
          });
          const rest = cleaned.slice(2).trim();
          if (rest) {
            tokens.push({ surface: rest, kind: 'grammar' });
          }
          return;
        }
        const firstCh = cleaned[0];
        if (['は', 'が', 'を', 'に', 'で', 'も', 'と', 'の', 'へ', 'か'].includes(firstCh)) {
          particleSet.add(firstCh);
          tokens.push({
            surface: firstCh,
            kind: 'particle',
            note: getParticleRole(firstCh),
          });
          const rest = cleaned.slice(1).trim();
          if (rest) {
            tokens.push({ surface: rest, kind: 'grammar' });
          }
          return;
        }
      }

      // Check if it starts with a pronoun/demonstrative followed by a particle (e.g., これは, ここが)
      const matchedPronoun = KANA_STEM_PRONOUNS.find((p) => cleaned.startsWith(p));
      if (matchedPronoun && cleaned.length > matchedPronoun.length) {
        const afterPronoun = cleaned.slice(matchedPronoun.length);
        const pChar = afterPronoun[0];
        tokens.push({
          surface: matchedPronoun,
          kind: 'word',
          note: sentence.vocabTags.find((v) => v.includes(matchedPronoun)),
        });
        if (['は', 'が', 'を', 'に', 'で', 'も', 'と', 'の'].includes(pChar)) {
          particleSet.add(pChar);
          tokens.push({
            surface: pChar,
            kind: 'particle',
            note: getParticleRole(pChar),
          });
          const remainder = afterPronoun.slice(1).trim();
          if (remainder) {
            tokens.push({ surface: remainder, kind: 'grammar' });
          }
          return;
        }
      }

      tokens.push({
        surface: cleaned,
        kind: 'grammar',
        note: sentence.vocabTags.find((v) => v.includes(cleaned)),
      });
    }
  });

  const particlesFound = Array.from(particleSet)
    .map((p) => {
      const base = PARTICLE_REFERENCE[p];
      if (!base) return undefined;
      return localizeParticleGuide(base, lang);
    })
    .filter((item): item is ParticleGuideItem => Boolean(item))
    .slice(0, 4);

  return {
    tokens,
    particlesFound,
    unitGrammarSummary: (unit ? unit.grammarFocus : sentence.grammarTags).map((g) =>
      localizeGrammarTag(g, lang)
    ),
    vocabHighlights: sentence.vocabTags,
  };
}

export interface ParticleClozeChallenge {
  beforeSegments: RubySegment[];
  targetParticle: string;
  afterSegments: RubySegment[];
  options: string[];
  explanation: string;
}

const CLOZE_PARTICLE_POOL = ['は', 'が', 'を', 'に', 'で', 'も', 'と', 'の', 'か', 'から'];

/**
 * Generates a deterministic 4-choice particle fill-in-the-blank challenge for any sentence.
 * Only targets genuine grammatical particles (after kanji nouns, pronouns, or sentence-final か),
 * never splitting inside fixed greeting roots like おはよう.
 */
export function generateParticleCloze(sentence: SentenceItem): ParticleClozeChallenge {
  const candidates: Array<{
    segIndex: number;
    charIndex: number;
    particle: string;
    priority: number;
  }> = [];

  sentence.segments.forEach((seg, segIdx) => {
    if (seg.reading) return; // Only look inside kana segments for particles
    const text = seg.text;
    const prevWasKanji = segIdx > 0 && Boolean(sentence.segments[segIdx - 1]?.reading);

    // Case 1: Immediately follows a kanji segment (e.g., {私|わたし}は, {水|みず}を, {学校|がっこう}に)
    if (prevWasKanji) {
      if (text.startsWith('から')) {
        candidates.push({ segIndex: segIdx, charIndex: 0, particle: 'から', priority: 1 });
      } else if (
        text.length > 0 &&
        ['を', 'に', 'で', 'が', 'は', 'も', 'と', 'の', 'へ'].includes(text[0]) &&
        !text.startsWith('では') // keep では together as copula negative
      ) {
        const p = text[0];
        const priority = ['を', 'に', 'で', 'が', 'と', 'の', 'も'].includes(p) ? 1 : 2;
        candidates.push({ segIndex: segIdx, charIndex: 0, particle: p, priority });
      }
    }

    // Case 2: Follows a kana demonstrative/pronoun (e.g., これは, ここには, どこに, だれの)
    for (const pron of KANA_STEM_PRONOUNS) {
      const idx = text.indexOf(pron);
      if (idx !== -1 && text.length > idx + pron.length) {
        const nextChar = text[idx + pron.length];
        if (['は', 'が', 'を', 'に', 'で', 'も', 'と', 'の'].includes(nextChar)) {
          candidates.push({
            segIndex: segIdx,
            charIndex: idx + pron.length,
            particle: nextChar,
            priority: 1,
          });
        }
      }
    }

    // Case 2b: Follows a katakana word or common kana noun/suffix (e.g., パンを, ドアを, エレベーターは, かばんを, さんは)
    const kanaNounParticleRegex =
      /([ァ-ヴー]{2,}|かばん|ことば|ほん|みず|おちゃ|ひらがな|カタカナ|さん|くん|ちゃん|こちら|そちら|あちら|どちら)([はがをにでもとのへ])/g;
    let knMatch: RegExpExecArray | null;
    while ((knMatch = kanaNounParticleRegex.exec(text)) !== null) {
      const pIdx = knMatch.index + knMatch[1].length;
      const p = knMatch[2];
      // Avoid splitting では inside ではありません
      if (p === 'で' && text.slice(pIdx, pIdx + 2) === 'では') continue;
      candidates.push({
        segIndex: segIdx,
        charIndex: pIdx,
        particle: p,
        priority: 1,
      });
    }

    // Case 3: Reason particle から after polite verb/adjective (e.g. ますから、ですから、ありませんから)
    const karaMatch = text.match(/(ます|です|せん|した|かった)から/);
    if (karaMatch && typeof karaMatch.index === 'number') {
      candidates.push({
        segIndex: segIdx,
        charIndex: karaMatch.index + karaMatch[1].length,
        particle: 'から',
        priority: 1,
      });
    }

    // Case 4: Sentence-ending question particle か (e.g., ですから / ですか。 / ますか。)
    if (text.endsWith('か。') || text.endsWith('か')) {
      const kaIdx = text.lastIndexOf('か');
      if (kaIdx > 0) {
        candidates.push({
          segIndex: segIdx,
          charIndex: kaIdx,
          particle: 'か',
          priority: 3,
        });
      }
    }
  });

  candidates.sort((a, b) => a.priority - b.priority);
  const chosen = candidates[0];

  if (!chosen) {
    // Fallback for fixed single-phrase greetings or particle-less short expressions:
    // Always extract a clean target ending/phrase AND guarantee options includes targetParticle with 4 unique choices.
    const buildShuffledFallbackOptions = (target: string, pool: string[]) => {
      const seed = sentence.order + target.length;
      const distractors: string[] = [];
      for (const candidate of pool) {
        if (candidate !== target && !distractors.includes(candidate)) {
          distractors.push(candidate);
          if (distractors.length === 3) break;
        }
      }
      const all = [target, ...distractors];
      return all
        .map((opt, idx) => ({ opt, sortKey: (seed * 7 + idx * 13) % 19 }))
        .sort((a, b) => a.sortKey - b.sortKey)
        .map((x) => x.opt);
    };

    const POLITE_ENDINGS = [
      'ではありません',
      'じゃありません',
      'ございます',
      'お願いします',
      'ください',
      'ました',
      'ません',
      'でした',
      'ます',
      'です',
    ];
    const GREETING_POOL = [
      'おはようございます',
      'こんにちは',
      'こんばんは',
      'おやすみなさい',
      'すみません',
      'はじめまして',
      'ありがとう',
      'さようなら',
    ];

    const lastIdx = sentence.segments.length - 1;
    const lastSeg = sentence.segments[lastIdx];
    const lastTextNoPeriod = (lastSeg?.text || '').replace(/[。！？]$/, '');
    const trailingPunct = (lastSeg?.text || '').match(/[。！？]$/)?.[0] || '。';

    const matchedEnding = !lastSeg?.reading
      ? POLITE_ENDINGS.find((end) => lastTextNoPeriod.endsWith(end))
      : undefined;

    if (matchedEnding && lastSeg) {
      const endPos = lastTextNoPeriod.lastIndexOf(matchedEnding);
      const beforeSegments: RubySegment[] = [
        ...sentence.segments.slice(0, lastIdx),
        ...(endPos > 0 ? [{ text: lastTextNoPeriod.slice(0, endPos) }] : []),
      ];
      return {
        beforeSegments,
        targetParticle: matchedEnding,
        afterSegments: [{ text: trailingPunct }],
        options: buildShuffledFallbackOptions(matchedEnding, [
          'です',
          'ます',
          'ません',
          'ました',
          'でした',
          'ではありません',
          'ございます',
          'ください',
        ]),
        explanation:
          matchedEnding === 'ございます'
            ? 'ございます is the polite expression used in formal greetings like おはようございます and ありがとうございます.'
            : `「${matchedEnding}」 completes this polite Japanese predicate.`,
      };
    }

    const fallbackTarget = lastTextNoPeriod || sentence.japanese.replace(/[。！？]$/, '') || 'です';
    const isGreeting = GREETING_POOL.includes(fallbackTarget);
    return {
      beforeSegments: sentence.segments.slice(0, -1),
      targetParticle: fallbackTarget,
      afterSegments: [{ text: trailingPunct }],
      options: buildShuffledFallbackOptions(
        fallbackTarget,
        isGreeting ? GREETING_POOL : ['です', 'ます', 'ません', 'ました', 'ください', 'ね', 'か']
      ),
      explanation: isGreeting
        ? `「${fallbackTarget}」 is the standard Japanese greeting expression for this situation.`
        : `「${fallbackTarget}」 completes this Japanese expression.`,
    };
  }

  const beforeSegments: RubySegment[] = [];
  const afterSegments: RubySegment[] = [];

  sentence.segments.forEach((seg, idx) => {
    if (idx < chosen.segIndex) {
      beforeSegments.push(seg);
    } else if (idx > chosen.segIndex) {
      afterSegments.push(seg);
    } else {
      const beforeText = seg.text.slice(0, chosen.charIndex);
      const afterText = seg.text.slice(chosen.charIndex + chosen.particle.length);
      if (beforeText) {
        beforeSegments.push({ text: beforeText });
      }
      if (afterText) {
        afterSegments.push({ text: afterText });
      }
    }
  });

  const distractors = CLOZE_PARTICLE_POOL.filter((p) => p !== chosen.particle);
  const seed = sentence.order;
  const pickedDistractors: string[] = [];
  for (let i = 0; i < distractors.length && pickedDistractors.length < 3; i++) {
    const d = distractors[(seed + i * 3) % distractors.length];
    if (!pickedDistractors.includes(d)) {
      pickedDistractors.push(d);
    }
  }

  const allOptions = [chosen.particle, ...pickedDistractors];
  const shuffledOptions = allOptions
    .map((opt, idx) => ({ opt, sortKey: (seed * 7 + idx * 13) % 19 }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((x) => x.opt);

  const guide = PARTICLE_REFERENCE[chosen.particle];
  const explanation = guide
    ? `${chosen.particle} — ${guide.roleTitle}: ${guide.explanation}`
    : `The particle "${chosen.particle}" completes this grammatical structure.`;

  return {
    beforeSegments,
    targetParticle: chosen.particle,
    afterSegments,
    options: shuffledOptions,
    explanation,
  };
}

export interface ScrambleTile {
  id: string;
  text: string;
}

/**
 * Generates natural bunsetsu/phrase scramble tiles for active sentence construction practice.
 */
export function generateScrambleTiles(sentence: SentenceItem): {
  correctTiles: ScrambleTile[];
  shuffledTiles: ScrambleTile[];
} {
  const rawChunks: string[] = [];
  let currentChunk = '';

  const isGreetingSentence = FIXED_GREETING_PREFIXES.some((g) => sentence.japanese.startsWith(g));

  if (isGreetingSentence) {
    const clean = sentence.japanese.replace(/[。]/g, '');
    if (clean.includes('、')) {
      const parts = clean.split('、').map((p, idx, arr) => (idx < arr.length - 1 ? `${p}、` : p));
      rawChunks.push(...parts);
    } else if (clean.endsWith('ございます')) {
      rawChunks.push(clean.slice(0, clean.indexOf('ございます')), 'ございます');
    } else {
      const mid = Math.ceil(clean.length / 2);
      rawChunks.push(clean.slice(0, mid), clean.slice(mid));
    }
  } else {
    sentence.segments.forEach((seg, segIdx) => {
      const cleanText = seg.text.replace(/[。]/g, '');
      if (!cleanText) return;
      const prevWasKanji = segIdx > 0 && Boolean(sentence.segments[segIdx - 1]?.reading);

      if (seg.reading) {
        if (currentChunk.length >= 3) {
          rawChunks.push(currentChunk);
          currentChunk = cleanText;
        } else {
          currentChunk += cleanText;
        }
      } else if (prevWasKanji && ['は', 'が', 'を', 'に', 'で', 'も', 'と', 'の', 'へ'].includes(cleanText[0])) {
        // Attach the particle to the preceding kanji noun to form a natural bunsetsu tile (e.g., 私は, 学校に, 水を)
        currentChunk += cleanText[0];
        rawChunks.push(currentChunk);
        currentChunk = '';
        const remainder = cleanText.slice(1);
        if (remainder) {
          if (remainder.includes('、')) {
            const sub = remainder.split('、');
            sub.forEach((part, idx) => {
              const hasTrailingComma = idx < sub.length - 1;
              if (!part && !hasTrailingComma) return;
              if (!part && hasTrailingComma) {
                if (rawChunks.length > 0) {
                  rawChunks[rawChunks.length - 1] += '、';
                } else {
                  currentChunk += '、';
                }
                return;
              }
              rawChunks.push(hasTrailingComma ? `${part}、` : part);
            });
          } else {
            currentChunk = remainder;
          }
        }
      } else {
        if (cleanText.includes('、')) {
          const parts = cleanText.split('、');
          parts.forEach((p, idx) => {
            const hasTrailingComma = idx < parts.length - 1;
            if (!p && !hasTrailingComma) return;
            if (!p && hasTrailingComma) {
              if (currentChunk) {
                rawChunks.push(`${currentChunk}、`);
                currentChunk = '';
              } else if (rawChunks.length > 0) {
                rawChunks[rawChunks.length - 1] += '、';
              } else {
                currentChunk = '、';
              }
              return;
            }
            const piece = hasTrailingComma ? `${p}、` : p;
            rawChunks.push(currentChunk + piece);
            currentChunk = '';
          });
        } else {
          currentChunk += cleanText;
          if (currentChunk.length >= 4) {
            rawChunks.push(currentChunk);
            currentChunk = '';
          }
        }
      }
    });

    if (currentChunk) {
      rawChunks.push(currentChunk);
    }
  }

  const finalStrings =
    rawChunks.filter(Boolean).length >= 2
      ? rawChunks.filter(Boolean)
      : [
          sentence.japanese.replace(/[。]/g, '').slice(0, Math.ceil(sentence.japanese.length / 2)),
          sentence.japanese
            .replace(/[。]/g, '')
            .slice(Math.ceil(sentence.japanese.length / 2)),
        ].filter(Boolean);

  const correctTiles: ScrambleTile[] = finalStrings.map((text, idx) => ({
    id: `${sentence.id}-tile-${idx}`,
    text,
  }));

  const seed = sentence.order + 11;
  const shuffledTiles = [...correctTiles]
    .map((tile, idx) => ({
      tile,
      weight: ((seed * 17 + idx * 23) % 31) + (idx === 0 ? 19 : 0),
    }))
    .sort((a, b) => a.weight - b.weight)
    .map((x) => x.tile);

  return {
    correctTiles,
    shuffledTiles,
  };
}

export interface CharacterInspectorResult {
  query: string;
  reading?: string;
  particleInfo?: ParticleGuideItem;
  kanjiDetails: KanjiCharacterMeta[];
  matchingSentences: SentenceItem[];
}

/**
 * Looks up kanji metadata, particle notes, and corpus concordance sentences for a clicked token.
 */
export function inspectTokenOrCharacter(
  surface: string,
  reading?: string,
  currentSentenceId?: string
): CharacterInspectorResult {
  const cleanSurface = surface.replace(/[。、！？\s]/g, '');
  const particleInfo = PARTICLE_REFERENCE[cleanSurface];

  const kanjiChars = Array.from(cleanSurface).filter((ch) => /[\u4E00-\u9FAF\u3400-\u4DBF]/.test(ch));
  const kanjiDetails: KanjiCharacterMeta[] = kanjiChars.map(
    (k) =>
      A1_KANJI_DICTIONARY[k] || {
        kanji: k,
        strokes: 0,
        onyomi: '—',
        kunyomi: reading || '—',
        coreMeaning: 'Kanji in context',
      }
  );

  const matchingSentences = ALL_SENTENCES.filter(
    (s) => s.id !== currentSentenceId && s.japanese.includes(cleanSurface)
  ).slice(0, 4);

  return {
    query: cleanSurface,
    reading,
    particleInfo,
    kanjiDetails,
    matchingSentences,
  };
}

const A1_KANJI_MEANING_KO: Record<string, string> = {
  私: '나, 사사롭다',
  学: '배우다, 학문, 학교',
  生: '살다, 태어나다, 학생',
  先: '먼저, 앞, 선생님',
  日: '날, 해, 일본',
  本: '책, 근본, 중심',
  人: '사람, 인간',
  語: '언어, 말',
  友: '친구, 벗',
  達: '복수 접미사, 이르다',
  今: '지금, 현재',
  朝: '아침',
  昼: '낮, 정오',
  夜: '밤, 저녁',
  毎: '매~, 각',
  時: '시간, 시(시각)',
  分: '분, 나누다, 알다',
  行: '가다, 행하다',
  来: '오다, 다음',
  帰: '돌아가다, 귀가하다',
  食: '먹다, 음식, 식사',
  飲: '마시다',
  見: '보다, 바라보다',
  聞: '듣다, 묻다',
  読: '읽다',
  書: '쓰다, 글',
  話: '말하다, 이야기',
  買: '사다, 구매하다',
  起: '일어나다',
  寝: '자다, 눕다',
  電: '전기, 전철/전화',
  車: '차, 차량, 바퀴',
  駅: '기차역, 전철역',
  家: '집, 가정',
  校: '학교',
  店: '가게, 상점',
  水: '물',
  茶: '차(음료)',
  好: '좋아하다, 좋다',
  大: '크다, 대학',
  小: '작다, 소규모',
  新: '새롭다',
  古: '오래되다, 낡다',
  高: '높다, 비싸다',
  安: '싸다, 편안하다, 안전',
  暑: '덥다(날씨)',
  寒: '춥다(날씨)',
  父: '아버지',
  母: '어머니',
  兄: '형, 오빠',
  姉: '누나, 언니',
  犬: '개',
  猫: '고양이',
  映: '비추다, 영화',
  画: '그림, 획',
  勉: '힘쓰다, 공부',
  強: '강하다, 공부',
  仕: '섬기다, 일하다',
  事: '일, 사항',
  休: '쉬다, 휴일',
  待: '기다리다',
  立: '서다',
  座: '앉다, 자리',
  使: '사용하다',
  作: '만들다, 짓다',
  雨: '비',
  天: '하늘, 날씨',
  気: '기운, 마음, 날씨',
};

const A1_KANJI_MEANING_DE: Record<string, string> = {
  私: 'ich, privat, selbst',
  学: 'lernen, Wissenschaft, Schule',
  生: 'Leben, Geburt, Schüler/Student',
  先: 'voraus, vorherig, Lehrer',
  日: 'Tag, Sonne, Japan',
  本: 'Buch, Ursprung, Haupt-',
  人: 'Mensch, Person',
  語: 'Sprache, Wort',
  友: 'Freund, Gefährte',
  達: 'Pluralsuffix, erreichen',
  今: 'jetzt, Gegenwart',
  朝: 'Morgen',
  昼: 'Mittag, tagsüber',
  夜: 'Nacht, Abend',
  毎: 'jede(r/s)',
  時: 'Zeit, Stunde, Uhr',
  分: 'Minute, Teil, verstehen',
  行: 'gehen, fahren, ausführen',
  来: 'kommen, nächste(r/s)',
  帰: 'heimkehren, zurückkehren',
  食: 'essen, Speise, Mahlzeit',
  飲: 'trinken',
  見: 'sehen, schauen, betrachten',
  聞: 'hören, zuhören, fragen',
  読: 'lesen',
  書: 'schreiben, Schrift',
  話: 'sprechen, Gespräch, Geschichte',
  買: 'kaufen, einkaufen',
  起: 'aufstehen, erwachen',
  寝: 'schlafen, sich hinlegen',
  電: 'Elektrizität, Zug/Telefon',
  車: 'Auto, Fahrzeug, Rad',
  駅: 'Bahnhof, Station',
  家: 'Haus, Zuhause, Familie',
  校: 'Schule',
  店: 'Geschäft, Laden, Lokal',
  水: 'Wasser',
  茶: 'Tee',
  好: 'mögen, gern haben',
  大: 'groß, Universität',
  小: 'klein',
  新: 'neu, frisch',
  古: 'alt (Dinge)',
  高: 'hoch, teuer',
  安: 'günstig, ruhig, sicher',
  暑: 'heiß (Wetter)',
  寒: 'kalt (Wetter)',
  父: 'Vater',
  母: 'Mutter',
  兄: 'älterer Bruder',
  姉: 'ältere Schwester',
  犬: 'Hund',
  猫: 'Katze',
  映: 'projizieren, Film',
  画: 'Bild, Strich',
  勉: 'sich bemühen, lernen',
  強: 'stark, lernen',
  仕: 'dienen, arbeiten',
  事: 'Sache, Angelegenheit',
  休: 'ruhen, Pause, Feiertag',
  待: 'warten',
  立: 'stehen, aufstehen',
  座: 'sitzen, Platz',
  使: 'benutzen, verwenden',
  作: 'machen, herstellen',
  雨: 'Regen',
  天: 'Himmel, Wetter',
  気: 'Geist, Stimmung, Wetter',
};

export function localizeKanjiMeta(
  meta: KanjiCharacterMeta,
  lang: 'en' | 'ko' | 'de' = 'en'
): KanjiCharacterMeta {
  if (lang === 'ko') {
    return {
      ...meta,
      coreMeaning: A1_KANJI_MEANING_KO[meta.kanji] || '문맥 속 한자',
    };
  }
  if (lang === 'de') {
    return {
      ...meta,
      coreMeaning: A1_KANJI_MEANING_DE[meta.kanji] || 'Kanji im Kontext',
    };
  }
  return meta;
}

export function localizeClozeExplanation(
  cloze: ParticleClozeChallenge,
  lang: 'en' | 'ko' | 'de' = 'en'
): string {
  if (lang === 'ko') {
    if (cloze.targetParticle === 'ございます') {
      return 'ございます는 おはようございます, ありがとうございます 같은 정중한 인사 표현에 쓰이는 어미입니다.';
    }
    const koGuide = PARTICLE_REFERENCE_KO[cloze.targetParticle];
    if (koGuide) {
      return `${cloze.targetParticle} — ${koGuide.roleTitle}: ${koGuide.explanation}`;
    }
    return `이 문장의 문법 구조를 완성하는 알맞은 표현은 「${cloze.targetParticle}」입니다.`;
  }
  if (lang === 'de') {
    if (cloze.targetParticle === 'ございます') {
      return 'ございます ist die besonders höfliche Endung in festen Grußformeln wie おはようございます oder ありがとうございます.';
    }
    const deGuide = PARTICLE_REFERENCE_DE[cloze.targetParticle];
    if (deGuide) {
      return `${cloze.targetParticle} — ${deGuide.roleTitle}: ${deGuide.explanation}`;
    }
    return `Für die grammatikalische Struktur dieses Satzes ist „${cloze.targetParticle}“ die passende Form.`;
  }
  return cloze.explanation;
}

/**
 * Provides a language-specific comparative bridge note for any sentence (A1–C1):
 * - EN mode: English–Japanese structural bridge (zero Korean/German text)
 * - KO mode: Korean–Japanese structural bridge (curated sentence.koreanNote + particle parallels)
 * - DE mode: German–Japanese structural bridge (curated sentence.germanNote + Kasus/Verbletztstellung parallels)
 */
export function getSentenceLanguageBridge(
  sentence: SentenceItem,
  lang: 'en' | 'ko' | 'de' = 'en'
): string {
  const jp = sentence.japanese;
  const isPoliteEnding =
    jp.endsWith('ます。') || jp.endsWith('です。') || jp.endsWith('ますか。') || jp.endsWith('ですか。');

  if (lang === 'ko') {
    if (sentence.koreanNote && sentence.koreanNote.trim().length > 0) {
      return sentence.koreanNote;
    }
    const mappings: string[] = [];
    if (jp.includes('は')) mappings.push('は ≈ 은/는 (주제)');
    if (jp.includes('が')) mappings.push('が ≈ 이/가 (주어)');
    if (jp.includes('を')) mappings.push('を ≈ 을/를 (목적어)');
    if (jp.includes('に')) mappings.push('に ≈ 에/에게 (시각·대상)');
    if (jp.includes('で')) mappings.push('で ≈ 에서/(으)로 (장소·수단)');
    if (jp.includes('の')) mappings.push('の ≈ 의 (수식)');
    if (jp.includes('から')) mappings.push('から ≈ 부터/(으)니까');
    if (jp.includes('ので')) mappings.push('ので ≈ -아서/-어서 (객관적 이유)');
    if (jp.includes('のに')) mappings.push('のに ≈ -는데도 (역접)');

    const head =
      mappings.length > 0
        ? mappings.slice(0, 3).join(' · ')
        : '주어-목적어-서술어(SOV) 어순이 한국어와 직접 대응합니다.';
    const endingNote = isPoliteEnding
      ? '정중체 어미(です/ます)는 한국어 합쇼체·해요체(-ㅂ니다 / -아요·어요)와 대응합니다.'
      : '보통체·문어 서술어는 한국어 해라체·한다체(-다 / -ㄴ다)와 대응합니다.';
    return `${head} — ${endingNote}`;
  }

  if (lang === 'de') {
    if (sentence.germanNote && sentence.germanNote.trim().length > 0) {
      return sentence.germanNote;
    }
    const mappings: string[] = [];
    if (jp.includes('は')) mappings.push('は = Thema („was … betrifft“)');
    if (jp.includes('が')) mappings.push('が = Subjekt / Nominativ');
    if (jp.includes('を')) mappings.push('を = direktes Objekt (Akkusativ)');
    if (jp.includes('に')) mappings.push('に = Zeitpunkt / Ziel / Dativ');
    if (jp.includes('で')) mappings.push('で = Handlungsort / Mittel');
    if (jp.includes('の')) mappings.push('の = Zugehörigkeit (Genitiv/Attribut)');
    if (jp.includes('から')) mappings.push('から = Ausgangspunkt („ab/von“) oder Grund („weil“)');
    if (jp.includes('ので')) mappings.push('ので = sachlicher Grund („da/weil“)');
    if (jp.includes('のに')) mappings.push('のに = Gegensatz („obwohl/trotzdem“)');

    const head =
      mappings.length > 0
        ? mappings.slice(0, 3).join(' · ')
        : 'Japanische Verbletztstellung (SOV) ähnelt dem deutschen Nebensatzbau, jedoch ohne Artikel oder Kasusflexion.';
    const endingNote = isPoliteEnding
      ? 'Die höfliche Endung (です/ます) entspricht einer gepflegten, distanzwahrenden Anrede (ähnlich dem deutschen „Sie“).'
      : 'Die einfache bzw. schriftsprachliche Prädikatsform steht am Satzende und variiert nach Stilebene statt Person.';
    return `${head} — ${endingNote}`;
  }

  // English mode: pure English–Japanese structural bridge (zero Korean/German text)
  const mappings: string[] = [];
  if (jp.includes('は')) mappings.push('は = topic ("as for …")');
  if (jp.includes('が')) mappings.push('が = grammatical subject');
  if (jp.includes('を')) mappings.push('を = direct object');
  if (jp.includes('に')) mappings.push('に = time / destination / recipient');
  if (jp.includes('で')) mappings.push('で = action location / means');
  if (jp.includes('の')) mappings.push('の = possession / noun modifier ("of / \'s")');
  if (jp.includes('から')) mappings.push('から = starting point ("from") or reason ("because")');
  if (jp.includes('ので')) mappings.push('ので = objective reason ("since / because")');
  if (jp.includes('のに')) mappings.push('のに = unexpected contrast ("even though")');

  const head =
    mappings.length > 0
      ? mappings.slice(0, 3).join(' · ')
      : 'Japanese uses Subject–Object–Verb (SOV) word order, placing the main predicate at the end of the clause.';
  const endingNote = isPoliteEnding
    ? 'The polite ending (です/ます) marks courteous register directly on the final predicate rather than through helper words.'
    : 'The plain or written predicate anchors the end of the sentence, with modifiers always preceding what they describe.';
  return `${head} — ${endingNote}`;
}

/** Backward-compatible alias that delegates to the language-specific bridge. */
export function getSentenceKoreanBridge(
  sentence: SentenceItem,
  lang: 'en' | 'ko' | 'de' = 'en'
): string {
  return getSentenceLanguageBridge(sentence, lang);
}

