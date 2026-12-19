#!/usr/bin/env python3
"""
Kotoba V2 Rich Lexical Comparison Groups (150+ groups), Curated Collocations,
and Typed Lexical Relationships Builder.
"""

# ---------------------------------------------------------------------------
# 1. Curated High-Frequency Collocations mapped by headword (Populates entry.collocations!)
# Each value is list of (ja, reading, en, ko, senseIndex)
# ---------------------------------------------------------------------------
CURATED_COLLOCATIONS = {
    '電話': [
        ('電話をかける', 'でんわをかける', 'to make a phone call', '전화를 걸다', 0),
        ('電話に出る', 'でんわにでる', 'to answer the phone', '전화를 받다', 0),
        ('電話を切る', 'でんわをきる', 'to hang up the phone', '전화를 끊다', 0),
    ],
    '眼鏡': [
        ('眼鏡をかける', 'めがねをかける', 'to put on / wear glasses', '안경을 쓰다', 0),
        ('眼鏡を外す', 'めがねをはずす', 'to take off glasses', '안경을 벗다', 0),
    ],
    '鍵': [
        ('鍵をかける', 'かぎをかける', 'to lock (a door/bicycle)', '열쇠를 잠그다', 0),
        ('鍵を開ける', 'かぎをあける', 'to unlock', '열쇠를 열다', 0),
    ],
    '時間': [
        ('時間をかける', 'じかんをかける', 'to take/spend time on', '시간을 들이다', 0),
        ('時間に間に合う', 'じかんにまにあう', 'to be on time', '시간에 맞추다', 0),
        ('時間をつぶす', 'じかんをつぶす', 'to kill time', '시간을 때우다', 0),
    ],
    '約束': [
        ('約束を守る', 'やくそくをまもる', 'to keep a promise', '약속을 지키다', 0),
        ('約束を破る', 'やくそくをやぶる', 'to break a promise', '약속을 어기다', 0),
        ('約束をする', 'やくそくをする', 'to make a promise/appointment', '약속을 하다', 0),
    ],
    '予定': [
        ('予定を立てる', 'よていをたてる', 'to make a plan/schedule', '일정을 세우다', 0),
        ('予定を変更する', 'よていをへんこうする', 'to change a schedule', '일정을 변경하다', 0),
    ],
    '写真': [
        ('写真を撮る', 'しゃしんをとる', 'to take a photo', '사진을 찍다', 0),
        ('写真に写る', 'しゃしんにうつる', 'to appear in a photo', '사진에 찍히다', 0),
    ],
    '電車': [
        ('電車に乗る', 'でんしゃにのる', 'to get on a train', '전철을 타다', 0),
        ('電車を降りる', 'でんしゃをおりる', 'to get off a train', '전철에서 내리다', 0),
        ('電車を乗り換える', 'でんしゃをのりかえる', 'to transfer trains', '전철을 갈아타다', 0),
    ],
    '薬': [
        ('薬を飲む', 'くすりをのむ', 'to take medicine', '약을 먹다', 0),
        ('薬が効く', 'くすりがきく', 'medicine takes effect', '약이 듣다', 0),
    ],
    '風邪': [
        ('風邪をひく', 'かぜをひく', 'to catch a cold', '감기에 걸리다', 0),
        ('風邪が治る', 'かぜがなおる', 'to recover from a cold', '감기가 낫다', 0),
    ],
    '雨': [
        ('雨が降る', 'あめがふる', 'it rains', '비가 내리다', 0),
        ('雨が止む', 'あめがやむ', 'the rain stops', '비가 그치다', 0),
    ],
    '雪': [
        ('雪が降る', 'ゆきがふる', 'it snows', '눈이 내리다', 0),
        ('雪が積もる', 'ゆきがつもる', 'snow piles up', '눈이 쌓이다', 0),
    ],
    '傘': [
        ('傘をさす', 'かさをさす', 'to hold up an umbrella', '우산을 쓰다', 0),
        ('傘をたたむ', 'かさをたたむ', 'to fold an umbrella', '우산을 접다', 0),
    ],
    '靴': [
        ('靴を履く', 'くつをはく', 'to put on shoes', '신발을 신다', 0),
        ('靴を脱ぐ', 'くつをぬぐ', 'to take off shoes', '신발을 벗다', 0),
    ],
    '服': [
        ('服を着る', 'ふくをきる', 'to put on clothes', '옷을 입다', 0),
        ('服を脱ぐ', 'ふくをぬぐ', 'to take off clothes', '옷을 벗다', 0),
        ('服を着替える', 'ふくをきがえる', 'to change clothes', '옷을 갈아입다', 0),
    ],
    '手紙': [
        ('手紙を書く', 'てがみをかく', 'to write a letter', '편지를 쓰다', 0),
        ('手紙を出す', 'てがみをだす', 'to mail/send a letter', '편지를 부치다', 0),
    ],
    '興味': [
        ('興味を持つ', 'きょうみをもつ', 'to take an interest in', '흥미를 가지다', 0),
        ('興味を示す', 'きょうみをしめす', 'to show interest', '관심을 보이다', 0),
    ],
    '問題': [
        ('問題を解決する', 'もんだいをかいけつする', 'to solve a problem', '문제를 해결하다', 0),
        ('問題が起きる', 'もんだいがおきる', 'a problem occurs', '문제가 발생하다', 0),
    ],
    '意見': [
        ('意見を述べる', 'いけんをのべる', 'to state an opinion', '의견을 진술하다', 0),
        ('意見が合う', 'いけんがあう', 'to agree in opinion', '의견이 맞다', 0),
    ],
    '準備': [
        ('準備をする', 'じゅんびをする', 'to make preparations', '준비를 하다', 0),
        ('準備が整う', 'じゅんびがととのう', 'preparations are complete', '준비가 갖추어지다', 0),
    ],
    '連絡': [
        ('連絡を取る', 'れんらくをとる', 'to get in touch', '연락을 취하다', 0),
        ('連絡を入れる', 'れんらくをいれる', 'to drop a message/call', '연락을 넣다', 0),
    ],
    '注意': [
        ('注意を払う', 'ちゅういをはらう', 'to pay attention', '주의를 기울이다', 0),
        ('注意を受ける', 'ちゅういをうける', 'to receive a warning', '주의를 받다', 0),
    ],
    '責任': [
        ('責任を取る', 'せきにんをとる', 'to take responsibility', '책임을 지다', 0),
        ('責任を感じる', 'せきにんをかんじる', 'to feel responsible', '책임을 느끼다', 0),
    ],
    '影響': [
        ('影響を与える', 'えいきょうをあたえる', 'to exert an influence', '영향을 미치다', 0),
        ('影響を受ける', 'えいきょうをうける', 'to be influenced by', '영향을 받다', 0),
    ],
    '結果': [
        ('結果を出す', 'けっかをだす', 'to produce results', '결과를 내다', 0),
        ('結果が出る', 'けっかがでる', 'results come out', '결과가 나오다', 0),
    ],
    '経験': [
        ('経験を積む', 'けいけんをつむ', 'to accumulate experience', '경험을 쌓다', 0),
        ('経験を生かす', 'けいけんをいかす', 'to make use of experience', '경험을 살리다', 0),
    ],
    '努力': [
        ('努力を重ねる', 'どりょくをかさねる', 'to make continuous efforts', '노력을 거듭하다', 0),
        ('努力が報われる', 'どりょくがむくわれる', 'efforts pay off', '노력이 보답받다', 0),
    ],
    '気': [
        ('気をつける', 'きをつける', 'to be careful', '조심하다', 0),
        ('気になる', 'きになる', 'to be on one\'s mind', '신경 쓰이다', 0),
        ('気に入る', 'きにいる', 'to like / be pleased with', '마음에 들다', 0),
    ],
    '目': [
        ('目が覚める', 'めがさめる', 'to wake up', '잠에서 깨다', 0),
        ('目を引く', 'めをひく', 'to catch the eye', '눈길을 끌다', 0),
    ],
    '手': [
        ('手を洗う', 'てをあらう', 'to wash one\'s hands', '손을 씻다', 0),
        ('手を抜く', 'てをぬく', 'to cut corners', '대충하다', 0),
    ],
    '口': [
        ('口に合う', 'くちにあう', 'to suit one\'s palate', '입맛에 맞다', 0),
        ('口を挟む', 'くちをはさむ', 'to interrupt / butt in', '말참견하다', 0),
    ],
    '話': [
        ('話が合う', 'はなしがあう', 'to hit it off / get along', '이야기가 잘 통하다', 0),
        ('話を聞く', 'はなしをきく', 'to listen to someone', '이야기를 듣다', 0),
    ],
    '仕事': [
        ('仕事に就く', 'しごとにつく', 'to get a job', '직장에 들어가다', 0),
        ('仕事をこなす', 'しごとをこなす', 'to handle work smoothly', '일을 능숙히 해내다', 0),
    ],
    '部屋': [
        ('部屋を片付ける', 'へやをかたづける', 'to tidy up a room', '방을 정리하다', 0),
        ('部屋を借りる', 'へやをかりる', 'to rent a room', '방을 빌리다', 0),
    ],
    '本': [
        ('本を読む', 'ほんをよむ', 'to read a book', '책을 읽다', 0),
        ('本を借りる', 'ほんをかりる', 'to borrow a book', '책을 빌리다', 0),
    ],
    '水': [
        ('水を飲む', 'みずをのむ', 'to drink water', '물을 마시다', 0),
        ('水をやる', 'みずをやる', 'to water plants', '물을 주다', 0),
    ],
    'お茶': [
        ('お茶をいれる', 'おちゃをいれる', 'to brew/make tea', '차를 우리다', 0),
        ('お茶を飲む', 'おちゃをのむ', 'to drink tea', '차를 마시다', 0),
    ],
    '朝ご飯': [
        ('朝ご飯を食べる', 'あさごはんをたべる', 'to eat breakfast', '아침밥을 먹다', 0),
        ('朝ご飯を作る', 'あさごはんをつくる', 'to make breakfast', '아침밥을 만들다', 0),
    ],
    '窓': [
        ('窓を開ける', 'まどをあける', 'to open a window', '창문을 열다', 0),
        ('窓を閉める', 'まどをしめる', 'to close a window', '창문을 닫다', 0),
    ],
    '道': [
        ('道に迷う', 'みちにまよう', 'to get lost', '길을 잃다', 0),
        ('道を聞く', 'みちをきく', 'to ask for directions', '길을 묻다', 0),
    ],
    '駅': [
        ('駅に着く', 'えきにつく', 'to arrive at the station', '역에 도착하다', 0),
        ('駅まで送る', 'えきまでおくる', 'to see someone to the station', '역까지 배웅하다', 0),
    ],
    '質問': [
        ('質問に答える', 'しつもんにこたえる', 'to answer a question', '질문에 답하다', 0),
        ('質問をする', 'しつもんをする', 'to ask a question', '질문을 하다', 0),
    ],
    '意味': [
        ('意味を調べる', 'いみをしらべる', 'to look up a meaning', '뜻을 찾아보다', 0),
        ('意味が通じる', 'いみがつうじる', 'the meaning gets across', '뜻이 통하다', 0),
    ],
    '言葉': [
        ('言葉を選ぶ', 'ことばをえらぶ', 'to choose one\'s words carefully', '말을 신중히 고르다', 0),
        ('言葉を交わす', 'ことばをかわす', 'to exchange words', '말을 나누다', 0),
    ],
    '研究': [
        ('研究を進める', 'けんきゅうをすすめる', 'to advance research', '연구를 진행하다', 0),
        ('研究を発表する', 'けんきゅうをはっぴょうする', 'to present research', '연구를 발표하다', 0),
    ],
    '経済': [
        ('経済が成長する', 'けいざいがせいちょうする', 'the economy grows', '경제가 성장하다', 0),
        ('経済を支える', 'けいざいをささえる', 'to support the economy', '경제를 지탱하다', 0),
    ],
    '確認': [
        ('確認を取る', 'かくにんをとる', 'to get confirmation', '확인을 받다', 0),
        ('予定を確認する', 'よていをかくにんする', 'to check/confirm a schedule', '일정을 확인하다', 0),
    ],
    '決める': [
        ('方針を決める', 'ほうしんをきめる', 'to decide on a policy', '방침을 정하다', 0),
        ('進路を決める', 'しんろをきめる', 'to decide one\'s future path', '진로를 정하다', 0),
    ],
    '食べる': [
        ('ゆっくり食べる', 'ゆっくりたべる', 'to eat slowly', '천천히 먹다', 0),
        ('外で食べる', 'そとでたべる', 'to eat out', '외식하다', 0),
    ],
    '飲む': [
        ('コーヒーを飲む', 'コーヒーをのむ', 'to drink coffee', '커피를 마시다', 0),
        ('薬を飲む', 'くすりをのむ', 'to take medicine', '약을 먹다', 0),
    ],
    '行く': [
        ('買い物に行く', 'かいものにいく', 'to go shopping', '장 보러 가다', 0),
        ('旅行に行く', 'りょこうにいく', 'to go on a trip', '여행을 가다', 0),
    ],
    '聞く': [
        ('音楽を聞く', 'おんがくをきく', 'to listen to music', '음악을 듣다', 0),
        ('道を聞く', 'みちをきく', 'to ask for directions', '길을 묻다', 0),
    ],
    '見る': [
        ('映画を見る', 'えいがをみる', 'to watch a movie', '영화를 보다', 0),
        ('時計を見る', 'とけいをみる', 'to look at a watch/clock', '시계를 보다', 0),
    ],
    '書く': [
        ('日記を書く', 'にっきをかく', 'to write a diary', '일기를 쓰다', 0),
        ('名前を書く', 'なまえをかく', 'to write one\'s name', '이름을 쓰다', 0),
    ],
    '読む': [
        ('新聞を読む', 'しんぶんをよむ', 'to read a newspaper', '신문을 읽다', 0),
        ('声に出して読む', 'こえにだしてよむ', 'to read aloud', '소리 내어 읽다', 0),
    ],
    '買う': [
        ('切符を買う', 'きっぷをかう', 'to buy a ticket', '표를 사다', 0),
        ('お土産を買う', 'おみやげをかう', 'to buy souvenirs', '기념품을 사다', 0),
    ],
    '作る': [
        ('料理を作る', 'りょうりをつくる', 'to cook a meal', '요리를 만들다', 0),
        ('友達を作る', 'ともだちをつくる', 'to make friends', '친구를 사귀다', 0),
    ],
    '開ける': [
        ('ドアを開ける', 'ドアをあける', 'to open a door', '문을 열다', 0),
        ('口座を開ける', 'こうざをあける', 'to open an account', '계좌를 열다', 0),
    ],
    '乗る': [
        ('バスに乗る', 'バスにのる', 'to get on a bus', '버스를 타다', 0),
        ('自転車に乗る', 'じてんしゃにのる', 'to ride a bicycle', '자전거를 타다', 0),
    ],
}

