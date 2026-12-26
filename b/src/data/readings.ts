import readingR70 from './readingR70Content.json';
import {
  ALL_LEVELS,
  ContentProvenance,
  EditorialStatus,
  LevelId,
  ReadingCollection,
  RubySegment,
  SentenceRegister,
} from '../types/curriculum';
import { parseAnnotatedJapanese, validateFuriganaSegments } from '../utils/furigana';
import { UNIT_DIALOGUES } from './dialogues';
import { RAW_READINGS_A1_EXTRA } from './readingsA1Extra';
import { RAW_READINGS_A2_B1_EXTRA } from './readingsA2B1Extra';
import { RAW_READINGS_B2_C1_EXTRA } from './readingsB2C1Extra';
import { RAW_READINGS_A21_B24 } from './readingsA21B24';
import { RAW_READINGS_A22_B24 } from './readingsA22B24';
import { RAW_READINGS_B11_B24_PART1 } from './readingsB11B24Part1';
import { RAW_READINGS_B11_B24_PART2 } from './readingsB11B24Part2';
import { RAW_READINGS_B12_B24_PART1 } from './readingsB12B24Part1';
import { RAW_READINGS_B12_B24_PART2 } from './readingsB12B24Part2';
import { RAW_READINGS_B21_B24_PART1 } from './readingsB21B24Part1';
import { RAW_READINGS_B21_B24_PART2 } from './readingsB21B24Part2';
import { RAW_READINGS_B22_B24_PART1 } from './readingsB22B24Part1';
import { RAW_READINGS_B22_B24_PART2 } from './readingsB22B24Part2';
import { RAW_READINGS_B22_B24_PART3 } from './readingsB22B24Part3';
import { RAW_READINGS_C11_B24_PART1 } from './readingsC11B24Part1';
import { RAW_READINGS_C11_B24_PART2 } from './readingsC11B24Part2';
import { RAW_READINGS_C12_B24_PART1 } from './readingsC12B24Part1';
import { RAW_READINGS_C12_B24_PART2 } from './readingsC12B24Part2';
import { PROTECTED_READING_KOREAN_OVERLAY } from './readingsKoreanOverlay';
import {
  ADVANCED_DISCOURSE_BY_READING_ID,
  calibrateReadingQuestionEn,
} from './readingQuizCalibration';

export type ReadingGenre =
  | 'dialogue'
  | 'everyday'
  | 'journal'
  | 'workplace'
  | 'essay'
  | 'literary';

export const READING_COLLECTION_LABELS: Record<
  ReadingCollection,
  { en: string; ko: string; de: string; ja: string; plannedTarget: number | null; targetStatus: 'SOURCE_UNAVAILABLE' }
