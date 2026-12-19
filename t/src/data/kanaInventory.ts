import type { KanaIdentity, KanaRow } from '../domain/types';
import {
  BASIC_KANA_DE,
  EXTENDED_KATAKANA_DE,
  MODIFIED_KANA_DE,
  SMALL_AND_SUPP_DE,
  YOON_SAMPLES_DE,
} from './kanaInventoryDe';

export const CURRICULUM_VERSION = '2026.1.0';

/**
 * Exact canonical modern kana expected strings for automated completeness verification.
 * 46 basic hiragana + 46 basic katakana = 92 basic written forms
 * 25 modified hiragana + 25 modified katakana = 50 modified written forms
 * 33 hiragana yoon + 33 katakana yoon = 66 conventional contracted combinations
 * Total core modern learning units = 208
 */
export const EXPECTED_CANONICAL_SETS = {
  basic_hiragana: [
    'あ','い','う','え','お',
    'か','き','く','け','こ',
    'さ','し','す','せ','そ',
    'た','ち','つ','て','と',
    'な','に','ぬ','ね','の',
    'は','ひ','ふ','へ','ほ',
    'ま','み','む','め','も',
    'や','ゆ','よ',
    'ら','り','る','れ','ろ',
    'わ','を','ん',
  ],
  basic_katakana: [
    'ア','イ','ウ','エ','オ',
    'カ','キ','ク','ケ','コ',
    'サ','シ','ス','セ','ソ',
    'タ','チ','ツ','テ','ト',
    'ナ','ニ','ヌ','ネ','ノ',
    'ハ','ヒ','フ','ヘ','ホ',
    'マ','ミ','ム','メ','モ',
    'ヤ','ユ','ヨ',
    'ラ','リ','ル','レ','ロ',
    'ワ','ヲ','ン',
  ],
  modified_hiragana: [
    'が','ぎ','ぐ','げ','ご',
    'ざ','じ','ず','ぜ','ぞ',
    'だ','ぢ','づ','で','ど',
    'ば','び','ぶ','べ','ぼ',
    'ぱ','ぴ','ぷ','ぺ','ぽ',
  ],
  modified_katakana: [
    'ガ','ギ','グ','ゲ','ゴ',
    'ザ','ジ','ズ','ゼ','ゾ',
    'ダ','ヂ','ヅ','デ','ド',
    'バ','ビ','ブ','ベ','ボ',
    'パ','ピ','プ','ペ','ポ',
  ],
  yoon_hiragana: [
    'きゃ','きゅ','きょ',
    'ぎゃ','ぎゅ','ぎょ',
    'しゃ','しゅ','しょ',
    'じゃ','じゅ','じょ',
    'ちゃ','ちゅ','ちょ',
    'にゃ','にゅ','にょ',
    'ひゃ','ひゅ','ひょ',
    'びゃ','びゅ','びょ',
    'ぴゃ','ぴゅ','ぴょ',
    'みゃ','みゅ','みょ',
    'りゃ','りゅ','りょ',
  ],
  yoon_katakana: [
    'キャ','キュ','キョ',
    'ギャ','ギュ','ギョ',
    'シャ','シュ','ショ',
    'ジャ','ジュ','ジョ',
    'チャ','チュ','チョ',
    'ニャ','ニュ','ニョ',
    'ヒャ','ヒュ','ヒョ',
    'ビャ','ビュ','ビョ',
    'ピャ','ピュ','ピョ',
    'ミャ','ミュ','ミョ',
    'リャ','リュ','リョ',
  ],
  extended_katakana_essential: [
    'ファ','フィ','フェ','フォ',
    'ティ','ディ',
    'ウィ','ウェ','ウォ',
    'シェ','ジェ','チェ',
    'ヴァ','ヴィ',
  ],
} as const;

interface BasicSpec {
  key: string;
  hira: string;
  kata: string;
  row: KanaRow;
  romaji: string;
  aliases: string[];
  soundId: string;
  hangul: string;
  hiraConf: string[];
  kataConf: string[];
  pronEn: string;
  pronKo: string;
  hiraMnemEn: string;
  hiraMnemKo: string;
  kataMnemEn: string;
  kataMnemKo: string;
  variantEn?: string;
  variantKo?: string;
  hiraSample: { kana: string; conventional?: string; romaji: string; en: string; ko: string };
  kataSample: { kana: string; romaji: string; en: string; ko: string };
}

