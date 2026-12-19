import type { ReadingProductionPrompt } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Passage-Specific Reading Production Activities (A1.1, A1.2, A2.1, A2.2)
 * Count: 75 passages (100% grounded in passage content; zero title-only templates or mechanical slice fragments).
 */
export const READING_PRODUCTION_A1_A2: Record<string, ReadingProductionPrompt> = {
  "a11-u01": {
    "id": "rprod-a11-u01",
    "readingId": "a11-u01",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u01",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Meeting a New Neighbor\" (In the lobby of an apartment building in Tokyo during the morning.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「새 이웃과의 첫인사」(아침 시간, 도쿄 아파트 로비에서 나눈 인사.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (He is an office worker).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(회사원이다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、学生ではありません。会社員です。どうぞよろしくお願いします。 これからぜひお話ししましょう。",
    "modelAnswerEn": "I see! No, I am not a student. I am an office worker. Pleased to meet you. Let us talk more from now on.",
    "modelAnswerKo": "그렇군요. 아니요, 학생이 아닙니다. 회사원입니다. 잘 부탁드립니다. 앞으로 꼭 많이 이야기 나눠요.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Meeting a New Neighbor\" (He is an office worker)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「새 이웃과의 첫인사」 대화의 핵심 내용(회사원이다)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u02": {
    "id": "rprod-a11-u02",
    "readingId": "a11-u02",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u02",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"At the Study Desk\" (Two classmates checking items left on a classroom desk.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「공부 책상 위에서」(교실 책상 위에 놓인 물건을 확인하는 두 학우.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (It belongs to Anna).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(안나 것이다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、そのノートは私のです。ありがとうございます。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! No, that notebook is mine. Thank you. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 아니요, 그 노트는 제 것입니다. 감사합니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"At the Study Desk\" (It belongs to Anna)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「공부 책상 위에서」 대화의 핵심 내용(안나 것이다)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u03": {
    "id": "rprod-a11-u03",
    "readingId": "a11-u03",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u03",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Finding Your Way in a Department Store\" (Asking a clerk where facilities are inside a store.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「백화점에서 길 찾기」(매장 안에서 직원에게 시설 위치를 묻는 상황.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (On the third floor).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(3층)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、ここは一階です。本屋は三階です。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! No, this is the first floor. The bookstore is on the third floor. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 아니요, 여기는 1층입니다. 서점은 3층이에요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Finding Your Way in a Department Store\" (On the third floor)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「백화점에서 길 찾기」 대화의 핵심 내용(3층)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u04": {
    "id": "rprod-a11-u04",
    "readingId": "a11-u04",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u04",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Library Opening Hours\" (Two students checking the city library schedule.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「도서관 이용 시간」(시립 도서관 개관 시간을 확인하는 두 학생.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (At 9:00 AM).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(오전 9시)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。九時から午後七時までです。月曜日は休みです。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! It is from 9:00 to 7:00 PM. Monday is a closed day. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 9시부터 오후 7시까지입니다. 월요일은 휴관일이에요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Library Opening Hours\" (At 9:00 AM)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「도서관 이용 시간」 대화의 핵심 내용(오전 9시)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u05": {
    "id": "rprod-a11-u05",
    "readingId": "a11-u05",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u05",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"A Quiet Park Near the Station\" (Talking about what is inside a neighborhood park.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「역 근처의 조용한 공원」(동네 공원 안에 무엇이 있는지 이야기하는 장면.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (Two cats).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(고양이 두 마리)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、犬はいません。木の下に猫が二匹います。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! No, there is no dog. There are two cats under the tree. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 아니요, 강아지는 없어요. 나무 아래에 고양이가 두 마리 있어요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"A Quiet Park Near the Station\" (Two cats)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「역 근처의 조용한 공원」 대화의 핵심 내용(고양이 두 마리)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u06": {
    "id": "rprod-a11-u06",
    "readingId": "a11-u06",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u06",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Morning Breakfast Routine\" (Coworkers chatting over morning coffee about breakfast.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「아침 식사 일상」(아침 커피를 마시며 아침 식사에 대해 나누는 직장 동료들의 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (She listens to music).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(음악을 듣는다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、新聞は読みません。音楽を聞きます。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! No, I do not read the newspaper. I listen to music. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 아니요, 신문은 읽지 않아요. 음악을 들어요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Morning Breakfast Routine\" (She listens to music)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「아침 식사 일상」 대화의 핵심 내용(음악을 듣는다)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u07": {
    "id": "rprod-a11-u07",
    "readingId": "a11-u07",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u07",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Weekend Trip to Kyoto\" (Talking about plans to travel to Kyoto on Sunday.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「주말 교토 여행」(일요일 교토 나들이 계획을 나누는 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (By train with a friend).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(친구와 전철로)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、電車で行きます。夜九時に家へ帰ります。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! No, I will go by train. I will return home at 9:00 at night. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 아니요, 전철로 갑니다. 밤 9시에 집으로 돌아옵니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Weekend Trip to Kyoto\" (By train with a friend)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「주말 교토 여행」 대화의 핵심 내용(친구와 전철로)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u08": {
    "id": "rprod-a11-u08",
    "readingId": "a11-u08",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u08",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Studying Japanese After Work\" (Asking a friend where they usually study and eat lunch.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「퇴근 후 일본어 공부」(평소 어디서 공부하고 점심을 먹는지 친구에게 묻는 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (At the company cafeteria).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(회사 구내식당에서)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。はい、毎晩一時間勉強します。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Yes, I study every evening for one hour. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 네, 매일 밤 한 시간씩 공부합니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Studying Japanese After Work\" (At the company cafeteria)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「퇴근 후 일본어 공부」 대화의 핵심 내용(회사 구내식당에서)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u09": {
    "id": "rprod-a11-u09",
    "readingId": "a11-u09",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u09",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Trying a New Ramen Shop\" (Two friends talking outside a newly opened ramen shop on a cold day.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「새로 연 라멘집 가 보기」(추운 날 새로 개업한 라멘집 앞에서 두 친구가 나누는 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (Very delicious and not expensive).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(아주 맛있고 비싸지 않다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいですね。熱いラーメンはいいですね。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! That’s nice. Hot ramen is great. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 좋네요. 뜨거운 라멘은 정말 좋죠. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Trying a New Ramen Shop\" (Very delicious and not expensive)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「새로 연 라멘집 가 보기」 대화의 핵심 내용(아주 맛있고 비싸지 않다)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a11-u10": {
    "id": "rprod-a11-u10",
    "readingId": "a11-u10",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u10",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Favorite Music & Weekend Sports\" (Two classmates getting to know each other’s interests.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「좋아하는 음악과 주말 스포츠」(서로의 취향과 관심사를 알아가는 두 학우.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.1. Reference the concrete detail from the conversation (She likes tennis, but is not very good at it yet).",
    "constraintsKo": "A1.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(테니스를 좋아하지만 아직 그다지 잘하지는 못한다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。テニスが好きですが、あまり上手ではありません。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! I like tennis, but I am not very skilled at it. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 테니스를 좋아하지만 그다지 잘하지는 못해요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Favorite Music & Weekend Sports\" (She likes tennis, but is not very good at it yet)",
      "Uses natural A1.1 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「좋아하는 음악과 주말 스포츠」 대화의 핵심 내용(테니스를 좋아하지만 아직 그다지 잘하지는 못한다)을 정확히 받아 주었다",
      "A1.1 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a11-ex01": {
    "id": "rprod-read-a11-ex01",
    "readingId": "read-a11-ex01",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u03",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"Station Bakery Sign & Menu\" (A chalkboard sign outside a small neighborhood bakery near the station.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「역 앞 빵집 안내판과 메뉴」(역 근처 작은 동네 빵집 앞에 놓인 칠판 안내판.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.1). Highlight useful patterns such as ここ・これ / 〜は〜円です / 〜から〜まで.",
    "constraintsKo": "A1.1 수준의 명확한 정중체(です/ます)로 작성하고 ここ・これ / 〜は〜円です / 〜から〜まで 표현을 활용해 보세요.",
    "modelAnswerJa": "ここはさくらパン屋です。駅の前にあります。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "This is Sakura Bakery. It is in front of the station. Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "여기는 사쿠라 빵집입니다. 역 앞에 있습니다. 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"Station Bakery Sign & Menu\" (e.g., Sunday)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.1 grammar (ここ・これ / 〜は〜円です / 〜から〜まで)"
    ],
    "rubricKo": [
      "「역 앞 빵집 안내판과 메뉴」의 구체적 정보(예: 일요일)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.1 문법(ここ・これ / 〜は〜円です / 〜から〜まで)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G004",
      "G007",
      "G010"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a11-ex02": {
    "id": "rprod-read-a11-ex02",
    "readingId": "read-a11-ex02",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u05",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"Inside My Desk & Study Room\" (A beginner’s short note describing objects in their study room.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「내 책상과 공부방 풍경」(초급 학습자가 자신의 공부방 물건을 소개하는 짧은 글.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.1). Highlight useful patterns such as 〜に〜があります / 〜に〜がいます / 上・中・隣.",
    "constraintsKo": "A1.1 수준의 명확한 정중체(です/ます)로 작성하고 〜に〜があります / 〜に〜がいます / 上・中・隣 표현을 활용해 보세요.",
    "modelAnswerJa": "私の部屋は小さいですが、とても静かです。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "My room is small, but it is very quiet. Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "제 방은 작지만 아주 조용합니다. 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"Inside My Desk & Study Room\" (e.g., Near the window)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.1 grammar (〜に〜があります / 〜に〜がいます / 上・中・隣)"
    ],
    "rubricKo": [
      "「내 책상과 공부방 풍경」의 구체적 정보(예: 창문 근처에)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.1 문법(〜に〜があります / 〜に〜がいます / 上・中・隣)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G012",
      "G013",
      "G014"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a11-ex03": {
    "id": "rprod-read-a11-ex03",
    "readingId": "read-a11-ex03",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u04",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"City Library Hours Notice\" (An information card handed out to new library cardholders.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「시립 도서관 이용 안내」(신규 도서관 회원에게 배부되는 이용 안내 카드.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.1). Highlight useful patterns such as 〜から〜まで / 〜階にあります / 何曜日.",
    "constraintsKo": "A1.1 수준의 명확한 정중체(です/ます)로 작성하고 〜から〜まで / 〜階にあります / 何曜日 표현을 활용해 보세요.",
    "modelAnswerJa": "市民図書館は火曜日から日曜日まで開いています。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "The city library is open from Tuesday through Sunday. Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "시민 도서관은 화요일부터 일요일까지 열려 있습니다. 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"City Library Hours Notice\" (e.g., Second floor)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.1 grammar (〜から〜まで / 〜階にあります / 何曜日)"
    ],
    "rubricKo": [
      "「시립 도서관 이용 안내」의 구체적 정보(예: 2층)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.1 문법(〜から〜まで / 〜階にあります / 何曜日)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G009",
      "G010",
      "G011"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a11-ex04": {
    "id": "rprod-read-a11-ex04",
    "readingId": "read-a11-ex04",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u07",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"Short Message: Meeting at the Station\" (A short chat message from a classmate confirming morning travel.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「짧은 메시지: 역에서 만나기」(아침 이동 일정을 확인하는 학우의 짧은 메신저 글.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.1). Highlight useful patterns such as 〜で行きます / 〜と行きます / 〜時に.",
    "constraintsKo": "A1.1 수준의 명확한 정중체(です/ます)로 작성하고 〜で行きます / 〜と行きます / 〜時に 표현을 활용해 보세요.",
    "modelAnswerJa": "ケンさん、おはようございます。今日は十時に大学へ行きますか。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "Good morning, Ken. Are you going to the university at 10:00 today? Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "켄 씨, 좋은 아침입니다. 오늘은 10시에 대학에 가십니까? 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"Short Message: Meeting at the Station\" (e.g., By train)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.1 grammar (〜で行きます / 〜と行きます / 〜時に)"
    ],
    "rubricKo": [
      "「짧은 메시지: 역에서 만나기」의 구체적 정보(예: 전철로)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.1 문법(〜で行きます / 〜と行きます / 〜時に)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G018",
      "G019",
      "G020"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a11-ex05": {
    "id": "rprod-read-a11-ex05",
    "readingId": "read-a11-ex05",
    "revision": 1,
    "level": "A1.1",
    "unitId": "a11-u10",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"My Host Family in Nara\" (A short postcard introducing a welcoming host family in Nara.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「나라의 홈스테이 가족」(따뜻한 나라 홈스테이 가족을 소개하는 짧은 엽서.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A1.1 sentences using consistent polite style and patterns such as い形容詞・な形容詞 / 〜が好きです / 〜が上手です.",
    "constraintsKo": "A1.1 수준에 맞는 연결 문장 2개로 작성하며 い形容詞・な形容詞 / 〜が好きです / 〜が上手です 표현을 활용해 보세요.",
    "modelAnswerJa": "奈良のホストファミリーはみんなとても親切です。 奈良は静かできれいな町です。私は奈良が大好きです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "My host family in Nara is very kind. Nara is a quiet and pretty town. I love Nara. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "나라의 호스트 패밀리는 모두 아주 친절합니다. 나라는 조용하고 예쁜 도시입니다. 저는 나라가 정말 좋습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"My Host Family in Nara\" (History)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A1.1 connectors and consistent register (い形容詞・な形容詞 / 〜が好きです / 〜が上手です)"
    ],
    "rubricKo": [
      "「나라의 홈스테이 가족」의 실제 사건과 핵심 세부(역사)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A1.1 연결 표현(い形容詞・な形容詞 / 〜が好きです / 〜が上手です)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G023",
      "G024",
      "G025"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u01": {
    "id": "rprod-a12-u01",
    "readingId": "a12-u01",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u01",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Talking About Last Weekend\" (Monday morning conversation at the office.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「지난 주말 이야기」(월요일 아침 사무실에서 나눈 주말 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (He made curry at home).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(집에서 카레를 만들었다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいえ、外では食べませんでした。家でカレーを作りました。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! No, I did not eat out. I made curry at home. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 아니요, 밖에서는 먹지 않았어요. 집에서 카레를 만들었습니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Talking About Last Weekend\" (He made curry at home)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「지난 주말 이야기」 대화의 핵심 내용(집에서 카레를 만들었다)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u02": {
    "id": "rprod-a12-u02",
    "readingId": "a12-u02",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u02",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Impressions of a Festival\" (Asking a friend how the local summer festival was.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「여름 축제 소감」(친구에게 동네 여름 축제가 어땠는지 묻는 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (Cool and pleasant).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(선선하고 쾌적했다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。昼は少し暑かったですが、夜は涼しかったです。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! It was a little hot during the day, but it was cool at night. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 낮에는 조금 더웠지만 밤에는 선선했어요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Impressions of a Festival\" (Cool and pleasant)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「여름 축제 소감」 대화의 핵심 내용(선선하고 쾌적했다)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u03": {
    "id": "rprod-a12-u03",
    "readingId": "a12-u03",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u03",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"A Busy Morning Schedule\" (Discussing daily morning routines before commuting.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「바쁜 아침 일정」(출근 전 매일의 아침 일과를 이야기하는 장면.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (She takes a walk in the park).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(공원을 산책한다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。シャワーを浴びて、朝ご飯を食べて、八時に家を出ます。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! I take a shower, eat breakfast, and leave the house at 8:00. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 샤워하고 아침을 먹은 뒤 8시에 집을 나섭니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"A Busy Morning Schedule\" (She takes a walk in the park)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「바쁜 아침 일정」 대화의 핵심 내용(공원을 산책한다)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u04": {
    "id": "rprod-a12-u04",
    "readingId": "a12-u04",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u04",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Asking for Help in Class\" (A student asking the Japanese teacher for help with a kanji word.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「수업 시간에 도움 요청하기」(학생이 일본어 선생님께 한자 읽는 법을 여쭙는 상황.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (Teach how to read a kanji).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(한자 읽는 법을 알려 달라고 했다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。いいですよ。ここにふりがなを書いてください。もう一度ゆっくり読みますね。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Sure. Please write the furigana here. I will read it slowly one more time. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 좋아요. 여기에 후리가나를 적어 보세요. 한 번 더 천천히 읽어 드릴게요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Asking for Help in Class\" (Teach how to read a kanji)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「수업 시간에 도움 요청하기」 대화의 핵심 내용(한자 읽는 법을 알려 달라고 했다)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u05": {
    "id": "rprod-a12-u05",
    "readingId": "a12-u05",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u05",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Making Plans for Saturday\" (Two friends arranging to see a movie together.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「토요일 약속 잡기」(함께 영화를 보기로 약속을 잡는 두 친구.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (At 2:00 at the station north exit).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(2시에 역 북쪽 출구에서)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。二時に駅の北口で会いましょう。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Let’s meet at the north exit of the station at 2:00. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 2시에 역 북쪽 출구에서 만나요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Making Plans for Saturday\" (At 2:00 at the station north exit)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「토요일 약속 잡기」 대화의 핵심 내용(2시에 역 북쪽 출구에서)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u06": {
    "id": "rprod-a12-u06",
    "readingId": "a12-u06",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u06",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Ordering Lunch at a Cafe\" (Ordering sandwiches and drinks at a neighborhood cafe.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「카페에서 점심 주문하기」(동네 카페에서 샌드위치와 음료를 주문하는 상황.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (One sandwich and two cups of hot coffee).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(샌드위치 하나와 따뜻한 커피 두 잔)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。カードでお願いします。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! By card, please. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 카드로 결제할게요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Ordering Lunch at a Cafe\" (One sandwich and two cups of hot coffee)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「카페에서 점심 주문하기」 대화의 핵심 내용(샌드위치 하나와 따뜻한 커피 두 잔)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u07": {
    "id": "rprod-a12-u07",
    "readingId": "a12-u07",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u07",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"A Phone Call on a Rainy Afternoon\" (Two friends talking on the phone while waiting for the train.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「비 오는 오후의 통화」(역 앞에서 기다리며 전화로 대화하는 두 친구.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (Waiting for the bus in front of the station).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(역 앞에서 버스를 기다리고 있다)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。はい、降っていますよ。でも傘を持っていますから、大丈夫です。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Yes, it is raining. But since I have an umbrella, I am fine. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 네, 내리고 있어요. 그래도 우산을 가지고 있으니 괜찮아요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"A Phone Call on a Rainy Afternoon\" (Waiting for the bus in front of the station)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「비 오는 오후의 통화」 대화의 핵심 내용(역 앞에서 버스를 기다리고 있다)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u08": {
    "id": "rprod-a12-u08",
    "readingId": "a12-u08",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u08",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Summer Vacation Wishes\" (Friends talking about what they want to do during their next holiday.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「여름휴가 소망」(다음 휴일에 하고 싶은 일을 이야기하는 친구들.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (A new camera).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(새 카메라)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。じゃあ、土曜日にカメラの店を見に行きましょう。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Well then, let’s go look at a camera shop on Saturday. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 그럼 토요일에 카메라 가게를 구경하러 가요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Summer Vacation Wishes\" (A new camera)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「여름휴가 소망」 대화의 핵심 내용(새 카메라)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u09": {
    "id": "rprod-a12-u09",
    "readingId": "a12-u09",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u09",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Leaving Early Today\" (Explaining a schedule change at the end of the afternoon.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「오늘은 일찍 귀가하기」(오후 일과 끝에 일찍 귀가하는 이유를 설명하는 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (Because she has a Japanese test tomorrow).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(내일 일본어 시험이 있기 때문에)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。日本語のテストがありますから、今晩家で復習します。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Because I have a Japanese test, I will review at home tonight. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 일본어 시험이 있어서 오늘 밤 집에서 복습하려고요. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Leaving Early Today\" (Because she has a Japanese test tomorrow)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「오늘은 일찍 귀가하기」 대화의 핵심 내용(내일 일본어 시험이 있기 때문에)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "a12-u10": {
    "id": "rprod-a12-u10",
    "readingId": "a12-u10",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u10",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Choosing Seasons & Travel Options\" (Comparing seasons and travel choices in Japan.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「계절과 여행 선택 비교하기」(일본의 계절과 좋아하는 요리를 비교하는 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (Autumn and tempura).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(가을과 튀김)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。てんぷらが一番好きです。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! I like tempura the best. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 튀김을 가장 좋아합니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Choosing Seasons & Travel Options\" (Autumn and tempura)",
      "Uses natural A1.2 polite conversational phrasing (丁寧語 (Polite conversation))",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「계절과 여행 선택 비교하기」 대화의 핵심 내용(가을과 튀김)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(丁寧語 (Polite conversation))를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a12-ex01": {
    "id": "rprod-read-a12-ex01",
    "readingId": "read-a12-ex01",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u02",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"Postcard from Sapporo Winter Festival\" (A cheerful winter travel postcard written from Hokkaido.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「삿포로 눈축제에서 보낸 엽서」(홋카이도에서 쓴 경쾌한 겨울 여행 엽서.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.2). Highlight useful patterns such as 〜ました / 〜かったです / 〜でした.",
    "constraintsKo": "A1.2 수준의 명확한 정중체(です/ます)로 작성하고 〜ました / 〜かったです / 〜でした 표현을 활용해 보세요.",
    "modelAnswerJa": "先週の土曜日に札幌へ行きました。天気はとても寒かったです。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "Last Saturday I went to Sapporo. The weather was very cold. Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "지난주 토요일에 삿포로에 갔습니다. 날씨는 아주 추웠습니다. 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"Postcard from Sapporo Winter Festival\" (e.g., Warm and not very spicy)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.2 grammar (〜ました / 〜かったです / 〜でした)"
    ],
    "rubricKo": [
      "「삿포로 눈축제에서 보낸 엽서」의 구체적 정보(예: 따뜻하고 별로 맵지 않았다)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.2 문법(〜ました / 〜かったです / 〜でした)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G026",
      "G029",
      "G030"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a12-ex02": {
    "id": "rprod-read-a12-ex02",
    "readingId": "read-a12-ex02",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u04",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"Hotel Front Desk Check-In Guide\" (A short welcome card inside a Japanese business hotel room.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「호텔 프런트 체크인 안내」(일본 비즈니스호텔 객실에 비치된 짧은 환영 안내 카드.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.2). Highlight useful patterns such as 〜てください / 〜て、〜ます / 〜から〜まで.",
    "constraintsKo": "A1.2 수준의 명확한 정중체(です/ます)로 작성하고 〜てください / 〜て、〜ます / 〜から〜まで 표현을 활용해 보세요.",
    "modelAnswerJa": "ようこそ京都ホテルへ。部屋のかぎはカードです。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "Welcome to Kyoto Hotel. Your room key is a card. Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "교토 호텔에 오신 것을 환영합니다. 객실 열쇠는 카드입니다. 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"Hotel Front Desk Check-In Guide\" (e.g., In the first-floor restaurant)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.2 grammar (〜てください / 〜て、〜ます / 〜から〜まで)"
    ],
    "rubricKo": [
      "「호텔 프런트 체크인 안내」의 구체적 정보(예: 1층 레스토랑에서)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.2 문법(〜てください / 〜て、〜ます / 〜から〜まで)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G032",
      "G035",
      "G036"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a12-ex03": {
    "id": "rprod-read-a12-ex03",
    "readingId": "read-a12-ex03",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u06",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Ordering at a Neighborhood Soba Shop\" (Two friends ordering lunch at a traditional soba noodle shop.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「동네 소바집에서 주문하기」(전통 소바집에서 점심을 주문하는 두 친구.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A1.2. Reference the concrete detail from the conversation (Two).",
    "constraintsKo": "A1.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(2인분)를 반영하세요.",
    "modelAnswerJa": "そうなんですね。じゃあ、お茶を二杯お願いします。ありがとうございます。 これからどうぞよろしくお願いします。",
    "modelAnswerEn": "I see! Then two glasses of tea, please. Thank you. I look forward to getting along with you.",
    "modelAnswerKo": "그렇군요. 그럼 녹차 두 잔 부탁드립니다. 감사합니다. 앞으로 잘 부탁드립니다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Ordering at a Neighborhood Soba Shop\" (Two)",
      "Uses natural A1.2 polite conversational phrasing (〜をください / 〜つ・〜杯 / 〜ましょう)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「동네 소바집에서 주문하기」 대화의 핵심 내용(2인분)을 정확히 받아 주었다",
      "A1.2 수준에 맞는 자연스러운 정중 회화체(〜をください / 〜つ・〜杯 / 〜ましょう)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G038",
      "G039",
      "G040"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a12-ex04": {
    "id": "rprod-read-a12-ex04",
    "readingId": "read-a12-ex04",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u08",
    "genre": "journal",
    "taskKind": "personal_response",
    "promptEn": "In \"Short Story: The Lost Umbrella\" (A gentle A1.2 micro-story about an afternoon rain shower and a kind neighbor.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「짧은 이야기: 두고 온 우산」(오후 소나기와 친절한 이웃에 관한 잔잔한 단편.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A1.2 sentences using consistent polite style and patterns such as 〜ています / 〜から / 〜たいです.",
    "constraintsKo": "A1.2 수준에 맞는 연결 문장 2개로 작성하며 〜ています / 〜から / 〜たいです 표현을 활용해 보세요.",
    "modelAnswerJa": "今日の朝はいい天気でしたから、傘を持って出かけませんでした。 そのとき、近所の佐藤さんが傘を貸してくれました。とてもうれしかったです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Because the weather was nice this morning, I went out without taking an umbrella. Just then, my neighbor Sato-san lent me an umbrella. I was very happy. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "오늘 아침은 날씨가 좋아서 우산을 가지고 나가지 않았습니다. 그때 이웃 사토 씨가 우산을 빌려주셨습니다. 정말 기뻤습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Short Story: The Lost Umbrella\" (The morning weather was nice)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A1.2 connectors and consistent register (〜ています / 〜から / 〜たいです)"
    ],
    "rubricKo": [
      "「짧은 이야기: 두고 온 우산」의 실제 사건과 핵심 세부(아침 날씨가 맑았기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A1.2 연결 표현(〜ています / 〜から / 〜たいです)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G042",
      "G045",
      "G047"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a12-ex05": {
    "id": "rprod-read-a12-ex05",
    "readingId": "read-a12-ex05",
    "revision": 1,
    "level": "A1.2",
    "unitId": "a12-u10",
    "genre": "everyday",
    "taskKind": "short_factual",
    "promptEn": "Based on the notice/text \"Comparing Seasons in Japan\" (A beginner class speech comparing spring, summer, autumn, and winter.), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.",
    "promptKo": "안내문 「일본의 사계절 비교하기」(봄·여름·가을·겨울을 비교하는 초급 수업 발표문.)의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.",
    "constraintsEn": "Keep sentences clear and polite (A1.2). Highlight useful patterns such as AよりBのほうが / 〜の中で一番 / 〜が、〜.",
    "constraintsKo": "A1.2 수준의 명확한 정중체(です/ます)로 작성하고 AよりBのほうが / 〜の中で一番 / 〜が、〜 표현을 활용해 보세요.",
    "modelAnswerJa": "日本には春、夏、秋、冬の四つの季節があります。 今度時間があるときに、ぜひ利用してみたいです。",
    "modelAnswerEn": "Japan has four seasons: spring, summer, autumn, and winter. Next time I have free time, I would really like to try it out.",
    "modelAnswerKo": "일본에는 봄, 여름, 가을, 겨울의 네 계절이 있습니다. 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.",
    "rubricEn": [
      "Accurately reports a concrete fact from \"Comparing Seasons in Japan\" (e.g., Because it is cool and fruit is delicious)",
      "Adds a relevant personal plan or reaction in polite Japanese",
      "Uses accurate particles and A1.2 grammar (AよりBのほうが / 〜の中で一番 / 〜が、〜)"
    ],
    "rubricKo": [
      "「일본의 사계절 비교하기」의 구체적 정보(예: 선선하고 과일이 맛있기 때문에)를 정확히 전달했다",
      "정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다",
      "조사와 A1.2 문법(AよりBのほうが / 〜の中で一番 / 〜が、〜)을 바르게 적용했다"
    ],
    "grammarTargets": [
      "G048",
      "G049",
      "G050"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-01": {
    "id": "rprod-read-a21-01",
    "readingId": "read-a21-01",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u03",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Weekend Plans in Kamakura\" (Two friends planning a Saturday day trip to Kamakura over coffee.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「가마쿠라 주말 나들이 계획」(커피를 마시며 토요일 가마쿠라 당일치기를 계획하는 두 친구.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.1. Reference the concrete detail from the conversation (The Great Buddha).",
    "constraintsKo": "A2.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(대불)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。はい。午後は海の近くを歩いたり、抹茶を飲んだりしたいです。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. Yes. In the afternoon, I want to do things like walk near the sea and drink matcha. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 네. 오후에는 바닷가 근처를 걷기도 하고 말차도 마시고 싶어요. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Weekend Plans in Kamakura\" (The Great Buddha)",
      "Uses natural A2.1 polite conversational phrasing (〜てから / 〜たり〜たりする / 〜つもりです)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「가마쿠라 주말 나들이 계획」 대화의 핵심 내용(대불)을 정확히 받아 주었다",
      "A2.1 수준에 맞는 자연스러운 정중 회화체(〜てから / 〜たり〜たりする / 〜つもりです)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-02": {
    "id": "rprod-read-a21-02",
    "readingId": "read-a21-02",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u06",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"My First Homemade Curry\" (A short personal journal entry about learning to cook independently.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「처음 만들어 본 집밥 카레」(자취하며 요리를 배우기 시작한 짧은 개인 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.1 sentences using consistent polite style and patterns such as 可能形 (Potential) / 〜ことができる / 〜ので.",
    "constraintsKo": "A2.1 수준에 맞는 연결 문장 2개로 작성하며 可能形 (Potential) / 〜ことができる / 〜ので 표현을 활용해 보세요.",
    "modelAnswerJa": "先月から一人暮らしを始めたので、毎日料理を練習しています。 とてもおいしくできたので、次は友達にも食べてほしいです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Because I started living alone last month, I have been practicing cooking every day. It turned out very delicious, so next time I want my friends to try it too. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "지난달부터 자취를 시작해서 매일 요리를 연습하고 있어요. 아주 맛있게 완성되어서 다음에는 친구들에게도 먹어 보라고 하고 싶어요. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"My First Homemade Curry\" (They started living alone last month)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.1 connectors and consistent register (可能形 (Potential) / 〜ことができる / 〜ので)"
    ],
    "rubricKo": [
      "「처음 만들어 본 집밥 카레」의 실제 사건과 핵심 세부(지난달부터 자취를 시작했기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.1 연결 표현(可能形 (Potential) / 〜ことができる / 〜ので)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-03": {
    "id": "rprod-read-a21-03",
    "readingId": "read-a21-03",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u04",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Quiet Reading Cafe Guidelines\" (A wooden notice board placed at the entrance of a Kyoto book cafe.). Write a practical 2-sentence Japanese reply confirming the key point (Outside the cafe) and stating your next step.",
    "promptKo": "「조용한 북카페 이용 수칙」(교토 북카페 입구에 놓인 나무 안내판.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(카페 밖에서)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜てもいい / 〜てはいけない / 〜ないでください.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜てもいい / 〜てはいけない / 〜ないでください 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。本を汚してはいけませんので、読み終わったら元の棚に戻してください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. You must not soil the books, so please return them to their original shelf when finished. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 책을 더럽히면 안 되므로 다 읽으신 뒤에는 원래 책장에 꽂아 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Quiet Reading Cafe Guidelines\"",
      "Directly addresses the operational point (Outside the cafe)",
      "States a concrete next step in consistent polite register (〜てもいい / 〜てはいけない / 〜ないでください)"
    ],
    "rubricKo": [
      "「조용한 북카페 이용 수칙」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(카페 밖에서)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex01": {
    "id": "rprod-read-a21-ex01",
    "readingId": "read-a21-ex01",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u01",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Casual Group Chat About Friday Dinner\" (Two university friends messaging in casual plain style about Friday plans.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「금요일 저녁 약속 단톡방」(금요일 저녁 계획을 반말(보통체)로 나누는 두 대학 친구.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.1. Reference the concrete detail from the conversation (She cannot eat very spicy food).",
    "constraintsKo": "A2.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(아주 매운 음식을 못 먹는다는 점)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。大丈夫、甘口もあるって。六時半に改札で会おう。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. No worries, I heard they have mild curry too. Let’s meet at the ticket gate at 6:30. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 괜찮아, 순한 맛도 있대. 6시 반에 개찰구에서 만나자. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Casual Group Chat About Friday Dinner\" (She cannot eat very spicy food)",
      "Uses natural A2.1 polite conversational phrasing (普通体 (だ・辞書形・ない形) / 〜と思う / 意向形)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「금요일 저녁 약속 단톡방」 대화의 핵심 내용(아주 매운 음식을 못 먹는다는 점)을 정확히 받아 주었다",
      "A2.1 수준에 맞는 자연스러운 정중 회화체(普通体 (だ・辞書形・ない形) / 〜と思う / 意向形)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G051",
      "G054",
      "G084"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex02": {
    "id": "rprod-read-a21-ex02",
    "readingId": "read-a21-ex02",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u05",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Public Onsen Etiquette Guide\" (An illustrated etiquette board at the entrance of a hot spring bathhouse in Hakone.). Write a practical 2-sentence Japanese reply confirming the key point (Putting it inside the bathwater) and stating your next step.",
    "promptKo": "「대중 온천 이용 예절 안내」(하코네 온천 입구에 걸린 그림 예절 안내판.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(탕 물속에 넣는 것)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜てから / 〜てはいけません / 〜なくてもいいです.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜てから / 〜てはいけません / 〜なくてもいいです 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。上がる前にタオルでよく水を拭いてから、脱衣所へ戻りましょう。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Before stepping out, wipe off the water well with your towel and then return to the changing room. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 나오기 전에 수건으로 물기를 잘 닦고 나서 탈의실로 돌아갑시다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Public Onsen Etiquette Guide\"",
      "Directly addresses the operational point (Putting it inside the bathwater)",
      "States a concrete next step in consistent polite register (〜てから / 〜てはいけません / 〜なくてもいいです)"
    ],
    "rubricKo": [
      "「대중 온천 이용 예절 안내」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(탕 물속에 넣는 것)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G057",
      "G063",
      "G065"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex03": {
    "id": "rprod-read-a21-ex03",
    "readingId": "read-a21-ex03",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u07",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"My First Night Bus Journey\" (A student’s travel blog entry recounting an overnight bus trip from Tokyo to Kanazawa.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「나의 첫 야간버스 여행」(도쿄에서 가나자와로 간 야간버스 여행을 기록한 학생 블로그.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.1 sentences using consistent polite style and patterns such as 〜たことがある / 〜たり〜たりする / 〜つもりだ.",
    "constraintsKo": "A2.1 수준에 맞는 연결 문장 2개로 작성하며 〜たことがある / 〜たり〜たりする / 〜つもりだ 표현을 활용해 보세요.",
    "modelAnswerJa": "みなさんは夜行バスに乗ったことがありますか。私は先月初めて乗りました。 少し眠かったですが、朝早く兼六園を散歩できて、いい経験になりました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Have you ever ridden an overnight bus? I rode one for the first time last month. I was a little sleepy, but being able to stroll through Kenrokuen early in the morning made it a great experience. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "여러분은 야간버스를 타 본 적이 있습니까? 저는 지난달에 처음 타 보았습니다. 조금 졸렸지만 이른 아침에 겐로쿠엔을 산책할 수 있어서 좋은 경험이 되었습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"My First Night Bus Journey\" (It was cheaper)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.1 connectors and consistent register (〜たことがある / 〜たり〜たりする / 〜つもりだ)"
    ],
    "rubricKo": [
      "「나의 첫 야간버스 여행」의 실제 사건과 핵심 세부(더 저렴했기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.1 연결 표현(〜たことがある / 〜たり〜たりする / 〜つもりだ)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G069",
      "G058",
      "G078"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex04": {
    "id": "rprod-read-a21-ex04",
    "readingId": "read-a21-ex04",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u08",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"What Our Family Wants to Do This Summer\" (A short essay contrasting first-person たい with third-person たがっている.). Write a practical 2-sentence Japanese reply confirming the key point (The aquarium) and stating your next step.",
    "promptKo": "「올여름 우리 가족이 하고 싶은 일」(1인칭 たい와 3인칭 たがっている를 대조한 짧은 글.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(수족관)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜たい / 〜たがっている / 〜てほしい.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜たい / 〜たがっている / 〜てほしい 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。みんなが楽しめるように、天気がよくなってほしいです。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. I hope the weather turns out nice so everyone can enjoy the trip. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 모두가 즐길 수 있도록 날씨가 좋아지길 바랍니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"What Our Family Wants to Do This Summer\"",
      "Directly addresses the operational point (The aquarium)",
      "States a concrete next step in consistent polite register (〜たい / 〜たがっている / 〜てほしい)"
    ],
    "rubricKo": [
      "「올여름 우리 가족이 하고 싶은 일」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(수족관)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G072",
      "G073",
      "G074"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex05": {
    "id": "rprod-read-a21-ex05",
    "readingId": "read-a21-ex05",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u09",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Neighborhood Language Exchange Club Flyer\" (A community center bulletin inviting residents to a weekly conversation club.). Write a practical 2-sentence Japanese reply confirming the key point (Friday evening) and stating your next step.",
    "promptKo": "「동네 언어 교환 모임 전단지」(주민을 주간 회화 모임에 초대하는 주민센터 게시물.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(금요일 저녁)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 可能形 / 〜ことができる / 〜までに.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 可能形 / 〜ことができる / 〜までに 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。参加したい方は、金曜日の夕方までにメールで申し込んでください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Those who wish to join, please sign up by email by Friday evening. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 참가하고 싶으신 분은 금요일 저녁까지 이메일로 신청해 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Neighborhood Language Exchange Club Flyer\"",
      "Directly addresses the operational point (Friday evening)",
      "States a concrete next step in consistent polite register (可能形 / 〜ことができる / 〜までに)"
    ],
    "rubricKo": [
      "「동네 언어 교환 모임 전단지」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(금요일 저녁)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G075",
      "G076",
      "G065"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex06": {
    "id": "rprod-read-a21-ex06",
    "readingId": "read-a21-ex06",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u11",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Choosing Between an Apartment and a Share House\" (An exchange student weighing two housing options before moving to Osaka.). Write a practical 2-sentence Japanese reply confirming the key point (It is quieter than a share house) and stating your next step.",
    "promptKo": "「원룸 아파트와 셰어하우스 사이에서」(오사카 이사를 앞두고 두 주거 형태를 비교하는 교환학생의 글.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(셰어하우스보다 조용하다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜より〜のほうが / 〜ほど〜ない / 〜ようと思う.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜より〜のほうが / 〜ほど〜ない / 〜ようと思う 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。まず半年だけシェアハウスに住んでみようと思います。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. First, I think I will try living in a share house for just half a year. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 우선 반년만 셰어하우스에 살아 보려고 합니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Choosing Between an Apartment and a Share House\"",
      "Directly addresses the operational point (It is quieter than a share house)",
      "States a concrete next step in consistent polite register (〜より〜のほうが / 〜ほど〜ない / 〜ようと思う)"
    ],
    "rubricKo": [
      "「원룸 아파트와 셰어하우스 사이에서」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(셰어하우스보다 조용하다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G080",
      "G081",
      "G082"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-ex07": {
    "id": "rprod-read-a21-ex07",
    "readingId": "read-a21-ex07",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u12",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Politely Rescheduling a Weekend Hike\" (Two coworkers politely adjusting their Sunday hiking plan due to rain.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「주말 등산 일정 정중히 미루기」(비 예보로 일요일 등산 계획을 정중하게 조정하는 두 동료.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.1. Reference the concrete detail from the conversation (The forecast changed to rain).",
    "constraintsKo": "A2.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(일기예보가 비로 바뀌어서)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。来週の土曜日に変更するのはどうですか。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. How about moving it to next Saturday? In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 다음 주 토요일로 변경하는 건 어떠신가요? 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Politely Rescheduling a Weekend Hike\" (The forecast changed to rain)",
      "Uses natural A2.1 polite conversational phrasing (〜はどうですか / ちょっと… (soft decline) / 〜ましょうか)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「주말 등산 일정 정중히 미루기」 대화의 핵심 내용(일기예보가 비로 바뀌어서)을 정확히 받아 주었다",
      "A2.1 수준에 맞는 자연스러운 정중 회화체(〜はどうですか / ちょっと… (soft decline) / 〜ましょうか)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G084",
      "G085",
      "G062"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-01": {
    "id": "rprod-read-a21-b24-01",
    "readingId": "read-a21-b24-01",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u02",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Checking the Laundry Room Rules\" (A printed instruction poster on the wall of a neighborhood coin laundry.). Write a practical 2-sentence Japanese reply confirming the key point (Because the machines dispense detergent automatically) and stating your next step.",
    "promptKo": "「코인 세탁방 이용 규칙 확인」(동네 코인 세탁방 벽에 붙은 이용 안내 포스터.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(세탁기에서 세제가 자동으로 투입되기 때문에)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 辞書形 / 〜てから / 〜ないでください.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 辞書形 / 〜てから / 〜ないでください 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。靴やペットの毛布は、普通の洗濯機に入れないでください。専用の機械が奥にあります。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Please do not put shoes or pet blankets in the regular washing machines. Dedicated machines are in the back. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 신발이나 반려동물 담요는 일반 세탁기에 넣지 말아 주세요. 전용 기계가 안쪽에 있습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Checking the Laundry Room Rules\"",
      "Directly addresses the operational point (Because the machines dispense detergent automatically)",
      "States a concrete next step in consistent polite register (辞書形 / 〜てから / 〜ないでください)"
    ],
    "rubricKo": [
      "「코인 세탁방 이용 규칙 확인」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(세탁기에서 세제가 자동으로 투입되기 때문에)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G055",
      "G057",
      "G062"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-02": {
    "id": "rprod-read-a21-b24-02",
    "readingId": "read-a21-b24-02",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u03",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"A Sunday Morning at the Bakery\" (A diary note about a relaxing weekend morning routine.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「빵집과 함께하는 일요일 아침」(여유로운 주말 아침 일과를 적은 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.1 sentences using consistent polite style and patterns such as 〜てから / 〜たり〜たりする / 〜ながら.",
    "constraintsKo": "A2.1 수준에 맞는 연결 문장 2개로 작성하며 〜てから / 〜たり〜たりする / 〜ながら 표현을 활용해 보세요.",
    "modelAnswerJa": "毎週日曜日は、七時に起きてから駅の近くのパン屋へ行きます。 平日は忙しいですが、この静かな時間があると月曜日からも頑張れます。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Every Sunday, after waking up at seven, I go to the bakery near the station. Weekdays are busy, yet having this quiet time helps me work hard from Monday onward. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "매주 일요일에는 일곱 시에 일어난 뒤 역 근처 빵집에 갑니다. 평일은 바쁘지만 이 고요한 시간이 있으면 월요일부터도 힘낼 수 있습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"A Sunday Morning at the Bakery\" (On a bench in the park)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.1 connectors and consistent register (〜てから / 〜たり〜たりする / 〜ながら)"
    ],
    "rubricKo": [
      "「빵집과 함께하는 일요일 아침」의 실제 사건과 핵심 세부(공원 벤치에서)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.1 연결 표현(〜てから / 〜たり〜たりする / 〜ながら)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G057",
      "G067",
      "G070"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-03": {
    "id": "rprod-read-a21-b24-03",
    "readingId": "read-a21-b24-03",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u04",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Borrowing a Library Study Room\" (A university student asking a librarian how to reserve a group study room.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「도서관 스터디룸 예약하기」(대학생이 사서에게 그룹 스터디룸 예약 방법을 묻는 상황.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.1. Reference the concrete detail from the conversation (From 3:00 to 5:00).",
    "constraintsKo": "A2.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(3시부터 5시까지)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。はい、どうぞ。部屋の中でお茶を飲んでもいいですか。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. Here you go. Is it okay to drink tea inside the room? In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 네, 여기 있습니다. 방 안에서 차를 마셔도 되나요? 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Borrowing a Library Study Room\" (From 3:00 to 5:00)",
      "Uses natural A2.1 polite conversational phrasing (〜てください / 〜てもいいですか / 〜なければなりません)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「도서관 스터디룸 예약하기」 대화의 핵심 내용(3시부터 5시까지)을 정확히 받아 주었다",
      "A2.1 수준에 맞는 자연스러운 정중 회화체(〜てください / 〜てもいいですか / 〜なければなりません)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G061",
      "G063",
      "G066"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-04": {
    "id": "rprod-read-a21-b24-04",
    "readingId": "read-a21-b24-04",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u05",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Temple Garden Visitor Notice\" (A wooden sign at the entrance of a historic garden in Nara.). Write a practical 2-sentence Japanese reply confirming the key point (Photos are allowed, but tripods are not) and stating your next step.",
    "promptKo": "「사찰 정원 관람객 안내문」(나라의 유서 깊은 정원 입구에 세워진 나무 안내판.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(사진은 찍어도 되지만 삼각대는 사용할 수 없다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜てはいけません / 〜てもいいです / 〜ないでください.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜てはいけません / 〜てもいいです / 〜ないでください 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。閉門は午後四時半ですので、お時間に気をつけてご見学ください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. The gate closes at 4:30 p.m., so please keep an eye on the time while touring. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 폐문은 오후 4시 반이므로 시간에 유의하며 관람해 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Temple Garden Visitor Notice\"",
      "Directly addresses the operational point (Photos are allowed, but tripods are not)",
      "States a concrete next step in consistent polite register (〜てはいけません / 〜てもいいです / 〜ないでください)"
    ],
    "rubricKo": [
      "「사찰 정원 관람객 안내문」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(사진은 찍어도 되지만 삼각대는 사용할 수 없다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G063",
      "G064",
      "G062"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-05": {
    "id": "rprod-read-a21-b24-05",
    "readingId": "read-a21-b24-05",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u06",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Note From a Host Mother\" (A handwritten note left on the dining table for an exchange student.). Write a practical 2-sentence Japanese reply confirming the key point (Bring in the laundry from the balcony before evening) and stating your next step.",
    "promptKo": "「홈스테이 어머니가 남긴 메모」(교환학생을 위해 식탁 위에 남겨 둔 손글씨 메모.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(저녁 전에 베란다 빨래 걷어 두기)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ておきます / 〜てください / 〜ので.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ておきます / 〜てください / 〜ので 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。七時半ごろには戻ります。何かあったら、いつでもメッセージを送ってくださいね。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. I will be back around 7:30. If anything comes up, please message me anytime. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 7시 반쯤 돌아올게요. 무슨 일이 있으면 언제든 메시지 보내 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Note From a Host Mother\"",
      "Directly addresses the operational point (Bring in the laundry from the balcony before evening)",
      "States a concrete next step in consistent polite register (〜ておきます / 〜てください / 〜ので)"
    ],
    "rubricKo": [
      "「홈스테이 어머니가 남긴 메모」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(저녁 전에 베란다 빨래 걷어 두기)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G061",
      "G067",
      "G069"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-06": {
    "id": "rprod-read-a21-b24-06",
    "readingId": "read-a21-b24-06",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u07",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Trying Snowboarding in Nagano\" (A short travel blog post recounting a winter trip to Nagano.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「나가노에서 처음 탄 스노보드」(겨울 나가노 여행을 기록한 짧은 여행 블로그.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.1 sentences using consistent polite style and patterns such as 〜たことがあります / 〜たり〜たりしました / 〜ようになりました.",
    "constraintsKo": "A2.1 수준에 맞는 연결 문장 2개로 작성하며 〜たことがあります / 〜たり〜たりしました / 〜ようになりました 표현을 활용해 보세요.",
    "modelAnswerJa": "先月、友達と長野へ行って、生まれて初めてスノーボードをしました。 夜は暖かいそばを食べたり、雪景色を見たりして、忘れられない旅行になりました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Last month, I went to Nagano with friends and tried snowboarding for the first time in my life. In the evening we ate warm soba and admired the snowy scenery, making it an unforgettable trip. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "지난달에 친구들과 나가노에 가서 태어나서 처음으로 스노보드를 탔습니다. 밤에는 따뜻한 소바를 먹기도 하고 설경을 보기도 하며 잊지 못할 여행이 되었습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Trying Snowboarding in Nagano\" (Skiing)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.1 connectors and consistent register (〜たことがあります / 〜たり〜たりしました / 〜ようになりました)"
    ],
    "rubricKo": [
      "「나가노에서 처음 탄 스노보드」의 실제 사건과 핵심 세부(스키)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.1 연결 표현(〜たことがあります / 〜たり〜たりしました / 〜ようになりました)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G071",
      "G067",
      "G077"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-07": {
    "id": "rprod-read-a21-b24-07",
    "readingId": "read-a21-b24-07",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u08",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Choosing a Gift for a Friend\" (Two siblings discussing what birthday gift to buy at a department store.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「친구 생일 선물 고르기」(백화점에서 친구 생일 선물을 고르는 남매의 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.1. Reference the concrete detail from the conversation (She prefers something Hana can use every day).",
    "constraintsKo": "A2.1 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(하나가 매일 쓸 수 있는 물건이 더 낫다고 생각해서)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。いいね！白いのと青いの、どっちが似合うと思う？ それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. Good idea! Between the white one and the blue one, which do you think suits her? In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 좋아! 하얀 거랑 파란 거 중에 어느 쪽이 어울릴 것 같아? 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Choosing a Gift for a Friend\" (She prefers something Hana can use every day)",
      "Uses natural A2.1 polite conversational phrasing (〜がほしい / 〜たい / 〜のほうが〜より)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「친구 생일 선물 고르기」 대화의 핵심 내용(하나가 매일 쓸 수 있는 물건이 더 낫다고 생각해서)을 정확히 받아 주었다",
      "A2.1 수준에 맞는 자연스러운 정중 회화체(〜がほしい / 〜たい / 〜のほうが〜より)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G073",
      "G074",
      "G082"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-08": {
    "id": "rprod-read-a21-b24-08",
    "readingId": "read-a21-b24-08",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u09",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Community Guitar Workshop\" (A community bulletin notice advertising a beginner acoustic guitar class.). Write a practical 2-sentence Japanese reply confirming the key point (Playing basic chords and one simple song) and stating your next step.",
    "promptKo": "「주민 어쿠스틱 기타 강좌」(초보자 기타 강좌를 알리는 지역 게시판 안내문.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(기본 코드와 쉬운 곡 한 곡 연주하기)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ことができます / 可能形 / 〜なくてもいいです.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ことができます / 可能形 / 〜なくてもいいです 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。参加したい方は、今月二十日までに窓口か電話で申し込んでください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. If you wish to participate, please apply at the counter or by phone by the 20th of this month. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 참가하고 싶은 분은 이번 달 20일까지 창구나 전화로 신청해 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Community Guitar Workshop\"",
      "Directly addresses the operational point (Playing basic chords and one simple song)",
      "States a concrete next step in consistent polite register (〜ことができます / 可能形 / 〜なくてもいいです)"
    ],
    "rubricKo": [
      "「주민 어쿠스틱 기타 강좌」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(기본 코드와 쉬운 곡 한 곡 연주하기)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G076",
      "G077",
      "G065"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-09": {
    "id": "rprod-read-a21-b24-09",
    "readingId": "read-a21-b24-09",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u10",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Autumn Reading Challenge Goals\" (A learner’s personal note setting practical goals for reading Japanese books.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「가을 일본어 독서 챌린지 목표」(일본어 책 읽기 실천 목표를 정리한 학습자의 메모.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.1 sentences using consistent polite style and patterns such as 〜つもりです / 〜ようと思っています / 〜ようにしています.",
    "constraintsKo": "A2.1 수준에 맞는 연결 문장 2개로 작성하며 〜つもりです / 〜ようと思っています / 〜ようにしています 표현을 활용해 보세요.",
    "modelAnswerJa": "涼しくなってきたので、この秋は日本語の本を五冊読むつもりです。 全部読み終わったら、友達に一番よかった本を紹介したいです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Since it has become cooler, I plan to read five Japanese books this autumn. Once I finish reading them all, I want to recommend the best book to my friends. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "선선해졌기 때문에 올가을에는 일본어 책을 다섯 권 읽을 계획입니다. 전부 다 읽고 나면 친구들에게 가장 좋았던 책을 소개하고 싶습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Autumn Reading Challenge Goals\" (Because difficult novels still take too long to read)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.1 connectors and consistent register (〜つもりです / 〜ようと思っています / 〜ようにしています)"
    ],
    "rubricKo": [
      "「가을 일본어 독서 챌린지 목표」의 실제 사건과 핵심 세부(어려운 소설은 아직 읽는 데 시간이 너무 오래 걸리기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.1 연결 표현(〜つもりです / 〜ようと思っています / 〜ようにしています)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G079",
      "G080",
      "G078"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a21-b24-10": {
    "id": "rprod-read-a21-b24-10",
    "readingId": "read-a21-b24-10",
    "revision": 1,
    "level": "A2.1",
    "unitId": "a21-u11",
    "genre": "essay",
    "taskKind": "comparison",
    "promptEn": "Summarize the main point of \"Bicycle vs. Train for My Commute\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (The train (20 minutes)).",
    "promptKo": "「출퇴근: 자전거 vs. 전철」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(전철(20분))가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected A2.1 clauses (〜より〜のほうが / 〜のなかで〜が一番 / 〜たり〜たりする) and avoid copying the entire passage verbatim.",
    "constraintsKo": "A2.1 핵심 구문(〜より〜のほうが / 〜のなかで〜が一番 / 〜たり〜たりする)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "私の家から会社までは、電車で二十分、自転車で二十五分かかります。 本文の要点は次の通りである。晴れた日は、電車より自転車のほうが気持ちがいいし、運動にもなります。 その結果、それに交通費も安くなるので、天気がいい日はできるだけ自転車で通っています。",
    "modelAnswerEn": "From my home to the office, it takes twenty minutes by train and twenty-five minutes by bicycle. The key point developed in the passage is clear: On sunny days, cycling feels nicer than the train and doubles as exercise. Consequently, Moreover it lowers commuting costs, so on nice days I commute by bicycle as much as possible.",
    "modelAnswerKo": "우리 집에서 회사까지는 전철로 20분, 자전거로 25분 걸립니다. 본문의 핵심 근거는 다음과 같다. 맑은 날에는 전철보다 자전거 쪽이 기분도 좋고 운동도 됩니다. 그 결과, 게다가 교통비도 절약되므로 날씨가 좋은 날에는 가급적 자전거로 출퇴근하고 있습니다.",
    "rubricEn": [
      "Identifies the central topic of \"Bicycle vs. Train for My Commute\" accurately",
      "Connects the supporting detail (The train (20 minutes)) to the passage’s outcome",
      "Uses A2.1 linking expressions cleanly (〜より〜のほうが / 〜のなかで〜が一番 / 〜たり〜たりする)"
    ],
    "rubricKo": [
      "「출퇴근: 자전거 vs. 전철」의 중심 주제를 정확히 포착했다",
      "구체적 근거(전철(20분))와 결론·결과를 논리적으로 연결했다",
      "A2.1 문법 연결 표현(〜より〜のほうが / 〜のなかで〜が一番 / 〜たり〜たりする)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G082",
      "G083",
      "G067"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-01": {
    "id": "rprod-read-a22-01",
    "readingId": "read-a22-01",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u01",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Autumn Stroll in Kanazawa\" (A travel journal recounting a visit to Kenrokuen Garden in Ishikawa.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「가나자와의 가을 산책」(이시카와현 겐로쿠엔 방문을 기록한 여행 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 名詞修飾 (Relative clauses) / Vる/Vた + とき / 〜てみる.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 名詞修飾 (Relative clauses) / Vる/Vた + とき / 〜てみる 표현을 활용해 보세요.",
    "modelAnswerJa": "先週、友達がおすすめしてくれた金沢の兼六園へ行ってきました。 次に金沢へ行くときは、雪の季節にも訪れてみたいと思います。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Last week, I went to Kenrokuen Garden in Kanazawa, which my friend recommended to me. The next time I go to Kanazawa, I think I would like to visit in the snowy season too. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "지난주에 친구가 추천해 준 가나자와의 겐로쿠엔에 다녀왔습니다. 다음에 가나자와에 갈 때는 눈 내리는 계절에도 방문해 보고 싶어요. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Autumn Stroll in Kanazawa\" (A friend recommended it)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (名詞修飾 (Relative clauses) / Vる/Vた + とき / 〜てみる)"
    ],
    "rubricKo": [
      "「가나자와의 가을 산책」의 실제 사건과 핵심 세부(친구가 추천해 주어서)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(名詞修飾 (Relative clauses) / Vる/Vた + とき / 〜てみる)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-02": {
    "id": "rprod-read-a22-02",
    "readingId": "read-a22-02",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u05",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Helping a Friend Move Apartments\" (Daiki thanks Yuna for helping pack boxes before moving day.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「친구 이사 도와주기」(이사 전 짐 정리를 도와준 유나에게 감사를 전하는 다이키.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.2. Reference the concrete detail from the conversation (Near the entrance).",
    "constraintsKo": "A2.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(현관 근처에)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。助かります！一人だったら、夜まで終わらなかったと思います。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. That is a huge help! If I had been alone, I think I would not have finished until night. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 정말 큰 도움이 됐어요! 혼자였다면 밤까지 못 끝냈을 거예요. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Helping a Friend Move Apartments\" (Near the entrance)",
      "Uses natural A2.2 polite conversational phrasing (〜てくれる / 〜てもらう / 〜ておく / 〜たら)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「친구 이사 도와주기」 대화의 핵심 내용(현관 근처에)을 정확히 받아 주었다",
      "A2.2 수준에 맞는 자연스러운 정중 회화체(〜てくれる / 〜てもらう / 〜ておく / 〜たら)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-03": {
    "id": "rprod-read-a22-03",
    "readingId": "read-a22-03",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u11",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"The Custom of Seasonal Gifts\" (A short cultural column explaining Japanese omiyage and seasonal gifting.). Write a practical 2-sentence Japanese reply confirming the key point (Because they are easy to distribute) and stating your next step.",
    "promptKo": "「계절 선물과 오미야게 풍습」(일본의 여행 선물(오미야게)과 계절 선물 문화를 소개하는 짧은 칼럼.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(나눠 주기 편하기 때문에)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜やすい / 〜にくい / 〜かどうか / 〜になる.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜やすい / 〜にくい / 〜かどうか / 〜になる 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。小さな贈り物でも、感謝の気持ちを伝えるきっかけになります。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Even a small gift becomes an opportunity to convey feelings of gratitude. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 작은 선물이라도 감사의 마음을 전하는 계기가 됩니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"The Custom of Seasonal Gifts\"",
      "Directly addresses the operational point (Because they are easy to distribute)",
      "States a concrete next step in consistent polite register (〜やすい / 〜にくい / 〜かどうか / 〜になる)"
    ],
    "rubricKo": [
      "「계절 선물과 오미야게 풍습」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(나눠 주기 편하기 때문에)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex01": {
    "id": "rprod-read-a22-ex01",
    "readingId": "read-a22-ex01",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u01",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Explaining a Delayed Train by Message\" (A polite workplace chat message explaining a morning commute delay.). Write a practical 2-sentence Japanese reply confirming the key point (Their train stopped for a safety inspection) and stating your next step.",
    "promptKo": "「메시지로 전철 지연 알리기」(출근길 전철 지연을 설명하는 정중한 사내 메신저 메시지.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(타고 있던 전철이 안전 확인 때문에 멈춰 서서)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ので / 〜んです / 〜そうです.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ので / 〜んです / 〜そうです 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。駅に着いたらすぐ走って向かいます。ご迷惑をおかけしてすみません。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. As soon as I arrive at the station, I will hurry straight over. Sorry for the trouble. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 역에 도착하자마자 바로 달려가겠습니다. 폐를 끼쳐 죄송합니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Explaining a Delayed Train by Message\"",
      "Directly addresses the operational point (Their train stopped for a safety inspection)",
      "States a concrete next step in consistent polite register (〜ので / 〜んです / 〜そうです)"
    ],
    "rubricKo": [
      "「메시지로 전철 지연 알리기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(타고 있던 전철이 안전 확인 때문에 멈춰 서서)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G086",
      "G087",
      "G088"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex02": {
    "id": "rprod-read-a22-ex02",
    "readingId": "read-a22-ex02",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u02",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"My Commuting Study Routine\" (A working professional sharing how they practice Japanese during daily transit.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「나의 통근 일본어 공부 루틴」(매일 이동 시간을 활용해 일본어를 연습하는 직장인의 경험담.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 〜ながら / 〜間に / 〜ようにする.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 〜ながら / 〜間に / 〜ようにする 표현을 활용해 보세요.",
    "modelAnswerJa": "仕事が忙しくて机に向かう時間がないので、通勤時間を使って勉強しています。 毎日短い時間でも続けると、自然に耳が慣れてきました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Because work is busy and I lack time to sit at a desk, I study during my commute. By continuing even for a short time each day, my ears have naturally grown accustomed. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "일이 바빠서 책상에 앉을 시간이 없기 때문에 출퇴근 시간을 이용해 공부하고 있습니다. 매일 짧은 시간이라도 계속하니 자연스럽게 귀가 트이기 시작했습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"My Commuting Study Routine\" (Listens to a Japanese podcast)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (〜ながら / 〜間に / 〜ようにする)"
    ],
    "rubricKo": [
      "「나의 통근 일본어 공부 루틴」의 실제 사건과 핵심 세부(일본어 팟캐스트를 듣는다)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(〜ながら / 〜間に / 〜ようにする)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G089",
      "G090",
      "G112"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex03": {
    "id": "rprod-read-a22-ex03",
    "readingId": "read-a22-ex03",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u04",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Birthday Gifts & Who Gave What\" (A diary entry practicing speaker-centered giving and receiving verbs.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「생일 선물과 주고받기 동사」(화자 중심 수수 동사(あげる·もらう·くれる)를 연습하는 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as あげる・くれる・もらう / 〜てくれた / 〜とき.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 あげる・くれる・もらう / 〜てくれた / 〜とき 표현을 활용해 보세요.",
    "modelAnswerJa": "昨日は私の誕生日でした。友達のユイさんが手作りのケーキをくれました。 来月はユイさんの誕生日なので、かわいいマグカップをあげるつもりです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Yesterday was my birthday. My friend Yui gave me a handmade cake. Next month is Yui’s birthday, so I plan to give her a cute mug. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "어제는 제 생일이었습니다. 친구 유이 씨가 직접 만든 케이크를 주었습니다. 다음 달은 유이 씨 생일이라서 귀여운 머그컵을 선물할 생각입니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Birthday Gifts & Who Gave What\" (A fountain pen)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (あげる・くれる・もらう / 〜てくれた / 〜とき)"
    ],
    "rubricKo": [
      "「생일 선물과 주고받기 동사」의 실제 사건과 핵심 세부(만년필)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(あげる・くれる・もらう / 〜てくれた / 〜とき)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G095",
      "G096",
      "G097"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex04": {
    "id": "rprod-read-a22-ex04",
    "readingId": "read-a22-ex04",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u07",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"The Little Bookshop Hidden Down an Alley\" (A neighborhood walk recommendation featuring noun-modifying relative clauses.). Write a practical 2-sentence Japanese reply confirming the key point (Streetscapes from 50 years ago) and stating your next step.",
    "promptKo": "「골목 안에 숨겨진 작은 서점」(명사 수식절로 동네 산책 명소를 소개하는 글.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(50년 전 마을의 거리 풍경)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 普通形 + 名詞 (Relative clauses) / が inside modifier / 〜という.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 普通形 + 名詞 (Relative clauses) / が inside modifier / 〜という 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。静かな時間を過ごしたい人に、ぜひおすすめしたい場所です。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. It is a place I definitely want to recommend to anyone who wants to spend a quiet moment. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 조용한 시간을 보내고 싶은 분들께 꼭 추천하고 싶은 곳입니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"The Little Bookshop Hidden Down an Alley\"",
      "Directly addresses the operational point (Streetscapes from 50 years ago)",
      "States a concrete next step in consistent polite register (普通形 + 名詞 (Relative clauses) / が inside modifier / 〜という)"
    ],
    "rubricKo": [
      "「골목 안에 숨겨진 작은 서점」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(50년 전 마을의 거리 풍경)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G104",
      "G105",
      "G106"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex05": {
    "id": "rprod-read-a22-ex05",
    "readingId": "read-a22-ex05",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u08",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Checking Whether the Museum Is Open\" (Two travelers checking holiday hours before heading out to a museum.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「미술관 휴관일 확인하기」(미술관에 출발하기 전 휴관일과 요금을 확인하는 두 여행자.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.2. Reference the concrete detail from the conversation (Tomorrow).",
    "constraintsKo": "A2.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(내일)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。よかったです！チケットがいくらなのか、予約が必要かどうかもわかりますか。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. Great! Do you also know how much tickets are and whether a reservation is needed? In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 다행이네요! 표가 얼마인지, 예약이 필요한지도 알 수 있을까요? 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Checking Whether the Museum Is Open\" (Tomorrow)",
      "Uses natural A2.2 polite conversational phrasing (〜かどうか / 疑問詞 + か / 〜と言っていた)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「미술관 휴관일 확인하기」 대화의 핵심 내용(내일)을 정확히 받아 주었다",
      "A2.2 수준에 맞는 자연스러운 정중 회화체(〜かどうか / 疑問詞 + か / 〜と言っていた)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G107",
      "G108",
      "G109"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex06": {
    "id": "rprod-read-a22-ex06",
    "readingId": "read-a22-ex06",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u11",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Preparing Ahead for Typhoon Season\" (A neighborhood disaster-preparedness checklist distributed by a local ward office.). Write a practical 2-sentence Japanese reply confirming the key point (They might blow away in the wind) and stating your next step.",
    "promptKo": "「태풍철 사전 대비 안내」(구청에서 배부하는 동네 재난 대비 체크리스트.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(바람에 날아가 버릴 수 있어서)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ておく / 〜てしまう / 〜たほうがいい.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ておく / 〜てしまう / 〜たほうがいい 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。避難所の場所も、普段から地図で確認しておくと安心です。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Checking the location of evacuation shelters on a map ahead of time gives peace of mind. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 대피소 위치도 평소에 지도로 미리 확인해 두면 안심할 수 있습니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Preparing Ahead for Typhoon Season\"",
      "Directly addresses the operational point (They might blow away in the wind)",
      "States a concrete next step in consistent polite register (〜ておく / 〜てしまう / 〜たほうがいい)"
    ],
    "rubricKo": [
      "「태풍철 사전 대비 안내」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(바람에 날아가 버릴 수 있어서)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G118",
      "G119",
      "G120"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-ex07": {
    "id": "rprod-read-a22-ex07",
    "readingId": "read-a22-ex07",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u12",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Choosing a Smartphone Plan at the Shop\" (A practical review note comparing two phone plans using 〜やすい / 〜にくい / 〜すぎる.). Write a practical 2-sentence Japanese reply confirming the key point (The brochure text was small and hard to read) and stating your next step.",
    "promptKo": "「매장에서 스마트폰 요금제 고르기」(「〜やすい / 〜にくい / 〜すぎる」로 요금제를 비교한 실용 후기.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(안내서 글자가 작아 읽기 어려웠기 때문에)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜やすい / 〜にくい / 〜すぎる / 〜かもしれない.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜やすい / 〜にくい / 〜すぎる / 〜かもしれない 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。動画を見すぎるとデータが足りなくなるかもしれないので、家ではWi-Fiを使うつもりです。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. If I watch too many videos I might run short of data, so I plan to use Wi-Fi at home. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 영상을 너무 많이 보면 데이터가 부족해질지도 모르니 집에서는 와이파이를 쓸 생각입니다. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Choosing a Smartphone Plan at the Shop\"",
      "Directly addresses the operational point (The brochure text was small and hard to read)",
      "States a concrete next step in consistent polite register (〜やすい / 〜にくい / 〜すぎる / 〜かもしれない)"
    ],
    "rubricKo": [
      "「매장에서 스마트폰 요금제 고르기」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(안내서 글자가 작아 읽기 어려웠기 때문에)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G122",
      "G123",
      "G124"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-01": {
    "id": "rprod-read-a22-b24-01",
    "readingId": "read-a22-b24-01",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u01",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Why Our Cafe Changed Its Hours\" (A polite notice taped to the glass door of a local neighborhood coffee shop.). Write a practical 2-sentence Japanese reply confirming the key point (Because morning customers have increased) and stating your next step.",
    "promptKo": "「우리 카페 영업시간 변경 안내」(동네 커피숍 유리문에 붙어 있는 정중한 안내문.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(아침 손님이 늘었기 때문에)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜ので / 〜ため / 〜ことにした.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜ので / 〜ため / 〜ことにした 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。出勤前にもぜひ立ち寄って、いれたてのコーヒーを楽しんでください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Please feel free to stop by before work and enjoy freshly brewed coffee. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 출근 전에도 꼭 들르셔서 갓 내린 커피를 즐겨 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Why Our Cafe Changed Its Hours\"",
      "Directly addresses the operational point (Because morning customers have increased)",
      "States a concrete next step in consistent polite register (〜ので / 〜ため / 〜ことにした)"
    ],
    "rubricKo": [
      "「우리 카페 영업시간 변경 안내」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(아침 손님이 늘었기 때문에)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G086",
      "G087",
      "G088"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-02": {
    "id": "rprod-read-a22-b24-02",
    "readingId": "read-a22-b24-02",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u02",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Listening to Podcasts While Cooking\" (A learner’s study journal entry about fitting Japanese listening into busy evenings.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「요리하며 팟캐스트 듣기」(바쁜 저녁 시간 속에 일본어 듣기를 녹여 낸 학습 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 〜ながら / 〜まま / 〜うちに.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 〜ながら / 〜まま / 〜うちに 표현을 활용해 보세요.",
    "modelAnswerJa": "仕事から帰ると疲れているので、机に座って勉強するのはなかなか続きませんでした。 全部分からなくても気にせず聞き続けるうちに、耳が少しずつ慣れてきました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Because I am tired when I get home from work, sitting at a desk to study was hard to keep up. As I kept listening without worrying about understanding everything, my ears gradually grew accustomed. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "퇴근하면 피곤해서 책상에 앉아 공부하는 일은 좀처럼 이어 가지 못했습니다. 다 알아듣지 못해도 신경 쓰지 않고 계속 듣는 사이에 귀가 조금씩 익숙해졌습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Listening to Podcasts While Cooking\" (They were too tired after work to keep up sitting at a desk)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (〜ながら / 〜まま / 〜うちに)"
    ],
    "rubricKo": [
      "「요리하며 팟캐스트 듣기」의 실제 사건과 핵심 세부(퇴근 후 너무 피곤해서 책상에 앉아 공부하는 습관이 이어지지 않아서)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(〜ながら / 〜まま / 〜うちに)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G089",
      "G090",
      "G091"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-03": {
    "id": "rprod-read-a22-b24-03",
    "readingId": "read-a22-b24-03",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u03",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Before and After Our Class Trip\" (A student’s reflection on visiting Hiroshima with classmates.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「학급 수학여행 전후의 소감」(학우들과 히로시마를 다녀온 학생의 감상문.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 〜前に / 〜たあとで / 〜てから.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 〜前に / 〜たあとで / 〜てから 표현을 활용해 보세요.",
    "modelAnswerJa": "広島へ出発する前に、クラスみんなで歴史や地図を調べました。 家に帰ってから、撮った写真を整理しながら家族に詳しく話しました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Before departing for Hiroshima, everyone in our class researched its history and maps. After returning home, I told my family about it in detail while organizing the photos I took. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "히로시마로 출발하기 전에 반 친구들 모두와 역사와 지도를 조사했습니다. 집에 돌아온 뒤 찍은 사진들을 정리하면서 가족에게 자세히 이야기해 주었습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Before and After Our Class Trip\" (They researched the history and maps together)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (〜前に / 〜たあとで / 〜てから)"
    ],
    "rubricKo": [
      "「학급 수학여행 전후의 소감」의 실제 사건과 핵심 세부(함께 역사와 지도를 조사했다)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(〜前に / 〜たあとで / 〜てから)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G092",
      "G093",
      "G094"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-04": {
    "id": "rprod-read-a22-b24-04",
    "readingId": "read-a22-b24-04",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u04",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Lending a Suitcase to a Neighbor\" (Two neighbors talking in an apartment hallway before a business trip.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「이웃에게 빌린 여행 가방 돌려주기」(출장 뒤 아파트 복도에서 마주친 두 이웃의 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.2. Reference the concrete detail from the conversation (For lending a large suitcase for a business trip).",
    "constraintsKo": "A2.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(출장용 큰 여행 가방을 빌려주어서)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。おかげさまでうまくいきました。これは福岡のお土産の明太子せんべいです。どうぞ。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. Thanks to you, it went well. Here are mentaiko rice crackers from Fukuoka. Please take them. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 덕분에 잘 다녀왔습니다. 이건 후쿠오카 선물인 명란 센베이예요. 받으세요. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Lending a Suitcase to a Neighbor\" (For lending a large suitcase for a business trip)",
      "Uses natural A2.2 polite conversational phrasing (〜てあげる / 〜てもらう / 〜てくれる)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「이웃에게 빌린 여행 가방 돌려주기」 대화의 핵심 내용(출장용 큰 여행 가방을 빌려주어서)을 정확히 받아 주었다",
      "A2.2 수준에 맞는 자연스러운 정중 회화체(〜てあげる / 〜てもらう / 〜てくれる)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G095",
      "G096",
      "G097"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-05": {
    "id": "rprod-read-a22-b24-05",
    "readingId": "read-a22-b24-05",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u05",
    "genre": "everyday",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Advice for Avoiding Summer Heatstroke\" (A seasonal health tip column in a city newsletter.). Write a practical 2-sentence Japanese reply confirming the key point (Sip water or tea little by little frequently before getting thirsty) and stating your next step.",
    "promptKo": "「여름철 열사병 예방 수칙」(시청 소식지에 실린 계절 건강 칼럼.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(목이 마르기 전에 물이나 차를 조금씩 자주 마신다)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜たほうがいい / 〜ないほうがいい / 〜なければなりません.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜たほうがいい / 〜ないほうがいい / 〜なければなりません 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。家の中でも暑くなることがあるので、遠慮せずにエアコンを使って涼しく過ごしてください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Since it can get hot indoors too, please use air conditioning without hesitation and stay cool. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 집 안에서도 더워질 수 있으므로 주저하지 말고 에어컨을 켜고 시원하게 지내세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Advice for Avoiding Summer Heatstroke\"",
      "Directly addresses the operational point (Sip water or tea little by little frequently before getting thirsty)",
      "States a concrete next step in consistent polite register (〜たほうがいい / 〜ないほうがいい / 〜なければなりません)"
    ],
    "rubricKo": [
      "「여름철 열사병 예방 수칙」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(목이 마르기 전에 물이나 차를 조금씩 자주 마신다)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G098",
      "G099",
      "G100"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-06": {
    "id": "rprod-read-a22-b24-06",
    "readingId": "read-a22-b24-06",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u06",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Meeting My New Mentor at Work\" (A new employee’s first-week diary entry describing a supportive colleague.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「직장에서 만난 새 멘토」(친절한 선배를 묘사한 신입사원의 첫 주 일기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 〜ていて / 〜そうだ (appearance) / 〜という.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 〜ていて / 〜そうだ (appearance) / 〜という 표현을 활용해 보세요.",
    "modelAnswerJa": "今週から営業部に配属になり、高橋さんという先輩が私の担当になりました。 私もいつか高橋さんのように、後輩が安心して相談できる人になりたいです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "This week I was assigned to the sales department, and a senior colleague named Takahashi became my mentor. Someday I also want to become someone like Takahashi-san whom junior staff can comfortably consult. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "이번 주부터 영업부에 배치되었고, 다카하시 씨라는 선배가 제 담당이 되었습니다. 저도 언젠가 다카하시 씨처럼 후배가 안심하고 상담할 수 있는 사람이 되고 싶습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Meeting My New Mentor at Work\" (Because Takahashi looked busy)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (〜ていて / 〜そうだ (appearance) / 〜という)"
    ],
    "rubricKo": [
      "「직장에서 만난 새 멘토」의 실제 사건과 핵심 세부(다카하시가 바빠 보였기 때문에)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(〜ていて / 〜そうだ (appearance) / 〜という)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G101",
      "G102",
      "G103"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-07": {
    "id": "rprod-read-a22-b24-07",
    "readingId": "read-a22-b24-07",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u07",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"A Handmade Ceramic Mug From Mashiko\" (A short personal essay about a treasured pottery piece bought at a craft fair.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「마시코에서 만난 수제 도자기 머그컵」(도자기 장터에서 산 아끼는 컵에 대한 짧은 수필.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 連体修飾 (Relative Clauses) / 〜で作られた / 〜たびに.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 連体修飾 (Relative Clauses) / 〜で作られた / 〜たびに 표현을 활용해 보세요.",
    "modelAnswerJa": "これは、去年の秋に栃木県の益子で開かれた陶器市で買ったマグカップです。 朝、このカップでコーヒーを飲むたびに、秋晴れの益子の景色を思い出します。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "This is a mug I bought at the pottery market held in Mashiko, Tochigi Prefecture, last autumn. Every morning when I drink coffee from this cup, I remember the crisp autumn scenery of Mashiko. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "이것은 작년 가을 도치기현 마시코에서 열린 도자기 시장에서 산 머그컵입니다. 아침마다 이 컵으로 커피를 마실 때면 맑게 갠 가을날 마시코의 풍경이 떠오릅니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"A Handmade Ceramic Mug From Mashiko\" (At a pottery market in Mashiko, Tochigi Prefecture)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (連体修飾 (Relative Clauses) / 〜で作られた / 〜たびに)"
    ],
    "rubricKo": [
      "「마시코에서 만난 수제 도자기 머그컵」의 실제 사건과 핵심 세부(도치기현 마시코에서 열린 도자기 장터에서)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(連体修飾 (Relative Clauses) / 〜で作られた / 〜たびに)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G104",
      "G105",
      "G106"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-08": {
    "id": "rprod-read-a22-b24-08",
    "readingId": "read-a22-b24-08",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u08",
    "genre": "workplace",
    "taskKind": "practical_reply",
    "promptEn": "Imagine you just received or read \"Email: Confirming Saturday Volunteer Details\" (A coordinator emailing volunteers about a park cleanup event.). Write a practical 2-sentence Japanese reply confirming the key point (Gloves and trash bags) and stating your next step.",
    "promptKo": "「이메일: 토요일 봉사활동 안내 확인」(공원 정화 봉사활동 세부 사항을 알리는 담당자 이메일.)의 연락·상황을 전달받았다고 가정하고, 핵심 사항(장갑과 쓰레기봉투)을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.",
    "constraintsEn": "Use appropriate polite or workplace Japanese (polite register). Incorporate 〜かどうか / 〜と思います / 〜と言っていました.",
    "constraintsKo": "상황에 맞는 정중체·실무 경어(polite)를 유지하고 〜かどうか / 〜と思います / 〜と言っていました 구문을 자연스럽게 포함하세요.",
    "modelAnswerJa": "ご連絡ありがとうございます。当日、参加できるかどうか、まだ返信していない方は木曜日までにお知らせください。 内容をしっかり確認したうえで、必要な準備を進めておきます。",
    "modelAnswerEn": "Thank you for the update. Those who have not yet replied whether they can attend that day, please let us know by Thursday. After carefully confirming the details, I will prepare everything needed in advance.",
    "modelAnswerKo": "연락 주셔서 감사합니다. 당일 참가 가능 여부를 아직 회신하지 않으신 분은 목요일까지 알려 주세요. 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.",
    "rubricEn": [
      "Opens with an appropriate acknowledgment for \"Email: Confirming Saturday Volunteer Details\"",
      "Directly addresses the operational point (Gloves and trash bags)",
      "States a concrete next step in consistent polite register (〜かどうか / 〜と思います / 〜と言っていました)"
    ],
    "rubricKo": [
      "「이메일: 토요일 봉사활동 안내 확인」 상황에 맞는 정중한 수신·확인 인사로 시작했다",
      "핵심 실무 내용(장갑과 쓰레기봉투)을 빠뜨리지 않고 반영했다",
      "polite 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다"
    ],
    "grammarTargets": [
      "G107",
      "G108",
      "G109"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-09": {
    "id": "rprod-read-a22-b24-09",
    "readingId": "read-a22-b24-09",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u09",
    "genre": "essay",
    "taskKind": "comparison",
    "promptEn": "Summarize the main point of \"How My Neighborhood Changed Over Five Years\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (More young families have moved into the town).",
    "promptKo": "「5년 사이 달라진 우리 동네」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(젊은 가족 세대가 동네로 많이 이사 왔기 때문에)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected A2.2 clauses (〜ようになりました / 〜てきました / 〜にくくなる) and avoid copying the entire passage verbatim.",
    "constraintsKo": "A2.2 핵심 구문(〜ようになりました / 〜てきました / 〜にくくなる)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "この町に引っ越してから、早いもので五年がたちました。 本文の要点は次の通りである。若い家族が増えてきたので、休日の公園は以前よりずっとにぎやかになりました。 その結果、一方で、昔ながらの八百屋や喫茶店も残っていて、新しさと懐かしさが上手に混ざり合っています。",
    "modelAnswerEn": "Time flies—five years have already passed since I moved to this town. The key point developed in the passage is clear: Because young families have been increasing, the park on weekends has become much livelier than before. Consequently, At the same time, old-fashioned greengrocers and coffee shops remain, blending the new and the nostalgic gracefully.",
    "modelAnswerKo": "이 동네로 이사 온 지도 어느덧 5년이 지났습니다. 본문의 핵심 근거는 다음과 같다. 젊은 가족이 점점 늘어나면서 휴일 공원이 예전보다 훨씬 활기차졌습니다. 그 결과, 한편 예스러운 채소 가게와 다방도 남아 있어 새로움과 정겨움이 잘 어우러져 있습니다.",
    "rubricEn": [
      "Identifies the central topic of \"How My Neighborhood Changed Over Five Years\" accurately",
      "Connects the supporting detail (More young families have moved into the town) to the passage’s outcome",
      "Uses A2.2 linking expressions cleanly (〜ようになりました / 〜てきました / 〜にくくなる)"
    ],
    "rubricKo": [
      "「5년 사이 달라진 우리 동네」의 중심 주제를 정확히 포착했다",
      "구체적 근거(젊은 가족 세대가 동네로 많이 이사 왔기 때문에)와 결론·결과를 논리적으로 연결했다",
      "A2.2 문법 연결 표현(〜ようになりました / 〜てきました / 〜にくくなる)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G110",
      "G111",
      "G112"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-10": {
    "id": "rprod-read-a22-b24-10",
    "readingId": "read-a22-b24-10",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u10",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"If You Miss the Last Bus From the Mountain\" (A tourist information clerk advising hikers before they head up Mount Takao.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「산에서 막차를 놓쳤을 때」(다카오산에 오르기 전 등산객에게 조언하는 관광안내소 직원.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.2. Reference the concrete detail from the conversation (Walk about forty minutes down the paved path).",
    "constraintsKo": "A2.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(포장된 길을 따라 약 40분 걸어서 내려온다)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。夕方になると暗くなりますよね。四時半ごろには乗り場へ戻るつもりです。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. It gets dark when evening comes, doesn’t it? We plan to return to the boarding station around 4:30. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 저녁이 되면 어두워지겠지요. 4시 반쯤에는 승강장으로 돌아올 생각입니다. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"If You Miss the Last Bus From the Mountain\" (Walk about forty minutes down the paved path)",
      "Uses natural A2.2 polite conversational phrasing (〜たら / 〜と / 〜ても)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「산에서 막차를 놓쳤을 때」 대화의 핵심 내용(포장된 길을 따라 약 40분 걸어서 내려온다)을 정확히 받아 주었다",
      "A2.2 수준에 맞는 자연스러운 정중 회화체(〜たら / 〜と / 〜ても)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G113",
      "G114",
      "G115"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-11": {
    "id": "rprod-read-a22-b24-11",
    "readingId": "read-a22-b24-11",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u10",
    "genre": "journal",
    "taskKind": "retelling",
    "promptEn": "In \"Checking Out a New Used-Book App\" (A short review of buying and selling second-hand books on a phone app.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「새 중고책 앱 사용해 본 후기」(스마트폰 앱으로 중고책을 사고판 짧은 이용 후기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 〜てみる / 〜と / 〜やすい.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 〜てみる / 〜と / 〜やすい 표현을 활용해 보세요.",
    "modelAnswerJa": "部屋の本棚がいっぱいになったので、友達にすすめられた古本アプリを使ってみました。 コンビニから簡単に発送できたので、これからも読み終わった本を次の人へつなげていきたいです。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "Because my bookshelf became full, I tried using a second-hand book app recommended by a friend. Because I could ship them easily from a convenience store, I want to keep passing books I finish on to the next reader. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "방 책장이 가득 차서 친구가 추천해 준 중고책 앱을 써 보았습니다. 편의점에서 간편하게 발송할 수 있었기에 앞으로도 다 읽은 책을 다음 사람에게 이어 주고 싶습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"Checking Out a New Used-Book App\" (Scanning the barcode instantly displayed the title and suggested price)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (〜てみる / 〜と / 〜やすい)"
    ],
    "rubricKo": [
      "「새 중고책 앱 사용해 본 후기」의 실제 사건과 핵심 세부(바코드를 찍자마자 책 제목과 예상 가격이 바로 뜬 점)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(〜てみる / 〜と / 〜やすい)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G116",
      "G114",
      "G112"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-12": {
    "id": "rprod-read-a22-b24-12",
    "readingId": "read-a22-b24-12",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u11",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Setting Up Before a Home Dinner Party\" (Two roommates getting their apartment ready before friends arrive for hotpot.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「집들이 전골 파티 준비하기」(친구들이 오기 전 전골을 준비하는 두 룸메이트의 대화.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.2. Reference the concrete detail from the conversation (To buy tofu).",
    "constraintsKo": "A2.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(두부 사기)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。あ、しまった！豆腐を買うのを忘れてしまった。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. Oh no! I completely forgot to buy tofu. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 아, 큰일이다! 두부 사는 걸 깜빡 잊어버렸어. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Setting Up Before a Home Dinner Party\" (To buy tofu)",
      "Uses natural A2.2 polite conversational phrasing (〜ておく / 〜てみる / 〜てしまう)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「집들이 전골 파티 준비하기」 대화의 핵심 내용(두부 사기)을 정확히 받아 주었다",
      "A2.2 수준에 맞는 자연스러운 정중 회화체(〜ておく / 〜てみる / 〜てしまう)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G117",
      "G116",
      "G118"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-13": {
    "id": "rprod-read-a22-b24-13",
    "readingId": "read-a22-b24-13",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u11",
    "genre": "literary",
    "taskKind": "retelling",
    "promptEn": "In \"An Old Letter Found Inside a Used Book\" (A gentle short vignette set in Jimbocho’s used-book district.), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.",
    "promptKo": "「헌책 속에서 발견한 옛 메모」(진보초 헌책방 거리를 배경으로 한 잔잔한 짧은 이야기.)에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.",
    "constraintsEn": "Write 2 connected A2.2 sentences using consistent polite style and patterns such as 〜てある / 〜てしまう / 〜らしい.",
    "constraintsKo": "A2.2 수준에 맞는 연결 문장 2개로 작성하며 〜てある / 〜てしまう / 〜らしい 표현을 활용해 보세요.",
    "modelAnswerJa": "雨の土曜日、神保町の古本屋で古い詩集を一冊買いました。 前の持ち主は知らない人ですが、そのページを読んだら、不思議と心が温かくなりました。 身近な出来事から大切な気づきが得られる点がとても印象的でした。",
    "modelAnswerEn": "On a rainy Saturday, I bought an old volume of poetry at a used bookstore in Jimbocho. The previous owner is a stranger to me, yet when I read that page, my heart grew strangely warm. It was especially memorable how an everyday moment brought a meaningful realization.",
    "modelAnswerKo": "비 오는 토요일에 진보초의 헌책방에서 오래된 시집 한 권을 샀습니다. 이전 주인은 모르는 사람이지만 그 페이지를 읽고 나니 신기하게도 마음이 따뜻해졌습니다. 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.",
    "rubricEn": [
      "Accurately retells the concrete situation in \"An Old Letter Found Inside a Used Book\" (A pressed-flower bookmark and a small handwritten note)",
      "Includes a grounded personal takeaway tied to the passage’s closing detail",
      "Uses accurate A2.2 connectors and consistent register (〜てある / 〜てしまう / 〜らしい)"
    ],
    "rubricKo": [
      "「헌책 속에서 발견한 옛 메모」의 실제 사건과 핵심 세부(압화 책갈피와 작은 손글씨 메모)를 정확히 요약했다",
      "결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다",
      "A2.2 연결 표현(〜てある / 〜てしまう / 〜らしい)과 문체 일관성을 유지했다"
    ],
    "grammarTargets": [
      "G119",
      "G118",
      "G120"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-14": {
    "id": "rprod-read-a22-b24-14",
    "readingId": "read-a22-b24-14",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u12",
    "genre": "dialogue",
    "taskKind": "dialogue_continuation",
    "promptEn": "In \"Reporting a Lost Umbrella at the Station\" (A commuter speaking with a lost-and-found attendant at a major station.), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.",
    "promptKo": "「역 유실물 센터에서 우산 찾기」(대형 역 유실물 센터 직원과 대화하는 통근객.)의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.",
    "constraintsEn": "Use polite です/ます Japanese appropriate to A2.2. Reference the concrete detail from the conversation (A navy folding umbrella with a wooden handle).",
    "constraintsKo": "A2.2 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(나무 손잡이가 달린 남색 접이식 우산)를 반영하세요.",
    "modelAnswerJa": "よく分かりました。紺色の折りたたみ傘で、木の持ち手が付いています。網棚に置いたままだったかもしれません。 それでは、その予定で進めていきましょう。",
    "modelAnswerEn": "Understood. It is a navy folding umbrella with a wooden handle. I might have left it sitting on the overhead rack. In that case, let us move forward with that plan.",
    "modelAnswerKo": "잘 알겠습니다. 남색 접이식 우산이고 나무 손잡이가 달려 있습니다. 선반에 올려 둔 채로 내렸을지도 몰라요. 그러면 그 일정으로 진행해 봅시다.",
    "rubricEn": [
      "Acknowledges the partner’s situation in \"Reporting a Lost Umbrella at the Station\" (A navy folding umbrella with a wooden handle)",
      "Uses natural A2.2 polite conversational phrasing (〜てしまいました / 〜かどうか / 〜かもしれません)",
      "Adds a clear, context-appropriate follow-up remark or confirmation"
    ],
    "rubricKo": [
      "「역 유실물 센터에서 우산 찾기」 대화의 핵심 내용(나무 손잡이가 달린 남색 접이식 우산)을 정확히 받아 주었다",
      "A2.2 수준에 맞는 자연스러운 정중 회화체(〜てしまいました / 〜かどうか / 〜かもしれません)를 사용했다",
      "상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다"
    ],
    "grammarTargets": [
      "G118",
      "G107",
      "G123"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  },
  "read-a22-b24-15": {
    "id": "rprod-read-a22-b24-15",
    "readingId": "read-a22-b24-15",
    "revision": 1,
    "level": "A2.2",
    "unitId": "a22-u12",
    "genre": "essay",
    "taskKind": "comparison",
    "promptEn": "Summarize the main point of \"Should We Keep Paper Tickets or Go Fully Digital?\" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (You might not be able to show them if your phone battery runs out).",
    "promptKo": "「종이 표를 남길까, 전면 디지털화할까?」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(휴대전화 배터리가 떨어지면 화면을 보여 주지 못할 수 있다)가 모두 드러나게 쓰세요.",
    "constraintsEn": "Use connected A2.2 clauses (〜と思います / 〜かもしれません / 〜のに) and avoid copying the entire passage verbatim.",
    "constraintsKo": "A2.2 핵심 구문(〜と思います / 〜かもしれません / 〜のに)을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.",
    "modelAnswerJa": "最近、コンサートや美術館でも、スマホのデジタルチケットがずいぶん増えました。 本文の要点は次の通りである。また、紙のチケットは記念として手帳に残しておけるので、大切にしている人も多いです。 その結果、どちらか一方だけにするのではなく、利用者が選べる仕組みが一番いいと思います。",
    "modelAnswerEn": "Recently, smartphone digital tickets have increased quite a bit even for concerts and art museums. The key point developed in the passage is clear: Also, because paper tickets can be kept in a notebook as keepsakes, many people treasure them. Consequently, Rather than restricting to just one or the other, I think a system where users can choose is best.",
    "modelAnswerKo": "최근 콘서트나 미술관에서도 스마트폰 디지털 티켓이 꽤 많이 늘었습니다. 본문의 핵심 근거는 다음과 같다. 또한 종이 티켓은 기념으로 수첩에 남겨 둘 수 있어 소중히 여기는 사람도 많습니다. 그 결과, 어느 한쪽만 남기기보다는 이용자가 선택할 수 있는 방식이 가장 좋다고 생각합니다.",
    "rubricEn": [
      "Identifies the central topic of \"Should We Keep Paper Tickets or Go Fully Digital?\" accurately",
      "Connects the supporting detail (You might not be able to show them if your phone battery runs out) to the passage’s outcome",
      "Uses A2.2 linking expressions cleanly (〜と思います / 〜かもしれません / 〜のに)"
    ],
    "rubricKo": [
      "「종이 표를 남길까, 전면 디지털화할까?」의 중심 주제를 정확히 포착했다",
      "구체적 근거(휴대전화 배터리가 떨어지면 화면을 보여 주지 못할 수 있다)와 결론·결과를 논리적으로 연결했다",
      "A2.2 문법 연결 표현(〜と思います / 〜かもしれません / 〜のに)을 자연스럽게 사용했다"
    ],
    "grammarTargets": [
      "G108",
      "G123",
      "G125"
    ],
    "reviewStatus": "model_assisted_substantive_review",
    "provenance": "bunsho_31_supplementary"
  }
};
