import { LevelId } from '../types/curriculum';
import { KnownErrorPattern } from '../utils/evaluation';
import { BUNSHO_31_CONTEXTUAL_GRAMMAR_CLOZE_BANK } from './contextualGrammarClozeBank';
import { BUNSHO_31_INTERACTIVE_DIALOGUE_SCENARIOS } from './interactiveDialogueBank';
import { R79_GUIDED_DIALOGUES } from './interactiveDialogueR79';
import { READING_PRODUCTION_BANK } from './readingProductionBank';
import {
  BUNSHO_31_CONTEXTUAL_TRANSFORMATION_BANK,
  BUNSHO_31_MORPHOLOGICAL_TRANSFORMATION_BANK,
} from './sentenceTransformationBank';
import { BUNSHO_31_SENTENCE_VARIATION_BANK } from './sentenceVariationBank';

/**
 * Bunshō 3.0 + 3.1 Supplementary Active Practice Banks
 *
 * STRICT PROVENANCE SEPARATION:
 * - Every record here is explicitly tagged `provenance: 'bunsho_30_supplementary' | 'bunsho_31_supplementary'`.
 * - NEVER merged into `ALL_SENTENCES` (5,420), `READING_ACADEMY_PASSAGES` (260),
 *   `GRAMMAR_TARGET_INVENTORY` (420), `UNIT_DIALOGUES` (20), or held-out assessments (602).
 * - Verified by `bunsho30.test.ts` and `bunsho31.test.ts` for zero leakage against all 602 held-out assessment items.
 */

export type SupplementaryProvenance = 'bunsho_30_supplementary' | 'bunsho_31_supplementary' | 'bunsho_r79_supplementary';

export interface ContextualGrammarClozeItem {
  id: string;
  level: LevelId;
  unitId: string;
  targetId: string;
  category: 'auxiliary' | 'connective' | 'conditional' | 'voice' | 'aspect' | 'modality' | 'register';
  beforeBlank: string;
  afterBlank: string;
  expectedAnswers: string[];
  options: string[];
  correctIndex: number;
  meaningEn: string;
  meaningKo: string;
  explanationEn: string;
  explanationKo: string;
  provenance: SupplementaryProvenance;
}

export interface SentenceTransformationItem {
  id: string;
  level: LevelId;
  unitId: string;
  targetId: string;
  kind: 'conjugation' | 'register' | 'voice' | 'conditional' | 'pragmatic';
  derivationKind?: 'authored_contextual' | 'verified_morphological';
  sourceJa: string;
  sourceEn: string;
  sourceKo: string;
  instructionEn: string;
  instructionKo: string;
  expectedAnswers: string[];
  requiredKeyComponents: string[];
  constraintMismatchPatterns?: KnownErrorPattern[];
  knownErrorPatterns?: KnownErrorPattern[];
  explanationEn: string;
  explanationKo: string;
  provenance: SupplementaryProvenance;
}

export interface SentenceVariationItem {
  id: string;
  level: LevelId;
  unitId: string;
  targetId: string;
  baseJa: string;
  baseEn: string;
  baseKo: string;
  variationGoalEn: string;
  variationGoalKo: string;
  modelAnswerJa: string;
  acceptableAlternatives: string[];
  rubricEn: string[];
  rubricKo: string[];
  provenance: SupplementaryProvenance;
}

export interface InteractiveDialogueBranchOption {
  id: string;
  labelJa: string;
  labelEn: string;
  labelKo: string;
  appropriateness: 'natural' | 'awkward_register' | 'off_context';
  replySpeakerJa: string;
  replyJa: string;
  replyEn: string;
  replyKo: string;
  feedbackEn: string;
  feedbackKo: string;
}

export interface InteractiveDialogueTurn {
  id: string;
  speakerJa: string;
  speakerEn: string;
  speakerKo: string;
  role: 'partner' | 'learner_cloze' | 'learner_branch' | 'learner_produce';
  japanese: string;
  english: string;
  korean: string;
  /** For learner_cloze */
  blankBefore?: string;
  blankAfter?: string;
  clozeOptions?: string[];
  clozeCorrectIndex?: number;
  /** For learner_branch */
  branchPromptEn?: string;
  branchPromptKo?: string;
  branches?: InteractiveDialogueBranchOption[];
  /** For learner_produce / guided speaking rehearsal */
  productionPromptEn?: string;
  productionPromptKo?: string;
  constraintsEn?: string;
  constraintsKo?: string;
  expectedAnswers?: string[];
  modelAnswerJa?: string;
  modelAnswerEn?: string;
  modelAnswerKo?: string;
  rubricEn?: string[];
  rubricKo?: string[];
}

export interface InteractiveDialogueScenario {
  id: string;
  level: LevelId;
  unitId: string;
  titleEn: string;
  titleKo: string;
  titleJa: string;
  settingEn: string;
  settingKo: string;
  register: string;
  targetIds: string[];
  turns: InteractiveDialogueTurn[];
  provenance: SupplementaryProvenance;
}

export type ReadingProductionTaskKind =
  | 'short_factual'
  | 'practical_reply'
  | 'dialogue_continuation'
  | 'retelling'
  | 'personal_response'
  | 'summary'
  | 'paraphrase'
  | 'explanation'
  | 'comparison'
  | 'evidence_response'
  | 'stance'
  | 'formal_reformulation'
  | 'synthesis'
  | 'structured_response';

export interface ReadingProductionPrompt {
  id: string;
  readingId?: string;
  revision?: number;
  level: LevelId;
  unitId?: string;
  genre?: string;
  taskKind: ReadingProductionTaskKind;
  promptEn: string;
  promptKo: string;
  constraintsEn: string;
  constraintsKo: string;
  modelAnswerJa: string;
  modelAnswerEn: string;
  modelAnswerKo: string;
  rubricEn: string[];
  rubricKo: string[];
  grammarTargets?: string[];
  reviewStatus?: string;
  provenance: SupplementaryProvenance;
}

/**
 * 20 Preserved Bunshō 3.0 Contextual Grammar Cloze Items (2 per course across all 10 courses A1.1–C1.2).
 */