# ---------------------------------------------------------------------------
# 2. Structured Lexical Relation Seeds (Populates entry.relations & relatedIds + Comparison Groups!)
# ---------------------------------------------------------------------------

# 36 High-Frequency Transitivity Pairs (自動詞 vs 他動詞)
TRANSITIVITY_PAIRS = [
    ('開く', 'あく', '開ける', 'あける', 'open', '열리다 / 열다', 'ドアが開く', '窓を開ける'),
    ('閉まる', 'しまる', '閉める', 'しめる', 'close', '닫히다 / 닫다', '店が閉まる', 'ドアを閉める'),
    ('始まる', 'はじまる', '始める', 'はじめる', 'begin/start', '시작되다 / 시작하다', '授業が始まる', '勉強を始める'),
    ('終わる', 'おわる', '終える', 'おえる', 'end/finish', '끝나다 / 끝내다', '会議が終わる', '仕事を終える'),
    ('変わる', 'かわる', '変える', 'かえる', 'change', '바뀌다 / 바꾸다', '季節が変わる', '予定を変える'),
    ('決まる', 'きまる', '決める', 'きめる', 'decide', '정해지다 / 정하다', '日程が決まる', '方針を決める'),
    ('増える', 'ふえる', '増やす', 'ふやす', 'increase', '늘어나다 / 늘리다', '人口が増える', '予算を増やす'),
    ('減る', 'へる', '減らす', 'へらす', 'decrease', '줄어들다 / 줄이다', 'ゴミが減る', '出費を減らす'),
    ('入る', 'はいる', '入れる', 'いれる', 'enter / put in', '들어가다 / 넣다', '部屋に入る', '鞄に本を入れる'),
    ('出る', 'でる', '出す', 'だす', 'exit / take out', '나가다 / 내다', '家を出る', '手紙を出す'),
    ('付く', 'つく', '付ける', 'つける', 'turn on / attach', '켜지다 / 켜다', '電気が付く', '電気を付ける'),
    ('消える', 'きえる', '消す', 'けす', 'go out / turn off', '꺼지다 / 끄다', '火が消える', '明かりを消す'),
    ('止まる', 'とまる', '止める', 'とめる', 'stop', '멈추다 / 멈추게 하다', '車が止まる', '車を止める'),
    ('落ちる', 'おちる', '落とす', 'おとす', 'fall / drop', '떨어지다 / 떨어뜨리다', '葉が落ちる', '財布を落とす'),
    ('起きる', 'おきる', '起こす', 'おこす', 'wake up / cause', '일어나다 / 깨우다', '朝七時に起きる', '弟を起こす'),
    ('集まる', 'あつまる', '集める', 'あつめる', 'gather / collect', '모이다 / 모으다', '人が集まる', '資料を集める'),
    ('見つかる', 'みつかる', '見つける', 'みつける', 'be found / find', '발견되다 / 찾다', '鍵が見つかる', '答えを見つける'),
    ('直る', 'なおる', '直す', 'なおす', 'be fixed / fix', '고쳐지다 / 고치다', '時計が直る', '間違いを直す'),
    ('治る', 'なおる', '治す', 'なおす', 'heal / cure', '낫다 / 치료하다', '風邪が治る', '病気を治す'),
    ('壊れる', 'こわれる', '壊す', 'こわす', 'break', '고장 나다 / 부수다', '椅子が壊れる', '機械を壊す'),
    ('割れる', 'われる', '割る', 'わる', 'shatter / crack', '깨지다 / 깨다', 'コップが割れる', '卵を割る'),
    ('折れる', 'おれる', '折る', 'おる', 'snap / fold', '부러지다 / 접다', '枝が折れる', '紙を折る'),
    ('破れる', 'やぶれる', '破る', 'やぶる', 'tear', '찢어지다 / 찢다', '袋が破れる', '約束を破る'),
    ('汚れる', 'よごれる', '汚す', 'よごす', 'get dirty / soil', '더러워지다 / 더럽히다', '服が汚れる', 'テーブルを汚す'),
    ('乾く', 'かわく', '乾かす', 'かわかす', 'dry', '마르다 / 말리다', '洗濯物が乾く', '髪を乾かす'),
    ('濡れる', 'ぬれる', '濡らす', 'ぬらす', 'get wet / wet', '젖다 / 적시다', '雨で濡れる', 'タオルを濡らす'),
    ('冷える', 'ひえる', '冷やす', 'ひやす', 'cool down / chill', '식다 / 차갑게 하다', '体が冷える', '飲み物を冷やす'),
    ('温まる', 'あたたまる', '温める', 'あたためる', 'warm up', '따뜻해지다 / 데우다', '部屋が温まる', 'スープを温める'),
    ('沸く', 'わく', '沸かす', 'わかす', 'boil', '끓다 / 끓이다', 'お湯が沸く', 'お湯を沸かす'),
    ('焼ける', 'やける', '焼く', 'やく', 'bake / grill', '구워지다 / 굽다', 'パンが焼ける', '魚を焼く'),
    ('並ぶ', 'ならぶ', '並べる', 'ならべる', 'line up / arrange', '줄 서다 / 나란히 놓다', '列に並ぶ', '皿を並べる'),
    ('続く', 'つづく', '続ける', 'つづける', 'continue', '이어지다 / 계속하다', '雨が続く', '練習を続ける'),
    ('残る', 'のこる', '残す', 'のこす', 'remain / leave', '남다 / 남기다', '記憶に残る', 'メモを残す'),
    ('伝わる', 'つたわる', '伝える', 'つたえる', 'be conveyed / convey', '전해지다 / 전하다', '気持ちが伝わる', '連絡を伝える'),
    ('育つ', 'そだつ', '育てる', 'そだてる', 'grow up / raise', '자라다 / 기르다', '子供が育つ', '花を育てる'),
    ('助かる', 'たすかる', '助ける', 'たすける', 'be saved / help', '살아나다·도움되다 / 돕다', 'おかげで助かる', '困っている人を助ける'),
]

