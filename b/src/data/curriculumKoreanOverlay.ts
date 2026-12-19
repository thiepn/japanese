import { CurriculumUnit, LevelId, UiLanguage } from '../types/curriculum';
import { localizeGrammarTag } from './bilingualGlossary';
import { CourseMetadata } from './units';
import { COURSE_GERMAN_OVERLAY, UNIT_GERMAN_OVERLAY } from './curriculumGermanOverlay';

export interface CourseKoreanOverlay {
  titleKo: string;
  objectiveKo: string;
  prerequisitesKo: string;
}

export interface UnitKoreanOverlay {
  titleKo: string;
  descriptionKo: string;
  canDoObjectiveKo: string;
  topicKo: string;
}

export const COURSE_KOREAN_OVERLAY: Record<LevelId, CourseKoreanOverlay> = {
  'A1.1': {
    titleKo: '정중체 일본어의 기초',
    objectiveKo: '기초 술어, 신분·사물 확인, 의문문, 핵심 조사와 친숙한 문장 이해의 토대를 다집니다.',
    prerequisitesKo: '히라가나와 가타카나 읽기 기초.',
  },
  'A1.2': {
    titleKo: '일상 행동과 감상 표현',
    objectiveKo: '묘사, 일상 행동, 과거형, 형용사, 시간·수량, 선호 표현과 간단한 소통 능력을 기릅니다.',
    prerequisitesKo: 'A1.1 정중체 술어, 핵심 조사(は・が・を・に・で), 현재 시제.',
  },
  'A2.1': {
    titleKo: '이어지는 일상 일본어',
    objectiveKo: '기초 문장을 자연스럽게 연결하고, 일과 묘사, 요청, 경험, 가능, 의도와 계획을 표현합니다.',
    prerequisitesKo: 'A1 기초 술어, 기본 조사, 친숙한 어휘 및 초급 문장 이해.',
  },
  'A2.2': {
    titleKo: '확장된 일상 소통',
    objectiveKo: '이유, 인간관계와 수수 표현, 경험, 변화, 명사수식절, 일상적 판단과 문제 해결을 표현합니다.',
    prerequisitesKo: '보통체, て형, 기초 가능형 및 문장 연결 구조.',
  },
  'B1.1': {
    titleKo: '자립적 의사소통',
    objectiveKo: '사건을 논리적으로 서술하고, 가정과 조건, 수동·사역 태 체계와 복합 문법 관계를 운용합니다.',
    prerequisitesKo: 'A2 보통체, 명사수식절, 인용, 기초 조건 및 て형.',
  },
  'B1.2': {
    titleKo: '복합 관계와 시점 표현',
    objectiveKo: '뉘앙스가 담긴 일상 일본어, 자타동사, 추측·전문, 명사화를 해석하고 근거 있는 의견을 표현합니다.',
    prerequisitesKo: 'B1.1 동사 태 체계, 조건문, 인용 및 기초 추측 표현.',
  },
  'B2.1': {
    titleKo: '뉘앙스, 정밀함과 논증',
    objectiveKo: '한정된 논지, 부분 부정, 복합 양태, 간접 화법과 정교한 문법적 뉘앙스를 이해하고 표현합니다.',
    prerequisitesKo: 'B1 명사화, 양태 표현, 복문 구조 및 자립적 의견 표현.',
  },
  'B2.2': {
    titleKo: '격식체와 실무 일본어',
    objectiveKo: '체계적인 경어, 비즈니스 서신, 문어·구어 문체 전환과 추상적·공적 일본어를 운용합니다.',
    prerequisitesKo: 'B2.1 정교한 문법, 간접 소통, 복문 해석 및 논증 이해.',
  },
  'C1.1': {
    titleKo: '고급 독해와 비판적 해석',
    objectiveKo: '복잡한 텍스트, 암묵적 전제, 생략, 섬세한 양태, 수사 구조와 문어·문예적 문체 차이를 해석합니다.',
    prerequisitesKo: 'B2 독해력, 격식체, 복문, 고급 양태 및 자립적 읽기 능력.',
  },
  'C1.2': {
    titleKo: '유연한 표현과 고급 담화',
    objectiveKo: '다각적 시점을 통합하고, 정교한 평가를 내리며, 학술·실무 담화와 문체 전환을 자유롭게 구사합니다.',
    prerequisitesKo: 'C1.1 해석 능력, B2 격식 산출 및 자립적 문법 제어력.',
  },
};

