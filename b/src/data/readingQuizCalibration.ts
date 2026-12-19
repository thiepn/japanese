import type { ReadingQuestion } from './readings';

/**
 * Bunshō 3.1 — Semantically Safe Reading Comprehension Calibration & Advanced B2–C1 Discourse Additions
 *
 * CRITICAL 3.1 CORRECTION (Part XII §81–§88):
 * - REMOVED all unverified meaning-changing automatic regex clause truncation (`tailPatterns`,
 *   `secondarySplits`) that previously stripped clauses introduced by `and`, `because`, `despite`,
 *   `before`, `after`, `with`, `rather than`, `in order to`, `even if`, etc.
 * - Preserves full original semantic propositions for every non-overridden reading question.
 * - Retains ONLY safe removal of parenthetical Japanese answer-giveaway glosses (e.g., `(会社員)`)
 *   while keeping Japanese citations inside `explanation`.
 * - Adds persisted, reviewed bilingual overrides (`CURATED_READING_QUESTION_OVERRIDES`) with
 *   explicit `revisionReason` and Japanese-language prompt support (`questionJa`) for advanced items.
 * - Adds substantive B2–C1 discourse/stance/concession/inference questions (`ADVANCED_READING_DISCOURSE_QUESTIONS`)
 *   so all 125 B2–C1 passages have >= 2 substantive comprehension items.
 */

export interface CalibratedReadingQuestion {
  optionsEn: string[];
  optionsKo?: string[];
  questionEn?: string;
  questionKo?: string;
  questionJa?: string;
  revisionReason?: string;
}

export interface AdvancedDiscourseQuestionAddition {
  readingId: string;
  id: string;
  discourseSkill: 'author_stance' | 'concession' | 'inference' | 'rhetorical_purpose' | 'evidence' | 'qualification';
  evidenceBlockIndices: number[];
  questionJa: string;
  questionEn: string;
  questionKo: string;
  optionsEn: string[];
  optionsKo: string[];
  correctIndex: number;
  explanationEn: string;
  explanationKo: string;
}

/**
 * Persisted, reviewed bilingual overrides for high-value reading questions where original
 * distractors were shallow or imbalanced. Preserves exact option counts and logical `correctIndex`.
 */
