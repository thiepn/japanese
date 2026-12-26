import readingR70 from './readingR70Content.json';
/**
 * Bunshō 2.6 — Barrel & Helpers for Additive Reading Metadata & Comprehension Quiz Korean Overlays
 *
 * Covers all 260 canonical Reading Academy passages (`titleKo`, `settingKo`) and all 621
 * comprehension quiz questions (`questionKo`, `optionsKo`, `explanationKo`) across A1.1–C1.2.
 * Preserves all protected Japanese text, furigana annotations, passage IDs, and answer indices.
 */
import type { ReadingPassage, ReadingQuestion } from './readings';
import type { UiLanguage } from '../types/curriculum';
import { READING_META_KO_A1_A2, READING_QUIZ_KO_A1_A2 } from './readingQuizzesKoreanOverlayA1A2';
import { READING_META_KO_B1, READING_QUIZ_KO_B1 } from './readingQuizzesKoreanOverlayB1';
import { READING_META_KO_B2, READING_QUIZ_KO_B2 } from './readingQuizzesKoreanOverlayB2';
import { READING_META_KO_C1, READING_QUIZ_KO_C1 } from './readingQuizzesKoreanOverlayC1';
import {
  ADVANCED_READING_DISCOURSE_QUESTIONS,
  calibrateReadingQuestionKo,
  CURATED_READING_QUESTION_OVERRIDES,
} from './readingQuizCalibration';
import {
  getMissingTranslationNotice,
  getReadingMetaDeOverlay,
  getReadingQuizDeOverlay,
} from '../utils/localePacks';

export interface ReadingMetadataKoreanOverlay {
  titleKo: string;
  settingKo: string;
}

export interface ReadingQuestionKoreanOverlay {
  questionKo: string;
  optionsKo: string[];
  explanationKo: string;
}

export const READING_METADATA_KOREAN_OVERLAY: Record<string, ReadingMetadataKoreanOverlay> = {
  ...READING_META_KO_A1_A2,
  ...READING_META_KO_B1,
  ...READING_META_KO_B2,
  ...READING_META_KO_C1,
};

const ADVANCED_DISCOURSE_KO_OVERLAY: Record<string, ReadingQuestionKoreanOverlay> =
  Object.fromEntries(
    ADVANCED_READING_DISCOURSE_QUESTIONS.map((q) => [
      q.id,
      {
        questionKo: q.questionKo,
        optionsKo: q.optionsKo,
        explanationKo: q.explanationKo,
      },
    ])
  );

export const READING_QUIZ_KOREAN_OVERLAY: Record<string, ReadingQuestionKoreanOverlay> = {
  ...READING_QUIZ_KO_A1_A2,
  ...READING_QUIZ_KO_B1,
  ...READING_QUIZ_KO_B2,
  ...READING_QUIZ_KO_C1,
  ...ADVANCED_DISCOURSE_KO_OVERLAY,
  ...Object.fromEntries(Object.values(readingR70).map(({supplement:q}) => [q.id,{questionKo:q.questionKo,optionsKo:q.optionsKo,explanationKo:q.explanationKo}])),
};

/** Return localized title and setting for a canonical reading passage while preserving all base fields. */
export function localizeReadingPassageMeta<
  T extends Pick<ReadingPassage, 'id' | 'title' | 'setting'> & { japaneseTitle?: string }
>(passage: T, lang: UiLanguage): T {
  if (lang === 'en') {
    return passage;
  }
  if (lang === 'de') {
    const ovDe = getReadingMetaDeOverlay(passage.id);
    const notice = getMissingTranslationNotice('de', 'readings');
    if (!ovDe) {
      return {
        ...passage,
        title: passage.japaneseTitle || notice,
        setting: notice,
      };
    }
    return {
      ...passage,
      title: ovDe.titleDe || passage.japaneseTitle || notice,
      setting: ovDe.settingDe || notice,
    };
  }
  const ov = READING_METADATA_KOREAN_OVERLAY[passage.id];
  const noticeKo = getMissingTranslationNotice('ko', 'readings');
  return {
    ...passage,
    title: ov?.titleKo || passage.japaneseTitle || noticeKo,
    setting: ov?.settingKo || noticeKo,
  };
}

