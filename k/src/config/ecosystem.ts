/**
 * Centralized THIEPN Japanese Ecosystem Companion Configuration (§4, §130-133).
 * Local destinations are handled by the shared host.
 */
export const ECOSYSTEM_LINKS = {
  thiepnJapanese: {
    id: 'thiepn-japanese',
    name: 'THIEPN Japanese',
    jpName: 'かなアカデミー',
    url: '/',
    roleEn: 'Kana Academy · Hiragana, Katakana & Pronunciation Foundations',
    roleKo: '가나 아카데미 · 히라가나, 가타카나 및 기초 발음',
  },
  kotoba: {
    id: 'kotoba',
    name: 'Kotoba',
    jpName: '言葉',
    url: '/?module=kotoba',
    roleEn: 'Vocabulary & Kanji Academy',
    roleKo: '어휘 및 한자 아카데미',
  },
  bunshou: {
    id: 'bunshou',
    name: 'Bunshō',
    jpName: '文章',
    url: '/?module=bunshou',
    roleEn: 'Grammar, Sentence Patterns & Connected Comprehension',
    roleKo: '문법, 문형 구성 및 종합 독해',
  },
} as const;
