import { LevelId } from '../types/curriculum';
import {
  EXTRA_COURSE_OBJECTIVE_ITEMS,
  EXTRA_PLACEMENT_QUESTIONS,
  SECOND_OPEN_PRODUCTION_TASKS,
} from './assessmentsExtra';

export type AssessmentSkill =
  | 'grammar_nuance'
  | 'sentence_transfer'
  | 'reading_comprehension'
  | 'register_control'
  | 'open_production';

export interface HeldOutObjectiveItem {
  id: string;
  level: LevelId;
  skill: Exclude<AssessmentSkill, 'open_production'>;
  passageJa?: string;
  prompt: string;
  promptKo: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  targetConcept: string;
}

export interface HeldOutOpenProductionItem {
  id: string;
  level: LevelId;
  skill: 'open_production';
  prompt: string;
  promptKo: string;
  constraints: string;
  modelAnswerJa: string;
  modelAnswerEn: string;
  rubricCriteria: string[];
}

export interface CourseAssessmentBlueprint {
  id: string;
  level: LevelId;
  title: string;
  titleKo: string;
  estimatedMinutes: number;
  measuredSkills: string[];
  permittedAssistance: string;
  scoringLimits: string;
  objectiveItems: HeldOutObjectiveItem[];
  openProduction: HeldOutOpenProductionItem;
  openProductionTasks?: HeldOutOpenProductionItem[];
}

/**
 * Dedicated Held-Out Assessment Inventory (Spec 2.0.1 §66–§67 & Bunshō 2.1).
 * Deliberately kept completely separate from ALL_SENTENCES, GRAMMAR_ACADEMY_LESSONS,
 * and READING_ACADEMY_PASSAGES so routine study and search never spoil transfer items.
 */
