#!/usr/bin/env python3
"""
Kotoba V4 — 10 Connected Multi-Episode Immersion Story Series (A1-C1, 50 Episodes):
  Two connected 5-episode journeys per CEFR level with recurring characters,
  recurring target vocabulary, bilingual translations, contextual furigana,
  and deterministically balanced comprehension checks.
"""

from data_curated.immersion_v2 import _tokenize_with_ruby, _shuffle_check

V4_SERIES_META = [
    ('ser:a1-tokyo-week', 'A1', 'daily-life', 'Minji’s First Week in Tokyo', '민지의 도쿄 첫 일주일',
     'Follow Minji as she arrives in Tokyo, opens her transit card, visits a neighborhood cafe, shops at a supermarket, and meets her neighbor.',
     '도쿄에 막 도착한 민지가 교통카드를 만들고 동네 카페·슈퍼마켓·이웃과 교류하는 5부작 입문 스토리.'),
    ('ser:a1-kyoto-trip', 'A1', 'travel', 'First Weekend Trip to Kyoto', '처음 떠나는 교토 주말 여행',
     'Take the Shinkansen to Kyoto, check into a ryokan, visit Kiyomizu-dera, try matcha sweets, and buy souvenirs for friends.',
     '신칸센을 타고 교토 료칸에 묵으며 사찰 산책·말차 디저트·기념품 쇼핑을 즐기는 5부작 여행 스토리.'),
    ('ser:a2-cafe-friends', 'A2', 'people', 'Making Friends at a Neighborhood Cafe', '동네 단골 카페에서 사귄 친구들',
     'Regular visits to a Shimokitazawa coffee shop blossom into friendships, weekend plans, a home dinner invite, and seasonal outings.',
     '시모키타자와 단골 카페에서 시작된 우정, 주말 약속, 집 초대, 계절 나들이를 담은 5부작 일상 스토리.'),
    ('ser:a2-clinic-care', 'A2', 'health', 'Everyday Life & Staying Well in Japan', '일본 생활 적응과 건강 챙기기',
     'Practical A2 living episodes: catching a mild cold, visiting a pharmacy, joining a local gym, cooking healthy Japanese meals, and resting well.',
     '감기 진료, 약국 복약, 동네 체육관 등록, 건강한 일본 가정식 요리까지 담은 5부작 생활 밀착 스토리.'),
    ('ser:b1-kamakura-mystery', 'B1', 'society', 'The Lost Postcard of Kamakura', '가마쿠라의 잃어버린 엽서',
     'A lighthearted B1 five-part mystery: finding an old postcard inside a secondhand bookstore in Kamakura and tracing its story across town.',
     '가마쿠라 헌책방에서 발견한 오래된 엽서의 주인을 마을 곳곳에서 찾아가는 5부작 중급 미스터리 스토리.'),
    ('ser:b1-work-tokyo', 'B1', 'business', 'Starting a New Job in Tokyo', '도쿄 직장 생활 첫 달',
     'Navigate orientation, Hō-Ren-Sō reporting, lunch with teammates, a tricky client email, and celebrating the first completed project.',
     '입사 오리엔테이션, 호렌소 보고, 팀 점심, 거래처 메일 대응, 첫 프로젝트 완수까지의 5부작 직장 스토리.'),
    ('ser:b2-seminar-project', 'B2', 'education', 'University Seminar & Field Research', '일본 대학 세미나와 현장 조사',
     'Prepare a research proposal, conduct interviews with shopkeepers, analyze survey data, handle seminar Q&A, and present conclusions.',
     '연구 제안서 작성, 상점가 인터뷰, 설문 데이터 분석, 세미나 질의응답과 최종 발표까지 5부작 학술 스토리.'),
    ('ser:b2-craft-japan', 'B2', 'society', 'Journeys Through Regional Craft & Culture', '일본 지역 공예와 문화 기행',
     'Explore Kanazawa lacquerware, Seto ceramics, Uji tea farms, Kurashiki indigo dyeing, and how young artisans sustain tradition.',
     '가나자와 칠기, 세토 도자기, 우지 차밭, 구라시키 쪽염색 등 전통을 잇는 장인들을 만나는 5부작 문화 기행.'),
    ('ser:c1-media-society', 'C1', 'society', 'Modern Japan: Society, Cities & Work', '현대 일본의 사회·도시·일하는 방식',
     'Five analytical C1 essays and panel discussions on urban revitalization, demographic shifts, remote work, disaster resilience, and multilingual communities.',
     '지역 재생, 인구 변화, 원격근무, 재난 대응, 다언어 공동체를 다루는 5부작 고급 시사·논설 시리즈.'),
    ('ser:c1-language-mind', 'C1', 'education', 'Language, Nuance & Cross-Cultural Fluency', '언어와 뉘앙스, 경계를 넘는 유창함',
     'Deep C1 readings exploring politeness pragmatics, Hanja lexical bridges, untranslatable mimetics, reading literature, and lifelong language mastery.',
     '경어 화용론, 한자어 브리지, 의태어 감각, 문학 독해, 평생 언어 습득을 성찰하는 5부작 고급 인문 시리즈.'),
]