const BASIC_SPECS: BasicSpec[] = [
  // A-row (Vowels)
  {
    key: 'a', hira: 'あ', kata: 'ア', row: 'a', romaji: 'a', aliases: ['a'], soundId: 'snd:a', hangul: '아',
    hiraConf: ['hira:o', 'hira:nu', 'hira:me'], kataConf: ['kata:ma', 'kata:fu'],
    pronEn: 'Open central vowel, similar to "a" in "father" but shorter and crisper.',
    pronKo: '입을 자연스럽게 열고 짧고 또렷하게 내는 "아" 모음입니다.',
    hiraMnemEn: 'Looks like a curved apple with a cross stem on top.',
    hiraMnemKo: '십자 꼭지가 달린 동그란 사과 모양을 떠올려 보세요.',
    kataMnemEn: 'An angled axe head or an uppercase "A" leaning over.',
    kataMnemKo: '도끼 머리처럼 각진 모양으로 "아" 소리를 기억하세요.',
    hiraSample: { kana: 'あめ', conventional: '雨', romaji: 'ame', en: 'rain', ko: '비' },
    kataSample: { kana: 'アイス', romaji: 'aisu', en: 'ice cream', ko: '아이스크림' },
  },
  {
    key: 'i', hira: 'い', kata: 'イ', row: 'a', romaji: 'i', aliases: ['i'], soundId: 'snd:i', hangul: '이',
    hiraConf: ['hira:ko', 'hira:ri'], kataConf: ['kata:to', 'kata:no'],
    pronEn: 'High front vowel, like "ee" in "meet" but crisp and short.',
    pronKo: '입꼬리를 살짝 당겨 짧고 선명하게 내는 "이" 소리입니다.',
    hiraMnemEn: 'Two curved eels swimming side by side.',
    hiraMnemKo: '나란히 헤엄치는 두 마리의 장어(이)를 떠올려 보세요.',
    kataMnemEn: 'An easel standing upright with a single diagonal leg.',
    kataMnemKo: '화판 이젤(이)이 비스듬히 서 있는 모습입니다.',
    hiraSample: { kana: 'いぬ', conventional: '犬', romaji: 'inu', en: 'dog', ko: '개' },
    kataSample: { kana: 'インク', romaji: 'inku', en: 'ink', ko: '잉크' },
  },
  {
    key: 'u', hira: 'う', kata: 'ウ', row: 'a', romaji: 'u', aliases: ['u'], soundId: 'snd:u', hangul: '우/으 사이',
    hiraConf: ['hira:ra', 'hira:tsu'], kataConf: ['kata:wa', 'kata:fu', 'kata:ra'],
    pronEn: 'Unrounded high back vowel—keep lips relaxed rather than strongly rounded like English "oo".',
    pronKo: '한국어 "우"보다 입술을 덜 둥글게 내밀고, "으"와 "우" 사이의 편안한 입모양으로 발음합니다.',
    hiraMnemEn: 'A curving ear or crescent under a tiny roof stroke.',
    hiraMnemKo: '작은 지붕 아래 둥글게 굽은 모양입니다.',
    kataMnemEn: 'Like ワ (wa) with a short top chimney stroke added.',
    kataMnemKo: 'ワ(와) 위에 짧은 세로 획이 하나 더 올라가 있습니다.',
    hiraSample: { kana: 'うみ', conventional: '海', romaji: 'umi', en: 'sea', ko: '바다' },
    kataSample: { kana: 'ウール', romaji: 'ūru', en: 'wool', ko: '울(양모)' },
  },
  {
    key: 'e', hira: 'え', kata: 'エ', row: 'a', romaji: 'e', aliases: ['e'], soundId: 'snd:e', hangul: '에',
    hiraConf: ['hira:n'], kataConf: ['kata:ko', 'kata:ni'],
    pronEn: 'Mid front vowel, like "e" in "met" without gliding into an "ay" diphthong.',
    pronKo: '입을 중간 정도로 열고 이중모음 없이 단모음 "에"로 깔끔하게 발음합니다.',
    hiraMnemEn: 'An energetic bird swooping down with a small cap on top.',
    hiraMnemKo: '지그재그로 날아오르는 모습에서 에너지를 떠올려 보세요.',
    kataMnemEn: 'Looks like an elevator door or an uppercase engineering I-beam.',
    kataMnemKo: '엘리베이터(에) 문이나 한자 工 모양과 닮았습니다.',
    hiraSample: { kana: 'えき', conventional: '駅', romaji: 'eki', en: 'station', ko: '역' },
    kataSample: { kana: 'エコ', romaji: 'eko', en: 'eco-friendly', ko: '에코(친환경)' },
  },
  {
    key: 'o', hira: 'お', kata: 'オ', row: 'a', romaji: 'o', aliases: ['o'], soundId: 'snd:o', hangul: '오',
    hiraConf: ['hira:a'], kataConf: ['kata:ho', 'kata:chi'],
    pronEn: 'Pure rounded back vowel, shorter than English "oh" with no final "w" glide.',
    pronKo: '입술을 가볍게 둥글려 짧고 일정하게 내는 "오" 소리입니다.',
    hiraMnemEn: 'A golfer swinging around a ball with a flying dot at the upper right.',
    hiraMnemKo: '오른쪽 위에 점 하나가 떠 있어 あ(아)와 구별됩니다.',
    kataMnemEn: 'An opera singer raising arms—a cross with a diagonal kick to the bottom left.',
    kataMnemKo: '가로·세로 교차선에 왼쪽 아래 대각선이 뻗어 있습니다.',
    hiraSample: { kana: 'おちゃ', conventional: 'お茶', romaji: 'ocha', en: 'tea', ko: '차' },
    kataSample: { kana: 'オレンジ', romaji: 'orenji', en: 'orange', ko: '오렌지' },
  },
  // KA-row
  {
    key: 'ka', hira: 'か', kata: 'カ', row: 'ka', romaji: 'ka', aliases: ['ka'], soundId: 'snd:ka', hangul: '카/가',
    hiraConf: ['hira:ya'], kataConf: ['kata:ku', 'kata:wa'],
    pronEn: 'Unaspirated or lightly aspirated "k" + "a". Lighter breath than English initial "k".',
    pronKo: '어두에서는 가벼운 "카"에 가깝고, 단어 중간에서는 거센숨이 줄어 부드러운 "가"처럼 들릴 수 있습니다.',
    hiraMnemEn: 'A sharp blade cutting through with a small drop beside it.',
    hiraMnemKo: '힘 력(力) 모양 옆에 작은 점 하나가 붙어 있습니다.',
    kataMnemEn: 'Angular twin of hiragana か without the right-side dot.',
    kataMnemKo: '히라가나 か에서 오른쪽 점을 뺀 각진 형태입니다.',
    hiraSample: { kana: 'かさ', conventional: '傘', romaji: 'kasa', en: 'umbrella', ko: '우산' },
    kataSample: { kana: 'カメラ', romaji: 'kamera', en: 'camera', ko: '카메라' },
  },
  {
    key: 'ki', hira: 'き', kata: 'キ', row: 'ka', romaji: 'ki', aliases: ['ki'], soundId: 'snd:ki', hangul: '키/기',
    hiraConf: ['hira:sa', 'hira:chi'], kataConf: ['kata:sa', 'kata:te'],
    pronEn: 'Crisp "k" followed by short "i".',
    pronKo: '부드러운 "키" 소리로, 단어 안에서는 덜 거세게 발음됩니다.',
    hiraMnemEn: 'An old-fashioned key with two crossbars.',
    hiraMnemKo: '가로 획이 두 개인 열쇠(키) 모양입니다.',
    kataMnemEn: 'Two tilted key teeth crossed by a diagonal spine.',
    kataMnemKo: '히라가나 き의 윗부분만 직선으로 따온 모양입니다.',
    variantEn: 'Printed fonts often join strokes 3 & 4 into a loop; handwritten & Klee One separate the bottom curve cleanly.',
    variantKo: '인쇄체에서는 아래 곡선이 이어지지만, 손글씨·교과서체에서는 3획과 4획이 떨어져 씁니다.',
    hiraSample: { kana: 'きって', conventional: '切手', romaji: 'kitte', en: 'postage stamp', ko: '우표' },
    kataSample: { kana: 'キー', romaji: 'kī', en: 'key', ko: '키(열쇠)' },
  },
  {
    key: 'ku', hira: 'く', kata: 'ク', row: 'ka', romaji: 'ku', aliases: ['ku'], soundId: 'snd:ku', hangul: '쿠/구',
    hiraConf: ['hira:he'], kataConf: ['kata:ke', 'kata:ta', 'kata:wa'],
    pronEn: '"k" + unrounded Japanese "u".',
    pronKo: '입술을 크게 내밀지 않는 일본어 う 모음과 결합한 "쿠"입니다.',
    hiraMnemEn: 'A cuckoo bird beak facing left.',
    hiraMnemKo: '부리가 왼쪽을 향해 벌어진 꺾쇠(<) 모양입니다.',
    kataMnemEn: 'A curved claw—shorter top bar than ケ (ke) and no middle crossbar like タ (ta).',
    kataMnemKo: 'タ(타)와 달리 안쪽 짧은 가로획이 없고, ケ(케)보다 윗획이 짧습니다.',
    hiraSample: { kana: 'くつ', conventional: '靴', romaji: 'kutsu', en: 'shoes', ko: '신발' },
    kataSample: { kana: 'クラス', romaji: 'kurasu', en: 'class', ko: '클래스(반)' },
  },
  {
    key: 'ke', hira: 'け', kata: 'ケ', row: 'ka', romaji: 'ke', aliases: ['ke'], soundId: 'snd:ke', hangul: '케/게',
    hiraConf: ['hira:ha', 'hira:ni'], kataConf: ['kata:ku', 'kata:ta'],
    pronEn: '"k" + pure short "e".',
    pronKo: '단모음 "에"와 결합한 가벼운 "케" 발음입니다.',
    hiraMnemEn: 'A keg with a tall left stave and a cross tap on the right.',
    hiraMnemKo: '왼쪽 세로선 옆에 십자 모양의 오른쪽 획이 붙어 있습니다.',
    kataMnemEn: 'Looks like a tilted K—notice the top horizontal bar extending cleanly across.',
    kataMnemKo: '알파벳 K를 기울인 듯한 형태로 ク(쿠)보다 위 가로획이 깁니다.',
    hiraSample: { kana: 'けさ', conventional: '今朝', romaji: 'kesa', en: 'this morning', ko: '오늘 아침' },
    kataSample: { kana: 'ケーキ', romaji: 'kēki', en: 'cake', ko: '케이크' },
  },
  {
    key: 'ko', hira: 'こ', kata: 'コ', row: 'ka', romaji: 'ko', aliases: ['ko'], soundId: 'snd:ko', hangul: '코/고',
    hiraConf: ['hira:i', 'hira:ni'], kataConf: ['kata:yo', 'kata:yu', 'kata:ro'],
    pronEn: '"k" + crisp short "o".',
    pronKo: '입술을 가볍게 둥글린 짧은 "코" 소리입니다.',
    hiraMnemEn: 'Two parallel koi fish swimming horizontally.',
    hiraMnemKo: '위아래로 나란히 놓인 두 개의 짧은 곡선입니다.',
    kataMnemEn: 'A neat open corner bracket facing left.',
    kataMnemKo: '왼쪽이 열린 "ㄷ" 반대 방향의 코너(코) 모양입니다.',
    hiraSample: { kana: 'こえ', conventional: '声', romaji: 'koe', en: 'voice', ko: '목소리' },
    kataSample: { kana: 'コーヒー', romaji: 'kōhī', en: 'coffee', ko: '커피' },
  },
  // SA-row
  {
    key: 'sa', hira: 'さ', kata: 'サ', row: 'sa', romaji: 'sa', aliases: ['sa'], soundId: 'snd:sa', hangul: '사',
    hiraConf: ['hira:ki', 'hira:chi'], kataConf: ['kata:se', 'kata:ki'],
    pronEn: 'Clear "s" + "a".',
    pronKo: '맑은 "사" 발음입니다.',
    hiraMnemEn: 'Like き (ki) but with only one crossbar instead of two.',
    hiraMnemKo: 'き(키)와 비슷하지만 가로획이 하나뿐입니다.',
    kataMnemEn: 'A saddle rack with two vertical posts (right post longer and curving left).',
    kataMnemKo: '가로획 하나에 두 세로획이 지나가며 오른쪽 획이 길게 휘어집니다.',
    variantEn: 'Printed fonts often join strokes 2 & 3 into a loop; handwritten styles keep the bottom curve detached.',
    variantKo: '인쇄체는 아래 곡선이 이어지기도 하지만 손글씨에서는 2획과 3획이 분리됩니다.',
    hiraSample: { kana: 'さかな', conventional: '魚', romaji: 'sakana', en: 'fish', ko: '생선' },
    kataSample: { kana: 'サラダ', romaji: 'sarada', en: 'salad', ko: '샐러드' },
  },
  {
    key: 'shi', hira: 'し', kata: 'シ', row: 'sa', romaji: 'shi', aliases: ['shi', 'si'], soundId: 'snd:shi', hangul: '시',
    hiraConf: ['hira:tsu', 'hira:no'], kataConf: ['kata:tsu', 'kata:so', 'kata:n'],
    pronEn: 'Alveolo-palatal "sh" (tongue closer to the roof of the mouth than English "sh", lips not protruding).',
    pronKo: '한국어 "시"와 비슷하지만 입술을 내밀지 않고 혀 앞쪽을 입천장에 가볍게 대어 발음합니다.',
    hiraMnemEn: 'A simple fishhook curving up to the right.',
    hiraMnemKo: '낚싯바늘처럼 아래로 내려왔다 오른쪽으로 부드럽게 휘어집니다.',
    kataMnemEn: 'Two horizontal-leaning dots stacked vertically, swept UPWARD from bottom-left to top-right.',
    kataMnemKo: '두 점이 세로로 쌓이고 긴 획이 왼쪽 아래에서 오른쪽 위로 올라갑니다 (ツ와 방향 반대!).',
    hiraSample: { kana: 'しろ', conventional: '白', romaji: 'shiro', en: 'white', ko: '하얀색' },
    kataSample: { kana: 'シャツ', romaji: 'shatsu', en: 'shirt', ko: '셔츠' },
  },
  {
    key: 'su', hira: 'す', kata: 'ス', row: 'sa', romaji: 'su', aliases: ['su'], soundId: 'snd:su', hangul: '스/수',
    hiraConf: ['hira:mu', 'hira:ma'], kataConf: ['kata:nu', 'kata:fu', 'kata:ra'],
    pronEn: '"s" + unrounded Japanese "u" (often lightly whispered between voiceless consonants or at word ends).',
    pronKo: '입술을 둥글리지 않는 "스"에 가까운 소리이며, 문장 끝(です 등)에서는 모음이 약하게 무성화되기도 합니다.',
    hiraMnemEn: 'A loop swirling downward like a swing.',
    hiraMnemKo: '세로획 중간에 작은 고리를 만들고 아래로 내려옵니다.',
    kataMnemEn: 'A skier speeding down a slope with one leg kicked back.',
    kataMnemKo: '스키 선수가 미끄러지듯 꺾인 획에 짧은 대각선이 붙습니다.',
    hiraSample: { kana: 'すし', conventional: '寿司', romaji: 'sushi', en: 'sushi', ko: '초밥' },
    kataSample: { kana: 'スーパー', romaji: 'sūpā', en: 'supermarket', ko: '슈퍼마켓' },
  },
  {
    key: 'se', hira: 'せ', kata: 'セ', row: 'sa', romaji: 'se', aliases: ['se'], soundId: 'snd:se', hangul: '세',
    hiraConf: ['hira:sa'], kataConf: ['kata:sa', 'kata:hi'],
    pronEn: '"s" + crisp short "e".',
    pronKo: '선명한 단모음 "세" 소리입니다.',
    hiraMnemEn: 'Derived from the kanji 世 (world)—horizontal bar with a hook and curved base.',
    hiraMnemKo: '한자 世(세상 세)에서 유래한 둥근 형태입니다.',
    kataMnemEn: 'Streamlined angular version of hiragana せ with two strokes.',
    kataMnemKo: '히라가나 せ를 두 획으로 간결하고 각지게 줄인 모양입니다.',
    hiraSample: { kana: 'せかい', conventional: '世界', romaji: 'sekai', en: 'world', ko: '세계' },
    kataSample: { kana: 'セット', romaji: 'setto', en: 'set', ko: '세트' },
  },
  {
    key: 'so', hira: 'そ', kata: 'ソ', row: 'sa', romaji: 'so', aliases: ['so'], soundId: 'snd:so', hangul: '소',
    hiraConf: ['hira:ro', 'hira:ru'], kataConf: ['kata:n', 'kata:shi', 'kata:tsu'],
    pronEn: '"s" + crisp short "o".',
    pronKo: '짧고 깔끔한 "소" 발음입니다.',
    hiraMnemEn: 'A zigzag sewing stitch descending into a curved C.',
    hiraMnemKo: '지그재그로 내려온 뒤 둥근 C 모양으로 마무리됩니다.',
    kataMnemEn: 'One steep dot on the left, and the long stroke sweeps DOWNWARD from top-right to bottom-left (like ツ).',
    kataMnemKo: '짧은 점이 위쪽을 향하고 긴 획이 오른쪽 위에서 왼쪽 아래로 내려옵니다 (ン과 반대 방향!).',
    variantEn: 'Often written in 1 continuous stroke (standard modern) or 2 strokes in older typography.',
    variantKo: '현대 표준 필기는 1획으로 이어 쓰며, 일부 인쇄체에서는 위 획이 분리되어 보이기도 합니다.',
    hiraSample: { kana: 'そら', conventional: '空', romaji: 'sora', en: 'sky', ko: '하늘' },
    kataSample: { kana: 'ソファ', romaji: 'sofa', en: 'sofa', ko: '소파' },
  },
  // TA-row
  {
    key: 'ta', hira: 'た', kata: 'タ', row: 'ta', romaji: 'ta', aliases: ['ta'], soundId: 'snd:ta', hangul: '타/다',
    hiraConf: ['hira:na', 'hira:ni'], kataConf: ['kata:ku', 'kata:ke', 'kata:nu'],
    pronEn: 'Lightly aspirated "t" + "a" (tongue touches behind upper teeth).',
    pronKo: '어두에서는 가벼운 "타", 어중에서는 부드러운 "다"에 가까운 소리가 납니다.',
    hiraMnemEn: 'Looks clearly like the letters "t" and "a" (こ) side by side.',
    hiraMnemKo: '왼쪽 십자 모양과 오른쪽 こ가 만나 "타"를 이룹니다.',
    kataMnemEn: 'Like ク (ku) with a short horizontal tick crossing inside.',
    kataMnemKo: 'ク(쿠) 안쪽에 짧은 사선 점이 하나 들어 있습니다.',
    hiraSample: { kana: 'たべる', conventional: '食べる', romaji: 'taberu', en: 'to eat', ko: '먹다' },
    kataSample: { kana: 'タクシー', romaji: 'takushī', en: 'taxi', ko: '택시' },
  },
  {
    key: 'chi', hira: 'ち', kata: 'チ', row: 'ta', romaji: 'chi', aliases: ['chi', 'ti'], soundId: 'snd:chi', hangul: '치/지',
    hiraConf: ['hira:sa', 'hira:ra'], kataConf: ['kata:te', 'kata:o'],
    pronEn: 'Alveolo-palatal affricate "ch" + "i" (not "ti"). Keep lips unrounded.',
    pronKo: '입술을 내밀지 않고 가볍게 내는 "치" 소리입니다.',
    hiraMnemEn: 'Looks like the numeral 5 wearing a short cheerleader cap.',
    hiraMnemKo: '숫자 5를 닮은 모양으로 さ(사)와 방향이 반대입니다.',
    kataMnemEn: 'Looks like a cheerleader standing with arms out under a tilted top stroke (similar to 千).',
    kataMnemKo: '한자 千(일천 천)과 닮은 모양입니다.',
    hiraSample: { kana: 'ちず', conventional: '地図', romaji: 'chizu', en: 'map', ko: '지도' },
    kataSample: { kana: 'チーズ', romaji: 'chīzu', en: 'cheese', ko: '치즈' },
  },
  {
    key: 'tsu', hira: 'つ', kata: 'ツ', row: 'ta', romaji: 'tsu', aliases: ['tsu', 'tu'], soundId: 'snd:tsu', hangul: '쓰/쯔',
    hiraConf: ['hira:u', 'hira:shi'], kataConf: ['kata:shi', 'kata:so', 'kata:n'],
    pronEn: 'Single crisp affricate "ts" (as at the end of "cats") at the start of a syllable + unrounded "u".',
    pronKo: '한국어 "츠"나 "추"와 다릅니다. 혀끝을 윗잇몸에 대고 "ㅅ"과 "ㅈ" 사이의 마찰 파찰음 "쓰/쯔"로 입술을 내밀지 않고 발음합니다.',
    hiraMnemEn: 'A curling tsunami wave.',
    hiraMnemKo: '둥글게 말리는 쓰나미(츠) 파도 모양입니다.',
    kataMnemEn: 'Two upright dots aligned horizontally on top, with the third stroke sweeping DOWNWARD from top-right.',
    kataMnemKo: '두 짧은 획이 가로로 나란히 서고, 긴 획이 오른쪽 위에서 왼쪽 아래로 내려옵니다 (シ와 구별!).',
    hiraSample: { kana: 'つき', conventional: '月', romaji: 'tsuki', en: 'moon', ko: '달' },
    kataSample: { kana: 'ツアー', romaji: 'tsuā', en: 'tour', ko: '투어(여행)' },
  },
  {
    key: 'te', hira: 'て', kata: 'テ', row: 'ta', romaji: 'te', aliases: ['te'], soundId: 'snd:te', hangul: '테/데',
    hiraConf: ['hira:to', 'hira:so'], kataConf: ['kata:chi', 'kata:ki'],
    pronEn: '"t" + crisp short "e".',
    pronKo: '가볍고 선명한 "테" 소리입니다.',
    hiraMnemEn: 'A curved telescope or hand palm reaching around.',
    hiraMnemKo: '한 획으로 가로질러 아래로 둥글게 휘어지는 모양입니다.',
    kataMnemEn: 'A telephone pole with two flat top crossbars.',
    kataMnemKo: '위쪽 가로획 두 개가 평행한 전봇대 모양입니다 (チ와 달리 맨 위가 수평).',
    hiraSample: { kana: 'てがみ', conventional: '手紙', romaji: 'tegami', en: 'letter', ko: '편지' },
    kataSample: { kana: 'テスト', romaji: 'tesuto', en: 'test', ko: '테스트' },
  },
  {
    key: 'to', hira: 'と', kata: 'ト', row: 'ta', romaji: 'to', aliases: ['to'], soundId: 'snd:to', hangul: '토/도',
    hiraConf: ['hira:te'], kataConf: ['kata:i', 'kata:no'],
    pronEn: '"t" + crisp short "o".',
    pronKo: '짧고 단정한 "토" 발음입니다.',
    hiraMnemEn: 'A stubbed toe with a little splinter sticking into it.',
    hiraMnemKo: '작은 가시가 둥근 곡선에 꽂혀 있는 모양입니다.',
    kataMnemEn: 'A straight totem pole with one short side branch.',
    kataMnemKo: '곧은 세로 기둥 오른쪽에 짧은 가지 하나가 뻗어 있습니다.',
    hiraSample: { kana: 'とり', conventional: '鳥', romaji: 'tori', en: 'bird', ko: '새' },
    kataSample: { kana: 'トマト', romaji: 'tomato', en: 'tomato', ko: '토마토' },
  },
  // NA-row
  {
    key: 'na', hira: 'な', kata: 'ナ', row: 'na', romaji: 'na', aliases: ['na'], soundId: 'snd:na', hangul: '나',
    hiraConf: ['hira:ta', 'hira:ha'], kataConf: ['kata:me', 'kata:chi'],
    pronEn: 'Clear dental "n" + "a".',
    pronKo: '맑은 "나" 발음입니다.',
    hiraMnemEn: 'A knot tied at the bottom right next to a small cross.',
    hiraMnemKo: '왼쪽 십자 옆에 점과 작은 고리 매듭이 있습니다.',
    kataMnemEn: 'A simple curved cross—just the first two strokes of hiragana な.',
    kataMnemKo: '히라가나 な의 왼쪽 십자 부분만 각지게 남긴 형태입니다.',
    hiraSample: { kana: 'なつ', conventional: '夏', romaji: 'natsu', en: 'summer', ko: '여름' },
    kataSample: { kana: 'ナイフ', romaji: 'naifu', en: 'knife', ko: '나이프' },
  },
  {
    key: 'ni', hira: 'に', kata: 'ニ', row: 'na', romaji: 'ni', aliases: ['ni'], soundId: 'snd:ni', hangul: '니',
    hiraConf: ['hira:ta', 'hira:ke', 'hira:ko'], kataConf: ['kata:ko', 'kata:mi', 'kata:e'],
    pronEn: 'Palatalized "n" + crisp "i".',
    pronKo: '맑은 "니" 발음입니다.',
    hiraMnemEn: 'A needle standing beside two small horizontal lines (こ).',
    hiraMnemKo: '세로획 옆에 こ(코) 모양이 나란히 붙어 있습니다.',
    kataMnemEn: 'Literally the kanji 二 (two)—two horizontal lines, bottom longer.',
    kataMnemKo: '한자 二(두 이)와 같은 두 개의 가로선입니다.',
    hiraSample: { kana: 'にく', conventional: '肉', romaji: 'niku', en: 'meat', ko: '고기' },
    kataSample: { kana: 'ニュース', romaji: 'nyūsu', en: 'news', ko: '뉴스' },
  },
  {
    key: 'nu', hira: 'ぬ', kata: 'ヌ', row: 'na', romaji: 'nu', aliases: ['nu'], soundId: 'snd:nu', hangul: '누',
    hiraConf: ['hira:me', 'hira:ne', 'hira:a'], kataConf: ['kata:su', 'kata:ta', 'kata:fu'],
    pronEn: '"n" + unrounded Japanese "u".',
    pronKo: '입술을 크게 둥글리지 않고 내는 "누" 발음입니다.',
    hiraMnemEn: 'Swirling noodles ending in a little loop tail (め has no tail loop).',
    hiraMnemKo: 'め(메)와 달리 마지막 끝에 작은 고리가 한 번 더 감깁니다.',
    kataMnemEn: 'Like フ (fu) crossed right through the middle by a diagonal chopstick.',
    kataMnemKo: 'フ(후) 가운데를 대각선 획이 교차해 지나갑니다 (ス는 교차하지 않고 붙음).',
    hiraSample: { kana: 'ぬの', conventional: '布', romaji: 'nuno', en: 'cloth', ko: '천' },
    kataSample: { kana: 'ヌードル', romaji: 'nūdoru', en: 'noodle', ko: '누들(면)' },
  },
  {
    key: 'ne', hira: 'ね', kata: 'ネ', row: 'na', romaji: 'ne', aliases: ['ne'], soundId: 'snd:ne', hangul: '네',
    hiraConf: ['hira:re', 'hira:wa', 'hira:nu'], kataConf: ['kata:ho'],
    pronEn: '"n" + crisp short "e".',
    pronKo: '단모음 "네" 발음입니다.',
    hiraMnemEn: 'A cat (neko) curled around a pole with a looped tail—re (れ) flicks out, wa (わ) stays round.',
    hiraMnemKo: 'れ(레)·わ(와)와 달리 마지막 획이 고리를 말아 묶습니다.',
    kataMnemEn: 'A nest perched on a sturdy branching tree.',
    kataMnemKo: '나뭇가지 위에 둥지(네스트)가 얹힌 모양입니다.',
    hiraSample: { kana: 'ねこ', conventional: '猫', romaji: 'neko', en: 'cat', ko: '고양이' },
    kataSample: { kana: 'ネット', romaji: 'netto', en: 'internet / net', ko: '인터넷/네트' },
  },
  {
    key: 'no', hira: 'の', kata: 'ノ', row: 'na', romaji: 'no', aliases: ['no'], soundId: 'snd:no', hangul: '노',
    hiraConf: ['hira:me', 'hira:nu'], kataConf: ['kata:i', 'kata:so', 'kata:n'],
    pronEn: '"n" + crisp short "o".',
    pronKo: '짧은 단모음 "노"입니다.',
    hiraMnemEn: 'A universal circular "No" sign drawn in one smooth spiral.',
    hiraMnemKo: '금지 표지판처럼 한 획으로 둥글게 감기는 모양입니다.',
    kataMnemEn: 'Just the single diagonal slash from the "No" sign.',
    kataMnemKo: '한 획으로 왼쪽 아래로 길게 그어 내리는 사선입니다.',
    hiraSample: { kana: 'のみもの', conventional: '飲み物', romaji: 'nomimono', en: 'drink', ko: '음료' },
    kataSample: { kana: 'ノート', romaji: 'nōto', en: 'notebook', ko: '노트(공책)' },
  },
  // HA-row
  {
    key: 'ha', hira: 'は', kata: 'ハ', row: 'ha', romaji: 'ha', aliases: ['ha', 'wa'], soundId: 'snd:ha', hangul: '하',
    hiraConf: ['hira:ho', 'hira:ma', 'hira:ke'], kataConf: ['kata:ru', 'kata:no'],
    pronEn: 'Pronounced "ha" in words, and pronounced "wa" when used as the topic particle.',
    pronKo: '단어 안에서는 "하"로 읽지만, 주제 조사로 쓰일 때는 "와"로 발음합니다.',
    hiraMnemEn: 'One horizontal bar on the right with a loop tail (ほ has two bars).',
    hiraMnemKo: 'ほ(호)와 달리 오른쪽 가로획이 하나이며 세로획이 위로 뚫고 나가지 않습니다.',
    kataMnemEn: 'Two strokes sloping outward like a laughing mouth or roof (八).',
    kataMnemKo: '한자 八(여덟 팔)처럼 양쪽으로 벌어진 두 획입니다.',
    hiraSample: { kana: 'はな', conventional: '花', romaji: 'hana', en: 'flower', ko: '꽃' },
    kataSample: { kana: 'ハンバーガー', romaji: 'hanbāgā', en: 'hamburger', ko: '햄버거' },
  },
  {
    key: 'hi', hira: 'ひ', kata: 'ヒ', row: 'ha', romaji: 'hi', aliases: ['hi'], soundId: 'snd:hi', hangul: '히',
    hiraConf: ['hira:te'], kataConf: ['kata:se'],
    pronEn: 'Palatal fricative before "i" (similar to the breathy "h" in English "hue").',
    pronKo: '입천장 가까이에서 가볍게 스치듯 내는 "히" 발음입니다.',
    hiraMnemEn: 'A wide smiling grin saying "hee-hee!".',
    hiraMnemKo: '활짝 웃는 입모양("히히")을 닮았습니다.',
    kataMnemEn: 'A seat with a diagonal crossbar—looks like a leaning letter "h".',
    kataMnemKo: '세로획 오른쪽에 비스듬한 가로획이 뻗은 의자 모양입니다.',
    hiraSample: { kana: 'ひと', conventional: '人', romaji: 'hito', en: 'person', ko: '사람' },
    kataSample: { kana: 'ヒント', romaji: 'hinto', en: 'hint', ko: '힌트' },
  },
  {
    key: 'fu', hira: 'ふ', kata: 'フ', row: 'ha', romaji: 'fu', aliases: ['fu', 'hu'], soundId: 'snd:fu', hangul: '후(양입술)',
    hiraConf: ['hira:ya'], kataConf: ['kata:wa', 'kata:u', 'kata:ra'],
    pronEn: 'Bilabial fricative [ɸ]: blow gently between BOTH relaxed lips—do NOT bite your lower lip like English "f".',
    pronKo: '영어 F처럼 아랫입술을 깨물지 않고, 양 입술 사이로 촛불을 불듯 부드럽게 바람을 내보내는 "후" 소리입니다.',
    hiraMnemEn: 'Mount Fuji flanked by two flanking dots and a top summit.',
    hiraMnemKo: '후지산(후) 봉우리와 양옆의 구름 점을 떠올려 보세요.',
    kataMnemEn: 'A simple angled hood or wind gust blowing left.',
    kataMnemKo: 'ワ(와)에서 왼쪽 세로획을 뺀 한 획 꺾임입니다.',
    variantEn: 'Handwritten styles often link the top strokes lightly; printed fonts separate all 4 strokes cleanly.',
    variantKo: '인쇄체는 4획이 뚜렷이 분리되어 있고 손글씨에서는 1·2획이 부드럽게 이어지기도 합니다.',
    hiraSample: { kana: 'ふゆ', conventional: '冬', romaji: 'fuyu', en: 'winter', ko: '겨울' },
    kataSample: { kana: 'フルーツ', romaji: 'furūtsu', en: 'fruit', ko: '과일' },
  },
  {
    key: 'he', hira: 'へ', kata: 'ヘ', row: 'ha', romaji: 'he', aliases: ['he', 'e'], soundId: 'snd:he', hangul: '헤',
    hiraConf: ['hira:ku'], kataConf: ['kata:ku'],
    pronEn: 'Pronounced "he" in words, and pronounced "e" when used as the direction particle.',
    pronKo: '단어 안에서는 "헤"로 읽고, 방향 조사로 쓰일 때는 "에"로 발음합니다.',
    hiraMnemEn: 'A smooth hill pointing toward heaven.',
    hiraMnemKo: '부드러운 산봉우리 모양입니다.',
    kataMnemEn: 'Nearly identical to hiragana へ, with a sharper peak.',
    kataMnemKo: '히라가나 へ와 거의 같지만 꼭짓점이 더 각져 있습니다.',
    hiraSample: { kana: 'へや', conventional: '部屋', romaji: 'heya', en: 'room', ko: '방' },
    kataSample: { kana: 'ヘルメット', romaji: 'herumetto', en: 'helmet', ko: '헬멧' },
  },
  {
    key: 'ho', hira: 'ほ', kata: 'ホ', row: 'ha', romaji: 'ho', aliases: ['ho'], soundId: 'snd:ho', hangul: '호',
    hiraConf: ['hira:ha', 'hira:ma'], kataConf: ['kata:o', 'kata:ne'],
    pronEn: '"h" + crisp short "o".',
    pronKo: '짧은 단모음 "호"입니다.',
    hiraMnemEn: 'Like は (ha) wearing a second top bar—notice the vertical stroke does NOT poke above the top line.',
    hiraMnemKo: 'は(하)보다 가로획이 하나 더 있으며, 세로획이 맨 위 가로획을 뚫지 않습니다.',
    kataMnemEn: 'A holy cross flanked by two symmetrical side strokes.',
    kataMnemKo: '십자 기둥 양옆에 두 짧은 획이 받쳐 주는 모양입니다 (オ와 구별!).',
    hiraSample: { kana: 'ほし', conventional: '星', romaji: 'hoshi', en: 'star', ko: '별' },
    kataSample: { kana: 'ホテル', romaji: 'hoteru', en: 'hotel', ko: '호텔' },
  },
  // MA-row
  {
    key: 'ma', hira: 'ま', kata: 'マ', row: 'ma', romaji: 'ma', aliases: ['ma'], soundId: 'snd:ma', hangul: '마',
    hiraConf: ['hira:mo', 'hira:ho', 'hira:ha'], kataConf: ['kata:mu', 'kata:a', 'kata:fu'],
    pronEn: 'Bilabial nasal "m" + "a".',
    pronKo: '맑은 "마" 소리입니다.',
    hiraMnemEn: 'A mast with two horizontal sails and a looped anchor—no left vertical line like ほ.',
    hiraMnemKo: 'ほ(호)와 달리 왼쪽 세로획이 없고, 세로획이 위 가로획을 뚫고 올라갑니다.',
    kataMnemEn: 'A manta ray wing with a sharp dot at the corner.',
    kataMnemKo: '꺾인 가로획 아래에 짧은 점이 붙어 있습니다 (ア와 달리 아래가 꺾인 점).',
    hiraSample: { kana: 'まど', conventional: '窓', romaji: 'mado', en: 'window', ko: '창문' },
    kataSample: { kana: 'マップ', romaji: 'mappu', en: 'map', ko: '지도(맵)' },
  },
  {
    key: 'mi', hira: 'み', kata: 'ミ', row: 'ma', romaji: 'mi', aliases: ['mi'], soundId: 'snd:mi', hangul: '미',
    hiraConf: ['hira:mu'], kataConf: ['kata:ni', 'kata:shi'],
    pronEn: '"m" + crisp short "i".',
    pronKo: '선명한 "미" 발음입니다.',
    hiraMnemEn: 'Looks like a graceful cursive numeral "21".',
    hiraMnemKo: '숫자 21을 흘려 쓴 듯한 모양입니다.',
    kataMnemEn: 'Three parallel diagonal missiles slanting down to the right.',
    kataMnemKo: '세 개의 짧은 가로 사선이 나란히 쌓여 있습니다.',
    hiraSample: { kana: 'みず', conventional: '水', romaji: 'mizu', en: 'water', ko: '물' },
    kataSample: { kana: 'ミルク', romaji: 'miruku', en: 'milk', ko: '우유' },
  },
  {
    key: 'mu', hira: 'む', kata: 'ム', row: 'ma', romaji: 'mu', aliases: ['mu'], soundId: 'snd:mu', hangul: '무',
    hiraConf: ['hira:su', 'hira:ma'], kataConf: ['kata:ma'],
    pronEn: '"m" + unrounded Japanese "u".',
    pronKo: '입술을 크게 내밀지 않는 "무" 발음입니다.',
    hiraMnemEn: 'A cow face curving up on the right with a small floating dot.',
    hiraMnemKo: 'す(스)와 달리 아래에서 크게 오른쪽으로 올라가며 오른쪽 위에 점이 있습니다.',
    kataMnemEn: 'A triangular mountain peak with a small finishing stroke.',
    kataMnemKo: '삼각형 모양을 두 획으로 그린 간결한 형태입니다.',
    hiraSample: { kana: 'むし', conventional: '虫', romaji: 'mushi', en: 'insect', ko: '벌레' },
    kataSample: { kana: 'ムード', romaji: 'mūdo', en: 'mood', ko: '분위기(무드)' },
  },
  {
    key: 'me', hira: 'め', kata: 'メ', row: 'ma', romaji: 'me', aliases: ['me'], soundId: 'snd:me', hangul: '메',
    hiraConf: ['hira:nu', 'hira:no', 'hira:a'], kataConf: ['kata:na', 'kata:nu'],
    pronEn: '"m" + crisp short "e".',
    pronKo: '단모음 "메" 발음입니다.',
    hiraMnemEn: 'Like ぬ (nu) without the little ending loop—clean open sweep.',
    hiraMnemKo: 'ぬ(누)와 비슷하지만 마지막에 작은 고리가 없습니다.',
    kataMnemEn: 'A long diagonal curve crossed cleanly by one short slash.',
    kataMnemKo: '긴 대각선 곡선 가운데를 짧은 사선이 가로지릅니다.',
    hiraSample: { kana: 'めがね', conventional: '眼鏡', romaji: 'megane', en: 'eyeglasses', ko: '안경' },
    kataSample: { kana: 'メニュー', romaji: 'menyū', en: 'menu', ko: '메뉴' },
  },
  {
    key: 'mo', hira: 'も', kata: 'モ', row: 'ma', romaji: 'mo', aliases: ['mo'], soundId: 'snd:mo', hangul: '모',
    hiraConf: ['hira:ma', 'hira:shi'], kataConf: ['kata:chi', 'kata:te'],
    pronEn: '"m" + crisp short "o".',
    pronKo: '짧은 단모음 "모"입니다.',
    hiraMnemEn: 'A fishhook (し) with two crossbars catching MORE fish.',
    hiraMnemKo: 'し(시) 모양에 가로획 두 개가 지나가는 모습입니다.',
    kataMnemEn: 'Two horizontal lines joined by a clean L-shaped hook (no top poke).',
    kataMnemKo: '두 가로획에 세로획이 아래로 꺾여 이어집니다.',
    hiraSample: { kana: 'もり', conventional: '森', romaji: 'mori', en: 'forest', ko: '숲' },
    kataSample: { kana: 'モデル', romaji: 'moderu', en: 'model', ko: '모델' },
  },
  // YA-row
  {
    key: 'ya', hira: 'や', kata: 'ヤ', row: 'ya', romaji: 'ya', aliases: ['ya'], soundId: 'snd:ya', hangul: '야',
    hiraConf: ['hira:ka'], kataConf: ['kata:ka', 'kata:se'],
    pronEn: 'Palatal glide "y" + "a".',
    pronKo: '맑은 "야" 발음입니다.',
    hiraMnemEn: 'A yak head curving over with a small horn dot and straight post.',
    hiraMnemKo: '둥글게 넘어가는 획에 짧은 점과 긴 사선이 교차합니다.',
    kataMnemEn: 'Streamlined two-stroke angular twin of hiragana や.',
    kataMnemKo: '히라가나 や에서 점을 빼고 직선으로 다듬은 모양입니다.',
    hiraSample: { kana: 'やま', conventional: '山', romaji: 'yama', en: 'mountain', ko: '산' },
    kataSample: { kana: 'ヤシ', romaji: 'yashi', en: 'palm tree', ko: '야자수' },
  },
  {
    key: 'yu', hira: 'ゆ', kata: 'ユ', row: 'ya', romaji: 'yu', aliases: ['yu'], soundId: 'snd:yu', hangul: '유',
    hiraConf: ['hira:a', 'hira:nu'], kataConf: ['kata:ko', 'kata:yo'],
    pronEn: '"y" + unrounded Japanese "u".',
    pronKo: '입술을 덜 둥글려 내는 "유" 소리입니다.',
    hiraMnemEn: 'A swimming fish loop crossed by a single vertical line.',
    hiraMnemKo: '물고기 모양의 큰 고리 가운데를 세로획이 내려옵니다.',
    kataMnemEn: 'Like コ (ko) resting on a wider bottom baseplate.',
    kataMnemKo: 'コ(코) 아래 바닥선이 양옆으로 길게 뻗어 있습니다.',
    hiraSample: { kana: 'ゆき', conventional: '雪', romaji: 'yuki', en: 'snow', ko: '눈(설)' },
    kataSample: { kana: 'ユニフォーム', romaji: 'yunifōmu', en: 'uniform', ko: '유니폼' },
  },
  {
    key: 'yo', hira: 'よ', kata: 'ヨ', row: 'ya', romaji: 'yo', aliases: ['yo'], soundId: 'snd:yo', hangul: '요',
    hiraConf: ['hira:ma', 'hira:ha'], kataConf: ['kata:ko', 'kata:yu'],
    pronEn: '"y" + crisp short "o".',
    pronKo: '짧고 또렷한 "요" 소리입니다.',
    hiraMnemEn: 'A yo-yo hanging straight down from a short side peg.',
    hiraMnemKo: '오른쪽 짧은 가로획에서 내려와 아래에 고리를 만듭니다.',
    kataMnemEn: 'A backwards uppercase "E" with three even bars.',
    kataMnemKo: 'コ(코) 가운데에 가로획이 하나 더 들어가 "ヨ"가 됩니다.',
    hiraSample: { kana: 'よる', conventional: '夜', romaji: 'yoru', en: 'night', ko: '밤' },
    kataSample: { kana: 'ヨーグルト', romaji: 'yōguruto', en: 'yogurt', ko: '요구르트' },
  },
  // RA-row
  {
    key: 'ra', hira: 'ら', kata: 'ラ', row: 'ra', romaji: 'ra', aliases: ['ra'], soundId: 'snd:ra', hangul: '라(탄음)',
    hiraConf: ['hira:u', 'hira:chi'], kataConf: ['kata:fu', 'kata:wa', 'kata:u'],
    pronEn: 'Alveolar tap [ɾ]: one quick light flick of the tongue tip against the ridge behind your upper teeth—neither English "r" nor heavy "l".',
    pronKo: '한국어 모음 사이 "ㄹ"처럼 혀끝을 윗잇몸에 가볍게 한 번 튕기는 탄음 "라"입니다. 어두에서도 혀가 살짝 닿습니다.',
    hiraMnemEn: 'Like a relaxed numeral 5 with a floating roof dot.',
    hiraMnemKo: '숫자 5 모양 위에 점이 떨어져 있습니다 (ち와 구별!).',
    kataMnemEn: 'Like フ (fu) with a separate floating flat lid on top.',
    kataMnemKo: 'フ(후) 위에 짧은 가로획 하나가 얹혀 있습니다.',
    hiraSample: { kana: 'らいねん', conventional: '来年', romaji: 'rainen', en: 'next year', ko: '내년' },
    kataSample: { kana: 'ラーメン', romaji: 'rāmen', en: 'ramen', ko: '라멘' },
  },
  {
    key: 'ri', hira: 'り', kata: 'リ', row: 'ra', romaji: 'ri', aliases: ['ri'], soundId: 'snd:ri', hangul: '리',
    hiraConf: ['hira:i'], kataConf: ['kata:ru', 'kata:re', 'kata:so'],
    pronEn: 'Light tongue-tip tap "r" + short "i".',
    pronKo: '혀끝을 가볍게 튕기는 "리" 발음입니다.',
    hiraMnemEn: 'Two slender reeds—right reed curves longer downward.',
    hiraMnemKo: '두 줄기 갈대 모양으로 오른쪽 획이 아래로 길게 뻗습니다.',
    kataMnemEn: 'Crisp straight vertical version of hiragana り.',
    kataMnemKo: '히라가나 り에서 꺾임 없이 곧게 내린 두 세로획입니다.',
    variantEn: 'Printed fonts sometimes join the two strokes with a subtle curve; handwritten forms clearly separate them.',
    variantKo: '일부 인쇄체는 두 획이 이어지지만 손글씨와 교과서체에서는 두 획으로 나누어 씁니다.',
    hiraSample: { kana: 'りんご', conventional: '林檎', romaji: 'ringo', en: 'apple', ko: '사과' },
    kataSample: { kana: 'リズム', romaji: 'rizumu', en: 'rhythm', ko: '리듬' },
  },
  {
    key: 'ru', hira: 'る', kata: 'ル', row: 'ra', romaji: 'ru', aliases: ['ru'], soundId: 'snd:ru', hangul: '루',
    hiraConf: ['hira:ro', 'hira:so'], kataConf: ['kata:re', 'kata:ri', 'kata:ha'],
    pronEn: 'Light tongue-tip tap "r" + unrounded Japanese "u".',
    pronKo: '혀끝 탄음과 입술을 덜 둥글린 う가 만난 "루"입니다.',
    hiraMnemEn: 'Looks like a "3" holding a ruby loop at its tail (ろ has no loop).',
    hiraMnemKo: 'ろ(로)와 달리 마지막 끝에 동그란 고리가 있습니다.',
    kataMnemEn: 'Two roots—left curves out, right hooks sharply upward.',
    kataMnemKo: 'レ(레) 왼쪽에 굽은 세로획 하나가 추가된 모양입니다.',
    hiraSample: { kana: 'るす', conventional: '留守', romaji: 'rusu', en: 'absence from home', ko: '부재중' },
    kataSample: { kana: 'ルール', romaji: 'rūru', en: 'rule', ko: '규칙(룰)' },
  },
  {
    key: 're', hira: 'れ', kata: 'レ', row: 'ra', romaji: 're', aliases: ['re'], soundId: 'snd:re', hangul: '레',
    hiraConf: ['hira:ne', 'hira:wa'], kataConf: ['kata:ru', 'kata:ri'],
    pronEn: 'Light tongue-tip tap "r" + crisp "e".',
    pronKo: '혀끝을 가볍게 튕기는 "레"입니다.',
    hiraMnemEn: 'Vertical pole with a leg kicking outward to the right (ね loops, わ curves inward).',
    hiraMnemKo: 'ね(네)·わ(와)와 달리 마지막 획이 오른쪽 바깥으로 뻗어 올라갑니다.',
    kataMnemEn: 'A single clean sharp checkmark/L-hook pointing up.',
    kataMnemKo: '한 획으로 내려와 오른쪽 위로 날카롭게 치켜 올립니다.',
    hiraSample: { kana: 'れきし', conventional: '歴史', romaji: 'rekishi', en: 'history', ko: '역사' },
    kataSample: { kana: 'レストラン', romaji: 'resutoran', en: 'restaurant', ko: '레스토랑' },
  },
  {
    key: 'ro', hira: 'ろ', kata: 'ロ', row: 'ra', romaji: 'ro', aliases: ['ro'], soundId: 'snd:ro', hangul: '로',
    hiraConf: ['hira:ru', 'hira:so'], kataConf: ['kata:ko', 'kata:yo'],
    pronEn: 'Light tongue-tip tap "r" + crisp "o".',
    pronKo: '혀끝을 가볍게 튕기는 "로"입니다.',
    hiraMnemEn: 'An open numeral "3" with no tail loop (unlike る).',
    hiraMnemKo: 'る(루)에서 마지막 고리가 빠진 열린 숫자 3 모양입니다.',
    kataMnemEn: 'A closed square room (looks like the kanji 口).',
    kataMnemKo: '네 면이 모두 닫힌 사각형 모양입니다 (コ는 왼쪽이 열려 있음).',
    hiraSample: { kana: 'ろく', conventional: '六', romaji: 'roku', en: 'six', ko: '여섯(6)' },
    kataSample: { kana: 'ロボット', romaji: 'robotto', en: 'robot', ko: '로봇' },
  },
  // WA-row & N
  {
    key: 'wa', hira: 'わ', kata: 'ワ', row: 'wa', romaji: 'wa', aliases: ['wa'], soundId: 'snd:wa', hangul: '와',
    hiraConf: ['hira:re', 'hira:ne'], kataConf: ['kata:u', 'kata:fu', 'kata:ku'],
    pronEn: 'Lightly rounded glide "w" + "a" (lips less tightly pursed than English "w").',
    pronKo: '입술을 가볍게 모아 부드럽게 여는 "와" 소리입니다.',
    hiraMnemEn: 'A round swan curving smoothly inward at the bottom (れ kicks out, ね loops).',
    hiraMnemKo: 'れ(레)·ね(네)와 달리 마지막 곡선이 안쪽으로 둥글게 감쌉니다.',
    kataMnemEn: 'Like ウ (u) without the top chimney stroke.',
    kataMnemKo: 'ウ(우)에서 맨 위 짧은 세로획을 뺀 모양입니다.',
    hiraSample: { kana: 'わたし', conventional: '私', romaji: 'watashi', en: 'I / me', ko: '나 / 저' },
    kataSample: { kana: 'ワイン', romaji: 'wain', en: 'wine', ko: '와인' },
  },
  {
    key: 'wo', hira: 'を', kata: 'ヲ', row: 'wa', romaji: 'o', aliases: ['o', 'wo'], soundId: 'snd:o', hangul: '오(조사)',
    hiraConf: ['hira:a', 'hira:o'], kataConf: ['kata:fu', 'kata:ra', 'kata:wa'],
    pronEn: 'Standard contemporary pronunciation is "o" (same sound as お). Type "wo" on keyboards. Almost exclusively used as the direct-object particle.',
    pronKo: '현대 표준 일본어에서는 お와 똑같이 "오"로 발음합니다. 키보드 입력은 "wo"이며 거의 목적격 조사로만 쓰입니다.',
    hiraMnemEn: 'A leaping figure over a curved bowl.',
    hiraMnemKo: '세 획이 얽혀 아래 둥근 곡선을 이루며 목적격 조사로 자주 만납니다.',
    kataMnemEn: 'Two horizontal bars sweeping down—rare in modern text except stylistic/comic uses.',
    kataMnemKo: '두 가로획에서 아래로 휘어지며 현대 일상에서는 드물게 쓰입니다.',
    hiraSample: { kana: 'みずをのむ', conventional: '水を飲む', romaji: 'mizu o nomu', en: 'to drink water', ko: '물을 마시다' },
    kataSample: { kana: 'ヲタク', romaji: 'otaku', en: 'otaku (stylistic spelling)', ko: '오타쿠(표기 예)' },
  },
  {
    key: 'n', hira: 'ん', kata: 'ン', row: 'n', romaji: 'n', aliases: ['n', 'nn', "n'"], soundId: 'snd:n', hangul: '응/받침 ㄴ·ㅁ·ㅇ',
    hiraConf: ['hira:e'], kataConf: ['kata:so', 'kata:shi', 'kata:tsu'],
    pronEn: 'A full independent mora! Realized as [m] before p/b/m, [n] before t/d/n, [ŋ] before k/g, and a nasalized glide before vowels or at word end.',
    pronKo: '독립된 1박(모라)을 차지합니다. 뒤따르는 자음에 따라 ㅁ(p/b/m 앞), ㄴ(t/d/n 앞), ㅇ(k/g 앞·어말)으로 자연스럽게 달라집니다.',
    hiraMnemEn: 'Looks just like a cursive lowercase "h" or "n".',
    hiraMnemKo: '영어 필기체 소문자 h나 n과 닮아 기억하기 쉽습니다.',
    kataMnemEn: 'One flat dot on top-left and a long stroke sweeping UPWARD from bottom-left to top-right (opposite of ソ).',
    kataMnemKo: '짧은 점이 가로로 눕고 긴 획이 왼쪽 아래에서 오른쪽 위로 올라갑니다 (ソ와 방향 반대!).',
    hiraSample: { kana: 'ほん', conventional: '本', romaji: 'hon', en: 'book', ko: '책' },
    kataSample: { kana: 'パン', romaji: 'pan', en: 'bread', ko: '빵' },
  },
];