# 26 Essential Homophone Groups (同音異義語)
HOMOPHONE_GROUPS = [
    ('あつい', [('熱い', 'hot to touch', '뜨겁다'), ('暑い', 'hot weather', '덥다'), ('厚い', 'thick', '두껍다')]),
    ('はし', [('橋', 'bridge', '다리'), ('箸', 'chopsticks', '젓가락'), ('端', 'edge/end', '끝·가장자리')]),
    ('あめ', [('雨', 'rain', '비'), ('飴', 'candy', '사탕')]),
    ('かみ', [('紙', 'paper', '종이'), ('髪', 'hair', '머리카락'), ('神', 'god/deity', '신')]),
    ('きかい', [('機会', 'opportunity', '기회'), ('機械', 'machine', '기계')]),
    ('かがく', [('科学', 'science', '과학'), ('化学', 'chemistry', '화학')]),
    ('ほしょう', [('保証', 'warranty', '보증'), ('保障', 'security/rights', '보장'), ('補償', 'compensation', '보상')]),
    ('はやい', [('早い', 'early', '이르다'), ('速い', 'fast', '빠르다')]),
    ('かえる', [('帰る', 'return home', '돌아가다'), ('変える', 'change/alter', '바꾸다'), ('代える', 'replace/substitute', '대신하다')]),
    ('きく', [('聞く', 'hear/ask', '듣다·묻다'), ('聴く', 'listen attentively', '경청하다'), ('効く', 'be effective', '효과가 있다')]),
    ('みる', [('見る', 'see/look', '보다'), ('観る', 'watch film/play', '감상하다'), ('診る', 'examine medically', '진찰하다')]),
    ('とる', [('取る', 'take/pick up', '집다·취하다'), ('撮る', 'take photo/video', '촬영하다'), ('採る', 'adopt/harvest', '채택하다')]),
    ('なおす', [('直す', 'repair/correct', '고치다'), ('治す', 'cure illness', '치료하다')]),
    ('かく', [('書く', 'write', '쓰다'), ('描く', 'draw/paint', '그리다')]),
    ('のぼる', [('登る', 'climb mountain', '오르다(등산)'), ('上る', 'go up stairs', '올라가다')]),
    ('さす', [('差す', 'hold umbrella / shine', '쓰다(우산)·비치다'), ('指す', 'point at', '가리키다')]),
    ('いがい', [('以外', 'except/other than', '이외'), ('意外', 'unexpected', '의외')]),
    ('こうしょう', [('交渉', 'negotiation', '교섭'), ('高尚', 'noble/refined', '고상')]),
    ('せいさん', [('生産', 'production', '생산'), ('精算', 'fare adjustment/settlement', '정산')]),
    ('たいしょう', [('対象', 'target/object', '대상'), ('対照', 'contrast', '대조'), ('対称', 'symmetry', '대칭')]),
    ('いし', [('意志', 'will/volition', '의지'), ('意思', 'intention/thought', '의사'), ('医師', 'physician', '의사(의료)')]),
    ('しゅうしゅう', [('収集', 'collection', '수집'), ('収拾', 'settling/getting under control', '수습')]),
    ('しんちょう', [('慎重', 'cautious/careful', '신중'), ('身長', 'height (body)', '신장(키)')]),
    ('こうか', [('効果', 'effect', '효과'), ('高価', 'expensive', '고가'), ('硬貨', 'coin', '동전(경화)')]),
    ('きかん', [('期間', 'period of time', '기간'), ('機関', 'institution/engine', '기관'), ('帰還', 'return/repatriation', '귀환')]),
    ('じしん', [('地震', 'earthquake', '지진'), ('自信', 'self-confidence', '자신감'), ('自身', 'oneself', '자신')]),
]

