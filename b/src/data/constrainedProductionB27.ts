import type { LevelId, MistakeCategory } from '../types/curriculum';
import type { KnownErrorPattern } from '../utils/evaluation';

export interface ConstrainedProductionItem {
  id: string;
  level: LevelId;
  targetIds: string[];
  assessedFunction: string;
  promptEn: string;
  promptKo: string;
  constraintsEn: string;
  constraintsKo: string;
  /** Canonical answer first, followed by authored valid orthographic / word-order / lexical alternatives */
  expectedAnswers: string[];
  /** Grammatical Japanese that violates the prompt's explicit register or structural constraint */
  constraintMismatchPatterns: Array<{
    pattern: string;
    reason: string;
    reasonKo: string;
    reasonDe?: string;
    category?: MistakeCategory;
  }>;
  /** Known invalid forms (wrong particle, conjugation, attachment, polarity, or perspective) */
  knownErrorPatterns: KnownErrorPattern[];
  /** Key elements used to distinguish honest 'partial' credit from 'unrecognized' */
  requiredKeyComponents: string[];
  explanationEn: string;
  explanationKo: string;
  revision: string;
  provenance: 'bunsho_27_authored';
}

/**
 * Bunshō 2.7 — 20 Held-Out Constrained Japanese Production Transfer Items (2 per course, A1.1–C1.2).
 * Evaluated deterministically via evaluateJapaneseResponse() under the six-outcome evidence contract.
 * Strictly isolated from all 5,420 study sentences, 260 readings, and 420 target workbenches.
 */
