export const practiceGroups=[
 {id:'script',title:'Kana & kanji|가나와 한자|Kana & Kanji'},
 {id:'words',title:'Vocabulary & usage|어휘와 용법|Wortschatz & Gebrauch'},
 {id:'grammar',title:'Grammar & writing|문법과 작문|Grammatik & Schreiben'},
 {id:'reading',title:'Reading & listening|독해와 듣기|Lesen & Hören'},
 {id:'speaking',title:'Speaking & conversation|말하기와 회화|Sprechen & Dialoge'},
 {id:'mixed',title:'Mixed practice & assessment|통합 연습과 평가|Gemischtes Training & Tests'},
 {id:'recovery',title:'Mistake recovery|오답 복구|Fehlertraining'}
] as const;
export type PracticeGroup=typeof practiceGroups[number]['id'];
export type PracticeEntry={id:string;group:PracticeGroup;glyph:string;title:string;detail:string;href:string;keywords?:string;academy:'foundations'|'kotoba'|'bunshou'};
const K='/?module=kotoba&section=',B='/?module=bunshou&section=',T='/?module=foundations&section=';
export const practiceEntries:PracticeEntry[]=[
 {id:'kana',group:'script',glyph:'あ',title:'Kana studio|가나 연습|Kana üben',detail:'Writing, recall & listening|쓰기·회상·듣기|Schreiben, Abruf und Hören',href:T+'practice#practice',academy:'foundations',keywords:'hiragana katakana ひらがな カタカナ'},
 {id:'kana-games',group:'script',glyph:'遊',title:'Kana games|가나 게임|Kana-Spiele',detail:'Speed and character recognition|속도와 문자 인식|Tempo und Zeichenerkennung',href:T+'games#games',academy:'foundations'},
 {id:'hanja',group:'script',glyph:'漢',title:'Kanji & Hanja lab|한자와 한자어|Kanji- und Hanja-Labor',detail:'Character connections and inference|한자 연결과 추론|Zeichenverbindungen und Herleiten',href:K+'practice&tab=hanja',academy:'kotoba'},
 {id:'active-kanji',group:'script',glyph:'字',title:'Active kanji|한자 능동 연습|Aktives Kanji-Training',detail:'40 written recall and character discrimination questions|표기 회상·한자 구별 40문항|40 schriftliche Abruf- und Zeichenaufgaben',href:K+'practice&tab=active-kanji',academy:'kotoba',keywords:'kanji writing homophone compound 漢字'},
 {id:'context',group:'words',glyph:'語',title:'Contextual vocabulary|문맥 어휘|Wortschatz im Kontext',detail:'150 word-choice and meaning challenges|문맥·의미 문제 150개|150 Kontext- und Bedeutungsaufgaben',href:K+'practice&tab=context',academy:'kotoba',keywords:'cloze collocation 문맥 連語 Lückentext'},
 {id:'sprint',group:'words',glyph:'速',title:'Vocabulary practice sprint|어휘 집중 연습|Wortschatz-Sprint',detail:'Choose level, source and recall format|레벨·어휘 범위·회상 방식 선택|Niveau, Wörter und Abrufformat wählen',href:K+'practice&tab=sprint',academy:'kotoba'},
 {id:'natural-collocations',group:'words',glyph:'連',title:'Natural collocation practice|자연스러운 연어 연습|Natürliche Kollokationen üben',detail:'50 sense-linked expressions with context and usage notes|의미별 표현 50개·문맥·용법|50 bedeutungsspezifische Ausdrücke mit Kontext und Gebrauch',href:K+'practice&tab=context&natural=1',academy:'kotoba'},
 {id:'collocation',group:'words',glyph:'連',title:'Collocation explorer|연어 탐색|Kollokationen',detail:'Natural word combinations in context|문맥 속 자연스러운 단어 조합|Natürliche Wortverbindungen im Kontext',href:K+'practice&tab=collocations',academy:'kotoba'},
 {id:'transitivity',group:'words',glyph:'対',title:'Transitivity pairs|자·타동사 짝|Transitivitätspaare',detail:'Distinguish intransitive and transitive verbs|자동사와 타동사 구별|Transitive und intransitive Verben unterscheiden',href:K+'practice&tab=transitivity',academy:'kotoba'},
 {id:'transfer',group:'grammar',glyph:'応',title:'Grammar transfer|문법 전이 연습|Grammatiktransfer',detail:'30 situations: choose your grammar before revealing the model|문형을 스스로 선택하는 30가지 상황|30 Situationen mit eigener Grammatikwahl vor dem Modell',href:B+'practice&tab=transfer',academy:'bunshou'},
 {id:'checkpoint',group:'mixed',glyph:'点',title:'Proficiency checkpoints|과정별 실력 점검|Kompetenz-Checkpoints',detail:'60 new questions across five skills and ten courses|10개 과정·5개 영역 새 문제 60개|60 neue Fragen in fünf Bereichen und zehn Kursen',href:B+'practice&tab=checkpoint',academy:'bunshou'},
 {id:'journey',group:'mixed',glyph:'旅',title:'Integrated journeys|통합 상황 연습|Integrierte Situationen',detail:'10 situations with reading, listening, vocabulary, writing and speaking|읽기·듣기·어휘·쓰기·말하기 통합 상황 10개|10 Situationen mit Lesen, Hören, Wortschatz, Schreiben und Sprechen',href:B+'practice&tab=journey',academy:'bunshou'},
 {id:'forge',group:'grammar',glyph:'文',title:'Sentence Forge|문장 제작소|Satzwerkstatt',detail:'60 build, rewrite and respond challenges|조립·변환·응답 60문항|60 Satzbau-, Umformungs- und Antwortaufgaben',href:B+'practice&tab=forge',academy:'bunshou'},
 {id:'extended-writing',group:'grammar',glyph:'篇',title:'Extended writing|심화 작문|Vertieftes Schreiben',detail:'20 longer compositions with planning, criteria and revision|계획·기준·수정을 포함한 긴 글쓰기 20개|20 längere Texte mit Planung, Kriterien und Überarbeitung',href:B+'practice&tab=forge&writing=1&extended=1',academy:'bunshou'},
 {id:'writing',group:'grammar',glyph:'書',title:'Real-world writing|실전 작문|Alltagsschreiben',detail:'70 messages, requests and compositions|메시지·요청·작문 70개|70 Nachrichten, Anfragen und Texte',href:B+'practice&tab=forge&writing=1',academy:'bunshou'},
 {id:'sentence',group:'grammar',glyph:'句',title:'Sentence production|문장 산출|Satzproduktion',detail:'Recall and transform course sentences|과정 문장 회상과 변환|Kurssätze abrufen und umformen',href:B+'practice&tab=sentences',academy:'bunshou'},
 {id:'scramble',group:'grammar',glyph:'組',title:'Sentence scramble|문장 조립|Satzpuzzle',detail:'Reconstruct Japanese sentences|일본어 문장 재구성|Japanische Sätze zusammensetzen',href:K+'practice&tab=scramble',academy:'kotoba'},
 {id:'grammar',group:'grammar',glyph:'活',title:'Grammar in use|문법 응용|Grammatik anwenden',detail:'Conjugation, patterns and error correction|활용·문형·오류 교정|Konjugation, Muster und Fehlerkorrektur',href:B+'practice&tab=grammar',academy:'bunshou'},
 {id:'retell',group:'reading',glyph:'読',title:'Read & Retell|읽고 다시 말하기|Lesen & Nacherzählen',detail:'50 passages, 120 evidence questions and retelling|지문 50개·근거 120문항·회상|50 Texte, 120 Belegfragen und Nacherzählen',href:B+'reading&retell=1',academy:'bunshou'},
 {id:'listening-depth',group:'reading',glyph:'深',title:'Listening depth|심화 듣기|Vertieftes Hörverstehen',detail:'10 longer situations, 30 detail, sequence and inference questions|긴 상황 10개·세부 정보/순서/추론 30문항|10 längere Situationen, 30 Detail-, Ablauf- und Schlussfolgerungsfragen',href:B+'reading&lab=1&depth=1',academy:'bunshou'},
 {id:'listening',group:'reading',glyph:'聴',title:'Listening Lab|듣기 실습|Hörlabor',detail:'50 situations and comprehension questions|상황별 듣기와 이해 문제 50개|50 Situationen und Verständnisfragen',href:B+'reading&lab=1',academy:'bunshou'},
 {id:'dictation',group:'reading',glyph:'耳',title:'Dictation & recognition|받아쓰기와 듣기|Diktat & Erkennen',detail:'Listen to and reconstruct sentences|문장을 듣고 복원|Sätze hören und rekonstruieren',href:B+'practice&tab=listening',academy:'bunshou'},
 {id:'word-audio',group:'reading',glyph:'音',title:'Word audio & pitch|어휘 음성·피치|Wortklang & Tonhöhe',detail:'Audio loops, mora and sound awareness|반복 듣기·모라·소리 인식|Audioschleifen, Moren und Lautbewusstsein',href:K+'practice&tab=listening',academy:'kotoba'},
 {id:'shadowing',group:'speaking',glyph:'響',title:'Shadowing & pronunciation|섀도잉과 발음|Shadowing & Aussprache',detail:'20 chunked models, mora practice and pitch reference|구절 예시 20개·모라 연습·피치 참고|20 gegliederte Modelle, Morenübung und Tonhöhenreferenz',href:B+'practice&tab=speaking&shadowing=1',academy:'bunshou'},
 {id:'speaking',group:'speaking',glyph:'声',title:'Pronunciation & speaking|발음과 말하기|Aussprache & Sprechen',detail:'12 sound contrasts and 50 spoken responses|소리 대조 12개·상황 발화 50개|12 Lautkontraste und 50 mündliche Antworten',href:B+'practice&tab=speaking',academy:'bunshou'},
 {id:'pragmatics',group:'speaking',glyph:'意',title:'Conversational pragmatics|실전 회화의 맥락|Gesprächspragmatik',detail:'30 situations: implicit meaning, repair, casual speech and stance|간접 의미·대화 복구·구어·입장 30개|30 Situationen: implizite Bedeutung, Klärung, Umgangssprache und Haltung',href:B+'practice&tab=register&pragmatics=1',academy:'bunshou'},
 {id:'register',group:'speaking',glyph:'礼',title:'Register & politeness|문체와 경어|Register & Höflichkeit',detail:'40 situational contrasts from casual speech to keigo|일상체부터 경어까지 상황별 대조 40문항|40 Situationen von Alltagssprache bis Keigo',href:B+'practice&tab=register',academy:'bunshou'},
 {id:'listenrespond',group:'speaking',glyph:'耳',title:'Listen & Respond|듣고 응답하기|Hören & Antworten',detail:'20 hidden-text listening prompts with original responses|대본 없는 듣기 응답 20개|20 Hörimpulse ohne sichtbaren Text',href:B+'practice&tab=listenrespond',academy:'bunshou'},
 {id:'spontaneous',group:'speaking',glyph:'返',title:'Spontaneous conversation|즉흥 대화|Spontanes Gespräch',detail:'20 three-turn situations with alternative follow-ups and clarification|대체 후속 질문·재질문이 있는 3턴 상황 20개|20 dreistufige Situationen mit alternativen Rückfragen',href:B+'practice&tab=listenrespond&responseMode=conversation',academy:'bunshou'},
 {id:'guided-dialogue',group:'speaking',glyph:'会',title:'Guided conversations|가이드 회화|Geführte Gespräche',detail:'20 multi-turn journeys across A1–C1|A1–C1 다중 턴 대화 20개|20 mehrstufige Dialoge auf A1–C1',href:B+'practice&tab=application&journeys=1',academy:'bunshou'},
 {id:'conversation',group:'speaking',glyph:'話',title:'Conversation library|회화 보관함|Dialogbibliothek',detail:'Full scenario catalog and speaking rehearsal|전체 대화 상황과 발화 연습|Alle Dialogsituationen und Sprechproben',href:B+'practice&tab=application',academy:'bunshou'},
 {id:'branching',group:'speaking',glyph:'分',title:'Branching dialogues|분기 대화|Verzweigte Dialoge',detail:'Choose responses in situations|상황에서 응답 선택|In Situationen antworten',href:K+'practice&tab=scenarios',academy:'kotoba'},
 {id:'fluency',group:'speaking',glyph:'流',title:'Fluency Studio|능동 유창성 연습|Flüssiges Sprechen',detail:'Situational expression rehearsal|상황별 표현 리허설|Situationsbezogene Ausdrücke üben',href:K+'practice&tab=fluency',academy:'kotoba'},
 {id:'workout5',group:'mixed',glyph:'5',title:'5-minute sentence workout|5분 문장 훈련|5-Minuten-Satztraining',detail:'Short guided sentence session|짧은 가이드 문장 세션|Kurze geführte Satzübung',href:B+'workout&minutes=5',academy:'bunshou'},
 {id:'workout10',group:'mixed',glyph:'10',title:'10-minute sentence workout|10분 문장 훈련|10-Minuten-Satztraining',detail:'Guided sentence session|가이드 문장 세션|Geführte Satzübung',href:B+'workout&minutes=10',academy:'bunshou'},
 {id:'workout20',group:'mixed',glyph:'20',title:'20-minute sentence workout|20분 문장 훈련|20-Minuten-Satztraining',detail:'Longer guided sentence session|긴 가이드 문장 세션|Längere geführte Satzübung',href:B+'workout&minutes=20',academy:'bunshou'},
 {id:'mixed',group:'mixed',glyph:'混',title:'Mixed sentence practice|통합 문장 연습|Gemischte Satzübungen',detail:'Varied retrieval and grammar|다양한 회상과 문법|Abwechslungsreicher Abruf und Grammatik',href:B+'practice&tab=mixed',academy:'bunshou'},
 {id:'assessments',group:'mixed',glyph:'試',title:'Assessments|평가|Tests',detail:'Unit and course tests|단원 및 과정 평가|Einheiten- und Kurstests',href:B+'practice&tab=mixed&assess=1',academy:'bunshou'},
 {id:'placement',group:'mixed',glyph:'級',title:'Placement diagnostic|레벨 진단|Einstufungsdiagnose',detail:'Grammar and reading probes|문법·독해 진단|Grammatik- und Leseaufgaben',href:B+'practice&tab=mixed&assess=placement',academy:'bunshou'},
 {id:'games',group:'mixed',glyph:'遊',title:'Vocabulary games|어휘 게임|Wortschatzspiele',detail:'Meaning, kanji and recall challenges|뜻·한자·회상 문제|Bedeutung, Kanji und Abruf',href:K+'practice&tab=games',academy:'kotoba'},
 {id:'word-recovery',group:'recovery',glyph:'復',title:'Vocabulary mistake rescue|어휘 오답 복구|Wortschatzfehler üben',detail:'Retry recorded word and kanji mistakes|기록된 단어·한자 오답 다시 풀기|Erfasste Wort- und Kanjifehler erneut üben',href:K+'practice&tab=sprint&source=recovery',academy:'kotoba'},
 {id:'leech',group:'recovery',glyph:'難',title:'Difficult-word workshop|취약 어휘 연습|Schwierige Wörter',detail:'Repeatedly confused vocabulary|반복 혼동 어휘|Wiederholt verwechselte Wörter',href:K+'practice&tab=leech',academy:'kotoba'},
 {id:'mistake-clinic',group:'recovery',glyph:'誤',title:'Sentence & grammar mistake clinic|문장·문법 오답 클리닉|Satz- und Grammatikfehler',detail:'Retry logged course mistakes|기록된 과정 오답 복습|Protokollierte Kursfehler wiederholen',href:B+'review&rescue=1',academy:'bunshou'},
 {id:'kana-recovery',group:'recovery',glyph:'仮',title:'Kana confusion practice|혼동 가나 연습|Kana-Verwechslungen',detail:'Distinguish confused characters|혼동 문자 구분|Verwechselte Zeichen unterscheiden',href:T+'weakness',academy:'foundations'},
];
const normalize=(s:string)=>s.normalize('NFKC').toLocaleLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').trim();
export function filterPractice(group:PracticeGroup|'all',query:string){
 const tokens=normalize(query).split(/\s+/).filter(Boolean);
 return practiceEntries.filter(e=>(group==='all'||e.group===group)&&tokens.every(token=>normalize([e.title,e.detail,e.keywords,e.glyph,e.academy,practiceGroups.find(g=>g.id===e.group)?.title].join(' ')).includes(token)));
}