interface ModSpec {
  key: string;
  baseKey: string;
  hira: string;
  kata: string;
  row: KanaRow;
  romaji: string;
  aliases: string[];
  soundId: string;
  hangul: string;
  markType: 'dakuten' | 'handakuten';
  noteEn: string;
  noteKo: string;
  hiraSample: { kana: string; conventional?: string; romaji: string; en: string; ko: string };
  kataSample: { kana: string; romaji: string; en: string; ko: string };
}

const MODIFIED_SPECS: ModSpec[] = [
  // GA
  { key: 'ga', baseKey: 'ka', hira: 'が', kata: 'ガ', row: 'ga', romaji: 'ga', aliases: ['ga'], soundId: 'snd:ga', hangul: '가(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of か (ka) marked with dakuten (゛).', noteKo: 'か(카)에 탁점(゛)이 붙어 성대가 울리는 유성음 "가"가 됩니다.', hiraSample: { kana: 'がっこう', conventional: '学校', romaji: 'gakkō', en: 'school', ko: '학교' }, kataSample: { kana: 'ガス', romaji: 'gasu', en: 'gas', ko: '가스' } },
  { key: 'gi', baseKey: 'ki', hira: 'ぎ', kata: 'ギ', row: 'ga', romaji: 'gi', aliases: ['gi'], soundId: 'snd:gi', hangul: '기(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of き (ki). Hard "g" as in "give".', noteKo: 'き(키)의 탁음으로 성대를 울리는 "기" 발음입니다.', hiraSample: { kana: 'ぎんこう', conventional: '銀行', romaji: 'ginkō', en: 'bank', ko: '은행' }, kataSample: { kana: 'ギター', romaji: 'gitā', en: 'guitar', ko: '기타' } },
  { key: 'gu', baseKey: 'ku', hira: 'ぐ', kata: 'グ', row: 'ga', romaji: 'gu', aliases: ['gu'], soundId: 'snd:gu', hangul: '구(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of く (ku) with unrounded Japanese "u".', noteKo: 'く(쿠)의 탁음입니다.', hiraSample: { kana: 'ぐあい', conventional: '具合', romaji: 'guai', en: 'condition', ko: '상태/컨디션' }, kataSample: { kana: 'グラス', romaji: 'gurasu', en: 'glass', ko: '유리잔(글라스)' } },
  { key: 'ge', baseKey: 'ke', hira: 'げ', kata: 'ゲ', row: 'ga', romaji: 'ge', aliases: ['ge'], soundId: 'snd:ge', hangul: '게(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of け (ke). Hard "g" as in "get".', noteKo: 'け(케)의 탁음 "게"입니다.', hiraSample: { kana: 'げんき', conventional: '元気', romaji: 'genki', en: 'energetic / well', ko: '건강/기운참' }, kataSample: { kana: 'ゲーム', romaji: 'gēmu', en: 'game', ko: '게임' } },
  { key: 'go', baseKey: 'ko', hira: 'ご', kata: 'ゴ', row: 'ga', romaji: 'go', aliases: ['go'], soundId: 'snd:go', hangul: '고(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of こ (ko).', noteKo: 'こ(코)의 탁음 "고"입니다.', hiraSample: { kana: 'ごはん', conventional: 'ご飯', romaji: 'gohan', en: 'cooked rice / meal', ko: '밥/식사' }, kataSample: { kana: 'ゴミ', romaji: 'gomi', en: 'trash', ko: '쓰레기' } },
  // ZA
  { key: 'za', baseKey: 'sa', hira: 'ざ', kata: 'ザ', row: 'za', romaji: 'za', aliases: ['za'], soundId: 'snd:za', hangul: '자(유성 마찰)', markType: 'dakuten', noteEn: 'Voiced counterpart of さ (sa), sounding like "z" or "dz".', noteKo: 'さ(사)의 탁음으로, 한국어 "자"보다 혀끝의 진동(z)이 살아 있는 소리입니다.', hiraSample: { kana: 'ざっし', conventional: '雑誌', romaji: 'zasshi', en: 'magazine', ko: '잡지' }, kataSample: { kana: 'デザイン', romaji: 'dezain', en: 'design', ko: '디자인' } },
  { key: 'ji', baseKey: 'shi', hira: 'じ', kata: 'ジ', row: 'za', romaji: 'ji', aliases: ['ji', 'zi'], soundId: 'snd:ji', hangul: '지(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of し (shi). Shares contemporary pronunciation with ぢ, though じ is used in the vast majority of words.', noteKo: 'し(시)의 탁음입니다. 현대 표준어에서 ぢ와 발음이 같지만 대부분의 단어에서 じ를 씁니다.', hiraSample: { kana: 'じかん', conventional: '時間', romaji: 'jikan', en: 'time', ko: '시간' }, kataSample: { kana: 'ジュース', romaji: 'jūsu', en: 'juice', ko: '주스' } },
  { key: 'zu', baseKey: 'su', hira: 'ず', kata: 'ズ', row: 'za', romaji: 'zu', aliases: ['zu'], soundId: 'snd:zu', hangul: '즈(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of す (su). Shares contemporary pronunciation with づ; ず is the usual spelling.', noteKo: 'す(스)의 탁음으로, 현대어에서 づ와 발음이 같으며 일반적으로 ず 표기를 씁니다.', hiraSample: { kana: 'ちず', conventional: '地図', romaji: 'chizu', en: 'map', ko: '지도' }, kataSample: { kana: 'チーズ', romaji: 'chīzu', en: 'cheese', ko: '치즈' } },
  { key: 'ze', baseKey: 'se', hira: 'ぜ', kata: 'ゼ', row: 'za', romaji: 'ze', aliases: ['ze'], soundId: 'snd:ze', hangul: '제(유성 마찰)', markType: 'dakuten', noteEn: 'Voiced counterpart of せ (se).', noteKo: 'せ(세)의 탁음으로 성대 울림(z)이 뚜렷한 "제"입니다.', hiraSample: { kana: 'ぜんぶ', conventional: '全部', romaji: 'zenbu', en: 'all / everything', ko: '전부' }, kataSample: { kana: 'ゼロ', romaji: 'zero', en: 'zero', ko: '제로(0)' } },
  { key: 'zo', baseKey: 'so', hira: 'ぞ', kata: 'ゾ', row: 'za', romaji: 'zo', aliases: ['zo'], soundId: 'snd:zo', hangul: '조(유성 마찰)', markType: 'dakuten', noteEn: 'Voiced counterpart of そ (so).', noteKo: 'そ(소)의 탁음으로 진동이 느껴지는 "조"입니다.', hiraSample: { kana: 'かぞく', conventional: '家族', romaji: 'kazoku', en: 'family', ko: '가족' }, kataSample: { kana: 'ゾーン', romaji: 'zōn', en: 'zone', ko: '존(구역)' } },
  // DA
  { key: 'da', baseKey: 'ta', hira: 'だ', kata: 'ダ', row: 'da', romaji: 'da', aliases: ['da'], soundId: 'snd:da', hangul: '다(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of た (ta).', noteKo: 'た(타)의 탁음으로 성대가 울리는 "다"입니다.', hiraSample: { kana: 'だいがく', conventional: '大学', romaji: 'daigaku', en: 'university', ko: '대학교' }, kataSample: { kana: 'ダンス', romaji: 'dansu', en: 'dance', ko: '댄스' } },
  { key: 'di', baseKey: 'chi', hira: 'ぢ', kata: 'ヂ', row: 'da', romaji: 'ji', aliases: ['ji', 'di', 'zi'], soundId: 'snd:ji', hangul: '지(ぢ 표기)', markType: 'dakuten', noteEn: 'Voiced counterpart of ち (chi). Pronounced the same as じ (ji) in modern standard Japanese; appears in specific compound/repeated words like はなぢ (nosebleed) or ちぢむ (shrink). Type "di" on keyboards.', noteKo: 'ち(치)의 탁음입니다. 현대 표준 발음은 じ와 같지만 はなぢ(코피), ちぢむ(줄어들다) 등 특정 단어에 쓰입니다. 키보드 입력은 "di".', hiraSample: { kana: 'ちぢむ', conventional: '縮む', romaji: 'chijimu', en: 'to shrink', ko: '줄어들다' }, kataSample: { kana: 'ヂ', romaji: 'ji', en: 'voiced chi (rare in katakana)', ko: 'チ의 탁음(표기 예)' } },
  { key: 'du', baseKey: 'tsu', hira: 'づ', kata: 'ヅ', row: 'da', romaji: 'zu', aliases: ['zu', 'du', 'dzu'], soundId: 'snd:zu', hangul: '즈(づ 표기)', markType: 'dakuten', noteEn: 'Voiced counterpart of つ (tsu). Pronounced the same as ず (zu) in modern standard Japanese; appears in words like つづく (continue) and みかづき (crescent moon). Type "du" on keyboards.', noteKo: 'つ(쓰)의 탁음입니다. 현대 표준 발음은 ず와 같지만 つづく(계속되다), みかづき(초승달) 등에 쓰입니다. 키보드 입력은 "du".', hiraSample: { kana: 'つづく', conventional: '続く', romaji: 'tsuzuku', en: 'to continue', ko: '계속되다' }, kataSample: { kana: 'カヅ', romaji: 'kazu', en: 'proper name spelling example', ko: '고유명사 표기 예' } },
  { key: 'de', baseKey: 'te', hira: 'で', kata: 'デ', row: 'da', romaji: 'de', aliases: ['de'], soundId: 'snd:de', hangul: '데(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of て (te).', noteKo: 'て(테)의 탁음 "데"입니다.', hiraSample: { kana: 'でんしゃ', conventional: '電車', romaji: 'densha', en: 'train', ko: '전철' }, kataSample: { kana: 'デパート', romaji: 'depāto', en: 'department store', ko: '백화점' } },
  { key: 'do', baseKey: 'to', hira: 'ど', kata: 'ド', row: 'da', romaji: 'do', aliases: ['do'], soundId: 'snd:do', hangul: '도(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of と (to).', noteKo: 'と(토)의 탁음 "도"입니다.', hiraSample: { kana: 'どこ', romaji: 'doko', en: 'where', ko: '어디' }, kataSample: { kana: 'ドア', romaji: 'doa', en: 'door', ko: '문(도어)' } },
  // BA
  { key: 'ba', baseKey: 'ha', hira: 'ば', kata: 'バ', row: 'ba', romaji: 'ba', aliases: ['ba'], soundId: 'snd:ba', hangul: '바(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of は (ha) with dakuten (゛).', noteKo: 'は(하)에 탁점(゛)이 붙어 성대가 울리는 "바"가 됩니다.', hiraSample: { kana: 'かばん', conventional: '鞄', romaji: 'kaban', en: 'bag', ko: '가방' }, kataSample: { kana: 'バス', romaji: 'basu', en: 'bus', ko: '버스' } },
  { key: 'bi', baseKey: 'hi', hira: 'び', kata: 'ビ', row: 'ba', romaji: 'bi', aliases: ['bi'], soundId: 'snd:bi', hangul: '비(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of ひ (hi).', noteKo: 'ひ(히)의 탁음 "비"입니다.', hiraSample: { kana: 'えび', conventional: '海老', romaji: 'ebi', en: 'shrimp', ko: '새우' }, kataSample: { kana: 'ビール', romaji: 'bīru', en: 'beer', ko: '맥주' } },
  { key: 'bu', baseKey: 'fu', hira: 'ぶ', kata: 'ブ', row: 'ba', romaji: 'bu', aliases: ['bu'], soundId: 'snd:bu', hangul: '부(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of ふ (fu).', noteKo: 'ふ(후)의 탁음 "부"입니다.', hiraSample: { kana: 'ぶた', conventional: '豚', romaji: 'buta', en: 'pig', ko: '돼지' }, kataSample: { kana: 'ブログ', romaji: 'burogu', en: 'blog', ko: '블로그' } },
  { key: 'be', baseKey: 'he', hira: 'べ', kata: 'ベ', row: 'ba', romaji: 'be', aliases: ['be'], soundId: 'snd:be', hangul: '베(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of へ (he).', noteKo: 'へ(헤)의 탁음 "베"입니다.', hiraSample: { kana: 'べんとう', conventional: '弁当', romaji: 'bentō', en: 'boxed lunch', ko: '도시락' }, kataSample: { kana: 'ベッド', romaji: 'beddo', en: 'bed', ko: '침대' } },
  { key: 'bo', baseKey: 'ho', hira: 'ぼ', kata: 'ボ', row: 'ba', romaji: 'bo', aliases: ['bo'], soundId: 'snd:bo', hangul: '보(탁음)', markType: 'dakuten', noteEn: 'Voiced counterpart of ほ (ho).', noteKo: 'ほ(호)의 탁음 "보"입니다.', hiraSample: { kana: 'ぼうし', conventional: '帽子', romaji: 'bōshi', en: 'hat', ko: '모자' }, kataSample: { kana: 'ボタン', romaji: 'botan', en: 'button', ko: '버튼(단추)' } },
  // PA (Handakuten)
  { key: 'pa', baseKey: 'ha', hira: 'ぱ', kata: 'パ', row: 'pa', romaji: 'pa', aliases: ['pa'], soundId: 'snd:pa', hangul: '파/빠', markType: 'handakuten', noteEn: 'Handakuten (゜) circle turns the H-row into crisp "p".', noteKo: '반탁점(゜)이 붙어 깔끔한 "파" 발음이 됩니다.', hiraSample: { kana: 'いっぱい', conventional: '一杯', romaji: 'ippai', en: 'full / one cup', ko: '가득/한 잔' }, kataSample: { kana: 'パン', romaji: 'pan', en: 'bread', ko: '빵' } },
  { key: 'pi', baseKey: 'hi', hira: 'ぴ', kata: 'ピ', row: 'pa', romaji: 'pi', aliases: ['pi'], soundId: 'snd:pi', hangul: '피/삐', markType: 'handakuten', noteEn: 'Handakuten (゜) counterpart of ひ (hi).', noteKo: 'ひ(히)에 반탁점(゜)이 붙은 "피"입니다.', hiraSample: { kana: 'えんぴつ', conventional: '鉛筆', romaji: 'enpitsu', en: 'pencil', ko: '연필' }, kataSample: { kana: 'ピザ', romaji: 'piza', en: 'pizza', ko: '피자' } },
  { key: 'pu', baseKey: 'fu', hira: 'ぷ', kata: 'プ', row: 'pa', romaji: 'pu', aliases: ['pu'], soundId: 'snd:pu', hangul: '푸/뿌', markType: 'handakuten', noteEn: 'Handakuten (゜) counterpart of ふ (fu).', noteKo: 'ふ(후)에 반탁점(゜)이 붙은 "푸"입니다.', hiraSample: { kana: 'きっぷ', conventional: '切符', romaji: 'kippu', en: 'ticket', ko: '표(티켓)' }, kataSample: { kana: 'プール', romaji: 'pūru', en: 'swimming pool', ko: '수영장' } },
  { key: 'pe', baseKey: 'he', hira: 'ぺ', kata: 'ペ', row: 'pa', romaji: 'pe', aliases: ['pe'], soundId: 'snd:pe', hangul: '페/뻬', markType: 'handakuten', noteEn: 'Handakuten (゜) counterpart of へ (he).', noteKo: 'へ(헤)에 반탁점(゜)이 붙은 "페"입니다.', hiraSample: { kana: 'ぺこぺこ', romaji: 'pekopeko', en: 'very hungry', ko: '배고픈 모양(꼬르륵)' }, kataSample: { kana: 'ペン', romaji: 'pen', en: 'pen', ko: '펜' } },
  { key: 'po', baseKey: 'ho', hira: 'ぽ', kata: 'ポ', row: 'pa', romaji: 'po', aliases: ['po'], soundId: 'snd:po', hangul: '포/뽀', markType: 'handakuten', noteEn: 'Handakuten (゜) counterpart of ほ (ho).', noteKo: 'ほ(호)에 반탁점(゜)이 붙은 "포"입니다.', hiraSample: { kana: 'さんぽ', conventional: '散歩', romaji: 'sanpo', en: 'walk / stroll', ko: '산책' }, kataSample: { kana: 'ポスト', romaji: 'posuto', en: 'mailbox', ko: '우체통' } },
];

