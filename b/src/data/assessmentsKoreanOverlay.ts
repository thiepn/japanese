/**
 * Bunshō 2.6 — Additive Korean Localization Overlay for Held-Out Assessments
 *
 * Covers:
 * - All 224 Unit Quick Checks (explanationKo via UNIT_QUICK_CHECK_EXPLANATION_KO;
 *   all 224 already have promptKo and pure Japanese options)
 * - All 60 Course Assessment Objective Items (explanationKo + 19 English-option optionsKo)
 * - All 20 Course Assessment Open Production Tasks (constraintsKo, rubricCriteriaKo, modelAnswerKo)
 * - All 25 Placement Questions (explanationKo + 12 English-option optionsKo)
 *
 * HELD-OUT ISOLATION CONTRACT:
 * - Preserves all item IDs, Japanese prompts/options, answer indices, and protected English text.
 * - Never reveals `explanationKo` or `modelAnswerKo` before submission; components gate both behind
 *   the exact same post-submission state used for English explanations and `modelAnswerEn`.
 * - Switching UI language mid-assessment only swaps localized labels/prompts/options and never
 *   mutates or resets active answers, score, or submission state.
 */
import type {
  HeldOutObjectiveItem,
  HeldOutOpenProductionItem,
  PlacementQuestion,
} from './assessments';
import type { UnitQuickCheckItem } from './unitAssessments';
import type { UiLanguage } from '../types/curriculum';
import { UNIT_QUICK_CHECK_EXPLANATION_KO } from './assessmentsKoreanOverlayUnitChecks';
import { getAssessmentDeOverlay, getMissingTranslationNotice } from '../utils/localePacks';

export { UNIT_QUICK_CHECK_EXPLANATION_KO };

export interface ObjectiveAssessmentKoreanOverlay {
  explanationKo: string;
  /** Present ONLY when the item's options are written in English; Japanese options stay untouched. */
  optionsKo?: string[];
}

export interface OpenTaskKoreanOverlay {
  constraintsKo: string;
  rubricCriteriaKo: string[];
  /** Strictly post-submission reference translation of the Japanese model answer. */
  modelAnswerKo: string;
}