export const BUNSHO_30_CONTEXTUAL_GRAMMAR_CLOZE_BANK: ContextualGrammarClozeItem[] = [
  {
    id: 'gc-a11-01',
    level: 'A1.1',
    unitId: 'a11-u02',
    targetId: 'G006',
    category: 'auxiliary',
    beforeBlank: 'すみません、図書館の入り口はあちら',
    afterBlank: '。',
    expectedAnswers: ['ですか', 'でしょうか'],
    options: ['ですか', 'でした', 'ますか', 'ではない'],
    correctIndex: 0,
    meaningEn: 'Excuse me, is the library entrance over there?',
    meaningKo: '실례합니다, 도서관 입구는 저쪽인가요?',
    explanationEn: 'Polite noun questions attach ですか directly to the predicate noun or demonstrative.',
    explanationKo: '명사·지시어의 정중한 의문문에는 ですか를 붙입니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a11-02',
    level: 'A1.1',
    unitId: 'a11-u05',
    targetId: 'G015',
    category: 'auxiliary',
    beforeBlank: '毎晩、夕食のあとで少し日本語の本を',
    afterBlank: '。',
    expectedAnswers: ['読みます', 'よみます'],
    options: ['読みます', '読むです', '読みましたか', '読まないます'],
    correctIndex: 0,
    meaningEn: 'Every evening after dinner, I read a Japanese book for a bit.',
    meaningKo: '매일 저녁 식사 후에 조금씩 일본어 책을 읽습니다.',
    explanationEn: 'Habitual polite present actions use the verb ます-form (読む → 読みます).',
    explanationKo: '습관적인 현재 동작의 정중형은 동사 ます형(読みます)을 씁니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a12-01',
    level: 'A1.2',
    unitId: 'a12-u01',
    targetId: 'G026',
    category: 'auxiliary',
    beforeBlank: 'きのうの夕方、駅前のパン屋はもう',
    afterBlank: '。',
    expectedAnswers: ['開いていませんでした', '閉まっていました', '休みでした'],
    options: ['休みでした', '休みます', '休みくないです', '休みだったます'],
    correctIndex: 0,
    meaningEn: 'Yesterday evening, the bakery in front of the station was already closed.',
    meaningKo: '어제 저녁, 역 앞 빵집은 이미 휴무였습니다.',
    explanationEn: 'Past polite noun predicates use でした (休み → 休みでした).',
    explanationKo: '명사 서술어의 정중 과거형은 でした를 사용합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a12-02',
    level: 'A1.2',
    unitId: 'a12-u04',
    targetId: 'G033',
    category: 'auxiliary',
    beforeBlank: 'このスープはあまり',
    afterBlank: 'ので、子どもでも飲めます。',
    expectedAnswers: ['辛くない', 'からくない'],
    options: ['辛くない', '辛いじゃない', '辛くありませんでした', '辛いない'],
    correctIndex: 0,
    meaningEn: 'Because this soup is not very spicy, even children can drink it.',
    meaningKo: '이 수프는 별로 맵지 않아서 아이도 먹을 수 있습니다.',
    explanationEn: 'い-adjectives negate by replacing い with くない (辛い → 辛くない).',
    explanationKo: 'い형용사 부정은 어미 い를 くない로 바꿉니다 (辛い → 辛くない).',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a21-01',
    level: 'A2.1',
    unitId: 'a21-u02',
    targetId: 'G055',
    category: 'connective',
    beforeBlank: '窓を少し',
    afterBlank: 'もいいですか。少し暑いです。',
    expectedAnswers: ['開けて', 'あけて'],
    options: ['開けて', '開く', '開けた', '開けない'],
    correctIndex: 0,
    meaningEn: 'May I open the window a little? It is a bit warm.',
    meaningKo: '창문을 조금 열어도 될까요? 조금 덥네요.',
    explanationEn: 'Asking permission uses the て-form + もいいですか (開ける → 開けてもいいですか).',
    explanationKo: '허가를 구할 때는 て형 + もいいですか를 사용합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a21-02',
    level: 'A2.1',
    unitId: 'a21-u07',
    targetId: 'G069',
    category: 'aspect',
    beforeBlank: '北海道へ一度',
    afterBlank: 'ことがあります。',
    expectedAnswers: ['行った', 'いった'],
    options: ['行った', '行く', '行って', '行きます'],
    correctIndex: 0,
    meaningEn: 'I have been to Hokkaido once before.',
    meaningKo: '홋카이도에 한 번 가 본 적이 있습니다.',
    explanationEn: 'Expressing past life experience requires the plain past た-form before ことがあります.',
    explanationKo: '과거 경험을 말할 때는 た형 뒤에 ことがあります를 붙입니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a22-01',
    level: 'A2.2',
    unitId: 'a22-u03',
    targetId: 'G094',
    category: 'modality',
    beforeBlank: '明日は朝早く出発するので、今夜は早く',
    afterBlank: 'ほうがいいですよ。',
    expectedAnswers: ['寝た', 'ねた'],
    options: ['寝た', '寝て', '寝ます', '寝よう'],
    correctIndex: 0,
    meaningEn: 'Since we leave early tomorrow morning, you had better sleep early tonight.',
    meaningKo: '내일 아침 일찍 출발하니 오늘 밤은 일찍 자는 편이 좋아요.',
    explanationEn: 'Affirmative advice uses the た-form + ほうがいい (寝る → 寝たほうがいい).',
    explanationKo: '긍정 조언은 동사 た형 + ほうがいい를 사용합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-a22-02',
    level: 'A2.2',
    unitId: 'a22-u08',
    targetId: 'G112',
    category: 'connective',
    beforeBlank: '雨が降り',
    afterBlank: 'だから、傘を持って行きましょう。',
    expectedAnswers: ['そう'],
    options: ['そう', 'よう', 'らしい', 'はず'],
    correctIndex: 0,
    meaningEn: 'It looks like it is about to rain, so let us bring an umbrella.',
    meaningKo: '비가 올 것 같으니 우산을 챙겨 갑시다.',
    explanationEn: 'Imminent visual appearance attaches そう to the ます-stem (降りそう).',
    explanationKo: '금방 일어날 것 같은 양태 추측은 동사 ます어간 + そう를 씁니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b11-01',
    level: 'B1.1',
    unitId: 'b11-u03',
    targetId: 'G136',
    category: 'conditional',
    beforeBlank: '時間があれば、帰りに駅前の書店へ',
    afterBlank: 'つもりです。',
    expectedAnswers: ['寄る', 'よる'],
    options: ['寄る', '寄って', '寄れば', '寄った'],
    correctIndex: 0,
    meaningEn: 'If I have time, I intend to stop by the bookstore by the station on my way back.',
    meaningKo: '시간이 있으면 돌아가는 길에 역 앞 서점에 들를 생각입니다.',
    explanationEn: 'Intention つもりです attaches to the plain dictionary (or ない) verb form.',
    explanationKo: '의도 표현 つもりです 앞에는 동사 기본형(또는 ない형)이 옵니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b11-02',
    level: 'B1.1',
    unitId: 'b11-u06',
    targetId: 'G149',
    category: 'voice',
    beforeBlank: '満員電車の中で、知らない人に足を',
    afterBlank: 'しまいました。',
    expectedAnswers: ['踏まれて', 'ふまれて'],
    options: ['踏まれて', '踏ませて', '踏んで', '踏めて'],
    correctIndex: 0,
    meaningEn: 'On the crowded train, my foot got stepped on by a stranger.',
    meaningKo: '만원 전철 안에서 모르는 사람에게 발을 밟히고 말았습니다.',
    explanationEn: 'Adversative passive (踏む → 踏まれる) pairs with てしまう to convey unwelcome impact.',
    explanationKo: '피해 수동(踏まれる)과 てしまう가 결합해 유감스러운 피해를 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b12-01',
    level: 'B1.2',
    unitId: 'b12-u02',
    targetId: 'G182',
    category: 'aspect',
    beforeBlank: '発表の準備が整ったので、資料を机に並べて',
    afterBlank: '。',
    expectedAnswers: ['おきました', 'おきます'],
    options: ['おきました', 'しまいました', 'みました', 'きました'],
    correctIndex: 0,
    meaningEn: 'Preparations for the presentation are done, so I laid out the handouts on the desk in advance.',
    meaningKo: '발표 준비가 끝나서 자료를 책상에 미리 펼쳐 두었습니다.',
    explanationEn: 'ておく marks deliberate advance preparation for an upcoming event.',
    explanationKo: 'ておく는 다가올 일을 대비해 미리 준비해 두는 상(aspect)을 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b12-02',
    level: 'B1.2',
    unitId: 'b12-u07',
    targetId: 'G204',
    category: 'modality',
    beforeBlank: 'さっき発送の連絡が来たから、明日には届く',
    afterBlank: 'です。',
    expectedAnswers: ['はず'],
    options: ['はず', 'わけ', 'とおり', 'ばかり'],
    correctIndex: 0,
    meaningEn: 'The shipping notice arrived earlier, so it should arrive by tomorrow.',
    meaningKo: '아까 발송 연락이 왔으니 내일 중에는 도착할 것입니다.',
    explanationEn: 'はずです expresses reasoned expectation grounded in concrete evidence.',
    explanationKo: 'はずです는 근거를 바탕으로 한 합리적 예상·당연한 추론을 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b21-01',
    level: 'B2.1',
    unitId: 'b21-u02',
    targetId: 'G232',
    category: 'connective',
    beforeBlank: '予算の制約がある',
    afterBlank: '、安全基準だけは妥協できません。',
    expectedAnswers: ['とはいえ', 'ものの', 'といっても'],
    options: ['とはいえ', 'ばかりに', 'うえで', 'ことから'],
    correctIndex: 0,
    meaningEn: 'Even conceding that there are budget constraints, we cannot compromise on safety standards.',
    meaningKo: '예산 제약이 있다고는 해도 안전 기준만큼은 타협할 수 없습니다.',
    explanationEn: 'とはいえ concedes a real premise while introducing a firmer counter-stance.',
    explanationKo: 'とはいえ는 앞의 사실을 인정하면서도 더 중요한 반론·입장을 제시합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b21-02',
    level: 'B2.1',
    unitId: 'b21-u06',
    targetId: 'G251',
    category: 'modality',
    beforeBlank: 'この計画は手順が複雑すぎて、現場の混乱を招き',
    afterBlank: '。',
    expectedAnswers: ['かねない', 'かねません'],
    options: ['かねない', 'かねる', 'ざるを得ない', 'に違いない'],
    correctIndex: 0,
    meaningEn: 'This plan has overly complex steps and could well cause confusion on site.',
    meaningKo: '이 계획은 절차가 너무 복잡해 현장 혼란을 초래할 우려가 있습니다.',
    explanationEn: 'ます-stem + かねない signals a realistic risk of an undesirable consequence.',
    explanationKo: '동사 ます어간 + かねない는 바람직하지 않은 결과가 일어날 우려를 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b22-01',
    level: 'B2.2',
    unitId: 'b22-u01',
    targetId: 'G281',
    category: 'register',
    beforeBlank: '部長はすでに資料を',
    afterBlank: 'になりましたか。',
    expectedAnswers: ['ご覧', 'ごらん', 'お読み', 'およみ'],
    options: ['ご覧', '拝見', 'お見', '見られ'],
    correctIndex: 0,
    meaningEn: 'Has the department manager already looked over the documents?',
    meaningKo: '부장님께서는 이미 자료를 보셨습니까?',
    explanationEn: 'ご覧になる is the respectful (sonkeigo) counterpart of 見る; 拝見する is humble (kenjōgo).',
    explanationKo: '상대의 행동을 높이는 존경어는 ご覧になる이며, 拝見する는 자신의 행동을 낮추는 겸양어입니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-b22-02',
    level: 'B2.2',
    unitId: 'b22-u05',
    targetId: 'G301',
    category: 'connective',
    beforeBlank: '現地の意見を丁寧に聞き取った',
    afterBlank: '、最終案をまとめる方針です。',
    expectedAnswers: ['うえで', '上で'],
    options: ['うえで', 'うちに', 'わりに', 'くせに'],
    correctIndex: 0,
    meaningEn: 'Our policy is to compile the final draft after carefully gathering local feedback.',
    meaningKo: '현장 의견을 세심하게 청취한 후에 최종안을 정리할 방침입니다.',
    explanationEn: 'た-form + うえで indicates completing an essential preparatory step before the main action.',
    explanationKo: 'た형 + うえで는 선행 단계를 마친 뒤에 후속 조치를 취함을 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-c11-01',
    level: 'C1.1',
    unitId: 'c11-u02',
    targetId: 'G341',
    category: 'modality',
    beforeBlank: 'これほど明確な証拠が揃った以上、方針転換を認め',
    afterBlank: '。',
    expectedAnswers: ['ざるを得ない', 'ざるをえない'],
    options: ['ざるを得ない', 'かねない', 'にとどまらない', 'にほかならない'],
    correctIndex: 0,
    meaningEn: 'Now that such clear evidence is assembled, we have no choice but to accept a policy shift.',
    meaningKo: '이토록 명확한 증거가 모인 이상 방침 전환을 인정하지 않을 수 없다.',
    explanationEn: 'ざるを得ない expresses unavoidable necessity under objective pressure.',
    explanationKo: 'ざるを得ない는 객관적 상황상 어쩔 수 없이 해야 하는 불가피함을 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-c11-02',
    level: 'C1.1',
    unitId: 'c11-u07',
    targetId: 'G365',
    category: 'connective',
    beforeBlank: 'その制度改革は都市部',
    afterBlank: '、地方の医療体制にも大きな影響を及ぼした。',
    expectedAnswers: ['にとどまらず', 'のみならず'],
    options: ['にとどまらず', 'にひきかえ', 'をよそに', 'を限りに'],
    correctIndex: 0,
    meaningEn: 'That institutional reform affected not only urban areas but also regional healthcare systems.',
    meaningKo: '그 제도 개혁은 도시 지역에 그치지 않고 지방 의료 체계에도 큰 영향을 미쳤다.',
    explanationEn: 'にとどまらず ("not limited to X, extending also to Y") broadens scope in formal prose.',
    explanationKo: 'にとどまらず는 앞 범위에 머무르지 않고 더 넓은 영역으로 확산됨을 나타냅니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-c12-01',
    level: 'C1.2',
    unitId: 'c12-u02',
    targetId: 'G389',
    category: 'modality',
    beforeBlank: '長年培われてきた職人の技術は、次世代へ継承する',
    afterBlank: '。',
    expectedAnswers: ['に値する', 'にあたいする'],
    options: ['に値する', 'に堪えない', 'を禁じ得ない', 'に及ばない'],
    correctIndex: 0,
    meaningEn: 'Craftsmanship cultivated over decades is worthy of being passed on to the next generation.',
    meaningKo: '오랜 세월 축적된 장인의 기술은 다음 세대로 계승할 만한 가치가 있다.',
    explanationEn: 'に値する evaluates an object or deed as genuinely meriting praise, attention, or preservation.',
    explanationKo: 'に値する는 어떤 대상이나 행위가 충분한 가치를 지님을 격식 있게 평가합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'gc-c12-02',
    level: 'C1.2',
    unitId: 'c12-u06',
    targetId: 'G405',
    category: 'register',
    beforeBlank: '彼女はまるで長年の友人である',
    afterBlank: '、初対面の客にも穏やかに語りかけた。',
    expectedAnswers: ['かのごとく', 'かのように'],
    options: ['かのごとく', 'ともなれば', 'とあって', 'にあって'],
    correctIndex: 0,
    meaningEn: 'She spoke gently even to a first-time guest as though they were an old friend.',
    meaningKo: '그녀는 마치 오랜 친구인 것처럼 초면의 손님에게도 온화하게 말을 건넸다.',
    explanationEn: 'かのごとく is the elevated literary counterpart of かのように ("as if").',
    explanationKo: 'かのごとく는 かのように에 해당하는 격식·문어체 비유 표현입니다.',
    provenance: 'bunsho_30_supplementary',
  },
];

