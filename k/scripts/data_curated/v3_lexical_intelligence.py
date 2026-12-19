#!/usr/bin/env python3
"""
Kotoba V3 — Lexical Intelligence Curated Datasets:
  1. V3_EXTRA_KO_OVERRIDES: Verified Korean translations for remaining A2 entries + 300+ core B1/B2 entries.
  2. V3_EXTRA_COLLOCATIONS: 170+ additional verified headword collocations with naturalness notes.
  3. V3_PRACTICAL_EXPRESSIONS: 60+ curated multiword phrases & situational expressions across 12 real-world scenarios.
  4. V3_CURATED_PITCH_CONTRASTS: 24 verified Standard Tokyo pitch-accent homophone minimal pairs (never fabricated).
  5. V3_SEMANTIC_DOMAINS: 19 comprehensive semantic domain definitions & keyword matchers.
  6. V3_EXTRA_HANJA_RELATIONS: Additional curated Hanja false-friends & subtle cognates.
"""

# ---------------------------------------------------------------------------
# 1. Verified Korean Overrides (A2 completion -> 100%, + high-frequency B1/B2)
# ---------------------------------------------------------------------------
V3_EXTRA_KO_OVERRIDES = {
    # Remaining 4 A2 entries -> brings A2 to 1200/1200 (100.0% gradable)
    '日々': ['나날', '매일'],
    '日中': ['낮', '한낮', '주간'],
    '大して': ['그다지 (부정과 호응)', '별로'],
    '大': ['대', '큼'],

    # High-frequency B1 core verbs, adjectives, adverbs, nouns & loanwords
    '正しい': ['올바르다', '정확하다', '바르다'],
    '近い': ['가깝다'],
    '分ける': ['나누다', '분할하다'],
    '当てる': ['맞히다', '대다', '적중시키다'],
    '下ろす': ['내리다', '내려놓다', '인출하다'],
    '教わる': ['배우다', '가르침을 받다'],
    'つなぐ': ['잇다', '연결하다'],
    '交わす': ['주고받다', '교환하다'],
    '交える': ['섞다', '곁들이다'],
    '交わる': ['교차하다', '사귀다'],
    '合わす': ['맞추다', '합치다'],
    '組む': ['짜다', '팔짱을 끼다', '편성하다'],
    'こなす': ['능숙히 해내다', '소화하다'],
    'ずらす': ['비키다', '늦추다', '어긋나게 하다'],
    'たどる': ['더듬어 가다', '따라가다'],
    'つぐ': ['따르다 (음료를)', '붓다'],
    'にじむ': ['번지다', '배어 나오다'],
    'にらむ': ['노려보다', '째려보다'],
    'ばらす': ['폭로하다', '분해하다'],
    'ふける': ['빠져들다', '몰두하다'],
    'もぐ': ['따다 (과일 등을)', '비틀어 떼다'],
    '足る': ['족하다', '충분하다'],
    'たびに': ['~할 때마다'],
    'どうせ': ['어차피', '어쨌든'],
    '今や': ['이제는', '지금은'],
    '今すぐ': ['지금 당장', '당장'],
    '先に': ['먼저', '앞서', '이전에'],
    '早々': ['~하자마자', '조속히'],
    'およそ': ['대략', '약', '대체로'],
    'まさか': ['설마', '그럴 리가'],
    'もしも': ['만약', '만일'],
    'もしか': ['혹시', '어쩌면'],
    'ばかり': ['~뿐', '~만', '방금'],
    'みたい': ['~같다', '~인 듯하다'],
    'まし': ['더 낫다', '나음'],
    'ズバリ': ['단도직입적으로', '정확히', '딱'],
    'ずらり': ['즐비하게', '줄지어'],
    'チラリ': ['힐끗', '잠깐'],
    '元来': ['원래', '본래'],
    '万一': ['만일', '만약의 사태'],
    '日にち': ['날짜', '기일'],
    '同日': ['같은 날', '당일'],
    '年長': ['연장자', '손위'],
    '一人前': ['1인분', '제 몫을 다하는 어른'],
    '十二分': ['충분하고도 남음', '십분'],
    '手ごろ': ['알맞다', '적당하다', '손쉽다'],
    '間近': ['바로 앞', '임박함', '가까움'],
    '見かけ': ['겉모습', '외관'],
    '見た目': ['겉보기', '외모'],
    '大方': ['대부분', '대체로'],
    '見学': ['견학'],
    '学': ['학문', '배움'],
    '通': ['전문가', '통달한 사람'],
    '出': ['출신', '나옴'],
    '上り': ['상행', '오르막'],
    '山々': ['산들', '매우 (~하고 싶지만)'],
    '人中': ['사람들 앞', '세상'],
    '人目': ['남의 눈', '이목'],
    '口々に': ['입을 모아', '저마다'],
    'ひび': ['금', '균열'],
    'ねた': ['소재', '재료', '거리'],
    'おばけ': ['도깨비', '유령', '귀신'],
    'ばか': ['바보', '어리석음'],
    'ぼけ': ['멍함', '치매', '어수룩한 역할'],
    'さらば': ['안녕', '작별'],
    'やった': ['해냈다', '신난다', '만세'],
    'よし': ['좋아', '됐어'],
    'そっか': ['그렇구나', '아, 그래'],
    'いいや': ['아니', '아니야'],
    'おっと': ['아이쿠', '어이쿠'],
    'あっ': ['아!', '앗!'],
    'ふん': ['흥', '음'],
    'ううん': ['아니', '으응'],
    'ああ': ['저렇게', '아아'],
    'テレビ': ['텔레비전', 'TV'],
    'メール': ['이메일', '메일'],
    'アプリ': ['앱', '애플리케이션'],
    'ビデオ': ['비디오', '영상'],
    'ネット': ['인터넷', '네트워크', '그물'],
    'コース': ['코스', '경로', '과정'],
    'モード': ['모드', '방식'],
    'シフト': ['교대 근무', '이동', '시프트'],
    'タグ': ['태그', '꼬리표'],
    'パート': ['파트타임', '부분', '역할'],
    'コード': ['코드', '전선', '규약'],
    'コラム': ['칼럼', '기둥'],
    'パーク': ['공원', '파크'],
    'プレス': ['언론', '프레스', '압착'],
    'ガイド': ['가이드', '안내원', '안내서'],
    'ルート': ['루트', '경로'],
    'ポップ': ['팝', '대중적인'],
    'ライブ': ['라이브', '생방송', '공연'],
    'シェア': ['공유', '점유율'],
    'スキン': ['피부', '스킨'],
    'センス': ['센스', '감각'],
    'ダウン': ['다운', '하락', '쓰러짐'],
    'バンド': ['밴드', '띠'],
    'パイプ': ['파이프', '관'],
    'プレイ': ['플레이', '놀이'],
    'マウス': ['마우스', '생쥐'],
    'マック': ['맥도날드', '맥'],
    'フェア': ['공정함', '박람회'],
    'コンパ': ['미팅', '친목회'],
    'ストア': ['상점', '스토어'],
    'スルー': ['무시하고 지나침', '스루'],
    'ネーム': ['이름', '네임'],
    'パイ': ['파이'],
    'ノー': ['노', '아니오'],

    # Additional high-frequency B1/B2 vocabulary (verbs, adjectives, nouns, adverbs, katakana)
    '預かる': ['맡다', '보관하다'],
    '預ける': ['맡기다', '예금하다'],
    '浴びる': ['뒤집어쓰다', '샤워하다', '받다'],
    '謝る': ['사과하다'],
    '慌てる': ['당황하다', '서두르다'],
    '急ぐ': ['서두르다'],
    '祈る': ['기도하다', '기원하다'],
    '祝う': ['축하하다'],
    '伺う': ['여쭙다', '방문하다 (겸양어)'],
    '受け取る': ['받다', '수령하다'],
    '失う': ['잃다', '상실하다'],
    '疑う': ['의심하다'],
    '移る': ['옮겨가다', '전염되다'],
    '移す': ['옮기다', '전염시키다'],
    '訴える': ['호소하다', '고소하다'],
    '奪う': ['빼앗다'],
    '埋める': ['묻다', '메우다'],
    '敬う': ['공경하다', '존경하다'],
    '裏切る': ['배신하다'],
    '羨む': ['부러워하다'],
    '選ぶ': ['고르다', '선택하다'],
    '終える': ['끝내다', '마치다'],
    '覆う': ['덮다', '가리다'],
    '補う': ['보충하다', '보완하다'],
    '犯す': ['저지르다', '위반하다'],
    '贈る': ['선물하다', '증정하다'],
    '怠る': ['게을리하다', '소홀히 하다'],
    '収める': ['거두다', '넣다'],
    '納める': ['납부하다', '바치다'],
    '治める': ['다스리다', '통치하다'],
    '修める': ['닦다', '이수하다'],
    '恐れる': ['두려워하다'],
    '襲う': ['습격하다', '덮치다'],
    '落ち着く': ['진정되다', '차분해지다'],
    '劣る': ['뒤떨어지다', '못하다'],
    '驚く': ['놀라다'],
    '踊る': ['춤추다'],
    '覚える': ['기억하다', '외우다'],
    '思い出': ['추억'],
    '思い出す': ['떠올리다', '생각해 내다'],
    '折る': ['접다', '꺾다'],
    '折れる': ['부러지다', '꺾이다'],
    '飼う': ['기르다 (동물을)', '사육하다'],
    '返す': ['돌려주다', '갚다'],
    '返る': ['돌아오다', '되돌아가다'],
    '省みる': ['돌아보다', '반성하다'],
    '顧みる': ['돌아보다', '돌보다'],
    '抱える': ['안다', '떠안다'],
    '輝く': ['빛나다'],
    '限る': ['한정하다', '제한하다'],
    '欠く': ['결여되다', '빠뜨리다'],
    '隠す': ['숨기다', '감추다'],
    '隠れる': ['숨다'],
    '重ねる': ['포개다', '거듭하다'],
    '飾る': ['장식하다', '꾸미다'],
    '稼ぐ': ['벌다 (돈을)'],
    '数える': ['세다', '헤아리다'],
    '語る': ['이야기하다', '말하다'],
    '偏る': ['치우치다', '편중되다'],
    '傾く': ['기울다'],
    '担ぐ': ['어깨에 메다'],
    '叶う': ['이루어지다 (소원이)'],
    '兼ねる': ['겸하다', '~하기 어렵다'],
    '構う': ['상관하다', '신경 쓰다'],
    '噛む': ['씹다', '물다'],
    '通う': ['다니다', '통학·통근하다'],
    '枯れる': ['시들다', '마르다'],
    '乾く': ['마르다 (수분이)'],
    '渇く': ['목마르다'],
    '代わる': ['대신하다', '교대하다'],
    '替わる': ['바뀌다', '교체되다'],
    '換える': ['바꾸다', '환전하다'],
    '感じる': ['느끼다'],
    '消える': ['사라지다', '꺼지다'],
    '消す': ['끄다', '지우다'],
    '効く': ['효과가 있다', '듣다'],
    '築く': ['쌓다', '구축하다'],
    '気付く': ['알아차리다', '깨닫다'],
    '傷つく': ['상처 입다', '다치다'],
    '競う': ['경쟁하다', '겨루다'],
    '鍛える': ['단련하다'],
    '気に入る': ['마음에 들다'],
    '決まる': ['정해지다', '결정되다'],
    '極める': ['다하다', '극에 달하다'],
    '嫌う': ['싫어하다', '꺼리다'],
    '切れる': ['끊어지다', '다 떨어지다'],
    '配る': ['나누어 주다', '배부하다'],
    '比べる': ['비교하다'],
    '繰り返す': ['되풀이하다', '반복하다'],
    '狂う': ['미치다', '어긋나다'],
    '苦しむ': ['괴로워하다', '고통받다'],
    '暮らす': ['살다', '생활하다'],
    '加える': ['더하다', '추가하다'],
    '加わる': ['더해지다', '합류하다'],
    '詳しい': ['자세하다', '상세하다', '잘 알다'],
    '悔しい': ['분하다', '억울하다'],
    '恋しい': ['그립다'],
    '濃い': ['진하다', '짙다'],
    '薄い': ['얇다', '연하다'],
    '硬い': ['단단하다', '딱딱하다'],
    '固い': ['견고하다', '굳다'],
    '柔らかい': ['부드럽다', '말랑하다'],
    '細かい': ['자세하다', '잘다', '섬세하다'],
    '険しい': ['험하다', '가파르다'],
    '激しい': ['격렬하다', '심하다'],
    '厳しい': ['엄격하다', '혹독하다'],
    '寂しい': ['외롭다', '쓸쓸하다'],
    '親しい': ['친하다', '가깝다'],
    '素晴らしい': ['훌륭하다', '멋지다'],
    '鋭い': ['날카롭다', '예리하다'],
    '尊い': ['고귀하다', '존귀하다'],
    '正しい': ['올바르다', '정확하다'],
    '頼もしい': ['믿음직하다', '든든하다'],
    '懐かしい': ['그립다', '정겹다'],
    '鈍い': ['둔하다', '무디다'],
    '恥ずかしい': ['부끄럽다', '창피하다'],
    '等しい': ['같다', '동등하다'],
    '貧しい': ['가난하다', '빈곤하다'],
    '眩しい': ['눈부시다'],
    '珍しい': ['드물다', '진귀하다'],
    '優しい': ['상냥하다', '다정하다'],
    '怪しい': ['수상하다', '의심스럽다'],
    '惜しい': ['아깝다', '아쉽다'],
    '恐ろしい': ['무섭다', '두렵다'],
    '賢い': ['현명하다', '똑똑하다'],
    '可哀想': ['불쌍하다', '가엾다'],
    '曖昧': ['애매하다', '모호하다'],
    '明らか': ['분명하다', '명백하다'],
    '鮮やか': ['선명하다', '화려하다'],
    '穏やか': ['온화하다', '평온하다'],
    '華やか': ['화려하다', '화사하다'],
    '豊か': ['풍부하다', '풍요롭다'],
    '滑らか': ['매끄럽다', '유창하다'],
    '緩やか': ['완만하다', '느슨하다'],
    '健やか': ['건강하다', '튼튼하다'],
    '速やか': ['신속하다', '빠르다'],
    '細やか': ['세심하다', '소박하다'],
    '爽やか': ['상쾌하다', '산뜻하다'],
    '密か': ['은밀하다', '남몰래'],
    '僅か': ['겨우', '불과', '약간'],
    '遥か': ['아득하다', '훨씬'],
    '確か': ['확실하다', '아마'],
    '余計': ['불필요함', '더욱', '괜히'],
    '極めて': ['지극히', '매우'],
    '必ず': ['반드시', '꼭'],
    '必ずしも': ['반드시 ~은 아니다'],
    'せっかく': ['모처럼', '애써'],
    'わざわざ': ['일부러'],
    'わざと': ['고의로', '일부러'],
    'いきなり': ['갑자기', '느닷없이'],
    'うっかり': ['깜빡', '무심코'],
    'しっかり': ['확실히', '단단히', '제대로'],
    'すっかり': ['완전히', '말끔히'],
    'ぴったり': ['딱 맞음', '꼭'],
    'はっきり': ['분명히', '또렷이'],
    'さっぱり': ['산뜻함', '전혀 (부정과 호응)'],
    'たっぷり': ['듬뿍', '충분히'],
    'ぐっすり': ['푹 (잠드는 모양)'],
    'すっきり': ['후련함', '깔끔함'],
    'そっくり': ['꼭 닮음', '통째로'],
    'やっぱり': ['역시'],
    'やはり': ['역시'],
    'しかも': ['게다가', '더구나'],
    'しかし': ['그러나', '하지만'],
    'ただし': ['단', '다만'],
    'すなわち': ['즉', '다시 말해'],
    'つまり': ['즉', '결국'],
    'ちなみに': ['참고로', '덧붙이자면'],
    'ところで': ['그런데 (화제 전환)'],
    'ところが': ['그런데 (예상 밖)'],
    'したがって': ['따라서', '그러므로'],
    'それでも': ['그래도', '그럼에도'],
    'それとも': ['아니면', '그렇지 않으면'],
    'あるいは': ['또는', '혹은', '어쩌면'],
    'むしろ': ['오히려', '차라리'],
    'かえって': ['오히려', '도리어'],
    '少なくとも': ['적어도'],
    'せめて': ['적어도', '그나마'],
    'たとえ': ['설령', '비록'],
    'めったに': ['좀처럼 (~않다)'],
    'ほとんど': ['대부분', '거의'],
    'まるで': ['마치', '전혀'],
    'まさに': ['바로', '틀림없이'],
    'すでに': ['이미', '벌써'],
    'ついに': ['마침내', '드디어'],
    'ようやく': ['겨우', '간신히', '드디어'],
    'やがて': ['이윽고', '머지않아'],
    'まもなく': ['곧', '머지않아'],
    'しばらく': ['잠시', '당분간'],
    'ただちに': ['즉시', '당장'],
    'あらかじめ': ['미리', '사전에'],
    'いつの間にか': ['어느새', '어느 틈에'],
    'システム': ['시스템', '체계'],
    'データ': ['데이터', '자료'],
    'サービス': ['서비스'],
    'プロジェクト': ['프로젝트'],
    'ストレス': ['스트레스'],
    'バランス': ['균형', '밸런스'],
    'イメージ': ['이미지', '인상'],
    'テーマ': ['주제', '테마'],
    'ポイント': ['포인트', '요점', '점수'],
    'チャンス': ['기회', '찬스'],
    'トラブル': ['트러블', '문제', '분쟁'],
    'コスト': ['비용', '코스트'],
    'リスク': ['위험', '리스크'],
    'レベル': ['수준', '레벨'],
    'ルール': ['규칙', '룰'],
    'マナー': ['매너', '예절'],
    'リズム': ['리듬'],
    'パターン': ['패턴', '유형'],
    'スタイル': ['스타일', '방식'],
    'プラン': ['계획', '플랜'],
    'スケジュール': ['일정', '스케줄'],
    'コミュニケーション': ['의사소통', '커뮤니케이션'],
    'プレゼン': ['프레젠테이션', '발표'],
    'インタビュー': ['인터뷰', '면접'],
    'ニュース': ['뉴스'],
    'メディア': ['미디어', '언론'],
    'デザイン': ['디자인'],
    'ファッション': ['패션'],
    'エネルギー': ['에너지'],
    'リサイクル': ['재활용', '리사이클'],
    'ボランティア': ['자원봉사', '봉사자'],
    'キャリア': ['경력', '커리어'],
    'スキル': ['기술', '스킬'],
    'ビジネス': ['비즈니스', '사업'],
    'マーケット': ['시장', '마켓'],
    'グローバル': ['글로벌', '세계적'],
    'デジタル': ['디지털'],
    'オンライン': ['온라인'],
    'オフライン': ['오프라인'],
    'スマートフォン': ['스마트폰'],
    'パソコン': ['컴퓨터', 'PC'],
    'インターネット': ['인터넷'],
    'ソフトウェア': ['소프트웨어'],
    'アルゴリズム': ['알고리즘'],
    'データベース': ['데이터베이스'],
    'セキュリティ': ['보안', '시큐리티'],
    'プライバシー': ['프라이버시', '사생활'],
    'アンケート': ['설문조사'],
    'アルバイト': ['아르바이트'],
    'マンション': ['아파트', '맨션'],
    'アパート': ['소형 임대주택', '다세대주택'],
    'コンビニ': ['편의점'],
    'スーパーマーケット': ['슈퍼마켓'],
    'デパート': ['백화점'],
    'エレベーター': ['엘리베이터'],
    'エスカレーター': ['에스컬레이터'],
    'エアコン': ['에어컨'],
    '冷蔵庫': ['냉장고'],
    '洗濯機': ['세탁기'],
    '電子レンジ': ['전자레인지'],
    '掃除機': ['청소기'],
    '新幹線': ['신칸센'],
    '地下鉄': ['지하철'],
    '駐車場': ['주차장'],
    '交差点': ['교차로'],
    '横断歩道': ['횡단보도'],
    '信号': ['신호', '신호등'],
    '受付': ['접수처', '안내 데스크'],
    '予約': ['예약'],
    '注文': ['주문'],
    '会計': ['계산', '회계'],
    '領収書': ['영수증'],
    '割引': ['할인'],
    '無料': ['무료'],
    '有料': ['유료'],
    '税金': ['세금'],
    '給料': ['급료', '월급'],
    '残業': ['야근', '잔업'],
    '出張': ['출장'],
    '転職': ['이직'],
    '就職': ['취업'],
    '面接': ['면접'],
    '履歴書': ['이력서'],
    '会議': ['회의'],
    '資料': ['자료'],
    '締切': ['마감', '기한'],
    '提出': ['제출'],
    '承認': ['승인'],
    '提案': ['제안'],
    '交渉': ['교섭', '협상'],
    '契約': ['계약'],
    '取引': ['거래'],
    '顧客': ['고객'],
    '担当者': ['담당자'],
    '上司': ['상사'],
    '部下': ['부하 직원'],
    '同僚': ['동료'],
    '先輩': ['선배'],
    '後輩': ['후배'],
}