const BASE_COURSE_ASSESSMENTS: CourseAssessmentBlueprint[] = [
  {
    id: 'assess-a11',
    level: 'A1.1',
    title: 'A1.1 Transfer Check — Elementary Predicates & Daily Statements',
    titleKo: 'A1.1 전이 평가 — 기초 서술어 및 일상 문장',
    estimatedMinutes: 4,
    measuredSkills: ['Basic particles (は・が・に・で・を)', 'Polite copula & verbs', 'Short notice reading'],
    permittedAssistance: 'Original Japanese text only. Furigana & translation are disabled during formal check.',
    scoringLimits: 'Objective items are auto-scored; written production uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-a11-01',
        level: 'A1.1',
        skill: 'grammar_nuance',
        prompt: 'Choose the natural particle for an action location: 毎週、市民センターの和室（　）書道を習います。',
        promptKo: '동작이 일어나는 장소에 자연스러운 조사를 고르세요: 毎週、市民センターの和室（　）書道を習います。',
        options: ['に', 'で', 'へ', 'が'],
        correctIndex: 1,
        explanation: 'Use で to mark the location where an active event (習います) takes place; に marks static existence or destination.',
        targetConcept: 'G020 Action-location で',
      },
      {
        id: 'ho-a11-02',
        level: 'A1.1',
        skill: 'reading_comprehension',
        passageJa: '【お知らせ】あしたの午前九時から十一時まで、会議室Ａにいます。午後から大阪へ行きます。',
        prompt: 'Where will the writer be at 10:00 AM tomorrow?',
        promptKo: '글쓴이는 내일 오전 10시에 어디에 있을 예정입니까?',
        options: ['In Osaka', 'In Meeting Room A', 'At home', 'At the train station'],
        correctIndex: 1,
        explanation: '午前九時から十一時まで、会議室Ａにいます states they are in Meeting Room A from 9:00 to 11:00 AM.',
        targetConcept: 'G022–G023 Existence いる & location に',
      },
    ],
    openProduction: {
      id: 'ho-a11-open',
      level: 'A1.1',
      skill: 'open_production',
      prompt: 'Write 2 polite sentences introducing yourself and stating where you usually study or work.',
      promptKo: '정중체(です/ます)로 자기소개와 평소 공부하거나 일하는 장소를 2문장으로 작성하세요.',
      constraints: 'Use polite ます/です style and accurate location particle で.',
      modelAnswerJa: 'はじめまして、キムです。毎日、カフェで日本語を勉強します。',
      modelAnswerEn: 'Nice to meet you, I am Kim. Every day, I study Japanese at a cafe.',
      rubricCriteria: [
        'Uses polite です / ます endings consistently',
        'Uses は for topic and で for action location',
        'Fulfils both introduction and location prompt parts',
      ],
    },
  },
  {
    id: 'assess-a12',
    level: 'A1.2',
    title: 'A1.2 Transfer Check — Past Tense, Adjectives & Quantities',
    titleKo: 'A1.2 전이 평가 — 과거형, 형용사 및 수량 표현',
    estimatedMinutes: 4,
    measuredSkills: ['い vs な adjective past negation', 'Time expressions with/without に', 'Short schedule comprehension'],
    permittedAssistance: 'Original Japanese prompt only; no hints during formal attempt.',
    scoringLimits: 'Objective comprehension separated from self-assessed production.',
    objectiveItems: [
      {
        id: 'ho-a12-01',
        level: 'A1.2',
        skill: 'grammar_nuance',
        prompt: 'Select the correct polite past-negative of 忙しい (busy): 先週はあまり（　）。',
        promptKo: '忙しい의 올바른 정중 과거 부정형을 고르세요: 先週はあまり（　）。',
        options: ['忙しいじゃなかったです', '忙しくなかったです', '忙しではありませんでした', '忙しかったじゃないです'],
        correctIndex: 1,
        explanation: 'い-adjectives replace final い with くなかったです for polite past negative.',
        targetConcept: 'G030 い-adjective past negative',
      },
      {
        id: 'ho-a12-02',
        level: 'A1.2',
        skill: 'reading_comprehension',
        passageJa: 'きのうは雨が降りましたから、公園へ行きませんでした。家で静かな音楽を聞きました。',
        prompt: 'Why did the speaker stay home yesterday?',
        promptKo: '화자가 어제 집에 머문 이유는 무엇입니까?',
        options: ['Because they were sick', 'Because it rained', 'Because the park was closed', 'Because they had a meeting'],
        correctIndex: 1,
        explanation: 'きのうは雨が降りましたから indicates rain was the reason they did not go to the park.',
        targetConcept: 'G026–G027 Past verbs & reason から',
      },
    ],
    openProduction: {
      id: 'ho-a12-open',
      level: 'A1.2',
      skill: 'open_production',
      prompt: 'Describe a restaurant or place you visited recently using at least one い-adjective and one な-adjective.',
      promptKo: '최근 방문한 식당이나 장소를 い형용사와 な형용사를 각각 하나 이상 사용하여 설명하세요.',
      constraints: 'Polite register, accurate noun modification (な before noun for な-adjectives).',
      modelAnswerJa: '先週、駅前の静かなレストランへ行きました。料理はとてもおいしかったです。',
      modelAnswerEn: 'Last week I went to a quiet restaurant in front of the station. The food was very delicious.',
      rubricCriteria: [
        'Correctly inflects past tense verb and adjective',
        'Uses な before a noun when modifying with a な-adjective',
        'Clear, natural A1.2 sentence structure',
      ],
    },
  },
  {
    id: 'assess-a21',
    level: 'A2.1',
    title: 'A2.1 Transfer Check — Connected Actions, Requests & Potential',
    titleKo: 'A2.1 전이 평가 — 동작 연결, 요청 및 가능 표현',
    estimatedMinutes: 5,
    measuredSkills: ['て-form permissions & prohibitions', 'Potential constructions', 'Invitation notice reading'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; open request uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-a21-01',
        level: 'A2.1',
        skill: 'grammar_nuance',
        prompt: 'Which sentence politely asks permission to use flash inside a quiet exhibition hall?',
        promptKo: '조용한 전시실에서 플래시를 사용해도 되는지 정중히 허락을 구하는 문장은?',
        options: [
          '展示室でフラッシュを使ってはいけません。',
          '展示室でフラッシュを使ってもいいですか。',
          '展示室でフラッシュを使わないでください。',
          '展示室でフラッシュを使ったことがあります。',
        ],
        correctIndex: 1,
        explanation: '〜てもいいですか asks permission ("May I...?"), whereas てはいけません expresses prohibition.',
        targetConcept: 'G065 Asking permission 〜てもいいですか',
      },
      {
        id: 'ho-a21-02',
        level: 'A2.1',
        skill: 'reading_comprehension',
        passageJa: '土曜日の午後、駅前で昼ごはんを食べてから、新しい美術館へ行きませんか。チケットはもう買いました。',
        prompt: 'What has the sender already done?',
        promptKo: '보낸 사람이 이미 완료한 일은 무엇입니까?',
        options: ['Eaten lunch', 'Bought the museum tickets', 'Visited the new museum', 'Reserved a cafe table'],
        correctIndex: 1,
        explanation: 'チケットはもう買いました states the tickets have already been purchased.',
        targetConcept: 'G070 もう/まだ & G084 〜ませんか',
      },
    ],
    openProduction: {
      id: 'ho-a21-open',
      level: 'A2.1',
      skill: 'open_production',
      prompt: 'Write a short message inviting a friend to an activity this weekend and asking if they can join.',
      promptKo: '이번 주말 활동에 친구를 초대하고 참여할 수 있는지 묻는 짧은 메시지를 쓰세요.',
      constraints: 'Include a sequential て-form or 〜ませんか invitation.',
      modelAnswerJa: '今度の日曜日、公園を散歩してからコーヒーを飲みませんか。午後二時に来られますか。',
      modelAnswerEn: 'This Sunday, shall we walk in the park and then have coffee? Can you come at 2 PM?',
      rubricCriteria: [
        'Uses natural invitation form (〜ませんか)',
        'Correctly forms て-form sequence or potential verb',
        'Matches friendly-polite message context',
      ],
    },
  },
  {
    id: 'assess-a22',
    level: 'A2.2',
    title: 'A2.2 Transfer Check — Reasons, Relative Clauses & Benefactives',
    titleKo: 'A2.2 전이 평가 — 이유 설명, 관계절 및 수수 표현',
    estimatedMinutes: 5,
    measuredSkills: ['くれる vs あげる viewpoint', 'Relative clause parsing', 'Everyday advice'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; advice response uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-a22-01',
        level: 'A2.2',
        skill: 'grammar_nuance',
        prompt: 'Your coworker gave YOU a souvenir from Kyoto. Which verb matches speaker viewpoint?',
        promptKo: '동료가 나에게 교토 기념품을 주었습니다. 화자 시점에 맞는 동사는?',
        options: [
          '同僚が京都のお土産をあげました。',
          '同僚が京都のお土産をくれました。',
          '同僚に京都のお土産をくれました。',
          '私は同僚に京都のお土産をもらいました。',
        ],
        correctIndex: 1,
        explanation: 'Use くれる when someone gives something toward the speaker/in-group; あげる cannot take the speaker as recipient.',
        targetConcept: 'G096 くれる viewpoint',
      },
      {
        id: 'ho-a22-02',
        level: 'A2.2',
        skill: 'reading_comprehension',
        passageJa: '母が作ってくれたお弁当を電車に忘れてしまったので、駅の忘れ物センターに電話しました。',
        prompt: 'What happened to the lunchbox?',
        promptKo: '도시락에 무슨 일이 생겼습니까?',
        options: [
          'The speaker gave it to their mother',
          'The speaker accidentally left it on the train',
          'The station center made it',
          'The speaker ate it on the train',
        ],
        correctIndex: 1,
        explanation: '母が作ってくれたお弁当 (the bento my mother made for me) was forgotten on the train (忘れてしまった).',
        targetConcept: 'G104 Relative clause & G120 〜てしまう',
      },
    ],
    openProduction: {
      id: 'ho-a22-open',
      level: 'A2.2',
      skill: 'open_production',
      prompt: 'A friend says they cannot sleep well lately. Give practical advice with a brief reason.',
      promptKo: '최근 잠을 잘 못 잔다는 친구에게 짧은 이유와 함께 조언을 해 주세요.',
      constraints: 'Use 〜ほうがいい and から or ので.',
      modelAnswerJa: '寝る前にスマホを見ないほうがいいですよ。目が疲れるので、温かいお茶を飲んでみてください。',
      modelAnswerEn: 'You had better not look at your phone before bed. Because your eyes get tired, try drinking warm tea.',
      rubricCriteria: [
        'Forms 〜ほうがいい correctly with plain verb',
        'Connects reason naturally using ので or から',
        'Appropriate supportive tone',
      ],
    },
  },
  {
    id: 'assess-b11',
    level: 'B1.1',
    title: 'B1.1 Transfer Check — Conditionals, Voice & Evidentiality',
    titleKo: 'B1.1 전이 평가 — 조건문, 수동·사역 및 추측·전문',
    estimatedMinutes: 6,
    measuredSkills: ['Appearance vs Hearsay そうだ', 'Indirect passive interpretation', 'Conditional choice'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; experience narrative uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-b11-01',
        level: 'B1.1',
        skill: 'grammar_nuance',
        prompt: 'Distinguish appearance vs. hearsay: 天気予報によると、今夜は雪が（　）。',
        promptKo: '양태와 전문의 차이를 구별하세요: 天気予報によると、今夜は雪が（　）。',
        options: ['降りそうだ', '降るそうだ', '降ったそうだ', '降らなさそうだ'],
        correctIndex: 1,
        explanation: '天気予報によると ("according to the weather forecast") requires hearsay そうだ attached to plain form (降るそうだ), not stem appearance (降りそうだ).',
        targetConcept: 'G170 Appearance vs. Hearsay そうだ',
      },
      {
        id: 'ho-b11-02',
        level: 'B1.1',
        skill: 'reading_comprehension',
        passageJa: '急いでホームに走ったのに、目の前でドアが閉まってしまい、大事な会議に遅れそうになった。幸い次の急行に乗れたので間に合った。',
        prompt: 'Did the speaker actually arrive late to the meeting?',
        promptKo: '화자는 실제로 중요한 회의에 지각했습니까?',
        options: [
          'Yes, they missed the meeting completely',
          'No, they nearly were late but caught the next express train in time',
          'Yes, because the express train was canceled',
          'The passage does not mention the outcome',
        ],
        correctIndex: 1,
        explanation: '遅れそうになった ("almost became late") is resolved by 次の急行に乗れたので間に合った ("made it in time").',
        targetConcept: 'G166 Appearance そうだ & G122 Concession のに',
      },
    ],
    openProduction: {
      id: 'ho-b11-open',
      level: 'B1.1',
      skill: 'open_production',
      prompt: 'Write 2–3 sentences describing an unexpected inconvenience you experienced, using passive or 〜てしまう.',
      promptKo: '예기치 않게 겪은 곤란한 일을 수동태 또는 〜てしまう를 사용해 2~3문장으로 서술하세요.',
      constraints: 'Clearly express affected viewpoint and outcome.',
      modelAnswerJa: '昨日、傘を持たずに出かけたら、急に大雨に降られてしまった。駅まで走ったが、服がすっかり濡れてしまった。',
      modelAnswerEn: 'Yesterday, when I went out without an umbrella, I got caught in sudden heavy rain. I ran to the station, but my clothes got completely soaked.',
      rubricCriteria: [
        'Accurate indirect passive or 〜てしまう formation',
        'Coherent chronological flow',
        'Consistent plain or polite register throughout',
      ],
    },
  },
  {
    id: 'assess-b12',
    level: 'B1.2',
    title: 'B1.2 Transfer Check — Transitivity, Resultant States & Nominalization',
    titleKo: 'B1.2 전이 평가 — 자타동사, 결과 상태 및 명사화',
    estimatedMinutes: 6,
    measuredSkills: ['〜ている vs 〜てある', 'こと vs の nominalizers', 'Opinion with supporting reasons'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; connected opinion uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-b12-01',
        level: 'B1.2',
        skill: 'grammar_nuance',
        prompt: 'You enter a meeting room and see chairs intentionally arranged for guests: 会議室にいすがきれいに（　）。',
        promptKo: '손님을 위해 의자가 미리 가지런히 놓여 있는 상태를 나타내는 자연스러운 표현은?',
        options: ['並べてある', '並んである', '並べている', '並ぶことになっている'],
        correctIndex: 0,
        explanation: 'Transitive verb + てある (並べてある) describes a resultant state created intentionally by someone in advance.',
        targetConcept: 'G181 Intentional resultant-state 〜てある',
      },
      {
        id: 'ho-b12-02',
        level: 'B1.2',
        skill: 'grammar_nuance',
        prompt: 'Which nominalizer is required before perception verb 聞こえる? 隣の部屋からピアノを弾く（　）が聞こえる。',
        promptKo: '지각동사 聞こえる 앞에서 자연스러운 명사화 표지는? 隣の部屋からピアノを弾く（　）が聞こえる。',
        options: ['こと', 'の', 'わけ', 'はず'],
        correctIndex: 1,
        explanation: 'Direct sensory perception verbs (見る・聞く・聞こえる) take の rather than abstract こと.',
        targetConcept: 'G203 こと vs の selection',
      },
    ],
    openProduction: {
      id: 'ho-b12-open',
      level: 'B1.2',
      skill: 'open_production',
      prompt: 'State a brief opinion about working or studying remotely, presenting one benefit and one drawback.',
      promptKo: '재택근무나 원격학습에 대한 의견을 장점 하나와 단점 하나를 들어 서술하세요.',
      constraints: 'Use a contrastive connector such as 一方で or ながらも.',
      modelAnswerJa: '在宅勤務は通勤時間が減る一方で、同僚と気軽に相談しにくくなるという課題もあると思う。',
      modelAnswerEn: 'While remote work reduces commuting time, I think it also brings the challenge that it becomes harder to consult coworkers casually.',
      rubricCriteria: [
        'Balances both sides with 一方で / ながらも / けれど',
        'Accurate verb/adjective modification',
        'Coherent opinion framing',
      ],
    },
  },
  {
    id: 'assess-b21',
    level: 'B2.1',
    title: 'B2.1 Transfer Check — Partial Negation, Modality & Argumentation',
    titleKo: 'B2.1 전이 평가 — 부분 부정, 양태 및 논리적 주장',
    estimatedMinutes: 7,
    measuredSkills: ['わけではない vs とは限らない', 'Indirect refusal & hedging', 'Argument nuance'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; qualified argument uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-b21-01',
        level: 'B2.1',
        skill: 'grammar_nuance',
        prompt: 'Select the best expression to reject an overgeneralization ("Expensive things are not necessarily high quality"): 高いものが必ずしも品質が良い（　）。',
        promptKo: '성급한 일반화를 반박하는 가장 자연스러운 표현은? 高いものが必ずしも品質が良い（　）。',
        options: ['ざるを得ない', 'とは限らない', 'わけにはいかない', 'に違いない'],
        correctIndex: 1,
        explanation: '必ずしも〜とは限らない specifically qualifies universal generalizations ("not necessarily").',
        targetConcept: 'G226–G229 Partial negation & qualification',
      },
      {
        id: 'ho-b21-02',
        level: 'B2.1',
        skill: 'reading_comprehension',
        passageJa: '新案には確かにコスト削減という利点があるものの、現場の負担増を考慮せずに導入すれば、かえって生産性が落ちかねない。',
        prompt: 'What is the writer’s stance toward the new proposal?',
        promptKo: '필자의 새 제안에 대한 입장은 무엇입니까?',
        options: [
          'Unconditional support due to cost savings',
          'Acknowledges cost benefits, but warns productivity could drop if frontline workload is ignored',
          'Claims the proposal saves no money at all',
          'States the proposal has already failed',
        ],
        correctIndex: 1,
        explanation: '利点があるものの concedes the benefit, while 落ちかねない warns of a serious negative risk.',
        targetConcept: 'G243 Concession ものの & G354 Risk かねない',
      },
    ],
    openProduction: {
      id: 'ho-b21-open',
      level: 'B2.1',
      skill: 'open_production',
      prompt: 'Respond politely to a sweeping claim ("AI tools make language learning unnecessary") with a qualified counterargument.',
      promptKo: '단정적인 주장("번역 도구가 있으면 외국어 공부는 불필요하다")에 대해 유보적 반론을 정중히 작성하세요.',
      constraints: 'Include at least one B2 qualifier (〜わけではない / 〜とは限らない / 〜からといって).',
      modelAnswerJa: '翻訳ツールが便利になったからといって、語学学習が不要になるわけではない。細かなニュアンスや信頼関係は直接の対話を通じてこそ築かれるからだ。',
      modelAnswerEn: 'Just because translation tools have become convenient does not mean language learning becomes unnecessary. Subtle nuance and trust are built precisely through direct dialogue.',
      rubricCriteria: [
        'Uses B2 qualification pattern accurately',
        'Avoids absolute overstatement while defending clear thesis',
        'Natural formal/expository cohesion',
      ],
    },
  },
  {
    id: 'assess-b22',
    level: 'B2.2',
    title: 'B2.2 Transfer Check — Keigo Perspective & Professional Register',
    titleKo: 'B2.2 전이 평가 — 경어 시점 및 비즈니스 문체',
    estimatedMinutes: 7,
    measuredSkills: ['尊敬語 vs 謙譲語Ⅰ/Ⅱ participant roles', 'Formal written reformulation', 'Workplace email'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; formal correspondence uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-b22-01',
        level: 'B2.2',
        skill: 'register_control',
        prompt: 'In an email to a client, you want to say "I have reviewed the document you sent." Which is appropriate?',
        promptKo: '거래처에 "보내주신 자료를 확인했습니다"를 겸양어로 적절히 표현한 문장은?',
        options: [
          'お送りいただいた資料を拝見いたしました。',
          'お送りいただいた資料をご覧になりました。',
          'お送りした資料をお召し上がりになりました。',
          '送ってくれた資料を拝見なさいました。',
        ],
        correctIndex: 0,
        explanation: '拝見いたしました humbly lowers the speaker’s action of looking/reading; ご覧になる elevates the OTHER person’s action.',
        targetConcept: 'G285–G288 Humble 謙譲語 vs Respectful 尊敬語',
      },
      {
        id: 'ho-b22-02',
        level: 'B2.2',
        skill: 'reading_comprehension',
        passageJa: '本件につきましては、関係部署との調整を踏まえた上で、来週火曜日までにご回答申し上げます。なお、日程の変更をご希望の場合はお知らせください。',
        prompt: 'What is the writer committing to do by next Tuesday?',
        promptKo: '글쓴이가 다음 주 화요일까지 하겠다고 약속한 내용은?',
        options: [
          'Cancel the project',
          'Provide a formal reply after coordinating with relevant departments',
          'Change the meeting schedule unilaterally',
          'Send a bill to the client',
        ],
        correctIndex: 1,
        explanation: '関係部署との調整を踏まえた上で…ご回答申し上げます commits to replying after internal coordination.',
        targetConcept: 'G289–G292 Formal correspondence & G368 を踏まえて',
      },
    ],
    openProduction: {
      id: 'ho-b22-open',
      level: 'B2.2',
      skill: 'open_production',
      prompt: 'Reformulate this casual message into a polite business email sentence: 「明日の打ち合わせ、三時からに変更してもいい？」',
      promptKo: '다음 반말 메시지를 정중한 비즈니스 이메일 문장으로 바꾸세요: 「明日の打ち合わせ、三時からに変更してもいい？」',
      constraints: 'Use appropriate formal request (〜ていただけますでしょうか / 〜させていただいてもよろしいでしょうか).',
      modelAnswerJa: '恐れ入りますが、明日の打ち合わせを午後三時からに変更させていただいてもよろしいでしょうか。',
      modelAnswerEn: 'I apologize for the inconvenience, but would it be permissible to move tomorrow’s meeting to 3:00 PM?',
      rubricCriteria: [
        'Correctly elevates client/recipient and humbles own request',
        'Preserves exact meaning (tomorrow’s meeting → 3 PM)',
        'Maintains consistent business email register',
      ],
    },
  },
  {
    id: 'assess-c11',
    level: 'C1.1',
    title: 'C1.1 Transfer Check — Implicit Assumptions, Anaphora & Institutional Prose',
    titleKo: 'C1.1 전이 평가 — 암묵적 전제, 지시어 및 고급 문어 독해',
    estimatedMinutes: 8,
    measuredSkills: ['Advanced scope & concession', 'Unstated premise & anaphora resolution', 'Institutional prose'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; textual justification uses rubric self-assessment.',
    objectiveItems: [
      {
        id: 'ho-c11-01',
        level: 'C1.1',
        skill: 'grammar_nuance',
        prompt: 'Choose the formal expression conveying "not merely X, but extending even to Y": 今回の改革は業務効率の向上（　）、組織文化そのものの見直しを迫るものだ。',
        promptKo: '"X에 그치지 않고 Y까지 미치다"의 격식 표현을 고르세요.',
        options: ['にとどまらず', 'までもなく', 'をよそに', 'にかこつけて'],
        correctIndex: 0,
        explanation: '〜にとどまらず ("not stopping at X") accurately pairs with broader organizational consequences.',
        targetConcept: 'G336 Scope extension 〜にとどまらず',
      },
      {
        id: 'ho-c11-02',
        level: 'C1.1',
        skill: 'reading_comprehension',
        passageJa: '統計上の平均値が改善したとはいえ、地域間の格差が拡大している現状を看過するわけにはいかない。数値のみをもって成功と断じるのは早計と言わざるを得ない。',
        prompt: 'Which unstated premise underlies the author’s critique?',
        promptKo: '필자의 비판 바탕에 깔린 암묵적 전제는 무엇입니까?',
        options: [
          'Statistical averages are completely fabricated',
          'True policy success must consider regional equity, not just aggregate averages',
          'Regional disparities have already disappeared',
          'No numerical data should ever be collected',
        ],
        correctIndex: 1,
        explanation: 'By contrasting 統計上の平均値が改善 with 地域間の格差が拡大, the author presupposes that equity across regions is necessary to call a policy successful.',
        targetConcept: 'G341 〜とはいえ & G377 Reconstructing unstated premises',
      },
    ],
    openProduction: {
      id: 'ho-c11-open',
      level: 'C1.1',
      skill: 'open_production',
      prompt: 'Paraphrase this institutional sentence into clear neutral Japanese without losing its qualification: 「従来の枠組みを踏襲するだけでは、変化の激しい市場環境に対応し得ないと言わざるを得ない。」',
      promptKo: '다음 문어체 문장의 유보적 뉘앙스를 유지하면서 자연스러운 중립 일본어로 바꿔 쓰세요.',
      constraints: 'Preserve both the condition ("merely following legacy frameworks") and the qualified necessity.',
      modelAnswerJa: 'これまでのやり方をそのまま続けるだけでは、変化の速い市場に対応できないと言えます。',
      modelAnswerEn: 'It can be said that simply continuing previous methods will not be enough to adapt to a rapidly changing market.',
      rubricCriteria: [
        'Accurately preserves core proposition and scope',
        'Smoothly converts literary/institutional endings (踏襲・得ない・ざるを得ない) to clear neutral prose',
        'No distortion of speaker certainty',
      ],
    },
  },
  {
    id: 'assess-c12',
    level: 'C1.2',
    title: 'C1.2 Transfer Check — Synthesis, Calibrated Stance & Register Adaptation',
    titleKo: 'C1.2 전이 평가 — 다관점 종합, 논조 조절 및 문체 전환',
    estimatedMinutes: 8,
    measuredSkills: ['Calibrated certainty (とまでは言えない / とも言い難い)', 'Multi-perspective synthesis', 'Register preservation'],
    permittedAssistance: 'Original Japanese only.',
    scoringLimits: 'Objective items auto-scored; synthesis writing uses rubric self-assessment — not official C1 certification.',
    objectiveItems: [
      {
        id: 'ho-c12-01',
        level: 'C1.2',
        skill: 'grammar_nuance',
        prompt: 'Select the expression that carefully hedges a strong claim ("while imperfect, one cannot go so far as to call it a failure"): 課題は残るものの、今回の試みが失敗だった（　）。',
        promptKo: '극단적 단정을 피하며 신중히 유보하는 표현은?',
        options: ['とまでは言えない', 'にほかならない', 'を余儀なくされた', 'に先立って'],
        correctIndex: 0,
        explanation: '〜とまでは言えない calibrates evaluation by conceding limitations while rejecting an extreme label.',
        targetConcept: 'G389 Qualification 〜とまでは言えない',
      },
      {
        id: 'ho-c12-02',
        level: 'C1.2',
        skill: 'reading_comprehension',
        passageJa: 'Ａ氏は自動化による生産性向上を評価する一方、Ｂ氏は雇用構造の急変に伴う社会的コストを懸念する。両者の見解は一見対立しているようだが、移行期の再教育投資が不可欠である点では一致している。',
        prompt: 'How does the passage synthesize Speaker A and Speaker B’s positions?',
        promptKo: '지문은 A씨와 B씨의 견해를 어떻게 종합하고 있습니까?',
        options: [
          'It rejects Speaker B’s concerns as unfounded',
          'It shows that despite surface disagreement, both agree transitional retraining investment is essential',
          'It argues neither automation nor retraining matters',
          'It claims both speakers oppose productivity gains',
        ],
        correctIndex: 1,
        explanation: '一見対立しているようだが…点では一致している identifies shared ground beneath differing emphases.',
        targetConcept: 'G388 Synthesizing competing perspectives',
      },
    ],
    openProduction: {
      id: 'ho-c12-open',
      level: 'C1.2',
      skill: 'open_production',
      prompt: 'Write a 3-sentence synthesis comparing two viewpoints on urban tourism growth, ending with a calibrated recommendation.',
      promptKo: '도시 관광 성장에 대한 두 관점을 비교하고 신중한 제언으로 마무리하는 3문장 종합 글을 작성하세요.',
      constraints: 'Distinguish attributed views from your own conclusion; use calibrated hedging (〜とも言い難い / 〜を踏まえると).',
      modelAnswerJa: '観光客の増加は地域経済を活性化させるという指摘がある一方、住民の生活環境への負荷を懸念する声も根強い。双方の観点を踏まえると、単なる受け入れ人数の拡大だけでは持続可能とは言い難い。受け入れ体制の整備と分散型の観光施策を並行して進めることが望まれる。',
      modelAnswerEn: 'While some point out that rising tourism revitalizes local economies, concerns over the burden on residents’ living environments remain strong. Considering both perspectives, simply expanding visitor numbers can hardly be called sustainable. Developing reception infrastructure alongside dispersed tourism policies is advisable.',
      rubricCriteria: [
        'Accurately attributes competing perspectives without conflation',
        'Uses calibrated stance rather than unsupported absolutism',
        'Maintains cohesive, publication-grade formal prose',
      ],
    },
  },
];