/**
 * 10 Preserved Bunshō 3.0 Authored Semantic & Pragmatic Sentence Transformations (1 per course A1.1–C1.2).
 */
export const BUNSHO_30_PRAGMATIC_TRANSFORMATION_BANK: SentenceTransformationItem[] = [
  {
    id: 'tr-a11-01',
    level: 'A1.1',
    unitId: 'a11-u03',
    targetId: 'G008',
    kind: 'register',
    sourceJa: 'これは私の傘です。',
    sourceEn: 'This is my umbrella.',
    sourceKo: '이것은 제 우산입니다.',
    instructionEn: 'Transform into a polite negative statement (This is not my umbrella).',
    instructionKo: '정중한 부정문으로 바꾸세요 (이것은 제 우산이 아닙니다).',
    expectedAnswers: [
      'これは私の傘ではありません',
      'これはわたしの傘ではありません',
      'これは私の傘じゃありません',
      'これはわたしの傘じゃありません',
      'これは私のかさではありません',
    ],
    requiredKeyComponents: ['傘', 'ありません'],
    knownErrorPatterns: [
      { pattern: 'じゃないます', matchMode: 'includes', reason: 'Do not attach ます after じゃない.', reasonKo: 'じゃない 뒤에 ます를 붙이지 마세요.', category: 'grammar' },
      { pattern: 'ですない', matchMode: 'includes', reason: 'Negate です as ではありません / じゃありません.', reasonKo: 'です의 부정은 ではありません / じゃありません입니다.', category: 'grammar' },
    ],
    explanationEn: 'Negate polite です with ではありません (or conversational じゃありません).',
    explanationKo: '정중형 です의 부정은 ではありません(회화체 じゃありません)입니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-a12-01',
    level: 'A1.2',
    unitId: 'a12-u05',
    targetId: 'G036',
    kind: 'conjugation',
    sourceJa: 'きのうの映画は面白いです。',
    sourceEn: 'Yesterday’s movie is interesting. (change to past tense)',
    sourceKo: '어제 영화는 재미있습니다. (과거형으로 바꾸기)',
    instructionEn: 'Transform into polite past tense (Yesterday’s movie was interesting).',
    instructionKo: '정중 과거형으로 바꾸세요 (어제 영화는 재미있었습니다).',
    expectedAnswers: [
      'きのうの映画は面白かったです',
      '昨日の映画は面白かったです',
      'きのうの映画はおもしろかったです',
      '昨日の映画はおもしろかったです',
    ],
    requiredKeyComponents: ['映画', 'かったです'],
    knownErrorPatterns: [
      { pattern: '面白いでした', matchMode: 'includes', reason: 'い-adjectives inflect to 〜かったです, never 〜いでした.', reasonKo: 'い형용사 과거는 〜いでした가 아니라 〜かったです입니다.', category: 'conjugation' },
    ],
    explanationEn: 'Replace final い with かったです for polite pastい-adjectives (面白い → 面白かったです).',
    explanationKo: 'い형용사 정중 과거는 어미 い를 かったです로 바꿉니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-a21-01',
    level: 'A2.1',
    unitId: 'a21-u01',
    targetId: 'G051',
    kind: 'pragmatic',
    sourceJa: 'ここで写真をとります。',
    sourceEn: 'I take photos here.',
    sourceKo: '여기서 사진을 찍습니다.',
    instructionEn: 'Transform into a polite request (Please take a photo here).',
    instructionKo: '정중한 부탁 표현으로 바꾸세요 (여기서 사진을 찍어 주세요).',
    expectedAnswers: [
      'ここで写真をとってください',
      'ここで写真を撮ってください',
      'ここでしゃしんをとってください',
    ],
    requiredKeyComponents: ['写真', 'てください'],
    knownErrorPatterns: [
      { pattern: 'とりますください', matchMode: 'includes', reason: 'Use the て-form (とって) before ください, not ます.', reasonKo: 'ください 앞에는 ます형이 아니라 て형(とって)이 옵니다.', category: 'conjugation' },
    ],
    explanationEn: 'Group 1 verbs ending in る with う-stem (とる) form て-form with って + ください.',
    explanationKo: 'る로 끝나는 5단 동사 とる는 촉음편 とって + ください가 됩니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-a22-01',
    level: 'A2.2',
    unitId: 'a22-u01',
    targetId: 'G086',
    kind: 'register',
    sourceJa: '明日の午後は図書館へ行きます。',
    sourceEn: 'I will go to the library tomorrow afternoon.',
    sourceKo: '내일 오후에는 도서관에 갑니다.',
    instructionEn: 'Convert to natural plain (casual) style.',
    instructionKo: '자연스러운 보통체(반말)로 바꾸세요.',
    expectedAnswers: [
      '明日の午後は図書館へ行く',
      '明日の午後は図書館に行く',
      'あしたの午後は図書館へ行く',
    ],
    requiredKeyComponents: ['図書館', '行く'],
    constraintMismatchPatterns: [
      { pattern: '行きます', matchMode: 'includes', reason: 'Keep plain style (行く) instead of polite 行きます.', reasonKo: '정중형 行きます가 아니라 보통체 行く로 바꿔야 합니다.', category: 'register' },
    ],
    explanationEn: 'Plain non-past affirmative converts 行きます back to dictionary form 行く.',
    explanationKo: '보통체 현재 긍정은 行きます를 기본형 行く로 전환합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-b11-01',
    level: 'B1.1',
    unitId: 'b11-u06',
    targetId: 'G149',
    kind: 'voice',
    sourceJa: '先生が私の作文をほめました。',
    sourceEn: 'The teacher praised my essay.',
    sourceKo: '선생님이 제 작문을 칭찬했습니다.',
    instructionEn: 'Transform into a polite passive sentence from the writer’s perspective (I was praised by the teacher for my essay).',
    instructionKo: '화자 관점의 정중 수동문으로 바꾸세요 (저는 선생님께 작문을 칭찬받았습니다).',
    expectedAnswers: [
      '私は先生に作文をほめられました',
      '先生に作文をほめられました',
      '私は先生に作文を褒められました',
      '先生に作文を褒められました',
    ],
    requiredKeyComponents: ['先生に', 'られました'],
    knownErrorPatterns: [
      { pattern: 'ほめました', matchMode: 'includes', reason: 'Use passive ほめられました rather than active ほめました.', reasonKo: '능동형 ほめました가 아니라 수동형 ほめられました를 쓰세요.', category: 'conjugation' },
    ],
    explanationEn: 'Mark the agent with に (先生に) and inflect ほめる (ichidan) to passive ほめられました.',
    explanationKo: '행위자를 に로 표시하고 1단 동사 ほめる를 수동형 ほめられました로 바꿉니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-b12-01',
    level: 'B1.2',
    unitId: 'b12-u04',
    targetId: 'G190',
    kind: 'conditional',
    sourceJa: 'もっと練習します。うまく弾けます。',
    sourceEn: 'You practice more. You can play well.',
    sourceKo: '더 연습합니다. 잘 연주할 수 있습니다.',
    instructionEn: 'Combine using the ば conditional (If you practice more, you will be able to play well).',
    instructionKo: 'ば 조건형을 사용해 한 문장으로 연결하세요.',
    expectedAnswers: [
      'もっと練習すれば、うまく弾けます',
      'もっと練習すればうまく弾けます',
      'もっと練習すれば、上手に弾けます',
    ],
    requiredKeyComponents: ['練習すれば', '弾けます'],
    explanationEn: 'する verbs form the ば conditional as すれば (練習する → 練習すれば).',
    explanationKo: 'する 동사의 ば 조건형은 すれば(練習すれば)입니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-b21-01',
    level: 'B2.1',
    unitId: 'b21-u04',
    targetId: 'G242',
    kind: 'pragmatic',
    sourceJa: '時間がないので、計画を見直します。',
    sourceEn: 'Because there is no time, we will revise the plan.',
    sourceKo: '시간이 없어서 계획을 재검토합니다.',
    instructionEn: 'Elevate into formal written cause-effect using 〜に伴い or 〜を踏まえ / 〜ため (or 〜ざるを得ない for unavoidable revision).',
    instructionKo: '불가피한 재검토임을 격식체(〜ざるを得ない)로 표현하세요.',
    expectedAnswers: [
      '時間がないため、計画を見直さざるを得ない',
      '時間がないため、計画を見直さざるを得ません',
      '時間がないので、計画を見直さざるを得ない',
      '時間がないので、計画を見直さざるを得ません',
    ],
    requiredKeyComponents: ['見直さざるを得'],
    explanationEn: '見直す (godan) attaches ざるを得ない to its ない-stem: 見直さ + ざるを得ない.',
    explanationKo: '5단 동사 見直す의 ない어간(見直さ)에 ざるを得ない를 결합합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-b22-01',
    level: 'B2.2',
    unitId: 'b22-u02',
    targetId: 'G286',
    kind: 'register',
    sourceJa: '明日、資料を送ります。',
    sourceEn: 'I will send the materials tomorrow.',
    sourceKo: '내일 자료를 보내겠습니다.',
    instructionEn: 'Rewrite in humble business keigo (kenjōgo) using お送りいたします.',
    instructionKo: '비즈니스 겸양어(お送りいたします)로 격식 있게 바꾸세요.',
    expectedAnswers: [
      '明日、資料をお送りいたします',
      '明日資料をお送りいたします',
      '明日、資料をお送りします',
    ],
    requiredKeyComponents: ['資料を', 'お送り'],
    constraintMismatchPatterns: [
      { pattern: 'お送りになります', matchMode: 'includes', reason: 'お〜になる is respectful (for someone else), not humble for your own action.', reasonKo: 'お〜になる는 존경어이므로 자신의 행위에는 겸양어 お送りいたします를 써야 합니다.', category: 'register' },
    ],
    explanationEn: 'Humble お + ます-stem + いたします lowers the speaker’s own action toward a client or superior.',
    explanationKo: '자신의 행위를 낮춰 정중히 표현할 때는 お + ます어간 + いたします를 사용합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-c11-01',
    level: 'C1.1',
    unitId: 'c11-u03',
    targetId: 'G346',
    kind: 'register',
    sourceJa: '景気が悪いのに、新しい店が増えています。',
    sourceEn: 'Even though the economy is weak, new shops are increasing.',
    sourceKo: '경기가 나쁜데도 새로운 가게가 늘고 있습니다.',
    instructionEn: 'Transform into formal written concessive style using 〜にもかかわらず.',
    instructionKo: '격식 있는 문어 양보 표현(〜にもかかわらず)으로 바꾸세요.',
    expectedAnswers: [
      '景気が悪いにもかかわらず、新しい店が増えている',
      '景気が悪いにもかかわらず、新しい店が増えています',
      '不景気にもかかわらず、新しい店が増えている',
    ],
    requiredKeyComponents: ['にもかかわらず', '増えて'],
    explanationEn: 'にもかかわらず conveys formal concession in journalistic and academic Japanese.',
    explanationKo: 'にもかかわらず는 신문·논설체에서 역접·양보를 격식 있게 표현합니다.',
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'tr-c12-01',
    level: 'C1.2',
    unitId: 'c12-u04',
    targetId: 'G397',
    kind: 'pragmatic',
    sourceJa: 'この研究は社会にとても大きな意味があります。',
    sourceEn: 'This research has very great significance for society.',
    sourceKo: '이 연구는 사회에 매우 큰 의미가 있습니다.',
    instructionEn: 'Transform into formal academic register using 〜極めて大きい / 〜にほかならない or 〜計り知れない.',
    instructionKo: '학술 문어체(計り知れない 또는 極めて大きい)로 격상해 표현하세요.',
    expectedAnswers: [
      'この研究が社会に与える意義は極めて大きい',
      'この研究の社会的意義は計り知れない',
      'この研究は社会にとって極めて大きな意義を持つ',
    ],
    requiredKeyComponents: ['研究', '意義'],
    explanationEn: 'Academic Japanese replaces conversational とても大きい with nominalized 社会的意義 + 極めて大きい / 計り知れない.',
    explanationKo: '학술체에서는 구어 とても大きい 대신 社会的意義와 極めて大きい / 計り知れない를 활용합니다.',
    provenance: 'bunsho_30_supplementary',
  },
];