export const UNIT_KOREAN_OVERLAY: Record<string, UnitKoreanOverlay> = {
  // ==================== A1.1 (10) ====================
  'a11-u01': {
    titleKo: '인사와 첫 자기소개',
    descriptionKo: '필수 일상 인사와 です・ではありません을 사용해 이름, 국적, 직업을 정중하게 소개합니다.',
    canDoObjectiveKo: '정중하게 자기소개를 하고, 이웃이나 동료와 인사하며 기본 신상 질문을 주고받을 수 있다.',
    topicKo: '신분과 인사',
  },
  'a11-u02': {
    titleKo: '주변 사물과 지시어',
    descriptionKo: 'これ・それ・あれ로 주변 사물을 가리키고, 조사 の로 소유와 소속 관계를 표현합니다.',
    canDoObjectiveKo: '가깝거나 먼 사물을 지시어로 구분하고 の를 사용해 소유 관계를 분명히 말할 수 있다.',
    topicKo: '일상 사물',
  },
  'a11-u03': {
    titleKo: '장소와 위치 안내',
    descriptionKo: '방, 시설, 동네 주요 장소가 어디에 있는지 묻고 간단히 안내합니다.',
    canDoObjectiveKo: '교실, 역, 일상 시설의 위치를 묻고 간단한 안내를 이해할 수 있다.',
    topicKo: '장소와 건물',
  },
  'a11-u04': {
    titleKo: '숫자, 시간과 일정',
    descriptionKo: '시각, 나이, 요일을 말하고 から와 まで로 영업시간과 일정을 표현합니다.',
    canDoObjectiveKo: '시각, 영업시간, 주간 일정을 정확하게 말하고 파악할 수 있다.',
    topicKo: '시간과 숫자',
  },
  'a11-u05': {
    titleKo: '존재 표현 — 사람, 동물과 사물',
    descriptionKo: '무생물에는 あります, 사람과 동물에는 います를 사용해 공간 속 존재를 묘사합니다.',
    canDoObjectiveKo: '위치 명사와 あります／います를 활용해 사람, 반려동물, 사물의 위치를 설명할 수 있다.',
    topicKo: '집과 주변 환경',
  },
  'a11-u06': {
    titleKo: '일상 행동과 목적어',
    descriptionKo: '정중 현재형 동사와 목적격 조사 を를 사용해 식사, 독서, 시청 등 일상 행동을 말합니다.',
    canDoObjectiveKo: '정중 비과거 동사와 を를 써서 일상 습관과 행동의 대상을 설명할 수 있다.',
    topicKo: '음식과 일상 행동',
  },
  'a11-u07': {
    titleKo: '이동과 교통수단',
    descriptionKo: '行きます・来ます・帰ります로 이동을 표현하고, 수단 で와 동반자 と를 결합합니다.',
    canDoObjectiveKo: '어디에 가는지, 어떤 교통수단을 쓰는지, 누구와 함께 가는지 설명할 수 있다.',
    topicKo: '이동과 통근',
  },
  'a11-u08': {
    titleKo: '행동 장소와 일상 습관',
    descriptionKo: '행동이 일어나는 장소를 で로 나타내고, 毎日・よく・ときどき 같은 빈도 부사를 활용합니다.',
    canDoObjectiveKo: '규칙적인 일상 활동이 어디에서 얼마나 자주 일어나는지 표현할 수 있다.',
    topicKo: '학교와 직장 생활',
  },
  'a11-u09': {
    titleKo: 'い형용사로 묘사하기',
    descriptionKo: '날씨, 음식 맛, 크기, 가격 등을 い형용사의 현재 긍정·부정형으로 묘사합니다.',
    canDoObjectiveKo: 'い형용사의 긍정형과 부정형으로 날씨, 음식, 사물의 성질을 설명할 수 있다.',
    topicKo: '날씨와 성질',
  },
  'a11-u10': {
    titleKo: 'な형용사, 선호와 가족',
    descriptionKo: 'な형용사로 마을과 사람을 묘사하고, 좋아하는 것·싫어하는 것과 특기를 표현합니다.',
    canDoObjectiveKo: 'な형용사로 사람과 장소를 설명하고 선호와 실력을 말할 수 있다.',
    topicKo: '가족과 선호',
  },

  // ==================== A1.2 (10) ====================
  'a12-u01': {
    titleKo: '과거 사건과 주말 추억',
    descriptionKo: '정중 과거형 동사를 사용해 어제, 지난밤, 지난 주말에 한 일을 이야기합니다.',
    canDoObjectiveKo: '정중 과거 긍정·부정 동사로 최근 활동과 주말 일을 들려줄 수 있다.',
    topicKo: '과거 활동',
  },
  'a12-u02': {
    titleKo: '과거의 감상과 묘사',
    descriptionKo: '형용사와 명사의 과거형을 사용해 식사, 여행, 날씨에 대한 감상을 나눕니다.',
    canDoObjectiveKo: '과거형 형용사와 명사로 여행, 날씨, 식사의 인상을 표현할 수 있다.',
    topicKo: '감상과 후기',
  },
  'a12-u03': {
    titleKo: '하루 일과와 동작 연결',
    descriptionKo: 'て형으로 두 가지 이상의 연속 동작을 자연스럽게 이어 아침·저녁 일과를 설명합니다.',
    canDoObjectiveKo: 'て형을 사용해 일상 행동을 시간 순서대로 자연스럽게 연결할 수 있다.',
    topicKo: '하루 일과',
  },
  'a12-u04': {
    titleKo: '정중한 부탁과 교실 표현',
    descriptionKo: '〜てください로 정중하게 부탁하고, 도움이나 반복 설명을 요청합니다.',
    canDoObjectiveKo: '상점, 역, 교실에서 정중히 요청하고 간단한 안내를 이해할 수 있다.',
    topicKo: '요청과 도움',
  },
  'a12-u05': {
    titleKo: '권유와 약속 정하기',
    descriptionKo: '〜ませんか로 상대를 정중히 초대하고 〜ましょう로 함께할 계획을 제안합니다.',
    canDoObjectiveKo: '〜ませんか로 부드럽게 권유하고 〜ましょう로 간단한 약속을 잡을 수 있다.',
    topicKo: '모임과 약속',
  },
  'a12-u06': {
    titleKo: '쇼핑, 조수사와 음식 주문',
    descriptionKo: '식당에서 주문하고, 기본 조수사로 수량을 세며 원하는 크기나 색상을 요청합니다.',
    canDoObjectiveKo: '기본 조수사(〜つ・〜枚・〜本・〜杯)와 〜をください로 주문하고 물건을 살 수 있다.',
    topicKo: '쇼핑과 식사',
  },
  'a12-u07': {
    titleKo: '진행 중인 동작과 현재 상태',
    descriptionKo: '〜ています로 지금 일어나고 있는 동작과 거주·근무·소유 등의 현재 상태를 설명합니다.',
    canDoObjectiveKo: '진행 중인 동작과 거주, 직업, 소유 같은 현재 상태를 표현할 수 있다.',
    topicKo: '현재 상태',
  },
  'a12-u08': {
    titleKo: '희망, 취미와 여가',
    descriptionKo: '갖고 싶은 것(〜が欲しいです)과 하고 싶은 활동(〜たいです)을 표현합니다.',
    canDoObjectiveKo: '개인의 바람, 취미, 하고 싶은 활동을 자연스럽게 말할 수 있다.',
    topicKo: '취미와 희망',
  },
  'a12-u09': {
    titleKo: '간단한 이유와 문장 연결',
    descriptionKo: 'から로 이유를 설명하고 が로 앞뒤 문장의 부드러운 대조를 연결합니다.',
    canDoObjectiveKo: 'から로 간단한 이유를 제시하고 が로 완곡한 대조를 나타낼 수 있다.',
    topicKo: '이유와 설명',
  },
  'a12-u10': {
    titleKo: '비교와 최애 선택',
    descriptionKo: '초급 A1 패턴 안에서 두 대상을 비교하고 집단 중 가장 좋아하는 것을 말합니다.',
    canDoObjectiveKo: '두 선택지를 비교하고 범주 안에서 가장 선호하는 대상을 말할 수 있다.',
    topicKo: '비교와 선택',
  },

  // ==================== A2.1 (12) ====================
  'a21-u01': {
    titleKo: '보통체와 정중체',
    descriptionKo: '친근한 보통체(だ・사전형)와 정중체(です・ます)를 구분하고 5단·1단 동사 분류를 익힙니다.',
    canDoObjectiveKo: '격식 없는 메시지를 이해하고 상황에 맞게 보통체와 정중체를 구분할 수 있다.',
    topicKo: '문체와 화체',
  },
  'a21-u02': {
    titleKo: '활용의 기초',
    descriptionKo: '5단·1단·불규칙 동사의 사전형, ない형, た형, て형을 체계적으로 만듭니다.',
    canDoObjectiveKo: '주요 동사와 술어의 기본 활용형을 정확하게 구성할 수 있다.',
    topicKo: '동사와 술어 활용',
  },
  'a21-u03': {
    titleKo: '행동의 연결과 나열',
    descriptionKo: '〜てから와 〜たり〜たりする를 사용해 시간순 행동과 대표적인 활동을 묘사합니다.',
    canDoObjectiveKo: '연속적인 활동 순서를 이해하고 대표 동작을 자연스럽게 나열할 수 있다.',
    topicKo: '순서와 일과',
  },
  'a21-u04': {
    titleKo: '의뢰와 지시',
    descriptionKo: '금지·부정 지시(〜ないでください)와 보다 부드러운 부탁(〜てくれませんか)을 표현합니다.',
    canDoObjectiveKo: '안내와 지시를 해석하고 상대에게 자연스럽게 도움을 요청할 수 있다.',
    topicKo: '요청과 도움',
  },
  'a21-u05': {
    titleKo: '허가와 금지',
    descriptionKo: '허가 요청(〜てもいいですか), 규칙과 금지(〜てはいけません), 불필요 표현을 익힙니다.',
    canDoObjectiveKo: '규칙을 이해하고 허가를 구하거나 금지를 표현할 수 있다.',
    topicKo: '규칙과 예절',
  },
  'a21-u06': {
    titleKo: '습관과 결과 상태',
    descriptionKo: '〜ている를 진행을 넘어 반복 습관, 직업, 눈에 보이는 결과 상태까지 확장해 사용합니다.',
    canDoObjectiveKo: '진행 중인 동작뿐 아니라 일상 습관과 결과 상태를 정확히 묘사할 수 있다.',
    topicKo: '일상 습관',
  },
  'a21-u07': {
    titleKo: '경험 표현하기',
    descriptionKo: '〜たことがある로 과거의 경험을 말하고 상대의 경험 여부를 묻습니다.',
    canDoObjectiveKo: '지나온 경험에 대해 묻고 답할 수 있다.',
    topicKo: '삶의 경험',
  },
  'a21-u08': {
    titleKo: '욕구와 선호',
    descriptionKo: '1인칭 희망(〜たい)과 3인칭 희망(〜たがっている), 선호 표현을 정확히 구별합니다.',
    canDoObjectiveKo: '자신과 타인의 바람 및 선호를 구별해 설명할 수 있다.',
    topicKo: '희망과 선호',
  },
  'a21-u09': {
    titleKo: '가능 표현',
    descriptionKo: '가능동사(〜られる / 〜える)와 〜ことができる를 사용해 능력과 상황적 가능성을 나타냅니다.',
    canDoObjectiveKo: '할 수 있는 능력과 상황적 제약을 정확하게 설명할 수 있다.',
    topicKo: '기술과 능력',
  },
  'a21-u10': {
    titleKo: '예정과 의도',
    descriptionKo: '개인의 의도(〜つもりだ), 정해진 일정(〜予定だ), 의지적 계획(〜ようと思う)을 전달합니다.',
    canDoObjectiveKo: '일정표를 이해하고 자신의 향후 계획을 명확히 전달할 수 있다.',
    topicKo: '여행과 향후 계획',
  },
  'a21-u11': {
    titleKo: '비교와 선택의 심화',
    descriptionKo: '〜より〜のほうが, 〜ほど〜ない로 선택지를 평가하고 왜 한쪽이 더 적합한지 설명합니다.',
    canDoObjectiveKo: '대안을 구체적으로 비교하고 선택 이유를 설명할 수 있다.',
    topicKo: '평가와 결정',
  },
  'a21-u12': {
    titleKo: '권유와 일정 조율',
    descriptionKo: '의지형(〜よう)을 쓰고, 일정을 제안하며, 이유를 덧붙여 초대를 정중히 수락하거나 거절합니다.',
    canDoObjectiveKo: '함께할 활동을 조율하고 권유에 자연스럽게 응답할 수 있다.',
    topicKo: '약속과 조율',
  },

  // ==================== A2.2 (12) ====================
  'a22-u01': {
    titleKo: '이유와 배경 설명',
    descriptionKo: '〜ので로 객관적이고 정중하게 원인을 설명하고, 〜んです / 〜のです로 배경을 공유하거나 묻습니다.',
    canDoObjectiveKo: '결석, 지각, 결정의 이유와 상황적 배경을 자연스럽게 설명할 수 있다.',
    topicKo: '설명과 문맥',
  },
  'a22-u02': {
    titleKo: '동시 행동과 기간',
    descriptionKo: '〜ながら로 두 동작의 동시 수행을, 〜間に로 일정 기간 중 일어난 사건을 묘사합니다.',
    canDoObjectiveKo: '동시에 이루어지는 행동과 특정 시간 범위 안의 사건을 설명할 수 있다.',
    topicKo: '동시 행동과 시간',
  },
  'a22-u03': {
    titleKo: '시간의 전후 관계',
    descriptionKo: '〜前に, 〜あとで, 〜とき(사전형과 た형의 시점 차이)를 활용해 사건 순서를 정확히 잡습니다.',
    canDoObjectiveKo: '시간순으로 전개되는 이야기를 정확하게 해석하고 서술할 수 있다.',
    topicKo: '시간 순서',
  },
  'a22-u04': {
    titleKo: '수수 표현의 기초',
    descriptionKo: '화자의 시점을 기준으로 방향성 수수동사(あげる・もらう・くれる)를 정확히 구별합니다.',
    canDoObjectiveKo: '선물, 호의, 주고받는 참여자 간의 관계를 시점에 맞게 설명할 수 있다.',
    topicKo: '관계와 교환',
  },
  'a22-u05': {
    titleKo: '의무와 조언',
    descriptionKo: '의무(〜なければならない), 실용적 조언(〜たほうがいい), 완곡한 제안을 자연스럽게 표현합니다.',
    canDoObjectiveKo: '책임과 해야 할 일을 말하고 상대에게 적절한 조언을 건넬 수 있다.',
    topicKo: '조언과 책임',
  },
  'a22-u06': {
    titleKo: '인물과 사물의 특징 묘사',
    descriptionKo: '〜くて / 〜で로 여러 속성을 연결하고, 「は〜が」 구문으로 신체적·외형적 특징을 묘사합니다.',
    canDoObjectiveKo: '사람과 사물의 특징을 다각적으로 식별하고 묘사할 수 있다.',
    topicKo: '외형과 특징 묘사',
  },
  'a22-u07': {
    titleKo: '명사수식절(관계절)',
    descriptionKo: '보통체 절을 명사 앞에 바로 붙여(昨日買った本, 私が住んでいる町) 명사를 구체적으로 수식합니다.',
    canDoObjectiveKo: '명사수식절이 포함된 구체적인 설명과 정보를 정확히 이해할 수 있다.',
    topicKo: '명사 수식',
  },
  'a22-u08': {
    titleKo: '인용과 전달',
    descriptionKo: '생각(〜と思う), 발화(〜と言う), 간접 의문문(〜かどうか / 의문사+か)을 자연스럽게 인용합니다.',
    canDoObjectiveKo: '타인의 말, 자신의 생각, 간접 질문을 정확하게 전달할 수 있다.',
    topicKo: '의견과 인용',
  },
  'a22-u09': {
    titleKo: '변화와 습관의 형성',
    descriptionKo: '상태의 점진적 변화(〜くなる / 〜になる)와 새로운 능력·습관의 형성(〜ようになる)을 표현합니다.',
    canDoObjectiveKo: '달라진 습관, 상태 변화, 새로 익힌 능력을 설명할 수 있다.',
    topicKo: '변화와 성장',
  },
  'a22-u10': {
    titleKo: '일상의 조건 표현',
    descriptionKo: '필연적 결과의 〜と, 일상적 가정의 〜たら, 양보의 〜ても(“~해도”)를 상황에 맞게 씁니다.',
    canDoObjectiveKo: '일상 속 가정 상황과 조건에 따른 결과를 설명할 수 있다.',
    topicKo: '조건과 결과',
  },
  'a22-u11': {
    titleKo: '시도, 준비와 완료',
    descriptionKo: '시험 삼아 해 보기(〜てみる), 사전 준비(〜ておく), 완료·아쉬움(〜てしまう)을 표현합니다.',
    canDoObjectiveKo: '사전 준비, 시도, 완료되거나 아쉬운 결과를 자연스럽게 이야기할 수 있다.',
    topicKo: '준비와 시도',
  },
  'a22-u12': {
    titleKo: '일상 문제 해결',
    descriptionKo: '예상치 못한 문제(〜すぎる, 〜やすい / 〜にくい)를 설명하고 자연스럽게 해결책을 조율합니다.',
    canDoObjectiveKo: '문제를 설명하고 해결을 요청하며 상황에 맞게 대응할 수 있다.',
    topicKo: '문제 해결',
  },

  // ==================== B1.1 (12) ====================
  'b11-u01': {
    titleKo: '응집력 있는 서사',
    descriptionKo: '〜ところだ, 〜ばかりだ와 절 연결 표현으로 여러 사건을 매끄럽게 이어 서술합니다.',
    canDoObjectiveKo: '경험과 사건의 흐름을 일관되고 자연스럽게 서술할 수 있다.',
    topicKo: '서사와 이야기',
  },
  'b11-u02': {
    titleKo: '시간과 사건의 경계',
    descriptionKo: '〜うちに, 〜最中に, 〜たびに, 〜ついでに로 사건 간의 섬세한 시간적 경계를 포착합니다.',
    canDoObjectiveKo: '복합적인 시간 관계와 사건 간 연계를 정확히 해석할 수 있다.',
    topicKo: '시간 관계',
  },
  'b11-u03': {
    titleKo: '조건 표현의 체계',
    descriptionKo: '일본어 4대 조건문(と・ば・たら・なら)을 일반 법칙, 조언, 화자 가정에 따라 체계적으로 대조합니다.',
    canDoObjectiveKo: '조건적 가능성과 결과를 네 가지 조건 형식의 뉘앙스에 맞춰 구사할 수 있다.',
    topicKo: '조건 체계',
  },
  'b11-u04': {
    titleKo: '수동 구문(受身)',
    descriptionKo: '직접 수동, 간접(피해) 수동, 무생물 주어 수동(〜られる / 〜によって)의 시점을 익힙니다.',
    canDoObjectiveKo: '사건을 다양한 참여자의 시점과 피해·영향 관점에서 서술할 수 있다.',
    topicKo: '태와 시점',
  },
  'b11-u05': {
    titleKo: '사역 구문(使役)',
    descriptionKo: '강제(“~하게 하다”)와 허가(“~하도록 두다”)를 사역동사와 〜させてください로 구별합니다.',
    canDoObjectiveKo: '허가, 영향, 강제의 관계를 사역 표현으로 명확히 설명할 수 있다.',
    topicKo: '사역과 허가',
  },
  'b11-u06': {
    titleKo: '사역수동 구문',
    descriptionKo: '〜させられる와 5단 동사 축약형(〜される)으로 억지로 하거나 외부 자극으로 유발된 경험을 표현합니다.',
    canDoObjectiveKo: '외부 요인이나 타인에 의해 영향을 받은 경험을 정확히 해석하고 표현할 수 있다.',
    topicKo: '영향받은 경험',
  },
  'b11-u07': {
    titleKo: '은혜의 수수 표현',
    descriptionKo: '〜てあげる, 〜てくれる, 〜てもらう, 〜ていただく를 사용해 도움, 감사, 정중한 부탁을 표현합니다.',
    canDoObjectiveKo: '도움의 방향, 감사와 호의의 시점을 정확히 살려 말할 수 있다.',
    topicKo: '호의와 감사',
  },
  'b11-u08': {
    titleKo: '목적과 목표',
    descriptionKo: '의지적 목적의 〜ために, 비의지적·가능 목표의 〜ように, 용도의 〜のに를 명확히 대조합니다.',
    canDoObjectiveKo: '행동의 목적, 도달 목표, 도구의 용도를 구별해 설명할 수 있다.',
    topicKo: '목표와 목적',
  },
  'b11-u09': {
    titleKo: '예상과 확신',
    descriptionKo: '〜はずだ, 〜はずがない, 〜に違いない, 〜かもしれない로 확신의 강도를 정밀하게 조율합니다.',
    canDoObjectiveKo: '논리적 예상, 강한 확신, 불확실성을 단계별로 표현할 수 있다.',
    topicKo: '인식 양태',
  },
  'b11-u10': {
    titleKo: '정보 전달과 전문',
    descriptionKo: '〜そうだ(전문), 〜によると, 〜とのことだ로 들은 정보와 출처를 정확히 전달합니다.',
    canDoObjectiveKo: '전해 들은 정보의 출처를 밝히며 객관적으로 전달할 수 있다.',
    topicKo: '전달과 미디어',
  },
  'b11-u11': {
    titleKo: '양태와 외관 추론',
    descriptionKo: '시각적 직감(〜そうだ), 감각 추론(〜ようだ / 〜みたいだ), 정황 판단(〜らしい)을 구별합니다.',
    canDoObjectiveKo: '직접 본 인상과 간접 정황, 전해 들은 정보를 문법적으로 구별할 수 있다.',
    topicKo: '증거성과 인상',
  },
  'b11-u12': {
    titleKo: '자립적 결정과 결심',
    descriptionKo: '〜ことにする, 〜ことにしている, 〜ようにしている를 사용해 개인의 선택과 동기를 설명합니다.',
    canDoObjectiveKo: '자신의 결심, 규칙적 노력, 결정의 동기를 설득력 있게 설명할 수 있다.',
    topicKo: '의사 결정',
  },

  // ==================== B1.2 (12) ====================
  'b12-u01': {
    titleKo: '자타동사와 사건 구조',
    descriptionKo: '일본어 자동사·타동사 쌍(開く・開ける, 決まる・決める)을 제어해 행위 주체와 자연 발생을 구별합니다.',
    canDoObjectiveKo: '저절로 일어난 사건과 의도적 행위를 자타동사로 정확히 구분할 수 있다.',
    topicKo: '사건 구조',
  },
  'b12-u02': {
    titleKo: '결과 상태(〜ている vs 〜てある)',
    descriptionKo: '자연 발생한 결과 상태(자동사+ている)와 의도적으로 준비된 상태(타동사+てある)를 대조합니다.',
    canDoObjectiveKo: '결과의 상태와 의도된 사전 준비 상태를 정확하게 묘사할 수 있다.',
    topicKo: '상태와 준비',
  },
  'b12-u03': {
    titleKo: '완료, 중단과 후회',
    descriptionKo: '〜始める, 〜終わる, 〜かける, 〜切る로 동작의 상(aspect)을, 〜ばよかった로 반사실적 후회를 표현합니다.',
    canDoObjectiveKo: '동작의 시작·중단·완결과 과거에 대한 후회를 정확히 해석하고 표현할 수 있다.',
    topicKo: '상과 후회',
  },
  'b12-u04': {
    titleKo: '근거에 기반한 추론',
    descriptionKo: '〜わけだ, 〜はずだ, 〜おかげで / 〜せいで를 활용해 근거와 결론의 인과를 연결합니다.',
    canDoObjectiveKo: '근거와 원인에 따른 자연스러운 결론과 평가를 표현할 수 있다.',
    topicKo: '원인과 근거',
  },
  'b12-u05': {
    titleKo: '전언과 인용의 구별',
    descriptionKo: '〜そうだ, 〜らしい, 〜と言われている를 사용해 보도된 주장과 화자 개인의 단정을 분리합니다.',
    canDoObjectiveKo: '전해 들은 주장이나 통념과 개인의 단정을 명확하게 구분할 수 있다.',
    topicKo: '정보 출처 귀속',
  },
  'b12-u06': {
    titleKo: '양보와 대조',
    descriptionKo: '〜のに, 〜にもかかわらず, 〜一方で로 기대에 어긋난 결과와 뚜렷한 양면성을 표현합니다.',
    canDoObjectiveKo: '예상 밖의 상황과 대조되는 두 측면을 정확하게 이해하고 연결할 수 있다.',
    topicKo: '대조와 양보',
  },
  'b12-u07': {
    titleKo: '명사화(の・こと)',
    descriptionKo: '지각, 평가, 격식 명제 등 문맥에 따라 절을 の로 명사화할지 こと로 명사화할지 정확히 가립니다.',
    canDoObjectiveKo: '추상적 활동과 명제를 の와 こと의 제약에 맞춰 정확하게 명사화할 수 있다.',
    topicKo: '추상 절 구조',
  },
  'b12-u08': {
    titleKo: '경향과 진행 중인 변화',
    descriptionKo: '〜がちだ, 〜つつある, 〜っぱなし로 반복되는 경향과 서서히 진행되는 변화를 묘사합니다.',
    canDoObjectiveKo: '반복 경향, 방치된 상태, 점진적으로 진행 중인 변화를 설명할 수 있다.',
    topicKo: '추세와 변화',
  },
  'b12-u09': {
    titleKo: '정도와 한정',
    descriptionKo: '〜ばかり, 〜だけ, 〜しか〜ない, 〜ほど를 대조해 범위와 화자의 주관적 강조를 정확히 전달합니다.',
    canDoObjectiveKo: '강도, 수량, 배타적 한정의 뉘앙스를 정밀하게 구별해 표현할 수 있다.',
    topicKo: '범위와 수량',
  },
  'b12-u10': {
    titleKo: '결정과 사회적 규정',
    descriptionKo: '개인의 결심(〜ことにした)과 외부 규정·조직 결정(〜ことになった / 〜ことになっている)을 대조합니다.',
    canDoObjectiveKo: '자발적 결정과 외부에서 정해진 규칙·합의를 문법적으로 구분할 수 있다.',
    topicKo: '규칙과 합의',
  },
  'b12-u11': {
    titleKo: '설득과 완곡한 반론',
    descriptionKo: '〜のではないか, 〜といっても, 〜わりに로 근거 있는 의견을 부드럽게 제시하고 이견을 완곡히 표현합니다.',
    canDoObjectiveKo: '자신의 입장을 설명하고 상대의 의견에 예의 바르게 반론할 수 있다.',
    topicKo: '토론과 반론',
  },
  'b12-u12': {
    titleKo: '자립적 의견 전개',
    descriptionKo: '예시(〜たとえば), 논제(〜について), 요약(〜つまり)을 연결해 여러 문장으로 된 의견을 구성합니다.',
    canDoObjectiveKo: '논리적 연결을 갖춘 자립적이고 완결된 의견을 구성할 수 있다.',
    topicKo: '응집된 담화',
  },

  // ==================== B2.1 (12) ====================
  'b21-u01': {
    titleKo: '한정과 부분 부정',
    descriptionKo: '〜わけではない, 〜とは限らない, 〜というわけではない로 성급한 일반화를 정밀하게 제한합니다.',
    canDoObjectiveKo: '과도한 일반화를 반박하고 조건부·부분 부정 결론을 정확히 표현할 수 있다.',
    topicKo: '정밀한 논리',
  },
  'b21-u02': {
    titleKo: '불가피성과 제약',
    descriptionKo: '〜ざるを得ない, 〜わけにはいかない, 〜ほかない로 피할 수 없는 의무와 도덕적·사회적 제약을 표현합니다.',
    canDoObjectiveKo: '불가피한 상황, 사회적 제약, 유일한 선택지를 구별해 표현할 수 있다.',
    topicKo: '제약과 불가피성',
  },
  'b21-u03': {
    titleKo: '복합 양태',
    descriptionKo: '〜おそれがある, 〜に相違ない, 〜かねない로 위험성, 강한 확신, 부정적 가능성을 평가합니다.',
    canDoObjectiveKo: '주장의 강도와 위험 예측의 근거를 정밀하게 해석하고 전달할 수 있다.',
    topicKo: '위험과 확신',
  },
  'b21-u04': {
    titleKo: '고급 조건 구문',
    descriptionKo: '〜さえ〜ば, 〜としたら, 〜ない限り로 엄격한 전제 조건과 가정 시나리오를 구성합니다.',
    canDoObjectiveKo: '가정적 조건, 최소 필요조건, 범위 한계를 논리적으로 설명할 수 있다.',
    topicKo: '가정적 추론',
  },
  'b21-u05': {
    titleKo: '양보와 전제의 부정',
    descriptionKo: '〜ものの, 〜とはいえ, 〜くせに를 사용해 사실을 인정하면서도 예상된 결론을 뒤집습니다.',
    canDoObjectiveKo: '반론과 기대 전제의 부정이 담긴 논지를 정확하게 해석할 수 있다.',
    topicKo: '반론과 양보',
  },
  'b21-u06': {
    titleKo: '인과 관계와 배경',
    descriptionKo: '〜ことから, 〜に伴い, 〜あまり로 격식 있는 근거, 동반 변화, 과도한 감정의 결과를 명시합니다.',
    canDoObjectiveKo: '공식적 인과 구조와 복합적인 연쇄 배경을 이해하고 구성할 수 있다.',
    topicKo: '인과성',
  },
  'b21-u07': {
    titleKo: '범위 확장과 강조',
    descriptionKo: '〜に限らず, 〜ばかりか, 〜どころか로 적용 범위를 설득력 있게 넓히거나 대조를 강조합니다.',
    canDoObjectiveKo: '강조와 범위 확장, 기대와 정반대되는 상황을 정확히 해석할 수 있다.',
    topicKo: '범위와 척도',
  },
  'b21-u08': {
    titleKo: '비교와 비판적 평가',
    descriptionKo: '〜に比べると, 〜に反して, 〜甲斐がある로 기대 대비 성과와 노력의 가치를 평가합니다.',
    canDoObjectiveKo: '대안의 장단점과 예상에 어긋난 결과를 균형 있게 평가할 수 있다.',
    topicKo: '비판적 평가',
  },
  'b21-u09': {
    titleKo: '간접 화법과 배려 표현',
    descriptionKo: '〜かねる, 〜とは言えない, 완충 표현으로 행간의 의도를 읽고 완곡하게 거절·유보합니다.',
    canDoObjectiveKo: '간접적 의도를 파악하고 상대의 체면을 지키며 이견이나 거절을 표현할 수 있다.',
    topicKo: '화용과 배려',
  },
  'b21-u10': {
    titleKo: '문체와 대인 뉘앙스',
    descriptionKo: '〜ものだ, 〜ことだ와 사회적 거리감에 맞는 어조 조절로 대인 관계에 알맞은 표현을 선택합니다.',
    canDoObjectiveKo: '상대와의 사회적 관계에 맞춰 표현의 격식과 뉘앙스를 조절할 수 있다.',
    topicKo: '사회적 문체',
  },
  'b21-u11': {
    titleKo: '복잡한 명사 수식',
    descriptionKo: '〜における, 〜に関する, 〜をめぐる를 활용해 정보 밀도가 높은 기사·학술 문장을 분석합니다.',
    canDoObjectiveKo: '긴 연체수식이 포함된 고밀도 문장의 핵심 구조를 정확히 파악할 수 있다.',
    topicKo: '고밀도 문장 독해',
  },
  'b21-u12': {
    titleKo: '체계적 논증 구성',
    descriptionKo: '〜を踏まえて, 〜観点から, 〜という点では를 사용해 다단계 논증을 구조화합니다.',
    canDoObjectiveKo: '근거와 관점을 명시하며 체계적인 논증을 전개하고 평가할 수 있다.',
    topicKo: '논증 구성',
  },

  // ==================== B2.2 (12) ====================
  'b22-u01': {
    titleKo: '존경어 체계',
    descriptionKo: '특수 존경어(いらっしゃる・おっしゃる・ご覧になる)와 생산적 패턴(お〜になる / 〜られる)을 숙달합니다.',
    canDoObjectiveKo: '상대방이나 윗사람의 행동을 높이는 존경어 표현을 정확히 이해하고 구사할 수 있다.',
    topicKo: '경어 — 존경어',
  },
  'b22-u02': {
    titleKo: '겸양어와 정중어',
    descriptionKo: '겸양어Ⅰ(お〜する・伺う・拝見する)과 정중어·겸양어Ⅱ(参る・申す・いたす・存じる)를 구별합니다.',
    canDoObjectiveKo: '자신이나 소속 집단의 행동을 대상과 청자에 맞게 낮추어 표현할 수 있다.',
    topicKo: '경어 — 겸양어',
  },
  'b22-u03': {
    titleKo: '비즈니스 의뢰와 서신',
    descriptionKo: '전문 일본어 이메일, 정중한 요청(〜ていただけますでしょうか), 양해 구문(〜させていただく)을 익힙니다.',
    canDoObjectiveKo: '격식 있는 비즈니스 의뢰와 업무 이메일을 정확히 읽고 작성할 수 있다.',
    topicKo: '비즈니스 서신',
  },
  'b22-u04': {
    titleKo: '문어체와 구어체 전환',
    descriptionKo: '〜である, 〜において, 연용중지법을 사용해 일상 구어를 간결한 격식 문어체로 전환합니다.',
    canDoObjectiveKo: '구어 표현과 격식 있는 문어 표현 사이를 자연스럽게 바꾸어 쓸 수 있다.',
    topicKo: '문어체 문장',
  },
  'b22-u05': {
    titleKo: '추상적·전문적 정의',
    descriptionKo: '〜とは〜のことである, 〜に相当する, 〜を意味する로 개념과 기준을 명료하게 정의합니다.',
    canDoObjectiveKo: '추상적 개념과 전문적 정의가 담긴 설명문을 정확히 이해할 수 있다.',
    topicKo: '정의와 해설',
  },
  'b22-u06': {
    titleKo: '근거와 출처의 명시',
    descriptionKo: '〜に基づいて, 〜に応じて, 〜の結果として로 데이터, 연구, 기준을 정밀하게 인용합니다.',
    canDoObjectiveKo: '객관적 근거, 출처 귀속, 필자의 해석을 명확하게 구별할 수 있다.',
    topicKo: '연구와 근거',
  },
  'b22-u07': {
    titleKo: '단서 조항과 공식 조건',
    descriptionKo: '〜に際して, 〜を問わず, 〜次第로 규정, 예외 조항, 공식적 전제 조건을 해석합니다.',
    canDoObjectiveKo: '규정과 계약, 공지문의 공식 조건과 예외 단서를 정확히 파악할 수 있다.',
    topicKo: '규정과 조건',
  },
  'b22-u08': {
    titleKo: '격식 논리 상관과 전개',
    descriptionKo: '〜につれて, 〜にしたがって, 〜とともに로 비례적 변화와 복합 요인의 동반 추이를 설명합니다.',
    canDoObjectiveKo: '점진적 변화, 비례적 상관관계, 복합 전개를 논리적으로 서술할 수 있다.',
    topicKo: '논리적 전개',
  },
  'b22-u09': {
    titleKo: '다각적 시점과 쟁점',
    descriptionKo: '〜をめぐって, 〜半面, 〜という見方もある로 상반된 관점을 중립적으로 비교합니다.',
    canDoObjectiveKo: '사회적 쟁점을 둘러싼 상충하는 입장들을 균형 있게 비교할 수 있다.',
    topicKo: '사회 쟁점',
  },
  'b22-u10': {
    titleKo: '공식 정보의 요약',
    descriptionKo: '〜をはじめ, 〜を中心に, 要するに로 보고서와 브리핑의 핵심을 간결하게 정리합니다.',
    canDoObjectiveKo: '공식 보고서와 발표 자료의 핵심 요점을 정확하게 요약할 수 있다.',
    topicKo: '보고와 브리핑',
  },
  'b22-u11': {
    titleKo: '실무 문제 대응',
    descriptionKo: '〜につきまして, 〜致しかねます, 〜を機に로 지연, 사과, 대안 제시 등 실무 현안을 외교적으로 처리합니다.',
    canDoObjectiveKo: '업무상 차질과 고객 문의에 격식과 책임을 갖추어 적절히 대응할 수 있다.',
    topicKo: '직장 실무 해결',
  },
  'b22-u12': {
    titleKo: '근거 있는 공식 견해',
    descriptionKo: '〜にほかならない, 〜が求められる, 〜べきである로 근거에 기반한 설득력 있는 공식 제안을 구성합니다.',
    canDoObjectiveKo: '객관적 근거에 바탕을 둔 일관된 공식 입장과 제안서를 제시할 수 있다.',
    topicKo: '공식 제안',
  },

  // ==================== C1.1 (10) ====================
  'c11-u01': {
    titleKo: '고급 한정과 수사적 강조',
    descriptionKo: '〜のみならず, 〜にとどまらず, 〜いかんによらず로 격식 있는 범위 확장과 단호한 경계를 해석합니다.',
    canDoObjectiveKo: '확장된 적용 범위와 수사적 강조가 담긴 고급 논설을 정확히 해석할 수 있다.',
    topicKo: '수사적 범위',
  },
  'c11-u02': {
    titleKo: '고급 양보 구문',
    descriptionKo: '〜たところで, 〜であれ〜であれ, 〜といえども 등 높은 격식의 양보와 한정 구문을 분석합니다.',
    canDoObjectiveKo: '복합적인 양보와 전제 제한의 미묘한 논리적 효과를 파악할 수 있다.',
    topicKo: '복합 양보',
  },
  'c11-u03': {
    titleKo: '암묵적 전제와 함의',
    descriptionKo: '〜ものなら, 〜とあれば, 〜あっての를 통해 문면에 드러나지 않은 조건과 극적 함의를 포착합니다.',
    canDoObjectiveKo: '명시되지 않은 전제와 필자의 암묵적 의도를 정확히 짚어낼 수 있다.',
    topicKo: '화용적 추론',
  },
  'c11-u04': {
    titleKo: '생략과 지시어 조응',
    descriptionKo: '생략된 주어, 담화 지시어(それゆえ・同氏・前者), 문단 간 응집 연쇄를 정밀하게 추적합니다.',
    canDoObjectiveKo: '생략된 참여자와 문단 간 지시 조응 관계를 오류 없이 복원할 수 있다.',
    topicKo: '담화 응집성',
  },
  'c11-u05': {
    titleKo: '섬세한 양태와 평가 태도',
    descriptionKo: '〜きらいがある, 〜に堪えない, 〜まじき 등 미묘한 인식·윤리적 태도 표현을 해석합니다.',
    canDoObjectiveKo: '필자의 절제된 비판, 감개, 규범적 태도를 문법 표지에서 읽어낼 수 있다.',
    topicKo: '입장과 평가',
  },
  'c11-u06': {
    titleKo: '수사적 전개와 점층 강조',
    descriptionKo: '〜に至っては, 〜はもとより, 〜をおいてほかにない로 논지의 점층과 극치 강조를 분석합니다.',
    canDoObjectiveKo: '수사적 배열과 점층적 강조가 논증에 미치는 효과를 해석할 수 있다.',
    topicKo: '수사 구조',
  },
  'c11-u07': {
    titleKo: '문체 차이와 고전계 표현',
    descriptionKo: '사설과 평론에 쓰이는 고전 유래 격식 표현(〜べからず, 〜がたい, 〜ずにはおかない)을 해독합니다.',
    canDoObjectiveKo: '격식체와 문어·고전계 문법이 만들어 내는 문체적 울림을 인식할 수 있다.',
    topicKo: '문체론',
  },
  'c11-u08': {
    titleKo: '고급 공적·논설 문장',
    descriptionKo: '〜に照らして, 〜をもって, 〜に先立ち를 포함한 정책·법령·제도 문서를 정밀하게 독해합니다.',
    canDoObjectiveKo: '정보 밀도가 높은 공공·제도 문서의 정확한 요건과 효력을 해석할 수 있다.',
    topicKo: '제도·공적 산문',
  },
  'c11-u09': {
    titleKo: '문학적 시점과 비유',
    descriptionKo: '〜かのように, 〜めく, 자유간접화법을 통해 서사 초점화, 감각 이미지, 비유의 결을 분석합니다.',
    canDoObjectiveKo: '문학 텍스트의 서사 시점과 함축적 비유 의미를 깊이 있게 해석할 수 있다.',
    topicKo: '문학과 서사',
  },
  'c11-u10': {
    titleKo: '복합 논증의 비판적 독해',
    descriptionKo: '〜とは言えなくもない, 〜に過ぎない를 단서로 장문 사설과 학술 글의 논거와 편향을 검증합니다.',
    canDoObjectiveKo: '텍스트의 근거를 바탕으로 주장의 타당성과 논리적 한계를 비판적으로 평가할 수 있다.',
    topicKo: '비판적 독해',
  },

  // ==================== C1.2 (10) ====================
  'c12-u01': {
    titleKo: '고급 논증 구조 설계',
    descriptionKo: '〜に鑑み, 〜を前提とすれば, 〜帰結に至る를 활용해 탄탄한 논지와 반박 구조를 세웁니다.',
    canDoObjectiveKo: '명확한 논리 전개와 전제 설정을 갖춘 다층적 격식 논증을 구성할 수 있다.',
    topicKo: '고급 논증',
  },
  'c12-u02': {
    titleKo: '복수 시점의 통합',
    descriptionKo: '〜と相まって, 〜一方で, 〜を軸に로 상반된 관점과 다양한 자료를 하나의 논지로 통합합니다.',
    canDoObjectiveKo: '복수의 출처와 경합하는 논점을 종합해 균형 잡힌 결론을 도출할 수 있다.',
    topicKo: '시점 통합',
  },
  'c12-u03': {
    titleKo: '정교한 평가와 비평',
    descriptionKo: '〜に値する, 〜の極み, 〜は否めない로 균형 잡힌 찬사, 유보, 비판을 정밀하게 전달합니다.',
    canDoObjectiveKo: '작품, 정책, 사상에 대해 단서와 근거를 갖춘 정교한 비평을 전개할 수 있다.',
    topicKo: '정교한 비평',
  },
  'c12-u04': {
    titleKo: '학술 담화와 논문 표현',
    descriptionKo: '〜を示唆する, 〜に依拠する, 〜と位置づけられる로 연구 문제 제기, 방법론, 결과를 다룹니다.',
    canDoObjectiveKo: '학술 초록, 선행 연구 검토, 연구 결과 서술을 정확히 읽고 작성할 수 있다.',
    topicKo: '학술 일본어',
  },
  'c12-u05': {
    titleKo: '고급 실무와 협상 담화',
    descriptionKo: '〜を皮切りに, 〜を余儀なくされる, 〜に越したことはない로 경영 브리핑과 전략 협상을 수행합니다.',
    canDoObjectiveKo: '중요도가 높은 실무·제도 현장에서 전략적이고 설득력 있게 소통할 수 있다.',
    topicKo: '임원·실무 담화',
  },
  'c12-u06': {
    titleKo: '설득력 있는 공적 발신',
    descriptionKo: '〜なくして〜ない, 〜こそ, 〜てやまない로 명료한 논지, 양보, 호소를 조화롭게 결합합니다.',
    canDoObjectiveKo: '청중에 맞춰 설득력 있는 연설과 논평을 격조 있게 구성할 수 있다.',
    topicKo: '설득과 발신',
  },
  'c12-u07': {
    titleKo: '문예적 문체와 여운',
    descriptionKo: '〜かのごとく, 〜と言わんばかりに, 절제와 여백을 통해 수필과 현대 소설의 미의식을 음미합니다.',
    canDoObjectiveKo: '시적 절제, 계절감, 의도된 모호함이 지닌 문학적 여운을 해석할 수 있다.',
    topicKo: '문학 감상',
  },
  'c12-u08': {
    titleKo: '고급 문체·경어 전환',
    descriptionKo: '동료 간 구어, 정중한 협의, 격식 보고서, 높은 경어 사이를 상황에 따라 유연하게 전환합니다.',
    canDoObjectiveKo: '동일한 메시지를 네 가지 사회적 문체로 자연스럽고 정확하게 바꾸어 표현할 수 있다.',
    topicKo: '문체 숙달',
  },
  'c12-u09': {
    titleKo: '요약과 문화 간 매개',
    descriptionKo: '〜を要約すると, 〜という趣旨である로 장문 기사와 논의를 명료하게 압축하고 문화적 맥락을 매개합니다.',
    canDoObjectiveKo: '복잡한 다출처 일본어 정보를 핵심 손실 없이 요약하고 원활하게 매개할 수 있다.',
    topicKo: '매개와 종합',
  },
  'c12-u10': {
    titleKo: '종합 담화 통합 · 수료 연습',
    descriptionKo: '문법 정밀성, 독해 분석, 청해 뉘앙스, 자립적 표현을 전 영역에서 하나로 통합합니다.',
    canDoObjectiveKo: '다양한 장르의 실제 고급 일본어 담화를 독립적이고 주체적으로 운용할 수 있다.',
    topicKo: '종합 수료 통합',
  },
};