export const COURSE_OBJECTIVE_KOREAN_OVERLAY: Record<string, ObjectiveAssessmentKoreanOverlay> = {
  // ==================== A1.1 ====================
  'ho-a11-01': {
    explanationKo: '동작이 이루어지는 장소(「習います」)에는 「で」를 쓰고, 정적 존재나 목적지에는 「に」를 씁니다.',
  },
  'ho-a11-02': {
    optionsKo: ['오사카에', '회의실 A에', '집에', '기차역에'],
    explanationKo: '「午前九時から十一時まで、会議室Ａにいます」는 오전 9시부터 11시까지 회의실 A에 있다는 뜻입니다.',
  },
  'ho-a11-03': {
    explanationKo: '「行きます」 같은 이동 동사의 목적지에는 「へ」(또는 「に」)를 사용합니다.',
  },
  'ho-a11-04': {
    explanationKo: '「きれい」는 「い」로 끝나지만 な형용사이므로 정중 부정형은 「きれいではありません」입니다.',
  },
  'ho-a11-05': {
    explanationKo: '잡지 같은 무생물의 존재에는 「あります」를 사용합니다.',
  },
  'ho-a11-06': {
    optionsKo: ['일요일 오전', '토요일 오후', '수요일 오후 2시', '금요일 오후 6시 30분'],
    explanationKo: '「平日は九時から五時まで」(평일 9시~17시)이며 「土日は休み」(주말 휴무)이므로 수요일 오후 2시가 가능합니다.',
  },

  // ==================== A1.2 ====================
  'ho-a12-01': {
    explanationKo: 'い형용사의 정중 과거 부정은 끝의 「い」를 「くなかったです」로 바꿉니다.',
  },
  'ho-a12-02': {
    optionsKo: ['아팠기 때문에', '비가 내렸기 때문에', '공원이 닫혔기 때문에', '회의가 있었기 때문에'],
    explanationKo: '「きのうは雨が降りましたから」가 공원에 가지 않은 이유(비가 왔기 때문)를 제시합니다.',
  },
  'ho-a12-03': {
    explanationKo: '「동사 ます형 어간 + たいです」는 화자 본인의 행동 희망을 나타냅니다.',
  },
  'ho-a12-04': {
    explanationKo: '「AよりBのほうが」는 둘을 비교해 B 쪽이 더 그러함을 나타냅니다.',
  },
  'ho-a12-05': {
    explanationKo: '일단동사 「起きる」는 「る」를 빼고 「て」를 붙여 「起きて」가 됩니다.',
  },
  'ho-a12-06': {
    optionsKo: ['먼저 저녁 식사 후 영화 관람', '먼저 영화를 보고 역 근처에서 우동 식사', '우동 저녁 식사만', '오전 영화 관람만'],
    explanationKo: '「終わってから…食べましょう」는 영화가 끝난 뒤에 역 근처에서 우동을 먹자는 뜻입니다.',
  },

  // ==================== A2.1 ====================
  'ho-a21-01': {
    explanationKo: '「〜てもいいですか」는 허락("~해도 될까요?")을 구하며, 「てはいけません」은 금지를 나타냅니다.',
  },
  'ho-a21-02': {
    optionsKo: ['점심을 먹었다', '미술관 표를 이미 샀다', '새 미술관에 다녀왔다', '카페 자리를 예약했다'],
    explanationKo: '「チケットはもう買いました」는 표를 이미 구입했다는 뜻입니다.',
  },
  'ho-a21-03': {
    explanationKo: '5단동사 「-む」는 「-め + る」로 바뀌어 가능형 「読める」가 됩니다.',
  },
  'ho-a21-04': {
    explanationKo: '「동사 사전형 + つもりです」는 화자의 구체적인 의도와 계획을 나타냅니다.',
  },
  'ho-a21-05': {
    explanationKo: '「동사 て형 + はいけません」은 명확한 금지를 나타냅니다.',
  },
  'ho-a21-06': {
    optionsKo: ['도서관 안 어디서나', '1층 로비에서만', '건물 안에서는 어디서도 불가', '컴퓨터 근처에서만'],
    explanationKo: '「飲食は一階のロビーでしかできません」은 음식물 섭취가 1층 로비에서만 가능함을 한정합니다.',
  },

  // ==================== A2.2 ====================
  'ho-a22-01': {
    explanationKo: '화자 또는 화자의 내집단이 받는 쪽일 때는 「くれる」를 씁니다. 「あげる」는 화자가 받는 대상일 때 쓸 수 없습니다.',
  },
  'ho-a22-02': {
    optionsKo: ['화자가 어머니에게 도시락을 드렸다', '화자가 전철에 도시락을 깜빡 두고 내렸다', '역 센터에서 도시락을 만들었다', '화자가 전철에서 도시락을 먹었다'],
    explanationKo: '「母が作ってくれたお弁当」(어머니가 만들어 주신 도시락)를 전철에 두고 내려 버렸다(「忘れてしまった」)는 내용입니다.',
  },
  'ho-a22-03': {
    explanationKo: '「동사 て형 + みる」는 결과를 확인하기 위해 시험 삼아 해 봄을 나타냅니다.',
  },
  'ho-a22-04': {
    explanationKo: '「보통체 절 + かどうか」는 예/아니오 의문문을 문장 속에 내포합니다.',
  },
  'ho-a22-05': {
    explanationKo: '「가능동사 + ようになる」는 새로운 능력을 습득하게 된 변화를 나타냅니다.',
  },
  'ho-a22-06': {
    optionsKo: ['연습은 이미 끝냈고 전날 슬라이드를 만들 예정이다', '슬라이드는 미리 만들어 두었고 전날 한 번 연습해 볼 생각이다', '발표를 취소할 예정이다', '친구에게 슬라이드 제작을 부탁했다'],
    explanationKo: '「作っておきました」(미리 만들어 두었다)와 「前日に一度練習してみるつもりです」(전날 한 번 연습해 볼 생각이다)에 해당합니다.',
  },

  // ==================== B1.1 ====================
  'ho-b11-01': {
    explanationKo: '「天気予報によると("일기예보에 따르면")」은 출처를 인용하므로 어간 양태(「降りそうだ」)가 아니라 보통체 전문(「降るそうだ」)을 써야 합니다.',
  },
  'ho-b11-02': {
    optionsKo: ['네, 회의를 완전히 놓쳤다', '아니요, 늦을 뻔했지만 다음 급행열차를 타서 제시간에 도착했다', '네, 급행열차가 취소되었기 때문이다', '지문에 결과가 언급되어 있지 않다'],
    explanationKo: '「遅れそうになった("늦을 뻔했다")」 뒤에 「次の急行に乗れたので間に合った("다음 급행을 타서 시간에 맞췄다")」로 해결됩니다.',
  },
  'ho-b11-03': {
    explanationKo: '무의지적 가능·지각 동사 「聞こえる」의 목적절에는 「ために」가 아니라 「〜ように」를 씁니다.',
  },
  'ho-b11-04': {
    explanationKo: '「する」의 사역수동형은 「させられる」이므로 「掃除させられた」가 됩니다.',
  },
  'ho-b11-05': {
    explanationKo: '「〜はずがない」는 논리적 근거를 바탕으로 가능성을 강하게 부정합니다.',
  },
  'ho-b11-06': {
    optionsKo: ['유연근무제 도입 여부', '코어 타임(필수 근무 시간) 운영 방식', '다음 달 시작 날짜', '직원들의 의견 제출 여부'],
    explanationKo: '「コアタイムの運用についてはまだ調整中らしい」에서 코어 타임 운영 방식이 아직 조율 중이라고 밝히고 있습니다.',
  },

  // ==================== B1.2 ====================
  'ho-b12-01': {
    explanationKo: '타동사 + 「てある」(「並べてある」)는 누군가 의도를 가지고 미리 정돈해 둔 결과 상태를 묘사합니다.',
  },
  'ho-b12-02': {
    explanationKo: '직접 감각 지각 동사(「見る・聞く・聞こえる」)는 추상적인 「こと」 대신 「の」를 취합니다.',
  },
  'ho-b12-03': {
    explanationKo: '「동사 ます형 어간 + がちだ」는 반복되기 쉬운 바람직하지 않은 경향을 나타냅니다.',
  },
  'ho-b12-04': {
    explanationKo: '「やり切る(동사 ます형 어간 + 切る)」는 어려운 과제를 끝까지 완수함을 뜻합니다.',
  },
  'ho-b12-05': {
    explanationKo: '「〜ばよかった」는 어떤 행동을 하지 않은 데 대한 후회를 나타냅니다.',
  },
  'ho-b12-06': {
    optionsKo: ['종이책을 완전히 없앤다', '진지한 공부에는 전자책을 금지한다', '용도에 따라 전자책과 종이책을 구분해 활용한다', '모든 전자책을 종이로 인쇄한다'],
    explanationKo: '「用途によって使い分けるのが現実的ではないだろうか」는 용도에 맞게 두 매체를 구분해 쓰자는 제안입니다.',
  },

  // ==================== B2.1 ====================
  'ho-b21-01': {
    explanationKo: '「必ずしも〜とは限らない」는 전면적 일반화를 제한하여 "반드시 ~한 것은 아니다"를 나타냅니다.',
  },
  'ho-b21-02': {
    optionsKo: ['비용 절감을 이유로 무조건 지지한다', '비용 절감 이점은 인정하지만 현장 부담을 무시하면 생산성이 떨어질 위험을 경고한다', '제안이 비용을 전혀 절감하지 못한다고 주장한다', '제안이 이미 실패했다고 단정한다'],
    explanationKo: '「利点があるものの」로 이점을 인정하면서도 「落ちかねない」로 심각한 부정적 위험을 경고하고 있습니다.',
  },
  'ho-b21-03': {
    explanationKo: '「〜ないことはない」는 이중 부정을 통해 제한적 가능성("불가능한 것은 아니다")을 전달합니다.',
  },
  'ho-b21-04': {
    explanationKo: '「いたしかねます」는 규정이나 입장상 어렵다는 뜻을 격식 있고 정중하게 거절할 때 씁니다.',
  },
  'ho-b21-05': {
    explanationKo: '격식 문어에서 뒤따르는 명사구를 직접 수식할 때는 「〜において」가 「〜における」로 바뀝니다.',
  },
  'ho-b21-06': {
    optionsKo: ['인력 절감 도구는 결코 효과가 없다', '고객 접점을 과도하게 자동화하면 오랜 단골 고객이 이탈할 위험이 있다', '오랜 고객은 순전히 기계적인 응대를 선호한다', '효율성과 인간적 따뜻함은 동일한 개념이다'],
    explanationKo: '「進めるあまり…顧客離れを招きかねない」는 지나친 자동화가 기존 고객 이탈을 초래할 수 있음을 경고합니다.',
  },

  // ==================== B2.2 ====================
  'ho-b22-01': {
    explanationKo: '「拝見いたしました」는 화자의 "보다/읽다" 행위를 낮추는 겸양어이며, 「ご覧になる」는 상대방의 행위를 높이는 존경어입니다.',
  },
  'ho-b22-02': {
    optionsKo: ['프로젝트를 취소한다', '관계 부서와 조율을 거친 뒤 공식 답변을 드린다', '회의 일정을 일방적으로 변경한다', '고객사에 청구서를 발송한다'],
    explanationKo: '「関係部署との調整を踏まえた上で…ご回答申し上げます」는 내부 조율 후 답변하겠다는 약속입니다.',
  },
  'ho-b22-03': {
    explanationKo: '「お越しいただく」는 손님이나 상대가 방문하는 행위를 공손하게 높이는 표현입니다.',
  },
  'ho-b22-04': {
    explanationKo: '「동사 ます형 어간 + 次第」는 "동작이 끝나는 대로 즉시"를 격식 있게 나타냅니다.',
  },
  'ho-b22-05': {
    explanationKo: '「にとどまるべきではない("단순히 ~에 머물러서는 안 된다")」는 격식 있는 제안문 문체에 정확히 부합합니다.',
  },
  'ho-b22-06': {
    optionsKo: ['이용자가 전화로 요청할 때마다', '시스템 장애로 인해 절차를 완료할 수 없었던 경우', '공휴일 기간 동안', '어떠한 상황에서도 예외는 없다'],
    explanationKo: '「ただし…システム障害により手続きが不能であった場合はこの限りではない」가 유일한 명시적 예외 조항입니다.',
  },

  // ==================== C1.1 ====================
  'ho-c11-01': {
    explanationKo: '「〜にとどまらず("~에 그치지 않고")」는 더 넓은 조직적 파급 결과와 자연스럽게 호응합니다.',
  },
  'ho-c11-02': {
    optionsKo: ['통계 평균치는 완전히 조작된 것이다', '진정한 정책 성공을 평가하려면 전체 평균뿐 아니라 지역 간 형평성도 고려해야 한다', '지역 간 격차는 이미 사라졌다', '수치 자료는 아예 수집해서는 안 된다'],
    explanationKo: '「統計上の平均値が改善」과 「地域間の格差が拡大」을 대조함으로써, 필자는 지역 형평성이 정책 성공의 필수 전제임을 깔고 있습니다.',
  },
  'ho-c11-03': {
    explanationKo: '「〜たところで」는 어떤 노력을 인정·가정하면서도 그 무용함을 단언합니다.',
  },
  'ho-c11-04': {
    explanationKo: '「〜に照らして」는 사안을 공식 기준이나 선례에 비추어 검토·평가합니다.',
  },
  'ho-c11-05': {
    explanationKo: '「後者("후자")」는 앞서 나온 「前者("전자")」와 깔끔하게 대구를 이룹니다.',
  },
  'ho-c11-06': {
    optionsKo: ['그 책은 농촌 사례를 지나치게 많이 다룬다', '도시 사례에만 의존해 전국적 경향을 성급히 일반화한다', '문장이 전혀 읽을 수 없을 정도로 난해하다', '어떠한 주장도 전혀 제시하지 않는다'],
    explanationKo: '「都市部の事例のみに依拠して全国的傾向を断じるきらいがある」가 도시 편중 사례로 인한 과잉 일반화를 정확히 지적합니다.',
  },

  // ==================== C1.2 ====================
  'ho-c12-01': {
    explanationKo: '「〜とまでは言えない」는 일정한 한계를 인정하되 극단적 규정에는 선을 긋는 절제된 평가 표현입니다.',
  },
  'ho-c12-02': {
    optionsKo: ['화자 B의 우려를 근거 없다고 일축한다', '표면적 이견에도 불구하고 전환기 재교육 투자가 필수적이라는 점에서는 두 사람 모두 일치함을 보여 준다', '자동화와 재교육 모두 중요하지 않다고 주장한다', '두 화자 모두 생산성 향상에 반대한다고 주장한다'],
    explanationKo: '「一見対立しているようだが…点では一致している」는 서로 다른 강조점 밑에 놓인 공통의 합의 기반을 짚어 냅니다.',
  },
  'ho-c12-03': {
    explanationKo: '「〜に値する」는 어떤 제안이 진정으로 주목이나 찬사를 받을 가치가 있음을 평가합니다.',
  },
  'ho-c12-04': {
    explanationKo: '「〜かのごとく」는 격조 높은 문어적 비유를 표현합니다.',
  },
  'ho-c12-05': {
    explanationKo: '「〜を示唆する」는 과잉 단정을 피하면서 실증적 함의를 정확히 전달합니다.',
  },
  'ho-c12-06': {
    optionsKo: ['정량 데이터를 전혀 구할 수 없었기 때문에', '단일 지표 평가의 한계를 감안해 수치만으로는 드러나지 않는 운영상의 과제를 밝혀내기 위해', '모든 정성 연구를 수치로 대체하기 위해', '설문조사 길이를 줄이기 위해'],
    explanationKo: '「従来評価の限界に鑑み…数値には表れにくい運用上の課題が明らかになった」가 혼합 연구 방식의 취지를 설명합니다.',
  },
};