interface YoonSpec {
  key: string;
  baseKey: string;
  smallKey: 'ya' | 'yu' | 'yo';
  hira: string;
  kata: string;
  romaji: string;
  aliases: string[];
  hangul: string;
  hiraSample: { kana: string; conventional?: string; romaji: string; en: string; ko: string };
  kataSample: { kana: string; romaji: string; en: string; ko: string };
}

const YOON_SPECS: YoonSpec[] = [
  { key: 'kya', baseKey: 'ki', smallKey: 'ya', hira: 'きゃ', kata: 'キャ', romaji: 'kya', aliases: ['kya'], hangul: '캬', hiraSample: { kana: 'きゃく', conventional: '客', romaji: 'kyaku', en: 'guest', ko: '손님' }, kataSample: { kana: 'キャンプ', romaji: 'kyanpu', en: 'camping', ko: '캠핑' } },
  { key: 'kyu', baseKey: 'ki', smallKey: 'yu', hira: 'きゅ', kata: 'キュ', romaji: 'kyu', aliases: ['kyu'], hangul: '큐', hiraSample: { kana: 'きゅう', conventional: '九', romaji: 'kyū', en: 'nine', ko: '아홉(9)' }, kataSample: { kana: 'キューブ', romaji: 'kyūbu', en: 'cube', ko: '큐브' } },
  { key: 'kyo', baseKey: 'ki', smallKey: 'yo', hira: 'きょ', kata: 'キョ', romaji: 'kyo', aliases: ['kyo'], hangul: '쿄', hiraSample: { kana: 'きょう', conventional: '今日', romaji: 'kyō', en: 'today', ko: '오늘' }, kataSample: { kana: 'キョロキョロ', romaji: 'kyorokyoro', en: 'looking around', ko: '두리번두리번' } },

  { key: 'gya', baseKey: 'gi', smallKey: 'ya', hira: 'ぎゃ', kata: 'ギャ', romaji: 'gya', aliases: ['gya'], hangul: '갸', hiraSample: { kana: 'ぎゃく', conventional: '逆', romaji: 'gyaku', en: 'reverse / opposite', ko: '반대' }, kataSample: { kana: 'ギャラリー', romaji: 'gyararī', en: 'gallery', ko: '갤러리' } },
  { key: 'gyu', baseKey: 'gi', smallKey: 'yu', hira: 'ぎゅ', kata: 'ギュ', romaji: 'gyu', aliases: ['gyu'], hangul: '규', hiraSample: { kana: 'ぎゅうにゅう', conventional: '牛乳', romaji: 'gyūnyū', en: 'milk', ko: '우유' }, kataSample: { kana: 'レギュラー', romaji: 'regyurā', en: 'regular', ko: '레귤러' } },
  { key: 'gyo', baseKey: 'gi', smallKey: 'yo', hira: 'ぎょ', kata: 'ギョ', romaji: 'gyo', aliases: ['gyo'], hangul: '교', hiraSample: { kana: 'きんぎょ', conventional: '金魚', romaji: 'kingyo', en: 'goldfish', ko: '금붕어' }, kataSample: { kana: 'ギョーザ', romaji: 'gyōza', en: 'gyoza dumplings', ko: '교자 만두' } },

  { key: 'sha', baseKey: 'shi', smallKey: 'ya', hira: 'しゃ', kata: 'シャ', romaji: 'sha', aliases: ['sha', 'sya'], hangul: '샤', hiraSample: { kana: 'しゃしん', conventional: '写真', romaji: 'shashin', en: 'photograph', ko: '사진' }, kataSample: { kana: 'シャワー', romaji: 'shawā', en: 'shower', ko: '샤워' } },
  { key: 'shu', baseKey: 'shi', smallKey: 'yu', hira: 'しゅ', kata: 'シュ', romaji: 'shu', aliases: ['shu', 'syu'], hangul: '슈', hiraSample: { kana: 'しゅみ', conventional: '趣味', romaji: 'shumi', en: 'hobby', ko: '취미' }, kataSample: { kana: 'シューズ', romaji: 'shūzu', en: 'shoes', ko: '슈즈(신발)' } },
  { key: 'sho', baseKey: 'shi', smallKey: 'yo', hira: 'しょ', kata: 'ショ', romaji: 'sho', aliases: ['sho', 'syo'], hangul: '쇼', hiraSample: { kana: 'じしょ', conventional: '辞書', romaji: 'jisho', en: 'dictionary', ko: '사전' }, kataSample: { kana: 'ショップ', romaji: 'shoppu', en: 'shop', ko: '숍(상점)' } },

  { key: 'ja', baseKey: 'ji', smallKey: 'ya', hira: 'じゃ', kata: 'ジャ', romaji: 'ja', aliases: ['ja', 'zya', 'jya'], hangul: '쟈', hiraSample: { kana: 'じゃがいも', romaji: 'jagaimo', en: 'potato', ko: '감자' }, kataSample: { kana: 'ジャケット', romaji: 'jaketto', en: 'jacket', ko: '재킷' } },
  { key: 'ju', baseKey: 'ji', smallKey: 'yu', hira: 'じゅ', kata: 'ジュ', romaji: 'ju', aliases: ['ju', 'zyu', 'jyu'], hangul: '쥬', hiraSample: { kana: 'じゅう', conventional: '十', romaji: 'jū', en: 'ten', ko: '열(10)' }, kataSample: { kana: 'ジュース', romaji: 'jūsu', en: 'juice', ko: '주스' } },
  { key: 'jo', baseKey: 'ji', smallKey: 'yo', hira: 'じょ', kata: 'ジョ', romaji: 'jo', aliases: ['jo', 'zyo', 'jyo'], hangul: '죠', hiraSample: { kana: 'じょうず', conventional: '上手', romaji: 'jōzu', en: 'skillful', ko: '능숙함' }, kataSample: { kana: 'ジョギング', romaji: 'jogingu', en: 'jogging', ko: '조깅' } },

  { key: 'cha', baseKey: 'chi', smallKey: 'ya', hira: 'ちゃ', kata: 'チャ', romaji: 'cha', aliases: ['cha', 'tya', 'cya'], hangul: '챠', hiraSample: { kana: 'おちゃ', conventional: 'お茶', romaji: 'ocha', en: 'tea', ko: '차' }, kataSample: { kana: 'チャンス', romaji: 'chansu', en: 'chance', ko: '찬스(기회)' } },
  { key: 'chu', baseKey: 'chi', smallKey: 'yu', hira: 'ちゅ', kata: 'チュ', romaji: 'chu', aliases: ['chu', 'tyu', 'cyu'], hangul: '츄', hiraSample: { kana: 'ちゅうい', conventional: '注意', romaji: 'chūi', en: 'caution', ko: '주의' }, kataSample: { kana: 'チューブ', romaji: 'chūbu', en: 'tube', ko: '튜브' } },
  { key: 'cho', baseKey: 'chi', smallKey: 'yo', hira: 'ちょ', kata: 'チョ', romaji: 'cho', aliases: ['cho', 'tyo', 'cyo'], hangul: '쵸', hiraSample: { kana: 'ちょっと', romaji: 'chotto', en: 'a little', ko: '조금/잠깐' }, kataSample: { kana: 'チョコ', romaji: 'choko', en: 'chocolate', ko: '초콜릿' } },

  { key: 'nya', baseKey: 'ni', smallKey: 'ya', hira: 'にゃ', kata: 'ニャ', romaji: 'nya', aliases: ['nya'], hangul: '냐', hiraSample: { kana: 'こんにゃく', romaji: 'konnyaku', en: 'konjac', ko: '곤약' }, kataSample: { kana: 'ニャー', romaji: 'nyā', en: 'meow', ko: '야옹' } },
  { key: 'nyu', baseKey: 'ni', smallKey: 'yu', hira: 'にゅ', kata: 'ニュ', romaji: 'nyu', aliases: ['nyu'], hangul: '뉴', hiraSample: { kana: 'にゅうがく', conventional: '入学', romaji: 'nyūgaku', en: 'school admission', ko: '입학' }, kataSample: { kana: 'ニュース', romaji: 'nyūsu', en: 'news', ko: '뉴스' } },
  { key: 'nyo', baseKey: 'ni', smallKey: 'yo', hira: 'にょ', kata: 'ニョ', romaji: 'nyo', aliases: ['nyo'], hangul: '뇨', hiraSample: { kana: 'にょうぼう', conventional: '女房', romaji: 'nyōbō', en: 'wife (colloquial)', ko: '아내' }, kataSample: { kana: 'ニョッキ', romaji: 'nyokki', en: 'gnocchi', ko: '뇨키' } },

  { key: 'hya', baseKey: 'hi', smallKey: 'ya', hira: 'ひゃ', kata: 'ヒャ', romaji: 'hya', aliases: ['hya'], hangul: '햐', hiraSample: { kana: 'ひゃく', conventional: '百', romaji: 'hyaku', en: 'hundred', ko: '백(100)' }, kataSample: { kana: 'ヒャッホー', romaji: 'hyahhō', en: 'yahoo! (cheer)', ko: '야호!' } },
  { key: 'hyu', baseKey: 'hi', smallKey: 'yu', hira: 'ひゅ', kata: 'ヒュ', romaji: 'hyu', aliases: ['hyu'], hangul: '휴', hiraSample: { kana: 'ひゅうが', conventional: '日向', romaji: 'hyūga', en: 'Hyuga (place name)', ko: '휴가(지명)' }, kataSample: { kana: 'ヒューマン', romaji: 'hyūman', en: 'human', ko: '휴먼(인간)' } },
  { key: 'hyo', baseKey: 'hi', smallKey: 'yo', hira: 'ひょ', kata: 'ヒョ', romaji: 'hyo', aliases: ['hyo'], hangul: '효', hiraSample: { kana: 'ひょう', conventional: '表', romaji: 'hyō', en: 'chart / table', ko: '표(도표)' }, kataSample: { kana: 'ヒョウ', romaji: 'hyō', en: 'leopard', ko: '표범' } },

  { key: 'bya', baseKey: 'bi', smallKey: 'ya', hira: 'びゃ', kata: 'ビャ', romaji: 'bya', aliases: ['bya'], hangul: '뱌', hiraSample: { kana: 'さんびゃく', conventional: '三百', romaji: 'sanbyaku', en: 'three hundred', ko: '삼백(300)' }, kataSample: { kana: 'ビャクダン', romaji: 'byakudan', en: 'sandalwood', ko: '백단향' } },
  { key: 'byu', baseKey: 'bi', smallKey: 'yu', hira: 'びゅ', kata: 'ビュ', romaji: 'byu', aliases: ['byu'], hangul: '뷰', hiraSample: { kana: 'びゅうびゅう', romaji: 'byūbyū', en: 'howling wind', ko: '쌩쌩(바람 소리)' }, kataSample: { kana: 'ビュー', romaji: 'byū', en: 'view', ko: '뷰(전망)' } },
  { key: 'byo', baseKey: 'bi', smallKey: 'yo', hira: 'びょ', kata: 'ビョ', romaji: 'byo', aliases: ['byo'], hangul: '뵤', hiraSample: { kana: 'びょういん', conventional: '病院', romaji: 'byōin', en: 'hospital', ko: '병원' }, kataSample: { kana: 'ビョーキ', romaji: 'byōki', en: 'illness (stylistic)', ko: '병(강조 표기)' } },

  { key: 'pya', baseKey: 'pi', smallKey: 'ya', hira: 'ぴゃ', kata: 'ピャ', romaji: 'pya', aliases: ['pya'], hangul: '퍄', hiraSample: { kana: 'ろっぴゃく', conventional: '六百', romaji: 'roppyaku', en: 'six hundred', ko: '육백(600)' }, kataSample: { kana: 'ピャー', romaji: 'pyā', en: 'shrill sound', ko: '삐익(의성어)' } },
  { key: 'pyu', baseKey: 'pi', smallKey: 'yu', hira: 'ぴゅ', kata: 'ピュ', romaji: 'pyu', aliases: ['pyu'], hangul: '퓨', hiraSample: { kana: 'ぴゅうぴゅう', romaji: 'pyūpyū', en: 'whistling wind', ko: '휘익휘익(바람)' }, kataSample: { kana: 'コンピューター', romaji: 'konpyūtā', en: 'computer', ko: '컴퓨터' } },
  { key: 'pyo', baseKey: 'pi', smallKey: 'yo', hira: 'ぴょ', kata: 'ピョ', romaji: 'pyo', aliases: ['pyo'], hangul: '표', hiraSample: { kana: 'はっぴょう', conventional: '発表', romaji: 'happyō', en: 'presentation', ko: '발표' }, kataSample: { kana: 'ピョンピョン', romaji: 'pyonpyon', en: 'hopping', ko: '깡충깡충' } },

  { key: 'mya', baseKey: 'mi', smallKey: 'ya', hira: 'みゃ', kata: 'ミャ', romaji: 'mya', aliases: ['mya'], hangul: '먀', hiraSample: { kana: 'みゃく', conventional: '脈', romaji: 'myaku', en: 'pulse', ko: '맥박' }, kataSample: { kana: 'ミャンマー', romaji: 'myanmā', en: 'Myanmar', ko: '미얀마' } },
  { key: 'myu', baseKey: 'mi', smallKey: 'yu', hira: 'みゅ', kata: 'ミュ', romaji: 'myu', aliases: ['myu'], hangul: '뮤', hiraSample: { kana: 'みゅーじっく', romaji: 'myūjikku', en: 'music (hiragana stylization)', ko: '뮤직' }, kataSample: { kana: 'ミュージアム', romaji: 'myūjiamu', en: 'museum', ko: '뮤지엄(박물관)' } },
  { key: 'myo', baseKey: 'mi', smallKey: 'yo', hira: 'みょ', kata: 'ミョ', romaji: 'myo', aliases: ['myo'], hangul: '묘', hiraSample: { kana: 'みょうじ', conventional: '苗字', romaji: 'myōji', en: 'surname', ko: '성(이름)' }, kataSample: { kana: 'ミョウガ', romaji: 'myōga', en: 'myoga ginger', ko: '양하(식물)' } },

  { key: 'rya', baseKey: 'ri', smallKey: 'ya', hira: 'りゃ', kata: 'リャ', romaji: 'rya', aliases: ['rya'], hangul: '랴', hiraSample: { kana: 'りゃくご', conventional: '略語', romaji: 'ryakugo', en: 'abbreviation', ko: '약어' }, kataSample: { kana: 'リャマ', romaji: 'ryama', en: 'llama', ko: '라마' } },
  { key: 'ryu', baseKey: 'ri', smallKey: 'yu', hira: 'りゅ', kata: 'リュ', romaji: 'ryu', aliases: ['ryu'], hangul: '류', hiraSample: { kana: 'りゅうがく', conventional: '留学', romaji: 'ryūgaku', en: 'studying abroad', ko: '유학' }, kataSample: { kana: 'リュック', romaji: 'ryukku', en: 'backpack', ko: '백팩(배낭)' } },
  { key: 'ryo', baseKey: 'ri', smallKey: 'yo', hira: 'りょ', kata: 'リョ', romaji: 'ryo', aliases: ['ryo'], hangul: '료', hiraSample: { kana: 'りょこう', conventional: '旅行', romaji: 'ryokō', en: 'travel', ko: '여행' }, kataSample: { kana: 'リョコウ', romaji: 'ryokō', en: 'travel (katakana emphasis)', ko: '여행(강조)' } },
];