export const CURATED_READING_QUESTION_OVERRIDES: Record<string, CalibratedReadingQuestion> = {
  'read-b21-01-q1': {
    questionJa: '本文によると、観光の急増によって地域の生活にどのような影響が出ているか。',
    optionsEn: [
      'Commuter buses have become severely overcrowded for local residents',
      'Local museums permanently closed their galleries to outside visitors',
      'Residential housing prices dropped sharply across historic districts',
    ],
    optionsKo: [
      '주민 통근 버스가 극심하게 혼잡해졌다',
      '지역 박물관과 미술관이 영구 휴관에 들어갔다',
      '구도심 전역의 주택 가격이 급격히 하락했다',
    ],
    revisionReason: 'Balanced misconception distractors while preserving exact passage meaning.',
  },
  'read-b21-01-q2': {
    questionJa: '筆者が持続可能な観光のために必要だと述べていることは何か。',
    optionsEn: [
      'Restricting all non-resident visitors during peak travel seasons',
      'Building mutual respect between residents and visitors',
      'Widening historic alleys into multi-lane arterial roads',
    ],
    optionsKo: [
      '성수기 동안 외부 관광객의 출입을 전면 제한하는 조치',
      '주민과 방문객 사이의 상호 존중을 바탕으로 한 공존 체계',
      '전통 골목길을 다차선 간선도로로 대폭 확장하는 계획',
    ],
    revisionReason: 'Plausible policy misconception distractors aligned in EN and KO.',
  },
  'read-b21-02-q1': {
    questionJa: '行政手続きの完全オンライン化に伴い、筆者が懸念している点は何か。',
    optionsEn: [
      'Municipal server maintenance expenses would immediately double',
      'Older residents could be left without essential public support',
      'Younger applicants would stop using online municipal forms',
    ],
    optionsKo: [
      '시청 서버 유지·관리 비용이 단기간에 두 배로 급증할 위험',
      '고령 주민들이 필요한 행정 지원에서 소외될 위험',
      '젊은 세대가 온라인 행정 신청을 전면 중단할 위험',
    ],
    revisionReason: 'Preserved complete concern about older residents losing essential support.',
  },
  'read-b21-02-q2': {
    questionJa: '対面窓口の継続的な支援対象として筆者が想定しているのは誰か。',
    optionsEn: [
      'Only registered senior residents aged seventy-five and older',
      'Any citizen who feels uneasy using digital systems',
      'Only full-time municipal office counter employees',
    ],
    optionsKo: [
      '만 75세 이상으로 등록된 고령 지역 주민만',
      '디지털 시스템 조작에 불안을 느끼는 모든 시민',
      '시청 창구에서 근무하는 정규 행정 직원만',
    ],
    revisionReason: 'Distinguishes universal accessibility from age-restricted misconception.',
  },
  'read-b21-03-q1': {
    questionJa: '弟子が地味な繰り返しの意味を実感したのはどのような瞬間だったか。',
    optionsEn: [
      'When he sold his first handmade bowl through an online gallery',
      'When his master praised the calm luster of his third-year work',
      'When he finished studying every chapter of a lacquerware manual',
    ],
    optionsKo: [
      '온라인 갤러리에서 첫 수제 그릇을 판매했을 때',
      '스승이 3년 차 작품의 차분한 광택을 칭찬했을 때',
      '칠기 전문 교본의 모든 장을 끝까지 독파했을 때',
    ],
    revisionReason: 'Grounded in block 2 appraisal by master (三年目にしては落ち着いた艶).',
  },
  'read-b22-01-q1': {
    questionJa: '不具合の発生を受けて、同社が具体的に約束している対応は何か。',
    optionsEn: [
      'Suspending all digital client services until the end of the fiscal year',
      'Overhauling its monitoring framework based on the root-cause findings and submitting a detailed report promptly',
      'Transferring system administration permanently to an outside vendor without review',
    ],
    optionsKo: [
      '회계연도 말까지 모든 고객용 디지털 서비스를 전면 중단하는 것',
      '원인 조사 결과를 바탕으로 감시 체계를 근본적으로 재검토하고 상세 보고서를 신속히 제출하는 것',
      '검토 없이 시스템 운영 전체를 외부 업체에 영구 위탁하는 것',
    ],
    revisionReason: 'Restored complete dual commitment from blocks 2–3 previously truncated in 3.0.',
  },
  'read-b22-02-q1': {
    questionJa: '木造図書館の開館から一年後、利用統計によって確認された波及効果は何か。',
    optionsEn: [
      'Annual building maintenance expenditures fell to zero within twelve months',
      'Pedestrian traffic in the surrounding shopping district increased significantly',
      'Traditional book lending volumes declined as visitors used only meeting rooms',
    ],
    optionsKo: [
      '연간 건물 유지 관리 비용이 1년 만에 완전히 사라졌다',
      '주변 상점가의 보행자 수가 크게 증가한 것이 확인되었다',
      '회의실 이용만 늘고 전통적인 도서 대출 건수는 감소했다',
    ],
    revisionReason: 'Restored complete secondary effect from block 1 previously truncated to "Pedestrian numbers".',
  },
  'read-b22-03-q1': {
    questionJa: '佐藤部長は、地域の本当の課題を把握するために何が不可欠だと述べているか。',
    optionsEn: [
      'Actually walking the area and listening directly to local residents',
      'Drafting short-term numerical targets before visiting the community',
      'Outsourcing community interviews exclusively to metropolitan consultants',
    ],
    optionsKo: [
      '실제로 현지를 걸으며 지역 주민들의 이야기를 직접 듣는 것',
      '지역을 방문하기 전에 단기 수치 목표부터 먼저 확정하는 것',
      '주민 면담을 전적으로 대도시 외부 컨설턴트에게 위탁하는 것',
    ],
    revisionReason: 'Fixed index-0 alignment with passage correctIndex=0 while preserving complete condition.',
  },
  'read-b22-b24-01-q1': {
    questionJa: '指揮者の到着当日のスケジュールとして最も適切なものはどれか。',
    optionsEn: [
      'Heading straight to the concert hall for a morning rehearsal',
      'Resting at the hotel before arriving at the hall in the evening',
      'Attending a formal municipal welcome banquet at city hall',
    ],
    optionsKo: [
      '공항에서 곧장 콘서트홀로 이동해 오전 리허설을 진행하는 일정',
      '호텔에서 휴식한 뒤 저녁 무렵 콘서트홀로 도착하는 일정',
      '시청에서 열리는 공식 환영 만찬에 먼저 참석하는 일정',
    ],
    revisionReason: 'Balanced schedule options matching formal correspondence.',
  },
  'read-b22-b24-01-q2': {
    optionsEn: [
      'Chilled iced coffee alongside imported sparkling cider',
      'Room-temperature water and local sencha green tea',
      'A selection of European herbal infusions served hot',
    ],
    optionsKo: [
      '차갑게 식힌 아이스커피와 수입 탄산 사이다',
      '상온의 물과 지역 찻집의 센차 녹차',
      '유럽에서 공수한 따뜻한 허브티 모음',
    ],
    revisionReason: 'Preserved exact hospitality preference with parallel distractors.',
  },
  'read-b22-b24-01-q3': {
    optionsEn: [
      'Notify the director upon arrival to greet him before rehearsal',
      'Start the orchestra rehearsal immediately without waiting for him',
      'Arrange an unscheduled press conference in the main lobby',
    ],
    optionsKo: [
      '도착 즉시 알려 주어 리허설 전 인사를 나눌 수 있게 하는 것',
      '지휘자를 기다리지 않고 오케스트라 리허설을 먼저 시작하는 것',
      '메인 로비에서 예정에 없던 기자회견을 급히 마련하는 것',
    ],
    revisionReason: 'Clarified formal workplace request with plausible procedural distractors.',
  },
  'read-c11-01-q1': {
    questionJa: '本文の冒頭で対比されている情景の組み合わせはどれか。',
    optionsEn: [
      'Glass high-rise towers set against centuries-old wooden temples',
      'Late-winter chill set against early plum blossoms',
      'Humid midsummer downpours contrasted with crisp autumn harvests',
    ],
    optionsKo: [
      '현대식 고층 빌딩과 수백 년 된 전통 목조 사찰의 대비',
      '매서운 늦겨울 추위와 일찍 핀 매화 봉오리의 대비',
      '습한 한여름 장맛비와 청명한 가을 수확기의 대비',
    ],
    revisionReason: 'Captures literary seasonal imagery accurately.',
  },
  'read-c11-01-q2': {
    optionsEn: [
      'It makes hurried passersby pause and look',
      'It urges busy commuters to walk faster toward the station',
      'It blends into the streetscape and goes completely unnoticed',
    ],
    optionsKo: [
      '바쁘게 지나가는 행인들의 발걸음을 저절로 멈추게 한다',
      '출근길 통근객들이 역을 향해 더 서둘러 걷도록 재촉한다',
      '주변 거리 풍경에 묻혀 사람들의 시선을 전혀 끌지 못한다',
    ],
    revisionReason: 'Preserves literary nuance cleanly.',
  },
  'read-c11-02-q1': {
    questionJa: '筆者が辞書の訳語の機械的な置き換えでは不十分だと論じる理由は何か。',
    optionsEn: [
      'Because bilingual dictionaries contain far too few specialized entries',
      'Because it fails to convey the original resonance and interpersonal distance',
      'Because modern readers strongly prefer abbreviated summary texts',
    ],
    optionsKo: [
      '이중언어 사전에 전문 분야 표제어가 지나치게 적기 때문에',
      '원문의 여운과 인물 간 거리감을 제대로 전하지 못하기 때문에',
      '현대 독자들이 원문보다 짧게 축약된 요약문을 선호하기 때문에',
    ],
    revisionReason: 'Preserves exact C1.1 translation theory argument.',
  },
  'read-c11-03-q1': {
    questionJa: '百年の歳月に耐える木組みを組むために、熟練の宮大工であっても見誤ってはならないものは何か。',
    optionsEn: [
      'The natural grain tendencies and humidity of the timber',
      'The market price of imported metal fasteners and decorative lacquer',
      'The exact height of surrounding modern stone foundations',
    ],
    optionsKo: [
      '목재 고유의 결과 습도 특성',
      '수입 금속 못과 장식용 옻칠의 시장 시세',
      '주변 현대식 석조 기초의 정확한 높이',
    ],
    revisionReason: 'Fixed index-0 alignment with passage correctIndex=0 while preserving grain and humidity requirement.',
  },
  'read-c12-01-q1': {
    questionJa: '地域の伝統工芸が直面している二重の課題として本文で挙げられているものは何か。',
    optionsEn: [
      'Frequent regional power outages and strict municipal water rationing',
      'A shortage of successors paired with rising material costs',
      'Excessive government subsidies distorting traditional market pricing',
    ],
    optionsKo: [
      '빈번한 지역 정전과 엄격한 지자체 용수 배급 제한',
      '후계자 부족과 원자재 가격 상승의 이중고',
      '전통 시장 가격을 왜곡하는 과도한 정부 보조금 정책',
    ],
    revisionReason: 'Balanced options capturing both economic and demographic pressures.',
  },
  'read-c12-01-q2': {
    optionsEn: [
      'Cross-regional collaboration and direct global outreach',
      'Replacing handcraft techniques completely with automated factory lines',
      'Relocating every regional craft workshop permanently to central Tokyo',
    ],
    optionsKo: [
      '지역을 넘나드는 협업과 해외 시장으로의 직접 발신',
      '수작업 전통 기법을 자동화 공장 생산 라인으로 전면 교체하는 움직임',
      '지방의 모든 공방을 도쿄 도심으로 영구 이전하려는 움직임',
    ],
    revisionReason: 'Accurate preservation of craft revitalization strategy.',
  },
  'read-c12-02-q1': {
    questionJa: '筆者が現代の組織の傾向として指摘している問題点は何か。',
    optionsEn: [
      'Scheduling too many unstructured team lunches during business hours',
      'Neglecting dialogue with dissenting voices in pursuit of rapid decision-making',
      'Refusing to adopt modern digital communication tools across teams',
    ],
    optionsKo: [
      '업무 시간 중에 비공식 팀 오찬을 지나치게 자주 잡는 경향',
      '신속한 의사결정을 과도하게 중시해 이견과의 대화를 경시하는 경향',
      '조직 전반에서 최신 디지털 협업 도구 도입을 거부하는 경향',
    ],
    revisionReason: 'Preserves full causal link between rapid decision-making and neglected dissent.',
  },
  'read-b21-b24-01-q1': {
    questionJa: '本文によると、在宅勤務に疲れを感じる働き手がいるのはなぜか。',
    optionsEn: [
      'Companies require remote employees to purchase expensive enterprise servers',
      'Not everyone has a dedicated work room and keeping focus amid household noise is draining',
      'Remote workers face automatic salary reductions on days spent at home',
    ],
    optionsKo: [
      '회사가 재택근무자에게 고가의 업무용 서버 구매를 강제하기 때문에',
      '업무 전용 공간을 확보하지 못한 경우 가족의 생활 소음 속에서 집중을 유지하기 힘들기 때문에',
      '재택근무를 하는 날에는 급여가 자동으로 삭감되기 때문에',
    ],
    revisionReason: 'Restored complete two-part reason from block 1 previously truncated by unsafe regex.',
  },
  'read-b21-b24-01-q2': {
    questionJa: '新入社員がオンラインでのコミュニケーションについて感じている難しさは何か。',
    optionsEn: [
      'Video calls are prohibited for junior staff during their first year',
      'Asking small, casual questions feels harder through a screen even though consultation is possible',
      'Supervisors insist on receiving formal paper letters for every question',
    ],
    optionsKo: [
      '신입 사원은 입사 첫해에 화상 회의 사용이 금지되어 있다',
      '화면 너머로 상의 자체가 불가능한 것은 아니지만 사소한 의문을 편하게 묻기 어렵다',
      '상사들이 모든 질문에 대해 정식 서면 보고서 제출을 요구한다',
    ],
    revisionReason: 'Restored concessive clause (even though consultation is possible) previously truncated.',
  },
  'read-b21-b24-01-q3': {
    questionJa: '筆者が結論として提唱している働き方のあり方はどれか。',
    optionsEn: [
      'Requiring full-time office attendance across every team to enforce unity',
      'Mandating remote work uniformly for every department regardless of role',
      'Preserving room to choose according to task nature and individual circumstances',
    ],
    optionsKo: [
      '결속력을 위해 모든 팀에 전면 출근을 일률적으로 의무화하는 방식',
      '직무와 무관하게 전 부서에 재택근무를 일률적으로 강제하는 방식',
      '업무 성격과 개인 상황에 따라 선택할 수 있는 여지를 남기는 방식',
    ],
    revisionReason: 'Restored complete qualifying criteria previously truncated to "Allowing choice".',
  },
  'read-b21-ex01-q1': {
    questionJa: '語学学習において「量より質」を論じる筆者の立場として最も適切なものはどれか。',
    optionsEn: [
      'Yes — raw study volume carries virtually no measurable value',
      'No — volume still matters, though contextual quality is decisive',
      'Yes — only timed formal examinations produce genuine retention',
    ],
    optionsKo: [
      '예 — 단순 학습량은 실질적 가치가 거의 없다고 본다',
      '아니오 — 양도 의미가 있으나 문맥의 질이 결정적이라고 본다',
      '예 — 제한 시간 내 공식 시험만이 진짜 기억을 만든다고 본다',
    ],
    revisionReason: 'Preserves balanced B2 partial negation nuance.',
  },
  'read-b21-ex01-q2': {
    questionJa: '本文中の二重否定表現が伝えているニュアンスはどれか。',
    optionsEn: [
      'Complete impossibility under ordinary study conditions',
      'Cautious partial affirmation that memorization is possible though suboptimal',
      'Strong endorsement of rote vocabulary memorization lists',
    ],
    optionsKo: [
      '일반적인 학습 조건에서는 완전히 불가능하다는 단정',
      '최적은 아니어도 암기가 불가능하지는 않다는 신중한 부분 긍정',
      '단어장 위주의 기계적 암기를 강하게 권장하는 표현',
    ],
    revisionReason: 'Tests discourse modality nuance directly.',
  },
  'read-b21-ex02-q1': {
    optionsEn: [
      'Advance ticket reservations fell below the break-even threshold',
      'An approaching major typhoon made audience safety non-negotiable',
      'Several guest musicians missed their connecting flights to the city',
    ],
    optionsKo: [
      '사전 예매 판매량이 손익분기점에 크게 못 미쳤기 때문에',
      '대형 태풍 접근으로 관객 안전을 최우선으로 고려해야 했기 때문에',
      '초청 연주자 다수가 연결 항공편을 놓쳐 도착하지 못했기 때문에',
    ],
    revisionReason: 'Balanced formal notice comprehension.',
  },
  'read-b21-ex02-q2': {
    optionsEn: [
      'Later this afternoon via an immediate ticket-office bulletin',
      'As soon as venue schedule coordination is finalized',
      'Early next year once the seasonal concert calendar resets',
    ],
    optionsKo: [
      '오늘 오후 중 예매처 긴급 공지를 통해 즉시 발표한다',
      '공연장 일정 조율이 마무리되는 대로 바로 발표한다',
      '내년 초 정기 공연 시즌 일정이 확정된 뒤 발표한다',
    ],
    revisionReason: 'Matches 次第 temporal condition precisely.',
  },
  'read-b21-ex03-q1': {
    optionsEn: [
      'They exempt commercial buildings from municipal property taxes',
      'They effectively lower rooftop and urban surface temperatures',
      'They require almost zero seasonal pruning or watering care',
    ],
    optionsKo: [
      '상업용 건물의 지방 재산세를 전액 면제해 주기 때문에',
      '옥상과 도심 표면 온도를 효과적으로 낮춰 주기 때문에',
      '계절별 가지치기나 급수 관리가 거의 필요 없기 때문에',
    ],
    revisionReason: 'Balanced urban ecology options.',
  },
  'read-b21-ex03-q2': {
    optionsEn: [
      'Energy efficiency and urban disaster resilience',
      'Expanded rooftop commuter parking capacity for tenants',
      'Higher commercial billboard advertising revenue for owners',
    ],
    optionsKo: [
      '에너지 절감과 도시 방재 역량 강화 측면',
      '입주자를 위한 옥상 통근 주차 공간 확대 측면',
      '건물주의 상업용 옥외 광고 수익 증대 측면',
    ],
    revisionReason: 'Matches dual policy framing cleanly.',
  },
  'read-b21-ex04-q1': {
    optionsEn: [
      'Outdated craft relics rarely suited to contemporary apartments',
      'Fresh, adaptable pieces suited to modern dining tables',
      'Fragile display artifacts preserved strictly inside museums',
    ],
    optionsKo: [
      '현대식 주거 공간에는 어울리지 않는 낡은 유물',
      '오히려 현대 식탁 위에서 신선하게 어우러지는 그릇',
      '박물관 진열장 안에서만 보존되는 취약한 전시품',
    ],
    revisionReason: 'Accurate cultural appraisal without giveaway phrasing.',
  },
  'read-b11-01-q1': {
    optionsEn: [
      'A typhoon is approaching tomorrow afternoon',
      'The client team is away on seasonal vacation',
      'The bilingual presentation slides remain incomplete',
    ],
    optionsKo: [
      '내일 오후에 태풍이 접근하고 있기 때문에',
      '거래처 담당 팀이 계절 휴가를 떠나 있기 때문에',
      '발표용 슬라이드 자료가 아직 완성되지 않았기 때문에',
    ],
    revisionReason: 'Clean workplace email comprehension.',
  },
  'read-b11-01-q2': {
    optionsEn: [
      'Canceling the joint project and refunding the budget',
      'Switching the meeting to an online video conference',
      'Driving to Osaka by highway instead of taking the train',
    ],
    optionsKo: [
      '공동 프로젝트를 전면 취소하고 예산을 정산하는 방안',
      '방문 일정을 온라인 화상 회의로 전환하는 방안',
      '기차 대신 고속도로로 직접 운전해 오사카로 이동하는 방안',
    ],
    revisionReason: 'Clean alternative proposal options.',
  },
  'read-b11-02-q1': {
    optionsEn: [
      'They attend fewer scheduled check-in meetings each week',
      'Work and rest blur together at home, extending screen hours',
      'Their residential broadband connection repeatedly drops out',
    ],
    optionsKo: [
      '주간 정기 회의 횟수가 지나치게 줄어들기 때문에',
      '집에서 업무와 휴식의 경계가 흐려져 화면 사용이 길어지기 때문에',
      '가정용 인터넷 회선이 자주 끊겨 업무가 지연되기 때문에',
    ],
    revisionReason: 'Preserves cause-effect accurately.',
  },
  'read-b11-02-q2': {
    optionsEn: [
      'Returning to the physical office five days every week',
      'Building a daily transition ritual such as a morning walk',
      'Drinking extra espresso during late-afternoon work blocks',
    ],
    optionsKo: [
      '주 5일 모두 회사 사무실 출근 체제로 전면 복귀하는 것',
      '아침 산책처럼 업무 전환을 돕는 개인 루틴을 만드는 것',
      '오후 늦은 업무 시간마다 진한 커피 섭취를 늘리는 것',
    ],
    revisionReason: 'Preserves lifestyle recommendation cleanly.',
  },
  'read-c12-b24-03-q3': {
    questionJa: '結論部分では、関係者の多様な視点をどのように統合しているか。',
    optionsEn: [
      'Through stewardship compacts combining local use of thinned wood and citizen-supported tending to serve livelihoods, safety, and culture together',
      'Through strict municipal enclosures restricting woodland entry so forest recovery proceeds entirely without logging, recreation, or local timber use',
      'Through commercial zoning reforms converting half of the surrounding mountain forest into residential blocks to fund regional infrastructure repairs',
    ],
    optionsKo: [
      '간벌재 지역 활용과 시민 참여 관리를 결합한 보전 협정으로 생계·안전·문화를 함께 살리는 방안',
      '산림 출입을 전면 통제하여 벌목·휴양·지역 목재 활용 없이 자연 회복만을 기다리는 엄격한 격리 방안',
      '인근 산림의 절반을 주거 단지로 용도 변경해 그 수익으로 지역 기반 시설 보수 예산을 충당하는 방안',
    ],
    revisionReason: 'Balanced plausible policy distractors eliminating +94-char length skew while preserving exact correct option.',
  },
  'read-c12-b24-11-q1': {
    questionJa: '主任技術者が、泉温は「絶対に」変わらないと断言するのを避けた理由は何か。',
    optionsEn: [
      'Because underground geology still holds uncertainties, making real-time shared monitoring and automatic throttling triggers more honest and reliable',
      'Because preliminary drilling had already lowered local hot-spring temperatures by several degrees during the initial test operation phase',
      'Because the engineering team had not yet reviewed the three-year hydrological monitoring report submitted by regional municipal researchers',
    ],
    optionsKo: [
      '지하 지질에는 불확실성이 남아 있어 실시간 공동 감시와 자동 출력 제어 기준을 제시하는 편이 정직하고 신뢰할 수 있기 때문에',
      '초기 시험 가동 단계의 시추 작업만으로 인근 온천수의 수온이 이미 수 도 이상 뚜렷하게 하락한 사실이 확인되었기 때문에',
      '기술팀이 지역 지자체 연구진이 제출한 3년 치 수문 관측 보고서의 핵심 자료를 아직 검토하지 못한 상태였기 때문에',
    ],
    revisionReason: 'Balanced technical distractors eliminating +91-char length skew.',
  },
  'read-c12-b24-04-q1': {
    questionJa: '多くの老舗家族経営店が、静かに廃業へと傾いていった背景は何か。',
    optionsEn: [
      'Because parents’ sense of duty to preserve the shop clashed with children’s desire to choose their own paths, leaving both sides unable to speak candidly',
      'Because municipal shopping-street associations revised bylaws to prohibit family-owned shops from transferring leases to relatives after retirement',
      'Because younger local customers completely stopped purchasing traditional handcrafted goods in favor of imported discount chain merchandise',
    ],
    optionsKo: [
      '가게를 지켜야 한다는 부모의 책임감과 자기 길을 선택하려는 자녀의 바람이 어긋나 서로 솔직히 말하지 못했기 때문에',
      '상점가 조합이 은퇴 이후 가족 간 점포 임대 승계를 금지하도록 운영 규정을 개정해 대물림 자체가 막혔기 때문에',
      '지역 젊은 소비자들이 전통 수공예품 구매를 완전히 중단하고 수입 할인 체인 상품으로만 소비를 옮겼기 때문에',
    ],
    revisionReason: 'Balanced socio-economic distractors eliminating +89-char length skew.',
  },
  'read-c12-b24-06-q2': {
    questionJa: '外部の人が抱く「変わらずに残ってほしい」という願いが、地域住民の負担になり得るのはなぜか。',
    optionsEn: [
      'Because residents live daily with challenges like heavy snow clearing and shrinking transit and need room to improve their lives',
      'Because local villagers strongly oppose visiting photographers entering historic lanes and want all seasonal tourism promotion halted',
      'Because heritage preservation bylaws prohibit installing modern insulation or heating equipment inside any traditional wooden home',
    ],
    optionsKo: [
      '주민들은 폭설 제설과 대중교통 축소 같은 일상적 과제를 안고 살아가며 생활을 개선할 여지가 필요하기 때문에',
      '마을 주민들이 전통 골목에 사진 촬영객이 드나드는 것을 강하게 반대하며 계절 관광 홍보 전면 중단을 원하기 때문에',
      '문화재 보전 조례가 모든 전통 목조 주택 내부에 현대식 단열재나 난방 설비를 설치하는 것을 일절 금지하기 때문에',
    ],
    revisionReason: 'Balanced rural-living distractors eliminating +84-char length skew.',
  },
  'read-c12-b24-19-q1': {
    questionJa: 'シンポジウムの第一テーマが提唱している発想の転換とは何か。',
    optionsEn: [
      'Offering generous relocation cash subsidies to expand new suburban housing tracts along the outer municipal ring road',
      'Gently consolidating hubs to design walkable everyday life instead of treating shrinking populations solely as decline',
      'Closing underutilized neighborhood parks and public halls immediately to reduce annual municipal maintenance budgets',
    ],
    optionsKo: [
      '외곽 순환도로 주변에 신규 교외 주택 단지를 확장하도록 대규모 이주 보조금을 지급하는 발상',
      '인구 감소를 단순한 쇠퇴로만 보지 않고 거점을 완만히 집약해 걷기 좋은 일상을 설계하는 발상',
      '연간 유지 예산을 절감하기 위해 이용률이 낮은 동네 공원과 공공 회관을 즉시 폐쇄하는 발상',
    ],
    revisionReason: 'Balanced urban-planning distractors eliminating +74-char length skew.',
  },
  'read-c12-b24-01-q2': {
    questionJa: '基礎科学や人文学への投資を擁護する歴史的根拠として挙げられているものは何か。',
    optionsEn: [
      'Many breakthroughs reshaping medicine and communications grew out of basic research whose practical uses were initially unseen',
      'Long-term basic science and humanities projects have consistently required far less public funding than short-term industrial research',
      'International patent frameworks prior to the twentieth century barred applied laboratories from commercializing theoretical discoveries',
    ],
    optionsKo: [
      '의료와 통신을 바꾼 수많은 혁신이 초기에는 실용적 쓰임새가 보이지 않던 기초 연구에서 탄생했다는 사실',
      '장기 기초 과학 및 인문학 연구는 단기 산업 응용 연구에 비해 언제나 훨씬 적은 공적 예산만 필요로 했다는 사실',
      '20세기 이전의 국제 특허 제도는 응용 연구소가 이론적 발견을 상업화하는 것을 제도적으로 금지했다는 사실',
    ],
    revisionReason: 'Balanced research-policy distractors eliminating +73-char length skew.',
  },
  'read-c12-b24-13-q3': {
    questionJa: '基調講演で提案されている具体的な解決策はどれか。',
    optionsEn: [
      'Preserving the traditional unspoken “watch and learn” apprenticeship custom unchanged so craft secrets remain strictly oral',
      'Documenting craft processes and creating a region-wide fund supported jointly by workshops and municipalities to pay apprentices',
      'Replacing hand-finished regional craft items with precision factory replicas to stabilize wholesale prices for national distributors',
    ],
    optionsKo: [
      '공예 비법이 구전으로만 유지되도록 기존의 암묵적인 “보고 배우기” 도제 관행을 그대로 보존하는 방안',
      '공정을 체계적으로 기록하고 공방과 지자체가 공동 출연하는 지역 기금을 조성해 수련생 급여를 지원하는 방안',
      '전국 유통 도매가를 안정시키기 위해 수작업 지역 공예품을 정밀 공장 복제품으로 전면 대체하는 방안',
    ],
    revisionReason: 'Balanced craft-policy distractors eliminating +70-char length skew.',
  },
  'read-b22-b24-23-q2': {
    questionJa: '物流担当者が手配した代替輸送の手順として正しいものはどれか。',
    optionsEn: [
      'Postponing school milk deliveries across the district until the following afternoon after expressway inspections conclude',
      'Transferring the milk to two small refrigerated vans at a nearby depot via the national highway to arrive by 8:50 a.m.',
      'Notifying elementary school nutritionists to dispatch municipal utility vehicles directly to the regional dairy plant',
    ],
    optionsKo: [
      '고속도로 점검이 끝나는 다음 날 오후까지 관내 전체 학교의 우유 배송을 전면 연기하는 조치',
      '인근 집하장에서 소형 냉장 밴 두 대로 옮겨 싣고 국도로 우회해 오전 8시 50분까지 도착시키는 조치',
      '각 초등학교 영양사에게 연락해 지자체 공용 차량을 지역 유가공 공장으로 직접 보내 수령하도록 하는 조치',
    ],
    revisionReason: 'Balanced logistics distractors eliminating +69-char length skew.',
  },
  'read-c12-ex06-q1': {
    questionJa: '四つの文体バリエーションすべてに共通して保たれている核となる依頼内容は何か。',
    optionsEn: [
      'Canceling next week’s scheduled project review meeting altogether until external consultants complete a fresh audit',
      'Requesting to move next week’s meeting to Wednesday afternoon to review materials further',
      'Proposing to bring an outside specialist onto the steering committee before circulating the quarterly draft',
    ],
    optionsKo: [
      '외부 컨설턴트의 신규 감사가 끝날 때까지 다음 주 예정된 프로젝트 검토 회의를 전면 취소하자는 요청',
      '자료를 좀 더 검토하기 위해 다음 주 회의를 수요일 오후로 옮겨 달라는 요청',
      '분기 초안을 회람하기 전에 운영위원회에 외부 전문가를 새로 영입하자고 제안하는 내용',
    ],
    revisionReason: 'Balanced register-comparison distractors eliminating +68-char length skew.',
  },
  'read-c12-b24-19-q3': {
    questionJa: '結びの段落で発表されている、具体的な次段階の制度的取り組みは何か。',
    optionsEn: [
      'Forming a joint working group of junior bureau staff and citizens to draft an action plan before autumn budgeting',
      'Scheduling a follow-up international urban-design symposium five years later to compare long-term census figures',
      'Commissioning an overseas urban-planning consultancy to prepare a binding municipal master plan without local panels',
    ],
    optionsKo: [
      '가을 예산 편성 전에 실행 계획을 마련하기 위해 젊은 부서 직원과 시민이 참여하는 공동 실무반을 구성하는 것',
      '장기 인구 조사 수치를 비교하기 위해 5년 뒤 후속 국제 도시 설계 심포지엄을 다시 개최하는 것',
      '지역 협의체 없이 해외 도시 계획 컨설팅 업체에 구속력 있는 시 기본 계획을 일괄 위탁하는 것',
    ],
    revisionReason: 'Balanced governance distractors eliminating +68-char length skew.',
  },
  'read-b22-b24-21-q1': {
    questionJa: '調査対象となった農村世帯の4割以上が直面していた通院の現実は何か。',
    optionsEn: [
      'Municipal pharmacies across the entire prefecture lacked prescription delivery services during winter storm advisories',
      'Reaching the nearest general hospital took 45 minutes or more each way, leading many to skip visits in snowy winter',
      'Regional general hospitals restricted outpatient consultations for chronic conditions strictly to Saturday and Sunday mornings',
    ],
    optionsKo: [
      '현 전역의 지역 약국이 겨울철 대설 특보 기간에 처방약 배달 서비스를 운영하지 못하고 있었다',
      '가장 가까운 종합병원까지 편도 45분 이상 걸려 눈이 내리는 겨울철에는 진료를 미루는 가구가 많았다',
      '지역 종합병원들이 만성 질환 외래 진료를 토요일과 일요일 오전 시간대로만 엄격히 제한하고 있었다',
    ],
    revisionReason: 'Balanced healthcare-access distractors eliminating +67-char length skew.',
  },
  'read-c12-b24-09-q3': {
    questionJa: '旧工場跡地の今後の活用方針は、どのような枠組みで決定される予定か。',
    optionsEn: [
      'Through a joint council with the municipality and local chamber of commerce examining logistics or renewable-energy uses',
      'Through a closed private land auction conducted by the corporate headquarters without prior municipal consultation',
      'Through a ten-year moratorium keeping the cleared industrial site vacant until regional rail lines are extended',
    ],
    optionsKo: [
      '지자체 및 지역 상공회의소와의 공동 협의회를 통해 물류 거점 또는 재생에너지 활용 방안을 검토해 결정한다',
      '지자체와의 사전 협의 없이 본사가 주관하는 비공개 민간 입찰 매각을 통해 최고가 낙찰자에게 처분한다',
      '지역 철도 노선이 연장될 때까지 정비된 산업 부지를 10년간 공터로 비워 두는 유예 방침으로 결정한다',
    ],
    revisionReason: 'Balanced redevelopment distractors eliminating +67-char length skew.',
  },
  'read-b21-b24-09-q3': {
    questionJa: '筆者が「松の湯」の成功から引き出している教訓は何か。',
    optionsEn: [
      'Updating practical facilities while preserving cherished visual heritage fosters cross-generational loyalty',
      'Historic neighborhood bathhouses should never renovate plumbing or interior fixtures if they wish to remain authentic',
      'Replacing traditional architectural elements with trendy minimalist interiors reliably guarantees higher tourist revenue',
    ],
    optionsKo: [
      '사랑받는 시각적 유산을 지켜 내면서 실용 설비를 현대화하면 세대를 아우르는 단골을 이끌 수 있다',
      '전통 동네 목욕탕은 고유성을 지키기 위해 배관이나 내부 설비를 일절 개보수하지 말아야 한다',
      '전통 건축 요소를 유행하는 미니멀 인테리어로 전면 교체하면 관광객 매출 상승이 확실히 보장된다',
    ],
    revisionReason: 'Balanced heritage-business distractors eliminating +66-char length skew.',
  },
  'read-c11-b24-20-q2': {
    questionJa: '混雑課金（ロードプライシング）に対して慎重派が提起している公平性上の懸念は何か。',
    optionsEn: [
      'Inbound tourists visiting central landmarks would abandon metropolitan subway lines and shift toward rental cars',
      'Suburban commuters lacking good transit and small delivery firms face disproportionate regressive burdens',
      'Municipal underground parking garages outside the toll cordon would become chronically overcrowded on weekends',
    ],
    optionsKo: [
      '도심 명소를 찾는 외국인 관광객들이 지하철 이용을 포기하고 렌터카 이동으로 대거 전환할 것이라는 우려',
      '대중교통이 불편한 교외 통근자와 영세 배송 업체에 역진적인 비용 부담이 편중될 수 있다는 우려',
      '과금 구역 외곽의 공영 지하 주차장들이 주말마다 만성적인 포화 상태에 빠질 것이라는 우려',
    ],
    revisionReason: 'Balanced transport-equity distractors eliminating +66-char length skew.',
  },
  'read-c12-b24-05-q3': {
    questionJa: '自治体が包摂性と長期的な費用対効果の両立を図るために提案されている方策は何か。',
    optionsEn: [
      'By combining physical card options, linking credits to community volunteering, and continuously auditing cost-effectiveness',
      'By subsidizing mandatory smartphone purchases for every senior resident while discontinuing paper vouchers completely',
      'By issuing permanent municipal bonds to sustain high point-rebate rates regardless of local merchant participation',
    ],
    optionsKo: [
      '실물 카드를 병행하고 포인트를 지역 봉사 활동과 연계하며 비용 대비 효과를 지속적으로 점검하는 방안',
      '종이 상품권을 전면 폐지하는 대신 모든 고령 주민에게 스마트폰 의무 보급 보조금을 지급하는 방안',
      '지역 가맹점 참여율과 무관하게 높은 포인트 환급률을 영구 유지하도록 지방채를 상시 발행하는 방안',
    ],
    revisionReason: 'Balanced local-currency distractors eliminating +66-char length skew.',
  },
};

