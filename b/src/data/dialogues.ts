import { LevelId, RubySegment, UiLanguage } from '../types/curriculum';
import { parseAnnotatedJapanese } from '../utils/furigana';
import { getUnitDialogueDeOverlay } from '../utils/localePacks';

export interface DialogueLine {
  speaker: string;
  speakerRole: 'A' | 'B';
  annotatedJapanese: string;
  japanese: string;
  segments: RubySegment[];
  english: string;
}

export interface UnitDialogueStory {
  unitId: string;
  unitNumber: number;
  level: LevelId;
  title: string;
  japaneseTitle: string;
  setting: string;
  lines: DialogueLine[];
  comprehensionQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

interface RawDialogueSeed {
  unitId: string;
  unitNumber: number;
  level: LevelId;
  title: string;
  japaneseTitle: string;
  setting: string;
  lines: Array<{
    speaker: string;
    speakerRole: 'A' | 'B';
    annotatedJapanese: string;
    english: string;
  }>;
  comprehensionQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

const RAW_DIALOGUES: RawDialogueSeed[] = [
  {
    unitId: 'a11-u01',
    unitNumber: 1,
    level: 'A1.1',
    title: 'Meeting a New Neighbor',
    japaneseTitle: '新しい隣人とのあいさつ',
    setting: 'In the lobby of an apartment building in Tokyo during the morning.',
    lines: [
      {
        speaker: '佐藤 (Sato)',
        speakerRole: 'A',
        annotatedJapanese: 'おはようございます。{私|わたし}は{佐藤|さとう}です。',
        english: 'Good morning. I am Sato.',
      },
      {
        speaker: 'ミラー (Miller)',
        speakerRole: 'B',
        annotatedJapanese: 'おはようございます。はじめまして。{私|わたし}はミラーです。',
        english: 'Good morning. Nice to meet you. I am Miller.',
      },
      {
        speaker: '佐藤 (Sato)',
        speakerRole: 'A',
        annotatedJapanese: 'ミラーさんは{学生|がくせい}ですか。',
        english: 'Are you a student, Mr. Miller?',
      },
      {
        speaker: 'ミラー (Miller)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、{学生|がくせい}ではありません。{会社員|かいしゃいん}です。どうぞよろしくお{願|ねが}いします。',
        english: 'No, I am not a student. I am an office worker. Pleased to meet you.',
      },
    ],
    comprehensionQuestion: {
      question: 'What is Mr. Miller’s occupation?',
      options: ['He is a university student', 'He is an office worker (会社員)', 'He is a teacher'],
      correctIndex: 1,
      explanation: 'Miller says 「学生ではありません。会社員です。」 ("I am not a student. I am an office worker.").',
    },
  },
  {
    unitId: 'a11-u02',
    unitNumber: 2,
    level: 'A1.1',
    title: 'At the Study Desk',
    japaneseTitle: '机の上の持ち物',
    setting: 'Two classmates checking items left on a classroom desk.',
    lines: [
      {
        speaker: '田中 (Tanaka)',
        speakerRole: 'A',
        annotatedJapanese: 'すみません、これはあなたの{辞書|じしょ}ですか。',
        english: 'Excuse me, is this your dictionary?',
      },
      {
        speaker: 'アンナ (Anna)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、それは{私|わたし}の{辞書|じしょ}ではありません。{先生|せんせい}のです。',
        english: 'No, that is not my dictionary. It is the teacher’s.',
      },
      {
        speaker: '田中 (Tanaka)',
        speakerRole: 'A',
        annotatedJapanese: 'そうですか。この{日本語|にほんご}のノートも{先生|せんせい}のですか。',
        english: 'I see. Is this Japanese notebook also the teacher’s?',
      },
      {
        speaker: 'アンナ (Anna)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、そのノートは{私|わたし}のです。ありがとうございます。',
        english: 'No, that notebook is mine. Thank you.',
      },
    ],
    comprehensionQuestion: {
      question: 'Whose Japanese notebook is on the desk?',
      options: ['It belongs to the teacher', 'It belongs to Anna', 'It belongs to Tanaka'],
      correctIndex: 1,
      explanation: 'Anna replies 「そのノートは私のです。」 ("That notebook is mine.").',
    },
  },
  {
    unitId: 'a11-u03',
    unitNumber: 3,
    level: 'A1.1',
    title: 'Finding Your Way in a Department Store',
    japaneseTitle: 'デパートの案内',
    setting: 'Asking a clerk where facilities are inside a store.',
    lines: [
      {
        speaker: '客 (Shopper)',
        speakerRole: 'A',
        annotatedJapanese: 'すみません、お{手洗|てあら}いはどこですか。',
        english: 'Excuse me, where is the restroom?',
      },
      {
        speaker: '店員 (Clerk)',
        speakerRole: 'B',
        annotatedJapanese: 'お{手洗|てあら}いはあそこです。エレベーターの{隣|となり}です。',
        english: 'The restroom is over there. It is next to the elevator.',
      },
      {
        speaker: '客 (Shopper)',
        speakerRole: 'A',
        annotatedJapanese: '{本屋|ほんや}もこの{階|かい}ですか。',
        english: 'Is the bookstore also on this floor?',
      },
      {
        speaker: '店員 (Clerk)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、ここは{一階|いっかい}です。{本屋|ほんや}は{三階|さんがい}です。',
        english: 'No, this is the first floor. The bookstore is on the third floor.',
      },
    ],
    comprehensionQuestion: {
      question: 'Where is the bookstore located?',
      options: ['Next to the elevator on the first floor', 'On the third floor (三階)', 'Across from the station'],
      correctIndex: 1,
      explanation: 'The clerk states 「本屋は三階です。」 ("The bookstore is on the third floor.").',
    },
  },
  {
    unitId: 'a11-u04',
    unitNumber: 4,
    level: 'A1.1',
    title: 'Library Opening Hours',
    japaneseTitle: '図書館の時間',
    setting: 'Two students checking the city library schedule.',
    lines: [
      {
        speaker: '健太 (Kenta)',
        speakerRole: 'A',
        annotatedJapanese: '{今|いま}、{何時|なんじ}ですか。',
        english: 'What time is it now?',
      },
      {
        speaker: '美咲 (Misaki)',
        speakerRole: 'B',
        annotatedJapanese: '{午前|ごぜん}{八時|はちじ}{半|はん}です。',
        english: 'It is 8:30 AM.',
      },
      {
        speaker: '健太 (Kenta)',
        speakerRole: 'A',
        annotatedJapanese: '{図書館|としょかん}は{何時|なんじ}から{何時|なんじ}までですか。',
        english: 'From what time to what time is the library open?',
      },
      {
        speaker: '美咲 (Misaki)',
        speakerRole: 'B',
        annotatedJapanese: '{九時|くじ}から{午後|ごご}{七時|しちじ}までです。{月曜日|げつようび}は{休|やす}みです。',
        english: 'It is from 9:00 to 7:00 PM. Monday is a closed day.',
      },
    ],
    comprehensionQuestion: {
      question: 'When does the library open?',
      options: ['At 8:30 AM', 'At 9:00 AM (九時から)', 'At 7:00 PM'],
      correctIndex: 1,
      explanation: 'Misaki explains 「九時から午後七時までです。」 ("From 9:00 to 7:00 PM.").',
    },
  },
  {
    unitId: 'a11-u05',
    unitNumber: 5,
    level: 'A1.1',
    title: 'A Quiet Park Near the Station',
    japaneseTitle: '駅の近くの公園',
    setting: 'Talking about what is inside a neighborhood park.',
    lines: [
      {
        speaker: '高橋 (Takahashi)',
        speakerRole: 'A',
        annotatedJapanese: '{駅|えき}の{前|まえ}に{大|おお}きい{公園|こうえん}がありますね。',
        english: 'There is a big park in front of the station, isn’t there?',
      },
      {
        speaker: 'リー (Lee)',
        speakerRole: 'B',
        annotatedJapanese: 'ええ。{公園|こうえん}の{中|なか}にきれいな{池|いけ}もありますよ。',
        english: 'Yes. There is also a pretty pond inside the park.',
      },
      {
        speaker: '高橋 (Takahashi)',
        speakerRole: 'A',
        annotatedJapanese: 'あそこに{白|しろ}い{犬|いぬ}がいますか。',
        english: 'Is there a white dog over there?',
      },
      {
        speaker: 'リー (Lee)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、{犬|いぬ}はいません。{木|き}の{下|した}に{猫|ねこ}が{二匹|にひき}います。',
        english: 'No, there is no dog. There are two cats under the tree.',
      },
    ],
    comprehensionQuestion: {
      question: 'What living animals are under the tree in the park?',
      options: ['A white dog', 'Two cats (猫が二匹)', 'Nobody is in the park'],
      correctIndex: 1,
      explanation: 'Lee says 「木の下に猫が二匹います。」 ("There are two cats under the tree.").',
    },
  },
  {
    unitId: 'a11-u06',
    unitNumber: 6,
    level: 'A1.1',
    title: 'Morning Breakfast Routine',
    japaneseTitle: '毎朝の朝ご飯',
    setting: 'Coworkers chatting over morning coffee about breakfast.',
    lines: [
      {
        speaker: '山本 (Yamamoto)',
        speakerRole: 'A',
        annotatedJapanese: '{毎朝|まいあさ}、{何|なに}を{食|た}べますか。',
        english: 'What do you eat every morning?',
      },
      {
        speaker: 'エマ (Emma)',
        speakerRole: 'B',
        annotatedJapanese: 'パンと{卵|たまご}を{食|た}べます。そしてコーヒーを{飲|の}みます。',
        english: 'I eat bread and eggs. And I drink coffee.',
      },
      {
        speaker: '山本 (Yamamoto)',
        speakerRole: 'A',
        annotatedJapanese: '{朝|あさ}、{新聞|しんぶん}を{読|よ}みますか。',
        english: 'Do you read the newspaper in the morning?',
      },
      {
        speaker: 'エマ (Emma)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、{新聞|しんぶん}は{読|よ}みません。{音楽|おんがく}を{聞|き}きます。',
        english: 'No, I do not read the newspaper. I listen to music.',
      },
    ],
    comprehensionQuestion: {
      question: 'What does Emma do in the morning instead of reading the newspaper?',
      options: ['She watches television', 'She listens to music (音楽を聞きます)', 'She writes letters'],
      correctIndex: 1,
      explanation: 'Emma says 「新聞は読みません。音楽を聞きます。」 ("I do not read the newspaper. I listen to music.").',
    },
  },
  {
    unitId: 'a11-u07',
    unitNumber: 7,
    level: 'A1.1',
    title: 'Weekend Trip to Kyoto',
    japaneseTitle: '週末の京都旅行',
    setting: 'Talking about plans to travel to Kyoto on Sunday.',
    lines: [
      {
        speaker: '鈴木 (Suzuki)',
        speakerRole: 'A',
        annotatedJapanese: '{日曜日|にちようび}はどこに{行|い}きますか。',
        english: 'Where will you go on Sunday?',
      },
      {
        speaker: 'ダニエル (Daniel)',
        speakerRole: 'B',
        annotatedJapanese: '{友達|ともだち}と{京都|きょうと}へ{行|い}きます。',
        english: 'I will go to Kyoto with my friend.',
      },
      {
        speaker: '鈴木 (Suzuki)',
        speakerRole: 'A',
        annotatedJapanese: 'バスで{行|い}きますか。',
        english: 'Will you go by bus?',
      },
      {
        speaker: 'ダニエル (Daniel)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、{電車|でんしゃ}で{行|い}きます。{夜|よる}{九時|くじ}に{家|いえ}へ{帰|かえ}ります。',
        english: 'No, I will go by train. I will return home at 9:00 at night.',
      },
    ],
    comprehensionQuestion: {
      question: 'How is Daniel traveling to Kyoto?',
      options: ['By bus alone', 'By train with a friend (友達と電車で)', 'By bicycle'],
      correctIndex: 1,
      explanation: 'Daniel says he is going with a friend (友達と) and by train (電車で行きます).',
    },
  },
  {
    unitId: 'a11-u08',
    unitNumber: 8,
    level: 'A1.1',
    title: 'Studying Japanese After Work',
    japaneseTitle: '仕事のあとの勉強',
    setting: 'Asking a friend where they usually study and eat lunch.',
    lines: [
      {
        speaker: '中村 (Nakamura)',
        speakerRole: 'A',
        annotatedJapanese: 'いつもどこで{昼|ひる}ご{飯|はん}を{食|た}べますか。',
        english: 'Where do you usually eat lunch?',
      },
      {
        speaker: 'ソフィア (Sofia)',
        speakerRole: 'B',
        annotatedJapanese: '{会社|かいしゃ}の{食堂|しょくどう}で{食|た}べます。ときどきカフェでも{食|た}べます。',
        english: 'I eat at the company cafeteria. Sometimes I also eat at a cafe.',
      },
      {
        speaker: '中村 (Nakamura)',
        speakerRole: 'A',
        annotatedJapanese: '{毎日|まいにち}、{家|いえ}で{日本語|にほんご}を{勉強|べんきょう}しますか。',
        english: 'Do you study Japanese at home every day?',
      },
      {
        speaker: 'ソフィア (Sofia)',
        speakerRole: 'B',
        annotatedJapanese: 'はい、{毎晩|まいばん}{一時間|いちじかん}{勉強|べんきょう}します。',
        english: 'Yes, I study every evening for one hour.',
      },
    ],
    comprehensionQuestion: {
      question: 'Where does Sofia usually eat lunch?',
      options: ['At home every day', 'At the company cafeteria (会社の食堂で)', 'At the library'],
      correctIndex: 1,
      explanation: 'Sofia answers 「会社の食堂で食べます。」 ("I eat at the company cafeteria.").',
    },
  },
  {
    unitId: 'a11-u09',
    unitNumber: 9,
    level: 'A1.1',
    title: 'Trying a New Ramen Shop',
    japaneseTitle: '新しいラーメン屋',
    setting: 'Two friends talking outside a newly opened ramen shop on a cold day.',
    lines: [
      {
        speaker: '伊藤 (Ito)',
        speakerRole: 'A',
        annotatedJapanese: '{今日|きょう}はとても{寒|さむ}いですね。',
        english: 'It is very cold today, isn’t it?',
      },
      {
        speaker: 'レオ (Leo)',
        speakerRole: 'B',
        annotatedJapanese: 'ええ。あの{新|あたら}しい{店|みせ}のラーメンはおいしいですか。',
        english: 'Yes. Is the ramen at that new shop delicious?',
      },
      {
        speaker: '伊藤 (Ito)',
        speakerRole: 'A',
        annotatedJapanese: 'はい、とてもおいしいですよ。そして{高|たか}くないです。',
        english: 'Yes, it is very delicious. And it is not expensive.',
      },
      {
        speaker: 'レオ (Leo)',
        speakerRole: 'B',
        annotatedJapanese: 'いいですね。{熱|あつ}いラーメンはいいですね。',
        english: 'That’s nice. Hot ramen is great.',
      },
    ],
    comprehensionQuestion: {
      question: 'How does Ito describe the ramen at the new shop?',
      options: ['Expensive and small', 'Very delicious and not expensive (おいしくて高くない)', 'Cold and sweet'],
      correctIndex: 1,
      explanation: 'Ito says 「とてもおいしいですよ。そして高くないです。」 ("It is very delicious, and it is not expensive.").',
    },
  },
  {
    unitId: 'a11-u10',
    unitNumber: 10,
    level: 'A1.1',
    title: 'Favorite Music & Weekend Sports',
    japaneseTitle: '好きな音楽とスポーツ',
    setting: 'Two classmates getting to know each other’s interests.',
    lines: [
      {
        speaker: '小林 (Kobayashi)',
        speakerRole: 'A',
        annotatedJapanese: 'マリアさんはどんな{音楽|おんがく}が{好|す}きですか。',
        english: 'What kind of music do you like, Maria?',
      },
      {
        speaker: 'マリア (Maria)',
        speakerRole: 'B',
        annotatedJapanese: '{静|しず}かな{音楽|おんがく}が{好|す}きです。ピアノも{好|す}きです。',
        english: 'I like quiet music. I also like the piano.',
      },
      {
        speaker: '小林 (Kobayashi)',
        speakerRole: 'A',
        annotatedJapanese: 'スポーツも{好|す}きですか。',
        english: 'Do you also like sports?',
      },
      {
        speaker: 'マリア (Maria)',
        speakerRole: 'B',
        annotatedJapanese: 'テニスが{好|す}きですが、あまり{上手|じょうず}ではありません。',
        english: 'I like tennis, but I am not very skilled at it.',
      },
    ],
    comprehensionQuestion: {
      question: 'What does Maria say about tennis?',
      options: ['She dislikes tennis', 'She likes tennis, but is not very good at it yet', 'She is a professional tennis teacher'],
      correctIndex: 1,
      explanation: 'Maria states 「テニスが好きですが、あまり上手ではありません。」 ("I like tennis, but I am not very skilled at it.").',
    },
  },
  {
    unitId: 'a12-u01',
    unitNumber: 11,
    level: 'A1.2',
    title: 'Talking About Last Weekend',
    japaneseTitle: '先週の週末',
    setting: 'Monday morning conversation at the office.',
    lines: [
      {
        speaker: '加藤 (Kato)',
        speakerRole: 'A',
        annotatedJapanese: '{昨日|きのう}はどこかへ{行|い}きましたか。',
        english: 'Did you go anywhere yesterday?',
      },
      {
        speaker: 'ベン (Ben)',
        speakerRole: 'B',
        annotatedJapanese: 'はい、{友達|ともだち}と{美術館|びじゅつかん}へ{行|い}きました。そして{写真|しゃしん}を{見|み}ました。',
        english: 'Yes, I went to the art museum with a friend. And we looked at photographs.',
      },
      {
        speaker: '加藤 (Kato)',
        speakerRole: 'A',
        annotatedJapanese: '{夜|よる}は{外|そと}で{晩|ばん}ご{飯|はん}を{食|た}べましたか。',
        english: 'Did you eat dinner out in the evening?',
      },
      {
        speaker: 'ベン (Ben)',
        speakerRole: 'B',
        annotatedJapanese: 'いいえ、{外|そと}では{食|た}べませんでした。{家|いえ}でカレーを{作|つく}りました。',
        english: 'No, I did not eat out. I made curry at home.',
      },
    ],
    comprehensionQuestion: {
      question: 'What did Ben do for dinner yesterday evening?',
      options: ['He ate at a restaurant near the museum', 'He made curry at home (家でカレーを作りました)', 'He did not eat dinner'],
      correctIndex: 1,
      explanation: 'Ben says 「外では食べませんでした。家でカレーを作りました。」',
    },
  },
  {
    unitId: 'a12-u02',
    unitNumber: 12,
    level: 'A1.2',
    title: 'Impressions of a Festival',
    japaneseTitle: 'お祭りの感想',
    setting: 'Asking a friend how the local summer festival was.',
    lines: [
      {
        speaker: '吉田 (Yoshida)',
        speakerRole: 'A',
        annotatedJapanese: '{先週|せんしゅう}のお{祭|まつ}りはどうでしたか。',
        english: 'How was last week’s festival?',
      },
      {
        speaker: 'ハンナ (Hanna)',
        speakerRole: 'B',
        annotatedJapanese: 'とてもにぎやかでした。そして{楽|たの}しかったです。',
        english: 'It was very lively. And it was fun.',
      },
      {
        speaker: '吉田 (Yoshida)',
        speakerRole: 'A',
        annotatedJapanese: '{天気|てんき}もよかったですか。',
        english: 'Was the weather also good?',
      },
      {
        speaker: 'ハンナ (Hanna)',
        speakerRole: 'B',
        annotatedJapanese: '{昼|ひる}は{少|すこ}し{暑|あつ}かったですが、{夜|よる}は{涼|すず}しかったです。',
        english: 'It was a little hot during the day, but it was cool at night.',
      },
    ],
    comprehensionQuestion: {
      question: 'How was the weather during the festival at night?',
      options: ['Rainy and cold', 'Cool and pleasant (夜は涼しかったです)', 'Very hot all night'],
      correctIndex: 1,
      explanation: 'Hanna says 「昼は少し暑かったですが、夜は涼しかったです。」',
    },
  },
  {
    unitId: 'a12-u03',
    unitNumber: 13,
    level: 'A1.2',
    title: 'A Busy Morning Schedule',
    japaneseTitle: '朝のスケジュール',
    setting: 'Discussing daily morning routines before commuting.',
    lines: [
      {
        speaker: '松本 (Matsumoto)',
        speakerRole: 'A',
        annotatedJapanese: '{毎朝|まいあさ}、{何時|なんじ}に{起|お}きますか。',
        english: 'What time do you wake up every morning?',
      },
      {
        speaker: 'オリビア (Olivia)',
        speakerRole: 'B',
        annotatedJapanese: '{六時|ろくじ}に{起|お}きて、{公園|こうえん}を{散歩|さんぽ}します。',
        english: 'I wake up at 6:00 and take a walk in the park.',
      },
      {
        speaker: '松本 (Matsumoto)',
        speakerRole: 'A',
        annotatedJapanese: 'それからどうしますか。',
        english: 'What do you do after that?',
      },
      {
        speaker: 'オリビア (Olivia)',
        speakerRole: 'B',
        annotatedJapanese: 'シャワーを{浴|あ}びて、{朝|あさ}ご{飯|はん}を{食|た}べて、{八時|はちじ}に{家|いえ}を{出|で}ます。',
        english: 'I take a shower, eat breakfast, and leave the house at 8:00.',
      },
    ],
    comprehensionQuestion: {
      question: 'What does Olivia do right after waking up at 6:00?',
      options: ['She leaves for work immediately', 'She takes a walk in the park (公園を散歩します)', 'She watches television'],
      correctIndex: 1,
      explanation: 'Olivia says 「六時に起きて、公園を散歩します。」',
    },
  },
  {
    unitId: 'a12-u04',
    unitNumber: 14,
    level: 'A1.2',
    title: 'Asking for Help in Class',
    japaneseTitle: '教室でのお願い',
    setting: 'A student asking the Japanese teacher for help with a kanji word.',
    lines: [
      {
        speaker: '学生 (Student)',
        speakerRole: 'A',
        annotatedJapanese: '{先生|せんせい}、すみません。ちょっといいですか。',
        english: 'Teacher, excuse me. Do you have a moment?',
      },
      {
        speaker: '先生 (Teacher)',
        speakerRole: 'B',
        annotatedJapanese: 'はい、どうぞ。このページの{質問|しつもん}ですか。',
        english: 'Yes, go ahead. Is it a question on this page?',
      },
      {
        speaker: '学生 (Student)',
        speakerRole: 'A',
        annotatedJapanese: 'はい。この{漢字|かんじ}の{読|よ}み{方|かた}を{教|おし}えてください。',
        english: 'Yes. Please teach me how to read this kanji.',
      },
      {
        speaker: '先生 (Teacher)',
        speakerRole: 'B',
        annotatedJapanese: 'いいですよ。ここにふりがなを{書|か}いてください。もう{一度|いちど}ゆっくり{読|よ}みますね。',
        english: 'Sure. Please write the furigana here. I will read it slowly one more time.',
      },
    ],
    comprehensionQuestion: {
      question: 'What did the student ask the teacher to do?',
      options: ['Close the window', 'Teach how to read a kanji (漢字の読み方を教えてください)', 'Lend a dictionary'],
      correctIndex: 1,
      explanation: 'The student requests 「この漢字の読み方を教えてください。」',
    },
  },
  {
    unitId: 'a12-u05',
    unitNumber: 15,
    level: 'A1.2',
    title: 'Making Plans for Saturday',
    japaneseTitle: '土曜日の約束',
    setting: 'Two friends arranging to see a movie together.',
    lines: [
      {
        speaker: '井上 (Inoue)',
        speakerRole: 'A',
        annotatedJapanese: '{今週|こんしゅう}の{土曜日|どようび}、{一緒|いっしょ}に{映画|えいが}を{見|み}ませんか。',
        english: 'Won’t you watch a movie together this Saturday?',
      },
      {
        speaker: 'ルーカス (Lucas)',
        speakerRole: 'B',
        annotatedJapanese: 'いいですね。ぜひ{行|い}きましょう。',
        english: 'That sounds great. Let’s definitely go.',
      },
      {
        speaker: '井上 (Inoue)',
        speakerRole: 'A',
        annotatedJapanese: '{何時|なんじ}にどこで{会|あ}いましょうか。',
        english: 'What time and where shall we meet?',
      },
      {
        speaker: 'ルーカス (Lucas)',
        speakerRole: 'B',
        annotatedJapanese: '{二時|にじ}に{駅|えき}の{北口|きたぐち}で{会|あ}いましょう。',
        english: 'Let’s meet at the north exit of the station at 2:00.',
      },
    ],
    comprehensionQuestion: {
      question: 'Where and when did Inoue and Lucas agree to meet?',
      options: ['At 2:00 at the station north exit (二時に駅の北口で)', 'At 6:00 inside the movie theater', 'On Sunday morning at the cafe'],
      correctIndex: 0,
      explanation: 'Lucas suggests 「二時に駅の北口で会いましょう。」',
    },
  },
  {
    unitId: 'a12-u06',
    unitNumber: 16,
    level: 'A1.2',
    title: 'Ordering Lunch at a Cafe',
    japaneseTitle: 'カフェでの注文',
    setting: 'Ordering sandwiches and drinks at a neighborhood cafe.',
    lines: [
      {
        speaker: '店員 (Staff)',
        speakerRole: 'A',
        annotatedJapanese: 'いらっしゃいませ。ご{注文|ちゅうもん}はお{決|き}まりですか。',
        english: 'Welcome. Have you decided on your order?',
      },
      {
        speaker: '客 (Customer)',
        speakerRole: 'B',
        annotatedJapanese: 'はい。サンドイッチを{一|ひと}つとホットコーヒーを{二杯|にはい}ください。',
        english: 'Yes. One sandwich and two cups of hot coffee, please.',
      },
      {
        speaker: '店員 (Staff)',
        speakerRole: 'A',
        annotatedJapanese: 'かしこまりました。{全部|ぜんぶ}で{千二百円|せんにひゃくえん}です。',
        english: 'Certainly. That is 1,200 yen in total.',
      },
      {
        speaker: '客 (Customer)',
        speakerRole: 'B',
        annotatedJapanese: 'カードでお{願|ねが}いします。',
        english: 'By card, please.',
      },
    ],
    comprehensionQuestion: {
      question: 'What did the customer order?',
      options: ['Two sandwiches and one tea', 'One sandwich and two cups of hot coffee', 'Three cakes and water'],
      correctIndex: 1,
      explanation: 'The customer asks for 「サンドイッチを一つとホットコーヒーを二杯ください。」',
    },
  },
  {
    unitId: 'a12-u07',
    unitNumber: 17,
    level: 'A1.2',
    title: 'A Phone Call on a Rainy Afternoon',
    japaneseTitle: '雨の日の電話',
    setting: 'Two friends talking on the phone while waiting for the train.',
    lines: [
      {
        speaker: '木村 (Kimura)',
        speakerRole: 'A',
        annotatedJapanese: 'もしもし、{今|いま}どこにいますか。',
        english: 'Hello, where are you right now?',
      },
      {
        speaker: 'サラ (Sara)',
        speakerRole: 'B',
        annotatedJapanese: '{今|いま}、{駅|えき}の{前|まえ}でバスを{待|ま}っています。',
        english: 'Right now, I am waiting for the bus in front of the station.',
      },
      {
        speaker: '木村 (Kimura)',
        speakerRole: 'A',
        annotatedJapanese: '{外|そと}はもう{雨|あめ}が{降|ふ}っていますか。',
        english: 'Is it already raining outside?',
      },
      {
        speaker: 'サラ (Sara)',
        speakerRole: 'B',
        annotatedJapanese: 'はい、{降|ふ}っていますよ。でも{傘|かさ}を{持|も}っていますから、{大丈夫|だいじょうぶ}です。',
        english: 'Yes, it is raining. But since I have an umbrella, I am fine.',
      },
    ],
    comprehensionQuestion: {
      question: 'What is Sara doing right now?',
      options: ['Walking in the park without an umbrella', 'Waiting for the bus in front of the station (バスを待っています)', 'Cooking at home'],
      correctIndex: 1,
      explanation: 'Sara says 「今、の前でバスを待っています。」',
    },
  },
  {
    unitId: 'a12-u08',
    unitNumber: 18,
    level: 'A1.2',
    title: 'Summer Vacation Wishes',
    japaneseTitle: '夏休みの希望',
    setting: 'Friends talking about what they want to do during their next holiday.',
    lines: [
      {
        speaker: '林 (Hayashi)',
        speakerRole: 'A',
        annotatedJapanese: '{次|つぎ}の{休|やす}みにどこへ{行|い}きたいですか。',
        english: 'Where do you want to go on the next holiday?',
      },
      {
        speaker: 'ノア (Noah)',
        speakerRole: 'B',
        annotatedJapanese: '{北海道|ほっかいどう}へ{行|い}きたいです。おいしいお{寿司|すし}を{食|た}べたいです。',
        english: 'I want to go to Hokkaido. I want to eat delicious sushi.',
      },
      {
        speaker: '林 (Hayashi)',
        speakerRole: 'A',
        annotatedJapanese: 'いいですね。{私|わたし}は{新|あたら}しいカメラが{欲|ほ}しいです。',
        english: 'That’s nice. I want a new camera.',
      },
      {
        speaker: 'ノア (Noah)',
        speakerRole: 'B',
        annotatedJapanese: 'じゃあ、{土曜日|どようび}にカメラの{店|みせ}を{見|み}に{行|い}きましょう。',
        english: 'Well then, let’s go look at a camera shop on Saturday.',
      },
    ],
    comprehensionQuestion: {
      question: 'What object does Hayashi want?',
      options: ['A new bicycle', 'A new camera (新しいカメラが欲しい)', 'A train ticket'],
      correctIndex: 1,
      explanation: 'Hayashi says 「私は新しいカメラが欲しいです。」',
    },
  },
  {
    unitId: 'a12-u09',
    unitNumber: 19,
    level: 'A1.2',
    title: 'Leaving Early Today',
    japaneseTitle: '今日の予定と理由',
    setting: 'Explaining a schedule change at the end of the afternoon.',
    lines: [
      {
        speaker: '斎藤 (Saito)',
        speakerRole: 'A',
        annotatedJapanese: '{今日|きょう}はもう{帰|かえ}りますか。',
        english: 'Are you heading home already today?',
      },
      {
        speaker: 'クララ (Clara)',
        speakerRole: 'B',
        annotatedJapanese: 'はい、{明日|あした}{朝|あさ}{早|はや}いですから、{今日|きょう}は{早|はや}く{帰|かえ}ります。',
        english: 'Yes, because tomorrow morning is early, I will go home early today.',
      },
      {
        speaker: '斎藤 (Saito)',
        speakerRole: 'A',
        annotatedJapanese: '{明日|あした}は{何|なに}がありますか。',
        english: 'What do you have tomorrow?',
      },
      {
        speaker: 'クララ (Clara)',
        speakerRole: 'B',
        annotatedJapanese: '{日本語|にほんご}のテストがありますから、{今晩|こんばん}{家|いえ}で{復習|ふくしゅう}します。',
        english: 'Because I have a Japanese test, I will review at home tonight.',
      },
    ],
    comprehensionQuestion: {
      question: 'Why is Clara going home early and reviewing tonight?',
      options: ['Because she has a Japanese test tomorrow (日本語のテストがありますから)', 'Because the train is stopping early', 'Because a friend is visiting'],
      correctIndex: 0,
      explanation: 'Clara explains 「日本語のテストがありますから、今晩家で復習します。」',
    },
  },
  {
    unitId: 'a12-u10',
    unitNumber: 20,
    level: 'A1.2',
    title: 'Choosing Seasons & Travel Options',
    japaneseTitle: '好きな季節と乗り物',
    setting: 'Comparing seasons and travel choices in Japan.',
    lines: [
      {
        speaker: '山口 (Yamaguchi)',
        speakerRole: 'A',
        annotatedJapanese: '{春|はる}と{秋|あき}とどちらが{好|す}きですか。',
        english: 'Between spring and autumn, which do you prefer?',
      },
      {
        speaker: 'アレックス (Alex)',
        speakerRole: 'B',
        annotatedJapanese: '{私|わたし}は{秋|あき}のほうが{好|す}きです。{紅葉|もみじ}がとてもきれいですから。',
        english: 'I prefer autumn. Because the autumn leaves are very beautiful.',
      },
      {
        speaker: '山口 (Yamaguchi)',
        speakerRole: 'A',
        annotatedJapanese: '{日本|にほん}の{料理|りょうり}の{中|なか}で{何|なに}が{一番|いちばん}{好|す}きですか。',
        english: 'Among Japanese dishes, what do you like the best?',
      },
      {
        speaker: 'アレックス (Alex)',
        speakerRole: 'B',
        annotatedJapanese: 'てんぷらが{一番|いちばん}{好|す}きです。',
        english: 'I like tempura the best.',
      },
    ],
    comprehensionQuestion: {
      question: 'Which season does Alex prefer, and what is his favorite Japanese dish?',
      options: ['Spring and ramen', 'Autumn and tempura (秋のほうが好き・てんぷらが一番好き)', 'Winter and curry'],
      correctIndex: 1,
      explanation: 'Alex says 「秋のほうが好きです」 and 「てんぷらが一番好きです」.',
    },
  },
];

export const UNIT_DIALOGUES: UnitDialogueStory[] = RAW_DIALOGUES.map((seed) => ({
  ...seed,
  lines: seed.lines.map((line) => {
    const parsed = parseAnnotatedJapanese(line.annotatedJapanese);
    return {
      speaker: line.speaker,
      speakerRole: line.speakerRole,
      annotatedJapanese: line.annotatedJapanese,
      japanese: parsed.japanese,
      segments: parsed.segments,
      english: line.english,
    };
  }),
}));

export interface DialogueKoreanOverlay {
  titleKo: string;
  settingKo: string;
  speakersKo: string[];
  linesKo: string[];
  comprehensionQuestionKo: {
    questionKo: string;
    optionsKo: string[];
    explanationKo: string;
  };
}

export const DIALOGUES_KOREAN_OVERLAY: Record<string, DialogueKoreanOverlay> = {
  'a11-u01': {
    titleKo: '새 이웃과의 인사',
    settingKo: '아침 시간, 도쿄 아파트 로비에서 나눈 첫인사입니다.',
    speakersKo: ['佐藤 (사토)', 'ミラー (밀러)', '佐藤 (사토)', 'ミラー (밀러)'],
    linesKo: [
      '좋은 아침입니다. 저는 사토입니다.',
      '좋은 아침입니다. 처음 뵙겠습니다. 저는 밀러입니다.',
      '밀러 씨는 학생입니까?',
      '아니요, 학생이 아닙니다. 회사원입니다. 잘 부탁드립니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '밀러 씨의 직업은 무엇입니까?',
      optionsKo: ['대학생입니다', '회사원입니다 (会社員)', '선생님입니다'],
      explanationKo: '밀러 씨가 「学生ではありません。会社員です。」(학생이 아닙니다. 회사원입니다.)라고 말했습니다.',
    },
  },
  'a11-u02': {
    titleKo: '교실 책상 위의 물건',
    settingKo: '교실 책상에 놓인 물건의 주인을 확인하는 두 학생의 대화입니다.',
    speakersKo: ['田中 (다나카)', 'アンナ (안나)', '田中 (다나카)', 'アンナ (안나)'],
    linesKo: [
      '실례지만, 이것은 당신의 사전입니까?',
      '아니요, 그것은 제 사전이 아닙니다. 선생님 것입니다.',
      '그렇군요. 이 일본어 노트도 선생님 것입니까?',
      '아니요, 그 노트는 제 것입니다. 감사합니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '책상 위의 일본어 노트는 누구의 것입니까?',
      optionsKo: ['선생님 것입니다', '안나 것입니다', '다나카 것입니다'],
      explanationKo: '안나가 「そのノートは私のです。」(그 노트는 제 것입니다.)라고 답했습니다.',
    },
  },
  'a11-u03': {
    titleKo: '백화점 층별 안내 묻기',
    settingKo: '백화점 안에서 직원에게 시설 위치를 묻는 상황입니다.',
    speakersKo: ['客 (손님)', '店員 (점원)', '客 (손님)', '店員 (점원)'],
    linesKo: [
      '실례합니다, 화장실은 어디입니까?',
      '화장실은 저쪽입니다. 엘리베이터 옆입니다.',
      '서점도 이 층입니까?',
      '아니요, 여기는 1층입니다. 서점은 3층입니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '서점은 어디에 있습니까?',
      optionsKo: ['1층 엘리베이터 옆', '3층 (三階)', '역 맞은편'],
      explanationKo: '점원이 「本屋は三階です。」(서점은 3층입니다.)라고 안내했습니다.',
    },
  },
  'a11-u04': {
    titleKo: '도서관 이용 시간',
    settingKo: '두 학생이 시립 도서관의 개관 시간을 확인하고 있습니다.',
    speakersKo: ['健太 (겐타)', '美咲 (미사키)', '健太 (겐타)', '美咲 (미사키)'],
    linesKo: [
      '지금 몇 시입니까?',
      '오전 8시 반입니다.',
      '도서관은 몇 시부터 몇 시까지입니까?',
      '9시부터 오후 7시까지입니다. 월요일은 휴관입니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '도서관은 몇 시에 문을 엽니까?',
      optionsKo: ['오전 8시 30분', '오전 9시 (九時から)', '오후 7시'],
      explanationKo: '미사키가 「九時から午後七時までです。」(9시부터 오후 7시까지입니다.)라고 설명했습니다.',
    },
  },
  'a11-u05': {
    titleKo: '역 근처의 조용한 공원',
    settingKo: '동네 공원 안에 무엇이 있는지 이야기를 나눕니다.',
    speakersKo: ['高橋 (다카하시)', 'リー (리)', '高橋 (다카하시)', 'リー (리)'],
    linesKo: [
      '역 앞에 큰 공원이 있네요.',
      '네. 공원 안에 예쁜 연못도 있어요.',
      '저기에 하얀 개가 있습니까?',
      '아니요, 개는 없습니다. 나무 아래에 고양이가 두 마리 있습니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '공원 나무 아래에는 어떤 동물이 있습니까?',
      optionsKo: ['하얀 개 한 마리', '고양이 두 마리 (猫が二匹)', '아무 동물도 없다'],
      explanationKo: '리가 「木の下に猫が二匹います。」(나무 아래에 고양이가 두 마리 있습니다.)라고 말했습니다.',
    },
  },
  'a11-u06': {
    titleKo: '매일 아침 식사 습관',
    settingKo: '직장 동료들이 모닝커피를 마시며 아침 습관을 이야기합니다.',
    speakersKo: ['山本 (야마모토)', 'エマ (엠마)', '山本 (야마모토)', 'エマ (엠마)'],
    linesKo: [
      '매일 아침 무엇을 먹습니까?',
      '빵과 달걀을 먹습니다. 그리고 커피를 마십니다.',
      '아침에 신문을 읽습니까?',
      '아니요, 신문은 읽지 않습니다. 음악을 듣습니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '엠마는 아침에 신문을 읽는 대신 무엇을 합니까?',
      optionsKo: ['텔레비전을 봅니다', '음악을 듣습니다 (音楽を聞きます)', '편지를 씁니다'],
      explanationKo: '엠마가 「新聞は読みません。音楽を聞きます。」라고 답했습니다.',
    },
  },
  'a11-u07': {
    titleKo: '주말 교토 여행 계획',
    settingKo: '일요일 교토 여행 교통편과 귀가 시간을 이야기합니다.',
    speakersKo: ['鈴木 (스즈키)', 'ダニエル (다니엘)', '鈴木 (스즈키)', 'ダニエル (다니엘)'],
    linesKo: [
      '일요일에는 어디에 갑니까?',
      '친구와 교토에 갑니다.',
      '버스로 갑니까?',
      '아니요, 전철로 갑니다. 밤 9시에 집에 돌아옵니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '다니엘은 교토에 어떻게 갑니까?',
      optionsKo: ['혼자 버스로', '친구와 함께 전철로 (友達と電車で)', '자전거로'],
      explanationKo: '다니엘이 친구와(友達と) 전철로(電車で行きます) 간다고 말했습니다.',
    },
  },
  'a11-u08': {
    titleKo: '퇴근 후 일본어 공부',
    settingKo: '평소 점심 식사 장소와 일본어 공부 습관을 묻는 대화입니다.',
    speakersKo: ['中村 (나카무라)', 'ソフィア (소피아)', '中村 (나카무라)', 'ソフィア (소피아)'],
    linesKo: [
      '평소 어디에서 점심을 먹습니까?',
      '회사 식당에서 먹습니다. 가끔 카페에서도 먹습니다.',
      '매일 집에서 일본어를 공부합니까?',
      '네, 매일 밤 한 시간 공부합니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '소피아는 평소 어디에서 점심을 먹습니까?',
      optionsKo: ['매일 집에서', '회사 식당에서 (会社の食堂で)', '도서관에서'],
      explanationKo: '소피아가 「会社の食堂で食べます。」(회사 식당에서 먹습니다.)라고 답했습니다.',
    },
  },
  'a11-u09': {
    titleKo: '새로 연 라멘 가게',
    settingKo: '추운 날, 새로 문을 연 라멘 가게 앞에서 나눈 대화입니다.',
    speakersKo: ['伊藤 (이토)', 'レオ (레오)', '伊藤 (이토)', 'レオ (레오)'],
    linesKo: [
      '오늘은 정말 춥네요.',
      '네. 저 새 가게 라멘은 맛있습니까?',
      '네, 아주 맛있어요. 그리고 비싸지 않아요.',
      '좋네요. 뜨거운 라멘은 참 좋지요.',
    ],
    comprehensionQuestionKo: {
      questionKo: '이토는 새 가게의 라멘을 어떻게 설명합니까?',
      optionsKo: ['비싸고 양이 적다', '아주 맛있고 비싸지 않다 (おいしくて高くない)', '차갑고 달다'],
      explanationKo: '이토가 「とてもおいしいですよ。そして高くないです。」라고 설명했습니다.',
    },
  },
  'a11-u10': {
    titleKo: '좋아하는 음악과 스포츠',
    settingKo: '같은 반 친구들이 서로의 취미를 알아가는 대화입니다.',
    speakersKo: ['小林 (고바야시)', 'マリア (마리아)', '小林 (고바야시)', 'マリア (마리아)'],
    linesKo: [
      '마리아 씨는 어떤 음악을 좋아합니까?',
      '조용한 음악을 좋아합니다. 피아노도 좋아합니다.',
      '스포츠도 좋아합니까?',
      '테니스를 좋아하지만, 그다지 잘하지는 못합니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '마리아는 테니스에 대해 무엇이라고 말합니까?',
      optionsKo: ['테니스를 싫어한다', '테니스를 좋아하지만 아직 아주 잘하지는 못한다', '전문 테니스 강사이다'],
      explanationKo: '마리아가 「テニスが好きですが、あまり上手ではありません。」라고 말했습니다.',
    },
  },
  'a12-u01': {
    titleKo: '지난 주말 이야기',
    settingKo: '월요일 아침 사무실에서 지난 주말에 한 일을 이야기합니다.',
    speakersKo: ['加藤 (가토)', 'ベン (벤)', '加藤 (가토)', 'ベン (벤)'],
    linesKo: [
      '어제 어딘가에 갔습니까?',
      '네, 친구와 미술관에 갔습니다. 그리고 사진을 보았습니다.',
      '저녁은 밖에서 먹었습니까?',
      '아니요, 밖에서는 먹지 않았습니다. 집에서 카레를 만들었습니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '벤은 어제 저녁 식사를 어떻게 했습니까?',
      optionsKo: ['미술관 근처 식당에서 먹었다', '집에서 카레를 만들어 먹었다 (家でカレーを作りました)', '저녁을 먹지 않았다'],
      explanationKo: '벤이 「外では食べませんでした。家でカレーを作りました。」라고 말했습니다.',
    },
  },
  'a12-u02': {
    titleKo: '여름 축제 소감',
    settingKo: '지난주 지역 여름 축제가 어땠는지 친구에게 묻고 있습니다.',
    speakersKo: ['吉田 (요시다)', 'ハンナ (한나)', '吉田 (요시다)', 'ハンナ (한나)'],
    linesKo: [
      '지난주 축제는 어땠습니까?',
      '매우 활기찼습니다. 그리고 즐거웠습니다.',
      '날씨도 좋았습니까?',
      '낮에는 조금 더웠지만, 밤에는 선선했습니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '축제 날 밤 날씨는 어땠습니까?',
      optionsKo: ['비가 오고 추웠다', '선선하고 쾌적했다 (夜は涼しかったです)', '밤새 매우 더웠다'],
      explanationKo: '한나가 「昼は少し暑かったですが、夜は涼しかったです。」라고 말했습니다.',
    },
  },
  'a12-u03': {
    titleKo: '바쁜 아침 일과',
    settingKo: '출근 전 매일 아침의 일과 순서를 이야기합니다.',
    speakersKo: ['松本 (마쓰모토)', 'オリビア (올리비아)', '松本 (마쓰모토)', 'オリビア (올리비아)'],
    linesKo: [
      '매일 아침 몇 시에 일어납니까?',
      '6시에 일어나서 공원을 산책합니다.',
      '그다음에는 무엇을 합니까?',
      '샤워를 하고 아침을 먹고 8시에 집을 나섭니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '올리비아는 6시에 일어난 직후에 무엇을 합니까?',
      optionsKo: ['곧바로 출근한다', '공원을 산책한다 (公園を散歩します)', '텔레비전을 본다'],
      explanationKo: '올리비아가 「六時に起きて、公園を散歩します。」라고 설명했습니다.',
    },
  },
  'a12-u04': {
    titleKo: '교실에서 질문하고 부탁하기',
    settingKo: '학생이 선생님께 한자 읽는 법을 정중히 묻고 있습니다.',
    speakersKo: ['学生 (학생)', '先生 (선생님)', '学生 (학생)', '先生 (선생님)'],
    linesKo: [
      '선생님, 실례합니다. 잠시 괜찮으신가요?',
      '네, 말씀하세요. 이 페이지에 대한 질문인가요?',
      '네. 이 한자의 읽는 법을 알려 주세요.',
      '좋아요. 여기에 후리가나를 적어 보세요. 한 번 더 천천히 읽어 줄게요.',
    ],
    comprehensionQuestionKo: {
      questionKo: '학생은 선생님께 무엇을 부탁했습니까?',
      optionsKo: ['창문을 닫아 달라고 했다', '한자 읽는 법을 알려 달라고 했다 (漢字の読み方を教えてください)', '사전을 빌려 달라고 했다'],
      explanationKo: '학생이 「この漢字の読み方を教えてください。」라고 요청했습니다.',
    },
  },
  'a12-u05': {
    titleKo: '토요일 약속 잡기',
    settingKo: '두 친구가 함께 영화를 보기로 시간과 장소를 정합니다.',
    speakersKo: ['井上 (이노우에)', 'ルーカス (루카스)', '井上 (이노우에)', 'ルーカス (루카스)'],
    linesKo: [
      '이번 주 토요일에 같이 영화 보지 않겠어요?',
      '좋네요. 꼭 같이 갑시다.',
      '몇 시에 어디에서 만날까요?',
      '2시에 역 북쪽 출구에서 만납시다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '이노우에와 루카스는 언제 어디에서 만나기로 했습니까?',
      optionsKo: ['2시에 역 북쪽 출구에서 (二時に駅の北口で)', '6시에 영화관 안에서', '일요일 아침 카페에서'],
      explanationKo: '루카스가 「二時に駅の北口で会いましょう。」라고 제안했습니다.',
    },
  },
  'a12-u06': {
    titleKo: '카페에서 점심 주문하기',
    settingKo: '동네 카페에서 샌드위치와 음료를 주문하는 상황입니다.',
    speakersKo: ['店員 (점원)', '客 (손님)', '店員 (점원)', '客 (손님)'],
    linesKo: [
      '어서 오세요. 주문은 결정하셨습니까?',
      '네. 샌드위치 하나와 따뜻한 커피 두 잔 주세요.',
      '알겠습니다. 모두 합쳐 1,200엔입니다.',
      '카드로 결제할게요.',
    ],
    comprehensionQuestionKo: {
      questionKo: '손님은 무엇을 주문했습니까?',
      optionsKo: ['샌드위치 두 개와 차 한 잔', '샌드위치 하나와 따뜻한 커피 두 잔', '케이크 세 개와 물'],
      explanationKo: '손님이 「サンドイッチを一つとホットコーヒーを二杯ください。」라고 주문했습니다.',
    },
  },
  'a12-u07': {
    titleKo: '비 오는 오후의 전화 통화',
    settingKo: '버스를 기다리며 친구와 통화하는 상황입니다.',
    speakersKo: ['木村 (기무라)', 'サラ (사라)', '木村 (기무라)', 'サラ (사라)'],
    linesKo: [
      '여보세요, 지금 어디에 있습니까?',
      '지금 역 앞에서 버스를 기다리고 있어요.',
      '밖에는 벌써 비가 오고 있나요?',
      '네, 오고 있어요. 하지만 우산을 가지고 있어서 괜찮아요.',
    ],
    comprehensionQuestionKo: {
      questionKo: '사라는 지금 무엇을 하고 있습니까?',
      optionsKo: ['우산 없이 공원을 걷고 있다', '역 앞에서 버스를 기다리고 있다 (バスを待っています)', '집에서 요리하고 있다'],
      explanationKo: '사라가 「今、駅の前でバスを待っています。」라고 답했습니다.',
    },
  },
  'a12-u08': {
    titleKo: '여름휴가 소망 이야기',
    settingKo: '다음 휴가에 하고 싶은 일과 갖고 싶은 물건을 이야기합니다.',
    speakersKo: ['林 (하야시)', 'ノア (노아)', '林 (하야시)', 'ノア (노아)'],
    linesKo: [
      '다음 휴가에 어디에 가고 싶습니까?',
      '홋카이도에 가고 싶습니다. 맛있는 초밥을 먹고 싶습니다.',
      '좋네요. 저는 새 카메라를 갖고 싶습니다.',
      '그럼 토요일에 카메라 가게를 보러 갑시다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '하야시가 갖고 싶어 하는 물건은 무엇입니까?',
      optionsKo: ['새 자전거', '새 카메라 (新しいカメラが欲しい)', '기차표'],
      explanationKo: '하야시가 「私は新しいカメラが欲しいです。」라고 말했습니다.',
    },
  },
  'a12-u09': {
    titleKo: '오늘 일찍 귀가하는 이유',
    settingKo: '오후 일정을 마치고 일찍 돌아가는 이유를 설명합니다.',
    speakersKo: ['斎藤 (사이토)', 'クララ (클라라)', '斎藤 (사이토)', 'クララ (클라라)'],
    linesKo: [
      '오늘은 벌써 집에 갑니까?',
      '네, 내일 아침이 일러서 오늘은 일찍 돌아갑니다.',
      '내일 무슨 일이 있습니까?',
      '일본어 시험이 있어서 오늘 밤 집에서 복습합니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '클라라가 일찍 귀가해 오늘 밤 복습하려는 이유는 무엇입니까?',
      optionsKo: ['내일 일본어 시험이 있어서 (日本語のテストがありますから)', '전철이 일찍 끊겨서', '친구가 놀러 와서'],
      explanationKo: '클라라가 「日本語のテストがありますから、今晩家で復習します。」라고 설명했습니다.',
    },
  },
  'a12-u10': {
    titleKo: '계절과 음식 비교하기',
    settingKo: '일본의 좋아하는 계절과 가장 좋아하는 요리를 비교해 이야기합니다.',
    speakersKo: ['山口 (야마구치)', 'アレックス (알렉스)', '山口 (야마구치)', 'アレックス (알렉스)'],
    linesKo: [
      '봄과 가을 중에서 어느 쪽을 더 좋아합니까?',
      '저는 가을 쪽이 더 좋습니다. 단풍이 아주 예쁘니까요.',
      '일본 요리 중에서 무엇을 가장 좋아합니까?',
      '덴푸라(튀김)를 가장 좋아합니다.',
    ],
    comprehensionQuestionKo: {
      questionKo: '알렉스가 더 좋아하는 계절과 가장 좋아하는 일본 요리는 무엇입니까?',
      optionsKo: ['봄과 라멘', '가을과 덴푸라 (秋のほうが好き・てんぷらが一番好き)', '겨울과 카레'],
      explanationKo: '알렉스가 「秋のほうが好きです」와 「てんぷらが一番好きです」라고 답했습니다.',
    },
  },
};

export function localizeDialogue(
  dialogue: UnitDialogueStory,
  lang: UiLanguage = 'en'
): UnitDialogueStory {
  if (lang === 'de') {
    const ovDe = getUnitDialogueDeOverlay(dialogue.unitId);
    const missing = 'Deutsche Übersetzung für diesen Dialog ist derzeit nicht verfügbar.';
    if (!ovDe) {
      return {
        ...dialogue,
        title: dialogue.japaneseTitle,
        setting: missing,
        lines: dialogue.lines.map((line) => ({
          ...line,
          english: missing,
        })),
        comprehensionQuestion: {
          ...dialogue.comprehensionQuestion,
          question: missing,
          options: dialogue.comprehensionQuestion.options.map((_, i) => `Option ${i + 1}`),
          explanation: missing,
        },
      };
    }
    return {
      ...dialogue,
      title: ovDe.titleDe || dialogue.japaneseTitle,
      setting: ovDe.settingDe || missing,
      lines: dialogue.lines.map((line, i) => ({
        ...line,
        speaker: ovDe.speakersDe?.[i] || line.speaker,
        english: ovDe.lineTranslationsDe[i] || missing,
      })),
      comprehensionQuestion: {
        ...dialogue.comprehensionQuestion,
        question: ovDe.questionDe || missing,
        options:
          ovDe.optionsDe.length === dialogue.comprehensionQuestion.options.length
            ? ovDe.optionsDe
            : dialogue.comprehensionQuestion.options.map((_, i) => `Option ${i + 1}`),
        explanation: ovDe.explanationDe || missing,
      },
    };
  }
  if (lang !== 'ko') return dialogue;
  const ov = DIALOGUES_KOREAN_OVERLAY[dialogue.unitId];
  const missingKo = '이 대화의 한국어 번역이 아직 준비되지 않았습니다.';
  if (!ov) {
    return {
      ...dialogue,
      title: dialogue.japaneseTitle,
      setting: missingKo,
      lines: dialogue.lines.map((line) => ({
        ...line,
        english: missingKo,
      })),
      comprehensionQuestion: {
        ...dialogue.comprehensionQuestion,
        question: missingKo,
        options: dialogue.comprehensionQuestion.options.map((_, i) => `선택지 ${i + 1}`),
        explanation: missingKo,
      },
    };
  }
  return {
    ...dialogue,
    title: ov.titleKo,
    setting: ov.settingKo,
    lines: dialogue.lines.map((line, i) => ({
      ...line,
      speaker: ov.speakersKo[i] || line.speaker,
      english: ov.linesKo[i] || missingKo,
    })),
    comprehensionQuestion: {
      ...dialogue.comprehensionQuestion,
      question: ov.comprehensionQuestionKo.questionKo,
      options: ov.comprehensionQuestionKo.optionsKo,
      explanation: ov.comprehensionQuestionKo.explanationKo,
    },
  };
}
