import { LevelId } from '../types/curriculum';

export interface UnitQuickCheckItem {
  id: string;
  unitId: string;
  level: LevelId;
  prompt: string;
  promptKo: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  targetId: string;
}

export type CompactUnitCheckTuple = [
  unitId: string,
  level: LevelId,
  prompt: string,
  promptKo: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
  targetId: string,
];

export function expandUnitCheckItems(tuples: CompactUnitCheckTuple[]): UnitQuickCheckItem[] {
  const perUnit: Record<string, number> = {};
  return tuples.map(([unitId, level, prompt, promptKo, options, correctIndex, explanation, targetId]) => {
    perUnit[unitId] = (perUnit[unitId] || 0) + 1;
    const seq = String(perUnit[unitId]).padStart(2, '0');
    return {
      id: `uc-${unitId}-${seq}`,
      unitId,
      level,
      prompt,
      promptKo,
      options,
      correctIndex,
      explanation,
      targetId,
    };
  });
}

// 68 units (A1.1, A1.2, A2.1, A2.2, B1.1, B1.2) × 2 unseen held-out items = 136 items
const RAW_A1_B1_UNIT_CHECKS: CompactUnitCheckTuple[] = [
  // A1.1 (10 units × 2 = 20)
  ['a11-u01', 'A1.1', 'Choose the polite negative copula: 佐藤さんは医者（　）。', '정중 부정 서술어를 고르세요: 佐藤さんは医者（　）。', ['です', 'ではありません', 'ます', 'か'], 1, 'ではありません is the polite negative copula for nouns.', 'G002'],
  ['a11-u01', 'A1.1', 'Mark inclusion ("also"): キムさんは学生です。パクさん（　）学生です。', '"~도"에 해당하는 조사를 고르세요.', ['は', 'が', 'も', 'を'], 2, 'も replaces は to express "also / too".', 'G003'],
  ['a11-u02', 'A1.1', 'Point to a bag right next to the listener: （　）はあなたのカバンですか。', '상대방 가까이에 있는 가방을 가리킬 때 쓰는 지시어는?', ['これ', 'それ', 'あれ', 'どれ'], 1, 'それ refers to an object near the listener.', 'G004'],
  ['a11-u02', 'A1.1', 'Attach demonstrative before a noun: （　）雑誌は図書館の本です。', '명사 앞에 붙는 지시어를 고르세요: （　）雑誌は図書館の本です。', ['これ', 'この', 'ここ', 'どれ'], 1, 'この directly modifies a following noun.', 'G005'],
  ['a11-u03', 'A1.1', 'Ask where the elevator is: エレベーターは（　）ですか。', '장소를 묻는 의문사를 고르세요.', ['だれ', 'どれ', 'どこ', 'いつ'], 2, 'どこ asks for a place or location.', 'G007'],
  ['a11-u03', 'A1.1', 'Refer to a clinic far from both speakers: （　）が新しいクリニックです。', '화자와 청자 모두에게 먼 장소를 가리키는 말은?', ['ここ', 'そこ', 'あそこ', 'これ'], 2, 'あそこ refers to a place far from both speaker and listener.', 'G008'],
  ['a11-u04', 'A1.1', 'State opening hours "from 9 to 5": 九時（　）五時まで開いています。', '시작 시점을 나타내는 조사는?', ['に', 'から', 'で', 'へ'], 1, 'から marks the starting point of time or space.', 'G010'],
  ['a11-u04', 'A1.1', 'Ask the day of the week: きょうは（　）ですか。', '요일을 묻는 표현을 고르세요.', ['何時', '何歳', '何曜日', 'いくら'], 2, '何曜日 asks which day of the week it is.', 'G011'],
  ['a11-u05', 'A1.1', 'State a cat is under the chair: いすの下にねこが（　）。', '동물의 존재를 나타내는 동사는?', ['あります', 'います', 'です', 'します'], 1, 'います is used for animate beings (people and animals).', 'G013'],
  ['a11-u05', 'A1.1', 'State a mailbox exists in front of the post office: 郵便局の前にポストが（　）。', '사물의 존재를 나타내는 동사는?', ['います', 'あります', 'いきます', 'みます'], 1, 'あります expresses existence of inanimate objects.', 'G012'],
  ['a11-u06', 'A1.1', 'Mark the direct object: 毎朝、新聞（　）読みます。', '직접 목적격 조사를 고르세요.', ['に', 'で', 'を', 'が'], 2, 'を marks the direct object of transitive verbs like 読みます.', 'G016'],
  ['a11-u06', 'A1.1', 'Polite negative non-past of 飲みます: 夜はお茶を（　）。', '飲みます의 정중 부정형은?', ['飲みます', '飲みません', '飲みました', '飲まないですます'], 1, 'Polite negative non-past changes 〜ます to 〜ません.', 'G015'],
  ['a11-u07', 'A1.1', 'Mark means of transport: 自転車（　）駅まで行きます。', '교통수단을 나타내는 조사는?', ['に', 'へ', 'で', 'と'], 2, 'で marks the vehicle or means of transportation.', 'G019'],
  ['a11-u07', 'A1.1', 'Mark companion ("with a friend"): 友だち（　）京都へ来ます。', '동행자를 나타내는 조사는?', ['と', 'で', 'を', 'へ'], 0, 'と marks the person accompanying an action.', 'G020'],
  ['a11-u08', 'A1.1', 'Choose frequency adverb requiring negative verb: コーヒーは（　）飲みません。', '부정형과 호응하는 빈도 부사는?', ['とても', 'よく', 'あまり', '毎日'], 2, 'あまり ("not very much") pairs with negative predicates.', 'G022'],
  ['a11-u08', 'A1.1', 'Mark specific clock time: 毎朝、六時半（　）起きます。', '구체적인 시각 뒤에 붙는 조사는?', ['で', 'に', 'を', 'へ'], 1, 'に marks specific points in time like clock hours.', 'G021'],
  ['a11-u09', 'A1.1', 'Polite negative of 高い (expensive): この時計はあまり（　）。', '高い의 정중 부정형은?', ['高くないです', '高いではないです', '高くありませんでした', '高いじゃないです'], 0, 'い-adjectives replace final い with くないです in present negative.', 'G024'],
  ['a11-u09', 'A1.1', 'Irregular negative of いい (good): きょうは天気があまり（　）。', 'いい의 올바른 부정형은?', ['いくないです', 'よくないです', 'いいじゃないです', 'よかったです'], 1, 'いい conjugates from its stem よ- → よくないです.', 'G023'],
  ['a11-u10', 'A1.1', 'Modify a noun with な-adjective きれい: （　）公園ですね。', 'な형용사 きれい가 명사를 수식할 때의 형태는?', ['きれいの', 'きれいな', 'きれいく', 'きれいで'], 1, 'な-adjectives take な when directly modifying a noun.', 'G025'],
  ['a11-u10', 'A1.1', 'Mark object of 好きです: 私は日本の音楽（　）好きです。', '好きです 앞에서 선호 대상을 표시하는 조사는?', ['を', 'に', 'が', 'で'], 2, '好きです / 嫌いです mark their target with が.', 'G025'],

  // A1.2 (10 units × 2 = 20)
  ['a12-u01', 'A1.2', 'Polite past negative of 買います: きのうは何も（　）。', '買います의 정중 과거 부정형은?', ['買いません', '買いました', '買いませんでした', '買わなかったます'], 2, 'Polite past negative ends in 〜ませんでした.', 'G027'],
  ['a12-u01', 'A1.2', 'Choose time word meaning "last week": （　）、友だちと映画を見ました。', '"지난주"를 뜻하는 시간 표현은?', ['来週', '今週', '先週', '毎週'], 2, '先週 means "last week" and pairs with past tense.', 'G028'],
  ['a12-u02', 'A1.2', 'Past affirmative of 楽しい (fun): 旅行はとても（　）。', '楽しい의 정중 과거 긍정형은?', ['楽しいでした', '楽しかったです', '楽しくなかったです', '楽しいかったです'], 1, 'い-adjectives drop い and add かったです for polite past.', 'G029'],
  ['a12-u02', 'A1.2', 'Past negative of 静か (quiet): そのカフェはあまり（　）。', 'な형용사 静か의 정중 과거 부정형은?', ['静かくなかったです', '静かではありませんでした', '静かでした', '静かかったでした'], 1, 'な-adjectives take ではありませんでした in polite past negative.', 'G031'],
  ['a12-u03', 'A1.2', 'Link two sequential actions: 朝シャワーを（　）、会社へ行きます。', '두 동작을 순서대로 잇는 て형은?', ['浴びます', '浴びて', '浴びた', '浴びない'], 1, 'Use て-form (浴びて) to chain sequential actions.', 'G032'],
  ['a12-u03', 'A1.2', 'Express "after doing X": 宿題をして（　）、ゲームをします。', '"~한 후에"를 뜻하는 연결 표현은?', ['まで', 'から', 'ので', 'が'], 1, 'Vて + から clearly highlights "after completing V1, do V2".', 'G033'],
  ['a12-u04', 'A1.2', 'Make a polite request ("please write"): ここに住所を（　）。', '정중하게 부탁하는 표현을 고르세요.', ['書きます', '書いてください', '書いたください', '書くください'], 1, 'Vて + ください forms a polite request (書く → 書いて).', 'G035'],
  ['a12-u04', 'A1.2', 'Ask someone to speak slowly: すみません、もう少し（　）話してください。', '"천천히"에 해당하는 부사는?', ['はやく', 'ゆっくり', 'たくさん', 'ぜんぜん'], 1, 'ゆっくり means "slowly / calmly".', 'G036'],
  ['a12-u05', 'A1.2', 'Polite invitation ("Won’t you go together?"): 一緒に昼ごはんを食べ（　）。', '상대방을 정중히 권유하는 표현은?', ['ましたか', 'ませんか', 'てください', 'たいです'], 1, '〜ませんか politely invites someone ("Would you like to...?").', 'G037'],
  ['a12-u05', 'A1.2', 'Agree warmly ("Yes, let’s!"): ええ、ぜひ行き（　）。', '제안에 호응해 "갑시다"라고 답하는 형태는?', ['ませんか', 'ましょう', 'ませんでした', 'ません'], 1, '〜ましょう expresses "Let’s do..." in agreement or proposal.', 'G038'],
  ['a12-u06', 'A1.2', 'Counter for flat sheets of paper: コピー用紙を三（　）ください。', '종이처럼 얇고 납작한 물건을 세는 조수사는?', ['本', '枚', '杯', '匹'], 1, '枚 counts thin, flat objects such as paper, tickets, and shirts.', 'G040'],
  ['a12-u06', 'A1.2', 'Counter for cups of coffee: ホットコーヒーを二（　）お願いします。', '음료 잔 수를 세는 조수사는?', ['本', '枚', '杯', '冊'], 2, '杯 counts cups, glasses, and bowls of drinks or food.', 'G040'],
  ['a12-u07', 'A1.2', 'Describe ongoing rain right now: 外は今、雨が（　）。', '현재 진행 중인 동작을 나타내는 표현은?', ['降ります', '降っています', '降りました', '降ってください'], 1, 'Vて + います expresses an action in progress right now.', 'G042'],
  ['a12-u07', 'A1.2', 'State current place of residence: 姉は札幌に（　）。', '거주 상태를 나타내는 자연스러운 표현은?', ['住みます', '住んでいます', '住みました', '住んでください'], 1, '住んでいます expresses the ongoing state of living somewhere.', 'G043'],
  ['a12-u08', 'A1.2', 'Express wanting to visit Kyoto: いつか京都へ（　）。', '"가고 싶다"를 나타내는 표현은?', ['行きますたい', '行きたいです', '行ってほしい', '行くほしい'], 1, 'V-stem + たいです expresses the speaker’s desire to do an action.', 'G045'],
  ['a12-u08', 'A1.2', 'Express wanting a new camera: 新しいカメラ（　）欲しいです。', '欲しいです 앞에서 대상을 표시하는 조사는?', ['を', 'に', 'が', 'で'], 2, '欲しいです marks the desired object with が.', 'G046'],
  ['a12-u09', 'A1.2', 'Give a simple reason ("because it’s cold"): 今日は寒い（　）、コートを着ます。', '이유를 나타내는 접속조사는?', ['が', 'から', 'と', 'や'], 1, 'から connects a reason clause to its consequence.', 'G047'],
  ['a12-u09', 'A1.2', 'Express mild contrast ("It’s small, but convenient"): この部屋は狭い（　）、とても便利です。', '대조를 나타내는 접속조사는?', ['から', 'が', 'ので', 'と'], 1, 'が links two contrasting clauses politely.', 'G048'],
  ['a12-u10', 'A1.2', 'Ask which of two choices someone prefers: 紅茶と緑茶と（　）が好きですか。', '둘 중 어느 쪽을 묻는 의문사는?', ['どれ', 'どちら', 'どこ', 'なに'], 1, 'どちら asks "which of the two".', 'G049'],
  ['a12-u10', 'A1.2', 'State superlative favorite: 果物の中でりんごが（　）好きです。', '최상급("가장")을 나타내는 표현은?', ['もっと', '一番', 'ほう', 'より'], 1, '一番 marks the number-one choice within a group.', 'G050'],

  // A2.1 (12 units × 2 = 24)
  ['a21-u01', 'A2.1', 'Plain form of polite 食べます: 辞書形はどれですか。', '食べます의 보통체(사전형)는?', ['食べだ', '食べる', '食べて', '食べた'], 1, 'Ichidan verb 食べます has dictionary form 食べる.', 'G051'],
  ['a21-u01', 'A2.1', 'Plain negative of noun 学生だ: 彼は学生（　）。', '명사 보통체 부정형은?', ['じゃない', 'くない', 'ではないます', 'ないだ'], 0, 'Nouns take じゃない (or ではない) in plain negative.', 'G053'],
  ['a21-u02', 'A2.1', 'Plain negative (ない-form) of Godan 待つ: そんなに長く（　）。', '5단 동사 待つ의 ない형은?', ['待ない', '待たない', '待ちない', '待てない'], 1, 'Godan -つ shifts to -た + ない → 待たない.', 'G054'],
  ['a21-u02', 'A2.1', 'Plain past (た-form) of 急ぐ: 駅まで（　）。', '急ぐ의 た형은?', ['急いだ', '急いた', '急った', '急んだ'], 0, 'Godan -ぐ takes voiced -いだ → 急いだ.', 'G055'],
  ['a21-u03', 'A2.1', 'List representative weekend actions: 休日は掃除を（　）散歩したりします。', '대표 동작을 열거하는 표현은?', ['して', 'したり', 'したら', 'しから'], 1, '〜たり〜たりする lists representative actions.', 'G058'],
  ['a21-u03', 'A2.1', 'Stack two reasons naturally: この店は近い（　）、値段も手頃だ。', '이유를 덧붙여 나열하는 접속조사는?', ['し', 'て', 'たら', 'ば'], 0, '〜し connects multiple supporting qualities or reasons.', 'G059'],
  ['a21-u04', 'A2.1', 'Polite negative request ("Please don’t forget"): 傘を（　）。', '"잊지 말아 주세요"의 올바른 형태는?', ['忘れなくてください', '忘れないでください', '忘れてくださいません', '忘れないください'], 1, 'Vない + でください forms a polite negative request.', 'G060'],
  ['a21-u04', 'A2.1', 'Offer help politely ("Shall I carry that?"): 重そうですね。お荷物を持ち（　）。', '도움을 제안할 때 쓰는 표현은?', ['ませんか', 'ましょうか', 'てください', 'ないでください'], 1, '〜ましょうか offers to perform an action for the listener.', 'G062'],
  ['a21-u05', 'A2.1', 'Express prohibition ("Must not enter"): 関係者以外はここに（　）。', '금지를 나타내는 표현은?', ['入ってもいいです', '入ってはいけません', '入らなくてもいいです', '入ってください'], 1, 'Vて + はいけません states a rule or prohibition.', 'G064'],
  ['a21-u05', 'A2.1', 'Express lack of necessity ("Don’t have to hurry"): 時間は十分あるので、（　）。', '"서두르지 않아도 된다"의 표현은?', ['急いでもいいです', '急がなくてもいいです', '急いではいけません', '急がなければなりません'], 1, 'Vなく + てもいいです expresses "do not have to".', 'G065'],
  ['a21-u06', 'A2.1', 'Describe a personal routine rule: 毎晩、寝る前にストレッチを（　）。', '스스로 정한 습관을 나타내는 표현은?', ['することにしている', 'ことになっている', 'てある', 'たことがある'], 0, '〜ことにしている expresses a self-maintained habit.', 'G068'],
  ['a21-u06', 'A2.1', 'Describe visible resultant state of a window: あ、窓が（　）よ。閉めよう。', '열려 있는 상태(결과 상태)를 나타내는 표현은?', ['開けています', '開いています', '開きます', '開けました'], 1, 'Intransitive 開く + ている describes the state of being open.', 'G067'],
  ['a21-u07', 'A2.1', 'Talk about past life experience: 北海道でスキーを（　）があります。', '경험 유무를 말하는 표현은?', ['すること', 'したこと', 'していること', 'しないこと'], 1, 'Vた + ことがある expresses having experienced something before.', 'G069'],
  ['a21-u07', 'A2.1', 'Deny ever trying something: まだ一度も納豆を食べたことが（　）。', '한 번도 해 본 적이 없다고 말할 때는?', ['ないです', 'あるです', 'いません', 'しません'], 0, 'Experience negation uses たことがない(です) / たことがありません.', 'G070'],
  ['a21-u08', 'A2.1', 'Describe a third person’s visible desire: 弟は新しい自転車を（　）。', '제3자의 희망을 나타내는 표현은?', ['欲しいです', '欲しがっています', '欲しいと思いますか', '欲したいです'], 1, 'Third-person observable desire uses 〜たがっている / 欲しがっている.', 'G072'],
  ['a21-u08', 'A2.1', 'Express wanting someone else to help: 君にもこの企画に参加して（　）。', '상대방이 해 주기를 바랄 때 쓰는 표현은?', ['たい', 'ほしい', 'たがる', 'みたい'], 1, 'Vて + ほしい expresses wanting another person to do V.', 'G073'],
  ['a21-u09', 'A2.1', 'Potential form of Godan 泳ぐ: 彼は一キロ（　）。', '5단 동사 泳ぐ의 가능형은?', ['泳げる', '泳ぐれる', '泳がれる', '泳ぎる'], 0, 'Godan verbs shift -u to -e + る → 泳げる.', 'G075'],
  ['a21-u09', 'A2.1', 'Express ability with 〜ことができる: ここでインターネットを使う（　）。', '〜ことができる의 올바른 접속은?', ['ことができる', 'ことがいる', 'のができる', 'てできる'], 0, 'Dictionary form + ことができる expresses ability or feasibility.', 'G076'],
  ['a21-u10', 'A2.1', 'State a personal intention: 来年の夏は福岡へ引っ越す（　）です。', '개인의 의도를 나타내는 표현은?', ['つもり', 'こと', 'はず', 'ため'], 0, 'Vる + つもりだ expresses personal intention.', 'G078'],
  ['a21-u10', 'A2.1', 'Express a tentative plan with volitional: 週末は部屋を片付け（　）と思っています。', '의지형과 결합해 계획을 말하는 표현은?', ['よう', 'る', 'た', 'ない'], 0, 'Ichidan volitional (片付けよう) + と思っている expresses a held intention.', 'G080'],
  ['a21-u11', 'A2.1', 'Compare two options ("Train is faster than bus"): バス（　）電車のほうが早いです。', '비교 기준을 나타내는 조사는?', ['ほど', 'より', 'から', 'まで'], 1, 'AよりBのほうが means "B is more ... than A".', 'G081'],
  ['a21-u11', 'A2.1', 'Negative comparison ("Not as cold as yesterday"): 今日は昨日（　）寒くないです。', '부정 비교("~만큼 ~하지 않다")에 쓰이는 표현은?', ['より', 'ほど', 'ほう', '一番'], 1, 'Aほど〜ない means "not as ... as A".', 'G082'],
  ['a21-u12', 'A2.1', 'Casual volitional of 行く ("Let’s go"): そろそろ駅へ（　）か。', '行く의 보통체 의지형(권유)은?', ['行こう', '行よう', '行ろう', '行くよう'], 0, 'Godan -く shifts to -こう → 行こう.', 'G084'],
  ['a21-u12', 'A2.1', 'Softly decline an invitation: その日は（　）用事があって…。', '거절을 부드럽게 완곡화할 때 자주 쓰는 부사는?', ['とても', 'ちょっと', 'きっと', 'ぜひ'], 1, 'ちょっと softens a refusal politely in Japanese.', 'G085'],

  // A2.2 (12 units × 2 = 24)
  ['a22-u01', 'A2.2', 'Attach ので after a noun (雨): 雨（　）、試合は中止になった。', '명사 뒤에 ので가 붙을 때의 형태는?', ['ので', 'なので', 'だので', 'のので'], 1, 'Nouns and な-adjectives take な before ので → 雨なので.', 'G086'],
  ['a22-u01', 'A2.2', 'Provide background explanation politely: すみません、道に迷ってしまった（　）。', '상황을 설명할 때 쓰는 표현은?', ['んです', 'はずです', 'そうです', 'つもりです'], 0, '〜んです / 〜のです frames an explanation connected to the context.', 'G087'],
  ['a22-u02', 'A2.2', 'Describe two simultaneous actions by same subject: コーヒーを飲み（　）、新聞を読む。', '동일 주체의 동시 동작 연결형은?', ['ながら', 'あいだに', 'まま', 'あとで'], 0, 'V-stem + ながら indicates doing two actions at the same time.', 'G089'],
  ['a22-u02', 'A2.2', 'Event occurring during an interval: 留守の（　）、宅配便が来たようだ。', '일정 기간 중 한 시점에 일어난 일을 나타내는 표현은?', ['ながら', '間に', '前に', 'あとで'], 1, '間に marks an event happening at some point during a span.', 'G090'],
  ['a22-u03', 'A2.2', 'State "before entering the room": 部屋に入る（　）、ノックしてください。', '"~하기 전에"를 뜻하는 형태는?', ['前に', 'あとで', 'ながら', 'うちに'], 0, 'Vる + 前に always uses the dictionary (non-past) form.', 'G092'],
  ['a22-u03', 'A2.2', 'Distinguish tense before とき ("before arriving at the station" vs "after arriving"): 駅に（　）とき、切符を買った。（駅に着く前）', '동작 완료 전 시점을 나타내는 とき 접속은?', ['着いた', '着く', '着いて', '着かない'], 1, 'Vる + とき denotes before completion of the action; Vた + とき denotes after.', 'G094'],
  ['a22-u04', 'A2.2', 'I received a notebook from a senior: 先輩（　）ノートをもらいました。', 'もらう에서 주는 사람을 표시하는 조사는?', ['が', 'に', 'を', 'へ'], 1, 'もらう marks the giver with に (or から).', 'G096'],
  ['a22-u04', 'A2.2', 'Friend gave my younger sister a gift (toward in-group): 友だちが妹に花を（　）。', '내집단(여동생)에게 주는 방향의 동사는?', ['あげた', 'くれた', 'もらった', 'やった'], 1, 'くれる is required when the recipient is the speaker or speaker’s in-group.', 'G097'],
  ['a22-u05', 'A2.2', 'Express necessity ("must submit"): 明日までに書類を出さ（　）。', '의무("~해야 한다")의 올바른 형태는?', ['なければならない', 'なくてもいい', 'てはいけない', 'たほうがいい'], 0, 'Vない-stem + なければならない expresses obligation.', 'G098'],
  ['a22-u05', 'A2.2', 'Give negative advice ("Better not overwork"): 無理を（　）ほうがいいですよ。', '부정 조언("~하지 않는 편이 좋다")의 접속은?', ['しなかった', 'しない', 'してない', 'するな'], 1, 'Negative advice uses plain negative Vない + ほうがいい.', 'G100'],
  ['a22-u06', 'A2.2', 'Chain two い-adjectives: このかばんは（　）丈夫です。', 'い형용사 軽い를 뒤 절과 연결하는 형태는?', ['軽いと', '軽くて', '軽いで', '軽いな'], 1, 'い-adjectives connect via 〜くて → 軽くて.', 'G102'],
  ['a22-u06', 'A2.2', 'Describe a physical trait using は〜が: あの人は背（　）高いです。', '신체 특징을 서술할 때 쓰는 조사는?', ['を', 'に', 'が', 'で'], 2, 'The Topic は Trait が Predicate construction marks the trait with が.', 'G101'],
  ['a22-u07', 'A2.2', 'Subject particle inside a relative clause: 昨日、兄（　）焼いたパンはとてもおいしかった。', '명사 수식절 안에서 주어를 표시하는 조사는?', ['は', 'が', 'を', 'へ'], 1, 'Inside a noun-modifying clause, the subject takes が (or の), not は.', 'G105'],
  ['a22-u07', 'A2.2', 'Introduce an unfamiliar name ("a town called Mashiko"): 益子（　）町に行ったことがあります。', '"~라는 명사"를 나타내는 표현은?', ['と思う', 'という', 'と言うか', 'のほう'], 1, 'N1 + という + N2 identifies or names N2.', 'G106'],
  ['a22-u08', 'A2.2', 'Embed a yes/no question ("whether it will rain"): 明日雨が降る（　）分かりません。', '의문사가 없는 간접 의문문 연결 표현은?', ['かどうか', 'ことか', 'のか', 'というか'], 0, 'Plain clause + かどうか embeds a yes/no question ("whether or not").', 'G109'],
  ['a22-u08', 'A2.2', 'Quote a noun predicate before と思う: 彼はとても親切（　）と思う。', 'な형용사가 と思う 앞에 올 때의 보통체는?', ['親切な', '親切だ', '親切の', '親切ですだ'], 1, 'Plain-form な-adjectives/nouns require だ before と → 親切だと思う.', 'G107'],
  ['a22-u09', 'A2.2', 'State gradual change in an い-adjective: 秋になって、夜が（　）なりました。', 'い형용사 涼しい의 변화 표현은?', ['涼しに', '涼しく', '涼しいに', '涼しくて'], 1, 'い-adjectives change い → く before なる → 涼しくなる.', 'G110'],
  ['a22-u09', 'A2.2', 'Express a newly acquired ability: 毎日練習して、漢字が（　）ようになりました。', '능력·상태의 변화를 나타내는 표현은?', ['読める', '読む', '読んで', '読んだ'], 0, 'Potential verb + ようになる expresses acquiring a new capability.', 'G111'],
  ['a22-u10', 'A2.2', 'Describe an automatic/natural consequence: このボタンを押す（　）、お釣りが出ます。', '기계적·자연적 필연 결과를 나타내는 조건 표지는?', ['と', 'なら', 'ても', 'のに'], 0, 'Vる + と expresses invariable or mechanical cause-and-effect.', 'G114'],
  ['a22-u10', 'A2.2', 'Concessive "even if it rains": 明日雨が（　）、予定どおり出発します。', '"비가 오더라도"에 해당하는 양보 표현은?', ['降ったら', '降っても', '降ると', '降れば'], 1, 'Vて + も expresses "even if".', 'G116'],
  ['a22-u11', 'A2.2', 'Express advance preparation: 客が来る前に、部屋を掃除して（　）。', '미리 준비해 두는 보조동사는?', ['みる', 'おく', 'しまう', 'くる'], 1, 'Vて + おく expresses doing something in advance for future readiness.', 'G119'],
  ['a22-u11', 'A2.2', 'Express trying something out: 新しいレシピでカレーを作って（　）。', '시험 삼아 해 보는 보조동사는?', ['みた', 'おいた', 'しまった', 'あった'], 0, 'Vて + みる expresses attempting something to see the result.', 'G118'],
  ['a22-u12', 'A2.2', 'Express "easy to read": この辞書は字が大きくて（　）。', '"읽기 쉽다"의 올바른 형태는?', ['読みやすい', '読むやすい', '読んでやすい', '読まれるやすい'], 0, 'V-stem + やすい expresses ease of performing the action.', 'G123'],
  ['a22-u12', 'A2.2', 'Express uncertain possibility ("might be late"): 渋滞なので、少し遅れる（　）。', '"~할지도 모른다"의 추측 표현은?', ['かもしれない', 'に違いない', 'はずだ', 'つもりだ'], 0, 'Plain form + かもしれない expresses possibility ("might").', 'G125'],

  // B1.1 (12 units × 2 = 24)
  ['b11-u01', 'B1.1', 'Express "just finished doing" (subjective recency): さっき駅に着いた（　）です。', '"방금 막 ~했다"를 나타내는 표현은?', ['ばかり', 'ところだった', 'つもり', 'はず'], 0, 'Vた + ばかりだ expresses that an action was completed very recently.', 'G127'],
  ['b11-u01', 'B1.1', 'Express change continuing up to now: 最近、日本語のニュースが少し分かるように（　）。', '과거에서 현재까지 이어지는 변화를 나타내는 보조동사는?', ['なっていった', 'なってきた', 'なってあった', 'なっておいた'], 1, '〜てくる traces a gradual shift developing toward the present.', 'G128'],
  ['b11-u02', 'B1.1', 'Do something before a state changes ("while it’s hot"): スープが冷めない（　）、どうぞ召し上がってください。', '상태가 변하기 전에 행동함을 나타내는 표현은?', ['うちに', 'たびに', '最中に', 'ついでに'], 0, '〜うちに means "while the condition still holds".', 'G130'],
  ['b11-u02', 'B1.1', 'Do a secondary errand along the way: 銀行へ行く（　）、はがきを出してきた。', '한 김에 다른 일을 함께 하는 표현은?', ['たびに', 'ついでに', '最中に', 'うちに'], 1, '〜ついでに expresses taking advantage of an occasion for a secondary task.', 'G132'],
  ['b11-u03', 'B1.1', 'Conditional responding to listener’s topic ("If it’s Kyoto you’re going to..."): 京都へ行く（　）、秋の紅葉がおすすめですよ。', '상대방의 화제를 받아 조언할 때 가장 자연스러운 조건문은?', ['と', 'なら', 'ば', 'ても'], 1, '〜なら picks up a topic or premise from the interlocutor and offers advice.', 'G135'],
  ['b11-u03', 'B1.1', 'Form the ば-conditional of 安い: もう少し（　）、買いたいのだが。', 'い형용사 安い의 ば조건형은?', ['安ければ', '安いれば', '安くてば', '安くれば'], 0, 'い-adjectives replace い with ければ → 安ければ.', 'G134'],
  ['b11-u04', 'B1.1', 'Indirect (adversative) passive: 満員電車で隣の人に足を（　）。', '피해 수동(간접 수동)에 맞는 형태는?', ['踏んだ', '踏まれた', '踏ませた', '踏めた'], 1, '踏まれた expresses being adversely affected when someone steps on your foot.', 'G139'],
  ['b11-u04', 'B1.1', 'Mark creator/discoverer in inanimate passive: この法則は百年前に博士（　）発見された。', '발견자·창작자를 표시하는 수동문 표현은?', ['に', 'によって', 'で', 'から'], 1, '〜によって marks the creator, inventor, or discoverer with inanimate passives.', 'G140'],
  ['b11-u05', 'B1.1', 'Causative of Ichidan 調べる: 先生は学生に資料を（　）。', '1단 동사 調べる의 사역형은?', ['調べさせた', '調べられた', '調べたせた', '調べせさせた'], 0, 'Ichidan verbs drop る and add させる → 調べさせた.', 'G142'],
  ['b11-u05', 'B1.1', 'Polite request for permission ("Please let me explain"): まず私から説明（　）。', '"설명하게 해 주세요"의 정중한 사역 의뢰는?', ['させてください', 'されてください', 'してください', 'させないでください'], 0, 'Causative て-form + ください politely asks permission to act.', 'G144'],
  ['b11-u06', 'B1.1', 'Causative-passive ("was made to wait"): 病院で二時間も（　）。', '待つ의 사역수동형은?', ['待たされた', '待たせた', '待たれた', '待てられた'], 0, 'Godan non-す verbs commonly take contracted causative-passive 〜される → 待たされた.', 'G147'],
  ['b11-u06', 'B1.1', 'Causative-passive of する ("was made to present"): 急に英語で発表（　）。', 'する의 사역수동형은?', ['させられた', 'された', 'させた', 'しられた'], 0, 'する forms causative-passive させられる (never contracted).', 'G146'],
  ['b11-u07', 'B1.1', 'Gratitude when someone did something for you: 同僚が資料を修正して（　）。', '동료가 나를 위해 해 준 호의를 나타내는 표현은?', ['あげた', 'くれた', 'もらった', 'やった'], 1, 'Subject = benefactor (同僚が) requires 〜てくれた.', 'G151'],
  ['b11-u07', 'B1.1', 'Humble benefactive when receiving a favor from a superior: 部長に紹介状を書いて（　）。', '윗사람에게 호의를 받았을 때의 겸양 수수 표현은?', ['あげた', 'くれた', 'いただいた', 'くださった'], 2, 'When speaker is subject receiving from a superior, use 〜ていただいた.', 'G152'],
  ['b11-u08', 'B1.1', 'Non-volitional purpose ("so that I won’t forget"): 大事な予定を忘れない（　）、メモを取った。', '비의지/부정 목적 절에 자연스러운 연결 표현은?', ['ために', 'ように', 'のに', 'せいで'], 1, 'Negative or non-volitional goal clauses use 〜ように (not ために).', 'G155'],
  ['b11-u08', 'B1.1', 'Evaluate suitability/purpose of a tool: このはさみは厚紙を切る（　）便利だ。', '도구의 용도를 나타내는 표현은?', ['ために', 'ように', 'のに', 'おかげで'], 2, 'Vる + のに marks practical utility before evaluative adjectives like 便利だ.', 'G156'],
  ['b11-u09', 'B1.1', 'Reject an impossible claim ("cannot possibly be"): 鍵を閉めたから、誰かが入れる（　）。', '논리적으로 불가능함을 단언하는 표현은?', ['はずだ', 'はずがない', 'かもしれない', 'そうだ'], 1, '〜はずがない strongly denies possibility on logical grounds.', 'G159'],
  ['b11-u09', 'B1.1', 'High logical certainty ("must surely be"): こんなに並んでいるのだから、おいしい（　）。', '강한 확신을 나타내는 표현은?', ['かもしれない', 'に違いない', 'はずがない', 'そうだ'], 1, '〜に違いない expresses strong speaker conviction.', 'G160'],
  ['b11-u10', 'B1.1', 'Hearsay source attribution ("according to the survey"): 最新の調査（　）、利用者の八割が満足しているそうだ。', '정보 출처를 밝히는 표현은?', ['によると', 'について', 'にとって', 'に対して'], 0, '〜によると cites the source of reported information.', 'G163'],
  ['b11-u10', 'B1.1', 'Hearsay そうだ with い-adjective: あの温泉はとても静か（　）。', 'な형용사의 전문 そうだ 접속은?', ['静かそうだ', '静かだそうだ', '静かなそうだ', '静かのそうだ'], 1, 'Hearsay そうだ requires だ after nouns/な-adjectives → 静かだそうだ.', 'G162'],
  ['b11-u11', 'B1.1', 'Appearance そうだ for いい ("looks good"): この靴は軽くて歩き（　）。', 'い형용사 いい의 양태 そうだ 불규칙 형태는?', ['いそうだ', 'よさそうだ', 'よいそうだ', 'よそうだ'], 1, 'いい irregularly becomes よさそうだ (and ない → なさそうだ).', 'G166'],
  ['b11-u11', 'B1.1', 'Prototypical Nらしい ("seasonally autumn-like"): やっと十月（　）涼しさになってきた。', '전형적 속성("~답다")을 나타내는 표현은?', ['みたいな', 'ような', 'らしい', 'そうな'], 2, 'N + らしい describes prototypical qualities expected of N.', 'G169'],
  ['b11-u12', 'B1.1', 'External decision ("It was decided I’ll transfer"): 来月から名古屋支社へ転勤する（　）。', '외부 결정으로 정해진 일을 나타내는 표현은?', ['ことにした', 'ことになった', 'ことにしている', 'べきだ'], 1, '〜ことになった reports an externally determined outcome.', 'G172'],
  ['b11-u12', 'B1.1', 'Personal resolution ("I decided to quit"): 健康のために夜更かしをやめる（　）。', '스스로 결심한 결정을 나타내는 표현은?', ['ことにした', 'ことになった', 'ようだ', 'らしい'], 0, '〜ことにした expresses the speaker’s own conscious decision.', 'G171'],

  // B1.2 (12 units × 2 = 24)
  ['b12-u01', 'B1.2', 'Intransitive vs transitive pair: 風で窓が（　）。', '주어(窓が)에 맞는 자동사는?', ['閉まった', '閉めた', '閉めている', '閉めさせた'], 0, '窓が takes intransitive 閉まる → 閉まった.', 'G176'],
  ['b12-u01', 'B1.2', 'Transitive action with を: 係員が照明を（　）。', '목적어(照明を)에 맞는 타동사는?', ['消えた', '消した', '消えている', '消えさせた'], 1, '照明を requires transitive 消す → 消した.', 'G179'],
  ['b12-u02', 'B1.2', 'Intentional preparation state: 机の上に会議の資料が（　）。', '미리 준비해 둔 상태를 나타내는 표현은?', ['並んでいる', '並べてある', '並んである', '並べている'], 1, 'Transitive 並べる + てある signals deliberate prior arrangement.', 'G180'],
  ['b12-u02', 'B1.2', 'Unchanged state ("leaving the light on"): 電気をつけた（　）、寝てしまった。', '이전 상태가 유지된 채 다음 일이 일어남을 나타내는 표현은?', ['まま', 'ながら', 'あとで', 'うちに'], 0, 'Vた + まま describes an unaltered state.', 'G182'],
  ['b12-u03', 'B1.2', 'Express doing completely to the end (G185): 長い小説を一晩で読み（　）。', '끝까지 완수함을 나타내는 복합동사(G185)는?', ['かけた', '切った', '始めた', 'すぎた'], 1, 'V-stem + 切る (G185) means completing an action thoroughly to the end.', 'G185'],
  ['b12-u03', 'B1.2', 'Counterfactual regret ("I should have checked"): もっと早く確認（　）。', '과거에 대한 후회("~했더라면 좋았을 텐데")는?', ['すればよかった', 'するよかった', 'したらいいです', 'してもよかった'], 0, '〜ばよかった expresses regret about something not done.', 'G186'],
  ['b12-u04', 'B1.2', 'Positive gratitude for a cause: 丁寧な地図の（　）、迷わずに着いた。', '긍정적 결과의 원인을 나타내는 표현은?', ['せいで', 'おかげで', 'わけだ', 'くせに'], 1, '〜おかげで attributes a favorable outcome to a cause.', 'G189'],
  ['b12-u04', 'B1.2', 'Logical "no wonder": 十年もイタリアに住んでいたのだから、料理が上手な（　）。', '근거에 비추어 "그래서 그렇구나(당연하네)"를 나타내는 표현은?', ['おかげだ', 'せいだ', 'わけだ', 'つもりだ'], 2, '〜わけだ expresses natural logical inference ("no wonder").', 'G188'],
  ['b12-u05', 'B1.2', 'Formal reported notice: 事務局からの連絡によると、開始は十時だ（　）。', '공식적인 전달·전문 표현은?', ['とのことだ', 'おかげだ', 'はずがない', 'ばかりだ'], 0, '〜とのことだ formally relays reported information.', 'G193'],
  ['b12-u05', 'B1.2', 'General consensus ("It is widely said that..."): 十分な睡眠は健康に不可欠だ（　）。', '일반 통념을 나타내는 표현은?', ['と言われている', 'と言っている', 'と思っている', 'と決めた'], 0, '〜と言われている attributes a widely held view without claiming personal authorship.', 'G192'],
  ['b12-u06', 'B1.2', 'Formal concession ("despite bad weather"): 大雨（　）、多くの市民が参加した。', '격식 있는 양보("~에도 불구하고") 표현은?', ['おかげで', 'にもかかわらず', 'ために', 'につれて'], 1, '〜にもかかわらず expresses strong concession ("in spite of").', 'G197'],
  ['b12-u06', 'B1.2', 'Balanced two-sided contrast: 便利な（　）、維持費が高いという欠点もある。', '양면 대조("~인 한편")를 나타내는 표현은?', ['おかげで', '一方で', 'せいで', 'ばかりに'], 1, '〜一方で balances two contrasting aspects neutrally.', 'G198'],
  ['b12-u07', 'B1.2', 'Nominalizer required before 見る (perception): 子どもたちが公園で遊ぶ（　）を見ていた。', '지각동사 見る 앞에서 필수인 명사화 표지는?', ['こと', 'の', 'わけ', 'もの'], 1, 'Direct perception verbs (見る・聞く) require の rather than こと.', 'G200'],
  ['b12-u07', 'B1.2', 'Concessive echo ("I can swim, granted, but..."): 泳ぐ（　）が、長い距離は無理だ。', '"~하기는 하지만" 양보 반복 구문은?', ['ことは泳ぐ', 'のは泳ぐ', 'ことが泳ぐ', 'ことも泳ぐ'], 0, 'VことはVが concedes an ability or fact before qualifying it.', 'G202'],
  ['b12-u08', 'B1.2', 'Undesirable recurring tendency: 忙しいと野菜が不足し（　）。', '바람직하지 않은 경향이 잦음을 나타내는 표현은?', ['つつある', 'がちだ', 'っぱなしだ', 'はずだ'], 1, 'V-stem / N + がちだ expresses an undesirable recurring tendency.', 'G204'],
  ['b12-u08', 'B1.2', 'Ongoing gradual transition: 伝統技術が若い世代に受け継がれ（　）。', '진행 중인 완만한 변화를 나타내는 문어 표현은?', ['がちだ', 'つつある', 'っぱなしだ', 'ばかりだ'], 1, 'V-stem + つつある indicates an ongoing gradual shift.', 'G205'],
  ['b12-u09', 'B1.2', 'Scarcity marker requiring negative verb: 締め切りまであと二日（　）ない。', '부정어와 결합해 부족함을 강조하는 조사는?', ['だけ', 'しか', 'ばかり', 'ほど'], 1, 'しか always pairs with a negative predicate to stress scarcity.', 'G209'],
  ['b12-u09', 'B1.2', 'Proportional increase ("the more you read..."): 本は（　）ほど面白い。', '"~하면 할수록" 비례 구문은?', ['読めば読む', '読めば読んだ', '読むば読む', '読んだら読む'], 0, 'Vば + Vる + ほど expresses proportional degree.', 'G210'],
  ['b12-u10', 'B1.2', 'Established institutional rule: ここでは靴を脱いで入る（　）。', '정해진 규칙·관례를 나타내는 표현은?', ['ことになっている', 'ことにしている', 'ばかりだ', 'つもりだ'], 0, '〜ことになっている states an established rule or convention.', 'G212'],
  ['b12-u10', 'B1.2', 'Reported directive: 医師から毎日歩く（　）言われた。', '전달된 지시("~하도록 들었다")를 나타내는 접속은?', ['ために', 'ように', 'そうに', 'らしく'], 1, 'Vる / Vない + ように言われる reports an instruction.', 'G213'],
  ['b12-u11', 'B1.2', 'Softened persuasive question: この手順を簡略化したほうがよい（　）。', '완곡하게 의견을 제안하는 표현은?', ['のではないか', 'はずがない', 'くせに', 'に過ぎない'], 0, '〜のではないか invites agreement without sounding blunt.', 'G216'],
  ['b12-u11', 'B1.2', 'Unexpected proportion ("cheap for its location"): 駅前の（　）、家賃が手頃だ。', '기준에 비해 의외의 비율("~치고는")을 나타내는 표현은?', ['おかげで', 'わりに', 'せいで', 'うちに'], 1, '〜わりに expresses something surprising relative to a benchmark.', 'G218'],
  ['b12-u12', 'B1.2', 'Perspective marker ("for learners"): 学習者（　）、自然な例文は不可欠だ。', '특정 입장에서의 평가를 나타내는 표현은?', ['について', 'にとって', 'によって', 'に対して'], 1, '〜にとって frames an evaluation from a specific standpoint.', 'G223'],
  ['b12-u12', 'B1.2', 'Variation by factor ("varies by region"): 地域（　）、方言や食文化は大きく異なる。', '"~에 따라 다르다"를 나타내는 표현은?', ['にとって', 'について', 'によって', 'に対して'], 2, '〜によって expresses variation depending on a factor.', 'G224'],
];

export const UNIT_CHECKS_A1_B1: UnitQuickCheckItem[] = expandUnitCheckItems(RAW_A1_B1_UNIT_CHECKS);