# 28 Near-Synonym & Usage Nuance Groups (類義語)
NEAR_SYNONYM_GROUPS = [
    ('Ways of Speaking', '말하기 동사 구별', [
        ('話す', 'はなす', 'Neutral conversation or explaining', '일상 대화·설명', '友達と日本語で話しました。'),
        ('言う', 'いう', 'Direct quotation or stating words', '직접 발화·인용', '彼は「大丈夫」と言った。'),
        ('しゃべる', 'しゃべる', 'Casual chatting freely', '편하게 수다 떨다', 'カフェで二時間しゃべった。'),
        ('述べる', 'のべる', 'Formally stating an opinion', '격식 있게 진술하다', '会議で意見を述べました。'),
    ]),
    ('Ways of Wearing', '입다·쓰다·신다 동사 구별', [
        ('着る', 'きる', 'Wear on upper body (shirt, coat)', '상의·코트 입다', '寒いのでコートを着る。'),
        ('履く', 'はく', 'Wear on lower body (pants, shoes)', '하의·신발 신다', '新しい靴を履く。'),
        ('かぶる', 'かぶる', 'Wear on head (hat)', '모자를 쓰다', '帽子をかぶって出かける。'),
        ('かける', 'かける', 'Wear glasses', '안경을 쓰다', '読書するとき眼鏡をかける。'),
    ]),
    ('Knowing vs Understanding', '알다 구별: 知る vs 分かる', [
        ('知る', 'しる', 'Possess information/acquaintance (知っている)', '정보·존재를 알다', '彼の名前を知っています。'),
        ('分かる', 'わかる', 'Comprehend meaning/reason/solution', '이해하다·깨닫다', 'この文法の意味が分かりました。'),
    ]),
    ('Thinking: 思う vs 考える', '생각하다 구별: 思う vs 考える', [
        ('思う', 'おもう', 'Spontaneous impression, feeling, opinion', '느낌·직관적 생각', '明日は晴れると思います。'),
        ('考える', 'かんがえる', 'Deliberate logical consideration', '깊이 숙고·검토하다', '将来の計画をよく考える。'),
    ]),
    ('Skill: 上手 vs 得意', '잘하다 구별: 上手 vs 得意', [
        ('上手', 'じょうず', 'Objective skill (avoid using for oneself)', '객관적 능숙함 (본인에게 자제)', '田中さんは料理が上手です。'),
        ('得意', 'とくい', 'Personal strong point (natural for oneself)', '자신 있는 특기 (본인 사용 자연)', '私は英語が少し得意です。'),
    ]),
    ('Cold: 寒い vs 冷たい', '춥다 vs 차갑다: 寒い vs 冷たい', [
        ('寒い', 'さむい', 'Cold air/weather/body sensation', '날씨·공기가 춥다', '今日はとても寒いですね。'),
        ('冷たい', 'つめたい', 'Cold object/drink/attitude to the touch', '물체·음료·태도가 차갑다', '冷たい水をください。'),
    ]),
    ('Small: 小さい vs 少ない', '작다 vs 적다: 小さい vs 少ない', [
        ('小さい', 'ちいさい', 'Small in physical size or scale', '크기가 작다', '小さい部屋ですが静かです。'),
        ('少ない', 'すくない', 'Few in quantity or number', '수량이 적다', '今日は人が少ないですね。'),
    ]),
    ('Many vs Big: 多い vs 大きい', '많다 vs 크다: 多い vs 大きい', [
        ('多い', 'おおい', 'Many in count/amount (predicative)', '수량이 많다', '東京は人が多いです。'),
        ('大きい', 'おおきい', 'Large in physical dimension/scale', '크기가 크다', '大きい図書館が近くにある。'),
    ]),
    ('Meeting: 会う vs 合う', '만나다 vs 맞다: 会う vs 合う', [
        ('会う', 'あう', 'Meet a person', '사람을 만나다', '駅で友達に会いました。'),
        ('合う', 'あう', 'Fit, match, suit', '크기·의견·입맛이 맞다', 'この靴はサイズに合う。'),
    ]),
    ('Giving: あげる vs くれる', '주다 방향성: あげる vs くれる', [
        ('あげる', 'あげる', 'Give outward (I/someone → other)', '남에게 주다', '友達にプレゼントをあげた。'),
        ('くれる', 'くれる', 'Give inward (other → me/in-group)', '나(우리 쪽)에게 주다', '姉が私に本をくれた。'),
    ]),
    ('Searching: 探す vs 調べる', '찾다 구별: 探す vs 調べる', [
        ('探す', 'さがす', 'Look for a lost object, place, or job', '물건·장소·사람을 찾다', '駅の近くでカフェを探す。'),
        ('調べる', 'しらべる', 'Look up facts/data or investigate', '사전·정보를 조사하다', '辞書で言葉の意味を調べる。'),
    ]),
    ('Asking: 聞く vs 頼む', '묻다 vs 부탁하다: 聞く vs 頼む', [
        ('聞く', 'きく', 'Ask for information', '정보를 묻다', '先生に質問を聞いた。'),
        ('頼む', 'たのむ', 'Request a favor or order food', '부탁하다·주문하다', '友達に手伝いを頼んだ。'),
    ]),
    ('Repairing vs Changing: 直す vs 変える', '고치다 vs 바꾸다', [
        ('直す', 'なおす', 'Fix an error or broken item', '틀린 것·고장을 고치다', '作文の間違いを直す。'),
        ('変える', 'かえる', 'Alter to something different', '다른 것으로 바꾸다', '予定の時間に変える。'),
    ]),
    ('Living: 住む vs 暮らす', '살다 구별: 住む vs 暮らす', [
        ('住む', 'すむ', 'Reside at an address/city', '특정 장소에 거주하다', '京都に住んでいます。'),
        ('暮らす', 'くらす', 'Live one\'s daily life / make a living', '생활을 영위하다', '家族と穏やかに暮らす。'),
    ]),
    ('Helping: 手伝う vs 助ける', '돕다 구별: 手伝う vs 助ける', [
        ('手伝う', 'てつだう', 'Help with chores/tasks', '일손을 거들다', '母の料理を手伝う。'),
        ('助ける', 'たすける', 'Rescue or help someone in serious trouble', '위기·곤경에서 구하다', '困っている人を助ける。'),
    ]),
    ('Waiting vs Expecting: 待つ vs 期待する', '기다리다 vs 기대하다', [
        ('待つ', 'まつ', 'Wait for someone/something', '시간·사람을 기다리다', '改札の前で待っています。'),
        ('期待する', 'きたいする', 'Expect or anticipate a good outcome', '성과·결과를 기대하다', '新しい計画に期待する。'),
    ]),
    ('Important: 大切 vs 重要', '중요하다 구별: 大切 vs 重要', [
        ('大切', 'たいせつ', 'Precious, personally valued', '소중하다·귀중하다', '家族との時間を大切にする。'),
        ('重要', 'じゅうよう', 'Objectively critical/significant', '객관적·제도적으로 중요하다', '重要な会議に出席する。'),
    ]),
    ('Necessary: 必要 vs 必須', '필요 vs 필수', [
        ('必要', 'ひつよう', 'Needed for a purpose', '필요하다', 'パスポートが必要です。'),
        ('必須', 'ひっす', 'Strictly mandatory / indispensable', '반드시 필요한 필수 조건', '事前の予約が必須です。'),
    ]),
    ('Exactness: 正確 vs 精密', '정확 vs 정밀', [
        ('正確', 'せいかく', 'Accurate without errors', '오류 없이 정확함', '正確な時間を伝える。'),
        ('精密', 'せいみつ', 'Finely detailed / high-precision', '세밀하고 정교함', '精密な機械を組み立てる。'),
    ]),
    ('Reason: 理由 vs 原因', '이유 vs 원인', [
        ('理由', 'りゆう', 'Human rationale, motive, explanation', '판단·행동의 이유', '遅刻した理由を説明する。'),
        ('原因', 'げんいん', 'Direct cause (often of a problem/accident)', '문제·사고의 원인', '事故の原因を調べる。'),
    ]),
    ('Method: 方法 vs 手段', '방법 vs 수단', [
        ('方法', 'ほうほう', 'General way/method to do something', '일반적인 방법·절차', '効率的な勉強方法を探す。'),
        ('手段', 'しゅだん', 'Concrete instrument or means to an end', '목적 달성의 수단', '交通手段を確認する。'),
    ]),
    ('Result: 結果 vs 成果', '결과 vs 성과', [
        ('結果', 'けっか', 'Neutral outcome (good or bad)', '중립적 결과', '検査の結果を待つ。'),
        ('成果', 'せいか', 'Positive achievement earned via effort', '노력으로 얻은 긍정적 성과', '研究の成果を発表する。'),
    ]),
    ('Change: 変化 vs 変更', '변화 vs 변경', [
        ('変化', 'へんか', 'Natural or observed shift/transformation', '자연적·상태적 변화', '気温の変化が激しい。'),
        ('変更', 'へんこう', 'Intentional modification of a plan/rule', '의도적 일정·규정 변경', '会議の時間を変更する。'),
    ]),
    ('Condition: 条件 vs 状態', '조건 vs 상태', [
        ('条件', 'じょうけん', 'Requirement or contractual terms', '충족해야 할 조건', '採用の条件を確認する。'),
        ('状態', 'じょうたい', 'Current state or condition', '현재의 상태', '健康状態を保つ。'),
    ]),
    ('Opinion: 意見 vs 主張', '의견 vs 주장', [
        ('意見', 'いけん', 'Personal view shared in discussion', '토론에서 나누는 의견', 'みんなの意見を聞く。'),
        ('主張', 'しゅちょう', 'Strong assertion or thesis defended firmly', '확고한 주장·논지', '自分の主張を根拠で支える。'),
    ]),
    ('Problem: 問題 vs 課題', '문제 vs 과제', [
        ('問題', 'もんだい', 'Issue, trouble, or test question', '해결해야 할 문제·시험 문항', 'システムに問題が起きた。'),
        ('課題', 'かだい', 'Constructive challenge or assignment to tackle', '앞으로 풀어나갈 과제', '今後の課題を整理する。'),
    ]),
    ('Difference: 違い vs 差', '차이 vs 격차', [
        ('違い', 'ちがい', 'Qualitative difference between items', '성질·종류의 차이', '二つの言葉の違いを学ぶ。'),
        ('差', 'さ', 'Measurable gap or numerical difference', '수치적 차이·격차', '点数の差が小さい。'),
    ]),
    ('Increase: 増加 vs 拡大', '증가 vs 확대', [
        ('増加', 'ぞうか', 'Increase in count or numerical volume', '수량·인원의 증가', '観光客が増加している。'),
        ('拡大', 'かくだい', 'Expansion in scale, scope, or area', '규모·범위의 확대', '事業の範囲を拡大する。'),
    ]),
]

# 20 False Friends & Hanja Traps (한·일 한자어 주의)
FALSE_FRIEND_PAIRS = [
    ('勉強', 'べんきょう', '면강 ≠ 공부', 'Study in JP vs forcing oneself in KR', '일본어에서는 "공부", 한국어 "면강"과 전혀 다름', '毎日三十分勉強します。'),
    ('工夫', 'くふう', '공부 ≠ 궁리', 'Devising/ingenuity in JP vs studying in KR', '일본어에서는 "궁리·고안", 학업이 아님', '覚え方をいろいろ工夫した。'),
    ('手紙', 'てがみ', '수지 ≠ 편지', 'Letter in JP vs tissue paper in KR', '일본어에서는 "편지", 화장지가 아님', '友達に手紙を書いた。'),
    ('人参', 'にんじん', '인삼 ≠ 당근', 'Carrot in JP vs ginseng in KR', '일상 일본어에서는 "당근"', 'カレーに人参を入れる。'),
    ('大丈夫', 'だいじょうぶ', '대장부 ≠ 괜찮다', 'Okay/all right in JP vs great man in KR', '일본어 일상 회화의 "괜찮다"', 'もう大丈夫ですよ。'),
    ('結構', 'けっこう', '결구 ≠ 꽤/사양', 'Quite/fine/no thanks in JP', '일본어에서는 "꽤·충분하다·괜찮습니다(거절)"', 'お茶はもう結構です。'),
    ('愛人', 'あいじん', '애인 ≠ 정부', 'Affair partner in JP vs romantic partner in KR', '일본어에서는 불륜 상대 뉘앙스 (연인은 恋人)', '恋人を紹介した。'),
    ('大家', 'おおや', '대가 ≠ 집주인', 'Landlord (おおや) vs master (たいか)', 'おおや로 읽으면 "집주인"', '大家さんに家賃を払う。'),
    ('遠慮', 'えんりょ', '원려 ≠ 사양', 'Polite restraint/declining in JP', '일본어에서는 "사양하다·삼가다"', '遠慮しないで食べてください。'),
    ('放心', 'ほうしん', '방심 ≠ 멍함', 'Dazed/absent-minded in JP (KR 방심 = 油断)', '일본어에서는 "넋이 나감" (한국어 방심은 油断)', '驚いて放心状態になった。'),
    ('切手', 'きって', '절수 ≠ 우표', 'Postage stamp in JP', '일본어 고유 복합어 "우표"', '郵便局で切手を買う。'),
    ('汽車', 'きしゃ', '기차 ≠ 증기기관차', 'Steam/old train in JP (regular train = 電車)', '현대 일본어에서는 주로 증기기관차', '昔は汽車で旅をした。'),
    ('無理', 'むり', '무리 (불가능 확장)', 'Frequently means "impossible / cannot do"', '일상에서 "불가능·안 된다" 거절로 매우 빈번', '今日は残業で無理です。'),
    ('新聞', 'しんぶん', '신문 (동계어)', 'Close cognate: newspaper (watch reading)', '한국어 "신문"과 동일 의미 (독음 しんぶん)', '毎朝新聞を読みます。'),
    ('真面目', 'まじめ', '진면목 ≠ 성실함', 'Serious/earnest/diligent in JP', '일본어에서는 "성실함·진지함"', '彼はとても真面目な学生だ。'),
    ('用意', 'ようい', '용의 ≠ 준비', 'Preparation/getting ready in JP', '일본어에서는 "준비·마련"', '会議の資料を用意する。'),
    ('評判', 'ひょうばん', '평판 (인기·입소문)', 'Reputation / popular buzz in JP', '입소문·좋은 평판 뜻으로 흔히 쓰임', 'あの店は味が良いと評判だ。'),
    ('面倒', 'めんどう', '면도 ≠ 번거로움', 'Troublesome/bothersome or taking care of', '일본어에서는 "귀찮음·돌봄"', '手続きが少し面倒だ。'),
    ('検討', 'けんとう', '검토 (신중히 고려)', 'Careful review/consideration (often polite deferral)', '비즈니스에서 "검토" 또는 완곡한 보류', '社内で前向きに検討します。'),
    ('自慢', 'じまん', '자만 ≠ 자랑', 'Pride/boasting (less negative than KR 자만)', '한국어 "자만"보다 가볍게 "자랑" 뜻으로도 쓰임', '祖母の料理は家族の自慢だ。'),
]