/** Return localized comprehension question fields while preserving exact option count & answerIndex. */
export function localizeReadingQuestion(
  question: ReadingQuestion,
  lang: UiLanguage
): { question: string; options: string[]; explanation: string } {
  const supplement = Object.values(readingR70).find(row => row.supplement.id === question.id)?.supplement;
  if (supplement && lang === 'ko') return {question: supplement.questionKo, options: supplement.optionsKo, explanation: supplement.explanationKo};
  if (supplement && lang === 'de') return {question: supplement.questionDe, options: supplement.optionsDe, explanation: supplement.explanationDe};
  if (lang === 'en') {
    return {
      question: question.question,
      options: question.options,
      explanation: question.explanation,
    };
  }
  if (lang === 'de') {
    const ovDe = getReadingQuizDeOverlay(question.id);
    const notice = getMissingTranslationNotice('de', 'readings');
    if (!ovDe) {
      return {
        question: notice,
        options: question.options.map((_, i) => `Option ${i + 1}`),
        explanation: notice,
      };
    }
    return {
      question: ovDe.questionDe || notice,
      options:
        ovDe.optionsDe.length === question.options.length
          ? ovDe.optionsDe
          : question.options.map((_, i) => `Option ${i + 1}`),
      explanation: ovDe.explanationDe || notice,
    };
  }
  const ov = READING_QUIZ_KOREAN_OVERLAY[question.id];
  const curated = CURATED_READING_QUESTION_OVERRIDES[question.id];
  const noticeKo = getMissingTranslationNotice('ko', 'readings');
  if (!ov) {
    return {
      question: curated?.questionKo || noticeKo,
      options:
        curated?.optionsKo && curated.optionsKo.length === question.options.length
          ? curated.optionsKo
          : question.options.map((_, i) => `선택지 ${i + 1}`),
      explanation: noticeKo,
    };
  }
  const baseOptionsKo =
    ov.optionsKo.length === question.options.length
      ? ov.optionsKo
      : question.options.map((_, i) => `선택지 ${i + 1}`);
  return {
    question: curated?.questionKo || ov.questionKo || noticeKo,
    options: calibrateReadingQuestionKo(question.id, baseOptionsKo, question.correctIndex),
    explanation: ov.explanationKo || noticeKo,
  };
}

const SPEAKER_ROLE_TRANSLATIONS: Record<string, { ko: string; de: string }> = {
  Shopper: { ko: '손님', de: 'Kundin/Kunde' },
  Clerk: { ko: '직원', de: 'Mitarbeiter/in' },
  Student: { ko: '학생', de: 'Studierende/r' },
  Teacher: { ko: '선생님', de: 'Lehrkraft' },
  Staff: { ko: '점원', de: 'Personal' },
  Customer: { ko: '손님', de: 'Gast' },
  Librarian: { ko: '사서', de: 'Bibliothekar/in' },
  Hiker: { ko: '등산객', de: 'Wanderer/in' },
  Passenger: { ko: '승객', de: 'Fahrgast' },
  Attendant: { ko: '역무원', de: 'Bahnhofspersonal' },
  Innkeeper: { ko: '여관 주인', de: 'Gastgeber/in' },
  Traveler: { ko: '여행객', de: 'Reisende/r' },
  Coordinator: { ko: '관리자', de: 'Koordinator/in' },
  Member: { ko: '이용자', de: 'Mitglied' },
  Client: { ko: '고객사', de: 'Auftraggeber' },
  'Account Lead': { ko: '담당자', de: 'Kundenbetreuung' },
  Professor: { ko: '교수', de: 'Professor/in' },
  'Event Agency': { ko: '기획사', de: 'Eventagentur' },
  'Foundation Manager': { ko: '재단 담당자', de: 'Stiftungsleitung' },
  'Junior Liaison': { ko: '실무 담당', de: 'Nachwuchskoordination' },
  'Plant Manager': { ko: '공장장', de: 'Werksleitung' },
  Interviewer: { ko: '인터뷰어', de: 'Interviewer/in' },
  'Director Sato': { ko: '사토 대표', de: 'Direktor Sato' },
  Manager: { ko: '책임자', de: 'Leitung' },
  Partner: { ko: '거래처', de: 'Geschäftspartner' },
  'Hall Director': { ko: '관장', de: 'Hausleitung' },
  'Guest Coordinator': { ko: '섭외 담당', de: 'Gästebetreuung' },
  'Head Librarian': { ko: '도서관장', de: 'Bibliotheksleitung' },
  Donor: { ko: '기부자', de: 'Spender/in' },
  'Logistics Manager': { ko: '물류 담당', de: 'Logistikleitung' },
  'Dairy Co-op Director': { ko: '낙농조합장', de: 'Molkereigenossenschaftsleitung' },
  Editor: { ko: '편집 담당', de: 'Schnitt/Redaktion' },
  Director: { ko: '감독', de: 'Regie' },
  'Sales Director': { ko: '영업부장', de: 'Vertriebsleitung' },
  'Systems Director': { ko: '시스템부장', de: 'IT-Leitung' },
  'Plain Casual': { ko: '친근한 반말체', de: 'Vertrauter Alltagsstil' },
  'Polite Workplace': { ko: '직장 정중체', de: 'Höflicher Büroalltag' },
  'Honorific Keigo': { ko: '격식 경어', de: 'Gehobenes Keigo' },
  'Formal Written Record': { ko: '공식 회의록 문어체', de: 'Formelles Protokoll' },
  'Hot-Spring Guild Chair': { ko: '온천조합장', de: 'Vorsitz Thermalquellen-Gilde' },
  'Chief Engineer': { ko: '기술 책임자', de: 'Chefingenieur' },
  Mediator: { ko: '조정역', de: 'Vermittlung' },
  'Mountaineering Club Rep': { ko: '산악회 대표', de: 'Vertretung Alpenverein' },
};

