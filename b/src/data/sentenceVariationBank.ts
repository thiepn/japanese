import type { SentenceVariationItem } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Contextual Sentence Variations (223 items across all 112 units & 10 courses).
 * Combined with the 10 preserved Bunshō 3.0 items = 233 total sentence variations.
 * Strictly isolated from all 602 held-out assessment items (0% overlap verified).
 */
export const BUNSHO_31_SENTENCE_VARIATION_BANK: SentenceVariationItem[] = [
  {
    "id": "var31-a11-u01-g001",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G001",
    "baseJa": "私はミナです。デザイナーです。",
    "baseEn": "I am Mina. I am a designer.",
    "baseKo": "저는 미나입니다. 디자이너입니다.",
    "variationGoalEn": "Using the structure は (topic) from the model sentence, write your own parallel sentence for this situation: You just joined a community pottery class in Kyoto and are greeting your seatmate. (Introduce your name and occupation in one polite sentence using は.)",
    "variationGoalKo": "기준 문장의 「は (topic)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 교토 지역 도예 수업에 처음 참여해 옆 사람에게 인사하는 상황입니다. (「は」를 사용해 이름과 직업을 정중한 한 문장으로 소개해 보세요.)",
    "modelAnswerJa": "私はケンです。学生です。",
    "acceptableAlternatives": [
      "名前はミナです。"
    ],
    "rubricEn": [
      "Marks the topic accurately with は",
      "Omits redundant 私は in the second clause"
    ],
    "rubricKo": [
      "화제를 「は」로 정확히 표시함",
      "두 번째 문장에서 불필요한 주어를 자연스럽게 생략함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u01-g002",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G002",
    "baseJa": "学生ではありません。会社員です。",
    "baseEn": "I am not a student. I am an office worker.",
    "baseKo": "학생이 아닙니다. 회사원입니다.",
    "variationGoalEn": "Using the structure です / ではありません from the model sentence, write your own parallel sentence for this situation: At a community center welcome desk, the receptionist assumes you are a university student, but you are actually an office worker. (Politely deny being a student and state that you are an office worker using ではありません and です.)",
    "variationGoalKo": "기준 문장의 「です / ではありません」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 커뮤니티 센터 안내 데스크에서 직원이 당신을 대학생으로 알고 묻자, 학생이 아니라 회사원이라고 정중하게 답하는 상황입니다. (「ではありません」과 「です」를 써서 학생이 아니라 회사원이라고 말해 보세요.)",
    "modelAnswerJa": "私は学生じゃありません。会社員です。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses ではありません or じゃありません accurately",
      "Pairs denial with affirmative です"
    ],
    "rubricKo": [
      "「ではありません/じゃありません」을 정확히 사용함",
      "부정과 긍정 「です」를 자연스럽게 연결함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u02-g004",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G004",
    "baseJa": "あれは何ですか。",
    "baseEn": "What is that over there?",
    "baseKo": "저것은 무엇입니까?",
    "variationGoalEn": "Using the structure これ・それ・あれ・どれ from the model sentence, write your own parallel sentence for this situation: At a stationery shop, you point to a fountain pen far up on a back display shelf. (Ask politely what that distant object is using あれ.)",
    "variationGoalKo": "기준 문장의 「これ・それ・あれ・どれ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 문구점에서 저 멀리 뒤쪽 선반에 놓인 만년필을 가리키는 상황입니다. (「あれ」를 사용해 저 멀리 있는 물건이 무엇인지 물어보세요.)",
    "modelAnswerJa": "すみません、あれは何ですか。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Selects あれ for distance from both speakers",
      "Forms a valid polite question with ですか"
    ],
    "rubricKo": [
      "화자·청자 모두에게 먼 대상을 「あれ」로 지정함",
      "「ですか」로 정중하게 질문함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u02-g005",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G005",
    "baseJa": "このお茶碗はだれのですか。",
    "baseEn": "Whose bowl/cup is this?",
    "baseKo": "이 찻잔은 누구의 것입니까?",
    "variationGoalEn": "Using the structure この・その・あの from the model sentence, write your own parallel sentence for this situation: You pick up a ceramic teacup in your hand at a market in Mashiko. (Ask politely whose teacup this is using この.)",
    "variationGoalKo": "기준 문장의 「この・その・あの」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 도자기 시장에서 손에 들고 있는 찻잔에 대해 묻는 상황입니다. (「この」를 사용해 이 찻잔이 누구의 것인지 물어보세요.)",
    "modelAnswerJa": "このカップはだれのですか。",
    "acceptableAlternatives": [
      "この茶碗はいくらですか。"
    ],
    "rubricEn": [
      "Attaches この directly to a noun with no extra の",
      "Forms a clear polite question"
    ],
    "rubricKo": [
      "「この + 명사」를 정확히 결합함",
      "정중한 의문문으로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u03-g007",
    "level": "A1.1",
    "unitId": "a11-u03",
    "targetId": "G007",
    "baseJa": "エレベーターはどこですか。",
    "baseEn": "Where is the elevator?",
    "baseKo": "엘리베이터는 어디입니까?",
    "variationGoalEn": "Using the structure ここ・そこ・あそこ・どこ from the model sentence, write your own parallel sentence for this situation: You arrive at a museum lobby and want to find the ticket counter. (Ask politely where the ticket counter or elevator is using どこ.)",
    "variationGoalKo": "기준 문장의 「ここ・そこ・あそこ・どこ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 미술관 로비에 도착해 매표소 위치를 안내 직원에게 묻는 상황입니다. (「どこ」를 사용해 매표소나 엘리베이터가 어디인지 물어보세요.)",
    "modelAnswerJa": "すみません、受付はどこですか。",
    "acceptableAlternatives": [
      "チケット売り場はどこですか。"
    ],
    "rubricEn": [
      "Marks the target place as topic with は",
      "Uses どこですか accurately"
    ],
    "rubricKo": [
      "찾는 장소를 「は」로 제시함",
      "「どこですか」를 정확히 사용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u03-g008",
    "level": "A1.1",
    "unitId": "a11-u03",
    "targetId": "G008",
    "baseJa": "会議室は四階です。",
    "baseEn": "The meeting room is on the fourth floor.",
    "baseKo": "회의실은 4층입니다.",
    "variationGoalEn": "Using the structure は〜です (location) from the model sentence, write your own parallel sentence for this situation: A visitor in your office building asks where the meeting room is (it is on the 4th floor). (Answer politely using the Xは[Place]です pattern.)",
    "variationGoalKo": "기준 문장의 「は〜です (location)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 방문객이 회의실 위치를 물어보아 4층이라고 안내하는 상황입니다. (「Xは[장소]です」 구문으로 4층이라고 안내해 보세요.)",
    "modelAnswerJa": "会議室はあちらです。",
    "acceptableAlternatives": [
      "四階です。"
    ],
    "rubricEn": [
      "Omits に before です",
      "Uses accurate counter 階 (かい) with polite です"
    ],
    "rubricKo": [
      "「です」 앞에 「に」를 넣지 않음",
      "층수 표현과 「です」를 정확히 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u04-g009",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G009",
    "baseJa": "今は午後四時半です。",
    "baseEn": "It is 4:30 PM right now.",
    "baseKo": "지금은 오후 4시 반입니다.",
    "variationGoalEn": "Using the structure 〜時・〜分 from the model sentence, write your own parallel sentence for this situation: A friend messages you asking what time it is right now in Tokyo (it is 4:30 PM). (State the current time (4:30 PM) politely in Japanese.)",
    "variationGoalKo": "기준 문장의 「〜時・〜分」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 지금 도쿄가 몇 시인지 물어보아 오후 4시 30분이라고 답하는 상황입니다. (「午後」와 「半」 또는 「三十分」을 써서 오후 4시 30분이라고 답해 보세요.)",
    "modelAnswerJa": "午後四時三十分です。",
    "acceptableAlternatives": [
      "今、四時半です。"
    ],
    "rubricEn": [
      "Places 午後 before the hour",
      "Reads 4時 accurately as よじ"
    ],
    "rubricKo": [
      "「午後」를 시각 앞에 올바르게 배치함",
      "4時를 「よじ」로 정확히 읽음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u04-g010",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G010",
    "baseJa": "妹は二十歳です。",
    "baseEn": "My younger sister is twenty years old.",
    "baseKo": "여동생은 스무 살입니다.",
    "variationGoalEn": "Using the structure 〜歳 from the model sentence, write your own parallel sentence for this situation: At a family dinner, someone asks how old your younger sister (18) or cousin (20) is. (State a family member’s age politely using 〜歳です.)",
    "variationGoalKo": "기준 문장의 「〜歳」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 가족 모임에서 여동생(18세)이나 사촌(20세)의 나이를 묻는 상황입니다. (「〜歳です」를 사용해 가족의 나이를 정중하게 말해 보세요.)",
    "modelAnswerJa": "弟は十八歳です。",
    "acceptableAlternatives": [
      "母は五十歳です。"
    ],
    "rubricEn": [
      "Uses 歳 accurately with は and です",
      "Applies correct kana reading for the chosen age"
    ],
    "rubricKo": [
      "「は」와 「歳です」를 정확히 결합함",
      "해당 나이의 가나 읽기를 올바르게 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u05-g012",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G012",
    "baseJa": "駅の近くにコンビニがあります。",
    "baseEn": "There is a convenience store near the station.",
    "baseKo": "역 근처에 편의점이 있습니다.",
    "variationGoalEn": "Using the structure が あります from the model sentence, write your own parallel sentence for this situation: A visitor asks what is near the train station in your neighborhood. (Say politely that there is a convenience store or park near the station using が あります.)",
    "variationGoalKo": "기준 문장의 「が あります」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 방문객이 우리 동네 역 근처에 무엇이 있는지 묻는 상황입니다. (「が あります」를 사용해 역 근처에 편의점이나 공원이 있다고 말해 보세요.)",
    "modelAnswerJa": "駅の前に大きい公園があります。",
    "acceptableAlternatives": [
      "ここにATMがあります。"
    ],
    "rubricEn": [
      "Uses あります for an inanimate place/object",
      "Marks location with に and existent item with が"
    ],
    "rubricKo": [
      "무생물 대상에 「あります」를 정확히 선택함",
      "장소 「に」와 존재 대상 「が」를 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u05-g013",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G013",
    "baseJa": "家に猫が一匹います。",
    "baseEn": "There is one cat at my house.",
    "baseKo": "집에 고양이가 한 마리 있습니다.",
    "variationGoalEn": "Using the structure が います from the model sentence, write your own parallel sentence for this situation: At a language exchange meetup, someone asks if you have any pets or siblings. (Respond politely using が います or が いません.)",
    "variationGoalKo": "기준 문장의 「が います」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 언어 교환 모임에서 반려동물이나 형제가 있는지 묻는 상황입니다. (「が います」 또는 「が いません」을 사용해 가족이나 반려동물을 말해 보세요.)",
    "modelAnswerJa": "私は弟が一人います。",
    "acceptableAlternatives": [
      "ペットはいません。"
    ],
    "rubricEn": [
      "Selects います/いません for an animate being",
      "Uses が cleanly with accurate word order"
    ],
    "rubricKo": [
      "생물 대상에 「います/いません」을 정확히 선택함",
      "「が」와 어순을 올바르게 구성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u06-g015",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G015",
    "baseJa": "私はコーヒーを飲みません。お茶を飲みます。",
    "baseEn": "I do not drink coffee. I drink tea.",
    "baseKo": "저는 커피를 마시지 않습니다. 차를 마십니다.",
    "variationGoalEn": "Using the structure 〜ます / 〜ません from the model sentence, write your own parallel sentence for this situation: At an office lunch, a colleague offers you black coffee, but you drink green tea instead. (Politely state what you do not drink and what you drink using ません and ます.)",
    "variationGoalKo": "기준 문장의 「〜ます / 〜ません」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 회사 점심시간에 동료가 커피를 권하지만, 당신은 커피는 안 마시고 녹차를 마시는 상황입니다. (「ません」과 「ます」를 사용해 커피는 마시지 않고 차를 마신다고 말해 보세요.)",
    "modelAnswerJa": "コーヒーは飲みません。お茶を飲みます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Conjugates 飲む accurately to 飲みません / 飲みます",
      "Does not append redundant です"
    ],
    "rubricKo": [
      "「飲みません / 飲みます」를 정확히 활용함",
      "불필요한 「です」를 붙이지 않음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u06-g016",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G016",
    "baseJa": "朝ごはんにパンと卵を食べます。",
    "baseEn": "I eat bread and eggs for breakfast.",
    "baseKo": "아침 식사로 빵과 달걀을 먹습니다.",
    "variationGoalEn": "Using the structure を (direct object) from the model sentence, write your own parallel sentence for this situation: A friend asks what you usually eat for breakfast. (Answer politely in one sentence using を and a transitive verb.)",
    "variationGoalKo": "기준 문장의 「を (direct object)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 평소 아침 식사로 무엇을 먹는지 묻는 상황입니다. (「を」와 타동사를 써서 아침에 먹는 음식을 말해 보세요.)",
    "modelAnswerJa": "毎朝、ご飯と味噌汁を食べます。",
    "acceptableAlternatives": [
      "パンを食べて、牛乳を飲みます。"
    ],
    "rubricEn": [
      "Marks direct object accurately with を",
      "Uses polite verb ending ます"
    ],
    "rubricKo": [
      "직접 목적어를 「を」로 정확히 표시함",
      "정중 동사형 「ます」로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u07-g018",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G018",
    "baseJa": "日曜日に美術館へ行きます。",
    "baseEn": "I will go to the art museum on Sunday.",
    "baseKo": "일요일에 미술관에 갑니다.",
    "variationGoalEn": "Using the structure へ / に (destination) from the model sentence, write your own parallel sentence for this situation: A colleague asks where you are going this Sunday. (Say politely that you will go to a museum or Kyoto using へ or に with 行きます.)",
    "variationGoalKo": "기준 문장의 「へ / に (destination)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료가 이번 일요일에 어디에 가는지 묻는 상황입니다. (「へ」 또는 「に」와 「行きます」를 사용해 일요일에 갈 곳을 말해 보세요.)",
    "modelAnswerJa": "日曜日に京都に行きます。",
    "acceptableAlternatives": [
      "今度の日曜日、友達の家へ行きます。"
    ],
    "rubricEn": [
      "Marks destination with へ or に",
      "Pairs accurately with motion verb 行きます"
    ],
    "rubricKo": [
      "목적지를 「へ/に」로 정확히 표시함",
      "이동 동사 「行きます」와 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u07-g019",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G019",
    "baseJa": "毎日、電車で会社へ行きます。",
    "baseEn": "I go to the office by train every day.",
    "baseKo": "매일 전철로 회사에 갑니다.",
    "variationGoalEn": "Using the structure で (means of transport) from the model sentence, write your own parallel sentence for this situation: A new neighbor asks how you commute to work or school each morning. (Explain your commute using [Vehicle]で and [Destination]へ行きます.)",
    "variationGoalKo": "기준 문장의 「で (means of transport)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 새 이웃이 매일 아침 회사나 학교에 어떻게 통근/통학하는지 묻는 상황입니다. (교통수단 「で」와 목적지 「へ/に」를 함께 써서 통근·통학 방법을 답해 보세요.)",
    "modelAnswerJa": "バスで大学に行きます。",
    "acceptableAlternatives": [
      "自転車で駅へ行きます。"
    ],
    "rubricEn": [
      "Marks vehicle with で",
      "Combines transport で with destination へ/に cleanly"
    ],
    "rubricKo": [
      "교통수단을 「で」로 정확히 표시함",
      "목적지 「へ/に」와 한 문장으로 자연스럽게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u08-g021",
    "level": "A1.1",
    "unitId": "a11-u08",
    "targetId": "G021",
    "baseJa": "週末は図書館で日本語を勉強します。",
    "baseEn": "On weekends, I study Japanese at the library.",
    "baseKo": "주말에는 도서관에서 일본어를 공부합니다.",
    "variationGoalEn": "Using the structure で (place of action) from the model sentence, write your own parallel sentence for this situation: Someone asks where you usually study Japanese or buy groceries. (Answer politely using [Place]で + [Object]を + Verb-ます.)",
    "variationGoalKo": "기준 문장의 「で (place of action)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 보통 어디에서 일본어를 공부하거나 장을 보는지 질문받은 상황입니다. (「[장소]で」를 사용해 어디에서 무엇을 하는지 정중하게 답해 보세요.)",
    "modelAnswerJa": "近くのスーパーで野菜を買います。",
    "acceptableAlternatives": [
      "よくカフェでコーヒーを飲みます。"
    ],
    "rubricEn": [
      "Uses で (not に) for the location of an action",
      "Pairs direct object を with polite verb accurately"
    ],
    "rubricKo": [
      "동작 장소에 「で」를 정확히 사용함",
      "목적어 「を」와 정중 동사를 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u08-g022",
    "level": "A1.1",
    "unitId": "a11-u08",
    "targetId": "G022",
    "baseJa": "よく散歩をします。でも、甘い飲み物はあまり飲みません。",
    "baseEn": "I often take walks. However, I do not drink sweet beverages very often.",
    "baseKo": "자주 산책을 합니다. 하지만 단 음료는 별로 마시지 않습니다.",
    "variationGoalEn": "Using the structure 毎日・よく・ときどき・あまり from the model sentence, write your own parallel sentence for this situation: At a health checkup, the nurse asks how often you exercise and drink soda. (Write two short polite sentences using よく/ときどき (affirmative) and あまり (negative).)",
    "variationGoalKo": "기준 문장의 「毎日・よく・ときどき・あまり」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 건강검진에서 간호사가 운동과 탄산음료 섭취 빈도를 묻는 상황입니다. (「よく/ときどき(긍정)」와 「あまり(부정)」를 사용해 습관을 정중하게 말해 보세요.)",
    "modelAnswerJa": "毎日運動します。お酒はあまり飲みません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Matches affirmative adverb with ます",
      "Enforces negative polarity for あまり + ません"
    ],
    "rubricKo": [
      "긍정 빈도 부사를 「ます」와 결합함",
      "「あまり」를 부정형 「ません」과 정확히 호응시킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u09-g023",
    "level": "A1.1",
    "unitId": "a11-u09",
    "targetId": "G023",
    "baseJa": "このお茶はとてもおいしいです。",
    "baseEn": "This tea is very delicious.",
    "baseKo": "이 차는 매우 맛있습니다.",
    "variationGoalEn": "Using the structure 〜いです from the model sentence, write your own parallel sentence for this situation: You take a first sip of freshly brewed matcha at a teahouse in Uji and compliment it. (Describe the tea or weather politely using an い-adjective + です.)",
    "variationGoalKo": "기준 문장의 「〜いです」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 우지의 찻집에서 갓 탄 말차를 마시고 감상을 정중하게 말하는 상황입니다. (い형용사 + 「です」를 사용해 맛이나 날씨를 정중하게 표현해 보세요.)",
    "modelAnswerJa": "今日はとても暖かいです。",
    "acceptableAlternatives": [
      "この部屋は広いです。"
    ],
    "rubricEn": [
      "Selects a genuine い-adjective",
      "Appends です cleanly without inserting な/の"
    ],
    "rubricKo": [
      "진짜 い형용사를 올바르게 선택함",
      "불필요한 조사 없이 「です」를 정확히 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u09-g024",
    "level": "A1.1",
    "unitId": "a11-u09",
    "targetId": "G024",
    "baseJa": "このカレーはあまり辛くないです。",
    "baseEn": "This curry is not very spicy.",
    "baseKo": "이 카레는 별로 맵지 않습니다.",
    "variationGoalEn": "Using the structure 〜くないです from the model sentence, write your own parallel sentence for this situation: A friend asks if the spicy curry you ordered is too hot, and you want to reassure them it is not very spicy. (Reply politely using あまり and the negative い-adjective form 〜くないです.)",
    "variationGoalKo": "기준 문장의 「〜くないです」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 주문한 카레가 너무 매운지 묻자 별로 맵지 않다고 안심시키는 상황입니다. (「あまり」와 「〜くないです」를 사용해 별로 맵지 않다고 말해 보세요.)",
    "modelAnswerJa": "そんなに辛くないです。",
    "acceptableAlternatives": [
      "あまり辛くありません。"
    ],
    "rubricEn": [
      "Drops final い and attaches くないです accurately",
      "Maintains negative polarity with あまり"
    ],
    "rubricKo": [
      "어미 「い」를 떼고 「くないです」를 정확히 결합함",
      "「あまり」와 부정 호응을 지킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a11-u10-g025",
    "level": "A1.1",
    "unitId": "a11-u10",
    "targetId": "G025",
    "baseJa": "私の町はとても便利です。でも、にぎやかではありません。",
    "baseEn": "My town is very convenient. However, it is not bustling.",
    "baseKo": "우리 동네는 매우 편리합니다. 하지만 번잡하지는 않습니다.",
    "variationGoalEn": "Using the structure な-adjective + です / ではありません from the model sentence, write your own parallel sentence for this situation: A friend asks what your neighborhood is like (it is convenient, and not noisy/lively). (Describe a neighborhood politely using a な-adjective in affirmative or negative form (and/or modifying a noun).)",
    "variationGoalKo": "기준 문장의 「な-adjective + です / ではありません」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 당신이 사는 동네가 어떤지 물어보아 편리하지만 시끄럽지 않다고 소개하는 상황입니다. (な형용사의 서술형(です/ではありません)이나 명사 수식형(〜な + 명사)을 사용해 동네를 소개해 보세요.)",
    "modelAnswerJa": "ここは静かな町です。",
    "acceptableAlternatives": [
      "駅はきれいですが、あまり有名ではありません。"
    ],
    "rubricEn": [
      "Omits な before です / ではありません",
      "Applies noun-style negation (ではありません) accurately"
    ],
    "rubricKo": [
      "「です/ではありません」 앞에 「な」를 넣지 않음",
      "명사형 부정(ではありません)을 정확히 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u01-g026",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G026",
    "baseJa": "昨日、友達と美術館へ行きました。",
    "baseEn": "Yesterday, I went to an art museum with a friend.",
    "baseKo": "어제 친구와 미술관에 갔습니다.",
    "variationGoalEn": "Using the structure 〜ました from the model sentence, write your own parallel sentence for this situation: A coworker asks what you did over the weekend. (Report one activity you did yesterday or last weekend using 〜ました.)",
    "variationGoalKo": "기준 문장의 「〜ました」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료가 주말에 무엇을 했는지 묻는 상황입니다. (「〜ました」를 사용해 어제나 지난 주말에 한 일을 정중하게 말해 보세요.)",
    "modelAnswerJa": "先週、新しい靴を買いました。",
    "acceptableAlternatives": [
      "昨日、家で映画を見ました。"
    ],
    "rubricEn": [
      "Conjugates the verb accurately into 〜ました",
      "Avoids attaching でした to ます"
    ],
    "rubricKo": [
      "동사를 「〜ました」로 정확히 활용함",
      "「ますでした」 같은 오류 없이 자연스럽게 서술함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u01-g027",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G027",
    "baseJa": "きのうの夜、テレビを見ませんでした。",
    "baseEn": "Last night, I did not watch television.",
    "baseKo": "어젯밤에는 텔레비전을 보지 않았습니다.",
    "variationGoalEn": "Using the structure 〜ませんでした from the model sentence, write your own parallel sentence for this situation: You were tired last night, so you did not watch TV or study. (State politely what you did not do last night using 〜ませんでした.)",
    "variationGoalKo": "기준 문장의 「〜ませんでした」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 어젯밤 피곤해서 TV를 보지 않았거나 공부하지 않은 상황입니다. (「〜ませんでした」를 사용해 어젯밤에 하지 않은 일을 말해 보세요.)",
    "modelAnswerJa": "昨日はどこへも行きませんでした。",
    "acceptableAlternatives": [
      "今朝、コーヒーを飲みませんでした。"
    ],
    "rubricEn": [
      "Uses 〜ませんでした accurately on the ます-stem",
      "Matches past time adverb with past negative tense"
    ],
    "rubricKo": [
      "ます어간에 「ませんでした」를 정확히 결합함",
      "과거 시간 표현과 시제를 일치시킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u02-g029",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G029",
    "baseJa": "温泉はとてもよかったです。天気はあまり寒くなかったです。",
    "baseEn": "The hot spring was very good. The weather was not very cold.",
    "baseKo": "온천은 매우 좋았습니다. 날씨는 별로 춥지 않았습니다.",
    "variationGoalEn": "Using the structure 〜かったです / 〜くなかったです from the model sentence, write your own parallel sentence for this situation: You returned from a weekend trip to Hakone where the hot spring was wonderful and the weather wasn’t cold. (Share two past impressions using 〜かったです and 〜くなかったです.)",
    "variationGoalKo": "기준 문장의 「〜かったです / 〜くなかったです」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 하코네 주말 여행에서 돌아와 온천이 훌륭했고 날씨가 춥지 않았다고 전하는 상황입니다. (「〜かったです」와 「〜くなかったです」를 사용해 여행 감상을 말해 보세요.)",
    "modelAnswerJa": "旅行はとても楽しかったです。ホテルは高くなかったです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses よかったです accurately for いい",
      "Conjugates negative past as 〜くなかったです"
    ],
    "rubricKo": [
      "「いい」를 「よかったです」로 정확히 활용함",
      "과거 부정을 「〜くなかったです」로 올바르게 구성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u02-g030",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G030",
    "baseJa": "新しい図書館はとても静かできれいでした。",
    "baseEn": "The new library was very quiet and clean.",
    "baseKo": "새 도서관은 매우 조용하고 깨끗했습니다.",
    "variationGoalEn": "Using the structure 〜でした / 〜ではありませんでした from the model sentence, write your own parallel sentence for this situation: A friend asks how the new neighborhood library was when you visited yesterday. (Describe it politely in the past tense using a な-adjective (e.g., 静か, きれい, 便利).)",
    "variationGoalKo": "기준 문장의 「〜でした / 〜ではありませんでした」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 어제 다녀온 새 동네 도서관이 어땠는지 묻는 상황입니다. (な형용사(静か·きれい·便利 등)의 과거형 「でした / ではありませんでした」로 답해 보세요.)",
    "modelAnswerJa": "とても静かでした。でも、駅からはあまり便利ではありませんでした。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses でした / ではありませんでした accurately for な-adjectives",
      "Does not mistakenly apply -かった to きれい"
    ],
    "rubricKo": [
      "な형용사에 「でした / ではありませんでした」를 정확히 적용함",
      "「きれい」에 「かった」를 붙이는 오류를 피함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u03-g032",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G032",
    "baseJa": "晩ごはんを食べて、本を読みます。",
    "baseEn": "I eat dinner and read a book.",
    "baseKo": "저녁을 먹고 책을 읽습니다.",
    "variationGoalEn": "Using the structure 〜て、〜ます from the model sentence, write your own parallel sentence for this situation: Someone asks about your typical evening routine after getting home. (Describe two actions in order using Verb1-て + Verb2-ます.)",
    "variationGoalKo": "기준 문장의 「〜て、〜ます」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 집에 돌아온 뒤 평소 저녁 일과가 어떻게 되는지 묻는 상황입니다. (「동사1-て + 동사2-ます」를 사용해 저녁 일과 두 가지를 순서대로 말해 보세요.)",
    "modelAnswerJa": "シャワーを浴びて、十一時に寝ます。",
    "acceptableAlternatives": [
      "音楽を聞いて、日本語を勉強します。"
    ],
    "rubricEn": [
      "Conjugates Verb 1 into accurate て-form",
      "Marks tense/politeness only on the final verb"
    ],
    "rubricKo": [
      "첫 번째 동사를 정확한 て형으로 활용함",
      "시제와 정중도를 마지막 동사에만 표시함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u03-g033",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G033",
    "baseJa": "家に帰ってから、晩ごはんを作ります。",
    "baseEn": "After returning home, I make dinner.",
    "baseKo": "집에 돌아가고 나서 저녁을 만듭니다.",
    "variationGoalEn": "Using the structure してから from the model sentence, write your own parallel sentence for this situation: You want to tell a guest at your house that dinner starts after everyone washes their hands, or describe your own post-work habit. (Write one polite sentence using 〜てから (or してから).)",
    "variationGoalKo": "기준 문장의 「してから」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 퇴근 후나 식사 전 반드시 먼저 하는 행동을 순서대로 설명하는 상황입니다. (「〜てから / してから」를 사용해 먼저 하는 행동과 다음 행동을 말해 보세요.)",
    "modelAnswerJa": "手を洗ってから、食べます。",
    "acceptableAlternatives": [
      "運動してから、シャワーを浴びます。"
    ],
    "rubricEn": [
      "Attaches から directly to an accurate て-form",
      "Expresses a clear sequential dependency"
    ],
    "rubricKo": [
      "정확한 て형에 「から」를 결합함",
      "명확한 시간 선후 관계를 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u04-g035",
    "level": "A1.2",
    "unitId": "a12-u04",
    "targetId": "G035",
    "baseJa": "どうぞここに座ってください。",
    "baseEn": "Please have a seat here.",
    "baseKo": "어서 여기에 앉으세요.",
    "variationGoalEn": "Using the structure 〜てください from the model sentence, write your own parallel sentence for this situation: You are welcoming a colleague into a conference room and inviting them to take a seat or look at a handout. (Make a polite request or offer using 〜てください.)",
    "variationGoalKo": "기준 문장의 「〜てください」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 회의실에 들어온 동료에게 자리에 앉거나 자료를 봐 달라고 안내하는 상황입니다. (「〜てください」를 사용해 정중하게 안내하거나 부탁해 보세요.)",
    "modelAnswerJa": "この資料を見てください。",
    "acceptableAlternatives": [
      "ここに名前を書いてください。"
    ],
    "rubricEn": [
      "Forms the て-form accurately",
      "Attaches ください cleanly with polite framing"
    ],
    "rubricKo": [
      "동사의 て형을 정확히 활용함",
      "「ください」를 자연스럽게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u04-g036",
    "level": "A1.2",
    "unitId": "a12-u04",
    "targetId": "G036",
    "baseJa": "すみません、もう一度ゆっくり言ってください。",
    "baseEn": "Excuse me, please say that slowly one more time.",
    "baseKo": "죄송하지만 다시 한 번 천천히 말씀해 주세요.",
    "variationGoalEn": "Using the structure もう一{度|ど} from the model sentence, write your own parallel sentence for this situation: At a train station counter, the attendant spoke quickly and you missed the platform number. (Politely ask the attendant to say it once more slowly using もう一度 and 〜てください.)",
    "variationGoalKo": "기준 문장의 「もう一{度|ど}」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 역 창구에서 직원이 빠르게 말해 승강장 번호를 놓친 상황입니다. (「もう一度」와 「〜てください」를 사용해 천천히 한 번 더 말해 달라고 부탁해 보세요.)",
    "modelAnswerJa": "すみません、もう一度お願いします。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses もう一度 accurately without また一度",
      "Pairs naturally with polite 〜てください"
    ],
    "rubricKo": [
      "「もう一度」를 정확히 사용함",
      "정중 요청 「〜てください」와 자연스럽게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u05-g037",
    "level": "A1.2",
    "unitId": "a12-u05",
    "targetId": "G037",
    "baseJa": "仕事のあとで、いっしょにコーヒーを飲みませんか。",
    "baseEn": "Won’t you have coffee together after work?",
    "baseKo": "퇴근 후에 함께 커피 한잔하지 않으시겠습니까?",
    "variationGoalEn": "Using the structure 〜ませんか from the model sentence, write your own parallel sentence for this situation: It is Friday afternoon and you want to invite a coworker for coffee after work. (Write a polite invitation using いっしょに and 〜ませんか.)",
    "variationGoalKo": "기준 문장의 「〜ませんか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 금요일 오후에 퇴근 후 동료와 함께 커피를 마시자고 초대하는 상황입니다. (「いっしょに」와 「〜ませんか」를 사용해 커피를 마시자고 정중하게 초대해 보세요.)",
    "modelAnswerJa": "いっしょにお茶を飲みませんか。",
    "acceptableAlternatives": [
      "今度、映画を見ませんか。"
    ],
    "rubricEn": [
      "Uses 〜ませんか accurately on the ます-stem",
      "Frames a courteous, non-imposing invitation"
    ],
    "rubricKo": [
      "ます어간에 「ませんか」를 정확히 결합함",
      "부담을 주지 않는 정중한 초대 문장으로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u05-g038",
    "level": "A1.2",
    "unitId": "a12-u05",
    "targetId": "G038",
    "baseJa": "少し休みましょう。",
    "baseEn": "Let’s take a short break.",
    "baseKo": "조금 쉽시다.",
    "variationGoalEn": "Using the structure 〜ましょう from the model sentence, write your own parallel sentence for this situation: You and your study group have been reading for two hours and everyone looks tired. (Suggest taking a short break using 〜ましょう.)",
    "variationGoalKo": "기준 문장의 「〜ましょう」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 스터디 모임에서 두 시간 동안 공부해 다들 피곤해 보이는 상황입니다. (「〜ましょう」를 사용해 잠깐 쉬자고 정중하게 제안해 보세요.)",
    "modelAnswerJa": "ちょっと休みましょう。",
    "acceptableAlternatives": [
      "お茶を飲みましょう。"
    ],
    "rubricEn": [
      "Attaches ましょう accurately to the ます-stem",
      "Matches the collaborative context appropriately"
    ],
    "rubricKo": [
      "ます어간에 「ましょう」를 정확히 결합함",
      "함께 쉬자는 제안 맥락에 자연스럽게 어울림"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u06-g039",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G039",
    "baseJa": "メロンパンを一つと水をください。",
    "baseEn": "Please give me one melonpan and water.",
    "baseKo": "멜론빵 하나와 물을 주세요.",
    "variationGoalEn": "Using the structure 〜をください from the model sentence, write your own parallel sentence for this situation: You are at a neighborhood bakery in Kyoto and want to buy a melonpan and a bottle of water. (Order politely using 〜をください (with or without a counter).)",
    "variationGoalKo": "기준 문장의 「〜をください」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 교토 동네 빵집에서 멜론빵과 물 한 병을 주문하는 상황입니다. (「〜をください」를 사용해 정중하게 주문해 보세요.)",
    "modelAnswerJa": "すみません、このケーキを二つください。",
    "acceptableAlternatives": [
      "コーヒーを一杯ください。"
    ],
    "rubricEn": [
      "Uses をください accurately for tangible items",
      "Places quantity counter after を naturally"
    ],
    "rubricKo": [
      "물건 요청에 「をください」를 정확히 사용함",
      "수량을 「を」 뒤에 자연스럽게 배치함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u06-g040",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G040",
    "baseJa": "はがきを二枚とアイスティーを一杯ください。",
    "baseEn": "Please give me two postcards and one cup of iced tea.",
    "baseKo": "엽서 두 장과 아이스티 한 잔을 주세요.",
    "variationGoalEn": "Using the structure 〜つ・〜枚・〜本・〜杯 from the model sentence, write your own parallel sentence for this situation: At a stationery and cafe counter, you are buying two postcards and one cup of iced tea. (Order or state your purchase using at least two different counters (枚, 本, 杯, or つ).)",
    "variationGoalKo": "기준 문장의 「〜つ・〜枚・〜本・〜杯」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 문구·카페 매장에서 엽서 2장과 아이스티 1잔을 사는 상황입니다. (「枚·本·杯·つ」 중 두 가지 조수사를 사용해 구매할 물건을 말해 보세요.)",
    "modelAnswerJa": "切手を三枚買いました。",
    "acceptableAlternatives": [
      "ペンを二本ください。"
    ],
    "rubricEn": [
      "Matches each object to the right geometric counter",
      "Applies accurate phonetic readings (e.g., いっぱい)"
    ],
    "rubricKo": [
      "사물 형태에 맞는 조수사를 정확히 선택함",
      "음운 변화 읽기(いっぱい 등)를 올바르게 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u07-g042",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G042",
    "baseJa": "今、カフェで本を読んでいます。",
    "baseEn": "Right now, I am reading a book at a cafe.",
    "baseKo": "지금 카페에서 책을 읽고 있습니다.",
    "variationGoalEn": "Using the structure 〜ています (ongoing) from the model sentence, write your own parallel sentence for this situation: A friend messages you asking what you are doing right now at the cafe. (Reply politely describing what you are currently doing using 今 and 〜ています.)",
    "variationGoalKo": "기준 문장의 「〜ています (ongoing)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 카페에서 지금 무엇을 하고 있는지 메시지로 묻는 상황입니다. (「今」과 「〜ています」를 사용해 지금 하고 있는 동작을 답해 보세요.)",
    "modelAnswerJa": "今、コーヒーを飲んでいます。",
    "acceptableAlternatives": [
      "今、友達を待っています。"
    ],
    "rubricEn": [
      "Uses accurate て-form + います for ongoing action",
      "Marks action location with で"
    ],
    "rubricKo": [
      "정확한 て형에 「います」를 결합해 진행상을 표현함",
      "동작 장소 조사 「で」를 올바르게 사용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u07-g043",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G043",
    "baseJa": "今、大阪に住んでいます。でも、その公園は知りません。",
    "baseEn": "I live in Osaka now. However, I do not know that park.",
    "baseKo": "지금 오사카에 살고 있습니다. 하지만 그 공원은 모릅니다.",
    "variationGoalEn": "Using the structure 住んでいます・知っています・持っています from the model sentence, write your own parallel sentence for this situation: At a community welcome event, someone asks where you live and whether you know a nearby park. (Answer using 住んでいます and either 知っています or 知りません.)",
    "variationGoalKo": "기준 문장의 「住んでいます・知っています・持っています」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동네 환영 모임에서 어디에 사는지, 근처 공원을 아는지 묻는 상황입니다. (「住んでいます」와 「知っています / 知りません」을 사용해 답해 보세요.)",
    "modelAnswerJa": "駅の近くに住んでいます。そのカフェを知っています。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses に with 住んでいます",
      "Applies the 知っています / 知りません polarity rule accurately"
    ],
    "rubricKo": [
      "「住んでいます」에 조사 「に」를 정확히 결합함",
      "「知っています / 知りません」 부정 비대칭을 올바르게 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u08-g045",
    "level": "A1.2",
    "unitId": "a12-u08",
    "targetId": "G045",
    "baseJa": "次の休みに、京都でおいしい抹茶を飲みたいです。",
    "baseEn": "On my next vacation, I want to drink delicious matcha in Kyoto.",
    "baseKo": "다음 휴가에는 교토에서 맛있는 말차를 마시고 싶습니다.",
    "variationGoalEn": "Using the structure 〜たいです / 〜たくないです from the model sentence, write your own parallel sentence for this situation: A friend asks what you want to eat or where you want to travel on your next vacation. (Share one thing you want to do (or don’t want to do) using 〜たいです / 〜たくないです.)",
    "variationGoalKo": "기준 문장의 「〜たいです / 〜たくないです」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 다음 휴가에 어디로 여행 가고 싶은지, 무엇을 먹고 싶은지 묻는 상황입니다. (「〜たいです」 또는 「〜たくないです」를 사용해 하고 싶은 일을 말해 보세요.)",
    "modelAnswerJa": "今日は疲れたので、どこへも行きたくないです。",
    "acceptableAlternatives": [
      "新しい映画を見たいです。"
    ],
    "rubricEn": [
      "Attaches たい to the verb ます-stem accurately",
      "Applies い-adjective negation (たくないです) if negated"
    ],
    "rubricKo": [
      "동사 ます어간에 「たい」를 정확히 붙임",
      "부정 시 い형용사 활용(たくないです)을 올바르게 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u08-g046",
    "level": "A1.2",
    "unitId": "a12-u08",
    "targetId": "G046",
    "baseJa": "新しい腕時計が欲しいです。",
    "baseEn": "I want a new wristwatch.",
    "baseKo": "새 손목시계가 갖고 싶습니다.",
    "variationGoalEn": "Using the structure が 欲しいです from the model sentence, write your own parallel sentence for this situation: Your birthday is next week and a close friend asks what kind of gift you want. (Tell them one item you want politely using 〜が 欲しいです.)",
    "variationGoalKo": "기준 문장의 「が 欲しいです」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 다음 주가 생일이라 친한 친구가 어떤 선물을 갖고 싶은지 묻는 상황입니다. (「〜が 欲しいです」를 사용해 갖고 싶은 물건을 정중하게 말해 보세요.)",
    "modelAnswerJa": "軽いノートパソコンが欲しいです。",
    "acceptableAlternatives": [
      "今、暖かいコートが欲しいです。"
    ],
    "rubricEn": [
      "Marks the desired noun with が (not を)",
      "Uses 欲しいです accurately with a noun"
    ],
    "rubricKo": [
      "원하는 명사 뒤에 「が」를 정확히 붙임",
      "명사와 「欲しいです」를 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u09-g047",
    "level": "A1.2",
    "unitId": "a12-u09",
    "targetId": "G047",
    "baseJa": "外はとても寒いですから、バスで行きましょう。",
    "baseEn": "Because it is very cold outside, let’s go by bus.",
    "baseKo": "밖이 매우 추우니까 버스로 갑시다.",
    "variationGoalEn": "Using the structure 〜から (reason) from the model sentence, write your own parallel sentence for this situation: You decline a friend’s offer to walk because it is cold outside and suggest taking a bus instead. (Give a reason and a suggestion or action in one polite sentence using 〜から.)",
    "variationGoalKo": "기준 문장의 「〜から (reason)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 밖이 추워서 걷기보다 버스를 타자고 권유하는 상황입니다. (「〜から」를 사용해 이유와 행동(또는 권유)을 한 문장으로 연결해 보세요.)",
    "modelAnswerJa": "時間がありますから、少し休みましょう。",
    "acceptableAlternatives": [
      "明日、仕事がありますから、早く帰ります。"
    ],
    "rubricEn": [
      "Places reason before から and result after",
      "Attaches から accurately with です/ます"
    ],
    "rubricKo": [
      "이유를 「から」 앞에, 결과를 뒤에 올바르게 배치함",
      "서술어 품사에 맞게 「ですから/ますから」를 정확히 연결함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u09-g048",
    "level": "A1.2",
    "unitId": "a12-u09",
    "targetId": "G048",
    "baseJa": "そのレストランは少し遠いですが、料理はとてもおいしいです。",
    "baseEn": "That restaurant is a bit far, but the food is very delicious.",
    "baseKo": "그 식당은 조금 멀지만 요리는 매우 맛있습니다.",
    "variationGoalEn": "Using the structure 〜が、〜 (contrast) from the model sentence, write your own parallel sentence for this situation: A friend asks about a neighborhood restaurant you visited: the location is a bit far, but the food is delicious. (Describe the restaurant in one polite sentence using 〜が、〜.)",
    "variationGoalKo": "기준 문장의 「〜が、〜 (contrast)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 다녀온 식당에 대해 거리는 조금 멀지만 음식은 아주 맛있다고 소개하는 상황입니다. (「〜が、〜」를 사용해 장단점을 대조하는 정중한 한 문장을 써 보세요.)",
    "modelAnswerJa": "部屋は少し狭いですが、きれいです。",
    "acceptableAlternatives": [
      "すみませんが、ここはどこですか。"
    ],
    "rubricEn": [
      "Matches polite style across both clauses",
      "Uses が cleanly without redundant でも"
    ],
    "rubricKo": [
      "앞뒤 절의 정중 문체를 일치시킴",
      "「でも」 중복 없이 「が」로 자연스럽게 연결함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u10-g049",
    "level": "A1.2",
    "unitId": "a12-u10",
    "targetId": "G049",
    "baseJa": "海と山とどちらが好きですか。",
    "baseEn": "Which do you like better, the sea or the mountains?",
    "baseKo": "바다와 산 중에 어느 쪽을 더 좋아합니까?",
    "variationGoalEn": "Using the structure AとBとどちらが〜ですか from the model sentence, write your own parallel sentence for this situation: You are planning a weekend outing with a friend and want to ask whether they prefer the sea or the mountains. (Ask politely using AとBとどちらが〜ですか.)",
    "variationGoalKo": "기준 문장의 「AとBとどちらが〜ですか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구와 주말 나들이를 계획하며 바다와 산 중 어느 쪽을 좋아하는지 묻는 상황입니다. (「AとBとどちらが〜ですか」를 사용해 두 선택지 중 선호를 물어보세요.)",
    "modelAnswerJa": "犬と猫とどちらが好きですか。",
    "acceptableAlternatives": [
      "バスと電車とどちらが速いですか。"
    ],
    "rubricEn": [
      "Uses どちらが (not どれ or どちらは) for two choices",
      "Forms a clear polite question"
    ],
    "rubricKo": [
      "두 대상 비교에 「どちらが」를 정확히 선택함",
      "정중한 비교 의문문으로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a12-u10-g050",
    "level": "A1.2",
    "unitId": "a12-u10",
    "targetId": "G050",
    "baseJa": "電車のほうが便利です。",
    "baseEn": "The train is more convenient.",
    "baseKo": "전철 쪽이 더 편리합니다.",
    "variationGoalEn": "Using the structure 〜のほうが〜です from the model sentence, write your own parallel sentence for this situation: A friend asks whether trains or buses are more convenient in your city. (Answer politely choosing one side using 〜のほうが〜です.)",
    "variationGoalKo": "기준 문장의 「〜のほうが〜です」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 당신이 사는 도시에서 전철과 버스 중 어느 쪽이 더 편리한지 묻는 상황입니다. (「〜のほうが〜です」를 사용해 한쪽이 더 편리하다고 정중하게 답해 보세요.)",
    "modelAnswerJa": "バスのほうが安いです。",
    "acceptableAlternatives": [
      "電車のほうがずっと速いです。"
    ],
    "rubricEn": [
      "Includes の between the noun and ほうが",
      "Uses が (not は) on ほうが cleanly"
    ],
    "rubricKo": [
      "명사와 「ほうが」 사이에 「の」를 정확히 넣음",
      "「のほうが」와 형용사 서술어를 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u01-g051",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "baseJa": "今日、カフェに行く？",
    "baseEn": "Are you going to the cafe today?",
    "baseKo": "오늘 카페 가?",
    "variationGoalEn": "Using the structure 普通形 (Plain form) from the model sentence, write your own parallel sentence for this situation: You are texting a close Japanese friend to ask if they are going to the cafe today. (Write a short casual question using plain form without か (use rising tone / ？).)",
    "variationGoalKo": "기준 문장의 「普通形 (Plain form)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친한 일본인 친구에게 오늘 카페에 가는지 반말 문자로 묻는 상황입니다. (「か」 없이 보통형으로 친근한 질문 문장을 써 보세요.)",
    "modelAnswerJa": "明日、暇？",
    "acceptableAlternatives": [
      "昼ごはん、もう食べた？"
    ],
    "rubricEn": [
      "Uses accurate plain verb/adjective form",
      "Omits blunt か in casual peer question"
    ],
    "rubricKo": [
      "정확한 보통형을 사용함",
      "친한 사이의 질문에서 거친 「か」를 생략함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u01-g052",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G052",
    "baseJa": "六時に家に帰って、晩ごはんを食べる。",
    "baseEn": "I go home at six and eat dinner.",
    "baseKo": "6시에 집에 돌아가서 저녁을 먹어.",
    "variationGoalEn": "Using the structure 五段・一段動詞分類 from the model sentence, write your own parallel sentence for this situation: You want to explain your evening habit to a friend using one godan verb (帰る or 走る) and one ichidan verb (食べる or 見る) in plain form. (Write a short plain-form sentence combining one tricky godan verb (e.g., 帰る/走る) and one ichidan verb.)",
    "variationGoalKo": "기준 문장의 「五段・一段動詞分類」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친한 친구에게 5단 동사(帰る·走る 등)와 1단 동사(食べる·見る 등)를 하나씩 써서 저녁 습관을 말하는 상황입니다. (5단 동사(帰る·走る·入る 등)와 1단 동사를 활용해 짧은 보통체 문장을 써 보세요.)",
    "modelAnswerJa": "毎朝公園を走って、シャワーを浴びる。",
    "acceptableAlternatives": [
      "部屋に入って、すぐテレビを見る。"
    ],
    "rubricEn": [
      "Applies godan conjugation accurately (帰る→帰って, 走る→走って)",
      "Applies ichidan conjugation accurately (食べる, 浴びる)"
    ],
    "rubricKo": [
      "5단 동사 활용(帰る→帰って 등)을 정확히 적용함",
      "1단 동사 활용을 정확히 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u02-g054",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G054",
    "baseJa": "平日はお酒を飲まないし、お菓子も買わない。",
    "baseEn": "On weekdays I don’t drink alcohol, and I don’t buy snacks either.",
    "baseKo": "평일에는 술도 안 마시고 과자도 안 사.",
    "variationGoalEn": "Using the structure ない形 (Plain negative) from the model sentence, write your own parallel sentence for this situation: You are chatting with a close friend about things you don’t do on weekdays (like not drinking alcohol or not buying snacks). (Write one casual sentence using a godan verb (especially ending in う or む) in the ない-form.)",
    "variationGoalKo": "기준 문장의 「ない形 (Plain negative)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친한 친구에게 평일에 하지 않는 일(술을 안 마신다, 과자를 안 산다 등)을 반말로 말하는 상황입니다. (5단 동사(う·む 어미 포함)의 「ない형」을 사용해 평일 습관을 반말로 써 보세요.)",
    "modelAnswerJa": "夜はコーヒーを飲まない。",
    "acceptableAlternatives": [
      "明日は学校に行かないよ。"
    ],
    "rubricEn": [
      "Applies a-row / わ-row godan shift accurately",
      "Uses plain register consistently without mixing ます"
    ],
    "rubricKo": [
      "5단 동사 a단/わ단 변화를 정확히 적용함",
      "정중형과 섞지 않고 보통체로 일관되게 작성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u02-g055",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G055",
    "baseJa": "昨日、新しい本を買ったよ。カフェでコーヒーも飲んだ。",
    "baseEn": "Yesterday I bought a new book. I also drank coffee at a cafe.",
    "baseKo": "어제 새 책을 샀어. 카페에서 커피도 마셨어.",
    "variationGoalEn": "Using the structure た形 (Plain past) from the model sentence, write your own parallel sentence for this situation: You are texting a close friend about what you bought and ate yesterday. (Write a casual past-tense message using at least two た-form verbs (including a voiced -んだ or -いだ verb if possible).)",
    "variationGoalKo": "기준 문장의 「た形 (Plain past)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친한 친구에게 어제 무엇을 샀고 무엇을 먹었는지 반말로 톡을 보내는 상황입니다. (た형 동사 두 개 이상을 사용해 어제 한 일을 반말로 써 보세요.)",
    "modelAnswerJa": "昨日、プールで泳いだ。それからラーメンを食べた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Applies て→た / で→だ voicing rules accurately",
      "Maintains casual plain register"
    ],
    "rubricKo": [
      "て→た / で→だ 탁음 규칙을 정확히 적용함",
      "보통체 문체를 일관되게 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u03-g057",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G057",
    "baseJa": "日本語の勉強を始めてから、もう一年になります。",
    "baseEn": "It has already been one year since I started studying Japanese.",
    "baseKo": "일본어 공부를 시작한 지 벌써 1년이 됩니다.",
    "variationGoalEn": "Using the structure 〜てから from the model sentence, write your own parallel sentence for this situation: At an alumni meetup, someone asks how long it has been since you started learning Japanese or moved to your current city. (Answer using 〜てから to express elapsed time (or a careful sequential prerequisite).)",
    "variationGoalKo": "기준 문장의 「〜てから」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동창 모임에서 일본어를 시작한 지(또는 현재 도시에 이사 온 지) 얼마나 되었는지 묻는 상황입니다. (「〜てから」를 사용해 경과 시간(\"~한 지 ~이 되었다\")이나 선행 조건을 말해 보세요.)",
    "modelAnswerJa": "この町に引っ越してから、二年たちました。",
    "acceptableAlternatives": [
      "よく調べてから、申し込みます。"
    ],
    "rubricEn": [
      "Uses て-form + から (not た-form + から)",
      "Expresses genuine elapsed time or strict prerequisite cleanly"
    ],
    "rubricKo": [
      "「〜たから」가 아닌 「〜てから」를 정확히 사용함",
      "시간 경과나 선행 조건을 자연스럽게 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u03-g058",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G058",
    "baseJa": "雨の日曜日は、家で映画を見たり、お菓子を作ったりします。",
    "baseEn": "On rainy Sundays, I do things like watch movies and make sweets at home.",
    "baseKo": "비 오는 일요일에는 집에서 영화를 보거나 과자를 만들거나 합니다.",
    "variationGoalEn": "Using the structure 〜たり〜たりする from the model sentence, write your own parallel sentence for this situation: A friend asks what you usually do on a rainy Sunday at home. (List two representative activities using 〜たり〜たりします.)",
    "variationGoalKo": "기준 문장의 「〜たり〜たりする」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 비 오는 일요일에 집에서 보통 무엇을 하며 보내는지 묻는 상황입니다. (「〜たり〜たりします」를 사용해 대표적인 활동 두 가지를 말해 보세요.)",
    "modelAnswerJa": "休みの日は本を読んだり、友達と電話したりします。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Forms た/だ + り accurately on both verbs",
      "Closes the clause with する/します/しました"
    ],
    "rubricKo": [
      "두 동사의 た/だ+り 활용을 정확히 적용함",
      "문장 끝에 「します/する」를 빠뜨리지 않음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u04-g060",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G060",
    "baseJa": "ここで写真を撮らないでください。",
    "baseEn": "Please do not take photos here.",
    "baseKo": "여기에서 사진을 찍지 말아 주세요.",
    "variationGoalEn": "Using the structure 〜ないでください from the model sentence, write your own parallel sentence for this situation: You are guiding a visitor through a historic wooden temple where flash photography is not requested, or reassuring a nervous friend before a presentation. (Write one polite negative request using 〜ないでください.)",
    "variationGoalKo": "기준 문장의 「〜ないでください」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 목조 사찰에서 사진 촬영 자제를 정중히 안내하거나, 발표를 앞둔 친구에게 무리하지 말라고 말하는 상황입니다. (「〜ないでください」를 사용해 정중하게 자제나 안심을 요청해 보세요.)",
    "modelAnswerJa": "あまり無理をしないでください。",
    "acceptableAlternatives": [
      "傘を忘れないでください。"
    ],
    "rubricEn": [
      "Forms the ない-form accurately before でください",
      "Includes で between ない and ください"
    ],
    "rubricKo": [
      "동사의 ない형을 정확히 활용함",
      "「ない」와 「ください」 사이에 「で」를 빠뜨리지 않음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u04-g061",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G061",
    "baseJa": "すみませんが、写真を一枚撮ってくれませんか。",
    "baseEn": "Excuse me, would you mind taking a photo for me?",
    "baseKo": "실례지만 사진 한 장만 찍어 주시겠어요?",
    "variationGoalEn": "Using the structure 〜てくれませんか from the model sentence, write your own parallel sentence for this situation: You are visiting a city for the first time and want to ask a peer to take a photo of you or show you how to use a ticket machine. (Make a courteous favor request using 〜てくれませんか.)",
    "variationGoalKo": "기준 문장의 「〜てくれませんか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료나 동년배에게 사진을 찍어 달라고 하거나 표 사는 법을 알려 달라고 부탁하는 상황입니다. (「〜てくれませんか」를 사용해 정중하게 부탁해 보세요.)",
    "modelAnswerJa": "ちょっとこの漢字を教えてくれませんか。",
    "acceptableAlternatives": [
      "窓を開けてくれませんか。"
    ],
    "rubricEn": [
      "Uses accurate て-form + くれませんか (including か)",
      "Frames the favor politely with a soft opener"
    ],
    "rubricKo": [
      "정확한 て형에 「くれませんか(か 포함)」를 결합함",
      "부드러운 말머리로 자연스럽게 부탁함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u05-g063",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G063",
    "baseJa": "すみません、ここで写真を撮ってもいいですか。",
    "baseEn": "Excuse me, may I take a photo here?",
    "baseKo": "실례지만 여기에서 사진을 찍어도 됩니까?",
    "variationGoalEn": "Using the structure 〜てもいいですか from the model sentence, write your own parallel sentence for this situation: You are visiting a craft gallery and want to ask the staff if it is okay to take a photo or sit on a bench. (Ask politely for permission using 〜てもいいですか (or 〜でもいいですか).)",
    "variationGoalKo": "기준 문장의 「〜てもいいですか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 공예 갤러리에서 직원에게 사진을 찍어도 되는지, 혹은 창문을 열어도 되는지 허가를 구하는 상황입니다. (「〜てもいいですか / 〜でもいいですか」를 사용해 정중하게 허가를 구해 보세요.)",
    "modelAnswerJa": "ここに座ってもいいですか。",
    "acceptableAlternatives": [
      "この本を読んでもいいですか。"
    ],
    "rubricEn": [
      "Conjugates the て/で-form accurately",
      "Attaches もいいですか cleanly to ask permission"
    ],
    "rubricKo": [
      "て/で형을 정확히 활용함",
      "「もいいですか」를 올바르게 붙여 허가를 요청함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u05-g064",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G064",
    "baseJa": "この部屋で電話をかけてはいけません。",
    "baseEn": "You must not make phone calls in this room.",
    "baseKo": "이 방에서는 전화를 걸어서는 안 됩니다.",
    "variationGoalEn": "Using the structure 〜てはいけません from the model sentence, write your own parallel sentence for this situation: You are explaining the quiet-zone rules of a museum or hospital ward to a visitor. (State one clear rule politely using 〜てはいけません (or 〜ではいけません).)",
    "variationGoalKo": "기준 문장의 「〜てはいけません」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 미술관 전시실이나 병원 구역의 금지 규칙을 방문객에게 설명하는 상황입니다. (「〜てはいけません / 〜ではいけません」을 사용해 금지 규칙 한 가지를 안내해 보세요.)",
    "modelAnswerJa": "美術館の中で絵に触ってはいけません。",
    "acceptableAlternatives": [
      "ここでたばこを吸ってはいけません。"
    ],
    "rubricEn": [
      "Uses はいけません (not いきません / いいません)",
      "Forms the て/で-form accurately"
    ],
    "rubricKo": [
      "「はいけません」을 정확히 표기·사용함",
      "동사의 て/で형을 올바르게 활용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u06-g066",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G066",
    "baseJa": "今、デザイン会社で働いています。週末はヨガを習っています。",
    "baseEn": "Right now I work at a design company. On weekends I take yoga lessons.",
    "baseKo": "지금 디자인 회사에서 일하고 있습니다. 주말에는 요가를 배우고 있습니다.",
    "variationGoalEn": "Using the structure 〜ている (habitual) from the model sentence, write your own parallel sentence for this situation: At a networking event, someone asks what you do for a living and what hobbies or routines you keep up these days. (Describe your current work/study or regular weekly routine using habitual 〜ている / 〜ています.)",
    "variationGoalKo": "기준 문장의 「〜ている (habitual)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 모임에서 현재 무슨 일을 하고 있는지, 요즘 꾸준히 하는 취미가 무엇인지 묻는 상황입니다. (습관·직업의 「〜ている / 〜ています」를 사용해 현재 하는 일이나 꾸준한 루틴을 말해 보세요.)",
    "modelAnswerJa": "最近、毎朝六時に起きて散歩しています。",
    "acceptableAlternatives": [
      "大学で建築を勉強しています。"
    ],
    "rubricEn": [
      "Uses 〜ている/ています for ongoing occupation or repeated habit",
      "Pairs accurately with で for workplace/activity venue"
    ],
    "rubricKo": [
      "직업·반복 습관에 「〜ている/ています」를 정확히 사용함",
      "활동 장소 조사 「で」를 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u06-g067",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G067",
    "baseJa": "会議室の電気がついていますよ。窓も開いています。",
    "baseEn": "The meeting room lights are on. The window is open too.",
    "baseKo": "회의실 불이 켜져 있어요. 창문도 열려 있습니다.",
    "variationGoalEn": "Using the structure 〜ている (resultant state) from the model sentence, write your own parallel sentence for this situation: You walk into an empty meeting room and notice the lights are on and a window is open (or a chair is broken). (Describe the state you see politely using an intransitive verb + ています.)",
    "variationGoalKo": "기준 문장의 「〜ている (resultant state)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 빈 회의실에 들어갔더니 전등이 켜져 있고 창문이 열려 있는(또는 의자가 고장 나 있는) 것을 발견한 상황입니다. (자동사 + 「ています」를 사용해 눈에 보이는 결과 상태를 정중하게 말해 보세요.)",
    "modelAnswerJa": "あ、財布が落ちていますよ。",
    "acceptableAlternatives": [
      "このコピー機は壊れています。"
    ],
    "rubricEn": [
      "Selects an intransitive change-of-state verb (開く, つく, 壊れる, 落ちる)",
      "Marks the observed state accurately with が + 〜ています"
    ],
    "rubricKo": [
      "변화 자동사(開く·つく·壊れる 등)를 정확히 선택함",
      "조사 「が」와 결과 상태 「〜ています」를 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u07-g069",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G069",
    "baseJa": "温泉に入ったことがあります。とても気持ちよかったです。",
    "baseEn": "I have been in a hot spring before. It felt wonderful.",
    "baseKo": "온천에 들어가 본 적이 있습니다. 정말 기분이 좋았습니다.",
    "variationGoalEn": "Using the structure 〜たことがある from the model sentence, write your own parallel sentence for this situation: At a cultural exchange dinner, someone asks if you have ever visited a Japanese hot spring or tried calligraphy. (Share one real or realistic past experience politely using 〜たことがあります.)",
    "variationGoalKo": "기준 문장의 「〜たことがある」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 문화 교류 식사 자리에서 온천이나 서예 등을 경험해 본 적이 있는지 묻는 상황입니다. (「〜たことがあります」를 사용해 해 본 적이 있는 경험을 말해 보세요.)",
    "modelAnswerJa": "一度だけ北海道へ行ったことがあります。",
    "acceptableAlternatives": [
      "自分で寿司を作ったことがあります。"
    ],
    "rubricEn": [
      "Uses plain た/だ-form directly before ことがあります",
      "Chooses an appropriate experiential topic rather than a trivial recent chore"
    ],
    "rubricKo": [
      "「ことがあります」 앞에 보통 た/だ형을 정확히 결합함",
      "경험 표현에 어울리는 주제를 자연스럽게 서술함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u07-g070",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G070",
    "baseJa": "私は一度もスノーボードをしたことがありません。",
    "baseEn": "I have never snowboarded even once.",
    "baseKo": "저는 한 번도 스노보드를 타 본 적이 없습니다.",
    "variationGoalEn": "Using the structure 〜たことがない from the model sentence, write your own parallel sentence for this situation: Friends are talking about winter sports or regional Japanese dishes you have never tried. (State politely that you have never tried it using 一度も and 〜たことがありません.)",
    "variationGoalKo": "기준 문장의 「〜たことがない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구들이 겨울 스포츠나 일본 지방 음식 이야기를 하는데 당신은 한 번도 해 본 적이 없는 상황입니다. (「一度も」와 「〜たことがありません」을 사용해 한 번도 해 본 적이 없다고 말해 보세요.)",
    "modelAnswerJa": "まだ北海道へ行ったことがありません。",
    "acceptableAlternatives": [
      "一度も生魚を食べたことがありません。"
    ],
    "rubricEn": [
      "Keeps the verb in affirmative た-form",
      "Negates only the final ありません/ない with 一度も"
    ],
    "rubricKo": [
      "앞 동사를 긍정 た형으로 유지함",
      "「一度も」와 「ことがありません」을 정확히 호응시킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u08-g072",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G072",
    "baseJa": "犬が外へ出たがっていますよ。",
    "baseEn": "The dog wants to go outside.",
    "baseKo": "강아지가 밖으로 나가고 싶어 해요.",
    "variationGoalEn": "Using the structure 〜たがる / 〜たがっている from the model sentence, write your own parallel sentence for this situation: Your friend’s dog keeps looking at the door because it wants to go outside, or your younger sibling really wants to visit Tokyo. (Report a third person’s (or pet’s) desire politely using 〜たがっています.)",
    "variationGoalKo": "기준 문장의 「〜たがる / 〜たがっている」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동생이 도쿄에 가고 싶어 하거나 반려견이 산책하러 나가고 싶어 하는 모습을 친구에게 전하는 상황입니다. (「〜たがっています」를 사용해 가족이나 친구의 욕구를 정중하게 전해 보세요.)",
    "modelAnswerJa": "姉は京都の古いお寺を見たがっています。",
    "acceptableAlternatives": [
      "子どもが甘いお菓子を食べたがっています。"
    ],
    "rubricEn": [
      "Uses 〜たがっています exclusively for a 3rd-person subject",
      "Marks any direct object with を (never が)"
    ],
    "rubricKo": [
      "3인칭 주어에 「〜たがっています」를 정확히 사용함",
      "직접 목적어 조사를 「を」로 올바르게 표시함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u08-g073",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G073",
    "baseJa": "明日は雨が降らないでほしいです。",
    "baseEn": "I hope it does not rain tomorrow.",
    "baseKo": "내일은 비가 오지 않았으면 좋겠습니다.",
    "variationGoalEn": "Using the structure 〜てほしい from the model sentence, write your own parallel sentence for this situation: Tomorrow is your outdoor picnic, and you hope it doesn’t rain—or you want a close friend to come to your concert. (Express your wish for someone else (or the weather) using 〜てほしいです or 〜ないでほしいです.)",
    "variationGoalKo": "기준 문장의 「〜てほしい」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 내일 야외 소풍이라 비가 오지 않았으면 좋겠거나, 친한 친구가 내 발표회에 와 주었으면 하는 상황입니다. (「〜てほしいです」 또는 「〜ないでほしいです」를 사용해 타인이나 날씨에 대한 바람을 말해 보세요.)",
    "modelAnswerJa": "友達にもっと日本語で話してほしいです。",
    "acceptableAlternatives": [
      "体に気をつけてほしいです。"
    ],
    "rubricEn": [
      "Uses て-form (affirmative) or ないで (negative) before ほしい",
      "Marks a human agent with に or weather event with が accurately"
    ],
    "rubricKo": [
      "긍정 て형 또는 부정 ないで 뒤에 「ほしい」를 정확히 결합함",
      "사람 행위자 「に」 또는 자연현상 「が」를 올바르게 선택함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u09-g075",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G075",
    "baseJa": "私は日本語と韓国語が話せます。",
    "baseEn": "I can speak Japanese and Korean.",
    "baseKo": "저는 일본어와 한국어를 말할 수 있습니다.",
    "variationGoalEn": "Using the structure 可能形 (Potential form) from the model sentence, write your own parallel sentence for this situation: At a job interview or language meetup, you want to explain what languages you can speak/read or what foods you can eat. (Write one polite sentence using a verb potential form (marking the object with が).)",
    "variationGoalKo": "기준 문장의 「可能形 (Potential form)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 면접이나 모임에서 어떤 언어를 말·읽기 할 수 있는지, 또는 매운 음식을 먹을 수 있는지 소개하는 상황입니다. (동사 가능형과 조사 「が」를 사용해 할 수 있는 일을 정중하게 말해 보세요.)",
    "modelAnswerJa": "辛い料理も食べられます。",
    "acceptableAlternatives": [
      "このアプリで電車の時間が調べられます。"
    ],
    "rubricEn": [
      "Forms godan/ichidan potential accurately without -ります errors",
      "Marks the object cleanly with が"
    ],
    "rubricKo": [
      "5단·1단 가능형을 정확히 활용함",
      "목적어 조사 「が」를 자연스럽게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u09-g076",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G076",
    "baseJa": "この図書館では無料でWi-Fiを使うことができます。",
    "baseEn": "You can use Wi-Fi for free at this library.",
    "baseKo": "이 도서관에서는 무료로 와이파이를 사용할 수 있습니다.",
    "variationGoalEn": "Using the structure 〜ことができる from the model sentence, write your own parallel sentence for this situation: You are explaining to a visitor what services are available at your local library or community center. (Write one clear polite sentence using Verb-る + ことができます (or ことができません).)",
    "variationGoalKo": "기준 문장의 「〜ことができる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 방문객에게 지역 도서관이나 센터에서 이용할 수 있는 기능을 안내하는 상황입니다. (「동사 사전형 + ことができます / ことができません」을 사용해 시설 이용 가능 사항을 안내해 보세요.)",
    "modelAnswerJa": "ここで本を十冊まで借りることができます。",
    "acceptableAlternatives": [
      "私はまだ長い漢字の本を読むことができません。"
    ],
    "rubricEn": [
      "Uses dictionary form (never potential or ます-form) before ことができる",
      "Uses こと (not の) cleanly"
    ],
    "rubricKo": [
      "「ことができる」 앞에 동사 사전형을 정확히 배치함",
      "이중 가능이나 「のができる」 오류 없이 정확히 구성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u10-g078",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G078",
    "baseJa": "次の連休は、実家に帰ってゆっくり休むつもりです。",
    "baseEn": "During the next long weekend, I intend to go back to my parents’ home and rest well.",
    "baseKo": "다음 연휴에는 본가에 돌아가서 푹 쉴 생각입니다.",
    "variationGoalEn": "Using the structure 〜つもりだ from the model sentence, write your own parallel sentence for this situation: A friend asks what you plan to do during the upcoming long holiday weekend. (State a firm personal plan (either to do something or to skip something) using 〜つもりです.)",
    "variationGoalKo": "기준 문장의 「〜つもりだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 다가오는 연휴에 무엇을 할 계획인지 친구가 묻는 상황입니다. (「〜つもりです」를 사용해 확실히 정한 연휴 계획을 말해 보세요.)",
    "modelAnswerJa": "今度の休みは、どこへも行かないつもりです。",
    "acceptableAlternatives": [
      "来年、日本語の試験を受けるつもりです。"
    ],
    "rubricEn": [
      "Connects plain dictionary or ない-form directly to つもりです",
      "Expresses a controllable personal future plan"
    ],
    "rubricKo": [
      "사전형/ない형에 「つもりです」를 정확히 연결함",
      "화자가 통제할 수 있는 개인 계획을 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u10-g079",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G079",
    "baseJa": "来週の水曜日に大阪へ出張する予定です。",
    "baseEn": "I am scheduled to go on a business trip to Osaka next Wednesday.",
    "baseKo": "다음 주 수요일에 오사카로 출장 갈 예정입니다.",
    "variationGoalEn": "Using the structure 〜予定だ from the model sentence, write your own parallel sentence for this situation: A team lead asks when your project team will hold the next meeting or when you are scheduled to visit Osaka. (State a confirmed schedule politely using Verb-る + 予定です or Noun + の予定です.)",
    "variationGoalKo": "기준 문장의 「〜予定だ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 팀장이 다음 회의 예정 시각이나 오사카 출장 일정을 묻는 상황입니다. (「동사 사전형 + 予定です」 또는 「명사 + の予定です」를 사용해 확정 일정을 답해 보세요.)",
    "modelAnswerJa": "次の会議は午後二時の予定です。",
    "acceptableAlternatives": [
      "三時に空港に着く予定です。"
    ],
    "rubricEn": [
      "Connects dictionary verb directly or noun via の to 予定です",
      "Fits an objective, scheduled context accurately"
    ],
    "rubricKo": [
      "동사 사전형 또는 명사+「の」를 「予定です」와 정확히 결합함",
      "객관적 일정 안내 맥락에 자연스럽게 어울림"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u11-g081",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G081",
    "baseJa": "飛行機より新幹線のほうが便利です。",
    "baseEn": "The Shinkansen is more convenient than an airplane.",
    "baseKo": "비행기보다 신칸센 쪽이 편리합니다.",
    "variationGoalEn": "Using the structure AよりBのほうが from the model sentence, write your own parallel sentence for this situation: A friend is deciding whether to take the Shinkansen or an airplane between Tokyo and Osaka. (Compare two transport options, seasons, or cities in one sentence using AよりBのほうが〜.)",
    "variationGoalKo": "기준 문장의 「AよりBのほうが」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 도쿄-오사카 이동 수단으로 신칸센과 비행기를 비교하며 의견을 묻는 상황입니다. (「AよりBのほうが〜」를 사용해 두 대상을 비교하는 정중한 문장을 써 보세요.)",
    "modelAnswerJa": "夏より秋のほうがずっと涼しいです。",
    "acceptableAlternatives": [
      "電車よりバスのほうが安いです。"
    ],
    "rubricEn": [
      "Attaches より to the baseline and のほうが to the higher-scoring item",
      "Matches adjective register cleanly"
    ],
    "rubricKo": [
      "비교 기준에 「より」, 우위 대상에 「のほうが」를 정확히 붙임",
      "자연스러운 정중 비교 문장으로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u11-g082",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G082",
    "baseJa": "東京は北海道ほど寒くないです。",
    "baseEn": "Tokyo is not as cold as Hokkaido.",
    "baseKo": "도쿄는 홋카이도만큼 춥지 않습니다.",
    "variationGoalEn": "Using the structure 〜ほど〜ない from the model sentence, write your own parallel sentence for this situation: A friend worries that winter in your city is freezing cold like Hokkaido, and you want to reassure them it isn’t as cold as Hokkaido. (Write one polite negative comparison sentence using 〜ほど〜ないです / 〜ではありません.)",
    "variationGoalKo": "기준 문장의 「〜ほど〜ない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 당신이 사는 도시가 홋카이도처럼 엄청 추울까 봐 걱정하자, 그만큼 춥지는 않다고 안심시키는 상황입니다. (「AはBほど〜くないです / 〜ではありません」을 사용해 비교 부정 문장을 써 보세요.)",
    "modelAnswerJa": "このテストは先週のテストほど難しくありませんでした。",
    "acceptableAlternatives": [
      "今日は昨日ほど忙しくないです。"
    ],
    "rubricEn": [
      "Attaches ほど to the higher-degree standard",
      "Pairs ほど strictly with a negative predicate"
    ],
    "rubricKo": [
      "정도가 더 큰 기준 뒤에 「ほど」를 정확히 붙임",
      "부정 서술어와 정확히 호응시킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u12-g084",
    "level": "A2.1",
    "unitId": "a21-u12",
    "targetId": "G084",
    "baseJa": "お腹すいたね。ラーメン食べよう！",
    "baseEn": "I’m hungry, huh. Let’s eat ramen!",
    "baseKo": "배고프다. 라멘 먹자!",
    "variationGoalEn": "Using the structure 意向形 (Volitional) from the model sentence, write your own parallel sentence for this situation: You and your close friend just finished class and are both hungry. (Suggest casually eating ramen or going to a cafe using the plain volitional form (with or without か).)",
    "variationGoalKo": "기준 문장의 「意向形 (Volitional)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친한 친구와 수업이 막 끝나서 둘 다 배가 고픈 상황입니다. (보통체 의향형(또는 의향형+か)을 사용해 친구에게 함께 먹자고 제안해 보세요.)",
    "modelAnswerJa": "駅前のカフェに行こうか？",
    "acceptableAlternatives": [
      "そろそろ家に帰ろう。"
    ],
    "rubricEn": [
      "Applies godan/ichidan/irregular volitional rules accurately",
      "Maintains casual peer register appropriately"
    ],
    "rubricKo": [
      "동사 그룹별 의향형 규칙을 정확히 적용함",
      "친구 사이의 자연스러운 반말 문체로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a21-u12-g085",
    "level": "A2.1",
    "unitId": "a21-u12",
    "targetId": "G085",
    "baseJa": "冷たい麦茶はどうですか。",
    "baseEn": "How about some cold barley tea?",
    "baseKo": "시원한 보리차는 어떠세요?",
    "variationGoalEn": "Using the structure 〜はどうですか from the model sentence, write your own parallel sentence for this situation: A friend visits your apartment on a hot afternoon, or a coworker asks where you should go for lunch today. (Make a polite offer or suggestion using 〜はどうですか (or 〜はいかがですか).)",
    "variationGoalKo": "기준 문장의 「〜はどうですか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 더운 오후에 집에 온 손님에게 시원한 차를 권하거나, 동료에게 점심 메뉴를 제안하는 상황입니다. (「〜はどうですか」 또는 「〜はいかがですか」를 사용해 정중하게 권유·제안해 보세요.)",
    "modelAnswerJa": "今日のお昼は、駅前のそば屋さんはどうですか。",
    "acceptableAlternatives": [
      "コーヒーはいかがですか。"
    ],
    "rubricEn": [
      "Marks the proposed option with topic は",
      "Uses どうですか/いかがですか naturally for an offer or suggestion"
    ],
    "rubricKo": [
      "제안 대상에 「は」를 정확히 붙임",
      "부담 없는 정중 권유 표현으로 자연스럽게 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u01-g086",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G086",
    "baseJa": "頭が痛いので、今日は少し早く帰ってもいいですか。",
    "baseEn": "Because I have a headache, may I go home a little early today?",
    "baseKo": "머리가 아파서 오늘은 조금 일찍 돌아가도 될까요?",
    "variationGoalEn": "Using the structure 〜ので from the model sentence, write your own parallel sentence for this situation: You caught a mild cold and need to send a polite message to your teacher or supervisor explaining why you must leave early. (Write one courteous explanation sentence using 〜ので (or なので).)",
    "variationGoalKo": "기준 문장의 「〜ので」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 가벼운 감기나 개인 사정으로 선생님이나 상사에게 조퇴 사유를 정중하게 전하는 상황입니다. (「〜ので / なので」를 사용해 정중하고 객관적인 사유를 말해 보세요.)",
    "modelAnswerJa": "電車が遅れたので、十分ほど遅れます。",
    "acceptableAlternatives": [
      "明日テストなので、今夜は早く寝ます。"
    ],
    "rubricEn": [
      "Applies なので accurately if using a noun/な-adjective",
      "Uses 〜ので appropriately for a courteous, objective explanation"
    ],
    "rubricKo": [
      "명사·な형용사일 때 「なので」 접속을 정확히 지킴",
      "정중한 사유·양해 맥락에 맞게 자연스럽게 구성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u01-g087",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G087",
    "baseJa": "すみません、パソコンの調子が悪いんですが、ちょっと見てくれませんか。",
    "baseEn": "Excuse me, my computer is acting up—would you mind taking a quick look?",
    "baseKo": "죄송한데 컴퓨터 상태가 좀 안 좋은데요, 잠깐 봐 주시겠어요?",
    "variationGoalEn": "Using the structure 〜んです / 〜のです from the model sentence, write your own parallel sentence for this situation: You arrive at a cafe looking slightly out of breath and explain to your friend that the train was delayed—or preface a request for help with your computer. (Write one natural polite sentence using 〜んです or 〜んですが、〜.)",
    "variationGoalKo": "기준 문장의 「〜んです / 〜のです」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 조금 늦어 숨이 찬 상태로 도착해 전철이 연착되었다고 설명하거나, 컴퓨터가 고장 나 도움을 청하기 전 배경을 깔아 주는 상황입니다. (「〜んです」 또는 「〜んですが、〜」를 사용해 맥락을 설명하는 정중한 문장을 써 보세요.)",
    "modelAnswerJa": "実は来月、京都に引っ越すんです。",
    "acceptableAlternatives": [
      "道が混んでいたんです。"
    ],
    "rubricEn": [
      "Attaches んです/んですが to plain form (never ます/です)",
      "Grounds the utterance in an explanatory or request-framing context"
    ],
    "rubricKo": [
      "보통형(명사·な형용사는 な)에 「んです/んですが」를 정확히 결합함",
      "배경 설명 또는 부탁 도입 맥락에 자연스럽게 활용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u02-g089",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G089",
    "baseJa": "電車の中で音楽を聞きながら、単語を覚えます。",
    "baseEn": "On the train, I memorize vocabulary while listening to music.",
    "baseKo": "전철 안에서 음악을 들으면서 단어를 외웁니다.",
    "variationGoalEn": "Using the structure 〜ながら from the model sentence, write your own parallel sentence for this situation: A friend asks how you usually study Japanese or commute on the train. (Describe two simultaneous actions you do using [Verb1-stem]ながら + [Verb2].)",
    "variationGoalKo": "기준 문장의 「〜ながら」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 평소 어떻게 일본어를 공부하거나 전철에서 시간을 보내는지 묻는 상황입니다. (「[동사1 ます어간]ながら + [동사2]」를 사용해 동시에 하는 두 가지 행동을 말해 보세요.)",
    "modelAnswerJa": "アルバイトをしながら、日本語を勉強しています。",
    "acceptableAlternatives": [
      "テレビを見ながら晩ごはんを食べます。"
    ],
    "rubricEn": [
      "Attaches ながら to the accurate ます-stem",
      "Keeps the same subject across both durative actions"
    ],
    "rubricKo": [
      "동사 ます어간에 「ながら」를 정확히 붙임",
      "동일 주어의 지속 동작 두 개를 자연스럽게 연결함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u02-g090",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G090",
    "baseJa": "私が寝ている間に、外で雪が降りました。",
    "baseEn": "While I was sleeping, snow fell outside.",
    "baseKo": "내가 자고 있는 동안에 밖에서 눈이 내렸습니다.",
    "variationGoalEn": "Using the structure 〜間に / 〜間 from the model sentence, write your own parallel sentence for this situation: Describe something that happened while you were sleeping/out (using 間に), OR something you kept doing throughout a vacation (using 間). (Write one polite sentence using 〜間に (punctual event) or 〜間 (full-span duration).)",
    "variationGoalKo": "기준 문장의 「〜間に / 〜間」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 자고 있는 동안에 비가 왔거나, 여름방학 동안 내내 아르바이트를 한 경험을 친구에게 전하는 상황입니다. (「〜間に(한 시점 사건)」 또는 「〜間(기간 내내 지속)」 중 하나를 정확히 구분해 문장을 써 보세요.)",
    "modelAnswerJa": "夏休みの間、ずっと実家で過ごしました。",
    "acceptableAlternatives": [
      "席を外している間に、電話がありました。"
    ],
    "rubricEn": [
      "Connects ている-form or Noun+の accurately to 間に/間",
      "Matches に-presence to punctual vs. whole-span semantics"
    ],
    "rubricKo": [
      "ている형 또는 명사+「の」를 「間に/間」에 정확히 연결함",
      "순간 사건(間に)과 전체 지속(間)의 의미 차이를 정확히 지킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u03-g092",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G092",
    "baseJa": "出かける前に、いつも天気予報をチェックします。",
    "baseEn": "Before going out, I always check the weather forecast.",
    "baseKo": "외출하기 전에 항상 일기예보를 확인합니다.",
    "variationGoalEn": "Using the structure 〜前に from the model sentence, write your own parallel sentence for this situation: Someone asks what you did before moving/traveling or what you always do right before going to sleep. (Write one polite sentence using Verb-る + 前に (with either present habit or past main verb).)",
    "variationGoalKo": "기준 문장의 「〜前に」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 여행 가기 전에 준비한 일이나 매일 자기 전에 꼭 하는 습관을 말하는 상황입니다. (「동사 사전형 + 前に」를 사용해 습관이나 과거 준비 행동을 말해 보세요.)",
    "modelAnswerJa": "日本へ行く前に、少し日本語を勉強しました。",
    "acceptableAlternatives": [
      "食事の前に手を洗います。"
    ],
    "rubricEn": [
      "Keeps the verb before 前に in non-past dictionary form",
      "Uses の correctly if linking an event noun"
    ],
    "rubricKo": [
      "「前に」 앞 동사를 항상 사전형으로 유지함",
      "명사 접속 시 「の」 규칙을 정확히 지킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u03-g093",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G093",
    "baseJa": "晩ごはんを食べたあとで、少し散歩をします。",
    "baseEn": "After eating dinner, I take a short walk.",
    "baseKo": "저녁을 먹은 후에 잠깐 산책을 합니다.",
    "variationGoalEn": "Using the structure 〜たあとで from the model sentence, write your own parallel sentence for this situation: A friend asks when you want to meet tomorrow or what you do after work/dinner. (Answer politely using Verb-たあとで or Noun+のあとで.)",
    "variationGoalKo": "기준 문장의 「〜たあとで」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 내일 언제 만날지 또는 퇴근 후·식사 후에 무엇을 하는지 묻는 상황입니다. (「동사 た형 + あとで」 또는 「명사 + のあとで」를 사용해 답해 보세요.)",
    "modelAnswerJa": "仕事のあとで、友達とカフェへ行きます。",
    "acceptableAlternatives": [
      "宿題が終わったあとで、ゲームをします。"
    ],
    "rubricEn": [
      "Uses た-form (not dictionary or て-form) before あとで",
      "Links event nouns via の accurately if using a noun"
    ],
    "rubricKo": [
      "「あとで」 앞에 반드시 た형을 사용함",
      "명사 접속 시 「の」를 정확히 넣음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u04-g095",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G095",
    "baseJa": "先月、妹の誕生日にマフラーをあげました。",
    "baseEn": "Last month, I gave my younger sister a scarf for her birthday.",
    "baseKo": "지난달 여동생 생일에 목도리를 주었습니다.",
    "variationGoalEn": "Using the structure あげる from the model sentence, write your own parallel sentence for this situation: A friend asks what birthday gift you gave to your sibling or friend last month. (Answer politely using [Receiver]に + [Item]を + あげました.)",
    "variationGoalKo": "기준 문장의 「あげる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 지난달 가족이나 친구 생일에 무슨 선물을 주었는지 묻는 상황입니다. (「[받는 사람]に + [물건]を + あげました」를 사용해 선물한 일을 말해 보세요.)",
    "modelAnswerJa": "友達に日本の緑茶をあげました。",
    "acceptableAlternatives": [
      "父にネクタイをあげました。"
    ],
    "rubricEn": [
      "Uses speaker-to-other outward direction accurately",
      "Marks receiver with に and gift with を"
    ],
    "rubricKo": [
      "나→타인 방향에 「あげました」를 정확히 선택함",
      "받는 사람 「に」와 물건 「を」를 올바르게 표시함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u04-g096",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G096",
    "baseJa": "誕生日に友達からこの時計をもらいました。",
    "baseEn": "I received this watch from my friend on my birthday.",
    "baseKo": "생일에 친구에게서 이 시계를 받았습니다.",
    "variationGoalEn": "Using the structure もらう from the model sentence, write your own parallel sentence for this situation: A friend notices your stylish notebook or watch and asks where you got it (it was a gift from your aunt or friend). (Answer politely from your perspective using 〜にもらいました / 〜からもらいました.)",
    "variationGoalKo": "기준 문장의 「もらう」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 예쁜 공책이나 시계를 보고 어디서 났는지 묻자, 가족이나 친구에게 받은 선물이라고 답하는 상황입니다. (「〜にもらいました / 〜からもらいました」를 사용해 누구에게서 받았는지 답해 보세요.)",
    "modelAnswerJa": "姉にこのノートをもらいました。",
    "acceptableAlternatives": [
      "会社から新しいパソコンをもらいました。"
    ],
    "rubricEn": [
      "Keeps the receiver as the sentence subject",
      "Marks individual giver with に/から (or institution strictly with から)"
    ],
    "rubricKo": [
      "받는 사람을 주어로 정확히 유지함",
      "준 사람(に/から) 또는 기관(から) 조사를 올바르게 사용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u05-g098",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G098",
    "baseJa": "明日までにレポートを出さなければなりません。",
    "baseEn": "I have to submit the report by tomorrow.",
    "baseKo": "내일까지 보고서를 제출해야 합니다.",
    "variationGoalEn": "Using the structure 〜なければならない from the model sentence, write your own parallel sentence for this situation: You have to leave a dinner early because you must finish a report or catch the last train. (State politely what you have to do using 〜なければなりません (or 〜なければいけません).)",
    "variationGoalKo": "기준 문장의 「〜なければならない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 보고서를 제출하거나 막차를 타야 해서 모임에서 먼저 일어나야 하는 상황입니다. (「〜なければなりません / いけません」을 사용해 반드시 해야 하는 일을 정중하게 말해 보세요.)",
    "modelAnswerJa": "終電に乗らなければいけませんので、そろそろ失礼します。",
    "acceptableAlternatives": [
      "明日は朝六時に起きなければなりません。"
    ],
    "rubricEn": [
      "Drops final い from the ない-form accurately before ければ",
      "Conveys clear necessity or duty appropriately"
    ],
    "rubricKo": [
      "ない형의 「い」를 탈락시키고 「ければなりません」을 정확히 결합함",
      "의무·필요 문맥에 자연스럽게 어울림"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u05-g099",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G099",
    "baseJa": "今日は無理をせず、早く寝たほうがいいですよ。",
    "baseEn": "You had better not push yourself and go to bed early today.",
    "baseKo": "오늘은 무리하지 말고 일찍 자는 편이 좋습니다.",
    "variationGoalEn": "Using the structure 〜たほうがいい from the model sentence, write your own parallel sentence for this situation: A friend tells you they have an important early exam tomorrow and feel exhausted. (Give practical, friendly advice politely using Verb-た + ほうがいいですよ.)",
    "variationGoalKo": "기준 문장의 「〜たほうがいい」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 내일 중요한 시험이 있는데 무척 피곤하다고 말하는 상황입니다. (「동사 た형 + ほうがいいですよ」를 사용해 따뜻한 조언을 건네 보세요.)",
    "modelAnswerJa": "念のため、傘を持って行ったほうがいいですよ。",
    "acceptableAlternatives": [
      "早めに病院へ行ったほうがいいですよ。"
    ],
    "rubricEn": [
      "Uses た-form accurately before ほうがいい",
      "Matches tone to a peer/friendly advisory context"
    ],
    "rubricKo": [
      "「ほうがいい」 앞에 た형을 정확히 결합함",
      "친근한 조언 맥락에 자연스럽게 어울림"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u06-g101",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G101",
    "baseJa": "私の故郷は海がきれいで、魚がおいしいです。",
    "baseEn": "My hometown has a beautiful sea and delicious fish.",
    "baseKo": "제 고향은 바다가 깨끗하고 생선이 맛있습니다.",
    "variationGoalEn": "Using the structure AはBが〜 (physical/characteristic trait) from the model sentence, write your own parallel sentence for this situation: A friend asks what your hometown or a close friend looks like / is known for. (Describe a person, animal, or city politely using the AはBが〜 pattern.)",
    "variationGoalKo": "기준 문장의 「AはBが〜 (physical/characteristic trait)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 당신의 고향이나 친한 친구의 대표적인 특징이 무엇인지 묻는 상황입니다. (「AはBが〜」 이중 주어 구문을 사용해 사람·동물·도시의 특징을 정중하게 묘사해 보세요.)",
    "modelAnswerJa": "兄は背が高くて、目が大きいです。",
    "acceptableAlternatives": [
      "この季節は空気が乾燥しています。"
    ],
    "rubricEn": [
      "Marks the overall topic with は and the specific trait with が",
      "Avoids unnatural double-は unless intentionally contrasting"
    ],
    "rubricKo": [
      "전체 화제 「は」와 세부 특징 「が」를 정확히 배치함",
      "자연스러운 묘사 형용사·표현과 올바르게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u06-g102",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G102",
    "baseJa": "駅の前のパン屋さんは安くて、とてもおいしいです。",
    "baseEn": "The bakery in front of the station is inexpensive and very delicious.",
    "baseKo": "역 앞 빵집은 싸고 매우 맛있습니다.",
    "variationGoalEn": "Using the structure 〜くて / 〜で (chaining) from the model sentence, write your own parallel sentence for this situation: A friend asks about a cafe or park you recently discovered that has two great qualities (e.g., bright and quiet, or cheap and tasty). (Describe the place politely using 〜くて (い-adj) or 〜で (な-adj) to chain two harmonious qualities.)",
    "variationGoalKo": "기준 문장의 「〜くて / 〜で (chaining)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 최근 발견한 카페나 공원의 장점 두 가지를 한 문장으로 추천하는 상황입니다. (「〜くて」 또는 「〜で」를 사용해 같은 방향의 장점 두 가지를 한 문장으로 연결해 보세요.)",
    "modelAnswerJa": "この公園は広くて、静かです。",
    "acceptableAlternatives": [
      "部屋が明るくてきれいです。"
    ],
    "rubricEn": [
      "Applies 〜くて to い-adj and 〜で to な-adj accurately",
      "Combines harmonious attributes without putting tense on the first adjective"
    ],
    "rubricKo": [
      "い형용사 「くて」와 な형용사 「で」를 정확히 구분함",
      "같은 평가 방향의 속성을 자연스럽게 연결함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u07-g104",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G104",
    "baseJa": "これは先週京都で撮った写真です。",
    "baseEn": "This is a photo I took in Kyoto last week.",
    "baseKo": "이것은 지난주 교토에서 찍은 사진입니다.",
    "variationGoalEn": "Using the structure 普通形 + 名詞 from the model sentence, write your own parallel sentence for this situation: You are showing a photo or book to a colleague and want to explain where you took/bought it in one sentence. (Write one polite sentence containing a plain-form relative clause modifying a noun.)",
    "variationGoalKo": "기준 문장의 「普通形 + 名詞」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료에게 책이나 사진을 보여 주며 어제 산 책 또는 교토에서 찍은 사진이라고 소개하는 상황입니다. (보통형 명사 수식절(「普通形 + 명사」)을 포함한 정중한 한 문장을 써 보세요.)",
    "modelAnswerJa": "昨日買った本はとても面白いです。",
    "acceptableAlternatives": [
      "あそこに座っている人は私の同僚です。"
    ],
    "rubricEn": [
      "Uses plain form (never ます/です) inside the modifying clause",
      "Places the entire modifier clause directly before the head noun"
    ],
    "rubricKo": [
      "수식절 안에 보통형을 정확히 사용함",
      "핵심 명사 앞에 수식절을 자연스럽게 배치함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u07-g105",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G105",
    "baseJa": "これは祖母が作ってくれたセーターです。",
    "baseEn": "This is a sweater that my grandmother made for me.",
    "baseKo": "이것은 할머니께서 만들어 주신 스웨터입니다.",
    "variationGoalEn": "Using the structure が inside relative clauses from the model sentence, write your own parallel sentence for this situation: You want to introduce a favorite dish someone made for you, or a song/book a specific person wrote. (Write one polite sentence with an explicit subject marked by が inside a noun-modifying clause.)",
    "variationGoalKo": "기준 문장의 「が inside relative clauses」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 가족이 만들어 준 요리나 특정 작가가 쓴 책, 친구가 준 선물을 한 문장으로 소개하는 상황입니다. (명사 수식절 안에 주어 「〜が」를 넣은 정중한 한 문장을 써 보세요.)",
    "modelAnswerJa": "私が住んでいる町はとても静かです。",
    "acceptableAlternatives": [
      "昨日友達が貸してくれた本を読みました。"
    ],
    "rubricEn": [
      "Marks the subject inside the relative clause strictly with が (or valid の)",
      "Keeps main-clause topic は strictly outside the relative clause"
    ],
    "rubricKo": [
      "수식절 내부 주어를 「は」가 아닌 「が(또는 の)」로 정확히 표시함",
      "수식절 동사를 보통형으로 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u08-g107",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G107",
    "baseJa": "在宅勤務はとても便利だと思います。",
    "baseEn": "I think working from home is very convenient.",
    "baseKo": "재택근무는 매우 편리하다고 생각합니다.",
    "variationGoalEn": "Using the structure 〜と思う from the model sentence, write your own parallel sentence for this situation: A friend asks what you think about remote work, a new movie, or tomorrow’s weather. (Express your opinion politely using 〜と思います (with だ if using a noun/な-adjective).)",
    "variationGoalKo": "기준 문장의 「〜と思う」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 재택근무나 새 영화, 혹은 내일 날씨에 대해 어떻게 생각하는지 의견을 묻는 상황입니다. (「〜と思います」를 사용해 자신의 생각이나 추측을 정중하게 말해 보세요.)",
    "modelAnswerJa": "明日はたぶん雨が降らないと思います。",
    "acceptableAlternatives": [
      "この映画はとても面白いと思います。"
    ],
    "rubricEn": [
      "Uses plain form inside the embedded clause (including だ on N/な-adj, no だ on い-adj)",
      "Places negation inside the clause if expressing a negative opinion"
    ],
    "rubricKo": [
      "인용절에 보통형(명사·な형용사 だ 필수, い형용사 だ 금지)을 정확히 적용함",
      "자연스러운 의견 제시 문장으로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u08-g108",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G108",
    "baseJa": "ケンさんは十分ほど遅れると言っていました。",
    "baseEn": "Ken said he will be about ten minutes late.",
    "baseKo": "켄 씨는 10분 정도 늦는다고 했습니다.",
    "variationGoalEn": "Using the structure 〜と言う from the model sentence, write your own parallel sentence for this situation: A friend texted you that they will arrive ten minutes late or that a new movie was very good, and you are relaying that message to the rest of your group. (Relay the message politely using indirect quotation ([Plain Clause]と言っていました).)",
    "variationGoalKo": "기준 문장의 「〜と言う」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 10분 늦는다고(또는 새 영화가 아주 재미있었다고) 보낸 메시지를 모임 사람들에게 전해 주는 상황입니다. (간접 인용 「[보통형 절] + と言っていました」를 사용해 친구의 말을 정중하게 전해 보세요.)",
    "modelAnswerJa": "佐藤さんはその映画がとても面白かったと言っていました。",
    "acceptableAlternatives": [
      "先生は来週テストがあると言いました。"
    ],
    "rubricEn": [
      "Converts inner predicate accurately to plain form for indirect speech",
      "Uses と言っていました / と言いました naturally to relay speech"
    ],
    "rubricKo": [
      "간접 인용절 내부를 보통형으로 정확히 변환함",
      "「と言っていました / と言いました」를 자연스럽게 사용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u09-g110",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G110",
    "baseJa": "四月になって、だいぶ暖かくなりましたね。",
    "baseEn": "It has become April, and it has gotten quite warm, hasn’t it?",
    "baseKo": "4월이 되어서 꽤 따뜻해졌네요.",
    "variationGoalEn": "Using the structure 〜くなる / 〜になる from the model sentence, write your own parallel sentence for this situation: Comment on a seasonal change in weather or how someone’s skill / room / health has improved recently. (Write one polite sentence using 〜くなりました or 〜になりました.)",
    "variationGoalKo": "기준 문장의 「〜くなる / 〜になる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 계절이 바뀌어 날씨가 따뜻해졌거나(시원해졌거나), 방이 깨끗해지고 몸이 좋아졌다고 말하는 상황입니다. (「〜くなりました」 또는 「〜になりました」를 사용해 상태 변화를 말해 보세요.)",
    "modelAnswerJa": "練習したので、日本語が上手になりました。",
    "acceptableAlternatives": [
      "薬を飲んで、元気になりました。"
    ],
    "rubricEn": [
      "Applies くなる to い-adjectives and になる to な-adjectives/nouns accurately",
      "Handles いい→よくなる and きれい→きれいになる correctly if used"
    ],
    "rubricKo": [
      "い형용사 「くなる」와 명사·な형용사 「になる」를 정확히 구분함",
      "자연스러운 변화 문맥으로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u09-g111",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G111",
    "baseJa": "毎日勉強して、少しずつ漢字が読めるようになりました。",
    "baseEn": "By studying every day, I have gradually become able to read kanji.",
    "baseKo": "매일 공부해서 조금씩 한자를 읽을 수 있게 되었습니다.",
    "variationGoalEn": "Using the structure 〜ようになる from the model sentence, write your own parallel sentence for this situation: Reflect on something you couldn’t do a year ago (like reading kanji, cooking, or waking up early) that you can now do or naturally do. (Share one real progress milestone politely using Verb (potential or habitual) + ようになりました.)",
    "variationGoalKo": "기준 문장의 「〜ようになる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 1년 전에는 못 했거나 안 했지만 지금은 할 수 있게 되었거나 자연스럽게 하게 된 변화를 공유하는 상황입니다. (동사(가능형 또는 습관 동사) + 「ようになりました」를 사용해 자신의 변화를 말해 보세요.)",
    "modelAnswerJa": "日本に来てから、納豆が食べられるようになりました。",
    "acceptableAlternatives": [
      "最近は毎朝早く起きるようになりました。"
    ],
    "rubricEn": [
      "Attaches ようになりました to non-past potential or habitual verb (never た-form)",
      "Avoids attaching になる directly to a verb"
    ],
    "rubricKo": [
      "비과거 가능형/동사 뒤에 「ようになりました」를 정확히 결합함",
      "동사에 직접 「になる」를 붙이는 오류를 피함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u10-g114",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G114",
    "baseJa": "この道をまっすぐ行くと、左に郵便局があります。",
    "baseEn": "If you go straight down this street, there is a post office on the left.",
    "baseKo": "이 길을 똑바로 가면 왼쪽에 우체국이 있습니다.",
    "variationGoalEn": "Using the structure 〜と (natural result) from the model sentence, write your own parallel sentence for this situation: Explain how a vending machine/coffee maker works, describe a seasonal change, OR give simple directions from the station to a bookstore. (Write one polite sentence using Verb-る + と + an objective/automatic result (no request/volition in the main clause!).)",
    "variationGoalKo": "기준 문장의 「〜と (natural result)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 자판기·커피머신 사용법이나 계절 변화, 또는 역에서 서점 가는 길을 안내하는 상황입니다. (「동사 사전형 + と」를 사용해 자연 법칙·작동 원리·길 안내 중 하나를 말해 보세요.)",
    "modelAnswerJa": "春になると、公園の桜が咲きます。",
    "acceptableAlternatives": [
      "私はコーヒーを飲むと、夜眠れなくなります。"
    ],
    "rubricEn": [
      "Uses non-past plain form before と",
      "Keeps the main clause strictly factual/automatic (no ください/ましょう/たい)"
    ],
    "rubricKo": [
      "「と」 앞에 비과거 보통형을 정확히 사용함",
      "주절에 의지·부탁·권유를 넣지 않고 객관적 결과로 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u10-g115",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G115",
    "baseJa": "空港に着いたら、メッセージを送ってくださいね。",
    "baseEn": "When you arrive at the airport, please send me a message.",
    "baseKo": "공항에 도착하면 메시지를 보내 주세요.",
    "variationGoalEn": "Using the structure 〜たら (if / when) from the model sentence, write your own parallel sentence for this situation: A friend is heading to the airport or checking tomorrow’s weather before a hike. (Write one polite sentence using 〜たら with a request (〜てください), invitation (〜ましょう), or desire (〜たい).)",
    "variationGoalKo": "기준 문장의 「〜たら (if / when)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 공항에 도착하면 연락해 달라고 부탁하거나, 내일 날씨가 좋으면 산책하러 가자고 제안하는 상황입니다. (「〜たら」와 부탁·권유·희망 중 하나를 결합해 정중한 조건 문장을 써 보세요.)",
    "modelAnswerJa": "もし明日晴れたら、ピクニックに行きましょう。",
    "acceptableAlternatives": [
      "時間があったら、京都へ旅行したいです。"
    ],
    "rubricEn": [
      "Forms た/だ/かった/だったら accurately",
      "Uses 〜たら appropriately with a request, invitation, or personal plan"
    ],
    "rubricKo": [
      "보통 과거형 + 「ら」를 정확히 활용함",
      "부탁·권유·의지가 담긴 주절에 「〜たら」를 자연스럽게 선택함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u11-g118",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G118",
    "baseJa": "今度、自分でうどんを作ってみたいです。",
    "baseEn": "Next time, I want to try making udon myself.",
    "baseKo": "다음에 직접 우동을 만들어 보고 싶습니다.",
    "variationGoalEn": "Using the structure 〜てみる from the model sentence, write your own parallel sentence for this situation: You hear about a famous regional dish or hiking trail you have never tried before, and want to say you’d like to try it (or recommend a friend try it). (Write one polite sentence using 〜てみます, 〜てみたいです, or 〜てみてください.)",
    "variationGoalKo": "기준 문장의 「〜てみる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 처음 듣는 지역 음식이나 카페에 한 번 가 보고 싶다고 말하거나, 친구에게 꼭 먹어 보라고 추천하는 상황입니다. (「〜てみます / 〜てみたいです / 〜てみてください」 중 하나를 사용해 문장을 써 보세요.)",
    "modelAnswerJa": "この抹茶ケーキ、とてもおいしいので食べてみてください。",
    "acceptableAlternatives": [
      "分からないので、先生に聞いてみます。"
    ],
    "rubricEn": [
      "Attaches hiragana みる accurately to the verb て/で-form",
      "Conveys experimental/exploratory nuance naturally"
    ],
    "rubricKo": [
      "동사 て/で형에 히라가나 「みる」를 정확히 결합함",
      "시험 삼아 해 보는 시도 뉘앙스를 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u11-g119",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G119",
    "baseJa": "明日の会議の前に、資料を読んでおきます。",
    "baseEn": "Before tomorrow’s meeting, I will read through the materials in advance.",
    "baseKo": "내일 회의 전에 자료를 미리 읽어 두겠습니다.",
    "variationGoalEn": "Using the structure 〜ておく from the model sentence, write your own parallel sentence for this situation: Tomorrow you have an important presentation or trip, so you want to explain one thing you will prepare in advance tonight. (Write one polite sentence using 〜ておきます (or 〜ておいてください).)",
    "variationGoalKo": "기준 문장의 「〜ておく」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 내일 중요한 발표나 여행을 앞두고 오늘 밤 미리 해 둘 준비 사항을 동료나 가족에게 말하는 상황입니다. (「〜ておきます / 〜ておいてください」를 사용해 사전 준비나 상태 유지를 말해 보세요.)",
    "modelAnswerJa": "旅行の前にホテルを予約しておきました。",
    "acceptableAlternatives": [
      "まだ暑いので、エアコンをつけておいてください。"
    ],
    "rubricEn": [
      "Conjugates auxiliary おく accurately as a godan verb in hiragana",
      "Clearly expresses advance preparation or intentional temporary state"
    ],
    "rubricKo": [
      "히라가나 5단 보조동사 「おく」를 정확히 활용함",
      "사전 준비 또는 상태 유지의 목적을 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u12-g122",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G122",
    "baseJa": "このジャケットはちょっと大きすぎます。もう少し小さいのはありますか。",
    "baseEn": "This jacket is a bit too big. Do you have a slightly smaller one?",
    "baseKo": "이 재킷은 조금 너무 큽니다. 좀 더 작은 것이 있나요?",
    "variationGoalEn": "Using the structure 〜すぎる from the model sentence, write your own parallel sentence for this situation: At a shop, a coat is too big/expensive, OR after dinner you admit you ate/worked a bit too much. (Write one polite sentence using Verb-stem / Adj-stem + すぎます (or すぎました / すぎないでください).)",
    "variationGoalKo": "기준 문장의 「〜すぎる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 가게에서 옷이 너무 크거나 비싸서 고민하는 상황, 또는 어제 너무 과식·과로했다고 말하는 상황입니다. (동사 ます어간 또는 형용사 어간 + 「すぎます / すぎました」를 사용해 지나친 정도를 말해 보세요.)",
    "modelAnswerJa": "昨日は遅くまで働きすぎました。",
    "acceptableAlternatives": [
      "おいしくて、つい食べすぎてしまいました。"
    ],
    "rubricEn": [
      "Drops final い on い-adjectives accurately before すぎる",
      "Conjugates すぎる as an ichidan verb (すぎます/すぎました, never すぎです)"
    ],
    "rubricKo": [
      "い형용사 어미 「い」를 탈락시켜 정확히 접속함",
      "「すぎる」를 1단 동사(すぎます/すぎました)로 정확히 활용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-a22-u12-g123",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G123",
    "baseJa": "この辞書は説明がとても分かりやすいです。",
    "baseEn": "The explanations in this dictionary are very easy to understand.",
    "baseKo": "이 사전은 설명이 매우 이해하기 쉽습니다.",
    "variationGoalEn": "Using the structure 〜やすい / 〜にくい from the model sentence, write your own parallel sentence for this situation: You are reviewing a new pen, pair of shoes, app, or textbook for a friend, highlighting what makes it easy or hard to use. (Write one polite sentence using Verb-stem + やすい or にくい.)",
    "variationGoalKo": "기준 문장의 「〜やすい / 〜にくい」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 새로 산 펜·신발·앱·교재의 장점(쓰기 쉽다/이해하기 쉽다)이나 단점(읽기 어렵다/걷기 어렵다)을 친구에게 소개하는 상황입니다. (「동사 ます어간 + やすい / にくい」를 사용해 사용감이나 경향을 말해 보세요.)",
    "modelAnswerJa": "この靴は軽くて歩きやすいです。",
    "acceptableAlternatives": [
      "この漢字は形が複雑で覚えにくいです。"
    ],
    "rubricEn": [
      "Attaches やすい/にくい cleanly to the verb ます-stem",
      "Inflects the resulting phrase accurately as an い-adjective"
    ],
    "rubricKo": [
      "동사 ます어간에 「やすい / にくい」를 정확히 붙임",
      "결과 표현을 い형용사 규칙에 맞게 정확히 활용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u01-g126",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G126",
    "baseJa": "ちょうど今、レポートを書き終わったところです。",
    "baseEn": "I literally just finished writing the report right now.",
    "baseKo": "마침 방금 막 보고서를 다 쓴 참입니다.",
    "variationGoalEn": "Using the structure 〜ところだ from the model sentence, write your own parallel sentence for this situation: A coworker calls to check if you have reviewed the draft proposal—you either just finished it two seconds ago, are in the middle of it right now, or are just about to open it. (Give a live status update politely using 〜ところです (choosing Vる, Vている, or Vた accurately).)",
    "variationGoalKo": "기준 문장의 「〜ところだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료가 보고서 확인 여부를 전화로 물어보아, 막 시작하려는 참/한창 보는 중/방금 끝낸 참 중 하나를 실시간으로 답하는 상황입니다. (「Vる / Vている / Vた + ところです」 중 상황에 맞는 형태를 골라 실시간 진행 상황을 답해 보세요.)",
    "modelAnswerJa": "今、ちょうど資料を確認しているところです。",
    "acceptableAlternatives": [
      "これから駅へ向かうところです。"
    ],
    "rubricEn": [
      "Matches verb form (る / ている / た) accurately to the intended timeline phase",
      "Pairs cleanly with temporal anchor words like ちょうど or 今"
    ],
    "rubricKo": [
      "동작 시점(직전·진행·직후)에 맞게 る/ている/た를 정확히 선택함",
      "「ちょうど·今」 등과 자연스럽게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u01-g127",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G127",
    "baseJa": "先週買ったばかりの白いシャツにコーヒーをこぼしてしまいました。",
    "baseEn": "I accidentally spilled coffee on the white shirt I just bought last week.",
    "baseKo": "지난주에 막 산 흰 셔츠에 커피를 쏟고 말았습니다.",
    "variationGoalEn": "Using the structure 〜たばかりだ from the model sentence, write your own parallel sentence for this situation: You started a new hobby/job a month ago, OR you accidentally spilled coffee on a shirt you just bought last weekend. (Write one polite sentence using 〜たばかりです or 〜たばかりの + Noun.)",
    "variationGoalKo": "기준 문장의 「〜たばかりだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 한 달 전 새 직장에 들어와 아직 익숙하지 않거나, 지난주에 막 산 옷에 커피를 쏟은 상황을 말하는 상황입니다. (「〜たばかりです」 또는 「〜たばかりの + 명사」를 사용해 문장을 써 보세요.)",
    "modelAnswerJa": "先月日本に来たばかりなので、まだ漢字が難しいです。",
    "acceptableAlternatives": [
      "この会社に入ったばかりです。"
    ],
    "rubricEn": [
      "Attaches ばかり to the plain た-form (never て-form)",
      "Uses ばかりの accurately if modifying a noun"
    ],
    "rubricKo": [
      "「ばかり」 앞에 동사 た형을 정확히 결합함",
      "명사 수식 시 「ばかりの」를 올바르게 적용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u02-g130",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G130",
    "baseJa": "忘れないうちに、スケジュール帳にメモしておきます。",
    "baseEn": "Before I forget, I will jot it down in my planner.",
    "baseKo": "잊기 전에 스케줄러에 메모해 두겠습니다.",
    "variationGoalEn": "Using the structure 〜うちに from the model sentence, write your own parallel sentence for this situation: Encourage a friend to do something before forgetting / before it rains, OR describe a gradual unintended change that happened while practicing Japanese. (Write one polite sentence using 〜うちに (either state-before-change or gradual unnoticed change).)",
    "variationGoalKo": "기준 문장의 「〜うちに」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 잊기 전에 메모하거나 비 오기 전에 출발하자고 말하거나, 일본어 음악을 듣다 보니 어느새 가사를 외웠다는 경험을 말하는 상황입니다. (「〜うちに」를 사용해 상태가 바뀌기 전 행동이나 어느새 일어난 변화를 표현해 보세요.)",
    "modelAnswerJa": "雨が降らないうちに、早く帰りましょう。",
    "acceptableAlternatives": [
      "毎日話しているうちに、少しずつ緊張しなくなりました。"
    ],
    "rubricEn": [
      "Connects ている / ない / Adj / Noun+の accurately to うちに",
      "Captures either urgency-before-change or unnoticed gradual change naturally"
    ],
    "rubricKo": [
      "품사별 「うちに」 접속(ない·ている·な·の)을 정확히 적용함",
      "시한성 또는 자연 변화 뉘앙스를 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u02-g131",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G131",
    "baseJa": "この曲を聞くたびに、京都で過ごした秋を思い出します。",
    "baseEn": "Every time I hear this song, I remember the autumn I spent in Kyoto.",
    "baseKo": "이 곡을 들을 때마다 교토에서 보낸 가을이 떠오릅니다.",
    "variationGoalEn": "Using the structure 〜たびに from the model sentence, write your own parallel sentence for this situation: Describe a song, photo, food, or place that triggers the same feeling or habit every time you encounter it. (Write one polite sentence using Verb-る + たびに or Event Noun + のたびに.)",
    "variationGoalKo": "기준 문장의 「〜たびに」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 특정 노래·사진·장소·출장 등을 접할 때마다 매번 떠오르는 기억이나 하는 행동을 말하는 상황입니다. (「동사 사전형 + たびに」 또는 「사건 명사 + のたびに」를 사용해 문장을 써 보세요.)",
    "modelAnswerJa": "出張のたびに、地元の名物を買っています。",
    "acceptableAlternatives": [
      "あの人に会うたびに、元気をもらいます。"
    ],
    "rubricEn": [
      "Uses non-past dictionary form (not た-form) or Noun + の before たびに",
      "Pairs with a genuinely repeatable event (not 毎日/朝)"
    ],
    "rubricKo": [
      "사전형 또는 명사+「の」를 「たびに」에 정확히 연결함",
      "반복 가능한 사건과 자연스럽게 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u03-g134",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G134",
    "baseJa": "毎日少しずつ練習すれば、必ず話せるようになります。",
    "baseEn": "If you practice a little bit every day, you will definitely become able to speak.",
    "baseKo": "매일 조금씩 연습하면 반드시 말할 수 있게 됩니다.",
    "variationGoalEn": "Using the structure 〜ば from the model sentence, write your own parallel sentence for this situation: Give a general tip on how to improve a skill, OR politely offer something using よければ / 時間があれば. (Write one polite sentence using a verb or い-adjective in the ば-form.)",
    "variationGoalKo": "기준 문장의 「〜ば」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 실력을 늘리는 일반적인 비결을 조건문으로 말하거나, 「よければ / 時間があれば」를 사용해 정중히 제안하는 상황입니다. (동사 또는 い형용사의 「ば형」을 사용해 조건 문장을 써 보세요.)",
    "modelAnswerJa": "よろしければ、こちらもご覧ください。",
    "acceptableAlternatives": [
      "値段が安ければ、買いたいと思います。"
    ],
    "rubricEn": [
      "Conjugates the verb or い-adjective into the exact ば-form",
      "Respects the stative vs. action main-clause constraint accurately"
    ],
    "rubricKo": [
      "동사·い형용사의 ば형을 정확히 활용함",
      "상태/동작 조건에 따른 주절 제약을 올바르게 지킴"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u03-g135",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G135",
    "baseJa": "お忙しいのなら、こちらの資料は私がまとめておきましょうか。",
    "baseEn": "If you are busy, shall I go ahead and compile these materials for you?",
    "baseKo": "바쁘신 거라면 이 자료는 제가 미리 정리해 둘까요?",
    "variationGoalEn": "Using the structure 〜なら from the model sentence, write your own parallel sentence for this situation: A colleague says they are too busy to finish a task today (offer to take it over), OR reassure someone that a skilled friend will surely succeed. (Write one polite B1 discourse sentence using 〜(の)なら or [Person/Noun]なら.)",
    "variationGoalKo": "기준 문장의 「〜なら」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료가 오늘 너무 바빠서 시간이 없다고 하거나, 믿음직한 사람이라면 틀림없이 해낼 것이라고 말하는 상황입니다. (「〜(の)なら」 또는 「[대상]なら」를 사용해 전제 수용·대안 제안 문장을 써 보세요.)",
    "modelAnswerJa": "佐藤さんなら、きっとこのプロジェクトを成功させますよ。",
    "acceptableAlternatives": [
      "本当に興味があるのなら、一度見学してみたらどうですか。"
    ],
    "rubricEn": [
      "Uses 〜(の)なら or Noun+なら accurately without だ on nouns/な-adj",
      "Responds logically to an interlocutor’s premise or expresses subject-targeted confidence"
    ],
    "rubricKo": [
      "「〜(の)なら / 명사+なら」 접속을 정확히 지킴",
      "상대의 전제 수용·대안 또는 대상 신뢰 뉘앙스를 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u04-g138",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G138",
    "baseJa": "昨日、部長に企画書を褒められました。",
    "baseEn": "Yesterday, I was praised by my department manager for my proposal.",
    "baseKo": "어제 부장님께 기획서를 칭찬받았습니다.",
    "variationGoalEn": "Using the structure 直接受身 from the model sentence, write your own parallel sentence for this situation: Share a memorable positive or neutral experience where someone praised you, invited you, asked you for directions, or selected your idea. (Write one polite direct passive sentence marking the agent with に.)",
    "variationGoalKo": "기준 문장의 「直接受身」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 선생님이나 상사에게 칭찬받았거나, 친구에게 초대받았거나, 길을 질문받은 경험을 화자 주어로 말하는 상황입니다. (행위자 「に」와 직접 수동형을 사용해 화자 시점의 정중한 문장을 써 보세요.)",
    "modelAnswerJa": "駅で外国人に道を聞かれました。",
    "acceptableAlternatives": [
      "友達に結婚式に招待されました。"
    ],
    "rubricEn": [
      "Conjugates the passive verb accurately as an ichidan verb",
      "Marks the agent strictly with に"
    ],
    "rubricKo": [
      "수동 동사를 정확히 활용하고 1단 동사처럼 시제를 마무리함",
      "행위자 조사 「に」를 올바르게 표시함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u04-g139",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G139",
    "baseJa": "傘を持っていないときに限って、急に雨に降られてしまいました。",
    "baseEn": "Of all times when I didn’t have an umbrella, I suddenly got caught in the rain.",
    "baseKo": "하필 우산이 없을 때 갑자기 비를 맞고 말았습니다.",
    "variationGoalEn": "Using the structure 間接受身 (迷惑の受身) from the model sentence, write your own parallel sentence for this situation: Describe a mildly frustrating travel or daily commute mishap—getting caught in sudden rain without an umbrella, or someone talking loudly next to you on the train. (Write one polite sentence using an indirect (adversity) passive with an intransitive or inconvenience-causing verb.)",
    "variationGoalKo": "기준 문장의 「間接受身 (迷惑の受身)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 우산 없이 갑자기 비를 맞았거나, 옆 사람이 큰 소리로 통화하거나, 잠들려던 참에 소음이 난 곤란한 경험을 말하는 상황입니다. (간접(피해) 수동을 사용해 곤란했던 경험을 정중하게 말해 보세요.)",
    "modelAnswerJa": "夜遅くに隣の部屋で騒がれて、眠れませんでした。",
    "acceptableAlternatives": [
      "忙しいときに急にお客さんに来られて、困りました。"
    ],
    "rubricEn": [
      "Uses indirect/adversity passive on an intransitive or bothersome action",
      "Matches the negative inconvenience nuance cleanly without misusing it for happy events"
    ],
    "rubricKo": [
      "자동사·불편 행위에 간접 수동형을 정확히 적용함",
      "피해·곤란 뉘앙스에 맞는 문맥으로 자연스럽게 완성함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u05-g142",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G142",
    "baseJa": "長い間お待たせして、本当にすみませんでした。",
    "baseEn": "I am truly sorry for keeping you waiting for a long time.",
    "baseKo": "오랜 시간 기다리게 해 드려 정말 죄송했습니다.",
    "variationGoalEn": "Using the structure 使役形 (〜させる) from the model sentence, write your own parallel sentence for this situation: Apologize politely for keeping someone waiting (待たせてすみません), OR explain how a teacher/parent had students/children practice or read something. (Write one polite sentence using a properly conjugated causative verb.)",
    "variationGoalKo": "기준 문장의 「使役形 (〜させる)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 상대를 기다리게 해 죄송하다고 사과하거나, 선생님/부모님이 학생·아이에게 연습·독서를 시킨 상황을 말하는 상황입니다. (사역형(〜せる / 〜させる)을 정확히 활용해 정중한 문장을 써 보세요.)",
    "modelAnswerJa": "先生は学生に毎日漢字を書かせます。",
    "acceptableAlternatives": [
      "母を心配させたくありません。"
    ],
    "rubricEn": [
      "Applies godan (-せる), ichidan (-させる), or irregular (させる/こさせる) accurately",
      "Conjugates the resulting causative verb as an ichidan verb"
    ],
    "rubricKo": [
      "동사 그룹별 사역형 활용 규칙을 정확히 적용함",
      "결과 사역 동사를 1단 동사처럼 올바르게 활용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u05-g143",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G143",
    "baseJa": "先生は学生に自分の好きなテーマを自由に選ばせてくれました。",
    "baseEn": "The teacher kindly let the students freely choose their own favorite topic.",
    "baseKo": "선생님께서 학생들에게 자신이 좋아하는 주제를 자유롭게 고르게 해 주셨습니다.",
    "variationGoalEn": "Using the structure 強制 vs 許可 from the model sentence, write your own parallel sentence for this situation: Contrast a permissive parenting/workplace example (letting someone choose/try freely) OR clearly show permission vs. coercion using contextual adverbs. (Write one polite sentence that clearly conveys PERMISSION (allowing someone to do what they want) using a causative verb.)",
    "variationGoalKo": "기준 문장의 「強制 vs 許可」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 자녀나 후배에게 원하는 일을 자유롭게 하게 해 준(허용) 사례, 또는 규칙상 어쩔 수 없이 시킨(강제) 사례를 분명히 표현하는 상황입니다. (강제가 아닌 \"허용(원하는 대로 하게 해 주다)\"의 의미가 분명히 드러나는 사역 문장을 써 보세요.)",
    "modelAnswerJa": "母は私を海外へ留学させてくれました。",
    "acceptableAlternatives": [
      "熱がある子どもを学校を休ませてゆっくり寝かせました。"
    ],
    "rubricEn": [
      "Conjugates the causative verb accurately",
      "Includes clear contextual or benefactive cues signaling permission"
    ],
    "rubricKo": [
      "사역 동사를 정확히 활용함",
      "강제가 아닌 허용 뉘앙스가 드러나는 문맥·표현을 적절히 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u06-g146",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G146",
    "baseJa": "子どもの頃、母に毎日嫌いなピーマンを食べさせられました。",
    "baseEn": "When I was a child, I was made by my mother to eat green peppers I disliked every day.",
    "baseKo": "어릴 때 어머니 때문에 매일 싫어하는 피망을 억지로 먹었습니다.",
    "variationGoalEn": "Using the structure 使役受身形 (〜させられる) from the model sentence, write your own parallel sentence for this situation: Recall a childhood memory or busy workday where a parent, teacher, or boss made you do something reluctantly (like eating vegetables, memorizing a long speech, or waiting a long time). (Write one polite sentence from your own perspective using 〜させられました / 〜せられました.)",
    "variationGoalKo": "기준 문장의 「使役受身形 (〜させられる)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 어릴 때 싫어하는 음식을 억지로 먹었거나, 상사·선생님 지시로 야근·암기를 해야 했던 경험을 말하는 상황입니다. (화자 시점의 사역수동형(〜させられました / 〜せられました)을 사용해 경험을 말해 보세요.)",
    "modelAnswerJa": "昨日は部長に夜遅くまで残業させられました。",
    "acceptableAlternatives": [
      "病院で二時間も待たせられました。"
    ],
    "rubricEn": [
      "Conjugates causative-passive accurately without dropping させ",
      "Marks the compelling authority with に while keeping the speaker as subject"
    ],
    "rubricKo": [
      "사역수동형(させられました 등)을 정확히 활용함",
      "화자를 주어로, 강요 주체를 「に」로 올바르게 표시함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u06-g147",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G147",
    "baseJa": "人気のレストランで一時間以上も待たされました。",
    "baseEn": "I was kept waiting for over an hour at the popular restaurant.",
    "baseKo": "인기 있는 식당에서 한 시간 넘게 기다려야 했습니다.",
    "variationGoalEn": "Using the structure 五段短縮形 (〜される) from the model sentence, write your own parallel sentence for this situation: Tell a friend about a time you were kept waiting a long time at a clinic/restaurant, had to walk miles, or had to rewrite a long paper. (Write one polite sentence using a shortened godan causative-passive verb (e.g., 待たされました, 歩かされました, 書かされました).)",
    "variationGoalKo": "기준 문장의 「五段短縮形 (〜される)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 병원이나 식당에서 한참 기다렸거나, 너무 많이 걸었거나, 서류를 다시 써야 했던 피곤한 경험을 말하는 상황입니다. (5단 사역수동 단축형(待たされました·歩かされました·書かされました 등)을 사용해 경험을 말해 보세요.)",
    "modelAnswerJa": "間違えてしまって、書類を全部書き直さされました（→ 書き直させられました：直すが-すなので注意！）／ 書類を全部書かされました。",
    "acceptableAlternatives": [
      "旅行で毎日十キロも歩かされました。"
    ],
    "rubricEn": [
      "Applies 〜される shortening strictly to a non-す godan verb",
      "Avoids mistakenly shortening -す verbs or ichidan verbs"
    ],
    "rubricKo": [
      "-す 어미가 아닌 5단 동사에만 「〜される」 단축형을 정확히 적용함",
      "피곤함·강요 뉘앙스를 자연스럽게 표현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u07-g150",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G150",
    "baseJa": "妹が数学で困っていたので、宿題を教えてあげました。",
    "baseEn": "Because my younger sister was struggling with math, I taught her her homework.",
    "baseKo": "여동생이 수학 때문에 힘들어해서 숙제를 가르쳐 주었습니다.",
    "variationGoalEn": "Using the structure 〜てあげる from the model sentence, write your own parallel sentence for this situation: Describe a kind favor you did for a younger sibling, pet, close friend, or lost child (making sure NOT to aim 〜てあげる directly at a superior!). (Write one polite sentence using 〜てあげました / 〜てあげます in a pragmatically appropriate relationship.)",
    "variationGoalKo": "기준 문장의 「〜てあげる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동생·반려동물·친한 친구·길 잃은 아이에게 친절을 베푼 일을 친구에게 이야기하는 상황입니다. (화용적으로 자연스러운 대상(가족·후배·친구·아이 등)을 골라 「〜てあげました / 〜てあげます」 문장을 써 보세요.)",
    "modelAnswerJa": "友達の引っ越しを手伝ってあげました。",
    "acceptableAlternatives": [
      "疲れている母のために、晩ごはんを作ってあげました。"
    ],
    "rubricEn": [
      "Selects an appropriate beneficiary (peer, family, child — not a superior directly)",
      "Uses accurate て-form + あげます/あげました"
    ],
    "rubricKo": [
      "화용적으로 적절한 대상(가족·친구·아이 등)을 선택함",
      "정확한 て형에 「あげます/あげました」를 결합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u07-g151",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G151",
    "baseJa": "雨の日、同僚が車で駅まで送ってくれました。",
    "baseEn": "On a rainy day, my colleague kindly drove me to the station.",
    "baseKo": "비 오는 날 동료가 차로 역까지 데려다 주었습니다.",
    "variationGoalEn": "Using the structure 〜てくれる from the model sentence, write your own parallel sentence for this situation: Thank a friend directly using 〜てくれてありがとう, OR tell someone about a kind thing a friend/colleague/teacher did for you recently. (Write one polite sentence expressing gratitude for someone’s favor using 〜てくれました (or 〜てくださいました).)",
    "variationGoalKo": "기준 문장의 「〜てくれる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구에게 고마움을 직접 전하거나(〜てくれてありがとう), 최근 친구·동료·선생님이 베풀어 준 친절을 이야기하는 상황입니다. (「〜てくれました」(윗사람이면 「〜てくださいました」)를 사용해 감사가 담긴 정중한 문장을 써 보세요.)",
    "modelAnswerJa": "忙しいのに、相談に乗ってくれて本当にありがとうございます。",
    "acceptableAlternatives": [
      "先生が推薦状を書いてくださいました。"
    ],
    "rubricEn": [
      "Places the outside helper (never 私) as subject",
      "Uses 〜てくれました / 〜てくださいました accurately with gratitude"
    ],
    "rubricKo": [
      "호의를 베푼 타인을 주어로 정확히 배치함",
      "감사가 담긴 「〜てくれました / 〜てくださいました」를 올바르게 활용함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u08-g154",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G154",
    "baseJa": "日本の大学院に進学するために、毎朝六時に起きて研究計画書を書いています。",
    "baseEn": "In order to enter a Japanese graduate school, I wake up at six every morning and write my research proposal.",
    "baseKo": "일본 대학원에 진학하기 위해 매일 아침 여섯 시에 일어나 연구계획서를 쓰고 있습니다.",
    "variationGoalEn": "Using the structure 〜ために from the model sentence, write your own parallel sentence for this situation: In a scholarship interview, you are asked why you wake up early every morning. (Write one polite sentence explaining a concrete study or career goal using volitional V-dictionary + ために.)",
    "variationGoalKo": "기준 문장의 「〜ために」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 장학금 면접에서 매일 아침 일찍 일어나는 이유를 질문받았습니다. (구체적인 학습·진로 목표를 의지동사 사전형 + ために로 표현한 정중한 문장을 쓰세요.)",
    "modelAnswerJa": "資格を取るために、毎朝一時間勉強しています。",
    "acceptableAlternatives": [
      "東京で働くために、毎朝ニュースを聞いています。"
    ],
    "rubricEn": [
      "Attaches ために directly to a volitional verb dictionary form.",
      "Main clause describes a deliberate action by the same subject.",
      "Uses polite interview-appropriate style."
    ],
    "rubricKo": [
      "의지동사 사전형에 ために를 바르게 결합했다.",
      "주절에 같은 주어의 구체적인 노력 행동이 나온다.",
      "면접 상황에 맞는 정중체를 사용했다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u08-g155",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G155",
    "baseJa": "明日の飛行機に遅れないように、目覚まし時計を二つセットしました。",
    "baseEn": "I set two alarm clocks so that I will not be late for tomorrow’s flight.",
    "baseKo": "내일 비행기에 늦지 않도록 알람 시계를 두 개 맞춰 두었습니다.",
    "variationGoalEn": "Using the structure 〜ように from the model sentence, write your own parallel sentence for this situation: You are leaving a quick note for a roommate explaining why you set two alarms for tomorrow’s early flight. (Write one natural sentence using a negative preventative clause with 〜ないように.)",
    "variationGoalKo": "기준 문장의 「〜ように」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 내일 이른 비행기 때문에 알람을 두 개 맞춰 둔 이유를 룸메이트에게 메모로 남기는 상황입니다. (〜ないように를 사용한 부정 예방 목적 문장을 자연스럽게 작성하세요.)",
    "modelAnswerJa": "寝坊しないように、アラームを二つかけました。",
    "acceptableAlternatives": [
      "飛行機に乗り遅れないように、早めに目覚ましを設定しました。"
    ],
    "rubricEn": [
      "Uses V-ない + ように correctly.",
      "Main clause states a concrete preventative step.",
      "Natural everyday Japanese phrasing."
    ],
    "rubricKo": [
      "동사 ない형 + ように 결합이 정확하다.",
      "주절에 구체적인 예방 행동이 제시되어 있다.",
      "일상 상황에 어울리는 자연스러운 일본어다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u09-g158",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G158",
    "baseJa": "二日前に速達で送ったので、もう届いているはずです。",
    "baseEn": "Since we sent it by express mail two days ago, it should have arrived already.",
    "baseKo": "이틀 전에 속달로 보냈으니 이미 도착해 있을 것입니다.",
    "variationGoalEn": "Using the structure 〜はずだ / 〜はずがない from the model sentence, write your own parallel sentence for this situation: A coworker worries that a package sent by express courier two days ago might still be in the warehouse. (Write one reassuring polite sentence explaining that it should have arrived already, using 〜はずです.)",
    "variationGoalKo": "기준 문장의 「〜はずだ / 〜はずがない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 이틀 전 특급 택배로 보낸 소포가 아직 창고에 있을까 봐 동료가 걱정하고 있습니다. (근거를 들어 이미 도착했을 것이라고 안심시키는 정중한 문장을 〜はずです로 작성하세요.)",
    "modelAnswerJa": "速達で発送しましたから、今日中には着くはずです。",
    "acceptableAlternatives": [
      "昨日発送済みなので、まだ倉庫にあるはずがありません。"
    ],
    "rubricEn": [
      "States an objective basis for the expectation.",
      "Attaches はずです correctly to plain form.",
      "Matches the workplace reassurance tone."
    ],
    "rubricKo": [
      "예상의 객관적 근거를 함께 제시했다.",
      "보통형 + はずです 접속이 정확하다.",
      "동료를 안심시키는 정중한 어조다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u09-g159",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G159",
    "baseJa": "一週間ずっと残業していたのだから、相当疲れているに違いない。",
    "baseEn": "Since they worked overtime all week, they must be really exhausted.",
    "baseKo": "일주일 내내 야근을 했으니 상당히 피곤해 있음에 틀림없다.",
    "variationGoalEn": "Using the structure 〜に違いない from the model sentence, write your own parallel sentence for this situation: Your friend worked overtime all week without taking a day off and looks exhausted today. (Write one empathetic sentence stating your strong conviction that they must be exhausted, using 〜に違いない / に違いありません.)",
    "variationGoalKo": "기준 문장의 「〜に違いない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 친구가 이번 주 내내 하루도 쉬지 않고 야근해서 오늘 몹시 피곤해 보입니다. (친구가 틀림없이 매우 피곤할 것이라는 확신을 〜に違いない로 표현하세요.)",
    "modelAnswerJa": "毎日遅くまで働いていたから、とても疲れているに違いありません。",
    "acceptableAlternatives": [
      "休みなしで頑張っていたから、大変だったに違いない。"
    ],
    "rubricEn": [
      "Attaches に違いない accurately to plain form or na-adj stem.",
      "Grounds the conviction in an observable clue.",
      "Natural empathetic register."
    ],
    "rubricKo": [
      "보통형/な형용사 어간에 に違いない를 바르게 붙였다.",
      "확신의 근거(연속 야근 등)가 문맥에 드러난다.",
      "자연스러운 공감 어조를 유지했다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u10-g162",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G162",
    "baseJa": "来週の月曜日、近所の図書館は工事で休みだそうです。",
    "baseEn": "I heard that the neighborhood library is closed next Monday for renovation.",
    "baseKo": "다음 주 월요일에 동네 도서관이 공사 때문에 휴관이라고 합니다.",
    "variationGoalEn": "Using the structure 〜そうだ (hearsay) from the model sentence, write your own parallel sentence for this situation: You read on the city website that the neighborhood library will renovate and close next Monday. (Write one polite sentence telling a friend what you heard/read using plain form + そうです.)",
    "variationGoalKo": "기준 문장의 「〜そうだ (hearsay)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 시청 홈페이지에서 동네 도서관이 리모델링 때문에 다음 주 월요일에 휴관한다는 글을 읽었습니다. (읽거나 들은 휴관 소식을 보통형 + そうです로 친구에게 정중하게 전달하세요.)",
    "modelAnswerJa": "来週の月曜日は、図書館が改装のため閉まるそうです。",
    "acceptableAlternatives": [
      "市のサイトによると、来週の月曜日は図書館が休館だそうです。"
    ],
    "rubricEn": [
      "Uses plain form (including だ for nouns/na-adj) before そうです.",
      "Keeps そうです in non-past form.",
      "Accurately conveys secondhand information."
    ],
    "rubricKo": [
      "보통형(명사/な형용사는 だ 포함) 뒤에 そうです를 바르게 붙였다.",
      "そうです 자체를 과거형으로 바꾸지 않았다.",
      "전달받은 소식임을 자연스럽게 표현했다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u10-g163",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G163",
    "baseJa": "最近の観光調査によると、今年の秋は京都を訪れる旅行者が増えたそうです。",
    "baseEn": "According to a recent tourism survey, travelers visiting Kyoto increased this autumn.",
    "baseKo": "최근 관광 조사에 따르면 올해 가을 교토를 찾는 여행객이 늘었다고 합니다.",
    "variationGoalEn": "Using the structure 〜によると from the model sentence, write your own parallel sentence for this situation: You read a recent tourism survey showing that autumn visits to Kyoto increased this year. (Write one polite sentence citing the survey using 〜によると and closing with an appropriate reportative ending.)",
    "variationGoalKo": "기준 문장의 「〜によると」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 최근 관광 조사에서 올해 가을 교토 방문객이 늘었다는 결과를 읽었습니다. (〜によると로 조사를 인용하고 알맞은 전문 종결로 마무리하는 정중한 문장을 쓰세요.)",
    "modelAnswerJa": "最近の調査によると、今年秋に京都へ行く観光客が増えたらしいです。",
    "acceptableAlternatives": [
      "観光庁の発表によると、秋の京都訪問客は前年より増えたとのことです。"
    ],
    "rubricEn": [
      "Cites an explicit source noun with によると (or によれば).",
      "Closes with a valid hearsay ending (そうです / らしいです / とのことです).",
      "Uses accurate plain-form attachment before the reportative ending."
    ],
    "rubricKo": [
      "명사 출처 뒤에 によると(또는 によれば)를 정확히 붙였다.",
      "そうです/らしいです/とのことです 등 전문 종결과 바르게 호응했다.",
      "전문 종결 앞의 보통형 접속이 정확하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u11-g166",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G166",
    "baseJa": "すみません、一番上の箱が落ちそうですよ。持ちましょうか。",
    "baseEn": "Excuse me, the top box looks like it’s about to fall! Shall I help carry it?",
    "baseKo": "실례합니다, 맨 위 상자가 떨어질 것 같아요. 들어 드릴까요?",
    "variationGoalEn": "Using the structure 〜そうだ (looks like) from the model sentence, write your own parallel sentence for this situation: You see a coworker carrying a tall stack of boxes that is wobbling toward the edge. (Write one polite warning sentence using verb masu-stem + そうですよ.)",
    "variationGoalKo": "기준 문장의 「〜そうだ (looks like)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동료가 높이 쌓아 든 상자 더미가 흔들리며 금방이라도 떨어질 것 같은 상황입니다. (동사 ます어간 + そうですよ를 써서 정중하게 주의를 주는 문장을 작성하세요.)",
    "modelAnswerJa": "危ないですよ、荷物が崩れそうです。少し持ちますね。",
    "acceptableAlternatives": [
      "その荷物、とても重そうですね。落ちそうなので手伝います。"
    ],
    "rubricEn": [
      "Attaches そうです directly to the verb masu-stem.",
      "Captures an imminent physical event.",
      "Natural, helpful workplace phrasing."
    ],
    "rubricKo": [
      "동사 ます어간에 そうです를 정확히 결합했다.",
      "금방이라도 일어날 물리적 조짐을 잘 포착했다.",
      "상대를 배려하는 자연스러운 경고 표현이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u11-g167",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G167",
    "baseJa": "いい香りがして湯気も出ているので、誰かがさっきコーヒーを淹れたようです。",
    "baseEn": "Since it smells nice and steam is rising, it seems someone just brewed coffee.",
    "baseKo": "좋은 향기가 나고 김도 올라오는 걸 보니 누군가 방금 커피를 내린 것 같습니다.",
    "variationGoalEn": "Using the structure 〜ようだ / 〜みたいだ from the model sentence, write your own parallel sentence for this situation: You walk into the office kitchen and smell freshly brewed coffee, and the carafe is still steaming. (Write one polite sentence expressing your sensory inference using 〜ようです.)",
    "variationGoalKo": "기준 문장의 「〜ようだ / 〜みたいだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 사무실 탕비실에 들어가니 갓 내린 커피 향이 나고 주전자에서 김이 모락모락 나고 있습니다. (직접 맡고 본 감각 단서를 바탕으로 〜ようです를 사용한 정중한 추측 문장을 쓰세요.)",
    "modelAnswerJa": "コーヒーのいいにおいがします。さっき淹れたばかりのようですね。",
    "acceptableAlternatives": [
      "ポットがまだ温かいので、誰かが入れたみたいです。"
    ],
    "rubricEn": [
      "Grounds the inference in direct sensory evidence (smell, steam, warmth).",
      "Attaches ようです (or みたいです) accurately.",
      "Natural conversational politeness."
    ],
    "rubricKo": [
      "냄새·김·온기 등 직접 감각 단서를 근거로 제시했다.",
      "ようです(또는 みたいです) 접속이 정확하다.",
      "자연스러운 정중체 추측 표현이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u12-g171",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G171",
    "baseJa": "どんなに忙しい日でも、昼休みに十五分は外を歩くことにしています。",
    "baseEn": "No matter how busy the day is, I make it a rule to walk outside for fifteen minutes during lunch.",
    "baseKo": "아무리 바쁜 날이라도 점심시간에 15분은 밖을 걷기로 하고 있습니다.",
    "variationGoalEn": "Using the structure 〜ことにする from the model sentence, write your own parallel sentence for this situation: A friend asks how you stay energized during busy weeks. (Write one polite sentence describing a personal daily habit you practice using 〜ことにしています.)",
    "variationGoalKo": "기준 문장의 「〜ことにする」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 바쁜 주간에도 체력을 어떻게 유지하는지 친구가 묻는 상황입니다. (스스로 정해 실천 중인 건강 습관을 〜ことにしています로 정중하게 답하세요.)",
    "modelAnswerJa": "夜十時以降はスマートフォンを見ないことにしています。",
    "acceptableAlternatives": [
      "毎朝必ずコップ一杯の水を飲むことにしています。"
    ],
    "rubricEn": [
      "Uses V-dict or V-ない + ことにしています accurately.",
      "Describes a controllable personal rule.",
      "Natural conversational politeness."
    ],
    "rubricKo": [
      "동사 사전형/ない형 + ことにしています 결합이 정확하다.",
      "스스로 통제 가능한 개인 습관을 제시했다.",
      "자연스러운 정중체 답변이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b11-u12-g172",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G172",
    "baseJa": "このたび、来月より弊社オフィスが新しいビルへ移転することになりました。",
    "baseEn": "Our office is set to relocate to a new building starting next month.",
    "baseKo": "이번에 다음 달부터 당사 사무실이 새 건물로 이전하게 되었습니다.",
    "variationGoalEn": "Using the structure 〜ことになる from the model sentence, write your own parallel sentence for this situation: You are writing a brief email to a client announcing that your office will relocate to a new building next month. (Write one formal polite sentence announcing the relocation using 〜ことになりました.)",
    "variationGoalKo": "기준 문장의 「〜ことになる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 다음 달 사무실이 새 건물로 이전하게 되었음을 거래처에 알리는 짧은 메일 상황입니다. (〜ことになりました를 사용하여 사무실 이전 소식을 정중하게 안내하는 문장을 쓰세요.)",
    "modelAnswerJa": "来月から私たちの事務所が新しいビルに引っ越すことになりました。",
    "acceptableAlternatives": [
      "来月一日より、事務所が新ビルへ移転することになりましたのでお知らせいたします。"
    ],
    "rubricEn": [
      "Attaches ことになりました accurately to verb dictionary form.",
      "Matches modest formal business announcement tone.",
      "Clearly communicates the timing and event."
    ],
    "rubricKo": [
      "동사 사전형 + ことになりました 접속이 정확하다.",
      "거래처 안내에 어울리는 겸손한 비즈니스 문체다.",
      "이전 시기와 내용이 명확히 전달된다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u01-g176",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G176",
    "baseJa": "さっきエアコンが急に消えたので、もう一度スイッチをつけました。",
    "baseEn": "The air conditioner suddenly turned off a moment ago, so I switched it back on.",
    "baseKo": "방금 에어컨이 갑자기 꺼져서 다시 스위치를 켰습니다.",
    "variationGoalEn": "Using the structure 自動詞 vs 他動詞ペア from the model sentence, write your own parallel sentence for this situation: During a small office power blip, the air conditioner turned off by itself, so you turned it back on. (Write one natural polite sentence combining an intransitive verb (turned off) and its transitive partner (turned on).)",
    "variationGoalKo": "기준 문장의 「自動詞 vs 他動詞ペア」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 사무실에 짧은 정전이 일어나 에어컨이 저절로 꺼져서 당신이 다시 켠 상황입니다. (자동사(꺼지다)와 타동사(켜다)를 한 문장 안에서 대조하여 정중하게 작성하세요.)",
    "modelAnswerJa": "停電でエアコンが止まったので、私がもう一度つけました。",
    "acceptableAlternatives": [
      "部屋の電気が消えたから、すぐ電気をつけました。"
    ],
    "rubricEn": [
      "Uses intransitive verb with が for the spontaneous event.",
      "Uses transitive verb with を for the deliberate human action.",
      "Verb conjugations and particles are accurate."
    ],
    "rubricKo": [
      "저절로 일어난 현상에 が + 자동사를 정확히 썼다.",
      "의도적 조작 행동에 を + 타동사를 정확히 썼다.",
      "동사 활용과 조사 결합이 정확하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u01-g177",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G177",
    "baseJa": "探していたノートが机の下で見つかりました。それから、明日の勉強計画を自分で決めました。",
    "baseEn": "The notebook I was looking for turned up under the desk. After that, I set tomorrow’s study plan myself.",
    "baseKo": "찾고 있던 노트가 책상 아래에서 발견되었습니다. 그런 다음 내일 공부 계획을 스스로 정했습니다.",
    "variationGoalEn": "Using the structure が + 自動詞 / を + 他動詞 from the model sentence, write your own parallel sentence for this situation: You spent an hour looking for a lost notebook and finally found it, and also decided on tomorrow’s study schedule. (Write two sentences: one using が + intransitive (見つかる / 決まる) and one using を + transitive (見つける / 決める).)",
    "variationGoalKo": "기준 문장의 「が + 自動詞 / を + 他動詞」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 잃어버린 노트를 한 시간 동안 찾다가 마침내 찾았고, 내일 공부 일정도 정한 상황입니다. (が + 자동사 문장 하나와 を + 타동사 문장 하나를 각각 작성하세요.)",
    "modelAnswerJa": "鍵がやっと見つかりました。すぐに次の予定を決めました。",
    "acceptableAlternatives": [
      "会議の時間が決まりました。資料の準備を今日から始めます。"
    ],
    "rubricEn": [
      "Correctly pairs が with an intransitive verb.",
      "Correctly pairs を with a transitive verb.",
      "Zero particle-transitivity mismatch."
    ],
    "rubricKo": [
      "が + 자동사 호응이 정확하다.",
      "を + 타동사 호응이 정확하다.",
      "조사와 동사 자·타동사 불일치가 없다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u02-g180",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G180",
    "baseJa": "もう席ごとに資料が置いてあって、プロジェクターも準備してあります。",
    "baseEn": "Handouts have already been placed at each seat, and the projector has been set up too.",
    "baseKo": "벌써 자리마다 자료가 놓여 있고 프로젝터도 준비되어 있습니다.",
    "variationGoalEn": "Using the structure 〜てある from the model sentence, write your own parallel sentence for this situation: You arrive at a meeting room early and notice that handouts are neatly placed on each seat and the projector has been set up. (Write one polite sentence describing the prepared room using [Object]が + transitive V-てあります.)",
    "variationGoalKo": "기준 문장의 「〜てある」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 회의실에 일찍 도착해 보니 자리마다 자료가 놓여 있고 프로젝터도 준비되어 있습니다. ([대상]が + 타동사 てあります를 사용해 미리 준비된 회의실 상태를 정중하게 묘사하세요.)",
    "modelAnswerJa": "机の上に資料が並べてあります。",
    "acceptableAlternatives": [
      "ホワイトボードに今日の予定が書いてあります。"
    ],
    "rubricEn": [
      "Uses transitive verb(s) before てある/てあります.",
      "Marks the prepared object with が or は/も.",
      "Conveys an intentional prepared state."
    ],
    "rubricKo": [
      "てあります 앞에 타동사를 정확히 사용했다.",
      "대상에 が 또는 は/も를 바르게 결합했다.",
      "사전 준비된 결과 상태의 뉘앙스가 자연스럽다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u02-g181",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G181",
    "baseJa": "左の窓は風でひびが入っています。右の窓は換気のために開けてあります。",
    "baseEn": "The left window is cracked from the wind. The right window has been opened for ventilation.",
    "baseKo": "왼쪽 창문은 바람에 금이 가 있습니다. 오른쪽 창문은 환기를 위해 열어 놓여 있습니다.",
    "variationGoalEn": "Using the structure 自動詞+ている vs 他動詞+てある from the model sentence, write your own parallel sentence for this situation: You walk into a room: one window is cracked from last night’s wind, and the other window has been opened wide on purpose to air out the room. (Write two short sentences contrasting the accidental state (自動詞 + ている) and the purposeful state (他動詞 + てある).)",
    "variationGoalKo": "기준 문장의 「自動詞+ている vs 他動詞+てある」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 방에 들어가니 한쪽 창문은 간밤의 바람에 금이 가 있고, 다른 창문은 환기를 위해 일부러 활짝 열어 둔 상태입니다. (우발적 상태(자동사+ている)와 의도적 준비 상태(타동사+てある)를 대조해 두 문장으로 쓰세요.)",
    "modelAnswerJa": "右の窓が割れています。左の窓は空気を入れ替えるために開けてあります。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses intransitive verb + ている for the natural/accidental state.",
      "Uses transitive verb + てある for the intentional prepared state.",
      "Both particles and verb transitivity align accurately."
    ],
    "rubricKo": [
      "우발적 상태에 자동사 + ている를 정확히 썼다.",
      "환기 목적의 상태에 타동사 + てある를 정확히 썼다.",
      "조사와 자·타동사 결합이 모두 정확하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u03-g184",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G184",
    "baseJa": "難しいエラーが直らずに諦めかけたとき、ふと解決策が浮かびました。",
    "baseEn": "Just when I was about to give up because the tricky error wouldn’t go away, a solution suddenly came to mind.",
    "baseKo": "어려운 오류가 해결되지 않아 포기하려던 찰나, 문득 해결책이 떠올랐습니다.",
    "variationGoalEn": "Using the structure 〜かける from the model sentence, write your own parallel sentence for this situation: You almost gave up on solving a difficult coding bug last night, when a sudden idea helped you fix it. (Write one natural sentence using V-masu stem + かけた (or かけのN) to describe nearly giving up.)",
    "variationGoalKo": "기준 문장의 「〜かける」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 어젯밤 어려운 버그를 고치다 포기할 뻔했는데, 문득 좋은 아이디어가 떠올라 해결한 상황입니다. (동사 ます어간 + かけた를 사용해 포기할 뻔했던 순간을 자연스럽게 묘사하세요.)",
    "modelAnswerJa": "途中で諦めかけましたが、最後までもう一度試してみました。",
    "acceptableAlternatives": [
      "机に書きかけのレポートを置いたまま寝てしまいました。"
    ],
    "rubricEn": [
      "Attaches かける/かけた/かけの accurately to the verb masu-stem.",
      "Captures the \"on the verge / incomplete\" aspectual nuance.",
      "Natural Japanese sentence flow."
    ],
    "rubricKo": [
      "동사 ます어간 + かけた/かけの 접속이 정확하다.",
      "임박·미완료의 상(aspect) 뉘앙스가 정확히 드러난다.",
      "자연스러운 일본어 문장이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u03-g185",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G185",
    "baseJa": "苦しい場面もありましたが、最後まで42キロを走り切りました。今は本当に疲れ切っています。",
    "baseEn": "There were tough moments, but I ran the full 42 kilometers to the very end. Right now I am utterly exhausted.",
    "baseKo": "힘든 순간도 있었지만 끝까지 42km를 완주했습니다. 지금은 정말 완전히 지쳐 있습니다.",
    "variationGoalEn": "Using the structure 〜切る / 〜切れない (aspectual completion) from the model sentence, write your own parallel sentence for this situation: You trained for months and finally finished running a full marathon—and afterward you were completely exhausted. (Write one or two natural sentences using 〜切る (or 〜切れない) to highlight total completion or extreme exhaustion.)",
    "variationGoalKo": "기준 문장의 「〜切る / 〜切れない (aspectual completion)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 몇 달간 연습해 마침내 마라톤을 끝까지 완주했고, 그 뒤 완전히 기진맥진해진 상황입니다. (〜切る(또는 〜切れない)를 사용해 완주·완전 소진의 느낌을 생생하게 표현하세요.)",
    "modelAnswerJa": "分厚い専門書を一週間で読み切りました。",
    "acceptableAlternatives": [
      "机に並べ切れないほどたくさんの資料が届きました。"
    ],
    "rubricEn": [
      "Attaches 切る / 切れない cleanly to verb masu-stem.",
      "Uses godan conjugation accurately (切った / 切っている / 切れない).",
      "Highlights full completion or extreme extent beyond neutral 終わる."
    ],
    "rubricKo": [
      "동사 ます어간 + 切る/切れない 결합이 정확하다.",
      "5단 동사 활용(切った/切っている/切れない)이 정확하다.",
      "단순 종료를 넘어 완수·극한 상태의 뉘앙스를 잘 살렸다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u04-g188",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G188",
    "baseJa": "三代も続いているお店なんですね。それで本の品ぞろえがこんなに素晴らしいわけですね。",
    "baseEn": "Oh, it’s a shop that has continued for three generations! No wonder the book selection is this wonderful.",
    "baseKo": "3대째 이어져 온 가게로군요. 그래서 책 구성이 이렇게 훌륭한 거였네요.",
    "variationGoalEn": "Using the structure 〜わけだ from the model sentence, write your own parallel sentence for this situation: You find out that a neighborhood bookstore has been run by three generations of the same family, which explains why its selection is so curated. (Write one polite sentence expressing this logical realization using 〜わけです(ね).)",
    "variationGoalKo": "기준 문장의 「〜わけだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동네 서점이 한 가족이 3대째 운영해 왔다는 이야기를 듣고, 그래서 책 구성이 그렇게 훌륭하구나 하고 납득한 상황입니다. (〜わけです(ね)를 사용하여 이유를 듣고 납득하는 정중한 문장을 작성하세요.)",
    "modelAnswerJa": "長年地元で愛されているから、品ぞろえが豊富なわけですね。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Links an explicit reason/premise to a confirmed fact.",
      "Attaches わけです(ね) accurately to plain form (or Na-adj+な).",
      "Conveys authentic \"no wonder / that makes sense\" realization."
    ],
    "rubricKo": [
      "앞선 근거와 확인된 사실을 논리적으로 연결했다.",
      "보통형(또는 な형+な) + わけです(ね) 접속이 정확하다.",
      "\"과연 그래서 그렇구나\"라는 납득의 어감이 자연스럽다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u04-g189",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G189",
    "baseJa": "毎週一緒に模擬試験を解いてくれたおかげで、無事に合格することができました。",
    "baseEn": "Thanks to you practicing mock exams with me every week, I was able to pass safely.",
    "baseKo": "매주 함께 모의시험을 풀어 준 덕분에 무사히 합격할 수 있었습니다.",
    "variationGoalEn": "Using the structure 〜おかげで from the model sentence, write your own parallel sentence for this situation: You passed an important Japanese certification exam and want to thank your study partner. (Write one warm polite sentence using 〜おかげで to credit their support.)",
    "variationGoalKo": "기준 문장의 「〜おかげで」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 중요한 일본어 자격시험에 합격해 함께 공부한 파트너에게 감사를 전하는 상황입니다. (〜おかげで를 사용해 파트너의 도움에 감사를 전하는 정중한 문장을 쓰세요.)",
    "modelAnswerJa": "あなたのおかげで、最後まで諦めずに合格できました。",
    "acceptableAlternatives": [
      "分かりやすいノートを共有してくれたおかげで、高得点が取れました。"
    ],
    "rubricEn": [
      "Correctly attaches おかげで to Noun+の or plain verb clause.",
      "Pairs with an unmistakably positive outcome.",
      "Expresses genuine gratitude politely."
    ],
    "rubricKo": [
      "명사+の 또는 보통형 + おかげで 접속이 정확하다.",
      "명백한 긍정적 결과와 자연스럽게 호응한다.",
      "진심 어린 감사가 정중하게 드러난다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u05-g192",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G192",
    "baseJa": "成人は一日に七時間ほど眠るのが健康に良いと言われています。",
    "baseEn": "It is generally said that sleeping about seven hours a day is good for an adult’s health.",
    "baseKo": "성인은 하루에 7시간 정도 자는 것이 건강에 좋다고 알려져 있습니다.",
    "variationGoalEn": "Using the structure 〜と言われている from the model sentence, write your own parallel sentence for this situation: You are opening a short presentation on sleep habits by stating a widely accepted scientific view. (Write one formal sentence introducing a general consensus using 〜と言われています.)",
    "variationGoalKo": "기준 문장의 「〜と言われている」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 수면 습관에 관한 짧은 발표를 시작하며 널리 알려진 과학적 견해를 소개하는 상황입니다. (〜と言われています를 사용해 일반적인 정설을 소개하는 격식 있는 문장을 작성하세요.)",
    "modelAnswerJa": "寝る前のスマートフォンは睡眠の質を下げると言われています。",
    "acceptableAlternatives": [
      "朝の光を浴びることは体内時計を整えるのに効果的だと言われています。"
    ],
    "rubricEn": [
      "Uses accurate plain form (including だ for Na-adj/Noun) before と言われています.",
      "Expresses general/established consensus rather than a single person’s quote.",
      "Appropriate presentation register."
    ],
    "rubricKo": [
      "と言われています 앞의 보통형(な형·명사 だ 포함) 접속이 정확하다.",
      "개인 발언이 아닌 일반 정설을 적절히 제시했다.",
      "발표 도입에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u05-g193",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G193",
    "baseJa": "先ほど会場の担当者から返信があり、追加のマイクは午前九時までに準備できるとのことでした。",
    "baseEn": "The venue coordinator just replied that the extra microphones will be ready by 9:00 AM.",
    "baseKo": "방금 행사장 담당자에게서 회신이 왔는데, 추가 마이크는 오전 9시까지 준비할 수 있다고 합니다.",
    "variationGoalEn": "Using the structure 〜とのことだ from the model sentence, write your own parallel sentence for this situation: You received an email from the conference venue confirming that extra microphones will be ready by 9:00 AM. (Write one formal sentence relaying this confirmation to your event team using 〜とのことです(／とのことでした).)",
    "variationGoalKo": "기준 문장의 「〜とのことだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 행사장 담당자로부터 오전 9시까지 추가 마이크를 준비해 두겠다는 확인 메일을 받았습니다. (〜とのことです(또는 とのことでした)를 사용하여 행사장 측 회신 내용을 팀에 격식 있게 공유하세요.)",
    "modelAnswerJa": "会場側によると、追加のマイクは朝九時までに用意してもらえるとのことです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Clearly identifies the official source of the message.",
      "Uses plain form + とのことです / とのことでした accurately.",
      "Matches formal workplace relay tone."
    ],
    "rubricKo": [
      "공식 출처(행사장 담당자 등)를 명확히 밝혔다.",
      "보통형 + とのことです/とのことでした 접속이 정확하다.",
      "업무 공유에 알맞은 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u06-g196",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G196",
    "baseJa": "二時間もかけてカメラの準備をしたのに、家を出た途端に雨が降り出しました。",
    "baseEn": "Even though I spent two whole hours preparing my camera, it started raining the moment I stepped outside.",
    "baseKo": "두 시간이나 들여 카메라 준비를 했는데도 집을 나서자마자 비가 내리기 시작했습니다.",
    "variationGoalEn": "Using the structure 〜のに (even though) from the model sentence, write your own parallel sentence for this situation: You spent two hours preparing carefully for an outdoor photography walk, and just as you stepped outside it started pouring. (Write one expressive sentence contrasting your preparation with the sudden downpour using 〜のに.)",
    "variationGoalKo": "기준 문장의 「〜のに (even though)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 두 시간 동안 야외 사진 산책을 정성껏 준비했는데 막 집을 나서자 폭우가 쏟아진 상황입니다. (〜のに를 사용해 정성껏 준비했는데도 비가 쏟아진 아쉬움을 자연스럽게 표현하세요.)",
    "modelAnswerJa": "せっかく楽しみにしていた休日なのに、強い雨が降ってしまいました。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses accurate attachment (V-plain/I-adj + のに or Noun/Na-adj + なのに).",
      "Main clause states a contrary factual outcome (not a command/invitation).",
      "Conveys authentic surprise or disappointment."
    ],
    "rubricKo": [
      "보통형/명사+なのに 접속이 정확하다.",
      "주절에 명령·권유가 아닌 어긋난 사실 결과를 서술했다.",
      "아쉬움·의외의 뉘앙스가 생생하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u06-g197",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G197",
    "baseJa": "本日は悪天候にもかかわらず、多くの方々にご参加いただき誠にありがとうございます。",
    "baseEn": "Thank you very much for having so many of you attend today despite the inclement weather.",
    "baseKo": "오늘 악천후에도 불구하고 많은 분들께서 참석해 주셔서 진심으로 감사드립니다.",
    "variationGoalEn": "Using the structure 〜にもかかわらず from the model sentence, write your own parallel sentence for this situation: You are opening a formal seminar held on a rainy weekday evening and want to thank the attendees for coming despite the bad weather. (Write one formal polite opening sentence using [Noun / I-adj] + にもかかわらず.)",
    "variationGoalKo": "기준 문장의 「〜にもかかわらず」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 비가 오는 평일 저녁에 열린 공식 세미나에서 악천후에도 불구하고 참석해 준 청중에게 감사 인사를 건네는 상황입니다. (〜にもかかわらず를 사용해 격식 있는 환영·감사 문장을 작성하세요.)",
    "modelAnswerJa": "お足元の悪い中、またお忙しいにもかかわらずご来場いただきありがとうございます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches にもかかわらず directly without の/な.",
      "Matches formal speech/seminar register.",
      "Contrasts the unfavorable condition with the welcome outcome."
    ],
    "rubricKo": [
      "の/な 없이 にもかかわらず를 정확히 결합했다.",
      "공식 세미나 환영사에 어울리는 격식 있는 문체다.",
      "악천후와 참석이라는 대조 구도가 선명하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u07-g200",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G200",
    "baseJa": "公園で子どもたちが楽しそうに遊ぶのを見ていました。私の休日の楽しみは、静かなカフェで本を読むことです。",
    "baseEn": "I watched the children playing happily in the park. My weekend pleasure is reading a book at a quiet café.",
    "baseKo": "공원에서 아이들이 즐거워하며 노는 모습을 보고 있었습니다. 저의 휴일 낙은 조용한 카페에서 책을 읽는 것입니다.",
    "variationGoalEn": "Using the structure の vs こと from the model sentence, write your own parallel sentence for this situation: You are describing a peaceful Sunday afternoon: you watched neighborhood kids playing in the park, and you reflect that your favorite way to relax is reading slowly at a café. (Write two polite sentences: one using a perception verb + の, and one using a copular definition + ことです.)",
    "variationGoalKo": "기준 문장의 「の vs こと」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 일요일 오후 공원에서 아이들이 노는 모습을 바라보았고, 내가 가장 좋아하는 휴식법은 카페에서 천천히 독서하는 것이라고 말하는 상황입니다. (지각동사 + の 문장 하나와 정의 서술어 + ことです 문장 하나를 각각 쓰세요.)",
    "modelAnswerJa": "鳥が鳴くのを聞きながら歩きました。私の趣味は料理を作ることです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses の (not こと) with a direct perception verb.",
      "Uses ことです (not のです) for the copular definition.",
      "Both sentences are natural and grammatically exact."
    ],
    "rubricKo": [
      "지각동사(見る/聞く) 앞에 の를 정확히 썼다.",
      "정의 서술어에 のです가 아닌 ことです를 정확히 썼다.",
      "두 문장이 자연스럽고 문법적으로 정확하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u07-g201",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G201",
    "baseJa": "つまり、金曜日の五時までに出せば、PDFでの提出でも構わないということでしょうか。",
    "baseEn": "In other words, as long as we submit by five on Friday, submitting by PDF is fine too, right?",
    "baseKo": "즉, 금요일 5시까지 제출하면 PDF 제출도 괜찮다는 말씀이신가요?",
    "variationGoalEn": "Using the structure 〜ということだ from the model sentence, write your own parallel sentence for this situation: A professor tells the class that final papers may be submitted either in print or by PDF, as long as they arrive before Friday at 5:00 PM. (Write one polite confirmation question paraphrasing the rule using つまり〜ということでしょうか (or 〜ということですね).)",
    "variationGoalKo": "기준 문장의 「〜ということだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 교수님이 기말 과제는 금요일 오후 5시 전까지만 도착하면 인쇄물이나 PDF 중 어느 쪽이든 제출 가능하다고 안내했습니다. (つまり〜ということでしょうか(또는 ということですね)를 사용해 제출 규칙을 정중히 재확인하는 질문을 쓰세요.)",
    "modelAnswerJa": "つまり、締め切り前であればオンライン提出だけでも大丈夫ということですか。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Paraphrases the core takeaway clearly (e.g., with つまり).",
      "Attaches ということ accurately to a plain clause.",
      "Uses respectful confirmation politeness toward a professor."
    ],
    "rubricKo": [
      "핵심 요지를 つまり 등으로 깔끔하게 재진술했다.",
      "보통형 절 + ということ 접속이 정확하다.",
      "교수님께 여쭙는 정중한 확인 어조를 갖췄다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u08-g204",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G204",
    "baseJa": "試験前は机に向かい続けるので、睡眠が不足しがちですが、休むことも大切です。",
    "baseEn": "Before exams you stay at your desk nonstop, so sleep tends to fall short, yet resting is important too.",
    "baseKo": "시험 전에는 책상에 계속 앉아 있어 수면이 부족해지기 쉽지만, 쉬는 것도 중요합니다.",
    "variationGoalEn": "Using the structure 〜がちだ from the model sentence, write your own parallel sentence for this situation: You are writing a short lifestyle tip for students preparing for winter exams about an unhealthy habit people tend to fall into. (Write one polite advisory sentence using V-masu stem + がちです (or がちなので).)",
    "variationGoalKo": "기준 문장의 「〜がちだ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 겨울 시험을 준비하는 학생들에게 흔히 빠지기 쉬운 나쁜 생활 습관을 짚어 주는 짧은 조언을 쓰는 상황입니다. (동사 ます어간 + がち를 사용해 주의해야 할 생활 경향을 정중하게 조언하세요.)",
    "modelAnswerJa": "忙しい時期は食事のバランスが偏りがちなので気をつけましょう。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches がち accurately to a verb masu-stem (or valid noun).",
      "Describes a recurring undesirable/cautionary tendency.",
      "Offers clear, natural Japanese phrasing."
    ],
    "rubricKo": [
      "동사 ます어간(또는 해당 명사) + がち 접속이 정확하다.",
      "주의가 필요한 부정적·아쉬운 경향을 다뤘다.",
      "자연스러운 정중체 조언 문장이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u08-g205",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G205",
    "baseJa": "近年、地方の小さな商店でもキャッシュレス決済が徐々に普及しつつあります。",
    "baseEn": "In recent years, cashless payment has been steadily spreading even among small local shops.",
    "baseKo": "최근 지방의 작은 상점에서도 현금 없는 결제가 점차 보급되고 있습니다.",
    "variationGoalEn": "Using the structure 〜つつある from the model sentence, write your own parallel sentence for this situation: You are writing a brief slide summary on how cashless payments are steadily becoming widespread across local shops in Japan. (Write one formal sentence describing this ongoing gradual trend using V-masu stem + つつあります (or つつある).)",
    "variationGoalKo": "기준 문장의 「〜つつある」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 일본 지역 상점들 사이에서 현금 없는 결제가 점차 보편화되고 있는 추세를 발표 슬라이드 요약문으로 쓰는 상황입니다. (동사 ます어간 + つつあります(또는 つつある)를 사용해 점진적 확산 추세를 격식 있게 서술하세요.)",
    "modelAnswerJa": "昔ながらの商店街でも、電子決済の利用が広がりつつあります。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches つつあります accurately to the verb masu-stem.",
      "Uses a genuine gradual change-of-state verb.",
      "Maintains formal report/presentation register."
    ],
    "rubricKo": [
      "변화 동사 ます어간 + つつあります 접속이 정확하다.",
      "점진적 추세를 나타내는 변화 동사를 적절히 골랐다.",
      "발표·보고서에 걸맞은 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u09-g208",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G208",
    "baseJa": "部屋でスマホを見てばかりいないで、たまには外を歩きましょう。私も先週買ったばかりのスニーカーを履いて行きます。",
    "baseEn": "Don’t spend all your time looking at your phone indoors—let’s walk outside once in a while. I’ll wear the sneakers I just bought last week too.",
    "baseKo": "방에서 스마트폰만 보지 말고 가끔은 밖을 걸어요. 저도 지난주에 막 산 운동화를 신고 갈게요.",
    "variationGoalEn": "Using the structure 〜ばかり from the model sentence, write your own parallel sentence for this situation: You are advising a friend who stays indoors scrolling on their phone all weekend, and also mentioning a new pair of walking shoes you just bought last week. (Write two sentences demonstrating TWO uses of ばかり: V-てばかりいる and V-たばかり(のN).)",
    "variationGoalKo": "기준 문장의 「〜ばかり」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 주말 내내 집에서 휴대폰만 보는 친구에게 조언하면서, 지난주에 막 산 새 운동화를 언급하는 상황입니다. (V-てばかりいる와 V-たばかり(のN) 두 가지 용법을 각각 한 문장씩 써 보세요.)",
    "modelAnswerJa": "家でゴロゴロしてばかりいないで出かけよう。先月オープンしたばかりのカフェがあるよ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Correctly uses V-てばかりいる (or いないで) for excessive repetition.",
      "Correctly uses V-たばかり(の) for subjective recency.",
      "Natural conversational Japanese."
    ],
    "rubricKo": [
      "V-てばかりいる(또는 いないで)를 과잉 반복 용법으로 정확히 썼다.",
      "V-たばかり(の)를 주관적 직후 용법으로 정확히 썼다.",
      "두 문장이 자연스럽게 이어진다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u09-g209",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G209",
    "baseJa": "会場の席はあと三つしか残っていません。最初の五分で、今日の流れだけ簡単に説明します。",
    "baseEn": "There are only three seats left in the venue. In the first five minutes, I will just briefly explain today’s flow.",
    "baseKo": "행사장 좌석은 앞으로 세 자리밖에 남아 있지 않습니다. 처음 5분 동안 오늘 진행 순서만 간단히 설명하겠습니다.",
    "variationGoalEn": "Using the structure 〜だけ vs 〜しか〜ない from the model sentence, write your own parallel sentence for this situation: You are checking remaining event seats and time before a workshop starts: only three seats are left (scarce), and you only need to introduce the schedule briefly (neutral/sufficient). (Write two sentences: one using 〜しか〜ない for scarcity, and one using 〜だけ for neutral scope.)",
    "variationGoalKo": "기준 문장의 「〜だけ vs 〜しか〜ない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 워크숍 시작 전 좌석이 고작 3석밖에 남지 않았고(부족), 일정 안내만 간단히 하면 충분한(중립) 상황입니다. (부족함 강조의 〜しか〜ない 문장 하나와 중립 한정의 〜だけ 문장 하나를 각각 쓰세요.)",
    "modelAnswerJa": "締め切りまであと二日しかありません。今はできることだけ集中してやりましょう。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Pairs しか with a negative verb and omits が/を cleanly.",
      "Uses だけ neutrally with an affirmative predicate.",
      "Clearly reflects scarcity vs. neutral restriction."
    ],
    "rubricKo": [
      "しか와 부정 서술어 호응 및 조사 처리가 정확하다.",
      "だけ를 중립 한정으로 긍정 서술어와 바르게 썼다.",
      "부족함 강조와 중립 한정의 의미 차이가 선명하다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u10-g212",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G212",
    "baseJa": "この寮では、夜十時以降は廊下で大きな声を出さないことになっています。",
    "baseEn": "In this dorm, the rule is not to speak loudly in the hallway after 10:00 PM.",
    "baseKo": "이 기숙사에서는 밤 10시 이후에는 복도에서 큰 소리를 내지 않기로 되어 있습니다.",
    "variationGoalEn": "Using the structure 〜ことになっている from the model sentence, write your own parallel sentence for this situation: You are showing an exchange student around your university dormitory and explaining one house rule (e.g., quiet hours or trash sorting). (Write one polite explanatory sentence using V-dict or V-ない + ことになっています.)",
    "variationGoalKo": "기준 문장의 「〜ことになっている」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 교환학생에게 대학 기숙사를 안내하며 공동 생활 규칙(소등/분리수거/외부인 출입 등) 하나를 설명하는 상황입니다. (동사 사전형 또는 ない형 + ことになっています를 사용해 기숙사 규칙을 부드럽게 안내하세요.)",
    "modelAnswerJa": "この寮では、燃えるゴミは火曜日と金曜日の朝に出すことになっています。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches ことになっています to non-past V-dict or V-ない.",
      "Clearly frames an institutional/dormitory rule rather than a personal habit.",
      "Polite, welcoming orientation tone."
    ],
    "rubricKo": [
      "비과거 동사(사전형/ない형) + ことになっています 접속이 정확하다.",
      "개인 습관이 아닌 기숙사 공동 규정임을 분명히 했다.",
      "친절하고 객관적인 안내 어조다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u10-g213",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G213",
    "baseJa": "部長から正午までに修正版の予算表を送るように言われました。",
    "baseEn": "I was told by the manager to send the revised budget spreadsheet by noon.",
    "baseKo": "부장님께 정오까지 수정판 예산표를 보내라는 지시를 받았습니다.",
    "variationGoalEn": "Using the structure 〜ように言われる from the model sentence, write your own parallel sentence for this situation: Your manager asked you to send the revised budget spreadsheet before noon, and also told you not to share the draft externally. (Write one polite sentence reporting your manager’s instruction using 〜ように言われました (or 〜ように頼まれました).)",
    "variationGoalKo": "기준 문장의 「〜ように言われる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 팀장님으로부터 정오 전까지 수정 예산표를 보내라는 지시와 초안을 외부에 공유하지 말라는 주의를 들은 상황입니다. (〜ように言われました(또는 頼まれました)를 사용해 팀장님의 지시를 동료에게 정중하게 전달하세요.)",
    "modelAnswerJa": "上司に、下書きは外部へ共有しないように注意されました。",
    "acceptableAlternatives": [
      "先輩に、午前中までに資料を送るように頼まれました。"
    ],
    "rubricEn": [
      "Uses V-dict or V-ない + ように accurately (not bare て+と).",
      "Pairs with an appropriate reporting passive verb (言われました / 注意されました / 頼まれました).",
      "Marks the giver of the instruction with に or から."
    ],
    "rubricKo": [
      "동사 사전형/ない형 + ように 접속이 정확하다.",
      "言われました/注意されました/頼まれました 등 보고 수동 동사와 바르게 호응한다.",
      "지시한 사람을 に 또는 から로 정확히 표시했다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u11-g216",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G216",
    "baseJa": "ポスターの文字が少し多いので、写真を中心にもっとシンプルにしたほうがいいのではないでしょうか。",
    "baseEn": "Since there is a bit too much text on the poster, wouldn’t it be better to make it simpler centered on photos?",
    "baseKo": "포스터 글씨가 조금 많아서 사진을 중심으로 좀 더 단순하게 만드는 편이 좋지 않을까요?",
    "variationGoalEn": "Using the structure 〜のではないか from the model sentence, write your own parallel sentence for this situation: During a university club meeting, you notice the event poster has too much small text and want to gently suggest simplifying the layout. (Write one tactful polite proposal using 〜のではないでしょうか (or 〜のではないかと思います).)",
    "variationGoalKo": "기준 문장의 「〜のではないか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 동아리 회의에서 행사 포스터에 작은 글씨가 너무 많다고 느껴 디자인을 단순화하자고 부드럽게 제안하려는 상황입니다. (〜のではないでしょうか(또는 のではないかと思います)를 사용해 부담 없이 의견을 제안하는 문장을 쓰세요.)",
    "modelAnswerJa": "初めて見る人には情報が多すぎるのではないかと思います。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches のではないか(と思います/でしょうか) accurately.",
      "Softens the critique into a constructive, non-blunt suggestion.",
      "Natural collaborative Japanese."
    ],
    "rubricKo": [
      "のではないか(でしょうか/と思います) 접속이 정확하다.",
      "직설적 비판을 건설적이고 부드러운 제안으로 잘 완화했다.",
      "협조적이고 자연스러운 일본어 어조다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u11-g217",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G217",
    "baseJa": "ガーデニングをしているといっても、ベランダでハーブを三鉢育てているだけなんです。",
    "baseEn": "Even though I say I’m gardening, I’m really just growing three pots of herbs on the balcony.",
    "baseKo": "가드닝을 한다고는 해도 베란다에서 허브 화분 세 개를 키우는 것뿐이에요.",
    "variationGoalEn": "Using the structure 〜といっても from the model sentence, write your own parallel sentence for this situation: Someone hears you \"built a garden\" on your balcony and pictures a huge yard, so you want to modestly clarify that it is just a few herb pots. (Write one polite sentence scaling back the impression using 〜といっても.)",
    "variationGoalKo": "기준 문장의 「〜といっても」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 베란다에 \"정원을 가꾼다\"는 말을 듣고 상대가 큰 마당을 떠올리자, 사실은 허브 화분 몇 개뿐이라고 겸손히 설명하는 상황입니다. (〜といっても를 사용해 과대 인상을 겸손하고 자연스럽게 보충 설명하세요.)",
    "modelAnswerJa": "庭があるといっても、小さなプランターが並んでいるだけです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches といっても cleanly to plain form or noun.",
      "Moderates or clarifies the preceding label realistically.",
      "Natural modest conversational tone."
    ],
    "rubricKo": [
      "보통형 또는 명사 + といっても 접속이 정확하다.",
      "앞말의 인상을 현실 수준으로 적절히 보충 설명했다.",
      "겸손하고 자연스러운 회화체 어조다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u12-g221",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G221",
    "baseJa": "今回のアンケートでは、新サービスの使いやすさについて調査しました。お客様からの質問に対しては、二十四時間以内に返信する方針です。",
    "baseEn": "In this survey, we investigated the ease of use of the new service. In response to inquiries from customers, our policy is to reply within twenty-four hours.",
    "baseKo": "이번 설문에서는 새 서비스의 사용 편의성에 대해 조사했습니다. 고객의 질문에 대해서는 24시간 이내에 회신하는 방침입니다.",
    "variationGoalEn": "Using the structure 〜について / 〜に対して from the model sentence, write your own parallel sentence for this situation: You are summarizing a customer-feedback report: first stating what the survey investigated, and second describing how staff should respond to customer questions. (Write two formal sentences using 〜について in the first and 〜に対して (or 〜に対する) in the second.)",
    "variationGoalKo": "기준 문장의 「〜について / 〜に対して」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고객 설문 보고서를 요약하며, ① 무엇을 조사했는지(について)와 ② 고객의 질문에 직원이 어떻게 대응해야 하는지(に対して)를 각각 밝히는 상황입니다. (첫 문장에 〜について, 둘째 문장에 〜に対して(또는 に対する)를 정확히 사용해 작성하세요.)",
    "modelAnswerJa": "京都の伝統文化について発表します。参加者からの意見に対して丁寧に答えたいです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses について with a speech/research/inquiry predicate.",
      "Uses に対して with a directed attitude/response (or clause contrast).",
      "Formal, clear report style."
    ],
    "rubricKo": [
      "조사·발표 주제에 について를 정확히 썼다.",
      "대상을 향한 대응·태도에 に対して를 정확히 썼다.",
      "보고서에 어울리는 깔끔한 격식체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b12-u12-g222",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G222",
    "baseJa": "私にとって日本語を学ぶことは、新しい視点で世界を知る大切なきっかけです。",
    "baseEn": "For me, learning Japanese is an important gateway to seeing the world from a new perspective.",
    "baseKo": "저에게 있어 일본어를 배우는 것은 새로운 시각으로 세상을 알아 가는 소중한 계기입니다.",
    "variationGoalEn": "Using the structure 〜にとって from the model sentence, write your own parallel sentence for this situation: In a reflection essay, you are explaining what learning Japanese means to you personally. (Write one thoughtful polite sentence using 私にとって(は) + an evaluative predicate.)",
    "variationGoalKo": "기준 문장의 「〜にとって」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 소감문에서 일본어 학습이 본인에게 어떤 의미를 가지는지 서술하는 상황입니다. (私にとって(は)와 가치 평가 서술어를 결합해 정중한 문장을 작성하세요.)",
    "modelAnswerJa": "私にとって、毎朝の音読は欠かせない習慣になっています。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches にとって(は) to a person/group standpoint noun.",
      "Pairs with a genuine evaluative predicate (大切だ, 欠かせない, 難しい, etc.).",
      "Clear, reflective Japanese prose."
    ],
    "rubricKo": [
      "입장 주체 명사 + にとって(は) 결합이 정확하다.",
      "가치 평가 서술어와 바르게 호응한다.",
      "진정성 있고 자연스러운 문장이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u01-g226",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G226",
    "baseJa": "教育現場へのAI導入に全面的に反対というわけではないが、最終的な評価には教員の確認が不可欠である。",
    "baseEn": "It is not that I am wholly opposed to introducing AI into education, yet teacher verification remains indispensable for final evaluation.",
    "baseKo": "교육 현장의 AI 도입에 전면 반대한다는 뜻은 아니지만, 최종 평가에는 교원의 확인이 필수적이다.",
    "variationGoalEn": "Using the structure 〜わけではない from the model sentence, write your own parallel sentence for this situation: In a policy memo on AI grading tools, you want to clarify that you do not oppose using technology in education, while stressing that final feedback should remain human-reviewed. (Write one formal sentence using 〜というわけではないが (or V-plain + わけではないが).)",
    "variationGoalKo": "기준 문장의 「〜わけではない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 교육용 AI 채점 도구 도입 검토서에서 기술 활용 자체를 전면 반대하는 것은 아니지만 최종 피드백은 교사가 검수해야 한다는 입장을 밝히는 상황입니다. (〜わけではないが를 사용해 전면 반대가 아님을 밝히며 핵심 조건을 제시하는 문장을 쓰세요.)",
    "modelAnswerJa": "AIの活用自体を否定するわけではないが、最終判断は人間が行うべきだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses accurate plain/noun+という attachment before わけではない.",
      "Pairs partial negation with a clear, reasoned counter-condition.",
      "Maintains formal B2 memo/essay register."
    ],
    "rubricKo": [
      "わけではない 앞 접속(동사 보통형 또는 명사+という)이 정확하다.",
      "부분 부정 뒤 구체적이고 합리적인 조건을 제시했다.",
      "정책 검토서에 걸맞은 B2 격식체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u01-g227",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G227",
    "baseJa": "会議の回数を増やしたからといって、必ずしもチームの連携が良くなるとは限りません。",
    "baseEn": "Just because we increase the number of meetings does not necessarily mean team coordination will improve.",
    "baseKo": "회의 횟수를 늘렸다고 해서 반드시 팀 협업이 좋아진다고는 할 수 없습니다.",
    "variationGoalEn": "Using the structure 〜とは限らない from the model sentence, write your own parallel sentence for this situation: In a workplace strategy review, you want to caution that having more meetings does not necessarily improve team communication. (Write one formal sentence combining 〜からといって with （必ずしも）〜とは限りません.)",
    "variationGoalKo": "기준 문장의 「〜とは限らない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 업무 전략 회의에서 회의 횟수가 많다고 해서 반드시 팀 소통이 좋아지는 것은 아니라고 차분히 지적하는 상황입니다. (〜からといって와 (必ずしも)〜とは限りません을 결합해 논리적인 지적 문장을 작성하세요.)",
    "modelAnswerJa": "会議が多いからといって、情報共有がうまくいくとは限りません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Combines からといって (or 必ずしも) with 〜とは限りません cleanly.",
      "Challenges an overgeneralized causal link logically.",
      "Maintains professional B2 register."
    ],
    "rubricKo": [
      "からといって(및 必ずしも)와 〜とは限りません 호응이 정확하다.",
      "성급한 인과 일반화를 논리적으로 유보했다.",
      "비즈니스 회의에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u02-g230",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G230",
    "baseJa": "外部監査で不備が指摘されたため、委員会は当初の計画を見直さざるを得なくなった。",
    "baseEn": "Because flaws were pointed out in the external audit, the committee had no choice but to revise the original plan.",
    "baseKo": "외부 감사에서 미비점이 지적되었기 때문에 위원회는 당초 계획을 재검토하지 않을 수 없게 되었다.",
    "variationGoalEn": "Using the structure 〜ざるを得ない from the model sentence, write your own parallel sentence for this situation: After an independent audit revealed flaws in a municipal transit plan, the committee had to acknowledge the shortcomings and revise the schedule. (Write one formal report sentence using V-ない stem + ざるを得なかった (or ざるを得ない).)",
    "variationGoalKo": "기준 문장의 「〜ざるを得ない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 외부 감사에서 시 교통 계획의 결함이 드러나 위원회가 미비점을 인정하고 일정을 재검토하지 않을 수 없게 된 상황입니다. (〜ざるを得なかった(또는 ざるを得ない)를 사용해 공식 보고서 문체를 작성하세요.)",
    "modelAnswerJa": "監査結果を受け、計画の修正を認めざるを得なかった。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Forms the exact ない-stem (or せざる for する) before ざるを得ない.",
      "Connects an objective external constraint to a reluctant action.",
      "Uses crisp formal report style."
    ],
    "rubricKo": [
      "ない어간(또는 する→せざる) + ざるを得ない 활용이 정확하다.",
      "객관적 외부 제약과 불가피한 조치가 논리적으로 연결된다.",
      "공식 보고서에 어울리는 단정한 격식체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u02-g231",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G231",
    "baseJa": "責任者として安全面の不安を見過ごすわけにはいきませんので、発売を一度延期します。",
    "baseEn": "As the person in charge, I cannot overlook a safety concern, so we will postpone the launch for now.",
    "baseKo": "책임자로서 안전상의 우려를 눈감고 넘어갈 수는 없으므로 출시를 일단 연기하겠습니다.",
    "variationGoalEn": "Using the structure 〜わけにはいかない from the model sentence, write your own parallel sentence for this situation: As team leader, you notice a safety flaw just before product launch; even though delaying will be stressful, you cannot look the other way. (Write one formal statement expressing your ethical stance using 〜わけにはいかない (or いきません).)",
    "variationGoalKo": "기준 문장의 「〜わけにはいかない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 팀장으로서 출시 직전 안전 결함을 발견했습니다. 일정 연기가 부담스럽지만 책임자로서 모른 척하고 넘어갈 수는 없는 상황입니다. (〜わけにはいかない(또는 いきません)를 사용해 책임자로서의 원칙적 입장을 작성하세요.)",
    "modelAnswerJa": "お客様の安全に関わる問題なので、そのまま進めるわけにはいきません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches わけにはいかない accurately to a non-past volitional verb.",
      "Grounds the restraint in professional ethics or accountability.",
      "Clear, principled B2 register."
    ],
    "rubricKo": [
      "비과거 의지동사 + わけにはいかない 접속이 정확하다.",
      "직업 윤리·책임감이라는 내면적 원칙이 분명히 드러난다.",
      "단호하고 품격 있는 B2 비즈니스 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u03-g234",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G234",
    "baseJa": "不審なリンクを開くと、社内データが外部に流出するおそれがありますのでご注意ください。",
    "baseEn": "If you open suspicious links, there is a risk that internal company data may leak externally, so please be careful.",
    "baseKo": "수상한 링크를 열면 사내 데이터가 외부로 유출될 우려가 있으므로 주의해 주십시오.",
    "variationGoalEn": "Using the structure 〜おそれがある from the model sentence, write your own parallel sentence for this situation: You are drafting a brief IT security alert warning employees that clicking unverified links could cause confidential data to leak. (Write one formal warning sentence using V-dict or Noun+の + おそれがあります.)",
    "variationGoalKo": "기준 문장의 「〜おそれがある」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 검증되지 않은 링크를 클릭하면 기밀 정보가 유출될 우려가 있다는 사내 보안 경고문을 작성하는 상황입니다. (〜おそれがあります를 사용해 공식 보안 경고 문장을 작성하세요.)",
    "modelAnswerJa": "パスワードを使い回すと、不正アクセスのおそれがあります。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches おそれがあります accurately to V-dict or Noun+の.",
      "Targets a genuinely serious undesirable hazard.",
      "Maintains formal alert/compliance register."
    ],
    "rubricKo": [
      "동사 사전형 또는 명사+の + おそれがあります 접속이 정확하다.",
      "실제로 심각한 부정적 위험(정보 유출 등)을 경고했다.",
      "사내 보안 공지에 걸맞은 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u03-g235",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G235",
    "baseJa": "テストを省略したまま公開すると、重大なトラブルにつながりかねません。",
    "baseEn": "If we release while skipping tests, it could easily lead to a serious incident.",
    "baseKo": "테스트를 생략한 채 배포하면 자칫 중대한 장애로 이어질 수도 있습니다.",
    "variationGoalEn": "Using the structure 〜かねない from the model sentence, write your own parallel sentence for this situation: During a team retrospective, you notice that skipping automated checks to meet tight deadlines could easily cause major bugs in production. (Write one formal cautionary sentence using V-masu stem + かねません (or かねない).)",
    "variationGoalKo": "기준 문장의 「〜かねない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 마감에 쫓겨 테스트를 생략하면 자칫 실제 서비스에서 큰 장애로 이어질 수 있다고 팀 회고에서 경고하는 상황입니다. (동사 ます어간 + かねません(또는 かねない)을 사용해 방치 시 우려되는 부작용을 경고하세요.)",
    "modelAnswerJa": "確認を省くと、お客様の信頼を失いかねません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches かねない / かねません cleanly to the verb masu-stem.",
      "Warns of a plausible undesirable consequence caused by a behavior/flaw.",
      "Clear, constructive B2 workplace tone."
    ],
    "rubricKo": [
      "동사 ます어간 + かねない/かねません 접속이 정확하다.",
      "부주의·생략이 초래할 부정적 결과를 설득력 있게 경고했다.",
      "업무 회고에 어울리는 진중하고 격식 있는 어조다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u04-g238",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G238",
    "baseJa": "日当たりさえ良ければ、建物が少し古くても構いません。",
    "baseEn": "As long as the sunlight is good, I don’t mind if the building is a bit old.",
    "baseKo": "채광만 좋으면 건물이 조금 오래되어도 상관없습니다.",
    "variationGoalEn": "Using the structure 〜さえ〜ば from the model sentence, write your own parallel sentence for this situation: You are apartment hunting and telling a real-estate agent your single top priority: as long as there is good sunlight (or fast internet / quiet surroundings), you don’t mind an older building. (Write one natural polite sentence using 〜さえ〜ば (or 〜さえあれば／〜さえすれば).)",
    "variationGoalKo": "기준 문장의 「〜さえ〜ば」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 집을 구하며 부동산 중개인에게 다른 조건보다 단 하나의 최우선 조건(\"채광만 좋으면 / 역에서만 가까우면\")을 강조하는 상황입니다. (〜さえ〜ば(또는 さえあれば/さえすれば)를 사용해 핵심 조건 하나를 정중히 강조하세요.)",
    "modelAnswerJa": "静かでさえあれば、駅から少し遠くても大丈夫です。",
    "acceptableAlternatives": [
      "ネット環境さえ整っていれば、広さにはこだわりません。"
    ],
    "rubricEn": [
      "Forms the exact さえ + conditional (ば/なら) template cleanly.",
      "Isolates one decisive minimum condition.",
      "Natural conversational Japanese."
    ],
    "rubricKo": [
      "さえ + 조건형 결합 형태가 문법적으로 정확하다.",
      "다른 조건을 양보하고 단 하나의 핵심 조건을 분명히 부각했다.",
      "실제 상황에 어울리는 자연스러운 정중체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u04-g239",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G239",
    "baseJa": "仮に来年、電気料金が15％上がるとすれば、年間の運営費はさらに見直す必要があります。",
    "baseEn": "Supposing electricity rates rise by 15% next year, we will need to further revise our annual operating budget.",
    "baseKo": "가령 내년 전기요금이 15% 오른다고 가정하면 연간 운영비를 추가로 재검토할 필요가 있습니다.",
    "variationGoalEn": "Using the structure 〜としたら from the model sentence, write your own parallel sentence for this situation: During a budget planning meeting, you want to run a contingency scenario: supposing electricity rates rise by 15% next year, how much will operating costs increase? (Write one formal planning sentence setting up a hypothetical assumption using 〜としたら (or とすれば).)",
    "variationGoalKo": "기준 문장의 「〜としたら」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 예산 기획 회의에서 \"내년 전기요금이 15% 오른다고 가정하면 운영비가 얼마나 늘어날까?\"라는 시나리오를 검토하는 상황입니다. (〜としたら(또는 とすれば)를 사용해 시나리오 가설을 설정하는 격식 있는 문장을 작성하세요.)",
    "modelAnswerJa": "もし予算が二割減るのだとしたら、優先順位を決め直さなければなりません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses accurate plain form (including だ for Noun/Na-adj) before としたら/とすれば.",
      "Frames a clear hypothetical premise and logical follow-up.",
      "Natural B2 analytical register."
    ],
    "rubricKo": [
      "としたら/とすれば 앞 보통형(명사·な형 だ 포함) 접속이 정확하다.",
      "명확한 가설 전제와 합리적 후속 판단을 연결했다.",
      "기획 회의에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u05-g242",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G242",
    "baseJa": "試験導入での参加者満足度は高かったものの、運営にかかる人件費が当初の想定を上回った。",
    "baseEn": "Although participant satisfaction during the pilot rollout was high, staffing costs for operations exceeded initial projections.",
    "baseKo": "시범 도입에서의 참가자 만족도는 높았으나 운영에 드는 인건비가 당초 예상을 웃돌았다.",
    "variationGoalEn": "Using the structure 〜ものの from the model sentence, write your own parallel sentence for this situation: You are summarizing a pilot project: although participant satisfaction was high, staffing costs turned out higher than expected. (Write one formal report sentence using 〜ものの.)",
    "variationGoalKo": "기준 문장의 「〜ものの」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 시범 사업 결과 보고에서 참가자 만족도는 높았으나 인건비가 예상보다 많이 들었다는 점을 차분히 정리하는 상황입니다. (〜ものの를 사용해 성과와 남은 과제를 균형 있게 서술하는 보고서 문장을 작성하세요.)",
    "modelAnswerJa": "新しい仕組みを導入したものの、現場への定着にはまだ時間がかかりそうだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches ものの accurately (plain verb/I-adj, Na+な/である, Noun+である).",
      "Presents a composed, objective contrast rather than emotional complaint.",
      "Formal report/essay register."
    ],
    "rubricKo": [
      "ものの 앞 접속(보통형/な형+な/명사+である)이 정확하다.",
      "감정적 불만이 아닌 차분하고 객관적인 대조를 구성했다.",
      "보고서에 어울리는 단정한 B2 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u05-g243",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G243",
    "baseJa": "オンライン会議の技術が大きく進歩したとはいえ、対面ならではの信頼形成の重要性は変わらない。",
    "baseEn": "Although online meeting technology has advanced greatly, the importance of face-to-face trust building remains unchanged.",
    "baseKo": "온라인 회의 기술이 크게 발전했다고는 하지만 대면에서만 가능한 신뢰 형성의 중요성은 변하지 않는다.",
    "variationGoalEn": "Using the structure 〜とはいえ from the model sentence, write your own parallel sentence for this situation: You are writing a brief editorial note about how remote tools have improved markedly, yet face-to-face collaboration still plays an irreplaceable role. (Write one formal sentence using 〜とはいえ.)",
    "variationGoalKo": "기준 문장의 「〜とはいえ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 원격 협업 도구가 크게 발전했다고는 하지만 대면 소통만의 대체 불가능한 가치가 여전히 남아 있다는 칼럼 문장을 쓰는 상황입니다. (〜とはいえ를 사용해 기술 발전을 인정하면서도 남은 현실을 짚는 격식 문장을 쓰세요.)",
    "modelAnswerJa": "デジタル化が進んだとはいえ、紙の資料を好む読者も少なくない。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches とはいえ cleanly to a plain clause or noun without の/な.",
      "Tempers the first concession with a strong persisting reality.",
      "Formal editorial/essay register."
    ],
    "rubricKo": [
      "の/な 없이 보통형 절 또는 명사에 とはいえ를 정확히 붙였다.",
      "앞의 인정을 뒤의 현실적 한계·중요성으로 균형 있게 제약했다.",
      "칼럼·논설문에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u06-g246",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G246",
    "baseJa": "この焼き物は軽くて保温性に優れていることから、古くから日常の器として親しまれてきた。",
    "baseEn": "Because this pottery is lightweight and excels in heat retention, it has been cherished since long ago as everyday tableware.",
    "baseKo": "이 도자기는 가볍고 보온성이 뛰어나기 때문에 예로부터 일상 그릇으로 널리 사랑받아 왔다.",
    "variationGoalEn": "Using the structure 〜ことから from the model sentence, write your own parallel sentence for this situation: You are writing a short museum caption explaining why a local ceramic style is prized nationwide (for example, because it is lightweight yet retains heat well). (Write one formal caption sentence using 〜ことから.)",
    "variationGoalKo": "기준 문장의 「〜ことから」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 박물관 전시 해설판에 지역 도자기가 가벼우면서도 보온성이 뛰어나기 때문에 전국적으로 사랑받고 있다는 설명을 쓰는 상황입니다. (〜ことから를 사용해 객관적 특성과 그 결과를 연결하는 전시 해설 문장을 작성하세요.)",
    "modelAnswerJa": "桜の花びらのような淡い色をしていることから、「桜焼き」と名づけられた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches ことから accurately (including な/である when needed).",
      "Presents an objective cause, naming origin, or inference basis.",
      "Avoids casual commands or personal requests."
    ],
    "rubricKo": [
      "ことから 앞 접속이 문법적으로 정확하다.",
      "객관적 특성·유래·판단 근거가 명확히 제시되었다.",
      "구어적 권유·명령 없이 단정한 설명 문체를 유지했다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u06-g247",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G247",
    "baseJa": "来週日曜日のシステム更新に伴い、午前二時から四時までオンライン予約を休止いたします。",
    "baseEn": "Along with next Sunday’s system update, online reservations will be suspended from 2:00 AM to 4:00 AM.",
    "baseKo": "다음 주 일요일 시스템 업데이트에 따라 오전 2시부터 4시까지 온라인 예약을 중단합니다.",
    "variationGoalEn": "Using the structure 〜に伴い from the model sentence, write your own parallel sentence for this situation: You are writing a brief official service notice explaining that along with a scheduled system upgrade next Sunday, online reservations will be paused for two hours. (Write one formal announcement sentence using 〜に伴い (or 〜に伴う).)",
    "variationGoalKo": "기준 문장의 「〜に伴い」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 다음 주 일요일 예정된 시스템 업데이트에 수반하여 온라인 예약이 2시간 동안 중단된다는 공식 공지문을 쓰는 상황입니다. (〜に伴い(또는 に伴う)를 사용해 공식 점검 안내 문장을 작성하세요.)",
    "modelAnswerJa": "システム更新に伴うメンテナンスのため、二時間ほどご利用いただけません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches に伴い / に伴って / に伴う cleanly to a formal event/change noun or V-dict+の.",
      "Links two substantial institutional changes/measures.",
      "Matches crisp official notice register."
    ],
    "rubricKo": [
      "사건·변화 명사(또는 V사전+の) + に伴い/に伴う 접속이 정확하다.",
      "공식 변화와 그에 수반되는 조치가 논리적으로 연결된다.",
      "공지문에 어울리는 단정한 격식체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u07-g251",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G251",
    "baseJa": "このワークショップは学生に限らず、社会人やシニア世代の方にも広くご参加いただけます。",
    "baseEn": "This workshop is not limited to students—working professionals and senior participants are also widely welcome to join.",
    "baseKo": "이 워크숍은 학생에 한하지 않고 직장인과 시니어 세대분들도 폭넓게 참여하실 수 있습니다.",
    "variationGoalEn": "Using the structure 〜に限らず from the model sentence, write your own parallel sentence for this situation: You are writing a short description of a popular community coding workshop, noting that it is open not only to university students, but also to working professionals and seniors. (Write one polished polite sentence using [Noun] + に限らず.)",
    "variationGoalKo": "기준 문장의 「〜に限らず」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 지역 코딩 워크숍 안내문에 대학생에 한하지 않고 직장인과 시니어까지 폭넓게 참여할 수 있음을 소개하는 상황입니다. ([명사] + に限らず를 사용해 폭넓은 참여 대상을 안내하는 문장을 작성하세요.)",
    "modelAnswerJa": "この講座は初心者に限らず、経験者にも役立つ内容です。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches に限らず directly to a noun (no の).",
      "Expands scope inclusively with も / 広く / 幅広く.",
      "Clear, welcoming formal register."
    ],
    "rubricKo": [
      "명사 + に限らず 접속이 정확하다.",
      "も/広く 등과 호응해 포용적 범위 확장을 잘 표현했다.",
      "안내문에 어울리는 정중한 격식체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u07-g252",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G252",
    "baseJa": "自転車専用レーンの整備は渋滞を緩和するばかりか、二酸化炭素の排出削減や地元商店街の活性化にまでつながります。",
    "baseEn": "Developing dedicated bike lanes not only eases traffic congestion, it even leads to lower carbon emissions and revitalization of local shopping streets.",
    "baseKo": "자전거 전용 도로 정비는 교통 체증을 완화할 뿐만 아니라 이산화탄소 배출 감축과 지역 상점가 활성화까지 이어집니다.",
    "variationGoalEn": "Using the structure 〜ばかりか from the model sentence, write your own parallel sentence for this situation: You are pitching a bike-lane expansion project to a city council, emphasizing that it not only reduces traffic congestion, but even lowers carbon emissions and boosts local shop visits. (Write one persuasive formal sentence using 〜ばかりか (or 〜ばかりでなく) + も／まで.)",
    "variationGoalKo": "기준 문장의 「〜ばかりか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 시의회에 자전거 도로 확충안을 제안하며 교통 정체를 줄일 뿐 아니라 탄소 배출 저감과 지역 상권 활성화까지 이어진다고 강조하는 상황입니다. (〜ばかりか(또는 ばかりでなく)와 も/まで를 사용해 복합적 긍정 효과를 설득력 있게 작성하세요.)",
    "modelAnswerJa": "緑地を増やすことは景観を良くするばかりか、夏の気温上昇を抑える効果まである。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches ばかりか / ばかりでなく cleanly.",
      "Escalates cumulatively in the same positive direction.",
      "Pairs with も or まで in formal persuasive register."
    ],
    "rubricKo": [
      "ばかりか/ばかりでなく 접속이 정확하다.",
      "같은 긍정 방향으로 효과가 점층 확대된다.",
      "も/まで와 호응하는 설득력 있는 격식 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u08-g256",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G256",
    "baseJa": "半年前に比べると、今では会議でも自分の意見をずっと落ち着いて話せるようになりました。",
    "baseEn": "Compared to six months ago, I have now become able to share my own opinions much more calmly even in meetings.",
    "baseKo": "반년 전에 비하면 이제는 회의에서도 제 의견을 훨씬 침착하게 말할 수 있게 되었습니다.",
    "variationGoalEn": "Using the structure 〜に比べると from the model sentence, write your own parallel sentence for this situation: You are summarizing your Japanese speaking confidence today compared to six months ago. (Write one clear polite sentence using 〜に比べて (or 〜に比べると).)",
    "variationGoalKo": "기준 문장의 「〜に比べると」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 6개월 전과 비교해 지금의 일본어 말하기 자신감이 어떻게 달라졌는지 정리하는 상황입니다. (〜に比べて(또는 に比べると)를 사용해 6개월 전과 현재의 차이를 정중하게 비교하세요.)",
    "modelAnswerJa": "去年に比べて、長い文章を読むスピードがかなり上がりました。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches に比べて / に比べると cleanly to a noun or nominalized clause.",
      "States a clear, measurable comparison on one scale.",
      "Natural B2 polite style."
    ],
    "rubricKo": [
      "명사 또는 명사화 절 + に比べて/に比べると 접속이 정확하다.",
      "한 기준 축에서의 변화·차이를 객관적으로 비교했다.",
      "자연스러운 B2 정중체 문장이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u08-g257",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G257",
    "baseJa": "発売前の慎重な予想に反して、そのシンプルなノートは若者を中心に大ヒットした。",
    "baseEn": "Contrary to cautious pre-launch forecasts, that minimalist notebook became a big hit, especially among young people.",
    "baseKo": "출시 전의 신중한 예상과는 달리, 그 단순한 노트는 젊은 층을 중심으로 대히트를 기록했다.",
    "variationGoalEn": "Using the structure 〜に反して from the model sentence, write your own parallel sentence for this situation: Before launch, analysts worried that a minimalist monochrome notebook would sell slowly, yet contrary to expectations it became a bestseller. (Write one formal business-news sentence using [Expectation Noun] + に反して.)",
    "variationGoalKo": "기준 문장의 「〜に反して」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 출시 전에는 단색 미니멀 노트가 천천히 팔릴 거라 우려했으나, 당초 예상과 달리 베스트셀러가 된 상황입니다. ([예상·기대 명사] + に反して를 사용해 반전 결과를 격식 있게 서술하세요.)",
    "modelAnswerJa": "当初の期待に反して、来場者数は目標に届かなかった。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses a genuine expectation/forecast/rule noun before に反して.",
      "Clearly contrasts that baseline with a contrary actual result.",
      "Formal news/report register."
    ],
    "rubricKo": [
      "예상·기대·규범 명사 + に反して 호응이 정확하다.",
      "사전 예상과 정반대 결과가 선명하게 대비된다.",
      "뉴스·보고서에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u09-g261",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G261",
    "baseJa": "恐れ入りますが、個人情報保護の観点から他のお客様のご予約内容はお答えしかねます。",
    "baseEn": "I am very sorry, but from the standpoint of personal data protection, we are unable to share other guests’ reservation details.",
    "baseKo": "죄송합니다만 개인정보 보호 관점에서 다른 고객님의 예약 내용은 안내해 드리기 어렵습니다.",
    "variationGoalEn": "Using the structure 〜かねる (cannot politely) from the model sentence, write your own parallel sentence for this situation: A customer emails asking you to reveal another customer’s reservation details; you must refuse politely because of privacy regulations. (Write one formal business refusal sentence using V-masu stem + かねます (or お〜いたしかねます).)",
    "variationGoalKo": "기준 문장의 「〜かねる (cannot politely)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고객이 다른 손님의 예약 정보를 알려 달라고 문의해 와서 개인정보 보호 규정상 안내해 드리기 어렵다고 정중히 거절하는 상황입니다. (동사 ます어간 + かねます(또는 お〜いたしかねます)를 사용해 정중한 비즈니스 거절 문장을 작성하세요.)",
    "modelAnswerJa": "申し訳ございませんが、規約上、個人に関する情報はお伝えいたしかねます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches かねます cleanly to the verb masu-stem (not dictionary form).",
      "Refuses tactfully on policy/authority grounds rather than blunt できません.",
      "Matches respectful business correspondence tone."
    ],
    "rubricKo": [
      "동사 ます어간 + かねます 접속이 정확하다.",
      "직설적인 できません을 피해 규정상 정중 거절로 표현했다.",
      "비즈니스 응대에 걸맞은 품격 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u09-g262",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G262",
    "baseJa": "デザインはすっきりしていますが、スマートフォンでの操作性はまだ使いやすいとは言えません。",
    "baseEn": "The design looks clean, yet usability on smartphones cannot yet be called easy to use.",
    "baseKo": "디자인은 깔끔하지만 스마트폰에서의 조작성은 아직 사용하기 편하다고는 할 수 없습니다.",
    "variationGoalEn": "Using the structure 〜とは言えない from the model sentence, write your own parallel sentence for this situation: You are writing constructive feedback on a draft website: the visuals look clean, yet the mobile navigation cannot yet be called easy to use. (Write one tactful polite critique sentence using 〜とは言えません (or 〜とは言えない).)",
    "variationGoalKo": "기준 문장의 「〜とは言えない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 웹사이트 시안 피드백에서 디자인은 깔끔하지만 모바일 메뉴는 아직 사용하기 편하다고 말하기 어렵다고 정중히 지적하는 상황입니다. (〜とは言えません을 사용해 직설적 비난을 피하고 건설적으로 보완점을 짚는 문장을 작성하세요.)",
    "modelAnswerJa": "全体の構成は良いのですが、案内表示が十分とは言えません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches とは言えません accurately (no な/の before と).",
      "Softens critique into constructive, objective understatement.",
      "Balances professionalism and clarity."
    ],
    "rubricKo": [
      "とは言えません 앞 접속(な/の 미사용)이 정확하다.",
      "직설 비난 대신 절제되고 건설적인 평가로 완화했다.",
      "비즈니스 피드백에 어울리는 정중한 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u10-g266",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G266",
    "baseJa": "小学生のころは、放課後になると日が暮れるまで公園で友達と走り回ったものだ。",
    "baseEn": "Back in elementary school, once classes ended, I used to run around the park with friends until sunset.",
    "baseKo": "초등학생 시절에는 방과 후가 되면 해 질 녘까지 공원에서 친구들과 뛰어놀곤 했다.",
    "variationGoalEn": "Using the structure 〜ものだ (general truth) from the model sentence, write your own parallel sentence for this situation: You are writing a brief nostalgic paragraph recalling a recurring habit from your childhood or school days (or reflecting on a universal truth about learning). (Write one reflective sentence using 〜ものだ (nostalgic past habit or general truth).)",
    "variationGoalKo": "기준 문장의 「〜ものだ (general truth)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 어린 시절이나 학창 시절에 자주 하곤 했던 추억(V-たものだ) 또는 배움에 관한 보편적 진리(V-dict + ものだ)를 짧게 쓰는 상황입니다. (〜ものだ를 사용해 추억 회상 또는 보편적 진리를 담은 성찰 문장을 작성하세요.)",
    "modelAnswerJa": "新しいことを始めるときは、誰でも最初は不安を感じるものだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜ものだ strictly for distant repeated nostalgia OR universal truth/exclamation.",
      "Avoids recent one-time event misuse.",
      "Natural reflective Japanese prose."
    ],
    "rubricKo": [
      "먼 과거의 반복 추억 또는 보편적 진리 용법을 정확히 지켰다.",
      "최근 단발성 사건 오용이 없다.",
      "여운이 살아 있는 자연스러운 문장이다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u10-g267",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G267",
    "baseJa": "長い受験期間を乗り切るには、完璧を目指しすぎず、毎日決まった時間にしっかり休むことです。",
    "baseEn": "To get through a long exam season, the key is not to aim too hard for perfection and to rest properly at a fixed time every day.",
    "baseKo": "긴 수험 기간을 버텨 내려면 완벽을 지나치게 추구하지 말고 매일 정해진 시간에 제대로 쉬는 것입니다.",
    "variationGoalEn": "Using the structure 〜ことだ (advice) from the model sentence, write your own parallel sentence for this situation: A junior student asks you for one practical tip on how to avoid burning out during long exam preparation. (Write one concise mentoring sentence using 〜には／〜ためには + V-dict or V-ない + ことです (or ことだ).)",
    "variationGoalKo": "기준 문장의 「〜ことだ (advice)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 후배가 긴 수험 기간에 지치지 않고 버티는 실용적인 비결을 하나 알려 달라고 묻는 상황입니다. (〜には(또는 ためには) + 비과거 동사 + ことです(또는 ことだ)로 핵심 조언을 작성하세요.)",
    "modelAnswerJa": "疲れをためないためには、小さな目標を立てて一つずつ達成することです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches ことだ / ことです cleanly to non-past V-dict or V-ない.",
      "Provides concrete, actionable advice tied to a clear goal.",
      "Natural mentoring register."
    ],
    "rubricKo": [
      "비과거 동사(사전형/ない형) + ことだ/ことです 접속이 정확하다.",
      "구체적 목표에 맞는 실천 가능한 핵심 조언을 제시했다.",
      "선배·조언자의 자연스러운 어조를 유지했다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u11-g271",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G271",
    "baseJa": "本稿では、生涯学習における公共図書館の新たな役割について考察する。",
    "baseEn": "In this paper, I examine the new role of public libraries in lifelong learning.",
    "baseKo": "본고에서는 평생 학습에 있어서의 공공 도서관의 새로운 역할에 대해 고찰한다.",
    "variationGoalEn": "Using the structure 〜における from the model sentence, write your own parallel sentence for this situation: You are creating a concise formal title and opening sentence for a seminar report on the role of public libraries in lifelong learning. (Write one formal sentence (or report title + sentence) using [Domain Noun] + における + [Head Noun].)",
    "variationGoalKo": "기준 문장의 「〜における」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 평생 학습 분야에서 공공 도서관의 역할을 다루는 세미나 보고서의 제목이나 도입 문장을 쓰는 상황입니다. ([분야·시대·지역 명사] + における + [핵심 명사] 구조를 사용해 격식 있는 문장을 작성하세요.)",
    "modelAnswerJa": "現代社会における公共図書館の意義はますます高まっている。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses における directly before a head noun (no extra の).",
      "Frames a formal domain, era, or institutional setting.",
      "Consistent formal academic/report register."
    ],
    "rubricKo": [
      "핵심 명사 앞에 の 없이 における를 정확히 연결했다.",
      "분야·시대·사회 등 격식 있는 무대·영역을 설정했다.",
      "보고서·논문에 걸맞은 일관된 격식 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u11-g272",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G272",
    "baseJa": "奨学金の申請に関する募集要項は、大学の公式ウェブサイトからダウンロードできます。",
    "baseEn": "Application guidelines regarding scholarships can be downloaded from the university’s official website.",
    "baseKo": "장학금 신청에 관한 모집 요강은 대학 공식 웹사이트에서 다운로드하실 수 있습니다.",
    "variationGoalEn": "Using the structure 〜に関する from the model sentence, write your own parallel sentence for this situation: You are writing a polite notice on a university portal informing students where to download guidelines regarding scholarship applications. (Write one formal notice sentence using [Topic Noun] + に関する + [Head Noun].)",
    "variationGoalKo": "기준 문장의 「〜に関する」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 대학 포털 공지사항에 장학금 신청에 관한 안내 요강을 어디서 내려받을 수 있는지 공지하는 상황입니다. ([주제 명사] + に関する + [핵심 명사] 구조를 사용해 격식 있는 공지 문장을 작성하세요.)",
    "modelAnswerJa": "留学手続きに関するご質問は、国際課までお問い合わせください。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses に関する cleanly between two nouns without extra の.",
      "Pairs with an official informational noun (要項, 資料, 質問, 規定).",
      "Polite formal notice register."
    ],
    "rubricKo": [
      "명사와 명사 사이에 の 없이 に関する를 정확히 연결했다.",
      "요강·자료·문의 등 공식 정보 명사와 자연스럽게 호응한다.",
      "포털 공지에 어울리는 단정한 격식체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u12-g276",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G276",
    "baseJa": "受講生の皆さんからいただいたご意見を踏まえて、来学期からは演習の時間を増やすことにしました。",
    "baseEn": "Taking into account the feedback we received from participants, we have decided to increase hands-on practice time starting next semester.",
    "baseKo": "수강생 여러분께 받은 의견을 바탕으로 다음 학기부터는 실습 시간을 늘리기로 했습니다.",
    "variationGoalEn": "Using the structure 〜を踏まえて from the model sentence, write your own parallel sentence for this situation: After collecting student feedback on last semester’s workshop, you are announcing how you redesigned next semester’s schedule. (Write one formal polite sentence using 〜を踏まえて (or 〜を踏まえた).)",
    "variationGoalKo": "기준 문장의 「〜を踏まえて」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 지난 학기 워크숍 수강생 피드백을 수렴한 뒤, 이를 반영해 다음 학기 일정을 개편했다고 공지하는 상황입니다. (〜を踏まえて(또는 を踏まえた)를 사용해 피드백 반영 및 개선 계획을 격식 있게 작성하세요.)",
    "modelAnswerJa": "アンケート結果を踏まえ、講義資料の構成を分かりやすく改訂しました。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses particle を + 踏まえて / 踏まえ / 踏まえた accurately.",
      "Grounds a deliberate forward-looking decision in prior feedback or context.",
      "Polite formal workplace/academic style."
    ],
    "rubricKo": [
      "조사 を + 踏まえて/踏まえ/踏まえた 결합이 정확하다.",
      "이전 의견·조사 결과를 발판 삼아 향후 개선 조치를 논리적으로 연결했다.",
      "공지·보고에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b21-u12-g277",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G277",
    "baseJa": "夏の熱中症予防という観点から、通学路や商店街にもっと街路樹を増やすべきだと思います。",
    "baseEn": "From the standpoint of preventing summer heatstroke, I believe we should plant more street trees along school routes and shopping streets.",
    "baseKo": "여름철 열사병 예방이라는 관점에서 통학로와 상점가에 가로수를 더 늘려야 한다고 생각합니다.",
    "variationGoalEn": "Using the structure 〜観点から from the model sentence, write your own parallel sentence for this situation: In a city-planning proposal, you want to argue for planting more street trees from the standpoint of preventing summer heatstroke (or urban environmental health). (Write one formal argumentative sentence using 〜の観点から or 〜という観点から.)",
    "variationGoalKo": "기준 문장의 「〜観点から」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 도시 계획 제안서에서 여름철 열사병 예방(또는 환경 보호)이라는 관점에서 가로수를 더 심어야 한다고 주장하는 상황입니다. (〜の観点から 또는 〜という観点から를 사용해 논리적인 제언 문장을 작성하세요.)",
    "modelAnswerJa": "防災の観点から見ると、避難経路の整備が最優先課題である。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses accurate attachment (Noun+の / Na-adj+な / Clause+という + 観点から).",
      "Applies an objective analytical lens rather than a human social role.",
      "Formal argumentative B2 register."
    ],
    "rubricKo": [
      "観点から 앞 접속(명사+の/な형+な/절+という)이 정확하다.",
      "인물 직책이 아닌 객관적 분석 기준(방재·열사병 예방 등)을 적절히 제시했다.",
      "논설·제안서에 어울리는 격식 있는 문체다."
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u01-g281",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G281",
    "baseJa": "音声ガイドはご利用になりますか。",
    "baseEn": "Will you be using the audio guide?",
    "baseKo": "오디오 가이드를 이용하시겠습니까?",
    "variationGoalEn": "Using the structure お〜になる from the model sentence, write your own parallel sentence for this situation: At an art museum reception, you ask a distinguished guest whether they will use the audio guide (利用する). (Write one polite question using ご〜になる.)",
    "variationGoalKo": "기준 문장의 「お〜になる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 미술관 안내 데스크에서 귀빈에게 오디오 가이드(利用する)를 이용하실지 여쭙습니다. (ご〜になる를 사용해 정중한 질문 한 문장을 작성하세요.)",
    "modelAnswerJa": "音声ガイドをご利用になりますか。",
    "acceptableAlternatives": [
      "音声ガイドはご利用になりますでしょうか。"
    ],
    "rubricEn": [
      "Uses ご + 利用 + になります",
      "Avoids double keigo (ご利用になられます)",
      "Maintains polite customer-service tone"
    ],
    "rubricKo": [
      "ご + 利用 + になります를 정확히 사용함",
      "이중 경어를 피함",
      "정중한 접객 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u01-g282",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G282",
    "baseJa": "お待たせいたしました。長くお待ちになっていらっしゃいましたか。",
    "baseEn": "Thank you for waiting. Have you been waiting long?",
    "baseKo": "기다리시게 해서 죄송합니다. 오래 기다리고 계셨습니까?",
    "variationGoalEn": "Using the structure 特殊尊敬語 (いらっしゃる・おっしゃる) from the model sentence, write your own parallel sentence for this situation: A client arrives at your office lobby. Tell them that Director Tanaka is currently waiting in Conference Room B. (Write one polite sentence using 〜ていらっしゃる.)",
    "variationGoalKo": "기준 문장의 「特殊尊敬語 (いらっしゃる・おっしゃる)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고객이 회사 로비에 도착했습니다. 다나카 부장님이 현재 B 회의실에서 기다리고 계신다고 안내하세요. (〜ていらっしゃる를 활용해 정중한 안내 문장을 작성하세요.)",
    "modelAnswerJa": "長く待っていらっしゃいましたか。",
    "acceptableAlternatives": [
      "ずいぶんお待ちでいらっしゃいましたか。"
    ],
    "rubricEn": [
      "Correctly conjugates いらっしゃる in polite past (いらっしゃいました)",
      "Applies honorific only to the client (out-group)",
      "Natural hospitality phrasing"
    ],
    "rubricKo": [
      "いらっしゃる의 정중 과거형(いらっしゃいました)을 정확히 활용함",
      "외집단인 고객에게만 존경어를 적용함",
      "자연스러운 접객 표현을 구사함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u02-g285",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G285",
    "baseJa": "修正した見積書は明日の午後までにご送付いたします。",
    "baseEn": "I will send you the revised estimate by tomorrow afternoon.",
    "baseKo": "수정된 견적서는 내일 오후까지 송부해 드리겠습니다.",
    "variationGoalEn": "Using the structure お〜する / ご〜する from the model sentence, write your own parallel sentence for this situation: After a client meeting, promise in one email sentence that you will send (送付する) the revised estimate by tomorrow afternoon. (Write one formal sentence using ご〜いたします.)",
    "variationGoalKo": "기준 문장의 「お〜する / ご〜する」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고객 미팅 후, 내일 오후까지 수정된 견적서를 송부하겠다(送付する)는 이메일 문장을 쓰세요. (ご〜いたします를 사용해 격식 있는 문장을 작성하세요.)",
    "modelAnswerJa": "改訂版の見積書を明日の午後までにご送付いたします。",
    "acceptableAlternatives": [
      "修正済みの見積書は明日の午後までにお送りいたします。"
    ],
    "rubricEn": [
      "Correctly uses ご送付いたします (or お送りいたします)",
      "Action is clearly directed at the client",
      "Appropriate business email tone"
    ],
    "rubricKo": [
      "ご送付いたします(또는 お送りいたします)를 정확히 사용함",
      "고객을 향한 행동임이 분명함",
      "비즈니스 이메일 문체에 부합함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u02-g286",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G286",
    "baseJa": "本日はお目にかかれて大変光栄に存じます。",
    "baseEn": "It is a great honor to meet you today.",
    "baseKo": "오늘 뵙게 되어 대단히 영광스럽게 생각합니다.",
    "variationGoalEn": "Using the structure 謙譲語Ⅰ (伺う・拝見する) from the model sentence, write your own parallel sentence for this situation: At the start of a first-time meeting with an executive from another firm, express that you are glad to finally meet them (会う). (Write one formal greeting using お目にかかる.)",
    "variationGoalKo": "기준 문장의 「謙譲語Ⅰ (伺う・拝見する)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 타사 임원과의 첫 미팅 자리에서 드디어 뵙게 되어 기쁘다는(会う) 인사를 전하세요. (お目にかかる를 사용해 격식 있는 인사 문장을 작성하세요.)",
    "modelAnswerJa": "本日はお目にかかることができ、大変うれしく存じます。",
    "acceptableAlternatives": [
      "お忙しい中お目にかかれて光栄です。"
    ],
    "rubricEn": [
      "Uses お目にかかる correctly for meeting an out-group superior",
      "Pairs with natural formal closing (光栄に存じます / 光栄です)",
      "Zero honorific/humble direction errors"
    ],
    "rubricKo": [
      "외집단 임원을 만나는 표현으로 お目にかかる를 정확히 사용함",
      "격식 있는 맺음말과 호응함",
      "존경·겸양 방향 오류가 없음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u03-g289",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G289",
    "baseJa": "お手数をおかけいたしますが、水曜日までに添付の契約書案をご確認いただけますでしょうか。",
    "baseEn": "Sorry to trouble you, but could you please review the attached draft contract by Wednesday?",
    "baseKo": "번거로우시겠지만 수요일까지 첨부된 계약서 초안을 확인해 주실 수 있으시겠습니까?",
    "variationGoalEn": "Using the structure 〜ていただけますでしょうか from the model sentence, write your own parallel sentence for this situation: Write a polite email sentence asking a client to review the attached contract draft (添付の契約書案を確認する) by Wednesday. (Use ご確認いただけますでしょうか with a brief cushion phrase.)",
    "variationGoalKo": "기준 문장의 「〜ていただけますでしょうか」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고객에게 수요일까지 첨부된 계약서 초안을 검토해 달라고(添付の契約書案を確認する) 요청하는 이메일 문장을 쓰세요. (완충 표현과 ご確認いただけますでしょうか를 함께 사용해 작성하세요.)",
    "modelAnswerJa": "恐れ入りますが、水曜日までに添付の契約書案をご確認いただけますでしょうか。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Correctly forms ご確認いただけますでしょうか",
      "Includes natural business cushion phrase",
      "Clear deadline and polite register"
    ],
    "rubricKo": [
      "ご確認いただけますでしょうか를 정확히 형성함",
      "자연스러운 완충 표현을 포함함",
      "기한과 정중한 비즈니스 어조가 명확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u03-g290",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G290",
    "baseJa": "これより、年間実績について説明させていただきます。",
    "baseEn": "From now, I will take the liberty of explaining our annual results.",
    "baseKo": "지금부터 연간 실적에 대해 설명드리도록 하겠습니다.",
    "variationGoalEn": "Using the structure 〜させていただく from the model sentence, write your own parallel sentence for this situation: You are starting a quarterly presentation to visiting partners. Open by saying \"I will now explain (説明する) our annual results.\" (Write one formal opening sentence using 〜させていただきます.)",
    "variationGoalKo": "기준 문장의 「〜させていただく」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 방문한 협력사 임원들 앞에서 분기 발표를 시작합니다. \"지금부터 연간 실적을 설명하겠습니다\"(説明する)로 시작 인사를 쓰세요. (〜させていただきます를 사용해 공식 발표 시작 문장을 작성하세요.)",
    "modelAnswerJa": "ただいまより、弊社の年間実績をご説明させていただきます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Correctly forms 説明させていただきます",
      "Matches formal presentation opening register",
      "No さ入れ error"
    ],
    "rubricKo": [
      "説明させていただきます를 정확히 사용함",
      "공식 발표 도입 어조에 부합함",
      "さ 중복 오류가 없음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u04-g293",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G293",
    "baseJa": "持続可能なエネルギーへの転換は、現代社会にとって喫緊の国際的課題である。",
    "baseEn": "Transitioning to sustainable energy is an urgent global challenge for modern society.",
    "baseKo": "지속 가능한 에너지로의 전환은 현대 사회에 있어 시급한 국제적 과제이다.",
    "variationGoalEn": "Using the structure 〜である from the model sentence, write your own parallel sentence for this situation: Write a formal one-sentence thesis statement for an essay arguing that sustainable energy transition is an urgent global challenge (喫緊の国際的課題). (End the sentence with 〜である and maintain expository style.)",
    "variationGoalKo": "기준 문장의 「〜である」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 지속 가능한 에너지 전환이 시급한 국제적 과제(喫緊の国際的課題)라는 주장을 담은 에세이 서두 한 문장을 작성하세요. (〜である로 맺어 격식 있는 논설 문체를 유지하세요.)",
    "modelAnswerJa": "再生可能エネルギーへの移行は、世界全体が取り組むべき喫緊の課題である。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜である cleanly after a noun phrase",
      "Consistent formal written lexical choices",
      "Zero です/ます style mixing"
    ],
    "rubricKo": [
      "명사구 뒤에 〜である를 정확히 결합함",
      "격식 있는 문어 어휘를 일관되게 선택함",
      "です/ます체 혼용이 없음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u04-g294",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G294",
    "baseJa": "研究チームは五百件の標本を収集し、仮説を検証した。",
    "baseEn": "The research team collected 500 samples and verified the hypothesis.",
    "baseKo": "연구팀은 500건의 표본을 수집하고 가설을 검증했다.",
    "variationGoalEn": "Using the structure 連用中止法 (V-stem pause) from the model sentence, write your own parallel sentence for this situation: Combine these two facts into one formal report sentence using 連用中止法: (1) The research team collected 500 samples (収集する). (2) They verified the hypothesis (仮説を検証した). (Use 収集し、...検証した.)",
    "variationGoalKo": "기준 문장의 「連用中止法 (V-stem pause)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 두 사실을 連用中止法으로 한 문장의 격식 보고문으로 합치세요: ① 연구팀이 500건의 표본을 수집했다(収集する), ② 가설을 검증했다(仮説を検証した). (収集し、…検証した 구조로 작성하세요.)",
    "modelAnswerJa": "研究チームは500件のサンプルを収集し、仮説を検証した。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses formal ren’yōkei 収集し、",
      "Maintains だ・である/た report style",
      "Concise and grammatically exact"
    ],
    "rubricKo": [
      "격식 연용중지형 収集し、를 사용함",
      "보고서 문어체를 일관되게 유지함",
      "간결하고 문법적으로 정확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u05-g297",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G297",
    "baseJa": "テレワークとは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである。",
    "baseEn": "Telework is a work style in which one works using information and communications technology without being tied to an office.",
    "baseKo": "텔레워크란 사무실에 얽매이지 않고 정보통신기술을 활용해 일하는 근무 형태를 말한다.",
    "variationGoalEn": "Using the structure 〜とは〜である from the model sentence, write your own parallel sentence for this situation: Define \"remote work\" (テレワーク) in one formal sentence as a work style that utilizes IT without being bound to an office. (Use テレワークとは〜である (or のことである).)",
    "variationGoalKo": "기준 문장의 「〜とは〜である」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: \"텔레워크(テレワーク)\"를 사무실에 얽매이지 않고 IT를 활용하는 근무 형태로 정의하는 격식 문장을 작성하세요. (テレワークとは〜である(또는 のことである) 형식으로 작성하세요.)",
    "modelAnswerJa": "テレワークとは、場所に捉われずITを活用して業務を行う働き方である。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Opens with テレワークとは、",
      "Provides an accurate defining predicate",
      "Closes with formal のことである / である"
    ],
    "rubricKo": [
      "テレワークとは、로 시작함",
      "정확한 정의 내용을 제시함",
      "격식 있는 のことである/である로 종결함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u05-g298",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G298",
    "baseJa": "その違反に対する罰金は、平均月収の二か月分に相当する。",
    "baseEn": "The fine for that violation is equivalent to two months of average monthly income.",
    "baseKo": "그 위반에 대한 벌금은 평균 월수입 2개월분에 상당한다.",
    "variationGoalEn": "Using the structure 〜に相当する from the model sentence, write your own parallel sentence for this situation: Explain in one formal sentence that the fine (罰金) is equivalent to two months of average salary (平均月収の二か月分). (Use 〜に相当する.)",
    "variationGoalKo": "기준 문장의 「〜に相当する」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 벌금(罰金)이 평균 월급 2개월분(平均月収の二か月分)에 상당한다는 격식 문장을 작성하세요. (〜に相当する를 사용해 작성하세요.)",
    "modelAnswerJa": "この罰金の額は、平均月収の2か月分に相当します。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses に相当する with a quantitative benchmark",
      "Correct particle に before 相当する",
      "Formal explanatory register"
    ],
    "rubricKo": [
      "수치 기준에 に相当する를 정확히 사용함",
      "조사 に를 정확히 결합함",
      "격식 설명체 문장을 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u06-g301",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G301",
    "baseJa": "当社は最新の指針に基づき、安全規定を改定した。",
    "baseEn": "Our company revised its safety regulations based on the latest guidelines.",
    "baseKo": "당사는 최신 지침에 근거하여 안전 규정을 개정했다.",
    "variationGoalEn": "Using the structure 〜に基づいて from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that the company revised its security regulations (安全規定を改定した) based on the latest guidelines (最新の指針). (Use 〜に基づいて or 〜に基づき.)",
    "variationGoalKo": "기준 문장의 「〜に基づいて」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 회사가 최신 지침(最新の指針)에 근거해 안전 규정(安全規定)을 개정했다는 격식 문장을 작성하세요. (〜に基づいて 또는 〜に基づき를 사용해 작성하세요.)",
    "modelAnswerJa": "会社は最新の指針に基づいて、安全規定を改定しました。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses に基づき / に基づいて with an authoritative guideline",
      "Clean formal written/business register",
      "Accurate particle に"
    ],
    "rubricKo": [
      "공식 지침에 に基づき/に基づいて를 정확히 사용함",
      "격식 있는 비즈니스 문체를 유지함",
      "조사 に가 정확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u06-g302",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G302",
    "baseJa": "当ジムでは、会員の皆様の目的に応じたトレーニングメニューをご用意しております。",
    "baseEn": "At our gym, we offer training menus tailored to each member’s goals.",
    "baseKo": "저희 헬스장에서는 회원 여러분의 목적에 맞춘 트레이닝 메뉴를 준비하고 있습니다.",
    "variationGoalEn": "Using the structure 〜に応じて from the model sentence, write your own parallel sentence for this situation: Write one polite company announcement sentence stating that the gym offers training menus tailored to each member’s goals (会員の目的に応じた). (Use 〜に応じた.)",
    "variationGoalKo": "기준 문장의 「〜に応じて」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 헬스장이 회원의 목적에 맞춘 트레이닝 메뉴를 제공한다는 정중한 안내 문장을 작성하세요. (〜に応じた를 사용해 작성하세요.)",
    "modelAnswerJa": "当施設では、利用者の目的に応じて最適なプランをご提案いたします。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses に応じた before a noun (or に応じて adverbially)",
      "Shows intentional customization",
      "Polite service register"
    ],
    "rubricKo": [
      "명사 앞에 に応じた(또는 부사적 に応じて)를 정확히 사용함",
      "의도적 맞춤형 대응을 나타냄",
      "정중한 안내 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u07-g306",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G306",
    "baseJa": "ご応募に際して、あらかじめ募集規約をよくお読みください。",
    "baseEn": "When applying, please be sure to read the application terms carefully in advance.",
    "baseKo": "응모하실 때 미리 모집 규약을 잘 읽어 주시기 바랍니다.",
    "variationGoalEn": "Using the structure 〜に際して from the model sentence, write your own parallel sentence for this situation: Write one formal notice sentence informing applicants that they must read the terms carefully (規約をよく読む) when submitting an application (応募する). (Use ご応募に際して / 応募に際し.)",
    "variationGoalKo": "기준 문장의 「〜に際して」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 응모할 때(応募する) 규약을 잘 읽어 달라고 안내하는 공식 공지 문장을 작성하세요. (ご応募に際して 또는 応募に際し를 사용해 작성하세요.)",
    "modelAnswerJa": "応募に際し、以下の注意事項を必ずご確認ください。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses に際して / に際し with formal procedure 応募",
      "Matches official notice tone",
      "Clear procedural instruction"
    ],
    "rubricKo": [
      "공식 절차 応募에 に際して/に際し를 정확히 사용함",
      "공식 안내문 어조에 부합함",
      "절차 안내가 명확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u07-g307",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G307",
    "baseJa": "地域図書館のワークショップは、年齢を問わずどなたでもご参加いただけます。",
    "baseEn": "Anyone may participate in the community library workshop regardless of age.",
    "baseKo": "지역 도서관 워크숍은 연령을 불문하고 누구나 참가하실 수 있습니다.",
    "variationGoalEn": "Using the structure 〜を問わず from the model sentence, write your own parallel sentence for this situation: Write one formal event notice stating that the community library workshop is open to everyone regardless of age (年齢を問わず). (Use 年齢を問わず.)",
    "variationGoalKo": "기준 문장의 「〜を問わず」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 지역 도서관 워크숍이 연령을 불문하고(年齢を問わず) 누구나 참가할 수 있다는 공식 안내 문장을 작성하세요. (年齢を問わず를 사용해 작성하세요.)",
    "modelAnswerJa": "本ワークショップは年齢を問わず参加可能です。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 年齢を問わず accurately",
      "Appropriate public-notice register",
      "Expresses universal eligibility clearly"
    ],
    "rubricKo": [
      "年齢を問わず를 정확히 사용함",
      "공식 안내문 어조에 부합함",
      "보편적 참가 자격이 명확히 드러남"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u08-g311",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G311",
    "baseJa": "スマートフォンの普及が進むにつれて、キャッシュレス決済が一般化している。",
    "baseEn": "As the adoption of smartphones progresses, cashless payment is becoming commonplace.",
    "baseKo": "스마트폰 보급이 진행됨에 따라 무현금 결제가 일반화되고 있다.",
    "variationGoalEn": "Using the structure 〜につれて from the model sentence, write your own parallel sentence for this situation: Write one sentence explaining that as smartphone adoption spreads (スマートフォンの普及が進む), cashless payment is becoming more common (キャッシュレス決済が一般化している). (Use 〜につれて.)",
    "variationGoalKo": "기준 문장의 「〜につれて」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 스마트폰 보급이 진행됨에 따라(スマートフォンの普及が進む) 무현금 결제가 일반화되고 있다는(キャッシュレス決済が一般化している) 문장을 작성하세요. (〜につれて를 사용해 작성하세요.)",
    "modelAnswerJa": "スマートフォンの普及につれ、キャッシュレス決済が広く定着してきた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches につれて to a gradual progression verb/noun",
      "Main clause states an accompanying trend",
      "No volitional/command error"
    ],
    "rubricKo": [
      "점진적 변화 표현 뒤에 につれて를 정확히 결합함",
      "후행절이 연동 변화 추세를 서술함",
      "의지·명령 오류가 없음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u08-g312",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G312",
    "baseJa": "都市化が進展するにしたがって、地域の人口格差は一層拡大している。",
    "baseEn": "As urbanization progresses, regional population disparities are widening further.",
    "baseKo": "도시화가 진전됨에 따라 지역 간 인구 격차는 한층 확대되고 있다.",
    "variationGoalEn": "Using the structure 〜にしたがって from the model sentence, write your own parallel sentence for this situation: Write one formal report sentence stating that as urbanization progresses (都市化が進展する), regional population gaps are widening (地域の人口格差が拡大している). (Use 〜にしたがって or 〜にしたがい.)",
    "variationGoalKo": "기준 문장의 「〜にしたがって」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 도시화가 진전됨에 따라(都市化が進展する) 지역 간 인구 격차가 확대되고 있다는(地域の人口格差が拡大している) 보고서 문장을 작성하세요. (〜にしたがって 또는 〜にしたがい를 사용해 작성하세요.)",
    "modelAnswerJa": "都市化の進展にしたがい、地域間の人口格差が拡大している。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜にしたがって / にしたがい with a formal progression predicate",
      "Consistent formal written register",
      "Accurate proportional trend meaning"
    ],
    "rubricKo": [
      "격식 있는 변화 표현 뒤에 にしたがって/にしたがい를 정확히 결합함",
      "문어 보고서 어조를 유지함",
      "비례 변화 의미가 명확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u09-g316",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G316",
    "baseJa": "生成AIの規制をめぐって、各国で激しい議論が続いている。",
    "baseEn": "Intense debate continues across countries over the regulation of generative AI.",
    "baseKo": "생성형 AI의 규제를 둘러싸고 각국에서 치열한 논의가 이어지고 있다.",
    "variationGoalEn": "Using the structure 〜をめぐって from the model sentence, write your own parallel sentence for this situation: Write one formal news-style sentence stating that heated debate continues (激しい議論が続いている) over the regulation of generative AI (生成AIの規制). (Use 〜をめぐって or 〜をめぐり.)",
    "variationGoalKo": "기준 문장의 「〜をめぐって」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 생성형 AI 규제(生成AIの規制)를 둘러싸고 치열한 논의가 이어지고 있다는(激しい議論が続いている) 보도 문장을 작성하세요. (〜をめぐって 또는 〜をめぐり를 사용해 작성하세요.)",
    "modelAnswerJa": "生成AIの規制をめぐり、国際社会で活発な議論が交わされている。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses をめぐって / をめぐり with a contested policy topic",
      "Pairs with multi-party debate predicate (議論が続いている)",
      "Objective journalistic register"
    ],
    "rubricKo": [
      "쟁점 정책에 をめぐって/をめぐり를 정확히 결합함",
      "논쟁 서술어와 자연스럽게 호응함",
      "객관적 보도 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u09-g317",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G317",
    "baseJa": "在宅勤務は通勤の負担がなくなる半面、仕事と私生活の境界が曖昧になりやすい。",
    "baseEn": "Remote work eliminates the burden of commuting, yet on the other hand the boundary between work and private life tends to become blurred.",
    "baseKo": "재택근무는 통근 부담이 없어지는 반면, 일과 사생활의 경계가 모호해지기 쉽다.",
    "variationGoalEn": "Using the structure 〜半面 from the model sentence, write your own parallel sentence for this situation: Write one balanced formal sentence about remote work: it eliminates commuting stress (通勤の負担がなくなる), yet on the other hand makes work-life boundaries harder to maintain (仕事と私生活の境界が曖昧になりやすい). (Use 〜半面.)",
    "variationGoalKo": "기준 문장의 「〜半面」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 재택근무가 통근 부담을 없애 주는 반면(通勤の負担がなくなる), 일과 사생활의 경계가 모호해지기 쉽다는(仕事と私生活の境界が曖昧になりやすい) 균형 잡힌 문장을 작성하세요. (〜半面을 사용해 작성하세요.)",
    "modelAnswerJa": "リモートワークには通勤時間が省けるという利点がある半面、オンとオフの切り替えが難しいという課題もある。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Evaluates ONE single subject (remote work) from opposite angles",
      "Correctly attaches 半面 to plain verb",
      "Balanced analytical tone"
    ],
    "rubricKo": [
      "재택근무라는 단일 대상의 장단점을 대조함",
      "동사 보통형 뒤에 半面을 정확히 결합함",
      "균형 잡힌 분석 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u10-g321",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G321",
    "baseJa": "太陽光発電をはじめとする再生可能エネルギーの導入が、世界中で急速に進んでいる。",
    "baseEn": "The adoption of renewable energy, starting with solar power, is advancing rapidly around the world.",
    "baseKo": "태양광 발전을 비롯한 재생 가능 에너지의 도입이 전 세계에서 급속히 진행되고 있다.",
    "variationGoalEn": "Using the structure 〜をはじめ from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that renewable energy—led by solar power (太陽光発電)—is expanding rapidly worldwide. (Use 〜をはじめとする (or 〜をはじめ).)",
    "variationGoalKo": "기준 문장의 「〜をはじめ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 태양광 발전(太陽光発電)을 비롯한 재생 가능 에너지가 전 세계적으로 빠르게 확산되고 있다는 격식 문장을 작성하세요. (〜をはじめとする 또는 〜をはじめ를 사용해 작성하세요.)",
    "modelAnswerJa": "太陽光発電をはじめ、さまざまな再生可能エネルギーが世界中で普及している。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses をはじめとする accurately with flagship example 太陽光発電",
      "Follows with broader category (再生可能エネルギー)",
      "Formal expository register"
    ],
    "rubricKo": [
      "대표 사례 太陽光発電에 をはじめとする를 정확히 결합함",
      "상위 범주 명사와 자연스럽게 연결됨",
      "격식 설명체 문장을 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u10-g322",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G322",
    "baseJa": "地域の若手職人を中心に、新しい伝統工芸祭が企画されている。",
    "baseEn": "A new traditional crafts festival is being planned centered around young local artisans.",
    "baseKo": "지역의 젊은 장인들을 중심으로 새로운 전통 공예 축제가 기획되고 있다.",
    "variationGoalEn": "Using the structure 〜を中心に from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that the regional festival is being planned around young local artisans (地域の若手職人). (Use 〜を中心に (or 〜を中心として).)",
    "variationGoalKo": "기준 문장의 「〜を中心に」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 지역의 젊은 장인들(地域の若手職人)을 중심으로 지역 축제가 기획되고 있다는 격식 문장을 작성하세요. (〜を中心に 또는 〜を中心として를 사용해 작성하세요.)",
    "modelAnswerJa": "地域の若手職人を中心として、地域祭りの準備が進められている。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses を中心に accurately with the organizing core group",
      "Natural formal report phrasing",
      "Clear focal-hub semantics"
    ],
    "rubricKo": [
      "주축 집단에 を中心に를 정확히 결합함",
      "자연스러운 보고서 문체임",
      "구심점 의미가 명확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u11-g326",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G326",
    "baseJa": "変更後の日程につきましては、明朝改めてご連絡いたします。",
    "baseEn": "Regarding the revised schedule, I will contact you again tomorrow morning.",
    "baseKo": "변경된 일정에 관해서는 내일 아침 다시 연락드리겠습니다.",
    "variationGoalEn": "Using the structure 〜につきまして from the model sentence, write your own parallel sentence for this situation: Write one formal business email sentence informing a client that regarding the revised schedule (変更後の日程), you will notify them again tomorrow morning (明朝改めてご連絡いたします). (Use 〜につきましては.)",
    "variationGoalKo": "기준 문장의 「〜につきまして」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 변경된 일정(変更後の日程)에 관하여 내일 아침 다시 연락드리겠다는(明朝改めてご連絡いたします) 정중한 비즈니스 이메일 문장을 작성하세요. (〜につきましては를 사용해 작성하세요.)",
    "modelAnswerJa": "変更後のスケジュールにつきましては、明日の朝改めてご案内申し上げます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜につきましては accurately at topic position",
      "Pairs with polite business humble verb (ご連絡いたします)",
      "Consistent formal email tone"
    ],
    "rubricKo": [
      "주제 위치에 〜につきましては를 정확히 사용함",
      "겸양 경어(ご連絡いたします)와 호응함",
      "비즈니스 이메일 문체가 일관됨"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u11-g327",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G327",
    "baseJa": "誠に恐れ入りますが、他のお客様の個人情報につきましては、開示いたしかねます。",
    "baseEn": "We are terribly sorry, but we are unable to disclose the personal information of other customers.",
    "baseKo": "대단히 송구스럽습니다만, 다른 고객님의 개인정보에 관해서는 공개해 드리기 어렵습니다.",
    "variationGoalEn": "Using the structure 〜致しかねます from the model sentence, write your own parallel sentence for this situation: As a customer support representative, politely decline a request to disclose another user’s personal information (他のお客様の個人情報の開示). (Combine 恐れ入りますが with 〜いたしかねます.)",
    "variationGoalKo": "기준 문장의 「〜致しかねます」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고객센터 담당자로서 다른 고객의 개인정보 공개 요청(他のお客様の個人情報の開示)을 정중히 거절하는 문장을 작성하세요. (恐れ入りますが와 〜いたしかねます를 함께 사용해 작성하세요.)",
    "modelAnswerJa": "申し訳ございませんが、個人情報保護の観点から、開示のご要望にはお応えいたしかねます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses いたしかねます cleanly without redundant でき-",
      "Opens with appropriate cushion phrase",
      "Maintains courteous policy-refusal tone"
    ],
    "rubricKo": [
      "중복 오류 없이 いたしかねます를 정확히 사용함",
      "적절한 완충 표현으로 시작함",
      "정중한 규정 거절 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u12-g331",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G331",
    "baseJa": "当社が危機を乗り越えられたのは、長年顧客の信頼を得てきたからにほかならない。",
    "baseEn": "The reason our company was able to overcome the crisis is none other than that we have earned customer trust over many years.",
    "baseKo": "당사가 위기를 극복할 수 있었던 것은 오랜 세월 고객의 신뢰를 얻어 왔기 때문임에 다름 아니다.",
    "variationGoalEn": "Using the structure 〜にほかならない from the model sentence, write your own parallel sentence for this situation: Write one persuasive closing sentence stating that the company survived the crisis precisely because it earned customer trust (顧客の信頼を得てきたから). (Use 〜からにほかならない.)",
    "variationGoalKo": "기준 문장의 「〜にほかならない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 회사가 위기를 극복할 수 있었던 것은 오직 고객의 신뢰를 얻어 왔기 때문(顧客の信頼を得てきたから)에 다름 아니라는 설득력 있는 결론 문장을 작성하세요. (〜からにほかならない를 사용해 작성하세요.)",
    "modelAnswerJa": "危機を乗り越えられたのは、お客様からの深い信頼があったからにほかなりません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜からにほかならない accurately",
      "Pairs cleanly with 〜のは… subject frame",
      "Strong formal rhetorical conclusion"
    ],
    "rubricKo": [
      "〜からにほかならない를 정확히 사용함",
      "〜のは… 주어 구문과 자연스럽게 호응함",
      "설득력 있는 격식 결론 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-b22-u12-g332",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G332",
    "baseJa": "企業には、透明性の高いデータ管理規則を早急に整備することが求められている。",
    "baseEn": "Companies are urgently called upon to establish highly transparent data management rules.",
    "baseKo": "기업에는 투명성 높은 데이터 관리 규칙을 조속히 정비하는 것이 요구되고 있다.",
    "variationGoalEn": "Using the structure 〜が求められる from the model sentence, write your own parallel sentence for this situation: Write one editorial closing sentence recommending that companies establish transparent data-handling rules (透明性の高いデータ管理規則を整備する). (Use 〜ことが求められる (or 〜が求められている).)",
    "variationGoalKo": "기준 문장의 「〜が求められる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 기업이 투명성 높은 데이터 관리 규칙을 정비할 것(透明性の高いデータ管理規則を整備する)이 요구된다는 사설 결론 문장을 작성하세요. (〜ことが求められる 또는 〜が求められている를 사용해 작성하세요.)",
    "modelAnswerJa": "各企業には透明性の高いデータ管理体制の整備が求められる。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Nominalizes verb clause with こと (or noun 整備) before が求められる",
      "Uses には to target the responsible actor (企業には)",
      "Authoritative editorial register"
    ],
    "rubricKo": [
      "こと(또는 명사 整備)로 정확히 명사화함",
      "책임 주체를 企業には로 자연스럽게 지정함",
      "권위 있는 사설 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u01-g336",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G336",
    "baseJa": "気候変動は農業生産のみならず、都市インフラにも深刻な影響を及ぼしている。",
    "baseEn": "Climate change is exerting a serious impact not only on agricultural production, but also on urban infrastructure.",
    "baseKo": "기후 변화는 농업 생산뿐만 아니라 도시 인프라에도 심각한 영향을 미치고 있다.",
    "variationGoalEn": "Using the structure 〜のみならず from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that climate change affects not only agricultural production (農業生産) but also urban infrastructure (都市インフラ). (Use 〜のみならず with 〜にも.)",
    "variationGoalKo": "기준 문장의 「〜のみならず」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 기후 변화가 농업 생산(農業生産)뿐만 아니라 도시 인프라(都市インフラ)에도 심각한 영향을 미친다는 격식 문장을 작성하세요. (〜のみならず와 〜にも를 호응시켜 작성하세요.)",
    "modelAnswerJa": "気候変動は農業生産のみならず、都市インフラの維持にも大きな打撃を与えている。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches のみならず directly to noun 農業生産",
      "Correlates smoothly with 〜にも",
      "Consistent C1 formal expository register"
    ],
    "rubricKo": [
      "명사 農業生産 뒤에 のみならず를 정확히 결합함",
      "〜にも와 자연스럽게 호응함",
      "C1 격식 설명체 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u01-g337",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G337",
    "baseJa": "この文化祭の効果は地域の観光振興にとどまらず、世代を超えた地域の絆の再生にもつながっている。",
    "baseEn": "The impact of this cultural festival does not stop at promoting local tourism, but also leads to revitalizing intergenerational community bonds.",
    "baseKo": "이 문화 축제의 효과는 지역 관광 진흥에 그치지 않고, 세대를 초월한 지역 유대의 재생으로도 이어지고 있다.",
    "variationGoalEn": "Using the structure 〜にとどまらず from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that the cultural festival’s impact does not stop at boosting local tourism (地域の観光振興) but also revitalizes intergenerational community ties (世代を超えた地域の絆の再生). (Use 〜にとどまらず.)",
    "variationGoalKo": "기준 문장의 「〜にとどまらず」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 문화 축제의 효과가 지역 관광 진흥(地域の観光振興)에 그치지 않고 세대를 초월한 지역 유대 재생(世代を超えた地域の絆の再生)으로도 이어지고 있다는 격식 문장을 작성하세요. (〜にとどまらず를 사용해 작성하세요.)",
    "modelAnswerJa": "地域の文化祭は観光振興にとどまらず、世代間の交流を深める場ともなっている。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches にとどまらず to bounded scope A (観光振興)",
      "Expands to deeper social impact B",
      "Consistent formal written tone"
    ],
    "rubricKo": [
      "일차적 효과 A에 にとどまらず를 정확히 결합함",
      "더 깊은 사회적 효과 B로 논리적 확장함",
      "격식 문어 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u02-g340",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G340",
    "baseJa": "品質を抜本的に改善せず一時的に価格を引き下げたところで、顧客の信頼は回復しない。",
    "baseEn": "Even if we temporarily lower prices without fundamentally improving quality, customer trust will not recover.",
    "baseKo": "품질을 근본적으로 개선하지 않고 일시적으로 가격을 내려 보았자 고객의 신뢰는 회복되지 않는다.",
    "variationGoalEn": "Using the structure 〜たところで from the model sentence, write your own parallel sentence for this situation: Write one formal critique sentence arguing that even if we temporarily cut prices (一時的に価格を引き下げる), customer loyalty will not recover (顧客の信頼は回復しない) without quality reform. (Use 〜たところで.)",
    "variationGoalKo": "기준 문장의 「〜たところで」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 품질 개혁 없이 일시적으로 가격을 인하해 보았자(一時的に価格を引き下げる) 고객의 신뢰는 회복되지 않는다(顧客の信頼は回復しない)는 비평 문장을 작성하세요. (〜たところで를 사용해 작성하세요.)",
    "modelAnswerJa": "一時的に値下げをしたところで、品質が変わらなければ信頼は戻らない。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses V-ta + ところで accurately",
      "Main clause delivers a clear negative/futile verdict",
      "Sharp analytical register"
    ],
    "rubricKo": [
      "동사 た형 + ところで를 정확히 사용함",
      "주절이 부정적·회의적 결론을 제시함",
      "날카로운 분석 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u02-g341",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G341",
    "baseJa": "結果が成功であれ失敗であれ、本実験のデータは今後の研究に貴重な知見をもたらすだろう。",
    "baseEn": "Whether the outcome is success or failure, the data from this experiment will yield valuable insights for future research.",
    "baseKo": "결과가 성공이든 실패이든 본 실험의 데이터는 향후 연구에 귀중한 통찰을 가져다줄 것이다.",
    "variationGoalEn": "Using the structure 〜であれ〜であれ from the model sentence, write your own parallel sentence for this situation: Write one formal sentence declaring that whether the outcome is success or failure (成功であれ失敗であれ), the data from this experiment will provide valuable insight (貴重な知見をもたらす). (Use 〜であれ〜であれ.)",
    "variationGoalKo": "기준 문장의 「〜であれ〜であれ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 결과가 성공이든 실패이든(成功であれ失敗であれ) 이번 실험 데이터는 귀중한 통찰을 가져다줄 것이라는(貴重な知見をもたらす) 격식 문장을 작성하세요. (〜であれ〜であれ를 사용해 작성하세요.)",
    "modelAnswerJa": "成功であれ失敗であれ、今回の実証データから得られる知見は極めて大きい。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses N1であれN2であれ with contrasting nouns",
      "No extra particle between N and であれ",
      "Authoritative formal academic tone"
    ],
    "rubricKo": [
      "대립 명사 쌍에 であれ를 정확히 결합함",
      "명사와 であれ 사이에 불필요한 조사가 없음",
      "격조 있는 학술 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u03-g344",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G344",
    "baseJa": "亡くなった祖父にもう一度会えるものなら、心からの感謝を伝えたい。",
    "baseEn": "If only I could meet my late grandfather one more time, I would want to convey my heartfelt gratitude.",
    "baseKo": "돌아가신 할아버지를 한 번만 더 뵐 수만 있다면 진심 어린 감사를 전하고 싶다.",
    "variationGoalEn": "Using the structure 〜ものなら from the model sentence, write your own parallel sentence for this situation: Write one heartfelt reflective sentence expressing the impossible wish: \"If only I could meet my late grandfather one more time (亡くなった祖父にもう一度会える), I would like to tell him thank you.\" (Use V(potential) + ものなら.)",
    "variationGoalKo": "기준 문장의 「〜ものなら」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 돌아가신 할아버지를 한 번만 더 만날 수 있다면(亡くなった祖父にもう一度会える) 감사 인사를 전하고 싶다는 간절한 회고 문장을 작성하세요. (동사 가능형 + ものなら를 사용해 작성하세요.)",
    "modelAnswerJa": "亡き祖父にもう一度会えるものなら、直接ありがとうと伝えたい。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses potential form 会える + ものなら",
      "Expresses a genuinely unrealizable wish",
      "Pairs naturally with 〜たい"
    ],
    "rubricKo": [
      "가능형 会える + ものなら를 정확히 사용함",
      "실현 불가능한 소망 조건을 충족함",
      "〜たい와 자연스럽게 호응함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u03-g345",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G345",
    "baseJa": "恩師の頼みとあれば、どれほど多忙でも予定を調整して喜んで協力する。",
    "baseEn": "If it is a request from my mentor, no matter how busy I am, I will adjust my schedule and gladly help.",
    "baseKo": "은사님의 부탁이라고 한다면 아무리 바쁘더라도 일정을 조정해 기꺼이 협력하겠다.",
    "variationGoalEn": "Using the structure 〜とあれば from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that if it is a request from a longtime mentor (恩師の頼み), I will gladly adjust my schedule and help (予定を調整してでも喜んで協力する). (Use 〜とあれば.)",
    "variationGoalKo": "기준 문장의 「〜とあれば」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 평생 은사의 부탁이라고 한다면(恩師の頼み) 일정을 조정해서라도 기꺼이 협력하겠다는 격식 문장을 작성하세요. (〜とあれば를 사용해 작성하세요.)",
    "modelAnswerJa": "恩師からの頼みとあれば、万難を排して協力いたします。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches とあれば cleanly to noun 恩師の頼み without だ",
      "Follows with extraordinary willingness/effort",
      "Elevated C1 register"
    ],
    "rubricKo": [
      "명사 恩師の頼み 뒤에 だ 없이 とあれば를 결합함",
      "기꺼운 수고·결단이 뒤따름",
      "격조 있는 C1 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u04-g348",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G348",
    "baseJa": "佐藤さんは書き上げた論文を教授に提出したところ、高く褒められて大いに喜んだ。",
    "baseEn": "When Sato submitted the paper she had finished writing to her professor, she was highly praised and delighted.",
    "baseKo": "사토 씨는 완성한 논문을 교수님께 제출했는데, 높은 칭찬을 받아 무척 기뻐했다.",
    "variationGoalEn": "Using the structure ゼロ代名詞照応 from the model sentence, write your own parallel sentence for this situation: Rewrite this choppy, pronoun-heavy English-style passage into one smooth, natural Japanese sentence using zero anaphora and perspective alignment: 「佐藤さんは論文を書いた。彼女はそれを教授に提出した。教授は彼女を褒めた。それで彼女はとても喜んだ。」 (Eliminate repetitive 彼女 and maintain 佐藤さん as the single continuous topic.)",
    "variationGoalKo": "기준 문장의 「ゼロ代名詞照応」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 대명사가 남발된 다음 문장을 제로 조응과 시점 일치(수동/くれる)를 활용해 자연스러운 한 문장으로 고쳐 쓰세요: 「佐藤さんは論文を書いた。彼女はそれを教授に提出した。教授は彼女を褒めた。それで彼女はとても喜んだ。」 (반복되는 彼女를 없애고 佐藤さん을 일관된 단일 주제로 유지하세요.)",
    "modelAnswerJa": "佐藤さんは論文を書いて教授に提出し、褒められてとても喜んだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Eliminates all redundant 彼女 pronouns",
      "Uses passive 褒められて to maintain 佐藤さん as continuous subject",
      "Natural Japanese discourse cohesion"
    ],
    "rubricKo": [
      "불필요한 彼女 반복을 모두 제거함",
      "수동형 褒められて로 주어 일관성을 유지함",
      "자연스러운 일본어 담화 결속을 구현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u04-g349",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G349",
    "baseJa": "社会調査には質的研究と量的研究という二つの手法がある。前者は対象の内面を深く掘り下げられる一方、後者は統計的な一般化に適している。",
    "baseEn": "In social research, there are two methods: qualitative research and quantitative research. While the former allows deep exploration of subjects’ inner perspectives, the latter is suited to statistical generalization.",
    "baseKo": "사회조사에는 질적 연구와 양적 연구라는 두 가지 기법이 있다. 전자는 대상의 내면을 깊이 파고들 수 있는 반면, 후자는 통계적 일반화에 적합하다.",
    "variationGoalEn": "Using the structure 前者・後者 from the model sentence, write your own parallel sentence for this situation: Write two formal sentences comparing qualitative research (質的研究) and quantitative research (量的研究), using 前者 and 後者 in sentence 2 to contrast their strengths. (Introduce both terms in sentence 1, then contrast them with 前者は〜、後者は〜 in sentence 2.)",
    "variationGoalKo": "기준 문장의 「前者・後者」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 질적 연구(質的研究)와 양적 연구(量的研究)를 비교하는 두 문장을 작성하되, 둘째 문장에서 前者와 後者를 사용해 각각의 강점을 대조하세요. (1문장에 두 용어를 제시하고 2문장에서 前者は〜、後者は〜로 대조하세요.)",
    "modelAnswerJa": "研究手法には質的研究と量的研究がある。前者は深い文脈理解に強みを持ち、後者は客観的な数値分析に優れる。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Introduces an exact two-item pair before 前者・後者",
      "Correctly aligns 前者=質的研究 and 後者=量的研究",
      "Crisp academic register"
    ],
    "rubricKo": [
      "정확히 두 항목을 먼저 제시함",
      "前者=질적 연구, 後者=양적 연구가 논리적으로 일치함",
      "세련된 학술 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u05-g352",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G352",
    "baseJa": "大規模な組織は過度にリスクを避けるきらいがあり、革新が遅れやすい。",
    "baseEn": "Large organizations tend to avoid risk excessively, making innovation prone to delay.",
    "baseKo": "대규모 조직은 지나치게 위험을 회피하는 경향이 있어 혁신이 지체되기 쉽다.",
    "variationGoalEn": "Using the structure 〜きらいがある from the model sentence, write your own parallel sentence for this situation: Write one formal critique sentence noting that large organizations have a tendency to avoid risk excessively (過度にリスクを避ける) and delay innovation. (Use 〜きらいがある.)",
    "variationGoalKo": "기준 문장의 「〜きらいがある」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 대조직은 지나치게 위험을 회피하는(過度にリスクを避ける) 경향이 있어 혁신이 지체되기 쉽다는 비평 문장을 작성하세요. (〜きらいがある를 사용해 작성하세요.)",
    "modelAnswerJa": "大企業は前例にとらわれ、過度にリスクを避けるきらいがある。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches きらいがある to dictionary-form verb 避ける",
      "Targets an undesirable institutional bias",
      "Measured C1 analytical critique tone"
    ],
    "rubricKo": [
      "동사 사전형 避ける 뒤에 きらいがある를 정확히 결합함",
      "조직의 부정적 편향을 비판함",
      "절제된 C1 분석 비평 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u05-g353",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G353",
    "baseJa": "長年にわたり安全点検が怠られていたことは、まことに遺憾に堪えない。",
    "baseEn": "It is deeply regrettable beyond words that safety inspections were neglected for many years.",
    "baseKo": "오랜 세월 안전 점검이 소홀히 이루어졌다는 사실은 참으로 유감을 금할 수 없다.",
    "variationGoalEn": "Using the structure 〜に堪えない from the model sentence, write your own parallel sentence for this situation: Write one formal public-statement sentence expressing deep regret (遺憾に堪えない) that the safety inspection was neglected (安全点検が怠られていた). (Use 遺憾に堪えない.)",
    "variationGoalKo": "기준 문장의 「〜に堪えない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 안전 점검이 소홀히 이루어졌다는 점(安全点検が怠られていた)에 대해 참으로 유감을 금할 수 없다는(遺憾に堪えない) 공식 성명 문장을 작성하세요. (遺憾に堪えない를 사용해 작성하세요.)",
    "modelAnswerJa": "安全点検が適切に行われていなかった事実は、誠に遺憾に堪えません。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses Emotion-N 遺憾 + に堪えない accurately",
      "Appropriate solemn official-statement register",
      "Grammatically exact nominalized subject"
    ],
    "rubricKo": [
      "감정 명사 遺憾 + に堪えない를 정확히 결합함",
      "엄중한 공식 성명 어조에 부합함",
      "주어 명사화가 정확함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u06-g356",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G356",
    "baseJa": "全国的に投票率が低下する中、二十代に至ってはついに三割を下回った。",
    "baseEn": "Amid a nationwide decline in voter turnout, among those in their twenties it finally fell below 30 percent.",
    "baseKo": "전국적으로 투표율이 하락하는 가운데, 20대에 이르러서는 마침내 30퍼센트를 밑돌았다.",
    "variationGoalEn": "Using the structure 〜に至っては from the model sentence, write your own parallel sentence for this situation: Write one formal report sentence stating that while voter turnout declined nationwide (全国的に投票率が低下した), among people in their twenties (二十代に至っては) it fell below 30 percent (三割を下回った). (Use 〜に至っては.)",
    "variationGoalKo": "기준 문장의 「〜に至っては」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 전국적으로 투표율이 하락한 가운데(全国的に投票率が低下した), 20대에 이르러서는(二十代に至っては) 30%를 밑돌았다는(三割を下回った) 보고서 문장을 작성하세요. (〜に至っては를 사용해 작성하세요.)",
    "modelAnswerJa": "全体的に投票率が落ち込み、特に二十代に至っては30%を下回る水準となった。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Establishes a general baseline trend first",
      "Spotlights extreme demographic outlier with 〜に至っては",
      "Formal journalistic/report register"
    ],
    "rubricKo": [
      "전반적 추세를 먼저 제시함",
      "극단 사례(20대)에 〜に至っては를 정확히 결합함",
      "격식 보도·보고서 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u06-g357",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G357",
    "baseJa": "その美術館には、日本国内はもとより欧米各地からも多くの鑑賞者が訪れている。",
    "baseEn": "Many visitors come to that art museum not only from within Japan, of course, but also from across Europe and North America.",
    "baseKo": "그 미술관에는 일본 국내는 물론이거니와 구미 각지에서도 많은 관람객이 찾아오고 있다.",
    "variationGoalEn": "Using the structure 〜はもとより from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that the museum attracts visitors not only from within Japan (日本国内) as a matter of course, but also from Europe and North America (欧米各地からも). (Use 〜はもとより.)",
    "variationGoalKo": "기준 문장의 「〜はもとより」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 그 박물관이 일본 국내(日本国内)는 물론이거니와 구미 각지에서도(欧米各地からも) 방문객을 끌어모으고 있다는 격식 문장을 작성하세요. (〜はもとより를 사용해 작성하세요.)",
    "modelAnswerJa": "当館には国内はもとより、欧米をはじめとする海外からも多数の来館者が訪れている。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches はもとより cleanly to noun 日本国内",
      "Correlates with からも in the expanded clause",
      "Formal cultural/institutional tone"
    ],
    "rubricKo": [
      "명사 日本国内 뒤에 はもとより를 정확히 결합함",
      "뒤절 からも와 자연스럽게 호응함",
      "품격 있는 문화·기관 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u07-g361",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G361",
    "baseJa": "十分な説明を欠いた突然の方針転換は、住民にとって到底受け入れがたいものである。",
    "baseEn": "A sudden policy reversal lacking adequate explanation is completely unacceptable for residents.",
    "baseKo": "충분한 설명이 결여된 갑작스러운 방침 전환은 주민 입장에서 도저히 받아들이기 어려운 것이다.",
    "variationGoalEn": "Using the structure 〜がたい from the model sentence, write your own parallel sentence for this situation: Write one formal sentence stating that the sudden reversal of policy without public explanation (説明なき方針転換) is unacceptable / hard to accept (受け入れがたい). (Use 受け入れがたい.)",
    "variationGoalKo": "기준 문장의 「〜がたい」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 충분한 설명 없는 갑작스러운 방침 전환(説明なき方針転換)은 도저히 받아들이기 어렵다는(受け入れがたい) 격식 문장을 작성하세요. (受け入れがたい를 사용해 작성하세요.)",
    "modelAnswerJa": "事前の説明なしに行われた方針転換は、到底受け入れがたい。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches がたい to cognitive/evaluative stem 受け入れ",
      "Effectively reinforced by 到底 (\"utterly\")",
      "Authoritative C1 formal register"
    ],
    "rubricKo": [
      "평가 동사 어간 受け入れ 뒤에 がたい를 정확히 결합함",
      "到底와 자연스럽게 호응함",
      "품격 있는 C1 격식 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u07-g362",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G362",
    "baseJa": "このドキュメンタリーは、観る者に記憶の意味を深く考えさせずにはおかない。",
    "baseEn": "This documentary cannot fail to make viewers reflect deeply on the meaning of memory.",
    "baseKo": "이 다큐멘터리는 관객으로 하여금 기억의 의미를 깊이 성찰하게 만들고야 만다.",
    "variationGoalEn": "Using the structure 〜ずにはおかない from the model sentence, write your own parallel sentence for this situation: Write one literary-review sentence stating that this documentary inevitably makes viewers reflect deeply (観る者に深く考えさせる) on the meaning of memory. (Use 〜ずにはおかない.)",
    "variationGoalKo": "기준 문장의 「〜ずにはおかない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 이 다큐멘터리가 관객들로 하여금 기억의 의미에 대해 깊이 성찰하게 만들고야 만다는(観る者に深く考えさせる) 평론 문장을 작성하세요. (〜ずにはおかない를 사용해 작성하세요.)",
    "modelAnswerJa": "本作は観る者の胸を打ち、記憶とは何かを問い直させずにはおかない。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses causative nai-stem 考えさせ + ずにはおかない",
      "Expresses inevitable intellectual/emotional impact",
      "Authentic C1 critical review register"
    ],
    "rubricKo": [
      "사역 ない형 어간 考えさせ + ずにはおかない를 정확히 결합함",
      "필연적 성찰 유발 의미를 살림",
      "품격 있는 C1 평론 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u08-g366",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G366",
    "baseJa": "国際会計基準に照らして、当社の情報開示手続きは適切であると判断された。",
    "baseEn": "Judged in light of international accounting standards, our company’s information disclosure procedure was deemed appropriate.",
    "baseKo": "국제회계기준에 비추어 당사의 정보 공시 절차는 적절하다고 판단되었다.",
    "variationGoalEn": "Using the structure 〜に照らして from the model sentence, write your own parallel sentence for this situation: Write one formal audit sentence stating that judged in light of international accounting standards (国際会計基準), the company’s disclosure procedure is appropriate (適切であると判断された). (Use 〜に照らして.)",
    "variationGoalKo": "기준 문장의 「〜に照らして」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 국제회계기준(国際会計基準)에 비추어 볼 때 당사의 공시 절차는 적절하다고 판단되었다는 감사 보고서 문장을 작성하세요. (〜に照らして를 사용해 작성하세요.)",
    "modelAnswerJa": "国際会計基準に照らし合わせて検証した結果、開示手続きは適正と判断された。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches に照らして to an authoritative benchmark (国際会計基準)",
      "Pairs with an explicit judgment predicate (判断された)",
      "Authentic formal audit register"
    ],
    "rubricKo": [
      "권위 있는 기준(国際会計基準)에 に照らして를 결합함",
      "판단 서술어(判断された)와 호응함",
      "공식 감사 보고서 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u08-g367",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G367",
    "baseJa": "三月三十一日をもって応募の受付を締め切り、選考結果は後日書面をもって通知いたします。",
    "baseEn": "Applications will close as of March 31, and selection results will be notified in writing at a later date.",
    "baseKo": "3월 31일을 끝으로 응모 접수를 마감하며, 심사 결과는 추후 서면으로써 통지하겠습니다.",
    "variationGoalEn": "Using the structure 〜をもって from the model sentence, write your own parallel sentence for this situation: Write one formal business notice stating that applications will close as of March 31 (三月三十一日をもって) and that results will be notified in writing (書面をもって). (Use 〜をもって for both official cutoff and formal means.)",
    "variationGoalKo": "기준 문장의 「〜をもって」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 3월 31일부로 접수를 마감하며(三月三十一日をもって), 심사 결과는 서면으로써(書面をもって) 통지한다는 공식 공고 문장을 작성하세요. (공식 마감 시점과 격식 수단 모두에 〜をもって를 사용해 작성하세요.)",
    "modelAnswerJa": "三月三十一日をもちまして受付を終了し、結果は書面をもってご連絡いたします。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜をもって accurately for an official deadline",
      "Uses 〜をもって accurately for formal written notification",
      "Consistent high-formal corporate notice register"
    ],
    "rubricKo": [
      "공식 마감일에 〜をもって를 정확히 사용함",
      "서면 통지 수단에 〜をもって를 정확히 사용함",
      "격식 공고문 어조가 일관됨"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u09-g371",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G371",
    "baseJa": "静まり返った冬の湖は、あたかも巨大な鏡であるかのように満天の星を映していた。",
    "baseEn": "The hushed winter lake reflected the star-filled sky as though it were a giant mirror.",
    "baseKo": "고요히 가라앉은 겨울 호수는 마치 거대한 거울인 것처럼 밤하늘 가득한 별을 비추고 있었다.",
    "variationGoalEn": "Using the structure 〜かのように from the model sentence, write your own parallel sentence for this situation: Write one literary descriptive sentence saying that the silent winter lake reflected the stars as if it were a giant mirror (巨大な鏡であるかのように). (Use まるで / あたかも and 〜かのように.)",
    "variationGoalKo": "기준 문장의 「〜かのように」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고요한 겨울 호수가 마치 거대한 거울인 것처럼(巨大な鏡であるかのように) 별빛을 비추고 있었다는 문학적 묘사 문장을 작성하세요. (まるで 또는 あたかも와 〜かのように를 호응시켜 작성하세요.)",
    "modelAnswerJa": "静かな冬の湖は、まるで巨大な鏡かのように星明かりを映し出していた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜かのように for a poetic counterfactual simile",
      "Pairs cleanly with あたかも / まるで",
      "Rich C1 descriptive register"
    ],
    "rubricKo": [
      "시적 반사실 비유에 〜かのように를 정확히 사용함",
      "あたかも/まるで와 자연스럽게 호응함",
      "풍부한 C1 문학 묘사 어조를 구사함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u09-g372",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G372",
    "baseJa": "日差しが柔らかくなり、風もすっかり春めいてきて、庭の梅の花がほころび始めている。",
    "baseEn": "The sunlight has softened, the wind has completely taken on a hint of spring, and the plum blossoms in the garden are beginning to open.",
    "baseKo": "햇살이 부드러워지고 바람에도 완연히 봄기운이 감돌아, 정원의 매화꽃이 망울을 터뜨리기 시작하고 있다.",
    "variationGoalEn": "Using the structure 〜めく from the model sentence, write your own parallel sentence for this situation: Write one evocative prose sentence describing how the warm wind has begun to feel like spring (春めいてきた) and plum blossoms are starting to open (梅の花がほころび始めている). (Use 春めいてきた (or 春めいた).)",
    "variationGoalKo": "기준 문장의 「〜めく」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 따스한 바람에 봄기운이 감돌기 시작해(春めいてきた) 매화꽃이 피어나기 시작하고 있다는 문학적 산문 한 문장을 작성하세요. (春めいてきた(또는 春めいた)를 사용해 작성하세요.)",
    "modelAnswerJa": "二月の終わりを迎え、陽気も次第に春めいてきた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Conjugates 春めく accurately as godan verb (春めいてきた)",
      "Captures subtle seasonal transition imagery",
      "Refined literary prose register"
    ],
    "rubricKo": [
      "春めく를 5단 동사로 정확히 활용함(春めいてきた)",
      "계절 전환의 은은한 분위기를 잘 살림",
      "품격 있는 문학 산문 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u10-g376",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G376",
    "baseJa": "この提案は発想としては斬新だとは言えなくもないが、実行コストが極めて非現実的である。",
    "baseEn": "While one cannot altogether deny that this proposal is innovative in concept, its implementation cost is extremely unrealistic.",
    "baseKo": "이 제안은 발상 면에서는 참신하다고 할 수 없지도 않으나, 실행 비용이 극히 비현실적이다.",
    "variationGoalEn": "Using the structure 〜とは言えなくもない from the model sentence, write your own parallel sentence for this situation: Write one C1 peer-review sentence cautiously conceding that the proposal is innovative in concept (発想としては斬新だ), yet pointing out that its implementation cost is unrealistic (実行コストが非現実的だ). (Use 〜とは言えなくもないが.)",
    "variationGoalKo": "기준 문장의 「〜とは言えなくもない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 제안이 발상 면에서는 참신하다고 할 수 없지도 않으나(発想としては斬新だ), 실행 비용이 비현실적이라는(実行コストが非現実的だ) C1 심사평 문장을 작성하세요. (〜とは言えなくもないが를 사용해 작성하세요.)",
    "modelAnswerJa": "発想自体は斬新だと言えないこともないが、予算面での実現性には大きな疑問が残る。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches とは言えなくもない cleanly after na-adj + だ",
      "Pivots with が to a decisive analytical critique",
      "Refined C1 academic peer-review voice"
    ],
    "rubricKo": [
      "な형용사+だ 뒤에 とは言えなくもない를 정확히 결합함",
      "역접 が로 결정적 비판에 연결함",
      "절제된 C1 학술 심사 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c11-u10-g377",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G377",
    "baseJa": "本調査の知見は一地域の分析に過ぎず、そのまま全国に一般化することはできない。",
    "baseEn": "The findings of this survey are merely an analysis of a single region and cannot be directly generalized nationwide.",
    "baseKo": "본 조사의 식견은 한 지역의 분석에 지나지 않으며, 그대로 전국에 일반화할 수는 없다.",
    "variationGoalEn": "Using the structure 〜に過ぎない from the model sentence, write your own parallel sentence for this situation: Write one academic limitation sentence stating that the findings of this survey are merely an analysis of a single region (一地域の分析に過ぎない) and cannot be generalized nationwide (全国に一般化することはできない). (Use 〜に過ぎず (or 〜に過ぎないため).)",
    "variationGoalKo": "기준 문장의 「〜に過ぎない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 본 조사의 결과는 한 지역의 분석에 지나지 않으며(一地域の分析に過ぎない), 전국으로 일반화할 수는 없다는 학술 논문 한계점 문장을 작성하세요. (〜に過ぎず 또는 〜に過ぎないため를 사용해 작성하세요.)",
    "modelAnswerJa": "今回の結果は一地域の事例分析に過ぎないため、全国的な一般化には慎重であるべきだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜に過ぎず cleanly to deflate scope",
      "Connects logically to generalizability limitation",
      "Authentic C1 academic limitations style"
    ],
    "rubricKo": [
      "범위 축소에 〜に過ぎず를 정확히 사용함",
      "일반화 불가라는 한계 결론과 논리적으로 호응함",
      "정통 C1 학술 논문 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u01-g381",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G381",
    "baseJa": "近年のサイバー攻撃の急増に鑑み、政府は重要インフラの防御体制を抜本的に強化する方針だ。",
    "baseEn": "In view of the rapid surge in cyberattacks in recent years, the government plans to fundamentally strengthen critical infrastructure defenses.",
    "baseKo": "최근 사이버 공격의 급증을 감안하여, 정부는 중요 인프라의 방어 체제를 근본적으로 강화할 방침이다.",
    "variationGoalEn": "Using the structure 〜に鑑み from the model sentence, write your own parallel sentence for this situation: Write one formal policy sentence stating that in light of the rapid rise in cyberattacks (サイバー攻撃の急増), the ministry will strengthen critical infrastructure defenses (重要インフラの防御体制を強化する). (Use 〜に鑑み (or 〜に鑑みて).)",
    "variationGoalKo": "기준 문장의 「〜に鑑み」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 사이버 공격 급증(サイバー攻撃の急増)을 감안하여(に鑑み) 정부 부처가 중요 인프라 방어 체제를 강화한다는(重要インフラの防御体制を強化する) 공식 정책 문장을 작성하세요. (〜に鑑み 또는 〜に鑑みて를 사용해 작성하세요.)",
    "modelAnswerJa": "サイバー攻撃の急増に鑑みて、関係省庁は重要インフラの防護体制を強化する。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches に鑑み to a weighty public-security reality",
      "Pairs with an authoritative institutional policy measure",
      "Correct reading かんがみ and C1.2 register"
    ],
    "rubricKo": [
      "중대한 공적 사안 뒤에 に鑑み를 정확히 결합함",
      "공식 정책 조치 서술어와 호응함",
      "정확한 읽기(かんがみ)와 C1.2 격식 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u01-g382",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G382",
    "baseJa": "高金利が長期的に継続することを前提とすれば、企業は資金繰り管理を最優先すべきである。",
    "baseEn": "Assuming that high interest rates continue over the long term, companies ought to give top priority to cash-flow management.",
    "baseKo": "고금리가 장기적으로 지속된다는 것을 전제로 한다면, 기업은 자금 흐름 관리를 최우선해야 한다.",
    "variationGoalEn": "Using the structure 〜を前提とすれば from the model sentence, write your own parallel sentence for this situation: Write one formal strategic sentence stating that assuming interest rates remain high (高金利が継続すること), companies must prioritize cash-flow management (資金繰り管理を最優先すべきである). (Use 〜ことを前提とすれば.)",
    "variationGoalKo": "기준 문장의 「〜を前提とすれば」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 고금리가 지속된다는 것을 전제로 한다면(高金利が継続すること) 기업은 자금 흐름 관리를 최우선해야 한다는(資金繰り管理を最優先すべきである) 전략 보고서 문장을 작성하세요. (〜ことを前提とすれば를 사용해 작성하세요.)",
    "modelAnswerJa": "高金利の継続を前提とすれば、企業は手元資金の管理を最優先課題とすべきだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Nominalizes clause with こと (or noun 継続) before を前提とすれば",
      "Follows with a logically derived strategic conclusion",
      "Authoritative C1 analytical prose"
    ],
    "rubricKo": [
      "こと(또는 명사 継続) + を前提とすれば를 정확히 결합함",
      "전제에서 논리적으로 도출된 전략 결론이 이어짐",
      "권위 있는 C1 분석 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u02-g385",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G385",
    "baseJa": "原材料費の高騰は深刻な人手不足と相まって、中小企業の収益を一段と圧迫している。",
    "baseEn": "Surging raw material costs, compounded by severe labor shortages, are squeezing the profits of small and medium-sized enterprises even harder.",
    "baseKo": "원자재 가격 급등은 심각한 인력난과 맞물려 중소기업의 수익을 한층 압박하고 있다.",
    "variationGoalEn": "Using the structure 〜と相まって from the model sentence, write your own parallel sentence for this situation: Write one formal economic-analysis sentence stating that rising raw material costs (原材料費の高騰) compounded with labor shortages (人手不足と相まって) are squeezing small businesses’ profits (中小企業の収益を圧迫している). (Use 〜と相まって.)",
    "variationGoalKo": "기준 문장의 「〜と相まって」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 원자재 가격 급등(原材料費の高騰)이 인력난과 맞물려(人手不足と相まって) 중소기업의 수익을 압박하고 있다는 경제 분석 문장을 작성하세요. (〜と相まって를 사용해 작성하세요.)",
    "modelAnswerJa": "原材料費の高騰と深刻な人手不足が相まって、中小企業の経営を圧迫している。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Links two interacting causal nouns cleanly with と相まって",
      "Main clause states the amplified outcome (一段と圧迫している)",
      "Authentic C1 economic-journalism tone"
    ],
    "rubricKo": [
      "상호작용하는 두 원인 명사를 と相まって로 정확히 결합함",
      "가중된 결과(一段と圧迫している)를 명료히 서술함",
      "전문 경제 기사 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u02-g386",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G386",
    "baseJa": "本学はデータ科学と倫理教育を軸に、文理融合型の新しいカリキュラムへと再編を進めている。",
    "baseEn": "Our university is advancing a reorganization into a new interdisciplinary curriculum anchored around data science and ethics education.",
    "baseKo": "본교는 데이터 과학과 윤리 교육을 축으로 문·이과 융합형 새 교육과정으로의 개편을 추진하고 있다.",
    "variationGoalEn": "Using the structure 〜を軸に from the model sentence, write your own parallel sentence for this situation: Write one formal strategic sentence stating that the university is reforming its curriculum around data science and ethics (データ科学と倫理教育を軸に) as its core axis. (Use 〜を軸に (or 〜を軸として).)",
    "variationGoalKo": "기준 문장의 「〜を軸に」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 대학이 데이터 과학과 윤리 교육을 중심축으로 삼아(データ科学と倫理教育を軸に) 교육과정을 개편하고 있다는 전략 보고 문장을 작성하세요. (〜を軸に 또는 〜を軸として를 사용해 작성하세요.)",
    "modelAnswerJa": "当大学はデータ科学と倫理教育を軸とした新カリキュラムへの刷新に取り組んでいる。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches を軸に(とした) cleanly to the strategic pillar",
      "Describes structural institutional reform",
      "Consistent C1.2 formal register"
    ],
    "rubricKo": [
      "전략적 핵심 기둥에 を軸に(とした)를 정확히 결합함",
      "기관 차원의 체계적 개편을 서술함",
      "C1.2 격식 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u03-g389",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G389",
    "baseJa": "この若手研究者が提示した学際的手法は、まさに国際的な注目に値する成果である。",
    "baseEn": "The interdisciplinary methodology presented by this young researcher is an achievement truly worthy of international attention.",
    "baseKo": "이 젊은 연구자가 제시한 학제적 방법론은 실로 국제적인 주목을 받을 만한 성과이다.",
    "variationGoalEn": "Using the structure 〜に値する (calibrated evaluation of worthiness) from the model sentence, write your own parallel sentence for this situation: Write one formal scholarly-review sentence stating that the young researcher’s cross-disciplinary methodology (若手研究者の学際的手法) is truly worthy of international attention (国際的な注目に値する). (Use 〜に値する.)",
    "variationGoalKo": "기준 문장의 「〜に値する (calibrated evaluation of worthiness)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 젊은 연구자의 학제적 방법론(若手研究者の学際的手法)이 실로 국제적 주목을 받을 만하다(国際的な注目に値する)는 학술 평론 문장을 작성하세요. (〜に値する를 사용해 작성하세요.)",
    "modelAnswerJa": "若手研究者によるこの学際的な研究手法は、国際的な注目と評価に値する。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches に値する cleanly to evaluative noun 注目",
      "Matches high scholarly review register",
      "Calibrated, dignified praise"
    ],
    "rubricKo": [
      "평가 명사 注目 뒤에 に値する를 정확히 결합함",
      "학술 평론 문체에 부합함",
      "품격 있고 절제된 찬사 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u03-g390",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G390",
    "baseJa": "合併により市場規模は大きく拡大するものの、短期的な業務の混乱は否めない。",
    "baseEn": "Although the merger will greatly expand market scale, short-term operational confusion is undeniable.",
    "baseKo": "합병으로 시장 규모는 크게 확대되지만, 단기적인 업무 혼란은 부인할 수 없다.",
    "variationGoalEn": "Using the structure 〜は否めない from the model sentence, write your own parallel sentence for this situation: Write one balanced formal evaluation stating that while the merger expands market reach (合併により市場規模は拡大するものの), some operational confusion in the short term is undeniable (短期的な業務の混乱は否めない). (Use 〜は否めない (or 〜ことは否めない).)",
    "variationGoalKo": "기준 문장의 「〜は否めない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 합병으로 시장 규모는 확대되지만(合併により市場規模は拡大するものの), 단기적인 업무 혼란은 부인할 수 없다(短期的な業務の混乱は否めない)는 균형 잡힌 평가 문장을 작성하세요. (〜は否めない 또는 〜ことは否めない를 사용해 작성하세요.)",
    "modelAnswerJa": "今回の合併には大きな成長余地がある一方、当面の現場混乱が避けられないことは否めない。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜は否めない to concede a realistic drawback",
      "Balances merit and limitation cleanly with ものの / 一方",
      "Authentic C1 executive-analysis register"
    ],
    "rubricKo": [
      "현실적 한계 시인에 〜は否めない를 정확히 사용함",
      "ものの/一方로 장단점을 균형 있게 배치함",
      "C1 경영 분석 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u04-g393",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G393",
    "baseJa": "長期的な観察データは、早期の二言語環境が認知的柔軟性を高めることを示唆している。",
    "baseEn": "Long-term observational data suggests that an early bilingual environment enhances cognitive flexibility.",
    "baseKo": "장기적인 관찰 데이터는 조기 이중언어 환경이 인지적 유연성을 높인다는 것을 시사하고 있다.",
    "variationGoalEn": "Using the structure 〜を示唆する from the model sentence, write your own parallel sentence for this situation: Write one formal research-summary sentence stating that long-term observational data suggests that early bilingual exposure enhances cognitive flexibility (早期の二言語環境が認知的柔軟性を高めること). (Use 〜ことを示唆している (or 〜ことが示唆された).)",
    "variationGoalKo": "기준 문장의 「〜を示唆する」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 장기 관찰 데이터가 조기 이중언어 환경이 인지적 유연성을 높인다는 점(早期の二言語環境が認知的柔軟性を高めること)을 시사하고 있다는 연구 요약 문장을 작성하세요. (〜ことを示唆している 또는 〜ことが示唆された를 사용해 작성하세요.)",
    "modelAnswerJa": "長期観察の結果、早期の二言語環境が認知的柔軟性の向上に寄与することが示唆された。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Nominalizes empirical implication with こと + を示唆している",
      "Maintains calibrated scientific epistemic caution",
      "Authentic C1 academic prose"
    ],
    "rubricKo": [
      "こと + を示唆している로 정확히 명사화함",
      "과장 없는 과학적 유보 어조를 지킴",
      "정통 C1 학술 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u04-g394",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G394",
    "baseJa": "従来の理論は西洋の歴史的事例に強く依拠しており、アジア圏との比較視点を取り入れる必要がある。",
    "baseEn": "Conventional theory relies heavily on Western historical cases, and it is necessary to incorporate comparative perspectives with Asia.",
    "baseKo": "기존 이론은 서구의 역사적 사례에 강하게 의거하고 있어, 아시아권과의 비교 관점을 도입할 필요가 있다.",
    "variationGoalEn": "Using the structure 〜に依拠する from the model sentence, write your own parallel sentence for this situation: Write one formal academic critique sentence stating that the traditional theory rests heavily on Western historical cases (西洋の歴史的事例に強く依拠している) and needs comparative Asian perspectives. (Use 〜に依拠している.)",
    "variationGoalKo": "기준 문장의 「〜に依拠する」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 기존 이론은 서구의 역사적 사례에 강하게 의거하고 있어(西洋の歴史的事例に強く依拠している) 아시아 비교 관점이 필요하다는 학술 비평 문장을 작성하세요. (〜に依拠している를 사용해 작성하세요.)",
    "modelAnswerJa": "既存の理論枠組みは欧米の事例に依拠しているため、非西洋地域からの再検証が求められる。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses exact particle に + 依拠して(おり)",
      "Applies to theoretical/scholarly grounding accurately",
      "Consistent C1.2 academic prose"
    ],
    "rubricKo": [
      "조사 に + 依拠して를 정확히 결합함",
      "이론적 토대 분석이라는 학술 영역에 부합함",
      "정통 C1.2 학술 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u05-g397",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G397",
    "baseJa": "同社はシンガポール支社の設立を皮切りに、東南アジア各国へ相次いで進出した。",
    "baseEn": "Starting with the establishment of its Singapore branch, the company expanded successively into countries across Southeast Asia.",
    "baseKo": "그 회사는 싱가포르 지사 설립을 시작으로 동남아시아 각국으로 잇따라 진출했다.",
    "variationGoalEn": "Using the structure 〜を皮切りに from the model sentence, write your own parallel sentence for this situation: Write one news-style sentence stating that starting with the opening of its Singapore branch (シンガポール支社の設立), the firm expanded sequentially across Southeast Asia (東南アジア各国へ相次いで進出した). (Use 〜を皮切りに.)",
    "variationGoalKo": "기준 문장의 「〜を皮切りに」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 싱가포르 지사 설립(シンガポール支社の設立)을 시작으로 그 기업이 동남아시아 각국으로 잇따라 진출했다는(東南アジア各国へ相次いで進出した) 보도 문장을 작성하세요. (〜を皮切りに를 사용해 작성하세요.)",
    "modelAnswerJa": "シンガポール拠点の開設を皮切りとして、同社は東南アジア各地へ事業を次々と拡大した。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches を皮切りに to an opening milestone noun",
      "Correlates with sequential cascade (相次いで / 次々と)",
      "Crisp journalistic C1 register"
    ],
    "rubricKo": [
      "시발점 명사에 を皮切りに를 정확히 결합함",
      "연쇄 전개 부사(相次いで/次々と)와 자연스럽게 호응함",
      "세련된 보도 문어 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u05-g398",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G398",
    "baseJa": "長期的な干ばつにより、この地域の農家は今年の収穫の一部断念を余儀なくされた。",
    "baseEn": "Due to the prolonged drought, farmers in this region were forced to abandon part of this year’s harvest.",
    "baseKo": "장기적인 가뭄으로 인해 이 지역 농가는 올해 수확의 일부 포기를 피할 수 없게 되었다.",
    "variationGoalEn": "Using the structure 〜を余儀なくされる from the model sentence, write your own parallel sentence for this situation: Write one formal news sentence stating that due to prolonged drought (長期的な干ばつにより), farmers in the region were forced to abandon part of their harvest (収穫の一部断念を余儀なくされた). (Use N + を余儀なくされた.)",
    "variationGoalKo": "기준 문장의 「〜を余儀なくされる」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 장기적인 가뭄으로 인해(長期的な干ばつにより) 해당 지역 농가들이 수확 일부 포기를 피할 수 없게 되었다는(収穫の一部断念を余儀なくされた) 보도 문장을 작성하세요. (명사 + を余儀なくされた를 사용해 작성하세요.)",
    "modelAnswerJa": "深刻な干ばつの影響で、地域の農家は作付け規模の縮小を余儀なくされた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches を余儀なくされた to an unwelcome noun phrase (一部断念 / 縮小)",
      "Cites clear external compulsion (干ばつにより)",
      "Authentic C1 news-reporting style"
    ],
    "rubricKo": [
      "원치 않는 조치 명사 뒤에 を余儀なくされた를 정확히 결합함",
      "외부 불가항력 원인(가뭄)을 명시함",
      "정통 C1 보도 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u06-g401",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G401",
    "baseJa": "透明な説明責任なくして、公的機関に対する市民の信頼は決して回復できない。",
    "baseEn": "Without transparent accountability, public trust in institutions can never be restored.",
    "baseKo": "투명한 설명 책임 없이는 공공 기관에 대한 시민의 신뢰는 결코 회복할 수 없다.",
    "variationGoalEn": "Using the structure 〜なくして〜ない from the model sentence, write your own parallel sentence for this situation: Write one powerful C1.2 speech sentence declaring that without transparent accountability (透明な説明責任なくして), public trust in institutions cannot be restored (公的機関への信頼は回復し得ない). (Use 〜なくして(は) + negative impossibility predicate.)",
    "variationGoalKo": "기준 문장의 「〜なくして〜ない」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 투명한 설명 책임 없이는(透明な説明責任なくして) 공공 기관에 대한 신뢰는 결코 회복될 수 없다는(回復し得ない / 回復できない) 힘 있는 C1.2 연설 문장을 작성하세요. (〜なくして(は)와 부정·불가능 서술어를 호응시켜 작성하세요.)",
    "modelAnswerJa": "透明性の高い説明責任なくしては、公的機関への信頼回復はあり得ない。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches なくして(は) directly to foundational noun 説明責任",
      "Correlates strictly with negative predicate (決して回復できない / あり得ない)",
      "Oratorical C1.2 gravitas"
    ],
    "rubricKo": [
      "핵심 전제 명사 説明責任 뒤에 なくして를 결합함",
      "부정 서술어와 정확히 호응함",
      "품격 있는 C1.2 연설 어조를 구현함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u06-g402",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G402",
    "baseJa": "意見が大きく異なるからこそ、互いへの敬意こそが民主主義を支える揺るぎない礎となる。",
    "baseEn": "Precisely because opinions differ greatly, mutual respect is the unshakeable cornerstone that sustains democracy.",
    "baseKo": "의견이 크게 다르기 때문에야말로 서로에 대한 경의야말로 민주주의를 지탱하는 흔들리지 않는 초석이 된다.",
    "variationGoalEn": "Using the structure 〜こそ from the model sentence, write your own parallel sentence for this situation: Write one inspiring C1.2 speech sentence emphasizing that precisely because opinions diverge sharply (意見が大きく異なるからこそ), mutual respect (互いへの敬意こそが) is the foundation of democracy. (Use both 〜からこそ and N + こそ(が).)",
    "variationGoalKo": "기준 문장의 「〜こそ」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 의견이 크게 다르기 때문에야말로(意見が大きく異なるからこそ) 서로에 대한 경의야말로(互いへの敬意こそが) 민주주의의 초석이라는 감동적인 C1.2 연설 문장을 작성하세요. (〜からこそ와 명사 + こそ(が)를 함께 사용해 작성하세요.)",
    "modelAnswerJa": "多様な意見がぶつかり合うからこそ、他者への敬意こそが不可欠なのだ。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses 〜からこそ accurately to highlight the deeper reason",
      "Uses N + こそが cleanly without particle collision",
      "Inspiring oratorical C1.2 cadence"
    ],
    "rubricKo": [
      "〜からこそ로 역설적 이유를 정확히 강조함",
      "명사 + こそが를 조사 오류 없이 결합함",
      "설득력 있는 C1.2 연설 리듬을 살림"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u07-g405",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G405",
    "baseJa": "古寺の庭に、楓の葉があたかも紅の雪が舞い落ちるかのごとく静かに散り敷いていた。",
    "baseEn": "In the courtyard of the ancient temple, maple leaves were silently scattering as though crimson snow were drifting down.",
    "baseKo": "고찰의 뜰에 단풍잎이 마치 붉은 눈이 흩날려 내리는 듯이 고요히 떨어져 깔리고 있었다.",
    "variationGoalEn": "Using the structure 〜かのごとく / 〜かのごとき (literary simile) from the model sentence, write your own parallel sentence for this situation: Write one literary prose sentence describing autumn leaves scattering across the temple courtyard as though a crimson snow were falling (紅の雪が舞い落ちるかのごとく). (Use あたかも and 〜かのごとく (or 〜かのごとき + N).)",
    "variationGoalKo": "기준 문장의 「〜かのごとく / 〜かのごとき (literary simile)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 사찰 뜰에 단풍잎이 마치 붉은 눈이 흩날려 떨어지는 듯이(紅の雪が舞い落ちるかのごとく) 흩어지고 있었다는 문학 묘사 문장을 작성하세요. (あたかも와 〜かのごとく(또는 〜かのごとき + 명사)를 사용해 작성하세요.)",
    "modelAnswerJa": "夕風に吹かれた紅葉が、あたかも紅の雪が舞うかのごとく境内を彩っていた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses adverbial 〜かのごとく accurately before a verb phrase",
      "Pairs with classical-flavored あたかも",
      "Evocative C1.2 literary register"
    ],
    "rubricKo": [
      "동사구 앞에 부사형 〜かのごとく를 정확히 결합함",
      "あたかも와 품격 있게 호응함",
      "고전미 있는 C1.2 문학 묘사 어조를 구사함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u07-g406",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G406",
    "baseJa": "路地裏の猫は声も立てず、一口分けてくれと言わんばかりの真剣な目つきで私のサンドイッチを見つめた。",
    "baseEn": "Without making a sound, the alley cat stared at my sandwich with an earnest look as if about to say, \"Share a bite with me.\"",
    "baseKo": "뒷골목 고양이는 소리도 내지 않고, 한 입 나눠 달라고 말하려는 듯한 진지한 눈빛으로 내 샌드위치를 바라보았다.",
    "variationGoalEn": "Using the structure 〜と言わんばかりに from the model sentence, write your own parallel sentence for this situation: Write one vivid narrative sentence showing a stray cat staring at your sandwich as if to say \"share a piece with me\" (一口分けてくれ), without meowing. (Use 〜と言わんばかりの + N (or 〜と言わんばかりに).)",
    "variationGoalKo": "기준 문장의 「〜と言わんばかりに」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 길고양이가 울지도 않고 마치 \"한 입만 나눠 달라\"(一口分けてくれ)고 말하려는 듯한 눈빛으로 내 샌드위치를 뚫어지게 쳐다보았다는 생생한 묘사 문장을 작성하세요. (〜と言わんばかりの + 명사 또는 〜と言わんばかりに를 사용해 작성하세요.)",
    "modelAnswerJa": "猫は無言のまま、少し分けてくれと言わんばかりにサンドイッチをじっと見つめていた。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses imperative/plain implied speech + と言わんばかりの + 目つき (or に + verb)",
      "Clearly non-verbal silent cue (声も立てず / 無言)",
      "Vivid literary C1.2 phrasing"
    ],
    "rubricKo": [
      "암시 발화 + と言わんばかりの+명사(또는 に+동사)를 정확히 사용함",
      "비언어적 침묵 묘사가 분명함",
      "생생한 C1.2 문학 표현을 구사함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u08-g409",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G409",
    "baseJa": "【同僚宛て】システムの更新が終わったよ。もう普通に使えるから確認してね。【顧客宛て】システム更新が完了いたしました。現在、通常通りサービスをご利用いただけます。",
    "baseEn": "[To a colleague] The system update is done! It works normally now, so check it out. [To customers] The system update has been completed. You may now use our services as usual.",
    "baseKo": "[동료에게] 시스템 업데이트 끝났어. 이제 평소대로 쓸 수 있으니까 확인해 봐. [고객에게] 시스템 업데이트가 완료되었습니다. 현재 정상적으로 서비스를 이용하실 수 있습니다.",
    "variationGoalEn": "Using the structure 常体・敬体・敬語切替 from the model sentence, write your own parallel sentence for this situation: Express the exact same core announcement—\"The system update is complete, and services are now available\"—in TWO completely consistent registers: (1) an internal casual Slack note to a close teammate (常体), and (2) an official public notice to external customers (敬語). (Ensure zero register leakage between the two versions.)",
    "variationGoalKo": "기준 문장의 「常体・敬体・敬語切替」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: \"시스템 업데이트가 완료되어 이제 서비스를 이용할 수 있다\"는 동일한 내용을 두 문체로 각각 일관되게 작성하세요: ① 친한 팀 동료에게 보내는 사내 반말 메모(常体), ② 외부 고객 대상 공식 공지(敬語). (두 문체 사이에 어휘나 어미가 섞이지 않도록 완전히 분리해 작성하세요.)",
    "modelAnswerJa": "【常体】アップデート完了したよ、もう使える！ 【敬語】システム更新が完了いたしましたので、通常通りご利用いただけます。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Version 1 uses natural peer plain style consistently",
      "Version 2 uses formal いたしました and honorific ご利用いただけます consistently",
      "Zero register bleeding across versions"
    ],
    "rubricKo": [
      "1번은 자연스러운 동료 간 보통체로 통일함",
      "2번은 いたしました·ご利用いただけます 등 공식 경어로 통일함",
      "두 문체 간 혼용 오류가 전혀 없음"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u08-g410",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G410",
    "baseJa": "先生、お食事にお誘いいただきありがとうございます。せっかくのお誘いなのですが、来週木曜日はあいにく締切が重なっておりまして、伺うことが難しそうです。もし差し支えなければ、再来週あたりに改めてお時間をいただけますでしょうか。",
    "baseEn": "Professor, thank you very much for inviting me to dinner. It is such a kind invitation, yet unfortunately next Thursday overlaps with a deadline, so it looks difficult for me to attend. If you do not mind, might we reschedule for sometime the week after next?",
    "baseKo": "교수님, 식사에 초대해 주셔서 감사합니다. 모처럼의 초대이신데 다음 주 목요일은 공교롭게도 마감이 겹쳐 찾아뵙기 어려울 것 같습니다. 괜찮으시다면 다다음 주쯤 다시 시간을 내어 주실 수 있으실까요?",
    "variationGoalEn": "Using the structure 場に応じた表現選択 from the model sentence, write your own parallel sentence for this situation: A respected former professor invites you to dinner next Thursday, but you have an immovable deadline. Decline warmly and respectfully while proposing an alternative week. (Balance gratitude, regretful refusal, and a warm alternative proposal suited to a respected mentor (avoid cold corporate boilerplate like いたしかねます).)",
    "variationGoalKo": "기준 문장의 「場に応じた表現選択」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 존경하는 은사님이 다음 주 목요일 저녁 식사에 초대하셨으나 피치 못할 마감이 겹쳤습니다. 감사와 아쉬움을 담아 정중히 사양하면서 다른 주를 제안하는 메시지를 작성하세요. (딱딱한 고객센터 거절(いたしかねます)을 피하고, 은사님께 어울리는 감사·사양·대안 제안의 따뜻한 정중 표현으로 작성하세요.)",
    "modelAnswerJa": "せっかくお誘いいただいたのに申し訳ございません。来週木曜日はあいにく外せない予定があり、もしよろしければ再来週にお目にかかれれば幸いです。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Expresses warm gratitude first before declining",
      "Uses soft, face-saving refusal (あいにく / 難しそうです) rather than cold いたしかねます",
      "Proposes an alternative gracefully with 差し支えなければ"
    ],
    "rubricKo": [
      "거절에 앞서 감사와 아쉬움을 먼저 표함",
      "사무적 いたしかねます 대신 따뜻한 완곡 사양을 사용함",
      "差し支えなければ로 대안을 공손히 제안함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u09-g413",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G413",
    "baseJa": "四十頁にわたる環境報告書の内容を要約すると、排出削減の加速と老朽化した送電網の刷新という二点に集約される。",
    "baseEn": "Summarizing the contents of the forty-page environmental report, it boils down to two points: accelerating emissions cuts and modernizing aging power grids.",
    "baseKo": "40쪽에 달하는 환경 보고서의 내용을 요약하면, 배출 감축 가속화와 노후 송전망 쇄신이라는 두 가지로 집약된다.",
    "variationGoalEn": "Using the structure 〜を要約すると from the model sentence, write your own parallel sentence for this situation: Write one formal briefing sentence summarizing a 40-page environmental report (四十頁にわたる環境報告書) into two core points: reducing emissions and modernizing aging grids (排出削減と老朽送電網の刷新の二点に集約される). (Use 〜を要約すると and 〜に集約される.)",
    "variationGoalKo": "기준 문장의 「〜を要約すると」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 40쪽짜리 환경 보고서(四十頁にわたる環境報告書)를 요약하면 배출 감축과 노후 송전망 쇄신의 두 가지로 집약된다는 브리핑 문장을 작성하세요. (〜を要約すると와 〜に集約される를 사용해 작성하세요.)",
    "modelAnswerJa": "環境報告書を要約すると、排出量の削減と老朽送電網の更新という二点が最重要課題となる。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Uses exact を要約すると with source document",
      "Distills neutrally into clear structured points (二点に集約される)",
      "Zero personal editorializing inside the summary frame"
    ],
    "rubricKo": [
      "원자료 뒤에 を要約すると를 정확히 사용함",
      "두 핵심 축으로 객관적·구조적으로 집약함",
      "주관적 편향 없이 충실한 요약 문체를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u09-g414",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G414",
    "baseJa": "先方からのメールは、納期を一部調整できれば契約を更新したいという趣旨でございました。",
    "baseEn": "The email from the other party was to the effect that they wish to renew the contract if the delivery schedule can be partially adjusted.",
    "baseKo": "상대방의 이메일은 납기를 일부 조정할 수 있다면 계약을 갱신하고 싶다는 취지였습니다.",
    "variationGoalEn": "Using the structure 〜という趣旨である from the model sentence, write your own parallel sentence for this situation: Write one formal mediation sentence reporting to your director that the partner firm’s email was to the effect that they are willing to renew the contract if the delivery schedule is adjusted (納期を調整できれば契約を更新したいという趣旨). (Use 〜という趣旨でした (or 〜という趣旨であった).)",
    "variationGoalKo": "기준 문장의 「〜という趣旨である」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 협력사 이메일은 납기를 조정할 수 있다면 계약을 갱신하고 싶다는 취지였다고(納期を調整できれば契約を更新したいという趣旨) 상사에게 보고하는 문장을 작성하세요. (〜という趣旨でした 또는 〜という趣旨であった를 사용해 작성하세요.)",
    "modelAnswerJa": "取引先からの連絡は、納期を調整できれば契約を更新したいという趣旨でした。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Attaches という趣旨 cleanly to plain clause 更新したい",
      "Conveys partner’s core intent objectively without verbatim quoting",
      "Polished formal business reporting register"
    ],
    "rubricKo": [
      "보통형 절 뒤에 という趣旨를 정확히 결합함",
      "상대의 핵심 의도를 객관적으로 매개 전달함",
      "단정한 비즈니스 보고 어조를 유지함"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u10-g417",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G417",
    "baseJa": "行政手続きのデジタル化をめぐっては、利便性が飛躍的に高まる一方で、高齢層を中心に情報格差が広がる懸念は否めない。こうした課題に対し、単なるシステム導入にとどまらず、誰もが利用しやすい支援体制の整備が急務である。今後は、対面相談とオンライン窓口の融合を軸に、包摂的な公共サービスの構築が求められる。",
    "baseEn": "Regarding the digitalization of administrative procedures, while convenience increases dramatically, concerns that the digital divide is widening—particularly among older residents—are undeniable. In response to these challenges, not stopping at mere system deployment, establishing support structures accessible to everyone is an urgent task. Going forward, anchored around integrating in-person consultation with online portals, the construction of inclusive public services is called for.",
    "baseKo": "행정 절차의 디지털화를 둘러싸고는 편의성이 비약적으로 높아지는 한편, 고령층을 중심으로 정보 격차가 확대될 우려는 부인할 수 없다. 이러한 과제에 대해 단순한 시스템 도입에 그치지 않고 누구나 이용하기 쉬운 지원 체계 정비가 시급하다. 향후에는 대면 상담과 온라인 창구의 융합을 축으로 포용적 공공 서비스 구축이 요구된다.",
    "variationGoalEn": "Using the structure 総合談話運用 from the model sentence, write your own parallel sentence for this situation: Write a cohesive 3-sentence C1.2 mini-essay on digital public services: (1) Frame the debate (〜をめぐって) and note a benefit + caveat (〜一方で / 〜は否めない); (2) Bridge with a cohesive demonstrative (こうした課題に対し); (3) Close with an authoritative policy imperative (〜を軸に / 〜が求められる). (Maintain 100% だ・である expository style and cohesive sentence transitions.)",
    "variationGoalKo": "기준 문장의 「総合談話運用」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 디지털 공공 서비스를 주제로 3문장 C1.2 미니 에세이를 작성하세요: ① 쟁점 제기(〜をめぐって)와 편익·한계(〜一方で / 〜は否めない), ② 지시어 결속 연결(こうした課題に対し), ③ 중심축과 정책 제언(〜を軸に / 〜が求められる). (だ・である 문어체를 100% 일관되게 유지하며 세 문장을 매끄럽게 연결하세요.)",
    "modelAnswerJa": "行政のデジタル化をめぐっては利便性が増す一方、情報格差の拡大は否めない。この課題に対し、誰もが取り残されない支援策を軸に制度設計を見直すことが求められる。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Executes problem framing, balanced caveat, cohesive bridge, and strategic resolution smoothly",
      "Maintains 100% consistent だ・である academic register",
      "Integrates multiple B2–C1 structures naturally without clutter"
    ],
    "rubricKo": [
      "문제 제기·한계 시인·결속 전환·전략 제언의 4요소를 완결함",
      "だ・である 문체를 100% 일관 유지함",
      "고급 문형들이 군더더기 없이 유기적으로 어우러짐"
    ],
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "var31-c12-u10-g418",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G418",
    "baseJa": "ご要望の追加機能につきましては、実装にあたり公開日程が一週間ほど後ろ倒しになる恐れがございます。開発部門とも詳細を精査いたしたく存じますので、優先順位について改めてご相談のお時間を頂戴できますでしょうか。",
    "baseEn": "Regarding the additional feature you requested, there is a risk that implementing it could push back the release schedule by about one week. As we would like to examine the details carefully with our development division, might we have some time to consult with you again regarding priorities?",
    "baseKo": "요청하신 추가 기능에 관해서는 구현 과정에서 공개 일정이 일주일가량 미루어질 우려가 있습니다. 개발 부서와도 세부 사항을 면밀히 검토하고자 하오니, 우선순위에 대해 다시 협의할 시간을 내어 주실 수 있으시겠습니까?",
    "variationGoalEn": "Using the structure 文脈依存の総合談話運用 (perspective × modality × keigo integration) from the model sentence, write your own parallel sentence for this situation: You are mediating between your own engineering team (uchi) and an external client (soto). The client’s requested custom feature may delay the launch by one week. Write a 2-sentence response that coordinates uchi-soto perspective, hedged epistemic modality (〜恐れがございます / 見込みでございます), and refined keigo. (Avoid blaming your own team; hedge the delay estimate professionally; offer a courteous next step.)",
    "variationGoalKo": "기준 문장의 「文脈依存の総合談話運用 (perspective × modality × keigo integration)」 구조를 응용해 다음 상황에 맞는 새로운 문장을 작성하세요: 자사 개발팀(우치)과 외부 고객(소토) 사이를 조율하고 있습니다. 고객이 요청한 맞춤형 기능을 넣으면 출시가 1주일 지연될 우려가 있습니다. 우치·소토 시점, 신중한 유보 양태(〜恐れがございます / 見込みでございます), 격식 경어를 모두 조율한 2문장을 작성하세요. (자사 팀 탓을 하지 않고, 지연 가능성을 전문적 유보 양태로 알린 뒤 정중한 협의 제안을 덧붙이세요.)",
    "modelAnswerJa": "追加機能の実装に伴い、公開が一週間ほど遅れる可能性がございます。社内で再検討の上、改めてご相談させていただけますでしょうか。",
    "acceptableAlternatives": [],
    "rubricEn": [
      "Maintains uchi-soto cleanly (開発部門 / 社内 treated as uchi without honorifics)",
      "Uses calibrated hedged modality (〜恐れがございます / 可能性がございます)",
      "Sustains accurate high-formal keigo throughout"
    ],
    "rubricKo": [
      "자사 개발 부서를 우치로 정확히 처리함",
      "단정 대신 전문적 유보 양태(恐れがございます/可能性)를 사용함",
      "전 문장에 걸쳐 고격식 경어 방향이 일관됨"
    ],
    "provenance": "bunsho_31_supplementary"
  }
];