const BASIC_AND_MODIFIED_LIST: KanaIdentity[] = [
  ...BASIC_SPECS.map((s): KanaIdentity => {
    const de = BASIC_KANA_DE[s.key];
    return {
      id: `hira:${s.key}`,
      char: s.hira,
      script: 'hiragana',
      category: 'basic_hiragana',
      row: s.row,
      romaji: s.romaji,
      aliases: s.aliases,
      hangulCue: s.hangul,
      soundId: s.soundId,
      counterpartId: `kata:${s.key}`,
      moraCount: 1,
      isCore: true,
      confusedWith: s.hiraConf,
      variantNote: s.variantEn ? { en: s.variantEn, ko: s.variantKo!, de: de?.variantDe } : undefined,
      pronunciationNote: { en: s.pronEn, ko: s.pronKo, de: de?.pronDe },
      mnemonic: { en: s.hiraMnemEn, ko: s.hiraMnemKo, de: de?.hiraMnemDe },
      sampleWord: {
        kana: s.hiraSample.kana,
        conventional: s.hiraSample.conventional,
        romaji: s.hiraSample.romaji,
        meaning: { en: s.hiraSample.en, ko: s.hiraSample.ko, de: de?.hiraSampleDe },
      },
    };
  }),
  ...BASIC_SPECS.map((s): KanaIdentity => {
    const de = BASIC_KANA_DE[s.key];
    return {
      id: `kata:${s.key}`,
      char: s.kata,
      script: 'katakana',
      category: 'basic_katakana',
      row: s.row,
      romaji: s.romaji,
      aliases: s.aliases,
      hangulCue: s.hangul,
      soundId: s.soundId,
      counterpartId: `hira:${s.key}`,
      moraCount: 1,
      isCore: true,
      confusedWith: s.kataConf,
      pronunciationNote: { en: s.pronEn, ko: s.pronKo, de: de?.pronDe },
      mnemonic: { en: s.kataMnemEn, ko: s.kataMnemKo, de: de?.kataMnemDe },
      sampleWord: {
        kana: s.kataSample.kana,
        romaji: s.kataSample.romaji,
        meaning: { en: s.kataSample.en, ko: s.kataSample.ko, de: de?.kataSampleDe },
      },
    };
  }),
  ...MODIFIED_SPECS.map((s): KanaIdentity => {
    const de = MODIFIED_KANA_DE[s.key];
    const baseChar = BASIC_SPECS.find((b) => b.key === s.baseKey)?.hira ?? '';
    return {
      id: `hira:${s.key}`,
      char: s.hira,
      script: 'hiragana',
      category: 'modified_hiragana',
      row: s.row,
      romaji: s.romaji,
      aliases: s.aliases,
      hangulCue: s.hangul,
      soundId: s.soundId,
      counterpartId: `kata:${s.key}`,
      baseId: `hira:${s.baseKey}`,
      moraCount: 1,
      isCore: true,
      confusedWith: [`hira:${s.baseKey}`, ...(s.key === 'ji' ? ['hira:di'] : s.key === 'di' ? ['hira:ji'] : s.key === 'zu' ? ['hira:du'] : s.key === 'du' ? ['hira:zu'] : [])],
      pronunciationNote: { en: s.noteEn, ko: s.noteKo, de: de?.noteDe },
      mnemonic: {
        en: `${s.markType === 'dakuten' ? 'Dakuten (゛)' : 'Handakuten (゜)'} added to ${baseChar}.`,
        ko: `${baseChar}에 ${s.markType === 'dakuten' ? '탁점(゛)' : '반탁점(゜)'}을 붙인 글자입니다.`,
        de: `${s.markType === 'dakuten' ? 'Dakuten (゛)' : 'Handakuten (゜)'} auf ${baseChar}.`,
      },
      sampleWord: {
        kana: s.hiraSample.kana,
        conventional: s.hiraSample.conventional,
        romaji: s.hiraSample.romaji,
        meaning: { en: s.hiraSample.en, ko: s.hiraSample.ko, de: de?.hiraSampleDe },
      },
    };
  }),
  ...MODIFIED_SPECS.map((s): KanaIdentity => {
    const de = MODIFIED_KANA_DE[s.key];
    const baseChar = BASIC_SPECS.find((b) => b.key === s.baseKey)?.kata ?? '';
    return {
      id: `kata:${s.key}`,
      char: s.kata,
      script: 'katakana',
      category: 'modified_katakana',
      row: s.row,
      romaji: s.romaji,
      aliases: s.aliases,
      hangulCue: s.hangul,
      soundId: s.soundId,
      counterpartId: `hira:${s.key}`,
      baseId: `kata:${s.baseKey}`,
      moraCount: 1,
      isCore: true,
      confusedWith: [`kata:${s.baseKey}`, ...(s.key === 'ji' ? ['kata:di'] : s.key === 'di' ? ['kata:ji'] : s.key === 'zu' ? ['kata:du'] : s.key === 'du' ? ['kata:zu'] : [])],
      pronunciationNote: { en: s.noteEn, ko: s.noteKo, de: de?.noteDe },
      mnemonic: {
        en: `${s.markType === 'dakuten' ? 'Dakuten (゛)' : 'Handakuten (゜)'} added to ${baseChar}.`,
        ko: `${baseChar}에 ${s.markType === 'dakuten' ? '탁점(゛)' : '반탁점(゜)'}을 붙인 글자입니다.`,
        de: `${s.markType === 'dakuten' ? 'Dakuten (゛)' : 'Handakuten (゜)'} auf ${baseChar}.`,
      },
      sampleWord: {
        kana: s.kataSample.kana,
        romaji: s.kataSample.romaji,
        meaning: { en: s.kataSample.en, ko: s.kataSample.ko, de: de?.kataSampleDe },
      },
    };
  }),
];