/** Localizes parenthetical English role labels in dialogue reading speakers for KO and DE. */
export function localizeReadingSpeaker(speaker: string, lang: UiLanguage): string {
  if (lang === 'en') return speaker;
  return speaker.replace(/\(([^)]+)\)/g, (full, inner: string) => {
    const trimmed = inner.trim();
    const mapped = SPEAKER_ROLE_TRANSLATIONS[trimmed];
    if (mapped) {
      return `(${lang === 'ko' ? mapped.ko : mapped.de})`;
    }
    return full;
  });
}

const GRAMMAR_HIGHLIGHT_TRANSLATIONS: Record<string, { ko: string; de: string }> = {
  '丁寧語 (Polite conversation)': { ko: '정중어 (공손한 회화)', de: '丁寧語 (Höfliche Konversation)' },
  '可能形 (Potential)': { ko: '가능형', de: '可能形 (Potenzialform)' },
  'ちょっと… (soft decline)': { ko: 'ちょっと… (완곡한 거절)', de: 'ちょっと… (sanfte Ablehnung)' },
  '名詞修飾 (Relative clauses)': { ko: '명사 수식 (관형절)', de: '名詞修飾 (Relativsätze)' },
  '普通形 + 名詞 (Relative clauses)': { ko: '보통형 + 명사 (명사 수식)', de: '普通形 + 名詞 (Relativsätze)' },
  'が inside modifier': { ko: '수식절 안의 조사 が', de: 'が im Modifikatorsatz' },
  '〜そうだ (appearance)': { ko: '〜そうだ (양태·추측)', de: '〜そうだ (Anschein)' },
  '〜そうだ (Appearance)': { ko: '〜そうだ (양태·추측)', de: '〜そうだ (Anschein)' },
  '様態そうだ (appearance)': { ko: '양태 そうだ (외관 추측)', de: '様態そうだ (Anschein)' },
  '連体修飾 (Relative Clauses)': { ko: '연체 수식 (관형절)', de: '連体修飾 (Relativsätze)' },
  '〜そうだ (Hearsay)': { ko: '〜そうだ (전문)', de: '〜そうだ (Hörensagen)' },
  '伝聞そうだ (hearsay)': { ko: '전문 そうだ (전해 들음)', de: '伝聞そうだ (Hörensagen)' },
  '間接受身 (Adversative passive)': { ko: '간접 수동 (피해 수동)', de: '間接受身 (indirektes Passiv)' },
  '〜ために (volitional purpose)': { ko: '〜ために (의지적 목적)', de: '〜ために (bewusster Zweck)' },
  '〜ように (non-volitional goal)': { ko: '〜ように (비의지적 목표)', de: '〜ように (unwillkürliches Ziel)' },
  '〜のに (use)': { ko: '〜のに (용도)', de: '〜のに (Verwendungszweck)' },
  '受身形 (Passive)': { ko: '수동형', de: '受身形 (Passiv)' },
  '使役形 (Causative)': { ko: '사역형', de: '使役形 (Kausativ)' },
  '使役受身形 (Causative-Passive)': { ko: '사역수동형', de: '使役受身形 (Kausativ-Passiv)' },
};