V4_SERIES_EPISODES = [
    # Series 1: A1 Tokyo Week (5 episodes)
    ('v4ep:a1-01','ser:a1-tokyo-week',1,'A1','narrative','daily-life','東京に着きました','Arriving in Tokyo','도쿄에 도착했습니다',[
        (None,'今日、東京に着きました。新しい生活が始まります。','I arrived in Tokyo today. A new life begins.','오늘 도쿄에 도착했습니다. 새로운 생활이 시작됩니다.'),
        (None,'空港で交通カードを買って、電車に乗りました。','I bought a transit card at the airport and got on the train.','공항에서 교통카드를 사서 전철을 탔습니다.'),
        (None,'駅は大きいですが、案内がとても分かりやすいです。','The station is big, but the signs are very easy to understand.','역은 크지만 안내가 매우 알기 쉽습니다.'),
        (None,'夕方、アパートに着いて少し休みました。','In the evening I arrived at my apartment and rested a little.','저녁에 아파트에 도착해 잠시 쉬었습니다.'),
    ],('Where did Minji buy her transit card?','민지는 교통카드를 어디서 샀나요?',['At the airport','At the apartment','At a supermarket','At a cafe'],['공항에서','아파트에서','슈퍼마켓에서','카페에서'],'空港で交通カードを買って means she bought it at the airport.','空港で交通カードを買って(공항에서 교통카드를 사서)라고 했습니다.')),
    ('v4ep:a1-02','ser:a1-tokyo-week',2,'A1','dialogue','daily-life','近所のコンビニで','At the Neighborhood Konbini','동네 편의점에서',[
        ('店員','いらっしゃいませ。お弁当は温めますか。','Welcome. Would you like the bento heated?','어서 오세요. 도시락 데워 드릴까요?'),
        ('ミンジ','はい、お願いします。それと、このお茶もください。','Yes, please. Also this tea, please.','네, 부탁합니다. 그리고 이 차도 주세요.'),
        ('店員','袋はご利用になりますか。','Will you need a bag?','봉투 필요하신가요?'),
        ('ミンジ','いいえ、袋は大丈夫です。カードで払います。','No, I am fine without a bag. I will pay by card.','아니요, 봉투는 괜찮습니다. 카드로 계산할게요.'),
    ],('How does Minji pay at the convenience store?','민지는 편의점에서 어떻게 결제하나요?',['By card','With coins only','With a coupon','She borrows money'],['카드로','동전만으로','쿠폰으로','돈을 빌려서'],'カードで払います means she pays by card.','カードで払います(카드로 냅니다)라고 했습니다.')),
    ('v4ep:a1-03','ser:a1-tokyo-week',3,'A1','dialogue','food','朝のカフェ','Morning Cafe Visit','아침 카페 방문',[
        ('店員','おはようございます。店内でお召し上がりですか。','Good morning. Are you dining in?','좋은 아침입니다. 매장에서 드시나요?'),
        ('ミンジ','はい、店内で食べます。コーヒーとパンをお願いします。','Yes, I will eat here. Coffee and bread, please.','네, 매장에서 먹을게요. 커피와 빵 부탁합니다.'),
        ('店員','熱いコーヒーですか、冷たいコーヒーですか。','Hot coffee or iced coffee?','따뜻한 커피인가요, 아이스 커피인가요?'),
        ('ミンジ','温かいコーヒーを一杯ください。窓の席に座ります。','One cup of warm coffee, please. I will sit by the window.','따뜻한 커피 한 잔 주세요. 창가 자리에 앉을게요.'),
    ],('Where does Minji sit?','민지는 어디에 앉나요?',['By the window','Outside on the street','At the counter','She takes it home'],['창가 자리에','길 밖에서','카운터에','집으로 포장해 간다'],'窓の席に座ります means she sits at a window seat.','窓の席に座ります(창가 자리에 앉습니다)라고 했습니다.')),
    ('v4ep:a1-04','ser:a1-tokyo-week',4,'A1','narrative','daily-life','スーパーで買い物','Shopping at the Supermarket','슈퍼마켓 장보기',[
        (None,'午後、駅の近くのスーパーへ行きました。','In the afternoon I went to the supermarket near the station.','오후에 역 근처 슈퍼에 갔습니다.'),
        (None,'りんごを三つと、卵を六個買いました。','I bought three apples and six eggs.','사과 세 개와 달걀 여섯 개를 샀습니다.'),
        (None,'野菜も新鮮で、値段もあまり高くありませんでした。','The vegetables were fresh too, and the prices were not very expensive.','채소도 신선하고 가격도 그다지 비싸지 않았습니다.'),
        (None,'今夜は家で温かいスープを作ります。','Tonight I will make warm soup at home.','오늘 밤에는 집에서 따뜻한 수프를 만들 겁니다.'),
    ],('How many eggs did Minji buy?','민지는 달걀을 몇 개 샀나요?',['Six eggs','Three eggs','Ten eggs','Two eggs'],['여섯 개','세 개','열 개','두 개'],'卵を六個(ろっこ) means six eggs.','卵を六個(ろっこ, 여섯 개) 샀습니다.')),
    ('v4ep:a1-05','ser:a1-tokyo-week',5,'A1','dialogue','people','隣の部屋の人','Meeting the Next-Door Neighbor','옆집 이웃과의 인사',[
        ('ミンジ','こんにちは。昨日引っ越してきたミンジです。よろしくお願いします。','Hello. I am Minji, who moved in yesterday. Nice to meet you.','안녕하세요. 어제 이사 온 민지입니다. 잘 부탁드립니다.'),
        ('田中','初めまして、田中です。ようこそ！何か困ったことがあったら言ってくださいね。','Nice to meet you, I am Tanaka. Welcome! Please tell me if you need anything.','처음 뵙겠습니다, 다나카입니다. 환영해요! 곤란한 일이 있으면 말씀해 주세요.'),
        ('ミンジ','ありがとうございます。これ、韓国のお菓子です。どうぞ。','Thank you. These are Korean sweets. Please have them.','감사합니다. 이건 한국 과자예요. 드세요.'),
        ('田中','わあ、嬉しいです！これから仲良くしましょう。','Wow, I am so glad! Let us get along well from now on.','와, 기쁘네요! 앞으로 친하게 지내요.'),
    ],('What gift does Minji bring to Tanaka?','민지가 다나카 씨에게 건넨 선물은 무엇인가요?',['Korean sweets','A potted plant','Green tea','A towel'],['한국 과자','화분','녹차','수건'],'これ、韓国のお菓子です means Korean sweets.','韓国のお菓子(한국 과자)를 건넸습니다.')),

    # Series 2: A1 Kyoto Trip (5 episodes)
    ('v4ep:a1-06','ser:a1-kyoto-trip',1,'A1','narrative','travel','新幹線で京都へ','Taking the Shinkansen to Kyoto','신칸센으로 교토 가기',[
        (None,'土曜日の朝、東京駅から新幹線に乗りました。','On Saturday morning I boarded the Shinkansen from Tokyo Station.','토요일 아침, 도쿄역에서 신칸센을 탔습니다.'),
        (None,'窓側の席から綺麗な富士山が見えました。','From the window seat I could see a beautiful Mount Fuji.','창가 좌석에서 아름다운 후지산이 보였습니다.'),
        (None,'駅弁を食べながら、二時間ほどで京都に着きました。','While eating a station bento, I arrived in Kyoto in about two hours.','에키벤을 먹으며 두 시간쯤 만에 교토에 도착했습니다.'),
        (None,'空気が涼しくて、気持ちがいい朝です。','The air is cool and it is a pleasant morning.','공기가 시원해서 기분 좋은 아침입니다.'),
    ],('What did the traveler see from the window seat?','창가 좌석에서 무엇이 보였나요?',['Mount Fuji','The Pacific Ocean','Kyoto Tower','A snowstorm'],['후지산','태평양','교토 타워','눈보라'],'窓側の席から綺麗な富士山が見えました.','창가에서 아름다운 후지산이 보였습니다.')),
    ('v4ep:a1-07','ser:a1-kyoto-trip',2,'A1','dialogue','travel','旅館のチェックイン','Checking Into a Ryokan','료칸 체크인',[
        ('スタッフ','いらっしゃいませ。ご予約のお名前をお願いします。','Welcome. Your reservation name, please.','어서 오세요. 예약하신 성함을 부탁드립니다.'),
        ('ミンジ','ミンジです。二泊予約しています。','Minji. I booked for two nights.','민지입니다. 2박 예약했습니다.'),
        ('スタッフ','はい、確認できました。夕食は六時と七時、どちらがよろしいですか。','Yes, confirmed. Would you prefer dinner at 6 or 7?','네, 확인되었습니다. 저녁 식사는 6시와 7시 중 어느 쪽이 좋으신가요?'),
        ('ミンジ','七時でお願いします。温泉も楽しみにしています。','7 o’clock, please. I am looking forward to the hot spring too.','7시로 부탁합니다. 온천도 기대하고 있습니다.'),
    ],('What time does Minji choose for dinner?','민지는 저녁 식사를 몇 시로 골랐나요?',['7 o’clock','6 o’clock','8 o’clock','No dinner'],['7시','6시','8시','저녁 안 먹음'],'七時でお願いします means 7 o’clock please.','七時でお願いします(7시로 부탁합니다)라고 했습니다.')),
    ('v4ep:a1-08','ser:a1-kyoto-trip',3,'A1','narrative','travel','静かなお寺の道','Walking to a Quiet Temple','조용한 사찰 길 산책',[
        (None,'午後、古いお寺までゆっくり歩きました。','In the afternoon I walked slowly to an old temple.','오후에 오래된 절까지 천천히 걸었습니다.'),
        (None,'道の両側に小さな店がたくさん並んでいます。','Many small shops line both sides of the street.','길 양쪽에 작은 가게들이 많이 늘어서 있습니다.'),
        (None,'お寺の庭は緑が豊かで、とても静かでした。','The temple garden was rich with greenery and very quiet.','절의 정원은 초록이 우거지고 매우 조용했습니다.'),
        (None,'写真を何枚か撮って、しばらく座って休みました。','I took a few photos and sat resting for a while.','사진을 몇 장 찍고 잠시 앉아 쉬었습니다.'),
    ],('How was the temple garden described?','사찰 정원은 어떻게 묘사되었나요?',['Lush green and very quiet','Crowded and noisy','Closed for repairs','Covered in snow'],['초록이 우거지고 매우 조용했다','붐비고 시끄러웠다','수리 중이라 닫혔다','눈으로 덮였다'],'緑が豊かで、とても静かでした.','초록이 풍부하고 매우 조용했습니다.')),
    ('v4ep:a1-09','ser:a1-kyoto-trip',4,'A1','dialogue','food','抹茶の甘味処','At a Matcha Sweet Shop','말차 디저트 카페에서',[
        ('店員','お待たせしました。抹茶と和菓子のセットです。','Thank you for waiting. Here is the matcha and traditional sweets set.','기다리셨습니다. 말차와 화과자 세트입니다.'),
        ('ミンジ','わあ、きれいですね！写真を撮ってもいいですか。','Wow, how pretty! May I take a photo?','와, 정말 예쁘네요! 사진 찍어도 될까요?'),
        ('店員','はい、どうぞ！甘さ控えめで食べやすいですよ。','Yes, go ahead! It is mildly sweet and easy to enjoy.','네, 그러세요! 단맛이 은은해서 먹기 좋아요.'),
        ('ミンジ','本当ですね。少し苦い抹茶とよく合います。','It really is! It pairs wonderfully with the slightly bitter matcha.','정말이네요. 약간 쌉쌀한 말차와 아주 잘 어울려요.'),
    ],('How does the sweet pair with the matcha?','화과자는 말차와 어떤 조화를 이루나요?',['Mild sweetness pairs well with slightly bitter matcha','Too spicy for tea','Very salty','Served frozen'],['은은한 단맛이 쌉쌀한 말차와 잘 어울린다','너무 맵다','아주 짜다','얼려서 나온다'],'甘さ控えめ(mildly sweet) pairs well with 少し苦い抹茶.','은은한 단맛이 쌉쌀한 말차와 잘 어울린다고 했습니다.')),
    ('v4ep:a1-10','ser:a1-kyoto-trip',5,'A1','dialogue','travel','お土産を選ぶ','Choosing Kyoto Souvenirs','교토 기념품 고르기',[
        ('ミンジ','すみません、友達へのお土産を探しています。おすすめは何ですか。','Excuse me, I am looking for souvenirs for friends. What do you recommend?','저기요, 친구에게 줄 기념품을 찾고 있어요. 추천 상품이 뭔가요?'),
        ('店員','こちらの抹茶クッキーが人気ですよ。一箱八百円です。','These matcha cookies are popular. One box is 800 yen.','이 말차 쿠키가 인기예요. 한 상자에 800엔입니다.'),
        ('ミンジ','いいですね！三箱ください。','That sounds great! Three boxes, please.','좋네요! 세 상자 주세요.'),
        ('店員','ありがとうございます。また京都へお越しくださいね。','Thank you. Please visit Kyoto again!','감사합니다. 다음에 또 교토에 놀러 오세요.'),
    ],('How many boxes of matcha cookies does Minji buy?','민지는 말차 쿠키를 몇 상자 샀나요?',['Three boxes','One box','Five boxes','Two boxes'],['세 상자','한 상자','다섯 상자','두 상자'],'三箱ください means three boxes please.','三箱ください(세 상자 주세요)라고 했습니다.')),

    # Series 3: A2 Cafe Friends (5 episodes)
    ('v4ep:a2-01','ser:a2-cafe-friends',1,'A2','dialogue','people','下北沢の小さなカフェ','A Small Cafe in Shimokitazawa','시모키타자와의 작은 카페',[
        ('店主','いらっしゃいませ。いつものブレンドでよろしいですか。','Welcome. Your usual house blend today?','어서 오세요. 평소 드시는 블렌드로 드릴까요?'),
        ('ミンジ','はい、お願いします。このお店は落ち着くので毎週来てしまいます。','Yes, please. This shop is so relaxing that I end up coming every week.','네, 부탁합니다. 이 가게는 마음이 편안해져서 매주 오게 돼요.'),
        ('ケン','あ、すみません、その本面白いんですか。僕も気になっていたんです。','Oh excuse me, is that book interesting? I have been curious about it too.','아 실례지만 그 책 재미있나요? 저도 궁금해하던 책이라서요.'),
        ('ミンジ','はい、文章が優しくて読みやすいですよ。','Yes, the writing is gentle and easy to read.','네, 문장이 부드러워서 읽기 좋아요.'),
    ],('Why does Ken start talking to Minji?','켄이 민지에게 말을 건 이유는 무엇인가요?',['He was curious about the book she was reading','He wanted to borrow a charger','He worked at the cafe','He asked for train directions'],['민지가 읽던 책이 궁금해서','충전기를 빌리려고','카페 직원이라서','전철 길을 물으려고'],'その本面白いんですか。僕も気になっていたんです.','읽던 책에 관심이 있어서 말을 걸었습니다.')),
    ('v4ep:a2-02','ser:a2-cafe-friends',2,'A2','dialogue','people','週末の約束','Making Weekend Plans','주말 약속 잡기',[
        ('ケン','今週の日曜日、近くに古本市があるんですが、よかったら一緒に行きませんか。','There is a secondhand book fair nearby this Sunday—would you like to go together?','이번 주 일요일에 근처에서 헌책 장터가 열리는데 괜찮으면 같이 갈래요?'),
        ('ミンジ','わあ、ぜひ行きたいです！何時ごろがいいですか。','Wow, I would love to go! Around what time works best?','와, 꼭 가고 싶어요! 몇 시쯤이 좋을까요?'),
        ('ケン','午前中の方が空いているので、十時に駅前の改札で待ち合わせしましょうか。','Mornings are less crowded, so shall we meet at 10 at the station ticket gate?','오전이 덜 붐비니까 10시에 역 앞 개찰구에서 만날까요?'),
        ('ミンジ','分かりました。楽しみにしています！','Got it. I am looking forward to it!','알겠습니다. 기대되네요!'),
    ],('Why does Ken suggest meeting in the morning?','켄이 오전에 만나자고 제안한 이유는 무엇인가요?',['It is less crowded in the morning','The fair closes at noon','Rain is forecast for afternoon','He works in the evening'],['오전이 덜 붐벼서','정오에 끝나서','오후에 비 예보가 있어서','저녁에 일이 있어서'],'午前中の方が空いているので means because it is less crowded in the morning.','오전 쪽이 한산해서(空いている) 10시에 만나자고 했습니다.')),
    ('v4ep:a2-03','ser:a2-cafe-friends',3,'A2','narrative','daily-life','雨の日の古本市','A Rainy-Day Book Fair','비 오는 날의 헌책 장터',[
        (None,'日曜日の朝、雨がポツポツ降り始めましたが、古本市は屋根の下で開かれていました。','On Sunday morning raindrops started falling, yet the book fair was held under a roof.','일요일 아침 비가 뚝뚝 내리기 시작했지만 장터는 지붕 아래에서 열렸습니다.'),
        (None,'棚に懐かしい写真集や小説がずらりと並んでいます。','Nostalgic photo books and novels lined the shelves in rows.','선반에 정겨운 사진집과 소설이 즐비하게 늘어서 있습니다.'),
        (None,'ケンさんのおすすめで、京都の古い地図の本を手に取りました。','On Ken’s recommendation, I picked up a book of old Kyoto maps.','켄 씨의 추천으로 교토 옛 지도 책을 집어 들었습니다.'),
        (None,'帰り道に二人で温かいラーメンを食べて、体がポカポカになりました。','On the way back we ate warm ramen together and warmed right up.','돌아오는 길에 둘이 따뜻한 라멘을 먹어 몸이 포근해졌습니다.'),
    ],('What book did Minji pick up?','민지가 고른 책은 무엇인가요?',['A book of old Kyoto maps','A French cookbook','A comic volume','A travel phrasebook'],['교토 옛 지도 책','프랑스 요리책','만화책','여행 회화책'],'京都の古い地図の本を手に取りました.','교토의 옛 지도 책을 집어 들었습니다.')),
    ('v4ep:a2-04','ser:a2-cafe-friends',4,'A2','dialogue','food','ホームパーティー','Dinner at Ken’s Apartment','친구 집 저녁 초대',[
        ('ミンジ','お邪魔します！ほんの気持ちですが、手作りのケーキを持ってきました。','Excuse me for intruding! It is a small token, I brought a homemade cake.','실례합니다! 작은 성의지만 직접 만든 케이크를 가져왔어요.'),
        ('ケン','わあ、ありがとう！今日は友達のユイさんも来ているよ。','Wow, thank you! My friend Yui is here today too.','와, 고마워요! 오늘 친구 유이 씨도 와 있어요.'),
        ('ユイ','初めまして！ミンジさんのこと、ケンさんから聞いていました。','Nice to meet you! I heard about you from Ken.','처음 뵙겠습니다! 켄 씨한테 민지 씨 이야기 많이 들었어요.'),
        ('ミンジ','嬉しいです。お料理、とてもいい匂いがしますね！','I am glad. The cooking smells wonderful!','기쁘네요. 요리에서 정말 좋은 냄새가 나요!'),
    ],('What did Minji bring to the home dinner?','민지가 친구 집 저녁 모임에 가져간 것은 무엇인가요?',['A homemade cake','Bottled wine','Fresh flowers','Sushi rolls'],['직접 만든 케이크','와인','꽃다발','초밥'],'手作りのケーキを持ってきました means homemade cake.','직접 만든 케이크(手作りのケーキ)를 가져왔습니다.')),
    ('v4ep:a2-05','ser:a2-cafe-friends',5,'A2','narrative','people','公園のピクニック','Autumn Picnic in Yoyogi Park','요요기 공원의 가을 피크닉',[
        (None,'秋晴れの土曜日、三人で代々木公園へピクニックに行きました。','On a crisp autumn Saturday, the three of us went for a picnic in Yoyogi Park.','쾌청한 가을 토요일, 셋이 요요기 공원으로 피크닉을 갔습니다.'),
        (None,'爽やかな風が吹いて、木の葉が赤や黄色に色づいています。','A refreshing breeze blew, and the tree leaves had turned red and yellow.','상쾌한 바람이 불고 나뭇잎이 빨갛고 노랗게 물들어 있습니다.'),
        (None,'おにぎりを食べながら、次の連休に鎌倉へ行こうと話が盛り上がりました。','While eating rice balls, we excitedly planned to visit Kamakura on the next long weekend.','주먹밥을 먹으며 다음 연휴에 가마쿠라에 가자는 이야기로 분위기가 무르익었습니다.'),
        (None,'最初は少し不安だった東京生活も、今ではすっかり楽しくなりました。','Tokyo life, which felt a little anxious at first, has now become completely enjoyable.','처음에는 조금 불안했던 도쿄 생활도 이제는 완전히 즐거워졌습니다.'),
    ],('Where do the friends plan to go on the next long weekend?','친구들이 다음 연휴에 가기로 이야기한 곳은 어디인가요?',['Kamakura','Hokkaido','Okinawa','Nagoya'],['가마쿠라','홋카이도','오키나와','나고야'],'次の連休に鎌倉へ行こうと話が盛り上がりました.','다음 연휴에 가마쿠라에 가자고 이야기했습니다.')),

    # Series 4: A2 Clinic & Everyday Wellness (5 episodes)
    ('v4ep:a2-06','ser:a2-clinic-care',1,'A2','dialogue','health','季節の変わり目の風邪','Catching a Seasonal Cold','환절기 감기',[
        ('ミンジ','昨日から寒気がして、頭が少しズキズキ痛みます。','Since yesterday I have felt chills and my head aches with a throb.','어제부터 오한이 나고 머리가 약간 지끈지끈 아파요.'),
        ('医師','季節の変わり目は体調を崩しやすいですからね。熱を測りましょう。','It is easy to lose one’s physical condition when seasons change. Let us take your temperature.','환절기에는 컨디션이 무너지기 쉬우니까요. 체온을 재 봅시다.'),
        ('ミンジ','朝は三十七度五分ありました。薬のアレルギーはありません。','This morning it was 37.5 degrees. I have no drug allergies.','아침에는 37.5도였어요. 약물 알레르기는 없습니다.'),
        ('医師','軽い風邪ですね。水分をたっぷり取って、ゆっくり休んでください。','It is a mild cold. Drink plenty of fluids and rest well.','가벼운 감기네요. 수분을 충분히 섭취하고 푹 쉬세요.'),
    ],('What was Minji’s temperature in the morning?','민지의 아침 체온은 몇 도였나요?',['37.5°C','39.0°C','36.2°C','38.8°C'],['37.5도','39.0도','36.2도','38.8도'],'三十七度五分 means 37.5 degrees Celsius.','三十七度五分(37.5도)라고 했습니다.')),
    ('v4ep:a2-07','ser:a2-clinic-care',2,'A2','dialogue','health','薬局での説明','Instructions at the Pharmacy','약국에서의 복약 안내',[
        ('薬剤師','こちらのお薬は一日三回、食後に水で飲んでください。','Please take this medicine three times a day with water after meals.','이 약은 하루 세 번, 식후에 물과 함께 드세요.'),
        ('ミンジ','分かりました。飲んだ後、眠くなることはありますか。','Understood. Might it make me sleepy after taking it?','알겠습니다. 먹고 나서 졸릴 수 있나요?'),
        ('薬剤師','少し眠気が出ることがあるので、大事な作業の前は気をつけてくださいね。','It can cause mild drowsiness, so be careful before important tasks.','약간 졸음이 올 수 있으니 중요한 작업 전에는 주의해 주세요.'),
        ('ミンジ','丁寧に教えていただき、ありがとうございます。','Thank you for explaining so carefully.','친절하게 알려 주셔서 감사합니다.'),
    ],('How often should Minji take the medicine?','약은 하루에 몇 번 복용해야 하나요?',['Three times a day after meals','Once before bed','Twice before breakfast','Every hour'],['하루 세 번 식후에','취침 전 한 번','아침 전 두 번','매시간'],'一日三回、食後に飲んでください.','하루 세 번, 식후에 복용하라고 안내했습니다.')),
    ('v4ep:a2-08','ser:a2-clinic-care',3,'A2','narrative','food','体に優しいおかゆ','Cooking Gentle Rice Porridge','속이 편한 죽 끓이기',[
        (None,'家に帰ってから、生姜と卵を入れた温かいおかゆを作りました。','After getting home, I made warm rice porridge with ginger and egg.','집에 돌아와서 생강과 달걀을 넣은 따뜻한 죽을 끓였습니다.'),
        (None,'味付けは塩だけであっさり仕上げましたが、とても美味しかったです。','I finished the seasoning lightly with just salt, and it was delicious.','간은 소금만으로 담백하게 맞췄는데 정말 맛있었습니다.'),
        (None,'薬を飲んで早めに布団に入ると、朝までぐっすり眠れました。','After taking medicine and getting into bed early, I slept soundly until morning.','약을 먹고 일찍 이불에 들어가니 아침까지 푹 잘 수 있었습니다.'),
        (None,'翌朝には熱も下がって、気分がすっかり軽くなりました。','By the next morning my fever had gone down and I felt completely lighter.','다음 날 아침에는 열도 내리고 기분이 한결 가벼워졌습니다.'),
    ],('What ingredients did Minji add to the porridge?','민지가 죽에 넣은 재료는 무엇인가요?',['Ginger and egg','Spicy chili and beef','Cheese and butter','Green tea powder'],['생강과 달걀','고추와 소고기','치즈와 버터','녹차 가루'],'生姜と卵を入れた温かいおかゆ means warm porridge with ginger and egg.','생강(生姜)과 달걀(卵)을 넣었습니다.')),
    ('v4ep:a2-09','ser:a2-clinic-care',4,'A2','dialogue','health','地域のスポーツセンター','Joining the Local Sports Center','동네 체육관 등록하기',[
        ('ミンジ','健康を保つために、週に二回くらい運動を始めたいのですが。','To stay healthy, I would like to start exercising about twice a week.','건강을 유지하려고 일주일에 두 번쯤 운동을 시작하고 싶은데요.'),
        ('受付','こちらは区民の方なら一回四百円でジムもプールも利用できますよ。','If you are a ward resident, you can use both the gym and pool for 400 yen per visit.','구민이시면 1회 400엔으로 헬스장과 수영장 모두 이용하실 수 있어요.'),
        ('ミンジ','それは助かりますね！室内用の靴は必要ですか。','That is very helpful! Are indoor shoes required?','정말 좋네요! 실내용 운동화가 필요한가요?'),
        ('受付','はい、トレーニング室では必ず履き替えてくださいね。','Yes, please always change into them in the training room.','네, 트레이닝실에서는 꼭 갈아 신어 주세요.'),
    ],('How much does one visit cost for ward residents?','구민 기준 1회 이용 요금은 얼마인가요?',['400 yen','4,000 yen','1,500 yen','Free'],['400엔','4,000엔','1,500엔','무료'],'一回四百円 means 400 yen per visit.','1회 400엔으로 이용 가능합니다.')),
    ('v4ep:a2-10','ser:a2-clinic-care',5,'A2','narrative','health','朝の散歩習慣','Building a Morning Walk Habit','아침 산책 습관 만들기',[
        (None,'それから毎朝二十分だけ、川沿いの道を歩く習慣をつけました。','Since then I built a habit of walking along the riverside path for just twenty minutes every morning.','그 뒤로 매일 아침 20분씩 강변 길을 걷는 습관을 들였습니다.'),
        (None,'川の水が朝日にキラキラ光って、深呼吸すると頭がすっきりします。','The river water sparkles in the morning sun, and taking a deep breath clears my head.','강물이 아침 햇살에 반짝이고 심호흡을 하면 머리가 개운해집니다.'),
        (None,'小さな習慣でも毎日コツコツ続けると、体力が少しずつ戻ってきます。','Even a small habit, kept up steadily every day, gradually restores stamina.','작은 습관도 매일 꾸준히 이어가면 체력이 조금씩 돌아옵니다.'),
        (None,'健康はすべての学びの土台だと実感しています。','I genuinely feel that health is the foundation of all learning.','건강이 모든 배움의 토대라는 것을 실감하고 있습니다.'),
    ],('How long does Minji walk each morning?','민지는 매일 아침 몇 분씩 걷나요?',['Twenty minutes','Two hours','Five minutes','Forty-five minutes'],['20분','2시간','5분','45분'],'毎朝二十分だけ means twenty minutes each morning.','매일 아침 20분씩 걷는 습관을 들였습니다.')),

    # Series 5: B1 Kamakura Mystery (5 episodes)
    ('v4ep:b1-01','ser:b1-kamakura-mystery',1,'B1','narrative','society','古本に挟まれた絵葉書','The Postcard Inside an Old Book','헌책 속에 끼워진 그림엽서',[
        (None,'連休に訪れた鎌倉の古本屋で、古いエッセイ集を買った。','At a secondhand bookstore in Kamakura visited over the long weekend, I bought an old essay collection.','연휴에 들른 가마쿠라 헌책방에서 오래된 에세이집을 샀다.'),
        (None,'帰りの電車でページをめくると、昭和の海が描かれた絵葉書が一枚ひらりと落ちた。','Flipping pages on the return train, a postcard showing a Showa-era beach fluttered out.','돌아오는 전철에서 책장을 넘기자 쇼와 시대 바다가 그려진 그림엽서 한 장이 팔랑 떨어졌다.'),
        (None,'裏には「また由比ヶ浜の喫茶店で会いましょう」と丁寧な字で書かれている。','On the back, neat handwriting read: “Let us meet again at the coffee shop by Yuigahama.”','뒷면에는 “다시 유이가하마 찻집에서 만납시다”라고 정갈한 글씨로 적혀 있다.'),
        (None,'消印の日付は三十年前の十月。少し気になって、次の休みにその喫茶店を探してみることにした。','The postmark date was October thirty years ago. Intrigued, I decided to look for that coffee shop on my next day off.','소인 날짜는 30년 전 10월. 호기심이 생겨 다음 휴일에 그 찻집을 찾아보기로 했다.'),
    ],('What fell out of the essay collection on the train?','전철에서 에세이집을 넘기다 떨어진 것은 무엇인가요?',['A 30-year-old postcard','A train ticket','A black-and-white photo','A bookmark ribbon'],['30년 전 그림엽서','전철표','흑백 사진','책갈피 리본'],'昭和の海が描かれた絵葉書が一枚ひらりと落ちた.','30년 전 소인이 찍힌 그림엽서가 떨어졌습니다.')),
    ('v4ep:b1-02','ser:b1-kamakura-mystery',2,'B1','dialogue','society','古本屋の店主の記憶','The Bookstore Owner’s Memory','헌책방 주인의 기억',[
        ('ミンジ','すみません、先週こちらで買った本にこの絵葉書が挟まっていたのですが。','Excuse me, this postcard was tucked inside a book I bought here last week.','실례지만 지난주 여기서 산 책에 이 엽서가 끼워져 있었는데요.'),
        ('店主','おや、懐かしい絵葉書だね。その喫茶店なら、海沿いの通りを曲がった先にまだあるよ。','Oh my, what a nostalgic postcard! That coffee shop is still right past the bend on the seaside road.','어라, 정겨운 엽서로군. 그 찻집이라면 해변 길을 돌아가면 아직도 영업하고 있어.'),
        ('ミンジ','本当ですか！この本を売った方のこともご存じでしょうか。','Really?! Do you happen to know who sold this book too?','정말인가요! 혹시 이 책을 파신 분도 아시나요?'),
        ('店主','たしか近くの高校で美術を教えていた先生の本だった気がするよ。喫茶店のマスターに聞いてみるといい。','I think it belonged to a teacher who taught art at a nearby high school. Try asking the cafe owner.','아마 근처 고등학교에서 미술을 가르치시던 선생님 책이었던 것 같아. 찻집 사장님께 여쭤 보게나.'),
    ],('What clue does the bookstore owner give?','헌책방 주인이 알려 준 단서는 무엇인가요?',['The seaside coffee shop still exists and the book likely belonged to an art teacher','The bookstore closed last month','The postcard was printed yesterday','The owner wrote the postcard himself'],['해변 찻집이 아직 있고 책은 미술 선생님 소유였을 것','서점이 지난달 닫았다','엽서가 어제 인쇄됐다','주인이 직접 쓴 엽서다'],'海沿いの通りにまだある & 美術を教えていた先生の本.','해변 찻집이 아직 영업 중이며 미술 선생님의 책이었다고 알려 줍니다.')),
    ('v4ep:b1-03','ser:b1-kamakura-mystery',3,'B1','dialogue','society','海辺の喫茶店「潮風」','Seaside Cafe Shiokaze','해변 찻집 “시오카제”',[
        ('マスター','いらっしゃい。……おや、その絵葉書は高橋さんの作品じゃないか！','Welcome. ...Wait, isn’t that postcard Takahashi’s artwork?!','어서 오세요. …어라, 그 엽서 다카하시 씨 작품 아닌가!'),
        ('ミンジ','えっ、ご存じなんですか。本に挟まっていたんです。','Wait, you know them? It was tucked inside a book.','네? 알고 계신가요? 책 속에 끼워져 있었어요.'),
        ('マスター','若いころ常連だった絵描きさんでね。先週ちょうど個展の案内を送ってくれたんだよ。','They were a regular painter here when young. Just last week they sent me a notice for a solo exhibition!','젊을 때 단골이던 화가분인데, 바로 지난주에 개인전 안내장을 보내 주셨어.'),
        ('ミンジ','個展ですか！ぜひ行って、この絵葉書をお返ししたいです。','A solo exhibition! I would love to go and return this postcard.','개인전이요! 꼭 찾아가서 이 엽서를 돌려드리고 싶어요.'),
    ],('Who created the illustration on the postcard?','엽서의 그림을 그린 사람은 누구였나요?',['Takahashi, a former regular painter now holding a solo exhibition','The cafe master’s brother','A tourist from Kyoto','A famous novelist'],['옛 단골 화가였던 다카하시 씨','찻집 주인의 동생','교토에서 온 관광객','유명 소설가'],'高橋さんの作品 & 個展の案内.','옛 단골 화가 다카하시 씨의 작품이었습니다.')),
    ('v4ep:b1-04','ser:b1-kamakura-mystery',4,'B1','dialogue','society','小さな画廊での再会','Meeting at the Small Gallery','작은 화랑에서의 만남',[
        ('高橋','まあ、三十年前の私の絵葉書！こんな形で戻ってくるなんて思いませんでした。','My goodness, my postcard from thirty years ago! I never imagined it would come back like this.','세상에, 30년 전 제 그림엽서네요! 이런 식으로 다시 돌아올 줄은 몰랐어요.'),
        ('ミンジ','古本屋さんで偶然見つけて、どうしてもお渡ししたくて伺いました。','I found it by chance at a secondhand bookstore and really wanted to hand it back to you.','헌책방에서 우연히 발견하고 꼭 전해 드리고 싶어서 찾아왔습니다.'),
        ('高橋','ありがとう。実はこの言葉は、当時留学する親友に書いたものなんです。','Thank you. Actually, those words were written to a close friend studying abroad back then.','고마워요. 사실 이 글은 당시 유학 가던 절친에게 쓴 것이랍니다.'),
        ('ミンジ','そうだったんですね。お二人は今でも交流が続いていますか。','I see! Are the two of you still in touch today?','그러셨군요. 두 분은 지금도 교류가 이어지고 있나요?'),
    ],('To whom were the words on the postcard originally written?','엽서 뒷면의 글은 원래 누구에게 쓴 것이었나요?',['A close friend who was studying abroad at the time','A high school student','The bookstore owner','A newspaper editor'],['당시 유학 가던 절친에게','고등학생에게','서점 주인에게','신문 편집자에게'],'当時留学する親友に書いたもの.','당시 유학을 떠나던 절친에게 쓴 글이었습니다.')),
    ('v4ep:b1-05','ser:b1-kamakura-mystery',5,'B1','narrative','society','三十年の時を越えて','Across Thirty Years','30년의 세월을 넘어',[
        (None,'高橋さんは笑顔で、親友は今ソウルに住んでいて来月久しぶりに鎌倉へ来ると教えてくれた。','Takahashi smiled and told me the friend now lives in Seoul and is visiting Kamakura next month after a long time.','다카하시 씨는 미소 지으며 그 친구가 지금 서울에 살고 있고 다음 달 오랜만에 가마쿠라에 온다고 알려 주었다.'),
        (None,'「三人で由比ヶ浜の喫茶店で会いましょう」と誘われ、胸がいっぱいになった。','Invited with “Let the three of us meet at the Yuigahama cafe,” my heart felt full.','“셋이서 유이가하마 찻집에서 만납시다”라는 초대에 가슴이 벅찼다.'),
        (None,'一冊の古本と一枚の絵葉書が、思いがけない縁をつないでくれた。','A single secondhand book and one postcard had connected an unexpected bond.','한 권의 헌책과 한 장의 그림엽서가 뜻밖의 인연을 이어 주었다.'),
        (None,'帰り道の海風は、来たときよりもずっと温かく感じられた。','The sea breeze on the way home felt far warmer than when I had arrived.','돌아오는 길의 바닷바람은 올 때보다 훨씬 따뜻하게 느껴졌다.'),
    ],('Where does Takahashi’s close friend currently live?','다카하시 씨의 절친은 현재 어디에 살고 있나요?',['In Seoul','In Paris','In Sapporo','In Osaka'],['서울','파리','삿포로','오사카'],'親友は今ソウルに住んでいて.','친구는 현재 서울에 살고 있습니다.')),
]