> = {
  everyday_japanese: { en: 'Everyday Japanese', ko: '일상 일본어', de: 'Alltagsjapanisch', ja: '日常の日本語', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  conversations: { en: 'Conversations', ko: '회화', de: 'Gespräche', ja: '会話', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  stories_and_literature: { en: 'Stories & Literature', ko: '이야기와 문학', de: 'Geschichten & Literatur', ja: '物語・文学', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  travel_and_culture: { en: 'Travel & Culture', ko: '여행과 문화', de: 'Reisen & Kultur', ja: '旅行・文化', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  messages_and_correspondence: { en: 'Messages & Correspondence', ko: '메시지와 서신', de: 'Nachrichten & Korrespondenz', ja: '連絡・メール', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  informational_articles: { en: 'Informational Articles', ko: '정보·설명 글', de: 'Sachtexte & Artikel', ja: '情報・解説記事', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  academic_and_professional: { en: 'Academic & Professional', ko: '학술·실무', de: 'Studium & Beruf', ja: '学術・実務', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
  opinions_and_arguments: { en: 'Opinions & Arguments', ko: '의견과 논설', de: 'Meinung & Argumentation', ja: '意見・論説', plannedTarget: null, targetStatus: 'SOURCE_UNAVAILABLE' },
};

export interface ReadingBlock {
  id: string;
  speaker?: string;
  speakerRole?: 'A' | 'B';
  annotatedJapanese: string;
  japanese: string;
  segments: RubySegment[];
  english: string;
  korean?: string;
  german?: string;
}

export interface ReadingQuestion {
  id: string;
  question: string;
  questionJa?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  discourseSkill?: string;
  evidenceBlockIndices?: number[];
}

export interface ReadingPassage {
  id: string;
  unitId: string;
  level: LevelId;
  title: string;
  japaneseTitle: string;
  genre: ReadingGenre;
  collection: ReadingCollection;
  register: SentenceRegister;
  setting: string;
  estimatedMinutes: number;
  grammarHighlights: string[];
  grammarTargetIds?: string[];
  koreanDiscourseNote?: string;
  isLegacyDialogue?: boolean;
  editorialStatus?: EditorialStatus;
  provenance?: ContentProvenance;
  blocks: ReadingBlock[];
  questions: ReadingQuestion[];
}

export interface RawReadingSeed {
  id: string;
  unitId: string;
  level: LevelId;
  title: string;
  japaneseTitle: string;
  genre: ReadingGenre;
  collection?: ReadingCollection;
  register: SentenceRegister;
  setting: string;
  estimatedMinutes: number;
  grammarHighlights: string[];
  grammarTargetIds?: string[];
  koreanDiscourseNote?: string;
  editorialStatus?: EditorialStatus;
  provenance?: ContentProvenance;
  blocks: Array<{
    speaker?: string;
    speakerRole?: 'A' | 'B';
    annotatedJapanese: string;
    english: string;
    korean?: string;
  }>;
  questions: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

function inferDefaultCollection(genre: ReadingGenre, level: LevelId, title: string): ReadingCollection {
  const lower = title.toLowerCase();
  if (lower.includes('email') || lower.includes('message') || lower.includes('invitation')) {
    return 'messages_and_correspondence';
  }
  if (lower.includes('kamakura') || lower.includes('kyoto') || lower.includes('travel') || lower.includes('festival')) {
    return 'travel_and_culture';
  }
  if (genre === 'dialogue') return 'conversations';
  if (genre === 'literary') return 'stories_and_literature';
  if (genre === 'workplace') return 'academic_and_professional';
  if (genre === 'essay') return level.startsWith('C1') || level === 'B2.1' ? 'opinions_and_arguments' : 'informational_articles';
  if (genre === 'journal') return 'stories_and_literature';
  return 'everyday_japanese';
}

const LEGACY_DIALOGUE_READINGS: ReadingPassage[] = UNIT_DIALOGUES.map((d) => ({
  id: d.unitId,
  unitId: d.unitId,
  level: d.level,
  title: d.title,
  japaneseTitle: d.japaneseTitle,
  genre: 'dialogue',
  collection: 'conversations',
  register: 'polite',
  setting: d.setting,
  estimatedMinutes: 2,
  grammarHighlights: [`Unit ${d.unitNumber} Dialogue`, '丁寧語 (Polite conversation)'],
  isLegacyDialogue: true,
  editorialStatus: 'preserved_original',
  provenance: 'bunsho_1x_preserved',
  blocks: d.lines.map((line, idx) => ({
    id: `${d.unitId}-line-${idx + 1}`,
    speaker: line.speaker,
    speakerRole: line.speakerRole,
    annotatedJapanese: line.annotatedJapanese,
    japanese: line.japanese,
    segments: line.segments,
    english: line.english,
    korean: PROTECTED_READING_KOREAN_OVERLAY[d.unitId]?.[idx],
  })),
  questions: [
    calibrateReadingQuestionEn({
      id: `${d.unitId}-q1`,
      question: d.comprehensionQuestion.question,
      options: d.comprehensionQuestion.options,
      correctIndex: d.comprehensionQuestion.correctIndex,
      explanation: d.comprehensionQuestion.explanation,
    }),
  ],
}));

const RAW_A2_TO_C1_READINGS: RawReadingSeed[] = [
  // ==================== A2.1 ====================
  {
    id: 'read-a21-01',
    unitId: 'a21-u03',
    level: 'A2.1',
    title: 'Weekend Plans in Kamakura',
    japaneseTitle: '鎌倉への週末旅行',
    genre: 'dialogue',
    register: 'polite',
    setting: 'Two friends planning a Saturday day trip to Kamakura over coffee.',
    estimatedMinutes: 3,
    grammarHighlights: ['〜てから', '〜たり〜たりする', '〜つもりです'],
    koreanDiscourseNote: 'Sequential 〜てから mirrors -고 나서, and 〜つもり mirrors -(으)ㄹ 예정/생각이다.',
    blocks: [
      {
        speaker: '美咲 (Misaki)',
        speakerRole: 'A',
        annotatedJapanese: '{今度|こんど}の{土曜日|どようび}、{鎌倉|かまくら}へ{行|い}くつもりですが、{一緒|いっしょ}にどうですか。',
        english: 'I plan to go to Kamakura this coming Saturday—how about coming along?',
      },
      {
        speaker: 'ケン (Ken)',
        speakerRole: 'B',
        annotatedJapanese: 'いいですね。{朝|あさ}{早|はや}く{出発|しゅっぱつ}してから、{大仏|だいぶつ}を{見|み}に{行|い}きましょうか。',
        english: 'Sounds great! Shall we leave early in the morning and then go see the Great Buddha?',
      },
      {
        speaker: '美咲 (Misaki)',
        speakerRole: 'A',
        annotatedJapanese: 'はい。{午後|ごご}は{海|うみ}の{近|ちか}くを{歩|ある}いたり、{抹茶|まっちゃ}を{飲|の}んだりしたいです。',
        english: 'Yes. In the afternoon, I want to do things like walk near the sea and drink matcha.',
      },
      {
        speaker: 'ケン (Ken)',
        speakerRole: 'B',
        annotatedJapanese: '{天気予報|てんきよほう}では{晴|は}れるそうなので、カメラを{持|も}って{行|い}きますね。',
        english: 'Since the forecast says it will be sunny, I will bring my camera.',
      },
    ],
    questions: [
      {
        question: 'What do Misaki and Ken plan to see first after leaving early?',
        options: ['A local museum', 'The Great Buddha (大仏)', 'A hot spring'],
        correctIndex: 1,
        explanation: 'Ken suggests leaving early and then going to see the Great Buddha (大仏を見に行きましょうか).',
      },
      {
        question: 'Why is Ken bringing his camera?',
        options: [
          'Because the weather forecast predicts sunny weather',
          'Because Misaki forgot hers',
          'Because they are taking a photography class',
        ],
        correctIndex: 0,
        explanation: 'Ken explains 天気予報では晴れるそうなので ("Because the forecast says it will be sunny").',
      },
    ],
  },
  {
    id: 'read-a21-02',
    unitId: 'a21-u06',
    level: 'A2.1',
    title: 'My First Homemade Curry',
    japaneseTitle: '初めてのカレー作り',
    genre: 'journal',
    register: 'polite',
    setting: 'A short personal journal entry about learning to cook independently.',
    estimatedMinutes: 3,
    grammarHighlights: ['可能形 (Potential)', '〜ことができる', '〜ので'],
    koreanDiscourseNote: 'Notice how ので softens explanations in personal narratives, much like Korean -아서/-어서.',
    blocks: [
      {
        annotatedJapanese: '{先月|せんげつ}から{一人暮|ひとりぐ}らしを{始|はじ}めたので、{毎日|まいにち}{料理|りょうり}を{練習|れんしゅう}しています。',
        english: 'Because I started living alone last month, I have been practicing cooking every day.',
      },
      {
        annotatedJapanese: '{最初|さいしょ}は{野菜|やさい}をうまく{切|き}れませんでしたが、{今|いま}は{少|すこ}しずつ{早|はや}く{切|き}れるようになりました。',
        english: 'At first I could not cut vegetables well, but now I have gradually become able to cut faster.',
      },
      {
        annotatedJapanese: '{昨日|きのう}は{母|はは}のレシピを{見|み}ながら、{初|はじ}めてカレーを{作|つく}りました。',
        english: 'Yesterday I made curry for the first time while looking at my mother’s recipe.',
      },
      {
        annotatedJapanese: 'とてもおいしくできたので、{次|つぎ}は{友達|ともだち}にも{食べ|たべ}てほしいです。',
        english: 'It turned out very delicious, so next time I want my friends to try it too.',
      },
    ],
    questions: [
      {
        question: 'Why did the writer start practicing cooking every day?',
        options: [
          'They got a job at a restaurant',
          'They started living alone last month',
          'They are preparing for a cooking contest',
        ],
        correctIndex: 1,
        explanation: 'The first line states 先月から一人暮らしを始めたので ("Because I started living alone last month").',
      },
      {
        question: 'Whose recipe did the writer use for curry?',
        options: ['Their mother’s recipe', 'A cookbook from the library', 'A friend’s recipe'],
        correctIndex: 0,
        explanation: 'The writer says 母のレシピを見ながら ("while looking at my mother’s recipe").',
      },
    ],
  },
  {
    id: 'read-a21-03',
    unitId: 'a21-u04',
    level: 'A2.1',
    title: 'Quiet Reading Cafe Guidelines',
    japaneseTitle: '静かな読書カフェのご案内',
    genre: 'everyday',
    register: 'polite',
    setting: 'A wooden notice board placed at the entrance of a Kyoto book cafe.',
    estimatedMinutes: 3,
    grammarHighlights: ['〜てもいい', '〜てはいけない', '〜ないでください'],
    koreanDiscourseNote: 'Notice the soft polite prohibitions (〜ないでください) used on Japanese public signs.',
    blocks: [
      {
        annotatedJapanese: 'このカフェでは、お{好|す}きな{本|ほん}を{自由|じゆう}に{読|よ}んでもいいです。',
        english: 'At this cafe, you may freely read any book you like.',
      },
      {
        annotatedJapanese: 'ただし、{店内|てんない}では{大|おお}きな{声|こえ}で{話|はな}さないでください。',
        english: 'However, please do not speak in a loud voice inside the shop.',
      },
      {
        annotatedJapanese: 'パソコンを{使|つか}ってもかまいませんが、{電話|でんわ}は{外|そと}でかけなければなりません。',
        english: 'You may use a laptop, but phone calls must be made outside.',
      },
      {
        annotatedJapanese: '{本|ほん}を{汚|よご}してはいけませんので、{読|よ}み{終|お}わったら{元|もと}の{棚|たな}に{戻|もど}してください。',
        english: 'You must not soil the books, so please return them to their original shelf when finished.',
      },
    ],
    questions: [
      {
        question: 'Where must customers make phone calls?',
        options: ['At their table quietly', 'Outside the cafe', 'Near the bookshelf'],
        correctIndex: 1,
        explanation: 'The notice specifies 電話は外でかけなければなりません ("Phone calls must be made outside").',
      },
      {
        question: 'Are laptops allowed inside the cafe?',
        options: ['Yes, laptops are permitted', 'No, all electronics are banned', 'Only on weekdays'],
        correctIndex: 0,
        explanation: 'It states パソコンを使ってもかまいません ("You may use a laptop").',
      },
    ],
  },

  // ==================== A2.2 ====================
  {
    id: 'read-a22-01',
    unitId: 'a22-u01',
    level: 'A2.2',
    title: 'Autumn Stroll in Kanazawa',
    japaneseTitle: '金沢の秋の散歩',
    genre: 'journal',
    register: 'polite',
    setting: 'A travel journal recounting a visit to Kenrokuen Garden in Ishikawa.',
    estimatedMinutes: 4,
    grammarHighlights: ['名詞修飾 (Relative clauses)', 'Vる/Vた + とき', '〜てみる'],
    blocks: [
      {
        annotatedJapanese: '{先週|せんしゅう}、{友達|ともだち}がおすすめしてくれた{金沢|かなざわ}の{兼六園|けんろくえん}へ{行|い}ってきました。',
        english: 'Last week, I went to Kenrokuen Garden in Kanazawa, which my friend recommended to me.',
      },
      {
        annotatedJapanese: '{園内|えんない}を{歩|ある}いたとき、{赤|あか}く{色|いろ}づいた{楓|かえで}が{池|いけ}に{映|うつ}っていて、とても{美|うつく}しかったです。',
        english: 'When I walked through the garden, the crimson maples were reflected in the pond and looked stunning.',
      },
      {
        annotatedJapanese: '{休|やす}み{処|どころ}で{初|はじ}めて{金箔|きんぱく}ののった{和菓子|わがし}を{食|た}べてみました。',
        english: 'At a teahouse, I tried eating traditional sweets topped with gold leaf for the first time.',
      },
      {
        annotatedJapanese: '{次|つぎ}に{金沢|かなざわ}へ{行|い}くときは、{雪|ゆき}の{季節|きせつ}にも{訪|おとず}れてみたいと{思|おも}います。',
        english: 'The next time I go to Kanazawa, I think I would like to visit in the snowy season too.',
      },
    ],
    questions: [
      {
        question: 'How did the writer learn about Kenrokuen Garden?',
        options: ['From a guidebook', 'A friend recommended it', 'From a TV drama'],
        correctIndex: 1,
        explanation: 'The relative clause 友達がおすすめしてくれた兼六園 tells us a friend recommended it.',
      },
      {
        question: 'In which season does the writer want to visit Kanazawa next?',
        options: ['Spring cherry blossom season', 'Summer festival season', 'The snowy winter season'],
        correctIndex: 2,
        explanation: 'The final sentence says 雪の季節にも訪れてみたい ("I want to visit in the snowy season too").',
      },
    ],
  },
  {
    id: 'read-a22-02',
    unitId: 'a22-u05',
    level: 'A2.2',
    title: 'Helping a Friend Move Apartments',
    japaneseTitle: '引っ越しの手伝い',
    genre: 'dialogue',
    register: 'polite',
    setting: 'Daiki thanks Yuna for helping pack boxes before moving day.',
    estimatedMinutes: 3,
    grammarHighlights: ['〜てくれる / 〜てもらう', '〜ておく', '〜たら'],
    koreanDiscourseNote: 'Watch how Daiki uses くれて (Yuna → Daiki) and もらって (Daiki receiving help).',
    blocks: [
      {
        speaker: '大輝 (Daiki)',
        speakerRole: 'A',
        annotatedJapanese: '{今日|きょう}は{忙|いそが}しいのに、{手伝|てつだ}いに{来|き}てくれて{本当|ほんとう}にありがとう。',
        english: 'Thank you so much for coming to help today even though you are busy.',
      },
      {
        speaker: '優奈 (Yuna)',
        speakerRole: 'B',
        annotatedJapanese: 'どういたしまして。{重|おも}い{箱|はこ}は{玄関|げんかん}の{近|ちか}くに{運|はこ}んでおきましたよ。',
        english: 'You are welcome. I moved the heavy boxes near the entrance in advance.',
      },
      {
        speaker: '大輝 (Daiki)',
        speakerRole: 'A',
        annotatedJapanese: '{助|たす}かります！{一人|ひとり}だったら、{夜|よる}まで{終|お}わらなかったと{思|おも}います。',
        english: 'That is a huge help! If I had been alone, I think I would not have finished until night.',
      },
      {
        speaker: '優奈 (Yuna)',
        speakerRole: 'B',
        annotatedJapanese: '{新|あたら}しい{部屋|へや}が{片付|かたづ}いたら、ぜひお{茶|ちゃ}に{呼|よ}んでくださいね。',
        english: 'Once your new apartment is tidied up, please invite me over for tea!',
      },
    ],
    questions: [
      {
        question: 'Where did Yuna place the heavy boxes in advance?',
        options: ['In the kitchen', 'Near the entrance (玄関の近く)', 'On the balcony'],
        correctIndex: 1,
        explanation: 'Yuna says 重い箱は玄関の近くに運んでおきました ("I moved the heavy boxes near the entrance ahead of time").',
      },
      {
        question: 'What does Yuna ask Daiki to do once his new room is organized?',
        options: ['Invite her over for tea', 'Lend her a book', 'Return the boxes'],
        correctIndex: 0,
        explanation: 'She says 新しい部屋が片付いたら、ぜひお茶に呼んでくださいね.',
      },
    ],
  },
  {
    id: 'read-a22-03',
    unitId: 'a22-u11',
    level: 'A2.2',
    title: 'The Custom of Seasonal Gifts',
    japaneseTitle: '季節の贈り物の習慣',
    genre: 'everyday',
    register: 'polite',
    setting: 'A short cultural column explaining Japanese omiyage and seasonal gifting.',
    estimatedMinutes: 3,
    grammarHighlights: ['〜やすい / 〜にくい', '〜かどうか', '〜になる'],
    blocks: [
      {
        annotatedJapanese: '{日本|にほん}では、{旅行|りょこう}に{行|い}ったとき{職場|しょくば}や{家族|かぞく}にお{土産|みやげ}を{買|か}う{習慣|しゅうかん}があります。',
        english: 'In Japan, there is a custom of buying souvenirs for one’s workplace and family when going on a trip.',
      },
      {
        annotatedJapanese: '{職場|しょくば}で{配|くば}りやすいように、{一|ひと}つずつ{包装|ほうそう}されたお{菓子|かし}がよく{選|えら}ばれます。',
        english: 'So that they are easy to hand out at the office, individually wrapped sweets are often chosen.',
      },
      {
        annotatedJapanese: '{相手|あいて}が{甘|あま}いものが{好|す}きかどうか{分|わ}からないときは、お{茶|ちゃ}やせんべいが{安心|あんしん}です。',
        english: 'When you do not know whether the recipient likes sweet things, tea or rice crackers are a safe choice.',
      },
      {
        annotatedJapanese: '{小|ちい}さな{贈|おく}り{物|もの}でも、{感謝|かんしゃ}の{気持|きも}ちを{伝|つた}えるきっかけになります。',
        english: 'Even a small gift becomes an opportunity to convey feelings of gratitude.',
      },
    ],
    questions: [
      {
        question: 'Why are individually wrapped sweets popular as workplace souvenirs?',
        options: [
          'Because they are easy to distribute (配りやすい)',
          'Because they are always the cheapest',
          'Because they never expire',
        ],
        correctIndex: 0,
        explanation: 'The text explains 職場で配りやすいように ("so that they are easy to hand out at the workplace").',
      },
      {
        question: 'What is recommended if you do not know whether someone likes sweets?',
        options: ['Cake and chocolate', 'Tea or rice crackers (お茶やせんべい)', 'Fresh fruit'],
        correctIndex: 1,
        explanation: 'The third sentence recommends お茶やせんべいが安心です.',
      },
    ],
  },

  // ==================== B1.1 ====================
  {
    id: 'read-b11-01',
    unitId: 'b11-u03',
    level: 'B1.1',
    title: 'Rescheduling a Client Visit',
    japaneseTitle: '訪問日程の調整',
    genre: 'dialogue',
    register: 'polite',
    setting: 'Two colleagues coordinating a client visit during typhoon season.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜ば / 〜なら', '〜そうだ (Hearsay)', '〜ようにする'],
    blocks: [
      {
        speaker: '高橋 (Takahashi)',
        speakerRole: 'A',
        annotatedJapanese: '{天気予報|てんきよほう}によると、{明日|あした}の{午後|ごご}から{台風|たいふう}が{近|ちか}づくそうです。',
        english: 'According to the weather forecast, a typhoon will approach starting tomorrow afternoon.',
      },
      {
        speaker: '林 (Hayashi)',
        speakerRole: 'B',
        annotatedJapanese: 'そうなんですね。{交通機関|こうつうきかん}が{止|と}まれば、{大阪|おおさか}への{出張|しゅっちょう}は{難|むずか}しくなりますね。',
        english: 'I see. If public transportation stops, the business trip to Osaka will become difficult.',
      },
      {
        speaker: '高橋 (Takahashi)',
        speakerRole: 'A',
        annotatedJapanese: 'オンライン{会議|かいぎ}に{変更|へんこう}するなら、{早|はや}めに{先方|せんぽう}へ{連絡|れんらく}したほうがよさそうです。',
        english: 'If we are going to switch to an online meeting, it looks better to contact the other party early.',
      },
      {
        speaker: '林 (Hayashi)',
        speakerRole: 'B',
        annotatedJapanese: '{承知|しょうち}しました。{相手|あいて}に{迷惑|めいわく}がかからないように、{今|いま}すぐメールを{送|おく}ります。',
        english: 'Understood. So as not to inconvenience them, I will send an email right away.',
      },
    ],
    questions: [
      {
        question: 'Why might the business trip to Osaka be affected?',
        options: [
          'A typhoon is approaching tomorrow afternoon',
          'The client is on vacation',
          'The presentation slides are unfinished',
        ],
        correctIndex: 0,
        explanation: 'Takahashi reports 明日の午後から台風が近づくそうです ("A typhoon will approach from tomorrow afternoon").',
      },
      {
        question: 'What alternative does Takahashi suggest?',
        options: [
          'Canceling the project completely',
          'Switching to an online meeting (オンライン会議に変更する)',
          'Driving instead of taking the train',
        ],
        correctIndex: 1,
        explanation: 'Takahashi says オンライン会議に変更するなら、早めに先方へ連絡したほうがよさそうです.',
      },
    ],
  },
  {
    id: 'read-b11-02',
    unitId: 'b11-u08',
    level: 'B1.1',
    title: 'Remote Work and Daily Rhythm',
    japaneseTitle: '在宅勤務と生活リズム',
    genre: 'essay',
    register: 'neutral',
    setting: 'A lifestyle column comparing commuting and working from home.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜のに', '〜べきだ', '〜ようになる'],
    blocks: [
      {
        annotatedJapanese: '{在宅勤務|ざいたくきんむ}が{広|ひろ}まり、{満員電車|まんいんでんしゃ}に{乗|の}らずに{仕事|しごと}ができる{人|ひと}が{増|ふ}えた。',
        english: 'With remote work spreading, more people can work without riding packed commuter trains.',
      },
      {
        annotatedJapanese: '{通勤時間|つうきんじかん}がなくなって{自由|じゆう}な{時間|じかん}が{増|ふ}えたのに、かえって{疲|つか}れやすくなったという{声|こえ}もある。',
        english: 'Even though commuting time disappeared and free time increased, some say they actually tire more easily.',
      },
      {
        annotatedJapanese: '{家|いえ}では{仕事|しごと}と{休|やす}みの{区切|くぎ}りがつけにくく、つい{夜遅|よるおそ}くまで{画面|がめん}を{見|み}てしまうからだ。',
        english: 'That is because it is hard to draw a boundary between work and rest at home, so one ends up staring at the screen late into the night.',
      },
      {
        annotatedJapanese: '{健康|けんこう}を{保|たも}つためには、{朝|あさ}の{散歩|さんぽ}など{自分|じぶん}なりの{切|き}り{替|か}え{習慣|しゅうかん}を{作|つく}るべきだ。',
        english: 'To maintain one’s health, one ought to build a personal transition habit such as a morning walk.',
      },
    ],
    questions: [
      {
        question: 'Why do some remote workers feel more tired despite having no commute?',
        options: [
          'They have fewer meetings',
          'It is hard to separate work and rest at home, leading to late-night screen use',
          'Their internet is always slow',
        ],
        correctIndex: 1,
        explanation: 'The essay explains 家では仕事と休みの区切りがつけにくく、つい夜遅くまで画面を見てしまうからだ.',
      },
      {
        question: 'What solution does the author recommend?',
        options: [
          'Returning to the office five days a week',
          'Creating a personal switching routine like a morning walk',
          'Drinking more coffee in the afternoon',
        ],
        correctIndex: 1,
        explanation: 'The final paragraph advises 朝の散歩など自分なりの切り替え習慣を作るべきだ.',
      },
    ],
  },
  {
    id: 'read-b11-03',
    unitId: 'b11-u04',
    level: 'B1.1',
    title: 'Caught in an Evening Shower',
    japaneseTitle: '夕立に降られて',
    genre: 'journal',
    register: 'polite',
    setting: 'A lively narrative practicing adversative passive and unexpected kindness.',
    estimatedMinutes: 4,
    grammarHighlights: ['間接受身 (Adversative passive)', '〜てしまう', '〜てくれる'],
    koreanDiscourseNote: 'Notice 雨に降られて (adversative passive) vs. 傘を貸してくれた (inward gratitude).',
    blocks: [
      {
        annotatedJapanese: '{昨日|きのう}の{夕方|ゆうがた}、{買|か}い{物|もの}の{帰|かえ}り{道|みち}で{急|きゅう}に{強|つよ}い{雨|あめ}に{降|ふ}られてしまいました。',
        english: 'Yesterday evening, on the way home from shopping, I got caught in a sudden heavy downpour.',
      },
      {
        annotatedJapanese: '{朝|あさ}は{雲|くも}{一|ひと}つない{晴|は}れだったので、{折|お}りたたみ{傘|がさ}を{家|いえ}に{置|お}いてきてしまったのです。',
        english: 'Because the morning had been completely cloudless and sunny, I had left my folding umbrella at home.',
      },
      {
        annotatedJapanese: '{商店街|しょうてんがい}の{軒下|のきした}で{困|こま}っていたら、{花屋|はなや}の{店主|てんしゅ}が{古|ふる}い{傘|かさ}を{貸|か}してくれました。',
        english: 'While I was stuck under the eaves of the shopping street, a florist lent me an old umbrella.',
      },
      {
        annotatedJapanese: '{今日|きょう}は{傘|かさ}を{返|かえ}しがてら、{部屋|へや}に{飾|かざ}る{季節|きせつ}の{花|はな}を{買|か}いに{行|い}くつもりです。',
        english: 'Today, while returning the umbrella, I plan to buy some seasonal flowers to display in my room.',
      },
    ],
    questions: [
      {
        question: 'Why did the narrator not have an umbrella?',
        options: [
          'Their umbrella broke earlier',
          'The morning sky had been completely clear so they left it at home',
          'They lent it to a coworker',
        ],
        correctIndex: 1,
        explanation: 'The narrator explains 朝は雲一つない晴れだったので、折りたたみ傘を家に置いてきてしまったのです.',
      },
      {
        question: 'Who helped the narrator during the downpour?',
        options: ['A taxi driver', 'A florist shop owner (花屋の店主)', 'A neighbor'],
        correctIndex: 1,
        explanation: '花屋の店主が古い傘を貸してくれました ("The owner of the flower shop lent me an old umbrella").',
      },
    ],
  },

  // ==================== B1.2 ====================
  {
    id: 'read-b12-01',
    unitId: 'b12-u04',
    level: 'B1.2',
    title: 'Business Email: Seminar Confirmation',
    japaneseTitle: 'セミナー開催のご案内メール',
    genre: 'workplace',
    register: 'keigo',
    setting: 'A standard Japanese workplace email confirming venue preparation and attendance.',
    estimatedMinutes: 4,
    grammarHighlights: ['尊敬語・謙譲語', '〜てある', '〜ことになっている'],
    blocks: [
      {
        annotatedJapanese: 'いつも{大変|たいへん}お{世話|せわ}になっております。{企画部|きかくぶ}の{中村|なかむら}と{申|もう}します。',
        english: 'Thank you very much for your continued support. My name is Nakamura from the Planning Department.',
      },
      {
        annotatedJapanese: '{来週|らいしゅう}{水曜日|すいようび}のセミナーにつきまして、{会場|かいじょう}の{準備|じゅんび}がすべて{整|ととの}えてあります。',
        english: 'Regarding next Wednesday’s seminar, all preparations at the venue have been arranged.',
      },
      {
        annotatedJapanese: '{当日|とうじつ}は{午前|ごぜん}{九時半|くじはん}から{受付|うけつけ}を{開始|かいし}することになっております。',
        english: 'On the day of the event, reception is scheduled to open at 9:30 a.m.',
      },
      {
        annotatedJapanese: 'ご{不明|ふめい}な{点|てん}がございましたら、{私|わたくし}までお{気軽|きがる}にご{連絡|れんらく}ください。',
        english: 'Should you have any questions, please feel free to contact me.',
      },
    ],
    questions: [
      {
        question: 'When does reception begin on the day of the seminar?',
        options: ['At 9:00 a.m.', 'At 9:30 a.m.', 'At 10:00 a.m.'],
        correctIndex: 1,
        explanation: 'The email states 当日は午前九時半から受付を開始することになっております.',
      },
      {
        question: 'Which department is Nakamura writing from?',
        options: ['Sales Department', 'Planning Department (企画部)', 'Human Resources'],
        correctIndex: 1,
        explanation: 'Nakamura introduces themselves as 企画部の中村と申します.',
      },
    ],
  },
  {
    id: 'read-b12-02',
    unitId: 'b12-u06',
    level: 'B1.2',
    title: 'Small Independent Bookshops',
    japaneseTitle: '街の小さな本屋の魅力',
    genre: 'essay',
    register: 'neutral',
    setting: 'A culture feature on why curated neighborhood bookstores are thriving again.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜わけではない', '〜おかげで', '〜てくる'],
    blocks: [
      {
        annotatedJapanese: 'インターネットで{本|ほん}がすぐ{買|か}える{時代|じだい}になったが、{街|まち}の{本屋|ほんや}がすべて{消|き}えたわけではない。',
        english: 'Although we live in an era where books can be bought instantly online, it is not the case that neighborhood bookshops have all disappeared.',
      },
      {
        annotatedJapanese: '{近年|きんねん}、{店主|てんしゅ}が{一冊|いっさつ}ずつ{選|えら}んだ{本|ほん}を{並|なら}べる{独立系|どくりつけい}{書店|しょてん}が{注目|ちゅうもく}を{集|あつ}めてきている。',
        english: 'In recent years, independent bookstores displaying books handpicked one by one by their owners have been drawing growing attention.',
      },
      {
        annotatedJapanese: '{検索|けんさく}では{見|み}つからない{偶然|ぐうぜん}の{出会|であ}いがあるおかげで、{遠方|えんぽう}から{訪|おとず}れる{読者|どくしゃ}も{少|すく}なくない。',
        english: 'Thanks to serendipitous encounters that cannot be found through search engines, quite a few readers visit from far away.',
      },
      {
        annotatedJapanese: '{本|ほん}を{売|う}るだけでなく、{人|ひと}と{人|ひと}が{語|かた}り{合|あ}う{場|ば}として{新|あたら}しい{役割|やくわり}を{担|にな}っているのだ。',
        english: 'Beyond simply selling books, they are taking on a new role as spaces where people converse with one another.',
      },
    ],
    questions: [
      {
        question: 'Why do readers travel from far away to visit independent bookshops?',
        options: [
          'Because every book is discounted by half',
          'Thanks to serendipitous book discoveries that search cannot provide',
          'Because online shipping is unavailable',
        ],
        correctIndex: 1,
        explanation: 'The text highlights 検索では見つからない偶然の出会いがあるおかげで.',
      },
      {
        question: 'What new role are these bookshops playing besides selling books?',
        options: [
          'Acting as community spaces for dialogue',
          'Operating as overnight hotels',
          'Printing textbooks for schools',
        ],
        correctIndex: 0,
        explanation: 'The final sentence says 人と人が語り合う場として新しい役割を担っているのだ.',
      },
    ],
  },
  {
    id: 'read-b12-03',
    unitId: 'b12-u01',
    level: 'B1.2',
    title: 'After the Project Launch',
    japaneseTitle: 'プロジェクト公開のあとで',
    genre: 'dialogue',
    register: 'polite',
    setting: 'A mentor and junior teammate reflect on resolving a bug before release.',
    estimatedMinutes: 3,
    grammarHighlights: ['自動詞・他動詞', '〜おかげで / 〜せいで', '〜ていく'],
    blocks: [
      {
        speaker: '森 (Mori)',
        speakerRole: 'A',
        annotatedJapanese: '{公開|こうかい}{直前|ちょくぜん}に{原因|げんいん}がすぐ{見|み}つかって、{本当|ほんとう}に{安心|あんしん}しましたね。',
        english: 'It was such a relief that the cause was found right away just before launch.',
      },
      {
        speaker: '青木 (Aoki)',
        speakerRole: 'B',
        annotatedJapanese: '{私|わたし}の{確認|かくにん}{不足|ぶそく}のせいで、ご{心配|しんぱい}をおかけしてすみませんでした。',
        english: 'I apologize for causing you worry due to my lack of verification.',
      },
      {
        speaker: '森 (Mori)',
        speakerRole: 'A',
        annotatedJapanese: 'いいえ、{手順|てじゅん}を{丁寧|ていねい}に{見直|みなお}したおかげで、{全体|ぜんたい}の{品質|ひんしつ}が{上|あ}がりましたよ。',
        english: 'Not at all—thanks to reviewing the steps carefully, the overall quality improved.',
      },
      {
        speaker: '青木 (Aoki)',
        speakerRole: 'B',
        annotatedJapanese: 'ありがとうございます。この{経験|けいけん}を{活|い}かして、これからも{成長|せいちょう}していきます。',
        english: 'Thank you. Putting this experience to use, I will continue growing from here on.',
      },
    ],
    questions: [
      {
        question: 'How does Mori view the pre-launch review process?',
        options: [
          'As a waste of time',
          'It improved overall quality thanks to careful review',
          'It delayed the launch by a month',
        ],
        correctIndex: 1,
        explanation: 'Mori reassures Aoki: 手順を丁寧に見直したおかげで、全体の品質が上がりましたよ.',
      },
    ],
  },

  // ==================== B2.1 ====================
  {
    id: 'read-b21-01',
    unitId: 'b21-u01',
    level: 'B2.1',
    title: 'Tourism and Everyday Life in Historic Cities',
    japaneseTitle: '観光と地域生活の調和をめぐって',
    genre: 'essay',
    register: 'formal',
    setting: 'A newspaper editorial examining sustainable tourism in Kyoto.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜をめぐって', '〜につれて', '〜ざるを得ない'],
    koreanDiscourseNote: 'Classic editorial frame: をめぐって (둘러싸고) → につれて (함에 따라) → ざるを得ない (지 않을 수 없다).',
    blocks: [
      {
        annotatedJapanese: '{歴史的|れきしてき}な{街並|まちな}みを{守|まも}る{一方|いっぽう}で、{観光|かんこう}{振興|しんこう}をどう{進|すす}めるかをめぐって{議論|ぎろん}が{続|つづ}いている。',
        english: 'Debate continues over how to promote tourism while preserving historic streetscapes.',
      },
      {
        annotatedJapanese: '{訪問客|ほうもんきゃく}が{急増|きゅうぞう}するにつれて、{地元|じもと}{住民|じゅうみん}の{通勤|つうきん}バスが{混雑|こんざつ}するなど{生活|せいかつ}への{影響|えいきょう}が{深刻化|しんこくか}した。',
        english: 'As visitor numbers surged, impacts on daily life—such as overcrowding on local commuter buses—grew more severe.',
      },
      {
        annotatedJapanese: '{一部|いちぶ}の{区域|くいき}では、{夜間|やかん}の{立|た}ち{入|い}りを{制限|せいげん}せざるを{得|え}ない{状況|じょうきょう}に{陥|おちい}っている。',
        english: 'Certain districts have fallen into a situation where they have no choice but to restrict nighttime entry.',
      },
      {
        annotatedJapanese: '{観光|かんこう}は{地域|ちいき}の{文化|ぶんか}を{世界|せかい}へ{伝|つた}える{貴|き}{重|ちょう}な{機会|きかい}であるだけに、{住民|じゅうみん}と{来訪者|らいほうしゃ}の{双方|そうほう}が{尊重|そんちょう}し{合|あ}える{仕組み|しくみ}が{求|もと}められている。',
        english: 'Precisely because tourism is a precious opportunity to share local culture with the world, a framework where residents and visitors mutually respect one another is needed.',
      },
    ],
    questions: [
      {
        question: 'What concrete impact on local residents is mentioned?',
        options: [
          'Local commuter buses have become overcrowded',
          'Museums have closed permanently',
          'Housing prices fell sharply',
        ],
        correctIndex: 0,
        explanation: 'The second paragraph cites 地元住民の通勤バスが混雑するなど生活への影響が深刻化した.',
      },
      {
        question: 'What does the editorial conclude is needed?',
        options: [
          'A total ban on all tourists',
          'A framework built on mutual respect between residents and visitors',
          'Building wider highways through historic streets',
        ],
        correctIndex: 1,
        explanation: 'The closing sentence calls for 住民と来訪者の双方が尊重し合える仕組み.',
      },
    ],
  },
  {
    id: 'read-b21-02',
    unitId: 'b21-u08',
    level: 'B2.1',
    title: 'Bridging the Digital Divide',
    japaneseTitle: 'デジタル社会における包摂',
    genre: 'workplace',
    register: 'formal',
    setting: 'A municipal policy brief on supporting senior citizens with online services.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜において', '〜かねない', '〜に限らず'],
    blocks: [
      {
        annotatedJapanese: '{行政|ぎょうせい}{手続|てつづ}きのオンライン{化|か}が{進|すす}む{中|なか}、{情報|じょうほう}{格差|かくさ}の{是正|ぜせい}が{急務|きゅうむ}となっている。',
        english: 'As online digitization of administrative procedures advances, closing the digital divide has become an urgent priority.',
      },
      {
        annotatedJapanese: '{紙|かみ}の{窓口|まどぐち}を{急激|きゅうげき}に{削減|さくげん}すれば、{高齢者|こうれいしゃ}が{必要|ひつよう}な{支援|しえん}から{取|と}り{残|のこ}されかねない。',
        english: 'If paper-based service counters are reduced abruptly, older residents could easily be left behind without needed support.',
      },
      {
        annotatedJapanese: '{本|ほん}{事業|じぎょう}は{高齢者|こうれいしゃ}に{限|かぎ}らず、{操作|そうさ}に{不安|ふあん}を{抱|いだ}くすべての{市民|しみん}を{対象|たいしょう}に{相談員|そうだんいん}を{配置|はいち}する{方針|ほうしん}だ。',
        english: 'This initiative adopts a policy of stationing advisors for all residents who feel uncertain about digital operations, not limited to seniors.',
      },
    ],
    questions: [
      {
        question: 'What risk is highlighted if paper service counters are cut too quickly?',
        options: [
          'Server costs will double',
          'Older residents might be left without necessary support (取り残されかねない)',
          'Younger residents will stop applying',
        ],
        correctIndex: 1,
        explanation: 'The brief warns 高齢者が必要な支援から取り残されかねない.',
      },
      {
        question: 'Who is eligible for the advisor service?',
        options: [
          'Only residents over 75',
          'All citizens who feel uneasy about operating digital systems, not just seniors',
          'Only municipal staff',
        ],
        correctIndex: 1,
        explanation: '高齢者に限らず、操作に不安を抱くすべての市民を対象に ("not limited to seniors, targeting all citizens who feel uneasy").',
      },
    ],
  },
  {
    id: 'read-b21-03',
    unitId: 'b21-u03',
    level: 'B2.1',
    title: 'Learning Craft Through Repetition',
    japaneseTitle: '技を磨くということ',
    genre: 'essay',
    register: 'written',
    setting: 'A reflective column about a young lacquerware apprentice in Wajima.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜にもかかわらず', '〜つつも', '〜にしては'],
    blocks: [
      {
        annotatedJapanese: '{伝統|でんとう}{工芸|こうげい}の{修業|しゅぎょう}は{地味|じみ}な{作業|さぎょう}の{連続|れんぞく}であるにもかかわらず、{若|わか}い{志願者|しがんしゃ}は{絶|た}えない。',
        english: 'Despite traditional craft apprenticeship being a succession of understated tasks, young applicants continue to appear.',
      },
      {
        annotatedJapanese: '{初|はじ}めのうちは{同|おな}じ{下塗|したぬ}りを{繰|く}り{返|かえ}す{日々|ひび}に{迷|まよ}いを{抱|いだ}きつつも、{手先|てさき}は{確実|かくじつ}に{素材|そざい}の{声|こえ}を{覚|おぼ}えていく。',
        english: 'Even while harboring doubts during days of repeating the same base coat, one’s fingertips steadily memorize the voice of the material.',
      },
      {
        annotatedJapanese: '{三年目|さんねんめ}にしては{落|お}ち{着|つ}いた{艶|つや}を{出|だ}せるようになったと{師匠|ししょう}に{評|ひょう}された{日|ひ}、{積|つ}み{重|かさ}ねの{意味|いみ}を{実感|じっかん}したという。',
        english: 'On the day his master remarked that he could achieve a remarkably composed luster for a third-year apprentice, he realized the meaning of steady accumulation.',
      },
    ],
    questions: [
      {
        question: 'When did the apprentice truly feel the meaning of repetitive practice?',
        options: [
          'When he sold his first piece online',
          'When his master praised the calm luster he achieved for a third-year apprentice',
          'When he finished reading a textbook',
        ],
        correctIndex: 1,
        explanation: 'The final sentence explains that his master’s evaluation (三年目にしては落ち着いた艶を出せるようになった) made him realize the value of accumulation.',
      },
    ],
  },

  // ==================== B2.2 ====================
  {
    id: 'read-b22-01',
    unitId: 'b22-u11',
    level: 'B2.2',
    title: 'Formal Incident Report & Corrective Plan',
    japaneseTitle: '不具合のご報告と再発防止策',
    genre: 'workplace',
    register: 'keigo',
    setting: 'An executive client email apologizing for a system outage and outlining reforms.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜を機に', '〜を踏まえて', '〜次第'],
    blocks: [
      {
        annotatedJapanese: '{平素|へいそ}は{格別|かくべつ}のご{高配|こうはい}を{賜|たまわ}り、{厚|あつ}くお{礼|れい}{申|もう}し{上|あ}げます。',
        english: 'We express our deepest gratitude for your extraordinary ongoing patronage.',
      },
      {
        annotatedJapanese: '{昨日|さくじつ}{発生|はっせい}いたしましたシステム{障害|しょうがい}につきまして、{多大な|ただいな}ご{迷惑|めいわく}をおかけし{誠|まこと}に{申|もう}し{訳|わけ}ございません。',
        english: 'We sincerely apologize for the tremendous inconvenience caused by yesterday’s system outage.',
      },
      {
        annotatedJapanese: '{今回|こんかい}の{不具合|ふぐあい}を{機|き}に、{原因|げんいん}{調査|ちょうさ}の{結果|けっか}を{踏|ふ}まえて{監視|かんし}{体制|たいせい}を{抜本的|ばっぽんてき}に{見直|みなお}す{所存|しょぞん}でございます。',
        english: 'Taking this malfunction as a turning point, we intend to fundamentally overhaul our monitoring framework based on the root-cause findings.',
      },
      {
        annotatedJapanese: '{詳細|しょうさい}な{報告書|ほうこくしょ}がまとまり{次第|しだい}、{速|すみ}やかにご{提出|ていしゅつ}いたしますので、{何卒|なにとぞ}ご{容赦|ようしゃ}のほどよろしくお{願|ねが}いいたします。',
        english: 'As soon as the detailed report is compiled, we will submit it promptly; we humbly ask for your understanding.',
      },
    ],
    questions: [
      {
        question: 'What concrete action does the company commit to taking?',
        options: [
          'Shutting down the service permanently',
          'Overhauling its monitoring system based on root-cause analysis and submitting a detailed report',
          'Transferring support to another vendor next year',
        ],
        correctIndex: 1,
        explanation: 'The email promises 監視体制を抜本的に見直す and 詳細な報告書がまとまり次第、速やかにご提出いたします.',
      },
    ],
  },
  {
    id: 'read-b22-02',
    unitId: 'b22-u05',
    level: 'B2.2',
    title: 'Architecture as Community Commons',
    japaneseTitle: '公共空間と地域のつながり',
    genre: 'essay',
    register: 'formal',
    setting: 'An urban design critique analyzing wooden libraries as civic hubs.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜から見て', '〜と言わざるを得ない', '〜どころか'],
    blocks: [
      {
        annotatedJapanese: '{地方|ちほう}{都市|とし}に{新設|しんせつ}された{木造|もくぞう}{図書館|としょかん}は、{単|たん}に{本|ほん}を{貸|か}し{出|だ}す{施設|しせつ}どころか、{多世代|たせだい}が{集|つど}う{広場|ひろば}として{機能|きのう}している。',
        english: 'Far from being a facility that merely lends books, the newly built timber library in the regional city functions as a plaza where multiple generations gather.',
      },
      {
        annotatedJapanese: '{利用|りよう}{統計|とうけい}から{見|み}て、{開館|かいかん}{後|ご}{一年|いちねん}で{周辺|しゅうへん}{商店街|しょうてんがい}の{歩行者|ほこうしゃ}{数|すう}も{大幅|おおはば}に{増加|ぞうか}したことが{確認|かくにん}された。',
        english: 'Looking at usage statistics, it was confirmed that pedestrian traffic in the surrounding shopping district also rose significantly within a year of opening.',
      },
      {
        annotatedJapanese: '{維持|いじ}{費|ひ}だけを{理由|りゆう}に{公共|こうきょう}{空間|くうかん}の{価値|かち}を{測|はか}るのは、{視野|しや}が{狭|せま}いと{言|い}わざるを{得|え}ない。',
        english: 'One cannot help but say that judging the value of public space solely by maintenance cost is narrow-sighted.',
      },
    ],
    questions: [
      {
        question: 'What secondary effect was confirmed one year after the wooden library opened?',
        options: [
          'Maintenance costs dropped to zero',
          'Pedestrian numbers in the surrounding shopping street increased significantly',
          'Book borrowing declined',
        ],
        correctIndex: 1,
        explanation: 'The second paragraph notes 周辺商店街の歩行者数も大幅に増加したことが確認された.',
      },
    ],
  },
  {
    id: 'read-b22-03',
    unitId: 'b22-u09',
    level: 'B2.2',
    title: 'Fieldwork Before Policy',
    japaneseTitle: '現場の声から始める改革',
    genre: 'dialogue',
    register: 'formal',
    setting: 'An interview excerpt with a regional revitalization director.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜ないことには', '〜た以上は', '〜にあたって'],
    blocks: [
      {
        speaker: '聞き手 (Interviewer)',
        speakerRole: 'A',
        annotatedJapanese: '{新|あら}たな{地域|ちいき}{活性化|かっせいか}{計画|けいかく}の{策定|さくてい}にあたって、{最|もっと}も{重視|じゅうし}されたことは{何|なん}でしょうか。',
        english: 'In formulating the new regional revitalization plan, what did you prioritize most?',
      },
      {
        speaker: '佐藤代表 (Director Sato)',
        speakerRole: 'B',
        annotatedJapanese: '{実際|じっさい}に{現地|げんち}を{歩|ある}いて{住民|じゅうみん}の{話|はなし}を{聞|き}かないことには、{本当|ほんとう}の{課題|かだい}は{見|み}えてきません。',
        english: 'Unless you actually walk the area and listen to residents, the true challenges will never come into view.',
      },
      {
        speaker: '佐藤代表 (Director Sato)',
        speakerRole: 'B',
        annotatedJapanese: '{一度|いちど}{責任者|せきにんしゃ}を{引|ひ}き{受|う}けた{以上|いじょう}は、{短期|たんき}の{成果|せいか}に{惑|まど}わされず{十年後|じゅうねんご}を{見据|みす}えた{基盤|きばん}を{築|きず}きたいと{考|かんが}えています。',
        english: 'Now that I have accepted leadership of this initiative, I intend to build a foundation looking ten years ahead without being distracted by short-term metrics.',
      },
    ],
    questions: [
      {
        question: 'According to Director Sato, what is indispensable before identifying true local issues?',
        options: [
          'Walking the site and listening directly to residents',
          'Hiring an overseas consulting firm',
          'Publishing an advertising campaign',
        ],
        correctIndex: 0,
        explanation: 'Sato stresses 実際に現地を歩いて住民の話を聞かないことには、本当の課題は見えてきません.',
      },
    ],
  },

  // ==================== C1.1 ====================
  {
    id: 'read-c11-01',
    unitId: 'c11-u09',
    level: 'C1.1',
    title: 'Early Plum Blossoms in Kyoto',
    japaneseTitle: '早春の梅と静寂',
    genre: 'literary',
    register: 'literary',
    setting: 'A literary essay (随筆) reflecting on late-winter stillness and seasonal transition.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜とはいえ', '〜めく', '〜ずにはおかない'],
    koreanDiscourseNote: 'Notice the classical lyrical cadence: とはいえ → 春めく → ずにはおかない.',
    blocks: [
      {
        annotatedJapanese: '{暦|こよみ}の{上|うえ}では{立春|りっしゅん}を{過|す}ぎたとはいえ、{比叡|ひえい}おろしの{吹|ふ}く{朝|あさ}は{指先|ゆびさき}まで{凍|こご}えるように{冷|つめ}たい。',
        english: 'Even though the calendar has passed the beginning of spring, mornings when winds sweep down from Mount Hiei are cold enough to numb one’s fingertips.',
      },
      {
        annotatedJapanese: 'それでも{寺|てら}の{白壁|しらかべ}の{傍|かたわ}らで{紅梅|こうばい}の{蕾|つぼみ}が{綻|ほころ}び{始|はじ}めると、{淀|よど}んでいた{空気|くうき}もどこか{春|はる}めいて{感|かん}じられる。',
        english: 'Even so, when crimson plum buds begin to open beside the temple’s white plaster wall, the stagnant air itself somehow begins to feel touched by spring.',
      },
      {
        annotatedJapanese: '{寒気|かんき}の{底|そこ}で{静|しず}かに{咲|さ}くその{佇|たたず}まいは、{慌|あわ}ただしい{日常|にちじょう}を{送|おく}る{者|もの}の{足|あし}を{止|と}めずにはおかない。',
        english: 'Its quiet poise blooming in the depths of the cold cannot fail to halt the footsteps of anyone caught up in hurried daily life.',
      },
    ],
    questions: [
      {
        question: 'What contrast anchors this literary passage?',
        options: [
          'Modern skyscrapers versus ancient temples',
          'Biting late-winter chill versus the subtle arrival of spring signaled by blooming plum buds',
          'Summer rain versus autumn harvest',
        ],
        correctIndex: 1,
        explanation: 'The essay contrasts freezing morning winds (指先まで凍えるように冷たい) with crimson plum buds making the air feel spring-like (春めいて感じられる).',
      },
      {
        question: 'What effect does the plum blossom’s presence have on hurried passersby?',
        options: [
          'It inevitably makes them pause and stop (足を止めずにはおかない)',
          'It reminds them to walk faster',
          'It goes completely unnoticed',
        ],
        correctIndex: 0,
        explanation: 'The final sentence uses 〜ずにはおかない ("cannot fail to halt their footsteps").',
      },
    ],
  },
  {
    id: 'read-c11-02',
    unitId: 'c11-u05',
    level: 'C1.1',
    title: 'What Lives Between Words in Translation',
    japaneseTitle: '翻訳における行間の意味',
    genre: 'essay',
    register: 'academic',
    setting: 'An advanced essay on cross-linguistic nuance and pragmatic context.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜なくして', '〜にほかならない', '〜たところで'],
    blocks: [
      {
        annotatedJapanese: '{辞書|じしょ}の{訳語|やくご}を{機械的|きかいてき}に{置|お}き{換|か}えたところで、{原文|げんぶん}の{持|も}つ{余韻|よいん}や{距離感|きょりかん}は{伝|つた}わらない。',
        english: 'Even if one mechanically substitutes dictionary equivalents, the lingering resonance and interpersonal distance of the original text will not come across.',
      },
      {
        annotatedJapanese: '{文化|ぶんか}{背景|はいけい}への{深|ふか}い{洞察|どうさつ}なくして、{生|い}きた{翻訳|ほんやく}は{成|な}り{立|た}たないのである。',
        english: 'Without deep insight into cultural background, a living translation simply cannot stand.',
      },
      {
        annotatedJapanese: '{優|すぐ}れた{翻訳|ほんやく}とは、{異|こと}なる{言語|げんご}{圏|けん}の{思考|しこう}を{架橋|かきょう}する{創造的|そうぞうてき}な{対話|たいわ}にほかならない。',
        english: 'Fine translation is nothing other than a creative dialogue bridging the modes of thought of distinct linguistic worlds.',
      },
    ],
    questions: [
      {
        question: 'Why does the author argue that mechanical dictionary substitution fails?',
        options: [
          'Because dictionaries have too few entries',
          'Because it fails to convey the resonance and interpersonal distance of the original',
          'Because readers prefer shorter texts',
        ],
        correctIndex: 1,
        explanation: 'The first sentence states 原文の持つ余韻や距離感は伝わらない.',
      },
    ],
  },
  {
    id: 'read-c11-03',
    unitId: 'c11-u07',
    level: 'C1.1',
    title: 'Precision Down to the Unseen Joint',
    japaneseTitle: '見えぬ細部に宿る誠実さ',
    genre: 'literary',
    register: 'written',
    setting: 'A profile of traditional Japanese joinery (木組み) masters.',
    estimatedMinutes: 4,
    grammarHighlights: ['〜に至るまで', '〜といえども', '〜を禁じ得ない'],
    blocks: [
      {
        annotatedJapanese: '{釘|くぎ}を{一本|いっぽん}も{使|つか}わない{木組|きぐ}みの{技法|ぎほう}では、{完成後|かんせいご}には{目|め}に{見|み}えない{接合部|せつごうぶ}に{至|いた}るまで{寸分|すんぶん}の{狂|くる}いも{許|ゆる}されない。',
        english: 'In nail-free wooden joinery, not the slightest deviation is permitted even down to the joints invisible after completion.',
      },
      {
        annotatedJapanese: '{熟練|じゅくれん}の{宮大工|みやだいく}といえども、{木|き}の{癖|くせ}や{湿度|しつど}を{読|よ}み{誤|あやま}れば{百年|ひゃくねん}の{歳月|さいげつ}に{耐|た}える{構造|こうぞう}は{組|く}めない。',
        english: 'Even a seasoned shrine carpenter cannot assemble a structure capable of enduring a century if they misread the grain and humidity of the timber.',
      },
      {
        annotatedJapanese: '{数百年|すうひゃくねん}{前|まえ}の{解体|かいたい}{修理|しゅうり}で{現|あらわ}れた{美|うつく}しい{墨書|ぼくしょ}を{目|め}にすると、{先人|せんじん}の{誠実|せいじつ}さに{深|ふか}い{敬意|けいい}を{禁|きん}じ{得|え}ない。',
        english: 'Seeing the fine ink inscriptions revealed during a dismantling repair centuries later, one cannot suppress deep reverence for the integrity of those past artisans.',
      },
    ],
    questions: [
      {
        question: 'What must even an experienced shrine carpenter carefully read?',
        options: [
          'The character of the wood grain and humidity (木の癖や湿度)',
          'Modern steel blueprints',
          'Tourist brochures',
        ],
        correctIndex: 0,
        explanation: 'The second sentence specifies 木の癖や湿度を読み誤れば ("if they misread the grain and humidity of the wood").',
      },
    ],
  },

  // ==================== C1.2 ====================
  {
    id: 'read-c12-01',
    unitId: 'c12-u01',
    level: 'C1.2',
    title: 'Craft Preservation in a Changing Economy',
    japaneseTitle: '伝統産業の転換点',
    genre: 'essay',
    register: 'formal',
    setting: 'An economic broadsheet report on how traditional workshops adapt to demographic shifts.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜と相まって', '〜を余儀なくされる', '〜つつある'],
    blocks: [
      {
        annotatedJapanese: '{後継者|こうけいしゃ}{不足|ぶそく}と{原材料費|げんざいりょうひ}の{高騰|こうとう}とが{相|あい}まって、{多|おお}くの{伝統|でんとう}{工房|こうぼう}が{経営|けいえい}{形態|けいたい}の{転換|てんかん}を{余儀|よぎ}なくされている。',
        english: 'Combined with a shortage of successors and soaring raw-material costs, many traditional workshops are being forced to transform their business models.',
      },
      {
        annotatedJapanese: '{一方|いっぽう}で、{産地|さんち}を{越|こ}えた{若手|わかて}{職人|しょくにん}{同士|どうし}の{協業|きょうぎょう}や{海外|かいがい}への{直接|ちょくせつ}{発信|はっしん}が{着実|ちゃくじつ}に{広|ひろ}がりつつある。',
        english: 'Meanwhile, collaboration among young artisans across production regions and direct outreach overseas are steadily expanding.',
      },
      {
        annotatedJapanese: '{守|まも}るべき{核|かく}を{見極|みきわ}めつつ、{時代|じだい}に{応|おう}じた{柔軟|じゅうなん}な{革新|かくしん}を{重|かさ}ねることこそが、{次代|じだい}への{継承|けいしょう}を{可能|かのう}にする。',
        english: 'Discerning the core that must be safeguarded while layering flexible innovation suited to the times is precisely what enables transmission to the next generation.',
      },
    ],
    questions: [
      {
        question: 'Which two converging pressures are forcing workshops to change?',
        options: [
          'Lack of electricity and water shortages',
          'A shortage of successors combined with rising raw-material costs',
          'Excessive government subsidies',
        ],
        correctIndex: 1,
        explanation: 'The opening sentence pairs 後継者不足と原材料費の高騰とが相まって.',
      },
      {
        question: 'What positive trend is emerging among younger artisans?',
        options: [
          'Cross-regional collaboration and direct global outreach',
          'Abandoning handmade methods altogether',
          'Moving all workshops to Tokyo',
        ],
        correctIndex: 0,
        explanation: 'The second paragraph notes 産地を越えた若手職人同士の協業や海外への直接発信が着実に広がりつつある.',
      },
    ],
  },
  {
    id: 'read-c12-02',
    unitId: 'c12-u09',
    level: 'C1.2',
    title: 'Speed, Efficiency, and the Value of Dialogue',
    japaneseTitle: '効率の先にある対話',
    genre: 'essay',
    register: 'academic',
    setting: 'A thoughtful critique examining organizational decision-making.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜きらいがある', '一概には言えない', '〜に越したことはない'],
    blocks: [
      {
        annotatedJapanese: '{現代|げんだい}の{組織|そしき}は{迅速|じんそく}な{意思|いし}{決定|けってい}を{重視|じゅうし}するあまり、{異論|いろん}を{丁寧|ていねい}に{汲|く}み{取|と}る{対話|たいわ}を{軽視|けいし}するきらいがある。',
        english: 'Modern organizations, placing excessive weight on rapid decision-making, tend to undervalue dialogue that carefully draws out dissenting views.',
      },
      {
        annotatedJapanese: '{速度|そくど}と{合意|ごうい}{形成|けいせい}のどちらを{優先|ゆうせん}すべきかは、{局面|きょくめん}によって{異|こと}なるため{一概|いちがい}には{言|い}えない。',
        english: 'Whether speed or consensus-building should take priority varies by situation, so one cannot generalize.',
      },
      {
        annotatedJapanese: 'しかし{長期|ちょうき}の{信頼|しんらい}を{要|よう}する{改革|かいかく}であれば、{事前|じぜん}に{十分|じゅうぶん}な{議論|ぎろん}の{余白|よはく}を{設|もう}けておくに{越|こ}したことはない。',
        english: 'Yet when a reform requires long-term trust, nothing beats establishing ample space for discussion in advance.',
      },
    ],
    questions: [
      {
        question: 'What tendency does the author gently critique in modern organizations?',
        options: [
          'Holding too many informal lunches',
          'Undervaluing careful dialogue with dissenting voices due to overemphasizing speed',
          'Refusing to use digital tools',
        ],
        correctIndex: 1,
        explanation: 'The first sentence states 迅速な意思決定を重視するあまり、異論を丁寧に汲み取る対話を軽視するきらいがある.',
      },
    ],
  },
  {
    id: 'read-c12-03',
    unitId: 'c12-u10',
    level: 'C1.2',
    title: 'Capstone Keynote: Reading Japanese in Context',
    japaneseTitle: '文脈を味わう日本語の学び',
    genre: 'workplace',
    register: 'formal',
    setting: 'A closing keynote address for advanced Japanese language learners.',
    estimatedMinutes: 5,
    grammarHighlights: ['〜にとどまらず', '〜であれ〜であれ', '〜に尽きる'],
    blocks: [
      {
        annotatedJapanese: '{語学|ごがく}の{習得|しゅうとく}は、{単|たん}なる{規則|きそく}の{暗記|あんき}にとどまらず、{文脈|ぶんみゃく}の{奥|おく}にある{微妙|びみょう}な{差異|さい}を{味|あじ}わう{営|いとな}みである。',
        english: 'Mastering a language does not stop at mere memorization of rules; it is the endeavor of savoring subtle distinctions resting deep within context.',
      },
      {
        annotatedJapanese: '{日常|にちじょう}の{挨拶|あいさつ}であれ{専門|せんもん}{論文|ろんぶん}であれ、{書|か}き{手|て}が{誰|だれ}に{向|む}けて{語|かた}っているのかを{見抜|みぬ}く{目|め}が{理解|りかい}を{深|ふか}める。',
        english: 'Whether it is an everyday greeting or a specialist paper, the eye to discern whom the writer is addressing deepens comprehension.',
      },
      {
        annotatedJapanese: '{最後|さいご}に{一言|ひとこと}{添|そ}えるならば、{日本語|にほんご}を{学|まな}び{続|つづ}ける{極意|ごくい}は、{言葉|ことば}の{向|む}こう{側|がわ}にいる{人|ひと}への{好奇心|こうきしん}に{尽|つ}きる。',
        english: 'If I may add one final word, the secret to continuing one’s study of Japanese comes down entirely to curiosity toward the people on the other side of the words.',
      },
    ],
    questions: [
      {
        question: 'What does the speaker say deepens comprehension across both greetings and academic papers?',
        options: [
          'Reading as fast as possible without pausing',
          'Discerning whom the speaker or writer is addressing',
          'Translating every word literally into English',
        ],
        correctIndex: 1,
        explanation: 'The second paragraph notes 書き手が誰に向けて語っているのかを見抜く目が理解を深める.',
      },
      {
        question: 'What does the keynote identify as the ultimate secret to continuing Japanese study?',
        options: [
          'Curiosity toward the people behind the words (言葉の向こう側にいる人への好奇心)',
          'Memorizing every rare kanji in one month',
          'Studying exclusively alone',
        ],
        correctIndex: 0,
        explanation: 'The closing line states 日本語を学び続ける極意は、言葉の向こう側にいる人への好奇心に尽きる.',
      },
    ],
  },
];

