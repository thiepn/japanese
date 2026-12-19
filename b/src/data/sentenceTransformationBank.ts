import type { SentenceTransformationItem } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Authored Contextual Sentence Transformations (223 items across all 112 units & 10 courses).
 * Reported separately from verified deterministic morphological transformations (206 verb + adjective items).
 * Strictly isolated from all 602 held-out assessment items (0% overlap verified).
 */
export const BUNSHO_31_CONTEXTUAL_TRANSFORMATION_BANK: SentenceTransformationItem[] = [
  {
    "id": "tr31-a11-u01-g001",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G001",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "私はミナです。デザイナーです。",
    "sourceEn": "I am Mina. I am a designer.",
    "sourceKo": "저는 미나입니다. 디자이너입니다.",
    "instructionEn": "Transform this polite noun/na-adjective statement into polite negative (〜ではありません / 〜じゃありません).",
    "instructionKo": "이 정중 서술문을 정중 부정문(〜ではありません / 〜じゃありません)으로 바꾸세요.",
    "expectedAnswers": [
      "私はミナです。デザイナーではありません。",
      "私はミナです。デザイナーじゃありません。",
      "私はミナです。デザイナーではありません",
      "私はミナです。デザイナーじゃありません"
    ],
    "requiredKeyComponents": [
      "ありません"
    ],
    "knownErrorPatterns": [
      {
        "pattern": "私はミナです。デザイナーですない",
        "reason": "Do not attach ない directly after です; use ではありません / じゃありません.",
        "reasonKo": "です 뒤에 ない를 직접 붙이지 말고 ではありません / じゃありません을 쓰세요.",
        "category": "grammar"
      }
    ],
    "explanationEn": "Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "정중 계사 です의 부정은 ではありません(격식 정중) 또는 じゃありません(회화 정중)입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u01-g002",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G002",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "学生ではありません。会社員です。",
    "sourceEn": "I am not a student. I am an office worker.",
    "sourceKo": "학생이 아닙니다. 회사원입니다.",
    "instructionEn": "Transform this polite noun/na-adjective statement into polite negative (〜ではありません / 〜じゃありません).",
    "instructionKo": "이 정중 서술문을 정중 부정문(〜ではありません / 〜じゃありません)으로 바꾸세요.",
    "expectedAnswers": [
      "学生ではありません。会社員ではありません。",
      "学生ではありません。会社員じゃありません。",
      "学生ではありません。会社員ではありません",
      "学生ではありません。会社員じゃありません"
    ],
    "requiredKeyComponents": [
      "ありません"
    ],
    "knownErrorPatterns": [
      {
        "pattern": "学生ではありません。会社員ですない",
        "reason": "Do not attach ない directly after です; use ではありません / じゃありません.",
        "reasonKo": "です 뒤에 ない를 직접 붙이지 말고 ではありません / じゃありません을 쓰세요.",
        "category": "grammar"
      }
    ],
    "explanationEn": "Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "정중 계사 です의 부정은 ではありません(격식 정중) 또는 じゃありません(회화 정중)입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u02-g004-1",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G004",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "あれは何？",
    "sourceEn": "What is that over there?",
    "sourceKo": "저것은 무엇입니까?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (これ・それ・あれ・どれ).",
    "instructionKo": "이 반말 의문문을 これ・それ・あれ・どれ에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "あれは何ですか。",
      "あれは何ですか",
      "すみません、あれは何ですか。"
    ],
    "requiredKeyComponents": [
      "あれ"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "あれは何？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "これ・それ・あれ・どれ — Standalone demonstrative pronouns (\"this one\", \"that one near you\", \"that one over there\", \"which one?\") structured by speaker-listener distance. Used independently as nouns before particles (は・が・を・の): これ (near speaker), それ (near listener), あれ (far from both), どれ (which of 3+).",
    "explanationKo": "これ・それ・あれ・どれ — 화자와 청자 사이의 거리에 따라 사물을 단독으로 가리키는 지시대명사(\"이것·그것·저것·어느 것\")입니다. 명사처럼 단독으로 조사(は·が·を·の) 앞에 쓰입니다: これ(화자 근처), それ(청자 근처), あれ(둘 다에서 먼 곳), どれ(셋 이상 중 어느 것).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u02-g005-2",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G005",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "このお茶碗はだれの？",
    "sourceEn": "Whose bowl/cup is this?",
    "sourceKo": "이 찻잔은 누구의 것입니까?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (この・その・あの).",
    "instructionKo": "이 반말 의문문을 この・その・あの에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "このお茶碗はだれのですか。",
      "このお茶碗はだれのですか",
      "このカップはだれのですか。",
      "この茶碗はいくらですか。"
    ],
    "requiredKeyComponents": [
      "この"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "このお茶碗はだれの？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "この・その・あの — Demonstrative determiners (\"this N\", \"that N\", \"that N over there\", \"which N?\") that MUST directly precede a noun. この / その / あの / どの + Noun (+ particle). Never used standalone before は・が・です.",
    "explanationKo": "この・その・あの — 반드시 명사 앞에 붙어 그 명사를 한정하는 연체 지시어(\"이 ~ / 그 ~ / 저 ~ / 어느 ~\")입니다. この / その / あの / どの + 명사 (+ 조사). 명사 없이 단독으로 쓰지 않습니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u03-g007-1",
    "level": "A1.1",
    "unitId": "a11-u03",
    "targetId": "G007",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "エレベーターはどこ？",
    "sourceEn": "Where is the elevator?",
    "sourceKo": "엘리베이터는 어디입니까?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (ここ・そこ・あそこ・どこ).",
    "instructionKo": "이 반말 의문문을 ここ・そこ・あそこ・どこ에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "エレベーターはどこですか。",
      "エレベーターはどこですか",
      "すみません、受付はどこですか。",
      "チケット売り場はどこですか。"
    ],
    "requiredKeyComponents": [
      "どこ"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "エレベーターはどこ？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "ここ・そこ・あそこ・どこ — Spatial demonstrative pronouns designating locations relative to speaker and listener (\"here\", \"there near you\", \"over there\", \"where?\"). ここ / そこ / あそこ / どこ + particle (は・です・に・で・から・まで). Polite equivalents: こちら・そちら・あちら・どちら.",
    "explanationKo": "ここ・そこ・あそこ・どこ — 화자와 청자의 위치를 기준으로 장소(\"여기·거기·저기·어디\")를 가리키는 장소 지시대명사입니다. ここ / そこ / あそこ / どこ + 조사(は·です·に·で 등). 정중 표현은 こちら·そちら·あちら·どちら입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u03-g008",
    "level": "A1.1",
    "unitId": "a11-u03",
    "targetId": "G008",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "会議室は四階です。",
    "sourceEn": "The meeting room is on the fourth floor.",
    "sourceKo": "회의실은 4층입니다.",
    "instructionEn": "Transform this polite noun/na-adjective statement into polite negative (〜ではありません / 〜じゃありません).",
    "instructionKo": "이 정중 서술문을 정중 부정문(〜ではありません / 〜じゃありません)으로 바꾸세요.",
    "expectedAnswers": [
      "会議室は四階ではありません。",
      "会議室は四階じゃありません。",
      "会議室は四階ではありません",
      "会議室は四階じゃありません"
    ],
    "requiredKeyComponents": [
      "ありません"
    ],
    "knownErrorPatterns": [
      {
        "pattern": "会議室は四階ですない",
        "reason": "Do not attach ない directly after です; use ではありません / じゃありません.",
        "reasonKo": "です 뒤에 ない를 직접 붙이지 말고 ではありません / じゃありません을 쓰세요.",
        "category": "grammar"
      }
    ],
    "explanationEn": "Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "정중 계사 です의 부정은 ではありません(격식 정중) 또는 じゃありません(회화 정중)입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u04-g009",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G009",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "今は午後四時半です。",
    "sourceEn": "It is 4:30 PM right now.",
    "sourceKo": "지금은 오후 4시 반입니다.",
    "instructionEn": "Transform this polite noun/na-adjective statement into polite negative (〜ではありません / 〜じゃありません).",
    "instructionKo": "이 정중 서술문을 정중 부정문(〜ではありません / 〜じゃありません)으로 바꾸세요.",
    "expectedAnswers": [
      "今は午後四時半ではありません。",
      "今は午後四時半じゃありません。",
      "今は午後四時半ではありません",
      "今は午後四時半じゃありません"
    ],
    "requiredKeyComponents": [
      "ありません"
    ],
    "knownErrorPatterns": [
      {
        "pattern": "今は午後四時半ですない",
        "reason": "Do not attach ない directly after です; use ではありません / じゃありません.",
        "reasonKo": "です 뒤에 ない를 직접 붙이지 말고 ではありません / じゃありません을 쓰세요.",
        "category": "grammar"
      }
    ],
    "explanationEn": "Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "정중 계사 です의 부정은 ではありません(격식 정중) 또는 じゃありません(회화 정중)입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u04-g010",
    "level": "A1.1",
    "unitId": "a11-u04",
    "targetId": "G010",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "妹は二十歳です。",
    "sourceEn": "My younger sister is twenty years old.",
    "sourceKo": "여동생은 스무 살입니다.",
    "instructionEn": "Transform this polite noun/na-adjective statement into polite negative (〜ではありません / 〜じゃありません).",
    "instructionKo": "이 정중 서술문을 정중 부정문(〜ではありません / 〜じゃありません)으로 바꾸세요.",
    "expectedAnswers": [
      "妹は二十歳ではありません。",
      "妹は二十歳じゃありません。",
      "妹は二十歳ではありません",
      "妹は二十歳じゃありません"
    ],
    "requiredKeyComponents": [
      "ありません"
    ],
    "knownErrorPatterns": [
      {
        "pattern": "妹は二十歳ですない",
        "reason": "Do not attach ない directly after です; use ではありません / じゃありません.",
        "reasonKo": "です 뒤에 ない를 직접 붙이지 말고 ではありません / じゃありません을 쓰세요.",
        "category": "grammar"
      }
    ],
    "explanationEn": "Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "정중 계사 です의 부정은 ではありません(격식 정중) 또는 じゃありません(회화 정중)입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u05-g012",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G012",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "駅の近くにコンビニがあります。",
    "sourceEn": "There is a convenience store near the station.",
    "sourceKo": "역 근처에 편의점이 있습니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "駅の近くにコンビニがありません。",
      "駅の近くにコンビニがありません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "駅の近くにコンビニがあります。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (が あります).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (が あります).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u05-g013",
    "level": "A1.1",
    "unitId": "a11-u05",
    "targetId": "G013",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "家に猫が一匹います。",
    "sourceEn": "There is one cat at my house.",
    "sourceKo": "집에 고양이가 한 마리 있습니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "家に猫が一匹いません。",
      "家に猫が一匹いません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "家に猫が一匹います。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (が います).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (が います).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u06-g015",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "私はコーヒーを飲みません。お茶を飲みます。",
    "sourceEn": "I do not drink coffee. I drink tea.",
    "sourceKo": "저는 커피를 마시지 않습니다. 차를 마십니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "私はコーヒーを飲みません。お茶を飲みません。",
      "私はコーヒーを飲みません。お茶を飲みません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "私はコーヒーを飲みません。お茶を飲みます。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (〜ます / 〜ません).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (〜ます / 〜ません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u06-g016",
    "level": "A1.1",
    "unitId": "a11-u06",
    "targetId": "G016",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "朝ごはんにパンと卵を食べます。",
    "sourceEn": "I eat bread and eggs for breakfast.",
    "sourceKo": "아침 식사로 빵과 달걀을 먹습니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "朝ごはんにパンと卵を食べません。",
      "朝ごはんにパンと卵を食べません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "朝ごはんにパンと卵を食べます。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (を (direct object)).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (を (direct object)).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u07-g018",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G018",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "日曜日に美術館へ行きます。",
    "sourceEn": "I will go to the art museum on Sunday.",
    "sourceKo": "일요일에 미술관에 갑니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "日曜日に美術館へ行きません。",
      "日曜日に美術館へ行きません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "日曜日に美術館へ行きます。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (へ / に (destination)).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (へ / に (destination)).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u07-g019",
    "level": "A1.1",
    "unitId": "a11-u07",
    "targetId": "G019",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "毎日、電車で会社へ行きます。",
    "sourceEn": "I go to the office by train every day.",
    "sourceKo": "매일 전철로 회사에 갑니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "毎日、電車で会社へ行きません。",
      "毎日、電車で会社へ行きません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "毎日、電車で会社へ行きます。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (で (means of transport)).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (で (means of transport)).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u08-g021",
    "level": "A1.1",
    "unitId": "a11-u08",
    "targetId": "G021",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "週末は図書館で日本語を勉強します。",
    "sourceEn": "On weekends, I study Japanese at the library.",
    "sourceKo": "주말에는 도서관에서 일본어를 공부합니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "週末は図書館で日本語を勉強しません。",
      "週末は図書館で日本語を勉強しません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "週末は図書館で日本語を勉強します。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (で (place of action)).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (で (place of action)).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u08-g022-2",
    "level": "A1.1",
    "unitId": "a11-u08",
    "targetId": "G022",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "毎日運動します。お酒はあまり飲みません。",
    "sourceEn": "I often take walks. However, I do not drink sweet beverages very often.",
    "sourceKo": "자주 산책을 합니다. 하지만 단 음료는 별로 마시지 않습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 毎日・よく・ときどき・あまり (Include one affirmative adverb + ます and あまり + ません.).",
    "instructionKo": "제시된 일본어 문장을 「毎日・よく・ときどき・あまり」 구문을 살린 목표 표현으로 재구성하세요 (긍정 호응: いつも·毎日·よく·ときどき + 긍정 서술어. 부정 호응: あまり(별로) / 全然(전혀) + 부정 서술어(〜ません / 〜くないです).).",
    "expectedAnswers": [
      "よく散歩をします。でも、甘い飲み物はあまり飲みません。",
      "よく散歩をします。でも、甘い飲み物はあまり飲みません"
    ],
    "requiredKeyComponents": [
      "よく"
    ],
    "explanationEn": "毎日・よく・ときどき・あまり — Adverbs expressing habit frequency (\"every day\", \"often\", \"sometimes\", \"not very often\"), with mandatory negative-polarity agreement for あまり and 全然. Affirmative adverbs: いつも (always), 毎日 (every day), よく (often), ときどき (sometimes) + Verb-ます. Negative-polarity adverbs: あまり (not very) / 全然 (not at all) + Verb-ません.",
    "explanationKo": "毎日・よく・ときどき・あまり — 행동의 빈도(\"매일·자주·가끔·별로 ~않다\")를 나타내는 빈도 부사이며, 「あまり·全然」은 반드시 부정 서술어와 호응합니다. 긍정 호응: いつも·毎日·よく·ときどき + 긍정 서술어. 부정 호응: あまり(별로) / 全然(전혀) + 부정 서술어(〜ません / 〜くないです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u09-g023-1",
    "level": "A1.1",
    "unitId": "a11-u09",
    "targetId": "G023",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "今日はとても暖かいです。",
    "sourceEn": "This tea is very delicious.",
    "sourceKo": "이 차는 매우 맛있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜いです (Use [Noun]は + [い-adj]です.).",
    "instructionKo": "제시된 일본어 문장을 「〜いです」 구문을 살린 목표 표현으로 재구성하세요 (서술어: [い형용사] + です(高いです·おいしいです). 명사 수식: [い형용사] + 명사(高い本 — の나 な를 넣지 않음).).",
    "expectedAnswers": [
      "このお茶はとてもおいしいです。",
      "このお茶はとてもおいしいです",
      "この部屋は広いです。"
    ],
    "requiredKeyComponents": [
      "おいしいです"
    ],
    "explanationEn": "〜いです — Polite non-past affirmative predicates using い-adjectives (true adjectives ending in -い) to describe qualities, states, and evaluations. Predicate: [い-adjective] + です (高いです, おいしいです). Pre-nominal modifier: [い-adjective] + Noun (高い本 — NO の or な).",
    "explanationKo": "〜いです — 「-い」로 끝나는 い형용사의 정중 현재 긍정 서술(\"〜합니다 / 〜해요\") 표현입니다. 서술어: [い형용사] + です(高いです·おいしいです). 명사 수식: [い형용사] + 명사(高い本 — の나 な를 넣지 않음).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u09-g024-2",
    "level": "A1.1",
    "unitId": "a11-u09",
    "targetId": "G024",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "そんなに辛くないです。",
    "sourceEn": "This curry is not very spicy.",
    "sourceKo": "이 카레는 별로 맵지 않습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜くないです (Use あまり + [い-adj stem]くないです.).",
    "instructionKo": "제시된 일본어 문장을 「〜くないです」 구문을 살린 목표 표현으로 재구성하세요 (어미 「い」 탈락 + くないです(일상 정중) 또는 くありません(격식 정중). 불규칙: いい → よくないです / よくありません.).",
    "expectedAnswers": [
      "このカレーはあまり辛くないです。",
      "このカレーはあまり辛くないです",
      "あまり辛くありません。"
    ],
    "requiredKeyComponents": [
      "くないです"
    ],
    "explanationEn": "〜くないです — Polite non-past negation of い-adjectives (\"is not [adj]\") by replacing final -い with -くないです (or formal -くありません). Drop final い + くないです (conversational polite) or くありません (formal polite). Irregular: いい → よくないです / よくありません.",
    "explanationKo": "〜くないです — い형용사의 어미 「い」를 「くないです」(격식: 「くありません」)로 바꾸어 정중하게 부정(\"〜하지 않습니다\")하는 표현입니다. 어미 「い」 탈락 + くないです(일상 정중) 또는 くありません(격식 정중). 불규칙: いい → よくないです / よくありません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a11-u10-g025-1",
    "level": "A1.1",
    "unitId": "a11-u10",
    "targetId": "G025",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "ここは静かな町です。",
    "sourceEn": "My town is very convenient. However, it is not bustling.",
    "sourceKo": "우리 동네는 매우 편리합니다. 하지만 번잡하지는 않습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using な-adjective + です / ではありません (Use な-adj + です / ではありません or な-adj + な + Noun.).",
    "instructionKo": "제시된 일본어 문장을 「な-adjective + です / ではありません」 구문을 살린 목표 표현으로 재구성하세요 (서술어: [어간] + です(静かです) / [어간] + ではありません·じゃありません(静かではありません). 명사 수식: [어간] + な + 명사(静かな町).).",
    "expectedAnswers": [
      "私の町はとても便利です。でも、にぎやかではありません。",
      "私の町はとても便利です。でも、にぎやかではありません",
      "駅はきれいですが、あまり有名ではありません。"
    ],
    "requiredKeyComponents": [
      "便利です"
    ],
    "explanationEn": "な-adjective + です / ではありません — Describes qualities using な-adjectives (adjectival nouns), which conjugate like nouns in the predicate (です / ではありません) and require な before a noun. Predicate: [Stem] + です (quiet: 静かです) / [Stem] + ではありません・じゃありません (静かではありません). Before a noun: [Stem] + な + Noun (静かな町).",
    "explanationKo": "な-adjective + です / ではありません — 서술어에서는 명사처럼 「です / ではありません」으로 활용하고, 명사를 수식할 때만 「な」를 붙이는 な형용사 구문입니다. 서술어: [어간] + です(静かです) / [어간] + ではありません·じゃありません(静かではありません). 명사 수식: [어간] + な + 명사(静かな町).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u01-g026",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G026",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "昨日、友達と美術館へ行きます。",
    "sourceEn": "(Convert to completed past tense) Yesterday, I went to an art museum with a friend.",
    "sourceKo": "(완료된 과거형으로 바꾸기) 어제 친구와 미술관에 갔습니다.",
    "instructionEn": "Transform this polite present sentence into polite past tense (〜ました) matching 〜ました.",
    "instructionKo": "이 정중 현재 문장을 〜ました에 맞는 정중 과거형(〜ました)으로 바꾸세요.",
    "expectedAnswers": [
      "昨日、友達と美術館へ行きました。",
      "昨日、友達と美術館へ行きました"
    ],
    "requiredKeyComponents": [
      "ました"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "昨日、友達と美術館へ行きます。",
        "reason": "Keep the sentence in completed past tense (〜ました), not non-past 〜ます.",
        "reasonKo": "현재형 〜ます가 아니라 완료 과거형 〜ました로 전환해야 합니다.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "〜ました: Verb ます-stem + ました (食べます→食べました, 飲みます→飲みました, 行きます→行きました, します→しました, 来ます→きました).",
    "explanationKo": "〜ました: 동사 ます어간 + ました (食べます→食べました, 飲みます→飲みました, 行きます→行きました, します→しました, 来ます→きました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u01-g027-2",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G027",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "昨日はどこへも行きませんでした。",
    "sourceEn": "Last night, I did not watch television.",
    "sourceKo": "어젯밤에는 텔레비전을 보지 않았습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ませんでした (Use a past time word + Verb-ませんでした.).",
    "instructionKo": "제시된 일본어 문장을 「〜ませんでした」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + ませんでした (食べません→食べませんでした, 行きません→行きませんでした, しません→しませんでした).).",
    "expectedAnswers": [
      "きのうの夜、テレビを見ませんでした。",
      "きのうの夜、テレビを見ませんでした",
      "今朝、コーヒーを飲みませんでした。"
    ],
    "requiredKeyComponents": [
      "ませんでした"
    ],
    "explanationEn": "〜ませんでした — Polite past negative verb ending stating that an action did not happen in the past (\"did not [V]\"). Verb ます-stem + ませんでした (食べません→食べませんでした, 行きません→行きませんでした, しません→しませんでした).",
    "explanationKo": "〜ませんでした — 과거에 어떤 동작을 하지 않았음을 정중하게 말하는 동사 과거 부정형(\"〜하지 않았습니다\")입니다. 동사 ます어간 + ませんでした (食べません→食べませんでした, 行きません→行きませんでした, しません→しませんでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u02-g029-1",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G029",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "温泉はとてもよかったです。天気はあまり寒くなかった。",
    "sourceEn": "The hot spring was very good. The weather was not very cold.",
    "sourceKo": "온천은 매우 좋았습니다. 날씨는 별로 춥지 않았습니다.",
    "instructionEn": "Convert this plain past い-adjective sentence into polite past (〜かったです).",
    "instructionKo": "이 보통체 과거 い형용사 문장을 정중 과거형(〜かったです)으로 바꾸세요.",
    "expectedAnswers": [
      "温泉はとてもよかったです。天気はあまり寒くなかったです。",
      "温泉はとてもよかったです。天気はあまり寒くなかったです",
      "旅行はとても楽しかったです。ホテルは高くなかったです。"
    ],
    "requiredKeyComponents": [
      "かったです"
    ],
    "explanationEn": "〜かったです / 〜くなかったです — Polite past affirmative (〜かったです) and past negative (〜くなかったです) forms of い-adjectives. Drop final い → + かったです (affirmative) / + くなかったです or くありませんでした (negative). Irregular: いい → よかったです / よくなかったです.",
    "explanationKo": "〜かったです / 〜くなかったです — い형용사의 정중 과거 긍정(\"〜했습니다\": 〜かったです)과 과거 부정(\"〜하지 않았습니다\": 〜くなかったです) 표현입니다. 어미 「い」 탈락 → + かったです(과거 긍정) / + くなかったです 또는 くありませんでした(과거 부정). 불규칙: いい → よかったです / よくなかったです.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u02-g030-2",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G030",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "とても静かでした。でも、駅からはあまり便利ではありませんでした。",
    "sourceEn": "The new library was very quiet and clean.",
    "sourceKo": "새 도서관은 매우 조용하고 깨끗했습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜でした / 〜ではありませんでした (Use な-adj stem + でした or ではありませんでした.).",
    "instructionKo": "제시된 일본어 문장을 「〜でした / 〜ではありませんでした」 구문을 살린 목표 표현으로 재구성하세요 (명사 / な형용사 어간 + でした(과거 긍정) / ではありませんでした 또는 じゃありませんでした(과거 부정).).",
    "expectedAnswers": [
      "新しい図書館はとても静かできれいでした。",
      "新しい図書館はとても静かできれいでした"
    ],
    "requiredKeyComponents": [
      "でした"
    ],
    "explanationEn": "〜でした / 〜ではありませんでした — Polite past affirmative (〜でした) and past negative (〜ではありませんでした / じゃありませんでした) copula for nouns and な-adjectives. Noun / な-adj stem + でした (affirmative) / ではありませんでした or じゃありませんでした (negative).",
    "explanationKo": "〜でした / 〜ではありませんでした — 명사와 な형용사의 정중 과거 긍정(\"〜였습니다\": 〜でした)과 과거 부정(\"〜가 아니었습니다\": 〜ではありませんでした) 구문입니다. 명사 / な형용사 어간 + でした(과거 긍정) / ではありませんでした 또는 じゃありませんでした(과거 부정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u03-g032",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G032",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "晩ごはんを食べて、本を読みます。",
    "sourceEn": "I eat dinner and read a book.",
    "sourceKo": "저녁을 먹고 책을 읽습니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "晩ごはんを食べて、本を読みません。",
      "晩ごはんを食べて、本を読みません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "晩ごはんを食べて、本を読みます。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (〜て、〜ます).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (〜て、〜ます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u03-g033",
    "level": "A1.2",
    "unitId": "a12-u03",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "家に帰ってから、晩ごはんを作ります。",
    "sourceEn": "After returning home, I make dinner.",
    "sourceKo": "집에 돌아가고 나서 저녁을 만듭니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "家に帰ってから、晩ごはんを作りません。",
      "家に帰ってから、晩ごはんを作りません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "家に帰ってから、晩ごはんを作ります。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (してから).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (してから).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u04-g035-1",
    "level": "A1.2",
    "unitId": "a12-u04",
    "targetId": "G035",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "どうぞここに座ってほしいです。",
    "sourceEn": "Please have a seat here.",
    "sourceKo": "어서 여기에 앉으세요.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (〜てください).",
    "instructionKo": "이 문장을 〜てください에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "どうぞここに座ってください。",
      "どうぞここに座ってください",
      "この資料を見てください。",
      "ここに名前を書いてください。"
    ],
    "requiredKeyComponents": [
      "てください"
    ],
    "explanationEn": "〜てください — Makes a polite request, instruction, or hospitable invitation (\"Please do [V]\"). Verb て-form + ください (見てください, 待ってください, 書いてください, 来てください).",
    "explanationKo": "〜てください — 상대방에게 어떤 행동을 정중하게 요청·지시·권유(\"〜해 주세요\")하는 표현입니다. 동사 て형 + ください (見てください·待ってください·書いてください·来てください).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u04-g036-2",
    "level": "A1.2",
    "unitId": "a12-u04",
    "targetId": "G036",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "すみません、もう一度ゆっくり言ってほしいです。",
    "sourceEn": "Excuse me, please say that slowly one more time.",
    "sourceKo": "죄송하지만 다시 한 번 천천히 말씀해 주세요.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (もう一{度|ど}).",
    "instructionKo": "이 문장을 もう一{度|ど}에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "すみません、もう一度ゆっくり言ってください。",
      "すみません、もう一度ゆっくり言ってください",
      "すみません、もう一度お願いします。"
    ],
    "requiredKeyComponents": [
      "もう一度"
    ],
    "explanationEn": "もう一{度|ど} — Adverbial phrase meaning \"one more time / once again\", essential for communication repair with 〜てください. もう一{度|ど} (もういちど) + Verb / 〜てください. Spoken alternative: もう一{回|かい} (もういっかい).",
    "explanationKo": "もう一{度|ど} — 말을 다시 듣거나 행동을 한 번 더 반복해 달라고 요청할 때 쓰는 핵심 부사 표현(\"한 번 더 / 다시 한 번\")입니다. もう一{度|ど} (もういちど) + 동사 / 〜てください. 일상 회화 대체 표현: もう一{回|かい} (もういっかい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u05-g037-1",
    "level": "A1.2",
    "unitId": "a12-u05",
    "targetId": "G037",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "仕事のあとで、いっしょにコーヒーを飲みましょう。",
    "sourceEn": "Won’t you have coffee together after work?",
    "sourceKo": "퇴근 후에 함께 커피 한잔하지 않으시겠습니까?",
    "instructionEn": "Soften this direct invitation (〜ましょう) into a considerate polite invitation question (〜ませんか).",
    "instructionKo": "직접 권유(〜ましょう)를 상대를 배려하는 정중 권유 의문문(〜ませんか)으로 바꾸세요.",
    "expectedAnswers": [
      "仕事のあとで、いっしょにコーヒーを飲みませんか。",
      "仕事のあとで、いっしょにコーヒーを飲みませんか",
      "いっしょにお茶を飲みませんか。",
      "今度、映画を見ませんか。"
    ],
    "requiredKeyComponents": [
      "ませんか"
    ],
    "explanationEn": "〜ませんか — Polite negative-question invitation (\"Won’t you [V] with me? / Would you like to [V]?\") that gives the listener gracious room to decline. Verb ます-stem + ませんか (いっしょに食べませんか, コーヒーを飲みませんか, 映画を見ませんか).",
    "explanationKo": "〜ませんか — 부정 의문 형식을 빌려 상대에게 거절할 여지를 남기며 정중하게 초대·권유(\"〜하지 않으시겠습니까?\")하는 표현입니다. 동사 ます어간 + ませんか (いっしょに食べませんか·コーヒーを飲みませんか·映画を見ませんか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u05-g038-2",
    "level": "A1.2",
    "unitId": "a12-u05",
    "targetId": "G038",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "少し休みます。",
    "sourceEn": "Let’s take a short break.",
    "sourceKo": "조금 쉽시다.",
    "instructionEn": "Transform this plain statement into a polite collaborative proposal (〜ましょう).",
    "instructionKo": "이 평서문을 함께 하자는 정중 권유 표현(〜ましょう)으로 바꾸세요.",
    "expectedAnswers": [
      "少し休みましょう。",
      "少し休みましょう",
      "ちょっと休みましょう。",
      "お茶を飲みましょう。"
    ],
    "requiredKeyComponents": [
      "ましょう"
    ],
    "explanationEn": "〜ましょう — Polite hortative/volitional verb ending proposing shared action (\"Let’s [V]\") or enthusiastically accepting a 〜ませんか invitation. Verb ます-stem + ましょう (行きましょう, 食べましょう, 休みましょう, 始めましょう).",
    "explanationKo": "〜ましょう — 함께 행동하자고 제안(\"〜합시다\")하거나, 「〜ませんか」 초대를 흔쾌히 수락할 때 쓰는 정중 권유형입니다. 동사 ます어간 + ましょう (行きましょう·食べましょう·休みましょう·始めましょう).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u06-g039-1",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G039",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "メロンパンを一つと水をお願いします。",
    "sourceEn": "Please give me one melonpan and water.",
    "sourceKo": "멜론빵 하나와 물을 주세요.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (〜をください).",
    "instructionKo": "이 문장을 〜をください에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "メロンパンを一つと水をください。",
      "メロンパンを一つと水をください",
      "すみません、このケーキを二つください。",
      "コーヒーを一杯ください。"
    ],
    "requiredKeyComponents": [
      "をください"
    ],
    "explanationEn": "〜をください — Polite phrase for ordering food/drinks or asking for a specific item at a shop (\"Please give me [Noun]\"). [Item Noun] + を + ([Quantity Counter]) + ください. (e.g., コーヒーをください / コーヒーを二杯ください).",
    "explanationKo": "〜をください — 식당이나 가게에서 물건·음식을 주문하거나 달라고 정중하게 요청(\"〜을/를 주세요\")하는 표현입니다. [물건 명사] + を + ([수량 조수사]) + ください (예: コーヒーをください / コーヒーを二杯ください).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u06-g040-2",
    "level": "A1.2",
    "unitId": "a12-u06",
    "targetId": "G040",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "はがきを二枚とアイスティーを一杯お願いします。",
    "sourceEn": "Please give me two postcards and one cup of iced tea.",
    "sourceKo": "엽서 두 장과 아이스티 한 잔을 주세요.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (〜つ・〜枚・〜本・〜杯).",
    "instructionKo": "이 문장을 〜つ・〜枚・〜本・〜杯에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "はがきを二枚とアイスティーを一杯ください。",
      "はがきを二枚とアイスティーを一杯ください",
      "切手を三枚買いました。",
      "ペンを二本ください。"
    ],
    "requiredKeyComponents": [
      "枚"
    ],
    "explanationEn": "〜つ・〜枚・〜本・〜杯 — Essential Japanese numeral classifiers categorizing objects by shape or container: general native 〜つ, flat 〜枚 (まい), long cylindrical 〜本 (ほん), and cup/bowl 〜杯 (はい). 〜つ (ひとつ〜とお, 1–10 only); 〜枚 (いちまい, にまい… — no sound change); 〜本 (いっぽん, さんぼん, ろっぽん, はっぽん, じゅっぽん); 〜杯 (いっぱい, さんばい, ろっぱい, はっぱい, じゅっぱい).",
    "explanationKo": "〜つ・〜枚・〜本・〜杯 — 사물의 모양·단위에 따라 분류해 세는 필수 조수사 「〜つ(일반 고유어), 〜枚(얇고 납작한 것), 〜本(길쭉한 것), 〜杯(잔/그릇)」입니다. 〜つ(ひとつ~とお, 1~10개); 〜枚(음운 변화 없음); 〜本(1いっぽん·3さんぼん·6ろっぽん·8はっぽん·10じゅっぽん); 〜杯(1いっぱい·3さんばい·6ろっぱい·8はっぱい·10じゅっぱい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u07-g042",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G042",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "今、カフェで本を読んでいます。",
    "sourceEn": "Right now, I am reading a book at a cafe.",
    "sourceKo": "지금 카페에서 책을 읽고 있습니다.",
    "instructionEn": "Transform this polite affirmative sentence into polite negative (〜ません).",
    "instructionKo": "이 정중 긍정 문장을 정중 부정형(〜ません)으로 바꾸세요.",
    "expectedAnswers": [
      "今、カフェで本を読んでいません。",
      "今、カフェで本を読んでいません"
    ],
    "requiredKeyComponents": [
      "ません"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "今、カフェで本を読んでいます。",
        "reason": "Negate the predicate using 〜ません instead of keeping affirmative 〜ます.",
        "reasonKo": "긍정형 〜ます를 유지하지 말고 부정형 〜ません으로 바꾸세요.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "Polite non-past verb predicates negate by changing 〜ます to 〜ません (〜ています (ongoing)).",
    "explanationKo": "정중 현재 동사 술어는 〜ます를 〜ません으로 바꾸어 부정합니다 (〜ています (ongoing)).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u07-g043-2",
    "level": "A1.2",
    "unitId": "a12-u07",
    "targetId": "G043",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "駅の近くに住んでいます。そのカフェを知っています。",
    "sourceEn": "I live in Osaka now. However, I do not know that park.",
    "sourceKo": "지금 오사카에 살고 있습니다. 하지만 그 공원은 모릅니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 住んでいます・知っています・持っています (Use [Place]に住んでいます and 知っています/知りません.).",
    "instructionKo": "제시된 일본어 문장을 「住んでいます・知っています・持っています」 구문을 살린 목표 표현으로 재구성하세요 ([장소] に 住んでいます(살고 있다); [대상] を 知っています(알고 있다 — 부정은 知りません!); [사물] を 持っています(가지고 있다); 結婚しています(결혼해 있다).).",
    "expectedAnswers": [
      "今、大阪に住んでいます。でも、その公園は知りません。",
      "今、大阪に住んでいます。でも、その公園は知りません"
    ],
    "requiredKeyComponents": [
      "住んでいます"
    ],
    "explanationEn": "住んでいます・知っています・持っています — High-frequency verbs that use 〜ています to express ongoing current status/possession/knowledge (\"live in\", \"know\", \"have/own\") rather than a temporary action. [Place] に 住んでいます (live in); [Noun] を 知っています (know — neg: 知りません!); [Noun] を 持っています (have/carry); 結婚しています (am married).",
    "explanationKo": "住んでいます・知っています・持っています — 현재의 거주·지식·소유 상태(\"살고 있다·알고 있다·가지고 있다\")를 나타내기 위해 습관적으로 「〜ています」를 쓰는 핵심 상태 동사군입니다. [장소] に 住んでいます(살고 있다); [대상] を 知っています(알고 있다 — 부정은 知りません!); [사물] を 持っています(가지고 있다); 結婚しています(결혼해 있다).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u08-g045-1",
    "level": "A1.2",
    "unitId": "a12-u08",
    "targetId": "G045",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "次の休みに、京都でおいしい抹茶を飲みたい。",
    "sourceEn": "On my next vacation, I want to drink delicious matcha in Kyoto.",
    "sourceKo": "다음 휴가에는 교토에서 맛있는 말차를 마시고 싶습니다.",
    "instructionEn": "Convert this casual desiderative statement into polite style (〜たいです).",
    "instructionKo": "이 반말 희망 표현을 정중체(〜たいです)로 바꾸세요.",
    "expectedAnswers": [
      "次の休みに、京都でおいしい抹茶を飲みたいです。",
      "次の休みに、京都でおいしい抹茶を飲みたいです",
      "今日は疲れたので、どこへも行きたくないです。",
      "新しい映画を見たいです。"
    ],
    "requiredKeyComponents": [
      "たいです"
    ],
    "explanationEn": "〜たいです / 〜たくないです — Expresses the speaker’s own desire to perform an action (\"want to [V]\") or lack of desire (\"do not want to [V]\"). Verb ます-stem + たいです (aff) / たくないです (neg) / たかったです (past aff) / たくなかったです (past neg). Object particle: を or が (お茶が/を飲みたいです).",
    "explanationKo": "〜たいです / 〜たくないです — 화자 자신의 행동 욕구(\"〜하고 싶습니다\")와 부정(\"〜하고 싶지 않습니다\")을 나타내는 희망 표현입니다. 동사 ます어간 + たいです(긍정) / たくないです(부정) / たかったです(과거 긍정) / たくなかったです(과거 부정). 목적어 조사는 「を」 또는 「が」 모두 가능.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u08-g046-2",
    "level": "A1.2",
    "unitId": "a12-u08",
    "targetId": "G046",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "軽いノートパソコンが欲しいです。",
    "sourceEn": "I want a new wristwatch.",
    "sourceKo": "새 손목시계가 갖고 싶습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using が 欲しいです (Use [Noun] + が + 欲しいです.).",
    "instructionKo": "제시된 일본어 문장을 「が 欲しいです」 구문을 살린 목표 표현으로 재구성하세요 ([원하는 명사] + が + 欲しいです (부정: 欲しくないです / 과거: 欲しかったです). 대상 앞 조사는 반드시 「が」를 씁니다(「を」 ✗).).",
    "expectedAnswers": [
      "新しい腕時計が欲しいです。",
      "新しい腕時計が欲しいです",
      "今、暖かいコートが欲しいです。"
    ],
    "requiredKeyComponents": [
      "が欲しいです"
    ],
    "explanationEn": "が 欲しいです — Expresses the speaker’s desire to possess a tangible or abstract noun (\"I want [Noun]\") using the い-adjective 欲しい. [Desired Noun] + が + 欲しいです (neg: 欲しくないです; past: 欲しかったです). Always mark the desired noun with が (never を!).",
    "explanationKo": "が 欲しいです — 화자가 어떤 사물이나 시간·휴가 같은 명사를 원할 때 쓰는 소유 희망 표현(\"〜이/가 갖고 싶습니다\")입니다. [원하는 명사] + が + 欲しいです (부정: 欲しくないです / 과거: 欲しかったです). 대상 앞 조사는 반드시 「が」를 씁니다(「を」 ✗).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u09-g047-1",
    "level": "A1.2",
    "unitId": "a12-u09",
    "targetId": "G047",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "外はとても寒いですから、バスで行きます。",
    "sourceEn": "Because it is very cold outside, let’s go by bus.",
    "sourceKo": "밖이 매우 추우니까 버스로 갑시다.",
    "instructionEn": "Transform this plain statement into a polite collaborative proposal (〜ましょう).",
    "instructionKo": "이 평서문을 함께 하자는 정중 권유 표현(〜ましょう)으로 바꾸세요.",
    "expectedAnswers": [
      "外はとても寒いですから、バスで行きましょう。",
      "外はとても寒いですから、バスで行きましょう",
      "時間がありますから、少し休みましょう。",
      "明日、仕事がありますから、早く帰ります。"
    ],
    "requiredKeyComponents": [
      "ですから"
    ],
    "explanationEn": "〜から (reason) — Links a reason clause directly to a result, invitation, request, or judgment (\"Because [Reason], [Result]\"). [Reason Clause: Verb-ます / い-adj-いです / Noun・な-adj-ですから (or plain form)] + から、[Result Clause].",
    "explanationKo": "〜から (reason) — 앞 절에 이유·원인을 제시하고 뒤 절에 결과·판단·권유를 연결하는 이유 접속조사(\"〜이기 때문에 / 〜니까\")입니다. [이유 절: 동사-ます / い형용사-いです / 명사·な형용사-ですから (또는 보통형)] + から、[결과 절].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u09-g048-2",
    "level": "A1.2",
    "unitId": "a12-u09",
    "targetId": "G048",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "部屋は少し狭いですが、きれいです。",
    "sourceEn": "That restaurant is a bit far, but the food is very delicious.",
    "sourceKo": "그 식당은 조금 멀지만 요리는 매우 맛있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜が、〜 (contrast) (Use [Clause 1]が、[Clause 2] without duplicating でも.).",
    "instructionKo": "제시된 일본어 문장을 「〜が、〜 (contrast)」 구문을 살린 목표 표현으로 재구성하세요 ([앞 절: 동사-ます / い형용사-いです / 명사·な형용사-です] + が、[뒤 절].).",
    "expectedAnswers": [
      "そのレストランは少し遠いですが、料理はとてもおいしいです。",
      "そのレストランは少し遠いですが、料理はとてもおいしいです",
      "すみませんが、ここはどこですか。"
    ],
    "requiredKeyComponents": [
      "ですが、"
    ],
    "explanationEn": "〜が、〜 (contrast) — Connects two clauses with contrast (\"A, but B\") or provides polite introductory framing before a request/question (\"Excuse me, but...\"). [Clause 1: Verb-ます / い-adj-いです / Noun・な-adj-です] + が、[Clause 2].",
    "explanationKo": "〜が、〜 (contrast) — 두 절을 역접·대조(\"A이지만 B\")로 연결하거나, 부탁·질문 앞에서 부드럽게 배경을 깔아 주는 접속조사 「〜が、〜」입니다. [앞 절: 동사-ます / い형용사-いです / 명사·な형용사-です] + が、[뒤 절].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u10-g049-1",
    "level": "A1.2",
    "unitId": "a12-u10",
    "targetId": "G049",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "海と山とどちらが好き？",
    "sourceEn": "Which do you like better, the sea or the mountains?",
    "sourceKo": "바다와 산 중에 어느 쪽을 더 좋아합니까?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (AとBとどちらが〜ですか).",
    "instructionKo": "이 반말 의문문을 AとBとどちらが〜ですか에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "海と山とどちらが好きですか。",
      "海と山とどちらが好きですか",
      "犬と猫とどちらが好きですか。",
      "バスと電車とどちらが速いですか。"
    ],
    "requiredKeyComponents": [
      "どちらが"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "海と山とどちらが好き？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "AとBとどちらが〜ですか — Polite comparison question asking which of TWO specific options has more of a given quality (\"Between A and B, which is more [adj]?\"). [Noun A] と [Noun B] と どちらが + [Adjective/Quality] + ですか. (Casual spoken: どっちが).",
    "explanationKo": "AとBとどちらが〜ですか — 두 가지 대상 A와 B를 비교하여 어느 쪽이 더 그러한지 정중하게 묻는 비교 의문 구문(\"A와 B 중에 어느 쪽이 더 ~합니까?\")입니다. [명사 A] と [명사 B] と どちらが + [형용사/선호] + ですか. (일상 구어: どっちが).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a12-u10-g050",
    "level": "A1.2",
    "unitId": "a12-u10",
    "targetId": "G050",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "電車のほうが便利です。",
    "sourceEn": "The train is more convenient.",
    "sourceKo": "전철 쪽이 더 편리합니다.",
    "instructionEn": "Transform this polite noun/na-adjective statement into polite negative (〜ではありません / 〜じゃありません).",
    "instructionKo": "이 정중 서술문을 정중 부정문(〜ではありません / 〜じゃありません)으로 바꾸세요.",
    "expectedAnswers": [
      "電車のほうが便利ではありません。",
      "電車のほうが便利じゃありません。",
      "電車のほうが便利ではありません",
      "電車のほうが便利じゃありません"
    ],
    "requiredKeyComponents": [
      "ありません"
    ],
    "knownErrorPatterns": [
      {
        "pattern": "電車のほうが便利ですない",
        "reason": "Do not attach ない directly after です; use ではありません / じゃありません.",
        "reasonKo": "です 뒤에 ない를 직접 붙이지 말고 ではありません / じゃありません을 쓰세요.",
        "category": "grammar"
      }
    ],
    "explanationEn": "Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).",
    "explanationKo": "정중 계사 です의 부정은 ではありません(격식 정중) 또는 じゃありません(회화 정중)입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u01-g051-1",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "明日、暇？",
    "sourceEn": "Are you going to the cafe today?",
    "sourceKo": "오늘 카페 가?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 普通形 (Plain form) (Use plain verb form + ？ (no ます, no か).).",
    "instructionKo": "제시된 일본어 문장을 「普通形 (Plain form)」 구문을 살린 목표 표현으로 재구성하세요 (동사: 사전형(食べる) / ない형 / た형 / なかった형. い형용사: です 탈락(高い / 高くない / 高かった). 명사·な형용사: だ / じゃない / だった / じゃなかった.).",
    "expectedAnswers": [
      "今日、カフェに行く？",
      "今日、カフェに行く",
      "昼ごはん、もう食べた？"
    ],
    "requiredKeyComponents": [
      "行く"
    ],
    "explanationEn": "普通形 (Plain form) — The non-polite (plain/dictionary-based) predicate paradigm used in casual speech with close friends/family AND inside almost all embedded Japanese clauses (before と思う, 前に, とき, のです, etc.). Verbs: Dictionary (食べる) / ない (食べない) / た (食べた) / なかった (食べなかった). い-adj: drop です (高い / 高くない / 高かった). Nouns & な-adj: だ / じゃない / だった / じゃなかった.",
    "explanationKo": "普通形 (Plain form) — 친한 사이의 일상 회화뿐 아니라 인용(〜と思う)·명사 수식·종속절(〜前に·〜とき·〜のです) 등 일본어 복문 구조 전반의 기반이 되는 보통체(普通形) 체계입니다. 동사: 사전형(食べる) / ない형 / た형 / なかった형. い형용사: です 탈락(高い / 高くない / 高かった). 명사·な형용사: だ / じゃない / だった / じゃなかった.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u01-g052-2",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G052",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "毎朝公園を走って、シャワーを浴びる。",
    "sourceEn": "I go home at six and eat dinner.",
    "sourceKo": "6시에 집에 돌아가서 저녁을 먹어.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 五段・一段動詞分類 (Conjugate both verb groups accurately in plain/て form.).",
    "instructionKo": "제시된 일본어 문장을 「五段・一段動詞分類」 구문을 살린 목표 표현으로 재구성하세요 (3그룹(불규칙): する·来る. 2그룹(1단): -eru/-iru 끝(食べる·見る·起きる) → る만 탈락. 1그룹(5단): る 이외 모든 어미 + 예외 5단 -eru/-iru 동사(帰る·入る·走る·知る·切る·要る 등).).",
    "expectedAnswers": [
      "六時に家に帰って、晩ごはんを食べる。",
      "六時に家に帰って、晩ごはんを食べる",
      "部屋に入って、すぐテレビを見る。"
    ],
    "requiredKeyComponents": [
      "食べる"
    ],
    "explanationEn": "五段・一段動詞分類 — Distinguishes Group 1 (五段 godan / u-verbs), Group 2 (一段 ichidan / ru-verbs), and Group 3 (irregular する・来る) to predict every verb conjugation accurately. Group 3 (Irregular): する, 来る (くる). Group 2 (Ichidan): ends in -eru or -iru (食べる, 見る, 起きる) → drop る to expose invariant stem. Group 1 (Godan): all non-る endings PLUS deceptive -eru/-iru godan verbs (帰る, 入る, 走る, 知る, 切る, しゃべる, 要る, 減る).",
    "explanationKo": "五段・一段動詞分類 — 동사를 5단(1그룹)·1단(2그룹)·불규칙(3그룹: する·来る)으로 정확히 분류해 모든 활용(ない·た·て·가능·수동 등)을 규칙적으로 도출하는 핵심 기준입니다. 3그룹(불규칙): する·来る. 2그룹(1단): -eru/-iru 끝(食べる·見る·起きる) → る만 탈락. 1그룹(5단): る 이외 모든 어미 + 예외 5단 -eru/-iru 동사(帰る·入る·走る·知る·切る·要る 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u02-g054-1",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G054",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "夜はコーヒーを飲まない。",
    "sourceEn": "On weekdays I don’t drink alcohol, and I don’t buy snacks either.",
    "sourceKo": "평일에는 술도 안 마시고 과자도 안 사.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using ない形 (Plain negative) (Use accurate Verb ない-form.).",
    "instructionKo": "제시된 일본어 문장을 「ない形 (Plain negative)」 구문을 살린 목표 표현으로 재구성하세요 (1단: る 탈락 + ない(食べる→食べない). 5단: 끝 u단을 a단으로 변환 + ない(飲む→飲まない, 핵심 예외: う로 끝나면 あ가 아니라 わ → 買う→買わない!). 불규칙: する→しない, 来る→こない, ある→ない.).",
    "expectedAnswers": [
      "平日はお酒を飲まないし、お菓子も買わない。",
      "平日はお酒を飲まないし、お菓子も買わない",
      "明日は学校に行かないよ。"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "ない形 (Plain negative) — The plain non-past negative verb form (\"does/will not [V]\"), serving both casual negation and the mandatory stem for 〜ないでください, 〜なければいけない, and 〜ないほうがいい. Ichidan: drop る + ない (食べる→食べない). Godan: shift final u-row to a-row + ない (飲む→飲まない, 書く→書かない; CRITICAL: ending in う → わない, 買う→買わない!). Irregular: する→しない, 来る→こない, ある→ない.",
    "explanationKo": "ない形 (Plain negative) — 동사의 보통체 현재 부정형(\"〜하지 않는다\")이자 「〜ないでください·〜なければならない·〜ないほうがいい」 등 핵심 문법의 필수 접속 어간입니다. 1단: る 탈락 + ない(食べる→食べない). 5단: 끝 u단을 a단으로 변환 + ない(飲む→飲まない, 핵심 예외: う로 끝나면 あ가 아니라 わ → 買う→買わない!). 불규칙: する→しない, 来る→こない, ある→ない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u02-g055-2",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G055",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "昨日、新しい本を買ったよ。カフェでコーヒーも飲んです。",
    "sourceEn": "Yesterday I bought a new book. I also drank coffee at a cafe.",
    "sourceKo": "어제 새 책을 샀어. 카페에서 커피도 마셨어.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜だ) while preserving た形 (Plain past).",
    "instructionKo": "た形 (Plain past) 구조를 유지하면서 정중체 문장을 문어·보통체(〜だ)로 전환하세요.",
    "expectedAnswers": [
      "昨日、新しい本を買ったよ。カフェでコーヒーも飲んだ。",
      "昨日、新しい本を買ったよ。カフェでコーヒーも飲んだ",
      "昨日、プールで泳いだ。それからラーメンを食べた。"
    ],
    "requiredKeyComponents": [
      "飲んだ"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "昨日、新しい本を買ったよ。カフェでコーヒーも飲んです。",
        "reason": "Convert polite です to plain/formal written だ as instructed.",
        "reasonKo": "지시대로 정중형 です를 문어·보통체 だ로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "た形 (Plain past) — The plain past affirmative verb form (\"did [V]\"), sharing the EXACT same phonological sound-change rules as the て-form and powering 〜たことがある, 〜たり〜たりする, and 〜たほうがいい. Take the て-form (G032) and change final て → た, で → だ! (食べて→食べた, 飲んで→飲んだ, 書いて→書いた, 行って→行った, 泳いで→泳いだ, して→した, きて→きた).",
    "explanationKo": "た形 (Plain past) — 동사의 보통체 과거 긍정형(\"〜했다\")으로, て형과 음편 규칙이 100% 일치하며 「〜たことがある·〜たり〜たり·〜たほうがいい」의 필수 어간이 됩니다. て형(G032)의 끝 「て→た」, 「で→だ」로만 바꾸면 100% 완성됩니다(食べて→食べた, 飲んで→飲んだ, 行って→行った, 泳いで→泳いだ, して→した, きて→きた).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u03-g057-1",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G057",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "この町に引っ越してから、二年たちました。",
    "sourceEn": "It has already been one year since I started studying Japanese.",
    "sourceKo": "일본어 공부를 시작한 지 벌써 1년이 됩니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜てから (Use Verb-てから + Duration / Next Action.).",
    "instructionKo": "제시된 일본어 문장을 「〜てから」 구문을 살린 목표 표현으로 재구성하세요 (동사1 て형 + から + 후속 동작 또는 경과 시간 (日本に来てから、三年になります / よく考えてから、決めます).).",
    "expectedAnswers": [
      "日本語の勉強を始めてから、もう一年になります。",
      "日本語の勉強を始めてから、もう一年になります",
      "よく調べてから、申し込みます。"
    ],
    "requiredKeyComponents": [
      "てから"
    ],
    "explanationEn": "〜てから — Deepens 〜てから to cover both deliberate sequential prerequisites (\"only after doing A, do B\") and elapsed time since an event (\"since [V]-ing, [duration] has passed\"). Action 1 (Verb て-form) + から + Action 2 / Elapsed Time (日本に来てから、三年になります / よく考えてから、決めます).",
    "explanationKo": "〜てから — 선행 조건적 순서(\"A를 마친 다음에야 B한다\")와 어떤 사건 이후의 경과 시간(\"A한 뒤로 [기간]이 지났다\")을 모두 표현하는 심화 「〜てから」 구문입니다. 동사1 て형 + から + 후속 동작 또는 경과 시간 (日本に来てから、三年になります / よく考えてから、決めます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u03-g058-2",
    "level": "A2.1",
    "unitId": "a21-u03",
    "targetId": "G058",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "休みの日は本を読んだり、友達と電話したりします。",
    "sourceEn": "On rainy Sundays, I do things like watch movies and make sweets at home.",
    "sourceKo": "비 오는 일요일에는 집에서 영화를 보거나 과자를 만들거나 합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たり〜たりする (Use Verb1-たり + Verb2-たり + します.).",
    "instructionKo": "제시된 일본어 문장을 「〜たり〜たりする」 구문을 살린 목표 표현으로 재구성하세요 (동사1(た형) + り + 동사2(た형) + り + する / します / しました. (형용사·명사도 과거형+り 가능: 高かったり安かったりする).).",
    "expectedAnswers": [
      "雨の日曜日は、家で映画を見たり、お菓子を作ったりします。",
      "雨の日曜日は、家で映画を見たり、お菓子を作ったりします"
    ],
    "requiredKeyComponents": [
      "たり"
    ],
    "explanationEn": "〜たり〜たりする — Lists representative examples of actions (\"do things like A, B, and so on\") or alternating states without implying strict chronological order. Verb 1 (た-form) + り + Verb 2 (た-form) + り + する / します / しました. (Also works with い-adj: 高かったり安かったりする; な-adj/Noun: 暇だったり忙しかったりする).",
    "explanationKo": "〜たり〜たりする — 여러 행동 중 대표적인 예시를 나열(\"A하거나 B하거나 하다\")하거나 번갈아 일어나는 상태를 나타내는 구문입니다. 동사1(た형) + り + 동사2(た형) + り + する / します / しました. (형용사·명사도 과거형+り 가능: 高かったり安かったりする).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u04-g060-1",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G060",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "ここで写真を撮らないでお願いします。",
    "sourceEn": "Please do not take photos here.",
    "sourceKo": "여기에서 사진을 찍지 말아 주세요.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (〜ないでください).",
    "instructionKo": "이 문장을 〜ないでください에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "ここで写真を撮らないでください。",
      "ここで写真を撮らないでください",
      "あまり無理をしないでください。",
      "傘を忘れないでください。"
    ],
    "requiredKeyComponents": [
      "ないでください"
    ],
    "explanationEn": "〜ないでください — Makes a polite request asking someone NOT to do something (\"Please do not [V]\"). Verb ない-form (G054) + で + ください (忘れないでください, 心配しないでください, 写真を撮らないでください).",
    "explanationKo": "〜ないでください — 상대방에게 어떤 행동을 하지 말아 달라고 정중하게 부탁·안내(\"〜하지 말아 주세요\")하는 표현입니다. 동사 ない형(G054) + で + ください (忘れないでください·心配しないでください·写真を撮らないでください).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u04-g061-2",
    "level": "A2.1",
    "unitId": "a21-u04",
    "targetId": "G061",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "すみませんが、写真を一枚撮ってくれましょう。",
    "sourceEn": "Excuse me, would you mind taking a photo for me?",
    "sourceKo": "실례지만 사진 한 장만 찍어 주시겠어요?",
    "instructionEn": "Soften this direct invitation (〜ましょう) into a considerate polite invitation question (〜ませんか).",
    "instructionKo": "직접 권유(〜ましょう)를 상대를 배려하는 정중 권유 의문문(〜ませんか)으로 바꾸세요.",
    "expectedAnswers": [
      "すみませんが、写真を一枚撮ってくれませんか。",
      "すみませんが、写真を一枚撮ってくれませんか",
      "ちょっとこの漢字を教えてくれませんか。",
      "窓を開けてくれませんか。"
    ],
    "requiredKeyComponents": [
      "てくれませんか"
    ],
    "explanationEn": "〜てくれませんか — Asks someone to do a personal favor (\"Would you please do [V] for me?\") using the beneficiary verb くれる in a polite negative question. Verb て-form + くれませんか (手伝ってくれませんか, 教えてくれませんか, 窓を開けてくれませんか). More formal polite: 〜ていただけませんか / 〜てもらえませんか.",
    "explanationKo": "〜てくれませんか — 상대방에게 나를 위해 어떤 일을 해 줄 수 있는지 정중하게 부탁(\"〜해 주지 않으시겠어요?\")하는 의뢰 표현입니다. 동사 て형 + くれませんか (手伝ってくれませんか·教えてくれませんか·窓を開けてくれませんか). 더 정중한 표현: 〜ていただけませんか / 〜てもらえませんか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u05-g063-1",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G063",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "すみません、ここで写真を撮ってもいい？",
    "sourceEn": "Excuse me, may I take a photo here?",
    "sourceKo": "실례지만 여기에서 사진을 찍어도 됩니까?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (〜てもいいですか).",
    "instructionKo": "이 반말 의문문을 〜てもいいですか에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "すみません、ここで写真を撮ってもいいですか。",
      "すみません、ここで写真を撮ってもいいですか",
      "ここに座ってもいいですか。",
      "この本を読んでもいいですか。"
    ],
    "requiredKeyComponents": [
      "てもいいですか"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "すみません、ここで写真を撮ってもいい？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜てもいいですか — Asks for or grants permission (\"May I [V]? / You may [V]\"), literally \"Even if [I do V], is it good?\". Verb て-form + もいいですか (質問) / もいいです (許可). (Voiced で-form becomes でもいい: 読んでもいいですか, 飲んでもいいですか).",
    "explanationKo": "〜てもいいですか — 어떤 행동에 대한 허가를 정중하게 구하거나 허용(\"〜해도 됩니까? / 〜해도 됩니다\")하는 허가 표현입니다. 동사 て형 + もいいですか(허가 요청) / もいいです(허가). (탁음 で형은 「でもいい」: 読んでもいいですか·飲んでもいいですか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u05-g064-2",
    "level": "A2.1",
    "unitId": "a21-u05",
    "targetId": "G064",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "美術館の中で絵に触ってはいけません。",
    "sourceEn": "You must not make phone calls in this room.",
    "sourceKo": "이 방에서는 전화를 걸어서는 안 됩니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜てはいけません (Use Verb-て/で + はいけません.).",
    "instructionKo": "제시된 일본어 문장을 「〜てはいけません」 구문을 살린 목표 표현으로 재구성하세요 (동사 て형 + は + いけません (入ってはいけません·食べてはいけません; 탁음 で형은 「ではいけません」: 飲んではいけません).).",
    "expectedAnswers": [
      "この部屋で電話をかけてはいけません。",
      "この部屋で電話をかけてはいけません",
      "ここでたばこを吸ってはいけません。"
    ],
    "requiredKeyComponents": [
      "てはいけません"
    ],
    "explanationEn": "〜てはいけません — States a clear rule or prohibition (\"must not [V] / is not allowed to [V]\"), literally \"if you do V, it will not do\". Verb て-form + は + いけません (入ってはいけません, 食べてはいけません; voiced で-form → ではいけません: 飲んではいけません).",
    "explanationKo": "〜てはいけません — 규칙·법규·예절상 금지된 행동을 명확히 알리는 금지 표현(\"〜해서는 안 됩니다\")입니다. 동사 て형 + は + いけません (入ってはいけません·食べてはいけません; 탁음 で형은 「ではいけません」: 飲んではいけません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u06-g066-1",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G066",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "今、デザイン会社で働いています。週末はヨガを習っている。",
    "sourceEn": "Right now I work at a design company. On weekends I take yoga lessons.",
    "sourceKo": "지금 디자인 회사에서 일하고 있습니다. 주말에는 요가를 배우고 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜ている (habitual).",
    "instructionKo": "〜ている (habitual) 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "今、デザイン会社で働いています。週末はヨガを習っています。",
      "今、デザイン会社で働いています。週末はヨガを習っています",
      "最近、毎朝六時に起きて散歩しています。",
      "大学で建築を勉強しています。"
    ],
    "requiredKeyComponents": [
      "働いています"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "今、デザイン会社で働いています。週末はヨガを習っている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ている (habitual) — Uses 〜ている to express repeated habits, ongoing lifestyle routines, and current occupation/schooling (\"regularly does [V]\" / \"works at...\" / \"studies...\"). Verb て-form + いる / います with frequency/period context (毎朝ジョギングをしている / 銀行で働いている / 大学で経済を勉強している).",
    "explanationKo": "〜ている (habitual) — 현재 진행뿐 아니라 반복되는 생활 습관, 직업, 재학·근무 상태(\"~하고 있다 / ~에 다니고 있다\")를 나타내는 습관·반복상 「〜ている」입니다. 동사 て형 + いる / います + 습관·기간 문맥 (毎朝ジョギングをしている / 銀行で働いている / 大学で経済を勉強している).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u06-g067-2",
    "level": "A2.1",
    "unitId": "a21-u06",
    "targetId": "G067",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "会議室の電気がついていますよ。窓も開いている。",
    "sourceEn": "The meeting room lights are on. The window is open too.",
    "sourceKo": "회의실 불이 켜져 있어요. 창문도 열려 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜ている (resultant state).",
    "instructionKo": "〜ている (resultant state) 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "会議室の電気がついていますよ。窓も開いています。",
      "会議室の電気がついていますよ。窓も開いています",
      "あ、財布が落ちていますよ。",
      "このコピー機は壊れています。"
    ],
    "requiredKeyComponents": [
      "ている"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "会議室の電気がついていますよ。窓も開いている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ている (resultant state) — Expresses the visible, continuing state resulting from a completed instantaneous change (\"is open\", \"is broken\", \"is wearing\", \"has arrived/gone and is still there\"). Punctual / Change-of-State Intransitive Verb て-form + いる / います (窓が開いている, 電気がついている, 壊れている, 落ちている, 結婚している, 死んでいる, 行っている).",
    "explanationKo": "〜ている (resultant state) — 순간적인 변화가 이미 일어난 뒤 그 결과 상태가 지금 그대로 유지되고 있음(\"열려 있다·고장 나 있다·가서 거기 있다\")을 나타내는 결과 상태 「〜ている」입니다. 순간 변화 자동사 て형 + いる / います (窓が開いている·電気がついている·壊れている·落ちている·結婚している·行っている).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u07-g069-1",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G069",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "温泉に入ったことがあります。とても気持ちよかった。",
    "sourceEn": "I have been in a hot spring before. It felt wonderful.",
    "sourceKo": "온천에 들어가 본 적이 있습니다. 정말 기분이 좋았습니다.",
    "instructionEn": "Convert this plain past い-adjective sentence into polite past (〜かったです).",
    "instructionKo": "이 보통체 과거 い형용사 문장을 정중 과거형(〜かったです)으로 바꾸세요.",
    "expectedAnswers": [
      "温泉に入ったことがあります。とても気持ちよかったです。",
      "温泉に入ったことがあります。とても気持ちよかったです",
      "一度だけ北海道へ行ったことがあります。",
      "自分で寿司を作ったことがあります。"
    ],
    "requiredKeyComponents": [
      "たことがあります"
    ],
    "explanationEn": "〜たことがある — Expresses having experienced an event at least once in one’s life (\"have done [V] before\"). Verb た-form (G055) + ことがある / ことがあります (日本へ行ったことがあります, 納豆を食べたことがあります).",
    "explanationKo": "〜たことがある — 살면서 어떤 일을 해 본 적이 있음을 나타내는 과거 경험 표현(\"〜한 적이 있습니다\")입니다. 동사 た형(G055) + ことがある / ことがあります (日本へ行ったことがあります·納豆を食べたことがあります).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u07-g070-2",
    "level": "A2.1",
    "unitId": "a21-u07",
    "targetId": "G070",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "まだ北海道へ行ったことがありません。",
    "sourceEn": "I have never snowboarded even once.",
    "sourceKo": "저는 한 번도 스노보드를 타 본 적이 없습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たことがない (Use 一度も + Verb-た + ことがありません.).",
    "instructionKo": "제시된 일본어 문장을 「〜たことがない」 구문을 살린 목표 표현으로 재구성하세요 (동사 た형 + ことがない / ことがありません (「一度も(한 번도)」와 자주 호응: 一度も雪を見たことがありません).).",
    "expectedAnswers": [
      "私は一度もスノーボードをしたことがありません。",
      "私は一度もスノーボードをしたことがありません",
      "一度も生魚を食べたことがありません。"
    ],
    "requiredKeyComponents": [
      "たことがありません"
    ],
    "explanationEn": "〜たことがない — States that the speaker has NEVER experienced an action (\"have never done [V] before\"), typically intensified with 一度も (\"not even once\"). Verb た-form + ことがない / ことがありません (often with 一度も: 一度も雪を見たことがありません).",
    "explanationKo": "〜たことがない — 지금까지 어떤 일을 한 번도 해 본 적이 없음을 나타내는 경험 부정 표현(\"〜한 적이 없습니다\")입니다. 동사 た형 + ことがない / ことがありません (「一度も(한 번도)」와 자주 호응: 一度も雪を見たことがありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u08-g072-1",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G072",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "姉は京都の古いお寺を見たがっています。",
    "sourceEn": "The dog wants to go outside.",
    "sourceKo": "강아지가 밖으로 나가고 싶어 해요.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たがる / 〜たがっている (Use [3rd Person]は + [Object を] + Verb-stem + たがっています.).",
    "instructionKo": "제시된 일본어 문장을 「〜たがる / 〜たがっている」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + たがる / たがっている(현재 원하고 있는 모습). 목적어 조사는 반드시 「を」를 씁니다(「が」 ✗): 子どもがアイスを食べたがっている.).",
    "expectedAnswers": [
      "犬が外へ出たがっていますよ。",
      "犬が外へ出たがっていますよ",
      "子どもが甘いお菓子を食べたがっています。"
    ],
    "requiredKeyComponents": [
      "たがっています"
    ],
    "explanationEn": "〜たがる / 〜たがっている — Reports a THIRD person’s observable desire to perform an action (\"seems/shows signs of wanting to [V]\") by replacing 〜たい with 〜たがる / 〜たがっている. Verb ます-stem + たがる (general/habitual) / たがっている (current observable desire). Object particle MUST be を (NOT が!): 子どもがアイスを食べたがっている.",
    "explanationKo": "〜たがる / 〜たがっている — 화자가 직접 알 수 없는 제3자의 행동 욕구를 겉으로 드러난 말·태도를 근거로 서술(\"〜하고 싶어 하다\")하는 표현입니다. 동사 ます어간 + たがる / たがっている(현재 원하고 있는 모습). 목적어 조사는 반드시 「を」를 씁니다(「が」 ✗): 子どもがアイスを食べたがっている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u08-g073-2",
    "level": "A2.1",
    "unitId": "a21-u08",
    "targetId": "G073",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "友達にもっと日本語で話してほしいです。",
    "sourceEn": "I hope it does not rain tomorrow.",
    "sourceKo": "내일은 비가 오지 않았으면 좋겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜てほしい (Use [Person に / Event が] + Verb-てほしい / Verb-ないでほしい.).",
    "instructionKo": "제시된 일본어 문장을 「〜てほしい」 구문을 살린 목표 표현으로 재구성하세요 ([사람] に + 동사 て형 + ほしい(긍정) / 동사 ない형 + でほしい(부정: 忘れないでほしい / 行かないでほしい).).",
    "expectedAnswers": [
      "明日は雨が降らないでほしいです。",
      "明日は雨が降らないでほしいです",
      "体に気をつけてほしいです。"
    ],
    "requiredKeyComponents": [
      "ないでほしい"
    ],
    "explanationEn": "〜てほしい — Expresses the speaker’s wish for ANOTHER person (or situation) to perform or refrain from an action (\"I want [Person] to [V]\" / \"I want [Person] not to [V]\"). [Person] に + Verb て-form + ほしい (aff) / Verb ない-form + でほしい (neg: 忘れないでほしい / 行かないでほしい).",
    "explanationKo": "〜てほしい — 화자 자신이 아니라 다른 사람이 어떤 행동을 해 주기를(또는 하지 말아 주기를) 바라는 타인 행위 희망 표현(\"〜가 ~해 주었으면 좋겠다\")입니다. [사람] に + 동사 て형 + ほしい(긍정) / 동사 ない형 + でほしい(부정: 忘れないでほしい / 行かないでほしい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u09-g075-1",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G075",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "辛い料理も食べられます。",
    "sourceEn": "I can speak Japanese and Korean.",
    "sourceKo": "저는 일본어와 한국어를 말할 수 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 可能形 (Potential form) (Use [Object]が + Potential Verb-ます/ません.).",
    "instructionKo": "제시된 일본어 문장을 「可能形 (Potential form)」 구문을 살린 목표 표현으로 재구성하세요 (5단: 끝 u단을 e단으로 + る(書く→書ける, 話す→話せる, 飲む→飲める). 1단: る 탈락 + られる(食べる→食べられる; 구어 「食べれる」는 비표준). 불규칙: する→できる, 来る→こられる.).",
    "expectedAnswers": [
      "私は日本語と韓国語が話せます。",
      "私は日本語と韓国語が話せます",
      "このアプリで電車の時間が調べられます。"
    ],
    "requiredKeyComponents": [
      "話せます"
    ],
    "explanationEn": "可能形 (Potential form) — Inflects a verb directly to express personal skill/ability or situational possibility (\"can [V] / am able to [V]\"). Godan: shift final u-row to e-row + る (書く→書ける, 話す→話せる, 泳ぐ→泳げる, 飲む→飲める). Ichidan: drop る + られる (食べる→食べられる; casual ら抜き 食べれる is heard in speech but non-standard in exams/writing). Irregular: する→できる, 来る→こられる.",
    "explanationKo": "可能形 (Potential form) — 동사 자체를 가능형으로 활용해 개인의 능력이나 상황적 가능성(\"〜할 수 있다\")을 나타내는 핵심 활용형입니다. 5단: 끝 u단을 e단으로 + る(書く→書ける, 話す→話せる, 飲む→飲める). 1단: る 탈락 + られる(食べる→食べられる; 구어 「食べれる」는 비표준). 불규칙: する→できる, 来る→こられる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u09-g076-2",
    "level": "A2.1",
    "unitId": "a21-u09",
    "targetId": "G076",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "ここで本を十冊まで借りることができます。",
    "sourceEn": "You can use Wi-Fi for free at this library.",
    "sourceKo": "이 도서관에서는 무료로 와이파이를 사용할 수 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ことができる (Use Dictionary Form + ことができます / ことができません.).",
    "instructionKo": "제시된 일본어 문장을 「〜ことができる」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형 + ことができる / ことができます (부정: ことができません / 과거: ことができました). 절 안의 목적어 조사는 그대로 「を」를 유지합니다(ピアノを弾くことができます).).",
    "expectedAnswers": [
      "この図書館では無料でWi-Fiを使うことができます。",
      "この図書館では無料でWi-Fiを使うことができます",
      "私はまだ長い漢字の本を読むことができません。"
    ],
    "requiredKeyComponents": [
      "ことができます"
    ],
    "explanationEn": "〜ことができる — Expresses ability or permitted possibility (\"can / is able to [V]\") by nominalizing a dictionary-form verb with ことができる. Verb Dictionary Form + ことができる / ことができます (neg: ことができません; past: ことができました). Notice: the direct object inside the clause keeps を (ピアノを弾くことができます).",
    "explanationKo": "〜ことができる — 동사 사전형에 「ことができる」를 붙여 능력·가능·허용(\"〜하는 것이 가능하다 / 〜할 수 있다\")을 정중하고 명확하게 표현하는 구문입니다. 동사 사전형 + ことができる / ことができます (부정: ことができません / 과거: ことができました). 절 안의 목적어 조사는 그대로 「を」를 유지합니다(ピアノを弾くことができます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u10-g078-1",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G078",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "次の連休は、実家に帰ってゆっくり休むつもりだ。",
    "sourceEn": "During the next long weekend, I intend to go back to my parents’ home and rest well.",
    "sourceKo": "다음 연휴에는 본가에 돌아가서 푹 쉴 생각입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜つもりだ.",
    "instructionKo": "〜つもりだ 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "次の連休は、実家に帰ってゆっくり休むつもりです。",
      "次の連休は、実家に帰ってゆっくり休むつもりです",
      "今度の休みは、どこへも行かないつもりです。",
      "来年、日本語の試験を受けるつもりです。"
    ],
    "requiredKeyComponents": [
      "つもりです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "次の連休は、実家に帰ってゆっくり休むつもりだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜つもりだ — Expresses a firm, already-decided personal intention or plan (\"intend to [V]\" / \"plan not to [V]\"). Verb Dictionary Form + つもりだ / つもりです (affirmative plan). Verb ない-form + つもりだ / つもりです (plan NOT to do: 買わないつもりです).",
    "explanationKo": "〜つもりだ — 화자가 이미 마음속으로 확실히 정해 둔 의지·계획(\"〜할 생각입니다 / 〜하지 않을 생각입니다\")을 나타내는 의향 구문입니다. 동사 사전형 + つもりだ / つもりです(할 생각이다). 동사 ない형 + つもりだ / つもりです(안 할 생각이다: 買わないつもりです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u10-g079-2",
    "level": "A2.1",
    "unitId": "a21-u10",
    "targetId": "G079",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "来週の水曜日に大阪へ出張する予定だ。",
    "sourceEn": "I am scheduled to go on a business trip to Osaka next Wednesday.",
    "sourceKo": "다음 주 수요일에 오사카로 출장 갈 예정입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜予定だ.",
    "instructionKo": "〜予定だ 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "来週の水曜日に大阪へ出張する予定です。",
      "来週の水曜日に大阪へ出張する予定です",
      "次の会議は午後二時の予定です。",
      "三時に空港に着く予定です。"
    ],
    "requiredKeyComponents": [
      "予定です"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "来週の水曜日に大阪へ出張する予定だ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜予定だ — States an official, fixed, or calendar-booked schedule (\"is scheduled to [V]\" / \"the plan is [Noun]\") with an objective, businesslike tone. Verb Dictionary Form + 予定だ / 予定です (来週出発する予定です). Noun + の + 予定だ / 予定です (会議は三時の予定です / 旅行の予定です).",
    "explanationKo": "〜予定だ — 캘린더·회의·여행 일정처럼 객관적으로 확정·예정된 스케줄(\"〜할 예정입니다 / [명사] 예정입니다\")을 나타내는 구문입니다. 동사 사전형 + 予定だ / 予定です (来週出発する予定です). 명사 + の + 予定だ / 予定です (会議は三時の予定です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u11-g081-1",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G081",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "飛行機より新幹線のほうが便利だ。",
    "sourceEn": "The Shinkansen is more convenient than an airplane.",
    "sourceKo": "비행기보다 신칸센 쪽이 편리합니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving AよりBのほうが.",
    "instructionKo": "AよりBのほうが 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "飛行機より新幹線のほうが便利です。",
      "飛行機より新幹線のほうが便利です",
      "夏より秋のほうがずっと涼しいです。",
      "電車よりバスのほうが安いです。"
    ],
    "requiredKeyComponents": [
      "より"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "飛行機より新幹線のほうが便利だ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "AよりBのほうが — Explicitly compares two items in one sentence (\"B is more [adj] than A\") using comparative standard marker より and preference/degree marker のほうが. [Standard A] より [Target B] のほうが + [Adjective/Predicate]. (Word order is flexible: Bのほうが Aより 〜 is also natural; ずっと intensifies \"far more\").",
    "explanationKo": "AよりBのほうが — 두 대상을 한 문장에서 명시적으로 비교(\"A보다 B 쪽이 더 ~하다\")하는 표준 비교 구문입니다. [비교 기준 A] より [비교 대상 B] のほうが + [형용사/서술어]. (「Bのほうが Aより 〜」 어순도 자연스러우며 「ずっと(훨씬)」로 강조 가능).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u11-g082-2",
    "level": "A2.1",
    "unitId": "a21-u11",
    "targetId": "G082",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "このテストは先週のテストほど難しくありませんでした。",
    "sourceEn": "Tokyo is not as cold as Hokkaido.",
    "sourceKo": "도쿄는 홋카이도만큼 춥지 않습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ほど〜ない (Use [A]は[B]ほど + Negative Predicate.).",
    "instructionKo": "제시된 일본어 문장을 「〜ほど〜ない」 구문을 살린 목표 표현으로 재구성하세요 ([화제 A] は [비교 기준 B] ほど + [부정 형용사/동사] (今日は昨日ほど寒くないです / 大阪は東京ほど大きくないです).).",
    "expectedAnswers": [
      "東京は北海道ほど寒くないです。",
      "東京は北海道ほど寒くないです",
      "今日は昨日ほど忙しくないです。"
    ],
    "requiredKeyComponents": [
      "ほど"
    ],
    "explanationEn": "〜ほど〜ない — Expresses an asymmetric negative comparison (\"A is NOT as [adj] as B\"), stating that A falls short of the degree represented by B. [Topic A] は [Standard B] ほど + [Negative Adjective/Verb] (今日は昨日ほど寒くないです / 大阪は東京ほど大きくないです).",
    "explanationKo": "〜ほど〜ない — 두 대상을 비교해 \"A는 B만큼 ~하지 않다\"고 정도 차이를 부정문으로 완곡하게 표현하는 비교 구문입니다. [화제 A] は [비교 기준 B] ほど + [부정 형용사/동사] (今日は昨日ほど寒くないです / 大阪は東京ほど大きくないです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u12-g084-1",
    "level": "A2.1",
    "unitId": "a21-u12",
    "targetId": "G084",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "駅前のカフェに行こうか？",
    "sourceEn": "I’m hungry, huh. Let’s eat ramen!",
    "sourceKo": "배고프다. 라멘 먹자!",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 意向形 (Volitional) (Use Verb-volitional (+ か).).",
    "instructionKo": "제시된 일본어 문장을 「意向形 (Volitional)」 구문을 살린 목표 표현으로 재구성하세요 (5단: 끝 u단을 o단으로 + う(行く→行こう, 飲む→飲もう, 話す→話そう, 買う→買おう). 1단: る 탈락 + よう(食べる→食べよう, 見る→見よう). 불규칙: する→しよう, 来る→こよう.).",
    "expectedAnswers": [
      "お腹すいたね。ラーメン食べよう！",
      "お腹すいたね。ラーメン食べよう",
      "そろそろ家に帰ろう。"
    ],
    "requiredKeyComponents": [
      "食べよう"
    ],
    "explanationEn": "意向形 (Volitional) — The plain counterpart to polite 〜ましょう (\"Let’s [V]!\" / \"Shall we [V]?\" / \"I think I’ll [V]\"), also serving as the mandatory stem for 〜ようと思う (G080) and 〜ようとする (B1). Godan: shift final u-row to o-row + う (行く→行こう, 飲む→飲もう, 話す→話そう, 買う→買おう, 待つ→待とう). Ichidan: drop る + よう (食べる→食べよう, 見る→見よう). Irregular: する→しよう, 来る→こよう.",
    "explanationKo": "意向形 (Volitional) — 정중형 「〜ましょう」의 보통체 대응(\"〜하자! / 〜할까?\")이자 「〜ようと思う」(G080)·「〜ようとする」(B1)의 필수 어간이 되는 동사 의향형(意向形)입니다. 5단: 끝 u단을 o단으로 + う(行く→行こう, 飲む→飲もう, 話す→話そう, 買う→買おう). 1단: る 탈락 + よう(食べる→食べよう, 見る→見よう). 불규칙: する→しよう, 来る→こよう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a21-u12-g085-2",
    "level": "A2.1",
    "unitId": "a21-u12",
    "targetId": "G085",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "冷たい麦茶はどう？",
    "sourceEn": "How about some cold barley tea?",
    "sourceKo": "시원한 보리차는 어떠세요?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (〜はどうですか).",
    "instructionKo": "이 반말 의문문을 〜はどうですか에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "冷たい麦茶はどうですか。",
      "冷たい麦茶はどうですか",
      "今日のお昼は、駅前のそば屋さんはどうですか。",
      "コーヒーはいかがですか。"
    ],
    "requiredKeyComponents": [
      "はどうですか"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "冷たい麦茶はどう？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜はどうですか — Makes a gentle, open-ended suggestion or hospitable offer (\"How about [X]?\" / \"Would you care for [X]?\") without pressuring the listener. [Noun] + は どうですか (コーヒーはどうですか / 土曜日はどうですか). More formal/hospitable: [Noun] は いかがですか. For suggesting an action: Verb た-form + ら どうですか (\"How about doing V?\", A2.2).",
    "explanationKo": "〜はどうですか — 상대방에게 부담을 주지 않고 부드럽게 제안하거나 음식·일정·선택지를 권유(\"〜은/는 어떻습니까?\")하는 표현입니다. [명사] + は どうですか (コーヒーはどうですか / 土曜日はどうですか). 더 정중한 권유: [명사] は いかがですか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u01-g086-1",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G086",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "頭が痛いので、今日は少し早く帰ってもいい？",
    "sourceEn": "Because I have a headache, may I go home a little early today?",
    "sourceKo": "머리가 아파서 오늘은 조금 일찍 돌아가도 될까요?",
    "instructionEn": "Elevate this casual spoken question into polite Japanese ending in 〜ですか (〜ので).",
    "instructionKo": "이 반말 의문문을 〜ので에 맞는 정중한 의문문(〜ですか)으로 바꾸세요.",
    "expectedAnswers": [
      "頭が痛いので、今日は少し早く帰ってもいいですか。",
      "頭が痛いので、今日は少し早く帰ってもいいですか",
      "電車が遅れたので、十分ほど遅れます。",
      "明日テストなので、今夜は早く寝ます。"
    ],
    "requiredKeyComponents": [
      "ので、"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "頭が痛いので、今日は少し早く帰ってもいい？",
        "reason": "Convert the casual question into polite 〜ですか.",
        "reasonKo": "반말 의문문을 정중형 〜ですか로 바꿔야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ので — Connects an objective, natural, or courteous reason clause to a consequence (\"because / since [Reason], [Result]\"), sounding softer and more deferential than 〜から. Verb Plain + ので; い-adj + ので; CRITICAL: Noun / な-adj + な + ので (雨なので, 静かなので — NEVER 雨だので!). Polite forms (〜ますので / 〜ですので) are used in formal/business Japanese.",
    "explanationKo": "〜ので — 객관적이고 자연스러운 인과관계나 정중한 사유(\"〜이기 때문에 / 〜여서\")를 나타내는 이유 접속조사로, 「〜から」보다 부드럽고 공손한 어감을 줍니다. 동사 보통형 + ので; い형용사 + ので; 핵심 규칙: 명사·な형용사 + な + ので(雨なので·静かなので — 雨だので ✗!). 비즈니스 정중체에서는 「〜ますので / 〜ですので」도 씁니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u01-g087-2",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G087",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "すみません、パソコンの調子が悪いんですが、ちょっと見てくれましょう。",
    "sourceEn": "Excuse me, my computer is acting up—would you mind taking a quick look?",
    "sourceKo": "죄송한데 컴퓨터 상태가 좀 안 좋은데요, 잠깐 봐 주시겠어요?",
    "instructionEn": "Soften this direct invitation (〜ましょう) into a considerate polite invitation question (〜ませんか).",
    "instructionKo": "직접 권유(〜ましょう)를 상대를 배려하는 정중 권유 의문문(〜ませんか)으로 바꾸세요.",
    "expectedAnswers": [
      "すみません、パソコンの調子が悪いんですが、ちょっと見てくれませんか。",
      "すみません、パソコンの調子が悪いんですが、ちょっと見てくれませんか",
      "実は来月、京都に引っ越すんです。",
      "道が混んでいたんです。"
    ],
    "requiredKeyComponents": [
      "んです"
    ],
    "explanationEn": "〜んです / 〜のです — Packages a sentence as an explanation, background reason, realization, or empathetic inquiry grounded in shared context (\"it’s that...\", \"the thing is...\", \"is it that...?\"). Verb Plain / い-adj + んです (spoken) or のです (formal/written). Noun / な-adj + な + んです / のです (雨なんです, 静かなんです).",
    "explanationKo": "〜んです / 〜のです — 눈앞의 상황이나 상대의 말에 대한 이유 설명·배경 공유·놀람 확인(\"〜인 거예요 / 〜거든요 / 〜하신 건가요?\")을 담아내는 담화 핵심 구문 「〜んです / 〜のです」입니다. 동사 보통형·い형용사 + んです(구어) / のです(문어·격식). 명사·な형용사 + な + んです / のです(雨なんです·静かなんです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u02-g089-1",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G089",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "アルバイトをしながら、日本語を勉強しています。",
    "sourceEn": "On the train, I memorize vocabulary while listening to music.",
    "sourceKo": "전철 안에서 음악을 들으면서 단어를 외웁니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ながら (Use same-subject Verb1-stem + ながら + Verb2.).",
    "instructionKo": "제시된 일본어 문장을 「〜ながら」 구문을 살린 목표 표현으로 재구성하세요 (동사1(ます어간) + ながら + 동사2 (音楽を聞きながら勉強します·コーヒーを飲みながら話します·働きながら大学に通っています).).",
    "expectedAnswers": [
      "電車の中で音楽を聞きながら、単語を覚えます。",
      "電車の中で音楽を聞きながら、単語を覚えます",
      "テレビを見ながら晩ごはんを食べます。"
    ],
    "requiredKeyComponents": [
      "ながら"
    ],
    "explanationEn": "〜ながら — Expresses two actions performed simultaneously by the SAME person (\"while doing A, [Subject] does B\"), where the final verb B is the primary main action. Verb 1 (ます-stem) + ながら + Verb 2 (音楽を聞きながら勉強します, コーヒーを飲みながら話します, 働きながら大学に通っています).",
    "explanationKo": "〜ながら — 동일한 주체가 두 가지 동작을 동시에 수행함(\"A하면서 B하다\")을 나타내며, 뒤 절의 동작 B가 중심 행동이 됩니다. 동사1(ます어간) + ながら + 동사2 (音楽を聞きながら勉強します·コーヒーを飲みながら話します·働きながら大学に通っています).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u02-g090",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G090",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "私が寝ている間に、外で雪が降ります。",
    "sourceEn": "(Convert to completed past tense) While I was sleeping, snow fell outside.",
    "sourceKo": "(완료된 과거형으로 바꾸기) 내가 자고 있는 동안에 밖에서 눈이 내렸습니다.",
    "instructionEn": "Transform this polite present sentence into polite past tense (〜ました) matching 〜間に / 〜間.",
    "instructionKo": "이 정중 현재 문장을 〜間に / 〜間에 맞는 정중 과거형(〜ました)으로 바꾸세요.",
    "expectedAnswers": [
      "私が寝ている間に、外で雪が降りました。",
      "私が寝ている間に、外で雪が降りました"
    ],
    "requiredKeyComponents": [
      "間に"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "私が寝ている間に、外で雪が降ります。",
        "reason": "Keep the sentence in completed past tense (〜ました), not non-past 〜ます.",
        "reasonKo": "현재형 〜ます가 아니라 완료 과거형 〜ました로 전환해야 합니다.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "〜間に / 〜間: Verb-ている / Verb-ない / い-adj / な-adj+な / Noun+の + 間に (single/punctual event in Clause 2) vs. 間 (continuous/durative state throughout Clause 2).",
    "explanationKo": "〜間に / 〜間: 동사-ている / ない / い형용사 / な형용사+な / 명사+の + 間に(중간 한 시점 발생) vs. 間(처음부터 끝까지 계속 지속).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u03-g092-1",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G092",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "日本へ行く前に、少し日本語を勉強しました。",
    "sourceEn": "Before going out, I always check the weather forecast.",
    "sourceKo": "외출하기 전에 항상 일기예보를 확인합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜前に (Use Dictionary Form + 前に + Main Clause.).",
    "instructionKo": "제시된 일본어 문장을 「〜前に」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형(항상 비과거!) + 前に(寝る前に). 명사 + の + 前に(食事の前に). 기간 + 前に(三年前 = 3년 전 — 「の」 없음!).).",
    "expectedAnswers": [
      "出かける前に、いつも天気予報をチェックします。",
      "出かける前に、いつも天気予報をチェックします",
      "食事の前に手を洗います。"
    ],
    "requiredKeyComponents": [
      "前に"
    ],
    "explanationEn": "〜前に — Places action B chronologically BEFORE action A (\"before doing A, [do B]\" / \"before [Noun], [do B]\"). Verb Dictionary Form (ALWAYS non-past!) + 前に (寝る前に歯を磨きます). Noun + の + 前に (食事の前に手を洗います). Duration + 前に (三年前に日本へ来ました = 3 years ago — NO の!).",
    "explanationKo": "〜前に — 어떤 동작이나 시점보다 앞서 일어나는 행동(\"〜하기 전에 / [명사] 전에\")을 나타내는 시간 선행 구문입니다. 동사 사전형(항상 비과거!) + 前に(寝る前に). 명사 + の + 前に(食事の前に). 기간 + 前に(三年前 = 3년 전 — 「の」 없음!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u03-g093-2",
    "level": "A2.2",
    "unitId": "a22-u03",
    "targetId": "G093",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "仕事のあとで、友達とカフェへ行きます。",
    "sourceEn": "After eating dinner, I take a short walk.",
    "sourceKo": "저녁을 먹은 후에 잠깐 산책을 합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たあとで (Use Verb-た + あとで or Noun + のあとで.).",
    "instructionKo": "제시된 일본어 문장을 「〜たあとで」 구문을 살린 목표 표현으로 재구성하세요 (동사 た형(항상 완료 た형!) + あとで(食べたあとで). 사건 명사 + の + あとで(仕事のあとで).).",
    "expectedAnswers": [
      "晩ごはんを食べたあとで、少し散歩をします。",
      "晩ごはんを食べたあとで、少し散歩をします",
      "宿題が終わったあとで、ゲームをします。"
    ],
    "requiredKeyComponents": [
      "たあとで"
    ],
    "explanationEn": "〜たあとで — Places action B chronologically AFTER completed action A (\"after doing A, [do B]\" / \"after [Event], [do B]\"). Verb た-form (ALWAYS past/completed!) + あとで (食べたあとで薬を飲みます). Event Noun + の + あとで (仕事のあとで食事します).",
    "explanationKo": "〜たあとで — 어떤 동작이나 행사가 끝난 뒤에 다음 행동이 이어짐(\"〜한 후에 / [명사] 후에\")을 나타내는 시간 후행 구문입니다. 동사 た형(항상 완료 た형!) + あとで(食べたあとで). 사건 명사 + の + あとで(仕事のあとで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u04-g095",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G095",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "先月、妹の誕生日にマフラーをあげます。",
    "sourceEn": "(Convert to completed past tense) Last month, I gave my younger sister a scarf for her birthday.",
    "sourceKo": "(완료된 과거형으로 바꾸기) 지난달 여동생 생일에 목도리를 주었습니다.",
    "instructionEn": "Transform this polite present sentence into polite past tense (〜ました) matching あげる.",
    "instructionKo": "이 정중 현재 문장을 あげる에 맞는 정중 과거형(〜ました)으로 바꾸세요.",
    "expectedAnswers": [
      "先月、妹の誕生日にマフラーをあげました。",
      "先月、妹の誕生日にマフラーをあげました"
    ],
    "requiredKeyComponents": [
      "あげました"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "先月、妹の誕生日にマフラーをあげます。",
        "reason": "Keep the sentence in completed past tense (〜ました), not non-past 〜ます.",
        "reasonKo": "현재형 〜ます가 아니라 완료 과거형 〜ました로 전환해야 합니다.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "あげる: [Giver (I / 3rd person)] は [Receiver (NOT me!)] に [Item] を あげる / あげます (私は友達に花をあげました).",
    "explanationKo": "あげる: [주는 사람(나/제3자)] は [받는 사람(나 불가!)] に [물건] を あげる / あげます (私は友達に花をあげました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u04-g096",
    "level": "A2.2",
    "unitId": "a22-u04",
    "targetId": "G096",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "誕生日に友達からこの時計をもらいます。",
    "sourceEn": "(Convert to completed past tense) I received this watch from my friend on my birthday.",
    "sourceKo": "(완료된 과거형으로 바꾸기) 생일에 친구에게서 이 시계를 받았습니다.",
    "instructionEn": "Transform this polite present sentence into polite past tense (〜ました) matching もらう.",
    "instructionKo": "이 정중 현재 문장을 もらう에 맞는 정중 과거형(〜ました)으로 바꾸세요.",
    "expectedAnswers": [
      "誕生日に友達からこの時計をもらいました。",
      "誕生日に友達からこの時計をもらいました"
    ],
    "requiredKeyComponents": [
      "もらいました"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "誕生日に友達からこの時計をもらいます。",
        "reason": "Keep the sentence in completed past tense (〜ました), not non-past 〜ます.",
        "reasonKo": "현재형 〜ます가 아니라 완료 과거형 〜ました로 전환해야 합니다.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "もらう: [Receiver (usually 私)] は [Giver] に / から [Item] を もらう / もらいます (私は友達に誕生日プレゼントをもらいました).",
    "explanationKo": "もらう: [받는 사람(주로 나)] は [준 사람] に / から [물건] を もらう / もらいます (私は友達にプレゼントをもらいました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u05-g098-1",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G098",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "終電に乗らなければいけませんので、そろそろ失礼します。",
    "sourceEn": "I have to submit the report by tomorrow.",
    "sourceKo": "내일까지 보고서를 제출해야 합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜なければならない (Use Verb-なければなりません / いけません.).",
    "instructionKo": "제시된 일본어 문장을 「〜なければならない」 구문을 살린 목표 표현으로 재구성하세요 (동사 ない형(어미 「い」 탈락) + ければならない / ければなりません (行かなければなりません). 구어 대체: 〜なければいけません / 〜ないといけない / 〜なきゃ.).",
    "expectedAnswers": [
      "明日までにレポートを出さなければなりません。",
      "明日までにレポートを出さなければなりません",
      "明日は朝六時に起きなければなりません。"
    ],
    "requiredKeyComponents": [
      "なければなりません"
    ],
    "explanationEn": "〜なければならない — Expresses obligation, duty, or pressing necessity (\"must [V] / have to [V]\"), literally \"if one does not [V], it will not do\". Verb ない-form (drop final い) + ければならない / ければなりません (行かなければなりません, 勉強しなければなりません). Spoken everyday alternative: 〜なければいけません / 〜ないと (いけない) / 〜なきゃ.",
    "explanationKo": "〜なければならない — 의무·규칙·필요에 의해 반드시 해야 하는 행동(\"〜해야 합니다\")을 나타내는 필수 의무 구문입니다. 동사 ない형(어미 「い」 탈락) + ければならない / ければなりません (行かなければなりません). 구어 대체: 〜なければいけません / 〜ないといけない / 〜なきゃ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u05-g099-2",
    "level": "A2.2",
    "unitId": "a22-u05",
    "targetId": "G099",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "念のため、傘を持って行ったほうがいいですよ。",
    "sourceEn": "You had better not push yourself and go to bed early today.",
    "sourceKo": "오늘은 무리하지 말고 일찍 자는 편이 좋습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たほうがいい (Use Verb-た + ほうがいいです(よ).).",
    "instructionKo": "제시된 일본어 문장을 「〜たほうがいい」 구문을 살린 목표 표현으로 재구성하세요 (동사 た형(G055) + ほうがいい / ほうがいいです (病院へ行ったほうがいいですよ / 早く寝たほうがいいです).).",
    "expectedAnswers": [
      "今日は無理をせず、早く寝たほうがいいですよ。",
      "今日は無理をせず、早く寝たほうがいいですよ",
      "早めに病院へ行ったほうがいいですよ。"
    ],
    "requiredKeyComponents": [
      "たほうがいい"
    ],
    "explanationEn": "〜たほうがいい — Gives strong, practical advice or recommendation (\"It would be better to [V] / You should [V]\") based on a concrete situation. Verb た-form (G055) + ほうがいい / ほうがいいです (病院へ行ったほうがいいですよ / 早く寝たほうがいいです).",
    "explanationKo": "〜たほうがいい — 구체적인 상황에서 상대방에게 \"~하는 편이 좋습니다 / ~하는 게 좋겠어요\"라고 분명하게 조언·권고하는 표현입니다. 동사 た형(G055) + ほうがいい / ほうがいいです (病院へ行ったほうがいいですよ / 早く寝たほうがいいです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u06-g101-1",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G101",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "兄は背が高くて、目が大きいです。",
    "sourceEn": "My hometown has a beautiful sea and delicious fish.",
    "sourceKo": "제 고향은 바다가 깨끗하고 생선이 맛있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using AはBが〜 (physical/characteristic trait) (Use [Whole A]は + [Trait B]が + Adjective.).",
    "instructionKo": "제시된 일본어 문장을 「AはBが〜 (physical/characteristic trait)」 구문을 살린 목표 표현으로 재구성하세요 ([전체 화제 A] は + [부분·속성 B] が + [형용사/상태 서술어] (象は鼻が長い / 田中さんは背が高い / 東京は交通が便利です).).",
    "expectedAnswers": [
      "私の故郷は海がきれいで、魚がおいしいです。",
      "私の故郷は海がきれいで、魚がおいしいです",
      "この季節は空気が乾燥しています。"
    ],
    "requiredKeyComponents": [
      "がおいしい"
    ],
    "explanationEn": "AはBが〜 (physical/characteristic trait) — Double-subject topic-comment structure (\"As for A, its B is [adj]\") describing physical features, anatomy, climate, or defining attributes of people, animals, and places. [Whole / Topic A] は + [Part / Attribute B] が + [Adjective / Stative Predicate] (象は鼻が長い / 田中さんは背が高い / 東京は交通が便利です).",
    "explanationKo": "AはBが〜 (physical/characteristic trait) — 전체 대상(A)을 화제 「は」로 잡고 그 부분·속성(B)을 주격 「が」로 서술해 인물·동물·장소의 신체적·대표적 특징(\"A는 B가 ~하다\")을 묘사하는 이중 주어 구문입니다. [전체 화제 A] は + [부분·속성 B] が + [형용사/상태 서술어] (象は鼻が長い / 田中さんは背が高い / 東京は交通が便利です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u06-g102-2",
    "level": "A2.2",
    "unitId": "a22-u06",
    "targetId": "G102",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "この公園は広くて、静かです。",
    "sourceEn": "The bakery in front of the station is inexpensive and very delicious.",
    "sourceKo": "역 앞 빵집은 싸고 매우 맛있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜くて / 〜で (chaining) (Use [い-adj-くて / な-adj-で] + [Second Predicate].).",
    "instructionKo": "제시된 일본어 문장을 「〜くて / 〜で (chaining)」 구문을 살린 목표 표현으로 재구성하세요 (い형용사: 어미 「い」 탈락 + くて(安くておいしい; 불규칙: いい→よくて!). な형용사·명사: 어간 + で(静かできれい / 日本人で学生です).).",
    "expectedAnswers": [
      "駅の前のパン屋さんは安くて、とてもおいしいです。",
      "駅の前のパン屋さんは安くて、とてもおいしいです",
      "部屋が明るくてきれいです。"
    ],
    "requiredKeyComponents": [
      "くて、"
    ],
    "explanationEn": "〜くて / 〜で (chaining) — Chains two or more adjectives or nouns inside a single sentence (\"is A and B\") using い-adjective 〜くて and な-adjective/noun 〜で. い-adj: drop final い + くて (安くておいしいです; Irregular: いい → よくて!). な-adj / Noun: stem + で (静かできれいです / 日本人で学生です). Negative chaining: 高くなくて / 静かじゃなくて.",
    "explanationKo": "〜くて / 〜で (chaining) — 둘 이상의 형용사나 명사 서술어를 한 문장으로 나열·연결(\"A하고 B하다 / A이고 B이다\")하는 「〜くて(い형용사)」와 「〜で(な형용사·명사)」 연결형입니다. い형용사: 어미 「い」 탈락 + くて(安くておいしい; 불규칙: いい→よくて!). な형용사·명사: 어간 + で(静かできれい / 日本人で学生です).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u07-g104-1",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G104",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "これは先週京都で撮った写真だ。",
    "sourceEn": "This is a photo I took in Kyoto last week.",
    "sourceKo": "이것은 지난주 교토에서 찍은 사진입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 普通形 + 名詞.",
    "instructionKo": "普通形 + 名詞 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "これは先週京都で撮った写真です。",
      "これは先週京都で撮った写真です",
      "昨日買った本はとても面白いです。",
      "あそこに座っている人は私の同僚です。"
    ],
    "requiredKeyComponents": [
      "撮った写真"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "これは先週京都で撮った写真だ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "普通形 + 名詞 — Modifies any noun with a full plain-form verb or adjective clause placed DIRECTLY BEFORE the noun, with zero relative pronouns (\"the book that I bought yesterday\" = 昨日買った本). [Plain-Form Clause: Verb-る / Verb-た / Verb-ない / Verb-ている / い-adj / な-adj+な / Noun+の] + [Head Noun]. NEVER use polite ます/です inside the modifying clause!",
    "explanationKo": "普通形 + 名詞 — 관계대명사 없이 동사·형용사의 보통형 절을 명사 바로 앞에 배치해 명사를 구체적으로 수식(\"어제 산 책\" = 昨日買った本)하는 일본어 핵심 명사 수식절 구문입니다. [보통형 절: 동사-る·た·ない·ている / い형용사 / な형용사+な / 명사+の] + [핵심 명사]. 수식절 안에는 절대 「ます·です」를 쓰지 않습니다!",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u07-g105-2",
    "level": "A2.2",
    "unitId": "a22-u07",
    "targetId": "G105",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "これは祖母が作ってくれたセーターだ。",
    "sourceEn": "This is a sweater that my grandmother made for me.",
    "sourceKo": "이것은 할머니께서 만들어 주신 스웨터입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving が inside relative clauses.",
    "instructionKo": "が inside relative clauses 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "これは祖母が作ってくれたセーターです。",
      "これは祖母が作ってくれたセーターです",
      "私が住んでいる町はとても静かです。",
      "昨日友達が貸してくれた本を読みました。"
    ],
    "requiredKeyComponents": [
      "が"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "これは祖母が作ってくれたセーターだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "が inside relative clauses — Marks the grammatical subject INSIDE a noun-modifying clause with が (or optional の in short clauses), NEVER with topic は. [Subordinate Subject] + が (or の) + [Plain Verb/Adj] + [Head Noun] (母が作ったカレー / 私が住んでいる町 / 背の高い人).",
    "explanationKo": "が inside relative clauses — 명사를 수식하는 관형절(G104) 안에 주어가 들어갈 때 화제 조사 「は」를 쓰지 않고 반드시 「が」(또는 짧은 수식절에서 「の」)로 표시하는 핵심 통사 규칙입니다. [수식절 주어] + が(또는 の) + [보통형 동사·형용사] + [핵심 명사] (母が作ったカレー / 私が住んでいる町 / 背の高い人).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u08-g107-1",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G107",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "明日はたぶん雨が降らないと思います。",
    "sourceEn": "I think working from home is very convenient.",
    "sourceKo": "재택근무는 매우 편리하다고 생각합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜と思う (Use [Plain Clause (+ だ for N/な-adj)] + と思います.).",
    "instructionKo": "제시된 일본어 문장을 「〜と思う」 구문을 살린 목표 표현으로 재구성하세요 ([보통형 절: 동사 보통형 / い형용사 / 명사·な형용사 + だ] + と思う / と思います (明日は雨が降ると思います / それはいい考えだと思います).).",
    "expectedAnswers": [
      "在宅勤務はとても便利だと思います。",
      "在宅勤務はとても便利だと思います",
      "この映画はとても面白いと思います。"
    ],
    "requiredKeyComponents": [
      "と思います"
    ],
    "explanationEn": "〜と思う — Frames a personal opinion, judgment, or guess (\"I think that [Clause]\") by embedding a plain-form clause before quotative と + 思う. [Plain-Form Clause: Verb plain / い-adj / Noun・な-adj + だ] + と思う / と思います (明日は雨が降ると思います / それはいい考えだと思います).",
    "explanationKo": "〜と思う — 화자의 개인적인 의견·판단·추측(\"〜라고 생각합니다\")을 보통형 절 뒤에 인용 조사 「と」와 「思う」로 담아내는 필수 표현입니다. [보통형 절: 동사 보통형 / い형용사 / 명사·な형용사 + だ] + と思う / と思います (明日は雨が降ると思います / それはいい考えだと思います).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u08-g108",
    "level": "A2.2",
    "unitId": "a22-u08",
    "targetId": "G108",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "ケンさんは十分ほど遅れると言っています。",
    "sourceEn": "(Convert to completed past tense) Ken said he will be about ten minutes late.",
    "sourceKo": "(완료된 과거형으로 바꾸기) 켄 씨는 10분 정도 늦는다고 했습니다.",
    "instructionEn": "Transform this polite present sentence into polite past tense (〜ました) matching 〜と言う.",
    "instructionKo": "이 정중 현재 문장을 〜と言う에 맞는 정중 과거형(〜ました)으로 바꾸세요.",
    "expectedAnswers": [
      "ケンさんは十分ほど遅れると言っていました。",
      "ケンさんは十分ほど遅れると言っていました"
    ],
    "requiredKeyComponents": [
      "と言っていました"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "ケンさんは十分ほど遅れると言っています。",
        "reason": "Keep the sentence in completed past tense (〜ました), not non-past 〜ます.",
        "reasonKo": "현재형 〜ます가 아니라 완료 과거형 〜ました로 전환해야 합니다.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "〜と言う: Direct: 「[Original exact utterance]」と言いました. Indirect: [Plain-Form Clause (+ だ for N/な-adj)] + と言いました / と言っていました.",
    "explanationKo": "〜と言う: 직접 인용: 「[실제 발언 그대로]」と言いました. 간접 인용: [보통형 절(명사·な형용사+だ)] + と言いました / と言っていました.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u09-g110-1",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G110",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "練習したので、日本語が上手になりました。",
    "sourceEn": "It has become April, and it has gotten quite warm, hasn’t it?",
    "sourceKo": "4월이 되어서 꽤 따뜻해졌네요.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜くなる / 〜になる (Use い-adj-くなる or Noun/な-adj-になる.).",
    "instructionKo": "제시된 일본어 문장을 「〜くなる / 〜になる」 구문을 살린 목표 표현으로 재구성하세요 (い형용사: 어미 「い」 탈락 + くなる(暖かくなる·大きくなる; 불규칙 いい→よくなる!). な형용사·명사: 어간 + になる(静かになる·きれいになる·先生になる·春になる).).",
    "expectedAnswers": [
      "四月になって、だいぶ暖かくなりましたね。",
      "四月になって、だいぶ暖かくなりましたね",
      "薬を飲んで、元気になりました。"
    ],
    "requiredKeyComponents": [
      "くなりました"
    ],
    "explanationEn": "〜くなる / 〜になる — Expresses a natural or gradual change into a new state (\"become [Adjective / Noun]\") using adverbial transformation + なる. い-adj: drop final い + くなる (暖かくなる, 大きくなる, いい→よくなる!). な-adj / Noun: stem + になる (静かになる, きれいになる, 先生になる, 春になる).",
    "explanationKo": "〜くなる / 〜になる — 자연스럽거나 점진적인 상태 변화(\"〜해지다 / [명사]가 되다\")를 형용사 부사형 및 명사+「になる」로 표현하는 필수 변화 구문입니다. い형용사: 어미 「い」 탈락 + くなる(暖かくなる·大きくなる; 불규칙 いい→よくなる!). な형용사·명사: 어간 + になる(静かになる·きれいになる·先生になる·春になる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u09-g111",
    "level": "A2.2",
    "unitId": "a22-u09",
    "targetId": "G111",
    "kind": "conjugation",
    "derivationKind": "authored_contextual",
    "sourceJa": "毎日勉強して、少しずつ漢字が読めるようになります。",
    "sourceEn": "(Convert to completed past tense) By studying every day, I have gradually become able to read kanji.",
    "sourceKo": "(완료된 과거형으로 바꾸기) 매일 공부해서 조금씩 한자를 읽을 수 있게 되었습니다.",
    "instructionEn": "Transform this polite present sentence into polite past tense (〜ました) matching 〜ようになる.",
    "instructionKo": "이 정중 현재 문장을 〜ようになる에 맞는 정중 과거형(〜ました)으로 바꾸세요.",
    "expectedAnswers": [
      "毎日勉強して、少しずつ漢字が読めるようになりました。",
      "毎日勉強して、少しずつ漢字が読めるようになりました"
    ],
    "requiredKeyComponents": [
      "ようになりました"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "毎日勉強して、少しずつ漢字が読めるようになります。",
        "reason": "Keep the sentence in completed past tense (〜ました), not non-past 〜ます.",
        "reasonKo": "현재형 〜ます가 아니라 완료 과거형 〜ました로 전환해야 합니다.",
        "category": "conjugation"
      }
    ],
    "explanationEn": "〜ようになる: Verb Potential Form / Dictionary Form / ない-form + ようになる / ようになります (漢字が読めるようになりました / 毎日歩くようになりました / あまり怒らなくなりました).",
    "explanationKo": "〜ようになる: 동사 가능형 / 사전형 / ない형 + ようになる / ようになります (漢字が読めるようになりました / 毎日歩くようになりました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u10-g114-1",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G114",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "春になると、公園の桜が咲きます。",
    "sourceEn": "If you go straight down this street, there is a post office on the left.",
    "sourceKo": "이 길을 똑바로 가면 왼쪽에 우체국이 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜と (natural result) (Use Non-past Plain + と + Non-volitional Fact/Landmark.).",
    "instructionKo": "제시된 일본어 문장을 「〜と (natural result)」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형 / ない형 / い형용사 / 명사·な형용사+だ + と、[필연·습관·발견 결과]. (春になると暖かくなる / このボタンを押すと開く / まっすぐ行くと駅がある).).",
    "expectedAnswers": [
      "この道をまっすぐ行くと、左に郵便局があります。",
      "この道をまっすぐ行くと、左に郵便局があります",
      "私はコーヒーを飲むと、夜眠れなくなります。"
    ],
    "requiredKeyComponents": [
      "行くと"
    ],
    "explanationEn": "〜と (natural result) — Expresses an automatic, universal, or habitual cause-and-effect link (\"whenever A happens, B inevitably follows\")—as well as giving step-by-step directions (\"If you turn right, there is a bank\"). Verb Dictionary Form / Verb ない-form / い-adj / Noun・な-adj + だ + と、[Automatic/Habitual Result]. (春になると暖かくなる / このボタンを押すとドアが開く / まっすぐ行くと右に駅がある).",
    "explanationKo": "〜と (natural result) — 자연 법칙·기계 작동·반복 습관·길 안내처럼 앞 조건이 충족되면 필연적·자동적으로 뒤 결과가 따름(\"A하면 (반드시) B한다\")을 나타내는 조건 「〜と」입니다. 동사 사전형 / ない형 / い형용사 / 명사·な형용사+だ + と、[필연·습관·발견 결과]. (春になると暖かくなる / このボタンを押すと開く / まっすぐ行くと駅がある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u10-g115-2",
    "level": "A2.2",
    "unitId": "a22-u10",
    "targetId": "G115",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "もし明日晴れたら、ピクニックに行きましょう。",
    "sourceEn": "When you arrive at the airport, please send me a message.",
    "sourceKo": "공항에 도착하면 메시지를 보내 주세요.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たら (if / when) (Use [Plain Past] + ら + Volitional/Request/Invitation Clause.).",
    "instructionKo": "제시된 일본어 문장을 「〜たら (if / when)」 구문을 살린 목표 표현으로 재구성하세요 (보통 과거형(G055) 뒤에 「ら」만 붙입니다! 동사: 行ったら·飲んだら·食べなかったら. い형용사: 安かったら. 명사·な형용사: 雨だったら·暇だったら.).",
    "expectedAnswers": [
      "空港に着いたら、メッセージを送ってくださいね。",
      "空港に着いたら、メッセージを送ってくださいね",
      "時間があったら、京都へ旅行したいです。"
    ],
    "requiredKeyComponents": [
      "たら、"
    ],
    "explanationEn": "〜たら (if / when) — The most versatile Japanese conditional (\"if [A] / when [A] happens\"), freely compatible with requests, invitations, desires, hypotheticals, and concrete one-time future triggers. Take the plain past た-form (G055) and add ら! Verb: 行ったら / 飲んだら / 食べなかったら. い-adj: 安かったら / 安くなかったら. Noun / な-adj: 雨だったら / 暇だったら.",
    "explanationKo": "〜たら (if / when) — 가정(\"만약 ~한다면\")과 미래 시점(\"〜하면 / ~한 뒤에\")을 모두 나타내며, 뒤 절에 부탁·권유·의지·희망을 자유롭게 쓸 수 있는 가장 범용적인 조건 구문 「〜たら」입니다. 보통 과거형(G055) 뒤에 「ら」만 붙입니다! 동사: 行ったら·飲んだら·食べなかったら. い형용사: 安かったら. 명사·な형용사: 雨だったら·暇だったら.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u11-g118-1",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G118",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "今度、自分でうどんを作ってみたい。",
    "sourceEn": "Next time, I want to try making udon myself.",
    "sourceKo": "다음에 직접 우동을 만들어 보고 싶습니다.",
    "instructionEn": "Convert this casual desiderative statement into polite style (〜たいです).",
    "instructionKo": "이 반말 희망 표현을 정중체(〜たいです)로 바꾸세요.",
    "expectedAnswers": [
      "今度、自分でうどんを作ってみたいです。",
      "今度、自分でうどんを作ってみたいです",
      "この抹茶ケーキ、とてもおいしいので食べてみてください。",
      "分からないので、先生に聞いてみます。"
    ],
    "requiredKeyComponents": [
      "てみたい"
    ],
    "explanationEn": "〜てみる — Expresses trying an action experimentally to see what it is like or what result occurs (\"try [V]-ing and see\"). Verb て-form (G032) + みる / みます (食べてみます, 着てみたいです, 聞いてみました; voiced で → でみる: 飲んでみます).",
    "explanationKo": "〜てみる — 결과나 느낌을 확인하기 위해 시험 삼아 어떤 행동을 해 봄(\"〜해 보다\")을 나타내는 시도 보조동사 「〜てみる」입니다. 동사 て형(G032) + みる / みます (食べてみます·着てみたいです·聞いてみました; 탁음 で→でみる: 飲んでみます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u11-g119-2",
    "level": "A2.2",
    "unitId": "a22-u11",
    "targetId": "G119",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "旅行の前にホテルを予約しておきました。",
    "sourceEn": "Before tomorrow’s meeting, I will read through the materials in advance.",
    "sourceKo": "내일 회의 전에 자료를 미리 읽어 두겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ておく (Use Verb-て/で + おきます / おいてください.).",
    "instructionKo": "제시된 일본어 문장을 「〜ておく」 구문을 살린 목표 표현으로 재구성하세요 (동사 て형(G032) + おく / おきます (ホテルを予約しておきます·窓を開けておいてください; 탁음 で→でおく). 친한 구어 축약: 〜とく / 〜どく.).",
    "expectedAnswers": [
      "明日の会議の前に、資料を読んでおきます。",
      "明日の会議の前に、資料を読んでおきます",
      "まだ暑いので、エアコンをつけておいてください。"
    ],
    "requiredKeyComponents": [
      "でおきます"
    ],
    "explanationEn": "〜ておく — Expresses doing something IN ADVANCE for a future purpose (\"do [V] beforehand\") OR intentionally leaving something in a useful temporary state (\"leave [X] as is for now\"). Verb て-form (G032) + おく / おきます (ホテルを予約しておきます, 資料を読んでおきます, 窓を開けておいてください; voiced で → でおく). Casual spoken contraction: 〜とく / 〜どく (買っとく, 読んどく).",
    "explanationKo": "〜ておく — 앞으로의 일을 대비해 미리 해 두는 준비 동작(\"미리 ~해 두다\")이나 당분간 어떤 상태를 그대로 남겨 둠(\"그대로 ~해 놓다\")을 나타내는 보조동사 「〜ておく」입니다. 동사 て형(G032) + おく / おきます (ホテルを予約しておきます·窓を開けておいてください; 탁음 で→でおく). 친한 구어 축약: 〜とく / 〜どく.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u12-g122-1",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G122",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "このジャケットはちょっと大きすぎます。もう少し小さいのはあります。",
    "sourceEn": "This jacket is a bit too big. Do you have a slightly smaller one?",
    "sourceKo": "이 재킷은 조금 너무 큽니다. 좀 더 작은 것이 있나요?",
    "instructionEn": "Turn this polite statement into a polite question (〜ますか) matching 〜すぎる.",
    "instructionKo": "이 정중 평서문을 〜すぎる에 맞는 정중 의문문(〜ますか)으로 바꾸세요.",
    "expectedAnswers": [
      "このジャケットはちょっと大きすぎます。もう少し小さいのはありますか。",
      "このジャケットはちょっと大きすぎます。もう少し小さいのはありますか",
      "昨日は遅くまで働きすぎました。",
      "おいしくて、つい食べすぎてしまいました。"
    ],
    "requiredKeyComponents": [
      "すぎます"
    ],
    "explanationEn": "〜すぎる — Expresses that an action or quality goes beyond a proper, comfortable, or safe limit (\"too [adj]\" / \"[V] too much\"). Verb ます-stem + すぎる (食べすぎる, 働きすぎる, 飲みすぎる). い-adj (drop final い) + すぎる (高すぎる, 大きすぎる; irregular: いい→よすぎる!). な-adj stem + すぎる (静かすぎる, 簡単すぎる). Negative: 〜なさすぎる (なさすぎ).",
    "explanationKo": "〜すぎる — 동작이나 성질이 적정 수준을 지나쳐 과도함(\"너무 ~하다 / 지나치게 ~하다\")을 나타내는 과잉 표현 「〜すぎる」입니다. 동사 ます어간 + すぎる(食べすぎる·飲みすぎる). い형용사(い 탈락) + すぎる(高すぎる; 불규칙 いい→よすぎる!). な형용사 어간 + すぎる(静かすぎる·簡単すぎる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-a22-u12-g123-2",
    "level": "A2.2",
    "unitId": "a22-u12",
    "targetId": "G123",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "この靴は軽くて歩きやすいです。",
    "sourceEn": "The explanations in this dictionary are very easy to understand.",
    "sourceKo": "이 사전은 설명이 매우 이해하기 쉽습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜やすい / 〜にくい (Use Verb-stem + やすいです / にくいです (or modifying a noun).).",
    "instructionKo": "제시된 일본어 문장을 「〜やすい / 〜にくい」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + やすい(〜하기 쉽다·잘 ~하다: 使いやすい·分かりやすい·壊れやすい) / にくい(〜하기 어렵다·잘 ~안 하다: 読みにくい·歩きにくい).).",
    "expectedAnswers": [
      "この辞書は説明がとても分かりやすいです。",
      "この辞書は説明がとても分かりやすいです",
      "この漢字は形が複雑で覚えにくいです。"
    ],
    "requiredKeyComponents": [
      "やすい"
    ],
    "explanationEn": "〜やすい / 〜にくい — Attaches to a verb ます-stem to describe how easy (〜やすい) or difficult (〜にくい) something is to do, OR how readily an event tends to occur (\"easy to use / hard to read / prone to catch a cold\"). Verb ます-stem + やすい (easy to V / tends to V: 使いやすい, 分かりやすい, 壊れやすい) / にくい (hard to V / unlikely to V: 読みにくい, 歩きにくい, 割れにくい).",
    "explanationKo": "〜やすい / 〜にくい — 동사 ます어간에 붙여 어떤 대상이 다루기 쉬움(「〜やすい」)과 어려움(「〜にくい」), 또는 어떤 현상이 쉽게 일어나는 경향(\"〜하기 쉽다 / 〜하기 어렵다\")을 나타내는 구문입니다. 동사 ます어간 + やすい(〜하기 쉽다·잘 ~하다: 使いやすい·分かりやすい·壊れやすい) / にくい(〜하기 어렵다·잘 ~안 하다: 読みにくい·歩きにくい).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u01-g126-1",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G126",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "ちょうど今、レポートを書き終わったところだ。",
    "sourceEn": "I literally just finished writing the report right now.",
    "sourceKo": "마침 방금 막 보고서를 다 쓴 참입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜ところだ.",
    "instructionKo": "〜ところだ 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "ちょうど今、レポートを書き終わったところです。",
      "ちょうど今、レポートを書き終わったところです",
      "今、ちょうど資料を確認しているところです。",
      "これから駅へ向かうところです。"
    ],
    "requiredKeyComponents": [
      "ところです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "ちょうど今、レポートを書き終わったところだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ところだ — Pinpoints the exact phase of an action using tense before ところだ: Vる+ところだ (just about to start), Vている+ところだ (right in the middle of), and Vた+ところだ (literally just finished moments ago). Verb-る + ところだ (about to); Verb-ている + ところだ (in the middle of); Verb-た + ところだ (literally just finished). Often paired with ちょうど / 今 / さっき.",
    "explanationKo": "〜ところだ — 동사 형태에 따라 동작의 정확한 시점을 짚어 주는 구문입니다: 「Vる+ところだ(막 시작하려는 참)」, 「Vている+ところだ(한창 ~하는 중)」, 「Vた+ところだ(방금 막 끝낸 참)」. 동사-る + ところだ(막 ~하려던 참); 동사-ている + ところだ(한창 ~하는 중); 동사-た + ところだ(방금 막 ~한 참). 「ちょうど·今·さっき」와 자주 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u01-g127-2",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G127",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "先月日本に来たばかりなので、まだ漢字が難しいです。",
    "sourceEn": "I accidentally spilled coffee on the white shirt I just bought last week.",
    "sourceKo": "지난주에 막 산 흰 셔츠에 커피를 쏟고 말았습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たばかりだ (Use Verb-た + ばかり (with の before a noun).).",
    "instructionKo": "제시된 일본어 문장을 「〜たばかりだ」 구문을 살린 목표 표현으로 재구성하세요 (동사 た형 + ばかりだ / ばかりです (先月結婚したばかりです / 日本に来たばかりです). 명사 수식: 「〜たばかりの + 명사」(買ったばかりの靴).).",
    "expectedAnswers": [
      "先週買ったばかりの白いシャツにコーヒーをこぼしてしまいました。",
      "先週買ったばかりの白いシャツにコーヒーをこぼしてしまいました",
      "この会社に入ったばかりです。"
    ],
    "requiredKeyComponents": [
      "たばかりの"
    ],
    "explanationEn": "〜たばかりだ — Expresses that an event feels very recent from the SPEAKER’S subjective perspective (\"just [V]-ed\"), usable for minutes ago OR even months/years ago. Verb た-form + ばかりだ / ばかりです (先月結婚したばかりです / 日本に来たばかりなので分かりません). Before a noun: 〜たばかりの + Noun (焼きたて／買ったばかりの靴).",
    "explanationKo": "〜たばかりだ — 실제 경과 시간과 무관하게 화자의 주관적 체감상 아주 최근에 일어난 일(\"방금/막 ~했을 뿐이다\")을 나타내는 「〜たばかりだ」입니다. 동사 た형 + ばかりだ / ばかりです (先月結婚したばかりです / 日本に来たばかりです). 명사 수식: 「〜たばかりの + 명사」(買ったばかりの靴).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u02-g130-1",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G130",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "雨が降らないうちに、早く帰りましょう。",
    "sourceEn": "Before I forget, I will jot it down in my planner.",
    "sourceKo": "잊기 전에 스케줄러에 메모해 두겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜うちに (Use [Verb-ない / Verb-ている / Adj / N+の] + うちに.).",
    "instructionKo": "제시된 일본어 문장을 「〜うちに」 구문을 살린 목표 표현으로 재구성하세요 (동사-ている / ない / る + うちに; い형용사 + うちに; な형용사 + なうちに; 명사 + のうちに (温かいうちに / 雨が降らないうちに / 話しているうちに).).",
    "expectedAnswers": [
      "忘れないうちに、スケジュール帳にメモしておきます。",
      "忘れないうちに、スケジュール帳にメモしておきます",
      "毎日話しているうちに、少しずつ緊張しなくなりました。"
    ],
    "requiredKeyComponents": [
      "うちに"
    ],
    "explanationEn": "〜うちに — Expresses (1) acting BEFORE a favorable/current condition disappears (\"while [A] is still the case, do [B]\") OR (2) an unintended gradual change occurring during an ongoing activity (\"while doing [A], [B] happened without noticing\"). Verb-ている / Verb-ない / Verb-る + うちに; い-adj + うちに; な-adj + なうちに; Noun + のうちに (温かいうちに食べてください / 雨が降らないうちに帰ろう / 話しているうちに仲良くなった).",
    "explanationKo": "〜うちに — ① 현재의 좋은 조건이 바뀌기 전에 서둘러 행동함(\"〜하는 동안에 / 식기 전에\")과 ② 어떤 행동을 지속하는 사이에 어느새 자연스럽게 변화가 일어남(\"〜하는 사이에 어느새\")을 나타내는 「〜うちに」입니다. 동사-ている / ない / る + うちに; い형용사 + うちに; な형용사 + なうちに; 명사 + のうちに (温かいうちに / 雨が降らないうちに / 話しているうちに).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u02-g131-2",
    "level": "B1.1",
    "unitId": "b11-u02",
    "targetId": "G131",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "出張のたびに、地元の名物を買っています。",
    "sourceEn": "Every time I hear this song, I remember the autumn I spent in Kyoto.",
    "sourceKo": "이 곡을 들을 때마다 교토에서 보낸 가을이 떠오릅니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たびに (Use Verb-る + たびに or Noun + のたびに.).",
    "instructionKo": "제시된 일본어 문장을 「〜たびに」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형(항상 비과거!) + たびに (この曲を聞くたびに思い出す). 사건 명사 + の + たびに (旅行のたびに写真を撮る).).",
    "expectedAnswers": [
      "この曲を聞くたびに、京都で過ごした秋を思い出します。",
      "この曲を聞くたびに、京都で過ごした秋を思い出します",
      "あの人に会うたびに、元気をもらいます。"
    ],
    "requiredKeyComponents": [
      "たびに"
    ],
    "explanationEn": "〜たびに — Expresses an invariable, repeated correlation (\"every time [A] happens, [B] always occurs without exception\"). Verb Dictionary Form (ALWAYS non-past!) + たびに (この曲を聞くたびに故郷を思い出す). Event Noun + の + たびに (旅行のたびに写真を撮る / 会うたびに上手になる).",
    "explanationKo": "〜たびに — 앞의 일 A가 반복해서 일어날 때마다 예외 없이 항상 뒤의 일 B가 뒤따름(\"〜할 때마다\")을 나타내는 반복 조건 구문 「〜たびに」입니다. 동사 사전형(항상 비과거!) + たびに (この曲を聞くたびに思い出す). 사건 명사 + の + たびに (旅行のたびに写真を撮る).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u03-g134-1",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G134",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "よろしければ、こちらもご覧ください。",
    "sourceEn": "If you practice a little bit every day, you will definitely become able to speak.",
    "sourceKo": "매일 조금씩 연습하면 반드시 말할 수 있게 됩니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ば (Use Verb-ば or い-adj-ければ accurately.).",
    "instructionKo": "제시된 일본어 문장을 「〜ば」 구문을 살린 목표 표현으로 재구성하세요 (5단: e단+ば(行けば·読めば). 1단: る 탈락+れば(食べれば). 불규칙: する→すれば, 来る→くれば. 부정: なければ. い형용사: ければ(安ければ; いい→よければ). 명사·な형용사: なら(ば) / であれば.).",
    "expectedAnswers": [
      "毎日少しずつ練習すれば、必ず話せるようになります。",
      "毎日少しずつ練習すれば、必ず話せるようになります",
      "値段が安ければ、買いたいと思います。"
    ],
    "requiredKeyComponents": [
      "すれば"
    ],
    "explanationEn": "〜ば — The Japanese conditional verb/adjective inflection (\"if [A], then [B]\") focusing on the SUFFICIENT CONDITION needed to bring about a general truth, hypothetical outcome, or suggestion. Godan: u-row → e-row + ば (行く→行けば, 読む→読めば). Ichidan: drop る + れば (食べる→食べれば). Irregular: する→すれば, 来る→くれば. Negative: ない→なければ (行かなければ). い-adj: drop い + ければ (安ければ; いい→よければ). Noun/な-adj: + なら(ば) / であれば.",
    "explanationKo": "〜ば — 어떤 결과가 성립하기 위한 충분 조건·가정(\"〜하면 / 〜하기만 하면\")을 동사·형용사 자체의 가정형(ば형)으로 나타내는 조건 표현입니다. 5단: e단+ば(行けば·読めば). 1단: る 탈락+れば(食べれば). 불규칙: する→すれば, 来る→くれば. 부정: なければ. い형용사: ければ(安ければ; いい→よければ). 명사·な형용사: なら(ば) / であれば.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u03-g135-2",
    "level": "B1.1",
    "unitId": "b11-u03",
    "targetId": "G135",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "佐藤さんなら、きっとこのプロジェクトを成功させますよ。",
    "sourceEn": "If you are busy, shall I go ahead and compile these materials for you?",
    "sourceKo": "바쁘신 거라면 이 자료는 제가 미리 정리해 둘까요?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜なら (Use [Premise]のなら or [Person]なら + Proposal/Judgment.).",
    "instructionKo": "제시된 일본어 문장을 「〜なら」 구문을 살린 목표 표현으로 재구성하세요 ([동사 보통형·い형용사] + (の)なら / んなら(구어); [명사·な형용사(だ 없음)] + なら. 「のなら」를 넣으면 상대가 방금 말한 사실·전제를 분명히 받아치는 어감이 강해집니다.).",
    "expectedAnswers": [
      "お忙しいのなら、こちらの資料は私がまとめておきましょうか。",
      "お忙しいのなら、こちらの資料は私がまとめておきましょうか",
      "本当に興味があるのなら、一度見学してみたらどうですか。"
    ],
    "requiredKeyComponents": [
      "のなら"
    ],
    "explanationEn": "〜なら — Expands 〜なら beyond simple A2 recommendations into B1 discourse reasoning: accepting a speaker’s premise (\"if it’s true that...\"), offering counter-proposals (\"if you won’t use it, give it to me\"), and verifying facts (\"if he’s really coming...\"). [Verb Plain / い-adj] + (の)なら / んなら (spoken); [Noun / な-adj (no だ)] + なら / であれば (formal). Notice: adding の (行くのなら / 高いのなら) strengthens the sense of reacting directly to a confirmed fact or claim just stated!",
    "explanationKo": "〜なら — A2의 단순 추천을 넘어 B1 담화 차원에서 상대방의 발언·전제를 수용(\"정말 ~하다면 / ~할 거라면\")해 대안을 제시하거나 역조건·논리적 귀결을 끌어내는 심화 「〜なら」입니다. [동사 보통형·い형용사] + (の)なら / んなら(구어); [명사·な형용사(だ 없음)] + なら. 「のなら」를 넣으면 상대가 방금 말한 사실·전제를 분명히 받아치는 어감이 강해집니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u04-g138-1",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G138",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "駅で外国人に道を聞かれました。",
    "sourceEn": "Yesterday, I was praised by my department manager for my proposal.",
    "sourceKo": "어제 부장님께 기획서를 칭찬받았습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 直接受身 (Use [Agent]に + [Direct Passive Verb]-ました.).",
    "instructionKo": "제시된 일본어 문장을 「直接受身」 구문을 살린 목표 표현으로 재구성하세요 (5단: a단+れる(叱られる·呼ばれる, う→われる: 誘われる). 1단: る 탈락+られる(褒められる·食べられる). 불규칙: する→される, 来る→こられる. 문형: [받는 대상] は [행위자] に [수동 동사].).",
    "expectedAnswers": [
      "昨日、部長に企画書を褒められました。",
      "昨日、部長に企画書を褒められました",
      "友達に結婚式に招待されました。"
    ],
    "requiredKeyComponents": [
      "られました"
    ],
    "explanationEn": "直接受身 — Shifts sentence perspective from the doer to the recipient directly affected by a transitive action (\"[Patient] は [Agent] に [Verb-passive]\") using the Japanese passive verb inflection. Godan: u-row → a-row + れる (褒める=ichidan; 叱る→叱られる, 呼ぶ→呼ばれる, 誘う→誘われる — note う→われる!). Ichidan: drop る + られる (褒める→褒められる, 食べる→食べられる). Irregular: する→される, 来る→こられる. Syntax: [Recipient] は [Agent] に [Passive Verb].",
    "explanationKo": "直接受身 — 행위의 주체가 아니라 행위를 직접 받는 대상을 주어로 세워(\"〜가 〜에게 ~을/를 당하다·받다\") 화자 중심 시점을 유지하는 직접 수동태(受身形) 구문입니다. 5단: a단+れる(叱られる·呼ばれる, う→われる: 誘われる). 1단: る 탈락+られる(褒められる·食べられる). 불규칙: する→される, 来る→こられる. 문형: [받는 대상] は [행위자] に [수동 동사].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u04-g139-2",
    "level": "B1.1",
    "unitId": "b11-u04",
    "targetId": "G139",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "夜遅くに隣の部屋で騒がれて、眠れませんでした。",
    "sourceEn": "Of all times when I didn’t have an umbrella, I suddenly got caught in the rain.",
    "sourceKo": "하필 우산이 없을 때 갑자기 비를 맞고 말았습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 間接受身 (迷惑の受身) (Use [Causer]に + Passive Verb-ました/て.).",
    "instructionKo": "제시된 일본어 문장을 「間接受身 (迷惑の受身)」 구문을 살린 목표 표현으로 재구성하세요 ([피해 화자 は] + [원인 주체] に + [수동 동사] (雨に降られた / 隣の人にたばこを吸われた / 赤ちゃんに泣かれた / 急にお客さんに来られた).).",
    "expectedAnswers": [
      "傘を持っていないときに限って、急に雨に降られてしまいました。",
      "傘を持っていないときに限って、急に雨に降られてしまいました",
      "忙しいときに急にお客さんに来られて、困りました。"
    ],
    "requiredKeyComponents": [
      "雨に降られ"
    ],
    "explanationEn": "間接受身 (迷惑の受身) — Unique Japanese passive allowing even INTRANSITIVE verbs (降る, 泣く, 来る, 死ぬ, 吸う) to take passive voice so the speaker expresses being negatively inconvenienced or troubled by someone else’s event (\"had [X] happen on me\"). [Affected Speaker は] + [Causer/Event] に + [Intransitive/Transitive Passive Verb] (帰る途中で雨に降られた / 隣の人にたばこを吸われた / 夜中に赤ちゃんに泣かれた).",
    "explanationKo": "間接受身 (迷惑の受身) — 자동사(降る·泣く·来る·死ぬ 등)까지 수동형으로 만들어 남의 행동이나 자연현상 때문에 화자가 원치 않게 곤란·피해를 겪었음(\"〜당했다 / ~하는 바람에 곤란했다\")을 나타내는 일본어 고유 간접(피해) 수동입니다. [피해 화자 は] + [원인 주체] に + [수동 동사] (雨に降られた / 隣の人にたばこを吸われた / 赤ちゃんに泣かれた / 急にお客さんに来られた).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u05-g142-1",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G142",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "先生は学生に毎日漢字を書かせます。",
    "sourceEn": "I am truly sorry for keeping you waiting for a long time.",
    "sourceKo": "오랜 시간 기다리게 해 드려 정말 죄송했습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 使役形 (〜させる) (Use [Causer]は + [Causee]に/を + Causative Verb.).",
    "instructionKo": "제시된 일본어 문장을 「使役形 (〜させる)」 구문을 살린 목표 표현으로 재구성하세요 (5단: a단+せる(行かせる·飲ませる, う→わせる: 買わせる). 1단: る 탈락+させる(食べさせる·見させる). 불규칙: する→させる, 来る→こさせる.).",
    "expectedAnswers": [
      "長い間お待たせして、本当にすみませんでした。",
      "長い間お待たせして、本当にすみませんでした",
      "母を心配させたくありません。"
    ],
    "requiredKeyComponents": [
      "使役形"
    ],
    "explanationEn": "使役形 (〜させる) — Inflects a verb into the causative form (\"make [Person] do [V]\" / \"let [Person] do [V]\") to express causing, directing, or allowing another person to perform an action. Godan: u-row → a-row + せる (行く→行かせる, 飲む→飲ませる, 買う→買わせる — う→わせる!). Ichidan: drop る + させる (食べる→食べさせる, 見る→見させる). Irregular: する→させる, 来る→こさせる.",
    "explanationKo": "使役形 (〜させる) — 다른 사람에게 어떤 행동을 시키거나 하게 함(\"〜하게 하다 / 시키다\")을 나타내는 동사 사역형(使役形: 〜せる / 〜させる)의 활용과 기본 문형입니다. 5단: a단+せる(行かせる·飲ませる, う→わせる: 買わせる). 1단: る 탈락+させる(食べさせる·見させる). 불규칙: する→させる, 来る→こさせる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u05-g143-2",
    "level": "B1.1",
    "unitId": "b11-u05",
    "targetId": "G143",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "母は私を海外へ留学させてくれました。",
    "sourceEn": "The teacher kindly let the students freely choose their own favorite topic.",
    "sourceKo": "선생님께서 학생들에게 자신이 좋아하는 주제를 자유롭게 고르게 해 주셨습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 強制 vs 許可 (Pair a causative verb with permissive cues (自由に / 好きな / 〜てあげる / 〜てくれる).).",
    "instructionKo": "제시된 일본어 문장을 「強制 vs 許可」 구문을 살린 목표 표현으로 재구성하세요 (같은 사역형: 강제(嫌がる子どもに勉強させる / 残業させる) vs. 허용(子どもがやりたいことをやらせる / 自由に休ませる).).",
    "expectedAnswers": [
      "先生は学生に自分の好きなテーマを自由に選ばせてくれました。",
      "先生は学生に自分の好きなテーマを自由に選ばせてくれました",
      "熱がある子どもを学校を休ませてゆっくり寝かせました。"
    ],
    "requiredKeyComponents": [
      "自由に"
    ],
    "explanationEn": "強制 vs 許可 — Distinguishes the TWO opposite pragmatic readings of the exact same causative verb form—coercion (\"make/force someone do V\") vs. permission (\"let/allow someone do V\")—through context, beneficiary desire, and particles. Same verb 〜させる: Coercion (子どもに宿題をさせる = make the child do homework; 社員を残業させる = make staff work overtime) vs. Permission (子どもに好きな本を読ませる = let the child read books they like; 自由に選ばせる = let them choose freely).",
    "explanationKo": "強制 vs 許可 — 형태는 동일한 사역형(〜させる)이 문맥·상대의 의향·조사 선택에 따라 \"강제(~시키다)\"와 \"허용(~하게 내버려 두다/허락하다)\"라는 두 가지 상반된 뜻으로 해석되는 원리를 다룹니다. 같은 사역형: 강제(嫌がる子どもに勉強させる / 残業させる) vs. 허용(子どもがやりたいことをやらせる / 自由に休ませる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u06-g146-1",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G146",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "昨日は部長に夜遅くまで残業させられました。",
    "sourceEn": "When I was a child, I was made by my mother to eat green peppers I disliked every day.",
    "sourceKo": "어릴 때 어머니 때문에 매일 싫어하는 피망을 억지로 먹었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 使役受身形 (〜させられる) (Use [Authority]に + [Task]を + Causative-Passive Verb.).",
    "instructionKo": "제시된 일본어 문장을 「使役受身形 (〜させられる)」 구문을 살린 목표 표현으로 재구성하세요 (5단: a단+せられる(行かせられる·待たせられる — 단축형 〜される는 G147!). 1단: る 탈락+させられる(食べさせられる). 불규칙: する→させられる, 来る→こさせられる. 문형: [나 は] + [시킨 사람 に] + 사역수동형.).",
    "expectedAnswers": [
      "子どもの頃、母に毎日嫌いなピーマンを食べさせられました。",
      "子どもの頃、母に毎日嫌いなピーマンを食べさせられました",
      "病院で二時間も待たせられました。"
    ],
    "requiredKeyComponents": [
      "させられました"
    ],
    "explanationEn": "使役受身形 (〜させられる) — Combines causative + passive (\"was made to [V] / was forced to [V]\") to express performing an action reluctantly under someone else’s authority or pressure. Godan: u-row → a-row + せられる (行く→行かせられる, 待つ→待たせられる — short form 〜される in G147!). Ichidan: drop る + させられる (食べる→食べさせられる, 調べる→調べさせられる). Irregular: する→させられる, 来る→こさせられる. Syntax: [Reluctant Doer は] + [Authority に] + Causative-Passive.",
    "explanationKo": "使役受身形 (〜させられる) — 남의 지시·강요·상황 때문에 화자가 내키지 않는 일을 어쩔 수 없이 하게 됨(\"〜당하다 / 억지로 ~하게 되다\")을 나타내는 사역수동형(使役受身形)입니다. 5단: a단+せられる(行かせられる·待たせられる — 단축형 〜される는 G147!). 1단: る 탈락+させられる(食べさせられる). 불규칙: する→させられる, 来る→こさせられる. 문형: [나 は] + [시킨 사람 に] + 사역수동형.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u06-g147-2",
    "level": "B1.1",
    "unitId": "b11-u06",
    "targetId": "G147",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "間違えてしまって、書類を全部書き直さされました（→ 書き直させられました：直すが-すなので注意！）／ 書類を全部書かされました。",
    "sourceEn": "I was kept waiting for over an hour at the popular restaurant.",
    "sourceKo": "인기 있는 식당에서 한 시간 넘게 기다려야 했습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 五段短縮形 (〜される) (Use a non-す godan verb in shortened 〜されました form.).",
    "instructionKo": "제시된 일본어 문장을 「五段短縮形 (〜される)」 구문을 살린 목표 표현으로 재구성하세요 (5단(-す 어미 제외!): a단+される(行かされる·飲まされる·待たされる·買わされる). 예외: -す 어미 5단 동사(話す→話させられる, 出す→出させられる) 및 1단·불규칙은 단축 불가!).",
    "expectedAnswers": [
      "人気のレストランで一時間以上も待たされました。",
      "人気のレストランで一時間以上も待たされました",
      "旅行で毎日十キロも歩かされました。"
    ],
    "requiredKeyComponents": [
      "待たされ"
    ],
    "explanationEn": "五段短縮形 (〜される) — Applies the high-frequency natural contraction of godan causative-passive verbs (〜せられる → 〜される: 待たされる, 飲まされる, 買わされる) while enforcing the mandatory exception for -す verbs. Godan (EXCEPT ending in -す!): u-row → a-row + される (行く→行かされる, 飲む→飲まされる, 待つ→待たされる, 買う→買わされる, 書く→書かされる). EXCEPTION: Godan -す verbs CANNOT contract (話す→話させられる ONLY — NEVER 話される, which is plain passive!). Ichidan & Irregular NEVER contract!",
    "explanationKo": "五段短縮形 (〜される) — 실제 일본어 회화와 문어에서 훨씬 자주 쓰이는 5단 동사 사역수동의 단축형(〜せられる → 〜される: 待たされる·飲まされる·買わされる)과 「-す」 동사 단축 불가 예외 규칙입니다. 5단(-す 어미 제외!): a단+される(行かされる·飲まされる·待たされる·買わされる). 예외: -す 어미 5단 동사(話す→話させられる, 出す→出させられる) 및 1단·불규칙은 단축 불가!",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u07-g150-1",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G150",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "友達の引っ越しを手伝ってあげました。",
    "sourceEn": "Because my younger sister was struggling with math, I taught her her homework.",
    "sourceKo": "여동생이 수학 때문에 힘들어해서 숙제를 가르쳐 주었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜てあげる (Use [Appropriate Beneficiary]に/の + Verb-て + あげました.).",
    "instructionKo": "제시된 일본어 문장을 「〜てあげる」 구문을 살린 목표 표현으로 재구성하세요 ([돕는 사람] は [혜택 받는 사람(나 불가!)] に/の + 동사 て형 + あげる / あげます (妹に英語を教えてあげました / 荷物を持ってあげました).).",
    "expectedAnswers": [
      "妹が数学で困っていたので、宿題を教えてあげました。",
      "妹が数学で困っていたので、宿題を教えてあげました",
      "疲れている母のために、晩ごはんを作ってあげました。"
    ],
    "requiredKeyComponents": [
      "てあげました"
    ],
    "explanationEn": "〜てあげる — Expresses doing an action as a favor FOR someone else (\"do [V] for [Person]\")—with a crucial Japanese social rule restricting direct use toward superiors or strangers. [Helper] は [Beneficiary (NOT me!)] に/の + Verb て-form + あげる / あげます (妹に英語を教えてあげました / 友達の荷物を持ってあげました). For animals/plants/young kids: 〜てやる.",
    "explanationKo": "〜てあげる — 화자(또는 타인)가 다른 사람을 위해 호의로 어떤 행동을 해 줌(\"〜해 주다\")을 나타내는 수수 보조동사 「〜てあげる」이며, 윗사람·타인에게 직접 쓸 때의 중요한 화용적 예절을 함께 익힙니다. [돕는 사람] は [혜택 받는 사람(나 불가!)] に/の + 동사 て형 + あげる / あげます (妹に英語を教えてあげました / 荷物を持ってあげました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u07-g151-2",
    "level": "B1.1",
    "unitId": "b11-u07",
    "targetId": "G151",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "忙しいのに、相談に乗ってくれて本当にありがとうございます。",
    "sourceEn": "On a rainy day, my colleague kindly drove me to the station.",
    "sourceKo": "비 오는 날 동료가 차로 역까지 데려다 주었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜てくれる (Use [Helper]が + Verb-て + くれました / くださいました.).",
    "instructionKo": "제시된 일본어 문장을 「〜てくれる」 구문을 살린 목표 표현으로 재구성하세요 ([도와준 사람(나 불가!)] が/は + ([私に]) + 동사 て형 + くれる / くれます (友達が迎えに来てくれました). 윗사람의 호의: 〜てくださる(先生が教えてくださいました).).",
    "expectedAnswers": [
      "雨の日、同僚が車で駅まで送ってくれました。",
      "雨の日、同僚が車で駅まで送ってくれました",
      "先生が推薦状を書いてくださいました。"
    ],
    "requiredKeyComponents": [
      "てくれました"
    ],
    "explanationEn": "〜てくれる — Expresses gratitude that someone kindly performed an action FOR the speaker or the speaker’s in-group (\"[Helper が/は] kindly did [V] for me/us\"). [Helper (NOT me!)] が/は + ([私に / 私のために]) + Verb て-form + くれる / くれます (友達が駅まで迎えに来てくれました / 先輩がミスを直してくれました). Honorific from superiors: 〜てくださる (先生が丁寧に教えてくださいました).",
    "explanationKo": "〜てくれる — 다른 사람이 화자(또는 화자의 가족·내집단)를 위해 호의로 어떤 행동을 해 주었음에 감사를 담아 표현(\"〜가 나를 위해 ~해 주다\")하는 수수 보조동사 「〜てくれる」입니다. [도와준 사람(나 불가!)] が/は + ([私に]) + 동사 て형 + くれる / くれます (友達が迎えに来てくれました). 윗사람의 호의: 〜てくださる(先生が教えてくださいました).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u08-g154-1",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G154",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "日本の大学院に進学するために、毎朝六時に起きて研究計画書を書いている。",
    "sourceEn": "In order to enter a Japanese graduate school, I wake up at six every morning and write my research proposal.",
    "sourceKo": "일본 대학원에 진학하기 위해 매일 아침 여섯 시에 일어나 연구계획서를 쓰고 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜ために.",
    "instructionKo": "〜ために 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "日本の大学院に進学するために、毎朝六時に起きて研究計画書を書いています。",
      "日本の大学院に進学するために、毎朝六時に起きて研究計画書を書いています",
      "資格を取るために、毎朝一時間勉強しています。",
      "東京で働くために、毎朝ニュースを聞いています。"
    ],
    "requiredKeyComponents": [
      "ために"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "日本の大学院に進学するために、毎朝六時に起きて研究計画書を書いている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ために — Expresses a clear, volitional purpose (\"in order to do X\") or beneficiary (\"for the sake of N\") that motivates the main-clause action. Volitional Verb dictionary form + ために / Noun + の + ために. (Note: past V-た + ために expresses cause \"because\", not purpose.)",
    "explanationKo": "〜ために — 주절 행위의 명확한 의지적 목적(\"~하기 위해서\")이나 수혜 대상(\"~을 위해서\")을 나타냅니다. 의지동사 사전형 + ために / 명사 + の + ために. (단, 동사 た형 + ために는 목적이 아니라 원인 \"~한 탓에/때문에\"가 됩니다.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u08-g155-2",
    "level": "B1.1",
    "unitId": "b11-u08",
    "targetId": "G155",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "寝坊しないように、アラームを二つかけました。",
    "sourceEn": "I set two alarm clocks so that I will not be late for tomorrow’s flight.",
    "sourceKo": "내일 비행기에 늦지 않도록 알람 시계를 두 개 맞춰 두었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ように (Use [Verb ない-form] + ように + main-clause preventative action.).",
    "instructionKo": "제시된 일본어 문장을 「〜ように」 구문을 살린 목표 표현으로 재구성하세요 (무의지동사·가능동사 사전형 + ように / 동사 ない형 + ように.).",
    "expectedAnswers": [
      "明日の飛行機に遅れないように、目覚まし時計を二つセットしました。",
      "明日の飛行機に遅れないように、目覚まし時計を二つセットしました",
      "飛行機に乗り遅れないように、早めに目覚ましを設定しました。"
    ],
    "requiredKeyComponents": [
      "ように"
    ],
    "explanationEn": "〜ように — Expresses doing an action so that a desired state, capability, or preventative outcome (\"so that X happens / so that X does not happen\") is achieved. Non-volitional Verb / Potential Verb dictionary form + ように / Verb ない-form + ように.",
    "explanationKo": "〜ように — 어떤 상태·가능성·예방 결과가 이루어지도록 행동함을 나타냅니다(\"~하도록 / ~하지 않도록\"). 무의지동사·가능동사 사전형 + ように / 동사 ない형 + ように.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u09-g158-1",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G158",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "二日前に速達で送ったので、もう届いているはずだ。",
    "sourceEn": "Since we sent it by express mail two days ago, it should have arrived already.",
    "sourceKo": "이틀 전에 속달로 보냈으니 이미 도착해 있을 것입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜はずだ / 〜はずがない.",
    "instructionKo": "〜はずだ / 〜はずがない 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "二日前に速達で送ったので、もう届いているはずです。",
      "二日前に速達で送ったので、もう届いているはずです",
      "速達で発送しましたから、今日中には着くはずです。",
      "昨日発送済みなので、まだ倉庫にあるはずがありません。"
    ],
    "requiredKeyComponents": [
      "はずです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "二日前に速達で送ったので、もう届いているはずだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜はずだ / 〜はずがない — Expresses a well-grounded expectation based on schedules, knowledge, or reasoning (\"should / is supposed to be\") and its strong negation (\"cannot possibly be\"). Plain form + はずだ / はずがない (Na-adj + な + はずだ; Noun + の + はずだ).",
    "explanationKo": "〜はずだ / 〜はずがない — 일정·지식·근거에 기반한 논리적 추측이나 당연한 예상(\"~일 것이다 / ~할 리가 없다\")을 나타냅니다. 보통형 + はずだ / はずがない (な형용사 + な + はずだ, 명사 + の + はずだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u09-g159-2",
    "level": "B1.1",
    "unitId": "b11-u09",
    "targetId": "G159",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "一週間ずっと残業していたのだから、相当疲れているに違いないです。",
    "sourceEn": "Since they worked overtime all week, they must be really exhausted.",
    "sourceKo": "일주일 내내 야근을 했으니 상당히 피곤해 있음에 틀림없다.",
    "instructionEn": "Convert this polite-ending sentence into formal written plain style (〜に違いない) without trailing です/ます.",
    "instructionKo": "〜に違いない 표현을 유지하며 정중 어미를 격식 있는 문어체(보통체 종결)로 바꾸세요.",
    "expectedAnswers": [
      "一週間ずっと残業していたのだから、相当疲れているに違いない。",
      "一週間ずっと残業していたのだから、相当疲れているに違いない",
      "毎日遅くまで働いていたから、とても疲れているに違いありません。",
      "休みなしで頑張っていたから、大変だったに違いない。"
    ],
    "requiredKeyComponents": [
      "に違いない"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "一週間ずっと残業していたのだから、相当疲れているに違いないです。",
        "reason": "Remove polite ending to match formal written plain register.",
        "reasonKo": "문어 보통체 종결로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜に違いない — Expresses the speaker’s strong, confident conviction that something is definitely the case based on clues or personal reasoning (\"must surely be\"). Plain form (without だ for Na-adj/Noun) + に違いない / に違いありません.",
    "explanationKo": "〜に違いない — 단서나 개인적 추론을 바탕으로 화자가 강하게 확신함을 나타냅니다(\"~임에 틀림없다\"). 보통형(な형용사·명사는 だ 탈락) + に違いない / に違いありません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u10-g162-1",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G162",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "来週の月曜日、近所の図書館は工事で休みだそうだ。",
    "sourceEn": "I heard that the neighborhood library is closed next Monday for renovation.",
    "sourceKo": "다음 주 월요일에 동네 도서관이 공사 때문에 휴관이라고 합니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜そうだ (hearsay).",
    "instructionKo": "〜そうだ (hearsay) 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "来週の月曜日、近所の図書館は工事で休みだそうです。",
      "来週の月曜日、近所の図書館は工事で休みだそうです",
      "来週の月曜日は、図書館が改装のため閉まるそうです。",
      "市のサイトによると、来週の月曜日は図書館が休館だそうです。"
    ],
    "requiredKeyComponents": [
      "だそうです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "来週の月曜日、近所の図書館は工事で休みだそうだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜そうだ (hearsay) — Reports information heard or read from another source (\"I heard that...\", \"it is said that...\") without claiming direct personal verification. Plain form (including だ after Na-adj & Noun) + そうだ / そうです.",
    "explanationKo": "〜そうだ (hearsay) — 타인이나 매체에서 듣거나 읽은 정보를 직접 확인하지 않은 전문(傳聞)으로 전달합니다(\"~라고 한다 / ~라더라\"). 보통형(な형용사·명사는 반드시 だ 유지) + そうだ / そうです.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u10-g163-2",
    "level": "B1.1",
    "unitId": "b11-u10",
    "targetId": "G163",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "最近の観光調査によると、今年の秋は京都を訪れる旅行者が増えたそうだ。",
    "sourceEn": "According to a recent tourism survey, travelers visiting Kyoto increased this autumn.",
    "sourceKo": "최근 관광 조사에 따르면 올해 가을 교토를 찾는 여행객이 늘었다고 합니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜によると.",
    "instructionKo": "〜によると 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "最近の観光調査によると、今年の秋は京都を訪れる旅行者が増えたそうです。",
      "最近の観光調査によると、今年の秋は京都を訪れる旅行者が増えたそうです",
      "最近の調査によると、今年秋に京都へ行く観光客が増えたらしいです。",
      "観光庁の発表によると、秋の京都訪問客は前年より増えたとのことです。"
    ],
    "requiredKeyComponents": [
      "によると"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "最近の観光調査によると、今年の秋は京都を訪れる旅行者が増えたそうだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜によると — Cites the external person, document, broadcast, or survey from which reported information originates (\"according to...\"). Noun (source) + によると (spoken/neutral) / によれば (slightly formal) + ... そうだ / とのことだ / らしい / ということだ.",
    "explanationKo": "〜によると — 전달하는 정보의 출처(사람·보도·조사·문서 등)를 명시합니다(\"~에 의하면 / ~에 따르면\"). 명사(출처) + によると(일상·보통) / によれば(다소 격식) + ... そうだ / とのことだ / らしい / ということだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u11-g166-1",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G166",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "危ないですよ、荷物が崩れそうです。少し持ちますね。",
    "sourceEn": "Excuse me, the top box looks like it’s about to fall! Shall I help carry it?",
    "sourceKo": "실례합니다, 맨 위 상자가 떨어질 것 같아요. 들어 드릴까요?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜そうだ (looks like) (Use [Intransitive verb masu-stem] + そうですよ (e.g., 落ちる / 崩れる).).",
    "instructionKo": "제시된 일본어 문장을 「〜そうだ (looks like)」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + そうだ / い형용사 어간(い 탈락, いい→よさ, ない→なさ) + そうだ / な형용사 어간 + そうだ. 전체가 な형용사처럼 활용합니다(そうなN, そうにV).).",
    "expectedAnswers": [
      "すみません、一番上の箱が落ちそうですよ。持ちましょうか。",
      "すみません、一番上の箱が落ちそうですよ。持ちましょうか",
      "その荷物、とても重そうですね。落ちそうなので手伝います。"
    ],
    "requiredKeyComponents": [
      "そうだ"
    ],
    "explanationEn": "〜そうだ (looks like) — Expresses an immediate impression formed from visual appearance (\"looks delicious / looks heavy\") or an imminent physical event about to happen (\"about to fall / about to rain\"). Verb masu-stem + そうだ / I-adj stem (drop い; いい→よさ, ない→なさ) + そうだ / Na-adj stem + そうだ. Conjugates as a Na-adjective (そうなN, そうにV).",
    "explanationKo": "〜そうだ (looks like) — 눈으로 본 즉각적인 인상(\"~해 보인다\")이나 금방이라도 일어날 듯한 물리적 조짐(\"~할 것 같다\")을 나타냅니다. 동사 ます어간 + そうだ / い형용사 어간(い 탈락, いい→よさ, ない→なさ) + そうだ / な형용사 어간 + そうだ. 전체가 な형용사처럼 활용합니다(そうなN, そうにV).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u11-g167-2",
    "level": "B1.1",
    "unitId": "b11-u11",
    "targetId": "G167",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "いい香りがして湯気も出ているので、誰かがさっきコーヒーを淹れたようだ。",
    "sourceEn": "Since it smells nice and steam is rising, it seems someone just brewed coffee.",
    "sourceKo": "좋은 향기가 나고 김도 올라오는 걸 보니 누군가 방금 커피를 내린 것 같습니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜ようだ / 〜みたいだ.",
    "instructionKo": "〜ようだ / 〜みたいだ 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "いい香りがして湯気も出ているので、誰かがさっきコーヒーを淹れたようです。",
      "いい香りがして湯気も出ているので、誰かがさっきコーヒーを淹れたようです",
      "コーヒーのいいにおいがします。さっき淹れたばかりのようですね。",
      "ポットがまだ温かいので、誰かが入れたみたいです。"
    ],
    "requiredKeyComponents": [
      "ようです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "いい香りがして湯気も出ているので、誰かがさっきコーヒーを淹れたようだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ようだ / 〜みたいだ — Expresses an inference drawn from direct sensory clues or overall circumstances (\"it seems that...\") as well as figurative similarity (\"like X\"). ようだ: V-plain / I-adj / Na-adj+な / Noun+の + ようだ. みたいだ (colloquial): V-plain / I-adj / Na-adj stem / Noun + みたいだ (no な/の).",
    "explanationKo": "〜ようだ / 〜みたいだ — 오감으로 포착한 단서나 주변 정황에 근거한 추측(\"~인 것 같다\") 또는 비유(\"~처럼 / ~같다\")를 나타냅니다. ようだ: 동사보통형 / い형 / な형+な / 명사+の + ようだ. みたいだ(구어): 동사보통형 / い형 / な형어간 / 명사 + みたいだ(な·の 불필요).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u12-g171-1",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G171",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "どんなに忙しい日でも、昼休みに十五分は外を歩くことにしている。",
    "sourceEn": "No matter how busy the day is, I make it a rule to walk outside for fifteen minutes during lunch.",
    "sourceKo": "아무리 바쁜 날이라도 점심시간에 15분은 밖을 걷기로 하고 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜ことにする.",
    "instructionKo": "〜ことにする 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "どんなに忙しい日でも、昼休みに十五分は外を歩くことにしています。",
      "どんなに忙しい日でも、昼休みに十五分は外を歩くことにしています",
      "夜十時以降はスマートフォンを見ないことにしています。",
      "毎朝必ずコップ一杯の水を飲むことにしています。"
    ],
    "requiredKeyComponents": [
      "ことにしています"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "どんなに忙しい日でも、昼休みに十五分は外を歩くことにしている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ことにする — Expresses a volitional decision made by the subject (\"decide to do X / decide not to do X\"), and with 〜ことにしている expresses an ongoing self-imposed habit or personal rule. Volitional Verb dictionary form + ことにする / Verb ない-form + ことにする. Habitual rule: 〜ことにしている.",
    "explanationKo": "〜ことにする — 주어가 스스로 내린 의지적 결정(\"~하기로 하다 / ~하지 않기로 하다\")을 나타내며, 〜ことにしている는 스스로 정해 실천 중인 습관·원칙을 뜻합니다. 의지동사 사전형 + ことにする / 동사 ない형 + ことにする. 지속적 개인 습관·원칙: 〜ことにしている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b11-u12-g172-2",
    "level": "B1.1",
    "unitId": "b11-u12",
    "targetId": "G172",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "来月から私たちの事務所が新しいビルに引っ越すことになりました。",
    "sourceEn": "Our office is set to relocate to a new building starting next month.",
    "sourceKo": "이번에 다음 달부터 당사 사무실이 새 건물로 이전하게 되었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ことになる (Use [Verb dict.] + ことになりました in formal workplace style.).",
    "instructionKo": "제시된 일본어 문장을 「〜ことになる」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형 / 동사 ない형 + ことになる / ことになった (지속적 규정·예정: 〜ことになっている, G212).).",
    "expectedAnswers": [
      "このたび、来月より弊社オフィスが新しいビルへ移転することになりました。",
      "このたび、来月より弊社オフィスが新しいビルへ移転することになりました",
      "来月一日より、事務所が新ビルへ移転することになりましたのでお知らせいたします。"
    ],
    "requiredKeyComponents": [
      "ことになりました"
    ],
    "explanationEn": "〜ことになる — Reports that an outcome, schedule, or arrangement has been decided by external forces, an organization, a group, or natural circumstances—or softens a personal decision so it sounds modest. Verb dictionary form / Verb ない-form + ことになる / ことになった (ongoing institutional rule: 〜ことになっている, G212).",
    "explanationKo": "〜ことになる — 조직·타인·상황 등 화자 개인의 의지를 넘어선 결정이나 결과로 그렇게 정해졌음을 나타냅니다(\"~하게 되다 / ~하기로 결정되다\"). 동사 사전형 / 동사 ない형 + ことになる / ことになった (지속적 규정·예정: 〜ことになっている, G212).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u01-g176-1",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G176",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "停電でエアコンが止まったので、私がもう一度つけました。",
    "sourceEn": "The air conditioner suddenly turned off a moment ago, so I switched it back on.",
    "sourceKo": "방금 에어컨이 갑자기 꺼져서 다시 스위치를 켰습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 自動詞 vs 他動詞ペア (Pair [エアコンが + 消える/止まる] with [エアコンを + つける].).",
    "instructionKo": "제시된 일본어 문장을 「自動詞 vs 他動詞ペア」 구문을 살린 목표 표현으로 재구성하세요 (자동사: [대상]が + 자동사(ドアが開く). 타동사: [행위자]は/が + [목적어]を + 타동사(私がドアを開ける).).",
    "expectedAnswers": [
      "さっきエアコンが急に消えたので、もう一度スイッチをつけました。",
      "さっきエアコンが急に消えたので、もう一度スイッチをつけました",
      "部屋の電気が消えたから、すぐ電気をつけました。"
    ],
    "requiredKeyComponents": [
      "ました"
    ],
    "explanationEn": "自動詞 vs 他動詞ペア — Distinguishes paired Japanese intransitive verbs (describing spontaneous state changes without an explicit agent: 開く, 消える, 壊れる) from transitive verbs (describing an agent intentionally or causally acting on an object: 開ける, 消す, 壊す). Intransitive: [Theme]が + V-intransitive (ドアが開く). Transitive: [Agent]は/が + [Object]を + V-transitive (私がドアを開ける).",
    "explanationKo": "自動詞 vs 他動詞ペア — 행위자 없이 자연스럽게 일어나는 상태 변화를 나타내는 자동사(開く·消える·壊れる)와 주체가 대상에 작용하는 타동사(開ける·消す·壊す) 쌍을 체계적으로 구분합니다. 자동사: [대상]が + 자동사(ドアが開く). 타동사: [행위자]は/が + [목적어]を + 타동사(私がドアを開ける).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u01-g177-2",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G177",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "鍵がやっと見つかりました。すぐに次の予定を決めました。",
    "sourceEn": "The notebook I was looking for turned up under the desk. After that, I set tomorrow’s study plan myself.",
    "sourceKo": "찾고 있던 노트가 책상 아래에서 발견되었습니다. 그런 다음 내일 공부 계획을 스스로 정했습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using が + 自動詞 / を + 他動詞 (Demonstrate clean が+intransitive vs. を+transitive alignment.).",
    "instructionKo": "제시된 일본어 문장을 「が + 自動詞 / を + 他動詞」 구문을 살린 목표 표현으로 재구성하세요 (자동사 격틀: [대상]が + 자동사. 타동사 격틀: ([행위자]は) [목적어]を + 타동사. (단, 歩く·出る·渡る 등 이동 자동사의 경로/출발점 を는 예외.)).",
    "expectedAnswers": [
      "探していたノートが机の下で見つかりました。それから、明日の勉強計画を自分で決めました。",
      "探していたノートが机の下で見つかりました。それから、明日の勉強計画を自分で決めました",
      "会議の時間が決まりました。資料の準備を今日から始めます。"
    ],
    "requiredKeyComponents": [
      "が + 自動詞"
    ],
    "explanationEn": "が + 自動詞 / を + 他動詞 — Locks in the syntactic case-frame rule linking theme-marking が with intransitive verbs and direct-object を with transitive verbs—even when topics shift to は or も. Intransitive frame: [Theme]が + V-intrans. Transitive frame: ([Agent]は) [Object]を + V-trans. (Exception: motion-through/departure を with intransitive 歩く・出る・渡る.)",
    "explanationKo": "が + 自動詞 / を + 他動詞 — 자동사 문장의 대상 표지 が와 타동사 문장의 직접목적어 표지 を의 격틀 호응을 확립하며, は·も로 주제화되어도 자·타동사 선택이 흔들리지 않게 합니다. 자동사 격틀: [대상]が + 자동사. 타동사 격틀: ([행위자]は) [목적어]を + 타동사. (단, 歩く·出る·渡る 등 이동 자동사의 경로/출발점 を는 예외.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u02-g180-1",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G180",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "机の上に資料が並べてあります。",
    "sourceEn": "Handouts have already been placed at each seat, and the projector has been set up too.",
    "sourceKo": "벌써 자리마다 자료가 놓여 있고 프로젝터도 준비되어 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜てある (Use a transitive verb (置く, 並べる, 準備する, つける) + てあります with が/は.).",
    "instructionKo": "제시된 일본어 문장을 「〜てある」 구문을 살린 목표 표현으로 재구성하세요 ([대상]が(또는 は) + 타동사 て형 + ある / あります. (타동사의 목적격 を는 보통 が나 주제 は로 바뀝니다.)).",
    "expectedAnswers": [
      "もう席ごとに資料が置いてあって、プロジェクターも準備してあります。",
      "もう席ごとに資料が置いてあって、プロジェクターも準備してあります",
      "ホワイトボードに今日の予定が書いてあります。"
    ],
    "requiredKeyComponents": [
      "てあります"
    ],
    "explanationEn": "〜てある — Describes a present, observable state that exists because someone deliberately performed a transitive action earlier—often in preparation (\"has been done / is laid out / is written\"). [Object]が (or は) + Transitive Verb て-form + ある / あります. (The direct object marker を typically shifts to が or topic は.)",
    "explanationKo": "〜てある — 누군가가 의도적으로 행한 타동사 동작의 결과가 현재 눈에 보이는 상태로 남아 있음을 나타냅니다(\"~되어 있다 / ~해 놓여 있다\"). [대상]が(또는 は) + 타동사 て형 + ある / あります. (타동사의 목적격 を는 보통 が나 주제 は로 바뀝니다.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u02-g181-2",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G181",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "右の窓が割れています。左の窓は空気を入れ替えるために開けてあります。",
    "sourceEn": "The left window is cracked from the wind. The right window has been opened for ventilation.",
    "sourceKo": "왼쪽 창문은 바람에 금이 가 있습니다. 오른쪽 창문은 환기를 위해 열어 놓여 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 自動詞+ている vs 他動詞+てある (Contrast [Intransitive + ている] vs. [Transitive + てある].).",
    "instructionKo": "제시된 일본어 문장을 「自動詞+ている vs 他動詞+てある」 구문을 살린 목표 표현으로 재구성하세요 (중립 상태: [대상]が + 자동사-ている(電気がついている). 의도적 준비 상태: [대상]が + 타동사-てある(電気がつけてある).).",
    "expectedAnswers": [
      "左の窓は風でひびが入っています。右の窓は換気のために開けてあります。",
      "左の窓は風でひびが入っています。右の窓は換気のために開けてあります"
    ],
    "requiredKeyComponents": [
      "ります"
    ],
    "explanationEn": "自動詞+ている vs 他動詞+てある — Contrasts describing an observable state neutrally (自動詞 + ている: 窓が開いている \"the window is open\") against attributing that state to someone’s deliberate action (他動詞 + てある: 窓が開けてある \"someone has opened the window on purpose\"). Neutral state: [Theme]が + V-intrans-ている (電気がついている). Purposeful state: [Object]が + V-trans-てある (電気がつけてある).",
    "explanationKo": "自動詞+ている vs 他動詞+てある — 단순히 눈앞의 상태를 중립적으로 서술하는 자동사+ている(窓が開いている: 창문이 열려 있다)와 누군가의 의도적 준비 결과를 함축하는 타동사+てある(窓が開けてある: 누군가 일부러 열어 놓았다)를 대조합니다. 중립 상태: [대상]が + 자동사-ている(電気がついている). 의도적 준비 상태: [대상]が + 타동사-てある(電気がつけてある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u03-g184-1",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G184",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "途中で諦めかけましたが、最後までもう一度試してみました。",
    "sourceEn": "Just when I was about to give up because the tricky error wouldn’t go away, a solution suddenly came to mind.",
    "sourceKo": "어려운 오류가 해결되지 않아 포기하려던 찰나, 문득 해결책이 떠올랐습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜かける (Use [Verb masu-stem] + かけた (e.g., 諦めかけた).).",
    "instructionKo": "제시된 일본어 문장을 「〜かける」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + かける(1단 동사) / 〜かけの + 명사(食べかけのパン: 먹다 남은 빵, 読みかけの本: 읽다 만 책).).",
    "expectedAnswers": [
      "難しいエラーが直らずに諦めかけたとき、ふと解決策が浮かびました。",
      "難しいエラーが直らずに諦めかけたとき、ふと解決策が浮かびました",
      "机に書きかけのレポートを置いたまま寝てしまいました。"
    ],
    "requiredKeyComponents": [
      "かけた"
    ],
    "explanationEn": "〜かける — Attaches to a verb stem to show an action was started and left incomplete (\"half-done\"), or an uncontrollable event is on the very brink of happening (\"almost / about to\"). Verb masu-stem + かける (ichidan verb) / 〜かけの + Noun (食べかけのパン \"half-eaten bread\", 読みかけの本 \"half-read book\").",
    "explanationKo": "〜かける — 동사 어간에 붙어 ① 동작을 시작하다 멈춘 미완료 상태(\"~하다 말다 / 먹다 남긴\") 또는 ② 어떤 일이 일어나기 직전임(\"~할 뻔하다 / ~해 가다\")을 나타냅니다. 동사 ます어간 + かける(1단 동사) / 〜かけの + 명사(食べかけのパン: 먹다 남은 빵, 読みかけの本: 읽다 만 책).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u03-g185-2",
    "level": "B1.2",
    "unitId": "b12-u03",
    "targetId": "G185",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "苦しい場面もありましたが、最後まで42キロを走り切りました。今は本当に疲れ切っている。",
    "sourceEn": "There were tough moments, but I ran the full 42 kilometers to the very end. Right now I am utterly exhausted.",
    "sourceKo": "힘든 순간도 있었지만 끝까지 42km를 완주했습니다. 지금은 정말 완전히 지쳐 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜切る / 〜切れない (aspectual completion).",
    "instructionKo": "〜切る / 〜切れない (aspectual completion) 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "苦しい場面もありましたが、最後まで42キロを走り切りました。今は本当に疲れ切っています。",
      "苦しい場面もありましたが、最後まで42キロを走り切りました。今は本当に疲れ切っています",
      "分厚い専門書を一週間で読み切りました。",
      "机に並べ切れないほどたくさんの資料が届きました。"
    ],
    "requiredKeyComponents": [
      "切る"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "苦しい場面もありましたが、最後まで42キロを走り切りました。今は本当に疲れ切っている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜切る / 〜切れない (aspectual completion) — Attaches to a verb stem to express carrying an action through to 100% completion or exhaustion (〜切る), or being unable to finish, count, or endure the full extent (〜切れない). Verb masu-stem + 切る (godan: 切らない, 切った) / Potential negative: Verb masu-stem + 切れない (読み切れない, 数え切れない, 信じ切れない).",
    "explanationKo": "〜切る / 〜切れない (aspectual completion) — 동사 어간에 결합해 동작을 남김없이 끝까지 완수·소진함(〜切る: 완전히 ~하다) 또는 양·강도가 지나쳐 다 감당하지 못함(〜切れない: 다 ~할 수 없다)을 나타냅니다. 동사 ます어간 + 切る(5단: 切らない, 切った) / 가능 부정: 동사 ます어간 + 切れない(読み切れない, 数え切れない, 信じ切れない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u04-g188-1",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G188",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "長年地元で愛されているから、品ぞろえが豊富なわけですね。",
    "sourceEn": "Oh, it’s a shop that has continued for three generations! No wonder the book selection is this wonderful.",
    "sourceKo": "3대째 이어져 온 가게로군요. 그래서 책 구성이 이렇게 훌륭한 거였네요.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜わけだ (Connect the premise (だから / それで) to [Plain form / Na-adj+な] + わけです(ね).).",
    "instructionKo": "제시된 일본어 문장을 「〜わけだ」 구문을 살린 목표 표현으로 재구성하세요 (보통형 + わけだ / わけです (な형용사 + な + わけだ, 명사 + の/という + わけだ).).",
    "expectedAnswers": [
      "三代も続いているお店なんですね。それで本の品ぞろえがこんなに素晴らしいわけですね。",
      "三代も続いているお店なんですね。それで本の品ぞろえがこんなに素晴らしいわけですね"
    ],
    "requiredKeyComponents": [
      "わけです"
    ],
    "explanationEn": "〜わけだ — States a logical conclusion or sudden realization that follows naturally from given facts or premises (\"no wonder...\", \"in other words, that means...\"). Plain form + わけだ / わけです (Na-adj + な + わけだ; Noun + の/という + わけだ).",
    "explanationKo": "〜わけだ — 앞선 사실이나 전제로부터 당연하게 도출되는 논리적 귀결이나 납득을 나타냅니다(\"과연 ~할 만하네 / 즉 ~인 셈이다\"). 보통형 + わけだ / わけです (な형용사 + な + わけだ, 명사 + の/という + わけだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u04-g189-2",
    "level": "B1.2",
    "unitId": "b12-u04",
    "targetId": "G189",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "あなたのおかげで、最後まで諦めずに合格できました。",
    "sourceEn": "Thanks to you practicing mock exams with me every week, I was able to pass safely.",
    "sourceKo": "매주 함께 모의시험을 풀어 준 덕분에 무사히 합격할 수 있었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜おかげで (Use [Noun + の / Plain clause] + おかげで + positive result.).",
    "instructionKo": "제시된 일본어 문장을 「〜おかげで」 구문을 살린 목표 표현으로 재구성하세요 (보통형 + おかげで (な형용사 + な + おかげで, 명사 + の + おかげで). 서술 종결형: 〜おかげだ.).",
    "expectedAnswers": [
      "毎週一緒に模擬試験を解いてくれたおかげで、無事に合格することができました。",
      "毎週一緒に模擬試験を解いてくれたおかげで、無事に合格することができました",
      "分かりやすいノートを共有してくれたおかげで、高得点が取れました。"
    ],
    "requiredKeyComponents": [
      "おかげで"
    ],
    "explanationEn": "〜おかげで — Attributes a welcome, favorable outcome to a specific person, effort, or circumstance, carrying clear appreciation (\"thanks to...\"). Plain form + おかげで (Na-adj + な + おかげで; Noun + の + おかげで). Predicate form: 〜おかげだ.",
    "explanationKo": "〜おかげで — 바람직하고 긍정적인 결과의 원인을 사람·노력·조건에 돌리며 감사의 뜻을 담습니다(\"~덕분에\"). 보통형 + おかげで (な형용사 + な + おかげで, 명사 + の + おかげで). 서술 종결형: 〜おかげだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u05-g192-1",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G192",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "成人は一日に七時間ほど眠るのが健康に良いと言われている。",
    "sourceEn": "It is generally said that sleeping about seven hours a day is good for an adult’s health.",
    "sourceKo": "성인은 하루에 7시간 정도 자는 것이 건강에 좋다고 알려져 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜と言われている.",
    "instructionKo": "〜と言われている 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "成人は一日に七時間ほど眠るのが健康に良いと言われています。",
      "成人は一日に七時間ほど眠るのが健康に良いと言われています",
      "寝る前のスマートフォンは睡眠の質を下げると言われています。",
      "朝の光を浴びることは体内時計を整えるのに効果的だと言われています。"
    ],
    "requiredKeyComponents": [
      "と言われています"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "成人は一日に七時間ほど眠るのが健康に良いと言われている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜と言われている — Reports widely held knowledge, traditional beliefs, scientific consensus, or general public reputation (\"it is said that...\", \"is generally believed to be...\"). [Plain clause] + と言われている / と言われています. (Topic/Subject often marked with は: 緑茶は体にいいと言われている.)",
    "explanationKo": "〜と言われている — 사회 통념, 정설, 과학적 견해, 널리 알려진 평판 등 일반적 인식을 객관적으로 전달합니다(\"~라고 일컬어진다 / ~라고 알려져 있다\"). [보통형 절] + と言われている / と言われています. (주어는 대개 は로 제시: 緑茶は体にいいと言われている.)",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u05-g193-2",
    "level": "B1.2",
    "unitId": "b12-u05",
    "targetId": "G193",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "会場側によると、追加のマイクは朝九時までに用意してもらえるとのことです。",
    "sourceEn": "The venue coordinator just replied that the extra microphones will be ready by 9:00 AM.",
    "sourceKo": "방금 행사장 담당자에게서 회신이 왔는데, 추가 마이크는 오전 9시까지 준비할 수 있다고 합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜とのことだ (Cite the venue staff and close with [Plain clause] + とのことです / とのことでした.).",
    "instructionKo": "제시된 일본어 문장을 「〜とのことだ」 구문을 살린 목표 표현으로 재구성하세요 (보통형 + とのことだ / とのことです (な형·명사는 보통 だ + とのことだ, 간결한 업무 전언에서는 명사 + とのことだ도 사용).).",
    "expectedAnswers": [
      "先ほど会場の担当者から返信があり、追加のマイクは午前九時までに準備できるとのことでした。",
      "先ほど会場の担当者から返信があり、追加のマイクは午前九時までに準備できるとのことでした"
    ],
    "requiredKeyComponents": [
      "とのことでした"
    ],
    "explanationEn": "〜とのことだ — Formally relays a spoken message, email, phone call, or official notice from a specific person or organization (\"according to X, ...\", \"we have been informed that...\"). Plain form + とのことだ / とのことです (Na-adj/Noun + だ + とのことだ, or Noun + とのことだ in concise business notes).",
    "explanationKo": "〜とのことだ — 특정 인물이나 기관으로부터 받은 전화·메일·공식 통보 내용을 격식 있고 정확하게 전달합니다(\"~라는 말씀입니다 / ~라고 합니다\"). 보통형 + とのことだ / とのことです (な형·명사는 보통 だ + とのことだ, 간결한 업무 전언에서는 명사 + とのことだ도 사용).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u06-g196-1",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G196",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "せっかく楽しみにしていた休日なのに、強い雨が降ってしまいました。",
    "sourceEn": "Even though I spent two whole hours preparing my camera, it started raining the moment I stepped outside.",
    "sourceKo": "두 시간이나 들여 카메라 준비를 했는데도 집을 나서자마자 비가 내리기 시작했습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜のに (even though) (Use [Plain clause / Noun+な] + のに + unexpected factual outcome (no commands/volition).).",
    "instructionKo": "제시된 일본어 문장을 「〜のに (even though)」 구문을 살린 목표 표현으로 재구성하세요 (보통형 + のに (な형용사 + な + のに, 명사 + な + のに). 주의: 명사 뒤에도 ののに가 아니라 なのに입니다!).",
    "expectedAnswers": [
      "二時間もかけてカメラの準備をしたのに、家を出た途端に雨が降り出しました。",
      "二時間もかけてカメラの準備をしたのに、家を出た途端に雨が降り出しました"
    ],
    "requiredKeyComponents": [
      "たのに"
    ],
    "explanationEn": "〜のに (even though) — Connects an established fact in the first clause with an unexpected, contrary, or disappointing outcome in the second clause (\"even though X, Y happened!\"). Plain form + のに (Na-adj + な + のに; Noun + な + のに). Note: Noun takes なのに (NOT ののに)!",
    "explanationKo": "〜のに (even though) — 앞절의 기정사실에서 당연히 기대되는 바와 어긋나는 의외·불만·아쉬움의 결과를 연결합니다(\"~인데도 / ~했는데도\"). 보통형 + のに (な형용사 + な + のに, 명사 + な + のに). 주의: 명사 뒤에도 ののに가 아니라 なのに입니다!",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u06-g197-2",
    "level": "B1.2",
    "unitId": "b12-u06",
    "targetId": "G197",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "お足元の悪い中、またお忙しいにもかかわらずご来場いただきありがとうございます。",
    "sourceEn": "Thank you very much for having so many of you attend today despite the inclement weather.",
    "sourceKo": "오늘 악천후에도 불구하고 많은 분들께서 참석해 주셔서 진심으로 감사드립니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜にもかかわらず (Use 悪天候 / 雨 / お忙しい + にもかかわらず (no の/な).).",
    "instructionKo": "제시된 일본어 문장을 「〜にもかかわらず」 구문을 살린 목표 표현으로 재구성하세요 (동사 보통형 / い형 + にもかかわらず / な형용사 어간·명사 + (である)にもかかわらず (な·の 불필요!).).",
    "expectedAnswers": [
      "本日は悪天候にもかかわらず、多くの方々にご参加いただき誠にありがとうございます。",
      "本日は悪天候にもかかわらず、多くの方々にご参加いただき誠にありがとうございます"
    ],
    "requiredKeyComponents": [
      "にもかかわらず"
    ],
    "explanationEn": "〜にもかかわらず — Expresses formal, objective concession (\"despite / in spite of X, Y occurs\") without the personal whining or informal tone of 〜のに—and DOES allow deliberate actions in the main clause. Verb plain / I-adj + にもかかわらず; Na-adj stem / Noun + (である)にもかかわらず (no な or の!).",
    "explanationKo": "〜にもかかわらず — 격식 있고 객관적인 역접(\"~임에도 불구하고\")을 나타내며, 〜のに와 달리 개인적 푸념 없이 주절에 의지적 행동·정책 결정을 서술할 수 있습니다. 동사 보통형 / い형 + にもかかわらず / な형용사 어간·명사 + (である)にもかかわらず (な·の 불필요!).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u07-g200-1",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G200",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "公園で子どもたちが楽しそうに遊ぶのを見ていました。私の休日の楽しみは、静かなカフェで本を読むことだ。",
    "sourceEn": "I watched the children playing happily in the park. My weekend pleasure is reading a book at a quiet café.",
    "sourceKo": "공원에서 아이들이 즐거워하며 노는 모습을 보고 있었습니다. 저의 휴일 낙은 조용한 카페에서 책을 읽는 것입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving の vs こと.",
    "instructionKo": "の vs こと 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "公園で子どもたちが楽しそうに遊ぶのを見ていました。私の休日の楽しみは、静かなカフェで本を読むことです。",
      "公園で子どもたちが楽しそうに遊ぶのを見ていました。私の休日の楽しみは、静かなカフェで本を読むことです",
      "鳥が鳴くのを聞きながら歩きました。私の趣味は料理を作ることです。"
    ],
    "requiredKeyComponents": [
      "とです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "公園で子どもたちが楽しそうに遊ぶのを見ていました。私の休日の楽しみは、静かなカフェで本を読むことだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "の vs こと — Distinguishes the two core Japanese clause nominalizers の (perceptual, immediate, personal experience) and こと (abstract propositions, definitions, official rules, and fixed predicate patterns). Plain clause + の / こと + particle (が/を/は/だ). Mandatory の: 見る・聞く・感じる・手伝う・待つ・止める. Mandatory こと: 〜ことができる / 〜ことがある / 〜ことにする / 夢は〜ことだ / 伝える・決める.",
    "explanationKo": "の vs こと — 두 핵심 명사화 표지 の(직접 지각·구체적 체험·현장감)와 こと(추상 명제·정의·규칙·관용 구문)의 용법 차이를 체계적으로 구별합니다. 보통형 절 + の / こと + 조사. の 필수: 見る·聞く·感じる·手伝う·待つ·止める. こと 필수: ことができる/ことがある/ことにする/서술어「〜ことだ」/伝える·決める.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u07-g201-2",
    "level": "B1.2",
    "unitId": "b12-u07",
    "targetId": "G201",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "つまり、締め切り前であればオンライン提出だけでも大丈夫ということですか。",
    "sourceEn": "In other words, as long as we submit by five on Friday, submitting by PDF is fine too, right?",
    "sourceKo": "즉, 금요일 5시까지 제출하면 PDF 제출도 괜찮다는 말씀이신가요?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ということだ (Open with つまり and close with [Plain clause] + ということでしょうか / ということですか.).",
    "instructionKo": "제시된 일본어 문장을 「〜ということだ」 구문을 살린 목표 표현으로 재구성하세요 (보통형 절(な형·명사 뒤 だ 유지) + ということだ / ということです (구어 축약: 〜ってことだ).).",
    "expectedAnswers": [
      "つまり、金曜日の五時までに出せば、PDFでの提出でも構わないということでしょうか。",
      "つまり、金曜日の五時までに出せば、PDFでの提出でも構わないということでしょうか"
    ],
    "requiredKeyComponents": [
      "ということだ"
    ],
    "explanationEn": "〜ということだ — Serves two essential discourse functions: (1) paraphrasing or drawing out the logical implication of a statement (\"in other words, it means that...\"), and (2) formally reporting information (\"it is reported that...\"). Plain clause (including だ after Na-adj & Noun) + ということだ / ということです (conversational contraction: 〜ってことだ).",
    "explanationKo": "〜ということだ — ① 앞선 말의 요지를 재진술·해석(\"즉 ~라는 뜻이다\")하거나 ② 외부에서 들은 소식·결정을 격식 있게 전달(\"~라고 한다\")합니다. 보통형 절(な형·명사 뒤 だ 유지) + ということだ / ということです (구어 축약: 〜ってことだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u08-g204-1",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G204",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "試験前は机に向かい続けるので、睡眠が不足しがちですが、休むことも大切だ。",
    "sourceEn": "Before exams you stay at your desk nonstop, so sleep tends to fall short, yet resting is important too.",
    "sourceKo": "시험 전에는 책상에 계속 앉아 있어 수면이 부족해지기 쉽지만, 쉬는 것도 중요합니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜がちだ.",
    "instructionKo": "〜がちだ 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "試験前は机に向かい続けるので、睡眠が不足しがちですが、休むことも大切です。",
      "試験前は机に向かい続けるので、睡眠が不足しがちですが、休むことも大切です",
      "忙しい時期は食事のバランスが偏りがちなので気をつけましょう。"
    ],
    "requiredKeyComponents": [
      "がちです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "試験前は机に向かい続けるので、睡眠が不足しがちですが、休むことも大切だ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜がちだ — Expresses a recurring tendency or frequent state—almost always undesirable, unhealthy, or cautionary (\"prone to catch colds\", \"apt to forget\", \"often cloudy\"). Verb masu-stem + がちだ / Noun + がちだ. Conjugates as a Na-adjective (がちな + Noun, がちに + Verb, がちになる).",
    "explanationKo": "〜がちだ — 어떤 바람직하지 않은 일이나 상태가 자주 반복되는 경향을 나타냅니다(\"~하기 쉽다 / ~하는 경향이 있다\"). 동사 ます어간 + がちだ / 명사 + がちだ. 전체가 な형용사처럼 활용합니다(がちな+명사, がちに+동사, がちになる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u08-g205-2",
    "level": "B1.2",
    "unitId": "b12-u08",
    "targetId": "G205",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "昔ながらの商店街でも、電子決済の利用が広がりつつあります。",
    "sourceEn": "In recent years, cashless payment has been steadily spreading even among small local shops.",
    "sourceKo": "최근 지방의 작은 상점에서도 현금 없는 결제가 점차 보급되고 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜つつある (Use a gradual change verb (広がる, 普及する, 増える, 変わる) masu-stem + つつあります.).",
    "instructionKo": "제시된 일본어 문장을 「〜つつある」 구문을 살린 목표 표현으로 재구성하세요 (변화 동사 ます어간 + つつある / つつあります (예: 変わりつつある, 回復しつつある, 減りつつある, 広がりつつある).).",
    "expectedAnswers": [
      "近年、地方の小さな商店でもキャッシュレス決済が徐々に普及しつつあります。",
      "近年、地方の小さな商店でもキャッシュレス決済が徐々に普及しつつあります"
    ],
    "requiredKeyComponents": [
      "つつあります"
    ],
    "explanationEn": "〜つつある — Describes a noticeable, steady process of change or transition that is currently underway (\"is gradually changing / is in the process of becoming...\"). Change-of-state Verb masu-stem + つつある / つつあります (e.g., 変わりつつある, 回復しつつある, 減りつつある, 広がりつつある).",
    "explanationKo": "〜つつある — 어떤 변화나 추세가 현재 서서히, 꾸준히 진행되고 있음을 격식 있게 나타냅니다(\"점차 ~해 가고 있다 / ~하는 중이다\"). 변화 동사 ます어간 + つつある / つつあります (예: 変わりつつある, 回復しつつある, 減りつつある, 広がりつつある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u09-g208-1",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G208",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "家でゴロゴロしてばかりいないで出かけよう。先月オープンしたばかりのカフェがあるよ。",
    "sourceEn": "Don’t spend all your time looking at your phone indoors—let’s walk outside once in a while. I’ll wear the sneakers I just bought last week too.",
    "sourceKo": "방에서 스마트폰만 보지 말고 가끔은 밖을 걸어요. 저도 지난주에 막 산 운동화를 신고 갈게요.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ばかり (Use both [V-てばかりいる] and [V-たばかりのN / V-たばかりだ].).",
    "instructionKo": "제시된 일본어 문장을 「〜ばかり」 구문을 살린 목표 표현으로 재구성하세요 (① 명사 + ばかり(が/を 대체, に/で 뒤 결합) ② 동사 て형 + ばかりいる ③ 동사 た형 + ばかりだ(명사 수식: 買ったばかりの靴).).",
    "expectedAnswers": [
      "部屋でスマホを見てばかりいないで、たまには外を歩きましょう。私も先週買ったばかりのスニーカーを履いて行きます。",
      "部屋でスマホを見てばかりいないで、たまには外を歩きましょう。私も先週買ったばかりのスニーカーを履いて行きます"
    ],
    "requiredKeyComponents": [
      "ばかり"
    ],
    "explanationEn": "〜ばかり — Covers three high-frequency uses of ばかり: (1) Noun + ばかり (\"nothing but N\"), (2) V-て + ばかりいる (\"doing nothing but V, often critically\"), and (3) V-た + ばかり (\"have just V-ed recently\"). (1) Noun + ばかり (replaces が/を; follows に/で). (2) V-て + ばかりいる. (3) V-た + ばかりだ (modifies nouns via の: 買ったばかりの靴).",
    "explanationKo": "〜ばかり — ばかり의 세 가지 핵심 용법인 ① 명사+ばかり(\"~만 잔뜩\"), ② V-てばかりいる(\"맨날 ~만 하고 있다\"), ③ V-たばかり(\"막 ~한 참이다\")를 체계적으로 운용합니다. ① 명사 + ばかり(が/を 대체, に/で 뒤 결합) ② 동사 て형 + ばかりいる ③ 동사 た형 + ばかりだ(명사 수식: 買ったばかりの靴).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u09-g209-2",
    "level": "B1.2",
    "unitId": "b12-u09",
    "targetId": "G209",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "締め切りまであと二日しかありません。今はできることだけ集中してやりましょう。",
    "sourceEn": "There are only three seats left in the venue. In the first five minutes, I will just briefly explain today’s flow.",
    "sourceKo": "행사장 좌석은 앞으로 세 자리밖에 남아 있지 않습니다. 처음 5분 동안 오늘 진행 순서만 간단히 설명하겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜だけ vs 〜しか〜ない (Pair しか with a negative predicate and だけ with an affirmative predicate.).",
    "instructionKo": "제시된 일본어 문장을 「〜だけ vs 〜しか〜ない」 구문을 살린 목표 표현으로 재구성하세요 (だけ: 명사·수량·보통형 + だけ(긍정·부정 자유). しか〜ない: 명사·수량·동사사전형 + しか + 부정 서술어(が/を 대체, に/で/から 뒤 결합).).",
    "expectedAnswers": [
      "会場の席はあと三つしか残っていません。最初の五分で、今日の流れだけ簡単に説明します。",
      "会場の席はあと三つしか残っていません。最初の五分で、今日の流れだけ簡単に説明します"
    ],
    "requiredKeyComponents": [
      "だけ"
    ],
    "explanationEn": "〜だけ vs 〜しか〜ない — Contrasts objective, neutral restriction (〜だけ: can take affirmative or negative predicates and feel sufficient or neutral) against emphatic, insufficient restriction (〜しか〜ない: MUST pair with a negative verb and stresses \"merely / not enough\"). だけ: Noun/Number/Plain clause + だけ (+ affirmative or negative). しか〜ない: Noun/Number/V-dict + しか + Negative predicate (しか replaces が/を; follows に/で/から).",
    "explanationKo": "〜だけ vs 〜しか〜ない — 중립적 한정인 〜だけ(긍정·부정 모두 가능, 충분함 표현 가능)와 부족함·아쉬움을 강조하는 〜しか〜ない(반드시 부정 서술어와 호응, \"~밖에 ~않다\")의 구조와 어감을 대조합니다. だけ: 명사·수량·보통형 + だけ(긍정·부정 자유). しか〜ない: 명사·수량·동사사전형 + しか + 부정 서술어(が/を 대체, に/で/から 뒤 결합).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u10-g212-1",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G212",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "この寮では、夜十時以降は廊下で大きな声を出さないことになっている。",
    "sourceEn": "In this dorm, the rule is not to speak loudly in the hallway after 10:00 PM.",
    "sourceKo": "이 기숙사에서는 밤 10시 이후에는 복도에서 큰 소리를 내지 않기로 되어 있습니다.",
    "instructionEn": "Convert this plain progressive/resultative sentence into polite style (〜ています) preserving 〜ことになっている.",
    "instructionKo": "〜ことになっている 구조를 유지하며 보통체(〜ている) 문장을 정중체(〜ています)로 바꾸세요.",
    "expectedAnswers": [
      "この寮では、夜十時以降は廊下で大きな声を出さないことになっています。",
      "この寮では、夜十時以降は廊下で大きな声を出さないことになっています",
      "この寮では、燃えるゴミは火曜日と金曜日の朝に出すことになっています。"
    ],
    "requiredKeyComponents": [
      "ことになっています"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "この寮では、夜十時以降は廊下で大きな声を出さないことになっている。",
        "reason": "Use polite 〜ています rather than plain 〜ている.",
        "reasonKo": "보통체 〜ている가 아니라 정중체 〜ています를 사용하세요.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ことになっている — States an established institutional rule, workplace policy, social custom, or pre-arranged schedule (\"the rule is that...\", \"it is scheduled/supposed to...\"). Verb dictionary form / Verb ない-form + ことになっている / ことになっています.",
    "explanationKo": "〜ことになっている — 학교·회사·사회에서 이미 정해져 시행 중인 규정·관습이나 확정된 일정(\"~하기로 되어 있다 / ~하는 규정이다\")을 객관적으로 설명합니다. 동사 사전형 / 동사 ない형 + ことになっている / ことになっています.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u10-g213-2",
    "level": "B1.2",
    "unitId": "b12-u10",
    "targetId": "G213",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "上司に、下書きは外部へ共有しないように注意されました。",
    "sourceEn": "I was told by the manager to send the revised budget spreadsheet by noon.",
    "sourceKo": "부장님께 정오까지 수정판 예산표를 보내라는 지시를 받았습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ように言われる (Use [V-dict or V-ない] + ように + 言われました / 注意されました.).",
    "instructionKo": "제시된 일본어 문장을 「〜ように言われる」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형 / 동사 ない형 + ように + 言われる / 言う / 頼む / 注意する / 伝える.).",
    "expectedAnswers": [
      "部長から正午までに修正版の予算表を送るように言われました。",
      "部長から正午までに修正版の予算表を送るように言われました",
      "先輩に、午前中までに資料を送るように頼まれました。"
    ],
    "requiredKeyComponents": [
      "ように言われ"
    ],
    "explanationEn": "〜ように言われる — Reports an instruction, warning, advice, or request that someone gave (\"was told to do X / was advised not to do Y\") by pairing 〜ように with speech verbs like 言う, 注意する, 頼む, or 伝える. Verb dictionary form / Verb ない-form + ように + 言われる / 言う / 頼む / 注意する / 伝える.",
    "explanationKo": "〜ように言われる — 누군가에게 지시·부탁·주의·조언을 받았음(또는 전했음)을 간접 화법으로 전달합니다(\"~하라고 듣다 / ~하지 않도록 주의받다\"). 동사 사전형 / 동사 ない형 + ように + 言われる / 言う / 頼む / 注意する / 伝える.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u11-g216-1",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G216",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "初めて見る人には情報が多すぎるのではないかと思います。",
    "sourceEn": "Since there is a bit too much text on the poster, wouldn’t it be better to make it simpler centered on photos?",
    "sourceKo": "포스터 글씨가 조금 많아서 사진을 중심으로 좀 더 단순하게 만드는 편이 좋지 않을까요?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜のではないか (Use [Plain form / Na-adj+な] + のではないでしょうか / のではないかと思います.).",
    "instructionKo": "제시된 일본어 문장을 「〜のではないか」 구문을 살린 목표 표현으로 재구성하세요 (보통형(な형·명사+な) + のではないか / のではないでしょうか (구어: 〜んじゃないか / んじゃないでしょうか, 격식: 〜のではないだろうか).).",
    "expectedAnswers": [
      "ポスターの文字が少し多いので、写真を中心にもっとシンプルにしたほうがいいのではないでしょうか。",
      "ポスターの文字が少し多いので、写真を中心にもっとシンプルにしたほうがいいのではないでしょうか"
    ],
    "requiredKeyComponents": [
      "のではないでしょうか"
    ],
    "explanationEn": "〜のではないか — Presents the speaker’s opinion, hypothesis, or gentle suggestion in the form of a soft rhetorical question (\"isn’t it that...\", \"might it not be better to...\"), avoiding blunt dogmatism. Plain form (Na-adj/Noun + な) + のではないか / のではないでしょうか (conversational: 〜んじゃないか / んじゃないでしょうか; formal: 〜のではないだろうか).",
    "explanationKo": "〜のではないか — 화자의 의견·추측·제안을 단정 짓지 않고 부드러운 반문 형식으로 제시하여 설득력과 배려를 높입니다(\"~아닌가 / ~하지 않을까 싶다\"). 보통형(な형·명사+な) + のではないか / のではないでしょうか (구어: 〜んじゃないか / んじゃないでしょうか, 격식: 〜のではないだろうか).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u11-g217-2",
    "level": "B1.2",
    "unitId": "b12-u11",
    "targetId": "G217",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "ガーデニングをしているといっても、ベランダでハーブを三鉢育てているだけなんだ。",
    "sourceEn": "Even though I say I’m gardening, I’m really just growing three pots of herbs on the balcony.",
    "sourceKo": "가드닝을 한다고는 해도 베란다에서 허브 화분 세 개를 키우는 것뿐이에요.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜といっても.",
    "instructionKo": "〜といっても 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "ガーデニングをしているといっても、ベランダでハーブを三鉢育てているだけなんです。",
      "ガーデニングをしているといっても、ベランダでハーブを三鉢育てているだけなんです",
      "庭があるといっても、小さなプランターが並んでいるだけです。"
    ],
    "requiredKeyComponents": [
      "といっても"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "ガーデニングをしているといっても、ベランダでハーブを三鉢育てているだけなんだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜といっても — Acknowledges a label or claim just made, then immediately scales back or clarifies what it really amounts to so the listener does not overestimate (\"although I say X, it’s actually only...\"). Plain form (Na-adj/Noun + だ optional) + といっても (formal: 〜とは言っても / 〜と言っても過言ではない is a separate emphatic idiom).",
    "explanationKo": "〜といっても — 앞에서 꺼낸 말이나 표현을 일단 언급하되, 상대가 과대평가하지 않도록 실제 수준·내용을 바로 축소·보충 설명합니다(\"~라고 해도 실제로는…\"). 보통형(な형·명사 뒤 だ 생략 가능) + といっても.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u12-g221-1",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G221",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "今回のアンケートでは、新サービスの使いやすさについて調査しました。お客様からの質問に対しては、二十四時間以内に返信する方針だ。",
    "sourceEn": "In this survey, we investigated the ease of use of the new service. In response to inquiries from customers, our policy is to reply within twenty-four hours.",
    "sourceKo": "이번 설문에서는 새 서비스의 사용 편의성에 대해 조사했습니다. 고객의 질문에 대해서는 24시간 이내에 회신하는 방침입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜について / 〜に対して.",
    "instructionKo": "〜について / 〜に対して 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "今回のアンケートでは、新サービスの使いやすさについて調査しました。お客様からの質問に対しては、二十四時間以内に返信する方針です。",
      "今回のアンケートでは、新サービスの使いやすさについて調査しました。お客様からの質問に対しては、二十四時間以内に返信する方針です",
      "京都の伝統文化について発表します。参加者からの意見に対して丁寧に答えたいです。"
    ],
    "requiredKeyComponents": [
      "について"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "今回のアンケートでは、新サービスの使いやすさについて調査しました。お客様からの質問に対しては、二十四時間以内に返信する方針だ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜について / 〜に対して — Distinguishes 〜について (topic of thought, speech, or research: \"about / concerning\") from 〜に対して (directed attitude/action toward a target \"toward / in response to\", or sharp contrast \"in contrast to / whereas\"). について: Noun + について(は／も／のN). に対して: (1) Noun + に対して(は／のN) (\"toward/for\"); (2) Plain clause (Na+な / N+なの) + のに対して (\"whereas / in contrast to\").",
    "explanationKo": "〜について / 〜に対して — 사고·발화·조사의 주제를 나타내는 〜について(\"~에 대하여\")와 대상에 대한 태도·대응 또는 대조를 나타내는 〜に対して(\"~에 대하여/향하여 / ~인 데 반해\")를 정확히 구분합니다. について: 명사 + について(は/も/のN). に対して: ① 명사 + に対して(태도·대응 대상) ② 보통형 절 + のに対して(대조: \"~인 데 반해\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b12-u12-g222-2",
    "level": "B1.2",
    "unitId": "b12-u12",
    "targetId": "G222",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "私にとって日本語を学ぶことは、新しい視点で世界を知る大切なきっかけだ。",
    "sourceEn": "For me, learning Japanese is an important gateway to seeing the world from a new perspective.",
    "sourceKo": "저에게 있어 일본어를 배우는 것은 새로운 시각으로 세상을 알아 가는 소중한 계기입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜にとって.",
    "instructionKo": "〜にとって 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "私にとって日本語を学ぶことは、新しい視点で世界を知る大切なきっかけです。",
      "私にとって日本語を学ぶことは、新しい視点で世界を知る大切なきっかけです",
      "私にとって、毎朝の音読は欠かせない習慣になっています。"
    ],
    "requiredKeyComponents": [
      "にとって"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "私にとって日本語を学ぶことは、新しい視点で世界を知る大切なきっかけだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜にとって — Marks the person, group, or entity from whose standpoint a value judgment or significance holds (\"for me, this is indispensable\", \"from a student’s perspective, it is expensive\"). Noun (person, group, organization, or entity) + にとって(は／も) + evaluative predicate (大切だ, 必要だ, 難しい, 負担だ, 幸運だ). Noun modifier: 〜にとっての + Noun.",
    "explanationKo": "〜にとって — 어떤 가치 판단이나 중요성이 성립하는 기준 입장·당사자를 나타냅니다(\"~에게 있어서 / ~의 입장에서 보면\"). 명사(사람·집단·조직 등) + にとって(は/も) + 평가 서술어(大切だ, 必要だ, 難しい, 負担だ, 幸運だ 등). 명사 수식: 〜にとっての + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u01-g226-1",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G226",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "教育現場へのAI導入に全面的に反対というわけではないが、最終的な評価には教員の確認が不可欠です。",
    "sourceEn": "It is not that I am wholly opposed to introducing AI into education, yet teacher verification remains indispensable for final evaluation.",
    "sourceKo": "교육 현장의 AI 도입에 전면 반대한다는 뜻은 아니지만, 최종 평가에는 교원의 확인이 필수적이다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜わけではない).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜わけではない).",
    "expectedAnswers": [
      "教育現場へのAI導入に全面的に反対というわけではないが、最終的な評価には教員の確認が不可欠である。",
      "教育現場へのAI導入に全面的に反対というわけではないが、最終的な評価には教員の確認が不可欠である",
      "AIの活用自体を否定するわけではないが、最終判断は人間が行うべきだ。"
    ],
    "requiredKeyComponents": [
      "というわけではない"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "教育現場へのAI導入に全面的に反対というわけではないが、最終的な評価には教員の確認が不可欠です。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜わけではない — Deploys 〜わけではない at B2 discourse level to dismantle oversimplified either/or claims, combine with 一概に or 全面的に for precision, and pivot cleanly into a nuanced counter-argument. [Adverb: 一概に / 全面的に / 必ずしも] + Plain (Na+な / N+という) + わけではない(が、… / ものの、…).",
    "explanationKo": "〜わけではない — B2 담화 층위에서 이분법적 단정을 해체하고, 一概に·全面的に 같은 부사와 호응시켜 정교한 부분 부정과 후속 논지로 전환합니다(\"~라는 뜻은 아니다\"). [부사: 一概に / 全面的に / 必ずしも] + 보통형(な형+な / 명사+という) + わけではない(が、… / ものの、…).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u01-g227-2",
    "level": "B2.1",
    "unitId": "b21-u01",
    "targetId": "G227",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "会議が多いからといって、情報共有がうまくいくとは限りません。",
    "sourceEn": "Just because we increase the number of meetings does not necessarily mean team coordination will improve.",
    "sourceKo": "회의 횟수를 늘렸다고 해서 반드시 팀 협업이 좋아진다고는 할 수 없습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜とは限らない (Use [Plain clause] + からといって、必ずしも + [Plain clause] + とは限りません.).",
    "instructionKo": "제시된 일본어 문장을 「〜とは限らない」 구문을 살린 목표 표현으로 재구성하세요 ([〜からといって / 必ずしも] + 보통형 절(な형·명사 だ 선택) + とは限らない / とは限らないだろう.).",
    "expectedAnswers": [
      "会議の回数を増やしたからといって、必ずしもチームの連携が良くなるとは限りません。",
      "会議の回数を増やしたからといって、必ずしもチームの連携が良くなるとは限りません"
    ],
    "requiredKeyComponents": [
      "からといって"
    ],
    "explanationEn": "〜とは限らない — Challenges sweeping causal assumptions and universal rules in formal discourse (\"just because X holds does not necessarily mean Y follows\"), often paired with 〜からといって or 〜ば〜とは限らない. [〜からといって / 〜からには / 必ずしも] + Plain clause (Na/N + だ optional) + とは限らない / とは限らないだろう.",
    "explanationKo": "〜とは限らない — 격식 논설에서 성급한 인과 단정이나 보편 명제에 예외 가능성을 제기합니다(\"~라고 해서 반드시 ~한 것은 아니다\"). [〜からといって / 必ずしも] + 보통형 절(な형·명사 だ 선택) + とは限らない / とは限らないだろう.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u02-g230-1",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G230",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "監査結果を受け、計画の修正を認めざるを得なかった。",
    "sourceEn": "Because flaws were pointed out in the external audit, the committee had no choice but to revise the original plan.",
    "sourceKo": "외부 감사에서 미비점이 지적되었기 때문에 위원회는 당초 계획을 재검토하지 않을 수 없게 되었다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ざるを得ない (Use a godan/ichidan/suru verb correctly with ざるを得ない (e.g., 認めざるを得ない / 見直さざるを得ない / 修正せざるを得ない).).",
    "instructionKo": "제시된 일본어 문장을 「〜ざるを得ない」 구문을 살린 목표 표현으로 재구성하세요 (동사 ない어간 + ざるを得ない / ざるを得なかった / ざるを得なくなっている (する→せざるを得ない, 来る→こざるを得ない).).",
    "expectedAnswers": [
      "外部監査で不備が指摘されたため、委員会は当初の計画を見直さざるを得なくなった。",
      "外部監査で不備が指摘されたため、委員会は当初の計画を見直さざるを得なくなった"
    ],
    "requiredKeyComponents": [
      "ざるを得なく"
    ],
    "explanationEn": "〜ざるを得ない — Applies 〜ざるを得ない fluently across formal reports, journalism, and policy writing to justify an unavoidable, reluctant measure driven by objective constraints. Verb ない-stem + ざるを得ない / ざるを得なかった / ざるを得なくなっている (する → せざるを得ない; 来る → こざるを得ない).",
    "explanationKo": "〜ざるを得ない — 객관적 제약이나 불가피한 상황 때문에 원치 않는 조치를 취할 수밖에 없음을 격식 있는 보도·보고·논설 문체로 논증합니다(\"~하지 않을 수 없다\"). 동사 ない어간 + ざるを得ない / ざるを得なかった / ざるを得なくなっている (する→せざるを得ない, 来る→こざるを得ない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u02-g231-2",
    "level": "B2.1",
    "unitId": "b21-u02",
    "targetId": "G231",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "お客様の安全に関わる問題なので、そのまま進めるわけにはいきません。",
    "sourceEn": "As the person in charge, I cannot overlook a safety concern, so we will postpone the launch for now.",
    "sourceKo": "책임자로서 안전상의 우려를 눈감고 넘어갈 수는 없으므로 출시를 일단 연기하겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜わけにはいかない (Use [Volitional V-dict or V-ない] + わけにはいかない / いきません.).",
    "instructionKo": "제시된 일본어 문장을 「〜わけにはいかない」 구문을 살린 목표 표현으로 재구성하세요 (의지동사 사전형 + わけにはいかない(원칙상 불가) / 동사 ない형 + わけにはいかない(도리상 필수).).",
    "expectedAnswers": [
      "責任者として安全面の不安を見過ごすわけにはいきませんので、発売を一度延期します。",
      "責任者として安全面の不安を見過ごすわけにはいきませんので、発売を一度延期します"
    ],
    "requiredKeyComponents": [
      "わけにはいきません"
    ],
    "explanationEn": "〜わけにはいかない — Applies 〜わけにはいかない in professional, ethical, and public-responsibility scenarios (\"cannot morally/socially permit oneself to V\", and V-ない + わけにはいかない \"duty compels one to V\"). Volitional V-dict + わけにはいかない (refusal on principle) / V-ない + わけにはいかない (moral/social compulsion).",
    "explanationKo": "〜わけにはいかない — 직업 윤리, 사회적 책임, 신뢰 관계의 관점에서 \"입장상 도저히 ~할 수는 없다\" 및 \"도리상 ~하지 않을 수 없다(V-ないわけにはいかない)\"를 설득력 있게 표현합니다. 의지동사 사전형 + わけにはいかない(원칙상 불가) / 동사 ない형 + わけにはいかない(도리상 필수).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u03-g234-1",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G234",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "不審なリンクを開くと、社内データが外部に流出するおそれがありますのでご注意お願いします。",
    "sourceEn": "If you open suspicious links, there is a risk that internal company data may leak externally, so please be careful.",
    "sourceKo": "수상한 링크를 열면 사내 데이터가 외부로 유출될 우려가 있으므로 주의해 주십시오.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (〜おそれがある).",
    "instructionKo": "이 문장을 〜おそれがある에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "不審なリンクを開くと、社内データが外部に流出するおそれがありますのでご注意ください。",
      "不審なリンクを開くと、社内データが外部に流出するおそれがありますのでご注意ください",
      "パスワードを使い回すと、不正アクセスのおそれがあります。"
    ],
    "requiredKeyComponents": [
      "おそれがあります"
    ],
    "explanationEn": "〜おそれがある — Formally warns of a serious, undesirable future possibility or hazard (\"there is a risk of...\", \"there is danger that...\"), widely used in weather alerts, medical notices, and journalism. Verb dictionary form + おそれがある / おそれがあります; Noun + の + おそれがある (e.g., 崩れるおそれがある, 洪水の恐れがある).",
    "explanationKo": "〜おそれがある — 재해·사고·악영향 등 바람직하지 않은 사태가 발생할 위험이나 우려를 객관적이고 격식 있게 경고합니다(\"~할 우려가 있다\"). 동사 사전형 + おそれがある / おそれがあります / 명사 + の + おそれがある (예: 崩れるおそれがある, 洪水のおそれがある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u03-g235-2",
    "level": "B2.1",
    "unitId": "b21-u03",
    "targetId": "G235",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "確認を省くと、お客様の信頼を失いかねません。",
    "sourceEn": "If we release while skipping tests, it could easily lead to a serious incident.",
    "sourceKo": "테스트를 생략한 채 배포하면 자칫 중대한 장애로 이어질 수도 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜かねない (Use [Condition: このまま〜と] + [Undesirable Verb masu-stem] + かねません.).",
    "instructionKo": "제시된 일본어 문장을 「〜かねない」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + かねない / かねません (예: 事故を起こしかねない, 信頼を失いかねない, 誤解を招きかねない).).",
    "expectedAnswers": [
      "テストを省略したまま公開すると、重大なトラブルにつながりかねません。",
      "テストを省略したまま公開すると、重大なトラブルにつながりかねません"
    ],
    "requiredKeyComponents": [
      "かねません"
    ],
    "explanationEn": "〜かねない — Warns that if a current reckless behavior, flaw, or trend continues unchecked, it could easily lead to a serious negative consequence (\"could easily cause / risks ending up...\"). Verb masu-stem + かねない / かねません (e.g., 事故を起こしかねない, 信頼を失いかねない, 誤解を招きかねない).",
    "explanationKo": "〜かねない — 현재의 부주의·결함·상황이 이대로 이어지면 자칫 심각하고 바람직하지 않은 결과를 초래할 수도 있음을 경고합니다(\"자칫 ~할 수도 있다 / ~할지 모른다\"). 동사 ます어간 + かねない / かねません (예: 事故を起こしかねない, 信頼を失いかねない, 誤解を招きかねない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u04-g238-1",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G238",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "静かでさえあれば、駅から少し遠くても大丈夫です。",
    "sourceEn": "As long as the sunlight is good, I don’t mind if the building is a bit old.",
    "sourceKo": "채광만 좋으면 건물이 조금 오래되어도 상관없습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜さえ〜ば (Use [Noun+さえ+V-ば / I-adj くさえあれば / Na-adj でさえあれば].).",
    "instructionKo": "제시된 일본어 문장을 「〜さえ〜ば」 구문을 살린 목표 표현으로 재구성하세요 (명사 + さえ + 동사ば/い형ければ/な형なら / 동사 ます어간 + さえすれば / V-て + さえいれば / い형 く·な형 で + さえあれば.).",
    "expectedAnswers": [
      "日当たりさえ良ければ、建物が少し古くても構いません。",
      "日当たりさえ良ければ、建物が少し古くても構いません",
      "ネット環境さえ整っていれば、広さにはこだわりません。"
    ],
    "requiredKeyComponents": [
      "さえ"
    ],
    "explanationEn": "〜さえ〜ば — Emphasizes that meeting ONE single minimum or essential condition is completely sufficient to ensure the main-clause outcome (\"as long as just X..., nothing else matters\"). Noun + さえ + V-ば / I-adj ければ / Na-adj なら; Verb masu-stem + さえすれば; V-て + さえいれば (ongoing state); I-adj く / Na-adj で + さえあれば.",
    "explanationKo": "〜さえ〜ば — 다른 조건은 따지지 않고 단 하나의 핵심 조건만 충족되면 뒤의 결과가 충분히 성립함을 강조합니다(\"~만 ~하면 된다\"). 명사 + さえ + 동사ば/い형ければ/な형なら / 동사 ます어간 + さえすれば / V-て + さえいれば / い형 く·な형 で + さえあれば.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u04-g239-2",
    "level": "B2.1",
    "unitId": "b21-u04",
    "targetId": "G239",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "もし予算が二割減るのだとしたら、優先順位を決め直さなければなりません。",
    "sourceEn": "Supposing electricity rates rise by 15% next year, we will need to further revise our annual operating budget.",
    "sourceKo": "가령 내년 전기요금이 15% 오른다고 가정하면 연간 운영비를 추가로 재검토할 필요가 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜としたら (Use [Plain clause (with だ for Noun/Na-adj)] + としたら／とすれば + projected consequence/question.).",
    "instructionKo": "제시된 일본어 문장을 「〜としたら」 구문을 살린 목표 표현으로 재구성하세요 (보통형(な형·명사 뒤 だ 유지) + としたら / とすれば(논리·격식) / とすると(추론 전개).).",
    "expectedAnswers": [
      "仮に来年、電気料金が15％上がるとすれば、年間の運営費はさらに見直す必要があります。",
      "仮に来年、電気料金が15％上がるとすれば、年間の運営費はさらに見直す必要があります"
    ],
    "requiredKeyComponents": [
      "とすれば"
    ],
    "explanationEn": "〜としたら — Sets up a deliberate, clearly hypothetical assumption—often imaginary, counter-factual, or scenario-testing (\"supposing that X were true, what would you do?\"). Plain form (including だ after Na-adj & Noun) + としたら / とすれば (slightly more logical/formal) / とすると (setting up a logical deduction).",
    "explanationKo": "〜としたら — 아직 일어나지 않았거나 현실과 다른 가상의 전제를 명시적으로 설정하고 그 결과를 추론·질문합니다(\"만약 ~라고 가정한다면\"). 보통형(な형·명사 뒤 だ 유지) + としたら / とすれば(논리·격식) / とすると(추론 전개).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u05-g242-1",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G242",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "新しい仕組みを導入したものの、現場への定着にはまだ時間がかかりそうだ。",
    "sourceEn": "Although participant satisfaction during the pilot rollout was high, staffing costs for operations exceeded initial projections.",
    "sourceKo": "시범 도입에서의 참가자 만족도는 높았으나 운영에 드는 인건비가 당초 예상을 웃돌았다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ものの (Use [Plain verb/I-adj / Na-adj+な / Noun+である] + ものの + contrasting reality.).",
    "instructionKo": "제시된 일본어 문장을 「〜ものの」 구문을 살린 목표 표현으로 재구성하세요 (동사 보통형 / い형 + ものの / な형용사 + な·である + ものの / 명사 + である + ものの (예: 買ったものの, 必要であるものの).).",
    "expectedAnswers": [
      "試験導入での参加者満足度は高かったものの、運営にかかる人件費が当初の想定を上回った。",
      "試験導入での参加者満足度は高かったものの、運営にかかる人件費が当初の想定を上回った"
    ],
    "requiredKeyComponents": [
      "ものの"
    ],
    "explanationEn": "〜ものの — Acknowledges a fact or completed step in the first clause while calmly introducing a contrary, incomplete, or disappointing reality in the second (\"although I did X, still...\"). Verb plain / I-adj + ものの; Na-adj + な／である + ものの; Noun + である + ものの (e.g., 買ったものの, 便利であるものの).",
    "explanationKo": "〜ものの — 앞절의 사실을 객관적으로 인정하면서도 뒤절에 기대에 못 미치거나 상반되는 현실을 차분히 이어 갑니다(\"~하기는 했으나 / ~이기는 하지만\"). 동사 보통형 / い형 + ものの / な형용사 + な·である + ものの / 명사 + である + ものの (예: 買ったものの, 必要であるものの).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u05-g243-2",
    "level": "B2.1",
    "unitId": "b21-u05",
    "targetId": "G243",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "デジタル化が進んだとはいえ、紙の資料を好む読者も少なくない。",
    "sourceEn": "Although online meeting technology has advanced greatly, the importance of face-to-face trust building remains unchanged.",
    "sourceKo": "온라인 회의 기술이 크게 발전했다고는 하지만 대면에서만 가능한 신뢰 형성의 중요성은 변하지 않는다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜とはいえ (Attach とはいえ to a plain clause or noun (no の/な) and follow with やはり / まだ / 依然として.).",
    "instructionKo": "제시된 일본어 문장을 「〜とはいえ」 구문을 살린 목표 표현으로 재구성하세요 (보통형(명사·な형용사는 だ 생략 또는 유지) + とはいえ (예: 春とはいえまだ寒い, 忙しいとはいえ連絡くらいできる).).",
    "expectedAnswers": [
      "オンライン会議の技術が大きく進歩したとはいえ、対面ならではの信頼形成の重要性は変わらない。",
      "オンライン会議の技術が大きく進歩したとはいえ、対面ならではの信頼形成の重要性は変わらない"
    ],
    "requiredKeyComponents": [
      "とはいえ"
    ],
    "explanationEn": "〜とはいえ — Concedes that an undeniable fact or label holds true, yet immediately curbs its significance by pointing out a contrasting real-world limitation (\"admittedly X, yet in reality...\"). Plain form (Noun / Na-adj without だ or with だ) + とはいえ (e.g., 春とはいえまだ寒い, 忙しいとはいえ連絡くらいできる).",
    "explanationKo": "〜とはいえ — 앞의 사실이나 명칭이 틀림없음을 일단 인정하되, 그럼에도 실제 상황은 그만큼 단순하거나 충분하지 않음을 격식 있게 대조합니다(\"~라고는 하지만 / 비록 ~일지라도\"). 보통형(명사·な형용사는 だ 생략 또는 유지) + とはいえ (예: 春とはいえまだ寒い, 忙しいとはいえ連絡くらいできる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u06-g246-1",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G246",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "桜の花びらのような淡い色をしていることから、「桜焼き」と名づけられた。",
    "sourceEn": "Because this pottery is lightweight and excels in heat retention, it has been cherished since long ago as everyday tableware.",
    "sourceKo": "이 도자기는 가볍고 보온성이 뛰어나기 때문에 예로부터 일상 그릇으로 널리 사랑받아 왔다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ことから (Use [Plain verb/I-adj / Na-adj+な / Noun+である] + ことから + objective outcome.).",
    "instructionKo": "제시된 일본어 문장을 「〜ことから」 구문을 살린 목표 표현으로 재구성하세요 (동사 보통형 / い형 + ことから / な형용사 + な·である + ことから / 명사 + である + ことから.).",
    "expectedAnswers": [
      "この焼き物は軽くて保温性に優れていることから、古くから日常の器として親しまれてきた。",
      "この焼き物は軽くて保温性に優れていることから、古くから日常の器として親しまれてきた"
    ],
    "requiredKeyComponents": [
      "ことから"
    ],
    "explanationEn": "〜ことから — Cites an observable fact, trait, or historical detail as the objective basis for a deduction (\"judging from the fact that...\"), a name/label (\"called X because...\"), or a formal cause (\"owing to the fact that...\"). Verb plain / I-adj + ことから; Na-adj + な／である + ことから; Noun + である + ことから.",
    "explanationKo": "〜ことから — 관찰된 사실·특징·배경을 근거로 판단·추론·명명 유래 또는 객관적 인과를 도출합니다(\"~라는 점에서 / ~이기 때문에\"). 동사 보통형 / い형 + ことから / な형용사 + な·である + ことから / 명사 + である + ことから.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u06-g247-2",
    "level": "B2.1",
    "unitId": "b21-u06",
    "targetId": "G247",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "システム更新に伴うメンテナンスのため、二時間ほどご利用いただけません。",
    "sourceEn": "Along with next Sunday’s system update, online reservations will be suspended from 2:00 AM to 4:00 AM.",
    "sourceKo": "다음 주 일요일 시스템 업데이트에 따라 오전 2시부터 4시까지 온라인 예약을 중단합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に伴い (Use [Event/Change Noun] + に伴い (or V-dict + のに伴い) in formal notice style.).",
    "instructionKo": "제시된 일본어 문장을 「〜に伴い」 구문을 살린 목표 표현으로 재구성하세요 (명사(변화·사건성 명사) + に伴い / に伴って / に伴う + 명사 / 동사 사전형 + のに伴い / のに伴って.).",
    "expectedAnswers": [
      "来週日曜日のシステム更新に伴い、午前二時から四時までオンライン予約を休止いたします。",
      "来週日曜日のシステム更新に伴い、午前二時から四時までオンライン予約を休止いたします"
    ],
    "requiredKeyComponents": [
      "に伴い"
    ],
    "explanationEn": "〜に伴い — Expresses that as one major change, event, or social shift unfolds, another consequential change or adjustment occurs alongside it (\"along with / accompanying / due to the change in...\"). Noun (change/event noun: 増加, 拡大, 高齢化, 工事) + に伴い／に伴って／に伴う + Noun; Verb dictionary form + のに伴い／に伴って.",
    "explanationKo": "〜に伴い — 규모 있는 변화·사건·추세가 진행됨에 따라 그에 수반되는 또 다른 변화나 조치가 함께 일어남을 격식 있게 나타냅니다(\"~에 수반하여 / ~함에 따라\"). 명사(변화·사건성 명사) + に伴い / に伴って / に伴う + 명사 / 동사 사전형 + のに伴い / のに伴って.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u07-g251-1",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G251",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "この講座は初心者に限らず、経験者にも役立つ内容です。",
    "sourceEn": "This workshop is not limited to students—working professionals and senior participants are also widely welcome to join.",
    "sourceKo": "이 워크숍은 학생에 한하지 않고 직장인과 시니어 세대분들도 폭넓게 참여하실 수 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に限らず (Attach に限らず directly to a noun and coordinate with も / 広く / 幅広く.).",
    "instructionKo": "제시된 일본어 문장을 「〜に限らず」 구문을 살린 목표 표현으로 재구성하세요 (명사 + に限らず + 확장 범위 + も/で/広く (예: 若者に限らず、幅広い世代に人気がある).).",
    "expectedAnswers": [
      "このワークショップは学生に限らず、社会人やシニア世代の方にも広くご参加いただけます。",
      "このワークショップは学生に限らず、社会人やシニア世代の方にも広くご参加いただけます"
    ],
    "requiredKeyComponents": [
      "に限らず"
    ],
    "explanationEn": "〜に限らず — Broadens the scope of a statement beyond one expected group, place, or category to show that it applies widely across other groups too (\"not only in X, but also in Y\"). Noun + に限らず + broader group/scope + も／で／広く (e.g., 若者に限らず、幅広い世代に人気がある).",
    "explanationKo": "〜に限らず — 어떤 현상이나 적용 범위가 흔히 떠올리는 특정 대상에만 국한되지 않고 더 넓은 범위까지 두루 해당됨을 나타냅니다(\"~에 한하지 않고 / ~뿐만 아니라\"). 명사 + に限らず + 확장 범위 + も/で/広く (예: 若者に限らず、幅広い世代に人気がある).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u07-g252-2",
    "level": "B2.1",
    "unitId": "b21-u07",
    "targetId": "G252",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "緑地を増やすことは景観を良くするばかりか、夏の気温上昇を抑える効果まである。",
    "sourceEn": "Developing dedicated bike lanes not only eases traffic congestion, it even leads to lower carbon emissions and revitalization of local shopping streets.",
    "sourceKo": "자전거 전용 도로 정비는 교통 체증을 완화할 뿐만 아니라 이산화탄소 배출 감축과 지역 상점가 활성화까지 이어집니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ばかりか (Keep both clauses escalating in the same positive direction.).",
    "instructionKo": "제시된 일본어 문장을 「〜ばかりか」 구문을 살린 목표 표현으로 재구성하세요 (보통형(명사 직결 / な형+な·である) + ばかりか / ばかりでなく + ... も/まで/さえ.).",
    "expectedAnswers": [
      "自転車専用レーンの整備は渋滞を緩和するばかりか、二酸化炭素の排出削減や地元商店街の活性化にまでつながります。",
      "自転車専用レーンの整備は渋滞を緩和するばかりか、二酸化炭素の排出削減や地元商店街の活性化にまでつながります"
    ],
    "requiredKeyComponents": [
      "ばかりか"
    ],
    "explanationEn": "〜ばかりか — Deploys 〜ばかりか in B2 persuasive and journalistic prose to build dramatic cumulative weight from an expected fact A to an even more striking, consequential fact B (paired with まで / さえ / さらに). Plain form (Noun / Na-adj+な or である) + ばかりか／ばかりでなく + ... も／まで／さえ.",
    "explanationKo": "〜ばかりか — B2 논설·보도 문체에서 앞 사실 A에 머무르지 않고 한층 충격적이거나 큰 파급을 미치는 사실 B까지 누적 강조합니다(\"A뿐만 아니라 심지어 B까지\"). 보통형(명사 직결 / な형+な·である) + ばかりか / ばかりでなく + ... も/まで/さえ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u08-g256-1",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G256",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "去年に比べて、長い文章を読むスピードがかなり上がりました。",
    "sourceEn": "Compared to six months ago, I have now become able to share my own opinions much more calmly even in meetings.",
    "sourceKo": "반년 전에 비하면 이제는 회의에서도 제 의견을 훨씬 침착하게 말할 수 있게 되었습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に比べると (Use [Baseline Noun or Clause+の] + に比べて／に比べると + degree adverb (ずっと/かなり) + change.).",
    "instructionKo": "제시된 일본어 문장을 「〜に比べると」 구문을 살린 목표 표현으로 재구성하세요 (명사 + に比べると / に比べて(문어: に比べ) / 보통형 절 + のに比べると (と比べると도 호환).).",
    "expectedAnswers": [
      "半年前に比べると、今では会議でも自分の意見をずっと落ち着いて話せるようになりました。",
      "半年前に比べると、今では会議でも自分の意見をずっと落ち着いて話せるようになりました"
    ],
    "requiredKeyComponents": [
      "に比べると"
    ],
    "explanationEn": "〜に比べると — Sets up a clear, objective baseline of comparison (\"compared with X, Y is...\"), widely used for year-over-year data, regional differences, and noticeable personal progress. Noun + に比べると／に比べて (formal written: に比べ); Plain clause + のに比べると (e.g., 去年と比べると / 去年に比べると / 以前住んでいた町に比べると).",
    "explanationKo": "〜に比べると — 비교 대상이나 기준 시점을 명시하여 차이나 변화를 객관적으로 제시합니다(\"~에 비하면 / ~과 비교하면\"). 명사 + に比べると / に比べて(문어: に比べ) / 보통형 절 + のに比べると (と比べると도 호환).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u08-g257-2",
    "level": "B2.1",
    "unitId": "b21-u08",
    "targetId": "G257",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "当初の期待に反して、来場者数は目標に届かなかった。",
    "sourceEn": "Contrary to cautious pre-launch forecasts, that minimalist notebook became a big hit, especially among young people.",
    "sourceKo": "출시 전의 신중한 예상과는 달리, 그 단순한 노트는 젊은 층을 중심으로 대히트를 기록했다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に反して (Use 予想 / 予測 / 懸念 + に反して + surprising outcome.).",
    "instructionKo": "제시된 일본어 문장을 「〜に反して」 구문을 살린 목표 표현으로 재구성하세요 (명사(予想·期待·予測·意向·ルール·願い 등) + に反して / に反し / に反する + 명사 (예: 予想に反して, ルールに反する行為).).",
    "expectedAnswers": [
      "発売前の慎重な予想に反して、そのシンプルなノートは若者を中心に大ヒットした。",
      "発売前の慎重な予想に反して、そのシンプルなノートは若者を中心に大ヒットした"
    ],
    "requiredKeyComponents": [
      "に反して"
    ],
    "explanationEn": "〜に反して — States that an actual result, behavior, or development ran directly counter to a prior forecast, hope, rule, or intention (\"contrary to expectations / against our wishes / in violation of...\"). Noun (予想, 期待, 予測, 意向, ルール, 願い) + に反して／に反し／に反する + Noun (e.g., 予想に反して, ルールに反する行為).",
    "explanationKo": "〜に反して — 실제 결과나 행위가 앞선 예상·기대·규칙·의도와 정면으로 어긋남을 격식 있게 나타냅니다(\"~에 반하여 / ~과는 달리\"). 명사(予想·期待·予測·意向·ルール·願い 등) + に反して / に反し / に反する + 명사 (예: 予想に反して, ルールに反する行為).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u09-g261-1",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G261",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "申し訳ございませんが、規約上、個人に関する情報はお伝えいたしかねます。",
    "sourceEn": "I am very sorry, but from the standpoint of personal data protection, we are unable to share other guests’ reservation details.",
    "sourceKo": "죄송합니다만 개인정보 보호 관점에서 다른 고객님의 예약 내용은 안내해 드리기 어렵습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜かねる (cannot politely) (Combine a polite cushion phrase (恐れ入りますが / 申し訳ございませんが) with [V-masu stem] + かねます.).",
    "instructionKo": "제시된 일본어 문장을 「〜かねる (cannot politely)」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます어간 + かねる / かねます (비즈니스 격식: お答えいたしかねます, 対応しかねます, 判断しかねます).).",
    "expectedAnswers": [
      "恐れ入りますが、個人情報保護の観点から他のお客様のご予約内容はお答えしかねます。",
      "恐れ入りますが、個人情報保護の観点から他のお客様のご予約内容はお答えしかねます"
    ],
    "requiredKeyComponents": [
      "かねます"
    ],
    "explanationEn": "〜かねる (cannot politely) — Expresses tactful, diplomatic inability or polite refusal due to company policy, lack of authority, or emotional hesitation (\"I’m afraid I cannot...\", \"it is difficult for me to...\"). Verb masu-stem + かねる / かねます (formal humble business: お答えいたしかねます, 対応しかねます, 判断しかねます).",
    "explanationKo": "〜かねる (cannot politely) — 규정·권한·사정·심리적 부담 때문에 요구에 응하거나 판단하기 어렵다는 뜻을 매우 정중하고 완곡하게 전달합니다(\"~하기 어렵습니다 / ~해 드리기 곤란합니다\"). 동사 ます어간 + かねる / かねます (비즈니스 격식: お答えいたしかねます, 対応しかねます, 判断しかねます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u09-g262-2",
    "level": "B2.1",
    "unitId": "b21-u09",
    "targetId": "G262",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "全体の構成は良いのですが、案内表示が十分とは言えません。",
    "sourceEn": "The design looks clean, yet usability on smartphones cannot yet be called easy to use.",
    "sourceKo": "디자인은 깔끔하지만 스마트폰에서의 조작성은 아직 사용하기 편하다고는 할 수 없습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜とは言えない (Use [Plain form / Na-adj+(だ)] + とは言えません (optionally with まだ / 決して).).",
    "instructionKo": "제시된 일본어 문장을 「〜とは言えない」 구문을 살린 목표 표현으로 재구성하세요 (보통형(な형·명사 뒤 だ 선택: 十分だとは言えない / 十分とは言えない) + とは言えない / とは言えません.).",
    "expectedAnswers": [
      "デザインはすっきりしていますが、スマートフォンでの操作性はまだ使いやすいとは言えません。",
      "デザインはすっきりしていますが、スマートフォンでの操作性はまだ使いやすいとは言えません"
    ],
    "requiredKeyComponents": [
      "とは言えません"
    ],
    "explanationEn": "〜とは言えない — Softens a negative evaluation or critical judgment into measured, objective understatement (\"cannot really be called sufficient / cannot say it is ideal\"), avoiding blunt dismissal. Plain form (Na-adj/Noun + だ optional: 十分だとは言えない / 十分とは言えない) + とは言えない / とは言えません (stronger hedge: 〜とは言い切れない, G265).",
    "explanationKo": "〜とは言えない — 직설적 비난이나 단정을 피하고, 객관적 기준에 비추어 \"충분하다고는 말할 수 없다 / 최선이라고는 하기 어렵다\"처럼 절제된 비판·유보를 표현합니다. 보통형(な형·명사 뒤 だ 선택: 十分だとは言えない / 十分とは言えない) + とは言えない / とは言えません.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u10-g266-1",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G266",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "新しいことを始めるときは、誰でも最初は不安を感じるものだ。",
    "sourceEn": "Back in elementary school, once classes ended, I used to run around the park with friends until sunset.",
    "sourceKo": "초등학생 시절에는 방과 후가 되면 해 질 녘까지 공원에서 친구들과 뛰어놀곤 했다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ものだ (general truth) (Use [昔はよく + V-た + ものだ] or [General truth V-dict / I-adj + ものだ].).",
    "instructionKo": "제시된 일본어 문장을 「〜ものだ (general truth)」 구문을 살린 목표 표현으로 재구성하세요 (일반 진리·당연함: 동사사전/い형/な형+な + ものだ / 과거 회상: 동사 た형 + ものだ(よく〜たものだ) / 감탄: 早いものだ.).",
    "expectedAnswers": [
      "小学生のころは、放課後になると日が暮れるまで公園で友達と走り回ったものだ。",
      "小学生のころは、放課後になると日が暮れるまで公園で友達と走り回ったものだ"
    ],
    "requiredKeyComponents": [
      "ものだ"
    ],
    "explanationEn": "〜ものだ (general truth) — Covers three classic idiomatic uses of sentence-final 〜ものだ: (1) universal human/natural truth (\"it’s only natural that...\"), (2) warm nostalgic recollection of past habits (V-た + ものだ: \"used to...\"), and (3) heartfelt exclamation (\"how fast time flies!\"). General truth / norm: V-dict / I-adj / Na-adj+な + ものだ. Nostalgic past habit: V-た + ものだ (子どものころ、よく川で泳いだものだ). Exclamation: 時の経つのは早いものだ.",
    "explanationKo": "〜ものだ (general truth) — 문미 〜ものだ의 세 가지 핵심 용법인 ① 일반적 진리·본성(\"~하는 법이다\"), ② 과거 습관에 대한 아련한 회상(V-たものだ: \"~하곤 했다\"), ③ 깊은 감탄(\"참 ~한 법이구나\")을 구별해 익힙니다. 일반 진리·당연함: 동사사전/い형/な형+な + ものだ / 과거 회상: 동사 た형 + ものだ(よく〜たものだ) / 감탄: 早いものだ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u10-g267-2",
    "level": "B2.1",
    "unitId": "b21-u10",
    "targetId": "G267",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "長い受験期間を乗り切るには、完璧を目指しすぎず、毎日決まった時間にしっかり休むことだ。",
    "sourceEn": "To get through a long exam season, the key is not to aim too hard for perfection and to rest properly at a fixed time every day.",
    "sourceKo": "긴 수험 기간을 버텨 내려면 완벽을 지나치게 추구하지 말고 매일 정해진 시간에 제대로 쉬는 것입니다.",
    "instructionEn": "Convert this plain statement into natural polite Japanese (〜です) while preserving 〜ことだ (advice).",
    "instructionKo": "〜ことだ (advice) 구문을 유지하면서 보통체 문장을 자연스러운 정중체(〜です)로 바꾸세요.",
    "expectedAnswers": [
      "長い受験期間を乗り切るには、完璧を目指しすぎず、毎日決まった時間にしっかり休むことです。",
      "長い受験期間を乗り切るには、完璧を目指しすぎず、毎日決まった時間にしっかり休むことです",
      "疲れをためないためには、小さな目標を立てて一つずつ達成することです。"
    ],
    "requiredKeyComponents": [
      "ことです"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "長い受験期間を乗り切るには、完璧を目指しすぎず、毎日決まった時間にしっかり休むことだ。",
        "reason": "Use polite 〜です rather than plain 〜だ.",
        "reasonKo": "보통체 〜だ가 아니라 정중체 〜です를 사용해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜ことだ (advice) — Distills practical, actionable advice or the essential key to solving a specific problem into a crisp recommendation (\"the best thing to do is to...\", \"what matters is not to...\"). Verb dictionary form + ことだ / ことです (positive advice); Verb ない-form + ことだ / ことです (negative warning: 焦らないことだ).",
    "explanationKo": "〜ことだ (advice) — 특정 문제 해결이나 목표 달성을 위해 무엇을 해야 하는지 핵심 비결·실용적 충고를 간결하게 제시합니다(\"~하는 것이 중요하다 / ~하는 게 최선이다\"). 동사 사전형 + ことだ / ことです(실천 조언) / 동사 ない형 + ことだ / ことです(주의·금지 조언: 焦らないことだ).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u11-g271-1",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G271",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "現代社会における公共図書館の意義はますます高まっている。",
    "sourceEn": "In this paper, I examine the new role of public libraries in lifelong learning.",
    "sourceKo": "본고에서는 평생 학습에 있어서의 공공 도서관의 새로운 역할에 대해 고찰한다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜における (Modify a head noun directly with における (not において) in formal register.).",
    "instructionKo": "제시된 일본어 문장을 「〜における」 구문을 살린 목표 표현으로 재구성하세요 ([분야·시대·지역·상황 명사] + における + [핵심 명사] (예: 現代社会における課題, 日本における少子化, 医療分野におけるAI活用).).",
    "expectedAnswers": [
      "本稿では、生涯学習における公共図書館の新たな役割について考察する。",
      "本稿では、生涯学習における公共図書館の新たな役割について考察する"
    ],
    "requiredKeyComponents": [
      "における"
    ],
    "explanationEn": "〜における — Serves as the formal written pre-nominal modifier of 〜において (\"in / at / within [a field, historical era, country, or abstract domain]\"), creating crisp, information-dense noun phrases. [Field / Era / Region / Context Noun] + における + [Head Noun] (e.g., 現代社会における課題, 日本における少子化, 医療分野におけるAI活用).",
    "explanationKo": "〜における — 〜において의 명사 수식형으로, 특정 분야·시대·장소·상황이라는 무대나 영역을 압축적으로 한정하는 격식 관형구(\"~에 있어서의 / ~에서의\")를 만듭니다. [분야·시대·지역·상황 명사] + における + [핵심 명사] (예: 現代社会における課題, 日本における少子化, 医療分野におけるAI活用).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u11-g272-2",
    "level": "B2.1",
    "unitId": "b21-u11",
    "targetId": "G272",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "留学手続きに関するご質問は、国際課までお問い合わせください。",
    "sourceEn": "Application guidelines regarding scholarships can be downloaded from the university’s official website.",
    "sourceKo": "장학금 신청에 관한 모집 요강은 대학 공식 웹사이트에서 다운로드하실 수 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に関する (Use に関する directly before a noun (guidelines, documents, inquiries, etc.).).",
    "instructionKo": "제시된 일본어 문장을 「〜に関する」 구문을 살린 목표 표현으로 재구성하세요 ([주제 명사] + に関する + [핵심 명사] (예: 個人情報に関する規定, 環境問題に関する調査, ご利用に関するご案内).).",
    "expectedAnswers": [
      "奨学金の申請に関する募集要項は、大学の公式ウェブサイトからダウンロードできます。",
      "奨学金の申請に関する募集要項は、大学の公式ウェブサイトからダウンロードできます"
    ],
    "requiredKeyComponents": [
      "に関する"
    ],
    "explanationEn": "〜に関する — Serves as the formal pre-nominal counterpart to 〜に関して (\"regarding / concerning / related to N\"), building compact, professional noun phrases for documents, policies, and research. [Topic Noun] + に関する + [Head Noun] (e.g., 個人情報に関する規定, 環境問題に関する調査, ご利用に関するご案内).",
    "explanationKo": "〜に関する — 〜に関して의 명사 수식형으로, 특정 주제·사안에 관련된 규정·정보·조사·문의를 간결하게 묶는 격식 관형구(\"~에 관한 / ~에 관련된\")를 만듭니다. [주제 명사] + に関する + [핵심 명사] (예: 個人情報に関する規定, 環境問題に関する調査, ご利用に関するご案内).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u12-g276-1",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G276",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "アンケート結果を踏まえ、講義資料の構成を分かりやすく改訂しました。",
    "sourceEn": "Taking into account the feedback we received from participants, we have decided to increase hands-on practice time starting next semester.",
    "sourceKo": "수강생 여러분께 받은 의견을 바탕으로 다음 학기부터는 실습 시간을 늘리기로 했습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜を踏まえて (Use [Feedback/Results Noun] + を踏まえて + concrete improvement action.).",
    "instructionKo": "제시된 일본어 문장을 「〜を踏まえて」 구문을 살린 목표 표현으로 재구성하세요 (명사(調査結果·意見·経験·現状·反省·議論 등) + を踏まえて / を踏まえ / を踏まえた + 명사 (예: アンケート結果を踏まえて改善する).).",
    "expectedAnswers": [
      "受講生の皆さんからいただいたご意見を踏まえて、来学期からは演習の時間を増やすことにしました。",
      "受講生の皆さんからいただいたご意見を踏まえて、来学期からは演習の時間を増やすことにしました"
    ],
    "requiredKeyComponents": [
      "を踏まえて"
    ],
    "explanationEn": "〜を踏まえて — Shows that a new plan, judgment, or revision thoughtfully takes prior experience, survey feedback, or background circumstances into account (\"based on / in light of / building upon...\"). Noun (調査結果, 意見, 経験, 現状, 反省, 議論) + を踏まえて／を踏まえ／を踏まえた + Noun (e.g., アンケート結果を踏まえて改善する).",
    "explanationKo": "〜を踏まえて — 앞선 조사 결과·피드백·경험·현황을 충분히 고려하고 발판 삼아 다음 판단이나 대책을 세움을 나타냅니다(\"~을 바탕으로 / ~을 고려하여\"). 명사(調査結果·意見·経験·現状·反省·議論 등) + を踏まえて / を踏まえ / を踏まえた + 명사 (예: アンケート結果を踏まえて改善する).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b21-u12-g277-2",
    "level": "B2.1",
    "unitId": "b21-u12",
    "targetId": "G277",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "防災の観点から見ると、避難経路の整備が最優先課題である。",
    "sourceEn": "From the standpoint of preventing summer heatstroke, I believe we should plant more street trees along school routes and shopping streets.",
    "sourceKo": "여름철 열사병 예방이라는 관점에서 통학로와 상점가에 가로수를 더 늘려야 한다고 생각합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜観点から (Pair an objective analytical criterion with の観点から / という観点から.).",
    "instructionKo": "제시된 일본어 문장을 「〜観点から」 구문을 살린 목표 표현으로 재구성하세요 (명사 + の + 観点から(見れば/考えると) / 보통형 절 + という + 観点から.).",
    "expectedAnswers": [
      "夏の熱中症予防という観点から、通学路や商店街にもっと街路樹を増やすべきだと思います。",
      "夏の熱中症予防という観点から、通学路や商店街にもっと街路樹を増やすべきだと思います"
    ],
    "requiredKeyComponents": [
      "観点から"
    ],
    "explanationEn": "〜観点から — Explicitly defines the analytical criterion, discipline, or value lens through which an issue is examined (\"from an environmental standpoint\", \"from the perspective of safety / long-term cost\"). Noun + の + 観点から(見れば／考えると) (環境保護の観点から); Plain clause + という + 観点から (持続可能な社会を作るという観点から).",
    "explanationKo": "〜観点から — 어떤 사안을 분석하거나 평가할 때 적용하는 특정 기준·가치·학문적 시각의 렌즈를 명시합니다(\"~의 관점에서 / ~라는 관점에서\"). 명사 + の + 観点から(見れば/考えると) / 보통형 절 + という + 観点から.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u01-g281-1",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G281",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "音声ガイドはご利用になります。",
    "sourceEn": "Will you be using the audio guide?",
    "sourceKo": "오디오 가이드를 이용하시겠습니까?",
    "instructionEn": "Turn this polite statement into a polite question (〜ますか) matching お〜になる.",
    "instructionKo": "이 정중 평서문을 お〜になる에 맞는 정중 의문문(〜ますか)으로 바꾸세요.",
    "expectedAnswers": [
      "音声ガイドはご利用になりますか。",
      "音声ガイドはご利用になりますか",
      "音声ガイドをご利用になりますか。",
      "音声ガイドはご利用になりますでしょうか。"
    ],
    "requiredKeyComponents": [
      "ご利用にな"
    ],
    "explanationEn": "お〜になる — Productive honorific (sonkeigo) frame that elevates the action of a respected subject (superior, client, guest). お + V(masu-stem) + になる (for native wago verbs); ご + Sino-Japanese verbal noun + になる (for selected kango suru-verbs).",
    "explanationKo": "お〜になる — 윗사람·고객·손님의 행동을 높여 표현하는 규칙적 존경어 틀. お + 동사 ます형 어간 + になる(화어 동사) / ご + 한자어 동사명사 + になる(일부 한자어 する동사).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u01-g282-2",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G282",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "長く待っていらっしゃいましたか。",
    "sourceEn": "Thank you for waiting. Have you been waiting long?",
    "sourceKo": "기다리시게 해서 죄송합니다. 오래 기다리고 계셨습니까?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 特殊尊敬語 (いらっしゃる・おっしゃる) (Use お待ちになっていらっしゃる or 待っていらっしゃる appropriately (avoiding awkward double keigo; in-group director to client: wait—use external guest scenario: ask if the client has been waiting long!).).",
    "instructionKo": "제시된 일본어 문장을 「特殊尊敬語 (いらっしゃる・おっしゃる)」 구문을 살린 목표 표현으로 재구성하세요 (주요 특수 존경어 대응: 行く·来る·いる→いらっしゃる / 言う→おっしゃる / 食べる·飲む→召し上がる / 見る→ご覧になる / 知っている→ご存じだ / する→なさる / くれる→くださる.).",
    "expectedAnswers": [
      "お待たせいたしました。長くお待ちになっていらっしゃいましたか。",
      "お待たせいたしました。長くお待ちになっていらっしゃいましたか",
      "ずいぶんお待ちでいらっしゃいましたか。"
    ],
    "requiredKeyComponents": [
      "いらっしゃ"
    ],
    "explanationEn": "特殊尊敬語 (いらっしゃる・おっしゃる) — Lexicalized honorific verbs that replace common everyday verbs to elevate a respected subject (いらっしゃる, おっしゃる, 召し上がる, ご覧になる, ご存じだ, なさる, くださる). 行く/来る/いる→いらっしゃる; 言う→おっしゃる; 食べる/飲む→召し上がる; 見る→ご覧になる; 知っている→ご存じだ; する→なさる; くれる→くださる.",
    "explanationKo": "特殊尊敬語 (いらっしゃる・おっしゃる) — 일상 동사를 완전히 대체해 윗사람의 행동을 높이는 특수 존경어(いらっしゃる·おっしゃる·召し上がる 등). 주요 특수 존경어 대응: 行く·来る·いる→いらっしゃる / 言う→おっしゃる / 食べる·飲む→召し上がる / 見る→ご覧になる / 知っている→ご存じだ / する→なさる / くれる→くださる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u02-g285-1",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G285",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "改訂版の見積書を明日の午後までにご送付いたします。",
    "sourceEn": "I will send you the revised estimate by tomorrow afternoon.",
    "sourceKo": "수정된 견적서는 내일 오후까지 송부해 드리겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using お〜する / ご〜する (Use ご送付いたします.).",
    "instructionKo": "제시된 일본어 문장을 「お〜する / ご〜する」 구문을 살린 목표 표현으로 재구성하세요 (お + 동사 ます형 어간 + する(화어) / ご + 한자어 동사명사 + する(한자어). 더 정중하게는 いたす 사용.).",
    "expectedAnswers": [
      "修正した見積書は明日の午後までにご送付いたします。",
      "修正した見積書は明日の午後までにご送付いたします",
      "修正済みの見積書は明日の午後までにお送りいたします。"
    ],
    "requiredKeyComponents": [
      "ご送付いたしま"
    ],
    "explanationEn": "お〜する / ご〜する — Productive humble (kenjōgo I) frame that lowers the speaker’s action when that action directly affects or benefits a respected person. お + V(masu-stem) + する (wago verbs); ご + Kango verbal noun + する (kango suru-verbs). Higher deference: お〜いたす / ご〜いたす.",
    "explanationKo": "お〜する / ご〜する — 존경 대상에게 직접 미치는 화자 자신의 행동을 낮추는 규칙적 겸양어Ⅰ 틀. お + 동사 ます형 어간 + する(화어) / ご + 한자어 동사명사 + する(한자어). 더 정중하게는 いたす 사용.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u02-g286-2",
    "level": "B2.2",
    "unitId": "b22-u02",
    "targetId": "G286",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "本日はお目にかかることができ、大変うれしく存じます。",
    "sourceEn": "It is a great honor to meet you today.",
    "sourceKo": "오늘 뵙게 되어 대단히 영광스럽게 생각합니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 謙譲語Ⅰ (伺う・拝見する) (Use お目にかかれて光栄です / うれしく存じます.).",
    "instructionKo": "제시된 일본어 문장을 「謙譲語Ⅰ (伺う・拝見する)」 구문을 살린 목표 표현으로 재구성하세요 (주요 특수 겸양어Ⅰ 대응: 行く·聞く→伺う / 見る→拝見する / 言う→申し上げる / 会う→お目にかかる / もらう·食べる→いただく / あげる→差し上げる / 知る·思う→存じる.).",
    "expectedAnswers": [
      "本日はお目にかかれて大変光栄に存じます。",
      "本日はお目にかかれて大変光栄に存じます",
      "お忙しい中お目にかかれて光栄です。"
    ],
    "requiredKeyComponents": [
      "お目にかか"
    ],
    "explanationEn": "謙譲語Ⅰ (伺う・拝見する) — Lexicalized directed humble verbs (伺う, 拝見する, 申し上げる, お目にかかる, いただく, 差し上げる, 存じる) that humble the speaker’s action toward a respected person. 行く/聞く→伺う; 見る→拝見する; 言う→申し上げる; 会う→お目にかかる; もらう/食べる→いただく; あげる→差し上げる; 知る/思う→存じる.",
    "explanationKo": "謙譲語Ⅰ (伺う・拝見する) — 존경 대상을 향한 화자의 행동을 낮추는 특수 겸양어Ⅰ(伺う·拝見する·申し上げる·お目にかかる·いただく 등). 주요 특수 겸양어Ⅰ 대응: 行く·聞く→伺う / 見る→拝見する / 言う→申し上げる / 会う→お目にかかる / もらう·食べる→いただく / あげる→差し上げる / 知る·思う→存じる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u03-g289-1",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G289",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "恐れ入りますが、水曜日までに添付の契約書案をご確認いただけますでしょうか。",
    "sourceEn": "Sorry to trouble you, but could you please review the attached draft contract by Wednesday?",
    "sourceKo": "번거로우시겠지만 수요일까지 첨부된 계약서 초안을 확인해 주실 수 있으시겠습니까?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ていただけますでしょうか (Include お手数ですが / 恐れ入りますが and ご確認いただけますでしょうか.).",
    "instructionKo": "제시된 일본어 문장을 「〜ていただけますでしょうか」 구문을 살린 목표 표현으로 재구성하세요 (동사 て형 + いただけますでしょうか / お+어간+いただけますでしょうか / ご+한자어명사+いただけますでしょうか.).",
    "expectedAnswers": [
      "お手数をおかけいたしますが、水曜日までに添付の契約書案をご確認いただけますでしょうか。",
      "お手数をおかけいたしますが、水曜日までに添付の契約書案をご確認いただけますでしょうか"
    ],
    "requiredKeyComponents": [
      "いただけますでしょうか"
    ],
    "explanationEn": "〜ていただけますでしょうか — Highly deferential request formula (\"Would you be so kind as to...?\") that softens imposition by combining humble receiving potential with polite questioning. V(te-form) + いただけますでしょうか / お + V(stem) + いただけますでしょうか / ご + Kango-N + いただけますでしょうか.",
    "explanationKo": "〜ていただけますでしょうか — 상대의 부담을 최소화하며 정중하게 부탁하는 고급 비즈니스 의뢰 표현(\"〜해 주실 수 있으시겠습니까?\"). 동사 て형 + いただけますでしょうか / お+어간+いただけますでしょうか / ご+한자어명사+いただけますでしょうか.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u03-g290-2",
    "level": "B2.2",
    "unitId": "b22-u03",
    "targetId": "G290",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "ただいまより、弊社の年間実績をご説明させていただきます。",
    "sourceEn": "From now, I will take the liberty of explaining our annual results.",
    "sourceKo": "지금부터 연간 실적에 대해 설명드리도록 하겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜させていただく (Use 説明させていただきます.).",
    "instructionKo": "제시된 일본어 문장을 「〜させていただく」 구문을 살린 목표 표현으로 재구성하세요 (동사 사역 て형(〜させて) + いただく(書かせていただく·確認させていただく·休ませていただく).).",
    "expectedAnswers": [
      "これより、年間実績について説明させていただきます。",
      "これより、年間実績について説明させていただきます"
    ],
    "requiredKeyComponents": [
      "させていただ"
    ],
    "explanationEn": "〜させていただく — Expresses performing an action with humble deference, framing it as being graciously permitted by the listener or beneficiary. V(causative-te form: 〜させて / 〜させていただく). Godan: 書く→書かせていただく; Ichidan: 食べる→食べさせていただく; する→させていただく.",
    "explanationKo": "〜させていただく — 상대방의 허락·배려 아래 화자가 어떤 행동을 한다는 겸양 표현(\"〜하도록 하겠습니다 / 〜하게 해 주셔서\"). 동사 사역 て형(〜させて) + いただく(書かせていただく·確認させていただく·休ませていただく).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u04-g293-1",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G293",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "持続可能なエネルギーへの転換は、現代社会にとって喫緊の国際的課題です。",
    "sourceEn": "Transitioning to sustainable energy is an urgent global challenge for modern society.",
    "sourceKo": "지속 가능한 에너지로의 전환은 현대 사회에 있어 시급한 국제적 과제이다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜である).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜である).",
    "expectedAnswers": [
      "持続可能なエネルギーへの転換は、現代社会にとって喫緊の国際的課題である。",
      "持続可能なエネルギーへの転換は、現代社会にとって喫緊の国際的課題である",
      "再生可能エネルギーへの移行は、世界全体が取り組むべき喫緊の課題である。"
    ],
    "requiredKeyComponents": [
      "である"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "持続可能なエネルギーへの転換は、現代社会にとって喫緊の国際的課題です。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜である — Formal written copula replacing だ/です in academic papers, editorials, legal texts, and analytical reports. N + である / Na-adj stem + である. Negative: N + ではない / ではないか. Past: N + であった. Modifier: N + である + N.",
    "explanationKo": "〜である — 학술 논문·사설·보고서 등 격식 문어에서 だ/です를 대체하는 단정 계사(\"〜이다\"). 명사 + である / な형용사 어간 + である. 부정: ではない / 과거: であった / 연체수식: である + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u04-g294-2",
    "level": "B2.2",
    "unitId": "b22-u04",
    "targetId": "G294",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "研究チームは500件のサンプルを収集し、仮説を検証した。",
    "sourceEn": "The research team collected 500 samples and verified the hypothesis.",
    "sourceKo": "연구팀은 500건의 표본을 수집하고 가설을 검증했다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 連用中止法 (V-stem pause) (Use V-stem pause (収集し、) without 〜て.).",
    "instructionKo": "제시된 일본어 문장을 「連用中止法 (V-stem pause)」 구문을 살린 목표 표현으로 재구성하세요 (동사 ます형 어간 + 、 / い형용사 く형 + 、 / 명사·な형용사 + であり、 / 부정: 〜ず、.).",
    "expectedAnswers": [
      "研究チームは五百件の標本を収集し、仮説を検証した。",
      "研究チームは五百件の標本を収集し、仮説を検証した"
    ],
    "requiredKeyComponents": [
      "し、"
    ],
    "explanationEn": "連用中止法 (V-stem pause) — Formal written clause-linking technique using the verb masu-stem (ren’yōkei) or i-adjective -く form instead of 〜て to chain clauses concisely. V(masu-stem), ... (e.g., 調査し、); I-adj(く), ... (e.g., 高く、); Na-adj/N + であり、...; Negative: 〜ず、... / 〜なく、....",
    "explanationKo": "連用中止法 (V-stem pause) — 문어에서 〜て 대신 동사 연용형(ます형 어간)이나 い형용사 く형으로 절을 간결하고 격조 있게 연결하는 連用中止法. 동사 ます형 어간 + 、 / い형용사 く형 + 、 / 명사·な형용사 + であり、 / 부정: 〜ず、.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u05-g297-1",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G297",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "テレワークとは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことです。",
    "sourceEn": "Telework is a work style in which one works using information and communications technology without being tied to an office.",
    "sourceKo": "텔레워크란 사무실에 얽매이지 않고 정보통신기술을 활용해 일하는 근무 형태를 말한다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜とは〜である).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜とは〜である).",
    "expectedAnswers": [
      "テレワークとは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである。",
      "テレワークとは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである",
      "テレワークとは、場所に捉われずITを活用して業務を行う働き方である。"
    ],
    "requiredKeyComponents": [
      "とは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことである"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "テレワークとは、オフィスに縛られず情報通信技術を活用して働く勤務形態のことです。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜とは〜である — Formal definitional frame (\"X is / means Y\") used to define concepts, terminology, or core principles clearly. N + とは + [defining clause/NP] + である / のことである / を指す / を意味する.",
    "explanationKo": "〜とは〜である — 개념·전문 용어·핵심 원리를 명확히 정의하는 문어 구문(\"〜란 〜이다 / 〜라는 것은 〜을 뜻한다\"). 명사 + とは + [정의 내용] + である / のことである / を指す / を意味する.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u05-g298-2",
    "level": "B2.2",
    "unitId": "b22-u05",
    "targetId": "G298",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "この罰金の額は、平均月収の2か月分に相当します。",
    "sourceEn": "The fine for that violation is equivalent to two months of average monthly income.",
    "sourceKo": "그 위반에 대한 벌금은 평균 월수입 2개월분에 상당한다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に相当する (Include に相当する.).",
    "instructionKo": "제시된 일본어 문장을 「〜に相当する」 구문을 살린 목표 표현으로 재구성하세요 (명사1 は 명사2 に相当する / 명사 + に相当する + 명사.).",
    "expectedAnswers": [
      "その違反に対する罰金は、平均月収の二か月分に相当する。",
      "その違反に対する罰金は、平均月収の二か月分に相当する"
    ],
    "requiredKeyComponents": [
      "に相当する"
    ],
    "explanationEn": "〜に相当する — States that one value, rank, institution, or concept is equivalent to or corresponds to another across scales or systems. N1 は N2 に相当する / N + に相当する + N (adnominal).",
    "explanationKo": "〜に相当する — 수치·직급·제도·개념이 다른 기준이나 체계의 무엇에 해당하는지 나타내는 표현(\"〜에 상당하다 / 〜에 해당하다\"). 명사1 は 명사2 に相当する / 명사 + に相当する + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u06-g301-1",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G301",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "会社は最新の指針に基づいて、安全規定を改定しました。",
    "sourceEn": "Our company revised its safety regulations based on the latest guidelines.",
    "sourceKo": "당사는 최신 지침에 근거하여 안전 규정을 개정했다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に基づいて (Include 最新の指針に基づいて / に基づき.).",
    "instructionKo": "제시된 일본어 문장을 「〜に基づいて」 구문을 살린 목표 표현으로 재구성하세요 (명사 + に基づいて / に基づき(문어 연용) / 명사 + に基づく + 명사.).",
    "expectedAnswers": [
      "当社は最新の指針に基づき、安全規定を改定した。",
      "当社は最新の指針に基づき、安全規定を改定した"
    ],
    "requiredKeyComponents": [
      "に基づき"
    ],
    "explanationEn": "〜に基づいて — Indicates that an action, decision, rule, or work is grounded in data, law, principle, or factual records (\"based on / in accordance with\"). N + に基づいて / に基づき (adverbial); N + に基づく + N (noun modifier).",
    "explanationKo": "〜に基づいて — 데이터·법률·원칙·사실 기록 등을 근거·토대로 삼아 판단·행동·제작함을 나타내는 표현(\"〜에 근거하여 / 〜에 기초해\"). 명사 + に基づいて / に基づき(문어 연용) / 명사 + に基づく + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u06-g302-2",
    "level": "B2.2",
    "unitId": "b22-u06",
    "targetId": "G302",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "当施設では、利用者の目的に応じて最適なプランをご提案いたします。",
    "sourceEn": "At our gym, we offer training menus tailored to each member’s goals.",
    "sourceKo": "저희 헬스장에서는 회원 여러분의 목적에 맞춘 트레이닝 메뉴를 준비하고 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に応じて (Include 目的に応じた.).",
    "instructionKo": "제시된 일본어 문장을 「〜に応じて」 구문을 살린 목표 표현으로 재구성하세요 (명사 + に応じて / に応じ / 명사 + に応じた + 명사.).",
    "expectedAnswers": [
      "当ジムでは、会員の皆様の目的に応じたトレーニングメニューをご用意しております。",
      "当ジムでは、会員の皆様の目的に応じたトレーニングメニューをご用意しております"
    ],
    "requiredKeyComponents": [
      "に応じ"
    ],
    "explanationEn": "〜に応じて — Expresses adjusting an action, price, level, or policy flexibly to match varying conditions, needs, or capacities (\"according to / depending on / in line with\"). N + に応じて / に応じ (adverbial); N + に応じた + N (noun modifier).",
    "explanationKo": "〜に応じて — 조건·능력·수요·연령 등의 변화나 차이에 맞추어 대응·조정함을 나타내는 표현(\"〜에 따라 / 〜에 맞게\"). 명사 + に応じて / に応じ / 명사 + に応じた + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u07-g306-1",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G306",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "ご応募に際して、あらかじめ募集規約をよくお読みお願いします。",
    "sourceEn": "When applying, please be sure to read the application terms carefully in advance.",
    "sourceKo": "응모하실 때 미리 모집 규약을 잘 읽어 주시기 바랍니다.",
    "instructionEn": "Rewrite this sentence as a clear polite request using 〜ください (〜に際して).",
    "instructionKo": "이 문장을 〜に際して에 맞는 정중한 요청 표현(〜ください)으로 바꾸세요.",
    "expectedAnswers": [
      "ご応募に際して、あらかじめ募集規約をよくお読みください。",
      "ご応募に際して、あらかじめ募集規約をよくお読みください",
      "応募に際し、以下の注意事項を必ずご確認ください。"
    ],
    "requiredKeyComponents": [
      "に際して"
    ],
    "explanationEn": "〜に際して — Marks a special, formal, or one-time occasion/milestone at which a ceremonial greeting, caution, or measure takes place (\"on the occasion of / at the time of\"). N(formal event/action) + に際して / に際し (adverbial); V(dict) + に際して; N + に際しての + N.",
    "explanationKo": "〜に際して — 특별하고 공식적인 행사·전환점·절차의 시점을 격식 있게 나타내는 표현(\"〜에 즈음하여 / 〜할 때에\"). 명사(공식 행사·절차) + に際して / に際し / 동사 사전형 + に際して / 명사 + に際しての + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u07-g307-2",
    "level": "B2.2",
    "unitId": "b22-u07",
    "targetId": "G307",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "本ワークショップは年齢を問わず参加可能です。",
    "sourceEn": "Anyone may participate in the community library workshop regardless of age.",
    "sourceKo": "지역 도서관 워크숍은 연령을 불문하고 누구나 참가하실 수 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜を問わず (Include 年齢を問わず.).",
    "instructionKo": "제시된 일본어 문장을 「〜を問わず」 구문을 살린 목표 표현으로 재구성하세요 (명사 + を問わず / 명사 + は問わず. 대립 쌍 명사(男女·昼夜·有無)나 범주 명사(年齢·国籍·経験)와 주로 결합.).",
    "expectedAnswers": [
      "地域図書館のワークショップは、年齢を問わずどなたでもご参加いただけます。",
      "地域図書館のワークショップは、年齢を問わずどなたでもご参加いただけます"
    ],
    "requiredKeyComponents": [
      "を問わず"
    ],
    "explanationEn": "〜を問わず — States that a rule, opportunity, or phenomenon applies universally without distinction across a given attribute (\"regardless of / irrespective of\"). N + を問わず / N + は問わず (topic focus). Common with binary pairs (男女を問わず, 昼夜を問わず, 有無を問わず) or broad category nouns (年齢・国籍・経験).",
    "explanationKo": "〜を問わず — 성별·연령·국적·유무 등 특정 기준을 따지지 않고 보편적으로 적용됨을 나타내는 표현(\"〜을 불문하고 / 〜에 관계없이\"). 명사 + を問わず / 명사 + は問わず. 대립 쌍 명사(男女·昼夜·有無)나 범주 명사(年齢·国籍·経験)와 주로 결합.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u08-g311-1",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G311",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "スマートフォンの普及が進むにつれて、キャッシュレス決済が一般化しています。",
    "sourceEn": "As the adoption of smartphones progresses, cashless payment is becoming commonplace.",
    "sourceKo": "스마트폰 보급이 진행됨에 따라 무현금 결제가 일반화되고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜につれて.",
    "instructionKo": "〜につれて 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "スマートフォンの普及が進むにつれて、キャッシュレス決済が一般化している。",
      "スマートフォンの普及が進むにつれて、キャッシュレス決済が一般化している",
      "スマートフォンの普及につれ、キャッシュレス決済が広く定着してきた。"
    ],
    "requiredKeyComponents": [
      "につれて"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "スマートフォンの普及が進むにつれて、キャッシュレス決済が一般化しています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜につれて — Expresses that as Process A progresses steadily in one direction, Result B changes gradually alongside it (\"as A progresses, B gradually...\"). V(dict, change verb) + につれて / につれ; N(change noun) + につれて / につれ.",
    "explanationKo": "〜につれて — 한 방향으로 진행되는 변화 A에 맞추어 B도 점진적으로 함께 변함을 나타내는 표현(\"〜함에 따라 / 〜할수록\"). 변화 동사 사전형 + につれて / につれ / 변화 명사 + につれて / につれ.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u08-g312-2",
    "level": "B2.2",
    "unitId": "b22-u08",
    "targetId": "G312",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "都市化が進展するにしたがって、地域の人口格差は一層拡大しています。",
    "sourceEn": "As urbanization progresses, regional population disparities are widening further.",
    "sourceKo": "도시화가 진전됨에 따라 지역 간 인구 격차는 한층 확대되고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜にしたがって.",
    "instructionKo": "〜にしたがって 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "都市化が進展するにしたがって、地域の人口格差は一層拡大している。",
      "都市化が進展するにしたがって、地域の人口格差は一層拡大している",
      "都市化の進展にしたがい、地域間の人口格差が拡大している。"
    ],
    "requiredKeyComponents": [
      "にしたがって"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "都市化が進展するにしたがって、地域の人口格差は一層拡大しています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜にしたがって — Expresses (1) formal proportional change accompanying a progression (\"as A advances, B changes\") or (2) acting in accordance with rules/instructions (\"following / obeying\"). V(dict) + にしたがって / にしたがい; N + にしたがって / にしたがい.",
    "explanationKo": "〜にしたがって — ① 변화의 진행에 비례한 동반 변화(\"〜함에 따라\") 또는 ② 규칙·지시·방침을 따르는 순응(\"〜에 따라\")을 나타내는 격식 표현. 동사 사전형 + にしたがって / にしたがい / 명사 + にしたがって / にしたがい.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u09-g316-1",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G316",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "生成AIの規制をめぐって、各国で激しい議論が続いています。",
    "sourceEn": "Intense debate continues across countries over the regulation of generative AI.",
    "sourceKo": "생성형 AI의 규제를 둘러싸고 각국에서 치열한 논의가 이어지고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜をめぐって.",
    "instructionKo": "〜をめぐって 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "生成AIの規制をめぐって、各国で激しい議論が続いている。",
      "生成AIの規制をめぐって、各国で激しい議論が続いている",
      "生成AIの規制をめぐり、国際社会で活発な議論が交わされている。"
    ],
    "requiredKeyComponents": [
      "をめぐって"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "生成AIの規制をめぐって、各国で激しい議論が続いています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜をめぐって — Frames a central issue, resource, or policy around which multiple parties debate, compete, negotiate, or conflict (\"over / surrounding / regarding\"). N + をめぐって / をめぐり (adverbial); N + をめぐる + N (adnominal, e.g., 議論・問題・対立・争い).",
    "explanationKo": "〜をめぐって — 여러 당사자·이해관계가 대립·논쟁·경쟁·협의하는 중심 쟁점을 제시하는 표현(\"〜을 둘러싸고 / 〜을 둘러싼\"). 명사 + をめぐって / をめぐり(부사적) / 명사 + をめぐる + 명사(연체수식: 議論·対立·問題 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u09-g317-2",
    "level": "B2.2",
    "unitId": "b22-u09",
    "targetId": "G317",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "リモートワークには通勤時間が省けるという利点がある半面、オンとオフの切り替えが難しいという課題もある。",
    "sourceEn": "Remote work eliminates the burden of commuting, yet on the other hand the boundary between work and private life tends to become blurred.",
    "sourceKo": "재택근무는 통근 부담이 없어지는 반면, 일과 사생활의 경계가 모호해지기 쉽다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜半面 (Include なくなる半面.).",
    "instructionKo": "제시된 일본어 문장을 「〜半面」 구문을 살린 목표 표현으로 재구성하세요 (동사 보통형 + 半面 / い형용사 + 半面 / な형용사 + な·である + 半面 / 명사 + の·である + 半面.).",
    "expectedAnswers": [
      "在宅勤務は通勤の負担がなくなる半面、仕事と私生活の境界が曖昧になりやすい。",
      "在宅勤務は通勤の負担がなくなる半面、仕事と私生活の境界が曖昧になりやすい"
    ],
    "requiredKeyComponents": [
      "半面"
    ],
    "explanationEn": "〜半面 — Presents two opposite aspects (typically a merit and a drawback) that inherently coexist within the very same person, system, or phenomenon (\"on the one hand..., yet on the other hand...\"). V(plain) + 半面; I-adj + 半面; Na-adj + な/である + 半面; N + の/である + 半面. Often preceded by 一面 / 一方で in the first clause.",
    "explanationKo": "〜半面 — 하나의 동일한 대상·제도·인물 안에 상반된 두 면(주로 장점과 단점)이 본질적으로 공존함을 나타내는 표현(\"〜하는 반면\"). 동사 보통형 + 半面 / い형용사 + 半面 / な형용사 + な·である + 半面 / 명사 + の·である + 半面.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u10-g321-1",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G321",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "太陽光発電をはじめ、さまざまな再生可能エネルギーが世界中で普及している。",
    "sourceEn": "The adoption of renewable energy, starting with solar power, is advancing rapidly around the world.",
    "sourceKo": "태양광 발전을 비롯한 재생 가능 에너지의 도입이 전 세계에서 급속히 진행되고 있다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜をはじめ (Include 太陽光発電をはじめとする / 太陽光発電をはじめ.).",
    "instructionKo": "제시된 일본어 문장을 「〜をはじめ」 구문을 살린 목표 표현으로 재구성하세요 (명사 + をはじめ / をはじめとして(부사적) / 명사 + をはじめとする + 명사(연체수식).).",
    "expectedAnswers": [
      "太陽光発電をはじめとする再生可能エネルギーの導入が、世界中で急速に進んでいる。",
      "太陽光発電をはじめとする再生可能エネルギーの導入が、世界中で急速に進んでいる"
    ],
    "requiredKeyComponents": [
      "をはじめ"
    ],
    "explanationEn": "〜をはじめ — Highlights the most representative or prominent example first before extending to a broader group (\"starting with / including especially / led by\"). N + をはじめ / をはじめとして / をはじめとする + N (adnominal).",
    "explanationKo": "〜をはじめ — 집단이나 범주에서 가장 대표적인 사례를 맨 앞에 내세우고 그 밖의 유사 대상을 포괄하는 표현(\"〜을 비롯하여 / 〜을 필두로\"). 명사 + をはじめ / をはじめとして(부사적) / 명사 + をはじめとする + 명사(연체수식).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u10-g322-2",
    "level": "B2.2",
    "unitId": "b22-u10",
    "targetId": "G322",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "地域の若手職人を中心に、新しい伝統工芸祭が企画されています。",
    "sourceEn": "A new traditional crafts festival is being planned centered around young local artisans.",
    "sourceKo": "지역의 젊은 장인들을 중심으로 새로운 전통 공예 축제가 기획되고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜を中心に.",
    "instructionKo": "〜を中心に 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "地域の若手職人を中心に、新しい伝統工芸祭が企画されている。",
      "地域の若手職人を中心に、新しい伝統工芸祭が企画されている",
      "地域の若手職人を中心として、地域祭りの準備が進められている。"
    ],
    "requiredKeyComponents": [
      "を中心に"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "地域の若手職人を中心に、新しい伝統工芸祭が企画されています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜を中心に — Indicates the central person, place, demographic, or theme around which an activity, group, or phenomenon is organized (\"centered on / focusing mainly on\"). N + を中心に(して) / を中心として (adverbial); N + を中心とした / を中心とする + N (adnominal).",
    "explanationKo": "〜を中心に — 활동·조직·현상·논의의 핵심 축이 되는 인물·장소·계층·주제를 나타내는 표현(\"〜을 중심으로 / 〜을 중심 삼아\"). 명사 + を中心に(して) / を中心として(부사적) / 명사 + を中心とした·を中心とする + 명사(연체수식).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u11-g326-1",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G326",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "変更後のスケジュールにつきましては、明日の朝改めてご案内申し上げます。",
    "sourceEn": "Regarding the revised schedule, I will contact you again tomorrow morning.",
    "sourceKo": "변경된 일정에 관해서는 내일 아침 다시 연락드리겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜につきまして (Include 日程につきましては.).",
    "instructionKo": "제시된 일본어 문장을 「〜につきまして」 구문을 살린 목표 표현으로 재구성하세요 (명사 + につきまして / につきましては(주로 문두에서 주제 제시).).",
    "expectedAnswers": [
      "変更後の日程につきましては、明朝改めてご連絡いたします。",
      "変更後の日程につきましては、明朝改めてご連絡いたします"
    ],
    "requiredKeyComponents": [
      "につきまして"
    ],
    "explanationEn": "〜につきまして — Elevated keigo counterpart of 〜について (\"regarding / concerning\"), used in executive announcements, formal correspondence, and ceremonial addresses. N + につきまして / につきましては (adverbial); N + につきましての + N (rare; typically Nに関する / についての).",
    "explanationKo": "〜につきまして — 공식 발표·비즈니스 서신·의전 연설에서 안건을 정중하게 제시하는 최고 격식 주제 표지(\"〜에 관하여 / 〜와 관련하여\"). 명사 + につきまして / につきましては(주로 문두에서 주제 제시).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u11-g327-2",
    "level": "B2.2",
    "unitId": "b22-u11",
    "targetId": "G327",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "申し訳ございませんが、個人情報保護の観点から、開示のご要望にはお応えいたしかねます。",
    "sourceEn": "We are terribly sorry, but we are unable to disclose the personal information of other customers.",
    "sourceKo": "대단히 송구스럽습니다만, 다른 고객님의 개인정보에 관해서는 공개해 드리기 어렵습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜致しかねます (Include いたしかねます (e.g., お答えいたしかねます / ご対応いたしかねます).).",
    "instructionKo": "제시된 일본어 문장을 「〜致しかねます」 구문을 살린 목표 표현으로 재구성하세요 (한자어 동사명사 + いたしかねます(お受けいたしかねます·ご対応いたしかねます·返品いたしかねます).).",
    "expectedAnswers": [
      "誠に恐れ入りますが、他のお客様の個人情報につきましては、開示いたしかねます。",
      "誠に恐れ入りますが、他のお客様の個人情報につきましては、開示いたしかねます"
    ],
    "requiredKeyComponents": [
      "いたしかね"
    ],
    "explanationEn": "〜致しかねます — High-formal business refusal formula (\"we regret that we are unable to...\") combining humble いたす with 〜かねる (\"cannot bring oneself to / unable to\"). Kango verbal noun + いたしかねます (e.g., お受けいたしかねます, 回答いたしかねます, 変更いたしかねます); also お + V-stem + しかねます.",
    "explanationKo": "〜致しかねます — 상대방의 요청을 정중하고 완곡하게 거절하는 최고 격식 비즈니스 표현(\"〜해 드리기 어렵습니다 / 〜할 수 없음을 양해 바랍니다\"). 한자어 동사명사 + いたしかねます(お受けいたしかねます·ご対応いたしかねます·返品いたしかねます).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u12-g331-1",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G331",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "当社が危機を乗り越えられたのは、長年顧客の信頼を得てきたからにほかならないです。",
    "sourceEn": "The reason our company was able to overcome the crisis is none other than that we have earned customer trust over many years.",
    "sourceKo": "당사가 위기를 극복할 수 있었던 것은 오랜 세월 고객의 신뢰를 얻어 왔기 때문임에 다름 아니다.",
    "instructionEn": "Convert this polite-ending sentence into formal written plain style (〜にほかならない) without trailing です/ます.",
    "instructionKo": "〜にほかならない 표현을 유지하며 정중 어미를 격식 있는 문어체(보통체 종결)로 바꾸세요.",
    "expectedAnswers": [
      "当社が危機を乗り越えられたのは、長年顧客の信頼を得てきたからにほかならない。",
      "当社が危機を乗り越えられたのは、長年顧客の信頼を得てきたからにほかならない",
      "危機を乗り越えられたのは、お客様からの深い信頼があったからにほかなりません。"
    ],
    "requiredKeyComponents": [
      "にほかならない"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "当社が危機を乗り越えられたのは、長年顧客の信頼を得てきたからにほかならないです。",
        "reason": "Remove polite ending to match formal written plain register.",
        "reasonKo": "문어 보통체 종결로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜にほかならない — Emphatic formal assertion (\"is nothing other than / is precisely because\") identifying the single true cause, essence, or motive behind a fact. N + にほかならない / ほかなりません; [Cause clause] + からにほかならない (\"precisely because...\").",
    "explanationKo": "〜にほかならない — 어떤 현상의 본질적 이유나 정체가 오직 그것뿐임을 강하게 단정하는 문어 표현(\"〜에 다름 아니다 / 다름 아닌 〜이다\"). 명사 + にほかならない / [이유절] + からにほかならない(\"오직 〜하기 때문일 뿐이다\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-b22-u12-g332-2",
    "level": "B2.2",
    "unitId": "b22-u12",
    "targetId": "G332",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "企業には、透明性の高いデータ管理規則を早急に整備することが求められています。",
    "sourceEn": "Companies are urgently called upon to establish highly transparent data management rules.",
    "sourceKo": "기업에는 투명성 높은 데이터 관리 규칙을 조속히 정비하는 것이 요구되고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜が求められる.",
    "instructionKo": "〜が求められる 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "企業には、透明性の高いデータ管理規則を早急に整備することが求められている。",
      "企業には、透明性の高いデータ管理規則を早急に整備することが求められている",
      "各企業には透明性の高いデータ管理体制の整備が求められる。"
    ],
    "requiredKeyComponents": [
      "が求められている"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "企業には、透明性の高いデータ管理規則を早急に整備することが求められています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜が求められる — Formal passive-impersonal predicate (\"is demanded / is called for / is required by society or circumstances\") used to frame systemic recommendations without sounding personally bossy. N / [Clause + こと] + が求められる / が求められている.",
    "explanationKo": "〜が求められる — 사회·시대·조직이 특정 대응이나 자세를 요구하고 있음을 객관적으로 제시하는 정책·논설 핵심 서술어(\"〜이 요구된다\"). 명사 / [절 + こと] + が求められる / が求められている.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u01-g336-1",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G336",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "気候変動は農業生産のみならず、都市インフラにも深刻な影響を及ぼしています。",
    "sourceEn": "Climate change is exerting a serious impact not only on agricultural production, but also on urban infrastructure.",
    "sourceKo": "기후 변화는 농업 생산뿐만 아니라 도시 인프라에도 심각한 영향을 미치고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜のみならず.",
    "instructionKo": "〜のみならず 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "気候変動は農業生産のみならず、都市インフラにも深刻な影響を及ぼしている。",
      "気候変動は農業生産のみならず、都市インフラにも深刻な影響を及ぼしている",
      "気候変動は農業生産のみならず、都市インフラの維持にも大きな打撃を与えている。"
    ],
    "requiredKeyComponents": [
      "のみならず"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "気候変動は農業生産のみならず、都市インフラにも深刻な影響を及ぼしています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜のみならず — High-formal written additive conjunction (\"not only A, but also B\") emphasizing cumulative scope across clauses, nouns, or predicates. V(plain) + のみならず; I-adj + のみならず; Na-adj + な/である + のみならず; N (+ である) + のみならず. Often correlates with 〜も / 〜までも.",
    "explanationKo": "〜のみならず — 앞의 내용뿐 아니라 뒤의 내용까지 아우름을 격조 높게 강조하는 문어 첨가 표현(\"〜뿐만 아니라\"). 동사 보통형 / い형용사 / な형용사(な·である) / 명사(+である) + のみならず. 주로 뒤절의 〜も와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u01-g337-2",
    "level": "C1.1",
    "unitId": "c11-u01",
    "targetId": "G337",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "この文化祭の効果は地域の観光振興にとどまらず、世代を超えた地域の絆の再生にもつながっています。",
    "sourceEn": "The impact of this cultural festival does not stop at promoting local tourism, but also leads to revitalizing intergenerational community bonds.",
    "sourceKo": "이 문화 축제의 효과는 지역 관광 진흥에 그치지 않고, 세대를 초월한 지역 유대의 재생으로도 이어지고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜にとどまらず.",
    "instructionKo": "〜にとどまらず 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "この文化祭の効果は地域の観光振興にとどまらず、世代を超えた地域の絆の再生にもつながっている。",
      "この文化祭の効果は地域の観光振興にとどまらず、世代を超えた地域の絆の再生にもつながっている",
      "地域の文化祭は観光振興にとどまらず、世代間の交流を深める場ともなっている。"
    ],
    "requiredKeyComponents": [
      "にとどまらず"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "この文化祭の効果は地域の観光振興にとどまらず、世代を超えた地域の絆の再生にもつながっています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜にとどまらず — States that an effect, movement, or achievement does not stay confined within boundary A, but extends further to an even wider sphere B (\"not stopping at / extending far beyond\"). N + にとどまらず; V(dict) + ことにとどまらず. Often paired with さらに / 広く / 〜まで / 〜にも及ぶ.",
    "explanationKo": "〜にとどまらず — 영향·범위·성과가 A라는 한계·단계에 머무르지 않고 더 넓은 B로 확산됨을 나타내는 문어 표현(\"〜에 그치지 않고\"). 명사 + にとどまらず / 동사 사전형 + ことにとどまらず. 뒤절에 さらに·〜にも及ぶ 등과 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u02-g340-1",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G340",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "一時的に値下げをしたところで、品質が変わらなければ信頼は戻らない。",
    "sourceEn": "Even if we temporarily lower prices without fundamentally improving quality, customer trust will not recover.",
    "sourceKo": "품질을 근본적으로 개선하지 않고 일시적으로 가격을 내려 보았자 고객의 신뢰는 회복되지 않는다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜たところで (Include 引き下げたところで.).",
    "instructionKo": "제시된 일본어 문장을 「〜たところで」 구문을 살린 목표 표현으로 재구성하세요 (동사 た형 + ところで + [부정·무의미·한계 서술어]. 주로 いまさら·いくら·どんなに와 호응.).",
    "expectedAnswers": [
      "品質を抜本的に改善せず一時的に価格を引き下げたところで、顧客の信頼は回復しない。",
      "品質を抜本的に改善せず一時的に価格を引き下げたところで、顧客の信頼は回復しない"
    ],
    "requiredKeyComponents": [
      "たところで"
    ],
    "explanationEn": "〜たところで — Hypothetical concession (\"even if one does X, it won’t achieve anything / won’t make much difference\") where the main clause delivers a skeptical, negative, or futility-laden verdict. V(ta-form) + ところで + [negative / futile / limited outcome clause]. Often preceded by いくら / どんなに / いまさら.",
    "explanationKo": "〜たところで — 설령 어떤 행동을 해 보았자 기대하는 효과나 해결이 없을 것이라는 무력감·회의적 양보 표현(\"〜해 보았자 / 〜한들 소용없다\"). 동사 た형 + ところで + [부정·무의미·한계 서술어]. 주로 いまさら·いくら·どんなに와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u02-g341-2",
    "level": "C1.1",
    "unitId": "c11-u02",
    "targetId": "G341",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "成功であれ失敗であれ、今回の実証データから得られる知見は極めて大きい。",
    "sourceEn": "Whether the outcome is success or failure, the data from this experiment will yield valuable insights for future research.",
    "sourceKo": "결과가 성공이든 실패이든 본 실험의 데이터는 향후 연구에 귀중한 통찰을 가져다줄 것이다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜であれ〜であれ (Include 成功であれ失敗であれ.).",
    "instructionKo": "제시된 일본어 문장을 「〜であれ〜であれ」 구문을 살린 목표 표현으로 재구성하세요 (① 명사1 であれ 명사2 であれ(\"A이든 B이든\") / ② 의문사+であれ(\"누구든/무엇이든\") / ③ 단독 명사+であれ(\"설령 〜일지라도\").).",
    "expectedAnswers": [
      "結果が成功であれ失敗であれ、本実験のデータは今後の研究に貴重な知見をもたらすだろう。",
      "結果が成功であれ失敗であれ、本実験のデータは今後の研究に貴重な知見をもたらすだろう"
    ],
    "requiredKeyComponents": [
      "であれ"
    ],
    "explanationEn": "〜であれ〜であれ — Formal literary concession (\"whether it be A or B / even if it be X\") asserting that a principle, obligation, or consequence holds unconditionally across contrasting alternatives. ① N1 であれ N2 であれ (\"whether A or B\"); ② Interrogative (誰/何/いかなるN) + であれ (\"whoever/whatever it may be\"); ③ Single N + であれ (\"even if it be N\").",
    "explanationKo": "〜であれ〜であれ — A이든 B이든, 혹은 어떠한 입장이든 예외 없이 동일한 원칙·결과가 성립함을 강조하는 문어 양보 표현(\"〜이든 〜이든 / 설령 〜일지라도\"). ① 명사1 であれ 명사2 であれ(\"A이든 B이든\") / ② 의문사+であれ(\"누구든/무엇이든\") / ③ 단독 명사+であれ(\"설령 〜일지라도\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u03-g344-1",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G344",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "亡き祖父にもう一度会えるものなら、直接ありがとうと伝えたい。",
    "sourceEn": "If only I could meet my late grandfather one more time, I would want to convey my heartfelt gratitude.",
    "sourceKo": "돌아가신 할아버지를 한 번만 더 뵐 수만 있다면 진심 어린 감사를 전하고 싶다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ものなら (Include 会えるものなら.).",
    "instructionKo": "제시된 일본어 문장을 「〜ものなら」 구문을 살린 목표 표현으로 재구성하세요 (① 동사 가능형 + ものなら + [간절한 소망] / ② 동사 사전형 + ものなら + [심각한 부정 결과].).",
    "expectedAnswers": [
      "亡くなった祖父にもう一度会えるものなら、心からの感謝を伝えたい。",
      "亡くなった祖父にもう一度会えるものなら、心からの感謝を伝えたい"
    ],
    "requiredKeyComponents": [
      "ものなら"
    ],
    "explanationEn": "〜ものなら — Conditional construction with two dramatic senses: (1) V-potential + ものなら (\"if only I could..., though it is virtually impossible\"), and (2) V-dict + ものなら (\"if you ever dare/happen to do X, something terrible will ensue\"). ① V(potential) + ものなら + [wish: 〜たい / 〜のに]; ② V(dict/volitional) + ものなら + [severe negative consequence].",
    "explanationKo": "〜ものなら — ① 가능형+ものなら(\"할 수만 있다면 ~하고 싶다\"는 실현 불가능한 소망)과 ② 사전형+ものなら(\"만약 ~하기라도 하면 큰일 난다\"는 심각한 결과 경고)을 나타내는 C1 조건 구문. ① 동사 가능형 + ものなら + [간절한 소망] / ② 동사 사전형 + ものなら + [심각한 부정 결과].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u03-g345-2",
    "level": "C1.1",
    "unitId": "c11-u03",
    "targetId": "G345",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "恩師からの頼みとあれば、万難を排して協力いたします。",
    "sourceEn": "If it is a request from my mentor, no matter how busy I am, I will adjust my schedule and gladly help.",
    "sourceKo": "은사님의 부탁이라고 한다면 아무리 바쁘더라도 일정을 조정해 기꺼이 협력하겠다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜とあれば (Include 恩師の頼みとあれば.).",
    "instructionKo": "제시된 일본어 문장을 「〜とあれば」 구문을 살린 목표 표현으로 재구성하세요 (명사(+だ 생략 일반적) / 동사·형용사 보통형 + とあれば + [기꺼운 수고·결단].).",
    "expectedAnswers": [
      "恩師の頼みとあれば、どれほど多忙でも予定を調整して喜んで協力する。",
      "恩師の頼みとあれば、どれほど多忙でも予定を調整して喜んで協力する"
    ],
    "requiredKeyComponents": [
      "とあれば"
    ],
    "explanationEn": "〜とあれば — Formal emphatic conditional (\"if it is indeed the case that / if it is for the sake of X\") signaling that a special, weighty reason motivates extraordinary effort or willingness. Plain clause (N/Na-adj without だ is standard: N + とあれば) + とあれば + [extraordinary effort / willing decision].",
    "explanationKo": "〜とあれば — 특별히 중대하거나 간절한 이유·조건이 걸려 있다면 어떤 수고나 희생도 마다하지 않겠다는 격식 조건 표현(\"〜라고 한다면 / 〜을 위해서라면\"). 명사(+だ 생략 일반적) / 동사·형용사 보통형 + とあれば + [기꺼운 수고·결단].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u04-g348-1",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G348",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "佐藤さんは書き上げた論文を教授に提出したところ、高く褒められて大いに喜んです。",
    "sourceEn": "When Sato submitted the paper she had finished writing to her professor, she was highly praised and delighted.",
    "sourceKo": "사토 씨는 완성한 논문을 교수님께 제출했는데, 높은 칭찬을 받아 무척 기뻐했다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜だ) while preserving ゼロ代名詞照応.",
    "instructionKo": "ゼロ代名詞照応 구조를 유지하면서 정중체 문장을 문어·보통체(〜だ)로 전환하세요.",
    "expectedAnswers": [
      "佐藤さんは書き上げた論文を教授に提出したところ、高く褒められて大いに喜んだ。",
      "佐藤さんは書き上げた論文を教授に提出したところ、高く褒められて大いに喜んだ",
      "佐藤さんは論文を書いて教授に提出し、褒められてとても喜んだ。"
    ],
    "requiredKeyComponents": [
      "ゼロ代名詞照応"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "佐藤さんは書き上げた論文を教授に提出したところ、高く褒められて大いに喜んです。",
        "reason": "Convert polite です to plain/formal written だ as instructed.",
        "reasonKo": "지시대로 정중형 です를 문어·보통체 だ로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "ゼロ代名詞照応 — Tracking and managing omitted (zero) subjects/objects across multi-clause Japanese discourse using topic persistence (は), verb perspective (あげる/くれる/来る/行く), and passive/causative alignment. Introduce topic with Xは once → omit redundant 彼は/彼女は/それは in subsequent clauses while keeping X as the consistent grammatical subject via empathy verbs (くれる, 〜てくる, passive).",
    "explanationKo": "ゼロ代名詞照応 — 주어·목적어가 생략되는 일본어 담화에서 주제 지속(は)·수수동사 시점·수동/사역 정합성을 통해 지시 대상을 정확히 추적하고 자연스럽게 쓰는 제로 대명사 조응 원리. Xは로 주제를 한 번 설정한 뒤, 후속 절에서는 불필요한 彼·彼女·それ 반복을 생략하고 くれる·수동형 등으로 시점을 통일해 주어를 유지합니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u04-g349-2",
    "level": "C1.1",
    "unitId": "c11-u04",
    "targetId": "G349",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "社会調査には質的研究と量的研究という二つの手法がある。前者は対象の内面を深く掘り下げられる一方、後者は統計的な一般化に適しています。",
    "sourceEn": "In social research, there are two methods: qualitative research and quantitative research. While the former allows deep exploration of subjects’ inner perspectives, the latter is suited to statistical generalization.",
    "sourceKo": "사회조사에는 질적 연구와 양적 연구라는 두 가지 기법이 있다. 전자는 대상의 내면을 깊이 파고들 수 있는 반면, 후자는 통계적 일반화에 적합하다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 前者・後者.",
    "instructionKo": "前者・後者 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "社会調査には質的研究と量的研究という二つの手法がある。前者は対象の内面を深く掘り下げられる一方、後者は統計的な一般化に適している。",
      "社会調査には質的研究と量的研究という二つの手法がある。前者は対象の内面を深く掘り下げられる一方、後者は統計的な一般化に適している",
      "研究手法には質的研究と量的研究がある。前者は深い文脈理解に強みを持ち、後者は客観的な数値分析に優れる。"
    ],
    "requiredKeyComponents": [
      "前者"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "社会調査には質的研究と量的研究という二つの手法がある。前者は対象の内面を深く掘り下げられる一方、後者は統計的な一般化に適しています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "前者・後者 — Formal anaphoric nouns 前者 (\"the former\") and 後者 (\"the latter\") used to refer back cleanly to two previously introduced items, theories, or options without bulky repetition. Introduce A と B (or A か B) → refer back with 前者は〜、後者は〜 (or 前者に対し、後者は〜).",
    "explanationKo": "前者・後者 — 앞서 제시된 두 항목·학설·대안을 장황하게 반복하지 않고 명료하게 다시 지시하는 문어 대용어(\"전자(前者) / 후자(後者)\"). 앞 문장에서 A와 B를 제시한 뒤, 後속 문장에서 前者は〜、後者は〜(또는 前者に対し、後者は〜)로 대응 서술.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u05-g352-1",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G352",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "大企業は前例にとらわれ、過度にリスクを避けるきらいがある。",
    "sourceEn": "Large organizations tend to avoid risk excessively, making innovation prone to delay.",
    "sourceKo": "대규모 조직은 지나치게 위험을 회피하는 경향이 있어 혁신이 지체되기 쉽다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜きらいがある (Include 避けるきらいがある.).",
    "instructionKo": "제시된 일본어 문장을 「〜きらいがある」 구문을 살린 목표 표현으로 재구성하세요 (동사 사전형 + きらいがある / 명사 + の + きらいがある.).",
    "expectedAnswers": [
      "大規模な組織は過度にリスクを避けるきらいがあり、革新が遅れやすい。",
      "大規模な組織は過度にリスクを避けるきらいがあり、革新が遅れやすい"
    ],
    "requiredKeyComponents": [
      "きらいがある"
    ],
    "explanationEn": "〜きらいがある — Formal evaluative critique (\"has an unfortunate tendency to / is somewhat prone to\") pointing out a subtle, undesirable bias or habit in a person, organization, or society. V(dict) + きらいがある; N + の + きらいがある (e.g., 軽視するきらいがある, 過信のきらいがある).",
    "explanationKo": "〜きらいがある — 개인·조직·사회에 바람직하지 않은 편향이나 안 좋은 경향이 엿보임을 격식 있게 지적·비판하는 표현(\"〜하는 경향이 있다 / 〜하는 감이 있다\"). 동사 사전형 + きらいがある / 명사 + の + きらいがある.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u05-g353-2",
    "level": "C1.1",
    "unitId": "c11-u05",
    "targetId": "G353",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "安全点検が適切に行われていなかった事実は、誠に遺憾に堪えません。",
    "sourceEn": "It is deeply regrettable beyond words that safety inspections were neglected for many years.",
    "sourceKo": "오랜 세월 안전 점검이 소홀히 이루어졌다는 사실은 참으로 유감을 금할 수 없다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に堪えない (Include 遺憾に堪えない.).",
    "instructionKo": "제시된 일본어 문장을 「〜に堪えない」 구문을 살린 목표 표현으로 재구성하세요 (① 見る·聞く·読む + に堪えない(차마 ~할 수 없다: 부정 평가) / ② 感謝·遺憾·同情·感激 + に堪えない(~을 금할 수 없다: 극도의 감정).).",
    "expectedAnswers": [
      "長年にわたり安全点検が怠られていたことは、まことに遺憾に堪えない。",
      "長年にわたり安全点検が怠られていたことは、まことに遺憾に堪えない"
    ],
    "requiredKeyComponents": [
      "に堪えない"
    ],
    "explanationEn": "〜に堪えない — High-formal evaluative predicate with two contrasting frames: (1) V-dict + に堪えない (\"too painful/appalling to watch/hear/read\"), and (2) Emotion-N + に堪えない (\"overwhelmed with gratitude/regret/indignation\"). ① V(dict: 見る/聞く/読む/鑑賞する) + に堪えない (negative); ② Emotion-N (感謝/感激/遺憾/同情/後悔) + に堪えない (intense emotion, positive or negative).",
    "explanationKo": "〜に堪えない — ① 동사 사전형+に堪えない(\"차마 보거나 들을 수 없을 정도로 끔찍·조악하다\")와 ② 감정 명사+に堪えない(\"감사·유감·분노를 금할 수 없다\")의 고격식 평가 표현. ① 見る·聞く·読む + に堪えない(차마 ~할 수 없다: 부정 평가) / ② 感謝·遺憾·同情·感激 + に堪えない(~을 금할 수 없다: 극도의 감정).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u06-g356-1",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G356",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "全体的に投票率が落ち込み、特に二十代に至っては30%を下回る水準となった。",
    "sourceEn": "Amid a nationwide decline in voter turnout, among those in their twenties it finally fell below 30 percent.",
    "sourceKo": "전국적으로 투표율이 하락하는 가운데, 20대에 이르러서는 마침내 30퍼센트를 밑돌았다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に至っては (Include 二十代に至っては.).",
    "instructionKo": "제시된 일본어 문장을 「〜に至っては」 구문을 살린 목표 표현으로 재구성하세요 (명사 + に至っては + [극단적·심각한 사례 서술]. 주로 앞 문장의 일반 현황 제시에 뒤따름.).",
    "expectedAnswers": [
      "全国的に投票率が低下する中、二十代に至ってはついに三割を下回った。",
      "全国的に投票率が低下する中、二十代に至ってはついに三割を下回った"
    ],
    "requiredKeyComponents": [
      "に至っては"
    ],
    "explanationEn": "〜に至っては — Spotlights an extreme, shocking, or peak example (\"when it comes to X / as for extreme case X...\") after noting a broader problem or trend. N + に至っては + [extreme/shocking fact]. Usually follows a baseline statement describing the general trend.",
    "explanationKo": "〜に至っては — 전반적인 상황·문제를 언급한 뒤, 그중에서도 특히 극단적이거나 심각한 사례 하나를 콕 집어 강조하는 문어 표현(\"〜에 이르러서는\"). 명사 + に至っては + [극단적·심각한 사례 서술]. 주로 앞 문장의 일반 현황 제시에 뒤따름.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u06-g357-2",
    "level": "C1.1",
    "unitId": "c11-u06",
    "targetId": "G357",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "その美術館には、日本国内はもとより欧米各地からも多くの鑑賞者が訪れています。",
    "sourceEn": "Many visitors come to that art museum not only from within Japan, of course, but also from across Europe and North America.",
    "sourceKo": "그 미술관에는 일본 국내는 물론이거니와 구미 각지에서도 많은 관람객이 찾아오고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜はもとより.",
    "instructionKo": "〜はもとより 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "その美術館には、日本国内はもとより欧米各地からも多くの鑑賞者が訪れている。",
      "その美術館には、日本国内はもとより欧米各地からも多くの鑑賞者が訪れている",
      "当館には国内はもとより、欧米をはじめとする海外からも多数の来館者が訪れている。"
    ],
    "requiredKeyComponents": [
      "はもとより"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "その美術館には、日本国内はもとより欧米各地からも多くの鑑賞者が訪れています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜はもとより — High-formal baseline-and-expansion pattern (\"A goes without saying, and even B as well\"), establishing A as an obvious minimum before emphasizing surprising or wider B. N + はもとより + B + も / まで(も). (Occasionally V-dict+こと+はもとより).",
    "explanationKo": "〜はもとより — 당연한 기본 대상 A는 말할 것도 없고 더 넓거나 뜻밖의 B까지 해당됨을 격조 높게 강조하는 문어 표현(\"〜은 물론이거니와\"). 명사 + はもとより + B + も / まで(も). (동사는 こと로 명사화).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u07-g361-1",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G361",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "十分な説明を欠いた突然の方針転換は、住民にとって到底受け入れがたいものです。",
    "sourceEn": "A sudden policy reversal lacking adequate explanation is completely unacceptable for residents.",
    "sourceKo": "충분한 설명이 결여된 갑작스러운 방침 전환은 주민 입장에서 도저히 받아들이기 어려운 것이다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜がたい).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜がたい).",
    "expectedAnswers": [
      "十分な説明を欠いた突然の方針転換は、住民にとって到底受け入れがたいものである。",
      "十分な説明を欠いた突然の方針転換は、住民にとって到底受け入れがたいものである",
      "事前の説明なしに行われた方針転換は、到底受け入れがたい。"
    ],
    "requiredKeyComponents": [
      "がたい"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "十分な説明を欠いた突然の方針転換は、住民にとって到底受け入れがたいものです。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜がたい — Formal literary suffix (\"hard to / impossible to bring oneself to\") expressing deep psychological, emotional, or logical difficulty/impossibility—primarily with mental/evaluative verbs. V(masu-stem) + がたい (conjugates as an i-adjective: がたく / がたかった / がたければ).",
    "explanationKo": "〜がたい — 심리적·감정적·도덕적·논리적 이유로 도저히 ~하기 어렵거나 받아들이기 불가능함을 나타내는 문어 접미사(\"〜하기 어렵다 / 도저히 〜할 수 없다\"). 동사 ます형 어간 + がたい(い형용사처럼 활용: がたく·がたかった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u07-g362-2",
    "level": "C1.1",
    "unitId": "c11-u07",
    "targetId": "G362",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "本作は観る者の胸を打ち、記憶とは何かを問い直させずにはおかない。",
    "sourceEn": "This documentary cannot fail to make viewers reflect deeply on the meaning of memory.",
    "sourceKo": "이 다큐멘터리는 관객으로 하여금 기억의 의미를 깊이 성찰하게 만들고야 만다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜ずにはおかない (Include 考えさせずにはおかない.).",
    "instructionKo": "제시된 일본어 문장을 「〜ずにはおかない」 구문을 살린 목표 표현으로 재구성하세요 (동사 ない형 어간 + ずにはおかない(する → せずにはおかない). 흔히 사역·감정 유발 동사와 결합.).",
    "expectedAnswers": [
      "このドキュメンタリーは、観る者に記憶の意味を深く考えさせずにはおかない。",
      "このドキュメンタリーは、観る者に記憶の意味を深く考えさせずにはおかない"
    ],
    "requiredKeyComponents": [
      "ずにはおかない"
    ],
    "explanationEn": "〜ずにはおかない — Formal emphatic construction (\"cannot fail to / inevitably arouses or compels\") expressing that a powerful stimulus, trait, or firm determination inevitably produces an effect or action. V(nai-stem) + ずにはおかない (する → せずにはおかない). Often used with causative/affective verbs (感動させずにはおかない, 考えさせずにはおかない).",
    "explanationKo": "〜ずにはおかない — 강렬한 자극·작품·현상이 필연적으로 특정 감동·반응을 불러일으키거나, 화자의 단호한 결의로 반드시 ~하고야 말겠다는 문어 표현(\"〜하지 않고는 배기지 못한다 / 반드시 〜하게 만든다\"). 동사 ない형 어간 + ずにはおかない(する → せずにはおかない). 흔히 사역·감정 유발 동사와 결합.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u08-g366-1",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G366",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "国際会計基準に照らし合わせて検証した結果、開示手続きは適正と判断された。",
    "sourceEn": "Judged in light of international accounting standards, our company’s information disclosure procedure was deemed appropriate.",
    "sourceKo": "국제회계기준에 비추어 당사의 정보 공시 절차는 적절하다고 판단되었다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に照らして (Include 国際会計基準に照らして.).",
    "instructionKo": "제시된 일본어 문장을 「〜に照らして」 구문을 살린 목표 표현으로 재구성하세요 (명사(기준·규정·사례) + に照らして / に照らし合わせて.).",
    "expectedAnswers": [
      "国際会計基準に照らして、当社の情報開示手続きは適切であると判断された。",
      "国際会計基準に照らして、当社の情報開示手続きは適切であると判断された"
    ],
    "requiredKeyComponents": [
      "に照らして"
    ],
    "explanationEn": "〜に照らして — Formal evaluative frame (\"in light of / measured against\") comparing a case, action, or claim against an authoritative benchmark such as a law, precedent, ethical standard, or empirical record. N + に照らして(みれば / みると) / に照らし合わせて. (N = 法律, 規則, 常識, 過去の事例, 理念).",
    "explanationKo": "〜に照らして — 법률·규정·전례·윤리 기준·경험적 사실이라는 잣대에 비추어 어떤 사안을 검증·판단함을 나타내는 격식 표현(\"〜에 비추어 / 〜에 비추어 볼 때\"). 명사(기준·규정·사례) + に照らして / に照らし合わせて.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u08-g367-2",
    "level": "C1.1",
    "unitId": "c11-u08",
    "targetId": "G367",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "三月三十一日をもちまして受付を終了し、結果は書面をもってご連絡いたします。",
    "sourceEn": "Applications will close as of March 31, and selection results will be notified in writing at a later date.",
    "sourceKo": "3월 31일을 끝으로 응모 접수를 마감하며, 심사 결과는 추후 서면으로써 통지하겠습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜をもって (Include 三月三十一日をもって and 書面をもって.).",
    "instructionKo": "제시된 일본어 문장을 「〜をもって」 구문을 살린 목표 표현으로 재구성하세요 (① 시점·행사 명사 + をもって(마감·종료·개시 선언) / ② 수단·태도 명사 + をもって(공식 수단·정중한 태도).).",
    "expectedAnswers": [
      "三月三十一日をもって応募の受付を締め切り、選考結果は後日書面をもって通知いたします。",
      "三月三十一日をもって応募の受付を締め切り、選考結果は後日書面をもって通知いたします"
    ],
    "requiredKeyComponents": [
      "をもって"
    ],
    "explanationEn": "〜をもって — High-formal particle expression with two core uses: (1) marking an official cutoff, deadline, or ceremonial closing (\"as of / with this\"), and (2) formal means or dignified manner (\"by means of / with utmost...\"). ① [Time/Date/Event-N] + をもって + 終了する / 閉店する / 退任する; ② [Means/Attitude-N] + をもって + 通知する / 歓迎する / 謝罪する.",
    "explanationKo": "〜をもって — ① 공식 종료·마감 시점(\"〜을 끝으로 / 〜부로\")과 ② 격식 있는 수단·태도(\"〜으로써 / 〜을 가지고\")를 나타내는 고격식 표현. ① 시점·행사 명사 + をもって(마감·종료·개시 선언) / ② 수단·태도 명사 + をもって(공식 수단·정중한 태도).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u09-g371-1",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G371",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "静まり返った冬の湖は、あたかも巨大な鏡であるかのように満天の星を映していました。",
    "sourceEn": "The hushed winter lake reflected the star-filled sky as though it were a giant mirror.",
    "sourceKo": "고요히 가라앉은 겨울 호수는 마치 거대한 거울인 것처럼 밤하늘 가득한 별을 비추고 있었다.",
    "instructionEn": "Convert this polite past progressive sentence into written/plain style (〜ていた).",
    "instructionKo": "이 정중 과거 진행 문장을 문어·보통체(〜ていた)로 바꾸세요.",
    "expectedAnswers": [
      "静まり返った冬の湖は、あたかも巨大な鏡であるかのように満天の星を映していた。",
      "静まり返った冬の湖は、あたかも巨大な鏡であるかのように満天の星を映していた",
      "静かな冬の湖は、まるで巨大な鏡かのように星明かりを映し出していた。"
    ],
    "requiredKeyComponents": [
      "かのように"
    ],
    "explanationEn": "〜かのように — Expressive literary and analytical simile (\"as if / as though it were...\") describing an impression or behavior that vividly resembles an UNREAL or counterfactual state. V(plain) + かのように; I-adj + かのように; Na-adj + である/な + かのように; N + (である) + かのように. Often paired with まるで / あたかも. Adnominal: 〜かのような + N.",
    "explanationKo": "〜かのように — 실제는 그렇지 않지만 마치 그러한 것처럼 생생하게 비유·묘사하는 문어 직유 표현(\"마치 〜인 것처럼 / 〜하듯이\"). 동사·い형용사 보통형 / 명사·な형용사(+である) + かのように(연체: かのような+명사). まるで·あたかも와 자주 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u09-g372-2",
    "level": "C1.1",
    "unitId": "c11-u09",
    "targetId": "G372",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "日差しが柔らかくなり、風もすっかり春めいてきて、庭の梅の花がほころび始めています。",
    "sourceEn": "The sunlight has softened, the wind has completely taken on a hint of spring, and the plum blossoms in the garden are beginning to open.",
    "sourceKo": "햇살이 부드러워지고 바람에도 완연히 봄기운이 감돌아, 정원의 매화꽃이 망울을 터뜨리기 시작하고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜めく.",
    "instructionKo": "〜めく 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "日差しが柔らかくなり、風もすっかり春めいてきて、庭の梅の花がほころび始めている。",
      "日差しが柔らかくなり、風もすっかり春めいてきて、庭の梅の花がほころび始めている",
      "二月の終わりを迎え、陽気も次第に春めいてきた。"
    ],
    "requiredKeyComponents": [
      "めいて"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "日差しが柔らかくなり、風もすっかり春めいてきて、庭の梅の花がほころび始めています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜めく — Literary verbal suffix (\"take on a hint/air/tinge of / begin to feel like\") attached to nouns to express a subtle, atmospheric emergence of a seasonal, emotional, or stylistic quality. N + めく (conjugates as a godan verb: めく / めき / めいた / めいて). Very common in past-adnominal 〜めいた + N.",
    "explanationKo": "〜めく — 명사 뒤에 붙어 어떤 계절의 기운·분위기·성격이 은은하게 감돌거나 그런 기미가 보임을 나타내는 문학적 동사화 접미사(\"〜기운이 돌다 / 〜스러운 느낌을 띠다\"). 명사 + めく(5단 동사 활용: めく·めいた·めいて). 명사 수식형 \"〜めいた + 명사\" 빈도가 매우 높음.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u10-g376-1",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G376",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "この提案は発想としては斬新だとは言えなくもないが、実行コストが極めて非現実的です。",
    "sourceEn": "While one cannot altogether deny that this proposal is innovative in concept, its implementation cost is extremely unrealistic.",
    "sourceKo": "이 제안은 발상 면에서는 참신하다고 할 수 없지도 않으나, 실행 비용이 극히 비현실적이다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜とは言えなくもない).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜とは言えなくもない).",
    "expectedAnswers": [
      "この提案は発想としては斬新だとは言えなくもないが、実行コストが極めて非現実的である。",
      "この提案は発想としては斬新だとは言えなくもないが、実行コストが極めて非現実的である",
      "発想自体は斬新だと言えないこともないが、予算面での実現性には大きな疑問が残る。"
    ],
    "requiredKeyComponents": [
      "とは言えなくもない"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "この提案は発想としては斬新だとは言えなくもないが、実行コストが極めて非現実的です。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜とは言えなくもない — Measured C1 analytical hedge (\"it is not altogether impossible to say that... / one cannot completely deny that...\") offering guarded, partial agreement with significant reservations. Plain clause (N/Na-adj + だ) + とは言えなくもない / と言えないこともない. Often followed by しかし / ただ (\"however, ...\").",
    "explanationKo": "〜とは言えなくもない — 이중 부정을 통해 상대 견해나 가설에 제한적·유보적 여지만 인정하는 고급 학술 완곡 표현(\"〜라고 말할 수 없지도 않다 / 전혀 틀린 말은 아니다\"). 보통형(명사·な형용사 + だ) + とは言えなくもない / と言えないこともない. 주로 뒤절의 しかし·ただ와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c11-u10-g377-2",
    "level": "C1.1",
    "unitId": "c11-u10",
    "targetId": "G377",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "今回の結果は一地域の事例分析に過ぎないため、全国的な一般化には慎重であるべきだ。",
    "sourceEn": "The findings of this survey are merely an analysis of a single region and cannot be directly generalized nationwide.",
    "sourceKo": "본 조사의 식견은 한 지역의 분석에 지나지 않으며, 그대로 전국에 일반화할 수는 없다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に過ぎない (Include 一地域の分析に過ぎず / に過ぎない.).",
    "instructionKo": "제시된 일본어 문장을 「〜に過ぎない」 구문을 살린 목표 표현으로 재구성하세요 (명사 / 동사 보통형 + に過ぎない. 주로 ただ·単なる·ほんの와 호응.).",
    "expectedAnswers": [
      "本調査の知見は一地域の分析に過ぎず、そのまま全国に一般化することはできない。",
      "本調査の知見は一地域の分析に過ぎず、そのまま全国に一般化することはできない"
    ],
    "requiredKeyComponents": [
      "に過ぎず"
    ],
    "explanationEn": "〜に過ぎない — Formal evaluative limit marker (\"is merely / is nothing more than\") that deflates the status, scale, or importance of X as minor, partial, or preliminary. N + に過ぎない; V(plain) + に過ぎない (often ただ〜に過ぎない / 単なる〜に過ぎない).",
    "explanationKo": "〜に過ぎない — 어떤 사실·성과·입장이 대단한 것이 아니라 그저 사소하거나 부분적·임시적 수준일 뿐임을 낮추어 평가하는 문어 표현(\"〜에 지나지 않는다 / 단지 〜일 뿐이다\"). 명사 / 동사 보통형 + に過ぎない. 주로 ただ·単なる·ほんの와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u01-g381-1",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G381",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "近年のサイバー攻撃の急増に鑑み、政府は重要インフラの防御体制を抜本的に強化する方針です。",
    "sourceEn": "In view of the rapid surge in cyberattacks in recent years, the government plans to fundamentally strengthen critical infrastructure defenses.",
    "sourceKo": "최근 사이버 공격의 급증을 감안하여, 정부는 중요 인프라의 방어 체제를 근본적으로 강화할 방침이다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜だ) while preserving 〜に鑑み.",
    "instructionKo": "〜に鑑み 구조를 유지하면서 정중체 문장을 문어·보통체(〜だ)로 전환하세요.",
    "expectedAnswers": [
      "近年のサイバー攻撃の急増に鑑み、政府は重要インフラの防御体制を抜本的に強化する方針だ。",
      "近年のサイバー攻撃の急増に鑑み、政府は重要インフラの防御体制を抜本的に強化する方針だ",
      "サイバー攻撃の急増に鑑みて、関係省庁は重要インフラの防護体制を強化する。"
    ],
    "requiredKeyComponents": [
      "に鑑み"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "近年のサイバー攻撃の急増に鑑み、政府は重要インフラの防御体制を抜本的に強化する方針です。",
        "reason": "Convert polite です to plain/formal written だ as instructed.",
        "reasonKo": "지시대로 정중형 です를 문어·보통체 だ로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜に鑑み — Very formal legislative/policy framing (\"in view of / taking sober account of\") citing a serious historical lesson, crisis, legal reality, or social condition as the weighty ground for an official measure. N(serious precedent/situation/trend) + に鑑み / に鑑みて (adverbial).",
    "explanationKo": "〜に鑑み — 중대한 과거 교훈·위기·사회 현실·법적 배경을 엄중히 거울삼아 공식 조치나 입법을 단행함을 밝히는 최고 격식 문어 표현(\"〜에 비추어 / 〜을 감안하여\"). 중대한 사안·교훈·현황 명사 + に鑑み / に鑑みて.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u01-g382-2",
    "level": "C1.2",
    "unitId": "c12-u01",
    "targetId": "G382",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "高金利が長期的に継続することを前提とすれば、企業は資金繰り管理を最優先すべきです。",
    "sourceEn": "Assuming that high interest rates continue over the long term, companies ought to give top priority to cash-flow management.",
    "sourceKo": "고금리가 장기적으로 지속된다는 것을 전제로 한다면, 기업은 자금 흐름 관리를 최우선해야 한다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜を前提とすれば).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜を前提とすれば).",
    "expectedAnswers": [
      "高金利が長期的に継続することを前提とすれば、企業は資金繰り管理を最優先すべきである。",
      "高金利が長期的に継続することを前提とすれば、企業は資金繰り管理を最優先すべきである",
      "高金利の継続を前提とすれば、企業は手元資金の管理を最優先課題とすべきだ。"
    ],
    "requiredKeyComponents": [
      "を前提とすれ"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "高金利が長期的に継続することを前提とすれば、企業は資金繰り管理を最優先すべきです。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜を前提とすれば — Formal deductive framing (\"if we take X as our premise / assuming X as a precondition\") used to construct rigorous conditional arguments, economic forecasts, and academic models. N / [Clause + こと] + を前提とすれば / を前提として / を前提とした + N (adnominal).",
    "explanationKo": "〜を前提とすれば — 특정 조건·가설·제도적 기반을 논리적 전제로 삼아 그 위에서 추론·설계·결론을 전개하는 학술·정책 구문(\"〜을 전제로 한다면 / 〜을 전제로 하여\"). 명사 / [절 + こと] + を前提とすれば(조건 전제) / を前提として(기반 전제) / を前提とした + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u02-g385-1",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G385",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "原材料費の高騰は深刻な人手不足と相まって、中小企業の収益を一段と圧迫しています。",
    "sourceEn": "Surging raw material costs, compounded by severe labor shortages, are squeezing the profits of small and medium-sized enterprises even harder.",
    "sourceKo": "원자재 가격 급등은 심각한 인력난과 맞물려 중소기업의 수익을 한층 압박하고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜と相まって.",
    "instructionKo": "〜と相まって 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "原材料費の高騰は深刻な人手不足と相まって、中小企業の収益を一段と圧迫している。",
      "原材料費の高騰は深刻な人手不足と相まって、中小企業の収益を一段と圧迫している",
      "原材料費の高騰と深刻な人手不足が相まって、中小企業の経営を圧迫している。"
    ],
    "requiredKeyComponents": [
      "と相まって"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "原材料費の高騰は深刻な人手不足と相まって、中小企業の収益を一段と圧迫しています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜と相まって — High-formal causal-synthesis pattern (\"combined synergistically with / compounded by\") expressing that Factor A and Factor B interact together to amplify an outcome far beyond either factor alone. Aは Bと相まって + [amplified outcome] / AとBとが相まって + [amplified outcome]. (A and B are nouns).",
    "explanationKo": "〜と相まって — 요인 A와 요인 B가 서로 맞물려 상승·증폭 효과를 일으킴으로써 강력한 긍정적·부정적 결과를 낳음을 나타내는 고격식 문어 표현(\"〜와 맞물려 / 〜와 어우러져\"). 명사A は 명사B と相まって + [증폭된 결과] / 명사A と 명사B (と)が相まって.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u02-g386-2",
    "level": "C1.2",
    "unitId": "c12-u02",
    "targetId": "G386",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "本学はデータ科学と倫理教育を軸に、文理融合型の新しいカリキュラムへと再編を進めています。",
    "sourceEn": "Our university is advancing a reorganization into a new interdisciplinary curriculum anchored around data science and ethics education.",
    "sourceKo": "본교는 데이터 과학과 윤리 교육을 축으로 문·이과 융합형 새 교육과정으로의 개편을 추진하고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜を軸に.",
    "instructionKo": "〜を軸に 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "本学はデータ科学と倫理教育を軸に、文理融合型の新しいカリキュラムへと再編を進めている。",
      "本学はデータ科学と倫理教育を軸に、文理融合型の新しいカリキュラムへと再編を進めている",
      "当大学はデータ科学と倫理教育を軸とした新カリキュラムへの刷新に取り組んでいる。"
    ],
    "requiredKeyComponents": [
      "を軸に"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "本学はデータ科学と倫理教育を軸に、文理融合型の新しいカリキュラムへと再編を進めています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜を軸に — Formal strategic framing (\"centered on X as its strategic axis / backbone\") identifying the core pillar around which a long-term policy, reform, theory, or business portfolio is structured. N + を軸に(して) / を軸として (adverbial); N + を軸とした / を軸とする + N (adnominal).",
    "explanationKo": "〜を軸に — 정책·개혁·전략·이론·사업 체계가 돌아가는 핵심 중심축(뼈대)을 제시하는 격식 표현(\"〜을 축으로 / 〜을 중심축으로 삼아\"). 명사 + を軸に(して) / を軸として / 명사 + を軸とした·とする + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u03-g389-1",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G389",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "この若手研究者が提示した学際的手法は、まさに国際的な注目に値する成果です。",
    "sourceEn": "The interdisciplinary methodology presented by this young researcher is an achievement truly worthy of international attention.",
    "sourceKo": "이 젊은 연구자가 제시한 학제적 방법론은 실로 국제적인 주목을 받을 만한 성과이다.",
    "instructionEn": "Elevate this polite sentence into formal academic/editorial register ending in 〜である (〜に値する (calibrated evaluation of worthiness)).",
    "instructionKo": "이 정중체 문장을 학술·사설 격식체(〜である)로 격상하세요 (〜に値する (calibrated evaluation of worthiness)).",
    "expectedAnswers": [
      "この若手研究者が提示した学際的手法は、まさに国際的な注目に値する成果である。",
      "この若手研究者が提示した学際的手法は、まさに国際的な注目に値する成果である",
      "若手研究者によるこの学際的な研究手法は、国際的な注目と評価に値する。"
    ],
    "requiredKeyComponents": [
      "に値する"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "この若手研究者が提示した学際的手法は、まさに国際的な注目に値する成果です。",
        "reason": "Elevate polite です to formal written である.",
        "reasonKo": "정중형 です가 아니라 문어 격식체 である로 격상해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜に値する (calibrated evaluation of worthiness) — Formal evaluative predicate (\"is worthy of / deserves / merits\") judging whether a person, achievement, critique, or work reaches the high standard required to merit praise, attention, trust, or criticism. N(evaluative noun: 称賛, 注目, 評価, 信頼, 検討, 批判) + に値する / に値しない; V(dict) + に値する (e.g., 見るに値する, 議論するに値する).",
    "explanationKo": "〜に値する (calibrated evaluation of worthiness) — 어떤 업적·작품·현상·인물이 칭찬·주목·신뢰·비판 등의 높은 평가를 받을 만한 충분한 가치가 있음을 격식 있게 판정하는 표현(\"〜할 가치가 있다 / 〜을 받을 만하다\"). 평가 명사(称賛·注目·信頼·検討·批判 등) + に値する / 동사 사전형 + に値する. 부정: 〜に値しない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u03-g390-2",
    "level": "C1.2",
    "unitId": "c12-u03",
    "targetId": "G390",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "今回の合併には大きな成長余地がある一方、当面の現場混乱が避けられないことは否めない。",
    "sourceEn": "Although the merger will greatly expand market scale, short-term operational confusion is undeniable.",
    "sourceKo": "합병으로 시장 규모는 크게 확대되지만, 단기적인 업무 혼란은 부인할 수 없다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜は否めない (Include 混乱は否めない / ことは否めない.).",
    "instructionKo": "제시된 일본어 문장을 「〜は否めない」 구문을 살린 목표 표현으로 재구성하세요 (명사 + は否めない / [보통형 절] + ことは否めない / 〜という感(印象)は否めない.).",
    "expectedAnswers": [
      "合併により市場規模は大きく拡大するものの、短期的な業務の混乱は否めない。",
      "合併により市場規模は大きく拡大するものの、短期的な業務の混乱は否めない"
    ],
    "requiredKeyComponents": [
      "は否めない"
    ],
    "explanationEn": "〜は否めない — Formal analytical predicate (\"one cannot deny that / it is undeniable that\") making a sober, reluctant admission of an inconvenient flaw, risk, or negative reality. N + は否めない / [Plain clause] + ことは否めない / との印象は否めない / 感は否めない.",
    "explanationKo": "〜は否めない — 불편한 결함·한계·위험이나 부정적 사실이 존재함을 객관적이고 냉정하게 인정할 수밖에 없음을 나타내는 격식 평가 표현(\"〜임은 부인할 수 없다\"). 명사 + は否めない / [보통형 절] + ことは否めない / 〜という感(印象)は否めない.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u04-g393-1",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G393",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "長期的な観察データは、早期の二言語環境が認知的柔軟性を高めることを示唆しています。",
    "sourceEn": "Long-term observational data suggests that an early bilingual environment enhances cognitive flexibility.",
    "sourceKo": "장기적인 관찰 데이터는 조기 이중언어 환경이 인지적 유연성을 높인다는 것을 시사하고 있다.",
    "instructionEn": "Convert this polite sentence into formal/plain written style (〜ている) preserving 〜を示唆する.",
    "instructionKo": "〜を示唆する 구조를 유지하며 정중체(〜ています)를 문어·보통체(〜ている)로 바꾸세요.",
    "expectedAnswers": [
      "長期的な観察データは、早期の二言語環境が認知的柔軟性を高めることを示唆している。",
      "長期的な観察データは、早期の二言語環境が認知的柔軟性を高めることを示唆している",
      "長期観察の結果、早期の二言語環境が認知的柔軟性の向上に寄与することが示唆された。"
    ],
    "requiredKeyComponents": [
      "を示唆"
    ],
    "constraintMismatchPatterns": [
      {
        "pattern": "長期的な観察データは、早期の二言語環境が認知的柔軟性を高めることを示唆しています。",
        "reason": "Convert polite 〜ています to plain/written 〜ている.",
        "reasonKo": "정중형 〜ています를 보통·문어체 〜ている로 전환해야 합니다.",
        "category": "register"
      }
    ],
    "explanationEn": "〜を示唆する — High-formal scholarly predicate (\"suggests / indicates / implies\") expressing that empirical data, textual clues, or trends point meaningfully toward a hypothesis without overclaiming absolute proof. N(data/result/evidence) は [Clause + こと / N] + を示唆する / を示唆している.",
    "explanationKo": "〜を示唆する — 데이터·문헌·현상이 어떤 가설이나 가능성을 유력하게 암시·지시함을 과장 없이 객관적으로 밝히는 학술 핵심 동사(\"〜을 시사하다\"). 명사(연구결과·데이터·경향) は [명사 / 보통형+こと] + を示唆する / を示唆している.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u04-g394-2",
    "level": "C1.2",
    "unitId": "c12-u04",
    "targetId": "G394",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "既存の理論枠組みは欧米の事例に依拠しているため、非西洋地域からの再検証が求められる。",
    "sourceEn": "Conventional theory relies heavily on Western historical cases, and it is necessary to incorporate comparative perspectives with Asia.",
    "sourceKo": "기존 이론은 서구의 역사적 사례에 강하게 의거하고 있어, 아시아권과의 비교 관점을 도입할 필요가 있다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜に依拠する (Include に強く依拠している / に依拠している.).",
    "instructionKo": "제시된 일본어 문장을 「〜に依拠する」 구문을 살린 목표 표현으로 재구성하세요 (명사(이론·사료·원리·체계) + に依拠する / に依拠している / に依拠した + 명사.).",
    "expectedAnswers": [
      "従来の理論は西洋の歴史的事例に強く依拠しており、アジア圏との比較視点を取り入れる必要がある。",
      "従来の理論は西洋の歴史的事例に強く依拠しており、アジア圏との比較視点を取り入れる必要がある"
    ],
    "requiredKeyComponents": [
      "に依拠する"
    ],
    "explanationEn": "〜に依拠する — High-formal academic verb (\"rest on / rely upon / be grounded in\") indicating that a theory, argument, legal ruling, or system depends fundamentally on a specific source, paradigm, or principle. N(theory / source / premise / authority) + に依拠する / に依拠している / に依拠した + N.",
    "explanationKo": "〜に依拠する — 이론·논증·법적 해석·제도가 특정 원리·사료·전제 체계에 근본적으로 기대어 성립함을 나타내는 최고 격식 학술 표현(\"〜에 의거하다 / 〜에 의존·기반하다\"). 명사(이론·사료·원리·체계) + に依拠する / に依拠している / に依拠した + 명사.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u05-g397-1",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G397",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "シンガポール拠点の開設を皮切りとして、同社は東南アジア各地へ事業を次々と拡大した。",
    "sourceEn": "Starting with the establishment of its Singapore branch, the company expanded successively into countries across Southeast Asia.",
    "sourceKo": "그 회사는 싱가포르 지사 설립을 시작으로 동남아시아 각국으로 잇따라 진출했다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜を皮切りに (Include 設立を皮切りに.).",
    "instructionKo": "제시된 일본어 문장을 「〜を皮切りに」 구문을 살린 목표 표현으로 재구성하세요 (명사(첫 지점·첫 사례) + を皮切りに(して) / を皮切りとして + [연쇄적 확산 서술].).",
    "expectedAnswers": [
      "同社はシンガポール支社の設立を皮切りに、東南アジア各国へ相次いで進出した。",
      "同社はシンガポール支社の設立を皮切りに、東南アジア各国へ相次いで進出した"
    ],
    "requiredKeyComponents": [
      "を皮切りに"
    ],
    "explanationEn": "〜を皮切りに — Formal narrative/journalistic pattern (\"starting with X as the opening move, followed by a cascade of similar events\") depicting a first milestone that triggers an expanding series. N + を皮切りに(して) / を皮切りとして + [series of subsequent events: 次々と / 全国各地で / 拡大した].",
    "explanationKo": "〜を皮切りに — 첫 번째 사건·공연·지점을 시발점으로 삼아 유사한 행보나 현상이 잇따라 연쇄적으로 확산됨을 나타내는 문어 표현(\"〜을 시작으로 / 〜을 필두로 하여 잇따라\"). 명사(첫 지점·첫 사례) + を皮切りに(して) / を皮切りとして + [연쇄적 확산 서술].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u05-g398-2",
    "level": "C1.2",
    "unitId": "c12-u05",
    "targetId": "G398",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "深刻な干ばつの影響で、地域の農家は作付け規模の縮小を余儀なくされた。",
    "sourceEn": "Due to the prolonged drought, farmers in this region were forced to abandon part of this year’s harvest.",
    "sourceKo": "장기적인 가뭄으로 인해 이 지역 농가는 올해 수확의 일부 포기를 피할 수 없게 되었다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜を余儀なくされる (Include を余儀なくされた.).",
    "instructionKo": "제시된 일본어 문장을 「〜を余儀なくされる」 구문을 살린 목표 표현으로 재구성하세요 (원치 않는 조치 명사(撤退·閉鎖·変更·避難 등) + を余儀なくされる / を余儀なくされた. 사역형: 〜を余儀なくさせる.).",
    "expectedAnswers": [
      "長期的な干ばつにより、この地域の農家は今年の収穫の一部断念を余儀なくされた。",
      "長期的な干ばつにより、この地域の農家は今年の収穫の一部断念を余儀なくされた"
    ],
    "requiredKeyComponents": [
      "を余儀なくされ"
    ],
    "explanationEn": "〜を余儀なくされる — High-formal passive institutional predicate (\"be forced into / be compelled to accept\") stating that severe external pressures leave an organization, community, or person with no alternative but an unwelcome outcome. N(unwelcome action/situation: 撤退, 閉鎖, 変更, 避難, 中止) + を余儀なくされる / を余儀なくされた. Active causative: 〜を余儀なくさせる (\"force someone into...\").",
    "explanationKo": "〜を余儀なくされる — 재해·경기 침체·규제 등 불가항력적 외부 압박으로 인해 원치 않는 조치나 처지를 어쩔 수 없이 감수하게 됨을 나타내는 고격식 수동 표현(\"〜을 피할 수 없게 되다 / 〜을 강요받다\"). 원치 않는 조치 명사(撤退·閉鎖·変更·避難 등) + を余儀なくされる / を余儀なくされた. 사역형: 〜を余儀なくさせる.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u06-g401-1",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G401",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "透明性の高い説明責任なくしては、公的機関への信頼回復はあり得ない。",
    "sourceEn": "Without transparent accountability, public trust in institutions can never be restored.",
    "sourceKo": "투명한 설명 책임 없이는 공공 기관에 대한 시민의 신뢰는 결코 회복할 수 없다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜なくして〜ない (Include 説明責任なくして.).",
    "instructionKo": "제시된 일본어 문장을 「〜なくして〜ない」 구문을 살린 목표 표현으로 재구성하세요 (명사 + なくして(は) + [부정·불가능 서술어: 〜ない / あり得ない / 成り立たない].).",
    "expectedAnswers": [
      "透明な説明責任なくして、公的機関に対する市民の信頼は決して回復できない。",
      "透明な説明責任なくして、公的機関に対する市民の信頼は決して回復できない"
    ],
    "requiredKeyComponents": [
      "なくして"
    ],
    "explanationEn": "〜なくして〜ない — High-formal rhetorical absolute-condition frame (\"without X, Y is utterly impossible / cannot come into being\") asserting that foundational principle or condition X is indispensable to Y. N + なくして(は) + [negative potential / impossibility: 〜ない / 〜できない / あり得ない / 成り立たない].",
    "explanationKo": "〜なくして〜ない — 근본적 전제·가치 X 없이는 Y라는 성과나 상태가 결코 성립할 수 없음을 장중하고 힘 있게 선언하는 문어 절대 조건 표현(\"〜 없이는 〜할 수 없다\"). 명사 + なくして(は) + [부정·불가능 서술어: 〜ない / あり得ない / 成り立たない].",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u06-g402-2",
    "level": "C1.2",
    "unitId": "c12-u06",
    "targetId": "G402",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "多様な意見がぶつかり合うからこそ、他者への敬意こそが不可欠なのだ。",
    "sourceEn": "Precisely because opinions differ greatly, mutual respect is the unshakeable cornerstone that sustains democracy.",
    "sourceKo": "의견이 크게 다르기 때문에야말로 서로에 대한 경의야말로 민주주의를 지탱하는 흔들리지 않는 초석이 된다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜こそ (Include からこそ and こそ.).",
    "instructionKo": "제시된 일본어 문장을 「〜こそ」 구문을 살린 목표 표현으로 재구성하세요 (명사 + こそ(が/を 대체, こそが 가능) / 절 + からこそ(\"바로 ~하기 때문에\") / 동사 ば형 + こそ(\"바로 ~하기에\").).",
    "expectedAnswers": [
      "意見が大きく異なるからこそ、互いへの敬意こそが民主主義を支える揺るぎない礎となる。",
      "意見が大きく異なるからこそ、互いへの敬意こそが民主主義を支える揺るぎない礎となる"
    ],
    "requiredKeyComponents": [
      "こそ"
    ],
    "explanationEn": "〜こそ — High-impact emphatic focus particle (\"precisely X / it is X above all / precisely because...\") that spotlights the single decisive element, motive, or condition in an argument or heartfelt message. N + こそ (replaces が/を; follows に/で/へ: 今こそ, 信頼こそが); Clause + からこそ (\"precisely because...\"); V(ba-form) + こそ (\"precisely if/when...\").",
    "explanationKo": "〜こそ — 문장 안에서 다른 무엇도 아닌 바로 그 핵심 요소·이유·조건을 단호하게 강조·부각하는 계조사(\"바로 〜야말로 / 〜하기 때문에야말로 / 〜하면야말로\"). 명사 + こそ(が/を 대체, こそが 가능) / 절 + からこそ(\"바로 ~하기 때문에\") / 동사 ば형 + こそ(\"바로 ~하기에\").",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u07-g405-1",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G405",
    "kind": "register",
    "derivationKind": "authored_contextual",
    "sourceJa": "古寺の庭に、楓の葉があたかも紅の雪が舞い落ちるかのごとく静かに散り敷いていました。",
    "sourceEn": "In the courtyard of the ancient temple, maple leaves were silently scattering as though crimson snow were drifting down.",
    "sourceKo": "고찰의 뜰에 단풍잎이 마치 붉은 눈이 흩날려 내리는 듯이 고요히 떨어져 깔리고 있었다.",
    "instructionEn": "Convert this polite past progressive sentence into written/plain style (〜ていた).",
    "instructionKo": "이 정중 과거 진행 문장을 문어·보통체(〜ていた)로 바꾸세요.",
    "expectedAnswers": [
      "古寺の庭に、楓の葉があたかも紅の雪が舞い落ちるかのごとく静かに散り敷いていた。",
      "古寺の庭に、楓の葉があたかも紅の雪が舞い落ちるかのごとく静かに散り敷いていた",
      "夕風に吹かれた紅葉が、あたかも紅の雪が舞うかのごとく境内を彩っていた。"
    ],
    "requiredKeyComponents": [
      "かのごとく"
    ],
    "explanationEn": "〜かのごとく / 〜かのごとき (literary simile) — Elevated classical literary simile (\"as if / as though it were...\") modifying verbs (〜かのごとく) or nouns (〜かのごとき) with dramatic poetic intensity and stately cadence. Plain clause (N + である / N directly) + かのごとく (adverbial, modifying verb/clause); + かのごとき + N (adnominal, modifying noun). Often paired with あたかも.",
    "explanationKo": "〜かのごとく / 〜かのごとき (literary simile) — 고전 문어의 품격과 강렬한 시적·극적 울림을 담아 반사실적 비유를 전개하는 최고 격식 직유 표현(\"마치 〜인 듯이 / 〜인 양\"). 보통형(명사+である 또는 명사 직접) + かのごとく(부사적) / かのごとき + 명사(연체수식). 주로 あたかも와 호응.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u07-g406-2",
    "level": "C1.2",
    "unitId": "c12-u07",
    "targetId": "G406",
    "kind": "conditional",
    "derivationKind": "authored_contextual",
    "sourceJa": "猫は無言のまま、少し分けてくれと言わんばかりにサンドイッチをじっと見つめていた。",
    "sourceEn": "Without making a sound, the alley cat stared at my sandwich with an earnest look as if about to say, \"Share a bite with me.\"",
    "sourceKo": "뒷골목 고양이는 소리도 내지 않고, 한 입 나눠 달라고 말하려는 듯한 진지한 눈빛으로 내 샌드위치를 바라보았다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜と言わんばかりに (Include と言わんばかり.).",
    "instructionKo": "제시된 일본어 문장을 「〜と言わんばかりに」 구문을 살린 목표 표현으로 재구성하세요 (보통형·명령형·인용 발화 + と言わんばかりに(부사적) / と言わんばかりの + 명사(顔·態度·目つき 등).).",
    "expectedAnswers": [
      "路地裏の猫は声も立てず、一口分けてくれと言わんばかりの真剣な目つきで私のサンドイッチを見つめた。",
      "路地裏の猫は声も立てず、一口分けてくれと言わんばかりの真剣な目つきで私のサンドイッチを見つめた"
    ],
    "requiredKeyComponents": [
      "と言わんばかり"
    ],
    "explanationEn": "〜と言わんばかりに — Vivid narrative/journalistic expression (\"as if about to say / with a look/gesture that all but screamed...\") depicting someone’s facial expression, posture, or action that conveys an unspoken message unmistakably. Plain clause / imperative / quoted speech (N + だ is optional) + と言わんばかりに (adverbial) / と言わんばかりの + N (adnominal, e.g., 顔, 態度, 目つき).",
    "explanationKo": "〜と言わんばかりに — 말로 직접 꺼내지는 않았지만 표정·눈빛·태도·행동만으로도 마치 그렇게 말하려는 듯한 속내나 기세가 역력히 드러남을 생생하게 묘사하는 표현(\"마치 〜라고 말하려는 듯이 / 〜라는 듯\"). 보통형·명령형·인용 발화 + と言わんばかりに(부사적) / と言わんばかりの + 명사(顔·態度·目つき 등).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u08-g409-1",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G409",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "【常体】アップデート完了したよ、もう使える！ 【敬語】システム更新が完了いたしましたので、通常通りご利用いただけます。",
    "sourceEn": "[To a colleague] The system update is done! It works normally now, so check it out. [To customers] The system update has been completed. You may now use our services as usual.",
    "sourceKo": "[동료에게] 시스템 업데이트 끝났어. 이제 평소대로 쓸 수 있으니까 확인해 봐. [고객에게] 시스템 업데이트가 완료되었습니다. 현재 정상적으로 서비스를 이용하실 수 있습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 常体・敬体・敬語切替 (Produce one natural plain version and one high-formal keigo version.).",
    "instructionKo": "제시된 일본어 문장을 「常体・敬体・敬語切替」 구문을 살린 목표 표현으로 재구성하세요 (① 문어 통일 원칙: 논문·사설은 だ·である체, 안내문·서신은 です·ます체로 일관 유지 / ② 구어 전략적 전환: 기본 정중·경어 축을 지키되 독백·감탄·공식 선언 시 의도적 수위 조절.).",
    "expectedAnswers": [
      "【同僚宛て】システムの更新が終わったよ。もう普通に使えるから確認してね。【顧客宛て】システム更新が完了いたしました。現在、通常通りサービスをご利用いただけます。",
      "【同僚宛て】システムの更新が終わったよ。もう普通に使えるから確認してね。【顧客宛て】システム更新が完了いたしました。現在、通常通りサービスをご利用いただけます"
    ],
    "requiredKeyComponents": [
      "常体"
    ],
    "explanationEn": "常体・敬体・敬語切替 — C1.2 pragmatic mastery of intentional register shifting across 常体 (plain だ・である), 敬体 (polite です・ます), and 敬語 (keigo)—knowing both WHEN consistency is mandatory and WHEN strategic shifts create intimacy, authority, or dramatic effect. ① Written Unity Rule: commit to だ・である体 (academic/editorial) OR です・ます体 (essays/guides/letters). ② Spoken Strategic Shift: anchor in です・ます + keigo, using selective plain soliloquy (なるほど、そういうことか) or elevated keigo at formal turns without breaking respect.",
    "explanationKo": "常体・敬体・敬語切替 — 보통체(だ·である), 정중체(です·ます), 경어(존경·겸양·정중어)를 상황·청중·담화 목적에 따라 의도적으로 전환하거나 일관 유지하는 C1.2 문체 운용 원리. ① 문어 통일 원칙: 논문·사설은 だ·である체, 안내문·서신은 です·ます체로 일관 유지 / ② 구어 전략적 전환: 기본 정중·경어 축을 지키되 독백·감탄·공식 선언 시 의도적 수위 조절.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u08-g410-2",
    "level": "C1.2",
    "unitId": "c12-u08",
    "targetId": "G410",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "せっかくお誘いいただいたのに申し訳ございません。来週木曜日はあいにく外せない予定があり、もしよろしければ再来週にお目にかかれれば幸いです。",
    "sourceEn": "Professor, thank you very much for inviting me to dinner. It is such a kind invitation, yet unfortunately next Thursday overlaps with a deadline, so it looks difficult for me to attend. If you do not mind, might we reschedule for sometime the week after next?",
    "sourceKo": "교수님, 식사에 초대해 주셔서 감사합니다. 모처럼의 초대이신데 다음 주 목요일은 공교롭게도 마감이 겹쳐 찾아뵙기 어려울 것 같습니다. 괜찮으시다면 다다음 주쯤 다시 시간을 내어 주실 수 있으실까요?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 場に応じた表現選択 (Include gratitude (お誘いいただき), polite apology/regret (あいにく / せっかく…のに), and alternative proposal.).",
    "instructionKo": "제시된 일본어 문장을 「場に応じた表現選択」 구문을 살린 목표 표현으로 재구성하세요 (발화 전 4축 점검: ① 관계(내외·상하·친소), ② 장소(사적·공적·의전), ③ 체면 부담도(의뢰·거절·지적·사과), ④ 매체(구어·이메일·공문서).).",
    "expectedAnswers": [
      "先生、お食事にお誘いいただきありがとうございます。せっかくのお誘いなのですが、来週木曜日はあいにく締切が重なっておりまして、伺うことが難しそうです。もし差し支えなければ、再来週あたりに改めてお時間をいただけますでしょうか。",
      "先生、お食事にお誘いいただきありがとうございます。せっかくのお誘いなのですが、来週木曜日はあいにく締切が重なっておりまして、伺うことが難しそうです。もし差し支えなければ、再来週あたりに改めてお時間をいただけますでしょうか"
    ],
    "requiredKeyComponents": [
      "差し支えなければ"
    ],
    "explanationEn": "場に応じた表現選択 — Selecting the socially optimal Japanese wording for the exact TPO (Time, Place, Occasion) and interpersonal relationship—balancing directness vs. indirectness, lexical formality (wago vs. kango), and face-saving tact. Evaluate 4 axes before speaking/writing: (1) Relationship (uchi/soto, vertical/horizontal), (2) Setting (private/public/ceremonial), (3) Face threat (request, refusal, critique, apology), (4) Medium (spoken, email, official document).",
    "explanationKo": "場に応じた表現選択 — 시간·장소·상황(TPO)과 상대와의 관계에 따라 직설/완곡 수위, 화어/한자어 선택, 체면 배려 표현을 가장 적절하게 골라 쓰는 C1.2 화용 운용 능력. 발화 전 4축 점검: ① 관계(내외·상하·친소), ② 장소(사적·공적·의전), ③ 체면 부담도(의뢰·거절·지적·사과), ④ 매체(구어·이메일·공문서).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u09-g413-1",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G413",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "環境報告書を要約すると、排出量の削減と老朽送電網の更新という二点が最重要課題となる。",
    "sourceEn": "Summarizing the contents of the forty-page environmental report, it boils down to two points: accelerating emissions cuts and modernizing aging power grids.",
    "sourceKo": "40쪽에 달하는 환경 보고서의 내용을 요약하면, 배출 감축 가속화와 노후 송전망 쇄신이라는 두 가지로 집약된다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜を要約すると (Include を要約すると.).",
    "instructionKo": "제시된 일본어 문장을 「〜を要約すると」 구문을 살린 목표 표현으로 재구성하세요 (명사 / [내용] + を要約すると、〜となる / 〜の[숫자]点に集約される.).",
    "expectedAnswers": [
      "四十頁にわたる環境報告書の内容を要約すると、排出削減の加速と老朽化した送電網の刷新という二点に集約される。",
      "四十頁にわたる環境報告書の内容を要約すると、排出削減の加速と老朽化した送電網の刷新という二点に集約される"
    ],
    "requiredKeyComponents": [
      "を要約すると"
    ],
    "explanationEn": "〜を要約すると — Formal information-mediation framing (\"to summarize X / summarizing the main point of X...\") used to condense multi-speaker discussions, lengthy reports, or foreign-language sources into concise, neutral Japanese. N / [Clause + 内容] + を要約すると、〜となる / 〜ということになる / 〜の三点に集約される.",
    "explanationKo": "〜を要約すると — 긴 보고서·복잡한 회의 논의·외부 자료의 핵심 골자를 객관적이고 간결하게 압축해 전달하는 정보 매개 도입 표현(\"〜을 요약하면\"). 명사 / [내용] + を要約すると、〜となる / 〜の[숫자]点に集約される.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u09-g414-2",
    "level": "C1.2",
    "unitId": "c12-u09",
    "targetId": "G414",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "取引先からの連絡は、納期を調整できれば契約を更新したいという趣旨でした。",
    "sourceEn": "The email from the other party was to the effect that they wish to renew the contract if the delivery schedule can be partially adjusted.",
    "sourceKo": "상대방의 이메일은 납기를 일부 조정할 수 있다면 계약을 갱신하고 싶다는 취지였습니다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 〜という趣旨である (Include という趣旨.).",
    "instructionKo": "제시된 일본어 문장을 「〜という趣旨である」 구문을 살린 목표 표현으로 재구성하세요 ([핵심 내용 보통형] + という趣旨である / という趣旨の説明を行った.).",
    "expectedAnswers": [
      "先方からのメールは、納期を一部調整できれば契約を更新したいという趣旨でございました。",
      "先方からのメールは、納期を一部調整できれば契約を更新したいという趣旨でございました"
    ],
    "requiredKeyComponents": [
      "という趣旨"
    ],
    "explanationEn": "〜という趣旨である — Formal mediation predicate (\"the purport/intent/gist is that...\") accurately conveying the underlying purpose or core message of a law, speech, proposal, or diplomatic statement without quoting verbatim. [Core message in plain form] + という趣旨である / という趣旨の発言をした / の趣旨に沿う.",
    "explanationKo": "〜という趣旨である — 법령·성명·연설·제안서의 문자 그대로의 인용이 아니라 그 핵심 취지·의도를 객관적으로 정리해 전달하는 격식 매개 표현(\"〜라는 취지이다\"). [핵심 내용 보통형] + という趣旨である / という趣旨の説明を行った.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u10-g417-1",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G417",
    "kind": "voice",
    "derivationKind": "authored_contextual",
    "sourceJa": "行政のデジタル化をめぐっては利便性が増す一方、情報格差の拡大は否めない。この課題に対し、誰もが取り残されない支援策を軸に制度設計を見直すことが求められる。",
    "sourceEn": "Regarding the digitalization of administrative procedures, while convenience increases dramatically, concerns that the digital divide is widening—particularly among older residents—are undeniable. In response to these challenges, not stopping at mere system deployment, establishing support structures accessible to everyone is an urgent task. Going forward, anchored around integrating in-person consultation with online portals, the construction of inclusive public services is called for.",
    "sourceKo": "행정 절차의 디지털화를 둘러싸고는 편의성이 비약적으로 높아지는 한편, 고령층을 중심으로 정보 격차가 확대될 우려는 부인할 수 없다. 이러한 과제에 대해 단순한 시스템 도입에 그치지 않고 누구나 이용하기 쉬운 지원 체계 정비가 시급하다. 향후에는 대면 상담과 온라인 창구의 융합을 축으로 포용적 공공 서비스 구축이 요구된다.",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 総合談話運用 (Integrate をめぐって, こうした/この, and が求められる.).",
    "instructionKo": "제시된 일본어 문장을 「総合談話運用」 구문을 살린 목표 표현으로 재구성하세요 (C1.2 4단계 담화 설계: ① 문제 제기(をめぐって·に鑑み) → ② 요인 종합(と相まって·を軸に) → ③ 균형 검증(は否めない·とは言い難い) → ④ 원칙 결론(なくして〜ない·が求められる).).",
    "expectedAnswers": [
      "行政手続きのデジタル化をめぐっては、利便性が飛躍的に高まる一方で、高齢層を中心に情報格差が広がる懸念は否めない。こうした課題に対し、単なるシステム導入にとどまらず、誰もが利用しやすい支援体制の整備が急務である。今後は、対面相談とオンライン窓口の融合を軸に、包摂的な公共サービスの構築が求められる。",
      "行政手続きのデジタル化をめぐっては、利便性が飛躍的に高まる一方で、高齢層を中心に情報格差が広がる懸念は否めない。こうした課題に対し、単なるシステム導入にとどまらず、誰もが利用しやすい支援体制の整備が急務である。今後は、対面相談とオンライン窓口の融合を軸に、包摂的な公共サービスの構築が求められる"
    ],
    "requiredKeyComponents": [
      "をめぐって"
    ],
    "explanationEn": "総合談話運用 — Orchestrating macro-level Japanese discourse across full multi-paragraph texts: thesis framing (〜において・〜をめぐって), layered argumentation (〜のみならず・〜と相まって), counter-evaluation (〜は否めない・〜とは言い難い), and authoritative resolution (〜にほかならない・〜が求められる). 4-Move C1.2 Architecture: ① Problem Framing (〜をめぐって / 〜に鑑み) → ② Analytical Synthesis (〜と相まって / 〜を軸に) → ③ Nuanced Counter-Check (〜は否めない / 〜とは言い難い) → ④ Principled Conclusion (〜なくして〜ない / 〜が求められる).",
    "explanationKo": "総合談話運用 — 단문 수준을 넘어 여러 문단의 완결된 텍스트 전체를 논리적 결속·다면 평가·수사적 종결로 일관되게 구축하는 C1.2 종합 담화 설계 능력. C1.2 4단계 담화 설계: ① 문제 제기(をめぐって·に鑑み) → ② 요인 종합(と相まって·を軸に) → ③ 균형 검증(は否めない·とは言い難い) → ④ 원칙 결론(なくして〜ない·が求められる).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "tr31-c12-u10-g418-2",
    "level": "C1.2",
    "unitId": "c12-u10",
    "targetId": "G418",
    "kind": "pragmatic",
    "derivationKind": "authored_contextual",
    "sourceJa": "追加機能の実装に伴い、公開が一週間ほど遅れる可能性がございます。社内で再検討の上、改めてご相談させていただけますでしょうか。",
    "sourceEn": "Regarding the additional feature you requested, there is a risk that implementing it could push back the release schedule by about one week. As we would like to examine the details carefully with our development division, might we have some time to consult with you again regarding priorities?",
    "sourceKo": "요청하신 추가 기능에 관해서는 구현 과정에서 공개 일정이 일주일가량 미루어질 우려가 있습니다. 개발 부서와도 세부 사항을 면밀히 검토하고자 하오니, 우선순위에 대해 다시 협의할 시간을 내어 주실 수 있으시겠습니까?",
    "instructionEn": "Reformulate this Japanese sentence into the target phrasing using 文脈依存の総合談話運用 (perspective × modality × keigo integration) (Coordinate uchi-soto, hedged modality (恐れ / 見込み / 可能性), and formal keigo.).",
    "instructionKo": "제시된 일본어 문장을 「文脈依存の総合談話運用 (perspective × modality × keigo integration)」 구문을 살린 목표 표현으로 재구성하세요 (모든 발화에서 세 축을 동시 정렬: ① 시점 축(공감 주체·수수·수동 일치) × ② 양태 축(확신·완곡·근거 수위) × ③ 경어 축(우치·소토 및 존경·겸양 방향).).",
    "expectedAnswers": [
      "ご要望の追加機能につきましては、実装にあたり公開日程が一週間ほど後ろ倒しになる恐れがございます。開発部門とも詳細を精査いたしたく存じますので、優先順位について改めてご相談のお時間を頂戴できますでしょうか。",
      "ご要望の追加機能につきましては、実装にあたり公開日程が一週間ほど後ろ倒しになる恐れがございます。開発部門とも詳細を精査いたしたく存じますので、優先順位について改めてご相談のお時間を頂戴できますでしょうか"
    ],
    "requiredKeyComponents": [
      "お時間を頂戴"
    ],
    "explanationEn": "文脈依存の総合談話運用 (perspective × modality × keigo integration) — Integrated C1.2 real-time orchestration of Japanese perspective (empathy/benefactives/voice), epistemic modality (certainty/hedging/evidentiality), and keigo register (uchi-soto/social stance) within a single complex interaction. Three simultaneous alignments in every utterance: ① Perspective Axis (who is the empathetic anchor? くれる/もらう/passive/Ø); ② Modality Axis (how certain/direct? 〜と思われる/〜かねない/〜に違いない); ③ Keigo Axis (uchi vs. soto + politeness tier).",
    "explanationKo": "文脈依存の総合談話運用 (perspective × modality × keigo integration) — 하나의 복합 담화 안에서 시점(수수·수동·제로 주체), 인식 양태(확신·유보·전문), 경어(우치·소토·사회적 거리)의 세 축을 동시에 정합적으로 조율하는 C1.2 최상위 통합 담화 운용. 모든 발화에서 세 축을 동시 정렬: ① 시점 축(공감 주체·수수·수동 일치) × ② 양태 축(확신·완곡·근거 수위) × ③ 경어 축(우치·소토 및 존경·겸양 방향).",
    "provenance": "bunsho_31_supplementary"
  }
];

export const BUNSHO_31_MORPHOLOGICAL_TRANSFORMATION_BANK: SentenceTransformationItem[] = [
  {
    "id": "mconj-v-v-taberu-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "食べる（たべる）",
    "sourceEn": "to eat (ichidan verb)",
    "sourceKo": "먹다 (ichidan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "食べます",
      "たべます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "食べる (たべる) → 食べます (たべます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "食べる (たべる) → 食べます (たべます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-taberu-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "食べる（たべる）",
    "sourceEn": "to eat (ichidan verb)",
    "sourceKo": "먹다 (ichidan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "食べません",
      "たべません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "食べる (たべる) → 食べません (たべません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "食べる (たべる) → 食べません (たべません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-taberu-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "食べる（たべる）",
    "sourceEn": "to eat (ichidan verb)",
    "sourceKo": "먹다 (ichidan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "食べました",
      "たべました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "食べる (たべる) → 食べました (たべました). Polite completed past action.",
    "explanationKo": "食べる (たべる) → 食べました (たべました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-taberu-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "食べる（たべる）",
    "sourceEn": "to eat (ichidan verb)",
    "sourceKo": "먹다 (ichidan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "食べて",
      "たべて"
    ],
    "requiredKeyComponents": [
      "べて"
    ],
    "explanationEn": "食べる (たべる) → 食べて (たべて). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "食べる (たべる) → 食べて (たべて). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-taberu-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "食べる（たべる）",
    "sourceEn": "to eat (ichidan verb)",
    "sourceKo": "먹다 (ichidan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "食べない",
      "たべない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "食べる (たべる) → 食べない (たべない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "食べる (たべる) → 食べない (たべない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-nomu-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "飲む（のむ）",
    "sourceEn": "to drink (godan verb)",
    "sourceKo": "마시다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "飲みます",
      "のみます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "飲む (のむ) → 飲みます (のみます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "飲む (のむ) → 飲みます (のみます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-nomu-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "飲む（のむ）",
    "sourceEn": "to drink (godan verb)",
    "sourceKo": "마시다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "飲みません",
      "のみません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "飲む (のむ) → 飲みません (のみません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "飲む (のむ) → 飲みません (のみません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-nomu-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "飲む（のむ）",
    "sourceEn": "to drink (godan verb)",
    "sourceKo": "마시다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "飲みました",
      "のみました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "飲む (のむ) → 飲みました (のみました). Polite completed past action.",
    "explanationKo": "飲む (のむ) → 飲みました (のみました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-nomu-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "飲む（のむ）",
    "sourceEn": "to drink (godan verb)",
    "sourceKo": "마시다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "飲んで",
      "のんで"
    ],
    "requiredKeyComponents": [
      "んで"
    ],
    "explanationEn": "飲む (のむ) → 飲んで (のんで). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "飲む (のむ) → 飲んで (のんで). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-nomu-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "飲む（のむ）",
    "sourceEn": "to drink (godan verb)",
    "sourceKo": "마시다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "飲まない",
      "のまない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "飲む (のむ) → 飲まない (のまない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "飲む (のむ) → 飲まない (のまない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-iku-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "行く（いく）",
    "sourceEn": "to go (exception て/た) (godan verb)",
    "sourceKo": "가다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "行きます",
      "いきます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "行く (いく) → 行きます (いきます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "行く (いく) → 行きます (いきます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-iku-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "行く（いく）",
    "sourceEn": "to go (exception て/た) (godan verb)",
    "sourceKo": "가다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "行きません",
      "いきません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "行く (いく) → 行きません (いきません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "行く (いく) → 行きません (いきません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-iku-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "行く（いく）",
    "sourceEn": "to go (exception て/た) (godan verb)",
    "sourceKo": "가다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "行きました",
      "いきました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "行く (いく) → 行きました (いきました). Polite completed past action.",
    "explanationKo": "行く (いく) → 行きました (いきました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-iku-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "行く（いく）",
    "sourceEn": "to go (exception て/た) (godan verb)",
    "sourceKo": "가다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "行って",
      "いって"
    ],
    "requiredKeyComponents": [
      "って"
    ],
    "explanationEn": "行く (いく) → 行って (いって). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "行く (いく) → 行って (いって). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-iku-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "行く（いく）",
    "sourceEn": "to go (exception て/た) (godan verb)",
    "sourceKo": "가다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "行かない",
      "いかない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "行く (いく) → 行かない (いかない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "行く (いく) → 行かない (いかない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kuru-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "来る（くる）",
    "sourceEn": "to come (irregular) (irregular verb)",
    "sourceKo": "오다 (irregular 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "来ます",
      "きます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "来る (くる) → 来ます (きます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "来る (くる) → 来ます (きます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kuru-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "来る（くる）",
    "sourceEn": "to come (irregular) (irregular verb)",
    "sourceKo": "오다 (irregular 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "来ません",
      "きません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "来る (くる) → 来ません (きません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "来る (くる) → 来ません (きません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kuru-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "来る（くる）",
    "sourceEn": "to come (irregular) (irregular verb)",
    "sourceKo": "오다 (irregular 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "来ました",
      "きました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "来る (くる) → 来ました (きました). Polite completed past action.",
    "explanationKo": "来る (くる) → 来ました (きました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kuru-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "来る（くる）",
    "sourceEn": "to come (irregular) (irregular verb)",
    "sourceKo": "오다 (irregular 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "来て",
      "きて"
    ],
    "requiredKeyComponents": [
      "きて"
    ],
    "explanationEn": "来る (くる) → 来て (きて). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "来る (くる) → 来て (きて). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kuru-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "来る（くる）",
    "sourceEn": "to come (irregular) (irregular verb)",
    "sourceKo": "오다 (irregular 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "来ない",
      "こない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "来る (くる) → 来ない (こない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "来る (くる) → 来ない (こない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-suru-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "勉強する（べんきょうする）",
    "sourceEn": "to study (irregular する) (irregular verb)",
    "sourceKo": "공부하다 (irregular 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "勉強します",
      "べんきょうします"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "勉強する (べんきょうする) → 勉強します (べんきょうします). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "勉強する (べんきょうする) → 勉強します (べんきょうします). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-suru-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "勉強する（べんきょうする）",
    "sourceEn": "to study (irregular する) (irregular verb)",
    "sourceKo": "공부하다 (irregular 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "勉強しません",
      "べんきょうしません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "勉強する (べんきょうする) → 勉強しません (べんきょうしません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "勉強する (べんきょうする) → 勉強しません (べんきょうしません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-suru-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "勉強する（べんきょうする）",
    "sourceEn": "to study (irregular する) (irregular verb)",
    "sourceKo": "공부하다 (irregular 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "勉強しました",
      "べんきょうしました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "勉強する (べんきょうする) → 勉強しました (べんきょうしました). Polite completed past action.",
    "explanationKo": "勉強する (べんきょうする) → 勉強しました (べんきょうしました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-suru-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "勉強する（べんきょうする）",
    "sourceEn": "to study (irregular する) (irregular verb)",
    "sourceKo": "공부하다 (irregular 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "勉強して",
      "べんきょうして"
    ],
    "requiredKeyComponents": [
      "して"
    ],
    "explanationEn": "勉強する (べんきょうする) → 勉強して (べんきょうして). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "勉強する (べんきょうする) → 勉強して (べんきょうして). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-suru-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "勉強する（べんきょうする）",
    "sourceEn": "to study (irregular する) (irregular verb)",
    "sourceKo": "공부하다 (irregular 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "勉強しない",
      "べんきょうしない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "勉強する (べんきょうする) → 勉強しない (べんきょうしない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "勉強する (べんきょうする) → 勉強しない (べんきょうしない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-yomu-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "読む（よむ）",
    "sourceEn": "to read (godan verb)",
    "sourceKo": "읽다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "読みます",
      "よみます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "読む (よむ) → 読みます (よみます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "読む (よむ) → 読みます (よみます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-yomu-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "読む（よむ）",
    "sourceEn": "to read (godan verb)",
    "sourceKo": "읽다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "読みません",
      "よみません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "読む (よむ) → 読みません (よみません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "読む (よむ) → 読みません (よみません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-yomu-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "読む（よむ）",
    "sourceEn": "to read (godan verb)",
    "sourceKo": "읽다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "読みました",
      "よみました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "読む (よむ) → 読みました (よみました). Polite completed past action.",
    "explanationKo": "読む (よむ) → 読みました (よみました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-yomu-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "読む（よむ）",
    "sourceEn": "to read (godan verb)",
    "sourceKo": "읽다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "読んで",
      "よんで"
    ],
    "requiredKeyComponents": [
      "んで"
    ],
    "explanationEn": "読む (よむ) → 読んで (よんで). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "読む (よむ) → 読んで (よんで). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-yomu-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "読む（よむ）",
    "sourceEn": "to read (godan verb)",
    "sourceKo": "읽다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "読まない",
      "よまない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "読む (よむ) → 読まない (よまない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "読む (よむ) → 読まない (よまない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaku-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "書く（かく）",
    "sourceEn": "to write (godan verb)",
    "sourceKo": "쓰다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "書きます",
      "かきます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "書く (かく) → 書きます (かきます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "書く (かく) → 書きます (かきます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaku-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "書く（かく）",
    "sourceEn": "to write (godan verb)",
    "sourceKo": "쓰다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "書きません",
      "かきません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "書く (かく) → 書きません (かきません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "書く (かく) → 書きません (かきません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaku-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "書く（かく）",
    "sourceEn": "to write (godan verb)",
    "sourceKo": "쓰다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "書きました",
      "かきました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "書く (かく) → 書きました (かきました). Polite completed past action.",
    "explanationKo": "書く (かく) → 書きました (かきました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaku-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "書く（かく）",
    "sourceEn": "to write (godan verb)",
    "sourceKo": "쓰다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "書いて",
      "かいて"
    ],
    "requiredKeyComponents": [
      "いて"
    ],
    "explanationEn": "書く (かく) → 書いて (かいて). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "書く (かく) → 書いて (かいて). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaku-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "書く（かく）",
    "sourceEn": "to write (godan verb)",
    "sourceKo": "쓰다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "書かない",
      "かかない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "書く (かく) → 書かない (かかない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "書く (かく) → 書かない (かかない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-hanasu-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "話す（はなす）",
    "sourceEn": "to speak / talk (godan verb)",
    "sourceKo": "말하다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "話します",
      "はなします"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "話す (はなす) → 話します (はなします). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "話す (はなす) → 話します (はなします). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-hanasu-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "話す（はなす）",
    "sourceEn": "to speak / talk (godan verb)",
    "sourceKo": "말하다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "話しません",
      "はなしません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "話す (はなす) → 話しません (はなしません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "話す (はなす) → 話しません (はなしません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-hanasu-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "話す（はなす）",
    "sourceEn": "to speak / talk (godan verb)",
    "sourceKo": "말하다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "話しました",
      "はなしました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "話す (はなす) → 話しました (はなしました). Polite completed past action.",
    "explanationKo": "話す (はなす) → 話しました (はなしました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-hanasu-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "話す（はなす）",
    "sourceEn": "to speak / talk (godan verb)",
    "sourceKo": "말하다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "話して",
      "はなして"
    ],
    "requiredKeyComponents": [
      "して"
    ],
    "explanationEn": "話す (はなす) → 話して (はなして). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "話す (はなす) → 話して (はなして). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-hanasu-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "話す（はなす）",
    "sourceEn": "to speak / talk (godan verb)",
    "sourceKo": "말하다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "話さない",
      "はなさない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "話す (はなす) → 話さない (はなさない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "話す (はなす) → 話さない (はなさない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-matsu-polite",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "待つ（まつ）",
    "sourceEn": "to wait (godan verb)",
    "sourceKo": "기다리다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "待ちます",
      "まちます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "待つ (まつ) → 待ちます (まちます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "待つ (まつ) → 待ちます (まちます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-matsu-politeNegative",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "待つ（まつ）",
    "sourceEn": "to wait (godan verb)",
    "sourceKo": "기다리다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "待ちません",
      "まちません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "待つ (まつ) → 待ちません (まちません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "待つ (まつ) → 待ちません (まちません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-matsu-politePast",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "待つ（まつ）",
    "sourceEn": "to wait (godan verb)",
    "sourceKo": "기다리다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "待ちました",
      "まちました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "待つ (まつ) → 待ちました (まちました). Polite completed past action.",
    "explanationKo": "待つ (まつ) → 待ちました (まちました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-matsu-teForm",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "待つ（まつ）",
    "sourceEn": "to wait (godan verb)",
    "sourceKo": "기다리다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "待って",
      "まって"
    ],
    "requiredKeyComponents": [
      "って"
    ],
    "explanationEn": "待つ (まつ) → 待って (まって). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "待つ (まつ) → 待って (まって). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-matsu-past",
    "level": "A1.2",
    "unitId": "a12-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "待つ（まつ）",
    "sourceEn": "to wait (godan verb)",
    "sourceKo": "기다리다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "待った",
      "まった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "待つ (まつ) → 待った (まった). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "待つ (まつ) → 待った (まった). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kau-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "買う（かう）",
    "sourceEn": "to buy (godan verb)",
    "sourceKo": "사다 (godan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "買います",
      "かいます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "買う (かう) → 買います (かいます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "買う (かう) → 買います (かいます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kau-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "買う（かう）",
    "sourceEn": "to buy (godan verb)",
    "sourceKo": "사다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "買いません",
      "かいません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "買う (かう) → 買いません (かいません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "買う (かう) → 買いません (かいません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kau-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "買う（かう）",
    "sourceEn": "to buy (godan verb)",
    "sourceKo": "사다 (godan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "買いました",
      "かいました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "買う (かう) → 買いました (かいました). Polite completed past action.",
    "explanationKo": "買う (かう) → 買いました (かいました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kau-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "買う（かう）",
    "sourceEn": "to buy (godan verb)",
    "sourceKo": "사다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "買って",
      "かって"
    ],
    "requiredKeyComponents": [
      "って"
    ],
    "explanationEn": "買う (かう) → 買って (かって). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "買う (かう) → 買って (かって). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kau-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "買う（かう）",
    "sourceEn": "to buy (godan verb)",
    "sourceKo": "사다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "買わない",
      "かわない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "買う (かう) → 買わない (かわない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "買う (かう) → 買わない (かわない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-miru-polite",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "見る（みる）",
    "sourceEn": "to see / watch (ichidan verb)",
    "sourceKo": "보다 (ichidan 동사)",
    "instructionEn": "Conjugate into Polite (ます-Form) (ます形).",
    "instructionKo": "정중형 (ます형)(ます形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "見ます",
      "みます"
    ],
    "requiredKeyComponents": [
      "ます"
    ],
    "explanationEn": "見る (みる) → 見ます (みます). Standard polite non-past predicate in everyday conversation.",
    "explanationKo": "見る (みる) → 見ます (みます). 일상 회화에서 가장 널리 쓰이는 정중한 비과거 술어입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-miru-politeNegative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "見る（みる）",
    "sourceEn": "to see / watch (ichidan verb)",
    "sourceKo": "보다 (ichidan 동사)",
    "instructionEn": "Conjugate into Polite Negative (ません形).",
    "instructionKo": "정중 부정형 (ません형)(ません形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "見ません",
      "みません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "見る (みる) → 見ません (みません). Polite non-past negative (\"do not / will not\").",
    "explanationKo": "見る (みる) → 見ません (みません). 정중한 비과거 부정(\"~하지 않습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-miru-politePast",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "見る（みる）",
    "sourceEn": "to see / watch (ichidan verb)",
    "sourceKo": "보다 (ichidan 동사)",
    "instructionEn": "Conjugate into Polite Past (ました形).",
    "instructionKo": "정중 과거형 (ました형)(ました形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "見ました",
      "みました"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "見る (みる) → 見ました (みました). Polite completed past action.",
    "explanationKo": "見る (みる) → 見ました (みました). 정중한 과거 완료 동작(\"~했습니다\") 표현입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-miru-teForm",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "見る（みる）",
    "sourceEn": "to see / watch (ichidan verb)",
    "sourceKo": "보다 (ichidan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "見て",
      "みて"
    ],
    "requiredKeyComponents": [
      "みて"
    ],
    "explanationEn": "見る (みる) → 見て (みて). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "見る (みる) → 見て (みて). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-miru-negative",
    "level": "A1.1",
    "unitId": "a11-u01",
    "targetId": "G015",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "見る（みる）",
    "sourceEn": "to see / watch (ichidan verb)",
    "sourceKo": "보다 (ichidan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "見ない",
      "みない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "見る (みる) → 見ない (みない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "見る (みる) → 見ない (みない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oyogu-teForm",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "泳ぐ（およぐ）",
    "sourceEn": "to swim (godan verb)",
    "sourceKo": "수영하다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "泳いで",
      "およいで"
    ],
    "requiredKeyComponents": [
      "いで"
    ],
    "explanationEn": "泳ぐ (およぐ) → 泳いで (およいで). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "泳ぐ (およぐ) → 泳いで (およいで). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oyogu-negative",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "泳ぐ（およぐ）",
    "sourceEn": "to swim (godan verb)",
    "sourceKo": "수영하다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "泳がない",
      "およがない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "泳ぐ (およぐ) → 泳がない (およがない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "泳ぐ (およぐ) → 泳がない (およがない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oyogu-past",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "泳ぐ（およぐ）",
    "sourceEn": "to swim (godan verb)",
    "sourceKo": "수영하다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "泳いだ",
      "およいだ"
    ],
    "requiredKeyComponents": [
      "いだ"
    ],
    "explanationEn": "泳ぐ (およぐ) → 泳いだ (およいだ). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "泳ぐ (およぐ) → 泳いだ (およいだ). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oyogu-potential",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "泳ぐ（およぐ）",
    "sourceEn": "to swim (godan verb)",
    "sourceKo": "수영하다 (godan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "泳げる",
      "およげる"
    ],
    "requiredKeyComponents": [
      "げる"
    ],
    "explanationEn": "泳ぐ (およぐ) → 泳げる (およげる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "泳ぐ (およぐ) → 泳げる (およげる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oyogu-volitional",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "泳ぐ（およぐ）",
    "sourceEn": "to swim (godan verb)",
    "sourceKo": "수영하다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "泳ごう",
      "およごう"
    ],
    "requiredKeyComponents": [
      "ごう"
    ],
    "explanationEn": "泳ぐ (およぐ) → 泳ごう (およごう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "泳ぐ (およぐ) → 泳ごう (およごう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-asobu-teForm",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "遊ぶ（あそぶ）",
    "sourceEn": "to play / hang out (godan verb)",
    "sourceKo": "놀다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "遊んで",
      "あそんで"
    ],
    "requiredKeyComponents": [
      "んで"
    ],
    "explanationEn": "遊ぶ (あそぶ) → 遊んで (あそんで). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "遊ぶ (あそぶ) → 遊んで (あそんで). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-asobu-negative",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "遊ぶ（あそぶ）",
    "sourceEn": "to play / hang out (godan verb)",
    "sourceKo": "놀다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "遊ばない",
      "あそばない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "遊ぶ (あそぶ) → 遊ばない (あそばない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "遊ぶ (あそぶ) → 遊ばない (あそばない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-asobu-past",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "遊ぶ（あそぶ）",
    "sourceEn": "to play / hang out (godan verb)",
    "sourceKo": "놀다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "遊んだ",
      "あそんだ"
    ],
    "requiredKeyComponents": [
      "んだ"
    ],
    "explanationEn": "遊ぶ (あそぶ) → 遊んだ (あそんだ). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "遊ぶ (あそぶ) → 遊んだ (あそんだ). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-asobu-potential",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "遊ぶ（あそぶ）",
    "sourceEn": "to play / hang out (godan verb)",
    "sourceKo": "놀다 (godan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "遊べる",
      "あそべる"
    ],
    "requiredKeyComponents": [
      "べる"
    ],
    "explanationEn": "遊ぶ (あそぶ) → 遊べる (あそべる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "遊ぶ (あそぶ) → 遊べる (あそべる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-asobu-volitional",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "遊ぶ（あそぶ）",
    "sourceEn": "to play / hang out (godan verb)",
    "sourceKo": "놀다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "遊ぼう",
      "あそぼう"
    ],
    "requiredKeyComponents": [
      "ぼう"
    ],
    "explanationEn": "遊ぶ (あそぶ) → 遊ぼう (あそぼう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "遊ぶ (あそぶ) → 遊ぼう (あそぼう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaeru-teForm",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "帰る（かえる）",
    "sourceEn": "to return home (Godan る!) (godan verb)",
    "sourceKo": "돌아가다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "帰って",
      "かえって"
    ],
    "requiredKeyComponents": [
      "って"
    ],
    "explanationEn": "帰る (かえる) → 帰って (かえって). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "帰る (かえる) → 帰って (かえって). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaeru-negative",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "帰る（かえる）",
    "sourceEn": "to return home (Godan る!) (godan verb)",
    "sourceKo": "돌아가다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "帰らない",
      "かえらない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "帰る (かえる) → 帰らない (かえらない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "帰る (かえる) → 帰らない (かえらない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaeru-past",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "帰る（かえる）",
    "sourceEn": "to return home (Godan る!) (godan verb)",
    "sourceKo": "돌아가다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "帰った",
      "かえった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "帰る (かえる) → 帰った (かえった). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "帰る (かえる) → 帰った (かえった). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaeru-potential",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "帰る（かえる）",
    "sourceEn": "to return home (Godan る!) (godan verb)",
    "sourceKo": "돌아가다 (godan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "帰れる",
      "かえれる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "帰る (かえる) → 帰れる (かえれる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "帰る (かえる) → 帰れる (かえれる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kaeru-volitional",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "帰る（かえる）",
    "sourceEn": "to return home (Godan る!) (godan verb)",
    "sourceKo": "돌아가다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "帰ろう",
      "かえろう"
    ],
    "requiredKeyComponents": [
      "ろう"
    ],
    "explanationEn": "帰る (かえる) → 帰ろう (かえろう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "帰る (かえる) → 帰ろう (かえろう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsukuru-teForm",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "作る（つくる）",
    "sourceEn": "to make / prepare (godan verb)",
    "sourceKo": "만들다 (godan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "作って",
      "つくって"
    ],
    "requiredKeyComponents": [
      "って"
    ],
    "explanationEn": "作る (つくる) → 作って (つくって). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "作る (つくる) → 作って (つくって). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsukuru-negative",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "作る（つくる）",
    "sourceEn": "to make / prepare (godan verb)",
    "sourceKo": "만들다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "作らない",
      "つくらない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "作る (つくる) → 作らない (つくらない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "作る (つくる) → 作らない (つくらない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsukuru-past",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "作る（つくる）",
    "sourceEn": "to make / prepare (godan verb)",
    "sourceKo": "만들다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "作った",
      "つくった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "作る (つくる) → 作った (つくった). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "作る (つくる) → 作った (つくった). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsukuru-potential",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "作る（つくる）",
    "sourceEn": "to make / prepare (godan verb)",
    "sourceKo": "만들다 (godan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "作れる",
      "つくれる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "作る (つくる) → 作れる (つくれる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "作る (つくる) → 作れる (つくれる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsukuru-volitional",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "作る（つくる）",
    "sourceEn": "to make / prepare (godan verb)",
    "sourceKo": "만들다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "作ろう",
      "つくろう"
    ],
    "requiredKeyComponents": [
      "ろう"
    ],
    "explanationEn": "作る (つくる) → 作ろう (つくろう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "作る (つくる) → 作ろう (つくろう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oboeru-teForm",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "覚える（おぼえる）",
    "sourceEn": "to memorize / remember (ichidan verb)",
    "sourceKo": "외우다 / 기억하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Connective (て-Form) (て形).",
    "instructionKo": "연결형 (て형)(て形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "覚えて",
      "おぼえて"
    ],
    "requiredKeyComponents": [
      "えて"
    ],
    "explanationEn": "覚える (おぼえる) → 覚えて (おぼえて). Links sequential actions and builds 〜てください / 〜ている / 〜てみる.",
    "explanationKo": "覚える (おぼえる) → 覚えて (おぼえて). 동작을 순서대로 잇고 〜てください / 〜ている / 〜てみる를 만듭니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oboeru-negative",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "覚える（おぼえる）",
    "sourceEn": "to memorize / remember (ichidan verb)",
    "sourceKo": "외우다 / 기억하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Plain Negative (ない-Form) (ない形).",
    "instructionKo": "보통 부정형 (ない형)(ない形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "覚えない",
      "おぼえない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "覚える (おぼえる) → 覚えない (おぼえない). Casual negative and stem for 〜ないでください / 〜なければならない.",
    "explanationKo": "覚える (おぼえる) → 覚えない (おぼえない). 반말 부정 및 〜ないでください / 〜なければならない의 어간이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oboeru-past",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "覚える（おぼえる）",
    "sourceEn": "to memorize / remember (ichidan verb)",
    "sourceKo": "외우다 / 기억하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "覚えた",
      "おぼえた"
    ],
    "requiredKeyComponents": [
      "えた"
    ],
    "explanationEn": "覚える (おぼえる) → 覚えた (おぼえた). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "覚える (おぼえる) → 覚えた (おぼえた). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oboeru-potential",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "覚える（おぼえる）",
    "sourceEn": "to memorize / remember (ichidan verb)",
    "sourceKo": "외우다 / 기억하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "覚えられる",
      "おぼえられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "覚える (おぼえる) → 覚えられる (おぼえられる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "覚える (おぼえる) → 覚えられる (おぼえられる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-oboeru-volitional",
    "level": "A2.1",
    "unitId": "a21-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "覚える（おぼえる）",
    "sourceEn": "to memorize / remember (ichidan verb)",
    "sourceKo": "외우다 / 기억하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "覚えよう",
      "おぼえよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "覚える (おぼえる) → 覚えよう (おぼえよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "覚える (おぼえる) → 覚えよう (おぼえよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-wasureru-past",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忘れる（わすれる）",
    "sourceEn": "to forget (ichidan verb)",
    "sourceKo": "잊다 (ichidan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "忘れた",
      "わすれた"
    ],
    "requiredKeyComponents": [
      "れた"
    ],
    "explanationEn": "忘れる (わすれる) → 忘れた (わすれた). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "忘れる (わすれる) → 忘れた (わすれた). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-wasureru-potential",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忘れる（わすれる）",
    "sourceEn": "to forget (ichidan verb)",
    "sourceKo": "잊다 (ichidan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "忘れられる",
      "わすれられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "忘れる (わすれる) → 忘れられる (わすれられる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "忘れる (わすれる) → 忘れられる (わすれられる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-wasureru-volitional",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忘れる（わすれる）",
    "sourceEn": "to forget (ichidan verb)",
    "sourceKo": "잊다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "忘れよう",
      "わすれよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "忘れる (わすれる) → 忘れよう (わすれよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "忘れる (わすれる) → 忘れよう (わすれよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-wasureru-conditionalBa",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忘れる（わすれる）",
    "sourceEn": "to forget (ichidan verb)",
    "sourceKo": "잊다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "忘れれば",
      "わすれれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "忘れる (わすれる) → 忘れれば (わすれれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "忘れる (わすれる) → 忘れれば (わすれれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-wasureru-passive",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忘れる（わすれる）",
    "sourceEn": "to forget (ichidan verb)",
    "sourceKo": "잊다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "忘れられる",
      "わすれられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "忘れる (わすれる) → 忘れられる (わすれられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "忘れる (わすれる) → 忘れられる (わすれられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kangaeru-past",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "考える（かんがえる）",
    "sourceEn": "to think / consider (ichidan verb)",
    "sourceKo": "생각하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "考えた",
      "かんがえた"
    ],
    "requiredKeyComponents": [
      "えた"
    ],
    "explanationEn": "考える (かんがえる) → 考えた (かんがえた). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "考える (かんがえる) → 考えた (かんがえた). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kangaeru-potential",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "考える（かんがえる）",
    "sourceEn": "to think / consider (ichidan verb)",
    "sourceKo": "생각하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "考えられる",
      "かんがえられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "考える (かんがえる) → 考えられる (かんがえられる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "考える (かんがえる) → 考えられる (かんがえられる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kangaeru-volitional",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "考える（かんがえる）",
    "sourceEn": "to think / consider (ichidan verb)",
    "sourceKo": "생각하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "考えよう",
      "かんがえよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "考える (かんがえる) → 考えよう (かんがえよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "考える (かんがえる) → 考えよう (かんがえよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kangaeru-conditionalBa",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "考える（かんがえる）",
    "sourceEn": "to think / consider (ichidan verb)",
    "sourceKo": "생각하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "考えれば",
      "かんがえれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "考える (かんがえる) → 考えれば (かんがえれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "考える (かんがえる) → 考えれば (かんがえれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kangaeru-passive",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "考える（かんがえる）",
    "sourceEn": "to think / consider (ichidan verb)",
    "sourceKo": "생각하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "考えられる",
      "かんがえられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "考える (かんがえる) → 考えられる (かんがえられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "考える (かんがえる) → 考えられる (かんがえられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tetsudau-past",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "手伝う（てつだう）",
    "sourceEn": "to help / assist (godan verb)",
    "sourceKo": "돕다 (godan 동사)",
    "instructionEn": "Conjugate into Plain Past (た-Form) (た形).",
    "instructionKo": "보통 과거형 (た형)(た形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "手伝った",
      "てつだった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "手伝う (てつだう) → 手伝った (てつだった). Casual past and base for 〜たことがある / 〜たり〜たり / 〜たら.",
    "explanationKo": "手伝う (てつだう) → 手伝った (てつだった). 반말 과거 및 〜たことがある / 〜たり〜たり / 〜たら의 기반이 됩니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tetsudau-potential",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "手伝う（てつだう）",
    "sourceEn": "to help / assist (godan verb)",
    "sourceKo": "돕다 (godan 동사)",
    "instructionEn": "Conjugate into Potential (Can do) (可能形).",
    "instructionKo": "가능형 (~할 수 있다)(可能形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "手伝える",
      "てつだえる"
    ],
    "requiredKeyComponents": [
      "える"
    ],
    "explanationEn": "手伝う (てつだう) → 手伝える (てつだえる). Expresses ability or possibility (\"can / be able to\").",
    "explanationKo": "手伝う (てつだう) → 手伝える (てつだえる). 능력이나 상황적 가능성(\"~할 수 있다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tetsudau-volitional",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "手伝う（てつだう）",
    "sourceEn": "to help / assist (godan verb)",
    "sourceKo": "돕다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "手伝おう",
      "てつだおう"
    ],
    "requiredKeyComponents": [
      "おう"
    ],
    "explanationEn": "手伝う (てつだう) → 手伝おう (てつだおう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "手伝う (てつだう) → 手伝おう (てつだおう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tetsudau-conditionalBa",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "手伝う（てつだう）",
    "sourceEn": "to help / assist (godan verb)",
    "sourceKo": "돕다 (godan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "手伝えば",
      "てつだえば"
    ],
    "requiredKeyComponents": [
      "えば"
    ],
    "explanationEn": "手伝う (てつだう) → 手伝えば (てつだえば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "手伝う (てつだう) → 手伝えば (てつだえば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tetsudau-passive",
    "level": "A2.2",
    "unitId": "a22-u01",
    "targetId": "G051",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "手伝う（てつだう）",
    "sourceEn": "to help / assist (godan verb)",
    "sourceKo": "돕다 (godan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "手伝われる",
      "てつだわれる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "手伝う (てつだう) → 手伝われる (てつだわれる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "手伝う (てつだう) → 手伝われる (てつだわれる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-erabu-passive",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "選ぶ（えらぶ）",
    "sourceEn": "to choose / select (godan verb)",
    "sourceKo": "고르다 / 선택하다 (godan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "選ばれる",
      "えらばれる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "選ぶ (えらぶ) → 選ばれる (えらばれる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "選ぶ (えらぶ) → 選ばれる (えらばれる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-erabu-causative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "選ぶ（えらぶ）",
    "sourceEn": "to choose / select (godan verb)",
    "sourceKo": "고르다 / 선택하다 (godan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "選ばせる",
      "えらばせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "選ぶ (えらぶ) → 選ばせる (えらばせる). Expresses making or letting someone perform an action.",
    "explanationKo": "選ぶ (えらぶ) → 選ばせる (えらばせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-erabu-volitional",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "選ぶ（えらぶ）",
    "sourceEn": "to choose / select (godan verb)",
    "sourceKo": "고르다 / 선택하다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "選ぼう",
      "えらぼう"
    ],
    "requiredKeyComponents": [
      "ぼう"
    ],
    "explanationEn": "選ぶ (えらぶ) → 選ぼう (えらぼう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "選ぶ (えらぶ) → 選ぼう (えらぼう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-erabu-conditionalBa",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "選ぶ（えらぶ）",
    "sourceEn": "to choose / select (godan verb)",
    "sourceKo": "고르다 / 선택하다 (godan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "選べば",
      "えらべば"
    ],
    "requiredKeyComponents": [
      "べば"
    ],
    "explanationEn": "選ぶ (えらぶ) → 選べば (えらべば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "選ぶ (えらぶ) → 選べば (えらべば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-erabu-imperative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "選ぶ（えらぶ）",
    "sourceEn": "to choose / select (godan verb)",
    "sourceKo": "고르다 / 선택하다 (godan 동사)",
    "instructionEn": "Conjugate into Imperative (Command) (命令形).",
    "instructionKo": "명령형(命令形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "選べ",
      "えらべ"
    ],
    "requiredKeyComponents": [
      "らべ"
    ],
    "explanationEn": "選ぶ (えらぶ) → 選べ (えらべ). Direct command, signage, quotes, or urgent instructions.",
    "explanationKo": "選ぶ (えらぶ) → 選べ (えらべ). 직접 명령, 표지판, 인용, 긴급 지시 등에 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsutaeru-passive",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "伝える（つたえる）",
    "sourceEn": "to convey / report (ichidan verb)",
    "sourceKo": "전하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "伝えられる",
      "つたえられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "伝える (つたえる) → 伝えられる (つたえられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "伝える (つたえる) → 伝えられる (つたえられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsutaeru-causative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "伝える（つたえる）",
    "sourceEn": "to convey / report (ichidan verb)",
    "sourceKo": "전하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "伝えさせる",
      "つたえさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "伝える (つたえる) → 伝えさせる (つたえさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "伝える (つたえる) → 伝えさせる (つたえさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsutaeru-volitional",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "伝える（つたえる）",
    "sourceEn": "to convey / report (ichidan verb)",
    "sourceKo": "전하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "伝えよう",
      "つたえよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "伝える (つたえる) → 伝えよう (つたえよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "伝える (つたえる) → 伝えよう (つたえよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsutaeru-conditionalBa",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "伝える（つたえる）",
    "sourceEn": "to convey / report (ichidan verb)",
    "sourceKo": "전하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "伝えれば",
      "つたえれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "伝える (つたえる) → 伝えれば (つたえれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "伝える (つたえる) → 伝えれば (つたえれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsutaeru-imperative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "伝える（つたえる）",
    "sourceEn": "to convey / report (ichidan verb)",
    "sourceKo": "전하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Imperative (Command) (命令形).",
    "instructionKo": "명령형(命令形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "伝えろ",
      "つたえろ"
    ],
    "requiredKeyComponents": [
      "えろ"
    ],
    "explanationEn": "伝える (つたえる) → 伝えろ (つたえろ). Direct command, signage, quotes, or urgent instructions.",
    "explanationKo": "伝える (つたえる) → 伝えろ (つたえろ). 직접 명령, 표지판, 인용, 긴급 지시 등에 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-shinjiru-passive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "信じる（しんじる）",
    "sourceEn": "to believe / trust (ichidan verb)",
    "sourceKo": "믿다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "信じられる",
      "しんじられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "信じる (しんじる) → 信じられる (しんじられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "信じる (しんじる) → 信じられる (しんじられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-shinjiru-causative",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "信じる（しんじる）",
    "sourceEn": "to believe / trust (ichidan verb)",
    "sourceKo": "믿다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "信じさせる",
      "しんじさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "信じる (しんじる) → 信じさせる (しんじさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "信じる (しんじる) → 信じさせる (しんじさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-shinjiru-causativePassive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "信じる（しんじる）",
    "sourceEn": "to believe / trust (ichidan verb)",
    "sourceKo": "믿다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "信じさせられる",
      "しんじさせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "信じる (しんじる) → 信じさせられる (しんじさせられる). Expresses being made or compelled to do something.",
    "explanationKo": "信じる (しんじる) → 信じさせられる (しんじさせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-shinjiru-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "信じる（しんじる）",
    "sourceEn": "to believe / trust (ichidan verb)",
    "sourceKo": "믿다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "信じれば",
      "しんじれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "信じる (しんじる) → 信じれば (しんじれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "信じる (しんじる) → 信じれば (しんじれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-shinjiru-volitional",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "信じる（しんじる）",
    "sourceEn": "to believe / trust (ichidan verb)",
    "sourceKo": "믿다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "信じよう",
      "しんじよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "信じる (しんじる) → 信じよう (しんじよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "信じる (しんじる) → 信じよう (しんじよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-setsumei-passive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "説明する（せつめいする）",
    "sourceEn": "to explain (irregular verb)",
    "sourceKo": "설명하다 (irregular 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "説明される",
      "せつめいされる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "説明する (せつめいする) → 説明される (せつめいされる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "説明する (せつめいする) → 説明される (せつめいされる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-setsumei-causative",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "説明する（せつめいする）",
    "sourceEn": "to explain (irregular verb)",
    "sourceKo": "설명하다 (irregular 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "説明させる",
      "せつめいさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "説明する (せつめいする) → 説明させる (せつめいさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "説明する (せつめいする) → 説明させる (せつめいさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-setsumei-causativePassive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "説明する（せつめいする）",
    "sourceEn": "to explain (irregular verb)",
    "sourceKo": "설명하다 (irregular 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "説明させられる",
      "せつめいさせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "説明する (せつめいする) → 説明させられる (せつめいさせられる). Expresses being made or compelled to do something.",
    "explanationKo": "説明する (せつめいする) → 説明させられる (せつめいさせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-setsumei-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "説明する（せつめいする）",
    "sourceEn": "to explain (irregular verb)",
    "sourceKo": "설명하다 (irregular 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "説明すれば",
      "せつめいすれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "説明する (せつめいする) → 説明すれば (せつめいすれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "説明する (せつめいする) → 説明すれば (せつめいすれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-setsumei-volitional",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "説明する（せつめいする）",
    "sourceEn": "to explain (irregular verb)",
    "sourceKo": "설명하다 (irregular 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "説明しよう",
      "せつめいしよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "説明する (せつめいする) → 説明しよう (せつめいしよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "説明する (せつめいする) → 説明しよう (せつめいしよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-homeru-passive",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "褒める（ほめる）",
    "sourceEn": "to praise (ichidan verb)",
    "sourceKo": "칭찬하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "褒められる",
      "ほめられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "褒める (ほめる) → 褒められる (ほめられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "褒める (ほめる) → 褒められる (ほめられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-homeru-causative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "褒める（ほめる）",
    "sourceEn": "to praise (ichidan verb)",
    "sourceKo": "칭찬하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "褒めさせる",
      "ほめさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "褒める (ほめる) → 褒めさせる (ほめさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "褒める (ほめる) → 褒めさせる (ほめさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-homeru-volitional",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "褒める（ほめる）",
    "sourceEn": "to praise (ichidan verb)",
    "sourceKo": "칭찬하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "褒めよう",
      "ほめよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "褒める (ほめる) → 褒めよう (ほめよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "褒める (ほめる) → 褒めよう (ほめよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-homeru-conditionalBa",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "褒める（ほめる）",
    "sourceEn": "to praise (ichidan verb)",
    "sourceKo": "칭찬하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "褒めれば",
      "ほめれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "褒める (ほめる) → 褒めれば (ほめれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "褒める (ほめる) → 褒めれば (ほめれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-homeru-imperative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "褒める（ほめる）",
    "sourceEn": "to praise (ichidan verb)",
    "sourceKo": "칭찬하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Imperative (Command) (命令形).",
    "instructionKo": "명령형(命令形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "褒めろ",
      "ほめろ"
    ],
    "requiredKeyComponents": [
      "めろ"
    ],
    "explanationEn": "褒める (ほめる) → 褒めろ (ほめろ). Direct command, signage, quotes, or urgent instructions.",
    "explanationKo": "褒める (ほめる) → 褒めろ (ほめろ). 직접 명령, 표지판, 인용, 긴급 지시 등에 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-okoru-passive",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "怒る（おこる）",
    "sourceEn": "to get angry / scold (godan verb)",
    "sourceKo": "화내다 (godan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "怒られる",
      "おこられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "怒る (おこる) → 怒られる (おこられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "怒る (おこる) → 怒られる (おこられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-okoru-causative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "怒る（おこる）",
    "sourceEn": "to get angry / scold (godan verb)",
    "sourceKo": "화내다 (godan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "怒らせる",
      "おこらせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "怒る (おこる) → 怒らせる (おこらせる). Expresses making or letting someone perform an action.",
    "explanationKo": "怒る (おこる) → 怒らせる (おこらせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-okoru-volitional",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "怒る（おこる）",
    "sourceEn": "to get angry / scold (godan verb)",
    "sourceKo": "화내다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "怒ろう",
      "おころう"
    ],
    "requiredKeyComponents": [
      "ろう"
    ],
    "explanationEn": "怒る (おこる) → 怒ろう (おころう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "怒る (おこる) → 怒ろう (おころう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-okoru-conditionalBa",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "怒る（おこる）",
    "sourceEn": "to get angry / scold (godan verb)",
    "sourceKo": "화내다 (godan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "怒れば",
      "おこれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "怒る (おこる) → 怒れば (おこれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "怒る (おこる) → 怒れば (おこれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-okoru-imperative",
    "level": "B1.1",
    "unitId": "b11-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "怒る（おこる）",
    "sourceEn": "to get angry / scold (godan verb)",
    "sourceKo": "화내다 (godan 동사)",
    "instructionEn": "Conjugate into Imperative (Command) (命令形).",
    "instructionKo": "명령형(命令形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "怒れ",
      "おこれ"
    ],
    "requiredKeyComponents": [
      "これ"
    ],
    "explanationEn": "怒る (おこる) → 怒れ (おこれ). Direct command, signage, quotes, or urgent instructions.",
    "explanationKo": "怒る (おこる) → 怒れ (おこれ). 직접 명령, 표지판, 인용, 긴급 지시 등에 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzukeru-passive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続ける（つづける）",
    "sourceEn": "to continue (transitive) (ichidan verb)",
    "sourceKo": "계속하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続けられる",
      "つづけられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "続ける (つづける) → 続けられる (つづけられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "続ける (つづける) → 続けられる (つづけられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzukeru-causative",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続ける（つづける）",
    "sourceEn": "to continue (transitive) (ichidan verb)",
    "sourceKo": "계속하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続けさせる",
      "つづけさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "続ける (つづける) → 続けさせる (つづけさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "続ける (つづける) → 続けさせる (つづけさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzukeru-causativePassive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続ける（つづける）",
    "sourceEn": "to continue (transitive) (ichidan verb)",
    "sourceKo": "계속하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続けさせられる",
      "つづけさせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "続ける (つづける) → 続けさせられる (つづけさせられる). Expresses being made or compelled to do something.",
    "explanationKo": "続ける (つづける) → 続けさせられる (つづけさせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzukeru-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続ける（つづける）",
    "sourceEn": "to continue (transitive) (ichidan verb)",
    "sourceKo": "계속하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続ければ",
      "つづければ"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "続ける (つづける) → 続ければ (つづければ). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "続ける (つづける) → 続ければ (つづければ). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzukeru-volitional",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続ける（つづける）",
    "sourceEn": "to continue (transitive) (ichidan verb)",
    "sourceKo": "계속하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続けよう",
      "つづけよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "続ける (つづける) → 続けよう (つづけよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "続ける (つづける) → 続けよう (つづけよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzuku-passive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続く（つづく）",
    "sourceEn": "to continue (intransitive) (godan verb)",
    "sourceKo": "계속되다 (godan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続かれる",
      "つづかれる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "続く (つづく) → 続かれる (つづかれる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "続く (つづく) → 続かれる (つづかれる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzuku-causative",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続く（つづく）",
    "sourceEn": "to continue (intransitive) (godan verb)",
    "sourceKo": "계속되다 (godan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続かせる",
      "つづかせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "続く (つづく) → 続かせる (つづかせる). Expresses making or letting someone perform an action.",
    "explanationKo": "続く (つづく) → 続かせる (つづかせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzuku-causativePassive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続く（つづく）",
    "sourceEn": "to continue (intransitive) (godan verb)",
    "sourceKo": "계속되다 (godan 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続かせられる",
      "つづかせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "続く (つづく) → 続かせられる (つづかせられる). Expresses being made or compelled to do something.",
    "explanationKo": "続く (つづく) → 続かせられる (つづかせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzuku-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続く（つづく）",
    "sourceEn": "to continue (intransitive) (godan verb)",
    "sourceKo": "계속되다 (godan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続けば",
      "つづけば"
    ],
    "requiredKeyComponents": [
      "けば"
    ],
    "explanationEn": "続く (つづく) → 続けば (つづけば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "続く (つづく) → 続けば (つづけば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-tsuzuku-volitional",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "続く（つづく）",
    "sourceEn": "to continue (intransitive) (godan verb)",
    "sourceKo": "계속되다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "続こう",
      "つづこう"
    ],
    "requiredKeyComponents": [
      "こう"
    ],
    "explanationEn": "続く (つづく) → 続こう (つづこう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "続く (つづく) → 続こう (つづこう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimeru-passive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決める（きめる）",
    "sourceEn": "to decide (transitive) (ichidan verb)",
    "sourceKo": "결정하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決められる",
      "きめられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "決める (きめる) → 決められる (きめられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "決める (きめる) → 決められる (きめられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimeru-causative",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決める（きめる）",
    "sourceEn": "to decide (transitive) (ichidan verb)",
    "sourceKo": "결정하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決めさせる",
      "きめさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "決める (きめる) → 決めさせる (きめさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "決める (きめる) → 決めさせる (きめさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimeru-causativePassive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決める（きめる）",
    "sourceEn": "to decide (transitive) (ichidan verb)",
    "sourceKo": "결정하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決めさせられる",
      "きめさせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "決める (きめる) → 決めさせられる (きめさせられる). Expresses being made or compelled to do something.",
    "explanationKo": "決める (きめる) → 決めさせられる (きめさせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimeru-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決める（きめる）",
    "sourceEn": "to decide (transitive) (ichidan verb)",
    "sourceKo": "결정하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決めれば",
      "きめれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "決める (きめる) → 決めれば (きめれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "決める (きめる) → 決めれば (きめれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimeru-volitional",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決める（きめる）",
    "sourceEn": "to decide (transitive) (ichidan verb)",
    "sourceKo": "결정하다 (ichidan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決めよう",
      "きめよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "決める (きめる) → 決めよう (きめよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "決める (きめる) → 決めよう (きめよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimaru-passive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決まる（きまる）",
    "sourceEn": "to be decided (intransitive) (godan verb)",
    "sourceKo": "결정되다 (godan 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決まられる",
      "きまられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "決まる (きまる) → 決まられる (きまられる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "決まる (きまる) → 決まられる (きまられる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimaru-causative",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決まる（きまる）",
    "sourceEn": "to be decided (intransitive) (godan verb)",
    "sourceKo": "결정되다 (godan 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決まらせる",
      "きまらせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "決まる (きまる) → 決まらせる (きまらせる). Expresses making or letting someone perform an action.",
    "explanationKo": "決まる (きまる) → 決まらせる (きまらせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimaru-causativePassive",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決まる（きまる）",
    "sourceEn": "to be decided (intransitive) (godan verb)",
    "sourceKo": "결정되다 (godan 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決まらせられる",
      "きまらせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "決まる (きまる) → 決まらせられる (きまらせられる). Expresses being made or compelled to do something.",
    "explanationKo": "決まる (きまる) → 決まらせられる (きまらせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimaru-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決まる（きまる）",
    "sourceEn": "to be decided (intransitive) (godan verb)",
    "sourceKo": "결정되다 (godan 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決まれば",
      "きまれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "決まる (きまる) → 決まれば (きまれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "決まる (きまる) → 決まれば (きまれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kimaru-volitional",
    "level": "B1.2",
    "unitId": "b12-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "決まる（きまる）",
    "sourceEn": "to be decided (intransitive) (godan verb)",
    "sourceKo": "결정되다 (godan 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "決まろう",
      "きまろう"
    ],
    "requiredKeyComponents": [
      "ろう"
    ],
    "explanationEn": "決まる (きまる) → 決まろう (きまろう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "決まる (きまる) → 決まろう (きまろう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kentou-passive",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "検討する（けんとうする）",
    "sourceEn": "to examine / review formally (irregular verb)",
    "sourceKo": "검토하다 (irregular 동사)",
    "instructionEn": "Conjugate into Passive (受け身) (受身形).",
    "instructionKo": "수동형 (受け身)(受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "検討される",
      "けんとうされる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "検討する (けんとうする) → 検討される (けんとうされる). Focuses on the affected participant (\"be done to\") or neutral objective events.",
    "explanationKo": "検討する (けんとうする) → 検討される (けんとうされる). 영향을 받는 대상(\"~당하다/되다\")이나 객관적 사건을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kentou-causative",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "検討する（けんとうする）",
    "sourceEn": "to examine / review formally (irregular verb)",
    "sourceKo": "검토하다 (irregular 동사)",
    "instructionEn": "Conjugate into Causative (使役) (使役形).",
    "instructionKo": "사역형 (使役)(使役形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "検討させる",
      "けんとうさせる"
    ],
    "requiredKeyComponents": [
      "せる"
    ],
    "explanationEn": "検討する (けんとうする) → 検討させる (けんとうさせる). Expresses making or letting someone perform an action.",
    "explanationKo": "検討する (けんとうする) → 検討させる (けんとうさせる). 누군가에게 행동을 시키거나 허락함(\"~시키다/~하게 하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kentou-causativePassive",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "検討する（けんとうする）",
    "sourceEn": "to examine / review formally (irregular verb)",
    "sourceKo": "검토하다 (irregular 동사)",
    "instructionEn": "Conjugate into Causative-Passive (使役受身形).",
    "instructionKo": "사역수동형(使役受身形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "検討させられる",
      "けんとうさせられる"
    ],
    "requiredKeyComponents": [
      "れる"
    ],
    "explanationEn": "検討する (けんとうする) → 検討させられる (けんとうさせられる). Expresses being made or compelled to do something.",
    "explanationKo": "検討する (けんとうする) → 検討させられる (けんとうさせられる). 타의에 의해 어쩔 수 없이 하게 됨(\"~하게 되다/강요당하다\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kentou-conditionalBa",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "検討する（けんとうする）",
    "sourceEn": "to examine / review formally (irregular verb)",
    "sourceKo": "검토하다 (irregular 동사)",
    "instructionEn": "Conjugate into Conditional (ば-Form) (仮定形（ば）).",
    "instructionKo": "조건형 (ば형)(仮定形（ば）) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "検討すれば",
      "けんとうすれば"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "検討する (けんとうする) → 検討すれば (けんとうすれば). General or hypothetical condition (\"if / provided that\").",
    "explanationKo": "検討する (けんとうする) → 検討すれば (けんとうすれば). 일반적이거나 가정적인 조건(\"~하면\")을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-v-v-kentou-volitional",
    "level": "B2.2",
    "unitId": "b22-u01",
    "targetId": "G149",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "検討する（けんとうする）",
    "sourceEn": "to examine / review formally (irregular verb)",
    "sourceKo": "검토하다 (irregular 동사)",
    "instructionEn": "Conjugate into Volitional (\"Let’s / intend to\") (意向形).",
    "instructionKo": "의지형 (~하자 / ~하려 하다)(意向形) 형태로 정확히 활용하세요.",
    "expectedAnswers": [
      "検討しよう",
      "けんとうしよう"
    ],
    "requiredKeyComponents": [
      "よう"
    ],
    "explanationEn": "検討する (けんとうする) → 検討しよう (けんとうしよう). Casual \"let’s\" and stem for 〜と思う (intention).",
    "explanationKo": "検討する (けんとうする) → 検討しよう (けんとうしよう). 친근한 권유(\"~하자\") 및 〜と思う(의도)의 앞부분으로 쓰입니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-presentPolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "高いです",
      "たかいです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "高い (たかい) → 高いです (たかいです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "高い (たかい) → 高いです (たかいです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-negativePlain",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "高くない",
      "たかくない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "高い (たかい) → 高くない (たかくない). Casual negative (高くない / 静かではない).",
    "explanationKo": "高い (たかい) → 高くない (たかくない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-negativePolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "高くないです",
      "たかくないです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "高い (たかい) → 高くないです (たかくないです). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "高い (たかい) → 高くないです (たかくないです). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-pastPlain",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "高かった",
      "たかかった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "高い (たかい) → 高かった (たかかった). Casual past (高かった / 静かだった).",
    "explanationKo": "高い (たかい) → 高かった (たかかった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-pastPolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "高かったです",
      "たかかったです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "高い (たかい) → 高かったです (たかかったです). Polite past (高かったです / 静かでした).",
    "explanationKo": "高い (たかい) → 高かったです (たかかったです). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-teForm",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "高くて",
      "たかくて"
    ],
    "requiredKeyComponents": [
      "くて"
    ],
    "explanationEn": "高い (たかい) → 高くて (たかくて). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "高い (たかい) → 高くて (たかくて). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-takai-conditionalBa",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "高い（たかい）",
    "sourceEn": "high / expensive (い-adjective)",
    "sourceKo": "높다 / 비싸다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "高ければ",
      "たかければ"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "高い (たかい) → 高ければ (たかければ). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "高い (たかい) → 高ければ (たかければ). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-presentPolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "いいです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "いい (いい) → いいです (いいです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "いい (いい) → いいです (いいです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-negativePlain",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "よくない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "いい (いい) → よくない (よくない). Casual negative (高くない / 静かではない).",
    "explanationKo": "いい (いい) → よくない (よくない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-negativePolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "よくないです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "いい (いい) → よくないです (よくないです). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "いい (いい) → よくないです (よくないです). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-pastPlain",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "よかった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "いい (いい) → よかった (よかった). Casual past (高かった / 静かだった).",
    "explanationKo": "いい (いい) → よかった (よかった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-pastPolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "よかったです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "いい (いい) → よかったです (よかったです). Polite past (高かったです / 静かでした).",
    "explanationKo": "いい (いい) → よかったです (よかったです). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-teForm",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "よくて"
    ],
    "requiredKeyComponents": [
      "くて"
    ],
    "explanationEn": "いい (いい) → よくて (よくて). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "いい (いい) → よくて (よくて). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-ii-conditionalBa",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "いい（いい）",
    "sourceEn": "good (irregular よ- stem) (い-adjective)",
    "sourceKo": "좋다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "よければ"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "いい (いい) → よければ (よければ). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "いい (いい) → よければ (よければ). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-presentPolite",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しいです",
      "いそがしいです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しいです (いそがしいです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "忙しい (いそがしい) → 忙しいです (いそがしいです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-negativePlain",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しくない",
      "いそがしくない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しくない (いそがしくない). Casual negative (高くない / 静かではない).",
    "explanationKo": "忙しい (いそがしい) → 忙しくない (いそがしくない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-negativePolite",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しくないです",
      "いそがしくないです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しくないです (いそがしくないです). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "忙しい (いそがしい) → 忙しくないです (いそがしくないです). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-pastPlain",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しかった",
      "いそがしかった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しかった (いそがしかった). Casual past (高かった / 静かだった).",
    "explanationKo": "忙しい (いそがしい) → 忙しかった (いそがしかった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-pastPolite",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しかったです",
      "いそがしかったです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しかったです (いそがしかったです). Polite past (高かったです / 静かでした).",
    "explanationKo": "忙しい (いそがしい) → 忙しかったです (いそがしかったです). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-teForm",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しくて",
      "いそがしくて"
    ],
    "requiredKeyComponents": [
      "くて"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しくて (いそがしくて). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "忙しい (いそがしい) → 忙しくて (いそがしくて). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-isogashii-conditionalBa",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "忙しい（いそがしい）",
    "sourceEn": "busy (い-adjective)",
    "sourceKo": "바쁘다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "忙しければ",
      "いそがしければ"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "忙しい (いそがしい) → 忙しければ (いそがしければ). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "忙しい (いそがしい) → 忙しければ (いそがしければ). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-presentPolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かです",
      "しずかです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "静か (しずか) → 静かです (しずかです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "静か (しずか) → 静かです (しずかです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-negativePlain",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かではない",
      "しずかではない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "静か (しずか) → 静かではない (しずかではない). Casual negative (高くない / 静かではない).",
    "explanationKo": "静か (しずか) → 静かではない (しずかではない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-negativePolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かではありません",
      "しずかではありません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "静か (しずか) → 静かではありません (しずかではありません). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "静か (しずか) → 静かではありません (しずかではありません). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-pastPlain",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かだった",
      "しずかだった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "静か (しずか) → 静かだった (しずかだった). Casual past (高かった / 静かだった).",
    "explanationKo": "静か (しずか) → 静かだった (しずかだった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-pastPolite",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かでした",
      "しずかでした"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "静か (しずか) → 静かでした (しずかでした). Polite past (高かったです / 静かでした).",
    "explanationKo": "静か (しずか) → 静かでした (しずかでした). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-teForm",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かで",
      "しずかで"
    ],
    "requiredKeyComponents": [
      "かで"
    ],
    "explanationEn": "静か (しずか) → 静かで (しずかで). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "静か (しずか) → 静かで (しずかで). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-shizuka-conditionalBa",
    "level": "A1.1",
    "unitId": "a11-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "静か（しずか）",
    "sourceEn": "quiet (な-adjective)",
    "sourceKo": "조용하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "静かなら",
      "しずかなら"
    ],
    "requiredKeyComponents": [
      "なら"
    ],
    "explanationEn": "静か (しずか) → 静かなら (しずかなら). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "静か (しずか) → 静かなら (しずかなら). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-presentPolite",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利です",
      "べんりです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "便利 (べんり) → 便利です (べんりです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "便利 (べんり) → 便利です (べんりです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-negativePlain",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利ではない",
      "べんりではない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "便利 (べんり) → 便利ではない (べんりではない). Casual negative (高くない / 静かではない).",
    "explanationKo": "便利 (べんり) → 便利ではない (べんりではない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-negativePolite",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利ではありません",
      "べんりではありません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "便利 (べんり) → 便利ではありません (べんりではありません). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "便利 (べんり) → 便利ではありません (べんりではありません). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-pastPlain",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利だった",
      "べんりだった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "便利 (べんり) → 便利だった (べんりだった). Casual past (高かった / 静かだった).",
    "explanationKo": "便利 (べんり) → 便利だった (べんりだった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-pastPolite",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利でした",
      "べんりでした"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "便利 (べんり) → 便利でした (べんりでした). Polite past (高かったです / 静かでした).",
    "explanationKo": "便利 (べんり) → 便利でした (べんりでした). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-teForm",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利で",
      "べんりで"
    ],
    "requiredKeyComponents": [
      "りで"
    ],
    "explanationEn": "便利 (べんり) → 便利で (べんりで). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "便利 (べんり) → 便利で (べんりで). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-benri-conditionalBa",
    "level": "A1.2",
    "unitId": "a12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "便利（べんり）",
    "sourceEn": "convenient (な-adjective)",
    "sourceKo": "편리하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "便利なら",
      "べんりなら"
    ],
    "requiredKeyComponents": [
      "なら"
    ],
    "explanationEn": "便利 (べんり) → 便利なら (べんりなら). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "便利 (べんり) → 便利なら (べんりなら). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-presentPolite",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しいです",
      "むずかしいです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "難しい (むずかしい) → 難しいです (むずかしいです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "難しい (むずかしい) → 難しいです (むずかしいです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-negativePlain",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しくない",
      "むずかしくない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "難しい (むずかしい) → 難しくない (むずかしくない). Casual negative (高くない / 静かではない).",
    "explanationKo": "難しい (むずかしい) → 難しくない (むずかしくない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-negativePolite",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しくないです",
      "むずかしくないです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "難しい (むずかしい) → 難しくないです (むずかしくないです). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "難しい (むずかしい) → 難しくないです (むずかしくないです). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-pastPlain",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しかった",
      "むずかしかった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "難しい (むずかしい) → 難しかった (むずかしかった). Casual past (高かった / 静かだった).",
    "explanationKo": "難しい (むずかしい) → 難しかった (むずかしかった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-pastPolite",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しかったです",
      "むずかしかったです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "難しい (むずかしい) → 難しかったです (むずかしかったです). Polite past (高かったです / 静かでした).",
    "explanationKo": "難しい (むずかしい) → 難しかったです (むずかしかったです). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-teForm",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しくて",
      "むずかしくて"
    ],
    "requiredKeyComponents": [
      "くて"
    ],
    "explanationEn": "難しい (むずかしい) → 難しくて (むずかしくて). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "難しい (むずかしい) → 難しくて (むずかしくて). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-muzukashii-conditionalBa",
    "level": "A2.1",
    "unitId": "a21-u02",
    "targetId": "G033",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "難しい（むずかしい）",
    "sourceEn": "difficult (い-adjective)",
    "sourceKo": "어렵다 (い형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "難しければ",
      "むずかしければ"
    ],
    "requiredKeyComponents": [
      "れば"
    ],
    "explanationEn": "難しい (むずかしい) → 難しければ (むずかしければ). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "難しい (むずかしい) → 難しければ (むずかしければ). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-presentPolite",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要です",
      "ひつようです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "必要 (ひつよう) → 必要です (ひつようです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "必要 (ひつよう) → 必要です (ひつようです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-negativePlain",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要ではない",
      "ひつようではない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "必要 (ひつよう) → 必要ではない (ひつようではない). Casual negative (高くない / 静かではない).",
    "explanationKo": "必要 (ひつよう) → 必要ではない (ひつようではない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-negativePolite",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要ではありません",
      "ひつようではありません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "必要 (ひつよう) → 必要ではありません (ひつようではありません). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "必要 (ひつよう) → 必要ではありません (ひつようではありません). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-pastPlain",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要だった",
      "ひつようだった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "必要 (ひつよう) → 必要だった (ひつようだった). Casual past (高かった / 静かだった).",
    "explanationKo": "必要 (ひつよう) → 必要だった (ひつようだった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-pastPolite",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要でした",
      "ひつようでした"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "必要 (ひつよう) → 必要でした (ひつようでした). Polite past (高かったです / 静かでした).",
    "explanationKo": "必要 (ひつよう) → 必要でした (ひつようでした). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-teForm",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要で",
      "ひつようで"
    ],
    "requiredKeyComponents": [
      "うで"
    ],
    "explanationEn": "必要 (ひつよう) → 必要で (ひつようで). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "必要 (ひつよう) → 必要で (ひつようで). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-hitsuyou-conditionalBa",
    "level": "A2.2",
    "unitId": "a22-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "必要（ひつよう）",
    "sourceEn": "necessary (な-adjective)",
    "sourceKo": "필요하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "必要なら",
      "ひつようなら"
    ],
    "requiredKeyComponents": [
      "なら"
    ],
    "explanationEn": "必要 (ひつよう) → 必要なら (ひつようなら). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "必要 (ひつよう) → 必要なら (ひつようなら). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-presentPolite",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Present Polite (丁寧形・現在).",
    "instructionKo": "이 형용사를 정중 현재형(丁寧形・現在) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑です",
      "ふくざつです"
    ],
    "requiredKeyComponents": [
      "です"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑です (ふくざつです). Standard polite non-past predicate (高いです / 静かです).",
    "explanationKo": "複雑 (ふくざつ) → 複雑です (ふくざつです). 표준 정중체 비과거 술어 (高いです / 静かです).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-negativePlain",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Plain (ない形).",
    "instructionKo": "이 형용사를 보통 부정형 (ない형)(ない形) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑ではない",
      "ふくざつではない"
    ],
    "requiredKeyComponents": [
      "ない"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑ではない (ふくざつではない). Casual negative (高くない / 静かではない).",
    "explanationKo": "複雑 (ふくざつ) → 複雑ではない (ふくざつではない). 보통체 부정 (高くない / 静かではない).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-negativePolite",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Negative Polite (丁寧・否定).",
    "instructionKo": "이 형용사를 정중 부정형(丁寧・否定) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑ではありません",
      "ふくざつではありません"
    ],
    "requiredKeyComponents": [
      "せん"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑ではありません (ふくざつではありません). Polite negative (高くありません / 静かではありません).",
    "explanationKo": "複雑 (ふくざつ) → 複雑ではありません (ふくざつではありません). 정중체 부정 (高くありません / 静かではありません).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-pastPlain",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Plain (た形・過去).",
    "instructionKo": "이 형용사를 보통 과거형 (た형)(た形・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑だった",
      "ふくざつだった"
    ],
    "requiredKeyComponents": [
      "った"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑だった (ふくざつだった). Casual past (高かった / 静かだった).",
    "explanationKo": "複雑 (ふくざつ) → 複雑だった (ふくざつだった). 보통체 과거 (高かった / 静かだった).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-pastPolite",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Past Polite (丁寧・過去).",
    "instructionKo": "이 형용사를 정중 과거형(丁寧・過去) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑でした",
      "ふくざつでした"
    ],
    "requiredKeyComponents": [
      "した"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑でした (ふくざつでした). Polite past (高かったです / 静かでした).",
    "explanationKo": "複雑 (ふくざつ) → 複雑でした (ふくざつでした). 정중체 과거 (高かったです / 静かでした).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-teForm",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Te-Form (Connective) (て形).",
    "instructionKo": "이 형용사를 연결형 (て형)(て形) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑で",
      "ふくざつで"
    ],
    "requiredKeyComponents": [
      "つで"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑で (ふくざつで). Connects adjectives or gives soft reasons (高くて / 静かで).",
    "explanationKo": "複雑 (ふくざつ) → 複雑で (ふくざつで). 형용사를 이어 말하거나 완곡한 이유를 제시합니다 (高くて / 静かで).",
    "provenance": "bunsho_31_supplementary"
  },
  {
    "id": "mconj-a-adj-fukuzatsu-conditionalBa",
    "level": "B1.2",
    "unitId": "b12-u02",
    "targetId": "G035",
    "kind": "conjugation",
    "derivationKind": "verified_morphological",
    "sourceJa": "複雑（ふくざつ）",
    "sourceEn": "complex / complicated (な-adjective)",
    "sourceKo": "복잡하다 (な형용사)",
    "instructionEn": "Conjugate this adjective into Conditional (〜ば) (ば条件形).",
    "instructionKo": "이 형용사를 조건형 (〜ば)(ば条件形) 형태로 활용하세요.",
    "expectedAnswers": [
      "複雑なら",
      "ふくざつなら"
    ],
    "requiredKeyComponents": [
      "なら"
    ],
    "explanationEn": "複雑 (ふくざつ) → 複雑なら (ふくざつなら). Hypothetical condition (\"if it is...\", 高ければ / 静かなら).",
    "explanationKo": "複雑 (ふくざつ) → 複雑なら (ふくざつなら). 가정 조건(\"~하다면\", 高ければ / 静かなら)을 나타냅니다.",
    "provenance": "bunsho_31_supplementary"
  }
];