export const COURSE_OPEN_TASK_KOREAN_OVERLAY: Record<string, OpenTaskKoreanOverlay> = {
  'ho-a11-open': {
    constraintsKo: '정중체(ます/です)와 정확한 동작 장소 조사 「で」를 사용하세요.',
    rubricCriteriaKo: [
      '정중체 어미(です / ます)를 일관되게 사용함',
      '주제 조사 「は」와 동작 장소 조사 「で」를 정확히 사용함',
      '자기소개와 학습 장소 조건을 모두 충족함',
    ],
    modelAnswerKo: '처음 뵙겠습니다, 김입니다. 매일 카페에서 일본어를 공부합니다.',
  },
  'ho-a11-open-2': {
    constraintsKo: '존재 장소에는 「に」, 존재하는 대상 앞에는 「が」와 「あります/います」를 사용하세요.',
    rubricCriteriaKo: [
      '장소에 「に」, 존재 대상에 「が」를 정확히 사용함',
      '무생물에는 「あります」(생물에는 「います」)를 올바르게 선택함',
      '명확하고 자연스러운 です/ます 정중체 어미 사용',
    ],
    modelAnswerKo: '책상 위에 노트북이 있습니다. 의자 옆에는 작은 가방이 있습니다.',
  },
  'ho-a12-open': {
    constraintsKo: '정중체를 유지하고, な형용사가 명사를 수식할 때 「な」를 정확히 붙이세요.',
    rubricCriteriaKo: [
      '동사와 형용사의 과거형을 정확히 활용함',
      'な형용사로 명사를 수식할 때 「な」를 빠뜨리지 않음',
      '명확하고 자연스러운 A1.2 문장 구조 유지',
    ],
    modelAnswerKo: '지난주에 역 앞의 조용한 식당에 갔습니다. 요리가 아주 맛있었습니다.',
  },
  'ho-a12-open-2': {
    constraintsKo: '「〜のほうが」 비교 표현과 「から」를 사용한 간단한 이유를 포함하세요.',
    rubricCriteriaKo: [
      '「AよりBのほうが」 구문을 정확히 사용함',
      '「から」로 이유를 자연스럽게 연결함',
      '정확한 A1.2 정중체 형용사 활용 사용',
    ],
    modelAnswerKo: '저는 여름보다 가을 쪽을 더 좋아합니다. 선선해서 산책하기 좋으니까요.',
  },
  'ho-a21-open': {
    constraintsKo: '연속 동작 て형 또는 「〜ませんか」 권유 표현을 포함하세요.',
    rubricCriteriaKo: [
      '자연스러운 권유 표현(「〜ませんか」)을 사용함',
      'て형 연속 동작 또는 가능동사를 정확히 활용함',
      '친근하면서도 정중한 메시지 문맥에 부합함',
    ],
    modelAnswerKo: '이번 일요일에 공원을 산책하고 커피 마시지 않을래요? 오후 2시에 올 수 있나요?',
  },
  'ho-a21-open-2': {
    constraintsKo: '「〜たことがある」와 「〜つもりだ」 또는 「〜ようと思う」를 사용하세요.',
    rubricCriteriaKo: [
      '「동사 た형 + ことがある」를 정확히 사용함',
      '「동사 사전형 + つもりだ」 또는 「의지형 + と思う」를 정확히 사용함',
      '정중체 또는 보통체 문체를 일관되게 유지함',
    ],
    modelAnswerKo: '작년에 처음으로 교토에 다녀온 적이 있습니다. 올해는 가나자와로 여행할 생각입니다.',
  },
  'ho-a22-open': {
    constraintsKo: '「〜ほうがいい」와 「から」 또는 「ので」를 사용하세요.',
    rubricCriteriaKo: [
      '보통체 동사에 「〜ほうがいい」를 정확히 결합함',
      '「ので」 또는 「から」로 이유를 자연스럽게 연결함',
      '상대를 배려하는 부드러운 조언 어조 유지',
    ],
    modelAnswerKo: '자기 전에는 스마트폰을 보지 않는 편이 좋아요. 눈이 피곤해지니까 따뜻한 차를 마셔 보세요.',
  },
  'ho-a22-open-2': {
    constraintsKo: '보통체 명사 수식절을 사용하고, 수식절 안의 주어에는 「は」가 아닌 「が」를 쓰세요.',
    rubricCriteriaKo: [
      '「の/な」 오류 없이 보통체 동사·형용사로 명사를 직접 수식함',
      '명사 수식절 안의 주어에 「が」를 쓰고 해당 시 「くれる」 시점을 정확히 적용함',
      '「ので」 또는 「から」로 자연스러운 설명 결속력 확보',
    ],
    modelAnswerKo: '이것은 생일에 언니(누나)가 준 머그컵입니다. 가볍고 잡기 편해서 매일 아침 쓰고 있습니다.',
  },
  'ho-b11-open': {
    constraintsKo: '영향을 받은 화자의 시점과 결과를 분명하게 표현하세요.',
    rubricCriteriaKo: [
      '피해 수동 또는 「〜てしまう」를 정확히 활용함',
      '시간 순서의 흐름이 매끄러움',
      '글 전체에서 보통체 또는 정중체 문체를 일관되게 유지함',
    ],
    modelAnswerKo: '어제 우산 없이 나갔다가 갑자기 세찬 비를 맞고 말았다. 역까지 뛰었지만 옷이 흠뻑 젖어 버렸다.',
  },
  'ho-b11-open-2': {
    constraintsKo: '「〜ことにしている / 〜ようにしている」와 「〜ために」 또는 「〜ように」를 사용하세요.',
    rubricCriteriaKo: [
      '의지 목적(「ために」)과 가능·무의지 목적(「ように」)을 정확히 구분함',
      '「〜ことにしている」 또는 「〜ようにしている」를 올바르게 구성함',
      '목표와 습관 사이의 인과적 연결이 명확함',
    ],
    modelAnswerKo: '긴 글을 편안하게 읽을 수 있도록 매일 밤 자기 전에 10분씩 기사를 읽기로 하고 있습니다.',
  },
  'ho-b12-open': {
    constraintsKo: '「一方で」나 「ながらも」 같은 대조 접속 표현을 사용하세요.',
    rubricCriteriaKo: [
      '「一方で / ながらも / けれど」로 양면의 균형을 잡음',
      '동사·형용사의 수식 형태가 정확함',
      '의견 제시 구조가 논리적이고 일관됨',
    ],
    modelAnswerKo: '재택근무는 통근 시간을 줄여 주는 한편, 동료에게 부담 없이 상의하기 어려워지는 과제도 함께 가져온다고 생각합니다.',
  },
  'ho-b12-open-2': {
    constraintsKo: '「〜つつある」 또는 「〜がちだ」와 「〜おかげで / 〜せいで」 또는 「〜ばよかった」를 사용하세요.',
    rubricCriteriaKo: [
      'B1.2 변화·경향 문법을 자연스럽게 구사함',
      '객관적 관찰과 개인적 시각을 균형 있게 결합함',
      '일관된 문체와 정확한 명사·동사 활용 유지',
    ],
    modelAnswerKo: '현금 없는 결제가 빠르게 확산되고 있다. 편리해진 반면, 현금만 받는 작은 가게에서는 당황하기 쉽다.',
  },
  'ho-b21-open': {
    constraintsKo: 'B2 수준 한정·유보 표현(「〜わけではない / 〜とは限らない / 〜からといって」)을 최소 하나 이상 포함하세요.',
    rubricCriteriaKo: [
      'B2 한정·유보 구문을 문맥에 맞게 정확히 사용함',
      '극단적 단정을 피하면서도 명확한 논지를 전개함',
      '격식 있는 설명문·논설문 결속력이 자연스러움',
    ],
    modelAnswerKo: '번역 도구가 편리해졌다고 해서 어학 학습이 불필요해지는 것은 아니다. 미묘한 뉘앙스와 신뢰는 직접 대화를 통해서야 비로소 쌓인다.',
  },
  'ho-b21-open-2': {
    constraintsKo: '완곡어(쿠션 표현)와 함께 「〜かねる」 또는 「〜わけにはいかない」를 사용하세요.',
    rubricCriteriaKo: [
      '간접 거절 표현(「〜かねる / 〜わけにはいかない」)을 정확히 사용함',
      '실용적인 완곡어와 건설적인 대안을 함께 제시함',
      '전문적이고 정중한 업무 어조를 유지함',
    ],
    modelAnswerKo: '죄송합니다만 이번 주 마감 일정이 겹쳐 오늘 중 대응은 어렵습니다. 다음 주 화요일 이후라면 기꺼이 맡겠습니다.',
  },
  'ho-b22-open': {
    constraintsKo: '적절한 격식 요청 표현(「〜ていただけますでしょうか / 〜させていただいてもよろしいでしょうか」)을 사용하세요.',
    rubricCriteriaKo: [
      '고객·상대방을 높이고 자신의 요청을 낮추는 경어 시점이 정확함',
      '원래 정보(내일 회의 → 오후 3시)를 빠짐없이 유지함',
      '일관된 비즈니스 메일 문체를 유지함',
    ],
    modelAnswerKo: '번거롭게 해 드려 대단히 죄송합니다만, 내일 회의 시간을 오후 3시로 변경해도 괜찮으실까요?',
  },
  'ho-b22-open-2': {
    constraintsKo: '「である」 문체와 격식 어휘(「調査・指摘・多数」)를 사용하고 구어 표현을 배제하세요.',
    rubricCriteriaKo: [
      '구어 표지(「っていう・すごく・よ」)를 완전히 제거함',
      '정확한 격식 문어 표현(「である / 実施した結果 / 指摘」)을 사용함',
      '원문의 의미를 왜곡 없이 충실히 보존함',
    ],
    modelAnswerKo: '관계자를 대상으로 청취 조사를 실시한 결과, 현행 절차가 불명확하다는 지적이 다수 제기되었다.',
  },
  'ho-c11-open': {
    constraintsKo: '조건("기존 틀을 단순히 답습하는 것")과 절제된 필요성을 모두 보존하세요.',
    rubricCriteriaKo: [
      '핵심 명제와 적용 범위를 정확히 보존함',
      '문어·제도적 어미(「踏襲・得ない・ざるを得ない」)를 명료한 중립 문체로 매끄럽게 전환함',
      '화자의 확신 정도를 왜곡하지 않음',
    ],
    modelAnswerKo: '이전 방식을 단순히 이어 가는 것만으로는 빠르게 변하는 시장에 대응하기 어렵다고 할 수 있다.',
  },
  'ho-c11-open-2': {
    constraintsKo: 'C1.1 문법 구문(「〜に過ぎない / 〜にとどまらず / 〜きらいがある」)을 최소 하나 이상 사용하세요.',
    rubricCriteriaKo: [
      'C1.1 범위 한정 또는 평가·입장 구문을 정확히 구사함',
      '과장 없이 숨은 전제를 명쾌하게 드러냄',
      '결속력 있는 격식 사설 문체를 유지함',
    ],
    modelAnswerKo: '시험 점수는 능력의 한 단면을 재는 지표에 불과하며, 그것만으로 교육의 성패를 단정하는 것은 성급하다. 사고력이나 협업처럼 수치화하기 어려운 역량 함양에 그치지 않고, 학습 동기 유지에도 눈을 돌려야 한다.',
  },
  'ho-c12-open': {
    constraintsKo: '타인의 견해와 자신의 결론을 분명히 구분하고, 절제된 유보 표현(「〜とも言い難い / 〜を踏まえると」)을 사용하세요.',
    rubricCriteriaKo: [
      '상충하는 관점을 혼동 없이 정확히 귀속시켜 서술함',
      '근거 없는 단정 대신 균형 잡힌 절제된 입장을 취함',
      '출판물 수준의 일관된 격식 산문 문체를 유지함',
    ],
    modelAnswerKo: '관광객 증가가 지역 경제를 활성화한다는 지적이 있는 반면, 주민 생활 환경에 가해지는 부담을 우려하는 목소리도 여전히 크다. 양측 관점을 함께 고려할 때 단순히 방문객 수만 늘리는 것은 지속 가능하다고 보기 어렵다. 수용 기반 정비와 분산 관광 정책을 병행하는 것이 바람직하다.',
  },
  'ho-c12-open-2': {
    constraintsKo: '두 버전 모두 동일한 사실 정보를 유지하면서 문체와 경어 층위만 정확히 전환하세요.',
    rubricCriteriaKo: [
      '핵심 사실(보안 검증으로 인한 2주 출시 연기)을 정확히 유지함',
      '동료 대상 정중체와 외부 고객 대상 격식 경어 사이의 뚜렷하고 자연스러운 차이를 보여 줌',
      '경어 행위 주체 혼동 오류가 전혀 없음',
    ],
    modelAnswerKo: '[동료] 보안 검증 때문에 출시가 2주 연기되었습니다. 자세한 내용은 곧 공유드리겠습니다. [고객사] 늘 각별한 성원에 깊이 감사드립니다. 만전의 보안 검증을 기하기 위해 부득이하게 출시 일정을 2주 연기하게 되었음을 정중히 안내드립니다.',
  },
};