export const COURSE_ASSESSMENTS: CourseAssessmentBlueprint[] = BASE_COURSE_ASSESSMENTS.map(
  (assessment) => {
    const extraObj = EXTRA_COURSE_OBJECTIVE_ITEMS[assessment.level] || [];
    const secondOpen = SECOND_OPEN_PRODUCTION_TASKS[assessment.level];
    return {
      ...assessment,
      estimatedMinutes: assessment.estimatedMinutes + 4,
      objectiveItems: [...assessment.objectiveItems, ...extraObj],
      openProductionTasks: secondOpen
        ? [assessment.openProduction, secondOpen]
        : [assessment.openProduction],
    };
  }
);

export interface PlacementQuestion {
  id: string;
  dimension: 'grammar' | 'reading';
  bandLevel: LevelId;
  passageJa?: string;
  prompt: string;
  promptKo: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * Optional Multidimensional Placement Diagnostic (Spec §67 & Bunshō 2.1).
 * 25 unseen held-out items spanning A1.1–C1.2 across Grammar and Reading.
 * Estimates independent starting courses without locking any course or certifying official proficiency.
 */
const BASE_PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pl-g-a1',
    dimension: 'grammar',
    bandLevel: 'A1.2',
    prompt: 'Select the accurate polite negative past: きのうはテレビを（　）。',
    promptKo: '정확한 정중 과거 부정형을 고르세요: きのうはテレビを（　）。',
    options: ['見ませんでした', '見ないでした', '見ません', '見なかったます'],
    correctIndex: 0,
    explanation: 'Polite negative past of verbs uses 〜ませんでした.',
  },
  {
    id: 'pl-g-a2',
    dimension: 'grammar',
    bandLevel: 'A2.2',
    prompt: 'Choose the natural clause connector for an unplanned simultaneous habit: 音楽を（　）、料理を作ります。',
    promptKo: '동시 동작을 나타내는 자연스러운 연결형은? 音楽を（　）、料理を作ります。',
    options: ['聞きながら', '聞いたあとで', '聞くために', '聞いたら'],
    correctIndex: 0,
    explanation: 'Verb stem + ながら expresses performing two actions simultaneously.',
  },
  {
    id: 'pl-g-b1',
    dimension: 'grammar',
    bandLevel: 'B1.2',
    prompt: 'Select the expression meaning "something was intentionally prepared and remains in that state": テーブルの上に資料が（　）。',
    promptKo: '누군가 의도적으로 준비해 둔 결과 상태를 나타내는 표현은?',
    options: ['置いてある', '置いている', '置かれる', '置くはずだ'],
    correctIndex: 0,
    explanation: 'Transitive verb + てある indicates an intentional preparatory resultant state.',
  },
  {
    id: 'pl-g-b2',
    dimension: 'grammar',
    bandLevel: 'B2.2',
    prompt: 'Choose the accurate humble-polite business request: 確認の上、明日までに（　）。',
    promptKo: '비즈니스 상황에서 "확인 후 내일까지 연락드리겠습니다"의 적절한 겸양 표현은?',
    options: ['ご連絡いたします', 'ご連絡なさいます', 'ご連絡されます', 'ご連絡いただきます'],
    correctIndex: 0,
    explanation: 'ご連絡いたします humbly refers to the speaker’s own action directed toward the recipient.',
  },
  {
    id: 'pl-g-c1',
    dimension: 'grammar',
    bandLevel: 'C1.1',
    prompt: 'Select the formal nuance "cannot help but / forced to": 予算削減により、計画の縮小（　）。',
    promptKo: '어쩔 수 없이 ~하게 되다(불가피성)의 고급 문어 표현은?',
    options: ['を余儀なくされた', 'に越したことはない', 'にとどまらず', 'の極みだ'],
    correctIndex: 0,
    explanation: '〜を余儀なくされる expresses being forced into an unavoidable course of action by external circumstances.',
  },
  {
    id: 'pl-r-a1',
    dimension: 'reading',
    bandLevel: 'A1.2',
    passageJa: 'この店は毎週月曜日が休みです。火曜日から日曜日まで、朝十時から夜八時まで開いています。',
    prompt: 'When is this shop closed?',
    promptKo: '이 가게는 언제 휴무입니까?',
    options: ['Every Monday', 'Every Sunday', 'After 10 AM', 'On Tuesdays'],
    correctIndex: 0,
    explanation: '毎週月曜日が休みです means closed every Monday.',
  },
  {
    id: 'pl-r-a2',
    dimension: 'reading',
    bandLevel: 'A2.2',
    passageJa: '駅前のパン屋はとても人気があるので、午後に行くと好きなパンが売り切れていることが多いです。',
    prompt: 'Why should you avoid going in the afternoon?',
    promptKo: '오후에 가면 안 좋은 이유는 무엇입니까?',
    options: [
      'The bakery is closed in the afternoon',
      'Popular bread is often sold out by the afternoon',
      'Prices double after noon',
      'The station is too far',
    ],
    correctIndex: 1,
    explanation: '売り切れていることが多いです states your favorite bread is often sold out.',
  },
  {
    id: 'pl-r-b1',
    dimension: 'reading',
    bandLevel: 'B1.2',
    passageJa: '最初は一人で始めるのが不安だったが、続けていくうちに同じ目標を持つ仲間が増え、今では毎週の練習が楽しみになった。',
    prompt: 'How did the writer’s feelings change over time?',
    promptKo: '글쓴이의 심경은 시간이 지나며 어떻게 변했습니까?',
    options: [
      'They quit because they felt lonely',
      'Initial anxiety turned into enjoyment as peers with the same goal joined',
      'They preferred practicing alone forever',
      'Weekly practice became too stressful',
    ],
    correctIndex: 1,
    explanation: '最初は…不安だったが…続けていくうちに…楽しみになった traces the shift from anxiety to enjoyment.',
  },
  {
    id: 'pl-r-b2',
    dimension: 'reading',
    bandLevel: 'B2.2',
    passageJa: '効率性を追求するあまり、顧客一人ひとりの事情に寄り添う姿勢が疎かになってしまっては本末転倒である。',
    prompt: 'What warning does the author convey?',
    promptKo: '필자가 경고하는 바는 무엇입니까?',
    options: [
      'Efficiency should never be measured',
      'Pursuing efficiency so excessively that customer care is neglected defeats the core purpose',
      'Customer circumstances are irrelevant to business',
      'Efficiency automatically improves empathy',
    ],
    correctIndex: 1,
    explanation: '追求するあまり…疎かになってしまっては本末転倒 ("putting the cart before the horse") warns against sacrificing core service for excess efficiency.',
  },
  {
    id: 'pl-r-c1',
    dimension: 'reading',
    bandLevel: 'C1.2',
    passageJa: '制度設計の巧拙は、平時の運用効率のみならず、想定外の事態に直面した際にどれだけ柔軟に軌道修正できるかによってこそ測られるべきだろう。',
    prompt: 'According to the author, what is the truer measure of institutional design?',
    promptKo: '필자에 따르면 제도 설계의 성패를 가르는 더 본질적인 기준은 무엇입니까?',
    options: [
      'Smooth operations during ordinary times alone',
      'How flexibly it can course-correct when facing unforeseen events, not merely normal-time efficiency',
      'Eliminating all unexpected events entirely',
      'Avoiding institutional design altogether',
    ],
    correctIndex: 1,
    explanation: 'のみならず…によってこそ測られるべき emphasizes adaptive resilience under unforeseen conditions.',
  },
];

