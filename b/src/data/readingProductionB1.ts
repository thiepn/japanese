import type { ReadingProductionPrompt } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Passage-Specific Reading Production Activities (B1.1, B1.2)
 * Count: 60 passages (100% grounded in passage content; zero title-only templates or mechanical slice fragments).
 */
export const READING_PRODUCTION_B1: Record<string, ReadingProductionPrompt> = {
  "read-b11-01": {
    "id": "rprod-read-b11-01",
    "readingId": "read-b11-01",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u03",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Rescheduling a Client Visit\" (Two colleagues coordinating a client visit during typhoon season.). Write a practical 2-sentence Japanese reply confirming the key point (A typhoon is approaching tomorrow afternoon) and stating your next step.",
    "promptKo": "「거래처 방문 일정 조정하기」(태풍철을 앞두고 거래처 방문 일정을 조율하는 두 동료.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(내일 오후부터 태풍이 다가오고 있어서)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ば / 〜なら / 〜そうだ (Hearsay) / 〜ようにする.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ば / 〜なら / 〜そうだ (Hearsay) / 〜ようにする 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。承知しました。相手に迷惑がかからないように、今すぐメールを送ります。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Understood. So as not to inconvenience them, I will send an email right away. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 알겠습니다. 상대에게 폐가 되지 않도록 지금 바로 메일을 보내겠습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Rescheduling a Client Visit\"",
      "Directly addresses the operational point (A typhoon is approaching tomorrow afternoon)",
      "States a concrete next step in consistent polite register (〜ば / 〜なら / 〜そうだ (Hearsay) / 〜ようにする)"
    ],
    "rubricKo": [
      "「거래처 방문 일정 조정하기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(내일 오후부터 태풍이 다가오고 있어서)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-02": {
    "id": "rprod-read-b11-02",
    "readingId": "read-b11-02",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u08",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Remote Work and Daily Rhythm\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Work and rest blur together at home, extending screen hours).",
    "promptKo": "「재택근무와 하루의 리듬」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(집에서는 일과 휴식의 경계가 모호해 밤늦게까지 화면을 보기 쉬워서)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜のに / 〜べきだ / 〜ようになる) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜のに / 〜べきだ / 〜ようになる)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "在宅勤務が広まり、満員電車に乗らずに仕事ができる人が増えた。 本文の要点は次の通りである。家では仕事と休みの区切りがつけにくく、つい夜遅くまで画面を見てしまうからだ。 その結果、健康を保つためには、朝の散歩など自分なりの切り替え習慣を作るべきだ。",
    "modelAnswerEn": "With remote work spreading, more people can work without riding packed commuter trains. The key point developed in the passage is clear: That is because it is hard to draw a boundary between work and rest at home, so one ends up staring at the screen late into the night. Consequently, To maintain one’s health, one ought to build a personal transition habit such as a morning walk.",
    "modelAnswerKo": "재택근무가 확산되면서 만원 전철을 타지 않고 일할 수 있는 사람이 늘었다. 본문의 핵심 근거는 다음과 같다. 집에서는 일과 휴식의 경계를 짓기 어려워 무심코 밤늦게까지 화면을 보게 되기 때문이다. 그 결과, 건강을 지키기 위해서는 아침 산책처럼 자신만의 전환 습관을 만들어야 한다.",
    "rubricEn": [
      "Identifies the central topic of \"Remote Work and Daily Rhythm\" accurately",
      "Connects the supporting detail (Work and rest blur together at home, extending screen hours) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜のに / 〜べきだ / 〜ようになる)"
    ],
    "rubricKo": [
      "「재택근무와 하루의 리듬」의 중심 주제를 정확히 포착했다",
      "구체적 근거(집에서는 일과 휴식의 경계가 모호해 밤늦게까지 화면을 보기 쉬워서)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜のに / 〜べきだ / 〜ようになる)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-03": {
    "id": "rprod-read-b11-03",
    "readingId": "read-b11-03",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u04",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Caught in an Evening Shower\" (A lively narrative practicing adversative passive and unexpected kindness.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「저녁 소나기를 만난 날」(피해 수동과 뜻밖의 친절을 생생하게 담은 수필.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 間接受身 (Adversative passive) / 〜てしまう / 〜てくれる.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 間接受身 (Adversative passive) / 〜てしまう / 〜てくれる 표현을 활용해 보세요.",
    "modelAnswerJa": "昨日の夕方、買い物の帰り道で急に強い雨に降られてしまいました。 今日は傘を返しがてら、部屋に飾る季節の花を買いに行くつもりです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Yesterday evening, on the way home from shopping, I got caught in a sudden heavy downpour. Today, while returning the umbrella, I plan to buy some seasonal flowers to display in my room. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "어제저녁 장을 보고 돌아오는 길에 갑자기 세찬 비를 맞고 말았습니다. 오늘은 우산을 돌려드릴 겸 방에 장식할 제철 꽃을 사러 갈 생각입니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Caught in an Evening Shower\" (The morning sky had been completely clear so they left it at home)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (間接受身 (Adversative passive) / 〜てしまう / 〜てくれる)"
    ],
    "rubricKo": [
      "「저녁 소나기를 만난 날」의 실제 사건과 핵심 세부(아침 하늘이 구름 한 점 없이 맑아서 집에 두고 나왔기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(間接受身 (Adversative passive) / 〜てしまう / 〜てくれる)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex01": {
    "id": "rprod-read-b11-ex01",
    "readingId": "read-b11-ex01",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u01",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Just Moved In: The First Week in Fukuoka\" (A new resident sharing early impressions of settling into Fukuoka.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「이사 직후: 후쿠오카에서의 첫 주」(후쿠오카에 막 정착한 새 주민의 초반 소감.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 〜たばかりだ / 〜ところだ / 〜ていく / 〜てくる.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 〜たばかりだ / 〜ところだ / 〜ていく / 〜てくる 표현을 활용해 보세요.",
    "modelAnswerJa": "先週福岡に引っ越してきたばかりで、まだ部屋の荷物を片付けているところです。 これから少しずつ地元の友達を増やしていきたいと思います。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "I just moved to Fukuoka last week, and I am still right in the middle of unpacking my room. From now on, I hope to gradually make more local friends. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "지난주에 후쿠오카로 막 이사 와서 아직 방 짐을 정리하고 있는 참입니다. 앞으로 조금씩 현지 친구들을 늘려 나가고 싶습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Just Moved In: The First Week in Fukuoka\" (Unpacking and tidying their room)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (〜たばかりだ / 〜ところだ / 〜ていく / 〜てくる)"
    ],
    "rubricKo": [
      "「이사 직후: 후쿠오카에서의 첫 주」의 실제 사건과 핵심 세부(방 짐을 풀고 정리하는 중이다)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(〜たばかりだ / 〜ところだ / 〜ていく / 〜てくる)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G126",
      "G127",
      "G128"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex02": {
    "id": "rprod-read-b11-ex02",
    "readingId": "read-b11-ex02",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u02",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Memories Triggered by Autumn Wind\" (A reflective short essay linking seasonal sensations to personal memory.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「가을바람이 불러온 기억」(계절의 감각과 개인의 추억을 잇는 잔잔한 단편 에세이.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 〜たびに / 〜うちに / 〜最中に.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 〜たびに / 〜うちに / 〜最中に 표현을 활용해 보세요.",
    "modelAnswerJa": "十月に入って涼しい風が吹くたびに、高校時代の文化祭を思い出す。 本番は少し台詞を間違えたが、終わった瞬間の拍手は今でも忘れられない。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Every time October arrives and a cool breeze blows, I remember my high school cultural festival. In the actual performance we missed a few lines, yet I still cannot forget the applause the moment it ended. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "10월이 되어 선선한 바람이 불 때마다 고등학교 시절의 문화제가 떠오른다. 본 무대에서는 대사를 조금 틀렸지만, 끝난 순간의 박수 소리는 지금도 잊을 수 없다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Memories Triggered by Autumn Wind\" (The lead actor was absent with a cold)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (〜たびに / 〜うちに / 〜最中に)"
    ],
    "rubricKo": [
      "「가을바람이 불러온 기억」의 실제 사건과 핵심 세부(주연 배우가 감기로 결석했다)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(〜たびに / 〜うちに / 〜最中に)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G130",
      "G131",
      "G132"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex03": {
    "id": "rprod-read-b11-ex03",
    "readingId": "read-b11-ex03",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u03",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Choosing the Right JR Rail Pass\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (When traveling mainly in one region like Kansai).",
    "promptKo": "「나에게 맞는 JR 레일패스 고르기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(간사이 지방처럼 한 지역을 중심으로 여행할 때)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜なら / 〜ば / 〜たら) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜なら / 〜ば / 〜たら)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "関西地方を中心に旅行するなら、全国版より地域限定パスのほうがずっとお得です。 本文の要点は次の通りである。特急に乗ると移動時間が半分になりますが、指定席は早めに取ったほうがいいです。 その結果、日程が決まったら、まず主要な移動区間の運賃を合計して比べてみてください。",
    "modelAnswerEn": "If you are traveling mainly around the Kansai region, a regional pass is far better value than a nationwide pass. The key point developed in the passage is clear: When you take the limited express, travel time is cut in half, though it is better to book reserved seats early. Consequently, Once your itinerary is decided, first try adding up and comparing the fares for your main legs.",
    "modelAnswerKo": "간사이 지방을 중심으로 여행한다면 전국판보다 지역 한정 패스가 훨씬 이득입니다. 본문의 핵심 근거는 다음과 같다. 특급열차를 타면 이동 시간이 절반으로 줄어들지만, 지정석은 일찍 잡는 편이 좋습니다. 그 결과, 일정이 정해지면 먼저 주요 이동 구간의 운임을 합산해 비교해 보세요.",
    "rubricEn": [
      "Identifies the central topic of \"Choosing the Right JR Rail Pass\" accurately",
      "Connects the supporting detail (When traveling mainly in one region like Kansai) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜なら / 〜ば / 〜たら)"
    ],
    "rubricKo": [
      "「나에게 맞는 JR 레일패스 고르기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(간사이 지방처럼 한 지역을 중심으로 여행할 때)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜なら / 〜ば / 〜たら)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G134",
      "G135",
      "G136",
      "G137"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex04": {
    "id": "rprod-read-b11-ex04",
    "readingId": "read-b11-ex04",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u04",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"A Rainy Commute Gone Wrong\" (A humorous personal story showcasing Japanese indirect (adversative) passive.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「우여곡절 비 오는 출근길」(일본어 간접(피해) 수동을 유쾌하게 담아낸 체험담.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 間接受身 (迷惑の受身) / 直接受身 / 〜てしまう.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 間接受身 (迷惑の受身) / 直接受身 / 〜てしまう 표현을 활용해 보세요.",
    "modelAnswerJa": "今朝は本当についていなかった。家を出て五分で急な土砂降りに降られてしまったのだ。 朝は最悪だったが、周りの優しさに救われた一日だった。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "I was truly unlucky this morning. Five minutes after leaving home, I got caught in a sudden downpour. The morning was awful, yet it turned into a day saved by the kindness of those around me. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "오늘 아침은 정말 운이 없었다. 집을 나선 지 5분 만에 갑작스러운 폭우를 맞아 버린 것이다. 아침은 최악이었지만 주변의 다정함에 구원받은 하루였다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"A Rainy Commute Gone Wrong\" (Got caught in heavy rain and had their foot stepped on in a packed train)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (間接受身 (迷惑の受身) / 直接受身 / 〜てしまう)"
    ],
    "rubricKo": [
      "「우여곡절 비 오는 출근길」의 실제 사건과 핵심 세부(갑작스러운 폭우를 맞고 만원 전철에서 발을 밟혔다)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(間接受身 (迷惑の受身) / 直接受身 / 〜てしまう)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G138",
      "G139",
      "G140"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex05": {
    "id": "rprod-read-b11-ex05",
    "readingId": "read-b11-ex05",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u06",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"An Intern’s First Presentation\" (A university student reflecting on causative and causative-passive experiences during an internship.). Write a practical 2-sentence Japanese reply confirming the key point (Verify the numerical figures repeatedly) and stating your next step.",
    "promptKo": "「인턴의 첫 발표 도전기」(인턴십 중 겪은 사역·사역수동 경험을 돌아보는 대학생의 글.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(수치 자료를 여러 번 반복해서 확인하기)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 使役形 (許可) / 使役受身形 (〜させられる) / 〜させていただく.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 使役形 (許可) / 使役受身形 (〜させられる) / 〜させていただく 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。最後に「とてもわかりやすい」と褒められて、仕事の面白さを実感しました。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. In the end I was praised as \"very easy to follow,\" and I truly felt how rewarding the work is. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 마지막에 \"아주 이해하기 쉽다\"는 칭찬을 듣고 일의 재미를 실감했습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"An Intern’s First Presentation\"",
      "Directly addresses the operational point (Verify the numerical figures repeatedly)",
      "States a concrete next step in consistent polite register (使役形 (許可) / 使役受身形 (〜させられる) / 〜させていただく)"
    ],
    "rubricKo": [
      "「인턴의 첫 발표 도전기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(수치 자료를 여러 번 반복해서 확인하기)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G142",
      "G145",
      "G146"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex06": {
    "id": "rprod-read-b11-ex06",
    "readingId": "read-b11-ex06",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u08",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Why Local Shopping Streets Are Reviving\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (So parents and children can stop by casually).",
    "promptKo": "「동네 상점가가 되살아나는 이유」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(부모와 아이가 부담 없이 들를 수 있도록)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜ために (volitional purpose) / 〜ように (non-volitional goal) / 〜のに (use)) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜ために (volitional purpose) / 〜ように (non-volitional goal) / 〜のに (use))을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "最近、地方の古い商店街を活性化させるために、若い店主たちが協力しています。 本文の要点は次の通りである。また、外国人観光客にも分かりやすいように、多言語の案内マップも配られています。 その結果、こうした工夫は、地域の魅力を次世代に伝えるのに大きな役割を果たしています。",
    "modelAnswerEn": "Recently, young shopkeepers have been collaborating in order to revitalize older regional shopping streets. The key point developed in the passage is clear: In addition, multilingual guide maps are distributed so that international visitors can navigate easily. Consequently, Such initiatives play a major role in passing local charm down to the next generation.",
    "modelAnswerKo": "최근 지방의 오래된 상점가를 활성화하기 위해 젊은 점주들이 협력하고 있습니다. 본문의 핵심 근거는 다음과 같다. 또한 외국인 관광객도 알기 쉽도록 다국어 안내 지도도 배포되고 있습니다. 그 결과, 이러한 노력은 지역의 매력을 다음 세대에 전하는 데 큰 역할을 하고 있습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Why Local Shopping Streets Are Reviving\" accurately",
      "Connects the supporting detail (So parents and children can stop by casually) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜ために (volitional purpose) / 〜ように (non-volitional goal) / 〜のに (use))"
    ],
    "rubricKo": [
      "「동네 상점가가 되살아나는 이유」의 중심 주제를 정확히 포착했다",
      "구체적 근거(부모와 아이가 부담 없이 들를 수 있도록)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜ために (volitional purpose) / 〜ように (non-volitional goal) / 〜のに (use))을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G154",
      "G155",
      "G156"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-ex07": {
    "id": "rprod-read-b11-ex07",
    "readingId": "read-b11-ex07",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u11",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Weather Watch: Looks Like Rain vs. Forecast Says Rain\" (Two hikers comparing direct visual evidence (〜そうだ / 〜ようだ) with hearsay (〜そうだ / 〜らしい).). Write a practical 2-sentence Japanese reply confirming the key point (That it would not rain until evening) and stating your next step.",
    "promptKo": "「날씨 살피기: 비가 올 것 같다 vs. 온다고 한다」(직접 관찰 양태(「〜そうだ / 〜ようだ」)와 전문(「〜そうだ / 〜らしい」)을 비교하는 두 등산객.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(저녁까지는 비가 내리지 않는다고 했다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 様態そうだ (appearance) / 伝聞そうだ (hearsay) / 〜らしい / 〜ようだ.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 様態そうだ (appearance) / 伝聞そうだ (hearsay) / 〜らしい / 〜ようだ 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。そうですね。本降りにならないうちに、早めに下山することにしましょう。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. You’re right. Before it starts pouring, let’s decide to head down early. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 그렇네요. 본격적으로 쏟아지기 전에 일찍 하산하기로 합시다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Weather Watch: Looks Like Rain vs. Forecast Says Rain\"",
      "Directly addresses the operational point (That it would not rain until evening)",
      "States a concrete next step in consistent polite register (様態そうだ (appearance) / 伝聞そうだ (hearsay) / 〜らしい / 〜ようだ)"
    ],
    "rubricKo": [
      "「날씨 살피기: 비가 올 것 같다 vs. 온다고 한다」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(저녁까지는 비가 내리지 않는다고 했다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G162",
      "G166",
      "G170"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-01": {
    "id": "rprod-read-b11-b24-01",
    "readingId": "read-b11-b24-01",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u01",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"An Unexpected Stop at a Country Station\" (A traveler’s account of getting off a local train by mistake and discovering a quiet seaside town.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「시골 간이역에서의 뜻밖의 하차」(완행열차에서 잘못 내린 덕에 고요한 바닷가 마을을 만난 여행기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 〜ているうちに / 〜たところ / 〜てみる.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 〜ているうちに / 〜たところ / 〜てみる 표현을 활용해 보세요.",
    "modelAnswerJa": "海沿いを走るローカル線で景色を眺めているうちに、降りるはずの駅を一つ乗り過ごしてしまいました。 窓から漁船が戻ってくるのを見ながら飲んだレモネードは、予定どおりの旅では味わえない特別な味がしました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "While gazing at the scenery on a local train running along the coast, I accidentally rode one station past my intended stop. The lemonade I drank while watching fishing boats return through the window had a special taste I never would have found on a strictly planned trip. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "해안가를 달리는 로컬선에서 풍경을 바라보는 사이에 내려야 할 역을 한 정거장 지나쳐 버렸습니다. 창밖으로 어선들이 돌아오는 모습을 보며 마신 레모네이드는 예정대로만 움직인 여행에서는 맛볼 수 없는 특별한 맛이 났습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"An Unexpected Stop at a Country Station\" (They missed their stop and had a forty-minute wait for the next return train)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (〜ているうちに / 〜たところ / 〜てみる)"
    ],
    "rubricKo": [
      "「시골 간이역에서의 뜻밖의 하차」의 실제 사건과 핵심 세부(내릴 역을 지나쳐 돌아가는 다음 열차를 40분 기다려야 했기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(〜ているうちに / 〜たところ / 〜てみる)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G126",
      "G127",
      "G128"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-02": {
    "id": "rprod-read-b11-b24-02",
    "readingId": "read-b11-b24-02",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u02",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"When the Cherry Trees Bloom Early\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Cherry blossoms being in full bloom during April entrance ceremonies).",
    "promptKo": "「벚꽃이 일찍 피는 봄」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(4월 입학식 때 벚꽃이 만개해 있는 풍경)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜うちに / 〜たびに / 〜ようになってきた) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜うちに / 〜たびに / 〜ようになってきた)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "日本では、四月の入学式といえば満開の桜というイメージが長く続いてきました。 本文の要点は次の通りである。開花予想が発表されるたびに、花見の予定や旅行の日程を前倒しする人も多くなっています。 その結果、季節の変化に合わせて、春の楽しみ方も少しずつ変わってきているのかもしれません。",
    "modelAnswerEn": "In Japan, the image of school entrance ceremonies in April paired with cherry blossoms in full bloom has lasted for a long time. The key point developed in the passage is clear: Whenever the bloom forecast is announced, many people move up their flower-viewing plans and travel dates. Consequently, Along with seasonal shifts, the ways people enjoy spring may also be gradually changing.",
    "modelAnswerKo": "일본에서는 4월 입학식 하면 만개한 벚꽃이라는 이미지가 오랫동안 이어져 왔습니다. 본문의 핵심 근거는 다음과 같다. 개화 예보가 발표될 때마다 꽃놀이 예정이나 여행 일정을 앞당기는 사람들도 많아지고 있습니다. 그 결과, 계절의 변화에 맞추어 봄을 즐기는 방식도 조금씩 달라지고 있는지도 모릅니다.",
    "rubricEn": [
      "Identifies the central topic of \"When the Cherry Trees Bloom Early\" accurately",
      "Connects the supporting detail (Cherry blossoms being in full bloom during April entrance ceremonies) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜うちに / 〜たびに / 〜ようになってきた)"
    ],
    "rubricKo": [
      "「벚꽃이 일찍 피는 봄」의 중심 주제를 정확히 포착했다",
      "구체적 근거(4월 입학식 때 벚꽃이 만개해 있는 풍경)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜うちに / 〜たびに / 〜ようになってきた)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G129",
      "G130",
      "G131"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-03": {
    "id": "rprod-read-b11-b24-03",
    "readingId": "read-b11-b24-03",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u03",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Choosing Between Express and Local Delivery\" (A customer at a shipping counter deciding how to send fragile pottery to Hokkaido.). Write a practical 2-sentence Japanese reply confirming the key point (Completing drop-off by 3:00 p.m. today) and stating your next step.",
    "promptKo": "「일반 택배와 특급 배송 고르기」(홋카이도로 깨지기 쉬운 도자기를 보내려 택배 창구에서 상담하는 손님.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(오늘 오후 3시까지 접수를 마쳐야 한다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ば / 〜なら / 〜たら.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ば / 〜なら / 〜たら 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。ぜひお願いします。届いたら相手にすぐ連絡できるように、追跡番号も控えておきます。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Please do. I will also jot down the tracking number so I can contact the recipient as soon as it arrives. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 꼭 부탁드립니다. 도착하면 상대방에게 바로 연락할 수 있도록 송장 번호도 적어 두겠습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Choosing Between Express and Local Delivery\"",
      "Directly addresses the operational point (Completing drop-off by 3:00 p.m. today)",
      "States a concrete next step in consistent polite register (〜ば / 〜なら / 〜たら)"
    ],
    "rubricKo": [
      "「일반 택배와 특급 배송 고르기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(오늘 오후 3시까지 접수를 마쳐야 한다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G133",
      "G134",
      "G135"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-04": {
    "id": "rprod-read-b11-b24-04",
    "readingId": "read-b11-b24-04",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u04",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"How Traditional Indigo Dyeing Is Preserved\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Its color settles into a richer, lovelier shade with washing).",
    "promptKo": "「전통 쪽염색이 이어지는 방식」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(빨수록 한층 깊고 아름다운 색으로 자리 잡는다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (受身形 (Passive) / 〜によって / 〜てきた) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(受身形 (Passive) / 〜によって / 〜てきた)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "徳島県を中心に育てられてきた藍は、江戸時代から庶民の着物や暖簾に広く使われてきました。 本文の要点は次の通りである。一時は化学染料に押されて職人が減りましたが、近年は若い世代によって新しいデザインも生み出されています。 その結果、体験工房も増え、海外からの旅行者にも深い青色の魅力が伝えられています。",
    "modelAnswerEn": "Indigo cultivated mainly in Tokushima Prefecture has been widely used for everyday kimono and shop curtains since the Edo period. The key point developed in the passage is clear: For a time artisans declined under pressure from synthetic dyes, yet in recent years new designs are being created by younger generations. Consequently, Hands-on workshops have also grown, conveying the allure of deep indigo blue to travelers from abroad as well.",
    "modelAnswerKo": "도쿠시마현을 중심으로 재배되어 온 쪽은 에도 시대부터 서민의 기모노와 노렌에 널리 쓰여 왔습니다. 본문의 핵심 근거는 다음과 같다. 한때는 화학 염료에 밀려 장인이 줄어들었지만 최근에는 젊은 세대에 의해 새로운 디자인도 탄생하고 있습니다. 그 결과, 체험 공방도 늘어나 해외 여행객들에게도 깊은 쪽빛의 매력이 전해지고 있습니다.",
    "rubricEn": [
      "Identifies the central topic of \"How Traditional Indigo Dyeing Is Preserved\" accurately",
      "Connects the supporting detail (Its color settles into a richer, lovelier shade with washing) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (受身形 (Passive) / 〜によって / 〜てきた)"
    ],
    "rubricKo": [
      "「전통 쪽염색이 이어지는 방식」의 중심 주제를 정확히 포착했다",
      "구체적 근거(빨수록 한층 깊고 아름다운 색으로 자리 잡는다)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(受身形 (Passive) / 〜によって / 〜てきた)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G138",
      "G139",
      "G140"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-05": {
    "id": "rprod-read-b11-b24-05",
    "readingId": "read-b11-b24-05",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u05",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Letting Children Plan a Weekend Meal\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (They willingly ate vegetables they usually disliked).",
    "promptKo": "「아이들에게 주말 식사를 맡겨 보기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(평소 싫어하던 채소도 스스로 잘 먹게 되었다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (使役形 (Causative) / 〜させてあげる / 〜ようにする) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(使役形 (Causative) / 〜させてあげる / 〜ようにする)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "忙しいと、つい親が全部料理を済ませてしまいがちですが、週末だけは子どもに献立を考えさせています。 本文の要点は次の通りである。自分で材料を選んで作ると、普段は苦手な野菜も進んで食べるようになりました。 その結果、失敗しても怒らずに「次はどうすればいいかな」と一緒に考えることで、自信も育つと感じています。",
    "modelAnswerEn": "When busy, parents tend to finish all the cooking themselves, yet on weekends alone I have my children plan the menu. The key point developed in the passage is clear: When they choose the ingredients and cook themselves, they even began willingly eating vegetables they usually dislike. Consequently, By not getting angry at mistakes and thinking together about \"what should we try next?\", I feel their confidence grows too.",
    "modelAnswerKo": "바쁘다 보면 부모가 요리를 전부 해 치우기 쉽지만, 주말만은 아이들에게 식단을 생각해 보게 합니다. 본문의 핵심 근거는 다음과 같다. 직접 재료를 골라 만들자 평소에는 싫어하던 채소도 스스로 잘 먹게 되었습니다. 그 결과, 실수해도 화내지 않고 \"다음엔 어떻게 하면 좋을까?\" 하고 함께 고민하면서 자신감도 자란다고 느낍니다.",
    "rubricEn": [
      "Identifies the central topic of \"Letting Children Plan a Weekend Meal\" accurately",
      "Connects the supporting detail (They willingly ate vegetables they usually disliked) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (使役形 (Causative) / 〜させてあげる / 〜ようにする)"
    ],
    "rubricKo": [
      "「아이들에게 주말 식사를 맡겨 보기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(평소 싫어하던 채소도 스스로 잘 먹게 되었다)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(使役形 (Causative) / 〜させてあげる / 〜ようにする)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G142",
      "G143",
      "G144"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-06": {
    "id": "rprod-read-b11-b24-06",
    "readingId": "read-b11-b24-06",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u05",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Email: Requesting Permission to Join a Workshop\" (An employee writing politely to a manager to request permission to attend an external seminar.). Write a practical 2-sentence Japanese reply confirming the key point (Finish routine tasks the day before and arrange urgent coverage with Hayashi) and stating your next step.",
    "promptKo": "「이메일: 외부 워크숍 참가 허가 요청」(외부 세미나 참석을 상사에게 정중히 허가 구하는 사원의 이메일.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(정례 업무는 전날까지 마치고 긴급 대응은 동료 하야시에게 인계해 둔다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (formal register). Incorporate 〜させていただけますか / 〜ため / 〜ておきます.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(formal)를 유지하고 〜させていただけますか / 〜ため / 〜ておきます 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。研修で学んだ内容は報告書にまとめ、翌週のチーム会議で共有する予定です。ご検討よろしくお願いいたします。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. I plan to summarize what I learn in a report and share it at the team meeting the following week. Thank you for your consideration. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 연수에서 배운 내용은 보고서로 정리해 다음 주 팀 회의에서 공유할 예정입니다. 검토 부탁드립니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Email: Requesting Permission to Join a Workshop\"",
      "Directly addresses the operational point (Finish routine tasks the day before and arrange urgent coverage with Hayashi)",
      "States a concrete next step in consistent formal register (〜させていただけますか / 〜ため / 〜ておきます)"
    ],
    "rubricKo": [
      "「이메일: 외부 워크숍 참가 허가 요청」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(정례 업무는 전날까지 마치고 긴급 대응은 동료 하야시에게 인계해 둔다)을 빠뜨리지 않고 반영했다",
      "formal 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G144",
      "G145",
      "G132"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-07": {
    "id": "rprod-read-b11-b24-07",
    "readingId": "read-b11-b24-07",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u06",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Looking Back on Club Practice Days\" (A university student reminiscing about tough high-school brass band rehearsals.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「동아리 합주 연습 시절을 돌아보며」(힘들었던 고교 취주악부 연습을 회상하는 대학생의 글.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 使役受身形 (Causative-Passive) / 〜おかげで / 〜てよかった.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 使役受身形 (Causative-Passive) / 〜おかげで / 〜てよかった 표현을 활용해 보세요.",
    "modelAnswerJa": "高校時代、私は吹奏楽部に入っていました。夏休みの練習は本当に厳しかったです。 今になってみると、あの経験のおかげで粘り強さが身につき、続けてよかったと心から思います。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "In high school, I belonged to the brass band club. Summer vacation practice was genuinely tough. Looking back now, thanks to that experience I gained perseverance, and I truly feel glad that I kept going. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "고등학교 시절 저는 취주악부에 들어가 있었습니다. 여름방학 연습은 정말 혹독했습니다. 지금 돌이켜 보면 그 경험 덕분에 끈기가 생겼고, 계속하길 잘했다고 진심으로 생각합니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Looking Back on Club Practice Days\" (Running around the schoolyard daily and repeating the same measure dozens of times)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (使役受身形 (Causative-Passive) / 〜おかげで / 〜てよかった)"
    ],
    "rubricKo": [
      "「동아리 합주 연습 시절을 돌아보며」의 실제 사건과 핵심 세부(매일 운동장을 뛰고 같은 마디를 수십 번씩 반복해 불기)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(使役受身形 (Causative-Passive) / 〜おかげで / 〜てよかった)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G146",
      "G147",
      "G148"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-08": {
    "id": "rprod-read-b11-b24-08",
    "readingId": "read-b11-b24-08",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u06",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"An Unexpected Wait at the Dentist\" (Two friends chatting at a cafe after one arrives slightly late from a dental appointment.). Write a practical 2-sentence Japanese reply confirming the key point (Nao was kept waiting forty minutes at the dentist despite having a reservation) and stating your next step.",
    "promptKo": "「치과에서 예상치 못한 대기 시간」(치과 진료 때문에 약간 늦은 친구와 카페에서 나누는 대화.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(예약했는데도 치과에서 40분이나 기다려야 했기 때문에)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (plain register). Incorporate 使役受身形 (待たされた) / 〜せいで / 〜てよかった.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(plain)를 유지하고 使役受身形 (待たされた) / 〜せいで / 〜てよかった 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。でも、虫歯が見つからなかったなら安心だね。早めに定期検診へ行ってよかったじゃない。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Still, if no cavities were found, that is a relief. Going early for a regular checkup was a good call. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 그래도 충치가 안 발견됐다면 안심이네. 일찍 정기 검진 다녀오길 잘했잖아. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"An Unexpected Wait at the Dentist\"",
      "Directly addresses the operational point (Nao was kept waiting forty minutes at the dentist despite having a reservation)",
      "States a concrete next step in consistent plain register (使役受身形 (待たされた) / 〜せいで / 〜てよかった)"
    ],
    "rubricKo": [
      "「치과에서 예상치 못한 대기 시간」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(예약했는데도 치과에서 40분이나 기다려야 했기 때문에)을 빠뜨리지 않고 반영했다",
      "plain 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G146",
      "G149",
      "G148"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-09": {
    "id": "rprod-read-b11-b24-09",
    "readingId": "read-b11-b24-09",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u02",
    "genre": "literary",
    "taskKind": "paraphrase",
    "promptEn": "Synthesize the core scene or insight of \"Before the Neighborhood Bookshop Closed\" (A bittersweet story about visiting a beloved family-run bookstore during its final week.) in 2–3 Japanese sentences, connecting the opening image with the closing realization (To express gratitude to the owner before the shop closed at the end of the month).",
    "promptKo": "「동네 서점이 문을 닫기 전에」(오래 사랑받던 가족 운영 서점의 마지막 주에 찾아간 잔잔한 이야기.)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(이달 말 폐점하기 전에 주인아저씨께 감사를 전하기 위해)이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent polite register and apply 〜うちに / 〜までに / 〜てきた.",
    "constraintsKo": "정중체를 일관되게 유지하고 〜うちに / 〜までに / 〜てきた 표현을 활용하세요.",
    "modelAnswerJa": "小学生のころから通っていた駅前の小さな書店が、今月いっぱいで閉店すると知りました。 さらに、棚には手書きの紹介カードがまだ残っていて、一枚読んでいるうちに昔の記憶がよみがえりました。 こうした描写が重なることで、結末の深い余韻へとつながっている。",
    "modelAnswerEn": "I learned that the little bookstore by the station, which I had visited since elementary school, will close at the end of this month. Furthermore, Handwritten recommendation cards still remained on the shelves, and as I read them one by one, old memories came flooding back. Through these layered observations, the passage builds toward its resonant closing realization.",
    "modelAnswerKo": "초등학생 때부터 다니던 역 앞의 작은 서점이 이달 말로 폐점한다는 소식을 들었습니다. 나아가 서가에는 손글씨 추천 카드가 아직 남아 있었고, 한 장씩 읽는 사이에 옛 기억이 되살아났습니다. 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.",
    "rubricEn": [
      "Links the opening premise of \"Before the Neighborhood Bookshop Closed\" with its closing insight",
      "Cites a concrete detail from the passage (To express gratitude to the owner before the shop closed at the end of the month)",
      "Uses cohesive B1.1 syntax and consistent register (〜うちに / 〜までに / 〜てきた)"
    ],
    "rubricKo": [
      "「동네 서점이 문을 닫기 전에」의 도입 정경과 결말의 통찰을 유기적으로 연결했다",
      "본문의 구체적 세부(이달 말 폐점하기 전에 주인아저씨께 감사를 전하기 위해)를 정확히 근거로 제시했다",
      "B1.1 수준의 응집력 있는 구문(〜うちに / 〜までに / 〜てきた)과 일관된 문체를 사용했다"
    ],
    "grammarTargets": [
      "G129",
      "G130",
      "G131"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-10": {
    "id": "rprod-read-b11-b24-10",
    "readingId": "read-b11-b24-10",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u03",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Should Every Town Add Bike Lanes?\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Riding on sidewalks endangers pedestrians, while narrow roadways risk collisions with cars).",
    "promptKo": "「모든 동네에 자전거 도로를 늘려야 할까?」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(인도로 달리면 보행자가 위험하고, 좁은 차도에서는 자동차와 접촉 위험이 있다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜ば〜ほど / 〜なら / 〜必要がある) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜ば〜ほど / 〜なら / 〜必要がある)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "健康や環境のために自転車を利用する人が増えるほど、道路の安全対策が大切になります。 本文の要点は次の通りである。専用レーンが整備されれば、子どもや高齢者でも安心して移動できるようになるでしょう。 その結果、すべての道を一度に変えるのは難しくても、通学路や駅前から優先的に進めていく必要があると思います。",
    "modelAnswerEn": "The more people use bicycles for health and the environment, the more important road safety measures become. The key point developed in the passage is clear: If dedicated lanes are built, even children and older residents will be able to travel with peace of mind. Consequently, Even if changing every street at once is difficult, I believe we need to move forward with priority on school routes and station areas.",
    "modelAnswerKo": "건강과 환경을 위해 자전거를 이용하는 사람이 늘어날수록 도로 안전 대책이 중요해집니다. 본문의 핵심 근거는 다음과 같다. 전용 도로가 정비된다면 어린이나 고령자도 안심하고 이동할 수 있게 될 것입니다. 그 결과, 모든 도로를 한꺼번에 바꾸기는 어렵더라도 통학로와 역 앞부터 우선적으로 추진해 나갈 필요가 있다고 생각합니다.",
    "rubricEn": [
      "Identifies the central topic of \"Should Every Town Add Bike Lanes?\" accurately",
      "Connects the supporting detail (Riding on sidewalks endangers pedestrians, while narrow roadways risk collisions with cars) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜ば〜ほど / 〜なら / 〜必要がある)"
    ],
    "rubricKo": [
      "「모든 동네에 자전거 도로를 늘려야 할까?」의 중심 주제를 정확히 포착했다",
      "구체적 근거(인도로 달리면 보행자가 위험하고, 좁은 차도에서는 자동차와 접촉 위험이 있다)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜ば〜ほど / 〜なら / 〜必要がある)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G133",
      "G135",
      "G136"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-11": {
    "id": "rprod-read-b11-b24-11",
    "readingId": "read-b11-b24-11",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u07",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Gratitude Note to a Host Family\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Eating Hokkaido home cooking and chatting around the dinner table).",
    "promptKo": "「홈스테이 가족에게 보내는 감사 편지」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(홋카이도 향토 요리를 먹으며 식탁에서 많은 이야기를 나눈 것)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜てくださる / 〜ていただく / 〜おかげで) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜てくださる / 〜ていただく / 〜おかげで)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "札幌の山本ご夫妻、お元気でいらっしゃいますか。先月は三週間、本当にお世話になりました。 本文の要点は次の通りである。私の日本語がうまく通じないときも、いつも笑顔で最後まで聞いていただいたおかげで、話す自信がつきました。 その結果、次は冬の雪まつりの季節に、またぜひお二人に会いに行きたいと思っています。どうぞお体を大切になさってください。",
    "modelAnswerEn": "Dear Mr. and Mrs. Yamamoto in Sapporo, how have you been? Thank you so much for taking care of me for three weeks last month. The key point developed in the passage is clear: Even when my Japanese did not come across smoothly, thanks to your always listening to the end with a smile, I gained confidence in speaking. Consequently, Next time, I hope to visit you both again during the winter Snow Festival season. Please take good care of your health.",
    "modelAnswerKo": "삿포로의 야마모토 부부님, 잘 지내고 계신가요? 지난달 3주 동안 정말 신세를 많이 졌습니다. 본문의 핵심 근거는 다음과 같다. 제 일본어가 잘 통하지 않을 때도 늘 미소로 끝까지 들어주신 덕분에 말하는 자신감이 생겼습니다. 그 결과, 다음에는 겨울 눈축제 계절에 꼭 두 분을 다시 뵈러 가고 싶습니다. 부디 건강 잘 챙기세요.",
    "rubricEn": [
      "Identifies the central topic of \"Gratitude Note to a Host Family\" accurately",
      "Connects the supporting detail (Eating Hokkaido home cooking and chatting around the dinner table) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜てくださる / 〜ていただく / 〜おかげで)"
    ],
    "rubricKo": [
      "「홈스테이 가족에게 보내는 감사 편지」의 중심 주제를 정확히 포착했다",
      "구체적 근거(홋카이도 향토 요리를 먹으며 식탁에서 많은 이야기를 나눈 것)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜てくださる / 〜ていただく / 〜おかげで)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G151",
      "G152",
      "G153"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-12": {
    "id": "rprod-read-b11-b24-12",
    "readingId": "read-b11-b24-12",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u07",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Borrowing Notes After Missing a Lecture\" (Two classmates catching up in the university lounge after one missed class due to a cold.). Write a practical 2-sentence Japanese reply confirming the key point (Aoi missed the economics lecture due to a cold) and stating your next step.",
    "promptKo": "「결석한 강의 필기 빌리기」(감기로 수업을 빠진 뒤 대학 라운지에서 필기를 빌리는 두 학우.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(감기 때문에 경제학 강의를 결석해서)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (plain register). Incorporate 〜てもらえる / 〜てくれてありがとう / 〜ておく.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(plain)를 유지하고 〜てもらえる / 〜てくれてありがとう / 〜ておく 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。締め切りが水曜日から金曜日に延びたって。体調が戻ってから落ち着いて書けば間に合うよ。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. They said the deadline moved from Wednesday to Friday. Once you feel better, you will have plenty of time to write it calmly. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 마감이 수요일에서 금요일로 미뤄졌대. 컨디션 돌아온 뒤에 차분히 써도 충분할 거야. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Borrowing Notes After Missing a Lecture\"",
      "Directly addresses the operational point (Aoi missed the economics lecture due to a cold)",
      "States a concrete next step in consistent plain register (〜てもらえる / 〜てくれてありがとう / 〜ておく)"
    ],
    "rubricKo": [
      "「결석한 강의 필기 빌리기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(감기 때문에 경제학 강의를 결석해서)을 빠뜨리지 않고 반영했다",
      "plain 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G151",
      "G154",
      "G132"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-13": {
    "id": "rprod-read-b11-b24-13",
    "readingId": "read-b11-b24-13",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u08",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Designing a Quiet Reading Corner at Home\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (So that you avoid unconsciously checking your phone while reading).",
    "promptKo": "「집 안에 조용한 독서 코너 만들기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(독서 중에 무심코 스마트폰을 들여다보지 않도록)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜ために / 〜ように / 〜ようにしている) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜ために / 〜ように / 〜ようにしている)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "毎日少しでも本を読む習慣をつけるために、部屋の一角に読書専用のスペースを作る人が増えています。 本文の要点は次の通りである。また、ついスマートフォンを見てしまわないように、充電場所を別の机に移しておくと効果的です。 その結果、広い書斎がなくても、椅子と灯りを整えるだけで、自然に本を開きたくなる環境がつくれます。",
    "modelAnswerEn": "In order to build a habit of reading even a little every day, more people are creating a dedicated reading spot in a corner of their room. The key point developed in the passage is clear: It is also effective to move your phone charger to another desk so that you do not end up checking your smartphone. Consequently, Even without a spacious study, simply arranging a chair and lighting creates an environment where you naturally want to open a book.",
    "modelAnswerKo": "매일 조금이라도 책을 읽는 습관을 들이기 위해 방 한쪽에 독서 전용 공간을 만드는 사람이 늘고 있습니다. 본문의 핵심 근거는 다음과 같다. 또한 무심코 스마트폰을 보지 않도록 충전 장소를 다른 책상으로 옮겨 두면 효과적입니다. 그 결과, 넓은 서재가 없어도 의자와 조명만 정돈하면 자연스럽게 책을 펼치고 싶어지는 환경을 만들 수 있습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Designing a Quiet Reading Corner at Home\" accurately",
      "Connects the supporting detail (So that you avoid unconsciously checking your phone while reading) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜ために / 〜ように / 〜ようにしている)"
    ],
    "rubricKo": [
      "「집 안에 조용한 독서 코너 만들기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(독서 중에 무심코 스마트폰을 들여다보지 않도록)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜ために / 〜ように / 〜ようにしている)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G156",
      "G157",
      "G158"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-14": {
    "id": "rprod-read-b11-b24-14",
    "readingId": "read-b11-b24-14",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u09",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Checking Expected Crowds Before Cherry Blossom Week\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Buses are easily delayed by traffic jams and cannot stay on schedule).",
    "promptKo": "「벚꽃 주간 혼잡 예보 미리 확인하기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(버스는 교통 정체로 지연되기 쉬워 시간표대로 운행할 수 없기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜はずだ / 〜はずがない / 〜でしょう) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜はずだ / 〜はずがない / 〜でしょう)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "今週末は桜が見頃を迎えるため、市内の人気スポットは午前十時ごろから大変混雑するはずです。 本文の要点は次の通りである。早朝の七時台であれば、まだ人出が少なく、静かに写真を撮れるはずです。 その結果、公式サイトでは三十分ごとに混雑状況を更新していますので、お出かけ前にぜひご確認ください。",
    "modelAnswerEn": "Because the cherry blossoms will reach peak bloom this weekend, popular spots around the city are expected to get very crowded from around 10:00 a.m. The key point developed in the passage is clear: In the 7:00 a.m. early morning hour, crowds should still be light and you should be able to take photos peacefully. Consequently, The official website updates crowd levels every thirty minutes, so please check before heading out.",
    "modelAnswerKo": "이번 주말은 벚꽃이 절정을 맞기 때문에 시내 인기 명소는 오전 10시경부터 크게 붐빌 것으로 예상됩니다. 본문의 핵심 근거는 다음과 같다. 이른 아침 7시 대라면 아직 인파가 적어 고요하게 사진을 찍을 수 있을 것입니다. 그 결과, 공식 사이트에서 30분마다 혼잡 현황을 업데이트하고 있으니 외출 전에 꼭 확인해 주세요.",
    "rubricEn": [
      "Identifies the central topic of \"Checking Expected Crowds Before Cherry Blossom Week\" accurately",
      "Connects the supporting detail (Buses are easily delayed by traffic jams and cannot stay on schedule) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜はずだ / 〜はずがない / 〜でしょう)"
    ],
    "rubricKo": [
      "「벚꽃 주간 혼잡 예보 미리 확인하기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(버스는 교통 정체로 지연되기 쉬워 시간표대로 운행할 수 없기 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜はずだ / 〜はずがない / 〜でしょう)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G160",
      "G161",
      "G162"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-15": {
    "id": "rprod-read-b11-b24-15",
    "readingId": "read-b11-b24-15",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u09",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Why the Parcel Still Has Not Arrived\" (A couple checking why an expected online order has not reached their apartment.). Write a practical 2-sentence Japanese reply confirming the key point (Inside the building’s delivery locker) and stating your next step.",
    "promptKo": "「택배가 아직 도착하지 않은 이유」(온라인 주문 택배가 왜 오지 않았는지 확인하는 부부.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(건물 현관의 무인 택배함)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (plain register). Incorporate 〜はずなのに / 〜かもしれない / 〜てみる.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(plain)를 유지하고 〜はずなのに / 〜かもしれない / 〜てみる 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。なんだ、勘違いだったんだね。紛失じゃなくて本当によかったよ。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Oh, it was just a mix-up! I am really glad it was not lost. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 뭐야, 착각이었구나. 분실된 게 아니라서 정말 다행이야. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Why the Parcel Still Has Not Arrived\"",
      "Directly addresses the operational point (Inside the building’s delivery locker)",
      "States a concrete next step in consistent plain register (〜はずなのに / 〜かもしれない / 〜てみる)"
    ],
    "rubricKo": [
      "「택배가 아직 도착하지 않은 이유」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(건물 현관의 무인 택배함)을 빠뜨리지 않고 반영했다",
      "plain 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G160",
      "G163",
      "G128"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-16": {
    "id": "rprod-read-b11-b24-16",
    "readingId": "read-b11-b24-16",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u10",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Local News: A Community Orchard Reopens\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (For renovation work).",
    "promptKo": "「지역 뉴스: 시민 과수원 재개장」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(개보수 공사 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜によると / 〜そうだ (Hearsay) / 〜ということだ) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜によると / 〜そうだ (Hearsay) / 〜ということだ)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "市の発表によると、改修工事のため休園していた市民果樹園が、来月十日に再開するそうだ。 本文の要点は次の通りである。管理組合の担当者は、「世代をこえて自然に親しめる場所にしたい」と語っている。 その結果、開園初日には地元農家による直売市も予定されており、多くの来場者が見込まれている。",
    "modelAnswerEn": "According to the city’s announcement, the municipal orchard, which had been closed for renovations, will reopen on the 10th of next month. The key point developed in the passage is clear: A representative of the management association says, \"We want to make it a place where all generations can connect with nature.\" Consequently, A farmers’ direct-sales market by local growers is also scheduled for opening day, and many visitors are anticipated.",
    "modelAnswerKo": "시의 발표에 따르면 보수 공사로 휴원 중이던 시민 과수원이 다음 달 10일에 재개장한다고 한다. 본문의 핵심 근거는 다음과 같다. 관리조합 담당자는 \"세대를 넘어 자연과 친해질 수 있는 공간으로 만들고 싶다\"고 밝혔다. 그 결과, 개장 첫날에는 지역 농가의 직거래 장터도 예정되어 있어 많은 방문객이 찾을 것으로 전망된다.",
    "rubricEn": [
      "Identifies the central topic of \"Local News: A Community Orchard Reopens\" accurately",
      "Connects the supporting detail (For renovation work) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜によると / 〜そうだ (Hearsay) / 〜ということだ)"
    ],
    "rubricKo": [
      "「지역 뉴스: 시민 과수원 재개장」의 중심 주제를 정확히 포착했다",
      "구체적 근거(개보수 공사 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜によると / 〜そうだ (Hearsay) / 〜ということだ)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G164",
      "G165",
      "G166"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-17": {
    "id": "rprod-read-b11-b24-17",
    "readingId": "read-b11-b24-17",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u10",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Relaying a Schedule Update to the Project Team\" (A team member posting a clear update in a shared company chat channel after speaking with a client.). Write a practical 2-sentence Japanese reply confirming the key point (It conflicted with their executive board meeting) and stating your next step.",
    "promptKo": "「프로젝트 팀에 일정 변경 공유하기」(거래처와 통화한 뒤 사내 공용 채널에 일정 변경을 공유하는 팀원.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(거래처 임원 회의와 일정이 겹쳤기 때문에)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜とのことです / 〜によると / 〜ようにしてください.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜とのことです / 〜によると / 〜ようにしてください 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。木曜日の参加が難しい方は、今日の五時までに私までお知らせください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. If anyone has difficulty attending on Thursday, please let me know by 5:00 p.m. today. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 목요일 참석이 어려운 분은 오늘 오후 5시까지 저에게 알려 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Relaying a Schedule Update to the Project Team\"",
      "Directly addresses the operational point (It conflicted with their executive board meeting)",
      "States a concrete next step in consistent polite register (〜とのことです / 〜によると / 〜ようにしてください)"
    ],
    "rubricKo": [
      "「프로젝트 팀에 일정 변경 공유하기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(거래처 임원 회의와 일정이 겹쳤기 때문에)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G165",
      "G166",
      "G167"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-18": {
    "id": "rprod-read-b11-b24-18",
    "readingId": "read-b11-b24-18",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u11",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"A New Cafe That Looks Quiet Inside\" (A neighborhood walk diary comparing sensory impressions (〜そうだ, 〜ようだ, 〜みたいだ, 〜らしい).), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「안이 조용해 보이는 새 카페」(감각적 인상 표현(「〜そうだ / 〜ようだ / 〜みたいだ / 〜らしい」)을 비교한 산책 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 〜そうだ (Appearance) / 〜ようだ / 〜らしい.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 〜そうだ (Appearance) / 〜ようだ / 〜らしい 표현을 활용해 보세요.",
    "modelAnswerJa": "川沿いの道を散歩していたら、木の扉が印象的な新しい喫茶店を見つけました。 近所の人の話では、ここの店主は以前京都で焙煎を学んでいたらしいです。次の休日もまた来ようと思います。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "While strolling along the riverside path, I came across a new coffee shop with a striking wooden door. From what neighbors say, the owner apparently studied coffee roasting in Kyoto before. I plan to come back next weekend too. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "강변 길을 산책하다가 나무 문이 인상적인 새 찻집을 발견했습니다. 이웃 사람 말로는 이곳 주인이 예전에 교토에서 로스팅을 배웠다고 합니다. 다음 휴일에도 또 오려고 합니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"A New Cafe That Looks Quiet Inside\" (Warm lighting and bookshelves visible through the window)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (〜そうだ (Appearance) / 〜ようだ / 〜らしい)"
    ],
    "rubricKo": [
      "「안이 조용해 보이는 새 카페」의 실제 사건과 핵심 세부(창문 너머로 보인 따뜻한 조명과 책장)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(〜そうだ (Appearance) / 〜ようだ / 〜らしい)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G168",
      "G169",
      "G170"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-19": {
    "id": "rprod-read-b11-b24-19",
    "readingId": "read-b11-b24-19",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u12",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Deciding to Change Careers After Five Years\" (A mid-career professional’s reflective blog post about choosing a new field.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「5년 차에 내린 이직 결심」(새로운 분야를 선택한 경력직 직장인의 회고 블로그.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.1 sentences using consistent polite style and patterns such as 〜ことにした / 〜ことにしている / 〜ようにしている.",
    "constraintsKo": "B1.1 수준에 맞는 연결 문장 2개로 작성하며 〜ことにした / 〜ことにしている / 〜ようにしている 표현을 활용해 보세요.",
    "modelAnswerJa": "大学を卒業してから五年間、事務の仕事をしてきましたが、この春、教育関係の会社へ転職することにしました。 新しい環境で覚えることは多いですが、自分で選んだ道なので、一歩ずつ前に進んでいきたいです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "For five years after graduating from university I worked in office administration, but this spring I decided to change jobs to an education company. There is much to learn in the new environment, yet because it is a path I chose myself, I want to move forward one step at a time. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "대학을 졸업한 뒤 5년간 사무직으로 일해 왔지만 올봄 교육 관련 회사로 이직하기로 했습니다. 새로운 환경에서 배울 것이 많지만 스스로 선택한 길이니 한 걸음씩 앞으로 나아가고 싶습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Deciding to Change Careers After Five Years\" (Leading new-hire training and discovering the joy of supporting others’ learning)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.1 connectors and consistent register (〜ことにした / 〜ことにしている / 〜ようにしている)"
    ],
    "rubricKo": [
      "「5년 차에 내린 이직 결심」의 실제 사건과 핵심 세부(신입사원 연수를 맡으며 남의 배움을 돕는 즐거움을 깨달은 것)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.1 연결 표현(〜ことにした / 〜ことにしている / 〜ようにしている)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G171",
      "G172",
      "G173"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b11-b24-20": {
    "id": "rprod-read-b11-b24-20",
    "readingId": "read-b11-b24-20",
    "revision": 1,
    "level": "B1.1",
    "unitId": "b11-u12",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Balancing Part-Time Work and University Study\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Part-time jobs are fine, provided shifts do not crowd out study and sleep).",
    "promptKo": "「아르바이트와 대학 학업의 균형」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(학업과 수면을 해치지 않는 범위라면 아르바이트 자체는 나쁘지 않다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.1 clauses (〜ことにする / 〜ようにする / 〜わけではない) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.1 핵심 구문(〜ことにする / 〜ようにする / 〜わけではない)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "大学生になると、社会経験を積むためにアルバイトを始める人が多くなります。 本文の要点は次の通りである。無理なく両立するためには、週に働く時間の上限をあらかじめ決めておくことが大切です。 その結果、試験期間前にはシフトを減らすようにするなど、自分の優先順位を意識して生活を組み立ててほしいと思います。",
    "modelAnswerEn": "Upon entering university, many students start part-time jobs to gain real-world experience. The key point developed in the passage is clear: To balance both without overdoing it, it is important to decide a weekly cap on work hours in advance. Consequently, Such as reducing shifts before exam periods, I hope students organize their lives with clear awareness of their priorities.",
    "modelAnswerKo": "대학생이 되면 사회 경험을 쌓기 위해 아르바이트를 시작하는 사람이 많아집니다. 본문의 핵심 근거는 다음과 같다. 무리 없이 양립하려면 일주일에 일할 시간의 상한선을 미리 정해 두는 것이 중요합니다. 그 결과, 시험 기간 전에는 근무를 줄이도록 하는 등 자신의 우선순위를 의식하며 생활을 설계하기 바랍니다.",
    "rubricEn": [
      "Identifies the central topic of \"Balancing Part-Time Work and University Study\" accurately",
      "Connects the supporting detail (Part-time jobs are fine, provided shifts do not crowd out study and sleep) to the passage’s outcome",
      "Uses B1.1 linking expressions cleanly (〜ことにする / 〜ようにする / 〜わけではない)"
    ],
    "rubricKo": [
      "「아르바이트와 대학 학업의 균형」의 중심 주제를 정확히 포착했다",
      "구체적 근거(학업과 수면을 해치지 않는 범위라면 아르바이트 자체는 나쁘지 않다)와 결론·결과를 논리적으로 연결했다",
      "B1.1 문법 연결 표현(〜ことにする / 〜ようにする / 〜わけではない)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G171",
      "G173",
      "G175"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-01": {
    "id": "rprod-read-b12-01",
    "readingId": "read-b12-01",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u04",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Business Email: Seminar Confirmation\" (A standard Japanese workplace email confirming venue preparation and attendance.). Write a practical 2-sentence Japanese reply confirming the key point (At 9:30 a.m.) and stating your next step.",
    "promptKo": "「비즈니스 이메일: 세미나 준비 확인」(행사장 준비 완료와 접수 시간을 안내하는 표준 직장 이메일.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(오전 9시 30분)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (keigo register). Incorporate 尊敬語・謙譲語 / 〜てある / 〜ことになっている.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(keigo)를 유지하고 尊敬語・謙譲語 / 〜てある / 〜ことになっている 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。ご不明な点がございましたら、私までお気軽にご連絡ください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Should you have any questions, please feel free to contact me. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 궁금하신 점이 있으시면 저에게 편하게 연락해 주십시오. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Business Email: Seminar Confirmation\"",
      "Directly addresses the operational point (At 9:30 a.m.)",
      "States a concrete next step in consistent keigo register (尊敬語・謙譲語 / 〜てある / 〜ことになっている)"
    ],
    "rubricKo": [
      "「비즈니스 이메일: 세미나 준비 확인」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(오전 9시 30분)을 빠뜨리지 않고 반영했다",
      "keigo 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-02": {
    "id": "rprod-read-b12-02",
    "readingId": "read-b12-02",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u06",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Small Independent Bookshops\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Thanks to serendipitous book discoveries that search cannot provide).",
    "promptKo": "「작은 독립 서점의 힘」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(검색으로는 찾을 수 없는 우연한 책과의 만남 덕분에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜わけではない / 〜おかげで / 〜てくる) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜わけではない / 〜おかげで / 〜てくる)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "インターネットで本がすぐ買える時代になったが、街の本屋がすべて消えたわけではない。 本文の要点は次の通りである。検索では見つからない偶然の出会いがあるおかげで、遠方から訪れる読者も少なくない。 その結果、本を売るだけでなく、人と人が語り合う場として新しい役割を担っているのだ。",
    "modelAnswerEn": "Although we live in an era where books can be bought instantly online, it is not the case that neighborhood bookshops have all disappeared. The key point developed in the passage is clear: Thanks to serendipitous encounters that cannot be found through search engines, quite a few readers visit from far away. Consequently, Beyond simply selling books, they are taking on a new role as spaces where people converse with one another.",
    "modelAnswerKo": "인터넷으로 책을 금방 살 수 있는 시대가 되었지만 동네 서점이 모두 사라진 것은 아니다. 본문의 핵심 근거는 다음과 같다. 검색으로는 찾을 수 없는 우연한 만남 덕분에 먼 곳에서 찾아오는 독자도 적지 않다. 그 결과, 책을 파는 데 그치지 않고 사람과 사람이 이야기를 나누는 공간으로서 새로운 역할을 맡고 있는 것이다.",
    "rubricEn": [
      "Identifies the central topic of \"Small Independent Bookshops\" accurately",
      "Connects the supporting detail (Thanks to serendipitous book discoveries that search cannot provide) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜わけではない / 〜おかげで / 〜てくる)"
    ],
    "rubricKo": [
      "「작은 독립 서점의 힘」의 중심 주제를 정확히 포착했다",
      "구체적 근거(검색으로는 찾을 수 없는 우연한 책과의 만남 덕분에)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜わけではない / 〜おかげで / 〜てくる)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-03": {
    "id": "rprod-read-b12-03",
    "readingId": "read-b12-03",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u01",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"After the Project Launch\" (A mentor and junior teammate reflect on resolving a bug before release.). Write a practical 2-sentence Japanese reply confirming the key point (It improved overall quality thanks to careful review) and stating your next step.",
    "promptKo": "「프로젝트 출시를 마친 뒤에」(출시 직전 오류를 해결한 뒤 서로 격려하는 선배와 후배.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(꼼꼼히 점검한 덕분에 전체 품질이 올라갔다고 본다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 自動詞・他動詞 / 〜おかげで / 〜せいで / 〜ていく.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 自動詞・他動詞 / 〜おかげで / 〜せいで / 〜ていく 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。ありがとうございます。この経験を活かして、これからも成長していきます。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Thank you. Putting this experience to use, I will continue growing from here on. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 감사합니다. 이번 경험을 살려 앞으로도 계속 성장하겠습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"After the Project Launch\"",
      "Directly addresses the operational point (It improved overall quality thanks to careful review)",
      "States a concrete next step in consistent polite register (自動詞・他動詞 / 〜おかげで / 〜せいで / 〜ていく)"
    ],
    "rubricKo": [
      "「프로젝트 출시를 마친 뒤에」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(꼼꼼히 점검한 덕분에 전체 품질이 올라갔다고 본다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex01": {
    "id": "rprod-read-b12-ex01",
    "readingId": "read-b12-ex01",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u02",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Before Opening the Community Cafe\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (The light in the back storeroom).",
    "promptKo": "「커뮤니티 카페 오픈 전 점검」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(안쪽 창고의 전등)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (自動詞+ている / 他動詞+てある / 〜たまま) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(自動詞+ている / 他動詞+てある / 〜たまま)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "朝八時に店へ着くと、すでに窓が開いていて、さわやかな風が入っていた。 本文の要点は次の通りである。ただ、奥の倉庫の電気がつけっぱなしになっていたので、あわてて消した。 その結果、準備がすべて整ったのを確認してから、入口の札を「営業中」に変えた。",
    "modelAnswerEn": "When I arrived at the shop at 8:00 AM, the windows were already open and a crisp breeze was flowing in. The key point developed in the passage is clear: However, the light in the back storeroom had been left on, so I hurried to turn it off. Consequently, After confirming every preparation was in place, I flipped the entrance sign to \"Open.\"",
    "modelAnswerKo": "아침 8시에 가게에 도착하니 이미 창문이 열려 있어 상쾌한 바람이 들어오고 있었다. 본문의 핵심 근거는 다음과 같다. 다만 안쪽 창고 불이 켜진 채로 방치되어 있어서 서둘러 껐다. 그 결과, 준비가 모두 갖추어진 것을 확인한 뒤 입구 팻말을 \"영업 중\"으로 바꿨다.",
    "rubricEn": [
      "Identifies the central topic of \"Before Opening the Community Cafe\" accurately",
      "Connects the supporting detail (The light in the back storeroom) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (自動詞+ている / 他動詞+てある / 〜たまま)"
    ],
    "rubricKo": [
      "「커뮤니티 카페 오픈 전 점검」의 중심 주제를 정확히 포착했다",
      "구체적 근거(안쪽 창고의 전등)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(自動詞+ている / 他動詞+てある / 〜たまま)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G176",
      "G180",
      "G181"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex02": {
    "id": "rprod-read-b12-ex02",
    "readingId": "read-b12-ex02",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u03",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"The Unfinished Letter\" (A quiet reflective story featuring aspectual compounds 〜かける, 〜切る, and regret 〜ばよかった.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「끝맺지 못한 편지」(복합동사 「〜かける / 〜切る」와 후회 「〜ばよかった」가 담긴 서정적 단편.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.2 sentences using consistent polite style and patterns such as 〜かける / 〜切る / 〜ばよかった.",
    "constraintsKo": "B1.2 수준에 맞는 연결 문장 2개로 작성하며 〜かける / 〜切る / 〜ばよかった 표현을 활용해 보세요.",
    "modelAnswerJa": "引っ越しの荷造りをしていたら、机の引き出しから三年前の書きかけの手紙が出てきた。 遅くなったが、新しい便箋を買って、近況と一緒に今度こそ送ることにした。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "While packing for my move, a half-written letter from three years ago turned up in my desk drawer. Though it is late, I decided to buy fresh stationery and finally send it along with an update on my life. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "이사 짐을 싸다가 책상 서랍에서 3년 전에 쓰다 만 편지가 나왔다. 늦었지만 새 편지지를 사서 근황과 함께 이번만큼은 꼭 보내기로 했다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"The Unfinished Letter\" (A half-written thank-you letter from three years ago)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.2 connectors and consistent register (〜かける / 〜切る / 〜ばよかった)"
    ],
    "rubricKo": [
      "「끝맺지 못한 편지」의 실제 사건과 핵심 세부(3년 전에 쓰다 만 감사 편지)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.2 연결 표현(〜かける / 〜切る / 〜ばよかった)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G184",
      "G185",
      "G186"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex03": {
    "id": "rprod-read-b12-ex03",
    "readingId": "read-b12-ex03",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u04",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Thanks to Our Neighborhood Volunteers\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Because visibility was poor).",
    "promptKo": "「동네 자원봉사자들 덕분에」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(시야가 좋지 않았기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜おかげで / 〜せいで / 〜わけだ) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜おかげで / 〜せいで / 〜わけだ)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "数年前まで、小学校前の交差点は見通しが悪いせいで、朝の登校時間がとても危険でした。 本文の要点は次の通りである。そのおかげで、この三年間は事故が一件も起きていません。 その結果、子供たちも自然にあいさつするようになったわけで、町全体がより温かい雰囲気になりました。",
    "modelAnswerEn": "Until a few years ago, because of poor visibility at the intersection in front of the elementary school, morning commute hours were very dangerous. The key point developed in the passage is clear: Thanks to that, not a single accident has occurred over the past three years. Consequently, Naturally, the children also started greeting everyone, giving the whole town a warmer atmosphere.",
    "modelAnswerKo": "몇 년 전까지만 해도 초등학교 앞 교차로는 시야가 나쁜 탓에 아침 등교 시간이 매우 위험했습니다. 본문의 핵심 근거는 다음과 같다. 그 덕분에 지난 3년간 사고가 단 한 건도 일어나지 않았습니다. 그 결과, 아이들도 자연스럽게 인사하게 된 셈이라 마을 전체가 한층 따뜻한 분위기가 되었습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Thanks to Our Neighborhood Volunteers\" accurately",
      "Connects the supporting detail (Because visibility was poor) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜おかげで / 〜せいで / 〜わけだ)"
    ],
    "rubricKo": [
      "「동네 자원봉사자들 덕분에」의 중심 주제를 정확히 포착했다",
      "구체적 근거(시야가 좋지 않았기 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜おかげで / 〜せいで / 〜わけだ)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G188",
      "G189",
      "G190"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex04": {
    "id": "rprod-read-b12-ex04",
    "readingId": "read-b12-ex04",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u06",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Cashless Payments: Convenience vs. Caution\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Harder to notice overspending and vulnerability during outages).",
    "promptKo": "「현금 없는 결제: 편리함과 주의점」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(과소비를 알아차리기 어렵고 정전·통신 장애 시 쓸 수 없다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜一方で / 〜にもかかわらず / 〜のに) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜一方で / 〜にもかかわらず / 〜のに)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "日本でもスマートフォンやカードによるキャッシュレス決済が急速に広まっている。 本文の要点は次の通りである。また、大変便利であるにもかかわらず、停電や通信障害の際には使えなくなることもある。 その結果、だからこそ、普段はキャッシュレスを活用しつつも、少額の現金は備えておくのが賢明だ。",
    "modelAnswerEn": "In Japan as well, cashless payment by smartphone and card is spreading rapidly. The key point developed in the passage is clear: Moreover, despite being extremely convenient, it can become unusable during power outages or network disruptions. Consequently, That is precisely why it is wise to keep a small amount of cash on hand even while using cashless options daily.",
    "modelAnswerKo": "일본에서도 스마트폰과 카드를 이용한 캐시리스 결제가 빠르게 확산되고 있다. 본문의 핵심 근거는 다음과 같다. 또한 매우 편리함에도 불구하고 정전이나 통신 장애 시에는 사용할 수 없게 되기도 한다. 그 결과, 그렇기에 평소에는 캐시리스를 활용하더라도 소액의 현금은 챙겨 두는 것이 현명하다.",
    "rubricEn": [
      "Identifies the central topic of \"Cashless Payments: Convenience vs. Caution\" accurately",
      "Connects the supporting detail (Harder to notice overspending and vulnerability during outages) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜一方で / 〜にもかかわらず / 〜のに)"
    ],
    "rubricKo": [
      "「현금 없는 결제: 편리함과 주의점」의 중심 주제를 정확히 포착했다",
      "구체적 근거(과소비를 알아차리기 어렵고 정전·통신 장애 시 쓸 수 없다)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜一方で / 〜にもかかわらず / 〜のに)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G196",
      "G197",
      "G198"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex05": {
    "id": "rprod-read-b12-ex05",
    "readingId": "read-b12-ex05",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u08",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Changing Work Styles & Remote Culture\" (An HR trend briefing showcasing 〜がちだ (negative tendency) and 〜つつある (ongoing shift).). Write a practical 2-sentence Japanese reply confirming the key point (Lack of exercise and fewer casual chats with coworkers) and stating your next step.",
    "promptKo": "「변화하는 근무 방식과 원격 문화」(「〜がちだ」(부정 경향)와 「〜つつある」(점진 변화)를 활용한 인사 동향 브리핑.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(운동 부족과 동료와의 소소한 잡담 감소)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (formal register). Incorporate 〜つつある / 〜がちだ / 〜ことになっている.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(formal)를 유지하고 〜つつある / 〜がちだ / 〜ことになっている 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。効率と対話のバランスを保ちながら、無理のない体制を探っていく必要がある。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. While maintaining a balance between efficiency and dialogue, we need to explore a sustainable arrangement. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 효율과 대화의 균형을 유지하면서 무리 없는 체제를 모색해 나갈 필요가 있다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Changing Work Styles & Remote Culture\"",
      "Directly addresses the operational point (Lack of exercise and fewer casual chats with coworkers)",
      "States a concrete next step in consistent formal register (〜つつある / 〜がちだ / 〜ことになっている)"
    ],
    "rubricKo": [
      "「변화하는 근무 방식과 원격 문화」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(운동 부족과 동료와의 소소한 잡담 감소)을 빠뜨리지 않고 반영했다",
      "formal 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G204",
      "G205",
      "G212"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex06": {
    "id": "rprod-read-b12-ex06",
    "readingId": "read-b12-ex06",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u09",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Email: Updating Project Guidelines\" (An internal team email contrasting 〜だけ, 〜しか〜ない, and 〜ばかり.). Write a practical 2-sentence Japanese reply confirming the key point (With only 30 minutes, it was spent solely on status checks) and stating your next step.",
    "promptKo": "「이메일: 프로젝트 회의 운영 방식 개편」(「〜だけ / 〜しか〜ない / 〜ばかり」를 대조한 사내 팀 이메일.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(30분밖에 안 되어서 진행 상황 확인만으로 끝나 버렸다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜だけ vs 〜しか〜ない / 〜ばかり / 〜ことになりました.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜だけ vs 〜しか〜ない / 〜ばかり / 〜ことになりました 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。ご不明な点がありましたら、いつでも私までご連絡ください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. If anything is unclear, please contact me anytime. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 궁금한 점이 있으시면 언제든 저에게 연락해 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Email: Updating Project Guidelines\"",
      "Directly addresses the operational point (With only 30 minutes, it was spent solely on status checks)",
      "States a concrete next step in consistent polite register (〜だけ vs 〜しか〜ない / 〜ばかり / 〜ことになりました)"
    ],
    "rubricKo": [
      "「이메일: 프로젝트 회의 운영 방식 개편」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(30분밖에 안 되어서 진행 상황 확인만으로 끝나 버렸다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G208",
      "G209",
      "G212"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-ex07": {
    "id": "rprod-read-b12-ex07",
    "readingId": "read-b12-ex07",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u11",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Debate: Should Libraries Stay Open Late?\" (Two city residents politely presenting differing viewpoints using 〜のではないか and 〜わりに.). Write a practical 2-sentence Japanese reply confirming the key point (Staffing and utility costs may be high relative to late-night turnout) and stating your next step.",
    "promptKo": "「토론: 도서관 야간 연장 개방이 필요할까?」(「〜のではないか」와 「〜わりに」로 서로 다른 의견을 정중히 나누는 두 시민.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(인건비와 광열비가 드는 것에 비해 심야 이용객이 적을 수 있다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜のではないか / 〜といっても / 〜わりに.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜のではないか / 〜といっても / 〜わりに 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。それなら予算も抑えられますし、実際の需要も確かめられていい案ですね。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. That way costs can be kept down and actual demand can be verified—that is a great idea. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 그렇다면 예산도 줄일 수 있고 실제 수요도 확인할 수 있어서 좋은 안이네요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Debate: Should Libraries Stay Open Late?\"",
      "Directly addresses the operational point (Staffing and utility costs may be high relative to late-night turnout)",
      "States a concrete next step in consistent polite register (〜のではないか / 〜といっても / 〜わりに)"
    ],
    "rubricKo": [
      "「토론: 도서관 야간 연장 개방이 필요할까?」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(인건비와 광열비가 드는 것에 비해 심야 이용객이 적을 수 있다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G216",
      "G217",
      "G218"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-01": {
    "id": "rprod-read-b12-b24-01",
    "readingId": "read-b12-b24-01",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u01",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"After the Typhoon Passed Over the Harbor\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (They had been removed ahead of time before the storm).",
    "promptKo": "「태풍이 항구를 지나간 다음 날 아침」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(태풍 전에 미리 떼어 놓았기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (自動詞・他動詞 / 〜てある / 〜ている（結果）) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(自動詞・他動詞 / 〜てある / 〜ている（結果）)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "昨夜の台風は予想以上に風が強く、今朝外へ出ると港の通りには小枝や葉がたくさん落ちていました。 本文の要点は次の通りである。午前七時ごろには近所の住民が集まり、詰まっていた排水溝の落ち葉を皆で片付けました。 その結果、昼前には雲が切れて青空が広がり、港に繋いである船の白い船体がまぶしく光っていました。",
    "modelAnswerEn": "Last night’s typhoon brought stronger winds than expected, and when I stepped outside this morning, twigs and leaves were scattered all along the harbor road. The key point developed in the passage is clear: Around seven in the morning, neighborhood residents gathered and together cleared the fallen leaves that had clogged the storm drains. Consequently, Before noon the clouds parted to reveal blue sky, and the white hulls of the boats moored in the harbor shone brightly.",
    "modelAnswerKo": "어젯밤 태풍은 예상보다 바람이 강해서 오늘 아침 밖에 나가 보니 항구 거리에는 잔가지와 나뭇잎이 잔뜩 떨어져 있었습니다. 본문의 핵심 근거는 다음과 같다. 오전 7시쯤에는 동네 주민들이 모여 막혀 있던 배수구의 낙엽을 다 함께 치웠습니다. 그 결과, 정오 전에는 구름이 걷히고 푸른 하늘이 펼쳐져, 항구에 매어 둔 배들의 흰 선체가 눈부시게 빛나고 있었습니다.",
    "rubricEn": [
      "Identifies the central topic of \"After the Typhoon Passed Over the Harbor\" accurately",
      "Connects the supporting detail (They had been removed ahead of time before the storm) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (自動詞・他動詞 / 〜てある / 〜ている（結果）)"
    ],
    "rubricKo": [
      "「태풍이 항구를 지나간 다음 날 아침」의 중심 주제를 정확히 포착했다",
      "구체적 근거(태풍 전에 미리 떼어 놓았기 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(自動詞・他動詞 / 〜てある / 〜ている（結果）)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G176",
      "G177",
      "G178"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-02": {
    "id": "rprod-read-b12-b24-02",
    "readingId": "read-b12-b24-02",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u01",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Checking the Stage Before Opening Night\" (A stage manager and lighting assistant reviewing final preparations in a small community theater.). Write a practical 2-sentence Japanese reply confirming the key point (An auxiliary lamp was flickering on and off) and stating your next step.",
    "promptKo": "「공연 개막 직전 무대 최종 점검」(지역 소극장에서 개막 준비를 최종 확인하는 무대 감독과 조명 담당.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(보조등 하나가 깜빡거리고 있었다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 自動詞・他動詞 / 〜ておく / 〜てある.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 自動詞・他動詞 / 〜ておく / 〜てある 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。ありがとう。暗転のときに客席の明かりが確実に落ちるか、最後にもう一度だけ試しましょう。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Thank you. Let’s test one last time whether the house lights dim reliably during the blackout cue. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 고마워요. 암전할 때 객석 조명이 확실히 꺼지는지 마지막으로 한 번만 더 시험해 봅시다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Checking the Stage Before Opening Night\"",
      "Directly addresses the operational point (An auxiliary lamp was flickering on and off)",
      "States a concrete next step in consistent polite register (自動詞・他動詞 / 〜ておく / 〜てある)"
    ],
    "rubricKo": [
      "「공연 개막 직전 무대 최종 점검」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(보조등 하나가 깜빡거리고 있었다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G176",
      "G178",
      "G179"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-03": {
    "id": "rprod-read-b12-b24-03",
    "readingId": "read-b12-b24-03",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u02",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Leaving the Old Mountain Hut Ready for Winter\" (A seasonal caretaker’s journal entry on closing a high-altitude trail hut in late October.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「겨울을 앞두고 옛 산장 문 닫기」(10월 말 고지대 등산로 산장을 월동 준비하며 적은 관리인의 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.2 sentences using consistent polite style and patterns such as 〜てある / 〜まま / 〜ておく.",
    "constraintsKo": "B1.2 수준에 맞는 연결 문장 2개로 작성하며 〜てある / 〜まま / 〜ておく 표현을 활용해 보세요.",
    "modelAnswerJa": "十月の下旬になり、山小屋の営業を終えて冬支度をする時期がやって来ました。 最後に屋根の雪止めを見上げてから山を下りましたが、来年の五月にまた無事な姿で再会できることを願っています。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Late October has arrived, bringing the season to close the mountain hut and prepare it for winter. I looked up at the roof snow guards one last time before descending, hoping to reunite with the hut intact again next May. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "10월 하순이 되어 산장 영업을 마치고 월동 준비를 할 시기가 찾아왔습니다. 마지막으로 지붕의 눈막이를 올려다보고 산을 내려왔는데, 내년 5월에 다시 무사한 모습으로 재회할 수 있기를 바랍니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Leaving the Old Mountain Hut Ready for Winter\" (To prevent the pipes from freezing and bursting during winter)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.2 connectors and consistent register (〜てある / 〜まま / 〜ておく)"
    ],
    "rubricKo": [
      "「겨울을 앞두고 옛 산장 문 닫기」의 실제 사건과 핵심 세부(겨울철 동파로 파이프가 터지는 것을 막기 위해)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.2 연결 표현(〜てある / 〜まま / 〜ておく)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G178",
      "G179",
      "G180"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-04": {
    "id": "rprod-read-b12-b24-04",
    "readingId": "read-b12-b24-04",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u03",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"An Urgent Correction to the Exhibition Catalog\" (A museum curator’s message to a print shop after spotting a date error right before binding.). Write a practical 2-sentence Japanese reply confirming the key point (The year of the artist’s first solo exhibition was listed as 1966 instead of 1968) and stating your next step.",
    "promptKo": "「전시 도록 긴급 정정 요청」(제본 직전 연도 오기를 발견해 인쇄소에 보낸 학예사의 긴급 메일.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(작가의 첫 개인전 개최 연도가 1968년이 아니라 1966년으로 적혀 있었다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (formal register). Incorporate 〜てしまう / 〜てしまった / 〜切る.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(formal)를 유지하고 〜てしまう / 〜てしまった / 〜切る 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。他のページは今すべて見直し切りましたので、現在の進行状況とお見積りをご連絡いただけますでしょうか。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. I have now thoroughly rechecked all remaining pages, so could you please let me know the current production status and cost estimate? After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 다른 페이지는 지금 전부 빠짐없이 다시 확인했으니, 현재 진행 상황과 견적을 연락해 주실 수 있을까요? 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"An Urgent Correction to the Exhibition Catalog\"",
      "Directly addresses the operational point (The year of the artist’s first solo exhibition was listed as 1966 instead of 1968)",
      "States a concrete next step in consistent formal register (〜てしまう / 〜てしまった / 〜切る)"
    ],
    "rubricKo": [
      "「전시 도록 긴급 정정 요청」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(작가의 첫 개인전 개최 연도가 1968년이 아니라 1966년으로 적혀 있었다)을 빠뜨리지 않고 반영했다",
      "formal 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G181",
      "G182",
      "G183"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-05": {
    "id": "rprod-read-b12-b24-05",
    "readingId": "read-b12-b24-05",
    "revision": 2,
    "level": "B1.2",
    "unitId": "b12-u03",
    "genre": "literary",
    "taskKind": "paraphrase",
    "promptEn": "Synthesize the core scene and insight of \"Finishing a Ten-Year Woodblock Series\" (a personal reflection by a woodblock printmaker completing her final print of twelve seasonal bridges) in 2–3 Japanese sentences, connecting her halfway setback (hurting her wrist and being unable to hold a carving knife for six months) with her closing realization.",
    "promptKo": "「10년에 걸친 목판화 연작을 마치며」(계절의 다리 12작품 연작을 완성한 판화가의 소회)의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 중도 위기(손목을 다쳐 반년간 조각도를 잡지 못했던 시기)와 결말부의 깨달음이 어떻게 이어지는지 설명하세요.",
    "constraintsEn": "Maintain consistent polite (です・ます) register and apply 〜切る / 〜抜く / 〜てしまう.",
    "constraintsKo": "정중체(です・ます)를 일관되게 유지하고 〜切る / 〜抜く / 〜てしまう 표현을 모두 자연스럽게 활용하세요.",
    "modelAnswerJa": "途中で手首を痛めてしまい、一時期は連作を諦めかけましたが、川辺で描きためた下絵を見返すうちに最後まで彫り抜こうと心を決めました。十年かけて十二枚すべてを刷り切った今、達成感と少しの寂しさを抱きつつも、次の風景を彫りたい思いが湧いてきています。",
    "modelAnswerEn": "I injured my wrist midway and nearly gave up on the series for a time, yet looking back through the sketches I had gathered by the river, I resolved to carve it through to the very end. Now that I have finished printing all twelve works over ten years, I feel both accomplishment and a touch of wistfulness—yet already another scene I want to carve comes to mind.",
    "modelAnswerKo": "도중에 손목을 다치고 말아 한때는 연작을 포기할 뻔했지만, 강변에서 모아 둔 밑그림을 다시 들여다보며 끝까지 파내겠다고 마음을 굳혔습니다. 10년에 걸쳐 열두 장을 모두 찍어 마친 지금, 성취감과 약간의 아쉬움을 느끼면서도 벌써 다음에 새기고 싶은 풍경이 떠오르고 있습니다.",
    "rubricEn": [
      "Connects the printmaker’s mid-project wrist injury setback with completing the ten-year woodblock series",
      "Captures the closing bittersweet accomplishment and quiet readiness for the next work",
      "Maintains consistent polite register (です・ます) while applying 〜てしまう, 〜抜く, and 〜切る"
    ],
    "rubricKo": [
      "중도의 손목 부상 위기와 10년 목판화 연작 완성을 유기적으로 연결했다",
      "결말부의 성취감과 아쉬움, 다음 작품을 향한 마음을 정확히 담아냈다",
      "정중체(です・ます)를 일관되게 유지하며 〜てしまう, 〜抜く, 〜切る 구문을 자연스럽게 활용했다"
    ],
    "grammarTargets": [
      "G182",
      "G183",
      "G184"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-06": {
    "id": "rprod-read-b12-b24-06",
    "readingId": "read-b12-b24-06",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u04",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Reading Clues in a Neighborhood Bakery’s Revival\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (The owner’s grandchild who trained at a city hotel).",
    "promptKo": "「동네 빵집 부활의 단서 읽기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(도시 호텔에서 수련하고 돌아온 주인의 손자(손녀))가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜ようだ / 〜らしい / 〜みたいだ) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜ようだ / 〜らしい / 〜みたいだ)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "駅から歩いて十分ほどの路地にある老舗のパン屋に、先月から朝早く行列ができるようになりました。 本文の要点は次の通りである。店の前を通ると以前より香ばしい小麦の匂いが広がっており、生地の発酵方法を変えたようです。 その結果、午前十時には売り切れる日も増えているようなので、次の休日は早起きして訪ねてみるつもりです。",
    "modelAnswerEn": "Since last month, early morning lines have begun forming at a long-established bakery tucked in a backstreet about ten minutes on foot from the station. The key point developed in the passage is clear: Passing in front of the shop, a richer aroma of toasted wheat wafts out than before, suggesting they changed how they ferment the dough. Consequently, It appears there are more days when they sell out by ten in the morning, so I plan to wake up early and visit on my next day off.",
    "modelAnswerKo": "역에서 걸어서 10분 정도 거리의 골목에 있는 오래된 빵집에 지난달부터 이른 아침 줄이 서기 시작했습니다. 본문의 핵심 근거는 다음과 같다. 가게 앞을 지나가면 예전보다 구수한 밀 향이 퍼져 나와, 반죽 발효 방식을 바꾼 것 같습니다. 그 결과, 오전 10시면 다 팔리는 날도 늘고 있는 것 같아서, 다음 휴일에는 일찍 일어나 들러 볼 생각입니다.",
    "rubricEn": [
      "Identifies the central topic of \"Reading Clues in a Neighborhood Bakery’s Revival\" accurately",
      "Connects the supporting detail (The owner’s grandchild who trained at a city hotel) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜ようだ / 〜らしい / 〜みたいだ)"
    ],
    "rubricKo": [
      "「동네 빵집 부활의 단서 읽기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(도시 호텔에서 수련하고 돌아온 주인의 손자(손녀))와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜ようだ / 〜らしい / 〜みたいだ)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G185",
      "G186",
      "G187"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-07": {
    "id": "rprod-read-b12-b24-07",
    "readingId": "read-b12-b24-07",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u04",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Forecasting Cherry Blossom Peak from Old Weather Logs\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (That warm early-spring weather alone triggers blooming without winter chill).",
    "promptKo": "「옛 기상 기록으로 보는 벚꽃 개화 예측」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(겨울 추위 없이 초봄이 따뜻하기만 하면 바로 꽃이 핀다는 생각)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜そうだ（様態） / 〜ようだ / 〜に違いない) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜そうだ（様態） / 〜ようだ / 〜に違いない)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "日本の桜の開花時期は、過去五十年の気象記録を比べると全国的に早まっているようだ。 本文の要点は次の通りである。花芽は秋から休眠に入り、一定期間の低温を経験して初めて目覚める仕組みになっているのである。 その結果、古い日記や観測記録を丁寧に読み解けば、気候変動が身近な季節感に与える影響がより鮮明に見えてくる。",
    "modelAnswerEn": "Comparing weather records over the past fifty years, cherry blossom blooming times in Japan appear to be shifting earlier nationwide. The key point developed in the passage is clear: Flower buds enter dormancy in autumn and are structured to awaken only after experiencing a certain period of low temperatures. Consequently, By carefully reading old diaries and observation logs, the impact of climate shifts on our everyday sense of the seasons comes into sharper focus.",
    "modelAnswerKo": "일본의 벚꽃 개화 시기는 과거 50년의 기상 기록을 비교해 보면 전국적으로 빨라지고 있는 것 같다. 본문의 핵심 근거는 다음과 같다. 꽃눈은 가을부터 휴면에 들어가 일정 기간의 저온을 겪어야 비로소 깨어나는 구조로 되어 있는 것이다. 그 결과, 오래된 일기와 관측 기록을 꼼꼼히 읽어 내면 기후 변화가 친숙한 계절감에 미치는 영향이 더욱 선명하게 드러난다.",
    "rubricEn": [
      "Identifies the central topic of \"Forecasting Cherry Blossom Peak from Old Weather Logs\" accurately",
      "Connects the supporting detail (That warm early-spring weather alone triggers blooming without winter chill) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜そうだ（様態） / 〜ようだ / 〜に違いない)"
    ],
    "rubricKo": [
      "「옛 기상 기록으로 보는 벚꽃 개화 예측」의 중심 주제를 정확히 포착했다",
      "구체적 근거(겨울 추위 없이 초봄이 따뜻하기만 하면 바로 꽃이 핀다는 생각)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜そうだ（様態） / 〜ようだ / 〜に違いない)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G185",
      "G188",
      "G189"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-08": {
    "id": "rprod-read-b12-b24-08",
    "readingId": "read-b12-b24-08",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u05",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Passing Along Notice of the Ferry Schedule Change\" (A guesthouse host on a small island relaying updated harbor notices to two travelers over breakfast.). Write a practical 2-sentence Japanese reply confirming the key point (Because of high waves) and stating your next step.",
    "promptKo": "「여객선 운항 변경 소식 전하기」(작은 섬 민박집 주인이 아침 식사 자리에서 여행객에게 항구 공지를 전해 주는 장면.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(파도가 높아서)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜そうだ（伝聞） / 〜とのことだ / 〜という話だ.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜そうだ（伝聞） / 〜とのことだ / 〜という話だ 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。荷物は十二時に港まで車でお届けしますね。海の風が冷たくなっているそうですから、上着も忘れずにお持ちください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. I will drive your luggage to the port at noon. I hear the sea breeze has turned chilly, so please don’t forget to take a jacket. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 짐은 12시에 항구까지 차로 가져다 드릴게요. 바닷바람이 차가워졌다고 하니 겉옷도 잊지 말고 챙겨 가세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Passing Along Notice of the Ferry Schedule Change\"",
      "Directly addresses the operational point (Because of high waves)",
      "States a concrete next step in consistent polite register (〜そうだ（伝聞） / 〜とのことだ / 〜という話だ)"
    ],
    "rubricKo": [
      "「여객선 운항 변경 소식 전하기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(파도가 높아서)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G190",
      "G191",
      "G192"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-09": {
    "id": "rprod-read-b12-b24-09",
    "readingId": "read-b12-b24-09",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u05",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Hearing About an Old Classmate’s Ceramic Studio\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (From a postcard sent by Kenta).",
    "promptKo": "「옛 동기의 도예 공방 소식」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(켄타가 보낸 엽서를 통해)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜そうだ（伝聞） / 〜ということだ / 〜らしい) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜そうだ（伝聞） / 〜ということだ / 〜らしい)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "美咲さん、お元気ですか。涼しい風が吹くようになり、ずいぶん過ごしやすくなりましたね。 本文の要点は次の通りである。古い納屋を仲間と半年かけて改装したそうで、庭には小さな薪窯も作ったそうです。 その結果、もし予定が合えば、美咲さんも一緒に電車で応援に行きませんか。お返事を待っています。",
    "modelAnswerEn": "Dear Misaki, how have you been? Cool breezes have started blowing, making the weather much more comfortable. The key point developed in the passage is clear: He says he spent half a year renovating an old barn with friends and even built a small wood-fired kiln in the yard. Consequently, If your schedule works out, Misaki, would you like to take the train together to go cheer him on? I look forward to your reply.",
    "modelAnswerKo": "미사키 씨, 잘 지내고 계신가요? 선선한 바람이 불기 시작해서 훨씬 지내기 좋아졌네요. 본문의 핵심 근거는 다음과 같다. 오래된 헛간을 동료들과 반년에 걸쳐 개조했다고 하며, 마당에는 작은 장작 가마도 만들었다고 합니다. 그 결과, 혹시 일정이 맞으면 미사키 씨도 함께 기차를 타고 응원하러 가지 않으실래요? 답장 기다리겠습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Hearing About an Old Classmate’s Ceramic Studio\" accurately",
      "Connects the supporting detail (From a postcard sent by Kenta) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜そうだ（伝聞） / 〜ということだ / 〜らしい)"
    ],
    "rubricKo": [
      "「옛 동기의 도예 공방 소식」의 중심 주제를 정확히 포착했다",
      "구체적 근거(켄타가 보낸 엽서를 통해)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜そうだ（伝聞） / 〜ということだ / 〜らしい)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G190",
      "G192",
      "G193"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-10": {
    "id": "rprod-read-b12-b24-10",
    "readingId": "read-b12-b24-10",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u06",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Keeping a Quiet Jazz Coffeehouse Alive\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Because they seek quiet time to listen to warm vinyl sound).",
    "promptKo": "「조용한 재즈 찻집을 지켜 내기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(따뜻한 LP 음향과 조용히 마주하는 시간을 원하기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜のに / 〜にもかかわらず / 〜ものの) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜のに / 〜にもかかわらず / 〜ものの)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "スマートフォン一つで世界中の音楽が聴ける時代にもかかわらず、駅裏の古いジャズ喫茶には毎晩常連客が足を運ぶ。 本文の要点は次の通りである。近くに安いチェーン店が何軒もできたのに、若手の会社員や学生までがこの店を選ぶのは、静かに音と向き合える時間を求めているからだろう。 その結果、効率や便利さだけでは測れない空間の価値が、この小さな喫茶店の灯りには確かに宿っている。",
    "modelAnswerEn": "Even in an era when music from around the world can be played on a single smartphone, regular patrons visit the old jazz coffeehouse behind the station every evening. The key point developed in the passage is clear: Even though several inexpensive chain cafés have opened nearby, young office workers and students still choose this shop, likely seeking time to listen quietly to music. Consequently, A value of place that cannot be measured by efficiency or convenience alone surely resides in the warm light of this small coffeehouse.",
    "modelAnswerKo": "스마트폰 하나로 전 세계의 음악을 들을 수 있는 시대임에도 불구하고, 역 뒤편의 오래된 재즈 카페에는 매일 밤 단골손님들이 발걸음을 옮긴다. 본문의 핵심 근거는 다음과 같다. 근처에 저렴한 체인점이 여러 곳 생겼는데도 젊은 직장인과 학생들까지 이 가게를 찾는 것은 조용히 음악과 마주할 수 있는 시간을 원하기 때문일 것이다. 그 결과, 효율이나 편리함만으로는 가늠할 수 없는 공간의 가치가 이 작은 찻집의 불빛 속에 분명히 깃들어 있다.",
    "rubricEn": [
      "Identifies the central topic of \"Keeping a Quiet Jazz Coffeehouse Alive\" accurately",
      "Connects the supporting detail (Because they seek quiet time to listen to warm vinyl sound) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜のに / 〜にもかかわらず / 〜ものの)"
    ],
    "rubricKo": [
      "「조용한 재즈 찻집을 지켜 내기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(따뜻한 LP 음향과 조용히 마주하는 시간을 원하기 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜のに / 〜にもかかわらず / 〜ものの)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G194",
      "G195",
      "G196"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-11": {
    "id": "rprod-read-b12-b24-11",
    "readingId": "read-b12-b24-11",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u06",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Weighing a Move to a Regional Branch\" (Two colleagues discussing the pros and cons of transferring to a regional office over lunch.). Write a practical 2-sentence Japanese reply confirming the key point (Having fewer opportunities to see family and friends in Tokyo) and stating your next step.",
    "promptKo": "「지방 지사 발령을 놓고 고민하기」(점심시간에 지방 지사 전근의 장단점을 상의하는 두 동료.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(도쿄에 있는 가족·친구와 만날 기회가 줄어든다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜一方で / 〜ものの / 〜反面.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜一方で / 〜ものの / 〜反面 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。そのお話を聞いて少し背中を押されました。来週の面談までに家族ともう一度話し合ってみます。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Hearing your experience gives me a gentle push. I will talk it over once more with my family before next week’s interview. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 그 말씀을 들으니 조금 용기가 나네요. 다음 주 면담 전까지 가족과 한 번 더 의논해 보겠습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Weighing a Move to a Regional Branch\"",
      "Directly addresses the operational point (Having fewer opportunities to see family and friends in Tokyo)",
      "States a concrete next step in consistent polite register (〜一方で / 〜ものの / 〜反面)"
    ],
    "rubricKo": [
      "「지방 지사 발령을 놓고 고민하기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(도쿄에 있는 가족·친구와 만날 기회가 줄어든다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G196",
      "G197",
      "G198"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-12": {
    "id": "rprod-read-b12-b24-12",
    "readingId": "read-b12-b24-12",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u07",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Why Writing Notes by Hand Aids Memory\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Because inability to copy verbatim forces the learner to select and paraphrase key ideas).",
    "promptKo": "「손으로 필기하면 기억에 잘 남는 이유」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(말을 한 글자도 빠짐없이 받아 적을 수 없어 자연스럽게 핵심을 고르고 바꿔 쓰게 되기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜こと（名詞化） / 〜の（名詞化） / 〜というのは〜ことだ) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜こと（名詞化） / 〜の（名詞化） / 〜というのは〜ことだ)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "講義の内容をパソコンで素早く入力するのは便利だが、後から見返すと中身を覚えていないことが少なくない。 本文の要点は次の通りである。理解が深まるというのは、受け取った情報を自分の言葉で組み立て直すことにほかならない。 その結果、記録の検索にはデジタルを活かしつつ、思考を整理する段階では紙とペンを使うのが効果的な学習法だろう。",
    "modelAnswerEn": "Typing lecture content quickly on a laptop is convenient, yet when reviewing later, it is not uncommon to find that you do not remember the substance. The key point developed in the passage is clear: Deepening comprehension means nothing less than reconstructing the information you receive in your own words. Consequently, Using digital tools for searchable archives while relying on paper and pen to organize your thinking is likely an effective study method.",
    "modelAnswerKo": "강의 내용을 컴퓨터로 빠르게 입력하는 것은 편리하지만, 나중에 다시 보면 내용을 기억하지 못하는 경우가 적지 않다. 본문의 핵심 근거는 다음과 같다. 이해가 깊어진다는 것은 받아들인 정보를 자신의 말로 다시 짜 맞추는 것에 다름없다. 그 결과, 기록 검색에는 디지털을 활용하면서도 생각을 정리하는 단계에서는 종이와 펜을 쓰는 것이 효과적인 학습법일 것이다.",
    "rubricEn": [
      "Identifies the central topic of \"Why Writing Notes by Hand Aids Memory\" accurately",
      "Connects the supporting detail (Because inability to copy verbatim forces the learner to select and paraphrase key ideas) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜こと（名詞化） / 〜の（名詞化） / 〜というのは〜ことだ)"
    ],
    "rubricKo": [
      "「손으로 필기하면 기억에 잘 남는 이유」의 중심 주제를 정확히 포착했다",
      "구체적 근거(말을 한 글자도 빠짐없이 받아 적을 수 없어 자연스럽게 핵심을 고르고 바꿔 쓰게 되기 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜こと（名詞化） / 〜の（名詞化） / 〜というのは〜ことだ)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G199",
      "G200",
      "G201"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-13": {
    "id": "rprod-read-b12-b24-13",
    "readingId": "read-b12-b24-13",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u07",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Listening Carefully in a Neighborhood Council\" (A resident’s reflection after chairing a monthly neighborhood association meeting on recycling collection.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「반상회 회의에서 귀 기울여 듣기」(재활용 수거 장소를 논의한 월례 주민회의를 진행한 주민의 소감.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.2 sentences using consistent polite style and patterns such as 〜こと / 〜のは〜からだ / 〜といっても.",
    "constraintsKo": "B1.2 수준에 맞는 연결 문장 2개로 작성하며 〜こと / 〜のは〜からだ / 〜といっても 표현을 활용해 보세요.",
    "modelAnswerJa": "今年度から町内会の役員を引き受け、資源ごみの回収場所を見直す話し合いの進行を務めました。 最終的には回収場所を二か所に分けて三か月試すことになり、対話を諦めない大切さを実感しました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Taking on a neighborhood association officer role this year, I chaired a discussion on revising our recycling collection site. In the end we decided to split collection into two sites for a three-month trial, and I felt firsthand the importance of not giving up on dialogue. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "올해부터 반상회 임원을 맡아 재활용 쓰레기 수거 장소를 재검토하는 회의의 진행을 맡았습니다. 최종적으로는 수거 장소를 두 곳으로 나누어 석 달간 시범 운영하기로 했고, 대화를 포기하지 않는 일의 소중함을 실감했습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Listening Carefully in a Neighborhood Council\" (Elderly residents and families with children prioritized different conditions)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.2 connectors and consistent register (〜こと / 〜のは〜からだ / 〜といっても)"
    ],
    "rubricKo": [
      "「반상회 회의에서 귀 기울여 듣기」의 실제 사건과 핵심 세부(고령자 세대와 육아 세대가 중요시하는 조건이 서로 달랐기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.2 연결 표현(〜こと / 〜のは〜からだ / 〜といっても)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G199",
      "G200",
      "G202"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-14": {
    "id": "rprod-read-b12-b24-14",
    "readingId": "read-b12-b24-14",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u08",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"How Rural Bus Routes Are Adapting to Smaller Towns\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Residents rely more on private cars, causing bus ridership to fall even further).",
    "promptKo": "「소도시에 맞춰 진화하는 농촌 버스 노선」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(주민들이 자가용에 더욱 의존하게 되어 버스 이용객이 더 줄어든다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜つつある / 〜がちだ / 〜傾向がある) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜つつある / 〜がちだ / 〜傾向がある)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "人口減少が進む地方の自治体では、従来の定時路線バスを維持することが年々難しくなりつつある。 本文の要点は次の通りである。こうした課題に対し、近年では電話やアプリで予約したときだけ運行する乗合小型バスを導入する町が増える傾向がある。 その結果、赤字だけを理由に交通網を削るのではなく、地域の実情に合わせた柔軟な移動手段を育てる試みが注目されている。",
    "modelAnswerEn": "In regional municipalities experiencing population decline, maintaining conventional fixed-schedule bus routes is steadily becoming more difficult year by year. The key point developed in the passage is clear: In response to this challenge, there has been a growing trend in recent years for towns to introduce shared minibuses that operate only when booked by phone or app. Consequently, Rather than cutting transit networks solely due to deficits, efforts to cultivate flexible mobility suited to local realities are drawing attention.",
    "modelAnswerKo": "인구 감소가 진행되는 지방 자치단체에서는 기존의 정시 노선버스를 유지하는 일이 해마다 어려워지고 있다. 본문의 핵심 근거는 다음과 같다. 이러한 과제에 대응해 최근에는 전화나 앱으로 예약할 때만 운행하는 합승 소형버스를 도입하는 마을이 늘어나는 경향이 있다. 그 결과, 적자만을 이유로 교통망을 축소하기보다 지역 실정에 맞춘 유연한 이동 수단을 키워 가는 시도가 주목받고 있다.",
    "rubricEn": [
      "Identifies the central topic of \"How Rural Bus Routes Are Adapting to Smaller Towns\" accurately",
      "Connects the supporting detail (Residents rely more on private cars, causing bus ridership to fall even further) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜つつある / 〜がちだ / 〜傾向がある)"
    ],
    "rubricKo": [
      "「소도시에 맞춰 진화하는 농촌 버스 노선」의 중심 주제를 정확히 포착했다",
      "구체적 근거(주민들이 자가용에 더욱 의존하게 되어 버스 이용객이 더 줄어든다)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜つつある / 〜がちだ / 〜傾向がある)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G203",
      "G204",
      "G205"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-15": {
    "id": "rprod-read-b12-b24-15",
    "readingId": "read-b12-b24-15",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u08",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Seasonal Habits When Living by the Sea\" (A newcomer’s diary entry after spending her first full year living in a coastal town in Shizuoka.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「바닷가 마을에서 익힌 계절별 생활 습관」(시즈오카 해안 마을에서 첫 1년을 보낸 이주민의 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected B1.2 sentences using consistent polite style and patterns such as 〜やすい / 〜にくい / 〜がちだ.",
    "constraintsKo": "B1.2 수준에 맞는 연결 문장 2개로 작성하며 〜やすい / 〜にくい / 〜がちだ 표현을 활용해 보세요.",
    "modelAnswerJa": "海の近くの町へ引っ越してきて、この秋でちょうど一年になります。 夕方に浜辺を歩く習慣も身につき、不便さも含めてこの土地のリズムに馴染んできたと感じています。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "This autumn marks exactly one year since I moved to a town near the sea. I have also formed the habit of walking along the beach at dusk, and I feel I have settled into the rhythm of this place, inconveniences and all. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "바닷가 근처 마을로 이사 온 지 올가을로 꼭 1년이 됩니다. 저녁 무렵 해변을 걷는 습관도 몸에 배어, 불편함까지 포함해 이곳의 리듬에 익숙해졌다고 느끼고 있습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Seasonal Habits When Living by the Sea\" (Bicycles and clothespins)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate B1.2 connectors and consistent register (〜やすい / 〜にくい / 〜がちだ)"
    ],
    "rubricKo": [
      "「바닷가 마을에서 익힌 계절별 생활 습관」의 실제 사건과 핵심 세부(자전거와 빨래집게)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "B1.2 연결 표현(〜やすい / 〜にくい / 〜がちだ)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G204",
      "G206",
      "G207"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-16": {
    "id": "rprod-read-b12-b24-16",
    "readingId": "read-b12-b24-16",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u09",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Rules for Borrowing Rare Maps at the Archive\" (An official municipal archive notice outlining conditions and limits for viewing Edo-period local maps.). Write a practical 2-sentence Japanese reply confirming the key point (Only applicants approved in advance for academic research or educational purposes) and stating your next step.",
    "promptKo": "「기록관 희귀 고지도 열람 규정」(에도 시대 지역 고지도 열람 조건과 제한 사항을 안내하는 시청 기록관 공고.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(학술 연구나 교육 목적으로 사전 신청해 승인받은 사람)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (formal register). Incorporate 〜に限る / 〜ほど / 〜くらい・ぐらい.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(formal)를 유지하고 〜に限る / 〜ほど / 〜くらい・ぐらい 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。貴重な地域の記憶を次世代へ残すため、皆様のご理解とご協力をお願い申し上げます。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. We ask for your understanding and cooperation in preserving these precious local records for future generations. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 귀중한 지역의 기억을 다음 세대에 남기기 위해 여러분의 이해와 협조를 부탁드립니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Rules for Borrowing Rare Maps at the Archive\"",
      "Directly addresses the operational point (Only applicants approved in advance for academic research or educational purposes)",
      "States a concrete next step in consistent formal register (〜に限る / 〜ほど / 〜くらい・ぐらい)"
    ],
    "rubricKo": [
      "「기록관 희귀 고지도 열람 규정」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(학술 연구나 교육 목적으로 사전 신청해 승인받은 사람)을 빠뜨리지 않고 반영했다",
      "formal 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G208",
      "G209",
      "G210"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-17": {
    "id": "rprod-read-b12-b24-17",
    "readingId": "read-b12-b24-17",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u09",
    "genre": "everyday",
    "taskKind": "explanation",
    "promptEn": "Summarize the main point of \"Choosing a Quiet Study Café Without Overthinking\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (She occasionally feels so tense in the silence that even page-turning sounds bother her).",
    "promptKo": "「부담 없이 나만의 공부 공간 고르기」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(고요함 속에서 책장 넘기는 소리마저 신경 쓰일 정도로 긴장되는 날이 있어서)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜ほど〜ない / 〜ばかり / 〜だけ) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜ほど〜ない / 〜ばかり / 〜だけ)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "試験前になると、毎日部屋にこもって教科書ばかり眺めていても、かえって集中力が続かなくなります。 本文の要点は次の通りである。その点、駅前の喫茶店は図書館ほど静かではないものの、コーヒーを淹れる音や低い話し声がちょうどよい背景になります。 その結果、場所ごとに「暗記は図書館、演習は喫茶店」と役割を分けるだけで、勉強の効率がずいぶん上がりました。",
    "modelAnswerEn": "Before exams, staying shut in my room doing nothing but staring at textbooks every day actually makes my concentration wear thin. The key point developed in the passage is clear: In that respect, although the coffeehouse near the station is not as quiet as the library, the sound of brewing coffee and low voices provide just the right backdrop. Consequently, Simply dividing roles by location—“memorization at the library, practice sets at the coffeehouse”—has noticeably boosted my study efficiency.",
    "modelAnswerKo": "시험 전이 되면 매일 방에 틀어박혀 교과서만 들여다보고 있어도 오히려 집중력이 이어지지 않게 됩니다. 본문의 핵심 근거는 다음과 같다. 그런 점에서 역 앞 찻집은 도서관만큼 조용하지는 않지만, 커피 내리는 소리와 나지막한 말소리가 딱 알맞은 배경이 됩니다. 그 결과, 장소마다 “암기는 도서관, 문제 풀이는 찻집”처럼 역할을 나누기만 해도 공부 효율이 훨씬 올라갔습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Choosing a Quiet Study Café Without Overthinking\" accurately",
      "Connects the supporting detail (She occasionally feels so tense in the silence that even page-turning sounds bother her) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜ほど〜ない / 〜ばかり / 〜だけ)"
    ],
    "rubricKo": [
      "「부담 없이 나만의 공부 공간 고르기」의 중심 주제를 정확히 포착했다",
      "구체적 근거(고요함 속에서 책장 넘기는 소리마저 신경 쓰일 정도로 긴장되는 날이 있어서)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜ほど〜ない / 〜ばかり / 〜だけ)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G209",
      "G211",
      "G212"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-18": {
    "id": "rprod-read-b12-b24-18",
    "readingId": "read-b12-b24-18",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u10",
    "genre": "dialogue",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Agreeing on the New Community Garden Rules\" (A community garden coordinator explaining newly decided watering and tool-sharing arrangements to a plot member.). Write a practical 2-sentence Japanese reply confirming the key point (Members must sign them out in a logbook before borrowing) and stating your next step.",
    "promptKo": "「새 공동 텃밭 이용 규칙 합의하기」(새로 정해진 물 주기와 농기구 공유 규칙을 회원에게 설명하는 텃밭 관리자.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(빌리기 전에 명부에 이름을 기입해야 한다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ことにする / 〜ことになる / 〜ようにする.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ことにする / 〜ことになる / 〜ようにする 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。それはいいですね。秋の収穫祭は十月の第二日曜日に開くことになっていますので、ぜひご家族もご一緒にどうぞ。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. That sounds great. The autumn harvest festival is scheduled to be held on the second Sunday of October, so please bring your family along too. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 그거 좋네요. 가을 수확제는 10월 둘째 주 일요일에 열리기로 되어 있으니 꼭 가족분들과 함께 오세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Agreeing on the New Community Garden Rules\"",
      "Directly addresses the operational point (Members must sign them out in a logbook before borrowing)",
      "States a concrete next step in consistent polite register (〜ことにする / 〜ことになる / 〜ようにする)"
    ],
    "rubricKo": [
      "「새 공동 텃밭 이용 규칙 합의하기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(빌리기 전에 명부에 이름을 기입해야 한다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G213",
      "G214",
      "G215"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-19": {
    "id": "rprod-read-b12-b24-19",
    "readingId": "read-b12-b24-19",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u11",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Debating Pedestrian-Only Sundays on Main Street\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Families and seniors should be able to walk without worrying about cars).",
    "promptKo": "「중심가 일요일 차 없는 거리 찬반 논쟁」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(가족과 고령자가 차를 신경 쓰지 않고 걸을 수 있는 환경을 만들어야 한다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜べきだ / 〜とは限らない / 〜わけではない) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜べきだ / 〜とは限らない / 〜わけではない)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "駅前商店街を日曜日だけ歩行者天国にする提案をめぐり、地域では賛否の声が上がっている。 本文の要点は次の通りである。一方、反対する商店主の全員が歩行者の安全を軽視しているわけではない。 その結果、対立を深める前に、月に一度の試験実施で人出や交通への影響を検証する手順を踏むべきだろう。",
    "modelAnswerEn": "Voices for and against have emerged across the neighborhood regarding a proposal to turn the station-front shopping street into a pedestrian-only zone on Sundays. The key point developed in the passage is clear: On the other hand, it is not the case that all shopkeepers who oppose the plan disregard pedestrian safety. Consequently, Before deepening division, the community should take the step of testing the measure once a month to verify its impact on foot traffic and deliveries.",
    "modelAnswerKo": "역 앞 상점가를 일요일만 차 없는 거리로 만들자는 제안을 둘러싸고 지역에서는 찬반의 목소리가 나오고 있다. 본문의 핵심 근거는 다음과 같다. 한편 반대하는 상점 주인 모두가 보행자의 안전을 가볍게 여기는 것은 아니다. 그 결과, 대립을 키우기 전에 한 달에 한 번 시범 실시하여 유동 인구와 교통에 미치는 영향을 검증하는 절차를 밟아야 할 것이다.",
    "rubricEn": [
      "Identifies the central topic of \"Debating Pedestrian-Only Sundays on Main Street\" accurately",
      "Connects the supporting detail (Families and seniors should be able to walk without worrying about cars) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜べきだ / 〜とは限らない / 〜わけではない)"
    ],
    "rubricKo": [
      "「중심가 일요일 차 없는 거리 찬반 논쟁」의 중심 주제를 정확히 포착했다",
      "구체적 근거(가족과 고령자가 차를 신경 쓰지 않고 걸을 수 있는 환경을 만들어야 한다)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜べきだ / 〜とは限らない / 〜わけではない)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G216",
      "G217",
      "G218"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-b12-b24-20": {
    "id": "rprod-read-b12-b24-20",
    "readingId": "read-b12-b24-20",
    "revision": 1,
    "level": "B1.2",
    "unitId": "b12-u12",
    "genre": "essay",
    "taskKind": "summary",
    "promptEn": "Summarize the main point of \"Reflecting on a Year of Bilingual Exchange\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (Fear of making mistakes, limiting them to short replies).",
    "promptKo": "「한일 언어교환 동아리 1년을 돌아보며」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(틀리는 것이 두려워 짧은 대답만 하는 참가자가 적지 않았기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected B1.2 clauses (〜おかげで / 〜うちに / 〜ようにしている) and avoid copying the entire passage verbatim.",
    "constraintsKo": "B1.2 핵심 구문(〜おかげで / 〜うちに / 〜ようにしている)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "今日で今年度の言語交流会も最終回を迎えました。毎週欠かさず参加してくださった皆さんに心よりお礼を申し上げます。 本文の要点は次の通りである。しかし料理や映画、ふるさとの行事について話し合ううちに、文法の正しさより相手に伝えたい気持ちが前に出るようになりました。 その結果、来年度は別々の進路へ進みますが、これからも言葉の背景にある暮らしや文化に関心を持ち続けるようにしたいと思います。",
    "modelAnswerEn": "Today marks the final session of this year’s language exchange circle. I extend my heartfelt thanks to everyone who took part faithfully each week. The key point developed in the passage is clear: Yet as we talked about food, films, and hometown customs, the desire to communicate with the other person came ahead of worrying about grammatical perfection. Consequently, Next year we will head down separate paths, yet I hope to keep cultivating curiosity toward the daily lives and cultures behind the words we speak.",
    "modelAnswerKo": "오늘로 올해 언어 교류회도 마지막 회를 맞이했습니다. 매주 빠짐없이 참여해 주신 여러분께 진심으로 감사의 말씀을 드립니다. 본문의 핵심 근거는 다음과 같다. 하지만 요리나 영화, 고향 행사에 대해 이야기를 나누는 사이에 문법의 정확함보다 상대에게 전하고 싶은 마음이 앞서게 되었습니다. 그 결과, 내년에는 각자 다른 진로로 나아가겠지만, 앞으로도 언어의 배경에 있는 삶과 문화에 계속 관심을 가지도록 하고 싶습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Reflecting on a Year of Bilingual Exchange\" accurately",
      "Connects the supporting detail (Fear of making mistakes, limiting them to short replies) to the passage’s outcome",
      "Uses B1.2 linking expressions cleanly (〜おかげで / 〜うちに / 〜ようにしている)"
    ],
    "rubricKo": [
      "「한일 언어교환 동아리 1년을 돌아보며」의 중심 주제를 정확히 포착했다",
      "구체적 근거(틀리는 것이 두려워 짧은 대답만 하는 참가자가 적지 않았기 때문에)와 결론·결과를 논리적으로 연결했다",
      "B1.2 문법 연결 표현(〜おかげで / 〜うちに / 〜ようにしている)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G215",
      "G220",
      "G224"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  }
};