/** Localizes English glosses inside passage grammar highlight chips for KO and DE. */
export function localizeReadingGrammarHighlight(tag: string, lang: UiLanguage): string {
  if (lang === 'en') return tag;
  const direct = GRAMMAR_HIGHLIGHT_TRANSLATIONS[tag];
  if (direct) return lang === 'ko' ? direct.ko : direct.de;
  const unitMatch = /^Unit (\d+) Dialogue$/.exec(tag);
  if (unitMatch) {
    return lang === 'ko' ? `단원 ${unitMatch[1]} 회화` : `Lektion ${unitMatch[1]} Dialog`;
  }
  return tag;
}

const READING_DISCOURSE_NOTE_KO_OVERRIDES: Record<string, string> = {
  'read-a11-ex03': '층수 표기(一階・二階)와 영업시간(九時から八時まで)이 한국어와 같은 어순으로 자연스럽게 이어집니다.',
  'read-a21-03': '일본 공공 안내판에서 자주 쓰는 부드러운 정중 금지 표현(〜ないでください)에 주목해 보세요.',
  'read-a21-ex05': '마감 기한을 나타내는 までに(금요일까지)와 지속 시간을 나타내는 まで(오후 4시까지)의 차이를 비교해 보세요.',
  'read-a21-b24-02': '순차 연결 〜てから와 나열 표현 〜たり〜たりして가 주말 여가 일정을 자연스럽게 이어 줍니다.',
  'read-a21-b24-04': '공공 문화시설의 금지 안내에서는 강한 〜てはいけません 대신 정중한 〜ないでください로 완곡하게 표현하는 경우가 많습니다.',
  'read-a21-b24-05': '따뜻한 가정 내 메모에서는 정중한 부탁(〜てください)과 식사 챙김 안내가 자연스럽게 어우러집니다.',
  'read-a21-b24-07': '화자 자신의 희망 〜たい와 제3자의 희망 〜たがっている / 好きそう의 구분에 유의해 보세요.',
  'read-a21-b24-08': '안내문에서는 가능형(弾ける, 借りられる)과 〜ことができる가 문맥에 따라 자연스럽게 번갈아 쓰입니다.',
  'read-a21-b24-09': '의지 표현 〜つもりです는 구체적인 계획을, 〜ようと思っています는 한결 부드러운 의향을 나타냅니다.',
  'read-a21-b24-10': 'A2 비교 문장에서는 〜より〜のほうが와 〜ですが를 사용해 장단점을 균형 있게 제시합니다.',
  'read-a22-02': '다이키의 시점에서 くれて(유나가 나에게)와 もらって(내가 도움을 받음)가 어떻게 구분되는지 살펴보세요.',
  'read-a22-b24-01': '고객 안내문에서는 운영상의 사유를 매끄럽게 밝히기 위해 정중한 〜ので와 〜ため를 자주 활용합니다.',
  'read-a22-b24-06': '상태 묘사 〜ていて를 활용하면 인물의 외모와 성격을 자연스럽게 이어서 묘사할 수 있습니다.',
  'read-a22-b24-10': '조건 〜たら는 일회성 가정(‘놓치면’)을, 〜と는 정해진 사실이나 시간표 조건을 나타냅니다.',
  'read-a22-b24-13': '결과 상태 〜てある는 누군가 의도적으로 해 둔 상태(挟んであった, 書いてある)를 강조합니다.',
  'read-a22-b24-15': 'A2.2 의견문에서는 〜かもしれません와 〜と思います를 써서 일상의 편리함과 예외 상황을 균형 있게 다룹니다.',
  'read-b11-03': '피해 수동 雨に降られて와 감사의 수수 표현 傘を貸してくれた의 대비에 주목해 보세요.',
  'read-b11-ex03': 'なら는 상대가 꺼낸 화제를 받아(‘간사이에 가신다면’), と는 자동적 사실을 서술할 때 쓰입니다.',
  'read-b11-ex05': '허락을 받은 発表させてもらった와 어쩔 수 없이 반복한 何度も直させられた의 차이를 구별해 보세요.',
  'read-b11-b24-02': '반복 시간 표현 〜たびに(‘~할 때마다’)와 변화 표현 〜ようになってきた가 계절의 변화를 매끄럽게 연결합니다.',
  'read-b11-b24-03': '〜なら는 손님이 말한 조건(‘깨지기 쉬운 물건이라면’)에 응수하고, 〜ば는 일반 조건(‘3시까지 맡기시면’)을 제시합니다.',
  'read-b11-b24-04': '사물·문화 수동(親しまれてきた, 受け継がれている)은 특정 개인보다 공예 문화 자체를 주어로 부각합니다.',
  'read-b11-b24-05': '일본어 사역 〜させる는 문맥과 수수 보조동사에 따라 허가(‘~하게 해 주다’)와 지시(‘~시키다’)를 모두 표현합니다.',
  'read-b11-b24-06': '비즈니스 정중 허가 요청 〜させていただけますでしょうか는 직장의 요청을 한층 공손하게 부드럽게 만듭니다.',
  'read-b11-b24-07': '사역수동(吹かされた, 走らされた)은 본의 아닌 고된 훈련을 담으면서도 회상 속 애정으로 승화될 수 있습니다.',
  'read-b11-b24-08': '待たされた(‘기다리게 되었다’)는 일상 구어에서 가벼운 답답함이나 불만을 자연스럽게 드러냅니다.',
  'read-b11-b24-09': '시간 한정 〜うちに(‘아직 가능할 때’)는 헤어짐을 앞둔 절실한 마음과 시간적 긴박감을 전달합니다.',
  'read-b11-b24-10': '비례 구문 〜ば〜ほど(‘~할수록 더욱 ~하다’)는 B1 의견문에서 선명한 논지를 세우는 데 효과적입니다.',
  'read-b11-b24-11': '경어 수수 표현 〜てくださる와 〜ていただく는 어른이나 호스트에 대한 진심 어린 감사를 나타냅니다.',
  'read-b11-b24-12': '친근한 부탁 〜てもらえる？와 따뜻한 감사 〜てくれてありがとう가 자연스럽게 짝을 이룹니다.',
  'read-b11-b24-13': '의지적 목적 〜ために(‘~하기 위해’)와 비의지·가능 목표 〜ように(‘~할 수 있도록’)를 명확히 구분해 보세요.',
  'read-b11-b24-14': '논리적 예상 〜はずだ(‘~할 것이다’)와 강한 부정 확신 〜はずがない(‘~할 리가 없다’)의 대비가 돋보입니다.',
  'read-b11-b24-15': '〜はずなのに(‘분명 ~할 텐데’)는 예상과 현실이 어긋났을 때의 놀라움과 의아함을 드러냅니다.',
  'read-b11-b24-17': '업무 전문 표현 〜とのことです는 고객이나 거래처의 말을 격식 있고 정확하게 전달할 때 씁니다.',
  'read-b11-b24-18': '한 장면 안에서 시각적 인상(〜そうだ), 감각적 추론(〜ようだ), 평판·근거(〜らしい)의 차이를 비교해 보세요.',
  'read-b11-b24-19': '스스로의 결심 〜ことにした와 외부 결정 〜ことになった의 대조를 정확히 파악해 보세요.',
  'read-b11-b24-20': '부분 부정 〜わけではない(‘반드시 ~인 것은 아니다’)는 B1 에세이에서 지나친 단정을 피하게 해 줍니다.',
  'read-b21-ex05': '곤란·거절의 かねる(‘~하기 어렵다’)와 우려의 かねない(‘~할 우려가 있다’)를 혼동하지 않도록 주의하세요.',
  'read-b22-ex02': '연용중지법(動詞 연용형 휴지: 実施し、確認した)은 구어 〜て를 대신해 간결한 문어 리듬을 만듭니다.',
  'read-c11-01': '고전적 서정 리듬의 흐름(とはいえ → 春めく → ずにはおかない)을 음미해 보세요.',
  'read-c12-ex06': '고급 일본어 구사력은 드문 어미의 암기보다 동일한 용건을 사회적 거리감에 맞춰 문체로 전환하는 유연성에 있습니다.',
};

/** Returns a purely Korean discourse comparison note for Korean learners. */
export function localizeReadingDiscourseNote(
  passage: { id: string; koreanDiscourseNote?: string },
  lang: UiLanguage
): string | undefined {
  if (lang !== 'ko') return undefined;
  return READING_DISCOURSE_NOTE_KO_OVERRIDES[passage.id] || passage.koreanDiscourseNote;
}