const YOON_LIST: KanaIdentity[] = [
  ...YOON_SPECS.map((s): KanaIdentity => {
    const fullY = s.smallKey === 'ya' ? 'や' : s.smallKey === 'yu' ? 'ゆ' : 'よ';
    return {
      id: `hira:${s.key}`,
      char: s.hira,
      script: 'hiragana',
      category: 'yoon_hiragana',
      row: 'yoon',
      romaji: s.romaji,
      aliases: s.aliases,
      hangulCue: s.hangul,
      soundId: `snd:${s.key}`,
      counterpartId: `kata:${s.key}`,
      constituentIds: [`hira:${s.baseKey}`, `small:hira:${s.smallKey}`],
      moraCount: 1,
      isCore: true,
      confusedWith: [`hira:${s.baseKey}`],
      pronunciationNote: {
        en: `Single-mora palatalized combination of ${s.hira[0]} + small ${s.hira[1]}. Pronounced smoothly in 1 beat, unlike full-sized ${s.hira[0]}${fullY} (2 beats).`,
        ko: `${s.hira[0]}와 작은 ${s.hira[1]}가 합쳐져 1박(1모라)으로 발음되는 요음입니다. 큰 글자(${s.hira[0]}${fullY}, 2박)와 구분하세요.`,
        de: `Einmorige Yōon-Verbindung aus ${s.hira[0]} + kleinem ${s.hira[1]}. Wird flüssig in 1 Takt gesprochen – anders als das große ${s.hira[0]}${fullY} (2 Takte).`,
      },
      mnemonic: {
        en: `Blend ${s.baseKey} + ${s.smallKey} smoothly into one beat: ${s.romaji}.`,
        ko: `${s.hira[0]}와 작은 ${s.hira[1]}를 한 박자로 부드럽게 합쳐 "${s.hangul}"로 읽습니다.`,
        de: `Verschmilz ${s.baseKey} + ${s.smallKey} fließend zu einem Takt: ${s.romaji}.`,
      },
      sampleWord: {
        kana: s.hiraSample.kana,
        conventional: s.hiraSample.conventional,
        romaji: s.hiraSample.romaji,
        meaning: { en: s.hiraSample.en, ko: s.hiraSample.ko, de: YOON_SAMPLES_DE[s.key]?.hiraDe },
      },
    };
  }),
  ...YOON_SPECS.map((s): KanaIdentity => ({
    id: `kata:${s.key}`,
    char: s.kata,
    script: 'katakana',
    category: 'yoon_katakana',
    row: 'yoon',
    romaji: s.romaji,
    aliases: s.aliases,
    hangulCue: s.hangul,
    soundId: `snd:${s.key}`,
    counterpartId: `hira:${s.key}`,
    constituentIds: [`kata:${s.baseKey}`, `small:kata:${s.smallKey}`],
    moraCount: 1,
    isCore: true,
    confusedWith: [`kata:${s.baseKey}`],
    pronunciationNote: {
      en: `Single-mora katakana yōon combining ${s.kata[0]} + small ${s.kata[1]} in one beat.`,
      ko: `${s.kata[0]}와 작은 ${s.kata[1]}가 합쳐져 1박으로 발음되는 가타카나 요음입니다.`,
      de: `Einmoriges Katakana-Yōon aus ${s.kata[0]} + kleinem ${s.kata[1]} in einem Takt.`,
    },
    mnemonic: {
      en: `Katakana counterpart of ${s.hira} (${s.romaji}).`,
      ko: `히라가나 ${s.hira}에 대응하는 가타카나 요음입니다.`,
      de: `Katakana-Gegenstück zu ${s.hira} (${s.romaji}).`,
    },
    sampleWord: {
      kana: s.kataSample.kana,
      romaji: s.kataSample.romaji,
      meaning: { en: s.kataSample.en, ko: s.kataSample.ko, de: YOON_SAMPLES_DE[s.key]?.kataDe },
    },
  })),
];