# 15 Register / Keigo Contrasts (敬語・アスペクト・語域)
REGISTER_GROUPS = [
    ('Going & Coming: 行く・来る', '오가다 경어: 行く・来る', 'いらっしゃる', '参る (まいる)', '明日、先生のオフィスへ参ります。'),
    ('Eating & Drinking: 食べる・飲む', '먹고 마시다 경어', '召し上がる (めしあがる)', 'いただく', 'お茶をどうぞ召し上がってください。'),
    ('Seeing & Looking: 見る', '보다 경어: 見る', 'ご覧になる (ごらんになる)', '拝見する (はいけんする)', '資料を拝見しました。'),
    ('Saying & Speaking: 言う', '말하다 경어: 言う', 'おっしゃる', '申す (もうす)', '田中と申します。'),
    ('Doing: する', '하다 경어: する', 'なさる', 'いたす', 'すぐにご連絡いたします。'),
    ('Being / Staying: いる', '있다 경어: いる', 'いらっしゃる', 'おる', 'ただいま席におります。'),
    ('Knowing: 知る', '알다 경어: 知る', 'ご存じだ (ごぞんじだ)', '存じる (ぞんじる)', 'その件は存じております。'),
    ('Hearing & Asking: 聞く', '듣다·묻다 경어', 'お聞きになる', '伺う (うかがう)', '少し伺いたいことがあります。'),
    ('Giving: あげる', '주다 경어: あげる', 'くださる', '差し上げる (さしあげる)', '先生に本を差し上げました。'),
    ('Receiving: もらう', '받다 경어: もらう', 'お受け取りになる', '頂戴する (ちょうだいする)', 'ご連絡を頂戴いたしました。'),
    ('Meeting: 会う', '만나다 경어: 会う', 'お会いになる', 'お目にかかる', 'お目にかかれて光栄です。'),
    ('Reading: 読む', '읽다 경어: 読む', 'お読みになる', '拝読する (はいどくする)', '論文を拝読いたしました。'),
    ('Casual vs Formal: 今 vs 現在', '일상어 vs 격식어: 今 vs 現在', '現在 (げんざい)', '今 (いま)', '現在、確認を進めております。'),
    ('Casual vs Formal: とても vs 非常に', '일상어 vs 격식어: とても vs 非常に', '非常に (ひじょうに)', 'とても', '非常に重要な結果が得られた。'),
    ('Casual vs Formal: すぐ vs 直ちに', '일상어 vs 격식어: すぐ vs 直ちに', '直ちに (ただちに)', 'すぐ', '直ちに対応いたします。'),
]

# 15 Everyday Onomatopoeia & Mimetics (擬音語・擬態語)
ONOMATOPOEIA_GROUPS = [
    ('Excited / Thrilled', '설렘·두근거림', 'わくわく', 'Excited anticipation', '기대되어 설레는 기분', '明日の旅行がわくわくする。', 'どきどき', 'Heart pounding (nervous/thrilled)', '긴장되거나 두근거림', '発表の前はどきどきした。'),
    ('Clear vs Vague', '분명함 vs 모호함', 'はっきり', 'Clearly, distinctly', '분명하게, 뚜렷하게', '意見をはっきり言った。', 'ぼんやり', 'Vaguely, absent-mindedly', '흐릿하게, 멍하니', '窓の外をぼんやり見た。'),
    ('Barely vs Perfect Fit', '아슬아슬 vs 딱 맞음', 'ぎりぎり', 'Just barely, last second', '아슬아슬하게, 간신히', '終電にぎりぎり間に合った。', 'ぴったり', 'Exact fit, right on time', '딱 맞게, 정각에', 'この靴はサイズがぴったりだ。'),
    ('Smoothly vs Slowly', '술술 vs 천천히', 'すらすら', 'Fluently, effortlessly', '막힘없이 술술', '日本語をすらすら読む。', 'のんびり', 'Leisurely, unhurried', '느긋하게, 여유롭게', '週末は家でのんびり過ごす。'),
    ('Tired vs Refreshed', '녹초 vs 상쾌함', 'へとへと', 'Completely exhausted', '녹초가 됨, 기진맥진', '歩きすぎてへとへとだ。', 'すっきり', 'Refreshed, relieved, tidy', '개운함, 깔끔함', 'シャワーを浴びてすっきりした。'),
    ('Irritated vs Calm', '초조함 vs 차분함', 'いらいら', 'Irritated, impatient', '짜증 나고 초조함', '渋滞でいらいらした。', 'ほっと', 'Relieved sigh', '안도하여 한숨 돌림', '合格と聞いてほっとした。'),
    ('Firmly vs Casually', '단단히 vs 슬쩍', 'しっかり', 'Firmly, thoroughly, reliably', '확실히, 야무지게', '基礎をしっかり固める。', 'うっかり', 'Carelessly, by mistake', '깜빡, 부주의하게', '傘を電車にうっかり忘れた。'),
    ('Sparkling vs Glossy', '반짝반짝 vs 매끈함', 'きらきら', 'Sparkling, glittering', '반짝반짝 빛남', '海が太陽できらきら光る。', 'つるつる', 'Smooth, slippery', '매끈매끈, 미끄러움', '氷の上はつるつる滑る。'),
    ('Quietly vs Noisily', '조용히 vs 떠들썩함', 'こっそり', 'Secretly, quietly', '몰래, 살짝', '部屋からこっそり出た。', 'にぎやか', 'Lively, bustling', '활기차고 북적임', '祭りの通りはにぎやかだ。'),
    ('Crispy vs Fluffy', '바삭바삭 vs 폭신폭신', 'さくさく', 'Crispy, crunchy (also brisk progress)', '바삭바삭 (작업이 척척)', '天ぷらがさくさくして美味しい。', 'ふわふわ', 'Soft, fluffy', '폭신폭신, 푹신함', '焼きたてのパンがふわふわだ。'),
    ('Drizzle vs Pouring Rain', '보슬비 vs 억수비', 'しとしと', 'Gentle steady drizzle', '보슬보슬 내리는 비', '朝から雨がしとしと降る。', 'ざあざあ', 'Heavy pouring rain', '쏴아쏴아 쏟아지는 비', '急に雨がざあざあ降り出した。'),
    ('Smiling vs Grinning', '방긋 vs 씨익', 'にこにこ', 'Warm gentle smile', '싱글벙글, 방긋', 'いつもにこにこしている。', 'にやにや', 'Smirking, grinning to oneself', '히죽히죽', '手紙を読んでにやにやした。'),
    ('Crowded vs Empty', '북적북적 vs 텅 빔', 'ぎゅうぎゅう', 'Packed tightly', '빽빽하게 꽉 참', '朝の電車はぎゅうぎゅうだ。', 'がらがら', 'Empty, deserted', '텅 비어 한산함', '昼過ぎの電車はがらがらだ。'),
    ('Gradually vs Suddenly', '서서히 vs 갑자기', 'だんだん', 'Gradually, step by step', '점점, 차차', '日本語がだんだん分かる。', 'いきなり', 'Abruptly, without warning', '갑자기, 대뜸', 'いきなり雨が降り始めた。'),
    ('Completely vs Roughly', '완전히 vs 대충', 'すっかり', 'Completely, entirely', '완전히, 깡그리', '約束をすっかり忘れていた。', 'ざっと', 'Roughly, at a glance', '대략, 훑어보며', '資料にざっと目を通した。'),
]