V4_SERIES_EPISODES.extend([
    # Series 6: B1 Starting a New Job in Tokyo (5 episodes)
    ('v4ep:b1-06','ser:b1-work-tokyo',1,'B1','dialogue','business','入社初日の挨拶','First-Day Office Introductions','입사 첫날 인사',[
        ('上司','皆さん、今日から企画部に加わるミンジさんです。','Everyone, this is Minji joining the Planning Department starting today.','여러분, 오늘부터 기획부에 합류할 민지 씨입니다.'),
        ('ミンジ','初めまして、ミンジと申します。一日も早く業務に慣れ、お役に立てるよう頑張ります。','Nice to meet you, my name is Minji. I will work hard to learn the ropes quickly and be helpful.','처음 뵙겠습니다, 민지라고 합니다. 하루빨리 업무에 익숙해져 도움이 되도록 노력하겠습니다.'),
        ('先輩','ようこそ！分からないことがあれば遠慮なく声をかけてくださいね。','Welcome! If anything is unclear, please do not hesitate to speak up.','환영해요! 모르는 게 있으면 사양 말고 언제든 말 걸어 주세요.'),
        ('ミンジ','ありがとうございます。これからよろしくお願いいたします。','Thank you. I look forward to working with you.','감사합니다. 앞으로 잘 부탁드립니다.'),
    ],('Which department is Minji joining?','민지가 합류한 부서는 어디인가요?',['Planning Department','Accounting Department','Legal Department','Logistics Department'],['기획부','회계부','법무부','물류부'],'企画部(きかくぶ) means Planning Department.','企画部(기획부)에 합류합니다.')),
    ('v4ep:b1-07','ser:b1-work-tokyo',2,'B1','dialogue','business','報連相の基本','Practicing Hō-Ren-Sō','호렌소(보고·연락·상담) 실천',[
        ('ミンジ','お疲れ様です。先ほどお預かりした顧客アンケートの集計が終わりましたのでご報告いたします。','Good work today. I am reporting that the customer survey tally you entrusted to me is complete.','수고 많으십니다. 아까 맡겨 주신 고객 설문 집계가 끝나서 보고드립니다.'),
        ('上司','早いですね、ありがとう。何か気づいた傾向はありましたか。','That was fast, thank you. Did you notice any trends?','빠르네요, 고마워요. 눈에 띈 경향이 있었나요?'),
        ('ミンジ','はい、配送スピードへの評価が高い一方、案内メールの分かりやすさに改善の余地があるようです。','Yes—while delivery speed scored high, there seems to be room to improve the clarity of notification emails.','네, 배송 속도는 평가가 높은 반면 안내 메일의 가독성에 개선 여지가 있어 보입니다.'),
        ('上司','鋭い視点ですね。午後のミーティングで共有しましょう。','Sharp observation. Let us share that in the afternoon meeting.','예리한 시각이네요. 오후 미팅에서 공유합시다.'),
    ],('What area showed room for improvement in the survey?','설문 조사에서 개선 여지가 나타난 부분은 무엇인가요?',['Clarity of notification emails','Product packaging color','Store opening hours','Office seating'],['안내 메일의 알기 쉬움','상품 포장 색상','매장 영업시간','사무실 좌석'],'案内メールの分かりやすさに改善の余地がある.','안내 메일의 가독성 개선이 필요하다고 보고했습니다.')),
    ('v4ep:b1-08','ser:b1-work-tokyo',3,'B1','dialogue','business','先輩とのランチ','Lunch With a Senior Colleague','선배와의 점심 시간',[
        ('先輩','入社して二週間経ったけど、少しは慣れてきた？','It has been two weeks since you joined—have you started getting used to things?','입사한 지 2주 지났는데 좀 익숙해졌어요?'),
        ('ミンジ','おかげさまで。ただ、敬語やメールの言い回しはまだ調べるのに時間がかかります。','Thanks to everyone, yes. Still, looking up keigo and email phrasing still takes me time.','덕분예요. 다만 경어나 메일 표현은 아직 찾아보는 데 시간이 걸려요.'),
        ('先輩','最初は日本人の新入社員でもみんな同じだよ。よく使う定型表現をメモしておくとすごく楽になるよ。','Even Japanese new hires are all the same at first! Keeping notes of frequent set phrases makes it much easier.','처음에는 일본인 신입사원도 다 똑같아요. 자주 쓰는 정형 표현을 메모해 두면 훨씬 편해져요.'),
        ('ミンジ','なるほど、今日から自分用のフレーズ集を作ってみます！','I see—I will start building my own phrase notebook today!','그렇군요, 오늘부터 나만의 표현 노트를 만들어 볼게요!'),
    ],('What practical tip does the senior colleague share?','선배가 알려 준 실용적인 조언은 무엇인가요?',['Keep a personal note of frequently used set phrases','Avoid sending emails completely','Memorize legal statutes','Speak only casual Japanese'],['자주 쓰는 정형 표현을 메모해 두기','이메일을 아예 쓰지 않기','법전 암기하기','반말만 쓰기'],'よく使う定型表現をメモしておくとすごく楽になる.','자주 쓰는 정형 표현을 메모해 두라고 조언했습니다.')),
    ('v4ep:b1-09','ser:b1-work-tokyo',4,'B1','narrative','business','初めての社外メール','Sending the First External Business Email','첫 거래처 이메일 발송',[
        (None,'木曜日の朝、初めて取引先へ日程調整のメールを送ることになった。','On Thursday morning I was tasked with sending my first scheduling email to a client.','목요일 아침 처음으로 거래처에 일정 조율 메일을 보내게 되었다.'),
        (None,'「いつもお世話になっております」で始め、候補日時を三つ箇条書きで整理した。','I opened with “Thank you for your continued support” and listed three candidate dates in bullet points.','“いつもお世話になっております”로 시작해 후보 일시 세 가지를 항목별로 정리했다.'),
        (None,'送信前に先輩に目を通してもらい、「丁寧で簡潔、完璧だよ」と太鼓判を押された。','Before sending, I asked my senior to look it over and got full approval: “Polite, concise, spot-on!”','발송 전에 선배에게 검토를 부탁하자 “정중하고 간결해서 완벽하다”는 칭찬을 받았다.'),
        (None,'午後には先方から快い返信が届き、少しずつ自信がついてきた。','In the afternoon a warm reply arrived from the client, and my confidence grew bit by bit.','오후에 거래처로부터 쾌히 승낙하는 회신이 와서 조금씩 자신감이 붙었다.'),
    ],('How many candidate dates did Minji propose in the email?','민지는 이메일에 몇 개의 후보 일정을 제시했나요?',['Three dates','One date','Ten dates','None'],['세 개','한 개','열 개','없음'],'候補日時を三つ箇条書きで整理した.','후보 일시를 세 가지로 정리했습니다.')),
    ('v4ep:b1-10','ser:b1-work-tokyo',5,'B1','narrative','business','初めての企画が形に','First Project Launch','첫 기획의 결실',[
        (None,'月末、チーム全員で進めてきた案内メール改善プロジェクトがついに公開された。','At month’s end, the notification-email improvement project our team worked on finally went live.','월말, 팀 전원이 추진해 온 안내 메일 개선 프로젝트가 드디어 공개되었다.'),
        (None,'公開後の一週間で、お客様からの問い合わせ件数が三割も減少したという報告が入った。','Within one week of launch, reports came in that customer inquiries dropped by 30 percent.','공개 후 일주일 만에 고객 문의 건수가 30%나 줄었다는 보고가 들어왔다.'),
        (None,'「ミンジさんの気づきがきっかけだったね」と上司に言われ、肩の荷が下りると同時に大きな達成感を覚えた。','Hearing my manager say “Your observation sparked this,” I felt both relief and deep accomplishment.','상사에게 “민지 씨의 발견이 계기였어요”라는 말을 듣고 어깨의 짐을 더는 동시에 큰 성취감을 느꼈다.'),
        (None,'これからも現場の声に耳を傾け、着実に経験を積んでいきたい。','From now on as well, I want to listen to real feedback and steadily build experience.','앞으로도 현장의 목소리에 귀 기울이며 착실히 경험을 쌓아 가고 싶다.'),
    ],('What measurable result followed the project launch?','프로젝트 공개 후 나타난 구체적 성과는 무엇인가요?',['Customer inquiries fell by 30%','Prices doubled','Staff hours tripled','Email delivery stopped'],['고객 문의 건수가 30% 감소했다','가격이 두 배 올랐다','근무시간이 세 배 늘었다','메일 발송이 중단됐다'],'問い合わせ件数が三割も減少した.','고객 문의 건수가 3할(30%) 줄었습니다.')),

    # Series 7: B2 University Seminar & Field Research (5 episodes)
    ('v4ep:b2-01','ser:b2-seminar-project',1,'B2','dialogue','education','研究テーマの相談','Discussing a Research Topic','연구 주제 상담',[
        ('ハルカ','佐藤先生、卒業研究では地方商店街の活性化について調査したいと考えています。','Professor Sato, for my graduation research I would like to investigate revitalizing local shopping streets.','사토 교수님, 졸업 연구로 지방 상점가 활성화에 대해 조사하고 싶습니다.'),
        ('教授','興味深いテーマですね。ただ、範囲が広いので対象地域と具体的な仮説を絞り込む必要がありますよ。','An intriguing topic. However, the scope is broad, so you need to narrow down the target area and specific hypothesis.','흥미로운 주제네요. 다만 범위가 넓으니 대상 지역과 구체적 가설을 좁힐 필요가 있습니다.'),
        ('ハルカ','はい。高齢化が進む商店街でも、若い店主との連携が成功している事例を比較分析したいです。','Yes. I want to compare cases where collaboration with young shopkeepers succeeded even in aging shopping streets.','네. 고령화가 진행 중인 상점가에서도 젊은 점주와의 연계가 성공한 사례를 비교 분석하고 싶습니다.'),
        ('教授','良い切り口です。先行研究を整理した上で、現地へのインタビュー計画を立てましょう。','A strong angle. After organizing prior studies, let us plan on-site interviews.','좋은 관점입니다. 선행 연구를 정리한 뒤 현장 인터뷰 계획을 세워 봅시다.'),
    ],('What did Professor Sato advise Haruka to do first?','사토 교수님이 하루카에게 먼저 조언한 내용은 무엇인가요?',['Narrow down the target region and specific hypothesis','Change topics to space engineering','Skip prior research','Write the conclusion immediately'],['대상 지역과 구체적 가설을 좁히기','우주 공학으로 주제 변경','선행 연구 생략','결론부터 쓰기'],'対象地域と具体的な仮説を絞り込む必要があります.','대상 지역과 구체적 가설을 좁히라고 조언했습니다.')),
    ('v4ep:b2-02','ser:b2-seminar-project',2,'B2','dialogue','education','商店街での聞き取り調査','Interviewing Local Shopkeepers','상점가 현장 인터뷰',[
        ('ハルカ','お忙しいところ恐れ入りますが、大学の調査で商店街の変化について伺ってもよろしいでしょうか。','Sorry to trouble you while busy, might I ask about changes in the shopping street for university research?','바쁘신 와중에 죄송하지만 대학 조사로 상점가 변화에 대해 여쭤봐도 될까요?'),
        ('店主','いいよ、どうぞ。昔は空き店舗が増えて一時期は寂しかったけれど、最近は週末イベントが好評なんだ。','Sure, go ahead. Vacant shops increased and it was quiet for a while, but recently weekend events have been well received.','물론이지. 예전에는 빈 점포가 늘어 한동안 쓸쓸했는데 요즘은 주말 행사가 호평이야.'),
        ('ハルカ','若い出店者の方々とはどのように協力されているのですか。','How do you collaborate with the younger shop owners?','젊은 입점자분들과는 어떻게 협력하고 계신가요?'),
        ('店主','私たちが場所とノウハウを提供し、若い人がSNS発信を担当する役割分担がうまく機能しているよ。','We provide space and know-how while younger folks handle social-media outreach—that division of roles works well.','우리가 공간과 노하우를 제공하고 젊은 친구들이 SNS 홍보를 맡는 역할 분담이 잘 굴러가고 있어.'),
    ],('How do older and younger shopkeepers divide roles?','기존 상인들과 젊은 입점자들은 역할을 어떻게 나누었나요?',['Veterans offer space/know-how; younger owners handle social-media outreach','Younger owners pay all rent alone','No collaboration occurs','They operate only at night'],['기존 상인은 공간·노하우 제공, 젊은 층은 SNS 홍보 담당','젊은 층이 모든 임대료 부담','협력이 전혀 없다','야간에만 영업한다'],'場所とノウハウを提供し、若い人がSNS発信を担当する役割分担.','공간·노하우 제공과 SNS 홍보로 역할을 분담했습니다.')),
    ('v4ep:b2-03','ser:b2-seminar-project',3,'B2','narrative','education','アンケートデータの分析','Analyzing Survey Data','설문 데이터 분석',[
        (None,'現地で回収した二百件のアンケートを集計すると、予想以上に明確な傾向が浮かび上がった。','Tallying the 200 surveys collected on site revealed a clearer trend than expected.','현장에서 회수한 200건의 설문을 집계하자 예상보다 훨씬 뚜렷한 경향이 드러났다.'),
        (None,'来街者の約七割が「商店街の雰囲気や店主との会話」を再訪理由に挙げていたのだ。','Roughly 70% of visitors cited “the street’s atmosphere and conversation with shopkeepers” as their reason for returning.','방문객의 약 7할이 “상점가 분위기와 점주와의 대화”를 재방문 이유로 꼽은 것이다.'),
        (None,'一方で、平日の集客力やキャッシュレス決済の導入率には依然として課題が残っていることも分かった。','Meanwhile, it also became clear that weekday foot traffic and cashless-payment adoption remain challenges.','반면 평일 집객력과 비현금 결제 도입률에는 여전히 과제가 남아 있음도 확인되었다.'),
        (None,'定量データと聞き取りの言葉を突き合わせることで、議論に確かな根拠が備わってきた。','Cross-checking quantitative data with interview voices gave the argument solid grounding.','정량 데이터와 인터뷰 내용을 대조하면서 논지에 탄탄한 근거가 갖추어졌다.'),
    ],('What did roughly 70% of visitors cite as their reason for returning?','방문객의 약 70%가 재방문 이유로 꼽은 것은 무엇인가요?',['Atmosphere and conversations with shopkeepers','Free parking lots','24-hour convenience stores','Luxury brand outlets'],['분위기와 점주와의 대화','무료 주차장','24시간 편의점','명품 아울렛'],'商店街の雰囲気や店主との会話を再訪理由に挙げていた.','상점가 분위기와 점주와의 대화가 7할을 차지했습니다.')),
    ('v4ep:b2-04','ser:b2-seminar-project',4,'B2','dialogue','education','ゼミの中間発表と質疑応答','Seminar Interim Presentation & Q&A','세미나 중간 발표와 질의응답',[
        ('同級生','非常に興味深い調査でした。ただ、イベント終了後も常連客として定着するかどうかの検証はありますか。','A very compelling study. Yet do you have verification on whether visitors stay on as regulars after events end?','매우 흥미로운 조사였습니다. 다만 행사 종료 후에도 단골로 정착하는지에 대한 검증이 있나요?'),
        ('ハルカ','鋭いご指摘ありがとうございます。まさにそこが次の課題であり、来月追跡調査を実施する予定です。','Thank you for the sharp point. That is precisely the next issue, and I plan to run a follow-up survey next month.','예리한 지적 감사합니다. 바로 그 점이 다음 과제여서 다음 달 추적 조사를 실시할 예정입니다.'),
        ('同級生','追跡データがあれば、提案の説得力がぐっと高まりそうですね。','With follow-up data, your proposal’s persuasiveness will rise markedly.','추적 데이터가 더해지면 제안의 설득력이 확 높아지겠네요.'),
        ('ハルカ','貴重なご意見をいただきありがとうございます。必ず反映させます。','Thank you for the valuable feedback. I will be sure to incorporate it.','소중한 의견 감사합니다. 반드시 반영하겠습니다.'),
    ],('How does Haruka address the classmate’s question about retention?','단골 정착 여부에 대한 질문에 하루카는 어떻게 답했나요?',['She acknowledges it and plans a follow-up survey next month','She dismisses the question as irrelevant','She ends the research immediately','She fabricates numbers'],['중요한 과제로 인정하고 다음 달 추적 조사를 계획함','무관한 질문이라며 무시함','연구를 중단함','수치를 임의로 만듦'],'まさにそこが次の課題であり、来月追跡調査を実施する予定.','다음 달 추적 조사를 실시할 예정이라고 답했습니다.')),
    ('v4ep:b2-05','ser:b2-seminar-project',5,'B2','narrative','education','最終報告会を終えて','Completing the Final Research Presentation','최종 보고회를 마치며',[
        (None,'十二月の最終報告会には、調査に協力してくださった商店街の方々も足を運んでくださった。','At December’s final presentation, the shopping-street merchants who cooperated in the survey also came in person.','12월 최종 보고회에는 조사에 협조해 주신 상점가 분들도 직접 발걸음해 주셨다.'),
        (None,'「大学と地域の連携こそ、持続可能な街づくりの鍵になる」という結論に、会場から温かい拍手が起きた。','Warm applause rose at the conclusion that “university–community collaboration is the key to sustainable town-building.”','“대학과 지역의 연계야말로 지속 가능한 마을 만들기의 열쇠”라는 결론에 객석에서 따뜻한 박수가 터졌다.'),
        (None,'机上の理論だけでなく、自分の足で歩いて集めた声に耳を傾ける大切さを学んだ一年だった。','It was a year that taught the value of listening to voices gathered on foot rather than relying on desk theory alone.','책상 위 이론만이 아니라 직접 발로 뛰어 모은 목소리에 귀 기울이는 소중함을 배운 한 해였다.'),
        (None,'この研究の経験は、今後の進路においても確かな土台となるに違いない。','This research experience will surely serve as a solid foundation for my future path as well.','이 연구 경험은 앞으로의 진로에서도 든든한 토대가 될 것이 틀림없다.'),
    ],('Who attended Haruka’s final presentation in December?','12월 최종 보고회에 직접 참석한 사람들은 누구인가요?',['The local shopping-street merchants who participated in the study','Only overseas tourists','Television anchors','Primary school athletes'],['조사에 협조해 준 상점가 상인들','해외 관광객들','방송 앵커들','초등학생 선수들'],'調査に協力してくださった商店街の方々も足を運んでくださった.','조사에 협력해 준 상점가 분들이 직접 참석했습니다.')),

    # Series 8: B2 Regional Craft & Culture (5 episodes)
    ('v4ep:b2-06','ser:b2-craft-japan',1,'B2','narrative','society','金沢の漆器と職人の手','Kanazawa Lacquerware & Artisan Hands','가나자와 칠기와 장인의 손길',[
        (None,'雪の舞う金沢で、三百年続く漆器工房を訪ねた。','In snowy Kanazawa, I visited a lacquerware workshop continuing for three hundred years.','눈발이 날리는 가나자와에서 300년 이어온 칠기 공방을 찾았다.'),
        (None,'一つの椀を仕上げるまでに、下地塗りから蒔絵まで何十もの工程を丁寧に積み重ねる。','Before a single bowl is finished, dozens of steps from undercoating to maki-e gold decoration are layered painstakingly.','그릇 하나를 완성하기까지 밑칠부터 마키에까지 수십 단계를 정성껏 쌓아 올린다.'),
        (None,'職人は「丈夫で修理しながら何世代も使えるのが本物の価値だ」と穏やかに語った。','The artisan spoke calmly: “True value lies in durability—being repairable and usable across generations.”','장인은 “튼튼해서 수리하며 여러 세대가 쓸 수 있는 것이 진짜 가치”라고 차분히 말했다.'),
        (None,'効率ばかりを追い求める現代において、時間を味方につける物づくりに深く心を動かされた。','In a modern era chasing speed alone, craftsmanship that treats time as an ally deeply moved me.','효율만 쫓는 현대 사회에서 시간을 아군으로 삼는 제작 방식에 깊이 감동했다.'),
    ],('What does the Kanazawa artisan define as true value?','가나자와 장인이 말한 진정한 가치는 무엇인가요?',['Durability that can be repaired and used across generations','Disposable low prices','Mass factory speed','Single-use plastic coating'],['수리하며 여러 세대가 쓸 수 있는 내구성','일회용 저가 판매','대량 공장 생산 속도','플라스틱 코팅'],'丈夫で修理しながら何世代も使えるのが本物の価値.','수리하며 여러 세대 사용할 수 있는 내구성이라고 했습니다.')),
    ('v4ep:b2-07','ser:b2-craft-japan',2,'B2','narrative','society','瀬戸の土と焼き物','Clay and Ceramics of Seto','세토의 흙과 도자기',[
        (None,'愛知県の瀬戸は、良質な陶土に恵まれた日本有数の焼き物の産地である。','Seto in Aichi Prefecture is one of Japan’s leading ceramic hubs, blessed with fine potter’s clay.','아이치현 세토는 양질의 도토가 풍부한 일본 굴지의 도자기 산지이다.'),
        (None,'日本語で陶磁器全般を「せともの」と呼ぶのも、この土地の歴史に由来している。','Calling ceramics in general “setomono” in Japanese also originates from this region’s history.','일본어에서 도자기 전반을 “세토모노”라고 부르는 것도 이 지역의 역사에서 유래했다.'),
        (None,'窯の温度やその日の湿度によって釉薬の色合いが微妙に変わるため、二つとして同じ器は生まれない。','Because glaze hues shift subtly with kiln temperature and humidity, no two vessels emerge identical.','가마 온도와 그날의 습도에 따라 유약 색감이 미묘하게 달라져 똑같은 그릇은 두 개도 나오지 않는다.'),
        (None,'若手陶芸家たちは伝統技法を守りつつ、現代の食卓に馴染む軽やかなデザインを模索している。','Young ceramicists preserve traditional techniques while exploring light designs suited to modern tables.','젊은 도예가들은 전통 기법을 지키면서 현대 식탁에 어울리는 가벼운 디자인을 모색하고 있다.'),
    ],('Why are ceramics often called setomono in Japanese?','일본어에서 도자기를 "세토모노"라고 부르는 유래는 무엇인가요?',['From the historic ceramics hub of Seto in Aichi Prefecture','From a cooking recipe','From a river in Hokkaido','From a type of wooden spoon'],['아이치현 세토의 도자기 산지 역사에서 유래','요리 레시피 이름','홋카이도 강 이름','나무 숟가락 종류'],'瀬戸(せと)の土地の歴史に由来している.','도자기 산지인 세토(瀬戸)의 역사에서 유래했습니다.')),
    ('v4ep:b2-08','ser:b2-craft-japan',3,'B2','narrative','society','宇治の茶畑と一番茶','Uji Tea Fields & First Harvest','우지 차밭과 햇차 수확',[
        (None,'五月の宇治川沿いには、新芽の鮮やかな緑が広がる茶畑が続く。','Along the Uji River in May, tea fields stretch out in vivid green of fresh buds.','5월 우지강을 따라 새순의 선명한 초록이 펼쳐진 차밭이 이어진다.'),
        (None,'玉露や抹茶用の茶葉は、収穫前に覆いをかけて日光を遮ることで旨味成分を凝縮させる。','Leaves for gyokuro and matcha are shaded from sunlight before harvest to concentrate umami compounds.','교쿠로와 말차용 찻잎은 수확 전 차광막으로 햇빛을 가려 감칠맛 성분을 응축시킨다.'),
        (None,'茶農家の女性は「香りや甘みはその年の天候の記録そのもの」と微笑んだ。','A tea farmer smiled: “Aroma and sweetness are a record of that year’s weather itself.”','차 농가의 여성은 “향과 단맛은 그해 날씨의 기록 그 자체”라며 미소 지었다.'),
        (None,'淹れたての一杯を口に含むと、ほのかな渋みの後に深い余韻が静かに広がった。','Taking a sip of freshly brewed tea, a deep lingering finish spread quietly after gentle astringency.','갓 우린 한 잔을 머금자 은은한 떫은맛 뒤에 깊은 여운이 고요히 퍼졌다.'),
    ],('Why are matcha and gyokuro tea plants shaded before harvest?','말차·교쿠로 찻잎을 수확 전 차광하는 이유는 무엇인가요?',['To concentrate umami flavor compounds','To freeze the leaves','To make the leaves completely tasteless','To speed up shipping'],['감칠맛 성분을 응축시키기 위해','잎을 얼리기 위해','맛을 없애기 위해','배송을 빠르게 하려고'],'日光を遮ることで旨味成分を凝縮させる.','햇빛을 가려 감칠맛 성분을 응축시키기 위해서입니다.')),
    ('v4ep:b2-09','ser:b2-craft-japan',4,'B2','narrative','society','倉敷の藍染め工房','Indigo Dyeing in Kurashiki','구라시키의 쪽염색 공방',[
        (None,'白壁の蔵が並ぶ倉敷の美観地区から少し歩くと、深い藍の香りが漂う工房がある。','A short walk from Kurashiki’s white-walled historic quarter stands a workshop scented with deep indigo.','흰 벽 창고가 늘어선 구라시키 미관지구에서 조금 걸으면 깊은 쪽빛 향이 감도는 공방이 있다.'),
        (None,'天然の藍を発酵させた染液は生き物のように繊細で、職人は毎日欠かさず状態を確かめる。','Natural fermented indigo dye is as delicate as a living creature, checked faithfully by artisans every day.','천연 쪽을 발효시킨 염액은 생명체처럼 섬세해 장인은 하루도 빠짐없이 상태를 살핀다.'),
        (None,'布を何度も浸しては空気に触れさせることで、淡い空色から深い紺色へと変化していく。','Dipping cloth repeatedly and exposing it to air transforms it from pale sky blue to deep navy.','천을 거듭 담갔다 공기에 닿게 하면 옅은 하늘색에서 깊은 남색으로 변해 간다.'),
        (None,'使い込むほど風合いが増す藍染めの布には、自然と人の対話が織り込まれている。','Indigo cloth that grows richer with use weaves together a dialogue between nature and people.','쓸수록 멋이 깊어지는 쪽염색 천에는 자연과 사람의 대화가 깃들어 있다.'),
    ],('How does the indigo color deepen on the cloth?','쪽염색 천의 색상은 어떻게 점점 깊어지나요?',['By repeatedly dipping the cloth and exposing it to air','By painting with oil markers','By boiling in bleach','By keeping it in a dark freezer'],['천을 거듭 담그고 공기에 노출시켜서','유성 마커로 칠해서','표백제에 삶아서','냉동실에 넣어서'],'何度も浸しては空気に触れさせることで変化していく.','거듭 담갔다 공기에 산화시키며 색이 깊어집니다.')),
    ('v4ep:b2-10','ser:b2-craft-japan',5,'B2','narrative','society','伝統を未来へつなぐ','Passing Tradition to the Future','전통을 미래로 잇다',[
        (None,'各地の工房を巡る旅を通じて、伝統工芸とは過去をそのまま閉じ込めることではないと知った。','Through visiting workshops across Japan, I learned traditional craft is not about freezing the past unchanged.','각지 공방을 둘러보며 전통 공예란 과거를 그대로 가두는 것이 아님을 깨달았다.'),
        (None,'確かな基礎技術を受け継ぎながら、時代の暮らしに合わせて柔軟に進化し続ける点に生命力がある。','Its vitality lies in inheriting solid core craft while evolving flexibly to fit contemporary living.','탄탄한 기초 기술을 계승하면서 시대 생활에 맞춰 유연하게 진화하는 데 생명력이 있다.'),
        (None,'海外からの研修生や異分野のデザイナーとの協業も、新たな可能性を切り開いている。','Collaborations with overseas trainees and designers from other fields are also opening new possibilities.','해외 연수생과 타 분야 디자이너의 협업 또한 새로운 가능성을 열어가고 있다.'),
        (None,'手仕事の温もりは国境を越え、人々の日常に静かな豊かさをもたらしている。','The warmth of handcraft crosses borders and brings quiet richness to everyday life.','손작업의 온기는 국경을 넘어 사람들의 일상에 잔잔한 풍요를 전하고 있다.'),
    ],('Where does the passage say the vitality of traditional craft lies?','이 글에서 전통 공예의 생명력은 어디에 있다고 보나요?',['Inheriting solid technique while evolving flexibly for modern life','Refusing any change forever','Replacing all artisans with bots','Hiding crafts from the public'],['탄탄한 기술을 계승하며 현대 생활에 맞춰 유연하게 진화함','어떠한 변화도 거부함','모든 장인을 대체함','대중에게 비공개로 둠'],'基礎技術を受け継ぎながら、柔軟に進化し続ける点.','기초 기술을 잇되 시대에 맞게 유연하게 진화하는 점입니다.')),

    # Series 9: C1 Modern Japan Society, Cities & Work (5 episodes)
    ('v4ep:c1-01','ser:c1-media-society',1,'C1','narrative','society','地域再生と関係人口','Regional Revitalization & Connected Populations','지역 재생과 관계 인구',[
        (None,'人口減少が進む地方都市において、定住者だけでなく「関係人口」の拡大が注目されている。','In regional cities facing population decline, expanding “connected populations” alongside permanent residents draws attention.','인구 감소가 진행되는 지방 도시에서 정주 인구뿐 아니라 “관계 인구”의 확대가 주목받고 있다.'),
        (None,'観光以上・移住未満の立場から地域と継続的に関わる人々が、新たな知見や経済循環をもたらすからだ。','People engaged continuously between tourism and relocation bring fresh insights and economic circulation.','관광 이상·이주 미만의 위치에서 지역과 지속적으로 교류하는 이들이 새 지식과 경제 순환을 가져오기 때문이다.'),
        (None,'二拠点生活や地域プロジェクトへの副業参画など、関わり方の選択肢も多様化している。','Modes of participation are diversifying, from dual-base living to side-project involvement in regional initiatives.','이거점 생활이나 지역 프로젝트 부업 참여 등 관계 맺는 방식도 다양해지고 있다.'),
        (None,'地域資源を外部の視点で再評価することが、持続可能な再生への糸口となり得る。','Re-evaluating local assets through external perspectives can serve as a foothold for sustainable renewal.','외부 시각으로 지역 자원을 재평가하는 것이 지속 가능한 재생의 실마리가 될 수 있다.'),
    ],('What does 関係人口 (connected population) refer to?','관계 인구(関係人口)는 어떤 사람들을 가리키나요?',['People who stay continuously engaged with a region between tourism and moving there','Only lifelong residents','One-time transit passengers','Foreign diplomats'],['관광 이상·이주 미만으로 지역과 지속 교류하는 사람들','평생 거주자만','일회성 환승객','외교관'],'観光以上・移住未満の立場から地域と継続的に関わる人々.','관광 이상·이주 미만으로 지역과 꾸준히 관계를 맺는 사람들입니다.')),
    ('v4ep:c1-02','ser:c1-media-society',2,'C1','narrative','business','柔軟な働き方の光と影','Light and Shadow of Flexible Work','유연 근무의 명암',[
        (None,'テレワークの普及は通勤負担の軽減や育児・介護との両立に大きく寄与した。','The spread of telework contributed significantly to easing commute burdens and balancing childcare or eldercare.','재택근무 확산은 통근 부담 경감과 육아·돌봄 병행에 크게 기여했다.'),
        (None,'その反面、偶発的な雑談の減少による孤立感や、若手の育成機会の不足といった課題も顕在化している。','On the flip side, isolation from fewer casual chats and fewer mentoring moments for junior staff have surfaced.','반면 우연한 잡담 감소로 인한 고립감과 신입 육성 기회 부족 같은 과제도 표면화되었다.'),
        (None,'重要なのは出社か在宅かの二択ではなく、業務の性質に応じた最適な協働設計である。','What matters is not an office-vs-home binary, but designing collaboration around the nature of each task.','중요한 것은 출근이냐 재택이냐의 이분법이 아니라 업무 성격에 맞춘 최적의 협업 설계이다.'),
        (None,'成果の透明性と心理的安全性を両立させる組織文化の構築が求められている。','Organizations are called on to build cultures combining transparent outcomes with psychological safety.','성과의 투명성과 심리적 안전감을 양립시키는 조직 문화 구축이 요구되고 있다.'),
    ],('What emerging challenge of telework does the passage note?','이 글이 지적한 원격근무의 과제는 무엇인가요?',['Isolation from fewer informal chats and fewer mentoring opportunities','Longer train commutes','Elimination of computers','Higher office rent'],['잡담 감소로 인한 고립감과 신입 육성 기회 부족','통근 시간 증가','컴퓨터 폐지','사무실 임대료 급등'],'偶発的な雑談の減少による孤立感や、若手の育成機会の不足.','고립감과 젊은 직원 육성 기회 부족을 꼽았습니다.')),
    ('v4ep:c1-03','ser:c1-media-society',3,'C1','narrative','society','防災意識と日常の備え','Disaster Preparedness in Daily Life','방재 의식과 일상의 대비',[
        (None,'自然災害の多い日本では、非日常の訓練だけでなく日常に溶け込む防災が重視されている。','In disaster-prone Japan, emphasis is placed not only on special drills but on preparedness woven into daily life.','자연재해가 잦은 일본에서는 비상 훈련뿐 아니라 일상에 녹아든 방재가 중시된다.'),
        (None,'普段食べる食品を少し多めに買い、消費しながら補充する「ローリングストック」はその好例だ。','“Rolling stock”—buying slightly extra everyday food and replenishing as you eat—is a prime example.','평소 먹는 식품을 조금 넉넉히 사서 소비하며 보충하는 “롤링 스톡”이 좋은 예다.'),
        (None,'また、発災直後の共助を支えるのは、平時からの近隣同士の顔の見える関係にほかならない。','Moreover, mutual aid immediately after disaster strikes rests on knowing neighbors’ faces in ordinary times.','또한 재난 직후 상부상조를 떠받치는 것은 평상시 이웃 간 얼굴을 아는 관계에 다름없다.'),
        (None,'技術インフラの強化と地域コミュニティの結束という両輪が、強靭な社会を形づくる。','The dual wheels of resilient infrastructure and community solidarity shape a robust society.','기술 인프라 강화와 지역 공동체 결속이라는 두 수레바퀴가 강인한 사회를 만든다.'),
    ],('What is “rolling stock” (ローリングストック)?','롤링 스톡(ローリングストック)이란 무엇인가요?',['Keeping slightly extra everyday foods and replenishing as you consume them','Storing expired cans forever','Buying emergency kits only after storms','Closing supermarkets on weekends'],['평소 식품을 조금 넉넉히 두고 소비하며 보충하는 비축법','유통기한 지난 캔 보관','태풍 후 뒤늦게 구매','주말 마트 휴업'],'普段食べる食品を少し多めに買い、消費しながら補充する.','일상 식품을 소비하면서 순환 보충하는 방식입니다.')),
    ('v4ep:c1-04','ser:c1-media-society',4,'C1','narrative','society','多言語共生社会への歩み','Toward a Multilingual Inclusive Society','다언어 공생 사회를 향한 걸음',[
        (None,'在留外国人の増加に伴い、行政手続きや医療現場における多言語対応の充実が急務となっている。','With rising foreign residents, strengthening multilingual support in public services and healthcare has become urgent.','체류 외국인 증가에 따라 행정 절차와 의료 현장의 다언어 대응 강화가 시급한 과제가 되었다.'),
        (None,'同時に、専門用語を平易な表現へ言い換える「やさしい日本語」の普及も着実に進んでいる。','Simultaneously, “Plain Japanese”—paraphrasing jargon into accessible wording—is steadily spreading.','동시에 전문 용어를 쉬운 말로 풀어쓰는 “쉬운 일본어” 보급도 착실히 진전되고 있다.'),
        (None,'言語の壁を下げる工夫は、外国人だけでなく高齢者や子どもにとっても分かりやすい社会につながる。','Efforts to lower language barriers create a clearer society not only for foreigners, but also for seniors and children.','언어 장벽을 낮추는 노력은 외국인뿐 아니라 고령자와 어린이에게도 이해하기 쉬운 사회로 이어진다.'),
        (None,'相互理解を前提とした情報設計こそ、これからの都市が備えるべき公共基盤である。','Information design grounded in mutual understanding is essential public infrastructure for future cities.','상호 이해를 전제로 한 정보 설계야말로 미래 도시가 갖추어야 할 공공 기반이다.'),
    ],('Who else benefits from “Plain Japanese” (やさしい日本語) besides foreign residents?','“쉬운 일본어”는 외국인 외에 누구에게도 도움이 되나요?',['Elderly citizens and children','Only university professors','Only legal scholars','Only airline pilots'],['고령자와 어린이','대학 교수만','법학자만','조종사만'],'外国人だけでなく高齢者や子どもにとっても分かりやすい社会につながる.','고령자와 어린이 모두에게 이해하기 쉬운 사회로 이어집니다.')),
    ('v4ep:c1-05','ser:c1-media-society',5,'C1','narrative','technology','技術革新と人間の判断','Technological Innovation & Human Judgment','기술 혁신과 인간의 판단',[
        (None,'自動化やデータ解析が社会基盤の隅々まで浸透するにつれ、人間の役割も再定義されつつある。','As automation and data analytics permeate every corner of social infrastructure, human roles are being redefined.','자동화와 데이터 분석이 사회 기반 구석구석 스며들면서 인간의 역할도 재정의되고 있다.'),
        (None,'膨大な情報を高速で処理する領域では機械が圧倒的な力を発揮する一方、価値判断や責任の所在は人間に委ねられる。','While machines excel at high-speed processing of vast data, value judgment and accountability rest with humans.','방대한 정보의 고속 처리에서는 기계가 압도적이나, 가치 판단과 책임 소재는 인간에게 맡겨진다.'),
        (None,'道具を盲信するのでも拒絶するのでもなく、限界を把握した上で使いこなすリテラシーが不可欠だ。','Neither blindly trusting nor rejecting tools, literacy that understands their limits and wields them well is essential.','도구를 맹신하지도 거부하지도 않으며 한계를 파악한 채 다루는 리터러시가 필수적이다.'),
        (None,'技術進歩の最終的な尺度は、人々の暮らしがどれだけ尊厳とゆとりを保てるかにある。','The ultimate yardstick of technological progress is how well people’s lives retain dignity and breathing room.','기술 진보의 최종 척도는 사람들의 삶이 얼마나 존엄과 여유를 지킬 수 있는가에 있다.'),
    ],('What does the essay state remains entrusted to humans?','이 글에서 여전히 인간에게 맡겨진 영역은 무엇인가요?',['Value judgment and accountability','Raw arithmetic speed','Storing terabytes of logs','Mechanical repetition'],['가치 판단과 책임 소재','단순 연산 속도','대용량 로그 저장','기계적 반복'],'価値判断や責任の所在は人間に委ねられる.','가치 판단과 책임의 소재는 인간에게 맡겨집니다.')),

    # Series 10: C1 Language, Nuance & Cross-Cultural Fluency (5 episodes)
    ('v4ep:c1-06','ser:c1-language-mind',1,'C1','narrative','education','敬語に宿る距離感の美学','The Aesthetics of Distance in Keigo','경어에 담긴 거리감의 미학',[
        (None,'日本語の敬語は単なる上下関係の標識ではなく、相手との心地よい距離を調整する繊細な装置である。','Japanese keigo is not merely a marker of hierarchy, but a subtle instrument for tuning comfortable interpersonal distance.','일본어 경어는 단순한 상하관계 표지가 아니라 상대와 편안한 거리를 조율하는 섬세한 장치이다.'),
        (None,'場面や関係性の変化に応じて丁寧さの度合いを微調整することで、過不足のない敬意が表現される。','By fine-tuning politeness to shifts in setting and relationship, balanced respect is conveyed without excess or lack.','상황과 관계 변화에 따라 정중함의 정도를 미세 조정함으로써 과부족 없는 경의가 표현된다.'),
        (None,'形式だけを機械的に当てはめるのではなく、相手の負担を思いやる心遣いが自然な敬語を生む。','Rather than mechanically plugging in forms, consideration for the listener’s ease produces natural keigo.','형식만 기계적으로 대입하는 것이 아니라 상대의 부담을 헤아리는 배려가 자연스러운 경어를 낳는다.'),
        (None,'クッション言葉や控えめな依頼表現を身につけると、対話の滑らかさが格段に増す。','Mastering cushion phrases and modest requests markedly elevates the smoothness of dialogue.','쿠션어와 겸손한 요청 표현을 익히면 대화의 매끄러움이 한층 높아진다.'),
    ],('How does the passage characterize Japanese keigo?','이 글은 일본어 경어의 본질을 어떻게 설명하나요?',['A subtle instrument for tuning comfortable interpersonal distance','A rigid outdated code with no social purpose','A system used only in courtrooms','A replacement for vocabulary'],['상대와 편안한 거리를 조율하는 섬세한 장치','쓸모없는 구식 규칙','법정 전용 표현','어휘를 대체하는 체계'],'相手との心地よい距離を調整する繊細な装置.','상대와의 편안한 거리감을 조율하는 섬세한 장치로 정의합니다.')),
    ('v4ep:c1-07','ser:c1-language-mind',2,'C1','narrative','education','漢字語という架け橋と落とし穴','Hanja Cognates: Bridges and Pitfalls','한자어라는 다리와 함정',[
        (None,'韓国語話者にとって、日本語と共有する膨大な漢字語彙は学習を飛躍的に加速させる強力な資産である。','For Korean speakers, the vast shared Sino-character vocabulary is a powerful asset that dramatically accelerates learning.','한국어 화자에게 일본어와 공유하는 방대한 한자 어휘는 학습을 비약적으로 가속하는 강력한 자산이다.'),
        (None,'抽象概念や学術用語の多くは対応規則を掴むだけで、読解の視野が一気に広がる。','For many abstract and academic terms, grasping correspondence rules widens reading horizons at once.','추상 개념과 학술 용어 상당수는 대응 규칙만 잡아도 독해 시야가 단숨에 넓어진다.'),
        (None,'一方で、「勉強」「大丈夫」「手紙」のように意味が分岐した語には細心の注意が欠かせない。','Yet words whose meanings diverged—like 勉強, 大丈夫, and 手紙—demand careful attention.','반면 勉強·大丈夫·手紙처럼 의미가 갈라진 단어에는 세심한 주의가 필수적이다.'),
        (None,'類似点を味方にしつつ相違点を意識的に検証する姿勢が、正確で洗練された運用力へと導く。','Leveraging similarities while deliberately verifying differences leads to accurate, refined fluency.','유사점을 아군으로 삼되 차이점을 의식적으로 검증하는 태도가 정확하고 세련된 운용력으로 이끈다.'),
    ],('What balanced strategy does the passage recommend for Korean learners?','한국어 화자에게 이 글이 권하는 균형 잡힌 학습 태도는 무엇인가요?',['Leverage shared Hanja patterns while carefully verifying diverged meanings','Ignore all Hanja connections','Assume every cognate has identical meaning','Avoid reading abstract texts'],['유사점은 활용하되 의미가 갈라진 단어는 의식적으로 검증하기','한자 연결을 완전히 무시하기','모든 한자어가 뜻이 같다고 가정하기','추상적 글을 피하기'],'類似点を味方にしつつ相違点を意識的に検証する姿勢.','유사점을 활용하되 차이점을 의식적으로 검증하라고 합니다.')),
    ('v4ep:c1-08','ser:c1-language-mind',3,'C1','narrative','education','オノマトペが映す感覚世界','The Sensory World of Onomatopoeia','의성어·의태어가 비추는 감각 세계',[
        (None,'日本語には雨の降り方一つとっても「しとしと」「ザーザー」「ポツポツ」と多彩なオノマトペが存在する。','Even for how rain falls, Japanese offers rich mimetics like shitoshito, zaazaa, and potsupotsu.','일본어에는 비 내리는 모양 하나만 해도 しとしと·ザーザー·ポツポツ 등 다채로운 의태어가 존재한다.'),
        (None,'清音と濁音の対比によって、軽やかさや重厚さといった感覚の質感が直感的に描き分けられる。','Through contrasting unvoiced and voiced consonants, sensory textures like lightness vs heaviness are intuitively distinguished.','청음과 탁음의 대조를 통해 가벼움과 묵직함 같은 감각의 질감이 직관적으로 그려진다.'),
        (None,'医療現場でも痛みの性質を「ズキズキ」「キリキリ」と伝えることで、診断の手がかりが得られる。','Even in clinics, describing pain as zukizuki or kirikiri provides crucial diagnostic clues.','의료 현장에서도 통증 성격을 ズキズキ·キリキリ로 전함으로써 진단의 단서를 얻는다.'),
        (None,'語彙帳の訳語だけで終わらせず、場面の情景とともに味わうことで表現の幅が豊かになる。','Rather than stopping at dictionary glosses, savoring them alongside vivid scenes enriches expressive range.','단어장 뜻풀이에서 멈추지 않고 장면의 정경과 함께 음미할 때 표현의 폭이 풍성해진다.'),
    ],('How do unvoiced vs voiced sounds often function in Japanese mimetics?','일본어 의태어에서 청음과 탁음의 대조는 어떤 역할을 하나요?',['They intuitively contrast qualities like lightness vs heaviness','They indicate past vs future tense','They mark formal vs casual register only','They have no effect on nuance'],['가벼움·묵직함 같은 감각적 질감을 직관적으로 구분','과거·미래 시제 구분','존댓말 구분 전용','뉘앙스 변화 없음'],'清音と濁音の対比によって、軽やかさや重厚さといった感覚の質感が描き分けられる.','청음과 탁음 대조가 가벼움·무거움 등 감각 질감을 구분합니다.')),
    ('v4ep:c1-09','ser:c1-language-mind',4,'C1','narrative','education','コロケーションが生む自然さ','Naturalness Born From Collocations','연어가 만들어 내는 자연스러움',[
        (None,'個々の単語の意味を知っていても、自然な組み合わせを選べなければぎこちない表現になりがちだ。','Even when you know individual word meanings, failing to pick natural partnerships makes phrasing feel stiff.','개별 단어 뜻을 알아도 자연스러운 결합을 고르지 못하면 표현이 어색해지기 쉽다.'),
        (None,'「薬を飲む」「鍵をかける」「相談に乗る」のように、語彙同士には固有の結びつきがある。','Like 薬を飲む, 鍵をかける, and 相談に乗る, words possess intrinsic partnerships.','薬を飲む·鍵をかける·相談に乗る처럼 어휘들 사이에는 고유한 결합 관계가 있다.'),
        (None,'多読やリスニングを通じて語の塊ごと記憶に定着させると、発話時の迷いが大きく減る。','Anchoring word chunks in memory through extensive reading and listening sharply reduces hesitation when speaking.','다독과 듣기를 통해 단어 덩어리째 기억에 정착시키면 발화 시 망설임이 크게 줄어든다.'),
        (None,'単語の「広さ」に結びつきの「深さ」が加わったとき、語彙は初めて生きた道具となる。','When depth of partnership joins breadth of vocabulary, words finally become a living instrument.','어휘의 “넓이”에 결합의 “깊이”가 더해질 때 단어는 비로소 살아 있는 도구가 된다.'),
    ],('What happens when learners acquire words as collocation chunks?','어휘를 연어 덩어리째 익히면 어떤 변화가 생기나요?',['Hesitation while speaking drops sharply and phrasing becomes natural','Reading speed decreases','Kanji readings disappear','Grammar becomes unnecessary'],['말할 때 망설임이 크게 줄고 표현이 자연스러워진다','읽기 속도가 느려진다','한자 읽기가 사라진다','문법이 불필요해진다'],'語の塊ごと記憶に定着させると、発話時の迷いが大きく減る.','발화 시 망설임이 줄고 자연스러운 운용이 가능해집니다.')),
    ('v4ep:c1-10','ser:c1-language-mind',5,'C1','narrative','education','言葉とともに歩む学び','Walking Forward With Language','언어와 함께 걸어가는 배움',[
        (None,'語学の習得には終わりがなく、基礎を固めた先にこそ真の面白さが待っている。','Language acquisition has no finish line; true fascination awaits beyond building the foundation.','어학 습득에는 끝이 없으며 기초를 다진 그 너머에야말로 진정한 재미가 기다리고 있다.'),
        (None,'未知の表現に出会うたび、文脈から意味を推測し、調べ、自分の言葉として使ってみる循環が力になる。','Each time you meet an unknown phrase, the cycle of inferring from context, checking, and trying it yourself builds real strength.','낯선 표현을 만날 때마다 문맥에서 추론하고 확인하며 내 말로 써 보는 순환이 실력이 된다.'),
        (None,'忘れることは失敗ではなく、間隔を空けて思い出す過程こそが長期記憶を鍛える仕組みなのだ。','Forgetting is not failure; the very process of recalling across intervals strengthens long-term memory.','잊어버리는 것은 실패가 아니라 간격을 두고 떠올리는 과정 자체가 장기 기억을 단련하는 원리이다.'),
        (None,'日々の小さな積み重ねが、やがて日本語で思考し世界を広げる確かな翼となる。','Daily small accumulations eventually become steady wings for thinking in Japanese and expanding one’s world.','매일의 작은 축적이 머지않아 일본어로 사유하고 세상을 넓히는 든든한 날개가 된다.'),
    ],('How does the final episode frame forgetting during language study?','마지막 회에서 학습 중 망각을 어떻게 바라보고 있나요?',['Not as failure, but as part of the spaced-retrieval process that strengthens long-term memory','As proof one should quit','As something solved by cramming once','As avoidable only by memorizing lists'],['실패가 아니라 간격을 둔 회상으로 장기 기억을 단련하는 과정','포기해야 할 증거','벼락치기로 해결되는 문제','단어장 암기만으로 완전히 피할 수 있는 것'],'忘れることは失敗ではなく、間隔を空けて思い出す過程こそが長期記憶を鍛える仕組み.','망각은 실패가 아니라 간격 회상을 통해 장기 기억을 단련하는 원리입니다.')),
])