export const PLACEMENT_KOREAN_OVERLAY: Record<string, ObjectiveAssessmentKoreanOverlay> = {
  'pl-g-a11': {
    explanationKo: '「を」는 「食べます」 같은 타동사의 직접 목적어를 표시합니다.',
  },
  'pl-g-a1': {
    explanationKo: '동사의 정중 과거 부정형은 「〜ませんでした」를 사용합니다.',
  },
  'pl-g-a21': {
    explanationKo: '5단동사 「-る」 어미인 「座る」의 て형은 「座って」이므로 「座ってもいいですか」가 됩니다.',
  },
  'pl-g-a2': {
    explanationKo: '「동사 ます형 어간 + ながら」는 두 동작을 동시에 수행함을 나타냅니다.',
  },
  'pl-g-b11': {
    explanationKo: '「보통체(面白い) + そうだ」는 다른 출처에서 전해 들은 정보를 전달합니다.',
  },
  'pl-g-b1': {
    explanationKo: '「타동사 + てある」는 누군가 미리 의도적으로 준비해 둔 결과 상태를 나타냅니다.',
  },
  'pl-g-b12': {
    explanationKo: '「동사 ます형 어간 + つつある」는 현재 진행 중인 점진적 변화를 나타냅니다.',
  },
  'pl-g-b21': {
    explanationKo: '「必ず〜とは限らない」는 전면적 단정을 제한하여 "반드시 ~한 것은 아니다"를 나타냅니다.',
  },
  'pl-g-b2': {
    explanationKo: '「ご連絡いたします」는 상대를 향한 화자 자신의 행동을 낮추는 겸양 표현입니다.',
  },
  'pl-g-b22': {
    explanationKo: '「ご存じ」는 「知る(알다)」의 존경 명사 표현입니다.',
  },
  'pl-g-c1': {
    explanationKo: '「〜を余儀なくされる」는 외부 사정 때문에 피할 수 없는 선택을 강요받게 됨을 나타냅니다.',
  },
  'pl-g-c11': {
    explanationKo: '「〜に照らして」는 공식 기준에 비추어 사안을 평가합니다.',
  },
  'pl-g-c12': {
    explanationKo: '「傾聴に値する("경청할 가치가 있다")」는 절제된 긍정과 평가를 나타냅니다.',
  },
  'pl-r-a11': {
    optionsKo: ['월요일과 수요일', '화요일과 목요일', '매일', '토요일과 일요일'],
    explanationKo: '「月曜日と水曜日」는 월요일과 수요일이라는 뜻입니다.',
  },
  'pl-r-a1': {
    optionsKo: ['매주 월요일', '매주 일요일', '오전 10시 이후', '매주 화요일'],
    explanationKo: '「毎週月曜日が休みです」는 매주 월요일이 휴무라는 뜻입니다.',
  },
  'pl-r-a21': {
    optionsKo: ['월 이용료를 낸다', '데이터를 미리 다운로드한다', '휴대전화 전원을 끈다', '앱을 삭제한다'],
    explanationKo: '「先にデータをダウンロードする必要があります」는 먼저 데이터를 다운로드해야 함을 뜻합니다.',
  },
  'pl-r-a2': {
    optionsKo: ['빵집이 오후에 문을 닫는다', '오후에는 인기 빵이 품절되는 경우가 많다', '정오 이후 가격이 두 배가 된다', '역이 너무 멀다'],
    explanationKo: '「売り切れていることが多いです」는 좋아하는 빵이 이미 품절된 경우가 많다는 뜻입니다.',
  },
  'pl-r-b11': {
    optionsKo: ['비가 전혀 내리지 않았다', '비에 젖었을 때 가게 주인이 수건을 빌려주었다', '우산을 챙겨 오는 것을 기억했다', '친구가 차로 집에 데려다주었다'],
    explanationKo: '「店の人がタオルを貸してくれたので本当に助かった」가 가게 사람의 친절을 설명합니다.',
  },
  'pl-r-b1': {
    optionsKo: ['외로워서 그만두었다', '처음의 불안이 같은 목표를 가진 동료들과 함께하면서 즐거움으로 바뀌었다', '평생 혼자 연습하는 편을 선호했다', '주간 연습이 지나치게 스트레스가 되었다'],
    explanationKo: '「最初は…不安だったが…続けていくうちに…楽しみになった」가 불안에서 즐거움으로의 변화를 보여 줍니다.',
  },
  'pl-r-b21': {
    optionsKo: ['새 시스템이 기존보다 느리다', '속도는 빨라졌지만 기존 데이터와의 호환성 과제가 남아 있다', '사용자들이 모든 교육을 거부했다', '기존 데이터가 이미 삭제되었다'],
    explanationKo: '「既存データとの互換性に課題が残るため」가 단계적 이행의 명시적 이유입니다.',
  },
  'pl-r-b2': {
    optionsKo: ['효율성은 결코 측정해서는 안 된다', '효율만 지나치게 추구해 고객 응대가 소홀해진다면 본래 목적을 잃는 주객전도이다', '고객 사정은 사업과 무관하다', '효율성이 자동으로 공감을 높여 준다'],
    explanationKo: '「追求するあまり…疎かになってしまっては本末転倒("본말전도")」는 과도한 효율 추구로 핵심 가치를 해치는 위험을 경고합니다.',
  },
  'pl-r-b22': {
    optionsKo: ['새 면접 일정을 잡는다', '제기된 두 가지 사항을 사내 협의한 뒤 수정안을 발송한다', '계약을 취소한다', '내일 고객사 사무실을 방문한다'],
    explanationKo: '「社内協議の上、今週中に改訂案をお送りいたします」는 사내 협의 후 수정안을 보내겠다는 약속입니다.',
  },
  'pl-r-c11': {
    optionsKo: ['표면적 합의가 모든 긴장을 영구히 해소할 것이다', '실행 단계에서 갈등이 불가피하게 다시 표면화될 것이다', '실행이 예정보다 앞당겨 완료될 것이다', '양측이 합의 내용을 잊어버릴 것이다'],
    explanationKo: '「実行段階で再び対立が顕在化するのは避けがたい」는 실행 단계에서 대립이 불가피하게 재연될 것임을 경고합니다.',
  },
  'pl-r-c1': {
    optionsKo: ['평상시의 원활한 운영 능력만으로', '평시 효율성뿐 아니라 예기치 못한 사태 앞에서 얼마나 유연하게 궤도를 수정할 수 있는지로', '예기치 못한 사태를 완전히 없애는 것으로', '제도 설계 자체를 회피하는 것으로'],
    explanationKo: '「のみならず…によってこそ測られるべき」는 예기치 못한 상황에서의 유연한 회복탄력성을 강조합니다.',
  },
  'pl-r-c12': {
    optionsKo: ['경제 지표를 완전히 폐기함으로써', '선행 연구가 경제 지표에 치우친 경향을 지적하고, 지속 가능성을 위해 비경제적 가치가 결합되어야 한다고 주장함으로써', '지역 활성화가 불가능하다고 주장함으로써', '경제 지표만으로 충분하다는 데 동의함으로써'],
    explanationKo: '「経済的指標のみ…きらいがある」로 편중을 비판하고 「非経済的価値と相まってこそ」로 두 차원의 통합을 제시합니다.',
  },
};