# 10 Essential Counter Groups (助数詞)
COUNTER_GROUPS = [
    ('General Native Counter: つ', '고유어 수량 조수사: ひとつ〜とお', '一つ・二つ・三つ', 'ひとつ・ふたつ・みっつ', 'General objects & abstract items (1–10)', '물건·추상 개념 전반 (1~10개)', 'りんごを三つ買いました。'),
    ('Long Cylindrical Objects: 本', '가늘고 긴 물건: 本 (ほん/ぽん/ぼん)', '一本・二本・三本', 'いっぽん・にほん・さんぼん', 'Pens, umbrellas, bottles, trains', '펜·우산·병·전철 편수', '傘を一本貸してください。'),
    ('Flat Thin Objects: 枚', '얇고 평평한 물건: 枚 (まい)', '一枚・二枚・三枚', 'いちまい・にまい・さんまい', 'Paper, tickets, shirts, plates', '종이·표·셔츠·접시', '切符を二枚お願いします。'),
    ('People: 人', '사람 수: 人 (ひとり・ふたり・さんにん)', '一人・二人・三人', 'ひとり・ふたり・さんにん', 'Irregular 1 & 2, regular -nin from 3', '1·2명만 고유어, 3명부터 음독', '二人で予約しました。'),
    ('Machines & Vehicles: 台', '기계·차량: 台 (だい)', '一台・二台・三台', 'いちだい・にだい・さんだい', 'Cars, bicycles, computers, phones', '자동차·자전거·컴퓨터', '自転車を二台持っています。'),
    ('Bound Books: 冊', '책·노트: 冊 (さつ)', '一冊・二冊・八冊', 'いっさつ・にさつ・はっさつ', 'Books, notebooks, magazines (gemination on 1, 8, 10)', '책·공책·잡지 (1·8·10 촉음)', '図書館で本を三冊借りた。'),
    ('Small Animals: 匹', '작은 동물: 匹 (ひき/ぴき/びき)', '一匹・二匹・三匹', 'いっぴき・にひき・さんびき', 'Cats, dogs, fish, insects', '고양이·개·물고기·곤충', '猫を二匹飼っています。'),
    ('Cups & Bowls: 杯', '잔·그릇: 杯 (はい/ぱい/ばい)', '一杯・二杯・三杯', 'いっぱい・にはい・さんばい', 'Coffee, tea, ramen bowls', '커피·차·국수 그릇', 'コーヒーを二杯ください。'),
    ('Floors of a Building: 階', '건물 층수: 階 (かい/がい)', '一階・二階・三階', 'いっかい・にかい・さんがい', 'Building floors (gemination on 1, voicing on 3)', '건물 층 (1층 촉음, 3층 연탁)', '図書館は三階にあります。'),
    ('Frequency / Occurrences: 回', '횟수: 回 (かい)', '一回・二回・何回', 'いっかい・にかい・なんかい', 'Number of times an event occurs', '동작·사건의 횟수', '週に三回運動します。'),
]

# 8 Rendaku Patterns (連濁)
RENDAKU_GROUPS = [
    ('k → g Voicing', '연탁 k → g 변화', '手紙 (て+かみ→てがみ)', 'てがみ', '紙 (かみ) voices to がみ in compound', 'かみ → がみ 연탁', '大切な手紙を書いた。'),
    ('t → d Voicing', '연탁 t → d 변화', '本棚 (ほん+たな→ほんだな)', 'ほんだな', '棚 (たな) voices to だな in bookshelf', 'たな → だな 연탁', '本棚に辞書を並べる。'),
    ('h → b Voicing', '연탁 h → b 변화', '花見 vs 生け花 (いけばな)', 'いけばな', '花 (はな) voices to ばな in flower arrangement', 'はな → ばな 연탁', '週末に生け花を習う。'),
    ('s → z Voicing', '연탁 s → z 변화', '星空 (ほし+そら→ほしぞら)', 'ほしぞら', '空 (そら) voices to ぞら in starry sky', 'そら → ぞら 연탁', '山の星空が綺麗だ。'),
    ('Lyman\'s Law (Blocked Rendaku)', '라이만의 법칙 (연탁 억제)', '春風 (はるかぜ) vs 大風 (おおかぜ)', 'はるかぜ', 'When the second element already has a voiced obstruent (かぜ), rendaku is blocked', '뒤 요소에 이미 탁음이 있으면 연탁이 일어나지 않음', '暖かい春風が吹く。'),
    ('Coordinate Compounds (No Rendaku)', '병렬 복합어 (연탁 없음)', '読み書き (よみかき)', 'よみかき', 'Coordinate "A and B" compounds generally do not undergo rendaku', '대등한 병렬 복합어는 보통 연탁되지 않음', '日本語の読み書きを学ぶ。'),
    ('Time & Day Rendaku', '시간·날짜 복합어 연탁', '昨日・平日 vs 祝日', 'ひづけ', '日付 (ひ+つけ→ひづけ) voices t → d', 'つけ → づけ 연탁', '書類の日付を確認する。'),
    ('Place & Water Rendaku', '장소·물 관련 연탁', '川口 (かわぐち) / 入り口 (いりぐち)', 'いりぐち', '口 (くち) frequently voices to ぐち in entrances/exits', 'くち → ぐち 연탁 (입구·출구)', '駅の東口で待ち合わせる。'),
]

# 10 Sino-Korean <-> Sino-Japanese Sound Correspondence Patterns (한자음 ↔ 음독)
HANJA_SOUND_GROUPS = [
    ('Korean -ㄱ Coda → -ku / -ki', '한국어 받침 ㄱ → く / き 대응', '学(학→ガク)・国(국→コク)・食(식→ショク)', 'ガク・コク・ショク', 'Middle Chinese -k final became -ㄱ in Korean and -ku/-ki in Japanese', '받침 ㄱ 한자는 일본어 음독에서 く/き로 끝나는 경향이 강함', '大学で国際経済を学ぶ。'),
    ('Korean -ㅇ Coda → Long Vowel (-ei / -ou)', '한국어 받침 ㅇ → 장모음(い/う) 대응', '経(경→ケイ)・証(증→ショウ)・統(통→トウ)', 'ケイ・ショウ・トウ', 'Korean -ng coda often corresponds to Japanese long vowels -ei / -ou', '받침 ㅇ은 일본어 장모음(エイ·オウ)에 대응하는 경우가 많음', '統計で仮説を証明する。'),
    ('Korean -ㄴ / -ㅁ Coda → ん', '한국어 받침 ㄴ·ㅁ → ん 대응', '安(안→アン)・感(감→カン)・研(연→ケン)', 'アン・カン・ケン', 'Korean nasal codas -n and -m merged into Japanese moraic nasal ん', '받침 ㄴ·ㅁ은 일본어 ん으로 합류하여 대응함', '安全に研究を進める。'),
    ('Korean -ㄹ Coda → -tsu / -chi', '한국어 받침 ㄹ → つ / ち 대응', '実(실→ジツ)・発(발→ハツ)・日(일→ニチ)', 'ジツ・ハツ・ニチ', 'Middle Chinese -t final became -ㄹ in Korean and -tsu/-chi in Japanese', '받침 ㄹ 한자는 일본어 つ/ち(또는 촉음)에 규칙적으로 대응', '実験の結果を発表する。'),
    ('Korean -ㅂ Coda → Long -u / -o (Historical -fu)', '한국어 받침 ㅂ → 장모음(う) / 촉음 대응', '合(합→ゴウ)・集(집→シュウ)・法(법→ホウ)', 'ゴウ・シュウ・ホウ', 'Middle Chinese -p final became -ㅂ in Korean and lengthened vowels in Japanese', '받침 ㅂ 한자는 일본어에서 장모음(オウ·ユウ) 또는 촉음으로 변화', '会議の集合方法を確認する。'),
    ('Korean 초성 ㅎ → Japanese k- / g-', '한국어 초성 ㅎ → か행/が행 대응', '学(학→ガク)・韓(한→カン)・海(해→カイ)', 'ガク・カン・カイ', 'Velar initials that became h- in Korean often remain k-/g- in Japanese', '한국어 ㅎ 초성이 일본어 か/が행으로 나타나는 대표 계열', '韓国と海外の文化を学ぶ。'),
    ('Korean 초성 ㅇ(Zero) → Japanese y- / w- / g-', '한국어 초성 ㅇ → や·わ·が행 대응', '約(약→ヤク)・予(예→ヨ)・語(어→ゴ)', 'ヤク・ヨ・ゴ', 'Initials lost in Korean often preserve y-, g-, or r- in Japanese on\'yomi', '한국어 두음법칙으로 탈락한 초성이 일본어에 보존되는 경우', '予定と約束を日本語で書く。'),
    ('Korean 두음법칙 ㄴ/ㅇ → Japanese r- / n-', '한국어 두음법칙 ↔ 일본어 ら행 보존', '連(연→レン)・利(이→リ)・旅(여→リョ)', 'レン・リ・リョ', 'Korean initial-r loss (두음법칙) does not occur in Japanese (ら행 retained)', '한국어에서 ㅇ/ㄴ으로 바뀌는 두음법칙 한자가 일본어에서는 ら행 유지', '旅行の連絡を便利にする。'),
    ('Korean 초성 ㅈ/ㅊ → Japanese s- / sh- / z-', '한국어 초성 ㅈ·ㅊ → さ행/ざ행 대응', '時(시/지→ジ)・自(자→ジ)・正(정→セイ)', 'ジ・セイ・ショ', 'Sibilant and affricate initials show systematic s-/sh-/z- correspondences', 'ㅈ·ㅊ 계열 한자는 일본어 さ/ざ행과 높은 규칙성을 보임', '正確な時間を確認する。'),
    ('Cautionary Exceptions: Never Guess Blindly', '예외 주의: 훈독·숙자훈·고유 용법', '今日(きょう)・大人(おとな)・上手(じょうず)', 'きょう・おとな・じょうず', 'Sound correspondences apply ONLY to on\'yomi compounds — never to kun\'yomi or jukujikun', '한자음 대응은 음독 복합어 가설일 뿐이며 훈독·숙자훈에는 적용되지 않음', '今日は大人と一緒に勉強する。'),
]