const SMALL_KANA_LIST: KanaIdentity[] = [
  {
    id: 'small:hira:tsu', char: 'っ', script: 'hiragana', category: 'small_kana', row: 'small',
    romaji: '(geminate)', aliases: ['xtu', 'ltsu', 'sokuon'], hangulCue: '촉음(받침 1박)', soundId: 'snd:sokuon',
    counterpartId: 'small:kata:tsu', baseId: 'hira:tsu', moraCount: 1, isCore: false, confusedWith: ['hira:tsu'],
    pronunciationNote: {
      en: 'Sokuon (small tsu): NOT pronounced "tsu"! It holds the following consonant for one full mora (e.g. きって ki-t-te = 3 morae).',
      ko: '촉음(작은 っ): "쓰"라고 읽지 않고 뒤따르는 자음을 한 박자 길게 막아 발음합니다 (예: きって = 3모라).',
    },
    mnemonic: { en: 'Small pause / doubled consonant beat.', ko: '뒤 자음을 한 박자 눌러 주는 작은 っ.' },
    sampleWord: { kana: 'きって', conventional: '切手', romaji: 'kitte', meaning: { en: 'postage stamp', ko: '우표' } },
  },
  {
    id: 'small:kata:tsu', char: 'ッ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '(geminate)', aliases: ['xtu', 'ltsu', 'sokuon'], hangulCue: '촉음(받침 1박)', soundId: 'snd:sokuon',
    counterpartId: 'small:hira:tsu', baseId: 'kata:tsu', moraCount: 1, isCore: false, confusedWith: ['kata:tsu'],
    pronunciationNote: {
      en: 'Katakana sokuon: doubles the following consonant for one full mora (e.g. カップ ka-p-pu = 3 morae).',
      ko: '가타카나 촉음: 뒤 자음을 한 박자 길게 유지합니다 (예: カップ = 3모라).',
    },
    mnemonic: { en: 'Small ツ creates a crisp consonant hold.', ko: '작은 ツ가 뒤 자음의 길이를 1박 늘립니다.' },
    sampleWord: { kana: 'カップ', romaji: 'kappu', meaning: { en: 'cup', ko: '컵' } },
  },
  {
    id: 'small:hira:ya', char: 'ゃ', script: 'hiragana', category: 'small_kana', row: 'small',
    romaji: '-ya', aliases: ['xya', 'lya'], hangulCue: '작은 ゃ', soundId: 'snd:small_ya',
    counterpartId: 'small:kata:ya', baseId: 'hira:ya', moraCount: 0, isCore: false, confusedWith: ['hira:ya'],
    pronunciationNote: { en: 'Combines with i-row kana to form single-mora yōon (きゃ, しゃ, ちゃ…).', ko: 'い단 글자 뒤에 붙어 1모라 요음(きゃ, しゃ 등)을 만듭니다.' },
    mnemonic: { en: 'Shrinks to fuse with the previous i-column kana.', ko: '앞선 い단 글자와 합쳐져 한 박자가 됩니다.' },
  },
  {
    id: 'small:hira:yu', char: 'ゅ', script: 'hiragana', category: 'small_kana', row: 'small',
    romaji: '-yu', aliases: ['xyu', 'lyu'], hangulCue: '작은 ゅ', soundId: 'snd:small_yu',
    counterpartId: 'small:kata:yu', baseId: 'hira:yu', moraCount: 0, isCore: false, confusedWith: ['hira:yu'],
    pronunciationNote: { en: 'Combines with i-row kana to form single-mora yōon (きゅ, しゅ, ちゅ…).', ko: 'い단 글자 뒤에 붙어 1모라 요음(きゅ, しゅ 등)을 만듭니다.' },
    mnemonic: { en: 'Shrinks to fuse with the previous i-column kana.', ko: '앞선 い단 글자와 합쳐져 한 박자가 됩니다.' },
  },
  {
    id: 'small:hira:yo', char: 'ょ', script: 'hiragana', category: 'small_kana', row: 'small',
    romaji: '-yo', aliases: ['xyo', 'lyo'], hangulCue: '작은 ょ', soundId: 'snd:small_yo',
    counterpartId: 'small:kata:yo', baseId: 'hira:yo', moraCount: 0, isCore: false, confusedWith: ['hira:yo'],
    pronunciationNote: { en: 'Combines with i-row kana to form single-mora yōon (きょ, しょ, ちょ…).', ko: 'い단 글자 뒤에 붙어 1모라 요음(きょ, しょ 등)을 만듭니다.' },
    mnemonic: { en: 'Shrinks to fuse with the previous i-column kana.', ko: '앞선 い단 글자와 합쳐져 한 박자가 됩니다.' },
  },
  {
    id: 'small:kata:ya', char: 'ャ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-ya', aliases: ['xya', 'lya'], hangulCue: '작은 ャ', soundId: 'snd:small_ya',
    counterpartId: 'small:hira:ya', baseId: 'kata:ya', moraCount: 0, isCore: false, confusedWith: ['kata:ya'],
    pronunciationNote: { en: 'Forms katakana yōon combinations (キャ, シャ, チャ…).', ko: '가타카나 요음(キャ, シャ 등)을 만드는 작은 ャ입니다.' },
    mnemonic: { en: 'Small katakana ヤ.', ko: '작은 가타카나 ヤ.' },
  },
  {
    id: 'small:kata:yu', char: 'ュ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-yu', aliases: ['xyu', 'lyu'], hangulCue: '작은 ュ', soundId: 'snd:small_yu',
    counterpartId: 'small:hira:yu', baseId: 'kata:yu', moraCount: 0, isCore: false, confusedWith: ['kata:yu'],
    pronunciationNote: { en: 'Forms katakana yōon combinations (キュ, シュ, ニュ…).', ko: '가타카나 요음(キュ, シュ 등)을 만드는 작은 ュ입니다.' },
    mnemonic: { en: 'Small katakana ユ.', ko: '작은 가타카나 ユ.' },
  },
  {
    id: 'small:kata:yo', char: 'ョ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-yo', aliases: ['xyo', 'lyo'], hangulCue: '작은 ョ', soundId: 'snd:small_yo',
    counterpartId: 'small:hira:yo', baseId: 'kata:yo', moraCount: 0, isCore: false, confusedWith: ['kata:yo'],
    pronunciationNote: { en: 'Forms katakana yōon combinations (キョ, ショ, チョ…).', ko: '가타카나 요음(キョ, ショ 등)을 만드는 작은 ョ입니다.' },
    mnemonic: { en: 'Small katakana ヨ.', ko: '작은 가타카나 ヨ.' },
  },
  {
    id: 'small:kata:a', char: 'ァ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-a', aliases: ['xa', 'la'], hangulCue: '작은 ァ', soundId: 'snd:small_a',
    baseId: 'kata:a', moraCount: 0, isCore: false, confusedWith: ['kata:a'],
    pronunciationNote: { en: 'Used in extended katakana combinations such as ファ, ヴァ, ツァ.', ko: '외래어 확장 가타카나(ファ, ヴァ, ツァ)에 쓰입니다.' },
    mnemonic: { en: 'Small vowel ァ for modern loanwords.', ko: '외래어 표기용 작은 모음 ァ.' },
  },
  {
    id: 'small:kata:i', char: 'ィ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-i', aliases: ['xi', 'li'], hangulCue: '작은 ィ', soundId: 'snd:small_i',
    baseId: 'kata:i', moraCount: 0, isCore: false, confusedWith: ['kata:i'],
    pronunciationNote: { en: 'Used in extended katakana such as ティ, ディ, フィ, ウィ, ヴィ.', ko: 'ティ, ディ, フィ, ウィ, ヴィ 등 외래어 조합에 쓰입니다.' },
    mnemonic: { en: 'Small vowel ィ for modern loanwords.', ko: '외래어 표기용 작은 모음 ィ.' },
  },
  {
    id: 'small:kata:u', char: 'ゥ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-u', aliases: ['xu', 'lu'], hangulCue: '작은 ゥ', soundId: 'snd:small_u',
    baseId: 'kata:u', moraCount: 0, isCore: false, confusedWith: ['kata:u'],
    pronunciationNote: { en: 'Used in extended katakana such as トゥ, ドゥ.', ko: 'トゥ, ドゥ 같은 외래어 조합에 쓰입니다.' },
    mnemonic: { en: 'Small vowel ゥ for modern loanwords.', ko: '외래어 표기용 작은 모음 ゥ.' },
  },
  {
    id: 'small:kata:e', char: 'ェ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-e', aliases: ['xe', 'le'], hangulCue: '작은 ェ', soundId: 'snd:small_e',
    baseId: 'kata:e', moraCount: 0, isCore: false, confusedWith: ['kata:e'],
    pronunciationNote: { en: 'Used in extended katakana such as シェ, ジェ, チェ, フェ, ウェ.', ko: 'シェ, ジェ, チェ, フェ, ウェ 등 외래어 조합에 쓰입니다.' },
    mnemonic: { en: 'Small vowel ェ for modern loanwords.', ko: '외래어 표기용 작은 모음 ェ.' },
  },
  {
    id: 'small:kata:o', char: 'ォ', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '-o', aliases: ['xo', 'lo'], hangulCue: '작은 ォ', soundId: 'snd:small_o',
    baseId: 'kata:o', moraCount: 0, isCore: false, confusedWith: ['kata:o'],
    pronunciationNote: { en: 'Used in extended katakana such as フォ, ウォ, ヴォ.', ko: 'フォ, ウォ, ヴォ 등 외래어 조합에 쓰입니다.' },
    mnemonic: { en: 'Small vowel ォ for modern loanwords.', ko: '외래어 표기용 작은 모음 ォ.' },
  },
  {
    id: 'mark:choonpu', char: 'ー', script: 'katakana', category: 'small_kana', row: 'small',
    romaji: '(long vowel)', aliases: ['-'], hangulCue: '장음 기호(1박)', soundId: 'snd:choonpu',
    moraCount: 1, isCore: false, confusedWith: [],
    pronunciationNote: {
      en: 'Chōonpu (prolonged sound mark): extends the previous vowel by one full mora (e.g. コーヒー kōhī = 4 morae). Vertical in vertical writing.',
      ko: '장음 기호(ー): 앞 모음을 정확히 1박자 더 길게 늘입니다 (예: コーヒー = 4모라). 세로쓰기에서는 세로로 씁니다.',
    },
    mnemonic: { en: 'A long dash stretches the vowel by one beat.', ko: '긴 선이 앞 모음을 한 박자 늘려 줍니다.' },
    sampleWord: { kana: 'コーヒー', romaji: 'kōhī', meaning: { en: 'coffee', ko: '커피' } },
  },
];

interface ExtSpec {
  key: string;
  char: string;
  romaji: string;
  aliases: string[];
  hangul: string;
  tier: 'extended_katakana_essential' | 'extended_katakana_common' | 'extended_katakana_specialized';
  constituents: string[];
  sample: { kana: string; romaji: string; en: string; ko: string };
  noteEn: string;
  noteKo: string;
}

const EXTENDED_KATAKANA_SPECS: ExtSpec[] = [
  // Essential (14) — highest frequency in everyday Japanese signage, menus, tech & loanwords (Agency for Cultural Affairs Table 1)
  { key: 'fa', char: 'ファ', romaji: 'fa', aliases: ['fa'], hangul: '파(양입술 f)', tier: 'extended_katakana_essential', constituents: ['kata:fu', 'small:kata:a'], sample: { kana: 'ファッション', romaji: 'fasshon', en: 'fashion', ko: '패션' }, noteEn: 'Bilabial f + a. Very common in modern loanwords (ソファ, ファン, ファイル).', noteKo: 'フ + 작은 ァ 조합. 소파(ソファ), 팬(ファン), 파일(ファイル) 등에 매우 자주 쓰입니다.' },
  { key: 'fi', char: 'フィ', romaji: 'fi', aliases: ['fi'], hangul: '피(양입술 f)', tier: 'extended_katakana_essential', constituents: ['kata:fu', 'small:kata:i'], sample: { kana: 'フィルム', romaji: 'firumu', en: 'film', ko: '필름' }, noteEn: 'Bilabial f + i. Appears in フィルム, コーヒーフィルター, フィッシュ.', noteKo: 'フ + 작은 ィ 조합. 필름(フィルム), 필터(フィルター) 등에 쓰입니다.' },
  { key: 'fe', char: 'フェ', romaji: 'fe', aliases: ['fe'], hangul: '페(양입술 f)', tier: 'extended_katakana_essential', constituents: ['kata:fu', 'small:kata:e'], sample: { kana: 'カフェ', romaji: 'kafe', en: 'cafe', ko: '카페' }, noteEn: 'Bilabial f + e. Essential on menus and signs (カフェ, フェリー, カフェラテ).', noteKo: 'フ + 작은 ェ 조합. 카페(カフェ), 페리(フェリー) 등 일상 표지판에 필수입니다.' },
  { key: 'fo', char: 'フォ', romaji: 'fo', aliases: ['fo'], hangul: '포(양입술 f)', tier: 'extended_katakana_essential', constituents: ['kata:fu', 'small:kata:o'], sample: { kana: 'フォーク', romaji: 'fōku', en: 'fork', ko: '포크' }, noteEn: 'Bilabial f + o. Very common (フォーク, フォト, スマートフォン).', noteKo: 'フ + 작은 ォ 조합. 포크(フォーク), 스마트폰(スマートフォン) 등에 널리 쓰입니다.' },
  { key: 'ti', char: 'ティ', romaji: 'ti', aliases: ['ti', 'thi'], hangul: '티', tier: 'extended_katakana_essential', constituents: ['kata:te', 'small:kata:i'], sample: { kana: 'パーティー', romaji: 'pātī', en: 'party', ko: '파티' }, noteEn: 'Allows "ti" without shifting to "chi". Very common (パーティー, ティー, ティッシュ).', noteKo: 'チ(치)가 아닌 "티" 소리를 표기합니다 (パーティー, ティッシュ, ミルクティー).' },
  { key: 'di', char: 'ディ', romaji: 'di', aliases: ['di', 'dhi'], hangul: '디', tier: 'extended_katakana_essential', constituents: ['kata:de', 'small:kata:i'], sample: { kana: 'ディナー', romaji: 'dinā', en: 'dinner', ko: '디너(저녁)' }, noteEn: 'Voiced "di" sound in loanwords (ディナー, メディア, ディスカウント).', noteKo: 'デ + 작은 ィ로 "디"를 표기합니다 (ディナー, メディア, キャンディ).' },
  { key: 'wi', char: 'ウィ', romaji: 'wi', aliases: ['wi'], hangul: '위', tier: 'extended_katakana_essential', constituents: ['kata:u', 'small:kata:i'], sample: { kana: 'ウィンドウ', romaji: 'windō', en: 'window', ko: '윈도우(창)' }, noteEn: 'Used for "wi" in loanwords (ウィルス/ウイルス, ウィンドウ, ハロウィン).', noteKo: 'ウ + 작은 ィ로 "위"를 표기합니다 (ウィンドウ, ハロウィン, ウィスキー).' },
  { key: 'we', char: 'ウェ', romaji: 'we', aliases: ['we'], hangul: '웨', tier: 'extended_katakana_essential', constituents: ['kata:u', 'small:kata:e'], sample: { kana: 'ウェブ', romaji: 'webu', en: 'web', ko: '웹' }, noteEn: 'Used for "we" in modern tech & hospitality (ウェブ, ウェディング, ウェルカム).', noteKo: 'ウ + 작은 ェ로 "웨"를 표기합니다 (ウェブ, ウェディング).' },
  { key: 'wo', char: 'ウォ', romaji: 'wo', aliases: ['wo', 'who'], hangul: '워', tier: 'extended_katakana_essential', constituents: ['kata:u', 'small:kata:o'], sample: { kana: 'ウォーター', romaji: 'wōtā', en: 'water', ko: '워터(물)' }, noteEn: 'Used for "wo/wa" in loanwords (ウォーター, ウォーキング, ウォレット).', noteKo: 'ウ + 작은 ォ로 "워"를 표기합니다 (ウォーター, ウォーキング).' },
  { key: 'she', char: 'シェ', romaji: 'she', aliases: ['she', 'sye'], hangul: '셰', tier: 'extended_katakana_essential', constituents: ['kata:shi', 'small:kata:e'], sample: { kana: 'シェフ', romaji: 'shefu', en: 'chef', ko: '셰프' }, noteEn: 'Very common in food & daily life (シェフ, シェア, シェイク).', noteKo: 'シ + 작은 ェ로 "셰"를 표기합니다 (シェフ, シェア하우스).' },
  { key: 'je', char: 'ジェ', romaji: 'je', aliases: ['je', 'jye', 'zye'], hangul: '제/졔', tier: 'extended_katakana_essential', constituents: ['kata:ji', 'small:kata:e'], sample: { kana: 'ジェット', romaji: 'jetto', en: 'jet', ko: '제트기' }, noteEn: 'Used for "je" in loanwords (ジェット, プロジェクト, ジェラート).', noteKo: 'ジ + 작은 ェ로 "제"를 표기합니다 (プロジェクト, ジェラート).' },
  { key: 'che', char: 'チェ', romaji: 'che', aliases: ['che', 'tye'], hangul: '체', tier: 'extended_katakana_essential', constituents: ['kata:chi', 'small:kata:e'], sample: { kana: 'チェック', romaji: 'chekku', en: 'check', ko: '체크' }, noteEn: 'Essential in hotels, menus, and tech (チェックイン, チェリー, チェーン).', noteKo: 'チ + 작은 ェ로 "체"를 표기합니다 (チェックイン, チェリー).' },
  { key: 'va', char: 'ヴァ', romaji: 'va', aliases: ['va', 'ba'], hangul: '바/봔(ヴ 표기)', tier: 'extended_katakana_essential', constituents: ['kata:ext:vu', 'small:kata:a'], sample: { kana: 'ヴァイオリン', romaji: 'vaiorin', en: 'violin (also バイオリン)', ko: '바이올린' }, noteEn: 'Represents foreign "va". Many Japanese speakers pronounce ヴァ identically to バ (ba), and both spellings coexist.', noteKo: '외래어 v음을 나타내는 표기입니다. 많은 일본어 화자가 バ(바)와 동일하게 발음하며 두 표기가 공존합니다.' },
  { key: 'vi', char: 'ヴィ', romaji: 'vi', aliases: ['vi', 'bi'], hangul: '비(ヴ 표기)', tier: 'extended_katakana_essential', constituents: ['kata:ext:vu', 'small:kata:i'], sample: { kana: 'ヴィーガン', romaji: 'vīgan', en: 'vegan', ko: '비건' }, noteEn: 'Represents foreign "vi" (ヴィーガン, ヴィラ). Often pronounced like ビ (bi).', noteKo: 'ヴ + 작은 ィ. 비건(ヴィーガン), 빌라(ヴィラ) 등에 쓰이며 ビ처럼 발음되기도 합니다.' },
  // Common (10)
  { key: 'tu', char: 'トゥ', romaji: 'tu', aliases: ['tu', 'twu'], hangul: '투', tier: 'extended_katakana_common', constituents: ['kata:to', 'small:kata:u'], sample: { kana: 'トゥデイ', romaji: 'tudei', en: 'today (loanword)', ko: '투데이' }, noteEn: 'Represents "tu/to" without shifting to "tsu".', noteKo: 'ツ(쓰) 대신 "투" 음을 표기합니다.' },
  { key: 'du', char: 'ドゥ', romaji: 'du', aliases: ['du', 'dwu'], hangul: '두', tier: 'extended_katakana_common', constituents: ['kata:do', 'small:kata:u'], sample: { kana: 'ドゥー', romaji: 'dū', en: 'do (loanword)', ko: '두(외래어)' }, noteEn: 'Voiced counterpart of トゥ (e.g. ウィンドウ, フォンデュ variant).', noteKo: 'ド + 작은 ゥ 조합으로 "두"를 표기합니다.' },
  { key: 'tsa', char: 'ツァ', romaji: 'tsa', aliases: ['tsa'], hangul: '차/짜(ts+a)', tier: 'extended_katakana_common', constituents: ['kata:tsu', 'small:kata:a'], sample: { kana: 'モーツァルト', romaji: 'mōtsaruto', en: 'Mozart', ko: '모차르트' }, noteEn: 'Common in European names and terms (モーツァルト, ピッツァ).', noteKo: '유럽어 기원 단어·인명에 쓰입니다 (モーツァルト, ピッツァ).' },
  { key: 'tsi', char: 'ツィ', romaji: 'tsi', aliases: ['tsi'], hangul: '치/찌(ts+i)', tier: 'extended_katakana_common', constituents: ['kata:tsu', 'small:kata:i'], sample: { kana: 'ツィッター', romaji: 'tsittā', en: 'zither / proper nouns', ko: '외래 고유명사 표기' }, noteEn: 'Used in specialized foreign words and names.', noteKo: '특정 외래어·인명에 사용됩니다.' },
  { key: 'tse', char: 'ツェ', romaji: 'tse', aliases: ['tse'], hangul: '체/쩨(ts+e)', tier: 'extended_katakana_common', constituents: ['kata:tsu', 'small:kata:e'], sample: { kana: 'ツェッペリン', romaji: 'tsepperin', en: 'Zeppelin', ko: '제플린' }, noteEn: 'Appears in German/Italian/Slavic loanwords and names.', noteKo: '독일어·이탈리아어 등 외래어 표기에 쓰입니다.' },
  { key: 'tso', char: 'ツォ', romaji: 'tso', aliases: ['tso'], hangul: '초/쪼(ts+o)', tier: 'extended_katakana_common', constituents: ['kata:tsu', 'small:kata:o'], sample: { kana: 'カンツォーネ', romaji: 'kantsōne', en: 'canzone', ko: '칸초네' }, noteEn: 'Appears in Italian musical and culinary terms (カンツォーネ).', noteKo: '이탈리아어 음악·음식 용어에 등장합니다.' },
  { key: 'vu', char: 'ヴ', romaji: 'vu', aliases: ['vu', 'bu'], hangul: '부(v 표기)', tier: 'extended_katakana_common', constituents: ['kata:u'], sample: { kana: 'ヴイ', romaji: 'vui', en: 'letter V', ko: '알파벳 V' }, noteEn: 'ウ with dakuten. Listed in Table 2 of Agency for Cultural Affairs foreign-word guidance; often pronounced like ブ.', noteKo: 'ウ에 탁점을 붙인 외래어 v 표기. 실제 발음은 ブ와 같게 나는 경우가 많습니다.' },
  { key: 've', char: 'ヴェ', romaji: 've', aliases: ['ve', 'be'], hangul: '베(v 표기)', tier: 'extended_katakana_common', constituents: ['kata:ext:vu', 'small:kata:e'], sample: { kana: 'ヴェネツィア', romaji: 'venetsia', en: 'Venice', ko: '베네치아' }, noteEn: 'Foreign "ve" spelling (also often written ベ).', noteKo: '외래어 ve 표기(ベ로 쓰기도 합니다).' },
  { key: 'vo', char: 'ヴォ', romaji: 'vo', aliases: ['vo', 'bo'], hangul: '보(v 표기)', tier: 'extended_katakana_common', constituents: ['kata:ext:vu', 'small:kata:o'], sample: { kana: 'ヴォーカル', romaji: 'vōkaru', en: 'vocal (also ボーカル)', ko: '보컬' }, noteEn: 'Foreign "vo" spelling (also commonly written ボーカル).', noteKo: '외래어 vo 표기(ボーカル로도 널리 씁니다).' },
  { key: 'dyu', char: 'デュ', romaji: 'dyu', aliases: ['dyu'], hangul: '듀', tier: 'extended_katakana_common', constituents: ['kata:de', 'small:kata:yu'], sample: { kana: 'デュエット', romaji: 'dyuetto', en: 'duet', ko: '듀엣' }, noteEn: 'Common in music, cooking & computing (デュエット, フォンデュ, プロデューサー).', noteKo: '듀엣(デュエット), 프로듀서(プロデューサー), 퐁듀(フォンデュ) 등에 쓰입니다.' },
  // Specialized / Reference (4)
  { key: 'ye', char: 'イェ', romaji: 'ye', aliases: ['ye'], hangul: '예', tier: 'extended_katakana_specialized', constituents: ['kata:i', 'small:kata:e'], sample: { kana: 'イェール', romaji: 'yēru', en: 'Yale', ko: '예일' }, noteEn: 'Specialized spelling for foreign "ye" in names (イェール, イエメン also uses イエ).', noteKo: '고유명사 등의 "예" 발음 표기에 쓰입니다.' },
  { key: 'kwa', char: 'クァ', romaji: 'kwa', aliases: ['kwa', 'qa'], hangul: '콰', tier: 'extended_katakana_specialized', constituents: ['kata:ku', 'small:kata:a'], sample: { kana: 'クァルテット', romaji: 'kwarutetto', en: 'quartet (often カルテット)', ko: '콰르텟' }, noteEn: 'Specialized spelling in Agency for Cultural Affairs Table 2; everyday Japanese often uses クワ or カ.', noteKo: '문화청 외래어 표기 제2표의 특수 표기로, 일상에서는 クワ나 カ로도 씁니다.' },
  { key: 'gwa', char: 'グァ', romaji: 'gwa', aliases: ['gwa'], hangul: '과', tier: 'extended_katakana_specialized', constituents: ['kata:gu', 'small:kata:a'], sample: { kana: 'グァテマラ', romaji: 'gwatemara', en: 'Guatemala (also グアテマラ)', ko: '과테말라' }, noteEn: 'Specialized spelling for "gwa"; グア is also common.', noteKo: 'グア와 함께 지명 등에 쓰이는 특수 표기입니다.' },
  { key: 'si', char: 'スィ', romaji: 'si', aliases: ['si'], hangul: '시(s+i)', tier: 'extended_katakana_specialized', constituents: ['kata:su', 'small:kata:i'], sample: { kana: 'スィーツ', romaji: 'sītsu', en: 'sweets (usually スイーツ)', ko: '스위츠(디저트)' }, noteEn: 'Rare specialized spelling distinguishing non-palatal "si" from "shi".', noteKo: 'シ(쉬)와 구별해 s+i를 표기할 때 드물게 쓰입니다.' },
];