/**
 * 10 Preserved Bunshō 3.0 Authored Sentence Variation Prompts (1 per course A1.1–C1.2).
 */
export const BUNSHO_30_SENTENCE_VARIATION_BANK: SentenceVariationItem[] = [
  {
    id: 'var-a11-01',
    level: 'A1.1',
    unitId: 'a11-u06',
    targetId: 'G018',
    baseJa: '毎朝、駅でコーヒーを買います。',
    baseEn: 'Every morning, I buy coffee at the station.',
    baseKo: '매일 아침 역에서 커피를 삽니다.',
    variationGoalEn: 'Change the time to "every weekend" (毎週末) and the place/object to "buy bread at the supermarket".',
    variationGoalKo: '시간을 「주말마다(毎週末)」로, 장소와 대상을 「슈퍼에서 빵을 산다」로 변형해 보세요.',
    modelAnswerJa: '毎週末、スーパーでパンを買います。',
    acceptableAlternatives: ['毎週末スーパーでパンを買います。', '週末にスーパーでパンを買います。'],
    rubricEn: ['Uses で for action location (スーパーで)', 'Uses を for direct object (パンを)', 'Keeps polite ます predicate'],
    rubricKo: ['동작 장소 조사 で 사용 (スーパーで)', '목적어 조사 を 사용 (パンを)', '정중형 ます 서술어 유지'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-a12-01',
    level: 'A1.2',
    unitId: 'a12-u07',
    targetId: 'G040',
    baseJa: '私は甘いお菓子が好きです。',
    baseEn: 'I like sweet snacks.',
    baseKo: '저는 단 과자를 좋아합니다.',
    variationGoalEn: 'Vary to say you prefer hot tea over coffee (using より〜のほうが).',
    variationGoalKo: '커피보다 따뜻한 차를 더 좋아한다고 변형해 보세요.',
    modelAnswerJa: '私はコーヒーより温かいお茶のほうが好きです。',
    acceptableAlternatives: ['コーヒーより温かいお茶が好きです。'],
    rubricEn: ['Marks comparison baseline with より', 'Marks preferred item with のほうが', 'Uses が好きです'],
    rubricKo: ['비교 기준에 より 사용', '선호 대상에 のほうが 사용', 'が好きです 구조 유지'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-a21-01',
    level: 'A2.1',
    unitId: 'a21-u09',
    targetId: 'G075',
    baseJa: '休みの日は音楽を聴いたり、散歩したりします。',
    baseEn: 'On days off, I listen to music, go for walks, and so on.',
    baseKo: '쉬는 날에는 음악을 듣거나 산책을 하곤 합니다.',
    variationGoalEn: 'Adapt to describe your own two weekend activities using 〜たり〜たりします.',
    variationGoalKo: '〜たり〜たりします를 사용해 자신의 주말 활동 두 가지를 표현해 보세요.',
    modelAnswerJa: '休みの日は料理をしたり、映画を見たりします。',
    acceptableAlternatives: ['週末は本を読んだり、カフェへ行ったりします。'],
    rubricEn: ['Uses た-form + り for both activities', 'Closes the sequence with します'],
    rubricKo: ['두 동작 모두 た형 + り로 연결', '문장 끝을 します로 마무리'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-a22-01',
    level: 'A2.2',
    unitId: 'a22-u05',
    targetId: 'G102',
    baseJa: '日本語の新聞が少しずつ読めるようになりました。',
    baseEn: 'I have gradually become able to read Japanese newspapers.',
    baseKo: '일본어 신문을 조금씩 읽을 수 있게 되었습니다.',
    variationGoalEn: 'Vary to describe another skill you became able to do after practice (potential + ようになりました).',
    variationGoalKo: '연습 끝에 할 수 있게 된 다른 능력을 가능형 + ようになりました로 표현해 보세요.',
    modelAnswerJa: '毎日練習して、漢字が前より書けるようになりました。',
    acceptableAlternatives: ['ニュースの日本語が少し聞き取れるようになりました。'],
    rubricEn: ['Uses potential verb form correctly', 'Uses ようになりました for gradual change in ability'],
    rubricKo: ['가능동사 활용 정확', '능력 변화 표현 ようになりました 사용'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-b11-01',
    level: 'B1.1',
    unitId: 'b11-u08',
    targetId: 'G157',
    baseJa: '急いでいたので、財布をテーブルに置いたまま出かけました。',
    baseEn: 'Because I was in a hurry, I went out leaving my wallet on the table.',
    baseKo: '서두르느라 지갑을 테이블에 둔 채로 외출했습니다.',
    variationGoalEn: 'Vary the object and room (e.g., leaving the window open or the light on using 〜たまま).',
    variationGoalKo: '〜たまま를 활용해 창문을 열어 둔 채 또는 불을 켠 채 외출한 상황으로 변형해 보세요.',
    modelAnswerJa: '急いでいたので、部屋の電気をつけたまま出かけました。',
    acceptableAlternatives: ['窓を開けたまま寝てしまいました。'],
    rubricEn: ['Attaches まま to plain past た-form', 'Links unchanged state naturally to main action'],
    rubricKo: ['た형 뒤에 まま 결합', '유지된 상태와 주절 동작을 자연스럽게 연결'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-b12-01',
    level: 'B1.2',
    unitId: 'b12-u09',
    targetId: 'G212',
    baseJa: 'この町は静かなだけでなく、交通も便利です。',
    baseEn: 'This town is not only quiet, but transportation is also convenient.',
    baseKo: '이 마을은 조용할 뿐만 아니라 교통도 편리합니다.',
    variationGoalEn: 'Vary to praise a book, course, or workplace with two complementary strengths.',
    variationGoalKo: '책·강의·직장의 두 가지 장점을 〜だけでなく〜も 구조로 표현해 보세요.',
    modelAnswerJa: 'この教材は分かりやすいだけでなく、例文も実用的です。',
    acceptableAlternatives: ['この職場は雰囲気がいいだけでなく、研修制度も充実しています。'],
    rubricEn: ['Correct attachment before だけでなく', 'Uses additive particle も in the second clause'],
    rubricKo: ['だけでなく 앞 접속 정확', '후속 절에 첨가 조사 も 사용'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-b21-01',
    level: 'B2.1',
    unitId: 'b21-u08',
    targetId: 'G260',
    baseJa: '費用がかかる一方で、長期的な効果も期待できる。',
    baseEn: 'While it incurs costs, long-term benefits can also be expected.',
    baseKo: '비용이 드는 한편, 장기적인 효과도 기대할 수 있다.',
    variationGoalEn: 'Vary to weigh two contrasting sides of remote work or digital learning using 一方で.',
    variationGoalKo: '一方で를 사용해 원격 근무나 디지털 학습의 양면을 대조해 보세요.',
    modelAnswerJa: '在宅勤務は通勤の負担が減る一方で、同僚との雑談が減りがちだ。',
    acceptableAlternatives: ['オンライン学習は時間に縛られない一方で、自己管理が求められる。'],
    rubricEn: ['Balances two contrasting perspectives with 一方で', 'Maintains consistent plain or polite register'],
    rubricKo: ['一方で로 상반된 두 측면 균형 제시', '문체(보통체/정중체) 일관성 유지'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-b22-01',
    level: 'B2.2',
    unitId: 'b22-u07',
    targetId: 'G310',
    baseJa: 'ご多忙のところ恐れ入りますが、ご確認のほどよろしくお願いいたします。',
    baseEn: 'I apologize for troubling you while you are busy, and kindly ask for your review.',
    baseKo: '바쁘신 와중에 죄송합니다만 확인 부탁드립니다.',
    variationGoalEn: 'Adapt this business closing to request a reply by Friday (金曜日までにご返信).',
    variationGoalKo: '금요일까지 회신을 부탁하는 비즈니스 마감 문장으로 변형해 보세요.',
    modelAnswerJa: 'ご多忙のところ恐れ入りますが、金曜日までにご返信いただけますと幸いです。',
    acceptableAlternatives: ['お忙しい中恐縮ですが、金曜日までにご連絡のほどよろしくお願いいたします。'],
    rubricEn: ['Includes polite cushion phrase (恐れ入りますが / 恐縮ですが)', 'Uses respectful/humble request form'],
    rubricKo: ['쿠션 표현(恐れ入りますが / 恐縮ですが) 포함', '적절한 비즈니스 경어 요청 형식 사용'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-c11-01',
    level: 'C1.1',
    unitId: 'c11-u05',
    targetId: 'G356',
    baseJa: '単なる効率化の追求にとどまらず、持続可能性を見据えるべきだ。',
    baseEn: 'Rather than stopping at mere efficiency gains, we ought to keep sustainability in view.',
    baseKo: '단순한 효율화 추구에 그치지 않고 지속 가능성을 내다보아야 한다.',
    variationGoalEn: 'Vary to argue that language learning goes beyond test scores toward real communication.',
    variationGoalKo: '언어 학습이 시험 점수에 그치지 않고 실질적 소통을 지향해야 한다는 문장으로 변형해 보세요.',
    modelAnswerJa: '語学学習は試験対策にとどまらず、実際の対話力を培うことを目指すべきだ。',
    acceptableAlternatives: ['外国語の習得は点数の向上にとどまらず、異文化理解を深める営みであるべきだ。'],
    rubricEn: ['Uses にとどまらず accurately in formal prose', 'Presents a coherent broader claim in the main clause'],
    rubricKo: ['문어체 にとどまらず 정확히 적용', '주절에 확장된 논지 일관되게 제시'],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'var-c12-01',
    level: 'C1.2',
    unitId: 'c12-u08',
    targetId: 'G412',
    baseJa: '地域の記憶をどう継承するかは、現代に生きる私たちの課題にほかならない。',
    baseEn: 'How to pass down local memory is nothing other than a task for us living today.',
    baseKo: '지역의 기억을 어떻게 계승할지는 현대를 사는 우리의 과제에 다름 아니다.',
    variationGoalEn: 'Vary to state that building trust in a team is nothing other than daily honest dialogue.',
    variationGoalKo: '팀의 신뢰 구축은 매일의 성실한 대화에 다름 아니라는 문장으로 변형해 보세요.',
    modelAnswerJa: '組織の信頼を築くとは、日々の誠実な対話を積み重ねることにほかならない。',
    acceptableAlternatives: ['チームの信頼関係は、互いの立場を尊重する姿勢の表れにほかならない。'],
    rubricEn: ['Uses 〜にほかならない for emphatic formal definition', 'Nominalizes the clause cleanly before にほかならない'],
    rubricKo: ['강조 단정 표현 〜にほかならない 정확 사용', '명사화(こと 등) 접속 규칙 준수'],
    provenance: 'bunsho_30_supplementary',
  },
];

/**
 * 10 Preserved Bunshō 3.0 Interactive Communicative & Branching Dialogue Scenarios (1 per course A1.1–C1.2).
 * Complements the 20 preserved A1 `UNIT_DIALOGUES` without altering them.
 */
export const BUNSHO_30_INTERACTIVE_DIALOGUE_SCENARIOS: InteractiveDialogueScenario[] = [
  {
    id: 'idlg-a11-cafe',
    level: 'A1.1',
    unitId: 'a11-u04',
    titleEn: 'Ordering at a Neighborhood Cafe',
    titleKo: '동네 카페에서 주문하기',
    titleJa: '近所のカフェで注文する',
    settingEn: 'You step into a quiet Kyoto coffee shop and order a drink politely.',
    settingKo: '조용한 교토 카페에 들어가 정중하게 음료를 주문합니다.',
    register: 'polite',
    targetIds: ['G009', 'G012', 'G015'],
    turns: [
      {
        id: 't1',
        speakerJa: '店員',
        speakerEn: 'Barista',
        speakerKo: '직원',
        role: 'partner',
        japanese: 'いらっしゃいませ。ご注文はお決まりですか。',
        english: 'Welcome. Have you decided on your order?',
        korean: '어서 오세요. 주문하시겠습니까?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_cloze',
        japanese: 'ホットコーヒーを一つお願いします。',
        english: 'One hot coffee, please.',
        korean: '따뜻한 커피 한 잔 부탁합니다.',
        blankBefore: 'ホットコーヒー',
        blankAfter: '一つお願いします。',
        clozeOptions: ['を', 'に', 'で', 'が'],
        clozeCorrectIndex: 0,
      },
      {
        id: 't3',
        speakerJa: '店員',
        speakerEn: 'Barista',
        speakerKo: '직원',
        role: 'learner_branch',
        japanese: '店内でお召し上がりですか、お持ち帰りですか。',
        english: 'Will you have it here or to go?',
        korean: '매장에서 드시겠어요, 포장해 가시겠어요?',
        branchPromptEn: 'Choose the natural polite response to drink inside the cafe:',
        branchPromptKo: '매장에서 마시겠다고 자연스럽게 답하는 표현을 고르세요:',
        branches: [
          {
            id: 'b1',
            labelJa: 'ここで飲みます。',
            labelEn: 'I will drink it here.',
            labelKo: '여기서 마실게요.',
            appropriateness: 'natural',
            replySpeakerJa: '店員',
            replyJa: 'かしこまりました。お席でお待ちください。',
            replyEn: 'Certainly. Please wait at your seat.',
            replyKo: '알겠습니다. 자리에서 잠시 기다려 주세요.',
            feedbackEn: 'Natural polite choice! で marks the location of the action (飲みます).',
            feedbackKo: '자연스러운 정중 표현입니다! 동작 장소 조사 で가 정확합니다.',
          },
          {
            id: 'b2',
            labelJa: 'ここを飲む。',
            labelEn: 'Drink this place (plain, wrong particle).',
            labelKo: '여기를 마신다 (반말·조사 오류).',
            appropriateness: 'awkward_register',
            replySpeakerJa: '店員',
            replyJa: 'あ、店内でお召し上がりですね。少々お待ちください。',
            replyEn: 'Oh, you mean dining in. One moment please.',
            replyKo: '아, 매장에서 드신다는 말씀이시군요. 잠시만 기다려 주세요.',
            feedbackEn: 'Use polite ます-form with staff and で (not を) for location.',
            feedbackKo: '직원에게는 정중형 ます와 장소 조사 で(ここで飲みます)를 써야 합니다.',
          },
        ],
      },
      {
        id: 't4',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'ありがとうございます。',
        english: 'Thank you very much.',
        korean: '감사합니다.',
        productionPromptEn: 'Type or speak a polite closing thank-you (or ask how much it is: いくらですか).',
        productionPromptKo: '정중한 감사 인사 또는 가격 묻기(いくらですか)를 직접 입력하거나 말해 보세요.',
        expectedAnswers: ['ありがとうございます', 'いくらですか', 'おいくらですか'],
        modelAnswerJa: 'ありがとうございます。いくらですか。',
        rubricEn: ['Uses polite です/ます level', 'Matches the cafe checkout situation'],
        rubricKo: ['정중체 유지', '카페 주문 상황에 자연스럽게 부합'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-a12-weekend',
    level: 'A1.2',
    unitId: 'a12-u06',
    titleEn: 'Talking About Yesterday’s Outing',
    titleKo: '어제 다녀온 나들이 이야기하기',
    titleJa: 'きのうのお出かけについて話す',
    settingEn: 'A classmate asks what you did yesterday and how it was.',
    settingKo: '같은 반 친구가 어제 무엇을 했고 어땠는지 묻습니다.',
    register: 'polite',
    targetIds: ['G028', 'G036'],
    turns: [
      {
        id: 't1',
        speakerJa: '佐藤さん',
        speakerEn: 'Sato-san',
        speakerKo: '사토 씨',
        role: 'partner',
        japanese: 'きのうは休みでしたね。どこかへ行きましたか。',
        english: 'Yesterday was a holiday, wasn’t it? Did you go anywhere?',
        korean: '어제는 쉬는 날이었죠. 어디 다녀오셨어요?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_cloze',
        japanese: 'はい、友だちと公園へ行きました。とても楽しかったです。',
        english: 'Yes, I went to the park with a friend. It was very fun.',
        korean: '네, 친구와 공원에 갔어요. 정말 즐거웠습니다.',
        blankBefore: 'はい、友だちと公園へ行きました。とても',
        blankAfter: 'です。',
        clozeOptions: ['楽しかった', '楽しい', '楽しでした', '楽しく'],
        clozeCorrectIndex: 0,
      },
      {
        id: 't3',
        speakerJa: '佐藤さん',
        speakerEn: 'Sato-san',
        speakerKo: '사토 씨',
        role: 'learner_branch',
        japanese: 'いいですね！天気はどうでしたか。',
        english: 'That sounds nice! How was the weather?',
        korean: '좋네요! 날씨는 어땠어요?',
        branchPromptEn: 'Respond accurately in past tense:',
        branchPromptKo: '과거형으로 자연스럽게 대답하세요:',
        branches: [
          {
            id: 'b1',
            labelJa: '少し寒かったですが、いい天気でした。',
            labelEn: 'It was a little cold, but the weather was nice.',
            labelKo: '조금 추웠지만 좋은 날씨였어요.',
            appropriateness: 'natural',
            replySpeakerJa: '佐藤さん',
            replyJa: 'それはよかったですね。写真も見せてください。',
            replyEn: 'I am glad to hear that! Please show me photos too.',
            replyKo: '다행이네요! 사진도 보여 주세요.',
            feedbackEn: 'Great past-tense coordination across both い-adjective (寒かった) and noun (天気でした).',
            feedbackKo: 'い형용사 과거(寒かった)와 명사 과거(天気でした)를 정확하게 조응시켰습니다.',
          },
          {
            id: 'b2',
            labelJa: '寒いですが、いい天気です。',
            labelEn: 'It is cold, and the weather is nice (present tense).',
            labelKo: '춥지만 좋은 날씨입니다 (현재형).',
            appropriateness: 'off_context',
            replySpeakerJa: '佐藤さん',
            replyJa: 'あ、きのうの天気の話ですよ。',
            replyEn: 'Oh, I was asking about yesterday’s weather.',
            replyKo: '아, 어제 날씨를 여쭤본 거예요.',
            feedbackEn: 'Match past-tense questions (どうでしたか) with past predicates (寒かったです / でした).',
            feedbackKo: '과거 질문(どうでしたか)에는 과거형(寒かったです / 天気でした)으로 답해야 합니다.',
          },
        ],
      },
      {
        id: 't4',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'はい、いいですよ。今度ぜひ見せますね。',
        english: 'Yes, sure. I will definitely show you next time.',
        korean: '네, 좋아요. 다음에 꼭 보여 드릴게요.',
        productionPromptEn: 'Respond politely in Japanese agreeing to show photos or saying what you ate/did at the park (e.g., はい、いいですよ / 公園でコーヒーを飲みました).',
        productionPromptKo: '사진을 보여 주겠다고 답하거나 공원에서 한 일을 정중체로 한 문장 작성해 보세요.',
        expectedAnswers: [
          'はい、いいですよ。今度見せますね',
          'はい、ぜひ見せます',
          '公園でコーヒーを飲みました',
          '写真をたくさん撮りました',
        ],
        modelAnswerJa: 'はい、いいですよ。今度ぜひ見せますね。',
        rubricEn: ['Keeps polite です/ます tone with a classmate', 'Responds naturally to the request to see photos or adds a past-tense outing detail'],
        rubricKo: ['정중체(です/ます) 일관 유지', '사진 요청에 자연스럽게 호응하거나 과거형 나들이 내용 추가'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-a21-station',
    level: 'A2.1',
    unitId: 'a21-u03',
    titleEn: 'Asking for Directions & Permission at a Museum',
    titleKo: '미술관에서 길과 촬영 허가 묻기',
    titleJa: '美術館で道と撮影の許可を尋ねる',
    settingEn: 'You ask a museum attendant whether photography is allowed in the lobby.',
    settingKo: '미술관 안내원에게 로비에서 사진을 찍어도 되는지 묻습니다.',
    register: 'polite',
    targetIds: ['G055', 'G056'],
    turns: [
      {
        id: 't1',
        speakerJa: '案内係',
        speakerEn: 'Attendant',
        speakerKo: '안내원',
        role: 'partner',
        japanese: 'こんにちは。何かお手伝いしましょうか。',
        english: 'Hello. May I help you with something?',
        korean: '안녕하세요. 무엇을 도와드릴까요?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_branch',
        japanese: 'すみません、ここで写真を撮ってもいいですか。',
        english: 'Excuse me, may I take photos here?',
        korean: '실례합니다, 여기서 사진을 찍어도 될까요?',
        branchPromptEn: 'Choose the polite way to ask for permission:',
        branchPromptKo: '정중하게 허가를 구하는 표현을 고르세요:',
        branches: [
          {
            id: 'b1',
            labelJa: 'すみません、このロビーで写真を撮ってもいいですか。',
            labelEn: 'Excuse me, may I take photos in this lobby?',
            labelKo: '실례합니다, 이 로비에서 사진을 찍어도 될까요?',
            appropriateness: 'natural',
            replySpeakerJa: '案内係',
            replyJa: 'はい、ロビーは大丈夫です。ただ、展示室の中では撮らないでください。',
            replyEn: 'Yes, the lobby is fine. However, please do not take photos inside the galleries.',
            replyKo: '네, 로비는 괜찮습니다. 다만 전시실 안에서는 찍지 말아 주세요.',
            feedbackEn: 'Accurate 〜てもいいですか permission request.',
            feedbackKo: '〜てもいいですか 허가 요청 표현이 정확합니다.',
          },
          {
            id: 'b2',
            labelJa: '写真を撮ってはいけません。',
            labelEn: 'You must not take photos (wrong speech act).',
            labelKo: '사진을 찍어서는 안 됩니다 (금지 표현 오용).',
            appropriateness: 'off_context',
            replySpeakerJa: '案内係',
            replyJa: 'ええと、ロビーなら撮っても大丈夫ですよ。',
            replyEn: 'Um, in the lobby it is actually okay to take photos.',
            replyKo: '음, 로비에서는 찍으셔도 괜찮습니다.',
            feedbackEn: 'てはいけません states prohibition rather than requesting permission.',
            feedbackKo: 'てはいけません은 금지 표현입니다. 허가 요청에는 てもいいですか를 쓰세요.',
          },
        ],
      },
      {
        id: 't3',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'わかりました。展示室の中では撮りません。ありがとうございます。',
        english: 'Understood. I will not take photos inside the galleries. Thank you.',
        korean: '알겠습니다. 전시실 안에서는 찍지 않겠습니다. 감사합니다.',
        productionPromptEn: 'Acknowledge the attendant’s rule politely in Japanese (e.g., わかりました / ありがとうございます) and optionally ask where the entrance or restroom is.',
        productionPromptKo: '안내원의 안내를 정중히 수긍하고 감사 인사를 하거나(わかりました。ありがとうございます), 입구/화장실 위치를 물어보세요.',
        expectedAnswers: [
          'わかりました。ありがとうございます',
          'わかりました。展示室の中では撮りません',
          'ありがとうございます。入口はどこですか',
        ],
        modelAnswerJa: 'わかりました。展示室の中では撮りません。ありがとうございます。',
        rubricEn: ['Acknowledges the gallery rule politely', 'Maintains polite ます/です register with museum staff'],
        rubricKo: ['전시실 촬영 금지 안내를 정중하게 수긍함', '미술관 직원에게 적절한 정중체 유지'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-a22-advice',
    level: 'A2.2',
    unitId: 'a22-u04',
    titleEn: 'Giving Friendly Travel Advice',
    titleKo: '친구에게 여행 조언하기',
    titleJa: '友達に旅行のアドバイスをする',
    settingEn: 'A friend is visiting Kyoto in November and asks for clothing and reservation tips.',
    settingKo: '11월에 교토를 방문하는 친구가 옷차림과 예약 팁을 묻습니다.',
    register: 'plain',
    targetIds: ['G094', 'G098'],
    turns: [
      {
        id: 't1',
        speakerJa: '健太',
        speakerEn: 'Kenta',
        speakerKo: '겐타',
        role: 'partner',
        japanese: '来月京都に行くんだけど、何か気をつけたほうがいいことある？',
        english: 'I am going to Kyoto next month—is there anything I should watch out for?',
        korean: '다음 달에 교토에 가는데, 뭔가 주의하면 좋을 게 있을까?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: '紅葉の季節で混むから、ホテルは早めに予約したほうがいいよ。',
        english: 'Because it gets crowded in autumn foliage season, you had better reserve a hotel early.',
        korean: '단풍철이라 붐비니까 호텔은 일찍 예약하는 편이 좋아.',
        productionPromptEn: 'Give one casual piece of advice using 〜たほうがいいよ (e.g., booking a hotel early or bringing a warm coat).',
        productionPromptKo: '〜たほうがいいよ를 사용해 친구에게 여행 조언을 한 문장 작성하거나 말해 보세요.',
        expectedAnswers: [
          'ホテルは早めに予約したほうがいいよ',
          '暖かいコートを持って行ったほうがいいよ',
          '早めに予約したほうがいいよ',
        ],
        modelAnswerJa: '紅葉の季節で混むから、早めに予約したほうがいいよ。',
        rubricEn: ['Uses た-form + ほうがいい', 'Keeps casual peer tone (よ/から)'],
        rubricKo: ['た형 + ほうがいい 사용', '친구 사이 자연스러운 반말(보통체) 유지'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-b11-reschedule',
    level: 'B1.1',
    unitId: 'b11-u05',
    titleEn: 'Rescheduling a Group Study Meeting',
    titleKo: '스터디 모임 일정 조율하기',
    titleJa: '勉強会の日程を調整する',
    settingEn: 'You coordinate a new date with a colleague when heavy rain disrupts the train line.',
    settingKo: '폭우로 전철이 지연되어 동료와 스터디 일정을 다시 잡습니다.',
    register: 'polite',
    targetIds: ['G140', 'G145'],
    turns: [
      {
        id: 't1',
        speakerJa: '中村さん',
        speakerEn: 'Nakamura-san',
        speakerKo: '나카무라 씨',
        role: 'partner',
        japanese: '大雨で電車が止まっているみたいですね。今日の勉強会はどうしましょうか。',
        english: 'It looks like the trains have stopped because of heavy rain. What should we do about today’s study session?',
        korean: '폭우 때문에 전철이 멈춘 것 같네요. 오늘 스터디는 어떻게 할까요?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_branch',
        japanese: 'もしよろしければ、木曜日の夕方に変更してもいいでしょうか。',
        english: 'If it is alright with you, could we move it to Thursday evening?',
        korean: '괜찮으시다면 목요일 저녁으로 변경해도 될까요?',
        branchPromptEn: 'Select the considerate conditional proposal:',
        branchPromptKo: '상대를 배려하는 조건부 제안 표현을 고르세요:',
        branches: [
          {
            id: 'b1',
            labelJa: 'もしご都合がよければ、木曜日の夕方にしませんか。',
            labelEn: 'If it suits your schedule, shall we do Thursday evening?',
            labelKo: '일정이 괜찮으시다면 목요일 저녁으로 할까요?',
            appropriateness: 'natural',
            replySpeakerJa: '中村さん',
            replyJa: 'はい、木曜日なら大丈夫です。それでお願いします。',
            replyEn: 'Yes, Thursday works for me. Let us go with that.',
            replyKo: '네, 목요일이라면 괜찮습니다. 그렇게 하죠.',
            feedbackEn: 'Smooth B1 conditional courtesy (ご都合がよければ) + collaborative invitation (しませんか).',
            feedbackKo: '조건형 배려 표현(ご都合がよければ)과 부드러운 제안(しませんか)이 자연스럽습니다.',
          },
          {
            id: 'b2',
            labelJa: '木曜日に来なければならない。',
            labelEn: 'You must come on Thursday (blunt command).',
            labelKo: '목요일에 와야만 한다 (명령조·반말).',
            appropriateness: 'awkward_register',
            replySpeakerJa: '中村さん',
            replyJa: 'ちょっと急ですね…予定を確認してから返事します。',
            replyEn: 'That is a bit abrupt... I will check my schedule and get back to you.',
            replyKo: '조금 갑작스럽네요… 일정을 확인한 뒤 답장할게요.',
            feedbackEn: 'Avoid plain obligation (なければならない) when proposing schedule changes to colleagues.',
            feedbackKo: '동료에게 일정 변경을 제안할 때는 의무 표현 대신 ば/たら 조건 제안이 적절합니다.',
          },
        ],
      },
      {
        id: 't3',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'ありがとうございます。それでは木曜日の夕方六時に、資料を持って行きます。',
        english: 'Thank you. Then I will bring the materials at 6 p.m. on Thursday.',
        korean: '감사합니다. 그럼 목요일 저녁 6시에 자료를 가지고 가겠습니다.',
        productionPromptEn: 'Confirm the rescheduled Thursday evening meeting in polite Japanese and mention one detail (time, location, or bringing materials).',
        productionPromptKo: '목요일 저녁으로 변경된 일정을 정중히 확정하고 시간·장소·준비물 중 한 가지를 덧붙여 작성해 보세요.',
        expectedAnswers: [
          'ありがとうございます。それでは木曜日の夕方によろしくお願いします',
          'ありがとうございます。木曜日の夕方に資料を持って行きます',
          'わかりました。木曜日の夕方六時に会いましょう',
        ],
        modelAnswerJa: 'ありがとうございます。それでは木曜日の夕方六時に、資料を持って行きます。',
        rubricEn: ['Confirms the rescheduled Thursday evening slot politely', 'Includes a concrete coordination detail (time, place, or materials)'],
        rubricKo: ['목요일 저녁 일정을 정중히 확인·확정함', '시간·장소·준비물 등 구체적 조율 정보를 포함함'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-b12-preparation',
    level: 'B1.2',
    unitId: 'b12-u02',
    titleEn: 'Coordinating Event Preparations',
    titleKo: '행사 사전 준비 분담하기',
    titleJa: 'イベントの事前準備を分担する',
    settingEn: 'You and a teammate confirm what has been prepared in advance using 〜ておく.',
    settingKo: '팀원과 〜ておく를 활용해 행사 사전 준비 사항을 점검합니다.',
    register: 'polite',
    targetIds: ['G182', 'G186'],
    turns: [
      {
        id: 't1',
        speakerJa: '田中さん',
        speakerEn: 'Tanaka-san',
        speakerKo: '다나카 씨',
        role: 'partner',
        japanese: '明日の説明会、マイクとプロジェクターの点検は終わっていますか。',
        english: 'For tomorrow’s briefing, have the microphone and projector checks been finished?',
        korean: '내일 설명회 마이크와 프로젝터 점검은 끝났나요?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_cloze',
        japanese: 'はい、さっき確認しておきました。資料も人数分印刷してあります。',
        english: 'Yes, I checked them in advance just now. The handouts are also printed for everyone.',
        korean: '네, 아까 미리 확인해 두었습니다. 자료도 인원수대로 인쇄되어 있습니다.',
        blankBefore: 'はい、さっき確認して',
        blankAfter: '。資料も人数分印刷してあります。',
        clozeOptions: ['おきました', 'しまいました', 'みました', 'いきました'],
        clozeCorrectIndex: 0,
      },
      {
        id: 't3',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'ほかに今日中に準備しておいたほうがいいことはありますか。',
        english: 'Is there anything else we should prepare in advance by the end of today?',
        korean: '그 밖에 오늘 안에 미리 준비해 두는 편이 좋은 일이 있을까요?',
        productionPromptEn: 'Ask your teammate politely whether anything else should be prepared in advance using 〜ておく (or offer to prepare seats/drinks in advance).',
        productionPromptKo: '〜ておく를 활용해 추가로 미리 준비할 일이 있는지 묻거나, 좌석·음료 준비를 미리 해 두겠다고 제안해 보세요.',
        expectedAnswers: [
          'ほかに準備しておいたほうがいいことはありますか',
          '飲み物も用意しておきますね',
          '席も並べておきましょうか',
        ],
        modelAnswerJa: 'ほかに今日中に準備しておいたほうがいいことはありますか。',
        rubricEn: ['Uses 〜ておく naturally for preparatory action', 'Maintains cooperative polite workplace register'],
        rubricKo: ['사전 준비 의미의 〜ておく를 자연스럽게 활용함', '협업 상황에 맞는 정중한 직장 문체 유지'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-b21-debate',
    level: 'B2.1',
    unitId: 'b21-u03',
    titleEn: 'Weighing Remote vs. In-Office Collaboration',
    titleKo: '원격 근무와 대면 협업의 장단점 토론',
    titleJa: '在宅勤務と対面協働のバランスを議論する',
    settingEn: 'During a planning workshop, you present a balanced opinion conceding the opposite view.',
    settingKo: '기획 워크숍에서 반대 의견을 인정하면서도 균형 잡힌 견해를 제시합니다.',
    register: 'formal',
    targetIds: ['G232', 'G260'],
    turns: [
      {
        id: 't1',
        speakerJa: '司会者',
        speakerEn: 'Facilitator',
        speakerKo: '진행자',
        role: 'partner',
        japanese: '完全リモート化すべきだという意見もありますが、どうお考えですか。',
        english: 'Some argue we should go fully remote—what is your perspective?',
        korean: '완전 원격 체제로 전환해야 한다는 의견도 있는데, 어떻게 생각하십니까?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_branch',
        japanese: '集中しやすいとはいえ、対面の議論も一定の頻度で残すべきだと思います。',
        english: 'While it is easy to focus remotely, I think we should retain regular in-person discussions.',
        korean: '집중하기 쉽다고는 해도 대면 논의도 일정 빈도로 유지해야 한다고 생각합니다.',
        branchPromptEn: 'Select the nuanced B2 concession + balanced stance:',
        branchPromptKo: '상대 논점을 인정하며 균형 잡힌 입장을 제시하는 표현을 고르세요:',
        branches: [
          {
            id: 'b1',
            labelJa: '在宅勤務の効率が高いとはいえ、新人の育成には対面での対話も欠かせません。',
            labelEn: 'While remote work is efficient, in-person dialogue remains vital for mentoring newcomers.',
            labelKo: '재택근무의 효율이 높다고는 해도 신입 육성에는 대면 대화도 필수적입니다.',
            appropriateness: 'natural',
            replySpeakerJa: '司会者',
            replyJa: 'なるほど、ハイブリッド運用という折衷案が現実的ですね。',
            replyEn: 'I see—a hybrid compromise sounds realistic.',
            replyKo: '그렇군요, 하이브리드 운영이라는 절충안이 현실적이겠네요.',
            feedbackEn: 'Strong B2 argumentation: concedes the premise with とはいえ before advancing a grounded counterpoint.',
            feedbackKo: 'とはいえ로 상대 장점을 인정한 뒤 근거 있는 반론을 제시한 훌륭한 B2 논지입니다.',
          },
          {
            id: 'b2',
            labelJa: 'リモートはだめです。会社に来るべきです。',
            labelEn: 'Remote is bad. People should come to the office (overly blunt).',
            labelKo: '원격은 안 좋습니다. 회사에 나와야 합니다 (단선적 주장).',
            appropriateness: 'awkward_register',
            replySpeakerJa: '司会者',
            replyJa: '具体的な懸念点も共有していただけますか。',
            replyEn: 'Could you share your specific concerns as well?',
            replyKo: '구체적인 우려 사항도 함께 공유해 주시겠습니까?',
            feedbackEn: 'At B2, qualify your stance with concessive framing (とはいえ / 一方で) and concrete reasons.',
            feedbackKo: 'B2 수준에서는 とはいえ / 一方で 같은 양보·대조 구문과 구체적 근거로 입장을 정교화하세요.',
          },
        ],
      },
      {
        id: 't3',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'はい、週に二日ほど出社日を設けたうえで、集中作業は在宅で行う運用が望ましいと考えます。',
        english: 'Yes, I think setting roughly two in-office days per week while handling focused work remotely is desirable.',
        korean: '네, 주 2일 정도 출근일을 둔 뒤 집중 업무는 재택으로 진행하는 운영이 바람직하다고 생각합니다.',
        productionPromptEn: 'Propose one concrete hybrid rule in formal Japanese (e.g., specifying in-office days or team review meetings) using a B2 framing such as 〜たうえで / 〜一方で / 〜べきだ.',
        productionPromptKo: '〜たうえで / 〜一方で / 〜べきだ 등 B2 구문을 활용해 구체적인 하이브리드 근무 운영안을 격식체로 제안해 보세요.',
        expectedAnswers: [
          '週に二日ほど出社日を設けたうえで、集中作業は在宅で行う運用が望ましいと考えます',
          '対面会議の日を固定する一方で、個人作業は在宅を選べるようにすべきだと思います',
        ],
        modelAnswerJa: 'はい、週に二日ほど出社日を設けたうえで、集中作業は在宅で行う運用が望ましいと考えます。',
        rubricEn: ['Advances a concrete hybrid collaboration proposal', 'Uses B2 discourse framing (たうえで / 一方で / べきだ) in formal workshop register'],
        rubricKo: ['구체적인 하이브리드 협업 운영안을 제시함', '격식 있는 회의 문체와 B2 담화 구문(たうえで/一方で 등)을 활용함'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-b22-keigo',
    level: 'B2.2',
    unitId: 'b22-u01',
    titleEn: 'Welcoming a Visiting Client Executive',
    titleKo: '방문 고객사 임원 응대하기 (경어)',
    titleJa: '来社された取引先役員をお迎えする',
    settingEn: 'You greet an external executive at reception using proper sonkeigo and kenjōgo.',
    settingKo: '접수처에서 외부 임원을 존경어와 겸양어를 구분해 정중히 맞이합니다.',
    register: 'keigo',
    targetIds: ['G281', 'G286'],
    turns: [
      {
        id: 't1',
        speakerJa: '取引先役員',
        speakerEn: 'Visiting Executive',
        speakerKo: '거래처 임원',
        role: 'partner',
        japanese: '本日はお時間をいただき、ありがとうございます。資料をお持ちしました。',
        english: 'Thank you for your time today. I have brought the documents.',
        korean: '오늘 시간 내어 주셔서 감사합니다. 자료를 가져왔습니다.',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_branch',
        japanese: 'わざわざお越しいただき誠にありがとうございます。資料は後ほど拝見いたします。',
        english: 'Thank you sincerely for coming all this way. I will respectfully review the materials shortly.',
        korean: '먼 길 직접 찾아 주셔서 대단히 감사합니다. 자료는 잠시 후 정중히 살펴보겠습니다.',
        branchPromptEn: 'Choose the keigo-accurate response (respectful for guest, humble for yourself):',
        branchPromptKo: '손님께는 존경어, 자신에게는 겸양어를 정확히 쓴 응답을 고르세요:',
        branches: [
          {
            id: 'b1',
            labelJa: '本日はお越しいただき誠にありがとうございます。ただいま応接室へご案内いたします。',
            labelEn: 'Thank you sincerely for coming today. I will guide you to the reception room now.',
            labelKo: '오늘 찾아 주셔서 대단히 감사합니다. 지금 바로 응접실로 안내해 드리겠습니다.',
            appropriateness: 'natural',
            replySpeakerJa: '取引先役員',
            replyJa: 'ありがとうございます。では、よろしくお願いいたします。',
            replyEn: 'Thank you. Let us proceed.',
            replyKo: '감사합니다. 그럼 잘 부탁드립니다.',
            feedbackEn: 'Accurate pairing: お越しいただく (guest’s arrival) + ご案内いたします (your humble action).',
            feedbackKo: '상대의 방문(お越しいただく)과 자신의 안내(ご案内いたします) 경어 구분이 완벽합니다.',
          },
          {
            id: 'b2',
            labelJa: '本日は参っていただきありがとうございます。応接室へご案内になります。',
            labelEn: 'Inverted keigo (humble applied to guest, respectful applied to self).',
            labelKo: '경어 역전 오류 (손님께 겸양어, 자신에게 존경어 사용).',
            appropriateness: 'awkward_register',
            replySpeakerJa: '取引先役員',
            replyJa: 'あ、はい…ありがとうございます。',
            replyEn: 'Oh, right... thank you.',
            replyKo: '아, 네… 감사합니다.',
            feedbackEn: 'Never apply humble 参る to a guest or respectful になる to yourself!',
            feedbackKo: '손님에게 겸양어 参る를 쓰거나 자신에게 존경어 になる를 쓰면 경어가 뒤바뀝니다.',
          },
        ],
      },
      {
        id: 't3',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'ただいまお茶をお持ちいたしますので、どうぞお掛けになって少々お待ちくださいませ。',
        english: 'I will bring tea right away, so please have a seat and wait just a moment.',
        korean: '곧 차를 가져다드리겠으니 편히 앉으셔서 잠시만 기다려 주십시오.',
        productionPromptEn: 'Offer the visiting executive a seat and tea using accurate keigo (humble お持ちいたします / 差し上げます for your action, honorific お掛けください / お待ちください for the guest).',
        productionPromptKo: '자신의 동작에는 겸양어(お持ちいたします 등), 손님께는 존경어(お掛けください / お待ちください 등)를 정확히 구분해 착석과 차 대접을 안내해 보세요.',
        expectedAnswers: [
          'ただいまお茶をお持ちいたしますので、どうぞお掛けになってお待ちください',
          'どうぞお掛けくださいませ。ただいまお茶をお持ちいたします',
        ],
        modelAnswerJa: 'ただいまお茶をお持ちいたしますので、どうぞお掛けになって少々お待ちくださいませ。',
        rubricEn: ['Correctly applies humble keigo to your own action (お持ちいたします)', 'Correctly applies honorific keigo to the guest (お掛けになって / お待ちくださいませ)'],
        rubricKo: ['자신의 행동에 겸양어(お持ちいたします)를 정확히 적용함', '손님에게 존경어(お掛けになって/お待ちくださいませ)를 정확히 적용함'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-c11-panel',
    level: 'C1.1',
    unitId: 'c11-u04',
    titleEn: 'Responding to a Critical Question at a Symposium',
    titleKo: '심포지엄에서 비판적 질의에 응답하기',
    titleJa: 'シンポジウムの質疑応答で反論に答える',
    settingEn: 'An audience researcher questions the regional generalizability of your study.',
    settingKo: '청중 연구자가 발표 연구의 지역 일반화 가능성에 의문을 제기합니다.',
    register: 'academic',
    targetIds: ['G341', 'G365'],
    turns: [
      {
        id: 't1',
        speakerJa: '質問者',
        speakerEn: 'Questioner',
        speakerKo: '질문자',
        role: 'partner',
        japanese: '都市部の調査結果だけで全国的な傾向を論じるのは早計ではないでしょうか。',
        english: 'Isn’t it premature to discuss nationwide trends based solely on urban survey data?',
        korean: '도시 지역 조사 결과만으로 전국적 경향을 논하는 것은 성급하지 않습니까?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: 'ご指摘のとおり限界は認めざるを得ませんが、地方自治体との比較調査もすでに着手しております。',
        english: 'As you point out, we must acknowledge that limitation; however, we have already begun comparative surveys with regional municipalities.',
        korean: '지적하신 대로 한계는 인정하지 않을 수 없으나, 지방 자치단체와의 비교 조사도 이미 착수했습니다.',
        productionPromptEn: 'Draft an academic response acknowledging the methodological limit (認めざるを得ない / ご指摘のとおり) and outlining next steps.',
        productionPromptKo: '방법론적 한계를 인정하고(認めざるを得ない 등) 후속 연구 계획을 밝히는 학술 응답을 작성하거나 말해 보세요.',
        expectedAnswers: [
          'ご指摘のとおり限界は認めざるを得ませんが、地方での調査も進めております',
          'ご指摘のとおり都市部にとどまらず、地方との比較調査を進める必要があります',
        ],
        modelAnswerJa: 'ご指摘のとおり限界は認めざるを得ませんが、都市部にとどまらず地方との比較調査も進めております。',
        rubricEn: ['Acknowledges the critique professionally without defensiveness', 'Uses C1 academic phrasing (認めざるを得ない / にとどまらず)', 'States a concrete methodological next step'],
        rubricKo: ['방어적이지 않고 정중하게 비판 수용', 'C1 학술 구문(認めざるを得ない / にとどまらず 등) 활용', '구체적 후속 연구 방향 제시'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
  {
    id: 'idlg-c12-editorial',
    level: 'C1.2',
    unitId: 'c12-u05',
    titleEn: 'Editorial Board Discussion on Cultural Heritage',
    titleKo: '문화유산 보존 정책 편집회의 토론',
    titleJa: '文化遺産の継承をめぐる編集会議',
    settingEn: 'You synthesize an editorial conclusion balancing preservation and contemporary adaptation.',
    settingKo: '전통 보존과 현대적 변용 사이의 균형을 잡는 사설 결론을 정리합니다.',
    register: 'formal',
    targetIds: ['G389', 'G405'],
    turns: [
      {
        id: 't1',
        speakerJa: '編集長',
        speakerEn: 'Chief Editor',
        speakerKo: '편집장',
        role: 'partner',
        japanese: '伝統を守るべきだという論調だけでは読者の共感を得にくいですね。結びをどう締めましょうか。',
        english: 'Simply insisting on preserving tradition won’t easily resonate with readers. How should we close the editorial?',
        korean: '전통을 지켜야 한다는 논조만으로는 독자 공감을 얻기 어렵군요. 결말을 어떻게 맺을까요?',
      },
      {
        id: 't2',
        speakerJa: 'あなた',
        speakerEn: 'You',
        speakerKo: '나',
        role: 'learner_produce',
        japanese: '形を固定するのではなく、時代に応じて息づかせる営みこそ継承に値すると結びたいと思います。',
        english: 'I would like to close by arguing that rather than freezing forms, letting them live with the times is what truly merits preservation.',
        korean: '형태를 고정하는 것이 아니라 시대에 맞게 숨 쉬게 하는 실천이야말로 계승할 가치가 있다고 맺고 싶습니다.',
        productionPromptEn: 'Compose a concise C1.2 closing thesis using 〜に値する or 〜にほかならない.',
        productionPromptKo: '〜に値する 또는 〜にほかならない를 활용해 C1.2 수준의 사설 결말 문장을 작성하거나 말해 보세요.',
        expectedAnswers: [
          '時代に応じて息づかせる営みこそ継承に値する',
          '変化を受け入れながら核を守ることこそ継承にほかならない',
        ],
        modelAnswerJa: '形を固定するのではなく、時代に応じて息づかせる営みこそ継承に値すると結びたいと思います。',
        rubricEn: ['Synthesizes both preservation and adaptation', 'Uses C1.2 evaluative structure (に値する / にほかならない)', 'Maintains editorial coherence'],
        rubricKo: ['보존과 현대적 변용을 통합적으로 제시', 'C1.2 고급 평가 구문(に値する / にほかならない) 활용', '사설 문체의 논리적 일관성 유지'],
      },
    ],
    provenance: 'bunsho_30_supplementary',
  },
];

/**
 * Combined Bunshō 3.0 + 3.1 Supplementary Practice Banks (strictly separate from canonical corpora).
 *
 * - Contextual Grammar Cloze: 20 (3.0) + 420 (3.1, G001–G420 100%) = 440 items
 * - Authored Contextual Sentence Transformations: 10 (3.0) + 223 (3.1) = 233 items
 * - Verified Deterministic Morphological Transformations: 206 items (reported separately)
 * - Combined Sentence Transformations: 439 items
 * - Contextual Sentence Variations: 10 (3.0) + 223 (3.1) = 233 items
 * - Interactive Dialogue Scenarios: 10 (3.0) + 90 (3.1) = 100 scenarios (10 per course A1.1–C1.2)
 * - Persisted Reading Production Bank: 260/260 canonical reading passages
 */
export const CONTEXTUAL_GRAMMAR_CLOZE_BANK: ContextualGrammarClozeItem[] = [
  ...BUNSHO_30_CONTEXTUAL_GRAMMAR_CLOZE_BANK,
  ...BUNSHO_31_CONTEXTUAL_GRAMMAR_CLOZE_BANK,
];

export const PRAGMATIC_TRANSFORMATION_BANK: SentenceTransformationItem[] = [
  ...BUNSHO_30_PRAGMATIC_TRANSFORMATION_BANK.map((item) => ({
    ...item,
    derivationKind: 'authored_contextual' as const,
  })),
  ...BUNSHO_31_CONTEXTUAL_TRANSFORMATION_BANK,
];

export const MORPHOLOGICAL_TRANSFORMATION_BANK: SentenceTransformationItem[] =
  BUNSHO_31_MORPHOLOGICAL_TRANSFORMATION_BANK;

export const ALL_SENTENCE_TRANSFORMATIONS: SentenceTransformationItem[] = [
  ...PRAGMATIC_TRANSFORMATION_BANK,
  ...MORPHOLOGICAL_TRANSFORMATION_BANK,
];

export const SENTENCE_VARIATION_BANK: SentenceVariationItem[] = [
  ...BUNSHO_30_SENTENCE_VARIATION_BANK,
  ...BUNSHO_31_SENTENCE_VARIATION_BANK,
];

export const INTERACTIVE_DIALOGUE_SCENARIOS: InteractiveDialogueScenario[] = [
  ...BUNSHO_30_INTERACTIVE_DIALOGUE_SCENARIOS,
  ...BUNSHO_31_INTERACTIVE_DIALOGUE_SCENARIOS,
  ...R79_GUIDED_DIALOGUES,
];

export { READING_PRODUCTION_BANK };

/**
 * Persisted Passage-Specific Reading Production Lookup (Bunshō 3.1 Part VII).
 * Returns the persisted passage-specific activity for all 260/260 canonical reading passages
 * directly from `READING_PRODUCTION_BANK` — zero runtime title-substitution boilerplate
 * and zero mechanical `.slice(0, 28)` fragments.
 */
export function getReadingProductionPromptForPassage(passage: {
  id: string;
  level: LevelId;
  title: string;
  japaneseTitle: string;
  genre: string;
  blocks: Array<{ japanese: string; english: string; korean?: string }>;
}): ReadingProductionPrompt {
  const persisted = READING_PRODUCTION_BANK[passage.id];
  if (persisted) {
    return persisted;
  }
  // Fallback only for user-imported personal texts outside the 260 canonical readings
  return {
    id: `rprod-custom-${passage.id}`,
    readingId: passage.id,
    revision: 1,
    level: passage.level,
    genre: passage.genre,
    taskKind: 'structured_response',
    promptEn: `Write a brief Japanese response summarizing the key point you noticed in your personal text "${passage.title}" and one concrete reaction in your own words.`,
    promptKo: `개인 텍스트 「${passage.japaneseTitle}」에서 주목한 핵심 내용과 자신의 구체적인 소감을 일본어로 간단히 작성해 보세요.`,
    constraintsEn: 'Write in consistent Japanese register (polite です/ます or formal written style) using vocabulary from your text.',
    constraintsKo: '본문의 어휘를 활용해 일관된 문체(정중체 또는 문어체)로 작성하세요.',
    modelAnswerJa: 'この文章で特に印象に残った点について、自分の言葉で要点を整理し、今後の学びに活かしたいと思いました。',
    modelAnswerEn: 'I organized the main point that stood out to me in this text in my own words and reflected on how to apply it going forward.',
    modelAnswerKo: '이 글에서 특히 인상 깊었던 핵심 내용을 내 말로 정리하고 앞으로의 학습에 활용하고 싶다고 느꼈습니다.',
    rubricEn: [
      'Summarizes a concrete point from your personal text in your own words',
      'Maintains consistent Japanese particles and register',
    ],
    rubricKo: [
      '개인 텍스트의 구체적인 요점을 자신의 말로 정리했다',
      '일본어 조사와 문체를 일관되게 유지했다',
    ],
    provenance: 'bunsho_31_supplementary',
  };
}