/**
 * Substantive B2–C1 discourse, concession, inference, and author-stance comprehension additions
 * for all 7 B2–C1 passages that previously had only a single comprehension question,
 * ensuring 125/125 B2–C1 readings have >= 2 substantive comprehension items with Japanese prompts.
 */
export const ADVANCED_READING_DISCOURSE_QUESTIONS: AdvancedDiscourseQuestionAddition[] = [
  {
    readingId: 'read-b21-03',
    id: 'read-b21-03-q2',
    discourseSkill: 'concession',
    evidenceBlockIndices: [0, 1],
    questionJa: '本文の「地味な作業の連続であるにもかかわらず」という表現が示している対比はどれか。',
    questionEn: 'What contrast is highlighted by the concessive framing in the opening sentences of the passage?',
    questionKo: '도입부의 양보 표현(〜にもかかわらず)이 부각하는 대비는 무엇입니까?',
    optionsEn: [
      'Apprenticeship consists of unglamorous repetitive work, yet young applicants still keep coming',
      'Traditional crafts pay exceptionally high starting wages, so master artisans limit applicants',
      'Young apprentices abandon base-coat practice because modern synthetic materials replaced lacquer',
    ],
    optionsKo: [
      '수련은 눈에 띄지 않는 반복 작업의 연속이지만 그럼에도 젊은 지원자가 끊이지 않는다',
      '전통 공예는 초봉이 매우 높아 장인들이 지원자 수를 엄격히 제한하고 있다',
      '현대 합성 소재가 옻을 대체해 젊은 제자들이 초벌칠 연습을 중단하고 있다',
    ],
    correctIndex: 0,
    explanationEn: 'Block 0 pairs にもかかわらず ("despite") with 若い志願者は絶えない ("young applicants never cease"), contrasting understated repetition with enduring dedication.',
    explanationKo: '1문단의 にもかかわらず(불구하고)와 若い志願者は絶えない(젊은 지원자가 끊이지 않는다)가 대비를 이룹니다.',
  },
  {
    readingId: 'read-b22-01',
    id: 'read-b22-01-q2',
    discourseSkill: 'rhetorical_purpose',
    evidenceBlockIndices: [1, 2, 3],
    questionJa: 'この文書の全体的な構成と敬語表現から読み取れる発信者の意図として最も適切なものはどれか。',
    questionEn: 'What communicative stance is conveyed by the formal keigo and structure of this incident notice?',
    questionKo: '이 공지문의 격식 경어와 전체 구성에서 드러나는 발신자의 태도는 무엇입니까?',
    optionsEn: [
      'Minimizing responsibility by attributing yesterday’s outage to external client hardware',
      'Assuming accountability formally while committing to root-cause prevention and transparent follow-up',
      'Announcing an immediate fee increase to fund emergency server replacements',
    ],
    optionsKo: [
      '어제 장애의 원인을 고객사 장비 탓으로 돌려 책임을 축소하려 한다',
      '정중히 책임을 인정하면서 원인 규명에 기반한 재발 방지와 투명한 후속 보고를 약속하고 있다',
      '긴급 서버 교체 비용을 충당하기 위한 즉각적인 요금 인상을 통보하고 있다',
    ],
    correctIndex: 1,
    explanationEn: 'Blocks 1–3 combine sincere apology (誠に申し訳ございません), structural reform (抜本的に見直す所存), and prompt disclosure of the investigation report (まとまり次第、速やかにご提出).',
    explanationKo: '2~4문단이 정중한 사과, 감시 체계의 근본적 재검토 의지(所存でございます), 보고서 신속 제출 약속을 일관되게 전달합니다.',
  },
  {
    readingId: 'read-b22-02',
    id: 'read-b22-02-q2',
    discourseSkill: 'author_stance',
    evidenceBlockIndices: [0, 2],
    questionJa: '筆者が公共空間の評価方法について批判している立場はどれか。',
    questionEn: 'Which way of evaluating public spaces does the author explicitly criticize?',
    questionKo: '필자가 공공 공간의 가치를 평가하는 방식으로 명시적으로 비판하는 입장은 무엇입니까?',
    optionsEn: [
      'Measuring a public facility’s worth exclusively by its maintenance expenses',
      'Allowing multiple generations to gather inside a municipal library',
      'Tracking pedestrian traffic statistics in neighboring shopping districts',
    ],
    optionsKo: [
      '유지 관리 비용만을 기준으로 공공 공간의 가치를 재단하는 시각',
      '시립 도서관 안에 다양한 세대가 함께 모이도록 허용하는 운영 방식',
      '인근 상점가의 보행자 통행량 통계를 추적해 효과를 분석하는 방식',
    ],
    correctIndex: 0,
    explanationEn: 'Block 2 states 維持費だけを理由に公共空間の価値を測るのは、視野が狭いと言わざるを得ない ("judging public space solely by maintenance cost is undeniably narrow-sighted").',
    explanationKo: '3문단의 維持費だけを理由に公共空間の価値を測るのは、視野が狭いと言わざるを得ない에서 유지비 중심 평가를 비판합니다.',
  },
  {
    readingId: 'read-b22-03',
    id: 'read-b22-03-q2',
    discourseSkill: 'qualification',
    evidenceBlockIndices: [1, 2],
    questionJa: '責任者を引き受けた佐藤部長が避けたいと考えている姿勢はどれか。',
    questionEn: 'What pitfall does Director Sato intend to avoid after taking responsibility for the revitalization plan?',
    questionKo: '책임자를 맡은 사토 부장이 경계하고 피하려는 태도는 무엇입니까?',
    optionsEn: [
      'Being swayed by short-term results at the expense of building a ten-year foundation',
      'Listening to residents who hold differing opinions about local revitalization',
      'Sharing long-term regional plans publicly before municipal elections',
    ],
    optionsKo: [
      '단기적인 성과에 흔들려 10년 뒤를 내다보는 기반 구축을 소홀히 하는 것',
      '지역 활성화에 대해 서로 다른 의견을 가진 주민들의 이야기를 듣는 것',
      '지방 선거 이전에 장기 지역 계획을 공개적으로 공유하는 것',
    ],
    correctIndex: 0,
    explanationEn: 'Block 2 uses 以上は ("now that I have accepted leadership") to commit to 短期の成果に惑わされず十年後を見据えた基盤を築きたい ("not being distracted by short-term metrics, building a ten-year foundation").',
    explanationKo: '3문단의 短期の成果に惑わされず十年後を見据えた基盤を築きたい가 단기 성과주의 경계를 직접 보여 줍니다.',
  },
  {
    readingId: 'read-c11-02',
    id: 'read-c11-02-q2',
    discourseSkill: 'author_stance',
    evidenceBlockIndices: [1, 2],
    questionJa: '筆者が考える「優れた翻訳」の本質として本文の趣旨に最も合致するものはどれか。',
    questionEn: 'How does the author ultimately define fine translation in the closing sentences?',
    questionKo: '필자가 결말부에서 정의하는 “뛰어난 번역”의 본질은 무엇입니까?',
    optionsEn: [
      'A creative dialogue grounded in deep cultural insight that bridges distinct ways of thinking',
      'A strict word-for-word conversion that preserves dictionary glosses without interpretation',
      'A simplified paraphrase that removes cultural background for faster reading speed',
    ],
    optionsKo: [
      '문화 배경에 대한 깊은 통찰을 바탕으로 서로 다른 언어권의 사고를 잇는 창조적 대화',
      '해석을 배제하고 사전적 대역어를 일대일로 엄격히 치환하는 작업',
      '독서 속도를 높이기 위해 문화적 배경을 생략하고 단순화하는 의역',
    ],
    correctIndex: 0,
    explanationEn: 'Blocks 1–2 establish 文化背景への深い洞察なくして (indispensable cultural insight) and 異なる言語圏の思考を架橋する創造的な対話にほかならない ("nothing other than a creative dialogue bridging distinct modes of thought").',
    explanationKo: '2~3문단의 文化背景への深い洞察なくして와 異なる言語圏の思考を架橋する創造的な対話にほかならない가 핵심 정의입니다.',
  },
  {
    readingId: 'read-c11-03',
    id: 'read-c11-03-q2',
    discourseSkill: 'inference',
    evidenceBlockIndices: [0, 2],
    questionJa: '数百年前の解体修理で見つかった墨書に対し、筆者が深い敬意を抱く理由は何か。',
    questionEn: 'Why do the ink inscriptions uncovered centuries later evoke deep reverence in the author?',
    questionKo: '수백 년 뒤 해체 수리에서 드러난 먹글씨(墨書)를 보고 필자가 깊은 경의를 느끼는 이유는 무엇입니까?',
    optionsEn: [
      'They prove that past artisans maintained painstaking integrity even on hidden joints no one would see after completion',
      'They reveal forgotten financial ledgers showing how cheaply historic shrines were constructed',
      'They demonstrate that ancient carpenters secretly reinforced wooden joints with iron nails',
    ],
    optionsKo: [
      '완성 후에는 눈에 보이지 않는 접합부까지 한 치의 오차 없이 정성을 다한 선인들의 성실함이 드러나기 때문에',
      '역사적 사찰이 얼마나 저렴한 비용으로 지어졌는지를 보여 주는 회계 장부가 발견되었기 때문에',
      '고대 목수들이 사실은 보이지 않는 곳에 몰래 쇠못을 박아 보강했음이 밝혀졌기 때문에',
    ],
    correctIndex: 0,
    explanationEn: 'Connecting Block 0 (完成後には目に見えない接合部に至るまで寸分の狂いも許されない) with Block 2 (先人の誠実さに深い敬意を禁じ得ない) reveals reverence for unseen craftsmanship integrity.',
    explanationKo: '1문단의 보이지 않는 접합부까지의 정밀함과 3문단의 선인의 성실함에 대한 경의(敬意を禁じ得ない)가 긴밀히 연결됩니다.',
  },
  {
    readingId: 'read-c12-02',
    id: 'read-c12-02-q2',
    discourseSkill: 'qualification',
    evidenceBlockIndices: [1, 2],
    questionJa: '速度と合意形成の関係について、筆者が示している条件付きの結論はどれか。',
    questionEn: 'What qualified conclusion does the author reach regarding speed versus consensus-building?',
    questionKo: '속도와 합의 형성의 관계에 대해 필자가 내린 조건부 결론은 무엇입니까?',
    optionsEn: [
      'Consensus must always override speed in every routine operational decision without exception',
      'Priority depends on the situation, yet reforms requiring long-term trust benefit from leaving ample room for prior discussion',
      'Rapid executive decisions automatically generate long-term trust once employees see quick metrics',
    ],
    optionsKo: [
      '모든 일상적 실무 결정에서 예외 없이 합의가 속도보다 항상 우선해야 한다',
      '국면에 따라 우선순위가 달라 일률적으로 말할 수 없으나, 장기적 신뢰가 필요한 개혁이라면 사전에 충분한 논의의 여백을 두는 것이 최선이다',
      '신속한 의사결정이 빠른 지표를 만들어 내면 장기적 신뢰는 저절로 형성된다',
    ],
    correctIndex: 1,
    explanationEn: 'Block 1 refuses generalization (一概には言えない), while Block 2 qualifies that for reforms demanding long-term trust, 事前に十分な議論の余白を設けておくに越したことはない.',
    explanationKo: '2문단에서 일률적 단정을 피한 뒤(一概には言えない), 3문단에서 장기 신뢰가 필요한 개혁에는 사전 논의 여백을 두는 편이 최선(に越したことはない)이라고 조건부 결론을 제시합니다.',
  },
];