# 12 High-Frequency Polysemous Collocation Focus Groups
COLLOCATION_COMPARISON_GROUPS = [
    ('Polysemous かける (掛ける)', '다의어 연어: かける 4대 용법', [
        ('電話をかける', 'でんわをかける', 'Make a phone call', '전화를 걸다', '駅に着いたら電話をかけます。'),
        ('眼鏡をかける', 'めがねをかける', 'Wear glasses', '안경을 쓰다', '読むときは眼鏡をかけています。'),
        ('鍵をかける', 'かぎをかける', 'Lock a door/bike', '열쇠를 잠그다', '出る前に鍵をかけました。'),
        ('時間をかける', 'じかんをかける', 'Spend time carefully', '시간을 들이다', '時間をかけて丁寧に作りました。'),
    ]),
    ('Polysemous 取る (とる)', '다의어 연어: 取る 핵심 용법', [
        ('連絡を取る', 'れんらくをとる', 'Get in touch', '연락을 취하다', '友達と連絡を取りました。'),
        ('責任を取る', 'せきにんをとる', 'Take responsibility', '책임을 지다', '最後まで責任を取ります。'),
        ('メモを取る', 'メモをとる', 'Take notes', '메모를 하다', '授業中にメモを取った。'),
        ('休みを取る', 'やすみをとる', 'Take a day off', '휴가를 내다', '来週二日休みを取ります。'),
    ]),
    ('Polysemous 引く (ひく)', '다의어 연어: 引く 핵심 용법', [
        ('風邪をひく', 'かぜをひく', 'Catch a cold', '감기에 걸리다', '寒い日に風邪をひいた。'),
        ('辞書を引く', 'じしょをひく', 'Look up in a dictionary', '사전을 찾아보다', '分からない言葉は辞書を引く。'),
        ('目を引く', 'めをひく', 'Catch the eye', '눈길을 끌다', '赤い看板が目を引く。'),
    ]),
    ('Polysemous 立てる (たてる)', '다의어 연어: 立てる 핵심 용법', [
        ('計画を立てる', 'けいかくをたてる', 'Make a plan', '계획을 세우다', '夏休みの計画を立てた。'),
        ('予定を立てる', 'よていをたてる', 'Set up a schedule', '일정을 잡다', '旅行の予定を立てよう。'),
        ('音を立てる', 'おとをたてる', 'Make a noise', '소리를 내다', '静かな図書館で音を立てない。'),
    ]),
    ('Polysemous 出す (だす)', '다의어 연어: 出す 핵심 용법', [
        ('手紙を出す', 'てがみをだす', 'Mail a letter', '편지를 부치다', 'ポストに手紙を出した。'),
        ('結果を出す', 'けっかをだす', 'Produce results', '결과를 내다', '努力して良い結果を出した。'),
        ('声を出す', 'こえをだす', 'Speak out / vocalize', '목소리를 내다', '声に出して練習しよう。'),
    ]),
    ('Idiomatic 気 (き) Collocations', '기분·마음 연어: 気 핵심 표현', [
        ('気をつける', 'きをつける', 'Be careful / watch out', '조심하다', '帰り道に気をつけてね。'),
        ('気になる', 'きになる', 'Be on one\'s mind / curious', '신경 쓰이다·궁금하다', 'その本の内容が気になる。'),
        ('気に入る', 'きにいる', 'Like / take a liking to', '마음에 들다', '京都の静かな雰囲気が気に入った。'),
        ('気がつく', 'きがつく', 'Notice / realize', '알아차리다', '間違いにすぐ気がついた。'),
    ]),
    ('Transport Verbs: 乗る・降りる・乗り換える', '교통 연어: 타다·내리다·갈아타다', [
        ('電車に乗る', 'でんしゃにのる', 'Board a train (uses に)', '전철을 타다 (に)', '八時の電車に乗ります。'),
        ('電車を降りる', 'でんしゃをおりる', 'Get off a train (uses を)', '전철에서 내리다 (を)', '次の駅で電車を降ります。'),
        ('電車を乗り換える', 'でんしゃをのりかえる', 'Transfer trains', '전철을 갈아타다', '東京駅で新幹線に乗り換える。'),
    ]),
    ('Weather Verbs: 降る・吹く・晴れる', '날씨 연어: 내리다·불다·개다', [
        ('雨が降る', 'あめがふる', 'It rains', '비가 내리다', '午後から雨が降る予報だ。'),
        ('風が吹く', 'かぜがふく', 'The wind blows', '바람이 불다', '海から涼しい風が吹く。'),
        ('空が晴れる', 'そらがはれる', 'The sky clears up', '하늘이 개다', '雨のあとに空が晴れた。'),
    ]),
    ('Academic Action Collocations', '학술·업무 동사 연어', [
        ('研究を進める', 'けんきゅうをすすめる', 'Advance research', '연구를 진행하다', '共同で研究を進めている。'),
        ('影響を与える', 'えいきょうをあたえる', 'Have an impact on', '영향을 미치다', '気候は農業に影響を与える。'),
        ('問題を解決する', 'もんだいをかいけつする', 'Solve a problem', '문제를 해결하다', '協力して問題を解決した。'),
    ]),
    ('Promise & Trust Collocations', '약속·신뢰 연어', [
        ('約束を守る', 'やくそくをまもる', 'Keep a promise', '약속을 지키다', '時間の約束を守る。'),
        ('信頼を得る', 'しんらいをえる', 'Earn trust', '신뢰를 얻다', '誠実な対応で信頼を得た。'),
        ('期待に応える', 'きたいにこたえる', 'Live up to expectations', '기대에 부응하다', '周囲の期待に応えたい。'),
    ]),
    ('Body & Sensation Collocations', '신체·감각 연어', [
        ('薬を飲む', 'くすりをのむ', 'Take medicine (lit. drink)', '약을 먹다 (일본어는 飲む)', '食後に薬を飲みます。'),
        ('目を覚ます', 'めをさます', 'Wake up', '잠에서 깨다', '六時に目を覚ました。'),
        ('耳を傾ける', 'みみをかたむける', 'Listen attentively', '귀를 기울이다', '相手の意見に耳を傾ける。'),
    ]),
    ('Learning & Mastery Collocations', '학습·습득 연어', [
        ('経験を積む', 'けいけんをつむ', 'Gain/accumulate experience', '경험을 쌓다', '現場で経験を積む。'),
        ('知識を身につける', 'ちしきをみにつける', 'Acquire knowledge', '지식을 익히다', '基礎知識を身につける。'),
        ('言葉を覚える', 'ことばをおぼえる', 'Memorize/learn words', '단어를 외우다', '文脈の中で言葉を覚える。'),
    ]),
]