function hydrateRawReading(seed: RawReadingSeed, defaultProvenance: ContentProvenance): ReadingPassage {
  return {
    id: seed.id,
    unitId: seed.unitId,
    level: seed.level,
    title: seed.title,
    japaneseTitle: seed.japaneseTitle,
    genre: seed.genre,
    collection: seed.collection ?? inferDefaultCollection(seed.genre, seed.level, seed.title),
    register: seed.register,
    setting: seed.setting,
    estimatedMinutes: seed.estimatedMinutes,
    grammarHighlights: seed.grammarHighlights,
    grammarTargetIds: seed.grammarTargetIds,
    koreanDiscourseNote: seed.koreanDiscourseNote,
    isLegacyDialogue: false,
    editorialStatus: seed.editorialStatus ?? 'structurally_validated',
    provenance: seed.provenance ?? defaultProvenance,
    blocks: seed.blocks.map((b, idx) => {
      const parsed = parseAnnotatedJapanese(b.annotatedJapanese);
      return {
        id: `${seed.id}-b${idx + 1}`,
        speaker: b.speaker,
        speakerRole: b.speakerRole,
        annotatedJapanese: b.annotatedJapanese,
        japanese: parsed.japanese,
        segments: parsed.segments,
        english: b.english,
        korean: b.korean ?? PROTECTED_READING_KOREAN_OVERLAY[seed.id]?.[idx],
      };
    }),
    questions: [
      ...seed.questions.map((q, idx) =>
        calibrateReadingQuestionEn({
          id: `${seed.id}-q${idx + 1}`,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        })
      ),
      ...(ADVANCED_DISCOURSE_BY_READING_ID[seed.id] || []).map((aq) => ({
        id: aq.id,
        question: aq.questionEn,
        questionJa: aq.questionJa,
        options: aq.optionsEn,
        correctIndex: aq.correctIndex,
        explanation: aq.explanationEn,
        discourseSkill: aq.discourseSkill,
        evidenceBlockIndices: aq.evidenceBlockIndices,
      })),
    ],
  };
}