const UNIT_QUICK_CHECK_OPTIONS_KO: Record<string, string[]> = {
  'uc-c11-u04-04': [
    '部長自身 (부장 본인)',
    '話し手側（新人である私／私たち）(화자 측 · 신입인 나/우리)',
    '外部の取引先 (외부 거래처)',
    '文脈からは全く特定できない (문맥상 전혀 특정 불가)',
  ],
};

function isJapaneseOnlyOption(opt: string): boolean {
  return /[\u3040-\u30FF\u4E00-\u9FFF]/.test(opt) && !/[A-Za-z]{3,}/.test(opt);
}

/** Localize a held-out Unit Quick Check item without altering Japanese options or answer index. */
export function localizeUnitQuickCheck(
  item: UnitQuickCheckItem & { explanationKo?: string },
  lang: UiLanguage
) {
  if (lang === 'en') {
    return {
      prompt: item.prompt,
      options: item.options,
      explanation: item.explanation,
    };
  }
  const notice = getMissingTranslationNotice(lang, 'assessments');
  if (lang === 'de') {
    const ovDe = getAssessmentDeOverlay(item.id);
    return {
      prompt: ovDe?.promptDe || notice,
      options:
        ovDe?.optionsDe && ovDe.optionsDe.length === item.options.length
          ? ovDe.optionsDe
          : item.options.every(isJapaneseOnlyOption)
            ? item.options
            : item.options.map((opt, i) => (isJapaneseOnlyOption(opt) ? opt : `Option ${i + 1}`)),
      explanation: ovDe?.explanationDe || notice,
    };
  }
  const optsKo = UNIT_QUICK_CHECK_OPTIONS_KO[item.id];
  return {
    prompt: item.promptKo || notice,
    options: optsKo && optsKo.length === item.options.length ? optsKo : item.options,
    explanation: item.explanationKo || UNIT_QUICK_CHECK_EXPLANATION_KO[item.id] || notice,
  };
}