const EXTENDED_KATAKANA_LIST: KanaIdentity[] = EXTENDED_KATAKANA_SPECS.map((s) => {
  const de = EXTENDED_KATAKANA_DE[s.key];
  return {
    id: `kata:ext:${s.key}`,
    char: s.char,
    script: 'katakana',
    category: s.tier,
    row: 'extended',
    romaji: s.romaji,
    aliases: s.aliases,
    hangulCue: s.hangul,
    soundId: `snd:ext:${s.key}`,
    constituentIds: s.constituents,
    moraCount: 1,
    isCore: false,
    confusedWith: [],
    pronunciationNote: { en: s.noteEn, ko: s.noteKo, de: de?.noteDe },
    mnemonic: {
      en: `Modern loanword combination (${s.char}) = 1 mora in Japanese rhythm.`,
      ko: `현대 외래어 확장 조합(${s.char})으로 일본어 리듬에서는 1박입니다.`,
      de: `Moderne Lehnwort-Kombination (${s.char}) = 1 More im japanischen Rhythmus.`,
    },
    sampleWord: {
      kana: s.sample.kana,
      romaji: s.sample.romaji,
      meaning: { en: s.sample.en, ko: s.sample.ko, de: de?.sampleDe },
    },
    usageNote: {
      en:
        s.tier === 'extended_katakana_essential'
          ? 'Essential modern katakana (everyday menus, signs, loanwords)'
          : s.tier === 'extended_katakana_common'
            ? 'Common extended katakana (Agency for Cultural Affairs guidance)'
            : 'Specialized / reference-only loanword spelling',
      ko:
        s.tier === 'extended_katakana_essential'
          ? '필수 확장 가타카나 (메뉴·표지판·일상 외래어)'
          : s.tier === 'extended_katakana_common'
            ? '일반 확장 가타카나 (일본 문화청 외래어 표기 기준)'
            : '특수·참고용 외래어 표기',
      de:
        s.tier === 'extended_katakana_essential'
          ? 'Wichtiges modernes Katakana (Speisekarten, Schilder, Lehnwörter)'
          : s.tier === 'extended_katakana_common'
            ? 'Geläufiges erweitertes Katakana (amtliche Lehnwort-Richtlinie)'
            : 'Spezielle / seltene Referenz-Schreibung',
    },
  };
});

const SUPPLEMENTARY_LIST: KanaIdentity[] = [
  {
    id: 'supp:hira:wi', char: 'ゐ', script: 'hiragana', category: 'supplementary_historical', row: 'historical',
    romaji: 'wi (historical)', aliases: ['wi', 'i'], hangulCue: '이(고어 ゐ)', soundId: 'snd:i',
    counterpartId: 'supp:kata:wi', moraCount: 1, isCore: false, confusedWith: ['hira:ru'],
    pronunciationNote: { en: 'Historical kana replaced by い in 1946 modern orthography. Occasionally seen in classical texts, brand names, or traditional shops.', ko: '1946년 현대 가나 표기법에서 い로 대체된 역사적 가나입니다. 고전 문학이나 전통 상호에서 간혹 보입니다.' },
    mnemonic: { en: 'Historical reference only — not required in modern core curriculum.', ko: '참고용 역사적 가나 (현대 핵심 커리큘럼 외).' },
  },
  {
    id: 'supp:hira:we', char: 'ゑ', script: 'hiragana', category: 'supplementary_historical', row: 'historical',
    romaji: 'we (historical)', aliases: ['we', 'e'], hangulCue: '에(고어 ゑ)', soundId: 'snd:e',
    counterpartId: 'supp:kata:we', moraCount: 1, isCore: false, confusedWith: ['hira:ru'],
    pronunciationNote: { en: 'Historical kana replaced by え in 1946 modern orthography (seen in brand names like ゑびす).', ko: '1946년 え로 대체된 역사적 가나입니다 (에비스 상호 등).' },
    mnemonic: { en: 'Historical reference only — not required in modern core curriculum.', ko: '참고용 역사적 가나 (현대 핵심 커리큘럼 외).' },
  },
  {
    id: 'supp:kata:wi', char: 'ヰ', script: 'katakana', category: 'supplementary_historical', row: 'historical',
    romaji: 'wi (historical)', aliases: ['wi', 'i'], hangulCue: '이(고어 ヰ)', soundId: 'snd:i',
    counterpartId: 'supp:hira:wi', moraCount: 1, isCore: false, confusedWith: [],
    pronunciationNote: { en: 'Historical katakana replaced by イ in modern orthography (e.g. classical ニッカウヰスキー).', ko: '현대 표기에서는 イ로 대체된 역사적 가타카나입니다.' },
    mnemonic: { en: 'Historical reference only.', ko: '참고용 역사적 가타카나.' },
  },
  {
    id: 'supp:kata:we', char: 'ヱ', script: 'katakana', category: 'supplementary_historical', row: 'historical',
    romaji: 'we (historical)', aliases: ['we', 'e'], hangulCue: '에(고어 ヱ)', soundId: 'snd:e',
    counterpartId: 'supp:hira:we', moraCount: 1, isCore: false, confusedWith: [],
    pronunciationNote: { en: 'Historical katakana replaced by エ in modern orthography (seen in ヱビス beer).', ko: '현대 표기에서는 エ로 대체된 역사적 가타카나입니다 (에비스 맥주 등).' },
    mnemonic: { en: 'Historical reference only.', ko: '참고용 역사적 가타카나.' },
  },
  {
    id: 'mark:kuten', char: '。', script: 'symbol', category: 'orthographic_mark', row: 'mark',
    romaji: '(period)', aliases: ['.'], hangulCue: '마침표', soundId: 'snd:mark',
    moraCount: 0, isCore: false, confusedWith: [],
    pronunciationNote: { en: 'Kuten (Japanese sentence-ending period).', ko: '일본어 문장 끝 마침표(구점)입니다.' },
    mnemonic: { en: 'Small hollow circle ends a sentence.', ko: '작은 빈 동그라미로 문장을 마칩니다.' },
  },
  {
    id: 'mark:toten', char: '、', script: 'symbol', category: 'orthographic_mark', row: 'mark',
    romaji: '(comma)', aliases: [','], hangulCue: '쉼표', soundId: 'snd:mark',
    moraCount: 0, isCore: false, confusedWith: [],
    pronunciationNote: { en: 'Tōten (Japanese pause comma).', ko: '일본어 쉼표(독점)입니다.' },
    mnemonic: { en: 'Short slanting pause mark.', ko: '문장 안에서 쉬어 읽는 쉼표입니다.' },
  },
  {
    id: 'mark:kagikakko', char: '「」', script: 'symbol', category: 'orthographic_mark', row: 'mark',
    romaji: '(quotes)', aliases: ['"'], hangulCue: '낫표(따옴표)', soundId: 'snd:mark',
    moraCount: 0, isCore: false, confusedWith: [],
    pronunciationNote: { en: 'Kagikakko: standard Japanese quotation marks (『』 is used for titles or nested quotes).', ko: '일본어 표준 따옴표(낫표)입니다. 겹낫표 『』는 책 제목이나 겹인용에 씁니다.' },
    mnemonic: { en: 'Corner brackets frame spoken quotes.', ko: '대화나 인용구를 감싸는 괄호입니다.' },
  },
  {
    id: 'mark:odoriji', char: '々', script: 'symbol', category: 'orthographic_mark', row: 'mark',
    romaji: '(repeat)', aliases: ['repeat'], hangulCue: '반복 기호', soundId: 'snd:mark',
    moraCount: 0, isCore: false, confusedWith: [],
    pronunciationNote: { en: 'Iteration mark repeating the preceding kanji (e.g. 人々 hitobito). Kana iteration marks ゝ/ゞ and ヽ/ヾ appear mainly in older texts or names.', ko: '앞 한자를 반복하는 기호입니다(예: 人々). 가나 반복 기호 ゝ/ゞ, ヽ/ヾ는 주로 고전·상호에서 보입니다.' },
    mnemonic: { en: 'Signals repetition of the previous character.', ko: '앞 글자를 반복함을 나타냅니다.' },
  },
];

function applySmallAndSuppDe(items: KanaIdentity[]): KanaIdentity[] {
  return items.map((item) => {
    const de = SMALL_AND_SUPP_DE[item.id];
    if (!de) return item;
    return {
      ...item,
      pronunciationNote: { ...item.pronunciationNote, de: de.pronDe },
      mnemonic: { ...item.mnemonic, de: de.mnemDe },
      sampleWord: item.sampleWord
        ? {
            ...item.sampleWord,
            meaning: { ...item.sampleWord.meaning, de: de.sampleDe ?? item.sampleWord.meaning.de },
          }
        : undefined,
    };
  });
}

export const ALL_KANA_INVENTORY: KanaIdentity[] = [
  ...BASIC_AND_MODIFIED_LIST,
  ...YOON_LIST,
  ...applySmallAndSuppDe(SMALL_KANA_LIST),
  ...EXTENDED_KATAKANA_LIST,
  ...applySmallAndSuppDe(SUPPLEMENTARY_LIST),
];

export const KANA_BY_ID: Record<string, KanaIdentity> = Object.fromEntries(
  ALL_KANA_INVENTORY.map((item) => [item.id, item])
);

export const KANA_BY_CHAR: Record<string, KanaIdentity> = Object.fromEntries(
  ALL_KANA_INVENTORY.map((item) => [item.char.normalize('NFC'), item])
);

export const CORE_KANA_UNITS: KanaIdentity[] = ALL_KANA_INVENTORY.filter((k) => k.isCore);
export const BASIC_HIRAGANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'basic_hiragana');
export const BASIC_KATAKANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'basic_katakana');
export const MODIFIED_HIRAGANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'modified_hiragana');
export const MODIFIED_KATAKANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'modified_katakana');
export const YOON_HIRAGANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'yoon_hiragana');
export const YOON_KATAKANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'yoon_katakana');
export const SMALL_KANA = ALL_KANA_INVENTORY.filter((k) => k.category === 'small_kana');
export const EXTENDED_KATAKANA = ALL_KANA_INVENTORY.filter((k) =>
  k.category === 'extended_katakana_essential' ||
  k.category === 'extended_katakana_common' ||
  k.category === 'extended_katakana_specialized'
);
export const ESSENTIAL_EXTENDED_KATAKANA = ALL_KANA_INVENTORY.filter(
  (k) => k.category === 'extended_katakana_essential'
);
export const SUPPLEMENTARY_KANA = ALL_KANA_INVENTORY.filter(
  (k) => k.category === 'supplementary_historical' || k.category === 'orthographic_mark'
);
