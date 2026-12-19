import type { ReadingProductionPrompt } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Passage-Specific Reading Production Activities (C1.1, C1.2)
 * Count: 60 passages (100% grounded in passage content; zero title-only templates or mechanical slice fragments).
 */
export const READING_PRODUCTION_C1: Record<string, ReadingProductionPrompt> = {
  "read-c11-01": {
    "id": "rprod-read-c11-01",
    "readingId": "read-c11-01",
    "revision": 2,
    "level": "C1.1",
    "unitId": "c11-u09",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene and insight of \"Early Plum Blossoms in Kyoto\" (a literary essay reflecting on late-winter stillness and seasonal transition) in 2–3 Japanese sentences, connecting the opening image with the closing realization (late-winter chill set against early plum blossoms).",
    "promptKo": "「교토의 이른 홍매화」(늦겨울의 고요함과 계절의 전환을 사유하는 문학 수필)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(늦겨울 추위와 홍매화 꽃봉오리의 대비)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である) register and apply 〜とはいえ / 〜めく / 〜ずにはおかない.",
    "constraintsKo": "격식·문어체(だ・である)를 일관되게 유지하고 〜とはいえ / 〜めく / 〜ずにはおかない 표현을 모두 자연스럽게 활용하세요.",
    "modelAnswerJa": "暦の上では立春を過ぎたとはいえ、比叡おろしの吹く朝は指先まで凍えるほど冷え込む。それでも寺の白壁の傍らで紅梅の蕾がほころぶと、張り詰めた空気もどこか春めいて感じられる。寒気の中で静かに咲くその佇まいは、慌ただしい日常を生きる者の足を止めずにはおかないのである。",
    "modelAnswerEn": "Even though the calendar has passed the beginning of spring, mornings when cold winds blow down from Mount Hiei are frigid enough to numb one’s fingertips. Even so, when crimson plum buds begin to open beside the temple’s white plaster wall, even the taut winter air feels faintly touched with spring. That quiet presence blooming amid the chill cannot fail to halt the footsteps of passersby caught in busy daily life.",
    "modelAnswerKo": "달력상으로는 입춘이 지났다고는 하나 히에이산에서 찬바람이 불어오는 아침은 손끝까지 얼어붙을 듯 시리다. 그럼에도 절의 흰 담장 곁에서 홍매화 꽃봉오리가 벌어지면 팽팽하던 겨울 공기마저 어딘가 봄기운이 감도는 듯 느껴진다. 추위 속에서 고요히 피어난 그 자태는 바쁜 일상을 살아가는 이들의 발걸음을 멈추게 하지 않을 수 없다.",
    "rubricEn": [
      "Links the opening late-winter image of \"Early Plum Blossoms in Kyoto\" with the closing quiet realization",
      "Contrasts the freezing Mount Hiei morning wind with the early crimson plum buds",
      "Uses cohesive C1.1 literary syntax incorporating 〜とはいえ, 〜めく, and 〜ずにはおかない in consistent register"
    ],
    "rubricKo": [
      "「교토의 이른 홍매화」의 늦겨울 도입 정경과 결말부의 고요한 여운을 유기적으로 연결했다",
      "매서운 히에이산 아침 바람과 이른 홍매화 봉오리의 대비를 구체적으로 드러냈다",
      "〜とはいえ, 〜めく, 〜ずにはおかない 구문을 일관된 C1.1 문어체로 자연스럽게 활용했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-02": {
    "id": "rprod-read-c11-02",
    "readingId": "read-c11-02",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u05",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"What Lives Between Words in Translation\": summarize the author’s thesis, cite the concrete evidence regarding \"Because it fails to convey the original resonance and interpersonal distance\", and evaluate one broader implication or qualification.",
    "promptKo": "「번역 속 말과 말 사이에 깃드는 것」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「원문이 지닌 여운과 인간적 거리감을 전달하지 못하기 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜なくして / 〜にほかならない / 〜たところで).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜なくして / 〜にほかならない / 〜たところで)을 적용하세요.",
    "modelAnswerJa": "辞書の訳語を機械的に置き換えたところで、原文の持つ余韻や距離感は伝わらない。 文化背景への深い洞察なくして、生きた翻訳は成り立たないのである。 優れた翻訳とは、異なる言語圏の思考を架橋する創造的な対話にほかならない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Even if one mechanically substitutes dictionary equivalents, the lingering resonance and interpersonal distance of the original text will not come across. Without deep insight into cultural background, a living translation simply cannot stand. Fine translation is nothing other than a creative dialogue bridging the modes of thought of distinct linguistic worlds. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "사전의 역어를 기계적으로 치환해 본들 원문이 지닌 여운과 거리감은 전해지지 않는다. 문화적 배경에 대한 깊은 통찰 없이는 살아 있는 번역이 성립하지 않는 것이다. 뛰어난 번역이란 서로 다른 언어권의 사유를 잇는 창조적 대화에 다름없다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"What Lives Between Words in Translation\" in formal Japanese",
      "Integrates concrete textual evidence (Because it fails to convey the original resonance and interpersonal distance)",
      "Offers a nuanced C1 qualification/implication using 〜なくして / 〜にほかならない / 〜たところで"
    ],
    "rubricKo": [
      "「번역 속 말과 말 사이에 깃드는 것」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(원문이 지닌 여운과 인간적 거리감을 전달하지 못하기 때문에)를 적절히 인용·반영했다",
      "〜なくして / 〜にほかならない / 〜たところで 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-03": {
    "id": "rprod-read-c11-03",
    "readingId": "read-c11-03",
    "revision": 2,
    "level": "C1.1",
    "unitId": "c11-u07",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene and insight of \"Precision Down to the Unseen Joint\" (a profile of traditional Japanese joinery masters) in 2–3 Japanese sentences, connecting the opening image with the closing realization (reading the natural grain tendencies and humidity of the timber).",
    "promptKo": "「보이지 않는 결구까지 닿는 정밀함」(전통 일본 목조 결구 장인들을 조명한 인물 기사)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(나무의 결 성질과 습도)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である) register and apply 〜に至るまで / 〜といえども / 〜を禁じ得ない.",
    "constraintsKo": "격식·문어체(だ・である)를 일관되게 유지하고 〜に至るまで / 〜といえども / 〜を禁じ得ない 표현을 활용하세요.",
    "modelAnswerJa": "釘を一本も使わない木組みの技法では、完成後に見えなくなる接合部に至るまで寸分の狂いも許されない。熟練の宮大工といえども、木の癖や湿度を読み誤れば百年の歳月に耐える構造は組めないのである。解体修理で現れた数百年前の墨書に触れるとき、見えない仕事に誠を尽くした先人への深い敬意を禁じ得ない。",
    "modelAnswerEn": "In nail-free wooden joinery, not the slightest deviation is permitted even down to joints hidden after completion. Even a seasoned shrine carpenter cannot assemble a structure able to endure a century if they misread the timber’s grain tendencies and humidity. Encountering centuries-old ink inscriptions revealed during dismantling repairs, one cannot help feeling deep reverence for predecessors who devoted integrity to unseen work.",
    "modelAnswerKo": "못을 하나도 쓰지 않는 목조 결구 기법에서는 완성 후 보이지 않는 접합부에 이르기까지 한 치의 오차도 허용되지 않는다. 숙련된 사찰 목수라 할지라도 나무의 결과 습도를 잘못 읽으면 백 년을 견딜 구조를 짜 맞출 수 없다. 해체 수리에서 드러난 수백 년 전 먹글씨를 마주할 때면, 눈에 보이지 않는 곳까지 성실함을 다한 선인들에게 깊은 경의를 금할 수 없다.",
    "rubricEn": [
      "Links the opening precision of unseen joints in \"Precision Down to the Unseen Joint\" with the closing reverence",
      "Cites the concrete technical detail from the passage (the natural grain tendencies and humidity of the timber)",
      "Uses cohesive C1.1 syntax incorporating 〜に至るまで, 〜といえども, and 〜を禁じ得ない in consistent register"
    ],
    "rubricKo": [
      "「보이지 않는 결구까지 닿는 정밀함」의 도입 정밀성과 결말의 경의를 유기적으로 연결했다",
      "본문의 구체적 세부(나무의 결 성질과 습도)를 정확히 근거로 제시했다",
      "〜に至るまで, 〜といえども, 〜を禁じ得ない 구문을 일관된 C1.1 문어체로 활용했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-ex01": {
    "id": "rprod-read-c11-ex01",
    "readingId": "read-c11-ex01",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u02",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Why Short-Term Incentives Fall Short\": summarize the author’s thesis, cite the concrete evidence regarding \"Lack of trust on the ground\", and evaluate one broader implication or qualification.",
    "promptKo": "「단기 성과 보상이 한계에 부딪히는 이유」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「현장의 신뢰 결여」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜たところで / 〜といえども / 〜のみならず).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜たところで / 〜といえども / 〜のみならず)을 적용하세요.",
    "modelAnswerJa": "表面的な指標だけを厳格に管理したところで、組織の創造性が自然に高まるわけではない。 過度な短期競争は意欲を削ぐのみならず、長期的な知見の蓄積そのものを損なう。 測定しやすいものだけを重視する陥穽を自覚し、対話を通じた質的評価を併せ持つべきだ。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Even if one strictly manages surface metrics alone, organizational creativity will not naturally rise. Excessive short-term competition not only erodes motivation, but undermines the very accumulation of long-term expertise. Recognizing the trap of valuing only what is easy to measure, organizations should pair metrics with qualitative evaluation through dialogue. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "표면적인 지표만 엄격하게 관리해 봤자 조직의 창의성이 자연스럽게 높아지는 것은 아니다. 과도한 단기 경쟁은 의욕을 꺾을 뿐만 아니라 장기적인 식견의 축적 자체를 훼손한다. 측정하기 쉬운 것만 중시하는 함정을 자각하고 대화를 통한 질적 평가를 병행해야 한다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Why Short-Term Incentives Fall Short\" in formal Japanese",
      "Integrates concrete textual evidence (Lack of trust on the ground)",
      "Offers a nuanced C1 qualification/implication using 〜たところで / 〜といえども / 〜のみならず"
    ],
    "rubricKo": [
      "「단기 성과 보상이 한계에 부딪히는 이유」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(현장의 신뢰 결여)를 적절히 인용·반영했다",
      "〜たところで / 〜といえども / 〜のみならず 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G336",
      "G340",
      "G342"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-ex02": {
    "id": "rprod-read-c11-ex02",
    "readingId": "read-c11-ex02",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u03",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Trust as the Silent Foundation of Civic Life\": summarize the author’s thesis, cite the concrete evidence regarding \"Even trivial checks require huge time and cost\", and evaluate one broader implication or qualification.",
    "promptKo": "「시민 생활의 침묵하는 토대, 신뢰」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「사소한 확인에도 막대한 시간과 비용이 소모된다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜あっての / 〜ものなら / 〜とあれば).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜あっての / 〜ものなら / 〜とあれば)을 적용하세요.",
    "modelAnswerJa": "日常の取引や契約は、法制度のみならず、見知らぬ他者への基礎的な信頼あっての営みである。 利益のためとあれば約束を軽んじてよいという風潮は、結果的に市場の土台を掘り崩す。 目に見えない信頼資本をいかに維持するかが、成熟社会の隠れた課題である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Everyday transactions and contracts exist not merely through legal institutions, but solely because of baseline trust in strangers. An attitude that promises may be treated lightly if it is for profit ultimately undermines the foundation of the market itself. How to sustain invisible trust capital is the hidden challenge of a mature society. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "일상의 거래와 계약은 법 제도뿐만 아니라 낯선 타인에 대한 기초적 신뢰가 있기에 비로소 성립하는 영위이다. 이익을 위해서라면 약속을 가벼이 여겨도 된다는 풍조는 결과적으로 시장의 토대를 무너뜨린다. 눈에 보이지 않는 신뢰 자본을 어떻게 유지할 것인가가 성숙 사회의 숨은 과제이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Trust as the Silent Foundation of Civic Life\" in formal Japanese",
      "Integrates concrete textual evidence (Even trivial checks require huge time and cost)",
      "Offers a nuanced C1 qualification/implication using 〜あっての / 〜ものなら / 〜とあれば"
    ],
    "rubricKo": [
      "「시민 생활의 침묵하는 토대, 신뢰」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(사소한 확인에도 막대한 시간과 비용이 소모된다)를 적절히 인용·반영했다",
      "〜あっての / 〜ものなら / 〜とあれば 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G344",
      "G345",
      "G346"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-ex03": {
    "id": "rprod-read-c11-ex03",
    "readingId": "read-c11-ex03",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u06",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Craftsmanship in Architectural Preservation\": summarize the author’s thesis, cite the concrete evidence regarding \"Nail-free joinery allowing not even a few millimeters of error\", and evaluate one broader implication or qualification.",
    "promptKo": "「문화재 건축 보존에 깃든 장인 정신」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「못 하나 쓰지 않는 목조 결구 접합부의 수 밀리미터 오차조차 허용하지 않는 정밀성」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜はもとより / 〜に至っては / 〜をおいてほかにない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜はもとより / 〜に至っては / 〜をおいてほかにない)을 적용하세요.",
    "modelAnswerJa": "数百年前の木造寺院を修復するには、設計図の知識はもとより、木材の癖を読み解く経験が不可欠だ。 この難工事を指揮できる人物は、半世紀現場に立ち続けた宮大工の棟梁をおいてほかにない。 古い柱を削り直し次の百年へつなぐ仕事は、時代を超えた対話そのものである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Restoring a centuries-old wooden temple requires not only blueprint knowledge, of course, but also experience reading the quirks of timber. There is no one else besides the master shrine carpenter who has stood on site for half a century capable of directing this difficult work. Re-planing ancient pillars to connect them to the next hundred years is itself a dialogue across centuries. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "수백 년 된 목조 사찰을 복원하려면 설계도 지식은 물론이거니와 목재의 성질을 읽어 내는 경험이 필수적이다. 이 난공사를 지휘할 수 있는 인물은 반세기 동안 현장을 지켜 온 궁목수 도편수 외에는 달리 없다. 오래된 기둥을 다시 깎아 다음 백 년으로 잇는 작업은 시대를 초월한 대화 그 자체이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Craftsmanship in Architectural Preservation\" in formal Japanese",
      "Integrates concrete textual evidence (Nail-free joinery allowing not even a few millimeters of error)",
      "Offers a nuanced C1 qualification/implication using 〜はもとより / 〜に至っては / 〜をおいてほかにない"
    ],
    "rubricKo": [
      "「문화재 건축 보존에 깃든 장인 정신」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(못 하나 쓰지 않는 목조 결구 접합부의 수 밀리미터 오차조차 허용하지 않는 정밀성)를 적절히 인용·반영했다",
      "〜はもとより / 〜に至っては / 〜をおいてほかにない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G356",
      "G357",
      "G358"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-ex04": {
    "id": "rprod-read-c11-ex04",
    "readingId": "read-c11-ex04",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u08",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Public Policy Notice on Open Civic Data\" (An institutional announcement featuring 〜に照らして, 〜をもって, and 〜に先立ち.): summarize the required action or policy point (A public comment period for citizens and specialists) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「공공 시민 데이터 개방 정책 공고」(「〜に照らして / 〜をもって / 〜に先立ち」를 활용한 공식 행정 공고.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(시민과 전문가를 대상으로 한 의견 공모)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.1) with appropriate keigo or discourse framing (〜に照らして / 〜をもって / 〜に先立ち).",
    "constraintsKo": "C1.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜に照らして / 〜をもって / 〜に先立ち 구문을 포함하세요.",
    "modelAnswerJa": "新指針の施行に先立ち、市民および専門家からの意見公募を実施した。 透明性の向上と安心の確保を両立させることが、本改定の主眼である。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Prior to enacting the new guidelines, we conducted a public comment period for citizens and specialists. Balancing greater transparency with assured safety is the primary objective of this revision. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "새 지침 시행에 앞서 시민 및 전문가로부터 의견 공모를 실시하였다. 투명성 향상과 안전 확보를 양립시키는 것이 이번 개정의 핵심이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Public Policy Notice on Open Civic Data\" (A public comment period for citizens and specialists)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.1 formal/keigo register (〜に照らして / 〜をもって / 〜に先立ち)"
    ],
    "rubricKo": [
      "「공공 시민 데이터 개방 정책 공고」의 핵심 실무·정책 쟁점(시민과 전문가를 대상으로 한 의견 공모)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.1 격식체·경어(〜に照らして / 〜をもって / 〜に先立ち)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G366",
      "G367",
      "G368"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-ex05": {
    "id": "rprod-read-c11-ex05",
    "readingId": "read-c11-ex05",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u09",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"Evening Rain Along the Kamo River\" (A short literary vignette using figurative 〜かのように, 〜めく, and 〜ずにはおかない.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (Having an early hint or quality of autumn).",
    "promptKo": "「가모가와 강변의 저녁 비」(비유 표현 「〜かのように / 〜めく / 〜ずにはおかない」가 어우러진 문학 소품.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(가을 기운이 은은히 감돌기 시작한 분위기)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜かのように / 〜めく / 〜ずにはおかない.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜かのように / 〜めく / 〜ずにはおかない 표현을 활용하세요.",
    "modelAnswerJa": "蒸し暑い午後の空気を切り裂くかのように、比叡山の向こうから大粒の雨が降り出した。 さらに、雨宿りする人々の間に流れた短い沈黙は、忙しい日々を一時忘れさせずにはおかなかった。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "As if slicing through the humid afternoon air, heavy raindrops began falling from beyond Mount Hiei. Furthermore, The brief silence that flowed among those sheltering from the rain could not help but make them momentarily forget their hectic days. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "무더운 오후의 공기를 가르듯 히에이산 너머로부터 굵은 빗방울이 쏟아지기 시작했다. 나아가 비를 피하는 사람들 사이에 흐른 짧은 침묵은 분주한 일상을 잠시 잊게 만들지 않을 수 없었다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Evening Rain Along the Kamo River\" with its closing insight",
      "Cites a concrete detail from the passage (Having an early hint or quality of autumn)",
      "Uses cohesive C1.1 syntax and consistent register (〜かのように / 〜めく / 〜ずにはおかない)"
    ],
    "rubricKo": [
      "「가모가와 강변의 저녁 비」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(가을 기운이 은은히 감돌기 시작한 분위기)를 정확히 근거로 제시했다",
      "C1.1 수준의 응집력 있는 구문(〜かのように / 〜めく / 〜ずにはおかない)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G362",
      "G371",
      "G372"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-ex06": {
    "id": "rprod-read-c11-ex06",
    "readingId": "read-c11-ex06",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u10",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Evaluating Statistical Claims Critically\": summarize the author’s thesis, cite the concrete evidence regarding \"The average pushed up by high earners\", and evaluate one broader implication or qualification.",
    "promptKo": "「통계적 주장을 비판적으로 읽어 내기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「고소득층에 의해 끌어올려진 평균값」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜に過ぎない / 〜とは言えなくもない / 前者・後者).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜に過ぎない / 〜とは言えなくもない / 前者・後者)을 적용하세요.",
    "modelAnswerJa": "報告書では「平均所得の上昇」が強調されているが、平均値は全体の一側面に過ぎない。 経済全体の規模が拡大したという点では成果が出たとは言えなくもないが、実感との隔たりは無視できない。 数値を鵜呑みにせず、その算出根拠と分布を問い直す姿勢が読解の核心である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "The report highlights a \"rise in average income,\" yet an average is nothing more than a single facet of the whole. In terms of overall economic scale expanding, one cannot say there were no results at all, yet the gap with lived reality cannot be ignored. Refusing to swallow numbers uncritically and questioning their calculation basis and distribution lies at the heart of critical reading. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "보고서에서는 \"평균 소득의 상승\"이 강조되고 있지만, 평균치는 전체의 한 측면에 지나지 않는다. 경제 전체의 규모가 확대되었다는 점에서는 성과가 없다고 말할 수는 없으나, 체감과의 간극은 무시할 수 없다. 수치를 그대로 받아들이지 않고 그 산출 근거와 분포를 되묻는 자세가 비판적 독해의 핵심이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Evaluating Statistical Claims Critically\" in formal Japanese",
      "Integrates concrete textual evidence (The average pushed up by high earners)",
      "Offers a nuanced C1 qualification/implication using 〜に過ぎない / 〜とは言えなくもない / 前者・後者"
    ],
    "rubricKo": [
      "「통계적 주장을 비판적으로 읽어 내기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(고소득층에 의해 끌어올려진 평균값)를 적절히 인용·반영했다",
      "〜に過ぎない / 〜とは言えなくもない / 前者・後者 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G349",
      "G376",
      "G377"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-01": {
    "id": "rprod-read-c11-b24-01",
    "readingId": "read-c11-b24-01",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u01",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Why Archival Digitization Alone Cannot Save Fragile Films\": summarize the author’s thesis, cite the concrete evidence regarding \"File formats become obsolete and digital storage media also have finite lifespans\", and evaluate one broader implication or qualification.",
    "promptKo": "「디지털화만으로 희귀 필름을 영구 보존할 수 없는 이유」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「데이터 형식의 진부화와 디지털 저장 매체의 유한한 수명 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜にとどまらず / 〜すら / 〜あっての).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜にとどまらず / 〜すら / 〜あっての)을 적용하세요.",
    "modelAnswerJa": "二十世紀に撮影された映画フィルムは、温度や湿度の管理を怠れば数十年で酢酸臭を放ち、再生すら不可能な状態へ劣化する。 適切に低温保管された原版フィルムがあってのデジタル復元であり、物理的な原本を廃棄してしまえば、将来の技術でより豊かな階調を読み取る道も閉ざされる。 最新のデジタル技術と地道な低温収蔵庫の維持という二本柱を堅持することこそ、映像文化への誠実な責任である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Motion-picture film shot in the twentieth century emits an acetic odor within decades if temperature and humidity control are neglected, deteriorating to a state where even playback becomes impossible. Digital restoration is only possible because of properly cold-stored original film; if the physical master is discarded, the path to extracting richer tonal gradation with future technology is closed off as well. Upholding both pillars—cutting-edge digital tools and the unglamorous maintenance of cold-storage vaults—constitutes genuine responsibility toward visual culture. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "20세기에 촬영된 영화 필름은 온도와 습도 관리를 소홀히 하면 수십 년 만에 초산 냄새를 풍기며 재생조차 불가능한 상태로 열화된다. 적절히 저온 보관된 원본 필름이 있기에 디지털 복원이 가능하며, 물리적 원본을 폐기해 버리면 미래 기술로 더 풍부한 계조를 읽어 낼 길마저 닫히고 만다. 최신 디지털 기술과 묵묵한 저온 수장고 유지라는 두 기둥을 굳건히 지켜 나가는 것이야말로 영상 문화에 대한 성실한 책임이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Why Archival Digitization Alone Cannot Save Fragile Films\" in formal Japanese",
      "Integrates concrete textual evidence (File formats become obsolete and digital storage media also have finite lifespans)",
      "Offers a nuanced C1 qualification/implication using 〜にとどまらず / 〜すら / 〜あっての"
    ],
    "rubricKo": [
      "「디지털화만으로 희귀 필름을 영구 보존할 수 없는 이유」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(데이터 형식의 진부화와 디지털 저장 매체의 유한한 수명 때문에)를 적절히 인용·반영했다",
      "〜にとどまらず / 〜すら / 〜あっての 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G336",
      "G337",
      "G338"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-02": {
    "id": "rprod-read-c11-b24-02",
    "readingId": "read-c11-b24-02",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u01",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Beyond Surface Hospitality: Designing Inclusive Public Signage\": summarize the author’s thesis, cite the concrete evidence regarding \"Not only foreign visitors, but also seniors with weak vision and rushing commuters lose sight of key arrows\", and evaluate one broader implication or qualification.",
    "promptKo": "「표면적 환대를 넘어: 포용적 공공 안내 표지 설계」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「외국인 여행객뿐 아니라 시력이 약한 고령자와 서두르는 통근객까지 핵심 화살표를 놓치게 된다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜ばかりでなく / 〜に至るまで / 〜に限ったことではない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜ばかりでなく / 〜に至るまで / 〜に限ったことではない)을 적용하세요.",
    "modelAnswerJa": "主要駅や空港では四か国語表記の案内板が当たり前になったが、情報を並べるだけでは迷わない空間は実現しない。 優れた公共サインは色彩の対比やピクトグラムの造形に至るまで、言葉に頼らず瞬時に理解できる階層構造を備えている。 真のおもてなしとは翻訳の数を誇ることではなく、誰もが心理的な負担なく移動できる明快な秩序を築くことに他ならない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Four-language directional boards have become commonplace at major stations and airports, yet simply crowding translations onto a sign does not create an intuitive space. Well-crafted public signage possesses a clear visual hierarchy—down to color contrast and pictogram form—that can be grasped instantaneously without relying solely on text. True hospitality does not lie in boasting about the number of translated languages, but in building a lucid spatial order through which anyone can move without psychological strain. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "주요 역과 공항에서 4개국어 안내판이 당연해졌지만, 정보를 나열하는 것만으로는 길 잃지 않는 공간이 실현되지 않는다. 우수한 공공 사인은 색채 대비와 픽토그램 조형에 이르기까지 언어에 의존하지 않고도 순식간에 이해할 수 있는 위계 구조를 갖추고 있다. 진정한 환대는 번역 언어의 수를 과시하는 것이 아니라 누구나 심리적 부담 없이 이동할 수 있는 명쾌한 질서를 세우는 데 있다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Beyond Surface Hospitality: Designing Inclusive Public Signage\" in formal Japanese",
      "Integrates concrete textual evidence (Not only foreign visitors, but also seniors with weak vision and rushing commuters lose sight of key arrows)",
      "Offers a nuanced C1 qualification/implication using 〜ばかりでなく / 〜に至るまで / 〜に限ったことではない"
    ],
    "rubricKo": [
      "「표면적 환대를 넘어: 포용적 공공 안내 표지 설계」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(외국인 여행객뿐 아니라 시력이 약한 고령자와 서두르는 통근객까지 핵심 화살표를 놓치게 된다)를 적절히 인용·반영했다",
      "〜ばかりでなく / 〜に至るまで / 〜に限ったことではない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G337",
      "G339",
      "G340"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-03": {
    "id": "rprod-read-c11-b24-03",
    "readingId": "read-c11-b24-03",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u02",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Even Amid Automation, Diagnostic Intuition Matters\": summarize the author’s thesis, cite the concrete evidence regarding \"Because they capture only cross-sections of a patient’s much broader daily life\", and evaluate one broader implication or qualification.",
    "promptKo": "「자동화 시대에도 임상 직관이 중요한 이유」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「환자의 방대한 일상 배경 가운데 일부만을 잘라 낸 단면에 불과하기 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜といえども / 〜であれ / 〜たところで).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜といえども / 〜であれ / 〜たところで)을 적용하세요.",
    "modelAnswerJa": "画像解析の精度がいかに向上したといえども、診察室の扉を開けて入ってくる患者の歩き方や呼吸の乱れを見抜く臨床の眼は代替できない。 最新の支援機器を並べたところで、患者が「実は先月から眠れていない」と安心して打ち明けられる信頼関係がなければ本質には迫れない。 画面に映るデータから一歩目を離し、目の前の一人と向き合う基本こそ、技術が進歩するほど重みを増していく。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "No matter how much the accuracy of medical image analysis has advanced, nothing can replace the clinical eye that notices a patient’s gait or labored breathing as they walk through the consultation door. Even if one lines up the latest diagnostic devices, without a relationship of trust in which a patient feels safe confiding “actually, I haven’t been able to sleep since last month,” one cannot reach the heart of the illness. Stepping back from data on a screen to face the individual sitting right before you—that basic discipline grows weightier the more technology advances. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "영상 분석의 정밀도가 아무리 향상되었다 하더라도, 진찰실 문을 열고 들어오는 환자의 걸음걸이나 호흡의 흐트러짐을 간파하는 임상의 눈은 대체할 수 없다. 최신 지원 장비를 늘어놓아 봤자 환자가 “실은 지난달부터 잠을 못 자고 있어요”라고 안심하고 털어놓을 수 있는 신뢰 관계가 없다면 본질에 다가갈 수 없다. 화면에 비친 데이터에서 잠시 눈을 떼고 눈앞의 한 사람과 마주하는 기본이야말로 기술이 진보할수록 무게감을 더해 간다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Even Amid Automation, Diagnostic Intuition Matters\" in formal Japanese",
      "Integrates concrete textual evidence (Because they capture only cross-sections of a patient’s much broader daily life)",
      "Offers a nuanced C1 qualification/implication using 〜といえども / 〜であれ / 〜たところで"
    ],
    "rubricKo": [
      "「자동화 시대에도 임상 직관이 중요한 이유」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(환자의 방대한 일상 배경 가운데 일부만을 잘라 낸 단면에 불과하기 때문에)를 적절히 인용·반영했다",
      "〜といえども / 〜であれ / 〜たところで 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G341",
      "G342",
      "G343"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-04": {
    "id": "rprod-read-c11-b24-04",
    "readingId": "read-c11-b24-04",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u02",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"A Small Island Post Office That Outlived Economic Logic\" (A quiet literary essay about a one-room post office on a Seto Inland Sea island of eighty residents.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (The 10:00 a.m. arrival of the mailbag off the ferry).",
    "promptKo": "「경제 논리를 넘어 살아남은 작은 섬 우체국」(주민 80명의 세토내해 섬에 자리한 단칸 우체국을 그린 잔잔한 문학 수필.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(연락선에서 우편 자루가 내려지는 오전 10시)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜とはいえ / 〜にもかかわらず / 〜ずにはおかない.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜とはいえ / 〜にもかかわらず / 〜ずにはおかない 표현을 활용하세요.",
    "modelAnswerJa": "人口わずか八十人足らずの離島に建つ木造の郵便局は、経済効率だけを物差しにすればとっくに統廃合されていても不思議ではない。 さらに、郵便局長の田辺さんは、荷物を手渡す合間に「昨日は膝の調子はどうだったか」と一人ひとりの顔色を確かめる。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "Standing on an outlying island of fewer than eighty residents, the wooden post office might well have been closed and consolidated long ago if judged solely by economic efficiency. Furthermore, Between handing over parcels, Postmaster Tanabe checks each resident’s complexion, asking, “How was your knee feeling yesterday?” Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "인구가 불과 80명 남짓한 외딴섬에 자리한 목조 우체국은 경제 효율만을 잣대로 삼았다면 진작에 통폐합되었더라도 이상하지 않을 곳이다. 나아가 우체국장 다나베 씨는 소포를 건네는 틈틈이 “어제 무릎은 좀 괜찮으셨나요?”라며 한 사람 한 사람의 안색을 살핀다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"A Small Island Post Office That Outlived Economic Logic\" with its closing insight",
      "Cites a concrete detail from the passage (The 10:00 a.m. arrival of the mailbag off the ferry)",
      "Uses cohesive C1.1 syntax and consistent register (〜とはいえ / 〜にもかかわらず / 〜ずにはおかない)"
    ],
    "rubricKo": [
      "「경제 논리를 넘어 살아남은 작은 섬 우체국」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(연락선에서 우편 자루가 내려지는 오전 10시)를 정확히 근거로 제시했다",
      "C1.1 수준의 응집력 있는 구문(〜とはいえ / 〜にもかかわらず / 〜ずにはおかない)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G341",
      "G344",
      "G345"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-05": {
    "id": "rprod-read-c11-b24-05",
    "readingId": "read-c11-b24-05",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u03",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Unspoken Norms in Academic Peer Review Letters\": summarize the author’s thesis, cite the concrete evidence regarding \"That the paper has not yet sufficiently demonstrated its originality\", and evaluate one broader implication or qualification.",
    "promptKo": "「학술지 심사평에 담긴 암묵적 규범」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「논문이 독창성을 아직 충분히 입증하지 못했다는 지적」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜を前提とする / 〜とは言い難い / 〜と言えよう).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜を前提とする / 〜とは言い難い / 〜と言えよう)을 적용하세요.",
    "modelAnswerJa": "初めて学術誌へ論文を投稿した若手研究者のなかには、査読結果の丁寧な文面を楽観的に受け止めて戸惑う者が少なくない。 査読という制度は、投稿者と審査者が互いに検証可能な根拠を尊重することを前提として成り立っている。 抑制された表現の背後にある学術的要請を読み解く力こそ、研究共同体での対話を深める第一歩と言えよう。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Among early-career scholars submitting to an academic journal for the first time, many are caught off guard after reading the polite wording of a peer review too optimistically. The institution of peer review rests on the implicit assumption that both author and reviewer respect verifiable evidence. The ability to decode the scholarly demands resting behind restrained phrasing may be called the first step toward deeper dialogue within a research community. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "처음 학술지에 논문을 투고한 신진 연구자 가운데는 심사 결과의 정중한 문구를 낙관적으로 받아들였다가 당황하는 이들이 적지 않다. 논문 심사라는 제도는 투고자와 심사자가 서로 검증 가능한 근거를 존중한다는 전제 위에 성립한다. 절제된 표현 뒤에 숨은 학술적 요구를 읽어 내는 힘이야말로 연구 공동체 내 대화를 심화하는 첫걸음이라 할 수 있다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Unspoken Norms in Academic Peer Review Letters\" in formal Japanese",
      "Integrates concrete textual evidence (That the paper has not yet sufficiently demonstrated its originality)",
      "Offers a nuanced C1 qualification/implication using 〜を前提とする / 〜とは言い難い / 〜と言えよう"
    ],
    "rubricKo": [
      "「학술지 심사평에 담긴 암묵적 규범」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(논문이 독창성을 아직 충분히 입증하지 못했다는 지적)를 적절히 인용·반영했다",
      "〜を前提とする / 〜とは言い難い / 〜と言えよう 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G346",
      "G347",
      "G348"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-06": {
    "id": "rprod-read-c11-b24-06",
    "readingId": "read-c11-b24-06",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u03",
    "genre": "everyday",
    "taskKind": "stance",
    "promptEn": "In \"What a Neighborhood Bulletin Board Leaves Unsaid\", explain the specific dilemma presented in the passage (A gentle appeal asking people to follow waste-sorting rules without causing direct confrontation) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「동네 게시판이 말하지 않고 남기는 것」에서 제기된 구체적 쟁점(직접적인 충돌을 피하면서 분리수거 규칙을 지켜 달라고 완곡히 당부하는 메시지)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent C1.1 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜を前提として / 〜ならではの / 〜に違いない.",
    "constraintsKo": "C1.1 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜を前提として / 〜ならではの / 〜に違いない 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "住宅街の角に立つ町内会の掲示板には、防災訓練や資源回収の案内とともに、「いつも綺麗にご利用いただきありがとうございます」という一文が添えられている。 直接の禁止や罰則を掲げる代わりに相手の良識を先取りして称える表現は、近隣関係の摩擦を避ける暮らしならではの知恵である。 柔らかな気遣いの文化を保ちつつも、誰もが迷わぬよう具体的な手順を明示する工夫が、これからの地域社会には不可欠だろう。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "On the neighborhood association bulletin board at a residential corner, notices for disaster drills and recycling are accompanied by the line, “Thank you for always keeping this area clean.” Praising others’ goodwill in advance instead of posting blunt prohibitions or penalties is a wisdom particular to neighborhood life seeking to avoid friction. Preserving a culture of gentle consideration while also stating concrete procedures clearly so no one is confused will be indispensable for communities going forward. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "주택가 모퉁이에 서 있는 마을회 게시판에는 방재 훈련과 재활용 수거 안내와 함께 “항상 깨끗하게 이용해 주셔서 감사합니다”라는 한 문장이 덧붙여져 있다. 직접적인 금지나 벌칙을 내거는 대신 상대의 양식을 미리 칭찬하는 표현은 이웃 간 마찰을 피하려는 생활 특유의 지혜이다. 부드러운 배려의 문화를 지키면서도 누구나 헷갈리지 않도록 구체적 절차를 명시하는궁리가 앞으로의 지역 사회에는 필수적일 것이다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"What a Neighborhood Bulletin Board Leaves Unsaid\" accurately",
      "Cites specific textual evidence (A gentle appeal asking people to follow waste-sorting rules without causing direct confrontation) rather than generalities",
      "States a qualified personal stance using C1.1 connectors (〜を前提として / 〜ならではの / 〜に違いない)"
    ],
    "rubricKo": [
      "「동네 게시판이 말하지 않고 남기는 것」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(직접적인 충돌을 피하면서 분리수거 규칙을 지켜 달라고 완곡히 당부하는 메시지)를 인용했다",
      "C1.1 논리 연결 표현(〜を前提として / 〜ならではの / 〜に違いない)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G346",
      "G349",
      "G350"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-07": {
    "id": "rprod-read-c11-b24-07",
    "readingId": "read-c11-b24-07",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u04",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Reading Subjectless Exchanges in a Film Editing Room\" (A documentary director and film editor refining a final scene where subjects and objects are frequently omitted.): summarize the required action or policy point (Overlapping the audio ahead of the image, the technique used on the bridge scene last week) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「영화 편집실의 주어 없는 대화 읽어 내기」(주어와 목적어가 빈번히 생략되는 다큐멘터리 감독과 편집자의 최종 편집 대화.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(지난주 다리 장면에서 썼던, 소리를 먼저 깔고 영상을 한 박자 늦추는 편집 기법)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.1) with appropriate keigo or discourse framing (省略と照応 / こそあど指示語 / 〜てみる).",
    "constraintsKo": "C1.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 省略と照応 / こそあど指示語 / 〜てみる 구문을 포함하세요.",
    "modelAnswerJa": "監督、終盤の漁港の場面ですが、最初の波の音を三秒ほど長めに残してみました。一度通して見ていただけますか。 承知しました。あの沈黙があるからこそ、最後の一言が生きますものね。十分ほどで組み直します。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Director, for the harbor scene near the end, I tried leaving the opening sound of waves about three seconds longer. Could you watch it straight through once? Understood. It is precisely because of that silence that the final line comes alive. I will re-edit it in about ten minutes. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "감독님, 종반부 어항 장면인데요, 처음 파도 소리를 3초 정도 길게 남겨 보았습니다. 한 번 쭉 이어서 봐 주실 수 있을까요? 알겠습니다. 바로 그 침묵이 있기에 마지막 한마디가 살아나니까요. 10분 정도면 다시 편집하겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Reading Subjectless Exchanges in a Film Editing Room\" (Overlapping the audio ahead of the image, the technique used on the bridge scene last week)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.1 formal/keigo register (省略と照応 / こそあど指示語 / 〜てみる)"
    ],
    "rubricKo": [
      "「영화 편집실의 주어 없는 대화 읽어 내기」의 핵심 실무·정책 쟁점(지난주 다리 장면에서 썼던, 소리를 먼저 깔고 영상을 한 박자 늦추는 편집 기법)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.1 격식체·경어(省略と照応 / こそあど指示語 / 〜てみる)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G351",
      "G352",
      "G353"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-08": {
    "id": "rprod-read-c11-b24-08",
    "readingId": "read-c11-b24-08",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u04",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Cohesive Reference Across Classical and Modern Essays\": summarize the author’s thesis, cite the concrete evidence regarding \"Through consistent narrative viewpoint, particles, and giving-and-receiving expressions\", and evaluate one broader implication or qualification.",
    "promptKo": "「고전과 현대 수필을 잇는 지시와 생략의 결속력」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「시점의 일관성과 조사·수수 표현의 기능을 통해서」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (指示語の照応 / 〜にほかならない / 〜つつある).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(指示語の照応 / 〜にほかならない / 〜つつある)을 적용하세요.",
    "modelAnswerJa": "日本語の長文を読む際、学習者が最も戸惑いやすいのは、主語の頻繁な省略と「それ」「こうした」といった指示語の広い指し示し方である。 また、段落冒頭に置かれる「こうした背景」や「この点」といった語は、直前の一語だけでなく前段落全体の論旨を一括して受け止める機能を担う。 省略とは情報の欠落ではなく、書き手と読み手が共有する文脈を信頼した高度な経済性にほかならないのである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "When reading long Japanese texts, what tends to puzzle learners most is the frequent omission of subjects and the broad scope of demonstratives such as “sore” and “koushita.” Moreover, phrases placed at the start of a paragraph such as “against such a background” or “on this point” function to encapsulate not just a single preceding noun, but the entire thesis of the prior paragraph. Ellipsis is not an absence of information; it is nothing less than a sophisticated economy built on trust in the context shared by writer and reader. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "일본어 장문을 읽을 때 학습자가 가장 당황하기 쉬운 부분은 주어의 빈번한 생략과 ‘소레’, ‘코시타’ 같은 지시어의 폭넓은 지시 방식이다. 또한 문단 첫머리에 놓이는 “이러한 배경”이나 “이 점” 같은 어구는 바로 앞 단어 하나뿐만 아니라 앞 문단 전체의 논지를 한꺼번에 받아내는 기능을 맡는다. 생략이란 정보의 결락이 아니라 필자와 독자가 공유하는 문맥을 신뢰하는 고도의 경제성에 다름없는 것이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Cohesive Reference Across Classical and Modern Essays\" in formal Japanese",
      "Integrates concrete textual evidence (Through consistent narrative viewpoint, particles, and giving-and-receiving expressions)",
      "Offers a nuanced C1 qualification/implication using 指示語の照応 / 〜にほかならない / 〜つつある"
    ],
    "rubricKo": [
      "「고전과 현대 수필을 잇는 지시와 생략의 결속력」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(시점의 일관성과 조사·수수 표현의 기능을 통해서)를 적절히 인용·반영했다",
      "指示語の照応 / 〜にほかならない / 〜つつある 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G351",
      "G354",
      "G355"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-09": {
    "id": "rprod-read-c11-b24-09",
    "readingId": "read-c11-b24-09",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u05",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Judging the Limits of Predictive Flood Models\": summarize the author’s thesis, cite the concrete evidence regarding \"A slight shift of a few kilometers in a rainband can drastically alter watershed rainfall\", and evaluate one broader implication or qualification.",
    "promptKo": "「홍수 예측 모델의 한계를 가늠하기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「선상강수대 위치가 불과 몇 킬로미터만 어긋나도 유역 강우량이 완전히 달라지기 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜とは言い切れない / 〜かねない / 〜に越したことはない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜とは言い切れない / 〜かねない / 〜に越したことはない)을 적용하세요.",
    "modelAnswerJa": "気象レーダーと数値解析の進歩により、河川水位の数時間先の予測は飛躍的に精緻になった。 不確実性を隠して単一の数値だけを提示すると、結果が外れた際に住民の信頼を損ね、次回の避難を遅らせかねない。 空振り」を恐れて躊躇するより、幅のある情報を前提に早めの備えを選ぶ合意を平時から育てておくに越したことはない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Thanks to advances in weather radar and numerical modeling, forecasts of river levels several hours ahead have grown remarkably refined. Presenting only a single figure while hiding uncertainty risks eroding public trust when outcomes diverge, potentially delaying evacuation the next time. Rather than hesitating out of fear of false alarms, nothing beats cultivating peacetime consensus to choose early preparation based on probabilistic ranges. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "기상 레이더와 수치 해석의 진보로 몇 시간 뒤의 하천 수위 예측은 비약적으로 정교해졌다. 불확실성을 감춘 채 단일 수치만 제시하면 결과가 빗나갔을 때 주민 신뢰를 해쳐 다음번 대피를 늦출 우려가 있다. ‘헛수고’를 두려워해 망설이기보다 폭이 있는 정보를 전제로 이른 대비를 선택하는 합의를 평상시부터 길러 두는 편이 무엇보다 낫다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Judging the Limits of Predictive Flood Models\" in formal Japanese",
      "Integrates concrete textual evidence (A slight shift of a few kilometers in a rainband can drastically alter watershed rainfall)",
      "Offers a nuanced C1 qualification/implication using 〜とは言い切れない / 〜かねない / 〜に越したことはない"
    ],
    "rubricKo": [
      "「홍수 예측 모델의 한계를 가늠하기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(선상강수대 위치가 불과 몇 킬로미터만 어긋나도 유역 강우량이 완전히 달라지기 때문에)를 적절히 인용·반영했다",
      "〜とは言い切れない / 〜かねない / 〜に越したことはない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G356",
      "G357",
      "G358"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-10": {
    "id": "rprod-read-c11-b24-10",
    "readingId": "read-c11-b24-10",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u05",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"The Quiet Doubt Behind an Optimistic Merger Briefing\" (Two department heads quietly assessing unstated operational risks right after a corporate merger town hall.): summarize the required action or policy point (An overly optimistic timeline for merging core IT systems) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「낙관적 합병 설명회 뒤에 남은 조용한 의구심」(기업 합병 설명회 직후 언급되지 않은 운영 리스크를 차분히 진단하는 두 부서장.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(핵심 기간 시스템 통합 기간을 지나치게 낙관적으로 잡은 점)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.1) with appropriate keigo or discourse framing (〜とも限らない / 〜きらいがある / 〜ざるを得ない).",
    "constraintsKo": "C1.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜とも限らない / 〜きらいがある / 〜ざるを得ない 구문을 포함하세요.",
    "modelAnswerJa": "先ほどの統合説明会、経営陣の見通しは随分と前向きでしたが、森さんはどう聞かれましたか。 それなら営業側からも主要取引先の締日リストを出して裏付けを揃えましょう。懸念を数字で示せば、役員会も耳を傾けてくれるはずです。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In that merger briefing just now, leadership’s outlook sounded quite upbeat—how did it strike you, Mori-san? In that case, Sales will supply the billing-cutoff schedule of our major accounts to back it up. If we present our concerns with concrete figures, the executive board should listen. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "조금 전 통합 설명회에서 경영진 전망이 상당히 낙관적이었는데, 모리 부장님께서는 어떻게 들으셨습니까? 그렇다면 영업 쪽에서도 주요 거래처 마감일 목록을 제공해 근거를 갖추겠습니다. 우려를 수치로 제시하면 이사회도 귀를 기울여 줄 것입니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"The Quiet Doubt Behind an Optimistic Merger Briefing\" (An overly optimistic timeline for merging core IT systems)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.1 formal/keigo register (〜とも限らない / 〜きらいがある / 〜ざるを得ない)"
    ],
    "rubricKo": [
      "「낙관적 합병 설명회 뒤에 남은 조용한 의구심」의 핵심 실무·정책 쟁점(핵심 기간 시스템 통합 기간을 지나치게 낙관적으로 잡은 점)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.1 격식체·경어(〜とも限らない / 〜きらいがある / 〜ざるを得ない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G356",
      "G359",
      "G360"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-11": {
    "id": "rprod-read-c11-b24-11",
    "readingId": "read-c11-b24-11",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u05",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Caution Before Declaring a Historical Mystery Solved\": summarize the author’s thesis, cite the concrete evidence regarding \"Examining paper quality, handwriting, political intent at creation, and whether it might be a later copy\", and evaluate one broader implication or qualification.",
    "promptKo": "「역사적 수수께끼 해결을 성급히 선언하기 전에」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「지질·필적 감정, 작성 당시의 정치적 의도, 후대 필사본 가능성까지 면밀히 검증하기」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜とは断定できない / 〜に違いない / 〜べきではないか).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜とは断定できない / 〜に違いない / 〜べきではないか)을 적용하세요.",
    "modelAnswerJa": "古い蔵から未確認の書状が見つかると、報道ではしばしば「定説を覆す大発見」という見出しが躍る。 紙質や筆跡の鑑定、作成当時の政治的意図、さらには後世の写本である可能性まで丹念に検証して初めて、史料の位置づけが定まる。 断定の快感に流されず、分からないことを「まだ分からない」と誠実に留保する態度こそ、歴史への敬意ではないだろうか。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Whenever an uncatalogued letter emerges from an old storehouse, headlines frequently proclaim a “major discovery overturning established history.” Only after painstakingly verifying paper fiber, calligraphy, political motives at the time of writing, and even the possibility of a later copy can a document’s true place be established. Resisting the allure of sweeping certainty and honestly holding open what remains unknown—is that not true respect for history? While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "오래된 곳간에서 미확인 서찰이 발견되면 언론에서는 종종 “정설을 뒤집는 대발견”이라는 제목이 춤을 춘다. 종이 재질과 필적 감정, 작성 당시의 정치적 의도, 나아가 후대 필사본일 가능성까지 면밀히 검증해야 비로소 사료의 위상이 정해진다. 단정의 쾌감에 휩쓸리지 않고 모르는 것을 “아직 모른다”고 성실히 유보하는 태도야말로 역사에 대한 경의가 아닐까. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Caution Before Declaring a Historical Mystery Solved\" in formal Japanese",
      "Integrates concrete textual evidence (Examining paper quality, handwriting, political intent at creation, and whether it might be a later copy)",
      "Offers a nuanced C1 qualification/implication using 〜とは断定できない / 〜に違いない / 〜べきではないか"
    ],
    "rubricKo": [
      "「역사적 수수께끼 해결을 성급히 선언하기 전에」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(지질·필적 감정, 작성 당시의 정치적 의도, 후대 필사본 가능성까지 면밀히 검증하기)를 적절히 인용·반영했다",
      "〜とは断定できない / 〜に違いない / 〜べきではないか 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G356",
      "G358",
      "G360"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-12": {
    "id": "rprod-read-c11-b24-12",
    "readingId": "read-c11-b24-12",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u06",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"How Crisis Rhetoric Compresses Civic Debate\": summarize the author’s thesis, cite the concrete evidence regarding \"Calm comparison of alternatives and side effects is labeled as indecisiveness\", and evaluate one broader implication or qualification.",
    "promptKo": "「위기 수사법이 시민 숙의를 압축하는 방식」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「여러 대안과 부작용을 차분히 비교하는 시간 자체가 “우유부단”으로 치부되기 쉽다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜あまり / 〜なくして / 〜にほかならない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜あまり / 〜なくして / 〜にほかならない)을 적용하세요.",
    "modelAnswerJa": "公共政策の議論において「今すぐ決断しなければ手遅れになる」という危機の修辞は、人々の関心を一気に喚起する力を持つ。 賛成か反対かの二項対立へ圧縮された言説のなかでは、条件付きの修正案や少数意見は居場所を失う。 緊急性を認めつつも議論の余白を守ることこそ、成熟した市民社会の知性にほかならない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "In public policy debates, crisis rhetoric—“if we do not decide right now it will be too late”—holds the power to mobilize attention instantaneously. Inside discourse compressed into a binary of for or against, conditional amendments and minority viewpoints lose their footing. Acknowledging urgency while still safeguarding breathing room for deliberation is nothing less than the intelligence of a mature civic society. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "공공 정책 논의에서 “지금 당장 결단하지 않으면 늦는다”는 위기의 수사는 사람들의 관심을 단숨에 환기하는 힘을 지닌다. 찬성이냐 반대냐의 이항 대립으로 압축된 담론 속에서는 조건부 수정안이나 소수 의견이 설 자리를 잃는다. 긴급성을 인정하면서도 숙의의 여백을 지켜 내는 것이야말로 성숙한 시민 사회의 지성에 다름없다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"How Crisis Rhetoric Compresses Civic Debate\" in formal Japanese",
      "Integrates concrete textual evidence (Calm comparison of alternatives and side effects is labeled as indecisiveness)",
      "Offers a nuanced C1 qualification/implication using 〜あまり / 〜なくして / 〜にほかならない"
    ],
    "rubricKo": [
      "「위기 수사법이 시민 숙의를 압축하는 방식」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(여러 대안과 부작용을 차분히 비교하는 시간 자체가 “우유부단”으로 치부되기 쉽다)를 적절히 인용·반영했다",
      "〜あまり / 〜なくして / 〜にほかならない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G361",
      "G362",
      "G363"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-13": {
    "id": "rprod-read-c11-b24-13",
    "readingId": "read-c11-b24-13",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u06",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"From Convenience to Dependency: The Arc of Urban Delivery\": summarize the author’s thesis, cite the concrete evidence regarding \"Substantial labor and fuel are invisibly spent on sorting, overnight hauling, and redelivery\", and evaluate one broader implication or qualification.",
    "promptKo": "「편리함에서 의존으로: 도시 택배의 궤적」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「분류 거점과 심야 운송, 재배송의 노동과 연료가 보이지 않는 형태로 소비되고 있다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜につれ / 〜を余儀なくされる / 〜にとどまらない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜につれ / 〜を余儀なくされる / 〜にとどまらない)을 적용하세요.",
    "modelAnswerJa": "注文の翌日、あるいは数時間後に玄関先へ荷物が届く仕組みが普及するにつれ、私たちの「待つ」という感覚は静かに変容してきた。 運転手の高齢化と労働時間規制の強化が重なり、物流業界は従来の過剰な即応体制からの転換を余儀なくされている。 利便性の裏側にいる働き手を想像し、適正な速度と対価を受け入れることこそ、都市の生活網を守る成熟した選択である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "As systems delivering parcels to our doorsteps the next day—or even within hours—have spread, our very sense of waiting has quietly transformed. With an aging driver workforce coinciding with stricter working-hour limits, the logistics industry is being forced to pivot away from excessive on-demand responsiveness. Imagining the workers behind convenience and accepting reasonable delivery speeds and fair costs is the mature choice that sustains the urban living network. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "주문 다음 날이나 심지어 몇 시간 만에 현관 앞까지 물건이 도착하는 체계가 확산됨에 따라, 우리의 ‘기다림’이라는 감각은 조용히 변모해 왔다. 운전 기사의 고령화와 근로 시간 규제 강화가 맞물리며, 물류 업계는 기존의 과도한 즉응 체계에서 전환할 수밖에 없게 되었다. 편리함 이면의 노동자를 상상하고 적정한 속도와 대가를 받아들이는 것이야말로 도시의 생활망을 지키는 성숙한 선택이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"From Convenience to Dependency: The Arc of Urban Delivery\" in formal Japanese",
      "Integrates concrete textual evidence (Substantial labor and fuel are invisibly spent on sorting, overnight hauling, and redelivery)",
      "Offers a nuanced C1 qualification/implication using 〜につれ / 〜を余儀なくされる / 〜にとどまらない"
    ],
    "rubricKo": [
      "「편리함에서 의존으로: 도시 택배의 궤적」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(분류 거점과 심야 운송, 재배송의 노동과 연료가 보이지 않는 형태로 소비되고 있다)를 적절히 인용·반영했다",
      "〜につれ / 〜を余儀なくされる / 〜にとどまらない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G362",
      "G364",
      "G365"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-14": {
    "id": "rprod-read-c11-b24-14",
    "readingId": "read-c11-b24-14",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u07",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Shifting Voice Between Field Notes and Monograph Chapters\": summarize the author’s thesis, cite the concrete evidence regarding \"The notebook uses brief sensory fragments immersed in the moment, while the monograph uses objective analytical prose\", and evaluate one broader implication or qualification.",
    "promptKo": "「현지 조사 수첩과 학술 단행본 사이의 문체 전환」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「수첩은 현장의 소용돌이 속에서 적은 체언 종결과 감각적 단편인 반면, 학술서는 객관적 논술 문체를 취한다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (文体の切り替え / 〜に対して / 〜を禁じ得ない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(文体の切り替え / 〜に対して / 〜を禁じ得ない)을 적용하세요.",
    "modelAnswerJa": "山村での長期調査から戻り、泥や雨染みの残る野帳を机に開くと、当時の匂いや声の抑揚までが鮮やかに蘇る。 対して、それを学術書の章へ昇華させる段階では、個別の情景を社会構造や贈与規範へと位置づける客観的な論述文体へ切り替えねばならない。 文体を選ぶとは単なる装飾ではなく、対象と自分との距離を何度も測り直す倫理的な実践なのである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Returning from long fieldwork in a mountain village and opening a mud- and rain-stained field notebook on my desk, even the scents and vocal inflections of that time revive vividly. In contrast, when distilling those notes into a chapter of a scholarly monograph, one must shift to an objective analytical register locating individual scenes within social structures and norms of reciprocity. Choosing a prose style is not mere decoration; it is an ethical practice of repeatedly re-measuring the distance between oneself and the subject. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "산촌 장기 조사에서 돌아와 흙과 빗물 얼룩이 남은 현장 노트를 책상에 펼치면, 당시의 냄새와 목소리 억양까지 생생하게 되살아난다. 반면 이를 학술서의 한 장으로 승화하는 단계에서는 개별 정경을 사회 구조나 증여 규범 속에 자리매김하는 객관적 논술 문체로 전환해야 한다. 문체를 선택한다는 것은 단순한 장식이 아니라 대상과 나 사이의 거리를 거듭 다시 가늠하는 윤리적 실천인 것이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Shifting Voice Between Field Notes and Monograph Chapters\" in formal Japanese",
      "Integrates concrete textual evidence (The notebook uses brief sensory fragments immersed in the moment, while the monograph uses objective analytical prose)",
      "Offers a nuanced C1 qualification/implication using 文体の切り替え / 〜に対して / 〜を禁じ得ない"
    ],
    "rubricKo": [
      "「현지 조사 수첩과 학술 단행본 사이의 문체 전환」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(수첩은 현장의 소용돌이 속에서 적은 체언 종결과 감각적 단편인 반면, 학술서는 객관적 논술 문체를 취한다)를 적절히 인용·반영했다",
      "文体の切り替え / 〜に対して / 〜を禁じ得ない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G366",
      "G367",
      "G368"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-15": {
    "id": "rprod-read-c11-b24-15",
    "readingId": "read-c11-b24-15",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u07",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Contrasting a Tea Master’s Diary With a Public Lecture\": summarize the author’s thesis, cite the concrete evidence regarding \"His diary uses ultra-concise Sino-Japanese notes, whereas his lectures use warm, approachable colloquial speech\", and evaluate one broader implication or qualification.",
    "promptKo": "「다도 스승의 일기와 대중 강연 대조하기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「일기는 극한까지 덜어 낸 간결한 한문조인 반면, 강연은 부드러운 구어로 청중을 매료한다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜であれ〜であれ / 〜ならではの / 〜ものがある).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜であれ〜であれ / 〜ならではの / 〜ものがある)을 적용하세요.",
    "modelAnswerJa": "茶会を終えた夜、老茶人が和綴じの帳面に記す覚書は、「雨音、釜の松風と和す。花は白玉椿一輪」といった極限まで削ぎ落とした漢文調である。 簡潔な覚書であれ親しみやすい講話であれ、根底にあるのは「今この一時を二度とない縁として味わう」という一貫した美意識である。 文体の幅とは、知識の誇示ではなく、誰とでも心を通わせるための豊かな器なのである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Late at night after a tea gathering, the notes an elderly tea master brushes into his stitched ledger use an ultra-distilled Sino-Japanese cadence: “Rain sound harmonizes with kettle’s pine-wind. Flower: one white camellia.” Whether spare ledger notes or an approachable talk, what lies at the root is a consistent aesthetic of savoring this single moment as an unrepeatable encounter. Stylistic range is not a display of erudition; it is a generous vessel for connecting heart to heart with anyone. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "다회를 마친 밤, 노 다인이 화철 장부에 남기는 비망록은 “빗소리, 솥의 솔바람 소리와 어우러지다. 꽃은 백옥 동백 한 송이”처럼 극한까지 덜어 낸 한문조이다. 간결한 비망록이든 친근한 강연이든, 그 바탕에 흐르는 것은 “지금 이 한때를 두 번 다시 오지 않을 인연으로 음미한다”는 일관된 미의식이다. 문체의 폭이란 지식의 과시가 아니라 누구와도 마음을 통하게 하는 넉넉한 그릇인 것이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Contrasting a Tea Master’s Diary With a Public Lecture\" in formal Japanese",
      "Integrates concrete textual evidence (His diary uses ultra-concise Sino-Japanese notes, whereas his lectures use warm, approachable colloquial speech)",
      "Offers a nuanced C1 qualification/implication using 〜であれ〜であれ / 〜ならではの / 〜ものがある"
    ],
    "rubricKo": [
      "「다도 스승의 일기와 대중 강연 대조하기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(일기는 극한까지 덜어 낸 간결한 한문조인 반면, 강연은 부드러운 구어로 청중을 매료한다)를 적절히 인용·반영했다",
      "〜であれ〜であれ / 〜ならではの / 〜ものがある 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G342",
      "G366",
      "G369"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-16": {
    "id": "rprod-read-c11-b24-16",
    "readingId": "read-c11-b24-16",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u08",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Official Directive on Municipal Botanical Heritage Protection\" (A formal prefectural administrative notice specifying preservation obligations for centuries-old shrine groves.): summarize the required action or policy point (At least 60 days prior to starting work) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「시 지정 보전 수목·신사림 보호 행정 지침」(수백 년 된 신사림 보존 의무를 명시한 현 행정 공고.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(착공 최소 60일 전)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.1) with appropriate keigo or discourse framing (〜をもって / 〜に鑑み / 〜ものとする).",
    "constraintsKo": "C1.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜をもって / 〜に鑑み / 〜ものとする 구문을 포함하세요.",
    "modelAnswerJa": "都市開発の進展に伴い歴史的樹林地が減少している現状に鑑み、本市は樹齢百年以上の巨樹および社寺林を指定保護対象とする新たな基準を施行する。 本告示は令和九年四月一日をもって効力を生ずるものとし、指定一覧は市役所および公式公開窓口にて縦覧に供する。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In view of the ongoing decline of historic groves accompanying urban development, the city hereby enacts new standards designating monumental trees over a century old and shrine-temple woodlands for protection. This directive shall take effect on April 1, Reiwa 9, and the official registry of designated sites shall be made available for public inspection at city hall and the public portal. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "도시 개발 진전에 따라 역사적 수림지가 감소하고 있는 현황에 비추어, 본 시는 수령 100년 이상의 거목 및 사찰림을 지정 보호 대상으로 삼는 새 기준을 시행한다. 본 고시는 레이와 9년 4월 1일부로 효력을 발생하며, 지정 목록은 시청 및 공식 공개 창구에서 열람할 수 있도록 제공한다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Official Directive on Municipal Botanical Heritage Protection\" (At least 60 days prior to starting work)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.1 formal/keigo register (〜をもって / 〜に鑑み / 〜ものとする)"
    ],
    "rubricKo": [
      "「시 지정 보전 수목·신사림 보호 행정 지침」의 핵심 실무·정책 쟁점(착공 최소 60일 전)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.1 격식체·경어(〜をもって / 〜に鑑み / 〜ものとする)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G370",
      "G371",
      "G372"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-17": {
    "id": "rprod-read-c11-b24-17",
    "readingId": "read-c11-b24-17",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u08",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Formal Resolution on Cross-Regional Disaster Mutual Aid\" (A formal inter-municipal council resolution updating mutual-support commitments between coastal and inland cities.): summarize the required action or policy point (Because distant municipalities are less likely to be struck simultaneously by the same disaster) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「광역 재해 상호 지원 협정 공식 결의안」(연안 도시와 내륙 도시 간 상호 지원 약속을 개정한 광역 지자체 협의회 결의.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(멀리 떨어진 지자체끼리는 같은 재해로 동시 피해를 입을 위험이 낮아 신속히 지원할 수 있기 때문에)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.1) with appropriate keigo or discourse framing (〜にあたり / 〜を踏まえ / 〜を旨とする).",
    "constraintsKo": "C1.1 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜にあたり / 〜を踏まえ / 〜を旨とする 구문을 포함하세요.",
    "modelAnswerJa": "近年の激甚化する気象災害および広域地震の脅威を踏まえ、沿岸三市と内陸三市は現行の災害相互応援協定を抜本的に改定することを決議した。 各市は毎年秋に合同図上訓練を実施し、実効性の高い連携基盤の維持に努めるものとする。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In light of intensifying extreme weather disasters and wide-area earthquake threats in recent years, three coastal cities and three inland cities resolved to fundamentally revise their existing disaster mutual-aid pact. Each city shall conduct joint tabletop exercises every autumn and strive to maintain an effective foundation for cooperation. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "최근 격심해지는 기상 재해와 광역 지진의 위협을 바탕으로, 연안 3개 시와 내륙 3개 시는 현행 재해 상호 응원 협정을 근본적으로 개정하기로 결의했다. 각 시는 매년 가을 합동 도상 훈련을 실시하여 실효성 높은 협력 기반 유지에 힘쓰는 것으로 한다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Formal Resolution on Cross-Regional Disaster Mutual Aid\" (Because distant municipalities are less likely to be struck simultaneously by the same disaster)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.1 formal/keigo register (〜にあたり / 〜を踏まえ / 〜を旨とする)"
    ],
    "rubricKo": [
      "「광역 재해 상호 지원 협정 공식 결의안」의 핵심 실무·정책 쟁점(멀리 떨어진 지자체끼리는 같은 재해로 동시 피해를 입을 위험이 낮아 신속히 지원할 수 있기 때문에)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.1 격식체·경어(〜にあたり / 〜を踏まえ / 〜を旨とする)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G370",
      "G371",
      "G373"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-18": {
    "id": "rprod-read-c11-b24-18",
    "readingId": "read-c11-b24-18",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u09",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"Winter Light Across a Shut-Down Shipyard\" (A lyrical narrative sketch observing an old seaside shipyard where cranes stand silent against winter sky.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (As standing quietly as if recalling the roaring days of shipbuilding).",
    "promptKo": "「문 닫은 조선소 위로 내리는 겨울 햇살」(겨울 하늘 아래 침묵한 크레인이 선 옛 바닷가 조선소를 그린 서정 스케치.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(강철을 두드리던 굉음의 나날을 고요히 회상하고 있는 듯 서 있는 모습)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜かのようだ / 〜めく / 〜てやまない.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜かのようだ / 〜めく / 〜てやまない 표현을 활용하세요.",
    "modelAnswerJa": "操業を終えて久しい造船所の船台に、十二月の低い陽射しが斜めに差し込んでいた。 さらに、岸壁の隙間には潮の満ち引きに洗われた小石が光り、風が止むと海面は鏡めいた静けさを取り戻す。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "Low December sunlight slanted across the slipways of a shipyard long since closed. Furthermore, Pebbles washed by rising and falling tides gleamed in crevices along the quay, and whenever the wind died, the sea surface regained a mirror-like stillness. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "조업을 마친 지 오래된 조선소 선대 위로 12월의 낮은 햇살이 비스듬히 스며들고 있었다. 나아가 안벽 틈새에서는 밀물과 썰물에 씻긴 조약돌이 반짝이고, 바람이 멎으면 해수면은 거울 같은 고요를 되찾는다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Winter Light Across a Shut-Down Shipyard\" with its closing insight",
      "Cites a concrete detail from the passage (As standing quietly as if recalling the roaring days of shipbuilding)",
      "Uses cohesive C1.1 syntax and consistent register (〜かのようだ / 〜めく / 〜てやまない)"
    ],
    "rubricKo": [
      "「문 닫은 조선소 위로 내리는 겨울 햇살」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(강철을 두드리던 굉음의 나날을 고요히 회상하고 있는 듯 서 있는 모습)를 정확히 근거로 제시했다",
      "C1.1 수준의 응집력 있는 구문(〜かのようだ / 〜めく / 〜てやまない)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G374",
      "G375",
      "G376"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-19": {
    "id": "rprod-read-c11-b24-19",
    "readingId": "read-c11-b24-19",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u09",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"Notes From a Train Crossing the Snow Country Tunnel\" (A first-person literary travel vignette capturing the abrupt climatic shift emerging from a mountain rail tunnel.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (The narrator is returning home for the first time in several years).",
    "promptKo": "「설국 터널을 빠져나가는 열차 안의 기록」(산악 철도 터널을 벗어나며 마주하는 급격한 기후 전환을 담은 1인칭 기행 소품.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(수년 만의 귀향이었기 때문에)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜や否や / 〜ばかりに / 〜つつ.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜や否や / 〜ばかりに / 〜つつ 표현을 활용하세요.",
    "modelAnswerJa": "関東の冬晴れを背に発車した特急列車が県境の長い隧道へ入ると、車窓は一瞬にして墨を流したような暗闇に閉ざされた。 さらに、暗闇を抜け切るや否や、目を射るような白銀の斜面と杉木立が一気に視界へ雪崩れ込んできた。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "Leaving behind the crisp winter sunshine of Kanto, the express train entered the long mountain border tunnel, and the window closed instantly into ink-dark shadow. Furthermore, The very instant the train cleared the darkness, dazzling silver-white slopes and cedar groves surged all at once into view. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "간토의 맑은 겨울 하늘을 뒤로하고 출발한 특급 열차가 현 경계의 긴 터널로 들어서자, 차창은 순식간에 먹을 풀어 놓은 듯한 어둠에 잠겼다. 나아가 어둠을 빠져나가자마자 눈이 시릴 만큼 하얀 설원 비탈과 삼나무 숲이 단숨에 시야로 쏟아져 들어왔다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Notes From a Train Crossing the Snow Country Tunnel\" with its closing insight",
      "Cites a concrete detail from the passage (The narrator is returning home for the first time in several years)",
      "Uses cohesive C1.1 syntax and consistent register (〜や否や / 〜ばかりに / 〜つつ)"
    ],
    "rubricKo": [
      "「설국 터널을 빠져나가는 열차 안의 기록」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(수년 만의 귀향이었기 때문에)를 정확히 근거로 제시했다",
      "C1.1 수준의 응집력 있는 구문(〜や否や / 〜ばかりに / 〜つつ)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G374",
      "G376",
      "G377"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-20": {
    "id": "rprod-read-c11-b24-20",
    "readingId": "read-c11-b24-20",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u10",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Dissecting Competing Claims on Urban Congestion Pricing\": summarize the author’s thesis, cite the concrete evidence regarding \"Dramatically improved punctuality for ambulances and buses and reduced time loss across society\", and evaluate one broader implication or qualification.",
    "promptKo": "「도심 혼잡통행료 찬반 논거 해부하기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「구급차와 노선버스 정시성의 획기적 개선과 사회 전체 시간 손실 축소」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜という指摘がある一方 / 〜を前提とすれば / 〜に尽きる).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜という指摘がある一方 / 〜を前提とすれば / 〜に尽きる)을 적용하세요.",
    "modelAnswerJa": "都心部へ乗り入れる車両から時間帯別に通行料を徴収する渋滞課金は、環境負荷の低減と公共交通の財源確保を両立させる策として海外の大都市で導入が進んでいる。 それに対し慎重派は、公共交通が十分でない郊外からの通勤者や中小配送業者に逆進的な負担が偏るという公平性の問題を突く。 郊外バスの増便と生活困窮世帯への減免を先行実施した上で検証する透明な手順を築けるか――成否はその一点に尽きる。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Congestion pricing—charging vehicles entering central districts by time of day—has gained traction in major overseas cities as a measure balancing emissions reduction with funding for public transit. Critics counter by spotlighting an equity problem: regressive cost burdens fall disproportionately on commuters from transit-poor suburbs and small delivery operators. Whether a city can establish a transparent sequence—expanding suburban buses and low-income exemptions beforehand and then auditing results—success or failure comes down to that single point. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "도심 진입 차량에 시간대별 통행료를 부과하는 혼잡 통행료는 환경 부담 저감과 대중교통 재원 확보를 양립시키는 정책으로 해외 대도시에서 도입이 확산되고 있다. 이에 대해 신중론자들은 대중교통이 충분치 않은 교외 통근자와 중소 배송 업체에 역진적 부담이 편중된다는 형평성 문제를 지적한다. 교외 버스 증편과 저소득 가구 감면을 선행 실시한 뒤 검증하는 투명한 절차를 세울 수 있는가—성패는 바로 그 한 점에 달려 있다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Dissecting Competing Claims on Urban Congestion Pricing\" in formal Japanese",
      "Integrates concrete textual evidence (Dramatically improved punctuality for ambulances and buses and reduced time loss across society)",
      "Offers a nuanced C1 qualification/implication using 〜という指摘がある一方 / 〜を前提とすれば / 〜に尽きる"
    ],
    "rubricKo": [
      "「도심 혼잡통행료 찬반 논거 해부하기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(구급차와 노선버스 정시성의 획기적 개선과 사회 전체 시간 손실 축소)를 적절히 인용·반영했다",
      "〜という指摘がある一方 / 〜を前提とすれば / 〜に尽きる 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G378",
      "G379",
      "G380"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c11-b24-21": {
    "id": "rprod-read-c11-b24-21",
    "readingId": "read-c11-b24-21",
    "revision": 1,
    "level": "C1.1",
    "unitId": "c11-u10",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Reading Between the Lines of a Corporate Sustainability Report\": summarize the author’s thesis, cite the concrete evidence regarding \"The calculation scope and baseline year listed in the endnotes\", and evaluate one broader implication or qualification.",
    "promptKo": "「기업 지속가능성 보고서의 행간 읽기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「권말 주석에 적힌 산정 범위와 기준 연도」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜とはいえ / 〜に照らして / 〜ざるを得ない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜とはいえ / 〜に照らして / 〜ざるを得ない)을 적용하세요.",
    "modelAnswerJa": "今日、多くの上場企業が「二酸化炭素排出五十パーセント削減」といった華やかな見出しを掲げた環境報告書を公開している。 自社工場の直接排出だけを集計し、原材料調達や輸送工程の排出を除外していれば、事業全体の実態を反映しているとは言い難い。 耳障りのよい目標に安易に拍手するのではなく、根拠の構造を見抜く読解力こそが、誠実な企業努力を後押しするのである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Today, many publicly listed companies publish sustainability reports sporting eye-catching headlines such as “50% Carbon Emissions Reduction.” If a company tallies only direct factory emissions while omitting raw-material sourcing and transport, its figures can scarcely be said to reflect the reality of the entire business. Rather than applauding pleasant targets uncritically, critical reading skill that sees through the structure of evidence is precisely what encourages genuinely honest corporate effort. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "오늘날 많은 상장 기업이 “이산화탄소 배출 50% 감축” 같은 화려한 제목을 내건 환경 보고서를 공개하고 있다. 자사 공장의 직접 배출만 집계하고 원자재 조달이나 운송 공정의 배출을 제외했다면 사업 전체의 실태를 반영한다고 보기 어렵다. 듣기 좋은 목표에 안이하게 박수 치기보다 근거의 구조를 꿰뚫어 보는 독해력이야말로 성실한 기업의 노력을 뒷받침하는 힘이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Reading Between the Lines of a Corporate Sustainability Report\" in formal Japanese",
      "Integrates concrete textual evidence (The calculation scope and baseline year listed in the endnotes)",
      "Offers a nuanced C1 qualification/implication using 〜とはいえ / 〜に照らして / 〜ざるを得ない"
    ],
    "rubricKo": [
      "「기업 지속가능성 보고서의 행간 읽기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(권말 주석에 적힌 산정 범위와 기준 연도)를 적절히 인용·반영했다",
      "〜とはいえ / 〜に照らして / 〜ざるを得ない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G378",
      "G379",
      "G380"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-01": {
    "id": "rprod-read-c12-01",
    "readingId": "read-c12-01",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u01",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Craft Preservation in a Changing Economy\": summarize the author’s thesis, cite the concrete evidence regarding \"A shortage of successors paired with rising material costs\", and evaluate one broader implication or qualification.",
    "promptKo": "「변화하는 경제 속 전통 공예의 계승」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「후계자 부족과 원자재비 급등」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜と相まって / 〜を余儀なくされる / 〜つつある).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜と相まって / 〜を余儀なくされる / 〜つつある)을 적용하세요.",
    "modelAnswerJa": "後継者不足と原材料費の高騰とが相まって、多くの伝統工房が経営形態の転換を余儀なくされている。 一方で、産地を越えた若手職人同士の協業や海外への直接発信が着実に広がりつつある。 守るべき核を見極めつつ、時代に応じた柔軟な革新を重ねることこそが、次代への継承を可能にする。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Combined with a shortage of successors and soaring raw-material costs, many traditional workshops are being forced to transform their business models. Meanwhile, collaboration among young artisans across production regions and direct outreach overseas are steadily expanding. Discerning the core that must be safeguarded while layering flexible innovation suited to the times is precisely what enables transmission to the next generation. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "후계자 부족과 원자재비 급등이 맞물리면서 많은 전통 공방이 경영 형태 전환을 피할 수 없게 되었다. 한편 산지를 넘어선 젊은 장인들 간의 협업과 해외로의 직접 발신이 착실히 확산되고 있다. 지켜야 할 핵심을 가려내면서도 시대에 맞춘 유연한 혁신을 거듭하는 것이야말로 다음 세대로의 계승을 가능하게 한다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Craft Preservation in a Changing Economy\" in formal Japanese",
      "Integrates concrete textual evidence (A shortage of successors paired with rising material costs)",
      "Offers a nuanced C1 qualification/implication using 〜と相まって / 〜を余儀なくされる / 〜つつある"
    ],
    "rubricKo": [
      "「변화하는 경제 속 전통 공예의 계승」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(후계자 부족과 원자재비 급등)를 적절히 인용·반영했다",
      "〜と相まって / 〜を余儀なくされる / 〜つつある 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-02": {
    "id": "rprod-read-c12-02",
    "readingId": "read-c12-02",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u09",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Speed, Efficiency, and the Value of Dialogue\": summarize the author’s thesis, cite the concrete evidence regarding \"Neglecting dialogue with dissenting voices in pursuit of rapid decision-making\", and evaluate one broader implication or qualification.",
    "promptKo": "「속도, 효율성, 그리고 대화의 가치」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「신속한 의사결정을 중시한 나머지 이견을 정성껏 수렴하는 대화를 경시하는 경향」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜きらいがある / 一概には言えない / 〜に越したことはない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜きらいがある / 一概には言えない / 〜に越したことはない)을 적용하세요.",
    "modelAnswerJa": "現代の組織は迅速な意思決定を重視するあまり、異論を丁寧に汲み取る対話を軽視するきらいがある。 速度と合意形成のどちらを優先すべきかは、局面によって異なるため一概には言えない。 しかし長期の信頼を要する改革であれば、事前に十分な議論の余白を設けておくに越したことはない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Modern organizations, placing excessive weight on rapid decision-making, tend to undervalue dialogue that carefully draws out dissenting views. Whether speed or consensus-building should take priority varies by situation, so one cannot generalize. Yet when a reform requires long-term trust, nothing beats establishing ample space for discussion in advance. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "현대 조직은 신속한 의사결정을 중시한 나머지 다른 의견을 정성껏 수렴하는 대화를 경시하는 경향이 있다. 속도와 합의 형성 중 어느 쪽을 우선해야 할지는 국면에 따라 다르므로 일률적으로 말할 수 없다. 그러나 장기적 신뢰가 필요한 개혁이라면 사전에 충분한 논의의 여백을 마련해 두는 것보다 좋은 방도는 없다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Speed, Efficiency, and the Value of Dialogue\" in formal Japanese",
      "Integrates concrete textual evidence (Neglecting dialogue with dissenting voices in pursuit of rapid decision-making)",
      "Offers a nuanced C1 qualification/implication using 〜きらいがある / 一概には言えない / 〜に越したことはない"
    ],
    "rubricKo": [
      "「속도, 효율성, 그리고 대화의 가치」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(신속한 의사결정을 중시한 나머지 이견을 정성껏 수렴하는 대화를 경시하는 경향)를 적절히 인용·반영했다",
      "〜きらいがある / 一概には言えない / 〜に越したことはない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-03": {
    "id": "rprod-read-c12-03",
    "readingId": "read-c12-03",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u10",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Capstone Keynote: Reading Japanese in Context\" (A closing keynote address for advanced Japanese language learners.): summarize the required action or policy point (Discerning whom the speaker or writer is addressing) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「종합 기조강연: 맥락 속에서 일본어 읽기」(고급 일본어 학습자를 위한 마무리 기조연설.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(말하는 이나 필자가 누구를 향해 말하고 있는지 간파하는 눈)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜にとどまらず / 〜であれ〜であれ / 〜に尽きる).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜にとどまらず / 〜であれ〜であれ / 〜に尽きる 구문을 포함하세요.",
    "modelAnswerJa": "語学の習得は、単なる規則の暗記にとどまらず、文脈の奥にある微妙な差異を味わう営みである。 最後に一言添えるならば、日本語を学び続ける極意は、言葉の向こう側にいる人への好奇心に尽きる。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Mastering a language does not stop at mere memorization of rules; it is the endeavor of savoring subtle distinctions resting deep within context. If I may add one final word, the secret to continuing one’s study of Japanese comes down entirely to curiosity toward the people on the other side of the words. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "어학 습득은 단순한 규칙 암기에 머무르지 않고 문맥 깊은 곳에 놓인 미묘한 차이를 음미하는 일이다. 마지막으로 한마디 덧붙이자면, 일본어를 계속 배워 나가는 비결은 언어 너머에 있는 사람에 대한 호기심에 다름없다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Capstone Keynote: Reading Japanese in Context\" (Discerning whom the speaker or writer is addressing)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜にとどまらず / 〜であれ〜であれ / 〜に尽きる)"
    ],
    "rubricKo": [
      "「종합 기조강연: 맥락 속에서 일본어 읽기」의 핵심 실무·정책 쟁점(말하는 이나 필자가 누구를 향해 말하고 있는지 간파하는 눈)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜にとどまらず / 〜であれ〜であれ / 〜に尽きる)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-ex01": {
    "id": "rprod-read-c12-ex01",
    "readingId": "read-c12-ex01",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u01",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Rethinking Regional Rail Infrastructure\": summarize the author’s thesis, cite the concrete evidence regarding \"Not every line must stay unconditionally, but closures without transit alternatives should be avoided\", and evaluate one broader implication or qualification.",
    "promptKo": "「지방 철도 인프라를 다시 생각하다」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「모든 노선을 무조건 유지해야 한다고까지는 말할 수 없으나 대체 교통 연계 없는 폐선은 피해야 한다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜に鑑み / 〜を前提とすれば / 〜とまでは言えない (G389)).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜に鑑み / 〜を前提とすれば / 〜とまでは言えない (G389))을 적용하세요.",
    "modelAnswerJa": "急速な人口減少に鑑み、赤字路線の維持が厳しさを増していることは否めない。 すべての路線を無条件に残すべきだとまでは言えないものの、代替交通との接続を欠いた廃止は避けるべきだ。 鉄道を採算だけの問題ではなく、地域全体の持続可能性の軸として再定義する視点が不可欠である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "In light of rapid population decline, it cannot be denied that maintaining deficit rail lines is growing increasingly difficult. While one cannot go so far as to say every line must be preserved unconditionally, abolishing lines without replacement transit connections should be avoided. A perspective that redefines railways not solely as a profitability issue, but as an axis of overall regional sustainability, is indispensable. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "급속한 인구 감소에 비추어 적자 노선의 유지가 갈수록 어려워지고 있음은 부인할 수 없다. 모든 노선을 무조건 존치해야 한다고까지는 말할 수 없으나, 대체 교통과의 연계가 결여된 폐지는 피해야 한다. 철도를 채산성만의 문제가 아니라 지역 전체의 지속 가능성을 떠받치는 축으로 재정의하는 시각이 필수적이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Rethinking Regional Rail Infrastructure\" in formal Japanese",
      "Integrates concrete textual evidence (Not every line must stay unconditionally, but closures without transit alternatives should be avoided)",
      "Offers a nuanced C1 qualification/implication using 〜に鑑み / 〜を前提とすれば / 〜とまでは言えない (G389)"
    ],
    "rubricKo": [
      "「지방 철도 인프라를 다시 생각하다」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(모든 노선을 무조건 유지해야 한다고까지는 말할 수 없으나 대체 교통 연계 없는 폐선은 피해야 한다)를 적절히 인용·반영했다",
      "〜に鑑み / 〜を前提とすれば / 〜とまでは言えない (G389) 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G381",
      "G382",
      "G389"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-ex02": {
    "id": "rprod-read-c12-ex02",
    "readingId": "read-c12-ex02",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u02",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Synthesizing Tradition & Digital Archiving\": summarize the author’s thesis, cite the concrete evidence regarding \"By treating open archives as a gateway that encourages in-person visits\", and evaluate one broader implication or qualification.",
    "promptKo": "「전통과 디지털 아카이브의 통합」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「공개 아카이브를 입구로 삼아 현장 방문으로 이어지는 선순환을 구축함으로써」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜と相まって / 〜を軸に / 〜に値する).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜と相まって / 〜を軸に / 〜に値する)을 적용하세요.",
    "modelAnswerJa": "高精細スキャン技術の進展は、劣化しやすい古文書の長期保存という要請と相まって、美術館の役割を広げている。 両者を対立させるのではなく、公開アーカイブを入口として現地訪問へつなぐ循環を軸に据えるべきだ。 物質的な保存と開かれた知の共有が結びつくとき、文化遺産は現代に生きた意味を持つ。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Advances in high-resolution scanning, combined with the imperative to preserve fragile manuscripts long-term, are expanding the role of museums. Rather than pitting the two against each other, institutions should center on a cycle where open archives serve as a gateway to in-person visits. When physical preservation links with open sharing of knowledge, cultural heritage acquires living meaning in the present. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "고정밀 스캔 기술의 발전은 열화되기 쉬운 고문서의 장기 보존이라는 요청과 맞물려 미술관의 역할을 넓히고 있다. 양자를 대립시키기보다 공개 아카이브를 입구로 삼아 현장 방문으로 잇는 선순환을 축으로 삼아야 한다. 물질적 보존과 열린 지식의 공유가 결합할 때 문화유산은 현대에 살아 있는 의미를 지닌다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Synthesizing Tradition & Digital Archiving\" in formal Japanese",
      "Integrates concrete textual evidence (By treating open archives as a gateway that encourages in-person visits)",
      "Offers a nuanced C1 qualification/implication using 〜と相まって / 〜を軸に / 〜に値する"
    ],
    "rubricKo": [
      "「전통과 디지털 아카이브의 통합」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(공개 아카이브를 입구로 삼아 현장 방문으로 이어지는 선순환을 구축함으로써)를 적절히 인용·반영했다",
      "〜と相まって / 〜を軸に / 〜に値する 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G385",
      "G386",
      "G390"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-ex03": {
    "id": "rprod-read-c12-ex03",
    "readingId": "read-c12-ex03",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u05",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Executive Briefing on Cross-Border Expansion\" (A high-stakes executive memo featuring 〜を皮切りに, 〜を余儀なくされる, and 〜に越したことはない.): summarize the required action or policy point (Changes in local regulations) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「해외 진출 전략 경영진 브리핑」(「〜を皮切りに / 〜を余儀なくされる / 〜に越したことはない」를 담은 고위 임원 메모.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(현지 규제 변경)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜を皮切りに / 〜を余儀なくされる / 〜に越したことはない).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を皮切りに / 〜を余儀なくされる / 〜に越したことはない 구문을 포함하세요.",
    "modelAnswerJa": "来春のソウル拠点開設を皮切りに、東アジア全域での直販体制を段階的に整備する。 現地パートナーとの信頼構築を最優先とし、月次で進捗とリスクを精査していく。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Starting with the opening of our Seoul office next spring, we will phase in a direct-sales structure across East Asia. Placing trust-building with local partners as our top priority, we will scrutinize progress and risks monthly. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "내년 봄 서울 거점 개설을 필두로 동아시아 전역의 직판 체제를 단계적으로 정비한다. 현지 파트너와의 신뢰 구축을 최우선으로 삼아 월 단위로 진척과 리스크를 정밀 점검해 나갈 것이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Executive Briefing on Cross-Border Expansion\" (Changes in local regulations)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜を皮切りに / 〜を余儀なくされる / 〜に越したことはない)"
    ],
    "rubricKo": [
      "「해외 진출 전략 경영진 브리핑」의 핵심 실무·정책 쟁점(현지 규제 변경)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜を皮切りに / 〜を余儀なくされる / 〜に越したことはない)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G397",
      "G398",
      "G399"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-ex04": {
    "id": "rprod-read-c12-ex04",
    "readingId": "read-c12-ex04",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u06",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Commencement Address on Curiosity & Dialogue\": summarize the author’s thesis, cite the concrete evidence regarding \"Precisely when one’s own assumptions are shaken\", and evaluate one broader implication or qualification.",
    "promptKo": "「호기심과 대화에 관한 졸업 축사」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「바로 자신의 상식이 흔들리는 순간」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜なくして〜ない / 〜こそ / 〜てやまない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜なくして〜ない / 〜こそ / 〜てやまない)을 적용하세요.",
    "modelAnswerJa": "正解が用意されていない時代にあって、他者の声に耳を傾ける姿勢なくして真の創造は生まれない。 失敗を恐れて足を止めるのではなく、小さな試みを積み重ねる勇気を持ち続けてほしい。 みなさんがそれぞれの場で誠実な対話を紡ぎ、豊かな未来を築かれることを願ってやまない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "In an era without ready-made answers, true creation cannot arise without an attitude of listening closely to the voices of others. Rather than freezing out of fear of failure, I want you to keep the courage to accumulate small experiments. I earnestly hope without ceasing that each of you weaves sincere dialogue in your own sphere and builds a rich future. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "정답이 마련되어 있지 않은 시대에 타인의 목소리에 귀 기울이는 자세 없이는 진정한 창조가 태어날 수 없다. 실패를 두려워해 발걸음을 멈추기보다 작은 시도를 쌓아 올리는 용기를 계속 지니기 바란다. 여러분 각자가 자신의 자리에서 성실한 대화를 엮어 풍요로운 미래를 일구어 나가기를 바라마지 않는다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Commencement Address on Curiosity & Dialogue\" in formal Japanese",
      "Integrates concrete textual evidence (Precisely when one’s own assumptions are shaken)",
      "Offers a nuanced C1 qualification/implication using 〜なくして〜ない / 〜こそ / 〜てやまない"
    ],
    "rubricKo": [
      "「호기심과 대화에 관한 졸업 축사」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(바로 자신의 상식이 흔들리는 순간)를 적절히 인용·반영했다",
      "〜なくして〜ない / 〜こそ / 〜てやまない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G401",
      "G402",
      "G403"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-ex05": {
    "id": "rprod-read-c12-ex05",
    "readingId": "read-c12-ex05",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u07",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"Autumn Shadows in an Old Tea Room\" (A contemplative essay blending literary nuance with G405 (〜かのごとく / 〜と言わんばかりに).) in 2–3 Japanese sentences, connecting the opening image with the closing realization (The beauty of negative space achieved by paring away excess).",
    "promptKo": "「오래된 다실에 드리운 가을 그림자」(「〜かのごとく」와 「〜と言わんばかりに」로 여백의 미를 그린 명상적 수필.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(화려한 장식을 덜어 낸 끝에 드러나는 여백의 미)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜かのごとく / 〜と言わんばかりに / 余韻と省略 (G405).",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜かのごとく / 〜と言わんばかりに / 余韻と省略 (G405) 표현을 활용하세요.",
    "modelAnswerJa": "障子を透して届く午後の光は、畳の目を一筋ずつ数えるかのごとく静かに傾いていく。 さらに、床の間に生けられた一輪の椿は、華美な装飾を削ぎ落とした先にある余白の美を語る。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "Afternoon light filtering through the shoji paper tilts quietly, as though counting each reed of the tatami mat one by one. Furthermore, A single camellia arranged in the alcove speaks of the beauty of negative space discovered once ornate decoration is pared away. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "장지문을 투과해 닿는 오후의 빛은 다다미 결을 한 올씩 세려는 듯 고요히 기울어 간다. 나아가 도코노마에 꽂힌 동백 한 송이는 화려한 장식을 덜어 낸 끝에 드러나는 여백의 미를 들려준다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Autumn Shadows in an Old Tea Room\" with its closing insight",
      "Cites a concrete detail from the passage (The beauty of negative space achieved by paring away excess)",
      "Uses cohesive C1.2 syntax and consistent register (〜かのごとく / 〜と言わんばかりに / 余韻と省略 (G405))"
    ],
    "rubricKo": [
      "「오래된 다실에 드리운 가을 그림자」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(화려한 장식을 덜어 낸 끝에 드러나는 여백의 미)를 정확히 근거로 제시했다",
      "C1.2 수준의 응집력 있는 구문(〜かのごとく / 〜と言わんばかりに / 余韻と省略 (G405))과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G405",
      "G406",
      "G407"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-ex06": {
    "id": "rprod-read-c12-ex06",
    "readingId": "read-c12-ex06",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u08",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Four Registers, One Message: Scheduling a Consultation\" (A capstone register-switching comparison (G409–G412) demonstrating plain, polite, formal written, and keigo adaptations.): summarize the required action or policy point (Requesting to move next week’s meeting to Wednesday afternoon to review materials further) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「네 가지 문체, 하나의 메시지: 협의 일정 조정」(보통체·정중체·공식 문어체·경어 네 층위의 전환을 비교하는 종합 과제.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(자료 추가 검토를 위해 다음 주 회의를 수요일 오후로 옮겨 달라는 요청)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (常体・敬体・敬語切替 / 書き言葉変換 / G418 談話統合).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 常体・敬体・敬語切替 / 書き言葉変換 / G418 談話統合 구문을 포함하세요.",
    "modelAnswerJa": "来週の相談なんだけど、水曜日の午後にずらせないかな。資料をもう少し見直したくて。 資料精査の期間を確保する観点から、協議日程を翌週水曜午後へ変更する旨、調整を要請した。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "About next week’s chat—could we push it to Wednesday afternoon? I want to look over the slides a bit more. From the standpoint of securing time to scrutinize the documents, a request was made to reschedule the consultation to the following Wednesday afternoon. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "다음 주 상의 말인데 수요일 오후로 미룰 수 있을까? 자료를 조금 더 검토하고 싶어서. 자료 정밀 검토 기간을 확보한다는 관점에서 협의 일정을 차주 수요일 오후로 변경하는 취지의 조율을 요청하였다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Four Registers, One Message: Scheduling a Consultation\" (Requesting to move next week’s meeting to Wednesday afternoon to review materials further)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (常体・敬体・敬語切替 / 書き言葉変換 / G418 談話統合)"
    ],
    "rubricKo": [
      "「네 가지 문체, 하나의 메시지: 협의 일정 조정」의 핵심 실무·정책 쟁점(자료 추가 검토를 위해 다음 주 회의를 수요일 오후로 옮겨 달라는 요청)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(常体・敬体・敬語切替 / 書き言葉変換 / G418 談話統合)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G409",
      "G410",
      "G418"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-01": {
    "id": "rprod-read-c12-b24-01",
    "readingId": "read-c12-b24-01",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u01",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Why Short-Term Fiscal Metrics Misjudge Public Universities\": summarize the author’s thesis, cite the concrete evidence regarding \"They are pressured toward safe topics that produce short-term results\", and evaluate one broader implication or qualification.",
    "promptKo": "「단기 재정 지표가 공립대학을 오판하는 이유」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「단기간에 결과가 나오기 쉬운 안전한 주제를 택할 수밖에 없게 되었다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜と相まって / 〜を余儀なくされる / 〜にほかならない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜と相まって / 〜を余儀なくされる / 〜にほかならない)을 적용하세요.",
    "modelAnswerJa": "公的資金の配分において説明責任が求められるのは当然であるが、大学の研究価値を数年単位の特許件数や外部収益だけで測る風潮には危うさがある。 歴史を振り返れば、医療や通信を根底から変えた発見の多くは、当時は実用性の見えなかった基礎科学や人文知の蓄積から生まれている。 十年、二十年先の未知の問いに備える基盤経費を守ることは、社会が自らの未来へ払う知的保険にほかならない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Accountability in allocating public funds is only natural, yet the trend of judging university research solely by multi-year patent counts and outside revenue carries deep risks. Looking back across history, many discoveries that transformed medicine and communications from the ground up arose from accumulated basic science and humanistic inquiry whose utility was invisible at the time. Safeguarding core funding that prepares for unknown questions ten or twenty years hence is nothing less than the intellectual insurance a society pays for its own future. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "공적 자금 배분에서 설명 책임이 요구되는 것은 당연하지만, 대학 연구의 가치를 몇 년 단위의 특허 건수나 외부 수익만으로 재단하는 풍조에는 위험이 따른다. 역사를 되돌아보면 의료와 통신을 근본적으로 바꾼 발견의 상당수는 당시에는 실용성이 보이지 않았던 기초 과학과 인문 지식의 축적에서 탄생했다. 10년, 20년 뒤의 미지의 질문에 대비하는 기반 경비를 지키는 일은 사회가 스스로의 미래를 위해 지불하는 지적 보험에 다름없다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Why Short-Term Fiscal Metrics Misjudge Public Universities\" in formal Japanese",
      "Integrates concrete textual evidence (They are pressured toward safe topics that produce short-term results)",
      "Offers a nuanced C1 qualification/implication using 〜と相まって / 〜を余儀なくされる / 〜にほかならない"
    ],
    "rubricKo": [
      "「단기 재정 지표가 공립대학을 오판하는 이유」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(단기간에 결과가 나오기 쉬운 안전한 주제를 택할 수밖에 없게 되었다)를 적절히 인용·반영했다",
      "〜と相まって / 〜を余儀なくされる / 〜にほかならない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G381",
      "G382",
      "G383"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-02": {
    "id": "rprod-read-c12-b24-02",
    "readingId": "read-c12-b24-02",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u01",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Rebuilding Civic Trust After Algorithmic Welfare Screening\": summarize the author’s thesis, cite the concrete evidence regarding \"Issuing rejections attributed to “the system” without verifiable criteria or explanation\", and evaluate one broader implication or qualification.",
    "promptKo": "「알고리즘 복지 심사 이후 시민 신뢰 회복하기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「외부 검증이 불가능한 기준 아래 “시스템 결과”라는 말만으로 불채택을 통보하는 것」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜なくして / 〜を免れない / 〜べきである).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜なくして / 〜を免れない / 〜べきである)을 적용하세요.",
    "modelAnswerJa": "自治体の福祉給付や保育所入所の審査に自動判定技術を導入する動きは、職員の負担軽減と処理迅速化という点で一定の成果を上げている。 行政処分における公正さとは、計算の一律さだけでなく、当事者が理由を理解し異議を申し立てられる道筋が開かれていることに存する。 技術は判断を補助する道具にとどめ、最終責任と説明の義務を行政が引き受ける原則を条例で明確に定めるべきである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Moves to introduce automated screening into municipal welfare benefits and nursery admissions have achieved real gains in easing staff workloads and speeding up processing. Fairness in administrative decisions resides not merely in uniform calculation, but in keeping open a clear avenue for affected citizens to understand the reasons and file an appeal. Municipalities should clearly codify by ordinance the principle that technology remains an aid to judgment while human officials retain final responsibility and the duty to explain. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "자치단체의 복지 급여나 보육원 입소 심사에 자동 판정 기술을 도입하려는 움직임은 직원 부담 경감과 처리 신속화라는 면에서 일정한 성과를 거두고 있다. 행정 처분의 공정성은 계산의 일률성뿐만 아니라 당사자가 이유를 이해하고 이의를 제기할 수 있는 통로가 열려 있다는 데 존재한다. 기술은 판단을 보조하는 도구에 머물게 하고, 최종 책임과 설명 의무를 행정이 떠맡는 원칙을 조례로 명확히 규정해야 한다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Rebuilding Civic Trust After Algorithmic Welfare Screening\" in formal Japanese",
      "Integrates concrete textual evidence (Issuing rejections attributed to “the system” without verifiable criteria or explanation)",
      "Offers a nuanced C1 qualification/implication using 〜なくして / 〜を免れない / 〜べきである"
    ],
    "rubricKo": [
      "「알고리즘 복지 심사 이후 시민 신뢰 회복하기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(외부 검증이 불가능한 기준 아래 “시스템 결과”라는 말만으로 불채택을 통보하는 것)를 적절히 인용·반영했다",
      "〜なくして / 〜を免れない / 〜べきである 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G382",
      "G384",
      "G385"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-03": {
    "id": "rprod-read-c12-b24-03",
    "readingId": "read-c12-b24-03",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u02",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Synthesizing Urban Planners, Farmers, and Historians on Satoyama Preservation\": summarize the author’s thesis, cite the concrete evidence regarding \"Because without continual tending, encroaching bamboo degrades the woodland\", and evaluate one broader implication or qualification.",
    "promptKo": "「사토야마 보전을 둘러싼 도시계획가·농부·역사가의 종합」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「사람 손길이 계속 닿지 않으면 대나무 숲이 번져 숲이 황폐해지기 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜を軸に / 〜つつも / 〜にとどまらず).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜を軸に / 〜つつも / 〜にとどまらず)을 적용하세요.",
    "modelAnswerJa": "都市近郊に残る雑木林と農地が織りなす里山の保全をめぐっては、立場によって重視する価値が微妙に異なる。 一方、現場の農家にとっては、人手が入り続けなければ竹林が拡大して荒廃する現実があり、「眺めるだけの保護」では持続しないという切実な声がある。 これら複数の視点を統合すれば、間伐材の地域循環と市民参加型の手入れを軸に、生業・防災・文化を同時に生かす管理協定こそが最適解となる。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Regarding the conservation of satoyama—the mosaic of coppice woodlands and farmland bordering cities—different stakeholders emphasize subtly different values. Meanwhile, for farmers on the ground, without continual human tending bamboo thickets encroach and degrade the hills, prompting the urgent warning that “hands-off sightseeing preservation” cannot last. Synthesizing these perspectives reveals that a stewardship compact centered on local circulation of thinned timber and citizen-assisted tending—sustaining livelihoods, flood defense, and culture together—offers the most viable path. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "도시 근교에 남은 잡목림과 농지가 어우러진 사토야마 보전을 둘러싸고는 입장에 따라 중시하는 가치가 미묘하게 다르다. 한편 현장 농가에는 사람이 계속 손을 대지 않으면 대나무 숲이 번져 황폐해지는 현실이 있어, “바라보기만 하는 보호”로는 지속될 수 없다는 절실한 목소리가 나온다. 이 여러 시각을 통합해 보면 간벌재의 지역 순환과 시민 참여형 관리를 축으로 생업·방재·문화를 동시에 살리는 관리 협정이야말로 최적의 해법이 된다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Synthesizing Urban Planners, Farmers, and Historians on Satoyama Preservation\" in formal Japanese",
      "Integrates concrete textual evidence (Because without continual tending, encroaching bamboo degrades the woodland)",
      "Offers a nuanced C1 qualification/implication using 〜を軸に / 〜つつも / 〜にとどまらず"
    ],
    "rubricKo": [
      "「사토야마 보전을 둘러싼 도시계획가·농부·역사가의 종합」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(사람 손길이 계속 닿지 않으면 대나무 숲이 번져 숲이 황폐해지기 때문에)를 적절히 인용·반영했다",
      "〜を軸に / 〜つつも / 〜にとどまらず 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G386",
      "G387",
      "G388"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-04": {
    "id": "rprod-read-c12-b24-04",
    "readingId": "read-c12-b24-04",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u02",
    "genre": "everyday",
    "taskKind": "stance",
    "promptEn": "In \"Bridging Generational Views on Inheritance of Family Shops\", explain the specific dilemma presented in the passage (Because parents’ sense of duty to preserve the shop clashed with children’s desire to choose their own paths, leaving both sides unable to speak candidly) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.",
    "promptKo": "「가업 승계를 둘러싼 세대 간 시각 잇기」에서 제기된 구체적 쟁점(가게를 지켜야 한다는 부모 세대의 책무와 자기 길을 고르려는 자녀 세대의 선택 사이에서 서로 본심을 말하지 못해)을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.",
    "constraintsEn": "Use consistent C1.2 analytical prose (だ・である or 敬体) and integrate target patterns such as 〜にとらわれず / 〜一方で / 〜つつある.",
    "constraintsKo": "C1.2 논설 문체(だ・である 또는 정중체 일관)를 유지하고 〜にとらわれず / 〜一方で / 〜つつある 같은 핵심 구문을 활용하세요.",
    "modelAnswerJa": "地方商店街の老舗では、長年「家業は身内が継ぐもの」という暗黙の規範が当たり前とされてきた。 そうしたなか、血縁にとらわれず意欲ある若手職人や移住者へ技術と顧客を託す「第三者承継」が全国で広がりつつある。 家族の自由と地域の灯りの双方を守る新たな継承のかたちは、伝統を「閉じた家産」から「開かれた地域の資産」へと更新している。 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。",
    "modelAnswerEn": "In longstanding family shops along regional shopping streets, the unspoken norm that “a family trade is passed down to one’s own children” was long taken for granted. Amid this impasse, “third-party succession”—entrusting craft skills and loyal clientele to motivated young artisans or newcomers regardless of blood relation—is spreading nationwide. This new model of succession—protecting both family freedom and neighborhood vitality—renews tradition from a closed family heirloom into an open community asset. I agree with this direction, yet flexible implementation mindful of local differences remains essential.",
    "modelAnswerKo": "지방 상점가의 오래된 가게에서는 오랫동안 “가업은 집안사람이 잇는 것”이라는 암묵적 규범이 당연하게 여겨져 왔다. 그런 가운데 혈연에 얽매이지 않고 의욕 있는 젊은 장인이나 이주자에게 기술과 단골을 맡기는 ‘제3자 승계’가 전국으로 확산되고 있다. 가족의 자유와 지역의 불빛을 모두 지키는 새로운 계승의 형태는 전통을 ‘닫힌 가산’에서 ‘열린 지역 자산’으로 거듭나게 하고 있다. 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.",
    "rubricEn": [
      "Paraphrases the core issue of \"Bridging Generational Views on Inheritance of Family Shops\" accurately",
      "Cites specific textual evidence (Because parents’ sense of duty to preserve the shop clashed with children’s desire to choose their own paths, leaving both sides unable to speak candidly) rather than generalities",
      "States a qualified personal stance using C1.2 connectors (〜にとらわれず / 〜一方で / 〜つつある)"
    ],
    "rubricKo": [
      "「가업 승계를 둘러싼 세대 간 시각 잇기」의 핵심 쟁점을 정확히 정리했다",
      "일반론이 아닌 본문의 구체적 근거(가게를 지켜야 한다는 부모 세대의 책무와 자기 길을 고르려는 자녀 세대의 선택 사이에서 서로 본심을 말하지 못해)를 인용했다",
      "C1.2 논리 연결 표현(〜にとらわれず / 〜一方で / 〜つつある)으로 균형 잡힌 입장을 제시했다"
    ],
    "grammarTargets": [
      "G386",
      "G388",
      "G389"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-05": {
    "id": "rprod-read-c12-b24-05",
    "readingId": "read-c12-b24-05",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u03",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"A Balanced Assessment of Cashless Local Currencies\": summarize the author’s thesis, cite the concrete evidence regarding \"Lower printing and redemption overhead plus better visibility into local shopping trends\", and evaluate one broader implication or qualification.",
    "promptKo": "「디지털 지역화폐에 대한 균형 잡힌 평가」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「인쇄·환전 행정 부담 경감 및 지역 상권 소비 동향 파악」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (一概には言えない / 〜きらいがある / 〜を踏まえれば).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(一概には言えない / 〜きらいがある / 〜を踏まえれば)을 적용하세요.",
    "modelAnswerJa": "地域内での消費循環を促す狙いで、近年多くの自治体がアプリ型のデジタル地域通貨を導入している。 しかし、補助金による高率のポイント還元が終了した途端に利用が急減する事例も目立ち、制度の成否は一概には言えない。 単なる割引手段にとどめず、ボランティア活動への謝礼やカード併用を組み込むなど、費用対効果と包摂性を冷静に点検し続ける姿勢が不可欠である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Aiming to stimulate local spending circulation, many municipalities in recent years have launched app-based digital local currencies. Yet cases where usage plunges the instant subsidy-funded high point rebates end are also prominent, so the success of such programs cannot be judged in sweeping terms. Rather than leaving it as a mere discount tool, integrating volunteer appreciation credits and physical card options while soberly auditing cost-effectiveness and inclusivity is essential. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "지역 내 소비 순환을 촉진하려는 취지로 최근 많은 자치단체가 앱 기반 디지털 지역 화폐를 도입하고 있다. 하지만 보조금에 의존한 고율 포인트 환급이 끝나자마자 이용이 급감하는 사례도 눈에 띄어 제도의 성패를 일률적으로 말하기는 어렵다. 단순한 할인 수단에 머물지 않고 자원봉사 활동 사례나 실물 카드 병행을 결합하는 등 비용 대비 효과와 포용성을 냉정하게 계속 점검하는 태도가 필수적이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"A Balanced Assessment of Cashless Local Currencies\" in formal Japanese",
      "Integrates concrete textual evidence (Lower printing and redemption overhead plus better visibility into local shopping trends)",
      "Offers a nuanced C1 qualification/implication using 一概には言えない / 〜きらいがある / 〜を踏まえれば"
    ],
    "rubricKo": [
      "「디지털 지역화폐에 대한 균형 잡힌 평가」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(인쇄·환전 행정 부담 경감 및 지역 상권 소비 동향 파악)를 적절히 인용·반영했다",
      "一概には言えない / 〜きらいがある / 〜を踏まえれば 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G390",
      "G391",
      "G392"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-06": {
    "id": "rprod-read-c12-b24-06",
    "readingId": "read-c12-b24-06",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u03",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Appraising Slow Tourism Without Romanticizing Rural Hardship\": summarize the author’s thesis, cite the concrete evidence regarding \"A tendency to romanticize rural hardship and inconvenience as a picturesque healing backdrop\", and evaluate one broader implication or qualification.",
    "promptKo": "「농촌의 노고를 미화하지 않는 슬로 투어리즘 평가」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「지방의 불편함과 노고를 “치유의 풍경”으로 미화하는 경향」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜きらいがある / 〜とは言い難い / 〜つつも).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜きらいがある / 〜とは言い難い / 〜つつも)을 적용하세요.",
    "modelAnswerJa": "都会の喧騒を離れ、農山村の静かな時間を味わうスローツーリズムが幅広い層から支持を集めている。 除雪の重労働や公共交通の縮小と日々向き合う住民にとって、「昔のまま変わらないでほしい」という外部の期待は、ときに重荷になりかねない。 土地の美しさに心を寄せつつも、そこに暮らす人々の現在進行形の営みへ敬意を払うことこそ、旅の成熟を示す指標である。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Slow tourism—leaving urban bustle behind to savor the quiet tempo of farming and mountain villages—has won support from a broad spectrum of travelers. For residents confronting heavy snow-clearing labor and shrinking public transit daily, outsiders’ expectations to “stay unchanged just like the old days” can at times become a burden. Appreciating a land’s beauty while paying respect to the evolving, present-day lives of the people who inhabit it is the true measure of mature travel. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "도시의 소란을 벗어나 농산촌의 고요한 시간을 음미하는 슬로 투어리즘이 폭넓은 층의 지지를 모으고 있다. 제설 중노동과 대중교통 축소에 날마다 맞서는 주민들에게 “예전 그대로 변하지 말아 달라”는 외부의 기대는 때로 무거운 짐이 될 수 있다. 그 땅의 아름다움에 마음을 기울이면서도 그곳에 사는 사람들의 현재진행형 삶에 경의를 표하는 것이야말로 여행의 성숙함을 보여 주는 지표이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Appraising Slow Tourism Without Romanticizing Rural Hardship\" in formal Japanese",
      "Integrates concrete textual evidence (A tendency to romanticize rural hardship and inconvenience as a picturesque healing backdrop)",
      "Offers a nuanced C1 qualification/implication using 〜きらいがある / 〜とは言い難い / 〜つつも"
    ],
    "rubricKo": [
      "「농촌의 노고를 미화하지 않는 슬로 투어리즘 평가」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(지방의 불편함과 노고를 “치유의 풍경”으로 미화하는 경향)를 적절히 인용·반영했다",
      "〜きらいがある / 〜とは言い難い / 〜つつも 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G390",
      "G391",
      "G393"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-07": {
    "id": "rprod-read-c12-b24-07",
    "readingId": "read-c12-b24-07",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u04",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Methodology Note: Oral Dialect Corpora in Sociolinguistics\": summarize the author’s thesis, cite the concrete evidence regarding \"The tendency for recording devices and outside researchers to shift speakers toward standard Japanese\", and evaluate one broader implication or qualification.",
    "promptKo": "「연구 방법론 노트: 사회언어학의 구술 방언 코퍼스」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「녹음 기기와 외부 조사자의 존재 자체가 화자의 발화를 표준어 쪽으로 바꾸어 버리는 현상」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜に際して / 〜を要する / 〜とみなす).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜に際して / 〜を要する / 〜とみなす)을 적용하세요.",
    "modelAnswerJa": "地域方言の自然な談話を記録する社会言語学調査では、録音機器や外部調査者の存在自体が話者の発話を共通語寄りへ変容させる「観察者のパラドクス」が常に課題となる。 収録の冒頭十分間は機器への意識が残りやすいとみなし、分析対象から除外した上で、話題が日常の農作業や祭礼へ移った区間を中心に文字起こしを行った。 談話の自然性と研究倫理の双方を担保するには、綿密な事前設計と地域社会との長期にわたる信頼醸成を要する。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "In sociolinguistic fieldwork recording natural regional dialect speech, the “observer’s paradox”—where the very presence of recording gear and an outside researcher shifts speech toward standard Japanese—poses a constant methodological challenge. Treating the opening ten minutes of each recording as prone to microphone awareness, we excluded that segment from analysis and transcribed primarily the stretches where topics turned to everyday farming and local festivals. Safeguarding both the naturalness of speech and research ethics requires meticulous advance design and long-term trust building with the local community. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "지역 방언의 자연스러운 담화를 기록하는 사회언어학 조사에서는 녹음 장비나 외부 조사자의 존재 자체가 화자의 발화를 표준어 쪽으로 변화시키는 ‘관찰자 역설’이 늘 과제가 된다. 녹음 첫 10분은 장비에 대한 의식이 남기 쉽다고 판단해 분석 대상에서 제외하고, 화제가 일상 농사나 마을 축제로 넘어간 구간을 중심으로 전사 작업을 진행했다. 담화의 자연성과 연구 윤리를 모두 담보하려면 면밀한 사전 설계와 지역 사회와의 장기적인 신뢰 구축이 요구된다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Methodology Note: Oral Dialect Corpora in Sociolinguistics\" in formal Japanese",
      "Integrates concrete textual evidence (The tendency for recording devices and outside researchers to shift speakers toward standard Japanese)",
      "Offers a nuanced C1 qualification/implication using 〜に際して / 〜を要する / 〜とみなす"
    ],
    "rubricKo": [
      "「연구 방법론 노트: 사회언어학의 구술 방언 코퍼스」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(녹음 기기와 외부 조사자의 존재 자체가 화자의 발화를 표준어 쪽으로 바꾸어 버리는 현상)를 적절히 인용·반영했다",
      "〜に際して / 〜を要する / 〜とみなす 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G394",
      "G395",
      "G396"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-08": {
    "id": "rprod-read-c12-b24-08",
    "readingId": "read-c12-b24-08",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u04",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Re-examining Edo Publishing Networks Through Rental-Book Ledgers\": summarize the author’s thesis, cite the concrete evidence regarding \"Because traveling rental libraries circulated single copies among dozens of readers\", and evaluate one broader implication or qualification.",
    "promptKo": "「대본점 장부로 다시 보는 에도 출판 네트워크」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「수백 곳의 대본점이 책 한 권을 수십 명에게 돌려 읽혔기 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜にとどまらず / 〜ことが示唆される / 〜にほかならない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜にとどまらず / 〜ことが示唆される / 〜にほかならない)을 적용하세요.",
    "modelAnswerJa": "江戸後期の出版文化を研究する上で、木版印刷の発行部数だけでは実際の読者規模を正確に把握することはできない。 名古屋の老舗貸本屋「大惣」に残る貸出帳簿の解析からは、武士や学者にとどまらず、商家の奉公人や女性読者までが歴史物語や紀行文を広く愛読していたことが示唆される。 所有ではなく共有を基盤とした江戸の流通網は、近代以前の高い識字文化を支えた隠れた社会装置にほかならない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "In studying late-Edo print culture, woodblock print-run totals alone cannot accurately capture the true scale of readership. Analysis of surviving lending ledgers from Daiso, a famous Nagoya rental library, suggests that not only samurai and scholars but also merchant apprentices and women readers avidly read historical tales and travelogues. Edo’s circulation network—grounded in sharing rather than private ownership—was nothing less than the hidden social infrastructure sustaining high premodern literacy. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "에도 후기 출판 문화를 연구할 때 목판 인쇄 발행 부수만으로는 실제 독자 규모를 정확히 파악할 수 없다. 나고야의 유명 대본점 ‘다이소’에 남아 있는 대출 장부를 분석해 보면, 무사와 학자뿐만 아니라 상가 점원과 여성 독자까지 역사 이야기와 기행문을 폭넓게 애독했음이 시사된다. 소유가 아니라 공유를 기반으로 한 에도의 유통망은 근대 이전의 높은 식자 문화를 떠받친 숨은 사회 장치에 다름없다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Re-examining Edo Publishing Networks Through Rental-Book Ledgers\" in formal Japanese",
      "Integrates concrete textual evidence (Because traveling rental libraries circulated single copies among dozens of readers)",
      "Offers a nuanced C1 qualification/implication using 〜にとどまらず / 〜ことが示唆される / 〜にほかならない"
    ],
    "rubricKo": [
      "「대본점 장부로 다시 보는 에도 출판 네트워크」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(수백 곳의 대본점이 책 한 권을 수십 명에게 돌려 읽혔기 때문에)를 적절히 인용·반영했다",
      "〜にとどまらず / 〜ことが示唆される / 〜にほかならない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G394",
      "G397",
      "G398"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-09": {
    "id": "rprod-read-c12-b24-09",
    "readingId": "read-c12-b24-09",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u05",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Boardroom Briefing on Phasing Out Legacy Manufacturing Plants\" (An executive strategic memo presenting a socially responsible three-year transition plan for an aging industrial site.): summarize the required action or policy point (Maintaining employment for all 240 staff and softening impacts on local partner firms) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「노후 제조 공장 단계적 전환에 관한 이사회 보고」(고용 유지와 지역 상생을 우선한 3개년 전환 계획을 담은 경영 전략 메모.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(직원 240명 전원의 고용 유지와 지역 협력사에 미치는 영향 완화)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜を踏まえ / 〜を最優先とし / 〜をもって).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を踏まえ / 〜を最優先とし / 〜をもって 구문을 포함하세요.",
    "modelAnswerJa": "設立から五十年を経過した北陸第一工場の老朽化と製品構造の転換を踏まえ、当社は三か年をかけた段階的な生産再編計画を策定した。 長年当社を支えてきた地域との信頼を損なわぬよう、透明な情報開示と誠実な対話をもって移行を完遂する所存である。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "In light of the aging of Hokuriku Plant No. 1 after fifty years of operation and shifts in our product portfolio, the company has formulated a three-year phased production restructuring plan. So as never to betray the trust of the community that has supported our company for decades, we intend to carry out this transition with transparent disclosure and sincere dialogue. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "설립 후 50년이 지난 호쿠리쿠 제1공장의 노후화와 제품 구조 전환을 바탕으로, 당사는 3개년에 걸친 단계적 생산 재편 계획을 수립했다. 오랜 세월 당사를 지탱해 온 지역 사회와의 신뢰를 저버리지 않도록, 투명한 정보 공개와 성실한 대화를 통해 전환을 완수할 방침이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Boardroom Briefing on Phasing Out Legacy Manufacturing Plants\" (Maintaining employment for all 240 staff and softening impacts on local partner firms)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜を踏まえ / 〜を最優先とし / 〜をもって)"
    ],
    "rubricKo": [
      "「노후 제조 공장 단계적 전환에 관한 이사회 보고」의 핵심 실무·정책 쟁점(직원 240명 전원의 고용 유지와 지역 협력사에 미치는 영향 완화)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜を踏まえ / 〜を最優先とし / 〜をもって)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G399",
      "G400",
      "G401"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-10": {
    "id": "rprod-read-c12-b24-10",
    "readingId": "read-c12-b24-10",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u05",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Diplomatic Note Proposing a Bilateral Museum Loan Protocol\" (A formal institutional letter from a Japanese national museum director proposing a reciprocal conservation and loan treaty to a Korean partner museum.): summarize the required action or policy point (Reciprocal dispatches of conservation specialists between the two museums) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「한일 양국 박물관 상호 대여 협정 제안 외교 서한」(일본 국립박물관장이 한국 협력 박물관에 5개년 포괄 교류 협정을 제안하는 공식 서한.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(양 박물관 간 보존·복원 전문가의 상호 파견)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜におかれましては / 〜を機に / 〜たく存じます).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜におかれましては / 〜を機に / 〜たく存じます 구문을 포함하세요.",
    "modelAnswerJa": "貴館におかれましては、東アジア美術の保存と研究において多大なご功績を挙げられておりますこと、心より敬意を表します。 実務者協議の日程につきまして、貴館のご意向をお聞かせいただけますと幸いに存じます。末筆ながら貴館のますますのご発展をお祈り申し上げます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "We express our deepest respect for the distinguished achievements of your museum in preserving and researching East Asian art. We would be most grateful to hear your museum’s views regarding dates for working-level consultations. In closing, we wish your institution continued prosperity. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "귀관께서 동아시아 미술의 보존과 연구 분야에서 지대한 공적을 세우고 계신 데 대해 진심으로 경의를 표합니다. 실무자 협의 일정과 관련하여 귀관의 의향을 들려주시면 감사하겠습니다. 끝으로 귀관의 무궁한 발전을 기원합니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Diplomatic Note Proposing a Bilateral Museum Loan Protocol\" (Reciprocal dispatches of conservation specialists between the two museums)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜におかれましては / 〜を機に / 〜たく存じます)"
    ],
    "rubricKo": [
      "「한일 양국 박물관 상호 대여 협정 제안 외교 서한」의 핵심 실무·정책 쟁점(양 박물관 간 보존·복원 전문가의 상호 파견)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜におかれましては / 〜を機に / 〜たく存じます)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G399",
      "G402",
      "G403"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-11": {
    "id": "rprod-read-c12-b24-11",
    "readingId": "read-c12-b24-11",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u05",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Joint Steering-Committee Review of a Regional Geothermal Plant\" (A utility engineer, a hot-spring innkeepers’ chair, and a municipal official reviewing groundwater monitoring data.): summarize the required action or policy point (Because underground geology still holds uncertainties, making real-time shared monitoring and automatic throttling triggers more honest and reliable) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「지역 지열발전소 공동 운영위원회 검토 회의」(지하수 관측 데이터를 놓고 전력 기술자·온천 조합장·공무원이 논의하는 장면.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(지하 지질 구조에 미지의 요소가 남는 만큼, 실시간 데이터 상시 공유와 기준 미달 시 자동 출력 저감 협정이 더 정직하고 신뢰할 수 있어서)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜を踏まえた上で / 〜を前提として / 〜にとどまらず).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜を踏まえた上で / 〜を前提として / 〜にとどまらず 구문을 포함하세요.",
    "modelAnswerJa": "三年にわたる観測データを拝見しましたが、発電用の蒸気採取が私どもの源泉温度へ影響しないという保証は、今後の十年間も揺るがないのでしょうか。 資源の保全と地域循環の両面が担保されるなら、来月の総会へ前向きに諮ることができます。修正案の送付をお待ちしております。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "I have reviewed three years of monitoring data, yet can we be assured that extracting steam for power generation will not affect our hot-spring source temperatures over the next ten years either? If both resource conservation and local circular benefit are guaranteed, I can bring this favorably before next month’s general assembly. I look forward to receiving the revised draft. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "3년에 걸친 관측 데이터를 잘 보았습니다만, 발전용 증기 채취가 저희 원천 온도에 영향을 주지 않는다는 보장이 앞으로 10년간도 흔들리지 않을까요? 자원 보전과 지역 순환 양면이 담보된다면 다음 달 총회에 긍정적으로 상정할 수 있겠습니다. 수정안 송부를 기다리겠습니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Joint Steering-Committee Review of a Regional Geothermal Plant\" (Because underground geology still holds uncertainties, making real-time shared monitoring and automatic throttling triggers more honest and reliable)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜を踏まえた上で / 〜を前提として / 〜にとどまらず)"
    ],
    "rubricKo": [
      "「지역 지열발전소 공동 운영위원회 검토 회의」의 핵심 실무·정책 쟁점(지하 지질 구조에 미지의 요소가 남는 만큼, 실시간 데이터 상시 공유와 기준 미달 시 자동 출력 저감 협정이 더 정직하고 신뢰할 수 있어서)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜を踏まえた上で / 〜を前提として / 〜にとどまらず)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G399",
      "G401",
      "G404"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-12": {
    "id": "rprod-read-c12-b24-12",
    "readingId": "read-c12-b24-12",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u06",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Making the Case for Quiet Public Libraries as Democratic Space\": summarize the author’s thesis, cite the concrete evidence regarding \"They are non-commercial spaces where anyone can stay safely and access knowledge without buying anything\", and evaluate one broader implication or qualification.",
    "promptKo": "「민주주의 공간으로서 조용한 공공도서관 옹호하기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「연령·소득과 무관하게 아무것도 사지 않고 안심하고 머물며 지식에 닿을 수 있는 비영리 공간이기 때문에」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜にとどまらず / 〜なくして / 〜に他ならない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜にとどまらず / 〜なくして / 〜に他ならない)을 적용하세요.",
    "modelAnswerJa": "都市の中心部では、座って本を開くだけでも一杯のコーヒーを注文しなければならない商業空間が大半を占めるようになった。 予算審議の場では貸出冊数だけで効率が問われがちだが、図書館の価値は蔵書の回転率にとどまらない。 図書館への投資を惜しまないことは、誰もが対等に学び直せる民主主義の土壌を耕すことに他ならないのである。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "In city centers, commercial spaces where even sitting down to open a book requires ordering a cup of coffee have come to occupy the vast majority of places. During municipal budget reviews, efficiency is often judged solely by checkout counts, yet a library’s worth cannot be reduced to book-circulation turnover. Refusing to stint on investment in public libraries is nothing less than cultivating the democratic soil where every citizen may learn anew on equal footing. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "도심에서는 자리에 앉아 책 한 권을 펼치려 해도 커피 한 잔을 주문해야 하는 상업 공간이 대다수를 차지하게 되었다. 예산 심의 자리에서는 대출 권수만으로 효율성이 평가되기 쉽지만, 도서관의 가치는 장서 회전율에 머무르지 않는다. 도서관에 대한 투자를 아끼지 않는 일은 누구나 대등하게 다시 배울 수 있는 민주주의의 토양을 일구는 데 다름없는 것이다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Making the Case for Quiet Public Libraries as Democratic Space\" in formal Japanese",
      "Integrates concrete textual evidence (They are non-commercial spaces where anyone can stay safely and access knowledge without buying anything)",
      "Offers a nuanced C1 qualification/implication using 〜にとどまらず / 〜なくして / 〜に他ならない"
    ],
    "rubricKo": [
      "「민주주의 공간으로서 조용한 공공도서관 옹호하기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(연령·소득과 무관하게 아무것도 사지 않고 안심하고 머물며 지식에 닿을 수 있는 비영리 공간이기 때문에)를 적절히 인용·반영했다",
      "〜にとどまらず / 〜なくして / 〜に他ならない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G405",
      "G406",
      "G407"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-13": {
    "id": "rprod-read-c12-b24-13",
    "readingId": "read-c12-b24-13",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u06",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Keynote Appeal for Intergenerational Craft Apprenticeships\": summarize the author’s thesis, cite the concrete evidence regarding \"The absence of a modern system guaranteeing livelihood and wages during training\", and evaluate one broader implication or qualification.",
    "promptKo": "「세대 간 전통 공예 도제 제도 혁신을 위한 기조 호소문」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「수련 기간 동안 생계와 급여를 보장해 주는 현대적 육성 제도의 부재」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜にあって / 〜ずにはいられない / 〜こそ).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜にあって / 〜ずにはいられない / 〜こそ)을 적용하세요.",
    "modelAnswerJa": "伝統工芸の産地を訪ねるたび、「技を継ぎたい若者はいるのに、生活を保障して育てる仕組みが追いつかない」という切実な声を耳にする。 手仕事の精密な工程を映像と言語で体系化しつつ、複数の工房と自治体が共同で研修生の報酬を支える産地全体の育成基金が今こそ必要である。 職人の情熱だけに頼る時代を終わらせ、産業と教育と市民が手を携えて技の未来を設計しようではありませんか。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Every time I visit traditional craft regions, I hear the same urgent lament: “Young people willing to inherit the craft exist, yet the system to support their livelihood while training has not kept pace.” What is needed right now is a region-wide training fund where multiple workshops and municipalities jointly support apprentices’ stipends while codifying intricate handcraft steps in video and writing. Let us bring to a close the era of relying solely on artisans’ personal devotion, and join hands across industry, education, and citizens to design the future of craft together. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "전통 공예 산지를 찾을 때마다 “기술을 잇고자 하는 젊은이는 있는데 생계를 보장하며 길러 낼 제도가 따라가지 못한다”는 절실한 목소리를 듣는다. 수공예의 정밀한 공정을 영상과 언어로 체계화하면서, 여러 공방과 자치단체가 공동으로 연수생 보수를 지원하는 산지 전체의 육성 기금이 지금이야말로 필요하다. 장인의 열정에만 기대던 시대를 끝내고, 산업과 교육과 시민이 손을 맞잡고 기술의 미래를 함께 설계해 나갑시다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Keynote Appeal for Intergenerational Craft Apprenticeships\" in formal Japanese",
      "Integrates concrete textual evidence (The absence of a modern system guaranteeing livelihood and wages during training)",
      "Offers a nuanced C1 qualification/implication using 〜にあって / 〜ずにはいられない / 〜こそ"
    ],
    "rubricKo": [
      "「세대 간 전통 공예 도제 제도 혁신을 위한 기조 호소문」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(수련 기간 동안 생계와 급여를 보장해 주는 현대적 육성 제도의 부재)를 적절히 인용·반영했다",
      "〜にあって / 〜ずにはいられない / 〜こそ 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G405",
      "G406",
      "G408"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-14": {
    "id": "rprod-read-c12-b24-14",
    "readingId": "read-c12-b24-14",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u07",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"Dusk Over an Empty Pier in Nagasaki\" (An atmospheric literary narrative exploring unspoken memory and restraint at a quiet harbor pier at twilight.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (The postmark on an old postcard left behind by the narrator’s mother).",
    "promptKo": "「나가사키의 빈 부두에 내리는 황혼」(해 질 녘 고요한 항구에서 말 없는 기억과 절제를 그려 낸 문학 단편.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(어머니가 남긴 옛 그림엽서에 찍힌 소인)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 余白と暗示 / 〜ともなく / 〜かのように.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 余白と暗示 / 〜ともなく / 〜かのように 표현을 활용하세요.",
    "modelAnswerJa": "坂道を下り切った先の古い桟橋は、夕凪の時刻になると潮の匂いだけが濃く漂う。 さらに、対岸の斜面に一つ、また一つと家々の灯りが点るのを待つともなく眺めていると、足元の水が静かに桟橋の杭を打った。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "At the foot of the sloping lane, the old pier grows thick with nothing but the scent of the tide when the evening calm descends. Furthermore, Watching the hillside lights across the bay blink on one by one without quite waiting for anything, I heard the water gently lap against the pilings underfoot. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "비탈길을 끝까지 내려온 끝자락의 낡은 부두에는 저녁 해풍이 멎는 시각이 되면 갯내음만이 짙게 감돈다. 나아가 건너편 비탈에 하나, 또 하나 집들의 불빛이 켜지는 것을 기다리는 듯 마는 듯 바라보고 있자니, 발밑의 물결이 조용히 부두 말뚝을 쳤다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Dusk Over an Empty Pier in Nagasaki\" with its closing insight",
      "Cites a concrete detail from the passage (The postmark on an old postcard left behind by the narrator’s mother)",
      "Uses cohesive C1.2 syntax and consistent register (余白と暗示 / 〜ともなく / 〜かのように)"
    ],
    "rubricKo": [
      "「나가사키의 빈 부두에 내리는 황혼」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(어머니가 남긴 옛 그림엽서에 찍힌 소인)를 정확히 근거로 제시했다",
      "C1.2 수준의 응집력 있는 구문(余白と暗示 / 〜ともなく / 〜かのように)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G409",
      "G410",
      "G411"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-15": {
    "id": "rprod-read-c12-b24-15",
    "readingId": "read-c12-b24-15",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u07",
    "genre": "literary",
    "taskKind": "synthesis",
    "promptEn": "Synthesize the core scene or insight of \"The Unfinished Map Left in a Grandfather’s Desk\" (A reflective short story about discovering a hand-drawn neighborhood water-channel map while sorting a late grandfather’s study.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (The town’s old streams and irrigation channels now hidden underground beneath pavement).",
    "promptKo": "「할아버지 책상 서랍에 남겨진 미완의 지도」(고인이 된 할아버지의 서재를 정리하다 발견한 옛 수로 지도에 관한 잔잔한 단편.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(지금은 도로 포장 아래 암거로 사라진 마을의 옛 개울과 용수로)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent formal/literary (だ・である or 敬体) register and apply 〜ざるを得ない / 〜かのようだ / 〜に違いない.",
    "constraintsKo": "격식·문어체(だ・である 또는 정중체 일관)를 일관되게 유지하고 〜ざるを得ない / 〜かのようだ / 〜に違いない 표현을 활용하세요.",
    "modelAnswerJa": "梅雨の合間に祖父の書斎を片付けていた午後、引き出しの奥から四つ折りにされた大判の方眼紙が出てきた。 さらに、橋の跡には「夏、蛍」「水車小屋明治末まで」と小さな鉛筆の注記が添えられ、東の端だけは線が途中で途絶えていた。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "On an afternoon sorting my grandfather’s study during a break in the rainy season, a large sheet of graph paper folded in quarters emerged from the back of a drawer. Furthermore, Beside former bridge sites, tiny pencil notes read “summer, fireflies” and “watermill shed until late Meiji,” while along the eastern edge the line broke off unfinished. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "장마가 잠시 갠 오후 할아버지 서재를 정리하다가, 서랍 깊숙한 곳에서 네 겹으로 접힌 커다란 모눈종이가 나왔다. 나아가 다리 터 옆에는 “여름, 반딧불이”, “물레방앗간 메이지 말까지”라는 작은 연필 주석이 적혀 있었고, 동쪽 끝자락만 선이 도중에 끊겨 있었다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"The Unfinished Map Left in a Grandfather’s Desk\" with its closing insight",
      "Cites a concrete detail from the passage (The town’s old streams and irrigation channels now hidden underground beneath pavement)",
      "Uses cohesive C1.2 syntax and consistent register (〜ざるを得ない / 〜かのようだ / 〜に違いない)"
    ],
    "rubricKo": [
      "「할아버지 책상 서랍에 남겨진 미완의 지도」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(지금은 도로 포장 아래 암거로 사라진 마을의 옛 개울과 용수로)를 정확히 근거로 제시했다",
      "C1.2 수준의 응집력 있는 구문(〜ざるを得ない / 〜かのようだ / 〜に違いない)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G409",
      "G410",
      "G412"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-16": {
    "id": "rprod-read-c12-b24-16",
    "readingId": "read-c12-b24-16",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u08",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"How One Policy Proposal Shifts Across Briefing, Editorial, and Town Hall\": summarize the author’s thesis, cite the concrete evidence regarding \"In compressed Sino-Japanese prose centered on maintenance costs and fiscal efficiency\", and evaluate one broader implication or qualification.",
    "promptKo": "「하나의 정책 제안이 품의서·사설·주민설명회에서 달라지는 방식」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「유지비 증대와 재정 효율을 중심으로 논리를 압축한 한자어 중심 문체」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (レジスターの切替 / 〜に応じ / 〜にほかならない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(レジスターの切替 / 〜に応じ / 〜にほかならない)을 적용하세요.",
    "modelAnswerJa": "市営プールの建て替えという同一の事案であっても、語られる場と相手が変われば、選ばれる語彙も文末も一変する。 地元紙の社説はこれを「費用圧縮ばかりを急げば、子どもたちの水泳教室という居場所が狭まりかねない」と市民目線の問いかけへ転じる。 高度な日本語運用力とは、難解な漢語を並べることではなく、場の目的に応じて文体を自在に往来できる感覚にほかならない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Even for the exact same matter—rebuilding a municipal swimming pool—the vocabulary and sentence endings shift completely as the venue and audience change. A local newspaper editorial recasts the same proposal into a citizen-centered question: “If cost cutting is rushed above all else, the place for children’s swimming lessons may shrink.” Advanced command of Japanese is not stringing together obscure Sino-Japanese compounds; it is the sensibility to move fluently across registers according to the purpose of each setting. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "시영 수영장 재건축이라는 동일한 사안이라 해도, 말하는 자리와 청자가 바뀌면 선택되는 어휘와 문말 표현이 완전히 달라진다. 지역 신문 사설은 이를 “비용 절감만 서두르다가는 아이들의 수영 교실이라는 소중한 터전이 좁아질 수 있다”는 시민 시선의 물음으로 전환한다. 고급 일본어 운용 능력이란 난해한 한자어를 나열하는 것이 아니라 자리의 목적에 맞추어 문체를 자유자재로 오갈 수 있는 감각에 다름없다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"How One Policy Proposal Shifts Across Briefing, Editorial, and Town Hall\" in formal Japanese",
      "Integrates concrete textual evidence (In compressed Sino-Japanese prose centered on maintenance costs and fiscal efficiency)",
      "Offers a nuanced C1 qualification/implication using レジスターの切替 / 〜に応じ / 〜にほかならない"
    ],
    "rubricKo": [
      "「하나의 정책 제안이 품의서·사설·주민설명회에서 달라지는 방식」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(유지비 증대와 재정 효율을 중심으로 논리를 압축한 한자어 중심 문체)를 적절히 인용·반영했다",
      "レジスターの切替 / 〜に応じ / 〜にほかならない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G413",
      "G414",
      "G415"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-17": {
    "id": "rprod-read-c12-b24-17",
    "readingId": "read-c12-b24-17",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u08",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Navigating Casual Rapport and Formal Closure in a Joint Venture\" (Two longtime project leads from partner firms shifting seamlessly from warm pre-meeting rapport to formal contractual confirmation.): summarize the required action or policy point (Fujimoto noting that both companies’ legal counsel have arrived and announcing “これより正式な本題へ入らせていただきます”) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「합작 사업에서 편안한 친교와 공식 계약 체결 오가기」(오랜 협력사 팀장들이 친근한 안부에서 공식 계약 문체로 매끄럽게 전환하는 대화.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(후지모토가 양사 법무 담당자 착석을 확인하며 “그럼 지금부터 정식 본안으로 들어가겠습니다”라고 선언하는 대목)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (敬体と常体の境界 / 〜につきまして / 〜いたしたく存じます).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 敬体と常体の境界 / 〜につきまして / 〜いたしたく存じます 구문을 포함하세요.",
    "modelAnswerJa": "雨のなか、わざわざありがとう。駅前の工事、ずいぶん進みましたね。昔よく寄った蕎麦屋さん、まだ開いてましたか。 ありがとうございます。本日確認いたしました事項につきましては、議事録を作成の上、今週中に双方で正式に押印いたしたく存じます。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Thanks for coming all the way in the rain. The construction outside the station has really moved along—was that soba shop we used to stop by still open? Thank you. For the points confirmed today, we would like to prepare formal minutes and execute official signatures on both sides within this week. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "비 오는데 일부러 와 주셔서 고마워요. 역 앞 공사가 많이 진척됐더군요. 예전에 자주 들르던 소바집은 아직 열려 있던가요? 감사합니다. 오늘 확인한 사항에 대해서는 회의록을 작성한 뒤 이번 주 내로 양측이 정식으로 날인하고자 합니다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Navigating Casual Rapport and Formal Closure in a Joint Venture\" (Fujimoto noting that both companies’ legal counsel have arrived and announcing “これより正式な本題へ入らせていただきます”)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (敬体と常体の境界 / 〜につきまして / 〜いたしたく存じます)"
    ],
    "rubricKo": [
      "「합작 사업에서 편안한 친교와 공식 계약 체결 오가기」의 핵심 실무·정책 쟁점(후지모토가 양사 법무 담당자 착석을 확인하며 “그럼 지금부터 정식 본안으로 들어가겠습니다”라고 선언하는 대목)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(敬体と常体の境界 / 〜につきまして / 〜いたしたく存じます)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G413",
      "G414",
      "G416"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-18": {
    "id": "rprod-read-c12-b24-18",
    "readingId": "read-c12-b24-18",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u09",
    "genre": "dialogue",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Mediating a Deadlock Between Mountain Hikers and Wildlife Rangers\" (An environmental mediator summarizing and bridging opposing positions between a mountaineering club and alpine park rangers.): summarize the required action or policy point (Hikers straying off-trail onto dangerous slopes) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「등산객과 야생동물 보호관 사이의 교착 상태 중재하기」(산악회와 국립공원 보호관의 대립을 중재하며 절충안을 도출하는 환경 조정관.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(등산객이 오히려 정규 길을 벗어나 위험한 비탈로 들어갈 가능성)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜という点では一致している / 〜を言い換えれば / 〜を踏まえ).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜という点では一致している / 〜を言い換えれば / 〜を踏まえ 구문을 포함하세요.",
    "modelAnswerJa": "これまでの議論を整理いたします。保護官の皆様は高山鳥類の繁殖期に北尾根ルートを全面閉鎖したいとお考えで、山岳会の側は伝統的な縦走路の一律遮断に反対されていますね。 期間が明確で代替路も安全に確保されるのであれば、会員にも納得してもらいやすいです。保護官の方々と現地を歩いて具体策を詰めましょう。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Let me summarize our discussion so far. The rangers wish to close the North Ridge trail completely during alpine bird breeding season, while the mountaineering club opposes a blanket shutdown of the traditional traverse route. If the timeframe is clearly bounded and a safe detour is secured, our members will find it much easier to accept. Let us walk the site together with the rangers to finalize the details. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "지금까지의 논의를 정리하겠습니다. 보호관 측에서는 고산 조류 번식기에 북쪽 능선 코스를 전면 폐쇄하고자 하시고, 산악회 측에서는 전통 종주로의 일률적 차단에 반대하고 계시군요. 기간이 명확하고 안전한 대체 경로가 확보된다면 회원들도 훨씬 쉽게 납득할 수 있을 것입니다. 보호관분들과 현장을 함께 걸으며 구체안을 다듬어 봅시다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Mediating a Deadlock Between Mountain Hikers and Wildlife Rangers\" (Hikers straying off-trail onto dangerous slopes)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜という点では一致している / 〜を言い換えれば / 〜を踏まえ)"
    ],
    "rubricKo": [
      "「등산객과 야생동물 보호관 사이의 교착 상태 중재하기」의 핵심 실무·정책 쟁점(등산객이 오히려 정규 길을 벗어나 위험한 비탈로 들어갈 가능성)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜という点では一致している / 〜を言い換えれば / 〜を踏まえ)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G417",
      "G418",
      "G419"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-19": {
    "id": "rprod-read-c12-b24-19",
    "readingId": "read-c12-b24-19",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u09",
    "genre": "workplace",
    "taskKind": "formal_reformulation",
    "promptEn": "Respond formally in Japanese to \"Distilling a Three-Hour Symposium on Aging Towns Into Actionable Themes\" (A rapporteur’s concise synthesis brief distilling diverse panelist arguments from a three-hour civic symposium.): summarize the required action or policy point (Gently consolidating hubs to design walkable everyday life instead of treating shrinking populations solely as decline) and state a measured professional commitment in 2 sentences.",
    "promptKo": "「고령화 도시 3시간 심포지엄을 실행 과제로 압축하기」(3시간 시민 심포지엄의 다양한 논점을 간결한 실행 과제로 정리한 기록관 보고.)에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(인구 감소를 쇠퇴로만 보지 말고 생활권을 완만히 집약해 도보로 완결되는 일상을 재설계하기)을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.",
    "constraintsEn": "Use consistent business/formal register (C1.2) with appropriate keigo or discourse framing (〜に集約される / 〜を軸に / 〜が急務である).",
    "constraintsKo": "C1.2 수준의 격식체·비즈니스 경어를 일관되게 유지하며 〜に集約される / 〜を軸に / 〜が急務である 구문을 포함하세요.",
    "modelAnswerJa": "三時間に及んだ「縮小時代の地域設計」シンポジウムでは、医療・交通・住宅の専門家から多岐にわたる提言が交わされたが、議論は大きく三つの論点に集約される。 今後は各部局の若手職員と市民代表による作業部会を設置し、秋の予算編成へ向けた実行計画を具体化していく方針である。 この方針を踏まえ、関係部門とも速やかに連携してまいります。",
    "modelAnswerEn": "Across the three-hour symposium on “Designing Communities in an Era of Population Decline,” healthcare, transit, and housing specialists exchanged wide-ranging proposals that distill into three main themes. Going forward, a working group of junior staff from each bureau and citizen representatives will be formed to flesh out an action plan ahead of autumn budget drafting. Guided by this policy, we will coordinate promptly with all relevant teams.",
    "modelAnswerKo": "세 시간에 걸쳐 진행된 ‘축소 시대의 지역 설계’ 심포지엄에서는 의료·교통·주택 전문가들이 폭넓은 제언을 주고받았으며, 논의는 크게 세 가지 논점으로 집약된다. 앞으로는 각 부서 실무진과 시민 대표로 구성된 작업 분과를 설치해 가을 예산 편성에 맞춘 실행 계획을 구체화해 나갈 방침이다. 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.",
    "rubricEn": [
      "Accurately captures the core operational/policy issue in \"Distilling a Three-Hour Symposium on Aging Towns Into Actionable Themes\" (Gently consolidating hubs to design walkable everyday life instead of treating shrinking populations solely as decline)",
      "Commits to a clear, realistic professional follow-up action",
      "Maintains consistent C1.2 formal/keigo register (〜に集約される / 〜を軸に / 〜が急務である)"
    ],
    "rubricKo": [
      "「고령화 도시 3시간 심포지엄을 실행 과제로 압축하기」의 핵심 실무·정책 쟁점(인구 감소를 쇠퇴로만 보지 말고 생활권을 완만히 집약해 도보로 완결되는 일상을 재설계하기)을 정확히 요약했다",
      "구체적이고 책임 있는 후속 대응 방침을 제시했다",
      "C1.2 격식체·경어(〜に集約される / 〜を軸に / 〜が急務である)를 문장 끝까지 일관되게 지켰다"
    ],
    "grammarTargets": [
      "G417",
      "G418",
      "G419"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-20": {
    "id": "rprod-read-c12-b24-20",
    "readingId": "read-c12-b24-20",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u10",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Living Between Two Languages Without Choosing One Over the Other\": summarize the author’s thesis, cite the concrete evidence regarding \"From feeling ashamed of it as imperfection to valuing it as two mirrors revealing deeper dimensions of the world\", and evaluate one broader implication or qualification.",
    "promptKo": "「어느 한쪽을 택하지 않고 두 언어 사이에서 살아가기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「미숙함의 증거로 부끄러워하던 태도에서, 두 개의 거울 덕분에 보이는 세계의 깊이를 소중히 여기는 태도로」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜であれ〜であれ / 〜なくして / 〜に尽きる).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜であれ〜であれ / 〜なくして / 〜に尽きる)을 적용하세요.",
    "modelAnswerJa": "韓国語で育ち、成人してから日本語で文章を書くようになって十年余り、私はどちらの言語にも完全には収まり切らない自分に長らく戸惑っていた。 かつてはその揺れを未熟さの証と恥じていたが、今では二つの鏡を持つからこそ見えてくる世界の奥行きがあることに気づいた。 どちらか一方を選び取るのではなく、言葉と言葉のあわいに立ち止まって耳を澄ますこと――私が書き続ける理由はその豊かな往復に尽きる。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Having grown up in Korean and spent over ten years writing in Japanese as an adult, I long felt unsettled by a self that never quite fit completely inside either language. Once I felt ashamed of that oscillation as proof of imperfection, yet now I realize there is a depth to the world visible precisely because one holds two mirrors. Not choosing one over the other, but pausing in the threshold between languages to listen closely—my reason for continuing to write comes down entirely to that rich back-and-forth. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "한국어로 자라 성인이 된 뒤 일본어로 글을 쓰게 된 지 십여 년, 나는 어느 언어에도 온전히 다 담기지 않는 나 자신에게 오랫동안 당혹스러움을 느꼈다. 예전에는 그 흔들림을 미숙함의 증거라 부끄러워했지만, 이제는 두 개의 거울을 지니고 있기에 비로소 보이는 세계의 깊이가 있음을 깨달았다. 어느 한쪽을 택하는 것이 아니라 언어와 언어의 틈새에 멈춰 서서 귀 기울이는 일—내가 계속 글을 쓰는 이유는 바로 그 풍요로운 왕복에 있다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Living Between Two Languages Without Choosing One Over the Other\" in formal Japanese",
      "Integrates concrete textual evidence (From feeling ashamed of it as imperfection to valuing it as two mirrors revealing deeper dimensions of the world)",
      "Offers a nuanced C1 qualification/implication using 〜であれ〜であれ / 〜なくして / 〜に尽きる"
    ],
    "rubricKo": [
      "「어느 한쪽을 택하지 않고 두 언어 사이에서 살아가기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(미숙함의 증거로 부끄러워하던 태도에서, 두 개의 거울 덕분에 보이는 세계의 깊이를 소중히 여기는 태도로)를 적절히 인용·반영했다",
      "〜であれ〜であれ / 〜なくして / 〜に尽きる 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G418",
      "G419",
      "G420"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-c12-b24-21": {
    "id": "rprod-read-c12-b24-21",
    "readingId": "read-c12-b24-21",
    "revision": 1,
    "level": "C1.2",
    "unitId": "c12-u10",
    "genre": "essay",
    "taskKind": "evidence_response",
    "promptEn": "Write an evidence-grounded C1 Japanese response (2–3 sentences) to \"Epilogue: Reading Japanese as an Ongoing Conversation With Place and Time\": summarize the author’s thesis, cite the concrete evidence regarding \"We stand witness to unfamiliar mornings, craftwork, and human moments\", and evaluate one broader implication or qualification.",
    "promptKo": "「에필로그: 장소와 시간과 나누는 지속적 대화로서의 일본어 읽기」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「낯선 마을의 아침, 장인의 손끝, 누군가의 고요한 망설임에 함께 입회하게 된다」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.",
    "constraintsEn": "Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (〜に至るまで / 〜を経て / 〜てやまない).",
    "constraintsKo": "학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(〜に至るまで / 〜を経て / 〜てやまない)을 적용하세요.",
    "modelAnswerJa": "駅前の短い挨拶や道案内から始まった日本語の読解は、日々の往復を経て、いつしか社説の論証や随筆の余韻に至るまで手が届くようになる。 語学の到達点に「完了」という印はなく、高度な段階へ進むほど、言葉の奥にある未踏の細部に驚く機会が増えていく。 これまで培った読む力が、これからの人生で出会う数多の声や土地と対話し続ける確かな翼となることを願ってやまない。 こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。",
    "modelAnswerEn": "Reading Japanese—which began with brief greetings and directions outside a station—passes through daily practice until one day it reaches all the way to the reasoning of editorials and the resonance of literary essays. There is no stamp of “finished” at the summit of language study; the higher one climbs, the more opportunities arise to marvel at unexplored subtleties deep within words. We earnestly hope that the reading fluency you have cultivated becomes steadfast wings carrying you into lifelong dialogue with countless voices and places still ahead. While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.",
    "modelAnswerKo": "역 앞의 짧은 인사와 길 안내로 시작된 일본어 독해는 날마다의 왕복을 거쳐 어느덧 사설의 논증과 수필의 여운에까지 손이 닿게 된다. 어학의 도달점에는 ‘완료’라는 도장이 없으며, 높은 단계로 나아갈수록 언어 깊은 곳에 놓인 미답의 세부에 놀라는 기회가 오히려 늘어난다. 지금까지 길러 온 읽기의 힘이 앞으로의 삶에서 만나게 될 수많은 목소리와 땅과 끝없이 대화하는 든든한 날개가 되기를 간절히 바란다. 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.",
    "rubricEn": [
      "Accurately synthesizes the thesis of \"Epilogue: Reading Japanese as an Ongoing Conversation With Place and Time\" in formal Japanese",
      "Integrates concrete textual evidence (We stand witness to unfamiliar mornings, craftwork, and human moments)",
      "Offers a nuanced C1 qualification/implication using 〜に至るまで / 〜を経て / 〜てやまない"
    ],
    "rubricKo": [
      "「에필로그: 장소와 시간과 나누는 지속적 대화로서의 일본어 읽기」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다",
      "본문의 구체적 논거(낯선 마을의 아침, 장인의 손끝, 누군가의 고요한 망설임에 함께 입회하게 된다)를 적절히 인용·반영했다",
      "〜に至るまで / 〜を経て / 〜てやまない 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다"
    ],
    "grammarTargets": [
      "G418",
      "G419",
      "G420"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  }
};