const LEVEL_SORT_INDEX: Record<LevelId, number> = {
  'A1.1': 0,
  'A1.2': 1,
  'A2.1': 2,
  'A2.2': 3,
  'B1.1': 4,
  'B1.2': 5,
  'B2.1': 6,
  'B2.2': 7,
  'C1.1': 8,
  'C1.2': 9,
};

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  ...BASE_PLACEMENT_QUESTIONS,
  ...EXTRA_PLACEMENT_QUESTIONS,
].sort((a, b) => {
  if (a.dimension !== b.dimension) return a.dimension === 'grammar' ? -1 : 1;
  return LEVEL_SORT_INDEX[a.bandLevel] - LEVEL_SORT_INDEX[b.bandLevel];
});

export function recommendPlacementCourses(
  answers: Record<string, number>
): {
  sentenceCourse: LevelId;
  grammarCourse: LevelId;
  readingCourse: LevelId;
  grammarScore: number;
  readingScore: number;
  grammarTotal: number;
  readingTotal: number;
  answeredCount: number;
  insufficientEvidence: boolean;
  summary: string;
} {
  const grammarQs = PLACEMENT_QUESTIONS.filter((q) => q.dimension === 'grammar');
  const readingQs = PLACEMENT_QUESTIONS.filter((q) => q.dimension === 'reading');

  const answeredCount = PLACEMENT_QUESTIONS.filter((q) => answers[q.id] !== undefined).length;
  const grammarScore = grammarQs.filter((q) => answers[q.id] === q.correctIndex).length;
  const readingScore = readingQs.filter((q) => answers[q.id] === q.correctIndex).length;

  const insufficientEvidence = answeredCount < 5;

  const ratioToCourse = (score: number, total: number): LevelId => {
    const pct = total > 0 ? score / total : 0;
    if (pct < 0.15) return 'A1.1';
    if (pct < 0.25) return 'A1.2';
    if (pct < 0.38) return 'A2.1';
    if (pct < 0.5) return 'A2.2';
    if (pct < 0.62) return 'B1.1';
    if (pct < 0.72) return 'B1.2';
    if (pct < 0.82) return 'B2.1';
    if (pct < 0.9) return 'B2.2';
    if (pct < 0.96) return 'C1.1';
    return 'C1.2';
  };

  const grammarCourse = insufficientEvidence ? 'A1.1' : ratioToCourse(grammarScore, grammarQs.length);
  const readingCourse = insufficientEvidence ? 'A1.1' : ratioToCourse(readingScore, readingQs.length);
  const sentenceCourse =
    LEVEL_SORT_INDEX[grammarCourse] <= LEVEL_SORT_INDEX[readingCourse]
      ? grammarCourse
      : readingCourse;

  const summary = insufficientEvidence
    ? `Insufficient evidence (${answeredCount}/${PLACEMENT_QUESTIONS.length} items answered; minimum 5 required for a diagnostic estimate). Answer at least 5 items across Grammar and Reading for a starting recommendation, or freely choose any of the 10 courses directly.`
    : `Suggested starting points based on this ${PLACEMENT_QUESTIONS.length}-item diagnostic (${answeredCount} answered): Sentence ${sentenceCourse}, Grammar ${grammarCourse}, Reading ${readingCourse}. This is an internal starting recommendation only — all 10 courses remain freely open and you may override any focus anytime.`;

  return {
    sentenceCourse,
    grammarCourse,
    readingCourse,
    grammarScore,
    readingScore,
    grammarTotal: grammarQs.length,
    readingTotal: readingQs.length,
    answeredCount,
    insufficientEvidence,
    summary,
  };
}