const A2_TO_C1_READINGS: ReadingPassage[] = RAW_A2_TO_C1_READINGS.map((seed) =>
  hydrateRawReading(seed, 'bunsho_20_authored')
);

const BUNSHO_21_EXTRA_READINGS: ReadingPassage[] = [
  ...RAW_READINGS_A1_EXTRA,
  ...RAW_READINGS_A2_B1_EXTRA,
  ...RAW_READINGS_B2_C1_EXTRA,
].map((seed) => hydrateRawReading(seed, 'bunsho_21_authored'));

const BUNSHO_24_READINGS: ReadingPassage[] = [
  ...RAW_READINGS_A21_B24,
  ...RAW_READINGS_A22_B24,
  ...RAW_READINGS_B11_B24_PART1,
  ...RAW_READINGS_B11_B24_PART2,
  ...RAW_READINGS_B12_B24_PART1,
  ...RAW_READINGS_B12_B24_PART2,
  ...RAW_READINGS_B21_B24_PART1,
  ...RAW_READINGS_B21_B24_PART2,
  ...RAW_READINGS_B22_B24_PART1,
  ...RAW_READINGS_B22_B24_PART2,
  ...RAW_READINGS_B22_B24_PART3,
  ...RAW_READINGS_C11_B24_PART1,
  ...RAW_READINGS_C11_B24_PART2,
  ...RAW_READINGS_C12_B24_PART1,
  ...RAW_READINGS_C12_B24_PART2,
].map((seed) => hydrateRawReading(seed, 'bunsho_24_authored'));