/** Localize a held-out Course Objective item without altering answer index or Japanese options. */
export function localizeCourseObjectiveItem(item: HeldOutObjectiveItem, lang: UiLanguage) {
  if (lang === 'en') {
    return {
      prompt: item.prompt,
      options: item.options,
      explanation: item.explanation,
    };
  }
  const notice = getMissingTranslationNotice(lang, 'assessments');
  if (lang === 'de') {
    const ovDe = getAssessmentDeOverlay(item.id);
    return {
      prompt: ovDe?.promptDe || notice,
      options:
        ovDe?.optionsDe && ovDe.optionsDe.length === item.options.length
          ? ovDe.optionsDe
          : item.options.every(isJapaneseOnlyOption)
            ? item.options
            : item.options.map((opt, i) => (isJapaneseOnlyOption(opt) ? opt : `Option ${i + 1}`)),
      explanation: ovDe?.explanationDe || notice,
    };
  }
  const ov = COURSE_OBJECTIVE_KOREAN_OVERLAY[item.id];
  return {
    prompt: item.promptKo || notice,
    options:
      ov?.optionsKo && ov.optionsKo.length === item.options.length
        ? ov.optionsKo
        : item.options.every(isJapaneseOnlyOption)
          ? item.options
          : item.options.map((opt, i) => (isJapaneseOnlyOption(opt) ? opt : `선택지 ${i + 1}`)),
    explanation: ov?.explanationKo || notice,
  };
}