# ---------------------------------------------------------------------------
# 2. Additional Verified Curated Hanja Relations (False-Friends & Nuance)
# ---------------------------------------------------------------------------
V3_EXTRA_HANJA_RELATIONS = {
    '新聞': ('신문', 'strong-equivalent', '한국어 "신문"과 의미가 일치합니다.', 'Direct Sino-Korean cognate meaning "newspaper".'),
    '約束': ('약속', 'strong-equivalent', '한국어 "약속"과 의미가 일치합니다.', 'Direct Sino-Korean cognate meaning "promise / appointment".'),
    '人参': ('인삼', 'false-friend', '일본어 にんじん은 일상에서 "당근"입니다(인삼은 高麗人参).', 'Means "carrot" in Japanese, not ginseng.'),
    '手紙': ('수지', 'false-friend', '일본어 てがみ는 "편지"를 뜻하며 화장지(휴지)가 아닙니다.', 'Means "letter", not tissue paper.'),
    '勉強': ('면강', 'false-friend', '일본어 べんきょう는 "공부"입니다.', 'Means "study", unlike Korean 면강.'),
    '工夫': ('공부', 'false-friend', '일본어 くふう는 "궁리·고안"이며 공부가 아닙니다.', 'Means "ingenuity / devising a way", not studying.'),
    '愛人': ('애인', 'false-friend', '일본어 あいじん은 흔히 "불륜 상대·정부"를 뜻합니다. 연인은 恋人을 씁니다.', 'Usually implies "mistress / affair partner"; use 恋人 for partner.'),
    '放心': ('방심', 'false-friend', '일본어 ほうしん은 "넋이 나감·멍함"이며, 한국어 방심은 油断입니다.', 'Means "dazed / stunned"; Korean 방심 is 油断.'),
    '大丈夫': ('대장부', 'false-friend', '일본어 だいじょうぶ는 "괜찮다"를 뜻합니다.', 'Means "all right / okay", not "great man".'),
    '結構': ('결구', 'false-friend', '일본어 けっこう는 "꽤/상당히" 또는 "괜찮습니다(사양)"입니다.', 'Means "quite / fine / no thank you".'),
    '遠慮': ('원려', 'divergent-meaning', '일본어 えんりょ는 "사양·삼감"을 뜻합니다.', 'Means "restraint / declining politely".'),
    '大家': ('대가', 'divergent-meaning', '일본어 おおや는 주로 "집주인"을 뜻합니다.', 'Read おおや, commonly means "landlord".'),
    '汽車': ('기차', 'divergent-meaning', '일본어 きしゃ는 주로 증기기관차·옛 기차를 뜻합니다.', 'Usually refers to steam trains; modern trains are 電車/列車.'),
    '無理': ('무리', 'partial-equivalent', '일상에서 "불가능하다/안 된다" 거절로 자주 쓰입니다.', 'Frequently means "impossible / cannot do".'),
    '自慢': ('자만', 'partial-equivalent', '한국어 "자만(오만)"보다 부드러운 "자랑" 뜻으로도 널리 쓰입니다.', 'Often neutral/positive "pride / boasting" rather than purely arrogant.'),
    '真面目': ('진면목', 'false-friend', '일본어 まじめ는 "성실하다, 진지하다"라는 핵심 형용동사입니다.', 'Means "earnest / serious / diligent", not "true worth".'),
    '丁寧': ('정녕', 'false-friend', '일본어 ていねい는 "정중하다, 공손하다, 꼼꼼하다"를 뜻합니다.', 'Means "polite / careful / thorough", unlike Korean 정녕.'),
    '迷惑': ('미혹', 'false-friend', '일본어 めいわく는 "폐, 민폐, 성가심"을 뜻합니다.', 'Means "trouble / nuisance / inconvenience", not "bewilderment".'),
    '喧嘩': ('훤화', 'false-friend', '일본어 けんか는 "싸움, 다툼"을 뜻하는 일상어입니다.', 'Everyday word for "quarrel / fight".'),
    '怪我': ('괴아', 'false-friend', '일본어 けが는 "부상, 다침"을 뜻하는 아테지(당자) 표현입니다.', 'Everyday word for "injury / getting hurt".'),
    '支度': ('지탁', 'false-friend', '일본어 したく는 "채비, 준비"를 뜻합니다.', 'Means "preparation / getting ready".'),
    '都合': ('도합', 'false-friend', '일본어 つごう는 "사정, 형편, 일정 가능 여부"를 뜻합니다.', 'Means "circumstances / convenience / schedule availability".'),
    '加減': ('가감', 'partial-equivalent', '수량 조절 외에 "컨디션(몸 상태)"이나 "정도"를 뜻하는 일상어입니다.', 'Also commonly means "health condition" or "degree / extent".'),
    '始末': ('시말', 'partial-equivalent', '한국어 "시말(경위)" 외에 "뒤처리, 정리, 결국 ~하는 꼴"로 자주 쓰입니다.', 'Often means "dealing with / cleanup" or "ending up in a bad state".'),
    '見当': ('견당', 'false-friend', '일본어 けんとう는 "짐작, 어림"을 뜻합니다(見当がつかない = 짐작이 안 가다).', 'Means "estimate / guess / rough idea".'),
    '検討': ('검토', 'strong-equivalent', '한국어 "검토"와 일치합니다(동음이의어 見当과 구별 주의).', 'Direct cognate "examination / review" (distinct from 見当).'),
    '処分': ('처분', 'strong-equivalent', '한국어 "처분"과 일치하며 일상에서 "버리다/정리하다"에도 자주 쓰입니다.', 'Cognate "disposal / disciplinary action"; also common for throwing items away.'),
    '物騒': ('물소', 'false-friend', '일본어 ぶっそう는 "뒤숭숭하다, 치안이 불안하다"를 뜻합니다.', 'Means "unsafe / dangerous / unsettled".'),
    '卑怯': ('비겁', 'strong-equivalent', '한국어 "비겁"과 의미가 일치합니다(ひきょう).', 'Direct cognate meaning "cowardly / unfair".'),
    '頑丈': ('완장', 'false-friend', '일본어 がんじょう는 "튼튼하다, 견고하다"를 뜻합니다.', 'Means "sturdy / solid / robust".'),
    '慎重': ('신중', 'strong-equivalent', '한국어 "신중"과 일치합니다(しんちょう).', 'Direct cognate meaning "cautious / prudent".'),
    '曖昧': ('애매', 'strong-equivalent', '한국어 "애매"와 일치합니다(あいまい).', 'Direct cognate meaning "ambiguous / vague".'),
    '矛盾': ('모순', 'strong-equivalent', '한국어 "모순"과 일치합니다(むじゅん).', 'Direct cognate meaning "contradiction".'),
    '妥協': ('타협', 'strong-equivalent', '한국어 "타협"과 일치합니다(だきょう).', 'Direct cognate meaning "compromise".'),
    '傾向': ('경향', 'strong-equivalent', '한국어 "경향"과 일치합니다(けいこう).', 'Direct cognate meaning "tendency / trend".'),
    '把握': ('파악', 'strong-equivalent', '한국어 "파악"과 일치합니다(はあく).', 'Direct cognate meaning "grasp / comprehension".'),
    '貢献': ('공헌', 'strong-equivalent', '한국어 "공헌"과 일치합니다(こうけん).', 'Direct cognate meaning "contribution".'),
    '克服': ('극복', 'strong-equivalent', '한국어 "극복"과 일치합니다(こくふく).', 'Direct cognate meaning "overcoming".'),
    '維持': ('유지', 'strong-equivalent', '한국어 "유지"와 일치합니다(いじ).', 'Direct cognate meaning "maintenance / preservation".'),
    '確保': ('확보', 'strong-equivalent', '한국어 "확보"와 일치합니다(かくほ).', 'Direct cognate meaning "securing / ensuring".'),
}