const LEVEL_SORT_ORDER: Record<LevelId, number> = Object.fromEntries(
  ALL_LEVELS.map((l, idx) => [l, idx])
) as Record<LevelId, number>;

export const READING_ACADEMY_PASSAGES: ReadingPassage[] = [
  ...LEGACY_DIALOGUE_READINGS,
  ...A2_TO_C1_READINGS,
  ...BUNSHO_21_EXTRA_READINGS,
  ...BUNSHO_24_READINGS,
].map(passage => {
  const extra = (readingR70 as Record<string, {original: Pick<ReadingQuestion,'id'|'questionJa'|'evidenceBlockIndices'>; supplement: ReadingQuestion}>)[passage.id];
  if (!extra) return passage;
  return {...passage, questions: [...passage.questions.map(q => q.id === extra.original.id ? {...q,...extra.original} : q), extra.supplement]};
}).sort((a, b) => LEVEL_SORT_ORDER[a.level] - LEVEL_SORT_ORDER[b.level]);

export const READINGS_BY_ID: Record<string, ReadingPassage> = Object.fromEntries(
  READING_ACADEMY_PASSAGES.map((r) => [r.id, r])
);

export const READINGS_BY_LEVEL: Record<LevelId, ReadingPassage[]> = ALL_LEVELS.reduce(
  (acc, lvl) => {
    acc[lvl] = READING_ACADEMY_PASSAGES.filter((r) => r.level === lvl);
    return acc;
  },
  {} as Record<LevelId, ReadingPassage[]>
);

export function validateReadingPassages(): { valid: boolean; totalCount: number; errors: string[] } {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  for (const passage of READING_ACADEMY_PASSAGES) {
    if (seenIds.has(passage.id)) {
      errors.push(`Duplicate reading ID: ${passage.id}`);
    }
    seenIds.add(passage.id);
    if (passage.blocks.length === 0) {
      errors.push(`Reading ${passage.id} has no blocks`);
    }
    if (passage.questions.length === 0) {
      errors.push(`Reading ${passage.id} has no comprehension questions`);
    }
    for (const block of passage.blocks) {
      const check = validateFuriganaSegments(block.segments);
      if (!check.valid) {
        for (const err of check.errors) {
          errors.push(`[${block.id}] ${err}`);
        }
      }
    }
  }
  return {
    valid: errors.length === 0,
    totalCount: READING_ACADEMY_PASSAGES.length,
    errors,
  };
}