/** Localize a held-out Course Open Production task (modelAnswer remains strictly post-submission). */
export function localizeCourseOpenTask(task: HeldOutOpenProductionItem, lang: UiLanguage) {
  if (lang === 'en') {
    return {
      prompt: task.prompt,
      constraints: task.constraints,
      rubricCriteria: task.rubricCriteria,
      modelAnswerTranslation: task.modelAnswerEn,
    };
  }
  const notice = getMissingTranslationNotice(lang, 'assessments');
  if (lang === 'de') {
    const ovDe = getAssessmentDeOverlay(task.id);
    return {
      prompt: ovDe?.promptDe || notice,
      constraints: ovDe?.constraintsDe || notice,
      rubricCriteria: ovDe?.rubricCriteriaDe || task.rubricCriteria.map((_, i) => `Kriterium ${i + 1}`),
      modelAnswerTranslation: ovDe?.modelAnswerDe || notice,
    };
  }
  const ov = COURSE_OPEN_TASK_KOREAN_OVERLAY[task.id];
  return {
    prompt: task.promptKo || notice,
    constraints: ov?.constraintsKo || notice,
    rubricCriteria: ov?.rubricCriteriaKo || task.rubricCriteria.map((_, i) => `기준 ${i + 1}`),
    modelAnswerTranslation: ov?.modelAnswerKo || notice,
  };
}

/** Localize a held-out Placement question without altering answer index or Japanese options. */
export function localizePlacementQuestion(item: PlacementQuestion, lang: UiLanguage) {
  if (lang === 'en') {
    return {
      prompt: item.prompt,
      options: item.options,
      explanation: item.explanation,
    };
  }
  const notice = getMissingTranslationNotice(lang, 'assessments');
  if (lang === 'de') {
    const ovDe = getAssessmentDeOverlay(item.id);
    return {
      prompt: ovDe?.promptDe || notice,
      options:
        ovDe?.optionsDe && ovDe.optionsDe.length === item.options.length
          ? ovDe.optionsDe
          : item.options.every(isJapaneseOnlyOption)
            ? item.options
            : item.options.map((opt, i) => (isJapaneseOnlyOption(opt) ? opt : `Option ${i + 1}`)),
      explanation: ovDe?.explanationDe || notice,
    };
  }
  const ov = PLACEMENT_KOREAN_OVERLAY[item.id];
  return {
    prompt: item.promptKo || notice,
    options:
      ov?.optionsKo && ov.optionsKo.length === item.options.length
        ? ov.optionsKo
        : item.options.every(isJapaneseOnlyOption)
          ? item.options
          : item.options.map((opt, i) => (isJapaneseOnlyOption(opt) ? opt : `선택지 ${i + 1}`)),
    explanation: ov?.explanationKo || notice,
  };
}

export interface CourseAssessmentBriefingKoreanOverlay {
  measuredSkillsKo: string[];
  permittedAssistanceKo: string;
  scoringLimitsKo: string;
}

export interface CourseAssessmentBriefingGermanOverlay {
  titleDe: string;
  measuredSkillsDe: string[];
  permittedAssistanceDe: string;
  scoringLimitsDe: string;
}