export function localizeCourse(course: CourseMetadata, lang: UiLanguage): CourseMetadata {
  if (lang === 'en') {
    return {
      ...course,
      title: course.title,
      objective: course.objective,
      prerequisites: course.prerequisites,
    };
  }
  if (lang === 'de') {
    const de = COURSE_GERMAN_OVERLAY[course.level];
    const missing = 'Deutsche Kursbeschreibung wird geladen…';
    return {
      ...course,
      title: de?.titleDe ?? course.level,
      objective: de?.objectiveDe ?? missing,
      prerequisites: de?.prerequisitesDe ?? missing,
    };
  }
  const ov = COURSE_KOREAN_OVERLAY[course.level];
  const missingKo = '한국어 코스 설명을 불러오는 중입니다…';
  return {
    ...course,
    title: ov?.titleKo ?? course.level,
    objective: ov?.objectiveKo ?? missingKo,
    prerequisites: ov?.prerequisitesKo ?? missingKo,
  };
}

export function localizeUnit(unit: CurriculumUnit, lang: UiLanguage): CurriculumUnit {
  if (lang === 'en') {
    return {
      ...unit,
      title: unit.title,
      description: unit.description,
      canDoObjective: unit.canDoObjective,
      topic: unit.topic,
    };
  }
  if (lang === 'de') {
    const de = UNIT_GERMAN_OVERLAY[unit.id];
    const missing = 'Deutsche Lektionsbeschreibung wird geladen…';
    return {
      ...unit,
      title: de?.titleDe ?? `${unit.level} · ${unit.unitNumber}`,
      description: de?.descriptionDe ?? missing,
      canDoObjective: de?.canDoObjectiveDe ?? missing,
      topic: de?.topicDe ?? unit.level,
      grammarFocus: unit.grammarFocus.map((g) => localizeGrammarTag(g, 'de')),
    };
  }
  const ov = UNIT_KOREAN_OVERLAY[unit.id];
  const missingKo = '한국어 단원 설명을 불러오는 중입니다…';
  return {
    ...unit,
    title: ov?.titleKo ?? `${unit.level} · ${unit.unitNumber}`,
    description: ov?.descriptionKo ?? missingKo,
    canDoObjective: ov?.canDoObjectiveKo ?? missingKo,
    topic: ov?.topicKo ?? unit.level,
    grammarFocus: unit.grammarFocus.map((g) => localizeGrammarTag(g, 'ko')),
  };
}
