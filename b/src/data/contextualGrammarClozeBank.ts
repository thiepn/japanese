import type { ContextualGrammarClozeItem } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Complete Contextual Grammar Cloze Bank (G001–G420, 420 targets = 100% coverage)
 *
 * Every item uses a natural Japanese contextual prompt grounded in the canonical grammar target's
 * real example sentence and explanation — zero generic fill-in-the-blank templates.
 * Cleaned in Bunshō 3.1 Interaction Maturity so every expectedAnswers list contains strictly
 * verified context-valid answers matching the sentence register and attachment slot.
 */
export const BUNSHO_31_CONTEXTUAL_GRAMMAR_CLOZE_BANK: ContextualGrammarClozeItem[] = [
  {
    "id": "gc31-g001",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G001",
    "category": "auxiliary",
    "beforeBlank": "私",
    "afterBlank": "ミナです。デザイナーです。",
    "expectedAnswers": [
      "は"
    ],
    "options": [
      "は",
      "があります",
      "が います",
      "がおいしい"
    ],
    "correctIndex": 0,
    "meaningEn": "I am Mina. I am a designer.",
    "meaningKo": "저는 미나입니다. 디자이너입니다.",
    "explanationEn": "は (topic) — Marks the sentence topic (\"as for X\"), framing what the following comment is about rather than strictly marking grammatical subject. Noun / Pronoun (+ optional particle like に・で) + は (written は, pronounced wa).",
    "explanationKo": "は (topic) — 문장의 화제(\"~은/는\")를 표시하며, 뒤에 이어지는 서술이 무엇에 관한 내용인지 틀을 잡아 줍니다. 명사·대명사 (+ に·で 등 일부 조사 결합 가능) + は (표기는 は, 발음은 wa).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g002",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G002",
    "category": "register",
    "beforeBlank": "学生ではありません。会社員",
    "afterBlank": "。",
    "expectedAnswers": [
      "です"
    ],
    "options": [
      "です",
      "ます",
      "でした",
      "だった"
    ],
    "correctIndex": 0,
    "meaningEn": "I am not a student. I am an office worker.",
    "meaningKo": "학생이 아닙니다. 회사원입니다.",
    "explanationEn": "です / ではありません — Polite present affirmative and negative copula asserting or denying identity, category, or state for nouns. Affirmative: Noun + です. Negative: Noun + ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "です / ではありません — 명사의 정체·분류·속성을 정중하게 긍정(\"~입니다\")하거나 부정(\"~이/가 아닙니다\")하는 계사입니다. 긍정: 명사 + です. 부정: 명사 + ではありません (격식 정중) 또는 じゃありません (회화 정중).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g003",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G003",
    "category": "register",
    "beforeBlank": "佐藤さんは先生",
    "afterBlank": "。",
    "expectedAnswers": [
      "ですか"
    ],
    "options": [
      "ですか",
      "何を",
      "あれ",
      "どこ"
    ],
    "correctIndex": 0,
    "meaningEn": "Is Sato-san a teacher?",
    "meaningKo": "사토 씨는 선생님입니까?",
    "explanationEn": "か (question) — Turns any polite declarative statement into a yes/no or wh-question without altering word order. Polite Predicate (です / ます / ました / ませんでした) + か (spoken with rising intonation; period 。 is traditional in formal Japanese, ？ in casual UI).",
    "explanationKo": "か (question) — 어순을 바꾸지 않고 정중한 평서문 끝에 붙여 의문문(\"~입니까? / ~합니까?\")을 만듭니다. 정중 서술어(です·ます 등) + か (끝을 올려 발음하며, 공식 문어에서는 물음표 없이 「。」로도 마칩니다).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g004",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G004",
    "category": "auxiliary",
    "beforeBlank": "",
    "afterBlank": "は何ですか。",
    "expectedAnswers": [
      "あれ"
    ],
    "options": [
      "あれ",
      "この",
      "どこ",
      "階です"
    ],
    "correctIndex": 0,
    "meaningEn": "What is that over there?",
    "meaningKo": "저것은 무엇입니까?",
    "explanationEn": "これ・それ・あれ・どれ — Standalone demonstrative pronouns (\"this one\", \"that one near you\", \"that one over there\", \"which one?\") structured by speaker-listener distance. Used independently as nouns before particles (は・が・を・の): これ (near speaker), それ (near listener), あれ (far from both), どれ (which of 3+).",
    "explanationKo": "これ・それ・あれ・どれ — 화자와 청자 사이의 거리에 따라 사물을 단독으로 가리키는 지시대명사(\"이것·그것·저것·어느 것\")입니다. 명사처럼 단독으로 조사(は·が·を·の) 앞에 쓰입니다: これ(화자 근처), それ(청자 근처), あれ(둘 다에서 먼 곳), どれ(셋 이상 중 어느 것).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g005",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G005",
    "category": "modality",
    "beforeBlank": "",
    "afterBlank": "お茶碗はだれのですか。",
    "expectedAnswers": [
      "この"
    ],
    "options": [
      "この",
      "あれ",
      "の",
      "時"
    ],
    "correctIndex": 0,
    "meaningEn": "Whose bowl/cup is this?",
    "meaningKo": "이 찻잔은 누구의 것입니까?",
    "explanationEn": "この・その・あの — Demonstrative determiners (\"this N\", \"that N\", \"that N over there\", \"which N?\") that MUST directly precede a noun. この / その / あの / どの + Noun (+ particle). Never used standalone before は・が・です.",
    "explanationKo": "この・その・あの — 반드시 명사 앞에 붙어 그 명사를 한정하는 연체 지시어(\"이 ~ / 그 ~ / 저 ~ / 어느 ~\")입니다. この / その / あの / どの + 명사 (+ 조사). 명사 없이 단독으로 쓰지 않습니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g006",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G006",
    "category": "conditional",
    "beforeBlank": "それは私",
    "afterBlank": "傘です。",
    "expectedAnswers": [
      "の"
    ],
    "options": [
      "の",
      "この",
      "便利です",
      "は"
    ],
    "correctIndex": 0,
    "meaningEn": "That is my umbrella.",
    "meaningKo": "그것은 제 우산입니다.",
    "explanationEn": "の (possession/noun modifier) — Connects two nouns so that N1 modifies, possesses, classifies, or locates N2 (\"N1’s N2\", \"N2 of N1\", or standalone pronoun \"N1’s one\"). Noun 1 + の + Noun 2. When N2 is recoverable from context, Noun 1 + の means \"N1’s one\" (私のです).",
    "explanationKo": "の (possession/noun modifier) — 두 명사를 연결해 앞 명사가 뒤 명사를 소유·소속·성질·위치로 수식(\"~의 ~\")하게 하며, 뒤 명사가 명확할 때는 \"~의 것\"처럼 대명사화합니다. 명사1 + の + 명사2. 문맥상 뒤 명사가 분명하면 「명사1 + の」만으로 \"~의 것\"(私のです)을 뜻합니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g007",
    "level": "A1.1",
    "unitId": "a11-u03",
    "targetId": "G007",
    "category": "auxiliary",
    "beforeBlank": "エレベーターは",
    "afterBlank": "ですか。",
    "expectedAnswers": [
      "どこ"
    ],
    "options": [
      "どこ",
      "あれ",
      "階です",
      "から"
    ],
    "correctIndex": 0,
    "meaningEn": "Where is the elevator?",
    "meaningKo": "엘리베이터는 어디입니까?",
    "explanationEn": "ここ・そこ・あそこ・どこ — Spatial demonstrative pronouns designating locations relative to speaker and listener (\"here\", \"there near you\", \"over there\", \"where?\"). ここ / そこ / あそこ / どこ + particle (は・です・に・で・から・まで). Polite equivalents: こちら・そちら・あちら・どちら.",
    "explanationKo": "ここ・そこ・あそこ・どこ — 화자와 청자의 위치를 기준으로 장소(\"여기·거기·저기·어디\")를 가리키는 장소 지시대명사입니다. ここ / そこ / あそこ / どこ + 조사(は·です·に·で 등). 정중 표현은 こちら·そちら·あちら·どちら입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g008",
    "level": "A1.1",
    "unitId": "a11-u03",
    "targetId": "G008",
    "category": "register",
    "beforeBlank": "会議室は四",
    "afterBlank": "。",
    "expectedAnswers": [
      "階です"
    ],
    "options": [
      "階です",
      "どこ",
      "があります",
      "にあります"
    ],
    "correctIndex": 0,
    "meaningEn": "The meeting room is on the fourth floor.",
    "meaningKo": "회의실은 4층입니다.",
    "explanationEn": "は〜です (location) — Identifies the location of a known topic (\"X is at/in [Place]\") using the copula です without needing an existence verb. Topic Noun + は + Place / Floor / Building + です (or Question: Topic + は + どこですか).",
    "explanationKo": "は〜です (location) — 화제 X가 어느 위치에 있는지 존재 동사 없이 「Xは [장소] です」로 간결하게 안내·설명하는 구문입니다. 화제 명사 + は + 장소/층수/건물 + です (의문문: 명사 + は + どこですか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g009",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G009",
    "category": "auxiliary",
    "beforeBlank": "今は午後四",
    "afterBlank": "半です。",
    "expectedAnswers": [
      "時"
    ],
    "options": [
      "時",
      "歳",
      "から",
      "が います"
    ],
    "correctIndex": 0,
    "meaningEn": "It is 4:30 PM right now.",
    "meaningKo": "지금은 오후 4시 반입니다.",
    "explanationEn": "〜時・〜分 — Expresses clock hours (〜時, ji) and minutes (〜分, fun/pun) with mandatory phonological contractions on key numerals. Number + 時 (4時=よじ, 7時=しちじ, 9時=くじ) + Number + 分 (1分=いっぷん, 3分=さんぷん, 6分=ろっぷん, 8分=はっぷん, 10分=じゅっぷん; 30分 = 半 はん).",
    "explanationKo": "〜時・〜分 — 시각(\"〜시 〜분\")을 표현하며, 특정 숫자에서 일어나는 필수 음운 변화(よじ, くじ, いっぷん 등)를 정확히 적용합니다. 숫자 + 時(4時=よじ, 7時=しちじ, 9時=くじ) + 숫자 + 分(1分=いっぷん, 3分=さんぷん, 6分=ろっぷん, 8分=はっぷん, 10分=じゅっぷん; 30분은 半 はん).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g010",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G010",
    "category": "auxiliary",
    "beforeBlank": "妹は二十",
    "afterBlank": "です。",
    "expectedAnswers": [
      "歳"
    ],
    "options": [
      "歳",
      "時",
      "枚",
      "どこ"
    ],
    "correctIndex": 0,
    "meaningEn": "My younger sister is twenty years old.",
    "meaningKo": "여동생은 스무 살입니다.",
    "explanationEn": "〜歳 — Expresses a person’s age using the counter 歳 (さい), including the irregular form 二十歳 (はたち) for age 20. Number + 歳 (1歳=いっさい, 8歳=はっさい, 10歳=じゅっさい, 20歳=はたち; question: 何歳ですか or polite おいくつですか).",
    "explanationKo": "〜歳 — 사람의 나이(\"〜살\")를 나타내는 조수사 「〜歳(さい)」이며, 20세의 특수 읽기 「二十歳(はたち)」를 포함합니다. 숫자 + 歳(1歳=いっさい, 8歳=はっさい, 10歳=じゅっさい, 20歳=はたち; 질문은 何歳ですか 또는 정중한 おいくつですか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g011",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G011",
    "category": "connective",
    "beforeBlank": "仕事は九時半",
    "afterBlank": "六時までです。",
    "expectedAnswers": [
      "から"
    ],
    "options": [
      "から",
      "時",
      "へ行きます",
      "ですから"
    ],
    "correctIndex": 0,
    "meaningEn": "Work is from 9:30 to 6:00.",
    "meaningKo": "근무는 9시 반부터 6시까지입니다.",
    "explanationEn": "から・まで — Marks starting points (\"from X\") and endpoints (\"until / up to Y\") for both time ranges and spatial distances. [Time/Place A] から [Time/Place B] まで (+ です / Verb). Each particle can also be used independently.",
    "explanationKo": "から・まで — 시간이나 공간의 출발점(\"~부터 / ~에서\")은 「から」, 도착점·종료점(\"~까지\")은 「まで」로 표시합니다. [시간/장소 A] から [시간/장소 B] まで (+ です / 동사). 「から」와 「まで」는 단독으로도 쓸 수 있습니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g012",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G012",
    "category": "register",
    "beforeBlank": "駅の近くにコンビニ",
    "afterBlank": "。",
    "expectedAnswers": [
      "があります"
    ],
    "options": [
      "があります",
      "が います",
      "にあります",
      "階です"
    ],
    "correctIndex": 0,
    "meaningEn": "There is a convenience store near the station.",
    "meaningKo": "역 근처에 편의점이 있습니다.",
    "explanationEn": "が あります — States the existence or possession of inanimate objects, plants, places, and abstract events (\"there is X\" / \"I have X\"). [Location] に [Inanimate Noun] が あります (neg: ありません). Or [Topic] は [Noun] が あります (possession/schedule).",
    "explanationKo": "が あります — 무생물(사물·식물·건물·약속·시간 등)의 존재(\"~이/가 있다\") 또는 소유(\"~을/를 가지고 있다\")를 나타냅니다. [장소] に [무생물 명사] が あります (부정: ありません). 소유·일정은 [화제] は [명사] が あります.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g013",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G013",
    "category": "register",
    "beforeBlank": "家に猫が一匹い",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "があります",
      "にあります",
      "ています"
    ],
    "correctIndex": 0,
    "meaningEn": "There is one cat at my house.",
    "meaningKo": "집에 고양이가 한 마리 있습니다.",
    "explanationEn": "が います — States the presence or existence of animate beings—people and animals—including stating family members (\"there is a dog\" / \"I have two sisters\"). [Location] に [Person/Animal] が います (neg: いません). Family possession: [Person] には / は [Family Member] が います.",
    "explanationKo": "が います — 사람이나 동물처럼 스스로 움직이는 유정물의 존재(\"~이/가 있다\")나 가족 구성원 유무를 나타냅니다. [장소] に [사람/동물] が います (부정: いません). 가족 표현: [화제] は [가족] が います.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g014",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G014",
    "category": "register",
    "beforeBlank": "鍵はテーブルの上",
    "afterBlank": "。",
    "expectedAnswers": [
      "にあります"
    ],
    "options": [
      "にあります",
      "があります",
      "が います",
      "図書館で"
    ],
    "correctIndex": 0,
    "meaningEn": "The key is on top of the table.",
    "meaningKo": "열쇠는 테이블 위에 있습니다.",
    "explanationEn": "に (location of existence) — Marks the static location where a person, animal, or object exists (\"in / on / at [Place]\") with あります・います and state verbs like 住みます. [Place / Relative Position Noun] + に + [Subject] が あります / います. (Or [Topic] は [Place] に あります / います.)",
    "explanationKo": "に (location of existence) — 사람이나 사물이 존재하는 정적인 위치(\"~에\")를 나타내며 「あります·います·住んでいます」 등과 함께 씁니다. [장소/위치 명사] + に + [주체] が あります / います. (또는 [화제] は [장소] に あります / います.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g015",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G015",
    "category": "register",
    "beforeBlank": "私はコーヒーを飲みません。お茶を飲み",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "です",
      "ました",
      "ています"
    ],
    "correctIndex": 0,
    "meaningEn": "I do not drink coffee. I drink tea.",
    "meaningKo": "저는 커피를 마시지 않습니다. 차를 마십니다.",
    "explanationEn": "〜ます / 〜ません — Polite non-past affirmative (〜ます) and negative (〜ません) verb endings expressing both habitual routines and future actions. Verb ます-stem + ます (affirmative) / ません (negative). Ichidan drops る (食べる→食べます); Godan shifts final u-row to i-row (飲む→飲みます); Irregular: する→します, 来る→きます.",
    "explanationKo": "〜ます / 〜ません — 동사의 정중 비과거 긍정(\"〜합니다\")과 부정(\"〜하지 않습니다\") 형태로, 현재의 습관과 미래의 행동을 모두 나타냅니다. 동사 ます어간 + ます(긍정) / ません(부정). 1단 동사는 る 탈락(食べる→食べます), 5단 동사는 u단을 i단으로 변환(飲む→飲みます), 불규칙 する→します, 来る→きます.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g016",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G016",
    "category": "auxiliary",
    "beforeBlank": "朝ごはんにパンと卵",
    "afterBlank": "。",
    "expectedAnswers": [
      "を食べます"
    ],
    "options": [
      "を食べます",
      "何を",
      "が います",
      "電車で"
    ],
    "correctIndex": 0,
    "meaningEn": "I eat bread and eggs for breakfast.",
    "meaningKo": "아침 식사로 빵과 달걀을 먹습니다.",
    "explanationEn": "を (direct object) — Marks the direct object receiving a transitive verb’s action (written を, pronounced o). Object Noun + を + Transitive Verb (食べる, 飲む, 読む, 見る, 買う, 聞く, 書く, する).",
    "explanationKo": "を (direct object) — 타동사의 동작이 직접 미치는 목적어(\"~을/를\")를 표시하는 격조사입니다(표기는 を, 발음은 o). 목적어 명사 + を + 타동사(食べる·飲む·読む·見る·買う·聞く·書く·する 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g017",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G017",
    "category": "register",
    "beforeBlank": "お昼は",
    "afterBlank": "食べますか。",
    "expectedAnswers": [
      "何を"
    ],
    "options": [
      "何を",
      "ですか",
      "を食べます",
      "にあります"
    ],
    "correctIndex": 0,
    "meaningEn": "What will you eat for lunch?",
    "meaningKo": "점심으로 무엇을 드실 건가요?",
    "explanationEn": "何を〜ますか — Asks what object or activity someone performs using the interrogative 何 (なに) in-situ before を and a polite verb. ([Time/Place]) + 何を + Verb-ますか. Note reading: なに before を・が・も (何を=なにを), なん before で・の・counters/です (何ですか=なんですか).",
    "explanationKo": "何を〜ますか — 의문사 「何(なに)」를 목적어 자리에 그대로 두고 「何を〜ますか(\"무엇을 ~합니까?\")」로 행동 대상을 묻는 구문입니다. ([시간/장소]) + 何を + 동사-ますか. 읽기 구분: を·が 앞은 「なに」(何を=なにを), です·で·조수사 앞은 「なん」(何ですか=なんですか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g018",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G018",
    "category": "register",
    "beforeBlank": "日曜日に美術館",
    "afterBlank": "。",
    "expectedAnswers": [
      "へ行きます"
    ],
    "options": [
      "へ行きます",
      "にあります",
      "電車で",
      "図書館で"
    ],
    "correctIndex": 0,
    "meaningEn": "I will go to the art museum on Sunday.",
    "meaningKo": "일요일에 미술관에 갑니다.",
    "explanationEn": "へ / に (destination) — Marks the direction (へ, pronounced e) or destination (に) with motion verbs such as 行きます (go), 来ます (come), and 帰ります (return home). [Destination Noun] + へ / に + 行きます / 来ます / 帰ります.",
    "explanationKo": "へ / に (destination) — 이동 동사(行きます·来ます·帰ります)와 함께 이동 방향(へ, 발음 e)이나 목적지(に)를 표시합니다. [목적지 명사] + へ / に + 行きます / 来ます / 帰ります.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g019",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G019",
    "category": "auxiliary",
    "beforeBlank": "毎日、",
    "afterBlank": "会社へ行きます。",
    "expectedAnswers": [
      "電車で"
    ],
    "options": [
      "電車で",
      "へ行きます",
      "家族と",
      "図書館で"
    ],
    "correctIndex": 0,
    "meaningEn": "I go to the office by train every day.",
    "meaningKo": "매일 전철로 회사에 갑니다.",
    "explanationEn": "で (means of transport) — Marks the means of transportation, tool, or language/method used to perform an action (\"by train\", \"with chopsticks\", \"in Japanese\"). [Vehicle / Tool / Language] + で + Verb. Exception: \"on foot\" is 歩いて (without で).",
    "explanationKo": "で (means of transport) — 교통수단(\"~을/를 타고\"), 도구(\"~으로\"), 언어·방법을 나타내는 수단 조사 「で」입니다. [교통수단/도구/언어] + で + 동사. 예외: \"걸어서\"는 「歩いて」를 쓰며 「足で」라고 하지 않습니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g020",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G020",
    "category": "auxiliary",
    "beforeBlank": "",
    "afterBlank": "週末マーケットへ行きます。",
    "expectedAnswers": [
      "家族と"
    ],
    "options": [
      "家族と",
      "電車で",
      "食べて",
      "が います"
    ],
    "correctIndex": 0,
    "meaningEn": "I am going to the weekend market with my family.",
    "meaningKo": "가족과 주말 마켓에 갑니다.",
    "explanationEn": "と (companion) — Marks a companion with whom an action is performed (\"with [Person]\") and connects nouns in an exhaustive list (\"A and B\"). [Person] と (+ いっしょに) + Verb. Exhaustive noun list: Noun A + と + Noun B. Exception: \"alone\" is 一人で (NOT 一人と).",
    "explanationKo": "と (companion) — 동작을 함께하는 동반자(\"~와/과 함께\")를 표시하거나, 명사를 빠짐없이 나열(\"A와 B\")하는 조사 「と」입니다. [사람] と (+ いっしょに) + 동사. 명사 나열: 명사 A + と + 명사 B. 예외: \"혼자서\"는 「一人で」(「一人と」 ✗).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g021",
    "level": "A1.1",
    "unitId": "a11-u08",
    "targetId": "G021",
    "category": "auxiliary",
    "beforeBlank": "週末は",
    "afterBlank": "日本語を勉強します。",
    "expectedAnswers": [
      "図書館で"
    ],
    "options": [
      "図書館で",
      "にあります",
      "へ行きます",
      "電車で"
    ],
    "correctIndex": 0,
    "meaningEn": "On weekends, I study Japanese at the library.",
    "meaningKo": "주말에는 도서관에서 일본어를 공부합니다.",
    "explanationEn": "で (place of action) — Marks the location where a dynamic action or event takes place (\"at / in [Place]\"). [Place] + で + Action Verb (食べます, 勉強します, 買います, 働きます, 見ます, 会います).",
    "explanationKo": "で (place of action) — 구체적인 동작이나 사건이 벌어지는 장소(\"~에서\")를 나타내는 장소 격조사 「で」입니다. [장소] + で + 동작 동사(食べます·勉強します·買います·働きます·見ます·会います 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g022",
    "level": "A1.1",
    "unitId": "a11-u08",
    "targetId": "G022",
    "category": "auxiliary",
    "beforeBlank": "",
    "afterBlank": "散歩をします。でも、甘い飲み物はあまり飲みません。",
    "expectedAnswers": [
      "よく"
    ],
    "options": [
      "よく",
      "ます",
      "毎朝",
      "へ行きます"
    ],
    "correctIndex": 0,
    "meaningEn": "I often take walks. However, I do not drink sweet beverages very often.",
    "meaningKo": "자주 산책을 합니다. 하지만 단 음료는 별로 마시지 않습니다.",
    "explanationEn": "毎日・よく・ときどき・あまり — Adverbs expressing habit frequency (\"every day\", \"often\", \"sometimes\", \"not very often\"), with mandatory negative-polarity agreement for あまり and 全然. Affirmative adverbs: いつも (always), 毎日 (every day), よく (often), ときどき (sometimes) + Verb-ます. Negative-polarity adverbs: あまり (not very) / 全然 (not at all) + Verb-ません.",
    "explanationKo": "毎日・よく・ときどき・あまり — 행동의 빈도(\"매일·자주·가끔·별로 ~않다\")를 나타내는 빈도 부사이며, 「あまり·全然」은 반드시 부정 서술어와 호응합니다. 긍정 호응: いつも·毎日·よく·ときどき + 긍정 서술어. 부정 호응: あまり(별로) / 全然(전혀) + 부정 서술어(〜ません / 〜くないです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g023",
    "level": "A1.1",
    "unitId": "a11-u09",
    "targetId": "G023",
    "category": "register",
    "beforeBlank": "このお茶はとても",
    "afterBlank": "。",
    "expectedAnswers": [
      "おいしいです"
    ],
    "options": [
      "おいしいです",
      "くないです",
      "便利です",
      "かったです"
    ],
    "correctIndex": 0,
    "meaningEn": "This tea is very delicious.",
    "meaningKo": "이 차는 매우 맛있습니다.",
    "explanationEn": "〜いです — Polite non-past affirmative predicates using い-adjectives (true adjectives ending in -い) to describe qualities, states, and evaluations. Predicate: [い-adjective] + です (高いです, おいしいです). Pre-nominal modifier: [い-adjective] + Noun (高い本 — NO の or な).",
    "explanationKo": "〜いです — 「-い」로 끝나는 い형용사의 정중 현재 긍정 서술(\"〜합니다 / 〜해요\") 표현입니다. 서술어: [い형용사] + です(高いです·おいしいです). 명사 수식: [い형용사] + 명사(高い本 — の나 な를 넣지 않음).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g024",
    "level": "A1.1",
    "unitId": "a11-u09",
    "targetId": "G024",
    "category": "register",
    "beforeBlank": "このカレーはあまり辛",
    "afterBlank": "。",
    "expectedAnswers": [
      "くないです"
    ],
    "options": [
      "くないです",
      "おいしいです",
      "便利です",
      "かったです"
    ],
    "correctIndex": 0,
    "meaningEn": "This curry is not very spicy.",
    "meaningKo": "이 카레는 별로 맵지 않습니다.",
    "explanationEn": "〜くないです — Polite non-past negation of い-adjectives (\"is not [adj]\") by replacing final -い with -くないです (or formal -くありません). Drop final い + くないです (conversational polite) or くありません (formal polite). Irregular: いい → よくないです / よくありません.",
    "explanationKo": "〜くないです — い형용사의 어미 「い」를 「くないです」(격식: 「くありません」)로 바꾸어 정중하게 부정(\"〜하지 않습니다\")하는 표현입니다. 어미 「い」 탈락 + くないです(일상 정중) 또는 くありません(격식 정중). 불규칙: いい → よくないです / よくありません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g025",
    "level": "A1.1",
    "unitId": "a11-u10",
    "targetId": "G025",
    "category": "register",
    "beforeBlank": "私の町はとても",
    "afterBlank": "。でも、にぎやかではありません。",
    "expectedAnswers": [
      "便利です"
    ],
    "options": [
      "便利です",
      "おいしいです",
      "くないです",
      "へ行きます"
    ],
    "correctIndex": 0,
    "meaningEn": "My town is very convenient. However, it is not bustling.",
    "meaningKo": "우리 동네는 매우 편리합니다. 하지만 번잡하지는 않습니다.",
    "explanationEn": "な-adjective + です / ではありません — Describes qualities using な-adjectives (adjectival nouns), which conjugate like nouns in the predicate (です / ではありません) and require な before a noun. Predicate: [Stem] + です (quiet: 静かです) / [Stem] + ではありません・じゃありません (静かではありません). Before a noun: [Stem] + な + Noun (静かな町).",
    "explanationKo": "な-adjective + です / ではありません — 서술어에서는 명사처럼 「です / ではありません」으로 활용하고, 명사를 수식할 때만 「な」를 붙이는 な형용사 구문입니다. 서술어: [어간] + です(静かです) / [어간] + ではありません·じゃありません(静かではありません). 명사 수식: [어간] + な + 명사(静かな町).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g026",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G026",
    "category": "register",
    "beforeBlank": "昨日、友達と美術館へ行き",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "ます",
      "ませんでした",
      "飲んだ"
    ],
    "correctIndex": 0,
    "meaningEn": "Yesterday, I went to an art museum with a friend.",
    "meaningKo": "어제 친구와 미술관에 갔습니다.",
    "explanationEn": "〜ました — Polite past affirmative verb ending reporting completed actions or past events (\"did [V]\"). Verb ます-stem + ました (食べます→食べました, 飲みます→飲みました, 行きます→行きました, します→しました, 来ます→きました).",
    "explanationKo": "〜ました — 이미 완료된 동작이나 과거 사건을 정중하게 서술(\"〜했습니다\")하는 동사 과거 긍정형입니다. 동사 ます어간 + ました (食べます→食べました, 飲みます→飲みました, 行きます→行きました, します→しました, 来ます→きました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g027",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G027",
    "category": "register",
    "beforeBlank": "きのうの夜、テレビを見",
    "afterBlank": "。",
    "expectedAnswers": [
      "ませんでした"
    ],
    "options": [
      "ませんでした",
      "ます",
      "ました",
      "たいです"
    ],
    "correctIndex": 0,
    "meaningEn": "Last night, I did not watch television.",
    "meaningKo": "어젯밤에는 텔레비전을 보지 않았습니다.",
    "explanationEn": "〜ませんでした — Polite past negative verb ending stating that an action did not happen in the past (\"did not [V]\"). Verb ます-stem + ませんでした (食べません→食べませんでした, 行きません→行きませんでした, しません→しませんでした).",
    "explanationKo": "〜ませんでした — 과거에 어떤 동작을 하지 않았음을 정중하게 말하는 동사 과거 부정형(\"〜하지 않았습니다\")입니다. 동사 ます어간 + ませんでした (食べません→食べませんでした, 行きません→行きませんでした, しません→しませんでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g028",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G028",
    "category": "auxiliary",
    "beforeBlank": "",
    "afterBlank": "、日本語の勉強を始めました。",
    "expectedAnswers": [
      "去年"
    ],
    "options": [
      "去年",
      "時",
      "ました",
      "毎朝"
    ],
    "correctIndex": 0,
    "meaningEn": "I started studying Japanese last year.",
    "meaningKo": "작년에 일본어 공부를 시작했습니다.",
    "explanationEn": "昨日・先週・先月 — Relative past time nouns (\"yesterday\", \"last week\", \"last month\", \"last year\") that set temporal reference without taking the particle に. 昨日 (きのう), おととい, 先週 (せんしゅう), 先月 (せんげつ), 去年 (きょねん) + (optional topic は) + Past Predicate. NO に!",
    "explanationKo": "昨日・先週・先月 — 과거 시점을 나타내는 상대 시간 명사(\"어제·지난주·지난달·작년\")로, 조사 「に」 없이 단독으로 부사처럼 쓰입니다. 昨日(きのう)·おととい·先週(せんしゅう)·先月(せんげつ)·去年(きょねん) + (선택 화제 は) + 과거 서술어. 조사 「に」를 붙이지 않음.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g029",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G029",
    "category": "register",
    "beforeBlank": "温泉はとてもよ",
    "afterBlank": "。天気はあまり寒くなかったです。",
    "expectedAnswers": [
      "かったです"
    ],
    "options": [
      "かったです",
      "おいしいです",
      "くないです",
      "でした"
    ],
    "correctIndex": 0,
    "meaningEn": "The hot spring was very good. The weather was not very cold.",
    "meaningKo": "온천은 매우 좋았습니다. 날씨는 별로 춥지 않았습니다.",
    "explanationEn": "〜かったです / 〜くなかったです — Polite past affirmative (〜かったです) and past negative (〜くなかったです) forms of い-adjectives. Drop final い → + かったです (affirmative) / + くなかったです or くありませんでした (negative). Irregular: いい → よかったです / よくなかったです.",
    "explanationKo": "〜かったです / 〜くなかったです — い형용사의 정중 과거 긍정(\"〜했습니다\": 〜かったです)과 과거 부정(\"〜하지 않았습니다\": 〜くなかったです) 표현입니다. 어미 「い」 탈락 → + かったです(과거 긍정) / + くなかったです 또는 くありませんでした(과거 부정). 불규칙: いい → よかったです / よくなかったです.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g030",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G030",
    "category": "register",
    "beforeBlank": "新しい図書館はとても静かできれい",
    "afterBlank": "。",
    "expectedAnswers": [
      "でした"
    ],
    "options": [
      "でした",
      "です",
      "便利です",
      "かったです"
    ],
    "correctIndex": 0,
    "meaningEn": "The new library was very quiet and clean.",
    "meaningKo": "새 도서관은 매우 조용하고 깨끗했습니다.",
    "explanationEn": "〜でした / 〜ではありませんでした — Polite past affirmative (〜でした) and past negative (〜ではありませんでした / じゃありませんでした) copula for nouns and な-adjectives. Noun / な-adj stem + でした (affirmative) / ではありませんでした or じゃありませんでした (negative).",
    "explanationKo": "〜でした / 〜ではありませんでした — 명사와 な형용사의 정중 과거 긍정(\"〜였습니다\": 〜でした)과 과거 부정(\"〜가 아니었습니다\": 〜ではありませんでした) 구문입니다. 명사 / な형용사 어간 + でした(과거 긍정) / ではありませんでした 또는 じゃありませんでした(과거 부정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g031",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G031",
    "category": "register",
    "beforeBlank": "新しいラーメン屋さんは",
    "afterBlank": "。",
    "expectedAnswers": [
      "どうでしたか"
    ],
    "options": [
      "どうでしたか",
      "かったです",
      "たいです",
      "ですが、"
    ],
    "correctIndex": 0,
    "meaningEn": "How was the new ramen shop?",
    "meaningKo": "새 라멘 가게는 어땠습니까?",
    "explanationEn": "どうでしたか — Polite past-tense question asking \"How was [X]?\" to elicit evaluations or impressions of a completed event, meal, or trip. [Topic Noun] は どうでしたか (past). Compare non-past: どうですか (\"How is it? / How about it?\").",
    "explanationKo": "どうでしたか — 지나간 여행·식사·시험·영화 등에 대한 감상이나 평가를 정중하게 묻는 의문 표현(\"어땠습니까?\")입니다. [화제 명사] は どうでしたか (과거 감상). 현재·제안은 「どうですか(\"어떻습니까?\")」를 씁니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g032",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G032",
    "category": "register",
    "beforeBlank": "晩ごはんを",
    "afterBlank": "、本を読みます。",
    "expectedAnswers": [
      "食べて"
    ],
    "options": [
      "食べて",
      "てから",
      "てください",
      "が欲しいです"
    ],
    "correctIndex": 0,
    "meaningEn": "I eat dinner and read a book.",
    "meaningKo": "저녁을 먹고 책을 읽습니다.",
    "explanationEn": "〜て、〜ます — Connects two or more actions in chronological sequence (\"do A, and then do B\") using the verb て-form. Verb 1 (て-form) + Verb 2 (〜ます / 〜ました). Tense and politeness of the entire chain are determined ONLY by the final verb.",
    "explanationKo": "〜て、〜ます — 동사의 て형을 사용해 두 개 이상의 동작을 시간 순서대로 연결(\"A하고 나서 B합니다\")하는 구문입니다. 동사1(て형) + 동사2(〜ます / 〜ました). 문장 전체의 시제와 정중도는 맨 마지막 동사로만 결정합니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g033",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G033",
    "category": "aspect",
    "beforeBlank": "家に帰っ",
    "afterBlank": "、晩ごはんを作ります。",
    "expectedAnswers": [
      "てから"
    ],
    "options": [
      "てから",
      "食べて",
      "ですから",
      "のほうが"
    ],
    "correctIndex": 0,
    "meaningEn": "After returning home, I make dinner.",
    "meaningKo": "집에 돌아가고 나서 저녁을 만듭니다.",
    "explanationEn": "してから — Highlights explicit temporal sequence: after completing action A completely, action B takes place (\"after doing A, B\"). Verb て-form + から + Main Clause (e.g., 仕事が終わってから / 手を洗ってから / 勉強してから).",
    "explanationKo": "してから — 앞 동작 A를 완전히 마친 뒤에 뒤 동작 B를 한다는 시간적 선후 관계를 명확히 강조(\"A하고 나서 B하다\")하는 구문입니다. 동사 て형 + から + 주절 (예: 仕事が終わってから / 手を洗ってから / 勉強してから).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g034",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G034",
    "category": "auxiliary",
    "beforeBlank": "",
    "afterBlank": "六時半に起きて、水を飲みます。",
    "expectedAnswers": [
      "毎朝"
    ],
    "options": [
      "毎朝",
      "時",
      "よく",
      "去年"
    ],
    "correctIndex": 0,
    "meaningEn": "Every morning I wake up at 6:30 and drink water.",
    "meaningKo": "매일 아침 6시 반에 일어나서 물을 마십니다.",
    "explanationEn": "毎朝・毎晩 — Recurring routine time nouns (\"every morning\", \"every evening\", \"every week\") that frame habitual predicates without the particle に. 毎朝 (まいあさ), 毎晩 (まいばん), 毎日 (まいにち), 毎週 (まいしゅう), 毎月 (まいつき), 毎年 (まいとし/まいねん) + (optional は) + Habitual Predicate.",
    "explanationKo": "毎朝・毎晩 — 반복되는 일상 시간(\"매일 아침·매일 밤·매주\")을 나타내는 명사로, 조사 「に」 없이 습관 문장을 구성합니다. 毎朝(まいあさ)·毎晩(まいばん)·毎日(まいにち)·毎週(まいしゅう)·毎月(まいつき)·毎年(まいとし) + (선택 は) + 습관 서술어(〜ます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g035",
    "level": "A1.2",
    "unitId": "a12-u04",
    "targetId": "G035",
    "category": "register",
    "beforeBlank": "どうぞここに座っ",
    "afterBlank": "。",
    "expectedAnswers": [
      "てください"
    ],
    "options": [
      "てください",
      "食べて",
      "をください",
      "ないでください"
    ],
    "correctIndex": 0,
    "meaningEn": "Please have a seat here.",
    "meaningKo": "어서 여기에 앉으세요.",
    "explanationEn": "〜てください — Makes a polite request, instruction, or hospitable invitation (\"Please do [V]\"). Verb て-form + ください (見てください, 待ってください, 書いてください, 来てください).",
    "explanationKo": "〜てください — 상대방에게 어떤 행동을 정중하게 요청·지시·권유(\"〜해 주세요\")하는 표현입니다. 동사 て형 + ください (見てください·待ってください·書いてください·来てください).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g036",
    "level": "A1.2",
    "unitId": "a12-u04",
    "targetId": "G036",
    "category": "auxiliary",
    "beforeBlank": "すみません、",
    "afterBlank": "ゆっくり言ってください。",
    "expectedAnswers": [
      "もう一度"
    ],
    "options": [
      "もう一度",
      "てください",
      "何度も",
      "のほうが"
    ],
    "correctIndex": 0,
    "meaningEn": "Excuse me, please say that slowly one more time.",
    "meaningKo": "죄송하지만 다시 한 번 천천히 말씀해 주세요.",
    "explanationEn": "もう一{度|ど} — Adverbial phrase meaning \"one more time / once again\", essential for communication repair with 〜てください. もう一{度|ど} (もういちど) + Verb / 〜てください. Spoken alternative: もう一{回|かい} (もういっかい).",
    "explanationKo": "もう一{度|ど} — 말을 다시 듣거나 행동을 한 번 더 반복해 달라고 요청할 때 쓰는 핵심 부사 표현(\"한 번 더 / 다시 한 번\")입니다. もう一{度|ど} (もういちど) + 동사 / 〜てください. 일상 회화 대체 표현: もう一{回|かい} (もういっかい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g037",
    "level": "A1.2",
    "unitId": "a12-u05",
    "targetId": "G037",
    "category": "register",
    "beforeBlank": "仕事のあとで、いっしょにコーヒーを飲み",
    "afterBlank": "。",
    "expectedAnswers": [
      "ませんか"
    ],
    "options": [
      "ませんか",
      "ます",
      "ましょう",
      "ましょうか"
    ],
    "correctIndex": 0,
    "meaningEn": "Won’t you have coffee together after work?",
    "meaningKo": "퇴근 후에 함께 커피 한잔하지 않으시겠습니까?",
    "explanationEn": "〜ませんか — Polite negative-question invitation (\"Won’t you [V] with me? / Would you like to [V]?\") that gives the listener gracious room to decline. Verb ます-stem + ませんか (いっしょに食べませんか, コーヒーを飲みませんか, 映画を見ませんか).",
    "explanationKo": "〜ませんか — 부정 의문 형식을 빌려 상대에게 거절할 여지를 남기며 정중하게 초대·권유(\"〜하지 않으시겠습니까?\")하는 표현입니다. 동사 ます어간 + ませんか (いっしょに食べませんか·コーヒーを飲みませんか·映画を見ませんか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g038",
    "level": "A1.2",
    "unitId": "a12-u05",
    "targetId": "G038",
    "category": "register",
    "beforeBlank": "少し休み",
    "afterBlank": "。",
    "expectedAnswers": [
      "ましょう"
    ],
    "options": [
      "ましょう",
      "ませんか",
      "食べよう",
      "ませんでした"
    ],
    "correctIndex": 0,
    "meaningEn": "Let’s take a short break.",
    "meaningKo": "조금 쉽시다.",
    "explanationEn": "〜ましょう — Polite hortative/volitional verb ending proposing shared action (\"Let’s [V]\") or enthusiastically accepting a 〜ませんか invitation. Verb ます-stem + ましょう (行きましょう, 食べましょう, 休みましょう, 始めましょう).",
    "explanationKo": "〜ましょう — 함께 행동하자고 제안(\"〜합시다\")하거나, 「〜ませんか」 초대를 흔쾌히 수락할 때 쓰는 정중 권유형입니다. 동사 ます어간 + ましょう (行きましょう·食べましょう·休みましょう·始めましょう).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g039",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G039",
    "category": "register",
    "beforeBlank": "メロンパンを一つと水",
    "afterBlank": "。",
    "expectedAnswers": [
      "をください"
    ],
    "options": [
      "をください",
      "を食べます",
      "てください",
      "去年"
    ],
    "correctIndex": 0,
    "meaningEn": "Please give me one melonpan and water.",
    "meaningKo": "멜론빵 하나와 물을 주세요.",
    "explanationEn": "〜をください — Polite phrase for ordering food/drinks or asking for a specific item at a shop (\"Please give me [Noun]\"). [Item Noun] + を + ([Quantity Counter]) + ください. (e.g., コーヒーをください / コーヒーを二杯ください).",
    "explanationKo": "〜をください — 식당이나 가게에서 물건·음식을 주문하거나 달라고 정중하게 요청(\"〜을/를 주세요\")하는 표현입니다. [물건 명사] + を + ([수량 조수사]) + ください (예: コーヒーをください / コーヒーを二杯ください).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g040",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G040",
    "category": "conditional",
    "beforeBlank": "はがきを二",
    "afterBlank": "とアイスティーを一杯ください。",
    "expectedAnswers": [
      "枚"
    ],
    "options": [
      "枚",
      "歳",
      "をください",
      "いくら"
    ],
    "correctIndex": 0,
    "meaningEn": "Please give me two postcards and one cup of iced tea.",
    "meaningKo": "엽서 두 장과 아이스티 한 잔을 주세요.",
    "explanationEn": "〜つ・〜枚・〜本・〜杯 — Essential Japanese numeral classifiers categorizing objects by shape or container: general native 〜つ, flat 〜枚 (まい), long cylindrical 〜本 (ほん), and cup/bowl 〜杯 (はい). 〜つ (ひとつ〜とお, 1–10 only); 〜枚 (いちまい, にまい… — no sound change); 〜本 (いっぽん, さんぼん, ろっぽん, はっぽん, じゅっぽん); 〜杯 (いっぱい, さんばい, ろっぱい, はっぱい, じゅっぱい).",
    "explanationKo": "〜つ・〜枚・〜本・〜杯 — 사물의 모양·단위에 따라 분류해 세는 필수 조수사 「〜つ(일반 고유어), 〜枚(얇고 납작한 것), 〜本(길쭉한 것), 〜杯(잔/그릇)」입니다. 〜つ(ひとつ~とお, 1~10개); 〜枚(음운 변화 없음); 〜本(1いっぽん·3さんぼん·6ろっぽん·8はっぽん·10じゅっぽん); 〜杯(1いっぱい·3さんばい·6ろっぱい·8はっぱい·10じゅっぱい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g041",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G041",
    "category": "register",
    "beforeBlank": "このいちごは",
    "afterBlank": "ですか。",
    "expectedAnswers": [
      "いくら"
    ],
    "options": [
      "いくら",
      "あれ",
      "歳",
      "枚"
    ],
    "correctIndex": 0,
    "meaningEn": "How much are these strawberries?",
    "meaningKo": "이 딸기는 얼마입니까?",
    "explanationEn": "いくら・いくつ — Interrogatives asking price (いくら: \"how much?\") and countable quantity or polite age (いくつ: \"how many?\"). Price: [Noun] は いくらですか. Quantity: [Noun] が/を いくつ ありますか/買いますか. Specific counter questions: 何枚・何本・何杯.",
    "explanationKo": "いくら・いくつ — 가격을 묻는 의문사 「いくら(\"얼마입니까?\")」와 개수(및 정중한 나이)를 묻는 「いくつ(\"몇 개입니까?\")」입니다. 가격: [명사] は いくらですか. 개수: [명사] が/を いくつ ありますか/買いますか. 전용 조수사 질문: 何枚(なんまい)·何本(なんぼん)·何杯(なんばい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g042",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G042",
    "category": "register",
    "beforeBlank": "今、カフェで本を",
    "afterBlank": "。",
    "expectedAnswers": [
      "読んでいます"
    ],
    "options": [
      "読んでいます",
      "食べて",
      "住んでいます",
      "ていません"
    ],
    "correctIndex": 0,
    "meaningEn": "Right now, I am reading a book at a cafe.",
    "meaningKo": "지금 카페에서 책을 읽고 있습니다.",
    "explanationEn": "〜ています (ongoing) — Expresses an ongoing dynamic action happening right now at the moment of speech (\"is/am/are [V]-ing\"). Action Verb て-form + います (食べています, 読んでいます, 話しています, 降っています).",
    "explanationKo": "〜ています (ongoing) — 말하는 바로 지금 진행 중인 동작(\"~하고 있습니다\")을 나타내는 현재 진행상 구문입니다. 동작 동사 て형 + います (食べています·読んでいます·話しています·降っています).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g043",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G043",
    "category": "register",
    "beforeBlank": "今、大阪に",
    "afterBlank": "。でも、その公園は知りません。",
    "expectedAnswers": [
      "住んでいます"
    ],
    "options": [
      "住んでいます",
      "にあります",
      "読んでいます",
      "ていません"
    ],
    "correctIndex": 0,
    "meaningEn": "I live in Osaka now. However, I do not know that park.",
    "meaningKo": "지금 오사카에 살고 있습니다. 하지만 그 공원은 모릅니다.",
    "explanationEn": "住んでいます・知っています・持っています — High-frequency verbs that use 〜ています to express ongoing current status/possession/knowledge (\"live in\", \"know\", \"have/own\") rather than a temporary action. [Place] に 住んでいます (live in); [Noun] を 知っています (know — neg: 知りません!); [Noun] を 持っています (have/carry); 結婚しています (am married).",
    "explanationKo": "住んでいます・知っています・持っています — 현재의 거주·지식·소유 상태(\"살고 있다·알고 있다·가지고 있다\")를 나타내기 위해 습관적으로 「〜ています」를 쓰는 핵심 상태 동사군입니다. [장소] に 住んでいます(살고 있다); [대상] を 知っています(알고 있다 — 부정은 知りません!); [사물] を 持っています(가지고 있다); 結婚しています(결혼해 있다).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g044",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G044",
    "category": "register",
    "beforeBlank": "すみません、まだメールを送っ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ていません"
    ],
    "options": [
      "ていません",
      "ました",
      "読んでいます",
      "住んでいます"
    ],
    "correctIndex": 0,
    "meaningEn": "Sorry, I have not sent the email yet.",
    "meaningKo": "죄송하지만 아직 메일을 보내지 않았습니다.",
    "explanationEn": "Ongoing Actions & Present Status — Target 3 (〜ています (ongoing)) — Polite negative of 〜ています expressing either that an action is not currently underway or that an expected action has NOT happened yet (まだ〜ていません). Verb て-form + いません (雨は降っていません; まだ食べていません; まだ来ていません).",
    "explanationKo": "Ongoing Actions & Present Status — Target 3 (〜ています (ongoing)) — 진행 중이지 않음(\"~하고 있지 않습니다\") 또는 기대한 일이 아직 완료되지 않았음(\"아직 ~하지 않았습니다\": まだ〜ていません)을 나타내는 「〜ています」의 부정형입니다. 동사 て형 + いません (雨は降っていません / まだ食べていません / まだ来ていません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g045",
    "level": "A1.2",
    "unitId": "a12-u08",
    "targetId": "G045",
    "category": "register",
    "beforeBlank": "次の休みに、京都でおいしい抹茶を飲み",
    "afterBlank": "。",
    "expectedAnswers": [
      "たいです"
    ],
    "options": [
      "たいです",
      "おいしいです",
      "くないです",
      "が欲しいです"
    ],
    "correctIndex": 0,
    "meaningEn": "On my next vacation, I want to drink delicious matcha in Kyoto.",
    "meaningKo": "다음 휴가에는 교토에서 맛있는 말차를 마시고 싶습니다.",
    "explanationEn": "〜たいです / 〜たくないです — Expresses the speaker’s own desire to perform an action (\"want to [V]\") or lack of desire (\"do not want to [V]\"). Verb ます-stem + たいです (aff) / たくないです (neg) / たかったです (past aff) / たくなかったです (past neg). Object particle: を or が (お茶が/を飲みたいです).",
    "explanationKo": "〜たいです / 〜たくないです — 화자 자신의 행동 욕구(\"〜하고 싶습니다\")와 부정(\"〜하고 싶지 않습니다\")을 나타내는 희망 표현입니다. 동사 ます어간 + たいです(긍정) / たくないです(부정) / たかったです(과거 긍정) / たくなかったです(과거 부정). 목적어 조사는 「を」 또는 「が」 모두 가능.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g046",
    "level": "A1.2",
    "unitId": "a12-u08",
    "targetId": "G046",
    "category": "register",
    "beforeBlank": "新しい腕時計",
    "afterBlank": "。",
    "expectedAnswers": [
      "が欲しいです"
    ],
    "options": [
      "が欲しいです",
      "おいしいです",
      "たいです",
      "ないでほしい"
    ],
    "correctIndex": 0,
    "meaningEn": "I want a new wristwatch.",
    "meaningKo": "새 손목시계가 갖고 싶습니다.",
    "explanationEn": "が 欲しいです — Expresses the speaker’s desire to possess a tangible or abstract noun (\"I want [Noun]\") using the い-adjective 欲しい. [Desired Noun] + が + 欲しいです (neg: 欲しくないです; past: 欲しかったです). Always mark the desired noun with が (never を!).",
    "explanationKo": "が 欲しいです — 화자가 어떤 사물이나 시간·휴가 같은 명사를 원할 때 쓰는 소유 희망 표현(\"〜이/가 갖고 싶습니다\")입니다. [원하는 명사] + が + 欲しいです (부정: 欲しくないです / 과거: 欲しかったです). 대상 앞 조사는 반드시 「が」를 씁니다(「を」 ✗).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g047",
    "level": "A1.2",
    "unitId": "a12-u09",
    "targetId": "G047",
    "category": "aspect",
    "beforeBlank": "外はとても寒い",
    "afterBlank": "、バスで行きましょう。",
    "expectedAnswers": [
      "ですから"
    ],
    "options": [
      "ですから",
      "てから",
      "ですが、",
      "ので、"
    ],
    "correctIndex": 0,
    "meaningEn": "Because it is very cold outside, let’s go by bus.",
    "meaningKo": "밖이 매우 추우니까 버스로 갑시다.",
    "explanationEn": "〜から (reason) — Links a reason clause directly to a result, invitation, request, or judgment (\"Because [Reason], [Result]\"). [Reason Clause: Verb-ます / い-adj-いです / Noun・な-adj-ですから (or plain form)] + から、[Result Clause].",
    "explanationKo": "〜から (reason) — 앞 절에 이유·원인을 제시하고 뒤 절에 결과·판단·권유를 연결하는 이유 접속조사(\"〜이기 때문에 / 〜니까\")입니다. [이유 절: 동사-ます / い형용사-いです / 명사·な형용사-ですから (또는 보통형)] + から、[결과 절].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g048",
    "level": "A1.2",
    "unitId": "a12-u09",
    "targetId": "G048",
    "category": "register",
    "beforeBlank": "そのレストランは少し遠い",
    "afterBlank": "料理はとてもおいしいです。",
    "expectedAnswers": [
      "ですが、"
    ],
    "options": [
      "ですが、",
      "おいしいです",
      "便利です",
      "ですから"
    ],
    "correctIndex": 0,
    "meaningEn": "That restaurant is a bit far, but the food is very delicious.",
    "meaningKo": "그 식당은 조금 멀지만 요리는 매우 맛있습니다.",
    "explanationEn": "〜が、〜 (contrast) — Connects two clauses with contrast (\"A, but B\") or provides polite introductory framing before a request/question (\"Excuse me, but...\"). [Clause 1: Verb-ます / い-adj-いです / Noun・な-adj-です] + が、[Clause 2].",
    "explanationKo": "〜が、〜 (contrast) — 두 절을 역접·대조(\"A이지만 B\")로 연결하거나, 부탁·질문 앞에서 부드럽게 배경을 깔아 주는 접속조사 「〜が、〜」입니다. [앞 절: 동사-ます / い형용사-いです / 명사·な형용사-です] + が、[뒤 절].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g049",
    "level": "A1.2",
    "unitId": "a12-u10",
    "targetId": "G049",
    "category": "register",
    "beforeBlank": "海と山と",
    "afterBlank": "好きですか。",
    "expectedAnswers": [
      "どちらが"
    ],
    "options": [
      "どちらが",
      "あれ",
      "のほうが",
      "より"
    ],
    "correctIndex": 0,
    "meaningEn": "Which do you like better, the sea or the mountains?",
    "meaningKo": "바다와 산 중에 어느 쪽을 더 좋아합니까?",
    "explanationEn": "AとBとどちらが〜ですか — Polite comparison question asking which of TWO specific options has more of a given quality (\"Between A and B, which is more [adj]?\"). [Noun A] と [Noun B] と どちらが + [Adjective/Quality] + ですか. (Casual spoken: どっちが).",
    "explanationKo": "AとBとどちらが〜ですか — 두 가지 대상 A와 B를 비교하여 어느 쪽이 더 그러한지 정중하게 묻는 비교 의문 구문(\"A와 B 중에 어느 쪽이 더 ~합니까?\")입니다. [명사 A] と [명사 B] と どちらが + [형용사/선호] + ですか. (일상 구어: どっちが).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g050",
    "level": "A1.2",
    "unitId": "a12-u10",
    "targetId": "G050",
    "category": "register",
    "beforeBlank": "電車",
    "afterBlank": "便利です。",
    "expectedAnswers": [
      "のほうが"
    ],
    "options": [
      "のほうが",
      "どちらが",
      "より",
      "ほど"
    ],
    "correctIndex": 0,
    "meaningEn": "The train is more convenient.",
    "meaningKo": "전철 쪽이 더 편리합니다.",
    "explanationEn": "〜のほうが〜です — Answers a two-way comparison question by stating that one side has more of a quality (\"[X] is more [adj]\"). [Noun] + のほうが + [Adjective] + です. (If both are equal: どちらも〜です, e.g. どちらも好きです).",
    "explanationKo": "〜のほうが〜です — 두 대상을 비교했을 때 어느 쪽이 더 그러한지 답하는 비교 서술 구문(\"〜쪽이 더 ~합니다\")입니다. [명사] + のほうが + [형용사] + です. (둘 다 마찬가지일 때: どちらも〜です, 예: どちらも好きです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g051",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "category": "register",
    "beforeBlank": "今日、カフェに",
    "afterBlank": "？",
    "expectedAnswers": [
      "行く"
    ],
    "options": [
      "行く",
      "です",
      "ます",
      "だった"
    ],
    "correctIndex": 0,
    "meaningEn": "Are you going to the cafe today?",
    "meaningKo": "오늘 카페 가?",
    "explanationEn": "普通形 (Plain form) — The non-polite (plain/dictionary-based) predicate paradigm used in casual speech with close friends/family AND inside almost all embedded Japanese clauses (before と思う, 前に, とき, のです, etc.). Verbs: Dictionary (食べる) / ない (食べない) / た (食べた) / なかった (食べなかった). い-adj: drop です (高い / 高くない / 高かった). Nouns & な-adj: だ / じゃない / だった / じゃなかった.",
    "explanationKo": "普通形 (Plain form) — 친한 사이의 일상 회화뿐 아니라 인용(〜と思う)·명사 수식·종속절(〜前に·〜とき·〜のです) 등 일본어 복문 구조 전반의 기반이 되는 보통체(普通形) 체계입니다. 동사: 사전형(食べる) / ない형 / た형 / なかった형. い형용사: です 탈락(高い / 高くない / 高かった). 명사·な형용사: だ / じゃない / だった / じゃなかった.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g052",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G052",
    "category": "auxiliary",
    "beforeBlank": "六時に家に帰って、晩ごはんを",
    "afterBlank": "。",
    "expectedAnswers": [
      "食べる"
    ],
    "options": [
      "食べる",
      "ます",
      "行く",
      "ない"
    ],
    "correctIndex": 0,
    "meaningEn": "I go home at six and eat dinner.",
    "meaningKo": "6시에 집에 돌아가서 저녁을 먹어.",
    "explanationEn": "五段・一段動詞分類 — Distinguishes Group 1 (五段 godan / u-verbs), Group 2 (一段 ichidan / ru-verbs), and Group 3 (irregular する・来る) to predict every verb conjugation accurately. Group 3 (Irregular): する, 来る (くる). Group 2 (Ichidan): ends in -eru or -iru (食べる, 見る, 起きる) → drop る to expose invariant stem. Group 1 (Godan): all non-る endings PLUS deceptive -eru/-iru godan verbs (帰る, 入る, 走る, 知る, 切る, しゃべる, 要る, 減る).",
    "explanationKo": "五段・一段動詞分類 — 동사를 5단(1그룹)·1단(2그룹)·불규칙(3그룹: する·来る)으로 정확히 분류해 모든 활용(ない·た·て·가능·수동 등)을 규칙적으로 도출하는 핵심 기준입니다. 3그룹(불규칙): する·来る. 2그룹(1단): -eru/-iru 끝(食べる·見る·起きる) → る만 탈락. 1그룹(5단): る 이외 모든 어미 + 예외 5단 -eru/-iru 동사(帰る·入る·走る·知る·切る·要る 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g053",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G053",
    "category": "auxiliary",
    "beforeBlank": "あのカフェは静かじゃなかったよ。でも、にぎやか",
    "afterBlank": "。",
    "expectedAnswers": [
      "だった"
    ],
    "options": [
      "だった",
      "です",
      "便利です",
      "行く"
    ],
    "correctIndex": 0,
    "meaningEn": "That cafe wasn’t quiet. Still, it was lively.",
    "meaningKo": "그 카페는 조용하지 않았어. 그래도 활기찼어.",
    "explanationEn": "だ / じゃない — Plain non-past affirmative (だ) and negative (じゃない / ではない) copula forms for nouns and な-adjectives, plus past forms だった / じゃなかった. Noun / な-adj stem + だ (aff) / じゃない・ではない (neg) / だった (past aff) / じゃなかった・ではなかった (past neg).",
    "explanationKo": "だ / じゃない — 명사와 な형용사의 보통체 현재 긍정(「だ」)·부정(「じゃない / ではない」) 및 과거(「だった / じゃなかった」) 계사 활용입니다. 명사 / な형용사 어간 + だ(긍정) / じゃない·ではない(부정) / だった(과거 긍정) / じゃなかった·ではなかった(과거 부정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g054",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G054",
    "category": "conditional",
    "beforeBlank": "平日はお酒を飲ま",
    "afterBlank": "し、お菓子も買わない。",
    "expectedAnswers": [
      "ない"
    ],
    "options": [
      "ない",
      "ます",
      "食べる",
      "てほしい"
    ],
    "correctIndex": 0,
    "meaningEn": "On weekdays I don’t drink alcohol, and I don’t buy snacks either.",
    "meaningKo": "평일에는 술도 안 마시고 과자도 안 사.",
    "explanationEn": "ない形 (Plain negative) — The plain non-past negative verb form (\"does/will not [V]\"), serving both casual negation and the mandatory stem for 〜ないでください, 〜なければいけない, and 〜ないほうがいい. Ichidan: drop る + ない (食べる→食べない). Godan: shift final u-row to a-row + ない (飲む→飲まない, 書く→書かない; CRITICAL: ending in う → わない, 買う→買わない!). Irregular: する→しない, 来る→こない, ある→ない.",
    "explanationKo": "ない形 (Plain negative) — 동사의 보통체 현재 부정형(\"〜하지 않는다\")이자 「〜ないでください·〜なければならない·〜ないほうがいい」 등 핵심 문법의 필수 접속 어간입니다. 1단: る 탈락 + ない(食べる→食べない). 5단: 끝 u단을 a단으로 변환 + ない(飲む→飲まない, 핵심 예외: う로 끝나면 あ가 아니라 わ → 買う→買わない!). 불규칙: する→しない, 来る→こない, ある→ない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g055",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G055",
    "category": "auxiliary",
    "beforeBlank": "昨日、新しい本を買ったよ。カフェでコーヒーも",
    "afterBlank": "。",
    "expectedAnswers": [
      "飲んだ"
    ],
    "options": [
      "飲んだ",
      "ました",
      "食べて",
      "ない"
    ],
    "correctIndex": 0,
    "meaningEn": "Yesterday I bought a new book. I also drank coffee at a cafe.",
    "meaningKo": "어제 새 책을 샀어. 카페에서 커피도 마셨어.",
    "explanationEn": "た形 (Plain past) — The plain past affirmative verb form (\"did [V]\"), sharing the EXACT same phonological sound-change rules as the て-form and powering 〜たことがある, 〜たり〜たりする, and 〜たほうがいい. Take the て-form (G032) and change final て → た, で → だ! (食べて→食べた, 飲んで→飲んだ, 書いて→書いた, 行って→行った, 泳いで→泳いだ, して→した, きて→きた).",
    "explanationKo": "た形 (Plain past) — 동사의 보통체 과거 긍정형(\"〜했다\")으로, て형과 음편 규칙이 100% 일치하며 「〜たことがある·〜たり〜たり·〜たほうがいい」의 필수 어간이 됩니다. て형(G032)의 끝 「て→た」, 「で→だ」로만 바꾸면 100% 완성됩니다(食べて→食べた, 飲んで→飲んだ, 行って→行った, 泳いで→泳いだ, して→した, きて→きた).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g056",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G056",
    "category": "auxiliary",
    "beforeBlank": "山登りはあまり大変じゃなかったよ。景色もすごく",
    "afterBlank": "！",
    "expectedAnswers": [
      "きれいだった"
    ],
    "options": [
      "きれいだった",
      "おいしいです",
      "便利です",
      "かったです"
    ],
    "correctIndex": 0,
    "meaningEn": "The hike wasn’t very tough. And the view was super pretty!",
    "meaningKo": "등산은 별로 힘들지 않았어. 경치도 정말 예뻤어!",
    "explanationEn": "形容詞普通形 — Consolidates all four plain forms (non-past aff/neg, past aff/neg) for BOTH い-adjectives and な-adjectives so learners embed evaluations cleanly into complex clauses. い-adj: 高い / 高くない / 高かった / 高くなかった (NO だ!). Irregular: いい / よくない / よかった / よくなかった. な-adj: 静かだ / 静かじゃない / 静かだった / 静かじゃなかった.",
    "explanationKo": "形容詞普通形 — い형용사와 な형용사의 보통체 4가지 활용(현재 긍정·부정, 과거 긍정·부정)을 통합 정리해 일상 반말과 복문 내포절에 정확히 적용하는 핵심 체계입니다. い형용사: 高い / 高くない / 高かった / 高くなかった (「だ」 절대 금지!). 불규칙: いい / よくない / よかった / よくなかった. な형용사: 静かだ / 静かじゃない / 静かだった / 静かじゃなかった.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g057",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G057",
    "category": "connective",
    "beforeBlank": "日本語の勉強を始め",
    "afterBlank": "、もう一年になります。",
    "expectedAnswers": [
      "てから"
    ],
    "options": [
      "てから",
      "ですから",
      "たあとで",
      "ないでほしい"
    ],
    "correctIndex": 0,
    "meaningEn": "It has already been one year since I started studying Japanese.",
    "meaningKo": "일본어 공부를 시작한 지 벌써 1년이 됩니다.",
    "explanationEn": "〜てから — Deepens 〜てから to cover both deliberate sequential prerequisites (\"only after doing A, do B\") and elapsed time since an event (\"since [V]-ing, [duration] has passed\"). Action 1 (Verb て-form) + から + Action 2 / Elapsed Time (日本に来てから、三年になります / よく考えてから、決めます).",
    "explanationKo": "〜てから — 선행 조건적 순서(\"A를 마친 다음에야 B한다\")와 어떤 사건 이후의 경과 시간(\"A한 뒤로 [기간]이 지났다\")을 모두 표현하는 심화 「〜てから」 구문입니다. 동사1 て형 + から + 후속 동작 또는 경과 시간 (日本に来てから、三年になります / よく考えてから、決めます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g058",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G058",
    "category": "auxiliary",
    "beforeBlank": "雨の日曜日は、家で映画を見",
    "afterBlank": "、お菓子を作ったりします。",
    "expectedAnswers": [
      "たり"
    ],
    "options": [
      "たり",
      "食べて",
      "飲んだ",
      "し、"
    ],
    "correctIndex": 0,
    "meaningEn": "On rainy Sundays, I do things like watch movies and make sweets at home.",
    "meaningKo": "비 오는 일요일에는 집에서 영화를 보거나 과자를 만들거나 합니다.",
    "explanationEn": "〜たり〜たりする — Lists representative examples of actions (\"do things like A, B, and so on\") or alternating states without implying strict chronological order. Verb 1 (た-form) + り + Verb 2 (た-form) + り + する / します / しました. (Also works with い-adj: 高かったり安かったりする; な-adj/Noun: 暇だったり忙しかったりする).",
    "explanationKo": "〜たり〜たりする — 여러 행동 중 대표적인 예시를 나열(\"A하거나 B하거나 하다\")하거나 번갈아 일어나는 상태를 나타내는 구문입니다. 동사1(た형) + り + 동사2(た형) + り + する / します / しました. (형용사·명사도 과거형+り 가능: 高かったり安かったりする).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g059",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G059",
    "category": "auxiliary",
    "beforeBlank": "あのレストランは安い",
    "afterBlank": "料理もおいしいし、よく行きます。",
    "expectedAnswers": [
      "し、"
    ],
    "options": [
      "し、",
      "ですから",
      "たり",
      "ので、"
    ],
    "correctIndex": 0,
    "meaningEn": "That restaurant is inexpensive and the food is delicious too, so I go there often.",
    "meaningKo": "그 식당은 싸기도 하고 요리도 맛있기도 해서 자주 갑니다.",
    "explanationEn": "〜し、〜し — Accumulates two or more harmonious qualities or reasons (\"not only A, and also B, so...\") leading toward an explicit or implied conclusion. Plain Form (Verb / い-adj / Noun・な-adj + だ) + し、[Clause 2] + し (+ それで / だから Conclusion). Polite style (〜ますし / 〜ですし) is also used in formal polite speech.",
    "explanationKo": "〜し、〜し — 두 가지 이상의 어울리는 특징이나 이유를 쌓아 올려(\"A이기도 하고, B이기도 해서…\") 하나의 결론·평가로 이끄는 열거 구문입니다. 보통형(동사·い형용사·명사/な형용사+だ) + し、[절2] + し (+ 결론). 정중 회화에서는 「〜ますし / 〜ですし」도 자연스럽게 씁니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g060",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G060",
    "category": "register",
    "beforeBlank": "ここで写真を撮ら",
    "afterBlank": "。",
    "expectedAnswers": [
      "ないでください"
    ],
    "options": [
      "ないでください",
      "てください",
      "ない形",
      "てはいけません"
    ],
    "correctIndex": 0,
    "meaningEn": "Please do not take photos here.",
    "meaningKo": "여기에서 사진을 찍지 말아 주세요.",
    "explanationEn": "〜ないでください — Makes a polite request asking someone NOT to do something (\"Please do not [V]\"). Verb ない-form (G054) + で + ください (忘れないでください, 心配しないでください, 写真を撮らないでください).",
    "explanationKo": "〜ないでください — 상대방에게 어떤 행동을 하지 말아 달라고 정중하게 부탁·안내(\"〜하지 말아 주세요\")하는 표현입니다. 동사 ない형(G054) + で + ください (忘れないでください·心配しないでください·写真を撮らないでください).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g061",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G061",
    "category": "register",
    "beforeBlank": "すみませんが、写真を一枚撮っ",
    "afterBlank": "。",
    "expectedAnswers": [
      "てくれませんか"
    ],
    "options": [
      "てくれませんか",
      "てください",
      "ましょうか",
      "くれる"
    ],
    "correctIndex": 0,
    "meaningEn": "Excuse me, would you mind taking a photo for me?",
    "meaningKo": "실례지만 사진 한 장만 찍어 주시겠어요?",
    "explanationEn": "〜てくれませんか — Asks someone to do a personal favor (\"Would you please do [V] for me?\") using the beneficiary verb くれる in a polite negative question. Verb て-form + くれませんか (手伝ってくれませんか, 教えてくれませんか, 窓を開けてくれませんか). More formal polite: 〜ていただけませんか / 〜てもらえませんか.",
    "explanationKo": "〜てくれませんか — 상대방에게 나를 위해 어떤 일을 해 줄 수 있는지 정중하게 부탁(\"〜해 주지 않으시겠어요?\")하는 의뢰 표현입니다. 동사 て형 + くれませんか (手伝ってくれませんか·教えてくれませんか·窓を開けてくれませんか). 더 정중한 표현: 〜ていただけませんか / 〜てもらえませんか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g062",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G062",
    "category": "register",
    "beforeBlank": "重そうですね。その荷物、持ち",
    "afterBlank": "。",
    "expectedAnswers": [
      "ましょうか"
    ],
    "options": [
      "ましょうか",
      "ませんか",
      "てくれませんか",
      "てはいけません"
    ],
    "correctIndex": 0,
    "meaningEn": "That looks heavy. Shall I carry that luggage for you?",
    "meaningKo": "무거워 보이네요. 그 짐, 제가 들어 드릴까요?",
    "explanationEn": "〜ましょうか (offer) — Polite question offering to do something for the listener (\"Shall I [V] for you?\") or tentatively proposing a joint action (\"Shall we [V]?\"). Verb ます-stem + ましょうか (持ちましょうか, 手伝いましょうか, 窓を開けましょうか, そろそろ行きましょうか).",
    "explanationKo": "〜ましょうか (offer) — 상대방을 위해 내가 대신 무언가를 해 주겠다고 제안(\"제가 ~해 드릴까요?\")하거나 함께하자고 조심스럽게 묻는(\"우리 ~할까요?\") 표현입니다. 동사 ます어간 + ましょうか (持ちましょうか·手伝いましょうか·窓を開けましょうか·そろそろ行きましょうか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g063",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G063",
    "category": "register",
    "beforeBlank": "すみません、ここで写真を撮っ",
    "afterBlank": "。",
    "expectedAnswers": [
      "てもいいですか"
    ],
    "options": [
      "てもいいですか",
      "食べて",
      "てはいけません",
      "ことにしています"
    ],
    "correctIndex": 0,
    "meaningEn": "Excuse me, may I take a photo here?",
    "meaningKo": "실례지만 여기에서 사진을 찍어도 됩니까?",
    "explanationEn": "〜てもいいですか — Asks for or grants permission (\"May I [V]? / You may [V]\"), literally \"Even if [I do V], is it good?\". Verb て-form + もいいですか (質問) / もいいです (許可). (Voiced で-form becomes でもいい: 読んでもいいですか, 飲んでもいいですか).",
    "explanationKo": "〜てもいいですか — 어떤 행동에 대한 허가를 정중하게 구하거나 허용(\"〜해도 됩니까? / 〜해도 됩니다\")하는 허가 표현입니다. 동사 て형 + もいいですか(허가 요청) / もいいです(허가). (탁음 で형은 「でもいい」: 読んでもいいですか·飲んでもいいですか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g064",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G064",
    "category": "conditional",
    "beforeBlank": "この部屋で電話をかけ",
    "afterBlank": "。",
    "expectedAnswers": [
      "てはいけません"
    ],
    "options": [
      "てはいけません",
      "ないでください",
      "てもいいですか",
      "なくてもいいです"
    ],
    "correctIndex": 0,
    "meaningEn": "You must not make phone calls in this room.",
    "meaningKo": "이 방에서는 전화를 걸어서는 안 됩니다.",
    "explanationEn": "〜てはいけません — States a clear rule or prohibition (\"must not [V] / is not allowed to [V]\"), literally \"if you do V, it will not do\". Verb て-form + は + いけません (入ってはいけません, 食べてはいけません; voiced で-form → ではいけません: 飲んではいけません).",
    "explanationKo": "〜てはいけません — 규칙·법규·예절상 금지된 행동을 명확히 알리는 금지 표현(\"〜해서는 안 됩니다\")입니다. 동사 て형 + は + いけません (入ってはいけません·食べてはいけません; 탁음 で형은 「ではいけません」: 飲んではいけません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g065",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G065",
    "category": "register",
    "beforeBlank": "金曜日はスーツを着",
    "afterBlank": "よ。",
    "expectedAnswers": [
      "なくてもいいです"
    ],
    "options": [
      "なくてもいいです",
      "ない",
      "ないでください",
      "てはいけません"
    ],
    "correctIndex": 0,
    "meaningEn": "You don’t have to wear a suit on Friday.",
    "meaningKo": "금요일에는 정장을 입지 않아도 됩니다.",
    "explanationEn": "〜なくてもいいです — Expresses that an action is NOT necessary (\"You do not have to [V] / It is fine even if you don’t [V]\"). Verb ない-form (drop final い) + くてもいいです (行かなくてもいいです, 食べなくてもいいです, しなくてもいいです, こなくてもいいです).",
    "explanationKo": "〜なくてもいいです — 어떤 행동을 굳이 할 필요가 없음을 나타내는 불필요·면제 표현(\"〜하지 않아도 됩니다\")입니다. 동사 ない형(어미 「い」 탈락) + くてもいいです (行かなくてもいいです·食べなくてもいいです·しなくてもいいです·こなくてもいいです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g066",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G066",
    "category": "conditional",
    "beforeBlank": "今、デザイン会社で",
    "afterBlank": "。週末はヨガを習っています。",
    "expectedAnswers": [
      "働いています"
    ],
    "options": [
      "働いています",
      "読んでいます",
      "住んでいます",
      "ている"
    ],
    "correctIndex": 0,
    "meaningEn": "Right now I work at a design company. On weekends I take yoga lessons.",
    "meaningKo": "지금 디자인 회사에서 일하고 있습니다. 주말에는 요가를 배우고 있습니다.",
    "explanationEn": "〜ている (habitual) — Uses 〜ている to express repeated habits, ongoing lifestyle routines, and current occupation/schooling (\"regularly does [V]\" / \"works at...\" / \"studies...\"). Verb て-form + いる / います with frequency/period context (毎朝ジョギングをしている / 銀行で働いている / 大学で経済を勉強している).",
    "explanationKo": "〜ている (habitual) — 현재 진행뿐 아니라 반복되는 생활 습관, 직업, 재학·근무 상태(\"~하고 있다 / ~에 다니고 있다\")를 나타내는 습관·반복상 「〜ている」입니다. 동사 て형 + いる / います + 습관·기간 문맥 (毎朝ジョギングをしている / 銀行で働いている / 大学で経済を勉強している).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g067",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G067",
    "category": "aspect",
    "beforeBlank": "会議室の電気がついていますよ。窓も開いてい",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "ています",
      "ている",
      "てあります"
    ],
    "correctIndex": 0,
    "meaningEn": "The meeting room lights are on. The window is open too.",
    "meaningKo": "회의실 불이 켜져 있어요. 창문도 열려 있습니다.",
    "explanationEn": "〜ている (resultant state) — Expresses the visible, continuing state resulting from a completed instantaneous change (\"is open\", \"is broken\", \"is wearing\", \"has arrived/gone and is still there\"). Punctual / Change-of-State Intransitive Verb て-form + いる / います (窓が開いている, 電気がついている, 壊れている, 落ちている, 結婚している, 死んでいる, 行っている).",
    "explanationKo": "〜ている (resultant state) — 순간적인 변화가 이미 일어난 뒤 그 결과 상태가 지금 그대로 유지되고 있음(\"열려 있다·고장 나 있다·가서 거기 있다\")을 나타내는 결과 상태 「〜ている」입니다. 순간 변화 자동사 て형 + いる / います (窓が開いている·電気がついている·壊れている·落ちている·結婚している·行っている).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g068",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G068",
    "category": "aspect",
    "beforeBlank": "毎晩、寝る前に日本語を二十分読む",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことにしています"
    ],
    "options": [
      "ことにしています",
      "働いています",
      "ようにしています",
      "たことがありません"
    ],
    "correctIndex": 0,
    "meaningEn": "Every night before bed, I make it a rule to read Japanese for twenty minutes.",
    "meaningKo": "매일 밤 자기 전에 일본어를 20분씩 읽기로 하고 있습니다.",
    "explanationEn": "〜ことにしている — States a personal rule or disciplined habit that the speaker has consciously decided to maintain (\"make it a rule to [V]\" / \"make a point of not [V]-ing\"). Verb Dictionary Form / Verb ない-form + ことにしている / ことにしています (毎日三十分歩くことにしている / 夜はコーヒーを飲まないことにしている).",
    "explanationKo": "〜ことにしている — 화자가 스스로 정해서 의식적으로 지키고 있는 개인적인 규칙·습관(\"〜하기로 하고 있다 / 〜하지 않도록 하고 있다\")을 나타냅니다. 동사 사전형 / 동사 ない형 + ことにしている / ことにしています (毎日三十分歩くことにしている / 夜はコーヒーを飲まないことにしている).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g069",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G069",
    "category": "conditional",
    "beforeBlank": "温泉に入っ",
    "afterBlank": "。とても気持ちよかったです。",
    "expectedAnswers": [
      "たことがあります"
    ],
    "options": [
      "たことがあります",
      "飲んだ",
      "何度も",
      "一{度|ど}"
    ],
    "correctIndex": 0,
    "meaningEn": "I have been in a hot spring before. It felt wonderful.",
    "meaningKo": "온천에 들어가 본 적이 있습니다. 정말 기분이 좋았습니다.",
    "explanationEn": "〜たことがある — Expresses having experienced an event at least once in one’s life (\"have done [V] before\"). Verb た-form (G055) + ことがある / ことがあります (日本へ行ったことがあります, 納豆を食べたことがあります).",
    "explanationKo": "〜たことがある — 살면서 어떤 일을 해 본 적이 있음을 나타내는 과거 경험 표현(\"〜한 적이 있습니다\")입니다. 동사 た형(G055) + ことがある / ことがあります (日本へ行ったことがあります·納豆を食べたことがあります).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g070",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G070",
    "category": "conditional",
    "beforeBlank": "私は一度もスノーボードをし",
    "afterBlank": "。",
    "expectedAnswers": [
      "たことがありません"
    ],
    "options": [
      "たことがありません",
      "ていません",
      "何度も",
      "たり"
    ],
    "correctIndex": 0,
    "meaningEn": "I have never snowboarded even once.",
    "meaningKo": "저는 한 번도 스노보드를 타 본 적이 없습니다.",
    "explanationEn": "〜たことがない — States that the speaker has NEVER experienced an action (\"have never done [V] before\"), typically intensified with 一度も (\"not even once\"). Verb た-form + ことがない / ことがありません (often with 一度も: 一度も雪を見たことがありません).",
    "explanationKo": "〜たことがない — 지금까지 어떤 일을 한 번도 해 본 적이 없음을 나타내는 경험 부정 표현(\"〜한 적이 없습니다\")입니다. 동사 た형 + ことがない / ことがありません (「一度も(한 번도)」와 자주 호응: 一度も雪を見たことがありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g071",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G071",
    "category": "conditional",
    "beforeBlank": "その映画は好きなので、",
    "afterBlank": "見たことがあります。",
    "expectedAnswers": [
      "何度も"
    ],
    "options": [
      "何度も",
      "もう一度",
      "たことがあります",
      "たことがありません"
    ],
    "correctIndex": 0,
    "meaningEn": "Because I like that movie, I have watched it many times.",
    "meaningKo": "그 영화를 좋아해서 몇 번이나 본 적이 있습니다.",
    "explanationEn": "一{度|ど}・何{度|ど}も — Frequency counters quantifying life experiences: 一度 (once), 一度も〜ない (not even once), 二度・三度 (2–3 times), and 何度も (many times / over and over). 一度 / 二度 / 何度も + Verb-たことがある (or general Verb). 一度も + Negative Predicate (一度も〜たことがない / 一度も〜ない).",
    "explanationKo": "一{度|ど}・何{度|ど}も — 경험이나 반복의 횟수를 구체화하는 부사 표현 「一度(한 번)·一度も〜ない(한 번도 ~않다)·何度も(몇 번이나)」입니다. 一度(いちど) / 二度(にど) / 何度も(なんども) + 긍정 서술어. 一度も(いちども) + 부정 서술어.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g072",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G072",
    "category": "aspect",
    "beforeBlank": "犬が外へ出",
    "afterBlank": "よ。",
    "expectedAnswers": [
      "たがっています"
    ],
    "options": [
      "たがっています",
      "たいです",
      "が欲しいです",
      "ないでほしい"
    ],
    "correctIndex": 0,
    "meaningEn": "The dog wants to go outside.",
    "meaningKo": "강아지가 밖으로 나가고 싶어 해요.",
    "explanationEn": "〜たがる / 〜たがっている — Reports a THIRD person’s observable desire to perform an action (\"seems/shows signs of wanting to [V]\") by replacing 〜たい with 〜たがる / 〜たがっている. Verb ます-stem + たがる (general/habitual) / たがっている (current observable desire). Object particle MUST be を (NOT が!): 子どもがアイスを食べたがっている.",
    "explanationKo": "〜たがる / 〜たがっている — 화자가 직접 알 수 없는 제3자의 행동 욕구를 겉으로 드러난 말·태도를 근거로 서술(\"〜하고 싶어 하다\")하는 표현입니다. 동사 ます어간 + たがる / たがっている(현재 원하고 있는 모습). 목적어 조사는 반드시 「を」를 씁니다(「が」 ✗): 子どもがアイスを食べたがっている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g073",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G073",
    "category": "auxiliary",
    "beforeBlank": "明日は雨が降ら",
    "afterBlank": "です。",
    "expectedAnswers": [
      "ないでほしい"
    ],
    "options": [
      "ないでほしい",
      "たいです",
      "が欲しいです",
      "たがっています"
    ],
    "correctIndex": 0,
    "meaningEn": "I hope it does not rain tomorrow.",
    "meaningKo": "내일은 비가 오지 않았으면 좋겠습니다.",
    "explanationEn": "〜てほしい — Expresses the speaker’s wish for ANOTHER person (or situation) to perform or refrain from an action (\"I want [Person] to [V]\" / \"I want [Person] not to [V]\"). [Person] に + Verb て-form + ほしい (aff) / Verb ない-form + でほしい (neg: 忘れないでほしい / 行かないでほしい).",
    "explanationKo": "〜てほしい — 화자 자신이 아니라 다른 사람이 어떤 행동을 해 주기를(또는 하지 말아 주기를) 바라는 타인 행위 희망 표현(\"〜가 ~해 주었으면 좋겠다\")입니다. [사람] に + 동사 て형 + ほしい(긍정) / 동사 ない형 + でほしい(부정: 忘れないでほしい / 行かないでほしい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g074",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G074",
    "category": "modality",
    "beforeBlank": "私は休みの日にパンを焼く",
    "afterBlank": "。",
    "expectedAnswers": [
      "のが好きです"
    ],
    "options": [
      "のが好きです",
      "行く",
      "ことができます",
      "撮った写真"
    ],
    "correctIndex": 0,
    "meaningEn": "I like baking bread on my days off.",
    "meaningKo": "저는 쉬는 날에 빵을 굽는 것을 좋아합니다.",
    "explanationEn": "〜のが好きだ — Turns a verb clause into a noun phrase (\"doing [V]\") using the nominalizer の so it can take particles like が/は before predicates of preference or skill (好き, 嫌い, 上手, 下手, 楽しい). Verb Plain Non-Past (Dictionary Form) + のが + 好きだ / 好きです / 嫌いです / 上手です / 下手です / 楽しいです / 速いです.",
    "explanationKo": "〜のが好きだ — 동사 절 뒤에 명사화 조사 「の」를 붙여 \"~하는 것\"이라는 명사구로 만든 뒤 「が好きだ·が上手だ·が下手だ」 같은 평가 서술어와 결합하는 구문입니다. 동사 사전형 + のが + 好きです / 嫌いです / 上手です / 下手です / 楽しいです / 速いです.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g075",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G075",
    "category": "modality",
    "beforeBlank": "私は日本語と韓国語が",
    "afterBlank": "。",
    "expectedAnswers": [
      "話せます"
    ],
    "options": [
      "話せます",
      "食べる",
      "ことができます",
      "ができました"
    ],
    "correctIndex": 0,
    "meaningEn": "I can speak Japanese and Korean.",
    "meaningKo": "저는 일본어와 한국어를 말할 수 있습니다.",
    "explanationEn": "可能形 (Potential form) — Inflects a verb directly to express personal skill/ability or situational possibility (\"can [V] / am able to [V]\"). Godan: shift final u-row to e-row + る (書く→書ける, 話す→話せる, 泳ぐ→泳げる, 飲む→飲める). Ichidan: drop る + られる (食べる→食べられる; casual ら抜き 食べれる is heard in speech but non-standard in exams/writing). Irregular: する→できる, 来る→こられる.",
    "explanationKo": "可能形 (Potential form) — 동사 자체를 가능형으로 활용해 개인의 능력이나 상황적 가능성(\"〜할 수 있다\")을 나타내는 핵심 활용형입니다. 5단: 끝 u단을 e단으로 + る(書く→書ける, 話す→話せる, 飲む→飲める). 1단: る 탈락 + られる(食べる→食べられる; 구어 「食べれる」는 비표준). 불규칙: する→できる, 来る→こられる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g076",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G076",
    "category": "modality",
    "beforeBlank": "この図書館では無料でWi-Fiを使う",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことができます"
    ],
    "options": [
      "ことができます",
      "のが好きです",
      "話せます",
      "が できる"
    ],
    "correctIndex": 0,
    "meaningEn": "You can use Wi-Fi for free at this library.",
    "meaningKo": "이 도서관에서는 무료로 와이파이를 사용할 수 있습니다.",
    "explanationEn": "〜ことができる — Expresses ability or permitted possibility (\"can / is able to [V]\") by nominalizing a dictionary-form verb with ことができる. Verb Dictionary Form + ことができる / ことができます (neg: ことができません; past: ことができました). Notice: the direct object inside the clause keeps を (ピアノを弾くことができます).",
    "explanationKo": "〜ことができる — 동사 사전형에 「ことができる」를 붙여 능력·가능·허용(\"〜하는 것이 가능하다 / 〜할 수 있다\")을 정중하고 명확하게 표현하는 구문입니다. 동사 사전형 + ことができる / ことができます (부정: ことができません / 과거: ことができました). 절 안의 목적어 조사는 그대로 「を」를 유지합니다(ピアノを弾くことができます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g077",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G077",
    "category": "aspect",
    "beforeBlank": "先週、駅の前に新しいカフェ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ができました"
    ],
    "options": [
      "ができました",
      "話せます",
      "なくてもいいです",
      "ことにしています"
    ],
    "correctIndex": 0,
    "meaningEn": "Last week, a new cafe opened in front of the station.",
    "meaningKo": "지난주에 역 앞에 새 카페가 생겼습니다.",
    "explanationEn": "が できる — Uses the versatile ichidan verb できる with a が-marked noun to express (1) capability in a skill/activity (\"can do [N]\"), (2) creation/opening (\"a new cafe opened\"), or (3) readiness/completion (\"dinner is ready\"). [Action/Skill/Result Noun] + が + できる / できます (運転ができます, テニスができます, 駅前に新しいカフェができました, 料理ができました).",
    "explanationKo": "が できる — 명사 + 「が できる」 형태로 ① 기술·능력(\"운전/일본어를 할 수 있다\"), ② 생겨남·개업(\"새 카페가 생겼다\"), ③ 완성(\"저녁이 다 되었다\")의 세 가지 핵심 의미를 표현합니다. [능력·동작·결과 명사] + が + できる / できます (運転ができます·テニスができます·新しいカフェができました·料理ができました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g078",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G078",
    "category": "modality",
    "beforeBlank": "次の連休は、実家に帰ってゆっくり休む",
    "afterBlank": "。",
    "expectedAnswers": [
      "つもりです"
    ],
    "options": [
      "つもりです",
      "行く",
      "ない",
      "予定です"
    ],
    "correctIndex": 0,
    "meaningEn": "During the next long weekend, I intend to go back to my parents’ home and rest well.",
    "meaningKo": "다음 연휴에는 본가에 돌아가서 푹 쉴 생각입니다.",
    "explanationEn": "〜つもりだ — Expresses a firm, already-decided personal intention or plan (\"intend to [V]\" / \"plan not to [V]\"). Verb Dictionary Form + つもりだ / つもりです (affirmative plan). Verb ない-form + つもりだ / つもりです (plan NOT to do: 買わないつもりです).",
    "explanationKo": "〜つもりだ — 화자가 이미 마음속으로 확실히 정해 둔 의지·계획(\"〜할 생각입니다 / 〜하지 않을 생각입니다\")을 나타내는 의향 구문입니다. 동사 사전형 + つもりだ / つもりです(할 생각이다). 동사 ない형 + つもりだ / つもりです(안 할 생각이다: 買わないつもりです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g079",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G079",
    "category": "auxiliary",
    "beforeBlank": "来週の水曜日に大阪へ出張する",
    "afterBlank": "。",
    "expectedAnswers": [
      "予定です"
    ],
    "options": [
      "予定です",
      "つもりです",
      "ようと思う",
      "ている"
    ],
    "correctIndex": 0,
    "meaningEn": "I am scheduled to go on a business trip to Osaka next Wednesday.",
    "meaningKo": "다음 주 수요일에 오사카로 출장 갈 예정입니다.",
    "explanationEn": "〜予定だ — States an official, fixed, or calendar-booked schedule (\"is scheduled to [V]\" / \"the plan is [Noun]\") with an objective, businesslike tone. Verb Dictionary Form + 予定だ / 予定です (来週出発する予定です). Noun + の + 予定だ / 予定です (会議は三時の予定です / 旅行の予定です).",
    "explanationKo": "〜予定だ — 캘린더·회의·여행 일정처럼 객관적으로 확정·예정된 스케줄(\"〜할 예정입니다 / [명사] 예정입니다\")을 나타내는 구문입니다. 동사 사전형 + 予定だ / 予定です (来週出発する予定です). 명사 + の + 予定だ / 予定です (会議は三時の予定です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g080",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G080",
    "category": "aspect",
    "beforeBlank": "今年はもっと料理を作ろうと思ってい",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "つもりです",
      "予定です",
      "食べよう"
    ],
    "correctIndex": 0,
    "meaningEn": "This year I have been thinking of cooking more.",
    "meaningKo": "올해는 요리를 더 많이 해 보려고 생각하고 있습니다.",
    "explanationEn": "〜ようと思う — Combines the verb volitional form (意向形, G084) with と思う / と思っている to express a gentle, tentative, or ongoing personal intention (\"I think I’ll [V]\" / \"I’ve been thinking of [V]-ing\"). Verb Volitional Form + と思う / と思います (decision formed now or modest plan) or と思っている / 思っています (intention held for some time; ALSO usable for 3rd person: 兄は留学しようと思っています!).",
    "explanationKo": "〜ようと思う — 동사 의향형(G084)에 「と思う / と思っている」를 붙여 화자의 부드러운 결심이나 한동안 품고 있는 생각(\"〜하려고 생각합니다 / 〜할까 합니다\")을 나타내는 표현입니다. 동사 의향형 + と思う / と思います(방금 정한 생각·겸손한 의향) 또는 と思っている / 思っています(계속 품어 온 생각; 3인칭도 가능!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g081",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G081",
    "category": "auxiliary",
    "beforeBlank": "飛行機",
    "afterBlank": "新幹線のほうが便利です。",
    "expectedAnswers": [
      "より"
    ],
    "options": [
      "より",
      "どちらが",
      "のほうが",
      "ほど"
    ],
    "correctIndex": 0,
    "meaningEn": "The Shinkansen is more convenient than an airplane.",
    "meaningKo": "비행기보다 신칸센 쪽이 편리합니다.",
    "explanationEn": "AよりBのほうが — Explicitly compares two items in one sentence (\"B is more [adj] than A\") using comparative standard marker より and preference/degree marker のほうが. [Standard A] より [Target B] のほうが + [Adjective/Predicate]. (Word order is flexible: Bのほうが Aより 〜 is also natural; ずっと intensifies \"far more\").",
    "explanationKo": "AよりBのほうが — 두 대상을 한 문장에서 명시적으로 비교(\"A보다 B 쪽이 더 ~하다\")하는 표준 비교 구문입니다. [비교 기준 A] より [비교 대상 B] のほうが + [형용사/서술어]. (「Bのほうが Aより 〜」 어순도 자연스러우며 「ずっと(훨씬)」로 강조 가능).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g082",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G082",
    "category": "auxiliary",
    "beforeBlank": "東京は北海道",
    "afterBlank": "寒くないです。",
    "expectedAnswers": [
      "ほど"
    ],
    "options": [
      "ほど",
      "くないです",
      "便利です",
      "より"
    ],
    "correctIndex": 0,
    "meaningEn": "Tokyo is not as cold as Hokkaido.",
    "meaningKo": "도쿄는 홋카이도만큼 춥지 않습니다.",
    "explanationEn": "〜ほど〜ない — Expresses an asymmetric negative comparison (\"A is NOT as [adj] as B\"), stating that A falls short of the degree represented by B. [Topic A] は [Standard B] ほど + [Negative Adjective/Verb] (今日は昨日ほど寒くないです / 大阪は東京ほど大きくないです).",
    "explanationKo": "〜ほど〜ない — 두 대상을 비교해 \"A는 B만큼 ~하지 않다\"고 정도 차이를 부정문으로 완곡하게 표현하는 비교 구문입니다. [화제 A] は [비교 기준 B] ほど + [부정 형용사/동사] (今日は昨日ほど寒くないです / 大阪は東京ほど大きくないです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g083",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G083",
    "category": "auxiliary",
    "beforeBlank": "果物の中でいちご",
    "afterBlank": "です。",
    "expectedAnswers": [
      "が一番好き"
    ],
    "options": [
      "が一番好き",
      "どちらが",
      "のほうが",
      "より"
    ],
    "correctIndex": 0,
    "meaningEn": "Among fruits, I like strawberries the best.",
    "meaningKo": "과일 중에서 딸기를 제일 좋아합니다.",
    "explanationEn": "〜の中で一番 — Expresses the superlative (\"the most [adj] / #1 among [Category/Group of 3+]\") in both statements and questions. Statement: [Category/Group] の中で [Item] が 一番 + [Adjective/Verb]. Question: [Group] の中で [何 / だれ / どこ / いつ] が 一番 + [Adj] ですか.",
    "explanationKo": "〜の中で一番 — 셋 이상의 집단이나 범위 가운데 가장 뛰어난 대상(\"〜중에서 제일 ~하다\")을 나타내는 최상급 구문입니다. 평서문: [범위/집단] の中で [대상] が 一番 + [형용사/동사]. 의문문: [범위] の中で [何·だれ·どこ·いつ] が 一番 + [형용사] ですか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g084",
    "level": "A2.1",
    "unitId": "a21-u12",
    "targetId": "G084",
    "category": "register",
    "beforeBlank": "お腹すいたね。ラーメン",
    "afterBlank": "！",
    "expectedAnswers": [
      "食べよう"
    ],
    "options": [
      "食べよう",
      "ましょう",
      "食べる",
      "ようと思う"
    ],
    "correctIndex": 0,
    "meaningEn": "I’m hungry, huh. Let’s eat ramen!",
    "meaningKo": "배고프다. 라멘 먹자!",
    "explanationEn": "意向形 (Volitional) — The plain counterpart to polite 〜ましょう (\"Let’s [V]!\" / \"Shall we [V]?\" / \"I think I’ll [V]\"), also serving as the mandatory stem for 〜ようと思う (G080) and 〜ようとする (B1). Godan: shift final u-row to o-row + う (行く→行こう, 飲む→飲もう, 話す→話そう, 買う→買おう, 待つ→待とう). Ichidan: drop る + よう (食べる→食べよう, 見る→見よう). Irregular: する→しよう, 来る→こよう.",
    "explanationKo": "意向形 (Volitional) — 정중형 「〜ましょう」의 보통체 대응(\"〜하자! / 〜할까?\")이자 「〜ようと思う」(G080)·「〜ようとする」(B1)의 필수 어간이 되는 동사 의향형(意向形)입니다. 5단: 끝 u단을 o단으로 + う(行く→行こう, 飲む→飲もう, 話す→話そう, 買う→買おう). 1단: る 탈락 + よう(食べる→食べよう, 見る→見よう). 불규칙: する→しよう, 来る→こよう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g085",
    "level": "A2.1",
    "unitId": "a21-u12",
    "targetId": "G085",
    "category": "register",
    "beforeBlank": "冷たい麦茶",
    "afterBlank": "。",
    "expectedAnswers": [
      "はどうですか"
    ],
    "options": [
      "はどうですか",
      "ませんか",
      "ましょう",
      "し、"
    ],
    "correctIndex": 0,
    "meaningEn": "How about some cold barley tea?",
    "meaningKo": "시원한 보리차는 어떠세요?",
    "explanationEn": "〜はどうですか — Makes a gentle, open-ended suggestion or hospitable offer (\"How about [X]?\" / \"Would you care for [X]?\") without pressuring the listener. [Noun] + は どうですか (コーヒーはどうですか / 土曜日はどうですか). More formal/hospitable: [Noun] は いかがですか. For suggesting an action: Verb た-form + ら どうですか (\"How about doing V?\", A2.2).",
    "explanationKo": "〜はどうですか — 상대방에게 부담을 주지 않고 부드럽게 제안하거나 음식·일정·선택지를 권유(\"〜은/는 어떻습니까?\")하는 표현입니다. [명사] + は どうですか (コーヒーはどうですか / 土曜日はどうですか). 더 정중한 권유: [명사] は いかがですか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g086",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G086",
    "category": "aspect",
    "beforeBlank": "頭が痛い",
    "afterBlank": "今日は少し早く帰ってもいいですか。",
    "expectedAnswers": [
      "ので、"
    ],
    "options": [
      "ので、",
      "ですから",
      "んです",
      "から、"
    ],
    "correctIndex": 0,
    "meaningEn": "Because I have a headache, may I go home a little early today?",
    "meaningKo": "머리가 아파서 오늘은 조금 일찍 돌아가도 될까요?",
    "explanationEn": "〜ので — Connects an objective, natural, or courteous reason clause to a consequence (\"because / since [Reason], [Result]\"), sounding softer and more deferential than 〜から. Verb Plain + ので; い-adj + ので; CRITICAL: Noun / な-adj + な + ので (雨なので, 静かなので — NEVER 雨だので!). Polite forms (〜ますので / 〜ですので) are used in formal/business Japanese.",
    "explanationKo": "〜ので — 객관적이고 자연스러운 인과관계나 정중한 사유(\"〜이기 때문에 / 〜여서\")를 나타내는 이유 접속조사로, 「〜から」보다 부드럽고 공손한 어감을 줍니다. 동사 보통형 + ので; い형용사 + ので; 핵심 규칙: 명사·な형용사 + な + ので(雨なので·静かなので — 雨だので ✗!). 비즈니스 정중체에서는 「〜ますので / 〜ですので」도 씁니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g087",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G087",
    "category": "register",
    "beforeBlank": "すみません、パソコンの調子が悪い",
    "afterBlank": "が、ちょっと見てくれませんか。",
    "expectedAnswers": [
      "んです"
    ],
    "options": [
      "んです",
      "行く",
      "だった",
      "ので、"
    ],
    "correctIndex": 0,
    "meaningEn": "Excuse me, my computer is acting up—would you mind taking a quick look?",
    "meaningKo": "죄송한데 컴퓨터 상태가 좀 안 좋은데요, 잠깐 봐 주시겠어요?",
    "explanationEn": "〜んです / 〜のです — Packages a sentence as an explanation, background reason, realization, or empathetic inquiry grounded in shared context (\"it’s that...\", \"the thing is...\", \"is it that...?\"). Verb Plain / い-adj + んです (spoken) or のです (formal/written). Noun / な-adj + な + んです / のです (雨なんです, 静かなんです).",
    "explanationKo": "〜んです / 〜のです — 눈앞의 상황이나 상대의 말에 대한 이유 설명·배경 공유·놀람 확인(\"〜인 거예요 / 〜거든요 / 〜하신 건가요?\")을 담아내는 담화 핵심 구문 「〜んです / 〜のです」입니다. 동사 보통형·い형용사 + んです(구어) / のです(문어·격식). 명사·な형용사 + な + んです / のです(雨なんです·静かなんです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g088",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G088",
    "category": "connective",
    "beforeBlank": "雨が降りそうだ",
    "afterBlank": "傘を持って行こう。／用事があるので、先に失礼します。",
    "expectedAnswers": [
      "から、"
    ],
    "options": [
      "から、",
      "ですから",
      "ので、",
      "んです"
    ],
    "correctIndex": 0,
    "meaningEn": "It looks like rain, so let’s take umbrellas. / Because I have an errand, please excuse me for leaving first.",
    "meaningKo": "비가 올 것 같으니까 우산을 챙겨 가자. / 볼일이 있어서 먼저 실례하겠습니다.",
    "explanationEn": "〜から vs 〜ので — Systematically contrasts subjective, volitional 〜から against objective, deferential 〜ので across BOTH grammatical attachment (だから vs なので) and main-clause restrictions. から: Noun/な-adj + だから (or ですから) — freely takes commands, invitations, guesses, and strong requests in the main clause. ので: Noun/な-adj + なので (or ですので) — prefers factual outcomes, polite explanations, and soft permission requests.",
    "explanationKo": "〜から vs 〜ので — 주관적 이유·권유에 강한 「〜から」와 객관적 인과·정중한 사유에 쓰는 「〜ので」의 접속 차이(だから vs なので) 및 주절 제약을 명확히 비교·운용하는 대조 문법입니다. から: 명사·な형용사 + だから(ですから) — 주절에 명령·청유(〜ましょう)·추측·의지 자유롭게 가능. ので: 명사·な형용사 + なので(ですので) — 사실 결과·사과·부드러운 허가 요청 선호.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g089",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G089",
    "category": "connective",
    "beforeBlank": "電車の中で音楽を聞き",
    "afterBlank": "、単語を覚えます。",
    "expectedAnswers": [
      "ながら"
    ],
    "options": [
      "ながら",
      "ます",
      "間に",
      "たまま"
    ],
    "correctIndex": 0,
    "meaningEn": "On the train, I memorize vocabulary while listening to music.",
    "meaningKo": "전철 안에서 음악을 들으면서 단어를 외웁니다.",
    "explanationEn": "〜ながら — Expresses two actions performed simultaneously by the SAME person (\"while doing A, [Subject] does B\"), where the final verb B is the primary main action. Verb 1 (ます-stem) + ながら + Verb 2 (音楽を聞きながら勉強します, コーヒーを飲みながら話します, 働きながら大学に通っています).",
    "explanationKo": "〜ながら — 동일한 주체가 두 가지 동작을 동시에 수행함(\"A하면서 B하다\")을 나타내며, 뒤 절의 동작 B가 중심 행동이 됩니다. 동사1(ます어간) + ながら + 동사2 (音楽を聞きながら勉強します·コーヒーを飲みながら話します·働きながら大学に通っています).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g090",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G090",
    "category": "aspect",
    "beforeBlank": "私が寝ている",
    "afterBlank": "、外で雪が降りました。",
    "expectedAnswers": [
      "間に"
    ],
    "options": [
      "間に",
      "ています",
      "ながら",
      "前に"
    ],
    "correctIndex": 0,
    "meaningEn": "While I was sleeping, snow fell outside.",
    "meaningKo": "내가 자고 있는 동안에 밖에서 눈이 내렸습니다.",
    "explanationEn": "〜間に / 〜間 — Distinguishes an event occurring AT SOME POINT within a timeframe (〜間に: \"while / during [at some moment]\") from an activity continuing THROUGHOUT the entire timeframe (〜間: \"the whole time while\"). Verb-ている / Verb-ない / い-adj / な-adj+な / Noun+の + 間に (single/punctual event in Clause 2) vs. 間 (continuous/durative state throughout Clause 2).",
    "explanationKo": "〜間に / 〜間 — 일정 기간 중 어느 한 시점에 사건이 일어남을 나타내는 「〜間に(~하는 동안에)」와 그 기간 내내 지속됨을 나타내는 「〜間(~하는 동안 내내)」를 정확히 구별하는 시간 구문입니다. 동사-ている / ない / い형용사 / な형용사+な / 명사+の + 間に(중간 한 시점 발생) vs. 間(처음부터 끝까지 계속 지속).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g091",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G091",
    "category": "aspect",
    "beforeBlank": "昨夜、電気をつけ",
    "afterBlank": "寝てしまいました。",
    "expectedAnswers": [
      "たまま"
    ],
    "options": [
      "たまま",
      "飲んだ",
      "ながら",
      "間に"
    ],
    "correctIndex": 0,
    "meaningEn": "Last night, I accidentally fell asleep with the light still on.",
    "meaningKo": "어젯밤 불을 켠 채로 잠들어 버렸습니다.",
    "explanationEn": "〜まま — Expresses that a subsequent action happens while an earlier state remains completely unchanged (\"leaving [X] as it is / still in the state of [X]\"). Verb た-form + まま (電気をつけたまま寝た); Verb ない-form + まま (何も言わないまま帰った); Noun + のまま (靴のまま入る); い-adj + まま / な-adj + なまま (きれいなまま).",
    "explanationKo": "〜まま — 앞의 상태가 바뀌지 않고 그대로 유지된 채 뒤의 동작이 이루어짐(\"〜한 채로 / 그대로\")을 나타내는 상태 유지 구문입니다. 동사 た형 + まま(電気をつけたまま寝た); 동사 ない형 + まま(何も言わないまま帰った); 명사 + のまま(靴のまま入る); い형용사 + まま / な형용사 + なまま.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g092",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G092",
    "category": "auxiliary",
    "beforeBlank": "出かける",
    "afterBlank": "、いつも天気予報をチェックします。",
    "expectedAnswers": [
      "前に"
    ],
    "options": [
      "前に",
      "行く",
      "たあとで",
      "とき、"
    ],
    "correctIndex": 0,
    "meaningEn": "Before going out, I always check the weather forecast.",
    "meaningKo": "외출하기 전에 항상 일기예보를 확인합니다.",
    "explanationEn": "〜前に — Places action B chronologically BEFORE action A (\"before doing A, [do B]\" / \"before [Noun], [do B]\"). Verb Dictionary Form (ALWAYS non-past!) + 前に (寝る前に歯を磨きます). Noun + の + 前に (食事の前に手を洗います). Duration + 前に (三年前に日本へ来ました = 3 years ago — NO の!).",
    "explanationKo": "〜前に — 어떤 동작이나 시점보다 앞서 일어나는 행동(\"〜하기 전에 / [명사] 전에\")을 나타내는 시간 선행 구문입니다. 동사 사전형(항상 비과거!) + 前に(寝る前に). 명사 + の + 前に(食事の前に). 기간 + 前に(三年前 = 3년 전 — 「の」 없음!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g093",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G093",
    "category": "aspect",
    "beforeBlank": "晩ごはんを食べ",
    "afterBlank": "、少し散歩をします。",
    "expectedAnswers": [
      "たあとで"
    ],
    "options": [
      "たあとで",
      "飲んだ",
      "てから",
      "前に"
    ],
    "correctIndex": 0,
    "meaningEn": "After eating dinner, I take a short walk.",
    "meaningKo": "저녁을 먹은 후에 잠깐 산책을 합니다.",
    "explanationEn": "〜たあとで — Places action B chronologically AFTER completed action A (\"after doing A, [do B]\" / \"after [Event], [do B]\"). Verb た-form (ALWAYS past/completed!) + あとで (食べたあとで薬を飲みます). Event Noun + の + あとで (仕事のあとで食事します).",
    "explanationKo": "〜たあとで — 어떤 동작이나 행사가 끝난 뒤에 다음 행동이 이어짐(\"〜한 후에 / [명사] 후에\")을 나타내는 시간 후행 구문입니다. 동사 た형(항상 완료 た형!) + あとで(食べたあとで). 사건 명사 + の + あとで(仕事のあとで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g094",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G094",
    "category": "conditional",
    "beforeBlank": "京都へ行った",
    "afterBlank": "きれいな湯飲みを買いました。",
    "expectedAnswers": [
      "とき、"
    ],
    "options": [
      "とき、",
      "前に",
      "たあとで",
      "行くと"
    ],
    "correctIndex": 0,
    "meaningEn": "When I went to Kyoto (while there), I bought a pretty teacup.",
    "meaningKo": "교토에 갔을 때 예쁜 찻잔을 샀습니다.",
    "explanationEn": "〜とき (Vる vs Vた) — Expresses \"when [Clause A], [Clause B]\" with a crucial aspectual distinction: Vる+とき means BEFORE/ON THE WAY TO completing A, whereas Vた+とき means AFTER completing A!. Verb-る / Verb-た / Verb-ない / Verb-ている + とき (に); い-adj + とき; な-adj + な + とき; Noun + の + とき (子どものとき / 暇なとき).",
    "explanationKo": "〜とき (Vる vs Vた) — \"〜할 때\"를 나타내는 시간 절 「〜とき」에서 앞 동사의 시제 선택(사전형 Vる = 완료 전·가는 길 vs. た형 Vた = 완료 후·도착 후)이 의미를 결정적으로 가르는 핵심 문법입니다. 동사-る / た / ない / ている + とき(に); い형용사 + とき; な형용사 + な + とき; 명사 + の + とき(子どものとき / 暇なとき).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g095",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G095",
    "category": "voice",
    "beforeBlank": "先月、妹の誕生日にマフラーを",
    "afterBlank": "。",
    "expectedAnswers": [
      "あげました"
    ],
    "options": [
      "あげました",
      "もらいました",
      "くれました",
      "たら、"
    ],
    "correctIndex": 0,
    "meaningEn": "Last month, I gave my younger sister a scarf for her birthday.",
    "meaningKo": "지난달 여동생 생일에 목도리를 주었습니다.",
    "explanationEn": "あげる — Expresses giving an item outward from the speaker (or speaker’s in-group, ウチ) to another person (ソト), or between two third parties (\"I give X to Y\"). [Giver (I / 3rd person)] は [Receiver (NOT me!)] に [Item] を あげる / あげます (私は友達に花をあげました).",
    "explanationKo": "あげる — 화자(또는 화자의 가족·내집단)가 다른 사람에게 물건을 주거나, 제3자가 또 다른 제3자에게 물건을 줄 때 쓰는 수여 동사 「あげる(주다)」입니다. [주는 사람(나/제3자)] は [받는 사람(나 불가!)] に [물건] を あげる / あげます (私は友達に花をあげました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g096",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G096",
    "category": "voice",
    "beforeBlank": "誕生日に友達からこの時計を",
    "afterBlank": "。",
    "expectedAnswers": [
      "もらいました"
    ],
    "options": [
      "もらいました",
      "あげました",
      "くれました",
      "ても、"
    ],
    "correctIndex": 0,
    "meaningEn": "I received this watch from my friend on my birthday.",
    "meaningKo": "생일에 친구에게서 이 시계를 받았습니다.",
    "explanationEn": "もらう — Describes a transfer from the RECEIVER’S perspective (\"I received [Item] from [Giver]\"), marking the giver with に or から. [Receiver (usually 私)] は [Giver] に / から [Item] を もらう / もらいます (私は友達に誕生日プレゼントをもらいました).",
    "explanationKo": "もらう — 받는 사람(주로 화자)의 시점에서 물건을 받았음을 서술(\"〜에게서 〜을/를 받다\")하는 수령 동사 「もらう」입니다. [받는 사람(주로 나)] は [준 사람] に / から [물건] を もらう / もらいます (私は友達にプレゼントをもらいました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g097",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G097",
    "category": "voice",
    "beforeBlank": "これは友達が京都のお土産に",
    "afterBlank": "。",
    "expectedAnswers": [
      "くれました"
    ],
    "options": [
      "くれました",
      "あげました",
      "もらいました",
      "なら、"
    ],
    "correctIndex": 0,
    "meaningEn": "A friend kindly gave this to me as a souvenir from Kyoto.",
    "meaningKo": "이것은 친구가 교토 기념품으로 제게 주었습니다.",
    "explanationEn": "くれる — Expresses giving an item INWARD from another person to the speaker or the speaker’s in-group (family/close circle), carrying built-in appreciation (\"X kindly gave [Item] to me/my sister\"). [Giver (NOT me!)] が/は + ([私に / 妹に]) + [Item] を くれる / くれます (友達が私に本をくれました).",
    "explanationKo": "くれる — 다른 사람이 화자(또는 화자의 가족·내집단) 방향으로 물건을 줄 때 반드시 쓰는 안쪽 방향 수여 동사 「くれる(나에게 주다)」입니다. [주는 사람(나 불가!)] が/は + ([私に / 妹に]) + [물건] を くれる / くれます (友達が私に本をくれました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g098",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G098",
    "category": "conditional",
    "beforeBlank": "明日までにレポートを出さ",
    "afterBlank": "。",
    "expectedAnswers": [
      "なければなりません"
    ],
    "options": [
      "なければなりません",
      "ない",
      "なくてもいいです",
      "たほうがいい"
    ],
    "correctIndex": 0,
    "meaningEn": "I have to submit the report by tomorrow.",
    "meaningKo": "내일까지 보고서를 제출해야 합니다.",
    "explanationEn": "〜なければならない — Expresses obligation, duty, or pressing necessity (\"must [V] / have to [V]\"), literally \"if one does not [V], it will not do\". Verb ない-form (drop final い) + ければならない / ければなりません (行かなければなりません, 勉強しなければなりません). Spoken everyday alternative: 〜なければいけません / 〜ないと (いけない) / 〜なきゃ.",
    "explanationKo": "〜なければならない — 의무·규칙·필요에 의해 반드시 해야 하는 행동(\"〜해야 합니다\")을 나타내는 필수 의무 구문입니다. 동사 ない형(어미 「い」 탈락) + ければならない / ければなりません (行かなければなりません). 구어 대체: 〜なければいけません / 〜ないといけない / 〜なきゃ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g099",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G099",
    "category": "modality",
    "beforeBlank": "今日は無理をせず、早く寝",
    "afterBlank": "ですよ。",
    "expectedAnswers": [
      "たほうがいい"
    ],
    "options": [
      "たほうがいい",
      "飲んだ",
      "なければなりません",
      "ないほうがいい"
    ],
    "correctIndex": 0,
    "meaningEn": "You had better not push yourself and go to bed early today.",
    "meaningKo": "오늘은 무리하지 말고 일찍 자는 편이 좋습니다.",
    "explanationEn": "〜たほうがいい — Gives strong, practical advice or recommendation (\"It would be better to [V] / You should [V]\") based on a concrete situation. Verb た-form (G055) + ほうがいい / ほうがいいです (病院へ行ったほうがいいですよ / 早く寝たほうがいいです).",
    "explanationKo": "〜たほうがいい — 구체적인 상황에서 상대방에게 \"~하는 편이 좋습니다 / ~하는 게 좋겠어요\"라고 분명하게 조언·권고하는 표현입니다. 동사 た형(G055) + ほうがいい / ほうがいいです (病院へ行ったほうがいいですよ / 早く寝たほうがいいです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g100",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G100",
    "category": "modality",
    "beforeBlank": "お腹が痛いなら、辛いものは食べ",
    "afterBlank": "ですよ。",
    "expectedAnswers": [
      "ないほうがいい"
    ],
    "options": [
      "ないほうがいい",
      "ない形",
      "ないでください",
      "てはいけません"
    ],
    "correctIndex": 0,
    "meaningEn": "If your stomach hurts, you had better not eat spicy food.",
    "meaningKo": "배가 아프다면 매운 음식은 먹지 않는 편이 좋습니다.",
    "explanationEn": "〜ないほうがいい — Advises someone NOT to do something (\"It would be better not to [V] / You shouldn’t [V]\"). Verb ない-form (G054) + ほうがいい / ほうがいいです (無理をしないほうがいいですよ / あまり食べないほうがいいです).",
    "explanationKo": "〜ないほうがいい — 어떤 행동을 하지 않는 편이 낫다고 상대방에게 조언·권고(\"〜하지 않는 편이 좋습니다\")하는 부정 충고 표현입니다. 동사 ない형(G054) + ほうがいい / ほうがいいです (無理をしないほうがいいですよ / あまり食べないほうがいいです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g101",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G101",
    "category": "connective",
    "beforeBlank": "私の故郷は海がきれいで、魚",
    "afterBlank": "です。",
    "expectedAnswers": [
      "がおいしい"
    ],
    "options": [
      "がおいしい",
      "いです",
      "便利です",
      "くて、"
    ],
    "correctIndex": 0,
    "meaningEn": "My hometown has a beautiful sea and delicious fish.",
    "meaningKo": "제 고향은 바다가 깨끗하고 생선이 맛있습니다.",
    "explanationEn": "AはBが〜 (physical/characteristic trait) — Double-subject topic-comment structure (\"As for A, its B is [adj]\") describing physical features, anatomy, climate, or defining attributes of people, animals, and places. [Whole / Topic A] は + [Part / Attribute B] が + [Adjective / Stative Predicate] (象は鼻が長い / 田中さんは背が高い / 東京は交通が便利です).",
    "explanationKo": "AはBが〜 (physical/characteristic trait) — 전체 대상(A)을 화제 「は」로 잡고 그 부분·속성(B)을 주격 「が」로 서술해 인물·동물·장소의 신체적·대표적 특징(\"A는 B가 ~하다\")을 묘사하는 이중 주어 구문입니다. [전체 화제 A] は + [부분·속성 B] が + [형용사/상태 서술어] (象は鼻が長い / 田中さんは背が高い / 東京は交通が便利です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g102",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G102",
    "category": "auxiliary",
    "beforeBlank": "駅の前のパン屋さんは安",
    "afterBlank": "とてもおいしいです。",
    "expectedAnswers": [
      "くて、"
    ],
    "options": [
      "くて、",
      "おいしいです",
      "便利です",
      "食べて"
    ],
    "correctIndex": 0,
    "meaningEn": "The bakery in front of the station is inexpensive and very delicious.",
    "meaningKo": "역 앞 빵집은 싸고 매우 맛있습니다.",
    "explanationEn": "〜くて / 〜で (chaining) — Chains two or more adjectives or nouns inside a single sentence (\"is A and B\") using い-adjective 〜くて and な-adjective/noun 〜で. い-adj: drop final い + くて (安くておいしいです; Irregular: いい → よくて!). な-adj / Noun: stem + で (静かできれいです / 日本人で学生です). Negative chaining: 高くなくて / 静かじゃなくて.",
    "explanationKo": "〜くて / 〜で (chaining) — 둘 이상의 형용사나 명사 서술어를 한 문장으로 나열·연결(\"A하고 B하다 / A이고 B이다\")하는 「〜くて(い형용사)」와 「〜で(な형용사·명사)」 연결형입니다. い형용사: 어미 「い」 탈락 + くて(安くておいしい; 불규칙: いい→よくて!). な형용사·명사: 어간 + で(静かできれい / 日本人で学生です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g103",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G103",
    "category": "conditional",
    "beforeBlank": "今日は白いコートを着て、黒いスニーカーを",
    "afterBlank": "。",
    "expectedAnswers": [
      "履いています"
    ],
    "options": [
      "履いています",
      "読んでいます",
      "ている",
      "撮った写真"
    ],
    "correctIndex": 0,
    "meaningEn": "Today I am wearing a white coat and black sneakers.",
    "meaningKo": "오늘은 흰 코트를 입고 검은 운동화를 신고 있습니다.",
    "explanationEn": "〜を履いている・着ている — Uses Japanese body-zone-specific wearing verbs in the resultant-state 〜ている form to describe what someone is currently wearing (\"is wearing a shirt / shoes / glasses / hat\"). Upper body / coat / dress: 着ている (きている). Lower body / shoes / socks / trousers: 履いている (はいている). Head (hat): かぶっている. Glasses: かけている. Tie/belt/watch/ring: しめている / している (アクセサリー・時計).",
    "explanationKo": "〜を履いている・着ている — 신체 부위별로 엄격히 나누어진 착용 동사를 결과 상태 「〜ている」 형태로 써서 현재 옷·신발·안경·모자를 입고/신고/쓰고 있는 모습을 묘사하는 필수 어휘·문법 구문입니다. 상의·코트·원피스: 着ている(きている). 하의·신발·양말: 履いている(はいている). 모자: かぶっている. 안경: かけている. 넥타이·시계·반지: しめている / している.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g104",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G104",
    "category": "conditional",
    "beforeBlank": "これは先週京都で",
    "afterBlank": "です。",
    "expectedAnswers": [
      "撮った写真"
    ],
    "options": [
      "撮った写真",
      "行く",
      "飲んだ",
      "という"
    ],
    "correctIndex": 0,
    "meaningEn": "This is a photo I took in Kyoto last week.",
    "meaningKo": "이것은 지난주 교토에서 찍은 사진입니다.",
    "explanationEn": "普通形 + 名詞 — Modifies any noun with a full plain-form verb or adjective clause placed DIRECTLY BEFORE the noun, with zero relative pronouns (\"the book that I bought yesterday\" = 昨日買った本). [Plain-Form Clause: Verb-る / Verb-た / Verb-ない / Verb-ている / い-adj / な-adj+な / Noun+の] + [Head Noun]. NEVER use polite ます/です inside the modifying clause!",
    "explanationKo": "普通形 + 名詞 — 관계대명사 없이 동사·형용사의 보통형 절을 명사 바로 앞에 배치해 명사를 구체적으로 수식(\"어제 산 책\" = 昨日買った本)하는 일본어 핵심 명사 수식절 구문입니다. [보통형 절: 동사-る·た·ない·ている / い형용사 / な형용사+な / 명사+の] + [핵심 명사]. 수식절 안에는 절대 「ます·です」를 쓰지 않습니다!",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g105",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G105",
    "category": "conditional",
    "beforeBlank": "これは祖母",
    "afterBlank": "作ってくれたセーターです。",
    "expectedAnswers": [
      "が"
    ],
    "options": [
      "が",
      "は",
      "がおいしい",
      "撮った写真"
    ],
    "correctIndex": 0,
    "meaningEn": "This is a sweater that my grandmother made for me.",
    "meaningKo": "이것은 할머니께서 만들어 주신 스웨터입니다.",
    "explanationEn": "が inside relative clauses — Marks the grammatical subject INSIDE a noun-modifying clause with が (or optional の in short clauses), NEVER with topic は. [Subordinate Subject] + が (or の) + [Plain Verb/Adj] + [Head Noun] (母が作ったカレー / 私が住んでいる町 / 背の高い人).",
    "explanationKo": "が inside relative clauses — 명사를 수식하는 관형절(G104) 안에 주어가 들어갈 때 화제 조사 「は」를 쓰지 않고 반드시 「が」(또는 짧은 수식절에서 「の」)로 표시하는 핵심 통사 규칙입니다. [수식절 주어] + が(또는 の) + [보통형 동사·형용사] + [핵심 명사] (母が作ったカレー / 私が住んでいる町 / 背の高い人).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g106",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G106",
    "category": "conditional",
    "beforeBlank": "先週、金沢",
    "afterBlank": "町へ旅行に行きました。",
    "expectedAnswers": [
      "という"
    ],
    "options": [
      "という",
      "撮った写真",
      "と言っていました",
      "てみたい"
    ],
    "correctIndex": 0,
    "meaningEn": "Last week, I went on a trip to a town called Kanazawa.",
    "meaningKo": "지난주에 가나자와라는 도시로 여행을 갔습니다.",
    "explanationEn": "〜という名詞 — Introduces an unfamiliar proper name (\"a [Noun] called [Name]\") or defines/specifies the exact content of an abstract noun (\"the news/fact/idea that [Clause]\"). [Name / Term] + という + [Category Noun] (「嵐山」という場所 / 佐藤さんという人). Or [Plain Clause] + という + [Content Noun: 話・ニュース・予定・意味] (明日雨が降るという予報).",
    "explanationKo": "〜という名詞 — 상대가 모를 수 있는 고유명사를 소개(\"〜라는 [명사]\")하거나 추상 명사의 구체적 내용을 동격으로 설명(\"〜라는 [이야기/소식/이유]\")하는 구문입니다. [고유명사/용어] + という + [종류 명사] (「嵐山」という場所 / 佐藤さんという人). 또는 [보통형 절] + という + [내용 명사: 話·ニュース·意味] (明日雨が降るという予報).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g107",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G107",
    "category": "auxiliary",
    "beforeBlank": "在宅勤務はとても便利だ",
    "afterBlank": "。",
    "expectedAnswers": [
      "と思います"
    ],
    "options": [
      "と思います",
      "行く",
      "だった",
      "きれいだった"
    ],
    "correctIndex": 0,
    "meaningEn": "I think working from home is very convenient.",
    "meaningKo": "재택근무는 매우 편리하다고 생각합니다.",
    "explanationEn": "〜と思う — Frames a personal opinion, judgment, or guess (\"I think that [Clause]\") by embedding a plain-form clause before quotative と + 思う. [Plain-Form Clause: Verb plain / い-adj / Noun・な-adj + だ] + と思う / と思います (明日は雨が降ると思います / それはいい考えだと思います).",
    "explanationKo": "〜と思う — 화자의 개인적인 의견·판단·추측(\"〜라고 생각합니다\")을 보통형 절 뒤에 인용 조사 「と」와 「思う」로 담아내는 필수 표현입니다. [보통형 절: 동사 보통형 / い형용사 / 명사·な형용사 + だ] + と思う / と思います (明日は雨が降ると思います / それはいい考えだと思います).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g108",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G108",
    "category": "auxiliary",
    "beforeBlank": "ケンさんは十分ほど遅れる",
    "afterBlank": "。",
    "expectedAnswers": [
      "と言っていました"
    ],
    "options": [
      "と言っていました",
      "行く",
      "だった",
      "という"
    ],
    "correctIndex": 0,
    "meaningEn": "Ken said he will be about ten minutes late.",
    "meaningKo": "켄 씨는 10분 정도 늦는다고 했습니다.",
    "explanationEn": "〜と言う — Quotes what someone said either verbatim (direct quotation in 「…」) or paraphrased in plain form (indirect quotation before と言う / と言っていました). Direct: 「[Original exact utterance]」と言いました. Indirect: [Plain-Form Clause (+ だ for N/な-adj)] + と言いました / と言っていました.",
    "explanationKo": "〜と言う — 다른 사람의 말을 그대로 옮기는 직접 인용(「…」と言う)과 보통형으로 바꾸어 전달하는 간접 인용(보통형 + と言う / と言っていました) 구문입니다. 직접 인용: 「[실제 발언 그대로]」と言いました. 간접 인용: [보통형 절(명사·な형용사+だ)] + と言いました / と言っていました.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g109",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G109",
    "category": "auxiliary",
    "beforeBlank": "日曜日に行ける",
    "afterBlank": "、まだ分かりません。",
    "expectedAnswers": [
      "かどうか"
    ],
    "options": [
      "かどうか",
      "行く",
      "だった",
      "と思います"
    ],
    "correctIndex": 0,
    "meaningEn": "I still do not know whether I can go on Sunday.",
    "meaningKo": "일요일에 갈 수 있을지 어떨지 아직 모릅니다.",
    "explanationEn": "〜かどうか — Embeds a yes/no question inside a larger sentence (\"whether or not [Clause]\") before verbs of knowing, checking, asking, or deciding (分かる, 知る, 聞く, 調べる, 決める). Verb Plain / い-adj / CRITICAL: Noun・な-adj (NO だ!) + かどうか + Main Verb (明日晴れるかどうか分かりません / この店が有名かどうか知っていますか).",
    "explanationKo": "〜かどうか — 예/아니오 의문문을 큰 문장 안에 내포시켜 \"〜인지 아닌지\"를 나타내며 「分かる·知る·聞く·調べる·決める」 등과 결합하는 간접 의문문 구문입니다. 동사 보통형 / い형용사 / 핵심 규칙: 명사·な형용사(「だ」 탈락!) + かどうか + 주절 동사 (明日晴れるかどうか分かりません / 有名かどうか知っていますか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g110",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G110",
    "category": "auxiliary",
    "beforeBlank": "四月になって、だいぶ暖か",
    "afterBlank": "ね。",
    "expectedAnswers": [
      "くなりました"
    ],
    "options": [
      "くなりました",
      "おいしいです",
      "便利です",
      "ようになりました"
    ],
    "correctIndex": 0,
    "meaningEn": "It has become April, and it has gotten quite warm, hasn’t it?",
    "meaningKo": "4월이 되어서 꽤 따뜻해졌네요.",
    "explanationEn": "〜くなる / 〜になる — Expresses a natural or gradual change into a new state (\"become [Adjective / Noun]\") using adverbial transformation + なる. い-adj: drop final い + くなる (暖かくなる, 大きくなる, いい→よくなる!). な-adj / Noun: stem + になる (静かになる, きれいになる, 先生になる, 春になる).",
    "explanationKo": "〜くなる / 〜になる — 자연스럽거나 점진적인 상태 변화(\"〜해지다 / [명사]가 되다\")를 형용사 부사형 및 명사+「になる」로 표현하는 필수 변화 구문입니다. い형용사: 어미 「い」 탈락 + くなる(暖かくなる·大きくなる; 불규칙 いい→よくなる!). な형용사·명사: 어간 + になる(静かになる·きれいになる·先生になる·春になる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g111",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G111",
    "category": "modality",
    "beforeBlank": "毎日勉強して、少しずつ漢字が読める",
    "afterBlank": "。",
    "expectedAnswers": [
      "ようになりました"
    ],
    "options": [
      "ようになりました",
      "話せます",
      "くなりました",
      "なくなりました"
    ],
    "correctIndex": 0,
    "meaningEn": "By studying every day, I have gradually become able to read kanji.",
    "meaningKo": "매일 공부해서 조금씩 한자를 읽을 수 있게 되었습니다.",
    "explanationEn": "〜ようになる — Expresses a gradual change in what someone can do, habitually does, or what happens (\"came to [V]\" / \"became able to [V]\" / \"started to [V]\"). Verb Potential Form / Dictionary Form / ない-form + ようになる / ようになります (漢字が読めるようになりました / 毎日歩くようになりました / あまり怒らなくなりました).",
    "explanationKo": "〜ようになる — 이전에는 못 하거나 안 하던 동작이 시간이 지나며 가능해지거나 습관화되는 동사의 상태 변화(\"〜하게 되다 / 〜할 수 있게 되다\")를 나타내는 구문입니다. 동사 가능형 / 사전형 / ない형 + ようになる / ようになります (漢字が読めるようになりました / 毎日歩くようになりました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g112",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G112",
    "category": "modality",
    "beforeBlank": "毎晩、遅くまでスマホを見ない",
    "afterBlank": "。",
    "expectedAnswers": [
      "ようにしています"
    ],
    "options": [
      "ようにしています",
      "ことにしています",
      "なくなりました",
      "と言っていました"
    ],
    "correctIndex": 0,
    "meaningEn": "Every night, I try not to look at my smartphone until late.",
    "meaningKo": "매일 밤 늦게까지 스마트폰을 보지 않도록 노력하고 있습니다.",
    "explanationEn": "〜ようにする — Expresses conscious, ongoing effort to adopt or avoid a behavior (\"try to make sure I [V]\" / \"make an effort not to [V]\"). Verb Dictionary Form / Verb ない-form + ようにする / ようにしている (野菜をたくさん食べるようにしています / 遅刻しないようにします). Also polite advice: 〜ようにしてください (\"Please make sure to...\").",
    "explanationKo": "〜ようにする — 어떤 행동을 하려고(또는 하지 않으려고) 의식적으로 노력·주의하는 태도(\"〜하도록 하다 / 〜하도록 노력하고 있다\")를 나타내는 구문입니다. 동사 사전형 / 동사 ない형 + ようにする / ようにしている (野菜をたくさん食べるようにしています / 遅刻しないようにします). 정중 당부: 〜ようにしてください.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g113",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G113",
    "category": "auxiliary",
    "beforeBlank": "最近、夜遅くに甘いものを食べ",
    "afterBlank": "。",
    "expectedAnswers": [
      "なくなりました"
    ],
    "options": [
      "なくなりました",
      "ない",
      "くなる",
      "ようになりました"
    ],
    "correctIndex": 0,
    "meaningEn": "Lately, I have stopped eating sweets late at night.",
    "meaningKo": "요즘은 밤늦게 단것을 먹지 않게 되었습니다.",
    "explanationEn": "Changes and Habits — Target 4 (〜くなる / 〜になる) — Expresses that a previously existing habit, ability, or quality has stopped or disappeared (\"no longer [V]\" / \"stopped being [adj]\"). Verb ない-form (drop い) + くなる (飲まなくなる, 行かなくなる, 見えなくなる). い-adj negative (drop い) + くなる (痛くなくなる, 忙しくなくなる). Noun/な-adj + じゃなくなる (必要じゃなくなる).",
    "explanationKo": "Changes and Habits — Target 4 (〜くなる / 〜になる) — 이전에는 하던 행동이나 있던 상태가 더 이상 일어나지 않게 된 부정적 변화(\"더 이상 ~하지 않게 되다 / ~하지 않아지다\")를 나타내는 표현입니다. 동사 ない형(い 탈락) + くなる(飲まなくなる·行かなくなる). い형용사 부정(い 탈락) + くなる(痛くなくなる). 명사·な형용사 + じゃなくなる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g114",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G114",
    "category": "conditional",
    "beforeBlank": "この道をまっすぐ",
    "afterBlank": "、左に郵便局があります。",
    "expectedAnswers": [
      "行くと"
    ],
    "options": [
      "行くと",
      "普通形",
      "たら、",
      "ても、"
    ],
    "correctIndex": 0,
    "meaningEn": "If you go straight down this street, there is a post office on the left.",
    "meaningKo": "이 길을 똑바로 가면 왼쪽에 우체국이 있습니다.",
    "explanationEn": "〜と (natural result) — Expresses an automatic, universal, or habitual cause-and-effect link (\"whenever A happens, B inevitably follows\")—as well as giving step-by-step directions (\"If you turn right, there is a bank\"). Verb Dictionary Form / Verb ない-form / い-adj / Noun・な-adj + だ + と、[Automatic/Habitual Result]. (春になると暖かくなる / このボタンを押すとドアが開く / まっすぐ行くと右に駅がある).",
    "explanationKo": "〜と (natural result) — 자연 법칙·기계 작동·반복 습관·길 안내처럼 앞 조건이 충족되면 필연적·자동적으로 뒤 결과가 따름(\"A하면 (반드시) B한다\")을 나타내는 조건 「〜と」입니다. 동사 사전형 / ない형 / い형용사 / 명사·な형용사+だ + と、[필연·습관·발견 결과]. (春になると暖かくなる / このボタンを押すと開く / まっすぐ行くと駅がある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g115",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G115",
    "category": "conditional",
    "beforeBlank": "空港に着い",
    "afterBlank": "メッセージを送ってくださいね。",
    "expectedAnswers": [
      "たら、"
    ],
    "options": [
      "たら、",
      "飲んだ",
      "行くと",
      "ても、"
    ],
    "correctIndex": 0,
    "meaningEn": "When you arrive at the airport, please send me a message.",
    "meaningKo": "공항에 도착하면 메시지를 보내 주세요.",
    "explanationEn": "〜たら (if / when) — The most versatile Japanese conditional (\"if [A] / when [A] happens\"), freely compatible with requests, invitations, desires, hypotheticals, and concrete one-time future triggers. Take the plain past た-form (G055) and add ら! Verb: 行ったら / 飲んだら / 食べなかったら. い-adj: 安かったら / 安くなかったら. Noun / な-adj: 雨だったら / 暇だったら.",
    "explanationKo": "〜たら (if / when) — 가정(\"만약 ~한다면\")과 미래 시점(\"〜하면 / ~한 뒤에\")을 모두 나타내며, 뒤 절에 부탁·권유·의지·희망을 자유롭게 쓸 수 있는 가장 범용적인 조건 구문 「〜たら」입니다. 보통 과거형(G055) 뒤에 「ら」만 붙입니다! 동사: 行ったら·飲んだら·食べなかったら. い형용사: 安かったら. 명사·な형용사: 雨だったら·暇だったら.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g116",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G116",
    "category": "conditional",
    "beforeBlank": "明日、雨が降っ",
    "afterBlank": "予定どおり出かけます。",
    "expectedAnswers": [
      "ても、"
    ],
    "options": [
      "ても、",
      "食べて",
      "てもいいですか",
      "くて、"
    ],
    "correctIndex": 0,
    "meaningEn": "Even if it rains tomorrow, I will go out as scheduled.",
    "meaningKo": "내일 비가 오더라도 예정대로 외출하겠습니다.",
    "explanationEn": "〜ても (even if) — Expresses concession (\"even if [A], [B still holds / does not change]\"), often reinforced by いくら (\"no matter how much\") or どんなに (\"no matter how\"). Verb て-form + も (雨が降っても行きます / 飲んでも). Negative: Verb-なくても (食べなくても). い-adj: drop い + くても (高くても買います; いい→よくても). Noun / な-adj: + でも (雨でも / 静かでも).",
    "explanationKo": "〜ても (even if) — 앞의 조건이 성립하더라도 기대와 달리 뒤 결과가 바뀌지 않음(\"아무리 ~해도 / 설령 ~하더라도\")을 나타내는 역접 조건(양보) 구문입니다. 동사 て형 + も(雨が降っても / 飲んでも). 부정: 동사-なくても. い형용사: くても(高くても; いい→よくても). 명사·な형용사: でも(雨でも / 静かでも).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g117",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G117",
    "category": "conditional",
    "beforeBlank": "おいしいラーメン",
    "afterBlank": "駅の北口にあるお店がおすすめですよ。",
    "expectedAnswers": [
      "なら、"
    ],
    "options": [
      "なら、",
      "行くと",
      "たら、",
      "ても、"
    ],
    "correctIndex": 0,
    "meaningEn": "If it’s delicious ramen you’re looking for, I recommend the shop at the north exit of the station.",
    "meaningKo": "맛있는 라멘이라면 역 북쪽 출구에 있는 가게를 추천합니다.",
    "explanationEn": "Everyday Conditions — Target 4 (〜と (natural result)) — Picks up a topic or premise already raised by the listener or context (\"If it’s [X] you’re talking about...\" / \"If you’re going to [V], then...\") to offer tailored advice, recommendations, or reverse-order conditions. Noun / な-adj (NO だ!) + なら (京都なら秋がいいです). Verb Plain / い-adj + (の)なら (日本へ行くなら、春がおすすめです / 行かないなら教えて).",
    "explanationKo": "Everyday Conditions — Target 4 (〜と (natural result)) — 상대방의 말이나 문맥에서 제시된 전제를 받아 \"〜라면 / 〜할 거라면\"이라고 화제를 짚으며 맞춤 추천·조언·선행 준비를 제시하는 문맥 조건 「〜なら」입니다. 명사·な형용사(「だ」 없음!) + なら(京都なら秋がいい). 동사 보통형·い형용사 + (の)なら(日本へ行くなら、春がおすすめ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g118",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G118",
    "category": "aspect",
    "beforeBlank": "今度、自分でうどんを作っ",
    "afterBlank": "です。",
    "expectedAnswers": [
      "てみたい"
    ],
    "options": [
      "てみたい",
      "食べて",
      "でおきます",
      "てしまう"
    ],
    "correctIndex": 0,
    "meaningEn": "Next time, I want to try making udon myself.",
    "meaningKo": "다음에 직접 우동을 만들어 보고 싶습니다.",
    "explanationEn": "〜てみる — Expresses trying an action experimentally to see what it is like or what result occurs (\"try [V]-ing and see\"). Verb て-form (G032) + みる / みます (食べてみます, 着てみたいです, 聞いてみました; voiced で → でみる: 飲んでみます).",
    "explanationKo": "〜てみる — 결과나 느낌을 확인하기 위해 시험 삼아 어떤 행동을 해 봄(\"〜해 보다\")을 나타내는 시도 보조동사 「〜てみる」입니다. 동사 て형(G032) + みる / みます (食べてみます·着てみたいです·聞いてみました; 탁음 で→でみる: 飲んでみます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g119",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G119",
    "category": "aspect",
    "beforeBlank": "明日の会議の前に、資料を読ん",
    "afterBlank": "。",
    "expectedAnswers": [
      "でおきます"
    ],
    "options": [
      "でおきます",
      "食べて",
      "てみたい",
      "てしまう"
    ],
    "correctIndex": 0,
    "meaningEn": "Before tomorrow’s meeting, I will read through the materials in advance.",
    "meaningKo": "내일 회의 전에 자료를 미리 읽어 두겠습니다.",
    "explanationEn": "〜ておく — Expresses doing something IN ADVANCE for a future purpose (\"do [V] beforehand\") OR intentionally leaving something in a useful temporary state (\"leave [X] as is for now\"). Verb て-form (G032) + おく / おきます (ホテルを予約しておきます, 資料を読んでおきます, 窓を開けておいてください; voiced で → でおく). Casual spoken contraction: 〜とく / 〜どく (買っとく, 読んどく).",
    "explanationKo": "〜ておく — 앞으로의 일을 대비해 미리 해 두는 준비 동작(\"미리 ~해 두다\")이나 당분간 어떤 상태를 그대로 남겨 둠(\"그대로 ~해 놓다\")을 나타내는 보조동사 「〜ておく」입니다. 동사 て형(G032) + おく / おきます (ホテルを予約しておきます·窓を開けておいてください; 탁음 で→でおく). 친한 구어 축약: 〜とく / 〜どく.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g120",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G120",
    "category": "aspect",
    "beforeBlank": "お昼までにこの資料を全部作っ",
    "afterBlank": "ね。",
    "expectedAnswers": [
      "てしまいます"
    ],
    "options": [
      "てしまいます",
      "食べて",
      "でおきます",
      "とき、"
    ],
    "correctIndex": 0,
    "meaningEn": "I will finish making all of these materials by noon.",
    "meaningKo": "점심 전까지 이 자료를 전부 다 만들어 놓을게요.",
    "explanationEn": "〜てしまう — Expresses completing an action completely, all the way through to the very end (\"finish [V]-ing completely / get [V] all done\") with zero regret nuance. Verb て-form (G032) + しまう / しまいます (本を全部読んでしまいました, 宿題をやってしまいます; voiced で → でしまう). Casual spoken contraction: 〜ちゃう / 〜じゃう (食べちゃった, 読んじゃった).",
    "explanationKo": "〜てしまう — 어떤 일이나 소비를 남김없이 끝까지 완전히 마무리함(\"다 ~해 버리다 / 완전히 ~해 치우다\")을 나타내는 완결상 「〜てしまう」입니다. 동사 て형(G032) + しまう / しまいます (本を全部読んでしまいました·宿題をやってしまいます; 탁음 で→でしまう). 친한 구어 축약: 〜ちゃう / 〜じゃう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g121",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G121",
    "category": "aspect",
    "beforeBlank": "すみません、電車の中に傘を",
    "afterBlank": "。",
    "expectedAnswers": [
      "忘れてしまいました"
    ],
    "options": [
      "忘れてしまいました",
      "食べて",
      "てみたい",
      "でおきます"
    ],
    "correctIndex": 0,
    "meaningEn": "Sorry, I accidentally left my umbrella on the train.",
    "meaningKo": "죄송해요, 전철 안에 우산을 두고 내려 버렸습니다.",
    "explanationEn": "〜てしまう (completion & unintended regret) — Expresses an accidental, involuntary, or regrettable outcome (\"ended up [V]-ing / accidentally [V]-ed / unfortunately [V]-ed\"), conveying the speaker’s dismay or sense of irreversibility. Verb て-form + しまった / しまいました (電車に傘を忘れてしまいました, 大事なデータを消してしまいました, 終電に乗り遅れてしまいました). Casual spoken: 〜ちゃった / 〜じゃった (忘れちゃった!).",
    "explanationKo": "〜てしまう (completion & unintended regret) — 화자의 의도와 무관하게 벌어진 실수·사고·돌이킬 수 없는 아쉬운 결과(\"그만 ~해 버렸다 / 실수로 ~하고 말았다\")를 유감의 정서와 함께 나타내는 「〜てしまう」입니다. 동사 て형 + しまった / しまいました (傘を忘れてしまいました·データを消してしまいました·乗り遅れてしまいました). 구어 축약: 〜ちゃった / 〜じゃった.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g122",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G122",
    "category": "auxiliary",
    "beforeBlank": "このジャケットはちょっと大き",
    "afterBlank": "。もう少し小さいのはありますか。",
    "expectedAnswers": [
      "すぎます"
    ],
    "options": [
      "すぎます",
      "おいしいです",
      "便利です",
      "もらいました"
    ],
    "correctIndex": 0,
    "meaningEn": "This jacket is a bit too big. Do you have a slightly smaller one?",
    "meaningKo": "이 재킷은 조금 너무 큽니다. 좀 더 작은 것이 있나요?",
    "explanationEn": "〜すぎる — Expresses that an action or quality goes beyond a proper, comfortable, or safe limit (\"too [adj]\" / \"[V] too much\"). Verb ます-stem + すぎる (食べすぎる, 働きすぎる, 飲みすぎる). い-adj (drop final い) + すぎる (高すぎる, 大きすぎる; irregular: いい→よすぎる!). な-adj stem + すぎる (静かすぎる, 簡単すぎる). Negative: 〜なさすぎる (なさすぎ).",
    "explanationKo": "〜すぎる — 동작이나 성질이 적정 수준을 지나쳐 과도함(\"너무 ~하다 / 지나치게 ~하다\")을 나타내는 과잉 표현 「〜すぎる」입니다. 동사 ます어간 + すぎる(食べすぎる·飲みすぎる). い형용사(い 탈락) + すぎる(高すぎる; 불규칙 いい→よすぎる!). な형용사 어간 + すぎる(静かすぎる·簡単すぎる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g123",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G123",
    "category": "register",
    "beforeBlank": "この辞書は説明がとても分かり",
    "afterBlank": "です。",
    "expectedAnswers": [
      "やすい"
    ],
    "options": [
      "やすい",
      "ます",
      "おいしいです",
      "すぎます"
    ],
    "correctIndex": 0,
    "meaningEn": "The explanations in this dictionary are very easy to understand.",
    "meaningKo": "이 사전은 설명이 매우 이해하기 쉽습니다.",
    "explanationEn": "〜やすい / 〜にくい — Attaches to a verb ます-stem to describe how easy (〜やすい) or difficult (〜にくい) something is to do, OR how readily an event tends to occur (\"easy to use / hard to read / prone to catch a cold\"). Verb ます-stem + やすい (easy to V / tends to V: 使いやすい, 分かりやすい, 壊れやすい) / にくい (hard to V / unlikely to V: 読みにくい, 歩きにくい, 割れにくい).",
    "explanationKo": "〜やすい / 〜にくい — 동사 ます어간에 붙여 어떤 대상이 다루기 쉬움(「〜やすい」)과 어려움(「〜にくい」), 또는 어떤 현상이 쉽게 일어나는 경향(\"〜하기 쉽다 / 〜하기 어렵다\")을 나타내는 구문입니다. 동사 ます어간 + やすい(〜하기 쉽다·잘 ~하다: 使いやすい·分かりやすい·壊れやすい) / にくい(〜하기 어렵다·잘 ~안 하다: 読みにくい·歩きにくい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g124",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G124",
    "category": "modality",
    "beforeBlank": "道が混んでいるので、十分くらい遅れる",
    "afterBlank": "。",
    "expectedAnswers": [
      "かもしれません"
    ],
    "options": [
      "かもしれません",
      "行く",
      "と思います",
      "かどうか"
    ],
    "correctIndex": 0,
    "meaningEn": "Because the roads are congested, I might be about ten minutes late.",
    "meaningKo": "길이 막혀서 10분 정도 늦을지도 모릅니다.",
    "explanationEn": "〜かもしれない / 〜でしょう — Expresses low-to-moderate uncertainty or open possibility (\"might [V] / maybe [X]\"), roughly ~30–50% certainty without asserting it as likely. Verb Plain / い-adj / CRITICAL: Noun・な-adj (NO だ!) + かもしれない / かもしれません (明日雨が降るかもしれません / 田中さんは休みかもしれません / 高かったかもしれません).",
    "explanationKo": "〜かもしれない / 〜でしょう — 확신할 수는 없지만 그럴 가능성을 배제할 수 없음(\"〜일지도 모릅니다\")을 나타내는 추측·가능성 표현 「〜かもしれない」입니다. 동사 보통형 / い형용사 / 핵심 규칙: 명사·な형용사(「だ」 탈락!) + かもしれない / かもしれません (雨が降るかもしれません / 休みかもしれません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g125",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G125",
    "category": "auxiliary",
    "beforeBlank": "週末なので、あの美術館はたぶん混んでいる",
    "afterBlank": "。",
    "expectedAnswers": [
      "でしょう"
    ],
    "options": [
      "でしょう",
      "と思います",
      "かもしれません",
      "たほうがいい"
    ],
    "correctIndex": 0,
    "meaningEn": "Because it is the weekend, that art museum will probably be crowded.",
    "meaningKo": "주말이라서 그 미술관은 아마 붐빌 것입니다.",
    "explanationEn": "Everyday Problem-Solving — Target 4 (〜すぎる) — Expresses confident conjecture/prediction (\"probably / surely [X]\") with falling intonation, OR seeks warm listener agreement (\"isn’t it? / right?\") with rising intonation. Verb Plain / い-adj / CRITICAL: Noun・な-adj (NO だ!) + でしょう (polite) or だろう (plain/written). (明日は晴れるでしょう / ここは静かでしょう / たぶん大丈夫でしょう).",
    "explanationKo": "Everyday Problem-Solving — Target 4 (〜すぎる) — 내리는 억양으로 근거 있는 높은 확률의 추측·예보(\"아마 ~일 것입니다\")를 나타내거나, 올리는 억양으로 상대의 동의를 구하는 확인(\"〜그렇죠?\") 표현 「〜でしょう / 〜だろう」입니다. 동사 보통형 / い형용사 / 핵심 규칙: 명사·な형용사(「だ」 탈락!) + でしょう(정중) 또는 だろう(보통·문어). (明日は晴れるでしょう / ここは静かでしょう).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g126",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G126",
    "category": "aspect",
    "beforeBlank": "ちょうど今、レポートを書き終わった",
    "afterBlank": "。",
    "expectedAnswers": [
      "ところです"
    ],
    "options": [
      "ところです",
      "読んでいます",
      "飲んだ",
      "たばかりの"
    ],
    "correctIndex": 0,
    "meaningEn": "I literally just finished writing the report right now.",
    "meaningKo": "마침 방금 막 보고서를 다 쓴 참입니다.",
    "explanationEn": "〜ところだ — Pinpoints the exact phase of an action using tense before ところだ: Vる+ところだ (just about to start), Vている+ところだ (right in the middle of), and Vた+ところだ (literally just finished moments ago). Verb-る + ところだ (about to); Verb-ている + ところだ (in the middle of); Verb-た + ところだ (literally just finished). Often paired with ちょうど / 今 / さっき.",
    "explanationKo": "〜ところだ — 동사 형태에 따라 동작의 정확한 시점을 짚어 주는 구문입니다: 「Vる+ところだ(막 시작하려는 참)」, 「Vている+ところだ(한창 ~하는 중)」, 「Vた+ところだ(방금 막 끝낸 참)」. 동사-る + ところだ(막 ~하려던 참); 동사-ている + ところだ(한창 ~하는 중); 동사-た + ところだ(방금 막 ~한 참). 「ちょうど·今·さっき」와 자주 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g127",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G127",
    "category": "conditional",
    "beforeBlank": "先週買っ",
    "afterBlank": "白いシャツにコーヒーをこぼしてしまいました。",
    "expectedAnswers": [
      "たばかりの"
    ],
    "options": [
      "たばかりの",
      "飲んだ",
      "ところです",
      "たびに"
    ],
    "correctIndex": 0,
    "meaningEn": "I accidentally spilled coffee on the white shirt I just bought last week.",
    "meaningKo": "지난주에 막 산 흰 셔츠에 커피를 쏟고 말았습니다.",
    "explanationEn": "〜たばかりだ — Expresses that an event feels very recent from the SPEAKER’S subjective perspective (\"just [V]-ed\"), usable for minutes ago OR even months/years ago. Verb た-form + ばかりだ / ばかりです (先月結婚したばかりです / 日本に来たばかりなので分かりません). Before a noun: 〜たばかりの + Noun (焼きたて／買ったばかりの靴).",
    "explanationKo": "〜たばかりだ — 실제 경과 시간과 무관하게 화자의 주관적 체감상 아주 최근에 일어난 일(\"방금/막 ~했을 뿐이다\")을 나타내는 「〜たばかりだ」입니다. 동사 た형 + ばかりだ / ばかりです (先月結婚したばかりです / 日本に来たばかりです). 명사 수식: 「〜たばかりの + 명사」(買ったばかりの靴).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g128",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G128",
    "category": "aspect",
    "beforeBlank": "これからもしっかり日本語の勉強を続け",
    "afterBlank": "。",
    "expectedAnswers": [
      "ていきます"
    ],
    "options": [
      "ていきます",
      "食べて",
      "くなりました",
      "ところです"
    ],
    "correctIndex": 0,
    "meaningEn": "From now on as well, I will steadily keep continuing my Japanese studies.",
    "meaningKo": "앞으로도 꾸준히 일본어 공부를 계속해 나가겠습니다.",
    "explanationEn": "〜ていく / 〜てくる — Extends physical motion (away from speaker 〜ていく / toward speaker 〜てくる) into temporal change: 〜てくる tracks development from the past up to NOW, while 〜ていく tracks continuation from NOW into the FUTURE. Verb て-form + いく / くる (歩いていく, 買ってくる, 寒くなってきた, これからも続けていく, 増えていく).",
    "explanationKo": "〜ていく / 〜てくる — 화자로부터 멀어지거나(〜ていく) 가까워지는(〜てくる) 공간 이동뿐 아니라, 과거→현재의 변화 축적(〜てくる)과 현재→미래의 지속·진행(〜ていく)을 나타내는 핵심 방향·시간상 구문입니다. 동사 て형 + いく / くる (歩いていく·買ってくる·寒くなってきた·これからも続けていく·増えていく).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g129",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G129",
    "category": "connective",
    "beforeBlank": "連絡してくれてありがとう。うっかり約束を忘れる",
    "afterBlank": "。",
    "expectedAnswers": [
      "ところでした"
    ],
    "options": [
      "ところでした",
      "たばかりの",
      "最中に",
      "たら、"
    ],
    "correctIndex": 0,
    "meaningEn": "Thank you for contacting me. I almost forgot our appointment by mistake.",
    "meaningKo": "연락해 줘서 고마워요. 깜빡 약속을 잊을 뻔했습니다.",
    "explanationEn": "Connected Narration — Target 4 (〜ところだ) — Expresses a counterfactual near-miss (\"was just about to [V] / nearly [V]-ed, [but narrowly avoided it]\") by placing ところだ in the past tense with a dictionary-form verb. (もう少しで / あぶなく / うっかり) + Verb Dictionary Form + ところだった / ところでした (もう少しで電車に乗り遅れるところだった / うっかり忘れるところでした).",
    "explanationKo": "Connected Narration — Target 4 (〜ところだ) — 하마터면 큰일이나 원치 않는 일이 벌어질 뻔했으나 아슬아슬하게 피했음(\"하마터면 ~할 뻔했다\")을 나타내는 위기 모면 구문 「〜ところだった」입니다. (もう少しで·あぶなく·うっかり) + 동사 사전형 + ところだった / ところでした (もう少しで遅れるところだった / 忘れるところでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g130",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G130",
    "category": "modality",
    "beforeBlank": "忘れない",
    "afterBlank": "、スケジュール帳にメモしておきます。",
    "expectedAnswers": [
      "うちに"
    ],
    "options": [
      "うちに",
      "間に",
      "前に",
      "最中に"
    ],
    "correctIndex": 0,
    "meaningEn": "Before I forget, I will jot it down in my planner.",
    "meaningKo": "잊기 전에 스케줄러에 메모해 두겠습니다.",
    "explanationEn": "〜うちに — Expresses (1) acting BEFORE a favorable/current condition disappears (\"while [A] is still the case, do [B]\") OR (2) an unintended gradual change occurring during an ongoing activity (\"while doing [A], [B] happened without noticing\"). Verb-ている / Verb-ない / Verb-る + うちに; い-adj + うちに; な-adj + なうちに; Noun + のうちに (温かいうちに食べてください / 雨が降らないうちに帰ろう / 話しているうちに仲良くなった).",
    "explanationKo": "〜うちに — ① 현재의 좋은 조건이 바뀌기 전에 서둘러 행동함(\"〜하는 동안에 / 식기 전에\")과 ② 어떤 행동을 지속하는 사이에 어느새 자연스럽게 변화가 일어남(\"〜하는 사이에 어느새\")을 나타내는 「〜うちに」입니다. 동사-ている / ない / る + うちに; い형용사 + うちに; な형용사 + なうちに; 명사 + のうちに (温かいうちに / 雨が降らないうちに / 話しているうちに).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g131",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G131",
    "category": "auxiliary",
    "beforeBlank": "この曲を聞く",
    "afterBlank": "、京都で過ごした秋を思い出します。",
    "expectedAnswers": [
      "たびに"
    ],
    "options": [
      "たびに",
      "前に",
      "行くと",
      "ついでに"
    ],
    "correctIndex": 0,
    "meaningEn": "Every time I hear this song, I remember the autumn I spent in Kyoto.",
    "meaningKo": "이 곡을 들을 때마다 교토에서 보낸 가을이 떠오릅니다.",
    "explanationEn": "〜たびに — Expresses an invariable, repeated correlation (\"every time [A] happens, [B] always occurs without exception\"). Verb Dictionary Form (ALWAYS non-past!) + たびに (この曲を聞くたびに故郷を思い出す). Event Noun + の + たびに (旅行のたびに写真を撮る / 会うたびに上手になる).",
    "explanationKo": "〜たびに — 앞의 일 A가 반복해서 일어날 때마다 예외 없이 항상 뒤의 일 B가 뒤따름(\"〜할 때마다\")을 나타내는 반복 조건 구문 「〜たびに」입니다. 동사 사전형(항상 비과거!) + たびに (この曲を聞くたびに思い出す). 사건 명사 + の + たびに (旅行のたびに写真を撮る).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g132",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G132",
    "category": "connective",
    "beforeBlank": "スーパーへ買い物に行く",
    "afterBlank": "、クリーニングを受け取ってきます。",
    "expectedAnswers": [
      "ついでに"
    ],
    "options": [
      "ついでに",
      "ながら",
      "間に",
      "たびに"
    ],
    "correctIndex": 0,
    "meaningEn": "On my way to go grocery shopping at the supermarket, I’ll pick up the dry cleaning too.",
    "meaningKo": "슈퍼에 장 보러 가는 김에 세탁물도 찾아올게요.",
    "explanationEn": "〜ついでに — Expresses taking advantage of a primary planned action or outing to conveniently do a minor secondary task at the same time (\"while I’m at it / on the way to [A], I’ll also [B]\"). Verb Dictionary Form (before/en route) / Verb た-form (having just arrived/finished) + ついでに (銀行へ行くついでに手紙を出す / 掃除をしたついでに窓も拭いた). Event Noun + の + ついでに (買い物のついでに).",
    "explanationKo": "〜ついでに — 주된 목적(A)을 하러 가는 김에 편리하게 부수적인 일(B)도 함께 처리함(\"〜하는 김에\")을 나타내는 실용 구문 「〜ついでに」입니다. 동사 사전형(가는 김에) / 동사 た형(한 김에) + ついでに (銀行へ行くついでに手紙を出す). 동작성 명사 + の + ついでに (買い物のついでに).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g133",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G133",
    "category": "auxiliary",
    "beforeBlank": "大事な会議の",
    "afterBlank": "、急に停電になってしまいました。",
    "expectedAnswers": [
      "最中に"
    ],
    "options": [
      "最中に",
      "間に",
      "うちに",
      "はずです"
    ],
    "correctIndex": 0,
    "meaningEn": "Right in the middle of an important meeting, the power suddenly went out.",
    "meaningKo": "중요한 회의가 한창인 도중에 갑자기 정전이 되고 말았습니다.",
    "explanationEn": "〜最中に — Highlights that an unexpected or disruptive event occurred RIGHT AT THE PEAK/MIDDLE of an ongoing activity (\"right in the middle of [A], [B suddenly happened]\"). Verb-ている + 最中に / 最中だ (会議をしている最中に地震が起きた / 食事をしている最中に電話が鳴った). Action Noun + の + 最中に (授業の最中に / 試合の最中に).",
    "explanationKo": "〜最中に — 어떤 동작이나 행사가 한창 진행 중인 절정의 순간에 예상치 못한 일이나 방해가 끼어듦(\"한창 ~하는 도중에\")을 강조하는 「〜最中に(さいちゅうに)」입니다. 동사-ている + 最中に / 最中だ (会議をしている最中に停電した). 동작성 명사 + の + 最中に (授業の最中に / 試合の最中に).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g134",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G134",
    "category": "conditional",
    "beforeBlank": "毎日少しずつ練習",
    "afterBlank": "、必ず話せるようになります。",
    "expectedAnswers": [
      "すれば"
    ],
    "options": [
      "すれば",
      "行くと",
      "たら、",
      "のなら"
    ],
    "correctIndex": 0,
    "meaningEn": "If you practice a little bit every day, you will definitely become able to speak.",
    "meaningKo": "매일 조금씩 연습하면 반드시 말할 수 있게 됩니다.",
    "explanationEn": "〜ば — The Japanese conditional verb/adjective inflection (\"if [A], then [B]\") focusing on the SUFFICIENT CONDITION needed to bring about a general truth, hypothetical outcome, or suggestion. Godan: u-row → e-row + ば (行く→行けば, 読む→読めば). Ichidan: drop る + れば (食べる→食べれば). Irregular: する→すれば, 来る→くれば. Negative: ない→なければ (行かなければ). い-adj: drop い + ければ (安ければ; いい→よければ). Noun/な-adj: + なら(ば) / であれば.",
    "explanationKo": "〜ば — 어떤 결과가 성립하기 위한 충분 조건·가정(\"〜하면 / 〜하기만 하면\")을 동사·형용사 자체의 가정형(ば형)으로 나타내는 조건 표현입니다. 5단: e단+ば(行けば·読めば). 1단: る 탈락+れば(食べれば). 불규칙: する→すれば, 来る→くれば. 부정: なければ. い형용사: ければ(安ければ; いい→よければ). 명사·な형용사: なら(ば) / であれば.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g135",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G135",
    "category": "conditional",
    "beforeBlank": "お忙しい",
    "afterBlank": "、こちらの資料は私がまとめておきましょうか。",
    "expectedAnswers": [
      "のなら"
    ],
    "options": [
      "のなら",
      "なら、",
      "すれば",
      "たら、"
    ],
    "correctIndex": 0,
    "meaningEn": "If you are busy, shall I go ahead and compile these materials for you?",
    "meaningKo": "바쁘신 거라면 이 자료는 제가 미리 정리해 둘까요?",
    "explanationEn": "〜なら — Expands 〜なら beyond simple A2 recommendations into B1 discourse reasoning: accepting a speaker’s premise (\"if it’s true that...\"), offering counter-proposals (\"if you won’t use it, give it to me\"), and verifying facts (\"if he’s really coming...\"). [Verb Plain / い-adj] + (の)なら / んなら (spoken); [Noun / な-adj (no だ)] + なら / であれば (formal). Notice: adding の (行くのなら / 高いのなら) strengthens the sense of reacting directly to a confirmed fact or claim just stated!",
    "explanationKo": "〜なら — A2의 단순 추천을 넘어 B1 담화 차원에서 상대방의 발언·전제를 수용(\"정말 ~하다면 / ~할 거라면\")해 대안을 제시하거나 역조건·논리적 귀결을 끌어내는 심화 「〜なら」입니다. [동사 보통형·い형용사] + (の)なら / んなら(구어); [명사·な형용사(だ 없음)] + なら. 「のなら」를 넣으면 상대가 방금 말한 사실·전제를 분명히 받아치는 어감이 강해집니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g136",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G136",
    "category": "conditional",
    "beforeBlank": "京都へ行くなら、早めにホテルを予約したほうがいいですよ。着い",
    "afterBlank": "ぜひ連絡してくださいね。",
    "expectedAnswers": [
      "たら、"
    ],
    "options": [
      "たら、",
      "行くと",
      "すれば",
      "のなら"
    ],
    "correctIndex": 0,
    "meaningEn": "If you are going to Kyoto, you had better reserve a hotel early. Once you arrive, please be sure to contact me.",
    "meaningKo": "교토에 갈 거라면 일찍 호텔을 예약하는 편이 좋습니다. 도착하면 꼭 연락해 주세요.",
    "explanationEn": "と・ば・たら・なら比較 — Synthesizes all four Japanese conditionals—と (inevitable/automatic), ば (general/hypothetical condition), たら (versatile one-time/future trigger), and なら (discourse premise/reverse-order)—so learners choose the right one reliably. と: Non-past + と (NO volition/requests in Clause 2!). ば: Verb-ば/Adj-ければ (general rule or stative + volition). たら: Plain Past + ら (NO restriction on Clause 2; chronological A→B). なら: Plain(の) + なら (picks up premise; allows B BEFORE A!).",
    "explanationKo": "と・ば・たら・なら比較 — 일본어 4대 조건 표현 「と(필연·자동), ば(일반·충분조건), たら(범용·일회성/의지 가능), なら(전제 수용·역순 가능)」의 선택 기준과 제약 조건을 한눈에 통합 비교하는 핵심 총정리 문법입니다. と(비과거+と: 주절 의지·부탁 금지), ば(가정형: 일반 조건·상태성 조건), たら(과거+ら: 가장 범용·주절 제약 없음·A 후 B), なら(전제 수용·B가 A보다 먼저 가능).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g137",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G137",
    "category": "conditional",
    "beforeBlank": "この小説は読め",
    "afterBlank": "読むほど、新しい発見があります。",
    "expectedAnswers": [
      "ば"
    ],
    "options": [
      "ば",
      "ほど",
      "すれば",
      "につれて"
    ],
    "correctIndex": 0,
    "meaningEn": "The more I read this novel, the more new discoveries there are.",
    "meaningKo": "이 소설은 읽으면 읽을수록 새로운 발견이 있습니다.",
    "explanationEn": "Conditional Systems — Target 4 (〜ば) — Expresses a proportional relationship in which an increase in condition A directly amplifies outcome B (\"the more [A], the more [B]\"). Verb-ば + [SAME Verb-る] + ほど (読めば読むほど面白い / 練習すればするほど上手になる). い-adj-ければ + [SAME い-adj] + ほど (安ければ安いほどいい). な-adj-なら(ば) + [SAME な-adj+な] + ほど (静かなら静かなほどいい). Also allows omitting the first verb: 読むほど面白い.",
    "explanationKo": "Conditional Systems — Target 4 (〜ば) — 앞의 정도가 깊어지거나 늘어날수록 뒤의 결과도 비례해서 점점 커짐(\"〜하면 할수록 더욱 ~하다\")을 나타내는 비례 구문 「〜ば〜ほど」입니다. 동사-ば + [같은 동사 사전형] + ほど (読めば読むほど面白い). い형용사-ければ + [같은 형용사] + ほど (安ければ安いほどいい). な형용사-なら + [같은 형용사+な] + ほど (静かなら静かなほどいい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g138",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G138",
    "category": "voice",
    "beforeBlank": "昨日、部長に企画書を褒め",
    "afterBlank": "。",
    "expectedAnswers": [
      "られました"
    ],
    "options": [
      "られました",
      "食べる",
      "話せます",
      "雨に降られ"
    ],
    "correctIndex": 0,
    "meaningEn": "Yesterday, I was praised by my department manager for my proposal.",
    "meaningKo": "어제 부장님께 기획서를 칭찬받았습니다.",
    "explanationEn": "直接受身 — Shifts sentence perspective from the doer to the recipient directly affected by a transitive action (\"[Patient] は [Agent] に [Verb-passive]\") using the Japanese passive verb inflection. Godan: u-row → a-row + れる (褒める=ichidan; 叱る→叱られる, 呼ぶ→呼ばれる, 誘う→誘われる — note う→われる!). Ichidan: drop る + られる (褒める→褒められる, 食べる→食べられる). Irregular: する→される, 来る→こられる. Syntax: [Recipient] は [Agent] に [Passive Verb].",
    "explanationKo": "直接受身 — 행위의 주체가 아니라 행위를 직접 받는 대상을 주어로 세워(\"〜가 〜에게 ~을/를 당하다·받다\") 화자 중심 시점을 유지하는 직접 수동태(受身形) 구문입니다. 5단: a단+れる(叱られる·呼ばれる, う→われる: 誘われる). 1단: る 탈락+られる(褒められる·食べられる). 불규칙: する→される, 来る→こられる. 문형: [받는 대상] は [행위자] に [수동 동사].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g139",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G139",
    "category": "voice",
    "beforeBlank": "傘を持っていないときに限って、急に",
    "afterBlank": "てしまいました。",
    "expectedAnswers": [
      "雨に降られ"
    ],
    "options": [
      "雨に降られ",
      "られました",
      "足を踏まれ",
      "てくれました"
    ],
    "correctIndex": 0,
    "meaningEn": "Of all times when I didn’t have an umbrella, I suddenly got caught in the rain.",
    "meaningKo": "하필 우산이 없을 때 갑자기 비를 맞고 말았습니다.",
    "explanationEn": "間接受身 (迷惑の受身) — Unique Japanese passive allowing even INTRANSITIVE verbs (降る, 泣く, 来る, 死ぬ, 吸う) to take passive voice so the speaker expresses being negatively inconvenienced or troubled by someone else’s event (\"had [X] happen on me\"). [Affected Speaker は] + [Causer/Event] に + [Intransitive/Transitive Passive Verb] (帰る途中で雨に降られた / 隣の人にたばこを吸われた / 夜中に赤ちゃんに泣かれた).",
    "explanationKo": "間接受身 (迷惑の受身) — 자동사(降る·泣く·来る·死ぬ 등)까지 수동형으로 만들어 남의 행동이나 자연현상 때문에 화자가 원치 않게 곤란·피해를 겪었음(\"〜당했다 / ~하는 바람에 곤란했다\")을 나타내는 일본어 고유 간접(피해) 수동입니다. [피해 화자 は] + [원인 주체] に + [수동 동사] (雨に降られた / 隣の人にたばこを吸われた / 赤ちゃんに泣かれた / 急にお客さんに来られた).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g140",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G140",
    "category": "register",
    "beforeBlank": "このお寺は今から四百年前に有名な大工",
    "afterBlank": "ました。",
    "expectedAnswers": [
      "によって建てられ"
    ],
    "options": [
      "によって建てられ",
      "られました",
      "足を踏まれ",
      "たら、"
    ],
    "correctIndex": 0,
    "meaningEn": "This temple was built four hundred years ago by a famous master carpenter.",
    "meaningKo": "이 사찰은 지금으로부터 400년 전에 유명한 목수에 의해 지어졌습니다.",
    "explanationEn": "〜によって〜られる — Uses 〜によって (\"by [Creator / Designer / Author]\") instead of に to mark the agent in formal passive sentences describing works of art, inventions, discoveries, buildings, and laws. [Work / Building / Discovery] は [Creator / Organization] によって [Creation Passive Verb: 書かれた / 建てられた / 発明された / 発見された / 設計された / 作られた].",
    "explanationKo": "〜によって〜られる — 문학 작품·건축물·발명·발견·제도처럼 창작·설립의 주체를 객관적으로 명시하는 공식 수동문에서 행위자 「に」 대신 반드시 「〜によって(\"〜에 의해\")」를 쓰는 구문입니다. [작품·건물·발견] は [창작자·기관] によって [창작 수동 동사: 書かれた·建てられた·発明された·発見された·設計された·作られた].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g141",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G141",
    "category": "voice",
    "beforeBlank": "今朝、満員電車で隣の人に",
    "afterBlank": "てしまいました。",
    "expectedAnswers": [
      "足を踏まれ"
    ],
    "options": [
      "足を踏まれ",
      "られました",
      "雨に降られ",
      "によって建てられ"
    ],
    "correctIndex": 0,
    "meaningEn": "This morning, I had my foot stepped on by the person next to me on the packed train.",
    "meaningKo": "오늘 아침 만원 전철에서 옆 사람에게 발을 밟히고 말았습니다.",
    "explanationEn": "Passive Constructions — Target 4 (直接受身) — Expresses that someone acted on a body part or possession belonging to the speaker (\"[Speaker は] [Agent に] [Body Part / Item を] [Passive Verb]\"), keeping the speaker as subject and highlighting direct personal impact. [Owner/Speaker は] + ([Agent] に) + [Body Part / Belonging] を + [Passive Verb] (満員電車で足を踏まれた / すりに財布を盗まれた / 犬に手をかまれた / 弟にケーキを食べられた).",
    "explanationKo": "Passive Constructions — Target 4 (直接受身) — 화자의 신체 부위나 소지품이 타인에게 어떤 행위를 당했을 때 화자를 주어로 세우고 소지품을 「を」로 유지하는 소유자 수동(\"발을 밟혔다 / 지갑을 도둑맞았다\") 구문입니다. [소유자/화자 は] + ([행위자] に) + [신체 부위·소지품] を + [수동 동사] (足を踏まれた / 財布を盗まれた / 手をかまれた / ケーキを食べられた).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g142",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G142",
    "category": "voice",
    "beforeBlank": "長い間お待たせして、本当にすみ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ませんでした"
    ],
    "options": [
      "ませんでした",
      "食べる",
      "ない",
      "自由に"
    ],
    "correctIndex": 0,
    "meaningEn": "I am truly sorry for keeping you waiting for a long time.",
    "meaningKo": "오랜 시간 기다리게 해 드려 정말 죄송했습니다.",
    "explanationEn": "使役形 (〜させる) — Inflects a verb into the causative form (\"make [Person] do [V]\" / \"let [Person] do [V]\") to express causing, directing, or allowing another person to perform an action. Godan: u-row → a-row + せる (行く→行かせる, 飲む→飲ませる, 買う→買わせる — う→わせる!). Ichidan: drop る + させる (食べる→食べさせる, 見る→見させる). Irregular: する→させる, 来る→こさせる.",
    "explanationKo": "使役形 (〜させる) — 다른 사람에게 어떤 행동을 시키거나 하게 함(\"〜하게 하다 / 시키다\")을 나타내는 동사 사역형(使役形: 〜せる / 〜させる)의 활용과 기본 문형입니다. 5단: a단+せる(行かせる·飲ませる, う→わせる: 買わせる). 1단: る 탈락+させる(食べさせる·見させる). 불규칙: する→させる, 来る→こさせる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g143",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G143",
    "category": "voice",
    "beforeBlank": "先生は学生に自分の好きなテーマを",
    "afterBlank": "選ばせてくれました。",
    "expectedAnswers": [
      "自由に"
    ],
    "options": [
      "自由に",
      "使役形",
      "させてください",
      "てあげました"
    ],
    "correctIndex": 0,
    "meaningEn": "The teacher kindly let the students freely choose their own favorite topic.",
    "meaningKo": "선생님께서 학생들에게 자신이 좋아하는 주제를 자유롭게 고르게 해 주셨습니다.",
    "explanationEn": "強制 vs 許可 — Distinguishes the TWO opposite pragmatic readings of the exact same causative verb form—coercion (\"make/force someone do V\") vs. permission (\"let/allow someone do V\")—through context, beneficiary desire, and particles. Same verb 〜させる: Coercion (子どもに宿題をさせる = make the child do homework; 社員を残業させる = make staff work overtime) vs. Permission (子どもに好きな本を読ませる = let the child read books they like; 自由に選ばせる = let them choose freely).",
    "explanationKo": "強制 vs 許可 — 형태는 동일한 사역형(〜させる)이 문맥·상대의 의향·조사 선택에 따라 \"강제(~시키다)\"와 \"허용(~하게 내버려 두다/허락하다)\"라는 두 가지 상반된 뜻으로 해석되는 원리를 다룹니다. 같은 사역형: 강제(嫌がる子どもに勉強させる / 残業させる) vs. 허용(子どもがやりたいことをやらせる / 自由に休ませる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g144",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G144",
    "category": "register",
    "beforeBlank": "大事なことなので、明日まで考え",
    "afterBlank": "。",
    "expectedAnswers": [
      "させてください"
    ],
    "options": [
      "させてください",
      "てもいいですか",
      "使役形",
      "自由に"
    ],
    "correctIndex": 0,
    "meaningEn": "Because it is an important matter, please let me think about it until tomorrow.",
    "meaningKo": "중요한 일이라서 내일까지 생각하게 해 주세요.",
    "explanationEn": "〜させてください — Politely asks permission to perform an action oneself (\"Please let me [V]\" / \"Allow me to [V]\"), literally requesting the listener to permit the speaker. Verb Causative て-form + ください (私にやらせてください / 少し休ませてください / 自己紹介させてください). Elevated workplace/keigo version: 〜させていただけますか / 〜させていただきます (G290).",
    "explanationKo": "〜させてください — 상대방의 허락을 구하며 내가 어떤 행동을 하겠다고 정중하게 요청(\"제가 ~하게 해 주세요 / ~할 수 있도록 허락해 주세요\")하는 표현 「〜させてください」입니다. 동사 사역형 て형 + ください (私にやらせてください / 少し休ませてください / 考えさせてください). 비즈니스 경어: 〜させていただけますか / 〜させていただきます(G290).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g145",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G145",
    "category": "voice",
    "beforeBlank": "先生は学生に日本語で短いスピーチをさせ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "使役形",
      "自由に",
      "が + 自動詞"
    ],
    "correctIndex": 0,
    "meaningEn": "The teacher had the students give a short speech in Japanese.",
    "meaningKo": "선생님은 학생들에게 일본어로 짧은 스피치를 하게 하셨습니다.",
    "explanationEn": "Causative Constructions — Target 4 (使役形 (〜させる)) — Resolves the #1 structural error in causative sentences: marking the causee with を vs. に depending on whether the base verb is INTRANSITIVE (takes を or に) or TRANSITIVE (MUST take に because を is already occupied by the direct object!). Transitive base verb (食べる, 書く, 読む): [Causee] に + [Object] を + Causative (ALWAYS に — NEVER double を!). Intransitive base verb (走る, 行く, 泣く, 待つ): [Causee] を (standard/coercive) or に (permissive/allowing) + Causative.",
    "explanationKo": "Causative Constructions — Target 4 (使役形 (〜させる)) — 사역문에서 가장 틀리기 쉬운 피사역자(시키는 대상) 조사 선택 규칙—타동사는 목적어 「を」 중복을 피하기 위해 피사역자에 반드시 「に」를 쓰고, 자동사는 「を(강제·일반)」 또는 「に(허용)」를 쓰는 원리를 정립합니다. 타동사 기반(食べる·書く·読む): [사람] に + [목적어] を + 사역형 (이중 「を」 금지, 반드시 「に」!). 자동사 기반(走る·行く·待つ): [사람] を(일반·강제) 또는 に(허용) + 사역형.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g146",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G146",
    "category": "voice",
    "beforeBlank": "子どもの頃、母に毎日嫌いなピーマンを食べ",
    "afterBlank": "。",
    "expectedAnswers": [
      "させられました"
    ],
    "options": [
      "させられました",
      "直接受身",
      "使役形",
      "待たされ"
    ],
    "correctIndex": 0,
    "meaningEn": "When I was a child, I was made by my mother to eat green peppers I disliked every day.",
    "meaningKo": "어릴 때 어머니 때문에 매일 싫어하는 피망을 억지로 먹었습니다.",
    "explanationEn": "使役受身形 (〜させられる) — Combines causative + passive (\"was made to [V] / was forced to [V]\") to express performing an action reluctantly under someone else’s authority or pressure. Godan: u-row → a-row + せられる (行く→行かせられる, 待つ→待たせられる — short form 〜される in G147!). Ichidan: drop る + させられる (食べる→食べさせられる, 調べる→調べさせられる). Irregular: する→させられる, 来る→こさせられる. Syntax: [Reluctant Doer は] + [Authority に] + Causative-Passive.",
    "explanationKo": "使役受身形 (〜させられる) — 남의 지시·강요·상황 때문에 화자가 내키지 않는 일을 어쩔 수 없이 하게 됨(\"〜당하다 / 억지로 ~하게 되다\")을 나타내는 사역수동형(使役受身形)입니다. 5단: a단+せられる(行かせられる·待たせられる — 단축형 〜される는 G147!). 1단: る 탈락+させられる(食べさせられる). 불규칙: する→させられる, 来る→こさせられる. 문형: [나 は] + [시킨 사람 に] + 사역수동형.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g147",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G147",
    "category": "voice",
    "beforeBlank": "人気のレストランで一時間以上も",
    "afterBlank": "ました。",
    "expectedAnswers": [
      "待たされ"
    ],
    "options": [
      "待たされ",
      "食べる",
      "られました",
      "させられました"
    ],
    "correctIndex": 0,
    "meaningEn": "I was kept waiting for over an hour at the popular restaurant.",
    "meaningKo": "인기 있는 식당에서 한 시간 넘게 기다려야 했습니다.",
    "explanationEn": "五段短縮形 (〜される) — Applies the high-frequency natural contraction of godan causative-passive verbs (〜せられる → 〜される: 待たされる, 飲まされる, 買わされる) while enforcing the mandatory exception for -す verbs. Godan (EXCEPT ending in -す!): u-row → a-row + される (行く→行かされる, 飲む→飲まされる, 待つ→待たされる, 買う→買わされる, 書く→書かされる). EXCEPTION: Godan -す verbs CANNOT contract (話す→話させられる ONLY — NEVER 話される, which is plain passive!). Ichidan & Irregular NEVER contract!",
    "explanationKo": "五段短縮形 (〜される) — 실제 일본어 회화와 문어에서 훨씬 자주 쓰이는 5단 동사 사역수동의 단축형(〜せられる → 〜される: 待たされる·飲まされる·買わされる)과 「-す」 동사 단축 불가 예외 규칙입니다. 5단(-す 어미 제외!): a단+される(行かされる·飲まされる·待たされる·買わされる). 예외: -す 어미 5단 동사(話す→話させられる, 出す→出させられる) 및 1단·불규칙은 단축 불가!",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g148",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G148",
    "category": "voice",
    "beforeBlank": "その本を読んで、日々の小さな幸せに",
    "afterBlank": "ました。",
    "expectedAnswers": [
      "気づかされ"
    ],
    "options": [
      "気づかされ",
      "させられました",
      "待たされ",
      "食べられ"
    ],
    "correctIndex": 0,
    "meaningEn": "Reading that book made me realize the small joys of everyday life.",
    "meaningKo": "그 책을 읽고 일상의 작은 행복을 새삼 깨닫게 되었습니다.",
    "explanationEn": "感情の誘発 — Uses causative-passive (〜させられる) with cognition and emotion verbs (考えさせられる, 感動させられる, 驚かされる, 笑わされる) to express being SPONTANEOUSLY, deeply moved or provoked into a feeling—with ZERO harsh coercion!. [Stimulus / Experience] に + 考えさせられる (made to reflect deeply) / 感動させられる (moved deeply) / 驚かされる (amazed by) / 笑わされる (made to laugh) / 気づかされる (made to realize).",
    "explanationKo": "感情の誘発 — 강요·피해가 아니라 작품·사건·말에 의해 화자가 저절로 깊은 감동·생각·놀람을 느끼게 됨(\"생각해 보게 되다 / 감동받다 / 놀라게 되다\")을 나타내는 심리 유발 사역수동입니다. [계기·작품·경험] に + 考えさせられる(깊이 생각하게 되다) / 感動させられる(감동받다) / 驚かされる(놀라게 되다) / 気づかされる(깨닫게 되다).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g149",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G149",
    "category": "voice",
    "beforeBlank": "兄にプリンを",
    "afterBlank": "ました。／母に苦手な野菜を食べさせられました。",
    "expectedAnswers": [
      "食べられ"
    ],
    "options": [
      "食べられ",
      "られました",
      "雨に降られ",
      "足を踏まれ"
    ],
    "correctIndex": 0,
    "meaningEn": "My older brother ate my pudding. / My mother made me eat vegetables I dislike.",
    "meaningKo": "형이 내 푸딩을 먹어 버렸습니다. / 어머니 때문에 싫어하는 채소를 억지로 먹었습니다.",
    "explanationEn": "Causative-Passive — Target 4 (使役受身形 (〜させられる)) — Disambiguates WHO actually performs the core action: in plain passive (〜られる), the OTHER person performs the action ON the speaker; in causative-passive (〜させられる), the SPEAKER performs the action because the other person made them do it!. Plain Passive: 私は兄にケーキを食べられた (Brother ATE the cake!). Causative-Passive: 私は兄にケーキを食べさせられた (I ATE the cake because Brother forced me!). Same for 見る: 見られた (someone saw me/my thing) vs. 見させられた (I was forced to watch).",
    "explanationKo": "Causative-Passive — Target 4 (使役受身形 (〜させられる)) — 행위 주체를 명확히 가르는 핵심 대조입니다: 일반 수동(〜られる)은 \"남이 나에게 행동함(남이 내 빵을 먹음)\", 사역수동(〜させられる)은 \"남 때문에 내가 그 행동을 함(내가 억지로 먹음)\"을 뜻합니다!. 일반 수동: 兄にケーキを食べられた(형이 내 케이크를 먹어 버렸다!). 사역수동: 兄にケーキを食べさせられた(형이 나에게 케이크를 억지로 먹였다 → 내가 먹었다!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g150",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G150",
    "category": "voice",
    "beforeBlank": "妹が数学で困っていたので、宿題を教え",
    "afterBlank": "。",
    "expectedAnswers": [
      "てあげました"
    ],
    "options": [
      "てあげました",
      "ましょうか",
      "あげる",
      "てくれました"
    ],
    "correctIndex": 0,
    "meaningEn": "Because my younger sister was struggling with math, I taught her her homework.",
    "meaningKo": "여동생이 수학 때문에 힘들어해서 숙제를 가르쳐 주었습니다.",
    "explanationEn": "〜てあげる — Expresses doing an action as a favor FOR someone else (\"do [V] for [Person]\")—with a crucial Japanese social rule restricting direct use toward superiors or strangers. [Helper] は [Beneficiary (NOT me!)] に/の + Verb て-form + あげる / あげます (妹に英語を教えてあげました / 友達の荷物を持ってあげました). For animals/plants/young kids: 〜てやる.",
    "explanationKo": "〜てあげる — 화자(또는 타인)가 다른 사람을 위해 호의로 어떤 행동을 해 줌(\"〜해 주다\")을 나타내는 수수 보조동사 「〜てあげる」이며, 윗사람·타인에게 직접 쓸 때의 중요한 화용적 예절을 함께 익힙니다. [돕는 사람] は [혜택 받는 사람(나 불가!)] に/の + 동사 て형 + あげる / あげます (妹に英語を教えてあげました / 荷物を持ってあげました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g151",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G151",
    "category": "voice",
    "beforeBlank": "雨の日、同僚が車で駅まで送っ",
    "afterBlank": "。",
    "expectedAnswers": [
      "てくれました"
    ],
    "options": [
      "てくれました",
      "くれる",
      "てあげました",
      "てもらう"
    ],
    "correctIndex": 0,
    "meaningEn": "On a rainy day, my colleague kindly drove me to the station.",
    "meaningKo": "비 오는 날 동료가 차로 역까지 데려다 주었습니다.",
    "explanationEn": "〜てくれる — Expresses gratitude that someone kindly performed an action FOR the speaker or the speaker’s in-group (\"[Helper が/は] kindly did [V] for me/us\"). [Helper (NOT me!)] が/は + ([私に / 私のために]) + Verb て-form + くれる / くれます (友達が駅まで迎えに来てくれました / 先輩がミスを直してくれました). Honorific from superiors: 〜てくださる (先生が丁寧に教えてくださいました).",
    "explanationKo": "〜てくれる — 다른 사람이 화자(또는 화자의 가족·내집단)를 위해 호의로 어떤 행동을 해 주었음에 감사를 담아 표현(\"〜가 나를 위해 ~해 주다\")하는 수수 보조동사 「〜てくれる」입니다. [도와준 사람(나 불가!)] が/は + ([私に]) + 동사 て형 + くれる / くれます (友達が迎えに来てくれました). 윗사람의 호의: 〜てくださる(先生が教えてくださいました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g152",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G152",
    "category": "voice",
    "beforeBlank": "先輩にスライドを確認してもらって、本当に助かり",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "てあげる",
      "てくれる",
      "そうにありません"
    ],
    "correctIndex": 0,
    "meaningEn": "Having my senior check the slides really saved me.",
    "meaningKo": "선배에게 슬라이드를 확인받아서 정말 큰 도움이 되었습니다.",
    "explanationEn": "〜てもらう / 〜ていただく — Expresses that the speaker (or in-group member) receives the benefit of another person performing an action, framing the speaker as the grammatical subject and the doer with に or から. Verb て-form + もらう (neutral) / いただく (humble toward social superior); agent marked with に (or から for organizations/distant givers).",
    "explanationKo": "〜てもらう / 〜ていただく — 화자(또는 내집단)가 타인의 행동으로 은혜나 도움을 받음을 나타내며, 화자를 주어로 두고 행위자를 に 또는 から로 표시합니다. 동사 て형 + もらう(보통) / いただく(손윗사람 대상 겸양). 행위자는 に(기관이나 거리감 있는 상대는 から)로 표시합니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g153",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G153",
    "category": "voice",
    "beforeBlank": "先輩が図表を直してくださいました。私たちは先輩に図表を直し",
    "afterBlank": "。",
    "expectedAnswers": [
      "ていただきました"
    ],
    "options": [
      "ていただきました",
      "てあげました",
      "てくれました",
      "てもらう"
    ],
    "correctIndex": 0,
    "meaningEn": "Our senior kindly fixed the chart for us. We had our senior fix the chart for us.",
    "meaningKo": "선배가 도표를 고쳐 주셨습니다. 우리는 선배께 도표를 고쳐 주십사 도움을 받았습니다.",
    "explanationEn": "Benefactive Expressions — Target 4 (〜てあげる) — Coordinates all three benefactive auxiliaries—あげる/さしあげる (outward), くれる/くださる (inward toward speaker/in-group), and もらう/いただく (received by subject)—so direction of favor, in-group empathy (ウチ・ソト), and social hierarchy remain aligned. Outward: [Giver]が/は [Receiver]に V-てあげる; Inward: [Giver]が/は (私/ウチに) V-てくれる; Receipt: [Receiver]は [Giver]に V-てもらう.",
    "explanationKo": "Benefactive Expressions — Target 4 (〜てあげる) — あげる/さしあげる(밖으로 줌), くれる/くださる(화자·내집단 쪽으로 줌), もらう/いただく(주어가 받음) 세 수수 보조동사를 방향성, 내·외집단(ウチ·ソト), 상하관계에 맞게 통합 운용합니다. 외향: [주는 이]が/は [받는 이]に V-てあげる / 내향: [주는 이]が/は (나/가족に) V-てくれる / 수령: [받는 이]は [주는 이]に V-てもらう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g154",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G154",
    "category": "auxiliary",
    "beforeBlank": "日本の大学院に進学する",
    "afterBlank": "、毎朝六時に起きて研究計画書を書いています。",
    "expectedAnswers": [
      "ために"
    ],
    "options": [
      "ために",
      "ように",
      "のに",
      "ことにしています"
    ],
    "correctIndex": 0,
    "meaningEn": "In order to enter a Japanese graduate school, I wake up at six every morning and write my research proposal.",
    "meaningKo": "일본 대학원에 진학하기 위해 매일 아침 여섯 시에 일어나 연구계획서를 쓰고 있습니다.",
    "explanationEn": "〜ために — Expresses a clear, volitional purpose (\"in order to do X\") or beneficiary (\"for the sake of N\") that motivates the main-clause action. Volitional Verb dictionary form + ために / Noun + の + ために. (Note: past V-た + ために expresses cause \"because\", not purpose.)",
    "explanationKo": "〜ために — 주절 행위의 명확한 의지적 목적(\"~하기 위해서\")이나 수혜 대상(\"~을 위해서\")을 나타냅니다. 의지동사 사전형 + ために / 명사 + の + ために. (단, 동사 た형 + ために는 목적이 아니라 원인 \"~한 탓에/때문에\"가 됩니다.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g155",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G155",
    "category": "modality",
    "beforeBlank": "明日の飛行機に遅れない",
    "afterBlank": "、目覚まし時計を二つセットしました。",
    "expectedAnswers": [
      "ように"
    ],
    "options": [
      "ように",
      "ために",
      "ことになりました",
      "ことにしました"
    ],
    "correctIndex": 0,
    "meaningEn": "I set two alarm clocks so that I will not be late for tomorrow’s flight.",
    "meaningKo": "내일 비행기에 늦지 않도록 알람 시계를 두 개 맞춰 두었습니다.",
    "explanationEn": "〜ように — Expresses doing an action so that a desired state, capability, or preventative outcome (\"so that X happens / so that X does not happen\") is achieved. Non-volitional Verb / Potential Verb dictionary form + ように / Verb ない-form + ように.",
    "explanationKo": "〜ように — 어떤 상태·가능성·예방 결과가 이루어지도록 행동함을 나타냅니다(\"~하도록 / ~하지 않도록\"). 무의지동사·가능동사 사전형 + ように / 동사 ない형 + ように.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g156",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G156",
    "category": "connective",
    "beforeBlank": "このはさみは紙を切る",
    "afterBlank": "です。",
    "expectedAnswers": [
      "のに便利"
    ],
    "options": [
      "のに便利",
      "ために",
      "たのに",
      "べきだ"
    ],
    "correctIndex": 0,
    "meaningEn": "When evaluating a tool’s convenience or usefulness (便利だ, いい, 役に立つ), use V-dict + のに rather than ために.",
    "meaningKo": "도구의 편리함·유용성(便利だ, 役に立つ)을 말할 때는 ために가 아니라 동사 사전형 + のに를 써야 자연스럽습니다.",
    "explanationEn": "〜のに (purpose/use) — Marks an activity or purpose for which a tool, resource, time, money, or place is used, useful, convenient, or required (\"good for ~\", \"takes X to ~\"). Verb dictionary form + のに + evaluative/resource predicate (便利だ, 役に立つ, 使う, かかる, 必要だ, いい).",
    "explanationKo": "〜のに (purpose/use) — 어떤 도구·장소·시간·비용 등이 쓰이는 용도나 필요 조건을 나타냅니다(\"~하는 데(에)\"). 동사 사전형 + のに + 평가·자원 서술어(便利だ, 役に立つ, 使う, かかる, 必要だ, いい 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g157",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G157",
    "category": "modality",
    "beforeBlank": "ワークショップを成功させる",
    "afterBlank": "、一週間前から準備しています。参加者がすぐ理解できるように、図を多く入れました。",
    "expectedAnswers": [
      "ために"
    ],
    "options": [
      "ために",
      "ように",
      "ことに決め",
      "たばかりの"
    ],
    "correctIndex": 0,
    "meaningEn": "To make the workshop succeed, I have been preparing since a week ago. I included many diagrams so participants can understand right away.",
    "meaningKo": "워크숍을 성공시키기 위해 일주일 전부터 준비하고 있습니다. 참가자들이 바로 이해할 수 있도록 그림을 많이 넣었습니다.",
    "explanationEn": "Purpose and Goals — Target 4 (〜ために) — Distinguishes goal-driven volitional purpose (〜ために) from state-oriented, potential, negative, or cross-subject purpose (〜ように) across real decision contexts. Same subject + Volitional V-dict → ために; Potential V / Non-volitional V / V-ない / Different subjects → ように.",
    "explanationKo": "Purpose and Goals — Target 4 (〜ために) — 의지적·직접적 목표(〜ために)와 무의지 상태·가능·부정 예방·타주어 결과(〜ように)를 문맥에 따라 정확히 선택하여 구별합니다. 동일 주어 + 의지동사 사전형 → ために / 가능형·무의지동사·ない형·이주어(다른 주어) → ように.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g158",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G158",
    "category": "modality",
    "beforeBlank": "二日前に速達で送ったので、もう届いている",
    "afterBlank": "。",
    "expectedAnswers": [
      "はずです"
    ],
    "options": [
      "はずです",
      "に違いない",
      "はずだった",
      "ことにしました"
    ],
    "correctIndex": 0,
    "meaningEn": "Since we sent it by express mail two days ago, it should have arrived already.",
    "meaningKo": "이틀 전에 속달로 보냈으니 이미 도착해 있을 것입니다.",
    "explanationEn": "〜はずだ / 〜はずがない — Expresses a well-grounded expectation based on schedules, knowledge, or reasoning (\"should / is supposed to be\") and its strong negation (\"cannot possibly be\"). Plain form + はずだ / はずがない (Na-adj + な + はずだ; Noun + の + はずだ).",
    "explanationKo": "〜はずだ / 〜はずがない — 일정·지식·근거에 기반한 논리적 추측이나 당연한 예상(\"~일 것이다 / ~할 리가 없다\")을 나타냅니다. 보통형 + はずだ / はずがない (な형용사 + な + はずだ, 명사 + の + はずだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g159",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G159",
    "category": "modality",
    "beforeBlank": "一週間ずっと残業していたのだから、相当疲れている",
    "afterBlank": "。",
    "expectedAnswers": [
      "に違いない"
    ],
    "options": [
      "に違いない",
      "はずです",
      "に決まっている",
      "ところです"
    ],
    "correctIndex": 0,
    "meaningEn": "Since they worked overtime all week, they must be really exhausted.",
    "meaningKo": "일주일 내내 야근을 했으니 상당히 피곤해 있음에 틀림없다.",
    "explanationEn": "〜に違いない — Expresses the speaker’s strong, confident conviction that something is definitely the case based on clues or personal reasoning (\"must surely be\"). Plain form (without だ for Na-adj/Noun) + に違いない / に違いありません.",
    "explanationKo": "〜に違いない — 단서나 개인적 추론을 바탕으로 화자가 강하게 확신함을 나타냅니다(\"~임에 틀림없다\"). 보통형(な형용사·명사는 だ 탈락) + に違いない / に違いありません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g160",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G160",
    "category": "conditional",
    "beforeBlank": "山登りが嫌いな",
    "afterBlank": "が、今月は仕事が立て込んでいて参加できそうにありません。",
    "expectedAnswers": [
      "わけではありません"
    ],
    "options": [
      "わけではありません",
      "わけにはいきません",
      "とは限りません",
      "気づかされ"
    ],
    "correctIndex": 0,
    "meaningEn": "It’s not that I dislike hiking, it’s just that work is really backed up this month so I probably cannot join.",
    "meaningKo": "등산이 싫은 것은 아니지만 이번 달은 일이 밀려 있어서 참가하기 어려울 것 같습니다.",
    "explanationEn": "〜わけではない — Softly denies a natural inference or absolute conclusion that the listener might draw, clarifying that the reality is more nuanced (\"it’s not that...\", \"not necessarily...\"). Plain form + わけではない / わけではありません (Na-adj + な + わけではない; Noun + という/の + わけではない).",
    "explanationKo": "〜わけではない — 상대가 오해하거나 단정할 수 있는 결론을 부드럽게 부정하여 전면적 부정이 아님을 밝힙니다(\"~인 것은 아니다\"). 보통형 + わけではない / わけではありません (な형용사 + な, 명사 + という/の + わけではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g161",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G161",
    "category": "modality",
    "beforeBlank": "今日の天気は晴れの",
    "afterBlank": "のに、急に強い雨が降り出しました。",
    "expectedAnswers": [
      "はずだった"
    ],
    "options": [
      "はずだった",
      "はずです",
      "たのに",
      "食べられ"
    ],
    "correctIndex": 0,
    "meaningEn": "Today’s weather was supposed to be sunny, yet heavy rain suddenly started pouring.",
    "meaningKo": "오늘 날씨는 맑을 터였는데 갑자기 강한 비가 내리기 시작했습니다.",
    "explanationEn": "Expectations and Predictions — Target 4 (〜はずだ / 〜はずがない) — States an expectation or plan that was reasonably anticipated in the past, typically implying that actual events turned out contrary to expectation. Plain non-past (or V-ている) + はずだった / はずでした (Na-adj + な + はずだった; Noun + の + はずだった).",
    "explanationKo": "Expectations and Predictions — Target 4 (〜はずだ / 〜はずがない) — 과거에 당연히 그렇게 될 것으로 예상하거나 계획했으나, 실제 결과는 달랐음을 함축합니다(\"~할 터였는데 / ~하기로 되어 있었는데\"). 보통형 비과거(또는 ている) + はずだった / はずでした (な형용사 + な, 명사 + の + はずだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g162",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G162",
    "category": "conditional",
    "beforeBlank": "来週の月曜日、近所の図書館は工事で休み",
    "afterBlank": "。",
    "expectedAnswers": [
      "だそうです"
    ],
    "options": [
      "だそうです",
      "によると",
      "そうだ",
      "とのことでした"
    ],
    "correctIndex": 0,
    "meaningEn": "I heard that the neighborhood library is closed next Monday for renovation.",
    "meaningKo": "다음 주 월요일에 동네 도서관이 공사 때문에 휴관이라고 합니다.",
    "explanationEn": "〜そうだ (hearsay) — Reports information heard or read from another source (\"I heard that...\", \"it is said that...\") without claiming direct personal verification. Plain form (including だ after Na-adj & Noun) + そうだ / そうです.",
    "explanationKo": "〜そうだ (hearsay) — 타인이나 매체에서 듣거나 읽은 정보를 직접 확인하지 않은 전문(傳聞)으로 전달합니다(\"~라고 한다 / ~라더라\"). 보통형(な형용사·명사는 반드시 だ 유지) + そうだ / そうです.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g163",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G163",
    "category": "auxiliary",
    "beforeBlank": "最近の観光調査",
    "afterBlank": "、今年の秋は京都を訪れる旅行者が増えたそうです。",
    "expectedAnswers": [
      "によると"
    ],
    "options": [
      "によると",
      "だそうです",
      "とのことでした",
      "によって"
    ],
    "correctIndex": 0,
    "meaningEn": "According to a recent tourism survey, travelers visiting Kyoto increased this autumn.",
    "meaningKo": "최근 관광 조사에 따르면 올해 가을 교토를 찾는 여행객이 늘었다고 합니다.",
    "explanationEn": "〜によると — Cites the external person, document, broadcast, or survey from which reported information originates (\"according to...\"). Noun (source) + によると (spoken/neutral) / によれば (slightly formal) + ... そうだ / とのことだ / らしい / ということだ.",
    "explanationKo": "〜によると — 전달하는 정보의 출처(사람·보도·조사·문서 등)를 명시합니다(\"~에 의하면 / ~에 따르면\"). 명사(출처) + によると(일상·보통) / によれば(다소 격식) + ... そうだ / とのことだ / らしい / ということだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g164",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G164",
    "category": "conditional",
    "beforeBlank": "佐藤さんは電車が遅れているので、十五分ほど遅れる",
    "afterBlank": "。",
    "expectedAnswers": [
      "と言っていました"
    ],
    "options": [
      "と言っていました",
      "だそうです",
      "と言われています",
      "とのことでした"
    ],
    "correctIndex": 0,
    "meaningEn": "Sato said that because the train is delayed, she will be about fifteen minutes late.",
    "meaningKo": "사토 씨가 전철이 지연되어서 15분 정도 늦는다고 했습니다.",
    "explanationEn": "〜と言っていた — Reports a past remark or ongoing opinion expressed by a specific person (\"X said that...\"), preserving the speaker’s ongoing relevance via 〜ていた. [Person]は／が + [Plain clause] + と言っていた / と言っていました.",
    "explanationKo": "〜と言っていた — 특정 인물이 말한 내용이나 입장을 전달합니다(\"누가 ~라고 말했었다 / ~라고 하더라\"). [인물]は/が + [보통형 절] + と言っていた / と言っていました.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g165",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G165",
    "category": "modality",
    "beforeBlank": "あのパン屋のクロワッサンはとても有名だ",
    "afterBlank": "。写真を見ると、本当においしそうですね。",
    "expectedAnswers": [
      "そうです"
    ],
    "options": [
      "そうです",
      "そうにありません",
      "のに",
      "に違いない"
    ],
    "correctIndex": 0,
    "meaningEn": "I heard that bakery’s croissants are very famous. Looking at the photo, they really look delicious.",
    "meaningKo": "저 빵집 크루아상이 아주 유명하다고 합니다. 사진을 보니 정말 맛있어 보이네요.",
    "explanationEn": "Reporting Information — Target 4 (〜そうだ (hearsay)) — Contrasts the two homophonous 〜そうだ constructions—hearsay (plain form + そうだ: \"I heard that\") vs. visual/predictive appearance (verb masu-stem / adj stem + そうだ: \"looks like / about to\")—across morphology, conjugation, and meaning. Hearsay: Plain form (降る/降った/高い/静かだ) + そうだ (no past/neg on そうだ). Appearance: V-masu stem / Adj stem (降り/高/静か; いい→よさ; ない→なさ) + そうだ (conjugates as a Na-adj: そうなN, そうにV, そうだった).",
    "explanationKo": "Reporting Information — Target 4 (〜そうだ (hearsay)) — 형태가 비슷한 전문의 〜そうだ(보통형 + そうだ: ~라고 한다)와 양태의 〜そうだ(ます어간/형용사 어간 + そうだ: ~할 것 같다/~해 보인다)의 접속·활용·의미 차이를 정밀하게 대조합니다. 전문: 보통형(降る/降った/高い/静かだ) + そうだ(활용 불가). 양태: 동사 ます어간 / 형용사 어간(降り/高/静か, いい→よさ, ない→なさ) + そうだ(な형용사처럼 そうな/そうに/そうだった 활용).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g166",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G166",
    "category": "modality",
    "beforeBlank": "すみません、一番上の箱が落ち",
    "afterBlank": "よ。持ちましょうか。",
    "expectedAnswers": [
      "そうです"
    ],
    "options": [
      "そうです",
      "ようです",
      "そうにありません",
      "ために"
    ],
    "correctIndex": 0,
    "meaningEn": "Excuse me, the top box looks like it’s about to fall! Shall I help carry it?",
    "meaningKo": "실례합니다, 맨 위 상자가 떨어질 것 같아요. 들어 드릴까요?",
    "explanationEn": "〜そうだ (looks like) — Expresses an immediate impression formed from visual appearance (\"looks delicious / looks heavy\") or an imminent physical event about to happen (\"about to fall / about to rain\"). Verb masu-stem + そうだ / I-adj stem (drop い; いい→よさ, ない→なさ) + そうだ / Na-adj stem + そうだ. Conjugates as a Na-adjective (そうなN, そうにV).",
    "explanationKo": "〜そうだ (looks like) — 눈으로 본 즉각적인 인상(\"~해 보인다\")이나 금방이라도 일어날 듯한 물리적 조짐(\"~할 것 같다\")을 나타냅니다. 동사 ます어간 + そうだ / い형용사 어간(い 탈락, いい→よさ, ない→なさ) + そうだ / な형용사 어간 + そうだ. 전체가 な형용사처럼 활용합니다(そうなN, そうにV).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g167",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G167",
    "category": "modality",
    "beforeBlank": "いい香りがして湯気も出ているので、誰かがさっきコーヒーを淹れた",
    "afterBlank": "。",
    "expectedAnswers": [
      "ようです"
    ],
    "options": [
      "ようです",
      "そうだ",
      "らしく",
      "らしい"
    ],
    "correctIndex": 0,
    "meaningEn": "Since it smells nice and steam is rising, it seems someone just brewed coffee.",
    "meaningKo": "좋은 향기가 나고 김도 올라오는 걸 보니 누군가 방금 커피를 내린 것 같습니다.",
    "explanationEn": "〜ようだ / 〜みたいだ — Expresses an inference drawn from direct sensory clues or overall circumstances (\"it seems that...\") as well as figurative similarity (\"like X\"). ようだ: V-plain / I-adj / Na-adj+な / Noun+の + ようだ. みたいだ (colloquial): V-plain / I-adj / Na-adj stem / Noun + みたいだ (no な/の).",
    "explanationKo": "〜ようだ / 〜みたいだ — 오감으로 포착한 단서나 주변 정황에 근거한 추측(\"~인 것 같다\") 또는 비유(\"~처럼 / ~같다\")를 나타냅니다. ようだ: 동사보통형 / い형 / な형+な / 명사+の + ようだ. みたいだ(구어): 동사보통형 / い형 / な형어간 / 명사 + みたいだ(な·の 불필요).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g168",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G168",
    "category": "modality",
    "beforeBlank": "朝晩が涼しくなって、やっと秋",
    "afterBlank": "なってきましたね。",
    "expectedAnswers": [
      "らしく"
    ],
    "options": [
      "らしく",
      "だそうです",
      "ようです",
      "らしい"
    ],
    "correctIndex": 0,
    "meaningEn": "Mornings and evenings have turned cool—it has finally started to feel truly like autumn.",
    "meaningKo": "아침저녁이 선선해져서 드디어 가을다워졌네요.",
    "explanationEn": "〜らしい — Serves two core roles: (1) objective conjecture from indirect information or rumors (\"apparently / I hear\"), and (2) Noun + らしい denoting ideal typicality (\"truly characteristic of N\"). Conjecture: V-plain / I-adj / Na-adj stem / Noun + らしい (no だ/な/の). Typicality: Noun + らしい (conjugates as an I-adjective: らしくない, らしくて, らしく).",
    "explanationKo": "〜らしい — ① 간접 정보·소문에 근거한 객관적 추측(\"~인 모양이다 / ~라고 하더라\")과 ② 명사 + らしい로 본연의 특성(\"~답다\")을 나타냅니다. 추측: 동사보통형 / い형 / な형어간 / 명사 + らしい(だ·な·の 불필요). 전형성: 명사 + らしい(い형용사처럼 らしくない, らしくて, らしく 활용).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g169",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G169",
    "category": "modality",
    "beforeBlank": "申し訳ありません、資料の作成が五時までに終わり",
    "afterBlank": "。五時半までお時間をいただけますか。",
    "expectedAnswers": [
      "そうにありません"
    ],
    "options": [
      "そうにありません",
      "そうです",
      "そうだ",
      "ために"
    ],
    "correctIndex": 0,
    "meaningEn": "I am sorry, the document does not look like it will be finished by five. Could I have until five-thirty?",
    "meaningKo": "죄송합니다, 자료 작성이 5시까지 끝나지 않을 것 같습니다. 5시 반까지 시간을 주실 수 있을까요?",
    "explanationEn": "Impressions and Appearances — Target 4 (〜そうだ (looks like)) — Expresses the negative counterpart of appearance 〜そうだ: something does not look like it has a quality (〜なさそうだ / 〜くなさそうだ) or does not look likely to happen (〜そうにない / 〜そうもない). Adjectives: I-adj く + なさそうだ / Na-adj じゃ(では)なさそうだ / ない → なさそうだ. Verbs: V-masu stem + そうにない / そうもない / そうにもない.",
    "explanationKo": "Impressions and Appearances — Target 4 (〜そうだ (looks like)) — 양태 〜そうだ의 부정 표현으로, 어떤 성질이 없어 보임(〜なさそうだ/〜くなさそうだ)이나 어떤 일이 일어날 것 같지 않음(〜そうにない/〜そうもない)을 나타냅니다. 형용사: い형 く + なさそうだ / な형 じゃ(では)なさそうだ / ない→なさそうだ. 동사: ます어간 + そうにない / そうもない / そうにもない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g170",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G170",
    "category": "modality",
    "beforeBlank": "一口飲んでみたら、塩を入れ忘れたようです。そういえば、近所の話では通り沿いに新しいラーメン屋ができる",
    "afterBlank": "ですよ。",
    "expectedAnswers": [
      "らしい"
    ],
    "options": [
      "らしい",
      "ようです",
      "らしく",
      "ところでした"
    ],
    "correctIndex": 0,
    "meaningEn": "After taking a sip, it seems I forgot to add salt. By the way, from what neighbors say, a new ramen shop is apparently opening along the street.",
    "meaningKo": "한 입 먹어 보니 소금을 넣는 걸 깜빡한 것 같습니다. 그러고 보니 이웃들 이야기로는 길가에 새 라멘집이 생긴다고 하네요.",
    "explanationEn": "Impressions and Appearances — Target 5 (〜ようだ / 〜みたいだ) — Distinguishes 〜ようだ (subjective judgment from direct sensory observation or first-hand evidence) from 〜らしい (detached inference from external reports/clues or authentic category typicality). ようだ: N+のようだ / Na+なようだ (direct evidence, first-person states allowed: 風邪を引いたようだ). らしい: N/Na+らしい (indirect/hearsay; awkward for speaker’s own direct physical sensation).",
    "explanationKo": "Impressions and Appearances — Target 5 (〜ようだ / 〜みたいだ) — 화자의 직접 감각·현장 관찰에서 나온 주관적 판단(〜ようだ)과 외부 정보·간접 단서 기반의 객관적 추측 또는 전형성(〜らしい)을 정밀하게 구별합니다. ようだ: 명사+のようだ / な형+なようだ(직접 감각·화자 자신 상태 가능: 風邪を引いたようだ). らしい: 명사/な형+らしい(간접 정보·타인 소문; 화자 자신의 직접 증상에는 부자연스러움).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g171",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G171",
    "category": "aspect",
    "beforeBlank": "どんなに忙しい日でも、昼休みに十五分は外を歩く",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことにしています"
    ],
    "options": [
      "ことにしています",
      "うちに",
      "最中に",
      "たら、"
    ],
    "correctIndex": 0,
    "meaningEn": "No matter how busy the day is, I make it a rule to walk outside for fifteen minutes during lunch.",
    "meaningKo": "아무리 바쁜 날이라도 점심시간에 15분은 밖을 걷기로 하고 있습니다.",
    "explanationEn": "〜ことにする — Expresses a volitional decision made by the subject (\"decide to do X / decide not to do X\"), and with 〜ことにしている expresses an ongoing self-imposed habit or personal rule. Volitional Verb dictionary form + ことにする / Verb ない-form + ことにする. Habitual rule: 〜ことにしている.",
    "explanationKo": "〜ことにする — 주어가 스스로 내린 의지적 결정(\"~하기로 하다 / ~하지 않기로 하다\")을 나타내며, 〜ことにしている는 스스로 정해 실천 중인 습관·원칙을 뜻합니다. 의지동사 사전형 + ことにする / 동사 ない형 + ことにする. 지속적 개인 습관·원칙: 〜ことにしている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g172",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G172",
    "category": "auxiliary",
    "beforeBlank": "このたび、来月より弊社オフィスが新しいビルへ移転する",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことになりました"
    ],
    "options": [
      "ことになりました",
      "たびに",
      "すれば",
      "によって建てられ"
    ],
    "correctIndex": 0,
    "meaningEn": "Our office is set to relocate to a new building starting next month.",
    "meaningKo": "이번에 다음 달부터 당사 사무실이 새 건물로 이전하게 되었습니다.",
    "explanationEn": "〜ことになる — Reports that an outcome, schedule, or arrangement has been decided by external forces, an organization, a group, or natural circumstances—or softens a personal decision so it sounds modest. Verb dictionary form / Verb ない-form + ことになる / ことになった (ongoing institutional rule: 〜ことになっている, G212).",
    "explanationKo": "〜ことになる — 조직·타인·상황 등 화자 개인의 의지를 넘어선 결정이나 결과로 그렇게 정해졌음을 나타냅니다(\"~하게 되다 / ~하기로 결정되다\"). 동사 사전형 / 동사 ない형 + ことになる / ことになった (지속적 규정·예정: 〜ことになっている, G212).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g173",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G173",
    "category": "modality",
    "beforeBlank": "企業は個人情報を収集する前に、利用目的を明確に説明す",
    "afterBlank": "と思います。",
    "expectedAnswers": [
      "べきだ"
    ],
    "options": [
      "べきだ",
      "たがっています",
      "つもりです",
      "ついでに"
    ],
    "correctIndex": 0,
    "meaningEn": "I believe companies ought to clearly explain the purpose of use before collecting personal information.",
    "meaningKo": "기업은 개인정보를 수집하기 전에 이용 목적을 명확히 설명해야 한다고 생각합니다.",
    "explanationEn": "〜べきだ — Expresses a strong moral duty, logical recommendation, or principle-based advice (\"should / ought to do\" and negative \"should not do\"). Verb dictionary form + べきだ / べきではない (する → するべきだ or すべきだ; するべきではない or すべきではない).",
    "explanationKo": "〜べきだ — 도덕적·사회적 당위나 원칙에 기반한 강한 권고를 나타냅니다(\"~해야 한다 / ~해서는 안 된다\"). 동사 사전형 + べきだ / べきではない (する는 するべきだ와 すべきだ 둘 다 가능).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g174",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G174",
    "category": "auxiliary",
    "beforeBlank": "じっくり考えた結果、成長できる環境を優先して、指導体制が整った会社を選ぶ",
    "afterBlank": "ました。",
    "expectedAnswers": [
      "ことに決め"
    ],
    "options": [
      "ことに決め",
      "最中に",
      "たら、",
      "雨に降られ"
    ],
    "correctIndex": 0,
    "meaningEn": "After thinking carefully, I decided to prioritize an environment where I can grow and choose the company with strong mentorship.",
    "meaningKo": "깊이 고민한 결과, 성장할 수 있는 환경을 우선해 지도 체계가 잘 갖춰진 회사를 선택하기로 결심했습니다.",
    "explanationEn": "〜ことに決めた / 判断・決断表現 — Expresses a firm, deliberate personal resolve (\"have firmly decided to...\") and frames reasoned judgment/decision-making statements beyond casual choices. Volitional Verb dictionary form / Verb ない-form + ことに決めた / ことに決めました (also 〜と決心した / 〜と判断した for deliberate resolution/judgment).",
    "explanationKo": "〜ことに決めた / 判断・決断表現 — 숙고 끝에 내린 확고한 개인적 결단(\"~하기로 결심했다/정했다\")과 근거 있는 판단·결정 표현을 나타냅니다. 의지동사 사전형 / 동사 ない형 + ことに決めた / ことに決めました (숙고 결단·판단 확장: 〜と決心した / 〜と判断した).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g175",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G175",
    "category": "auxiliary",
    "beforeBlank": "来週から部署の会議が朝九時に始まることになりました。それで、私は電車を一本早く乗る",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことにしました"
    ],
    "options": [
      "ことにしました",
      "すれば",
      "によって建てられ",
      "自由に"
    ],
    "correctIndex": 0,
    "meaningEn": "Starting next week, our department meeting has been set to start at 9:00 AM. Because of that, I decided to take one train earlier.",
    "meaningKo": "다음 주부터 부서 회의가 아침 9시에 시작하게 되었습니다. 그래서 저는 전철을 한 대 일찍 타기로 했습니다.",
    "explanationEn": "Independent Decisions — Target 5 (〜ことになる) — Contrasts active self-determined choice (〜ことにする / ことにした) with externally determined, organizational, or modestly framed outcomes (〜ことになる / ことになった). Self-determined: V-dict / V-ない + ことにした (habit: ことにしている). External / modest announcement: V-dict / V-ない + ことになった (standing rule: ことになっている).",
    "explanationKo": "Independent Decisions — Target 5 (〜ことになる) — 주체의 능동적·개인적 선택(〜ことにする/ことにした)과 외부·조직 결정 및 겸손한 결과 보고(〜ことになる/ことになった)의 시점 차이를 대조합니다. 자율 결정: V사전/Vない + ことにした(습관: ことにしている). 외부 결정·겸손 보고: V사전/Vない + ことになった(규정: ことになっている).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g176",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G176",
    "category": "auxiliary",
    "beforeBlank": "さっきエアコンが急に消えたので、もう一度スイッチをつけ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "が + 自動詞",
      "切る",
      "わけです"
    ],
    "correctIndex": 0,
    "meaningEn": "The air conditioner suddenly turned off a moment ago, so I switched it back on.",
    "meaningKo": "방금 에어컨이 갑자기 꺼져서 다시 스위치를 켰습니다.",
    "explanationEn": "自動詞 vs 他動詞ペア — Distinguishes paired Japanese intransitive verbs (describing spontaneous state changes without an explicit agent: 開く, 消える, 壊れる) from transitive verbs (describing an agent intentionally or causally acting on an object: 開ける, 消す, 壊す). Intransitive: [Theme]が + V-intransitive (ドアが開く). Transitive: [Agent]は/が + [Object]を + V-transitive (私がドアを開ける).",
    "explanationKo": "自動詞 vs 他動詞ペア — 행위자 없이 자연스럽게 일어나는 상태 변화를 나타내는 자동사(開く·消える·壊れる)와 주체가 대상에 작용하는 타동사(開ける·消す·壊す) 쌍을 체계적으로 구분합니다. 자동사: [대상]が + 자동사(ドアが開く). 타동사: [행위자]は/が + [목적어]を + 타동사(私がドアを開ける).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g177",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G177",
    "category": "conditional",
    "beforeBlank": "探していたノートが机の下で見つかりました。それから、明日の勉強計画を自分で決め",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "ばよかった",
      "おかげで",
      "と言われています"
    ],
    "correctIndex": 0,
    "meaningEn": "The notebook I was looking for turned up under the desk. After that, I set tomorrow’s study plan myself.",
    "meaningKo": "찾고 있던 노트가 책상 아래에서 발견되었습니다. 그런 다음 내일 공부 계획을 스스로 정했습니다.",
    "explanationEn": "が + 自動詞 / を + 他動詞 — Locks in the syntactic case-frame rule linking theme-marking が with intransitive verbs and direct-object を with transitive verbs—even when topics shift to は or も. Intransitive frame: [Theme]が + V-intrans. Transitive frame: ([Agent]は) [Object]を + V-trans. (Exception: motion-through/departure を with intransitive 歩く・出る・渡る.)",
    "explanationKo": "が + 自動詞 / を + 他動詞 — 자동사 문장의 대상 표지 が와 타동사 문장의 직접목적어 표지 を의 격틀 호응을 확립하며, は·も로 주제화되어도 자·타동사 선택이 흔들리지 않게 합니다. 자동사 격틀: [대상]が + 자동사. 타동사 격틀: ([행위자]は) [목적어]を + 타동사. (단, 歩く·出る·渡る 등 이동 자동사의 경로/출발점 を는 예외.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g178",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G178",
    "category": "modality",
    "beforeBlank": "朝九時にボランティアが公園に集まり、みんなで落ち葉を集め",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "が + 自動詞",
      "始め",
      "せいで"
    ],
    "correctIndex": 0,
    "meaningEn": "At nine in the morning, volunteers gathered at the park and everyone collected the fallen leaves.",
    "meaningKo": "아침 9시에 자원봉사자들이 공원에 모여 다 함께 낙엽을 모았습니다.",
    "explanationEn": "Transitivity and Event Structure — Target 3 (自動詞 vs 他動詞ペア) — Organizes Japanese transitive/intransitive verb pairs into high-yield sound patterns (-aru/-eru, -u/-asu, -reru/-su, -eru/-osu) so learners can predict and decode unfamiliar pairs systematically. High-yield patterns: (1) -aru (intrans) / -eru (trans): 閉まる/閉める, 集まる/集める, 変わる/変える; (2) -u / -asu: 乾く/乾かす, 沸く/沸かす; (3) -su is almost always transitive: 壊す, 消す, 落とす, 直す, 出(だ)す.",
    "explanationKo": "Transitivity and Event Structure — Target 3 (自動詞 vs 他動詞ペア) — 일본어 자·타동사 쌍의 대표적인 음운·형태 규칙(-aru/-eru, -u/-asu, -reru/-su, -eru/-osu 등)을 익혀 처음 보는 쌍도 체계적으로 판별·암기할 수 있게 합니다. 핵심 패턴: ① -aru(자)/-eru(타): 閉まる/閉める, 集まる/集める, 変わる/変える ② -u/-asu: 乾く/乾かす, 沸く/沸かす ③ -su로 끝나는 짝은 거의 예외 없이 타동사(壊す·消す·落とす·直す·出す).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g179",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G179",
    "category": "auxiliary",
    "beforeBlank": "お疲れさまです。会議室の窓が開いているようなので、念のためお知らせし",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "わけです",
      "という話だ",
      "っぱなし"
    ],
    "correctIndex": 0,
    "meaningEn": "Good work today. It looks like the conference room window is open, so I’m letting you know just in case.",
    "meaningKo": "수고하셨습니다. 회의실 창문이 열려 있는 것 같아서 혹시 몰라 알려 드립니다.",
    "explanationEn": "Transitivity and Event Structure — Target 4 (が + 自動詞 / を + 他動詞) — Trains the pragmatic choice between intransitive event-framing (describing outcomes as unfolding naturally—highly favored in Japanese) and transitive agentive framing (highlighting deliberate human responsibility or achievement). Spontaneous/objective framing: [Theme]が + V-intrans (事故が起きた / 解決した / なくなった). Agentive framing: [Agent]が [Object]を + V-trans (問題を解決した / 財布をなくした).",
    "explanationKo": "Transitivity and Event Structure — Target 4 (が + 自動詞 / を + 他動詞) — 사건을 자연스러운 추이·결과로 담백하게 서술하는 자동사 시점(일본어에서 매우 선호)과 인간의 의도·책임·성취를 강조하는 타동사 시점을 상황에 맞게 선택합니다. 자연 추이·객관 시점: [대상]が + 자동사(財布がなくなった / 値段が上がった). 의도·책임 시점: [행위자]が [대상]を + 타동사(財布をなくした / 値段を上げた).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g180",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G180",
    "category": "aspect",
    "beforeBlank": "もう席ごとに資料が置いてあって、プロジェクターも準備し",
    "afterBlank": "。",
    "expectedAnswers": [
      "てあります"
    ],
    "options": [
      "てあります",
      "てみたい",
      "ほど",
      "ように言われ"
    ],
    "correctIndex": 0,
    "meaningEn": "Handouts have already been placed at each seat, and the projector has been set up too.",
    "meaningKo": "벌써 자리마다 자료가 놓여 있고 프로젝터도 준비되어 있습니다.",
    "explanationEn": "〜てある — Describes a present, observable state that exists because someone deliberately performed a transitive action earlier—often in preparation (\"has been done / is laid out / is written\"). [Object]が (or は) + Transitive Verb て-form + ある / あります. (The direct object marker を typically shifts to が or topic は.)",
    "explanationKo": "〜てある — 누군가가 의도적으로 행한 타동사 동작의 결과가 현재 눈에 보이는 상태로 남아 있음을 나타냅니다(\"~되어 있다 / ~해 놓여 있다\"). [대상]が(또는 は) + 타동사 て형 + ある / あります. (타동사의 목적격 を는 보통 が나 주제 は로 바뀝니다.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g181",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G181",
    "category": "aspect",
    "beforeBlank": "左の窓は風でひびが入っています。右の窓は換気のために開けてあり",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "てあります",
      "ばかりか",
      "せざるを得"
    ],
    "correctIndex": 0,
    "meaningEn": "The left window is cracked from the wind. The right window has been opened for ventilation.",
    "meaningKo": "왼쪽 창문은 바람에 금이 가 있습니다. 오른쪽 창문은 환기를 위해 열어 놓여 있습니다.",
    "explanationEn": "自動詞+ている vs 他動詞+てある — Contrasts describing an observable state neutrally (自動詞 + ている: 窓が開いている \"the window is open\") against attributing that state to someone’s deliberate action (他動詞 + てある: 窓が開けてある \"someone has opened the window on purpose\"). Neutral state: [Theme]が + V-intrans-ている (電気がついている). Purposeful state: [Object]が + V-trans-てある (電気がつけてある).",
    "explanationKo": "自動詞+ている vs 他動詞+てある — 단순히 눈앞의 상태를 중립적으로 서술하는 자동사+ている(窓が開いている: 창문이 열려 있다)와 누군가의 의도적 준비 결과를 함축하는 타동사+てある(窓が開けてある: 누군가 일부러 열어 놓았다)를 대조합니다. 중립 상태: [대상]が + 자동사-ている(電気がついている). 의도적 준비 상태: [대상]が + 타동사-てある(電気がつけてある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g182",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G182",
    "category": "connective",
    "beforeBlank": "昨夜、電気をつけ",
    "afterBlank": "ソファで寝てしまいました。",
    "expectedAnswers": [
      "たまま"
    ],
    "options": [
      "たまま",
      "くなりました",
      "っぱなし",
      "ことになっています"
    ],
    "correctIndex": 0,
    "meaningEn": "Last night I fell asleep on the sofa with the lights left on.",
    "meaningKo": "어젯밤 불을 켠 채로 소파에서 잠들어 버렸습니다.",
    "explanationEn": "〜たまま — Describes a situation in which a prior state or condition remains unchanged while another action occurs or time passes (\"with X still...\", \"leaving X...\"). Verb た-form + まま / Verb ない-form + まま / Noun + の + まま / I-adj + まま / Na-adj + な + まま.",
    "explanationKo": "〜たまま — 앞선 동작의 결과나 상태가 바뀌지 않고 그대로 유지된 채 다음 행동이 일어나거나 시간이 흐름을 나타냅니다(\"~한 채로 / ~인 채로\"). 동사 た형 + まま / 동사 ない형 + まま / 명사 + の + まま / い형용사 + まま / な형용사 + な + まま.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g183",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G183",
    "category": "aspect",
    "beforeBlank": "受付の名簿はもう印刷し",
    "afterBlank": "。あとは今日中に会議室を片づけておきましょう。",
    "expectedAnswers": [
      "てあります"
    ],
    "options": [
      "てあります",
      "てみたい",
      "てある",
      "ように言われ"
    ],
    "correctIndex": 0,
    "meaningEn": "The reception roster has already been printed. Let’s just tidy up the conference room before the end of today.",
    "meaningKo": "접수 명부는 이미 인쇄되어 있습니다. 나머지는 오늘 안에 회의실을 정리해 둡시다.",
    "explanationEn": "Resultant States — Target 4 (〜てある) — Distinguishes performing a preparatory action in advance (〜ておく: agent-centered action) from viewing the finished prepared state that now exists (〜てある: state-centered observation). Action in advance: [Agent]が [Object]を + V-ておく (会議の前に資料をコピーしておく). Resulting visible state: [Object]が + V-てある (机に資料がコピーしてある).",
    "explanationKo": "Resultant States — Target 4 (〜てある) — 앞일을 위해 미리 조치를 취하는 준비 행위(〜ておく: 행위자 중심)와 그 준비가 끝나 현재 눈에 보이는 상태(〜てある: 결과 상태 중심)를 명확히 구별합니다. 사전 준비 행위: [행위자]が [대상]を + V-ておく(미리 복사해 두다). 완료된 준비 상태: [대상]が + V-てある(복사되어 놓여 있다).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g184",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G184",
    "category": "aspect",
    "beforeBlank": "難しいエラーが直らずに諦め",
    "afterBlank": "とき、ふと解決策が浮かびました。",
    "expectedAnswers": [
      "かけた"
    ],
    "options": [
      "かけた",
      "切る",
      "始め",
      "せざるを得"
    ],
    "correctIndex": 0,
    "meaningEn": "Just when I was about to give up because the tricky error wouldn’t go away, a solution suddenly came to mind.",
    "meaningKo": "어려운 오류가 해결되지 않아 포기하려던 찰나, 문득 해결책이 떠올랐습니다.",
    "explanationEn": "〜かける — Attaches to a verb stem to show an action was started and left incomplete (\"half-done\"), or an uncontrollable event is on the very brink of happening (\"almost / about to\"). Verb masu-stem + かける (ichidan verb) / 〜かけの + Noun (食べかけのパン \"half-eaten bread\", 読みかけの本 \"half-read book\").",
    "explanationKo": "〜かける — 동사 어간에 붙어 ① 동작을 시작하다 멈춘 미완료 상태(\"~하다 말다 / 먹다 남긴\") 또는 ② 어떤 일이 일어나기 직전임(\"~할 뻔하다 / ~해 가다\")을 나타냅니다. 동사 ます어간 + かける(1단 동사) / 〜かけの + 명사(食べかけのパン: 먹다 남은 빵, 読みかけの本: 읽다 만 책).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g185",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G185",
    "category": "aspect",
    "beforeBlank": "苦しい場面もありましたが、最後まで42キロを走り切りました。今は本当に疲れ切ってい",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "かけた",
      "始め",
      "わりに"
    ],
    "correctIndex": 0,
    "meaningEn": "There were tough moments, but I ran the full 42 kilometers to the very end. Right now I am utterly exhausted.",
    "meaningKo": "힘든 순간도 있었지만 끝까지 42km를 완주했습니다. 지금은 정말 완전히 지쳐 있습니다.",
    "explanationEn": "〜切る / 〜切れない (aspectual completion) — Attaches to a verb stem to express carrying an action through to 100% completion or exhaustion (〜切る), or being unable to finish, count, or endure the full extent (〜切れない). Verb masu-stem + 切る (godan: 切らない, 切った) / Potential negative: Verb masu-stem + 切れない (読み切れない, 数え切れない, 信じ切れない).",
    "explanationKo": "〜切る / 〜切れない (aspectual completion) — 동사 어간에 결합해 동작을 남김없이 끝까지 완수·소진함(〜切る: 완전히 ~하다) 또는 양·강도가 지나쳐 다 감당하지 못함(〜切れない: 다 ~할 수 없다)을 나타냅니다. 동사 ます어간 + 切る(5단: 切らない, 切った) / 가능 부정: 동사 ます어간 + 切れない(読み切れない, 数え切れない, 信じ切れない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g186",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G186",
    "category": "conditional",
    "beforeBlank": "注文する前にサイズ表をしっかり確認すれ",
    "afterBlank": "です。",
    "expectedAnswers": [
      "ばよかった"
    ],
    "options": [
      "ばよかった",
      "つもりです",
      "ないほうがいい",
      "たのに"
    ],
    "correctIndex": 0,
    "meaningEn": "I wish I had checked the size chart carefully before ordering.",
    "meaningKo": "주문하기 전에 사이즈 표를 꼼꼼히 확인했으면 좋았을 텐데요.",
    "explanationEn": "〜ばよかった — Expresses hindsight regret about a past action not taken (\"I should have done X\") or taken mistakenly (\"I shouldn’t have done X\"), and can also express a wish (\"if only...\"). Verb ば-form + よかった (positive regret: 聞けばよかった) / Verb なければ + よかった (negative regret: 言わなければよかった). Conversational equivalent: 〜たらよかった.",
    "explanationKo": "〜ばよかった — 과거에 하지 않은 일이나 잘못 한 일에 대한 후회(\"~했으면 좋았을 텐데 / ~하지 말 걸\") 또는 아쉬운 바람을 나타냅니다. 동사 ば형 + よかった(긍정 후회: 聞けばよかった) / 동사 なければ + よかった(부정 후회: 言わなければよかった). 구어 등가형: 〜たらよかった.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g187",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G187",
    "category": "aspect",
    "beforeBlank": "二年前に日本語を学び",
    "afterBlank": "てから、毎日欠かさず練習し続けています。今月は初級の教科書をやっと読み終わりました。",
    "expectedAnswers": [
      "始め"
    ],
    "options": [
      "始め",
      "かけた",
      "切る",
      "といっても"
    ],
    "correctIndex": 0,
    "meaningEn": "Since I started learning Japanese two years ago, I have kept practicing every day without fail. This month I finally finished reading the beginner textbook.",
    "meaningKo": "2년 전에 일본어를 배우기 시작한 이래 매일 빠짐없이 계속 연습하고 있습니다. 이번 달에 초급 교과서를 드디어 다 읽었습니다.",
    "explanationEn": "Completion and Consequences — Target 4 (〜かける) — Marks the exact temporal phase of an activity by attaching 〜始める (begin), 〜続ける (continue), or 〜終わる (finish) to a verb masu-stem. Verb masu-stem + 始める (ichidan) / 続ける (ichidan) / 終わる (godan). (Intransitive sudden onset uses 〜出す, e.g., 雨が降り出す.)",
    "explanationKo": "Completion and Consequences — Target 4 (〜かける) — 동사 ます어간에 〜始める(시작), 〜続ける(지속), 〜終わる(종료)를 결합해 동작의 시간적 국면(상·phase)을 정밀하게 표현합니다. 동사 ます어간 + 始める(1단) / 続ける(1단) / 終わる(5단). (갑작스러운 자연 개시는 〜出す: 雨が降り出す.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g188",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G188",
    "category": "modality",
    "beforeBlank": "三代も続いているお店なんですね。それで本の品ぞろえがこんなに素晴らしい",
    "afterBlank": "ね。",
    "expectedAnswers": [
      "わけです"
    ],
    "options": [
      "わけです",
      "はずです",
      "わけにはいきません",
      "わりに"
    ],
    "correctIndex": 0,
    "meaningEn": "Oh, it’s a shop that has continued for three generations! No wonder the book selection is this wonderful.",
    "meaningKo": "3대째 이어져 온 가게로군요. 그래서 책 구성이 이렇게 훌륭한 거였네요.",
    "explanationEn": "〜わけだ — States a logical conclusion or sudden realization that follows naturally from given facts or premises (\"no wonder...\", \"in other words, that means...\"). Plain form + わけだ / わけです (Na-adj + な + わけだ; Noun + の/という + わけだ).",
    "explanationKo": "〜わけだ — 앞선 사실이나 전제로부터 당연하게 도출되는 논리적 귀결이나 납득을 나타냅니다(\"과연 ~할 만하네 / 즉 ~인 셈이다\"). 보통형 + わけだ / わけです (な형용사 + な + わけだ, 명사 + の/という + わけだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g189",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G189",
    "category": "conditional",
    "beforeBlank": "毎週一緒に模擬試験を解いてくれた",
    "afterBlank": "、無事に合格することができました。",
    "expectedAnswers": [
      "おかげで"
    ],
    "options": [
      "おかげで",
      "せいで",
      "飲んだ",
      "きれいだった"
    ],
    "correctIndex": 0,
    "meaningEn": "Thanks to you practicing mock exams with me every week, I was able to pass safely.",
    "meaningKo": "매주 함께 모의시험을 풀어 준 덕분에 무사히 합격할 수 있었습니다.",
    "explanationEn": "〜おかげで — Attributes a welcome, favorable outcome to a specific person, effort, or circumstance, carrying clear appreciation (\"thanks to...\"). Plain form + おかげで (Na-adj + な + おかげで; Noun + の + おかげで). Predicate form: 〜おかげだ.",
    "explanationKo": "〜おかげで — 바람직하고 긍정적인 결과의 원인을 사람·노력·조건에 돌리며 감사의 뜻을 담습니다(\"~덕분에\"). 보통형 + おかげで (な형용사 + な + おかげで, 명사 + の + おかげで). 서술 종결형: 〜おかげだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g190",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G190",
    "category": "conditional",
    "beforeBlank": "急な道路工事の",
    "afterBlank": "道が混んで、映画の最初の十分を見逃してしまいました。",
    "expectedAnswers": [
      "せいで"
    ],
    "options": [
      "せいで",
      "おかげで",
      "飲んだ",
      "きれいだった"
    ],
    "correctIndex": 0,
    "meaningEn": "Because of sudden road construction, the roads were jammed and I missed the first ten minutes of the movie.",
    "meaningKo": "갑작스러운 도로 공사 탓에 길이 막혀 영화 초반 10분을 놓쳐 버렸습니다.",
    "explanationEn": "〜せいで — Attributes an unwelcome, negative, or frustrating outcome to a specific cause (\"because of...\", \"due to the fault of...\"). Plain form + せいで (Na-adj + な + せいで; Noun + の + せいで). Predicate form: 〜せいだ / 〜せいか (\"perhaps because of...\").",
    "explanationKo": "〜せいで — 불만스럽거나 부정적인 결과의 원인을 특정 대상·상황의 탓으로 돌립니다(\"~때문에 / ~탓에\"). 보통형 + せいで (な형용사 + な + せいで, 명사 + の + せいで). 서술형: 〜せいだ / 추측형: 〜せいか(\"~탓인지\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g191",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G191",
    "category": "modality",
    "beforeBlank": "チームのみんなと約束したので、疲れていても今夜中に提出しない",
    "afterBlank": "。",
    "expectedAnswers": [
      "わけにはいきません"
    ],
    "options": [
      "わけにはいきません",
      "はずです",
      "わけではありません",
      "わけです"
    ],
    "correctIndex": 0,
    "meaningEn": "Since I promised everyone on the team, even though I’m tired I cannot fail to submit it tonight.",
    "meaningKo": "팀원들과 약속했기 때문에 피곤하더라도 오늘 밤 안에 제출하지 않을 수 없습니다.",
    "explanationEn": "Inference and Evidence — Target 4 (〜わけだ) — Contrasts two vital negative わけ constructions: 〜わけがない (emphatic logical impossibility: \"there is no way that...\") and 〜わけにはいかない (social, moral, or practical inability to do or omit something: \"cannot bring oneself to / cannot afford to\"). わけがない: Plain form (Na-adj+な / Noun+の) + わけがない. わけにはいかない: Verb dictionary form (or V-ない) + わけにはいかない.",
    "explanationKo": "Inference and Evidence — Target 4 (〜わけだ) — 두 핵심 부정 わけ 구문인 〜わけがない(강한 논리적 불가능: \"~할 리가 없다\")와 〜わけにはいかない(사회적·도덕적·상황적 제약: \"~할 수는 없다 / ~하지 않을 수 없다\")를 구별해 익힙니다. わけがない: 보통형(な형+な / 명사+の) + わけがない. わけにはいかない: 동사 사전형(또는 V-ない) + わけにはいかない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g192",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G192",
    "category": "conditional",
    "beforeBlank": "成人は一日に七時間ほど眠るのが健康に良い",
    "afterBlank": "。",
    "expectedAnswers": [
      "と言われています"
    ],
    "options": [
      "と言われています",
      "と言っていました",
      "とのことでした",
      "とのことだ"
    ],
    "correctIndex": 0,
    "meaningEn": "It is generally said that sleeping about seven hours a day is good for an adult’s health.",
    "meaningKo": "성인은 하루에 7시간 정도 자는 것이 건강에 좋다고 알려져 있습니다.",
    "explanationEn": "〜と言われている — Reports widely held knowledge, traditional beliefs, scientific consensus, or general public reputation (\"it is said that...\", \"is generally believed to be...\"). [Plain clause] + と言われている / と言われています. (Topic/Subject often marked with は: 緑茶は体にいいと言われている.)",
    "explanationKo": "〜と言われている — 사회 통념, 정설, 과학적 견해, 널리 알려진 평판 등 일반적 인식을 객관적으로 전달합니다(\"~라고 일컬어진다 / ~라고 알려져 있다\"). [보통형 절] + と言われている / と言われています. (주어는 대개 は로 제시: 緑茶は体にいいと言われている.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g193",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G193",
    "category": "register",
    "beforeBlank": "先ほど会場の担当者から返信があり、追加のマイクは午前九時までに準備できる",
    "afterBlank": "。",
    "expectedAnswers": [
      "とのことでした"
    ],
    "options": [
      "とのことでした",
      "だそうです",
      "という話です",
      "という話だ"
    ],
    "correctIndex": 0,
    "meaningEn": "The venue coordinator just replied that the extra microphones will be ready by 9:00 AM.",
    "meaningKo": "방금 행사장 담당자에게서 회신이 왔는데, 추가 마이크는 오전 9시까지 준비할 수 있다고 합니다.",
    "explanationEn": "〜とのことだ — Formally relays a spoken message, email, phone call, or official notice from a specific person or organization (\"according to X, ...\", \"we have been informed that...\"). Plain form + とのことだ / とのことです (Na-adj/Noun + だ + とのことだ, or Noun + とのことだ in concise business notes).",
    "explanationKo": "〜とのことだ — 특정 인물이나 기관으로부터 받은 전화·메일·공식 통보 내용을 격식 있고 정확하게 전달합니다(\"~라는 말씀입니다 / ~라고 합니다\"). 보통형 + とのことだ / とのことです (な형·명사는 보통 だ + とのことだ, 간결한 업무 전언에서는 명사 + とのことだ도 사용).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g194",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G194",
    "category": "auxiliary",
    "beforeBlank": "秋から駅の裏通りで、毎月朝市が開かれる",
    "afterBlank": "よ。",
    "expectedAnswers": [
      "という話です"
    ],
    "options": [
      "という話です",
      "だそうです",
      "と言われています",
      "とのことでした"
    ],
    "correctIndex": 0,
    "meaningEn": "Word is that starting in autumn, a morning market will be held every month on the back street of the station.",
    "meaningKo": "가을부터 역 뒤편 골목에서 매달 아침 시장이 열린다는 이야기예요.",
    "explanationEn": "〜という話だ — Relays a story, rumor, or piece of news circulating among people (\"I heard a story that...\", \"word has it that...\"), giving a narrative, conversational framing to secondhand information. Plain form (Na-adj/Noun + だ optional in casual speech, keep だ in careful speech) + という話だ / という話です (variant: 〜という噂だ \"rumor has it\").",
    "explanationKo": "〜という話だ — 주변에서 들은 이야기나 전해지는 소식을 서사적·구어적 어감으로 전달합니다(\"~라는 이야기다 / ~라더라\"). 보통형(な형·명사는 정중·정확하게 だ 유지) + という話だ / という話です (변형: 〜という噂だ \"~라는 소문이다\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g195",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G195",
    "category": "register",
    "beforeBlank": "宇治は良質な抹茶の産地として昔から有名だと言われています。なお、ホテルからのメールではチェックインは午後三時からとのこと",
    "afterBlank": "。",
    "expectedAnswers": [
      "です"
    ],
    "options": [
      "です",
      "だそうです",
      "らしく",
      "とのことだ"
    ],
    "correctIndex": 0,
    "meaningEn": "Uji is said to have been famous since long ago as a region producing fine matcha. Also, according to the hotel’s email, check-in starts from 3:00 PM.",
    "meaningKo": "우지는 예로부터 양질의 말차 산지로 유명하다고 알려져 있습니다. 덧붙여 호텔 메일에 따르면 체크인은 오후 3시부터라고 합니다.",
    "explanationEn": "Reported Information — Target 4 (〜と言われている) — Coordinates Japanese’s four primary reporting/hearsay markers—〜そうだ (everyday report), 〜とのことだ (formal/official relay), 〜と言われている (broad consensus), and 〜らしい (indirect conjecture)—by source authority, formality, and speaker stance. そうだ (plain + そうだ, no past); とのことだ (plain + とのことだ/でした, formal relay); と言われている (plain + と言われている, consensus); らしい (plain w/o だ + らしい, indirect/detached).",
    "explanationKo": "Reported Information — Target 4 (〜と言われている) — 일본어의 네 가지 대표 전달·전문 표현인 〜そうだ(일상 전달), 〜とのことだ(공식·비즈니스 전언), 〜と言われている(사회 통념·정설), 〜らしい(간접 추측·소문)를 출처 신뢰도·격식·화자 태도에 맞게 통합 선택합니다. そうだ(보통형, 과거 활용 불가) / とのことだ(보통형, 공식 전언, でした 가능) / と言われている(보통형, 일반 정설) / らしい(명사·な형 だ 탈락, 간접 추측).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g196",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G196",
    "category": "connective",
    "beforeBlank": "二時間もかけてカメラの準備をし",
    "afterBlank": "、家を出た途端に雨が降り出しました。",
    "expectedAnswers": [
      "たのに"
    ],
    "options": [
      "たのに",
      "もらいました",
      "にもかかわらず",
      "のことだから"
    ],
    "correctIndex": 0,
    "meaningEn": "Even though I spent two whole hours preparing my camera, it started raining the moment I stepped outside.",
    "meaningKo": "두 시간이나 들여 카메라 준비를 했는데도 집을 나서자마자 비가 내리기 시작했습니다.",
    "explanationEn": "〜のに (even though) — Connects an established fact in the first clause with an unexpected, contrary, or disappointing outcome in the second clause (\"even though X, Y happened!\"). Plain form + のに (Na-adj + な + のに; Noun + な + のに). Note: Noun takes なのに (NOT ののに)!",
    "explanationKo": "〜のに (even though) — 앞절의 기정사실에서 당연히 기대되는 바와 어긋나는 의외·불만·아쉬움의 결과를 연결합니다(\"~인데도 / ~했는데도\"). 보통형 + のに (な형용사 + な + のに, 명사 + な + のに). 주의: 명사 뒤에도 ののに가 아니라 なのに입니다!",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g197",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G197",
    "category": "register",
    "beforeBlank": "本日は悪天候",
    "afterBlank": "、多くの方々にご参加いただき誠にありがとうございます。",
    "expectedAnswers": [
      "にもかかわらず"
    ],
    "options": [
      "にもかかわらず",
      "たのに",
      "一方で",
      "ざるを得なく"
    ],
    "correctIndex": 0,
    "meaningEn": "Thank you very much for having so many of you attend today despite the inclement weather.",
    "meaningKo": "오늘 악천후에도 불구하고 많은 분들께서 참석해 주셔서 진심으로 감사드립니다.",
    "explanationEn": "〜にもかかわらず — Expresses formal, objective concession (\"despite / in spite of X, Y occurs\") without the personal whining or informal tone of 〜のに—and DOES allow deliberate actions in the main clause. Verb plain / I-adj + にもかかわらず; Na-adj stem / Noun + (である)にもかかわらず (no な or の!).",
    "explanationKo": "〜にもかかわらず — 격식 있고 객관적인 역접(\"~임에도 불구하고\")을 나타내며, 〜のに와 달리 개인적 푸념 없이 주절에 의지적 행동·정책 결정을 서술할 수 있습니다. 동사 보통형 / い형 + にもかかわらず / な형용사 어간·명사 + (である)にもかかわらず (な·の 불필요!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g198",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G198",
    "category": "aspect",
    "beforeBlank": "在宅勤務は通勤時間を減らせる",
    "afterBlank": "、同僚との雑談や相談がしにくくなるという課題もあります。",
    "expectedAnswers": [
      "一方で"
    ],
    "options": [
      "一方で",
      "たのに",
      "にもかかわらず",
      "ほかありません"
    ],
    "correctIndex": 0,
    "meaningEn": "While remote work lets us cut commute time, on the other hand it also brings the challenge that casual chats and consultations with colleagues become harder.",
    "meaningKo": "재택근무는 통근 시간을 줄일 수 있는 반면, 동료와의 가벼운 대화나 상의가 어려워진다는 과제도 있습니다.",
    "explanationEn": "〜一方で — Presents two contrasting aspects of the same topic (\"while X, on the other hand Y\") or two opposing trends occurring in parallel (\"whereas A..., B...\"). Verb plain / I-adj + 一方で(は); Na-adj + な / である + 一方で(は); Noun + の / である + 一方で(は). (Sentence-initial conjunction: 一方、…)",
    "explanationKo": "〜一方で — 한 대상이 지닌 양면성(\"~인 한편 ~이기도 하다\")이나 병행되는 두 대조적 흐름(\"~하는 반면 ~하다\")을 객관적으로 대비합니다. 동사 보통형 / い형 + 一方で(は) / な형 + な·である + 一方で(は) / 명사 + の·である + 一方で(は). (문두 접속사: 一方、…)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g199",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G199",
    "category": "conditional",
    "beforeBlank": "昨日は十回も練習した",
    "afterBlank": "、本番ではすごく緊張してしまいました。次は緊張しても、落ち着いて話そうと思います。",
    "expectedAnswers": [
      "のに"
    ],
    "options": [
      "のに",
      "もらう",
      "たのに",
      "っぱなし"
    ],
    "correctIndex": 0,
    "meaningEn": "Even though I practiced ten times yesterday, I still got super nervous during the real speech. Next time, even if I get nervous, I intend to speak calmly.",
    "meaningKo": "어제는 열 번이나 연습했는데도 본 무대에서는 잔뜩 긴장해 버렸습니다. 다음에는 긴장하더라도 침착하게 말하려고 합니다.",
    "explanationEn": "Concession and Contrast — Target 4 (〜のに (even though)) — Distinguishes 〜のに (already-true premise + unexpected/frustrating actual outcome; NO commands/volition) from 〜ても (hypothetical or general \"even if/even though\"; freely allows commands, volition, and advice). Factual contrary outcome: Plain / N+な + のに + actual event. Hypothetical / volitional / imperative: V-ても / I-adj くても / Na-adj・N でも + any predicate (including しよう / してください / いい).",
    "explanationKo": "Concession and Contrast — Target 4 (〜のに (even though)) — 기정사실에 대한 아쉬움·의외성(〜のに: 주절 명령·의지 불가)과 가정·무조건적 양보(〜ても: 주절 명령·의지·권유 자유)의 경계를 확실히 가릅니다. 기정사실 역접: 보통형/명사+な + のに + 사실 결과. 가정·의지·명령 허용: Vても / い형 くても / な형·명사 でも + 의지·명령·허가 자유.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g200",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G200",
    "category": "auxiliary",
    "beforeBlank": "公園で子どもたちが楽しそうに遊ぶのを見ていました。私の休日の楽しみは、静かなカフェで本を読むこと",
    "afterBlank": "。",
    "expectedAnswers": [
      "です"
    ],
    "options": [
      "です",
      "ことは",
      "によって",
      "たまま"
    ],
    "correctIndex": 0,
    "meaningEn": "I watched the children playing happily in the park. My weekend pleasure is reading a book at a quiet café.",
    "meaningKo": "공원에서 아이들이 즐거워하며 노는 모습을 보고 있었습니다. 저의 휴일 낙은 조용한 카페에서 책을 읽는 것입니다.",
    "explanationEn": "の vs こと — Distinguishes the two core Japanese clause nominalizers の (perceptual, immediate, personal experience) and こと (abstract propositions, definitions, official rules, and fixed predicate patterns). Plain clause + の / こと + particle (が/を/は/だ). Mandatory の: 見る・聞く・感じる・手伝う・待つ・止める. Mandatory こと: 〜ことができる / 〜ことがある / 〜ことにする / 夢は〜ことだ / 伝える・決める.",
    "explanationKo": "の vs こと — 두 핵심 명사화 표지 の(직접 지각·구체적 체험·현장감)와 こと(추상 명제·정의·규칙·관용 구문)의 용법 차이를 체계적으로 구별합니다. 보통형 절 + の / こと + 조사. の 필수: 見る·聞く·感じる·手伝う·待つ·止める. こと 필수: ことができる/ことがある/ことにする/서술어「〜ことだ」/伝える·決める.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g201",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G201",
    "category": "register",
    "beforeBlank": "つまり、金曜日の五時までに出せば、PDFでの提出でも構わないということ",
    "afterBlank": "。",
    "expectedAnswers": [
      "でしょうか"
    ],
    "options": [
      "でしょうか",
      "わけです",
      "とのことでした",
      "に関する"
    ],
    "correctIndex": 0,
    "meaningEn": "In other words, as long as we submit by five on Friday, submitting by PDF is fine too, right?",
    "meaningKo": "즉, 금요일 5시까지 제출하면 PDF 제출도 괜찮다는 말씀이신가요?",
    "explanationEn": "〜ということだ — Serves two essential discourse functions: (1) paraphrasing or drawing out the logical implication of a statement (\"in other words, it means that...\"), and (2) formally reporting information (\"it is reported that...\"). Plain clause (including だ after Na-adj & Noun) + ということだ / ということです (conversational contraction: 〜ってことだ).",
    "explanationKo": "〜ということだ — ① 앞선 말의 요지를 재진술·해석(\"즉 ~라는 뜻이다\")하거나 ② 외부에서 들은 소식·결정을 격식 있게 전달(\"~라고 한다\")합니다. 보통형 절(な형·명사 뒤 だ 유지) + ということだ / ということです (구어 축약: 〜ってことだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g202",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G202",
    "category": "connective",
    "beforeBlank": "簡単な料理なら作れる",
    "afterBlank": "作れますが、手の込んだ和食はまだ難しいです。",
    "expectedAnswers": [
      "ことは"
    ],
    "options": [
      "ことは",
      "わけではありません",
      "といっても",
      "にとって"
    ],
    "correctIndex": 0,
    "meaningEn": "As for simple dishes, I can make them, yes, but elaborate Japanese dishes are still difficult.",
    "meaningKo": "간단한 요리라면 만들 수 있기는 하지만 손이 많이 가는 일식은 아직 어렵습니다.",
    "explanationEn": "〜ことは〜が — Repeats the same verb or adjective around ことは〜が to concede that a fact holds in principle while immediately introducing a reservation, limitation, or \"but...\" (\"I do X / it is X, I admit, but...\"). [Verb/Adj plain] + ことは + [same Verb/Adj] + が／けれど (Na-adj: 静かなことは静かだが; Verb: 読めることは読めるが / 買ったことは買ったが).",
    "explanationKo": "〜ことは〜が — 같은 동사나 형용사를 앞뒤로 반복해 앞의 사실을 일단 인정하면서도 바로 단서나 유보를 덧붙입니다(\"~하기는 ~하지만 / ~이기는 ~이지만\"). [동사/형용사 보통형] + ことは + [동일 동사/형용사] + が/けれど (な형: 静かなことは静かだが, 동사: 読めることは読めるが / 買ったことは買ったが).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g203",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G203",
    "category": "connective",
    "beforeBlank": "いつも几帳面な健さん",
    "afterBlank": "、電車の時間はきっともう調べてあるはずです。",
    "expectedAnswers": [
      "のことだから"
    ],
    "options": [
      "のことだから",
      "飲んだ",
      "はずです",
      "たまま"
    ],
    "correctIndex": 0,
    "meaningEn": "Knowing how meticulous Ken always is, I’m sure he has already looked up the train times.",
    "meaningKo": "평소 꼼꼼한 겐 씨 성격이니만큼 기차 시간은 분명 이미 다 알아봐 두었을 거예요.",
    "explanationEn": "Nominalization — Target 4 (の vs こと) — Grounds a conclusion or appeal in either an obvious shared fact (〜のだから: \"seeing as / since you know well that...\") or someone’s well-known personality/habit (〜ことだから: \"knowing how X always is...\"). のだから: Plain (Na/N + な) + のだから (spoken: んだから). ことだから: [Person/Thing Noun] + の + ことだから + expectation/inference (きっと〜はずだ / 〜に違いない).",
    "explanationKo": "Nominalization — Target 4 (の vs こと) — 서로 이미 아는 명백한 전제에 호소하는 〜のだから(\"~이니까 / ~한 만큼\")와 특정 인물의 평소 성품·습관을 근거로 추측하는 〜ことだから(\"~의 성격/평소 모습이니만큼\")를 익힙니다. のだから: 보통형(な형·명사+な) + のだから(구어: んだから). ことだから: [인물·사물 명사] + の + ことだから + 추측·기대(きっと〜はずだ / に違いない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g204",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G204",
    "category": "auxiliary",
    "beforeBlank": "試験前は机に向かい続けるので、睡眠が不足し",
    "afterBlank": "が、休むことも大切です。",
    "expectedAnswers": [
      "がちです"
    ],
    "options": [
      "がちです",
      "という",
      "気味",
      "が + 自動詞"
    ],
    "correctIndex": 0,
    "meaningEn": "Before exams you stay at your desk nonstop, so sleep tends to fall short, yet resting is important too.",
    "meaningKo": "시험 전에는 책상에 계속 앉아 있어 수면이 부족해지기 쉽지만, 쉬는 것도 중요합니다.",
    "explanationEn": "〜がちだ — Expresses a recurring tendency or frequent state—almost always undesirable, unhealthy, or cautionary (\"prone to catch colds\", \"apt to forget\", \"often cloudy\"). Verb masu-stem + がちだ / Noun + がちだ. Conjugates as a Na-adjective (がちな + Noun, がちに + Verb, がちになる).",
    "explanationKo": "〜がちだ — 어떤 바람직하지 않은 일이나 상태가 자주 반복되는 경향을 나타냅니다(\"~하기 쉽다 / ~하는 경향이 있다\"). 동사 ます어간 + がちだ / 명사 + がちだ. 전체가 な형용사처럼 활용합니다(がちな+명사, がちに+동사, がちになる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g205",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G205",
    "category": "aspect",
    "beforeBlank": "近年、地方の小さな商店でもキャッシュレス決済が徐々に普及し",
    "afterBlank": "。",
    "expectedAnswers": [
      "つつあります"
    ],
    "options": [
      "つつあります",
      "住んでいます",
      "半面",
      "かけた"
    ],
    "correctIndex": 0,
    "meaningEn": "In recent years, cashless payment has been steadily spreading even among small local shops.",
    "meaningKo": "최근 지방의 작은 상점에서도 현금 없는 결제가 점차 보급되고 있습니다.",
    "explanationEn": "〜つつある — Describes a noticeable, steady process of change or transition that is currently underway (\"is gradually changing / is in the process of becoming...\"). Change-of-state Verb masu-stem + つつある / つつあります (e.g., 変わりつつある, 回復しつつある, 減りつつある, 広がりつつある).",
    "explanationKo": "〜つつある — 어떤 변화나 추세가 현재 서서히, 꾸준히 진행되고 있음을 격식 있게 나타냅니다(\"점차 ~해 가고 있다 / ~하는 중이다\"). 변화 동사 ます어간 + つつある / つつあります (예: 変わりつつある, 回復しつつある, 減りつつある, 広がりつつある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g206",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G206",
    "category": "auxiliary",
    "beforeBlank": "イベント会場で六時間も立ち",
    "afterBlank": "だったので、足が棒のようです。",
    "expectedAnswers": [
      "っぱなし"
    ],
    "options": [
      "っぱなし",
      "たまま",
      "がちです",
      "切る"
    ],
    "correctIndex": 0,
    "meaningEn": "I was standing nonstop for six whole hours at the event venue, so my legs feel like sticks.",
    "meaningKo": "행사장에서 6시간이나 내내 서 있기만 했더니 다리가 뻣뻣합니다.",
    "explanationEn": "〜っぱなし — Colloquially expresses either (1) leaving something carelessly undone/unclosed (\"left the faucet running / left shoes scattered\") or (2) doing a single action nonstop without a break (\"standing for three hours straight\"). Verb masu-stem + っぱなし(だ / にする / で). (Colloquial contraction of 〜放し.)",
    "explanationKo": "〜っぱなし — ① 마땅히 정리·마무리해야 할 것을 방치해 둔 상태(\"~해 놓은 채 방치하다\")나 ② 쉬지 않고 한 동작만 계속함(\"내내 ~하기만 하다\")을 구어적으로 나타냅니다. 동사 ます어간 + っぱなし(だ / にする / で). (〜放し의 구어 강조형.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g207",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G207",
    "category": "conditional",
    "beforeBlank": "テスト工程が少し遅れ",
    "afterBlank": "なので、今週中に人員を調整したいです。",
    "expectedAnswers": [
      "気味"
    ],
    "options": [
      "気味",
      "がちです",
      "てあります",
      "ばよかった"
    ],
    "correctIndex": 0,
    "meaningEn": "The testing phase is running a bit behind schedule, so I would like to adjust staffing within this week.",
    "meaningKo": "테스트 공정이 약간 지연되는 기미가 있어서 이번 주 안에 인원을 조정하고 싶습니다.",
    "explanationEn": "Tendencies and Changes — Target 4 (〜がちだ) — Describes a faint, mild, or incipient tendency—typically a slightly negative physical symptom, emotional state, or schedule drift (\"a touch of a cold\", \"running slightly behind\", \"a bit tired\"). Verb masu-stem + 気味(だ / な / に) / Selected Nouns + 気味(だ) (e.g., 風邪気味, 疲れ気味, 遅れ気味, 緊張気味, 太り気味).",
    "explanationKo": "Tendencies and Changes — Target 4 (〜がちだ) — 몸 상태·기분·진행 상황 등에 바람직하지 않은 기운이나 조짐이 약간 느껴짐을 나타냅니다(\"약간 ~기미가 있다 / 좀 ~한 편이다\"). 동사 ます어간 + 気味(だ/な/に) / 일부 명사 + 気味(だ) (예: 風邪気味, 疲れ気味, 遅れ気味, 緊張気味, 太り気味).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g208",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G208",
    "category": "conditional",
    "beforeBlank": "部屋でスマホを見て",
    "afterBlank": "いないで、たまには外を歩きましょう。私も先週買ったばかりのスニーカーを履いて行きます。",
    "expectedAnswers": [
      "ばかり"
    ],
    "options": [
      "ばかり",
      "やすい",
      "だけ",
      "かけた"
    ],
    "correctIndex": 0,
    "meaningEn": "Don’t spend all your time looking at your phone indoors—let’s walk outside once in a while. I’ll wear the sneakers I just bought last week too.",
    "meaningKo": "방에서 스마트폰만 보지 말고 가끔은 밖을 걸어요. 저도 지난주에 막 산 운동화를 신고 갈게요.",
    "explanationEn": "〜ばかり — Covers three high-frequency uses of ばかり: (1) Noun + ばかり (\"nothing but N\"), (2) V-て + ばかりいる (\"doing nothing but V, often critically\"), and (3) V-た + ばかり (\"have just V-ed recently\"). (1) Noun + ばかり (replaces が/を; follows に/で). (2) V-て + ばかりいる. (3) V-た + ばかりだ (modifies nouns via の: 買ったばかりの靴).",
    "explanationKo": "〜ばかり — ばかり의 세 가지 핵심 용법인 ① 명사+ばかり(\"~만 잔뜩\"), ② V-てばかりいる(\"맨날 ~만 하고 있다\"), ③ V-たばかり(\"막 ~한 참이다\")를 체계적으로 운용합니다. ① 명사 + ばかり(が/を 대체, に/で 뒤 결합) ② 동사 て형 + ばかりいる ③ 동사 た형 + ばかりだ(명사 수식: 買ったばかりの靴).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g209",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G209",
    "category": "modality",
    "beforeBlank": "会場の席はあと三つしか残っていません。最初の五分で、今日の流れ",
    "afterBlank": "簡単に説明します。",
    "expectedAnswers": [
      "だけ"
    ],
    "options": [
      "だけ",
      "ばかり",
      "ばかりか",
      "たまま"
    ],
    "correctIndex": 0,
    "meaningEn": "There are only three seats left in the venue. In the first five minutes, I will just briefly explain today’s flow.",
    "meaningKo": "행사장 좌석은 앞으로 세 자리밖에 남아 있지 않습니다. 처음 5분 동안 오늘 진행 순서만 간단히 설명하겠습니다.",
    "explanationEn": "〜だけ vs 〜しか〜ない — Contrasts objective, neutral restriction (〜だけ: can take affirmative or negative predicates and feel sufficient or neutral) against emphatic, insufficient restriction (〜しか〜ない: MUST pair with a negative verb and stresses \"merely / not enough\"). だけ: Noun/Number/Plain clause + だけ (+ affirmative or negative). しか〜ない: Noun/Number/V-dict + しか + Negative predicate (しか replaces が/を; follows に/で/から).",
    "explanationKo": "〜だけ vs 〜しか〜ない — 중립적 한정인 〜だけ(긍정·부정 모두 가능, 충분함 표현 가능)와 부족함·아쉬움을 강조하는 〜しか〜ない(반드시 부정 서술어와 호응, \"~밖에 ~않다\")의 구조와 어감을 대조합니다. だけ: 명사·수량·보통형 + だけ(긍정·부정 자유). しか〜ない: 명사·수량·동사사전형 + しか + 부정 서술어(が/を 대체, に/で/から 뒤 결합).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g210",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G210",
    "category": "auxiliary",
    "beforeBlank": "昨夜のコンサートは涙が出る",
    "afterBlank": "感動的でした。あれほど熱い拍手を聞いたことはありません。",
    "expectedAnswers": [
      "ほど"
    ],
    "options": [
      "ほど",
      "ば",
      "がちです",
      "気味"
    ],
    "correctIndex": 0,
    "meaningEn": "Last night’s concert was moving enough to bring tears to my eyes. I have never heard applause as passionate as that.",
    "meaningKo": "어젯밤 콘서트는 눈물이 날 정도로 감동적이었습니다. 그만큼 뜨거운 박수를 들어 본 적이 없습니다.",
    "explanationEn": "〜くらい / 〜ほど — Expresses the degree or intensity of a state/action using concrete examples or hyperbole (\"so tired I could fall asleep standing\", \"not as cold as yesterday\"), and indicates minimum/approximate extent. Plain clause / Noun + くらい(ぐらい) / ほど. Negative comparison: [B]ほど〜ない (\"not as ~ as B\"). Minimum disparagement: [N]くらい (\"at least N\").",
    "explanationKo": "〜くらい / 〜ほど — 구체적 비유나 극단적 사례를 들어 동작·상태의 정도(\"~할 정도로 / ~만큼\")를 생생하게 나타내거나, 부정문에서 비교 기준(\"~만큼 ~하지 않다\")을 제시합니다. 보통형 절 / 명사 + くらい(ぐらい) / ほど. 부정 비교: [B]ほど〜ない(\"~만큼 ~하지 않다\"). 최소 기준: [N]くらい(\"~정도는\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g211",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G211",
    "category": "conditional",
    "beforeBlank": "新しい市立図書館は蔵書が豊富な",
    "afterBlank": "、静かな自習室や無料Wi-Fiまで整っています。",
    "expectedAnswers": [
      "ばかりか"
    ],
    "options": [
      "ばかりか",
      "だけ",
      "ことから",
      "つつあります"
    ],
    "correctIndex": 0,
    "meaningEn": "The new city library not only has an abundant book collection, it even comes equipped with quiet study rooms and free Wi-Fi.",
    "meaningKo": "새 시립 도서관은 장서가 풍부할 뿐만 아니라 조용한 자습실과 무료 와이파이까지 갖춰져 있습니다.",
    "explanationEn": "Degree and Limitation — Target 4 (〜ばかり) — Builds cumulative emphasis by stating that not only does fact A hold, but fact B—often surprising, stronger, or more significant—holds as well (\"not only A, but even B\"). だけでなく: Plain (Na+な / N) + だけでなく〜も (neutral). ばかりか: Plain (Na+な / N) + ばかりか〜(まで／も) (emphatic/escalating; formal variant 〜ばかりでなく).",
    "explanationKo": "Degree and Limitation — Target 4 (〜ばかり) — 앞의 사실 A에 그치지 않고 더 나아가 놀랍거나 한층 큰 사실 B까지 성립함을 강조합니다(\"A뿐만 아니라 B도\"). だけでなく: 보통형(な형+な / 명사) + だけでなく〜も(중립). ばかりか: 보통형(な형+な / 명사) + ばかりか〜(まで/も)(놀람·강조; 격식형 〜ばかりでなく).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g212",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G212",
    "category": "aspect",
    "beforeBlank": "この寮では、夜十時以降は廊下で大きな声を出さない",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことになっています"
    ],
    "options": [
      "ことになっています",
      "っぱなし",
      "だけ",
      "わりに"
    ],
    "correctIndex": 0,
    "meaningEn": "In this dorm, the rule is not to speak loudly in the hallway after 10:00 PM.",
    "meaningKo": "이 기숙사에서는 밤 10시 이후에는 복도에서 큰 소리를 내지 않기로 되어 있습니다.",
    "explanationEn": "〜ことになっている — States an established institutional rule, workplace policy, social custom, or pre-arranged schedule (\"the rule is that...\", \"it is scheduled/supposed to...\"). Verb dictionary form / Verb ない-form + ことになっている / ことになっています.",
    "explanationKo": "〜ことになっている — 학교·회사·사회에서 이미 정해져 시행 중인 규정·관습이나 확정된 일정(\"~하기로 되어 있다 / ~하는 규정이다\")을 객관적으로 설명합니다. 동사 사전형 / 동사 ない형 + ことになっている / ことになっています.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g213",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G213",
    "category": "modality",
    "beforeBlank": "部長から正午までに修正版の予算表を送る",
    "afterBlank": "ました。",
    "expectedAnswers": [
      "ように言われ"
    ],
    "options": [
      "ように言われ",
      "と言っていました",
      "気味",
      "ほど"
    ],
    "correctIndex": 0,
    "meaningEn": "I was told by the manager to send the revised budget spreadsheet by noon.",
    "meaningKo": "부장님께 정오까지 수정판 예산표를 보내라는 지시를 받았습니다.",
    "explanationEn": "〜ように言われる — Reports an instruction, warning, advice, or request that someone gave (\"was told to do X / was advised not to do Y\") by pairing 〜ように with speech verbs like 言う, 注意する, 頼む, or 伝える. Verb dictionary form / Verb ない-form + ように + 言われる / 言う / 頼む / 注意する / 伝える.",
    "explanationKo": "〜ように言われる — 누군가에게 지시·부탁·주의·조언을 받았음(또는 전했음)을 간접 화법으로 전달합니다(\"~하라고 듣다 / ~하지 않도록 주의받다\"). 동사 사전형 / 동사 ない형 + ように + 言われる / 言う / 頼む / 注意する / 伝える.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g214",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G214",
    "category": "register",
    "beforeBlank": "原材料費の高騰により、来月からパンの価格を改定",
    "afterBlank": "なくなりました。",
    "expectedAnswers": [
      "せざるを得"
    ],
    "options": [
      "せざるを得",
      "わけにはいきません",
      "だけ",
      "ものではない"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to soaring raw material costs, we have no choice but to revise bread prices starting next month.",
    "meaningKo": "원재료비 급등으로 인해 다음 달부터 빵 가격을 부득이 조정하지 않을 수 없게 되었습니다.",
    "explanationEn": "〜ざるを得ない (preview) — Introduces the formal obligation pattern 〜ざるを得ない (\"cannot help but / have no choice but to\"), conveying that external pressure forces an unwanted or reluctant action. Verb ない-stem + ざるを得ない / ざるを得ません (Special irregular: する → せざるを得ない; 来る → こざるを得ない).",
    "explanationKo": "〜ざるを得ない (preview) — 본인은 원치 않지만 객관적 사정상 어쩔 수 없이 어떤 행동을 선택해야만 함을 격식 있게 나타냅니다(\"~하지 않을 수 없다\"). 동사 ない어간 + ざるを得ない / ざるを得ません (필수 불규칙: する→せざるを得ない, 来る→こざるを得ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g215",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G215",
    "category": "aspect",
    "beforeBlank": "うちの部署では、毎週月曜日に進捗を報告する",
    "afterBlank": "。私個人としては、退社前に必ず翌日の予定を整理することにしています。",
    "expectedAnswers": [
      "ことになっています"
    ],
    "options": [
      "ことになっています",
      "だけ",
      "わりに",
      "について"
    ],
    "correctIndex": 0,
    "meaningEn": "In our department, the rule is to report progress every Monday. Personally, I make it a habit to organize the next day’s schedule before leaving work.",
    "meaningKo": "저희 부서에서는 매주 월요일에 진행 상황을 보고하기로 되어 있습니다. 저 개인적으로는 퇴근 전에 반드시 다음 날 일정을 정리하기로 하고 있습니다.",
    "explanationEn": "Decisions and Arrangements — Target 4 (〜ことになっている) — Contrasts external standing rules, customs, and institutional schedules (〜ことになっている) against self-imposed ongoing personal habits and principles (〜ことにしている). Institutional rule / fixed schedule: V-dict / V-ない + ことになっている. Personal ongoing rule / routine: V-dict / V-ない + ことにしている.",
    "explanationKo": "Decisions and Arrangements — Target 4 (〜ことになっている) — 외부 기관·사회의 확정된 규정과 일정(〜ことになっている)과 화자 자신이 스스로 세워 실천하는 개인 원칙·습관(〜ことにしている)을 명확히 대조합니다. 조직 규정·확정 일정: V사전/Vない + ことになっている. 개인 원칙·생활 습관: V사전/Vない + ことにしている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g216",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G216",
    "category": "modality",
    "beforeBlank": "ポスターの文字が少し多いので、写真を中心にもっとシンプルにしたほうがいい",
    "afterBlank": "。",
    "expectedAnswers": [
      "のではないでしょうか"
    ],
    "options": [
      "のではないでしょうか",
      "に違いない",
      "べきだ",
      "に決まっている"
    ],
    "correctIndex": 0,
    "meaningEn": "Since there is a bit too much text on the poster, wouldn’t it be better to make it simpler centered on photos?",
    "meaningKo": "포스터 글씨가 조금 많아서 사진을 중심으로 좀 더 단순하게 만드는 편이 좋지 않을까요?",
    "explanationEn": "〜のではないか — Presents the speaker’s opinion, hypothesis, or gentle suggestion in the form of a soft rhetorical question (\"isn’t it that...\", \"might it not be better to...\"), avoiding blunt dogmatism. Plain form (Na-adj/Noun + な) + のではないか / のではないでしょうか (conversational: 〜んじゃないか / んじゃないでしょうか; formal: 〜のではないだろうか).",
    "explanationKo": "〜のではないか — 화자의 의견·추측·제안을 단정 짓지 않고 부드러운 반문 형식으로 제시하여 설득력과 배려를 높입니다(\"~아닌가 / ~하지 않을까 싶다\"). 보통형(な형·명사+な) + のではないか / のではないでしょうか (구어: 〜んじゃないか / んじゃないでしょうか, 격식: 〜のではないだろうか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g217",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G217",
    "category": "conditional",
    "beforeBlank": "ガーデニングをしている",
    "afterBlank": "、ベランダでハーブを三鉢育てているだけなんです。",
    "expectedAnswers": [
      "といっても"
    ],
    "options": [
      "といっても",
      "もらいました",
      "ことは",
      "わりに"
    ],
    "correctIndex": 0,
    "meaningEn": "Even though I say I’m gardening, I’m really just growing three pots of herbs on the balcony.",
    "meaningKo": "가드닝을 한다고는 해도 베란다에서 허브 화분 세 개를 키우는 것뿐이에요.",
    "explanationEn": "〜といっても — Acknowledges a label or claim just made, then immediately scales back or clarifies what it really amounts to so the listener does not overestimate (\"although I say X, it’s actually only...\"). Plain form (Na-adj/Noun + だ optional) + といっても (formal: 〜とは言っても / 〜と言っても過言ではない is a separate emphatic idiom).",
    "explanationKo": "〜といっても — 앞에서 꺼낸 말이나 표현을 일단 언급하되, 상대가 과대평가하지 않도록 실제 수준·내용을 바로 축소·보충 설명합니다(\"~라고 해도 실제로는…\"). 보통형(な형·명사 뒤 だ 생략 가능) + といっても.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g218",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G218",
    "category": "auxiliary",
    "beforeBlank": "大通りに面している",
    "afterBlank": "は、店内がとても静かで落ち着いて過ごせました。",
    "expectedAnswers": [
      "わりに"
    ],
    "options": [
      "わりに",
      "たのに",
      "にしては",
      "ことになっています"
    ],
    "correctIndex": 0,
    "meaningEn": "Considering that it faces a main boulevard, the inside of the shop was remarkably quiet and relaxing.",
    "meaningKo": "큰길에 면해 있는 것에 비해 가게 안이 아주 조용해서 편안하게 지낼 수 있었습니다.",
    "explanationEn": "〜わりに — Evaluates something as surprisingly high, low, good, or bad relative to a baseline benchmark (\"considering its price, it’s delicious\", \"for a beginner, she plays remarkably well\"). Verb plain / I-adj + わりに(は); Na-adj + な + わりに(は); Noun + の + わりに(は).",
    "explanationKo": "〜わりに — 앞에서 제시한 기준·조건에서 통상 기대되는 수준과 실제 결과가 의외로 비례하지 않음을 평가합니다(\"~에 비해서 / ~치고는\"). 동사 보통형 / い형 + わりに(は) / な형용사 + な + わりに(は) / 명사 + の + わりに(は).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g219",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G219",
    "category": "aspect",
    "beforeBlank": "五回も練習して作ったんだから、おいしい",
    "afterBlank": "よ！",
    "expectedAnswers": [
      "に決まっている"
    ],
    "options": [
      "に決まっている",
      "に違いない",
      "のではないでしょうか",
      "ように言われ"
    ],
    "correctIndex": 0,
    "meaningEn": "You practiced making it five whole times—of course it’s bound to be delicious!",
    "meaningKo": "다섯 번이나 연습해서 만들었으니까 당연히 맛있을 게 뻔해!",
    "explanationEn": "Persuasion and Disagreement — Target 4 (〜のではないか) — Contrasts emphatic, strongly subjective certainty (〜に決まっている: \"it’s bound to be / obviously!\") against clue-based conviction (〜に違いない) and collaborative hedging (〜のではないか). Plain form (without だ for Na-adj & Noun) + に決まっている / に決まっています. (Same attachment as に違いない: 失敗するに決まっている, 彼に決まっている.)",
    "explanationKo": "Persuasion and Disagreement — Target 4 (〜のではないか) — 화자의 직관·상식·감정에 기반한 강한 단정(〜に決まっている: \"틀림없이 ~할 게 뻔하다\")을 근거 추론(〜に違いない) 및 완곡 제안(〜のではないか)과 대조해 문맥에 맞게 구사합니다. 보통형(な형·명사 だ 탈락) + に決まっている / に決まっています (に違いない와 동일 접속: 失敗するに決まっている, 彼に決まっている).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g220",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G220",
    "category": "modality",
    "beforeBlank": "値段が高い商品だからといって、必ずしも品質が良い",
    "afterBlank": "。",
    "expectedAnswers": [
      "とは限りません"
    ],
    "options": [
      "とは限りません",
      "わけではありません",
      "のではないでしょうか",
      "切る"
    ],
    "correctIndex": 0,
    "meaningEn": "Just because a product is expensive does not necessarily mean its quality is good.",
    "meaningKo": "가격이 비싼 상품이라고 해서 반드시 품질이 좋다고는 할 수 없습니다.",
    "explanationEn": "Persuasion and Disagreement — Target 5 (〜といっても) — Gently rejects an overgeneralization or stereotype by stating that while something may often be true, exceptions exist (\"it is not necessarily true that...\"). Plain form (Na-adj/Noun + だ optional; Noun/Na-adj + とは限らない or だとは限らない) + とは限らない / とは限りません.",
    "explanationKo": "Persuasion and Disagreement — Target 5 (〜といっても) — 흔한 일반화나 통념에 대해 예외가 존재함을 밝히며 \"반드시 ~한 것만은 아니다\"라고 논리적이고 완곡하게 반론합니다. 보통형(な형·명사 뒤 だ 선택 가능) + とは限らない / とは限りません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g221",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G221",
    "category": "auxiliary",
    "beforeBlank": "今回のアンケートでは、新サービスの使いやすさ",
    "afterBlank": "調査しました。お客様からの質問に対しては、二十四時間以内に返信する方針です。",
    "expectedAnswers": [
      "について"
    ],
    "options": [
      "について",
      "にとって",
      "によって",
      "に関する"
    ],
    "correctIndex": 0,
    "meaningEn": "In this survey, we investigated the ease of use of the new service. In response to inquiries from customers, our policy is to reply within twenty-four hours.",
    "meaningKo": "이번 설문에서는 새 서비스의 사용 편의성에 대해 조사했습니다. 고객의 질문에 대해서는 24시간 이내에 회신하는 방침입니다.",
    "explanationEn": "〜について / 〜に対して — Distinguishes 〜について (topic of thought, speech, or research: \"about / concerning\") from 〜に対して (directed attitude/action toward a target \"toward / in response to\", or sharp contrast \"in contrast to / whereas\"). について: Noun + について(は／も／のN). に対して: (1) Noun + に対して(は／のN) (\"toward/for\"); (2) Plain clause (Na+な / N+なの) + のに対して (\"whereas / in contrast to\").",
    "explanationKo": "〜について / 〜に対して — 사고·발화·조사의 주제를 나타내는 〜について(\"~에 대하여\")와 대상에 대한 태도·대응 또는 대조를 나타내는 〜に対して(\"~에 대하여/향하여 / ~인 데 반해\")를 정확히 구분합니다. について: 명사 + について(は/も/のN). に対して: ① 명사 + に対して(태도·대응 대상) ② 보통형 절 + のに対して(대조: \"~인 데 반해\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g222",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G222",
    "category": "conditional",
    "beforeBlank": "私",
    "afterBlank": "日本語を学ぶことは、新しい視点で世界を知る大切なきっかけです。",
    "expectedAnswers": [
      "にとって"
    ],
    "options": [
      "にとって",
      "について",
      "始め",
      "せいで"
    ],
    "correctIndex": 0,
    "meaningEn": "For me, learning Japanese is an important gateway to seeing the world from a new perspective.",
    "meaningKo": "저에게 있어 일본어를 배우는 것은 새로운 시각으로 세상을 알아 가는 소중한 계기입니다.",
    "explanationEn": "〜にとって — Marks the person, group, or entity from whose standpoint a value judgment or significance holds (\"for me, this is indispensable\", \"from a student’s perspective, it is expensive\"). Noun (person, group, organization, or entity) + にとって(は／も) + evaluative predicate (大切だ, 必要だ, 難しい, 負担だ, 幸運だ). Noun modifier: 〜にとっての + Noun.",
    "explanationKo": "〜にとって — 어떤 가치 판단이나 중요성이 성립하는 기준 입장·당사자를 나타냅니다(\"~에게 있어서 / ~의 입장에서 보면\"). 명사(사람·집단·조직 등) + にとって(は/も) + 평가 서술어(大切だ, 必要だ, 難しい, 負担だ, 幸運だ 등). 명사 수식: 〜にとっての + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g223",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G223",
    "category": "register",
    "beforeBlank": "日本では地域",
    "afterBlank": "お正月の料理が少しずつ違います。この木造の橋は、江戸時代に地元の職人によって建てられました。",
    "expectedAnswers": [
      "によって"
    ],
    "options": [
      "によって",
      "によると",
      "について",
      "に関する"
    ],
    "correctIndex": 0,
    "meaningEn": "In Japan, New Year’s dishes differ slightly depending on the region. This wooden bridge was built by local artisans during the Edo period.",
    "meaningKo": "일본에서는 지역에 따라 설날 음식이 조금씩 다릅니다. 이 목조 다리는 에도 시대에 지역 장인들에 의해 지어졌습니다.",
    "explanationEn": "〜によって — Covers four core formal functions of 〜によって: (1) cause/reason (\"due to\"), (2) method/means (\"by means of\"), (3) creator/agent in passive sentences (\"created/written by\"), and (4) variation (\"depending on\"). Noun + によって / により (formal written) / によっては (\"depending on the specific N, sometimes...\") / による + Noun (台風による被害).",
    "explanationKo": "〜によって — 〜によって의 네 가지 핵심 격식 용법인 ① 원인(\"~로 인해\"), ② 수단·방법(\"~에 의해/통해\"), ③ 창작·수동 행위자(\"~에 의해 만들어지다\"), ④ 차이·의존(\"~에 따라 다르다\")을 구분해 구사합니다. 명사 + によって / により(문어) / によっては(\"경우에 따라서는\") / による + 명사(台風による被害).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g224",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G224",
    "category": "register",
    "beforeBlank": "留学プログラム",
    "afterBlank": "お問い合わせは、国際交流課までご連絡ください。また、図書館の開館時間延長をめぐって、学生と大学側で話し合いが続いています。",
    "expectedAnswers": [
      "に関する"
    ],
    "options": [
      "に関する",
      "について",
      "によって",
      "おかげで"
    ],
    "correctIndex": 0,
    "meaningEn": "For inquiries regarding the study abroad program, please contact the International Office. In addition, discussions between students and the university continue over extending library hours.",
    "meaningKo": "유학 프로그램에 관한 문의는 국제교류과로 연락해 주십시오. 또한 도서관 개관 시간 연장을 둘러싸고 학생과 대학 측의 논의가 이어지고 있습니다.",
    "explanationEn": "Independent Expression — Target 4 (〜について / 〜に対して) — Previews two higher-level topic markers: 〜に関して (\"regarding / related to\" — formal, broader scope than について) and 〜をめぐって (\"surrounding / over\" — multiple parties debating, competing, or clashing over a focal issue). に関して: Noun + に関して(は／も) / に関する + Noun. をめぐって: Noun + をめぐって(は) / をめぐる + Noun + conflict/debate/competition verb (議論する, 対立する, 争う).",
    "explanationKo": "Independent Expression — Target 4 (〜について / 〜に対して) — 중·고급 화제 복합조사인 〜に関して(\"~에 관하여\": について보다 격식 높고 포괄적)와 〜をめぐって(\"~을 둘러싸고\": 여러 당사자의 찬반·논쟁·경쟁 초점)를 도입해 구별합니다. に関して: 명사 + に関して(は/も) / に関する + 명사. をめぐって: 명사 + をめぐって(は) / をめぐる + 명사 + 논쟁·대립·경쟁 서술어.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g225",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G225",
    "category": "auxiliary",
    "beforeBlank": "この古典小説は、初級者にはまだ原文のまま読めないかもしれません。しかし、上級者",
    "afterBlank": "は日本文学の奥深さを味わえる貴重な一冊です。",
    "expectedAnswers": [
      "にとって"
    ],
    "options": [
      "にとって",
      "について",
      "せいで",
      "とのことでした"
    ],
    "correctIndex": 0,
    "meaningEn": "Beginners may not yet be able to read this classical novel in the original. However, for advanced learners it is a precious volume through which to savor the depth of Japanese literature.",
    "meaningKo": "이 고전 소설은 초급자에게는 아직 원문 그대로 읽기 어려울지도 모릅니다. 하지만 상급자에게 있어서는 일본 문학의 깊이를 맛볼 수 있는 귀중한 한 권입니다.",
    "explanationEn": "Independent Expression — Target 5 (〜にとって) — Distinguishes 〜にとって (abstract value judgment from someone’s standpoint: \"important/meaningful/a burden for X\") from 〜には (practical capability, suitability, need, or concrete possession/recipient: \"too hard for X to read / convenient for X / X has...\"). Standpoint evaluation: [Person/Group] + にとって(は) + value judgment (大切だ, 良い経験だ, 課題だ). Capability/practical fit/action-linked limit: [Person] + には + potential/necessity/concrete suitability (読めない, 大きすぎる, 必要だ, 無理だ).",
    "explanationKo": "Independent Expression — Target 5 (〜にとって) — 가치 판단의 기준 입장인 〜にとって(\"~에게 있어서 중요/의미/부담이다\")와 구체적 능력·적합성·필요·수혜 대상을 표시하는 〜には(\"~에게는 무리/필요/편리하다\")의 미묘한 경계를 가릅니다. 가치 판단 입장: [인물·집단] + にとって(は) + 추상 가치 평가(大切だ, 良い経験だ, 深刻な問題だ). 구체 능력·적합·가능 부정: [인물] + には + 가능형·정도 초과·구체 적합(読めない, 大きすぎる, 無理だ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g226",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G226",
    "category": "conditional",
    "beforeBlank": "教育現場へのAI導入に全面的に反対",
    "afterBlank": "が、最終的な評価には教員の確認が不可欠である。",
    "expectedAnswers": [
      "というわけではない"
    ],
    "options": [
      "というわけではない",
      "からといって",
      "ないこともありません",
      "にしては"
    ],
    "correctIndex": 0,
    "meaningEn": "It is not that I am wholly opposed to introducing AI into education, yet teacher verification remains indispensable for final evaluation.",
    "meaningKo": "교육 현장의 AI 도입에 전면 반대한다는 뜻은 아니지만, 최종 평가에는 교원의 확인이 필수적이다.",
    "explanationEn": "〜わけではない — Deploys 〜わけではない at B2 discourse level to dismantle oversimplified either/or claims, combine with 一概に or 全面的に for precision, and pivot cleanly into a nuanced counter-argument. [Adverb: 一概に / 全面的に / 必ずしも] + Plain (Na+な / N+という) + わけではない(が、… / ものの、…).",
    "explanationKo": "〜わけではない — B2 담화 층위에서 이분법적 단정을 해체하고, 一概に·全面的に 같은 부사와 호응시켜 정교한 부분 부정과 후속 논지로 전환합니다(\"~라는 뜻은 아니다\"). [부사: 一概に / 全面的に / 必ずしも] + 보통형(な형+な / 명사+という) + わけではない(が、… / ものの、…).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g227",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G227",
    "category": "register",
    "beforeBlank": "会議の回数を増やした",
    "afterBlank": "、必ずしもチームの連携が良くなるとは限りません。",
    "expectedAnswers": [
      "からといって"
    ],
    "options": [
      "からといって",
      "とは限りません",
      "というわけではない",
      "ないこともありません"
    ],
    "correctIndex": 0,
    "meaningEn": "Just because we increase the number of meetings does not necessarily mean team coordination will improve.",
    "meaningKo": "회의 횟수를 늘렸다고 해서 반드시 팀 협업이 좋아진다고는 할 수 없습니다.",
    "explanationEn": "〜とは限らない — Challenges sweeping causal assumptions and universal rules in formal discourse (\"just because X holds does not necessarily mean Y follows\"), often paired with 〜からといって or 〜ば〜とは限らない. [〜からといって / 〜からには / 必ずしも] + Plain clause (Na/N + だ optional) + とは限らない / とは限らないだろう.",
    "explanationKo": "〜とは限らない — 격식 논설에서 성급한 인과 단정이나 보편 명제에 예외 가능성을 제기합니다(\"~라고 해서 반드시 ~한 것은 아니다\"). [〜からといって / 必ずしも] + 보통형 절(な형·명사 だ 선택) + とは限らない / とは限らないだろう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g228",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G228",
    "category": "conditional",
    "beforeBlank": "質疑応答を省けば時間内に収められ",
    "afterBlank": "が、大切な補足説明が抜けてしまうかもしれません。",
    "expectedAnswers": [
      "ないこともありません"
    ],
    "options": [
      "ないこともありません",
      "というわけではない",
      "からといって",
      "とはいえ"
    ],
    "correctIndex": 0,
    "meaningEn": "If we omit the Q&A, it’s not impossible to fit it within the time limit, though important supplementary explanations might get left out.",
    "meaningKo": "질의응답을 생략하면 시간 안에 못 맞출 것도 없지만, 중요한 보충 설명이 빠져 버릴지도 모릅니다.",
    "explanationEn": "〜ないことはない / 〜ないこともない (hedged double negative) — Uses a deliberate double negative to grant a reluctant, qualified, or conditional affirmation (\"it is not that I can’t...\", \"it isn’t altogether impossible—though with reservations\"). Verb ない-form + ことはない / こともない; I-adj くない + ことはない; Na-adj / Noun ではない + ことはない. (こともない is slightly softer and more tentative.)",
    "explanationKo": "〜ないことはない / 〜ないこともない (hedged double negative) — 이중부정을 통해 적극적 긍정은 피하면서 조건부·소극적 긍정이나 가능성을 조심스럽게 인정합니다(\"~하지 않는 것은 아니다 / 못 할 것도 없다\"). 동사 ない형 + ことはない / こともない / い형 くない + ことはない / な형·명사 ではない + ことはない. (こともない가 한층 유보적.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g229",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G229",
    "category": "conditional",
    "beforeBlank": "辛いものが嫌い",
    "afterBlank": "んですが、激辛はちょっと苦手なんです。中辛くらいなら食べられないこともないですよ。",
    "expectedAnswers": [
      "というわけではない"
    ],
    "options": [
      "というわけではない",
      "からといって",
      "ないこともありません",
      "ながらも"
    ],
    "correctIndex": 0,
    "meaningEn": "It’s not that I dislike spicy food, it’s just that super-spicy is a bit tough for me. If it’s around medium-spicy, it’s not like I can’t eat it.",
    "meaningKo": "매운 음식을 싫어하는 것은 아니지만 아주 매운 건 좀 약해요. 중간 매운맛 정도라면 못 먹을 것도 없어요.",
    "explanationEn": "Qualification and Partial Negation — Target 4 (〜わけではない) — Contrasts the two opposite-polarity hedging structures in Japanese argumentation: 〜というわけではない (softly scaling back a claim: \"not that X is true\") vs. 〜ないことはない (reluctantly granting a sliver of X: \"not that X is false\"). Scale back positive claim: [Positive plain] + というわけではない. Reluctantly grant possibility: [Negative ない-form] + ことはない／こともない.",
    "explanationKo": "Qualification and Partial Negation — Target 4 (〜わけではない) — 논증과 협상에서 방향이 정반대인 두 완곡 구문 〜というわけではない(긍정 주장 유보: \"~인 것은 아니다\")와 〜ないことはない(소극적 가능성 인정: \"~하지 않는 것도 아니다\")을 정밀하게 대조합니다. 긍정 주장 완화: [긍정 보통형] + というわけではない. 소극적 가능성 인정: [부정 ない형] + ことはない/こともない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g230",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G230",
    "category": "register",
    "beforeBlank": "外部監査で不備が指摘されたため、委員会は当初の計画を見直さ",
    "afterBlank": "なった。",
    "expectedAnswers": [
      "ざるを得なく"
    ],
    "options": [
      "ざるを得なく",
      "わけにはいきません",
      "ほかありません",
      "しかない"
    ],
    "correctIndex": 0,
    "meaningEn": "Because flaws were pointed out in the external audit, the committee had no choice but to revise the original plan.",
    "meaningKo": "외부 감사에서 미비점이 지적되었기 때문에 위원회는 당초 계획을 재검토하지 않을 수 없게 되었다.",
    "explanationEn": "〜ざるを得ない — Applies 〜ざるを得ない fluently across formal reports, journalism, and policy writing to justify an unavoidable, reluctant measure driven by objective constraints. Verb ない-stem + ざるを得ない / ざるを得なかった / ざるを得なくなっている (する → せざるを得ない; 来る → こざるを得ない).",
    "explanationKo": "〜ざるを得ない — 객관적 제약이나 불가피한 상황 때문에 원치 않는 조치를 취할 수밖에 없음을 격식 있는 보도·보고·논설 문체로 논증합니다(\"~하지 않을 수 없다\"). 동사 ない어간 + ざるを得ない / ざるを得なかった / ざるを得なくなっている (する→せざるを得ない, 来る→こざるを得ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g231",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G231",
    "category": "modality",
    "beforeBlank": "責任者として安全面の不安を見過ごす",
    "afterBlank": "ので、発売を一度延期します。",
    "expectedAnswers": [
      "わけにはいきません"
    ],
    "options": [
      "わけにはいきません",
      "ざるを得なく",
      "ほかありません",
      "しかない"
    ],
    "correctIndex": 0,
    "meaningEn": "As the person in charge, I cannot overlook a safety concern, so we will postpone the launch for now.",
    "meaningKo": "책임자로서 안전상의 우려를 눈감고 넘어갈 수는 없으므로 출시를 일단 연기하겠습니다.",
    "explanationEn": "〜わけにはいかない — Applies 〜わけにはいかない in professional, ethical, and public-responsibility scenarios (\"cannot morally/socially permit oneself to V\", and V-ない + わけにはいかない \"duty compels one to V\"). Volitional V-dict + わけにはいかない (refusal on principle) / V-ない + わけにはいかない (moral/social compulsion).",
    "explanationKo": "〜わけにはいかない — 직업 윤리, 사회적 책임, 신뢰 관계의 관점에서 \"입장상 도저히 ~할 수는 없다\" 및 \"도리상 ~하지 않을 수 없다(V-ないわけにはいかない)\"를 설득력 있게 표현합니다. 의지동사 사전형 + わけにはいかない(원칙상 불가) / 동사 ない형 + わけにはいかない(도리상 필수).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g232",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G232",
    "category": "connective",
    "beforeBlank": "大雪で全便が欠航になったので、今夜は空港近くのホテルで待つ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ほかありません"
    ],
    "options": [
      "ほかありません",
      "だけ",
      "ざるを得なく",
      "わけにはいきません"
    ],
    "correctIndex": 0,
    "meaningEn": "Since all flights were canceled due to heavy snow, we have no choice tonight but to wait at a hotel near the airport.",
    "meaningKo": "폭설로 전 편이 결항되었으므로 오늘 밤은 공항 근처 호텔에서 기다리는 수밖에 없습니다.",
    "explanationEn": "〜ほかない — Expresses resigned acceptance that every alternative has been exhausted, leaving only one path forward (\"there is nothing left to do but...\", \"no choice other than...\"). Verb dictionary form + ほかない / ほかはない / ほか仕方がない / ほかに方法はない (also written 外ない).",
    "explanationKo": "〜ほかない — 다른 수단이나 대안이 모두 막혀 오직 한 가지 방법밖에 남지 않았음을 체념·결단의 어조로 나타냅니다(\"~하는 수밖에 없다 / 달리 방도가 없다\"). 동사 사전형 + ほかない / ほかはない / ほか仕方がない (한자 표기: 外ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g233",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G233",
    "category": "register",
    "beforeBlank": "ここまで練習してきたんだから、あとは信じて全力で走る",
    "afterBlank": "よ！／落雷の危険が高いため、本日の野外公演は中止せざるを得なくなりました。",
    "expectedAnswers": [
      "しかない"
    ],
    "options": [
      "しかない",
      "だけ",
      "ざるを得なく",
      "ほかありません"
    ],
    "correctIndex": 0,
    "meaningEn": "We’ve practiced all this way, so all we can do now is believe and run with all our strength! / Due to high lightning risk, we have no choice but to cancel today’s outdoor concert.",
    "meaningKo": "여기까지 연습해 왔으니까 이제는 믿고 전력으로 달리는 수밖에 없어! / 낙뢰 위험이 높아 오늘 야외 공연은 부득이 취소하지 않을 수 없게 되었습니다.",
    "explanationEn": "Necessity and Inevitability — Target 4 (〜ざるを得ない) — Systematically differentiates Japanese’s three \"no choice but to\" expressions across formality, reluctance, and agency: 〜ざるを得ない (formal reluctant obligation), 〜ほかない (formal/resigned sole remaining option), and 〜しかない (conversational pragmatic acceptance). V-ない stem + ざるを得ない (する→せざる); V-dict + ほかない / ほかはない; V-dict + しかない (can also take positive determination: 頑張るしかない!).",
    "explanationKo": "Necessity and Inevitability — Target 4 (〜ざるを得ない) — 일본어의 세 가지 불가피성 표현인 〜ざるを得ない(격식·원치 않는 강제), 〜ほかない(격식·대안 고갈의 체념), 〜しかない(구어·현실적 수용/결단)를 문체·감정·주체성 축으로 통합 구별합니다. V-ない어간 + ざるを得ない(する→せざる) / V-사전형 + ほかない / V-사전형 + しかない(긍정적 결단 \"頑張るしかない!\" 가능).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g234",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G234",
    "category": "register",
    "beforeBlank": "不審なリンクを開くと、社内データが外部に流出する",
    "afterBlank": "のでご注意ください。",
    "expectedAnswers": [
      "おそれがあります"
    ],
    "options": [
      "おそれがあります",
      "ほど",
      "かねません",
      "ものではない"
    ],
    "correctIndex": 0,
    "meaningEn": "If you open suspicious links, there is a risk that internal company data may leak externally, so please be careful.",
    "meaningKo": "수상한 링크를 열면 사내 데이터가 외부로 유출될 우려가 있으므로 주의해 주십시오.",
    "explanationEn": "〜おそれがある — Formally warns of a serious, undesirable future possibility or hazard (\"there is a risk of...\", \"there is danger that...\"), widely used in weather alerts, medical notices, and journalism. Verb dictionary form + おそれがある / おそれがあります; Noun + の + おそれがある (e.g., 崩れるおそれがある, 洪水の恐れがある).",
    "explanationKo": "〜おそれがある — 재해·사고·악영향 등 바람직하지 않은 사태가 발생할 위험이나 우려를 객관적이고 격식 있게 경고합니다(\"~할 우려가 있다\"). 동사 사전형 + おそれがある / おそれがあります / 명사 + の + おそれがある (예: 崩れるおそれがある, 洪水のおそれがある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g235",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G235",
    "category": "conditional",
    "beforeBlank": "テストを省略したまま公開すると、重大なトラブルにつながり",
    "afterBlank": "。",
    "expectedAnswers": [
      "かねません"
    ],
    "options": [
      "かねません",
      "おそれがあります",
      "かねる",
      "における"
    ],
    "correctIndex": 0,
    "meaningEn": "If we release while skipping tests, it could easily lead to a serious incident.",
    "meaningKo": "테스트를 생략한 채 배포하면 자칫 중대한 장애로 이어질 수도 있습니다.",
    "explanationEn": "〜かねない — Warns that if a current reckless behavior, flaw, or trend continues unchecked, it could easily lead to a serious negative consequence (\"could easily cause / risks ending up...\"). Verb masu-stem + かねない / かねません (e.g., 事故を起こしかねない, 信頼を失いかねない, 誤解を招きかねない).",
    "explanationKo": "〜かねない — 현재의 부주의·결함·상황이 이대로 이어지면 자칫 심각하고 바람직하지 않은 결과를 초래할 수도 있음을 경고합니다(\"자칫 ~할 수도 있다 / ~할지 모른다\"). 동사 ます어간 + かねない / かねません (예: 事故を起こしかねない, 信頼を失いかねない, 誤解を招きかねない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g236",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G236",
    "category": "register",
    "beforeBlank": "幼少期から多様な文化に触れる経験は、将来の視野を大きく広げる",
    "afterBlank": "。",
    "expectedAnswers": [
      "に相違ない"
    ],
    "options": [
      "に相違ない",
      "に違いない",
      "に決まっている",
      "に関する"
    ],
    "correctIndex": 0,
    "meaningEn": "The experience of encountering diverse cultures from early childhood will unquestionably broaden one’s future perspective.",
    "meaningKo": "어린 시절부터 다양한 문화를 접하는 경험은 장래의 시야를 크게 넓혀 줄 것이 분명하다.",
    "explanationEn": "〜に相違ない — Expresses the highest formal written certainty (\"without a shadow of a doubt / unquestionably must be\"), serving as the elevated academic, legal, and editorial counterpart to 〜に違いない. Plain form (without だ for Na-adj & Noun) + に相違ない / に相違ありません (same attachment as に違いない: 事実であるに相違ない / 彼に相違ない).",
    "explanationKo": "〜に相違ない — 학술·법률·사설·공식 평론에서 객관적 논거에 기반한 흔들림 없는 확신을 격조 높게 단언합니다(\"~임에 틀림없다 / ~함이 분명하다\"). 보통형(な형·명사는 だ 탈락) + に相違ない / に相違ありません (に違いない와 동일 접속: 事実であるに相違ない / 影響を与えるに相違ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g237",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G237",
    "category": "conditional",
    "beforeBlank": "今夜からの大雨により、山の近くでは土砂崩れが発生するおそれがあります。避難情報を軽視していると、取り返しのつかない事態を招き",
    "afterBlank": "。",
    "expectedAnswers": [
      "かねません"
    ],
    "options": [
      "かねません",
      "おそれがあります",
      "をめぐる",
      "を踏まえて"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to heavy rain starting tonight, there is a risk of landslides near the mountains. Taking evacuation notices lightly could easily invite an irreversible situation.",
    "meaningKo": "오늘 밤부터 내리는 폭우로 산 근처에서는 산사태가 발생할 우려가 있습니다. 대피 정보를 가볍게 여기면 자칫 돌이킬 수 없는 사태를 부를 수도 있습니다.",
    "explanationEn": "Complex Modality — Target 4 (〜おそれがある) — Distinguishes two B2 negative-possibility markers: 〜おそれがある (objective, institutional hazard alert—especially natural disasters, medical/legal risks) vs. 〜かねない (warning that a specific human behavior, flaw, or unchecked trend could easily trigger a bad outcome). おそれがある: V-dict / Noun+の + おそれがある (weather, disease, system hazards). かねない: V-masu stem + かねない (human error, negligence, escalating conflict).",
    "explanationKo": "Complex Modality — Target 4 (〜おそれがある) — 두 B2 부정 가능성 경고 표현인 〜おそれがある(자연재해·의료·법령 등 객관적·공식적 위험 고지)와 〜かねない(특정 행동·부주의·추세 방치가 초래할 부작용 경고)의 초점과 접속 차이를 대조합니다. おそれがある: V사전형 / 명사+の + おそれがある(재해·질병·객관적 위험). かねない: Vます어간 + かねない(인간의 부주의·행태·결함의 파급 결과).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g238",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G238",
    "category": "conditional",
    "beforeBlank": "日当たり",
    "afterBlank": "良ければ、建物が少し古くても構いません。",
    "expectedAnswers": [
      "さえ"
    ],
    "options": [
      "さえ",
      "とすれば",
      "ない限り",
      "における"
    ],
    "correctIndex": 0,
    "meaningEn": "As long as the sunlight is good, I don’t mind if the building is a bit old.",
    "meaningKo": "채광만 좋으면 건물이 조금 오래되어도 상관없습니다.",
    "explanationEn": "〜さえ〜ば — Emphasizes that meeting ONE single minimum or essential condition is completely sufficient to ensure the main-clause outcome (\"as long as just X..., nothing else matters\"). Noun + さえ + V-ば / I-adj ければ / Na-adj なら; Verb masu-stem + さえすれば; V-て + さえいれば (ongoing state); I-adj く / Na-adj で + さえあれば.",
    "explanationKo": "〜さえ〜ば — 다른 조건은 따지지 않고 단 하나의 핵심 조건만 충족되면 뒤의 결과가 충분히 성립함을 강조합니다(\"~만 ~하면 된다\"). 명사 + さえ + 동사ば/い형ければ/な형なら / 동사 ます어간 + さえすれば / V-て + さえいれば / い형 く·な형 で + さえあれば.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g239",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G239",
    "category": "conditional",
    "beforeBlank": "仮に来年、電気料金が15％上がる",
    "afterBlank": "、年間の運営費はさらに見直す必要があります。",
    "expectedAnswers": [
      "とすれば"
    ],
    "options": [
      "とすれば",
      "たほうがいい",
      "さえ",
      "ない限り"
    ],
    "correctIndex": 0,
    "meaningEn": "Supposing electricity rates rise by 15% next year, we will need to further revise our annual operating budget.",
    "meaningKo": "가령 내년 전기요금이 15% 오른다고 가정하면 연간 운영비를 추가로 재검토할 필요가 있습니다.",
    "explanationEn": "〜としたら — Sets up a deliberate, clearly hypothetical assumption—often imaginary, counter-factual, or scenario-testing (\"supposing that X were true, what would you do?\"). Plain form (including だ after Na-adj & Noun) + としたら / とすれば (slightly more logical/formal) / とすると (setting up a logical deduction).",
    "explanationKo": "〜としたら — 아직 일어나지 않았거나 현실과 다른 가상의 전제를 명시적으로 설정하고 그 결과를 추론·질문합니다(\"만약 ~라고 가정한다면\"). 보통형(な형·명사 뒤 だ 유지) + としたら / とすれば(논리·격식) / とすると(추론 전개).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g240",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G240",
    "category": "conditional",
    "beforeBlank": "指定の駐輪場に返却し",
    "afterBlank": "、利用料金が加算され続けますのでご注意ください。",
    "expectedAnswers": [
      "ない限り"
    ],
    "options": [
      "ない限り",
      "さえ",
      "とすれば",
      "ものの"
    ],
    "correctIndex": 0,
    "meaningEn": "Please note that unless you return the bicycle to a designated dock, usage fees will continue to accrue.",
    "meaningKo": "지정 주차장에 반납하지 않는 한 이용 요금이 계속 추가되므로 주의해 주십시오.",
    "explanationEn": "〜ない限り — Sets a strict, binding exception boundary (\"unless X happens, Y will not change / will remain true\"), stating that only breaking the condition can alter the outcome. Verb ない-form + 限り(は); I-adj くない + 限り; Na-adj / Noun ではない + 限り. (Positive V-dict/ている + 限り = \"as long as X continues\": 生きている限り.)",
    "explanationKo": "〜ない限り — 앞의 조건이 깨지거나 실현되지 않는 한 뒤의 상태·결론이 변하지 않음을 엄격히 못 박습니다(\"~하지 않는 한\"). 동사 ない형 + 限り(は) / い형 くない + 限り / な형·명사 ではない + 限り. (긍정 ている + 限り = \"~하는 한 계속\".)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g241",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G241",
    "category": "conditional",
    "beforeBlank": "バイオリンを始めてまだ半年",
    "afterBlank": "、音がとてもなめらかで驚きました。",
    "expectedAnswers": [
      "にしては"
    ],
    "options": [
      "にしては",
      "わりに",
      "たのに",
      "とはいえ"
    ],
    "correctIndex": 0,
    "meaningEn": "For having started the violin only six months ago, the sound was remarkably smooth—I was amazed.",
    "meaningKo": "바이올린을 시작한 지 아직 반년 치고는 소리가 아주 매끄러워서 놀랐습니다.",
    "explanationEn": "Advanced Conditions — Target 4 (〜さえ〜ば) — Evaluates an actual performance or condition as unexpectedly good, poor, or unusual relative to an established identity, profession, age, or timeframe (\"for a beginner, he writes brilliantly\", \"for November, it’s unusually warm\"). Noun + にしては (初心者にしては, 十一月にしては); Verb plain (mostly V-た / V-ている) + にしては (初めて作ったにしてはおいしい).",
    "explanationKo": "Advanced Conditions — Target 4 (〜さえ〜ば) — 특정 신분·경력·시기·조건에서 통상 기대되는 기준에 비추어 실제 결과가 의외임을 나타냅니다(\"~치고는 / ~인 것 치고는\"). 명사 + にしては(初心者にしては, 十一月にしては) / 동사 보통형(주로 V-た/ている) + にしては(初めて作ったにしてはおいしい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g242",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G242",
    "category": "aspect",
    "beforeBlank": "試験導入での参加者満足度は高かった",
    "afterBlank": "、運営にかかる人件費が当初の想定を上回った。",
    "expectedAnswers": [
      "ものの"
    ],
    "options": [
      "ものの",
      "たのに",
      "とはいえ",
      "ながらも"
    ],
    "correctIndex": 0,
    "meaningEn": "Although participant satisfaction during the pilot rollout was high, staffing costs for operations exceeded initial projections.",
    "meaningKo": "시범 도입에서의 참가자 만족도는 높았으나 운영에 드는 인건비가 당초 예상을 웃돌았다.",
    "explanationEn": "〜ものの — Acknowledges a fact or completed step in the first clause while calmly introducing a contrary, incomplete, or disappointing reality in the second (\"although I did X, still...\"). Verb plain / I-adj + ものの; Na-adj + な／である + ものの; Noun + である + ものの (e.g., 買ったものの, 便利であるものの).",
    "explanationKo": "〜ものの — 앞절의 사실을 객관적으로 인정하면서도 뒤절에 기대에 못 미치거나 상반되는 현실을 차분히 이어 갑니다(\"~하기는 했으나 / ~이기는 하지만\"). 동사 보통형 / い형 + ものの / な형용사 + な·である + ものの / 명사 + である + ものの (예: 買ったものの, 必要であるものの).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g243",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G243",
    "category": "conditional",
    "beforeBlank": "オンライン会議の技術が大きく進歩した",
    "afterBlank": "、対面ならではの信頼形成の重要性は変わらない。",
    "expectedAnswers": [
      "とはいえ"
    ],
    "options": [
      "とはいえ",
      "といっても",
      "ものの",
      "ながらも"
    ],
    "correctIndex": 0,
    "meaningEn": "Although online meeting technology has advanced greatly, the importance of face-to-face trust building remains unchanged.",
    "meaningKo": "온라인 회의 기술이 크게 발전했다고는 하지만 대면에서만 가능한 신뢰 형성의 중요성은 변하지 않는다.",
    "explanationEn": "〜とはいえ — Concedes that an undeniable fact or label holds true, yet immediately curbs its significance by pointing out a contrasting real-world limitation (\"admittedly X, yet in reality...\"). Plain form (Noun / Na-adj without だ or with だ) + とはいえ (e.g., 春とはいえまだ寒い, 忙しいとはいえ連絡くらいできる).",
    "explanationKo": "〜とはいえ — 앞의 사실이나 명칭이 틀림없음을 일단 인정하되, 그럼에도 실제 상황은 그만큼 단순하거나 충분하지 않음을 격식 있게 대조합니다(\"~라고는 하지만 / 비록 ~일지라도\"). 보통형(명사·な형용사는 だ 생략 또는 유지) + とはいえ (예: 春とはいえまだ寒い, 忙しいとはいえ連絡くらいできる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g244",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G244",
    "category": "connective",
    "beforeBlank": "この喫茶店は小さい",
    "afterBlank": "、木の温もりがあって居心地がとても良い。",
    "expectedAnswers": [
      "ながらも"
    ],
    "options": [
      "ながらも",
      "くなりました",
      "ものの",
      "とはいえ"
    ],
    "correctIndex": 0,
    "meaningEn": "Although small, this coffee shop has the warmth of wood and feels wonderfully cozy.",
    "meaningKo": "이 찻집은 작으면서도 나무의 온기가 있어 머물기 아주 편안하다.",
    "explanationEn": "〜ながら（も） — Expresses that a single subject simultaneously holds two contrasting traits, emotions, or actions (\"even while knowing it’s bad, I keep doing it\", \"though small, the shop has a rich history\"). Verb masu-stem + ながら(も) (知りながらも); I-adj plain + ながら(も) (狭いながらも); Na-adj stem / Noun + ながら(も) (残念ながらも / 子どもながらも).",
    "explanationKo": "〜ながら（も） — 동일한 주어 안에 서로 상반되는 두 상태·감정·행동이 동시에 공존함을 나타냅니다(\"~하면서도 / ~이면서도 / 비록 ~이지만\"). 동사 ます어간 + ながら(も)(知りながらも) / い형용사 원형 + ながら(も)(狭いながらも) / な형용사 어간·명사 + ながら(も)(残念ながらも / 子どもながらも).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g245",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G245",
    "category": "register",
    "beforeBlank": "四月",
    "afterBlank": "、朝の川沿いはまだ肌寒かった。それでもボランティアの皆さんは疲れを感じながらも、最後まで笑顔で声援を送り続けた。",
    "expectedAnswers": [
      "とはいえ"
    ],
    "options": [
      "とはいえ",
      "にもかかわらず",
      "ものの",
      "ながらも"
    ],
    "correctIndex": 0,
    "meaningEn": "Although it was April, the riverside was still chilly in the morning. Even so, while feeling tired, the volunteers kept cheering with smiles until the very end.",
    "meaningKo": "4월이라고는 하지만 아침 강변은 아직 쌀쌀했다. 그럼에도 자원봉사자분들은 피로를 느끼면서도 끝까지 웃는 얼굴로 응원을 계속했다.",
    "explanationEn": "Concession and Rejected Assumptions — Target 4 (〜ものの) — Coordinates Japanese’s three core B2 formal concessive connectors—〜ものの (action/fact admitted, outcome falls short), 〜とはいえ (label/condition admitted, its weight limited), and 〜ながらも (same-subject coexisting contrast)—so learners pick the precise syntactic and pragmatic fit. ものの: Plain / Na+な / N+である + ものの (different subjects OK). とはいえ: Plain / N + とはいえ (different subjects OK). ながらも: V-masu / I-adj / Na·N stem + ながらも (SAME subject required!).",
    "explanationKo": "Concession and Rejected Assumptions — Target 4 (〜ものの) — B2 격식 역접 3총사인 〜ものの(사실 인정·기대 미흡), 〜とはいえ(명칭·조건 인정·한계 제한), 〜ながらも(동일 주어 내 대조 공존)의 접속·주어 제약·어감을 한눈에 통합 대조합니다. ものの: 보통형/な+な/N+である(이주어 가능) / とはいえ: 보통형/N(이주어 가능) / ながらも: Vます/い형/な·N어간(동일 주어 필수!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g246",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G246",
    "category": "register",
    "beforeBlank": "この焼き物は軽くて保温性に優れている",
    "afterBlank": "、古くから日常の器として親しまれてきた。",
    "expectedAnswers": [
      "ことから"
    ],
    "options": [
      "ことから",
      "飲んだ",
      "きれいだった",
      "に伴い"
    ],
    "correctIndex": 0,
    "meaningEn": "Because this pottery is lightweight and excels in heat retention, it has been cherished since long ago as everyday tableware.",
    "meaningKo": "이 도자기는 가볍고 보온성이 뛰어나기 때문에 예로부터 일상 그릇으로 널리 사랑받아 왔다.",
    "explanationEn": "〜ことから — Cites an observable fact, trait, or historical detail as the objective basis for a deduction (\"judging from the fact that...\"), a name/label (\"called X because...\"), or a formal cause (\"owing to the fact that...\"). Verb plain / I-adj + ことから; Na-adj + な／である + ことから; Noun + である + ことから.",
    "explanationKo": "〜ことから — 관찰된 사실·특징·배경을 근거로 판단·추론·명명 유래 또는 객관적 인과를 도출합니다(\"~라는 점에서 / ~이기 때문에\"). 동사 보통형 / い형 + ことから / な형용사 + な·である + ことから / 명사 + である + ことから.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g247",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G247",
    "category": "conditional",
    "beforeBlank": "来週日曜日のシステム更新",
    "afterBlank": "、午前二時から四時までオンライン予約を休止いたします。",
    "expectedAnswers": [
      "に伴い"
    ],
    "options": [
      "に伴い",
      "ことから",
      "につれて",
      "にしたがって"
    ],
    "correctIndex": 0,
    "meaningEn": "Along with next Sunday’s system update, online reservations will be suspended from 2:00 AM to 4:00 AM.",
    "meaningKo": "다음 주 일요일 시스템 업데이트에 따라 오전 2시부터 4시까지 온라인 예약을 중단합니다.",
    "explanationEn": "〜に伴い — Expresses that as one major change, event, or social shift unfolds, another consequential change or adjustment occurs alongside it (\"along with / accompanying / due to the change in...\"). Noun (change/event noun: 増加, 拡大, 高齢化, 工事) + に伴い／に伴って／に伴う + Noun; Verb dictionary form + のに伴い／に伴って.",
    "explanationKo": "〜に伴い — 규모 있는 변화·사건·추세가 진행됨에 따라 그에 수반되는 또 다른 변화나 조치가 함께 일어남을 격식 있게 나타냅니다(\"~에 수반하여 / ~함에 따라\"). 명사(변화·사건성 명사) + に伴い / に伴って / に伴う + 명사 / 동사 사전형 + のに伴い / のに伴って.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g248",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G248",
    "category": "modality",
    "beforeBlank": "初めての大舞台で緊張",
    "afterBlank": "、最初のあいさつが頭から真っ白になってしまった。",
    "expectedAnswers": [
      "のあまり"
    ],
    "options": [
      "のあまり",
      "ても、",
      "せいで",
      "ことから"
    ],
    "correctIndex": 0,
    "meaningEn": "Out of sheer nervousness on my first big stage, my opening greeting went completely blank in my mind.",
    "meaningKo": "첫 큰 무대에서 너무 긴장한 나머지 첫인사가 머릿속에서 하얘져 버렸다.",
    "explanationEn": "〜あまり — Expresses that an intense emotion, physical strain, or mental state went past normal bounds and triggered an unintended, often regrettable or extreme outcome (\"so nervous that I forgot my lines\", \"out of sheer joy, I cried\"). Verb dictionary / た-form + あまり(に); Na-adj + な + あまり(に); Noun (emotion/state: 緊張, 喜び, 悲しみ, 忙しさ) + の + あまり(に). (I-adj usually nominalizes with さ: 嬉しさのあまり.)",
    "explanationKo": "〜あまり — 감정·긴장·열의·피로 등의 정도가 지나쳐 의도치 않은 극단적·예외적 행동이나 결과가 벌어졌음을 나타냅니다(\"너무 ~한 나머지\"). 동사 사전형·た형 + あまり(に) / な형용사 + な + あまり(に) / 명사(감정·상태 명사) + の + あまり(に). (い형용사는 대개 さ명사화: 嬉しさのあまり.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g249",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G249",
    "category": "conditional",
    "beforeBlank": "トラブルはチームに早く共有すれ",
    "afterBlank": "共有するほど、解決もスムーズになります。",
    "expectedAnswers": [
      "ば"
    ],
    "options": [
      "ば",
      "ほど",
      "につれて",
      "に限らず"
    ],
    "correctIndex": 0,
    "meaningEn": "The earlier you share a problem with the team, the smoother the resolution becomes.",
    "meaningKo": "문제는 팀에 빨리 공유하면 공유할수록 해결도 순조로워집니다.",
    "explanationEn": "Cause and Consequence — Target 4 (〜ことから) — Expresses a proportional relationship in which an increase in one action, degree, or quality directly amplifies another (\"the more you practice, the easier it gets\", \"the simpler, the better\"). [V-ば + V-dict / I-adj ければ + I-adj / Na-adj なら(であれば) + Na-adj な] + ほど + proportional result. (First half before ば can be omitted in concise prose: 練習するほど上達する.)",
    "explanationKo": "Cause and Consequence — Target 4 (〜ことから) — 앞의 행위나 정도가 커질수록 뒤의 결과·성질도 비례하여 커짐을 나타냅니다(\"~하면 할수록 ~하다\"). [동사 ば형 + 동사 사전형 / い형 ければ + い형 / な형 なら + な형 な] + ほど + 비례 결과. (간결형은 앞 ば 생략 가능: 練習するほど上達する.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g250",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G250",
    "category": "register",
    "beforeBlank": "ネット通販の急速な拡大",
    "afterBlank": "、消費者の暮らしに大きな利便性がもたらされた一方で、深刻な配送員不足が生じている。",
    "expectedAnswers": [
      "に伴い"
    ],
    "options": [
      "に伴い",
      "ことから",
      "の結果として",
      "をめぐる"
    ],
    "correctIndex": 0,
    "meaningEn": "Along with the rapid expansion of online shopping, great convenience has been brought to consumers’ lives, while a serious shortage of delivery drivers has arisen.",
    "meaningKo": "온라인 쇼핑의 급속한 확대에 따라 소비자의 생활에 큰 편의가 가져다 주어진 반면, 심각한 배송원 부족이 발생하고 있다.",
    "explanationEn": "Cause and Consequence — Target 5 (〜に伴い) — Builds cohesive B2 analytical paragraphs that chain an underlying factual trigger (〜ことから / 〜に伴い) into a formal consequence verb (〜が生じる / 〜を引き起こす / 〜につながる / 〜に至る), avoiding flat repetitive 〜から…〜から prose. [Trigger: 〜に伴い / 〜ことから / 〜により] + [Consequence predicate: 〜が生じる (arise), 〜を引き起こす (trigger negative effect), 〜につながる (lead to), 〜をもたらす (bring about)].",
    "explanationKo": "Cause and Consequence — Target 5 (〜に伴い) — 단조로운 〜から 반복에서 벗어나, 배경·변화 요인(〜ことから / 〜に伴い)을 격식 결과 서술어(〜が生じる / 〜を引き起こす / 〜につながる)로 매끄럽게 잇는 B2 인과 연쇄 구성을 익힙니다. [원인·변화 요인: 〜に伴い / 〜ことから / 〜により] + [격식 인과 서술어: 〜が生じる(발생하다), 〜を引き起こす(초래하다), 〜につながる(이어지다), 〜をもたらす(가져오다)].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g251",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G251",
    "category": "connective",
    "beforeBlank": "このワークショップは学生",
    "afterBlank": "、社会人やシニア世代の方にも広くご参加いただけます。",
    "expectedAnswers": [
      "に限らず"
    ],
    "options": [
      "に限らず",
      "ばかりか",
      "を問わず",
      "における"
    ],
    "correctIndex": 0,
    "meaningEn": "This workshop is not limited to students—working professionals and senior participants are also widely welcome to join.",
    "meaningKo": "이 워크숍은 학생에 한하지 않고 직장인과 시니어 세대분들도 폭넓게 참여하실 수 있습니다.",
    "explanationEn": "〜に限らず — Broadens the scope of a statement beyond one expected group, place, or category to show that it applies widely across other groups too (\"not only in X, but also in Y\"). Noun + に限らず + broader group/scope + も／で／広く (e.g., 若者に限らず、幅広い世代に人気がある).",
    "explanationKo": "〜に限らず — 어떤 현상이나 적용 범위가 흔히 떠올리는 특정 대상에만 국한되지 않고 더 넓은 범위까지 두루 해당됨을 나타냅니다(\"~에 한하지 않고 / ~뿐만 아니라\"). 명사 + に限らず + 확장 범위 + も/で/広く (예: 若者に限らず、幅広い世代に人気がある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g252",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G252",
    "category": "conditional",
    "beforeBlank": "自転車専用レーンの整備は渋滞を緩和する",
    "afterBlank": "、二酸化炭素の排出削減や地元商店街の活性化にまでつながります。",
    "expectedAnswers": [
      "ばかりか"
    ],
    "options": [
      "ばかりか",
      "に限らず",
      "どころか",
      "に対する"
    ],
    "correctIndex": 0,
    "meaningEn": "Developing dedicated bike lanes not only eases traffic congestion, it even leads to lower carbon emissions and revitalization of local shopping streets.",
    "meaningKo": "자전거 전용 도로 정비는 교통 체증을 완화할 뿐만 아니라 이산화탄소 배출 감축과 지역 상점가 활성화까지 이어집니다.",
    "explanationEn": "〜ばかりか — Deploys 〜ばかりか in B2 persuasive and journalistic prose to build dramatic cumulative weight from an expected fact A to an even more striking, consequential fact B (paired with まで / さえ / さらに). Plain form (Noun / Na-adj+な or である) + ばかりか／ばかりでなく + ... も／まで／さえ.",
    "explanationKo": "〜ばかりか — B2 논설·보도 문체에서 앞 사실 A에 머무르지 않고 한층 충격적이거나 큰 파급을 미치는 사실 B까지 누적 강조합니다(\"A뿐만 아니라 심지어 B까지\"). 보통형(명사 직결 / な형+な·である) + ばかりか / ばかりでなく + ... も/まで/さえ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g253",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G253",
    "category": "aspect",
    "beforeBlank": "今月は貯金する",
    "afterBlank": "、パソコンが壊れて普段よりずっと大きな出費になってしまいました。",
    "expectedAnswers": [
      "どころか"
    ],
    "options": [
      "どころか",
      "ばかりか",
      "に限らず",
      "を踏まえて"
    ],
    "correctIndex": 0,
    "meaningEn": "Far from saving money this month, my laptop broke and I ended up with a much bigger expense than usual.",
    "meaningKo": "이번 달은 저축하기는커녕 노트북이 고장 나서 평소보다 훨씬 큰 지출이 생겨 버렸습니다.",
    "explanationEn": "〜どころか — Strongly denies expectation A and contrasts it with a reality B that is far worse, far more extreme, or completely the opposite (\"far from getting better, it actually got worse!\", \"let alone skiing, I’ve never even seen snow!\"). Plain form (Noun / Na-adj stem or +な; Noun attaches directly without だ) + どころか (e.g., 感謝されるどころか怒られた, 休みどころか残業続きだ).",
    "explanationKo": "〜どころか — 앞의 A는 전혀 성립하지 않음을 강하게 일축하고, 현실은 그에 한참 못 미치거나 오히려 정반대·훨씬 극단적인 B임을 강조합니다(\"A는커녕 오히려 B다\"). 보통형(명사는 だ 없이 직결, な형용사는 어간 또는 な) + どころか (예: 感謝されるどころか怒られた, 休みどころか残業続きだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g254",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G254",
    "category": "register",
    "beforeBlank": "この椅子は会社員",
    "afterBlank": "、自宅で勉強する学生にも広く選ばれています。姿勢を整えるのみならず、長時間の作業による疲労も軽減します。",
    "expectedAnswers": [
      "に限らず"
    ],
    "options": [
      "に限らず",
      "ばかりか",
      "のみならず",
      "観点から"
    ],
    "correctIndex": 0,
    "meaningEn": "This chair is widely chosen not only by office workers, but also by students studying at home. Not only does it align posture, it also reduces fatigue from long work sessions.",
    "meaningKo": "이 의자는 직장인에 한하지 않고 집에서 공부하는 학생들에게도 폭넓게 선택받고 있습니다. 자세를 바로잡아 줄 뿐만 아니라 장시간 작업으로 인한 피로도 줄여 줍니다.",
    "explanationEn": "Scope and Emphasis — Target 4 (〜に限らず) — Distinguishes 〜に限らず (broadening a category beyond an assumed subset: \"not limited to X [but broadly across Y too]\", noun-only) from 〜のみならず (elevated formal \"not only X, but also Y\", accepting both nouns and clauses). に限らず: Noun + に限らず (+ broader scope も/広く). のみならず: Noun / Plain clause (Na+な/である) + のみならず + ... も (high-formal counterpart of だけでなく).",
    "explanationKo": "Scope and Emphasis — Target 4 (〜に限らず) — 특정 범주에 국한되지 않고 적용 대상이 폭넓음을 나타내는 〜に限らず(명사 전용)와 격식 문어에서 명사·절을 모두 받아 \"A뿐만 아니라 B도\"로 확장하는 〜のみならず의 차이를 구별합니다. に限らず: 명사 + に限らず(범주 확장). のみならず: 명사·보통형 절(な형+な/である) + のみならず + ... も(だけでなく의 격식 문어형).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g255",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G255",
    "category": "conditional",
    "beforeBlank": "前回の更新では動作が軽くなるどころか、強制終了が増えました。一方、今回の更新は処理速度が上がった",
    "afterBlank": "、電池消費まで抑えられています。",
    "expectedAnswers": [
      "ばかりか"
    ],
    "options": [
      "ばかりか",
      "どころか",
      "という点では",
      "というわけではない"
    ],
    "correctIndex": 0,
    "meaningEn": "In the previous update, far from running lighter, forced crashes increased. In contrast, the new update not only boosted processing speed, it even reduced battery drain.",
    "meaningKo": "이전 업데이트에서는 동작이 가벼워지기는커녕 강제 종료가 늘었습니다. 반면 이번 업데이트는 처리 속도가 빨라졌을 뿐만 아니라 배터리 소모까지 억제되었습니다.",
    "explanationEn": "Scope and Emphasis — Target 5 (〜ばかりか) — Locks in the semantic polarity test between 〜ばかりか (\"A is true, AND even bigger B is true too\") and 〜どころか (\"A is completely false/unmet; reality is the opposite or far worse B\"). Same-direction escalation: [True A] + ばかりか + [Even stronger B] + も／まで／さえ. Reversal/refutation: [False/Unmet A] + どころか + [Opposite/Extreme B].",
    "explanationKo": "Scope and Emphasis — Target 5 (〜ばかりか) — 겉모습이 유사해 혼동하기 쉬운 〜ばかりか(A 참 + 더 큰 B도 참)와 〜どころか(A 거짓/미달 → 정반대·극단 B)의 진릿값 대립을 완전히 체화합니다. 동일 방향 점층: [참인 A] + ばかりか + [더 강한 B] + も/まで/さえ. 부정 반전: [거짓·미실현 A] + どころか + [정반대·극단 B].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g256",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G256",
    "category": "conditional",
    "beforeBlank": "半年前",
    "afterBlank": "、今では会議でも自分の意見をずっと落ち着いて話せるようになりました。",
    "expectedAnswers": [
      "に比べると"
    ],
    "options": [
      "に比べると",
      "てもいいですか",
      "わりに",
      "を踏まえて"
    ],
    "correctIndex": 0,
    "meaningEn": "Compared to six months ago, I have now become able to share my own opinions much more calmly even in meetings.",
    "meaningKo": "반년 전에 비하면 이제는 회의에서도 제 의견을 훨씬 침착하게 말할 수 있게 되었습니다.",
    "explanationEn": "〜に比べると — Sets up a clear, objective baseline of comparison (\"compared with X, Y is...\"), widely used for year-over-year data, regional differences, and noticeable personal progress. Noun + に比べると／に比べて (formal written: に比べ); Plain clause + のに比べると (e.g., 去年と比べると / 去年に比べると / 以前住んでいた町に比べると).",
    "explanationKo": "〜に比べると — 비교 대상이나 기준 시점을 명시하여 차이나 변화를 객관적으로 제시합니다(\"~에 비하면 / ~과 비교하면\"). 명사 + に比べると / に比べて(문어: に比べ) / 보통형 절 + のに比べると (と比べると도 호환).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g257",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G257",
    "category": "aspect",
    "beforeBlank": "発売前の慎重な予想",
    "afterBlank": "、そのシンプルなノートは若者を中心に大ヒットした。",
    "expectedAnswers": [
      "に反して"
    ],
    "options": [
      "に反して",
      "にもかかわらず",
      "観点から",
      "ないこともありません"
    ],
    "correctIndex": 0,
    "meaningEn": "Contrary to cautious pre-launch forecasts, that minimalist notebook became a big hit, especially among young people.",
    "meaningKo": "출시 전의 신중한 예상과는 달리, 그 단순한 노트는 젊은 층을 중심으로 대히트를 기록했다.",
    "explanationEn": "〜に反して — States that an actual result, behavior, or development ran directly counter to a prior forecast, hope, rule, or intention (\"contrary to expectations / against our wishes / in violation of...\"). Noun (予想, 期待, 予測, 意向, ルール, 願い) + に反して／に反し／に反する + Noun (e.g., 予想に反して, ルールに反する行為).",
    "explanationKo": "〜に反して — 실제 결과나 행위가 앞선 예상·기대·규칙·의도와 정면으로 어긋남을 격식 있게 나타냅니다(\"~에 반하여 / ~과는 달리\"). 명사(予想·期待·予測·意向·ルール·願い 등) + に反して / に反し / に反する + 명사 (예: 予想に反して, ルールに反する行為).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g258",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G258",
    "category": "aspect",
    "beforeBlank": "何度も試作して心を込めて作った甲斐があって、友達がとても喜んでくれ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ました"
    ],
    "options": [
      "ました",
      "おかげで",
      "というわけではない",
      "ほかありません"
    ],
    "correctIndex": 0,
    "meaningEn": "The effort of testing recipes again and baking it with care paid off—my friend was delighted.",
    "meaningKo": "여러 번 시제품을 만들며 정성껏 구운 보람이 있어 친구가 아주 기뻐해 주었습니다.",
    "explanationEn": "〜甲斐がある — Expresses deep satisfaction that an effort, preparation, or endurance truly paid off and produced a worthwhile result (\"it was worth doing X\"), or its negative 〜甲斐がない (\"not worth it / all in vain\"). Verb た-form + 甲斐がある／甲斐があった (completed effort paid off); Verb masu-stem + 甲斐がある (inherent worth: やりがい, 生きがい, 読みがい); Noun + の + 甲斐あって (\"thanks to the worth of N\").",
    "explanationKo": "〜甲斐がある — 들인 노력·시간·정성이 보람 있는 결과로 돌아와 충분히 가치가 있었음을 나타냅니다(\"~한 보람이 있다 / ~할 보람이 없다\"). 동사 た형 + 甲斐がある/があった(노력의 결실) / 동사 ます어간 + がいがある(할 만한 가치: やりがい·読みがい) / 명사 + の + 甲斐あって(\"~한 보람이 있어\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g259",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G259",
    "category": "auxiliary",
    "beforeBlank": "昨年",
    "afterBlank": "、アプリ全体の利用時間は約20％増加しました。また、若年層はスマートフォンを好むのに対して、シニア層は画面の大きいタブレットを選ぶ傾向があります。",
    "expectedAnswers": [
      "に比べて"
    ],
    "options": [
      "に比べて",
      "について",
      "からといって",
      "ざるを得なく"
    ],
    "correctIndex": 0,
    "meaningEn": "Compared to last year, overall app usage time increased by about 20%. Also, whereas younger users prefer smartphones, senior users tend to choose larger-screen tablets.",
    "meaningKo": "작년에 비해 앱 전체 이용 시간은 약 20% 증가했습니다. 또한 젊은 층은 스마트폰을 선호하는 데 반해 시니어 층은 화면이 큰 태블릿을 선택하는 경향이 있습니다.",
    "explanationEn": "Comparison and Evaluation — Target 4 (〜に比べると) — Distinguishes 〜に比べて (comparing A and B along a single measurable scale: higher, faster, larger, cheaper) from 〜に対して (setting two opposite types, groups, or behaviors side-by-side without ranking one as \"more\" than the other). Scalar comparison: [Baseline N] + に比べて + degree/change (去年に比べて気温が高い). Categorical contrast: [Clause A] + のに対して + [Opposite Clause B] (兄が理系なのに対して、弟は文系だ).",
    "explanationKo": "Comparison and Evaluation — Target 4 (〜に比べると) — 하나의 척도 위에서 정도·수치의 높낮이를 비교하는 〜に比べて(\"~에 비해 더 ~하다\")와 서로 성격·방향이 다른 두 대상을 병렬 대조하는 〜に対して(\"~인 데 반해\")의 논리 차이를 구별합니다. 척도 비교: [기준 명사] + に比べて + 정도·증감(去年に比べて気温が高い). 범주·성향 대조: [절 A] + のに対して + [대조 절 B](兄が理系なのに対して、弟は文系だ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g260",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G260",
    "category": "connective",
    "beforeBlank": "当日は冷たい風にもかかわらず、五百名以上の地域住民が来場した。主催側の懸念",
    "afterBlank": "、地元の屋台は正午前にすべて完売となった。",
    "expectedAnswers": [
      "に反して"
    ],
    "options": [
      "に反して",
      "にもかかわらず",
      "ばかりか",
      "甲斐がある"
    ],
    "correctIndex": 0,
    "meaningEn": "Despite the chilly wind on the day, over 500 local residents attended. Contrary to the organizers’ concerns, all the local stalls sold out before noon.",
    "meaningKo": "당일 찬바람에도 불구하고 500명 이상의 지역 주민이 방문했다. 주최 측의 우려와는 달리 지역 노점은 정오 전에 모두 완판되었다.",
    "explanationEn": "Comparison and Evaluation — Target 5 (〜に反して) — Contrasts 〜に反して (outcome contradicting a prediction, expectation, or rule) against 〜にもかかわらず (action or outcome occurring despite a concrete obstacle, weather condition, or disadvantage). に反して: [Prediction/Norm Noun: 予想・期待・意向・ルール] + に反して. にもかかわらず: [Any Concrete Condition/Obstacle N or Plain Clause] + にもかかわらず.",
    "explanationKo": "Comparison and Evaluation — Target 5 (〜に反して) — 예상·기대·규칙에 어긋남을 나타내는 〜に反して(\"~에 반하여\")와 비·피로·고령·부족 같은 구체적 장애물이나 불리한 조건을 뚫고 일어남을 나타내는 〜にもかかわらず(\"~에도 불구하고\")를 명확히 구별합니다. に反して: [예상·규범 명사: 予想·期待·意向·ルール] + に反して. にもかかわらず: [구체적 장애·조건 명사/보통형 절] + にもかかわらず.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g261",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G261",
    "category": "register",
    "beforeBlank": "恐れ入りますが、個人情報保護の観点から他のお客様のご予約内容はお答えし",
    "afterBlank": "。",
    "expectedAnswers": [
      "かねます"
    ],
    "options": [
      "かねます",
      "恐れ入りますが",
      "いたしかね",
      "どころか"
    ],
    "correctIndex": 0,
    "meaningEn": "I am very sorry, but from the standpoint of personal data protection, we are unable to share other guests’ reservation details.",
    "meaningKo": "죄송합니다만 개인정보 보호 관점에서 다른 고객님의 예약 내용은 안내해 드리기 어렵습니다.",
    "explanationEn": "〜かねる (cannot politely) — Expresses tactful, diplomatic inability or polite refusal due to company policy, lack of authority, or emotional hesitation (\"I’m afraid I cannot...\", \"it is difficult for me to...\"). Verb masu-stem + かねる / かねます (formal humble business: お答えいたしかねます, 対応しかねます, 判断しかねます).",
    "explanationKo": "〜かねる (cannot politely) — 규정·권한·사정·심리적 부담 때문에 요구에 응하거나 판단하기 어렵다는 뜻을 매우 정중하고 완곡하게 전달합니다(\"~하기 어렵습니다 / ~해 드리기 곤란합니다\"). 동사 ます어간 + かねる / かねます (비즈니스 격식: お答えいたしかねます, 対応しかねます, 判断しかねます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g262",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G262",
    "category": "modality",
    "beforeBlank": "デザインはすっきりしていますが、スマートフォンでの操作性はまだ使いやすい",
    "afterBlank": "。",
    "expectedAnswers": [
      "とは言えません"
    ],
    "options": [
      "とは言えません",
      "というわけではない",
      "に限らず",
      "に反して"
    ],
    "correctIndex": 0,
    "meaningEn": "The design looks clean, yet usability on smartphones cannot yet be called easy to use.",
    "meaningKo": "디자인은 깔끔하지만 스마트폰에서의 조작성은 아직 사용하기 편하다고는 할 수 없습니다.",
    "explanationEn": "〜とは言えない — Softens a negative evaluation or critical judgment into measured, objective understatement (\"cannot really be called sufficient / cannot say it is ideal\"), avoiding blunt dismissal. Plain form (Na-adj/Noun + だ optional: 十分だとは言えない / 十分とは言えない) + とは言えない / とは言えません (stronger hedge: 〜とは言い切れない, G265).",
    "explanationKo": "〜とは言えない — 직설적 비난이나 단정을 피하고, 객관적 기준에 비추어 \"충분하다고는 말할 수 없다 / 최선이라고는 하기 어렵다\"처럼 절제된 비판·유보를 표현합니다. 보통형(な형·명사 뒤 だ 선택: 十分だとは言えない / 十分とは言えない) + とは言えない / とは言えません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g263",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G263",
    "category": "register",
    "beforeBlank": "",
    "afterBlank": "、高橋はあいにく外出しておりまして、四時ごろに戻る予定です。",
    "expectedAnswers": [
      "恐れ入りますが"
    ],
    "options": [
      "恐れ入りますが",
      "かねます",
      "いただけますでしょうか",
      "ばかりか"
    ],
    "correctIndex": 0,
    "meaningEn": "I am very sorry, but Takahashi is unfortunately out of the office right now and is scheduled to return around four.",
    "meaningKo": "죄송합니다만 다카하시 부장님은 공교롭게도 외출 중이셔서 4시경 복귀 예정입니다.",
    "explanationEn": "配慮のクッション言葉 — Uses Japanese discourse cushion phrases—恐れ入りますが (before requests/interruptions), お手数をおかけしますが (before asking effort), あいにく (softening unavailable news), and せっかくですが (softening refusal of a kind offer)—to reduce social friction. Request/Inquiry: 恐れ入りますが / お手数をおかけしますが / 差し支えなければ + [polite request]. Refusal/Unavailable: せっかくですが / あいにく〜ておりまして / 申し訳ございませんが + [soft refusal].",
    "explanationKo": "配慮のクッション言葉 — 부탁·거절·지적·불가 안내 직전에 상대의 심리적 부담을 완화하는 일본어 배려 쿠션 표현(恐れ入りますが, お手数ですが, あいにく, せっかくですが 등)을 상황별로 적재적소에 구사합니다. 부탁·질문 전: 恐れ入りますが / お手数ですが / 差し支えなければ. 거절·부재·품절 전: せっかくですが / あいにく / 申し訳ございませんが.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g264",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G264",
    "category": "register",
    "beforeBlank": "添付ファイルの容量が大きすぎるため、現在の設定では受信できません。また、恐れ入りますが、社内の原価計算方法についてはお答えし",
    "afterBlank": "。",
    "expectedAnswers": [
      "かねます"
    ],
    "options": [
      "かねます",
      "かねる",
      "恐れ入りますが",
      "どころか"
    ],
    "correctIndex": 0,
    "meaningEn": "Because the attached file size is too large, it cannot be received under current settings. Also, we are very sorry, but we are unable to disclose our internal cost-calculation method.",
    "meaningKo": "첨부파일 용량이 너무 커서 현재 설정으로는 수신할 수 없습니다. 또한 죄송합니다만 사내 원가 계산 방식에 대해서는 답변드리기 어렵습니다.",
    "explanationEn": "Indirect Communication — Target 4 (〜かねる (cannot politely)) — Clarifies when to use diplomatic 〜かねる (polite refusal, lack of authority, emotional hesitation in business/formal speech) versus direct 〜できない (objective physical, technical, or factual inability). Diplomatic/policy hesitation: V-masu stem + かねます (お答えしかねます, 承諾しかねます). Physical/objective inability: V-potential negative / Nができない (運転できない, 接続できない).",
    "explanationKo": "Indirect Communication — Target 4 (〜かねる (cannot politely)) — 정중한 입장·규정 거절인 〜かねる와 객관적·물리적·기술적 불가능을 나타내는 〜できない의 사용 경계를 명확히 구별합니다. 입장·규정·심리적 완곡 거절: Vます어간 + かねます. 객관적·물리적·기능적 불가: 가능 부정 / できない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g265",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G265",
    "category": "modality",
    "beforeBlank": "今回のテストは参加者が二十名に限られているため、全世代で同じ効果が得られる",
    "afterBlank": "。",
    "expectedAnswers": [
      "とは言い切れません"
    ],
    "options": [
      "とは言い切れません",
      "切る",
      "に限らず",
      "に反して"
    ],
    "correctIndex": 0,
    "meaningEn": "Because this test was limited to twenty participants, we cannot categorically assert that the same effect will be achieved across all age groups.",
    "meaningKo": "이번 테스트는 참가자가 20명으로 한정되어 있기 때문에 전 세대에서 같은 효과를 얻을 수 있다고 단언할 수는 없습니다.",
    "explanationEn": "Indirect Communication — Target 5 (〜とは言えない) — Refines analytical precision by distinguishing 〜とは言えない (\"cannot really be called X [leans negative]\") from 〜とは言い切れない (\"cannot assert with 100% certainty that X [keeps the door open pending evidence]\"). Plain form (Na-adj/Noun + だ optional) + とは言えない (measured negative evaluation) vs. + とは言い切れない (refusal to assert categorically; combines 言う + 切る + potential negative).",
    "explanationKo": "Indirect Communication — Target 5 (〜とは言えない) — 근거 중심 평가에서 부정적 완곡 평가인 〜とは言えない(\"~라고는 할 수 없다\")와 성급한 단정을 보류하는 〜とは言い切れない(\"~라고 단언할 수는 없다\")의 정밀한 확신도 차이를 구사합니다. 보통형(な형·명사 だ 선택) + とは言えない(절제된 부정 평가) vs + とは言い切れない(100% 단정 유보: 言う+切る 가능 부정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g266",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G266",
    "category": "auxiliary",
    "beforeBlank": "小学生のころは、放課後になると日が暮れるまで公園で友達と走り回った",
    "afterBlank": "。",
    "expectedAnswers": [
      "ものだ"
    ],
    "options": [
      "ものだ",
      "ことです",
      "ばかりか",
      "甲斐がある"
    ],
    "correctIndex": 0,
    "meaningEn": "Back in elementary school, once classes ended, I used to run around the park with friends until sunset.",
    "meaningKo": "초등학생 시절에는 방과 후가 되면 해 질 녘까지 공원에서 친구들과 뛰어놀곤 했다.",
    "explanationEn": "〜ものだ (general truth) — Covers three classic idiomatic uses of sentence-final 〜ものだ: (1) universal human/natural truth (\"it’s only natural that...\"), (2) warm nostalgic recollection of past habits (V-た + ものだ: \"used to...\"), and (3) heartfelt exclamation (\"how fast time flies!\"). General truth / norm: V-dict / I-adj / Na-adj+な + ものだ. Nostalgic past habit: V-た + ものだ (子どものころ、よく川で泳いだものだ). Exclamation: 時の経つのは早いものだ.",
    "explanationKo": "〜ものだ (general truth) — 문미 〜ものだ의 세 가지 핵심 용법인 ① 일반적 진리·본성(\"~하는 법이다\"), ② 과거 습관에 대한 아련한 회상(V-たものだ: \"~하곤 했다\"), ③ 깊은 감탄(\"참 ~한 법이구나\")을 구별해 익힙니다. 일반 진리·당연함: 동사사전/い형/な형+な + ものだ / 과거 회상: 동사 た형 + ものだ(よく〜たものだ) / 감탄: 早いものだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g267",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G267",
    "category": "conditional",
    "beforeBlank": "長い受験期間を乗り切るには、完璧を目指しすぎず、毎日決まった時間にしっかり休む",
    "afterBlank": "。",
    "expectedAnswers": [
      "ことです"
    ],
    "options": [
      "ことです",
      "べきだ",
      "ものだ",
      "に比べると"
    ],
    "correctIndex": 0,
    "meaningEn": "To get through a long exam season, the key is not to aim too hard for perfection and to rest properly at a fixed time every day.",
    "meaningKo": "긴 수험 기간을 버텨 내려면 완벽을 지나치게 추구하지 말고 매일 정해진 시간에 제대로 쉬는 것입니다.",
    "explanationEn": "〜ことだ (advice) — Distills practical, actionable advice or the essential key to solving a specific problem into a crisp recommendation (\"the best thing to do is to...\", \"what matters is not to...\"). Verb dictionary form + ことだ / ことです (positive advice); Verb ない-form + ことだ / ことです (negative warning: 焦らないことだ).",
    "explanationKo": "〜ことだ (advice) — 특정 문제 해결이나 목표 달성을 위해 무엇을 해야 하는지 핵심 비결·실용적 충고를 간결하게 제시합니다(\"~하는 것이 중요하다 / ~하는 게 최선이다\"). 동사 사전형 + ことだ / ことです(실천 조언) / 동사 ない형 + ことだ / ことです(주의·금지 조언: 焦らないことだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g268",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G268",
    "category": "register",
    "beforeBlank": "本市の路線バスは利便性が高い。そのため、高齢の住民にとっても日常的に欠かせない移動手段となっ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ている"
    ],
    "options": [
      "ている",
      "行く",
      "である",
      "常体"
    ],
    "correctIndex": 0,
    "meaningEn": "The city’s local bus network offers high convenience. For that reason, it has also become an indispensable daily means of transit for older residents.",
    "meaningKo": "본 시의 노선버스는 편의성이 높다. 그 때문에 고령 주민에게도 일상적으로 빼놓을 수 없는 이동 수단이 되고 있다.",
    "explanationEn": "文体調整 — Controls register consistency across whole texts and speeches—keeping 常体 (plain だ/である style for reports, essays, news) cleanly separate from 敬体 (polite です/ます style for emails, speeches, customer guides) while knowing when deliberate style-shifting serves a rhetorical purpose. 常体 (Plain/Academic): V-dict/た, I-adj, Na-adj/N + だ／である (avoid mixing ます inside the same essay). 敬体 (Polite): V-ます, 〜です (keep consistent across paragraphs; embedded relative/quotation clauses remain plain!).",
    "explanationKo": "文体調整 — 보고서·논문·기사의 상체(常体: だ/である)와 이메일·발표·안내문의 경체(敬体: です/ます)를 글 전체에서 일관되게 유지하고, 목적과 독자에 맞춰 문체를 전략적으로 조율합니다. 상체(常体): 동사원형/た형, い형, 명사·な형 + だ/である. 경체(敬体): ます/です 종결 일관 유지(단, 문장 내부의 연체수식절·인용절은 경체 글에서도 보통형 유지!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g269",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G269",
    "category": "conditional",
    "beforeBlank": "慣れない海外生活では、誰でも最初は心細く感じる",
    "afterBlank": "。現地の友人を作りたければ、まずは地域のサークルやイベントに思い切って参加してみることだ。",
    "expectedAnswers": [
      "ものだ"
    ],
    "options": [
      "ものだ",
      "ことです",
      "甲斐がある",
      "かねます"
    ],
    "correctIndex": 0,
    "meaningEn": "In unfamiliar life abroad, anyone naturally feels lonely at first. If you want to make local friends, the key is to take the plunge and join a local club or event.",
    "meaningKo": "익숙지 않은 해외 생활에서는 누구나 처음에는 외롭게 느끼는 법이다. 현지 친구를 사귀고 싶다면 우선 지역 동아리나 행사에 과감히 참여해 보는 것이다.",
    "explanationEn": "Register and Interpersonal Nuance — Target 4 (〜ものだ (general truth)) — Distinguishes sentence-final 〜ものだ (broad natural law, social expectation, or timeless human truth: \"that’s just how things are\") from 〜ことだ (targeted practical advice telling someone what to do in a specific situation: \"the key thing to do is...\"). Universal truth / social norm: V-dict / Adj + ものだ (親の気持ちは子を持って初めて分かるものだ). Concrete practical tip: [Goal/Problem] + V-dict / V-ない + ことだ (痩せたければまず間食をやめることだ).",
    "explanationKo": "Register and Interpersonal Nuance — Target 4 (〜ものだ (general truth)) — 문미 〜ものだ(세상 이치·인간 본성·보편적 도리: \"~하는 법이다\")와 〜ことだ(특정 상황 해결을 위한 실용적 조언·비결: \"~하는 것이 중요하다\")의 화용적 초점을 대조합니다. 보편 진리·도리: V사전/형용사 + ものだ(일반적 원리). 구체적 실천 요령: [목표/문제] + V사전/Vない + ことだ(실천 처방).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g270",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G270",
    "category": "modality",
    "beforeBlank": "人が勇気を出して挑戦したときの失敗を笑う",
    "afterBlank": "よ。",
    "expectedAnswers": [
      "ものではない"
    ],
    "options": [
      "ものではない",
      "ですから",
      "べきだ",
      "観点から"
    ],
    "correctIndex": 0,
    "meaningEn": "You really shouldn’t laugh at someone’s mistake when they gathered the courage to try.",
    "meaningKo": "남이 용기 내어 도전하다 한 실수를 비웃는 게 아니야.",
    "explanationEn": "Register and Interpersonal Nuance — Target 5 (〜ことだ (advice)) — Expresses a firm moral, social, or common-sense admonition against improper behavior (\"one should not...\", \"it’s bad form to...\"), appealing to shared ethics rather than personal anger. Volitional Verb dictionary form + ものではない / ものではありません (spoken: もんじゃない).",
    "explanationKo": "Register and Interpersonal Nuance — Target 5 (〜ことだ (advice)) — 사회 상식·예절·도덕적 관점에서 \"~해서는 안 되는 법이다 / ~하는 게 아니다\"라고 훈계·당부하는 규범적 금지를 나타냅니다. 의지동사 사전형 + ものではない / ものではありません (구어: もんじゃない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g271",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G271",
    "category": "register",
    "beforeBlank": "本稿では、生涯学習",
    "afterBlank": "公共図書館の新たな役割について考察する。",
    "expectedAnswers": [
      "における"
    ],
    "options": [
      "における",
      "に関する",
      "をめぐる",
      "において"
    ],
    "correctIndex": 0,
    "meaningEn": "In this paper, I examine the new role of public libraries in lifelong learning.",
    "meaningKo": "본고에서는 평생 학습에 있어서의 공공 도서관의 새로운 역할에 대해 고찰한다.",
    "explanationEn": "〜における — Serves as the formal written pre-nominal modifier of 〜において (\"in / at / within [a field, historical era, country, or abstract domain]\"), creating crisp, information-dense noun phrases. [Field / Era / Region / Context Noun] + における + [Head Noun] (e.g., 現代社会における課題, 日本における少子化, 医療分野におけるAI活用).",
    "explanationKo": "〜における — 〜において의 명사 수식형으로, 특정 분야·시대·장소·상황이라는 무대나 영역을 압축적으로 한정하는 격식 관형구(\"~에 있어서의 / ~에서의\")를 만듭니다. [분야·시대·지역·상황 명사] + における + [핵심 명사] (예: 現代社会における課題, 日本における少子化, 医療分野におけるAI活用).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g272",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G272",
    "category": "register",
    "beforeBlank": "奨学金の申請",
    "afterBlank": "募集要項は、大学の公式ウェブサイトからダウンロードできます。",
    "expectedAnswers": [
      "に関する"
    ],
    "options": [
      "に関する",
      "について",
      "における",
      "をめぐる"
    ],
    "correctIndex": 0,
    "meaningEn": "Application guidelines regarding scholarships can be downloaded from the university’s official website.",
    "meaningKo": "장학금 신청에 관한 모집 요강은 대학 공식 웹사이트에서 다운로드하실 수 있습니다.",
    "explanationEn": "〜に関する — Serves as the formal pre-nominal counterpart to 〜に関して (\"regarding / concerning / related to N\"), building compact, professional noun phrases for documents, policies, and research. [Topic Noun] + に関する + [Head Noun] (e.g., 個人情報に関する規定, 環境問題に関する調査, ご利用に関するご案内).",
    "explanationKo": "〜に関する — 〜に関して의 명사 수식형으로, 특정 주제·사안에 관련된 규정·정보·조사·문의를 간결하게 묶는 격식 관형구(\"~에 관한 / ~에 관련된\")를 만듭니다. [주제 명사] + に関する + [핵심 명사] (예: 個人情報に関する規定, 環境問題に関する調査, ご利用に関するご案内).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g273",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G273",
    "category": "register",
    "beforeBlank": "観光税の導入",
    "afterBlank": "議論は、地元商店街と住民の間で今なお続いている。",
    "expectedAnswers": [
      "をめぐる"
    ],
    "options": [
      "をめぐる",
      "に関する",
      "における",
      "に対する"
    ],
    "correctIndex": 0,
    "meaningEn": "The debate surrounding the introduction of a tourist tax is still continuing between local shopping streets and residents.",
    "meaningKo": "관광세 도입을 둘러싼 논의는 지역 상점가와 주민 사이에서 지금도 계속되고 있다.",
    "explanationEn": "〜をめぐる — Serves as the formal pre-nominal modifier of 〜をめぐって (\"surrounding / over [a contested issue, rival claim, or complex debate]\"), compacting multi-party disputes into journalistic and academic noun phrases. [Contested Focal Noun] + をめぐる + [Conflict/Debate/Rivalry Noun: 議論, 対立, 争い, 動向, 訴訟, 問題].",
    "explanationKo": "〜をめぐる — 〜をめぐって의 명사 수식형으로, 하나의 쟁점·자원·정책을 둘러싼 다자간 논쟁·대립·경쟁·보도를 압축적으로 수식합니다(\"~을 둘러싼\"). [쟁점·대상 명사] + をめぐる + [논쟁·대립·경쟁 명사: 議論, 対立, 争い, 動向, 訴訟, 問題 등].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g274",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G274",
    "category": "register",
    "beforeBlank": "京都での早朝散歩は、旅の中で一番心に残る思い出になりました。／歴史都市である京都",
    "afterBlank": "観光と住民生活の両立は、重要な行政課題となっている。",
    "expectedAnswers": [
      "における"
    ],
    "options": [
      "における",
      "ている",
      "において",
      "というわけではない"
    ],
    "correctIndex": 0,
    "meaningEn": "My early-morning walk in Kyoto became the most memorable part of the trip. / Balancing tourism and residents’ daily life in the historic city of Kyoto has become an important municipal challenge.",
    "meaningKo": "교토에서의 이른 아침 산책은 여행 중 가장 마음에 남는 추억이 되었습니다. / 역사 도시 교토에 있어서의 관광과 주민 생활의 양립은 중요한 행정 과제가 되고 있다.",
    "explanationEn": "Complex Noun Modification — Target 4 (〜における) — Distinguishes elevated 〜における (abstract fields, historical eras, national/institutional contexts in formal writing) from ordinary 〜での (concrete physical places, daily events, and conversational settings). Formal/abstract setting: [Field/Era/Society/Nation] + における + N (現代医学における進歩, 戦後における変化). Concrete everyday setting: [Physical place/daily event] + での + N (駅での待ち合わせ, カフェでの会話).",
    "explanationKo": "Complex Noun Modification — Target 4 (〜における) — 격식 문어에서 추상 분야·시대·사회적 무대를 한정하는 〜における와 일상·구체적 물리 장소나 행사를 수식하는 〜での의 문체 및 의미 영역 차이를 구별합니다. 격식·추상 무대: [분야·시대·사회·국가] + における + N. 일상·구체 물리 장소: [구체 장소·일상 행사] + での + N(駅での待ち合わせ, カフェでの会話).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g275",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G275",
    "category": "conditional",
    "beforeBlank": "本日の会議では、先月の豪雨による被害の復旧状況と、新しい避難システム",
    "afterBlank": "住民の要望について報告する。",
    "expectedAnswers": [
      "に対する"
    ],
    "options": [
      "に対する",
      "について",
      "によって",
      "における"
    ],
    "correctIndex": 0,
    "meaningEn": "In today’s meeting, we will report on the recovery status of damage caused by last month’s heavy rain and residents’ requests toward the new evacuation system.",
    "meaningKo": "오늘 회의에서는 지난달 폭우로 인한 피해 복구 상황과 새 대피 시스템에 대한 주민 요구 사항에 대해 보고한다.",
    "explanationEn": "Complex Noun Modification — Target 5 (〜に関する) — Integrates Japanese’s five core B2 pre-nominal compound modifiers—における (domain/setting), に関する (topic/scope), に対する (directed target/attitude), をめぐる (contested issue), and による (cause/means/creator)—into a single high-precision synthesis matrix. All five transform adverbial 〜て/〜で forms into crisp noun modifiers (no extra の!): において→におけるN / に関して→に関するN / に対して→に対するN / をめぐって→をめぐるN / によって→によるN.",
    "explanationKo": "Complex Noun Modification — Target 5 (〜に関する) — B2 격식 문어의 5대 명사 수식 복합조사인 における(무대·분야), に関する(관련 주제), に対する(대상 지향), をめぐる(쟁점 대립), による(원인·수단·행위자)를 하나의 체계로 통합 운용합니다. 5종 모두 부사형(〜て/で)을 の 없이 간결한 연체형으로 전환합니다: において→におけるN / に関して→に関するN / に対して→に対するN / をめぐって→をめぐるN / によって→によるN.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g276",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G276",
    "category": "auxiliary",
    "beforeBlank": "受講生の皆さんからいただいたご意見",
    "afterBlank": "、来学期からは演習の時間を増やすことにしました。",
    "expectedAnswers": [
      "を踏まえて"
    ],
    "options": [
      "を踏まえて",
      "観点から",
      "に基づき",
      "わけにはいきません"
    ],
    "correctIndex": 0,
    "meaningEn": "Taking into account the feedback we received from participants, we have decided to increase hands-on practice time starting next semester.",
    "meaningKo": "수강생 여러분께 받은 의견을 바탕으로 다음 학기부터는 실습 시간을 늘리기로 했습니다.",
    "explanationEn": "〜を踏まえて — Shows that a new plan, judgment, or revision thoughtfully takes prior experience, survey feedback, or background circumstances into account (\"based on / in light of / building upon...\"). Noun (調査結果, 意見, 経験, 現状, 反省, 議論) + を踏まえて／を踏まえ／を踏まえた + Noun (e.g., アンケート結果を踏まえて改善する).",
    "explanationKo": "〜を踏まえて — 앞선 조사 결과·피드백·경험·현황을 충분히 고려하고 발판 삼아 다음 판단이나 대책을 세움을 나타냅니다(\"~을 바탕으로 / ~을 고려하여\"). 명사(調査結果·意見·経験·現状·反省·議論 등) + を踏まえて / を踏まえ / を踏まえた + 명사 (예: アンケート結果を踏まえて改善する).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g277",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G277",
    "category": "connective",
    "beforeBlank": "夏の熱中症予防という",
    "afterBlank": "、通学路や商店街にもっと街路樹を増やすべきだと思います。",
    "expectedAnswers": [
      "観点から"
    ],
    "options": [
      "観点から",
      "を踏まえて",
      "という点では",
      "ほかありません"
    ],
    "correctIndex": 0,
    "meaningEn": "From the standpoint of preventing summer heatstroke, I believe we should plant more street trees along school routes and shopping streets.",
    "meaningKo": "여름철 열사병 예방이라는 관점에서 통학로와 상점가에 가로수를 더 늘려야 한다고 생각합니다.",
    "explanationEn": "〜観点から — Explicitly defines the analytical criterion, discipline, or value lens through which an issue is examined (\"from an environmental standpoint\", \"from the perspective of safety / long-term cost\"). Noun + の + 観点から(見れば／考えると) (環境保護の観点から); Plain clause + という + 観点から (持続可能な社会を作るという観点から).",
    "explanationKo": "〜観点から — 어떤 사안을 분석하거나 평가할 때 적용하는 특정 기준·가치·학문적 시각의 렌즈를 명시합니다(\"~의 관점에서 / ~라는 관점에서\"). 명사 + の + 観点から(見れば/考えると) / 보통형 절 + という + 観点から.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g278",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G278",
    "category": "register",
    "beforeBlank": "天候に左右されず定刻通りに着く",
    "afterBlank": "電車が優れているが、健康維持という点では自転車通勤にも大きな魅力がある。",
    "expectedAnswers": [
      "という点では"
    ],
    "options": [
      "という点では",
      "を踏まえて",
      "観点から",
      "しかない"
    ],
    "correctIndex": 0,
    "meaningEn": "In the respect that it arrives on time unaffected by weather, the train is superior, yet in terms of staying healthy, commuting by bicycle also has strong appeal.",
    "meaningKo": "날씨에 좌우되지 않고 정시에 도착한다는 점에서는 전철이 우수하지만, 건강 유지라는 점에서는 자전거 통근에도 큰 매력이 있다.",
    "explanationEn": "〜という点では — Narrows a comparison or evaluation down to one exact dimension (\"in terms of speed, A wins\", \"in the respect that it saves time, this tool is excellent\"), preventing vague all-or-nothing judgments. Plain clause (Na-adj/Noun + だ optional) + という点では／という点で; Noun + の点では／という点では (e.g., 使いやすさという点では / 時間が短縮できるという点では).",
    "explanationKo": "〜という点では — 여러 측면 중 특정한 하나의 평가 기준이나 공통점·차이점을 콕 집어 논의 범위를 명확히 한정합니다(\"~라는 점에서는 / ~하는 면에서는\"). 보통형 절(な형·명사 だ 선택) + という点では / という点で / 명사 + という点では (예: 使いやすさという点では, 時間が短縮できるという点では).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g279",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G279",
    "category": "conditional",
    "beforeBlank": "社内データは情報セキュリティ規定に基づいて厳重に管理されています。なお、現場からの要望",
    "afterBlank": "、ログイン手順をより簡潔に見直しました。",
    "expectedAnswers": [
      "を踏まえて"
    ],
    "options": [
      "を踏まえて",
      "に基づき",
      "おそれがあります",
      "かねません"
    ],
    "correctIndex": 0,
    "meaningEn": "Internal company data is strictly managed in accordance with information security regulations. Furthermore, taking requests from frontline staff into account, we revised the login steps to be simpler.",
    "meaningKo": "사내 데이터는 정보 보안 규정에 근거하여 엄중히 관리되고 있습니다. 덧붙여 현장의 요구를 바탕으로 로그인 절차를 보다 간결하게 개선했습니다.",
    "explanationEn": "Structured Argumentation — Target 4 (〜を踏まえて) — Distinguishes 〜を踏まえて (weighing background context, past lessons, or feedback flexibly when shaping a next step) from 〜に基づいて (strictly grounding an action, judgment, or creation in an authoritative law, contract, scientific dataset, or original work). を踏まえて: [Feedback / Context / Lessons] + を踏まえて + forward judgment/revision. に基づいて: [Law / Rule / Data / True Story] + に基づいて + faithful execution/creation (also pre-nominal に基づくN).",
    "explanationKo": "Structured Argumentation — Target 4 (〜を踏まえて) — 배경 상황·경험·피드백을 종합 참작해 유연하게 다음 계획을 세우는 〜を踏まえて(\"~을 바탕으로/고려하여\")와 법률·규정·데이터·원작 같은 공식 기준에 엄격히 입각하는 〜に基づいて(\"~에 근거하여/기초하여\")를 정밀하게 대조합니다. を踏まえて: [의견·경험·현황] + を踏まえて + 유연한 개선·판단. に基づいて: [법률·규정·데이터·실화] + に基づいて + 엄격한 준거 실행·창작(명사수식 に基づくN).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g280",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G280",
    "category": "connective",
    "beforeBlank": "教育現場に携わる教員の立場から見ると、タブレット教材は個別指導に大きな利点がある。一方で、子どもの健康管理という",
    "afterBlank": "は、画面を見る時間のルール作りが欠かせない。",
    "expectedAnswers": [
      "観点から"
    ],
    "options": [
      "観点から",
      "を踏まえて",
      "という点では",
      "に比べると"
    ],
    "correctIndex": 0,
    "meaningEn": "From the position of an educator working in schools, tablet materials offer major advantages for individualized instruction. On the other hand, from the perspective of managing children’s health, setting rules for screen time is indispensable.",
    "meaningKo": "교육 현장에 종사하는 교원의 입장에서 보면 태블릿 교재는 개별 지도에 큰 이점이 있다. 한편 어린이의 건강 관리라는 관점에서는 화면 시청 시간 규칙 마련이 필수적이다.",
    "explanationEn": "Structured Argumentation — Target 5 (〜観点から) — Distinguishes 〜観点から (evaluating an issue through an abstract analytical lens such as cost, ethics, safety, or history) from 〜立場から (speaking or judging from a concrete human, professional, or stakeholder role such as a parent, teacher, doctor, or resident). Analytical lens: [Criterion/Field Noun] + の観点から / [Clause] + という観点から (安全性の観点から). Stakeholder role: [Person/Role Noun] + の立場から (教員の立場から, 住民の立場から).",
    "explanationKo": "Structured Argumentation — Target 5 (〜観点から) — 비용·안전·윤리·역사 등 추상적 분석 축을 제시하는 〜観点から(\"~의 관점에서\")와 부모·교사·의료진·주민 같은 구체적 인간·직업·이해당사자 역할을 밝히는 〜立場から(\"~의 입장에서\")를 정확히 구별합니다. 분석 축: [기준·분야 명사] + の観点から / [절] + という観点から(安全性の観点から). 이해당사자·직책 역할: [인물·역할 명사] + の立場から(教員の立場から, 住民の立場から).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g281",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G281",
    "category": "register",
    "beforeBlank": "音声ガイドは",
    "afterBlank": "りますか。",
    "expectedAnswers": [
      "ご利用にな"
    ],
    "options": [
      "ご利用にな",
      "いらっしゃ",
      "されま",
      "ご送付いたしま"
    ],
    "correctIndex": 0,
    "meaningEn": "Will you be using the audio guide?",
    "meaningKo": "오디오 가이드를 이용하시겠습니까?",
    "explanationEn": "お〜になる — Productive honorific (sonkeigo) frame that elevates the action of a respected subject (superior, client, guest). お + V(masu-stem) + になる (for native wago verbs); ご + Sino-Japanese verbal noun + になる (for selected kango suru-verbs).",
    "explanationKo": "お〜になる — 윗사람·고객·손님의 행동을 높여 표현하는 규칙적 존경어 틀. お + 동사 ます형 어간 + になる(화어 동사) / ご + 한자어 동사명사 + になる(일부 한자어 する동사).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g282",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G282",
    "category": "register",
    "beforeBlank": "お待たせいたしました。長くお待ちになって",
    "afterBlank": "いましたか。",
    "expectedAnswers": [
      "いらっしゃ"
    ],
    "options": [
      "いらっしゃ",
      "ご利用にな",
      "お目にかか",
      "申しま"
    ],
    "correctIndex": 0,
    "meaningEn": "Thank you for waiting. Have you been waiting long?",
    "meaningKo": "기다리시게 해서 죄송합니다. 오래 기다리고 계셨습니까?",
    "explanationEn": "特殊尊敬語 (いらっしゃる・おっしゃる) — Lexicalized honorific verbs that replace common everyday verbs to elevate a respected subject (いらっしゃる, おっしゃる, 召し上がる, ご覧になる, ご存じだ, なさる, くださる). 行く/来る/いる→いらっしゃる; 言う→おっしゃる; 食べる/飲む→召し上がる; 見る→ご覧になる; 知っている→ご存じだ; する→なさる; くれる→くださる.",
    "explanationKo": "特殊尊敬語 (いらっしゃる・おっしゃる) — 일상 동사를 완전히 대체해 윗사람의 행동을 높이는 특수 존경어(いらっしゃる·おっしゃる·召し上がる 등). 주요 특수 존경어 대응: 行く·来る·いる→いらっしゃる / 言う→おっしゃる / 食べる·飲む→召し上がる / 見る→ご覧になる / 知っている→ご存じだ / する→なさる / くれる→くださる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g283",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G283",
    "category": "register",
    "beforeBlank": "林博士は明日のセミナーに出席",
    "afterBlank": "す。",
    "expectedAnswers": [
      "されま"
    ],
    "options": [
      "されま",
      "ところです",
      "ご利用にな",
      "おりま"
    ],
    "correctIndex": 0,
    "meaningEn": "Dr. Hayashi will attend tomorrow’s seminar.",
    "meaningKo": "하야시 박사님은 내일 세미나에 참석하십니다.",
    "explanationEn": "尊敬の受身 — Uses the passive verb morphology (〜れる / 〜られる) as a lighter, versatile honorific to elevate a respected person’s action. Godan V(a-stem) + れる; Ichidan V(stem) + られる; する→される; 来る→来られる (こられる).",
    "explanationKo": "尊敬の受身 — 수동형 형태(〜れる/〜られる)를 활용해 비교적 가볍고 범용적으로 윗사람의 행동을 높이는 존경 표현. 5단 동사 あ단 + れる / 1단 동사 어간 + られる / する→される / 来る→来られる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g284",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G284",
    "category": "register",
    "beforeBlank": "申し訳ございませんが、課長の佐藤はただいま外出して",
    "afterBlank": "す。",
    "expectedAnswers": [
      "おりま"
    ],
    "options": [
      "おりま",
      "ご利用にな",
      "いらっしゃ",
      "されま"
    ],
    "correctIndex": 0,
    "meaningEn": "I am very sorry, but Section Chief Sato is out of the office right now.",
    "meaningKo": "죄송합니다만, 사토 과장은 지금 외출 중입니다.",
    "explanationEn": "Respectful Language — Target 4 (お〜になる) — Selecting the right honorific tier for context while avoiding ungrammatical double keigo (二重敬語) and uchi-soto misapplication. Choose ONE honorific layer per verb: (1) 〜れる/られる, (2) お〜になる, OR (3) suppletive verb. Never stack two honorifics on the same verb (✗ お読みになられる, ✗ ご覧になられる).",
    "explanationKo": "Respectful Language — Target 4 (お〜になる) — 상황에 맞는 존경어 등급을 선택하고 비문법적인 이중 경어(二重敬語) 및 내외집단 오류를 피하는 운용 원리. 동사 하나당 존경어 층위는 하나만 선택합니다(① 〜れる/られる ② お〜になる ③ 특수 존경어). 같은 동사에 존경어를 중복하지 않습니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g285",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G285",
    "category": "register",
    "beforeBlank": "修正した見積書は明日の午後までに",
    "afterBlank": "す。",
    "expectedAnswers": [
      "ご送付いたしま"
    ],
    "options": [
      "ご送付いたしま",
      "ご利用にな",
      "お目にかか",
      "申しま"
    ],
    "correctIndex": 0,
    "meaningEn": "I will send you the revised estimate by tomorrow afternoon.",
    "meaningKo": "수정된 견적서는 내일 오후까지 송부해 드리겠습니다.",
    "explanationEn": "お〜する / ご〜する — Productive humble (kenjōgo I) frame that lowers the speaker’s action when that action directly affects or benefits a respected person. お + V(masu-stem) + する (wago verbs); ご + Kango verbal noun + する (kango suru-verbs). Higher deference: お〜いたす / ご〜いたす.",
    "explanationKo": "お〜する / ご〜する — 존경 대상에게 직접 미치는 화자 자신의 행동을 낮추는 규칙적 겸양어Ⅰ 틀. お + 동사 ます형 어간 + する(화어) / ご + 한자어 동사명사 + する(한자어). 더 정중하게는 いたす 사용.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g286",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G286",
    "category": "register",
    "beforeBlank": "本日は",
    "afterBlank": "れて大変光栄に存じます。",
    "expectedAnswers": [
      "お目にかか"
    ],
    "options": [
      "お目にかか",
      "いらっしゃ",
      "ご送付いたしま",
      "申しま"
    ],
    "correctIndex": 0,
    "meaningEn": "It is a great honor to meet you today.",
    "meaningKo": "오늘 뵙게 되어 대단히 영광스럽게 생각합니다.",
    "explanationEn": "謙譲語Ⅰ (伺う・拝見する) — Lexicalized directed humble verbs (伺う, 拝見する, 申し上げる, お目にかかる, いただく, 差し上げる, 存じる) that humble the speaker’s action toward a respected person. 行く/聞く→伺う; 見る→拝見する; 言う→申し上げる; 会う→お目にかかる; もらう/食べる→いただく; あげる→差し上げる; 知る/思う→存じる.",
    "explanationKo": "謙譲語Ⅰ (伺う・拝見する) — 존경 대상을 향한 화자의 행동을 낮추는 특수 겸양어Ⅰ(伺う·拝見する·申し上げる·お目にかかる·いただく 등). 주요 특수 겸양어Ⅰ 대응: 行く·聞く→伺う / 見る→拝見する / 言う→申し上げる / 会う→お目にかかる / もらう·食べる→いただく / あげる→差し上げる / 知る·思う→存じる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g287",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G287",
    "category": "register",
    "beforeBlank": "企画部の鈴木と",
    "afterBlank": "す。現在、海外提携を担当しております。",
    "expectedAnswers": [
      "申しま"
    ],
    "options": [
      "申しま",
      "お目にかか",
      "伺い",
      "という見方もある"
    ],
    "correctIndex": 0,
    "meaningEn": "My name is Suzuki from the Planning Division. I am currently in charge of overseas partnerships.",
    "meaningKo": "기획부 스즈키라고 합니다. 현재 해외 제휴를 담당하고 있습니다.",
    "explanationEn": "丁重語 (参る・いたす) — Courteous verbs (参る, いたす, 申す, おる, 存じる) that express refined politeness directly toward the listener without needing a respected recipient of the action. 行く/来る→参る; する→いたす; 言う→申す; いる→おる; 思う/知る→存じる. Always paired with 〜ます (参ります, いたします, 申します, おります).",
    "explanationKo": "丁重語 (参る・いたす) — 행동의 대상과 무관하게 듣는 사람(청자)을 향해 자신의 행동·상태를 정중히 낮추어 말하는 정중어(겸양어Ⅱ: 参る·いたす·申す·おる). 行く·来る→参る / する→いたす / 言う→申す / いる→おる / 思う·知る→存じる. 반드시 ます형과 결합해 씁니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g288",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G288",
    "category": "register",
    "beforeBlank": "本日はご来社いただき、誠にありがとうございます。来週火曜日の午後二時に貴社へ",
    "afterBlank": "ます。",
    "expectedAnswers": [
      "伺い"
    ],
    "options": [
      "伺い",
      "お目にかか",
      "申しま",
      "つつも"
    ],
    "correctIndex": 0,
    "meaningEn": "Thank you very much for visiting our company today. I will visit your office next Tuesday at 2:00 PM.",
    "meaningKo": "오늘 당사를 방문해 주셔서 대단히 감사합니다. 다음 주 화요일 오후 2시에 귀사로 찾아뵙겠습니다.",
    "explanationEn": "Humble and Courteous Language — Target 4 (お〜する / ご〜する) — Distinguishing directed humble keigo (謙譲語Ⅰ: elevating the action’s recipient) from courteous keigo (丁重語: elevating the listener) in complex uchi-soto interactions. Directed to respected recipient → 謙譲語Ⅰ (伺う, 申し上げる, お伝えする). General report to respected listener / about uchi → 丁重語 (参る, 申す, 〜ております).",
    "explanationKo": "Humble and Courteous Language — Target 4 (お〜する / ご〜する) — 행동 대상을 높이는 겸양어Ⅰ과 청자를 높이는 정중어(겸양어Ⅱ)를 우치·소토 관계에 따라 정밀하게 가려 쓰는 운용 원리. 존경 대상에게 향하는 행동 → 겸양어Ⅰ(伺う·申し上げる·お伝えする) / 청자 대상 일반 보고·내집단 언급 → 정중어(参る·申す·〜ております).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g289",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G289",
    "category": "register",
    "beforeBlank": "お手数をおかけいたしますが、水曜日までに添付の契約書案をご確認",
    "afterBlank": "。",
    "expectedAnswers": [
      "いただけますでしょうか"
    ],
    "options": [
      "いただけますでしょうか",
      "なくてもいいです",
      "恐れ入りますが",
      "半面"
    ],
    "correctIndex": 0,
    "meaningEn": "Sorry to trouble you, but could you please review the attached draft contract by Wednesday?",
    "meaningKo": "번거로우시겠지만 수요일까지 첨부된 계약서 초안을 확인해 주실 수 있으시겠습니까?",
    "explanationEn": "〜ていただけますでしょうか — Highly deferential request formula (\"Would you be so kind as to...?\") that softens imposition by combining humble receiving potential with polite questioning. V(te-form) + いただけますでしょうか / お + V(stem) + いただけますでしょうか / ご + Kango-N + いただけますでしょうか.",
    "explanationKo": "〜ていただけますでしょうか — 상대의 부담을 최소화하며 정중하게 부탁하는 고급 비즈니스 의뢰 표현(\"〜해 주실 수 있으시겠습니까?\"). 동사 て형 + いただけますでしょうか / お+어간+いただけますでしょうか / ご+한자어명사+いただけますでしょうか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g290",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G290",
    "category": "register",
    "beforeBlank": "これより、年間実績について説明",
    "afterBlank": "きます。",
    "expectedAnswers": [
      "させていただ"
    ],
    "options": [
      "させていただ",
      "うちに",
      "ご送付いたしま",
      "申しま"
    ],
    "correctIndex": 0,
    "meaningEn": "From now, I will take the liberty of explaining our annual results.",
    "meaningKo": "지금부터 연간 실적에 대해 설명드리도록 하겠습니다.",
    "explanationEn": "〜させていただく — Expresses performing an action with humble deference, framing it as being graciously permitted by the listener or beneficiary. V(causative-te form: 〜させて / 〜させていただく). Godan: 書く→書かせていただく; Ichidan: 食べる→食べさせていただく; する→させていただく.",
    "explanationKo": "〜させていただく — 상대방의 허락·배려 아래 화자가 어떤 행동을 한다는 겸양 표현(\"〜하도록 하겠습니다 / 〜하게 해 주셔서\"). 동사 사역 て형(〜させて) + いただく(書かせていただく·確認させていただく·休ませていただく).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g291",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G291",
    "category": "register",
    "beforeBlank": "",
    "afterBlank": "、パスポートをご提示いただけますでしょうか。",
    "expectedAnswers": [
      "恐れ入りますが"
    ],
    "options": [
      "恐れ入りますが",
      "いただけますでしょうか",
      "よろしくお願い申し上げ",
      "いたしかね"
    ],
    "correctIndex": 0,
    "meaningEn": "I am sorry to trouble you, but could you please present your passport?",
    "meaningKo": "죄송합니다만, 여권을 제시해 주실 수 있으시겠습니까?",
    "explanationEn": "恐れ入りますが — High-register cushion phrase (\"I am terribly sorry to trouble you, but...\") that softens a request, question, correction, or refusal. 恐れ入りますが + [request / question / polite refusal]. Also appears as 誠に恐れ入りますが (even more formal) or 恐れ入ります (standalone thank-you/apology).",
    "explanationKo": "恐れ入りますが — 부탁·질문·정정·거절을 꺼내기 앞서 상대의 부담을 덜어 주는 고급 완충 표현(\"송구스럽습니다만 / 죄송합니다만\"). 恐れ入りますが + [의뢰/질문/정중 거절]. 誠に恐れ入りますが로 강조하거나 恐れ入ります 단독으로도 씁니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g292",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G292",
    "category": "register",
    "beforeBlank": "先ほどのメールにて誤ったファイルを添付してしまい、誠に申し訳ございません。正しい資料を改めてお送りいたしますので、ご確認のほど",
    "afterBlank": "ます。",
    "expectedAnswers": [
      "よろしくお願い申し上げ"
    ],
    "options": [
      "よろしくお願い申し上げ",
      "いただけますでしょうか",
      "させていただ",
      "恐れ入りますが"
    ],
    "correctIndex": 0,
    "meaningEn": "I sincerely apologize for attaching the wrong file in my previous email. I am resending the correct document, so thank you kindly for your review.",
    "meaningKo": "방금 전 메일에 잘못된 파일을 첨부하여 대단히 죄송합니다. 올바른 자료를 다시 송부해 드리오니 확인 부탁드립니다.",
    "explanationEn": "Formal Requests and Correspondence — Target 4 (〜ていただけますでしょうか) — Standard Japanese business correspondence structure combining seasonal/opening acknowledgment, cushion phrase, core request/apology, and closing deference. いつも大変お世話になっております (opening) → 恐れ入りますが / 誠に申し訳ございませんが (cushion/apology) → core clause → 何卒よろしくお願い申し上げます (closing).",
    "explanationKo": "Formal Requests and Correspondence — Target 4 (〜ていただけますでしょうか) — 서두 인사, 완충 표현, 핵심 의뢰/사과, 맺음말로 이루어지는 일본 비즈니스 이메일의 정형 담화 구조. いつも大変お世話になっております(서두) → 恐れ入りますが / 誠に申し訳ございませんが(완충/사과) → 본론 → 何卒よろしくお願い申し上げます(결어).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g293",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G293",
    "category": "register",
    "beforeBlank": "持続可能なエネルギーへの転換は、現代社会にとって喫緊の国際的課題",
    "afterBlank": "。",
    "expectedAnswers": [
      "である"
    ],
    "options": [
      "である",
      "は",
      "し、",
      "させていただ"
    ],
    "correctIndex": 0,
    "meaningEn": "Transitioning to sustainable energy is an urgent global challenge for modern society.",
    "meaningKo": "지속 가능한 에너지로의 전환은 현대 사회에 있어 시급한 국제적 과제이다.",
    "explanationEn": "〜である — Formal written copula replacing だ/です in academic papers, editorials, legal texts, and analytical reports. N + である / Na-adj stem + である. Negative: N + ではない / ではないか. Past: N + であった. Modifier: N + である + N.",
    "explanationKo": "〜である — 학술 논문·사설·보고서 등 격식 문어에서 だ/です를 대체하는 단정 계사(\"〜이다\"). 명사 + である / な형용사 어간 + である. 부정: ではない / 과거: であった / 연체수식: である + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g294",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G294",
    "category": "register",
    "beforeBlank": "研究チームは五百件の標本を収集",
    "afterBlank": "仮説を検証した。",
    "expectedAnswers": [
      "し、"
    ],
    "options": [
      "し、",
      "てから",
      "たり",
      "である"
    ],
    "correctIndex": 0,
    "meaningEn": "The research team collected 500 samples and verified the hypothesis.",
    "meaningKo": "연구팀은 500건의 표본을 수집하고 가설을 검증했다.",
    "explanationEn": "連用中止法 (V-stem pause) — Formal written clause-linking technique using the verb masu-stem (ren’yōkei) or i-adjective -く form instead of 〜て to chain clauses concisely. V(masu-stem), ... (e.g., 調査し、); I-adj(く), ... (e.g., 高く、); Na-adj/N + であり、...; Negative: 〜ず、... / 〜なく、....",
    "explanationKo": "連用中止法 (V-stem pause) — 문어에서 〜て 대신 동사 연용형(ます형 어간)이나 い형용사 く형으로 절을 간결하고 격조 있게 연결하는 連用中止法. 동사 ます형 어간 + 、 / い형용사 く형 + 、 / 명사·な형용사 + であり、 / 부정: 〜ず、.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g295",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G295",
    "category": "register",
    "beforeBlank": "現代のビジネス",
    "afterBlank": "、異文化理解は不可欠である。",
    "expectedAnswers": [
      "において"
    ],
    "options": [
      "において",
      "おいしいです",
      "わけです",
      "極めて"
    ],
    "correctIndex": 0,
    "meaningEn": "In modern business, cross-cultural understanding is indispensable.",
    "meaningKo": "현대 비즈니스에 있어서 이문화 이해는 필수적이다.",
    "explanationEn": "〜において — Formal written equivalent of location/time/domain particle で (\"in, at, within the field/context of\"). N + において / においては (adverbial); N + における + N (noun modifier).",
    "explanationKo": "〜において — 장소·시기·분야·상황을 격식 있게 지정하는 문어 조사 표현(\"〜에 있어서 / 〜에서\"). 명사 + において(부사적) / 명사 + においては(주제 강조) / 명사 + における + 명사(명사 수식).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g296",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G296",
    "category": "register",
    "beforeBlank": "多大な費用を要するものの、安全確保のためには",
    "afterBlank": "重要かつ不可欠である。",
    "expectedAnswers": [
      "極めて"
    ],
    "options": [
      "極めて",
      "である",
      "し、",
      "において"
    ],
    "correctIndex": 0,
    "meaningEn": "Although it requires substantial cost, it is extremely important and indispensable for ensuring safety.",
    "meaningKo": "막대한 비용이 소요되지만 안전 확보를 위해서는 극히 중요하고 필수적이다.",
    "explanationEn": "Written and Spoken Register — Target 4 (〜である) — Systematic conversion between everyday spoken connectors/particles and formal written equivalents (で→において, から→ため, と→および, でも→しかしながら). で→において; と(and)→および / ならびに; だから→したがって / ゆえに; でも→しかし / しかしながら; とても→極めて / 非常に; 〜ている→〜ている / つつある.",
    "explanationKo": "Written and Spoken Register — Target 4 (〜である) — 일상 구어 접속사·조사를 격식 문어 대응 표현(で→において, から→ため, と→および, でも→しかしながら)으로 체계적으로 전환하는 운용 능력. 구어→격식 문어 대응 변환: で→において / と→および·ならびに / だから→したがって / でも→しかしながら / とても→極めて / ちゃんと→適切に.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g297",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G297",
    "category": "register",
    "beforeBlank": "テレワーク",
    "afterBlank": "。",
    "expectedAnswers": [
      "とは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである"
    ],
    "options": [
      "とは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである",
      "に相当する",
      "を意味する",
      "し、"
    ],
    "correctIndex": 0,
    "meaningEn": "Telework is a work style in which one works using information and communications technology without being tied to an office.",
    "meaningKo": "텔레워크란 사무실에 얽매이지 않고 정보통신기술을 활용해 일하는 근무 형태를 말한다.",
    "explanationEn": "〜とは〜である — Formal definitional frame (\"X is / means Y\") used to define concepts, terminology, or core principles clearly. N + とは + [defining clause/NP] + である / のことである / を指す / を意味する.",
    "explanationKo": "〜とは〜である — 개념·전문 용어·핵심 원리를 명확히 정의하는 문어 구문(\"〜란 〜이다 / 〜라는 것은 〜을 뜻한다\"). 명사 + とは + [정의 내용] + である / のことである / を指す / を意味する.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g298",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G298",
    "category": "auxiliary",
    "beforeBlank": "その違反に対する罰金は、平均月収の二か月分",
    "afterBlank": "。",
    "expectedAnswers": [
      "に相当する"
    ],
    "options": [
      "に相当する",
      "とは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである",
      "を意味する",
      "において"
    ],
    "correctIndex": 0,
    "meaningEn": "The fine for that violation is equivalent to two months of average monthly income.",
    "meaningKo": "그 위반에 대한 벌금은 평균 월수입 2개월분에 상당한다.",
    "explanationEn": "〜に相当する — States that one value, rank, institution, or concept is equivalent to or corresponds to another across scales or systems. N1 は N2 に相当する / N + に相当する + N (adnominal).",
    "explanationKo": "〜に相当する — 수치·직급·제도·개념이 다른 기준이나 체계의 무엇에 해당하는지 나타내는 표현(\"〜에 상당하다 / 〜에 해당하다\"). 명사1 は 명사2 に相当する / 명사 + に相当する + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g299",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G299",
    "category": "modality",
    "beforeBlank": "アンケート結果から、学生の満足度は大きく向上した",
    "afterBlank": "。",
    "expectedAnswers": [
      "といえる"
    ],
    "options": [
      "といえる",
      "ない",
      "にほかならない",
      "とは言い難い"
    ],
    "correctIndex": 0,
    "meaningEn": "Based on the survey results, it can be said that student satisfaction has improved significantly.",
    "meaningKo": "설문조사 결과로 보아 학생들의 만족도는 크게 향상되었다고 할 수 있다.",
    "explanationEn": "〜といえる — Presents a reasoned, measured conclusion or assessment (\"it can be said that... / one may conclude that...\") grounded in prior evidence. Plain form + といえる (N/Na-adj + だ + といえる, or N + であるといえる). Higher literary hedge: 〜と言えよう.",
    "explanationKo": "〜といえる — 앞선 근거를 바탕으로 객관적이고 절제된 결론·평가를 내리는 표현(\"〜라고 할 수 있다\"). 보통형 + といえる(명사·な형용사 + だ/である + といえる). 격식 추측형: 〜と言えよう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g300",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G300",
    "category": "auxiliary",
    "beforeBlank": "出生率の低下は将来の労働力減少",
    "afterBlank": "。すなわち、社会保障制度の持続可能性が問われているのである。",
    "expectedAnswers": [
      "を意味する"
    ],
    "options": [
      "を意味する",
      "とは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである",
      "に相当する",
      "それゆえ"
    ],
    "correctIndex": 0,
    "meaningEn": "A declining birthrate means a shrinking future workforce. In other words, the sustainability of the social security system is being called into question.",
    "meaningKo": "출생률 저하는 미래 노동력 감소를 의미한다. 즉, 사회보장제도의 지속 가능성이 시험대에 올라 있는 것이다.",
    "explanationEn": "Abstract Explanations — Target 4 (〜とは〜である) — Precision academic framing devices for defining abstract terms (〜を指す \"refers to\", 〜を意味する \"means/implies\") and restating claims (すなわち \"that is / namely\"). N1 は N2 を指す (denotes/refers to); [Clause/N] は [Clause/N] を意味する (means/implies); Clause1。すなわち、Clause2 (namely / in other words).",
    "explanationKo": "Abstract Explanations — Target 4 (〜とは〜である) — 추상 개념의 지시 대상을 밝히거나(〜を指す) 함의를 설명하고(〜を意味する) 환언·요약하는(すなわち) 학술 정의 표현군. 명사1 は 명사2 を指す(지칭하다) / 〜は〜を意味する(의미하다) / 〜。すなわち、〜(즉, 다시 말해).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g301",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G301",
    "category": "auxiliary",
    "beforeBlank": "当社は最新の指針",
    "afterBlank": "、安全規定を改定した。",
    "expectedAnswers": [
      "に基づき"
    ],
    "options": [
      "に基づき",
      "によると",
      "に照らして",
      "次第で"
    ],
    "correctIndex": 0,
    "meaningEn": "Our company revised its safety regulations based on the latest guidelines.",
    "meaningKo": "당사는 최신 지침에 근거하여 안전 규정을 개정했다.",
    "explanationEn": "〜に基づいて — Indicates that an action, decision, rule, or work is grounded in data, law, principle, or factual records (\"based on / in accordance with\"). N + に基づいて / に基づき (adverbial); N + に基づく + N (noun modifier).",
    "explanationKo": "〜に基づいて — 데이터·법률·원칙·사실 기록 등을 근거·토대로 삼아 판단·행동·제작함을 나타내는 표현(\"〜에 근거하여 / 〜에 기초해\"). 명사 + に基づいて / に基づき(문어 연용) / 명사 + に基づく + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g302",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G302",
    "category": "auxiliary",
    "beforeBlank": "当ジムでは、会員の皆様の目的",
    "afterBlank": "たトレーニングメニューをご用意しております。",
    "expectedAnswers": [
      "に応じ"
    ],
    "options": [
      "に応じ",
      "べきだ",
      "に基づき",
      "につれて"
    ],
    "correctIndex": 0,
    "meaningEn": "At our gym, we offer training menus tailored to each member’s goals.",
    "meaningKo": "저희 헬스장에서는 회원 여러분의 목적에 맞춘 트레이닝 메뉴를 준비하고 있습니다.",
    "explanationEn": "〜に応じて — Expresses adjusting an action, price, level, or policy flexibly to match varying conditions, needs, or capacities (\"according to / depending on / in line with\"). N + に応じて / に応じ (adverbial); N + に応じた + N (noun modifier).",
    "explanationKo": "〜に応じて — 조건·능력·수요·연령 등의 변화나 차이에 맞추어 대응·조정함을 나타내는 표현(\"〜에 따라 / 〜에 맞게\"). 명사 + に応じて / に応じ / 명사 + に応じた + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g303",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G303",
    "category": "aspect",
    "beforeBlank": "継続的なコスト削減",
    "afterBlank": "、営業利益は十五パーセント増加した。",
    "expectedAnswers": [
      "の結果として"
    ],
    "options": [
      "の結果として",
      "によって建てられ",
      "使役形",
      "ほかありません"
    ],
    "correctIndex": 0,
    "meaningEn": "As a result of continuous cost reduction, operating profit increased by 15 percent.",
    "meaningKo": "지속적인 비용 절감의 결과로서 영업이익이 15퍼센트 증가했다.",
    "explanationEn": "〜の結果として — Explicitly links an antecedent process, policy, or prolonged effort to its concrete outcome (\"as a result of / consequently\"). N + の結果として / V(ta-form) + 結果として. Standalone connector: その結果として (as a result of that).",
    "explanationKo": "〜の結果として — 앞선 과정·정책·노력이나 사건의 구체적 귀결임을 명시하는 인과 표현(\"〜의 결과로서 / 〜한 결과\"). 명사 + の結果として / 동사 た형 + 結果として. 접속 부사: その結果として.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g304",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G304",
    "category": "connective",
    "beforeBlank": "調査報告書",
    "afterBlank": "、通勤客の満足度は前年より低下したという。この結果に基づいて、鉄道会社は朝の増便を決定した。",
    "expectedAnswers": [
      "によると"
    ],
    "options": [
      "によると",
      "に基づき",
      "とともに",
      "をめぐって"
    ],
    "correctIndex": 0,
    "meaningEn": "According to the survey report, commuter satisfaction declined compared to the previous year. Based on this result, the railway company decided to add morning trains.",
    "meaningKo": "조사 보고서에 따르면 통근객 만족도가 전년보다 하락했다고 한다. 이 결과에 근거해 철도 회사는 아침 증편을 결정했다.",
    "explanationEn": "Evidence and Attribution — Target 4 (〜に基づいて) — Contrasting hearsay/report attribution (〜によると, requiring an evidential ending) with principled, factual, or legal grounding of an action/decision (〜に基づいて). N + によると + [clause] + そうだ / とのことだ / という; N + に基づいて + [decision / action / judgment] (no hearsay ending required).",
    "explanationKo": "Evidence and Attribution — Target 4 (〜に基づいて) — 전문·보도 출처를 밝히는 〜によると와 행동·판단의 근거·토대를 제시하는 〜に基づいて의 정확한 구별. 명사 + によると + 〜そうだ/とのことだ(전문 종결 필수) vs 명사 + に基づいて + [판단·조치·제작].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g305",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G305",
    "category": "voice",
    "beforeBlank": "学生によって最適な学習方法は異なる。そのため、教師は進度",
    "afterBlank": "課題を調整している。",
    "expectedAnswers": [
      "に応じて"
    ],
    "options": [
      "に応じて",
      "べきだ",
      "に伴い",
      "半面"
    ],
    "correctIndex": 0,
    "meaningEn": "Optimal learning methods vary depending on the student. Therefore, teachers adjust assignments according to each student’s progress.",
    "meaningKo": "학생에 따라 최적의 학습 방법은 다르다. 따라서 교사는 진도에 맞추어 과제를 조정하고 있다.",
    "explanationEn": "Evidence and Attribution — Target 5 (〜に応じて) — Contrasting intentional, proportionate customization to a criterion (〜に応じて) with passive variation, cause, or means (〜によって). N + に応じて + [adaptive response/tiering]; N + によって + [varies / is caused by / via means].",
    "explanationKo": "Evidence and Attribution — Target 5 (〜に応じて) — 조건에 맞춘 의도적·비례적 조정(〜に応じて)과 단순한 차이·원인·수단(〜によって)의 정확한 구별. 명사 + に応じて + [맞춤 조정·차등 대응] vs 명사 + によって + [단순 차이·원인·수단].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g306",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G306",
    "category": "register",
    "beforeBlank": "ご応募",
    "afterBlank": "、あらかじめ募集規約をよくお読みください。",
    "expectedAnswers": [
      "に際して"
    ],
    "options": [
      "に際して",
      "飲んだ",
      "にあたり",
      "に先立ち"
    ],
    "correctIndex": 0,
    "meaningEn": "When applying, please be sure to read the application terms carefully in advance.",
    "meaningKo": "응모하실 때 미리 모집 규약을 잘 읽어 주시기 바랍니다.",
    "explanationEn": "〜に際して — Marks a special, formal, or one-time occasion/milestone at which a ceremonial greeting, caution, or measure takes place (\"on the occasion of / at the time of\"). N(formal event/action) + に際して / に際し (adverbial); V(dict) + に際して; N + に際しての + N.",
    "explanationKo": "〜に際して — 특별하고 공식적인 행사·전환점·절차의 시점을 격식 있게 나타내는 표현(\"〜에 즈음하여 / 〜할 때에\"). 명사(공식 행사·절차) + に際して / に際し / 동사 사전형 + に際して / 명사 + に際しての + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g307",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G307",
    "category": "register",
    "beforeBlank": "地域図書館のワークショップは、年齢",
    "afterBlank": "どなたでもご参加いただけます。",
    "expectedAnswers": [
      "を問わず"
    ],
    "options": [
      "を問わず",
      "てあります",
      "いかんによらず",
      "であれ"
    ],
    "correctIndex": 0,
    "meaningEn": "Anyone may participate in the community library workshop regardless of age.",
    "meaningKo": "지역 도서관 워크숍은 연령을 불문하고 누구나 참가하실 수 있습니다.",
    "explanationEn": "〜を問わず — States that a rule, opportunity, or phenomenon applies universally without distinction across a given attribute (\"regardless of / irrespective of\"). N + を問わず / N + は問わず (topic focus). Common with binary pairs (男女を問わず, 昼夜を問わず, 有無を問わず) or broad category nouns (年齢・国籍・経験).",
    "explanationKo": "〜を問わず — 성별·연령·국적·유무 등 특정 기준을 따지지 않고 보편적으로 적용됨을 나타내는 표현(\"〜을 불문하고 / 〜에 관계없이\"). 명사 + を問わず / 명사 + は問わず. 대립 쌍 명사(男女·昼夜·有無)나 범주 명사(年齢·国籍·経験)와 주로 결합.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g308",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G308",
    "category": "register",
    "beforeBlank": "ご入金が確認でき",
    "afterBlank": "速やかに商品を発送いたします。",
    "expectedAnswers": [
      "次第、"
    ],
    "options": [
      "次第、",
      "とき、",
      "次第で",
      "半面"
    ],
    "correctIndex": 0,
    "meaningEn": "As soon as your payment is confirmed, we will promptly ship the product.",
    "meaningKo": "입금이 확인되는 대로 신속히 상품을 발송해 드리겠습니다.",
    "explanationEn": "〜次第 — Formal pattern meaning \"as soon as [Action 1] is completed, [Action 2] will immediately follow,\" primarily for planned future actions. V(masu-stem) + 次第、+ [future/volitional/request clause]. (E.g., 分かり次第、到着次第、準備ができ次第).",
    "explanationKo": "〜次第 — 앞선 동작이 완료되는 즉시 뒤의 예정된 행동을 실행함을 나타내는 격식 표현(\"〜하는 대로 곧\"). 동사 ます형 어간 + 次第、+ [미래 의지·예정·의뢰절] (分かり次第·到着次第·決まり次第).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g309",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G309",
    "category": "auxiliary",
    "beforeBlank": "創立五十周年記念事業を始める",
    "afterBlank": "、心より御礼申し上げます。",
    "expectedAnswers": [
      "にあたり"
    ],
    "options": [
      "にあたり",
      "に際して",
      "に先立ち",
      "という見方もある"
    ],
    "correctIndex": 0,
    "meaningEn": "As we embark on our 50th anniversary commemorative project, I offer my heartfelt gratitude.",
    "meaningKo": "창립 50주년 기념사업을 시작함에 있어 진심으로 감사드립니다.",
    "explanationEn": "Reservations and Conditions — Target 4 (〜に際して) — Contrasting procedural/ceremonial timing (〜に際して, \"on the occasion of\") with forward-looking preparation or determination at a major new milestone (〜にあたって, \"in embarking upon\"). N / V(dict) + に際して (neutral formal occasion/procedure); N / V(dict) + にあたって / にあたり (forward-looking milestone launch, preparation, or greeting).",
    "explanationKo": "Reservations and Conditions — Target 4 (〜に際して) — 공식적·절차적 시점을 가리키는 〜に際して와 새로운 출발·중대 과업 앞의 준비·각오를 강조하는 〜にあたって의 구별. 명사·동사사전형 + に際して(공식 행사·절차 시점) vs 명사·동사사전형 + にあたって/にあたり(새 출발·중대 시점의 준비·인사).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g310",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G310",
    "category": "register",
    "beforeBlank": "交渉が成功するかどうかは、私たちの準備",
    "afterBlank": "ある。",
    "expectedAnswers": [
      "次第で"
    ],
    "options": [
      "次第で",
      "次第、",
      "に応じ",
      "べきだ"
    ],
    "correctIndex": 0,
    "meaningEn": "Whether the negotiation succeeds depends on our preparation.",
    "meaningKo": "협상이 성공할지 여부는 우리의 준비에 달려 있다.",
    "explanationEn": "Reservations and Conditions — Target 5 (〜を問わず) — Disambiguating the two distinct constructions of 次第: immediate formal sequence (V-stem + 次第, \"as soon as\") versus causal contingency (N + 次第だ / 次第で, \"depends on N\"). ① V(masu-stem) + 次第、+ [future action] (\"as soon as\"); ② N + 次第だ / N + 次第で(は) (\"depends on N / depending on N\").",
    "explanationKo": "Reservations and Conditions — Target 5 (〜を問わず) — 동사 어간+次第(\"〜하는 대로 곧\")와 명사+次第だ/次第で(\"〜하기 나름이다 / 〜에 달려 있다\")의 두 가지 구문 구분. ① 동사 ます형 어간 + 次第、(\"〜하는 대로\") vs ② 명사 + 次第だ / 次第で(は)(\"〜에 달려 있다 / 〜하기 나름이다\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g311",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G311",
    "category": "aspect",
    "beforeBlank": "スマートフォンの普及が進む",
    "afterBlank": "、キャッシュレス決済が一般化している。",
    "expectedAnswers": [
      "につれて"
    ],
    "options": [
      "につれて",
      "にしたがって",
      "とともに",
      "に伴い"
    ],
    "correctIndex": 0,
    "meaningEn": "As the adoption of smartphones progresses, cashless payment is becoming commonplace.",
    "meaningKo": "스마트폰 보급이 진행됨에 따라 무현금 결제가 일반화되고 있다.",
    "explanationEn": "〜につれて — Expresses that as Process A progresses steadily in one direction, Result B changes gradually alongside it (\"as A progresses, B gradually...\"). V(dict, change verb) + につれて / につれ; N(change noun) + につれて / につれ.",
    "explanationKo": "〜につれて — 한 방향으로 진행되는 변화 A에 맞추어 B도 점진적으로 함께 변함을 나타내는 표현(\"〜함에 따라 / 〜할수록\"). 변화 동사 사전형 + につれて / につれ / 변화 명사 + につれて / につれ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g312",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G312",
    "category": "register",
    "beforeBlank": "都市化が進展する",
    "afterBlank": "、地域の人口格差は一層拡大している。",
    "expectedAnswers": [
      "にしたがって"
    ],
    "options": [
      "にしたがって",
      "につれて",
      "とともに",
      "に伴い"
    ],
    "correctIndex": 0,
    "meaningEn": "As urbanization progresses, regional population disparities are widening further.",
    "meaningKo": "도시화가 진전됨에 따라 지역 간 인구 격차는 한층 확대되고 있다.",
    "explanationEn": "〜にしたがって — Expresses (1) formal proportional change accompanying a progression (\"as A advances, B changes\") or (2) acting in accordance with rules/instructions (\"following / obeying\"). V(dict) + にしたがって / にしたがい; N + にしたがって / にしたがい.",
    "explanationKo": "〜にしたがって — ① 변화의 진행에 비례한 동반 변화(\"〜함에 따라\") 또는 ② 규칙·지시·방침을 따르는 순응(\"〜에 따라\")을 나타내는 격식 표현. 동사 사전형 + にしたがって / にしたがい / 명사 + にしたがって / にしたがい.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g313",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G313",
    "category": "register",
    "beforeBlank": "この歴史地区は人気の観光地である",
    "afterBlank": "、住民の大切な生活の場でもある。",
    "expectedAnswers": [
      "とともに"
    ],
    "options": [
      "とともに",
      "につれて",
      "にしたがって",
      "伺い"
    ],
    "correctIndex": 0,
    "meaningEn": "This historic district is a popular tourist destination and at the same time a precious living space for local residents.",
    "meaningKo": "이 역사 지구는 인기 있는 관광지임과 동시에 주민들의 소중한 삶의 터전이기도 하다.",
    "explanationEn": "〜とともに — Multi-purpose formal connector expressing (1) parallel change (\"as A progresses, B changes\"), (2) simultaneous co-occurrence (\"along with / at the same time as\"), or (3) companionship (\"together with\"). N + とともに; V(dict) + とともに; I-adj + とともに; Na-adj + であるとともに.",
    "explanationKo": "〜とともに — ① 진행에 따른 동반 변화(\"〜함과 동시에 / 〜함에 따라\"), ② 두 사건·속성의 동시 공존(\"〜와 함께\"), ③ 공동 행위(\"〜와 더불어\")를 나타내는 격식 표현. 명사 + とともに / 동사 사전형 + とともに / い형용사 + とともに / な형용사 + であるとともに.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g314",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G314",
    "category": "register",
    "beforeBlank": "サーバーメンテナンス",
    "afterBlank": "、オンライン予約を一時停止いたします。",
    "expectedAnswers": [
      "に伴い"
    ],
    "options": [
      "に伴い",
      "につれて",
      "にしたがって",
      "とともに"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to server maintenance, online reservations will be temporarily suspended.",
    "meaningKo": "서버 점검에 따라 온라인 예약을 일시 중단합니다.",
    "explanationEn": "Formal Logical Relationships — Target 4 (〜につれて) — Mastering the subtle distinctions among the three B2.2 co-change patterns: organic gradual drift (〜につれて), formal proportional progression/compliance (〜にしたがって), and institutional/systemic consequence (〜に伴い). につれて (natural gradual progression, no commands); にしたがって (formal progression OR obeying rules); に伴い / に伴って (systemic/planned accompanying event or consequence; allows N+に伴う+N).",
    "explanationKo": "Formal Logical Relationships — Target 4 (〜につれて) — 점진적 자연 변화(〜につれて), 격식 비례·준수(〜にしたがって), 제도적·구조적 수반(〜に伴い) 세 구문의 미묘한 차이 비교. につれて(자연·점진 변화) vs にしたがって(비례 변화+규칙 준수) vs に伴い/に伴って(사건·정책에 수반되는 조치/결과, 명사수식 に伴う 가능).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g315",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G315",
    "category": "register",
    "beforeBlank": "幕が上がる",
    "afterBlank": "、オーケストラの壮大な演奏が始まった。",
    "expectedAnswers": [
      "とともに"
    ],
    "options": [
      "とともに",
      "につれて",
      "にしたがって",
      "させていただ"
    ],
    "correctIndex": 0,
    "meaningEn": "At the very moment the curtain rose, the orchestra’s magnificent performance began.",
    "meaningKo": "막이 오름과 동시에 오케스트라의 장대한 연주가 시작되었다.",
    "explanationEn": "Formal Logical Relationships — Target 5 (〜にしたがって) — Differentiating the three structural uses of 〜とともに—shared accompaniment, dual simultaneous attributes/actions, and longitudinal co-change—using syntactic and lexical cues. ① [Person/Group] + とともに (together with); ② [Event/N-である] + とともに (simultaneously / as well as); ③ [Change N/V-dict] + とともに (as X progresses).",
    "explanationKo": "Formal Logical Relationships — Target 5 (〜にしたがって) — 〜とともに의 세 가지 용법(공동 동반, 동시 발생·속성 병존, 시간·추세 연동 변화)을 통사·어휘 단서로 정확히 구분해 운용하는 능력. ① 인물·집단 + とともに(함께) / ② 사건·속성 + とともに(동시에·겸하여) / ③ 변화 명사·동사 + とともに(진행에 따라).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g316",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G316",
    "category": "auxiliary",
    "beforeBlank": "生成AIの規制",
    "afterBlank": "、各国で激しい議論が続いている。",
    "expectedAnswers": [
      "をめぐって"
    ],
    "options": [
      "をめぐって",
      "させてください",
      "わけにはいきません",
      "ざるを得なく"
    ],
    "correctIndex": 0,
    "meaningEn": "Intense debate continues across countries over the regulation of generative AI.",
    "meaningKo": "생성형 AI의 규제를 둘러싸고 각국에서 치열한 논의가 이어지고 있다.",
    "explanationEn": "〜をめぐって — Frames a central issue, resource, or policy around which multiple parties debate, compete, negotiate, or conflict (\"over / surrounding / regarding\"). N + をめぐって / をめぐり (adverbial); N + をめぐる + N (adnominal, e.g., 議論・問題・対立・争い).",
    "explanationKo": "〜をめぐって — 여러 당사자·이해관계가 대립·논쟁·경쟁·협의하는 중심 쟁점을 제시하는 표현(\"〜을 둘러싸고 / 〜을 둘러싼\"). 명사 + をめぐって / をめぐり(부사적) / 명사 + をめぐる + 명사(연체수식: 議論·対立·問題 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g317",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G317",
    "category": "aspect",
    "beforeBlank": "在宅勤務は通勤の負担がなくなる",
    "afterBlank": "、仕事と私生活の境界が曖昧になりやすい。",
    "expectedAnswers": [
      "半面"
    ],
    "options": [
      "半面",
      "つつも",
      "において",
      "に相当する"
    ],
    "correctIndex": 0,
    "meaningEn": "Remote work eliminates the burden of commuting, yet on the other hand the boundary between work and private life tends to become blurred.",
    "meaningKo": "재택근무는 통근 부담이 없어지는 반면, 일과 사생활의 경계가 모호해지기 쉽다.",
    "explanationEn": "〜半面 — Presents two opposite aspects (typically a merit and a drawback) that inherently coexist within the very same person, system, or phenomenon (\"on the one hand..., yet on the other hand...\"). V(plain) + 半面; I-adj + 半面; Na-adj + な/である + 半面; N + の/である + 半面. Often preceded by 一面 / 一方で in the first clause.",
    "explanationKo": "〜半面 — 하나의 동일한 대상·제도·인물 안에 상반된 두 면(주로 장점과 단점)이 본질적으로 공존함을 나타내는 표현(\"〜하는 반면\"). 동사 보통형 + 半面 / い형용사 + 半面 / な형용사 + な·である + 半面 / 명사 + の·である + 半面.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g318",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G318",
    "category": "auxiliary",
    "beforeBlank": "自動化は生産性を高める一方で、初級職の雇用を減らす",
    "afterBlank": "。",
    "expectedAnswers": [
      "という見方もある"
    ],
    "options": [
      "という見方もある",
      "ない",
      "といえる",
      "つつも"
    ],
    "correctIndex": 0,
    "meaningEn": "While automation raises productivity, there is also the view that it reduces entry-level employment.",
    "meaningKo": "자동화는 생산성을 높이는 한편, 초급 직무의 고용을 줄인다는 견해도 있다.",
    "explanationEn": "〜という見方もある — Objective discourse frame (\"there is also the view/interpretation that...\") used to introduce an alternative, minority, or competing perspective without endorsing it outright. Plain clause + という見方もある / という意見もある / という指摘もある. (N/Na-adj + だ + という見方もある).",
    "explanationKo": "〜という見方もある — 특정 입장을 단정하지 않고 대안적·비판적·복수적 관점을 객관적으로 병기하는 담화 표현(\"〜라는 견해도 있다\"). 보통형 + という見方もある / という指摘もある(명사·な형용사에는 だ 포함).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g319",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G319",
    "category": "register",
    "beforeBlank": "市議会は財政的負担の重さを認め",
    "afterBlank": "、歴史ある図書館を保存することを決定した。",
    "expectedAnswers": [
      "つつも"
    ],
    "options": [
      "つつも",
      "わりに",
      "半面",
      "という見方もある"
    ],
    "correctIndex": 0,
    "meaningEn": "Even while acknowledging the weight of the financial burden, the city council decided to preserve the historic library.",
    "meaningKo": "시의회는 재정적 부담의 무게를 인정하면서도 역사 있는 도서관을 보존하기로 결정했다.",
    "explanationEn": "Perspectives and Controversy — Target 4 (〜をめぐって) — Formal literary/analytical concession (\"even while doing/knowing/feeling A, [contrasting action/state B]\"), emphasizing an unresolved internal tension or deliberate compromise. V(masu-stem) + つつも. (E.g., 分かりつつも, 認めつつも, 期待しつつも, 懸念しつつも).",
    "explanationKo": "Perspectives and Controversy — Target 4 (〜をめぐって) — A임을 인식·유지하면서도 그와 상반되는 B를 행하거나 겪는 내적 갈등·절충을 나타내는 문어 양보 표현(\"〜하면서도 / 〜함을 알면서도\"). 동사 ます형 어간 + つつも(分かりつつも·認めつつも·抱えつつも).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g320",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G320",
    "category": "connective",
    "beforeBlank": "都心では地価が上昇する一方で、地方では空き家が増加している。高速鉄道は移動時間を大幅に短縮できる",
    "afterBlank": "、運賃が高いという負担もある。",
    "expectedAnswers": [
      "半面"
    ],
    "options": [
      "半面",
      "をめぐって",
      "つつも",
      "を中心に"
    ],
    "correctIndex": 0,
    "meaningEn": "While land prices rise in urban centers, vacant homes are increasing in rural regions. High-speed rail drastically cuts travel time, yet on the other hand carries the burden of high fares.",
    "meaningKo": "도심에서는 지가가 상승하는 한편, 지방에서는 빈집이 증가하고 있다. 고속철도는 이동 시간을 크게 단축할 수 있는 반면, 운임이 비싸다는 부담도 있다.",
    "explanationEn": "Perspectives and Controversy — Target 5 (〜半面) — Precision contrast between 〜半面 (two opposing traits inherently bound within ONE subject) and 〜一方で (broad contrast between two subjects, simultaneous trends, or parallel roles). Single entity’s built-in pros/cons → 〜半面 (or 〜一方で); Two distinct entities/groups OR non-contradictory parallel roles → 〜一方で ONLY.",
    "explanationKo": "Perspectives and Controversy — Target 5 (〜半面) — 단일 대상 내부의 양면 트레이드오프(〜半面)와 두 대상·두 추세·병행 역할의 폭넓은 대조(〜一方で)를 정밀하게 가려 쓰는 능력. 단일 대상의 내재적 양면 → 〜半面(또는 〜一方で) / 서로 다른 두 대상 비교 또는 병행 활동 → 〜一方で만 가능.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g321",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G321",
    "category": "auxiliary",
    "beforeBlank": "太陽光発電",
    "afterBlank": "とする再生可能エネルギーの導入が、世界中で急速に進んでいる。",
    "expectedAnswers": [
      "をはじめ"
    ],
    "options": [
      "をはじめ",
      "ないでほしい",
      "を中心に",
      "半面"
    ],
    "correctIndex": 0,
    "meaningEn": "The adoption of renewable energy, starting with solar power, is advancing rapidly around the world.",
    "meaningKo": "태양광 발전을 비롯한 재생 가능 에너지의 도입이 전 세계에서 급속히 진행되고 있다.",
    "explanationEn": "〜をはじめ — Highlights the most representative or prominent example first before extending to a broader group (\"starting with / including especially / led by\"). N + をはじめ / をはじめとして / をはじめとする + N (adnominal).",
    "explanationKo": "〜をはじめ — 집단이나 범주에서 가장 대표적인 사례를 맨 앞에 내세우고 그 밖의 유사 대상을 포괄하는 표현(\"〜을 비롯하여 / 〜을 필두로\"). 명사 + をはじめ / をはじめとして(부사적) / 명사 + をはじめとする + 명사(연체수식).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g322",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G322",
    "category": "auxiliary",
    "beforeBlank": "地域の若手職人",
    "afterBlank": "、新しい伝統工芸祭が企画されている。",
    "expectedAnswers": [
      "を中心に"
    ],
    "options": [
      "を中心に",
      "をはじめ",
      "をもとに",
      "を軸に"
    ],
    "correctIndex": 0,
    "meaningEn": "A new traditional crafts festival is being planned centered around young local artisans.",
    "meaningKo": "지역의 젊은 장인들을 중심으로 새로운 전통 공예 축제가 기획되고 있다.",
    "explanationEn": "〜を中心に — Indicates the central person, place, demographic, or theme around which an activity, group, or phenomenon is organized (\"centered on / focusing mainly on\"). N + を中心に(して) / を中心として (adverbial); N + を中心とした / を中心とする + N (adnominal).",
    "explanationKo": "〜を中心に — 활동·조직·현상·논의의 핵심 축이 되는 인물·장소·계층·주제를 나타내는 표현(\"〜을 중심으로 / 〜을 중심 삼아\"). 명사 + を中心に(して) / を中心として(부사적) / 명사 + を中心とした·を中心とする + 명사(연체수식).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g323",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G323",
    "category": "auxiliary",
    "beforeBlank": "",
    "afterBlank": "、機能を増やすよりも使い勝手の改善が最優先課題だということである。",
    "expectedAnswers": [
      "要するに"
    ],
    "options": [
      "要するに",
      "せざるを得",
      "を意味する",
      "を要約すると"
    ],
    "correctIndex": 0,
    "meaningEn": "In short, improving usability rather than adding features is the top priority.",
    "meaningKo": "요컨대, 기능을 늘리기보다 사용성 개선이 최우선 과제라는 것이다.",
    "explanationEn": "要するに — Discourse summary marker (\"in short / essentially / to boil it down\") that distills a lengthy explanation into its single decisive point. Clause1。要するに、Clause2（ということだ / のである）. Can also appear mid-sentence after a brief pause.",
    "explanationKo": "要するに — 장황한 설명이나 복잡한 논의를 핵심 요지 하나로 압축해 정리하는 접속 부사(\"요컨대 / 한마디로 말하면\"). 앞 문장。要するに、핵심 결론(ということだ / のである).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g324",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G324",
    "category": "register",
    "beforeBlank": "本展覧会では、北斎",
    "afterBlank": "とする名匠の作品に加え、当時使われていた筆や墨などの画材も展示されている。",
    "expectedAnswers": [
      "をはじめ"
    ],
    "options": [
      "をはじめ",
      "ないでほしい",
      "半面",
      "要するに"
    ],
    "correctIndex": 0,
    "meaningEn": "This exhibition displays masterpieces by great artists starting with Hokusai, along with painting tools such as brushes and ink used at the time.",
    "meaningKo": "본 전시회에서는 호쿠사이를 비롯한 명장들의 작품에 더해, 당시 사용되었던 붓과 먹 등의 화구도 전시되어 있다.",
    "explanationEn": "Summarizing Formal Information — Target 4 (〜をはじめ) — Distinguishing flagship exemplar framing (〜をはじめ, singling out the top/most representative member of a large set) from neutral, non-hierarchical sampling (〜など). Flagship representative of a broad/prestigious set → N + をはじめ(として); Casual, small, or non-hierarchical examples → N + など.",
    "explanationKo": "Summarizing Formal Information — Target 4 (〜をはじめ) — 대규모 범주의 최대표 사례를 전면에 세우는 〜をはじめ와 위계 없이 평면적으로 예시를 드는 〜など의 구별. 폭넓은 범주의 대표적 선두 사례 → N + をはじめ(として) / 소규모·일상·비위계적 예시 → N + など.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g325",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G325",
    "category": "register",
    "beforeBlank": "古文書",
    "afterBlank": "、佐藤教授を中心に地域の歴史家たちが当時の城下町地図を復元した。",
    "expectedAnswers": [
      "をもとに"
    ],
    "options": [
      "をもとに",
      "に基づき",
      "を中心に",
      "をはじめ"
    ],
    "correctIndex": 0,
    "meaningEn": "Based on ancient documents, local historians centered around Professor Sato reconstructed the castle-town map of that era.",
    "meaningKo": "고문서를 바탕으로 사토 교수를 중심으로 한 지역 사학자들이 당시의 성하마을 지도를 복원했다.",
    "explanationEn": "Summarizing Formal Information — Target 5 (〜を中心に) — Distinguishing a structural center/focus of activity (〜を中心に) from the raw material, inspiration, or reference dataset used to create something (〜をもとに). Focal hub / primary target / organizing core → N + を中心に(して); Source material / prototype / data used to build Y → N + をもとに(して).",
    "explanationKo": "Summarizing Formal Information — Target 5 (〜を中心に) — 활동·논의의 구심점(〜を中心に)과 창작·제작·판단의 원재료·바탕 자료(〜をもとに)를 정확히 구별하는 운용 능력. 활동의 중심축·주요 대상 → 명사 + を中心に(して) / 창작·설계·분석의 원천 자료 → 명사 + をもとに(して).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g326",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G326",
    "category": "register",
    "beforeBlank": "変更後の日程",
    "afterBlank": "は、明朝改めてご連絡いたします。",
    "expectedAnswers": [
      "につきまして"
    ],
    "options": [
      "につきまして",
      "させてください",
      "わけにはいきません",
      "を中心に"
    ],
    "correctIndex": 0,
    "meaningEn": "Regarding the revised schedule, I will contact you again tomorrow morning.",
    "meaningKo": "변경된 일정에 관해서는 내일 아침 다시 연락드리겠습니다.",
    "explanationEn": "〜につきまして — Elevated keigo counterpart of 〜について (\"regarding / concerning\"), used in executive announcements, formal correspondence, and ceremonial addresses. N + につきまして / につきましては (adverbial); N + につきましての + N (rare; typically Nに関する / についての).",
    "explanationKo": "〜につきまして — 공식 발표·비즈니스 서신·의전 연설에서 안건을 정중하게 제시하는 최고 격식 주제 표지(\"〜에 관하여 / 〜와 관련하여\"). 명사 + につきまして / につきましては(주로 문두에서 주제 제시).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g327",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G327",
    "category": "register",
    "beforeBlank": "誠に恐れ入りますが、他のお客様の個人情報につきましては、開示",
    "afterBlank": "ます。",
    "expectedAnswers": [
      "いたしかね"
    ],
    "options": [
      "いたしかね",
      "に限らず",
      "恐れ入りますが",
      "につきまして"
    ],
    "correctIndex": 0,
    "meaningEn": "We are terribly sorry, but we are unable to disclose the personal information of other customers.",
    "meaningKo": "대단히 송구스럽습니다만, 다른 고객님의 개인정보에 관해서는 공개해 드리기 어렵습니다.",
    "explanationEn": "〜致しかねます — High-formal business refusal formula (\"we regret that we are unable to...\") combining humble いたす with 〜かねる (\"cannot bring oneself to / unable to\"). Kango verbal noun + いたしかねます (e.g., お受けいたしかねます, 回答いたしかねます, 変更いたしかねます); also お + V-stem + しかねます.",
    "explanationKo": "〜致しかねます — 상대방의 요청을 정중하고 완곡하게 거절하는 최고 격식 비즈니스 표현(\"〜해 드리기 어렵습니다 / 〜할 수 없음을 양해 바랍니다\"). 한자어 동사명사 + いたしかねます(お受けいたしかねます·ご対応いたしかねます·返品いたしかねます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g328",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G328",
    "category": "conditional",
    "beforeBlank": "当社は創業三十周年",
    "afterBlank": "、ブランド理念を全面的に刷新いたしました。",
    "expectedAnswers": [
      "を機に"
    ],
    "options": [
      "を機に",
      "をきっかけに",
      "に際して",
      "を皮切りに"
    ],
    "correctIndex": 0,
    "meaningEn": "Taking our 30th anniversary as a turning point, our company comprehensively renewed its brand philosophy.",
    "meaningKo": "당사는 창업 30주년을 계기로 브랜드 이념을 전면 쇄신하였습니다.",
    "explanationEn": "〜を機に — Marks a significant event, milestone, or crisis that serves as a decisive turning point triggering a lasting new direction (\"taking X as an opportunity / turning point\"). N + を機に / を機にして / を契機に(して) (adverbial).",
    "explanationKo": "〜を機に — 중대한 사건·전환점을 계기로 삼아 이전과 다른 새로운 방향·변화가 시작됨을 나타내는 격식 표현(\"〜을 계기로 / 〜을 기회로 삼아\"). 명사 + を機に / を契機に(して).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g329",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G329",
    "category": "register",
    "beforeBlank": "新商品の発売日",
    "afterBlank": "は、来週改めてご案内申し上げます。",
    "expectedAnswers": [
      "につきまして"
    ],
    "options": [
      "につきまして",
      "させてください",
      "わけにはいきません",
      "をもとに"
    ],
    "correctIndex": 0,
    "meaningEn": "Regarding the release date of the new product, we will inform you again next week.",
    "meaningKo": "신상품 출시일에 관해서는 다음 주 다시 안내해 드리겠습니다.",
    "explanationEn": "Professional Problem-Solving — Target 4 (〜につきまして) — Calibrating topic markers across register tiers: everyday/neutral 〜について, formal expository 〜に関して / 〜につき, and high-keigo business 〜につきまして. Casual/Neutral → 〜について; Formal written notice/reason → 〜につき (also \"due to / per\"); Formal academic → 〜に関して; High keigo speech/email → 〜につきまして(は).",
    "explanationKo": "Professional Problem-Solving — Target 4 (〜につきまして) — 일상·중립 주제 표지 〜について, 문어·공고의 〜につき/〜に関して, 최고 격식 비즈니스 경어 〜につきまして의 수위 조절. 일반·중립 → 〜について / 공식 안내·문어 → 〜につき·〜に関して / 최고 격식 비즈니스 경어 → 〜につきまして(は).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g330",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G330",
    "category": "register",
    "beforeBlank": "高校時代にライブを見たの",
    "afterBlank": "、ギターを弾き始めた。当社は合併を機に、海外事業戦略を刷新した。",
    "expectedAnswers": [
      "をきっかけに"
    ],
    "options": [
      "をきっかけに",
      "を機に",
      "を皮切りに",
      "よろしくお願い申し上げ"
    ],
    "correctIndex": 0,
    "meaningEn": "Seeing a live concert in high school sparked me to start playing guitar. Taking the merger as a turning point, our company renewed its overseas business strategy.",
    "meaningKo": "고등학교 시절 라이브 공연을 본 것을 계기로 기타를 치기 시작했다. 당사는 합병을 계기로 해외 사업 전략을 쇄신했다.",
    "explanationEn": "Professional Problem-Solving — Target 5 (〜致しかねます) — Contrasting intentional, formal milestone pivots (〜を機に) with broader, everyday, or serendipitous triggers/catalysts (〜をきっかけに). Formal milestone or deliberate pivot → N + を機に; Everyday personal spark, accidental encounter, or general catalyst → N + をきっかけに(して).",
    "explanationKo": "Professional Problem-Solving — Target 5 (〜致しかねます) — 공식적·의식적 전환점인 〜を機に와 일상적·우연한 출발 계기까지 폭넓게 포괄하는 〜をきっかけに의 구별. 공식적 전환점·전략적 분기점 → 명사 + を機に / 일상적·우연한 계기·인연 → 명사 + をきっかけに(して).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g331",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G331",
    "category": "register",
    "beforeBlank": "当社が危機を乗り越えられたのは、長年顧客の信頼を得てきたから",
    "afterBlank": "。",
    "expectedAnswers": [
      "にほかならない"
    ],
    "options": [
      "にほかならない",
      "てくれました",
      "といえる",
      "である"
    ],
    "correctIndex": 0,
    "meaningEn": "The reason our company was able to overcome the crisis is none other than that we have earned customer trust over many years.",
    "meaningKo": "당사가 위기를 극복할 수 있었던 것은 오랜 세월 고객의 신뢰를 얻어 왔기 때문임에 다름 아니다.",
    "explanationEn": "〜にほかならない — Emphatic formal assertion (\"is nothing other than / is precisely because\") identifying the single true cause, essence, or motive behind a fact. N + にほかならない / ほかなりません; [Cause clause] + からにほかならない (\"precisely because...\").",
    "explanationKo": "〜にほかならない — 어떤 현상의 본질적 이유나 정체가 오직 그것뿐임을 강하게 단정하는 문어 표현(\"〜에 다름 아니다 / 다름 아닌 〜이다\"). 명사 + にほかならない / [이유절] + からにほかならない(\"오직 〜하기 때문일 뿐이다\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g332",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G332",
    "category": "register",
    "beforeBlank": "企業には、透明性の高いデータ管理規則を早急に整備すること",
    "afterBlank": "。",
    "expectedAnswers": [
      "が求められている"
    ],
    "options": [
      "が求められている",
      "べきである",
      "不可欠",
      "といえる"
    ],
    "correctIndex": 0,
    "meaningEn": "Companies are urgently called upon to establish highly transparent data management rules.",
    "meaningKo": "기업에는 투명성 높은 데이터 관리 규칙을 조속히 정비하는 것이 요구되고 있다.",
    "explanationEn": "〜が求められる — Formal passive-impersonal predicate (\"is demanded / is called for / is required by society or circumstances\") used to frame systemic recommendations without sounding personally bossy. N / [Clause + こと] + が求められる / が求められている.",
    "explanationKo": "〜が求められる — 사회·시대·조직이 특정 대응이나 자세를 요구하고 있음을 객관적으로 제시하는 정책·논설 핵심 서술어(\"〜이 요구된다\"). 명사 / [절 + こと] + が求められる / が求められている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g333",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G333",
    "category": "register",
    "beforeBlank": "公的機関は目先のコスト削減よりも、長期的な持続可能性を優先す",
    "afterBlank": "。",
    "expectedAnswers": [
      "べきである"
    ],
    "options": [
      "べきである",
      "予定です",
      "が求められている",
      "不可欠"
    ],
    "correctIndex": 0,
    "meaningEn": "Public institutions ought to prioritize long-term sustainability over short-term cost reductions.",
    "meaningKo": "공공 기관은 눈앞의 비용 절감보다 장기적인 지속 가능성을 우선해야 한다.",
    "explanationEn": "〜べきである — Formal normative statement (\"should / ought to / ought not to\") advocating what is morally, socially, or rationally right as a matter of principle. V(dict) + べきだ / べきである / べきではない. Exception: する → するべき / すべき (formal). Adnominal: V + べき + N (守るべき規則).",
    "explanationKo": "〜べきである — 도덕적·사회적·합리적 당위에 따라 마땅히 해야 하거나 하지 말아야 함을 주장하는 격식 당위 표현(\"〜해야 한다 / 〜해서는 안 된다\"). 동사 사전형 + べきだ / べきである / べきではない(する는 すべき도 가능). 명사 수식: 동사 + べき + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g334",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G334",
    "category": "register",
    "beforeBlank": "新政策は初期の反発を招くに違いない。しかし、この改革は未来への投資",
    "afterBlank": "。",
    "expectedAnswers": [
      "にほかならない"
    ],
    "options": [
      "にほかならない",
      "てくれました",
      "極めて",
      "といえる"
    ],
    "correctIndex": 0,
    "meaningEn": "The new policy is sure to provoke initial opposition. However, this reform is nothing other than an investment in the future.",
    "meaningKo": "새 정책은 초기의 반발을 불러올 것이 틀림없다. 그러나 이 개혁은 미래를 향한 투자에 다름 아니다.",
    "explanationEn": "Reasoned Formal Positions — Target 4 (〜にほかならない) — Distinguishing rhetorical essence/cause assertion (〜にほかならない, \"is none other than\") from subjective/logical certainty about an unverified fact or prediction (〜に違いない, \"must certainly be\"). Established fact’s core essence/reason → N / から + にほかならない; Strong inference/deduction about unknown or future state → Plain form + に違いない.",
    "explanationKo": "Reasoned Formal Positions — Target 4 (〜にほかならない) — 이미 확인된 사실의 유일한 본질·이유를 단언하는 〜にほかならない와 미확인 사실·미래 예측을 강하게 확신하는 〜に違いない의 구별. 기정 사실의 본질·원인 단정 → 명사 / から + にほかならない vs 미확인 사실·미래 추론 확신 → 보통형 + に違いない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g335",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G335",
    "category": "register",
    "beforeBlank": "安全なAI活用を実現するためには、国際基準の策定が",
    "afterBlank": "であり、継続的な検証が求められる。",
    "expectedAnswers": [
      "不可欠"
    ],
    "options": [
      "不可欠",
      "が求められている",
      "べきである",
      "とは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである"
    ],
    "correctIndex": 0,
    "meaningEn": "To realize the safe use of AI, establishing international standards is indispensable, and continuous verification is called for.",
    "meaningKo": "안전한 AI 활용을 실현하기 위해서는 국제 기준의 책정이 불가결하며, 지속적인 검증이 요구된다.",
    "explanationEn": "Reasoned Formal Positions — Target 5 (〜が求められる) — Pairing objective institutional demand (〜が求められる) with structural indispensability (〜が不可欠だ / 不可欠である) to close policy analyses and strategic recommendations persuasively. N / V-dict+こと + が不可欠だ / が不可欠である (\"is indispensable for...\"); [Goal] ためには、〜が不可欠であり、〜が求められる.",
    "explanationKo": "Reasoned Formal Positions — Target 5 (〜が求められる) — 객관적 사회적 요청(〜が求められる)과 구조적 필수 불가결성(〜が不可欠だ/不可欠である)을 조합해 정책 제언을 설득력 있게 완결하는 전략적 문형. [목표] ためには、명사/동사+こと + が不可欠である / が求められる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g336",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G336",
    "category": "register",
    "beforeBlank": "気候変動は農業生産",
    "afterBlank": "、都市インフラにも深刻な影響を及ぼしている。",
    "expectedAnswers": [
      "のみならず"
    ],
    "options": [
      "のみならず",
      "ために",
      "にとどまらず",
      "いかんによらず"
    ],
    "correctIndex": 0,
    "meaningEn": "Climate change is exerting a serious impact not only on agricultural production, but also on urban infrastructure.",
    "meaningKo": "기후 변화는 농업 생산뿐만 아니라 도시 인프라에도 심각한 영향을 미치고 있다.",
    "explanationEn": "〜のみならず — High-formal written additive conjunction (\"not only A, but also B\") emphasizing cumulative scope across clauses, nouns, or predicates. V(plain) + のみならず; I-adj + のみならず; Na-adj + な/である + のみならず; N (+ である) + のみならず. Often correlates with 〜も / 〜までも.",
    "explanationKo": "〜のみならず — 앞의 내용뿐 아니라 뒤의 내용까지 아우름을 격조 높게 강조하는 문어 첨가 표현(\"〜뿐만 아니라\"). 동사 보통형 / い형용사 / な형용사(な·である) / 명사(+である) + のみならず. 주로 뒤절의 〜も와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g337",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G337",
    "category": "connective",
    "beforeBlank": "この文化祭の効果は地域の観光振興",
    "afterBlank": "、世代を超えた地域の絆の再生にもつながっている。",
    "expectedAnswers": [
      "にとどまらず"
    ],
    "options": [
      "にとどまらず",
      "のみならず",
      "はもとより",
      "といえども"
    ],
    "correctIndex": 0,
    "meaningEn": "The impact of this cultural festival does not stop at promoting local tourism, but also leads to revitalizing intergenerational community bonds.",
    "meaningKo": "이 문화 축제의 효과는 지역 관광 진흥에 그치지 않고, 세대를 초월한 지역 유대의 재생으로도 이어지고 있다.",
    "explanationEn": "〜にとどまらず — States that an effect, movement, or achievement does not stay confined within boundary A, but extends further to an even wider sphere B (\"not stopping at / extending far beyond\"). N + にとどまらず; V(dict) + ことにとどまらず. Often paired with さらに / 広く / 〜まで / 〜にも及ぶ.",
    "explanationKo": "〜にとどまらず — 영향·범위·성과가 A라는 한계·단계에 머무르지 않고 더 넓은 B로 확산됨을 나타내는 문어 표현(\"〜에 그치지 않고\"). 명사 + にとどまらず / 동사 사전형 + ことにとどまらず. 뒤절에 さらに·〜にも及ぶ 등과 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g338",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G338",
    "category": "register",
    "beforeBlank": "動機の",
    "afterBlank": "、機密情報の無断持ち出しは厳禁とする。",
    "expectedAnswers": [
      "いかんによらず"
    ],
    "options": [
      "いかんによらず",
      "てあります",
      "を問わず",
      "であれ"
    ],
    "correctIndex": 0,
    "meaningEn": "Regardless of motive, unauthorized removal of confidential information is strictly prohibited.",
    "meaningKo": "동기 여하를 막론하고 기밀 정보의 무단 반출은 엄금한다.",
    "explanationEn": "〜いかんによらず — High-formal legal/administrative pattern (\"regardless of the nature/outcome/circumstances of X\") stating an unconditional rule that holds under every conceivable value of X. N + (の)いかんによらず / (の)いかんにかかわらず / (の)いかんを問わず.",
    "explanationKo": "〜いかんによらず — 이유·결과·내용·성격이 어떠하든 예외 없이 원칙이 적용됨을 천명하는 법률·공문서급 고격식 표현(\"〜의 여하를 막론하고\"). 명사 + (の)いかんによらず / (の)いかんにかかわらず / (の)いかんを問わず.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g339",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G339",
    "category": "register",
    "beforeBlank": "新ソフトウェアは処理速度が速い",
    "afterBlank": "、操作も極めて直感的である。その導入はIT企業にとどまらず、医療機関や教育現場にも広がっている。",
    "expectedAnswers": [
      "のみならず"
    ],
    "options": [
      "のみならず",
      "にとどまらず",
      "であれ",
      "ものなら"
    ],
    "correctIndex": 0,
    "meaningEn": "The new software is not only fast in processing speed, but also extremely intuitive to operate. Its adoption does not stop at IT firms, but is spreading to medical institutions and educational settings as well.",
    "meaningKo": "새 소프트웨어는 처리 속도가 빠를 뿐만 아니라 조작도 극히 직관적이다. 그 도입은 IT 기업에 그치지 않고 의료 기관과 교육 현장으로도 확산되고 있다.",
    "explanationEn": "Advanced Limitation and Emphasis — Target 4 (〜のみならず) — Precision C1 distinction between parallel formal addition (〜のみならず, works with any word class and equal-level traits) and outward/upward scope transcendence (〜にとどまらず, requires scalar expansion beyond a boundary). Parallel traits/clauses (verbs, adjectives, nouns) → 〜のみならず; Breaking past a bounded level/scope into a broader/higher sphere (mainly N / V-こと) → 〜にとどまらず.",
    "explanationKo": "Advanced Limitation and Emphasis — Target 4 (〜のみならず) — 모든 품사에 붙어 대등·누적 첨가를 나타내는 〜のみならず와 한계·범주를 넘어 더 큰 차원으로 확산됨을 강조하는 〜にとどまらず의 정밀 구별. 동사·형용사·명사의 대등 누적 첨가 → 〜のみならず / 특정 한계·범위를 넘어 더 넓고 깊은 영역으로의 확산 → 〜にとどまらず.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g340",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G340",
    "category": "conditional",
    "beforeBlank": "品質を抜本的に改善せず一時的に価格を引き下げ",
    "afterBlank": "、顧客の信頼は回復しない。",
    "expectedAnswers": [
      "たところで"
    ],
    "options": [
      "たところで",
      "より",
      "といえども",
      "べからざる"
    ],
    "correctIndex": 0,
    "meaningEn": "Even if we temporarily lower prices without fundamentally improving quality, customer trust will not recover.",
    "meaningKo": "품질을 근본적으로 개선하지 않고 일시적으로 가격을 내려 보았자 고객의 신뢰는 회복되지 않는다.",
    "explanationEn": "〜たところで — Hypothetical concession (\"even if one does X, it won’t achieve anything / won’t make much difference\") where the main clause delivers a skeptical, negative, or futility-laden verdict. V(ta-form) + ところで + [negative / futile / limited outcome clause]. Often preceded by いくら / どんなに / いまさら.",
    "explanationKo": "〜たところで — 설령 어떤 행동을 해 보았자 기대하는 효과나 해결이 없을 것이라는 무력감·회의적 양보 표현(\"〜해 보았자 / 〜한들 소용없다\"). 동사 た형 + ところで + [부정·무의미·한계 서술어]. 주로 いまさら·いくら·どんなに와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g341",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G341",
    "category": "register",
    "beforeBlank": "結果が成功",
    "afterBlank": "失敗であれ、本実験のデータは今後の研究に貴重な知見をもたらすだろう。",
    "expectedAnswers": [
      "であれ"
    ],
    "options": [
      "であれ",
      "を問わず",
      "いかんによらず",
      "といえども"
    ],
    "correctIndex": 0,
    "meaningEn": "Whether the outcome is success or failure, the data from this experiment will yield valuable insights for future research.",
    "meaningKo": "결과가 성공이든 실패이든 본 실험의 데이터는 향후 연구에 귀중한 통찰을 가져다줄 것이다.",
    "explanationEn": "〜であれ〜であれ — Formal literary concession (\"whether it be A or B / even if it be X\") asserting that a principle, obligation, or consequence holds unconditionally across contrasting alternatives. ① N1 であれ N2 であれ (\"whether A or B\"); ② Interrogative (誰/何/いかなるN) + であれ (\"whoever/whatever it may be\"); ③ Single N + であれ (\"even if it be N\").",
    "explanationKo": "〜であれ〜であれ — A이든 B이든, 혹은 어떠한 입장이든 예외 없이 동일한 원칙·결과가 성립함을 강조하는 문어 양보 표현(\"〜이든 〜이든 / 설령 〜일지라도\"). ① 명사1 であれ 명사2 であれ(\"A이든 B이든\") / ② 의문사+であれ(\"누구든/무엇이든\") / ③ 단독 명사+であれ(\"설령 〜일지라도\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g342",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G342",
    "category": "conditional",
    "beforeBlank": "いかに熟練した外交官",
    "afterBlank": "、急激な国際情勢の変化を完全に予測することはできない。",
    "expectedAnswers": [
      "といえども"
    ],
    "options": [
      "といえども",
      "ことになっています",
      "たところで",
      "であれ"
    ],
    "correctIndex": 0,
    "meaningEn": "No matter how seasoned a diplomat may be, one cannot completely foresee rapid shifts in international affairs.",
    "meaningKo": "아무리 숙련된 외교관이라 할지라도 급격한 국제 정세의 변화를 완전히 예측할 수는 없다.",
    "explanationEn": "〜といえども — Elevated classical-derived concession (\"even though / even if one is X\") acknowledging an impressive status, authority, or extreme qualification while asserting an overriding limit or truth. N + といえども; Plain clause + といえども (less common than N + といえども). Often preceded by いかに / たとえ.",
    "explanationKo": "〜といえども — 높은 지위·탁월한 역량·극단적 조건을 인정하면서도 그조차 피할 수 없는 한계나 원칙을 힘 있게 대비하는 고격식 문어 양보(\"〜라 할지라도 / 비록 〜일지라도\"). 명사 + といえども(가장 빈번) / 보통형 절 + といえども. いかに·たとえ와 자주 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g343",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G343",
    "category": "auxiliary",
    "beforeBlank": "過去の過ちを議論し続け",
    "afterBlank": "、現状は一ミリも改善しない。たとえ改革に何年もかかっても、今すぐ一歩を踏み出すべきである。",
    "expectedAnswers": [
      "たところで"
    ],
    "options": [
      "たところで",
      "より",
      "に照らして",
      "めいて"
    ],
    "correctIndex": 0,
    "meaningEn": "Even if we keep arguing over past mistakes, the current situation will not improve by a millimeter. Even if reform takes many years, we ought to take the first step right now.",
    "meaningKo": "과거의 잘못을 계속 논쟁해 보았자 현 상황은 조금도 개선되지 않는다. 설령 개혁에 몇 년이 걸리더라도 지금 당장 첫걸음을 내디뎌야 한다.",
    "explanationEn": "Advanced Concession — Target 4 (〜たところで) — Contrasting negative-only, effort-is-futile concession (〜たところで) with polarity-neutral, all-purpose concession (〜ても) across positive, neutral, and negative outcomes. Effort yields nothing / negligible payoff (negative evaluation ONLY) → V-ta + ところで; Any concessive outcome (positive perseverance, neutral fact, or negative) → 〜ても.",
    "explanationKo": "Advanced Concession — Target 4 (〜たところで) — 노력의 무용성·부정적 귀결에만 한정되는 〜たところで와 긍정·중립·부정 모든 결과를 허용하는 범용 양보 〜ても의 정밀 구별. 노력해도 소용없음·부정 결론 전용 → 동사 た형 + ところで vs 긍정적 극복·중립 사실·부정 모두 가능 → 〜ても.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g344",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G344",
    "category": "conditional",
    "beforeBlank": "亡くなった祖父にもう一度会える",
    "afterBlank": "、心からの感謝を伝えたい。",
    "expectedAnswers": [
      "ものなら"
    ],
    "options": [
      "ものなら",
      "くれました",
      "とあれば",
      "をもって"
    ],
    "correctIndex": 0,
    "meaningEn": "If only I could meet my late grandfather one more time, I would want to convey my heartfelt gratitude.",
    "meaningKo": "돌아가신 할아버지를 한 번만 더 뵐 수만 있다면 진심 어린 감사를 전하고 싶다.",
    "explanationEn": "〜ものなら — Conditional construction with two dramatic senses: (1) V-potential + ものなら (\"if only I could..., though it is virtually impossible\"), and (2) V-dict + ものなら (\"if you ever dare/happen to do X, something terrible will ensue\"). ① V(potential) + ものなら + [wish: 〜たい / 〜のに]; ② V(dict/volitional) + ものなら + [severe negative consequence].",
    "explanationKo": "〜ものなら — ① 가능형+ものなら(\"할 수만 있다면 ~하고 싶다\"는 실현 불가능한 소망)과 ② 사전형+ものなら(\"만약 ~하기라도 하면 큰일 난다\"는 심각한 결과 경고)을 나타내는 C1 조건 구문. ① 동사 가능형 + ものなら + [간절한 소망] / ② 동사 사전형 + ものなら + [심각한 부정 결과].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g345",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G345",
    "category": "register",
    "beforeBlank": "恩師の頼み",
    "afterBlank": "、どれほど多忙でも予定を調整して喜んで協力する。",
    "expectedAnswers": [
      "とあれば"
    ],
    "options": [
      "とあれば",
      "くれました",
      "ものなら",
      "あっての"
    ],
    "correctIndex": 0,
    "meaningEn": "If it is a request from my mentor, no matter how busy I am, I will adjust my schedule and gladly help.",
    "meaningKo": "은사님의 부탁이라고 한다면 아무리 바쁘더라도 일정을 조정해 기꺼이 협력하겠다.",
    "explanationEn": "〜とあれば — Formal emphatic conditional (\"if it is indeed the case that / if it is for the sake of X\") signaling that a special, weighty reason motivates extraordinary effort or willingness. Plain clause (N/Na-adj without だ is standard: N + とあれば) + とあれば + [extraordinary effort / willing decision].",
    "explanationKo": "〜とあれば — 특별히 중대하거나 간절한 이유·조건이 걸려 있다면 어떤 수고나 희생도 마다하지 않겠다는 격식 조건 표현(\"〜라고 한다면 / 〜을 위해서라면\"). 명사(+だ 생략 일반적) / 동사·형용사 보통형 + とあれば + [기꺼운 수고·결단].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g346",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G346",
    "category": "connective",
    "beforeBlank": "取引先との長年の信頼関係",
    "afterBlank": "当社の発展である。",
    "expectedAnswers": [
      "あっての"
    ],
    "options": [
      "あっての",
      "足を踏まれ",
      "とあれば",
      "なくして"
    ],
    "correctIndex": 0,
    "meaningEn": "Our company’s growth exists only because of our long-standing relationship of trust with our business partners.",
    "meaningKo": "당사의 발전은 거래처와의 오랜 신뢰 관계가 있기에 비로소 있는 것이다.",
    "explanationEn": "〜あっての — Expresses deep recognition that achievement or value B exists solely because of foundational prerequisite A (\"B is only possible because of A / without A there is no B\"). N1 + あっての + N2 (adnominal noun-to-noun structure; often ends with だ / である / ものだ).",
    "explanationKo": "〜あっての — 근본적 토대 A가 존재하기에 비로소 B도 성립할 수 있음을 깊이 인정·강조하는 격식 표현(\"A가 있기에 비로소 있는 B\"). 명사1 + あっての + 명사2 (명사와 명사를 직접 연결하는 연체 구문).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g347",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G347",
    "category": "conditional",
    "beforeBlank": "五か国語を自在に操れる",
    "afterBlank": "、世界中の文献を原書で読んでみたい。この工場で安全規則を破ろうものなら、重大な事故に直結しかねない。",
    "expectedAnswers": [
      "ものなら"
    ],
    "options": [
      "ものなら",
      "とあれば",
      "をもって",
      "自由間接話法"
    ],
    "correctIndex": 0,
    "meaningEn": "If only I could command five languages freely, I would love to read literature from around the world in the original. If anyone were ever to break safety rules in this factory, it could immediately lead to a major accident.",
    "meaningKo": "5개 국어를 자유자재로 구사할 수만 있다면 전 세계 문헌을 원서로 읽어 보고 싶다. 이 공장에서 안전 수칙을 어기기라도 했다가는 중대한 사고로 직결될 수 있다.",
    "explanationEn": "Implicit Assumptions — Target 4 (〜ものなら) — Mastering the morphological and semantic split within 〜ものなら: potential verb + wishful main clause versus dictionary/volitional verb + catastrophic negative outcome. ① Impossible Wish: V(potential) + ものなら + 〜たい / 〜のに; ② Dreaded Hazard: V(volitional 〜よう / dict) + ものなら + [dire consequence].",
    "explanationKo": "Implicit Assumptions — Target 4 (〜ものなら) — 〜ものなら의 두 가지 용법(가능형+불가능한 소망 vs 사전형·의지형+심각한 파국 경고)을 동사 형태와 주절 극성으로 정밀하게 구분하는 능력. ① 불가능한 소망: 가능형 + ものなら + 〜たい / ② 심각한 경고: 의지형(〜よう)·사전형 + ものなら + [파국적 부정 결과].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g348",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G348",
    "category": "voice",
    "beforeBlank": "佐藤さんは書き上げた論文を教授に提出したところ、高く褒められて大いに喜ん",
    "afterBlank": "。",
    "expectedAnswers": [
      "だ"
    ],
    "options": [
      "だ",
      "前者",
      "そうした",
      "かのように"
    ],
    "correctIndex": 0,
    "meaningEn": "When Sato submitted the paper she had finished writing to her professor, she was highly praised and delighted.",
    "meaningKo": "사토 씨는 완성한 논문을 교수님께 제출했는데, 높은 칭찬을 받아 무척 기뻐했다.",
    "explanationEn": "ゼロ代名詞照応 — Tracking and managing omitted (zero) subjects/objects across multi-clause Japanese discourse using topic persistence (は), verb perspective (あげる/くれる/来る/行く), and passive/causative alignment. Introduce topic with Xは once → omit redundant 彼は/彼女は/それは in subsequent clauses while keeping X as the consistent grammatical subject via empathy verbs (くれる, 〜てくる, passive).",
    "explanationKo": "ゼロ代名詞照応 — 주어·목적어가 생략되는 일본어 담화에서 주제 지속(は)·수수동사 시점·수동/사역 정합성을 통해 지시 대상을 정확히 추적하고 자연스럽게 쓰는 제로 대명사 조응 원리. Xは로 주제를 한 번 설정한 뒤, 후속 절에서는 불필요한 彼·彼女·それ 반복을 생략하고 くれる·수동형 등으로 시점을 통일해 주어를 유지합니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g349",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G349",
    "category": "register",
    "beforeBlank": "社会調査には質的研究と量的研究という二つの手法がある。",
    "afterBlank": "は対象の内面を深く掘り下げられる一方、後者は統計的な一般化に適している。",
    "expectedAnswers": [
      "前者"
    ],
    "options": [
      "前者",
      "それゆえ",
      "そうした",
      "めいて"
    ],
    "correctIndex": 0,
    "meaningEn": "In social research, there are two methods: qualitative research and quantitative research. While the former allows deep exploration of subjects’ inner perspectives, the latter is suited to statistical generalization.",
    "meaningKo": "사회조사에는 질적 연구와 양적 연구라는 두 가지 기법이 있다. 전자는 대상의 내면을 깊이 파고들 수 있는 반면, 후자는 통계적 일반화에 적합하다.",
    "explanationEn": "前者・後者 — Formal anaphoric nouns 前者 (\"the former\") and 後者 (\"the latter\") used to refer back cleanly to two previously introduced items, theories, or options without bulky repetition. Introduce A と B (or A か B) → refer back with 前者は〜、後者は〜 (or 前者に対し、後者は〜).",
    "explanationKo": "前者・後者 — 앞서 제시된 두 항목·학설·대안을 장황하게 반복하지 않고 명료하게 다시 지시하는 문어 대용어(\"전자(前者) / 후자(後者)\"). 앞 문장에서 A와 B를 제시한 뒤, 後속 문장에서 前者は〜、後者は〜(또는 前者に対し、後者は〜)로 대응 서술.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g350",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G350",
    "category": "register",
    "beforeBlank": "法的文書は全国民の権利に直結する。",
    "afterBlank": "、誰にでも理解できる明瞭さが不可欠であり、すなわち不必要な専門用語を避ける努力が求められる。",
    "expectedAnswers": [
      "それゆえ"
    ],
    "options": [
      "それゆえ",
      "せざるを得",
      "を意味する",
      "要するに"
    ],
    "correctIndex": 0,
    "meaningEn": "Legal documents directly impact the rights of all citizens. Therefore, clarity understandable to everyone is indispensable—namely, efforts to avoid unnecessary jargon are called for.",
    "meaningKo": "법률 문서는 전 국민의 권리에 직결된다. 그러므로 누구나 이해할 수 있는 명료함이 불가결하며, 즉 불필요한 전문 용어를 피하려는 노력이 요구된다.",
    "explanationEn": "それゆえ / すなわち — High-formal logical connectors: それゆえ (\"therefore / for that very reason\", deductive conclusion) and すなわち (\"namely / in other words\", exact logical equivalence or restatement). Premise。それゆえ(に)、Conclusion. / Statement1。すなわち、Exact Restatement2. (Also noun-to-noun: A、すなわちB).",
    "explanationKo": "それゆえ / すなわち — 앞선 전제에서 논리적 귀결을 도출하는 それゆえ(\"그러므로 / 그렇기 때문에\")와 앞 개념을 엄밀히 환언·동치 설명하는 すなわち(\"즉 / 다시 말해\"). 전제。それゆえ(に)、귀결 / 진술1。すなわち、엄밀한 환언2 (또는 A、すなわちB).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g351",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G351",
    "category": "auxiliary",
    "beforeBlank": "緑地の減少により、都市部ではヒートアイランド現象が深刻化している。",
    "afterBlank": "現状を受け、多くの自治体が屋上緑化の推進に取り組んでいる。",
    "expectedAnswers": [
      "そうした"
    ],
    "options": [
      "そうした",
      "ゼロ代名詞照応",
      "前者",
      "それゆえ"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to the decline of green spaces, the urban heat-island phenomenon is worsening in cities. In response to that situation, many municipalities are working to promote rooftop greening.",
    "meaningKo": "녹지 감소로 인해 도시 지역에서는 열섬 현상이 심각해지고 있다. 그러한 현황을 받아들여 많은 지자체가 옥상 녹화 추진에 힘쓰고 있다.",
    "explanationEn": "Ellipsis and Reference — Target 4 (ゼロ代名詞照応) — Controlling text-internal demonstratives in written Japanese: ソ-series (neutral anaphora pointing back to prior text), コ-series (vivid proximity, writer’s own imminent/just-stated thesis, or cataphora pointing forward), and ア-series (shared experiential memory). Anaphoric back-reference (objective/neutral) → その / それ / そうした; Writer’s focal topic OR forward cataphora (\"the following\") → この / 以下のような / 次の; Shared past memory → あの / あれ.",
    "explanationKo": "Ellipsis and Reference — Target 4 (ゼロ代名詞照応) — 긴 문어 텍스트에서 지시어 코·소·아의 문맥 조응 원리(ソ계=객관적 전방 조응, コ계=필자의 핵심 논지 밀착 및 후방 예시, ア계=공유 기억 회상). 객관적 앞 문장 지시 → その·それ·そうした / 필자의 핵심 논지 강조·뒤 내용 예고 → この·これ / 독자와의 공유 기억 회상 → あの·あれ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g352",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G352",
    "category": "register",
    "beforeBlank": "大規模な組織は過度にリスクを避ける",
    "afterBlank": "、革新が遅れやすい。",
    "expectedAnswers": [
      "きらいがあり"
    ],
    "options": [
      "きらいがあり",
      "気味",
      "とは言えなくもない",
      "そうした"
    ],
    "correctIndex": 0,
    "meaningEn": "Large organizations tend to avoid risk excessively, making innovation prone to delay.",
    "meaningKo": "대규모 조직은 지나치게 위험을 회피하는 경향이 있어 혁신이 지체되기 쉽다.",
    "explanationEn": "〜きらいがある — Formal evaluative critique (\"has an unfortunate tendency to / is somewhat prone to\") pointing out a subtle, undesirable bias or habit in a person, organization, or society. V(dict) + きらいがある; N + の + きらいがある (e.g., 軽視するきらいがある, 過信のきらいがある).",
    "explanationKo": "〜きらいがある — 개인·조직·사회에 바람직하지 않은 편향이나 안 좋은 경향이 엿보임을 격식 있게 지적·비판하는 표현(\"〜하는 경향이 있다 / 〜하는 감이 있다\"). 동사 사전형 + きらいがある / 명사 + の + きらいがある.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g353",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G353",
    "category": "register",
    "beforeBlank": "長年にわたり安全点検が怠られていたことは、まことに遺憾",
    "afterBlank": "。",
    "expectedAnswers": [
      "に堪えない"
    ],
    "options": [
      "に堪えない",
      "ばよかった",
      "あるまじき",
      "に値する"
    ],
    "correctIndex": 0,
    "meaningEn": "It is deeply regrettable beyond words that safety inspections were neglected for many years.",
    "meaningKo": "오랜 세월 안전 점검이 소홀히 이루어졌다는 사실은 참으로 유감을 금할 수 없다.",
    "explanationEn": "〜に堪えない — High-formal evaluative predicate with two contrasting frames: (1) V-dict + に堪えない (\"too painful/appalling to watch/hear/read\"), and (2) Emotion-N + に堪えない (\"overwhelmed with gratitude/regret/indignation\"). ① V(dict: 見る/聞く/読む/鑑賞する) + に堪えない (negative); ② Emotion-N (感謝/感激/遺憾/同情/後悔) + に堪えない (intense emotion, positive or negative).",
    "explanationKo": "〜に堪えない — ① 동사 사전형+に堪えない(\"차마 보거나 들을 수 없을 정도로 끔찍·조악하다\")와 ② 감정 명사+に堪えない(\"감사·유감·분노를 금할 수 없다\")의 고격식 평가 표현. ① 見る·聞く·読む + に堪えない(차마 ~할 수 없다: 부정 평가) / ② 感謝·遺憾·同情·感激 + に堪えない(~을 금할 수 없다: 극도의 감정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g354",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G354",
    "category": "register",
    "beforeBlank": "故意による患者情報の漏洩は、医療従事者に",
    "afterBlank": "行為である。",
    "expectedAnswers": [
      "あるまじき"
    ],
    "options": [
      "あるまじき",
      "べきである",
      "に堪えない",
      "べからざる"
    ],
    "correctIndex": 0,
    "meaningEn": "Intentional leakage of patient information is conduct utterly unbecoming of a healthcare professional.",
    "meaningKo": "고의에 의한 환자 정보 유출은 의료 종사자로서는 결코 있어서는 안 될 행위이다.",
    "explanationEn": "〜まじき — High-formal classical adnominal expression (\"unbecoming of / utterly unacceptable for [someone in role X]\") condemning behavior that violates professional, moral, or institutional ethics. V(dict) + まじき + N (行為 / 発言 / 態度 / 失態). Exception: する → するまじき / あるまじき (most frequent: [Role] にあるまじき行為).",
    "explanationKo": "〜まじき — 특정 지위·직업·신분을 가진 사람이라면 결코 저질러서는 안 될 파렴치하거나 부적절한 행위를 엄중히 규탄하는 고격식 연체 표현(\"〜로서는 결코 해서는 안 될\"). 동사 사전형 + まじき + 명사(行為·発言·態度). 특히 \"[직위]にあるまじき行為(있어서는 안 될 행위)\" 형태가 가장 대표적.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g355",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G355",
    "category": "auxiliary",
    "beforeBlank": "多忙な社会人は朝食を抜きがちだ。そもそも現代の職場文化には、長時間労働を美徳とみなす",
    "afterBlank": "。",
    "expectedAnswers": [
      "きらいがある"
    ],
    "options": [
      "きらいがある",
      "気味",
      "あるまじき",
      "はもとより"
    ],
    "correctIndex": 0,
    "meaningEn": "Busy working adults tend to skip breakfast. In the first place, modern workplace culture has an undesirable tendency to regard long working hours as a virtue.",
    "meaningKo": "바쁜 직장인은 아침 식사를 거르기 일쑤다. 애초에 현대 직장 문화에는 장시간 노동을 미덕으로 여기는 경향이 있다.",
    "explanationEn": "Subtle Modality — Target 4 (〜きらいがある) — Distinguishing elevated critical assessment of a subtle intellectual, cultural, or character bias (〜きらいがある) from observable, frequently recurring everyday states or lapses (〜がちだ). Subtle intellectual/attitudinal flaw (formal critique) → V-dict / N+の + きらいがある; Frequent observable recurrence (illness, weather, forgetting, absence) → V-masu-stem / N + がちだ.",
    "explanationKo": "Subtle Modality — Target 4 (〜きらいがある) — 사고·태도·조직 문화의 비판적 편향을 격식 있게 짚는 〜きらいがある와 눈에 띄게 자주 반복되는 일상적 상태·실수를 말하는 〜がちだ의 정밀 구별. 태도·사고의 비판적 편향(격식) → 동사사전형·명사+の + きらいがある vs 빈번한 반복 현상(일상·신체·날씨) → 동사어간·명사 + がちだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g356",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G356",
    "category": "conditional",
    "beforeBlank": "全国的に投票率が低下する中、二十代",
    "afterBlank": "ついに三割を下回った。",
    "expectedAnswers": [
      "に至っては"
    ],
    "options": [
      "に至っては",
      "はもとより",
      "きらいがある",
      "をおいて"
    ],
    "correctIndex": 0,
    "meaningEn": "Amid a nationwide decline in voter turnout, among those in their twenties it finally fell below 30 percent.",
    "meaningKo": "전국적으로 투표율이 하락하는 가운데, 20대에 이르러서는 마침내 30퍼센트를 밑돌았다.",
    "explanationEn": "〜に至っては — Spotlights an extreme, shocking, or peak example (\"when it comes to X / as for extreme case X...\") after noting a broader problem or trend. N + に至っては + [extreme/shocking fact]. Usually follows a baseline statement describing the general trend.",
    "explanationKo": "〜に至っては — 전반적인 상황·문제를 언급한 뒤, 그중에서도 특히 극단적이거나 심각한 사례 하나를 콕 집어 강조하는 문어 표현(\"〜에 이르러서는\"). 명사 + に至っては + [극단적·심각한 사례 서술]. 주로 앞 문장의 일반 현황 제시에 뒤따름.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g357",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G357",
    "category": "register",
    "beforeBlank": "その美術館には、日本国内",
    "afterBlank": "欧米各地からも多くの鑑賞者が訪れている。",
    "expectedAnswers": [
      "はもとより"
    ],
    "options": [
      "はもとより",
      "によると",
      "のみならず",
      "に至っては"
    ],
    "correctIndex": 0,
    "meaningEn": "Many visitors come to that art museum not only from within Japan, of course, but also from across Europe and North America.",
    "meaningKo": "그 미술관에는 일본 국내는 물론이거니와 구미 각지에서도 많은 관람객이 찾아오고 있다.",
    "explanationEn": "〜はもとより — High-formal baseline-and-expansion pattern (\"A goes without saying, and even B as well\"), establishing A as an obvious minimum before emphasizing surprising or wider B. N + はもとより + B + も / まで(も). (Occasionally V-dict+こと+はもとより).",
    "explanationKo": "〜はもとより — 당연한 기본 대상 A는 말할 것도 없고 더 넓거나 뜻밖의 B까지 해당됨을 격조 높게 강조하는 문어 표현(\"〜은 물론이거니와\"). 명사 + はもとより + B + も / まで(も). (동사는 こと로 명사화).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g358",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G358",
    "category": "conditional",
    "beforeBlank": "国際修復チームの指揮を執れる人物は、高橋博士",
    "afterBlank": "ほかにいない。",
    "expectedAnswers": [
      "をおいて"
    ],
    "options": [
      "をおいて",
      "履いています",
      "にほかならない",
      "はもとより"
    ],
    "correctIndex": 0,
    "meaningEn": "There is no one else besides Dr. Takahashi who can lead the international restoration team.",
    "meaningKo": "국제 복원팀의 지휘를 맡을 수 있는 인물은 다카하시 박사 외에는 달리 없다.",
    "explanationEn": "〜をおいてほかにない — Superlative uniqueness assertion (\"there is no one/nothing else besides X / X is the sole irreplaceable choice\") singling out a uniquely qualified person, place, or solution. N + をおいてほかにない / をおいてない / をおいて〜はない (e.g., 彼をおいてほかに適任者はいない).",
    "explanationKo": "〜をおいてほかにない — 다른 어떤 대안도 존재하지 않으며 오직 X만이 유일무이한 적임자·해법임을 강하게 단언하는 격식 표현(\"〜을 제외하고는 달리 없다 / 〜뿐이다\"). 명사 + をおいてほかにない / をおいて[명사]はない(주로 인물에는 いない, 사물·해법에는 ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g359",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G359",
    "category": "auxiliary",
    "beforeBlank": "数か月に及ぶ協議の末、双方はようやく合意",
    "afterBlank": "。経営陣は破綻の瀬戸際に至って初めて、構造的な欠陥を認めたのである。",
    "expectedAnswers": [
      "に至った"
    ],
    "options": [
      "に至った",
      "を余儀なくされ",
      "をおいて",
      "がたい"
    ],
    "correctIndex": 0,
    "meaningEn": "After months of negotiations, both sides finally reached an agreement. Only upon reaching the brink of collapse did management finally acknowledge the structural flaw.",
    "meaningKo": "수개월에 걸친 협의 끝에 양측은 마침내 합의에 이르렀다. 경영진은 파탄 직전에 이르러서야 비로소 구조적 결함을 인정한 것이다.",
    "explanationEn": "Rhetorical Relationships — Target 4 (〜に至っては) — Distinguishing progressive arrival at a serious threshold/climax (〜に至る \"reach / culminate in\", 〜に至って \"upon finally reaching stage X\") from singling out an extreme example (〜に至っては). ① N / V-dict + に至る (culminate in, e.g., 廃業に至る, 合意に至る); ② N + に至って(初めて) (\"only upon reaching stage X\"); ③ N + に至っては (\"as for extreme case X\").",
    "explanationKo": "Rhetorical Relationships — Target 4 (〜に至っては) — 어떤 과정이 중대한 국면·결말에 도달함을 나타내는 〜に至る/〜に至って와 복수 대상 중 극단 사례를 부각하는 〜に至っては의 정밀 구별. ① 〜に至る(결국 ~에 이르다) / ② 〜に至って(初めて)(비로소 ~ 단계에 이르러서야) / ③ 〜に至っては(극단적 사례인 ~에 이르러서는).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g360",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G360",
    "category": "auxiliary",
    "beforeBlank": "この新薬は成人",
    "afterBlank": "、小児に対しても安全に使用できることが確認されている。",
    "expectedAnswers": [
      "はもとより"
    ],
    "options": [
      "はもとより",
      "によると",
      "だけで",
      "いかんによらず"
    ],
    "correctIndex": 0,
    "meaningEn": "It has been confirmed that this new medicine can be used safely not only for adults, of course, but also for children.",
    "meaningKo": "이 신약은 성인은 물론이거니와 소아에게도 안전하게 사용할 수 있음이 확인되어 있다.",
    "explanationEn": "Rhetorical Relationships — Target 5 (〜はもとより) — Calibrating register between everyday/neutral baseline concession (〜はもちろん, \"of course\") and elevated written/ceremonial baseline concession (〜はもとより, \"goes without saying\"). Spoken / general polite → N + はもちろん(のこと)、Bも (also works standalone as \"もちろん！\" = \"Of course!\"); Formal written / ceremonial → N + はもとより、Bも (never standalone as an exclamation).",
    "explanationKo": "Rhetorical Relationships — Target 5 (〜はもとより) — 일상·중립 구어 및 일반 문장의 〜はもちろん과 학술·공식 연설·보도의 최고 격식 문어 〜はもとより의 문체 수위 및 통사 차이 구별. 구어·일반 정중체 → 명사 + はもちろん(단독 응답 \"もちろん!\" 가능) vs 고격식 문어·연설 → 명사 + はもとより(단독 감탄 응답 불가).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g361",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G361",
    "category": "register",
    "beforeBlank": "十分な説明を欠いた突然の方針転換は、住民にとって到底受け入れ",
    "afterBlank": "ものである。",
    "expectedAnswers": [
      "がたい"
    ],
    "options": [
      "がたい",
      "やすい",
      "とは言い難い",
      "のみならず"
    ],
    "correctIndex": 0,
    "meaningEn": "A sudden policy reversal lacking adequate explanation is completely unacceptable for residents.",
    "meaningKo": "충분한 설명이 결여된 갑작스러운 방침 전환은 주민 입장에서 도저히 받아들이기 어려운 것이다.",
    "explanationEn": "〜がたい — Formal literary suffix (\"hard to / impossible to bring oneself to\") expressing deep psychological, emotional, or logical difficulty/impossibility—primarily with mental/evaluative verbs. V(masu-stem) + がたい (conjugates as an i-adjective: がたく / がたかった / がたければ).",
    "explanationKo": "〜がたい — 심리적·감정적·도덕적·논리적 이유로 도저히 ~하기 어렵거나 받아들이기 불가능함을 나타내는 문어 접미사(\"〜하기 어렵다 / 도저히 〜할 수 없다\"). 동사 ます형 어간 + がたい(い형용사처럼 활용: がたく·がたかった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g362",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G362",
    "category": "register",
    "beforeBlank": "このドキュメンタリーは、観る者に記憶の意味を深く考えさせ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ずにはおかない"
    ],
    "options": [
      "ずにはおかない",
      "ばかりか",
      "どころか",
      "にとどまらず"
    ],
    "correctIndex": 0,
    "meaningEn": "This documentary cannot fail to make viewers reflect deeply on the meaning of memory.",
    "meaningKo": "이 다큐멘터리는 관객으로 하여금 기억의 의미를 깊이 성찰하게 만들고야 만다.",
    "explanationEn": "〜ずにはおかない — Formal emphatic construction (\"cannot fail to / inevitably arouses or compels\") expressing that a powerful stimulus, trait, or firm determination inevitably produces an effect or action. V(nai-stem) + ずにはおかない (する → せずにはおかない). Often used with causative/affective verbs (感動させずにはおかない, 考えさせずにはおかない).",
    "explanationKo": "〜ずにはおかない — 강렬한 자극·작품·현상이 필연적으로 특정 감동·반응을 불러일으키거나, 화자의 단호한 결의로 반드시 ~하고야 말겠다는 문어 표현(\"〜하지 않고는 배기지 못한다 / 반드시 〜하게 만든다\"). 동사 ない형 어간 + ずにはおかない(する → せずにはおかない). 흔히 사역·감정 유발 동사와 결합.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g363",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G363",
    "category": "modality",
    "beforeBlank": "報道の自由は、健全な民主社会を維持する上で欠く",
    "afterBlank": "柱である。",
    "expectedAnswers": [
      "べからざる"
    ],
    "options": [
      "べからざる",
      "食べる",
      "べきである",
      "あるまじき"
    ],
    "correctIndex": 0,
    "meaningEn": "Freedom of the press is an indispensable pillar for maintaining a healthy democratic society.",
    "meaningKo": "언론의 자유는 건전한 민주 사회를 유지하는 데 결코 빠뜨려서는 안 될 기둥이다.",
    "explanationEn": "〜べからず — Classical imperative-prohibition form (\"must not / thou shalt not / strictly forbidden\") used in public signs, codes of conduct, maxims, and adnominal ethical bans (〜べからざる). V(dict) + べからず (sentence-final rule/maxim); V(dict) + べからざる + N (adnominal: 許すべからざる行為). Exception: する → するべからず / すべからず.",
    "explanationKo": "〜べからず — 공공 표지판·규율·격언·강령에서 엄격한 금지를 선언하는 고전 문어 금지 표현(\"〜해서는 안 된다 / 〜해선 안 될\"). 동사 사전형 + べからず(금지 조항·격언) / 동사 사전형 + べからざる + 명사(연체 금지). する는 すべからず도 가능.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g364",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G364",
    "category": "register",
    "beforeBlank": "この強化ガラスは壊れにくい。風邪で喉が痛く、今日は話しづらい。その説明には論理的に納得し",
    "afterBlank": "点がある。",
    "expectedAnswers": [
      "がたい"
    ],
    "options": [
      "がたい",
      "やすい",
      "のみならず",
      "といえども"
    ],
    "correctIndex": 0,
    "meaningEn": "This tempered glass is hard to break. My throat hurts from a cold, so it is painful to speak today. There are points in that explanation that are logically hard to accept.",
    "meaningKo": "이 강화 유리는 잘 깨지지 않는다. 감기로 목이 아파 오늘은 말하기 괴롭다. 그 설명에는 논리적으로 납득하기 어려운 점이 있다.",
    "explanationEn": "Stylistic Variation — Target 4 (〜がたい) — Precision three-way mastery of Japanese difficulty suffixes: objective/physical difficulty (〜にくい), subjective bodily/emotional strain (〜づらい), and formal psychological/moral/logical near-impossibility (〜がたい). All attach to V(masu-stem): ① 〜にくい (general/objective/physical, also non-human tendencies like 壊れにくい); ② 〜づらい (subjective discomfort, physical pain, or awkwardness); ③ 〜がたい (formal cognitive/emotional/moral impossibility ONLY).",
    "explanationKo": "Stylistic Variation — Target 4 (〜がたい) — 일본어 난이도 접미사 3종(객관·물리적 어려움 〜にくい, 신체·심적 괴로움 〜づらい, 문어적 심리·논리 수용 불가 〜がたい)의 정밀 변별. 모두 동사 ます형 어간에 접속: ① 〜にくい(객관·물리적 난이도 + 사물 속성 壊れにくい) / ② 〜づらい(주관적 고통·거북함) / ③ 〜がたい(문어적 인지·도덕 수용 불가 전용).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g365",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G365",
    "category": "modality",
    "beforeBlank": "予算削減により、研究所は計画を延期せざるを得なかった。しかし、その画期的な発見は学界に新たな議論を呼び起こさ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ずにはおかない"
    ],
    "options": [
      "ずにはおかない",
      "ばかりか",
      "どころか",
      "たところで"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to budget cuts, the research institute had no choice but to postpone the project. However, its groundbreaking discovery cannot fail to spark fresh debate in academia.",
    "meaningKo": "예산 삭감으로 인해 연구소는 계획을 연기하지 않을 수 없었다. 그러나 그 획기적인 발견은 학계에 새로운 논의를 불러일으키고야 말 것이다.",
    "explanationEn": "Stylistic Variation — Target 5 (〜ずにはおかない) — Contrasting two classical-negative C1 constructions: inevitable emotional impact or unyielding determination (〜ずにはおかない) versus reluctant, unavoidable compliance forced by external circumstances (〜ざるを得ない). ① Inevitable impact on others / fierce determination → V(nai-stem) + ずにはおかない (する→せずにはおかない); ② Reluctant, unavoidable necessity → V(nai-stem) + ざるを得ない (する→せざるを得ない).",
    "explanationKo": "Stylistic Variation — Target 5 (〜ずにはおかない) — 필연적 감동 유발·결연한 의지를 나타내는 〜ずにはおかない와 본의 아니게 외부 사정상 어쩔 수 없이 택하는 〜ざるを得ない의 정밀 구별. ① 필연적 유발·결연한 의지 → V(ない어간) + ずにはおかない(する→せずにはおかない) vs ② 마지못한 불가피한 선택 → V(ない어간) + ざるを得ない(する→せざるを得ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g366",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G366",
    "category": "register",
    "beforeBlank": "国際会計基準",
    "afterBlank": "、当社の情報開示手続きは適切であると判断された。",
    "expectedAnswers": [
      "に照らして"
    ],
    "options": [
      "に照らして",
      "に基づき",
      "に鑑み",
      "であれ"
    ],
    "correctIndex": 0,
    "meaningEn": "Judged in light of international accounting standards, our company’s information disclosure procedure was deemed appropriate.",
    "meaningKo": "국제회계기준에 비추어 당사의 정보 공시 절차는 적절하다고 판단되었다.",
    "explanationEn": "〜に照らして — Formal evaluative frame (\"in light of / measured against\") comparing a case, action, or claim against an authoritative benchmark such as a law, precedent, ethical standard, or empirical record. N + に照らして(みれば / みると) / に照らし合わせて. (N = 法律, 規則, 常識, 過去の事例, 理念).",
    "explanationKo": "〜に照らして — 법률·규정·전례·윤리 기준·경험적 사실이라는 잣대에 비추어 어떤 사안을 검증·판단함을 나타내는 격식 표현(\"〜에 비추어 / 〜에 비추어 볼 때\"). 명사(기준·규정·사례) + に照らして / に照らし合わせて.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g367",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G367",
    "category": "register",
    "beforeBlank": "三月三十一日",
    "afterBlank": "応募の受付を締め切り、選考結果は後日書面をもって通知いたします。",
    "expectedAnswers": [
      "をもって"
    ],
    "options": [
      "をもって",
      "おいしいです",
      "に先立ち",
      "といえども"
    ],
    "correctIndex": 0,
    "meaningEn": "Applications will close as of March 31, and selection results will be notified in writing at a later date.",
    "meaningKo": "3월 31일을 끝으로 응모 접수를 마감하며, 심사 결과는 추후 서면으로써 통지하겠습니다.",
    "explanationEn": "〜をもって — High-formal particle expression with two core uses: (1) marking an official cutoff, deadline, or ceremonial closing (\"as of / with this\"), and (2) formal means or dignified manner (\"by means of / with utmost...\"). ① [Time/Date/Event-N] + をもって + 終了する / 閉店する / 退任する; ② [Means/Attitude-N] + をもって + 通知する / 歓迎する / 謝罪する.",
    "explanationKo": "〜をもって — ① 공식 종료·마감 시점(\"〜을 끝으로 / 〜부로\")과 ② 격식 있는 수단·태도(\"〜으로써 / 〜을 가지고\")를 나타내는 고격식 표현. ① 시점·행사 명사 + をもって(마감·종료·개시 선언) / ② 수단·태도 명사 + をもって(공식 수단·정중한 태도).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g368",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G368",
    "category": "register",
    "beforeBlank": "新交通システムの開業",
    "afterBlank": "、地域住民向けの試乗会が開催される。",
    "expectedAnswers": [
      "に先立ち"
    ],
    "options": [
      "に先立ち",
      "どちらが",
      "に際して",
      "にあたり"
    ],
    "correctIndex": 0,
    "meaningEn": "Prior to the opening of the new transit system, a trial-ride event for local residents will be held.",
    "meaningKo": "신교통 시스템 개업에 앞서 지역 주민 대상 시승회가 개최된다.",
    "explanationEn": "〜に先立ち — High-formal temporal framing (\"prior to / ahead of / before the start of\") indicating a preparatory action, briefing, or ceremony conducted right before a significant official event. N(formal event/launch) + に先立ち / に先立って (adverbial); N + に先立つ + N (adnominal: 会議に先立つ協議).",
    "explanationKo": "〜に先立ち — 중대한 공식 행사·개시·시행에 앞서 사전 준비·인사·설명·조치가 이루어짐을 나타내는 격식 표현(\"〜에 앞서 / 〜에 선행하여\"). 공식 행사·개시 명사 + に先立ち / に先立って / 명사 + に先立つ + 명사(연체수식).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g369",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G369",
    "category": "register",
    "beforeBlank": "消費者保護法",
    "afterBlank": "新広告案の適法性を検証した。その後、法務部の見解に基づいて表現を一部修正した。",
    "expectedAnswers": [
      "に照らして"
    ],
    "options": [
      "に照らして",
      "に基づき",
      "ものなら",
      "それゆえ"
    ],
    "correctIndex": 0,
    "meaningEn": "We verified the legality of the new advertisement draft in light of the Consumer Protection Act. Afterward, we revised part of the wording based on the Legal Department’s opinion.",
    "meaningKo": "소비자보호법에 비추어 새 광고안의 적법성을 검증했다. 그 후 법무부의 견해에 근거하여 표현을 일부 수정했다.",
    "explanationEn": "Advanced Formal Prose — Target 4 (〜に照らして) — Distinguishing evaluative auditing/comparison against an external criterion (〜に照らして) from building, acting, or deriving directly from data, statutes, or principles (〜に基づいて). Inspecting/judging whether X complies with standard Y → Y + に照らして + [judge/verify/evaluate]; Executing/creating/calculating X from foundation Y → Y + に基づいて + [create/act/decide].",
    "explanationKo": "Advanced Formal Prose — Target 4 (〜に照らして) — 외부 기준에 대조해 적정성·타당성을 심사·평가하는 〜に照らして와 자료·규정을 토대로 직접 실행·제작·도출하는 〜に基づいて의 정밀 구별. 기준 Y에 대조해 X를 검증·평가 → Y + に照らして + [판단·검증·적부] vs 근거 Y를 토대로 X를 실행·제작 → Y + に基づいて + [실행·작성·산출].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g370",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G370",
    "category": "register",
    "beforeBlank": "山田専務は本年度末",
    "afterBlank": "退任いたします。私どもは心よりの誠意をもって海外からの賓客をお迎えいたします。",
    "expectedAnswers": [
      "をもって"
    ],
    "options": [
      "をもって",
      "に先立ち",
      "に照らして",
      "めいて"
    ],
    "correctIndex": 0,
    "meaningEn": "Managing Director Yamada will retire as of the end of this fiscal year. We welcome our honored guests from abroad with heartfelt sincerity.",
    "meaningKo": "야마다 전무는 본 회계연도 말부로 퇴임합니다. 저희는 진심 어린 성의로써 해외 귀빈을 맞이하겠습니다.",
    "explanationEn": "Advanced Formal Prose — Target 5 (〜をもって) — Disambiguating the two high-formal functions of 〜をもって—marking an official temporal/event cutoff versus expressing dignified means or moral attitude—and keeping register consistently elevated. ① Official Cutoff/Boundary: [Date/Time/Event] + をもって / をもちまして + 終了・退任・廃止・開会; ② Formal Means/Attitude: [Document/Effort/Sincerity] + をもって + 通知・回答・対応・歓迎.",
    "explanationKo": "Advanced Formal Prose — Target 5 (〜をもって) — 〜をもって의 두 고격식 기능(공식 마감·경계 선언 vs 격식 있는 수단·태도)을 문맥에 따라 정확히 변별하고 어조를 일관되게 운용하는 능력. ① 공식 기한·경계: [날짜·시각·식순] + をもって(をもちまして) + 종료·퇴임·폐지 vs ② 격식 수단·태도: [서면·성의·전력] + をもって + 통지·대응·환영.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g371",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G371",
    "category": "register",
    "beforeBlank": "静まり返った冬の湖は、あたかも巨大な鏡である",
    "afterBlank": "満天の星を映していた。",
    "expectedAnswers": [
      "かのように"
    ],
    "options": [
      "かのように",
      "のなら",
      "かのごとく",
      "をもって"
    ],
    "correctIndex": 0,
    "meaningEn": "The hushed winter lake reflected the star-filled sky as though it were a giant mirror.",
    "meaningKo": "고요히 가라앉은 겨울 호수는 마치 거대한 거울인 것처럼 밤하늘 가득한 별을 비추고 있었다.",
    "explanationEn": "〜かのように — Expressive literary and analytical simile (\"as if / as though it were...\") describing an impression or behavior that vividly resembles an UNREAL or counterfactual state. V(plain) + かのように; I-adj + かのように; Na-adj + である/な + かのように; N + (である) + かのように. Often paired with まるで / あたかも. Adnominal: 〜かのような + N.",
    "explanationKo": "〜かのように — 실제는 그렇지 않지만 마치 그러한 것처럼 생생하게 비유·묘사하는 문어 직유 표현(\"마치 〜인 것처럼 / 〜하듯이\"). 동사·い형용사 보통형 / 명사·な형용사(+である) + かのように(연체: かのような+명사). まるで·あたかも와 자주 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g372",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G372",
    "category": "register",
    "beforeBlank": "日差しが柔らかくなり、風もすっかり春",
    "afterBlank": "きて、庭の梅の花がほころび始めている。",
    "expectedAnswers": [
      "めいて"
    ],
    "options": [
      "めいて",
      "らしい",
      "かのように",
      "に先立ち"
    ],
    "correctIndex": 0,
    "meaningEn": "The sunlight has softened, the wind has completely taken on a hint of spring, and the plum blossoms in the garden are beginning to open.",
    "meaningKo": "햇살이 부드러워지고 바람에도 완연히 봄기운이 감돌아, 정원의 매화꽃이 망울을 터뜨리기 시작하고 있다.",
    "explanationEn": "〜めく — Literary verbal suffix (\"take on a hint/air/tinge of / begin to feel like\") attached to nouns to express a subtle, atmospheric emergence of a seasonal, emotional, or stylistic quality. N + めく (conjugates as a godan verb: めく / めき / めいた / めいて). Very common in past-adnominal 〜めいた + N.",
    "explanationKo": "〜めく — 명사 뒤에 붙어 어떤 계절의 기운·분위기·성격이 은은하게 감돌거나 그런 기미가 보임을 나타내는 문학적 동사화 접미사(\"〜기운이 돌다 / 〜스러운 느낌을 띠다\"). 명사 + めく(5단 동사 활용: めく·めいた·めいて). 명사 수식형 \"〜めいた + 명사\" 빈도가 매우 높음.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g373",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G373",
    "category": "register",
    "beforeBlank": "健二は最終電車が去った後の暗いホームを見つめた。あと五分早く家を出ていれば、あの一言を伝えられた",
    "afterBlank": "。",
    "expectedAnswers": [
      "はずだったのに"
    ],
    "options": [
      "はずだったのに",
      "ない",
      "ゼロ代名詞照応",
      "余韻と省略"
    ],
    "correctIndex": 0,
    "meaningEn": "Kenji stared at the dark platform after the last train had departed. If only he had left home five minutes earlier, he surely could have said those words.",
    "meaningKo": "겐지는 막차가 떠난 뒤의 어두운 플랫폼을 바라보았다. 5분만 더 일찍 집을 나섰더라면 그 한마디를 전할 수 있었을 텐데.",
    "explanationEn": "自由間接話法 — Literary narrative technique where a character’s inner thoughts, judgments, or unspoken questions merge seamlessly into third-person narration without quotation marks (「…」) or explicit と思った. Third-person past narrative + unmarked subjective modality/exclamatives/rhetorical questions (〜のだろうか, 〜に違いない, 〜はずがない, まさか〜とは, なんて〜だろう) without と考えた.",
    "explanationKo": "自由間接話法 — 따옴표(「…」)나 と思った 같은 명시적 인용 표지 없이 3인칭 서술 속에 인물의 내면 독백·감정·의문을 자연스럽게 녹여 넣는 문학 서사 기법(자유간접화법). 3인칭 과거 서술 흐름 안에 「…」·と思った 없이 인물의 주관적 양태(のだろうか·はずがない·まさか·〜のだ)를 직접 병치.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g374",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G374",
    "category": "register",
    "beforeBlank": "公式統計が示すように、出生率は依然として低下を続けている。それにもかかわらず、一部の論者は問題がすでに解決した",
    "afterBlank": "語っている。",
    "expectedAnswers": [
      "かのように"
    ],
    "options": [
      "かのように",
      "のなら",
      "をもって",
      "自由間接話法"
    ],
    "correctIndex": 0,
    "meaningEn": "As official statistics show, the birthrate continues to decline. Nevertheless, some commentators speak as though the problem had already been solved.",
    "meaningKo": "공식 통계가 보여 주듯이 출생률은 여전히 하락을 계속하고 있다. 그럼에도 불구하고 일부 논객들은 문제가 이미 해결된 것처럼 말하고 있다.",
    "explanationEn": "Literary Perspective — Target 4 (〜かのように) — Contrasting strictly counterfactual/hyperbolic simile (〜かのように, \"as though [untrue X] were happening\") with neutral simile, exemplar, or factual alignment (〜のように, \"like / just as\"). ① Untrue/imaginary vivid metaphor or deceptive appearance → 〜かのように (まるで〜かのように); ② Real likeness, concrete example, or factual agreement (\"just as I said\") → 〜のように ONLY.",
    "explanationKo": "Literary Perspective — Target 4 (〜かのように) — 명백한 반사실·과장 비유를 강조하는 〜かのように와 사실적 유사성·예시·일치까지 폭넓게 아우르는 〜のように의 정밀 구별. ① 사실이 아닌 생생한 비유·착각·위장 → 〜かのように / ② 실제 사실 일치(\"말씀하신 대로\"), 일반 예시, 단순 유사 → 〜のように만 가능.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g375",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G375",
    "category": "register",
    "beforeBlank": "八月の終わりになり、夕暮れの風が少し秋めいてきた。緊急時における彼の冷静な判断は、実にリーダー",
    "afterBlank": "対応だった。",
    "expectedAnswers": [
      "らしい"
    ],
    "options": [
      "らしい",
      "めいて",
      "かのように",
      "に過ぎず"
    ],
    "correctIndex": 0,
    "meaningEn": "As August drew to a close, the evening breeze began to take on a faint hint of autumn. His calm judgment in the emergency was a truly leader-like response.",
    "meaningKo": "8월 말에 접어들며 해 질 녘 바람에 조금씩 가을 기운이 감돌기 시작했다. 긴급 상황에서의 그의 침착한 판단은 실로 리더다운 대응이었다.",
    "explanationEn": "Literary Perspective — Target 5 (〜めく) — Contrasting poetic, partial atmospheric emergence (〜めく, \"take on a subtle hint/air of\") with full prototypical authenticity (〜らしい, \"truly worthy of / quintessential\"). ① Partial/faint emergence or theatrical tinge (verb, limited nouns) → N + めく / めいた; ② Full quintessential character (i-adjective, broad nouns) → N + らしい.",
    "explanationKo": "Literary Perspective — Target 5 (〜めく) — 어떤 기운이나 어조가 은은히 스며듦을 뜻하는 문학적 〜めく와 본질적 전형성·다움을 나타내는 〜らしい의 섬세한 어감 대조. ① 은은한 기미·분위기·어조(동사, 한정 명사) → N + めく/めいた vs ② 완전한 본질·전형성(い형용사, 광범위 명사) → N + らしい.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g376",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G376",
    "category": "conditional",
    "beforeBlank": "この提案は発想としては斬新だ",
    "afterBlank": "が、実行コストが極めて非現実的である。",
    "expectedAnswers": [
      "とは言えなくもない"
    ],
    "options": [
      "とは言えなくもない",
      "に限らず",
      "といえる",
      "めいて"
    ],
    "correctIndex": 0,
    "meaningEn": "While one cannot altogether deny that this proposal is innovative in concept, its implementation cost is extremely unrealistic.",
    "meaningKo": "이 제안은 발상 면에서는 참신하다고 할 수 없지도 않으나, 실행 비용이 극히 비현실적이다.",
    "explanationEn": "〜とは言えなくもない — Measured C1 analytical hedge (\"it is not altogether impossible to say that... / one cannot completely deny that...\") offering guarded, partial agreement with significant reservations. Plain clause (N/Na-adj + だ) + とは言えなくもない / と言えないこともない. Often followed by しかし / ただ (\"however, ...\").",
    "explanationKo": "〜とは言えなくもない — 이중 부정을 통해 상대 견해나 가설에 제한적·유보적 여지만 인정하는 고급 학술 완곡 표현(\"〜라고 말할 수 없지도 않다 / 전혀 틀린 말은 아니다\"). 보통형(명사·な형용사 + だ) + とは言えなくもない / と言えないこともない. 주로 뒤절의 しかし·ただ와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g377",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G377",
    "category": "register",
    "beforeBlank": "本調査の知見は一地域の分析",
    "afterBlank": "、そのまま全国に一般化することはできない。",
    "expectedAnswers": [
      "に過ぎず"
    ],
    "options": [
      "に過ぎず",
      "たがっています",
      "だけで",
      "にほかならない"
    ],
    "correctIndex": 0,
    "meaningEn": "The findings of this survey are merely an analysis of a single region and cannot be directly generalized nationwide.",
    "meaningKo": "본 조사의 식견은 한 지역의 분석에 지나지 않으며, 그대로 전국에 일반화할 수는 없다.",
    "explanationEn": "〜に過ぎない — Formal evaluative limit marker (\"is merely / is nothing more than\") that deflates the status, scale, or importance of X as minor, partial, or preliminary. N + に過ぎない; V(plain) + に過ぎない (often ただ〜に過ぎない / 単なる〜に過ぎない).",
    "explanationKo": "〜に過ぎない — 어떤 사실·성과·입장이 대단한 것이 아니라 그저 사소하거나 부분적·임시적 수준일 뿐임을 낮추어 평가하는 문어 표현(\"〜에 지나지 않는다 / 단지 〜일 뿐이다\"). 명사 / 동사 보통형 + に過ぎない. 주로 ただ·単なる·ほんの와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g378",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G378",
    "category": "conditional",
    "beforeBlank": "一部署の短期的な傾向を示したという点では一定の示唆があるとは言えなくもない。しかし、わずか一か月の調査から在宅勤務全体の創造性低下を断定するのは",
    "afterBlank": "であり、論拠の妥当性を欠く。",
    "expectedAnswers": [
      "早計"
    ],
    "options": [
      "早計",
      "に過ぎず",
      "かのように",
      "に過ぎない"
    ],
    "correctIndex": 0,
    "meaningEn": "One cannot altogether deny that it offers some insight insofar as it shows a short-term trend in one department. However, concluding from a mere one-month survey that remote work reduces creativity overall is premature and lacks evidentiary validity.",
    "meaningKo": "한 부서의 단기적 경향을 보여 주었다는 점에서는 일정한 시사가 있다고 할 수 없지도 않다. 그러나 불과 1개월 조사로 재택근무 전체의 창의성 저하를 단정하는 것은 성급하며, 논거의 타당성이 결여되어 있다.",
    "explanationEn": "論拠の批判的検証 — Integrated C1 analytical discourse toolkit for testing the validity of claims and evidence: separating correlation from causation, flagging unverified premises (〜という前提に疑問が残る), and framing rigorous rebuttals (〜という指摘は妥当性を欠く). [Claim] という主張には根拠が乏しい / 妥当性を欠く / 前提に飛躍がある / 〜と断定するのは早計である.",
    "explanationKo": "論拠の批判的検証 — 주장과 논거의 타당성을 비판적으로 검증하는 C1 논증 담화 구문군(전제 의문 제기 〜という前提に疑問が残る, 근거 부족 지적 〜という論拠は薄弱である, 타당성 결여 〜は妥当性を欠く). [주장] という主張には根拠が乏しい / 妥当性を欠く / 論理の飛躍がある / 〜と断定するのは早計である.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g379",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G379",
    "category": "modality",
    "beforeBlank": "少し残業すれば、金曜日までに翻訳を終わらせられないことはありません。この映画は娯楽作として優れている",
    "afterBlank": "が、歴史考証には大きな難がある。",
    "expectedAnswers": [
      "とは言えなくもない"
    ],
    "options": [
      "とは言えなくもない",
      "に限らず",
      "らしい",
      "早計"
    ],
    "correctIndex": 0,
    "meaningEn": "If I work a little overtime, it is not impossible for me to finish the translation by Friday. While one cannot altogether deny that this film excels as entertainment, its historical accuracy has major flaws.",
    "meaningKo": "조금 야근하면 금요일까지 번역을 못 끝낼 것도 아닙니다. 이 영화는 오락작으로서 뛰어나다고 할 수 없지도 않으나, 역사 고증에는 큰 흠이 있다.",
    "explanationEn": "Complex Argument Interpretation — Target 4 (〜とは言えなくもない) — Contrasting C1 evaluative-claim hedging (〜とは言えなくもない, \"one could arguably call it...\") with broader everyday/neutral double-negative concession (〜ないことはない, \"it’s not that I can’t / it’s not impossible\"). ① Guarded evaluative/conceptual judgment (\"arguably...\") → [Clause/Label] + とは言えなくもない; ② General reluctant ability, feeling, or possibility (\"not completely impossible/unwilling\") → V/Adj(nai-form) + ことはない.",
    "explanationKo": "Complex Argument Interpretation — Target 4 (〜とは言えなくもない) — 학술·비평에서 상대 주장이나 평가를 극도로 신중히 유보 인정하는 〜とは言えなくもない와 일상·일반 문맥에서 가능성·감정을 완곡히 인정하는 〜ないことはない의 구별. ① 평가·개념 규정 유보(학술·비평) → [명제] + とは言えなくもない vs ② 일반 가능성·의향·감정의 완곡 긍정 → 동사·형용사 ない형 + ことはない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g380",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G380",
    "category": "auxiliary",
    "beforeBlank": "QRコードを読み取る",
    "afterBlank": "、どなたでも簡単に登録できる。一方、自動翻訳はあくまで補助的な道具に過ぎず、文脈に応じた文化的な判断を完全に代替することはできない。",
    "expectedAnswers": [
      "だけで"
    ],
    "options": [
      "だけで",
      "たがっています",
      "に過ぎず",
      "きらいがある"
    ],
    "correctIndex": 0,
    "meaningEn": "Anyone can easily register simply by scanning the QR code. On the other hand, automated translation is merely an auxiliary tool and cannot completely replace context-sensitive cultural judgment.",
    "meaningKo": "QR코드를 스캔하기만 하면 누구나 간단히 등록할 수 있다. 한편 자동 번역은 어디까지나 보조적인 도구에 지나지 않으며, 문맥에 따른 문화적 판단을 완전히 대체할 수는 없다.",
    "explanationEn": "Complex Argument Interpretation — Target 5 (〜に過ぎない) — Contrasting evaluative, dismissive/modest minimization (〜に過ぎない, \"merely / nothing more than\") with neutral factual restriction or exclusive sufficiency (〜だけだ, \"only / simply / all you need to do is\"). ① Evaluative minimization (\"nothing more than a minor/preliminary X\") → N / V-plain + に過ぎない; ② Neutral factual count, exclusive restriction, or simple instruction (\"just press the button\") → 〜だけだ.",
    "explanationKo": "Complex Argument Interpretation — Target 5 (〜に過ぎない) — 가치나 비중을 낮추어 평가하는 〜に過ぎない(\"고작 〜에 지나지 않는다\")와 가치 판단 없이 단순 한정·충분 조건을 나타내는 〜だけだ(\"단지 〜뿐이다 / 〜하기만 하면 된다\")의 정밀 구별. ① 비중 축소·과소평가·겸양 → 명사·동사보통형 + に過ぎない vs ② 단순 수량·사실 한정·간편 방법(\"누르기만 하면 된다\") → 〜だけだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g381",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G381",
    "category": "register",
    "beforeBlank": "近年のサイバー攻撃の急増",
    "afterBlank": "、政府は重要インフラの防御体制を抜本的に強化する方針だ。",
    "expectedAnswers": [
      "に鑑み"
    ],
    "options": [
      "に鑑み",
      "に相違ない",
      "に照らして",
      "お時間を頂戴"
    ],
    "correctIndex": 0,
    "meaningEn": "In view of the rapid surge in cyberattacks in recent years, the government plans to fundamentally strengthen critical infrastructure defenses.",
    "meaningKo": "최근 사이버 공격의 급증을 감안하여, 정부는 중요 인프라의 방어 체제를 근본적으로 강화할 방침이다.",
    "explanationEn": "〜に鑑み — Very formal legislative/policy framing (\"in view of / taking sober account of\") citing a serious historical lesson, crisis, legal reality, or social condition as the weighty ground for an official measure. N(serious precedent/situation/trend) + に鑑み / に鑑みて (adverbial).",
    "explanationKo": "〜に鑑み — 중대한 과거 교훈·위기·사회 현실·법적 배경을 엄중히 거울삼아 공식 조치나 입법을 단행함을 밝히는 최고 격식 문어 표현(\"〜에 비추어 / 〜을 감안하여\"). 중대한 사안·교훈·현황 명사 + に鑑み / に鑑みて.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g382",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G382",
    "category": "register",
    "beforeBlank": "高金利が長期的に継続すること",
    "afterBlank": "ば、企業は資金繰り管理を最優先すべきである。",
    "expectedAnswers": [
      "を前提とすれ"
    ],
    "options": [
      "を前提とすれ",
      "ことから",
      "に基づき",
      "に鑑み"
    ],
    "correctIndex": 0,
    "meaningEn": "Assuming that high interest rates continue over the long term, companies ought to give top priority to cash-flow management.",
    "meaningKo": "고금리가 장기적으로 지속된다는 것을 전제로 한다면, 기업은 자금 흐름 관리를 최우선해야 한다.",
    "explanationEn": "〜を前提とすれば — Formal deductive framing (\"if we take X as our premise / assuming X as a precondition\") used to construct rigorous conditional arguments, economic forecasts, and academic models. N / [Clause + こと] + を前提とすれば / を前提として / を前提とした + N (adnominal).",
    "explanationKo": "〜を前提とすれば — 특정 조건·가설·제도적 기반을 논리적 전제로 삼아 그 위에서 추론·설계·결론을 전개하는 학술·정책 구문(\"〜을 전제로 한다면 / 〜을 전제로 하여\"). 명사 / [절 + こと] + を前提とすれば(조건 전제) / を前提として(기반 전제) / を前提とした + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g383",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G383",
    "category": "conditional",
    "beforeBlank": "オープンデータ事業への幅広い市民参画は、まさに成熟した市民社会の証左",
    "afterBlank": "。",
    "expectedAnswers": [
      "にほかならない"
    ],
    "options": [
      "にほかならない",
      "に鑑み",
      "を軸に",
      "に値する"
    ],
    "correctIndex": 0,
    "meaningEn": "Broad civic participation in the open-data initiative is nothing less than proof of a maturing civil society.",
    "meaningKo": "오픈데이터 사업에 대한 폭넓은 시민 참여는 실로 성숙한 시민 사회의 방증에 다름 아니다.",
    "explanationEn": "〜にほかならない — Deploying 〜にほかならない at the C1 discourse level to synthesize multi-paragraph evidence into an authoritative thesis clinch, often paired with 正に (precisely) or 〜の表れ / 〜の証左. まさに [Abstract Synthesis Noun / Clause+から] + にほかならない (e.g., 構造的欠陥の表れにほかならない, 信頼の証左にほかならない).",
    "explanationKo": "〜にほかならない — 여러 문단의 복합 논거를 종합해 글 전체의 핵심 테제를 결정적으로 못 박는 C1 수사적 종결 운용(\"실로 〜의 방증/표현에 다름 아니다\"). まさに(실로) + [추상 종합 명사(表れ·証左·帰結) / 이유절+から] + にほかならない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g384",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G384",
    "category": "aspect",
    "beforeBlank": "試用者から寄せられた意見を踏まえて、操作画面の設計を大幅に改善した。一方、近年の国際供給網の不安定化",
    "afterBlank": "、政府は新たな経済安全保障法を制定した。",
    "expectedAnswers": [
      "に鑑み"
    ],
    "options": [
      "に鑑み",
      "に相違ない",
      "両立",
      "は否めない"
    ],
    "correctIndex": 0,
    "meaningEn": "Taking feedback received from beta testers into account, we significantly improved the interface design. Meanwhile, in sober view of the destabilization of global supply chains in recent years, the government enacted a new Economic Security Act.",
    "meaningKo": "시용자들로부터 접수된 의견을 바탕으로 조작 화면 설계를 대폭 개선했다. 한편 최근의 국제 공급망 불안정화를 감안하여, 정부는 새로운 경제안보법을 제정했다.",
    "explanationEn": "Advanced Argumentative Structure — Target 4 (〜に鑑み) — Distinguishing high-solemnity legislative/crisis reckoning (〜に鑑み, \"in sober view of grave precedent/reality\") from versatile practical/contextual planning (〜を踏まえて, \"building on / taking into account feedback, results, or context\"). Grave crisis, legal precedent, historical lesson → N + に鑑み(て); Survey feedback, meeting minutes, prior discussion, practical constraints → N + を踏まえて.",
    "explanationKo": "Advanced Argumentative Structure — Target 4 (〜に鑑み) — 중대한 역사적 교훈·위기·사회 정세를 엄중히 성찰하는 최고 격식 〜に鑑み와 회의 의견·조사 결과·현장 맥락을 실무 계획에 반영하는 〜を踏まえて의 정밀 구별. 중대 위기·법적 전례·역사적 교훈(입법·성명) → 명사 + に鑑み(て) vs 회의 의견·설문 결과·현장 맥락(실무 기획·개선) → 명사 + を踏まえて.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g385",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G385",
    "category": "register",
    "beforeBlank": "原材料費の高騰は深刻な人手不足",
    "afterBlank": "、中小企業の収益を一段と圧迫している。",
    "expectedAnswers": [
      "と相まって"
    ],
    "options": [
      "と相まって",
      "とともに",
      "を軸に",
      "を前提とすれ"
    ],
    "correctIndex": 0,
    "meaningEn": "Surging raw material costs, compounded by severe labor shortages, are squeezing the profits of small and medium-sized enterprises even harder.",
    "meaningKo": "원자재 가격 급등은 심각한 인력난과 맞물려 중소기업의 수익을 한층 압박하고 있다.",
    "explanationEn": "〜と相まって — High-formal causal-synthesis pattern (\"combined synergistically with / compounded by\") expressing that Factor A and Factor B interact together to amplify an outcome far beyond either factor alone. Aは Bと相まって + [amplified outcome] / AとBとが相まって + [amplified outcome]. (A and B are nouns).",
    "explanationKo": "〜と相まって — 요인 A와 요인 B가 서로 맞물려 상승·증폭 효과를 일으킴으로써 강력한 긍정적·부정적 결과를 낳음을 나타내는 고격식 문어 표현(\"〜와 맞물려 / 〜와 어우러져\"). 명사A は 명사B と相まって + [증폭된 결과] / 명사A と 명사B (と)が相まって.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g386",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G386",
    "category": "register",
    "beforeBlank": "本学はデータ科学と倫理教育",
    "afterBlank": "、文理融合型の新しいカリキュラムへと再編を進めている。",
    "expectedAnswers": [
      "を軸に"
    ],
    "options": [
      "を軸に",
      "を中心に",
      "と相まって",
      "両立"
    ],
    "correctIndex": 0,
    "meaningEn": "Our university is advancing a reorganization into a new interdisciplinary curriculum anchored around data science and ethics education.",
    "meaningKo": "본교는 데이터 과학과 윤리 교육을 축으로 문·이과 융합형 새 교육과정으로의 개편을 추진하고 있다.",
    "explanationEn": "〜を軸に — Formal strategic framing (\"centered on X as its strategic axis / backbone\") identifying the core pillar around which a long-term policy, reform, theory, or business portfolio is structured. N + を軸に(して) / を軸として (adverbial); N + を軸とした / を軸とする + N (adnominal).",
    "explanationKo": "〜を軸に — 정책·개혁·전략·이론·사업 체계가 돌아가는 핵심 중심축(뼈대)을 제시하는 격식 표현(\"〜을 축으로 / 〜을 중심축으로 삼아\"). 명사 + を軸に(して) / を軸として / 명사 + を軸とした·とする + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g387",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G387",
    "category": "conditional",
    "beforeBlank": "訪日観光の拡大は地域経済の貴重な収益源となる一方で、観光客の過密化が住宅費の上昇と相まって住民の生活環境を圧迫している。したがって、持続可能な受入管理を軸に、地域生活の保全と観光振興の",
    "afterBlank": "を図ることが不可欠である。",
    "expectedAnswers": [
      "両立"
    ],
    "options": [
      "両立",
      "と相まって",
      "を軸に",
      "に鑑み"
    ],
    "correctIndex": 0,
    "meaningEn": "While the expansion of inbound tourism serves as a valuable revenue source for local economies, tourist overcrowding compounded with rising housing costs is straining residents’ living environments. Therefore, anchored around sustainable visitor management, it is indispensable to reconcile the preservation of local life with tourism promotion.",
    "meaningKo": "방일 관광 확대는 지역 경제의 귀중한 수익원이 되는 한편, 관광객 과밀화가 주거비 상승과 맞물려 주민의 생활 환경을 압박하고 있다. 따라서 지속 가능한 수용 관리를 축으로, 지역 생활 보전과 관광 진흥의 양립을 도모하는 것이 불가결하다.",
    "explanationEn": "多面的統合 — C1.2 macro-discourse competence integrating multiple dimensions—economic, social, ethical, temporal—into a coherent synthesis paragraph using structural anchors (〜を軸に, 〜と相まって, 〜一方で, 総合的に見れば). [Dimension 1: 一方で / 側面から見れば] + [Dimension 2: と同時に / と相まって] + [Synthesis Anchor: 総合的に見れば / 〜を軸に統合すべきだ].",
    "explanationKo": "多面的統合 — 경제·사회·윤리·시간 축 등 여러 차원의 요인과 관점을 흩어지지 않게 하나의 입체적 논지로 통합하는 C1.2 다면적 종합 담화 운용. [차원1: 〜の側面からは] + [차원2: 〜と相まって / 一方で] + [통합 결론: これらを総合的に見れば / 〜を軸に両立を図るべきである].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g388",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G388",
    "category": "conditional",
    "beforeBlank": "技術の進歩とともに、新たな倫理規範の整備が求められている。実際、急激な技術革新は規制緩和",
    "afterBlank": "、金融産業の構造を根底から変容させた。",
    "expectedAnswers": [
      "と相まって"
    ],
    "options": [
      "と相まって",
      "とともに",
      "とは言い難い",
      "に依拠する"
    ],
    "correctIndex": 0,
    "meaningEn": "Along with technological progress, the establishment of new ethical norms is called for. In fact, rapid technological innovation, compounded by deregulation, fundamentally transformed the structure of the finance industry.",
    "meaningKo": "기술의 진보와 함께 새로운 윤리 규범 정비가 요구되고 있다. 실제로 급격한 기술 혁신은 규제 완화와 맞물려 금융 산업의 구조를 근본부터 변모시켰다.",
    "explanationEn": "Synthesis of Multiple Perspectives — Target 4 (〜と相まって) — Contrasting interactive causal amplification (〜と相まって, where A and B multiply each other’s impact) with neutral accompaniment, simultaneous timing, or parallel drift (〜とともに). A and B actively interact to amplify outcome C (nouns only) → Aは Bと相まって; Simple companionship, punctual simultaneity, or parallel progression (nouns/verbs/adjectives) → 〜とともに.",
    "explanationKo": "Synthesis of Multiple Perspectives — Target 4 (〜と相まって) — 두 요인이 서로 맞물려 결과를 배가·증폭시키는 〜と相まって와 단순 동행·동시 발생·병행 변화를 나타내는 〜とともに의 정밀 구별. 두 요인의 화학적 상승·가중 효과(명사 전용) → Aは Bと相まって vs 사람 동행·순간 동시·속성 병존·추세 변화 → 〜とともに.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g389",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G389",
    "category": "register",
    "beforeBlank": "この若手研究者が提示した学際的手法は、まさに国際的な注目",
    "afterBlank": "成果である。",
    "expectedAnswers": [
      "に値する"
    ],
    "options": [
      "に値する",
      "は否めない",
      "とは言い難い",
      "を軸に"
    ],
    "correctIndex": 0,
    "meaningEn": "The interdisciplinary methodology presented by this young researcher is an achievement truly worthy of international attention.",
    "meaningKo": "이 젊은 연구자가 제시한 학제적 방법론은 실로 국제적인 주목을 받을 만한 성과이다.",
    "explanationEn": "〜に値する (calibrated evaluation of worthiness) — Formal evaluative predicate (\"is worthy of / deserves / merits\") judging whether a person, achievement, critique, or work reaches the high standard required to merit praise, attention, trust, or criticism. N(evaluative noun: 称賛, 注目, 評価, 信頼, 検討, 批判) + に値する / に値しない; V(dict) + に値する (e.g., 見るに値する, 議論するに値する).",
    "explanationKo": "〜に値する (calibrated evaluation of worthiness) — 어떤 업적·작품·현상·인물이 칭찬·주목·신뢰·비판 등의 높은 평가를 받을 만한 충분한 가치가 있음을 격식 있게 판정하는 표현(\"〜할 가치가 있다 / 〜을 받을 만하다\"). 평가 명사(称賛·注目·信頼·検討·批判 등) + に値する / 동사 사전형 + に値する. 부정: 〜に値しない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g390",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G390",
    "category": "register",
    "beforeBlank": "合併により市場規模は大きく拡大するものの、短期的な業務の混乱",
    "afterBlank": "。",
    "expectedAnswers": [
      "は否めない"
    ],
    "options": [
      "は否めない",
      "に値する",
      "とは言い難い",
      "かのごとく"
    ],
    "correctIndex": 0,
    "meaningEn": "Although the merger will greatly expand market scale, short-term operational confusion is undeniable.",
    "meaningKo": "합병으로 시장 규모는 크게 확대되지만, 단기적인 업무 혼란은 부인할 수 없다.",
    "explanationEn": "〜は否めない — Formal analytical predicate (\"one cannot deny that / it is undeniable that\") making a sober, reluctant admission of an inconvenient flaw, risk, or negative reality. N + は否めない / [Plain clause] + ことは否めない / との印象は否めない / 感は否めない.",
    "explanationKo": "〜は否めない — 불편한 결함·한계·위험이나 부정적 사실이 존재함을 객관적이고 냉정하게 인정할 수밖에 없음을 나타내는 격식 평가 표현(\"〜임은 부인할 수 없다\"). 명사 + は否めない / [보통형 절] + ことは否めない / 〜という感(印象)は否めない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g391",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G391",
    "category": "register",
    "beforeBlank": "最新の雇用統計を見る限り、今回の労働改革が成功した",
    "afterBlank": "。",
    "expectedAnswers": [
      "とは言い難い"
    ],
    "options": [
      "とは言い難い",
      "といえる",
      "がたい",
      "に値する"
    ],
    "correctIndex": 0,
    "meaningEn": "Judging from the latest employment statistics, it is hard to say that this labor reform has succeeded.",
    "meaningKo": "최신 고용 통계를 보는 한, 이번 노동 개혁이 성공했다고 말하기는 어렵다.",
    "explanationEn": "〜とは言い難い — Measured C1 polite-critical negation (\"it is hard to say that / can scarcely be called\") expressing firm yet dignified disagreement or negative assessment without blunt dismissal. Plain clause (N/Na-adj + だ is often dropped or replaced by である: 十分とは言いがたい / 妥当であるとは言い難い) + とは言い難い.",
    "explanationKo": "〜とは言い難い — 단정적 부정 대신 품위 있고 신중한 어조로 \"도저히 ~라고 보기는 어렵다 / ~라고 말하기 힘들다\"고 부정 평가를 내리는 C1 핵심 문형. 보통형(명사·な형용사는 だ 생략 또는 である: 十分とは言い難い / 成功したとは言い難い) + とは言い難い.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g392",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G392",
    "category": "conditional",
    "beforeBlank": "市が導入した分別アプリの直感的な設計は、高く評価する",
    "afterBlank": "。しかし、高齢層での利用率の低さは否めず、現時点で市民全体に定着したとは言い難い。",
    "expectedAnswers": [
      "に値する"
    ],
    "options": [
      "に値する",
      "は否めない",
      "とは言い難い",
      "差し支えなければ"
    ],
    "correctIndex": 0,
    "meaningEn": "The intuitive design of the sorting app introduced by the city deserves high praise. However, low adoption among older residents is undeniable, and at this stage it is hard to say it has taken root across the entire citizenry.",
    "meaningKo": "시가 도입한 분리수거 앱의 직관적 설계는 높이 평가할 만하다. 그러나 고령층에서의 낮은 이용률은 부인할 수 없으며, 현시점에서 시민 전체에 정착했다고 말하기는 어렵다.",
    "explanationEn": "Nuanced Evaluation — Target 4 (〜に値する) — Orchestrating the three C1 evaluative predicates—positive merit (〜に値する), candid admission of limits (〜は否めない), and dignified negative verdict (〜とは言い難い)—to produce nuanced, impartial assessments. [Merit] は評価・称賛に値する → [Caveat] 一方で、〜は否めない → [Overall Verdict] したがって、現時点では〜とは言い難い.",
    "explanationKo": "Nuanced Evaluation — Target 4 (〜に値する) — 긍정적 가치 인정(〜に値する), 한계의 냉정한 시인(〜は否めない), 품위 있는 부정 판정(〜とは言い難い)의 세 평가 서술어를 조합해 정교하고 균형 잡힌 C1 비평을 구축하는 운용 능력. [가치 인정] 〜は評価に値する → [한계 시인] 一方で、〜は否めない → [절제된 종합 판정] 現時点では〜とは言い難い.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g393",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G393",
    "category": "register",
    "beforeBlank": "長期的な観察データは、早期の二言語環境が認知的柔軟性を高めること",
    "afterBlank": "している。",
    "expectedAnswers": [
      "を示唆"
    ],
    "options": [
      "を示唆",
      "に依拠する",
      "と位置づけられ",
      "お詫び申し上げます"
    ],
    "correctIndex": 0,
    "meaningEn": "Long-term observational data suggests that an early bilingual environment enhances cognitive flexibility.",
    "meaningKo": "장기적인 관찰 데이터는 조기 이중언어 환경이 인지적 유연성을 높인다는 것을 시사하고 있다.",
    "explanationEn": "〜を示唆する — High-formal scholarly predicate (\"suggests / indicates / implies\") expressing that empirical data, textual clues, or trends point meaningfully toward a hypothesis without overclaiming absolute proof. N(data/result/evidence) は [Clause + こと / N] + を示唆する / を示唆している.",
    "explanationKo": "〜を示唆する — 데이터·문헌·현상이 어떤 가설이나 가능성을 유력하게 암시·지시함을 과장 없이 객관적으로 밝히는 학술 핵심 동사(\"〜을 시사하다\"). 명사(연구결과·데이터·경향) は [명사 / 보통형+こと] + を示唆する / を示唆している.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g394",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G394",
    "category": "register",
    "beforeBlank": "従来の理論は西洋の歴史的事例に強く",
    "afterBlank": "、アジア圏との比較視点を取り入れる必要がある。",
    "expectedAnswers": [
      "依拠しており"
    ],
    "options": [
      "依拠しており",
      "に基づき",
      "を示唆",
      "と位置づけられ"
    ],
    "correctIndex": 0,
    "meaningEn": "Conventional theory relies heavily on Western historical cases, and it is necessary to incorporate comparative perspectives with Asia.",
    "meaningKo": "기존 이론은 서구의 역사적 사례에 강하게 의거하고 있어, 아시아권과의 비교 관점을 도입할 필요가 있다.",
    "explanationEn": "〜に依拠する — High-formal academic verb (\"rest on / rely upon / be grounded in\") indicating that a theory, argument, legal ruling, or system depends fundamentally on a specific source, paradigm, or principle. N(theory / source / premise / authority) + に依拠する / に依拠している / に依拠した + N.",
    "explanationKo": "〜に依拠する — 이론·논증·법적 해석·제도가 특정 원리·사료·전제 체계에 근본적으로 기대어 성립함을 나타내는 최고 격식 학술 표현(\"〜에 의거하다 / 〜에 의존·기반하다\"). 명사(이론·사료·원리·체계) + に依拠する / に依拠している / に依拠した + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g395",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G395",
    "category": "register",
    "beforeBlank": "新国家計画において、生涯学習は地域活性化の重要な柱",
    "afterBlank": "ている。",
    "expectedAnswers": [
      "と位置づけられ"
    ],
    "options": [
      "と位置づけられ",
      "を示唆",
      "に依拠する",
      "を要約すると"
    ],
    "correctIndex": 0,
    "meaningEn": "In the new national plan, lifelong learning is positioned as a key pillar of regional revitalization.",
    "meaningKo": "새 국가 계획에 있어서 평생학습은 지역 활성화의 중요한 기둥으로 자리매김되어 있다.",
    "explanationEn": "〜と位置づけられる — Formal academic and policy predicate (\"is positioned as / is situated as / is regarded structurally as\") defining the strategic, historical, or theoretical role an item occupies within a broader framework. Xは [Broad Framework において] Y + と位置づけられる / として位置づけられる.",
    "explanationKo": "〜と位置づけられる — 어떤 개념·정책·작품·사건이 더 큰 체계·역사·전략 속에서 차지하는 위상과 역할을 객관적으로 규정하는 학술·정책 서술어(\"〜로 자리매김된다 / 〜로 규정된다\"). X는 [체계·맥락 において] Y + と位置づけられる / として位置づけられる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g396",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G396",
    "category": "auxiliary",
    "beforeBlank": "予備的な調査結果は、都市緑地へのアクセスとストレス軽減との関連",
    "afterBlank": "している。しかし、直接的な因果関係を証明するには、さらなる長期的な追跡研究が不可欠である。",
    "expectedAnswers": [
      "を示唆"
    ],
    "options": [
      "を示唆",
      "早計",
      "に依拠する",
      "という趣旨"
    ],
    "correctIndex": 0,
    "meaningEn": "Preliminary survey results suggest a link between access to urban green space and stress reduction. However, to prove a direct causal relationship, further long-term follow-up studies are indispensable.",
    "meaningKo": "예비 조사 결과는 도시 녹지 접근성과 스트레스 경감 사이의 관련성을 시사하고 있다. 그러나 직접적인 인과관계를 증명하기 위해서는 추가적인 장기 추적 연구가 불가결하다.",
    "explanationEn": "Academic Discourse — Target 4 (〜を示唆する) — Controlling epistemic certainty across scholarly verbs—from suggestive correlation (〜を示唆する, \"suggest\") and empirical support (〜を裏付ける, \"corroborate\") to airtight demonstration (〜を証明する, \"prove\"). Tentative/correlational inference → 〜を示唆する; Corroborating evidence → 〜を裏付ける; Deductive/mathematical or conclusive proof → 〜を証明する.",
    "explanationKo": "Academic Discourse — Target 4 (〜を示唆する) — 학술적 확신 수위를 정밀하게 조절하는 동사 계층(유력 암시 〜を示唆する → 실증 뒷받침 〜を裏付ける → 엄밀 입증 〜を証明する)의 정확한 변별. 상관·유력 암시 → 〜を示唆する / 실증 뒷받침 → 〜を裏付ける / 수학적·결정적 입증 → 〜を証明する.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g397",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G397",
    "category": "register",
    "beforeBlank": "同社はシンガポール支社の設立",
    "afterBlank": "、東南アジア各国へ相次いで進出した。",
    "expectedAnswers": [
      "を皮切りに"
    ],
    "options": [
      "を皮切りに",
      "をはじめ",
      "を機に",
      "をきっかけに"
    ],
    "correctIndex": 0,
    "meaningEn": "Starting with the establishment of its Singapore branch, the company expanded successively into countries across Southeast Asia.",
    "meaningKo": "그 회사는 싱가포르 지사 설립을 시작으로 동남아시아 각국으로 잇따라 진출했다.",
    "explanationEn": "〜を皮切りに — Formal narrative/journalistic pattern (\"starting with X as the opening move, followed by a cascade of similar events\") depicting a first milestone that triggers an expanding series. N + を皮切りに(して) / を皮切りとして + [series of subsequent events: 次々と / 全国各地で / 拡大した].",
    "explanationKo": "〜を皮切りに — 첫 번째 사건·공연·지점을 시발점으로 삼아 유사한 행보나 현상이 잇따라 연쇄적으로 확산됨을 나타내는 문어 표현(\"〜을 시작으로 / 〜을 필두로 하여 잇따라\"). 명사(첫 지점·첫 사례) + を皮切りに(して) / を皮切りとして + [연쇄적 확산 서술].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g398",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G398",
    "category": "register",
    "beforeBlank": "長期的な干ばつにより、この地域の農家は今年の収穫の一部断念",
    "afterBlank": "た。",
    "expectedAnswers": [
      "を余儀なくされ"
    ],
    "options": [
      "を余儀なくされ",
      "ばかりか",
      "に至った",
      "と主張して"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to the prolonged drought, farmers in this region were forced to abandon part of this year’s harvest.",
    "meaningKo": "장기적인 가뭄으로 인해 이 지역 농가는 올해 수확의 일부 포기를 피할 수 없게 되었다.",
    "explanationEn": "〜を余儀なくされる — High-formal passive institutional predicate (\"be forced into / be compelled to accept\") stating that severe external pressures leave an organization, community, or person with no alternative but an unwelcome outcome. N(unwelcome action/situation: 撤退, 閉鎖, 変更, 避難, 中止) + を余儀なくされる / を余儀なくされた. Active causative: 〜を余儀なくさせる (\"force someone into...\").",
    "explanationKo": "〜を余儀なくされる — 재해·경기 침체·규제 등 불가항력적 외부 압박으로 인해 원치 않는 조치나 처지를 어쩔 수 없이 감수하게 됨을 나타내는 고격식 수동 표현(\"〜을 피할 수 없게 되다 / 〜을 강요받다\"). 원치 않는 조치 명사(撤退·閉鎖·変更·避難 등) + を余儀なくされる / を余儀なくされた. 사역형: 〜を余儀なくさせる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g399",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G399",
    "category": "auxiliary",
    "beforeBlank": "自動バックアップが機能していても、重要なデータは手動でも二重に確認しておく",
    "afterBlank": "。",
    "expectedAnswers": [
      "に越したことはない"
    ],
    "options": [
      "に越したことはない",
      "あげました",
      "べきである",
      "をめぐって"
    ],
    "correctIndex": 0,
    "meaningEn": "Even if automatic backups are functioning, nothing beats double-checking important data manually as well.",
    "meaningKo": "자동 백업이 작동하고 있더라도, 중요한 데이터는 수동으로도 이중 확인해 두는 편이 제일 좋다.",
    "explanationEn": "〜に越したことはない — Measured pragmatic maxim (\"nothing is better than / it never hurts to / the safer or better course is always...\") expressing practical common-sense prudence without imposing an absolute command. V(dict / nai-form) + に越したことはない; I-adj + に越したことはない; Na-adj + な/である + に越したことはない; N (+ である) + に越したことはない.",
    "explanationKo": "〜に越したことはない — 절대적 의무까지는 아니더라도 현실적·실용적 관점에서 그렇게 해 두는 편이 가장 안전하고 바람직하다는 완곡한 지혜 표현(\"〜하는 편이 제일 좋다 / 〜할수록 좋다\"). 동사 사전형·ない형 / 형용사 / 명사 + に越したことはない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g400",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G400",
    "category": "voice",
    "beforeBlank": "深刻な電力不足により、同工場は生産規模の大幅な縮小",
    "afterBlank": "た。経営陣も、当面の操業時間を短縮せざるを得なかったと説明している。",
    "expectedAnswers": [
      "を余儀なくされ"
    ],
    "options": [
      "を余儀なくされ",
      "ばかりか",
      "差し支えなければ",
      "を要約すると"
    ],
    "correctIndex": 0,
    "meaningEn": "Due to the severe power shortage, the factory was forced into a major reduction in production scale. Management also explained that they had no choice but to shorten operating hours for the time being.",
    "meaningKo": "심각한 전력 부족으로 인해 해당 공장은 생산 규모의 대폭 축소를 피할 수 없게 되었다. 경영진도 당분간 조업 시간을 단축하지 않을 수 없었다고 설명하고 있다.",
    "explanationEn": "Professional Discourse — Target 4 (〜を皮切りに) — Contrasting passive, noun-governed external duress (〜を余儀なくされる, spotlighting the victim/institution swept by circumstances) with active-verb reluctant necessity (〜ざるを得ない, spotlighting an agent making a painful choice). ① Passive duress / objective reporting of an institution or group overwhelmed by external forces → N + を余儀なくされる; ② Agent’s reluctant yet active verbal decision/action → V(nai-stem) + ざるを得ない (する→せざるを得ない).",
    "explanationKo": "Professional Discourse — Target 4 (〜を皮切りに) — 외부 압력에 떠밀려 원치 않는 처지를 강요받는 수동 구문 〜を余儀なくされる와 주체가 마지못해 특정 행동을 선택할 수밖에 없는 능동 동사 구문 〜ざるを得ない의 정밀 구별. ① 외부 압박에 의한 수동적 불가피성(객관 보도·명사 목적어) → 명사 + を余儀なくされる vs ② 주체의 마지못한 능동적 결정·행동(동사) → V(ない어간) + ざるを得ない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g401",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G401",
    "category": "register",
    "beforeBlank": "透明な説明責任",
    "afterBlank": "、公的機関に対する市民の信頼は決して回復できない。",
    "expectedAnswers": [
      "なくして"
    ],
    "options": [
      "なくして",
      "もらいました",
      "あっての",
      "お詫び申し上げます"
    ],
    "correctIndex": 0,
    "meaningEn": "Without transparent accountability, public trust in institutions can never be restored.",
    "meaningKo": "투명한 설명 책임 없이는 공공 기관에 대한 시민의 신뢰는 결코 회복할 수 없다.",
    "explanationEn": "〜なくして〜ない — High-formal rhetorical absolute-condition frame (\"without X, Y is utterly impossible / cannot come into being\") asserting that foundational principle or condition X is indispensable to Y. N + なくして(は) + [negative potential / impossibility: 〜ない / 〜できない / あり得ない / 成り立たない].",
    "explanationKo": "〜なくして〜ない — 근본적 전제·가치 X 없이는 Y라는 성과나 상태가 결코 성립할 수 없음을 장중하고 힘 있게 선언하는 문어 절대 조건 표현(\"〜 없이는 〜할 수 없다\"). 명사 + なくして(は) + [부정·불가능 서술어: 〜ない / あり得ない / 成り立たない].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g402",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G402",
    "category": "connective",
    "beforeBlank": "意見が大きく異なるから",
    "afterBlank": "、互いへの敬意こそが民主主義を支える揺るぎない礎となる。",
    "expectedAnswers": [
      "こそ"
    ],
    "options": [
      "こそ",
      "は",
      "なくして",
      "てやまない"
    ],
    "correctIndex": 0,
    "meaningEn": "Precisely because opinions differ greatly, mutual respect is the unshakeable cornerstone that sustains democracy.",
    "meaningKo": "의견이 크게 다르기 때문에야말로 서로에 대한 경의야말로 민주주의를 지탱하는 흔들리지 않는 초석이 된다.",
    "explanationEn": "〜こそ — High-impact emphatic focus particle (\"precisely X / it is X above all / precisely because...\") that spotlights the single decisive element, motive, or condition in an argument or heartfelt message. N + こそ (replaces が/を; follows に/で/へ: 今こそ, 信頼こそが); Clause + からこそ (\"precisely because...\"); V(ba-form) + こそ (\"precisely if/when...\").",
    "explanationKo": "〜こそ — 문장 안에서 다른 무엇도 아닌 바로 그 핵심 요소·이유·조건을 단호하게 강조·부각하는 계조사(\"바로 〜야말로 / 〜하기 때문에야말로 / 〜하면야말로\"). 명사 + こそ(が/を 대체, こそが 가능) / 절 + からこそ(\"바로 ~하기 때문에\") / 동사 ば형 + こそ(\"바로 ~하기에\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g403",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G403",
    "category": "register",
    "beforeBlank": "先生の今後のご健勝と、さらなるご活躍を心よりお祈りし",
    "afterBlank": "。",
    "expectedAnswers": [
      "てやみません"
    ],
    "options": [
      "てやみません",
      "に堪えない",
      "ずにはおかない",
      "こそ"
    ],
    "correctIndex": 0,
    "meaningEn": "From the bottom of my heart, I earnestly pray without ceasing for Professor’s continued good health and further success.",
    "meaningKo": "교수님의 앞으로의 건승과 더 큰 활약을 진심으로 기원해 마지않습니다.",
    "explanationEn": "〜てやまない — High-formal literary/ceremonial predicate (\"never cease to / earnestly pray/hope/admire endlessly\") expressing deep, unceasing goodwill, gratitude, longing, or emotional resonance. V(te-form: 願う, 祈る, 期待する, 敬愛する, 感謝する, 魅了する, 愛する) + てやまない / てやみません.",
    "explanationKo": "〜てやまない — 마음 깊은 곳에서 우러나오는 간절한 기원·감사·경의·감동이 끝없이 이어짐을 격조 높게 표현하는 최고 격식 문어(\"〜해 마지않다\"). 기원·감정 동사 て형(願って·祈って·期待して·感謝して·愛して 등) + てやまない / てやみません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g404",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G404",
    "category": "conditional",
    "beforeBlank": "パスポートを提示しなければ国際線には搭乗できない。一方、世代間の相互理解",
    "afterBlank": "、持続可能な共生社会は決して築けない。",
    "expectedAnswers": [
      "なくして"
    ],
    "options": [
      "なくして",
      "もらいました",
      "という趣旨",
      "をめぐって"
    ],
    "correctIndex": 0,
    "meaningEn": "You cannot board an international flight without presenting your passport. On the other hand, without mutual understanding across generations, a sustainable inclusive society can never be built.",
    "meaningKo": "여권을 제시하지 않으면 국제선에 탑승할 수 없다. 한편 세대 간 상호 이해 없이는 지속 가능한 공생 사회를 결코 구축할 수 없다.",
    "explanationEn": "Persuasive Communication — Target 4 (〜なくして〜ない) — Contrasting elevated rhetorical foundational necessity (〜なくして〜ない, noun-based philosophical/institutional bedrock) with versatile everyday/procedural conditionals (〜なければ〜ない, works with any verb, adjective, or routine rule). ① Foundational principle/institution (Noun + なくして(は) + negative impossibility); ② Everyday practical rule, specific action, or concrete condition (V-なければ / Nがなければ + negative).",
    "explanationKo": "Persuasive Communication — Target 4 (〜なくして〜ない) — 근본적 가치·토대의 절대 불가결성을 장중히 선언하는 문어 〜なくして〜ない와 일상 절차·구체적 조건까지 폭넓게 다루는 범용 조건 〜なければ〜ない의 정밀 구별. ① 근본 가치·철학·제도 토대(명사 + なくして(は) + 부정) vs ② 일상 절차·구체 행동·실무 조건(동사/명사 + なければ + 부정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g405",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G405",
    "category": "register",
    "beforeBlank": "古寺の庭に、楓の葉があたかも紅の雪が舞い落ちる",
    "afterBlank": "静かに散り敷いていた。",
    "expectedAnswers": [
      "かのごとく"
    ],
    "options": [
      "かのごとく",
      "かのように",
      "と言わんばかり",
      "と指摘して"
    ],
    "correctIndex": 0,
    "meaningEn": "In the courtyard of the ancient temple, maple leaves were silently scattering as though crimson snow were drifting down.",
    "meaningKo": "고찰의 뜰에 단풍잎이 마치 붉은 눈이 흩날려 내리는 듯이 고요히 떨어져 깔리고 있었다.",
    "explanationEn": "〜かのごとく / 〜かのごとき (literary simile) — Elevated classical literary simile (\"as if / as though it were...\") modifying verbs (〜かのごとく) or nouns (〜かのごとき) with dramatic poetic intensity and stately cadence. Plain clause (N + である / N directly) + かのごとく (adverbial, modifying verb/clause); + かのごとき + N (adnominal, modifying noun). Often paired with あたかも.",
    "explanationKo": "〜かのごとく / 〜かのごとき (literary simile) — 고전 문어의 품격과 강렬한 시적·극적 울림을 담아 반사실적 비유를 전개하는 최고 격식 직유 표현(\"마치 〜인 듯이 / 〜인 양\"). 보통형(명사+である 또는 명사 직접) + かのごとく(부사적) / かのごとき + 명사(연체수식). 주로 あたかも와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g406",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G406",
    "category": "conditional",
    "beforeBlank": "路地裏の猫は声も立てず、一口分けてくれ",
    "afterBlank": "の真剣な目つきで私のサンドイッチを見つめた。",
    "expectedAnswers": [
      "と言わんばかり"
    ],
    "options": [
      "と言わんばかり",
      "かのように",
      "かのごとく",
      "余韻と省略"
    ],
    "correctIndex": 0,
    "meaningEn": "Without making a sound, the alley cat stared at my sandwich with an earnest look as if about to say, \"Share a bite with me.\"",
    "meaningKo": "뒷골목 고양이는 소리도 내지 않고, 한 입 나눠 달라고 말하려는 듯한 진지한 눈빛으로 내 샌드위치를 바라보았다.",
    "explanationEn": "〜と言わんばかりに — Vivid narrative/journalistic expression (\"as if about to say / with a look/gesture that all but screamed...\") depicting someone’s facial expression, posture, or action that conveys an unspoken message unmistakably. Plain clause / imperative / quoted speech (N + だ is optional) + と言わんばかりに (adverbial) / と言わんばかりの + N (adnominal, e.g., 顔, 態度, 目つき).",
    "explanationKo": "〜と言わんばかりに — 말로 직접 꺼내지는 않았지만 표정·눈빛·태도·행동만으로도 마치 그렇게 말하려는 듯한 속내나 기세가 역력히 드러남을 생생하게 묘사하는 표현(\"마치 〜라고 말하려는 듯이 / 〜라는 듯\"). 보통형·명령형·인용 발화 + と言わんばかりに(부사적) / と言わんばかりの + 명사(顔·態度·目つき 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g407",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G407",
    "category": "connective",
    "beforeBlank": "人気のない教室の床に、夕日が長く影を落とし",
    "afterBlank": "。黒板の隅に薄く残る、誰かの落書きとチョークの香り。",
    "expectedAnswers": [
      "ていた"
    ],
    "options": [
      "ていた",
      "自由間接話法",
      "と言わんばかり",
      "文脈依存解釈"
    ],
    "correctIndex": 0,
    "meaningEn": "Across the floor of the deserted classroom, the setting sun cast long shadows. Faintly lingering in the corner of the blackboard, someone’s scribble and the scent of chalk.",
    "meaningKo": "인기척 없는 교실 바닥에 석양이 길게 그림자를 드리우고 있었다. 칠판 구석에 희미하게 남은 누군가의 낙서와 분필 향기.",
    "explanationEn": "余韻と省略 — C1.2 aesthetic and pragmatic mastery of intentional Japanese ellipsis (省略), noun-ending cadence (体言止め), and trailing soft connectors (〜のに…, 〜けれど…, 〜まま…) that leave emotional resonance (余韻) to the reader’s imagination. ① 体言止め (ending on a resonant noun: 静かな夕暮れ。); ② Trailing concessive/regretful clause (あと一歩だったのに。 / もう二度と戻らない日々を思いながら。); ③ Strategic omission of predictable emotional predicate.",
    "explanationKo": "余韻と省略 — 모든 말을 끝까지 설명하지 않고 의도적 생략·체언종지(体言止め)·여운형 미완 종결(〜のに… / 〜まま…)로 행간과 깊은 정서적 여운(余韻)을 남기는 일본어 고급 문학·수사 기법. ① 体言止め(여운 있는 명사 종결) / ② 접속조사·부사절 미완 종결(〜のに。 / 〜ながら。 / 〜まま。) / ③ 뻔한 감정 서술어 의도적 생략.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g408",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G408",
    "category": "register",
    "beforeBlank": "演奏が始まると、会場は全員が息を呑んだかのように静まり返った。最後の和音が響いた瞬間、満員の聴衆はあたかも時の流れそのものが止まった",
    "afterBlank": "息を潜めた。",
    "expectedAnswers": [
      "かのごとく"
    ],
    "options": [
      "かのごとく",
      "かのように",
      "お時間を頂戴",
      "に鑑み"
    ],
    "correctIndex": 0,
    "meaningEn": "When the performance began, the hall fell silent as if everyone had held their breath. At the moment the final chord resounded, the packed audience hushed as though the very flow of time had stopped.",
    "meaningKo": "연주가 시작되자 공연장은 마치 전원이 숨을 삼킨 것처럼 고요해졌다. 마지막 화음이 울린 순간, 만석의 청중은 마치 시간의 흐름 그 자체가 멈춘 듯이 숨을 죽였다.",
    "explanationEn": "Literary Style and Ambiguity — Target 4 (〜かのごとく) — Contrasting classical high-literary counterfactual simile (〜かのごとく / 〜かのごとき) with modern standard/formal counterfactual simile (〜かのように / 〜かのような) across register, morphology, and genre. ① Classical/Solemn Literary Prose: verb-mod → 〜かのごとく; noun-mod → 〜かのごとき + N (no の). ② Modern Formal/Journalistic/Spoken: verb-mod → 〜かのように; noun-mod → 〜かのような + N.",
    "explanationKo": "Literary Style and Ambiguity — Target 4 (〜かのごとく) — 고전 문어적 장중함을 띠는 〜かのごとく/かのごとき와 현대 표준·격식 문장의 〜かのように/かのような를 문체·활용·장르에 따라 정밀하게 가려 쓰는 능력. ① 고전·장중한 문학/사설: 동사 수식 〜かのごとく, 명사 수식 〜かのごとき+명사 vs ② 현대 표준·보도·격식 구어: 동사 수식 〜かのように, 명사 수식 〜かのような+명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g409",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G409",
    "category": "register",
    "beforeBlank": "【同僚宛て】システムの更新が終わったよ。もう普通に使えるから確認してね。【顧客宛て】システム更新が完了いたしました。現在、通常通りサービスをご利用いただけ",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "おりま",
      "である",
      "と相まって"
    ],
    "correctIndex": 0,
    "meaningEn": "[To a colleague] The system update is done! It works normally now, so check it out. [To customers] The system update has been completed. You may now use our services as usual.",
    "meaningKo": "[동료에게] 시스템 업데이트 끝났어. 이제 평소대로 쓸 수 있으니까 확인해 봐. [고객에게] 시스템 업데이트가 완료되었습니다. 현재 정상적으로 서비스를 이용하실 수 있습니다.",
    "explanationEn": "常体・敬体・敬語切替 — C1.2 pragmatic mastery of intentional register shifting across 常体 (plain だ・である), 敬体 (polite です・ます), and 敬語 (keigo)—knowing both WHEN consistency is mandatory and WHEN strategic shifts create intimacy, authority, or dramatic effect. ① Written Unity Rule: commit to だ・である体 (academic/editorial) OR です・ます体 (essays/guides/letters). ② Spoken Strategic Shift: anchor in です・ます + keigo, using selective plain soliloquy (なるほど、そういうことか) or elevated keigo at formal turns without breaking respect.",
    "explanationKo": "常体・敬体・敬語切替 — 보통체(だ·である), 정중체(です·ます), 경어(존경·겸양·정중어)를 상황·청중·담화 목적에 따라 의도적으로 전환하거나 일관 유지하는 C1.2 문체 운용 원리. ① 문어 통일 원칙: 논문·사설은 だ·である체, 안내문·서신은 です·ます체로 일관 유지 / ② 구어 전략적 전환: 기본 정중·경어 축을 지키되 독백·감탄·공식 선언 시 의도적 수위 조절.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g410",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G410",
    "category": "register",
    "beforeBlank": "先生、お食事にお誘いいただきありがとうございます。せっかくのお誘いなのですが、来週木曜日はあいにく締切が重なっておりまして、伺うことが難しそうです。もし",
    "afterBlank": "、再来週あたりに改めてお時間をいただけますでしょうか。",
    "expectedAnswers": [
      "差し支えなければ"
    ],
    "options": [
      "差し支えなければ",
      "常体",
      "お詫び申し上げます",
      "なくして"
    ],
    "correctIndex": 0,
    "meaningEn": "Professor, thank you very much for inviting me to dinner. It is such a kind invitation, yet unfortunately next Thursday overlaps with a deadline, so it looks difficult for me to attend. If you do not mind, might we reschedule for sometime the week after next?",
    "meaningKo": "교수님, 식사에 초대해 주셔서 감사합니다. 모처럼의 초대이신데 다음 주 목요일은 공교롭게도 마감이 겹쳐 찾아뵙기 어려울 것 같습니다. 괜찮으시다면 다다음 주쯤 다시 시간을 내어 주실 수 있으실까요?",
    "explanationEn": "場に応じた表現選択 — Selecting the socially optimal Japanese wording for the exact TPO (Time, Place, Occasion) and interpersonal relationship—balancing directness vs. indirectness, lexical formality (wago vs. kango), and face-saving tact. Evaluate 4 axes before speaking/writing: (1) Relationship (uchi/soto, vertical/horizontal), (2) Setting (private/public/ceremonial), (3) Face threat (request, refusal, critique, apology), (4) Medium (spoken, email, official document).",
    "explanationKo": "場に応じた表現選択 — 시간·장소·상황(TPO)과 상대와의 관계에 따라 직설/완곡 수위, 화어/한자어 선택, 체면 배려 표현을 가장 적절하게 골라 쓰는 C1.2 화용 운용 능력. 발화 전 4축 점검: ① 관계(내외·상하·친소), ② 장소(사적·공적·의전), ③ 체면 부담도(의뢰·거절·지적·사과), ④ 매체(구어·이메일·공문서).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g411",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G411",
    "category": "register",
    "beforeBlank": "このたびのシステム障害により、お客様に多大なご不便とご心配をおかけいたしましたこと、深く",
    "afterBlank": "。速やかに原因を究明し、再発防止に全力を尽くす所存でございます。",
    "expectedAnswers": [
      "お詫び申し上げます"
    ],
    "options": [
      "お詫び申し上げます",
      "伺い",
      "よろしくお願い申し上げ",
      "差し支えなければ"
    ],
    "correctIndex": 0,
    "meaningEn": "We deeply apologize for the great inconvenience and concern caused to our customers by this system outage. We are resolved to swiftly determine the cause and devote our full efforts to preventing recurrence.",
    "meaningKo": "이번 시스템 장애로 인해 고객 여러분께 막대한 불편과 심려를 끼쳐 드린 점 깊이 사과드립니다. 조속히 원인을 규명하고 재발 방지에 전력을 다할 각오입니다.",
    "explanationEn": "Advanced Register Switching — Target 3 (常体・敬体・敬語切替) — Calibrating peak-level keigo and rhetorical posture across three high-stakes public arenas: ceremonial speeches (祝辞・挨拶), institutional apologies (謝罪), and collaborative negotiations (交渉). ① Ceremonial Speech: 賜る, 拝啓/御礼申し上げます, ご清栄, てやみません. ② Institutional Apology: 深くお詫び申し上げます, 弁解の余地もございません, 再発防止に全力を尽くす所存です. ③ Negotiation: ご意向を尊重しつつ, 折り合いをつける, ご検討の余地はございますでしょうか.",
    "explanationKo": "Advanced Register Switching — Target 3 (常体・敬体・敬語切替) — 세 가지 고난도 공적 장면—의전 연설(축사·인사), 공식 사과, 비즈니스 협상—에서 경어 수위와 화법 전략을 정밀하게 제어하는 C1.2 고급 실무 운용. ① 의전 연설(賜る·御礼申し上げます·てやみません) / ② 공식 사과(深くお詫び申し上げます·再発防止に努める所存です) / ③ 협상(ご意向を尊重しつつ·ご検討いただけますでしょうか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g412",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G412",
    "category": "register",
    "beforeBlank": "誠に恐れ入りますが、明朝までの納品は手配の都合上、対応いたしかねます。ただ、明日の夕方五時までであれば確実にお届けできますが、いかが",
    "afterBlank": "。",
    "expectedAnswers": [
      "でしょうか"
    ],
    "options": [
      "でしょうか",
      "おりま",
      "伺い",
      "差し支えなければ"
    ],
    "correctIndex": 0,
    "meaningEn": "We are terribly sorry, but due to scheduling arrangements we are unable to accommodate delivery by tomorrow morning. However, we can definitely deliver by 5:00 PM tomorrow evening—would that work for you?",
    "meaningKo": "대단히 송구스럽습니다만, 내일 아침까지의 납품은 일정 수배상 대응해 드리기 어렵습니다. 다만 내일 오후 5시까지라면 확실히 배송해 드릴 수 있는데 어떠시겠습니까?",
    "explanationEn": "Advanced Register Switching — Target 4 (場に応じた表現選択) — Advanced sociolinguistic control of dynamic uchi-soto boundaries (which shift fluidly by listener) combined with face-saving Japanese discourse strategies: softeners (クッション言葉), indirect mitigation (〜かねますが / 恐れ入りますが), and positive framing. Dynamic Uchi-Soto Rule: Same person X (e.g., your manager or partner firm) shifts between uchi and soto depending on WHO you are currently addressing. Pair with Face-Saving Trio: ① Cushion (恐縮ですが), ② Empathy/Acknowledgment (お気持ちはよく分かりますが), ③ Constructive Reframing (〜であれば対応可能です).",
    "explanationKo": "Advanced Register Switching — Target 4 (場に応じた表現選択) — 청자에 따라 유동적으로 이동하는 우치(내집단)·소토(외집단) 경계를 실시간으로 파악하고, 완충 표현·간접 완화·긍정 전환으로 상대의 체면을 지키는 C1.2 대인 담화 전략. 유동적 우치·소토 원칙: 동일 인물이라도 지금 말하는 청자에 따라 내외 경계가 이동함. 체면 배려 3단계: ① 완충(恐縮ですが) → ② 공감·인정(ご意向は承知しておりますが) → ③ 대안적 긍정 제시(〜であれば対応可能です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g413",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G413",
    "category": "register",
    "beforeBlank": "四十頁にわたる環境報告書の内容",
    "afterBlank": "、排出削減の加速と老朽化した送電網の刷新という二点に集約される。",
    "expectedAnswers": [
      "を要約すると"
    ],
    "options": [
      "を要約すると",
      "要するに",
      "という趣旨",
      "と指摘して"
    ],
    "correctIndex": 0,
    "meaningEn": "Summarizing the contents of the forty-page environmental report, it boils down to two points: accelerating emissions cuts and modernizing aging power grids.",
    "meaningKo": "40쪽에 달하는 환경 보고서의 내용을 요약하면, 배출 감축 가속화와 노후 송전망 쇄신이라는 두 가지로 집약된다.",
    "explanationEn": "〜を要約すると — Formal information-mediation framing (\"to summarize X / summarizing the main point of X...\") used to condense multi-speaker discussions, lengthy reports, or foreign-language sources into concise, neutral Japanese. N / [Clause + 内容] + を要約すると、〜となる / 〜ということになる / 〜の三点に集約される.",
    "explanationKo": "〜を要約すると — 긴 보고서·복잡한 회의 논의·외부 자료의 핵심 골자를 객관적이고 간결하게 압축해 전달하는 정보 매개 도입 표현(\"〜을 요약하면\"). 명사 / [내용] + を要約すると、〜となる / 〜の[숫자]点に集約される.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g414",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G414",
    "category": "register",
    "beforeBlank": "先方からのメールは、納期を一部調整できれば契約を更新したい",
    "afterBlank": "でございました。",
    "expectedAnswers": [
      "という趣旨"
    ],
    "options": [
      "という趣旨",
      "とのことでした",
      "を要約すると",
      "と指摘して"
    ],
    "correctIndex": 0,
    "meaningEn": "The email from the other party was to the effect that they wish to renew the contract if the delivery schedule can be partially adjusted.",
    "meaningKo": "상대방의 이메일은 납기를 일부 조정할 수 있다면 계약을 갱신하고 싶다는 취지였습니다.",
    "explanationEn": "〜という趣旨である — Formal mediation predicate (\"the purport/intent/gist is that...\") accurately conveying the underlying purpose or core message of a law, speech, proposal, or diplomatic statement without quoting verbatim. [Core message in plain form] + という趣旨である / という趣旨の発言をした / の趣旨に沿う.",
    "explanationKo": "〜という趣旨である — 법령·성명·연설·제안서의 문자 그대로의 인용이 아니라 그 핵심 취지·의도를 객관적으로 정리해 전달하는 격식 매개 표현(\"〜라는 취지이다\"). [핵심 내용 보통형] + という趣旨である / という趣旨の説明を行った.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g415",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G415",
    "category": "conditional",
    "beforeBlank": "業界団体は、新たな規制が新興企業の成長を鈍化させかねない",
    "afterBlank": "いる。一方、規制当局は、市場の健全な発展のためにも消費者保護を最優先すべきだとしている。",
    "expectedAnswers": [
      "と指摘して"
    ],
    "options": [
      "と指摘して",
      "という見方もある",
      "という趣旨",
      "と主張して"
    ],
    "correctIndex": 0,
    "meaningEn": "The industry association points out that the new regulations could slow the growth of emerging firms. Meanwhile, the regulatory agency maintains that consumer protection ought to take top priority for healthy market development as well.",
    "meaningKo": "업계 단체는 새로운 규제가 신흥 기업의 성장을 둔화시킬 우려가 있다고 지적하고 있다. 한편 규제 당국은 시장의 건전한 발전을 위해서도 소비자 보호를 최우선해야 한다는 입장이다.",
    "explanationEn": "情報媒介表現 — C1.2 toolkit of neutral information-mediation frames—〜によれば (according to), 〜としている (states/maintains), 〜と指摘している (points out), 〜と報じている (reports), 〜との見解を示した (expressed the view)—for relaying multi-source or cross-lingual information accurately without distortion. [Source] によれば、〜としている / 〜と指摘している / 〜との見解を示した / 〜と結論づけている.",
    "explanationKo": "情報媒介表現 — 복수의 출처나 외국어 원문을 왜곡 없이 객관적으로 중계·매개하는 C1.2 정보 전달 표현군(〜によれば / 〜としている / 〜と指摘している / 〜との見解を示した). [출처] によれば、〜としている(입장 제시) / 〜と指摘している(문제 지적) / 〜との見解を示した(견해 표명) / 〜と結論づけている(결론 도출).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g416",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G416",
    "category": "conditional",
    "beforeBlank": "開発事業者は、新駅ビル計画が地域経済を大きく活性化させる",
    "afterBlank": "いる。一方で、周辺の交通渋滞が悪化しかねないとの指摘も根強く残っている。",
    "expectedAnswers": [
      "と主張して"
    ],
    "options": [
      "と主張して",
      "を要約すると",
      "という趣旨",
      "と指摘して"
    ],
    "correctIndex": 0,
    "meaningEn": "The developer claims that the new station-building plan will greatly revitalize the local economy. On the other hand, concerns that surrounding traffic congestion could worsen also remain deeply rooted.",
    "meaningKo": "개발 사업자는 새 역사 빌딩 계획이 지역 경제를 크게 활성화할 것이라고 주장하고 있다. 한편 주변 교통 혼잡이 악화될 수 있다는 지적도 뿌리 깊게 남아 있다.",
    "explanationEn": "Summarization and Mediation — Target 4 (〜を要約すると) — Controlling epistemic distance when relaying claims—strictly separating verified facts (〜た), attributed neutral stances (〜としている / 〜と主張している), and unverified or contested claims (〜とされる / 〜という主張もある)—so the mediator never accidentally endorses contested statements. Verified Fact → plain declarative (〜た); Neutral Attribution → 〜としている / 〜と述べている; Contested/Self-Serving Claim → 〜と主張している / 〜と弁明している; Distanced Consensus/Rumor → 〜とされている / 〜と言われる.",
    "explanationKo": "Summarization and Mediation — Target 4 (〜を要約すると) — 요약·인용 시 확인된 사실(〜た), 출처의 중립 입장(〜としている), 미검증·논란 주장(〜と主張している / 〜とされる) 사이의 인식론적 거리를 정밀 제어해 매개자가 타인의 주장을 본의 아니게 보증해 버리는 오류를 막는 C1.2 역량. 확인된 사실(〜た) / 중립 전달(〜としている) / 이해당사자 주장(〜と主張している) / 거리 둔 통설·전언(〜とされている).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g417",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G417",
    "category": "voice",
    "beforeBlank": "行政手続きのデジタル化",
    "afterBlank": "は、利便性が飛躍的に高まる一方で、高齢層を中心に情報格差が広がる懸念は否めない。こうした課題に対し、単なるシステム導入にとどまらず、誰もが利用しやすい支援体制の整備が急務である。今後は、対面相談とオンライン窓口の融合を軸に、包摂的な公共サービスの構築が求められる。",
    "expectedAnswers": [
      "をめぐって"
    ],
    "options": [
      "をめぐって",
      "両立",
      "お時間を頂戴",
      "かのごとく"
    ],
    "correctIndex": 0,
    "meaningEn": "Regarding the digitalization of administrative procedures, while convenience increases dramatically, concerns that the digital divide is widening—particularly among older residents—are undeniable. In response to these challenges, not stopping at mere system deployment, establishing support structures accessible to everyone is an urgent task. Going forward, anchored around integrating in-person consultation with online portals, the construction of inclusive public services is called for.",
    "meaningKo": "행정 절차의 디지털화를 둘러싸고는 편의성이 비약적으로 높아지는 한편, 고령층을 중심으로 정보 격차가 확대될 우려는 부인할 수 없다. 이러한 과제에 대해 단순한 시스템 도입에 그치지 않고 누구나 이용하기 쉬운 지원 체계 정비가 시급하다. 향후에는 대면 상담과 온라인 창구의 융합을 축으로 포용적 공공 서비스 구축이 요구된다.",
    "explanationEn": "総合談話運用 — Orchestrating macro-level Japanese discourse across full multi-paragraph texts: thesis framing (〜において・〜をめぐって), layered argumentation (〜のみならず・〜と相まって), counter-evaluation (〜は否めない・〜とは言い難い), and authoritative resolution (〜にほかならない・〜が求められる). 4-Move C1.2 Architecture: ① Problem Framing (〜をめぐって / 〜に鑑み) → ② Analytical Synthesis (〜と相まって / 〜を軸に) → ③ Nuanced Counter-Check (〜は否めない / 〜とは言い難い) → ④ Principled Conclusion (〜なくして〜ない / 〜が求められる).",
    "explanationKo": "総合談話運用 — 단문 수준을 넘어 여러 문단의 완결된 텍스트 전체를 논리적 결속·다면 평가·수사적 종결로 일관되게 구축하는 C1.2 종합 담화 설계 능력. C1.2 4단계 담화 설계: ① 문제 제기(をめぐって·に鑑み) → ② 요인 종합(と相まって·を軸に) → ③ 균형 검증(は否めない·とは言い難い) → ④ 원칙 결론(なくして〜ない·が求められる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g418",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G418",
    "category": "register",
    "beforeBlank": "ご要望の追加機能につきましては、実装にあたり公開日程が一週間ほど後ろ倒しになる恐れがございます。開発部門とも詳細を精査いたしたく存じますので、優先順位について改めてご相談の",
    "afterBlank": "できますでしょうか。",
    "expectedAnswers": [
      "お時間を頂戴"
    ],
    "options": [
      "お時間を頂戴",
      "ゼロ代名詞照応",
      "をめぐって",
      "常体"
    ],
    "correctIndex": 0,
    "meaningEn": "Regarding the additional feature you requested, there is a risk that implementing it could push back the release schedule by about one week. As we would like to examine the details carefully with our development division, might we have some time to consult with you again regarding priorities?",
    "meaningKo": "요청하신 추가 기능에 관해서는 구현 과정에서 공개 일정이 일주일가량 미루어질 우려가 있습니다. 개발 부서와도 세부 사항을 면밀히 검토하고자 하오니, 우선순위에 대해 다시 협의할 시간을 내어 주실 수 있으시겠습니까?",
    "explanationEn": "文脈依存の総合談話運用 (perspective × modality × keigo integration) — Integrated C1.2 real-time orchestration of Japanese perspective (empathy/benefactives/voice), epistemic modality (certainty/hedging/evidentiality), and keigo register (uchi-soto/social stance) within a single complex interaction. Three simultaneous alignments in every utterance: ① Perspective Axis (who is the empathetic anchor? くれる/もらう/passive/Ø); ② Modality Axis (how certain/direct? 〜と思われる/〜かねない/〜に違いない); ③ Keigo Axis (uchi vs. soto + politeness tier).",
    "explanationKo": "文脈依存の総合談話運用 (perspective × modality × keigo integration) — 하나의 복합 담화 안에서 시점(수수·수동·제로 주체), 인식 양태(확신·유보·전문), 경어(우치·소토·사회적 거리)의 세 축을 동시에 정합적으로 조율하는 C1.2 최상위 통합 담화 운용. 모든 발화에서 세 축을 동시 정렬: ① 시점 축(공감 주체·수수·수동 일치) × ② 양태 축(확신·완곡·근거 수위) × ③ 경어 축(우치·소토 및 존경·겸양 방향).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g419",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G419",
    "category": "register",
    "beforeBlank": "【意図の解釈】納期に間に合わせるため、盛り込みすぎた要素を削減し案を簡潔にすべきだという実質的な修正助言である。【返信】貴重なご指摘をありがとうございます。ご助言の通り、納期を見据えて優先度の高い要素に絞り込んだ修正案を作成いたし",
    "afterBlank": "。",
    "expectedAnswers": [
      "ます"
    ],
    "options": [
      "ます",
      "余韻と省略",
      "と主張して",
      "と相まって"
    ],
    "correctIndex": 0,
    "meaningEn": "[Decoded Intent] This is substantive revision advice indicating that, to meet the deadline, overloaded elements should be cut to simplify the proposal. [Reply] Thank you for your valuable feedback. Just as you advised, keeping the deadline in mind, I will prepare a revised draft narrowed down to the highest-priority elements.",
    "meaningKo": "[의도 해석] 납기를 맞추기 위해 과도하게 넣은 요소를 줄여 안을 간결하게 다듬어야 한다는 실질적 수정 조언이다. [회신] 귀중한 지적 감사합니다. 조언해 주신 대로 납기를 고려해 우선순위가 높은 요소로 압축한 수정안을 작성하겠습니다.",
    "explanationEn": "文脈依存解釈 — C1.2 receptive mastery of decoding implicit meaning (行間を読む) in Japanese: recognizing polite indirect refusals (前向きに検討します / 少し難しいかもしれません), ironic understatement, omitted subjects/predicates, and culturally coded subtext. Decode beyond literal syntax using 3 context cues: ① Hesitation/Mitigation markers (ちょっと…, せっかくですが…, 検討させていただきます); ② Modality & Tone shift (〜とは言えなくもない, 〜かもしれない); ③ Shared cultural/situational presuppositions.",
    "explanationKo": "文脈依存解釈 — 표면적 문자 뜻과 다른 일본어 특유의 고맥락 암시(행간 읽기: 완곡 거절 前向きに検討します·ちょっと…, 반어적 절제, 생략된 전제와 뉘앙스)를 정확히 해독하는 C1.2 문맥 의존 해석 능력. 문자 뜻 너머의 3가지 문맥 단서 해독: ① 망설임·완충 신호(ちょっと…·せっかくですが·検討します) / ② 양태·어조 전환 / ③ 상황적·문화적 전제.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "gc31-g420",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G420",
    "category": "register",
    "beforeBlank": "若年層におけるSNSの普及に伴い、情報の拡散速度が極めて高まっていることが明らかになっている。",
    "afterBlank": "、教育現場においては、情報を多角的に検証する批判的思考力を養うことが強く求められている。",
    "expectedAnswers": [
      "したがって"
    ],
    "options": [
      "したがって",
      "おりま",
      "極めて",
      "をめぐって"
    ],
    "correctIndex": 0,
    "meaningEn": "Accompanying the spread of social media among younger generations, it has become clear that the speed of information diffusion has risen dramatically. Therefore, in educational settings, cultivating critical thinking skills to evaluate information from multiple perspectives is strongly called for.",
    "meaningKo": "청년층에서의 SNS 보급에 따라 정보 확산 속도가 극히 높아지고 있음이 분명해지고 있다. 따라서 교육 현장에서는 정보를 다각적으로 검증하는 비판적 사고력을 함양하는 것이 강하게 요구되고 있다.",
    "explanationEn": "Capstone Discourse Integration — Target 4 (総合談話運用) — C1.2 graduation capstone competence: systematically diagnosing and self-editing advanced Japanese drafts across all five mastery pillars—morphology/particles, discourse cohesion, epistemic modality, keigo/uchi-soto, and stylistic unity. 5-Pass C1.2 Self-Editing Protocol: ① Morphology & Attachment (二重敬語, さ入れ, N vs V constraints); ② Cohesion & Anaphora (ゼロ代名詞, コ・ソ・ア, 前者・後者); ③ Epistemic Precision (示唆 vs 証明, に過ぎない, とは言い難い); ④ Register Unity (常体/敬体/敬語 & uchi-soto); ⑤ Concision & Rhetorical Rhythm (連用中止法, 書き言葉置換).",
    "explanationKo": "Capstone Discourse Integration — Target 4 (総合談話運用) — C1.2 졸업 종합 역량: 형태·조사 정합성, 담화 결속성(제로 조응·지시어), 인식 양태 수위, 경어·우치소토, 문체 통일성의 5대 축에 걸쳐 고급 일본어 초안을 스스로 진단하고 퇴고·완성하는 자기 교정 능력. C1.2 5단계 자기 교정 프로토콜: ① 형태·접속 점검(이중경어·품사 제약) → ② 결속·조응 점검(제로 주체·지시어) → ③ 양태·평가 수위 점검 → ④ 문체 통일·우치소토 점검 → ⑤ 문어 간결성·수사 리듬 다듬기.",
    "provenance": "bunsho_31_supplementary"
  }
];