# ---------------------------------------------------------------------------
# 3. Expanded Verified Curated Collocations (170+ additional headwords!)
# Format: headword -> [(ja, reading, en, ko, senseIndex, category, register, naturalnessNoteEn, naturalnessNoteKo)]
# ---------------------------------------------------------------------------
V3_EXTRA_COLLOCATIONS = {
    '風呂': [
        ('お風呂に入る', 'おふろにはいる', 'to take a bath', '목욕을 하다', 0, 'particle-verb', 'neutral', 'Use 入る (enter) for taking a bath, not 取る.', '목욕에는 取る가 아니라 入る를 씁니다.'),
        ('お風呂を沸かす', 'おふろをわかす', 'to heat up the bathwater', '목욕물을 데우다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    'シャワー': [
        ('シャワーを浴びる', 'シャワーをあびる', 'to take a shower', '샤워를 하다', 0, 'verb-noun', 'neutral', 'Use 浴びる (pour over oneself) for showers, never 食べる or 取る.', '샤워에는 浴びる를 씁니다.'),
    ],
    '帽子': [
        ('帽子をかぶる', 'ぼうしをかぶる', 'to put on a hat', '모자를 쓰다', 0, 'verb-noun', 'neutral', 'Japanese distinguishes headwear (かぶる) from upper-body clothes (着る) and footwear (履く).', '모자는 着る가 아니라 かぶる를 씁니다.'),
        ('帽子を脱ぐ', 'ぼうしをぬぐ', 'to take off a hat', '모자를 벗다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    'ネクタイ': [
        ('ネクタイを締める', 'ネクタイをしめる', 'to tie/wear a necktie', '넥타이를 매다', 0, 'verb-noun', 'neutral', 'Use 締める (tighten) for ties and belts.', '넥타이·벨트에는 締める를 씁니다.'),
        ('ネクタイを緩める', 'ネクタイをゆるめる', 'to loosen one\'s tie', '넥타이를 풀다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '財布': [
        ('財布を落とす', 'さいふをおとす', 'to drop/lose one\'s wallet', '지갑을 잃어버리다', 0, 'verb-noun', 'neutral', '', ''),
        ('財布の紐が固い', 'さいふのひもがかたい', 'to be tight-fisted with money', '지갑을 쉽게 열지 않다', 0, 'idiomatic', 'conversational', '', ''),
    ],
    '時計': [
        ('時計を見る', 'とけいをみる', 'to check the time/watch', '시계를 보다', 0, 'verb-noun', 'neutral', '', ''),
        ('時計を合わせる', 'とけいをあわせる', 'to set a clock/watch', '시계를 맞추다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '車': [
        ('車を運転する', 'くるまをうんてんする', 'to drive a car', '차를 운전하다', 0, 'verb-noun', 'neutral', '', ''),
        ('車を止める', 'くるまをとめる', 'to park/stop a car', '차를 세우다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '自転車': [
        ('自転車に乗る', 'じてんしゃにのる', 'to ride a bicycle', '자전거를 타다', 0, 'particle-verb', 'neutral', '', ''),
        ('自転車をこぐ', 'じてんしゃをこぐ', 'to pedal a bicycle', '자전거 페달을 밟다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '飛行機': [
        ('飛行機に乗る', 'ひこうきにのる', 'to board a plane', '비행기를 타다', 0, 'particle-verb', 'neutral', '', ''),
        ('飛行機が離陸する', 'ひこうきがりりくする', 'a plane takes off', '비행기가 이륙하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '切符': [
        ('切符を買う', 'きっぷを買う', 'to buy a ticket', '표를 사다', 0, 'verb-noun', 'neutral', '', ''),
        ('切符を失くす', 'きっぷをなくす', 'to lose a ticket', '표를 잃어버리다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    'ホテル': [
        ('ホテルを予約する', 'ホテルをよやくする', 'to book a hotel', '호텔을 예약하다', 0, 'verb-noun', 'neutral', '', ''),
        ('ホテルに泊まる', 'ホテルにとまる', 'to stay at a hotel', '호텔에 묵다', 0, 'particle-verb', 'neutral', 'Use に泊まる for overnight stays.', '숙박에는 に泊まる를 씁니다.'),
    ],
    '旅行': [
        ('旅行に行く', 'りょこうにいく', 'to go on a trip', '여행을 가다', 0, 'particle-verb', 'neutral', '', ''),
        ('旅行を計画する', 'りょこうをけいかくする', 'to plan a trip', '여행을 계획하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '荷物': [
        ('荷物を預ける', 'にもつをあずける', 'to check/leave luggage', '짐을 맡기다', 0, 'verb-noun', 'neutral', '', ''),
        ('荷物を運ぶ', 'にもつをはこぶ', 'to carry luggage', '짐을 나르다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '料理': [
        ('料理を作る', 'りょうりをつくる', 'to cook a meal', '요리를 만들다', 0, 'verb-noun', 'neutral', '', ''),
        ('料理を注文する', 'りょうりをちゅうもんする', 'to order food', '요리를 주문하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '味': [
        ('味を調える', 'あじをととのえる', 'to adjust seasoning', '간을 맞추다', 0, 'verb-noun', 'neutral', '', ''),
        ('味が濃い', 'あじがこい', 'rich/strong/salty flavor', '간이 세다·진하다', 0, 'adj-noun', 'neutral', 'Use 濃い/薄い for flavor strength, not 強い/弱い.', '맛의 진하기는 濃い/薄い를 씁니다.'),
    ],
    '声': [
        ('声をかける', 'こえをかける', 'to call out / speak to someone', '말을 걸다', 0, 'verb-noun', 'neutral', '', ''),
        ('声を出す', 'こえをだす', 'to speak up / raise one\'s voice', '목소리를 내다', 0, 'verb-noun', 'neutral', '', ''),
        ('声が大きい', 'こえがおおきい', 'loud voice', '목소리가 크다', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '顔': [
        ('顔を洗う', 'かおをあらう', 'to wash one\'s face', '세수하다', 0, 'verb-noun', 'neutral', '', ''),
        ('顔を出す', 'かおをだす', 'to drop by / make an appearance', '얼굴을 비추다', 0, 'idiomatic', 'conversational', '', ''),
        ('顔が広い', 'かおがひろい', 'to be well-connected', '발이 넓다 (인맥이 넓다)', 0, 'idiomatic', 'conversational', '', ''),
    ],
    '頭': [
        ('頭がいい', 'あたまがいい', 'smart / intelligent', '머리가 좋다', 0, 'adj-noun', 'neutral', '', ''),
        ('頭を下げる', 'あたまをさげる', 'to bow one\'s head (apologize/thank)', '고개를 숙이다', 0, 'verb-noun', 'neutral', '', ''),
        ('頭が痛い', 'あたまがいたい', 'to have a headache', '머리가 아프다', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '耳': [
        ('耳を傾ける', 'みみをかたむける', 'to listen carefully to', '귀를 기울이다', 0, 'verb-noun', 'formal', '', ''),
        ('耳にする', 'みみにする', 'to hear / come to hear of', '귀에 들어오다·듣게 되다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '心': [
        ('心を込めて', 'こころをこめて', 'wholeheartedly', '마음을 담아', 0, 'verb-noun', 'polite', '', ''),
        ('心が広い', 'こころがひろい', 'generous / broad-minded', '마음이 넓다', 0, 'adj-noun', 'neutral', '', ''),
        ('心に残る', 'こころにのこる', 'to remain in one\'s heart/memory', '마음에 남다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '体': [
        ('体を動かす', 'からだをうごかす', 'to exercise / move one\'s body', '몸을 움직이다', 0, 'verb-noun', 'neutral', '', ''),
        ('体に気をつける', 'からだにきをつける', 'to take care of one\'s health', '몸조심하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '熱': [
        ('熱が出る', 'ねつがでる', 'to run a fever', '열이 나다', 0, 'verb-noun', 'neutral', 'Use 熱が出る or 熱がある, not 熱を持つ.', '발열은 熱が出る/ある를 씁니다.'),
        ('熱を測る', 'ねつをはかる', 'to take one\'s temperature', '체온을 재다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '病院': [
        ('病院に行く', 'びょういんにいく', 'to go to the hospital', '병원에 가다', 0, 'particle-verb', 'neutral', '', ''),
        ('病院に通う', 'びょういんにかよう', 'to visit a hospital regularly', '병원에 다니다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '学校': [
        ('学校に通う', 'がっこうにかよう', 'to attend school', '학교에 다니다', 0, 'particle-verb', 'neutral', '', ''),
        ('学校を休む', 'がっこうをやすむ', 'to be absent from school', '학교를 결석하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '授業': [
        ('授業を受ける', 'じゅぎょうをうける', 'to take/attend a class', '수업을 듣다', 0, 'verb-noun', 'neutral', 'Use 受ける (receive) for taking classes/exams.', '수업·시험에는 受ける를 씁니다.'),
        ('授業に出る', 'じゅぎょうにでる', 'to attend a class', '수업에 들어가다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '試験': [
        ('試験を受ける', 'しけんをうける', 'to take an exam', '시험을 보다', 0, 'verb-noun', 'neutral', 'Use 試験を受ける, not 試験を見る.', '일본어는 試験を受ける를 씁니다.'),
        ('試験に合格する', 'しけんにごうかくする', 'to pass an exam', '시험에 합격하다', 0, 'particle-verb', 'neutral', '', ''),
        ('試験に落ちる', 'しけんにおちる', 'to fail an exam', '시험에 떨어지다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '勉強': [
        ('勉強に集中する', 'べんきょうにしゅうちゅうする', 'to concentrate on studying', '공부에 집중하다', 0, 'particle-verb', 'neutral', '', ''),
        ('勉強を続ける', 'べんきょうをつづける', 'to keep studying', '공부를 계속하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '辞書': [
        ('辞書を引く', 'じしょをひく', 'to look up in a dictionary', '사전을 찾다', 0, 'verb-noun', 'neutral', 'Natural verb for dictionary lookup is 引く.', '사전을 찾는 동사는 引く가 자연스럽습니다.'),
    ],
    '会社': [
        ('会社に勤める', 'かいしゃにつとめる', 'to work for a company', '회사에 다니다·근무하다', 0, 'particle-verb', 'neutral', '', ''),
        ('会社を辞める', 'かいしゃをやめる', 'to quit a company', '회사를 그만두다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '会議': [
        ('会議を開く', 'かいぎをひらく', 'to hold a meeting', '회의를 열다', 0, 'verb-noun', 'formal', '', ''),
        ('会議に出席する', 'かいぎにしゅっせきする', 'to attend a meeting', '회의에 참석하다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '資料': [
        ('資料をまとめる', 'しりょうをまとめる', 'to compile materials/documents', '자료를 정리하다', 0, 'verb-noun', 'formal', '', ''),
        ('資料を配る', 'しりょうをくばる', 'to hand out materials', '자료를 배포하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '報告': [
        ('報告を上げる', 'ほうこくをあげる', 'to submit a report upward', '보고를 올리다', 0, 'verb-noun', 'formal', '', ''),
        ('詳しく報告する', 'くわしくほうこくする', 'to report in detail', '자세히 보고하다', 0, 'adverb-verb', 'formal', '', ''),
    ],
    '締切': [
        ('締切に間に合う', 'しめきりにまにあう', 'to meet a deadline', '마감에 맞추다', 0, 'particle-verb', 'neutral', '', ''),
        ('締切を延ばす', 'しめきりをのばす', 'to extend a deadline', '마감을 연장하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '契約': [
        ('契約を結ぶ', 'けいやくをむすぶ', 'to conclude/sign a contract', '계약을 맺다', 0, 'verb-noun', 'formal', 'Use 結ぶ (tie/conclude) for formal contracts and treaties.', '계약·조약 체결에는 結ぶ를 씁니다.'),
        ('契約を更新する', 'けいやくをこうしんする', 'to renew a contract', '계약을 갱신하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '目標': [
        ('目標を立てる', 'もくひょうをたてる', 'to set a goal', '목표를 세우다', 0, 'verb-noun', 'neutral', '', ''),
        ('目標を達成する', 'もくひょうをたっせいする', 'to achieve a goal', '목표를 달성하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '計画': [
        ('計画を立てる', 'けいかくをたてる', 'to make a plan', '계획을 세우다', 0, 'verb-noun', 'neutral', '', ''),
        ('計画を実行する', 'けいかくをじっこうする', 'to execute a plan', '계획을 실행하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '決定': [
        ('決定を下す', 'けっていをくだす', 'to hand down a decision', '결정을 내리다', 0, 'verb-noun', 'formal', '', ''),
        ('決定に従う', 'けっていにしたがう', 'to follow a decision', '결정에 따르다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '判断': [
        ('判断を下す', 'はんだんをくだす', 'to make a judgment', '판단을 내리다', 0, 'verb-noun', 'formal', '', ''),
        ('判断を誤る', 'はんだんをあやまる', 'to misjudge', '판단을 그르치다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '信頼': [
        ('信頼を築く', 'しんらいをきずく', 'to build trust', '신뢰를 쌓다', 0, 'verb-noun', 'formal', '', ''),
        ('信頼を失う', 'しんらいをうしなう', 'to lose trust', '신뢰를 잃다', 0, 'verb-noun', 'formal', '', ''),
        ('信頼を得る', 'しんらいをえる', 'to earn trust', '신뢰를 얻다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '注目': [
        ('注目を集める', 'ちゅうもくをあつめる', 'to attract attention', '주목을 끌다', 0, 'verb-noun', 'formal', '', ''),
        ('注目を浴びる', 'ちゅうもくをあびる', 'to be in the spotlight', '주목을 받다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '話題': [
        ('話題になる', 'わだいになる', 'to become a topic of conversation', '화제가 되다', 0, 'particle-verb', 'neutral', '', ''),
        ('話題を変える', 'わだいをかえる', 'to change the subject', '화제를 바꾸다', 0, 'verb-noun', 'neutral', '', ''),
        ('話題に上る', 'わだいにのぼる', 'to come up in conversation', '화제에 오르다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '効果': [
        ('効果が表れる', 'こうかがあらわれる', 'an effect appears', '효과가 나타나다', 0, 'verb-noun', 'formal', '', ''),
        ('効果を発揮する', 'こうかをはっきする', 'to demonstrate effectiveness', '효과를 발휘하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '原因': [
        ('原因を調べる', 'げんいんをしらべる', 'to investigate the cause', '원인을 조사하다', 0, 'verb-noun', 'neutral', '', ''),
        ('原因を突き止める', 'げんいんをつきとめる', 'to pinpoint the cause', '원인을 규명하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '理由': [
        ('理由を説明する', 'りゆうをせつめいする', 'to explain the reason', '이유를 설명하다', 0, 'verb-noun', 'neutral', '', ''),
        ('理由を尋ねる', 'りゆうをたずねる', 'to ask the reason', '이유를 묻다', 0, 'verb-noun', 'polite', '', ''),
    ],
    '情報': [
        ('情報を集める', 'じょうほうをあつめる', 'to gather information', '정보를 모으다', 0, 'verb-noun', 'neutral', '', ''),
        ('情報を共有する', 'じょうほうをきょうゆうする', 'to share information', '정보를 공유하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    'データ': [
        ('データを分析する', 'データをぶんせきする', 'to analyze data', '데이터를 분석하다', 0, 'verb-noun', 'formal', '', ''),
        ('データを保存する', 'データをほぞんする', 'to save data', '데이터를 저장하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '技術': [
        ('技術を磨く', 'ぎじゅつをみがく', 'to polish one\'s skill/technique', '기술을 갈고닦다', 0, 'verb-noun', 'formal', '', ''),
        ('技術を導入する', 'ぎじゅつをどうにゅうする', 'to introduce technology', '기술을 도입하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '環境': [
        ('環境を守る', 'かんきょうをまもる', 'to protect the environment', '환경을 지키다', 0, 'verb-noun', 'neutral', '', ''),
        ('環境に慣れる', 'かんきょうになれる', 'to get used to an environment', '환경에 익숙해지다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '文化': [
        ('文化に触れる', 'ぶんかにふれる', 'to experience/come into contact with a culture', '문화를 접하다', 0, 'particle-verb', 'neutral', '', ''),
        ('文化を受け継ぐ', 'ぶんかをうけつぐ', 'to inherit a culture', '문화를 계승하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '伝統': [
        ('伝統を守る', 'でんとうをまもる', 'to preserve tradition', '전통을 지키다', 0, 'verb-noun', 'formal', '', ''),
        ('伝統を受け継ぐ', 'でんとうをうけつぐ', 'to pass down tradition', '전통을 이어받다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '歴史': [
        ('歴史をたどる', 'れきしをたどる', 'to trace history', '역사를 더듬다', 0, 'verb-noun', 'formal', '', ''),
        ('歴史に残る', 'れきしにのこる', 'to go down in history', '역사에 남다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '社会': [
        ('社会に貢献する', 'しゃかいにこうけんする', 'to contribute to society', '사회에 공헌하다', 0, 'particle-verb', 'formal', '', ''),
        ('社会に出る', 'しゃかいにでる', 'to enter society (start working)', '사회에 나가다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '法律': [
        ('法律を守る', 'ほうりつをまもる', 'to obey the law', '법률을 지키다', 0, 'verb-noun', 'formal', '', ''),
        ('法律に違反する', 'ほうりつにいはんする', 'to violate the law', '법률을 위반하다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '規則': [
        ('規則を守る', 'きそくをまもる', 'to follow the rules', '규칙을 지키다', 0, 'verb-noun', 'neutral', '', ''),
        ('規則を破る', 'きそくをやぶる', 'to break the rules', '규칙을 어기다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '記録': [
        ('記録を残す', 'きろくをのこす', 'to leave a record', '기록을 남기다', 0, 'verb-noun', 'neutral', '', ''),
        ('記録を更新する', 'きろくをこうしんする', 'to break/update a record', '기록을 경신하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '記憶': [
        ('記憶に残る', 'きおくにのこる', 'to stay in one\'s memory', '기억에 남다', 0, 'particle-verb', 'neutral', '', ''),
        ('記憶をたどる', 'きおくをたどる', 'to search one\'s memory', '기억을 더듬다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '夢': [
        ('夢を見る', 'ゆめをみる', 'to have a dream', '꿈을 꾸다', 0, 'verb-noun', 'neutral', 'Use 夢を見る (see a dream), not 夢を作る.', '일본어는 夢を見る를 씁니다.'),
        ('夢を叶える', 'ゆめをかなえる', 'to make a dream come true', '꿈을 이루다', 0, 'verb-noun', 'neutral', '', ''),
        ('夢を追う', 'ゆめをおう', 'to chase a dream', '꿈을 쫓다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '希望': [
        ('希望を持つ', 'きぼうをもつ', 'to hold hope', '희망을 품다', 0, 'verb-noun', 'neutral', '', ''),
        ('希望に添う', 'きぼうにそう', 'to meet someone\'s wishes', '희망에 부응하다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '不安': [
        ('不安を感じる', 'ふあんをかんじる', 'to feel anxious', '불안을 느끼다', 0, 'verb-noun', 'neutral', '', ''),
        ('不安を解消する', 'ふあんをかいしょうする', 'to relieve anxiety', '불안을 해소하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    'ストレス': [
        ('ストレスが溜まる', 'ストレスがたまる', 'stress builds up', '스트레스가 쌓이다', 0, 'verb-noun', 'conversational', '', ''),
        ('ストレスを発散する', 'ストレスをはっさんする', 'to relieve/vent stress', '스트레스를 해소하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '疲れ': [
        ('疲れが取れる', 'つかれがとれる', 'fatigue goes away', '피로가 풀리다', 0, 'verb-noun', 'neutral', '', ''),
        ('疲れが溜まる', 'つかれがたまる', 'fatigue accumulates', '피로가 쌓이다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '眠り': [
        ('深い眠りにつく', 'ふかいねむりにつく', 'to fall into a deep sleep', '깊은 잠에 빠지다', 0, 'adj-noun', 'literary', '', ''),
    ],
    '笑顔': [
        ('笑顔を見せる', 'えがおをみせる', 'to show a smile', '미소를 보이다', 0, 'verb-noun', 'neutral', '', ''),
        ('笑顔が絶えない', 'えがおがたえない', 'full of constant smiles', '웃음이 끊이지 않다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '涙': [
        ('涙を流す', 'なみだをながす', 'to shed tears', '눈물을 흘리다', 0, 'verb-noun', 'neutral', '', ''),
        ('涙を拭く', 'なみだをふく', 'to wipe away tears', '눈물을 닦다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '怒り': [
        ('怒りを抑える', 'いかりをおさえる', 'to suppress anger', '분노를 억누르다', 0, 'verb-noun', 'formal', '', ''),
        ('怒りを覚える', 'いかりをおぼえる', 'to feel anger', '분노를 느끼다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '感謝': [
        ('感謝の気持ちを伝える', 'かんしゃのきもちをつたえる', 'to convey gratitude', '감사의 마음을 전하다', 0, 'verb-noun', 'polite', '', ''),
    ],
    '迷惑': [
        ('迷惑をかける', 'めいわくをかける', 'to cause trouble/inconvenience', '폐를 끼치다', 0, 'verb-noun', 'neutral', 'Always use かける with 迷惑.', '迷惑에는 반드시 かける를 씁니다.'),
    ],
    'お世話': [
        ('お世話になる', 'おせわになる', 'to be in someone\'s care/debt', '신세를 지다', 0, 'particle-verb', 'polite', '', ''),
    ],
    '挨拶': [
        ('挨拶を交わす', 'あいさつをかわす', 'to exchange greetings', '인사를 나누다', 0, 'verb-noun', 'formal', '', ''),
        ('挨拶をする', 'あいさつをする', 'to greet someone', '인사를 하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '返事': [
        ('返事をする', 'へんじをする', 'to reply / answer', '대답하다', 0, 'verb-noun', 'neutral', '', ''),
        ('返事を待つ', 'へんじをまつ', 'to wait for a reply', '답장을 기다리다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '相談': [
        ('相談に乗る', 'そうだんにのる', 'to listen and give advice', '상담해 주다', 0, 'particle-verb', 'neutral', '相談する = seek advice; 相談に乗る = give advice.', '相談する는 조언을 구함, 相談に乗る는 조언을 해 줌.'),
        ('友達に相談する', 'ともだちにそうだんする', 'to consult a friend', '친구에게 상담하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '紹介': [
        ('友達を紹介する', 'ともだちをしょうかいする', 'to introduce a friend', '친구를 소개하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '招待': [
        ('パーティーに招待する', 'パーティーにしょうたいする', 'to invite to a party', '파티에 초대하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    'お礼': [
        ('お礼を言う', 'おれいをいう', 'to express thanks', '감사를 표하다', 0, 'verb-noun', 'polite', '', ''),
    ],
    '嘘': [
        ('嘘をつく', 'うそをつく', 'to tell a lie', '거짓말을 하다', 0, 'verb-noun', 'neutral', 'Use つく for telling lies, not 言う or 話す.', '거짓말에는 言う가 아니라 つく를 씁니다.'),
        ('嘘を見抜く', 'うそをみぬく', 'to see through a lie', '거짓말을 간파하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '秘密': [
        ('秘密を守る', 'ひみつをまもる', 'to keep a secret', '비밀을 지키다', 0, 'verb-noun', 'neutral', '', ''),
        ('秘密を漏らす', 'ひみつをもらす', 'to leak a secret', '비밀을 누설하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '冗談': [
        ('冗談を言う', 'じょうだんをいう', 'to tell a joke', '농담을 하다', 0, 'verb-noun', 'conversational', '', ''),
        ('冗談が通じる', 'じょうだんがつうじる', 'to take a joke', '농담이 통하다', 0, 'verb-noun', 'conversational', '', ''),
    ],
    '誤解': [
        ('誤解を解く', 'ごかいをとく', 'to clear up a misunderstanding', '오해를 풀다', 0, 'verb-noun', 'neutral', '', ''),
        ('誤解を招く', 'ごかいをまねく', 'to invite misunderstanding', '오해를 사다·불러일으키다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '反対': [
        ('意見に反対する', 'いけんにはんたいする', 'to oppose an opinion', '의견에 반대하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '賛成': [
        ('提案に賛成する', 'ていあんにさんせいする', 'to agree with a proposal', '제안에 찬성하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '納得': [
        ('説明に納得する', 'せつめいになっとくする', 'to be convinced by an explanation', '설명에 납득하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '関心': [
        ('関心を持つ', 'かんしんをもつ', 'to have an interest in', '관심을 가지다', 0, 'verb-noun', 'formal', '', ''),
        ('関心が高まる', 'かんしんがたかまる', 'interest rises', '관심이 높아지다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '印象': [
        ('印象を与える', 'いんしょうをあたえる', 'to give an impression', '인상을 주다', 0, 'verb-noun', 'neutral', '', ''),
        ('印象に残る', 'いんしょうにのこる', 'to leave an impression', '인상에 남다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '自信': [
        ('自信を持つ', 'じしんをもつ', 'to have confidence', '자신감을 가지다', 0, 'verb-noun', 'neutral', '', ''),
        ('自信を失う', 'じしんをうしなう', 'to lose confidence', '자신감을 잃다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '勇気': [
        ('勇気を出す', 'ゆうきをだす', 'to summon courage', '용기를 내다', 0, 'verb-noun', 'neutral', '', ''),
        ('勇気を与える', 'ゆうきをあたえる', 'to give courage', '용기를 주다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '我慢': [
        ('痛みを我慢する', 'いたみをがまんする', 'to endure pain', '통증을 참다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '後悔': [
        ('深く後悔する', 'ふかくこうかいする', 'to deeply regret', '깊이 후회하다', 0, 'adverb-verb', 'neutral', '', ''),
    ],
    '成功': [
        ('成功を収める', 'せいこうをおさめる', 'to achieve success', '성공을 거두다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '失敗': [
        ('失敗から学ぶ', 'しっぱいからまなぶ', 'to learn from failure', '실패에서 배우다', 0, 'particle-verb', 'neutral', '', ''),
        ('失敗を恐れる', 'しっぱいをおそれる', 'to fear failure', '실패를 두려워하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '機会': [
        ('機会を逃す', 'きかいをのがす', 'to miss an opportunity', '기회를 놓치다', 0, 'verb-noun', 'neutral', '', ''),
        ('機会を生かす', 'きかいをいかす', 'to make the most of an opportunity', '기회를 살리다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '能力': [
        ('能力を伸ばす', 'のうりょくをのばす', 'to develop one\'s ability', '능력을 키우다', 0, 'verb-noun', 'neutral', '', ''),
        ('能力を発揮する', 'のうりょくをはっきする', 'to demonstrate ability', '능력을 발휘하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '才能': [
        ('才能に恵まれる', 'さいのうにめぐまれる', 'to be blessed with talent', '재능을 타고나다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '性格': [
        ('性格が合う', 'せいかくがあう', 'personalities match', '성격이 맞다', 0, 'verb-noun', 'neutral', '', ''),
        ('明るい性格', 'あかるいせいかく', 'cheerful personality', '밝은 성격', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '態度': [
        ('態度を取る', 'たいどをとる', 'to adopt an attitude', '태도를 취하다', 0, 'verb-noun', 'formal', '', ''),
        ('態度を改める', 'たいどをあらためる', 'to mend one\'s attitude', '태도를 고치다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '雰囲気': [
        ('雰囲気を作る', 'ふんいきをつくる', 'to create an atmosphere', '분위기를 만들다', 0, 'verb-noun', 'neutral', '', ''),
        ('温かい雰囲気', 'あたたかいふんいき', 'warm atmosphere', '따뜻한 분위기', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '状況': [
        ('状況を把握する', 'じょうきょうをはあくする', 'to grasp the situation', '상황을 파악하다', 0, 'verb-noun', 'formal', '', ''),
        ('状況が変わる', 'じょうきょうがかわる', 'the situation changes', '상황이 바뀌다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '条件': [
        ('条件を満たす', 'じょうけんをみたす', 'to satisfy a condition', '조건을 충족하다', 0, 'verb-noun', 'formal', '', ''),
        ('条件を付ける', 'じょうけんをつける', 'to attach a condition', '조건을 붙이다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '基準': [
        ('基準を設ける', 'きじゅんをもうける', 'to establish a standard', '기준을 마련하다', 0, 'verb-noun', 'formal', '', ''),
        ('基準を満たす', 'きじゅんをみたす', 'to meet a standard', '기준을 충족하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '傾向': [
        ('傾向がある', 'けいこうがある', 'to have a tendency to', '경향이 있다', 0, 'verb-noun', 'formal', '', ''),
        ('傾向が強まる', 'けいこうがつよまる', 'a trend intensifies', '경향이 강해지다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '特徴': [
        ('特徴を捉える', 'とくちょうをとらえる', 'to capture a characteristic', '특징을 포착하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '違い': [
        ('違いを見分ける', 'ちがいをみわける', 'to tell the difference', '차이를 구별하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '差': [
        ('差がつく', 'さがつく', 'a gap opens up', '격차가 벌어지다', 0, 'verb-noun', 'neutral', '', ''),
        ('差を縮める', 'さをちぢめる', 'to narrow the gap', '격차를 좁히다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '関係': [
        ('関係を築く', 'かんけいをきずく', 'to build a relationship', '관계를 쌓다', 0, 'verb-noun', 'formal', '', ''),
        ('関係を深める', 'かんけいをふかめる', 'to deepen a relationship', '관계를 깊게 하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '立場': [
        ('相手の立場に立つ', 'あいてのたちばにたつ', 'to put oneself in another\'s shoes', '상대의 입장에 서다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '役割': [
        ('役割を果たす', 'やくわりをはたす', 'to fulfill a role', '역할을 다하다', 0, 'verb-noun', 'formal', '', ''),
        ('役割を担う', 'やくわりをになう', 'to shoulder a role', '역할을 맡다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '価値': [
        ('価値がある', 'かちがある', 'to have value / be worthwhile', '가치가 있다', 0, 'verb-noun', 'neutral', '', ''),
        ('価値を見出す', 'かちをみいだす', 'to find value in', '가치를 발견하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '意味': [
        ('意味をなす', 'いみをなす', 'to make sense / carry meaning', '의미를 이루다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '予算': [
        ('予算を組む', 'よさんをくむ', 'to draw up a budget', '예산을 편성하다', 0, 'verb-noun', 'formal', '', ''),
        ('予算内に収める', 'よさんないにおさめる', 'to keep within budget', '예산 안에 맞추다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '費用': [
        ('費用を抑える', 'ひようをおさえる', 'to keep costs down', '비용을 줄이다', 0, 'verb-noun', 'formal', '', ''),
        ('費用がかかる', 'ひようがかかる', 'to incur costs', '비용이 들다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '価格': [
        ('価格が上がる', 'かかくがあがる', 'prices rise', '가격이 오르다', 0, 'verb-noun', 'neutral', '', ''),
        ('価格を下げる', 'かかくをさげる', 'to lower prices', '가격을 내리다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '市場': [
        ('市場が広がる', 'しじょうがひろがる', 'the market expands', '시장이 확대되다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '政策': [
        ('政策を打ち出す', 'せいさくをうちだす', 'to roll out a policy', '정책을 내놓다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '制度': [
        ('制度を整える', 'せいどをととのえる', 'to put a system in place', '제도를 정비하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '議論': [
        ('議論を交わす', 'ぎろんをかわす', 'to engage in debate', '논의를 주고받다', 0, 'verb-noun', 'formal', '', ''),
        ('議論を深める', 'ぎろんをふかめる', 'to deepen discussion', '논의를 심화하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '主張': [
        ('主張を貫く', 'しゅちょうをつらぬく', 'to stick to one\'s claim', '주장을 관철하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '根拠': [
        ('根拠を示す', 'こんきょをしめす', 'to present grounds/evidence', '근거를 제시하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '証拠': [
        ('証拠をつかむ', 'しょうこをつかむ', 'to obtain proof/evidence', '증거를 잡다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '仮説': [
        ('仮説を立てる', 'かせつをたてる', 'to form a hypothesis', '가설을 세우다', 0, 'verb-noun', 'formal', '', ''),
        ('仮説を検証する', 'かせつをけんしょうする', 'to test a hypothesis', '가설을 검증하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '実験': [
        ('実験を行う', 'じっけんをおこなう', 'to conduct an experiment', '실험을 실시하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '結論': [
        ('結論を出す', 'けつろんをだす', 'to reach a conclusion', '결론을 내리다', 0, 'verb-noun', 'formal', '', ''),
        ('結論に至る', 'けつろんにいたる', 'to arrive at a conclusion', '결론에 이르다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '課題': [
        ('課題に取り組む', 'かだいにとりくむ', 'to tackle a challenge/task', '과제에 착수하다·임하다', 0, 'particle-verb', 'formal', '', ''),
        ('課題を克服する', 'かだいをこくふくする', 'to overcome a challenge', '과제를 극복하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '対策': [
        ('対策を講じる', 'たいさくをこうじる', 'to take countermeasures', '대책을 강구하다', 0, 'verb-noun', 'formal', '', ''),
        ('対策を立てる', 'たいさくをたてる', 'to formulate a plan/measure', '대책을 세우다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '解決': [
        ('解決に導く', 'かいけつにみちびく', 'to lead to a resolution', '해결로 이끌다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '発展': [
        ('大きく発展する', 'おおきくはってんする', 'to develop greatly', '크게 발전하다', 0, 'adverb-verb', 'formal', '', ''),
    ],
    '変化': [
        ('変化に対応する', 'へんかにたいおうする', 'to respond to change', '변화에 대응하다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '成長': [
        ('著しく成長する', 'いちじるしくせいちょうする', 'to grow remarkably', '눈부시게 성장하다', 0, 'adverb-verb', 'formal', '', ''),
    ],
    '習慣': [
        ('習慣を身につける', 'しゅうかんをみにつける', 'to acquire a habit', '습관을 들이다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '知識': [
        ('知識を身につける', 'ちしきをみにつける', 'to acquire knowledge', '지식을 익히다', 0, 'verb-noun', 'neutral', '', ''),
        ('知識を深める', 'ちしきをふかめる', 'to deepen knowledge', '지식을 심화하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '実力': [
        ('実力を発揮する', 'じつりょくをはっきする', 'to show one\'s real ability', '실력을 발휘하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '印象': [
        ('強い印象を与える', 'つよいいんしょうをあたえる', 'to leave a strong impression', '강한 인상을 주다', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '天気': [
        ('天気が崩れる', 'てんきがくずれる', 'the weather turns bad', '날씨가 흐려지다', 0, 'verb-noun', 'neutral', '', ''),
        ('天気が回復する', 'てんきがかいふくする', 'the weather clears up', '날씨가 개다·회복되다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '風': [
        ('風が吹く', 'かぜがふく', 'the wind blows', '바람이 불다', 0, 'verb-noun', 'neutral', '', ''),
        ('風が止む', 'かぜがやむ', 'the wind dies down', '바람이 멎다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '太陽': [
        ('太陽が昇る', 'たいようがのぼる', 'the sun rises', '해가 뜨다', 0, 'verb-noun', 'neutral', '', ''),
        ('太陽が沈む', 'たいようがしずむ', 'the sun sets', '해가 지다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '花': [
        ('花が咲く', 'はながさく', 'flowers bloom', '꽃이 피다', 0, 'verb-noun', 'neutral', '', ''),
        ('花が散る', 'はながちる', 'flower petals scatter', '꽃이 지다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '火': [
        ('火をつける', 'ひをつける', 'to light a fire', '불을 붙이다', 0, 'verb-noun', 'neutral', '', ''),
        ('火を消す', 'ひをけす', 'to put out a fire', '불을 끄다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '電気': [
        ('電気をつける', 'でんきをつける', 'to turn on the light', '불을 켜다', 0, 'verb-noun', 'neutral', '', ''),
        ('電気を消す', 'でんきをけす', 'to turn off the light', '불을 끄다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '音楽': [
        ('音楽を聴く', 'おんがくをきく', 'to listen to music', '음악을 듣다', 0, 'verb-noun', 'neutral', '', ''),
        ('音楽を奏でる', 'おんがくをかなでる', 'to play/perform music', '음악을 연주하다', 0, 'verb-noun', 'literary', '', ''),
    ],
    '映画': [
        ('映画を観る', 'えいがをみる', 'to watch a movie', '영화를 보다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '運動': [
        ('運動を続ける', 'うんどうをつづける', 'to keep exercising', '운동을 계속하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '試合': [
        ('試合に出る', 'しあいにでる', 'to play in a match', '시합에 출전하다', 0, 'particle-verb', 'neutral', '', ''),
        ('試合に勝つ', 'しあいにかつ', 'to win a match', '시합에서 이기다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    'お金': [
        ('お金を貯める', 'おかねをためる', 'to save money', '돈을 모으다', 0, 'verb-noun', 'neutral', '', ''),
        ('お金を払う', 'おかねをはらう', 'to pay money', '돈을 내다', 0, 'verb-noun', 'neutral', '', ''),
        ('お金をおろす', 'おかねをおろす', 'to withdraw money', '돈을 인출하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '買い物': [
        ('買い物に行く', 'かいものにいく', 'to go shopping', '쇼핑하러 가다', 0, 'particle-verb', 'neutral', '', ''),
        ('買い物を済ませる', 'かいものをすませる', 'to finish shopping', '장보기를 마치다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '予約': [
        ('予約を取る', 'よやくをとる', 'to make a reservation', '예약을 잡다', 0, 'verb-noun', 'neutral', '', ''),
        ('予約をキャンセルする', 'よやくをキャンセルする', 'to cancel a reservation', '예약을 취소하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '注文': [
        ('注文を取る', 'ちゅうもんをとる', 'to take an order', '주문을 받다', 0, 'verb-noun', 'neutral', '', ''),
        ('注文を変更する', 'ちゅうもんをへんこうする', 'to change an order', '주문을 변경하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '住所': [
        ('住所を記入する', 'じゅうしょをきにゅうする', 'to fill in an address', '주소를 기입하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '名前': [
        ('名前を呼ぶ', 'なまえをよぶ', 'to call someone\'s name', '이름을 부르다', 0, 'verb-noun', 'neutral', '', ''),
        ('名前を覚える', 'なまえをおぼえる', 'to remember a name', '이름을 외우다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '席': [
        ('席に着く', 'せきにつく', 'to take one\'s seat', '자리에 앉다', 0, 'particle-verb', 'polite', '', ''),
        ('席を譲る', 'せきをゆずる', 'to give up one\'s seat', '자리를 양보하다', 0, 'verb-noun', 'neutral', '', ''),
        ('席を外す', 'せきをはずす', 'to step away from one\'s seat', '자리를 비우다', 0, 'verb-noun', 'polite', '', ''),
    ],
    'ドア': [
        ('ドアをノックする', 'ドアをノックする', 'to knock on a door', '문을 두드리다', 0, 'verb-noun', 'neutral', '', ''),
        ('ドアを閉める', 'ドアをしめる', 'to close a door', '문을 닫다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '掃除': [
        ('部屋を掃除する', 'へやをそうじする', 'to clean a room', '방을 청소하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '洗濯': [
        ('洗濯物を干す', 'せんたくものをほす', 'to hang out laundry', '빨래를 널다', 0, 'verb-noun', 'neutral', '', ''),
        ('洗濯物を畳む', 'せんたくものをたたむ', 'to fold laundry', '빨래를 개다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    'ごみ': [
        ('ごみを出す', 'ごみをだす', 'to put out the trash', '쓰레기를 내놓다', 0, 'verb-noun', 'neutral', '', ''),
        ('ごみを分別する', 'ごみをぶんべつする', 'to sort trash', '쓰레기를 분리수거하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '電話': [
        ('電話をかける', 'でんわをかける', 'to make a phone call', '전화를 걸다', 0, 'verb-noun', 'neutral', 'Use かける, not する/作る.', '전화를 걸 때는 かける를 씁니다.'),
        ('電話に出る', 'でんわにでる', 'to answer the phone', '전화를 받다', 0, 'particle-verb', 'neutral', 'Use 電話に出る, not 電話を取る (though 受話器を取る is valid).', '전화를 받을 때는 電話に出る가 자연스럽습니다.'),
        ('電話を切る', 'でんわをきる', 'to hang up', '전화를 끊다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    'メール': [
        ('メールを送る', 'メールをおくる', 'to send an email', '메일을 보내다', 0, 'verb-noun', 'neutral', '', ''),
        ('メールに返信する', 'メールにへんしんする', 'to reply to an email', '메일에 회신하다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '写真': [
        ('写真を撮る', 'しゃしんをとる', 'to take a photo', '사진을 찍다', 0, 'verb-noun', 'neutral', '', ''),
        ('写真に写る', 'しゃしんにうつる', 'to appear in a photo', '사진에 찍히다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '日記': [
        ('日記をつける', 'にっきをつける', 'to keep a diary', '일기를 쓰다', 0, 'verb-noun', 'neutral', 'Both 書く and つける are natural; つける emphasizes regular habit.', '書く와 つける 모두 자연스러우며 つける는 꾸준한 기록을 강조합니다.'),
    ],
    'メモ': [
        ('メモを取る', 'メモをとる', 'to take notes', '메모를 하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '予定': [
        ('予定を立てる', 'よていをたてる', 'to make a schedule', '일정을 세우다', 0, 'verb-noun', 'neutral', '', ''),
        ('予定を合わせる', 'よていをあわせる', 'to coordinate schedules', '일정을 맞추다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '時間': [
        ('時間を割く', 'じかんをさく', 'to spare/set aside time', '시간을 내다·할애하다', 0, 'verb-noun', 'formal', '', ''),
        ('時間を守る', 'じかんをまもる', 'to be punctual', '시간을 지키다', 0, 'verb-noun', 'neutral', '', ''),
        ('時間をつぶす', 'じかんをつぶす', 'to kill time', '시간을 때우다', 0, 'verb-noun', 'conversational', '', ''),
    ],
    'チャンス': [
        ('チャンスをつかむ', 'チャンスをつかむ', 'to seize a chance', '기회를 잡다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    'ルール': [
        ('ルールに従う', 'ルールにしたがう', 'to follow the rules', '규칙을 따르다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    'バランス': [
        ('バランスを取る', 'バランスをとる', 'to strike a balance', '균형을 잡다', 0, 'verb-noun', 'neutral', '', ''),
        ('バランスが崩れる', 'バランスがくずれる', 'to lose balance', '균형이 무너지다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '距離': [
        ('距離を置く', 'きょりをおく', 'to keep one\'s distance', '거리를 두다', 0, 'verb-noun', 'neutral', '', ''),
        ('距離を縮める', 'きょりをちぢめる', 'to close the distance', '거리를 좁히다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '道': [
        ('道に迷う', 'みちにまよう', 'to get lost', '길을 잃다', 0, 'particle-verb', 'neutral', '', ''),
        ('道を渡る', 'みちをわたる', 'to cross the street', '길을 건너다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '橋': [
        ('橋を渡る', 'はしをわたる', 'to cross a bridge', '다리를 건너다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '山': [
        ('山に登る', 'やまにのぼる', 'to climb a mountain', '산에 오르다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '海': [
        ('海で泳ぐ', 'うみでおよぐ', 'to swim in the sea', '바다에서 수영하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '犬': [
        ('犬を飼う', 'いぬをかう', 'to keep a dog', '개를 기르다', 0, 'verb-noun', 'neutral', '', ''),
        ('犬の散歩をする', 'いぬのさんぽをする', 'to walk the dog', '강아지를 산책시키다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '子ども': [
        ('子どもを育てる', 'こどもをそだてる', 'to raise a child', '아이를 키우다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '子供': [
        ('子供を育てる', 'こどもをそだてる', 'to raise a child', '아이를 키우다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '友達': [
        ('友達を作る', 'ともだちをつくる', 'to make friends', '친구를 사귀다', 0, 'verb-noun', 'neutral', '', ''),
        ('友達と仲良くする', 'ともだちとなかよくする', 'to get along with friends', '친구와 사이좋게 지내다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '家族': [
        ('家族を支える', 'かぞくをささえる', 'to support one\'s family', '가족을 부양하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '人気': [
        ('人気がある', 'にんきがある', 'to be popular', '인기가 있다', 0, 'verb-noun', 'neutral', '', ''),
        ('人気を集める', 'にんきをあつめる', 'to draw popularity', '인기를 끌다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '評価': [
        ('高い評価を得る', 'たかいひょうかをえる', 'to earn high praise', '높은 평가를 얻다', 0, 'adj-noun', 'formal', '', ''),
    ],
    '批判': [
        ('批判を受ける', 'ひはんをうける', 'to receive criticism', '비판을 받다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '支援': [
        ('支援を行う', 'しえんをおこなう', 'to provide support', '지원을 실시하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '協力': [
        ('協力を求める', 'きょうりょくをもとめる', 'to seek cooperation', '협력을 구하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '参加': [
        ('イベントに参加する', 'イベントにさんかする', 'to participate in an event', '행사에 참가하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '競争': [
        ('激しい競争', 'はげしいきょうそう', 'fierce competition', '치열한 경쟁', 0, 'adj-noun', 'formal', '', ''),
    ],
    '安全': [
        ('安全を確保する', 'あんぜんをかくほする', 'to ensure safety', '안전을 확보하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '危険': [
        ('危険を避ける', 'きけんをさける', 'to avoid danger', '위험을 피하다', 0, 'verb-noun', 'neutral', '', ''),
        ('危険を冒す', 'きけんをおかす', 'to take a risk', '위험을 무릅쓰다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '自由': [
        ('自由を奪う', 'じゆうをうばう', 'to deprive of freedom', '자유를 빼앗다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '平和': [
        ('平和を願う', 'へいわをねがう', 'to wish for peace', '평화를 기원하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '自然': [
        ('自然を守る', 'しぜんをまもる', 'to protect nature', '자연을 지키다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '資源': [
        ('資源を大切にする', 'しげんをたいせつにする', 'to conserve resources', '자원을 아끼다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '健康': [
        ('健康を保つ', 'けんこうをたもつ', 'to maintain health', '건강을 유지하다', 0, 'verb-noun', 'formal', '', ''),
        ('健康を害する', 'けんこうをがいする', 'to harm one\'s health', '건강을 해치다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '病気': [
        ('病気になる', 'びょうきになる', 'to get sick', '병에 걸리다', 0, 'particle-verb', 'neutral', '', ''),
        ('病気を治す', 'びょうきをなおす', 'to cure an illness', '병을 고치다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '痛み': [
        ('痛みを和らげる', 'いたみをやわらげる', 'to ease pain', '통증을 완화하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '傷': [
        ('傷を負う', 'きずをおう', 'to sustain an injury', '상처를 입다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '責任': [
        ('責任を負う', 'せきにんをおう', 'to bear responsibility', '책임을 지다', 0, 'verb-noun', 'formal', '', ''),
        ('責任を果たす', 'せきにんをはたす', 'to fulfill one\'s responsibility', '책임을 다하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '義務': [
        ('義務を果たす', 'ぎむをはたす', 'to fulfill an obligation', '의무를 다하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '権利': [
        ('権利を主張する', 'けんりをしゅちょうする', 'to assert one\'s rights', '권리를 주장하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '利益': [
        ('利益を上げる', 'りえきをあげる', 'to generate profit', '이익을 올리다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '損失': [
        ('損失を出す', 'そんしつをだす', 'to incur a loss', '손실을 내다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '需要': [
        ('需要が高まる', 'じゅようがたかまる', 'demand rises', '수요가 높아지다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '供給': [
        ('供給が追いつかない', 'きょうきゅうがおいつかない', 'supply cannot keep up', '공급이 따라가지 못하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '確率': [
        ('確率が高い', 'かくりつがたかい', 'high probability', '확률이 높다', 0, 'adj-noun', 'formal', '', ''),
        ('確率を求める', 'かくりつをもとめる', 'to calculate probability', '확률을 구하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '証明': [
        ('定理を証明する', 'ていりをしょうめいする', 'to prove a theorem', '정리를 증명하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '統計': [
        ('統計を取る', 'とうけいをとる', 'to gather statistics', '통계를 내다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '論文': [
        ('論文を執筆する', 'ろんぶんをしっぴつする', 'to write an academic paper', '논문을 집필하다', 0, 'verb-noun', 'formal', '', ''),
        ('論文を提出する', 'ろんぶんをていしゅつする', 'to submit a thesis/paper', '논문을 제출하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '発表': [
        ('成果を発表する', 'せいかをはっぴょうする', 'to present results', '성과를 발표하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '質問': [
        ('質問に答える', 'しつもんにこたえる', 'to answer a question', '질문에 답하다', 0, 'particle-verb', 'neutral', '', ''),
        ('質問を投げかける', 'しつもんをなげかける', 'to pose a question', '질문을 던지다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '答え': [
        ('答えを導く', 'こたえをみちびく', 'to derive an answer', '답을 도출하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '理解': [
        ('理解を深める', 'りかいをふかめる', 'to deepen understanding', '이해를 깊게 하다', 0, 'verb-noun', 'formal', '', ''),
        ('理解を示す', 'りかいをしめす', 'to show understanding', '이해를 보이다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '誤り': [
        ('誤りを認める', 'あやまりをみとめる', 'to admit a mistake', '잘못을 인정하다', 0, 'verb-noun', 'formal', '', ''),
        ('誤りを正す', 'あやまりをただす', 'to correct an error', '오류를 바로잡다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '確認': [
        ('事実を確認する', 'じじつをかくにんする', 'to verify the facts', '사실을 확인하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '準備': [
        ('準備を整える', 'じゅんびをととのえる', 'to get everything ready', '준비를 갖추다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '約束': [
        ('約束を果たす', 'やくそくをはたす', 'to fulfill a promise', '약속을 이행하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '期待': [
        ('期待に応える', 'きたいにこたえる', 'to live up to expectations', '기대에 부응하다', 0, 'particle-verb', 'formal', '', ''),
        ('期待を寄せる', 'きたいをよせる', 'to place hopes in', '기대를 걸다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '満足': [
        ('結果に満足する', 'けっかにまんぞくする', 'to be satisfied with the result', '결과에 만족하다', 0, 'particle-verb', 'neutral', '', ''),
    ],
    '感謝': [
        ('心から感謝する', 'こころからかんしゃする', 'to thank from the bottom of one\'s heart', '진심으로 감사하다', 0, 'adverb-verb', 'polite', '', ''),
    ],
    '応援': [
        ('チームを応援する', 'チームをおうえんする', 'to cheer for a team', '팀을 응원하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '練習': [
        ('毎日練習を重ねる', 'まいにちれんしゅうをかさねる', 'to practice continuously every day', '매일 연습을 거듭하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '工夫': [
        ('工夫を凝らす', 'くふうをこらす', 'to devise ingenious ways', '공을 들여 궁리하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '苦労': [
        ('苦労をかける', 'くろうをかける', 'to put someone through hardship', '고생을 시키다', 0, 'verb-noun', 'neutral', '', ''),
        ('苦労を重ねる', 'くろうをかさねる', 'to go through repeated hardships', '고생을 거듭하다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '注意': [
        ('細心の注意を払う', 'さいしんのちゅういをはらう', 'to pay the utmost attention', '세심한 주의를 기울이다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '意識': [
        ('意識を高める', 'いしきをたかめる', 'to raise awareness', '의식을 높이다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '態度': [
        ('冷静な態度を保つ', 'れいせいなたいどをたもつ', 'to maintain a calm attitude', '냉정한 태도를 유지하다', 0, 'adj-noun', 'formal', '', ''),
    ],
    '判断': [
        ('適切な判断を下す', 'てきせつなはんだんをくだす', 'to make an appropriate judgment', '적절한 판단을 내리다', 0, 'adj-noun', 'formal', '', ''),
    ],
    '魅力': [
        ('魅力を感じる', 'みりょくをかんじる', 'to feel the charm/appeal', '매력을 느끼다', 0, 'verb-noun', 'neutral', '', ''),
        ('魅力を引き出す', 'みりょくをひきだす', 'to bring out charm/appeal', '매력을 끌어내다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '才能': [
        ('才能を開花させる', 'さいのうをかいかさせる', 'to let talent blossom', '재능을 꽃피우다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '将来': [
        ('将来を見据える', 'しょうらいをみすえる', 'to look ahead to the future', '미래를 내다보다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '過去': [
        ('過去を振り返る', 'かこをふりかえる', 'to look back on the past', '과거를 돌아보다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '現在': [
        ('現在に至る', 'げんざいにいたる', 'to reach the present day', '현재에 이르다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '人生': [
        ('人生を歩む', 'じんせいをあゆむ', 'to walk through life', '인생을 걸어가다', 0, 'verb-noun', 'literary', '', ''),
        ('人生を楽しむ', 'じんせいをたのしむ', 'to enjoy life', '인생을 즐기다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '世界': [
        ('世界が広がる', 'せかいがひろがる', 'one\'s world expands', '세계가 넓어지다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '国': [
        ('国を代表する', 'くにをだいひょうする', 'to represent a country', '나라를 대표하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '地域': [
        ('地域に根ざす', 'ちいきにねざす', 'to be rooted in the local community', '지역에 뿌리내리다', 0, 'particle-verb', 'formal', '', ''),
    ],
    '街': [
        ('街を歩く', 'まちをあるく', 'to stroll through town', '거리를 걷다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '店': [
        ('店を開く', 'みせをひらく', 'to open a shop', '가게를 열다', 0, 'verb-noun', 'neutral', '', ''),
        ('店を畳む', 'みせをたたむ', 'to close down a shop', '가게를 접다', 0, 'verb-noun', 'neutral', '', ''),
    ],
    '商品': [
        ('商品を開発する', 'しょうひんをかいはつする', 'to develop a product', '상품을 개발하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '品質': [
        ('品質を保つ', 'ひんしつをたもつ', 'to maintain quality', '품질을 유지하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '評判': [
        ('評判がいい', 'ひょうばんがいい', 'to have a good reputation', '평판이 좋다', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '効果': [
        ('絶大な効果', 'ぜつだいなこうか', 'tremendous effect', '막대한 효과', 0, 'adj-noun', 'formal', '', ''),
    ],
    '影響': [
        ('大きな影響を及ぼす', 'おおきなえいきょうをおよぼす', 'to exert a major impact', '큰 영향을 미치다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '可能性': [
        ('可能性を探る', 'かのうせいをさぐる', 'to explore possibilities', '가능성을 모색하다', 0, 'verb-noun', 'formal', '', ''),
        ('可能性が高い', 'かのうせいがたかい', 'highly likely', '가능성이 높다', 0, 'adj-noun', 'neutral', '', ''),
    ],
    '必要性': [
        ('必要性を感じる', 'ひつようせいをかんじる', 'to feel the necessity', '필요성을 느끼다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '重要性': [
        ('重要性を認識する', 'じゅうようせいをにんしきする', 'to recognize the importance', '중요성을 인식하다', 0, 'verb-noun', 'formal', '', ''),
    ],
    '正確': [
        ('正確に伝える', 'せいかくにつたえる', 'to convey accurately', '정확히 전달하다', 0, 'adverb-verb', 'formal', '', ''),
    ],
    '丁寧': [
        ('丁寧に説明する', 'ていねいにせつめいする', 'to explain politely/carefully', '정중히·꼼꼼히 설명하다', 0, 'adverb-verb', 'polite', '', ''),
    ],
    '真剣': [
        ('真剣に考える', 'しんけんにかんがえる', 'to think seriously', '진지하게 생각하다', 0, 'adverb-verb', 'neutral', '', ''),
    ],
    '積極的': [
        ('積極的に参加する', 'せっきょくてきにさんかする', 'to participate actively', '적극적으로 참여하다', 0, 'adverb-verb', 'formal', '', ''),
    ],
    '具体的': [
        ('具体的に述べる', 'ぐたいてきにのべる', 'to state concretely', '구체적으로 진술하다', 0, 'adverb-verb', 'formal', '', ''),
    ],
}

# ---------------------------------------------------------------------------
# 4. Curated Multiword Phrases & Practical Situational Expressions (60 entries across 12 scenarios)
# Scenarios: travel, dining, shopping, directions, healthcare, university,
#            workplace, polite-requests, opinions, social-interaction, emergencies, daily-routines
# ---------------------------------------------------------------------------
V3_PRACTICAL_EXPRESSIONS = [
    # 1. Travel & Transport
    ('exp:travel-01', '乗り換えはどこですか', 'のりかえはどこですか', 'Where is the transfer?', '환승은 어디인가요?', 'A1', 'travel', 'polite', 'asking-info', ['乗り換えはどちらですか'], 'Essential station question when changing train lines.', '전철 노선을 갈아탈 때 역무원이나 안내소에서 쓰는 핵심 표현입니다.', 'すみません、山手線への乗り換えはどこですか。', 'Excuse me, where is the transfer to the Yamanote Line?', '실례합니다, 야마노테선 환승은 어디인가요?'),
    ('exp:travel-02', 'チェックインをお願いします', 'チェックインをおねがいします', 'I would like to check in, please.', '체크인 부탁합니다.', 'A1', 'travel', 'polite', 'making-request', ['チェックアウトをお願いします'], 'Standard hotel front-desk phrase.', '호텔 프런트에서 가장 자연스럽게 쓰는 표준 표현입니다.', '予約しているキムです。チェックインをお願いします。', 'I am Kim with a reservation. Check-in, please.', '예약한 김입니다. 체크인 부탁합니다.'),
    ('exp:travel-03', '荷物を預かってもらえますか', 'にもつをあずかってもらえますか', 'Could you hold my luggage?', '짐을 맡아 주실 수 있나요?', 'A2', 'travel', 'polite', 'making-request', ['荷物を預けてもいいですか'], 'Polite request before check-in or after check-out.', '체크인 전이나 체크아웃 후 호텔·안내소에 짐 보관을 부탁할 때 씁니다.', 'チェックインの時間まで荷物を預かってもらえますか。', 'Could you keep my bags until check-in time?', '체크인 시간까지 짐을 맡아 주실 수 있나요?'),
    ('exp:travel-04', 'この電車は東京に行きますか', 'このでんしゃはとうきょうにいきますか', 'Does this train go to Tokyo?', '이 전철은 도쿄에 가나요?', 'A1', 'travel', 'polite', 'asking-info', ['これは東京行きですか'], 'Verify destination before boarding rapid/express trains.', '급행·특급 승차 전 행선지를 확인할 때 유용합니다.', 'すみません、この電車は東京駅に止まりますか。', 'Excuse me, does this train stop at Tokyo Station?', '실례합니다, 이 전철은 도쿄역에 정차하나요?'),
    ('exp:travel-05', '気をつけてください', 'きをつけてください', 'Please take care / be careful.', '조심하세요 / 조심히 가세요.', 'A1', 'travel', 'polite', 'well-wishing', ['気をつけて帰ってね', 'お気をつけて'], 'Used both for safety warnings and warm farewells.', '안전 주의와 배웅 인사("조심히 가세요") 모두에 쓰입니다.', '夜道は暗いので、気をつけてくださいね。', 'The road is dark at night, so please be careful.', '밤길이 어두우니 조심하세요.'),

    # 2. Dining & Restaurants
    ('exp:dining-01', 'おすすめは何ですか', 'おすすめはなんですか', 'What do you recommend?', '추천 메뉴가 무엇인가요?', 'A1', 'dining', 'polite', 'asking-info', ['本日のおすすめはありますか'], 'Natural phrase when ordering at a restaurant or cafe.', '식당·카페에서 추천 메뉴를 물을 때 씁니다.', '初めて来たのですが、おすすめは何ですか。', 'It is my first time here; what do you recommend?', '처음 왔는데 추천 메뉴가 무엇인가요?'),
    ('exp:dining-02', 'お会計をお願いします', 'おかいけいをおねがいします', 'Check/bill, please.', '계산 부탁합니다.', 'A1', 'dining', 'polite', 'making-request', ['お勘定をお願いします'], 'Standard polite way to ask for the bill.', '식당에서 계산을 요청할 때 쓰는 표준 표현입니다.', 'ごちそうさまでした。お会計をお願いします。', 'Thank you for the meal. Check, please.', '잘 먹었습니다. 계산 부탁합니다.'),
    ('exp:dining-03', '別々に払ってもいいですか', 'べつべつにはらってもいいですか', 'May we pay separately?', '따로 계산해도 될까요?', 'A2', 'dining', 'polite', 'asking-permission', ['別々でお願いします'], 'Useful when dining with friends or colleagues.', '친구·동료와 각자 계산할 때 정중히 묻는 표현입니다.', 'すみません、会計は別々に払ってもいいですか。', 'Excuse me, could we pay separately?', '실례합니다, 계산은 따로 해도 될까요?'),
    ('exp:dining-04', 'アレルギーがあります', 'アレルギーがあります', 'I have an allergy.', '알레르기가 있습니다.', 'A2', 'dining', 'polite', 'informing', ['〜を抜いてもらえますか'], 'Critical dining expression for dietary restrictions.', '음식 알레르기를 알리고 재료 제외를 요청할 때 필수입니다.', 'えびのアレルギーがあるので、抜いてもらえますか。', 'I am allergic to shrimp, so could you leave it out?', '새우 알레르기가 있어서 빼 주실 수 있나요?'),
    ('exp:dining-05', 'いただきます・ごちそうさま', 'いただきます・ごちそうさま', 'Thank you for the meal (before / after).', '잘 먹겠습니다 / 잘 먹었습니다.', 'A1', 'dining', 'polite', 'etiquette', ['ごちそうさまでした'], 'Core Japanese mealtime etiquette before and after eating.', '식사 전후에 반드시 쓰이는 일본의 기본 식사 인사입니다.', 'とても美味しかったです。ごちそうさまでした。', 'It was very delicious. Thank you for the meal.', '정말 맛있었습니다. 잘 먹었습니다.'),

    # 3. Shopping & Services
    ('exp:shop-01', '試着してもいいですか', 'しちゃくしてもいいですか', 'May I try this on?', '입어 봐도 될까요?', 'A2', 'shopping', 'polite', 'asking-permission', ['試着室はどこですか'], 'Standard clothing-store phrase.', '옷가게에서 피팅을 요청할 때 씁니다.', 'このジャケット、試着してもいいですか。', 'May I try on this jacket?', '이 재킷 입어 봐도 될까요?'),
    ('exp:shop-02', '少し見ているだけです', 'すこしみているだけです', 'I am just looking.', '그냥 조금 둘러보는 중입니다.', 'A2', 'shopping', 'polite', 'declining-politely', ['見ているだけなので大丈夫です'], 'Polite way to respond when a store clerk approaches.', '점원이 말을 걸 때 정중히 둘러보겠다고 답하는 표현입니다.', 'ありがとうございます、少し見ているだけです。', 'Thank you, I am just browsing.', '감사합니다, 그냥 조금 둘러보는 중입니다.'),
    ('exp:shop-03', 'カードは使えますか', 'カードはつかえますか', 'Can I use a credit card?', '카드 결제 되나요?', 'A1', 'shopping', 'polite', 'asking-info', ['電子マネーは使えますか'], 'Check payment methods at shops and restaurants.', '신용카드·교통카드 결제 가능 여부를 물을 때 씁니다.', 'すみません、クレジットカードは使えますか。', 'Excuse me, do you accept credit cards?', '실례합니다, 신용카드 사용 가능한가요?'),
    ('exp:shop-04', '袋はいりません', 'ふくろはいりません', 'I do not need a bag.', '봉투는 필요 없습니다.', 'A1', 'shopping', 'polite', 'declining-politely', ['袋は大丈夫です'], 'Everyday convenience-store and supermarket phrase.', '편의점·마트 계산대에서 비닐봉투를 거절할 때 씁니다.', '袋はいりません。そのままお願いします。', 'No bag needed. Just as it is, please.', '봉투는 괜찮습니다. 그냥 주세요.'),
    ('exp:shop-05', '領収書をいただけますか', 'りょうしゅうしょをいただけますか', 'Could I have an official receipt?', '영수증을 받을 수 있을까요?', 'B1', 'shopping', 'polite', 'making-request', ['レシートをお願いします'], 'Used for business expense receipts (more formal than レシート).', '회사 경비 처리용 공식 영수증(領収書)을 요청할 때 씁니다.', 'すみません、宛名入りの領収書をいただけますか。', 'Excuse me, could I get an official receipt with a recipient name?', '실례합니다, 수취인명이 적힌 영수증을 받을 수 있을까요?'),

    # 4. Directions & City Navigation
    ('exp:dir-01', '道に迷ってしまいました', 'みちにまよってしまいました', 'I have gotten lost.', '길을 잃어버렸습니다.', 'A2', 'directions', 'polite', 'asking-help', ['道に迷いました'], 'Polite way to ask a passerby or police box (交番) for help.', '행인이나 파출소(交番)에 길을 물을 때 자연스럽게 꺼내는 말입니다.', 'すみません、道に迷ってしまいました。駅はどちらですか。', 'Excuse me, I got lost. Which way is the station?', '실례합니다, 길을 잃었습니다. 역은 어느 쪽인가요?'),
    ('exp:dir-02', '歩いてどのくらいかかりますか', 'あるいてどのくらいかかりますか', 'How long does it take on foot?', '걸어서 얼마나 걸리나요?', 'A1', 'directions', 'polite', 'asking-info', ['ここから何分くらいですか'], 'Check walking time to a destination.', '목적지까지 도보 소요 시간을 물을 때 씁니다.', 'ここから美術館まで歩いてどのくらいかかりますか。', 'How long does it take to walk from here to the art museum?', '여기서 미술관까지 걸어서 얼마나 걸리나요?'),
    ('exp:dir-03', 'まっすぐ行って右に曲がる', 'まっすぐいってみぎにまがる', 'Go straight and turn right.', '쭉 가다가 오른쪽으로 돌다.', 'A1', 'directions', 'neutral', 'giving-directions', ['次の信号を左に曲がる'], 'Core directional chunk for understanding spoken directions.', '길 안내를 듣거나 설명할 때 핵심이 되는 방향 덩어리 표현입니다.', 'この道をまっすぐ行って、二つ目の角を右に曲がってください。', 'Go straight down this road and turn right at the second corner.', '이 길로 쭉 가다가 두 번째 모퉁이에서 오른쪽으로 도세요.'),
    ('exp:dir-04', 'この近くに〜はありますか', 'このちかくに〜はありますか', 'Is there a ~ near here?', '이 근처에 ~가 있나요?', 'A1', 'directions', 'polite', 'asking-info', ['近くにコンビニはありますか'], 'Locate nearby facilities like ATMs, pharmacies, or stations.', '근처 편의점·약국·ATM 등을 찾을 때 씁니다.', 'すみません、この近くに薬局はありますか。', 'Excuse me, is there a pharmacy near here?', '실례합니다, 이 근처에 약국이 있나요?'),
    ('exp:dir-05', '地図で見せていただけますか', 'ちずでみせていただけますか', 'Could you show me on the map?', '지도에서 보여 주실 수 있나요?', 'A2', 'directions', 'polite', 'making-request', ['ここに印をつけてもらえますか'], 'Helpful when verbal directions are fast or unfamiliar.', '구두 설명이 어려울 때 지도로 확인을 부탁하는 표현입니다.', 'よろしければ、この地図で見せていただけますか。', 'If you do not mind, could you show me on this map?', '괜찮으시다면 이 지도에서 보여 주실 수 있나요?'),

    # 5. Healthcare & Well-being
    ('exp:health-01', '具合が悪いです', 'ぐあいがわるいです', 'I do not feel well.', '몸 상태가 안 좋습니다.', 'A2', 'healthcare', 'polite', 'informing', ['体調が悪いです'], 'General phrase to report feeling unwell.', '컨디션 난조나 몸이 아플 때 폭넓게 쓰는 표현입니다.', '朝から少し具合が悪いので、早めに休みます。', 'I have not felt well since morning, so I will rest early.', '아침부터 컨디션이 좀 안 좋아서 일찍 쉬겠습니다.'),
    ('exp:health-02', '熱があるようです', 'ねつがあるようです', 'I seem to have a fever.', '열이 있는 것 같습니다.', 'A2', 'healthcare', 'polite', 'informing', ['熱が38度あります'], 'Describe fever symptoms at a clinic or pharmacy.', '병원·약국에서 발열 증상을 설명할 때 씁니다.', '昨夜から寒気がして、熱があるようです。', 'I have had chills since last night and seem to have a fever.', '어젯밤부터 오한이 나고 열이 있는 것 같습니다.'),
    ('exp:health-03', 'お大事にしてください', 'おだいじにしてください', 'Please take good care of yourself / Get well soon.', '몸조리 잘하세요 / 쾌유를 빕니다.', 'A2', 'healthcare', 'polite', 'well-wishing', ['お大事に'], 'Standard expression said to someone who is ill or injured.', '아프거나 다친 사람에게 건네는 표준 위로 인사입니다.', '風邪ですか。暖かくしてお大事にしてください。', 'A cold? Keep warm and take good care of yourself.', '감기인가요? 따뜻하게 하시고 몸조리 잘하세요.'),
    ('exp:health-04', '処方箋をお願いします', 'しょほうせんをおねがいします', 'Here is my prescription, please.', '처방전 부탁합니다.', 'B1', 'healthcare', 'polite', 'making-request', ['食後に飲んでください'], 'Used at Japanese dispensing pharmacies (調剤薬局).', '일본 조제약국에서 처방전을 제출할 때 씁니다.', 'こんにちは、病院からもらった処方箋をお願いします。', 'Hello, here is the prescription from the clinic.', '안녕하세요, 병원에서 받은 처방전 부탁합니다.'),
    ('exp:health-05', '無理をしないでください', 'むりをしないでください', 'Please do not overdo it.', '무리하지 마세요.', 'A2', 'healthcare', 'polite', 'caring', ['無理しないでね'], 'Warm expression urging rest or moderation.', '과로하거나 아픈 상대에게 무리하지 말라고 권할 때 씁니다.', '忙しいと思いますが、あまり無理をしないでくださいね。', 'I know you are busy, but please do not push yourself too hard.', '바쁘시겠지만 너무 무리하지 마세요.'),

    # 6. University & Classroom
    ('exp:uni-01', 'どういう意味ですか', 'どういういみですか', 'What does that mean?', '무슨 뜻인가요?', 'A1', 'university', 'polite', 'asking-clarification', ['これはどういう意味ですか'], 'Essential classroom & immersion comprehension repair phrase.', '수업이나 대화 중 모르는 말의 뜻을 묻는 필수 표현입니다.', 'すみません、今おっしゃった言葉はどういう意味ですか。', 'Excuse me, what does the word you just said mean?', '실례합니다, 방금 말씀하신 단어는 무슨 뜻인가요?'),
    ('exp:uni-02', 'もう一度ゆっくりお願いします', 'もういちどゆっくりおねがいします', 'Once more, slowly please.', '다시 한 번 천천히 부탁합니다.', 'A1', 'university', 'polite', 'asking-clarification', ['もう少しゆっくり話していただけますか'], 'Communication repair when spoken Japanese is too fast.', '상대방 말이 빠를 때 정중히 재설명을 요청하는 표현입니다.', '聞き取れなかったので、もう一度ゆっくりお願いします。', 'I could not catch that, so once more slowly, please.', '잘 못 들어서 다시 한 번 천천히 부탁합니다.'),
    ('exp:uni-03', '質問してもよろしいですか', 'しつもんしてもよろしいですか', 'May I ask a question?', '질문해도 괜찮을까요?', 'B1', 'university', 'formal', 'asking-permission', ['一つ質問があります'], 'Polite classroom/seminar phrasing for professors and speakers.', '교수님·발표자에게 정중히 질문할 때 쓰는 표현입니다.', '先生、今のデータについて質問してもよろしいですか。', 'Professor, may I ask a question about the data just now?', '교수님, 방금 자료에 대해 질문해도 될까요?'),
    ('exp:uni-04', 'レポートを提出します', 'レポートをていしゅつします', 'I am submitting the report/assignment.', '리포트를 제출합니다.', 'A2', 'university', 'polite', 'informing', ['提出期限はいつですか'], 'Standard university coursework phrase.', '대학 과제·보고서 제출 시 쓰는 표현입니다.', '金曜日の授業までにレポートを提出します。', 'I will submit the report by Friday\'s class.', '금요일 수업까지 리포트를 제출하겠습니다.'),
    ('exp:uni-05', 'メモを取ってもいいですか', 'メモをとってもいいですか', 'May I take notes?', '메모를 해도 될까요?', 'A2', 'university', 'polite', 'asking-permission', ['写真を撮ってもいいですか'], 'Polite check during lectures, labs, or workplace onboarding.', '수업·연수 중 필기 가능 여부를 확인할 때 씁니다.', '大切な内容なので、メモを取ってもいいですか。', 'Since this is important, may I take notes?', '중요한 내용이라 메모를 해도 될까요?'),

    # 7. Workplace & Business
    ('exp:work-01', 'お世話になっております', 'おせわになっております', 'Thank you for your continued support.', '늘 신세를 지고 있습니다 (비즈니스 인사).', 'B1', 'workplace', 'formal', 'greeting', ['お世話になります', 'いつもお世話になっております'], 'Universal opening greeting in Japanese business emails and calls.', '일본 비즈니스 이메일·전화·미팅의 기본 첫인사입니다.', 'いつもお世話になっております。企画部の佐藤です。', 'Thank you for your continued support. This is Sato from Planning.', '늘 신세 많이 지고 있습니다. 기획부 사토입니다.'),
    ('exp:work-02', 'お疲れ様です', 'おつかれさまです', 'Thank you for your hard work / Hello (at work).', '수고하십니다 / 수고하셨습니다.', 'A2', 'workplace', 'polite', 'greeting', ['お疲れ様でした'], 'Used among colleagues throughout the workday and when leaving.', '직장 동료끼리 업무 중 인사나 퇴근 인사로 광범위하게 씁니다.', 'お疲れ様です。先ほどの資料を確認しました。', 'Good work today. I checked the materials from earlier.', '수고하십니다. 아까 주신 자료 확인했습니다.'),
    ('exp:work-03', 'お先に失礼します', 'おさきにしつれいします', 'Excuse me for leaving ahead of you.', '먼저 실례하겠습니다 (퇴근 인사).', 'A2', 'workplace', 'polite', 'leave-taking', ['お先に失礼いたします'], 'Standard phrase when leaving the office before colleagues.', '동료보다 먼저 퇴근할 때 반드시 건네는 직장 인사입니다.', '本日の作業が終わりましたので、お先に失礼します。', 'Since today\'s tasks are done, excuse me for leaving first.', '오늘 업무가 끝나서 먼저 실례하겠습니다.'),
    ('exp:work-04', 'かしこまりました', 'かしこまりました', 'Certainly / Understood (very polite).', '알겠습니다 (극존칭).', 'B1', 'workplace', 'formal', 'acknowledging', ['承知いたしました'], 'Humble formal acknowledgment used with clients and superiors.', '고객·상사의 지시를 정중히 수락할 때 씁니다(了解입니다는 상사에게 피함).', 'かしこまりました。本日中に担当者へお伝えします。', 'Certainly. I will inform the person in charge within today.', '알겠습니다. 오늘 중으로 담당자에게 전달하겠습니다.'),
    ('exp:work-05', 'ご確認のほどよろしくお願いします', 'ごかくにんのほどよろしくおねがいします', 'Thank you for your review/confirmation.', '확인 부탁드립니다.', 'B2', 'workplace', 'formal', 'making-request', ['ご確認いただけますでしょうか'], 'Standard polite closing when attaching files or sending proposals.', '이메일에서 자료 확인을 정중히 요청하는 대표 문구입니다.', '添付資料をご確認のほどよろしくお願いいたします。', 'Please review the attached documents.', '첨부 자료 확인 부탁드립니다.'),

    # 8. Polite Requests & Apologies
    ('exp:req-01', '申し訳ございません', 'もうしわけございません', 'I am terribly sorry / My sincere apologies.', '대단히 죄송합니다.', 'B1', 'polite-requests', 'formal', 'apologizing', ['申し訳ありません'], 'Formal apology used in business, service, and serious mistakes.', 'すみません보다 훨씬 격식 있는 정중한 사과 표현입니다.', 'ご連絡が遅くなり、大変申し訳ございません。', 'I am terribly sorry for the delay in getting back to you.', '연락이 늦어져 대단히 죄송합니다.'),
    ('exp:req-02', 'お待たせしました', 'おまたせしました', 'Thank you for waiting / Sorry to keep you waiting.', '오래 기다리셨습니다.', 'A2', 'polite-requests', 'polite', 'apologizing', ['お待たせいたしました'], 'Said whenever someone waited for you, even briefly.', '상대를 기다리게 했을 때 서비스업·일상 모두에서 씁니다.', 'お待たせしました。ご注文のコーヒーをお持ちしました。', 'Thank you for waiting. Here is the coffee you ordered.', '기다리셨습니다. 주문하신 커피 나왔습니다.'),
    ('exp:req-03', 'お手数をおかけしますが', 'おてすうをおかけしますが', 'Sorry to trouble you, but...', '번거로우시겠지만...', 'B2', 'polite-requests', 'formal', 'making-request', ['恐れ入りますが'], 'Polite cushion before asking someone to take action.', '상대에게 부탁이나 절차를 요청하기 전에 붙이는 정중한 완충 표현입니다.', 'お手数をおかけしますが、こちらの書類にご記入ください。', 'Sorry for the trouble, but please fill out this form.', '번거로우시겠지만 이 서류에 기입해 주십시오.'),
    ('exp:req-04', '念のため確認します', 'ねんのためかくにんします', 'I will check just in case.', '만약을 위해 확인하겠습니다.', 'B1', 'polite-requests', 'polite', 'confirming', ['念のため'], 'Natural phrase for double-checking details politely.', '실수를 막기 위해 한 번 더 확인할 때 매우 자연스럽습니다.', '念のため、集合時間をもう一度確認しておきますね。', 'Just in case, let me double-check the meeting time.', '혹시 모르니 집합 시간을 한 번 더 확인해 둘게요.'),
    ('exp:req-05', 'とんでもないです', 'とんでもないです', 'Not at all / Don\'t mention it.', '천만에요 / 별말씀을요.', 'B1', 'polite-requests', 'polite', 'responding-modestly', ['とんでもございません'], 'Polite modest response to praise or deep thanks.', '칭찬이나 감사에 겸손히 답할 때 쓰는 표현입니다.', '「日本語がお上手ですね。」「いえ、とんでもないです。」', '"Your Japanese is so good." "No, not at all!"', '"일본어를 정말 잘하시네요." "아니요, 별말씀을요."'),

    # 9. Opinions, Reasoning & Discourse
    ('exp:op-01', 'なるほど', 'なるほど', 'I see / That makes sense.', '그렇군요 / 과연 그렇네요.', 'A2', 'opinions', 'neutral', 'acknowledging', ['なるほどですね (casual)'], 'Shows genuine understanding; avoid overusing with superiors alone.', '상대의 설명에 납득했을 때 씁니다(상사에게는 よく分かりました 등이 더 정중).', 'なるほど、そういう理由があったのですね。', 'I see, so there was a reason like that.', '그렇군요, 그런 이유가 있었군요.'),
    ('exp:op-02', '要するに', 'ようするに', 'In short / To sum up.', '요컨대 / 한마디로.', 'B1', 'opinions', 'formal', 'summarizing', ['つまり'], 'Introduces a concise summary of a longer argument.', '긴 설명의 핵심을 간결하게 요약할 때 쓰는 담화 표지입니다.', '要するに、もう少し準備期間が必要だということですね。', 'In short, we need a bit more preparation time, right?', '요컨대 준비 기간이 좀 더 필요하다는 말씀이시군요.'),
    ('exp:op-03', '言われてみれば', 'いわれてみれば', 'Now that you mention it...', '듣고 보니 그러네요...', 'B2', 'opinions', 'neutral', 'conceding', ['確かにそうですね'], 'Natural conversational pivot when agreeing with a new insight.', '상대의 지적을 듣고 새삼 깨달았을 때 매우 자연스러운 표현입니다.', '言われてみれば、確かに最近その店を見かけませんね。', 'Now that you mention it, I really have not seen that shop lately.', '듣고 보니 확실히 요즘 그 가게가 안 보이네요.'),
    ('exp:op-04', '一理ある', 'いちりある', 'That has a point / There is some truth to it.', '일리가 있다.', 'B2', 'opinions', 'formal', 'evaluating', ['一理ありますね'], 'Acknowledges partial merit in another person\'s viewpoint.', '상대 의견의 타당성을 인정할 때 쓰는 지적인 표현입니다.', '反対意見にも一理あるので、慎重に検討しましょう。', 'The opposing view also has a point, so let us consider carefully.', '반대 의견에도 일리가 있으니 신중히 검토합시다.'),
    ('exp:op-05', '〜という点では', '〜というてんでは', 'In terms of ~ / From the standpoint of ~', '~라는 점에서는', 'B2', 'opinions', 'formal', 'framing', ['〜の観点からは'], 'Frames nuanced comparisons in essays and meetings.', '비교·평가할 때 특정 기준을 명확히 제시하는 표현입니다.', 'コストという点では、この案が最も優れています。', 'In terms of cost, this proposal is the strongest.', '비용이라는 점에서는 이 안이 가장 뛰어납니다.'),

    # 10. Social Interaction & Everyday Nuance
    ('exp:soc-01', 'お久しぶりです', 'おひさしぶりです', 'Long time no see!', '오랜만입니다!', 'A1', 'social-interaction', 'polite', 'greeting', ['久しぶり！'], 'Warm greeting when meeting someone after a long gap.', '오랜만에 만난 지인·친구에게 건네는 대표 인사입니다.', 'お久しぶりです！お元気でしたか。', 'Long time no see! Have you been well?', '오랜만입니다! 잘 지내셨나요?'),
    ('exp:soc-02', 'おかげさまで', 'おかげさまで', 'Thanks to you / Fortunately, things are well.', '덕분에요 (잘 지냅니다).', 'A2', 'social-interaction', 'polite', 'responding-warmly', ['おかげさまで元気です'], 'Classic humble warm reply to "How are you?" or congratulations.', '안부 질문이나 축하에 겸손하고 따뜻하게 답하는 표현입니다.', 'おかげさまで、新しい生活にもすっかり慣れました。', 'Thanks to everyone\'s support, I have fully settled into my new life.', '덕분에 새 생활에도 완전히 익숙해졌습니다.'),
    ('exp:soc-03', 'お邪魔します', 'おじゃまします', 'Excuse me for intruding (entering someone\'s home).', '실례합니다 (남의 집에 들어갈 때).', 'A1', 'social-interaction', 'polite', 'etiquette', ['お邪魔しました (when leaving)'], 'Essential cultural phrase when stepping into someone\'s house or room.', '남의 집·방에 들어갈 때(お邪魔します), 나올 때(お邪魔しました) 반드시 씁니다.', '「どうぞ入ってください。」「お邪魔します。」', '"Please come in." "Excuse me for intruding."', '"어서 들어오세요." "실례하겠습니다."'),
    ('exp:soc-04', 'せっかくですから', 'せっかくですから', 'Since you went to the trouble / Since we have the chance...', '모처럼이니까요 /せっかく이니...', 'B1', 'social-interaction', 'polite', 'accepting-graciously', ['せっかくなので'], 'Gracious way to accept an invitation or special opportunity.', '모처럼의 호의나 귀한 기회를 기쁘게 받아들일 때 씁니다.', 'せっかくですから、地元の名物も食べてみましょう。', 'Since we came all this way, let us try the local specialty too.', '모처럼 왔으니 지역 명물도 먹어 봅시다.'),
    ('exp:soc-05', 'しょうがない', 'しょうがない', 'It cannot be helped / Nothing to do about it.', '어쩔 수 없다.', 'A2', 'social-interaction', 'casual', 'accepting', ['仕方がない (more formal)'], 'Everyday conversational expression for accepting unavoidable situations.', '피할 수 없는 상황을 받아들일 때 쓰는 핵심 일상 표현입니다(격식은 仕方がない).', '雨が降ってきたから、今日のピクニックはしょうがないね。', 'It started raining, so today\'s picnic cannot be helped.', '비가 오기 시작했으니 오늘 소풍은 어쩔 수 없네.'),

    # 11. Emergencies & Urgent Situations
    ('exp:emg-01', '助けてください', 'たすけてください', 'Please help me!', '도와주세요!', 'A1', 'emergencies', 'polite', 'urgent-help', ['助けて！'], 'Direct urgent call for help in emergencies.', '긴급 상황에서 즉시 도움을 요청하는 핵심 표현입니다.', 'すみません、財布を落としてしまって…助けてください。', 'Excuse me, I dropped my wallet... please help me.', '실례합니다, 지갑을 잃어버려서… 도와주세요.'),
    ('exp:emg-02', '救急車を呼んでください', 'きゅうきゅうしゃをよんでください', 'Please call an ambulance!', '구급차를 불러 주세요!', 'A2', 'emergencies', 'polite', 'urgent-help', ['警察を呼んでください'], 'Critical emergency request (Japan: 119 ambulance/fire, 110 police).', '응급 상황에서 구급차(일본 119)·경찰(110) 요청 표현입니다.', '人が倒れました！救急車を呼んでください。', 'Someone collapsed! Please call an ambulance!', '사람이 쓰러졌어요! 구급차를 불러 주세요!'),
    ('exp:emg-03', 'パスポートをなくしました', 'パスポートをなくしました', 'I lost my passport.', '여권을 잃어버렸습니다.', 'A2', 'emergencies', 'polite', 'reporting-loss', ['財布をなくしました', '携帯を落としました'], 'Used at a police box (交番) or embassy.', '파출소나 대사관에서 분실 신고를 할 때 씁니다.', '駅でパスポートをなくしてしまいました。どこに届け出ればいいですか。', 'I lost my passport at the station. Where should I report it?', '역에서 여권을 잃어버렸습니다. 어디에 신고하면 되나요?'),
    ('exp:emg-04', '避難場所はどこですか', 'ひなんばしょはどこですか', 'Where is the evacuation shelter?', '대피소는 어디인가요?', 'B1', 'emergencies', 'polite', 'disaster-safety', ['地震が起きました'], 'Essential earthquake and typhoon safety vocabulary in Japan.', '일본 지진·태풍 시 대피 장소를 확인하는 필수 표현입니다.', '大きい地震が来たら、一番近い避難場所はどこですか。', 'If a major earthquake hits, where is the nearest evacuation shelter?', '큰 지진이 오면 가장 가까운 대피소는 어디인가요?'),
    ('exp:emg-05', '忘れ物をしてしまいました', 'わすれものをしてしまいました', 'I left something behind.', '물건을 놓고 내렸습니다 / 잊고 왔습니다.', 'A2', 'emergencies', 'polite', 'reporting-loss', ['電車に傘を忘れました'], 'Report forgotten items at train station lost-and-found offices.', '전철·식당 등에 물건을 두고 왔을 때 분실물 센터에서 씁니다.', 'さっきの電車に鞄を忘れてしまいました。', 'I accidentally left my bag on the train just now.', '아까 탄 전철에 가방을 놓고 내렸습니다.'),

    # 12. Daily Routines & Practical Connectors
    ('exp:day-01', 'とりあえず', 'とりあえず', 'For now / First of all.', '우선 / 일단.', 'A2', 'daily-routines', 'casual', 'organizing', ['まずは'], 'One of the most frequent everyday Japanese discourse words.', '일상 회화·식당 주문·업무에서 "일단 ~부터"로 매우 자주 씁니다.', 'とりあえず温かいお茶を一杯飲みましょう。', 'For now, let us have a cup of warm tea.', '일단 따뜻한 차 한 잔 마십시다.'),
    ('exp:day-02', '気が向いたら', 'きがむいたら', 'Whenever you feel like it.', '마음이 내키면 / 생각나면.', 'B1', 'daily-routines', 'casual', 'softening', ['気が向いたときに'], 'Low-pressure conversational way to invite or suggest something.', '상대에게 부담을 주지 않고 부드럽게 권할 때 씁니다.', '無理しなくていいから、気が向いたら遊びに来てね。', 'No pressure, so drop by whenever you feel like it.', '무리하지 않아도 되니 마음 내킬 때 놀러 와.'),
    ('exp:day-03', '結構です', 'けっこうです', 'No thank you / That is fine.', '괜찮습니다 (정중한 거절) / 충분합니다.', 'A2', 'daily-routines', 'polite', 'declining-politely', ['大丈夫です'], 'Polite refusal (especially in stores/dining); watch intonation so it stays warm.', '정중한 거절("괜찮습니다")로 쓰이며, 보통 いえ와 함께 부드럽게 말합니다.', '「レシートはお使いになりますか。」「いえ、結構です。」', '"Would you like the receipt?" "No, thank you."', '"영수증 필요하신가요?" "아니요, 괜찮습니다."'),
    ('exp:day-04', 'やっぱり', 'やっぱり', 'As expected / After all / On second thought.', '역시 / 아무래도.', 'A2', 'daily-routines', 'casual', 'confirming', ['やはり (more formal)'], 'Expresses confirmation or changing one\'s mind naturally.', '예상 적중("역시")과 결정 번복("아무래도") 모두에 자주 쓰입니다.', 'やっぱり明日は雨が降りそうですね。', 'It looks like it is going to rain tomorrow after all.', '역시 내일은 비가 올 것 같네요.'),
    ('exp:day-05', 'ちなみに', 'ちなみに', 'By the way / Incidentally.', '참고로 / 덧붙이자면.', 'B1', 'daily-routines', 'neutral', 'adding-info', ['余談ですが'], 'Adds a helpful related side note in conversation or email.', '화제와 관련된 흥미로운 부가 정보를 자연스럽게 덧붙일 때 씁니다.', 'ちなみに、この図書館は日曜日も開いていますよ。', 'By the way, this library is open on Sundays too.', '참고로 이 도서관은 일요일에도 엽니다.'),
]

# ---------------------------------------------------------------------------
# 5. Curated Verified Standard Tokyo Pitch-Accent Homophone Contrasts (24 groups)
# Strictly curated from established Standard Tokyo Japanese minimal pairs — NEVER fabricated!
# pattern: 0 = Heiban (平板), 1 = Atamadaka (頭高), 2..N = Nakadaka/Odaka (中高/尾高)
# ---------------------------------------------------------------------------
V3_CURATED_PITCH_CONTRASTS = [
    {
        'id': 'pitch:ame',
        'reading': 'あめ',
        'moraCount': 2,
        'items': [
            {'form': '雨', 'reading': 'あめ', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'rain', 'ko': '비'},
            {'form': '飴', 'reading': 'あめ', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'candy', 'ko': '사탕'},
        ],
        'noteEn': '雨 drops immediately after the first mora (あ↓め), whereas 飴 rises and stays flat (あめ→が).',
        'noteKo': '雨(비)는 첫 모라 뒤에서 하강(あ↓め)하고, 飴(사탕)는 평판형(あめ→が)으로 높이가 유지됩니다.',
    },
    {
        'id': 'pitch:hashi',
        'reading': 'はし',
        'moraCount': 2,
        'items': [
            {'form': '箸', 'reading': 'はし', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'chopsticks', 'ko': '젓가락'},
            {'form': '橋', 'reading': 'はし', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'bridge', 'ko': '다리 (교량)'},
            {'form': '端', 'reading': 'はし', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'edge / end', 'ko': '끝 / 가장자리'},
        ],
        'noteEn': 'Classic 3-way Tokyo contrast: 箸 (は↓し), 橋 (はし↓が — drops on particle), 端 (はし→が — stays high on particle).',
        'noteKo': '도쿄 표준어의 대표적 3중 대조: 箸(は↓し), 橋(はし↓が·조사에서 하강), 端(はし→が·조사까지 평탄).',
    },
    {
        'id': 'pitch:hana',
        'reading': 'はな',
        'moraCount': 2,
        'items': [
            {'form': '花', 'reading': 'はな', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'flower', 'ko': '꽃'},
            {'form': '鼻', 'reading': 'はな', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'nose', 'ko': '코'},
        ],
        'noteEn': 'In isolation both rise on な, but followed by a particle: 花が (はな↓が) drops while 鼻が (はな→が) stays high.',
        'noteKo': '단독 발음은 비슷하지만 조사가 붙으면 花が(はな↓が)는 하강하고 鼻が(はな→が)는 높게 이어집니다.',
    },
    {
        'id': 'pitch:sake',
        'reading': 'さけ',
        'moraCount': 2,
        'items': [
            {'form': '鮭', 'reading': 'さけ', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'salmon', 'ko': '연어'},
            {'form': '酒', 'reading': 'さけ', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'alcohol / sake', 'ko': '술'},
        ],
        'noteEn': '鮭 (さ↓け) starts high and drops; 酒 (さけ→) starts low and stays flat.',
        'noteKo': '鮭(연어)는 두음고형(さ↓け), 酒(술)는 평판형(さけ→)입니다.',
    },
    {
        'id': 'pitch:kaki',
        'reading': 'かき',
        'moraCount': 2,
        'items': [
            {'form': '牡蠣', 'reading': 'かき', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'oyster', 'ko': '굴'},
            {'form': '柿', 'reading': 'かき', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'persimmon', 'ko': '감'},
        ],
        'noteEn': '牡蠣 (か↓き) drops after the first mora; 柿 (かき→) is flat (heiban).',
        'noteKo': '牡蠣(굴)는 첫 모라 뒤 하강(か↓き), 柿(감)는 평판형(かき→)입니다.',
    },
    {
        'id': 'pitch:kami',
        'reading': 'かみ',
        'moraCount': 2,
        'items': [
            {'form': '神', 'reading': 'かみ', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'god / deity', 'ko': '신'},
            {'form': '紙', 'reading': 'かみ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'paper', 'ko': '종이'},
            {'form': '髪', 'reading': 'かみ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'hair', 'ko': '머리카락'},
        ],
        'noteEn': '神 (か↓み) starts high and drops; 紙 and 髪 are odaka (かみ↓が).',
        'noteKo': '神(신)은 두음고형(か↓み)이며, 紙(종이)와 髪(머리카락)은 미고형(かみ↓が)입니다.',
    },
    {
        'id': 'pitch:kiru',
        'reading': 'きる',
        'moraCount': 2,
        'items': [
            {'form': '切る', 'reading': 'きる', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'to cut', 'ko': '자르다'},
            {'form': '着る', 'reading': 'きる', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'to wear', 'ko': '입다'},
        ],
        'noteEn': '切る (き↓る) is atamadaka (godan verb); 着る (きる→) is heiban (ichidan verb).',
        'noteKo': '切る(자르다)는 1형(き↓る) 5단 동사, 着る(입다)는 0형(きる→) 1단 동사입니다.',
    },
    {
        'id': 'pitch:kaeru',
        'reading': 'かえる',
        'moraCount': 3,
        'items': [
            {'form': '帰る', 'reading': 'かえる', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'to return home', 'ko': '돌아가다'},
            {'form': '変える', 'reading': 'かえる', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'to change (something)', 'ko': '바꾸다'},
            {'form': '蛙', 'reading': 'かえる', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'frog', 'ko': '개구리'},
        ],
        'noteEn': '帰る (か↓える) drops after the first mora, cleanly separating it from 変える (かえる→).',
        'noteKo': '帰る(돌아가다)는 첫 모라 뒤 하강(か↓える)하여 変える(かえる→)와 구별됩니다.',
    },
    {
        'id': 'pitch:atsui',
        'reading': 'あつい',
        'moraCount': 3,
        'items': [
            {'form': '熱い', 'reading': 'あつい', 'dropAfterMora': 2, 'patternType': 'nakadaka', 'en': 'hot (to touch)', 'ko': '뜨겁다'},
            {'form': '暑い', 'reading': 'あつい', 'dropAfterMora': 2, 'patternType': 'nakadaka', 'en': 'hot (weather)', 'ko': '덥다'},
            {'form': '厚い', 'reading': 'あつい', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'thick', 'ko': '두껍다'},
        ],
        'noteEn': 'Both temperature adjectives 熱い/暑い drop after つ (あつ↓い), whereas 厚い (thick) is flat (あつい→).',
        'noteKo': '온도의 熱い/暑い는 중고형(あつ↓い)이지만, 두께의 厚い는 평판형(あつい→)입니다.',
    },
    {
        'id': 'pitch:kumo',
        'reading': 'くも',
        'moraCount': 2,
        'items': [
            {'form': '雲', 'reading': 'くも', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'cloud', 'ko': '구름'},
            {'form': '蜘蛛', 'reading': 'くも', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'spider', 'ko': '거미'},
        ],
        'noteEn': 'In contemporary Tokyo speech both 雲 and 蜘蛛 are commonly [1] (く↓も), so context distinguishes them.',
        'noteKo': '현대 도쿄어에서는 雲과 蜘蛛 모두 1형(く↓も)으로 발음되는 경우가 많아 문맥으로 구별합니다.',
    },
    {
        'id': 'pitch:kawa',
        'reading': 'かわ',
        'moraCount': 2,
        'items': [
            {'form': '川', 'reading': 'かわ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'river', 'ko': '강'},
            {'form': '皮', 'reading': 'かわ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'skin / peel', 'ko': '껍질 / 가죽'},
        ],
        'noteEn': 'Both 川 and 皮 are odaka [2] (かわ↓が) in Tokyo Japanese — an honest reminder that not all homophones differ in pitch.',
        'noteKo': '川과 皮는 도쿄어에서 모두 미고형 [2](かわ↓が)입니다. 모든 동음이의어가 피치로 구별되지는 않습니다.',
    },
    {
        'id': 'pitch:aki',
        'reading': 'あき',
        'moraCount': 2,
        'items': [
            {'form': '秋', 'reading': 'あき', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'autumn', 'ko': '가을'},
            {'form': '空き', 'reading': 'あき', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'vacancy / opening', 'ko': '빈자리'},
        ],
        'noteEn': '秋 (あ↓き) starts high and drops; 空き (あき→) is flat.',
        'noteKo': '秋(가을)는 1형(あ↓き), 空き(빈자리)는 0형(あき→)입니다.',
    },
    {
        'id': 'pitch:ima',
        'reading': 'いま',
        'moraCount': 2,
        'items': [
            {'form': '今', 'reading': 'いま', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'now', 'ko': '지금'},
            {'form': '居間', 'reading': 'いま', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'living room', 'ko': '거실'},
        ],
        'noteEn': '今 (い↓ま) drops after い; 居間 (いま↓が) rises on ま and drops on the particle.',
        'noteKo': '今(지금)은 1형(い↓ま), 居間(거실)은 2형(いま↓が)입니다.',
    },
    {
        'id': 'pitch:umi',
        'reading': 'うみ',
        'moraCount': 2,
        'items': [
            {'form': '海', 'reading': 'うみ', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'sea / ocean', 'ko': '바다'},
            {'form': '膿', 'reading': 'うみ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'pus', 'ko': '고름'},
        ],
        'noteEn': '海 (う↓み) is atamadaka [1], whereas 膿 (うみ↓が) is odaka [2].',
        'noteKo': '海(바다)는 1형(う↓み), 膿(고름)는 2형(うみ↓が)입니다.',
    },
    {
        'id': 'pitch:shiru',
        'reading': 'しる',
        'moraCount': 2,
        'items': [
            {'form': '汁', 'reading': 'しる', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'soup / juice', 'ko': '국물 / 즙'},
            {'form': '知る', 'reading': 'しる', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'to know', 'ko': '알다'},
        ],
        'noteEn': '汁 (し↓る) drops after the first mora; 知る (しる→) is flat.',
        'noteKo': '汁(국물)은 1형(し↓る), 知る(알다)는 0형(しる→)입니다.',
    },
    {
        'id': 'pitch:tsuru',
        'reading': 'つる',
        'moraCount': 2,
        'items': [
            {'form': '鶴', 'reading': 'つる', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'crane (bird)', 'ko': '학 / 두루미'},
            {'form': '釣る', 'reading': 'つる', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'to fish', 'ko': '낚다'},
        ],
        'noteEn': '鶴 (つ↓る) is atamadaka [1]; 釣る (つる→) is flat [0].',
        'noteKo': '鶴(학)은 1형(つ↓る), 釣る(낚다)는 0형(つる→)입니다.',
    },
    {
        'id': 'pitch:furu',
        'reading': 'ふる',
        'moraCount': 2,
        'items': [
            {'form': '降る', 'reading': 'ふる', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'to fall (rain/snow)', 'ko': '내리다 (비·눈)'},
            {'form': '振る', 'reading': 'ふる', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'to wave / shake', 'ko': '흔들다'},
        ],
        'noteEn': '降る (ふ↓る) drops after ふ; 振る (ふる→) stays flat.',
        'noteKo': '降る(내리다)는 1형(ふ↓る), 振る(흔들다)는 0형(ふる→)입니다.',
    },
    {
        'id': 'pitch:matsu',
        'reading': 'まつ',
        'moraCount': 2,
        'items': [
            {'form': '待つ', 'reading': 'まつ', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'to wait', 'ko': '기다리다'},
            {'form': '松', 'reading': 'まつ', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'pine tree', 'ko': '소나무'},
        ],
        'noteEn': 'Both 待つ and 松 share pattern [1] (ま↓つ) — distinguished by grammar and context.',
        'noteKo': '待つ와 松는 모두 1형(ま↓つ)으로, 품사와 문맥으로 구별합니다.',
    },
    {
        'id': 'pitch:shigoto-contrast',
        'reading': 'にほん',
        'moraCount': 3,
        'items': [
            {'form': '日本', 'reading': 'にほん', 'dropAfterMora': 2, 'patternType': 'nakadaka', 'en': 'Japan', 'ko': '일본'},
            {'form': '二本', 'reading': 'にほん', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'two long objects', 'ko': '두 자루 / 두 개'},
        ],
        'noteEn': '日本 (にほ↓ん) peaks on ほ; 二本 (に↓ほん) drops after に.',
        'noteKo': '日本(일본)은 2형(にほ↓ん), 二本(두 자루)은 1형(に↓ほん)입니다.',
    },
    {
        'id': 'pitch:ichigo',
        'reading': 'いちご',
        'moraCount': 3,
        'items': [
            {'form': '苺', 'reading': 'いちご', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'strawberry', 'ko': '딸기'},
            {'form': '一語', 'reading': 'いちご', 'dropAfterMora': 2, 'patternType': 'nakadaka', 'en': 'one word', 'ko': '한 단어'},
        ],
        'noteEn': '苺 (いちご→) is flat [0]; 一語 (いち↓ご) drops after ち.',
        'noteKo': '苺(딸기)는 평판형 [0](いちご→), 一語(한 단어)는 중고형 [2](いち↓ご)입니다.',
    },
    {
        'id': 'pitch:kisha',
        'reading': 'きしゃ',
        'moraCount': 2,
        'items': [
            {'form': '記者', 'reading': 'きしゃ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'journalist / reporter', 'ko': '기자'},
            {'form': '汽車', 'reading': 'きしゃ', 'dropAfterMora': 2, 'patternType': 'odaka', 'en': 'steam train', 'ko': '기차'},
            {'form': '帰社', 'reading': 'きしゃ', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'returning to the office', 'ko': '귀사'},
        ],
        'noteEn': 'Note that しゃ is a single mora (きゃ/しゃ/ちゃ count as 1 mora each), so きしゃ has 2 morae.',
        'noteKo': 'しゃ는 1모라이므로 きしゃ는 2모라입니다. 帰社는 평판형 [0]입니다.',
    },
    {
        'id': 'pitch:kikai',
        'reading': 'きかい',
        'moraCount': 3,
        'items': [
            {'form': '機会', 'reading': 'きかい', 'dropAfterMora': 2, 'patternType': 'nakadaka', 'en': 'opportunity / chance', 'ko': '기회'},
            {'form': '機械', 'reading': 'きかい', 'dropAfterMora': 2, 'patternType': 'nakadaka', 'en': 'machine', 'ko': '기계'},
        ],
        'noteEn': 'Both 機会 and 機械 are [2] (きか↓い) in Tokyo Japanese — mastered through kanji and collocations (機会を逃す vs 機械を動かす).',
        'noteKo': '機会와 機械는 도쿄어에서 모두 2형(きか↓い)이므로 한자와 연어(機会を逃す vs 機械を動かす)로 구별합니다.',
    },
    {
        'id': 'pitch:shoukai',
        'reading': 'しょうかい',
        'moraCount': 4,
        'items': [
            {'form': '紹介', 'reading': 'しょうかい', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'introduction', 'ko': '소개'},
            {'form': '照会', 'reading': 'しょうかい', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'inquiry / reference check', 'ko': '조회'},
        ],
        'noteEn': 'Long vowel しょ-う counts as 2 morae (total 4 morae: しょ・う・か・い). Both are flat [0].',
        'noteKo': '장음 しょう는 2모라로 총 4모라(しょ・う・か・い)이며 둘 다 평판형 [0]입니다.',
    },
    {
        'id': 'pitch:kitte-kite',
        'reading': 'きって / きて',
        'moraCount': 3,
        'items': [
            {'form': '切手', 'reading': 'きって', 'dropAfterMora': 0, 'patternType': 'heiban', 'en': 'postage stamp (3 morae: き・っ・て)', 'ko': '우표 (3모라: 촉음 っ 포함)'},
            {'form': '来て', 'reading': 'きて', 'dropAfterMora': 1, 'patternType': 'atamadaka', 'en': 'come! (2 morae: き・て)', 'ko': '와서 / 와 (2모라)'},
        ],
        'noteEn': 'Gemination (促音 っ) occupies one full rhythmic beat (mora): き・っ・て (3 beats) vs き・て (2 beats).',
        'noteKo': '촉음 っ는 독립된 1모라 박자를 차지합니다: き・っ・て(3박) vs き・て(2박).',
    },
]

# ---------------------------------------------------------------------------
# 6. 19 Comprehensive Semantic Domains (§39)
# ---------------------------------------------------------------------------
V3_SEMANTIC_DOMAINS = [
    ('food', 'Food & Culinary', '음식·요리', ['food', 'eat', 'drink', 'meal', 'cook', 'taste', 'dish', 'kitchen', 'restaurant', 'vegetable', 'fruit', 'meat', 'fish', 'rice', 'bread', 'tea', 'coffee', 'soup', 'sweet', 'spicy', 'hungry']),
    ('transportation', 'Transportation & Mobility', '교통·이동', ['train', 'bus', 'car', 'station', 'subway', 'bicycle', 'airplane', 'flight', 'traffic', 'road', 'highway', 'drive', 'ride', 'transfer', 'commute', 'ticket', 'fare', 'taxi', 'ship', 'bridge']),
    ('travel', 'Travel & Geography', '여행·지리', ['travel', 'trip', 'hotel', 'airport', 'luggage', 'passport', 'tour', 'sightseeing', 'map', 'souvenir', 'mountain', 'sea', 'river', 'island', 'city', 'country', 'region', 'foreign', 'reserve', 'stay']),
    ('family', 'Family & Home', '가족·가정', ['family', 'father', 'mother', 'parent', 'child', 'brother', 'sister', 'husband', 'wife', 'grandmother', 'grandfather', 'home', 'house', 'room', 'relative', 'marriage', 'baby', 'household']),
    ('education', 'Education & Learning', '교육·학습', ['school', 'university', 'student', 'teacher', 'professor', 'study', 'learn', 'class', 'lesson', 'exam', 'test', 'homework', 'library', 'textbook', 'dictionary', 'graduate', 'major', 'lecture', 'grade']),
    ('employment', 'Employment & Career', '취업·직장', ['job', 'work', 'company', 'office', 'salary', 'career', 'hire', 'interview', 'resume', 'boss', 'colleague', 'employee', 'overtime', 'retire', 'transfer', 'promotion', 'staff', 'factory', 'occupation']),
    ('relationships', 'Relationships & Social Life', '인간관계·교류', ['friend', 'love', 'trust', 'promise', 'invite', 'greet', 'apologize', 'consult', 'partner', 'neighbor', 'acquaintance', 'marriage', 'respect', 'polite', 'kind', 'conversation', 'contact', 'gift', 'party']),
    ('emotions', 'Emotions & Psychology', '감정·심리', ['happy', 'sad', 'angry', 'anxious', 'worry', 'surprise', 'joy', 'fear', 'regret', 'hope', 'lonely', 'proud', 'shame', 'stress', 'relief', 'mood', 'feeling', 'emotion', 'mental', 'psychology', 'heart']),
    ('health', 'Health & Medicine', '건강·의료', ['health', 'hospital', 'doctor', 'nurse', 'medicine', 'sick', 'illness', 'disease', 'fever', 'pain', 'injury', 'headache', 'cold', 'body', 'sleep', 'diet', 'treatment', 'symptom', 'recovery', 'allergy']),
    ('sports', 'Sports & Recreation', '스포츠·여가', ['sport', 'game', 'match', 'team', 'player', 'win', 'lose', 'practice', 'exercise', 'swim', 'run', 'ball', 'gym', 'stadium', 'coach', 'score', 'record', 'hobby', 'outdoor', 'camp']),
    ('technology', 'Technology & Computing', '기술·컴퓨팅', ['computer', 'internet', 'software', 'app', 'data', 'digital', 'network', 'system', 'device', 'machine', 'program', 'code', 'screen', 'smartphone', 'email', 'online', 'algorithm', 'security', 'robot', 'engineering']),
    ('science', 'Science & Nature', '과학·자연', ['science', 'experiment', 'research', 'theory', 'physics', 'chemistry', 'biology', 'energy', 'atom', 'cell', 'planet', 'climate', 'environment', 'nature', 'weather', 'animal', 'plant', 'forest', 'earth', 'hypothesis']),
    ('mathematics', 'Mathematics & Logic', '수학·논리', ['number', 'math', 'calculate', 'count', 'ratio', 'percent', 'average', 'probability', 'statistics', 'proof', 'theorem', 'formula', 'equation', 'logic', 'angle', 'measure', 'total', 'quantity', 'fraction', 'graph']),
    ('economics', 'Economics & Finance', '경제·금융', ['economy', 'market', 'price', 'cost', 'budget', 'profit', 'loss', 'bank', 'money', 'tax', 'trade', 'invest', 'finance', 'currency', 'yen', 'inflation', 'demand', 'supply', 'income', 'debt', 'payment']),
    ('politics', 'Politics, Law & Society', '정치·법률·사회', ['politics', 'government', 'law', 'policy', 'election', 'vote', 'citizen', 'society', 'public', 'rights', 'duty', 'court', 'crime', 'police', 'diplomacy', 'treaty', 'reform', 'parliament', 'welfare', 'nation']),
    ('religion', 'Religion, Philosophy & Ethics', '종교·철학·윤리', ['religion', 'shrine', 'temple', 'buddhism', 'shinto', 'god', 'pray', 'faith', 'spirit', 'soul', 'ethics', 'moral', 'philosophy', 'virtue', 'sacred', 'ritual', 'monk', 'church', 'belief', 'meditation']),
    ('culture', 'Culture, Arts & Media', '문화·예술·미디어', ['culture', 'art', 'music', 'movie', 'literature', 'novel', 'poem', 'history', 'tradition', 'festival', 'museum', 'theater', 'painting', 'song', 'dance', 'news', 'broadcast', 'publish', 'drama', 'anime']),
    ('academic', 'Academic & Research Discourse', '학술·연구 담화', ['thesis', 'paper', 'scholar', 'evidence', 'argument', 'analysis', 'conclusion', 'premise', 'method', 'evaluate', 'compare', 'criterion', 'abstract', 'concept', 'cite', 'debate', 'literature', 'discipline', 'hypothesis', 'objective']),
    ('professional', 'Professional & Institutional', '전문·비즈니스', ['contract', 'proposal', 'negotiation', 'client', 'meeting', 'report', 'deadline', 'approval', 'management', 'organization', 'regulation', 'compliance', 'department', 'presentation', 'document', 'schedule', 'formal', 'honorific', 'humble']),
]