export const practiceGoals=[
 {id:'all',title:'All learning goals|모든 학습 목표|Alle Lernziele'},
 {id:'recall',title:'Remember words & characters|단어와 문자 기억|Wörter & Zeichen behalten'},
 {id:'conversation',title:'Handle everyday conversations|일상 대화하기|Alltagsgespräche führen'},
 {id:'understand',title:'Understand spoken & written Japanese|일본어 듣고 읽기|Japanisch hören & lesen'},
 {id:'express',title:'Express myself in Japanese|일본어로 표현하기|Mich auf Japanisch ausdrücken'},
 {id:'check',title:'Check my level & weak spots|실력과 약점 확인|Niveau & Schwächen prüfen'},
] as const;
export type PracticeGoal=typeof practiceGoals[number]['id'];
const goalIds:Record<Exclude<PracticeGoal,'all'>,string[]>={
 recall:['kana','kana-games','hanja','active-kanji','context','sprint','natural-collocations','collocation','transitivity','word-audio','games','word-recovery','leech','kana-recovery','dictation'],
 conversation:['speaking','pragmatics','register','listenrespond','spontaneous','guided-dialogue','conversation','branching','fluency','journey','natural-collocations','forge','writing','listening'],
 understand:['retell','listening-depth','listening','dictation','word-audio','listenrespond','context','natural-collocations','journey','shadowing'],
 express:['transfer','forge','extended-writing','writing','sentence','scramble','grammar','speaking','shadowing','register','spontaneous','guided-dialogue','fluency','retell','journey','active-kanji'],
 check:['checkpoint','placement','assessments','mixed','workout5','workout10','workout20','word-recovery','leech','mistake-clinic','kana-recovery','active-kanji']
};
export function normalizePracticeGoal(value:unknown):PracticeGoal{
 return practiceGoals.find(x=>x.id===value)?.id??'all';
}
export function matchesPracticeGoal(id:string,goal:PracticeGoal){return goal==='all'||goalIds[goal].includes(id)}