export const COURSE_ASSESSMENT_BRIEFING_KO: Record<string, CourseAssessmentBriefingKoreanOverlay> = {
  'assess-a11': {
    measuredSkillsKo: ['기초 조사 (は・が・に・で・を)', '정중체 명사술어 및 동사', '짧은 안내문 독해'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다. 공식 평가 진행 중에는 후리가나와 번역이 비활성화됩니다.',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 자유 작문 과제는 기준표(루브릭) 자가 점검을 사용합니다.',
  },
  'assess-a12': {
    measuredSkillsKo: ['い·な형용사 과거 부정 활용', 'に 유무에 따른 시간 표현', '짧은 일정표 독해'],
    permittedAssistanceKo: '일본어 원문 지시만 제공되며 평가 중 힌트는 비활성화됩니다.',
    scoringLimitsKo: '객관식 독해 채점과 자가 점검 기반 산출 과제가 분리되어 기록됩니다.',
  },
  'assess-a21': {
    measuredSkillsKo: ['て형 허가·금지 표현', '가능형 구문', '초대·안내문 독해'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 요청문 작성은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-a22': {
    measuredSkillsKo: ['くれる vs あげる 시점 구분', '명사 수식절(관계절) 해석', '일상 조언 표현'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 조언 작성은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-b11': {
    measuredSkillsKo: ['양태 vs 전문 そうだ 구분', '간접·피해 수동 해석', '조건문 선택'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 경험 서술은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-b12': {
    measuredSkillsKo: ['〜ている vs 〜てある 구분', 'こと vs の 명사화', '근거를 갖춘 의견 표현'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 논리적 의견 작성은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-b21': {
    measuredSkillsKo: ['わけではない vs とは限らない 구분', '완곡한 거절과 단정 완화', '논지 뉘앙스 파악'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 한정된 주장 작성은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-b22': {
    measuredSkillsKo: ['존경어 vs 겸양어Ⅰ/Ⅱ 주체 구분', '격식 문어체 전환', '비즈니스 이메일 작성'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 공적 서신 작성은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-c11': {
    measuredSkillsKo: ['고급 범위·양보 구문', '암묵적 전제 및 지시어 해소', '제도·학술 산문 독해'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 근거 기반 해석 작성은 루브릭 자가 점검을 사용합니다.',
  },
  'assess-c12': {
    measuredSkillsKo: ['정밀한 단정 완화 (とまでは言えない / とも言い難い)', '다각적 시점 종합', '문체 일관성 유지'],
    permittedAssistanceKo: '일본어 원문만 제공됩니다 (후리가나·번역 비활성화).',
    scoringLimitsKo: '객관식 문항은 자동 채점되며, 종합 논술은 루브릭 자가 점검을 사용합니다 — 공식 C1 인증이 아닙니다.',
  },
};

export const COURSE_ASSESSMENT_BRIEFING_DE: Record<string, CourseAssessmentBriefingGermanOverlay> = {
  'assess-a11': {
    titleDe: 'A1.1 Kurstransfer-Test',
    measuredSkillsDe: ['Grundpartikeln (は・が・に・で・を)', 'Höfliche Nominalprädikate & Verben', 'Kurze Hinweistexte verstehen'],
    permittedAssistanceDe: 'Nur japanischer Quelltext. Furigana und Übersetzungen sind während der formellen Prüfung deaktiviert.',
    scoringLimitsDe: 'Multiple-Choice-Aufgaben werden objektiv ausgewertet; freie Schreibaufgaben nutzen die Kriterien-Selbstbewertung.',
  },
  'assess-a12': {
    titleDe: 'A1.2 Kurstransfer-Test',
    measuredSkillsDe: ['い- und な-Adjektive in Vergangenheit & Verneinung', 'Zeitangaben mit/ohne に', 'Kurze Terminpläne lesen'],
    permittedAssistanceDe: 'Nur japanische Aufgabenstellung; Hilfen bleiben während des Tests deaktiviert.',
    scoringLimitsDe: 'Objektives Leseverständnis und rubrikgestützte Sprachproduktion werden getrennt ausgewertet.',
  },
  'assess-a21': {
    titleDe: 'A2.1 Kurstransfer-Test',
    measuredSkillsDe: ['て-Form für Erlaubnis & Verbot', 'Potentialformen', 'Einladungen & Mitteilungen verstehen'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; höfliche Bitten nutzen die Rubrik-Selbstbewertung.',
  },
  'assess-a22': {
    titleDe: 'A2.2 Kurstransfer-Test',
    measuredSkillsDe: ['Perspektive bei くれる vs. あげる', 'Relativsätze (Nomenmodifikation)', 'Alltägliche Ratschläge formulieren'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; Ratschläge nutzen die Rubrik-Selbstbewertung.',
  },
  'assess-b11': {
    titleDe: 'B1.1 Kurstransfer-Test',
    measuredSkillsDe: ['Vermutung vs. Hörensagen mit そうだ', 'Indirektes & Betroffenheits-Passiv', 'Konditionalsätze sicher wählen'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; Erfahrungsberichte nutzen die Rubrik-Selbstbewertung.',
  },
  'assess-b12': {
    titleDe: 'B1.2 Kurstransfer-Test',
    measuredSkillsDe: ['〜ている vs. 〜てある unterscheiden', 'Nominalisierung mit こと vs. の', 'Begründete Meinungen äußern'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; begründete Stellungnahmen nutzen die Rubrik-Selbstbewertung.',
  },
  'assess-b21': {
    titleDe: 'B2.1 Kurstransfer-Test',
    measuredSkillsDe: ['わけではない vs. とは限らない', 'Indirekte Ablehnung & Relativierung', 'Argumentative Nuancen erkennen'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; differenzierte Argumente nutzen die Rubrik-Selbstbewertung.',
  },
  'assess-b22': {
    titleDe: 'B2.2 Kurstransfer-Test',
    measuredSkillsDe: ['Sonkeigo vs. Kenjōgo I/II (Subjektbezug)', 'Formelle Schriftsprache', 'Geschäftliche E-Mails verfassen'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; formelle Korrespondenz nutzt die Rubrik-Selbstbewertung.',
  },
  'assess-c11': {
    titleDe: 'C1.1 Kurstransfer-Test',
    measuredSkillsDe: ['Gehobene Geltungs- & Konzessivstrukturen', 'Implizite Voraussetzungen & Verweise', 'Institutionelle & akademische Prosa'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; belegbasierte Interpretationen nutzen die Rubrik-Selbstbewertung.',
  },
  'assess-c12': {
    titleDe: 'C1.2 Kurstransfer-Test',
    measuredSkillsDe: ['Präzise Abschwächung (とまでは言えない / とも言い難い)', 'Mehrperspektivische Synthese', 'Registerkonsistenz'],
    permittedAssistanceDe: 'Nur japanischer Quelltext (Furigana und Übersetzungen deaktiviert).',
    scoringLimitsDe: 'Objektive Aufgaben werden automatisch bewertet; Synthesen nutzen die Rubrik-Selbstbewertung — kein offizielles C1-Zertifikat.',
  },
};

export function localizeCourseAssessmentBriefing(
  bp: {
    id: string;
    title: string;
    titleKo: string;
    measuredSkills: string[];
    permittedAssistance: string;
    scoringLimits: string;
  },
  lang: UiLanguage
) {
  if (lang === 'en') {
    return {
      title: bp.title,
      measuredSkills: bp.measuredSkills,
      permittedAssistance: bp.permittedAssistance,
      scoringLimits: bp.scoringLimits,
    };
  }
  const notice = getMissingTranslationNotice(lang, 'assessments');
  if (lang === 'de') {
    const ovDe = COURSE_ASSESSMENT_BRIEFING_DE[bp.id];
    return {
      title: ovDe?.titleDe || notice,
      measuredSkills: ovDe?.measuredSkillsDe ?? [],
      permittedAssistance: ovDe?.permittedAssistanceDe ?? notice,
      scoringLimits: ovDe?.scoringLimitsDe ?? notice,
    };
  }
  const ov = COURSE_ASSESSMENT_BRIEFING_KO[bp.id];
  return {
    title: bp.titleKo || notice,
    measuredSkills: ov?.measuredSkillsKo ?? [],
    permittedAssistance: ov?.permittedAssistanceKo ?? notice,
    scoringLimits: ov?.scoringLimitsKo ?? notice,
  };
}