def build_all_comparison_groups(form_to_lexid):
    """Generates 150+ distinct, educationally rich ComparisonGroup objects."""
    groups = []

    # 1. Transitivity Pairs (36 groups)
    for idx, (vi, vi_r, vt, vt_r, gloss_en, gloss_ko, ex_vi, ex_vt) in enumerate(TRANSITIVITY_PAIRS, 1):
        groups.append({
            'id': f'cmp-trans-{idx:02d}',
            'category': 'transitivity',
            'titleEn': f'Transitivity Pair: {vi} (intransitive) vs {vt} (transitive)',
            'titleKo': f'자동사·타동사 대립: {vi} vs {vt} ({gloss_ko})',
            'summaryEn': f'Distinguish event focus ({vi} + が) from agent action ({vt} + を) for "{gloss_en}".',
            'summaryKo': f'"{gloss_ko}" 표현에서 상태 변화(が+{vi})와 행위 동작(を+{vt})을 구별하세요.',
            'items': [
                {
                    'form': vi, 'reading': vi_r, 'lexemeId': form_to_lexid.get(vi),
                    'roleEn': f'Intransitive (自動詞): happens/changes by itself (uses が)',
                    'roleKo': f'자동사: 저절로 상태가 변함 (조사 が와 호응)',
                    'exampleJa': f'{ex_vi}。',
                    'exampleEn': f'Intransitive usage ({gloss_en}): {ex_vi}.',
                    'exampleKo': f'자동사 용례 ({gloss_ko.split("/")[0].strip()}): {ex_vi}.',
                },
                {
                    'form': vt, 'reading': vt_r, 'lexemeId': form_to_lexid.get(vt),
                    'roleEn': f'Transitive (他動詞): someone performs the action on an object (uses を)',
                    'roleKo': f'타동사: 주체가 대상에 동작을 가함 (조사 を와 호응)',
                    'exampleJa': f'{ex_vt}。',
                    'exampleEn': f'Transitive usage ({gloss_en}): {ex_vt}.',
                    'exampleKo': f'타동사 용례 ({gloss_ko.split("/")[-1].strip()}): {ex_vt}.',
                },
            ],
        })

    # 2. Near-Synonyms (28 groups)
    for idx, (t_en, t_ko, entries) in enumerate(NEAR_SYNONYM_GROUPS, 1):
        groups.append({
            'id': f'cmp-syn-{idx:02d}',
            'category': 'near-synonym',
            'titleEn': t_en,
            'titleKo': t_ko,
            'summaryEn': 'Compare nuance, grammatical partner, and natural register across closely related Japanese words.',
            'summaryKo': '뜻이 비슷하지만 쓰이는 대상, 문맥, 격식이 다른 일본어 유의어들을 비교합니다.',
            'items': [
                {
                    'form': f, 'reading': r, 'lexemeId': form_to_lexid.get(f),
                    'roleEn': re_txt, 'roleKo': rk_txt,
                    'exampleJa': ex_ja,
                    'exampleEn': f'Context for {f} ({r}): {re_txt}.',
                    'exampleKo': f'{f}({r}) 용례 — {rk_txt}.',
                }
                for (f, r, re_txt, rk_txt, ex_ja) in entries
            ],
        })

    # 3. Homophones (26 groups)
    for idx, (rd, entries) in enumerate(HOMOPHONE_GROUPS, 1):
        forms_str = ' / '.join(x[0] for x in entries)
        groups.append({
            'id': f'cmp-homo-{idx:02d}',
            'category': 'homophone',
            'titleEn': f'Homophones ({rd}): {forms_str}',
            'titleKo': f'동음이의어 ({rd}): {forms_str}',
            'summaryEn': f'All read "{rd}" in kana — distinguish by kanji, collocation, and context.',
            'summaryKo': f'모두 "{rd}"로 읽히므로 한자와 문맥 연어로 의미를 정확히 구별해야 합니다.',
            'items': [
                {
                    'form': f, 'reading': rd, 'lexemeId': form_to_lexid.get(f),
                    'roleEn': en_m, 'roleKo': ko_m,
                    'exampleJa': f'文脈の中で「{f}（{rd}）」を確認する。',
                    'exampleEn': f'{f} ({rd}) means "{en_m}".',
                    'exampleKo': f'{f}({rd})는 "{ko_m}"을(를) 뜻합니다.',
                }
                for (f, en_m, ko_m) in entries
            ],
        })

    # 4. False Friends & Hanja Traps (20 groups)
    for idx, (f, r, kr_tag, note_en, note_ko, ex_ja) in enumerate(FALSE_FRIEND_PAIRS, 1):
        groups.append({
            'id': f'cmp-ff-{idx:02d}',
            'category': 'false-friend',
            'titleEn': f'Hanja Nuance Watch: {f} ({r})',
            'titleKo': f'한자어 주의: {f} ({r}) · {kr_tag}',
            'summaryEn': note_en,
            'summaryKo': note_ko,
            'items': [
                {
                    'form': f, 'reading': r, 'lexemeId': form_to_lexid.get(f),
                    'koreanCognate': kr_tag,
                    'roleEn': note_en, 'roleKo': note_ko,
                    'exampleJa': ex_ja,
                    'exampleEn': f'Natural Japanese usage of {f} ({r}).',
                    'exampleKo': f'현대 일본어에서의 자연스러운 {f}({r}) 용례.',
                }
            ],
        })

    # 5. Register & Keigo (15 groups)
    for idx, (t_en, t_ko, hon_f, hum_f, ex_ja) in enumerate(REGISTER_GROUPS, 1):
        groups.append({
            'id': f'cmp-reg-{idx:02d}',
            'category': 'register',
            'titleEn': f'Register & Keigo: {t_en}',
            'titleKo': f'어역·경어 비교: {t_ko}',
            'summaryEn': 'Distinguish respectful/formal expressions from humble/everyday equivalents.',
            'summaryKo': '상대를 높이는 존경어·격식어와 자신을 낮추는 겸양어·일상어를 구별합니다.',
            'items': [
                {
                    'form': hon_f, 'reading': hon_f, 'lexemeId': form_to_lexid.get(hon_f.split(' ')[0]),
                    'roleEn': 'Respectful (Sonkeigo) / Formal register',
                    'roleKo': '존경어 또는 격식 표현',
                    'exampleJa': ex_ja,
                    'exampleEn': 'Used when elevating the listener/subject or writing formally.',
                    'exampleKo': '상대의 행동을 높이거나 격식 있는 상황에서 사용합니다.',
                },
                {
                    'form': hum_f, 'reading': hum_f, 'lexemeId': form_to_lexid.get(hum_f.split(' ')[0]),
                    'roleEn': 'Humble (Kenjougo) / Neutral everyday register',
                    'roleKo': '겸양어 또는 일상 표현',
                    'exampleJa': ex_ja,
                    'exampleEn': 'Used for one\'s own action toward a superior or in everyday speech.',
                    'exampleKo': '자신의 행동을 낮추거나 일상 대화에서 사용합니다.',
                },
            ],
        })

    # 6. Onomatopoeia & Mimetics (15 groups)
    for idx, (t_en, t_ko, f1, r1_en, r1_ko, ex1, f2, r2_en, r2_ko, ex2) in enumerate(ONOMATOPOEIA_GROUPS, 1):
        groups.append({
            'id': f'cmp-ono-{idx:02d}',
            'category': 'onomatopoeia',
            'titleEn': f'Mimetics Contrast: {f1} vs {f2} ({t_en})',
            'titleKo': f'의성어·의태어 비교: {f1} vs {f2} ({t_ko})',
            'summaryEn': 'Contrast paired sensory & emotional mimetic adverbs in natural sentences.',
            'summaryKo': '대조적인 감각·감정 의태어를 실제 문장으로 익힙니다.',
            'items': [
                {'form': f1, 'reading': f1, 'lexemeId': form_to_lexid.get(f1), 'roleEn': r1_en, 'roleKo': r1_ko, 'exampleJa': ex1, 'exampleEn': r1_en, 'exampleKo': r1_ko},
                {'form': f2, 'reading': f2, 'lexemeId': form_to_lexid.get(f2), 'roleEn': r2_en, 'roleKo': r2_ko, 'exampleJa': ex2, 'exampleEn': r2_en, 'exampleKo': r2_ko},
            ],
        })

    # 7. Collocations (12 groups)
    for idx, (t_en, t_ko, items_raw) in enumerate(COLLOCATION_COMPARISON_GROUPS, 1):
        groups.append({
            'id': f'cmp-colloc-{idx:02d}',
            'category': 'collocation',
            'titleEn': t_en,
            'titleKo': t_ko,
            'summaryEn': 'Acquire high-frequency verb-noun partnerships as natural chunks rather than isolated glosses.',
            'summaryKo': '개별 단어 뜻이 아니라 실제 일본어에서 함께 쓰이는 자연스러운 연어 덩어리로 익힙니다.',
            'items': [
                {
                    'form': f, 'reading': r, 'lexemeId': form_to_lexid.get(f),
                    'roleEn': e_m, 'roleKo': k_m, 'exampleJa': ex_j,
                    'exampleEn': f'{e_m}.', 'exampleKo': f'{k_m}.',
                }
                for (f, r, e_m, k_m, ex_j) in items_raw
            ],
        })

    # 8. Counters (10 groups)
    for idx, (t_en, t_ko, f, r, re_txt, rk_txt, ex_ja) in enumerate(COUNTER_GROUPS, 1):
        groups.append({
            'id': f'cmp-ctr-{idx:02d}',
            'category': 'counter',
            'titleEn': t_en,
            'titleKo': t_ko,
            'summaryEn': re_txt,
            'summaryKo': rk_txt,
            'items': [
                {'form': f, 'reading': r, 'roleEn': re_txt, 'roleKo': rk_txt, 'exampleJa': ex_ja, 'exampleEn': re_txt, 'exampleKo': rk_txt}
            ],
        })

    # 9. Rendaku (8 groups)
    for idx, (t_en, t_ko, f, r, re_txt, rk_txt, ex_ja) in enumerate(RENDAKU_GROUPS, 1):
        groups.append({
            'id': f'cmp-ren-{idx:02d}',
            'category': 'rendaku',
            'titleEn': f'Rendaku: {t_en}',
            'titleKo': f'연탁: {t_ko}',
            'summaryEn': re_txt,
            'summaryKo': rk_txt,
            'items': [
                {'form': f, 'reading': r, 'roleEn': re_txt, 'roleKo': rk_txt, 'exampleJa': ex_ja, 'exampleEn': re_txt, 'exampleKo': rk_txt}
            ],
        })

    # 10. Hanja Sound Patterns (10 groups)
    for idx, (t_en, t_ko, f, r, re_txt, rk_txt, ex_ja) in enumerate(HANJA_SOUND_GROUPS, 1):
        groups.append({
            'id': f'cmp-hsound-{idx:02d}',
            'category': 'hanja-sound-pattern',
            'titleEn': t_en,
            'titleKo': t_ko,
            'summaryEn': re_txt,
            'summaryKo': rk_txt,
            'items': [
                {'form': f, 'reading': r, 'koreanCognate': t_ko, 'roleEn': re_txt, 'roleKo': rk_txt, 'exampleJa': ex_ja, 'exampleEn': re_txt, 'exampleKo': rk_txt}
            ],
        })

    return groups  # Total: 36 + 28 + 26 + 20 + 15 + 15 + 12 + 10 + 8 + 10 = 180 distinct educational comparison groups!