export const ADVANCED_DISCOURSE_BY_READING_ID: Record<string, AdvancedDiscourseQuestionAddition[]> =
  ADVANCED_READING_DISCOURSE_QUESTIONS.reduce((acc, q) => {
    if (!acc[q.readingId]) acc[q.readingId] = [];
    acc[q.readingId].push(q);
    return acc;
  }, {} as Record<string, AdvancedDiscourseQuestionAddition[]>);

/**
 * Safe parenthetical Japanese answer-leak cleanup ONLY:
 * removes parenthetical Japanese glosses (e.g., `(会社員)`) embedded inside EN/KO options
 * where they give away exact target Japanese text from the passage, while strictly
 * preserving every English/Korean clause, condition, qualifier, and semantic relationship.
 */
export function stripParentheticalAnswerLeak(text: string): string {
  // Only remove parentheticals containing Japanese kana/kanji when surrounding non-JP text exists
  const stripped = text
    .replace(/\s*[（(][^()（）]*[\u3040-\u30ff\u4e00-\u9faf][^()（）]*[）)]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  // Safety guard: never return empty or drastically shortened text if the option itself was Japanese
  if (stripped.length < 4) return text.trim();
  return stripped;
}

/**
 * Compute semantically faithful English options for a reading question.
 * - Uses reviewed persisted overrides (`CURATED_READING_QUESTION_OVERRIDES`) where authored.
 * - Otherwise preserves complete authored options intact, removing ONLY parenthetical Japanese
 *   answer-giveaway glosses (never truncating English clauses!).
 */
export function calibrateReadingQuestionEn(question: ReadingQuestion): ReadingQuestion {
  const override = CURATED_READING_QUESTION_OVERRIDES[question.id];
  if (override && override.optionsEn.length === question.options.length) {
    return {
      ...question,
      question: override.questionEn || question.question,
      questionJa: override.questionJa || question.questionJa,
      options: override.optionsEn,
    };
  }

  return {
    ...question,
    options: question.options.map((opt) => stripParentheticalAnswerLeak(opt)),
  };
}

/**
 * Apply matching semantically faithful calibration to Korean reading question options.
 */
export function calibrateReadingQuestionKo(
  questionId: string,
  optionsKo: string[],
  _correctIndex: number
): string[] {
  const override = CURATED_READING_QUESTION_OVERRIDES[questionId];
  if (override?.optionsKo && override.optionsKo.length === optionsKo.length) {
    return override.optionsKo;
  }
  return optionsKo.map((opt) => stripParentheticalAnswerLeak(opt));
}