export const COURSE_CONSTRAINED_PRODUCTION_ITEMS: ConstrainedProductionItem[] = [
  // ==================== A1.1 ====================
  {
    id: 'cp-a11-01',
    level: 'A1.1',
    targetIds: ['G001', 'G014'],
    assessedFunction: 'Polite static existence with topic は and location に',
    promptEn: 'Translate into polite Japanese (です／ます): “There is a bakery next to the post office.” (Use 郵便局のとなりに / パン屋 / あります)',
    promptKo: '정중한 일본어(です／ます)로 작성하세요: “우체국 옆에 빵집이 있습니다.” (郵便局のとなりに / パン屋 / あります 사용)',
    constraintsEn: 'Must use polite ます-form, location particle に, and inanimate existence verb あります.',
    constraintsKo: '정중체(ます형), 장소 조사 に, 무생물 존재 동사 あります를 사용하세요.',
    expectedAnswers: [
      '郵便局のとなりにパン屋があります',
      '郵便局の隣にパン屋があります',
      'ゆうびんきょくのとなりにパンやがあります',
      'パン屋は郵便局のとなりにあります',
      'パン屋は郵便局の隣にあります',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '郵便局のとなりにパン屋がある',
        reason: 'Uses plain form (ある) instead of the requested polite form (あります).',
        reasonKo: '요구된 정중체(あります) 대신 보통체(ある)를 사용했습니다.',
        category: 'register',
      },
      {
        pattern: '郵便局の隣にパン屋がある',
        reason: 'Uses plain form (ある) instead of the requested polite form (あります).',
        reasonKo: '요구된 정중체(あります) 대신 보통체(ある)를 사용했습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '郵便局のとなりでパン屋があります',
        reason: 'Use に (not で) for static location with existence verbs.',
        reasonKo: '존재 동사 앞 정적 위치에는 で가 아니라 に를 써야 합니다.',
        category: 'particle',
      },
      {
        pattern: '郵便局のとなりにパン屋がいます',
        reason: 'A bakery is inanimate and takes あります, not います.',
        reasonKo: '빵집은 무생물이므로 います가 아니라 あります를 사용합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['に', 'あります'],
    explanationEn: 'Static existence uses 「Location に Subject が あります」 (or topicalized 「Subject は Location に あります」).',
    explanationKo: '무생물 존재 문장은 「장소 に 주어 が あります」(또는 「주어 は 장소 に あります」)로 표현합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-a11-02',
    level: 'A1.1',
    targetIds: ['G016', 'G018'],
    assessedFunction: 'Polite movement with destination へ/に and direct object を',
    promptEn: 'Translate into polite Japanese: “I drink herbal tea at the café.” (Use カフェ / ハーブティー / 飲みます)',
    promptKo: '정중한 일본어로 작성하세요: “카페에서 허브티를 마십니다.” (カフェ / ハーブティー / 飲みます 사용)',
    constraintsEn: 'Use action-location particle で and object particle を with polite 飲みます.',
    constraintsKo: '동작 장소 조사 で, 목적격 조사 を, 정중형 飲みます를 사용하세요.',
    expectedAnswers: [
      'カフェでハーブティーを飲みます',
      'カフェでハーブティーをのみます',
      'わたしはカフェでハーブティーを飲みます',
      '私はカフェでハーブティーを飲みます',
    ],
    constraintMismatchPatterns: [
      {
        pattern: 'カフェでハーブティーを飲む',
        reason: 'Uses plain form (飲む) instead of polite 飲みます.',
        reasonKo: '정중형(飲みます) 대신 보통체(飲む)를 사용했습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: 'カフェにハーブティーを飲みます',
        reason: 'Action location requires で, not に.',
        reasonKo: '동작이 이루어지는 장소에는 に가 아니라 で를 씁니다.',
        category: 'particle',
      },
      {
        pattern: 'カフェでハーブティーが飲みます',
        reason: 'Direct object of 飲みます takes を, not が.',
        reasonKo: '타동사 飲みます의 목적어에는 が가 아니라 を를 씁니다.',
        category: 'particle',
      },
    ],
    requiredKeyComponents: ['カフェで', 'を'],
    explanationEn: 'Place of action takes 「で」 (「カフェで」) and direct object takes 「を」 (「ハーブティーを飲みます」).',
    explanationKo: '동작 장소는 「で」, 직접 목적어는 「を」로 표시합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== A1.2 ====================
  {
    id: 'cp-a12-01',
    level: 'A1.2',
    targetIds: ['G027', 'G029'],
    assessedFunction: 'Polite past negative い-adjective inflection',
    promptEn: 'Transform into polite past negative: “The coastal trail was not cold.” (Use 海辺の道は / 寒い)',
    promptKo: '정중 과거 부정형으로 작성하세요: “해변 길은 춥지 않았습니다.” (海辺の道は / 寒い 사용)',
    constraintsEn: 'Use polite past negative い-adjective conjugation (〜くなかったです / 〜くありませんでした).',
    constraintsKo: 'い형용사의 정중 과거 부정 활용(〜くなかったです / 〜くありませんでした)을 사용하세요.',
    expectedAnswers: [
      '海辺の道は寒くなかったです',
      '海辺の道は寒くありませんでした',
      'うみべのみちはさむくなかったです',
      'うみべのみちはさむくありませんでした',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '海辺の道は寒くなかった',
        reason: 'Missing polite ending (です / ありませんでした).',
        reasonKo: '정중 어미(です / ありませんでした)가 빠져 있습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '海辺の道は寒かったです',
        reason: 'Polarity is reversed: 寒かったです means “was cold” (affirmative).',
        reasonKo: '긍정·부정이 반대입니다(寒かったです는 “추웠다”).',
        category: 'conjugation',
      },
      {
        pattern: '海辺の道は寒いじゃありませんでした',
        reason: 'い-adjectives conjugate via 〜くなかったです, never 寒いじゃありませんでした.',
        reasonKo: 'い형용사 부정 과거는 寒いじゃありませんでした가 아니라 寒くなかったです입니다.',
        category: 'conjugation',
      },
    ],
    requiredKeyComponents: ['寒く', 'でした'],
    explanationEn: 'Drop い and add 「くなかったです」 or 「くありませんでした」 for polite past negative い-adjectives.',
    explanationKo: 'い형용사 정중 과거 부정은 어미 い를 빼고 「くなかったです」 또는 「くありませんでした」를 붙입니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-a12-02',
    level: 'A1.2',
    targetIds: ['G047', 'G049'],
    assessedFunction: 'Comparison AよりBのほうが with い-adjective',
    promptEn: 'Translate into polite Japanese: “Autumn is cooler than summer.” (Use 夏 / 秋 / 涼しい)',
    promptKo: '정중한 일본어로 비교문을 작성하세요: “여름보다 가을이 더 시원합니다.” (夏 / 秋 / 涼しい 사용)',
    constraintsEn: 'Use the comparison pattern AよりBのほうが + adjective + です.',
    constraintsKo: '비교 구문 「AよりBのほうが + 형용사 + です」를 사용하세요.',
    expectedAnswers: [
      '夏より秋のほうが涼しいです',
      '夏より秋の方が涼しいです',
      '秋のほうが夏より涼しいです',
      '秋の方が夏より涼しいです',
      'なつよりあきのほうがすずしいです',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '夏より秋のほうが涼しい',
        reason: 'Plain form used; polite です was requested.',
        reasonKo: '정중체(です)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '秋より夏のほうが涼しいです',
        reason: 'Comparison order is reversed (says summer is cooler than autumn).',
        reasonKo: '비교 대상의 순서가 반대로 되어 있습니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['より', '涼しい'],
    explanationEn: 'Both 「夏より秋のほうが涼しいです」 and 「秋のほうが夏より涼しいです」 are valid word orders.',
    explanationKo: '「夏より秋のほうが涼しいです」와 「秋のほうが夏より涼しいです」 어순 모두 자연스러운 정답입니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== A2.1 ====================
  {
    id: 'cp-a21-01',
    level: 'A2.1',
    targetIds: ['G063', 'G064'],
    assessedFunction: 'Prohibition 〜てはいけません in polite register',
    promptEn: 'Write a polite rule: “You must not touch the pottery.” (Use 陶器に / 触る)',
    promptKo: '정중한 금지 표현으로 작성하세요: “도자기를 만져서는 안 됩니다.” (陶器に / 触る 사용)',
    constraintsEn: 'Use godan て-form of 触る (触って) + はいけません.',
    constraintsKo: '5단동사 触る의 て형(触って) + はいけません을 사용하세요.',
    expectedAnswers: [
      '陶器に触ってはいけません',
      'とうきにさわってはいけません',
      '陶器を触ってはいけません',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '陶器に触ってはいけない',
        reason: 'Uses plain いけない instead of polite いけません.',
        reasonKo: '정중형(いけません) 대신 보통체(いけない)를 사용했습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '陶器に触ってもいいです',
        reason: 'Polarity/meaning is reversed (expresses permission instead of prohibition).',
        reasonKo: '금지가 아니라 허락(〜てもいいです)으로 의미가 반대입니다.',
        category: 'grammar',
      },
      {
        pattern: '陶器に触てはいけません',
        reason: '触る is a godan verb, so its て-form requires small っ: 触って.',
        reasonKo: '触る는 5단동사이므로 촉음이 들어간 「触って」가 되어야 합니다.',
        category: 'conjugation',
      },
    ],
    requiredKeyComponents: ['触って', 'いけません'],
    explanationEn: 'Godan 「触る」 forms 「触って」 + 「はいけません」 to express polite prohibition.',
    explanationKo: '5단동사 「触る」의 て형 「触って」에 「はいけません」을 붙여 금지 규칙을 나타냅니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-a21-02',
    level: 'A2.1',
    targetIds: ['G070', 'G071'],
    assessedFunction: 'Past experience 〜たことがある with godan verb',
    promptEn: 'Express politely: “I have climbed Mt. Fuji once.” (Use 富士山に / 一度 / 登る)',
    promptKo: '정중하게 경험을 표현하세요: “후지산에 한 번 올라가 본 적이 있습니다.” (富士山に / 一度 / 登る 사용)',
    constraintsEn: 'Use た-form of 登る (登った) + ことがあります.',
    constraintsKo: '登る의 た형(登った) + ことがあります를 사용하세요.',
    expectedAnswers: [
      '富士山に一度登ったことがあります',
      '一度富士山に登ったことがあります',
      'ふじさんにいちどのぼったことがあります',
      '富士山に１度登ったことがあります',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '富士山に一度登ったことがある',
        reason: 'Plain form used instead of polite あります.',
        reasonKo: '정중체(あります)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '富士山に一度登ることがあります',
        reason: 'Dictionary form + ことがある means “occasionally happens”, not past experience (requires 登った).',
        reasonKo: '과거 경험은 사전형(登る)이 아니라 た형(登ったことがあります)을 써야 합니다.',
        category: 'conjugation',
      },
    ],
    requiredKeyComponents: ['登った', 'ことがあります'],
    explanationEn: 'Experiential 「〜たことがあります」 requires the た-form (「登った」); 「一度」 may precede or follow 「富士山に」.',
    explanationKo: '과거 경험은 반드시 た형(「登ったことがあります」)을 쓰며, 「一度」의 위치는 유연합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== A2.2 ====================
  {
    id: 'cp-a22-01',
    level: 'A2.2',
    targetIds: ['G095', 'G096'],
    assessedFunction: 'Inward benefactive/giving verb くれる vs outward あげる',
    promptEn: 'Translate into polite Japanese: “My senior colleague lent me a guidebook.” (Use 先輩が / ガイドブックを / 貸す + くれる)',
    promptKo: '정중한 일본어로 작성하세요: “선배가 저에게 가이드북을 빌려주셨습니다.” (先輩が / ガイドブックを / 貸す + くれる 사용)',
    constraintsEn: 'Use 〜てくれました (speaker is recipient; do not use あげました).',
    constraintsKo: '화자가 수혜자이므로 〜てくれました를 사용하세요(あげました 불가).',
    expectedAnswers: [
      '先輩がガイドブックを貸してくれました',
      '先輩が私にガイドブックを貸してくれました',
      'せんぱいがガイドブックをかしてくれました',
      '先輩がわたしにガイドブックを貸してくれました',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '先輩がガイドブックを貸してくれた',
        reason: 'Plain form used; polite くれました was requested.',
        reasonKo: '정중형(くれました)이 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '先輩がガイドブックを貸してあげました',
        reason: 'Wrong benefactive perspective: あげる cannot be used when the speaker receives the favor.',
        reasonKo: '시점 오류: 화자가 수혜자일 때는 あげる가 아니라 くれる를 써야 합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['貸して', 'くれました'],
    explanationEn: 'When someone outside performs a favor for the speaker, use 「〜てくれました」 (optional 「私に」).',
    explanationKo: '상대가 화자에게 호의를 베풀 때는 「〜てくれました」를 사용하며 「私に」는 생략 가능합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-a22-02',
    level: 'A2.2',
    targetIds: ['G118', 'G119'],
    assessedFunction: 'Preparatory action 〜ておく in polite past',
    promptEn: 'Translate into polite Japanese: “I booked the ferry tickets in advance.” (Use フェリーの切符を / 予約する + ておく)',
    promptKo: '정중한 일본어로 작성하세요: “페리 표를 미리 예약해 두었습니다.” (フェリーの切符を / 予約する + ておく 사용)',
    constraintsEn: 'Use preparatory past polite 〜ておきました.',
    constraintsKo: '사전 준비 표현 〜ておきました를 사용하세요.',
    expectedAnswers: [
      'フェリーの切符を予約しておきました',
      'フェリーのきっぷをよやくしておきました',
      'あらかじめフェリーの切符を予約しておきました',
    ],
    constraintMismatchPatterns: [
      {
        pattern: 'フェリーの切符を予約しておいた',
        reason: 'Uses plain おいた instead of polite おきました.',
        reasonKo: '정중체(おきました)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: 'フェリーの切符を予約してしまいました',
        reason: 'てしまう expresses regret/completion rather than deliberate preparation (ておく).',
        reasonKo: '사전 준비는 てしまう가 아니라 ておきました를 사용해야 합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['予約して', 'おきました'],
    explanationEn: '「予約しておきました」 conveys deliberate advance preparation for an upcoming trip.',
    explanationKo: '「予約しておきました」는 앞으로의 일정을 위해 미리 준비해 두었음을 나타냅니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== B1.1 ====================
  {
    id: 'cp-b11-01',
    level: 'B1.1',
    targetIds: ['G138', 'G140'],
    assessedFunction: 'Adversative passive with agent marked by に',
    promptEn: 'Translate into plain past Japanese: “I got caught in a sudden rainstorm on my way home.” (Use 帰り道に / 急な雨に / 降る passive)',
    promptKo: '보통체 과거형으로 피해 수동문을 작성하세요: “귀갓길에 갑작스러운 비를 맞았다.” (帰り道に / 急な雨に / 降る 수동형 사용)',
    constraintsEn: 'Use plain past passive 降られた with agent marked by に.',
    constraintsKo: '보통체 과거 수동형 降られた와 행위자 조사 に를 사용하세요.',
    expectedAnswers: [
      '帰り道に急な雨に降られた',
      '帰り道で急な雨に降られた',
      'かえりみちにきゅうなあめにふられた',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '帰り道に急な雨に降られました',
        reason: 'Uses polite 降られました instead of the requested plain past form.',
        reasonKo: '요구된 보통체(降られた) 대신 정중체(降られました)를 사용했습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '帰り道に急な雨が降られた',
        reason: 'In an adversative passive, the rain is the agent and takes に (雨に降られた), not が.',
        reasonKo: '피해 수동문에서 비는 작용 주체이므로 が가 아니라 に(雨に降られた)를 써야 합니다.',
        category: 'particle',
      },
    ],
    requiredKeyComponents: ['雨に', '降られた'],
    explanationEn: 'Intransitive adversative passive marks the source of inconvenience with 「に」: 「急な雨に降られた」.',
    explanationKo: '자동사 피해 수동문은 피해를 준 원인에 「に」를 붙여 「急な雨に降られた」로 표현합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-b11-02',
    level: 'B1.1',
    targetIds: ['G155', 'G156'],
    assessedFunction: 'Non-volitional purpose 〜ように (contrast with ために)',
    promptEn: 'Complete in plain Japanese: “I spoke slowly so that everyone could hear.” (Use みんなに聞こえる / ゆっくり話した)',
    promptKo: '보통체로 목적절을 완성하세요: “모두에게 들리도록 천천히 말했다.” (みんなに聞こえる / ゆっくり話した 사용)',
    constraintsEn: 'Use 〜ように (not 〜ために) because 聞こえる is non-volitional.',
    constraintsKo: '聞こえる는 무의지 동사이므로 〜ために가 아니라 〜ように를 사용하세요.',
    expectedAnswers: [
      'みんなに聞こえるようにゆっくり話した',
      'みんなに聞こえるように、ゆっくり話した',
      'みんなにきこえるようにゆっくりはなした',
    ],
    constraintMismatchPatterns: [
      {
        pattern: 'みんなに聞こえるようにゆっくり話しました',
        reason: 'Uses polite 話しました when plain form was requested.',
        reasonKo: '보통체(話した)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: 'みんなに聞こえるためにゆっくり話した',
        reason: '聞こえる is non-volitional and requires ように, never ために.',
        reasonKo: '무의지 동사 聞こえる 뒤에는 ために가 아니라 ように를 써야 합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['聞こえるように', '話した'],
    explanationEn: 'Non-volitional perception/potential verbs like 「聞こえる」 require 「〜ように」 for purpose clauses.',
    explanationKo: '지각·가능 동사 「聞こえる」의 목적절에는 반드시 「〜ように」를 사용합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== B1.2 ====================
  {
    id: 'cp-b12-01',
    level: 'B1.2',
    targetIds: ['G181', 'G183'],
    assessedFunction: 'Intentional preparatory resultant state 〜てある',
    promptEn: 'Write in polite Japanese: “The meeting room chairs are arranged in advance.” (Use 会議室の椅子が / 並べる + てある)',
    promptKo: '정중한 일본어로 준비된 결과 상태를 작성하세요: “회의실 의자가 미리 정돈되어 있습니다.” (会議室の椅子が / 並べる + てある 사용)',
    constraintsEn: 'Use transitive 並べる in polite 〜てあります form.',
    constraintsKo: '타동사 並べる의 정중 〜てあります 형태를 사용하세요.',
    expectedAnswers: [
      '会議室の椅子が並べてあります',
      '会議室のいすが並べてあります',
      'かいぎしつのいすがならべてあります',
      '会議室の椅子は並べてあります',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '会議室の椅子が並べてある',
        reason: 'Plain form used; polite 並べてあります was requested.',
        reasonKo: '정중형(並べてあります)이 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '会議室の椅子が並んであります',
        reason: 'てある requires a transitive verb (並べてあります), never intransitive 並んであります.',
        reasonKo: 'てある 앞에는 자동사(並んで)가 아니라 타동사(並べて)가 와야 합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['並べて', 'あります'],
    explanationEn: '「〜てある」 attaches exclusively to transitive verbs (「並べてあります」) to indicate deliberate prior arrangement.',
    explanationKo: '「〜てある」는 타동사(「並べてあります」)에만 결합해 의도적인 사전 정돈 상태를 나타냅니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-b12-02',
    level: 'B1.2',
    targetIds: ['G189', 'G190'],
    assessedFunction: 'Negative blame cause 〜せいで',
    promptEn: 'Translate in plain Japanese: “Because of the dense fog, the ferry was delayed.” (Use 濃い霧 / せいで / フェリーが遅れた)',
    promptKo: '보통체로 작성하세요: “짙은 안개 때문에 페리가 지연되었다.” (濃い霧 / せいで / フェリーが遅れた 사용)',
    constraintsEn: 'Connect Noun + のせいで cleanly to the negative outcome.',
    constraintsKo: '명사 + のせいで를 바르게 연결해 부정적 결과를 표현하세요.',
    expectedAnswers: [
      '濃い霧のせいでフェリーが遅れた',
      '濃い霧のせいで、フェリーが遅れた',
      'こいきりのせいでフェリーがおくれた',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '濃い霧のせいでフェリーが遅れました',
        reason: 'Uses polite 遅れました instead of plain 遅れた.',
        reasonKo: '보통체(遅れた)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '濃い霧のおかげでフェリーが遅れた',
        reason: 'おかげで is for positive/grateful causes; use せいで for undesirable delays.',
        reasonKo: '지연 같은 부정적 결과에는 おかげで가 아니라 せいで를 써야 합니다.',
        category: 'grammar',
      },
      {
        pattern: '濃い霧せいでフェリーが遅れた',
        reason: 'Missing connective particle の between noun 霧 and せいで.',
        reasonKo: '명사 「霧」와 「せいで」 사이에 조사 「の」가 필요합니다.',
        category: 'particle',
      },
    ],
    requiredKeyComponents: ['のせいで', '遅れた'],
    explanationEn: 'Nouns connect via 「のせいで」 (「濃い霧のせいで」) when attributing an undesirable result.',
    explanationKo: '명사 뒤에는 「のせいで」를 붙여 부정적 원인을 표시합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== B2.1 ====================
  {
    id: 'cp-b21-01',
    level: 'B2.1',
    targetIds: ['G231', 'G233'],
    assessedFunction: 'Unavoidable necessity 〜ざるを得ない with する → せざるを得ない',
    promptEn: 'Write in formal plain style: “Because the funding was cut, we have no choice but to postpone the project.” (Use 予算が削減されたため / 計画を延期する with the formal unavoidable-necessity form)',
    promptKo: '격식 보통체로 작성하세요: “예산이 삭감되었기 때문에 계획을 연기할 수밖에 없다.” (予算が削減されたため / 計画を延期する + 불가피한 필요 구문 사용)',
    constraintsEn: 'Must use irregular する conjugation 延期せざるを得ない (not しざるを得ない).',
    constraintsKo: 'する의 불규칙 접속 「延期せざるを得ない」를 사용하세요(しざるを得ない 불가).',
    expectedAnswers: [
      '予算が削減されたため計画を延期せざるを得ない',
      '予算が削減されたため、計画を延期せざるを得ない',
      '予算が削減されたため計画を延期せざるをえない',
      '予算が削減されたため、計画を延期せざるをえない',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '予算が削減されたため計画を延期せざるを得ません',
        reason: 'Uses polite 得ません instead of formal plain style (得ない).',
        reasonKo: '요구된 격식 보통체(得ない) 대신 정중체(得ません)를 사용했습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '予算が削減されたため計画を延期しざるを得ない',
        reason: 'する irregularly becomes せざるを得ない, never しざるを得ない.',
        reasonKo: 'する는 반드시 せざるを得ない로 활용해야 하며 しざるを得ない는 오용입니다.',
        category: 'conjugation',
      },
    ],
    requiredKeyComponents: ['延期せざるを', '予算が削減されたため'],
    explanationEn: 'Sino-Japanese する-verbs take 「せざるを得ない」 (「延期せざるを得ない」) for unavoidable necessity.',
    explanationKo: '한자어 する동사는 반드시 「せざるを得ない」로 결합합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-b21-02',
    level: 'B2.1',
    targetIds: ['G271', 'G274'],
    assessedFunction: 'Pre-nominal formal modifier 〜における modifying a noun phrase',
    promptEn: 'Write the formal noun-phrase clause: “Disaster readiness in coastal towns is crucial.” (Use 沿岸の町 / における / 防災対策は重要だ)',
    promptKo: '명사구 수식 「〜における」를 사용해 격식 보통체로 작성하세요: “연안 마을에서의 방재 대책은 중요하다.” (沿岸の町 / における / 防災対策は重要だ 사용)',
    constraintsEn: 'Use pre-nominal における (not において) directly before 防災対策.',
    constraintsKo: '명사 「防災対策」 앞이므로 において가 아니라 연체형 における를 사용하세요.',
    expectedAnswers: [
      '沿岸の町における防災対策は重要だ',
      '沿岸の町における防災対策は重要である',
      'えんがんのまちにおけるぼうさいたいさくはじゅうようだ',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '沿岸の町における防災対策は重要です',
        reason: 'Uses polite です; plain formal だ／である was requested.',
        reasonKo: '격식 보통체(だ／である)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '沿岸の町において防災対策は重要だ',
        reason: 'Before a noun phrase directly, use attributive における rather than adverbial において.',
        reasonKo: '명사구를 직접 수식할 때는 において가 아니라 연체형 における를 씁니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['における', '防災対策'],
    explanationEn: '「沿岸の町における防災対策」 uses the attributive 「における」 to link a formal domain to a head noun.',
    explanationKo: '명사 「防災対策」를 수식할 때는 연체형 「における」를 사용합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== B2.2 ====================
  {
    id: 'cp-b22-01',
    level: 'B2.2',
    targetIds: ['G286', 'G288'],
    assessedFunction: 'Humble business acknowledgment 拝見いたしました',
    promptEn: 'Write a formal business acknowledgment: “I have carefully read the document you sent.” (Use お送りいただいた資料を / 拝見する polite past)',
    promptKo: '비즈니스 겸양어로 정중히 작성하세요: “보내 주신 자료를 잘 살펴보았습니다.” (お送りいただいた資料を / 拝見する 정중 과거 사용)',
    constraintsEn: 'Use humble 拝見いたしました or 拝見しました (never honorific ご覧になりました for your own reading).',
    constraintsKo: '화자 자신의 행위이므로 겸양어 拝見いたしました/拝見しました를 사용하세요(존경어 ご覧になりました 불가).',
    expectedAnswers: [
      'お送りいただいた資料を拝見いたしました',
      'お送りいただいた資料を拝見しました',
      'お送りいただいた資料を拝見致しました',
      'お送り頂いた資料を拝見いたしました',
    ],
    constraintMismatchPatterns: [
      {
        pattern: 'お送りいただいた資料を見ました',
        reason: 'Too plain/neutral for formal business correspondence; use humble 拝見いたしました.',
        reasonKo: '비즈니스 격식 표현에서는 일반 동사 見ました 대신 겸양어 拝見いたしました를 사용해야 합니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: 'お送りいただいた資料をご覧になりました',
        reason: 'ご覧になる is honorific (for a superior’s action), never for the speaker’s own action.',
        reasonKo: 'ご覧になる는 윗사람의 행위를 높이는 존경어이므로 화자 자신에게는 쓸 수 없습니다.',
        category: 'register',
      },
    ],
    requiredKeyComponents: ['資料を', '拝見'],
    explanationEn: '「拝見いたしました／拝見しました」 properly lowers the speaker’s act of reading a client’s or superior’s document.',
    explanationKo: '「拝見いたしました／拝見しました」는 상대가 보낸 자료를 화자가 읽는 행위를 공손히 낮추는 겸양어입니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-b22-02',
    level: 'B2.2',
    targetIds: ['G304', 'G305'],
    assessedFunction: 'Formal evidence attribution 〜に基づいて',
    promptEn: 'Write in formal expository style (である／だ): “We revised the timetable based on the survey results.” (Use 調査結果 / に基づいて / 時刻表を見直した)',
    promptKo: '격식 보고서체로 작성하세요: “조사 결과에 기초하여 시간표를 재검토했다.” (調査結果 / に基づいて / 時刻表を見直した 사용)',
    constraintsEn: 'Use 〜に基づいて connecting 調査結果 to 時刻表を見直した.',
    constraintsKo: '調査結果 뒤에 に基づいて를 연결해 時刻表を見直した와 호응시키세요.',
    expectedAnswers: [
      '調査結果に基づいて時刻表を見直した',
      '調査結果に基づいて、時刻表を見直した',
      '調査結果に基づき時刻表を見直した',
      '調査結果に基づき、時刻表を見直した',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '調査結果に基づいて時刻表を見直しました',
        reason: 'Uses polite 見直しました; formal plain expository style was requested.',
        reasonKo: '격식 보통체(見直した)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '調査結果に反して時刻表を見直した',
        reason: 'に反して means “contrary to”, reversing the required meaning “based on”.',
        reasonKo: 'に反して는 “~에 반하여”로 요구된 의미(“~에 기초하여”)와 반대입니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['調査結果に基', '時刻表を見直した'],
    explanationEn: 'Both 「〜に基づいて」 and written stem 「〜に基づき」 are accepted formal variants.',
    explanationKo: '「〜に基づいて」와 문어 중지형 「〜に基づき」 모두 정확한 격식 표현입니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== C1.1 ====================
  {
    id: 'cp-c11-01',
    level: 'C1.1',
    targetIds: ['G337', 'G339'],
    assessedFunction: 'Scope expansion 〜にとどまらず in formal written prose',
    promptEn: 'Write in formal written Japanese: “The impact was not limited to local agriculture, and spread to tourism as well.” (Use 影響は地元農業 / 観光業にも広がった with the formal “not limited to” scope-expansion pattern)',
    promptKo: '격식 문어체로 작성하세요: “영향은 지역 농업에 그치지 않고 관광업으로도 확산되었다.” (影響は地元農業 / 観光業にも広がった + 범위 확장 구문 사용)',
    constraintsEn: 'Use 〜にとどまらず paired with inclusive も in the second clause.',
    constraintsKo: '〜にとどまらず와 뒤 절의 も를 호응시켜 작성하세요.',
    expectedAnswers: [
      '影響は地元農業にとどまらず観光業にも広がった',
      '影響は地元農業にとどまらず、観光業にも広がった',
      '影響は地元の農業にとどまらず観光業にも広がった',
      '影響は地元の農業にとどまらず、観光業にも広がった',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '影響は地元農業にとどまらず観光業にも広がりました',
        reason: 'Uses polite 広がりました instead of formal plain written prose.',
        reasonKo: '격식 문어체(広がった)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '影響は地元農業にすぎず観光業にも広がった',
        reason: 'にすぎず minimizes scope (“merely”) rather than expanding beyond it (にとどまらず).',
        reasonKo: 'にすぎず는 축소 한정(“불과하다”)이므로 범위 확장에는 にとどまらず를 써야 합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['にとどまらず', '観光業にも広がった'],
    explanationEn: '「〜にとどまらず…にも」 cleanly conveys scope expansion beyond an initial domain.',
    explanationKo: '「〜にとどまらず…にも」는 앞 영역에 머물지 않고 더 넓게 확산됨을 나타냅니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-c11-02',
    level: 'C1.1',
    targetIds: ['G367', 'G369'],
    assessedFunction: 'Normative benchmark evaluation 〜に照らして',
    promptEn: 'Write in formal written style: “We evaluate the proposal in light of existing guidelines.” (Use 現行の指針 / に照らして / 提案を評価する)',
    promptKo: '격식 문어체로 작성하세요: “현행 지침에 비추어 제안을 평가한다.” (現行の指針 / に照らして / 提案を評価する 사용)',
    constraintsEn: 'Use 〜に照らして (or formal stem 〜に照らし) in plain expository style.',
    constraintsKo: '〜に照らして(또는 〜に照らし)를 격식 보통체로 작성하세요.',
    expectedAnswers: [
      '現行の指針に照らして提案を評価する',
      '現行の指針に照らして、提案を評価する',
      '現行の指針に照らし提案を評価する',
      '現行の指針に照らし、提案を評価する',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '現行の指針に照らして提案を評価します',
        reason: 'Uses polite 評価します instead of formal plain style.',
        reasonKo: '격식 보통체(評価する)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '現行の指針をよそに提案を評価する',
        reason: 'をよそに means “ignoring/despite”, the opposite of evaluating in light of guidelines.',
        reasonKo: 'をよそに는 “무시하고”라는 뜻으로 요구된 의미와 반대입니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['指針に照らし', '提案を評価する'],
    explanationEn: 'Both 「〜に照らして」 and stem 「〜に照らし」 accurately express evaluating against a formal standard.',
    explanationKo: '「〜に照らして」와 문어 중지형 「〜に照らし」 모두 기준에 비춘 심사를 정확히 표현합니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },

  // ==================== C1.2 ====================
  {
    id: 'cp-c12-01',
    level: 'C1.2',
    targetIds: ['G402', 'G404'],
    assessedFunction: 'Indispensable prerequisite 〜なくして〜ない',
    promptEn: 'Write in formal persuasive prose: “Long-term reform cannot succeed without citizen trust.” (Use 市民の信頼 / なくして / 長期的な改革は成功しない)',
    promptKo: '격식 설득 문체로 작성하세요: “시민의 신뢰 없이는 장기적인 개혁은 성공하지 못한다.” (市民の信頼 / なくして / 長期的な改革は成功しない 사용)',
    constraintsEn: 'Use 〜なくして（は） paired with a negative predicate.',
    constraintsKo: '〜なくして(또는 〜なくしては)와 부정 술어를 호응시키세요.',
    expectedAnswers: [
      '市民の信頼なくして長期的な改革は成功しない',
      '市民の信頼なくして、長期的な改革は成功しない',
      '市民の信頼なくしては長期的な改革は成功しない',
      '市民の信頼なくしては、長期的な改革は成功しない',
      '市民の信頼なくして長期的な改革は成功し得ない',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '市民の信頼なくして長期的な改革は成功しません',
        reason: 'Uses polite 成功しません instead of formal persuasive plain style.',
        reasonKo: '격식 보통체(成功しない／成功し得ない)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '市民の信頼なくして長期的な改革は成功する',
        reason: 'Polarity error: 〜なくして requires a negative predicate (成功しない / 成功し得ない).',
        reasonKo: '극성 오류: 〜なくして 뒤에는 반드시 부정 술어가 호응해야 합니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['信頼なくして', '成功し'],
    explanationEn: '「Xなくして（は）Yない」 pairs an indispensable prerequisite with a formal negative predicate.',
    explanationKo: '「Xなくして(は)Yない」는 필수 전제와 부정 술어를 결합하는 격식 설득 구문입니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
  {
    id: 'cp-c12-02',
    level: 'C1.2',
    targetIds: ['G391', 'G392'],
    assessedFunction: 'Measured formal critique 〜とは言い難い',
    promptEn: 'Write in formal academic prose: “The current evidence can hardly be called sufficient.” (Use 現行の根拠は / 十分 with the formal measured-critique “hardly be called” pattern)',
    promptKo: '학술·비평 문체로 작성하세요: “현행 근거는 충분하다고 말하기 어렵다.” (現行の根拠は / 十分 + 절제된 비평 구문 사용)',
    constraintsEn: 'Attach とは言い難い cleanly to 十分 (or 十分だ) without stacking polite endings.',
    constraintsKo: '十分(또는 十分だ) 뒤에 とは言い難い를 격식 보통체로 연결하세요.',
    expectedAnswers: [
      '現行の根拠は十分とは言い難い',
      '現行の根拠は十分だとは言い難い',
      '現行の根拠は十分とはいいがたい',
      '現行の根拠は十分だとはいいがたい',
    ],
    constraintMismatchPatterns: [
      {
        pattern: '現行の根拠は十分とは言い難いです',
        reason: 'Polite です mixes register; academic plain style was requested.',
        reasonKo: '학술 보통체(言い難い)가 요구되었습니다.',
        category: 'register',
      },
    ],
    knownErrorPatterns: [
      {
        pattern: '現行の根拠は十分と言うに値する',
        reason: 'Reverses the intended critical judgment into positive praise.',
        reasonKo: '비판적 유보가 아니라 긍정 평가로 의미가 뒤바뀌었습니다.',
        category: 'grammar',
      },
    ],
    requiredKeyComponents: ['現行の根拠は', '十分'],
    explanationEn: 'Both 「十分とは言い難い」 and 「十分だとは言い難い」 (kanji or hiragana いいがたい) are natural formal evaluations.',
    explanationKo: '「十分とは言い難い」와 「十分だとは言い難い」 모두 절제된 학술 비평 표현으로 정답 인정됩니다.',
    revision: '2.7.0',
    provenance: 'bunsho_27_authored',
  },
];

export const COURSE_CONSTRAINED_BY_LEVEL: Record<LevelId, ConstrainedProductionItem[]> = {
  'A1.1': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'A1.1'),
  'A1.2': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'A1.2'),
  'A2.1': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'A2.1'),
  'A2.2': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'A2.2'),
  'B1.1': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'B1.1'),
  'B1.2': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'B1.2'),
  'B2.1': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'B2.1'),
  'B2.2': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'B2.2'),
  'C1.1': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'C1.1'),
  'C1.2': COURSE_CONSTRAINED_PRODUCTION_ITEMS.filter((i) => i.level === 'C1.2'),
};