def build_v4_immersion_series(form_to_lexid, form_to_reading):
    """Build 10 connected story series + 50 rich coherent episodes with ruby links & balanced checks."""
    episodes_out = []
    series_ep_map = {s[0]: [] for s in V4_SERIES_META}

    for (eid, sid, ep_num, lvl, kind, topic, t_ja, t_en, t_ko, sents, chk) in V4_SERIES_EPISODES:
        built_sents = []
        target_ids = []
        for (speaker, ja, en, ko) in sents:
            ruby = _tokenize_with_ruby(ja, form_to_lexid, form_to_reading)
            for seg in ruby:
                lid = seg.get('lexemeId')
                if lid and lid not in target_ids:
                    target_ids.append(lid)
            s_obj = {'ja': ja, 'rubySegments': ruby, 'en': en, 'ko': ko}
            if speaker:
                s_obj['speaker'] = speaker
            built_sents.append(s_obj)

        p_en, p_ko, opts_en, opts_ko, exp_en, exp_ko = chk
        shuffled = _shuffle_check(eid, {
            'promptEn': p_en,
            'promptKo': p_ko,
            'optionsEn': opts_en,
            'optionsKo': opts_ko,
            'explanationEn': exp_en,
            'explanationKo': exp_ko,
        })

        ep_obj = {
            'id': eid,
            'seriesId': sid,
            'episodeNumber': ep_num,
            'level': lvl,
            'kind': kind,
            'topic': topic,
            'titleJa': t_ja,
            'titleEn': t_en,
            'titleKo': t_ko,
            'targetVocabIds': target_ids[:14],
            'sentences': built_sents,
            'comprehensionCheck': shuffled,
        }
        episodes_out.append(ep_obj)
        series_ep_map[sid].append(eid)

    series_out = []
    for (sid, lvl, topic, t_en, t_ko, desc_en, desc_ko) in V4_SERIES_META:
        ep_ids = series_ep_map[sid]
        # Collect recurring target vocabulary across episodes in the series
        vocab_freq = {}
        for ep in episodes_out:
            if ep['seriesId'] == sid:
                for vid in ep['targetVocabIds']:
                    vocab_freq[vid] = vocab_freq.get(vid, 0) + 1
        recurring = [vid for vid, _ in sorted(vocab_freq.items(), key=lambda x: -x[1])[:12]]
        series_out.append({
            'id': sid,
            'level': lvl,
            'topic': topic,
            'titleEn': t_en,
            'titleKo': t_ko,
            'descriptionEn': desc_en,
            'descriptionKo': desc_ko,
            'episodeIds': ep_ids,
            'recurringVocabIds': recurring,
        })

    return series_out, episodes_out
