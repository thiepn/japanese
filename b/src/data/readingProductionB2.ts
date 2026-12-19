import type { ReadingProductionPrompt } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Passage-Specific Reading Production Activities (B2.1, B2.2)
 * Count: 65 passages (100% grounded in passage content; zero title-only templates or mechanical slice fragments).
 */
export const READING_PRODUCTION_B2: Record<string, ReadingProductionPrompt> = {
  "read-b21-01": {
    "id": "rprod-read-b21-01",
    "readingId": "read-b21-01",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u01",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Tourism and Everyday Life in Historic Cities\", explain the specific dilemma presented in the passage (Commuter buses have become severely overcrowded for local residents) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「역사 도시의 관광과 일상생활」에서 제기된 구체적 쟁점(지역 주민의 통근 버스가 극심하게 혼잡해졌다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜をめぐって / 〜につれて / 〜ざるを得ない.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜をめぐって / 〜につれて / 〜ざるを得ない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "歴史的な街並みを守る一方で、観光振興をどう進めるかをめぐって議論が続いている。 一部の区域では、夜間の立ち入りを制限せざるを得ない状況に陥っている。 観光は地域の文化を世界へ伝える貴重な機会であるだけに、住民と来訪者の双方が尊重し合える仕組みが求められている。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Debate continues over how to promote tourism while preserving historic streetscapes. Certain districts have fallen into a situation where they have no choice but to restrict nighttime entry. Precisely because tourism is a precious opportunity to share local culture with the world, a framework where residents and visitors mutually respect one another is needed. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "역사적인 거리 풍경을 지키는 한편 관광 진흥을 어떻게 추진할지를 두고 논의가 이어지고 있다. 일부 구역에서는 야간 출입을 제한하지 않을 수 없는 상황에 빠졌다. 관광은 지역 문화를 세계에 알리는 소중한 기회인 만큼 주민과 방문객 쌍방이 서로 존중할 수 있는 제도가 요구되고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Tourism and Everyday Life in Historic Cities\" accurately",
      "Cites specific textual evidence (Commuter buses have become severely overcrowded for local residents) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜をめぐって / 〜につれて / 〜ざるを得ない)"
    ],
    "rubricKo": [
      "「역사 도시의 관광과 일상생활」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(지역 주민의 통근 버스가 극심하게 혼잡해졌다)를 인용했다",
      "B2.1 논리 연결 표현(〜をめぐって / 〜につれて / 〜ざるを得ない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-02": {
    "id": "rprod-read-b21-02",
    "readingId": "read-b21-02",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u08",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Bridging the Digital Divide\" (A municipal policy brief on supporting senior citizens with online services.): summarize the required action or policy point (Older residents could be left without essential public support) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「디지털 격차 해소하기」(고령자의 온라인 행정 서비스 지원을 다룬 시 정책 브리핑.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(고령자가 필요한 지원에서 소외될 우려가 있다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜において / 〜かねない / 〜に限らず).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜において / 〜かねない / 〜に限らず 구문을 포함하세요.",
    "modelAnswerJa": "行政手続きのオンライン化が進む中、情報格差の是正が急務となっている。 本事業は高齢者に限らず、操作に不安を抱くすべての市民を対象に相談員を配置する方針だ。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "As online digitization of administrative procedures advances, closing the digital divide has become an urgent priority. This initiative adopts a policy of stationing advisors for all residents who feel uncertain about digital operations, not limited to seniors. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "행정 절차의 온라인화가 진전되는 가운데 정보 격차 해소가 시급한 과제가 되었다. 본 사업은 고령자에 국한하지 않고 디지털 조작에 불안을 느끼는 모든 시민을 대상으로 상담원을 배치할 방침이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Bridging the Digital Divide\" (Older residents could be left without essential public support)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜において / 〜かねない / 〜に限らず)"
    ],
    "rubricKo": [
      "「디지털 격차 해소하기」의 핵심 실무·정책 쟁점(고령자가 필요한 지원에서 소외될 우려가 있다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜において / 〜かねない / 〜に限らず)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-03": {
    "id": "rprod-read-b21-03",
    "readingId": "read-b21-03",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u03",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Learning Craft Through Repetition\", explain the specific dilemma presented in the passage (When his master praised the calm luster of his third-year work) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「반복 속에서 익히는 장인의 기술」에서 제기된 구체적 쟁점(스승에게 3년 차 치고는 차분한 윤기를 낼 수 있게 되었다고 평가받았을 때)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜にもかかわらず / 〜つつも / 〜にしては.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜にもかかわらず / 〜つつも / 〜にしては 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "伝統工芸の修業は地味な作業の連続であるにもかかわらず、若い志願者は絶えない。 初めのうちは同じ下塗りを繰り返す日々に迷いを抱きつつも、手先は確実に素材の声を覚えていく。 三年目にしては落ち着いた艶を出せるようになったと師匠に評された日、積み重ねの意味を実感したという。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Despite traditional craft apprenticeship being a succession of understated tasks, young applicants continue to appear. Even while harboring doubts during days of repeating the same base coat, one’s fingertips steadily memorize the voice of the material. On the day his master remarked that he could achieve a remarkably composed luster for a third-year apprentice, he realized the meaning of steady accumulation. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "전통 공예 수련은 수수한 작업의 연속임에도 불구하고 젊은 지원자가 끊이지 않는다. 처음에는 같은 밑칠을 반복하는 나날에 망설임을 품으면서도 손끝은 착실히 소재의 목소리를 익혀 간다. 3년 차 치고는 차분한 윤기를 낼 수 있게 되었다고 스승에게 평가받은 날, 축적의 의미를 실감했다고 한다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Learning Craft Through Repetition\" accurately",
      "Cites specific textual evidence (When his master praised the calm luster of his third-year work) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜にもかかわらず / 〜つつも / 〜にしては)"
    ],
    "rubricKo": [
      "「반복 속에서 익히는 장인의 기술」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(스승에게 3년 차 치고는 차분한 윤기를 낼 수 있게 되었다고 평가받았을 때)를 인용했다",
      "B2.1 논리 연결 표현(〜にもかかわらず / 〜つつも / 〜にしては)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-ex01": {
    "id": "rprod-read-b21-ex01",
    "readingId": "read-b21-ex01",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u01",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Does Longer Study Always Mean Better Results?\", explain the specific dilemma presented in the passage (No — volume still matters, though contextual quality is decisive) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「공부 시간이 길면 반드시 성과가 좋을까?」에서 제기된 구체적 쟁점(아니요, 일정한 양 자체가 무의미한 것은 아니지만 맥락 속 질이 결정적이다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜とは限らない / 〜わけではない / 〜ないことはない (G228).",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜とは限らない / 〜わけではない / 〜ないことはない (G228) 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "語学学習において、勉強時間が長ければ長いほど確実に上達するとは限らない。 単語を機械的に繰り返し書くだけでも覚えられないことはないが、文脈の中で使ってこそ定着する。 時間の長さだけを競うのではなく、自分の弱点に意識的に向き合う質の高い反復が鍵となる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "In language learning, it is not necessarily the case that the longer one studies, the more reliably one improves. It is not impossible to memorize words merely by copying them mechanically, yet they truly stick only when used in context. Rather than competing purely on hours logged, high-quality repetition that consciously addresses one’s weak spots is the key. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "어학 학습에 있어 공부 시간이 길면 길수록 확실히 실력이 향상된다고 단정할 수는 없다. 단어를 기계적으로 반복해 쓰기만 해도 외우지 못하는 것은 아니지만, 문맥 속에서 사용해 보아야 비로소 정착된다. 시간의 길이만 겨루기보다 자신의 약점을 의식적으로 마주하는 질 높은 반복이 핵심이 된다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Does Longer Study Always Mean Better Results?\" accurately",
      "Cites specific textual evidence (No — volume still matters, though contextual quality is decisive) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜とは限らない / 〜わけではない / 〜ないことはない (G228))"
    ],
    "rubricKo": [
      "「공부 시간이 길면 반드시 성과가 좋을까?」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(아니요, 일정한 양 자체가 무의미한 것은 아니지만 맥락 속 질이 결정적이다)를 인용했다",
      "B2.1 논리 연결 표현(〜とは限らない / 〜わけではない / 〜ないことはない (G228))으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G226",
      "G227",
      "G228"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-ex02": {
    "id": "rprod-read-b21-ex02",
    "readingId": "read-b21-ex02",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u02",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Postponing the Outdoor Concert\" (An official committee notice explaining an unavoidable postponement.): summarize the required action or policy point (An approaching major typhoon made audience safety non-negotiable) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「야외 콘서트 부득이한 연기 안내」(안전상의 불가피한 연기 결정을 설명하는 공식 위원회 공지.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(대형 태풍 접근으로 안전을 경시할 수 없었기 때문에)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜ざるを得ない / 〜わけにはいかない / 〜ほかない).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜ざるを得ない / 〜わけにはいかない / 〜ほかない 구문을 포함하세요.",
    "modelAnswerJa": "大型台風の接近に伴い、今週末の野外音楽会は延期せざるを得なくなりました。 ご迷惑をおかけしますが、なにとぞご理解を賜りますようお願い申し上げます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "With the approach of a major typhoon, we have no choice but to postpone this weekend’s outdoor concert. We apologize for the inconvenience and sincerely ask for your kind understanding. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "대형 태풍의 접근에 따라 이번 주말 야외 음악회는 연기하지 않을 수 없게 되었습니다. 불편을 끼쳐 죄송하오며, 부디 너그러운 양해를 부탁드립니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Postponing the Outdoor Concert\" (An approaching major typhoon made audience safety non-negotiable)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜ざるを得ない / 〜わけにはいかない / 〜ほかない)"
    ],
    "rubricKo": [
      "「야외 콘서트 부득이한 연기 안내」의 핵심 실무·정책 쟁점(대형 태풍 접근으로 안전을 경시할 수 없었기 때문에)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜ざるを得ない / 〜わけにはいかない / 〜ほかない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G230",
      "G231",
      "G232"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-ex03": {
    "id": "rprod-read-b21-ex03",
    "readingId": "read-b21-ex03",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u06",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Urban Heat Islands & Green Rooftops\", explain the specific dilemma presented in the passage (They effectively lower rooftop and urban surface temperatures) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「도시 열섬 현상과 옥상 녹화」에서 제기된 구체적 쟁점(표면 온도를 낮추는 효과가 높기 때문에)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜に伴い / 〜ことから / 〜おそれがある.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜に伴い / 〜ことから / 〜おそれがある 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "都市部での高層ビルの増加に伴い、夜間でも気温が下がりにくい現象が顕著になっている。 建物の屋上に植物を植える取組みは、表面温度を下げる効果が高いことから注目を集めている。 単なる景観づくりにとどまらず、省エネや防災の観点からも普及が期待される。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Along with the rise of high-rise buildings in urban areas, the phenomenon of nighttime temperatures failing to drop has become pronounced. Initiatives to plant greenery on building rooftops are drawing attention because of their strong effect in lowering surface temperatures. Going beyond mere beautification, wider adoption is expected from energy-saving and disaster-resilience perspectives as well. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "도심 지역 고층 빌딩의 증가에 따라 야간에도 기온이 잘 내려가지 않는 현상이 두드러지고 있다. 건물 옥상에 식물을 심는 시도는 표면 온도를 낮추는 효과가 높다는 점에서 주목받고 있다. 단순한 경관 조성을 넘어 에너지 절약과 방재 관점에서도 확산이 기대된다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Urban Heat Islands & Green Rooftops\" accurately",
      "Cites specific textual evidence (They effectively lower rooftop and urban surface temperatures) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜に伴い / 〜ことから / 〜おそれがある)"
    ],
    "rubricKo": [
      "「도시 열섬 현상과 옥상 녹화」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(표면 온도를 낮추는 효과가 높기 때문에)를 인용했다",
      "B2.1 논리 연결 표현(〜に伴い / 〜ことから / 〜おそれがある)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G234",
      "G246",
      "G247"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-ex04": {
    "id": "rprod-read-b21-ex04",
    "readingId": "read-b21-ex04",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u07",
    "genre": "everyday",
    "taskKind": "stance",
    "promptEn": "In \"Craft Pottery Beyond Kyoto\", explain the specific dilemma presented in the passage (Fresh, adaptable pieces suited to modern dining tables) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「교토 너머로 뻗어 가는 도예 공예」에서 제기된 구체적 쟁점(시대착오적이기는커녕 오히려 현대 식탁에서 신선하게 빛난다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜に限らず / 〜ばかりか / 〜どころか.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜に限らず / 〜ばかりか / 〜どころか 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "伝統工芸としての焼き物は、京都や有田に限らず日本各地に独自の産地が息づいている。 時代遅れどころか、土の質感を生かした器は現代の食卓にこそ新鮮に映る。 産地を訪ねて職人と語らう旅は、物の背景を知る豊かな体験となる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "As a traditional craft, ceramics thrive in distinctive regional centers across Japan, not limited to Kyoto or Arita. Far from being outdated, vessels highlighting natural clay texture look strikingly fresh on modern dining tables. A journey to visit workshops and converse with artisans becomes a rich experience of understanding the story behind objects. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "전통 공예로서의 도자기는 교토나 아리타에 국한되지 않고 일본 각지에 독자적인 산지가 숨 쉬고 있다. 시대에 뒤떨어지기는커녕 흙의 질감을 살린 그릇은 현대 식탁에서 오히려 신선하게 비친다. 산지를 찾아 장인과 이야기를 나누는 여행은 사물의 배경을 이해하는 풍요로운 경험이 된다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Craft Pottery Beyond Kyoto\" accurately",
      "Cites specific textual evidence (Fresh, adaptable pieces suited to modern dining tables) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜に限らず / 〜ばかりか / 〜どころか)"
    ],
    "rubricKo": [
      "「교토 너머로 뻗어 가는 도예 공예」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(시대착오적이기는커녕 오히려 현대 식탁에서 신선하게 빛난다)를 인용했다",
      "B2.1 논리 연결 표현(〜に限らず / 〜ばかりか / 〜どころか)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G251",
      "G252",
      "G253"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-ex05": {
    "id": "rprod-read-b21-ex05",
    "readingId": "read-b21-ex05",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u09",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Diplomatic Refusal in a Client Negotiation\" (A polite workplace dialogue showcasing indirect hesitation and 〜かねる.): summarize the required action or policy point (Skipping verification could risk quality problems) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「거래처 협상에서의 완곡한 거절」(간접적 유보와 「〜かねる」를 구사하는 정중한 직장 대화.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(검증 공정을 생략하면 오히려 품질 문제가 생길 우려가 있어서)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜かねる / 〜かねない / クッション言葉).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜かねる / 〜かねない / クッション言葉 구문을 포함하세요.",
    "modelAnswerJa": "無理を承知でお願いしますが、納期を一週間早めていただくことは可能でしょうか。 ただ、優先度の高い前半部分のみ先に納品する形であれば検討できます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "I ask knowing it is demanding, but would it be possible to move the delivery date forward by one week? However, if we deliver just the high-priority first half ahead of schedule, we can consider that. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "무리인 줄 알면서 부탁드립니다만, 납기를 일주일 앞당겨 주실 수 있을까요? 다만 우선순위가 높은 전반부만 먼저 납품하는 형태라면 검토할 수 있습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Diplomatic Refusal in a Client Negotiation\" (Skipping verification could risk quality problems)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜かねる / 〜かねない / クッション言葉)"
    ],
    "rubricKo": [
      "「거래처 협상에서의 완곡한 거절」의 핵심 실무·정책 쟁점(검증 공정을 생략하면 오히려 품질 문제가 생길 우려가 있어서)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜かねる / 〜かねない / クッション言葉)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G236",
      "G261",
      "G263"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-ex06": {
    "id": "rprod-read-b21-ex06",
    "readingId": "read-b21-ex06",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u11",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Reading Dense Headlines & Policy Summaries\" (A municipal research digest demonstrating dense noun-modifying clauses (における・に関する・をめぐる).): summarize the required action or policy point (Over-reliance on digital channels alone for elderly and foreign residents) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「압축된 헤드라인과 정책 요약 읽기」(「における・に関する・をめぐる」 등 고밀도 명사 수식절을 담은 시 연구 요약.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(고령자와 외국인 주민에게 취약한 디지털 매체 편중)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜における / 〜に関する / 〜をめぐる).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜における / 〜に関する / 〜をめぐる 구문을 포함하세요.",
    "modelAnswerJa": "災害時における自治体の情報発信のあり方をめぐる議論が各地で進んでいる。 調査結果を踏まえて、音声放送とやさしい日本語を併用する仕組みが導入されつつある。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Discussions surrounding how municipalities disseminate information during disasters are advancing across regions. Based on survey results, systems combining audio broadcasts and plain Japanese are steadily being introduced. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "재해 시 지자체의 정보 발신 방식을 둘러싼 논의가 각지에서 진행되고 있다. 조사 결과를 바탕으로 음성 방송과 쉬운 일본어를 병행하는 체계가 도입되고 있다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Reading Dense Headlines & Policy Summaries\" (Over-reliance on digital channels alone for elderly and foreign residents)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜における / 〜に関する / 〜をめぐる)"
    ],
    "rubricKo": [
      "「압축된 헤드라인과 정책 요약 읽기」의 핵심 실무·정책 쟁점(고령자와 외국인 주민에게 취약한 디지털 매체 편중)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜における / 〜に関する / 〜をめぐる)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G271",
      "G272",
      "G273"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-01": {
    "id": "rprod-read-b21-b24-01",
    "readingId": "read-b21-b24-01",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u01",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Remote Work Is Not Uniformly Liberating\", explain the specific dilemma presented in the passage (Not everyone has a dedicated work room and keeping focus amid household noise is draining) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「재택근무가 모두에게 똑같이 자유로운 것은 아니다」에서 제기된 구체적 쟁점(업무 전용 방을 갖추기 어렵고 가족 생활 소음 속에서 집중을 유지하기 힘들어서)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜とは限らない / 〜わけではない / 〜ないわけでもない.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜とは限らない / 〜わけではない / 〜ないわけでもない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "通勤の負担を減らせる在宅勤務は多くの会社員に歓迎されているが、すべての働き手にとって快適だとは限らない。 かといって、毎日出社すれば職場の連携が自動的に良くなるわけでもない。 大切なのは制度を一律に押し付けることではなく、業務の性質と個人の状況に応じて選べる余地を残すことだろう。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Remote work, which reduces the burden of commuting, has been welcomed by many office workers, yet it is not necessarily comfortable for every employee. That said, commuting to the office every day does not automatically improve workplace coordination either. What matters is not imposing a uniform system on everyone, but preserving room to choose according to the nature of the work and individual circumstances. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "통근 부담을 줄여 주는 재택근무는 많은 직장인에게 환영받고 있지만, 모든 근로자에게 쾌적하다고 단정할 수는 없다. 그렇다고 해서 매일 출근한다고 직장의 협업이 저절로 좋아지는 것도 아니다. 중요한 것은 제도를 일률적으로 강요하는 것이 아니라 업무의 성격과 개인의 상황에 따라 선택할 수 있는 여지를 남기는 일일 것이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Remote Work Is Not Uniformly Liberating\" accurately",
      "Cites specific textual evidence (Not everyone has a dedicated work room and keeping focus amid household noise is draining) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜とは限らない / 〜わけではない / 〜ないわけでもない)"
    ],
    "rubricKo": [
      "「재택근무가 모두에게 똑같이 자유로운 것은 아니다」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(업무 전용 방을 갖추기 어렵고 가족 생활 소음 속에서 집중을 유지하기 힘들어서)를 인용했다",
      "B2.1 논리 연결 표현(〜とは限らない / 〜わけではない / 〜ないわけでもない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G226",
      "G227",
      "G228"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-02": {
    "id": "rprod-read-b21-b24-02",
    "readingId": "read-b21-b24-02",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u01",
    "genre": "everyday",
    "taskKind": "stance",
    "promptEn": "In \"Rethinking Cash-Only Shops in Tourist Districts\", explain the specific dilemma presented in the passage (Processing fees and equipment maintenance weigh heavily on low-priced items) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「관광지 현금 전용 노포를 다시 생각하다」에서 제기된 구체적 쟁점(단가가 낮은 상품을 소수 인원으로 팔 때 결제 수수료와 기기 유지비 부담이 적지 않아서)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜というわけではない / 〜ないわけではない / 〜にすぎない.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜というわけではない / 〜ないわけではない / 〜にすぎない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "観光地の商店街を歩くと、今でも「現金のみ」と貼り紙をした和菓子店や食堂に出会うことがある。 単価の低い商品を少人数で売る店にとって、決済手数料や機器の維持費は決して小さな負担ではないのである。 便利さは暮らしの一面にすぎず、利用者も店の事情を知ることで旅の見方が少し豊かになる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Walking through shopping streets in tourist areas, one still encounters traditional sweets shops and diners displaying “Cash Only” notices. For shops run by just a few people selling low-priced items, payment processing fees and terminal maintenance costs are by no means a minor burden. Convenience is merely one facet of daily life, and learning the circumstances behind a shop can enrich how travelers view a place. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "관광지 상점가를 걷다 보면 지금도 “현금만 가능”이라고 안내문을 붙여 둔 화과자 가게나 식당을 만나곤 한다. 단가가 낮은 상품을 소수의 인원으로 파는 가게에 결제 수수료와 기기 유지비는 결코 작은 부담이 아닌 것이다. 편리함은 삶의 한 측면에 지나지 않으며, 이용자 역시 가게의 사정을 이해함으로써 여행을 바라보는 시선이 조금 더 풍요로워진다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Rethinking Cash-Only Shops in Tourist Districts\" accurately",
      "Cites specific textual evidence (Processing fees and equipment maintenance weigh heavily on low-priced items) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜というわけではない / 〜ないわけではない / 〜にすぎない)"
    ],
    "rubricKo": [
      "「관광지 현금 전용 노포를 다시 생각하다」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(단가가 낮은 상품을 소수 인원으로 팔 때 결제 수수료와 기기 유지비 부담이 적지 않아서)를 인용했다",
      "B2.1 논리 연결 표현(〜というわけではない / 〜ないわけではない / 〜にすぎない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G227",
      "G229",
      "G230"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-03": {
    "id": "rprod-read-b21-b24-03",
    "readingId": "read-b21-b24-03",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u02",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Adjusting an Architectural Bid After Timber Costs Surged\" (An architectural firm’s memo explaining why a public civic center design must revise its materials budget.): summarize the required action or policy point (A sustained surge in imported timber prices since last autumn) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「목재 가격 급등에 따른 건축 설계 예산 조정」(공공 시민회관 설계의 자재 예산 재검토 사유를 설명하는 건축사무소 메모.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(지난해 가을부터 이어진 수입 목재 가격 급등)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜ざるを得ない / 〜ないわけにはいかない / 〜かねない).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜ざるを得ない / 〜ないわけにはいかない / 〜かねない 구문을 포함하세요.",
    "modelAnswerJa": "昨年秋から続く輸入木材の価格高騰により、市民交流館の実施設計について一部見直しを検討せざるを得ない状況となりました。 来週の定例会議にて修正見積りと工程表をご提示いたしますので、引き続きご指導のほどよろしくお願い申し上げます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Due to the surge in imported timber prices continuing since last autumn, we find ourselves compelled to review part of the working design for the civic exchange center. We will present the revised cost estimate and construction schedule at next week’s regular meeting, and we ask for your continued guidance. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "작년 가을부터 이어진 수입 목재 가격 급등으로 인해 시민교류관 실시 설계의 일부 재검토를 불가피하게 논의해야 하는 상황이 되었습니다. 다음 주 정례 회의에서 수정 견적과 공정표를 제시해 드리겠으니 계속해서 많은 지도 부탁드립니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Adjusting an Architectural Bid After Timber Costs Surged\" (A sustained surge in imported timber prices since last autumn)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜ざるを得ない / 〜ないわけにはいかない / 〜かねない)"
    ],
    "rubricKo": [
      "「목재 가격 급등에 따른 건축 설계 예산 조정」의 핵심 실무·정책 쟁점(지난해 가을부터 이어진 수입 목재 가격 급등)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜ざるを得ない / 〜ないわけにはいかない / 〜かねない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G231",
      "G232",
      "G233"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-04": {
    "id": "rprod-read-b21-b24-04",
    "readingId": "read-b21-b24-04",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u02",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Why Emergency Drills Must Be Rehearsed in the Rain\", explain the specific dilemma presented in the passage (Spots where puddles made passage difficult for wheelchairs) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「비 오는 날에도 대피 훈련을 연습해야 하는 이유」에서 제기된 구체적 쟁점(물웅덩이 때문에 휠체어 통행이 어려운 구간)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜ざるを得ない / 〜ないわけにはいかない / 〜とは限らない.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜ざるを得ない / 〜ないわけにはいかない / 〜とは限らない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "地域の防災訓練は雨が降ると中止になることが多いが、実際の災害は晴れた昼間に起きるとは限らない。 昨年、あえて小雨の中で訓練を実施したある地区では、水たまりで車椅子が通りにくい箇所が初めて発見された。 体育館での図上訓練と屋外点検を組み合わせることで、天候に左右されない実践的な備えが身につく。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Local disaster drills are often canceled when it rains, yet actual disasters do not necessarily strike on clear afternoons. In one district that deliberately held its drill in light rain last year, spots where puddles obstructed wheelchairs were discovered for the first time. By combining tabletop map exercises inside a gymnasium with outdoor route inspections, communities build practical readiness unaffected by the weather. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "지역 방재 훈련은 비가 오면 취소되는 경우가 많지만, 실제 재해가 맑은 낮에만 일어난다고 보장할 수 없다. 작년 일부러 가랑비 속에서 훈련을 실시한 어느 지구에서는 물웅덩이 때문에 휠체어가 지나기 어려운 구간이 처음으로 발견되었다. 체육관에서의 도상 훈련과 야외 점검을 결합함으로써 날씨에 좌우되지 않는 실천적인 대비 역량을 기를 수 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Why Emergency Drills Must Be Rehearsed in the Rain\" accurately",
      "Cites specific textual evidence (Spots where puddles made passage difficult for wheelchairs) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜ざるを得ない / 〜ないわけにはいかない / 〜とは限らない)"
    ],
    "rubricKo": [
      "「비 오는 날에도 대피 훈련을 연습해야 하는 이유」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(물웅덩이 때문에 휠체어 통행이 어려운 구간)를 인용했다",
      "B2.1 논리 연결 표현(〜ざるを得ない / 〜ないわけにはいかない / 〜とは限らない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G226",
      "G231",
      "G232"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-05": {
    "id": "rprod-read-b21-b24-05",
    "readingId": "read-b21-b24-05",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u03",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Explaining Delays on a Regional Railway Bridge Repair\" (A regional railway operator’s public announcement explaining why river-bridge reinforcement will take three extra weeks.): summarize the required action or policy point (Inspection revealed deeper internal pier corrosion requiring foundation reinforcement before rainy-season flooding) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「지방 철도 교량 보수 공사 연장 안내」(하천 교량 보강 공사가 3주 연장되는 사유를 설명하는 지방 철도사 공고.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(점검 중 교각 내부 부식이 확인되어 장마철 증수기에 대비해 기초부터 보강해야 해서)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜かねない / 〜おそれがある / 〜にちがいない).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜かねない / 〜おそれがある / 〜にちがいない 구문을 포함하세요.",
    "modelAnswerJa": "平素より山川電鉄をご利用いただき、誠にありがとうございます。現在実施中の第一鉄橋補修工事についてご報告申し上げます。 工事期間中は代行バスの本数を朝夕に増便し、定期券の有効期間も無料で延長いたしますので、駅窓口までお申し出ください。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Thank you sincerely for riding Yamakawa Electric Railway. We are writing to report on the ongoing repair work for the No. 1 Iron Bridge. During construction we will increase replacement bus frequency during morning and evening rush hours and extend commuter pass validity free of charge; please inquire at station counters. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "평소 야마카와 전철을 이용해 주셔서 진심으로 감사드립니다. 현재 진행 중인 제1철교 보수 공사에 대해 보고드립니다. 공사 기간 중에는 대체 버스 운행을 출퇴근 시간대에 증편하고 정기권 유효 기간도 무료로 연장해 드리오니 역 창구로 신청해 주시기 바랍니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Explaining Delays on a Regional Railway Bridge Repair\" (Inspection revealed deeper internal pier corrosion requiring foundation reinforcement before rainy-season flooding)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜かねない / 〜おそれがある / 〜にちがいない)"
    ],
    "rubricKo": [
      "「지방 철도 교량 보수 공사 연장 안내」의 핵심 실무·정책 쟁점(점검 중 교각 내부 부식이 확인되어 장마철 증수기에 대비해 기초부터 보강해야 해서)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜かねない / 〜おそれがある / 〜にちがいない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G233",
      "G234",
      "G235"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-06": {
    "id": "rprod-read-b21-b24-06",
    "readingId": "read-b21-b24-06",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u03",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"A Quiet Conversation Before Choosing Graduate School\" (A senior undergraduate seeking candid advice from her seminar professor about postponing job hunting to pursue research.): summarize the required action or policy point (She already has a job offer, but writing her thesis sparked a strong wish to continue research) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「대학원 진학을 앞두고 나눈 진솔한 상담」(취업을 미루고 연구를 이어 갈지 지도교수에게 솔직한 조언을 구하는 4학년 학생.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(이미 기업 내정을 받았지만 졸업 논문을 쓰며 연구를 계속하고 싶은 마음이 커졌다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜べきではないか / 〜ものだ / 〜わけだ).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜べきではないか / 〜ものだ / 〜わけだ 구문을 포함하세요.",
    "modelAnswerJa": "先生、進路のことで相談があります。民間企業から内定をいただいたのですが、卒業論文を書くうちに研究を続けたい気持ちが強くなってしまいました。 数年実務を経験してから研究に戻るという選択肢は思いつきませんでした。募集要項を調べたうえで、もう一度自分の計画を練り直してみます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Professor, I would like your advice on my future path. I received a job offer from a private company, yet while writing my graduation thesis, my desire to continue research has grown strong. I had not thought of returning to research after gaining a few years of practical work experience. After checking the admissions guidelines, I will rethink my plan. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "교수님, 진로 문제로 상의드릴 게 있습니다. 민간 기업에서 내정을 받았는데, 졸업 논문을 쓰다 보니 연구를 계속하고 싶다는 마음이 커져 버렸습니다. 몇 년 실무를 경험한 뒤에 연구로 돌아온다는 선택지는 미처 생각지 못했습니다. 모집 요강을 찾아본 뒤 제 계획을 다시 한번 가다듬어 보겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"A Quiet Conversation Before Choosing Graduate School\" (She already has a job offer, but writing her thesis sparked a strong wish to continue research)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜べきではないか / 〜ものだ / 〜わけだ)"
    ],
    "rubricKo": [
      "「대학원 진학을 앞두고 나눈 진솔한 상담」의 핵심 실무·정책 쟁점(이미 기업 내정을 받았지만 졸업 논문을 쓰며 연구를 계속하고 싶은 마음이 커졌다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜べきではないか / 〜ものだ / 〜わけだ)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G236",
      "G237",
      "G238"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-07": {
    "id": "rprod-read-b21-b24-07",
    "readingId": "read-b21-b24-07",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u04",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Conditions for Reviving Abandoned Rice Terraces\", explain the specific dilemma presented in the passage (Storing rainwater and helping prevent landslides) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「휴경 계단식 논을 되살리기 위한 조건」에서 제기된 구체적 쟁점(빗물을 저장해 산사태 등 토사 재해를 예방하는 역할)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜ないことには / 〜さえ〜ば / 〜以上は.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜ないことには / 〜さえ〜ば / 〜以上は 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "山間部に広がる棚田は美しい景観だけでなく、雨水を蓄えて土砂災害を防ぐ役割も担っている。 都市部からの体験参加者を募る試みも増えているが、一時的なイベントで終わらせないことには持続的な保全にはつながらない。 地域外の人が「オーナー制度」に加わった以上は、田植えの季節だけでなく地域の暮らし全体に寄り添う関係を築くことが期待されている。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Terraced rice paddies spreading across mountain hillsides not only create a striking landscape, they also store rainwater and help prevent landslides. Initiatives recruiting hands-on participants from cities are growing, yet unless they move beyond one-off events, they will not lead to sustainable preservation. Once people from outside the region join a terrace-owner program, expectations grow for them to build relationships that engage with local life year-round rather than only during rice planting. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "산간 지역에 펼쳐진 다랑논은 아름다운 경관뿐만 아니라 빗물을 저장해 토사 재해를 막아 주는 역할도 맡고 있다. 도시 지역의 체험 참가자를 모집하는 시도도 늘고 있지만, 일회성 행사로 끝내지 않아야 지속적인 보전으로 이어진다. 외지인이 ‘오너 제도’에 참여한 이상, 모내기 철뿐만 아니라 지역 주민의 삶 전반에 함께하는 관계를 쌓아 갈 것이 기대되고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Conditions for Reviving Abandoned Rice Terraces\" accurately",
      "Cites specific textual evidence (Storing rainwater and helping prevent landslides) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜ないことには / 〜さえ〜ば / 〜以上は)"
    ],
    "rubricKo": [
      "「휴경 계단식 논을 되살리기 위한 조건」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(빗물을 저장해 산사태 등 토사 재해를 예방하는 역할)를 인용했다",
      "B2.1 논리 연결 표현(〜ないことには / 〜さえ〜ば / 〜以上は)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G239",
      "G240",
      "G241"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-08": {
    "id": "rprod-read-b21-b24-08",
    "readingId": "read-b21-b24-08",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u04",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Reviewing Venue Rental Terms for a Charity Recital\" (An organizer’s briefing email summarizing key conditions in a municipal concert hall contract.): summarize the required action or policy point (Registering their vehicle license numbers in advance) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「자선 연주회 대관 계약 조건 점검」(시립 콘서트홀 계약의 핵심 조건을 정리한 주최 측 안내 이메일.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(사전에 차량 번호 신고)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜ない限り / 〜上は / 〜場合によっては).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜ない限り / 〜上は / 〜場合によっては 구문을 포함하세요.",
    "modelAnswerJa": "実行委員会の皆様、来月の慈善演奏会で使用する音楽堂の利用規約を確認しましたので要点を共有します。 出演者の車両情報は今週木曜日までに取りまとめたいと思いますので、各担当からのご連絡をお願いいたします。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Dear organizing committee members, I have reviewed the rental terms for the music hall we will use for next month’s charity recital and am sharing the key points. I would like to compile performers’ vehicle details by this Thursday, so please send in the information from each section. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "실행위원회 여러분, 다음 달 자선 연주회에 사용할 음악당 이용 규약을 확인하여 요점을 공유합니다. 출연자 차량 정보는 이번 주 목요일까지 취합하고자 하오니 각 담당자분께서는 회신 부탁드립니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Reviewing Venue Rental Terms for a Charity Recital\" (Registering their vehicle license numbers in advance)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜ない限り / 〜上は / 〜場合によっては)"
    ],
    "rubricKo": [
      "「자선 연주회 대관 계약 조건 점검」의 핵심 실무·정책 쟁점(사전에 차량 번호 신고)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜ない限り / 〜上は / 〜場合によっては)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G241",
      "G242",
      "G243"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-09": {
    "id": "rprod-read-b21-b24-09",
    "readingId": "read-b21-b24-09",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u05",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Even After Renovations, the Public Bathhouse Kept Its Mural\", explain the specific dilemma presented in the passage (The hand-painted Mount Fuji mural on the back wall of the bath hall) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「전면 리모델링 후에도 후지산 벽화를 남긴 목욕탕」에서 제기된 구체적 쟁점(욕실 안쪽 벽면의 손으로 그린 후지산 펜키화)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜にもかかわらず / 〜とはいえ / 〜たところで.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜にもかかわらず / 〜とはいえ / 〜たところで 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "自宅に風呂がある家庭が大半を占めるようになった今日にもかかわらず、下町の一角にある「松の湯」は夕方になると常連と若者で賑わう。 流行のおしゃれな内装に変えたところで、六十年間地域の記憶を見守ってきた風景を失えば銭湯らしさが薄れると三代目は考えたのである。 変えるべき設備は大胆に更新し、残すべき景色を丁寧に守る姿勢が、世代を越えた愛着を生んでいる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Even today, when the vast majority of households have their own baths, Matsu-no-Yu in a corner of the old downtown bustles every evening with regulars and young visitors alike. The third-generation owner believed that even if they switched to a trendy interior, losing the scene that had watched over sixty years of neighborhood memories would dilute what made it a true sento. This stance—boldly updating facilities that need change while carefully preserving scenes worth keeping—creates affection across generations. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "집에 욕실이 있는 가정이 대다수를 차지하게 된 오늘날임에도 불구하고, 서민가 한쪽에 자리한 ‘마쓰노유’는 저녁이 되면 단골과 젊은이들로 활기를 띤다. 유행하는 세련된 인테리어로 바꾼들 60년간 지역의 기억을 지켜봐 온 풍경을 잃으면 대중목욕탕다운 매력이 옅어진다고 3대 주인은 생각했던 것이다. 바꾸어야 할 설비는 과감히 새로 고치고 남겨야 할 풍경은 정성껏 지키는 태도가 세대를 초월한 애정을 낳고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Even After Renovations, the Public Bathhouse Kept Its Mural\" accurately",
      "Cites specific textual evidence (The hand-painted Mount Fuji mural on the back wall of the bath hall) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜にもかかわらず / 〜とはいえ / 〜たところで)"
    ],
    "rubricKo": [
      "「전면 리모델링 후에도 후지산 벽화를 남긴 목욕탕」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(욕실 안쪽 벽면의 손으로 그린 후지산 펜키화)를 인용했다",
      "B2.1 논리 연결 표현(〜にもかかわらず / 〜とはいえ / 〜たところで)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G244",
      "G245",
      "G246"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-10": {
    "id": "rprod-read-b21-b24-10",
    "readingId": "read-b21-b24-10",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u05",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Why Speed Alone Fails in Medical Interpreting\", explain the specific dilemma presented in the passage (Even one mistranslated term regarding pain or medication history can affect treatment decisions) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「의료 통역에서 속도만으로는 부족한 이유」에서 제기된 구체적 쟁점(통증이나 복약 이력 용어 하나만 잘못 옮겨도 치료 방침에 영향을 미칠 수 있어서)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜といっても / 〜にもかかわらず / 〜どころではない.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜といっても / 〜にもかかわらず / 〜どころではない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "二つの言語が流暢に話せるといっても、それだけで医療通訳を務められるわけではない。 不安を抱えた患者は専門用語を冷静に整理するどころではなく、言葉に詰まったり話が前後したりすることも珍しくない。 多文化共生が進む社会において、医療通訳の養成と適正な報酬体系の整備は急務と言える。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Even if someone can speak two languages fluently, that alone does not qualify them to serve as a medical interpreter. An anxious patient is in no state to organize medical terminology calmly, and it is not unusual for them to hesitate or jump back and forth in their story. In a society growing steadily more multicultural, training medical interpreters and establishing fair compensation structures can be called an urgent priority. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "두 언어를 유창하게 구사한다고 해도 그것만으로 의료 통역을 맡을 수 있는 것은 아니다. 불안을 안은 환자는 전문 용어를 차분히 정리할 여유가 없으며, 말이 막히거나 이야기의 순서가 뒤바뀌는 일도 드물지 않다. 다문화 공생이 진전되는 사회에서 의료 통역사 양성과 적정한 보수 체계 정비는 시급한 과제라 할 수 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Why Speed Alone Fails in Medical Interpreting\" accurately",
      "Cites specific textual evidence (Even one mistranslated term regarding pain or medication history can affect treatment decisions) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜といっても / 〜にもかかわらず / 〜どころではない)"
    ],
    "rubricKo": [
      "「의료 통역에서 속도만으로는 부족한 이유」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(통증이나 복약 이력 용어 하나만 잘못 옮겨도 치료 방침에 영향을 미칠 수 있어서)를 인용했다",
      "B2.1 논리 연결 표현(〜といっても / 〜にもかかわらず / 〜どころではない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G244",
      "G247",
      "G248"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-11": {
    "id": "rprod-read-b21-b24-11",
    "readingId": "read-b21-b24-11",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u06",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"How One Storm Reshaped a Coastal Town’s Evacuation Map\", explain the specific dilemma presented in the passage (They drove into flood-prone underpasses and got stuck) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「한 번의 폭풍이 바꾼 해안 마을의 재해 지도」에서 제기된 구체적 쟁점(침수되기 쉬운 지하차도에 차를 몰고 진입했다가 갇혔다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜ことから / 〜あまり / 〜た結果.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜ことから / 〜あまり / 〜た結果 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "五年前の台風で満潮と暴風が重なり、想定外の高潮が市街地の一部まで達したことから、町は防災計画の全面見直しに踏み切った。 住民への聞き取り調査を重ねた結果、従来の地図は文字が細かく、標高の違いが直感的に分かりにくいという課題が浮かび上がった。 紙の資料を配るだけで終わらせず、町の景色そのものに情報を組み込んだ工夫が、住民の意識を着実に変えつつある。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Because high tide coincided with storm winds five years ago and an unexpected storm surge reached parts of downtown, the town resolved to overhaul its disaster plan completely. As a result of repeated resident interviews, it emerged that the old map had tiny print and failed to show elevation differences intuitively. Rather than stopping at distributing paper pamphlets, embedding information into the townscape itself is steadily transforming residents’ awareness. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "5년 전 태풍 때 만조와 폭풍이 겹쳐 예상을 벗어난 해일이 시가지 일부까지 들이닥친 일을 계기로, 마을은 방재 계획을 전면 재검토하기로 결단했다. 주민 청취 조사를 거듭한 결과, 기존 지도는 글자가 작고 해발 고도 차이가 직관적으로 파악되지 않는다는 과제가 드러났다. 종이 자료 배포에 그치지 않고 마을 풍경 자체에 정보를 녹여 낸 궁리가 주민들의 의식을 착실히 바꾸어 가고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"How One Storm Reshaped a Coastal Town’s Evacuation Map\" accurately",
      "Cites specific textual evidence (They drove into flood-prone underpasses and got stuck) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜ことから / 〜あまり / 〜た結果)"
    ],
    "rubricKo": [
      "「한 번의 폭풍이 바꾼 해안 마을의 재해 지도」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(침수되기 쉬운 지하차도에 차를 몰고 진입했다가 갇혔다)를 인용했다",
      "B2.1 논리 연결 표현(〜ことから / 〜あまり / 〜た結果)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G249",
      "G250",
      "G251"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-12": {
    "id": "rprod-read-b21-b24-12",
    "readingId": "read-b21-b24-12",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u07",
    "genre": "everyday",
    "taskKind": "stance",
    "promptEn": "In \"From Elementary Pupils to Retirees: A Shared Choir’s Reach\", explain the specific dilemma presented in the passage (Sixty members spanning elementary pupils, office workers, and retired seniors) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「초등학생부터 은퇴자까지: 세대를 잇는 시민 합창단」에서 제기된 구체적 쟁점(초등학생부터 회사원·은퇴 고령자까지 폭넓은 세대의 60명)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜をはじめ / 〜に限らず / 〜にわたって.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜をはじめ / 〜に限らず / 〜にわたって 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "毎週土曜日の午後、市民会館の音楽室から力強い歌声が響いてきます。 曲目は日本の唱歌に限らず、映画音楽や外国語の民謡まで多彩に取り上げられています。 年末の定期演奏会では、地域の人々が顔を合わせる大切な交流の場にもなっています。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Every Saturday afternoon, resonant singing voices echo from the music room of the civic center. Their repertoire is not limited to traditional Japanese school songs; it spans everything from film scores to folk songs in foreign languages. Their year-end regular concert has also become a cherished gathering where neighbors see familiar faces and reconnect. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "매주 토요일 오후면 시민회관 음악실에서 힘찬 노랫소리가 울려 퍼집니다. 레퍼토리는 일본 동요에 국한되지 않고 영화 음악이나 외국어 민요까지 다채롭게 다루고 있습니다. 연말 정기 연주회는 지역 사람들이 얼굴을 마주하는 소중한 교류의 장이 되고 있습니다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"From Elementary Pupils to Retirees: A Shared Choir’s Reach\" accurately",
      "Cites specific textual evidence (Sixty members spanning elementary pupils, office workers, and retired seniors) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜をはじめ / 〜に限らず / 〜にわたって)"
    ],
    "rubricKo": [
      "「초등학생부터 은퇴자까지: 세대를 잇는 시민 합창단」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(초등학생부터 회사원·은퇴 고령자까지 폭넓은 세대의 60명)를 인용했다",
      "B2.1 논리 연결 표현(〜をはじめ / 〜に限らず / 〜にわたって)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G252",
      "G253",
      "G254"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-13": {
    "id": "rprod-read-b21-b24-13",
    "readingId": "read-b21-b24-13",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u07",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Why Maintenance Staff Joined the Library Redesign\" (A municipal project report detailing how involving custodial and technical staff prevented costly architectural flaws.): summarize the required action or policy point (Hanging large lights in a tall atrium would require scaffolding for bulb changes and raise maintenance costs) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「도서관 재설계에 시설 관리 직원들이 참여한 이유」(청소·설비 직원의 참여로 막대한 유지비 결함을 예방한 시 프로젝트 보고서.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(높은 아트리움 천장에 대형 조명을 달면 전구 교체 때마다 비계가 필요해 유지비가 불어난다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜のみならず / 〜ばかりか / 〜を通じて).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜のみならず / 〜ばかりか / 〜を通じて 구문을 포함하세요.",
    "modelAnswerJa": "中央図書館の改修計画では、建築家や司書のみならず、日々建物を支える清掃・設備管理スタッフも初期会議から参加した。 市では今後、他の公共施設の改修でも管理現場の視点を組み込む手順を標準化する方針である。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In the central library renovation plan, not only architects and librarians but also the custodial and facility maintenance staff who sustain the building daily joined from the earliest meetings. Going forward, the city plans to standardize the process of incorporating facility-management perspectives into renovations of other public buildings. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "중앙도서관 개보수 계획에서는 건축가와 사서뿐만 아니라 매일 건물을 지탱하는 청소·설비 관리 직원들도 초기 회의부터 참여했다. 시는 앞으로 다른 공공 시설 개보수에서도 관리 현장의 시각을 반영하는 절차를 표준화할 방침이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Why Maintenance Staff Joined the Library Redesign\" (Hanging large lights in a tall atrium would require scaffolding for bulb changes and raise maintenance costs)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜のみならず / 〜ばかりか / 〜を通じて)"
    ],
    "rubricKo": [
      "「도서관 재설계에 시설 관리 직원들이 참여한 이유」의 핵심 실무·정책 쟁점(높은 아트리움 천장에 대형 조명을 달면 전구 교체 때마다 비계가 필요해 유지비가 불어난다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜のみならず / 〜ばかりか / 〜を通じて)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G255",
      "G256",
      "G257"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-14": {
    "id": "rprod-read-b21-b24-14",
    "readingId": "read-b21-b24-14",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u08",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Weighing Restoration Costs Against Historical Value in Old Stations\", explain the specific dilemma presented in the passage (As looking beyond nostalgia toward civic pride and tourism potential) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「오래된 목조 역사의 복원 비용과 역사적 가치」에서 제기된 구체적 쟁점(단순한 향수를 넘어 마을의 자부심과 관광 자원 가능성을 내다보는 주장)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜に比べて / 〜というより / 〜に越したことはない.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜に比べて / 〜というより / 〜に越したことはない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "築九十年を迎えた木造駅舎の今後について、耐震補強をして残すか、機能的な新駅舎に建て替えるかで議論が続いている。 保存を望む声は単なる懐古趣味というより、町の誇りや観光資源としての可能性を見据えた主張である。 古い梁や外観を活かしながら内部をバリアフリー化する折衷案こそ、多くの住民の納得を得やすい解決策だろう。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Debate continues over the future of a ninety-year-old wooden station building: whether to reinforce it for earthquakes and preserve it, or rebuild a functional new station. Calls for preservation are less mere nostalgia than an argument looking ahead to civic pride and potential as a cultural tourism asset. A hybrid approach—preserving the historic beams and exterior while making the interior barrier-free—may be the solution most likely to win broad resident consensus. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "지어진 지 90년을 맞은 목조 역사의 향후 방안을 두고, 내진 보강을 해서 남길지 기능적인 신역사로 다시 지을지 논의가 이어지고 있다. 보존을 바라는 목소리는 단순한 회고 취미라기보다 마을의 자부심과 관광 자원으로서의 가능성을 내다본 주장이다. 오래된 대들보와 외관을 살리면서 내부를 무장애 공간으로 개조하는 절충안이야말로 많은 주민의 납득을 얻기 쉬운 해결책일 것이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Weighing Restoration Costs Against Historical Value in Old Stations\" accurately",
      "Cites specific textual evidence (As looking beyond nostalgia toward civic pride and tourism potential) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜に比べて / 〜というより / 〜に越したことはない)"
    ],
    "rubricKo": [
      "「오래된 목조 역사의 복원 비용과 역사적 가치」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(단순한 향수를 넘어 마을의 자부심과 관광 자원 가능성을 내다보는 주장)를 인용했다",
      "B2.1 논리 연결 표현(〜に比べて / 〜というより / 〜に越したことはない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G258",
      "G259",
      "G260"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-15": {
    "id": "rprod-read-b21-b24-15",
    "readingId": "read-b21-b24-15",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u08",
    "genre": "journal",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"Comparing Printed Timetables and Transit Apps on Mountain Lines\" (A rail traveler’s reflection after riding local trains through the northern Tohoku mountains.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (It lets you see the flow of the whole rail line at once and imagine spontaneous detours).",
    "promptKo": "「산간 노선에서 비교한 종이 시간표와 환승 앱」(도호쿠 북부 산간 완행열차를 여행한 뒤 적은 철도 여행자의 단상.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(노선 전체 흐름을 한눈에 보고 즉흥적인 들름길을 상상할 수 있다)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜に対して / 〜ほど〜はない / 〜わりに.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜に対して / 〜ほど〜はない / 〜わりに 표현을 활용하세요.",
    "modelAnswerJa": "普段の通勤では乗換検索アプリに頼りきりですが、先日の東北一人旅では久しぶりに紙のポケット時刻表を買いました。 さらに、山間部の区間では電波が届きにくいこともありますが、ページを開きながら「この駅で一時間降りてみよう」と寄り道を考える時間ほど楽しいものはありません。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "On my everyday commute I rely completely on transit-routing apps, yet on a recent solo trip to Tohoku I bought a paper pocket timetable for the first time in years. Furthermore, In mountain sections mobile reception can be spotty, and nothing is more enjoyable than flipping pages and planning a detour, thinking, “Let’s hop off at this station for an hour.” Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "평소 출퇴근 때는 환승 검색 앱에만 전적으로 의존하지만, 며칠 전 도호쿠 혼자 여행에서는 오랜만에 종이 포켓 시간표를 샀습니다. 나아가 산간 구간에서는 전파가 잘 잡히지 않는 경우도 있지만, 책장을 펼치며 “이 역에서 한 시간쯤 내려 볼까” 하고 샛길 여행을 궁리하는 시간만큼 즐거운 것도 없습니다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Comparing Printed Timetables and Transit Apps on Mountain Lines\" with its closing insight",
      "Cites a concrete detail from the passage (It lets you see the flow of the whole rail line at once and imagine spontaneous detours)",
      "Uses cohesive B2.1 syntax and consistent register (〜に対して / 〜ほど〜はない / 〜わりに)"
    ],
    "rubricKo": [
      "「산간 노선에서 비교한 종이 시간표와 환승 앱」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(노선 전체 흐름을 한눈에 보고 즉흥적인 들름길을 상상할 수 있다)를 정확히 근거로 제시했다",
      "B2.1 수준의 응집력 있는 구문(〜に対して / 〜ほど〜はない / 〜わりに)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G261",
      "G262",
      "G263"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-16": {
    "id": "rprod-read-b21-b24-16",
    "readingId": "read-b21-b24-16",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u09",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Gently Declining an Expanded Sponsorship Proposal\" (A cultural foundation manager diplomatically declining an event agency’s pitch to triple sponsorship spending.): summarize the required action or policy point (This fiscal year’s outreach budget has already been allocated) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「후원 증액 제안을 정중히 고사하기」(후원금을 세 배로 늘리자는 행사 대행사의 제안을 외교적으로 거절하는 문화재단 담당자.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(올해 홍보 예산 배분이 이미 확정되어 증액에 응하기 어렵기 때문에)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜かねる / 〜せっかくですが / 〜わけにはいかない).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜かねる / 〜せっかくですが / 〜わけにはいかない 구문을 포함하세요.",
    "modelAnswerJa": "今回の音楽祭ですが、特別協賛枠をご契約いただければ、会場正面に御社の大型パネルを掲出できます。ぜひご検討いただけませんか。 承知いたしました。長年お力添えいただいておりますので、まずは例年通りの形で進めさせていただきます。来年度の企画がまとまり次第、またお早めにご案内いたします。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "For this music festival, if you sign on for the special sponsor tier, we can display a large banner for your foundation at the main entrance. Would you consider it? Understood. Since you have supported us for many years, let us proceed in the usual format for now. Once next year’s plans take shape, we will reach out earlier. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "이번 음악제 말씀입니다만, 특별 협찬 등급으로 계약해 주시면 행사장 정면에 귀사의 대형 패널을 게시할 수 있습니다. 꼭 검토해 주시지 않겠습니까? 알겠습니다. 오랜 세월 힘을 보태 주고 계시니 우선 예년과 같은 형태로 진행하겠습니다. 내년도 기획이 정리되는 대로 좀 더 일찍 안내드리겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Gently Declining an Expanded Sponsorship Proposal\" (This fiscal year’s outreach budget has already been allocated)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜かねる / 〜せっかくですが / 〜わけにはいかない)"
    ],
    "rubricKo": [
      "「후원 증액 제안을 정중히 고사하기」의 핵심 실무·정책 쟁점(올해 홍보 예산 배분이 이미 확정되어 증액에 응하기 어렵기 때문에)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜かねる / 〜せっかくですが / 〜わけにはいかない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G264",
      "G265",
      "G266"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-17": {
    "id": "rprod-read-b21-b24-17",
    "readingId": "read-b21-b24-17",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u09",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Softening Feedback on a Colleague’s Draft Report\" (A senior analyst emailing constructive edits to a teammate before a client presentation.): summarize the required action or policy point (The conclusion phrasing sounds overly categorical given uneven regional response counts) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「동료의 보고서 초안에 부드럽게 피드백 전하기」(고객 발표를 앞두고 팀원에게 건설적 수정 의견을 메일로 전하는 선임 분석가.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(지역별 응답 수가 편중되어 있는데 결론 표현이 지나치게 단정적으로 들려 오해를 살 수 있다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜のではないだろうか / 〜てはどうだろうか / 〜かねない).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜のではないだろうか / 〜てはどうだろうか / 〜かねない 구문을 포함하세요.",
    "modelAnswerJa": "木村さん、顧客満足度調査の報告書案を拝見しました。短期間で膨大な回答を丁寧に集計してくださり、ありがとうございます。 グラフの見やすさは素晴らしいので、その一点だけ調整していただければ明日の提出に十分間に合うと思います。午後に十分ほど確認しましょうか。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Kimura-san, I reviewed your draft customer satisfaction report. Thank you for carefully tabulating such a large volume of responses in a short timeframe. The clarity of the charts is wonderful, so if you adjust just that one point, we should easily make tomorrow’s submission. Shall we check together for ten minutes this afternoon? Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "기무라 씨, 고객 만족도 조사 보고서 초안을 잘 보았습니다. 짧은 기간에 방대한 응답을 꼼꼼하게 집계해 주셔서 감사합니다. 그래프의 가독성은 훌륭하니 그 한 가지만 조정해 주시면 내일 제출에 충분히 맞출 수 있을 것 같습니다. 오후에 10분 정도 함께 확인해 볼까요? 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Softening Feedback on a Colleague’s Draft Report\" (The conclusion phrasing sounds overly categorical given uneven regional response counts)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜のではないだろうか / 〜てはどうだろうか / 〜かねない)"
    ],
    "rubricKo": [
      "「동료의 보고서 초안에 부드럽게 피드백 전하기」의 핵심 실무·정책 쟁점(지역별 응답 수가 편중되어 있는데 결론 표현이 지나치게 단정적으로 들려 오해를 살 수 있다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜のではないだろうか / 〜てはどうだろうか / 〜かねない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G233",
      "G267",
      "G268"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-18": {
    "id": "rprod-read-b21-b24-18",
    "readingId": "read-b21-b24-18",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u10",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Navigating Tone Between Headquarters and a Factory Floor\" (A newly assigned liaison engineer learning from a veteran plant supervisor how register shapes trust on the factory floor.): summarize the required action or policy point (Reading headquarters jargon directly sounded like handing down orders and created distance) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「본사와 공장 현장 사이의 말투 조율하기」(베테랑 공장 반장에게 현장 신뢰를 얻는 어조의 중요성을 배우는 신임 연락 담당자.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(본사 기획서의 전문 용어를 그대로 읽어 내려가니 명령받는 것처럼 들려 거리감이 생겼기 때문에)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (〜というより / 〜ものだ / 〜次第だ).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜というより / 〜ものだ / 〜次第だ 구문을 포함하세요.",
    "modelAnswerJa": "工場長、昨日の工程改善の説明会ですが、丁寧に話したつもりなのに、現場の方々の反応が少し硬かったように感じました。 よく分かりました。次回の打ち合わせでは、まず現場のラインを見せていただきながら、困っている点を伺うところから始めてみます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Plant Manager, at yesterday’s briefing on workflow improvements, even though I tried to speak politely, the floor staff’s reaction felt a bit stiff. I understand clearly. At the next meeting, I will begin by observing the assembly line and asking where the pain points are. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "공장장님, 어제 공정 개선 설명회에서 정중하게 말씀드린다고 했는데도 현장 분들의 반응이 다소 굳어 있었던 것 같았습니다. 잘 알겠습니다. 다음 미팅에서는 먼저 현장 라인을 둘러보면서 어려움이 있는 부분부터 여쭙는 것으로 시작해 보겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Navigating Tone Between Headquarters and a Factory Floor\" (Reading headquarters jargon directly sounded like handing down orders and created distance)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (〜というより / 〜ものだ / 〜次第だ)"
    ],
    "rubricKo": [
      "「본사와 공장 현장 사이의 말투 조율하기」의 핵심 실무·정책 쟁점(본사 기획서의 전문 용어를 그대로 읽어 내려가니 명령받는 것처럼 들려 거리감이 생겼기 때문에)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(〜というより / 〜ものだ / 〜次第だ)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G259",
      "G269",
      "G270"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-19": {
    "id": "rprod-read-b21-b24-19",
    "readingId": "read-b21-b24-19",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u11",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Reading Dense Municipal Flood-Zone Advisories\" (A civic literacy guide helping residents parse long noun-modifying clauses in official municipal weather bulletins.): summarize the required action or policy point (Because they prioritize legal and geographical precision) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「고밀도 시 침수 구역 특보 문장 읽어 내기」(공식 기상·방재 공고의 긴 명사 수식절을 해독하는 시민 문해 가이드.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(법적·지리적 정확성을 중시하기 때문에)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.1) with appropriate keigo or discourse framing (複雑連体修飾 / 〜に伴い / 〜に際して).",
    "constraintsKo": "B2.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 複雑連体修飾 / 〜に伴い / 〜に際して 구문을 포함하세요.",
    "modelAnswerJa": "台風の接近に伴い市役所から発出される避難情報は、正確さを重視するため一文が長くなりやすい。 平常時のうちに自宅の該当区域と指定避難所を確認しておけば、緊急時にも落ち着いて通知を読み解くことができる。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Evacuation advisories issued by city hall as a typhoon approaches prioritize precision and therefore tend to have long sentences. If you verify your home’s zone classification and designated shelter during calm times, you can read urgent bulletins calmly when an emergency strikes. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "태풍 접근에 따라 시청에서 발령하는 대피 정보는 정확성을 중시하기 때문에 한 문장이 길어지기 쉽다. 평상시에 집의 해당 구역과 지정 대피소를 확인해 두면 긴급 상황에서도 침착하게 통지문을 읽어 낼 수 있다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Reading Dense Municipal Flood-Zone Advisories\" (Because they prioritize legal and geographical precision)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.1 formal/keigo register (複雑連体修飾 / 〜に伴い / 〜に際して)"
    ],
    "rubricKo": [
      "「고밀도 시 침수 구역 특보 문장 읽어 내기」의 핵심 실무·정책 쟁점(법적·지리적 정확성을 중시하기 때문에)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.1 격식체·경어(複雑連体修飾 / 〜に伴い / 〜に際して)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G271",
      "G272",
      "G273"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-20": {
    "id": "rprod-read-b21-b24-20",
    "readingId": "read-b21-b24-20",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u11",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"The Violin Repairer Who Listens Before Touching the Wood\" (A quiet literary profile of an elderly luthier in Matsumoto who repairs century-old instruments.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (He holds it to the light to inspect its worn neck sheen and fine scratches before touching tools).",
    "promptKo": "「나무에 손을 대기 전에 먼저 귀 기울이는 바이올린 수리공」(100년 된 악기를 수리하는 마쓰모토 노장인의 고요한 인물 르포.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(도구를 들기 전에 빛에 비추어 연주자의 손때 묻은 목 부분 윤기와 미세한 흠집을 살핀다)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 複雑連体修飾 / 〜かのようだ / 〜つつ.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 複雑連体修飾 / 〜かのようだ / 〜つつ 표현을 활용하세요.",
    "modelAnswerJa": "松本の静かな住宅街に工房を構える佐久間さんは、全国から送られてくる古いバイオリンを修理して四十年になる。 さらに、薄い表板を指先で軽く叩く姿は、まるで木の奥に眠る声を尋ねているかのようである。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "Sakuma-san, who keeps a workshop in a quiet residential quarter of Matsumoto, has spent forty years repairing old violins sent from across the country. Furthermore, The sight of him lightly tapping the thin top plate with his fingertips looks almost as if he were questioning a voice sleeping deep inside the wood. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "마쓰모토의 조용한 주택가에 공방을 두고 있는 사쿠마 씨는 전국에서 보내오는 오래된 바이올린을 수리해 온 지 40년이 된다. 나아가 얇은 앞판을 손끝으로 가볍게 두드리는 모습은 마치 나무 깊은 곳에 잠든 목소리에 말을 거는 듯하다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"The Violin Repairer Who Listens Before Touching the Wood\" with its closing insight",
      "Cites a concrete detail from the passage (He holds it to the light to inspect its worn neck sheen and fine scratches before touching tools)",
      "Uses cohesive B2.1 syntax and consistent register (複雑連体修飾 / 〜かのようだ / 〜つつ)"
    ],
    "rubricKo": [
      "「나무에 손을 대기 전에 먼저 귀 기울이는 바이올린 수리공」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(도구를 들기 전에 빛에 비추어 연주자의 손때 묻은 목 부분 윤기와 미세한 흠집을 살핀다)를 정확히 근거로 제시했다",
      "B2.1 수준의 응집력 있는 구문(複雑連体修飾 / 〜かのようだ / 〜つつ)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G271",
      "G274",
      "G275"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b21-b24-21": {
    "id": "rprod-read-b21-b24-21",
    "readingId": "read-b21-b24-21",
    "revision": 1,
    "level": "B2.1",
    "unitId": "b21-u12",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Should Cities Subsidize Nighttime Childcare Centers?\", explain the specific dilemma presented in the passage (Parents in essential night-shift fields may be forced to quit, worsening labor shortages) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「지자체는 야간 보육 시설에 보조금을 지원해야 할까?」에서 제기된 구체적 쟁점(필수 야간 근무 전문직 부모들이 퇴직할 수밖에 없어 사회 전체의 인력난이 심화된다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜をめぐって / 〜という見方もある / 〜べきである.",
    "constraintsKo": "B2.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜をめぐって / 〜という見方もある / 〜べきである 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "医療や物流、介護など夜間にも社会を支える職種が増えるなか、夜間保育への公的支援を拡充すべきかをめぐって議論が続いている。 一方で、夜間保育の整備に偏ると長時間労働を前提とした働き方が固定化しかねないという見方もある。 企業の勤務体制改善と並行しながら、真に必要な家庭へ質の高い夜間保育を届ける二重の支援策を進めるべきである。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "As professions supporting society at night—such as healthcare, logistics, and eldercare—grow, debate continues over whether cities should expand public subsidies for nighttime childcare. On the other hand, there is also the view that focusing heavily on nighttime childcare risks entrenching work practices predicated on long hours. Alongside reforming corporate shift practices, cities should pursue a dual policy that delivers high-quality nighttime care to families who genuinely need it. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "의료와 물류, 돌봄 등 야간에도 사회를 지탱하는 직종이 늘어나는 가운데, 야간 보육에 대한 공적 지원을 확충해야 하는지를 두고 논의가 이어지고 있다. 한편 야간 보육 정비에만 치우치면 장시간 노동을 전제로 한 근로 방식이 고착화될 우려가 있다는 시각도 있다. 기업의 근무 체계 개선과 병행하면서, 진정으로 필요한 가정에 질 높은 야간 보육을 제공하는 이중 지원책을 추진해야 한다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Should Cities Subsidize Nighttime Childcare Centers?\" accurately",
      "Cites specific textual evidence (Parents in essential night-shift fields may be forced to quit, worsening labor shortages) rather than generalities",
      "States a qualified personal stance using B2.1 connectors (〜をめぐって / 〜という見方もある / 〜べきである)"
    ],
    "rubricKo": [
      "「지자체는 야간 보육 시설에 보조금을 지원해야 할까?」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(필수 야간 근무 전문직 부모들이 퇴직할 수밖에 없어 사회 전체의 인력난이 심화된다)를 인용했다",
      "B2.1 논리 연결 표현(〜をめぐって / 〜という見方もある / 〜べきである)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G276",
      "G278",
      "G280"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-01": {
    "id": "rprod-read-b22-01",
    "readingId": "read-b22-01",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u11",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Formal Incident Report & Corrective Plan\" (An executive client email apologizing for a system outage and outlining reforms.): summarize the required action or policy point (Overhauling its monitoring framework based on the root-cause findings and submitting a detailed report promptly) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「공식 장애 보고 및 재발 방지 대책」(시스템 장애를 사과하고 근본 개혁 방안을 밝히는 임원급 고객 메일.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(원인 조사 결과를 바탕으로 감시 체계를 근본적으로 재정비하고 상세 보고서를 제출한다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜を機に / 〜を踏まえて / 〜次第).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を機に / 〜を踏まえて / 〜次第 구문을 포함하세요.",
    "modelAnswerJa": "平素は格別のご高配を賜り、厚くお礼申し上げます。 詳細な報告書がまとまり次第、速やかにご提出いたしますので、何卒ご容赦のほどよろしくお願いいたします。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "We express our deepest gratitude for your extraordinary ongoing patronage. As soon as the detailed report is compiled, we will submit it promptly; we humbly ask for your understanding. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "평소 각별한 성원을 보내 주셔서 깊이 감사드립니다. 상세한 보고서가 정리되는 대로 신속히 제출하겠사오니 부디 너그러이 양해해 주시기를 부탁드립니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Formal Incident Report & Corrective Plan\" (Overhauling its monitoring framework based on the root-cause findings and submitting a detailed report promptly)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜を機に / 〜を踏まえて / 〜次第)"
    ],
    "rubricKo": [
      "「공식 장애 보고 및 재발 방지 대책」의 핵심 실무·정책 쟁점(원인 조사 결과를 바탕으로 감시 체계를 근본적으로 재정비하고 상세 보고서를 제출한다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜を機に / 〜を踏まえて / 〜次第)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-02": {
    "id": "rprod-read-b22-02",
    "readingId": "read-b22-02",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u05",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Architecture as Community Commons\", explain the specific dilemma presented in the passage (Pedestrian traffic in the surrounding shopping district increased significantly) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「공동체 광장으로서의 건축」에서 제기된 구체적 쟁점(주변 상점가의 보행자 수가 대폭 증가했다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜から見て / 〜と言わざるを得ない / 〜どころか.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜から見て / 〜と言わざるを得ない / 〜どころか 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "地方都市に新設された木造図書館は、単に本を貸し出す施設どころか、多世代が集う広場として機能している。 利用統計から見て、開館後一年で周辺商店街の歩行者数も大幅に増加したことが確認された。 維持費だけを理由に公共空間の価値を測るのは、視野が狭いと言わざるを得ない。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Far from being a facility that merely lends books, the newly built timber library in the regional city functions as a plaza where multiple generations gather. Looking at usage statistics, it was confirmed that pedestrian traffic in the surrounding shopping district also rose significantly within a year of opening. One cannot help but say that judging the value of public space solely by maintenance cost is narrow-sighted. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "지방 도시에 새로 지어진 목조 도서관은 단순히 책을 빌려주는 시설이기는커녕 다세대가 모이는 광장으로 기능하고 있다. 이용 통계로 볼 때 개관 후 1년 만에 주변 상점가의 보행자 수 역시 대폭 증가한 사실이 확인되었다. 유지비만을 이유로 공공 공간의 가치를 재단하는 것은 시야가 좁다고 하지 않을 수 없다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Architecture as Community Commons\" accurately",
      "Cites specific textual evidence (Pedestrian traffic in the surrounding shopping district increased significantly) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜から見て / 〜と言わざるを得ない / 〜どころか)"
    ],
    "rubricKo": [
      "「공동체 광장으로서의 건축」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(주변 상점가의 보행자 수가 대폭 증가했다)를 인용했다",
      "B2.2 논리 연결 표현(〜から見て / 〜と言わざるを得ない / 〜どころか)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-03": {
    "id": "rprod-read-b22-03",
    "readingId": "read-b22-03",
    "revision": 2,
    "level": "B2.2",
    "unitId": "b22-u09",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Fieldwork Before Policy\" (an interview excerpt with a regional revitalization director): summarize the core principle (actually walking the area and listening directly to local residents) and state a measured professional commitment in 2–3 sentences.",
    "promptKo": "「정책 수립에 앞선 현장 조사」(지역 활성화 추진 책임자와의 인터뷰 발췌)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 원칙(직접 현장을 걸으며 주민들의 이야기를 듣는 것)을 정리한 뒤 실무적 대응 방침을 2~3문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate discourse framing (〜にあたって / 〜ないことには / 〜た以上は).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜にあたって / 〜ないことには / 〜た以上は 구문을 모두 포함하세요.",
    "modelAnswerJa": "新たな地域活性化計画の策定にあたっては、実際に現地を歩いて住民の声を直接聞かないことには本当の課題は見えてきません。一度責任者を引き受けた以上は、短期の成果に惑わされず十年後を見据えた基盤を関係部門と連携して築いてまいる所存です。",
    "modelAnswerEn": "In formulating a new regional revitalization plan, true local issues cannot come into view unless we actually walk the area and listen directly to residents’ voices. Having accepted responsibility for this initiative, I intend to work with relevant departments to build a foundation looking ten years ahead without being swayed by short-term metrics.",
    "modelAnswerKo": "새로운 지역 활성화 계획을 수립하는 데 있어서는 직접 현장을 걸으며 주민들의 목소리를 듣지 않고서는 진정한 과제가 보이지 않습니다. 한번 책임자를 맡은 이상 단기 성과에 흔들리지 않고 관련 부서와 협력하여 10년 뒤를 내다보는 기반을 다져 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core principle in \"Fieldwork Before Policy\" (actually walking the area and listening directly to local residents)",
      "Commits to a clear, realistic long-term professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register incorporating 〜にあたって, 〜ないことには, and 〜た以上は"
    ],
    "rubricKo": [
      "「정책 수립에 앞선 현장 조사」의 핵심 원칙(직접 현장을 걸으며 주민들의 이야기를 듣는 것)을 정확히 요약했다",
      "단기 성과에 치우치지 않는 구체적이고 책임 있는 장기 대응 방침을 제시했다",
      "B2.2 격식체·경어와 〜にあたって, 〜ないことには, 〜た以上は 구문을 일관되게 지켰다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-ex01": {
    "id": "rprod-read-b22-ex01",
    "readingId": "read-b22-ex01",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u01",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Welcoming a Visiting Professor to Campus\" (A formal university secretariat email pairing 尊敬語 (respectful) and 謙譲語 (humble).): summarize the required action or policy point (Sato and the International Exchange Office) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「초빙 교수 캠퍼스 영접 안내」(존경어(尊敬語)와 겸양어(謙譲語)를 정교하게 짝지은 대학 사무국 공식 이메일.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(사토와 국제교류실 측)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (いらっしゃる・おっしゃる・ご覧になる / 伺う・拝見する・参る / 〜ていただけますでしょうか).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 いらっしゃる・おっしゃる・ご覧になる / 伺う・拝見する・参る / 〜ていただけますでしょうか 구문을 포함하세요.",
    "modelAnswerJa": "山本先生、平素より大変お世話になっております。国際交流課の佐藤と申します。 到着時刻にご変更がございましたら、遠慮なくお知らせいただけますでしょうか。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Professor Yamamoto, thank you for your continued support. My name is Sato from the International Exchange Office. Should there be any change to your arrival time, could you please let us know without hesitation? Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "야마모토 교수님, 평소 대단히 신세를 많이 지고 있습니다. 국제교류과의 사토라고 합니다. 도착 시각에 변경 사항이 있으시면 부담 없이 알려 주실 수 있으실까요? 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Welcoming a Visiting Professor to Campus\" (Sato and the International Exchange Office)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (いらっしゃる・おっしゃる・ご覧になる / 伺う・拝見する・参る / 〜ていただけますでしょうか)"
    ],
    "rubricKo": [
      "「초빙 교수 캠퍼스 영접 안내」의 핵심 실무·정책 쟁점(사토와 국제교류실 측)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(いらっしゃる・おっしゃる・ご覧になる / 伺う・拝見する・参る / 〜ていただけますでしょうか)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G281",
      "G285",
      "G289"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-ex02": {
    "id": "rprod-read-b22-ex02",
    "readingId": "read-b22-ex02",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u04",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Reforming Spoken Notes into an Executive Memo\" (A formal quarterly summary using 〜である, 連用中止法 (stem-pause coordination), and 〜において.): summarize the required action or policy point (Simplified onboarding and expanded initial support) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「구두 메모를 임원 보고서로 다듬기」(「〜である」, 연용중지법, 「〜において」를 활용한 공식 분기 요약문.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(도입 절차 간소화와 초기 지원 체계 확충)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜である / 連用中止法 / 〜において).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜である / 連用中止法 / 〜において 구문을 포함하세요.",
    "modelAnswerJa": "本四半期において、新規顧客獲得数は前年同期を二割上回り、目標を達成した。 次期は継続利用支援を重点施策とし、部門間の連携を強化する方針である。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In this quarter, new customer acquisitions exceeded the same period last year by 20 percent, achieving our target. Next term, we will make retention support our priority measure and strengthen interdepartmental coordination. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "이번 분기 신규 고객 확보 수는 전년 동기 대비 20%를 상회하며 목표를 달성하였다. 차기에는 지속 이용 지원을 중점 시책으로 삼아 부서 간 연계를 강화할 방침이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Reforming Spoken Notes into an Executive Memo\" (Simplified onboarding and expanded initial support)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜である / 連用中止法 / 〜において)"
    ],
    "rubricKo": [
      "「구두 메모를 임원 보고서로 다듬기」의 핵심 실무·정책 쟁점(도입 절차 간소화와 초기 지원 체계 확충)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜である / 連用中止法 / 〜において)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G293",
      "G294",
      "G295"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-ex03": {
    "id": "rprod-read-b22-ex03",
    "readingId": "read-b22-ex03",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u06",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Evidence-Based Sleep Research Summary\", explain the specific dilemma presented in the passage (Shorter time to fall asleep) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「근거 기반 수면 연구 요약」에서 제기된 구체적 쟁점(잠드는 데 걸리는 시간(입면 시간) 단축)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜に基づいて / 〜に応じて / 〜の結果として.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜に基づいて / 〜に応じて / 〜の結果として 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "三千人を対象とした調査に基づいて、就寝前の光環境と睡眠の質の関係が分析された。 ただし、最適な睡眠時間は年齢や生活リズムに応じて異なるため、一律の基準は設けにくい。 継続的な記録の結果として、自分に合う習慣を見極めることが重要といえる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Based on a survey of 3,000 participants, the relationship between pre-sleep lighting and sleep quality was analyzed. However, since optimal sleep duration varies according to age and daily rhythm, a uniform standard is difficult to set. As a result of consistent tracking, identifying habits suited to oneself can be called essential. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "3천 명을 대상으로 한 조사에 근거하여 취침 전 조명 환경과 수면의 질의 관계가 분석되었다. 다만 최적의 수면 시간은 연령과 생활 리듬에 따라 다르기 때문에 일률적인 기준을 세우기 어렵다. 지속적인 기록의 결과로서 자신에게 맞는 습관을 파악하는 것이 중요하다고 할 수 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Evidence-Based Sleep Research Summary\" accurately",
      "Cites specific textual evidence (Shorter time to fall asleep) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜に基づいて / 〜に応じて / 〜の結果として)"
    ],
    "rubricKo": [
      "「근거 기반 수면 연구 요약」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(잠드는 데 걸리는 시간(입면 시간) 단축)를 인용했다",
      "B2.2 논리 연결 표현(〜に基づいて / 〜に応じて / 〜の結果として)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G301",
      "G302",
      "G303"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-ex04": {
    "id": "rprod-read-b22-ex04",
    "readingId": "read-b22-ex04",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u07",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Scholarship Application Terms & Conditions\" (An official scholarship eligibility notice using 〜に際して, 〜を問わず, and 〜次第.): summarize the required action or policy point (No, it is open regardless of major or nationality) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「장학금 지원 자격 및 심사 안내」(「〜に際して / 〜を問わず / 〜次第」를 사용한 공식 장학금 모집 요강.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(아니요, 전공 분야와 국적을 불문하고 지원할 수 있다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜に際して / 〜を問わず / 〜次第).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜に際して / 〜を問わず / 〜次第 구문을 포함하세요.",
    "modelAnswerJa": "本奨学金は、専攻分野や国籍を問わず、日本での研究を志す学生を対象とする。 なお、申請内容に虚偽が認められた場合は、採用を取り消すことがある。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "This scholarship targets students aspiring to conduct research in Japan, regardless of academic major or nationality. Furthermore, if falsification is found in the application contents, selection may be revoked. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "본 장학금은 전공 분야나 국적을 불문하고 일본에서의 연구를 지망하는 학생을 대상으로 한다. 아울러 신청 내용에 허위가 확인될 경우 선발이 취소될 수 있다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Scholarship Application Terms & Conditions\" (No, it is open regardless of major or nationality)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜に際して / 〜を問わず / 〜次第)"
    ],
    "rubricKo": [
      "「장학금 지원 자격 및 심사 안내」의 핵심 실무·정책 쟁점(아니요, 전공 분야와 국적을 불문하고 지원할 수 있다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜に際して / 〜を問わず / 〜次第)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G306",
      "G307",
      "G308"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-ex05": {
    "id": "rprod-read-b22-ex05",
    "readingId": "read-b22-ex05",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u09",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Tourism Growth in Historic Districts\", explain the specific dilemma presented in the passage (Stronger local economy and easier funding for historic preservation) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「역사 지구 관광 성장의 명암」에서 제기된 구체적 쟁점(지역 경제 활성화와 전통 건축 보존 자금 확보 용이성)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜をめぐって / 〜半面 / 〜につれて.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜をめぐって / 〜半面 / 〜につれて 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "古都の歴史地区では、訪日観光客の増加につれて、街のあり方をめぐる議論が活発化している。 住民の生活と観光を両立させるには、早朝や周辺地域へ訪問を分散させる工夫が求められる。 訪れる側も土地の文脈を尊重することで、持続可能な魅力が守られていく。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "In historic districts of ancient capitals, as international visitor numbers increase, debates surrounding the town’s future have intensified. To reconcile residents’ daily life with tourism, measures to disperse visits into early mornings and surrounding areas are needed. When visitors also respect the local context, sustainable charm continues to be protected. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "고도의 역사 지구에서는 방일 관광객이 증가함에 따라 거리의 모습을 둘러싼 논의가 활발해지고 있다. 주민의 생활과 관광을 양립시키려면 이른 아침이나 주변 지역으로 방문을 분산시키는 노력이 요구된다. 방문하는 쪽도 지역의 맥락을 존중함으로써 지속 가능한 매력이 지켜져 나간다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Tourism Growth in Historic Districts\" accurately",
      "Cites specific textual evidence (Stronger local economy and easier funding for historic preservation) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜をめぐって / 〜半面 / 〜につれて)"
    ],
    "rubricKo": [
      "「역사 지구 관광 성장의 명암」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(지역 경제 활성화와 전통 건축 보존 자금 확보 용이성)를 인용했다",
      "B2.2 논리 연결 표현(〜をめぐって / 〜半面 / 〜につれて)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G311",
      "G316",
      "G317"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-ex06": {
    "id": "rprod-read-b22-ex06",
    "readingId": "read-b22-ex06",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u11",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Handling a Sensitive Client Escalation\" (A formal service-recovery conversation using 〜につきまして, 〜を機に, and 〜にほかならない.): summarize the required action or policy point (The quick recovery) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「민감한 고객사 장애 클레임 응대」(「〜につきまして / 〜を機に / 〜にほかならない」를 구사한 공식 복구 협의.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(신속한 복구)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜につきまして / 〜を機に / 〜にほかならない).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜につきまして / 〜を機に / 〜にほかならない 구문을 포함하세요.",
    "modelAnswerJa": "昨日のシステム停止につきまして、多大なご迷惑をおかけし、誠に申し訳ございませんでした。 今回の件を機に二重確認を自動化し、今週中に報告書を提出いたします。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Regarding yesterday’s system outage, we sincerely apologize for causing you immense inconvenience. Taking this incident as a turning point, we will automate dual verification and submit a written report within this week. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "어제 발생한 시스템 중단과 관련하여 막대한 폐를 끼쳐 드려 대단히 죄송합니다. 이번 일을 계기로 이중 확인을 자동화하고 이번 주 안으로 보고서를 제출하겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Handling a Sensitive Client Escalation\" (The quick recovery)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜につきまして / 〜を機に / 〜にほかならない)"
    ],
    "rubricKo": [
      "「민감한 고객사 장애 클레임 응대」의 핵심 실무·정책 쟁점(신속한 복구)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜につきまして / 〜を機に / 〜にほかならない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G326",
      "G328",
      "G331"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-01": {
    "id": "rprod-read-b22-b24-01",
    "readingId": "read-b22-b24-01",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u01",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Reception Briefing for an Overseas Symphony Conductor\" (A concert hall director and guest-relations coordinator reviewing arrival protocols using respectful language.): summarize the required action or policy point (Resting at the hotel before arriving at the hall in the evening) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「해외 교향악단 지휘자 영접 브리핑」(존경어를 구사하며 도착 의전을 점검하는 콘서트홀 관장과 의전 담당자.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(호텔에서 약 두 시간 휴식한 뒤 저녁에 홀로 온다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (お〜になる / いらっしゃる・おっしゃる / 〜てくださる).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 お〜になる / いらっしゃる・おっしゃる / 〜てくださる 구문을 포함하세요.",
    "modelAnswerJa": "明日来日される客演指揮者のクライン先生ですが、空港から直接ホテルへお向かいになるご予定でしょうか。 細やかなご配慮をありがとうございます。リハーサル前に私からもご挨拶に伺いますので、お着きになりましたらすぐお知らせください。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Regarding Maestro Klein, the guest conductor arriving tomorrow, does he plan to head directly from the airport to the hotel? Thank you for your thoughtful arrangements. I will also go to greet him before rehearsal, so please let me know as soon as he arrives. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "내일 방일하시는 객원 지휘자 클라인 선생님 말씀입니다만, 공항에서 바로 호텔로 이동하실 예정인가요? 세심하게 배려해 주셔서 감사합니다. 리허설 전에 저도 인사드리러 찾아뵙겠으니 도착하시는 대로 바로 알려 주십시오. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Reception Briefing for an Overseas Symphony Conductor\" (Resting at the hotel before arriving at the hall in the evening)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (お〜になる / いらっしゃる・おっしゃる / 〜てくださる)"
    ],
    "rubricKo": [
      "「해외 교향악단 지휘자 영접 브리핑」의 핵심 실무·정책 쟁점(호텔에서 약 두 시간 휴식한 뒤 저녁에 홀로 온다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(お〜になる / いらっしゃる・おっしゃる / 〜てくださる)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G281",
      "G282",
      "G283"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-02": {
    "id": "rprod-read-b22-b24-02",
    "readingId": "read-b22-b24-02",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u01",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Inviting an Emeritus Botanist to Judge a Flower Show\" (A formal invitation letter from a botanical park director asking a retired professor to chair a regional alpine-plant exhibition jury.): summarize the required action or policy point (Chair of the jury for the Alpine Plant Conservation Exhibition) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「명예 식물학 교수 심사위원장 위촉 서한」(은퇴 교수에게 고산식물 보호전 심사위원장을 정중히 청하는 식물원장 공문.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(고산식물 보호전 심사위원장)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (お〜くださる / ご〜いただく / 〜ていらっしゃる).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 お〜くださる / ご〜いただく / 〜ていらっしゃる 구문을 포함하세요.",
    "modelAnswerJa": "立川名誉教授におかれましては、新緑の候ますますご健勝のこととお慶び申し上げます。 ご多忙の折大変恐縮ではございますが、何卒ご検討くださいますようお願い申し上げます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Dear Professor Emeritus Tachikawa, I trust this season of fresh greenery finds you in excellent health. We apologize for imposing during your busy schedule, yet we sincerely ask for your kind consideration. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "다치카와 명예교수님께 신록의 계절을 맞아 더욱 강녕하시기를 기원합니다. 바쁘신 와중에 대단히 송구하오나 부디 긍정적으로 검토해 주시기를 부탁드립니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Inviting an Emeritus Botanist to Judge a Flower Show\" (Chair of the jury for the Alpine Plant Conservation Exhibition)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (お〜くださる / ご〜いただく / 〜ていらっしゃる)"
    ],
    "rubricKo": [
      "「명예 식물학 교수 심사위원장 위촉 서한」의 핵심 실무·정책 쟁점(고산식물 보호전 심사위원장)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(お〜くださる / ご〜いただく / 〜ていらっしゃる)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G281",
      "G283",
      "G284"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-03": {
    "id": "rprod-read-b22-b24-03",
    "readingId": "read-b22-b24-03",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u02",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Offering Humble Thanks After a Site Tour of a Paper Mill\" (A bookbinding studio representative sending a formal thank-you message after touring a traditional washi mill in Echizen.): summarize the required action or policy point (Watching the groundwater papermaking process up close and learning about fiber ratios and drying) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「전통 화지 공방 견학 감사 인사」(에치젠 전통 화지 공방 견학 후 제본 공방 대표가 보낸 공식 감사 서한.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(맑은 지하수로 종이를 뜨는 공정을 가까이서 보고 섬유 배합과 건조 노하우를 들은 것)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (拝見する・伺う / お〜いたす / 〜ていただく).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 拝見する・伺う / お〜いたす / 〜ていただく 구문을 포함하세요.",
    "modelAnswerJa": "越前製紙工房の山本社長。昨日はお忙しいなか私どもの見学をお受け入れいただき、誠にありがとうございました。 今後とも末永いお付き合いを賜りますよう、社員一同心よりお願い申し上げます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Dear President Yamamoto of Echizen Paper Workshop. Thank you sincerely for welcoming our visit yesterday despite your busy schedule. All of us on the staff sincerely hope to enjoy a long-lasting partnership with your workshop. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "에치젠 제지 공방 야마모토 사장님. 어제 바쁘신 가운데 저희 견학을 허락해 주셔서 진심으로 감사드립니다. 앞으로도 오래도록 좋은 인연을 이어 갈 수 있기를 임직원 일동 진심으로 기원합니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Offering Humble Thanks After a Site Tour of a Paper Mill\" (Watching the groundwater papermaking process up close and learning about fiber ratios and drying)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (拝見する・伺う / お〜いたす / 〜ていただく)"
    ],
    "rubricKo": [
      "「전통 화지 공방 견학 감사 인사」의 핵심 실무·정책 쟁점(맑은 지하수로 종이를 뜨는 공정을 가까이서 보고 섬유 배합과 건조 노하우를 들은 것)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(拝見する・伺う / お〜いたす / 〜ていただく)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G285",
      "G286",
      "G287"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-04": {
    "id": "rprod-read-b22-b24-04",
    "readingId": "read-b22-b24-04",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u02",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Guiding a Donor Through a Restored Historic Library\" (A head librarian escorting a benefactor who funded the seismic restoration of a 1920s brick reading room.): summarize the required action or policy point (By concealing seismic reinforcements inside the walls) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「복원된 역사 도서관 후원자 안내」(1920년대 벽돌 열람실 내진 복원을 후원한 기부자를 안내하는 도서관장.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(내진 보강 부재를 벽 내부에 숨겨 당시 의장을 해치지 않았다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (ご案内いたす / お目にかける / 〜ております).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 ご案内いたす / お目にかける / 〜ております 구문을 포함하세요.",
    "modelAnswerJa": "本日は遠方よりお越しいただき、誠にありがとうございます。これより修復を終えました旧閲覧室をご案内いたします。 それは楽しみですね。若い世代がまたこの空間で本を開く姿を見られるなら、これほど嬉しいことはありません。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Thank you sincerely for traveling from afar today. I will now escort you through the newly restored historic reading room. I look forward to seeing that. Nothing could make me happier than seeing a new generation opening books in this space once again. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "오늘 먼 길 와 주셔서 진심으로 감사드립니다. 지금부터 복원을 마친 구 열람실을 안내해 드리겠습니다. 정말 기대되네요. 젊은 세대가 다시 이 공간에서 책을 펼치는 모습을 볼 수 있다면 그보다 기쁜 일은 없을 것입니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Guiding a Donor Through a Restored Historic Library\" (By concealing seismic reinforcements inside the walls)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (ご案内いたす / お目にかける / 〜ております)"
    ],
    "rubricKo": [
      "「복원된 역사 도서관 후원자 안내」의 핵심 실무·정책 쟁점(내진 보강 부재를 벽 내부에 숨겨 당시 의장을 해치지 않았다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(ご案内いたす / お目にかける / 〜ております)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G285",
      "G288",
      "G289"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-05": {
    "id": "rprod-read-b22-b24-05",
    "readingId": "read-b22-b24-05",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u03",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Requesting Permission to Reprint an Archival Photograph\" (A textbook editor writing a formal permissions request to a prefectural historical museum.): summarize the required action or policy point (In a high-school Japanese history supplementary textbook) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「기록관 소장 고사진 전재 허가 신청」(현립 역사박물관에 교과서 사진 게재를 정식 요청하는 출판사 편집자.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(고교 일본사 부교재(보조 독본))을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜させていただく / 〜たく存じます / 〜につきまして).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜させていただく / 〜たく存じます / 〜につきまして 구문을 포함하세요.",
    "modelAnswerJa": "県立歴史博物館資料課御中。平素より教育出版へのご理解を賜り、厚くお礼申し上げます。 刊行後には献本を二部お送り申し上げます。お手数をおかけいたしますが、よろしくお願い申し上げます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "To the Archival Division, Prefectural History Museum. We extend our deep appreciation for your ongoing support of educational publishing. Following publication, we will send two complimentary copies to your museum. Thank you for your time and assistance. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "현립역사박물관 자료과 귀중. 평소 교육 출판에 보내 주시는 이해와 협조에 깊이 감사드립니다. 간행 후에는 증정본 두 부를 보내 드리겠습니다. 번거로우시겠지만 잘 부탁드립니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Requesting Permission to Reprint an Archival Photograph\" (In a high-school Japanese history supplementary textbook)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜させていただく / 〜たく存じます / 〜につきまして)"
    ],
    "rubricKo": [
      "「기록관 소장 고사진 전재 허가 신청」의 핵심 실무·정책 쟁점(고교 일본사 부교재(보조 독본))을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜させていただく / 〜たく存じます / 〜につきまして)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G290",
      "G291",
      "G292"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-06": {
    "id": "rprod-read-b22-b24-06",
    "readingId": "read-b22-b24-06",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u03",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Rescheduling an Executive Review With a Partner University\" (An academic affairs officer apologizing and proposing alternative dates for a bilateral university symposium review.): summarize the required action or policy point (The sender’s university representative has an urgent overseas business trip) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「자매대학 공동 심포지엄 검토 회의 일정 조정」(양 대학 공동 협의 일정 변경을 사과하고 대안을 제시하는 교무 담당자.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(발신 대학 대표의 갑작스러운 해외 출장 때문에)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜につき / 〜恐れ入りますが / 〜次第).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜につき / 〜恐れ入りますが / 〜次第 구문을 포함하세요.",
    "modelAnswerJa": "青葉大学国際連携課の水野様。いつも大変お世話になっております。 大変恐れ入りますが、貴学のご希望をお聞かせいただき次第、会議URLを改めてお送りいたします。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Dear Mr. Mizuno of the Office of International Partnerships, Aoba University. Thank you as always for your generous cooperation. We are very sorry for the trouble; as soon as we hear your university’s preference, we will send out an updated meeting link. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "아오바 대학 국제연계과 미즈노 님. 늘 대단히 신세를 지고 있습니다. 대단히 송구하오나 귀교의 희망 일정을 알려 주시는 대로 회의 링크를 다시 보내 드리겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Rescheduling an Executive Review With a Partner University\" (The sender’s university representative has an urgent overseas business trip)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜につき / 〜恐れ入りますが / 〜次第)"
    ],
    "rubricKo": [
      "「자매대학 공동 심포지엄 검토 회의 일정 조정」의 핵심 실무·정책 쟁점(발신 대학 대표의 갑작스러운 해외 출장 때문에)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜につき / 〜恐れ入りますが / 〜次第)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G291",
      "G293",
      "G294"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-07": {
    "id": "rprod-read-b22-b24-07",
    "readingId": "read-b22-b24-07",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u04",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Turning an Oral History Interview Into an Exhibition Panel\", explain the specific dilemma presented in the passage (Fillers and self-corrections make the main point hard for visitors to grasp) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「구술사 인터뷰를 전시 패널로 옮기기」에서 제기된 구체적 쟁점(고쳐 말하기와 간투사가 많아 처음 읽는 관람객이 요점을 파악하기 어렵다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 書き言葉と話し言葉 / 〜にあたって / 〜のみならず.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 書き言葉と話し言葉 / 〜にあたって / 〜のみならず 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "地域の高齢者から戦後の暮らしを聞き取り、博物館の展示パネルへまとめる作業には独特の難しさがある。 かといって過度に硬い漢語へ置き換えてしまうと、語り手が大切にしていた土地の言葉や温度感まで失われてしまう。 正確さのみならず「誰の声なのか」を残す文体の選択が、過去の記憶を現代へ生きた形で手渡すのである。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Gathering oral recollections of postwar daily life from elderly residents and condensing them onto museum exhibition panels carries a distinctive difficulty. Yet replacing everything with overly stiff Sino-Japanese terms strips away the local idioms and emotional warmth the speaker treasured. Stylistic choices that preserve not only accuracy but also “whose voice this is” hand down past memories to the present in living form. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "지역 어르신들께 전후의 삶을 구술 채록하여 박물관 전시 패널로 정리하는 작업에는 독특한 어려움이 있다. 그렇다고 지나치게 딱딱한 한자어로 바꾸어 버리면 화자가 소중히 여겼던 고장의 말투와 온기까지 잃어버리게 된다. 정확성뿐만 아니라 “누구의 목소리인가”를 남기는 문체 선택이 과거의 기억을 현대에 살아 있는 형태로 건네주는 것이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Turning an Oral History Interview Into an Exhibition Panel\" accurately",
      "Cites specific textual evidence (Fillers and self-corrections make the main point hard for visitors to grasp) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (書き言葉と話し言葉 / 〜にあたって / 〜のみならず)"
    ],
    "rubricKo": [
      "「구술사 인터뷰를 전시 패널로 옮기기」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(고쳐 말하기와 간투사가 많아 처음 읽는 관람객이 요점을 파악하기 어렵다)를 인용했다",
      "B2.2 논리 연결 표현(書き言葉と話し言葉 / 〜にあたって / 〜のみならず)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G295",
      "G296",
      "G297"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-08": {
    "id": "rprod-read-b22-b24-08",
    "readingId": "read-b22-b24-08",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u04",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Comparing Town Hall Transcripts and Published Ordinances\", explain the specific dilemma presented in the passage (To keep the scope of rights and duties unambiguous regardless of who reads them) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「시의회 회의록과 공포된 조례 비교하기」에서 제기된 구체적 쟁점(누가 읽더라도 권리와 의무의 범위가 흔들리지 않게 하려는 기술이기 때문에)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜において / 〜に基づき / 〜ものとする.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜において / 〜に基づき / 〜ものとする 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "自治体の議会議事録と、その結果として公布される条例文を読み比べると、同じ政策でも言葉の姿が大きく異なることに気づく。 一方、条例では「市民の安全な公園利用を確保するため、管理者は定期点検を実施するものとする」のように、解釈の揺れを防ぐ規範的な文体が選ばれる。 条例文の背景にある議論を議事録に基づき辿ることで、制度の意図をより立体的に理解できるようになる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Comparing municipal assembly transcripts with the ordinances enacted as a result, one notices how dramatically the language of the same policy changes. In contrast, ordinances adopt a normative style to prevent ambiguity of interpretation, such as “to ensure safe park use by residents, administrators shall conduct periodic inspections.” By tracing the debates behind an ordinance through the assembly transcripts, one gains a fuller, three-dimensional understanding of the policy’s intent. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "자치단체 의회 회의록과 그 결과로 공포되는 조례문을 비교해 읽으면, 같은 정책이라도 언어의 모습이 크게 달라진다는 점을 깨닫게 된다. 반면 조례에서는 “시민의 안전한 공원 이용을 확보하기 위하여 관리자는 정기 점검을 실시하는 것으로 한다”처럼 해석의 흔들림을 막는 규범적 문체가 선택된다. 조례문의 배경이 된 논의를 회의록에 근거해 따라가 보면 제도의 취지를 한층 입체적으로 이해할 수 있게 된다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Comparing Town Hall Transcripts and Published Ordinances\" accurately",
      "Cites specific textual evidence (To keep the scope of rights and duties unambiguous regardless of who reads them) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜において / 〜に基づき / 〜ものとする)"
    ],
    "rubricKo": [
      "「시의회 회의록과 공포된 조례 비교하기」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(누가 읽더라도 권리와 의무의 범위가 흔들리지 않게 하려는 기술이기 때문에)를 인용했다",
      "B2.2 논리 연결 표현(〜において / 〜に基づき / 〜ものとする)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G296",
      "G298",
      "G299"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-09": {
    "id": "rprod-read-b22-b24-09",
    "readingId": "read-b22-b24-09",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u04",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Why Spoken Hesitations Carry Meaning in Counseling\", explain the specific dilemma presented in the passage (The time a speaker needs to search for and organize their genuine feelings) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「상담에서 말끝의 머뭇거림이 지닌 의미」에서 제기된 구체적 쟁점(상대가 속마음을 찾으며 감정을 정리하고 있는 시간)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜にとどまらず / 〜にほかならない / 〜つつある.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜にとどまらず / 〜にほかならない / 〜つつある 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "効率的な会議や発表では、言葉に詰まらず明快に話すことが美徳とされがちである。 それは、ちょっと……」と言い淀む沈黙は、単なる言葉不足ではなく、相手が本音を探しながら気持ちを整理している時間にほかならない。 数秒の静けさを恐れずに待つ姿勢こそ、話し言葉の奥にある真意を受け止める聴き方の基本である。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "In efficient meetings and presentations, speaking crisply without hesitation is often treated as a virtue. A hesitant silence like “Well, that’s a bit...” is not a mere lack of vocabulary; it is nothing less than the time a person needs to search for their true feelings and sort them out. Waiting calmly through a few seconds of silence without fear is the very foundation of listening for the deeper truth behind spoken words. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "효율적인 회의나 발표에서는 말이 막히지 않고 명쾌하게 말하는 것이 미덕으로 여겨지기 쉽다. “그건 좀……” 하고 말끝을 흐리는 침묵은 단순한 어휘 부족이 아니라 상대가 속마음을 찾으며 감정을 정리하고 있는 시간에 다름없다. 몇 초의 정적을 두려워하지 않고 기다리는 태도야말로 구어 너머의 진심을 받아들이는 경청의 기본이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Why Spoken Hesitations Carry Meaning in Counseling\" accurately",
      "Cites specific textual evidence (The time a speaker needs to search for and organize their genuine feelings) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜にとどまらず / 〜にほかならない / 〜つつある)"
    ],
    "rubricKo": [
      "「상담에서 말끝의 머뭇거림이 지닌 의미」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(상대가 속마음을 찾으며 감정을 정리하고 있는 시간)를 인용했다",
      "B2.2 논리 연결 표현(〜にとどまらず / 〜にほかならない / 〜つつある)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G297",
      "G300",
      "G301"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-10": {
    "id": "rprod-read-b22-b24-10",
    "readingId": "read-b22-b24-10",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u05",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"The Concept of “Ma” in Traditional Garden Pathways\", explain the specific dilemma presented in the passage (To slow the visitor’s pace and guide their gaze toward features like ponds and moss) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「전통 정원 디딤돌 길에 깃든 “마(間)”의 미학」에서 제기된 구체적 쟁점(자연스럽게 걸음 속도를 늦추고 연못이나 이끼로 시선을 이끌기 위해)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜とは〜ことである / 〜によって / 〜にほかならない.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜とは〜ことである / 〜によって / 〜にほかならない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "日本庭園を歩くとき、足元の飛び石が一定の間隔で並んでいないことに気付く人は少なくない。 美しい借景が開ける地点に大きな平石が据えられているのは、そこで足を止めて顔を上げる余白をつくるためである。 効率的に最短距離を進む舗装路とは異なり、意図的な遠回りと立ち止まりが庭園体験を深めているにほかならない。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "When walking through a Japanese garden, many visitors notice that the stepping stones underfoot are not arranged at uniform intervals. A broad flat stone is placed at the exact spot where a borrowed mountain view opens up in order to create a pause for stopping and lifting one’s eyes. Unlike paved roads built for the shortest efficient route, deliberate detours and pauses are precisely what deepen the experience of a garden. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "일본 정원을 걸을 때 발밑의 디딤돌이 일정한 간격으로 놓여 있지 않다는 사실을 알아차리는 사람이 적지 않다. 아름다운 차경이 펼쳐지는 지점에 넓고 평평한 돌이 놓여 있는 것은 그곳에서 발걸음을 멈추고 고개를 들 여백을 만들기 위함이다. 효율적으로 최단 거리를 나아가는 포장도로와 달리, 의도적인 돌아감과 멈춤이 정원 체험을 깊게 만드는 것에 다름없다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"The Concept of “Ma” in Traditional Garden Pathways\" accurately",
      "Cites specific textual evidence (To slow the visitor’s pace and guide their gaze toward features like ponds and moss) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜とは〜ことである / 〜によって / 〜にほかならない)"
    ],
    "rubricKo": [
      "「전통 정원 디딤돌 길에 깃든 “마(間)”의 미학」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(자연스럽게 걸음 속도를 늦추고 연못이나 이끼로 시선을 이끌기 위해)를 인용했다",
      "B2.2 논리 연결 표현(〜とは〜ことである / 〜によって / 〜にほかならない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G300",
      "G302",
      "G303"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-11": {
    "id": "rprod-read-b22-b24-11",
    "readingId": "read-b22-b24-11",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u05",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"How Repair Culture Redefines Product Ownership\", explain the specific dilemma presented in the passage (The rise of sealed, single-piece products not designed for part replacement) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「수리 문화가 재정의하는 소유의 의미」에서 제기된 구체적 쟁점(부품 교체를 전제로 하지 않는 일체형 밀봉 제품의 증가)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜という概念 / 〜どころか / 〜と言わざるを得ない.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜という概念 / 〜どころか / 〜と言わざるを得ない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "現代の消費生活では、家電や衣類が壊れると修理を試みるどころか、迷わず新品へ買い替える行動が定着している。 そうしたなか、週末に住民同士が壊れた傘や炊飯器を持ち寄って直す「リペアカフェ」の活動が各地へ広がっている。 廃棄物の削減が急務となった今、修理しやすさを設計の基準に据えることは社会全体の責務と言わざるを得ない。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "In modern consumer life, when an appliance or garment breaks, far from attempting repairs, replacing it without hesitation with a brand-new item has become entrenched. Amid this trend, “repair cafés,” where neighbors bring broken umbrellas or rice cookers on weekends to fix together, are spreading across regions. Now that reducing waste has become urgent, making repairability a core criterion of product design must be called a responsibility of society as a whole. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "현대 소비 생활에서는 가전제품이나 의류가 고장 나면 수리를 시도하기는커녕 망설임 없이 새 제품으로 교체하는 행동이 자리 잡았다. 그런 가운데 주말마다 주민들이 고장 난 우산이나 밥솥을 가져와 함께 고치는 ‘리페어 카페’ 활동이 곳곳으로 확산되고 있다. 폐기물 감축이 시급해진 지금, 수리 용이성을 설계 기준으로 삼는 것은 사회 전체의 책무라 하지 않을 수 없다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"How Repair Culture Redefines Product Ownership\" accurately",
      "Cites specific textual evidence (The rise of sealed, single-piece products not designed for part replacement) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜という概念 / 〜どころか / 〜と言わざるを得ない)"
    ],
    "rubricKo": [
      "「수리 문화가 재정의하는 소유의 의미」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(부품 교체를 전제로 하지 않는 일체형 밀봉 제품의 증가)를 인용했다",
      "B2.2 논리 연결 표현(〜という概念 / 〜どころか / 〜と言わざるを得ない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G303",
      "G304",
      "G305"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-12": {
    "id": "rprod-read-b22-b24-12",
    "readingId": "read-b22-b24-12",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u06",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"What Tree Rings Reveal About Medieval Droughts\", explain the specific dilemma presented in the passage (Oxygen isotope ratios within the wood) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「나무 나이테가 밝혀낸 중세의 대가뭄」에서 제기된 구체적 쟁점(목재 내부의 산소 동위원소 비율)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜によると / 〜から見て / 〜とされている.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜によると / 〜から見て / 〜とされている 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "古寺の解体修理で取り外された檜の柱は、建築史の資料にとどまらず、数百年前の天候を記録した自然の年表でもある。 この手法による測定結果から見て、十四世紀前半の古文書に記された大飢饉の前年には、西日本全域で深刻な干ばつが続いていたことが裏付けられた。 人文資料と科学分析を結びつける学際的な研究は、過去の社会が気候変動にどう向き合ったかを解明する鍵とされている。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Cypress pillars removed during dismantling repairs of ancient temples are not merely architectural artifacts; they are natural chronicles recording weather from centuries past. Judging from measurements obtained by this method, the year prior to a great famine recorded in early fourteenth-century chronicles was corroborated as one of severe drought across western Japan. Interdisciplinary research linking humanistic archives with scientific analysis is regarded as the key to uncovering how past societies confronted climate shifts. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "고찰 해체 수리 때 떼어 낸 편백나무 기둥은 건축사 자료에 그치지 않고 수백 년 전 날씨를 기록한 자연의 연표이기도 하다. 이 기법에 따른 측정 결과로 볼 때, 14세기 전반 고문서에 기록된 대기근 직전 해에는 서일본 전역에서 심각한 가뭄이 이어졌음이 뒷받침되었다. 인문 사료와 과학 분석을 결합하는 학제 간 연구는 과거 사회가 기후 변화에 어떻게 맞섰는지를 규명하는 열쇠로 여겨지고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"What Tree Rings Reveal About Medieval Droughts\" accurately",
      "Cites specific textual evidence (Oxygen isotope ratios within the wood) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜によると / 〜から見て / 〜とされている)"
    ],
    "rubricKo": [
      "「나무 나이테가 밝혀낸 중세의 대가뭄」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(목재 내부의 산소 동위원소 비율)를 인용했다",
      "B2.2 논리 연결 표현(〜によると / 〜から見て / 〜とされている)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G306",
      "G307",
      "G308"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-13": {
    "id": "rprod-read-b22-b24-13",
    "readingId": "read-b22-b24-13",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u06",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Citing Longitudinal Surveys on Youth Reading Habits\", explain the specific dilemma presented in the passage (Having 20 or more consecutive minutes of reading uninterrupted by notifications) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「청소년 독서 습관 10년 종단 조사 인용 분석」에서 제기된 구체적 쟁점(알림 방해 없이 20분 이상 연속으로 몰입해 읽는 시간의 유무)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜によれば / 〜とされる / 〜と考えられる.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜によれば / 〜とされる / 〜と考えられる 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "教育研究所が十年間にわたり実施した追跡調査によれば、中高生の「一か月に紙の本を一冊も読まない割合」は緩やかに上昇している。 調査報告書では、紙か画面かという媒体の違いよりも、通知に妨げられず連続して二十分以上読み込む時間の有無が読解力に影響すると指摘されている。 若者の活字離れ」と一括りにするのではなく、集中して読める環境をどう設計するかが今後の課題である。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "According to a ten-year longitudinal survey by an educational research institute, the share of junior and senior high school students who read zero printed books per month has risen gradually. The report points out that rather than the medium—paper versus screen—whether students have twenty or more uninterrupted minutes free from notifications affects reading comprehension. Rather than lumping everything together as “youth abandoning print,” the challenge ahead is designing environments where young people can read with sustained focus. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "교육연구소가 10년에 걸쳐 실시한 추적 조사에 따르면, 중고생 가운데 “한 달에 종이책을 한 권도 읽지 않는 비율”은 완만하게 상승하고 있다. 조사 보고서에서는 종이냐 화면이냐 하는 매체 차이보다, 알림에 방해받지 않고 연속 20분 이상 몰입해 읽는 시간의 유무가 독해력에 영향을 미친다고 지적하고 있다. “젊은 층의 활자 이탈”이라고 한데 묶어 말하기보다, 집중해서 읽을 수 있는 환경을 어떻게 설계할 것인가가 앞으로의 과제이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Citing Longitudinal Surveys on Youth Reading Habits\" accurately",
      "Cites specific textual evidence (Having 20 or more consecutive minutes of reading uninterrupted by notifications) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜によれば / 〜とされる / 〜と考えられる)"
    ],
    "rubricKo": [
      "「청소년 독서 습관 10년 종단 조사 인용 분석」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(알림 방해 없이 20분 이상 연속으로 몰입해 읽는 시간의 유무)를 인용했다",
      "B2.2 논리 연결 표현(〜によれば / 〜とされる / 〜と考えられる)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G306",
      "G308",
      "G309"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-14": {
    "id": "rprod-read-b22-b24-14",
    "readingId": "read-b22-b24-14",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u06",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Attributing Coastal Kelp Recovery to River Reforestation\", explain the specific dilemma presented in the passage (Because decaying broadleaf leaves supply iron and nutrients via rivers to support coastal marine life) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「상류 숲 복원이 이끌어 낸 연안 다시마 회복」에서 제기된 구체적 쟁점(활엽수 낙엽이 만든 부엽토의 철분과 영양분이 강을 따라 바다로 흘러가 해양 생태계를 살리기 때문에)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜によると / 〜に起因する / 〜と確認されている.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜によると / 〜に起因する / 〜と確認されている 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "東北のある湾では、三十年以上前から漁師たちが川の上流にある山へ広葉樹の苗木を植え続けている。 広葉樹の落葉が腐葉土を育て、雨水が鉄分などの栄養を含んで川から海へ流れ込むことで、植物プランクトンが増えるのである。 森は海の恋人」という言葉が示す通り、山と川と海を一つの循環として守る視点が国内外で高く評価されている。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "In a bay in northeastern Japan, fishers have been planting broadleaf saplings on mountains upstream along the river for more than thirty years. Fallen broadleaf leaves build rich humus, and as rainwater carries iron and other nutrients from rivers into the sea, phytoplankton flourishes. As the phrase “the forest is the lover of the sea” conveys, the perspective of protecting mountains, rivers, and seas as a single cycle is highly acclaimed both in Japan and abroad. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "도호쿠의 어느 만에서는 30년 넘게 어부들이 강 상류의 산에 활엽수 묘목을 계속 심고 있다. 활엽수의 낙엽이 부엽토를 기르고, 빗물이 철분 등의 영양소를 머금고 강에서 바다로 흘러듦으로써 식물성 플랑크톤이 늘어나는 것이다. “숲은 바다의 연인”이라는 말이 보여 주듯 산과 강, 바다를 하나의 순환으로 지키는 시각이 국내외에서 높은 평가를 받고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Attributing Coastal Kelp Recovery to River Reforestation\" accurately",
      "Cites specific textual evidence (Because decaying broadleaf leaves supply iron and nutrients via rivers to support coastal marine life) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜によると / 〜に起因する / 〜と確認されている)"
    ],
    "rubricKo": [
      "「상류 숲 복원이 이끌어 낸 연안 다시마 회복」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(활엽수 낙엽이 만든 부엽토의 철분과 영양분이 강을 따라 바다로 흘러가 해양 생태계를 살리기 때문에)를 인용했다",
      "B2.2 논리 연결 표현(〜によると / 〜に起因する / 〜と確認されている)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G306",
      "G307",
      "G310"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-15": {
    "id": "rprod-read-b22-b24-15",
    "readingId": "read-b22-b24-15",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u07",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Qualifying a Grant Offer With Community Matching Rules\" (A cultural foundation’s conditional award letter specifying prerequisites and exclusions for a neighborhood theater grant.): summarize the required action or policy point (At least 20% of the total project budget must be covered by self-funding or local sponsorship) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「지역 매칭 조건이 붙은 문화 보조금 선정 통지」(동네 극단 보조금의 필수 요건과 제외 항목을 명시한 문화재단 조건부 선정서.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(총 사업비의 20% 이상을 자체 자금이나 지역 협찬으로 충당해야 한다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜を条件として / 〜ただし / 〜ない限り).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を条件として / 〜ただし / 〜ない限り 구문을 포함하세요.",
    "modelAnswerJa": "厳正な審査の結果、貴団体の「子ども演劇体験事業」を今年度の助成対象として内定いたしましたのでご通知申し上げます。 上記の条件をご承諾いただける場合は、同封の請書に署名の上、今月二十五日までにご返送くださいますようお願いいたします。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Following a rigorous review, we are pleased to notify you that your organization’s “Children’s Theater Experience Project” has been provisionally selected for this fiscal year’s grant. If you accept the conditions above, please sign the enclosed acceptance form and return it by the twenty-fifth of this month. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "엄정한 심사 결과 귀 단체의 ‘어린이 연극 체험 사업’이 올해 지원 대상으로 내정되었음을 알려 드립니다. 상기 조건을 승낙하시는 경우 동봉된 승낙서에 서명하시어 이달 25일까지 회송해 주시기 바랍니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Qualifying a Grant Offer With Community Matching Rules\" (At least 20% of the total project budget must be covered by self-funding or local sponsorship)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜を条件として / 〜ただし / 〜ない限り)"
    ],
    "rubricKo": [
      "「지역 매칭 조건이 붙은 문화 보조금 선정 통지」의 핵심 실무·정책 쟁점(총 사업비의 20% 이상을 자체 자금이나 지역 협찬으로 충당해야 한다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜を条件として / 〜ただし / 〜ない限り)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G311",
      "G312",
      "G313"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-16": {
    "id": "rprod-read-b22-b24-16",
    "readingId": "read-b22-b24-16",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u07",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Exceptions in a Historic District Signage Ordinance\" (A municipal urban-design guidance sheet explaining color limits and carefully bounded exceptions for storefronts.): summarize the required action or policy point (Evacuation guidance signs and medical facility notices) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「역사 지구 간판 조례의 엄격한 예외 규정」(상점 간판 색채 제한과 엄밀히 한정된 예외 조항을 설명하는 도시경관 지침.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(대피 유도 표지와 의료기관 안내 표시)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜を問わず / 〜を除き / 〜場合に限り).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を問わず / 〜を除き / 〜場合に限り 구문을 포함하세요.",
    "modelAnswerJa": "当市の歴史的景観地区では、業種や建物の規模を問わず、原色や点滅照明を用いた屋外看板の設置を制限している。 新規出店や改装をご計画の事業者は、着工三十日前までに景観相談窓口へデザイン案をご提示いただきたい。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Within the city’s historic streetscape district, regardless of business type or building size, outdoor signs using primary colors or flashing lights are restricted. Business owners planning a new storefront or renovation are asked to submit their design proposals to the streetscape consultation desk at least thirty days before starting work. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "본 시의 역사적 경관 지구에서는 업종이나 건물 규모를 불문하고 원색이나 점멸 조명을 사용한 옥외 간판 설치를 제한하고 있다. 신규 출점이나 개조를 계획 중인 사업자는 착공 30일 전까지 경관 상담 창구에 디자인 시안을 제시해 주시기 바란다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Exceptions in a Historic District Signage Ordinance\" (Evacuation guidance signs and medical facility notices)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜を問わず / 〜を除き / 〜場合に限り)"
    ],
    "rubricKo": [
      "「역사 지구 간판 조례의 엄격한 예외 규정」의 핵심 실무·정책 쟁점(대피 유도 표지와 의료기관 안내 표시)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜を問わず / 〜を除き / 〜場合に限り)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G312",
      "G314",
      "G315"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-17": {
    "id": "rprod-read-b22-b24-17",
    "readingId": "read-b22-b24-17",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u08",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"From Aging Water Mains to Smart Leak Detection\", explain the specific dilemma presented in the passage (Both financial resources and skilled personnel are limited) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「노후 상수도관에서 스마트 누수 탐지까지」에서 제기된 구체적 쟁점(재원과 숙련 인력이 모두 한정되어 있기 때문에)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜に伴い / 〜につれて / 〜その結果.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜に伴い / 〜につれて / 〜その結果 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "高度経済成長期に集中的に整備された日本の水道管は、法定耐用年数を超える延長が年々増加している。 そこで注目されているのが、人工衛星の画像と地下の音響センサーを組み合わせ、漏水の兆候を早期に特定する点検手法である。 目に見えない地下インフラを持続可能に維持するには、最新技術の導入に伴い、自治体間での広域連携を深めることが不可欠である。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Across Japan, the total length of water mains installed during the rapid-growth era that now exceed their statutory service life is rising every year. Drawing attention in response is an inspection method that combines satellite imagery with underground acoustic sensors to pinpoint early signs of leaks. To sustain invisible underground infrastructure, deepening cross-municipal regional cooperation alongside adopting new technologies is indispensable. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "고도경제성장기에 집중적으로 정비된 일본의 수도관은 법정 내구 연한을 넘긴 구간 길이가 해마다 늘어나고 있다. 이에 주목받고 있는 것이 인공위성 영상과 지하 음향 센서를 결합해 누수 징후를 조기에 찾아내는 점검 기법이다. 눈에 보이지 않는 지하 인프라를 지속 가능하게 유지하려면 최신 기술 도입과 함께 자치단체 간 광역 협력을 심화하는 것이 필수적이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"From Aging Water Mains to Smart Leak Detection\" accurately",
      "Cites specific textual evidence (Both financial resources and skilled personnel are limited) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜に伴い / 〜につれて / 〜その結果)"
    ],
    "rubricKo": [
      "「노후 상수도관에서 스마트 누수 탐지까지」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(재원과 숙련 인력이 모두 한정되어 있기 때문에)를 인용했다",
      "B2.2 논리 연결 표현(〜に伴い / 〜につれて / 〜その結果)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G316",
      "G317",
      "G318"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-18": {
    "id": "rprod-read-b22-b24-18",
    "readingId": "read-b22-b24-18",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u08",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"How Cross-Prefectural Rail Passes Stimulated Off-Peak Travel\", explain the specific dilemma presented in the passage (Overcrowding on holidays paired with low weekday and winter occupancy) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「광역 철도 패스가 이끌어 낸 비수기 여행 수요」에서 제기된 구체적 쟁점(특정 연휴 관광객 집중과 평일·겨울철 숙박 가동률 저하)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜をきっかけに / 〜に伴って / 〜だけでなく〜も.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜をきっかけに / 〜に伴って / 〜だけでなく〜も 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "特定の連休に観光客が集中し、平日や冬場は宿泊施設の稼働率が落ち込む問題は、多くの温泉地に共通している。 複数の沿線都市を追加料金なしで乗り降りできる仕組みに伴って、一か所の有名観光地だけでなく近隣の城下町や美術館へ足を延ばす旅行者が増えた。 行政の境界を越えて移動と体験を一体設計した今回の試みは、持続可能な観光モデルとして他の地域からも視察が相次いでいる。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "The problem of tourists concentrating on specific holidays while hotel occupancy drops on weekdays and in winter is common to many hot-spring regions. With a design allowing hop-on, hop-off travel across multiple towns at no extra fare, more travelers began extending their trips beyond a single famous resort to nearby castle towns and museums. This initiative—integrating transit and experiences across administrative borders—is drawing a steady stream of study visits from other regions as a sustainable tourism model. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "특정 연휴에 관광객이 몰리고 평일이나 겨울철에는 숙박 시설 가동률이 떨어지는 문제는 많은 온천 지역에 공통된 고민이다. 여러 연선 도시를 추가 요금 없이 자유롭게 오르내릴 수 있는 구조에 힘입어, 유명한 관광지 한 곳뿐만 아니라 인근 성하마을과 미술관까지 발길을 넓히는 여행객이 늘어났다. 행정 경계를 넘어 이동과 체험을 하나로 설계한 이번 시도는 지속 가능한 관광 모델로서 다른 지역에서도 시찰이 잇따르고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"How Cross-Prefectural Rail Passes Stimulated Off-Peak Travel\" accurately",
      "Cites specific textual evidence (Overcrowding on holidays paired with low weekday and winter occupancy) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜をきっかけに / 〜に伴って / 〜だけでなく〜も)"
    ],
    "rubricKo": [
      "「광역 철도 패스가 이끌어 낸 비수기 여행 수요」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(특정 연휴 관광객 집중과 평일·겨울철 숙박 가동률 저하)를 인용했다",
      "B2.2 논리 연결 표현(〜をきっかけに / 〜に伴って / 〜だけでなく〜も)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G316",
      "G319",
      "G320"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-19": {
    "id": "rprod-read-b22-b24-19",
    "readingId": "read-b22-b24-19",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u09",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Balancing Offshore Wind Turbines and Coastal Fisheries\", explain the specific dilemma presented in the passage (Changes to marine habitats and reductions in operating fishing grounds) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「해상 풍력 발전과 연안 어업의 공존 모색」에서 제기된 구체적 쟁점(어장 환경 변화와 조업 구역 축소)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜をめぐって / 〜に対して / 〜ないことには.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜をめぐって / 〜に対して / 〜ないことには 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "脱炭素社会の実現に向け、日本各地の沖合で洋上風力発電の整備計画が進められている。 事業者が一方的に建設計画を提示するだけでは不信感が深まるばかりであり、魚群の回遊経路や騒音の影響を共同で調査しないことには合意は得られない。 地球規模の気候対策と地域の生業を対立構造に置かず、長期の共生を設計する対話力が問われている。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Toward realizing a decarbonized society, offshore wind power development plans are moving forward along coastlines across Japan. When developers merely present construction blueprints unilaterally, distrust only deepens; without jointly investigating fish migration routes and acoustic impacts, consensus cannot be won. Rather than framing global climate action and local livelihoods as adversaries, what is being tested is our capacity for dialogue that designs long-term coexistence. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "탈탄소 사회 실현을 향해 일본 각지 연안에서 해상 풍력 발전 정비 계획이 추진되고 있다. 사업자가 일방적으로 건설 계획을 제시하는 것만으로는 불신만 깊어질 뿐이며, 어군의 회유 경로와 소음 영향을 공동으로 조사하지 않는 한 합의를 얻기 어렵다. 지구적 기후 대응과 지역의 생업을 대립 구도로 놓지 않고 장기적인 공생을 설계하는 대화 역량이 시험대에 올라 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Balancing Offshore Wind Turbines and Coastal Fisheries\" accurately",
      "Cites specific textual evidence (Changes to marine habitats and reductions in operating fishing grounds) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜をめぐって / 〜に対して / 〜ないことには)"
    ],
    "rubricKo": [
      "「해상 풍력 발전과 연안 어업의 공존 모색」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(어장 환경 변화와 조업 구역 축소)를 인용했다",
      "B2.2 논리 연결 표현(〜をめぐって / 〜に対して / 〜ないことには)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G321",
      "G322",
      "G323"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-20": {
    "id": "rprod-read-b22-b24-20",
    "readingId": "read-b22-b24-20",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u09",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Debating Mandatory Coding Versus Humanities in High Schools\", explain the specific dilemma presented in the passage (Humanities subjects like language, history, and ethics may receive less attention within limited hours) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「고교 코딩 필수화와 인문학의 비중 논쟁」에서 제기된 구체적 쟁점(한정된 수업 시수 속에서 국어·역사·윤리 같은 인문 과목 비중이 약화될 수 있다)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜一方で / 〜べきか / 〜にほかならない.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜一方で / 〜べきか / 〜にほかならない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "高等学校で「情報」が必修化され、データ分析やプログラミングを学ぶ時間が拡充されたことは時代の要請に合致している。 しかし、技術を「どう作るか」を学ぶことと、「何のために使い、誰にどのような影響を及ぼすか」を問うことは、本来切り離せない。 理系か文系かという旧来の枠組みを超え、技術の運用力と倫理的思考を往復する授業設計こそが求められている。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "Making Information Studies mandatory in high schools and expanding time for data analysis and programming aligns with the demands of the era. Yet learning “how to build” technology and asking “for what purpose it is used and whom it affects” are fundamentally inseparable. Moving beyond the old divide between sciences and humanities, what is needed is curriculum design that moves back and forth between technical fluency and ethical inquiry. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "고등학교에서 ‘정보’ 과목이 필수화되고 데이터 분석과 프로그래밍을 배우는 시간이 확충된 것은 시대적 요구에 부합한다. 그러나 기술을 “어떻게 만들 것인가”를 배우는 일과 “무엇을 위해 쓰며 누구에게 어떤 영향을 미치는가”를 묻는 일은 본래 떼어 놓을 수 없다. 이과냐 문과냐 하는 기존의 틀을 넘어 기술 운용 역량과 윤리적 사고를 오가는 수업 설계야말로 오늘날 요구되는 방향이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Debating Mandatory Coding Versus Humanities in High Schools\" accurately",
      "Cites specific textual evidence (Humanities subjects like language, history, and ethics may receive less attention within limited hours) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜一方で / 〜べきか / 〜にほかならない)"
    ],
    "rubricKo": [
      "「고교 코딩 필수화와 인문학의 비중 논쟁」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(한정된 수업 시수 속에서 국어·역사·윤리 같은 인문 과목 비중이 약화될 수 있다)를 인용했다",
      "B2.2 논리 연결 표현(〜一方で / 〜べきか / 〜にほかならない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G321",
      "G324",
      "G325"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-21": {
    "id": "rprod-read-b22-b24-21",
    "readingId": "read-b22-b24-21",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u10",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Executive Digest of a Regional Healthcare Access Report\" (A one-page executive summary prepared for prefectural assembly members summarizing a 120-page rural clinic study.): summarize the required action or policy point (Reaching the nearest general hospital took 45 minutes or more each way, leading many to skip visits in snowy winter) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「지방 의료 접근성 조사 보고서 핵심 요약」(120쪽 분량의 농촌 의료 연구를 현의회 의원용으로 압축한 1쪽 요약서.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(가장 가까운 종합병원까지 편도 45분 이상 걸려 겨울 적설기에 진료를 미루는 경향이 뚜렷했다)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜を要約すると / 〜にわたり / 〜が求められる).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を要約すると / 〜にわたり / 〜が求められる 구문을 포함하세요.",
    "modelAnswerJa": "本報告書は、県内十二の中山間自治体を対象に、住民の通院実態とオンライン診療の課題を一年間にわたり調査した結果を要約したものである。 以上を踏まえ、次年度は通信機器の整備と並行して、地域看護師による対面伴走支援の予算化が求められる。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "This report summarizes the findings of a year-long study examining clinic commute realities and telemedicine challenges across twelve rural mountain municipalities in the prefecture. Based on these findings, alongside telecommunications equipment upgrades, next fiscal year requires budgeting for in-person accompaniment support by community nurses. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "본 보고서는 현내 12개 중산간 자치단체를 대상으로 주민들의 통원 실태와 비대면 진료의 과제를 1년간 조사한 결과를 요약한 것이다. 이상을 바탕으로 다음 회계연도에는 통신 장비 정비와 병행하여 지역 간호사의 대면 동행 지원 예산 편성이 요구된다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Executive Digest of a Regional Healthcare Access Report\" (Reaching the nearest general hospital took 45 minutes or more each way, leading many to skip visits in snowy winter)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜を要約すると / 〜にわたり / 〜が求められる)"
    ],
    "rubricKo": [
      "「지방 의료 접근성 조사 보고서 핵심 요약」의 핵심 실무·정책 쟁점(가장 가까운 종합병원까지 편도 45분 이상 걸려 겨울 적설기에 진료를 미루는 경향이 뚜렷했다)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜を要約すると / 〜にわたり / 〜が求められる)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G326",
      "G327",
      "G328"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-22": {
    "id": "rprod-read-b22-b24-22",
    "readingId": "read-b22-b24-22",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u10",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Summarizing Public Comments on a Riverfront Park Master Plan\" (A city planning bureau’s published summary of 340 citizen comments and how the park draft was revised.): summarize the required action or policy point (Clearly separating bicycle lanes and pedestrian walkways for safety) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「강변 공원 기본계획 시민 의견 수렴 결과 요약」(340건의 시민 의견과 공원 초안 수정 내용을 공개한 도시계획국 보고.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(안전을 위해 자전거 도로와 보행자 통로를 명확히 분리해 달라는 요청)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜を踏まえ / 〜が寄せられた / 〜こととした).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を踏まえ / 〜が寄せられた / 〜こととした 구문을 포함하세요.",
    "modelAnswerJa": "先月実施した河川敷公園整備原案に対する意見公募では、市民および関係団体から計三百四十件の意見が寄せられた。 夜間照明の明るさについては周辺住民と生態系への影響を考慮し、試験点灯を経て最終仕様を決定する予定である。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In last month’s public comment solicitation on the draft riverfront park plan, a total of 340 submissions were received from residents and local groups. Regarding nighttime lighting brightness, considering both neighboring residents and wildlife ecosystems, the city plans to finalize specifications after a trial illumination. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "지난달 실시한 하천 부지 공원 정비 초안에 대한 시민 의견 공모에서는 주민과 관계 단체로부터 총 340건의 의견이 접수되었다. 야간 조명 밝기에 대해서는 인근 주민과 생태계에 미치는 영향을 고려해 시험 점등을 거친 뒤 최종 사양을 결정할 예정이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Summarizing Public Comments on a Riverfront Park Master Plan\" (Clearly separating bicycle lanes and pedestrian walkways for safety)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜を踏まえ / 〜が寄せられた / 〜こととした)"
    ],
    "rubricKo": [
      "「강변 공원 기본계획 시민 의견 수렴 결과 요약」의 핵심 실무·정책 쟁점(안전을 위해 자전거 도로와 보행자 통로를 명확히 분리해 달라는 요청)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜を踏まえ / 〜が寄せられた / 〜こととした)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G326",
      "G328",
      "G329"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-23": {
    "id": "rprod-read-b22-b24-23",
    "readingId": "read-b22-b24-23",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u11",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Resolving a Cold-Chain Delay With a Regional Dairy Cooperative\" (A logistics manager and a dairy cooperative director calmly resolving a snow-delayed morning shipment to schools.): summarize the required action or policy point (A one-hour delay caused by highway snow-clearing operations) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「지역 낙농협동조합과의 냉장 배송 지연 해결」(폭설로 지연된 학교 급식 우유 배송을 침착하게 수습하는 물류 팀장과 조합장.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(고속도로 제설 작업으로 약 한 시간 지연될 전망이어서)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜次第 / 〜た上で / 〜てまいります).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜次第 / 〜た上で / 〜てまいります 구문을 포함하세요.",
    "modelAnswerJa": "早朝よりお電話にて失礼いたします。高速道路の除雪作業により、学校給食向けの冷蔵車が約一時間遅れる見込みとなりました。 承知いたしました。今後の降雪予報時には前夜の段階で迂回体制を共有できるよう改善してまいります。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Excuse me for calling early in the morning. Due to highway snow-clearing operations, our refrigerated truck for school lunches is expected to be delayed by about one hour. Understood. Going forward, whenever snowfall is forecast, we will improve our workflow so detour readiness is shared the evening before. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "이른 아침에 전화드려 실례합니다. 고속도로 제설 작업으로 학교 급식용 냉장 차량이 약 1시간 지연될 전망입니다. 알겠습니다. 앞으로 눈 예보가 있을 때는 전날 저녁 단계에서 우회 체계를 공유할 수 있도록 개선해 나가겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Resolving a Cold-Chain Delay With a Regional Dairy Cooperative\" (A one-hour delay caused by highway snow-clearing operations)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜次第 / 〜た上で / 〜てまいります)"
    ],
    "rubricKo": [
      "「지역 낙농협동조합과의 냉장 배송 지연 해결」의 핵심 실무·정책 쟁점(고속도로 제설 작업으로 약 한 시간 지연될 전망이어서)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜次第 / 〜た上で / 〜てまいります)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G330",
      "G331",
      "G332"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-24": {
    "id": "rprod-read-b22-b24-24",
    "readingId": "read-b22-b24-24",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u11",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Post-Mortem Memo After a Ticketing Server Slowdown\" (An engineering team’s internal review memo following heavy traffic spikes on opening day for a museum exhibition.): summarize the required action or policy point (Concurrent users reaching three times estimates plus a single-point bottleneck in availability lookups) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「예매 서버 지연 사태 사후 검토 보고 메모」(미술관 개막일 접속 폭주 이후 기술팀이 작성한 내부 원인 분석 보고서.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(예상치의 세 배에 달한 동시 접속자와 재고 조회 처리의 단일 지점 집중)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (B2.2) with appropriate keigo or discourse framing (〜に起因する / 〜を踏まえ / 〜を図る).",
    "constraintsKo": "B2.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜に起因する / 〜を踏まえ / 〜を図る 구문을 포함하세요.",
    "modelAnswerJa": "五月一日午前十時の特別展予約開始直後、約二十五分間にわたり申込画面の表示が著しく遅延する事象が発生した。 また、障害発生時に広報と技術担当が十分以内に状況を告知できる連絡手順を改定した。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Immediately after reservations opened for the special exhibition at 10:00 a.m. on May 1, a severe display slowdown occurred on the booking screen for approximately twenty-five minutes. We have also revised our coordination protocol so communications and engineering teams can publish status notices within ten minutes whenever an incident arises. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "5월 1일 오전 10시 특별전 예약 개시 직후, 약 25분간 신청 화면 표시가 현저히 지연되는 현상이 발생했다. 또한 장애 발생 시 홍보와 기술 담당 부서가 10분 이내에 현황을 공지할 수 있도록 연락 절차를 개정했다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Post-Mortem Memo After a Ticketing Server Slowdown\" (Concurrent users reaching three times estimates plus a single-point bottleneck in availability lookups)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent B2.2 formal/keigo register (〜に起因する / 〜を踏まえ / 〜を図る)"
    ],
    "rubricKo": [
      "「예매 서버 지연 사태 사후 검토 보고 메모」의 핵심 실무·정책 쟁점(예상치의 세 배에 달한 동시 접속자와 재고 조회 처리의 단일 지점 집중)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "B2.2 격식체·경어(〜に起因する / 〜を踏まえ / 〜を図る)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G310",
      "G329",
      "G333"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-25": {
    "id": "rprod-read-b22-b24-25",
    "readingId": "read-b22-b24-25",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u12",
    "genre": "essay",
    "taskKind": "stance",
    "promptEn": "In \"Why Public Broadcasters Must Preserve Regional Dialects\", explain the specific dilemma presented in the passage (Local wisdom and worldviews regarding snow, tides, and seasonal farming rhythms) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「공영방송이 지역 방언을 보존해야 하는 이유」에서 제기된 구체적 쟁점(눈의 성질, 밀물·썰물, 농사 절기 등 그 땅에서 살아온 사람들의 지혜와 세계관)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent B2.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜にとどまらず / 〜にほかならない / 〜べきである.",
    "constraintsKo": "B2.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜にとどまらず / 〜にほかならない / 〜べきである 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "全国共通語の普及と人口移動の活発化により、各地で長年育まれてきた方言や地域言語が急速に失われつつある。 雪の質や潮の満ち引き、農作業の微細な季節感を表す語彙には、その土地で生き抜いてきた人々の知恵と世界観が凝縮されている。 多様な言葉を守り継ぐことは、懐古ではなく、文化の厚みと表現の未来を支える公共投資にほかならないのである。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "With the spread of standard Japanese and greater population mobility, regional dialects and local languages nurtured over centuries are rapidly disappearing. Vocabulary expressing textures of snow, shifting tides, and subtle seasonal rhythms of farming condenses the wisdom and worldview of people who lived on that land. Preserving and passing on diverse voices is not nostalgia; it is nothing less than a public investment sustaining cultural depth and the future of human expression. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "전국 공통어 보급과 인구 이동의 활발화로 각지에서 오랜 세월 길러 온 방언과 지역 언어가 급속히 사라지고 있다. 눈의 질감이나 밀물·썰물, 농사일의 미세한 계절감을 나타내는 어휘에는 그 땅에서 살아온 사람들의 지혜와 세계관이 응축되어 있다. 다양한 언어를 지켜 이어 가는 일은 회고가 아니라 문화의 깊이와 표현의 미래를 지탱하는 공공 투자에 다름없는 것이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Why Public Broadcasters Must Preserve Regional Dialects\" accurately",
      "Cites specific textual evidence (Local wisdom and worldviews regarding snow, tides, and seasonal farming rhythms) rather than generalities",
      "States a qualified personal stance using B2.2 connectors (〜にとどまらず / 〜にほかならない / 〜べきである)"
    ],
    "rubricKo": [
      "「공영방송이 지역 방언을 보존해야 하는 이유」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(눈의 성질, 밀물·썰물, 농사 절기 등 그 땅에서 살아온 사람들의 지혜와 세계관)를 인용했다",
      "B2.2 논리 연결 표현(〜にとどまらず / 〜にほかならない / 〜べきである)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G300",
      "G334",
      "G335"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b22-b24-26": {
    "id": "rprod-read-b22-b24-26",
    "readingId": "read-b22-b24-26",
    "revision": 1,
    "level": "B2.2",
    "unitId": "b22-u12",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"The Quiet Work of Night-Shift Track Inspectors\" (A reflective documentary essay portraying railway maintenance crews working between the last train and dawn.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (Just over three hours).",
    "promptKo": "「심야 선로 점검원들의 조용한 사명」(막차와 첫차 사이 어둠 속에서 일하는 철도 보선반을 담은 다큐멘터리 수필.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(겨우 3시간 남짓)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜つつ / 〜あっての / 〜に支えられている.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜つつ / 〜あっての / 〜に支えられている 표현을 활용하세요.",
    "modelAnswerJa": "午前一時を過ぎ、終電の赤い尾灯が闇へ消えると、静まり返った高架の上に作業灯の白い光が灯る。 さらに、最新の計測車両が導入された今でも、最後に頼りになるのはハンマーで叩いた金属音の違いを聴き分ける職人の耳である。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "Past one in the morning, once the red tail lights of the last train vanish into darkness, white beams of work lamps flicker on along the hushed elevated tracks. Furthermore, Even today, with modern inspection trains in operation, what they rely on in the end is the craftsperson’s ear discerning subtle differences in the ring of metal struck by a hammer. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "새벽 1시가 지나 막차의 붉은 미등이 어둠 속으로 사라지면, 고요해진 고가 철로 위로 작업등의 흰 불빛이 켜진다. 나아가 최신 계측 차량이 도입된 지금도 마지막에 의지하는 것은 망치로 두드린 금속음의 미세한 차이를 구별해 내는 장인의 귀이다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"The Quiet Work of Night-Shift Track Inspectors\" with its closing insight",
      "Cites a concrete detail from the passage (Just over three hours)",
      "Uses cohesive B2.2 syntax and consistent register (〜つつ / 〜あっての / 〜に支えられている)"
    ],
    "rubricKo": [
      "「심야 선로 점검원들의 조용한 사명」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(겨우 3시간 남짓)를 정확히 근거로 제시했다",
      "B2.2 수준의 응집력 있는 구문(〜つつ / 〜あっての / 〜に支えられている)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G332",
      "G334",
      "G335"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  }
};
